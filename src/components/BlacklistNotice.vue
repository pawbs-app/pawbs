<script setup lang="ts">
/* The account signed in has a blacklist of its own that differs from pawbs's (services/blacklistSync):
   said at the top of Settings until a choice is made, with what differs. Gone once the two match. */
import { computed, ref, watch } from 'vue'
import Icon from './Icon.vue'
import { useBlacklist } from '@/stores/blacklist'
import { diffBlacklists, resolveConflict, sameBlacklist } from '@/services/blacklistSync'
import { t } from '@/i18n/settings'

const blacklist = useBlacklist()
const open = ref(false)
const diff = computed(() => (blacklist.conflict ? diffBlacklists(blacklist.text, blacklist.conflict.account) : null))
// The two made equal meanwhile (an edit, a pull): nothing left to choose.
watch(diff, (d) => d && sameBlacklist(d) && (blacklist.conflict = null), { immediate: true })
const apart = computed(() =>
  diff.value
    ? [
        diff.value.onlyThere.length && t('settings.blacklistDiff.onlyAccount', { count: diff.value.onlyThere.length }),
        diff.value.onlyHere.length && t('settings.blacklistDiff.onlyPawbs', { count: diff.value.onlyHere.length }),
      ]
        .filter(Boolean)
        .join(t('shell.list.clauses'))
    : '',
)
</script>

<template>
  <div v-if="blacklist.conflict && diff && !sameBlacklist(diff)" class="rv-notice rv-brackets" role="status">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label">{{ t('settings.blacklistNotice.title') }}</div>
      <p class="rv-selectable">
        {{ t('settings.blacklistNotice.text', { site: blacklist.conflict.siteName, user: blacklist.conflict.user, differences: apart }) }}
      </p>
      <div v-if="open" class="diff rv-selectable">
        <div v-if="diff.onlyThere.length">
          <span class="rv-label">{{ t('settings.blacklistNotice.onlyAccount') }}</span>
          <code v-for="l in diff.onlyThere" :key="'a' + l">{{ l }}</code>
        </div>
        <div v-if="diff.onlyHere.length">
          <span class="rv-label">{{ t('settings.blacklistNotice.onlyPawbs') }}</span>
          <code v-for="l in diff.onlyHere" :key="'p' + l">{{ l }}</code>
        </div>
      </div>
      <div class="row wrap">
        <button class="rv-btn rv-btn--sm" type="button" :title="diff.onlyHere.length ? t('settings.blacklistNotice.useAccountTitle', { count: diff.onlyHere.length }) : ''" @click="resolveConflict('account')">{{ t('settings.blacklistNotice.useAccount') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="resolveConflict('pawbs')">{{ t('settings.blacklistNotice.keep') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" :title="t('settings.blacklistNotice.mergeTitle')" @click="resolveConflict('merge')">{{ t('settings.blacklistNotice.merge') }}</button>
        <button class="link-btn" type="button" @click="open = !open">{{ open ? t('settings.blacklistNotice.hide') : t('settings.blacklistNotice.see') }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.diff {
  display: grid;
  gap: 8px;
  margin: 8px 0;
}
.diff > div {
  display: grid;
  gap: 2px;
}
.diff code {
  display: block;
  overflow-wrap: anywhere;
}
.row {
  align-items: center;
}
</style>
