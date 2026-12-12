/* Simplified Chinese: the messages of en/grid.ts. */
import type english from '../en/grid'
import type { Translation } from '../messages'

/* Grids of posts: thumbnails, the feed, layouts, selection, saving several posts. */
export default {
  // Layout and size controls of a grid page (GridTools).
  'grid.layout.label': '布局',
  'grid.layout.rows': '行',
  'grid.layout.rowsTitle': '行：每张图片保持原有比例',
  'grid.layout.columns': '列',
  'grid.layout.columnsTitle': '列：按高度堆叠',
  'grid.layout.grid': '网格',
  'grid.layout.gridTitle': '网格：大小相同的方块',
  'grid.layout.feed': '信息流',
  'grid.layout.feedTitle': '信息流：一屏一个帖子，视频滚到即播',
  'grid.size': '缩略图大小',

  // A post in the grid and the feed (PostThumb, PostFeed). {id}: the post's number.
  'grid.post.label': '帖子 {id}',
  'grid.post.labelNew': '新帖子 {id}',
  'grid.post.new': '新',
  'grid.post.blacklisted': '黑名单',
  'grid.post.gif': 'GIF',
  'grid.post.flash': 'Flash',

  // A thumbnail (PostThumb).
  // {duration}: the video's length ("1:05").
  'grid.thumb.video': '视频 {duration}',
  'grid.thumb.deleted': '已删除',
  'grid.thumb.noPreview': '无预览',
  'grid.thumb.unavailable': '不可用',
  'grid.thumb.saved': '已收藏',
  'grid.thumb.reveal': '点击显示',

  // A thumbnail's right-click menu (PostGrid); the post's own entries follow (grid.actions).
  'grid.menu.title': '帖子 #{id}',
  'grid.menu.open': '打开',
  'grid.menu.select': '选择',
  'grid.menu.deselect': '取消选择',
  // The shortcut shown beside Select.
  'grid.menu.selectHint': 'Ctrl+点击',
  'grid.menu.newTab': '在新标签页中打开',
  'grid.menu.reveal': '显示此帖子',

  // What can be done with a post, from its menu or the feed's buttons, and what it says after (composables/postActions, PostFeed).
  'grid.actions.save': '添加到收藏',
  'grid.actions.unsave': '取消收藏',
  'grid.actions.saved': '已添加到收藏',
  'grid.actions.removed': '已取消收藏',
  'grid.actions.download': '下载',
  'grid.actions.copyLink': '复制帖子链接',
  'grid.actions.linkCopied': '链接已复制',
  'grid.actions.copyFailed': '无法复制链接',
  'grid.actions.share': '分享…',
  'grid.actions.shareFailed': '无法分享链接',
  // The title given to the system's share sheet with the post's link; {site}: the site's name.
  'grid.actions.shareTitle': '{site} 上的 #{id}',
  'grid.actions.shareTitleSite': '站点上的 #{id}',
  'grid.actions.copyFile': '复制文件地址',
  'grid.actions.fileCopied': '文件地址已复制',
  'grid.actions.fileCopyFailed': '无法复制地址',
  'grid.actions.original': '打开原始文件',
  'grid.actions.openOn': '在 {site} 上打开',
  'grid.actions.openOnSite': '在站点上打开',
  'grid.actions.similar': '查找相似图片',
  'grid.actions.addToSet': '添加到合集或专辑…',
  'grid.actions.addTo': '添加到合集…',
  'grid.actions.unhide': '重新显示此帖子',
  'grid.actions.notInterested': '不感兴趣',
  'grid.actions.hidden': { other: '已永久隐藏 {count} 个帖子' },
  // {name}: the pool's name; {id}: its number, until the name is known.
  'grid.actions.pool': '打开图集：{name}',
  'grid.actions.poolNumber': '打开图集 #{id}',
  'grid.actions.moreBy': '{artist} 的更多作品',
  'grid.actions.noFile': '此帖子没有可保存的文件',
  'grid.actions.openedSaveAs': '文件服务器不允许直接下载：已在新标签页中打开原图。请在那里保存，或 Shift + 右键点击图片 › 图片另存为。',
  // {name}: the file's name.
  'grid.actions.savedAs': '已保存 → {name}',
  'grid.actions.opened': '文件服务器不允许直接下载：已在新标签页中打开原图。请在那里保存。',

  // The feed layout: one post a screen, with buttons beside it (PostFeed).
  'grid.feed.open': '帖子 {id}：在画廊中打开',
  'grid.feed.show': '仍然显示',
  'grid.feed.flash': 'Flash：在画廊中打开',
  'grid.feed.vote': '点赞',
  'grid.feed.unvote': '取消点赞',
  'grid.feed.share': '分享',
  'grid.feed.copyLink': '复制链接',
  'grid.feed.soundOn': '取消静音（信息流中的视频）',
  'grid.feed.soundOff': '静音（信息流中的视频）',
  'grid.feed.more': '更多…',
  'grid.feed.score': '得分 {score}',
  // {count}: how many have the post in their favourites.
  'grid.feed.favs': '收藏 {count}',
  'grid.feed.voteNeedsAccount': '投票需要账号（设置 › 站点与账号）',
  // The artist named in the system's media controls when none is known.
  'grid.feed.unknownArtist': '未知画师',

  // A grid with nothing to show yet, or no more (PostGrid).
  'grid.state.failed': '搜索失败',
  'grid.state.nextFailed': '下一页加载失败',
  'grid.state.loading': '加载中',
  'grid.state.loadingMore': '正在加载更多',
  'grid.state.nothing': '没有可显示的内容',
  'grid.state.hiddenAll': '已加载的 {count} 个帖子全部被隐藏：在黑名单中、标记为“不感兴趣”，或游客无法获取文件。加载已在此停止。',
  'grid.state.hiddenLast': '最后加载的 {count} 个帖子都被隐藏：在黑名单中、标记为“不感兴趣”，或游客无法获取文件。加载已在此停止。',
  'grid.state.keepLooking': '继续查找',
  'grid.state.blacklist': '黑名单',
  'grid.state.empty': '没有帖子',
  // The line under the last post: "End // 120 posts // 3 hidden".
  'grid.end.label': '已到底',
  // {n}: the number of posts, in bold.
  'grid.end.posts': { other: '{n} 个帖子' },
  'grid.end.hidden': { other: '已隐藏 {count} 个' },

  // The bar for posts picked in a grid (SelectionBar).
  'grid.selection.label': '已选帖子',
  // The number of posts picked, {n} in bold; on narrow screens the number shows alone. {count} picks the form.
  'grid.selection.selected': { other: '已选 {n} 项' },
  'grid.selection.selectAll': '全选显示的 {count} 个帖子 (Ctrl+A)',
  'grid.selection.save': '收藏所选帖子',
  'grid.selection.favourite': '收藏',
  'grid.selection.unsave': '取消收藏所选帖子',
  'grid.selection.addToSet': '将所选帖子添加到合集或专辑',
  'grid.selection.addTo': '将所选帖子添加到合集',
  'grid.selection.add': '添加到…',
  'grid.selection.files': '保存所选帖子的文件…',
  'grid.selection.hide': '不感兴趣：永久隐藏所选帖子',
  'grid.selection.clear': '取消选择 (Esc)',
  'grid.selection.saved': { other: '已收藏 {count} 个帖子' },
  'grid.selection.removed': { other: '已取消收藏 {count} 个帖子' },
  // Where the posts come from, in the dialog that adds them to a collection ("From the selection: 12 posts").
  'grid.selection.from': '所选内容',

  // A page's ⋯ on a phone: its buttons and the grid's controls, in a sheet (PageMore).
  'grid.more.label': '更多操作',
  // The sheet's title when the page gives none.
  'grid.more.actions': '操作',
  // The grid layout (equal squares).
  'grid.more.squares': '方块',
  'grid.more.size': '大小',

  // Saving many posts at once (BulkSaveDialog).
  'grid.bulk.title': '保存帖子',
  'grid.bulk.posts': '帖子',
  'grid.bulk.withoutFile': '{count} 个无文件',
  'grid.bulk.size': '大小',
  'grid.bulk.fileNames': '文件名',
  'grid.bulk.change': '更改',
  'grid.bulk.fileHost': '文件服务器',
  'grid.bulk.checking': '正在检查…',
  'grid.bulk.direct': '允许直接保存',
  'grid.bulk.noDirect': '不允许从此页面直接保存',
  'grid.bulk.noDirectHint': '只有服务器允许时，浏览器才会让网页保存它的文件。请改为导出链接：用下载管理器（aria2、JDownloader、浏览器扩展）按文件名下载。',
  'grid.bulk.failed': '{count} 个失败',
  'grid.bulk.naming': '正在查询标签分类以生成文件名…',
  'grid.bulk.links': '链接',
  'grid.bulk.aria2': 'aria2 列表',
  'grid.bulk.aria2Title': 'aria2 输入文件：每个链接附带文件名',
  'grid.bulk.stop': '停止',
  'grid.bulk.toFolder': '保存到文件夹…',
  'grid.bulk.zip': '下载 ZIP',
  'grid.bulk.savedLinks': '已保存文件链接列表。',
  'grid.bulk.savedAria2': '已保存 aria2 输入文件：运行“aria2c -i <文件>”即可按文件名下载所有帖子。',
  'grid.bulk.stopped': '已停止，已保存 {count} 个文件。',
  // {size}: the size of the files saved ("12.5 MB"); {failed}: how many could not be saved.
  'grid.bulk.savedZip': '已保存 {count} 个文件 · {size} → ZIP 已存入下载文件夹。',
  'grid.bulk.savedZipFailed': '已保存 {count} 个文件 · {size} · {failed} 个失败 → ZIP 已存入下载文件夹。',
  'grid.bulk.savedFolder': '已保存 {count} 个文件 · {size} → 你选择的文件夹。',
  'grid.bulk.savedFolderFailed': '已保存 {count} 个文件 · {size} · {failed} 个失败 → 你选择的文件夹。',
} satisfies Translation<typeof english>
