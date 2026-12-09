/* French: the messages of en/setup.ts. */
import type english from '../en/setup'
import type { Translation } from '../messages'

/* Setting up a device, receiving data from another one, backups. */
export default {
  // The first screen: the tagline under the name (SetupView).
  'setup.intro.lede': 'Une visionneuse rapide et privée pour e621 et e926',

  // The site to browse: e621, e926 or another address (SetupView).
  'setup.site.label': 'Site',
  // Tags on the choices: safe for work (e926), adults only (e621).
  'setup.site.sfw': 'Tout public',
  'setup.site.adult': '18+',
  'setup.site.customTitle': 'Un autre site avec la même API',
  // A button: another site, typed in.
  'setup.site.custom': 'Autre',
  'setup.site.back': 'Revenir à e621 et e926',
  // {path}: the address of the API's post list, "/posts.json".
  'setup.site.customHint': 'Tout site doté de la même API ({path}). Les requêtes partent directement de ce navigateur vers ce site.',
  'setup.site.hint': 'Les requêtes partent directement de ce navigateur vers le site.',

  // The account (SetupView).
  'setup.account.use': 'Utiliser un compte',
  'setup.account.user': 'Nom d’utilisateur',
  'setup.account.key': 'Clé API',
  // {create}: the link "Create one on e621"; {safe}: the link "Is it safe?".
  'setup.account.keyHint': 'Pas votre mot de passe : une clé API. {create}, nommez-la « pawbs », laissez-lui une date d’expiration et collez-la ici. Elle reste dans ce navigateur et n’est envoyée qu’à {site}. {safe}',
  'setup.account.createOn': 'Créez-en une sur {site}',
  'setup.account.safe': 'Est-ce sûr ?',
  'setup.account.keyHintOther': 'Utilisez une clé API issue des paramètres de votre compte sur le site, pas votre mot de passe. Elle est conservée dans le stockage de ce navigateur et envoyée uniquement au site, dans un en-tête Authorization.',

  // The steps while the site is reached and saved, and what went wrong (SetupView).
  'setup.step.reaching': 'Connexion au site',
  // {ms}: how long the site took to answer, in milliseconds.
  'setup.step.reached': 'Connexion au site · {ms} ms',
  'setup.step.account': 'Vérification du compte',
  // {name}: the account's user name; {level}: its level on the site ("Member").
  'setup.step.accountDone': 'Vérification du compte · {name}',
  'setup.step.accountLevel': 'Vérification du compte · {name} · {level}',
  'setup.step.saving': 'Enregistrement',
  'setup.step.noAddress': 'Saisissez l’adresse du site, par exemple https://site.example',
  'setup.step.noKey': 'Saisissez le nom d’utilisateur et la clé API, ou désactivez « Utiliser un compte » pour naviguer en invité',

  // The terms of use under the form (SetupView). {terms}: the link "e621’s terms of use".
  'setup.terms.accept': 'En utilisant pawbs, vous acceptez {terms}.',
  'setup.terms.siteTerms': 'les conditions d’utilisation d’{site}',
  'setup.terms.other': 'En utilisant pawbs, vous acceptez les conditions d’utilisation du site que vous consultez.',

  // The form's buttons (SetupView).
  'setup.actions.fromOtherTitle': 'Configurer cet appareil avec les données d’un autre',
  'setup.actions.fromOther': 'Depuis un autre appareil',
  'setup.actions.connecting': 'Connexion…',
  // A button: start browsing the site.
  'setup.actions.browse': 'Commencer',

  // What pawbs does, under the form, and the links to its pages (SetupView).
  'setup.facts.search': 'Recherche par tags avec autocomplétion et assistant de recherche',
  'setup.facts.lists': 'Favoris, pools, sets, ainsi que tags et recherches suivis avec le nombre de nouveaux posts',
  'setup.facts.app': 'Installable, hors ligne, sans pistage',
  'setup.facts.independent': 'pawbs est un projet indépendant, sans lien avec e621 ni e926.',
  'setup.links.label': 'À propos de pawbs',
  'setup.links.features': 'Fonctionnalités',
  // A page: how to install the app.
  'setup.links.install': 'Installation',
  'setup.links.faq': 'FAQ',
  'setup.links.about': 'À propos',
  'setup.links.privacy': 'Confidentialité',

  // Receiving another device's data: the page, its waits and failures (ReceiveView).
  'setup.receive.badLink': 'Ce lien n’est pas un transfert pawbs.',
  'setup.receive.noData': 'Ce transfert ne contient aucune donnée pawbs.',
  'setup.receive.failed': 'Le transfert a échoué.',
  'setup.receive.notStored': 'Ce navigateur n’a pas pu enregistrer les données',
  'setup.receive.received': 'Données reçues : rechargement',
  'setup.receive.title': 'Recevoir d’un autre appareil',
  'setup.receive.receiving': 'Réception et déchiffrement…',
  'setup.receive.applied': 'Reçu : rechargement…',
  'setup.receive.connecting': 'Connexion…',
  'setup.receive.unavailable': 'Indisponible ici',
  'setup.receive.unavailableText': 'Cette copie de pawbs est servie sans le relais de transfert. Déplacez plutôt vos données avec un fichier de sauvegarde (Paramètres › Données).',

  // Scanning the QR code or typing the code (ReceiveView). {send}: the button's name, "Send to another device".
  'setup.scan.cameraFailed': 'La caméra n’a pas pu démarrer : saisissez plutôt le code.',
  'setup.scan.howTo': 'Sur l’appareil qui contient vos données, ouvrez Paramètres › Données › {send}, puis scannez son code QR ou saisissez son code.',
  'setup.scan.send': 'Envoyer vers un autre appareil',
  'setup.scan.camera': 'Caméra',
  'setup.scan.starting': 'Démarrage de la caméra',
  'setup.scan.cameraHint': 'Scannez le code QR avec la caméra de cet appareil.',
  'setup.scan.cameraAgain': 'Réessayer la caméra',
  'setup.scan.useCamera': 'Utiliser la caméra',
  'setup.scan.notOurs': 'Ce n’est pas un code de transfert pawbs',
  'setup.scan.codeLabel': 'Ou saisissez le code à 8 chiffres',
  // A button: receive the data with the code typed.
  'setup.scan.receive': 'Recevoir',
  'setup.scan.codeHint': 'Chaque code ne sert qu’une fois, pendant 5 minutes. Les données transitent chiffrées.',

  // What was received, before it is used (ReceiveView).
  'setup.confirm.lede': 'Données reçues et déchiffrées sur cet appareil. Les utiliser ici ?',
  'setup.confirm.sites': 'Sites',
  'setup.confirm.favourites': 'Favoris',
  'setup.confirm.follows': 'Tags suivis',
  'setup.confirm.pools': 'Pools enregistrés',
  'setup.confirm.sets': 'Sets enregistrés',
  'setup.confirm.collections': 'Collections',
  // {hosts}: the sites' addresses, "e621.net, e926.net".
  'setup.confirm.hosts': 'Sites inclus : {hosts}',
  'setup.confirm.otherHosts': 'Ni e621.net ni e926.net : {hosts}. Vos recherches, et tout compte conservé ou saisi pour ce site, sont envoyés à cette adresse.',
  'setup.confirm.byLink': 'Ouvert depuis un lien',
  'setup.confirm.byLinkText': 'Ne l’utilisez que si vous l’avez envoyé vous-même, depuis votre autre appareil. Les données de quelqu’un d’autre remplacent vos sites et paramètres par les siens.',
  // {count}: the sites this browser has now.
  'setup.confirm.replaces': {
    one: 'Les données de ce navigateur ({count} site, favoris, collections, suivis, recherches et paramètres) sont remplacées par celles de l’autre appareil, puis la page se recharge : ce que l’autre appareil n’a pas est supprimé ici.',
    other: 'Les données de ce navigateur ({count} sites, favoris, collections, suivis, recherches et paramètres) sont remplacées par celles de l’autre appareil, puis la page se recharge : ce que l’autre appareil n’a pas est supprimé ici.',
  },
  'setup.confirm.setsUp': 'Vos sites, favoris, collections, suivis, recherches et paramètres seront mis en place ici, puis la page se rechargera.',
  'setup.confirm.usedUp': 'Ce transfert a déjà servi : si vous l’abandonnez, il faudra le renvoyer.',
  'setup.confirm.discard': 'Abandonner',
  'setup.confirm.replace': 'Remplacer les données de ce navigateur',
  'setup.confirm.use': 'Utiliser ces données',

  // A code sent from pawbs at another address (ReceiveView). {host}: that address, "pawbs.example".
  'setup.elsewhere.title': 'Envoyé depuis une autre adresse',
  'setup.elsewhere.text': 'Ce code vient de pawbs sur {host}. Les données restent liées à l’adresse où elles sont stockées : recevez-le depuis cette adresse.',
  'setup.elsewhere.scanAgain': 'Scanner à nouveau',
  'setup.elsewhere.open': 'Ouvrir {host}',

  // Nothing received (ReceiveView).
  'setup.notReceived.title': 'Non reçu',
  'setup.notReceived.retry': 'Réessayer',

  // Why the camera cannot read the code (composables/qrScanner).
  'setup.camera.noAccess': 'Ce navigateur ne donne accès à aucune caméra ici.',
  'setup.camera.refused': 'L’accès à la caméra a été refusé : autorisez-le dans le navigateur, ou saisissez plutôt le code.',
  'setup.camera.none': 'Aucune caméra n’a pu être ouverte : saisissez plutôt le code.',
  'setup.camera.noReader': 'Le lecteur de code n’a pas pu être chargé : saisissez plutôt le code.',

  // A transfer between devices that failed (services/transfer). {status}: an HTTP status, "503".
  'setup.transfer.goneCode': 'Aucun transfert n’attend sous ce code : vérifiez les chiffres. Chaque code ne sert qu’une fois, pendant 5 minutes.',
  'setup.transfer.gone': 'Ce transfert n’existe plus : il a déjà été reçu, a été annulé ou a expiré (5 minutes). Renvoyez-le.',
  'setup.transfer.tooMany': 'Trop de tentatives : attendez une minute et réessayez.',
  'setup.transfer.noAnswer': 'Le relais n’a pas répondu (erreur {status}).',
  'setup.transfer.tooLarge': 'Ces données sont trop volumineuses pour être transférées.',
  'setup.transfer.refused': 'Le relais a refusé le transfert (erreur {status}).',
  'setup.transfer.busy': 'Le relais est occupé : réessayez.',
  'setup.transfer.undecryptable': 'Ce transfert n’a pas pu être déchiffré : le code ou le code QR ne lui correspond pas.',
  'setup.transfer.digits': 'Le code compte 8 chiffres.',
  'setup.transfer.wrongCode': 'Ce transfert n’a pas pu être déchiffré avec ce code.',

  // The transfer service cannot be used just now: a notice (services/transfer, RelayNotice).
  'setup.relay.checkTitle': 'En attente de vérification',
  'setup.relay.checkText': 'La protection du site demande à ce navigateur de passer une vérification avant de laisser passer les transferts. Passez-la dans l’onglet qui s’ouvre : il se ferme tout seul une fois la vérification réussie, et ce message disparaît de lui-même.',
  'setup.relay.unreachable': 'Service de transfert injoignable',
  // {detail}: why, in a few words: one of the three below, or "HTTP 503".
  'setup.relay.unreachableText': 'Il n’a pas répondu ({detail}). Une connexion absente, une extension qui bloque les requêtes ou un redémarrage du serveur peuvent en être la cause.',
  'setup.relay.timeout': 'pas de réponse en 8 s',
  'setup.relay.offline': 'hors ligne',
  'setup.relay.failed': 'la requête n’a pas abouti',
  'setup.relay.passTitle': 'Ouvre un onglet qui se ferme tout seul une fois la vérification réussie',
  'setup.relay.pass': 'Passer la vérification',
  'setup.relay.asking': 'Demande…',
  'setup.relay.retry': 'Réessayer',

  // A backup that cannot be opened or stored (services/backupCrypto, services/backupData).
  'setup.backup.tooLarge': 'Ces données sont trop volumineuses.',
  'setup.backup.wrongPassword': 'Mot de passe incorrect, ou le fichier a été modifié après son enregistrement.',
  'setup.backup.newer': 'Cette sauvegarde chiffrée provient d’une version plus récente de pawbs : mettez d’abord pawbs à jour.',
  'setup.backup.damaged': 'Cette sauvegarde est endommagée.',
  'setup.backup.noGzip': 'Ce navigateur ne peut pas ouvrir les sauvegardes compressées : essayez un autre navigateur.',
  'setup.backup.tooLargeToOpen': 'Cette sauvegarde est trop volumineuse pour être ouverte dans un navigateur.',
} satisfies Translation<typeof english>
