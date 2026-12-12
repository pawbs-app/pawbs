/* Simplified Chinese: the messages of en/setup.ts. */
import type english from '../en/setup'
import type { Translation } from '../messages'

/* Setting up a device, receiving data from another one, backups. */
export default {
  // The first screen: the tagline under the name (SetupView).
  'setup.intro.lede': '快速、私密的 e621 和 e926 查看器',

  // The site to browse: e621, e926 or another address (SetupView).
  'setup.site.label': '站点',
  // Tags on the choices: safe for work (e926), adults only (e621).
  'setup.site.sfw': '全年龄',
  'setup.site.adult': '18+',
  'setup.site.customTitle': '使用相同 API 的其他站点',
  // A button: another site, typed in.
  'setup.site.custom': '自定义',
  'setup.site.back': '返回 e621 和 e926',
  // {path}: the address of the API's post list, "/posts.json".
  'setup.site.customHint': '任何使用相同 API（{path}）的站点。请求从此浏览器直接发往该站点。',
  'setup.site.hint': '请求从此浏览器直接发往站点。',

  // The account (SetupView).
  'setup.account.use': '使用账号',
  'setup.account.user': '用户名',
  'setup.account.key': 'API 密钥',
  // {create}: the link "Create one on e621"; {safe}: the link "Is it safe?".
  'setup.account.keyHint': '这里填的不是密码，而是 API 密钥。{create}，命名为“pawbs”，保留有效期，然后粘贴到这里。它只保存在此浏览器中，只会发送给 {site}。{safe}',
  'setup.account.createOn': '在 {site} 上创建一个',
  'setup.account.safe': '安全吗？',
  'setup.account.keyHintOther': '使用站点账号设置中的 API 密钥，而不是密码。它保存在此浏览器的存储中，只通过 Authorization 请求头发送给该站点。',

  // The steps while the site is reached and saved, and what went wrong (SetupView).
  'setup.step.reaching': '连接站点',
  // {ms}: how long the site took to answer, in milliseconds.
  'setup.step.reached': '连接站点 · {ms} ms',
  'setup.step.account': '检查账号',
  // {name}: the account's user name; {level}: its level on the site ("Member").
  'setup.step.accountDone': '检查账号 · {name}',
  'setup.step.accountLevel': '检查账号 · {name} · {level}',
  'setup.step.saving': '保存',
  'setup.step.noAddress': '输入站点地址，例如 https://site.example',
  'setup.step.noKey': '同时输入用户名和 API 密钥，或关闭“使用账号”以游客身份浏览',

  // The terms of use under the form (SetupView). {terms}: the link "e621’s terms of use".
  'setup.terms.accept': '使用 pawbs 即表示你接受 {terms}。',
  'setup.terms.siteTerms': '{site} 的使用条款',
  'setup.terms.other': '使用 pawbs 即表示你接受所浏览站点的使用条款。',

  // The form's buttons (SetupView).
  'setup.actions.fromOtherTitle': '用另一台设备的数据设置此设备',
  'setup.actions.fromOther': '从另一台设备迁移',
  'setup.actions.connecting': '连接中…',
  // A button: start browsing the site.
  'setup.actions.browse': '开始浏览',

  // What pawbs does, under the form, and the links to its pages (SetupView).
  'setup.facts.search': '标签搜索，支持自动补全和搜索助手',
  'setup.facts.lists': '收藏、图集、专辑，以及带新帖子计数的关注标签和搜索',
  'setup.facts.app': '可安装、可离线、无跟踪',
  'setup.facts.independent': 'pawbs 是独立项目，与 e621 和 e926 均无关联。',
  'setup.links.label': '关于 pawbs',
  'setup.links.features': '功能',
  // A page: how to install the app.
  'setup.links.install': '安装',
  'setup.links.faq': '常见问题',
  'setup.links.about': '关于',
  'setup.links.privacy': '隐私',

  // Receiving another device's data: the page, its waits and failures (ReceiveView).
  'setup.receive.badLink': '此链接不是 pawbs 迁移链接。',
  'setup.receive.noData': '这次迁移不含 pawbs 数据。',
  'setup.receive.failed': '迁移失败。',
  'setup.receive.notStored': '此浏览器无法存储这些数据',
  'setup.receive.received': '已收到数据：正在重新加载',
  'setup.receive.title': '从另一台设备接收',
  'setup.receive.receiving': '正在接收并解密…',
  'setup.receive.applied': '已接收：正在重新加载…',
  'setup.receive.connecting': '连接中…',
  'setup.receive.unavailable': '此处不可用',
  'setup.receive.unavailableText': '此处的 pawbs 没有提供迁移中继。改用备份文件迁移数据（设置 › 数据）。',

  // Scanning the QR code or typing the code (ReceiveView). {send}: the button's name, "Send to another device".
  'setup.scan.cameraFailed': '无法启动摄像头：改为输入传输码。',
  'setup.scan.howTo': '在存有你数据的那台设备上，打开“设置 › 数据 › {send}”，然后扫描它的二维码或输入它的传输码。',
  'setup.scan.send': '发送到另一台设备',
  'setup.scan.camera': '摄像头',
  'setup.scan.starting': '正在启动摄像头',
  'setup.scan.cameraHint': '用此设备的摄像头扫描二维码。',
  'setup.scan.cameraAgain': '重新启动摄像头',
  'setup.scan.useCamera': '使用摄像头',
  'setup.scan.notOurs': '这不是 pawbs 传输码',
  'setup.scan.codeLabel': '或输入 8 位传输码',
  // A button: receive the data with the code typed.
  'setup.scan.receive': '接收',
  'setup.scan.codeHint': '每个传输码只能用一次，有效期 5 分钟。数据全程加密传输。',

  // What was received, before it is used (ReceiveView).
  'setup.confirm.lede': '已接收，并已在此设备上解密。要在这里使用吗？',
  'setup.confirm.sites': '站点',
  'setup.confirm.favourites': '收藏',
  'setup.confirm.follows': '已关注的标签',
  'setup.confirm.pools': '已保存的图集',
  'setup.confirm.sets': '已保存的专辑',
  'setup.confirm.collections': '合集',
  // {hosts}: the sites' addresses, "e621.net, e926.net".
  'setup.confirm.hosts': '包含的站点：{hosts}',
  'setup.confirm.otherHosts': '不是 e621.net 或 e926.net：{hosts}。你的搜索，以及为它保存或输入的任何账号，都会发送到这个地址。',
  'setup.confirm.byLink': '通过链接打开',
  'setup.confirm.byLinkText': '仅当这是你自己从另一台设备发来的时才使用。别人的数据会把你的站点和设置换成他们的。',
  // {count}: the sites this browser has now.
  'setup.confirm.replaces': {
    other: '这会把此浏览器的 {count} 个站点、收藏、合集、关注、搜索和设置替换为另一台设备上的数据，然后重新加载：另一台设备没有的内容会从这里删除。',
  },
  'setup.confirm.setsUp': '你的站点、收藏、合集、关注、搜索和设置会在这里设置好，然后页面会重新加载。',
  'setup.confirm.usedUp': '这次迁移只能接收一次：放弃后需要重新发送。',
  'setup.confirm.discard': '放弃',
  'setup.confirm.replace': '替换此浏览器的数据',
  'setup.confirm.use': '使用这些数据',

  // A code sent from pawbs at another address (ReceiveView). {host}: that address, "pawbs.example".
  'setup.elsewhere.title': '来自其他地址',
  'setup.elsewhere.text': '此传输码来自 {host} 上的 pawbs。数据与存储它的地址绑定：到该地址打开才能接收。',
  'setup.elsewhere.scanAgain': '重新扫描',
  'setup.elsewhere.open': '打开 {host}',

  // Nothing received (ReceiveView).
  'setup.notReceived.title': '未接收到',
  'setup.notReceived.retry': '重试',

  // Why the camera cannot read the code (composables/qrScanner).
  'setup.camera.noAccess': '此浏览器在这里无法使用摄像头。',
  'setup.camera.refused': '摄像头权限被拒绝：在浏览器中允许访问，或改为输入传输码。',
  'setup.camera.none': '无法打开任何摄像头：改为输入传输码。',
  'setup.camera.noReader': '无法加载扫码组件：改为输入传输码。',

  // A transfer between devices that failed (services/transfer). {status}: an HTTP status, "503".
  'setup.transfer.goneCode': '此传输码下没有等待中的迁移：检查数字是否正确。每个传输码只能用一次，有效期 5 分钟。',
  'setup.transfer.gone': '这次迁移已不存在：它已被接收、已取消，或已过期（5 分钟）。重新发送一次。',
  'setup.transfer.tooMany': '尝试次数过多：等一分钟再试。',
  'setup.transfer.noAnswer': '中继没有响应（错误 {status}）。',
  'setup.transfer.tooLarge': '数据太大，无法迁移。',
  'setup.transfer.refused': '中继拒绝了迁移（错误 {status}）。',
  'setup.transfer.busy': '中继繁忙：再试一次。',
  'setup.transfer.undecryptable': '无法解密这次迁移：传输码或二维码与它不匹配。',
  'setup.transfer.digits': '传输码为 8 位数字。',
  'setup.transfer.wrongCode': '无法用此传输码解密这次迁移。',

  // The transfer service cannot be used just now: a notice (services/transfer, RelayNotice).
  'setup.relay.checkTitle': '等待安全验证',
  'setup.relay.checkText': '站点的防护要求此浏览器先通过安全验证，才会放行迁移。在打开的标签页中完成验证：通过后它会自动关闭，此提示也会自行消失。',
  'setup.relay.unreachable': '无法连接迁移服务',
  // {detail}: why, in a few words: one of the three below, or "HTTP 503".
  'setup.relay.unreachableText': '它没有响应（{detail}）。可能是没有网络、有扩展拦截了请求，或服务器正在重启。',
  'setup.relay.timeout': '8 秒内无响应',
  'setup.relay.offline': '离线',
  'setup.relay.failed': '请求未能送达',
  'setup.relay.passTitle': '打开一个标签页，通过验证后自动关闭',
  'setup.relay.pass': '完成验证',
  'setup.relay.asking': '正在检查…',
  'setup.relay.retry': '重试',

  // A backup that cannot be opened or stored (services/backupCrypto, services/backupData).
  'setup.backup.tooLarge': '数据太大。',
  'setup.backup.wrongPassword': '密码错误，或文件在保存后被修改过。',
  'setup.backup.newer': '此加密备份来自更新版本的 pawbs：先更新 pawbs。',
  'setup.backup.damaged': '此备份已损坏。',
  'setup.backup.noGzip': '此浏览器无法打开压缩的备份：换一个浏览器试试。',
  'setup.backup.tooLargeToOpen': '此备份太大，无法在浏览器中打开。',
} satisfies Translation<typeof english>
