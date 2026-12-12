/* Simplified Chinese: the messages of en/pages.ts. */
import type english from '../en/pages'
import type { Translation } from '../messages'

/* The pages: Home, search results, Favourites, Following, Popular, similar pictures, history. */
export default {
  // Counts in several places (page heads, the rows of what is followed). {n}: the number, maybe with a "+" (100+).
  'pages.count.new': { other: '新增 {n}' },

  // Home: the line under the name, the search field, the quick searches (HomeView).
  // Shown in place of an account's name.
  'pages.home.guest': '游客',
  'pages.home.favourites': { other: '{count} 个收藏' },
  // The examples after the colon are e621 tags.
  'pages.home.searchPlaceholder': '搜索标签：fox solo -comic',
  'pages.home.quickLatest': '最新',
  'pages.home.quickBest': '本周最佳',
  'pages.home.quickVideos': '视频',
  'pages.home.quickRandom': '随机',
  'pages.home.popular': '热门',
  'pages.home.installTitle': '将 pawbs 安装为应用',
  'pages.home.install': '安装应用',
  // Home: what is followed, what is new.
  'pages.home.following': '关注',
  'pages.home.all': { other: '全部 {count} 项' },
  'pages.home.followHint': '关注标签、画师或整个搜索（结果页上的“关注”按钮），或保存图集，就能在这里看到上次查看后的新内容。',
  // Home: the site's trends.
  'pages.home.trending': '今日热搜',
  'pages.home.searchedToday': { other: '今日搜索 {count} 次' },
  'pages.home.rising': '飙升',
  // {n}: the number of posts, formatted (1.2k).
  'pages.home.risingPosts': { other: '{n} 个帖子' },
  // Home: recent searches, recently viewed posts, keyboard keys.
  'pages.home.recentSearches': '最近搜索',
  'pages.home.forget': '移除',
  'pages.home.noSearches': '你的搜索会显示在这里。',
  'pages.home.recentlyViewed': '最近浏览',
  'pages.home.history': '历史记录',
  // {help}, {search}, {assistant}: the keys ?, / and Q.
  'pages.home.keys': '按 {help} 查看键盘快捷键 · 按 {search} 搜索 · 按 {assistant} 打开搜索助手。',

  // Search results: the page's head and toolbar, the grid's empty state (PostsView).
  // The heading without a query; also the list's name in the collection dialog ("From Latest posts: …").
  'pages.posts.latest': '最新帖子',
  // {n}: the number of posts loaded (in bold).
  'pages.posts.count': { other: '{n} 个帖子' },
  'pages.posts.loaded': { other: '已加载 {n} 个' },
  'pages.posts.blacklisted': { other: '黑名单隐藏 {count} 个' },
  'pages.posts.stopFollowing': '取消关注',
  'pages.posts.followBlocked': '搜索词太多，无法关注：检查新帖子还需额外占用一个',
  'pages.posts.followTag': '关注：在“关注”页统计此标签的新帖子',
  'pages.posts.followSearch': '关注：在“关注”页统计此搜索的新帖子',
  // The button's state: this search is followed.
  'pages.posts.following': '已关注',
  'pages.posts.follow': '关注',
  'pages.posts.collectTitle': '将已加载的帖子添加到合集…',
  // A verb: collect the loaded posts.
  'pages.posts.collect': '加入合集',
  'pages.posts.downloadTitle': '保存已加载的帖子…',
  'pages.posts.download': '下载',
  'pages.posts.dateFrom': '{date} 及以前：更改日期…',
  'pages.posts.jumpDate': '跳转到日期…',
  'pages.posts.date': '日期',
  'pages.posts.blacklistedHere': { other: '黑名单在此隐藏了 {count} 个帖子：逐条查看…' },
  'pages.posts.blacklistOff': '已停用或暂不生效的黑名单行…',
  'pages.posts.blacklistedLabel': '黑名单',
  // {added}: how many of the terms come from Settings; {max}: the site's limit.
  'pages.posts.tooMany': { other: '共 {count} 个搜索词，其中 {added} 个来自设置（默认筛选条件、Flash）：站点每次搜索最多接受 {max} 个' },
  // The line between a followed search's new posts and those seen before; {when}: how long ago, as "3 d ago".
  'pages.posts.seenBefore': '之前看过',
  'pages.posts.seenBeforeAt': '之前看过 // 上次查看：{when}',
  'pages.posts.empty': '没有帖子',
  'pages.posts.noMatch': '没有与“{query}”匹配的结果。检查拼写，或在搜索助手 (Q) 中放宽筛选条件。',
  'pages.posts.noneReturned': '站点没有返回任何帖子。',
  'pages.posts.assistant': '搜索助手',
  'pages.posts.notSearched': '未搜索',
  'pages.posts.notSearchedMessage': '此搜索的搜索词超出了站点单次搜索的上限。删掉一些再搜索。',

  // Following or unfollowing a tag or a search: the message that says so (search results, menus, Following). {name}: the tag or search.
  'pages.follow.following': '已关注 {name} → 新帖子会显示在“关注”页',
  'pages.follow.followingSearch': '已关注此搜索 → 新帖子会显示在“关注”页',
  'pages.follow.unfollowed': '已取消关注 {name}',
  'pages.follow.unfollowedSearch': '已取消关注此搜索',
  'pages.follow.searchUnfollowed': '已取消关注搜索',

  // A link to one post (PostView); its title also heads a recently viewed post's menu on Home.
  'pages.post.title': '帖子 #{id}',
  // {n}: the number of related posts (in bold).
  'pages.post.related': { other: '另有 {n} 个相关帖子' },
  'pages.post.unavailable': '帖子 #{id} // 不可用',
  'pages.post.missing': '此帖子不存在，或对游客隐藏。',

  // Favourites (FavoritesView).
  'pages.favorites.title': '收藏',
  // {n}: the number of posts shown (in bold); {count}: all favourites.
  'pages.favorites.count': { other: '{n} 个帖子' },
  'pages.favorites.countOf': { other: '{n} / {count} 个帖子' },
  // The words after the colon are the filter's syntax.
  'pages.favorites.filter': '筛选：标签 -标签 rating:s',
  'pages.favorites.filterLabel': '筛选收藏',
  'pages.favorites.sortAdded': '最近收藏',
  'pages.favorites.sortAddedFirst': '最早收藏',
  'pages.favorites.sortNewest': '最新帖子',
  'pages.favorites.sortScore': '得分',
  // {name}: the account's name.
  'pages.favorites.importTitle': '将 {name} 在站点上的收藏复制到此列表',
  'pages.favorites.importing': '正在导入 {n} 个…',
  'pages.favorites.import': '从账号导入',
  'pages.favorites.imported': { other: '已从 {name} 的收藏添加 {count} 个帖子（读取 {read} 个）' },
  'pages.favorites.searchAccount': '在站点上搜索该账号的收藏',
  'pages.favorites.collectTitle': '将这些收藏添加到合集…',
  // The list's name in the collection dialog ("From favourites: 12 posts").
  'pages.favorites.listName': '收藏',
  'pages.favorites.saveTitle': '保存这些帖子…',
  'pages.favorites.export': '导出为 JSON',
  'pages.favorites.noMatch': '没有匹配项',
  'pages.favorites.noMatchMessage': '没有符合此筛选条件的收藏。',
  'pages.favorites.empty': '还没有收藏',
  'pages.favorites.emptyMessage': '用查看器中的书签按钮（或按 S）收藏帖子。收藏只保存在此浏览器中。',

  // Following (FollowingView); Checking and Check now also head Home's list of follows.
  'pages.following.title': '关注',
  // {n}: the number of follows (in bold).
  'pages.following.followed': { other: '已关注 {n} 项' },
  'pages.following.checking': '正在检查 {percent}%',
  'pages.following.checkNow': '立即检查',
  'pages.following.markAll': '全部标为已读',
  'pages.following.followTag': '关注标签',
  'pages.following.tagPlaceholder': '输入标签，按 Enter',
  'pages.following.hint': '搜索、画师和图集可在各自的页面上关注（“关注”按钮，或图集的书签）。检查只在此浏览器中进行：打开 pawbs 或回到屏幕时（若距上次检查已超过半小时），以及按下“立即检查”时。离开某个关注项的结果页后，其中显示过的内容即算作已读。',
  // {max}: how many searches the stream merges.
  'pages.following.left': {
    other: '有 {count} 个关注项不在信息流中：信息流最多合并 {max} 个搜索（每个最多 40 个搜索词）。',
  },
  'pages.following.import': '导入…',
  'pages.following.export': '导出…',
  'pages.following.empty': '还没有关注任何内容',
  'pages.following.emptyMessage': '关注标签、画师或搜索，就能在一个信息流里看到它们的最新帖子，并统计上次查看后的新内容。',

  // History (HistoryView); Remove from history is also on the menu of Home's recent searches.
  'pages.history.title': '历史记录',
  // {n}: the number (in bold).
  'pages.history.viewed': { other: '已浏览 {n} 个' },
  'pages.history.searches': { other: '{n} 次搜索' },
  'pages.history.privateTitle': '开启期间不会记录任何历史',
  'pages.history.private': '无痕会话已开启',
  'pages.history.clearViewed': '清除浏览记录',
  'pages.history.clearSearches': '清除搜索记录',
  'pages.history.searchesLabel': '搜索',
  'pages.history.empty': '还没有浏览过帖子',
  'pages.history.emptyMessage': '你在画廊中打开的帖子会按从新到旧列在这里，仅保存在此设备上。',
  'pages.history.remove': '从历史记录中移除',
  'pages.history.removeSelected': '从历史记录中移除所选帖子',
  'pages.history.cleared': '浏览记录已清除',

  // Popular (PopularView).
  'pages.popular.title': '热门',
  'pages.popular.period': '时间范围',
  'pages.popular.day': '日',
  'pages.popular.week': '周',
  'pages.popular.month': '月',
  'pages.popular.earlier': '更早',
  // {date}: the week's first day, as 2026-11-30.
  'pages.popular.weekOf': '{date} 当周',
  'pages.popular.later': '更晚',
  'pages.popular.date': '日期',
  'pages.popular.empty': '暂无热门',
  'pages.popular.emptyMessage': '此时间范围内没有热门帖子。',

  // Similar pictures (SimilarView). {n} in the counts: the number (in bold).
  'pages.similar.title': '与 #{id} 相似',
  'pages.similar.found': { other: '找到 {n} 个' },
  'pages.similar.close': { other: '{n} 个高度相似' },
  'pages.similar.closeFrom': '(≥ {n}%)',
  // {pct}: the best likeness, as "97 %" (in bold).
  'pages.similar.best': '最高 {pct}',
  'pages.similar.percent': '{n}%',
  'pages.similar.openSource': '打开用来比较的帖子',
  'pages.similar.note': '最接近的排在前面。{n}% 及以上通常是同一张图片（不同尺寸、修正版或重新上传）；低于此值的只是看起来相似。',
  'pages.similar.unavailable': '相似图片 // 不可用',
  'pages.similar.notFound': '在站点上未找到',
  'pages.similar.comparing': '正在比较图片',
  'pages.similar.none': '没有相似图片',
  'pages.similar.noneMessage': '站点没有找到与这张图片相近的其他帖子。',

  // The reminder to back up, on Home (BackupReminder).
  'pages.backup.title': '仅保存在此浏览器中',
  'pages.backup.text': '你的收藏、关注和设置只保存在此浏览器中，而浏览器可能会清除它们：空间不足时、设为关闭浏览器即删除网站数据时，或在 Safari 中网站未安装为应用时。有了备份文件就不怕丢失。',
  'pages.backup.backUp': '立即备份',
  'pages.backup.askKeep': '请求保留数据',
  'pages.backup.saved': '备份已保存',
  'pages.backup.kept': '浏览器会保留 pawbs 的数据',
  'pages.backup.notKept': '浏览器没有承诺保留数据：备份才能保证安全',

  // Following › Import… and Export…: the list of follows as text (FollowListDialog).
  'pages.followList.exportTitle': '导出关注',
  'pages.followList.importTitle': '导入关注',
  'pages.followList.exportHint': '这里关注的所有标签和搜索，每行一个：可以留存，或导入到另一台设备或其他应用。',
  'pages.followList.exportLabel': '已关注的标签和搜索，每行一个',
  'pages.followList.importHint': '每行一个标签或搜索，可来自其他应用、文件或另一台设备。以 # 开头的行会跳过。已关注的内容保持不变：导入只会添加。',
  'pages.followList.importLabel': '要关注的标签和搜索，每行一个',
  // {n}: the number (in bold).
  'pages.followList.toFollow': { other: '待关注 {n} 个' },
  'pages.followList.already': { other: '已关注 {count} 个' },
  'pages.followList.copy': '复制',
  'pages.followList.save': '保存为文件',
  'pages.followList.fromFile': '从文件导入…',
  'pages.followList.follow': { '=0': '关注', other: '关注 {count} 个' },
  'pages.followList.copied': { other: '已复制 {count} 个关注项' },
  'pages.followList.copyFailed': '无法复制列表',
  'pages.followList.tooLarge': '文件太大，无法作为关注列表',
  'pages.followList.followed': { other: '又关注了 {count} 个' },
  'pages.followList.nothingNew': '没有需要新关注的内容',

  // Following, with an account signed in: its followed tags kept in sync (FollowSyncPanel).
  // {site}: the site's name, as "e621".
  'pages.syncPanel.title': '你的 {site} 账号',
  'pages.syncPanel.unsupported': '此站点不在账号中保存关注的标签。',
  'pages.syncPanel.inSync': { other: '关注的标签已与账号同步（{count} 个标签）。' },
  // {when}: how long ago the last sync was, as "2 min ago", or "syncing…".
  'pages.syncPanel.inSyncAt': { other: '关注的标签已与账号同步（{count} 个标签，{when}）。' },
  'pages.syncPanel.syncingNow': '同步中…',
  'pages.syncPanel.inSyncNote': '同步只会添加；你在这里取消关注的标签也会从账号中移除。搜索和图集只保留在这里。',
  // {reason}: the site's reason for the first one, in its words.
  'pages.syncPanel.refused': {
    other: '{count} 个标签只保留在这里：账号不接受（{reason}）。',
  },
  'pages.syncPanel.syncing': '同步中…',
  'pages.syncPanel.syncNow': '立即同步',
  'pages.syncPanel.stop': '停止同步',
  'pages.syncPanel.offer': '账号也可以关注标签（站点上最多 500 个）。让它们与 pawbs 的保持一致，双向同步：在任一端关注的标签，另一端也会关注。同步从不自行删除任何内容；你在这里取消关注的标签也会从账号中移除。搜索和图集只保留在这里。',
  'pages.syncPanel.start': '与账号同步',
  'pages.syncPanel.importing': '导入中…',
  'pages.syncPanel.import': '一次性导入账号的标签',
  'pages.syncPanel.exporting': '导出中…',
  'pages.syncPanel.export': '一次性导出 pawbs 的标签',
  // What a sync, an import or an export did: the parts that apply, separated by commas.
  'pages.syncPanel.pulled': { other: '从账号关注了 {count} 个标签' },
  'pages.syncPanel.pushed': { other: '向账号添加了 {count} 个标签' },
  'pages.syncPanel.dropped': { other: '{count} 个标签已不在账号上（仍保留在这里：见上文）' },
  'pages.syncPanel.removed': { other: '从账号移除了 {count} 个标签' },
  'pages.syncPanel.keptHere': { other: '{count} 个标签只保留在这里' },
  'pages.syncPanel.exported': { other: '向账号添加了 {count} 个标签' },
  'pages.syncPanel.notTaken': { other: '账号不接受 {count} 个标签' },
  'pages.syncPanel.failed': '无法与账号同步',
  'pages.syncPanel.synced': '关注的标签已与账号同步',
  'pages.syncPanel.inStep': '已与账号保持同步',
  'pages.syncPanel.nothingNew': '账号上没有新内容',
  'pages.syncPanel.allThere': '账号上已经全都有了',

  // Following: synced tags no longer on the account (FollowsDroppedNotice). {site}: the site's name, as "e621".
  'pages.dropped.title': '已不在账号上',
  'pages.dropped.text': {
    other: '与你的 {site} 账号同步的 {count} 个关注标签已不在账号上（是在站点上移除的吗？）。同步不会自行删除任何内容：这些标签在这里仍保持关注。',
  },
  'pages.dropped.adding': '添加中…',
  'pages.dropped.addBack': '重新添加到账号',
  'pages.dropped.unfollowAsk': '在这里也取消关注…',
  'pages.dropped.hide': '隐藏',
  'pages.dropped.which': '哪些？',
  'pages.dropped.confirm': { other: '在这里取消关注 {count} 个标签？' },
  'pages.dropped.unfollow': '取消关注',
  'pages.dropped.addedBack': { other: '已将 {count} 个关注标签重新添加到账号' },
  'pages.dropped.unfollowed': { other: '已取消关注 {count} 个标签' },

  // The rows of what is followed, on Following and Home (InboxRows, composables/inbox): kind, marks, counts.
  'pages.inbox.kindTag': '标签',
  'pages.inbox.kindArtist': '画师',
  'pages.inbox.kindSearch': '搜索',
  'pages.inbox.kindPool': '图集',
  // {when}: how long ago, as "2 h ago".
  'pages.inbox.checked': '{when}检查',
  'pages.inbox.notOnAccountTitle': '已不在你的账号上（见上文）',
  'pages.inbox.notOnAccount': '不在账号上',
  // {reason}: the site's reason, in its words.
  'pages.inbox.hereOnlyTitle': '仅在这里关注：账号不接受（{reason}）',
  'pages.inbox.hereOnly': '仅此处',
  'pages.inbox.syncedTitle': '你的账号上也已关注',
  'pages.inbox.newPages': { other: '新增 {n} 页' },
  // {name}: the pool's name.
  'pages.inbox.poolRemoved': '已从图集库中移除 {name}',

  // Right-click menus on searches, tags, follows and saved pools, and on Home's recently viewed posts.
  // A verb: run this search.
  'pages.menu.search': '搜索',
  'pages.menu.searchNewTab': '在新标签页中搜索',
  'pages.menu.followSearch': '关注此搜索',
  'pages.menu.unfollow': '取消关注',
  'pages.menu.copyQuery': '复制查询',
  'pages.menu.searchTag': '搜索 {tag}',
  'pages.menu.addToSearch': '添加到搜索',
  'pages.menu.excludeFromSearch': '从搜索中排除',
  'pages.menu.follow': '关注',
  'pages.menu.copyTag': '复制标签',
  // A verb: add this tag to the blacklist.
  'pages.menu.blacklist': '加入黑名单',
  'pages.menu.blacklisted': '已将 {tag} 加入黑名单',
  'pages.menu.open': '打开',
  // {n}: the number of new posts, maybe with a "+" (100+).
  'pages.menu.openNew': { other: '打开：{n} 个新帖子' },
  'pages.menu.openNewTab': '在新标签页中打开',
  'pages.menu.onlyNew': { other: '只看 {n} 个新帖子' },
  'pages.menu.markSeen': '标为已读',
  'pages.menu.openNewPages': { other: '打开：新增 {count} 页' },
  'pages.menu.removeFromLibrary': '从图集库中移除',
  'pages.menu.queryCopied': '查询已复制',
  'pages.menu.tagCopied': '标签已复制',
  'pages.menu.copyFailed': '无法复制',

  // The blacklist kept in step with the account's (services/blacklistSync): its messages and errors.
  'pages.blacklistSync.guestDefault': '已启用站点的默认黑名单，与站点自身的页面一致：如需更改，请到“设置 › 黑名单”',
  'pages.blacklistSync.changed': '站点或账号在此期间已更改：未发送任何内容。',
  'pages.blacklistSync.noAccount': '此站点上没有登录账号。',
  'pages.blacklistSync.noUser': '站点没有返回账号信息。',
  'pages.blacklistSync.unreadable': '站点没有提供该账号的黑名单：无法读取。',
  // {changes}: one or both of the next two, separated by a comma. {site}: the site's name, as "e621".
  'pages.blacklistSync.inStep': '黑名单已同步：{changes}',
  'pages.blacklistSync.addedHere': { other: '从你的 {site} 账号添加了 {count} 条到这里' },
  'pages.blacklistSync.addedThere': { other: '向账号添加了 {count} 条' },
  'pages.blacklistSync.copied': { other: '已从你的 {site} 账号复制黑名单（{count} 条规则）' },
  'pages.blacklistSync.keptOwn': '已保留 pawbs 的黑名单',
  'pages.blacklistSync.useAccount': '现在使用账号的黑名单',
  'pages.blacklistSync.merged': '黑名单已合并',

  // Follows synced with the account (services/followSync): its messages and errors. {site}: the site's name, as "e621".
  'pages.followSync.signIn': '登录账号（设置 › 站点与账号）后才能同步关注。',
  'pages.followSync.changed': '同步期间站点或账号已更改：同步已停止，不再发送任何内容。',
  'pages.followSync.on': '关注的标签现已与你的 {site} 账号同步。如需停止：“关注 › 停止同步”',
  // {changes}: one or both of the next two, separated by a comma.
  'pages.followSync.onMoved': '关注的标签现已与你的 {site} 账号同步（{changes}）。如需停止：“关注 › 停止同步”',
  'pages.followSync.pulled': { other: '从账号关注了 {count} 个' },
  'pages.followSync.pushed': { other: '向账号添加了 {count} 个' },
} satisfies Translation<typeof english>
