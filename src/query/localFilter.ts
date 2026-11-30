/* Filtering a list kept in this browser (favourites, collections) with the search language's simple
   form: tags, -tags, wildcards, rating:, type:, and post numbers. */
import type { Post } from '@/api/types'
import { tokenize } from './syntax'

export function filterLocal(posts: Post[], text: string): Post[] {
  const toks = tokenize(text)
  if (!toks.length) return posts
  // Wildcards made into patterns once per filter, not once per post.
  const patterns = new Map(toks.filter((t) => t.kind === 'tag' && t.wildcard).map((t) => [t, new RegExp('^' + t.name.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$')]))
  // (Tag sets only for plain tags; a post's are made at most once.)
  const plain = toks.some((t) => t.kind === 'tag' && !t.wildcard)
  return posts.filter((p) => {
    const tags = plain ? new Set(p.tags) : null
    return toks.every((t) => {
      let hit: boolean
      if (t.kind === 'meta' && t.name === 'rating') hit = p.rating === t.value.charAt(0).toLowerCase()
      else if (t.kind === 'meta' && t.name === 'type') hit = p.ext === t.value.toLowerCase()
      else if (t.kind === 'tag' && t.wildcard) {
        const re = patterns.get(t)!
        hit = p.tags.some((x) => re.test(x))
      } else hit = !!tags?.has(t.name) || String(p.id) === t.name
      return t.prefix === '-' ? !hit : hit
    })
  })
}

export type LocalSort = 'added' | 'added_asc' | 'id' | 'score'

/** A list kept newest-added first, in the order asked for. */
export function sortLocal(posts: Post[], sort: LocalSort): Post[] {
  if (sort === 'added_asc') return [...posts].reverse()
  if (sort === 'id') return [...posts].sort((a, b) => b.id - a.id)
  if (sort === 'score') return [...posts].sort((a, b) => b.score.total - a.score.total)
  return posts
}
