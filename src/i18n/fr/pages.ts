/* French: the messages of en/pages.ts. */
import type english from '../en/pages'
import type { Translation } from '../messages'

/* The pages: Home, search results, Favourites, Following, Popular, similar pictures, history. */
export default {
  // Counts in several places (page heads, the rows of what is followed). {n}: the number, maybe with a "+" (100+).
  'pages.count.new': { one: '{n} nouveau', other: '{n} nouveaux' },

  // Home: the line under the name, the search field, the quick searches (HomeView).
  // Shown in place of an account's name.
  'pages.home.guest': 'invité',
  'pages.home.favourites': { one: '{count} favori', other: '{count} favoris' },
  // The examples after the colon are e621 tags.
  'pages.home.searchPlaceholder': 'Rechercher des tags : fox solo -comic',
  'pages.home.quickLatest': 'Récents',
  'pages.home.quickBest': 'Top de la semaine',
  'pages.home.quickVideos': 'Vidéos',
  'pages.home.quickRandom': 'Au hasard',
  'pages.home.popular': 'Populaires',
  'pages.home.installTitle': 'Installer l’application pawbs',
  'pages.home.install': 'Installer l’app',
  // Home: what is followed, what is new.
  'pages.home.following': 'Suivis',
  'pages.home.all': { other: 'Tout voir ({count})' },
  'pages.home.followHint': 'Suivez un tag, un artiste ou toute une recherche (bouton Suivre de ses résultats), ou enregistrez un pool, pour voir ici les nouveautés depuis votre dernière visite.',
  // Home: the site's trends.
  'pages.home.trending': 'Tendances du jour',
  'pages.home.searchedToday': { other: 'Recherché {count} fois aujourd’hui' },
  'pages.home.rising': 'En hausse',
  // {n}: the number of posts, formatted (1.2k).
  'pages.home.risingPosts': { one: '{n} post', other: '{n} posts' },
  // Home: recent searches, recently viewed posts, keyboard keys.
  'pages.home.recentSearches': 'Recherches récentes',
  'pages.home.forget': 'Oublier',
  'pages.home.noSearches': 'Vos recherches apparaissent ici.',
  'pages.home.recentlyViewed': 'Vus récemment',
  'pages.home.history': 'Historique',
  // {help}, {search}, {assistant}: the keys ?, / and Q.
  'pages.home.keys': 'Appuyez sur {help} pour les raccourcis clavier · {search} pour rechercher · {assistant} pour l’assistant de recherche.',

  // Search results: the page's head and toolbar, the grid's empty state (PostsView).
  // The heading without a query; also the list's name in the collection dialog ("From Latest posts: …").
  'pages.posts.latest': 'Derniers posts',
  // {n}: the number of posts loaded (in bold).
  'pages.posts.count': { one: '{n} post', other: '{n} posts' },
  'pages.posts.loaded': { one: '{n} chargé', other: '{n} chargés' },
  'pages.posts.blacklisted': { other: '{count} en liste noire' },
  'pages.posts.stopFollowing': 'Ne plus suivre',
  'pages.posts.followBlocked': 'Trop de termes pour suivre : la vérification en ajoute un',
  'pages.posts.followTag': 'Suivre : compter les nouveaux posts de ce tag dans Suivis',
  'pages.posts.followSearch': 'Suivre : compter les nouveaux posts de cette recherche dans Suivis',
  // The button's state: this search is followed.
  'pages.posts.following': 'Suivi',
  'pages.posts.follow': 'Suivre',
  'pages.posts.collectTitle': 'Ajouter les posts chargés à une collection…',
  // A verb: collect the loaded posts.
  'pages.posts.collect': 'Ajouter à…',
  'pages.posts.downloadTitle': 'Enregistrer les posts chargés…',
  'pages.posts.download': 'Télécharger',
  'pages.posts.dateFrom': 'Posts jusqu’au {date} : changer la date…',
  'pages.posts.jumpDate': 'Aller à une date…',
  'pages.posts.date': 'Date',
  'pages.posts.blacklistedHere': { one: '{count} post masqué ici par la liste noire : détail par ligne…', other: '{count} posts masqués ici par la liste noire : détail par ligne…' },
  'pages.posts.blacklistOff': 'Lignes de liste noire désactivées ou mises de côté…',
  'pages.posts.blacklistedLabel': 'Liste noire',
  // {added}: how many of the terms come from Settings; {max}: the site's limit.
  'pages.posts.tooMany': { other: '{count} termes, dont {added} venant des Paramètres (filtre par défaut, Flash) : le site en accepte au plus {max} par recherche' },
  // The line between a followed search's new posts and those seen before; {when}: how long ago, as "3 d ago".
  'pages.posts.seenBefore': 'Déjà vus',
  'pages.posts.seenBeforeAt': 'Déjà vus // dernière visite {when}',
  'pages.posts.empty': 'Aucun post',
  'pages.posts.noMatch': 'Aucun résultat pour « {query} ». Vérifiez l’orthographe ou assouplissez un filtre dans l’assistant de recherche (Q).',
  'pages.posts.noneReturned': 'Le site n’a renvoyé aucun post.',
  'pages.posts.assistant': 'Assistant de recherche',
  'pages.posts.notSearched': 'Recherche non lancée',
  'pages.posts.notSearchedMessage': 'Cette recherche contient plus de termes que le site n’en accepte. Retirez-en quelques-uns pour la lancer.',

  // Following or unfollowing a tag or a search: the message that says so (search results, menus, Following). {name}: the tag or search.
  'pages.follow.following': 'Vous suivez {name} → ses nouveaux posts apparaissent dans Suivis',
  'pages.follow.followingSearch': 'Vous suivez cette recherche → ses nouveaux posts apparaissent dans Suivis',
  'pages.follow.unfollowed': 'Vous ne suivez plus {name}',
  'pages.follow.unfollowedSearch': 'Vous ne suivez plus cette recherche',
  'pages.follow.searchUnfollowed': 'Recherche retirée des suivis',

  // A link to one post (PostView); its title also heads a recently viewed post's menu on Home.
  'pages.post.title': 'Post #{id}',
  // {n}: the number of related posts (in bold).
  'pages.post.related': { one: 'avec {n} post lié', other: 'avec {n} posts liés' },
  'pages.post.unavailable': 'Post #{id} // indisponible',
  'pages.post.missing': 'Ce post n’existe pas ou est masqué pour les invités.',

  // Favourites (FavoritesView).
  'pages.favorites.title': 'Favoris',
  // {n}: the number of posts shown (in bold); {count}: all favourites.
  'pages.favorites.count': { one: '{n} post', other: '{n} posts' },
  'pages.favorites.countOf': { one: '{n} / {count} post', other: '{n} / {count} posts' },
  // The words after the colon are the filter's syntax.
  'pages.favorites.filter': 'Filtrer : tag -tag rating:s',
  'pages.favorites.filterLabel': 'Filtrer les favoris',
  'pages.favorites.sortAdded': 'Ajouts récents',
  'pages.favorites.sortAddedFirst': 'Premiers ajouts',
  'pages.favorites.sortNewest': 'Posts les plus récents',
  'pages.favorites.sortScore': 'Score',
  // {name}: the account's name.
  'pages.favorites.importTitle': 'Copier dans cette liste les favoris de {name} sur le site',
  'pages.favorites.importing': 'Importation ({n})…',
  'pages.favorites.import': 'Importer du compte',
  'pages.favorites.imported': { one: '{count} post ajouté depuis les favoris de {name} (lus : {read})', other: '{count} posts ajoutés depuis les favoris de {name} (lus : {read})' },
  'pages.favorites.searchAccount': 'Rechercher les favoris du compte sur le site',
  'pages.favorites.collectTitle': 'Ajouter ces favoris à une collection…',
  // The list's name in the collection dialog ("From favourites: 12 posts").
  'pages.favorites.listName': 'les favoris',
  'pages.favorites.saveTitle': 'Enregistrer ces posts…',
  'pages.favorites.export': 'Exporter en JSON',
  'pages.favorites.noMatch': 'Aucun résultat',
  'pages.favorites.noMatchMessage': 'Aucun favori ne correspond à ce filtre.',
  'pages.favorites.empty': 'Aucun favori pour l’instant',
  'pages.favorites.emptyMessage': 'Ajoutez un post aux favoris avec le bouton signet de la visionneuse (ou appuyez sur S). Les favoris restent dans ce navigateur.',

  // Following (FollowingView); Checking and Check now also head Home's list of follows.
  'pages.following.title': 'Suivis',
  // {n}: the number of follows (in bold).
  'pages.following.followed': { one: '{n} suivi', other: '{n} suivis' },
  'pages.following.checking': 'Vérification : {percent} %',
  'pages.following.checkNow': 'Vérifier',
  'pages.following.markAll': 'Tout marquer comme vu',
  'pages.following.followTag': 'Suivre un tag',
  'pages.following.tagPlaceholder': 'Saisissez un tag, Entrée',
  'pages.following.hint': 'Recherches, artistes et pools se suivent depuis leur propre page (Suivre, ou le signet d’un pool). Les vérifications ont lieu ici, dans ce navigateur : à l’ouverture de pawbs ou à son retour à l’écran si la dernière date de plus d’une demi-heure, et avec le bouton Vérifier. Ce qu’affiche un suivi compte comme vu dès que vous quittez ses résultats.',
  // {max}: how many searches the stream merges.
  'pages.following.left': {
    one: '{count} suivi reste hors du flux, qui regroupe au plus {max} recherches de 40 termes.',
    other: '{count} suivis restent hors du flux, qui regroupe au plus {max} recherches de 40 termes.',
  },
  'pages.following.import': 'Importer…',
  'pages.following.export': 'Exporter…',
  'pages.following.empty': 'Aucun suivi pour l’instant',
  'pages.following.emptyMessage': 'Suivez des tags, des artistes ou des recherches pour réunir leurs derniers posts en un seul flux et compter les nouveautés depuis votre dernière visite.',

  // History (HistoryView); Remove from history is also on the menu of Home's recent searches.
  'pages.history.title': 'Historique',
  // {n}: the number (in bold).
  'pages.history.viewed': { one: '{n} vu', other: '{n} vus' },
  'pages.history.searches': { one: '{n} recherche', other: '{n} recherches' },
  'pages.history.privateTitle': 'Rien n’est ajouté à l’historique tant qu’elle est active',
  'pages.history.private': 'Session privée active',
  'pages.history.clearViewed': 'Effacer les posts vus',
  'pages.history.clearSearches': 'Effacer les recherches',
  'pages.history.searchesLabel': 'Recherches',
  'pages.history.empty': 'Aucun post vu pour l’instant',
  'pages.history.emptyMessage': 'Les posts ouverts dans la galerie s’affichent ici, du plus récent au plus ancien, sur cet appareil uniquement.',
  'pages.history.remove': 'Retirer de l’historique',
  'pages.history.removeSelected': 'Retirer de l’historique les posts sélectionnés',
  'pages.history.cleared': 'Historique de consultation effacé',

  // Popular (PopularView).
  'pages.popular.title': 'Populaires',
  'pages.popular.period': 'Période',
  'pages.popular.day': 'Jour',
  'pages.popular.week': 'Semaine',
  'pages.popular.month': 'Mois',
  'pages.popular.earlier': 'Période précédente',
  // {date}: the week's first day, as 2026-11-30.
  'pages.popular.weekOf': 'Semaine du {date}',
  'pages.popular.later': 'Période suivante',
  'pages.popular.date': 'Date',
  'pages.popular.empty': 'Rien de populaire',
  'pages.popular.emptyMessage': 'Aucun post populaire sur cette période.',

  // Similar pictures (SimilarView). {n} in the counts: the number (in bold).
  'pages.similar.title': 'Similaires à #{id}',
  'pages.similar.found': { one: '{n} trouvé', other: '{n} trouvés' },
  'pages.similar.close': { one: '{n} proche', other: '{n} proches' },
  'pages.similar.closeFrom': '(≥ {n} %)',
  // {pct}: the best likeness, as "97 %" (in bold).
  'pages.similar.best': 'meilleur {pct}',
  'pages.similar.percent': '{n} %',
  'pages.similar.openSource': 'Ouvrir le post de référence',
  'pages.similar.note': 'Les plus proches d’abord. À partir de {n} %, c’est en général la même image (autre taille, retouche, republication) ; en dessous, des images qui se ressemblent.',
  'pages.similar.unavailable': 'Images similaires // indisponibles',
  'pages.similar.notFound': 'Introuvable sur le site',
  'pages.similar.comparing': 'Comparaison des images',
  'pages.similar.none': 'Rien de similaire',
  'pages.similar.noneMessage': 'Le site n’a trouvé aucun autre post dont l’image ressemble à celle-ci.',

  // The reminder to back up, on Home (BackupReminder).
  'pages.backup.title': 'Uniquement dans ce navigateur',
  'pages.backup.text': 'Vos favoris, suivis et paramètres ne sont conservés que dans ce navigateur, qui peut les effacer : quand l’espace vient à manquer, s’il est réglé pour supprimer les données des sites à la fermeture ou, dans Safari, pour les sites non installés. Un fichier de sauvegarde les met à l’abri.',
  'pages.backup.backUp': 'Sauvegarder',
  'pages.backup.askKeep': 'Demander à les conserver',
  'pages.backup.saved': 'Sauvegarde enregistrée',
  'pages.backup.kept': 'Le navigateur conservera les données de pawbs',
  'pages.backup.notKept': 'Le navigateur n’a pas promis de conserver les données : une sauvegarde les met à l’abri',

  // Following › Import… and Export…: the list of follows as text (FollowListDialog).
  'pages.followList.exportTitle': 'Exporter les suivis',
  'pages.followList.importTitle': 'Importer des suivis',
  'pages.followList.exportHint': 'Tous les tags et recherches suivis ici, un par ligne : à garder, ou à importer sur un autre appareil ou dans une autre application.',
  'pages.followList.exportLabel': 'Tags et recherches suivis, un par ligne',
  'pages.followList.importHint': 'Un tag ou une recherche par ligne, venant d’une autre application, d’un fichier ou d’un autre appareil. Les lignes qui commencent par # sont ignorées. Ce qui est déjà suivi reste tel quel : l’import ne fait qu’ajouter.',
  'pages.followList.importLabel': 'Tags et recherches à suivre, un par ligne',
  // {n}: the number (in bold).
  'pages.followList.toFollow': { other: '{n} à suivre' },
  'pages.followList.already': { one: '{count} déjà suivi', other: '{count} déjà suivis' },
  'pages.followList.copy': 'Copier',
  'pages.followList.save': 'Enregistrer dans un fichier',
  'pages.followList.fromFile': 'Depuis un fichier…',
  'pages.followList.follow': { '=0': 'Suivre', other: 'Suivre ({count})' },
  'pages.followList.copied': { one: '{count} suivi copié', other: '{count} suivis copiés' },
  'pages.followList.copyFailed': 'Impossible de copier la liste',
  'pages.followList.tooLarge': 'Ce fichier est trop volumineux pour une liste de suivis',
  'pages.followList.followed': { one: '{count} nouveau suivi', other: '{count} nouveaux suivis' },
  'pages.followList.nothingNew': 'Rien de nouveau à suivre',

  // Following, with an account signed in: its followed tags kept in sync (FollowSyncPanel).
  // {site}: the site's name, as "e621".
  'pages.syncPanel.title': 'Votre compte {site}',
  'pages.syncPanel.unsupported': 'Ce site ne conserve pas les tags suivis dans les comptes.',
  'pages.syncPanel.inSync': { one: 'Tags suivis synchronisés avec ceux du compte ({count} tag).', other: 'Tags suivis synchronisés avec ceux du compte ({count} tags).' },
  // {when}: how long ago the last sync was, as "2 min ago", or "syncing…".
  'pages.syncPanel.inSyncAt': { one: 'Tags suivis synchronisés avec ceux du compte ({count} tag, {when}).', other: 'Tags suivis synchronisés avec ceux du compte ({count} tags, {when}).' },
  'pages.syncPanel.syncingNow': 'synchronisation…',
  'pages.syncPanel.inSyncNote': 'La synchronisation ne fait qu’ajouter ; un tag que vous cessez de suivre ici est aussi retiré du compte. Les recherches et les pools restent ici.',
  // {reason}: the site's reason for the first one, in its words.
  'pages.syncPanel.refused': {
    one: '{count} tag conservé ici seulement : le compte ne l’a pas accepté ({reason}).',
    other: '{count} tags conservés ici seulement : le compte ne les a pas acceptés ({reason}…).',
  },
  'pages.syncPanel.syncing': 'Synchronisation…',
  'pages.syncPanel.syncNow': 'Synchroniser',
  'pages.syncPanel.stop': 'Arrêter la synchronisation',
  'pages.syncPanel.offer': 'Le compte suit aussi des tags (jusqu’à 500 sur le site). Gardez-les identiques à ceux de pawbs, dans les deux sens : un tag suivi d’un côté l’est aussi de l’autre. La synchronisation ne retire jamais rien d’elle-même ; un tag que vous cessez de suivre ici est aussi retiré du compte. Les recherches et les pools restent ici.',
  'pages.syncPanel.start': 'Synchroniser avec le compte',
  'pages.syncPanel.importing': 'Importation…',
  'pages.syncPanel.import': 'Importer ses tags une seule fois',
  'pages.syncPanel.exporting': 'Exportation…',
  'pages.syncPanel.export': 'Exporter les tags de pawbs une seule fois',
  // What a sync, an import or an export did: the parts that apply, separated by commas.
  'pages.syncPanel.pulled': { one: '{count} tag repris du compte', other: '{count} tags repris du compte' },
  'pages.syncPanel.pushed': { one: '{count} tag ajouté au compte', other: '{count} tags ajoutés au compte' },
  'pages.syncPanel.dropped': { one: '{count} tag absent du compte (conservé ici : voir plus haut)', other: '{count} tags absents du compte (conservés ici : voir plus haut)' },
  'pages.syncPanel.removed': { one: '{count} tag retiré du compte', other: '{count} tags retirés du compte' },
  'pages.syncPanel.keptHere': { one: '{count} tag conservé ici seulement', other: '{count} tags conservés ici seulement' },
  'pages.syncPanel.exported': { one: '{count} tag ajouté au compte', other: '{count} tags ajoutés au compte' },
  'pages.syncPanel.notTaken': { one: '{count} tag refusé par le compte', other: '{count} tags refusés par le compte' },
  'pages.syncPanel.failed': 'Impossible de synchroniser avec le compte',
  'pages.syncPanel.synced': 'Tags suivis synchronisés avec le compte',
  'pages.syncPanel.inStep': 'Déjà à jour avec le compte',
  'pages.syncPanel.nothingNew': 'Rien de nouveau sur le compte',
  'pages.syncPanel.allThere': 'Le compte les a déjà tous',

  // Following: synced tags no longer on the account (FollowsDroppedNotice). {site}: the site's name, as "e621".
  'pages.dropped.title': 'Absents du compte',
  'pages.dropped.text': {
    one: '{count} tag suivi, synchronisé avec votre compte {site}, n’y figure plus (retiré sur le site ?). La synchronisation ne retire rien d’elle-même : il reste suivi ici.',
    other: '{count} tags suivis, synchronisés avec votre compte {site}, n’y figurent plus (retirés sur le site ?). La synchronisation ne retire rien d’elle-même : ils restent suivis ici.',
  },
  'pages.dropped.adding': 'Ajout…',
  'pages.dropped.addBack': 'Les remettre sur le compte',
  'pages.dropped.unfollowAsk': 'Ne plus les suivre ici non plus…',
  'pages.dropped.hide': 'Masquer',
  'pages.dropped.which': 'Lesquels ?',
  'pages.dropped.confirm': { one: 'Ne plus suivre {count} tag ici ?', other: 'Ne plus suivre {count} tags ici ?' },
  'pages.dropped.unfollow': 'Ne plus suivre',
  'pages.dropped.addedBack': { one: '{count} tag suivi remis sur le compte', other: '{count} tags suivis remis sur le compte' },
  'pages.dropped.unfollowed': { one: '{count} tag n’est plus suivi', other: '{count} tags ne sont plus suivis' },

  // The rows of what is followed, on Following and Home (InboxRows, composables/inbox): kind, marks, counts.
  'pages.inbox.kindTag': 'Tag',
  'pages.inbox.kindArtist': 'Artiste',
  'pages.inbox.kindSearch': 'Recherche',
  'pages.inbox.kindPool': 'Pool',
  // {when}: how long ago, as "2 h ago".
  'pages.inbox.checked': 'dernière vérification {when}',
  'pages.inbox.notOnAccountTitle': 'Absent de votre compte (voir plus haut)',
  'pages.inbox.notOnAccount': 'absent du compte',
  // {reason}: the site's reason, in its words.
  'pages.inbox.hereOnlyTitle': 'Suivi ici seulement : le compte ne l’a pas accepté ({reason})',
  'pages.inbox.hereOnly': 'ici seulement',
  'pages.inbox.syncedTitle': 'Suivi aussi sur votre compte',
  'pages.inbox.newPages': { one: '{n} nouvelle page', other: '{n} nouvelles pages' },
  // {name}: the pool's name.
  'pages.inbox.poolRemoved': '{name} retiré de la bibliothèque',

  // Right-click menus on searches, tags, follows and saved pools, and on Home's recently viewed posts.
  // A verb: run this search.
  'pages.menu.search': 'Rechercher',
  'pages.menu.searchNewTab': 'Rechercher dans un nouvel onglet',
  'pages.menu.followSearch': 'Suivre cette recherche',
  'pages.menu.unfollow': 'Ne plus suivre',
  'pages.menu.copyQuery': 'Copier la requête',
  'pages.menu.searchTag': 'Rechercher {tag}',
  'pages.menu.addToSearch': 'Ajouter à la recherche',
  'pages.menu.excludeFromSearch': 'Exclure de la recherche',
  'pages.menu.follow': 'Suivre',
  'pages.menu.copyTag': 'Copier le tag',
  // A verb: add this tag to the blacklist.
  'pages.menu.blacklist': 'Ajouter à la liste noire',
  'pages.menu.blacklisted': '{tag} ajouté à la liste noire',
  'pages.menu.open': 'Ouvrir',
  // {n}: the number of new posts, maybe with a "+" (100+).
  'pages.menu.openNew': { one: 'Ouvrir : {n} nouveau', other: 'Ouvrir : {n} nouveaux' },
  'pages.menu.openNewTab': 'Ouvrir dans un nouvel onglet',
  'pages.menu.onlyNew': { one: 'Nouveau post seulement ({n})', other: 'Nouveaux posts seulement ({n})' },
  'pages.menu.markSeen': 'Marquer comme vu',
  'pages.menu.openNewPages': { one: 'Ouvrir : {count} nouvelle page', other: 'Ouvrir : {count} nouvelles pages' },
  'pages.menu.removeFromLibrary': 'Retirer de la bibliothèque',
  'pages.menu.queryCopied': 'Requête copiée',
  'pages.menu.tagCopied': 'Tag copié',
  'pages.menu.copyFailed': 'Impossible de copier',

  // The blacklist kept in step with the account's (services/blacklistSync): its messages and errors.
  'pages.blacklistSync.guestDefault': 'La liste noire par défaut du site est active, comme sur ses propres pages : Paramètres › Liste noire pour la modifier',
  'pages.blacklistSync.changed': 'Le site ou le compte a changé entre-temps : rien n’a été envoyé.',
  'pages.blacklistSync.noAccount': 'Aucun compte n’est connecté sur ce site.',
  'pages.blacklistSync.noUser': 'Le site n’a pas renvoyé le compte.',
  'pages.blacklistSync.unreadable': 'Le site n’a pas fourni la liste noire du compte : elle n’a pas pu être lue.',
  // {changes}: one or both of the next two, separated by a comma. {site}: the site's name, as "e621".
  'pages.blacklistSync.inStep': 'Liste noire synchronisée : {changes}',
  'pages.blacklistSync.addedHere': { one: '{count} règle de votre compte {site} ajoutée ici', other: '{count} règles de votre compte {site} ajoutées ici' },
  'pages.blacklistSync.addedThere': { one: '{count} règle ajoutée au compte', other: '{count} règles ajoutées au compte' },
  'pages.blacklistSync.copied': { one: 'Liste noire copiée depuis votre compte {site} ({count} règle)', other: 'Liste noire copiée depuis votre compte {site} ({count} règles)' },
  'pages.blacklistSync.keptOwn': 'Liste noire de pawbs conservée',
  'pages.blacklistSync.useAccount': 'La liste noire du compte est maintenant utilisée',
  'pages.blacklistSync.merged': 'Listes noires fusionnées',

  // Follows synced with the account (services/followSync): its messages and errors. {site}: the site's name, as "e621".
  'pages.followSync.signIn': 'Connectez-vous à un compte (Paramètres › Sites et compte) pour synchroniser les suivis.',
  'pages.followSync.changed': 'Le site ou le compte a changé pendant la synchronisation : elle a été arrêtée et rien de plus n’a été envoyé.',
  'pages.followSync.on': 'Tags suivis désormais synchronisés avec votre compte {site}. Pour arrêter : Suivis › Arrêter la synchronisation',
  // {changes}: one or both of the next two, separated by a comma.
  'pages.followSync.onMoved': 'Tags suivis désormais synchronisés avec votre compte {site} ({changes}). Pour arrêter : Suivis › Arrêter la synchronisation',
  'pages.followSync.pulled': { one: '{count} tag repris du compte', other: '{count} tags repris du compte' },
  'pages.followSync.pushed': { one: '{count} tag ajouté au compte', other: '{count} tags ajoutés au compte' },
} satisfies Translation<typeof english>
