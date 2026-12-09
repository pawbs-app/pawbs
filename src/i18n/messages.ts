/* Messages without Vue: their types, numbers picked by plural rules, placeholders filled. Shared by
   the app (./index.ts) and the disguises' pages (./decoy.ts). */
import { pseudoize } from './pseudo'

export type Plural = {
  readonly zero?: string
  readonly one?: string
  readonly two?: string
  readonly few?: string
  readonly many?: string
  readonly other: string
} & { readonly [exact: `=${number}`]: string | undefined }
export type Message = string | Plural
export type Catalog = { readonly [key: string]: Message }

/** Another language's catalog for English catalog E: E's keys only, a plain message where E has one (its
    calls pass no number), forms by number where E has them or where the language needs them. A key left
    out falls back to English. */
export type Translation<E> = { readonly [K in keyof E]?: E[K] extends string ? string : Message }

/** The placeholders of a message: `{name}` → 'name'; a message that varies with a number takes `count` too. */
type Names<S> = S extends `${string}{${infer P}}${infer R}` ? P | Names<R> : never
type ParamsOf<M> = M extends string ? Names<M> : M extends Plural ? Names<M[keyof M] & string> | 'count' : never
type Args<C, K extends keyof C> = [ParamsOf<C[K]>] extends [never] ? [] : [params: { [P in ParamsOf<C[K]>]: string | number }]
/** A message by key, its placeholders filled; the keys and parameters of catalogs C are checked. */
export type Translate<C> = <K extends keyof C & string>(key: K, ...params: Args<C, K>) => string
/** A message as written, placeholders and all, for <T>. */
export type Raw<C> = <K extends keyof C & string>(key: K) => Message

/** Development only: `?pseudo` in the address shows every message accented and in ⟦brackets⟧, to
    find text that is not a message yet. */
const pseudo = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).has('pseudo')

const rules = new Map<string, Intl.PluralRules>()

function pick(lang: string, m: Plural, n: number): string {
  const exact = m[`=${n}`]
  if (exact !== undefined) return exact
  let r = rules.get(lang)
  if (!r) rules.set(lang, (r = new Intl.PluralRules(lang)))
  return m[r.select(n) as keyof Plural & string] ?? m.other
}

/** The message's text in language `lang`, the number picked, placeholders still in. */
export function resolveIn(lang: string, m: Message, params?: Record<string, unknown>): string {
  const s = typeof m === 'string' ? m : pick(lang, m, Number(params?.count))
  return pseudo ? pseudoize(s) : s
}

/** Fills the placeholders given; others stay as they are. */
export function fill(s: string, params?: Record<string, unknown>): string {
  if (!params) return s
  return s.replace(/\{(\w+)\}/g, (all, name: string) => (name in params ? String(params[name]) : all))
}
