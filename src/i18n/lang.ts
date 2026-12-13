/* Which language to use: the one chosen on this device, else the one the link asked for, else the
   browser's first one there are messages for. Without Vue, for the disguises' pages too. */
const SAVED = 'ngg:lang'

export function pickLanguage(have: string[]): string {
  const saved = savedLanguage()
  return saved && have.includes(saved) ? saved : (askedLanguage(have) ?? browserPick(have))
}

/** The language the address asks for (/?lang=fr: "Open pawbs" on the static pages in French), for
    this visit only: never saved, and a language chosen on this device comes first. */
function askedLanguage(have: string[]): string | undefined {
  try {
    const asked = new URLSearchParams(location.search).get('lang')?.toLowerCase()
    return asked ? have.find((l) => l.toLowerCase() === asked) : undefined
  } catch {
    return undefined
  }
}

/** The browser's first language there are messages for, else English. A language matches when it is
    written the same way: fr-CA takes fr, zh-CN and zh-SG take zh-Hans, zh-TW and zh-HK (traditional
    characters) do not. */
export function browserPick(have: string[]): string {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const lower = tag.toLowerCase()
    const want = written(tag)
    const hit = have.find((l) => l.toLowerCase() === lower) ?? have.find((l) => written(l) === want)
    if (hit) return hit
  }
  return 'en'
}

/** A tag's language and script, the script the language usually has when the tag leaves it out
    ("zh-TW" → "zh-Hant", "fr-CA" → "fr-Latn"); the language alone where Intl.Locale is missing. */
function written(tag: string): string {
  try {
    const l = new Intl.Locale(tag).maximize()
    return `${l.language}-${l.script ?? ''}`
  } catch {
    return tag.toLowerCase().split('-')[0]
  }
}

/** The language chosen on this device, or null when the browser's languages decide. */
export function savedLanguage(): string | null {
  try {
    return localStorage.getItem(SAVED)
  } catch {
    return null // no storage: the browser's languages decide
  }
}

/** Let the browser's languages decide again. */
export function forgetLanguage(): void {
  try {
    localStorage.removeItem(SAVED)
  } catch {
    /* nothing kept anyway */
  }
}

/** A language's name in that language, capitalised: "English", "Français". */
export function nativeName(lang: string): string {
  try {
    const name = new Intl.DisplayNames([lang], { type: 'language' }).of(lang) ?? lang
    return name.charAt(0).toLocaleUpperCase(lang) + name.slice(1)
  } catch {
    return lang
  }
}

export function saveLanguage(lang: string): void {
  try {
    localStorage.setItem(SAVED, lang)
  } catch {
    /* not kept: the next start asks the browser again */
  }
}
