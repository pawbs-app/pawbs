/* The catalogs of setting up a device and receiving data (Set up, Receive, transfers,
   encrypted backups), loaded with them: `import { t } from '@/i18n/setup'` in what only
   they show gives the core messages and these. */
import { addCatalogs, anyRaw, anyT, type Raw, type Translate } from '.'
import type core from './en'
import setup from './en/setup'

await addCatalogs(setup, ['setup'])

type Catalogs = typeof core & typeof setup
export const t = anyT as Translate<Catalogs>
export const tr = anyRaw as Raw<Catalogs>
export { T } from './T'
