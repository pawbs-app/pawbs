/* Settings › Privacy and sending to another device (loaded with the Settings page). */
export default {
  // Settings › Privacy › Encryption (PrivacySettings). {date}: a day ("3 Dec 2026").
  'privacy.encryption.heading': 'Encryption',
  'privacy.encryption.intro': 'Encrypt everything pawbs keeps on this device: favourites, history, follows, searches, settings and sign-ins. pawbs then opens on a lock screen, unlocked with a passkey or a password, and locks itself after a while.',
  'privacy.encryption.notCovered': 'Not covered: the browser’s own cache of pictures and its history of visited addresses (a private window, or the browser clearing them when it closes, covers those).',
  'privacy.encryption.turnOn': 'Turn on encryption…',
  'privacy.encryption.unavailable': 'Not available here: encryption needs a secure page (HTTPS) and the browser’s database (IndexedDB).',
  'privacy.encryption.onSince': 'On since {date}. What pawbs keeps on this device is encrypted, and opens with one of these:',
  // After a passkey's name.
  'privacy.encryption.passkeyAdded': 'passkey, added {date}',
  'privacy.encryption.onlyWay': 'The only way to unlock (besides the recovery code)',
  // After “Password”.
  'privacy.encryption.passwordSet': 'set {date}',
  'privacy.encryption.change': 'Change…',
  // After “Recovery code”.
  'privacy.encryption.codeMade': 'made {date}',
  'privacy.encryption.newCode': 'Make a new one…',
  'privacy.encryption.lockNow': 'Lock now',
  'privacy.encryption.addPasskey': 'Add a passkey…',
  'privacy.encryption.setPassword': 'Set a password…',
  'privacy.encryption.turnOff': 'Turn off encryption…',

  // Settings › Privacy › Auto-lock.
  'privacy.autoLock.heading': 'Auto-lock',
  'privacy.autoLock.idle': 'Lock after a time without use',
  'privacy.autoLock.idleHint': '(a playing video or slideshow counts as use)',
  'privacy.autoLock.hidden': 'Lock while pawbs is in the background',
  'privacy.autoLock.hiddenHint': '(another app or tab, a locked screen)',
  // The choices: how long without use, or how long in the background.
  'privacy.autoLock.minutes': { one: '{count} minute', other: '{count} minutes' },
  'privacy.autoLock.hours': { one: '{count} hour', other: '{count} hours' },
  'privacy.autoLock.never': 'Never',
  'privacy.autoLock.atOnce': 'At once',
  'privacy.autoLock.after': { one: 'After {count} minute', other: 'After {count} minutes' },

  // Settings › Privacy › Private session: the section and its switch.
  'privacy.session.title': 'Private session',
  'privacy.session.hint': '(nothing added to the history, the posts seen or the recent searches until turned off)',

  // Settings › Privacy › Browser history.
  'privacy.history.heading': 'Browser history',
  'privacy.history.traceless': 'Leave no trace in the browser’s history',
  // {address}: this site's address; {title}: "pawbs" or a disguise's name; {more}: one of the three
  // sentences below.
  'privacy.history.tracelessHint': '(the address stays {address} and the tab’s title {title}, whatever is open: no searches, tags or posts in the history or the address bar’s suggestions; Back still works. {more})',
  'privacy.history.inDisguise': 'A disguise is always this way',
  'privacy.history.inApp': 'On by default in the installed app; pawbs reloads to switch',
  'privacy.history.inBrowser': 'In this browser, on this device; the installed app has it on by default. pawbs reloads to switch',
  'privacy.history.keyboard': 'Your keyboard may still learn words typed in pawbs (Android lets apps opt out, not web pages); a phone keyboard’s incognito mode, or picking tags from the suggestions, avoids that.',

  // Settings › Privacy › In the background.
  'privacy.background.heading': 'In the background',
  'privacy.background.cover': 'Hide pawbs in the app switcher',
  'privacy.background.coverHint': '(its content is covered while pawbs is in the background; the system decides when it takes its preview, so this does its best)',

  // The dialog that turns encryption on or off and changes the ways to unlock (PrivacySettings).
  'privacy.flow.titleSetup': 'Turn on encryption',
  'privacy.flow.titleAddPasskey': 'Add a passkey',
  'privacy.flow.titleRecovery': 'New recovery code',
  'privacy.flow.titleRemove': 'Remove',
  'privacy.flow.titleOff': 'Turn off encryption',
  // {name}: the passkey's name.
  'privacy.flow.removePasskey': 'Remove // {name}',
  'privacy.flow.removePassword': 'Remove // password',
  'privacy.flow.verifyRemove': 'To remove it, confirm with a way to unlock pawbs.',
  'privacy.flow.verify': 'First, confirm with a way to unlock pawbs.',
  'privacy.flow.usePasskey': 'Use a passkey',
  'privacy.flow.checking': 'Checking…',
  'privacy.flow.confirm': 'Confirm',
  'privacy.flow.how': 'How should pawbs be unlocked? A recovery code is made too, for when that is lost.',
  'privacy.flow.passkey': 'Passkey',
  'privacy.flow.passkeyHint': 'Fingerprint, face or PIN, from this device, a phone or a security key. Needs a browser and passkey that support encryption (PRF): pawbs checks.',
  'privacy.flow.passwordHint': 'Works in every browser. Unlocking takes about a second.',
  'privacy.flow.choosePassword': 'Choose a password: there is no way to find it again, only the recovery code.',
  'privacy.flow.newPassword': 'New password',
  'privacy.flow.passwordAgain': 'Password again',
  'privacy.flow.tooShort': 'At least 8 characters.',
  'privacy.flow.differ': 'The two passwords differ.',
  'privacy.flow.passkeyHow': 'Your browser now asks where to keep the passkey (this device, a phone, a password manager, a security key), then for a fingerprint, face or PIN. Some ask twice.',
  'privacy.flow.passkeyExists': 'This authenticator already holds a passkey for pawbs.',
  // A new passkey's name until the user changes it, from the kind of device (iPhone, iPad and Mac
  // are used as they are).
  'privacy.device.androidPhone': 'Android phone',
  'privacy.device.androidTablet': 'Android tablet',
  'privacy.device.windows': 'Windows computer',
  'privacy.device.linux': 'Linux computer',
  'privacy.device.other': 'This device',
  // The new recovery code: when encryption is turned on, and when a new one replaces the old.
  'privacy.flow.codeSetup': 'Your recovery code. It unlocks pawbs when the password or passkey is lost: keep it somewhere safe and private (a password manager, on paper). It is shown only now.',
  'privacy.flow.codeNew': 'Your recovery code. It unlocks pawbs when every other way is lost: keep it somewhere safe and private (a password manager, on paper). It is shown only now.',
  'privacy.flow.copied': 'Copied',
  'privacy.flow.copy': 'Copy',
  'privacy.flow.saveFile': 'Save as a file',
  'privacy.flow.kept': 'I’ve kept it somewhere safe',
  'privacy.flow.alsoCover': 'Also hide pawbs in the app switcher',
  'privacy.flow.offConfirm': 'Everything pawbs keeps on this device is stored readable again, and pawbs no longer locks.',
  'privacy.flow.offPasskeys': 'The passkeys stay in their authenticators: remove them there if you like.',
  'privacy.flow.working': 'Working…',
  'privacy.flow.next': 'Next',
  'privacy.flow.createPasskey': 'Create the passkey',
  'privacy.flow.encrypting': 'Encrypting…',
  'privacy.flow.turnOn': 'Turn on encryption',
  'privacy.flow.useNewCode': 'Use the new code',
  'privacy.flow.decrypting': 'Decrypting…',
  'privacy.flow.turnOff': 'Turn off encryption',

  // Messages once a change to encryption is saved. {name}: the passkey's name.
  'privacy.done.passwordChanged': 'Password changed',
  'privacy.done.passwordSet': 'Password set',
  'privacy.done.passkeyAdded': 'Passkey “{name}” added',
  'privacy.done.on': 'Encryption is on: pawbs now opens on its lock screen',
  'privacy.done.newCode': 'New recovery code saved: the old one no longer works',
  'privacy.done.passkeyRemoved': 'Passkey “{name}” removed',
  'privacy.done.passwordRemoved': 'Password removed',
  'privacy.done.off': 'Encryption is off',

  // The recovery code saved as a text file, a message a line. {host}: this site's address; {date}: today.
  'privacy.codeFile.title': 'pawbs recovery code',
  'privacy.codeFile.unlocks': 'It unlocks the encrypted data of pawbs at {host}, made on {date}.',
  'privacy.codeFile.keep': 'Keep it somewhere safe and private. A newer code replaces it.',

  // Settings › Privacy › Disguise (DisguiseSettings).
  'privacy.disguise.heading': 'Disguise',
  // {name}: the disguise's name ("Calculator").
  'privacy.disguise.current': 'This is pawbs in its {name} disguise: it opens on the decoy, and here only with your code. After half a minute in the background it is the decoy again.',
  'privacy.disguise.intro': 'Install pawbs as a calculator, notes or a timer: its own name and icon on the home screen, opening on one that works. Your code opens pawbs from it, with the same data as here. It leaves nothing in the browser’s history and shows no count on its icon, and half a minute in the background brings back the decoy. The app switcher may still show the last screen it had (the system takes that picture), and the phone’s app info and the browser’s site settings show pawbs.app.',
  'privacy.disguise.setUp': 'Set up a disguise…',
  'privacy.disguise.codeSet': 'A code is set: a new one replaces it.',
  'privacy.disguise.title': 'Install in disguise',
  // The choice of a calculator, notes or a timer.
  'privacy.disguise.kinds': 'Disguise',
  'privacy.disguise.colour': 'Colour',
  'privacy.disguise.code': 'Code',
  'privacy.disguise.word': 'Word',
  // The code or word typed a second time.
  'privacy.disguise.again': 'Again',
  // {how}: what to do in the disguise (lock.kind.calculatorHow…).
  'privacy.disguise.toOpen': 'To open pawbs: {how}.',
  'privacy.disguise.timerDigits': 'Four digits, minutes then seconds.',
  'privacy.disguise.digits': '4 to 8 digits.',
  'privacy.disguise.oneWord': 'One word.',
  'privacy.disguise.otherwise': 'Anything else, it behaves like an ordinary one.',
  'privacy.disguise.next': 'Its page opens next and offers to install it. Keep the code: without it, only pawbs.app itself opens pawbs.',
  // {name}: the disguise's name.
  'privacy.disguise.open': 'Open {name}',
  // What is wrong with the code typed.
  'privacy.disguise.timerCode': 'A timer’s code is 4 digits: minutes then seconds (1234 opens at 12:34).',
  'privacy.disguise.seconds': 'Its last two digits are seconds: 00 to 59.',
  'privacy.disguise.codeLength': 'A code of 4 to 8 digits.',
  'privacy.disguise.wordLength': 'One word, of 3 letters or more.',
  'privacy.disguise.mismatch': 'The two don’t match.',
  'privacy.disguise.notKept': 'This browser could not keep the code.',

  // Sending this browser's data to another device (SendDialog).
  'privacy.send.title': 'Send to another device',
  'privacy.send.sending': 'Encrypting and sending…',
  'privacy.send.qr': 'QR code to scan with the other device',
  // {receive}, {fromDevice}: the two messages below, in bold.
  'privacy.send.how': 'On the other device, scan this from pawbs: Settings › Data › {receive}, or {fromDevice} on a new one. A camera app works too, but opens the default browser, which may not be where pawbs is installed.',
  'privacy.send.receive': 'Receive',
  'privacy.send.fromDevice': 'From another device',
  'privacy.send.typeCode': 'Or type this code',
  'privacy.send.askCodeTitle': 'Make an 8-digit code to type on the other device',
  'privacy.send.askCode': 'Can’t scan? Use a code',
  // {time}: minutes and seconds left ("4:59"), in bold.
  'privacy.send.expires': 'Expires in {time} // works once',
  'privacy.send.waiting': 'Waiting for the other device…',
  'privacy.send.taken': 'The other device received the data.',
  'privacy.send.expired': 'Expired',
  'privacy.send.expiredHint': 'Nothing was received in 5 minutes. The relay has forgotten the transfer.',
  'privacy.send.failed': 'Not sent',
  'privacy.send.codeLess': 'Encrypted on this device. A typed code protects it less than the QR code: prefer scanning when you can.',
  'privacy.send.encrypted': 'Encrypted on this device; the relay cannot read it.',
  'privacy.send.retry': 'Try again',
} as const
