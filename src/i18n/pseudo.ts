/* Development only (`?pseudo`): every message accented and in ⟦brackets⟧, so text that is not a
   message yet stands out, and so does a sentence put together from pieces. Placeholders stay. */
const ACCENTED: Record<string, string> = {
  a: 'á', b: 'ƀ', c: 'ç', d: 'ð', e: 'é', f: 'ƒ', g: 'ĝ', h: 'ĥ', i: 'í', j: 'ĵ', k: 'ķ', l: 'ĺ', m: 'ɱ',
  n: 'ñ', o: 'ó', p: 'þ', q: 'ǫ', r: 'ŕ', s: 'š', t: 'ţ', u: 'ú', v: 'ṽ', w: 'ŵ', x: 'ẋ', y: 'ý', z: 'ž',
}

export function pseudoize(s: string): string {
  const body = s.replace(/\{\w+\}|[A-Za-z]/g, (c) => {
    if (c.length > 1) return c
    const lower = c.toLowerCase()
    const a = ACCENTED[lower] ?? c
    return c === lower ? a : a.toUpperCase()
  })
  return `⟦${body}⟧`
}
