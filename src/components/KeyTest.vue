<script setup lang="ts">
/* Settings › About › Key test (development builds only): what the device sends for the last key
   pressed and released. Some keyboards (on Android tablets notably) send Escape and others under
   unusual names; this shows it. Listened to in the capture phase, so a key the app acts on still
   shows. Two cells of the About list (a dt and its dd). */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { t } from '@/i18n/settings'

const pressed = ref('')
const released = ref('')
function describe(e: KeyboardEvent) {
  const mods = (['ctrlKey', 'altKey', 'metaKey', 'shiftKey'] as const).filter((m) => e[m]).map((m) => m.replace('Key', ''))
  return `${e.key ? JSON.stringify(e.key) : t('settings.keyTest.noName')} · code ${e.code || t('settings.keyTest.none')} · ${e.keyCode}${mods.length ? ' · ' + mods.join('+') : ''}`
}
function onKey(e: KeyboardEvent) {
  if (e.type === 'keydown') pressed.value = describe(e)
  else released.value = describe(e)
}
onMounted(() => {
  window.addEventListener('keydown', onKey, true)
  window.addEventListener('keyup', onKey, true)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey, true)
  window.removeEventListener('keyup', onKey, true)
})
</script>

<template>
  <dt>{{ t('settings.keyTest.title') }}</dt>
  <dd class="rv-selectable tabular">
    <template v-if="pressed || released">
      <span class="line">{{ pressed ? t('settings.keyTest.pressed', { key: pressed }) : t('settings.keyTest.pressedNothing') }}</span>
      <span class="line">{{ released ? t('settings.keyTest.released', { key: released }) : t('settings.keyTest.releasedNothing') }}</span>
    </template>
    <span v-else class="faint">{{ t('settings.keyTest.hint') }}</span>
  </dd>
</template>

<style scoped>
.line {
  display: block;
  overflow-wrap: anywhere;
}
</style>
