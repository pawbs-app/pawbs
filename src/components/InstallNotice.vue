<script setup lang="ts">
/* "Install pawbs": the green notice (composables/installPrompt), atop Settings while installing is
   possible and not declined, and floating over the page (`floating`) when the app invites to it after
   a while of use. Install opens the browser's own dialog, or on iPhone / iPad shows the steps. */
import Icon from './Icon.vue'
import { useInstallPrompt } from '@/composables/installPrompt'
import { t, tr, T } from '@/i18n'

defineProps<{ floating?: boolean }>()
const prompt = useInstallPrompt()
</script>

<template>
  <div class="rv-notice rv-notice--ok rv-brackets install-notice" :class="{ floating }" :role="floating ? 'dialog' : 'status'" :aria-label="t('shell.install.title')">
    <Icon name="install" />
    <div class="rv-notice-body">
      <div class="rv-label">{{ t('shell.install.title') }}</div>
      <template v-if="prompt.iosSteps.value">
        <p>
          <T :m="tr('shell.install.iosSteps')">
            <template #share><b>{{ t('shell.install.iosShare') }}</b></template>
            <template #add><b>{{ t('shell.install.iosAdd') }}</b></template>
          </T>
        </p>
        <div class="row">
          <button class="rv-btn rv-btn--sm" type="button" @click="(prompt.iosSteps.value = false), prompt.notNow()">{{ t('common.done') }}</button>
          <RouterLink class="rv-btn rv-btn--sm" to="/settings/privacy?disguise=1" @click="prompt.iosSteps.value = false">{{ t('shell.install.inDisguise') }}</RouterLink>
        </div>
      </template>
      <template v-else>
        <p>{{ t('shell.install.pitch') }}</p>
        <div class="row">
          <button class="rv-btn rv-btn--sm rv-btn--primary" type="button" @click="prompt.install()"><Icon name="install" />{{ t('shell.install.install') }}</button>
          <RouterLink class="rv-btn rv-btn--sm" to="/settings/privacy?disguise=1">{{ t('shell.install.inDisguise') }}</RouterLink>
          <button class="rv-btn rv-btn--sm" type="button" @click="prompt.notNow()">{{ t('common.notNow') }}</button>
          <button class="rv-btn rv-btn--sm" type="button" @click="prompt.never()">{{ t('shell.install.never') }}</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.install-notice b {
  color: var(--text);
  font-weight: 600;
}
/* Floating: over the page at the bottom, above the selection bar while it shows; opaque, lifted. */
.floating {
  position: fixed;
  left: 50%;
  bottom: calc(18px + var(--selbar, 0px) + max(var(--tabbar, 0px), env(safe-area-inset-bottom)));
  z-index: 290;
  width: min(460px, calc(100vw - 24px));
  translate: -50% 0;
  background-color: color-mix(in srgb, var(--ok) 9%, var(--bg));
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.7);
}
</style>
