// Writes the static pages (site/pages.mjs) into dist/ after `vite build`, in every language of
// site/languages.json (English at /faq, the others at /fr/faq, /zh-hans/faq… with their own home at
// /fr, /zh-hans), dist/sitemap.xml and dist/llms-full.txt.
// They use the app's own stylesheet and typeface (their hashed names read from dist/index.html), a
// title bar like the app's, and no script: crawlers and visitors without JavaScript read them whole.
// nginx serves dist/<slug>.html at /<slug> and dist/fr/<slug>.html at /fr/<slug> (deploy/nginx.conf),
// the service worker leaves these addresses to the network (vite.config.ts), and `npm run preview`
// maps them the same way.
// Each language's text is in its own folder (site/fr/…: the same modules as site/), the words
// around it in site/ui.mjs. Every page names its versions in the other languages (hreflang) and
// links them in its footer. The build stops when a language's pages, questions or features differ
// from the English ones, and warns when an English page changed after its translation.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pages, faq } from '../site/pages.mjs'
import { featureIndex } from '../site/features.mjs'
import { ui } from '../site/ui.mjs'
import { PAW } from './paw.mjs'

const ORIGIN = 'https://pawbs.app'
const slugs = JSON.parse(readFileSync('site/slugs.json', 'utf8'))
if (JSON.stringify(slugs) !== JSON.stringify(pages.map((p) => p.slug))) {
  throw new Error('site/slugs.json must list the slugs of site/pages.mjs, in order')
}
const languages = JSON.parse(readFileSync('site/languages.json', 'utf8'))
const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const today = new Date().toISOString().slice(0, 10)

const index = readFileSync('dist/index.html', 'utf8')
const css = index.match(/href="\.\/(assets\/style-[\w-]+\.css)"/)?.[1]
const font = index.match(/rel="preload" href="\.\/(assets\/azeret-mono-latin-wght-normal-[\w-]+\.woff2)"/)?.[1]
if (!css || !font) throw new Error('site-pages: stylesheet or font not found in dist/index.html')

// The paw of the title bar (scripts/paw.mjs: one source for the mark's shapes).
const paw = `<svg class="paw" viewBox="128 133 256 256" aria-hidden="true" focusable="false"><g fill="currentColor">${PAW.replace(/\s+/g, ' ')}</g></svg>`

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

/* The page stylesheet, on top of the app's (tokens, rv- components). Reading pages: selectable text,
   a little larger than the app's interface text, one readable column. */
const pageCss = `
html { user-select: text; cursor: auto; scroll-padding-top: calc(var(--bar-h) + 12px); }
body.site { font-size: 0.8125rem; line-height: 1.7; }
.sbar { position: sticky; top: 0; z-index: 10; height: var(--bar-h); }
.sbar .brand { color: var(--text); font-size: 1rem; text-decoration: none; flex: none; }
.sbar .brand:hover { background: var(--hover); }
.paw { display: block; width: 1em; height: 1em; }
.snav { display: flex; align-self: stretch; flex: 1; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.snav::-webkit-scrollbar { display: none; }
.snav a { display: flex; align-items: center; padding: 0 11px; color: var(--text-2); text-decoration: none; font-size: 0.6875rem; letter-spacing: 0.1em; text-transform: uppercase; white-space: nowrap; border-top: 2px solid transparent; border-bottom: 2px solid transparent; }
.snav a:hover { color: var(--text); background: var(--hover); }
.snav a[aria-current='page'] { color: var(--text); border-bottom-color: var(--text); }
.sbar .open { flex: none; margin: 0 8px; }
.sp { max-width: 760px; margin: 0 auto; padding: 28px 16px 56px; }
.crumbs { margin: 0; }
.crumbs a { color: inherit; text-decoration: none; }
.crumbs a:hover { color: var(--text); }
.sp h1 { display: flex; align-items: center; gap: 0.35em; margin: 12px 0 14px; font-size: 1.875rem; line-height: 1.2; font-weight: 800; letter-spacing: -0.01em; color: var(--text); text-wrap: balance; }
.sp .lede { margin: 0 0 8px; max-width: 64ch; color: var(--text); font-size: 0.9375rem; line-height: 1.65; text-wrap: pretty; }
.sp h2 { display: flex; align-items: center; gap: 10px; margin: 40px 0 14px; font-size: 0.6875rem; font-weight: 400; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-3); }
.sp h2::before { content: '//'; }
.sp h2::after { content: ''; flex: 1; height: 1px; background: var(--line); }
.sp h3 { margin: 22px 0 4px; font-size: 0.875rem; line-height: 1.45; color: var(--text); text-wrap: balance; }
.sp p { margin: 0 0 12px; max-width: 68ch; color: var(--text-2); text-wrap: pretty; }
.sp b { color: var(--text); font-weight: 600; }
.sp a:not(.rv-btn) { color: var(--text); text-underline-offset: 3px; text-decoration-color: var(--line-3); }
.sp a:not(.rv-btn):hover { text-decoration-color: var(--text); }
.sp code { color: var(--text); }
kbd { display: inline-block; min-width: 1.8em; padding: 0 4px; font: inherit; font-size: 0.75rem; line-height: 1.5; text-align: center; color: var(--text); border: 1px solid var(--line-2); }
.list { margin: 0 0 12px; padding: 0; list-style: none; }
.list li { position: relative; margin: 0 0 8px; padding-left: 3ch; color: var(--text-2); text-wrap: pretty; }
.list li::before { content: '//'; position: absolute; left: 0; color: var(--text-3); }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
.card { padding: 14px 16px 4px; border: 1px solid var(--line-2); background: var(--panel); }
.card h3 { margin-top: 0; }
.card p { font-size: 0.75rem; }
.steps { margin: 0 0 12px; padding: 0; list-style: none; counter-reset: step; }
.steps li { position: relative; margin: 0 0 10px; padding-left: 5ch; color: var(--text-2); counter-increment: step; text-wrap: pretty; }
.steps li::before { content: counter(step, decimal-leading-zero); position: absolute; left: 0; top: 0.1em; padding: 0 5px; font-size: 0.6875rem; line-height: 1.6; letter-spacing: 0.08em; color: var(--text); border: 1px solid var(--line-3); }
.note { padding-left: 12px; border-left: 1px solid var(--line-3); font-size: 0.75rem; }
.faq-q { margin-top: 26px; }
.cta { --bc: var(--text-3); --bs: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 48px; padding: 22px; }
.cta p { flex: 1 1 260px; margin: 0; color: var(--text); }
.sfoot { border-top: 1px solid var(--line); }
.sfoot .in { max-width: 760px; margin: 0 auto; padding: 20px 16px 36px; display: grid; gap: 12px; }
.sfoot nav { display: flex; flex-wrap: wrap; gap: 4px 18px; }
.sfoot nav a { color: var(--text-2); text-decoration: none; font-size: 0.6875rem; letter-spacing: 0.1em; text-transform: uppercase; }
.sfoot nav a:hover { color: var(--text); }
.sfoot p { margin: 0; color: var(--text-3); font-size: 0.6875rem; }
.sfoot p a { color: var(--text-2); }
/* The same page in the other languages: names as each language writes it. */
.sfoot .langs a { text-transform: none; letter-spacing: 0.02em; }
.sfoot .langs a[aria-current] { color: var(--text); }
/* Contact and version: spaced apart like the links above, each kept whole (no separator to strand). */
.sfoot .meta { display: flex; flex-wrap: wrap; gap: 2px 18px; }
.sfoot .meta span { white-space: nowrap; }
@media (max-width: 560px) {
  /* The nav scrolls sideways here: its right edge fades to say there is more. */
  .snav { mask-image: linear-gradient(to right, #000 80%, transparent); }
  .sp { padding-top: 20px; }
  .sp h1 { font-size: 1.5rem; }
  .sp .lede { font-size: 0.875rem; }
  .sbar .open { margin: 0 6px; padding: 2px 10px; }
}`

/* Each language's pages, questions, features and home (English: this script's imports; its home is
   the app, index.html). */
const sources = { en: { ...languages[0], pages, faq, featureIndex } }
for (const L of languages.slice(1)) {
  const dir = `../site/${L.path}/`
  const { pages, faq, home } = await import(`${dir}pages.mjs`)
  const { featureIndex } = await import(`${dir}features.mjs`)
  sources[L.lang] = { ...L, pages, faq, featureIndex, home }
}
const EN = sources.en

/** A page's address in a language: /faq, /fr/faq; a home: /, /fr. */
const at = (L, slug) => (L.path ? `/${L.path}${slug ? `/${slug}` : ''}` : `/${slug}`)
/** The app, started in the page's language when the visitor has not chosen one (src/i18n/lang.ts). */
const appAt = (L) => (L.lang === 'en' ? '/' : `/?lang=${L.lang}`)
/** Links in a page's text are written as on the English pages (/install, /): here they go to the
    same page in this language, and to the app in this language. */
const localize = (html, L) =>
  L.lang === 'en' || !html
    ? html
    : html.replace(/href="\/([a-z0-9-]*)([#?][^"]*)?"/g, (m, slug, rest = '') =>
        slug === '' ? `href="${appAt(L)}"` : slugs.includes(slug) ? `href="${at(L, slug)}${rest}"` : m,
      )

/* Every language has the same pages, in the same order, the same questions and the same features;
   a page's text must also be dated (`updated`). */
const shape = (index) => JSON.stringify(index.map((t) => [t.id, t.groups.map((g) => g.items.map(([w]) => w))]))
for (const S of Object.values(sources)) {
  const where = S.lang === 'en' ? 'site/' : `site/${S.path}/`
  const fail = (what) => {
    throw new Error(`site-pages: ${where}: ${what} (as in site/, the English pages)`)
  }
  for (const p of [...S.pages, ...(S.home ? [S.home] : [])]) {
    if (!/^\d{4}-\d\d-\d\d$/.test(p.updated ?? '')) fail(`/${p.slug} needs an "updated" date (YYYY-MM-DD)`)
  }
  if (S === EN) continue
  if (S.pages.map((p) => p.slug).join() !== slugs.join()) fail('the same pages, in the same order')
  for (const [i, p] of EN.pages.entries()) {
    for (const k of ['top', 'faq', 'wide', 'published']) if (p[k] !== S.pages[i][k]) fail(`/${p.slug}: the same "${k}"`)
    if (p.updated > S.pages[i].updated) console.warn(`site-pages: ${where}: /${p.slug} is older than the English page (${S.pages[i].updated} < ${p.updated}): translate the change`)
  }
  if (JSON.stringify(S.faq.map((g) => g.items.length)) !== JSON.stringify(EN.faq.map((g) => g.items.length))) fail('the same FAQ questions')
  if (shape(S.featureIndex) !== shape(EN.featureIndex)) fail('the same features (site/features.mjs)')
  if (!S.home?.h1) fail('a home page (`home` in pages.mjs)')
}

// The title bar links the main pages (not those with `top: false`); the footer lists every page.
const navLinks = (L, current, list) => list.map((p) => `<a href="${at(L, p.slug)}"${p.slug === current ? ' aria-current="page"' : ''}>${p.nav}</a>`).join('')
/** The page in every language, for search engines: English is also the default. */
const alternates = (slug) =>
  [...languages.map((L) => [L.lang, at(L, slug)]), ['x-default', at(EN, slug)]].map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${ORIGIN}${path}">`).join('\n')
/** The footer's language switch: the same page in each language. English's home is the app. */
const switcher = (L, slug) =>
  `<nav class="langs" aria-label="${ui[L.lang].languagesLabel}">${languages
    .map((L2) => `<a href="${slug || L2.lang !== 'en' ? at(L2, slug) : appAt(L2) + '?lang=en'}" hreflang="${L2.lang}" lang="${L2.lang}"${L2.lang === L.lang ? ' aria-current="true"' : ''}>${L2.name}</a>`)
    .join('')}</nav>`
// The day the static pages went up; a page added later says its own with `published`.
const PUBLISHED = '2026-11-23'
// The picture shown when a page is shared (a page may have its own: `og`), described in the page's language.
const OG = { src: '/og-image.png', type: 'image/png', width: 1200, height: 630 }
// Where the code is (open source, GNU AGPL-3.0): footer, structured data.
const REPO = 'https://github.com/pawbs-app/pawbs'
const LICENSE_URL = 'https://www.gnu.org/licenses/agpl-3.0.html'

function faqHtml(faq) {
  return faq.map((g) => `\n<h2>${g.group}</h2>\n` + g.items.map(([q, a]) => `<h3 class="faq-q">${q}</h3>\n<p>${a}</p>`).join('\n')).join('\n')
}

function structuredData(p, S) {
  const url = `${ORIGIN}${at(S, p.slug)}`
  const og = p.og ?? OG
  const t = ui[S.lang]
  // Links in the FAQ's answers are written from the site's root: whole addresses in the data.
  const abs = (html) => localize(html, S).replace(/href="\//g, `href="${ORIGIN}/`)
  const graph = [
    {
      '@type': p.faq ? 'FAQPage' : p.slug === 'about' ? 'AboutPage' : 'WebPage',
      '@id': `${url}#page`,
      url,
      name: p.title,
      description: p.description,
      inLanguage: S.lang,
      datePublished: p.published ?? PUBLISHED,
      dateModified: p.updated,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#app` },
      publisher: { '@id': `${ORIGIN}/#org` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}${og.src}`, width: og.width, height: og.height },
      ...(p.slug && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
      ...(p.faq && {
        mainEntity: S.faq.flatMap((g) => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: abs(a) } })),
      }),
    },
    // The site, its publisher and the app, named here too: a reference to the home page's data alone
    // is not followed from another page.
    { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'pawbs', inLanguage: languages.map((L) => L.lang), publisher: { '@id': `${ORIGIN}/#org` } },
    { '@type': 'Organization', '@id': `${ORIGIN}/#org`, name: 'pawbs', url: `${ORIGIN}/`, logo: `${ORIGIN}/icons/paw-512.png`, email: 'contact@pawbs.app', sameAs: ['https://github.com/pawbs-app', 'https://gitlab.com/pawbs.app'] },
    {
      '@type': 'WebApplication',
      '@id': `${ORIGIN}/#app`,
      name: 'pawbs',
      url: `${ORIGIN}/`,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: t.os,
      license: LICENSE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      // A page may say more about the app (the features page: its feature list and screenshots).
      ...p.appData?.(ORIGIN),
    },
    {
      '@type': 'SoftwareSourceCode',
      '@id': `${ORIGIN}/#source`,
      name: t.sourceName,
      codeRepository: REPO,
      license: LICENSE_URL,
      programmingLanguage: ['TypeScript', 'Vue'],
      targetProduct: { '@id': `${ORIGIN}/#app` },
      author: { '@id': `${ORIGIN}/#org` },
    },
    ...(p.slug
      ? [
          {
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'pawbs', item: `${ORIGIN}${at(S, '')}` },
              { '@type': 'ListItem', position: 2, name: p.crumb, item: url },
            ],
          },
        ]
      : []),
    ...(p.nodes?.(ORIGIN) ?? []),
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c')
}

function page(p, S) {
  const url = `${ORIGIN}${at(S, p.slug)}`
  const body = localize(p.faq ? faqHtml(S.faq) : p.body, S)
  const og = p.og ?? OG
  const t = ui[S.lang]
  const ogAlt = og.alt ?? t.ogAlt
  const app = appAt(S)
  return `<!doctype html>
<html lang="${S.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#010101">
<meta name="color-scheme" content="dark">
<meta name="text-scale" content="scale">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
${alternates(p.slug)}
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta property="og:type" content="website">
<meta property="og:site_name" content="pawbs">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:locale" content="${S.locale}">
${languages.filter((L) => L.lang !== S.lang).map((L) => `<meta property="og:locale:alternate" content="${L.locale}">`).join('\n')}
<meta property="og:image" content="${ORIGIN}${og.src}">
<meta property="og:image:type" content="${og.type}">
<meta property="og:image:width" content="${og.width}">
<meta property="og:image:height" content="${og.height}">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${ORIGIN}${og.src}">
<meta name="twitter:image:alt" content="${esc(ogAlt)}">
<link rel="icon" href="/icons/paw.svg" type="image/svg+xml">
<link rel="icon" href="/icons/paw-48.png" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="/icons/paw-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/${css}">
<style>${pageCss}${p.css ?? ''}
</style>
<script type="application/ld+json">
${structuredData(p, S)}
</script>
</head>
<body class="site">
<header class="rv-titlebar sbar">
  <a class="brand" href="${app}" title="${t.brandTitle}" aria-label="${t.brandLabel}">${paw}</a>
  <nav class="snav" aria-label="${t.pagesLabel}">${navLinks(S, p.slug, S.pages.filter((q) => q.top !== false))}</nav>
  <a class="rv-btn rv-btn--sm rv-btn--primary open" href="${app}">${t.openApp}</a>
</header>
<main class="sp${p.wide ? ' sp--wide' : ''}">
${p.slug ? `  <p class="crumbs rv-label"><a href="${at(S, '')}">pawbs</a> // ${p.crumb}</p>\n` : ''}${localize(p.hero, S) ?? `  <h1>${p.h1}</h1>
  <p class="lede">${localize(p.lede, S)}</p>`}
${body}
  <section class="cta rv-brackets" aria-label="${t.openApp}">
    <p>${t.cta}</p>
    <a class="rv-btn rv-btn--primary" href="${app}">${t.openApp}</a>
    ${p.slug === 'install' ? `<a class="rv-btn" href="${at(S, 'features')}">${t.seeFeatures}</a>` : `<a class="rv-btn" href="${at(S, 'install')}">${t.howToInstall}</a>`}
  </section>
${localize(p.after, S) ?? ''}</main>
<footer class="sfoot">
  <div class="in">
    <nav aria-label="${t.allPagesLabel}"><a href="${app}">${t.openApp}</a>${navLinks(S, '', S.pages)}</nav>
    ${switcher(S, p.slug)}
    <p>${t.independent(`<a href="${REPO}/blob/main/LICENSE">GNU AGPL-3.0</a>`)}</p>
    <p class="meta"><span>${t.contact}<a href="mailto:contact@pawbs.app">contact@pawbs.app</a></span><span>${t.sourceCode}<a href="${REPO}">GitHub</a></span><span>${t.version(version)}</span></p>
  </div>
</footer>
</body>
</html>
`
}

/** About how many words a text has: Chinese runs without spaces, about two characters a word. */
const words = (s) => (s.match(/\p{Script=Han}/gu)?.length ?? 0) / 2 + s.replace(/\p{Script=Han}/gu, ' ').split(/\s+/).filter(Boolean).length
for (const S of Object.values(sources)) {
  if (S.path) mkdirSync(`dist/${S.path}`, { recursive: true })
  for (const p of [...(S.home ? [S.home] : []), ...S.pages]) {
    const html = page(p, S)
    const file = `dist${at(S, p.slug)}.html`
    // Every page says what it is in plain text: a title, a description, an H1 and some substance.
    if (words(text(html.slice(html.indexOf('<main')))) < 120) throw new Error(`site-pages: ${at(S, p.slug)} is too thin`)
    // Links between pages stay in the page's language (the language switch aside).
    for (const [, href] of html.replace(/<nav class="langs"[^]*?<\/nav>/, '').matchAll(/href="(\/[a-z0-9-]+)(?:\/[a-z0-9-]+)?["#?]/g)) {
      if (S.path && href !== `/${S.path}` && slugs.includes(href.slice(1))) throw new Error(`site-pages: ${file} links the English ${href}`)
    }
    writeFileSync(file, html)
    console.log(file, html.length)
  }
}

// lastmod: the day each page's text last changed (`updated`), so the dates mean something to a
// crawler; the app's own page changes with every build. Each address lists its other languages.
const entry = (S, slug, date) =>
  `  <url>\n    <loc>${ORIGIN}${at(S, slug)}</loc>\n    <lastmod>${date}</lastmod>\n${[...languages.map((L) => [L.lang, at(L, slug)]), ['x-default', at(EN, slug)]].map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${ORIGIN}${path}"/>`).join('\n')}\n  </url>`
const urls = [
  ...Object.values(sources).map((S) => entry(S, '', S.home?.updated ?? today)),
  ...slugs.flatMap((slug, i) => Object.values(sources).map((S) => entry(S, slug, S.pages[i].updated))),
]
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
console.log('dist/sitemap.xml', urls.length, 'addresses')

// llms-full.txt: the long version of public/llms.txt, for tools that read a site from one file: its summary,
// facts and key features, its links (without the one to this file), then the FAQ and every feature
// (site/features.mjs), in Markdown, from the same sources as the pages. The short parts come first: a
// reader that stops early still has the links and the answers. llms.txt itself stays short (a few
// thousand bytes, read whole even by readers that cut long files): the long lists belong here.
const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" }
const md = (html) =>
  html
    .replace(/<(code|kbd)>(.*?)<\/\1>/g, '`$2`')
    .replace(/<b>(.*?)<\/b>/g, '**$1**')
    .replace(/<a href="([^"]+)">(.*?)<\/a>/g, (_, href, t) => `[${t}](${href.startsWith('/') ? ORIGIN + href : href})`)
    .replace(/<[^>]+>/g, '')
    .replace(/&(amp|lt|gt|quot|#39);/g, (e) => ENTITIES[e])
    .replace(/\s+/g, ' ')
    .trim()
const WHERE = { pc: '(PC) ', phone: '(Phone) ', both: '' }
const llms = readFileSync('dist/llms.txt', 'utf8')
const linksAt = llms.indexOf('\n## Links')
if (linksAt < 0) throw new Error('site-pages: public/llms.txt needs a "## Links" section')
if (llms.length > 6000) throw new Error('site-pages: public/llms.txt is too long: move the detail to llms-full.txt')
const featureCount = featureIndex.reduce((n, t) => n + t.groups.reduce((m, g) => m + g.items.length, 0), 0)
const full =
  [
    llms.slice(0, linksAt).trimEnd(),
    llms.slice(linksAt + 1).replace(/^- \[Full reference\].*\n/m, '').trimEnd(),
    `## Questions and answers\n\nThe FAQ, as on ${ORIGIN}/faq`,
    ...faq.map((g) => `### ${g.group}\n\n` + g.items.map(([q, a]) => `#### ${q}\n\n${md(a)}`).join('\n\n')),
    `## Every feature (${featureCount}), by theme\n\n(PC) marks what is for a mouse, a keyboard or a wide screen; (Phone) what is for touch screens and the app installed on a phone. The rest works on both. With screenshots and short videos: ${ORIGIN}/features`,
    ...featureIndex.map((t) => `### ${t.theme}\n` + t.groups.map((g) => (g.name ? `\n#### ${g.name}\n\n` : '\n') + g.items.map(([w, x]) => `- ${WHERE[w]}${md(x)}`).join('\n')).join('\n')),
  ].join('\n\n') + '\n'
if (/<\/?(a|b|code|kbd|span|p)\b/.test(full) || !faq.every((g) => g.items.every(([q]) => full.includes(`#### ${q}\n`)))) {
  throw new Error('site-pages: llms-full.txt kept HTML or lost the FAQ')
}
writeFileSync('dist/llms-full.txt', full)
console.log('dist/llms-full.txt', featureCount, 'features,', faq.flatMap((g) => g.items).length, 'questions')
