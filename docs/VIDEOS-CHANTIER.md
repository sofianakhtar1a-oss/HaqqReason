# Chantier : vidéos de la galerie du téléphone (mode créateur)

Demande du 2 déc. 2026 (10 h 18) : dans le mode créateur, pour « Les preuves de la véracité de l'islam »
et « L'Islam authentique », pouvoir mettre sur le site une vidéo enregistrée dans la galerie du téléphone
(par exemple une vidéo TikTok téléchargée).

## Tâches (pondérées, total 100)

- [x] Formats et stockage — 15 : MP4, MOV, WebM acceptés ; type réel vérifié ; migration 022 (vidéos dans
      l'espace « fichiers ») ; politique de sécurité (lecture des vidéos) ; lien de lecture qui se renouvelle.
- [x] Préparation dans le navigateur — 25 : analyse (durée, taille, codec), conversion en MP4 lisible partout
      (vidéo HEVC ou MOV de l'iPhone), allègement automatique au-delà de la limite, image d'affiche, envoi avec
      progression et arrêt possible.
- [x] Éditeur — 20 : bloc « Vidéo » (schéma, éditeur, aperçu jouable, légende et taille), commande
      « Vidéo de mon téléphone » (menu « / », « Insérer », bouton visible dans la barre).
- [x] Lecture publique — 15 : lecteur dans l'article (format vertical TikTok, affiche, reprise si le lien
      expire, impression, recherche dans la légende), dans les deux modules.
- [x] Raccourci — 10 : depuis une catégorie, « Nouvel article à partir d'une vidéo de mon téléphone ».
- [x] Vérifications et mise en ligne — 15 : tests, typage, lint, build, essai téléphone, guide, déploiement.

## Journal

- 2 déc. 10 h 18 — Début. Les deux modules partagent l'éditeur d'articles du mode créateur : une seule
  fonctionnalité les sert tous les deux.
- 2 déc. 10 h 35 — Écrit : types vidéo et vérification du contenu réel, migration 022 (essayée deux fois
  de suite dans PostgreSQL), préparation sur l'appareil (mediabunny), fenêtre d'envoi avec légende et
  arrêt, bloc « Vidéo » (éditeur, réglages, lecteur public, page du document), raccourci de catégorie,
  vidéos aussi dans « Documents ». Tests : test-videos (43 vérifications), document, calame, logique, sql.
- 2 déc. 10 h 58 — Essai réel sur téléphone simulé (390 × 844, Chrome) dans « L'Islam authentique » :
  raccourci de catégorie, puis 4 vidéos. TikTok MP4 verticale envoyée telle quelle en 1 s avec son
  affiche ; vidéo de 58 Mo allégée en 19 s à 29 Mo (toujours 1080p) ; MOV H.264 remis en MP4 sans perte ;
  HEVC d'iPhone envoyée telle quelle quand le navigateur ne sait pas la décoder (jamais le son seul).
  Les 4 se lisent dans l'aperçu lecteur, aucune erreur dans la console. Sans la migration 022, message
  clair qui renvoie au guide. Corrigé en route : le curseur revient dans le texte après une vidéo (taper ne
  la remplace plus) ; l'en-tête du mode créateur ne déborde plus sur téléphone (les boutons passent sous le
  logo). Lint, typage, build, tests : bons.
- 2 déc. 11 h 30 — Sofian, sur son téléphone : « L'espace de stockage n'accepte pas encore les vidéos ».
  Correction : plus rien à lancer. À la première vidéo, le serveur lit les réglages de l'espace
  « fichiers » (API Storage, clé secrète) et y ajoute MP4, MOV et WebM, sans rien retirer, en le gardant
  privé et en gardant sa limite. Si l'espace refuse quand même (réglage perdu), le serveur le refait et la
  vidéo est renvoyée une fois, toute seule. Essai local avec un espace qui refuse les vidéos au départ : les
  4 vidéos passent et se lisent ; réglage perdu en route : la vidéo passe quand même.

