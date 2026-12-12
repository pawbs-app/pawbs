/* French: the messages of en/shell.ts. */
import type english from '../en/shell'
import type { Translation } from '../messages'

/* The app's frame: title bar, tab bar, menus, sheets, dialogs, notices, page titles, messages of general use. */
export default {
  // Page titles (the browser tab: "Pools · pawbs"); full: home and the first visit.
  'shell.page.full': 'pawbs · visionneuse rapide et privée pour e621 et e926',
  'shell.page.home': 'Accueil',
  'shell.page.posts': 'Recherche',
  'shell.page.post': 'Post',
  'shell.page.favorites': 'Favoris',
  'shell.page.popular': 'Populaires',
  'shell.page.pools': 'Pools',
  'shell.page.pool': 'Pool',
  'shell.page.following': 'Suivis',
  'shell.page.sets': 'Sets',
  'shell.page.set': 'Set',
  'shell.page.collection': 'Collection',
  'shell.page.similar': 'Images similaires',
  'shell.page.history': 'Historique',
  'shell.page.settings': 'Paramètres',
  'shell.page.setup': 'Configuration',
  'shell.page.receive': 'Recevoir',

  // How long ago, short.
  'shell.time.justNow': 'à l’instant',
  'shell.time.minutesAgo': 'il y a {n} min',
  'shell.time.hoursAgo': 'il y a {n} h',
  'shell.time.daysAgo': 'il y a {n} j',
  'shell.time.monthsAgo': 'il y a {n} mois',
  // {n}: years with one decimal, "1.5"; {count} picks the form.
  'shell.time.yearsAgo': { one: 'il y a {n} an', other: 'il y a {n} ans' },

  // A post's rating.
  'shell.rating.s': 'Sûr',
  'shell.rating.q': 'Douteux',
  'shell.rating.e': 'Explicite',

  // The invitation to install (InstallNotice).
  'shell.install.title': 'Installer pawbs',
  'shell.install.iosSteps': 'Dans Safari, touchez {share}, puis {add}. pawbs s’ouvre ensuite depuis son icône, en plein écran, comme n’importe quelle application. Vous pouvez aussi l’ajouter camouflé en calculatrice, en bloc-notes ou en minuteur.',
  'shell.install.iosShare': 'Partager',
  'shell.install.iosAdd': 'Sur l’écran d’accueil',
  'shell.install.pitch': 'pawbs fonctionne comme une application : sa propre fenêtre, son icône, un démarrage même hors ligne et des mises à jour automatiques. Aucune boutique d’applications, rien d’autre à télécharger. Ou installez-le camouflé en calculatrice, en bloc-notes ou en minuteur qui ouvre pawbs avec votre code.',
  'shell.install.install': 'Installer',
  'shell.install.inDisguise': 'Camouflé…',
  'shell.install.never': 'Ne plus demander',

  // The app around the pages (App.vue): a shared link, updates of the app, the query assistant's sheet.
  'shell.app.sharedNotLink': 'Partagé avec pawbs : ce n’est pas un lien vers un post, une recherche, un pool ou un set sur e621 ou e926',
  // {version}: the app's version number ("1.17.0").
  'shell.app.updated': 'pawbs est passé à la version {version}',
  'shell.app.updateAtLock': 'Une nouvelle version de pawbs est prête : elle se charge au prochain verrouillage de pawbs',
  'shell.app.updateAfterSave': 'Une nouvelle version de pawbs est prête : elle se charge une fois l’enregistrement terminé',
  'shell.app.assistant': 'Assistant de recherche',
  'shell.app.assistantHint': 'Construisez une recherche à partir de tags et de filtres ; le champ de recherche suit au fur et à mesure.',

  // The close button of a dialog (Dialog, the query assistant).
  'shell.dialog.closeEsc': 'Fermer (Échap)',

  // A menu or sheet with no title, for screen readers (ContextMenu, Sheet).
  'shell.menu.label': 'Menu',

  // The loading indicator, for screen readers (LoadingPole).
  'shell.loading.label': 'Chargement',

  // Pulling the page down to reload it (PullToRefresh).
  'shell.pull.pull': 'Tirer pour recharger',
  'shell.pull.release': 'Relâcher pour recharger',

  // The places of the app: the title bar's links, the phone's tab bar and its More sheet (TitleBar, TabBar, MoreSheet).
  'shell.nav.home': 'Accueil',
  'shell.nav.popular': 'Populaires',
  'shell.nav.favorites': 'Favoris',
  'shell.nav.following': 'Suivis',
  'shell.nav.pools': 'Pools',
  'shell.nav.sets': 'Sets',
  'shell.nav.history': 'Historique',
  'shell.nav.more': 'Plus',

  // The title bar (TitleBar).
  'shell.title.brand': 'pawbs // Accueil',
  'shell.title.brandLabel': 'pawbs, Accueil',
  'shell.title.beta': 'bêta',
  'shell.title.betaTitle': 'Bêta : les changements sont testés ici avant pawbs.app',
  // The search field's placeholder where there is a keyboard: "/" is the key that goes to it.
  'shell.title.searchKeys': 'Rechercher des tags  ( / )',
  'shell.title.search': 'Rechercher',
  'shell.title.offline': 'Hors ligne',
  'shell.title.offlineTitle': 'Hors ligne : ce que ce navigateur a conservé s’ouvre toujours ; les recherches et les images attendent le retour de la connexion',
  'shell.title.noSite': 'Aucun site',
  'shell.title.noSiteAdd': 'Aucun site : ajoutez-en un',
  // {site}: the site's name; {user}: the account's user name.
  'shell.title.siteSignedIn': 'Site : {site}, compte {user}',
  'shell.title.siteGuest': 'Site : {site}, en invité',
  'shell.title.settingsHeld': 'Paramètres · en attente de vérification : l’application n’est peut-être pas à jour',
  'shell.title.settingsBlacklist': 'Paramètres · la liste noire de votre compte diffère de celle de pawbs',
  'shell.title.settingsInstall': 'Paramètres · pawbs peut être installé comme application',

  // The sites to switch between: the title bar's site menu, the phone's sheets (TitleBar, SiteRows, MoreSheet).
  'shell.sites.site': 'Site',
  'shell.sites.signedIn': 'Connecté',
  'shell.sites.guest': 'Invité',
  // After the site's address, in place of a user name: used without an account.
  'shell.sites.guestName': 'invité',
  'shell.sites.edit': 'Ajouter ou modifier des sites',
  'shell.sites.editMenu': 'Ajouter ou modifier des sites…',

  // Locking the app, with encryption on (TitleBar, MoreSheet, ShortcutsDialog).
  'shell.lock.now': 'Verrouiller pawbs',
  'shell.lock.nowKey': 'Verrouiller pawbs (H)',

  // The phone's More sheet (MoreSheet).
  'shell.more.poolsSub': 'BD et séries, à lire dans l’ordre',
  'shell.more.setsSub': 'Vos collections, et les sets du site',
  'shell.more.historySub': 'Posts vus et recherches lancées',
  'shell.more.install': 'Installer l’application',
  'shell.more.installSub': 'pawbs sur l’écran d’accueil, en plein écran, hors ligne',
  'shell.more.disguise': 'Installer camouflé',
  'shell.more.disguiseSub': 'En calculatrice, bloc-notes ou minuteur qui ouvre pawbs avec votre code',
  'shell.more.held': 'En attente de vérification : l’application n’est peut-être pas à jour',
  'shell.more.blacklistConflict': 'La liste noire de votre compte diffère de celle de pawbs',

  // The question before the first page of an adult site (AgeCheck).
  'shell.age.title': 'Contenu pour adultes',
  // {site}: the site's name ("e621") or address.
  'shell.age.shows': '{site} affiche des œuvres explicites pour adultes. Ne continuez que si vous avez 18 ans ou plus et que vous avez le droit de les voir là où vous vivez.',
  'shell.age.mayShow': '{site} peut afficher des œuvres explicites pour adultes. Ne continuez que si vous avez 18 ans ou plus et que vous avez le droit de les voir là où vous vivez.',
  // {sfw}: a link, shell.age.useSfw.
  'shell.age.note': 'Demandé une seule fois sur cet appareil. Pour les posts sûrs uniquement, {sfw}.',
  'shell.age.useSfw': 'utilisez e926',
  'shell.age.openingSfw': 'ouverture d’e926…',
  'shell.age.opening': 'Ouverture…',
  'shell.age.confirm': 'J’ai 18 ans ou plus',

  // The keyboard shortcuts (ShortcutsDialog): group headings, then what each key does.
  'shell.shortcuts.title': 'Raccourcis clavier',
  'shell.shortcuts.anywhere': 'Partout',
  'shell.shortcuts.search': 'Rechercher',
  'shell.shortcuts.assistant': 'Assistant de recherche',
  'shell.shortcuts.thisList': 'Cette liste',
  'shell.shortcuts.close': 'Fermer ce qui est ouvert',
  'shell.shortcuts.menu': 'Raccourcis pour ce qui est sous le pointeur (Maj : menu du navigateur)',
  'shell.shortcuts.grid': 'Grille',
  'shell.shortcuts.move': 'Se déplacer entre les posts',
  'shell.shortcuts.open': 'Ouvrir le post',
  'shell.shortcuts.select': 'Sélectionner des posts (chaque clic suivant en ajoute ou en retire un)',
  'shell.shortcuts.selectRange': 'Sélectionner tous les posts jusqu’à celui-ci',
  'shell.shortcuts.selectFocused': 'Pendant la sélection : sélectionner le post actif',
  'shell.shortcuts.selectAll': 'Pendant la sélection : sélectionner tous les posts affichés',
  'shell.shortcuts.clearSelection': 'Annuler la sélection',
  'shell.shortcuts.newTab': 'Ouvrir dans un nouvel onglet',
  'shell.shortcuts.gallery': 'Galerie',
  'shell.shortcuts.step': 'Post précédent / suivant',
  'shell.shortcuts.firstLast': 'Premier / dernier post chargé',
  // {seconds}: how far a video jumps, in seconds.
  'shell.shortcuts.seekBack': 'Vidéo : reculer de {seconds} s (Maj : ×6)',
  'shell.shortcuts.seekForward': 'Vidéo : avancer de {seconds} s (Maj : ×6)',
  'shell.shortcuts.frame': 'Vidéo en pause : image précédente / suivante',
  'shell.shortcuts.play': 'Vidéo : lecture / pause (diaporama : pause)',
  'shell.shortcuts.slideshow': 'Lancer / arrêter le diaporama',
  'shell.shortcuts.muteLoop': 'Vidéo : couper le son / lire en boucle',
  'shell.shortcuts.abLoop': 'Vidéo : boucle A-B (début, fin, arrêt)',
  'shell.shortcuts.favourite': 'Ajouter aux favoris',
  'shell.shortcuts.vote': 'Avec un compte : voter pour (Maj : contre) ; refaire le même vote le retire',
  'shell.shortcuts.addLast': 'Ajouter à la dernière collection utilisée',
  'shell.shortcuts.addTo': 'Ajouter à une collection…',
  'shell.shortcuts.notInterested': 'Pas intéressé : le masquer et passer au suivant',
  'shell.shortcuts.download': 'Télécharger',
  'shell.shortcuts.original': 'Ouvrir l’original / copier le lien',
  'shell.shortcuts.zoom': 'Zoom : ajusté → largeur → taille réelle',
  'shell.shortcuts.zoomInOut': 'Zoom avant / arrière (retour à l’ajustement : double-clic)',
  'shell.shortcuts.actualSize': 'Cette image en taille réelle, et retour',
  'shell.shortcuts.wheel': 'Rien, suivant / précédent ou zoom (Paramètres › Galerie)',
  'shell.shortcuts.details': 'Panneau de détails',
  'shell.shortcuts.notes': 'Afficher / masquer les notes',
  'shell.shortcuts.fullScreen': 'Plein écran',
  'shell.shortcuts.backToGrid': 'Retour à la grille',
  'shell.shortcuts.touch': 'Tactile : balayez vers la gauche ou la droite pour changer de post, vers le bas pour fermer, vers le haut pour les détails ; touchez pour afficher ou masquer les commandes ; pincez ou touchez deux fois pour zoomer (sur une vidéo, touchez deux fois un côté pour avancer ou reculer).',

  // Keys and mouse actions as named beside a shortcut (ShortcutsDialog, menus); single letters and arrows are not messages.
  'shell.keyName.esc': 'Échap',
  'shell.keyName.rightClick': 'Clic droit',
  'shell.keyName.enter': 'Entrée',
  'shell.keyName.ctrlClick': 'Ctrl + clic',
  'shell.keyName.shiftClick': 'Maj + clic',
  'shell.keyName.space': 'Espace',
  'shell.keyName.ctrlA': 'Ctrl + A',
  'shell.keyName.middleClick': 'Clic molette',
  // The two keys Home and End.
  'shell.keyName.homeEnd': 'Début Fin',
  'shell.keyName.numpad0': 'Pavé num. 0',
  'shell.keyName.numpadDot': 'Pavé num. .',
  'shell.keyName.shiftK': 'Maj + K',
  'shell.keyName.doubleClick': 'Double-clic',
  'shell.keyName.wheel': 'Molette',

  // Requests to the site that failed (api/client, api/endpoints), shown in toasts and notices. The
  // site's own reason may follow some of them, after " · ".
  'shell.api.blocked': 'La protection du site a refusé cette requête. Les applications ne peuvent pas passer sa vérification des visiteurs : attendez quelques minutes et réessayez',
  'shell.api.unauthorized': 'Le site a refusé le compte : vérifiez le nom d’utilisateur et la clé API (une clé peut aussi avoir expiré ou été supprimée sur le site)',
  'shell.api.forbidden': 'Le site a refusé cette requête',
  'shell.api.notFound': 'Introuvable sur le site',
  'shell.api.gone': 'Au-delà de la dernière page autorisée par le site',
  'shell.api.limited': 'Le site limite les requêtes : attendez quelques secondes et réessayez',
  'shell.api.unreadable': 'Le site n’a pas pu lire la requête',
  'shell.api.failed': 'Le site n’a pas réussi à répondre (erreur 500)',
  // {status}: the answer's HTTP status code (503).
  'shell.api.down': 'Le site est surchargé ou hors service (erreur {status})',
  'shell.api.answered': 'Réponse du site : {status}',
  'shell.api.noAddress': 'Ce site n’a pas d’adresse : modifiez-le dans Paramètres › Sites et compte',
  'shell.api.notAsked': 'Requête non envoyée : le site ne répond pas pour le moment',
  // A request cancelled.
  'shell.api.aborted': 'Annulé',
  'shell.api.offline': 'Hors ligne : cet appareil n’a pas de connexion. Réessayez une fois qu’elle sera revenue.',
  'shell.api.timedOut': 'Le site a mis trop de temps à répondre : vérifiez votre connexion et réessayez',
  'shell.api.noAnswer': 'Pas de réponse du site : vérifiez l’adresse et votre connexion',
  'shell.api.cutOff': 'La réponse du site a été interrompue : vérifiez votre connexion',
  'shell.api.notGallery': 'Aucune galerie n’a répondu à cette adresse',
  'shell.api.empty': 'Le site a envoyé une réponse vide',
  'shell.api.noSite': 'Aucun site n’est encore configuré',
  'shell.api.setNotCreated': 'Le site n’a pas créé le set',

  // Sizes of files (bytes, kilobytes…); {n}: the number.
  'shell.bytes.b': '{n} o',
  'shell.bytes.kb': '{n} Ko',
  'shell.bytes.mb': '{n} Mo',
  'shell.bytes.gb': '{n} Go',
  // Large counts, short (thumbnails, tag suggestions). {n}: "5.0", "12".
  'shell.count.thousands': '{n}k',
  'shell.count.millions': '{n}M',
  // A share in a small chip (related tags, similar pictures). {n}: "84".
  'shell.percent': '{n} %',
  // What joins the items of a short list inside another message: kinds of data ("favourites, history"),
  // and a few short results reported in one toast ("3 followed from it, 2 added to it").
  'shell.list.words': ', ',
  'shell.list.clauses': ', ',

  // The connection as Settings describes it (services/netinfo); the parts are joined with " · ".
  'shell.net.dataSaver': 'économiseur de données activé',
  // How long a picture took to load, on average.
  'shell.net.msPerImage': '≈{ms} ms par image',
  'shell.net.sPerImage': '≈{s} s par image',
  'shell.net.none': 'Ce navigateur ne donne aucune indication sur la connexion',

  // Favourites sent to the account (stores/favorites). {reason}: the site's answer.
  'shell.favorites.unsent': {
    one: 'Les favoris du compte n’ont pas été mis à jour ({reason}) : nouvel envoi au prochain démarrage',
    other: '{count} modifications ne sont pas parvenues aux favoris du compte ({reason}) : nouvel envoi au prochain démarrage',
  },
  'shell.favorites.voteFailed': 'Ajouté aux favoris, mais le vote positif n’est pas passé : {reason}',

  // Checking followed tags (stores/follows).
  'shell.follows.offline': 'Hors ligne : les suivis seront vérifiés au retour de la connexion',

  // Saving in this browser: what failed, and why nothing is kept (stores/persist).
  'shell.storage.full': 'Le stockage du navigateur est plein : effacez l’historique ou exportez puis retirez des favoris (Paramètres › Données)',
  'shell.storage.locked': 'pawbs est verrouillé : rien ne peut être enregistré.',
  'shell.storage.lockRecord': 'Vos données chiffrées ne peuvent pas être ouvertes par cette version de pawbs : leur fiche de verrouillage est endommagée ou provient d’une version plus récente. Rien n’est enregistré en attendant ; essayez de recharger ou de mettre à jour pawbs.',
  'shell.storage.notOpened': 'Vos données enregistrées n’ont pas encore pu être ouvertes : pawbs continue d’essayer et se recharge dès qu’elles s’ouvrent. Rien n’est enregistré d’ici là.',
  'shell.storage.blocked': 'Rien ne sera conservé : ce navigateur n’autorise pas pawbs à stocker des données à cette adresse. Autorisez-y les données de site (cookies et données de sites), puis rechargez.',
  'shell.storage.needsIndexedDb': 'Le chiffrement nécessite IndexedDB, que ce navigateur ne propose pas ici.',
  'shell.storage.damagedFirst': 'Certaines valeurs enregistrées n’ont pas pu être ouvertes : remplacez-les d’abord (le message en bas de l’écran).',
  'shell.storage.lockedShort': 'pawbs est verrouillé.',
  'shell.storage.notSaved': 'Impossible d’enregistrer dans le stockage de ce navigateur : vos dernières modifications risquent d’être perdues.',
  // {what}: up to three kinds of data below, "favourites, history".
  'shell.storage.fullOf': 'Enregistrement impossible ({what}) : le stockage du navigateur est plein. Effacez l’historique, ou exportez puis retirez des favoris (Paramètres › Données)',
  'shell.storage.unavailable': 'Le stockage n’est pas disponible : rechargez pawbs.',
  // A backup's data that could not be written into this browser (services/backupData).
  'shell.backup.notStored': 'Ce navigateur n’a pas pu stocker les données.',

  // Kinds of stored data, in the message above (stores/persist).
  'shell.stored.favourites': 'favoris',
  'shell.stored.history': 'historique',
  'shell.stored.collections': 'collections',
  'shell.stored.follows': 'suivis',
  'shell.stored.poolsSets': 'pools et sets enregistrés',
  'shell.stored.blacklist': 'liste noire',
  'shell.stored.settings': 'paramètres',
  'shell.stored.other': 'autres données',

  // The notice that nothing is saved, or that saved values did not open (StorageTrouble).
  'shell.storageTrouble.title': 'Rien n’est enregistré',
  'shell.storageTrouble.damagedTitle': 'Certaines données enregistrées n’ont pas pu être ouvertes',
  'shell.storageTrouble.damaged': {
    one: 'Une valeur enregistrée n’a pas pu être déchiffrée : elle est endommagée sur cet appareil. Elle reste telle quelle, et ses modifications ne sont pas enregistrées, tant que vous ne la remplacez pas par ce que pawbs affiche maintenant.',
    other: '{count} valeurs enregistrées n’ont pas pu être déchiffrées : elles sont endommagées sur cet appareil. Elles restent telles quelles, et leurs modifications ne sont pas enregistrées, tant que vous ne les remplacez pas par ce que pawbs affiche maintenant.',
  },
  'shell.storageTrouble.replace': 'Remplacer',

  // The site in use is in trouble: a notice at the bottom (SiteTrouble). {name}: the site's name, "e621".
  'shell.siteTrouble.theSite': 'Le site',
  'shell.siteTrouble.keyRefused': 'Clé API refusée',
  // {user}: the account's user name.
  'shell.siteTrouble.keyRefusedText': '{name} a refusé la clé API de {user}. Elle a peut-être expiré ou été supprimée sur le site : créez-en une nouvelle là-bas, puis saisissez-la dans Paramètres › Sites et compte.',
  'shell.siteTrouble.newKey': 'Créer une clé sur {site}',
  'shell.siteTrouble.blocked': '{name} vérifie les visiteurs',
  'shell.siteTrouble.down': '{name} rencontre des problèmes',
  'shell.siteTrouble.noAnswer': '{name} ne répond pas',
  'shell.siteTrouble.blockedText': 'Sa protection refuse pour l’instant les requêtes des applications. Le problème est chez {name}, pas dans votre connexion, et les applications ne peuvent pas passer sa vérification : cela se règle en général en quelques minutes.',
  // {status}: the error code the site answers with, "503".
  'shell.siteTrouble.downStatus': 'Il répond par des erreurs ({status}) : le problème est chez {name}, pas dans votre connexion.',
  'shell.siteTrouble.downText': 'Il répond par des erreurs : le problème est chez {name}, pas dans votre connexion.',
  'shell.siteTrouble.noAnswerText': 'Votre connexion fonctionne (pawbs répond), mais pas {name} : le site est peut-être hors service, ou bloqué sur ce réseau.',
  'shell.siteTrouble.clears': 'Ce message disparaît tout seul dès que {name} répond à nouveau ; pawbs vérifie toutes les minutes.',
  'shell.siteTrouble.asking': 'Vérification…',
  'shell.siteTrouble.tryNow': 'Réessayer maintenant',
  'shell.siteTrouble.open': 'Ouvrir {name}',
} satisfies Translation<typeof english>
