/* What the search language understands besides plain tags. Drives autocomplete, the query
   assistant and the checks on a query. */
import { t } from '@/i18n'

export type MetaValueKind = 'enum' | 'int' | 'float' | 'date' | 'size' | 'ratio' | 'user' | 'text' | 'bool' | 'pool' | 'id'

export interface MetaValue {
  value: string
  label: string
  hint?: string
}

export interface MetaTag {
  key: string
  aliases?: string[]
  label: string
  kind: MetaValueKind
  hint: string
  values?: MetaValue[]
  example: string
  /** Accepts ranges: 10..20, >10, <=5. */
  range?: boolean
  group: 'Sort' | 'Content' | 'Counts' | 'File' | 'People' | 'Relations' | 'Status' | 'Text' | 'Other'
}

/* Labels and hints are messages, read through getters when shown (the language may change). */

const BOOL: MetaValue[] = [
  { value: 'true', get label() { return t('search.value.yes') } },
  { value: 'false', get label() { return t('search.value.no') } },
]

export const ORDER_VALUES: MetaValue[] = [
  // On the site, `order:id` is oldest first (as `id_asc`); newest first is `id_desc`, the default.
  { value: 'id_desc', get label() { return t('search.order.newest') }, get hint() { return t('search.order.newestHint') } },
  { value: 'id', get label() { return t('search.order.oldest') }, get hint() { return t('search.order.oldestHint') } },
  { value: 'score', get label() { return t('search.order.score') }, get hint() { return t('search.order.scoreHint') } },
  { value: 'score_asc', get label() { return t('search.order.scoreAsc') } },
  { value: 'favcount', get label() { return t('search.order.favcount') }, get hint() { return t('search.order.favcountHint') } },
  { value: 'favcount_asc', get label() { return t('search.order.favcountAsc') } },
  { value: 'random', get label() { return t('search.order.random') }, get hint() { return t('search.order.randomHint') } },
  { value: 'hot', get label() { return t('search.order.hot') }, get hint() { return t('search.order.hotHint') } },
  { value: 'comment_count', get label() { return t('search.order.commentCount') } },
  { value: 'comment_bumped', get label() { return t('search.order.commentBumped') } },
  { value: 'mpixels', get label() { return t('search.order.mpixels') } },
  { value: 'mpixels_asc', get label() { return t('search.order.mpixelsAsc') } },
  { value: 'filesize', get label() { return t('search.order.filesize') } },
  { value: 'filesize_asc', get label() { return t('search.order.filesizeAsc') } },
  { value: 'duration', get label() { return t('search.order.duration') } },
  { value: 'duration_asc', get label() { return t('search.order.durationAsc') } },
  { value: 'landscape', get label() { return t('search.order.landscape') } },
  { value: 'portrait', get label() { return t('search.order.portrait') } },
  { value: 'tagcount', get label() { return t('search.order.tagcount') } },
  { value: 'tagcount_asc', get label() { return t('search.order.tagcountAsc') } },
  { value: 'change', get label() { return t('search.order.change') } },
  { value: 'note', get label() { return t('search.order.note') } },
]

export const RATING_VALUES: MetaValue[] = [
  { value: 's', get label() { return t('shell.rating.s') } },
  { value: 'q', get label() { return t('shell.rating.q') } },
  { value: 'e', get label() { return t('shell.rating.e') } },
]

export const TYPE_VALUES: MetaValue[] = [
  { value: 'jpg', get label() { return t('search.type.jpg') } },
  { value: 'png', get label() { return t('search.type.png') } },
  { value: 'webp', get label() { return t('search.type.webp') } },
  { value: 'gif', get label() { return t('search.type.gif') } },
  { value: 'webm', get label() { return t('search.type.webm') } },
  { value: 'mp4', get label() { return t('search.type.mp4') } },
  { value: 'swf', get label() { return t('search.type.swf') } },
]

export const STATUS_VALUES: MetaValue[] = [
  { value: 'active', get label() { return t('search.status.active') }, get hint() { return t('search.status.activeHint') } },
  { value: 'pending', get label() { return t('search.status.pending') }, get hint() { return t('search.status.pendingHint') } },
  { value: 'flagged', get label() { return t('search.status.flagged') }, get hint() { return t('search.status.flaggedHint') } },
  { value: 'deleted', get label() { return t('search.status.deleted') } },
  { value: 'modqueue', get label() { return t('search.status.modqueue') }, get hint() { return t('search.status.modqueueHint') } },
  { value: 'any', get label() { return t('search.status.any') }, get hint() { return t('search.status.anyHint') } },
]

export const DATE_PRESETS: MetaValue[] = [
  { value: 'today', get label() { return t('search.date.today') } },
  { value: 'yesterday', get label() { return t('search.date.yesterday') } },
  { value: 'week', get label() { return t('search.date.week') } },
  { value: 'month', get label() { return t('search.date.month') } },
  { value: 'year', get label() { return t('search.date.year') } },
  { value: 'decade', get label() { return t('search.date.decade') } },
]

export const METATAGS: MetaTag[] = [
  { key: 'order', get label() { return t('search.meta.order') }, kind: 'enum', values: ORDER_VALUES, get hint() { return t('search.meta.orderHint') }, example: 'order:score', group: 'Sort' },
  { key: 'randseed', get label() { return t('search.meta.randseed') }, kind: 'int', get hint() { return t('search.meta.randseedHint') }, example: 'randseed:42', group: 'Sort' },
  { key: 'rating', get label() { return t('search.meta.rating') }, kind: 'enum', values: RATING_VALUES, get hint() { return t('search.meta.ratingHint') }, example: 'rating:s', group: 'Content' },
  { key: 'type', aliases: ['filetype'], get label() { return t('search.meta.type') }, kind: 'enum', values: TYPE_VALUES, get hint() { return t('search.meta.typeHint') }, example: 'type:webm', group: 'File' },
  { key: 'score', get label() { return t('search.meta.score') }, kind: 'int', range: true, get hint() { return t('search.meta.scoreHint') }, example: 'score:>100', group: 'Counts' },
  { key: 'favcount', get label() { return t('search.meta.favcount') }, kind: 'int', range: true, get hint() { return t('search.meta.favcountHint') }, example: 'favcount:50..200', group: 'Counts' },
  { key: 'comment_count', aliases: ['comments'], get label() { return t('search.meta.commentCount') }, kind: 'int', range: true, get hint() { return t('search.meta.commentCountHint') }, example: 'comment_count:>10', group: 'Counts' },
  { key: 'tagcount', get label() { return t('search.meta.tagcount') }, kind: 'int', range: true, get hint() { return t('search.meta.tagcountHint') }, example: 'tagcount:<20', group: 'Counts' },
  { key: 'gentags', get label() { return t('search.meta.gentags') }, kind: 'int', range: true, get hint() { return t('search.meta.gentagsHint') }, example: 'gentags:<10', group: 'Counts' },
  { key: 'arttags', get label() { return t('search.meta.arttags') }, kind: 'int', range: true, get hint() { return t('search.meta.arttagsHint') }, example: 'arttags:>1', group: 'Counts' },
  { key: 'chartags', get label() { return t('search.meta.chartags') }, kind: 'int', range: true, get hint() { return t('search.meta.chartagsHint') }, example: 'chartags:1', group: 'Counts' },
  { key: 'copytags', get label() { return t('search.meta.copytags') }, kind: 'int', range: true, get hint() { return t('search.meta.copytagsHint') }, example: 'copytags:0', group: 'Counts' },
  { key: 'spectags', get label() { return t('search.meta.spectags') }, kind: 'int', range: true, get hint() { return t('search.meta.spectagsHint') }, example: 'spectags:>2', group: 'Counts' },
  { key: 'metatags', get label() { return t('search.meta.metatags') }, kind: 'int', range: true, get hint() { return t('search.meta.metatagsHint') }, example: 'metatags:>3', group: 'Counts' },
  { key: 'lortags', get label() { return t('search.meta.lortags') }, kind: 'int', range: true, get hint() { return t('search.meta.lortagsHint') }, example: 'lortags:>0', group: 'Counts' },
  { key: 'invtags', get label() { return t('search.meta.invtags') }, kind: 'int', range: true, get hint() { return t('search.meta.invtagsHint') }, example: 'invtags:>0', group: 'Counts' },
  { key: 'id', get label() { return t('search.meta.id') }, kind: 'int', range: true, get hint() { return t('search.meta.idHint') }, example: 'id:>1000000', group: 'Other' },
  { key: 'date', get label() { return t('search.meta.date') }, kind: 'date', range: true, values: DATE_PRESETS, get hint() { return t('search.meta.dateHint') }, example: 'date:2024-01-01..2024-06-30', group: 'Content' },
  { key: 'width', get label() { return t('search.meta.width') }, kind: 'int', range: true, get hint() { return t('search.meta.widthHint') }, example: 'width:>=1920', group: 'File' },
  { key: 'height', get label() { return t('search.meta.height') }, kind: 'int', range: true, get hint() { return t('search.meta.heightHint') }, example: 'height:>=1080', group: 'File' },
  { key: 'mpixels', get label() { return t('search.meta.mpixels') }, kind: 'float', range: true, get hint() { return t('search.meta.mpixelsHint') }, example: 'mpixels:>4', group: 'File' },
  { key: 'ratio', get label() { return t('search.meta.ratio') }, kind: 'ratio', range: true, get hint() { return t('search.meta.ratioHint') }, example: 'ratio:16:9', group: 'File' },
  { key: 'filesize', get label() { return t('search.meta.filesize') }, kind: 'size', range: true, get hint() { return t('search.meta.filesizeHint') }, example: 'filesize:>5MB', group: 'File' },
  { key: 'duration', get label() { return t('search.meta.duration') }, kind: 'float', range: true, get hint() { return t('search.meta.durationHint') }, example: 'duration:>30', group: 'File' },
  { key: 'md5', get label() { return t('search.meta.md5') }, kind: 'text', get hint() { return t('search.meta.md5Hint') }, example: 'md5:0123…', group: 'File' },
  { key: 'user', get label() { return t('search.meta.user') }, kind: 'user', get hint() { return t('search.meta.userHint') }, example: 'user:name', group: 'People' },
  { key: 'fav', get label() { return t('search.meta.fav') }, kind: 'user', get hint() { return t('search.meta.favHint') }, example: 'fav:name', group: 'People' },
  { key: 'approver', get label() { return t('search.meta.approver') }, kind: 'user', get hint() { return t('search.meta.approverHint') }, example: 'approver:name', group: 'People' },
  { key: 'commenter', aliases: ['comm'], get label() { return t('search.meta.commenter') }, kind: 'user', get hint() { return t('search.meta.commenterHint') }, example: 'commenter:name', group: 'People' },
  { key: 'noter', get label() { return t('search.meta.noter') }, kind: 'user', get hint() { return t('search.meta.noterHint') }, example: 'noter:name', group: 'People' },
  { key: 'voted', get label() { return t('search.meta.voted') }, kind: 'user', get hint() { return t('search.meta.votedHint') }, example: 'voted:name', group: 'People' },
  { key: 'upvote', get label() { return t('search.meta.upvote') }, kind: 'user', get hint() { return t('search.meta.upvoteHint') }, example: 'upvote:name', group: 'People' },
  { key: 'downvote', get label() { return t('search.meta.downvote') }, kind: 'user', get hint() { return t('search.meta.downvoteHint') }, example: 'downvote:name', group: 'People' },
  { key: 'pool', get label() { return t('search.meta.pool') }, kind: 'pool', get hint() { return t('search.meta.poolHint') }, example: 'pool:1234', group: 'Relations' },
  { key: 'set', get label() { return t('search.meta.set') }, kind: 'text', get hint() { return t('search.meta.setHint') }, example: 'set:1234', group: 'Relations' },
  { key: 'parent', get label() { return t('search.meta.parent') }, kind: 'id', get hint() { return t('search.meta.parentHint') }, values: [{ value: 'none', get label() { return t('search.meta.parentNone') } }, { value: 'any', get label() { return t('search.meta.parentAny') } }], example: 'parent:12345', group: 'Relations' },
  { key: 'child', get label() { return t('search.meta.child') }, kind: 'enum', values: [{ value: 'none', get label() { return t('search.meta.childNone') } }, { value: 'any', get label() { return t('search.meta.childAny') } }], get hint() { return t('search.meta.childHint') }, example: 'child:any', group: 'Relations' },
  { key: 'ischild', get label() { return t('search.meta.ischild') }, kind: 'bool', values: BOOL, get hint() { return t('search.meta.ischildHint') }, example: 'ischild:true', group: 'Relations' },
  { key: 'isparent', get label() { return t('search.meta.isparent') }, kind: 'bool', values: BOOL, get hint() { return t('search.meta.isparentHint') }, example: 'isparent:true', group: 'Relations' },
  { key: 'inpool', get label() { return t('search.meta.inpool') }, kind: 'bool', values: BOOL, get hint() { return t('search.meta.inpoolHint') }, example: 'inpool:true', group: 'Relations' },
  { key: 'status', get label() { return t('search.meta.status') }, kind: 'enum', values: STATUS_VALUES, get hint() { return t('search.meta.statusHint') }, example: 'status:pending', group: 'Status' },
  { key: 'ratinglocked', get label() { return t('search.meta.ratinglocked') }, kind: 'bool', values: BOOL, hint: '', example: 'ratinglocked:true', group: 'Status' },
  { key: 'notelocked', get label() { return t('search.meta.notelocked') }, kind: 'bool', values: BOOL, hint: '', example: 'notelocked:true', group: 'Status' },
  { key: 'source', get label() { return t('search.meta.source') }, kind: 'text', get hint() { return t('search.meta.sourceHint') }, example: 'source:*twitter*', values: [{ value: 'none', get label() { return t('search.meta.sourceNone') } }], group: 'Text' },
  { key: 'hassource', get label() { return t('search.meta.hassource') }, kind: 'bool', values: BOOL, hint: '', example: 'hassource:false', group: 'Text' },
  { key: 'description', get label() { return t('search.meta.description') }, kind: 'text', get hint() { return t('search.meta.descriptionHint') }, example: 'description:comic', group: 'Text' },
  { key: 'hasdescription', get label() { return t('search.meta.hasdescription') }, kind: 'bool', values: BOOL, hint: '', example: 'hasdescription:true', group: 'Text' },
  { key: 'note', get label() { return t('search.meta.note') }, kind: 'text', get hint() { return t('search.meta.noteHint') }, example: 'note:hello', group: 'Text' },
  { key: 'delreason', get label() { return t('search.meta.delreason') }, kind: 'text', get hint() { return t('search.meta.delreasonHint') }, example: 'delreason:*duplicate*', group: 'Text' },
]

/** A group's heading (the assistant's syntax help). */
export const META_GROUP_LABEL: Record<MetaTag['group'], string> = {
  get Sort() { return t('search.metaGroup.sort') },
  get Content() { return t('search.metaGroup.content') },
  get Counts() { return t('search.metaGroup.counts') },
  get File() { return t('search.metaGroup.file') },
  get People() { return t('search.metaGroup.people') },
  get Relations() { return t('search.metaGroup.relations') },
  get Status() { return t('search.metaGroup.status') },
  get Text() { return t('search.metaGroup.text') },
  get Other() { return t('search.metaGroup.other') },
}

export const META_BY_KEY: Map<string, MetaTag> = new Map()
for (const m of METATAGS) {
  META_BY_KEY.set(m.key, m)
  for (const a of m.aliases ?? []) META_BY_KEY.set(a, m)
}

export const MAX_TAGS = 40

/** File-type groups the assistant offers, and the formats each covers. */
export const MEDIA_GROUPS: { key: 'image' | 'animated' | 'video' | 'flash'; label: string; types: string[] }[] = [
  { key: 'image', get label() { return t('search.media.image') }, types: ['jpg', 'png', 'webp'] },
  { key: 'animated', get label() { return t('search.media.animated') }, types: ['gif'] },
  { key: 'video', get label() { return t('search.media.video') }, types: ['webm', 'mp4'] },
  { key: 'flash', get label() { return t('search.media.flash') }, types: ['swf'] },
]
