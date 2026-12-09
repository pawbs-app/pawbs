<script setup lang="ts">
/* On Home, at most once a month: pawbs' data is in this browser alone, which may clear it. Shown after
   a week of use, to someone with something to lose (an account, or a few favourites, follows or
   collections), while the browser has not promised to keep it (services/keepData) and no backup was
   saved for a month. Back up now saves the file at once, or, when it would hold an API key or data
   kept encrypted, opens Settings › Data to give it a password. */
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Icon from './Icon.vue'
import { useBackup } from '@/stores/backup'
import { useSites } from '@/stores/sites'
import { useFavorites } from '@/stores/favorites'
import { useFollows } from '@/stores/follows'
import { useCollections } from '@/stores/collections'
import { useUi } from '@/stores/ui'
import { asksPerson, keepData, kept } from '@/services/keepData'
import { t } from '@/i18n'

const backup = useBackup()
const sites = useSites()
const favorites = useFavorites()
const follows = useFollows()
const collections = useCollections()
const ui = useUi()
const router = useRouter()

const worth = computed(() => sites.hasAccount || favorites.count + follows.list.length + collections.count >= 10)
const shown = computed(() => kept.value !== true && worth.value && backup.due())

function backUp() {
  if (backup.needsPassword) {
    void router.push({ path: '/settings/data', query: { backup: '1' } })
    return
  }
  backup.savePlain()
  ui.toast(t('pages.backup.saved'), { tone: 'ok' })
}
async function keep() {
  const ok = await keepData()
  ui.toast(ok ? t('pages.backup.kept') : t('pages.backup.notKept'), ok ? { tone: 'ok' } : {})
}
</script>

<template>
  <div v-if="shown" class="rv-notice rv-brackets backup-reminder" role="status">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label">{{ t('pages.backup.title') }}</div>
      <p>
        {{ t('pages.backup.text') }}
      </p>
      <div class="row">
        <button class="rv-btn rv-btn--sm rv-btn--primary" type="button" @click="backUp"><Icon name="download" />{{ t('pages.backup.backUp') }}</button>
        <button v-if="kept === false && asksPerson()" class="rv-btn rv-btn--sm" type="button" @click="keep">{{ t('pages.backup.askKeep') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="backup.snoozed = Date.now()">{{ t('common.notNow') }}</button>
      </div>
    </div>
  </div>
</template>
