/* The disguises' pages (as.html: src/disguise.ts, decoys/): their own small catalog, loaded without
   the rest of the app. Nothing here may name pawbs or hint at it: the page must pass for a plain
   calculator, notes or timer. */
export default {
  // The kinds of disguise (services/disguise): the name of one installed without a name of its own.
  'decoy.kind.calculator': 'Calculator',
  'decoy.kind.notes': 'Notes',
  'decoy.kind.timer': 'Timer',

  // A disguise's page offering to install itself (disguise.ts). {name}: the disguise's name.
  'decoy.install.offer': 'Install {name} on this device',
  'decoy.install.ios': 'Tap Share, then Add to Home Screen',
  'decoy.install.install': 'Install',
  'decoy.install.ok': 'OK',
  'decoy.install.notNow': 'Not now',

  // The calculator disguise (decoys/calculator): its keys as screen readers name them, and the
  // result of a division by zero.
  'decoy.calculator.divide': 'divide',
  'decoy.calculator.times': 'times',
  'decoy.calculator.minus': 'minus',
  'decoy.calculator.plus': 'plus',
  'decoy.calculator.plusMinus': 'plus or minus',
  'decoy.calculator.delete': 'delete',
  'decoy.calculator.clear': 'clear',
  'decoy.calculator.error': 'Error',
  // The decimal sign, on its key and in the numbers shown.
  'decoy.calculator.point': '.',

  // The notes disguise (decoys/notes).
  'decoy.notes.search': 'Search notes',
  'decoy.notes.noMatch': 'No matching notes',
  'decoy.notes.none': 'No notes yet. Tap + to write one.',
  // A note with nothing on its first line.
  'decoy.notes.untitled': 'Untitled',
  'decoy.notes.new': 'New note',
  // The buttons of an open note, as screen readers name them.
  'decoy.notes.back': 'Back',
  'decoy.notes.delete': 'Delete',
  // The empty note's field.
  'decoy.notes.note': 'Note',

  // The timer disguise (decoys/timer).
  'decoy.timer.time': 'Time, minutes and seconds',
  // A preset duration: "5 min".
  'decoy.timer.minutes': '{n} min',
  'decoy.timer.reset': 'Reset',
  'decoy.timer.start': 'Start',
  'decoy.timer.pause': 'Pause',
} as const
