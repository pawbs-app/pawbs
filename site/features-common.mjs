/* What the features page shares between its languages (site/features-page.mjs, site/<lang>/features-page.mjs):
   its media helpers, its stylesheet, its grid of theme cards and its structured data. Each language's
   module holds only its text. */

export const M = '/site/features/'
export const kbd = (k) => `<kbd>${k}</kbd>`
export const plain = (html) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
/** How many features an index lists. */
export const featureCount = (index) => index.reduce((n, t) => n + t.groups.reduce((m, g) => m + g.items.length, 0), 0)

/** A still: WebP, its size given so nothing jumps. */
export const img = (name, w, h, alt, eager = false) =>
  `<img src="${M}${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`
/** A looping clip: muted, inline, WebM first; its still for reduced motion (shown by CSS). */
export const vid = (name, w, h, label) =>
  `<video autoplay muted loop playsinline preload="metadata" width="${w}" height="${h}" poster="${M}${name}-poster.webp" aria-label="${label}"><source src="${M}${name}.webm" type="video/webm"><source src="${M}${name}.mp4" type="video/mp4"></video><img class="still" src="${M}${name}-poster.webp" width="${w}" height="${h}" alt="${label}" loading="lazy" decoding="async">`
/** A computer window around a still or a clip. */
export const win = (where, media) => `<figure class="win"><div class="win-bar" aria-hidden="true"><i></i><i></i><i></i><span>${where}</span></div>${media}</figure>`
/** A phone around a still or a clip. */
export const phone = (media, cap = '') => `<figure class="phone"><div class="screen">${media}</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`

/* The clips' sizes and lengths (seconds); each language names and describes them. */
export const CLIPS = {
  zoom: { w: 1280, h: 800, s: 6 },
  feed: { w: 540, h: 1142, s: 8 },
  'swipe-zoom': { w: 540, h: 1142, s: 8 },
  unlock: { w: 540, h: 1064, s: 8 },
  notes: { w: 540, h: 1064, s: 6 },
  timer: { w: 540, h: 1064, s: 7 },
}
/* The stills named in the structured data, and their sizes; each language describes them. */
export const STILLS = { search: [1440, 900], autocomplete: [1100, 493], following: [1440, 900], 'phone-touch': [600, 1298] }

/** The clips with a language's names and descriptions ({ key: { name, text } }), and a clip's HTML. */
export function clipsWith(texts) {
  const clips = Object.fromEntries(Object.entries(CLIPS).map(([key, size]) => [key, { ...size, ...texts[key] }]))
  return { clips, clip: (key) => vid(key, clips[key].w, clips[key].h, clips[key].text) }
}

/** Each theme's card: its highlights (★: what sets pawbs apart), the full list folded under them.
    `cards`: [theme id, name, highlights]; `words`: the language's labels. */
export function themeGrid(cards, featureIndex, words) {
  const byId = Object.fromEntries(featureIndex.map((t) => [t.id, t]))
  const star = (x) => (x.startsWith('★ ') ? `<li class="star"><span class="sr">${words.standout}</span>${x.slice(2)}</li>` : `<li>${x}</li>`)
  return cards
    .map(([id, name, top], i) => {
      const t = byId[id]
      const n = t.groups.reduce((m, g) => m + g.items.length, 0)
      const all = t.groups
        .map((g) => (g.name ? `<h4>${g.name}</h4>` : '') + `<ul>${g.items.map(([w, x]) => `<li>${words.where[w] ? `<span class="w">${words.where[w]}</span> ` : ''}${x}</li>`).join('')}</ul>`)
        .join('\n')
      return `<section class="tcard" id="all-${id}" aria-labelledby="all-h-${id}">
  <p class="tnum rv-label">${String(i + 1).padStart(2, '0')} // ${words.features(n)}</p>
  <h3 id="all-h-${id}">${name}</h3>
  <ul class="top">${top.map(star).join('')}</ul>
  <details><summary>${words.allFeatures(n)}</summary>
${all}
  </details>
</section>`
    })
    .join('\n')
}

/** The page's structured data: the app's description, its features and screenshots, and the clips.
    `path`: the page's address (/features, /fr/features…); `stills`: { name: caption }. */
export function featureData({ path, featureIndex, stills, clips, description }) {
  return {
    appData: (origin) => ({
      description,
      featureList: featureIndex.flatMap((t) => t.groups.flatMap((g) => g.items.map(([, x]) => plain(x)))),
      screenshot: Object.entries(stills).map(([n, a]) => ({ '@type': 'ImageObject', url: `${origin}${M}${n}.webp`, width: STILLS[n][0], height: STILLS[n][1], caption: a })),
    }),
    nodes: (origin) =>
      Object.entries(clips).map(([key, c]) => ({
        '@type': 'VideoObject',
        '@id': `${origin}${path}#video-${key}`,
        name: c.name,
        description: c.text,
        thumbnailUrl: `${origin}${M}${key}-poster.webp`,
        contentUrl: `${origin}${M}${key}.mp4`,
        // A full date-time with its timezone (ISO 8601): search engines reject a date alone here.
        uploadDate: '2026-11-27T00:00:00+00:00',
        duration: `PT${c.s}S`,
        width: c.w,
        height: c.h,
        isFamilyFriendly: true,
        about: { '@id': `${origin}/#app` },
      })),
  }
}

export const css = `
.sp--wide { max-width: 1180px; }
.fp-hero { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 40px; align-items: center; padding: 4px 0 0; }
.fp-hero h1 { display: block; margin: 10px 0 16px; font-size: clamp(1.9rem, 3.8vw, 3rem); line-height: 1.08; letter-spacing: -0.02em; }
.fp-hero .lede { font-size: 0.9375rem; color: var(--text-2); max-width: 50ch; }
.fp-actions { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0 0; }
.stage { position: relative; padding: 0 9% 34px 0; }
.stage .phone { position: absolute; right: 0; bottom: 0; width: 29%; }
.win, .phone { margin: 0; }
.win { border: 1px solid var(--line-2); background: var(--panel); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55); }
.win-bar { display: flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px; border-bottom: 1px solid var(--line-2); }
.win-bar i { width: 7px; height: 7px; border: 1px solid var(--line-3); }
.win-bar span { margin-left: 8px; font-size: 0.625rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-3); }
.win img, .win video, .phone img, .phone video { display: block; width: 100%; height: auto; }
.phone .screen { padding: 6px; border: 1px solid var(--line-3); border-radius: 24px; background: #0c0c0c; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6); }
.phone .screen > img, .phone .screen > video { border-radius: 18px; }
.phone figcaption { padding: 8px 2px 0; font-size: 0.6875rem; line-height: 1.5; color: var(--text-3); text-align: center; }
.still { display: none !important; }
@media (prefers-reduced-motion: reduce) {
  .fp video, .fp-hero video { display: none !important; }
  .still { display: block !important; }
}
.facts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 26px 0 0; padding: 0; list-style: none; }
.facts li { --bc: var(--text-3); --bs: 10px; padding: 10px 14px 9px; background-color: var(--panel); }
.facts b { display: block; font-size: 1.375rem; line-height: 1.1; font-weight: 800; color: var(--text); }
.facts span { font-size: 0.75rem; color: var(--text-2); }
.feat { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 44px; align-items: center; margin-top: 52px; }
.feat:nth-of-type(even) .feat-media { order: -1; }
.kicker { margin: 0 0 6px; }
.fp h2 { display: block; margin: 0 0 8px; font-size: clamp(1.4rem, 2.6vw, 2rem); line-height: 1.12; font-weight: 800; letter-spacing: -0.015em; text-transform: none; color: var(--text); text-wrap: balance; }
.fp h2::before, .fp h2::after { content: none; }
.feat-copy > p { font-size: 0.875rem; }
.ticks { margin: 10px 0 0; padding: 0; list-style: none; }
.ticks li { position: relative; margin: 0 0 5px; padding-left: 2.6ch; color: var(--text-2); font-size: 0.8125rem; text-wrap: pretty; }
.ticks li::before { content: '+'; position: absolute; left: 0; color: var(--text); }
.small { font-size: 0.75rem !important; color: var(--text-3) !important; }
.pair { display: grid; grid-template-columns: repeat(2, minmax(0, 205px)); justify-content: center; gap: 20px; align-items: start; }
.trio { display: grid; grid-template-columns: repeat(3, minmax(0, 175px)); justify-content: center; gap: 14px; align-items: start; }
.all-head { margin-top: 60px; max-width: 760px; }
.legend { font-size: 0.75rem !important; }
.legend b { color: var(--text); }
.tgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 10px; margin-top: 14px; align-items: start; }
.tcard { padding: 14px 16px 10px; border: 1px solid var(--line-2); background: var(--panel); }
.tnum { margin: 0 0 4px; }
.tcard h3 { margin: 0 0 8px; font-size: 1rem; }
.tcard .top { margin: 0 0 8px; padding: 0; list-style: none; }
.tcard .top li { position: relative; margin: 0 0 6px; padding-left: 2.4ch; font-size: 0.8125rem; line-height: 1.45; color: var(--text); }
.tcard .top li::before { content: '+'; position: absolute; left: 0; color: var(--text-3); }
.tcard .top li.star::before { content: '★'; color: var(--text); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.tcard details { border-top: 1px solid var(--line); padding-top: 8px; }
.tcard summary { cursor: pointer; list-style: none; font-size: 0.6875rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-2); }
.tcard summary::-webkit-details-marker { display: none; }
.tcard summary::before { content: '+ '; color: var(--text); }
.tcard details[open] summary::before { content: '− '; }
.tcard summary:hover { color: var(--text); }
.tcard h4 { margin: 12px 0 4px; font-size: 0.5625rem; font-weight: 400; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-3); }
.tcard details ul { margin: 6px 0 0; padding: 0; list-style: none; }
.tcard details li { margin: 0 0 5px; font-size: 0.6875rem; line-height: 1.55; color: var(--text-2); }
.w { display: inline-block; padding: 0 4px; border: 1px solid var(--line-3); font-size: 0.5625rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text); vertical-align: 0.1em; }
.credit { margin: 18px 0 0 !important; font-size: 0.6875rem !important; color: var(--text-3) !important; }
.ask { --bc: var(--text); --bs: 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px; margin-top: 32px; padding: 26px 28px; background-color: #0d0d0d; box-shadow: inset 0 0 0 1px var(--line-2); }
.ask > div:first-child { flex: 1 1 360px; }
.fp .ask h2 { margin: 0 0 6px; font-size: clamp(1.25rem, 2.2vw, 1.625rem); }
.ask p { margin: 0; color: var(--text); font-size: 0.875rem; }
.ask-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.lenny { font-family: system-ui, sans-serif; font-size: 1.15em; white-space: nowrap; }
.sp--wide .cta { margin-top: 20px; padding: 18px 20px; }
@media (max-width: 900px) {
  .fp-hero { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  .feat { grid-template-columns: minmax(0, 1fr); gap: 18px; margin-top: 40px; }
  .feat:nth-of-type(even) .feat-media { order: 0; }
  .facts { grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 22px; }
}
@media (max-width: 560px) {
  .stage { padding: 0 14% 40px 0; }
  .stage .phone { width: 36%; }
  .pair { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .trio { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .phone .screen { padding: 4px; border-radius: 16px; }
  .phone .screen > img, .phone .screen > video { border-radius: 12px; }
  .tgrid { grid-template-columns: minmax(0, 1fr); }
}`
