/* French: the messages of en/lock.ts. */
import type english from '../en/lock'
import type { Translation } from '../messages'

/* The lock screen, encrypted data, disguises. */
export default {
  // The lock screen (LockScreen).
  'lock.screen.locked': 'Verrouillé',
  'lock.screen.unlockPasskey': 'Déverrouiller avec une clé d’accès',
  // Between the passkey button and the password or recovery code field.
  'lock.screen.or': 'ou',
  'lock.screen.unlocking': 'Déverrouillage…',
  'lock.screen.unlock': 'Déverrouiller',
  'lock.screen.hideRecovery': 'Masquer le code de récupération',
  'lock.screen.cantUnlock': 'Impossible de déverrouiller ?',
  // {methods}: the ways to unlock that are set (lock.screen.way*, listed with lock.screen.ways2 / ways3).
  'lock.screen.eraseHint': 'pawbs s’ouvre avec {methods}. Sans cela, personne ne peut ouvrir les données de cet appareil : la seule solution est de les effacer (favoris, historique, suivis, paramètres, identifiants) et de repartir de zéro.',
  'lock.screen.wayPasskey': 'une clé d’accès',
  'lock.screen.wayPassword': 'le mot de passe',
  'lock.screen.wayRecovery': 'le code de récupération',
  // Two or three of the ways above, in this order.
  'lock.screen.ways2': '{a} ou {b}',
  'lock.screen.ways3': '{a}, {b} ou {c}',
  'lock.screen.erase': 'Tout effacer et recommencer',
  // {error}: what went wrong, as the browser or the system words it.
  'lock.screen.failed': 'Impossible de déverrouiller pawbs : {error}',

  // Ways to unlock, on the lock screen and in Settings › Privacy.
  'lock.unlock.waitingPasskey': 'En attente de la clé d’accès…',
  'lock.unlock.passkeyNotUsed': 'La clé d’accès n’a pas été utilisée.',
  'lock.unlock.recoveryCode': 'Code de récupération',
  'lock.unlock.usePassword': 'Utiliser le mot de passe',
  'lock.unlock.useRecovery': 'Utiliser le code de récupération',

  // Why the encrypted data did not open, or a passkey could not be made (services/vault).
  'lock.vault.notUnlocked': 'Le déverrouillage de pawbs a échoué.',
  'lock.vault.noPrf': 'Ce navigateur ou cette clé d’accès ne permet pas le chiffrement (l’extension PRF manque). Utilisez un mot de passe, ou une clé d’accès conservée ailleurs (un téléphone, un gestionnaire de mots de passe, une clé de sécurité).',
  'lock.vault.wrongPassword': 'Mot de passe incorrect.',
  'lock.vault.wrongCode': 'Code de récupération incorrect.',
  'lock.vault.wrongPasskey': 'Cette clé d’accès ne déverrouille pas pawbs.',
  'lock.vault.noPassword': 'Aucun mot de passe n’est défini.',
  'lock.vault.noCode': 'Aucun code de récupération n’est défini.',
  'lock.vault.passkeyNotUsed': 'Aucune clé d’accès n’a été utilisée.',
  'lock.vault.passkeyNotMade': 'Aucune clé d’accès n’a été créée.',
  'lock.vault.noPasskey': 'Aucune clé d’accès n’est définie.',
  'lock.vault.otherPasskey': 'Cette clé d’accès n’appartient pas à pawbs.',

  // How each kind of disguise is opened with its code (shown after “To open pawbs:” in Settings ›
  // Privacy › Disguise). The kinds' names are in decoy.ts.
  'lock.kind.calculatorHow': 'tapez votre code, puis =',
  'lock.kind.notesHow': 'enregistrez une note dont la première ligne est votre mot',
  'lock.kind.timerHow': 'touchez la durée, tapez votre code (1234 donne 12:34), puis lancez le minuteur',
} satisfies Translation<typeof english>
