/* Right-click menus for searches and tags, shared by the pages that list them (Home, History,
   Following, the details panel, the refine bar). */
import { useRouter } from 'vue-router'
import { useFollows, type Follow } from '@/stores/follows'
import { useBlacklist } from '@/stores/blacklist'
import { usePoolLibrary } from '@/stores/poolLibrary'
import type { InboxEntry } from '@/composables/inbox'
import { useUi } from '@/stores/ui'
import { openInNewTab, type MenuEntry } from '@/services/contextMenu'
import { copyText } from '@/composables/dom'
import { prettyTag, withTag } from '@/query/syntax'
import { t } from '@/i18n'

export function useQueryMenus() {
  const router = useRouter()
  const follows = useFollows()
  const blacklist = useBlacklist()
  const ui = useUi()

  const searchHref = (q: string) => router.resolve({ path: '/posts', query: q ? { q } : {} }).href
  const search = (q: string) => void router.push({ path: '/posts', query: q ? { q } : {} })
  /** Copy `text`; `done`: the message that says it was copied. */
  async function copy(text: string, done: string) {
    ui.toast((await copyText(text)) ? done : t('pages.menu.copyFailed'))
  }

  /** A query (a recent search, a quick link): run it, elsewhere, follow it. */
  function searchEntries(q: string): MenuEntry[] {
    const followed = follows.isFollowed(q)
    return [
      { label: t('pages.menu.search'), icon: 'search', href: searchHref(q), run: () => search(q) },
      { label: t('pages.menu.searchNewTab'), icon: 'external', run: () => openInNewTab(searchHref(q)) },
      'sep',
      !!q.trim() && {
        label: followed ? t('pages.menu.unfollow') : t('pages.menu.followSearch'),
        icon: 'eye',
        checked: followed || undefined,
        run: () => {
          follows.toggle(q)
          ui.toast(followed ? t('pages.follow.searchUnfollowed') : t('pages.follow.followingSearch'), { tone: followed ? undefined : 'ok' })
        },
      },
      { label: t('pages.menu.copyQuery'), icon: 'copy', run: () => copy(q, t('pages.menu.queryCopied')) },
    ].filter(Boolean) as MenuEntry[]
  }

  /** A tag. With `query` (the search on screen), it can also narrow or widen that search; `go`
      runs a search (by default on the results page). */
  function tagEntries(tag: string, opts: { query?: string; go?: (q: string) => void } = {}): MenuEntry[] {
    const go = opts.go ?? search
    const followed = follows.isFollowed(tag)
    const q = opts.query?.trim()
    return [
      { label: t('pages.menu.searchTag', { tag: prettyTag(tag) }), icon: 'search', href: searchHref(tag), run: () => go(tag) },
      !!q && { label: t('pages.menu.addToSearch'), icon: 'plus', href: searchHref(withTag(q, tag)), run: () => go(withTag(q, tag)) },
      !!q && { label: t('pages.menu.excludeFromSearch'), icon: 'minus', href: searchHref(withTag(q, tag, '-')), run: () => go(withTag(q, tag, '-')) },
      { label: t('pages.menu.searchNewTab'), icon: 'external', run: () => openInNewTab(searchHref(tag)) },
      'sep',
      {
        label: followed ? t('pages.menu.unfollow') : t('pages.menu.follow'),
        icon: 'eye',
        checked: followed || undefined,
        run: () => {
          follows.toggle(tag)
          ui.toast(followed ? t('pages.follow.unfollowed', { name: prettyTag(tag) }) : t('pages.follow.following', { name: prettyTag(tag) }))
        },
      },
      { label: t('pages.menu.copyTag'), icon: 'copy', run: () => copy(tag, t('pages.menu.tagCopied')) },
      'sep',
      {
        label: t('pages.menu.blacklist'),
        icon: 'eye-off',
        danger: true,
        run: () => {
          blacklist.addLine(tag)
          ui.toast(t('pages.menu.blacklisted', { tag: prettyTag(tag) }), { action: { label: t('common.undo'), run: () => blacklist.removeLine(tag) } })
        },
      },
    ].filter(Boolean) as MenuEntry[]
  }

  /** A followed tag or search (Following page, Home). */
  function followEntries(f: Follow): MenuEntry[] {
    const fresh = f.fresh >= follows.CHECK_LIMIT ? `${f.fresh}+` : String(f.fresh)
    const isSearch = follows.kindOf(f) === 'search'
    return [
      { label: f.fresh > 0 ? t('pages.menu.openNew', { n: fresh, count: f.fresh }) : t('pages.menu.open'), icon: 'search', href: searchHref(f.tag), run: () => search(f.tag) },
      { label: t('pages.menu.openNewTab'), icon: 'external', run: () => openInNewTab(searchHref(f.tag)) },
      f.fresh > 0 && {
        label: t('pages.menu.onlyNew', { n: fresh, count: f.fresh }),
        icon: 'eye',
        href: searchHref(`${f.tag} id:>${f.lastSeen}`),
        run: () => {
          search(`${f.tag} id:>${f.lastSeen}`)
          follows.markSeen(f.tag)
        },
      },
      f.fresh > 0 && { label: t('pages.menu.markSeen'), icon: 'check', run: () => follows.markSeen(f.tag) },
      'sep',
      { label: isSearch ? t('pages.menu.copyQuery') : t('pages.menu.copyTag'), icon: 'copy', run: () => copy(f.tag, isSearch ? t('pages.menu.queryCopied') : t('pages.menu.tagCopied')) },
      'sep',
      { label: t('pages.menu.unfollow'), icon: 'close', danger: true, run: () => follows.unfollow(f.tag) },
    ].filter(Boolean) as MenuEntry[]
  }

  /** Anything followed (Following page, Home): a follow's own menu, or a saved pool's. */
  function inboxEntries(e: InboxEntry): MenuEntry[] {
    if (e.follow) return followEntries(e.follow)
    const p = e.pool!
    const href = router.resolve(`/pools/${p.id}`).href
    const pools = usePoolLibrary()
    return [
      { label: e.fresh ? t('pages.menu.openNewPages', { count: e.fresh }) : t('pages.menu.open'), icon: 'pool', href, run: () => void router.push(`/pools/${p.id}`) },
      { label: t('pages.menu.openNewTab'), icon: 'external', run: () => openInNewTab(href) },
      e.fresh > 0 && { label: t('pages.menu.markSeen'), icon: 'check', run: () => pools.markRead(p.id) },
      'sep',
      { label: t('pages.menu.removeFromLibrary'), icon: 'close', danger: true, run: () => pools.remove(p.id) },
    ].filter(Boolean) as MenuEntry[]
  }

  return { searchHref, search, copy, searchEntries, tagEntries, followEntries, inboxEntries }
}
