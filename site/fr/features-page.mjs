/* The features page (/features): what pawbs does, shown rather than told. A short hero, five themed
   sections with screenshots and short looping clips (public/site/features/, captured on e926), then
   every feature as theme cards: each theme's highlights first, the rest folded under them
   (site/features.mjs). Plain HTML like the other pages (scripts/site-pages.mjs): the folded lists
   are <details>, read whole by crawlers; clips loop muted, and with reduced motion their still shows
   instead. Facts must match the app, as on every page. */
import { featureIndex } from './features.mjs'
import { clipsWith, css, featureCount, featureData, img, phone, themeGrid, win, M } from '../features-common.mjs'

const count = featureCount(featureIndex)

/* The clips, for the page and its structured data (VideoObject). */
const { clips, clip } = clipsWith({
  zoom: { name: 'Zoomer dans une image à la molette de la souris', text: 'La molette de la souris plonge en douceur dans un paysage autour du pointeur, puis en ressort, dans la galerie de pawbs sur un ordinateur.' },
  feed: { name: 'Le Fil sur un téléphone', text: 'La disposition Fil de pawbs sur un téléphone Android : un post par écran, qui se cale en place à chaque glissement du doigt.' },
  'swipe-zoom': { name: 'Glisser d’un post à l’autre et zoomer d’un double appui sur un téléphone', text: 'Passage d’un post à l’autre d’un glissement du doigt dans la galerie de pawbs sur un téléphone, puis un double appui qui zoome dans l’image.' },
  unlock: { name: 'Le camouflage en calculatrice qui ouvre pawbs', text: 'pawbs installé en calculatrice : elle calcule pour de vrai (12 + 3 = 15), et le code suivi de = ouvre pawbs.' },
  notes: { name: 'Le camouflage en bloc-notes qui ouvre pawbs', text: 'pawbs installé en bloc-notes : une liste de notes ordinaire, et une nouvelle note dont la première ligne est le mot secret ouvre pawbs.' },
  timer: { name: 'Le camouflage en minuteur qui ouvre pawbs', text: 'pawbs installé en minuteur : réglé sur le code en minutes et secondes (13:57) puis lancé, il ouvre pawbs.' },
})

/* The stills named in the structured data (screenshot), and their descriptions. */
const alt = {
  search: 'Résultats de recherche dans pawbs sur un ordinateur : une grille d’images de renards, avec la barre Affiner au-dessus.',
  autocomplete: 'L’autocomplétion des tags dans pawbs : des suggestions avec leur catégorie et leur nombre de posts.',
  following: 'La page Suivis de pawbs : les tags et recherches suivis avec leur nombre de nouveaux posts, et un seul flux de leurs posts les plus récents.',
  'phone-touch': 'Les paramètres tactiles de pawbs sur un téléphone : double appui, main, glissements, doigt maintenu pour lire à 2×.',
}

/* Each theme's card: its highlights (★: what sets pawbs apart), the full list folded under them. */
const cards = [
  ['search', 'Recherche', ['★ Des recherches pointues sans apprendre la syntaxe', 'Des suggestions au fil de la saisie', 'Retrouvez des œuvres plus anciennes par date']],
  ['gallery', 'Galerie et vidéo', ['★ Les posts suivants prêts avant vous', 'À l’aise sur toutes les tailles d’écran', 'Un vrai lecteur vidéo']],
  ['phone', 'Sur téléphone et tablette', ['Un fil en plein écran', 'Des gestes réglés à votre façon', 'Main gauche ou main droite, au choix']],
  ['desktop', 'Sur ordinateur', ['Tout au clavier', 'Un zoom fluide à la molette', 'Plein de posts sélectionnés d’un coup']],
  ['following', 'Suivis', ['Les nouveaux posts de vos artistes et tags préférés, comptés', '★ Synchronisé avec vos suivis e621', 'Importez vos suivis depuis une autre application']],
  ['keep', 'Favoris, collections, pools', ['Des favoris, avec ou sans compte', '★ Des BD qui retiennent votre page', 'Vos propres collections']],
  ['privacy', 'Confidentialité et sécurité', ['★ Entièrement chiffré, déverrouillé par votre empreinte digitale', '★ Aucune trace dans l’historique du navigateur, si vous le souhaitez', '★ Camouflé en calculatrice, bloc-notes ou minuteur']],
  ['blacklist', 'Liste noire', ['La même liste noire que sur e621', 'Synchronisée avec votre compte', 'Ne voyez que ce que vous voulez voir']],
  ['app', 'Application installable', ['★ Sur iPhone aussi, sans boutique d’applications', 'Démarre même hors ligne', 'Se met à jour toute seule']],
  ['sync', 'Transfert et sauvegarde', ['★ Passez à un nouveau téléphone avec un code QR', 'Des sauvegardes, protégées par mot de passe si vous le souhaitez']],
  ['accounts', 'Comptes et sites', ['Aucun compte nécessaire', 'Votre clé API, jamais votre mot de passe', 'Basculez entre e621 et e926']],
  ['speed', 'Performances', ['S’adapte aux connexions lentes', 'Économe en données', 'Retour en arrière instantané']],
  ['history', 'Historique', ['Retrouvez ce post vu hier', 'Masquez ce que vous avez déjà vu']],
  ['settings', 'Apparence et paramètres', ['Plein de paramètres, de bons choix par défaut', 'Des effets que vous pouvez désactiver', 'Adapté aux lecteurs d’écran']],
  ['open', 'Libre et indépendant', ['★ Gratuit, sans publicité, open source', 'Hébergez votre propre copie']],
]
const grid = themeGrid(cards, featureIndex, {
  where: { pc: 'PC', phone: 'Téléphone' },
  standout: 'Point fort : ',
  features: (n) => `${n} fonctionnalités`,
  allFeatures: (n) => `Toutes les ${n} fonctionnalités`,
})
const hero = `  <section class="fp-hero" aria-labelledby="fp-title">
    <div>
      <h1 id="fp-title">Parcourez e621 et e926 vite et en privé, à pas de velours</h1>
      <p class="lede">Trouvez des œuvres en un clin d’œil, suivez vos artistes préférés, lisez des BD et gardez tout pour vous, dans une application rapide, soignée et réglée à votre façon. Gratuit, aucun compte nécessaire.</p>
      <div class="fp-actions">
        <a class="rv-btn rv-btn--primary" href="/">Ouvrir pawbs</a>
        <a class="rv-btn" href="/install">L’installer</a>
        <a class="rv-btn" href="#all">Toutes les ${count} fonctionnalités</a>
      </div>
    </div>
    <div class="stage">
      ${win('pawbs.app // recherche', img('search', 1440, 900, alt.search, true))}
      ${phone(clip('feed'))}
    </div>
  </section>`

const body = `
<div class="fp">
<ul class="facts" aria-label="pawbs en chiffres">
  <li class="rv-brackets"><b>${count}</b><span>fonctionnalités</span></li>
  <li class="rv-brackets"><b>0</b><span>publicité ni traceur</span></li>
  <li class="rv-brackets"><b>7</b><span>plateformes, sans boutique d’applications</span></li>
  <li class="rv-brackets"><b>100 %</b><span>gratuit et open source</span></li>
</ul>

<section class="feat" id="search" aria-labelledby="h-search">
  <div class="feat-copy">
    <p class="kicker rv-label">Recherche</p>
    <h2 id="h-search">Qu’est-ce qui vous tente aujourd’hui ?</h2>
    <p>Des suggestions au fil de la saisie, et un assistant qui compose pour vous les recherches e621 les plus pointues.</p>
    <ul class="ticks">
      <li>Votre liste noire e621 fonctionne ici aussi.</li>
      <li>Affinez en un geste, ou retrouvez des œuvres plus anciennes par date.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('autocomplétion', img('autocomplete', 1100, 493, alt.autocomplete))}
  </div>
</section>

<section class="feat" id="gallery" aria-labelledby="h-gallery">
  <div class="feat-copy">
    <p class="kicker rv-label">Galerie</p>
    <h2 id="h-gallery">Fini l’attente, place à l’exploration</h2>
    <p>Les posts suivants sont prêts avant vous : toute une galerie défile sans accroc.</p>
    <ul class="ticks">
      <li>Images, vidéos et BD dans une seule visionneuse fluide.</li>
      <li>Tags, artiste et commentaires à portée de doigt.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('galerie // zoom molette', clip('zoom'))}
  </div>
</section>

<section class="feat" id="phone" aria-labelledby="h-phone">
  <div class="feat-copy">
    <p class="kicker rv-label">Téléphones</p>
    <h2 id="h-phone">Taillé pour vos pattes</h2>
    <p>Un fil en plein écran, des gestes que vous choisissez vous-même, et les boutons du côté de votre pouce.</p>
    <ul class="ticks">
      <li>Facile à utiliser d’une seule patte <span class="lenny">( ͡° ͜ʖ ͡°)</span></li>
      <li>Sur iPhone et Android, sans boutique d’applications.</li>
      <li>Tout se règle comme vous l’aimez.</li>
    </ul>
  </div>
  <div class="feat-media pair">
    ${phone(clip('swipe-zoom'), 'Glissez pour avancer, double appui pour zoomer')}
    ${phone(img('phone-touch', 600, 1298, alt['phone-touch']), 'Chaque geste, à votre idée')}
  </div>
</section>

<section class="feat" id="following" aria-labelledby="h-following">
  <div class="feat-copy">
    <p class="kicker rv-label">Suivis</p>
    <h2 id="h-following">Ne ratez plus rien de vos artistes préférés</h2>
    <p>Suivez des artistes, des tags ou des recherches entières, et voyez ce qui est nouveau depuis votre dernière visite.</p>
    <ul class="ticks">
      <li>Favoris et collections, avec ou sans compte.</li>
      <li>Les BD reprennent exactement là où vous en étiez.</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('suivis', img('following', 1440, 900, alt.following))}
  </div>
</section>

<section class="feat" id="privacy" aria-labelledby="h-privacy">
  <div class="feat-copy">
    <p class="kicker rv-label">Confidentialité</p>
    <h2 id="h-privacy">Ce qui se passe au terrier reste au terrier</h2>
    <p>Ni publicité ni pistage : juste vous et e621.</p>
    <ul class="ticks">
      <li>Chiffrez toutes vos données, déverrouillées par votre empreinte digitale, votre visage ou un mot de passe.</li>
      <li>Ne laissez aucune trace dans l’historique du navigateur, si vous le souhaitez.</li>
      <li>Ou camouflez-le en calculatrice, bloc-notes ou minuteur.</li>
    </ul>
    <p class="small">Tout sur la <a href="/privacy">confidentialité</a> et la <a href="/security">sécurité</a>.</p>
  </div>
  <div class="feat-media trio">
    ${phone(clip('unlock'), 'Calculatrice : code + =')}
    ${phone(clip('notes'), 'Notes : votre mot')}
    ${phone(clip('timer'), 'Minuteur : votre code')}
  </div>
</section>

<section class="all-head" id="all" aria-labelledby="h-all">
  <p class="kicker rv-label">Tout</p>
  <h2 id="h-all">Toute la panoplie : les ${count} fonctionnalités</h2>
  <p class="legend">L’essentiel d’abord, le reste replié dessous. <b>★</b> signale les points forts.</p>
</section>
<div class="tgrid">
${grid}
</div>
<section class="ask rv-brackets" aria-labelledby="h-ask">
  <div>
    <h2 id="h-ask">Il vous manque quelque chose ? Vous avez trouvé un bug ?</h2>
    <p>Vos idées m’intéressent : envoyez un e-mail ou ouvrez un ticket sur GitHub. Je ne mords pas.</p>
  </div>
  <div class="ask-btns">
    <a class="rv-btn rv-btn--primary" href="mailto:contact@pawbs.app?subject=pawbs%20idea">M’écrire</a>
    <a class="rv-btn" href="https://github.com/pawbs-app/pawbs/issues">Ouvrir un ticket</a>
  </div>
</section>
</div>`

export const featuresPage = {
  slug: 'features',
  nav: 'Fonctionnalités',
  title: 'Fonctionnalités de pawbs, l’app e621 et e926 rapide et privée',
  description: `Les ${count} fonctionnalités de pawbs, l’app e621 et e926 gratuite et privée : autocomplétion des tags, galerie préchargée, fil plein écran, suivis, chiffrement.`,
  updated: '2026-12-13',
  crumb: 'Fonctionnalités',
  wide: true,
  hero,
  body,
  css,
  after: '  <p class="credit">Toutes les images : des posts publiés sur e926 par leurs artistes. Allez les encourager !</p>\n',
  og: { src: `${M}og-features.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: 'pawbs sur un ordinateur, une grille d’images de renards, à côté de pawbs sur un téléphone en disposition Fil.' },
  ...featureData({
    path: '/fr/features',
    featureIndex,
    stills: alt,
    clips,
    description: 'Une visionneuse e621 et e926 gratuite et open source pour téléphone, tablette et ordinateur : recherche rapide, galerie préchargée, tags suivis, lecteur de pools, collections et outils de confidentialité, sans publicité ni pistage.',
  }),
}
