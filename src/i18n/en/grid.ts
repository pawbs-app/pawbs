/* Grids of posts: thumbnails, the feed, layouts, selection, saving several posts. */
export default {
  // Layout and size controls of a grid page (GridTools).
  'grid.layout.label': 'Layout',
  'grid.layout.rows': 'Rows',
  'grid.layout.rowsTitle': 'Rows: every picture keeps its shape',
  'grid.layout.columns': 'Columns',
  'grid.layout.columnsTitle': 'Columns: stacked by height',
  'grid.layout.grid': 'Grid',
  'grid.layout.gridTitle': 'Grid: equal squares',
  'grid.layout.feed': 'Feed',
  'grid.layout.feedTitle': 'Feed: one post a screen, videos playing as they come',
  'grid.size': 'Thumbnail size',

  // A post in the grid and the feed (PostThumb, PostFeed). {id}: the post's number.
  'grid.post.label': 'Post {id}',
  'grid.post.labelNew': 'Post {id}, new',
  'grid.post.new': 'New',
  'grid.post.blacklisted': 'Blacklisted',
  'grid.post.gif': 'GIF',
  'grid.post.flash': 'Flash',

  // A thumbnail (PostThumb).
  // {duration}: the video's length ("1:05").
  'grid.thumb.video': 'Video {duration}',
  'grid.thumb.deleted': 'Deleted',
  'grid.thumb.noPreview': 'No preview',
  'grid.thumb.unavailable': 'Unavailable',
  'grid.thumb.saved': 'In your favourites',
  'grid.thumb.reveal': 'Click to show',

  // A thumbnail's right-click menu (PostGrid); the post's own entries follow (grid.actions).
  'grid.menu.title': 'Post #{id}',
  'grid.menu.open': 'Open',
  'grid.menu.select': 'Select',
  'grid.menu.deselect': 'Deselect',
  // The shortcut shown beside Select.
  'grid.menu.selectHint': 'Ctrl+click',
  'grid.menu.newTab': 'Open in a new tab',
  'grid.menu.reveal': 'Reveal this post',

  // What can be done with a post, from its menu or the feed's buttons, and what it says after (composables/postActions, PostFeed).
  'grid.actions.save': 'Save to favourites',
  'grid.actions.unsave': 'Remove from favourites',
  'grid.actions.saved': 'Saved to favourites',
  'grid.actions.removed': 'Removed from favourites',
  'grid.actions.download': 'Download',
  'grid.actions.copyLink': 'Copy link to the post',
  'grid.actions.linkCopied': 'Link copied',
  'grid.actions.copyFailed': 'Could not copy the link',
  'grid.actions.share': 'Share…',
  'grid.actions.shareFailed': 'Could not share the link',
  // The title given to the system's share sheet with the post's link; {site}: the site's name.
  'grid.actions.shareTitle': '#{id} on {site}',
  'grid.actions.shareTitleSite': '#{id} on the site',
  'grid.actions.copyFile': 'Copy file address',
  'grid.actions.fileCopied': 'File address copied',
  'grid.actions.fileCopyFailed': 'Could not copy the address',
  'grid.actions.original': 'Open the original file',
  'grid.actions.openOn': 'Open on {site}',
  'grid.actions.openOnSite': 'Open on the site',
  'grid.actions.similar': 'Find similar pictures',
  'grid.actions.addToSet': 'Add to collection or set…',
  'grid.actions.addTo': 'Add to collection…',
  'grid.actions.unhide': 'Show this post again',
  'grid.actions.notInterested': 'Not interested',
  'grid.actions.hidden': { one: 'Hidden: you will not see this post again', other: '{count} posts hidden for good' },
  // {name}: the pool's name; {id}: its number, until the name is known.
  'grid.actions.pool': 'Open pool: {name}',
  'grid.actions.poolNumber': 'Open pool #{id}',
  'grid.actions.moreBy': 'More by {artist}',
  'grid.actions.noFile': 'No file to save for this post',
  'grid.actions.openedSaveAs': 'The file host does not allow direct downloads: the original opened in a new tab. Save it from there, or Shift + right-click the picture › Save as.',
  // {name}: the file's name.
  'grid.actions.savedAs': 'Saved → {name}',
  'grid.actions.opened': 'The file host does not allow direct downloads: the original opened in a new tab. Save it from there.',

  // The feed layout: one post a screen, with buttons beside it (PostFeed).
  'grid.feed.open': 'Post {id}: open in the gallery',
  'grid.feed.show': 'Show it',
  'grid.feed.flash': 'Flash: open it in the gallery',
  'grid.feed.vote': 'Vote up',
  'grid.feed.unvote': 'Take back the vote up',
  'grid.feed.share': 'Share',
  'grid.feed.copyLink': 'Copy link',
  'grid.feed.soundOn': 'Sound on (the feed’s videos)',
  'grid.feed.soundOff': 'Sound off (the feed’s videos)',
  'grid.feed.more': 'More…',
  'grid.feed.score': 'Score {score}',
  // {count}: how many have the post in their favourites.
  'grid.feed.favs': 'Fav {count}',
  'grid.feed.voteNeedsAccount': 'Voting needs an account (Settings › Sites)',
  // The artist named in the system's media controls when none is known.
  'grid.feed.unknownArtist': 'Unknown artist',

  // A grid with nothing to show yet, or no more (PostGrid).
  'grid.state.failed': 'Search failed',
  'grid.state.nextFailed': 'Next page failed',
  'grid.state.loading': 'Loading',
  'grid.state.loadingMore': 'Loading more',
  'grid.state.nothing': 'Nothing to show',
  'grid.state.hiddenAll': 'All {count} posts loaded are hidden: blacklisted, marked not interested, or without a file for guests. Loading stopped here.',
  'grid.state.hiddenLast': 'The last {count} posts loaded are hidden: blacklisted, marked not interested, or without a file for guests. Loading stopped here.',
  'grid.state.keepLooking': 'Keep looking',
  'grid.state.blacklist': 'Blacklist',
  'grid.state.empty': 'No posts',
  // The line under the last post: "End // 120 posts // 3 hidden".
  'grid.end.label': 'End',
  // {n}: the number of posts, in bold.
  'grid.end.posts': { one: '{n} post', other: '{n} posts' },
  'grid.end.hidden': { other: '{count} hidden' },

  // The bar for posts picked in a grid (SelectionBar).
  'grid.selection.label': 'Selected posts',
  // The number of posts picked, {n} in bold; on narrow screens the number shows alone. {count} picks the form.
  'grid.selection.selected': { other: '{n} selected' },
  'grid.selection.selectAll': 'Select all {count} shown (Ctrl+A)',
  'grid.selection.save': 'Save the selected posts to favourites',
  'grid.selection.favourite': 'Favourite',
  'grid.selection.unsave': 'Remove the selected posts from favourites',
  'grid.selection.addToSet': 'Add the selected posts to a collection or set',
  'grid.selection.addTo': 'Add the selected posts to a collection',
  'grid.selection.add': 'Add to…',
  'grid.selection.files': 'Save the files of the selected posts…',
  'grid.selection.hide': 'Not interested: hide the selected posts for good',
  'grid.selection.clear': 'Clear the selection (Esc)',
  'grid.selection.saved': { one: '{count} post saved to favourites', other: '{count} posts saved to favourites' },
  'grid.selection.removed': { one: '{count} post removed from favourites', other: '{count} posts removed from favourites' },
  // Where the posts come from, in the dialog that adds them to a collection ("From the selection: 12 posts").
  'grid.selection.from': 'the selection',

  // A page's ⋯ on a phone: its buttons and the grid's controls, in a sheet (PageMore).
  'grid.more.label': 'More actions',
  // The sheet's title when the page gives none.
  'grid.more.actions': 'Actions',
  // The grid layout (equal squares).
  'grid.more.squares': 'Squares',
  'grid.more.size': 'Size',

  // Saving many posts at once (BulkSaveDialog).
  'grid.bulk.title': 'Save posts',
  'grid.bulk.posts': 'Posts',
  'grid.bulk.withoutFile': '{count} without a file',
  'grid.bulk.size': 'Size',
  'grid.bulk.fileNames': 'File names',
  'grid.bulk.change': 'change',
  'grid.bulk.fileHost': 'File host',
  'grid.bulk.checking': 'Checking…',
  'grid.bulk.direct': 'Allows direct saving',
  'grid.bulk.noDirect': 'Does not allow direct saving from this page',
  'grid.bulk.noDirectHint': 'Browsers only let a page save files from hosts that allow it. Export the links instead: a download manager (aria2, JDownloader, a browser extension) fetches them with their names.',
  'grid.bulk.failed': '{count} failed',
  'grid.bulk.naming': 'Looking up tag categories for the file names…',
  'grid.bulk.links': 'Links',
  'grid.bulk.aria2': 'aria2 list',
  'grid.bulk.aria2Title': 'aria2 input file: each link with its file name',
  'grid.bulk.stop': 'Stop',
  'grid.bulk.toFolder': 'To a folder…',
  'grid.bulk.zip': 'Download ZIP',
  'grid.bulk.savedLinks': 'Saved the list of file links.',
  'grid.bulk.savedAria2': 'Saved an aria2 input file: run “aria2c -i <file>” to fetch every post with its name.',
  'grid.bulk.stopped': 'Stopped after {count} files.',
  // {size}: the size of the files saved ("12.5 MB"); {failed}: how many could not be saved.
  'grid.bulk.savedZip': '{count} files saved · {size} → ZIP in your downloads.',
  'grid.bulk.savedZipFailed': '{count} files saved · {size} · {failed} failed → ZIP in your downloads.',
  'grid.bulk.savedFolder': '{count} files saved · {size} → the folder you chose.',
  'grid.bulk.savedFolderFailed': '{count} files saved · {size} · {failed} failed → the folder you chose.',
} as const
