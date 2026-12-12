// Checks a language's catalogs (src/i18n/<lang>/) against English: npm run messages -- <lang> [catalog …]
// (a catalog: its file name, such as settings; all of them when left out). Reports keys English does not
// have, missing messages, placeholders that differ, forms by number where English has a plain message,
// forms the language never uses, and typography slips: for French, a plain space before : ; ! ? »,
// straight quotes or apostrophes, three dots; for Chinese, Latin punctuation or no space next to
// Chinese characters, a space next to full-width punctuation, straight or « » quotes, three dots.
// Needs a Node that reads TypeScript (22.18 or later).
import { readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'i18n')
const [lang, ...only] = process.argv.slice(2)
if (!lang) throw new Error('usage: npm run messages -- <lang> [catalog …]')
const files = only.length ? only : readdirSync(join(root, 'en')).filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.slice(0, -3))
const FORMS = new Set(['zero', 'one', 'two', 'few', 'many', 'other'])
const rules = new Intl.PluralRules(lang)
const used = new Set(rules.resolvedOptions().pluralCategories)

const names = (m) => {
  const texts = typeof m === 'string' ? [m] : Object.values(m)
  return new Set(texts.flatMap((s) => [...s.matchAll(/\{(\w+)\}/g)].map((x) => x[1])))
}
const same = (a, b) => a.size === b.size && [...a].every((x) => b.has(x))

let problems = 0
let missing = 0
let total = 0
for (const file of files) {
  const en = (await import(pathToFileURL(join(root, 'en', file + '.ts')).href)).default
  let tr
  try {
    tr = (await import(pathToFileURL(join(root, lang, file + '.ts')).href)).default
  } catch (e) {
    if (e.code === 'ERR_MODULE_NOT_FOUND') {
      console.log(`${file}: no ${lang} file (${Object.keys(en).length} messages)`)
      missing += Object.keys(en).length
      continue
    }
    throw e
  }
  const out = []
  const say = (key, what) => out.push(`  ${key}: ${what}`)
  for (const key of Object.keys(tr)) if (!(key in en)) say(key, 'not an English key')
  for (const [key, e] of Object.entries(en)) {
    total++
    const m = tr[key]
    if (m === undefined) {
      missing++
      say(key, 'missing')
      continue
    }
    if (typeof e === 'string' && typeof m !== 'string') say(key, 'forms by number where English has a plain message (its calls pass no number)')
    if (typeof m !== 'string') {
      if (typeof m.other !== 'string') say(key, 'no "other" form')
      for (const f of Object.keys(m)) {
        if (/^=\d+$/.test(f)) continue
        if (!FORMS.has(f)) say(key, `unknown form "${f}"`)
        else if (!used.has(f)) say(key, `form "${f}" is never used in ${lang}`)
      }
      if (typeof e !== 'string') for (const f of Object.keys(e)) if (/^=\d+$/.test(f) && !(f in m)) say(key, `English has the form "${f}", this one does not`)
    }
    const a = names(e)
    const b = names(m)
    if (!same(a, b)) say(key, `placeholders {${[...b].join('}, {')}} where English has {${[...a].join('}, {')}}`)
    if (lang === 'fr') for (const s of typeof m === 'string' ? [m] : Object.values(m)) {
      // Search syntax (order:score, ~tag, -tag, key:5..10) is left alone: a colon after a letter is fine.
      if (/ [:;!?»]/.test(s)) say(key, `a plain space before : ; ! ? or » (use a no-break space): ${JSON.stringify(s)}`)
      if (/« /.test(s)) say(key, `a plain space after « (use a no-break space): ${JSON.stringify(s)}`)
      if (/[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/.test(s)) say(key, `a straight apostrophe (use ’): ${JSON.stringify(s)}`)
      if (/"/.test(s) && !/="|"\s*\/?>/.test(s)) say(key, `straight quotes (use « »): ${JSON.stringify(s)}`)
      if (/\.\.\./.test(s)) say(key, `three dots (use …): ${JSON.stringify(s)}`)
    }
    if (lang.startsWith('zh')) for (const s of typeof m === 'string' ? [m] : Object.values(m)) {
      // Han beside a Latin letter or a digit wants a space; beside a placeholder it depends on what the
      // placeholder holds (a number: a space; Chinese words: none), so placeholders are left alone.
      if (/\p{Script=Han}[A-Za-z0-9]|[A-Za-z0-9]\p{Script=Han}/u.test(s)) say(key, `no space between Chinese and a Latin letter or digit: ${JSON.stringify(s)}`)
      if (/\p{Script=Han}[,.;:?!)]|[(]\p{Script=Han}/u.test(s)) say(key, `Latin punctuation next to Chinese (use ，。；：？！（）): ${JSON.stringify(s)}`)
      if (/ [，。、；：？！）”]|[（“，。、；：？！] /.test(s)) say(key, `a space next to full-width punctuation: ${JSON.stringify(s)}`)
      if (/[«»「」]/.test(s) || (/"/.test(s) && !/="|"\s*\/?>/.test(s))) say(key, `quotes other than “ ”: ${JSON.stringify(s)}`)
      if (/\.\.\.|……/.test(s)) say(key, `three dots or a double ellipsis (use …): ${JSON.stringify(s)}`)
      if (/\u3000/.test(s)) say(key, `a full-width space: ${JSON.stringify(s)}`)
    }
  }
  const real = out.filter((l) => !l.endsWith(': missing'))
  problems += real.length
  if (out.length) console.log(`${file}:\n${out.join('\n')}`)
  else console.log(`${file}: ok (${Object.keys(en).length})`)
}
console.log(`\n${total} English messages, ${missing} missing in ${lang}, ${problems} problems`)
process.exitCode = problems ? 1 : 0
