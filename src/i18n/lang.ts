/* Which language to use: the one chosen on this device, else the browser's first one there are
   messages for. Without Vue, for the disguises' pages too. */
const SAVED = 'ngg:lang'

export function pickLanguage(have: string[]): string {
  let saved: string | null = null
  try {
    saved = localStorage.getItem(SAVED)
  } catch {
    /* no storage: the browser's languages decide */
  }
  if (saved && have.includes(saved)) return saved
  for (const tag of navigator.languages ?? [navigator.language]) {
    const lower = tag.toLowerCase()
    const hit = have.find((l) => l.toLowerCase() === lower) ?? have.find((l) => l.toLowerCase() === lower.split('-')[0])
    if (hit) return hit
  }
  return 'en'
}

export function saveLanguage(lang: string): void {
  try {
    localStorage.setItem(SAVED, lang)
  } catch {
    /* not kept: the next start asks the browser again */
  }
}
