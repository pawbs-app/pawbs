/* The lock screen, encrypted data, disguises. */
export default {
  // The lock screen (LockScreen).
  'lock.screen.locked': 'Locked',
  'lock.screen.unlockPasskey': 'Unlock with a passkey',
  // Between the passkey button and the password or recovery code field.
  'lock.screen.or': 'or',
  'lock.screen.unlocking': 'Unlocking…',
  'lock.screen.unlock': 'Unlock',
  'lock.screen.hideRecovery': 'Hide the recovery code',
  'lock.screen.cantUnlock': 'Can’t unlock?',
  // {methods}: the ways to unlock that are set (lock.screen.way*, listed with lock.screen.ways2 / ways3).
  'lock.screen.eraseHint': 'pawbs opens with {methods}. Without any of them, the data on this device cannot be opened by anyone: the only way on is to erase it (favourites, history, follows, settings, sign-ins) and start over.',
  'lock.screen.wayPasskey': 'a passkey',
  'lock.screen.wayPassword': 'the password',
  'lock.screen.wayRecovery': 'the recovery code',
  // Two or three of the ways above, in this order.
  'lock.screen.ways2': '{a}, {b}',
  'lock.screen.ways3': '{a}, {b}, {c}',
  'lock.screen.erase': 'Erase and start over',
  // {error}: what went wrong, as the browser or the system words it.
  'lock.screen.failed': 'pawbs could not be unlocked: {error}',

  // Ways to unlock, on the lock screen and in Settings › Privacy.
  'lock.unlock.waitingPasskey': 'Waiting for the passkey…',
  'lock.unlock.passkeyNotUsed': 'The passkey was not used.',
  'lock.unlock.recoveryCode': 'Recovery code',
  'lock.unlock.usePassword': 'Use the password',
  'lock.unlock.useRecovery': 'Use the recovery code',

  // Why the encrypted data did not open, or a passkey could not be made (services/vault).
  'lock.vault.notUnlocked': 'That did not unlock pawbs.',
  'lock.vault.noPrf': 'This browser or this passkey cannot encrypt (it lacks the PRF extension). Use a password, or a passkey kept elsewhere (a phone, a password manager, a security key).',
  'lock.vault.wrongPassword': 'Wrong password.',
  'lock.vault.wrongCode': 'Wrong recovery code.',
  'lock.vault.wrongPasskey': 'This passkey did not unlock pawbs.',
  'lock.vault.noPassword': 'No password is set.',
  'lock.vault.noCode': 'No recovery code is set.',
  'lock.vault.passkeyNotUsed': 'No passkey was used.',
  'lock.vault.passkeyNotMade': 'No passkey was made.',
  'lock.vault.noPasskey': 'No passkey is set.',
  'lock.vault.otherPasskey': 'This passkey is not one of pawbs’s.',

  // How each kind of disguise is opened with its code (shown after “To open pawbs:” in Settings ›
  // Privacy › Disguise). The kinds' names are in decoy.ts.
  'lock.kind.calculatorHow': 'Type your code, then =',
  'lock.kind.notesHow': 'Save a note whose first line is your word',
  'lock.kind.timerHow': 'Tap the time, type your code (1234 makes 12:34), then start it',
} as const
