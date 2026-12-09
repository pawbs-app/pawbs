<script setup lang="ts">
/* This app's own server is held back by the CDN's bot check (services/held): what it costs, and the
   check to pass. The check opens in its own tab and closes itself once passed; this then clears on
   its own. Nothing while nothing is held. */
import { ref } from 'vue'
import Icon from './Icon.vue'
import { useUi } from '@/stores/ui'
import { checkOwnServer, openCheck } from '@/services/held'
import { t } from '@/i18n/settings'

const ui = useUi()
const asking = ref(false)
async function retry() {
  asking.value = true
  try {
    await checkOwnServer()
  } finally {
    asking.value = false
  }
}
</script>

<template>
  <div v-if="ui.held" class="rv-notice rv-brackets" role="status">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label">{{ t('settings.held.title') }}</div>
      <p class="rv-selectable">
        {{ t('settings.held.text') }}
      </p>
      <div class="row">
        <button class="rv-btn rv-btn--sm" type="button" :title="t('settings.held.passTitle')" @click="openCheck"><Icon name="external" />{{ t('settings.held.pass') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" :disabled="asking" @click="retry"><Icon name="retry" />{{ asking ? t('settings.held.asking') : t('settings.held.retry') }}</button>
      </div>
    </div>
  </div>
</template>
