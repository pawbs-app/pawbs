<script setup lang="ts">
/* Layout and size controls shown at the right of a grid page's header. */
import Segmented from './Segmented.vue'
import { computed } from 'vue'
import { useSettings, type Layout } from '@/stores/settings'
import { phone } from '@/composables/phone'
import { useLayout } from '@/composables/layout'
import { t } from '@/i18n'
const settings = useSettings()
const layout = useLayout()
// A phone held upright sets its own size, over a range that suits its width (PostGrid).
const size = computed({
  get: () => (phone.value ? settings.s.thumbSizePhone : settings.s.thumbSize),
  set: (v: number) => (phone.value ? (settings.s.thumbSizePhone = v) : (settings.s.thumbSize = v)),
})
const layouts = computed<{ value: Layout; label: string; icon: string; title: string }[]>(() => [
  { value: 'justified', label: t('grid.layout.rows'), icon: 'rows', title: t('grid.layout.rowsTitle') },
  { value: 'masonry', label: t('grid.layout.columns'), icon: 'columns', title: t('grid.layout.columnsTitle') },
  { value: 'grid', label: t('grid.layout.grid'), icon: 'grid', title: t('grid.layout.gridTitle') },
  { value: 'feed', label: t('grid.layout.feed'), icon: 'feed', title: t('grid.layout.feedTitle') },
])
</script>

<template>
  <div class="gtools">
    <Segmented v-model="layout" :options="layouts" :label="t('grid.layout.label')" />
    <label v-if="layout !== 'feed'" class="size" :title="t('grid.size')">
      <input v-model.number="size" class="rv-slider" type="range" :min="phone ? 90 : 120" :max="phone ? 360 : 420" step="10" :aria-label="t('grid.size')" />
      <span class="tabular">{{ size }}</span>
    </label>
  </div>
</template>

<style scoped>
.gtools {
  display: flex;
  align-items: center;
  gap: 10px;
}
.size {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.6875rem;
  color: var(--text-2);
}
.size .rv-slider {
  width: 90px;
}
.size span {
  width: 26px;
}
@media (max-width: 640px) {
  .size .rv-slider {
    width: 72px;
  }
  .size span {
    display: none;
  }
}
</style>
