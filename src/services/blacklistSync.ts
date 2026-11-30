/* pawbs's blacklist and the signed-in account's own (the site's setting, `blacklisted_tags`).

   When an account signs in (first setup, an account saved for a site, or once for an account that
   was signed in before this existed): the account's blacklist is copied over when pawbs has none;
   when both have one and they differ, the difference is kept (stores/blacklist: conflict) and
   Settings asks which to use (components/BlacklistNotice). Settings › Blacklist can pull, push or
   merge at any time (components/BlacklistSync).

   Kept in step afterwards (on by default, Settings › Blacklist): once a day, what changed on each
   side since the last sync (both lists are remembered then) is looked at. Rules added on one side are
   added to the other. Rules removed on one side are never removed from the other by this: the
   difference is pointed out instead (the same notice), and the account's blacklist only ever loses
   rules through Push. The lists remembered then move on, so a difference already settled is not
   pointed out again.

   Lines are compared as rules: surrounding and repeated spaces, case and order do not matter. */
import { getUser, guestBlacklist, setAccountBlacklist } from '@/api/endpoints'
import { useBlacklist } from '@/stores/blacklist'
import { useSites } from '@/stores/sites'
import { useUi } from '@/stores/ui'

/** e621's default blacklist for visitors without an account (e926's is the same), as the site gave it
    on 2026-11-26: for when the site cannot be asked. */
const E621_GUEST_BLACKLIST = [
  '# Violence',
  'gore',
  'snuff',
  'rape',
  '# ABDL',
  'young -rating:s',
  'diaper -rating:s',
  '# Fetish',
  'feces',
  'urine',
  'fart_fetish',
  'realistic_feral rating:e',
  '# Controversial',
  'politics',
].join('\n')
const isE6 = (url: string) => /^https:\/\/(?:www\.)?e(?:621|926)\.net$/i.test(url.replace(/\/+$/, ''))

/** The blacklist the site gives visitors without an account (the same as on its own pages); e621's
    and e926's copy here when the site cannot be asked; null for a site that gives none. */
export async function siteGuestBlacklist(url: string): Promise<string | null> {
  try {
    const t = await guestBlacklist(url)
    if (t != null) return t
  } catch {
    /* below */
  }
  return isE6(url) ? E621_GUEST_BLACKLIST : null
}
/** A guest starts with the site's own default blacklist, as the site's pages would apply it (only
    when pawbs's is still empty: nothing of the person's is replaced). */
export async function applyGuestDefault(url: string): Promise<void> {
  const bl = useBlacklist()
  if (linesOf(bl.text).length) return
  const t = await siteGuestBlacklist(url)
  if (!t || linesOf(bl.text).length) return
  bl.text = t
  useUi().toast('The site’s default blacklist is on, as on its own pages: Settings › Blacklist to change it', { ms: 7000 })
}

/** The rules of a blacklist, one per non-empty line. */
export function linesOf(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
}
const norm = (l: string) => l.replace(/\s+/g, ' ').toLowerCase()

export interface BlacklistDiff {
  /** Rules only pawbs has. */
  onlyHere: string[]
  /** Rules only the account has. */
  onlyThere: string[]
}
export function diffBlacklists(here: string, there: string): BlacklistDiff {
  const a = linesOf(here)
  const b = linesOf(there)
  const inA = new Set(a.map(norm))
  const inB = new Set(b.map(norm))
  return { onlyHere: a.filter((l) => !inB.has(norm(l))), onlyThere: b.filter((l) => !inA.has(norm(l))) }
}
export const sameBlacklist = (d: BlacklistDiff) => !d.onlyHere.length && !d.onlyThere.length
/** pawbs's rules as they are, then the account's that pawbs lacks. */
export function mergeBlacklists(here: string, there: string): string {
  const { onlyThere } = diffBlacklists(here, there)
  return [...linesOf(here), ...onlyThere].join('\n')
}

/** `a` without the rules also in any of `others` (compared as rules), in `a`'s order. */
function minus(a: string[], ...others: string[][]): string[] {
  const out = new Set(others.flat().map(norm))
  return a.filter((l) => !out.has(norm(l)))
}
const within = (a: string[], b: string[]) => {
  const inB = new Set(b.map(norm))
  return a.filter((l) => inB.has(norm(l)))
}

/** The active site's account, or null for a guest. */
function account() {
  const s = useSites().active
  return s?.username && s.apiKey ? s : null
}
const accountKey = (s: { url: string; username: string }) => `${s.url}|${s.username.toLowerCase()}`

/* The site or the account can change while a request is out (e621 ↔ e926, another account signed
   in): what was read for one is never written to the other. A read carries the account it was for
   (`key`); a write, or anything kept from it, checks it is still the one in use. */
const CHANGED = 'The site or account changed meanwhile: nothing was sent.'
const stillOn = (key: string) => {
  const s = account()
  return !!s && accountKey(s) === key
}

/** The account's blacklist, read now. */
export async function readAccountBlacklist(): Promise<{ userId: number; text: string; key: string }> {
  const s = account()
  if (!s) throw new Error('No account is signed in on this site.')
  const key = accountKey(s)
  const user = await getUser(s.username)
  if (!stillOn(key)) throw new Error(CHANGED)
  if (!user) throw new Error('The site did not return the account.')
  // No blacklist in the answer is not an empty one: read as empty, the compare said every rule here
  // was missing there, and Push replaced the account's list without the confirmation it shows when
  // rules would go.
  if (user.blacklistedTags == null) throw new Error('The site did not give the account’s blacklist: it could not be read.')
  return { userId: user.id, text: user.blacklistedTags, key }
}
/** Replace the account's blacklist with this text (`key`: the account it was read for). */
export async function writeAccountBlacklist(userId: number, text: string, key: string): Promise<void> {
  if (!stillOn(key)) throw new Error(CHANGED)
  await setAccountBlacklist(userId, text)
  if (stillOn(key)) clearConflict()
}

/** Both lists as they are now, settled: what changes from here on is found against them. */
export function rememberSynced(accountText: string): void {
  const s = account()
  if (!s) return
  const bl = useBlacklist()
  bl.synced = { key: accountKey(s), account: accountText, here: bl.text, at: Date.now() }
}

const DAY = 24 * 60 * 60_000
/** Keep pawbs's blacklist and the account's in step (see the top of this file): at most once a day
    unless `force`. Quietly does nothing without an account, offline, or with it turned off. */
export async function keepBlacklistInStep(opts: { force?: boolean } = {}): Promise<void> {
  const s = account()
  const bl = useBlacklist()
  if (!s || !bl.auto) return
  const key = accountKey(s)
  const snap = bl.synced?.key === key ? bl.synced : null
  if (!snap) {
    // Never synced with this account yet: compared as at a sign-in (or, already compared before this
    // existed and nothing left to choose, taken as settled).
    if (!bl.compared.includes(key)) return compareWithAccount()
    if (bl.conflict) return
    try {
      rememberSynced((await readAccountBlacklist()).text)
    } catch {
      /* next time */
    }
    return
  }
  if (!opts.force && Date.now() - snap.at < DAY) return
  let acc: { userId: number; text: string; key: string }
  try {
    acc = await readAccountBlacklist()
  } catch {
    return
  }
  if (acc.key !== key) return // (another account by then: its own turn comes)
  const A0 = linesOf(snap.account)
  const H0 = linesOf(snap.here)
  const A = linesOf(acc.text)
  const H = linesOf(bl.text)
  const addedThere = minus(A, A0, H)
  const addedHere = minus(H, H0, A)
  const removedThere = within(minus(A0, A), H)
  const removedHere = within(minus(H0, H), A)
  let accountText = acc.text
  try {
    if (addedHere.length) {
      accountText = [...A, ...addedHere].join('\n')
      await writeAccountBlacklist(acc.userId, accountText, key)
    }
  } catch {
    return // not saved to the account: tried again next time, nothing remembered
  }
  if (!stillOn(key)) return
  if (addedThere.length) bl.text = [...H, ...addedThere].join('\n')
  if (removedThere.length || removedHere.length) bl.conflict = { site: s.url, siteName: s.name, user: s.username, userId: acc.userId, account: accountText }
  rememberSynced(accountText)
  const moved = [addedThere.length && `${addedThere.length} from your ${s.name} account added here`, addedHere.length && `${addedHere.length} added to the account`].filter(Boolean)
  if (moved.length) useUi().toast(`Blacklist kept in step: ${moved.join(', ')}`, { tone: 'ok', ms: 6000 })
}

function clearConflict() {
  const bl = useBlacklist()
  const s = account()
  if (bl.conflict && (!s || accountKey({ url: bl.conflict.site, username: bl.conflict.user }) === accountKey(s))) bl.conflict = null
}

/**
 * Compare pawbs's blacklist with the signed-in account's: copy it over when pawbs has none, note
 * the difference when both have rules. Once per account unless `force` (a sign-in). `known`: the
 * account as just read (first setup), to spare a request.
 */
export async function compareWithAccount(opts: { force?: boolean; known?: { userId: number; text: string } } = {}): Promise<void> {
  const s = account()
  if (!s) return
  const bl = useBlacklist()
  const key = accountKey(s)
  if (!opts.force && bl.compared.includes(key)) return
  let acc = opts.known
  if (!acc) {
    try {
      acc = await readAccountBlacklist()
    } catch {
      return // not now (offline, the site down): asked again at the next start
    }
  }
  if (!stillOn(key)) return
  bl.compared = [...bl.compared.filter((k) => k !== key), key]
  const accountRules = linesOf(acc.text)
  if (!accountRules.length) {
    clearConflict()
    return rememberSynced(acc.text)
  }
  if (!linesOf(bl.text).length) {
    bl.text = accountRules.join('\n')
    clearConflict()
    rememberSynced(acc.text)
    useUi().toast(`Blacklist copied from your ${s.name} account (${accountRules.length} rule${accountRules.length === 1 ? '' : 's'})`, { tone: 'ok', ms: 6000 })
    return
  }
  if (sameBlacklist(diffBlacklists(bl.text, acc.text))) {
    clearConflict()
    return rememberSynced(acc.text)
  }
  bl.conflict = { site: s.url, siteName: s.name, user: s.username, userId: acc.userId, account: acc.text }
  rememberSynced(acc.text)
}

/** Settle a noted difference: use the account's rules, keep pawbs's, or merge both into pawbs. */
export function resolveConflict(choice: 'account' | 'pawbs' | 'merge'): void {
  const bl = useBlacklist()
  const c = bl.conflict
  if (!c) return
  const before = bl.text
  if (choice === 'account') bl.text = linesOf(c.account).join('\n')
  else if (choice === 'merge') bl.text = mergeBlacklists(bl.text, c.account)
  bl.conflict = null
  rememberSynced(c.account)
  const ui = useUi()
  if (choice === 'pawbs') ui.toast('Kept pawbs’s blacklist', { tone: 'ok' })
  else
    ui.toast(choice === 'account' ? 'Now using the account’s blacklist' : 'Blacklists merged', {
      tone: 'ok',
      action: { label: 'Undo', run: () => ((bl.text = before), (bl.conflict = c)) },
    })
}
