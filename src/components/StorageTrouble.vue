<script setup lang="ts">
/* This tab keeps nothing (stores/persist): site data is blocked for this address, or the saved data
   did not open at start. A red notice floats at the bottom and stays until closed: everything seems
   to work, so without it the loss would only show at the next start. Settings › Data says it too.
   Also: encrypted values that did not open at unlock (damaged on disk), left as they are until the
   person chooses to replace them. */
import { computed, ref } from 'vue'
import Icon from './Icon.vue'
import { damagedCount, nothingKept, onDamaged, replaceDamaged, storageProblem } from '@/stores/persist'
import { t } from '@/i18n'

const shown = ref(nothingKept())
const text = computed(() => storageProblem())
const reload = () => location.reload()

const damaged = ref(damagedCount())
onDamaged(() => (damaged.value = damagedCount()))
const damagedShown = ref(damaged.value > 0)
function replace() {
  replaceDamaged()
  damagedShown.value = false
}
</script>

<template>
  <div v-if="shown" class="rv-notice rv-brackets storage-trouble" role="alert">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label rv-label--bad">{{ t('shell.storageTrouble.title') }}</div>
      <p class="rv-selectable">{{ text }}</p>
      <div class="row">
        <button class="rv-btn rv-btn--sm" type="button" @click="reload"><Icon name="retry" />{{ t('common.reload') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="shown = false">{{ t('common.close') }}</button>
      </div>
    </div>
  </div>
  <div v-else-if="damagedShown && damaged" class="rv-notice rv-brackets storage-trouble" role="alert">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label rv-label--bad">{{ t('shell.storageTrouble.damagedTitle') }}</div>
      <p class="rv-selectable">
        {{ t('shell.storageTrouble.damaged', { count: damaged }) }}
      </p>
      <div class="row">
        <button class="rv-btn rv-btn--sm" type="button" @click="replace">{{ t('shell.storageTrouble.replace') }}</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="damagedShown = false">{{ t('common.notNow') }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Over the page at the bottom, as the site's trouble notice: opaque, lifted. */
.storage-trouble {
  position: fixed;
  left: 50%;
  bottom: calc(18px + var(--selbar, 0px) + max(var(--tabbar, 0px), env(safe-area-inset-bottom)));
  z-index: 291;
  width: min(460px, calc(100vw - 24px));
  translate: -50% 0;
  background-color: color-mix(in srgb, var(--bad) 9%, var(--bg));
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.7);
}
</style>
