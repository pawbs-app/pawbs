/* The catalogs of the Settings page, loaded with it: `import { t } from '@/i18n/settings'` in what
   only Settings shows gives the core messages and these. */
import { addCatalogs, anyRaw, anyT, type Raw, type Translate } from '.'
import type core from './en'
import settings from './en/settings'
import privacy from './en/privacy'

const catalogs = { ...settings, ...privacy }
await addCatalogs(catalogs, ['settings', 'privacy'])

type Catalogs = typeof core & typeof catalogs
export const t = anyT as Translate<Catalogs>
export const tr = anyRaw as Raw<Catalogs>
export { T } from './T'
