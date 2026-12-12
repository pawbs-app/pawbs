/* The app's frame: title bar, tab bar, menus, sheets, dialogs, notices, page titles, messages of general use. */
export default {
  // Page titles (the browser tab: "Pools · pawbs"); full: home and the first visit.
  'shell.page.full': 'pawbs · fast, private e621 & e926 viewer and client',
  'shell.page.home': 'Home',
  'shell.page.posts': 'Search',
  'shell.page.post': 'Post',
  'shell.page.favorites': 'Favourites',
  'shell.page.popular': 'Popular',
  'shell.page.pools': 'Pools',
  'shell.page.pool': 'Pool',
  'shell.page.following': 'Following',
  'shell.page.sets': 'Sets',
  'shell.page.set': 'Set',
  'shell.page.collection': 'Collection',
  'shell.page.similar': 'Similar pictures',
  'shell.page.history': 'History',
  'shell.page.settings': 'Settings',
  'shell.page.setup': 'Set up',
  'shell.page.receive': 'Receive',

  // How long ago, short.
  'shell.time.justNow': 'just now',
  'shell.time.minutesAgo': '{n} min ago',
  'shell.time.hoursAgo': '{n} h ago',
  'shell.time.daysAgo': '{n} d ago',
  'shell.time.monthsAgo': '{n} mo ago',
  // {n}: years with one decimal, "1.5"; {count} picks the form.
  'shell.time.yearsAgo': { other: '{n} y ago' },

  // A post's rating.
  'shell.rating.s': 'Safe',
  'shell.rating.q': 'Questionable',
  'shell.rating.e': 'Explicit',

  // The invitation to install (InstallNotice).
  'shell.install.title': 'Install pawbs',
  'shell.install.iosSteps': 'In Safari, tap {share}, then {add}. pawbs then opens from its icon, full screen, like any other app. It can also be added in disguise, as a calculator, notes or a timer.',
  'shell.install.iosShare': 'Share',
  'shell.install.iosAdd': 'Add to Home Screen',
  'shell.install.pitch': 'pawbs works as an app: its own window and icon, a start even offline, and updates on its own. No store, nothing else to download. Or install it in disguise, as a calculator, notes or a timer that opens pawbs with your code.',
  'shell.install.install': 'Install',
  'shell.install.inDisguise': 'In disguise…',
  'shell.install.never': 'Don’t ask again',

  // The app around the pages (App.vue): a shared link, updates of the app, the query assistant's sheet.
  'shell.app.sharedNotLink': 'Shared with pawbs: not a link to a post, a search, a pool or a set on e621 or e926',
  // {version}: the app's version number ("1.17.0").
  'shell.app.updated': 'Updated to pawbs {version}',
  'shell.app.updateAtLock': 'A new version of pawbs is ready: it loads the next time pawbs locks',
  'shell.app.updateAfterSave': 'A new version of pawbs is ready: it loads when the save finishes',
  'shell.app.assistant': 'Query assistant',
  'shell.app.assistantHint': 'Build a search from tags and filters; the search field follows as you go.',

  // The close button of a dialog (Dialog, the query assistant).
  'shell.dialog.closeEsc': 'Close (Esc)',

  // A menu or sheet with no title, for screen readers (ContextMenu, Sheet).
  'shell.menu.label': 'Menu',

  // The loading indicator, for screen readers (LoadingPole).
  'shell.loading.label': 'Loading',

  // Pulling the page down to reload it (PullToRefresh).
  'shell.pull.pull': 'Pull to reload',
  'shell.pull.release': 'Release to reload',

  // The places of the app: the title bar's links, the phone's tab bar and its More sheet (TitleBar, TabBar, MoreSheet).
  'shell.nav.home': 'Home',
  'shell.nav.popular': 'Popular',
  'shell.nav.favorites': 'Favourites',
  'shell.nav.following': 'Following',
  'shell.nav.pools': 'Pools',
  'shell.nav.sets': 'Sets',
  'shell.nav.history': 'History',
  'shell.nav.more': 'More',

  // The title bar (TitleBar).
  'shell.title.brand': 'pawbs // Home',
  'shell.title.brandLabel': 'pawbs, Home',
  'shell.title.beta': 'beta',
  'shell.title.betaTitle': 'Beta: changes are tried here before pawbs.app',
  // The search field's placeholder where there is a keyboard: "/" is the key that goes to it.
  'shell.title.searchKeys': 'Search tags  ( / )',
  'shell.title.search': 'Search',
  'shell.title.offline': 'Offline',
  'shell.title.offlineTitle': 'Offline: what this browser keeps still opens; searches and pictures wait for the connection',
  'shell.title.noSite': 'No site',
  'shell.title.noSiteAdd': 'No site: add one',
  // {site}: the site's name; {user}: the account's user name.
  'shell.title.siteSignedIn': 'Site: {site}, signed in as {user}',
  'shell.title.siteGuest': 'Site: {site}, as a guest',
  'shell.title.settingsHeld': 'Settings · held for a check: the app may not be up to date',
  'shell.title.settingsBlacklist': 'Settings · your account’s blacklist differs from pawbs’s',
  'shell.title.settingsInstall': 'Settings · pawbs can be installed as an app',

  // The sites to switch between: the title bar's site menu, the phone's sheets (TitleBar, SiteRows, MoreSheet).
  'shell.sites.site': 'Site',
  'shell.sites.signedIn': 'Signed in',
  'shell.sites.guest': 'Guest',
  // After the site's address, in place of a user name: used without an account.
  'shell.sites.guestName': 'guest',
  'shell.sites.edit': 'Add or edit sites',
  'shell.sites.editMenu': 'Add or edit sites…',

  // Locking the app, with encryption on (TitleBar, MoreSheet, ShortcutsDialog).
  'shell.lock.now': 'Lock pawbs',
  'shell.lock.nowKey': 'Lock pawbs (H)',

  // The phone's More sheet (MoreSheet).
  'shell.more.poolsSub': 'Comics and series, read in order',
  'shell.more.setsSub': 'Your collections, and the site’s sets',
  'shell.more.historySub': 'Posts viewed and searches run',
  'shell.more.install': 'Install app',
  'shell.more.installSub': 'pawbs on the home screen, full screen, offline',
  'shell.more.disguise': 'Install in disguise',
  'shell.more.disguiseSub': 'As a calculator, notes or a timer that opens pawbs with your code',
  'shell.more.held': 'Held for a check: the app may not be up to date',
  'shell.more.blacklistConflict': 'Your account’s blacklist differs from pawbs’s',

  // The question before the first page of an adult site (AgeCheck).
  'shell.age.title': 'Adult content',
  // {site}: the site's name ("e621") or address.
  'shell.age.shows': '{site} shows explicit adult art. Continue only if you are 18 or older and allowed to view it where you live.',
  'shell.age.mayShow': '{site} may show explicit adult art. Continue only if you are 18 or older and allowed to view it where you live.',
  // {sfw}: a link, shell.age.useSfw.
  'shell.age.note': 'Asked once on this device. For safe posts only, {sfw}.',
  'shell.age.useSfw': 'use e926',
  'shell.age.openingSfw': 'opening e926…',
  'shell.age.opening': 'Opening…',
  'shell.age.confirm': 'I’m 18 or older',

  // The keyboard shortcuts (ShortcutsDialog): group headings, then what each key does.
  'shell.shortcuts.title': 'Keyboard shortcuts',
  'shell.shortcuts.anywhere': 'Anywhere',
  'shell.shortcuts.search': 'Search',
  'shell.shortcuts.assistant': 'Query assistant',
  'shell.shortcuts.thisList': 'This list',
  'shell.shortcuts.close': 'Close what is open',
  'shell.shortcuts.menu': 'Shortcuts for what is under the pointer (Shift: the browser’s menu)',
  'shell.shortcuts.grid': 'Grid',
  'shell.shortcuts.move': 'Move between posts',
  'shell.shortcuts.open': 'Open the post',
  'shell.shortcuts.select': 'Select posts (then a click adds or removes one)',
  'shell.shortcuts.selectRange': 'Select every post up to this one',
  'shell.shortcuts.selectFocused': 'While selecting: select the focused post',
  'shell.shortcuts.selectAll': 'While selecting: select every post shown',
  'shell.shortcuts.clearSelection': 'Clear the selection',
  'shell.shortcuts.newTab': 'Open in a new tab',
  'shell.shortcuts.gallery': 'Gallery',
  'shell.shortcuts.step': 'Previous / next post',
  'shell.shortcuts.firstLast': 'First / last loaded post',
  // {seconds}: how far a video jumps, in seconds.
  'shell.shortcuts.seekBack': 'Video: back {seconds} s (Shift: ×6)',
  'shell.shortcuts.seekForward': 'Video: forward {seconds} s (Shift: ×6)',
  'shell.shortcuts.frame': 'Video, paused: one frame back / forward',
  'shell.shortcuts.play': 'Video: play / pause (slideshow: pause)',
  'shell.shortcuts.slideshow': 'Slideshow on / off',
  'shell.shortcuts.muteLoop': 'Video: mute / loop',
  'shell.shortcuts.abLoop': 'Video: A-B loop: start, end, off',
  'shell.shortcuts.favourite': 'Save to favourites',
  'shell.shortcuts.vote': 'With an account: vote up (Shift: down); the same again takes it back',
  'shell.shortcuts.addLast': 'Add to the collection last added to',
  'shell.shortcuts.addTo': 'Add to a collection…',
  'shell.shortcuts.notInterested': 'Not interested: hide it, on to the next',
  'shell.shortcuts.download': 'Download',
  'shell.shortcuts.original': 'Open original / copy link',
  'shell.shortcuts.zoom': 'Zoom: fit → width → actual size',
  'shell.shortcuts.zoomInOut': 'Zoom in / out (back to fit: double-click)',
  'shell.shortcuts.actualSize': 'This picture at actual size, and back',
  'shell.shortcuts.wheel': 'Nothing, next / previous or zoom (Settings › Gallery)',
  'shell.shortcuts.details': 'Details panel',
  'shell.shortcuts.notes': 'Notes on / off',
  'shell.shortcuts.fullScreen': 'Full screen',
  'shell.shortcuts.backToGrid': 'Back to the grid',
  'shell.shortcuts.touch': 'Touch: swipe left or right to step, down to close, up for the details; tap to show or hide the controls; pinch or double-tap to zoom (on a video, double-tap the sides to seek).',

  // Keys and mouse actions as named beside a shortcut (ShortcutsDialog, menus); single letters and arrows are not messages.
  'shell.keyName.esc': 'Esc',
  'shell.keyName.rightClick': 'Right-click',
  'shell.keyName.enter': 'Enter',
  'shell.keyName.ctrlClick': 'Ctrl + click',
  'shell.keyName.shiftClick': 'Shift + click',
  'shell.keyName.space': 'Space',
  'shell.keyName.ctrlA': 'Ctrl + A',
  'shell.keyName.middleClick': 'Middle click',
  // The two keys Home and End.
  'shell.keyName.homeEnd': 'Home End',
  'shell.keyName.numpad0': 'Numpad 0',
  'shell.keyName.numpadDot': 'Numpad .',
  'shell.keyName.shiftK': 'Shift + K',
  'shell.keyName.doubleClick': 'Double-click',
  'shell.keyName.wheel': 'Wheel',

  // Requests to the site that failed (api/client, api/endpoints), shown in toasts and notices. The
  // site's own reason may follow some of them, after " · ".
  'shell.api.blocked': 'The site’s protection turned this request away. Apps cannot pass its visitor check: wait a few minutes and retry',
  'shell.api.unauthorized': 'The site refused the account: check the user name and API key (a key can also have expired or been deleted on the site)',
  'shell.api.forbidden': 'The site refused this request',
  'shell.api.notFound': 'Not found on the site',
  'shell.api.gone': 'Past the last page the site allows',
  'shell.api.limited': 'The site is limiting requests: wait a few seconds and retry',
  'shell.api.unreadable': 'The site could not read the request',
  'shell.api.failed': 'The site failed to answer (error 500)',
  // {status}: the answer's HTTP status code (503).
  'shell.api.down': 'The site is busy or down (error {status})',
  'shell.api.answered': 'The site answered {status}',
  'shell.api.noAddress': 'This site has no address: edit it in Settings › Sites',
  'shell.api.notAsked': 'Not asked: the site is not answering for now',
  // A request cancelled.
  'shell.api.aborted': 'Aborted',
  'shell.api.offline': 'Offline: this device has no connection. Retry once it is back.',
  'shell.api.timedOut': 'The site took too long to answer: check your connection and retry',
  'shell.api.noAnswer': 'No answer from the site: check the address and your connection',
  'shell.api.cutOff': 'The answer from the site was cut off: check your connection',
  'shell.api.notGallery': 'No gallery answered at this address',
  'shell.api.empty': 'The site sent an empty answer',
  'shell.api.noSite': 'No site is set up yet',
  'shell.api.setNotCreated': 'The site did not create the set',

  // Sizes of files (bytes, kilobytes…); {n}: the number.
  'shell.bytes.b': '{n} B',
  'shell.bytes.kb': '{n} KB',
  'shell.bytes.mb': '{n} MB',
  'shell.bytes.gb': '{n} GB',
  // Large counts, short (thumbnails, tag suggestions). {n}: "5.0", "12".
  'shell.count.thousands': '{n}k',
  'shell.count.millions': '{n}M',
  // A share in a small chip (related tags, similar pictures). {n}: "84".
  'shell.percent': '{n}%',
  // What joins the items of a short list inside another message: kinds of data ("favourites, history"),
  // and a few short results reported in one toast ("3 followed from it, 2 added to it").
  'shell.list.words': ', ',
  'shell.list.clauses': ', ',

  // The connection as Settings describes it (services/netinfo); the parts are joined with " · ".
  'shell.net.dataSaver': 'data saver on',
  // How long a picture took to load, on average.
  'shell.net.msPerImage': '≈{ms} ms per image',
  'shell.net.sPerImage': '≈{s} s per image',
  'shell.net.none': 'No connection hints from this browser',

  // Favourites sent to the account (stores/favorites). {reason}: the site's answer.
  'shell.favorites.unsent': {
    one: 'The account’s favourites were not updated ({reason}): sent again at the next start',
    other: '{count} changes did not reach the account’s favourites ({reason}): sent again at the next start',
  },
  'shell.favorites.voteFailed': 'Saved, but the vote up did not go through: {reason}',

  // Checking followed tags (stores/follows).
  'shell.follows.offline': 'Offline: follows are checked once the connection is back',

  // Saving in this browser: what failed, and why nothing is kept (stores/persist).
  'shell.storage.full': 'Browser storage is full: clear the history or export and remove favourites (Settings › Data)',
  'shell.storage.locked': 'pawbs is locked: nothing can be saved.',
  'shell.storage.lockRecord': 'Your encrypted data cannot be opened by this version of pawbs: its lock record is damaged or comes from a newer version. Nothing is saved meanwhile; try reloading or updating pawbs.',
  'shell.storage.notOpened': 'Your saved data could not be opened yet: pawbs keeps trying and reloads once it opens. Nothing is saved until then.',
  'shell.storage.blocked': 'Nothing will be kept: this browser does not let pawbs store data on this address. Allow site data (cookies and site data) for it, then reload.',
  'shell.storage.needsIndexedDb': 'Encryption needs IndexedDB, which this browser does not offer here.',
  'shell.storage.damagedFirst': 'Some stored values could not be opened: replace them first (the notice at the bottom).',
  'shell.storage.lockedShort': 'pawbs is locked.',
  'shell.storage.notSaved': 'Could not save to this browser’s storage: your last changes may be lost.',
  // {what}: up to three kinds of data below, "favourites, history".
  'shell.storage.fullOf': 'Not saved, browser storage is full ({what}): clear the history, or export and remove favourites (Settings › Data)',
  'shell.storage.unavailable': 'Storage is not available: reload pawbs.',
  // A backup's data that could not be written into this browser (services/backupData).
  'shell.backup.notStored': 'This browser could not store the data.',

  // Kinds of stored data, in the message above (stores/persist).
  'shell.stored.favourites': 'favourites',
  'shell.stored.history': 'history',
  'shell.stored.collections': 'collections',
  'shell.stored.follows': 'follows',
  'shell.stored.poolsSets': 'saved pools and sets',
  'shell.stored.blacklist': 'blacklist',
  'shell.stored.settings': 'settings',
  'shell.stored.other': 'other data',

  // The notice that nothing is saved, or that saved values did not open (StorageTrouble).
  'shell.storageTrouble.title': 'Nothing is being saved',
  'shell.storageTrouble.damagedTitle': 'Some saved data could not be opened',
  'shell.storageTrouble.damaged': {
    one: 'One stored value could not be decrypted: damaged on this device. They are left as they are, and changes to them are not saved, until you replace them with what pawbs shows now.',
    other: '{count} stored values could not be decrypted: damaged on this device. They are left as they are, and changes to them are not saved, until you replace them with what pawbs shows now.',
  },
  'shell.storageTrouble.replace': 'Replace them',

  // The site in use is in trouble: a notice at the bottom (SiteTrouble). {name}: the site's name, "e621".
  'shell.siteTrouble.theSite': 'The site',
  'shell.siteTrouble.keyRefused': 'API key refused',
  // {user}: the account's user name.
  'shell.siteTrouble.keyRefusedText': '{name} refused the API key of {user}. It may have expired or been deleted on the site: make a new one there, then enter it in Settings › Sites.',
  'shell.siteTrouble.newKey': 'New key on {site}',
  'shell.siteTrouble.blocked': '{name} is checking visitors',
  'shell.siteTrouble.down': '{name} is having trouble',
  'shell.siteTrouble.noAnswer': '{name} is not answering',
  'shell.siteTrouble.blockedText': 'Its protection is turning requests from apps away for now. This is on {name}’s side, not your connection, and apps cannot pass its check: it usually clears within minutes.',
  // {status}: the error code the site answers with, "503".
  'shell.siteTrouble.downStatus': 'It answers with errors ({status}): the problem is on {name}’s side, not your connection.',
  'shell.siteTrouble.downText': 'It answers with errors: the problem is on {name}’s side, not your connection.',
  'shell.siteTrouble.noAnswerText': 'Your connection works (pawbs answers), but {name} does not: the site may be down, or blocked on this network.',
  'shell.siteTrouble.clears': 'This goes away by itself once {name} answers again; pawbs checks every minute.',
  'shell.siteTrouble.asking': 'Asking…',
  'shell.siteTrouble.tryNow': 'Try now',
  'shell.siteTrouble.open': 'Open {name}',
} as const
