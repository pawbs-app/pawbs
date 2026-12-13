/* The features page (/features): what pawbs does, shown rather than told. A short hero, five themed
   sections with screenshots and short looping clips (public/site/features/, captured on e926), then
   every feature as theme cards: each theme's highlights first, the rest folded under them
   (site/features.mjs). Plain HTML like the other pages (scripts/site-pages.mjs): the folded lists
   are <details>, read whole by crawlers; clips loop muted, and with reduced motion their still shows
   instead. Facts must match the app, as on every page. */
import { featureIndex } from './features.mjs'
import { clipsWith, css, featureCount, featureData, img, phone, themeGrid, win, M } from '../features-common.mjs'

const count = featureCount(featureIndex)

/* The clips, for the page and its structured data (VideoObject). */
const { clips, clip } = clipsWith({
  zoom: { name: '用鼠标滚轮放大图片', text: '在电脑上的 pawbs 画廊中，鼠标滚轮以指针为中心平滑放大一幅风景画，再缩小回来。' },
  feed: { name: '手机上的信息流', text: 'Android 手机上 pawbs 的信息流布局：一屏一个帖子，每次滑动都稳稳停在下一个帖子上。' },
  'swipe-zoom': { name: '手机上的滑动切换与双击放大', text: '在手机上的 pawbs 画廊中滑动切换帖子，再双击放大图片。' },
  unlock: { name: '从计算器伪装打开 pawbs', text: '安装成计算器的 pawbs：它能正常计算（12 + 3 = 15），输入暗码再按 = 就会打开 pawbs。' },
  notes: { name: '从备忘录伪装打开 pawbs', text: '安装成备忘录的 pawbs：看起来是一份普通的备忘录列表，新建一条备忘录、第一行写上暗语，就会打开 pawbs。' },
  timer: { name: '从计时器伪装打开 pawbs', text: '安装成计时器的 pawbs：把时长设成暗码对应的分和秒（13:57）并开始计时，就会打开 pawbs。' },
})

/* The stills named in the structured data (screenshot), and their descriptions. */
const alt = {
  search: '电脑上 pawbs 的搜索结果：狐狸图片网格，上方是“细化”栏。',
  autocomplete: 'pawbs 的标签自动补全：每条建议都标出分类和帖子数。',
  following: 'pawbs 的“关注”页面：已关注的标签和搜索及各自的新帖子数，它们的最新帖子汇成一个信息流。',
  'phone-touch': '手机上 pawbs 的触控设置：双击、惯用手、滑动、按住以 2× 速度播放。',
}

/* Each theme's card: its highlights (★: what sets pawbs apart), the full list folded under them. */
const cards = [
  ['search', '搜索', ['★ 不学语法，也能写出复杂搜索', '边输入边给出建议', '按日期翻出旧作']],
  ['gallery', '画廊与视频', ['★ 你还没翻到，下一批帖子已备好', '各种屏幕尺寸都好用', '真正好用的视频播放器']],
  ['phone', '在手机和平板上', ['全屏信息流', '手势随你设置', '左爪右爪都顺手']],
  ['desktop', '在电脑上', ['用键盘浏览', '滚轮平滑缩放', '一次选中大量帖子']],
  ['following', '关注', ['心头好的新帖子，数量一目了然', '★ 与你的 e621 关注同步', '从其他应用导入关注']],
  ['keep', '收藏、合集、图集', ['有没有账号都能收藏', '★ 漫画记得你读到哪一页', '建立自己的合集']],
  ['privacy', '隐私与安全', ['★ 全面加密，指纹即可解锁', '★ 可以不留下浏览器历史记录', '★ 伪装成计算器、备忘录或计时器']],
  ['blacklist', '黑名单', ['与 e621 相同的黑名单', '与你的账号保持同步', '只看你想看的']],
  ['app', '可安装的应用', ['★ iPhone 也能装，无需应用商店', '离线也能启动', '自动保持最新']],
  ['sync', '迁移与备份', ['★ 扫个二维码，搬到新手机', '备份，可选密码保护']],
  ['accounts', '账号与站点', ['无需账号', '只用 API 密钥，绝不要密码', '在 e621 和 e926 之间切换']],
  ['speed', '性能', ['适应慢速网络', '节省流量', '返回上一页无需等待']],
  ['history', '历史记录', ['找回昨天看过的那个帖子', '隐藏已经看过的内容']],
  ['settings', '外观与设置', ['设置丰富，默认合理', '界面特效可以关闭', '适配屏幕阅读器']],
  ['open', '开放与独立', ['★ 免费、无广告、开源', '可以自己部署一份']],
]
const grid = themeGrid(cards, featureIndex, {
  where: { pc: '电脑', phone: '手机' },
  standout: '亮点：',
  features: (n) => `${n} 项功能`,
  allFeatures: (n) => `全部 ${n} 项功能`,
})
const hero = `  <section class="fp-hero" aria-labelledby="fp-title">
    <div>
      <h1 id="fp-title">快速、私密地浏览 e621 和 e926，为爪爪量身打造</h1>
      <p class="lede">快速找图，关注喜欢的画师，追漫画，一切都保持私密。应用轻快、精致，按你的习惯来设置。免费，无需账号。</p>
      <div class="fp-actions">
        <a class="rv-btn rv-btn--primary" href="/">打开 pawbs</a>
        <a class="rv-btn" href="/install">安装</a>
        <a class="rv-btn" href="#all">全部 ${count} 项功能</a>
      </div>
    </div>
    <div class="stage">
      ${win('pawbs.app // 搜索', img('search', 1440, 900, alt.search, true))}
      ${phone(clip('feed'))}
    </div>
  </section>`

const body = `
<div class="fp">
<ul class="facts" aria-label="pawbs 数据一览">
  <li class="rv-brackets"><b>${count}</b><span>项功能</span></li>
  <li class="rv-brackets"><b>0</b><span>广告和跟踪器</span></li>
  <li class="rv-brackets"><b>7</b><span>个平台，无需应用商店</span></li>
  <li class="rv-brackets"><b>100%</b><span>免费开源</span></li>
</ul>

<section class="feat" id="search" aria-labelledby="h-search">
  <div class="feat-copy">
    <p class="kicker rv-label">搜索</p>
    <h2 id="h-search">今天想看点什么？</h2>
    <p>边输入边给出建议，还有搜索助手帮你写出 e621 那些复杂的搜索。</p>
    <ul class="ticks">
      <li>你在 e621 上的黑名单，在这里同样有效。</li>
      <li>点按一下就能缩小范围，也可以按日期翻出旧作。</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('自动补全', img('autocomplete', 1100, 493, alt.autocomplete))}
  </div>
</section>

<section class="feat" id="gallery" aria-labelledby="h-gallery">
  <div class="feat-copy">
    <p class="kicker rv-label">画廊</p>
    <h2 id="h-gallery">不用等待，尽情浏览</h2>
    <p>下一批帖子总在你翻到之前就已备好，整个画廊一路顺畅。</p>
    <ul class="ticks">
      <li>图片、视频和漫画，都在同一个流畅的查看器里。</li>
      <li>标签、画师和评论，点按一下就能看到。</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('画廊 // 滚轮缩放', clip('zoom'))}
  </div>
</section>

<section class="feat" id="phone" aria-labelledby="h-phone">
  <div class="feat-copy">
    <p class="kicker rv-label">手机</p>
    <h2 id="h-phone">一上爪就顺手</h2>
    <p>全屏信息流、自选手势，按钮就在拇指那一侧。</p>
    <ul class="ticks">
      <li>单爪也能轻松操作 <span class="lenny">( ͡° ͜ʖ ͡°)</span></li>
      <li>iPhone 和 Android 都能用，无需应用商店。</li>
      <li>想怎么设置，就怎么设置。</li>
    </ul>
  </div>
  <div class="feat-media pair">
    ${phone(clip('swipe-zoom'), '滑动翻看，双击放大')}
    ${phone(img('phone-touch', 600, 1298, alt['phone-touch']), '每个手势，由你决定')}
  </div>
</section>

<section class="feat" id="following" aria-labelledby="h-following">
  <div class="feat-copy">
    <p class="kicker rv-label">关注</p>
    <h2 id="h-following">心头好的新作，一张不落</h2>
    <p>关注画师、标签或整个搜索，看看上次来过之后有什么新内容。</p>
    <ul class="ticks">
      <li>收藏和合集，有没有账号都能用。</li>
      <li>漫画从你上次读到的地方接着看。</li>
    </ul>
  </div>
  <div class="feat-media">
    ${win('关注', img('following', 1440, 900, alt.following))}
  </div>
</section>

<section class="feat" id="privacy" aria-labelledby="h-privacy">
  <div class="feat-copy">
    <p class="kicker rv-label">隐私</p>
    <h2 id="h-privacy">窝里的事，只留在窝里</h2>
    <p>没有广告，没有跟踪：只有你和 e621。</p>
    <ul class="ticks">
      <li>加密你的全部数据，用指纹、面容或密码解锁。</li>
      <li>如果你愿意，还可以不在浏览器历史记录中留下痕迹。</li>
      <li>或者把它伪装成计算器、备忘录或计时器。</li>
    </ul>
    <p class="small"><a href="/privacy">隐私</a>和<a href="/security">安全</a>的详细说明。</p>
  </div>
  <div class="feat-media trio">
    ${phone(clip('unlock'), '计算器：暗码 + =')}
    ${phone(clip('notes'), '备忘录：你的暗语')}
    ${phone(clip('timer'), '计时器：你的暗码')}
  </div>
</section>

<section class="all-head" id="all" aria-labelledby="h-all">
  <p class="kicker rv-label">全部</p>
  <h2 id="h-all">全员到齐：共 ${count} 项功能</h2>
  <p class="legend">精华在前，其余折叠在下方。带 <b>★</b> 的是亮点。</p>
</section>
<div class="tgrid">
${grid}
</div>
<section class="ask rv-brackets" aria-labelledby="h-ask">
  <div>
    <h2 id="h-ask">还缺什么功能？发现了 bug？</h2>
    <p>很想听听你的想法：发封邮件，或在 GitHub 上提个 issue。放心，我不咬人。</p>
  </div>
  <div class="ask-btns">
    <a class="rv-btn rv-btn--primary" href="mailto:contact@pawbs.app?subject=pawbs%20idea">给我发邮件</a>
    <a class="rv-btn" href="https://github.com/pawbs-app/pawbs/issues">提交 issue</a>
  </div>
</section>
</div>`

export const featuresPage = {
  slug: 'features',
  nav: '功能',
  title: 'pawbs 功能一览：快速、私密的 e621 和 e926 客户端，手机电脑通用',
  description: `pawbs 的全部 ${count} 项功能：免费、私密的 e621 和 e926 应用，支持标签自动补全、预加载画廊、可滑动的信息流、关注和加密。`,
  updated: '2026-12-13',
  crumb: '功能',
  wide: true,
  hero,
  body,
  css,
  after: '  <p class="credit">所有作品均为 e926 上的帖子，出自各自的画师之手。去给他们捧捧场吧。</p>\n',
  og: { src: `${M}og-features.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: '电脑上的 pawbs 显示着狐狸图片网格，旁边是信息流布局下的手机版 pawbs。' },
  ...featureData({
    path: '/zh-hans/features',
    featureIndex,
    stills: alt,
    clips,
    description: '免费、开源的 e621 和 e926 查看器，适用于手机、平板和电脑：快速搜索、预加载画廊、关注标签、图集阅读器、合集和隐私工具，没有广告，也没有跟踪。',
  }),
}
