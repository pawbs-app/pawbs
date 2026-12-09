<script setup lang="ts">
import { vDecode } from '@/directives/decode'
import { computed, nextTick, onActivated, onBeforeUnmount, onDeactivated, ref, shallowRef, watch } from 'vue'
import { persistNow } from '@/stores/persist'
import { relativeTime } from '@/utils/format'
import { useRoute, useRouter } from 'vue-router'
import { useRefresh } from '@/services/refresh'
import { freshAnswers } from '@/api/client'
import PostGrid from '@/components/PostGrid.vue'
import StatePanel from '@/components/StatePanel.vue'
import PageMore from '@/components/PageMore.vue'
import GridTools from '@/components/GridTools.vue'
import RelatedTags from '@/components/RelatedTags.vue'
import BulkSaveDialog from '@/components/BulkSaveDialog.vue'
import { DOWNLOADS } from '@/features'
import Icon from '@/components/Icon.vue'
import ArtistLinks from '@/components/ArtistLinks.vue'
import JumpDateDialog from '@/components/JumpDateDialog.vue'
import BlacklistHere from '@/components/BlacklistHere.vue'
import { useBlacklist } from '@/stores/blacklist'
import { useTagCache } from '@/stores/tagcache'
import { cachedFeed, effectiveQuery, searchFeed, type Feed } from '@/services/feed'
import { useSettings } from '@/stores/settings'
import { useSites } from '@/stores/sites'
import { useSearches } from '@/stores/searches'
import { useFollows } from '@/stores/follows'
import { useGallery } from '@/stores/gallery'
import { useUi } from '@/stores/ui'
import { useViewerNav } from '@/composables/viewerNav'
import { useVisiblePosts } from '@/composables/visible'
import { atDate, checkQuery, dateLimit, positiveTags, prettyTag, termCount, tooManyTerms, withTag } from '@/query/syntax'
import { MAX_TAGS } from '@/query/metatags'
import { openAssistant } from '@/composables/assistant'
import { t, tr, T } from '@/i18n'

const route = useRoute()
const router = useRouter()
const settings = useSettings()
const sites = useSites()
const searches = useSearches()
const follows = useFollows()
const gallery = useGallery()
const ui = useUi()
const nav = useViewerNav()

const query = ref('')
const feed = shallowRef<Feed | null>(null)
const posts = computed(() => feed.value?.posts.value ?? [])
const { hiddenCount, hiddenIds, visible } = useVisiblePosts(posts)
// Refine counts what the page shows: no blacklisted post (hidden or masked), none marked not interested.
const shownPosts = computed(() => (hiddenIds.value.size ? visible.value.filter((p) => !hiddenIds.value.has(p.id)) : visible.value))
const bulk = ref(false)
/** A followed search on screen: the newest post seen before (and when), and what it shows now. */
const newFrom = ref<{ id: number; at?: number } | null>(null)
let pending: { tag: string; newest: number } | null = null

let currentKey = ''
function keyFor(q: string) {
  const opts = { defaultFilter: settings.s.defaultFilter, blockFlash: settings.s.blockFlash }
  return `search:${sites.scope}:${settings.s.pageSize}:${effectiveQuery(q, opts)}`
}

function open(q: string) {
  flushSeen() // the follow left behind (another search in its place) counts as seen up to what it showed
  query.value = q
  // A followed search: what was new since it was last seen, for the line and the NEW marks.
  const fol = q ? follows.find(q) : undefined
  newFrom.value = fol && fol.lastSeen ? { id: fol.lastSeen, at: fol.seenAt } : null
  const opts = { pageSize: settings.s.pageSize, defaultFilter: settings.s.defaultFilter, blockFlash: settings.s.blockFlash }
  currentKey = keyFor(q)
  // More terms than the site takes: it would answer with an error and a Retry that cannot work.
  // Not asked; the page says why (the hint, and the panel in the grid's place). Counted as sent: the
  // default filter and the Flash filter (Settings) add theirs (40 typed passed, and the site refused).
  if (tooManyTerms(effectiveQuery(q, opts))) {
    feed.value = null
    return
  }
  const f = cachedFeed(currentKey, () => searchFeed(q, opts))
  feed.value = f
  gallery.setFeed(f)
  if (!f.posts.value.length && !f.loading.value && !f.done.value) void f.loadMore()
  if (q) searches.remember(q)
}

// A new query, site or filter setting opens the matching feed (cached ones come back as they were).
watch(
  () => [route.name, route.query.q, sites.scope, settings.s.blockFlash, settings.s.defaultFilter, settings.s.pageSize] as const,
  ([name, q]) => {
    if (name !== 'posts') return
    const next = typeof q === 'string' ? q.trim() : ''
    if (feed.value && keyFor(next) === currentKey) return
    open(next)
  },
  { immediate: true },
)
onActivated(() => feed.value && gallery.setFeed(feed.value))

/* The blacklist on this page: what it caught, line by line (BlacklistHere), and the search's own tags,
   which may set lines aside here (Settings › Blacklist › Show what you search for). */
const blacklist = useBlacklist()
const blacklistOpen = ref(false)
/** Something to list: posts caught, or lines switched off or set aside. */
const blacklistShown = computed(() => hiddenCount.value > 0 || blacklist.active.length < blacklist.rules.length)
watch(query, (q) => blacklist.setSearch(q), { immediate: true })
onActivated(() => blacklist.setSearch(query.value))
onDeactivated(() => blacklist.setSearch(null))
onBeforeUnmount(() => blacklist.setSearch(null))

/* A followed tag or search: its new posts carry NEW and, newest first, a line parts them from the
   ones seen before. They count as seen once the page is left (another page, another search, the app
   closed), up to the newest post it showed: not as soon as it opens, which hid what was new. */
watch(
  () => posts.value.length,
  () => {
    const f = query.value ? follows.find(query.value) : undefined
    if (!f || !posts.value.length) return
    let newest = pending?.tag === f.tag ? pending.newest : 0
    for (const p of posts.value) if (p.id > newest) newest = p.id
    pending = { tag: f.tag, newest }
  },
)
function flushSeen() {
  if (pending) follows.markSeen(pending.tag, pending.newest)
  pending = null
}
onDeactivated(flushSeen)
onBeforeUnmount(flushSeen)
window.addEventListener('pagehide', flushSeen)
onBeforeUnmount(() => window.removeEventListener('pagehide', flushSeen))
/* Hidden (another tab or app, a locked phone): phones rarely send pagehide, and a page in the
   background may be ended without a word, so the marks are kept now. Written at once: the store's own
   save on hiding has already run by the time they change. */
async function keepSeenOnHide() {
  if (document.visibilityState !== 'hidden' || !pending) return
  flushSeen()
  await nextTick() // (the store queues its write)
  void persistNow().catch(() => {})
}
document.addEventListener('visibilitychange', keepSeenOnHide)
onBeforeUnmount(() => document.removeEventListener('visibilitychange', keepSeenOnHide))
const newCount = computed(() => (newFrom.value ? shownPosts.value.reduce((n, p) => n + (p.id > newFrom.value!.id ? 1 : 0), 0) : 0))
/** The line's words, when the list runs newest first (no order: of its own). */
const newLabel = computed(() => {
  if (!newFrom.value || /(^|\s)-?order:/i.test(query.value)) return undefined
  return newFrom.value.at ? t('pages.posts.seenBeforeAt', { when: relativeTime(newFrom.value.at) }) : t('pages.posts.seenBefore')
})

const issues = computed(() => {
  const own = checkQuery(query.value).filter((i) => i.level === 'error')
  if (own.length) return own
  // Within the limit as typed, past it with what Settings adds: said with both counts.
  const typed = termCount(query.value)
  const sent = termCount(effectiveQuery(query.value, { defaultFilter: settings.s.defaultFilter, blockFlash: settings.s.blockFlash }))
  return sent > MAX_TAGS
    ? [{ level: 'error' as const, message: t('pages.posts.tooMany', { count: sent, added: sent - typed, max: MAX_TAGS }) }]
    : []
})
/** The query as the page quotes it: a very long one is cut (the heading and the field keep it whole). */
const quoted = computed(() => (query.value.length > 120 ? query.value.slice(0, 117) + '…' : query.value))
const single = computed(() => {
  const t = positiveTags(query.value)
  return t.length === 1 && query.value.trim() === t[0] ? t[0] : null
})
const followed = computed(() => (query.value ? !!follows.find(query.value) : false))
// A search for one artist: their links above the results ("More by…" lands here).
const tagcache = useTagCache()
const artist = computed(() => (single.value && tagcache.category(single.value) === 1 ? single.value : null))
function addLoadedToSet() {
  if (posts.value.length) ui.addToSet = { posts: posts.value, title: query.value || t('pages.posts.latest') }
}

/* Any search can be followed (a tag, an artist, a whole query): its new posts are counted on
   Following. One term is kept for the check's own (id:>), so a search at the site's limit cannot. */
const followBlocked = computed(() => !query.value || tooManyTerms(`${query.value} id:>1`))
function toggleFollow() {
  const q = query.value
  if (!q) return
  const was = followed.value
  if (!was && followBlocked.value) return
  follows.toggle(q)
  pending = null
  const tag = single.value ? prettyTag(single.value) : null
  const told = was
    ? tag !== null
      ? t('pages.follow.unfollowed', { name: tag })
      : t('pages.follow.unfollowedSearch')
    : tag !== null
      ? t('pages.follow.following', { name: tag })
      : t('pages.follow.followingSearch')
  ui.toast(told, { tone: was ? undefined : 'ok' })
}
function refine(tag: string, exclude: boolean) {
  router.push({ path: '/posts', query: { q: withTag(query.value, tag, exclude ? '-' : '') } })
}
// Jump to a date: the same search from a day back.
const jumping = ref(false)
const since = computed(() => dateLimit(query.value))
function jumpTo(day: string | null) {
  jumping.value = false
  void router.push({ path: '/posts', query: { q: atDate(query.value, day) } })
}
async function reload() {
  freshAnswers() // the site's answer now, not the one kept from a minute ago
  await feed.value?.reload()
}
// Pull down at the top: the search again.
useRefresh(reload)
</script>

<template>
  <div class="page">
    <div class="page-head">
      <h1 v-decode="'// ' + (query || t('pages.posts.latest'))" class="ellipsis grow" :class="{ 'wide-title': query.length > 12 }" :title="query"></h1>
      <span v-if="posts.length || feed?.done.value" class="readout hide-s">
        <!-- What is loaded so far (the site gives no total for a search): "loaded" until the end is reached. -->
        <T :m="tr(feed?.done.value ? 'pages.posts.count' : 'pages.posts.loaded')" :p="{ count: posts.length }"><template #n><b>{{ posts.length }}</b></template></T><template v-if="newCount"> // <T :m="tr('pages.count.new')" :p="{ count: newCount }"><template #n><b>{{ newCount }}</b></template></T></template><template v-if="hiddenCount"> // {{ t('pages.posts.blacklisted', { count: hiddenCount }) }}</template>
      </span>
      <button
        v-if="query"
        class="rv-btn rv-btn--sm"
        :class="{ on: followed }"
        type="button"
        :disabled="!followed && followBlocked"
        :title="followed ? t('pages.posts.stopFollowing') : followBlocked ? t('pages.posts.followBlocked') : single ? t('pages.posts.followTag') : t('pages.posts.followSearch')"
        @click="toggleFollow"
      >
        <Icon name="eye" />{{ followed ? t('pages.posts.following') : t('pages.posts.follow') }}
      </button>
      <!-- Icons, with their words on wide screens (.tb). -->
      <button class="rv-icon-btn tb" type="button" :title="t('pages.posts.collectTitle')" :disabled="!posts.length" @click="addLoadedToSet"><Icon name="collection" /><span class="lbl">{{ t('pages.posts.collect') }}</span></button>
      <button v-if="DOWNLOADS" class="rv-icon-btn tb" type="button" :title="t('pages.posts.downloadTitle')" :disabled="!posts.length" @click="bulk = true"><Icon name="download" /><span class="lbl">{{ t('pages.posts.download') }}</span></button>
      <button
        class="rv-icon-btn tb"
        :class="{ 'is-active': since }"
        type="button"
        :title="since ? t('pages.posts.dateFrom', { date: since }) : t('pages.posts.jumpDate')"
        @click="jumping = true"
      >
        <Icon name="calendar" /><span class="lbl">{{ since ? since : t('pages.posts.date') }}</span>
      </button>
      <button
        v-if="blacklistShown"
        class="rv-icon-btn tb"
        :class="{ 'is-active': blacklist.active.length < blacklist.rules.length }"
        type="button"
        :title="hiddenCount ? t('pages.posts.blacklistedHere', { count: hiddenCount }) : t('pages.posts.blacklistOff')"
        @click="blacklistOpen = true"
      >
        <Icon name="eye-off" /><span class="lbl">{{ t('pages.posts.blacklistedLabel') }}</span>
      </button>
      <button class="rv-icon-btn tb" type="button" :title="t('common.reload')" @click="reload"><Icon name="retry" /><span class="lbl">{{ t('common.reload') }}</span></button>
      <GridTools />
      <PageMore />
    </div>

    <p v-if="issues.length" class="rv-hint bad issue">{{ issues[0].message }}</p>
    <ArtistLinks v-if="artist" :key="artist" class="artistbar" :name="artist" compact @navigate="router.push($event)" />
    <RelatedTags :posts="shownPosts" :query="query" @add="refine" />

    <PostGrid
      v-if="feed"
      :posts="posts"
      :loading="feed.loading.value"
      :done="feed.done.value"
      :error="feed.error.value"
      :href-for="nav.hrefFor"
      :new-since="newFrom?.id"
      :new-label="newLabel"
      :empty-label="t('pages.posts.empty')"
      :empty-message="query ? t('pages.posts.noMatch', { query: quoted }) : t('pages.posts.noneReturned')"
      @open="nav.openPost"
      @more="feed.loadMore($event)"
      @retry="feed.loadMore()"
    >
      <template #empty>
        <div class="row">
          <button class="rv-btn" type="button" @click="openAssistant()"><Icon name="sliders" />{{ t('pages.posts.assistant') }}</button>
        </div>
      </template>
    </PostGrid>
    <div v-else-if="tooManyTerms(query)" class="state">
      <StatePanel :label="t('pages.posts.notSearched')" :message="t('pages.posts.notSearchedMessage')">
        <template #actions>
          <button class="rv-btn" type="button" @click="openAssistant()"><Icon name="sliders" />{{ t('pages.posts.assistant') }}</button>
        </template>
      </StatePanel>
    </div>

    <BulkSaveDialog v-if="bulk" :posts="posts" :title="query || 'latest'" @close="bulk = false" />
    <JumpDateDialog v-if="jumping" :query="query" @close="jumping = false" @go="jumpTo" />
    <BlacklistHere v-if="blacklistOpen" :posts="posts" @close="blacklistOpen = false" />
  </div>
</template>

<style scoped>
.artistbar {
  margin: 0 0 10px;
}

.issue {
  margin: -4px 0 8px;
}
.rv-btn.on {
  border-color: var(--text);
}
/* The toolbar's words: wide screens only (narrower ones keep the icons and their tooltips). */
.tb .lbl {
  display: none;
}
@media (min-width: 1200px) {
  .tb {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    width: auto;
    padding: 0 10px;
    font-size: 0.625rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .tb .lbl {
    display: inline;
  }
}
@media (max-width: 760px) {
  .hide-s {
    display: none;
  }
}
</style>
