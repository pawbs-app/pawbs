/* Which language to use: the one chosen on this device, else the browser's first one there are
   messages for. Without Vue, for the disguises' pages too. */
const SAVED = 'ngg:lang'

export function pickLanguage(have: string[]): string {
  const saved = savedLanguage()
  return saved && have.includes(saved) ? saved : browserPick(have)
}

/** The browser's first language there are messages for, else English. */
export function browserPick(have: string[]): string {
  for (const tag of navigator.languages ?? [navigator.language]) {
    const lower = tag.toLowerCase()
    const hit = have.find((l) => l.toLowerCase() === lower) ?? have.find((l) => l.toLowerCase() === lower.split('-')[0])
    if (hit) return hit
  }
  return 'en'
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
