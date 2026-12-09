/* Pools, sets and collections: their lists, their pages and the dialogs that edit them. */
export default {
  // Opening a pool or set: right-click menus of the lists, links to the site (PoolsView, SetsView, PoolView, SetView).
  'lists.open.open': 'Open',
  'lists.open.newTab': 'Open in a new tab',
  // {site}: the site's name, as "e621".
  'lists.open.onSite': 'Open on {site}',
  'lists.open.onTheSite': 'Open on the site',

  // The library, pools or sets kept in this browser: bookmark buttons, menu entries, filter, empty state (PoolsView, SetsView).
  'lists.library.save': 'Save to the library',
  'lists.library.remove': 'Remove from the library',
  'lists.library.filter': 'Filter the library',
  'lists.library.filterLabel': 'Filter the library by name',
  'lists.library.empty': 'Library // empty',

  // Readouts under a name or in a page's head, their parts set apart by " // ": "12 posts // updated 3 d ago // private".
  // {n}: the number of posts (in bold in a page's head).
  'lists.readout.posts': { one: '{n} post', other: '{n} posts' },
  // {time}: how long ago, as "3 d ago".
  'lists.readout.updated': 'updated {time}',
  'lists.readout.thisBrowser': 'this browser',
  // A set's visibility (adjectives).
  'lists.visibility.public': 'public',
  'lists.visibility.private': 'private',

  // Sort orders: options of a Sort menu (PoolsView, SetsView, CollectionView).
  'lists.sort.updated': 'Recently updated',
  'lists.sort.newest': 'Newest',
  'lists.sort.mostPosts': 'Most posts',
  'lists.sort.name': 'Name',
  'lists.sort.saved': 'Recently saved',
  'lists.sort.newPages': 'New pages first',
  'lists.sort.changed': 'Recently changed',
  'lists.sort.added': 'Recently added',
  'lists.sort.firstAdded': 'First added',
  'lists.sort.newestPosts': 'Newest posts',
  'lists.sort.score': 'Score',

  // Lists loaded from the site, while they load (PoolsView, SetsView).
  'lists.state.loading': 'Loading',
  'lists.state.loadingMore': 'Loading…',

  // Buttons that make a new set or collection (SetsView, AddToSetDialog).
  'lists.new.set': 'New set…',
  'lists.new.collection': 'New collection…',

  // The account's own sets (SetsView, AddToSetDialog).
  'lists.mine.loading': 'Loading your sets',

  // Head of a pool, set or collection page (PoolView, SetView, CollectionView).
  // A verb: opens the first post.
  'lists.head.read': 'Read',
  'lists.head.saveLoaded': 'Save the loaded posts…',

  // Toasts after posts are put in or taken out of a collection or set, or one is deleted (AddToSetDialog, CollectionView, SetView, SetsView).
  'lists.toast.added': 'Added to {name}',
  'lists.toast.addedMany': { one: '{count} post added to {name}', other: '{count} posts added to {name}' },
  'lists.toast.removed': 'Removed from {name}',
  'lists.toast.removedMany': { one: '{count} post removed from {name}', other: '{count} posts removed from {name}' },
  'lists.toast.collectionDeleted': 'Collection {name} deleted',
  'lists.toast.setDeleted': 'Set {name} deleted',
  'lists.toast.setSaved': 'Saved to the set library',
  'lists.toast.setRemoved': 'Removed from the set library',

  // The pools page (PoolsView): toasts, right-click menu, tabs, filters, layouts, the list.
  'lists.pools.saved': 'Saved to the library: {name}',
  'lists.pools.removed': 'Removed from the library: {name}',
  'lists.pools.copyLink': 'Copy link to the pool',
  'lists.pools.linkCopied': 'Link copied',
  'lists.pools.linkNotCopied': 'Could not copy the link',
  'lists.pools.tab.browse': 'Browse',
  'lists.pools.tab.browseTitle': "The site's pools",
  'lists.pools.tab.library': 'Library',
  // {n}: how many pools are saved.
  'lists.pools.tab.libraryCount': 'Library {n}',
  'lists.pools.tab.libraryTitle': 'Pools saved in this browser',
  // The site's categories of pools.
  'lists.pools.cat.all': 'All',
  'lists.pools.cat.series': 'Series',
  'lists.pools.cat.collections': 'Collections',
  'lists.pools.layout.list': 'List',
  'lists.pools.layout.listTitle': 'List: small covers',
  'lists.pools.layout.large': 'Large',
  'lists.pools.layout.largeTitle': 'List with large covers',
  'lists.pools.layout.grid': 'Grid',
  'lists.pools.layout.gridTitle': 'Grid of large covers',
  'lists.pools.title': 'Pools',
  'lists.pools.find': 'Find a pool by name',
  'lists.pools.findLabel': 'Pool name',
  'lists.pools.category': 'Category',
  'lists.pools.sortLibrary': 'Sort the library',
  'lists.pools.layout.label': 'Layout',
  'lists.pools.offline': 'The site did not answer: showing the saved copies.',
  'lists.pools.newPages': { one: '{count} page since you last opened it', other: '{count} pages since you last opened it' },
  'lists.pools.firstPages': 'First pages',
  'lists.pools.ended': 'ended',
  // How far it was read: page {page} of {total}.
  'lists.pools.read': 'read {page}/{total}',
  'lists.pools.emptyLibrary': "Save a pool with its bookmark, here or on the pool's page, to keep it in this browser. New pages show as +N.",
  'lists.pools.noSaved': 'No saved pool',
  'lists.pools.noSavedNamed': 'No saved pool name contains « {name} ».',
  'lists.pools.noSavedInCategory': 'No saved pool in this category.',
  'lists.pools.failed': 'Pools failed',
  'lists.pools.none': 'No pools',
  'lists.pools.noneNamed': 'No pool name contains « {name} ».',
  'lists.pools.noneAtAll': 'No pools.',
  'lists.pools.more': 'More pools',

  // A pool's page (PoolView).
  'lists.pool.notFound': 'This pool does not exist.',
  'lists.pool.saved': 'Saved to the pool library',
  'lists.pool.removed': 'Removed from the pool library',
  // How to read a pool: its pages as a grid, or one under the other (the two modes' names).
  'lists.pool.reader.pages': 'Pages',
  'lists.pool.reader.pagesTitle': 'Pages as a grid',
  'lists.pool.reader.scroll': 'Scroll',
  'lists.pool.reader.scrollTitle': 'Pages one under the other, to scroll',
  'lists.pool.unavailable': 'Pool // not available',
  'lists.pool.all': 'All pools',
  'lists.pool.continueTitle': 'Continue where you left off: page {page} of {total}',
  'lists.pool.continue': 'Continue',
  // Short for "page {page}".
  'lists.pool.pageShort': 'p. {page}',
  'lists.pool.readFromStart': 'Read from the first page',
  'lists.pool.fromStart': 'From the start',
  'lists.pool.reader.label': 'Reading',
  'lists.pool.unsave': 'Remove from the pool library',
  'lists.pool.save': 'Save to the pool library',
  'lists.pool.addLoaded': 'Add the loaded pages to a collection…',
  'lists.pool.hidden': { one: '{count} of its pages is not shown: hidden from guests or by this site, or filtered out (Flash).', other: '{count} of its pages are not shown: hidden from guests or by this site, or filtered out (Flash).' },
  'lists.pool.empty': 'Empty pool',
  'lists.pool.loading': 'Loading pool',

  // The sets page (SetsView): collections, public sets, the library, the account's own sets.
  'lists.sets.tab.collections': 'Collections',
  'lists.sets.tab.collectionsTitle': 'Lists kept in this browser, no account needed',
  'lists.sets.tab.browse': 'Browse',
  'lists.sets.tab.browseTitle': 'Public sets on the site',
  'lists.sets.tab.library': 'Library',
  'lists.sets.tab.libraryTitle': 'Sets kept in this browser',
  'lists.sets.tab.mine': 'Yours',
  'lists.sets.tab.mineTitle': 'The account’s own sets',
  'lists.sets.edit': 'Edit…',
  // {query}: the search, as "set:my_set".
  'lists.sets.search': 'Search {query}',
  'lists.sets.title': 'Sets',
  'lists.sets.filterColls': 'Filter collections',
  'lists.sets.filterCollsLabel': 'Filter collections by name',
  'lists.sets.sortColls': 'Sort collections',
  'lists.sets.find': 'Find a set by name',
  'lists.sets.findLabel': 'Set name',
  'lists.sets.collPosts': { one: '{count} post', other: '{count} posts' },
  'lists.sets.noColl': 'No collection',
  'lists.sets.noCollNamed': 'No collection name contains « {name} ».',
  'lists.sets.noColls': 'Collections // none yet',
  'lists.sets.noCollsMessage': 'Collections are lists of posts kept in this browser, without an account: make one here, or from any post (right-click or long press › Add to collection…), or put all the posts of a page in one with its collection button.',
  'lists.sets.accountNeeded': 'Your sets // account needed',
  'lists.sets.accountNeededMessage': 'Sets are made and filled with an account on the site. Add your user name and API key to this site in Settings › Sites; sets of others can still be browsed and kept in the library.',
  'lists.sets.toSites': 'Settings › Sites',
  'lists.sets.failed': 'Sets failed',
  'lists.sets.none': 'No sets',
  'lists.sets.noneNamed': 'No set name contains « {name} ».',
  'lists.sets.noneAtAll': 'No sets.',
  'lists.sets.more': 'More sets',
  'lists.sets.emptyLibrary': "Keep a set with its bookmark, here or on the set's page: it stays in this browser, with or without an account.",
  'lists.sets.noSaved': 'No saved set',
  'lists.sets.noSavedNamed': 'No saved set name contains « {name} ».',
  'lists.sets.mineFailed': 'Your sets failed',
  'lists.sets.noMine': 'No set yet',
  'lists.sets.noMineMessage': 'Make one with New set…, or from any post: right-click › Add to set… (or the Add to set button of a page, for all its posts).',

  // A set's page (SetView).
  'lists.set.notFound': 'This set does not exist, or it is private.',
  'lists.set.saved': 'Set saved',
  'lists.set.removeOne': 'Remove from this set',
  'lists.set.removeSelected': 'Remove the selected posts from this set',
  'lists.set.unavailable': 'Set // not available',
  'lists.set.all': 'All sets',
  'lists.set.unsave': 'Remove from the set library',
  'lists.set.save': 'Save to the set library',
  'lists.set.edit': 'Edit the set…',
  'lists.set.delete': 'Delete the set…',
  'lists.set.addLoaded': 'Add the loaded posts to a collection…',
  'lists.set.hidden': { one: '{count} of its posts is not shown: hidden from guests or by this site, or filtered out (default filter, Flash).', other: '{count} of its posts are not shown: hidden from guests or by this site, or filtered out (default filter, Flash).' },
  'lists.set.empty': 'Empty set',
  'lists.set.deleteTitle': 'Delete set',
  'lists.set.deleteConfirm': { one: 'Delete {name} ({count} post) from your account? The posts stay on the site; only the set goes. This cannot be undone.', other: 'Delete {name} ({count} posts) from your account? The posts stay on the site; only the set goes. This cannot be undone.' },
  'lists.set.deleting': 'Deleting…',
  'lists.set.loading': 'Loading set',

  // A collection's page (CollectionView).
  'lists.collection.removeOne': 'Remove from this collection',
  'lists.collection.removeSelected': 'Remove the selected posts from this collection',
  'lists.collection.all': 'All collections',
  // When a filter hides some: {n} the posts shown (in bold), {count} all the collection's posts.
  'lists.collection.postsOf': { one: '{n} / {count} post', other: '{n} / {count} posts' },
  // An example of the filter's syntax: "tag" is any tag, "-" and "rating:s" stay as they are.
  'lists.collection.filter': 'Filter: tag -tag rating:s',
  'lists.collection.filterLabel': 'Filter the collection',
  'lists.collection.edit': 'Edit the collection…',
  'lists.collection.delete': 'Delete the collection',
  'lists.collection.addTo': 'Add these posts to another collection or set…',
  'lists.collection.saveAll': 'Save these posts…',
  'lists.collection.noMatch': 'No match',
  'lists.collection.empty': 'Empty collection',
  'lists.collection.noMatchMessage': 'No post of this collection matches the filter.',
  'lists.collection.emptyMessage': 'Add posts from their menu (right-click or long press › Add to collection…), or all the posts of a page with its collection button.',
  'lists.collection.notFound': 'Collection // not found',
  'lists.collection.notFoundMessage': 'This collection is not in this browser (deleted, or kept for another site).',

  // Putting posts in collections and sets, or taking them out (AddToSetDialog).
  'lists.addTo.collectionMade': { one: 'Collection {name} made with {count} post', other: 'Collection {name} made with {count} posts' },
  'lists.addTo.nameIt': 'Name it',
  'lists.addTo.oneLetter': 'Use at least one letter',
  'lists.addTo.setMade': { one: 'Set {name} made with {count} post', other: 'Set {name} made with {count} posts' },
  // The dialog's title: for one post ({id}: its number), or for several.
  'lists.addTo.titleOne': 'Add to… // #{id}',
  'lists.addTo.titleMany': { other: 'Add {count} posts to…' },
  // {title}: the page or list the posts come from; {left}: how many of them the blacklist hides.
  'lists.addTo.from': { one: 'From {title}: {count} post.', other: 'From {title}: {count} posts.' },
  'lists.addTo.fromLeftOut': { one: 'From {title}: {count} post ({left} hidden by the blacklist left out).', other: 'From {title}: {count} posts ({left} hidden by the blacklist left out).' },
  'lists.addTo.collections': 'Collections',
  'lists.addTo.findColl': 'Find a collection',
  'lists.addTo.findCollLabel': 'Filter collections',
  'lists.addTo.open': 'Open {name}',
  'lists.addTo.noCollMatch': 'No collection matches « {filter} ».',
  'lists.addTo.newCollName': 'Name of the new collection',
  'lists.addTo.makeAndAdd': 'Make and add',
  'lists.addTo.sets': 'Sets',
  'lists.addTo.setsHint': 'your account on the site',
  'lists.addTo.findSet': 'Find one of your sets',
  'lists.addTo.findSetLabel': 'Filter your sets',
  'lists.addTo.noSetMatch': 'No set of yours matches « {filter} ».',
  'lists.addTo.noSet': 'No set yet: make the first one below.',
  'lists.addTo.newSetName': 'Name of the new set',
  'lists.addTo.public': 'Public',
  'lists.addTo.making': 'Making…',

  // Shared by the set and collection dialogs (SetEditDialog, CollectionEditDialog).
  'lists.edit.tooLong': 'The name is too long (100 characters at most)',
  'lists.edit.description': 'Description',
  'lists.edit.optional': '(optional)',
  // A button: makes the set or collection.
  'lists.edit.create': 'Create',

  // Making or editing one of the account's sets (SetEditDialog).
  'lists.setEdit.noName': 'Give the set a name',
  'lists.setEdit.tooShort': 'The name is too short (3 characters at least)',
  'lists.setEdit.badShort': 'Short name: 3 to 50 letters, digits or _, with at least one letter',
  'lists.setEdit.editTitle': 'Edit set // {name}',
  'lists.setEdit.newTitle': 'New set',
  'lists.setEdit.shortName': 'Short name',
  // {query}: the search for this set, as "set:my_set".
  'lists.setEdit.shortNameHint': '(searched with {query})',
  'lists.setEdit.public': 'Public',
  'lists.setEdit.publicHint': '(anyone can see it; otherwise only this account)',
  'lists.setEdit.transfer': 'Follow replacements',
  'lists.setEdit.transferHint': '(a post deleted as a duplicate is replaced by the post it duplicates)',
  'lists.setEdit.saving': 'Saving…',

  // Making or renaming a collection (CollectionEditDialog).
  'lists.collEdit.noName': 'Give the collection a name',
  'lists.collEdit.editTitle': 'Edit collection // {name}',
  'lists.collEdit.newTitle': 'New collection',
  'lists.collEdit.hint': 'Collections stay in this browser, without an account. Backups and transfers to another device include them.',
} as const
