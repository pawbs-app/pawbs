/* Simplified Chinese: the messages of en/lists.ts. */
import type english from '../en/lists'
import type { Translation } from '../messages'

/* Pools, sets and collections: their lists, their pages and the dialogs that edit them. */
export default {
  // Opening a pool or set: right-click menus of the lists, links to the site (PoolsView, SetsView, PoolView, SetView).
  'lists.open.open': '打开',
  'lists.open.newTab': '在新标签页中打开',
  // {site}: the site's name, as "e621".
  'lists.open.onSite': '在 {site} 上打开',
  'lists.open.onTheSite': '在站点上打开',

  // The library, pools or sets kept in this browser: bookmark buttons, menu entries, filter, empty state (PoolsView, SetsView).
  'lists.library.save': '保存到库',
  'lists.library.remove': '从库中移除',
  'lists.library.filter': '筛选库',
  'lists.library.filterLabel': '按名称筛选库',
  'lists.library.empty': '库 // 空',

  // Readouts under a name or in a page's head, their parts set apart by " // ": "12 posts // updated 3 d ago // private".
  // {n}: the number of posts (in bold in a page's head).
  'lists.readout.posts': { other: '{n} 个帖子' },
  // {time}: how long ago, as "3 d ago".
  'lists.readout.updated': '{time}更新',
  'lists.readout.thisBrowser': '此浏览器',
  // A set's visibility (adjectives).
  'lists.visibility.public': '公开',
  'lists.visibility.private': '私密',

  // Sort orders: options of a Sort menu (PoolsView, SetsView, CollectionView).
  'lists.sort.updated': '最近更新',
  'lists.sort.newest': '最新',
  'lists.sort.mostPosts': '帖子最多',
  'lists.sort.name': '名称',
  'lists.sort.saved': '最近保存',
  'lists.sort.newPages': '有新页面的优先',
  'lists.sort.changed': '最近修改',
  'lists.sort.added': '最近添加',
  'lists.sort.firstAdded': '最早添加',
  'lists.sort.newestPosts': '最新帖子',
  'lists.sort.score': '得分',

  // Lists loaded from the site, while they load (PoolsView, SetsView).
  'lists.state.loading': '加载中',
  'lists.state.loadingMore': '加载中…',

  // Buttons that make a new set or collection (SetsView, AddToSetDialog).
  'lists.new.set': '新建专辑…',
  'lists.new.collection': '新建合集…',

  // The account's own sets (SetsView, AddToSetDialog).
  'lists.mine.loading': '正在加载你的专辑',

  // Head of a pool, set or collection page (PoolView, SetView, CollectionView).
  // A verb: opens the first post.
  'lists.head.read': '阅读',
  'lists.head.saveLoaded': '保存已加载的帖子…',

  // Toasts after posts are put in or taken out of a collection or set, or one is deleted (AddToSetDialog, CollectionView, SetView, SetsView).
  'lists.toast.added': '已添加到“{name}”',
  'lists.toast.addedMany': { other: '已将 {count} 个帖子添加到“{name}”' },
  'lists.toast.removed': '已从“{name}”中移除',
  'lists.toast.removedMany': { other: '已从“{name}”中移除 {count} 个帖子' },
  'lists.toast.collectionDeleted': '已删除合集“{name}”',
  'lists.toast.setDeleted': '已删除专辑“{name}”',
  'lists.toast.setSaved': '已保存到专辑库',
  'lists.toast.setRemoved': '已从专辑库中移除',

  // The pools page (PoolsView): toasts, right-click menu, tabs, filters, layouts, the list.
  'lists.pools.saved': '已保存到图集库：{name}',
  'lists.pools.removed': '已从图集库中移除：{name}',
  'lists.pools.copyLink': '复制图集链接',
  'lists.pools.linkCopied': '链接已复制',
  'lists.pools.linkNotCopied': '无法复制链接',
  'lists.pools.tab.browse': '浏览',
  'lists.pools.tab.browseTitle': '站点上的图集',
  'lists.pools.tab.library': '图集库',
  // {n}: how many pools are saved.
  'lists.pools.tab.libraryCount': '图集库 {n}',
  'lists.pools.tab.libraryTitle': '保存在此浏览器中的图集',
  // The site's categories of pools.
  'lists.pools.cat.all': '全部',
  'lists.pools.cat.series': '系列',
  'lists.pools.cat.collections': '合集',
  'lists.pools.layout.list': '列表',
  'lists.pools.layout.listTitle': '列表：小封面',
  'lists.pools.layout.large': '大封面',
  'lists.pools.layout.largeTitle': '列表：大封面',
  'lists.pools.layout.grid': '网格',
  'lists.pools.layout.gridTitle': '网格：大封面',
  'lists.pools.title': '图集',
  'lists.pools.find': '按名称查找图集',
  'lists.pools.findLabel': '图集名称',
  'lists.pools.category': '类别',
  'lists.pools.sortLibrary': '图集库排序',
  'lists.pools.layout.label': '布局',
  'lists.pools.offline': '站点没有响应：显示的是已保存的副本。',
  'lists.pools.newPages': { other: '自上次打开以来新增 {count} 页' },
  'lists.pools.firstPages': '前几页',
  'lists.pools.ended': '已完结',
  // How far it was read: page {page} of {total}.
  'lists.pools.read': '已读 {page}/{total}',
  'lists.pools.emptyLibrary': '用书签按钮（在这里或图集页面上）保存图集，就能保留在此浏览器中。有新页面时会显示 +N。',
  'lists.pools.noSaved': '没有已保存的图集',
  'lists.pools.noSavedNamed': '没有名称包含“{name}”的已保存图集。',
  'lists.pools.noSavedInCategory': '此类别中没有已保存的图集。',
  'lists.pools.failed': '图集加载失败',
  'lists.pools.none': '没有图集',
  'lists.pools.noneNamed': '没有名称包含“{name}”的图集。',
  'lists.pools.noneAtAll': '没有图集。',
  'lists.pools.more': '更多图集',

  // A pool's page (PoolView).
  'lists.pool.notFound': '此图集不存在。',
  'lists.pool.saved': '已保存到图集库',
  'lists.pool.removed': '已从图集库中移除',
  // How to read a pool: its pages as a grid, or one under the other (the two modes' names).
  'lists.pool.reader.pages': '分页',
  'lists.pool.reader.pagesTitle': '以网格显示各页',
  'lists.pool.reader.scroll': '滚动',
  'lists.pool.reader.scrollTitle': '各页上下排列，滚动阅读',
  'lists.pool.unavailable': '图集 // 不可用',
  'lists.pool.all': '所有图集',
  'lists.pool.continueTitle': '从上次读到的地方继续：第 {page} 页，共 {total} 页',
  'lists.pool.continue': '继续',
  // Short for "page {page}".
  'lists.pool.pageShort': '第 {page} 页',
  'lists.pool.readFromStart': '从第一页开始阅读',
  'lists.pool.fromStart': '从头开始',
  'lists.pool.reader.label': '阅读方式',
  'lists.pool.unsave': '从图集库中移除',
  'lists.pool.save': '保存到图集库',
  'lists.pool.addLoaded': '将已加载的页面添加到合集…',
  'lists.pool.hidden': { other: '其中 {count} 页未显示：对游客隐藏或被此站点隐藏，或已被过滤（Flash）。' },
  'lists.pool.empty': '空图集',
  'lists.pool.loading': '正在加载图集',

  // The sets page (SetsView): collections, public sets, the library, the account's own sets.
  'lists.sets.tab.collections': '合集',
  'lists.sets.tab.collectionsTitle': '保存在此浏览器中的列表，无需账号',
  'lists.sets.tab.browse': '浏览',
  'lists.sets.tab.browseTitle': '站点上的公开专辑',
  'lists.sets.tab.library': '专辑库',
  'lists.sets.tab.libraryTitle': '保存在此浏览器中的专辑',
  'lists.sets.tab.mine': '我的',
  'lists.sets.tab.mineTitle': '此账号创建的专辑',
  'lists.sets.edit': '编辑…',
  // {query}: the search, as "set:my_set".
  'lists.sets.search': '搜索 {query}',
  'lists.sets.title': '专辑',
  'lists.sets.filterColls': '筛选合集',
  'lists.sets.filterCollsLabel': '按名称筛选合集',
  'lists.sets.sortColls': '合集排序',
  'lists.sets.find': '按名称查找专辑',
  'lists.sets.findLabel': '专辑名称',
  'lists.sets.collPosts': { other: '{count} 个帖子' },
  'lists.sets.noColl': '没有合集',
  'lists.sets.noCollNamed': '没有名称包含“{name}”的合集。',
  'lists.sets.noColls': '合集 // 暂无',
  'lists.sets.noCollsMessage': '合集是保存在此浏览器中的帖子列表，无需账号：可以在这里新建，也可以从任意帖子添加（右键或长按 › 添加到合集…），或用页面上的合集按钮把整页帖子放进一个合集。',
  'lists.sets.accountNeeded': '你的专辑 // 需要账号',
  'lists.sets.accountNeededMessage': '专辑需要用站点账号来创建和添加内容。请为此站点填写你的用户名和 API 密钥（设置 › 站点与账号）；没有账号也能浏览别人的专辑，并保存到专辑库中。',
  'lists.sets.toSites': '设置 › 站点与账号',
  'lists.sets.failed': '专辑加载失败',
  'lists.sets.none': '没有专辑',
  'lists.sets.noneNamed': '没有名称包含“{name}”的专辑。',
  'lists.sets.noneAtAll': '没有专辑。',
  'lists.sets.more': '更多专辑',
  'lists.sets.emptyLibrary': '用书签按钮（在这里或专辑页面上）保存专辑：它会保留在此浏览器中，有没有账号都可以。',
  'lists.sets.noSaved': '没有已保存的专辑',
  'lists.sets.noSavedNamed': '没有名称包含“{name}”的已保存专辑。',
  'lists.sets.mineFailed': '你的专辑加载失败',
  'lists.sets.noMine': '还没有专辑',
  'lists.sets.noMineMessage': '用“新建专辑…”创建一个，或从任意帖子添加：右键 › 添加到合集或专辑…（要添加整页帖子，用页面上的“添加到…”按钮）。',

  // A set's page (SetView).
  'lists.set.notFound': '此专辑不存在，或为私密专辑。',
  'lists.set.saved': '专辑已保存',
  'lists.set.removeOne': '从此专辑中移除',
  'lists.set.removeSelected': '从此专辑中移除所选帖子',
  'lists.set.unavailable': '专辑 // 不可用',
  'lists.set.all': '所有专辑',
  'lists.set.unsave': '从专辑库中移除',
  'lists.set.save': '保存到专辑库',
  'lists.set.edit': '编辑专辑…',
  'lists.set.delete': '删除专辑…',
  'lists.set.addLoaded': '将已加载的帖子添加到合集…',
  'lists.set.hidden': { other: '其中 {count} 个帖子未显示：对游客隐藏或被此站点隐藏，或已被过滤（默认筛选条件、Flash）。' },
  'lists.set.empty': '空专辑',
  'lists.set.deleteTitle': '删除专辑',
  'lists.set.deleteConfirm': { other: '要从你的账号中删除专辑“{name}”（{count} 个帖子）吗？帖子仍会保留在站点上，删除的只是专辑。此操作无法撤销。' },
  'lists.set.deleting': '正在删除…',
  'lists.set.loading': '正在加载专辑',

  // A collection's page (CollectionView).
  'lists.collection.removeOne': '从此合集中移除',
  'lists.collection.removeSelected': '从此合集中移除所选帖子',
  'lists.collection.all': '所有合集',
  // When a filter hides some: {n} the posts shown (in bold), {count} all the collection's posts.
  'lists.collection.postsOf': { other: '{n} / {count} 个帖子' },
  // An example of the filter's syntax: "tag" is any tag, "-" and "rating:s" stay as they are.
  'lists.collection.filter': '筛选：标签 -标签 rating:s',
  'lists.collection.filterLabel': '筛选合集',
  'lists.collection.edit': '编辑合集…',
  'lists.collection.delete': '删除合集',
  'lists.collection.addTo': '将这些帖子添加到其他合集或专辑…',
  'lists.collection.saveAll': '保存这些帖子…',
  'lists.collection.noMatch': '没有匹配项',
  'lists.collection.empty': '空合集',
  'lists.collection.noMatchMessage': '此合集中没有符合筛选条件的帖子。',
  'lists.collection.emptyMessage': '从帖子的菜单添加（右键或长按 › 添加到合集…），或用页面上的合集按钮添加整页帖子。',
  'lists.collection.notFound': '合集 // 未找到',
  'lists.collection.notFoundMessage': '此浏览器中没有这个合集（已删除，或属于另一个站点）。',

  // Putting posts in collections and sets, or taking them out (AddToSetDialog).
  'lists.addTo.collectionMade': { other: '已创建合集“{name}”，含 {count} 个帖子' },
  'lists.addTo.nameIt': '请填写名称',
  'lists.addTo.oneLetter': '至少包含一个英文字母',
  'lists.addTo.setMade': { other: '已创建专辑“{name}”，含 {count} 个帖子' },
  // The dialog's title: for one post ({id}: its number), or for several.
  'lists.addTo.titleOne': '添加到… // #{id}',
  'lists.addTo.titleMany': { other: '将 {count} 个帖子添加到…' },
  // {title}: the page or list the posts come from; {left}: how many of them the blacklist hides.
  'lists.addTo.from': { other: '来自“{title}”：{count} 个帖子。' },
  'lists.addTo.fromLeftOut': { other: '来自“{title}”：{count} 个帖子（已排除 {left} 个被黑名单隐藏的帖子）。' },
  'lists.addTo.collections': '合集',
  'lists.addTo.findColl': '查找合集',
  'lists.addTo.findCollLabel': '筛选合集',
  'lists.addTo.open': '打开“{name}”',
  'lists.addTo.noCollMatch': '没有与“{filter}”匹配的合集。',
  'lists.addTo.newCollName': '新合集的名称',
  'lists.addTo.makeAndAdd': '创建并添加',
  'lists.addTo.sets': '专辑',
  'lists.addTo.setsHint': '你在站点上的账号',
  'lists.addTo.findSet': '查找你的专辑',
  'lists.addTo.findSetLabel': '筛选你的专辑',
  'lists.addTo.noSetMatch': '你没有与“{filter}”匹配的专辑。',
  'lists.addTo.noSet': '还没有专辑：在下方新建第一个。',
  'lists.addTo.newSetName': '新专辑的名称',
  'lists.addTo.public': '公开',
  'lists.addTo.making': '正在创建…',

  // Shared by the set and collection dialogs (SetEditDialog, CollectionEditDialog).
  'lists.edit.tooLong': '名称太长（最多 100 个字符）',
  'lists.edit.description': '描述',
  'lists.edit.optional': '（可选）',
  // A button: makes the set or collection.
  'lists.edit.create': '创建',

  // Making or editing one of the account's sets (SetEditDialog).
  'lists.setEdit.noName': '请填写专辑名称',
  'lists.setEdit.tooShort': '名称太短（至少 3 个字符）',
  'lists.setEdit.badShort': '短名称：3 到 50 个英文字母、数字或 _，至少包含一个字母',
  'lists.setEdit.editTitle': '编辑专辑 // {name}',
  'lists.setEdit.newTitle': '新建专辑',
  'lists.setEdit.shortName': '短名称',
  // {query}: the search for this set, as "set:my_set".
  'lists.setEdit.shortNameHint': '（用 {query} 搜索）',
  'lists.setEdit.public': '公开',
  'lists.setEdit.publicHint': '（所有人可见；否则仅此账号可见）',
  'lists.setEdit.transfer': '替换重复帖子',
  'lists.setEdit.transferHint': '（帖子因重复被删除时，换成它重复的原帖）',
  'lists.setEdit.saving': '正在保存…',

  // Making or renaming a collection (CollectionEditDialog).
  'lists.collEdit.noName': '请填写合集名称',
  'lists.collEdit.editTitle': '编辑合集 // {name}',
  'lists.collEdit.newTitle': '新建合集',
  'lists.collEdit.hint': '合集保存在此浏览器中，无需账号。备份和迁移到另一台设备时会一并带上。',
} satisfies Translation<typeof english>
