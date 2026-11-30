<script setup lang="ts">
/* This tab keeps nothing (stores/persist): site data is blocked for this address, or the saved data
   did not open at start. A red notice floats at the bottom and stays until closed: everything seems
   to work, so without it the loss would only show at the next start. Settings › Data says it too. */
import { ref } from 'vue'
import Icon from './Icon.vue'
import { nothingKept, storageProblem } from '@/stores/persist'

const shown = ref(nothingKept())
const text = storageProblem()
const reload = () => location.reload()
</script>

<template>
  <div v-if="shown" class="rv-notice rv-brackets storage-trouble" role="alert">
    <Icon name="warning" />
    <div class="rv-notice-body">
      <div class="rv-label rv-label--bad">Nothing is being saved</div>
      <p class="rv-selectable">{{ text }}</p>
      <div class="row">
        <button class="rv-btn rv-btn--sm" type="button" @click="reload"><Icon name="retry" />Reload</button>
        <button class="rv-btn rv-btn--sm" type="button" @click="shown = false">Close</button>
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
