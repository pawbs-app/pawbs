import { t } from '@/i18n'

export { formatBytes } from '@/services/download'

export function formatDuration(sec: number | null | undefined): string {
  if (sec == null || !Number.isFinite(sec)) return ''
  const s = Math.max(0, Math.round(sec))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const r = s % 60
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${m}:${String(r).padStart(2, '0')}`
}

export function formatTime(sec: number): string {
  if (!Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function formatCount(n: number): string {
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`
  if (Math.abs(n) >= 10_000) return `${Math.round(n / 1000)}k`
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}k`
  return String(n)
}

export function formatDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function relativeTime(iso: string | number): string {
  const at = typeof iso === 'number' ? iso : new Date(iso).getTime()
  if (!Number.isFinite(at)) return ''
  const diff = (Date.now() - at) / 1000
  if (diff < 60) return t('shell.time.justNow')
  if (diff < 3600) return t('shell.time.minutesAgo', { n: Math.floor(diff / 60) })
  if (diff < 86400) return t('shell.time.hoursAgo', { n: Math.floor(diff / 3600) })
  if (diff < 86400 * 30) return t('shell.time.daysAgo', { n: Math.floor(diff / 86400) })
  if (diff < 86400 * 365) return t('shell.time.monthsAgo', { n: Math.floor(diff / 86400 / 30) })
  return t('shell.time.yearsAgo', { n: (diff / 86400 / 365).toFixed(1) })
}

/** A rating's name (read when shown: the language may change). */
export const RATING_LABEL: Record<string, string> = {
  get s() {
    return t('shell.rating.s')
  },
  get q() {
    return t('shell.rating.q')
  },
  get e() {
    return t('shell.rating.e')
  },
}

export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
