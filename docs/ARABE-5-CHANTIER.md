# Arabe, cinquième étape : le sens de chaque mot et la voix

Demande (3 déc., 23 h 24) : vérifier pour chaque mot du module d'arabe que le français traduit bien
l'arabe et que l'arabe traduit bien le français ; corriger chaque erreur. Pour chaque mot qu'on peut
écouter, la prononciation doit être juste et correspondre à ce qui est écrit.

## Plan pondéré

- [x] La voix dit ce qui est écrit (15) : voyelles et tanwīn par défaut, noms des lettres à la pause
  écrits comme on les dit, petit alif, nom d'Allah, signes du muṣḥaf, alif de liaison, article.
- [x] La prononciation contrôlée mot à mot (15) : les 1 189 écarts relevés par la machine entre les
  harakat (ce que dit la voix) et la translittération, revus fiche par fiche ; les 64 154 textes arabes
  du site passés dans la voix, aucun ne la fait trébucher.
- [x] Le sens, première relecture complète (40) : les 17 109 fiches en 29 lots de 600, dans les deux
  sens ; corrections dans `scripts/langues/arabe/unifie/corrections/NN.txt`, appliquées en dernier par
  `construire.mts` et contrôlées par `verifier-corrections.mts`. Le lot `99.txt` harmonise الْإِنْتَرْنِت
  et إِلِكْتُرُونِيّ et réunit les doublons nés des corrections (17 107 fiches).
- [ ] Seconde vérification, les harakat des phrases (15) : contrôle automatique de toutes les phrases
  arabes pour les fautes que la voix prononcerait mal (مِنْ الْ pour مِنَ الْ, tanwīn après l'article,
  chadda des lettres solaires, terminaison après une préposition…), puis correction de chaque cas.
- [x] Les autres mots du module (5) : alphabet, lecture, jeux, conjugueur, prononcer, et les 2 842 mots
  des racines de « Comprendre ».
- [ ] Vérifications et mise en ligne (10).

## Journal

- 3 déc. 23 h 40 — La voix dit les mots comme ils sont écrits (9565d0a).
- 4 déc. 00 h 10 — Première relecture complète appliquée : 687 corrections dans le vocabulaire (sens,
  harakat, translittération, exemples, formes), 13 sens des racines, une translittération de la
  lecture, une paire d'exemples de la prononciation. Deux corrections de relecteur écartées : هَرَبٌ est
  usuel (comme هُرُوبٌ) ; طَوَالَ est la vocalisation classique (la fiche le dit, comme طِوَالَ la
  courante). 75 %.
