/* Simplified Chinese: the messages of en/viewer.ts. */
import type english from '../en/viewer'
import type { Translation } from '../messages'

/* The gallery: a post full screen, its controls and its info panel. */
export default {
  // The gallery around the post (Viewer): its name for screen readers, a post that cannot be opened,
  // the close and side buttons.
  'viewer.frame.post': '帖子 {id}',
  'viewer.frame.viewer': '查看器',
  'viewer.frame.missing': '此帖子不存在，或对此账号不可见。',
  'viewer.frame.blacklisted': '黑名单',
  // A button: show the blacklisted post anyway.
  'viewer.frame.showIt': '仍然显示',
  'viewer.frame.notAvailable': '帖子 #{id} // 不可用',
  'viewer.frame.loading': '帖子 #{id} // 加载中',
  'viewer.frame.prev': '上一个 (←)',
  'viewer.frame.next': '下一个 (→)',
  'viewer.frame.close': '关闭 (Esc)',

  // A file that cannot be shown, in place of the picture (Viewer).
  'viewer.file.videoFailed': '视频 // 无法播放',
  'viewer.file.videoFailedText': '视频的所有文件都无法播放：可能是连接中断、文件服务器没有提供文件，或此浏览器无法读取。',
  'viewer.file.open': '打开文件',
  'viewer.file.flash': 'Flash // 无法播放',
  'viewer.file.imageFailed': '图片 // 加载失败',
  'viewer.file.unavailable': '文件 // 不可用',
  'viewer.file.flashText': '浏览器已不再支持 Flash。可以打开文件保存下来，或在别处播放。',
  'viewer.file.imageFailedText': '文件服务器没有提供这张图片。',
  'viewer.file.deletedText': '此帖子已在站点上删除。',
  'viewer.file.withheldText': '站点不向此账号提供此文件，或文件已删除。',
  'viewer.file.guestsText': '站点只向已登录的账号提供此文件，或文件已删除。',
  'viewer.file.unblurTitle': '显示这张图片（开发版）',
  'viewer.file.unblur': '取消模糊',

  // A video: the short messages over the picture and the control bar's buttons (Viewer).
  'viewer.video.mutedStart': '静音播放 // 按 M 开启声音',
  // A step through the video: sign is + (forward) or − (back), n a number of seconds.
  'viewer.video.seekSeconds': '{sign}{n} 秒',
  // A step of one frame: sign is + (forward) or − (back).
  'viewer.video.seekFrame': '{sign}1 帧',
  'viewer.video.muted': '已静音',
  'viewer.video.sound': '音量 {percent}%',
  'viewer.video.speed': '速度 ×{rate}',
  'viewer.video.loopOn': '循环已开启',
  'viewer.video.loopOff': '循环已关闭',
  'viewer.video.buffering': '缓冲中',
  'viewer.video.pause': '暂停（空格键）',
  'viewer.video.play': '播放（空格键）',
  'viewer.video.back': '快退 {n} 秒（小键盘 0）',
  'viewer.video.forward': '快进 {n} 秒（小键盘 .）',
  'viewer.video.position': '播放位置',
  'viewer.video.unmute': '取消静音 (M)',
  'viewer.video.mute': '静音 (M)',
  'viewer.video.volume': '音量',
  'viewer.video.loop': '循环 (L)',
  'viewer.video.rate': '播放速度',

  // Picture in picture: a video in a small window over other apps (Viewer).
  'viewer.pip.failed': '此视频无法使用画中画',
  'viewer.pip.on': '画中画',
  'viewer.pip.back': '退出画中画',
  'viewer.pip.title': '画中画：在其他应用上方的小窗口中播放',

  // The system's media controls (lock screen, notifications) for a playing video (Viewer, mediaSession).
  'viewer.media.unknownArtist': '未知画师',
  'viewer.media.video': '视频',

  // The A-B loop of a video (Viewer). A and B are its start and end markers; A is also the key that sets them.
  'viewer.ab.started': 'A {time} // 在终点处再按 A',
  'viewer.ab.tooShort': '太短了：让视频再播一会儿，然后按 A',
  'viewer.ab.looping': '循环 {from} – {to} // 拖动 A 和 B 调整',
  'viewer.ab.off': 'A-B 循环已关闭',
  'viewer.ab.markStart': 'A-B 循环：在此设为起点 (A)',
  'viewer.ab.markEnd': 'A-B 循环：在此设为终点 (A)',
  'viewer.ab.clear': '清除 A-B 循环 (A) · 拖动进度条上的 A 和 B 调整',
  'viewer.ab.loop': '循环 {from} – {to}',
  'viewer.ab.atA': 'A {time}',
  'viewer.ab.atB': 'B {time}',
  'viewer.ab.loopToEnd': '循环 {from} – 结尾 // 拖动 A 和 B 调整',
  'viewer.ab.startLabel': '循环起点 {time}',
  'viewer.ab.startTitle': '循环起点 {time}：拖动可移动，按 ← → 微调',
  'viewer.ab.endLabel': '循环终点 {time}',
  'viewer.ab.endTitle': '循环终点 {time}：拖动可移动，按 ← → 微调',

  // The slideshow (Viewer).
  'viewer.slideshow.stuck': '幻灯片已停止 // 没能翻到下一张',
  'viewer.slideshow.end': '幻灯片已结束',
  'viewer.slideshow.started': '幻灯片 // 每张 {seconds} 秒 · 按空格键暂停，按 P 停止',
  'viewer.slideshow.stopped': '幻灯片已停止',
  'viewer.slideshow.paused': '幻灯片已暂停',
  // Shown when a paused slideshow goes on again.
  'viewer.slideshow.resumed': '幻灯片继续播放',
  'viewer.slideshow.stopTitle': '停止幻灯片 (P)',
  'viewer.slideshow.startTitle': '幻灯片：每张 {seconds} 秒 (P)',

  // Stepping through the list (Viewer).
  'viewer.nav.loadingMore': '正在加载更多…',
  'viewer.nav.moreFailed': '无法加载更多 // 请重试',
  'viewer.nav.first': '第一个帖子',
  'viewer.nav.end': '没有更多结果了',

  // What the post's actions say once done (Viewer).
  'viewer.action.saved': '已添加到收藏',
  'viewer.action.unsaved': '已取消收藏',
  'viewer.action.linkCopied': '链接已复制',
  'viewer.action.shareFailed': '无法分享链接',
  // name: a collection's name.
  'viewer.action.alreadyIn': '已在“{name}”中',
  // A button: add the post to another collection.
  'viewer.action.another': '其他合集…',
  'viewer.action.addedTo': '已添加到“{name}”',
  'viewer.action.notesShown': '注释已显示',
  'viewer.action.notesHidden': '注释已隐藏',

  // Votes, in the control bar and the info panel (Viewer, InfoPanel).
  'viewer.vote.votedUp': '已点赞',
  'viewer.vote.votedDown': '已点踩',
  'viewer.vote.takenBack': '已取消投票',
  'viewer.vote.needsAccount': '投票需要账号（设置 › 站点与账号）',
  'viewer.vote.upUndo': '取消点赞 (V)',
  'viewer.vote.up': '点赞 (V)',
  // up and down: how many voted each way.
  'viewer.vote.score': '得分 {total}：{up} 赞，{down} 踩',
  'viewer.vote.downUndo': '取消点踩 (Shift + V)',
  'viewer.vote.down': '点踩 (Shift + V)',

  // The menu on a right-click or a long press on the picture (Viewer).
  'viewer.menu.pause': '暂停',
  'viewer.menu.play': '播放',
  // The space bar, as the key to press.
  'viewer.menu.space': '空格键',
  'viewer.menu.unmute': '取消静音',
  'viewer.menu.mute': '静音',
  'viewer.menu.loop': '循环',
  'viewer.menu.abStart': 'A-B 循环：从这里开始',
  'viewer.menu.abEnd': 'A-B 循环：到这里结束',
  'viewer.menu.abClear': '清除 A-B 循环',
  'viewer.menu.details': '详情',
  'viewer.menu.stopSlideshow': '停止幻灯片',
  'viewer.menu.slideshow': '幻灯片',
  'viewer.menu.notes': '注释',
  'viewer.menu.exitFullscreen': '退出全屏',
  'viewer.menu.fullscreen': '全屏',
  'viewer.menu.title': '帖子 #{id}',

  // Zoom: the modes every picture opens with, and a picture zoomed in (Viewer).
  'viewer.zoom.fit': '适应屏幕',
  'viewer.zoom.fitWidth': '适应宽度',
  'viewer.zoom.actual': '实际大小',
  // factor: how many times larger than the whole picture, as 1.5.
  'viewer.zoom.back': '退出缩放 ×{factor}',
  'viewer.zoom.chipTitle': '恢复显示整张图片（双击）',
  'viewer.zoom.chip': '缩放 ×{factor}',
  'viewer.zoom.allWidthTitle': '所有图片都按屏幕宽度打开：恢复显示整张图片 (Z)',
  'viewer.zoom.allActualTitle': '所有图片都按实际大小打开：恢复显示整张图片 (Z)',
  'viewer.zoom.width': '宽度',
  'viewer.zoom.label': '缩放',
  'viewer.zoom.fitTitle': '适应屏幕 (Z)',
  'viewer.zoom.fitWidthTitle': '适应宽度 (Z)',
  'viewer.zoom.actualTitle': '实际大小 (Z)',

  // The readouts in the corners over the picture (Viewer; hidden for now).
  'viewer.readout.saved': '已收藏',
  'viewer.readout.score': '得分 {score} // 收藏 {favs}',

  // The control bar's other buttons, and the details pane (Viewer).
  'viewer.bar.notes': '注释 (N)',
  'viewer.bar.unsave': '取消收藏 (S)',
  'viewer.bar.save': '添加到收藏 (S)',
  'viewer.bar.download': '下载 (D)',
  'viewer.bar.openOriginal': '打开原图 (O)',
  'viewer.bar.copyLinkKey': '复制链接 (C)',
  'viewer.bar.share': '分享',
  'viewer.bar.copyLink': '复制链接',
  'viewer.bar.details': '详情 (I)',
  'viewer.bar.exitFullscreen': '退出全屏 (F)',
  'viewer.bar.fullscreen': '全屏 (F)',
  'viewer.bar.detailsHeading': '详情 // #{id}',
  'viewer.bar.closeDetails': '关闭详情 (I)',

  // A long text shown in part (a description, an artist's notes): all of it, or a part again.
  'viewer.text.less': '收起',
  'viewer.text.more': '展开',

  // The details of a post (InfoPanel).
  'viewer.info.noWiki': '此标签没有维基页面。',
  'viewer.info.hideWiki': '隐藏维基',
  'viewer.info.showWiki': '显示维基',
  'viewer.info.unfollowed': '已取消关注 {tag}',
  'viewer.info.following': '已关注 {tag} → 新帖子会显示在“关注”页',
  'viewer.info.blacklisted': '已将 {tag} 加入黑名单',
  'viewer.info.post': '帖子',
  'viewer.info.id': 'ID',
  'viewer.info.rating': '分级',
  'viewer.info.score': '得分',
  'viewer.info.favorites': '收藏',
  'viewer.info.file': '文件',
  'viewer.info.uploaded': '上传时间',
  'viewer.info.uploader': '上传者',
  'viewer.info.status': '状态',
  'viewer.info.deleted': '已删除',
  'viewer.info.flagged': '已标记',
  'viewer.info.pending': '待审核',
  'viewer.info.relations': '关联',
  'viewer.info.pools': '图集',
  'viewer.info.poolTitle': '图集 #{id}',
  // A pool whose name is not known yet.
  'viewer.info.poolUnnamed': '图集 #{id}',
  'viewer.info.parent': '父帖',
  'viewer.info.children': '子帖',
  'viewer.info.childPosts': { other: '{count} 个帖子' },
  'viewer.info.sources': '来源',
  'viewer.info.description': '描述',
  'viewer.info.searchTag': '搜索 {tag}',
  'viewer.info.addToSearch': '添加到当前搜索',
  'viewer.info.excludeFromSearch': '从当前搜索中排除',
  'viewer.info.aboutArtist': '关于画师：链接和维基',
  'viewer.info.wiki': '维基',
  // Buttons: follow the tag, add it to the blacklist.
  'viewer.info.unfollow': '取消关注',
  'viewer.info.follow': '关注',
  'viewer.info.blacklist': '加入黑名单',
  'viewer.info.loading': '加载中…',
  'viewer.info.similar': '相似图片',
  'viewer.info.findSimilar': '查找相似图片',
  'viewer.info.comparing': '正在比对…',
  'viewer.info.noSimilar': '没有其他帖子与此相似。',
  // score: how alike the two pictures are, in percent.
  'viewer.info.similarTitle': '#{id} // 相似度 {score}%',
  'viewer.info.seeAll': '整页查看全部 {count} 个',
  'viewer.info.collectionsAndSets': '合集与专辑',
  'viewer.info.collections': '合集',
  'viewer.info.openCollection': '打开合集“{name}”',
  'viewer.info.openSet': '打开专辑“{name}”',
  'viewer.info.inNoCollectionOrSet': '不在你的任何合集或专辑中。',
  'viewer.info.inNoCollection': '不在你的任何合集中。',
  'viewer.info.addToCollectionOrSet': '添加到合集或专辑…',
  'viewer.info.addToCollection': '添加到合集…',
  'viewer.info.comments': '评论',
  'viewer.info.loadComments': '加载评论',
  'viewer.info.noComments': '暂无评论。',
  // site: the site's name (e621, e926).
  'viewer.info.openOn': '在 {site} 上打开',

  // An artist's entry: links to their pages elsewhere, other names, notes (ArtistLinks).
  'viewer.artist.loading': '正在查找画师…',
  'viewer.artist.none': '站点上没有 {name} 的画师条目。',
  'viewer.artist.aka': '别名：{names}',
  'viewer.artist.noLinks': '没有有效链接。',
  'viewer.artist.showOld': { other: '显示 {count} 个旧链接' },
  'viewer.artist.hideOld': { other: '隐藏 {count} 个旧链接' },
  'viewer.artist.oldLink': '{url}（已失效）',
  'viewer.artist.hideNotes': '隐藏备注',
  'viewer.artist.notes': '画师备注',

  // A post of a pool opened from another list: the pool's previous and next pages (PoolNav).
  'viewer.poolNav.page': '图集第 {page} 页',
  'viewer.poolNav.open': '打开图集：{name}',

  // A pool read by scrolling, its pages one under the other (PoolStrip).
  'viewer.strip.blacklisted': '第 {page} 页 // 被黑名单隐藏',
  'viewer.strip.show': '显示此页',
  'viewer.strip.open': '第 {page} 页：在画廊中打开',
  'viewer.strip.page': '第 {page} 页',
  'viewer.strip.end': { other: '完 // 共 {count} 页' },

  // Text from the site (descriptions, comments, notes): a folded section without a title of its own (dtext).
  'viewer.dtext.section': '折叠内容',
} satisfies Translation<typeof english>
