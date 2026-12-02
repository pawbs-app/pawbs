/* The one way the app talks to a site: a small scheduler that keeps under the site's rate limit,
   serves the most urgent request first, merges identical requests in flight and keeps GET answers
   for a short while. Every request goes straight from the browser to the site's API. */

import { backgroundAllowed, noteFailure, noteKeyRefused, noteOk } from '@/services/siteHealth'
import { vaultMeta } from '@/stores/persist'

export const APP_VERSION: string = __APP_VERSION__
/* Who is asking, on every request (`_client`: a browser cannot set its User-Agent), with a way to reach
   the app's maker: what the sites' API rules ask of a client. */
const CLIENT_ID = `NgGallery/${APP_VERSION} (contact@pawbs.app)`

export interface SiteAuth {
  username: string
  apiKey: string
}

export interface SiteEndpoint {
  url: string
  auth?: SiteAuth | null
}

/** Lower runs first. */
export enum Priority {
  User = 0,
  Viewer = 1,
  Suggest = 2,
  Background = 3,
  Idle = 4,
}

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'DELETE' | 'PUT' | 'PATCH'
  params?: Record<string, string | number | boolean | undefined | null>
  /** Form fields; an array is sent as repeated fields (`post_ids[]`). */
  body?: Record<string, string | number | boolean | undefined | null | (string | number)[]>
  priority?: Priority
  signal?: AbortSignal
  /** Send the account with this request (needs a preflight, so it costs a round trip). */
  auth?: boolean
  /** Cache a GET answer for this many ms (default 60 s, 0 to skip). */
  ttl?: number
  /** A check of an address or an account being entered: what it meets says nothing about the site in
      use (services/siteHealth). */
  trial?: boolean
}

interface Job {
  priority: number
  seq: number
  run: () => void
  signal?: AbortSignal
  /** Called instead of run when the job is cancelled while still waiting: its promise must settle. */
  drop: () => void
}

/* Token bucket: about two requests a second, with a small burst. On top of it, never more than two
   requests start within any second: the sites' hard limit (the burst alone let three through at
   once). What runs in the background (follow checks, tag categories, pages loaded ahead) keeps to
   one a second, the pace the sites ask clients to hold for long; what the person waits for passes
   ahead of it in the queue. */
const PER_SECOND = 2
const BACKGROUND_GAP_MS = 1000
/* The sites' limit is the browser's, not a tab's: two or three tabs of the app together went past 2
   requests a second. Each start is now asked for under one lock shared by the app's tabs (Web Locks),
   against the starts of the last second kept in a small database of its own (IndexedDB: what one tab
   wrote, the next reads; messages between tabs arrived too late, and tabs waking at the same moment
   started together). A tab alone gets its turn at once (a few ms). Without Web Locks or storage,
   each tab keeps to its own limit, as before. */
const RATE_DB = 'pawbs-rate'
let rateDb: Promise<IDBDatabase | null> | null = null
function openRateDb(): Promise<IDBDatabase | null> {
  return (rateDb ??= new Promise((resolve) => {
    try {
      if (typeof navigator === 'undefined' || !navigator.locks || typeof indexedDB === 'undefined') return resolve(null)
      const req = indexedDB.open(RATE_DB, 1)
      req.onupgradeneeded = () => req.result.createObjectStore('s')
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => resolve(null)
      req.onblocked = () => resolve(null)
    } catch {
      resolve(null)
    }
  }))
}
/** A start for this tab within the limit of all the app's tabs: 0 when granted (and counted), else
    how long to wait. */
async function sharedTurn(): Promise<number> {
  const d = await openRateDb()
  if (!d) return 0
  try {
    return await navigator.locks.request(RATE_DB, () =>
      new Promise<number>((resolve) => {
        const tx = d.transaction('s', 'readwrite')
        const os = tx.objectStore('s')
        const got = os.get('starts')
        got.onsuccess = () => {
          const now = Date.now()
          const list = (Array.isArray(got.result) ? (got.result as unknown[]) : [])
            .filter((t): t is number => typeof t === 'number' && now - t < 1000 && t <= now + 1000)
            .sort((a, b) => a - b)
          if (list.length >= PER_SECOND) return resolve(Math.max(1, Math.ceil(list[list.length - PER_SECOND] + 1000 - now)))
          list.push(now)
          os.put(list, 'starts')
          tx.oncomplete = () => resolve(0)
        }
        tx.onerror = tx.onabort = () => resolve(0)
      }),
    )
  } catch {
    return 0
  }
}
class Scheduler {
  private queue: Job[] = []
  private tokens = 3
  private readonly capacity = 3
  private readonly ratePerMs = 2 / 1000
  private last = performance.now()
  private timer: number | null = null
  /** When the timer fires. */
  private due = 0
  private seq = 0
  private active = 0
  private readonly maxActive = 4
  /** When the requests of the last second started. */
  private starts: number[] = []
  /** When the last background request started. */
  private lastBackground = -Infinity

  schedule(priority: number, run: () => Promise<void>, signal: AbortSignal | undefined, drop: () => void): void {
    const job: Job = {
      priority,
      seq: this.seq++,
      signal,
      drop,
      run: () => {
        this.active++
        run().finally(() => {
          this.active--
          this.pump()
        })
      },
    }
    this.queue.push(job)
    this.queue.sort((a, b) => a.priority - b.priority || a.seq - b.seq)
    // Cancelled while waiting: out of the queue and settled at once (not at the next pump, which may
    // be seconds away when the budget is spent).
    signal?.addEventListener(
      'abort',
      () => {
        const i = this.queue.indexOf(job)
        if (i < 0) return
        this.queue.splice(i, 1)
        job.drop()
      },
      { once: true },
    )
    this.pump()
  }

  private refill() {
    const now = performance.now()
    this.tokens = Math.min(this.capacity, this.tokens + (now - this.last) * this.ratePerMs)
    this.last = now
  }

  private pump() {
    // (Jobs cancelled before they were queued.) A dropped job's promise is settled, never forgotten:
    // an unsettled one stayed "in flight" for good, and every later identical request waited on it.
    this.queue = this.queue.filter((j) => {
      if (!j.signal?.aborted) return true
      j.drop()
      return false
    })
    if (this.asking) return
    while (this.queue.length && this.active < this.maxActive) {
      this.refill()
      const now = performance.now()
      this.starts = this.starts.filter((t) => now - t < 1000)
      let wait = 0
      if (this.tokens < 1) wait = Math.ceil((1 - this.tokens) / this.ratePerMs)
      if (this.starts.length >= PER_SECOND) wait = Math.max(wait, Math.ceil(this.starts[0] + 1000 - now))
      // (The queue is sorted: a background job first means only background jobs wait.)
      const background = this.queue[0].priority >= Priority.Background
      if (background) wait = Math.max(wait, Math.ceil(this.lastBackground + BACKGROUND_GAP_MS - now))
      if (wait > 0) return this.wakeIn(wait)
      // This tab may start one: the app's other tabs have their say (sharedTurn), then the first job
      // in the queue at that moment starts.
      this.asking = true
      void sharedTurn().then((later) => {
        this.asking = false
        if (later > 0) return this.wakeIn(later)
        this.startFirst()
        this.pump()
      })
      return
    }
  }
  /** Whether this tab is asking the others for a turn (one at a time). */
  private asking = false
  private startFirst() {
    const job = this.queue.shift()
    if (!job) return // (cancelled meanwhile: the turn goes unused)
    const now = performance.now()
    this.refill()
    this.tokens -= 1
    this.starts.push(now)
    if (job.priority >= Priority.Background) this.lastBackground = now
    job.run()
  }
  private wakeIn(wait: number) {
    // A sooner turn (the second's oldest start expiring before the bucket refills) moves the timer up.
    const now = performance.now()
    if (this.timer == null || now + wait < this.due) {
      if (this.timer != null) clearTimeout(this.timer)
      this.due = now + wait
      this.timer = window.setTimeout(() => {
        this.timer = null
        this.pump()
      }, wait)
    }
  }

  /** Back off after the site says "too many requests". */
  penalize(ms: number) {
    this.tokens = Math.min(this.tokens, -ms * this.ratePerMs)
  }
}

/** How long a request may take, answer included (a page of 320 posts on a slow phone connection fits). */
const REQUEST_TIMEOUT_MS = 30_000

const scheduler = new Scheduler()
const inflight = new Map<string, Promise<unknown>>()
const cache = new Map<string, { at: number; ttl: number; data: unknown }>()
const CACHE_MAX = 300

/* A reload the person asked for (Reload, pull down at the top) wants the site's answer now, not the
   one kept from a minute ago: for a few seconds kept answers are not used (new ones are still kept). */
let freshUntil = 0
export function freshAnswers(ms = 4000) {
  freshUntil = performance.now() + ms
}

function cacheGet(key: string): unknown | undefined {
  if (performance.now() < freshUntil) return undefined
  const hit = cache.get(key)
  if (!hit) return undefined
  if (performance.now() - hit.at > hit.ttl) {
    cache.delete(key)
    return undefined
  }
  return hit.data
}

function cacheSet(key: string, data: unknown, ttl: number) {
  // Expired answers go now, not once 300 newer ones have pushed them out (tens of MB kept in a long
  // session).
  const now = performance.now()
  for (const [k, v] of cache) if (now - v.at > v.ttl) cache.delete(k)
  if (cache.size >= CACHE_MAX) {
    const first = cache.keys().next().value
    if (first !== undefined) cache.delete(first)
  }
  cache.set(key, { at: performance.now(), ttl, data })
}

export function clearApiCache() {
  cache.clear()
}

export function normalizeSiteUrl(input: string): string {
  let s = input.trim()
  if (!s) return ''
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s
  try {
    const u = new URL(s)
    // A host name, or nothing: some browsers take "exa mple.com" and encode the space into the name.
    if (u.hostname.includes('%')) return ''
    // Keep a path prefix if the API lives below the root, but drop page paths people paste.
    let path = u.pathname.replace(/\/+$/, '')
    path = path.replace(/\/(posts|post|pools|tags|wiki_pages|favorites|popular|explore)(\/.*)?$/i, '')
    path = path.replace(/\.json$/i, '')
    return `${u.protocol}//${u.host}${path}`
  } catch {
    return ''
  }
}

function encodeParams(params: RequestOptions['params']): string {
  const sp = new URLSearchParams()
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null || v === '') continue
      sp.append(k, String(v))
    }
  }
  sp.append('_client', CLIENT_ID)
  return sp.toString()
}

function authHeader(auth: SiteAuth): string {
  const raw = `${auth.username}:${auth.apiKey}`
  // btoa needs Latin-1; encode UTF-8 names safely.
  const bytes = new TextEncoder().encode(raw)
  let bin = ''
  bytes.forEach((b) => (bin += String.fromCharCode(b)))
  return 'Basic ' + btoa(bin)
}

/** The site's reason, in words: its message, or its errors, as a list or by field ("name": ["is too
    short"] reads "Name is too short"; it was read only as a list, and a refusal by field said nothing). */
function reasonOf(j: Record<string, unknown>): string | null {
  const m = j.message ?? j.reason
  if (typeof m === 'string' && m) return m
  const e = j.errors
  if (Array.isArray(e)) return e.filter((x) => typeof x === 'string').join(', ') || null
  if (e && typeof e === 'object') {
    const parts = Object.entries(e as Record<string, unknown>).flatMap(([field, v]) =>
      (Array.isArray(v) ? v : [v]).filter((x): x is string => typeof x === 'string' && !!x).map((x) => `${field.replace(/_/g, ' ')} ${x}`),
    )
    const text = parts.slice(0, 2).join('; ')
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : null
  }
  return null
}

function messageFor(status: number, body: unknown): string {
  // A web page where an answer was due: the site's protection (its visitor check), not the API.
  if (status === 403 && body === null) return 'The site’s protection turned this request away. Apps cannot pass its visitor check: wait a few minutes and retry'
  const j = body as Record<string, unknown> | null
  const fromBody = j && typeof j === 'object' ? reasonOf(j) : null
  const detail = typeof fromBody === 'string' && fromBody && !fromBody.startsWith('SessionLoader') ? ` · ${fromBody}` : ''
  switch (status) {
    case 401:
      return 'The site refused the account: check the user name and API key (a key can also have expired or been deleted on the site)' + detail
    case 403:
      return 'The site refused this request' + detail
    case 404:
      // The site's own wording ("not found") would only repeat it.
      return 'Not found on the site' + (/not found/i.test(detail) ? '' : detail)
    case 410:
      return 'Past the last page the site allows' + detail
    case 421:
    case 429:
      return 'The site is limiting requests: wait a few seconds and retry'
    case 422:
      // The site's own reason alone ("Name is too short", "You must be 3 days old to downvote posts"):
      // it is a rule of the site, not a request it could not read.
      return detail ? detail.slice(3) : 'The site could not read the request'
    case 500:
      return 'The site failed to answer (error 500)' + detail
    case 502:
    case 503:
    case 504:
      return `The site is busy or down (error ${status})`
    default:
      return `The site answered ${status}` + detail
  }
}

export async function apiRequest<T = unknown>(site: SiteEndpoint, path: string, opts: RequestOptions = {}): Promise<T> {
  const method = opts.method ?? 'GET'
  // Only ever to a web address: with none, the request would go to this app's own server instead.
  if (!/^https?:\/\//i.test(site.url)) throw new ApiError(0, 'This site has no address: edit it in Settings › Sites')
  if (!currentSite) warmUp(site.url)
  const useAuth = !!(opts.auth && site.auth?.username && site.auth?.apiKey)
  const url = `${site.url}${path}?${encodeParams(opts.params)}`
  const key = `${method} ${url} ${useAuth ? site.auth!.username : ''}`
  const ttl = opts.ttl ?? 60_000
  const watched = !opts.trial

  if (method === 'GET' && ttl > 0) {
    const hit = cacheGet(key)
    if (hit !== undefined) return hit as T
    const pending = inflight.get(key)
    // The same request already on its way: share it. If whoever started it cancels it, this caller
    // (not cancelled itself) asks again on its own instead of getting the cancellation.
    if (pending) {
      return (pending as Promise<T>).catch((e: unknown) => {
        if ((e as Error)?.name === 'AbortError' && !opts.signal?.aborted) return apiRequest<T>(site, path, opts)
        throw e
      })
    }
  }

  // The site is not answering: what runs in the background waits (services/siteHealth).
  if (watched && (opts.priority ?? Priority.User) >= Priority.Background && !backgroundAllowed(site.url)) {
    return Promise.reject(new ApiError(0, 'Not asked: the site is not answering for now'))
  }

  const promise = new Promise<T>((resolve, reject) => {
    const attempt = (tries: number) => {
      scheduler.schedule(
        opts.priority ?? Priority.User,
        async () => {
          if (opts.signal?.aborted) {
            reject(new DOMException('Aborted', 'AbortError'))
            return
          }
          const headers: Record<string, string> = { Accept: 'application/json' }
          let body: string | undefined
          if (useAuth) headers.Authorization = authHeader(site.auth!)
          if (opts.body) {
            const sp = new URLSearchParams()
            for (const [k, v] of Object.entries(opts.body)) {
              if (Array.isArray(v)) v.forEach((x) => sp.append(k, String(x)))
              else if (v !== undefined && v !== null) sp.append(k, String(v))
            }
            body = sp.toString()
            headers['Content-Type'] = 'application/x-www-form-urlencoded'
          }
          let res: Response
          // What the user is waiting for goes ahead of the thumbnails sharing the network; prefetches
          // and background checks step aside.
          const p = opts.priority ?? Priority.User
          const fetchPriority: RequestPriority = p <= Priority.Viewer ? 'high' : p >= Priority.Background ? 'low' : 'auto'
          // A connection that stalls (a network handover, a captive portal) never ends by itself: four
          // of those would fill the scheduler and hold every later request behind them.
          const limit = new AbortController()
          let timedOut = false
          const timer = setTimeout(() => {
            timedOut = true
            limit.abort()
          }, REQUEST_TIMEOUT_MS)
          const cancel = () => limit.abort()
          if (opts.signal?.aborted) limit.abort()
          else opts.signal?.addEventListener('abort', cancel, { once: true })
          const release = () => {
            clearTimeout(timer)
            opts.signal?.removeEventListener('abort', cancel)
          }
          try {
            res = await fetch(url, {
              method,
              headers,
              body,
              signal: limit.signal,
              credentials: 'omit',
              referrerPolicy: 'strict-origin-when-cross-origin',
              priority: fetchPriority,
            })
          } catch (e) {
            release()
            if ((e as Error).name === 'AbortError' && !timedOut) return reject(e)
            // A dropped connection is tried once more; a stalled one is not (30 s more of waiting,
            // ~61 s in all before the page could say anything).
            if (tries < 1 && method === 'GET' && !timedOut) {
              setTimeout(() => attempt(tries + 1), 800)
              return
            }
            if (watched) void noteFailure(site.url, 'no-answer')
            return reject(
              new ApiError(
                0,
                navigator.onLine === false
                  ? 'Offline: this device has no connection. Retry once it is back.'
                  : timedOut
                    ? 'The site took too long to answer: check your connection and retry'
                    : 'No answer from the site: check the address and your connection',
              ),
            )
          }
          // A body cut off on the way is a failed request, not an empty answer (which would be cached
          // and taken for "no posts", "no tags" for minutes).
          let text: string
          try {
            text = await res.text()
          } catch (e) {
            release()
            if ((e as Error).name === 'AbortError' && !timedOut) return reject(e)
            // A dropped connection is tried once more; a stalled one is not (30 s more of waiting,
            // ~61 s in all before the page could say anything).
            if (tries < 1 && method === 'GET' && !timedOut) {
              setTimeout(() => attempt(tries + 1), 800)
              return
            }
            return reject(new ApiError(0, 'The answer from the site was cut off: check your connection'))
          }
          release()
          let data: unknown = null
          if (text) {
            try {
              data = JSON.parse(text)
            } catch {
              data = null
            }
          }
          if (!res.ok) {
            if ((res.status === 429 || res.status === 503 || res.status === 421) && tries < 2 && method === 'GET') {
              scheduler.penalize(1500 * (tries + 1))
              setTimeout(() => attempt(tries + 1), 1500 * (tries + 1))
              return
            }
            if (watched) {
              if (res.status === 401 && useAuth) noteKeyRefused(site.url)
              else if (res.status === 403 && data === null) void noteFailure(site.url, 'blocked', 403)
              else if (res.status >= 500) void noteFailure(site.url, 'down', res.status)
            }
            return reject(new ApiError(res.status, messageFor(res.status, data)))
          }
          if (watched) noteOk(site.url, useAuth)
          if (data === null && method === 'GET') {
            return reject(new ApiError(res.status, text ? 'No gallery answered at this address' : 'The site sent an empty answer'))
          }
          // (Not a very large answer: kept for a minute, it would weigh more than it saves.)
          if (method === 'GET' && ttl > 0 && text.length < 3_000_000) cacheSet(key, data, ttl)
          resolve(data as T)
        },
        opts.signal,
        () => reject(new DOMException('Aborted', 'AbortError')),
      )
    }
    attempt(0)
  })

  if (method === 'GET') {
    inflight.set(key, promise)
    const forget = () => {
      if (inflight.get(key) === promise) inflight.delete(key)
    }
    promise.finally(forget).catch(() => {})
    // Cancelled: new callers start afresh rather than joining it.
    opts.signal?.addEventListener('abort', forget, { once: true })
  }
  return promise
}

/* ---------- Connections ----------
   Browsers keep one multiplexed HTTP/2 or HTTP/3 connection per host open by themselves; what the
   app can do is open it before the first request needs it, and open the right one: API calls (fetch
   without credentials) and pictures (<img>, <video>) travel on separate connection pools, so each
   host is warmed for the kind of traffic it gets, never both (a second, unused handshake). */
type ConnKind = 'api' | 'media'
const warmed = new Map<string, HTMLLinkElement>()
export function preconnect(url: string | null | undefined, kind: ConnKind = 'media') {
  if (!url) return
  let origin: string
  try {
    origin = new URL(url).origin
  } catch {
    return
  }
  const key = `${kind} ${origin}`
  if (warmed.has(key)) return
  const link = document.createElement('link')
  link.rel = 'preconnect'
  link.href = origin
  if (kind === 'api') link.crossOrigin = 'anonymous'
  document.head.appendChild(link)
  warmed.set(key, link)
}

/* The hosts a site serves its files from, remembered per site, so the next start opens them along
   with the API instead of after the first answer (the first thumbnails then skip a handshake). */
const MEDIA_HOSTS_KEY = 'ngg:media-hosts'
let currentSite = ''
/* With encryption on, nothing readable is kept outside the vault: the hosts (they name the site and
   its file servers) stay in memory only, and the copy left from before goes. */
let memHosts: Record<string, string[]> | null = null
function readHosts(): Record<string, string[]> {
  if (vaultMeta()) {
    if (!memHosts) {
      memHosts = {}
      try {
        localStorage.removeItem(MEDIA_HOSTS_KEY)
      } catch {
        /* nothing to remove */
      }
    }
    return memHosts
  }
  try {
    return JSON.parse(localStorage.getItem(MEDIA_HOSTS_KEY) ?? '{}') ?? {}
  } catch {
    return {}
  }
}
export function rememberMediaHost(fileUrl: string | null | undefined) {
  if (!fileUrl || !currentSite) return
  let origin: string
  try {
    origin = new URL(fileUrl).origin
  } catch {
    return
  }
  preconnect(origin, 'media')
  const all = readHosts()
  const list = all[currentSite] ?? []
  if (list[0] === origin) return
  all[currentSite] = [origin, ...list.filter((o) => o !== origin)].slice(0, 3)
  if (vaultMeta()) return void (memHosts = all)
  try {
    localStorage.setItem(MEDIA_HOSTS_KEY, JSON.stringify(all))
  } catch {
    /* storage full or blocked: only the head start is lost */
  }
}
/** Open the connections a site will need: its API, and the file hosts it used last time. */
export function warmUp(siteUrl: string | null | undefined) {
  if (!siteUrl) return
  try {
    currentSite = new URL(siteUrl).origin
  } catch {
    return
  }
  preconnect(siteUrl, 'api')
  for (const host of readHosts()[currentSite] ?? []) preconnect(host, 'media')
}
/* Idle connections get closed (by the browser or the server) after a few minutes. When the page
   comes back into use (tab shown again, back online, first touch after a long pause), open them
   again ahead of the request that is about to follow. */
let lastUse = performance.now()
function rewarm() {
  for (const [key, link] of warmed) {
    const fresh = link.cloneNode() as HTMLLinkElement
    link.replaceWith(fresh)
    warmed.set(key, fresh)
  }
}
if (typeof window !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') rewarm()
  })
  window.addEventListener('online', rewarm)
  window.addEventListener(
    'pointerdown',
    () => {
      const now = performance.now()
      if (now - lastUse > 90_000) rewarm()
      lastUse = now
    },
    { capture: true, passive: true },
  )
}
