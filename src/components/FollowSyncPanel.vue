<script setup lang="ts">
/* Following, with an account signed in: followed tags kept the same as the account's own (its tag
   subscriptions, services/followSync), both ways, or imported or exported once. */
import { computed, onBeforeUnmount, ref } from 'vue'
import Icon from './Icon.vue'
import { useFollows } from '@/stores/follows'
import { useSites } from '@/stores/sites'
import { useUi } from '@/stores/ui'
import { exportFollows, importSubscriptions, type SyncReport } from '@/services/followSync'
import { NoSubscriptionsError } from '@/api/endpoints'
import { t } from '@/i18n'

const follows = useFollows()
const sites = useSites()
const ui = useUi()
const busy = ref<'' | 'import' | 'export'>('')
const unsupported = ref(false)

const synced = computed(() => follows.list.filter((f) => f.synced && !f.removedOnAccount).length)
const refused = computed(() => follows.list.filter((f) => f.localOnly))

// "2 min ago", kept current while shown.
const now = ref(Date.now())
const tick = window.setInterval(() => (now.value = Date.now()), 30_000)
onBeforeUnmount(() => clearInterval(tick))
const ago = computed(() => {
  const at = follows.sync.at
  if (!at) return ''
  const m = Math.round((now.value - at) / 60_000)
  return m < 1 ? t('shell.time.justNow') : m < 60 ? t('shell.time.minutesAgo', { n: m }) : t('shell.time.hoursAgo', { n: Math.round(m / 60) })
})

function told(r: SyncReport | null, first = false) {
  if (!r) {
    // (The store keeps the error's message: compared with the one this error has in the language in use.)
    if (follows.sync.error === new NoSubscriptionsError().message) unsupported.value = true
    return ui.toast(follows.sync.error || t('pages.syncPanel.failed'), { tone: 'bad' })
  }
  const moved = [
    r.pulled && t('pages.syncPanel.pulled', { count: r.pulled }),
    r.pushed && t('pages.syncPanel.pushed', { count: r.pushed }),
    r.dropped && t('pages.syncPanel.dropped', { count: r.dropped }),
    r.removed && t('pages.syncPanel.removed', { count: r.removed }),
    r.refused && t('pages.syncPanel.keptHere', { count: r.refused }),
  ].filter(Boolean)
  ui.toast(moved.length ? moved.join(t('shell.list.clauses')) : first ? t('pages.syncPanel.synced') : t('pages.syncPanel.inStep'), { tone: 'ok', ms: moved.length ? 7000 : 4000 })
}
async function start() {
  follows.sync.on = true
  follows.sync.error = ''
  const r = await follows.syncNow()
  if (!r) follows.stopSync()
  told(r, true)
}
async function syncNow() {
  told(await follows.syncNow(true))
}
async function once(what: 'import' | 'export') {
  busy.value = what
  try {
    if (what === 'import') {
      const n = await importSubscriptions()
      ui.toast(n ? t('pages.syncPanel.pulled', { count: n }) : t('pages.syncPanel.nothingNew'), { tone: 'ok' })
    } else {
      const { pushed, refused: no } = await exportFollows()
      ui.toast(pushed || no ? [pushed && t('pages.syncPanel.exported', { count: pushed }), no && t('pages.syncPanel.notTaken', { count: no })].filter(Boolean).join(t('shell.list.clauses')) : t('pages.syncPanel.allThere'), { tone: 'ok' })
    }
  } catch (e) {
    if (e instanceof NoSubscriptionsError) unsupported.value = true
    ui.toast((e as Error).message, { tone: 'bad' })
  } finally {
    busy.value = ''
  }
}
</script>

<template>
  <div v-if="sites.hasAccount" class="fsync">
    <span class="rv-label">{{ t('pages.syncPanel.title', { site: sites.active?.name ?? '' }) }}</span>
    <template v-if="unsupported">
      <p class="rv-hint">{{ t('pages.syncPanel.unsupported') }}</p>
    </template>
    <template v-else-if="follows.sync.on">
      <p class="rv-hint">
        <span class="rv-dot" :class="follows.sync.error ? 'rv-dot--warn' : 'rv-dot--ok'"></span>
        {{ ago ? t('pages.syncPanel.inSyncAt', { count: synced, when: follows.syncing ? t('pages.syncPanel.syncingNow') : ago }) : t('pages.syncPanel.inSync', { count: synced }) }}
        {{ t('pages.syncPanel.inSyncNote') }}
      </p>
      <p v-if="follows.sync.error" class="rv-hint warn">{{ follows.sync.error }}</p>
      <p v-if="refused.length" class="rv-hint" :title="refused.map((f) => `${f.tag}: ${f.localOnly}`).join('\n')">
        {{ t('pages.syncPanel.refused', { count: refused.length, reason: refused[0].localOnly ?? '' }) }}
      </p>
      <div class="row wrap">
        <button class="rv-btn rv-btn--sm" type="button" :disabled="follows.syncing" @click="syncNow"><Icon name="retry" />{{ follows.syncing ? t('pages.syncPanel.syncing') : t('pages.syncPanel.syncNow') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" :disabled="follows.syncing" @click="follows.stopSync()">{{ t('pages.syncPanel.stop') }}</button>
      </div>
    </template>
    <template v-else>
      <p class="rv-hint">{{ t('pages.syncPanel.offer') }}</p>
      <div class="row wrap">
        <button class="rv-btn rv-btn--sm rv-btn--primary" type="button" :disabled="follows.syncing || !!busy" @click="start"><Icon name="retry" />{{ follows.syncing ? t('pages.syncPanel.syncing') : t('pages.syncPanel.start') }}</button>
      </div>
      <div class="row wrap">
        <button class="link-btn" type="button" :disabled="!!busy" @click="once('import')">{{ busy === 'import' ? t('pages.syncPanel.importing') : t('pages.syncPanel.import') }}</button>
        <button class="link-btn" type="button" :disabled="!!busy" @click="once('export')">{{ busy === 'export' ? t('pages.syncPanel.exporting') : t('pages.syncPanel.export') }}</button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.fsync {
  display: grid;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.fsync .rv-hint {
  margin: 0;
}
.fsync .rv-dot {
  margin-right: 4px;
}
.warn {
  color: var(--warn);
}
.row {
  gap: 12px;
}
</style>
