import { defineStore } from 'pinia'
import { computed, ref, shallowRef, watch } from 'vue'
import { persistentScoped } from './persist'
import { useSites } from './sites'
import { useSettings } from './settings'
import { useUi } from './ui'
import { useVotes } from './votes'
import { fromSnapshot, mergeSnapshot, postHasFiles, sameSnapshot, snapshotHasFiles, toSnapshot, type Snapshot } from '@/api/snapshot'
import type { Post } from '@/api/types'
import { addRemoteFavorite, removeRemoteFavorite } from '@/api/endpoints'
import { ApiError, Priority } from '@/api/client'

export const useFavorites = defineStore('favorites', () => {
  const sites = useSites()
  const scope = computed(() => sites.dataScope) // e621 and e926: one set (stores/sites)
  /** Newest first. */
  const items = persistentScoped<Snapshot[]>(scope, 'fav', () => [])
  const ids = computed(() => new Set(items.value.map((s) => s.i)))
  // (Shown, and counted, on the site in use: on e926, only the safe ones of a set shared with e621.)
  const count = computed(() => (sites.sfw ? items.value.reduce((n, s) => n + (s.r === 's' ? 1 : 0), 0) : items.value.length))

  // Posts are rebuilt lazily and kept stable between renders.
  const cache = new Map<number, Post>()
  const posts = shallowRef<Post[]>([])
  watch(
    [items, () => sites.sfw],
    ([list]) => {
      posts.value = list.filter((s) => sites.shows(s.r)).map((s) => {
        let p = cache.get(s.i)
        if (!p) {
          p = fromSnapshot(s)
          cache.set(s.i, p)
        }
        return p
      })
    },
    { immediate: true, deep: true },
  )
  watch(scope, () => cache.clear())
  // (The account's favourites are the site's own: another site, even e926 after e621, asks again.)
  watch(
    () => sites.scope,
    () => (remote.value = new Map()),
  )

  function has(id: number) {
    return ids.value.has(id)
  }

  /* The account's favourites follow through one outbox, sent one request at a time and below the
     person's own requests: a bulk change of 300 posts held every search for minutes, and the site
     takes an account's favourite changes one at a time anyway (four at once answered in ~6 s each).
     Each entry holds the state wanted, so a quick toggle sends only the last one, and a change undone
     before it went out cancels out (an Undo right after a bulk change sends nothing). "Too many
     requests" waits and tries again. What still fails is said once, with Retry; the mark goes back to
     what the account has, and the change is sent again at the next start. */
  interface Change {
    scope: string
    id: number
    add: boolean
    /** What the account had before this change was asked for. */
    from: boolean
    tries: number
  }
  const outbox = new Map<string, Change>()
  const remoteSent = new Map<string, boolean>() // by site and post: what the account was last told
  const inFlight = new Map<string, boolean>() // by site and post: what is being sent right now
  /** Changes that did not reach the account, per site and for that account only: sent again at the
      next start (or Retry). */
  const unsent = persistentScoped<{ user: string; list: [number, boolean][] }>(
    computed(() => sites.scope),
    'fav-unsent',
    () => ({ user: '', list: [] }),
  )
  const me = () => sites.active?.username.toLowerCase() ?? ''
  let working = false
  let failed: { c: Change; reason: string }[] = []
  const syncing = () => sites.hasAccount && useSettings().s.syncRemoteFavorites

  /** Ask for the account to have (add) or not have the post. */
  function want(id: number, add: boolean) {
    if (!sites.hasAccount) return
    const scope = sites.scope
    const key = `${scope}:${id}`
    const queued = outbox.get(key)
    if (queued) {
      if (add === queued.from) outbox.delete(key) // undone before it was sent
      else queued.add = add
      return
    }
    // What the account will say once what is on its way lands (an Undo while the change it undoes is
    // being sent must still go out after it).
    const told = inFlight.has(key) ? inFlight.get(key) : remoteSent.get(key)
    if (told === add) return // the account already says so
    outbox.set(key, { scope, id, add, from: told ?? !add, tries: 0 })
    void work()
  }

  async function work() {
    if (working) return
    working = true
    try {
      while (outbox.size) {
        const [key, c] = outbox.entries().next().value as [string, Change]
        outbox.delete(key)
        // Another site in use since (another account): never sent to that one.
        if (c.scope !== sites.scope || !sites.hasAccount) continue
        inFlight.set(key, c.add)
        try {
          if (c.add) await addRemoteFavorite(c.id, Priority.Background)
          else await removeRemoteFavorite(c.id, Priority.Background)
          remoteSent.set(key, c.add)
        } catch (e) {
          const status = e instanceof ApiError ? e.status : 0
          const msg = (e as Error).message
          // Already in / not in the account's favourites: that is the state wanted.
          if (status === 404 || status === 422 || /already|not found/i.test(msg)) {
            remoteSent.set(key, c.add)
            continue
          }
          if ((status === 429 || status === 503) && c.tries < 3) {
            await new Promise((r) => setTimeout(r, 2000 * (c.tries + 1)))
            if (!outbox.has(key)) outbox.set(key, { ...c, tries: c.tries + 1 }) // (unless changed meanwhile)
            continue
          }
          failed.push({ c, reason: msg })
        } finally {
          inFlight.delete(key)
        }
      }
    } finally {
      working = false
    }
    if (failed.length) report()
  }

  function report() {
    const list = failed
    failed = []
    const keep = new Map(unsent.value.user === me() ? (unsent.value.list ?? []) : [])
    for (const { c } of list) {
      if (c.scope !== sites.scope || outbox.has(`${c.scope}:${c.id}`)) continue // changed again since
      setRemote(c.id, c.from)
      keep.set(c.id, c.add)
    }
    unsent.value = { user: me(), list: [...keep] }
    const n = list.length
    const what = n === 1 ? 'The account’s favourites were not updated' : `${n} changes did not reach the account’s favourites`
    useUi().toast(`${what} (${list[0].reason}): sent again at the next start`, {
      tone: 'warn',
      action: { label: 'Retry', run: sendUnsent },
    })
  }

  function sendUnsent() {
    const { user, list = [] } = unsent.value
    if (!list.length) return
    unsent.value = { user: '', list: [] }
    if (user !== me()) return // another account's: not this one's to receive
    for (const [id, add] of list) {
      // Kept in step with favourites here: what they hold now, whatever was wanted when it failed.
      const wanted = syncing() ? has(id) : add
      setRemote(id, wanted)
      want(id, wanted)
    }
  }
  // At start (and on signing in), what did not go through last time goes, once the first page has
  // had its turn.
  watch(
    () => sites.hasAccount && sites.scope,
    (on) => {
      if (on && unsent.value.list?.length) window.setTimeout(sendUnsent, 5000)
    },
    { immediate: true },
  )

  function add(post: Post, opts: { remote?: boolean } = {}) {
    if (has(post.id)) return
    const snap = toSnapshot(post)
    snap.a = Date.now()
    items.value.unshift(snap)
    cache.set(post.id, post)
    if (opts.remote !== false && syncing()) want(post.id, true)
  }

  function remove(id: number, opts: { remote?: boolean } = {}) {
    if (has(id)) items.value = items.value.filter((s) => s.i !== id)
    cache.delete(id)
    if (opts.remote !== false && syncing()) want(id, false)
  }

  /* What the account says, as last changed here; posts loaded with the account also carry it. */
  const remote = ref(new Map<number, boolean>())

  /** Saved here, or in the account's favourites (when the site told us, or we changed it). */
  function isSaved(post: Post): boolean {
    if (ids.value.has(post.id)) return true
    if (!sites.hasAccount) return false
    return remote.value.get(post.id) ?? post.isFavorited
  }

  function setRemote(id: number, on: boolean) {
    if (!sites.hasAccount) return
    const next = new Map(remote.value)
    next.set(id, on)
    remote.value = next
  }

  function toggle(post: Post): boolean {
    if (isSaved(post)) {
      const onlyThere = !has(post.id)
      remove(post.id)
      // Only in the account's favourites, with "Also save favourites to the account" off: removing
      // it is about the account (the button said "Remove"; it used to change nothing anywhere).
      if (onlyThere && !syncing()) want(post.id, false)
      setRemote(post.id, false)
      return false
    }
    add(post)
    setRemote(post.id, true)
    // Settings › Account › Vote up what you save: an up vote on the account too (never one taken back).
    if (sites.hasAccount && useSettings().s.upvoteOnFavorite) {
      useVotes()
        .upvote(post)
        .catch((e: Error) => useUi().toast(`Saved, but the vote up did not go through: ${e.message}`, { tone: 'warn' }))
    }
    return true
  }

  /** Add many (import), keeping existing entries; returns how many were new. An entry already here
      that lost its files is repaired from the imported copy. */
  function addMany(list: Post[]): number {
    let n = 0
    const now = Date.now()
    const fresh: Snapshot[] = []
    const taken = new Set<number>()
    for (const p of list) {
      if (ids.value.has(p.id)) {
        repair(p)
        continue
      }
      if (taken.has(p.id)) continue
      taken.add(p.id)
      const s = toSnapshot(p)
      s.a = now - n
      fresh.push(s)
      n++
    }
    if (n) items.value = [...fresh, ...items.value]
    return n
  }

  /** Refresh stored copies with newer data (URLs, scores, tags, rating) when a post is seen again. A
      copy that came without files keeps the stored ones (api/snapshot mergeSnapshot). */
  function refresh(post: Post) {
    if (post.partial || !ids.value.has(post.id)) return
    const idx = items.value.findIndex((s) => s.i === post.id)
    if (idx < 0) return
    const old = items.value[idx]
    const next = mergeSnapshot(old, toSnapshot(post))
    if (sameSnapshot(old, next)) return
    items.value[idx] = next
    // The grid shows the fresh post when it has its files; otherwise the merged copy, rebuilt.
    if (postHasFiles(post)) cache.set(post.id, post)
    else cache.delete(post.id)
  }

  /** A post seen with its files (a list, an import) mends a stored copy that has none. */
  function repair(post: Post) {
    if (!ids.value.has(post.id) || !postHasFiles(post)) return
    const old = items.value.find((s) => s.i === post.id)
    if (old && !snapshotHasFiles(old)) refresh(post)
  }

  function clear() {
    items.value = []
    cache.clear()
  }

  return { items, posts, ids, count, has, isSaved, add, remove, toggle, addMany, refresh, repair, clear }
})
