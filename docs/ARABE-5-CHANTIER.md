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
- [x] Le sens, première relecture complète (35) : les 17 109 fiches en 29 lots de 600, dans les deux
  sens ; corrections dans `scripts/langues/arabe/unifie/corrections/NN.txt`, appliquées en dernier par
  `construire.mts` et contrôlées par `verifier-corrections.mts`. Le lot `30.txt` harmonise الْإِنْتَرْنِت
  et إِلِكْتُرُونِيّ et réunit les doublons nés des corrections (17 107 fiches).
- [x] Seconde vérification, les harakat des phrases (10) : contrôle automatique de toutes les phrases
  arabes pour les fautes que la voix prononcerait mal (مِنْ الْ pour مِنَ الْ, tanwīn après l'article,
  chadda des lettres solaires, terminaison après une préposition, mode du verbe, hamza sur un alif de
  liaison…). Seule vraie famille de fautes : l'alif de liaison écrit avec sa voyelle au milieu de la
  phrase (مَا اِسْمُكَ, بِاِرْتِيَاحٍ), que la voix ne prononce pas. Règle du cours appliquée partout
  (`alifsDeLiaison`, dans `ecriture.ts`, appliquée par `construire.mts`) ; en tête de phrase, le verbe en
  لْتَـ prend sa kasra (اِلْتَفَتَ). La voix enchaîne le tanwīn sur l'alif de liaison (« ṭabaqatuni
  jtimāʿiyya ») et dit « i » devant اسْمٌ, ابْنٌ, امْرَأَةٌ, اثْنَانِ. Mots d'emprunt avec hamza : إِسْتِرَاتِيجِيّ,
  إِسْكُتْلَنْدِيّ, إِسْتُودْيُو (lot `31.txt`).
- [x] Seconde lecture du sens, par la traduction inverse (10) : pour chaque fiche, le mot qu'on attendrait
  à partir du français seul, et le sens qu'on attendrait à partir de l'arabe seul ; les fiches triées par
  squelette arabe, pour que chaque sens aille avec sa vocalisation (عَرَضٌ symptôme / عَرْضٌ offre). Lots
  `40.txt` à `54.txt` (89 corrections), puis `55.txt` : les doutes des relecteurs tranchés (50 corrections,
  dont la translittération qui sépare d'un trait un hāʾ après s, k, t, d : tas-hīl, nak-ha, comme le fait
  désormais `translitMot`).
- [x] Les autres mots du module (5) : alphabet, lecture, jeux, conjugueur, prononcer, les 2 842 mots
  des racines et les 1 807 mots analysés des 30 textes de « Comprendre » ; dans les 22 histoires, les
  30 707 mots glosés comparés à leur forme de dictionnaire et aux homographes (une glose rangée par
  squelette pouvait passer à un mot qui s'écrit pareil : ظَهَرَ « il apparut » glosé « le dos »).
- [x] Vérifications et mise en ligne (10) : tests (arabe, tajwīd, règles, langues, histoires), typage,
  lint, contrôles des corrections, des textes et des histoires, construction du site ; les 64 182 textes
  arabes repassés dans la voix ; chaque étape publiée et vérifiée en ligne.

## Ce qui n'a pas été fait

- Les phrases des leçons et exercices de grammaire et de conjugaison ont été contrôlées automatiquement
  (harakat, alif de liaison), pas retraduites une à une.
- La voix reste celle du téléphone : des enregistrements (voix de synthèse de qualité ou récitant)
  donneraient la même prononciation partout ; cela a un coût et demande l'accord de Sofian.

## Journal

- 3 déc. 23 h 40 — La voix dit les mots comme ils sont écrits (9565d0a).
- 4 déc. 00 h 10 — Première relecture complète appliquée : 687 corrections dans le vocabulaire (sens,
  harakat, translittération, exemples, formes), 13 sens des racines, une translittération de la
  lecture, une paire d'exemples de la prononciation. Deux corrections de relecteur écartées : هَرَبٌ est
  usuel (comme هُرُوبٌ) ; طَوَالَ est la vocalisation classique (la fiche le dit, comme طِوَالَ la
  courante). 75 %.
- 4 déc. 00 h 25 — Seconde vérification des harakat : l'alif de liaison écrit comme il se dit dans
  414 fiches, 9 histoires, 5 textes de « Comprendre » et 25 exemples de grammaire ; la voix enchaîne le
  tanwīn ; mots d'emprunt avec hamza. Plan repondéré (une seconde lecture du sens ajoutée) : 80 %.
- 4 déc. 00 h 32 — Seconde lecture du sens par la traduction inverse (15 relecteurs, 17 107 fiches) :
  89 corrections, presque toutes des sens courants qui manquaient ou des natures ; quelques mots arabes
  faux (مَلَّاحٌ جَوِّيٌّ, خِيَارٌ, حَلْقَةٌ, طَاقِمٌ). Doutes tranchés (lot 55) ; شَهِيدٌ « témoin ; martyr » dans
  les racines. 90 %.
- 4 déc. 00 h 48 — Histoires : 36 gloses corrigées (homographes : ظَهَرَ, صَنَعْتُ, عَمَلٍ, إِذْنٍ, ذَهَبٌ,
  نَفَسٌ…) et 3 mots mal vocalisés (مِقْدَارٍ, مُلَاحَظَاتِهَا, حُفْرَةٌ). « Comprendre » : 8 corrections
  (racines, sens, notes, une traduction). 92 %.
- 4 déc. 00 h 50 — Tout est en ligne et vérifié (98efbdc). 100 %.
