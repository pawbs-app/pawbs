/* French: the messages of en/privacy.ts. */
import type english from '../en/privacy'
import type { Translation } from '../messages'

/* Settings › Privacy and sending to another device (loaded with the Settings page). */
export default {
  // Settings › Privacy › Encryption (PrivacySettings). {date}: a day ("3 Dec 2026").
  'privacy.encryption.heading': 'Chiffrement',
  'privacy.encryption.intro': 'Chiffrez tout ce que pawbs garde sur cet appareil : favoris, historique, suivis, recherches, paramètres et identifiants. pawbs s’ouvre alors sur un écran de verrouillage, se déverrouille avec une clé d’accès ou un mot de passe, et se reverrouille de lui-même au bout d’un moment.',
  'privacy.encryption.notCovered': 'Non chiffrés : le cache d’images propre au navigateur et son historique des adresses visitées (une fenêtre de navigation privée, ou un navigateur qui les efface à sa fermeture, s’en charge).',
  'privacy.encryption.turnOn': 'Activer le chiffrement…',
  'privacy.encryption.unavailable': 'Indisponible ici : le chiffrement nécessite une page sécurisée (HTTPS) et la base de données du navigateur (IndexedDB).',
  'privacy.encryption.onSince': 'Activé depuis le {date}. Ce que pawbs garde sur cet appareil est chiffré et se déverrouille avec l’un de ces moyens :',
  // After a passkey's name.
  'privacy.encryption.passkeyAdded': '(clé d’accès, ajoutée le {date})',
  'privacy.encryption.onlyWay': 'Le seul moyen de déverrouiller (hormis le code de récupération)',
  // After “Password”.
  'privacy.encryption.passwordSet': 'défini le {date}',
  'privacy.encryption.change': 'Modifier…',
  // After “Recovery code”.
  'privacy.encryption.codeMade': 'créé le {date}',
  'privacy.encryption.newCode': 'En créer un nouveau…',
  'privacy.encryption.lockNow': 'Verrouiller maintenant',
  'privacy.encryption.addPasskey': 'Ajouter une clé d’accès…',
  'privacy.encryption.setPassword': 'Définir un mot de passe…',
  'privacy.encryption.turnOff': 'Désactiver le chiffrement…',

  // Settings › Privacy › Auto-lock.
  'privacy.autoLock.heading': 'Verrouillage automatique',
  'privacy.autoLock.idle': 'Verrouiller après un temps d’inactivité',
  'privacy.autoLock.idleHint': '(une vidéo en lecture ou un diaporama en cours compte comme une activité)',
  'privacy.autoLock.hidden': 'Verrouiller quand pawbs est en arrière-plan',
  'privacy.autoLock.hiddenHint': '(une autre application ou un autre onglet, l’écran verrouillé)',
  // The choices: how long without use, or how long in the background.
  'privacy.autoLock.minutes': { one: '{count} minute', other: '{count} minutes' },
  'privacy.autoLock.hours': { one: '{count} heure', other: '{count} heures' },
  'privacy.autoLock.never': 'Jamais',
  'privacy.autoLock.atOnce': 'Immédiatement',
  'privacy.autoLock.after': { one: 'Après {count} minute', other: 'Après {count} minutes' },

  // Settings › Privacy › Private session: the section and its switch.
  'privacy.session.title': 'Session privée',
  'privacy.session.hint': '(rien n’est ajouté à l’historique, aux posts vus ni aux recherches récentes tant qu’elle est activée)',

  // Settings › Privacy › Browser history.
  'privacy.history.heading': 'Historique du navigateur',
  'privacy.history.traceless': 'Ne laisser aucune trace dans l’historique du navigateur',
  // {address}: this site's address; {title}: "pawbs" or a disguise's name; {more}: one of the three
  // sentences below.
  'privacy.history.tracelessHint': '(l’adresse reste {address} et le titre de l’onglet {title}, quelle que soit la page ouverte : aucune recherche, aucun tag ni aucun post dans l’historique ou dans les suggestions de la barre d’adresse ; le retour en arrière fonctionne toujours. {more})',
  'privacy.history.inDisguise': 'Un camouflage fonctionne toujours ainsi',
  'privacy.history.inApp': 'Activé par défaut dans l’application installée ; le modifier recharge pawbs',
  'privacy.history.inBrowser': 'Dans ce navigateur, sur cet appareil ; l’application installée l’active par défaut. Le modifier recharge pawbs',
  'privacy.history.keyboard': 'Votre clavier peut quand même apprendre les mots tapés dans pawbs (Android permet aux applications de l’empêcher, pas aux pages web) ; le mode incognito du clavier d’un téléphone, ou le choix des tags dans les suggestions, l’évite.',

  // Settings › Privacy › In the background.
  'privacy.background.heading': 'En arrière-plan',
  'privacy.background.cover': 'Masquer pawbs dans le sélecteur d’applications',
  'privacy.background.coverHint': '(son contenu est masqué tant que pawbs est en arrière-plan ; c’est le système qui choisit quand il prend son aperçu, l’effet n’est donc pas garanti)',

  // The dialog that turns encryption on or off and changes the ways to unlock (PrivacySettings).
  'privacy.flow.titleSetup': 'Activer le chiffrement',
  'privacy.flow.titleAddPasskey': 'Ajouter une clé d’accès',
  'privacy.flow.titleRecovery': 'Nouveau code de récupération',
  'privacy.flow.titleRemove': 'Retirer',
  'privacy.flow.titleOff': 'Désactiver le chiffrement',
  // {name}: the passkey's name.
  'privacy.flow.removePasskey': 'Retirer // {name}',
  'privacy.flow.removePassword': 'Retirer // mot de passe',
  'privacy.flow.verifyRemove': 'Pour confirmer ce retrait, utilisez un moyen de déverrouiller pawbs.',
  'privacy.flow.verify': 'Confirmez d’abord avec un moyen de déverrouiller pawbs.',
  'privacy.flow.usePasskey': 'Utiliser une clé d’accès',
  'privacy.flow.checking': 'Vérification…',
  'privacy.flow.confirm': 'Confirmer',
  'privacy.flow.how': 'Comment déverrouiller pawbs ? Un code de récupération est aussi créé, en cas de perte.',
  'privacy.flow.passkey': 'Clé d’accès',
  'privacy.flow.passkeyHint': 'Empreinte digitale, visage ou code PIN, depuis cet appareil, un téléphone ou une clé de sécurité. Nécessite un navigateur et une clé d’accès compatibles avec le chiffrement (PRF) : pawbs le vérifie.',
  'privacy.flow.passwordHint': 'Fonctionne dans tous les navigateurs. Le déverrouillage prend environ une seconde.',
  'privacy.flow.choosePassword': 'Choisissez un mot de passe : impossible de le retrouver en cas d’oubli, il ne restera que le code de récupération.',
  'privacy.flow.newPassword': 'Nouveau mot de passe',
  'privacy.flow.passwordAgain': 'Confirmation du mot de passe',
  'privacy.flow.tooShort': 'Au moins 8 caractères.',
  'privacy.flow.differ': 'Les deux mots de passe ne correspondent pas.',
  'privacy.flow.passkeyHow': 'Votre navigateur va demander où enregistrer la clé d’accès (cet appareil, un téléphone, un gestionnaire de mots de passe, une clé de sécurité), puis une empreinte digitale, votre visage ou un code PIN. Certains le demandent deux fois.',
  'privacy.flow.passkeyExists': 'Cet authentificateur contient déjà une clé d’accès pour pawbs.',
  // A new passkey's name until the user changes it, from the kind of device (iPhone, iPad and Mac
  // are used as they are).
  'privacy.device.androidPhone': 'Téléphone Android',
  'privacy.device.androidTablet': 'Tablette Android',
  'privacy.device.windows': 'Ordinateur Windows',
  'privacy.device.linux': 'Ordinateur Linux',
  'privacy.device.other': 'Cet appareil',
  // The new recovery code: when encryption is turned on, and when a new one replaces the old.
  'privacy.flow.codeSetup': 'Votre code de récupération. Il déverrouille pawbs en cas de perte du mot de passe ou de la clé d’accès : conservez-le en lieu sûr, à l’abri des regards (dans un gestionnaire de mots de passe, sur papier). Il n’est affiché qu’une fois, maintenant.',
  'privacy.flow.codeNew': 'Votre code de récupération. Il déverrouille pawbs si tous les autres moyens sont perdus : conservez-le en lieu sûr, à l’abri des regards (dans un gestionnaire de mots de passe, sur papier). Il n’est affiché qu’une fois, maintenant.',
  'privacy.flow.copied': 'Copié',
  'privacy.flow.copy': 'Copier',
  'privacy.flow.saveFile': 'Enregistrer dans un fichier',
  'privacy.flow.kept': 'Je l’ai mis en lieu sûr',
  'privacy.flow.alsoCover': 'Masquer aussi pawbs dans le sélecteur d’applications',
  'privacy.flow.offConfirm': 'Tout ce que pawbs garde sur cet appareil est de nouveau stocké en clair, et pawbs ne se verrouille plus.',
  'privacy.flow.offPasskeys': 'Les clés d’accès restent dans leurs authentificateurs : supprimez-les là-bas si vous le souhaitez.',
  'privacy.flow.working': 'En cours…',
  'privacy.flow.next': 'Suivant',
  'privacy.flow.createPasskey': 'Créer la clé d’accès',
  'privacy.flow.encrypting': 'Chiffrement…',
  'privacy.flow.turnOn': 'Activer le chiffrement',
  'privacy.flow.useNewCode': 'Utiliser le nouveau code',
  'privacy.flow.decrypting': 'Déchiffrement…',
  'privacy.flow.turnOff': 'Désactiver le chiffrement',

  // Messages once a change to encryption is saved. {name}: the passkey's name.
  'privacy.done.passwordChanged': 'Mot de passe modifié',
  'privacy.done.passwordSet': 'Mot de passe défini',
  'privacy.done.passkeyAdded': 'Clé d’accès « {name} » ajoutée',
  'privacy.done.on': 'Chiffrement activé : pawbs s’ouvre désormais sur son écran de verrouillage',
  'privacy.done.newCode': 'Nouveau code de récupération enregistré : l’ancien ne fonctionne plus',
  'privacy.done.passkeyRemoved': 'Clé d’accès « {name} » retirée',
  'privacy.done.passwordRemoved': 'Mot de passe retiré',
  'privacy.done.off': 'Chiffrement désactivé',

  // The recovery code saved as a text file, a message a line. {host}: this site's address; {date}: today.
  'privacy.codeFile.title': 'Code de récupération pawbs',
  'privacy.codeFile.unlocks': 'Créé le {date}, il déverrouille les données chiffrées de pawbs sur {host}.',
  'privacy.codeFile.keep': 'Conservez-le en lieu sûr, à l’abri des regards. Un code plus récent le remplace.',

  // Settings › Privacy › Disguise (DisguiseSettings).
  'privacy.disguise.heading': 'Camouflage',
  // {name}: the disguise's name ("Calculator").
  'privacy.disguise.current': 'Voici pawbs sous son camouflage « {name} » : il s’ouvre sur le leurre, et seul votre code mène ici. Après une demi-minute en arrière-plan, il revient au leurre.',
  'privacy.disguise.intro': 'Installez pawbs camouflé en calculatrice, en bloc-notes ou en minuteur : son propre nom et sa propre icône sur l’écran d’accueil, et à l’ouverture, une application qui fonctionne vraiment. Depuis celle-ci, votre code ouvre pawbs, avec les mêmes données qu’ici. Le camouflage ne laisse rien dans l’historique du navigateur, n’affiche aucun compteur sur son icône, et revient au leurre après une demi-minute en arrière-plan. Le sélecteur d’applications peut encore montrer son dernier écran (c’est le système qui prend cette capture), et les infos de l’application sur le téléphone comme les paramètres de site du navigateur indiquent pawbs.app.',
  'privacy.disguise.setUp': 'Configurer un camouflage…',
  'privacy.disguise.codeSet': 'Un code est défini : un nouveau le remplacera.',
  'privacy.disguise.title': 'Installer camouflé',
  // The choice of a calculator, notes or a timer.
  'privacy.disguise.kinds': 'Camouflage',
  'privacy.disguise.colour': 'Couleur',
  'privacy.disguise.code': 'Code',
  'privacy.disguise.word': 'Mot',
  // The code or word typed a second time.
  'privacy.disguise.again': 'Confirmation',
  // {how}: what to do in the disguise (lock.kind.calculatorHow…).
  'privacy.disguise.toOpen': 'Pour ouvrir pawbs : {how}.',
  'privacy.disguise.timerDigits': 'Quatre chiffres, les minutes puis les secondes.',
  'privacy.disguise.digits': 'De 4 à 8 chiffres.',
  'privacy.disguise.oneWord': 'Un seul mot.',
  'privacy.disguise.otherwise': 'Pour tout le reste, l’application fonctionne normalement.',
  'privacy.disguise.next': 'Sa page s’ouvre ensuite et propose de l’installer. Gardez bien le code : sans lui, pawbs ne s’ouvre plus que depuis pawbs.app.',
  // {name}: the disguise's name.
  'privacy.disguise.open': 'Ouvrir {name}',
  // What is wrong with the code typed.
  'privacy.disguise.timerCode': 'Le code d’un minuteur compte 4 chiffres : les minutes puis les secondes (1234 donne 12:34).',
  'privacy.disguise.seconds': 'Les deux derniers chiffres sont les secondes : de 00 à 59.',
  'privacy.disguise.codeLength': 'Un code de 4 à 8 chiffres.',
  'privacy.disguise.wordLength': 'Un seul mot, d’au moins 3 lettres.',
  'privacy.disguise.mismatch': 'Les deux ne correspondent pas.',
  'privacy.disguise.notKept': 'Ce navigateur n’a pas pu enregistrer le code.',

  // Sending this browser's data to another device (SendDialog).
  'privacy.send.title': 'Envoyer vers un autre appareil',
  'privacy.send.sending': 'Chiffrement et envoi…',
  'privacy.send.qr': 'Code QR à scanner avec l’autre appareil',
  // {receive}, {fromDevice}: the two messages below, in bold.
  'privacy.send.how': 'Sur l’autre appareil, scannez ce code depuis pawbs : Paramètres › Données › {receive} ou, s’il n’est pas encore configuré, {fromDevice}. Une application photo fonctionne aussi, mais elle ouvre le navigateur par défaut, qui n’est peut-être pas celui où pawbs est installé.',
  'privacy.send.receive': 'Recevoir d’un autre appareil',
  'privacy.send.fromDevice': 'Depuis un autre appareil',
  'privacy.send.typeCode': 'Ou saisissez ce code',
  'privacy.send.askCodeTitle': 'Créer un code à 8 chiffres à saisir sur l’autre appareil',
  'privacy.send.askCode': 'Scan impossible ? Utiliser un code',
  // {time}: minutes and seconds left ("4:59"), in bold.
  'privacy.send.expires': 'Expire dans {time} // valable une fois',
  'privacy.send.waiting': 'En attente de l’autre appareil…',
  'privacy.send.taken': 'L’autre appareil a reçu les données.',
  'privacy.send.expired': 'Expiré',
  'privacy.send.expiredHint': 'Rien n’a été reçu en 5 minutes. Le relais a effacé le transfert.',
  'privacy.send.failed': 'Non envoyé',
  'privacy.send.codeLess': 'Données chiffrées sur cet appareil. Un code saisi les protège moins bien que le code QR : scannez plutôt quand c’est possible.',
  'privacy.send.encrypted': 'Données chiffrées sur cet appareil ; le relais ne peut pas les lire.',
  'privacy.send.retry': 'Réessayer',
} satisfies Translation<typeof english>
