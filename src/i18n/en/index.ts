/* The core English catalogs, loaded at start. Each file's keys begin with its name. The others load
   with the pages that need them: settings.ts and privacy.ts (../settings.ts), lists.ts (../lists.ts),
   setup.ts (../setup.ts); decoy.ts is the disguises' own (../decoy.ts). */
import common from './common'
import shell from './shell'
import grid from './grid'
import viewer from './viewer'
import search from './search'
import pages from './pages'
import lock from './lock'

export default { ...common, ...shell, ...grid, ...viewer, ...search, ...pages, ...lock }
