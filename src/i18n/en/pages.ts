/* The pages: Home, search results, Favourites, Following, Popular, similar pictures, history. */
export default {
  // Counts in several places (page heads, the rows of what is followed). {n}: the number, maybe with a "+" (100+).
  'pages.count.new': { other: '{n} new' },

  // Home: the line under the name, the search field, the quick searches (HomeView).
  // Shown in place of an account's name.
  'pages.home.guest': 'guest',
  'pages.home.favourites': { one: '{count} favourite', other: '{count} favourites' },
  // The examples after the colon are e621 tags.
  'pages.home.searchPlaceholder': 'Search tags: fox solo -comic',
  'pages.home.quickLatest': 'Latest',
  'pages.home.quickBest': 'Best this week',
  'pages.home.quickVideos': 'Videos',
  'pages.home.quickRandom': 'Random',
  'pages.home.popular': 'Popular',
  'pages.home.installTitle': 'Install pawbs as an app',
  'pages.home.install': 'Install app',
  // Home: what is followed, what is new.
  'pages.home.following': 'Following',
  'pages.home.all': { other: 'All {count}' },
  'pages.home.followHint': 'Follow a tag, an artist or a whole search (the Follow button on its results), or save a pool, to see here what is new since you last looked.',
  // Home: the site's trends.
  'pages.home.trending': 'Trending today',
  'pages.home.searchedToday': { one: 'Searched once today', other: 'Searched {count} times today' },
  'pages.home.rising': 'Rising',
  // {n}: the number of posts, formatted (1.2k).
  'pages.home.risingPosts': { one: '{n} post', other: '{n} posts' },
  // Home: recent searches, recently viewed posts, keyboard keys.
  'pages.home.recentSearches': 'Recent searches',
  'pages.home.forget': 'Forget',
  'pages.home.noSearches': 'Searches you run appear here.',
  'pages.home.recentlyViewed': 'Recently viewed',
  'pages.home.history': 'History',
  // {help}, {search}, {assistant}: the keys ?, / and Q.
  'pages.home.keys': 'Press {help} for keyboard shortcuts · {search} to search · {assistant} for the query assistant.',

  // Search results: the page's head and toolbar, the grid's empty state (PostsView).
  // The heading without a query; also the list's name in the collection dialog ("From Latest posts: …").
  'pages.posts.latest': 'Latest posts',
  // {n}: the number of posts loaded (in bold).
  'pages.posts.count': { one: '{n} post', other: '{n} posts' },
  'pages.posts.loaded': { other: '{n} loaded' },
  'pages.posts.blacklisted': { other: '{count} blacklisted' },
  'pages.posts.stopFollowing': 'Stop following',
  'pages.posts.followBlocked': 'Too many terms to follow: the check needs one of its own',
  'pages.posts.followTag': 'Follow: count the new posts of this tag on Following',
  'pages.posts.followSearch': 'Follow: count the new posts of this search on Following',
  // The button's state: this search is followed.
  'pages.posts.following': 'Following',
  'pages.posts.follow': 'Follow',
  'pages.posts.collectTitle': 'Add the loaded posts to a collection…',
  // A verb: collect the loaded posts.
  'pages.posts.collect': 'Collect',
  'pages.posts.downloadTitle': 'Save the loaded posts…',
  'pages.posts.download': 'Download',
  'pages.posts.dateFrom': 'From {date} back: change the date…',
  'pages.posts.jumpDate': 'Jump to a date…',
  'pages.posts.date': 'Date',
  'pages.posts.blacklistedHere': { one: 'Blacklisted here: {count} post, line by line…', other: 'Blacklisted here: {count} posts, line by line…' },
  'pages.posts.blacklistOff': 'Blacklist lines switched off or set aside…',
  'pages.posts.blacklistedLabel': 'Blacklisted',
  // {added}: how many of the terms come from Settings; {max}: the site's limit.
  'pages.posts.tooMany': { other: '{count} terms, {added} of them from Settings (the default filter, Flash): the site accepts at most {max} in one search' },
  // The line between a followed search's new posts and those seen before; {when}: how long ago, as "3 d ago".
  'pages.posts.seenBefore': 'Seen before',
  'pages.posts.seenBeforeAt': 'Seen before // last look {when}',
  'pages.posts.empty': 'No posts',
  'pages.posts.noMatch': 'Nothing matches « {query} ». Check the spelling, or loosen a filter in the query assistant (Q).',
  'pages.posts.noneReturned': 'The site returned no posts.',
  'pages.posts.assistant': 'Query assistant',
  'pages.posts.notSearched': 'Not searched',
  'pages.posts.notSearchedMessage': 'This search has more terms than the site accepts in one. Remove some to search.',

  // Following or unfollowing a tag or a search: the message that says so (search results, menus, Following). {name}: the tag or search.
  'pages.follow.following': 'Following {name} → new posts show on Following',
  'pages.follow.followingSearch': 'Following this search → new posts show on Following',
  'pages.follow.unfollowed': 'Unfollowed {name}',
  'pages.follow.unfollowedSearch': 'Unfollowed this search',
  'pages.follow.searchUnfollowed': 'Search unfollowed',

  // A link to one post (PostView); its title also heads a recently viewed post's menu on Home.
  'pages.post.title': 'Post #{id}',
  // {n}: the number of related posts (in bold).
  'pages.post.related': { other: 'with {n} related' },
  'pages.post.unavailable': 'Post #{id} // not available',
  'pages.post.missing': 'This post does not exist or is hidden from guests.',

  // Favourites (FavoritesView).
  'pages.favorites.title': 'Favourites',
  // {n}: the number of posts shown (in bold); {count}: all favourites.
  'pages.favorites.count': { one: '{n} post', other: '{n} posts' },
  'pages.favorites.countOf': { one: '{n} / {count} post', other: '{n} / {count} posts' },
  // The words after the colon are the filter's syntax.
  'pages.favorites.filter': 'Filter: tag -tag rating:s',
  'pages.favorites.filterLabel': 'Filter favourites',
  'pages.favorites.sortAdded': 'Recently saved',
  'pages.favorites.sortAddedFirst': 'First saved',
  'pages.favorites.sortNewest': 'Newest posts',
  'pages.favorites.sortScore': 'Score',
  // {name}: the account's name.
  'pages.favorites.importTitle': 'Copy the favourites of {name} on the site into this list',
  'pages.favorites.importing': 'Importing {n}…',
  'pages.favorites.import': 'Import from account',
  'pages.favorites.imported': { one: '{count} post added from {name}’s favourites ({read} read)', other: '{count} posts added from {name}’s favourites ({read} read)' },
  'pages.favorites.searchAccount': 'Search the account’s favourites on the site',
  'pages.favorites.collectTitle': 'Add these favourites to a collection…',
  // The list's name in the collection dialog ("From favourites: 12 posts").
  'pages.favorites.listName': 'favourites',
  'pages.favorites.saveTitle': 'Save these posts…',
  'pages.favorites.export': 'Export as JSON',
  'pages.favorites.noMatch': 'No match',
  'pages.favorites.noMatchMessage': 'No saved post matches this filter.',
  'pages.favorites.empty': 'No favourites yet',
  'pages.favorites.emptyMessage': 'Save a post with the bookmark button in the viewer (or press S). Favourites stay in this browser.',

  // Following (FollowingView); Checking and Check now also head Home's list of follows.
  'pages.following.title': 'Following',
  // {n}: the number of follows (in bold).
  'pages.following.followed': { other: '{n} followed' },
  'pages.following.checking': 'Checking {percent}%',
  'pages.following.checkNow': 'Check now',
  'pages.following.markAll': 'Mark all seen',
  'pages.following.followTag': 'Follow a tag',
  'pages.following.tagPlaceholder': 'Type a tag, Enter',
  'pages.following.hint': "Searches, artists and pools can be followed from their own pages (Follow, or a pool's bookmark). Checks run here, in this browser: when pawbs opens or comes back to the screen if the last is half an hour old, and with Check now. What a follow shows counts as seen once you leave its results.",
  // {max}: how many searches the stream merges.
  'pages.following.left': {
    one: '{count} follow is not in the stream: it merges at most {max} searches of 40 terms.',
    other: '{count} follows are not in the stream: it merges at most {max} searches of 40 terms.',
  },
  'pages.following.import': 'Import…',
  'pages.following.export': 'Export…',
  'pages.following.empty': 'Nothing followed yet',
  'pages.following.emptyMessage': 'Follow tags, artists or searches to get one stream of their newest posts and a count of what is new since you last looked.',

  // History (HistoryView); Remove from history is also on the menu of Home's recent searches.
  'pages.history.title': 'History',
  // {n}: the number (in bold).
  'pages.history.viewed': { other: '{n} viewed' },
  'pages.history.searches': { one: '{n} search', other: '{n} searches' },
  'pages.history.privateTitle': 'Nothing is added to the history while it is on',
  'pages.history.private': 'Private session on',
  'pages.history.clearViewed': 'Clear viewed',
  'pages.history.clearSearches': 'Clear searches',
  'pages.history.searchesLabel': 'Searches',
  'pages.history.empty': 'Nothing viewed yet',
  'pages.history.emptyMessage': 'Posts you open in the gallery are listed here, newest first, on this device only.',
  'pages.history.remove': 'Remove from history',
  'pages.history.removeSelected': 'Remove the selected posts from history',
  'pages.history.cleared': 'Viewing history cleared',

  // Popular (PopularView).
  'pages.popular.title': 'Popular',
  'pages.popular.period': 'Period',
  'pages.popular.day': 'Day',
  'pages.popular.week': 'Week',
  'pages.popular.month': 'Month',
  'pages.popular.earlier': 'Earlier',
  // {date}: the week's first day, as 2026-11-30.
  'pages.popular.weekOf': 'Week of {date}',
  'pages.popular.later': 'Later',
  'pages.popular.date': 'Date',
  'pages.popular.empty': 'Nothing popular',
  'pages.popular.emptyMessage': 'No popular posts for this period.',

  // Similar pictures (SimilarView). {n} in the counts: the number (in bold).
  'pages.similar.title': 'Similar to #{id}',
  'pages.similar.found': { other: '{n} found' },
  'pages.similar.close': { other: '{n} close' },
  'pages.similar.closeFrom': '(≥ {n} %)',
  // {pct}: the best likeness, as "97 %" (in bold).
  'pages.similar.best': 'best {pct}',
  'pages.similar.percent': '{n} %',
  'pages.similar.openSource': 'Open the post these are compared with',
  'pages.similar.note': 'Closest first. {n} % and above is usually the same picture (another size, a correction, a re-upload); lower are look-alikes.',
  'pages.similar.unavailable': 'Similar pictures // not available',
  'pages.similar.notFound': 'Not found on the site',
  'pages.similar.comparing': 'Comparing pictures',
  'pages.similar.none': 'Nothing similar',
  'pages.similar.noneMessage': 'The site found no other post with a picture close to this one.',

  // The reminder to back up, on Home (BackupReminder).
  'pages.backup.title': 'Only in this browser',
  'pages.backup.text': 'Your favourites, follows and settings are kept in this browser alone, which can clear them: when space runs low, when it is set to delete site data on close, or, in Safari, for sites not installed. A backup file keeps them safe.',
  'pages.backup.backUp': 'Back up now',
  'pages.backup.askKeep': 'Ask to keep it',
  'pages.backup.saved': 'Backup saved',
  'pages.backup.kept': 'The browser will keep pawbs’ data',
  'pages.backup.notKept': 'The browser did not promise to keep it: a backup keeps it safe',

  // Following › Import… and Export…: the list of follows as text (FollowListDialog).
  'pages.followList.exportTitle': 'Export follows',
  'pages.followList.importTitle': 'Import follows',
  'pages.followList.exportHint': 'Every tag and search followed here, one per line: to keep, or to import on another device or in another app.',
  'pages.followList.exportLabel': 'Followed tags and searches, one per line',
  'pages.followList.importHint': 'One tag or search per line, from another app, a file or another device. Lines starting with # are skipped. What is already followed stays as it is: importing only adds.',
  'pages.followList.importLabel': 'Tags and searches to follow, one per line',
  // {n}: the number (in bold).
  'pages.followList.toFollow': { other: '{n} to follow' },
  'pages.followList.already': { other: '{count} already followed' },
  'pages.followList.copy': 'Copy',
  'pages.followList.save': 'Save as a file',
  'pages.followList.fromFile': 'From a file…',
  'pages.followList.follow': { '=0': 'Follow', other: 'Follow {count}' },
  'pages.followList.copied': { one: '{count} follow copied', other: '{count} follows copied' },
  'pages.followList.copyFailed': 'Could not copy the list',
  'pages.followList.tooLarge': 'That file is too large for a list of follows',
  'pages.followList.followed': { other: 'Following {count} more' },
  'pages.followList.nothingNew': 'Nothing new to follow',

  // Following, with an account signed in: its followed tags kept in sync (FollowSyncPanel).
  // {site}: the site's name, as "e621".
  'pages.syncPanel.title': 'Your {site} account',
  'pages.syncPanel.unsupported': 'This site does not keep followed tags on accounts.',
  'pages.syncPanel.inSync': { one: 'Followed tags in sync with the account’s ({count} tag).', other: 'Followed tags in sync with the account’s ({count} tags).' },
  // {when}: how long ago the last sync was, as "2 min ago", or "syncing…".
  'pages.syncPanel.inSyncAt': { one: 'Followed tags in sync with the account’s ({count} tag, {when}).', other: 'Followed tags in sync with the account’s ({count} tags, {when}).' },
  'pages.syncPanel.syncingNow': 'syncing…',
  'pages.syncPanel.inSyncNote': 'Syncing only adds; a tag you unfollow here leaves the account too. Searches and pools stay here.',
  // {reason}: the site's reason for the first one, in its words.
  'pages.syncPanel.refused': {
    one: '{count} tag kept here only: the account would not take it ({reason}).',
    other: '{count} tags kept here only: the account would not take them ({reason}…).',
  },
  'pages.syncPanel.syncing': 'Syncing…',
  'pages.syncPanel.syncNow': 'Sync now',
  'pages.syncPanel.stop': 'Stop syncing',
  'pages.syncPanel.offer': 'The account follows tags too (on the site: up to 500). Keep them the same as pawbs’s, both ways: a tag followed on either side is followed on the other. Syncing never removes anything by itself; a tag you unfollow here leaves the account too. Searches and pools stay here.',
  'pages.syncPanel.start': 'Sync with the account',
  'pages.syncPanel.importing': 'Importing…',
  'pages.syncPanel.import': 'Import its tags once',
  'pages.syncPanel.exporting': 'Exporting…',
  'pages.syncPanel.export': 'Export pawbs’s tags once',
  // What a sync, an import or an export did: the parts that apply, separated by commas.
  'pages.syncPanel.pulled': { one: '{count} tag followed from the account', other: '{count} tags followed from the account' },
  'pages.syncPanel.pushed': { one: '{count} tag added to it', other: '{count} tags added to it' },
  'pages.syncPanel.dropped': { one: '{count} tag no longer on the account (kept here: see above)', other: '{count} tags no longer on the account (kept here: see above)' },
  'pages.syncPanel.removed': { one: '{count} tag removed from it', other: '{count} tags removed from it' },
  'pages.syncPanel.keptHere': { one: '{count} tag kept here only', other: '{count} tags kept here only' },
  'pages.syncPanel.exported': { one: '{count} tag added to the account', other: '{count} tags added to the account' },
  'pages.syncPanel.notTaken': { one: '{count} tag it would not take', other: '{count} tags it would not take' },
  'pages.syncPanel.failed': 'Could not sync with the account',
  'pages.syncPanel.synced': 'Followed tags synced with the account',
  'pages.syncPanel.inStep': 'Already in sync with the account',
  'pages.syncPanel.nothingNew': 'Nothing new on the account',
  'pages.syncPanel.allThere': 'The account already has them all',

  // Following: synced tags no longer on the account (FollowsDroppedNotice). {site}: the site's name, as "e621".
  'pages.dropped.title': 'No longer on the account',
  'pages.dropped.text': {
    one: '{count} followed tag synced with your {site} account is no longer on it (removed on the site?). Syncing removes nothing by itself: it is still followed here.',
    other: '{count} followed tags synced with your {site} account are no longer on it (removed on the site?). Syncing removes nothing by itself: they are still followed here.',
  },
  'pages.dropped.adding': 'Adding…',
  'pages.dropped.addBack': 'Add them back to the account',
  'pages.dropped.unfollowAsk': 'Unfollow them here too…',
  'pages.dropped.hide': 'Hide',
  'pages.dropped.which': 'Which?',
  'pages.dropped.confirm': { one: 'Unfollow {count} followed tag here?', other: 'Unfollow {count} followed tags here?' },
  'pages.dropped.unfollow': 'Unfollow',
  'pages.dropped.addedBack': { one: '{count} followed tag added back to the account', other: '{count} followed tags added back to the account' },
  'pages.dropped.unfollowed': { one: '{count} followed tag unfollowed', other: '{count} followed tags unfollowed' },

  // The rows of what is followed, on Following and Home (InboxRows, composables/inbox): kind, marks, counts.
  'pages.inbox.kindTag': 'Tag',
  'pages.inbox.kindArtist': 'Artist',
  'pages.inbox.kindSearch': 'Search',
  'pages.inbox.kindPool': 'Pool',
  // {when}: how long ago, as "2 h ago".
  'pages.inbox.checked': 'checked {when}',
  'pages.inbox.notOnAccountTitle': 'No longer on your account (see above)',
  'pages.inbox.notOnAccount': 'not on account',
  // {reason}: the site's reason, in its words.
  'pages.inbox.hereOnlyTitle': 'Followed here only: the account would not take it ({reason})',
  'pages.inbox.hereOnly': 'here only',
  'pages.inbox.syncedTitle': 'Also followed on your account',
  'pages.inbox.newPages': { one: '{n} new page', other: '{n} new pages' },
  // {name}: the pool's name.
  'pages.inbox.poolRemoved': '{name} removed from the library',

  // Right-click menus on searches, tags, follows and saved pools, and on Home's recently viewed posts.
  // A verb: run this search.
  'pages.menu.search': 'Search',
  'pages.menu.searchNewTab': 'Search in a new tab',
  'pages.menu.followSearch': 'Follow this search',
  'pages.menu.unfollow': 'Unfollow',
  'pages.menu.copyQuery': 'Copy the query',
  'pages.menu.searchTag': 'Search {tag}',
  'pages.menu.addToSearch': 'Add to the search',
  'pages.menu.excludeFromSearch': 'Exclude from the search',
  'pages.menu.follow': 'Follow',
  'pages.menu.copyTag': 'Copy the tag',
  // A verb: add this tag to the blacklist.
  'pages.menu.blacklist': 'Blacklist',
  'pages.menu.blacklisted': 'Blacklisted {tag}',
  'pages.menu.open': 'Open',
  // {n}: the number of new posts, maybe with a "+" (100+).
  'pages.menu.openNew': { other: 'Open: {n} new' },
  'pages.menu.openNewTab': 'Open in a new tab',
  'pages.menu.onlyNew': { one: 'Only the {n} new post', other: 'Only the {n} new posts' },
  'pages.menu.markSeen': 'Mark seen',
  'pages.menu.openNewPages': { one: 'Open: {count} new page', other: 'Open: {count} new pages' },
  'pages.menu.removeFromLibrary': 'Remove from the library',
  'pages.menu.queryCopied': 'Query copied',
  'pages.menu.tagCopied': 'Tag copied',
  'pages.menu.copyFailed': 'Could not copy',

  // The blacklist kept in step with the account's (services/blacklistSync): its messages and errors.
  'pages.blacklistSync.guestDefault': 'The site’s default blacklist is on, as on its own pages: Settings › Blacklist to change it',
  'pages.blacklistSync.changed': 'The site or account changed meanwhile: nothing was sent.',
  'pages.blacklistSync.noAccount': 'No account is signed in on this site.',
  'pages.blacklistSync.noUser': 'The site did not return the account.',
  'pages.blacklistSync.unreadable': 'The site did not give the account’s blacklist: it could not be read.',
  // {changes}: one or both of the next two, separated by a comma. {site}: the site's name, as "e621".
  'pages.blacklistSync.inStep': 'Blacklist kept in step: {changes}',
  'pages.blacklistSync.addedHere': { other: '{count} from your {site} account added here' },
  'pages.blacklistSync.addedThere': { other: '{count} added to the account' },
  'pages.blacklistSync.copied': { one: 'Blacklist copied from your {site} account ({count} rule)', other: 'Blacklist copied from your {site} account ({count} rules)' },
  'pages.blacklistSync.keptOwn': 'Kept pawbs’s blacklist',
  'pages.blacklistSync.useAccount': 'Now using the account’s blacklist',
  'pages.blacklistSync.merged': 'Blacklists merged',

  // Follows synced with the account (services/followSync): its messages and errors. {site}: the site's name, as "e621".
  'pages.followSync.signIn': 'Sign in to an account (Settings › Sites) to sync follows.',
  'pages.followSync.changed': 'The site or account changed during the sync: stopped, nothing more was sent.',
  'pages.followSync.on': 'Followed tags now in sync with your {site} account. To stop: Following › Stop syncing',
  // {changes}: one or both of the next two, separated by a comma.
  'pages.followSync.onMoved': 'Followed tags now in sync with your {site} account ({changes}). To stop: Following › Stop syncing',
  'pages.followSync.pulled': { other: '{count} followed from it' },
  'pages.followSync.pushed': { other: '{count} added to it' },
} as const
