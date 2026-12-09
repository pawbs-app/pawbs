/* Everything NgGallery keeps in this browser, as one object (backups, transfers between devices), and
   back. Restoring replaces: each key of the data is written, and every stored key the data does not
   have is removed, in the same batch (a few of this browser's own are kept, KEPT_HERE). */
import { allKeys, flush, freezeStorage, persistNow, readJson, removeKey, storageBackend, writeJson } from '@/stores/persist'
import { t } from '@/i18n'

export function collectData(): Record<string, unknown> {
  flush()
  const data: Record<string, unknown> = {}
  for (const k of allKeys()) data[k] = readJson(k, null)
  return data
}

/** Store everything in `data`; resolves once it is on disk (so a reload right after keeps it) and
    rejects when it could not be stored. The page must reload afterwards: from here on nothing else is
    written, so that what its stores still hold cannot land over the new data. */
export async function writeData(data: Record<string, unknown>): Promise<void> {
  if (storageBackend() === 'unavailable') throw new Error(t('shell.storage.unavailable'))
  // Changes still waiting first: written after, they would replace what is stored here.
  flush()
  // What these keys hold now, to put back if the new data cannot be stored: the page then stays, and
  // must go on showing, saving and exporting what it had, not a backup it said it could not take.
  const before = new Map<string, unknown>()
  const undo = () => {
    for (const [k, old] of before) {
      if (old === undefined) removeKey(k)
      else writeJson(k, old)
    }
  }
  const written = new Set<string>()
  for (const [k, v] of Object.entries(withBlacklistMemory(data))) {
    if (k === 'media-hosts' || v === undefined || !storable(k)) continue
    before.set(k, readJson<unknown>(k, undefined))
    written.add(k)
    if (!writeJson(k, v)) {
      undo()
      throw new Error(t('shell.backup.notStored'))
    }
  }
  // A replace, as the dialogs say: what the data does not have goes. Overlaid, a collection made
  // here stayed after restoring a backup without collections, keys of sites removed since went into
  // every later backup, and sync memories of another account were read against the new data.
  for (const k of allKeys()) {
    if (written.has(k) || KEPT_HERE.has(k)) continue
    before.set(k, readJson<unknown>(k, undefined))
    removeKey(k)
  }
  // (Frozen as soon as the write is on its way, not once it has ended: a store changing meanwhile
  // would be written after it.)
  const stored = persistNow()
  freezeStorage()
  try {
    await stored
  } catch (e) {
    freezeStorage(false) // not stored: the page stays, and goes on saving
    undo()
    throw e
  }
}

/** This browser's own records, not data: kept when the data replacing the rest does not have them. */
const KEPT_HERE = new Set(['cors', 'backup:last', 'backup:since', 'backup:snoozed'])

/** The blacklist's sync memory (services/blacklistSync: the account's list and this one as they were at
    the last sync) holds only with the blacklist it was taken with. Data can bring one without the
    other: a device whose blacklist was never set sends no blacklist, and this browser would keep its
    own rules under the other device's memory, which the daily sync then reads as rules added here and
    sends to the account. When the two would not match, the memory is forgotten: the next start
    compares this blacklist with the account as at a sign-in, which never sends anything. */
function withBlacklistMemory(data: Record<string, unknown>): Record<string, unknown> {
  const text = data.blacklist !== undefined ? data.blacklist : readJson<string>('blacklist', '')
  const memory = (data['blacklist:synced'] !== undefined ? data['blacklist:synced'] : readJson<unknown>('blacklist:synced', null)) as { here?: unknown } | null
  if (!memory || memory.here === text) return data
  return { ...data, 'blacklist:synced': null, 'blacklist:compared': [] }
}

/** A key as this app names what it stores: a short name of letters, digits and a few signs. A file
    or a transfer made elsewhere can hold anything else; that is left out. */
function storable(key: string): boolean {
  return /^[A-Za-z0-9][\w:.+~-]{0,127}$/.test(key)
}

/** The sites this app is made for: any other address in incoming data is pointed out before use. */
const KNOWN_HOSTS = ['e621.net', 'e926.net']

/** The hosts of the sites in `data`, as text (an address that is not one is shown as it is). */
function siteHosts(data: Record<string, unknown>): string[] {
  const list = Array.isArray(data.sites) ? data.sites : []
  const hosts = list.map((s) => {
    const url = s && typeof s === 'object' && typeof (s as { url?: unknown }).url === 'string' ? (s as { url: string }).url.trim() : ''
    try {
      return new URL(url).host.replace(/^www\./, '')
    } catch {
      return url.slice(0, 80)
    }
  })
  return [...new Set(hosts.filter(Boolean))]
}

/** What to show before replacing anything: a few counts (sites, favourites, follows, saved pools and
    sets, collections) and where the sites are, those other than e621 and e926 apart. */
export function summarize(data: Record<string, unknown>): { sites: number; favourites: number; follows: number; pools: number; sets: number; collections: number; hosts: string[]; otherHosts: string[] } {
  const len = (v: unknown) => (Array.isArray(v) ? v.length : 0)
  const sum = (prefix: string) => Object.entries(data).reduce((n, [k, v]) => (k.startsWith(prefix) ? n + len(v) : n), 0)
  const hosts = siteHosts(data)
  return {
    sites: len(data.sites),
    favourites: sum('fav:'),
    follows: sum('follows:'),
    pools: sum('pool-library:'),
    sets: sum('set-library:'),
    collections: sum('collections:'),
    hosts,
    otherHosts: hosts.filter((h) => !KNOWN_HOSTS.includes(h)),
  }
}
