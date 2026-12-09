/* Setting up a device, receiving data from another one, backups. */
export default {
  // The first screen: the tagline under the name (SetupView).
  'setup.intro.lede': 'A fast, private viewer for e621 and e926',

  // The site to browse: e621, e926 or another address (SetupView).
  'setup.site.label': 'Site',
  // Tags on the choices: safe for work (e926), adults only (e621).
  'setup.site.sfw': 'SFW',
  'setup.site.adult': '18+',
  'setup.site.customTitle': 'Another board with the same API',
  // A button: another site, typed in.
  'setup.site.custom': 'Custom',
  'setup.site.back': 'Back to e621 and e926',
  // {path}: the address of the API's post list, "/posts.json".
  'setup.site.customHint': 'Any board with the same API ({path}). Requests go straight from this browser to it.',
  'setup.site.hint': 'Requests go straight from this browser to the site.',

  // The account (SetupView).
  'setup.account.use': 'Use an account',
  'setup.account.user': 'User name',
  'setup.account.key': 'API key',
  // {create}: the link "Create one on e621"; {safe}: the link "Is it safe?".
  'setup.account.keyHint': 'Not your password: an API key. {create}, name it “pawbs”, keep an expiry, and paste it here. It stays in this browser and goes only to {site}. {safe}',
  'setup.account.createOn': 'Create one on {site}',
  'setup.account.safe': 'Is it safe?',
  'setup.account.keyHintOther': 'Use an API key from your account settings on the site, not your password. It is kept in this browser’s storage and sent only to the site, in an Authorization header.',

  // The steps while the site is reached and saved, and what went wrong (SetupView).
  'setup.step.reaching': 'Reaching the site',
  // {ms}: how long the site took to answer, in milliseconds.
  'setup.step.reached': 'Reaching the site · {ms} ms',
  'setup.step.account': 'Checking the account',
  // {name}: the account's user name; {level}: its level on the site ("Member").
  'setup.step.accountDone': 'Checking the account · {name}',
  'setup.step.accountLevel': 'Checking the account · {name} · {level}',
  'setup.step.saving': 'Saving',
  'setup.step.noAddress': 'Enter the address of the site, for example https://site.example',
  'setup.step.noKey': 'Enter both the user name and the API key, or turn “Use an account” off to browse as a guest',

  // The terms of use under the form (SetupView). {terms}: the link "e621’s terms of use".
  'setup.terms.accept': 'By using pawbs, you accept {terms}.',
  'setup.terms.siteTerms': '{site}’s terms of use',
  'setup.terms.other': 'By using pawbs, you accept the terms of use of the site you browse.',

  // The form's buttons (SetupView).
  'setup.actions.fromOtherTitle': 'Set up this device with the data of another one',
  'setup.actions.fromOther': 'From another device',
  'setup.actions.connecting': 'Connecting…',
  // A button: start browsing the site.
  'setup.actions.browse': 'Browse',

  // What pawbs does, under the form, and the links to its pages (SetupView).
  'setup.facts.search': 'Tag search with autocomplete and a query assistant',
  'setup.facts.lists': 'Favourites, pools, sets, and followed tags and searches with new-post counts',
  'setup.facts.app': 'Installable, offline, no tracking',
  'setup.facts.independent': 'pawbs is an independent project, not affiliated with e621 or e926.',
  'setup.links.label': 'About pawbs',
  'setup.links.features': 'Features',
  // A page: how to install the app.
  'setup.links.install': 'Install',
  'setup.links.faq': 'FAQ',
  'setup.links.about': 'About',
  'setup.links.privacy': 'Privacy',

  // Receiving another device's data: the page, its waits and failures (ReceiveView).
  'setup.receive.badLink': 'This link is not a pawbs transfer.',
  'setup.receive.noData': 'This transfer holds no pawbs data.',
  'setup.receive.failed': 'The transfer failed.',
  'setup.receive.notStored': 'This browser could not store the data',
  'setup.receive.received': 'Data received: reloading',
  'setup.receive.title': 'Receive from another device',
  'setup.receive.receiving': 'Receiving and decrypting…',
  'setup.receive.applied': 'Received: reloading…',
  'setup.receive.connecting': 'Connecting…',
  'setup.receive.unavailable': 'Not available here',
  'setup.receive.unavailableText': 'This copy of pawbs is served without the transfer relay. Move your data with a backup file instead (Settings › Data).',

  // Scanning the QR code or typing the code (ReceiveView). {send}: the button's name, "Send to another device".
  'setup.scan.cameraFailed': 'The camera could not be started: enter the code instead.',
  'setup.scan.howTo': 'On the device that has your data, open Settings › Data › {send}, then scan its QR code or type its code.',
  'setup.scan.send': 'Send to another device',
  'setup.scan.camera': 'Camera',
  'setup.scan.starting': 'Starting the camera',
  'setup.scan.cameraHint': 'Scan the QR code with this device’s camera.',
  'setup.scan.cameraAgain': 'Try the camera again',
  'setup.scan.useCamera': 'Use the camera',
  'setup.scan.notOurs': 'That is not a pawbs transfer code',
  'setup.scan.codeLabel': 'Or enter the 8-digit code',
  // A button: receive the data with the code typed.
  'setup.scan.receive': 'Receive',
  'setup.scan.codeHint': 'Each code works once, for 5 minutes. The data travels encrypted.',

  // What was received, before it is used (ReceiveView).
  'setup.confirm.lede': 'Received, decrypted on this device. Use it here?',
  'setup.confirm.sites': 'Sites',
  'setup.confirm.favourites': 'Favourites',
  'setup.confirm.follows': 'Followed tags',
  'setup.confirm.pools': 'Saved pools',
  'setup.confirm.sets': 'Saved sets',
  'setup.confirm.collections': 'Collections',
  // {hosts}: the sites' addresses, "e621.net, e926.net".
  'setup.confirm.hosts': 'Sites in it: {hosts}',
  'setup.confirm.otherHosts': 'Not e621.net or e926.net: {hosts}. What you search, and any account kept or entered for it, goes to that address.',
  'setup.confirm.byLink': 'Opened from a link',
  'setup.confirm.byLinkText': 'Use it only if you sent this yourself, from your other device. Data from someone else brings their sites and settings in place of yours.',
  // {count}: the sites this browser has now.
  'setup.confirm.replaces': {
    one: 'This replaces this browser’s {count} site, favourites, collections, follows, searches and settings with the other device’s, then reloads: what it does not have is removed here.',
    other: 'This replaces this browser’s {count} sites, favourites, collections, follows, searches and settings with the other device’s, then reloads: what it does not have is removed here.',
  },
  'setup.confirm.setsUp': 'Your sites, favourites, collections, follows, searches and settings will be set up here, then the page reloads.',
  'setup.confirm.usedUp': 'The transfer is used up: discarding it means sending again.',
  'setup.confirm.discard': 'Discard',
  'setup.confirm.replace': 'Replace this browser’s data',
  'setup.confirm.use': 'Use this data',

  // A code sent from pawbs at another address (ReceiveView). {host}: that address, "pawbs.example".
  'setup.elsewhere.title': 'Sent from another address',
  'setup.elsewhere.text': 'This code comes from pawbs at {host}. Data stays with the address it is stored under: open it there to receive it.',
  'setup.elsewhere.scanAgain': 'Scan again',
  'setup.elsewhere.open': 'Open {host}',

  // Nothing received (ReceiveView).
  'setup.notReceived.title': 'Not received',
  'setup.notReceived.retry': 'Try again',

  // Why the camera cannot read the code (composables/qrScanner).
  'setup.camera.noAccess': 'This browser gives no access to a camera here.',
  'setup.camera.refused': 'Camera access was refused: allow it in the browser, or enter the code instead.',
  'setup.camera.none': 'No camera could be opened: enter the code instead.',
  'setup.camera.noReader': 'The code reader could not be loaded: enter the code instead.',

  // A transfer between devices that failed (services/transfer). {status}: an HTTP status, "503".
  'setup.transfer.goneCode': 'No transfer waits under this code: check the digits. Each code works once, for 5 minutes.',
  'setup.transfer.gone': 'This transfer is gone: it was already received, cancelled, or expired (5 minutes). Send it again.',
  'setup.transfer.tooMany': 'Too many attempts: wait a minute and try again.',
  'setup.transfer.noAnswer': 'The relay did not answer (error {status}).',
  'setup.transfer.tooLarge': 'This data is too large to transfer.',
  'setup.transfer.refused': 'The relay refused the transfer (error {status}).',
  'setup.transfer.busy': 'The relay is busy: try again.',
  'setup.transfer.undecryptable': 'This transfer could not be decrypted: the code or QR code does not match it.',
  'setup.transfer.digits': 'The code has 8 digits.',
  'setup.transfer.wrongCode': 'This transfer could not be decrypted with this code.',

  // The transfer service cannot be used just now: a notice (services/transfer, RelayNotice).
  'setup.relay.checkTitle': 'Held for a check',
  'setup.relay.checkText': 'The site’s protection wants this browser to pass a check before it lets transfers through. Pass it in the tab that opens: it closes itself once passed, and this clears on its own.',
  'setup.relay.unreachable': 'Transfer service unreachable',
  // {detail}: why, in a few words: one of the three below, or "HTTP 503".
  'setup.relay.unreachableText': 'It did not answer ({detail}). No connection, an extension blocking requests, or the server restarting can cause this.',
  'setup.relay.timeout': 'no answer in 8 s',
  'setup.relay.offline': 'offline',
  'setup.relay.failed': 'the request did not go through',
  'setup.relay.passTitle': 'Opens a tab that closes itself once passed',
  'setup.relay.pass': 'Pass the check',
  'setup.relay.asking': 'Asking…',
  'setup.relay.retry': 'Try again',

  // A backup that cannot be opened or stored (services/backupCrypto, services/backupData).
  'setup.backup.tooLarge': 'This data is too large.',
  'setup.backup.wrongPassword': 'Wrong password, or the file was changed after it was saved.',
  'setup.backup.newer': 'This encrypted backup comes from a newer version of pawbs: update it first.',
  'setup.backup.damaged': 'This backup is damaged.',
  'setup.backup.noGzip': 'This browser cannot open compressed backups: try another one.',
  'setup.backup.tooLargeToOpen': 'This backup is too large to open in a browser.',
} as const
