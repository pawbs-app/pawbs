// The installed app's manifests. The build writes manifest.webmanifest, in English; this adds one per
// other language of the interface (manifest-fr.webmanifest: its description and shortcuts, from
// src/i18n/manifest.json), which the page asks for in its language (manifest.webmanifest?lang=fr,
// src/i18n/index.ts), and a beta one of each. beta.pawbs.app runs the very image the main site runs
// (a release promotes that image as it is), so the build cannot know which address it will serve:
// nginx picks the file by address and language (deploy/nginx.conf). Installed side by side, the two
// apps are told apart by name: "pawbs beta".
import { readFileSync, writeFileSync } from 'node:fs'

const DIST = new URL('../dist/', import.meta.url)
const words = JSON.parse(readFileSync(new URL('../src/i18n/manifest.json', import.meta.url), 'utf8'))
const english = JSON.parse(readFileSync(new URL('manifest.webmanifest', DIST), 'utf8'))

const write = (name, m) => {
  writeFileSync(new URL(name, DIST), JSON.stringify(m))
  console.log(`dist/${name}: ${m.name}, ${m.lang}`)
}
for (const [lang, w] of Object.entries(words)) {
  const shortcuts = english.shortcuts.map((s) => {
    const route = s.url.replace(/^\.\/#\//, '')
    if (!w.shortcuts[route]) throw new Error(`src/i18n/manifest.json: ${lang} has no shortcut "${route}"`)
    const [name, description] = w.shortcuts[route]
    return { ...s, name, description }
  })
  const m = lang === 'en' ? english : { ...english, lang, description: w.description, shortcuts }
  const suffix = lang === 'en' ? '' : `-${lang}`
  if (lang !== 'en') write(`manifest${suffix}.webmanifest`, m)
  write(`manifest-beta${suffix}.webmanifest`, { ...m, name: `${m.name} beta`, short_name: `${m.short_name} beta` })
}
