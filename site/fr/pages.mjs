/* The static pages of pawbs.app (features, install, FAQ…), turned into dist/<slug>.html after each build
   by scripts/site-pages.mjs, in the app's look. Plain HTML, no script: every crawler reads them whole.
   The slugs are also in site/slugs.json (nginx and the service worker leave these addresses to the
   server). Body HTML uses the classes of the page stylesheet in scripts/site-pages.mjs: `cards`/`card`,
   `steps`, `list`, `note`, `kbd`. Facts here must match the app: check the README when it changes.
   `updated` is the day a page's text last changed (its dateModified, and its lastmod in the sitemap):
   change it with the text, not with every build. `top: false` keeps a page out of the title bar's
   links (the footer lists every page). */

import { featuresPage } from './features-page.mjs'

/** FAQ: shown on /faq and given to search engines as FAQPage data. Answers are HTML. */
export const faq = [
  {
    group: 'L’essentiel',
    items: [
      ['Qu’est-ce que pawbs ?', 'pawbs est une visionneuse gratuite pour e621 et e926 qui fonctionne dans votre navigateur. C’est une façon plus rapide et plus claire de rechercher, parcourir et suivre des posts et de garder vos favoris, sur téléphone comme sur ordinateur, et pawbs s’installe comme une application.'],
      ['Qu’est-ce qu’e621 ?', 'e621 est une vaste archive d’art furry, un « booru » : images, animations et BD, que sa communauté décrit par des tags. C’est un site pour adultes, réservé aux personnes de 18 ans et plus. e926 en est la version tout public.'],
      ['pawbs est-il une interface alternative pour e621 ?', 'Oui. pawbs est une autre interface pour les mêmes posts, tags, pools et comptes. Il n’héberge et ne copie rien : ce que vous faites avec un compte, comme les favoris, les votes et les sets, se passe sur e621 même.'],
      ['pawbs a-t-il un lien avec e621 ?', 'Non. pawbs est un client indépendant et non officiel. Il communique avec e621 et e926 par leur API publique, dans le respect de leurs limites de requêtes, et s’identifie dans chaque requête.'],
      ['pawbs est-il gratuit ? Y a-t-il de la publicité ?', 'pawbs est gratuit, sans publicité, sans formule payante et sans pistage.'],
      ['pawbs est-il open source ?', 'Oui. pawbs est un logiciel libre sous licence GNU AGPL-3.0. Son code source est sur <a href="https://github.com/pawbs-app/pawbs">GitHub</a>, miroir du dépôt <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a> où chaque version est compilée et testée. Tout le monde peut le lire, vérifier comment il traite les données ou faire tourner sa propre copie.'],
      ['Qu’est-ce qu’e926 ?', 'e926 est la version tout public d’e621 : le même site et les mêmes comptes, avec uniquement les posts classés sûrs. pawbs fonctionne avec les deux ; voir <a href="/e926">pawbs pour e926</a>.'],
    ],
  },
  {
    group: 'Compte et confidentialité',
    items: [
      ['Faut-il un compte e621 ?', 'Non, vous pouvez naviguer en invité. Connectez-vous pour voir vos favoris et vos sets e621, voter et récupérer votre liste noire.'],
      ['Comment se connecter ? Pourquoi une clé API ?', 'pawbs demande votre nom d’utilisateur e621 et une clé API. Créez-en une sur e621, dans les <a href="https://e621.net/api_keys">clés API</a> de votre compte : nommez-la « pawbs », laissez-lui une date d’expiration et collez-la dans pawbs. Une clé ne fonctionne que par l’API (elle ne permet pas de se connecter au site) et vous pouvez la supprimer à tout moment : pawbs n’a donc jamais besoin de votre mot de passe.'],
      ['Où ma clé API est-elle conservée ?', 'Dans le stockage de ce navigateur, sur votre appareil, et chiffrée avec votre mot de passe ou votre clé d’accès si vous activez le chiffrement (Paramètres › Confidentialité). Elle n’est envoyée qu’à e621 ou e926, dans l’en-tête des requêtes qui en ont besoin, jamais à pawbs.'],
      ['Est-il sûr de se connecter à pawbs ?', 'pawbs ne demande jamais votre mot de passe, garde votre clé API sur votre appareil et n’exécute aucun autre code que le sien, que tout le monde peut lire. Donnez-lui sa propre clé, avec une date d’expiration : e621 indique quand elle a servi pour la dernière fois, et la supprimer arrête pawbs aussitôt. La <a href="/security">page Sécurité</a> détaille chaque point et comment le vérifier.'],
      ['pawbs voit-il ce que je consulte ?', 'Non. Les recherches et les images vont directement de votre navigateur à e621 ou e926. Le serveur de pawbs ne fait que fournir l’application elle-même et, quand vous vous en servez, relayer un transfert chiffré de bout en bout entre vos appareils. Lisez la <a href="/privacy">page Confidentialité</a>.'],
      ['Puis-je verrouiller ou chiffrer pawbs ?', 'Oui. Activez le chiffrement dans Paramètres › Confidentialité : tout ce que pawbs garde sur votre appareil (favoris, historique, suivis, recherches, paramètres et identifiants) est chiffré, et s’ouvre avec une clé d’accès (votre empreinte digitale, votre visage ou votre code PIN, si le navigateur le permet) ou un mot de passe. pawbs se reverrouille au bout d’un moment d’inactivité, et un code de récupération prend le relais en cas de perte de la clé d’accès ou du mot de passe.'],
      ['pawbs laisse-t-il des traces dans l’historique de mon navigateur ?', 'Pas si vous ne le voulez pas. Activez « Ne laisser aucune trace dans l’historique du navigateur » (Paramètres › Confidentialité ; activé par défaut dans l’application installée) : l’adresse et le titre de l’onglet restent les mêmes quelle que soit la page ouverte, si bien qu’aucune recherche, aucun tag ni aucun post n’apparaît dans l’historique ou dans les suggestions de la barre d’adresse. Une session privée garde aussi vides l’historique propre à pawbs, les posts vus et les recherches récentes, jusqu’à ce que vous la désactiviez.'],
    ],
  },
  {
    group: 'Utiliser pawbs',
    items: [
      ['Ma liste noire e621 fonctionne-t-elle ?', 'Oui. À la connexion, la liste noire de votre compte est importée (si vous n’en avez pas encore écrit une dans pawbs). Vous pouvez la modifier dans Paramètres › Liste noire, dans le même langage de recherche, et choisir de masquer ou de voiler ce qu’elle attrape.'],
      ['Puis-je voir mes favoris e621 ?', 'Oui, avec un compte. pawbs garde aussi ses propres favoris sur votre appareil, utilisables sans compte. Il peut les synchroniser avec vos favoris e621, ou importer ces derniers.'],
      ['Puis-je lire les BD et les pools d’e621 ?', 'Oui. Sur e621, les BD sont des pools. pawbs affiche un pool dans l’ordre, en grille, dans la galerie ou en un seul long défilement, et retient où vous en étiez dans chacun. Voir le <a href="/pools">lecteur de pools</a>.'],
      ['Puis-je faire défiler les posts un par un, comme un fil de réseau social ?', 'Oui. Choisissez la disposition Fil sur n’importe quelle page de posts : chaque post occupe l’écran et se cale en place au défilement, et les vidéos se lancent à mesure qu’elles arrivent (sans le son tant que vous ne l’activez pas). Un double appui ajoute aux favoris ou vote, avec les boutons du côté de la main de votre choix. Cela marche aussi sur ordinateur.'],
      ['Y a-t-il un diaporama ?', 'Oui. Appuyez sur P dans la galerie : les images restent quelques secondes, les vidéos sont lues jusqu’au bout, et l’écran reste allumé.'],
      ['pawbs lit-il les vidéos ?', 'Oui, en WebM et MP4, dans la définition la plus proche de la taille de votre écran, avec une barre de lecture à faire glisser, l’avance image par image et une boucle A-B. Les posts Flash sont écartés par défaut (Paramètres › Navigation).'],
      ['pawbs fonctionne-t-il hors ligne ?', 'L’application elle-même démarre sans connexion. Les posts et les images en ont besoin, puisqu’ils viennent d’e621 ou d’e926.'],
      ['Puis-je utiliser plusieurs sites ou comptes ?', 'Oui. Ajoutez e621, e926 ou un autre site compatible, chacun avec son propre compte si vous le souhaitez, et passez de l’un à l’autre depuis la barre de titre.'],
      ['pawbs fonctionne-t-il avec d’autres boorus ?', 'pawbs fonctionne avec les sites qui offrent la même API qu’e621 (la famille /posts.json). Saisissez l’adresse du site sur le premier écran et pawbs la vérifie.'],
    ],
  },
  {
    group: 'Appareils',
    items: [
      ['Existe-t-il une application e621 pour iPhone ou Android ?', 'pawbs en est une, sous forme d’application web progressive (PWA) : ouvrez pawbs.app et ajoutez-le à votre écran d’accueil, et il fonctionne comme une application installée, sans passer par une boutique d’applications. Voir <a href="/install">comment installer pawbs</a>.'],
      ['Puis-je cacher pawbs sur mon téléphone ?', 'Oui : installez-le camouflé, en calculatrice, en bloc-notes ou en minuteur qui fonctionnent vraiment, sous le nom et la couleur de votre choix. Il n’ouvre pawbs qu’avec votre code (tapé puis = sur la calculatrice, en première ligne d’une note, ou comme durée de départ du minuteur), n’affiche aucun compteur sur son icône, et redevient le leurre après une demi-minute en arrière-plan. Dans pawbs, ouvrez « Installer camouflé » dans le menu, ou Paramètres › Confidentialité › Camouflage. Voir <a href="/install">comment installer pawbs</a>.'],
      ['Comment transférer mes données vers un autre appareil ?', 'Dans Paramètres › Données, choisissez « Envoyer vers un autre appareil » : un code QR s’affiche pendant 5 minutes, et un code à 8 chiffres si l’autre appareil ne peut pas scanner. Sur l’autre appareil, scannez-le depuis Paramètres › Données › Recevoir d’un autre appareil, ou avec « Depuis un autre appareil » sur son premier écran. Vous pouvez aussi exporter une sauvegarde chiffrée et la restaurer.'],
      ['Comment signaler un bug ou faire une suggestion ?', 'Écrivez à <a href="mailto:contact@pawbs.app">contact@pawbs.app</a>.'],
    ],
  },
]

const kbd = (k) => `<kbd>${k}</kbd>`

export const pages = [
  // The features page: site/features-page.mjs (media, and every feature from site/features.mjs).
  featuresPage,
  {
    slug: 'pools',
    nav: 'Pools',
    title: 'Lecteur de pools e621 : BD et comics dans l’ordre · pawbs',
    description: 'Lisez les BD et les pools d’e621 dans l’ordre avec pawbs : en grille, en galerie plein écran ou en un long défilement. Il retient où vous en étiez.',
    published: '2026-11-23',
    updated: '2026-12-13',
    top: false,
    crumb: 'Lecteur de pools',
    h1: 'Un lecteur de pools e621 pour les BD et les séries',
    lede: 'Sur e621, les BD et les séries sont rangées dans des pools. pawbs affiche les pages d’un pool dans l’ordre du pool, vous permet de les lire de trois façons et retient où vous en étiez.',
    body: `
<h2>Trouver un pool</h2>
<ul class="list">
  <li>La page Pools cherche les pools du site par nom, avec leurs couvertures. Affichez uniquement les séries ou uniquement les collections.</li>
  <li>Dans le champ de recherche, tapez <code>pool:</code> et le début d’un nom : pawbs propose les pools correspondants.</li>
  <li>Un post qui appartient à un pool l’indique dans ses détails.</li>
</ul>

<h2>Trois façons de lire</h2>
<div class="cards">
  <div class="card"><h3>Grille</h3><p>Toutes les pages en miniatures, dans l’ordre du pool. Pratique pour retrouver un chapitre ou une scène.</p></div>
  <div class="card"><h3>Galerie</h3><p>Appuyez sur <b>Lire</b> pour une page à la fois, en pleine hauteur. ${kbd('←')} et ${kbd('→')} tournent les pages, ${kbd('Z')} zoome. Sur écran tactile, glissez pour tourner les pages.</p></div>
  <div class="card"><h3>Un seul long défilement</h3><p>Passez la lecture en mode <b>Défilement</b> et les pages s’enchaînent les unes sous les autres, à lire sans rien tourner.</p></div>
</div>

<h2>Reprendre là où vous en étiez</h2>
<p>pawbs note la dernière page que vous avez regardée dans chaque pool. Rouvrez le pool et un bouton <b>Reprendre</b> vous amène à cette page, tandis que la liste des pools indique où vous en êtes, par exemple « lu 12/40 ». Tout cela reste dans votre navigateur, sans compte.</p>
<p>Enregistrez un pool dans votre bibliothèque avec le bouton signet et il reste à portée de main. Quand un pool enregistré reçoit de nouvelles pages, la bibliothèque indique combien ont été ajoutées depuis votre dernière visite, et peut placer ces pools en tête. Les pages d’un pool peuvent aussi rejoindre une de vos collections.</p>

<h2>Sur e926 aussi</h2>
<p>Les pools fonctionnent de la même façon sur <a href="/e926">e926</a>, la version tout public d’e621. Choisissez e926 sur le premier écran de <a href="/">pawbs.app</a>.</p>

<p class="note">pawbs est gratuit et ne demande aucun compte pour lire les pools. <a href="/features">Toutes les fonctionnalités</a></p>`,
  },
  {
    slug: 'search',
    nav: 'Recherche',
    title: 'Recherche e621 : autocomplétion des tags et assistant · pawbs',
    description: 'Recherche e621 avec pawbs : autocomplétion des tags (alias, nombre de posts), un assistant qui écrit la syntaxe pour vous, recherches suivies et plus.',
    published: '2026-11-23',
    updated: '2026-12-13',
    top: false,
    crumb: 'Recherche',
    h1: 'La recherche e621 sans le mode d’emploi',
    lede: 'e621 a un langage de recherche puissant, et une longue page de règles pour l’apprendre. pawbs vous suggère les mots au fil de la frappe et vous donne un formulaire qui écrit le reste.',
    body: `
<h2>Autocomplétion</h2>
<p>Le champ de recherche complète le mot sous le curseur : les tags avec leurs alias, leur nombre de posts et leur catégorie, les filtres et leurs valeurs, et les pools par nom après <code>pool:</code>. Un <code>-</code> ou un <code>~</code> en tête est conservé. Quand le champ est vide, il propose vos recherches enregistrées et récentes.</p>
<ul class="list">
  <li><code>fox -comic</code> : des renards, sans les BD.</li>
  <li><code>~cat ~dog</code> : des chats ou des chiens.</li>
  <li><code>rating:s</code> : uniquement les posts classés sûrs.</li>
  <li><code>date:week order:score</code> : le meilleur de la semaine.</li>
</ul>

<h2>Assistant de recherche</h2>
<p>Appuyez sur ${kbd('Q')} pour un formulaire qui repose sur le même langage : les tags obligatoires, les tags dont un seul suffit, les tags à exclure, puis la classification, le type de média, le tri, la date de publication, le score, les favoris, les dimensions, le format, la durée des vidéos, la taille du fichier et plus encore. Le formulaire et le champ de recherche modifient la même requête : vous pouvez passer de l’un à l’autre à tout moment. L’assistant vérifie aussi la requête pendant que vous l’écrivez : contradictions, tri donné deux fois, <code>~</code> isolé, plage mal formée ou filtre mal orthographié.</p>

<h2>Affiner ce que vous voyez</h2>
<p>Au-dessus des résultats, pawbs liste les tags qui reviennent dans les posts déjà chargés. Cliquez sur l’un d’eux pour l’exiger, Maj+clic pour l’exclure.</p>

<h2>Recherches suivies et historique</h2>
<p>Le bouton Suivre d’une page de résultats suit toute la recherche : les pages Accueil et Suivis indiquent alors combien de nouveaux posts elle a reçus depuis votre dernière visite, et ses résultats les marquent comme nouveaux. Les recherches récentes reviennent dans le champ de recherche, et la page Historique garde les recherches que vous avez lancées.</p>

<h2>Aller à une date</h2>
<p>Affichez n’importe quelle recherche telle qu’elle était il y a une semaine, un mois, six mois ou plusieurs années, ou choisissez un jour. La date rejoint la requête sous la forme d’un terme <code>date:&lt;=</code> que vous pouvez voir et retirer.</p>

<h2>Tags tendance et en hausse</h2>
<p>L’accueil affiche les tags les plus recherchés du jour et ceux qui montent, sans ceux que nomme votre liste noire. Vous pouvez les désactiver dans Paramètres › Navigation.</p>

<p class="note">La même recherche fonctionne sur <a href="/e926">e926</a>. <a href="/features">Toutes les fonctionnalités</a></p>`,
  },
  {
    slug: 'install',
    nav: 'Installation',
    title: 'Installer pawbs, l’app e621 pour iPhone, Android et PC',
    description: 'Installez pawbs, l’app e621 et e926 gratuite (PWA), sur iPhone, iPad, Android, Windows, macOS, Linux ou ChromeOS en trois étapes, sans store ni sideloading.',
    updated: '2026-12-13',
    crumb: 'Installation',
    h1: 'Installer pawbs, l’app e621, sur tous vos appareils',
    lede: 'pawbs est une application web progressive (PWA) : vous l’ajoutez depuis le navigateur en quelques gestes, sans boutique d’applications ni sideloading. Une fois installé, il s’ouvre dans sa propre fenêtre, démarre hors ligne et se met à jour tout seul.',
    body: `
<h2>iPhone et iPad</h2>
<ol class="steps">
  <li>Ouvrez <a href="/">pawbs.app</a> dans <b>Safari</b>.</li>
  <li>Touchez le bouton <b>Partager</b>.</li>
  <li>Choisissez <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li>
</ol>
<p class="note">pawbs s’ouvre ensuite depuis son icône, en plein écran, comme n’importe quelle application.</p>

<h2>Android</h2>
<ol class="steps">
  <li>Ouvrez <a href="/">pawbs.app</a> dans <b>Chrome</b>.</li>
  <li>Ouvrez le menu <b>⋮</b> et choisissez <b>Installer l’application</b> (ou <b>Ajouter à l’écran d’accueil</b>).</li>
  <li>Confirmez. pawbs apparaît avec vos autres applications.</li>
</ol>
<p class="note">Firefox, Samsung Internet et la plupart des autres navigateurs proposent la même option dans leur menu. L’accueil affiche aussi un bouton Installer l’app là où le navigateur le permet.</p>

<h2>Windows, macOS, Linux et ChromeOS</h2>
<ol class="steps">
  <li>Ouvrez <a href="/">pawbs.app</a> dans <b>Chrome</b> ou <b>Edge</b>.</li>
  <li>Cliquez sur l’icône <b>Installer</b> à droite de la barre d’adresse.</li>
  <li>Confirmez. pawbs a sa propre fenêtre, son icône et sa place dans la barre des tâches ou le Dock.</li>
</ol>
<p class="note">Dans Safari sur Mac, utilisez <b>Fichier › Ajouter au Dock</b>. Firefox sur ordinateur ne sait pas installer les applications web ; pawbs y fonctionne dans un onglet normal.</p>

<h2>Premier démarrage</h2>
<ol class="steps">
  <li>Choisissez <b>e621</b> ou <b>e926</b>, ou <b>Autre</b> pour saisir l’adresse d’un autre site compatible.</li>
  <li>Si vous le souhaitez, activez <b>Utiliser un compte</b> et saisissez votre nom d’utilisateur e621 et votre clé API, pour voir vos favoris et vos sets.</li>
  <li>Touchez <b>Commencer</b>. Pour e621, confirmez que vous avez 18 ans ou plus (demandé une seule fois par appareil). C’est tout.</li>
</ol>
<p class="note">Vous utilisez déjà pawbs sur un autre appareil ? Choisissez <b>Depuis un autre appareil</b> sur le premier écran, puis, sur l’autre appareil, envoyez tout avec un code QR depuis Paramètres › Données.</p>

<h2>Camouflage</h2>
<p>pawbs peut aussi s’installer camouflé en calculatrice, en bloc-notes ou en minuteur d’apparence ordinaire, avec le nom et la couleur de votre choix. Il s’ouvre sur une application qui fonctionne vraiment, et sur pawbs uniquement avec votre code : tapé puis <b>=</b> sur la calculatrice, en première ligne d’une note, ou comme durée de départ du minuteur. Il ne laisse rien dans l’historique du navigateur et n’affiche aucun compteur sur son icône. Dans pawbs, ouvrez <b>Paramètres › Confidentialité › Camouflage</b> (ou <b>Installer camouflé</b> dans le menu) et choisissez-en un ; sa page propose ensuite de l’installer.</p>`,
  },
  {
    slug: 'faq',
    nav: 'FAQ',
    title: 'FAQ pawbs : compte e621, clé API, liste noire, vidéos',
    description: 'Réponses sur pawbs, visionneuse e621 et e926 gratuite : compte, clé API, confidentialité, chiffrement, camouflage, fil, liste noire, vidéos, iPhone, Android.',
    updated: '2026-12-13',
    crumb: 'FAQ',
    h1: 'Questions sur pawbs',
    lede: 'Comptes, confidentialité, fil, vidéos, appareils : les questions que l’on pose sur pawbs, et leurs réponses.',
    faq: true,
  },
  {
    slug: 'e926',
    nav: 'e926',
    title: 'Visionneuse e926 : e621 en version tout public · pawbs',
    description: 'pawbs, visionneuse et app e926 gratuite : e621 en version tout public, avec la même recherche rapide, tags suivis, pools et favoris. Compte facultatif.',
    updated: '2026-12-13',
    crumb: 'e926',
    h1: 'pawbs pour e926 : une visionneuse e926 rapide',
    lede: 'e926 est la version tout public d’e621 : le même site, les mêmes tags et les mêmes comptes, avec uniquement les posts classés sûrs. pawbs fonctionne avec lui exactement comme avec e621.',
    body: `
<h2>Ce qu’est e926</h2>
<p>e926.net est la même archive qu’e621.net, avec un filtre toujours actif : seuls les posts classés sûrs s’affichent. Tags, pools, sets et comptes sont partagés, si bien qu’une recherche, un tag suivi ou un favori veut dire la même chose sur les deux.</p>

<h2>Une app e926 pour téléphone et ordinateur</h2>
<p>pawbs est une visionneuse e926 gratuite qui s’installe comme une application sur iPhone, iPad, Android et ordinateur, sans boutique d’applications. <a href="/install">Comment installer pawbs</a></p>

<h2>Utiliser pawbs avec e926</h2>
<ol class="steps">
  <li>Ouvrez <a href="/">pawbs.app</a>.</li>
  <li>Choisissez <b>e926</b> sur le premier écran.</li>
  <li>Touchez <b>Commencer</b>. Votre compte e621 fonctionne aussi sur e926, si vous voulez vous connecter.</li>
</ol>

<h2>Tout fonctionne de la même façon</h2>
<ul class="list">
  <li>Recherche par tags avec autocomplétion et assistant de recherche.</li>
  <li>Tags et recherches suivis avec le nombre de nouveaux posts, pools lus dans l’ordre, sets et posts populaires.</li>
  <li>Favoris, collections et liste noire.</li>
  <li>La galerie, le diaporama et les commandes vidéo. <a href="/features">Toutes les fonctionnalités</a></li>
</ul>

<h2>e621 et e926 côte à côte</h2>
<p>Ajoutez les deux sites et passez de l’un à l’autre depuis la barre de titre : ils partagent vos favoris, vos suivis, vos collections et votre historique (sur e926, ce qui n’est pas classé sûr reste caché), et e926 reste tout public. Vous pouvez aussi rester sur e621 et ajouter <code>rating:s</code> à une recherche pour ne voir que les posts sûrs.</p>

<p class="note">e926 affiche les posts que sa communauté a classés sûrs. Les classifications sont attribuées par des personnes : pawbs ne peut donc pas garantir que rien ne passe entre les mailles.</p>`,
  },
  {
    slug: 'about',
    nav: 'À propos',
    title: 'À propos de pawbs, client e621 indépendant et open source',
    description: 'pawbs est un client e621 et e926 indépendant, gratuit et open source : une interface alternative rapide et privée. Pourquoi il existe, comment il marche.',
    updated: '2026-12-13',
    crumb: 'À propos',
    h1: 'À propos de pawbs',
    lede: 'pawbs est une visionneuse indépendante et open source pour e621 et e926, pensée pour être rapide, claire et privée, sur tous les appareils.',
    body: `
<h2>Pourquoi pawbs</h2>
<p>Parcourir e621 sur un téléphone, ou pendant des heures sur un ordinateur, devrait être rapide et agréable. pawbs charge ce que vous allez voir avant que vous y arriviez, garde votre place partout, et met le puissant langage de recherche d’e621 à la portée de tous, avec l’autocomplétion et un assistant de recherche. Il fonctionne de la même façon sur téléphone, tablette et ordinateur. <a href="/features">Tout ce que fait pawbs</a></p>
<p>pawbs est une interface alternative pour e621 : une autre façon d’afficher les mêmes posts, tags, pools et comptes. Il n’héberge rien lui-même.</p>

<h2>Comment il fonctionne</h2>
<ul class="list">
  <li>pawbs est une application web. Votre navigateur la récupère une fois sur pawbs.app, puis elle tourne sur votre appareil, même hors ligne.</li>
  <li>Les recherches et les images vont directement de votre navigateur à e621 ou e926, par leur API publique. pawbs respecte leurs limites de requêtes et s’identifie dans chaque requête, avec une adresse de contact.</li>
  <li>Ce que vous gardez (favoris, suivis, collections, paramètres) reste dans votre navigateur. Il n’existe pas de compte pawbs.</li>
  <li>Le serveur de pawbs ne fait que fournir l’application et, quand vous le demandez, relayer un transfert chiffré de bout en bout entre vos propres appareils. <a href="/privacy">La confidentialité en détail</a></li>
  <li>Votre clé API reste sur votre appareil et ne va qu’à e621 ou e926. <a href="/security">pawbs est-il sûr ?</a></li>
</ul>

<h2>Open source</h2>
<p>pawbs est un logiciel libre sous licence <a href="https://github.com/pawbs-app/pawbs/blob/main/LICENSE">GNU AGPL-3.0</a>. Le code source est sur <a href="https://github.com/pawbs-app/pawbs">GitHub</a>, miroir du dépôt <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a> où chaque version est compilée et testée. Lisez comment il fonctionne, vérifiez ce qu’il fait de vos données, ou faites tourner votre propre copie avec Docker.</p>

<h2>Indépendant</h2>
<p>pawbs n’est pas affilié à e621 ni à e926, n’est ni approuvé ni soutenu par eux, et n’a aucun lien avec eux. Leurs noms ne servent qu’à dire avec quoi pawbs fonctionne.</p>

<h2>Contact</h2>
<p>Questions, bugs, idées : <a href="mailto:contact@pawbs.app">contact@pawbs.app</a>. Les signalements de sécurité sont les bienvenus à la même adresse (<a href="/.well-known/security.txt">security.txt</a>).</p>

<p class="note">Police : Azeret Mono, sous licence SIL Open Font License.</p>`,
  },
  {
    slug: 'privacy',
    nav: 'Confidentialité',
    title: 'Confidentialité : pawbs, un client e621 privé sans pistage',
    description: 'Comment pawbs, client e621 et e926 privé, traite vos données : ni pistage, ni pub, ni compte. Ce qui reste dans votre navigateur, ce que voit le serveur.',
    updated: '2026-12-13',
    crumb: 'Confidentialité',
    h1: 'Confidentialité',
    lede: 'pawbs n’a ni publicité, ni mesure d’audience, ni pistage, ni comptes. Voici exactement où vont vos données.',
    body: `
<h2>En bref</h2>
<ul class="list">
  <li>Ce que vous gardez dans pawbs reste dans votre navigateur, sur votre appareil.</li>
  <li>Les recherches et les images vont directement à e621 ou e926, sans passer par pawbs.</li>
  <li>pawbs ne dépose aucun cookie qui lui soit propre et n’utilise aucune mesure d’audience ni aucun pistage, de quelque sorte que ce soit.</li>
  <li>pawbs est open source : tout le monde peut vérifier ces affirmations dans <a href="https://github.com/pawbs-app/pawbs">son code</a>. La <a href="/security">page Sécurité</a> explique comment.</li>
</ul>

<h2>Sur votre appareil</h2>
<p>Vos sites, favoris, collections, suivis, recherches, historique, liste noire et paramètres sont enregistrés dans le stockage de votre navigateur. Votre clé API aussi, si vous vous connectez. Effacer les données du site dans votre navigateur, ou Paramètres › Données › Tout effacer, supprime le tout. pawbs ne peut ni les voir ni les récupérer.</p>

<h2>e621 et e926</h2>
<p>Quand vous naviguez, votre navigateur communique directement avec e621 ou e926, comme sur leur propre site : ils voient votre adresse IP et ce que vous demandez, ainsi que votre clé API quand vous vous connectez. Leur propre politique de confidentialité s’applique à ces échanges.</p>

<h2>Le serveur de pawbs</h2>
<p>Le serveur fournit les fichiers de l’application. Comme tout serveur web, il voit l’adresse IP et les fichiers demandés, et il n’enregistre aucune recherche, aucun post ni aucun favori, puisque ceux-ci ne lui parviennent jamais. pawbs.app est servi via Cloudflare, qui traite ces requêtes pour fournir et protéger le site et peut déposer un cookie de sécurité de courte durée lorsqu’il vérifie un visiteur.</p>
<p>Quand vous transférez vos données vers un autre appareil, elles sont chiffrées sur votre appareil avant de le quitter, et seul l’appareil qui les reçoit peut les déchiffrer. Le serveur les garde en mémoire 5 minutes au plus et les supprime dès leur réception, ou quand le transfert est annulé ou expire.</p>

<h2>Contact</h2>
<p>Questions sur vos données : <a href="mailto:contact@pawbs.app">contact@pawbs.app</a>. D’autres réponses dans la <a href="/faq">FAQ</a>, et qui est derrière pawbs sur la <a href="/about">page À propos</a>.</p>`,
  },
  {
    slug: 'security',
    nav: 'Sécurité',
    top: false,
    title: 'pawbs est-il sûr ? Votre clé API e621 et où vont les données',
    description: 'pawbs est-il sûr pour votre compte e621 ? Où votre clé API est conservée et envoyée, ce que pawbs fait de votre compte, et comment le vérifier vous-même.',
    updated: '2026-12-13',
    crumb: 'Sécurité',
    h1: 'pawbs est-il sûr ?',
    lede: 'pawbs ne demande jamais votre mot de passe et garde votre clé API sur votre appareil. Voici où va chaque chose, ce que pawbs fait de votre compte, et comment le vérifier vous-même.',
    body: `
<h2>En bref</h2>
<ul class="list">
  <li>Votre clé API reste dans votre navigateur et n’est envoyée qu’à e621 ou e926, jamais à pawbs.</li>
  <li>Les recherches et les images vont directement de votre navigateur à e621 ou e926. Le serveur de pawbs fournit l’application, rien de plus.</li>
  <li>Aucun autre code ne s’exécute dans pawbs : ni mesure d’audience, ni publicité, ni script tiers, et le navigateur a pour consigne de les refuser.</li>
  <li>Le code est ouvert : tout le monde peut le lire, voir à partir de quoi chaque version a été construite, ou faire tourner sa propre copie.</li>
</ul>

<h2>Votre clé API</h2>
<p>Une clé API e621 n’est pas votre mot de passe. Elle ne fonctionne que par l’API, ne permet donc pas de se connecter au site, et vous pouvez la supprimer à tout moment. Elle peut tout de même faire, via l’API, tout ce que peut faire votre compte. Donnez donc à pawbs une clé rien qu’à lui :</p>
<ol class="steps">
  <li>Sur e621, ouvrez les <a href="https://e621.net/api_keys">clés API</a> de votre compte et choisissez <b>Create API key</b> (e621 vous redemande votre mot de passe).</li>
  <li>Nommez-la <b>pawbs</b> et gardez une date d’expiration (un an par défaut sur e621).</li>
  <li>Collez la clé dans pawbs, avec votre nom d’utilisateur.</li>
</ol>
<p>La même page indique quand et d’où chaque clé a servi pour la dernière fois. Le bouton <b>Delete</b> désactive aussitôt une clé. Quand une clé expire, pawbs le signale et renvoie vers la page qui en crée une nouvelle.</p>
<p>Dans pawbs, la clé est conservée dans le stockage de votre navigateur, sur cet appareil. Avec le chiffrement activé (Paramètres › Confidentialité), tout ce que pawbs stocke, clé comprise, est chiffré avec votre mot de passe ou votre clé d’accès. La clé n’est envoyée qu’au site auquel elle appartient, dans l’en-tête Authorization des requêtes qui ont besoin de votre compte. Un fichier de sauvegarde qui contient une clé est par défaut chiffré avec un mot de passe, et un transfert vers votre autre appareil est chiffré de bout en bout.</p>

<h2>Ce que pawbs fait de votre compte</h2>
<ul class="list">
  <li>Il lit vos favoris, vos sets, votre liste noire et vos tags suivis, pour les afficher.</li>
  <li>Il modifie votre compte quand vous agissez : un favori, un vote, un post ajouté à un set.</li>
  <li>Deux synchronisations gardent pawbs et votre compte en phase, et d’elles-mêmes elles ne font qu’ajouter : les tags suivis avec les abonnements aux tags du compte (la page Suivis), et la liste noire (Paramètres › Liste noire). Un élément ne disparaît de votre compte que si vous le retirez vous-même dans pawbs.</li>
</ul>

<h2>Où va chaque chose</h2>
<ul class="list">
  <li><b>e621 ou e926</b> (ou un autre site que vous ajoutez) : vos recherches, les pages et les images que vous ouvrez, ainsi que votre nom d’utilisateur et votre clé API si vous vous connectez. Comme sur leur propre site, ils voient votre adresse IP.</li>
  <li><b>pawbs.app</b> : les demandes des fichiers de l’application et, seulement quand vous transférez vos données vers un autre appareil, ces données, chiffrées d’abord sur votre appareil. Rien de ce que vous cherchez ou regardez.</li>
  <li><b>Nulle part ailleurs.</b> pawbs n’a ni mesure d’audience, ni publicité, ni traceurs, et ne charge aucun script ni aucune police depuis un autre serveur. pawbs.app est servi via Cloudflare (voir la <a href="/privacy">page Confidentialité</a>).</li>
</ul>

<h2>Vérifiez par vous-même</h2>
<ul class="list">
  <li><b>Observez le trafic.</b> Ouvrez les outils de développement de votre navigateur sur pawbs.app, onglet Réseau : chaque requête va à e621 ou e926 (et à leur serveur de fichiers), ou à pawbs.app.</li>
  <li><b>Lisez la politique.</b> pawbs.app envoie une Content-Security-Policy qui n’autorise les scripts qu’en provenance de pawbs.app lui-même et interdit les plugins et l’intégration dans d’autres sites : aucun autre code ne peut s’exécuter dans la page, même si quelque chose tentait de l’y glisser. Les connexions restent ouvertes vers n’importe quelle adresse, puisque vous pouvez ajouter n’importe quel site compatible.</li>
  <li><b>Lisez le code.</b> pawbs est open source (GNU AGPL-3.0), sur <a href="https://github.com/pawbs-app/pawbs">GitHub</a> et <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a>. Chaque version publiée correspond à un tag de ce code et a été compilée et testée sur GitLab ; Paramètres › À propos indique la version et le commit dont est issue votre copie.</li>
  <li><b>Faites tourner votre propre copie.</b> L’image est publique : <code>docker run -p 8080:8080 registry.gitlab.com/pawbs.app/pawbs:latest</code>, ou construisez-la à partir des sources (voir le <a href="https://github.com/pawbs-app/pawbs#readme">README</a>).</li>
</ul>

<h2>Signaler un problème</h2>
<p>Vous avez trouvé un problème de sécurité ? Écrivez à <a href="mailto:contact@pawbs.app">contact@pawbs.app</a> (<a href="/.well-known/security.txt">security.txt</a>).</p>

<p class="note">pawbs ne demande jamais votre mot de passe e621. Une page qui le fait n’est pas pawbs.</p>`,
  },
]

/** The home page in this language (/fr, /zh-hans): what pawbs is, in a few lines, and where to go next.
    The English home is the app itself, whose first screen carries the same text (index.html). */
export const home = {
  slug: '',
  title: 'pawbs · visionneuse et app e621 & e926, rapide et privée',
  description: 'pawbs, visionneuse e621 et e926 rapide et privée : recherche par tags, favoris, pools, sets, tags suivis. Un client e621 gratuit, sans pistage ni publicité.',
  updated: '2026-12-13',
  h1: 'pawbs : une visionneuse e621 et e926 rapide et privée',
  lede: `pawbs est un client e621 gratuit et open source qui fonctionne dans votre navigateur. Recherchez, parcourez et suivez les posts d’e621 et d’e926 dans une interface rapide et épurée, sans publicité, sans pistage et sans rien à installer depuis une boutique d’applications. e621 est une archive d’art furry pour adultes ; e926 en est la version tout public.`,
  body: `
<h2>Ce que vous pouvez faire</h2>
  <ul class="list">
  <li>Rechercher des tags avec l’autocomplétion (alias, nombre de posts, catégories) et un assistant qui écrit la syntaxe de recherche d’e621 pour vous</li>
  <li>Enregistrer des recherches, garder votre historique et voir les tags tendance et en hausse du jour</li>
  <li>Suivre des tags et voir combien de nouveaux posts chacun a reçus depuis votre dernière visite</li>
  <li>Lire les pools dans l’ordre, parcourir les sets et voir les posts populaires du jour, de la semaine ou du mois</li>
  <li>Garder des favoris et des collections, plus vos favoris e621 quand vous vous connectez</li>
  <li>Trouver des images similaires, ainsi que les autres galeries et liens d’un artiste</li>
  <li>Voir les posts avec zoom, diaporama, commandes vidéo avec boucle A-B, raccourcis clavier et gestes tactiles</li>
  <li>Faire défiler un fil d’un post par écran, les vidéos se lançant à mesure qu’elles arrivent, avec glissements, doubles appuis et boutons du côté de votre pouce</li>
  <li>Masquer ce que vous ne voulez jamais voir avec une liste noire (la vôtre est importée de votre compte e621)</li>
  <li>Chiffrer tout ce que pawbs garde, déverrouillé par votre empreinte digitale, votre visage ou un mot de passe, et ne laisser aucune trace dans l’historique du navigateur</li>
  <li>Sur téléphone, l’installer camouflé : une calculatrice, un bloc-notes ou un minuteur qui fonctionnent vraiment et n’ouvrent pawbs qu’avec votre code</li>
  <li>Tout envoyer vers un autre appareil par un transfert chiffré, ou garder un fichier de sauvegarde</li>
  </ul>
  <p><a href="/features">Toutes les fonctionnalités de pawbs</a>, et plus de détails sur la <a href="/search">recherche e621</a> et le <a href="/pools">lecteur de pools</a>.</p>
<h2>Sur tous les appareils</h2>
  <p>pawbs est une application web progressive (PWA), pensée pour le mobile autant que pour l’ordinateur : ouvrez pawbs.app dans n’importe quel navigateur récent. Ajoutez-le à votre écran d’accueil sur iPhone, iPad ou Android, ou installez-le sur Windows, macOS, Linux ou ChromeOS : il s’ouvre dans sa propre fenêtre comme une application, et démarre même hors ligne. <a href="/install">Comment installer pawbs sur iPhone, Android et ordinateur</a></p>
<h2>Questions</h2>
  <h3>pawbs a-t-il un lien avec e621 ?</h3>
  <p>Non. pawbs est un client indépendant et non officiel. Il communique avec e621 et e926 par leur API publique.</p>
  <h3>Faut-il un compte e621 ?</h3>
  <p>Non, vous pouvez naviguer en invité. Pour voir vos favoris et vos sets, connectez-vous avec votre nom d’utilisateur e621 et une clé API créée dans les paramètres de votre compte e621, jamais avec votre mot de passe.</p>
  <h3>Où vont mes données ?</h3>
  <p>Vos recherches, favoris, suivis et paramètres restent dans votre navigateur. Les requêtes vont directement de votre navigateur à e621 ou e926, et votre clé API n’est jamais envoyée qu’à eux. pawbs n’a ni compte, ni mesure d’audience, ni publicité. Les détails sur la <a href="/privacy">page Confidentialité</a>.</p>
  <h3>Comment installer pawbs sur iPhone ?</h3>
  <p>Ouvrez pawbs.app dans Safari, touchez « Partager », puis « Sur l’écran d’accueil ». Sur Android, choisissez « Installer l’application » dans le menu du navigateur ; sur ordinateur, utilisez le bouton d’installation dans la barre d’adresse de Chrome ou d’Edge.</p>
  <h3>Qu’est-ce qu’e926 ?</h3>
  <p>e926 est la version tout public d’e621. pawbs fonctionne avec les deux : choisissez le site que vous voulez au premier démarrage. Voir <a href="/e926">pawbs pour e926</a>.</p>
  <h3>pawbs est-il gratuit et open source ?</h3>
  <p>Oui. pawbs est gratuit, sans publicité, et son code est ouvert : il est sur <a href="https://github.com/pawbs-app/pawbs">GitHub</a> sous licence GNU AGPL-3.0.</p>
  <p><a href="/faq">Plus de questions et de réponses</a></p>
`,
}
