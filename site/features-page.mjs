/* The features page (/features): what pawbs does, shown rather than told. A short hero, five themed
   sections with screenshots and short looping clips (public/site/features/, captured on e926), then
   every feature as theme cards: each theme's highlights first, the rest folded under them
   (site/features.mjs). Plain HTML like the other pages (scripts/site-pages.mjs): the folded lists
   are <details>, read whole by crawlers; clips loop muted, and with reduced motion their still shows
   instead. Facts must match the app, as on every page. */
import { featureIndex } from './features.mjs'
import { clipsWith, css, featureCount, featureData, img, phone, themeGrid, win, M } from './features-common.mjs'

const count = featureCount(featureIndex)

/* The clips, for the page and its structured data (VideoObject). */
const { clips, clip } = clipsWith({
  zoom: { name: 'Zooming into a picture with the mouse wheel', text: 'The mouse wheel glides into a landscape around the pointer, then back out, in the pawbs gallery on a computer.' },
  feed: { name: 'The Feed on a phone', text: 'The Feed layout of pawbs on an Android phone: one post a screen, snapping into place with each swipe.' },
  'swipe-zoom': { name: 'Swiping and double-tap zoom on a phone', text: 'Swiping from post to post in the pawbs gallery on a phone, then a double tap zooming into the picture.' },
  unlock: { name: 'The calculator disguise opening pawbs', text: 'pawbs installed as a calculator: it works as one (12 + 3 = 15), and the code followed by = opens pawbs.' },
  notes: { name: 'The notes disguise opening pawbs', text: 'pawbs installed as a notes app: an ordinary list of notes, and a new note whose first line is the secret word opens pawbs.' },
  timer: { name: 'The timer disguise opening pawbs', text: 'pawbs installed as a timer: set to the code as minutes and seconds (13:57) and started, it opens pawbs.' },
})

/* The stills named in the structured data (screenshot), and their descriptions. */
const alt = {
  search: 'Search results in pawbs on a computer: a grid of fox pictures with the refine bar above.',
  autocomplete: 'Tag autocomplete in pawbs: suggestions with their category and post count.',
  following: 'The Following page in pawbs: followed tags and searches with new-post counts and one stream of their newest posts.',
  'phone-touch': 'Touch settings of pawbs on a phone: double tap, hand, swipes, hold for 2×.',
}

/* Each theme's card: its highlights (★: what sets pawbs apart), the full list folded under them. */
const cards = [
  ['search', 'Search', ['★ Tricky searches without learning the syntax', 'Suggestions as you type', 'Dig up older art by date']],
  ['gallery', 'Gallery and video', ['★ The next posts ready before you are', 'Comfortable on any screen size', 'A proper video player']],
  ['phone', 'On phones and tablets', ['A full-screen feed', 'Gestures set your way', 'Left- or right-pawed']],
  ['desktop', 'On computers', ['Browse from the keyboard', 'Smooth zoom with the wheel', 'Select lots of posts at once']],
  ['following', 'Following', ['New posts from your faves, counted', '★ Syncs with your e621 follows', 'Bring your follows from another app']],
  ['keep', 'Favourites, collections, pools', ['Favourites, account or not', '★ Comics that remember your page', 'Collections of your own']],
  ['privacy', 'Privacy and security', ['★ Fully encrypted, unlocked with your fingerprint', '★ No browser history, if you like', '★ Hides as a calculator, notes app or timer']],
  ['blacklist', 'Blacklist', ['The same blacklist as on e621', 'Kept in step with your account', 'Only see what you want to see']],
  ['app', 'Installable app', ['★ On iPhone too, no app store', 'Starts even offline', 'Keeps itself up to date']],
  ['sync', 'Transfer and backup', ['★ Move to a new phone with a QR code', 'Backups, password-protected if you like']],
  ['accounts', 'Accounts and sites', ['No account needed', 'Your API key, never your password', 'Switch between e621 and e926']],
  ['speed', 'Performance', ['Adapts to slow connections', 'Easy on your data', 'Back is instant']],
  ['history', 'History', ['Find that post you saw yesterday', 'Hide what you’ve already seen']],
  ['settings', 'Look and settings', ['Lots of settings, sensible defaults', 'Effects you can turn off', 'Screen-reader friendly']],
  ['open', 'Open and independent', ['★ Free, no ads, open source', 'Run your own copy']],
]
const grid = themeGrid(cards, featureIndex, {
  where: { pc: 'PC', phone: 'Phone' },
  standout: 'Standout: ',
  features: (n) => `${n} features`,
  allFeatures: (n) => `All ${n} features`,
})
const hero = `  <section class="fp-hero" aria-labelledby="fp-title">
    <div>
      <h1 id="fp-title">Fast, private e621 and e926 browsing, made for paws</h1>
      <p class="lede">Find art fast, follow your favourite artists, read comics and keep it all private, in an app that’s quick, polished and set up your way. Free, no account needed.</p>
      <div class="fp-actions">
        <a class="rv-btn rv-btn--primary" href="/">Open pawbs</a>
        <a class="rv-btn" href="/install">Install it</a>
        <a class="rv-btn" href="#all">All ${count} features</a>
      </div>
    </div>
    <div class="stage">
      ${win('pawbs.app // search', img('search', 1440, 900, alt.search, true))}
      ${phone(clip('feed'))}
    </div>
  </section>`

const body = `
<div class="fp">
<ul class="facts" aria-label="pawbs in numbers">
  <li class="rv-brackets"><b>${count}</b><span>features</span></li>
  <li class="rv-brackets"><b>0</b><span>ads or trackers</span></li>
  <li class="rv-brackets"><b>7</b><span>platforms, no app store</span></li>
  <li class="rv-brackets"><b>100%</b><span>free and open source</span></li>
</ul>

<section class="feat" id="search" aria-labelledby="h-search">
  <div class="feat-copy">
    <p class="kicker rv-label">Search</p>
    <h2 id="h-search">What’s on the menu today?</h2>
    <p>Suggestions as you type, and a helper that builds e621’s trickier searches for you.</p>
    <ul class="ticks">
      <li>Your e621 blacklist works here too.</li>
      <li>Narrow things down in a tap, or dig up older art by date.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('autocomplete', img('autocomplete', 1100, 493, alt.autocomplete))}
  </div>
</section>

<section class="feat" id="gallery" aria-labelledby="h-gallery">
  <div class="feat-copy">
    <p class="kicker rv-label">Gallery</p>
    <h2 id="h-gallery">No waiting, just browsing</h2>
    <p>The next posts are ready before you are, so a whole gallery just flows.</p>
    <ul class="ticks">
      <li>Pictures, videos and comics in one smooth viewer.</li>
      <li>Tags, artist and comments one tap away.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('gallery // wheel zoom', clip('zoom'))}
  </div>
</section>

<section class="feat" id="phone" aria-labelledby="h-phone">
  <div class="feat-copy">
    <p class="kicker rv-label">Phones</p>
    <h2 id="h-phone">Feels right in your paws</h2>
    <p>A full-screen feed, gestures you pick yourself, and buttons on your thumb’s side.</p>
    <ul class="ticks">
      <li>Easy to use one-pawed <span class="lenny">( ͡° ͜ʖ ͡°)</span></li>
      <li>On iPhone and Android, no app store needed.</li>
      <li>Set it up just how you like it.</li>
    </ul>
  </div>
  <div class="feat-media pair">
    ${phone(clip('swipe-zoom'), 'Swipe through, tap twice to zoom')}
    ${phone(img('phone-touch', 600, 1298, alt['phone-touch']), 'Every gesture, your call')}
  </div>
</section>

<section class="feat" id="following" aria-labelledby="h-following">
  <div class="feat-copy">
    <p class="kicker rv-label">Following</p>
    <h2 id="h-following">Never miss new art from your faves</h2>
    <p>Follow artists, tags or whole searches, and see what’s new since your last visit.</p>
    <ul class="ticks">
      <li>Favourites and collections, with or without an account.</li>
      <li>Comics pick up right where you left off.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('following', img('following', 1440, 900, alt.following))}
  </div>
</section>

<section class="feat" id="privacy" aria-labelledby="h-privacy">
  <div class="feat-copy">
    <p class="kicker rv-label">Privacy</p>
    <h2 id="h-privacy">What happens in the den stays in the den</h2>
    <p>No ads, no tracking: just you and e621.</p>
    <ul class="ticks">
      <li>Encrypt all your data, unlocked with your fingerprint, face or a password.</li>
      <li>Leave no trace in your browser history, if you like.</li>
      <li>Or hide it as a calculator, notes app or timer.</li>
    </ul>
    <p class="small"><a href="/privacy">Privacy</a> and <a href="/security">security</a> in detail.</p>
  </div>
  <div class="feat-media trio">
    ${phone(clip('unlock'), 'Calculator: code + =')}
    ${phone(clip('notes'), 'Notes: your word')}
    ${phone(clip('timer'), 'Timer: your code')}
  </div>
</section>

<section class="all-head" id="all" aria-labelledby="h-all">
  <p class="kicker rv-label">Everything</p>
  <h2 id="h-all">The whole pack: all ${count} features</h2>
  <p class="legend">Best bits first, the rest folded under. <b>★</b> marks the standouts.</p>
</section>
<div class="tgrid">
${grid}
</div>
<section class="ask rv-brackets" aria-labelledby="h-ask">
  <div>
    <h2 id="h-ask">Missing something? Found a bug?</h2>
    <p>I’d love to hear your ideas: send an email or open an issue on GitHub. I don’t bite.</p>
  </div>
  <div class="ask-btns">
    <a class="rv-btn rv-btn--primary" href="mailto:contact@pawbs.app?subject=pawbs%20idea">Email me</a>
    <a class="rv-btn" href="https://github.com/pawbs-app/pawbs/issues">Open an issue</a>
  </div>
</section>
</div>`

export const featuresPage = {
  slug: 'features',
  nav: 'Features',
  title: 'pawbs features: a fast, private e621 & e926 app for phone and PC',
  description: `All ${count} features of pawbs, the free, private e621 and e926 app: tag autocomplete, a gallery that loads ahead, a swipeable feed, follows and encryption.`,
  updated: '2026-12-13',
  crumb: 'Features',
  wide: true,
  hero,
  body,
  css,
  after: '  <p class="credit">All art: posts on e926, by their artists. Go give them some love.</p>\n',
  og: { src: `${M}og-features.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: 'pawbs on a computer, a grid of fox pictures, beside pawbs on a phone in its Feed layout.' },
  ...featureData({
    path: '/features',
    featureIndex,
    stills: alt,
    clips,
    description: 'A free, open-source e621 and e926 viewer for phones, tablets and computers: fast search, a preloading gallery, followed tags, a pool reader, collections and privacy tools, with no ads and no tracking.',
  }),
}
