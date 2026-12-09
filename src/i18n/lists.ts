/* The catalogs of the pages of pools, sets and collections and their dialogs, loaded with them: `import { t } from '@/i18n/lists'` in what only
   they show gives the core messages and these. */
import { addCatalogs, anyRaw, anyT, type Raw, type Translate } from '.'
import type core from './en'
import lists from './en/lists'

await addCatalogs(lists, ['lists'])

type Catalogs = typeof core & typeof lists
export const t = anyT as Translate<Catalogs>
export const tr = anyRaw as Raw<Catalogs>
export { T } from './T'
