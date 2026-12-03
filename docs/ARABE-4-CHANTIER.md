# Chantier : l'arabe, quatrième étape (3 déc., soir)

Demande : passer tout le sous-module de l'arabe au peigne fin et corriger chaque erreur trouvée,
d'abord la prononciation des lettres (le qāf, « kāf grave » ; le rāʾ roulé, ra, ri, ru ; toutes les
lettres) ; ajouter pour chaque lettre l'explication de sa bonne prononciation ; revoir le tajwīd et
y ajouter tout ce qui manque (explications, exercices, couleurs, animations), dans la lecture de
Ḥafṣ seulement (rien de Warsh) ; ajouter à l'arabe tous les mots français du vocabulaire anglais qui
n'y sont pas encore, avec leur traduction en arabe littéraire ; analyser entièrement les neuf PDF
fournis et ajouter au module tout ce qu'il n'a pas encore. Détaillé, clair, pédagogique, exhaustif.

PDF : Institut Assahaba (niveau débutant, 112 p. ; niveau préparatoire, 88 p.) ; Résumé des règles de
tajwid (Ḥafṣ, 140 p.) ; Règles de tajweed simplifiées (38 p.) ; Qourʾan – Tajwid (69 p.) ; L'alphabet
arabe (117 p.) ; Je lis l'arabe en 20 leçons (66 p.) ; Comprendre 80 % du Coran (75 p.) ; Apprendre et
enseigner le Coran comme le Prophète (82 p.). Le contenu des livres est repris en idées et en faits,
reformulé : pas de copie de leurs textes.

Règles : ne rien supprimer de l'existant (sauf ce qui est demandé) ; décider seul des détails ; point
toutes les 20 minutes ; tests, typage, lint, build ; commit et mise en ligne de chaque élément fini.

## Tâches (poids sur 100)

- [x] La voix des lettres : ce que reçoit la voix pour une lettre ou une syllabe seule, le choix de
      la voix, le qāf, le rāʾ et toutes les lettres — 10
- [x] Pour chaque lettre, comment bien la prononcer : point de sortie, caractéristiques, la lettre
      avec chaque voyelle (lourde ou légère), erreurs des francophones, astuces — 10
- [x] Analyse des neuf PDF : inventaire complet de leur contenu, comparé au module — 10
- [x] Tajwīd : revue complète, puis tout ce qui manque (leçons, exercices, couleurs, animations) — 20
- [x] Vocabulaire : les sens français du module anglais absents de l'arabe (≈ 9 700 sens à traiter) — 25
- [x] Compléments tirés des PDF : alphabet, lecture, grammaire, vocabulaire du Coran, pédagogie — 15
- [x] Revue au peigne fin du reste du module (règles, dictées, histoires, conjugaison…) — 5
- [x] Vérifications et mise en ligne — 5

## Journal

- 3 déc. 17 h 55 — Début. Les 9 PDF extraits (787 pages) ; l'écart du vocabulaire mesuré : 9 689 sens
  français du module anglais sans mot arabe.
- 3 déc. 18 h 01 à 18 h 36 — La voix d'une lettre seule (522dd37) ; « Prononcer juste » pour les 29 lettres
  (c5f00d6) ; « Toutes les syllabes » (0ec7344) ; corrections du tajwīd et des caractéristiques (e63bdfc) ;
  « Écrire les lettres » (2ad0a96) ; le tajwīd en 25 leçons et la lecture en 35 étapes (0ef8325).
- 3 déc. 19 h 42 — Vocabulaire : lots 17 à 40 écrits puis relus par un second rédacteur (661 corrections,
  167 lignes retirées) ; 16 964 mots, 413 sens ajoutés à des mots existants ; homographes admis par une
  liste ; nisba en « -ī » (7fea941).
- 3 déc. 20 h 15 — Lot 41 : 145 mots des livres (Comprendre 80 % du Coran, Assahaba), versets vérifiés sur
  le texte du Coran du dépôt : 17 109 mots. Sept leçons de grammaire nouvelles (nom, verbe, particule ;
  préposition + مَا ; les quatre états ; ذُو, أُولُو, أَهْلٌ, آلٌ ; le lām d'insistance ; كَلَّا, أَيَّانَ, أَنَّى ;
  les schèmes d'intensité). Conjugueur : 152 verbes, forme IX. Jeux de lettres (ordre, grille, lettres
  détachées, écrire lié, dictée). Revue au peigne fin de tout le module (grammaire, conjugaison, dictées,
  histoires, textes, racines, tajwīd et son moteur, lecture, alphabet) ; les corrections des fichiers
  rangés reportées dans leurs sources (histoires, dictées, textes, racines), reconstruites à l'identique.
- 3 déc. 20 h 35 — Dernière passe : ce que les livres proposaient encore en tajwīd (points de chaque
  inventaire, versets vérifiés), en lecture (formes des lettres, muṣḥaf de Médine, alif de liaison…) et
  en grammaire (couleurs en ـِيٌّ) ; leçons « plus » et textes de l'interface relus ; « Écrire lié »
  montre la forme liée (ـ au lieu d'un joint invisible que Chrome ne suit pas). Tests, typage, lint,
  build ; pages vérifiées à 390 px. Chantier terminé (100 %).

## À faire vérifier par un maître de la récitation (avis divergents, laissés avec prudence)

- فِرْقٍ (26:63) à l'arrêt : lourd seulement (Ayman Suwayd) ou les deux lectures (al-Mīhī) — les deux
  avis sont donnés.
- ٱلْمُصَيْطِرُونَ (52:37) : ṣād préféré, sīn permis ; مِصْرَ lourd et ٱلْقِطْرِ léger à l'arrêt.
- La forme des lettres du muṣḥaf de Médine (ج ح خ en seconde position, hāʾ) décrite sans détail.
