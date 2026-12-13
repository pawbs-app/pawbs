import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import { readdirSync, readFileSync } from 'node:fs'
import pkg from './package.json' with { type: 'json' }
import siteSlugs from './site/slugs.json' with { type: 'json' }
import siteLanguages from './site/languages.json' with { type: 'json' }
import { devSyncRelay } from './deploy/sync-dev'
import disguise from './deploy/disguise.js'

/* The version the app shows and stores: package.json's, or the pre-release label CI gives a build of
   the `beta` branch between releases ("1.16.16-beta.3", APP_VERSION). */
const appVersion = /^\d+\.\d+\.\d+-beta\.\d+$/.test(process.env.APP_VERSION ?? '') ? (process.env.APP_VERSION as string) : pkg.version

/** The production response headers (deploy/headers.conf, used by nginx), so `vite preview` matches. */
function productionHeaders(): Record<string, string> {
  try {
    const conf = readFileSync(new URL('./deploy/headers.conf', import.meta.url), 'utf8')
    return Object.fromEntries([...conf.matchAll(/^\s*add_header\s+(\S+)\s+"([^"]*)"/gm)].map((m) => [m[1], m[2]]))
  } catch {
    return {}
  }
}

/* The static pages (site/pages.mjs, written into dist/ by scripts/site-pages.mjs): /faq serves
   faq.html, /fr/faq fr/faq.html and /fr (a language's home) fr.html. nginx does it with try_files;
   this does it for `npm run preview`. The service worker leaves these addresses to the network
   (navigateFallbackDenylist below), or an installed app would answer them with itself. */
const sitePaths = siteLanguages.map((l) => l.path).filter(Boolean)
const sitePage = new RegExp(`^/(?:(?:${sitePaths.join('|')})(?:/(?:${siteSlugs.join('|')}))?|(?:${siteSlugs.join('|')}))(\\.html|/)?(\\?.*)?$`)
/* Disguises' pages and manifests (/as/<kind>/…, src/services/disguise.ts) for `vite` and `vite
   preview`: the same code nginx runs (deploy/disguise.js), on as.html. */
function disguisePages(): Plugin {
  type Next = () => void
  const serve = async (url: string | undefined, res: import('node:http').ServerResponse, next: Next, template: () => Promise<string>) => {
    const m = url?.match(/^\/as\/([a-z]+)\/(manifest\.webmanifest)?(?:\?(.*))?$/)
    if (!m) return next()
    const query = m[3] ?? ''
    const body = m[2] ? disguise.manifestFor(m[1], query) : disguise.pageFor(await template(), m[1], query)
    if (!body) return next()
    res.setHeader('Content-Type', m[2] ? 'application/manifest+json' : 'text/html; charset=utf-8')
    res.setHeader('Cache-Control', 'no-cache')
    res.end(typeof body === 'string' ? body : JSON.stringify(body))
  }
  return {
    name: 'disguise-pages',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void serve(req.url, res, next, () => server.transformIndexHtml(req.url ?? '/', readFileSync(new URL('./as.html', import.meta.url), 'utf8')))
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void serve(req.url, res, next, async () => readFileSync(new URL('./dist/as.html', import.meta.url), 'utf8'))
      })
    },
  }
}
function sitePagesPreview(): Plugin {
  return {
    name: 'site-pages-preview',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const m = req.url?.match(/^\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?(\?.*)?$/)
        const page = m && (m[2] ? sitePaths.includes(m[1]) && siteSlugs.includes(m[2]) : siteSlugs.includes(m[1]) || sitePaths.includes(m[1]))
        if (page) req.url = `/${m[1]}${m[2] ? `/${m[2]}` : ''}.html${m[3] ?? ''}`
        next()
      })
    },
  }
}

// Relative base so the build can be served from any folder of any static host.
/* Message keys (src/i18n): readable names in the code ("pages.history.remove"), a short code each
   in a production build, the same in every catalog and every use, so the names add no weight. A key
   put together at run time cannot be seen here and stops the build; so does a whole key left over. */
function shortMessageKeys(): Plugin {
  const dir = fileURLToPath(new URL('./src/i18n/en/', import.meta.url))
  const codes = new Map<string, string>()
  let keyLiteral = /$^/g
  let builtKey = /$^/
  return {
    name: 'short-message-keys',
    apply: 'build',
    enforce: 'post',
    buildStart() {
      codes.clear()
      for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts')).sort())
        for (const m of readFileSync(dir + file, 'utf8').matchAll(/^\s*'([a-z]\w*\.[\w.]+)'\s*:/gm)) if (!codes.has(m[1])) codes.set(m[1], codes.size.toString(36))
      const prefixes = [...new Set([...codes.keys()].map((k) => k.split('.')[0]))].join('|')
      keyLiteral = new RegExp(String.raw`(['"\`])((?:${prefixes})\.[\w.]+)\1`, 'g')
      builtKey = new RegExp(String.raw`['"\`](?:${prefixes})\.[\w.]*\$\{`)
    },
    transform(code, id) {
      if (!/[\\/]src[\\/]/.test(id) || id.includes('node_modules')) return null
      if (builtKey.test(code)) this.error(`a message key put together at run time: ${id}`)
      let changed = false
      const out = code.replace(keyLiteral, (all, quote: string, key: string) => {
        const code_ = codes.get(key)
        if (!code_) return all
        changed = true
        return quote + code_ + quote
      })
      return changed ? { code: out, map: null } : null
    },
    generateBundle(_, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue
        const left = [...chunk.code.matchAll(keyLiteral)].map((m) => m[2]).filter((k) => codes.has(k))
        if (left.length) this.error(`message keys left whole in ${chunk.fileName}: ${left.slice(0, 5).join(', ')}`)
      }
    },
  }
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    // The commit the image was built from (CI passes BUILD_REF), shown in Settings › About; empty in
    // a local build.
    __BUILD_REF__: JSON.stringify(/^[0-9a-f]{7,40}$/.test(process.env.BUILD_REF ?? '') ? process.env.BUILD_REF : ''),
  },
  preview: {
    headers: productionHeaders(),
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    // One stylesheet: the first screen otherwise waited on about ten small ones, each blocking the
    // first paint (Lighthouse "render-blocking requests"). All of it is ~15 KB compressed.
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      // The app's page (its entry assets/index-….js), and a disguise's (as.html, src/disguise.ts): its
      // decoy, and the app only once unlocked, from the files index.html names.
      input: { index: fileURLToPath(new URL('./index.html', import.meta.url)), as: fileURLToPath(new URL('./as.html', import.meta.url)) },
      output: {
        // Each decoy (src/decoys/) its own file, named so the service worker leaves them out of what
        // it stores ahead (only the one in use is kept, once used). The interface's text (src/i18n:
        // another language's catalogs, the disguises' words the app also starts with) is named apart
        // from them, so it is stored ahead with the app.
        chunkFileNames: (c) => {
          const facade = c.facadeModuleId ?? ''
          if (/[\\/]src[\\/]decoys[\\/]/.test(facade)) return 'assets/decoy-[name]-[hash].js'
          const lang = /[\\/]src[\\/]i18n[\\/]([\w-]+)[\\/][\w-]+\.ts$/.exec(facade)
          if (lang) return `assets/i18n-${lang[1]}-[name]-[hash].js`
          if (c.moduleIds.some((id) => /[\\/]src[\\/]i18n[\\/]decoy\.ts$/.test(id))) return 'assets/i18n-decoy-[hash].js'
          if (c.moduleIds.length && c.moduleIds.every((id) => /[\\/]src[\\/]i18n[\\/]/.test(id))) return 'assets/i18n-[name]-[hash].js'
          return 'assets/[name]-[hash].js'
        },
      },
    },
  },
  plugins: [
    vue(),
    shortMessageKeys(),
    // index.html's structured data: the version and the day of the build.
    {
      name: 'html-version',
      transformIndexHtml: (html: string) =>
        html.replaceAll('{{APP_VERSION}}', appVersion).replaceAll('{{BUILD_DATE}}', new Date().toISOString().slice(0, 10)),
    },
    // The device transfer relay for local runs (nginx runs deploy/sync.js in production).
    devSyncRelay(),
    disguisePages(),
    sitePagesPreview(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/paw.svg', 'icons/paw-180.png', 'favicon.ico'],
      manifest: {
        id: './',
        // The public name (the project itself is NgGallery).
        name: 'pawbs',
        short_name: 'pawbs',
        description: 'Fast, private viewer for e621 and e926: tag search, pools, followed tags, favourites. Installable, opens offline, no tracking or ads.',
        lang: 'en',
        start_url: './',
        scope: './',
        display: 'standalone',
        display_override: ['window-controls-overlay', 'standalone'],
        orientation: 'any',
        // Near-black rather than #000000 (1/255 apart: the system bars still look black). Some
        // Android browsers treat a pure black theme colour as unset and fall back to a grey bar.
        background_color: '#010101',
        theme_color: '#010101',
        categories: ['entertainment', 'photo'],
        icons: [
          // icons/: renamed whenever the icon changes (see scripts/make-icons.mjs).
          { src: 'icons/paw-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/paw-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/paw-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/paw.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
        // Long-press menu of the installed app (Android, Windows, ChromeOS).
        shortcuts: [
          { name: 'Search', url: './#/posts', description: 'Latest posts and tag search' },
          { name: 'Popular', url: './#/popular', description: 'Popular posts today' },
          { name: 'Favourites', url: './#/favorites', description: 'Your favourites' },
          { name: 'Following', url: './#/following', description: 'New posts in the tags you follow' },
        ],
        // The installed app in the system's share sheet (Android, Chromium browsers): a link shared from
        // another app opens here (App.vue: shared links). Nothing goes through the server.
        // Posted (to the service worker, public/share-target.js), not sent in the address: a shared
        // link leaves nothing in the browser's history.
        share_target: {
          action: './share-target',
          method: 'POST',
          enctype: 'application/x-www-form-urlencoded',
          params: { title: 'title', text: 'text', url: 'url' },
        },
      },
      workbox: {
        // The app shell is precached; everything from the site's API and file host stays live.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,txt}'],
        // The link preview picture is for other sites (social networks, chat apps), not the app; a
        // disguise's page, decoys and icons only for a disguise, kept once used (runtimeCaching).
        globIgnores: ['**/og-image.png', 'as.html', 'as/**', 'assets/decoy-*.js', 'assets/as-*.js'],
        navigateFallback: 'index.html',
        // The relay's addresses and the check page (deploy/check/) are the server's, never the app's:
        // opened in the browser (to pass the CDN's check), they must reach the network. Workbox matches
        // these against the path and the query: an address with "/sync/" in its query passes too.
        navigateFallbackDenylist: [/\/sync\//, /^[^?]*\/check($|\?)/, sitePage, /^\/as\//],
        // Only the app's own addresses: the root and single names without a file extension. An address
        // with a folder in it (served the app there, its relative files were missing and the loader
        // turned for good) or a file (/sitemap.xml, /llms-full.txt, /.well-known/…) goes to the server.
        navigateFallbackAllowlist: [/^\/[^/?.]*(\?.*)?$/],
        cleanupOutdatedCaches: true,
        // A new version activates at once and takes over open pages, which then reload on it.
        skipWaiting: true,
        clientsClaim: true,
        // A disguise (src/services/disguise.ts): its page from the server, kept for a start offline;
        // its decoy, its entry and its icons, kept once used.
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => request.mode === 'navigate' && url.pathname.startsWith('/as/'),
            handler: 'NetworkFirst',
            options: { cacheName: 'disguise-pages', networkTimeoutSeconds: 4, expiration: { maxEntries: 8 } },
          },
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/as/') || /^\/assets\/(decoy-|as-)/.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'disguise-files', expiration: { maxEntries: 40 } },
          },
        ],
        // Links shared from other apps (the manifest's share_target, posted): public/share-target.js.
        importScripts: ['share-target.js'],
      },
      devOptions: { enabled: false },
    }),
  ],
})
