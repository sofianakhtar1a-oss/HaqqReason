# Chantier : du mot de cinq lettres à la page du Coran (4 déc.)

Demande (10 h 35) : dans « Lis tout seul », après les mots de 2 à 5 lettres, combler le fossé jusqu'à la
lecture de pages entières du Coran, avec beaucoup d'étapes, de la créativité, des choses inattendues ; à
la fin, s'entraîner à lire des pages entières. Demande (10 h 37) : une petite partie qui explique, de
façon exhaustive, tous les symboles de la translittération (le point sous le t, etc.).

## Ce qui existe et sert de fondation

- Le texte du Coran (rasm ʿuthmānī, Ḥafṣ, Tanzil, CC BY 3.0) : scripts/langues/arabe/tajwid/coran.txt.
- Le moteur du tajwīd : analyser (les règles en couleur) et prononcer (la lecture enchaînée d'un passage,
  liaisons, assimilations, arrêt) ; ses mots s'alignent un à un sur ceux du verset (6 233 versets sur
  6 236 ; les trois autres ont une sakta « – »).
- Les pages, juzʾ, ḥizb du muṣḥaf de Médine : paquet npm quran-meta (MIT), repris en données.
- Les récitations verset par verset : everyayah.com (al-Ḥuṣarī muʿallim, al-Ḥuṣarī, al-Minshāwī,
  al-ʿAfāsī), écoutées dans le navigateur.

## Tâches (poids sur 100)

- [x] Les symboles de la translittération : une page « alphabet/symboles », chaque symbole avec sa
  lettre, son son, un exemple à écouter et son piège ; un décodeur où l'on colle une translittération
  (aussi â, š, ḫ, l'arabizi) ; un quiz ; un test : chacun des 18 947 textes translittérés de
  l'application n'emploie que des symboles expliqués — 15
- [x] Les données : le texte par juzʾ (public/coran/v1, copié tel quel, avec la notice de Tanzil), les
  4 364 signes d'arrêt placés à part sur les mots, les pages, juzʾ, ḥizb et prosternations ; la banque
  (1 677 éléments sur onze paliers, chacun avec sa lecture) ; tests — 15
- [x] L'échelle de « Lis tout seul » et les paliers des mots : mots du Coran, mots-éclairs (le mot
  s'efface), mots-trains (coupés en syllabes), liaisons (expliquées), formules — 15
- [x] Les paliers des versets : versets courts, lettres détachées, signes d'arrêt, versets, grands
  versets (souffle par souffle) ; récitateur, lecture révélée mot par mot, chronomètre, miroir — 15
- [x] Les pièges du muṣḥaf : 26 mots (imāla, ishmām, tas-hīl, lettres muettes, alif de pause, ṣād lu
  sīn, double liaison…), chacun avec son verset et son explication — 10
- [x] Les sourates courtes entières et la page du muṣḥaf : lecteur (titre et basmala des sourates, ۞,
  ۩, signes d'arrêt, numéros), récitateur qui suit le texte, couleurs du tajwīd, verset par verset,
  lecture sous les mots, chronomètre, miroir, note ; carte des 604 pages — 20
- [x] Vérifications : tests (arabe, tajwīd, coran, règles, langues, histoires), typage, lint, relecture
  du contenu religieux par un agent neuf (9 remarques, toutes reprises), captures d'écran sur téléphone
  (thèmes sombre et clair), construction ; commit 0115372 en ligne — 10

## Corrections faites en chemin

- Le moteur du tajwīd : وَجِا۟ىٓءَ (89:23) se lit « wajīʾa » (une lettre muette n'empêche plus la voyelle
  longue) ; s'arrêter sur un mot n'emprunte plus l'assimilation du mot suivant (مِّن « min », pas « mir »).
  La banque d'exemples du tajwīd reste inchangée (ses numéros suivent les progrès des élèves).

## Journal

- 4 déc. 10 h 45 — Exploration : texte, moteur, métadonnées et récitations trouvés. 0 %.
- 4 déc. 10 h 54 — Le guide des symboles en ligne. 15 %.
- 4 déc. 11 h 17 — Les treize paliers, le lecteur de pages, la carte. 70 %.
- 4 déc. 11 h 31 — Relecture : 9 remarques reprises ; captures vérifiées. 90 %.
- 4 déc. 11 h 36 — En ligne. 100 %.
