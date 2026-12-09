/* French: the messages of en/viewer.ts. */
import type english from '../en/viewer'
import type { Translation } from '../messages'

/* The gallery: a post full screen, its controls and its info panel. */
export default {
  // The gallery around the post (Viewer): its name for screen readers, a post that cannot be opened,
  // the close and side buttons.
  'viewer.frame.post': 'Post {id}',
  'viewer.frame.viewer': 'Visionneuse',
  'viewer.frame.missing': 'Ce post n’existe pas ou est masqué pour ce compte.',
  'viewer.frame.blacklisted': 'Masqué par la liste noire',
  // A button: show the blacklisted post anyway.
  'viewer.frame.showIt': 'Afficher quand même',
  'viewer.frame.notAvailable': 'Post #{id} // indisponible',
  'viewer.frame.loading': 'Post #{id} // chargement',
  'viewer.frame.prev': 'Précédent (←)',
  'viewer.frame.next': 'Suivant (→)',
  'viewer.frame.close': 'Fermer (Échap)',

  // A file that cannot be shown, in place of the picture (Viewer).
  'viewer.file.videoFailed': 'Vidéo // lecture impossible',
  'viewer.file.videoFailedText': 'Aucun des fichiers de la vidéo n’a pu être lu : la connexion a été coupée, l’hébergeur des fichiers ne les a pas fournis, ou ce navigateur ne sait pas les lire.',
  'viewer.file.open': 'Ouvrir le fichier',
  'viewer.file.flash': 'Flash // illisible',
  'viewer.file.imageFailed': 'Image // échec du chargement',
  'viewer.file.unavailable': 'Fichier // indisponible',
  'viewer.file.flashText': 'Les navigateurs n’exécutent plus Flash. Ouvrez le fichier pour le garder ou le lire ailleurs.',
  'viewer.file.imageFailedText': 'L’hébergeur des fichiers n’a pas fourni l’image.',
  'viewer.file.deletedText': 'Ce post a été supprimé sur le site.',
  'viewer.file.withheldText': 'Le site ne fournit pas ce fichier à ce compte, ou il a été supprimé.',
  'viewer.file.guestsText': 'Le site ne fournit ce fichier qu’aux comptes connectés, ou il a été supprimé.',
  'viewer.file.unblurTitle': 'Afficher cette image (version de développement)',
  'viewer.file.unblur': 'Retirer le flou',

  // A video: the short messages over the picture and the control bar's buttons (Viewer).
  'viewer.video.mutedStart': 'Lecture sans son // M pour l’activer',
  // A step through the video: sign is + (forward) or − (back), n a number of seconds.
  'viewer.video.seekSeconds': '{sign}{n} s',
  // A step of one frame: sign is + (forward) or − (back).
  'viewer.video.seekFrame': '{sign}1 image',
  'viewer.video.muted': 'Son coupé',
  'viewer.video.sound': 'Son {percent} %',
  'viewer.video.speed': 'Vitesse ×{rate}',
  'viewer.video.loopOn': 'Boucle activée',
  'viewer.video.loopOff': 'Boucle désactivée',
  'viewer.video.buffering': 'Mise en mémoire tampon',
  'viewer.video.pause': 'Pause (Espace)',
  'viewer.video.play': 'Lire (Espace)',
  'viewer.video.back': 'Reculer de {n} s (pavé numérique 0)',
  'viewer.video.forward': 'Avancer de {n} s (pavé numérique .)',
  'viewer.video.position': 'Position',
  'viewer.video.unmute': 'Remettre le son (M)',
  'viewer.video.mute': 'Couper le son (M)',
  'viewer.video.volume': 'Volume',
  'viewer.video.loop': 'Lire en boucle (L)',
  'viewer.video.rate': 'Vitesse de lecture',

  // Picture in picture: a video in a small window over other apps (Viewer).
  'viewer.pip.failed': 'L’image dans l’image n’est pas disponible pour cette vidéo',
  'viewer.pip.on': 'Image dans l’image',
  'viewer.pip.back': 'Quitter l’image dans l’image',
  'viewer.pip.title': 'Image dans l’image : une petite fenêtre au-dessus des autres applications',

  // The system's media controls (lock screen, notifications) for a playing video (Viewer, mediaSession).
  'viewer.media.unknownArtist': 'Artiste inconnu',
  'viewer.media.video': 'Vidéo',

  // The A-B loop of a video (Viewer). A and B are its start and end markers; A is also the key that sets them.
  'viewer.ab.started': 'A {time} // A de nouveau pour marquer la fin',
  'viewer.ab.tooShort': 'Trop court : laissez la vidéo avancer, puis A',
  'viewer.ab.looping': 'Boucle {from} – {to} // faites glisser A et B pour ajuster',
  'viewer.ab.off': 'Boucle A-B désactivée',
  'viewer.ab.markStart': 'Boucle A-B : marquer le début ici (A)',
  'viewer.ab.markEnd': 'Boucle A-B : marquer la fin ici (A)',
  'viewer.ab.clear': 'Effacer la boucle A-B (A) · faites glisser A et B sur la barre pour ajuster',
  'viewer.ab.loop': 'Boucle {from} – {to}',
  'viewer.ab.atA': 'A {time}',
  'viewer.ab.atB': 'B {time}',
  'viewer.ab.loopToEnd': 'Boucle {from} – fin // faites glisser A et B pour ajuster',
  'viewer.ab.startLabel': 'Début de la boucle {time}',
  'viewer.ab.startTitle': 'Début de la boucle {time} : faites glisser pour déplacer, ← → pour ajuster',
  'viewer.ab.endLabel': 'Fin de la boucle {time}',
  'viewer.ab.endTitle': 'Fin de la boucle {time} : faites glisser pour déplacer, ← → pour ajuster',

  // The slideshow (Viewer).
  'viewer.slideshow.stuck': 'Diaporama arrêté // impossible d’avancer',
  'viewer.slideshow.end': 'Fin du diaporama',
  'viewer.slideshow.started': 'Diaporama // {seconds} s · Espace met en pause, P arrête',
  'viewer.slideshow.stopped': 'Diaporama arrêté',
  'viewer.slideshow.paused': 'Diaporama en pause',
  // Shown when a paused slideshow goes on again.
  'viewer.slideshow.resumed': 'Diaporama',
  'viewer.slideshow.stopTitle': 'Arrêter le diaporama (P)',
  'viewer.slideshow.startTitle': 'Diaporama : {seconds} s par image (P)',

  // Stepping through the list (Viewer).
  'viewer.nav.loadingMore': 'Chargement de la suite…',
  'viewer.nav.moreFailed': 'Impossible de charger la suite // réessayez',
  'viewer.nav.first': 'Premier post',
  'viewer.nav.end': 'Fin des résultats',

  // What the post's actions say once done (Viewer).
  'viewer.action.saved': 'Ajouté aux favoris',
  'viewer.action.unsaved': 'Retiré des favoris',
  'viewer.action.linkCopied': 'Lien copié',
  'viewer.action.shareFailed': 'Impossible de partager le lien',
  // name: a collection's name.
  'viewer.action.alreadyIn': 'Déjà dans « {name} »',
  // A button: add the post to another collection.
  'viewer.action.another': 'Une autre…',
  'viewer.action.addedTo': 'Ajouté à « {name} »',
  'viewer.action.notesShown': 'Notes affichées',
  'viewer.action.notesHidden': 'Notes masquées',

  // Votes, in the control bar and the info panel (Viewer, InfoPanel).
  'viewer.vote.votedUp': 'Vote positif enregistré',
  'viewer.vote.votedDown': 'Vote négatif enregistré',
  'viewer.vote.takenBack': 'Vote retiré',
  'viewer.vote.needsAccount': 'Il faut un compte pour voter (Paramètres › Sites et compte)',
  'viewer.vote.upUndo': 'Retirer le vote (V)',
  'viewer.vote.up': 'Voter pour (V)',
  // up and down: how many voted each way.
  'viewer.vote.score': 'Score {total} : {up} pour, {down} contre',
  'viewer.vote.downUndo': 'Retirer le vote (Maj + V)',
  'viewer.vote.down': 'Voter contre (Maj + V)',

  // The menu on a right-click or a long press on the picture (Viewer).
  'viewer.menu.pause': 'Pause',
  'viewer.menu.play': 'Lire',
  // The space bar, as the key to press.
  'viewer.menu.space': 'Espace',
  'viewer.menu.unmute': 'Remettre le son',
  'viewer.menu.mute': 'Couper le son',
  'viewer.menu.loop': 'En boucle',
  'viewer.menu.abStart': 'Boucle A-B : début ici',
  'viewer.menu.abEnd': 'Boucle A-B : fin ici',
  'viewer.menu.abClear': 'Effacer la boucle A-B',
  'viewer.menu.details': 'Détails',
  'viewer.menu.stopSlideshow': 'Arrêter le diaporama',
  'viewer.menu.slideshow': 'Diaporama',
  'viewer.menu.notes': 'Notes',
  'viewer.menu.exitFullscreen': 'Quitter le plein écran',
  'viewer.menu.fullscreen': 'Plein écran',
  'viewer.menu.title': 'Post #{id}',

  // Zoom: the modes every picture opens with, and a picture zoomed in (Viewer).
  'viewer.zoom.fit': 'Ajuster',
  'viewer.zoom.fitWidth': 'Ajuster à la largeur',
  'viewer.zoom.actual': 'Taille réelle',
  // factor: how many times larger than the whole picture, as 1.5.
  'viewer.zoom.back': 'Quitter le zoom ×{factor}',
  'viewer.zoom.chipTitle': 'Revenir à l’image entière (double-clic)',
  'viewer.zoom.chip': 'Zoom ×{factor}',
  'viewer.zoom.allWidthTitle': 'Chaque image s’ouvre à la largeur de l’écran : revenir à l’image entière (Z)',
  'viewer.zoom.allActualTitle': 'Chaque image s’ouvre en taille réelle : revenir à l’image entière (Z)',
  'viewer.zoom.width': 'Largeur',
  'viewer.zoom.label': 'Zoom',
  'viewer.zoom.fitTitle': 'Ajuster (Z)',
  'viewer.zoom.fitWidthTitle': 'Ajuster à la largeur (Z)',
  'viewer.zoom.actualTitle': 'Taille réelle (Z)',

  // The readouts in the corners over the picture (Viewer; hidden for now).
  'viewer.readout.saved': 'Favori',
  'viewer.readout.score': 'Score {score} // Favoris {favs}',

  // The control bar's other buttons, and the details pane (Viewer).
  'viewer.bar.notes': 'Notes (N)',
  'viewer.bar.unsave': 'Retirer des favoris (S)',
  'viewer.bar.save': 'Ajouter aux favoris (S)',
  'viewer.bar.download': 'Télécharger (D)',
  'viewer.bar.openOriginal': 'Ouvrir l’original (O)',
  'viewer.bar.copyLinkKey': 'Copier le lien (C)',
  'viewer.bar.share': 'Partager',
  'viewer.bar.copyLink': 'Copier le lien',
  'viewer.bar.details': 'Détails (I)',
  'viewer.bar.exitFullscreen': 'Quitter le plein écran (F)',
  'viewer.bar.fullscreen': 'Plein écran (F)',
  'viewer.bar.detailsHeading': 'Détails // #{id}',
  'viewer.bar.closeDetails': 'Fermer les détails (I)',

  // A long text shown in part (a description, an artist's notes): all of it, or a part again.
  'viewer.text.less': 'Voir moins',
  'viewer.text.more': 'Voir plus',

  // The details of a post (InfoPanel).
  'viewer.info.noWiki': 'Pas de page wiki pour ce tag.',
  'viewer.info.hideWiki': 'Masquer le wiki',
  'viewer.info.showWiki': 'Afficher le wiki',
  'viewer.info.unfollowed': 'Vous ne suivez plus {tag}',
  'viewer.info.following': 'Vous suivez {tag} → ses nouveaux posts apparaissent dans Suivis',
  'viewer.info.blacklisted': '{tag} ajouté à la liste noire',
  'viewer.info.post': 'Post',
  'viewer.info.id': 'ID',
  'viewer.info.rating': 'Classification',
  'viewer.info.score': 'Score',
  'viewer.info.favorites': 'Favoris',
  'viewer.info.file': 'Fichier',
  'viewer.info.uploaded': 'Publié',
  'viewer.info.uploader': 'Publié par',
  'viewer.info.status': 'Statut',
  'viewer.info.deleted': 'Supprimé',
  'viewer.info.flagged': 'Signalé',
  'viewer.info.pending': 'En attente',
  'viewer.info.relations': 'Relations',
  'viewer.info.pools': 'Pools',
  'viewer.info.poolTitle': 'Pool #{id}',
  // A pool whose name is not known yet.
  'viewer.info.poolUnnamed': 'pool #{id}',
  'viewer.info.parent': 'Parent',
  'viewer.info.children': 'Enfants',
  'viewer.info.childPosts': { one: '{count} post', other: '{count} posts' },
  'viewer.info.sources': 'Sources',
  'viewer.info.description': 'Description',
  'viewer.info.searchTag': 'Rechercher {tag}',
  'viewer.info.addToSearch': 'Ajouter à la recherche en cours',
  'viewer.info.excludeFromSearch': 'Exclure de la recherche en cours',
  'viewer.info.aboutArtist': 'À propos de l’artiste : liens et wiki',
  'viewer.info.wiki': 'Wiki',
  // Buttons: follow the tag, add it to the blacklist.
  'viewer.info.unfollow': 'Ne plus suivre',
  'viewer.info.follow': 'Suivre',
  'viewer.info.blacklist': 'Ajouter à la liste noire',
  'viewer.info.loading': 'Chargement…',
  'viewer.info.similar': 'Images similaires',
  'viewer.info.findSimilar': 'Chercher des images similaires',
  'viewer.info.comparing': 'Comparaison…',
  'viewer.info.noSimilar': 'Aucun autre post ne ressemble à celui-ci.',
  // score: how alike the two pictures are, in percent.
  'viewer.info.similarTitle': '#{id} // similaire à {score} %',
  'viewer.info.seeAll': 'Tout voir sur une page ({count})',
  'viewer.info.collectionsAndSets': 'Collections et sets',
  'viewer.info.collections': 'Collections',
  'viewer.info.openCollection': 'Ouvrir la collection {name}',
  'viewer.info.openSet': 'Ouvrir le set {name}',
  'viewer.info.inNoCollectionOrSet': 'Absent de vos collections et de vos sets.',
  'viewer.info.inNoCollection': 'Absent de vos collections.',
  'viewer.info.addToCollectionOrSet': 'Ajouter à une collection ou à un set…',
  'viewer.info.addToCollection': 'Ajouter à une collection…',
  'viewer.info.comments': 'Commentaires',
  'viewer.info.loadComments': 'Charger les commentaires',
  'viewer.info.noComments': 'Aucun commentaire.',
  // site: the site's name (e621, e926).
  'viewer.info.openOn': 'Ouvrir sur {site}',

  // An artist's entry: links to their pages elsewhere, other names, notes (ArtistLinks).
  'viewer.artist.loading': 'Recherche de l’artiste…',
  'viewer.artist.none': 'Aucune fiche d’artiste sur le site pour {name}.',
  'viewer.artist.aka': 'Autres noms : {names}',
  'viewer.artist.noLinks': 'Aucun lien actif.',
  'viewer.artist.showOld': { one: 'Afficher {count} ancien lien', other: 'Afficher {count} anciens liens' },
  'viewer.artist.hideOld': { one: 'Masquer {count} ancien lien', other: 'Masquer {count} anciens liens' },
  'viewer.artist.oldLink': '{url} (inactif)',
  'viewer.artist.hideNotes': 'Masquer les notes',
  'viewer.artist.notes': 'Notes de l’artiste',

  // A post of a pool opened from another list: the pool's previous and next pages (PoolNav).
  'viewer.poolNav.page': 'Page {page} du pool',
  'viewer.poolNav.open': 'Ouvrir le pool : {name}',

  // A pool read by scrolling, its pages one under the other (PoolStrip).
  'viewer.strip.blacklisted': 'Page {page} // masquée par la liste noire',
  'viewer.strip.show': 'Afficher cette page',
  'viewer.strip.open': 'Page {page} : ouvrir dans la galerie',
  'viewer.strip.page': 'Page {page}',
  'viewer.strip.end': { one: 'Fin // {count} page', other: 'Fin // {count} pages' },

  // Text from the site (descriptions, comments, notes): a folded section without a title of its own (dtext).
  'viewer.dtext.section': 'Section',
} satisfies Translation<typeof english>
