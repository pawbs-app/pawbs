/* The gallery: a post full screen, its controls and its info panel. */
export default {
  // The gallery around the post (Viewer): its name for screen readers, a post that cannot be opened,
  // the close and side buttons.
  'viewer.frame.post': 'Post {id}',
  'viewer.frame.viewer': 'Viewer',
  'viewer.frame.missing': 'This post does not exist or is hidden from this account.',
  'viewer.frame.blacklisted': 'Blacklisted',
  // A button: show the blacklisted post anyway.
  'viewer.frame.showIt': 'Show it',
  'viewer.frame.notAvailable': 'Post #{id} // not available',
  'viewer.frame.loading': 'Post #{id} // loading',
  'viewer.frame.prev': 'Previous (←)',
  'viewer.frame.next': 'Next (→)',
  'viewer.frame.close': 'Close (Esc)',

  // A file that cannot be shown, in place of the picture (Viewer).
  'viewer.file.videoFailed': 'Video // cannot play',
  'viewer.file.videoFailedText': 'None of the video’s files could be played: the connection dropped, the file host did not deliver them, or this browser cannot read them.',
  'viewer.file.open': 'Open the file',
  'viewer.file.flash': 'Flash // not playable',
  'viewer.file.imageFailed': 'Image // failed to load',
  'viewer.file.unavailable': 'File // unavailable',
  'viewer.file.flashText': 'Browsers no longer run Flash. Open the file to keep it or play it elsewhere.',
  'viewer.file.imageFailedText': 'The file host did not deliver the image.',
  'viewer.file.deletedText': 'This post was deleted on the site.',
  'viewer.file.withheldText': 'The site does not give this file to this account, or it was deleted.',
  'viewer.file.guestsText': 'The site gives this file to signed-in accounts only, or it was deleted.',
  'viewer.file.unblurTitle': 'Show this picture (development build)',
  'viewer.file.unblur': 'Unblur',

  // A video: the short messages over the picture and the control bar's buttons (Viewer).
  'viewer.video.mutedStart': 'Playing without sound // M turns it on',
  // A step through the video: sign is + (forward) or − (back), n a number of seconds.
  'viewer.video.seekSeconds': '{sign}{n} s',
  // A step of one frame: sign is + (forward) or − (back).
  'viewer.video.seekFrame': '{sign}frame',
  'viewer.video.muted': 'Muted',
  'viewer.video.sound': 'Sound {percent}%',
  'viewer.video.speed': 'Speed ×{rate}',
  'viewer.video.loopOn': 'Loop on',
  'viewer.video.loopOff': 'Loop off',
  'viewer.video.buffering': 'Buffering',
  'viewer.video.pause': 'Pause (Space)',
  'viewer.video.play': 'Play (Space)',
  'viewer.video.back': 'Back {n} s (Numpad 0)',
  'viewer.video.forward': 'Forward {n} s (Numpad .)',
  'viewer.video.position': 'Position',
  'viewer.video.unmute': 'Unmute (M)',
  'viewer.video.mute': 'Mute (M)',
  'viewer.video.volume': 'Volume',
  'viewer.video.loop': 'Loop (L)',
  'viewer.video.rate': 'Playback speed',

  // Picture in picture: a video in a small window over other apps (Viewer).
  'viewer.pip.failed': 'Picture in picture is not available for this video',
  'viewer.pip.on': 'Picture in picture',
  'viewer.pip.back': 'Back from picture in picture',
  'viewer.pip.title': 'Picture in picture: a small window over other apps',

  // The system's media controls (lock screen, notifications) for a playing video (Viewer, mediaSession).
  'viewer.media.unknownArtist': 'Unknown artist',
  'viewer.media.video': 'Video',

  // The A-B loop of a video (Viewer). A and B are its start and end markers; A is also the key that sets them.
  'viewer.ab.started': 'A {time} // A again where it should end',
  'viewer.ab.tooShort': 'Too short: let it play on, then A',
  'viewer.ab.looping': 'Loop {from} – {to} // drag A and B to adjust',
  'viewer.ab.off': 'A-B loop off',
  'viewer.ab.markStart': 'A-B loop: mark the start here (A)',
  'viewer.ab.markEnd': 'A-B loop: mark the end here (A)',
  'viewer.ab.clear': 'Clear the A-B loop (A) · drag A and B on the bar to adjust',
  'viewer.ab.loop': 'Loop {from} – {to}',
  'viewer.ab.atA': 'A {time}',
  'viewer.ab.atB': 'B {time}',
  'viewer.ab.loopToEnd': 'Loop {from} – end // drag A and B to adjust',
  'viewer.ab.startLabel': 'Loop start {time}',
  'viewer.ab.startTitle': 'Loop start {time}: drag to move, ← → to nudge',
  'viewer.ab.endLabel': 'Loop end {time}',
  'viewer.ab.endTitle': 'Loop end {time}: drag to move, ← → to nudge',

  // The slideshow (Viewer).
  'viewer.slideshow.stuck': 'Slideshow stopped // nothing moved on',
  'viewer.slideshow.end': 'End of the slideshow',
  'viewer.slideshow.started': 'Slideshow // {seconds} s · Space pauses, P stops',
  'viewer.slideshow.stopped': 'Slideshow stopped',
  'viewer.slideshow.paused': 'Slideshow paused',
  // Shown when a paused slideshow goes on again.
  'viewer.slideshow.resumed': 'Slideshow',
  'viewer.slideshow.stopTitle': 'Stop the slideshow (P)',
  'viewer.slideshow.startTitle': 'Slideshow: {seconds} s a picture (P)',

  // Stepping through the list (Viewer).
  'viewer.nav.loadingMore': 'Loading more…',
  'viewer.nav.moreFailed': 'Could not load more // try again',
  'viewer.nav.first': 'First post',
  'viewer.nav.end': 'End of results',

  // What the post's actions say once done (Viewer).
  'viewer.action.saved': 'Saved to favourites',
  'viewer.action.unsaved': 'Removed from favourites',
  'viewer.action.linkCopied': 'Link copied',
  'viewer.action.shareFailed': 'Could not share the link',
  // name: a collection's name.
  'viewer.action.alreadyIn': 'Already in {name}',
  // A button: add the post to another collection.
  'viewer.action.another': 'Another…',
  'viewer.action.addedTo': 'Added to {name}',
  'viewer.action.notesShown': 'Notes shown',
  'viewer.action.notesHidden': 'Notes hidden',

  // Votes, in the control bar and the info panel (Viewer, InfoPanel).
  'viewer.vote.votedUp': 'Voted up',
  'viewer.vote.votedDown': 'Voted down',
  'viewer.vote.takenBack': 'Vote taken back',
  'viewer.vote.needsAccount': 'Voting needs an account (Settings › Sites)',
  'viewer.vote.upUndo': 'Take back the vote up (V)',
  'viewer.vote.up': 'Vote up (V)',
  // up and down: how many voted each way.
  'viewer.vote.score': 'Score {total}: {up} up, {down} down',
  'viewer.vote.downUndo': 'Take back the vote down (Shift + V)',
  'viewer.vote.down': 'Vote down (Shift + V)',

  // The menu on a right-click or a long press on the picture (Viewer).
  'viewer.menu.pause': 'Pause',
  'viewer.menu.play': 'Play',
  // The space bar, as the key to press.
  'viewer.menu.space': 'Space',
  'viewer.menu.unmute': 'Unmute',
  'viewer.menu.mute': 'Mute',
  'viewer.menu.loop': 'Loop',
  'viewer.menu.abStart': 'A-B loop: start here',
  'viewer.menu.abEnd': 'A-B loop: end here',
  'viewer.menu.abClear': 'Clear the A-B loop',
  'viewer.menu.details': 'Details',
  'viewer.menu.stopSlideshow': 'Stop the slideshow',
  'viewer.menu.slideshow': 'Slideshow',
  'viewer.menu.notes': 'Notes',
  'viewer.menu.exitFullscreen': 'Exit full screen',
  'viewer.menu.fullscreen': 'Full screen',
  'viewer.menu.title': 'Post #{id}',

  // Zoom: the modes every picture opens with, and a picture zoomed in (Viewer).
  'viewer.zoom.fit': 'Fit',
  'viewer.zoom.fitWidth': 'Fit width',
  'viewer.zoom.actual': 'Actual size',
  // factor: how many times larger than the whole picture, as 1.5.
  'viewer.zoom.back': 'Back from zoom ×{factor}',
  'viewer.zoom.chipTitle': 'Back to the whole picture (double-click)',
  'viewer.zoom.chip': 'Zoom ×{factor}',
  'viewer.zoom.allWidthTitle': 'Every picture opens at the screen’s width: back to the whole picture (Z)',
  'viewer.zoom.allActualTitle': 'Every picture opens at actual size: back to the whole picture (Z)',
  'viewer.zoom.width': 'Width',
  'viewer.zoom.label': 'Zoom',
  'viewer.zoom.fitTitle': 'Fit (Z)',
  'viewer.zoom.fitWidthTitle': 'Fit width (Z)',
  'viewer.zoom.actualTitle': 'Actual size (Z)',

  // The readouts in the corners over the picture (Viewer; hidden for now).
  'viewer.readout.saved': 'Saved',
  'viewer.readout.score': 'Score {score} // Fav {favs}',

  // The control bar's other buttons, and the details pane (Viewer).
  'viewer.bar.notes': 'Notes (N)',
  'viewer.bar.unsave': 'Remove from favourites (S)',
  'viewer.bar.save': 'Save to favourites (S)',
  'viewer.bar.download': 'Download (D)',
  'viewer.bar.openOriginal': 'Open original (O)',
  'viewer.bar.copyLinkKey': 'Copy link (C)',
  'viewer.bar.share': 'Share',
  'viewer.bar.copyLink': 'Copy link',
  'viewer.bar.details': 'Details (I)',
  'viewer.bar.exitFullscreen': 'Exit full screen (F)',
  'viewer.bar.fullscreen': 'Full screen (F)',
  'viewer.bar.detailsHeading': 'Details // #{id}',
  'viewer.bar.closeDetails': 'Close details (I)',

  // A long text shown in part (a description, an artist's notes): all of it, or a part again.
  'viewer.text.less': 'Less',
  'viewer.text.more': 'More',

  // The details of a post (InfoPanel).
  'viewer.info.noWiki': 'No wiki page for this tag.',
  'viewer.info.hideWiki': 'Hide the wiki',
  'viewer.info.showWiki': 'Show the wiki',
  'viewer.info.unfollowed': 'Unfollowed {tag}',
  'viewer.info.following': 'Following {tag} → new posts show on Following',
  'viewer.info.blacklisted': 'Blacklisted {tag}',
  'viewer.info.post': 'Post',
  'viewer.info.id': 'ID',
  'viewer.info.rating': 'Rating',
  'viewer.info.score': 'Score',
  'viewer.info.favorites': 'Favourites',
  'viewer.info.file': 'File',
  'viewer.info.uploaded': 'Uploaded',
  'viewer.info.uploader': 'Uploader',
  'viewer.info.status': 'Status',
  'viewer.info.deleted': 'Deleted',
  'viewer.info.flagged': 'Flagged',
  'viewer.info.pending': 'Pending',
  'viewer.info.relations': 'Relations',
  'viewer.info.pools': 'Pools',
  'viewer.info.poolTitle': 'Pool #{id}',
  // A pool whose name is not known yet.
  'viewer.info.poolUnnamed': 'pool #{id}',
  'viewer.info.parent': 'Parent',
  'viewer.info.children': 'Children',
  'viewer.info.childPosts': { one: '{count} post', other: '{count} posts' },
  'viewer.info.sources': 'Sources',
  'viewer.info.description': 'Description',
  'viewer.info.searchTag': 'Search {tag}',
  'viewer.info.addToSearch': 'Add to the current search',
  'viewer.info.excludeFromSearch': 'Exclude from the current search',
  'viewer.info.aboutArtist': 'About the artist: links and wiki',
  'viewer.info.wiki': 'Wiki',
  // Buttons: follow the tag, add it to the blacklist.
  'viewer.info.unfollow': 'Unfollow',
  'viewer.info.follow': 'Follow',
  'viewer.info.blacklist': 'Blacklist',
  'viewer.info.loading': 'Loading…',
  'viewer.info.similar': 'Similar pictures',
  'viewer.info.findSimilar': 'Look for similar pictures',
  'viewer.info.comparing': 'Comparing…',
  'viewer.info.noSimilar': 'No other post looks like this one.',
  // score: how alike the two pictures are, in percent.
  'viewer.info.similarTitle': '#{id} // {score} % alike',
  'viewer.info.seeAll': 'See all {count} as a page',
  'viewer.info.collectionsAndSets': 'Collections & sets',
  'viewer.info.collections': 'Collections',
  'viewer.info.openCollection': 'Open the collection {name}',
  'viewer.info.openSet': 'Open the set {name}',
  'viewer.info.inNoCollectionOrSet': 'In none of your collections or sets.',
  'viewer.info.inNoCollection': 'In none of your collections.',
  'viewer.info.addToCollectionOrSet': 'Add to a collection or set…',
  'viewer.info.addToCollection': 'Add to a collection…',
  'viewer.info.comments': 'Comments',
  'viewer.info.loadComments': 'Load comments',
  'viewer.info.noComments': 'No comments.',
  // site: the site's name (e621, e926).
  'viewer.info.openOn': 'Open on {site}',

  // An artist's entry: links to their pages elsewhere, other names, notes (ArtistLinks).
  'viewer.artist.loading': 'Looking up the artist…',
  'viewer.artist.none': 'No artist entry on the site for {name}.',
  'viewer.artist.aka': 'Also known as {names}',
  'viewer.artist.noLinks': 'No current links.',
  'viewer.artist.showOld': { one: 'Show {count} old link', other: 'Show {count} old links' },
  'viewer.artist.hideOld': { one: 'Hide {count} old link', other: 'Hide {count} old links' },
  'viewer.artist.oldLink': '{url} (no longer active)',
  'viewer.artist.hideNotes': 'Hide the notes',
  'viewer.artist.notes': 'Artist’s notes',

  // A post of a pool opened from another list: the pool's previous and next pages (PoolNav).
  'viewer.poolNav.page': 'Page {page} of the pool',
  'viewer.poolNav.open': 'Open the pool: {name}',

  // A pool read by scrolling, its pages one under the other (PoolStrip).
  'viewer.strip.blacklisted': 'Page {page} // blacklisted',
  'viewer.strip.show': 'Show this page',
  'viewer.strip.open': 'Page {page}: open in the gallery',
  'viewer.strip.page': 'Page {page}',
  'viewer.strip.end': { one: 'End // {count} page', other: 'End // {count} pages' },

  // Text from the site (descriptions, comments, notes): a folded section without a title of its own (dtext).
  'viewer.dtext.section': 'Section',
} as const
