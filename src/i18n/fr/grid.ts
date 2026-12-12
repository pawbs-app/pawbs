/* French: the messages of en/grid.ts. */
import type english from '../en/grid'
import type { Translation } from '../messages'

/* Grids of posts: thumbnails, the feed, layouts, selection, saving several posts. */
export default {
  // Layout and size controls of a grid page (GridTools).
  'grid.layout.label': 'Disposition',
  'grid.layout.rows': 'Lignes',
  'grid.layout.rowsTitle': 'Lignes : chaque image garde ses proportions',
  'grid.layout.columns': 'Colonnes',
  'grid.layout.columnsTitle': 'Colonnes : empilées par hauteur',
  'grid.layout.grid': 'Grille',
  'grid.layout.gridTitle': 'Grille : carrés égaux',
  'grid.layout.feed': 'Fil',
  'grid.layout.feedTitle': 'Fil : un post par écran, vidéos lues au fil du défilement',
  'grid.size': 'Taille des miniatures',

  // A post in the grid and the feed (PostThumb, PostFeed). {id}: the post's number.
  'grid.post.label': 'Post {id}',
  'grid.post.labelNew': 'Post {id}, nouveau',
  'grid.post.new': 'Nouveau',
  'grid.post.blacklisted': 'Liste noire',
  'grid.post.gif': 'GIF',
  'grid.post.flash': 'Flash',

  // A thumbnail (PostThumb).
  // {duration}: the video's length ("1:05").
  'grid.thumb.video': 'Vidéo {duration}',
  'grid.thumb.deleted': 'Supprimé',
  'grid.thumb.noPreview': 'Pas d’aperçu',
  'grid.thumb.unavailable': 'Indisponible',
  'grid.thumb.saved': 'Dans vos favoris',
  'grid.thumb.reveal': 'Cliquez pour afficher',

  // A thumbnail's right-click menu (PostGrid); the post's own entries follow (grid.actions).
  'grid.menu.title': 'Post #{id}',
  'grid.menu.open': 'Ouvrir',
  'grid.menu.select': 'Sélectionner',
  'grid.menu.deselect': 'Désélectionner',
  // The shortcut shown beside Select.
  'grid.menu.selectHint': 'Ctrl+clic',
  'grid.menu.newTab': 'Ouvrir dans un nouvel onglet',
  'grid.menu.reveal': 'Afficher ce post',

  // What can be done with a post, from its menu or the feed's buttons, and what it says after (composables/postActions, PostFeed).
  'grid.actions.save': 'Ajouter aux favoris',
  'grid.actions.unsave': 'Retirer des favoris',
  'grid.actions.saved': 'Ajouté aux favoris',
  'grid.actions.removed': 'Retiré des favoris',
  'grid.actions.download': 'Télécharger',
  'grid.actions.copyLink': 'Copier le lien du post',
  'grid.actions.linkCopied': 'Lien copié',
  'grid.actions.copyFailed': 'Impossible de copier le lien',
  'grid.actions.share': 'Partager…',
  'grid.actions.shareFailed': 'Impossible de partager le lien',
  // The title given to the system's share sheet with the post's link; {site}: the site's name.
  'grid.actions.shareTitle': '#{id} sur {site}',
  'grid.actions.shareTitleSite': '#{id} sur le site',
  'grid.actions.copyFile': 'Copier l’adresse du fichier',
  'grid.actions.fileCopied': 'Adresse du fichier copiée',
  'grid.actions.fileCopyFailed': 'Impossible de copier l’adresse',
  'grid.actions.original': 'Ouvrir le fichier original',
  'grid.actions.openOn': 'Ouvrir sur {site}',
  'grid.actions.openOnSite': 'Ouvrir sur le site',
  'grid.actions.similar': 'Trouver des images similaires',
  'grid.actions.addToSet': 'Ajouter à une collection ou à un set…',
  'grid.actions.addTo': 'Ajouter à une collection…',
  'grid.actions.unhide': 'Réafficher ce post',
  'grid.actions.notInterested': 'Pas intéressé',
  'grid.actions.hidden': { one: 'Masqué : vous ne verrez plus ce post', other: '{count} posts masqués définitivement' },
  // {name}: the pool's name; {id}: its number, until the name is known.
  'grid.actions.pool': 'Ouvrir le pool : {name}',
  'grid.actions.poolNumber': 'Ouvrir le pool #{id}',
  'grid.actions.moreBy': 'Autres posts de {artist}',
  'grid.actions.noFile': 'Aucun fichier à enregistrer pour ce post',
  'grid.actions.openedSaveAs': 'L’hébergeur des fichiers n’autorise pas le téléchargement direct : l’original s’est ouvert dans un nouvel onglet. Enregistrez-le depuis cet onglet, ou Maj + clic droit sur l’image › Enregistrer l’image sous.',
  // {name}: the file's name.
  'grid.actions.savedAs': 'Enregistré → {name}',
  'grid.actions.opened': 'L’hébergeur des fichiers n’autorise pas le téléchargement direct : l’original s’est ouvert dans un nouvel onglet. Enregistrez-le depuis cet onglet.',

  // The feed layout: one post a screen, with buttons beside it (PostFeed).
  'grid.feed.open': 'Post {id} : ouvrir dans la galerie',
  'grid.feed.show': 'Afficher',
  'grid.feed.flash': 'Flash : ouvrir dans la galerie',
  'grid.feed.vote': 'Voter pour',
  'grid.feed.unvote': 'Retirer le vote',
  'grid.feed.share': 'Partager',
  'grid.feed.copyLink': 'Copier le lien',
  'grid.feed.soundOn': 'Remettre le son (vidéos du fil)',
  'grid.feed.soundOff': 'Couper le son (vidéos du fil)',
  'grid.feed.more': 'Plus…',
  'grid.feed.score': 'Score {score}',
  // {count}: how many have the post in their favourites.
  'grid.feed.favs': 'Favoris {count}',
  'grid.feed.voteNeedsAccount': 'Il faut un compte pour voter (Paramètres › Sites et compte)',
  // The artist named in the system's media controls when none is known.
  'grid.feed.unknownArtist': 'Artiste inconnu',

  // A grid with nothing to show yet, or no more (PostGrid).
  'grid.state.failed': 'Échec de la recherche',
  'grid.state.nextFailed': 'Impossible de charger la page suivante',
  'grid.state.loading': 'Chargement',
  'grid.state.loadingMore': 'Chargement de la suite',
  'grid.state.nothing': 'Rien à afficher',
  'grid.state.hiddenAll': 'Les {count} posts chargés sont tous masqués : dans la liste noire, marqués « Pas intéressé » ou sans fichier pour les invités. Chargement arrêté ici.',
  'grid.state.hiddenLast': 'Les {count} derniers posts chargés sont masqués : dans la liste noire, marqués « Pas intéressé » ou sans fichier pour les invités. Chargement arrêté ici.',
  'grid.state.keepLooking': 'Continuer à chercher',
  'grid.state.blacklist': 'Liste noire',
  'grid.state.empty': 'Aucun post',
  // The line under the last post: "End // 120 posts // 3 hidden".
  'grid.end.label': 'Fin',
  // {n}: the number of posts, in bold.
  'grid.end.posts': { one: '{n} post', other: '{n} posts' },
  'grid.end.hidden': { one: '{count} masqué', other: '{count} masqués' },

  // The bar for posts picked in a grid (SelectionBar).
  'grid.selection.label': 'Posts sélectionnés',
  // The number of posts picked, {n} in bold; on narrow screens the number shows alone. {count} picks the form.
  'grid.selection.selected': { one: '{n} sélectionné', other: '{n} sélectionnés' },
  'grid.selection.selectAll': 'Sélectionner les {count} posts affichés (Ctrl+A)',
  'grid.selection.save': 'Ajouter les posts sélectionnés aux favoris',
  'grid.selection.favourite': 'Ajouter aux favoris',
  'grid.selection.unsave': 'Retirer les posts sélectionnés des favoris',
  'grid.selection.addToSet': 'Ajouter les posts sélectionnés à une collection ou à un set',
  'grid.selection.addTo': 'Ajouter les posts sélectionnés à une collection',
  'grid.selection.add': 'Ajouter à…',
  'grid.selection.files': 'Enregistrer les fichiers des posts sélectionnés…',
  'grid.selection.hide': 'Pas intéressé : masquer définitivement les posts sélectionnés',
  'grid.selection.clear': 'Annuler la sélection (Échap)',
  'grid.selection.saved': { one: '{count} post ajouté aux favoris', other: '{count} posts ajoutés aux favoris' },
  'grid.selection.removed': { one: '{count} post retiré des favoris', other: '{count} posts retirés des favoris' },
  // Where the posts come from, in the dialog that adds them to a collection ("From the selection: 12 posts").
  'grid.selection.from': 'la sélection',

  // A page's ⋯ on a phone: its buttons and the grid's controls, in a sheet (PageMore).
  'grid.more.label': 'Plus d’actions',
  // The sheet's title when the page gives none.
  'grid.more.actions': 'Actions',
  // The grid layout (equal squares).
  'grid.more.squares': 'Carrés',
  'grid.more.size': 'Taille',

  // Saving many posts at once (BulkSaveDialog).
  'grid.bulk.title': 'Enregistrer des posts',
  'grid.bulk.posts': 'Posts',
  'grid.bulk.withoutFile': '{count} sans fichier',
  'grid.bulk.size': 'Taille',
  'grid.bulk.fileNames': 'Noms de fichiers',
  'grid.bulk.change': 'modifier',
  'grid.bulk.fileHost': 'Hébergeur des fichiers',
  'grid.bulk.checking': 'Vérification…',
  'grid.bulk.direct': 'Autorise l’enregistrement direct',
  'grid.bulk.noDirect': 'N’autorise pas l’enregistrement direct depuis cette page',
  'grid.bulk.noDirectHint': 'Les navigateurs ne laissent une page enregistrer des fichiers que depuis les hébergeurs qui l’autorisent. Exportez plutôt les liens : un gestionnaire de téléchargement (aria2, JDownloader, une extension de navigateur) les récupère avec leurs noms.',
  'grid.bulk.failed': '{count} en échec',
  'grid.bulk.naming': 'Recherche des catégories de tags pour les noms de fichiers…',
  'grid.bulk.links': 'Liens',
  'grid.bulk.aria2': 'Liste aria2',
  'grid.bulk.aria2Title': 'Fichier d’entrée aria2 : chaque lien avec son nom de fichier',
  'grid.bulk.stop': 'Arrêter',
  'grid.bulk.toFolder': 'Dans un dossier…',
  'grid.bulk.zip': 'Télécharger en ZIP',
  'grid.bulk.savedLinks': 'Liste des liens de fichiers enregistrée.',
  'grid.bulk.savedAria2': 'Fichier d’entrée aria2 enregistré : lancez « aria2c -i <fichier> » pour récupérer chaque post avec son nom.',
  'grid.bulk.stopped': 'Arrêté. Fichiers enregistrés : {count}.',
  // {size}: the size of the files saved ("12.5 MB"); {failed}: how many could not be saved.
  'grid.bulk.savedZip': 'Fichiers enregistrés : {count} · {size} → ZIP dans vos téléchargements.',
  'grid.bulk.savedZipFailed': 'Fichiers enregistrés : {count} · {size} · {failed} en échec → ZIP dans vos téléchargements.',
  'grid.bulk.savedFolder': 'Fichiers enregistrés : {count} · {size} → dans le dossier choisi.',
  'grid.bulk.savedFolderFailed': 'Fichiers enregistrés : {count} · {size} · {failed} en échec → dans le dossier choisi.',
} satisfies Translation<typeof english>
