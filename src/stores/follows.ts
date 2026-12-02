import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { persistent, persistentScoped } from './persist'
import { looksExplicit } from '@/utils/sfwWords'
import { useSites } from './sites'
import { useSettings } from './settings'
import { useTagCache } from './tagcache'
import { usePoolLibrary } from './poolLibrary'
import { searchPosts } from '@/api/endpoints'
import { Priority } from '@/api/client'
import { countSynced, syncFollows, type SyncReport } from '@/services/followSync'
import { countGrouped, type Count } from '@/services/followGroups'
import { useBlacklist } from './blacklist'
import { useUi } from './ui'
import type { Post } from '@/api/types'

export interface Follow {
  /** What is followed: a tag, or a whole search (any query, since 1.15.0). */
  tag: string
  /** A name given to a search (saved searches before 1.15.0 had one). */
  name?: string
  /** Newest post id already seen (0: none yet; the next check takes the site's newest as the start). */
  lastSeen: number
  /** When it was last marked seen: results say "new since" then. */
  seenAt?: number
  /** New posts at the last check (capped at CHECK_LIMIT). */
  fresh: number
  /** The newest post the last check counted: marking the tag seen moves lastSeen up to it. */
  newest?: number
  checkedAt: number
  addedAt: number
  /** Synced with the account (services/followSync): the tag as the account holds it (an alias
      followed here is stored as the tag it points to). */
  synced?: string
  /** The account would not take it (the site's reason): followed here only. */
  localOnly?: string
  /** Synced, then gone from the account: kept here, not added back, until the person chooses. */
  removedOnAccount?: boolean
}

/** Sync with the account's followed tags (services/followSync), per data scope. */
export interface FollowSync {
  on: boolean
  /** The account last synced with. */
  user: string
  /** Tags (as the account holds them) unfollowed here by the person since the last sync: removed
      from the account at the next one. Nothing else is ever removed there. */
  pending?: string[]
  at: number
  error: string
}

const CHECK_LIMIT = 100
const AUTO_CHECK_MS = 30 * 60_000

/* Followed tags and searches: a client-side watch list. A check asks the site for posts newer than
   the last one seen, one follow at a time at background priority, then the saved pools' page counts
   (stores/poolLibrary). Saved searches became follows in 1.15.0 (stores/boardData moves them). */
export const useFollows = defineStore('follows', () => {
  const sites = useSites()
  const scope = computed(() => sites.dataScope) // e621 and e926: one set (stores/sites)
  const list = persistentScoped<Follow[]>(scope, 'follows', () => [])
  const checking = ref(false)
  const progress = ref(0)
  const sync = persistentScoped<FollowSync>(scope, 'follows:sync', () => ({ on: false, user: '', pending: [], at: 0, error: '' }))
  /** Accounts ("address|name") whose first sign-in here has turned sync on (services/followSync):
      later sign-ins keep whatever was chosen since. */
  const signedInBefore = persistent<string[]>('follows:signed-in', [])
  const syncing = ref(false)
  /** Asked while a sync was running (a follow or unfollow meanwhile): one more once it ends. */
  let again = false
  /** Sync now; resolves with what moved, or null when it failed (the reason in sync.error). */
  async function syncNow(retry = false): Promise<SyncReport | null> {
    if (syncing.value) again = true
    if (syncing.value || !sync.value.on || !sites.hasAccount) return null
    syncing.value = true
    let ok = false
    try {
      const r = await syncFollows({ retry })
      ok = true
      return r
    } catch (e) {
      sync.value.error = (e as Error).message || String(e)
      return null
    } finally {
      syncing.value = false
      // (Not after a failure: the next change or start tries again, rather than a loop.)
      if (again && ok) window.setTimeout(() => void syncNow(), 1000)
      again = false
    }
  }
  /** Sync off: the follows stay as they are; turned on again later, both lists merge (nothing removed).
      Each tag's link to the account's (an alias and the tag it stands for) is kept: an import or
      export meanwhile would otherwise follow or send the same tag twice under its two names. */
  function stopSync() {
    sync.value = { on: false, user: sync.value.user, pending: [], at: 0, error: '' }
    for (const f of list.value) {
      delete f.localOnly
      delete f.removedOnAccount
    }
  }

  /** The follows to show on the site in use: on e926, not the tags of a set shared with e621 that read
      as adult (utils/sfwWords). The list itself keeps them all. */
  const shown = computed(() => (sites.sfw ? list.value.filter((f) => !looksExplicit(f.tag, f.name)) : list.value))
  const totalFresh = computed(() => shown.value.reduce((n, f) => n + f.fresh, 0))
  /** The follow of a tag or a search, as typed anywhere (spaces, case and a lone tag's - or ~ aside). */
  const find = (q: string): Follow | undefined => {
    const k = normalize(q)
    return k ? list.value.find((f) => f.tag === k) : undefined
  }
  const isFollowed = (tag: string) => !!find(tag)

  // Lists saved before 1.5.0 could hold the same tag twice (fast repeated adds): merge them.
  watch(
    () => [scope.value, list.value.length],
    () => {
      const byTag = new Map<string, Follow>()
      for (const f of list.value) {
        const kept = byTag.get(f.tag)
        if (kept) kept.lastSeen = Math.max(kept.lastSeen, f.lastSeen)
        else byTag.set(f.tag, f)
      }
      if (byTag.size < list.value.length) list.value = [...byTag.values()]
    },
    { immediate: true },
  )

  /** A plain tag (not a query with metatags, spaces or wildcards): it has a category and a colour. */
  const isPlainTag = (tag: string) => !/[\s:*]/.test(tag)
  // Synced: a tag followed or unfollowed here reaches the account a few seconds later.
  let syncTimer: number | null = null
  watch(
    () => (sync.value.on ? list.value.filter((f) => isPlainTag(f.tag)).map((f) => f.tag).sort().join(' ') : null),
    (now, before) => {
      if (now == null || before == null || now === before) return
      if (syncTimer != null) clearTimeout(syncTimer)
      syncTimer = window.setTimeout(() => {
        syncTimer = null
        void syncNow()
      }, 4000)
    },
  )
  // Followed tags show in their category colour: look up the ones not known yet (one batched
  // request, remembered across visits), quietly in the background.
  const tagcache = useTagCache()
  watch(
    () => [sites.scope, list.value.length],
    () => void tagcache.ensure(list.value.map((f) => f.tag).filter(isPlainTag), Priority.Background),
    { immediate: true },
  )
  /** The colour class of a followed tag (general until its category is known); none for a query. */
  const categoryClass = (tag: string) => (isPlainTag(tag) ? `cat-${tagcache.category(tag) ?? 0}` : '')

  /* The newest post on the whole site: "new since following" counts from it. Post ids only grow, so
     a single answer serves any number of tags followed at once, instead of one lookup per tag. */
  let newest: { scope: string; at: number; id: number } | null = null
  async function siteNewest(): Promise<number> {
    const at = sites.scope
    if (newest && newest.scope === at && Date.now() - newest.at < 60_000) return newest.id
    const r = await searchPosts('', { limit: 1, priority: Priority.User, ttl: 0, files: false })
    const id = r[0]?.id ?? 0
    if (id && sites.scope === at) newest = { scope: at, at: Date.now(), id }
    return id
  }

  /** A tag as followed: lower case, without a leading - or ~ (operators from a pasted query). A
      search: lower case, its words one space apart. */
  function normalize(raw: string): string {
    const q = raw.trim().toLowerCase().replace(/\s+/g, ' ')
    return q.includes(' ') ? q : q.replace(/^[-~]+/, '')
  }
  /** A follow's kind, for the lists: an artist (by the tag's category), a tag, or a search. */
  function kindOf(f: Follow): 'artist' | 'tag' | 'search' {
    if (!isPlainTag(f.tag)) return 'search'
    return tagcache.category(f.tag) === 1 ? 'artist' : 'tag'
  }

  /** Follow tags (one, or a whole pasted list): normalised, each once, added in a single change
      (so the Following feed reloads once). Returns how many were new. */
  function followMany(tags: string[], name?: string): number {
    const known = new Set(list.value.map((f) => f.tag))
    const now = Date.now()
    const added: Follow[] = []
    for (const raw of tags) {
      const tag = normalize(raw)
      if (!tag || known.has(tag)) continue
      known.add(tag)
      const f: Follow = { tag, lastSeen: 0, fresh: 0, checkedAt: now, addedAt: now }
      if (name?.trim() && name.trim().toLowerCase() !== tag) f.name = name.trim()
      added.push(f)
    }
    if (!added.length) return 0
    list.value = [...added, ...list.value]
    // Followed again before the sync removed it from the account: it stays there.
    if (sync.value.pending?.length) {
      const again = new Set(added.map((f) => f.tag))
      sync.value.pending = sync.value.pending.filter((t) => !again.has(t))
    }
    const names = new Set(added.map((f) => f.tag))
    siteNewest()
      .then((id) => {
        if (!id) return
        for (const f of list.value) if (names.has(f.tag) && f.lastSeen === 0) f.lastSeen = id
      })
      .catch(() => {
        /* lastSeen stays 0: everything counts as new until the first check */
      })
    return added.length
  }

  /** Follow a tag or a whole search (with a name for it, when given). */
  function follow(q: string, name?: string) {
    followMany([q], name)
  }

  /** Unfollow, by the person: with sync on, a tag that is on the account is removed from it too (at
      the next sync, services/followSync). The only way a tag ever leaves the account. */
  function unfollow(tag: string): { follow: Follow; at: number } | null {
    const k = normalize(tag)
    const at = list.value.findIndex((x) => x.tag === k)
    const f = at >= 0 ? list.value[at] : undefined
    list.value = list.value.filter((x) => x.tag !== k)
    if (sync.value.on && f?.synced && !f.removedOnAccount && !list.value.some((x) => (x.synced ?? x.tag) === f.synced)) {
      sync.value.pending = [...new Set([...(sync.value.pending ?? []), f.synced])]
    }
    return f ? { follow: f, at } : null
  }
  /** Undo of an unfollow: the follow back as it was, at its place. Its removal from the account is
      called off when it has not gone yet; gone already, it is added to the account again by the next
      sync (as a follow made here). */
  function restore(gone: { follow: Follow; at: number }) {
    const f = { ...gone.follow }
    if (list.value.some((x) => x.tag === f.tag)) return
    const t = f.synced
    if (t) {
      if (sync.value.pending?.includes(t)) sync.value.pending = sync.value.pending.filter((x) => x !== t)
      else if (sync.value.on) delete f.synced
    }
    const next = [...list.value]
    next.splice(Math.min(gone.at, next.length), 0, f)
    list.value = next
  }

  function rename(tag: string, name: string) {
    const f = find(tag)
    if (!f) return
    if (name.trim() && name.trim().toLowerCase() !== f.tag) f.name = name.trim()
    else delete f.name
  }

  function toggle(tag: string) {
    if (isFollowed(tag)) unfollow(tag)
    else void follow(tag)
  }

  /* Seen: up to the newest post shown (when known) or counted by the last check, so the next check
     does not count the same posts again. (Hiding the count alone brought it back at the next check.)
     A follow checked before the newest post was kept takes the site's newest post. */
  function seen(f: Follow, newestId?: number) {
    const upTo = Math.max(newestId ?? 0, f.newest ?? 0)
    if (upTo > f.lastSeen) f.lastSeen = upTo
    f.fresh = 0
    f.seenAt = Date.now()
    if (upTo) return
    const at = sites.scope
    siteNewest()
      .then((id) => {
        const cur = sites.scope === at ? list.value.find((x) => x.tag === f.tag) : undefined
        if (cur && id > cur.lastSeen) cur.lastSeen = id
      })
      .catch(() => {
        /* counted again at the next check */
      })
  }

  /** Mark a tag as read up to the given post id (the newest one shown), or what the last check counted. */
  function markSeen(tag: string, newestId?: number) {
    const f = find(tag)
    if (f) seen(f, newestId)
  }

  function markAllSeen(newestId?: number) {
    for (const f of list.value) seen(f, newestId)
  }

  const pools = usePoolLibrary()
  /** A new post counts unless the blacklist hides it (in either mode). */
  const blacklist = useBlacklist()
  const unhidden = (p: Post) => !blacklist.match(p)
  /** Counts from a search that settled several follows at once. */
  function apply(settled: Map<Follow, Count>) {
    for (const [f, c] of settled) {
      const cur = list.value.find((x) => x.tag === f.tag)
      if (!cur) continue
      cur.fresh = c.fresh
      cur.checkedAt = Date.now()
      if (c.newest) cur.newest = Math.max(cur.newest ?? 0, c.newest)
    }
  }
  async function check(force = false) {
    if (checking.value || (!list.value.length && !pools.list.length) || !sites.active) return
    // Offline: every request would fail (and each follow be asked for in turn); the next check after
    // the connection comes back does it.
    if (!useUi().online) {
      if (force) useUi().toast('Offline: follows are checked once the connection is back')
      return
    }
    checking.value = true
    progress.value = 0
    let targets = list.value.filter((f) => force || Date.now() - f.checkedAt > AUTO_CHECK_MS / 2)
    const at = sites.scope
    let done = 0
    try {
      // Synced with the account: the lists made the same first, then the synced tags counted from
      // one search (services/followSync); what it does not settle is checked one by one below.
      if (sync.value.on && sites.hasAccount) {
        await syncNow()
        if (sites.scope !== at) return
        try {
          const settled = await countSynced(
            targets.filter((f) => f.synced && !f.removedOnAccount),
            CHECK_LIMIT,
            unhidden,
          )
          if (sites.scope !== at) return
          apply(settled)
          targets = targets.filter((f) => !settled.has(f))
        } catch {
          /* the search failed: every follow checked on its own below */
        }
      }
      // Plain tags the site knows: counted in groups (services/followGroups), the rest one by one below.
      try {
        const settled = await countGrouped(
          targets.filter((f) => isPlainTag(f.tag) && (tagcache.count(f.tag) ?? 0) > 0),
          CHECK_LIMIT,
          unhidden,
        )
        if (sites.scope !== at) return
        apply(settled)
        targets = targets.filter((f) => !settled.has(f))
      } catch {
        /* a group failed: its follows checked on their own below */
      }
      // Three failures in a row: the site is not answering; the rest waits for the next check.
      let failedInARow = 0
      for (const f of targets) {
        // The site was switched: these follows (and their counts) belong to the other one.
        if (sites.scope !== at || failedInARow >= 3) break
        try {
          // Not seen at all yet (a search moved over from the saved ones): the site's newest post is
          // where it starts, rather than a hundred "new" posts that are only old ones.
          if (!f.lastSeen) {
            const id = await siteNewest()
            const cur = sites.scope === at ? list.value.find((x) => x.tag === f.tag) : undefined
            if (cur && id && !cur.lastSeen) Object.assign(cur, { lastSeen: id, fresh: 0, checkedAt: Date.now() })
            done++
            progress.value = done / targets.length
            continue
          }
          const flash = useSettings().s.blockFlash ? ' -type:swf' : ''
          const posts = await searchPosts(`${f.tag} id:>${f.lastSeen}${flash}`, { limit: CHECK_LIMIT, priority: Priority.Idle, ttl: 0, files: false })
          const cur = sites.scope === at ? list.value.find((x) => x.tag === f.tag) : undefined
          if (cur) {
            // What the blacklist hides does not count (a full page means more than the cap anyway).
            cur.fresh = posts.length >= CHECK_LIMIT ? CHECK_LIMIT : posts.filter(unhidden).length
            cur.checkedAt = Date.now()
            if (posts.length) cur.newest = Math.max(cur.newest ?? 0, ...posts.map((p) => p.id))
          }
          failedInARow = 0
        } catch {
          failedInARow++
        }
        done++
        progress.value = done / targets.length
      }
      // The saved pools too (a few requests for all of them): their new pages show beside the follows.
      if (sites.scope === at && (force || pools.list.some((p) => Date.now() - (p.checkedAt ?? 0) > AUTO_CHECK_MS / 2))) await pools.check()
    } finally {
      checking.value = false
    }
  }

  function autoCheck() {
    const stale = list.value.some((f) => Date.now() - f.checkedAt > AUTO_CHECK_MS) || pools.list.some((p) => Date.now() - (p.checkedAt ?? 0) > AUTO_CHECK_MS)
    if (stale) void check()
  }

  return {
    list,
    shown,
    checking,
    progress,
    totalFresh,
    find,
    restore,
    isFollowed,
    kindOf,
    categoryClass,
    follow,
    followMany,
    unfollow,
    rename,
    toggle,
    markSeen,
    markAllSeen,
    check,
    autoCheck,
    sync,
    syncing,
    syncNow,
    signedInBefore,
    stopSync,
    CHECK_LIMIT,
  }
})
