/* Compact copies of posts for localStorage (favourites, history). Long URLs share their host, so they
   are stored relative to the original file's folder when possible. */
import { markRaw } from 'vue'
import type { Post, VideoSource } from './types'
import { cleanExt, kindOf } from './normalize'

export interface Snapshot {
  i: number // id
  m: string // md5
  x: string // ext
  w: number
  h: number
  z: number // size
  d: number | null // duration
  r: string // rating
  f: string | null // file url
  s: string | null // sample url
  sw: number
  sh: number
  p: string | null // preview url
  pw: number
  ph: number
  v?: [string, number, number, string, string][] // url, w, h, type, label
  t?: string // tags, space separated
  c?: Record<string, number> // tag categories when known
  sc: number // score
  fc: number // favs
  ca: string // created at
  a?: number // added at (favourites)
  pl?: number[] // pools, when in any
}

export function toSnapshot(p: Post, withTags = true): Snapshot {
  const s: Snapshot = {
    i: p.id,
    m: p.md5,
    x: p.ext,
    w: p.width,
    h: p.height,
    z: p.size,
    d: p.duration,
    r: p.rating,
    f: p.fileUrl,
    s: p.sampleUrl,
    sw: p.sampleWidth,
    sh: p.sampleHeight,
    p: p.previewUrl,
    pw: p.previewWidth,
    ph: p.previewHeight,
    sc: p.score.total,
    fc: p.favCount,
    ca: p.createdAt,
  }
  if (p.videos.length) s.v = p.videos.map((v) => [v.url, v.width, v.height, v.type, v.label])
  if (p.pools?.length) s.pl = p.pools
  if (withTags) s.t = p.tags.join(' ')
  if (withTags && p.tagCategories) s.c = p.tagCategories
  return s
}

/** Whether a copy holds any picture or video address (none: withheld from guests, deleted, purged). */
export const snapshotHasFiles = (s: Snapshot) => !!(s.f || s.s || s.p || s.v?.length)
export const postHasFiles = (p: Post) => !!(p.fileUrl || p.sampleUrl || p.previewUrl || p.videos.length)

/** A fresh copy of a post over a stored one. The site answers without files when it withholds a post
    from guests or once it is deleted: the stored addresses are kept then, never traded for none (the
    entry would lose its picture for good). Tags are kept when the fresh copy has none (history copies
    leave them out). The date it was added stays. */
export function mergeSnapshot(old: Snapshot, next: Snapshot): Snapshot {
  const out: Snapshot = { ...next }
  if (old.a !== undefined) out.a = old.a
  if (!snapshotHasFiles(next) && snapshotHasFiles(old)) {
    const { m, x, w, h, z, d, f, s, sw, sh, p, pw, ph, v } = old
    Object.assign(out, { m, x, w, h, z, d, f, s, sw, sh, p, pw, ph })
    if (v) out.v = v
    else delete out.v
  }
  if (out.t === undefined && old.t !== undefined) {
    out.t = old.t
    if (old.c) out.c = old.c
  }
  return out
}

/** Same content, whatever the order of the fields (copies from backups and older versions). */
export function sameSnapshot(a: Snapshot, b: Snapshot): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]) as Set<keyof Snapshot>
  for (const k of keys) if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) return false
  return true
}

/** A fresh post that came without files, given the stored copy's files (see mergeSnapshot). */
export function withStoredFiles(fresh: Post, stored: Post): Post {
  if (postHasFiles(fresh) || !postHasFiles(stored)) return fresh
  return markRaw({
    ...fresh,
    md5: stored.md5 || fresh.md5,
    ext: stored.ext,
    kind: stored.kind,
    size: stored.size,
    width: stored.width,
    height: stored.height,
    duration: stored.duration,
    fileUrl: stored.fileUrl,
    sampleUrl: stored.sampleUrl,
    sampleAltUrl: stored.sampleAltUrl,
    sampleWidth: stored.sampleWidth,
    sampleHeight: stored.sampleHeight,
    previewUrl: stored.previewUrl,
    previewAltUrl: stored.previewAltUrl,
    previewWidth: stored.previewWidth,
    previewHeight: stored.previewHeight,
    videos: stored.videos,
  })
}

export function fromSnapshot(s: Snapshot): Post {
  // Stored copies come back from this browser's storage, but also from backup files and other
  // devices: addresses are web addresses or nothing (they become links and downloads), lists are lists.
  // The parsed address, not the text as stored: a line break in it would not survive (link lists
  // hold one address per line).
  const web = (u: unknown): string | null => {
    if (typeof u !== 'string' || !/^https?:\/\//i.test(u)) return null
    try {
      return new URL(u).href
    } catch {
      return null
    }
  }
  const videos: VideoSource[] = (Array.isArray(s.v) ? s.v : [])
    .filter((v) => Array.isArray(v) && !!web(v[0]))
    .map(([url, width, height, type, label]) => ({ url: web(url) as string, width: Number(width) || 0, height: Number(height) || 0, type: String(type ?? ''), label: String(label ?? ''), size: null }))
  // The extension ends file names: a plain one, or the one of the file's address (see cleanExt).
  const ext = cleanExt(s.x, web(s.f))
  const known = kindOf(ext)
  const kind = known === 'unknown' ? 'image' : known
  return markRaw({
    id: s.i,
    createdAt: s.ca,
    md5: s.m,
    ext,
    size: s.z,
    width: s.w,
    height: s.h,
    duration: s.d,
    kind,
    fileUrl: web(s.f),
    sampleUrl: web(s.s),
    sampleAltUrl: null,
    sampleWidth: s.sw,
    sampleHeight: s.sh,
    previewUrl: web(s.p),
    previewAltUrl: null,
    previewWidth: s.pw,
    previewHeight: s.ph,
    videos,
    score: { up: 0, down: 0, total: s.sc },
    favCount: s.fc,
    isFavorited: false,
    vote: 0,
    commentCount: 0,
    rating: (s.r as Post['rating']) ?? 's',
    tags: typeof s.t === 'string' ? s.t.split(' ').filter(Boolean) : [],
    tagCategories: s.c && typeof s.c === 'object' ? s.c : null,
    sources: [],
    description: '',
    uploaderId: null,
    uploaderName: null,
    pools: Array.isArray(s.pl) ? s.pl : [],
    parentId: null,
    children: [],
    hasNotes: false,
    deleted: false,
    pending: false,
    flagged: false,
    partial: true,
  } satisfies Post)
}
