<script setup lang="ts">
/* Settings › Privacy › Disguise (services/disguise): pawbs as a calculator, notes or a timer. Pick one,
   its name and colour, and the code that opens pawbs from it; its page then opens, ready to install as
   an app of its own (it offers to). Opened from the install menus too (?disguise=1). */
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Dialog from './Dialog.vue'
import Icon from './Icon.vue'
import { composing } from '@/services/keyboard'
import { COLORS, DEFAULT_COLOR, KIND_INFO, KINDS, disguise, disguiseUrl, hasSecret, normalizeSecret, setSecret, type DisguiseKind } from '@/services/disguise'
import { t } from '@/i18n/settings'

const route = useRoute()
const router = useRouter()
const open = ref(false)
const kind = ref<DisguiseKind>('calculator')
const name = ref('')
const color = ref(DEFAULT_COLOR.calculator)
const code = ref('')
const again = ref('')
const error = ref('')
const busy = ref(false)
const codeSet = ref(hasSecret())

watch(kind, (k) => {
  color.value = DEFAULT_COLOR[k]
  code.value = again.value = error.value = ''
})
watch(
  () => route.query.disguise,
  (v) => {
    if (v !== '1') return
    open.value = true
    const q = { ...route.query }
    delete q.disguise
    void router.replace({ query: q })
  },
  { immediate: true },
)

/* The code's fields: text fields drawn as dots (.secret), not password fields, which browsers offer to
   save in their password manager (a trace of the code, under this site's name); password manager
   extensions are told to leave them too. */
const noKeeping = { autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', 'data-1p-ignore': '', 'data-lpignore': 'true', 'data-bwignore': '', 'data-form-type': 'other' } as const

const info = computed(() => KIND_INFO[kind.value])
// How each kind's code opens pawbs (kept out of services/disguise, which the decoy's page loads).
const how = computed(() => ({ calculator: t('lock.kind.calculatorHow'), notes: t('lock.kind.notesHow'), timer: t('lock.kind.timerHow') })[kind.value])
const digits = computed(() => info.value.secret === 'digits')
const iconOf = (k: DisguiseKind) => `/as/icons/${k}-${k === kind.value ? color.value : DEFAULT_COLOR[k]}-192.png`

function problem(): string {
  const c = normalizeSecret(code.value, info.value.secret)
  if (kind.value === 'timer') {
    if (c.length !== 4) return t('privacy.disguise.timerCode')
    if (Number(c.slice(2)) > 59) return t('privacy.disguise.seconds')
  } else if (digits.value) {
    if (c.length < 4 || c.length > 8) return t('privacy.disguise.codeLength')
  } else if (c.length < 3 || /\s/.test(c)) return t('privacy.disguise.wordLength')
  if (normalizeSecret(again.value, info.value.secret) !== c) return t('privacy.disguise.mismatch')
  return ''
}
function onSecretKey(e: KeyboardEvent) {
  if (!composing(e)) void go()
}
async function go() {
  error.value = problem()
  if (error.value) return
  busy.value = true
  try {
    await setSecret(normalizeSecret(code.value, info.value.secret))
    // (Its page then offers to install it, once: src/disguise.ts.)
    sessionStorage.setItem('ngg:disguise-install', '1')
  } catch {
    busy.value = false
    error.value = t('privacy.disguise.notKept')
    return
  }
  location.assign(disguiseUrl(kind.value, name.value, color.value))
}
</script>

<template>
  <section class="block">
    <h2 class="rv-heading rv-label">{{ t('privacy.disguise.heading') }}</h2>
    <template v-if="disguise">
      <p class="rv-hint">{{ t('privacy.disguise.current', { name: disguise.name }) }}</p>
    </template>
    <template v-else>
      <p class="rv-hint">{{ t('privacy.disguise.intro') }}</p>
      <div class="row sp wrap">
        <button class="rv-btn rv-btn--sm" type="button" @click="open = true"><Icon name="install" />{{ t('privacy.disguise.setUp') }}</button>
        <span v-if="codeSet" class="rv-hint">{{ t('privacy.disguise.codeSet') }}</span>
      </div>
    </template>
  </section>

  <Dialog v-if="open" :title="t('privacy.disguise.title')" :dismissable="!busy" @close="open = false">
    <div class="kinds" role="radiogroup" :aria-label="t('privacy.disguise.kinds')">
      <!-- (Focus starts here, not in a field: a phone's keyboard would cover the dialog at once.) -->
      <button v-for="k in KINDS" :key="k" type="button" class="kind" :class="{ 'is-on': kind === k }" role="radio" :aria-checked="kind === k" :autofocus="kind === k" @click="kind = k">
        <img :src="iconOf(k)" alt="" width="48" height="48" />
        <span>{{ KIND_INFO[k].name }}</span>
      </button>
    </div>
    <div class="grid2 sp">
      <label class="rv-field">
        <span class="rv-label">{{ t('common.name') }}</span>
        <input v-model="name" class="rv-input" type="text" maxlength="30" :placeholder="info.name" autocomplete="off" spellcheck="false" />
      </label>
      <div class="rv-field">
        <span class="rv-label">{{ t('privacy.disguise.colour') }}</span>
        <div class="swatches" role="radiogroup" :aria-label="t('privacy.disguise.colour')">
          <button v-for="c in COLORS" :key="c" type="button" class="sw" :class="{ 'is-on': color === c }" :style="{ background: `#${c}` }" role="radio" :aria-checked="color === c" :aria-label="`#${c}`" @click="color = c"></button>
        </div>
      </div>
      <label class="rv-field">
        <span class="rv-label">{{ digits ? t('privacy.disguise.code') : t('privacy.disguise.word') }}</span>
        <input v-model="code" class="rv-input secret" type="text" :inputmode="digits ? 'numeric' : 'text'" :maxlength="kind === 'timer' ? 4 : 30" v-bind="noKeeping" />
      </label>
      <label class="rv-field">
        <span class="rv-label">{{ t('privacy.disguise.again') }}</span>
        <input v-model="again" class="rv-input secret" type="text" :inputmode="digits ? 'numeric' : 'text'" :maxlength="kind === 'timer' ? 4 : 30" v-bind="noKeeping" @keydown.enter="onSecretKey" />
      </label>
    </div>
    <p class="rv-hint sp">{{ t('privacy.disguise.toOpen', { how }) }} {{ kind === 'timer' ? t('privacy.disguise.timerDigits') : digits ? t('privacy.disguise.digits') : t('privacy.disguise.oneWord') }} {{ t('privacy.disguise.otherwise') }}</p>
    <p class="rv-hint">{{ t('privacy.disguise.next') }}</p>
    <p v-if="error" class="rv-hint bad" role="alert">{{ error }}</p>
    <template #footer>
      <span class="rv-spacer"></span>
      <button class="rv-btn" type="button" :disabled="busy" @click="open = false">{{ t('common.cancel') }}</button>
      <button class="rv-btn rv-btn--primary" type="button" :disabled="busy" @click="go"><Icon name="install" />{{ t('privacy.disguise.open', { name: name.trim() || info.name }) }}</button>
    </template>
  </Dialog>
</template>

<style scoped>
.kinds {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.kind {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 6px;
  border: 1px solid var(--line-2);
  background: transparent;
  color: var(--text-2);
  font: inherit;
  cursor: pointer;
}
.kind.is-on {
  border-color: var(--text);
  color: var(--text);
}
.kind img {
  border-radius: 12px;
}
.grid2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 480px) {
  .grid2 {
    grid-template-columns: minmax(0, 1fr);
  }
}
.swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 36px;
  align-items: center;
}
.sw {
  width: 28px;
  height: 28px;
  border: 2px solid transparent;
  border-radius: 50%;
  cursor: pointer;
  box-shadow: inset 0 0 0 2px var(--bg);
}
.sw.is-on {
  border-color: var(--text);
}
.bad {
  color: var(--bad);
}
.secret {
  -webkit-text-security: disc;
}
</style>
