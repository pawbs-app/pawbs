<script setup lang="ts">
import { computed } from 'vue'
import Dialog from './Dialog.vue'
import { useSettings } from '@/stores/settings'
import { DOWNLOADS } from '@/features'
import { vaultOn } from '@/services/lock'
import { t } from '@/i18n'
const emit = defineEmits<{ close: [] }>()
const settings = useSettings()
const groups = computed(() => [
  {
    name: t('shell.shortcuts.anywhere'),
    keys: [
      ['/', t('shell.shortcuts.search')],
      ['Q', t('shell.shortcuts.assistant')],
      ['?', t('shell.shortcuts.thisList')],
      ...(vaultOn.value ? [['H', t('shell.lock.now')]] : []),
      [t('shell.keyName.esc'), t('shell.shortcuts.close')],
      [t('shell.keyName.rightClick'), t('shell.shortcuts.menu')],
    ],
  },
  {
    name: t('shell.shortcuts.grid'),
    keys: [
      ['← → ↑ ↓', t('shell.shortcuts.move')],
      [t('shell.keyName.enter'), t('shell.shortcuts.open')],
      [t('shell.keyName.ctrlClick'), t('shell.shortcuts.select')],
      [t('shell.keyName.shiftClick'), t('shell.shortcuts.selectRange')],
      [t('shell.keyName.space'), t('shell.shortcuts.selectFocused')],
      [t('shell.keyName.ctrlA'), t('shell.shortcuts.selectAll')],
      [t('shell.keyName.esc'), t('shell.shortcuts.clearSelection')],
      [t('shell.keyName.middleClick'), t('shell.shortcuts.newTab')],
    ],
  },
  {
    name: t('shell.shortcuts.gallery'),
    keys: [
      ['← →', t('shell.shortcuts.step')],
      [t('shell.keyName.homeEnd'), t('shell.shortcuts.firstLast')],
      [t('shell.keyName.numpad0'), t('shell.shortcuts.seekBack', { seconds: settings.s.seekStep })],
      [t('shell.keyName.numpadDot'), t('shell.shortcuts.seekForward', { seconds: settings.s.seekStep })],
      [', .', t('shell.shortcuts.frame')],
      [t('shell.keyName.space'), t('shell.shortcuts.play')],
      ['P', t('shell.shortcuts.slideshow')],
      ['M  L', t('shell.shortcuts.muteLoop')],
      ['A', t('shell.shortcuts.abLoop')],
      ['S', t('shell.shortcuts.favourite')],
      ['V', t('shell.shortcuts.vote')],
      ['K', t('shell.shortcuts.addLast')],
      [t('shell.keyName.shiftK'), t('shell.shortcuts.addTo')],
      ['X', t('shell.shortcuts.notInterested')],
      ...(DOWNLOADS ? [['D', t('shell.shortcuts.download')]] : []),
      ['O  C', t('shell.shortcuts.original')],
      ['Z', t('shell.shortcuts.zoom')],
      ['+  −', t('shell.shortcuts.zoomInOut')],
      [t('shell.keyName.doubleClick'), t('shell.shortcuts.actualSize')],
      [t('shell.keyName.wheel'), t('shell.shortcuts.wheel')],
      ['I', t('shell.shortcuts.details')],
      ['N', t('shell.shortcuts.notes')],
      ['F', t('shell.shortcuts.fullScreen')],
      [t('shell.keyName.esc'), t('shell.shortcuts.backToGrid')],
    ],
  },
])
</script>

<template>
  <Dialog :title="t('shell.shortcuts.title')" wide @close="emit('close')">
    <div class="cols">
      <section v-for="g in groups" :key="g.name">
        <h3 class="rv-heading rv-label">{{ g.name }}</h3>
        <dl class="rv-dl">
          <template v-for="[k, v] in g.keys" :key="k">
            <dt><kbd>{{ k }}</kbd></dt>
            <dd>{{ v }}</dd>
          </template>
        </dl>
      </section>
    </div>
    <p class="rv-hint">{{ t('shell.shortcuts.touch') }}</p>
  </Dialog>
</template>

<style scoped>
.cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
}
.cols section:last-child {
  grid-row: span 2;
}
.cols .rv-heading {
  margin-bottom: 8px;
}
.rv-dl {
  grid-template-columns: max(110px, 9.2em) 1fr;
}
kbd {
  font: inherit;
  color: var(--text);
  white-space: nowrap;
}
@media (max-width: 640px) {
  .cols {
    grid-template-columns: 1fr;
  }
}
</style>
