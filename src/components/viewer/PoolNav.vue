<script setup lang="ts">
/* The gallery, on a post that belongs to a pool (a comic) and opened from another list: which page of
   the pool it is, and the pages before and after it, each opened in the pool's own gallery (its pages
   in order; Back comes back here). The gallery's own previous and next, keys and swipes keep stepping
   through the list it was opened from: this only adds two buttons. */
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import Icon from '../Icon.vue'
import type { Pool, Post } from '@/api/types'
import { getPool, searchPosts } from '@/api/endpoints'
import { Priority } from '@/api/client'
import { prettyTag } from '@/query/syntax'
import { useSettings } from '@/stores/settings'
import { t } from '@/i18n'

const props = defineProps<{ post: Post; /** The pool whose gallery this already is: left out. */ inPool?: number | null }>()
const emit = defineEmits<{
  /** post: the page opened, when already fetched (the gallery shows it at once). */
  navigate: [path: string, post?: Post]
  /** The pool's pages before and after this one, once fetched (the gallery loads the next one ahead). */
  pages: [pages: { prev: Post | null; next: Post | null }]
}>()
const settings = useSettings()

const pool = ref<Pool | null>(null)
const poolId = computed(() => props.post.pools.find((id) => id !== props.inPool) ?? null)
// (Asked for once the post has been shown for a moment, and cancelled when it changes: stepping fast
// through a list asked for every pool passed.)
let ctrl: AbortController | null = null
let timer = 0
watch(
  poolId,
  (id) => {
    if (pool.value?.id === id) return
    pool.value = null
    ctrl?.abort()
    clearTimeout(timer)
    if (id == null) return
    const my = (ctrl = new AbortController())
    timer = window.setTimeout(async () => {
      try {
        const p = await getPool(id, my.signal)
        if (poolId.value === id) pool.value = p
      } catch {
        /* no chip */
      }
    }, 400)
  },
  { immediate: true },
)
const at = computed(() => (pool.value ? pool.value.postIds.indexOf(props.post.id) : -1))
const prev = computed(() => (pool.value && at.value > 0 ? pool.value.postIds[at.value - 1] : null))
const next = computed(() => (pool.value && at.value >= 0 && at.value < pool.value.postIds.length - 1 ? pool.value.postIds[at.value + 1] : null))

/* The pages before and after, in one small request once the pool is known (not with preloading off):
   the buttons then open them at once, where "Post #… // loading" showed while the page was fetched. */
const pages = shallowRef<Post[]>([])
let pagesCtrl: AbortController | null = null
watch(
  [prev, next],
  ([a, b]) => {
    pagesCtrl?.abort()
    pagesCtrl = null
    pages.value = []
    emit('pages', { prev: null, next: null })
    const ids = [a, b].filter((id): id is number => id != null)
    if (!ids.length || settings.s.preloadMode === 'off') return
    const my = (pagesCtrl = new AbortController())
    searchPosts(`id:${ids.join(',')} status:any`, { limit: ids.length, signal: my.signal, priority: Priority.Background })
      .then((found) => {
        if (my.signal.aborted) return
        pages.value = found
        emit('pages', { prev: found.find((p) => p.id === a) ?? null, next: found.find((p) => p.id === b) ?? null })
      })
      .catch(() => {
        /* the buttons fetch the page themselves */
      })
  },
)
onBeforeUnmount(() => {
  ctrl?.abort()
  pagesCtrl?.abort()
  clearTimeout(timer)
})
const open = (id: number | null) =>
  id != null &&
  pool.value &&
  emit(
    'navigate',
    `/pools/${pool.value.id}?post=${id}`,
    pages.value.find((p) => p.id === id),
  )
</script>

<template>
  <span v-if="pool && at >= 0" class="pool-nav">
    <button class="pn-step" type="button" :disabled="prev == null" :aria-label="t('viewer.poolNav.page', { page: at })" @click.stop="open(prev)"><Icon name="chevron-left" :size="12" /></button>
    <button class="pn-name" type="button" :title="t('viewer.poolNav.open', { name: prettyTag(pool.name) })" @click.stop="emit('navigate', `/pools/${pool.id}`)">
      <Icon name="pool" :size="10" /><span class="name">{{ prettyTag(pool.name) }}</span><span class="tabular">{{ at + 1 }}/{{ pool.postIds.length }}</span>
    </button>
    <button class="pn-step" type="button" :disabled="next == null" :aria-label="t('viewer.poolNav.page', { page: at + 2 })" @click.stop="open(next)"><Icon name="chevron-right" :size="12" /></button>
  </span>
</template>

<style scoped>
.pool-nav {
  pointer-events: auto;
  display: inline-flex;
  align-items: stretch;
  border: 1px solid var(--hud-bracket);
  background: var(--scrim-62);
  max-width: 100%;
}
.pool-nav button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 0;
  background: none;
  color: var(--hud-text);
  font: inherit;
  cursor: pointer;
  padding: 3px 6px;
}
.pool-nav button:hover:not(:disabled) {
  background: var(--hover);
}
.pool-nav button:disabled {
  opacity: 0.35;
  cursor: default;
}
.pn-name {
  min-width: 0;
  border-left: 1px solid var(--hud-bracket) !important;
  border-right: 1px solid var(--hud-bracket) !important;
}
.pn-name .name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 22ch;
}
</style>
