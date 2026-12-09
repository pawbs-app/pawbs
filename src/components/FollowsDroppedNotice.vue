<script setup lang="ts">
/* Synced tags no longer on the account (removed on the site, or a list that came back short):
   syncing neither unfollowed them here nor added them back (services/followSync). The person
   chooses: back on the account, or unfollowed here too. Gone once none are left. */
import { computed, ref } from 'vue'
import Icon from './Icon.vue'
import { useFollows } from '@/stores/follows'
import { useSites } from '@/stores/sites'
import { useUi } from '@/stores/ui'
import { restoreToAccount, unfollowDropped } from '@/services/followSync'
import { t } from '@/i18n'

const follows = useFollows()
const sites = useSites()
const ui = useUi()
const dropped = computed(() => follows.list.filter((f) => f.removedOnAccount))
const busy = ref(false)
const open = ref(false)
const confirming = ref(false)

async function addBack() {
  busy.value = true
  try {
    const k = await restoreToAccount()
    ui.toast(t('pages.dropped.addedBack', { count: k }), { tone: 'ok' })
  } catch (e) {
    ui.toast((e as Error).message, { tone: 'bad' })
  } finally {
    busy.value = false
  }
}
function unfollowHere() {
  const k = unfollowDropped()
  confirming.value = false
  ui.toast(t('pages.dropped.unfollowed', { count: k }), { tone: 'ok' })
}
</script>

<template>
  <div v-if="follows.sync.on && dropped.length" class="rv-notice rv-brackets" role="status">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label">{{ t('pages.dropped.title') }}</div>
      <p class="rv-selectable">
        {{ t('pages.dropped.text', { count: dropped.length, site: sites.active?.name ?? '' }) }}
      </p>
      <p v-if="open" class="tags rv-selectable">
        <code v-for="f in dropped" :key="f.tag">{{ f.tag }}</code>
      </p>
      <div v-if="!confirming" class="row wrap">
        <button class="rv-btn rv-btn--sm" type="button" :disabled="busy" @click="addBack"><Icon name="plus" />{{ busy ? t('pages.dropped.adding') : t('pages.dropped.addBack') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" :disabled="busy" @click="confirming = true">{{ t('pages.dropped.unfollowAsk') }}</button>
        <button class="link-btn" type="button" @click="open = !open">{{ open ? t('pages.dropped.hide') : t('pages.dropped.which') }}</button>
      </div>
      <div v-else class="row wrap">
        <span>{{ t('pages.dropped.confirm', { count: dropped.length }) }}</span>
        <button class="rv-btn rv-btn--sm rv-btn--danger-primary" type="button" @click="unfollowHere">{{ t('pages.dropped.unfollow') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="confirming = false">{{ t('common.cancel') }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
}
.row {
  align-items: center;
}
</style>
