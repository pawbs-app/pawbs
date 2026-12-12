/* Simplified Chinese: the messages of en/privacy.ts. */
import type english from '../en/privacy'
import type { Translation } from '../messages'

/* Settings › Privacy and sending to another device (loaded with the Settings page). */
export default {
  // Settings › Privacy › Encryption (PrivacySettings). {date}: a day ("3 Dec 2026").
  'privacy.encryption.heading': '加密',
  'privacy.encryption.intro': '加密 pawbs 保存在此设备上的所有数据：收藏、历史记录、关注、搜索、设置和登录信息。开启后，pawbs 打开时先显示锁屏，用通行密钥或密码解锁，闲置一段时间后会自动锁定。',
  'privacy.encryption.notCovered': '不在加密范围内：浏览器自身的图片缓存和访问过的网址记录（可以用无痕窗口，或让浏览器在关闭时清除它们）。',
  'privacy.encryption.turnOn': '开启加密…',
  'privacy.encryption.unavailable': '此处无法使用：加密需要安全页面（HTTPS）和浏览器数据库（IndexedDB）。',
  'privacy.encryption.onSince': '{date}起已开启。pawbs 保存在此设备上的数据已加密，可用以下任一方式打开：',
  // After a passkey's name.
  'privacy.encryption.passkeyAdded': '通行密钥，{date}添加',
  'privacy.encryption.onlyWay': '唯一的解锁方式（恢复码除外）',
  // After “Password”.
  'privacy.encryption.passwordSet': '{date}设置',
  'privacy.encryption.change': '更改…',
  // After “Recovery code”.
  'privacy.encryption.codeMade': '{date}生成',
  'privacy.encryption.newCode': '重新生成…',
  'privacy.encryption.lockNow': '立即锁定',
  'privacy.encryption.addPasskey': '添加通行密钥…',
  'privacy.encryption.setPassword': '设置密码…',
  'privacy.encryption.turnOff': '关闭加密…',

  // Settings › Privacy › Auto-lock.
  'privacy.autoLock.heading': '自动锁定',
  'privacy.autoLock.idle': '闲置一段时间后锁定',
  'privacy.autoLock.idleHint': '（正在播放视频或幻灯片也算在使用）',
  'privacy.autoLock.hidden': 'pawbs 在后台时锁定',
  'privacy.autoLock.hiddenHint': '（切到其他应用或标签页，或锁屏时）',
  // The choices: how long without use, or how long in the background.
  'privacy.autoLock.minutes': { other: '{count} 分钟' },
  'privacy.autoLock.hours': { other: '{count} 小时' },
  'privacy.autoLock.never': '从不',
  'privacy.autoLock.atOnce': '立即',
  'privacy.autoLock.after': { other: '{count} 分钟后' },

  // Settings › Privacy › Private session: the section and its switch.
  'privacy.session.title': '无痕会话',
  'privacy.session.hint': '（关闭之前，历史记录、看过的帖子和最近搜索都不会新增内容）',

  // Settings › Privacy › Browser history.
  'privacy.history.heading': '浏览器历史记录',
  'privacy.history.traceless': '不在浏览器历史记录中留下痕迹',
  // {address}: this site's address; {title}: "pawbs" or a disguise's name; {more}: one of the three
  // sentences below.
  'privacy.history.tracelessHint': '（无论打开什么，网址始终是 {address}，标签页标题始终是“{title}”：历史记录和地址栏建议中都不会出现搜索、标签或帖子；仍可正常后退。{more}）',
  'privacy.history.inDisguise': '伪装应用始终如此',
  'privacy.history.inApp': '已安装的应用中默认开启；切换时 pawbs 会重新加载',
  'privacy.history.inBrowser': '只对此设备上的此浏览器生效；已安装的应用默认开启。切换时 pawbs 会重新加载',
  'privacy.history.keyboard': '你的输入法仍可能记住在 pawbs 中输入的词（Android 允许应用禁止这种学习，网页却不行）；使用手机输入法的无痕模式，或从建议中选择标签，就能避免。',

  // Settings › Privacy › In the background.
  'privacy.background.heading': '在后台时',
  'privacy.background.cover': '在多任务界面中隐藏 pawbs',
  'privacy.background.coverHint': '（pawbs 在后台时会遮住内容；但预览截图何时拍摄由系统决定，因此只能尽力而为）',

  // The dialog that turns encryption on or off and changes the ways to unlock (PrivacySettings).
  'privacy.flow.titleSetup': '开启加密',
  'privacy.flow.titleAddPasskey': '添加通行密钥',
  'privacy.flow.titleRecovery': '新的恢复码',
  'privacy.flow.titleRemove': '移除',
  'privacy.flow.titleOff': '关闭加密',
  // {name}: the passkey's name.
  'privacy.flow.removePasskey': '移除 // {name}',
  'privacy.flow.removePassword': '移除 // 密码',
  'privacy.flow.verifyRemove': '要移除它，请先用一种解锁 pawbs 的方式确认。',
  'privacy.flow.verify': '请先用一种解锁 pawbs 的方式确认。',
  'privacy.flow.usePasskey': '使用通行密钥',
  'privacy.flow.checking': '正在验证…',
  'privacy.flow.confirm': '确认',
  'privacy.flow.how': '用什么方式解锁 pawbs？同时还会生成一个恢复码，以防这种方式丢失。',
  'privacy.flow.passkey': '通行密钥',
  'privacy.flow.passkeyHint': '使用此设备、手机或安全密钥上的指纹、面容或 PIN。浏览器和通行密钥都需要支持加密（PRF）：pawbs 会检查。',
  'privacy.flow.passwordHint': '所有浏览器都能用。解锁大约需要一秒。',
  'privacy.flow.choosePassword': '设置一个密码：忘记后无法找回，只能用恢复码。',
  'privacy.flow.newPassword': '新密码',
  'privacy.flow.passwordAgain': '再次输入密码',
  'privacy.flow.tooShort': '至少 8 个字符。',
  'privacy.flow.differ': '两次输入的密码不一致。',
  'privacy.flow.passkeyHow': '浏览器接下来会询问通行密钥保存在哪里（此设备、手机、密码管理器或安全密钥），然后要求验证指纹、面容或 PIN。有些浏览器会询问两次。',
  'privacy.flow.passkeyExists': '此验证器中已有 pawbs 的通行密钥。',
  // A new passkey's name until the user changes it, from the kind of device (iPhone, iPad and Mac
  // are used as they are).
  'privacy.device.androidPhone': 'Android 手机',
  'privacy.device.androidTablet': 'Android 平板',
  'privacy.device.windows': 'Windows 电脑',
  'privacy.device.linux': 'Linux 电脑',
  'privacy.device.other': '此设备',
  // The new recovery code: when encryption is turned on, and when a new one replaces the old.
  'privacy.flow.codeSetup': '这是你的恢复码。密码或通行密钥丢失时，可以用它解锁 pawbs：请保存在安全、私密的地方（密码管理器或纸上）。它只显示这一次。',
  'privacy.flow.codeNew': '这是你的恢复码。其他解锁方式全部丢失时，可以用它解锁 pawbs：请保存在安全、私密的地方（密码管理器或纸上）。它只显示这一次。',
  'privacy.flow.copied': '已复制',
  'privacy.flow.copy': '复制',
  'privacy.flow.saveFile': '保存为文件',
  'privacy.flow.kept': '我已妥善保存',
  'privacy.flow.alsoCover': '同时在多任务界面中隐藏 pawbs',
  'privacy.flow.offConfirm': 'pawbs 保存在此设备上的所有数据将恢复为明文存储，pawbs 也不再锁定。',
  'privacy.flow.offPasskeys': '通行密钥仍保留在各自的验证器中：如有需要，请到那里删除。',
  'privacy.flow.working': '处理中…',
  'privacy.flow.next': '下一步',
  'privacy.flow.createPasskey': '创建通行密钥',
  'privacy.flow.encrypting': '正在加密…',
  'privacy.flow.turnOn': '开启加密',
  'privacy.flow.useNewCode': '使用新恢复码',
  'privacy.flow.decrypting': '正在解密…',
  'privacy.flow.turnOff': '关闭加密',

  // Messages once a change to encryption is saved. {name}: the passkey's name.
  'privacy.done.passwordChanged': '密码已更改',
  'privacy.done.passwordSet': '密码已设置',
  'privacy.done.passkeyAdded': '已添加通行密钥“{name}”',
  'privacy.done.on': '加密已开启：pawbs 现在打开时会先显示锁屏',
  'privacy.done.newCode': '新恢复码已保存：旧恢复码不再有效',
  'privacy.done.passkeyRemoved': '已移除通行密钥“{name}”',
  'privacy.done.passwordRemoved': '密码已移除',
  'privacy.done.off': '加密已关闭',

  // The recovery code saved as a text file, a message a line. {host}: this site's address; {date}: today.
  'privacy.codeFile.title': 'pawbs 恢复码',
  'privacy.codeFile.unlocks': '此恢复码生成于 {date}，用于解锁 {host} 上 pawbs 的加密数据。',
  'privacy.codeFile.keep': '请保存在安全、私密的地方。新生成的恢复码会取代它。',

  // Settings › Privacy › Disguise (DisguiseSettings).
  'privacy.disguise.heading': '伪装',
  // {name}: the disguise's name ("Calculator").
  'privacy.disguise.current': '这是伪装成“{name}”的 pawbs：打开时显示伪装界面，只有输入你的暗码才会进入这里。在后台停留半分钟后，它会变回伪装界面。',
  'privacy.disguise.intro': '把 pawbs 安装成计算器、备忘录或计时器：主屏幕上显示它自己的名称和图标，打开后是一个能正常使用的应用。在其中输入你的暗码即可打开 pawbs，数据与这里相同。它不会在浏览器历史记录中留下任何内容，图标上也不显示数字角标；在后台停留半分钟后会变回伪装界面。多任务界面仍可能显示它最后的画面（这张截图由系统拍摄），手机的应用信息和浏览器的网站设置中也会显示 pawbs.app。',
  'privacy.disguise.setUp': '设置伪装…',
  'privacy.disguise.codeSet': '已设置暗码：新暗码会替换它。',
  'privacy.disguise.title': '伪装安装',
  // The choice of a calculator, notes or a timer.
  'privacy.disguise.kinds': '伪装类型',
  'privacy.disguise.colour': '颜色',
  'privacy.disguise.code': '暗码',
  'privacy.disguise.word': '暗语',
  // The code or word typed a second time.
  'privacy.disguise.again': '再次输入',
  // {how}: what to do in the disguise (lock.kind.calculatorHow…).
  'privacy.disguise.toOpen': '打开 pawbs 的方法：{how}。',
  'privacy.disguise.timerDigits': '4 位数字，前两位是分钟，后两位是秒。',
  'privacy.disguise.digits': '4 到 8 位数字。',
  'privacy.disguise.oneWord': '一个词。',
  'privacy.disguise.otherwise': '输入其他内容时，它就像普通的同类应用一样。',
  'privacy.disguise.next': '接下来会打开它的页面，并提示安装。请记住暗码：没有暗码，就只能从 pawbs.app 本身打开 pawbs。',
  // {name}: the disguise's name.
  'privacy.disguise.open': '打开“{name}”',
  // What is wrong with the code typed.
  'privacy.disguise.timerCode': '计时器的暗码是 4 位数字：前两位是分钟，后两位是秒（1234 表示 12:34）。',
  'privacy.disguise.seconds': '后两位是秒数：00 到 59。',
  'privacy.disguise.codeLength': '暗码为 4 到 8 位数字。',
  'privacy.disguise.wordLength': '一个词，至少 3 个字符。',
  'privacy.disguise.mismatch': '两次输入不一致。',
  'privacy.disguise.notKept': '此浏览器无法保存暗码。',

  // Sending this browser's data to another device (SendDialog).
  'privacy.send.title': '发送到另一台设备',
  'privacy.send.sending': '正在加密并发送…',
  'privacy.send.qr': '用另一台设备扫描此二维码',
  // {receive}, {fromDevice}: the two messages below, in bold.
  'privacy.send.how': '在另一台设备上，用 pawbs 扫描：“设置 › 数据 › {receive}”；如果是新设备，则选择“{fromDevice}”。也可以用相机应用扫描，但它会打开默认浏览器，而 pawbs 不一定装在那个浏览器里。',
  'privacy.send.receive': '从另一台设备接收',
  'privacy.send.fromDevice': '从另一台设备迁移',
  'privacy.send.typeCode': '或输入此传输码',
  'privacy.send.askCodeTitle': '生成一个 8 位传输码，在另一台设备上输入',
  'privacy.send.askCode': '无法扫描？改用传输码',
  // {time}: minutes and seconds left ("4:59"), in bold.
  'privacy.send.expires': '{time} 后过期 // 仅可使用一次',
  'privacy.send.waiting': '正在等待另一台设备…',
  'privacy.send.taken': '另一台设备已收到数据。',
  'privacy.send.expired': '已过期',
  'privacy.send.expiredHint': '5 分钟内无人接收，中继已删除这次迁移的数据。',
  'privacy.send.failed': '发送失败',
  'privacy.send.codeLess': '已在此设备上加密。手动输入的传输码不如二维码安全：能扫码时尽量扫码。',
  'privacy.send.encrypted': '已在此设备上加密；中继无法读取。',
  'privacy.send.retry': '重试',
} satisfies Translation<typeof english>
