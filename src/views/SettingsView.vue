<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Icon from '@/components/Icon.vue'
import Segmented from '@/components/Segmented.vue'
import Dialog from '@/components/Dialog.vue'
import SendDialog from '@/components/SendDialog.vue'
import RelayNotice from '@/components/RelayNotice.vue'
import HeldNotice from '@/components/HeldNotice.vue'
import BlacklistNotice from '@/components/BlacklistNotice.vue'
import BlacklistSync from '@/components/BlacklistSync.vue'
import { compareWithAccount, diffBlacklists, mergeBlacklists, siteGuestBlacklist } from '@/services/blacklistSync'
import { syncOnSignIn } from '@/services/followSync'
import InstallNotice from '@/components/InstallNotice.vue'
import { useInstallPrompt } from '@/composables/installPrompt'
import { phone } from '@/composables/phone'
import LoadingPole from '@/components/LoadingPole.vue'
import { useSettings, DEFAULT_SETTINGS, type PreloadMode } from '@/stores/settings'
import { useSites, type SiteConfig } from '@/stores/sites'
import { useBlacklist } from '@/stores/blacklist'
import { useFavorites } from '@/stores/favorites'
import { useHistory } from '@/stores/history'
import { useSearches } from '@/stores/searches'
import { useFollows } from '@/stores/follows'
import { usePoolLibrary } from '@/stores/poolLibrary'
import { useSetLibrary } from '@/stores/setLibrary'
import { useCollections } from '@/stores/collections'
import { useHidden, type HiddenPost } from '@/stores/hidden'
import { useTagCache } from '@/stores/tagcache'
import { useUi } from '@/stores/ui'
import { allKeys, clearAll, nothingKept, removeKey, storageBackend, storageBytes, storageProblem, vaultMeta } from '@/stores/persist'
import PrivacySettings from '@/components/PrivacySettings.vue'
import DisguiseSettings from '@/components/DisguiseSettings.vue'
import { useLayout } from '@/composables/layout'
import { probeSite, verifyAccount } from '@/api/endpoints'
import { keyPages } from '@/utils/apiKeys'
import { asksPerson, keepData, kept, readKept } from '@/services/keepData'
import { useBackup } from '@/stores/backup'
import { relativeTime } from '@/utils/format'
import { APP_VERSION, normalizeSiteUrl } from '@/api/client'
import { describeConnection } from '@/services/netinfo'
import { forgetCors, formatBytes, saveJson } from '@/services/download'
import { BETA, BUILD_REF, DOWNLOADS } from '@/features'
import { canEncrypt, decryptBackup, encryptBackup, isEncryptedBackup, WrongPasswordError, type EncryptedBackup } from '@/services/backupCrypto'
import { dropFeedCache } from '@/services/feed'
import { collectData, summarize, writeData } from '@/services/backupData'
import { checkRelay, relayProblem, type RelayState } from '@/services/transfer'
import { onCheckPassed } from '@/services/held'
import { appFullscreen, canAppFullscreen } from '@/services/appFullscreen'
import { canVibrate } from '@/services/haptics'
import { canTurn } from '@/services/screenTurn'
import { checkQuery } from '@/query/syntax'
import { useInstall } from '@/composables/install'
import { t, tr, T } from '@/i18n/settings'
import { browserLanguage, formatNumber, locales, nativeName, savedLanguage, setLocale, sitePage, useBrowserLanguage } from '@/i18n'

const route = useRoute()
const router = useRouter()
const settings = useSettings()
const sites = useSites()
const blacklist = useBlacklist()
const favorites = useFavorites()
const history = useHistory()
const searches = useSearches()
const follows = useFollows()
/** The browser can put a number on the installed app's icon (Chromium). */
const canBadge = 'setAppBadge' in navigator
const poolLibrary = usePoolLibrary()
const setLibrary = useSetLibrary()
const collections = useCollections()
// Posts marked "not interested": the latest first, a page at a time.
const hidden = useHidden()
const hiddenShown = ref(60)
const confirmUnhideAll = ref(false)
function unhideOne(h: HiddenPost) {
  hidden.unhide([h.i])
  ui.toast(t('settings.hidden.shown', { id: h.i }), { action: { label: t('common.undo'), run: () => hidden.restore([h]) } })
}
function unhideAll() {
  hidden.clear()
  confirmUnhideAll.value = false
  ui.toast(t('settings.hidden.allShown'))
}
const tagcache = useTagCache()
const ui = useUi()
const installPrompt = useInstallPrompt()
const { canInstall, installed, install } = useInstall()
const S = computed(() => settings.s)

/* A text field whose value is costly to apply on each key (the blacklist filters every list again):
   typed into a draft, applied when the typing pauses, when the field is left, and when the page is
   (going back with the keyboard still in the field ends it without a "change": the text was lost). */
function draftOf(get: () => string, set: (v: string) => void) {
  const draft = ref(get())
  let timer: number | null = null
  const commit = () => {
    if (timer != null) clearTimeout(timer)
    timer = null
    if (draft.value !== get()) set(draft.value)
  }
  watch(draft, () => {
    if (timer != null) clearTimeout(timer)
    timer = window.setTimeout(commit, 600)
  })
  // Changed elsewhere (another tab, the account's blacklist arriving): shown, unless being typed.
  watch(get, (v) => timer == null && (draft.value = v))
  onBeforeUnmount(commit)
  return { draft, commit }
}
const { draft: blacklistDraft, commit: commitBlacklist } = draftOf(
  () => blacklist.text,
  (v) => (blacklist.text = v),
)
const { draft: filterDraft, commit: commitFilter } = draftOf(
  () => settings.s.defaultFilter,
  (v) => (settings.s.defaultFilter = v),
)

// The static pages (site/pages.mjs), linked from About, in the interface's language.
const siteLinks = computed(() => [
  { href: sitePage('/features'), label: t('settings.about.features') },
  { href: sitePage('/install'), label: t('settings.about.installPage') },
  { href: sitePage('/faq'), label: t('settings.about.faq') },
  { href: sitePage('/privacy'), label: t('settings.about.privacy') },
  { href: sitePage('/security'), label: t('settings.about.security') },
])
const allSections = computed(() => [
  { key: 'sites', label: t('settings.section.sites'), icon: 'user', sub: t('settings.section.sitesSub') },
  { key: 'browsing', label: t('settings.section.browsing'), icon: 'grid', sub: t('settings.section.browsingSub') },
  { key: 'viewer', label: t('settings.section.viewer'), icon: 'play', sub: t('settings.section.viewerSub') },
  { key: 'preloading', label: t('settings.section.preloading'), icon: 'speed', sub: t('settings.section.preloadingSub') },
  { key: 'blacklist', label: t('settings.section.blacklist'), icon: 'eye-off', sub: t('settings.section.blacklistSub') },
  { key: 'saving', label: t('settings.section.saving'), icon: 'download', sub: t('settings.section.savingSub') },
  { key: 'privacy', label: t('settings.section.privacy'), icon: 'lock', sub: t('settings.section.privacySub') },
  { key: 'data', label: t('settings.section.data'), icon: 'folder', sub: t('settings.section.dataSub') },
  { key: 'about', label: t('settings.section.about'), icon: 'info', sub: t('settings.section.aboutSub') },
])
const sections = computed(() => allSections.value.filter((s) => s.key !== 'saving' || DOWNLOADS))
const section = computed(() => (sections.value.some((s) => s.key === route.params.section) ? (route.params.section as string) : 'sites'))
/* The phone: Settings opens on its sections as a list (as a phone's own settings do), each one a page
   of its own with the title bar's back arrow, instead of a strip of tabs scrolled sideways. */
const listed = computed(() => phone.value && !sections.value.some((s) => s.key === route.params.section))
const sectionLabel = computed(() => sections.value.find((s) => s.key === section.value)?.label ?? '')

// About › Key test: development builds only (the component is left out of the app otherwise).
const KeyTest = import.meta.env.DEV ? defineAsyncComponent(() => import('@/components/KeyTest.vue')) : null
function go(key: string) {
  router.replace(`/settings/${key}`)
}
// On narrow screens the sections are a sideways strip: the open one is scrolled into it.
const nav = ref<HTMLElement | null>(null)
watch(
  section,
  async () => {
    await nextTick()
    const strip = nav.value
    const on = strip?.querySelector<HTMLElement>('button.is-on')
    if (!strip || !on || strip.scrollWidth <= strip.clientWidth) return
    const s = strip.getBoundingClientRect()
    const r = on.getBoundingClientRect()
    strip.scrollLeft += r.left - s.left - (strip.clientWidth - r.width) / 2
  },
  { immediate: true },
)

// ---------- sites ----------
const editing = ref<(Partial<SiteConfig> & { isNew?: boolean }) | null>(null)
const testState = ref<{ ok: boolean; text: string } | null>(null)
const testing = ref(false)
function newSite() {
  editing.value = { isNew: true, url: '', name: '', username: '', apiKey: '' }
  testState.value = null
}
function editSite(s: SiteConfig) {
  editing.value = { ...s }
  testState.value = null
}
async function testSite() {
  const e = editing.value
  if (!e?.url) return
  testing.value = true
  testState.value = null
  try {
    const u = normalizeSiteUrl(e.url)
    const r = await probeSite(u)
    let text = t('settings.siteDialog.reached', { ms: r.ms })
    if (e.username && e.apiKey) {
      const user = await verifyAccount(u, e.username.trim(), e.apiKey.trim())
      text = t('settings.siteDialog.reachedAccount', { ms: r.ms, name: user?.name ?? e.username })
    }
    testState.value = { ok: true, text }
  } catch (err) {
    testState.value = { ok: false, text: (err as Error).message }
  } finally {
    testing.value = false
  }
}
function saveSite() {
  const e = editing.value
  if (!e?.url) return
  if (!normalizeSiteUrl(e.url)) {
    testState.value = { ok: false, text: t('settings.siteDialog.notAddress') }
    return
  }
  // An account entered or changed: an account signing in, whose blacklist is compared with pawbs's
  // (services/blacklistSync), once the site is the one in use.
  const prev = e.isNew ? null : sites.sites.find((x) => x.id === e.id)
  const signedIn = !!(e.username?.trim() && e.apiKey?.trim()) && (!prev || prev.username !== e.username?.trim() || prev.apiKey !== e.apiKey?.trim())
  // "Add" with an address already saved: that site, its account kept unless another is typed in.
  const known = e.isNew ? sites.sites.find((x) => x.url === normalizeSiteUrl(e.url ?? '')) : null
  const keptAccount = !!(known?.apiKey && !(e.username?.trim() || e.apiKey?.trim()))
  if (e.isNew) sites.add({ url: e.url, name: e.name, username: e.username, apiKey: e.apiKey })
  // (An address moved to another host leaves the saved account behind: see the store.)
  const accountRemoved = !e.isNew && !!e.id && sites.update(e.id, { url: e.url, name: e.name || undefined, username: e.username?.trim() ?? '', apiKey: e.apiKey?.trim() ?? '' })
  dropFeedCache()
  editing.value = null
  if (accountRemoved) ui.toast(t('settings.siteDialog.savedNoAccount'), { ms: 9000 })
  else if (keptAccount) ui.toast(t('settings.siteDialog.alreadySaved', { site: known!.name }), { tone: 'ok' })
  else ui.toast(t('settings.siteDialog.saved'), { tone: 'ok' })
  if (signedIn && !accountRemoved) {
    const at = normalizeSiteUrl(e.url)
    window.setTimeout(() => {
      void compareWithAccount({ force: true })
      void syncOnSignIn(at || undefined)
    }, 0)
  }
}
const confirmRemove = ref<SiteConfig | null>(null)
function removeSite() {
  if (!confirmRemove.value) return
  sites.remove(confirmRemove.value.id)
  confirmRemove.value = null
  dropFeedCache()
  if (!sites.sites.length) router.push('/setup')
}

// ---------- preloading ----------
const preloadModes = computed<{ key: PreloadMode; title: string; text: string }[]>(() => [
  { key: 'off', title: t('settings.preload.off.title'), text: t('settings.preload.off.text') },
  { key: 'light', title: t('settings.preload.light.title'), text: t('settings.preload.light.text') },
  { key: 'balanced', title: t('settings.preload.balanced.title'), text: t('settings.preload.balanced.text') },
  { key: 'aggressive', title: t('settings.preload.aggressive.title'), text: t('settings.preload.aggressive.text') },
])
const gridPreloadModes = computed<{ key: PreloadMode; title: string; text: string }[]>(() => [
  { key: 'off', title: t('settings.preload.off.title'), text: t('settings.gridPreload.off.text') },
  { key: 'light', title: t('settings.preload.light.title'), text: t('settings.gridPreload.light.text') },
  { key: 'balanced', title: t('settings.preload.balanced.title'), text: t('settings.gridPreload.balanced.text') },
  { key: 'aggressive', title: t('settings.preload.aggressive.title'), text: t('settings.gridPreload.aggressive.text') },
])

// The grid's layout: this device's (a phone held upright has its own, composables/layout).
const layout = useLayout()
/* The interface's language: '' lets the browser's languages decide. */
const languages = locales()
const saved = savedLanguage()
const language = ref(saved && languages.includes(saved) ? saved : '')
watch(language, (l) => void (l ? setLocale(l) : useBrowserLanguage()))

// ---------- blacklist ----------
// A guest: the site's default rules missing from pawbs's blacklist (services/blacklistSync), added on request.
const guestDefault = ref<string | null>(null)
watch(
  () => (sites.hasAccount ? '' : (sites.active?.url ?? '')),
  (url) => {
    guestDefault.value = null
    if (url) void siteGuestBlacklist(url).then((text) => (guestDefault.value = text))
  },
  { immediate: true },
)
const guestMissing = computed(() => (guestDefault.value ? diffBlacklists(blacklist.text, guestDefault.value).onlyThere.filter((l) => !l.startsWith('#')) : []))
function addGuestDefault() {
  if (!guestDefault.value) return
  const before = blacklist.text
  blacklist.text = mergeBlacklists(blacklist.text, guestDefault.value)
  ui.toast(t('settings.blacklist.guestAdded'), { tone: 'ok', action: { label: t('common.undo'), run: () => (blacklist.text = before) } })
}
const blacklistRules = computed(() => blacklist.rules.length)
const blacklistIssues = computed(() =>
  blacklist.text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .flatMap((l) => checkQuery(l).filter((i) => i.level === 'error').map((i) => `${l}: ${i.message}`)),
)

// ---------- saving ----------
const patternTokens = ['{id}', '{md5}', '{artist}', '{character}', '{species}', '{copyright}', '{tags}', '{rating}', '{date}', '{width}', '{height}', '{score}', '{ext}']
const sample = computed(() =>
  settings.s.filenamePattern
    .replace('{id}', '1234567')
    .replace('{md5}', '0f3a…9c1d')
    .replace('{artist}', 'some_artist')
    .replace('{character}', 'a_character')
    .replace('{species}', 'fox')
    .replace('{copyright}', 'a_series')
    .replace('{tags}', 'solo+smile')
    .replace('{rating}', 's')
    .replace('{date}', '2026-01-31')
    .replace('{width}', '1920')
    .replace('{height}', '1080')
    .replace('{score}', '250')
    .replace('{ext}', 'png'),
)
function resetCors() {
  forgetCors()
  ui.toast(t('settings.saving.tested'))
}

/** Where the site being edited, and the one in use, make and list API keys (e621 and e926). */
const editKeys = computed(() => keyPages(editing.value ? normalizeSiteUrl(editing.value.url ?? '') : ''))
const activeKeys = computed(() => keyPages(sites.active?.url))

// ---------- data ----------
const bytes = ref(storageBytes())
const backupState = useBackup()
void readKept()
/** Settings › Data › Kept: asks the browser (Firefox asks the person). */
async function askKeep() {
  const ok = await keepData()
  ui.toast(ok ? t('settings.data.keepYes') : t('settings.data.keepNo'), ok ? { tone: 'ok' } : {})
}
const limited = storageBackend() === 'localstorage'
/* Backups: one JSON file. Plain: { app, version, exportedAt, data }. Encrypted: the same header and
   `encrypted` (see services/backupCrypto) in place of `data`, so a restore knows to ask for the
   password while the file still says what it is. */
const backupData = collectData
const hasApiKey = computed(() => sites.sites.some((s) => !!s.apiKey))
const exporting = ref<{ encrypt: boolean; password: string; confirm: string; busy: boolean; error: string } | null>(null)
function openExport() {
  // A backup holding an API key, or of data kept encrypted, starts with encryption on.
  exporting.value = { encrypt: canEncrypt && (hasApiKey.value || !!vaultMeta()), password: '', confirm: '', busy: false, error: '' }
}
// From the backup reminder on Home (Back up now, with an API key or encrypted data): the dialog, to give
// the file a password.
watch(
  () => route.query.backup,
  (v) => {
    if (v !== '1') return
    if (section.value === 'data') openExport()
    void router.replace({ path: route.path })
  },
  { immediate: true },
)
const exportProblem = computed(() => {
  const e = exporting.value
  if (!e?.encrypt) return ''
  if (e.password.length < 8) return t('settings.export.tooShort')
  if (e.confirm !== e.password) return t('settings.export.differ')
  return ''
})
async function runExport() {
  const e = exporting.value
  if (!e || e.busy || exportProblem.value) return
  const head = { app: 'NgGallery', version: APP_VERSION, exportedAt: new Date().toISOString() }
  const day = head.exportedAt.slice(0, 10)
  if (!e.encrypt) {
    saveJson({ ...head, data: backupData() }, `pawbs-backup-${day}.json`)
    backupState.last = Date.now()
    exporting.value = null
    return
  }
  e.busy = true
  e.error = ''
  try {
    const encrypted = await encryptBackup(backupData(), e.password)
    saveJson({ ...head, encrypted }, `pawbs-backup-${day}.encrypted.json`)
    backupState.last = Date.now()
    exporting.value = null
    ui.toast(t('settings.export.saved'), { tone: 'ok' })
  } catch (err) {
    e.error = (err as Error).message
    e.busy = false
  }
}

const fileInput = ref<HTMLInputElement | null>(null)
const restoring = ref<{ name: string; day: string; file: EncryptedBackup; password: string; busy: boolean; error: string } | null>(null)
/** A backup, read (and decrypted) and waiting for a yes: nothing is replaced on picking a file or
    giving its password alone. */
const confirmRestore = ref<{ name: string; day: string; data: Record<string, unknown>; counts: ReturnType<typeof summarize>; busy: boolean } | null>(null)
async function importAll(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  try {
    // (Before reading it: a file of gigabytes would take the tab's memory.)
    if (file.size > 64 * 1024 * 1024) throw new Error(t('settings.restore.tooLarge'))
    const json = JSON.parse(await file.text())
    if (json?.app !== 'NgGallery') throw new Error(t('settings.restore.notBackup'))
    const day = typeof json.exportedAt === 'string' ? json.exportedAt.slice(0, 10) : ''
    if (isEncryptedBackup(json.encrypted)) {
      if (!canEncrypt) throw new Error(t('settings.restore.noHttps'))
      restoring.value = { name: file.name, day, file: json.encrypted, password: '', busy: false, error: '' }
      return
    }
    if (!json.data || typeof json.data !== 'object' || Array.isArray(json.data)) throw new Error(t('settings.restore.notBackup'))
    const data = json.data as Record<string, unknown>
    confirmRestore.value = { name: file.name, day, data, counts: summarize(data), busy: false }
  } catch (err) {
    ui.toast(err instanceof SyntaxError ? t('settings.restore.notBackup') : (err as Error).message, { tone: 'bad' })
  } finally {
    if (fileInput.value) fileInput.value.value = ''
  }
}
async function runRestore() {
  const r = restoring.value
  if (!r || r.busy || !r.password) return
  r.busy = true
  r.error = ''
  try {
    const data = await decryptBackup(r.file, r.password)
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(t('settings.restore.empty'))
    // Opened: what it holds is shown, as for a plain backup, and replaces nothing before a yes.
    confirmRestore.value = { name: r.name, day: r.day, data: data as Record<string, unknown>, counts: summarize(data as Record<string, unknown>), busy: false }
    restoring.value = null
  } catch (err) {
    r.error = err instanceof WrongPasswordError ? t('settings.decrypt.wrong') : (err as Error).message
    r.busy = false
  }
}
async function runPlainRestore() {
  const r = confirmRestore.value
  if (!r || r.busy) return
  r.busy = true
  try {
    await restore(r.data)
  } catch {
    r.busy = false
    ui.toast(t('settings.restore.cannotStore'), { tone: 'bad' })
  }
}
async function restore(data: Record<string, unknown>) {
  await writeData(data)
  ui.toast(t('settings.restore.done'), { tone: 'ok' })
  setTimeout(() => location.reload(), 600)
}
/* Transfers to another device go through this server's relay (deploy/sync.js). A static host
   serving only the app has none, and then the option stays hidden; a relay that did not answer this
   time shows why, with a way to ask again (asked again on its own when the page or the connection
   comes back). */
const relay = ref<RelayState | null>(null)
const relayChecking = ref(false)
// Shown while the first check runs (a loader in place of the controls), hidden only for "no relay".
const relayShown = computed(() => !relay.value || relay.value.ok || relay.value.reason !== 'none')
const relayReady = computed(() => !!relay.value?.ok)
const relayIssue = computed(() => !!relay.value && !!relayProblem(relay.value))
const sending = ref(false)
async function checkTransfer() {
  if (relayChecking.value) return
  relayChecking.value = true
  try {
    relay.value = await checkRelay()
  } finally {
    relayChecking.value = false
  }
}
function recheckTransfer() {
  if (document.visibilityState === 'visible' && relayIssue.value) void checkTransfer()
}
// The check page passed (in its own tab): ask at once, without waiting for this page to be shown.
let stopCheckPassed = () => {}
onMounted(() => {
  void checkTransfer()
  document.addEventListener('visibilitychange', recheckTransfer)
  window.addEventListener('online', recheckTransfer)
  stopCheckPassed = onCheckPassed(() => relayIssue.value && void checkTransfer())
})
onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', recheckTransfer)
  window.removeEventListener('online', recheckTransfer)
  stopCheckPassed()
})
/** Clears the viewing history, with a way back (as on the History page). */
function clearHistory() {
  const keep = [...history.items]
  if (!keep.length) return void ui.toast(t('settings.cleanUp.historyEmpty'))
  history.clear()
  ui.toast(t('settings.cleanUp.historyCleared'), { action: { label: t('common.undo'), run: () => (history.items = keep) } })
}
const confirmWipe = ref(false)
async function wipe() {
  await clearAll()
  location.replace(location.pathname + location.search)
}
function clearTagCache() {
  for (const k of allKeys()) if (k.startsWith('tags:')) removeKey(k)
  tagcache.clear() // or the copy in memory would be written back at its next save
  bytes.value = storageBytes()
  ui.toast(t('settings.cleanUp.tagsCleared'))
}
function resetSettings() {
  const before = { ...settings.s }
  settings.reset()
  ui.toast(t('settings.cleanUp.settingsReset'), { action: { label: t('common.undo'), run: () => (settings.s = before) } })
}
void DEFAULT_SETTINGS
</script>

<template>
  <div v-if="listed" class="sec-list">
    <div class="page-head"><h1>// {{ t('common.settings') }}</h1></div>
    <HeldNotice class="held-notice" />
    <BlacklistNotice class="held-notice" />
    <InstallNotice v-if="installPrompt.suggest.value" class="held-notice" />
    <RouterLink v-for="s in sections" :key="s.key" :to="`/settings/${s.key}`" class="sec-row">
      <Icon :name="s.icon" :size="18" />
      <span class="grow"><span class="name">{{ s.label }}</span><span class="sub">{{ s.sub }}</span></span>
      <span v-if="s.key === 'blacklist' && blacklist.conflict" class="rv-dot rv-dot--warn" :title="t('settings.section.conflict')"></span>
      <Icon name="chevron-right" :size="14" />
    </RouterLink>
  </div>
  <div v-else class="settings">
    <div v-if="phone" class="page-head sec-head"><h1>// {{ sectionLabel }}</h1></div>
    <nav ref="nav" class="rv-nav">
      <div class="head"><span class="rv-label">{{ t('common.settings') }}</span></div>
      <button v-for="s in sections" :key="s.key" type="button" :class="{ 'is-on': section === s.key }" @click="go(s.key)">
        {{ s.label }}<span v-if="s.key === 'blacklist' && blacklist.conflict" class="rv-dot rv-dot--warn nav-dot" :title="t('settings.section.conflict')"></span>
      </button>
      <span class="grow"></span>
      <div class="status"><span class="rv-dot" :class="sites.hasAccount ? 'rv-dot--ok' : ''"></span>{{ sites.active?.name ?? t('settings.section.noSite') }}</div>
    </nav>

    <div class="content">
      <!-- This server held back by the CDN's check: said above every section. -->
      <HeldNotice class="held-notice" />
      <!-- The signed-in account's blacklist differs from pawbs's: which to use. -->
      <BlacklistNotice class="held-notice" />
      <InstallNotice v-if="installPrompt.suggest.value" class="held-notice" />
      <!-- Sites -->
      <template v-if="section === 'sites'">
        <section class="block">
          <div class="block-head">
            <h2 class="rv-heading rv-label">{{ t('settings.sites.title') }}</h2>
            <button class="rv-btn rv-btn--sm" type="button" @click="newSite"><Icon name="plus" />{{ t('settings.sites.addSite') }}</button>
          </div>
          <div class="rows">
            <div v-for="s in sites.sites" :key="s.id" class="r">
              <button class="main" type="button" :title="s.id === sites.active?.id ? t('settings.sites.inUse') : t('settings.sites.use')" @click="sites.select(s.id); dropFeedCache()">
                <span class="rv-dot" :class="s.id === sites.active?.id ? 'rv-dot--ok' : 'rv-dot--off'"></span>
                <span class="grow">
                  <span class="caps">{{ s.name }}</span>
                  <span class="sub"> · {{ s.url }} · {{ s.username ? s.username : t('settings.sites.guest') }}</span>
                </span>
              </button>
              <button class="rv-icon-btn" type="button" :title="t('common.edit')" @click="editSite(s)"><Icon name="edit" /></button>
              <button class="rv-icon-btn" type="button" :title="t('common.remove')" @click="confirmRemove = s"><Icon name="trash" /></button>
            </div>
          </div>
          <p class="rv-hint sp">{{ t('settings.sites.shared') }}</p>
        </section>

        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.account.title', { site: sites.active?.name ?? '' }) }}</h2>
          <template v-if="sites.hasAccount">
            <label class="rv-setting">
              <span>{{ t('settings.account.syncFavorites') }} <span class="faint">{{ t('settings.account.syncFavoritesHint') }}</span></span>
              <input v-model="S.syncRemoteFavorites" class="rv-switch" type="checkbox" />
            </label>
            <label class="rv-setting">
              <span>{{ t('settings.account.sendAlways') }} <span class="faint">{{ t('settings.account.sendAlwaysHint') }}</span></span>
              <input v-model="S.sendAccountAlways" class="rv-switch" type="checkbox" />
            </label>
            <label class="rv-setting">
              <span>{{ t('settings.account.upvote') }} <span class="faint">{{ t('settings.account.upvoteHint') }}</span></span>
              <input v-model="S.upvoteOnFavorite" class="rv-switch" type="checkbox" />
            </label>
            <div class="row sp">
              <RouterLink class="rv-btn rv-btn--sm" to="/settings/blacklist"><Icon name="eye-off" />{{ t('settings.account.blacklist') }}</RouterLink>
              <RouterLink class="rv-btn rv-btn--sm" to="/favorites"><Icon name="bookmark" />{{ t('settings.account.importFavorites') }}</RouterLink>
            </div>
            <!-- Revoking: the site lists its keys with when and where each was last used. -->
            <p v-if="activeKeys" class="rv-hint sp key-hint">
              <T :m="tr('settings.account.keys')">
                <template #link><a class="link-btn" :href="activeKeys.list" target="_blank" rel="noopener">{{ t('settings.account.keysLink', { site: activeKeys.site }) }}</a></template>
              </T>
            </p>
          </template>
          <p v-else class="rv-hint">{{ t('settings.account.guest') }}</p>
        </section>
      </template>

      <!-- Browsing -->
      <template v-else-if="section === 'browsing'">
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.language.title') }}</h2>
          <label class="rv-setting">
            <span>{{ t('settings.language.label') }} <span class="faint">{{ t('settings.language.hint') }}</span></span>
            <select v-model="language" class="rv-select fit">
              <option value="">{{ t('settings.language.auto', { name: nativeName(browserLanguage()) }) }}</option>
              <option v-for="l in languages" :key="l" :value="l" :lang="l">{{ nativeName(l) }}</option>
            </select>
          </label>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.browsing.title') }}</h2>
          <div class="rv-setting">
            <span>{{ t('grid.layout.label') }}</span>
            <Segmented
              v-model="layout"
              :options="[
                { value: 'justified', label: t('grid.layout.rows') },
                { value: 'masonry', label: t('grid.layout.columns') },
                { value: 'grid', label: t('grid.layout.grid') },
              ]"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('grid.size') }}</span>
            <span class="row"><input v-model.number="S.thumbSize" class="rv-slider w120" type="range" min="120" max="420" step="10" /><span class="val tabular">{{ t('settings.browsing.px', { n: S.thumbSize }) }}</span></span>
          </label>
          <div class="rv-setting" :class="{ 'is-disabled': layout !== 'grid' }">
            <span>{{ t('settings.browsing.gridFit') }}</span>
            <Segmented
              v-model="S.gridFit"
              :options="[
                { value: 'contain', label: t('settings.browsing.gridFitContain') },
                { value: 'cover', label: t('settings.browsing.gridFitCover') },
              ]"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.browsing.thumbStats') }} <span class="faint">{{ t('settings.browsing.thumbStatsHint') }}</span></span>
            <input v-model="S.showThumbStats" class="rv-switch" type="checkbox" />
          </label>
          <div class="rv-setting">
            <span>{{ t('settings.browsing.seen') }} <span class="faint">{{ t('settings.browsing.seenHint') }}</span></span>
            <Segmented
              v-model="S.seenPosts"
              :options="[
                { value: 'show', label: t('settings.browsing.seenShow') },
                { value: 'dim', label: t('settings.browsing.seenDim') },
                { value: 'hide', label: t('settings.browsing.seenHide') },
              ]"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.browsing.homeTrends') }}</span>
            <input v-model="S.homeTrends" class="rv-switch" type="checkbox" />
          </label>
          <label v-if="canBadge" class="rv-setting">
            <span>{{ t('settings.browsing.appBadge') }} <span class="faint">{{ t('settings.browsing.appBadgeHint') }}</span></span>
            <input v-model="S.appBadge" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.browsing.hoverPreload') }}</span>
            <input v-model="S.hoverPreload" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.browsing.hoverScrub') }} <span class="faint">{{ t('settings.browsing.hoverScrubHint') }}</span></span>
            <input v-model="S.hoverScrub" class="rv-switch" type="checkbox" />
          </label>
          <label v-if="canAppFullscreen" class="rv-setting">
            <span>{{ t('settings.browsing.fullscreen') }} <span class="faint">{{ t('settings.browsing.fullscreenHint') }}</span></span>
            <input v-model="appFullscreen" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.browsing.fx') }} <span class="faint">{{ t('settings.browsing.fxHint') }}</span></span>
            <input v-model="S.fx" class="rv-switch" type="checkbox" />
          </label>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.results.title') }}</h2>
          <label class="rv-setting">
            <span>{{ t('settings.results.pageSize') }} <span class="faint">{{ t('settings.results.pageSizeHint') }}</span></span>
            <select v-model.number="S.pageSize" class="rv-select w120">
              <option v-for="n in [40, 75, 100, 150, 200, 320]" :key="n" :value="n">{{ n }}</option>
            </select>
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.results.blockFlash') }} <span class="faint">{{ t('settings.results.blockFlashHint') }}</span></span>
            <input v-model="S.blockFlash" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-field sp">
            <span class="rv-label">{{ t('settings.results.filter') }}</span>
            <input v-model="filterDraft" class="rv-input" type="text" :placeholder="t('settings.results.filterPlaceholder', { example: '-comic -rating:e' })" spellcheck="false" autocomplete="off" @change="commitFilter" />
          </label>
          <p class="rv-hint">{{ t('settings.results.filterHint') }}</p>
        </section>
      </template>

      <!-- Viewer -->
      <template v-else-if="section === 'viewer'">
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.pictures.title') }}</h2>
          <div class="rv-setting">
            <span>{{ t('settings.pictures.quality') }} <span class="faint">{{ t('settings.pictures.qualityHint') }}</span></span>
            <Segmented
              v-model="S.imageQuality"
              :options="[
                { value: 'auto', label: t('settings.pictures.qualityAuto') },
                { value: 'sample', label: t('settings.pictures.qualitySample') },
                { value: 'original', label: t('settings.pictures.qualityOriginal') },
              ]"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.pictures.notes') }}</span>
            <input v-model="S.showNotes" class="rv-switch" type="checkbox" />
          </label>
          <div class="rv-setting">
            <span>{{ t('settings.pictures.wheel') }}</span>
            <Segmented
              v-model="S.wheelAction"
              :options="[
                { value: 'none', label: t('settings.pictures.wheelNone'), title: t('settings.pictures.wheelNoneTitle') },
                { value: 'navigate', label: t('settings.pictures.wheelNavigate'), title: t('settings.pictures.wheelNavigateTitle') },
                { value: 'zoom', label: t('settings.pictures.wheelZoom'), title: t('settings.pictures.wheelZoomTitle') },
              ]"
              :label="t('settings.pictures.wheel')"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.pictures.idle') }}</span>
            <select v-model.number="S.idleDelay" class="rv-select w120">
              <option :value="1500">{{ t('settings.pictures.seconds', { n: formatNumber(1.5) }) }}</option>
              <option :value="2500">{{ t('settings.pictures.seconds', { n: formatNumber(2.5) }) }}</option>
              <option :value="4000">{{ t('settings.pictures.seconds', { n: 4 }) }}</option>
              <option :value="8000">{{ t('settings.pictures.seconds', { n: 8 }) }}</option>
              <option :value="600000">{{ t('settings.pictures.never') }}</option>
            </select>
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.pictures.hideCursor') }} <span class="faint">{{ t('settings.pictures.hideCursorHint') }}</span></span>
            <input v-model="S.hideCursor" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.pictures.share') }} <span class="faint">{{ t('settings.pictures.shareHint') }}</span></span>
            <input v-model="S.galleryShare" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.pictures.slideshow') }} <span class="faint">{{ t('settings.pictures.slideshowHint') }}</span></span>
            <select v-model.number="S.slideshowSeconds" class="rv-select w120">
              <option :value="3">{{ t('settings.pictures.seconds', { n: 3 }) }}</option>
              <option :value="4">{{ t('settings.pictures.seconds', { n: 4 }) }}</option>
              <option :value="6">{{ t('settings.pictures.seconds', { n: 6 }) }}</option>
              <option :value="8">{{ t('settings.pictures.seconds', { n: 8 }) }}</option>
              <option :value="12">{{ t('settings.pictures.seconds', { n: 12 }) }}</option>
              <option :value="20">{{ t('settings.pictures.seconds', { n: 20 }) }}</option>
              <option :value="30">{{ t('settings.pictures.seconds', { n: 30 }) }}</option>
            </select>
          </label>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.videos.title') }}</h2>
          <div class="rv-setting">
            <span>{{ t('settings.videos.quality') }} <span class="faint">{{ t('settings.videos.qualityHint') }}</span></span>
            <Segmented
              v-model="S.videoQuality"
              :options="[
                { value: 'auto', label: t('settings.videos.qualityAuto') },
                { value: '480p', label: '480p' },
                { value: '720p', label: '720p' },
                { value: 'original', label: t('settings.videos.qualityOriginal') },
              ]"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.videos.autoplay') }}</span>
            <input v-model="S.autoplay" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.videos.muted') }}</span>
            <input v-model="S.startMuted" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.videos.loop') }}</span>
            <input v-model="S.loopVideos" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.videos.abLoop') }} <span class="faint">{{ t('settings.videos.abLoopHint') }}</span></span>
            <input v-model="S.abLoop" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.videos.seekStep') }} <span class="faint">{{ t('settings.videos.seekStepHint') }}</span></span>
            <select v-model.number="S.seekStep" class="rv-select w120">
              <option v-for="n in [1, 2, 3, 5, 10, 15, 30]" :key="n" :value="n">{{ t('settings.pictures.seconds', { n }) }}</option>
            </select>
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.videos.cast') }} <span class="faint">{{ t('settings.videos.castHint') }}</span></span>
            <input v-model="S.castButton" class="rv-switch" type="checkbox" />
          </label>
          <label v-if="canTurn" class="rv-setting">
            <span>{{ t('settings.videos.turn') }} <span class="faint">{{ t('settings.videos.turnHint') }}</span></span>
            <input v-model="S.videoTurn" class="rv-switch" type="checkbox" />
          </label>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.touch.title') }}</h2>
          <div class="rv-setting">
            <span>{{ t('settings.touch.doubleTap') }} <span class="faint">{{ t('settings.touch.doubleTapHint') }}</span></span>
            <Segmented
              v-model="S.doubleTap"
              :options="[
                { value: 'zoom', label: t('settings.touch.doubleTapZoom') },
                { value: 'favorite', label: t('settings.touch.doubleTapSave'), title: t('settings.touch.doubleTapSaveTitle') },
                { value: 'vote', label: t('settings.touch.doubleTapVote'), title: t('settings.touch.doubleTapVoteTitle') },
                { value: 'none', label: t('settings.touch.doubleTapNone') },
              ]"
              :label="t('settings.touch.doubleTap')"
            />
          </div>
          <div class="rv-setting">
            <span>{{ t('settings.touch.doubleTapVideo') }}</span>
            <Segmented
              v-model="S.doubleTapVideo"
              :options="[
                { value: 'seek', label: t('settings.touch.doubleTapVideoSeek'), title: t('settings.touch.doubleTapVideoSeekTitle') },
                { value: 'same', label: t('settings.touch.doubleTapVideoSame') },
              ]"
              :label="t('settings.touch.doubleTapVideo')"
            />
          </div>
          <div class="rv-setting">
            <span>{{ t('settings.touch.hand') }} <span class="faint">{{ t('settings.touch.handHint') }}</span></span>
            <Segmented
              v-model="S.hand"
              :options="[
                { value: 'left', label: t('settings.touch.handLeft') },
                { value: 'right', label: t('settings.touch.handRight') },
              ]"
              :label="t('settings.touch.hand')"
            />
          </div>
          <label class="rv-setting">
            <span>{{ t('settings.touch.swipeStep') }} <span class="faint">{{ t('settings.touch.swipeStepHint') }}</span></span>
            <input v-model="S.swipeStep" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.touch.swipeClose') }}</span>
            <input v-model="S.swipeClose" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.touch.holdFast') }} <span class="faint">{{ t('settings.touch.holdFastHint') }}</span></span>
            <input v-model="S.holdFast" class="rv-switch" type="checkbox" />
          </label>
          <div class="rv-setting">
            <span>{{ t('settings.touch.longPress') }}</span>
            <Segmented
              v-model="S.longPress"
              :options="[
                { value: 'menu', label: t('settings.touch.longPressMenu'), title: t('settings.touch.longPressMenuTitle') },
                { value: 'browser', label: t('settings.touch.longPressBrowser'), title: t('settings.touch.longPressBrowserTitle') },
              ]"
              :label="t('settings.touch.longPress')"
            />
          </div>
          <label v-if="canVibrate" class="rv-setting">
            <span>{{ t('settings.touch.vibrate') }} <span class="faint">{{ t('settings.touch.vibrateHint') }}</span></span>
            <input v-model="S.vibrate" class="rv-switch" type="checkbox" />
          </label>
        </section>
      </template>

      <!-- Preloading -->
      <template v-else-if="section === 'preloading'">
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.preload.title') }}</h2>
          <p class="rv-hint">{{ t('settings.preload.hint') }}</p>
          <div class="cards">
            <label v-for="m in preloadModes" :key="m.key" class="rv-card" :class="{ 'is-on': S.preloadMode === m.key }">
              <input v-model="S.preloadMode" class="sr-only" type="radio" name="preload" :value="m.key" />
              <strong>{{ m.title }}</strong>
              <span>{{ m.text }}</span>
            </label>
          </div>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.gridPreload.title') }}</h2>
          <p class="rv-hint">{{ t('settings.gridPreload.hint') }}</p>
          <div class="cards">
            <label v-for="m in gridPreloadModes" :key="m.key" class="rv-card" :class="{ 'is-on': S.gridPreload === m.key }">
              <input v-model="S.gridPreload" class="sr-only" type="radio" name="grid-preload" :value="m.key" />
              <strong>{{ m.title }}</strong>
              <span>{{ m.text }}</span>
            </label>
          </div>
          <p class="readout sp">{{ t('settings.gridPreload.connection') }} // {{ describeConnection() }}</p>
        </section>
      </template>

      <!-- Blacklist -->
      <template v-else-if="section === 'blacklist'">
        <section class="block">
          <div class="block-head">
            <h2 class="rv-heading rv-label">{{ t('settings.blacklist.title') }}</h2>
            <label class="row caps"><input v-model="blacklist.enabled" class="rv-switch" type="checkbox" /> {{ t('settings.blacklist.on') }}</label>
          </div>
          <p class="rv-hint">
            <T :m="tr('settings.blacklist.hint')">
              <template #tag><code>tag</code></template>
              <template #not><code>-tag</code></template>
              <template #any><code>~a ~b</code></template>
              <template #wild><code>tag*</code></template>
              <template #rating><code>rating:e</code></template>
              <template #type><code>type:swf</code></template>
              <template #score><code>score:&lt;0</code></template>
            </T>
          </p>
          <textarea v-model="blacklistDraft" class="rv-input bl" spellcheck="false" :aria-label="t('settings.blacklist.rulesLabel')" placeholder="gore&#10;rating:e -solo&#10;score:<-5" @change="commitBlacklist"></textarea>
          <p class="readout">
            <T :m="tr('settings.blacklist.rules')" :p="{ count: blacklistRules }"><template #n><b>{{ blacklistRules }}</b></template></T>
          </p>
          <p v-for="(m, i) in blacklistIssues" :key="i" class="rv-hint bad">{{ m }}</p>
          <div class="rv-setting">
            <span>{{ t('settings.blacklist.mode') }}</span>
            <Segmented
              v-model="S.blacklistMode"
              :options="[
                { value: 'hide', label: t('settings.blacklist.modeHide') },
                { value: 'mask', label: t('settings.blacklist.modeMask') },
              ]"
            />
          </div>
          <label v-if="S.blacklistMode === 'mask'" class="rv-setting">
            <span>{{ t('settings.blacklist.skip') }} <span class="faint">{{ t('settings.blacklist.skipHint') }}</span></span>
            <input v-model="S.skipBlacklisted" class="rv-switch" type="checkbox" />
          </label>
          <label class="rv-setting">
            <span>{{ t('settings.blacklist.searched') }} <span class="faint">{{ t('settings.blacklist.searchedHint') }}</span></span>
            <input v-model="S.blacklistSearched" class="rv-switch" type="checkbox" />
          </label>
          <div v-if="blacklist.off.size" class="row sp wrap">
            <span class="rv-hint">{{ t('settings.blacklist.off', { count: blacklist.off.size, lines: [...blacklist.off].join(', ') }) }}</span>
            <button class="rv-btn rv-btn--sm" type="button" @click="blacklist.allOn()">{{ t('settings.blacklist.allOn') }}</button>
          </div>
          <BlacklistSync v-if="sites.hasAccount" />
          <div v-else-if="guestMissing.length" class="row sp wrap">
            <button class="rv-btn rv-btn--sm" type="button" :title="guestMissing.join('\n')" @click="addGuestDefault"><Icon name="eye-off" />{{ t('settings.blacklist.addGuest', { count: guestMissing.length }) }}</button>
            <span class="rv-hint">{{ t('settings.blacklist.guestHint', { site: sites.active?.name ?? '' }) }}</span>
          </div>
        </section>
        <section class="block">
          <div class="block-head">
            <h2 class="rv-heading rv-label">{{ t('settings.hidden.title') }}</h2>
            <span class="readout"><T :m="tr('settings.hidden.count')" :p="{ count: hidden.count }"><template #n><b>{{ hidden.count }}</b></template></T></span>
          </div>
          <p class="rv-hint">
            {{ sites.dataScope !== sites.scope ? t('settings.hidden.hintBoth') : sites.active ? t('settings.hidden.hintSite', { site: sites.active.name }) : t('settings.hidden.hintThisSite') }}
            {{ t('settings.hidden.hintMore') }}
          </p>
          <div v-if="hidden.count" class="hid">
            <button v-for="h in hidden.list.slice(0, hiddenShown)" :key="h.i" class="hid-item" type="button" data-press="off" :title="t('settings.hidden.showAgain', { id: h.i })" @click="unhideOne(h)">
              <!-- (On e926, a thumbnail only for a post known to be safe: the list is shared with e621.) -->
              <img v-if="h.p && sites.shows(h.r)" :src="h.p" alt="" loading="lazy" decoding="async" />
              <span class="hid-id tabular">#{{ h.i }}</span>
              <span class="hid-undo"><Icon name="eye" :size="14" /></span>
            </button>
          </div>
          <div v-if="hidden.count" class="row sp wrap">
            <button v-if="hidden.count > hiddenShown" class="rv-btn rv-btn--sm" type="button" @click="hiddenShown += 120">{{ t('settings.hidden.more', { count: hidden.count - hiddenShown }) }}</button>
            <button v-if="!confirmUnhideAll" class="rv-btn rv-btn--sm" type="button" @click="confirmUnhideAll = true"><Icon name="eye" />{{ t('settings.hidden.showAll') }}</button>
            <template v-else>
              <span class="rv-hint">{{ t('settings.hidden.confirm', { count: hidden.count }) }}</span>
              <button class="rv-btn rv-btn--sm rv-btn--danger-primary" type="button" @click="unhideAll">{{ t('settings.hidden.confirmYes') }}</button>
              <button class="rv-btn rv-btn--sm" type="button" @click="confirmUnhideAll = false">{{ t('common.cancel') }}</button>
            </template>
          </div>
        </section>
      </template>

      <!-- Saving -->
      <template v-else-if="section === 'saving'">
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.saving.title') }}</h2>
          <label class="rv-field">
            <span class="rv-label">{{ t('settings.saving.pattern') }}</span>
            <input v-model="S.filenamePattern" class="rv-input" type="text" spellcheck="false" />
          </label>
          <div class="row wrap sp">
            <button v-for="tok in patternTokens" :key="tok" class="chip" type="button" @click="S.filenamePattern = S.filenamePattern.replace(/\.\{ext\}$/, '') + (S.filenamePattern.endsWith('}') || S.filenamePattern.endsWith('-') ? '' : '-') + tok + (tok === '{ext}' ? '' : '.{ext}')">
              <span class="t">{{ tok }}</span>
            </button>
          </div>
          <p class="readout sp">{{ t('settings.saving.example') }} // <b>{{ sample }}</b></p>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.saving.how') }}</h2>
          <p class="rv-hint">
            {{ t('settings.saving.hint') }}
          </p>
          <div class="row sp"><button class="rv-btn rv-btn--sm" type="button" @click="resetCors"><Icon name="retry" />{{ t('settings.saving.testAgain') }}</button></div>
        </section>
      </template>

      <!-- Data -->
      <template v-else-if="section === 'privacy'">
        <PrivacySettings />
        <DisguiseSettings />
      </template>

      <template v-else-if="section === 'data'">
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.data.title') }}</h2>
          <dl class="rv-dl">
            <dt>{{ t('settings.data.favorites') }}</dt>
            <dd class="tabular">{{ favorites.count }}</dd>
            <dt>{{ t('settings.data.viewed') }}</dt>
            <dd class="tabular">{{ history.items.length }}</dd>
            <dt>{{ t('settings.data.follows') }}</dt>
            <dd class="tabular">{{ follows.list.length }}</dd>
            <dt>{{ t('settings.data.pools') }}</dt>
            <dd class="tabular">{{ poolLibrary.count }}</dd>
            <dt>{{ t('settings.data.sets') }}</dt>
            <dd class="tabular">{{ setLibrary.count }}</dd>
            <dt>{{ t('settings.data.collections') }}</dt>
            <dd class="tabular">{{ collections.count }}</dd>
            <dt>{{ t('settings.data.used') }}</dt>
            <dd v-if="nothingKept()" class="bad">{{ storageProblem() }}</dd>
            <dd v-else class="tabular">{{ formatBytes(bytes) }} <span v-if="limited" class="faint">{{ t('settings.data.ofLimit') }}</span></dd>
            <template v-if="kept !== null">
              <dt>{{ t('settings.data.kept') }}</dt>
              <dd>
                <template v-if="kept">{{ t('settings.data.keptYes') }}</template>
                <template v-else>
                  {{ t('settings.data.keptNo') }}
                  <button v-if="asksPerson()" class="link-btn" type="button" @click="askKeep">{{ t('settings.data.askKeep') }}</button>
                  <span v-else class="faint">{{ t('settings.data.installKeeps') }}</span>
                </template>
              </dd>
            </template>
          </dl>
          <!-- The ≈5 MB limit is localStorage's, used only where IndexedDB is unavailable. -->
          <div v-if="limited" class="rv-meter sp" :class="{ 'rv-meter--warn': bytes > 3.5e6, 'rv-meter--bad': bytes > 4.5e6 }">
            <span v-for="i in 20" :key="i" :class="{ on: i <= Math.round((bytes / 5e6) * 20) }"></span>
          </div>
          <p class="rv-hint sp">
            {{ t('settings.data.hint') }}
          </p>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.backup.title') }}</h2>
          <p class="rv-hint">
            {{ t('settings.backup.hint') }}
          </p>
          <p class="rv-hint sp">{{ backupState.last ? t('settings.backup.last', { when: relativeTime(backupState.last) }) : t('settings.backup.lastNone') }}</p>
          <div class="row sp wrap">
            <button class="rv-btn rv-btn--sm" type="button" @click="openExport"><Icon name="download" />{{ t('settings.backup.export') }}</button>
            <button class="rv-btn rv-btn--sm" type="button" @click="fileInput?.click()"><Icon name="folder" />{{ t('settings.backup.restore') }}</button>
            <input ref="fileInput" class="sr-only" type="file" accept="application/json,.json" tabindex="-1" aria-hidden="true" @change="importAll" />
          </div>
        </section>
        <section v-if="relayShown" class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.transfer.title') }}</h2>
          <p class="rv-hint">
            {{ t('settings.transfer.hint') }}
          </p>
          <!-- Until the relay first answers: the pole holds the controls' place. -->
          <div v-if="!relay" class="relay-wait sp"><LoadingPole :label="t('settings.transfer.checking')" /></div>
          <RelayNotice :state="relay" :checking="relayChecking" class="relay-notice" @retry="checkTransfer" />
          <div v-if="relay" class="row sp wrap">
            <button class="rv-btn rv-btn--sm" type="button" :disabled="!relayReady" @click="sending = true"><Icon name="transfer" />{{ t('settings.transfer.send') }}</button>
            <RouterLink class="rv-btn rv-btn--sm" to="/receive"><Icon name="camera" />{{ t('settings.transfer.receive') }}</RouterLink>
          </div>
        </section>
        <section class="block">
          <h2 class="rv-heading rv-label">{{ t('settings.cleanUp.title') }}</h2>
          <div class="row wrap">
            <button class="rv-btn rv-btn--sm" type="button" @click="clearHistory">{{ t('settings.cleanUp.history') }}</button>
            <button class="rv-btn rv-btn--sm" type="button" @click="searches.clearRecent(); bytes = storageBytes()">{{ t('settings.cleanUp.searches') }}</button>
            <button class="rv-btn rv-btn--sm" type="button" @click="clearTagCache">{{ t('settings.cleanUp.tags') }}</button>
            <button class="rv-btn rv-btn--sm" type="button" @click="resetSettings">{{ t('settings.cleanUp.settings') }}</button>
            <button class="rv-btn rv-btn--sm rv-btn--danger" type="button" @click="confirmWipe = true"><Icon name="trash" />{{ t('settings.cleanUp.erase') }}</button>
          </div>
        </section>
      </template>

      <!-- About -->
      <template v-else>
        <section class="block">
          <h2 class="rv-heading rv-label">pawbs</h2>
          <dl class="rv-dl">
            <dt>{{ t('settings.about.version') }}</dt>
            <dd class="tabular">{{ APP_VERSION }}</dd>
            <template v-if="BUILD_REF">
              <dt>{{ t('settings.about.build') }}</dt>
              <dd class="tabular rv-selectable">{{ BUILD_REF }}</dd>
            </template>
            <template v-if="BETA">
              <dt>{{ t('settings.about.beta') }}</dt>
              <dd>
                <T :m="tr('settings.about.betaText')"><template #link><a class="link-btn" href="https://pawbs.app" target="_blank" rel="noopener">pawbs.app</a></template></T>
              </dd>
            </template>
            <dt>{{ t('settings.about.installed') }}</dt>
            <dd>{{ installed ? t('settings.about.installedYes') : t('settings.about.installedNo') }}</dd>
            <dt>{{ t('settings.about.offline') }}</dt>
            <dd>{{ t('settings.about.offlineText') }}</dd>
            <dt>{{ t('settings.about.contact') }}</dt>
            <dd><a class="link-btn rv-selectable" href="mailto:contact@pawbs.app">contact@pawbs.app</a></dd>
            <dt>{{ t('settings.about.source') }}</dt>
            <dd><a class="link-btn rv-selectable" href="https://github.com/pawbs-app/pawbs" target="_blank" rel="noopener">github.com/pawbs-app/pawbs</a></dd>
            <component :is="KeyTest" v-if="KeyTest" />
          </dl>
          <div class="row sp wrap">
            <button v-if="canInstall" class="rv-btn rv-btn--sm rv-btn--primary" type="button" @click="install"><Icon name="install" />{{ t('settings.about.install') }}</button>
            <RouterLink class="rv-btn rv-btn--sm" to="/settings/privacy?disguise=1"><Icon name="lock" />{{ t('settings.about.disguise') }}</RouterLink>
            <button class="rv-btn rv-btn--sm" type="button" @click="ui.shortcutsOpen = true"><Icon name="key" />{{ t('settings.about.shortcuts') }}</button>
          </div>
          <!-- The static pages (site/pages.mjs), in a new tab: the installed app stays where it is. -->
          <div class="row sp wrap">
            <a v-for="l in siteLinks" :key="l.href" class="rv-btn rv-btn--sm" :href="l.href" target="_blank" rel="noopener"><Icon name="external" />{{ l.label }}</a>
          </div>
          <p class="rv-hint sp">{{ t('settings.about.project') }}</p>
        </section>
      </template>
    </div>

    <SendDialog v-if="sending" @close="sending = false" />

    <Dialog v-if="editing" :title="editing.isNew ? t('settings.siteDialog.addTitle') : t('settings.siteDialog.editTitle', { name: editing.name ?? '' })" @close="editing = null">
      <div class="grid2">
        <label class="rv-field wide">
          <span class="rv-label">{{ t('settings.siteDialog.address') }}</span>
          <input v-model="editing.url" class="rv-input" type="text" inputmode="url" placeholder="site.example" autocapitalize="off" spellcheck="false" autofocus />
        </label>
        <label class="rv-field">
          <span class="rv-label">{{ t('common.name') }}</span>
          <input v-model="editing.name" class="rv-input" type="text" :placeholder="t('settings.siteDialog.namePlaceholder')" />
        </label>
        <span></span>
        <label class="rv-field">
          <span class="rv-label">{{ t('settings.siteDialog.user') }}</span>
          <input v-model="editing.username" class="rv-input" type="text" :placeholder="t('settings.siteDialog.optional')" autocomplete="username" autocapitalize="off" spellcheck="false" />
        </label>
        <label class="rv-field">
          <span class="rv-label">{{ t('settings.siteDialog.apiKey') }}</span>
          <input v-model="editing.apiKey" class="rv-input" type="password" :placeholder="t('settings.siteDialog.optional')" autocomplete="off" spellcheck="false" />
        </label>
      </div>
      <p v-if="editKeys" class="rv-hint key-hint">
        <T :m="tr('settings.siteDialog.keyHint')" :p="{ site: editKeys.site }">
          <template #link><a class="link-btn" :href="editKeys.create" target="_blank" rel="noopener">{{ t('settings.siteDialog.createKey', { site: editKeys.site }) }}</a></template>
        </T>
      </p>
      <p v-else class="rv-hint">{{ t('settings.siteDialog.keyHintPlain') }}</p>
      <p v-if="testState" class="rv-hint" :class="testState.ok ? 'ok' : 'bad'" :role="testState.ok ? 'status' : 'alert'">{{ testState.text }}</p>
      <template #footer>
        <button class="rv-btn" type="button" :disabled="testing || !editing.url" @click="testSite"><Icon name="retry" />{{ testing ? t('settings.siteDialog.testing') : t('settings.siteDialog.test') }}</button>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" @click="editing = null">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--primary" type="button" :disabled="!editing.url" @click="saveSite">{{ t('common.save') }}</button>
      </template>
    </Dialog>

    <Dialog v-if="confirmRemove" :title="t('settings.removeSite.title')" @close="confirmRemove = null">
      <p>{{ t('settings.removeSite.text', { name: confirmRemove.name, url: confirmRemove.url }) }}</p>
      <template #footer>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" @click="confirmRemove = null">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--danger-primary" type="button" @click="removeSite">{{ t('common.remove') }}</button>
      </template>
    </Dialog>

    <Dialog v-if="exporting" :title="t('settings.export.title')" @close="exporting && !exporting.busy && (exporting = null)">
      <label class="rv-setting">
        <span>{{ t('settings.export.encrypt') }} <span class="faint">{{ t('settings.export.encryptHint') }}</span></span>
        <input v-model="exporting.encrypt" class="rv-switch" type="checkbox" :disabled="!canEncrypt || exporting.busy" />
      </label>
      <template v-if="exporting.encrypt">
        <label class="rv-field sp">
          <span class="rv-label">{{ t('common.password') }}</span>
          <input v-model="exporting.password" class="rv-input" type="password" autocomplete="new-password" spellcheck="false" :disabled="exporting.busy" autofocus />
        </label>
        <label class="rv-field sp">
          <span class="rv-label">{{ t('settings.export.again') }}</span>
          <input
            v-model="exporting.confirm"
            class="rv-input"
            type="password"
            autocomplete="new-password"
            spellcheck="false"
            :disabled="exporting.busy"
            @keydown.enter.prevent="runExport"
          />
        </label>
        <p class="rv-hint sp">{{ t('settings.export.noRecovery') }}</p>
      </template>
      <p v-else class="rv-hint sp">
        {{ canEncrypt ? t('settings.export.plain') : t('settings.export.noHttps') }}
      </p>
      <p v-if="exporting.error" class="rv-label rv-label--bad sp" role="alert">{{ exporting.error }}</p>
      <template #footer>
        <span v-if="exportProblem && (exporting.password || exporting.confirm)" class="faint">{{ exportProblem }}</span>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" :disabled="exporting.busy" @click="exporting = null">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--primary" type="button" :disabled="exporting.busy || !!exportProblem" @click="runExport">
          <Icon name="download" />{{ exporting.busy ? t('settings.export.encrypting') : t('settings.export.export') }}
        </button>
      </template>
    </Dialog>

    <Dialog v-if="restoring" :title="t('settings.decrypt.title')" @close="restoring && !restoring.busy && (restoring = null)">
      <p class="rv-selectable">{{ t('settings.decrypt.text', { name: restoring.name }) }}</p>
      <label class="rv-field sp">
        <span class="rv-label">{{ t('common.password') }}</span>
        <input
          v-model="restoring.password"
          class="rv-input"
          type="password"
          autocomplete="off"
          spellcheck="false"
          :disabled="restoring.busy"
          autofocus
          @keydown.enter.prevent="runRestore"
        />
      </label>
      <p v-if="restoring.error" class="rv-label rv-label--bad sp" role="alert">{{ restoring.error }}</p>
      <p class="rv-hint sp">{{ t('settings.decrypt.nothingYet') }}</p>
      <template #footer>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" :disabled="restoring.busy" @click="restoring = null">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--primary" type="button" :disabled="restoring.busy || !restoring.password" @click="runRestore">
          <Icon name="check" />{{ restoring.busy ? t('settings.decrypt.decrypting') : t('settings.decrypt.open') }}
        </button>
      </template>
    </Dialog>

    <Dialog v-if="confirmRestore" :title="t('settings.restore.title')" @close="confirmRestore && !confirmRestore.busy && (confirmRestore = null)">
      <p class="rv-selectable">{{ confirmRestore.day ? t('settings.restore.file', { name: confirmRestore.name, day: confirmRestore.day }) : confirmRestore.name }}</p>
      <dl class="rv-dl sp">
        <dt>{{ t('settings.restore.sites') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.sites }}</dd>
        <dt>{{ t('settings.data.favorites') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.favourites }}</dd>
        <dt>{{ t('settings.restore.follows') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.follows }}</dd>
        <dt>{{ t('settings.data.pools') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.pools }}</dd>
        <dt>{{ t('settings.data.sets') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.sets }}</dd>
        <dt>{{ t('settings.data.collections') }}</dt>
        <dd class="tabular">{{ confirmRestore.counts.collections }}</dd>
      </dl>
      <p v-if="confirmRestore.counts.hosts.length" class="rv-hint rv-selectable sp">{{ t('settings.restore.hosts', { hosts: confirmRestore.counts.hosts.join(', ') }) }}</p>
      <p v-if="confirmRestore.counts.otherHosts.length" class="rv-hint bad rv-selectable sp" role="note">{{ t('settings.restore.otherHosts', { hosts: confirmRestore.counts.otherHosts.join(', ') }) }}</p>
      <p class="rv-hint sp">{{ t('settings.restore.replaces') }}</p>
      <template #footer>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" :disabled="confirmRestore.busy" @click="confirmRestore = null">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--primary" type="button" :disabled="confirmRestore.busy" @click="runPlainRestore"><Icon name="check" />{{ t('settings.restore.restore') }}</button>
      </template>
    </Dialog>

    <Dialog v-if="confirmWipe" :title="t('settings.erase.title')" @close="confirmWipe = false">
      <p>{{ t('settings.erase.text') }}</p>
      <template #footer>
        <span class="rv-spacer"></span>
        <button class="rv-btn" type="button" @click="confirmWipe = false">{{ t('common.cancel') }}</button>
        <button class="rv-btn rv-btn--danger-primary" type="button" @click="wipe">{{ t('settings.erase.erase') }}</button>
      </template>
    </Dialog>
  </div>
</template>

<style scoped>
.relay-notice {
  margin-top: 10px;
  max-width: 720px;
}
.held-notice {
  margin: 14px 0 4px;
  max-width: 720px;
}
.nav-dot {
  margin-left: 6px;
  vertical-align: middle;
}
.relay-wait {
  display: flex;
  align-items: center;
  height: 26px; /* a compact button's */
  max-width: 260px;
}
@media (pointer: coarse) {
  .relay-wait {
    height: 36px;
  }
}
.hid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
  gap: 4px;
  margin-top: 10px;
}
.hid-item {
  position: relative;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  background: var(--panel);
  overflow: hidden;
}
.hid-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0.55;
}
.hid-id {
  position: absolute;
  left: 3px;
  bottom: 3px;
  padding: 0 4px;
  font-size: 0.5625rem;
  color: var(--text-2);
  background: var(--scrim-62);
}
.hid-undo {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--text);
  opacity: 0;
}
.hid-item:hover img,
.hid-item:focus-visible img {
  opacity: 0.3;
}
.hid-item:hover .hid-undo,
.hid-item:focus-visible .hid-undo {
  opacity: 1;
}
.settings {
  display: flex;
  min-height: calc(100dvh - var(--bar-h));
}
.rv-nav {
  position: sticky;
  top: var(--bar-h);
  height: calc(100dvh - var(--bar-h));
  flex: none;
}
.rv-nav .grow {
  flex: 1;
}
.content {
  flex: 1;
  min-width: 0;
  max-width: 860px;
  padding: 10px 24px 48px;
}
.sp {
  margin-top: 10px;
}
.w120 {
  width: 120px;
}
/* As wide as its longest choice. */
.fit {
  width: auto;
  max-width: 100%;
}
.val {
  min-width: 56px;
  white-space: nowrap;
  font-size: 0.6875rem;
  color: var(--text-2);
}
.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}
.bl {
  min-height: 220px;
  margin: 10px 0 6px;
}
.grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.grid2 .wide {
  grid-column: 1 / -1;
}
.rows .r .main .caps {
  font-size: 0.6875rem;
}
.row .rv-btn {
  text-decoration: none;
}
@media (max-width: 760px) {
  .settings {
    flex-direction: column;
  }
  .rv-nav {
    position: static;
    width: auto;
    height: auto;
    flex-direction: row;
    overflow-x: auto;
    padding: 0;
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
  .rv-nav .head,
  .rv-nav .status,
  .rv-nav .grow {
    display: none;
  }
  .rv-nav button {
    flex: none;
    border-left: 0;
    border-bottom: 2px solid transparent;
  }
  .rv-nav button.is-on {
    border-bottom-color: var(--text);
  }
  /* The strip scrolls, so a tap area cannot reach past it: on touch screens it is a bar's height. */
  @media (pointer: coarse) {
    .rv-nav button {
      min-height: 44px;
    }
  }
  .content {
    padding: 6px 12px 40px;
  }
  .cards,
  .grid2 {
    grid-template-columns: 1fr;
  }
}
/* The phone: the sections as a list, and each section under its own title (no strip of tabs). */
@media (max-width: 640px) {
  .rv-nav {
    display: none;
  }
  .sec-head {
    margin: 0 12px;
  }
}
.sec-list {
  padding: 0 12px 24px;
}
.sec-row {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 60px;
  padding: 8px 4px;
  border-bottom: 1px solid var(--line);
  color: var(--text-2);
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.sec-row:active {
  background: var(--hover);
}
.sec-row .grow {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sec-row .name {
  color: var(--text);
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.sec-row .sub {
  font-size: 0.6875rem;
  color: var(--text-3);
}
</style>
