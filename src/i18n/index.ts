/* The interface's words, by language.

   English is the source: its catalogs (en/*.ts) hold every message under a key, and another
   language's folder (fr/, zh-Hans/…) holds the same keys in that language. A message missing there
   falls back to English. Messages are looked up when shown, never kept in a module-level constant:
   a table of labels reads them through getters (`get label() { return t('…') }`).

   A message may hold placeholders, `{name}`, filled from the call's parameters, and may vary with a
   number (`{ one: '{count} post', other: '{count} posts' }`, picked by the language's plural rules
   from the `count` parameter; `'=0'` matches that number exactly). Messages with links or other
   markup inside a sentence are shown with <T> (./T.ts), its slots filling the placeholders.

   The catalogs come in parts: the core (en/index.ts), loaded at start; the larger parts only some
   pages need, loaded with them (./settings.ts, ./lists.ts, ./setup.ts); and the disguises' own
   (./decoy.ts). */
import { shallowRef } from 'vue'
import core from './en'
import { fill, resolveIn, type Catalog, type Message, type Raw, type Translate } from './messages'
import { browserPick, forgetLanguage, nativeName, pickLanguage, saveLanguage, savedLanguage } from './lang'
import { loadDecoyText } from './decoy'

export { fill, nativeName, savedLanguage }
export type { Catalog, Message, Plural, Raw, Translate } from './messages'
export type CoreKey = keyof typeof core & string

/* Other languages: one module per catalog, loaded when that language is in use. */
const others = import.meta.glob<{ default: Catalog }>(['./*/*.ts', '!./en/**'])

const english: Record<string, Message> = { ...core }
let current: Record<string, Message> = {}
/** The catalogs in use (their file names), to load in another language. */
const parts = new Set<string>(['common', 'shell', 'grid', 'viewer', 'search', 'pages', 'lock'])

/** The language in use, as a BCP 47 tag ('en'). */
export const locale = shallowRef('en')
/** The website's folder for a language it has pages in (site/languages.json). */
const siteFolders: Record<string, string> = { fr: 'fr', 'zh-Hans': 'zh-hans' }

/** A page of the website ('/faq') in the interface's language where it has one ('/fr/faq'), else in
    English. */
export function sitePage(path: string): string {
  const folder = siteFolders[locale.value]
  return folder ? `/${folder}${path}` : path
}

/** Bumped when messages change: what read them shows again. */
const revision = shallowRef(0)

/** The languages there are messages for. */
export function locales(): string[] {
  const all = new Set(['en'])
  for (const path of Object.keys(others)) all.add(path.split('/')[1])
  return [...all]
}

/* A part that does not load (offline before it was ever stored, say) leaves its messages in English. */
async function load(lang: string, names: Iterable<string>): Promise<Record<string, Message>> {
  if (lang === 'en') return {}
  const mods = await Promise.all([...names].map((n) => others[`./${lang}/${n}.ts`]?.().catch(() => undefined)))
  return Object.assign({}, ...mods.map((m) => m?.default ?? {}))
}

/** Before the first screen: the language to use, and its messages. */
export async function initI18n(): Promise<void> {
  await setLocale(pickLanguage(locales()), { save: false })
}

/** Use another language (saved on this device unless `save` is false). */
export async function setLocale(lang: string, { save = true } = {}): Promise<void> {
  if (!locales().includes(lang)) lang = 'en'
  const [messages] = await Promise.all([load(lang, parts), loadDecoyText(lang)])
  current = messages
  locale.value = lang
  document.documentElement.lang = lang
  // The installed app's description and shortcuts in this language (scripts/manifests.mjs).
  document.querySelector('link[rel="manifest"]')?.setAttribute('href', lang === 'en' ? './manifest.webmanifest' : `./manifest.webmanifest?lang=${lang}`)
  if (save) saveLanguage(lang)
  revision.value++
}

/** The language the browser's settings pick, whatever is chosen here. */
export function browserLanguage(): string {
  return browserPick(locales())
}

/** Let the browser's languages decide again, from now on (over a language the address asked for). */
export async function useBrowserLanguage(): Promise<void> {
  forgetLanguage()
  await setLocale(browserPick(locales()), { save: false })
}

const numberFormats = new Map<string, Intl.NumberFormat>()
/** A number written the language's way ("1.5", "1,5"), without grouping: `digits` decimals exactly,
    or as many as it has, up to three. */
export function formatNumber(n: number, digits?: number): string {
  const key = `${locale.value} ${digits ?? ''}`
  let f = numberFormats.get(key)
  if (!f) numberFormats.set(key, (f = new Intl.NumberFormat(locale.value, { useGrouping: false, minimumFractionDigits: digits ?? 0, maximumFractionDigits: digits ?? 3 })))
  return f.format(n)
}

/** A part of the catalogs loaded with the pages that need it (./settings.ts). */
export async function addCatalogs(english_: Catalog, names: string[]): Promise<void> {
  Object.assign(english, english_)
  for (const n of names) parts.add(n)
  if (locale.value !== 'en') Object.assign(current, await load(locale.value, names))
  revision.value++
}

/** The message's text in the language in use, the number picked, placeholders still in. */
export function resolve(m: Message, params?: Record<string, unknown>): string {
  return resolveIn(locale.value, m, params)
}

function message(key: string): Message {
  void revision.value
  const m = current[key] ?? english[key]
  if (m === undefined) {
    if (import.meta.env.DEV) console.warn(`[i18n] no message ${key}`)
    return key
  }
  return m
}

function translate(key: string, params?: Record<string, unknown>): string {
  return fill(resolve(message(key), params), params)
}

/** Untyped: for the catalogs' own modules (./settings.ts). */
export const anyT = translate
export const anyRaw = message

/** A message of the core catalogs: `t('grid.size')`, `t('grid.saved', { count: 3 })`. */
export const t = translate as Translate<typeof core>
/** A message as written, for <T>. */
export const tr = message as Raw<typeof core>
export { T } from './T'
