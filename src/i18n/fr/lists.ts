/* French: the messages of en/lists.ts. */
import type english from '../en/lists'
import type { Translation } from '../messages'

/* Pools, sets and collections: their lists, their pages and the dialogs that edit them. */
export default {
  // Opening a pool or set: right-click menus of the lists, links to the site (PoolsView, SetsView, PoolView, SetView).
  'lists.open.open': 'Ouvrir',
  'lists.open.newTab': 'Ouvrir dans un nouvel onglet',
  // {site}: the site's name, as "e621".
  'lists.open.onSite': 'Ouvrir sur {site}',
  'lists.open.onTheSite': 'Ouvrir sur le site',

  // The library, pools or sets kept in this browser: bookmark buttons, menu entries, filter, empty state (PoolsView, SetsView).
  'lists.library.save': 'Enregistrer dans la bibliothèque',
  'lists.library.remove': 'Retirer de la bibliothèque',
  'lists.library.filter': 'Filtrer la bibliothèque',
  'lists.library.filterLabel': 'Filtrer la bibliothèque par nom',
  'lists.library.empty': 'Bibliothèque // vide',

  // Readouts under a name or in a page's head, their parts set apart by " // ": "12 posts // updated 3 d ago // private".
  // {n}: the number of posts (in bold in a page's head).
  'lists.readout.posts': { one: '{n} post', other: '{n} posts' },
  // {time}: how long ago, as "3 d ago".
  'lists.readout.updated': 'mis à jour {time}',
  'lists.readout.thisBrowser': 'ce navigateur',
  // A set's visibility (adjectives).
  'lists.visibility.public': 'public',
  'lists.visibility.private': 'privé',

  // Sort orders: options of a Sort menu (PoolsView, SetsView, CollectionView).
  'lists.sort.updated': 'Mis à jour récemment',
  'lists.sort.newest': 'Plus récents',
  'lists.sort.mostPosts': 'Le plus de posts',
  'lists.sort.name': 'Nom',
  'lists.sort.saved': 'Enregistrés récemment',
  'lists.sort.newPages': 'Nouvelles pages d’abord',
  'lists.sort.changed': 'Modifiées récemment',
  'lists.sort.added': 'Ajoutés récemment',
  'lists.sort.firstAdded': 'Ajoutés en premier',
  'lists.sort.newestPosts': 'Posts les plus récents',
  'lists.sort.score': 'Score',

  // Lists loaded from the site, while they load (PoolsView, SetsView).
  'lists.state.loading': 'Chargement',
  'lists.state.loadingMore': 'Chargement…',

  // Buttons that make a new set or collection (SetsView, AddToSetDialog).
  'lists.new.set': 'Nouveau set…',
  'lists.new.collection': 'Nouvelle collection…',

  // The account's own sets (SetsView, AddToSetDialog).
  'lists.mine.loading': 'Chargement de vos sets',

  // Head of a pool, set or collection page (PoolView, SetView, CollectionView).
  // A verb: opens the first post.
  'lists.head.read': 'Lire',
  'lists.head.saveLoaded': 'Enregistrer les posts chargés…',

  // Toasts after posts are put in or taken out of a collection or set, or one is deleted (AddToSetDialog, CollectionView, SetView, SetsView).
  'lists.toast.added': 'Ajouté à « {name} »',
  'lists.toast.addedMany': { one: '{count} post ajouté à « {name} »', other: '{count} posts ajoutés à « {name} »' },
  'lists.toast.removed': 'Retiré de « {name} »',
  'lists.toast.removedMany': { one: '{count} post retiré de « {name} »', other: '{count} posts retirés de « {name} »' },
  'lists.toast.collectionDeleted': 'Collection « {name} » supprimée',
  'lists.toast.setDeleted': 'Set « {name} » supprimé',
  'lists.toast.setSaved': 'Enregistré dans la bibliothèque de sets',
  'lists.toast.setRemoved': 'Retiré de la bibliothèque de sets',

  // The pools page (PoolsView): toasts, right-click menu, tabs, filters, layouts, the list.
  'lists.pools.saved': 'Enregistré dans la bibliothèque : {name}',
  'lists.pools.removed': 'Retiré de la bibliothèque : {name}',
  'lists.pools.copyLink': 'Copier le lien du pool',
  'lists.pools.linkCopied': 'Lien copié',
  'lists.pools.linkNotCopied': 'Impossible de copier le lien',
  'lists.pools.tab.browse': 'Parcourir',
  'lists.pools.tab.browseTitle': 'Les pools du site',
  'lists.pools.tab.library': 'Bibliothèque',
  // {n}: how many pools are saved.
  'lists.pools.tab.libraryCount': 'Bibliothèque {n}',
  'lists.pools.tab.libraryTitle': 'Pools enregistrés dans ce navigateur',
  // The site's categories of pools.
  'lists.pools.cat.all': 'Tous',
  'lists.pools.cat.series': 'Séries',
  'lists.pools.cat.collections': 'Collections',
  'lists.pools.layout.list': 'Liste',
  'lists.pools.layout.listTitle': 'Liste : petites couvertures',
  'lists.pools.layout.large': 'Grand format',
  'lists.pools.layout.largeTitle': 'Liste à grandes couvertures',
  'lists.pools.layout.grid': 'Grille',
  'lists.pools.layout.gridTitle': 'Grille de grandes couvertures',
  'lists.pools.title': 'Pools',
  'lists.pools.find': 'Rechercher un pool par nom',
  'lists.pools.findLabel': 'Nom du pool',
  'lists.pools.category': 'Catégorie',
  'lists.pools.sortLibrary': 'Trier la bibliothèque',
  'lists.pools.layout.label': 'Disposition',
  'lists.pools.offline': 'Le site n’a pas répondu : voici les copies enregistrées.',
  'lists.pools.newPages': { one: '{count} nouvelle page depuis votre dernière visite', other: '{count} nouvelles pages depuis votre dernière visite' },
  'lists.pools.firstPages': 'Premières pages',
  'lists.pools.ended': 'terminé',
  // How far it was read: page {page} of {total}.
  'lists.pools.read': 'lu {page}/{total}',
  'lists.pools.emptyLibrary': 'Enregistrez un pool avec son signet, ici ou sur sa page, pour le garder dans ce navigateur. Ses nouvelles pages s’affichent sous la forme +N.',
  'lists.pools.noSaved': 'Aucun pool enregistré',
  'lists.pools.noSavedNamed': 'Aucun pool enregistré ne contient « {name} » dans son nom.',
  'lists.pools.noSavedInCategory': 'Aucun pool enregistré dans cette catégorie.',
  'lists.pools.failed': 'Échec du chargement des pools',
  'lists.pools.none': 'Aucun pool',
  'lists.pools.noneNamed': 'Aucun pool ne contient « {name} » dans son nom.',
  'lists.pools.noneAtAll': 'Aucun pool.',
  'lists.pools.more': 'Charger plus de pools',

  // A pool's page (PoolView).
  'lists.pool.notFound': 'Ce pool n’existe pas.',
  'lists.pool.saved': 'Enregistré dans la bibliothèque de pools',
  'lists.pool.removed': 'Retiré de la bibliothèque de pools',
  // How to read a pool: its pages as a grid, or one under the other (the two modes' names).
  'lists.pool.reader.pages': 'Pages',
  'lists.pool.reader.pagesTitle': 'Pages en grille',
  'lists.pool.reader.scroll': 'Défilement',
  'lists.pool.reader.scrollTitle': 'Pages les unes sous les autres, à faire défiler',
  'lists.pool.unavailable': 'Pool // indisponible',
  'lists.pool.all': 'Tous les pools',
  'lists.pool.continueTitle': 'Reprendre là où vous en étiez : page {page} sur {total}',
  'lists.pool.continue': 'Reprendre',
  // Short for "page {page}".
  'lists.pool.pageShort': 'p. {page}',
  'lists.pool.readFromStart': 'Lire depuis la première page',
  'lists.pool.fromStart': 'Depuis le début',
  'lists.pool.reader.label': 'Lecture',
  'lists.pool.unsave': 'Retirer de la bibliothèque de pools',
  'lists.pool.save': 'Enregistrer dans la bibliothèque de pools',
  'lists.pool.addLoaded': 'Ajouter les pages chargées à une collection…',
  'lists.pool.hidden': {
    one: '{count} de ses pages n’est pas affichée : masquée pour les invités ou par ce site, ou filtrée (Flash).',
    other: '{count} de ses pages ne sont pas affichées : masquées pour les invités ou par ce site, ou filtrées (Flash).',
  },
  'lists.pool.empty': 'Pool vide',
  'lists.pool.loading': 'Chargement du pool',

  // The sets page (SetsView): collections, public sets, the library, the account's own sets.
  'lists.sets.tab.collections': 'Collections',
  'lists.sets.tab.collectionsTitle': 'Listes gardées dans ce navigateur, aucun compte requis',
  'lists.sets.tab.browse': 'Parcourir',
  'lists.sets.tab.browseTitle': 'Sets publics du site',
  'lists.sets.tab.library': 'Bibliothèque',
  'lists.sets.tab.libraryTitle': 'Sets gardés dans ce navigateur',
  'lists.sets.tab.mine': 'Vos sets',
  'lists.sets.tab.mineTitle': 'Les sets du compte',
  'lists.sets.edit': 'Modifier…',
  // {query}: the search, as "set:my_set".
  'lists.sets.search': 'Rechercher {query}',
  'lists.sets.title': 'Sets',
  'lists.sets.filterColls': 'Filtrer les collections',
  'lists.sets.filterCollsLabel': 'Filtrer les collections par nom',
  'lists.sets.sortColls': 'Trier les collections',
  'lists.sets.find': 'Rechercher un set par nom',
  'lists.sets.findLabel': 'Nom du set',
  'lists.sets.collPosts': { one: '{count} post', other: '{count} posts' },
  'lists.sets.noColl': 'Aucune collection',
  'lists.sets.noCollNamed': 'Aucune collection ne contient « {name} » dans son nom.',
  'lists.sets.noColls': 'Collections // aucune pour l’instant',
  'lists.sets.noCollsMessage': 'Les collections sont des listes de posts gardées dans ce navigateur, sans compte : créez-en une ici ou depuis n’importe quel post (clic droit ou appui long › Ajouter à une collection…), ou rangez-y tous les posts d’une page avec son bouton collection.',
  'lists.sets.accountNeeded': 'Vos sets // compte requis',
  'lists.sets.accountNeededMessage': 'Les sets se créent et se remplissent avec un compte sur le site. Ajoutez votre nom d’utilisateur et votre clé API pour ce site dans Paramètres › Sites et compte ; vous pouvez quand même parcourir les sets des autres et les garder dans la bibliothèque.',
  'lists.sets.toSites': 'Paramètres › Sites et compte',
  'lists.sets.failed': 'Échec du chargement des sets',
  'lists.sets.none': 'Aucun set',
  'lists.sets.noneNamed': 'Aucun set ne contient « {name} » dans son nom.',
  'lists.sets.noneAtAll': 'Aucun set.',
  'lists.sets.more': 'Charger plus de sets',
  'lists.sets.emptyLibrary': 'Gardez un set avec son signet, ici ou sur sa page : il reste dans ce navigateur, avec ou sans compte.',
  'lists.sets.noSaved': 'Aucun set enregistré',
  'lists.sets.noSavedNamed': 'Aucun set enregistré ne contient « {name} » dans son nom.',
  'lists.sets.mineFailed': 'Échec du chargement de vos sets',
  'lists.sets.noMine': 'Aucun set pour l’instant',
  'lists.sets.noMineMessage': 'Créez-en un avec « Nouveau set… », ou depuis n’importe quel post : clic droit › Ajouter à une collection ou à un set… (ou, pour tous les posts d’une page, son bouton « Ajouter à… »).',

  // A set's page (SetView).
  'lists.set.notFound': 'Ce set n’existe pas, ou il est privé.',
  'lists.set.saved': 'Set enregistré',
  'lists.set.removeOne': 'Retirer de ce set',
  'lists.set.removeSelected': 'Retirer les posts sélectionnés de ce set',
  'lists.set.unavailable': 'Set // indisponible',
  'lists.set.all': 'Tous les sets',
  'lists.set.unsave': 'Retirer de la bibliothèque de sets',
  'lists.set.save': 'Enregistrer dans la bibliothèque de sets',
  'lists.set.edit': 'Modifier le set…',
  'lists.set.delete': 'Supprimer le set…',
  'lists.set.addLoaded': 'Ajouter les posts chargés à une collection…',
  'lists.set.hidden': {
    one: '{count} de ses posts n’est pas affiché : masqué pour les invités ou par ce site, ou filtré (filtre par défaut, Flash).',
    other: '{count} de ses posts ne sont pas affichés : masqués pour les invités ou par ce site, ou filtrés (filtre par défaut, Flash).',
  },
  'lists.set.empty': 'Set vide',
  'lists.set.deleteTitle': 'Supprimer le set',
  'lists.set.deleteConfirm': {
    one: 'Supprimer le set « {name} » ({count} post) de votre compte ? Les posts restent sur le site ; seul le set disparaît. Cette action est irréversible.',
    other: 'Supprimer le set « {name} » ({count} posts) de votre compte ? Les posts restent sur le site ; seul le set disparaît. Cette action est irréversible.',
  },
  'lists.set.deleting': 'Suppression…',
  'lists.set.loading': 'Chargement du set',

  // A collection's page (CollectionView).
  'lists.collection.removeOne': 'Retirer de cette collection',
  'lists.collection.removeSelected': 'Retirer les posts sélectionnés de cette collection',
  'lists.collection.all': 'Toutes les collections',
  // When a filter hides some: {n} the posts shown (in bold), {count} all the collection's posts.
  'lists.collection.postsOf': { one: '{n} / {count} post', other: '{n} / {count} posts' },
  // An example of the filter's syntax: "tag" is any tag, "-" and "rating:s" stay as they are.
  'lists.collection.filter': 'Filtrer : tag -tag rating:s',
  'lists.collection.filterLabel': 'Filtrer la collection',
  'lists.collection.edit': 'Modifier la collection…',
  'lists.collection.delete': 'Supprimer la collection',
  'lists.collection.addTo': 'Ajouter ces posts à une autre collection ou à un set…',
  'lists.collection.saveAll': 'Enregistrer ces posts…',
  'lists.collection.noMatch': 'Aucun résultat',
  'lists.collection.empty': 'Collection vide',
  'lists.collection.noMatchMessage': 'Aucun post de cette collection ne correspond au filtre.',
  'lists.collection.emptyMessage': 'Ajoutez des posts depuis leur menu (clic droit ou appui long › Ajouter à une collection…), ou tous les posts d’une page avec son bouton collection.',
  'lists.collection.notFound': 'Collection // introuvable',
  'lists.collection.notFoundMessage': 'Cette collection n’est pas dans ce navigateur (supprimée, ou gardée pour un autre site).',

  // Putting posts in collections and sets, or taking them out (AddToSetDialog).
  'lists.addTo.collectionMade': { one: 'Collection « {name} » créée avec {count} post', other: 'Collection « {name} » créée avec {count} posts' },
  'lists.addTo.nameIt': 'Donnez-lui un nom',
  'lists.addTo.oneLetter': 'Utilisez au moins une lettre',
  'lists.addTo.setMade': { one: 'Set « {name} » créé avec {count} post', other: 'Set « {name} » créé avec {count} posts' },
  // The dialog's title: for one post ({id}: its number), or for several.
  'lists.addTo.titleOne': 'Ajouter à… // #{id}',
  'lists.addTo.titleMany': { one: 'Ajouter {count} post à…', other: 'Ajouter {count} posts à…' },
  // {title}: the page or list the posts come from; {left}: how many of them the blacklist hides.
  'lists.addTo.from': { one: 'Depuis {title} : {count} post.', other: 'Depuis {title} : {count} posts.' },
  'lists.addTo.fromLeftOut': { one: 'Depuis {title} : {count} post (la liste noire en retire {left}).', other: 'Depuis {title} : {count} posts (la liste noire en retire {left}).' },
  'lists.addTo.collections': 'Collections',
  'lists.addTo.findColl': 'Rechercher une collection',
  'lists.addTo.findCollLabel': 'Filtrer les collections',
  'lists.addTo.open': 'Ouvrir {name}',
  'lists.addTo.noCollMatch': 'Aucune collection ne correspond à « {filter} ».',
  'lists.addTo.newCollName': 'Nom de la nouvelle collection',
  'lists.addTo.makeAndAdd': 'Créer et ajouter',
  'lists.addTo.sets': 'Sets',
  'lists.addTo.setsHint': 'votre compte sur le site',
  'lists.addTo.findSet': 'Rechercher un de vos sets',
  'lists.addTo.findSetLabel': 'Filtrer vos sets',
  'lists.addTo.noSetMatch': 'Aucun de vos sets ne correspond à « {filter} ».',
  'lists.addTo.noSet': 'Aucun set pour l’instant : créez le premier ci-dessous.',
  'lists.addTo.newSetName': 'Nom du nouveau set',
  'lists.addTo.public': 'Public',
  'lists.addTo.making': 'Création…',

  // Shared by the set and collection dialogs (SetEditDialog, CollectionEditDialog).
  'lists.edit.tooLong': 'Le nom est trop long (100 caractères maximum)',
  'lists.edit.description': 'Description',
  'lists.edit.optional': '(facultatif)',
  // A button: makes the set or collection.
  'lists.edit.create': 'Créer',

  // Making or editing one of the account's sets (SetEditDialog).
  'lists.setEdit.noName': 'Donnez un nom au set',
  'lists.setEdit.tooShort': 'Le nom est trop court (3 caractères minimum)',
  'lists.setEdit.badShort': 'Nom court : 3 à 50 lettres, chiffres ou _, dont au moins une lettre',
  'lists.setEdit.editTitle': 'Modifier le set // {name}',
  'lists.setEdit.newTitle': 'Nouveau set',
  'lists.setEdit.shortName': 'Nom court',
  // {query}: the search for this set, as "set:my_set".
  'lists.setEdit.shortNameHint': '(pour le rechercher : {query})',
  'lists.setEdit.public': 'Public',
  'lists.setEdit.publicHint': '(visible par tous ; sinon, par ce compte seulement)',
  'lists.setEdit.transfer': 'Remplacer les doublons',
  'lists.setEdit.transferHint': '(un post supprimé comme doublon est remplacé par l’original)',
  'lists.setEdit.saving': 'Enregistrement…',

  // Making or renaming a collection (CollectionEditDialog).
  'lists.collEdit.noName': 'Donnez un nom à la collection',
  'lists.collEdit.editTitle': 'Modifier la collection // {name}',
  'lists.collEdit.newTitle': 'Nouvelle collection',
  'lists.collEdit.hint': 'Les collections restent dans ce navigateur, sans compte. Les sauvegardes et les transferts vers un autre appareil les incluent.',
} satisfies Translation<typeof english>
