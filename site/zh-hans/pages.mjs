/* The static pages of pawbs.app (features, install, FAQ…), turned into dist/<slug>.html after each build
   by scripts/site-pages.mjs, in the app's look. Plain HTML, no script: every crawler reads them whole.
   The slugs are also in site/slugs.json (nginx and the service worker leave these addresses to the
   server). Body HTML uses the classes of the page stylesheet in scripts/site-pages.mjs: `cards`/`card`,
   `steps`, `list`, `note`, `kbd`. Facts here must match the app: check the README when it changes.
   `updated` is the day a page's text last changed (its dateModified, and its lastmod in the sitemap):
   change it with the text, not with every build. `top: false` keeps a page out of the title bar's
   links (the footer lists every page). */

import { featuresPage } from './features-page.mjs'

/** FAQ: shown on /faq and given to search engines as FAQPage data. Answers are HTML. */
export const faq = [
  {
    group: '基本问题',
    items: [
      ['pawbs 是什么？', 'pawbs 是一款在浏览器中运行的免费 e621 和 e926 查看器。用它搜索、浏览、关注和收藏帖子更快、更清爽，手机和电脑上都好用，还能像应用一样安装。'],
      ['e621 是什么？', 'e621 是一个大型 furry（兽人）艺术作品档案站，也就是所谓的“booru”图站：图片、动画和漫画都由社区打上标签。它是成人网站，仅限年满 18 岁的人访问。e926 是它的全年龄版本。'],
      ['pawbs 是 e621 的替代前端吗？', '是的。pawbs 为同样的帖子、标签、图集和账号提供另一套界面。它不托管也不复制任何内容：你用账号做的事，比如收藏、投票和专辑，都直接在 e621 上进行。'],
      ['pawbs 和 e621 有关联吗？', '没有。pawbs 是独立的非官方客户端。它通过 e621 和 e926 的公开 API 与它们通信，遵守它们的速率限制，并在每个请求中表明自己的身份。'],
      ['pawbs 免费吗？有广告吗？', 'pawbs 免费，没有广告，没有付费版，也没有任何跟踪。'],
      ['pawbs 开源吗？', '是的。pawbs 是采用 GNU AGPL-3.0 许可的自由软件。源代码托管在 <a href="https://github.com/pawbs-app/pawbs">GitHub</a> 上，镜像自 <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a>，每个版本都在 GitLab 上构建和测试。任何人都可以阅读代码、检查它如何处理数据，或自己运行一份。'],
      ['e926 是什么？', 'e926 是 e621 的全年龄版本：同一个站点、同样的账号，只显示分级为“安全”的帖子。pawbs 两者都支持，详见<a href="/e926">用 pawbs 浏览 e926</a>。'],
    ],
  },
  {
    group: '账号与隐私',
    items: [
      ['需要 e621 账号吗？', '不需要，你可以以游客身份浏览。登录后可以查看你在 e621 上的收藏和专辑、投票，并导入你的黑名单。'],
      ['怎么登录？为什么要用 API 密钥？', 'pawbs 需要你的 e621 用户名和一个 API 密钥。在 e621 上你账号下的 <a href="https://e621.net/api_keys">API 密钥</a>页面创建一个：命名为“pawbs”，保留有效期，然后粘贴到 pawbs 中。密钥只能通过 API 使用（无法用来登录网站），而且你随时可以删除它，所以 pawbs 从不需要你的密码。'],
      ['API 密钥保存在哪里？', '保存在你设备上这个浏览器的存储中；如果你开启了加密（设置 › 隐私），还会用你的密码或通行密钥加密。它只会随需要它的请求，放在请求头中发送给 e621 或 e926，从不发送给 pawbs。'],
      ['在 pawbs 中登录安全吗？', 'pawbs 从不索要你的密码，API 密钥只保存在你的设备上，而且只运行它自己的代码，任何人都能查看这些代码。给 pawbs 单独创建一个带有效期的密钥：e621 会显示它最后一次使用的时间，删除它，pawbs 就会立即失去访问权限。<a href="/security">安全页面</a>逐一解释了这些要点以及如何自行验证。'],
      ['pawbs 能看到我浏览了什么吗？', '不能。搜索和图片直接在你的浏览器与 e621 或 e926 之间传输。pawbs 服务器只负责提供应用本身；在你使用迁移功能时，它会在你的设备之间中继端到端加密的数据。详见<a href="/privacy">隐私页面</a>。'],
      ['能给 pawbs 上锁或加密吗？', '可以。在“设置 › 隐私”中开启加密：pawbs 保存在你设备上的所有数据（收藏、历史记录、关注、搜索、设置和登录信息）都会被加密，需要用通行密钥（浏览器支持时，可用指纹、面容或 PIN）或密码打开。一段时间不用后会再次锁定；通行密钥或密码丢失时，可以用恢复码解锁。'],
      ['pawbs 会在浏览器历史记录里留下痕迹吗？', '你不想留，就不会留。开启“不在浏览器历史记录中留下痕迹”（设置 › 隐私；已安装的应用中默认开启）：无论打开什么，网址和标签页标题都保持不变，因此历史记录和地址栏建议中不会出现任何搜索、标签或帖子。开启无痕会话后，pawbs 自己的历史记录、看过的帖子和最近搜索也会一直保持为空，直到你关闭它。'],
    ],
  },
  {
    group: '使用 pawbs',
    items: [
      ['我的 e621 黑名单能用吗？', '能。登录时，你账号的黑名单会被导入（前提是你还没在 pawbs 中写过黑名单）。你可以在“设置 › 黑名单”中用同样的搜索语法编辑它，并选择将命中的帖子隐藏或遮挡。'],
      ['能看到我在 e621 上的收藏吗？', '能，需要登录账号。pawbs 也会在你的设备上保存自己的收藏，无需账号即可使用，还可以与你的 e621 收藏同步，或导入它们。'],
      ['能看 e621 的漫画和图集吗？', '能。e621 上的漫画就是图集。pawbs 按顺序显示图集，可以用网格、画廊或长条滚动的方式阅读，并记住你每个图集读到了哪里。详见<a href="/pools">图集阅读器</a>。'],
      ['能像刷社交媒体那样一个一个地刷帖子吗？', '能。在任意帖子列表页选择“信息流”布局：每个帖子占满一屏，滚动时自动对齐，视频滚到即播（在你打开声音之前保持静音）。双击即可收藏或点赞，按钮位于你所选惯用手的一侧。电脑上也能用。'],
      ['有幻灯片模式吗？', '有。在画廊中按 P：图片停留几秒，视频播放到结束，屏幕保持常亮。'],
      ['能播放视频吗？', '能，支持 WebM 和 MP4，会选用分辨率最接近你屏幕尺寸的版本，支持拖动进度、逐帧播放和 A-B 循环。Flash 帖子默认不显示（设置 › 浏览）。'],
      ['pawbs 能离线使用吗？', '应用本身无需联网即可启动。帖子和图片则需要联网，因为它们来自 e621 或 e926。'],
      ['能同时使用多个站点或账号吗？', '能。添加 e621、e926 或其他兼容站点，每个站点都可以使用各自的账号，并从标题栏切换。'],
      ['支持其他 booru 图站吗？', 'pawbs 支持提供与 e621 相同 API 的站点（/posts.json 系列接口）。在初始设置界面输入站点地址，pawbs 会自动检查。'],
    ],
  },
  {
    group: '设备',
    items: [
      ['有没有 iPhone 或 Android 版的 e621 应用？', 'pawbs 就是。它是一款渐进式 Web 应用（PWA）：打开 pawbs.app 并添加到主屏幕，它就能像已安装的应用一样运行，不需要应用商店。参见<a href="/install">如何安装 pawbs</a>。'],
      ['能在手机上隐藏 pawbs 吗？', '能：把它伪装安装成一个能正常使用的计算器、备忘录或计时器，名称和颜色由你选择。只有输入你的暗码才会打开 pawbs（在计算器上输入后按 =，写在备忘录的第一行，或作为计时器的起始时间），图标上不显示数字角标，在后台停留半分钟后会变回伪装界面。在 pawbs 中，打开菜单里的“伪装安装”，或进入“设置 › 隐私 › 伪装”。参见<a href="/install">如何安装 pawbs</a>。'],
      ['怎么把数据迁移到另一台设备？', '在“设置 › 数据”中选择“发送到另一台设备”：它会显示二维码 5 分钟；如果另一台设备无法扫码，还可以显示 8 位数字码。在另一台设备上，从“设置 › 数据 › 从另一台设备接收”扫描，或在初始设置界面选择“从另一台设备迁移”。你也可以保存加密的备份文件，再用它恢复。'],
      ['怎么报告问题或提出建议？', '请发邮件至 <a href="mailto:contact@pawbs.app">contact@pawbs.app</a>。'],
    ],
  },
]

const kbd = (k) => `<kbd>${k}</kbd>`

export const pages = [
  // The features page: site/features-page.mjs (media, and every feature from site/features.mjs).
  featuresPage,
  {
    slug: 'pools',
    nav: '图集',
    title: 'e621 图集阅读器：按顺序看漫画和图集 · pawbs',
    description: '用 pawbs 按顺序阅读 e621 漫画和图集：网格、全屏画廊或长条滚动，三种方式任选，并记住每个图集读到了哪一页。',
    published: '2026-11-23',
    updated: '2026-12-13',
    top: false,
    crumb: '图集阅读器',
    h1: '为漫画和系列作品打造的 e621 图集阅读器',
    lede: '在 e621 上，漫画和系列作品都收在图集里。pawbs 按图集的顺序显示各页，提供三种阅读方式，并记住你读到了哪里。',
    body: `
<h2>查找图集</h2>
<ul class="list">
  <li>“图集”页面可以按名称搜索站点上的图集，并显示封面。可以只显示系列或只显示合集。</li>
  <li>在搜索框中输入 <code>pool:</code> 和名称的开头：pawbs 会推荐匹配的图集。</li>
  <li>属于某个图集的帖子会在详情中列出该图集。</li>
</ul>

<h2>三种阅读方式</h2>
<div class="cards">
  <div class="card"><h3>网格</h3><p>每一页都显示为缩略图，按图集顺序排列。适合查找某一章或某个场景。</p></div>
  <div class="card"><h3>画廊</h3><p>点按<b>阅读</b>，一次看一页，按整页高度显示。${kbd('←')} 和 ${kbd('→')} 翻页，${kbd('Z')} 缩放。在触屏上滑动即可翻页。</p></div>
  <div class="card"><h3>长条滚动</h3><p>把阅读方式切换为<b>滚动</b>，各页就会上下相连，一路往下滚，不用翻页。</p></div>
</div>

<h2>从上次停下的地方继续</h2>
<p>pawbs 会记下你在每个图集中看到的最后一页。再次打开该图集时，<b>继续</b>按钮会带你回到那一页；图集列表也会显示你的阅读进度，比如“已读 12/40”。这些都保存在你的浏览器中，不需要账号。</p>
<p>用书签按钮把图集保存到图集库，下次点一下就能打开。已保存的图集有新页面时，图集库会显示自你上次打开以来新增了多少页，还可以把这些图集排在前面。图集的页面也可以加入你自己的合集。</p>

<h2>e926 上也一样</h2>
<p>在 e621 的全年龄版 <a href="/e926">e926</a> 上，图集的用法完全相同。在 <a href="/">pawbs.app</a> 的初始设置界面选择 e926 即可。</p>

<p class="note">pawbs 免费，阅读图集无需账号。<a href="/features">全部功能</a></p>`,
  },
  {
    slug: 'search',
    nav: '搜索',
    title: 'e621 搜索：标签自动补全与搜索助手 · pawbs',
    description: '用 pawbs 搜索 e621：标签自动补全，显示别名和帖子数；搜索助手替你写好搜索语法；还能关注搜索，等等。',
    published: '2026-11-23',
    updated: '2026-12-13',
    top: false,
    crumb: '搜索',
    h1: '不用查手册的 e621 搜索',
    lede: 'e621 的搜索语法很强大，但要学会它，得先读完长长一页规则。pawbs 在你输入时提示用词，再给你一张表单，替你写好其余部分。',
    body: `
<h2>自动补全</h2>
<p>搜索框会补全光标所在的词：标签（附带别名、帖子数和分类）、筛选条件及其取值，以及 <code>pool:</code> 后面的图集名称。开头的 <code>-</code> 或 <code>~</code> 会保留。搜索框为空时，会列出你已保存的搜索和最近搜索。</p>
<ul class="list">
  <li><code>fox -comic</code>：狐狸，但不要漫画。</li>
  <li><code>~cat ~dog</code>：猫或狗。</li>
  <li><code>rating:s</code>：只看分级为“安全”的帖子。</li>
  <li><code>date:week order:score</code>：本周最佳。</li>
</ul>

<h2>搜索助手</h2>
<p>按 ${kbd('Q')} 打开一张基于同一套语法的表单：必须包含的标签、包含任一即可的标签、要排除的标签，还有分级、媒体类型、排序、上传日期、得分、收藏数、尺寸、形状、视频时长、文件大小等。表单和搜索框编辑的是同一个查询，你可以随时在两者之间切换。助手还会在你编写时检查查询，找出互相矛盾的条件、重复指定的排序、单独的 <code>~</code>、格式错误的范围或拼错的筛选条件。</p>

<h2>细化结果</h2>
<p>在结果上方，pawbs 会列出已加载帖子中反复出现的标签。点击一个标签即可要求包含它，Shift+点击则排除它。</p>

<h2>关注的搜索与历史记录</h2>
<p>结果页上的“关注”按钮会关注整个搜索：之后，“首页”和“关注”页会显示自你上次查看以来它新增了多少帖子，搜索结果中也会把这些帖子标记为新帖子。最近搜索会出现在搜索框中，“历史记录”则会记下你搜过的内容。</p>

<h2>跳转到日期</h2>
<p>查看任意搜索在一周、一个月、六个月或几年前的样子，也可以选择某一天。日期会以 <code>date:&lt;=</code> 搜索词的形式加入查询，你能看到它，也能移除它。</p>

<h2>热搜与飙升标签</h2>
<p>“首页”会显示今天搜索最多的标签和正在飙升的标签，并排除你黑名单中列出的标签。可以在“设置 › 浏览”中关闭。</p>

<p class="note">同样的搜索在 <a href="/e926">e926</a> 上也能用。<a href="/features">全部功能</a></p>`,
  },
  {
    slug: 'install',
    nav: '安装',
    title: '安装 pawbs：适用于 iPhone、Android 和电脑的 e621 应用',
    description: '三步把免费的 e621 和 e926 应用 pawbs（PWA）安装到 iPhone、iPad、Android、Windows、macOS、Linux 或 ChromeOS 上。无需应用商店，无需侧载。',
    updated: '2026-12-13',
    crumb: '安装',
    h1: '在任意设备上安装 e621 应用 pawbs',
    lede: 'pawbs 是一款渐进式 Web 应用（PWA）：在浏览器里点几下就能添加，无需应用商店，也无需侧载。安装后，它会在独立窗口中打开，可离线启动，并自动更新。',
    body: `
<h2>iPhone 和 iPad</h2>
<ol class="steps">
  <li>打开 <a href="/">pawbs.app</a>，请使用 <b>Safari</b>。</li>
  <li>轻点<b>共享</b>按钮。</li>
  <li>选择<b>添加到主屏幕</b>，然后轻点<b>添加</b>。</li>
</ol>
<p class="note">之后 pawbs 就能像其他应用一样，从图标全屏打开。</p>

<h2>Android</h2>
<ol class="steps">
  <li>打开 <a href="/">pawbs.app</a>，请使用 <b>Chrome</b>。</li>
  <li>打开 <b>⋮</b> 菜单，选择<b>安装应用</b>（或<b>添加到主屏幕</b>）。</li>
  <li>确认。pawbs 就会和你的其他应用出现在一起。</li>
</ol>
<p class="note">Firefox、三星浏览器和大多数其他浏览器的菜单中都有同样的选项。如果浏览器支持，pawbs 的“首页”上也会显示“安装应用”按钮。</p>

<h2>Windows、macOS、Linux 和 ChromeOS</h2>
<ol class="steps">
  <li>打开 <a href="/">pawbs.app</a>，请使用 <b>Chrome</b> 或 <b>Edge</b>。</li>
  <li>点击地址栏右端的<b>安装</b>图标。</li>
  <li>确认。pawbs 会拥有自己的窗口、图标，以及任务栏或程序坞中的入口。</li>
</ol>
<p class="note">在 Mac 上的 Safari 中，使用<b>文件 › 添加到程序坞</b>。电脑上的 Firefox 无法安装网页应用；pawbs 在普通标签页中照样能用。</p>

<h2>首次启动</h2>
<ol class="steps">
  <li>选择 <b>e621</b> 或 <b>e926</b>，或选择<b>自定义</b>，输入其他兼容站点的地址。</li>
  <li>如有需要，开启<b>使用账号</b>，输入你的 e621 用户名和 API 密钥，以查看你的收藏和专辑。</li>
  <li>点按<b>开始浏览</b>。使用 e621 时，需要确认你已年满 18 岁（每台设备只问一次）。就这么简单。</li>
</ol>
<p class="note">已经在另一台设备上使用 pawbs？在初始设置界面选择<b>从另一台设备迁移</b>，然后在另一台设备的“设置 › 数据”中用二维码把所有数据发送过来。</p>

<h2>伪装安装</h2>
<p>pawbs 还可以安装成一个看起来很普通的计算器、备忘录或计时器，名称和颜色由你选择。打开后是一个能正常使用的应用，只有输入你的暗码才会进入 pawbs：在计算器上输入后按 <b>=</b>，写在备忘录的第一行，或作为计时器的起始时间。它不会在浏览器历史记录中留下任何内容，图标上也不显示数字角标。在 pawbs 中打开<b>设置 › 隐私 › 伪装</b>（或菜单中的<b>伪装安装</b>），选择一种伪装；随后会打开它的页面，提示你安装。</p>`,
  },
  {
    slug: 'faq',
    nav: '常见问题',
    title: 'pawbs 常见问题：e621 账号、API 密钥、黑名单、视频',
    description: '关于免费 e621 和 e926 查看器 pawbs 的解答：账号与 API 密钥、隐私、加密、隐藏应用、信息流、黑名单、视频、iPhone 和 Android。',
    updated: '2026-12-13',
    crumb: '常见问题',
    h1: '关于 pawbs 的常见问题',
    lede: '账号、隐私、信息流、视频、设备：大家关心的 pawbs 问题，都在这里解答。',
    faq: true,
  },
  {
    slug: 'e926',
    nav: 'e926',
    title: 'e926 查看器：快速浏览全年龄版 e621 · pawbs',
    description: 'pawbs 是免费的 e926 查看器和应用。e926 是 e621 的全年龄版本，同样有快速搜索、关注标签、图集和收藏。无需账号。',
    updated: '2026-12-13',
    crumb: 'e926',
    h1: '用 pawbs 浏览 e926：快速的 e926 查看器',
    lede: 'e926 是 e621 的全年龄版：同一个站点、同样的标签和账号，只显示分级为“安全”的帖子。pawbs 对它的支持与 e621 完全一样。',
    body: `
<h2>e926 是什么</h2>
<p>e926.net 与 e621.net 是同一个档案库，只是始终开着一个筛选条件：只显示分级为“安全”的帖子。标签、图集、专辑和账号都是共用的，因此同一个搜索、关注的标签或收藏在两边的含义相同。</p>

<h2>适用于手机和电脑的 e926 应用</h2>
<p>pawbs 是一款免费的 e926 查看器，可以像应用一样安装到 iPhone、iPad、Android 和电脑上，无需应用商店。<a href="/install">如何安装 pawbs</a></p>

<h2>在 e926 上使用 pawbs</h2>
<ol class="steps">
  <li>打开 <a href="/">pawbs.app</a>。</li>
  <li>在初始设置界面选择 <b>e926</b>。</li>
  <li>点按<b>开始浏览</b>。如果想登录，你的 e621 账号在 e926 上同样可用。</li>
</ol>

<h2>所有功能都一样</h2>
<ul class="list">
  <li>标签搜索，支持自动补全和搜索助手。</li>
  <li>关注的标签和搜索（附新帖子计数）、按顺序阅读的图集、专辑和热门帖子。</li>
  <li>收藏、合集和黑名单。</li>
  <li>画廊、幻灯片和视频控制。<a href="/features">全部功能</a></li>
</ul>

<h2>e621 和 e926 并用</h2>
<p>同时添加两个站点，并从标题栏切换：它们共用你的收藏、关注、合集和历史记录（在 e926 上，未分级为“安全”的内容不会显示），e926 那边始终保持全年龄。你也可以留在 e621，在搜索中加上 <code>rating:s</code>，只看分级为“安全”的帖子。</p>

<p class="note">e926 显示的是社区评定为“安全”的帖子。分级由人来评定，因此 pawbs 无法保证不会有漏网之鱼。</p>`,
  },
  {
    slug: 'about',
    nav: '关于',
    title: '关于 pawbs：独立、开源的 e621 客户端',
    description: 'pawbs 是独立、免费、开源的 e621 和 e926 客户端，一个追求快速和私密的替代前端。它为何而生，又如何运作。',
    updated: '2026-12-13',
    crumb: '关于',
    h1: '关于 pawbs',
    lede: 'pawbs 是独立、开源的 e621 和 e926 查看器，力求在每台设备上都快速、清爽、私密。',
    body: `
<h2>pawbs 的初衷</h2>
<p>无论是在手机上刷 e621，还是在电脑前一连看上几个小时，都应该又快又舒服。pawbs 会在你看到之前就把内容加载好，处处记住你的位置，还用自动补全和搜索助手，让每个人都能用上 e621 强大的搜索语法。它在手机、平板和电脑上都一样好用。<a href="/features">pawbs 的全部功能</a></p>
<p>pawbs 是 e621 的替代前端：为同样的帖子、标签、图集和账号提供另一套界面。它自己不托管任何内容。</p>

<h2>工作原理</h2>
<ul class="list">
  <li>pawbs 是一款网页应用。你的浏览器从 pawbs.app 获取一次后，它就在你的设备上运行，离线也可以。</li>
  <li>搜索和图片通过 e621 或 e926 的公开 API，直接在你的浏览器与它们之间传输。pawbs 遵守它们的速率限制，并在每个请求中注明自己的名称和联系地址。</li>
  <li>你保存的内容（收藏、关注、合集、设置）都留在你的浏览器中。pawbs 没有自己的账号。</li>
  <li>pawbs 服务器只负责提供应用；在你需要时，它会在你自己的设备之间中继端到端加密的迁移数据。<a href="/privacy">隐私详情</a></li>
  <li>你的 API 密钥保存在你的设备上，只会发送给 e621 或 e926。<a href="/security">pawbs 安全吗？</a></li>
</ul>

<h2>开源</h2>
<p>pawbs 是采用 <a href="https://github.com/pawbs-app/pawbs/blob/main/LICENSE">GNU AGPL-3.0</a> 许可的自由软件。源代码托管在 <a href="https://github.com/pawbs-app/pawbs">GitHub</a> 上，镜像自 <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a>，每个版本都在 GitLab 上构建和测试。你可以了解它的工作方式，检查它如何处理你的数据，或用 Docker 运行你自己的一份。</p>

<h2>独立项目</h2>
<p>pawbs 与 e621 和 e926 没有任何隶属、认可或关联关系。提及它们的名称，只是为了说明 pawbs 支持哪些站点。</p>

<h2>联系</h2>
<p>问题、错误报告、想法：<a href="mailto:contact@pawbs.app">contact@pawbs.app</a>。安全问题也欢迎发送到同一地址（<a href="/.well-known/security.txt">security.txt</a>）。</p>

<p class="note">西文字体：Azeret Mono，采用 SIL Open Font License 授权。</p>`,
  },
  {
    slug: 'privacy',
    nav: '隐私',
    title: '隐私：pawbs 是无跟踪的私密 e621 客户端',
    description: '私密的 e621 和 e926 客户端 pawbs 如何处理你的数据：无跟踪、无广告、无账号。哪些留在你的浏览器中，服务器又能看到什么。',
    updated: '2026-12-13',
    crumb: '隐私',
    h1: '隐私',
    lede: 'pawbs 没有广告、没有统计分析、没有跟踪，也没有账号。下面准确说明你的数据去了哪里。',
    body: `
<h2>简而言之</h2>
<ul class="list">
  <li>你在 pawbs 中保存的内容都留在你设备上的浏览器里。</li>
  <li>搜索和图片直接与 e621 或 e926 往来，不经过 pawbs。</li>
  <li>pawbs 不设置自己的 Cookie，也不使用任何形式的统计分析或跟踪。</li>
  <li>pawbs 是开源的：任何人都可以在<a href="https://github.com/pawbs-app/pawbs">它的代码</a>中核实这些说法。<a href="/security">安全页面</a>介绍了方法。</li>
</ul>

<h2>在你的设备上</h2>
<p>你的站点、收藏、合集、关注、搜索、历史记录、黑名单和设置都保存在浏览器的存储中。如果你登录了，API 密钥也一样。在浏览器中清除此网站的数据，或使用“设置 › 数据 › 全部清除”，就会把这些全部删除。pawbs 既看不到，也无法恢复这些数据。</p>

<h2>e621 和 e926</h2>
<p>浏览时，你的浏览器直接与 e621 或 e926 通信，就像访问它们自己的网站一样：它们能看到你的 IP 地址和你请求的内容，登录时还能看到你的 API 密钥。这部分受它们自己的隐私政策约束。</p>

<h2>pawbs 服务器</h2>
<p>服务器负责提供应用的文件。和所有 Web 服务器一样，它能看到 IP 地址和被请求的文件；它不记录任何搜索、帖子或收藏，因为这些内容从不会到达服务器。pawbs.app 通过 Cloudflare 提供服务，Cloudflare 会处理这些请求，以交付和保护网站，并可能在检查访客时设置一个短期有效的安全 Cookie。</p>
<p>当你把数据迁移到另一台设备时，数据在离开你的设备前就已加密，只有接收它的设备才能解密。服务器最多在内存中保存它 5 分钟，一旦被接收，或迁移被取消、过期，就会立即删除。</p>

<h2>联系</h2>
<p>关于你的数据的问题：<a href="mailto:contact@pawbs.app">contact@pawbs.app</a>。更多解答见<a href="/faq">常见问题</a>，pawbs 背后是谁，见<a href="/about">关于页面</a>。</p>`,
  },
  {
    slug: 'security',
    nav: '安全',
    top: false,
    title: 'pawbs 安全吗？你的 e621 API 密钥与数据去向',
    description: '用 pawbs 登录 e621 账号安全吗？API 密钥保存在哪里、发送到哪里，pawbs 会用你的账号做什么，以及如何自行验证。',
    updated: '2026-12-13',
    crumb: '安全',
    h1: 'pawbs 安全吗？',
    lede: 'pawbs 从不索要你的密码，API 密钥只保存在你的设备上。下面说明所有数据的去向、pawbs 会用你的账号做什么，以及如何自行验证。',
    body: `
<h2>简而言之</h2>
<ul class="list">
  <li>你的 API 密钥保存在浏览器中，只会发送给 e621 或 e926，从不发送给 pawbs。</li>
  <li>搜索和图片直接在你的浏览器与 e621 或 e926 之间传输。pawbs 服务器只提供应用，仅此而已。</li>
  <li>pawbs 中不运行任何其他代码：没有统计分析、没有广告、没有第三方脚本，而且 pawbs 会要求浏览器拒绝任何此类代码。</li>
  <li>代码是公开的：任何人都可以阅读它、查看每个版本是用哪份代码构建的，或自己运行一份。</li>
</ul>

<h2>你的 API 密钥</h2>
<p>e621 的 API 密钥不是你的密码。它只能通过 API 使用，无法用来登录网站，而且你随时可以删除它。不过，凡是你的账号能通过 API 做的事，它都能做，所以请给 pawbs 单独创建一个密钥：</p>
<ol class="steps">
  <li>在 e621 上打开你账号的 <a href="https://e621.net/api_keys">API 密钥</a>页面，选择 <b>Create API key</b>（创建 API 密钥；e621 会再次要求输入密码）。</li>
  <li>命名为 <b>pawbs</b>，并保留有效期（e621 默认为一年）。</li>
  <li>把密钥连同你的用户名一起粘贴到 pawbs 中。</li>
</ol>
<p>同一页面会显示每个密钥最后一次使用的时间和来源。点 <b>Delete</b>（删除）可立即停用密钥。密钥过期时，pawbs 会提示你，并链接到创建新密钥的页面。</p>
<p>在 pawbs 中，密钥保存在这台设备上的浏览器存储中。开启加密后（设置 › 隐私），pawbs 存储的所有内容，包括密钥，都会用你的密码或通行密钥加密。密钥只会发送给它所属的站点：只有需要你账号的请求才会带上它，放在 Authorization 请求头中。包含密钥的备份文件默认会用密码加密，迁移到你另一台设备的数据也是端到端加密的。</p>

<h2>pawbs 会用你的账号做什么</h2>
<ul class="list">
  <li>读取你的收藏、专辑、黑名单和关注的标签，用来显示它们。</li>
  <li>在你操作时更改你的账号：收藏、投票、把帖子添加到专辑。</li>
  <li>有两项同步让 pawbs 与你的账号保持一致，而且同步本身只会添加内容：关注的标签与账号的标签订阅（“关注”页），以及黑名单（设置 › 黑名单）。只有你亲自在 pawbs 中移除某项内容，它才会从你的账号中删除。</li>
</ul>

<h2>数据去向</h2>
<ul class="list">
  <li><b>e621 或 e926</b>（或你添加的其他站点）：你的搜索、你打开的页面和图片，以及登录时的用户名和 API 密钥。和访问它们自己的网站一样，它们能看到你的 IP 地址。</li>
  <li><b>pawbs.app</b>：对应用自身文件的请求；只有在你把数据迁移到另一台设备时，才会收到这些数据，而且是先在你的设备上加密过的。你搜索或查看的内容一概不会经过它。</li>
  <li><b>别无他处。</b>pawbs 没有统计分析、广告或跟踪器，也不从任何其他来源加载脚本或字体。pawbs.app 通过 Cloudflare 提供服务（见<a href="/privacy">隐私页面</a>）。</li>
</ul>

<h2>自行验证</h2>
<ul class="list">
  <li><b>观察网络流量。</b>在 pawbs.app 上打开浏览器的开发者工具，切到“网络”标签页：每个请求都发往 e621 或 e926（及其文件服务器），或者 pawbs.app。</li>
  <li><b>查看安全策略。</b>pawbs.app 会发送内容安全策略（Content-Security-Policy），只允许来自 pawbs.app 本身的脚本，并禁止插件，也禁止其他网站用框架嵌入它：即使有人试图偷偷塞进代码，页面中也无法运行任何其他代码。网络连接则对任意地址开放，因为你可以添加任何兼容站点。</li>
  <li><b>阅读代码。</b>pawbs 是开源的（GNU AGPL-3.0），代码在 <a href="https://github.com/pawbs-app/pawbs">GitHub</a> 和 <a href="https://gitlab.com/pawbs.app/pawbs">GitLab</a> 上。每次发布都对应这份代码中一个打了标签的版本，在 GitLab 上构建和测试；“设置 › 关于”会显示你这份 pawbs 的版本，以及构建它所用的提交。</li>
  <li><b>自己运行一份。</b>镜像是公开的：<code>docker run -p 8080:8080 registry.gitlab.com/pawbs.app/pawbs:latest</code>，也可以从源代码构建（见 <a href="https://github.com/pawbs-app/pawbs#readme">README</a>）。</li>
</ul>

<h2>报告问题</h2>
<p>发现了安全问题？请发邮件至 <a href="mailto:contact@pawbs.app">contact@pawbs.app</a>（<a href="/.well-known/security.txt">security.txt</a>）。</p>

<p class="note">pawbs 从不索要你的 e621 密码。索要密码的页面一定不是 pawbs。</p>`,
  },
]

/** The home page in this language (/fr, /zh-hans): what pawbs is, in a few lines, and where to go next.
    The English home is the app itself, whose first screen carries the same text (index.html). */
export const home = {
  slug: '',
  title: 'pawbs · 快速、私密的 e621 和 e926 查看器与客户端',
  description: 'pawbs 是快速、私密的 e621 和 e926 查看器：标签搜索、收藏、图集、专辑和关注标签。免费的 e621 客户端应用，无跟踪、无广告。',
  updated: '2026-12-13',
  h1: 'pawbs：快速、私密的 e621 和 e926 查看器',
  lede: `pawbs 是一款在浏览器中运行的免费开源 e621 客户端。在快速、清爽的界面中搜索、浏览和关注 e621 与 e926 的帖子，没有广告，没有跟踪，也不用从应用商店安装任何东西。e621 是面向成年人的 furry 艺术档案站；e926 是它的全年龄版本。`,
  body: `
<h2>你可以用它做什么</h2>
  <ul class="list">
  <li>用自动补全（别名、帖子数、分类）搜索标签，还有搜索助手替你写好 e621 的搜索语法</li>
  <li>保存搜索、保留历史记录，查看今日热搜和飙升标签</li>
  <li>关注标签，查看每个标签自你上次查看以来新增了多少帖子</li>
  <li>按顺序阅读图集、浏览专辑，按日、周或月查看热门帖子</li>
  <li>管理收藏和合集；登录后还能查看你在 e621 上的收藏</li>
  <li>查找相似图片，以及画师在其他网站的画廊和链接</li>
  <li>查看帖子时支持缩放、幻灯片、带 A-B 循环的视频控制、键盘快捷键和触屏手势</li>
  <li>刷一屏一个帖子的信息流，视频滚到即播，支持滑动和双击，按钮就在拇指一侧</li>
  <li>用黑名单隐藏你永远不想看到的内容（会从你的 e621 账号导入你的黑名单）</li>
  <li>加密 pawbs 保存的所有数据，用指纹、面容或密码解锁，并且不在浏览器历史记录中留下痕迹</li>
  <li>在手机上伪装安装：一个能正常使用的计算器、备忘录或计时器，只有输入你的暗码才会打开 pawbs</li>
  <li>通过加密迁移把所有数据转移到另一台设备，或保存一个备份文件</li>
  </ul>
  <p><a href="/features">pawbs 全部功能</a>一览，另有 <a href="/search">e621 搜索</a>和<a href="/pools">图集阅读器</a>的详细介绍。</p>
<h2>所有设备都能用</h2>
  <p>pawbs 是一款渐进式 Web 应用（PWA），在手机和电脑上同样好用：用任意现代浏览器打开 pawbs.app 即可。在 iPhone、iPad 或 Android 上把它添加到主屏幕，或在 Windows、macOS、Linux 或 ChromeOS 上安装：它会像应用一样在独立窗口中打开，离线时也能启动。<a href="/install">如何在 iPhone、Android 和电脑上安装 pawbs</a></p>
<h2>常见问题</h2>
  <h3>pawbs 和 e621 有关联吗？</h3>
  <p>没有。pawbs 是独立的非官方客户端，通过 e621 和 e926 的公开 API 与它们通信。</p>
  <h3>需要 e621 账号吗？</h3>
  <p>不需要，你可以以游客身份浏览。如果想查看你的收藏和专辑，用你的 e621 用户名和在 e621 账号设置中创建的 API 密钥登录，而不是用密码。</p>
  <h3>我的数据去了哪里？</h3>
  <p>你的搜索、收藏、关注和设置都留在你的浏览器中。请求直接从你的浏览器发往 e621 或 e926，你的 API 密钥也只会发送给它们。pawbs 没有账号、没有统计分析，也没有广告。详见<a href="/privacy">隐私页面</a>。</p>
  <h3>怎么在 iPhone 上安装 pawbs？</h3>
  <p>在 Safari 中打开 pawbs.app，轻点“共享”，再选择“添加到主屏幕”。在 Android 上，从浏览器菜单中选择“安装应用”；在电脑上，使用 Chrome 或 Edge 地址栏中的安装按钮。</p>
  <h3>e926 是什么？</h3>
  <p>e926 是 e621 的全年龄版本。pawbs 两者都支持：初始设置时选择你想要的那个即可。参见<a href="/e926">用 pawbs 浏览 e926</a>。</p>
  <h3>pawbs 免费且开源吗？</h3>
  <p>是的。pawbs 免费使用，没有广告，代码也是公开的：以 GNU AGPL-3.0 许可发布在 <a href="https://github.com/pawbs-app/pawbs">GitHub</a> 上。</p>
  <p><a href="/faq">更多问题与解答</a></p>
`,
}
