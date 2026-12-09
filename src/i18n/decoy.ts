/* The disguises' words (en/decoy.ts): a catalog of their own, looked up without Vue and without the
   app's catalogs, so a disguise's page stays light and holds nothing that names pawbs. The app uses
   them too (a disguise's default name), and loads them with its language (./index.ts). */
import english from './en/decoy'
import { fill, resolveIn, type Message, type Translate } from './messages'
import { pickLanguage } from './lang'

const others = import.meta.glob<{ default: Record<string, Message> }>(['./*/decoy.ts', '!./en/**'])
let lang = 'en'
let current: Record<string, Message> = {}

/** The languages the disguises have words for. */
export function decoyLocales(): string[] {
  return ['en', ...Object.keys(others).map((p) => p.split('/')[1])]
}

/** The disguises' words in `language` (else the device's language), before a disguise shows. */
export async function loadDecoyText(language = pickLanguage(decoyLocales())): Promise<void> {
  const load = language === 'en' ? undefined : others[`./${language}/decoy.ts`]
  // Words that do not load (offline before they were ever stored) leave the disguises in English.
  const words = load ? await load().then((m) => m.default, () => undefined) : undefined
  current = words ?? {}
  lang = words ? language : 'en'
  document.documentElement.lang = lang
}

function lookup(key: string, params?: Record<string, unknown>): string {
  const m = current[key] ?? (english as Record<string, Message>)[key] ?? key
  return fill(resolveIn(lang, m, params), params)
}

export const dt = lookup as Translate<typeof english>
