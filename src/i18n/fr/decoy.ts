/* French: the messages of en/decoy.ts. */
import type english from '../en/decoy'
import type { Translation } from '../messages'

/* The disguises' pages (as.html: src/disguise.ts, decoys/): their own small catalog, loaded without
   the rest of the app. Nothing here may name pawbs or hint at it: the page must pass for a plain
   calculator, notes or timer. */
export default {
  // The kinds of disguise (services/disguise): the name of one installed without a name of its own.
  'decoy.kind.calculator': 'Calculatrice',
  'decoy.kind.notes': 'Notes',
  'decoy.kind.timer': 'Minuteur',

  // A disguise's page offering to install itself (disguise.ts). {name}: the disguise's name.
  'decoy.install.offer': 'Installer {name} sur cet appareil',
  'decoy.install.ios': 'Touchez Partager, puis « Sur l’écran d’accueil »',
  'decoy.install.install': 'Installer',
  'decoy.install.ok': 'OK',
  'decoy.install.notNow': 'Plus tard',

  // The calculator disguise (decoys/calculator): its keys as screen readers name them, and the
  // result of a division by zero.
  'decoy.calculator.divide': 'divisé par',
  'decoy.calculator.times': 'multiplié par',
  'decoy.calculator.minus': 'moins',
  'decoy.calculator.plus': 'plus',
  'decoy.calculator.plusMinus': 'plus ou moins',
  'decoy.calculator.delete': 'supprimer',
  'decoy.calculator.clear': 'tout effacer',
  'decoy.calculator.error': 'Erreur',
  // The decimal sign, on its key and in the numbers shown.
  'decoy.calculator.point': ',',

  // The notes disguise (decoys/notes).
  'decoy.notes.search': 'Rechercher dans les notes',
  'decoy.notes.noMatch': 'Aucune note trouvée',
  'decoy.notes.none': 'Aucune note. Touchez + pour en écrire une.',
  // A note with nothing on its first line.
  'decoy.notes.untitled': 'Sans titre',
  'decoy.notes.new': 'Nouvelle note',
  // The buttons of an open note, as screen readers name them.
  'decoy.notes.back': 'Retour',
  'decoy.notes.delete': 'Supprimer',
  // The empty note's field.
  'decoy.notes.note': 'Note',

  // The timer disguise (decoys/timer).
  'decoy.timer.time': 'Durée en minutes et secondes',
  // A preset duration: "5 min".
  'decoy.timer.minutes': '{n} min',
  'decoy.timer.reset': 'Réinitialiser',
  'decoy.timer.start': 'Démarrer',
  'decoy.timer.pause': 'Pause',
} satisfies Translation<typeof english>
