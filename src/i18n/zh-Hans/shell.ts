/* Simplified Chinese: the messages of en/shell.ts. */
import type english from '../en/shell'
import type { Translation } from '../messages'

/* The app's frame: title bar, tab bar, menus, sheets, dialogs, notices, page titles, messages of general use. */
export default {
  // Page titles (the browser tab: "Pools · pawbs"); full: home and the first visit.
  'shell.page.full': 'pawbs · 快速、私密的 e621 和 e926 查看器与客户端',
  'shell.page.home': '首页',
  'shell.page.posts': '搜索',
  'shell.page.post': '帖子',
  'shell.page.favorites': '收藏',
  'shell.page.popular': '热门',
  'shell.page.pools': '图集',
  'shell.page.pool': '图集',
  'shell.page.following': '关注',
  'shell.page.sets': '专辑',
  'shell.page.set': '专辑',
  'shell.page.collection': '合集',
  'shell.page.similar': '相似图片',
  'shell.page.history': '历史记录',
  'shell.page.settings': '设置',
  'shell.page.setup': '初始设置',
  'shell.page.receive': '接收',

  // How long ago, short.
  'shell.time.justNow': '刚刚',
  'shell.time.minutesAgo': '{n} 分钟前',
  'shell.time.hoursAgo': '{n} 小时前',
  'shell.time.daysAgo': '{n} 天前',
  'shell.time.monthsAgo': '{n} 个月前',
  // {n}: years with one decimal, "1.5"; {count} picks the form.
  'shell.time.yearsAgo': { other: '{n} 年前' },

  // A post's rating.
  'shell.rating.s': '安全',
  'shell.rating.q': '擦边',
  'shell.rating.e': '露骨',

  // The invitation to install (InstallNotice).
  'shell.install.title': '安装 pawbs',
  'shell.install.iosSteps': '在 Safari 中轻点{share}，然后轻点{add}。之后 pawbs 就能像其他应用一样，从图标全屏打开。也可以伪装成计算器、备忘录或计时器来添加。',
  'shell.install.iosShare': '共享',
  'shell.install.iosAdd': '添加到主屏幕',
  'shell.install.pitch': 'pawbs 可以作为应用使用：有自己的窗口和图标，离线也能启动，还会自动更新。不用应用商店，也不用另外下载。也可以伪装安装：看起来是计算器、备忘录或计时器，输入你的暗码才会打开 pawbs。',
  'shell.install.install': '安装',
  'shell.install.inDisguise': '伪装安装…',
  'shell.install.never': '不再询问',

  // The app around the pages (App.vue): a shared link, updates of the app, the query assistant's sheet.
  'shell.app.sharedNotLink': '分享给 pawbs 的内容不是 e621 或 e926 上的帖子、搜索、图集或专辑链接',
  // {version}: the app's version number ("1.17.0").
  'shell.app.updated': 'pawbs 已更新到 {version}',
  'shell.app.updateAtLock': '新版 pawbs 已就绪：下次 pawbs 锁定时加载',
  'shell.app.updateAfterSave': '新版 pawbs 已就绪：保存完成后加载',
  'shell.app.assistant': '搜索助手',
  'shell.app.assistantHint': '用标签和筛选条件组合出搜索；搜索框会随时同步。',

  // The close button of a dialog (Dialog, the query assistant).
  'shell.dialog.closeEsc': '关闭 (Esc)',

  // A menu or sheet with no title, for screen readers (ContextMenu, Sheet).
  'shell.menu.label': '菜单',

  // The loading indicator, for screen readers (LoadingPole).
  'shell.loading.label': '加载中',

  // Pulling the page down to reload it (PullToRefresh).
  'shell.pull.pull': '下拉刷新',
  'shell.pull.release': '松开刷新',

  // The places of the app: the title bar's links, the phone's tab bar and its More sheet (TitleBar, TabBar, MoreSheet).
  'shell.nav.home': '首页',
  'shell.nav.popular': '热门',
  'shell.nav.favorites': '收藏',
  'shell.nav.following': '关注',
  'shell.nav.pools': '图集',
  'shell.nav.sets': '专辑',
  'shell.nav.history': '历史记录',
  'shell.nav.more': '更多',

  // The title bar (TitleBar).
  'shell.title.brand': 'pawbs // 首页',
  'shell.title.brandLabel': 'pawbs，首页',
  'shell.title.beta': '测试版',
  'shell.title.betaTitle': '测试版：改动先在这里试用，再发布到 pawbs.app',
  // The search field's placeholder where there is a keyboard: "/" is the key that goes to it.
  'shell.title.searchKeys': '搜索标签  ( / )',
  'shell.title.search': '搜索',
  'shell.title.offline': '离线',
  'shell.title.offlineTitle': '离线：此浏览器已保存的内容仍可打开；搜索和图片要等网络恢复',
  'shell.title.noSite': '无站点',
  'shell.title.noSiteAdd': '没有站点：添加一个',
  // {site}: the site's name; {user}: the account's user name.
  'shell.title.siteSignedIn': '站点：{site}，已登录账号 {user}',
  'shell.title.siteGuest': '站点：{site}，游客身份',
  'shell.title.settingsHeld': '设置 · 等待安全验证：应用可能不是最新版',
  'shell.title.settingsBlacklist': '设置 · 你账号的黑名单与 pawbs 的不一致',
  'shell.title.settingsInstall': '设置 · pawbs 可以作为应用安装',

  // The sites to switch between: the title bar's site menu, the phone's sheets (TitleBar, SiteRows, MoreSheet).
  'shell.sites.site': '站点',
  'shell.sites.signedIn': '已登录',
  'shell.sites.guest': '游客',
  // After the site's address, in place of a user name: used without an account.
  'shell.sites.guestName': '游客',
  'shell.sites.edit': '添加或编辑站点',
  'shell.sites.editMenu': '添加或编辑站点…',

  // Locking the app, with encryption on (TitleBar, MoreSheet, ShortcutsDialog).
  'shell.lock.now': '锁定 pawbs',
  'shell.lock.nowKey': '锁定 pawbs (H)',

  // The phone's More sheet (MoreSheet).
  'shell.more.poolsSub': '漫画和系列，按顺序阅读',
  'shell.more.setsSub': '你的合集，以及站点上的专辑',
  'shell.more.historySub': '看过的帖子和搜索记录',
  'shell.more.install': '安装应用',
  'shell.more.installSub': '把 pawbs 放到主屏幕：全屏，可离线使用',
  'shell.more.disguise': '伪装安装',
  'shell.more.disguiseSub': '伪装成计算器、备忘录或计时器，输入你的暗码打开 pawbs',
  'shell.more.held': '等待安全验证：应用可能不是最新版',
  'shell.more.blacklistConflict': '你账号的黑名单与 pawbs 的不一致',

  // The question before the first page of an adult site (AgeCheck).
  'shell.age.title': '成人内容',
  // {site}: the site's name ("e621") or address.
  'shell.age.shows': '{site} 上有露骨的成人作品。只有在你年满 18 岁、且所在地区允许观看时才可继续。',
  'shell.age.mayShow': '{site} 上可能有露骨的成人作品。只有在你年满 18 岁、且所在地区允许观看时才可继续。',
  // {sfw}: a link, shell.age.useSfw.
  'shell.age.note': '此设备只问这一次。只想看安全的帖子？{sfw}。',
  'shell.age.useSfw': '改用 e926',
  'shell.age.openingSfw': '正在打开 e926…',
  'shell.age.opening': '正在打开…',
  'shell.age.confirm': '我已年满 18 岁',

  // The keyboard shortcuts (ShortcutsDialog): group headings, then what each key does.
  'shell.shortcuts.title': '键盘快捷键',
  'shell.shortcuts.anywhere': '全局',
  'shell.shortcuts.search': '搜索',
  'shell.shortcuts.assistant': '搜索助手',
  'shell.shortcuts.thisList': '显示此列表',
  'shell.shortcuts.close': '关闭当前打开的内容',
  'shell.shortcuts.menu': '指针所指内容的快捷菜单（Shift：浏览器菜单）',
  'shell.shortcuts.grid': '网格',
  'shell.shortcuts.move': '在帖子之间移动',
  'shell.shortcuts.open': '打开帖子',
  'shell.shortcuts.select': '选择帖子（之后单击即可添加或移除）',
  'shell.shortcuts.selectRange': '选择到此为止的所有帖子',
  'shell.shortcuts.selectFocused': '多选时：选中焦点所在的帖子',
  'shell.shortcuts.selectAll': '多选时：选中显示的所有帖子',
  'shell.shortcuts.clearSelection': '取消选择',
  'shell.shortcuts.newTab': '在新标签页中打开',
  'shell.shortcuts.gallery': '画廊',
  'shell.shortcuts.step': '上一个 / 下一个帖子',
  'shell.shortcuts.firstLast': '第一个 / 最后一个已加载的帖子',
  // {seconds}: how far a video jumps, in seconds.
  'shell.shortcuts.seekBack': '视频：快退 {seconds} 秒（Shift：×6）',
  'shell.shortcuts.seekForward': '视频：快进 {seconds} 秒（Shift：×6）',
  'shell.shortcuts.frame': '视频暂停时：后退 / 前进一帧',
  'shell.shortcuts.play': '视频：播放 / 暂停（幻灯片：暂停）',
  'shell.shortcuts.slideshow': '开始 / 停止幻灯片',
  'shell.shortcuts.muteLoop': '视频：静音 / 循环',
  'shell.shortcuts.abLoop': '视频：A-B 循环（起点、终点、关闭）',
  'shell.shortcuts.favourite': '添加到收藏',
  'shell.shortcuts.vote': '登录账号后：点赞（Shift：点踩）；再按一次即取消',
  'shell.shortcuts.addLast': '添加到上次使用的合集',
  'shell.shortcuts.addTo': '添加到合集…',
  'shell.shortcuts.notInterested': '不感兴趣：隐藏并跳到下一个',
  'shell.shortcuts.download': '下载',
  'shell.shortcuts.original': '打开原图 / 复制链接',
  'shell.shortcuts.zoom': '缩放：适应屏幕 → 适应宽度 → 实际大小',
  'shell.shortcuts.zoomInOut': '放大 / 缩小（双击恢复适应屏幕）',
  'shell.shortcuts.actualSize': '当前图片显示为实际大小，再按一次恢复',
  'shell.shortcuts.wheel': '可设为无操作、切换帖子或缩放（设置 › 画廊）',
  'shell.shortcuts.details': '详情面板',
  'shell.shortcuts.notes': '显示 / 隐藏注释',
  'shell.shortcuts.fullScreen': '全屏',
  'shell.shortcuts.backToGrid': '返回网格',
  'shell.shortcuts.touch': '触屏：左右滑动切换帖子，下滑关闭，上滑查看详情；点按显示或隐藏控件；双指缩放或双击放大（在视频上双击左右两侧可快退 / 快进）。',

  // Keys and mouse actions as named beside a shortcut (ShortcutsDialog, menus); single letters and arrows are not messages.
  'shell.keyName.esc': 'Esc',
  'shell.keyName.rightClick': '右键',
  'shell.keyName.enter': 'Enter',
  'shell.keyName.ctrlClick': 'Ctrl + 点击',
  'shell.keyName.shiftClick': 'Shift + 点击',
  'shell.keyName.space': '空格键',
  'shell.keyName.ctrlA': 'Ctrl + A',
  'shell.keyName.middleClick': '中键点击',
  // The two keys Home and End.
  'shell.keyName.homeEnd': 'Home End',
  'shell.keyName.numpad0': '小键盘 0',
  'shell.keyName.numpadDot': '小键盘 .',
  'shell.keyName.shiftK': 'Shift + K',
  'shell.keyName.doubleClick': '双击',
  'shell.keyName.wheel': '滚轮',

  // Requests to the site that failed (api/client, api/endpoints), shown in toasts and notices. The
  // site's own reason may follow some of them, after " · ".
  'shell.api.blocked': '站点的防护机制拒绝了此请求。应用无法通过它的访客验证：请等几分钟再试',
  'shell.api.unauthorized': '站点拒绝了此账号：请检查用户名和 API 密钥（密钥也可能已过期，或已在站点上删除）',
  'shell.api.forbidden': '站点拒绝了此请求',
  'shell.api.notFound': '在站点上未找到',
  'shell.api.gone': '已超出站点允许的最后一页',
  'shell.api.limited': '站点正在限制请求频率：请等几秒再试',
  'shell.api.unreadable': '站点无法读取此请求',
  'shell.api.failed': '站点响应失败（错误 500）',
  // {status}: the answer's HTTP status code (503).
  'shell.api.down': '站点繁忙或已宕机（错误 {status}）',
  'shell.api.answered': '站点返回了 {status}',
  'shell.api.noAddress': '此站点没有地址：请在“设置 › 站点与账号”中修改',
  'shell.api.notAsked': '未发送请求：站点暂时没有响应',
  // A request cancelled.
  'shell.api.aborted': '已取消',
  'shell.api.offline': '离线：此设备没有网络连接。网络恢复后再试。',
  'shell.api.timedOut': '站点响应超时：请检查网络连接后重试',
  'shell.api.noAnswer': '站点没有响应：请检查地址和网络连接',
  'shell.api.cutOff': '站点的响应中途断开：请检查网络连接',
  'shell.api.notGallery': '此地址上没有图站响应',
  'shell.api.empty': '站点返回了空响应',
  'shell.api.noSite': '尚未设置站点',
  'shell.api.setNotCreated': '站点未能创建该专辑',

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
  'shell.list.words': '、',
  'shell.list.clauses': '，',

  // The connection as Settings describes it (services/netinfo); the parts are joined with " · ".
  'shell.net.dataSaver': '省流模式已开启',
  // How long a picture took to load, on average.
  'shell.net.msPerImage': '每张图片 ≈{ms} 毫秒',
  'shell.net.sPerImage': '每张图片 ≈{s} 秒',
  'shell.net.none': '此浏览器未提供网络连接信息',

  // Favourites sent to the account (stores/favorites). {reason}: the site's answer.
  'shell.favorites.unsent': {
    other: '{count} 项更改未同步到账号的收藏（{reason}）：下次启动时重新发送',
  },
  'shell.favorites.voteFailed': '已收藏，但点赞没有成功：{reason}',

  // Checking followed tags (stores/follows).
  'shell.follows.offline': '离线：网络恢复后再检查关注',

  // Saving in this browser: what failed, and why nothing is kept (stores/persist).
  'shell.storage.full': '浏览器存储空间已满：请清除历史记录，或导出后移除收藏（设置 › 数据）',
  'shell.storage.locked': 'pawbs 已锁定：无法保存任何内容。',
  'shell.storage.lockRecord': '此版本的 pawbs 无法打开你的加密数据：它的锁定记录已损坏，或来自更新的版本。在此期间不会保存任何内容；请尝试重新加载或更新 pawbs。',
  'shell.storage.notOpened': '暂时无法打开你保存的数据：pawbs 会继续尝试，打开后自动重新加载。在此之前不会保存任何内容。',
  'shell.storage.blocked': '不会保留任何内容：此浏览器不允许 pawbs 在这个地址存储数据。请在浏览器中允许此网站存储数据（“Cookie 和网站数据”），然后重新加载。',
  'shell.storage.needsIndexedDb': '加密需要 IndexedDB，但此浏览器在这里不提供。',
  'shell.storage.damagedFirst': '部分已存储的值无法打开：请先替换它们（见底部的提示）。',
  'shell.storage.lockedShort': 'pawbs 已锁定。',
  'shell.storage.notSaved': '无法保存到此浏览器的存储空间：你最近的更改可能会丢失。',
  // {what}: up to three kinds of data below, "favourites, history".
  'shell.storage.fullOf': '未保存，浏览器存储空间已满（{what}）：请清除历史记录，或导出后移除收藏（设置 › 数据）',
  'shell.storage.unavailable': '存储不可用：请重新加载 pawbs。',
  // A backup's data that could not be written into this browser (services/backupData).
  'shell.backup.notStored': '此浏览器无法存储这些数据。',

  // Kinds of stored data, in the message above (stores/persist).
  'shell.stored.favourites': '收藏',
  'shell.stored.history': '历史记录',
  'shell.stored.collections': '合集',
  'shell.stored.follows': '关注',
  'shell.stored.poolsSets': '已保存的图集和专辑',
  'shell.stored.blacklist': '黑名单',
  'shell.stored.settings': '设置',
  'shell.stored.other': '其他数据',

  // The notice that nothing is saved, or that saved values did not open (StorageTrouble).
  'shell.storageTrouble.title': '目前不会保存任何内容',
  'shell.storageTrouble.damagedTitle': '部分已保存的数据无法打开',
  'shell.storageTrouble.damaged': {
    other: '{count} 个已存储的值无法解密：它们在此设备上已损坏。在你用 pawbs 当前显示的内容替换它们之前，它们会保持原样，对它们的更改也不会保存。',
  },
  'shell.storageTrouble.replace': '替换',

  // The site in use is in trouble: a notice at the bottom (SiteTrouble). {name}: the site's name, "e621".
  'shell.siteTrouble.theSite': '该站点',
  'shell.siteTrouble.keyRefused': 'API 密钥被拒绝',
  // {user}: the account's user name.
  'shell.siteTrouble.keyRefusedText': '{name} 拒绝了 {user} 的 API 密钥。密钥可能已过期，或已在站点上删除：请在那里新建一个，再填入“设置 › 站点与账号”。',
  'shell.siteTrouble.newKey': '在 {site} 上新建密钥',
  'shell.siteTrouble.blocked': '{name} 正在验证访客',
  'shell.siteTrouble.down': '{name} 出现故障',
  'shell.siteTrouble.noAnswer': '{name} 没有响应',
  'shell.siteTrouble.blockedText': '它的防护机制暂时拒绝来自应用的请求。问题出在 {name} 那边，不是你的网络，而且应用无法通过它的验证：通常几分钟内就会恢复。',
  // {status}: the error code the site answers with, "503".
  'shell.siteTrouble.downStatus': '它返回了错误（{status}）：问题出在 {name} 那边，不是你的网络。',
  'shell.siteTrouble.downText': '它返回了错误：问题出在 {name} 那边，不是你的网络。',
  'shell.siteTrouble.noAnswerText': '你的网络正常（pawbs 有响应），但 {name} 没有：该站点可能已宕机，或在此网络上被屏蔽。',
  'shell.siteTrouble.clears': '{name} 恢复响应后，此提示会自动消失；pawbs 每分钟检查一次。',
  'shell.siteTrouble.asking': '正在检查…',
  'shell.siteTrouble.tryNow': '立即重试',
  'shell.siteTrouble.open': '打开 {name}',
} satisfies Translation<typeof english>
