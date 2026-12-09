<script setup lang="ts">
/* The tab bar's More (phone): the places that have no tab (pools, sets, history), the sites to switch
   between (the one in use marked; green square: signed in), and Settings. */
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import Sheet from './Sheet.vue'
import Icon from './Icon.vue'
import { useUi } from '@/stores/ui'
import { useInstall } from '@/composables/install'
import { useInstallPrompt } from '@/composables/installPrompt'
import { disguise as disguised } from '@/services/disguise'
import SiteRows from './SiteRows.vue'
import { lockNow, vaultOn } from '@/services/lock'
import { useBlacklist } from '@/stores/blacklist'
import { t } from '@/i18n'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const router = useRouter()
const ui = useUi()
const blacklist = useBlacklist()
const { canInstall, install } = useInstall()
const disguise = disguised
const installPrompt = useInstallPrompt()

const places = computed(() => [
  { to: '/pools', label: t('shell.nav.pools'), icon: 'pool', sub: t('shell.more.poolsSub') },
  { to: '/sets', label: t('shell.nav.sets'), icon: 'sets', sub: t('shell.more.setsSub') },
  { to: '/history', label: t('shell.nav.history'), icon: 'clock', sub: t('shell.more.historySub') },
])
function go(to: string) {
  emit('close')
  void router.push(to)
}
function doInstall() {
  emit('close')
  void install()
}
</script>

<template>
  <Sheet :open="open" :title="t('shell.nav.more')" @close="emit('close')">
    <button v-for="p in places" :key="p.to" class="sheet-row" type="button" @click="go(p.to)">
      <Icon :name="p.icon" :size="18" />
      <span class="grow"><span>{{ p.label }}</span><span class="sub">{{ p.sub }}</span></span>
      <Icon name="chevron-right" :size="14" />
    </button>
    <div class="sheet-sep"></div>
    <div class="sheet-label rv-label">{{ t('shell.sites.site') }}</div>
    <SiteRows @done="emit('close')" />
    <div class="sheet-sep"></div>
    <button v-if="canInstall" class="sheet-row" type="button" @click="doInstall">
      <Icon name="install" :size="18" />
      <span class="grow"><span>{{ t('shell.more.install') }}</span><span class="sub">{{ t('shell.more.installSub') }}</span></span>
    </button>
    <button v-if="!disguise" class="sheet-row" type="button" @click="go('/settings/privacy?disguise=1')">
      <Icon name="lock" :size="18" />
      <span class="grow"><span>{{ t('shell.more.disguise') }}</span><span class="sub">{{ t('shell.more.disguiseSub') }}</span></span>
    </button>
    <button v-if="vaultOn" class="sheet-row" type="button" @click="lockNow">
      <Icon name="lock" :size="18" />
      <span class="grow"><span>{{ t('shell.lock.now') }}</span></span>
    </button>
    <button class="sheet-row" type="button" @click="go('/settings')">
      <Icon name="settings" :size="18" />
      <span class="grow"
        ><span>{{ t('common.settings') }}</span><span v-if="ui.held" class="sub warn">{{ t('shell.more.held') }}</span
        ><span v-else-if="blacklist.conflict" class="sub warn">{{ t('shell.more.blacklistConflict') }}</span></span
      >
      <span v-if="ui.held || blacklist.conflict" class="rv-dot rv-dot--warn"></span>
      <span v-else-if="installPrompt.suggest.value" class="rv-dot rv-dot--ok"></span>
      <Icon name="chevron-right" :size="14" />
    </button>
  </Sheet>
</template>

<style scoped>
.sub.warn {
  color: var(--warn);
}
.rv-dot {
  flex: none;
  margin: 0 5px;
}
</style>
