# Mettre une vidéo de ton téléphone sur le site

Dans le mode créateur, les articles des deux modules (« Les preuves de la véracité de l'islam » et
« L'Islam authentique ») peuvent contenir une vidéo de la galerie de ton téléphone : une vidéo TikTok
téléchargée, un film de l'appareil photo, un extrait enregistré.

## Rien à installer

À la première vidéo envoyée, le site règle lui-même l'espace de stockage pour qu'il accepte les vidéos
MP4, MOV et WebM. Rien n'est effacé, l'espace reste privé et sa limite de poids ne change pas. Si l'espace
oublie ce réglage, le site le refait et renvoie la vidéo, sans rien te demander.

Le fichier `supabase/migrations/022_videos.sql` fait exactement la même chose, si un jour tu préfères le
lancer à la main (Supabase > SQL Editor > New query > coller > Run).

## Trois façons d'ajouter une vidéo

- **Depuis une catégorie** : « Nouvel article à partir d'une vidéo de ton téléphone ». Tu donnes un
  titre, puis « Choisir la vidéo » ouvre ta galerie.
- **Dans un article** : le bouton **Vidéo** au bout de la barre d'outils, ou « / » puis « Vidéo de mon
  téléphone ». La vidéo se place là où se trouve le curseur.
- **Dans « Documents »** (article ou catégorie) : la vidéo rejoint les documents joints.

Pendant l'envoi, une fenêtre montre la progression ; tu peux y écrire la légende. Garde la page ouverte
jusqu'à la fin. Le bouton « Arrêter » annule tout, sans rien laisser dans l'article. Si un envoi échoue
(réseau coupé), « Réessayer » le reprend.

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
