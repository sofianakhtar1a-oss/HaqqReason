# Mettre une vidéo de ton téléphone sur le site

Dans le mode créateur, les articles des deux modules (« Les preuves de la véracité de l'islam » et
« L'Islam authentique ») peuvent contenir une vidéo de la galerie de ton téléphone : une vidéo TikTok
téléchargée, un film de l'appareil photo, un extrait enregistré.

## À faire une seule fois

L'espace de stockage doit apprendre à accepter les vidéos :

1. Ouvre ton projet sur <https://supabase.com/dashboard>.
2. Menu de gauche : **SQL Editor**, puis **New query**.
3. Colle tout le contenu du fichier `supabase/migrations/022_videos.sql`, puis clique sur **Run**.
4. La ligne affichée en bas doit contenir `video/mp4`, `video/quicktime` et `video/webm`.

Rien n'est effacé : la liste des fichiers acceptés est seulement complétée. Tant que ce n'est pas fait,
l'envoi d'une vidéo s'arrête avec un message qui te renvoie ici.

## Trois façons d'ajouter une vidéo

- **Depuis une catégorie** : « Nouvel article à partir d'une vidéo de ton téléphone ». Tu donnes un
  titre, puis « Choisir la vidéo » ouvre ta galerie.
- **Dans un article** : le bouton **Vidéo** au bout de la barre d'outils, ou « / » puis « Vidéo de mon
  téléphone ». La vidéo se place là où se trouve le curseur.
- **Dans « Documents »** (article ou catégorie) : la vidéo rejoint les documents joints.

Pendant l'envoi, une fenêtre montre la progression ; tu peux y écrire la légende. Garde la page ouverte
jusqu'à la fin. Le bouton « Arrêter » annule tout, sans rien laisser dans l'article.

## Ce que le site fait tout seul, sur ton téléphone

- Une vidéo **TikTok téléchargée** (MP4) part telle quelle : aucune perte.
- Une vidéo de l'**iPhone** (HEVC, souvent en .MOV) est convertie en MP4 lisible sur tous les appareils,
  y compris Android et Windows.
- Une vidéo **trop lourde** (plus de 50 Mo, le plafond par fichier de l'offre gratuite de Supabase) est
  allégée juste ce qu'il faut pour passer. Au-delà d'environ une heure, découpe-la d'abord en parties
  (L'Alambic → Découper).
- Une **image d'aperçu** est tirée de la vidéo : les visiteurs la voient avant d'appuyer sur lecture, et
  la vidéo ne se télécharge que s'ils la lancent.

## Pour les visiteurs

La vidéo se lit dans l'article, avec ses proportions : une vidéo verticale (TikTok) garde la hauteur de
l'écran. Elle reste privée tant que l'article n'est pas publié. Le lien de lecture se renouvelle tout
seul : une longue vidéo ne s'interrompt pas.

Dans « Réglages du bloc » (sélectionne la vidéo) : la légende et la largeur (normale, large, pleine
largeur).
