/* What can be done with a post, from the gallery (keys, buttons) or a right-click on a thumbnail:
   one implementation, so both behave the same. */
import { useRouter } from 'vue-router'
import type { Post } from '@/api/types'
import { useFavorites } from '@/stores/favorites'
import { useSettings } from '@/stores/settings'
import { useSites } from '@/stores/sites'
import { useTagCache } from '@/stores/tagcache'
import { useUi } from '@/stores/ui'
import { corsKnown, fileName, savePost } from '@/services/download'
import { DOWNLOADS } from '@/features'
import { openInNewTab, type MenuSource } from '@/services/contextMenu'
import { copyText } from '@/composables/dom'
import { prettyTag } from '@/query/syntax'
import { poolName } from '@/services/poolNames'
import { detailsOf, wantDetails } from '@/services/postDetails'
import { useMySets } from '@/stores/mySets'
import { useHidden } from '@/stores/hidden'
import { t } from '@/i18n'

export function usePostActions() {
  const router = useRouter()
  const favorites = useFavorites()
  const settings = useSettings()
  const sites = useSites()
  const tagcache = useTagCache()
  const ui = useUi()

  const hidden = useHidden()

  /** Put posts out of sight for good (with an undo in the toast). */
  function notInterested(posts: Post[]) {
    const ids = hidden.hide(posts)
    if (!ids.length) return
    ui.toast(t('grid.actions.hidden', { count: ids.length }), {
      action: { label: t('common.undo'), run: () => hidden.unhide(ids) },
    })
  }

  const postUrl = (p: Post) => (sites.active ? `${sites.active.url}/posts/${p.id}` : null)

  async function download(p: Post) {
    if (!DOWNLOADS) return
    if (!p.fileUrl) {
      ui.toast(t('grid.actions.noFile'), { tone: 'warn' })
      return
    }
    const name = () => fileName(p, settings.s.filenamePattern, (t) => p.tagCategories?.[t] ?? tagcache.category(t))
    if (corsKnown(p.fileUrl) === 'no') {
      void savePost(p, name())
      ui.toast(t('grid.actions.openedSaveAs'))
      return
    }
    await Promise.race([tagcache.ensure(p.tags), new Promise((r) => setTimeout(r, 800))])
    const n = name()
    const r = await savePost(p, n)
    if (r === 'saved') ui.toast(t('grid.actions.savedAs', { name: n }), { tone: 'ok' })
    else if (r === 'opened') ui.toast(t('grid.actions.opened'))
  }
  function openOriginal(p: Post) {
    if (p.fileUrl) openInNewTab(p.fileUrl)
  }
  function openOnSite(p: Post) {
    const u = postUrl(p)
    if (u) window.open(u, '_blank', 'noopener,noreferrer')
  }
  async function copyLink(p: Post): Promise<boolean> {
    const u = postUrl(p)
    return !!u && (await copyText(u))
  }
  /** The system's share sheet, where there is one (phones, some computers). */
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
  /** The post's link to another app through the share sheet, or copied where there is none. */
  async function share(p: Post): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
    const u = postUrl(p)
    if (!u) return 'failed'
    if (canShare) {
      try {
        await navigator.share({ url: u, title: sites.active ? t('grid.actions.shareTitle', { id: p.id, site: sites.active.name }) : t('grid.actions.shareTitleSite', { id: p.id }) })
        return 'shared'
      } catch (e) {
        if ((e as Error).name === 'AbortError') return 'cancelled'
      }
    }
    return (await copyText(u)) ? 'copied' : 'failed'
  }
  async function copyFile(p: Post): Promise<boolean> {
    return !!p.fileUrl && (await copyText(p.fileUrl))
  }

  /** The post's artists, as far as their category is known (for "More by …"), without the notices
      filed under the artist category (warnings, posting restrictions, unknown or edited work). */
  const NOT_AN_ARTIST = /warning|dnp|avoid_posting|unknown_artist|anonymous_artist|artist_unknown|third-party_edit|(^|_)edit$/
  function artists(p: Post): string[] {
    return p.tags.filter((t) => (p.tagCategories?.[t] ?? tagcache.category(t)) === 1 && !NOT_AN_ARTIST.test(t)).slice(0, 2)
  }

  /** The part of a post's menu shared by thumbnails and the gallery: saving, the file, links, artists.
      `say` reports the outcome (a toast by default; the gallery flashes it over the picture). */
  function postEntries(p: Post, say: (msg: string) => void = (m) => ui.toast(m)): MenuSource[] {
    const saved = favorites.isSaved(p)
    wantDetails(p)
    return [
      {
        label: saved ? t('grid.actions.unsave') : t('grid.actions.save'),
        icon: saved ? 'bookmark-on' : 'bookmark',
        hint: 'S',
        run: () => say(favorites.toggle(p) ? t('grid.actions.saved') : t('grid.actions.removed')),
      },
      ...(DOWNLOADS ? [{ label: t('grid.actions.download'), icon: 'download', hint: 'D', disabled: !p.fileUrl, run: () => download(p) }] : []),
      'sep',
      { label: t('grid.actions.copyLink'), icon: 'link', hint: 'C', disabled: !sites.active, run: async () => say((await copyLink(p)) ? t('grid.actions.linkCopied') : t('grid.actions.copyFailed')) },
      ...(canShare
        ? [{ label: t('grid.actions.share'), icon: 'share', disabled: !sites.active, run: async () => {
            const r = await share(p)
            if (r === 'copied') say(t('grid.actions.linkCopied'))
            else if (r === 'failed') say(t('grid.actions.shareFailed'))
          } }]
        : []),
      { label: t('grid.actions.copyFile'), icon: 'copy', disabled: !p.fileUrl, run: async () => say((await copyFile(p)) ? t('grid.actions.fileCopied') : t('grid.actions.fileCopyFailed')) },
      { label: t('grid.actions.original'), icon: 'external', hint: 'O', disabled: !p.fileUrl, run: () => openOriginal(p) },
      { label: sites.active ? t('grid.actions.openOn', { site: sites.active.name }) : t('grid.actions.openOnSite'), icon: 'external', disabled: !sites.active, run: () => openOnSite(p) },
      'sep',
      { label: t('grid.actions.similar'), icon: 'similar', href: router.resolve(`/similar/${p.id}`).href, run: () => void router.push(`/similar/${p.id}`) },
      { label: useMySets().available ? t('grid.actions.addToSet') : t('grid.actions.addTo'), icon: 'collection', run: () => void (ui.addToSet = { posts: [p] }) },
      hidden.has(p.id)
        ? { label: t('grid.actions.unhide'), icon: 'eye', run: () => hidden.unhide([p.id]) }
        : { label: t('grid.actions.notInterested'), icon: 'eye-off', run: () => notInterested([p]) },
      'sep',
      // Worked out while the menu is open: a stored copy's pools and tags, and which tags are artists,
      // may only be known a moment after it opens (see services/postDetails).
      {
        group: () => {
          const d = detailsOf(p)
          return [
            ...(d.pools ?? []).map((id) => ({
              // The pool's number until its name has been looked up, then the name.
              get label() {
                const name = poolName(id)
                return name ? t('grid.actions.pool', { name: prettyTag(name) }) : t('grid.actions.poolNumber', { id })
              },
              icon: 'pool',
              href: router.resolve(`/pools/${id}`).href,
              run: () => void router.push(`/pools/${id}`),
            })),
            ...artists(d).map((a) => ({
              label: t('grid.actions.moreBy', { artist: prettyTag(a) }),
              icon: 'user',
              href: router.resolve({ path: '/posts', query: { q: a } }).href,
              run: () => void router.push({ path: '/posts', query: { q: a } }),
            })),
          ]
        },
      },
    ]
  }

  return { postUrl, download, openOriginal, openOnSite, copyLink, copyFile, canShare, share, artists, postEntries, notInterested }
}
