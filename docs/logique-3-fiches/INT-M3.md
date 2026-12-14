# INT-M3 — module `metatheorie` : arithmetique, codage, incompletude, prouvabilite

Fichiers modifiés (et eux seuls) : `src/lib/logique-formelle/contenu/metatheorie/arithmetique.ts`, `codage.ts`,
`incompletude.ts`, `prouvabilite.ts`. Ni `index.ts` ni `carte.ts` n'ont été touchés.

## Manques

Matrice, section « ### metatheorie », lignes qui visent mes fichiers :

- [L-dialectique-hall-open-scienc-3 p. 150, note 273] Yourgrau, « la syntaxe ne peut supplanter la sémantique » : déjà
  présent (incompletude, section « Ce qu'ils ne disent pas », rem « vrai et démontrable : deux lectures
  philosophiques ») ; complété : référence (*A World Without Time*, 2005, trad. *Einstein/Gödel*), citation courte
  vérifiée dans la source, et la précision « c'est une lecture, non un théorème ».
- [L-logique-livre-complet-190-2 p. 125] Gödel précurseur de la calculabilité : déjà présent (codage, histoire
  « Gödel, 1931 ») ; renvoi ajouté vers « Décidabilité et calculabilité ».
- [L-logique-livre-complet-190-2 p. 133] 2 + 2 = 4 pas à pas : ajouté (arithmetique, section « L'arithmétique de
  Robinson Q », ex « 2 + 2 = 4, pas à pas » ; exercice a75, preuve vérifiée par le moteur).
- [L-logique-livre-complet-190-2 p. 140] table de codage de Smith (codes impairs, 2i pour la i-ième variable) :
  ajouté (codage, section « Arithmétiser la syntaxe », premier paragraphe).
- [L-logique-livre-complet-190-2 p. 141] décodage de 35 872 267 500 : écarté (exemple équivalent déjà présent avec
  85 050, et le site n'emploie pas la table de Smith ; la fiche le dit).
- [L-logique-livre-complet-190-2 p. 146] barbier : déjà présent (ensembles.ts, piège « le barbier n'est pas un
  paradoxe », ajouté par M1) ; rien à ajouter dans codage (carte « Russell (1901) »).
- [L-logique-livre-complet-190-2 p. 147] version informelle « G vraie et non démontrable » : déjà présent
  (incompletude, thm « La phrase de Gödel est vraie dans ℕ » et piège « « G est vraie » : par rapport à quoi ? ») ;
  reprise pour débutant dans la nouvelle section « Les deux théorèmes, racontés pas à pas » (pas 4).
- [L-logique-livre-complet-190-2 p. 151-152] PR « par le bas » : déjà présent en une phrase (rem « quelques
  conventions ») ; développé (arithmetique, section « La boîte à outils… », thm « PR « par le haut » et « par le
  bas » » avec preuve d'équivalence et exemple d'étages ; exercices a82, a83).
- [L-logique-livre-complet-190-2 p. 183] naturalisation (Einstein témoin, faille constitutionnelle) : déjà présent ;
  corrigé (voir Erreurs).
- [L-logique-livre-complet-190-2 p. 183] fin de vie : déjà présent ; précisé (hospitalisation d'Adèle en 1977, mort à
  Princeton en janvier 1978) et chronologie corrigée (voir Erreurs).
- [L-prop-1 p. 6-7] formules comme ensembles dans V_ω (Dehornoy) : ajouté (codage, section « Arithmétiser la
  syntaxe », intertitre « Une autre voie : coder les formules par des ensembles » : intuition, déf. V_ω et contrepartie
  c(φ), ex calculé et lu, rem sur la bijection d'Ackermann 1937 avec ℕ ; notion `ensembliste` ; exercices c55, c56).
- [L-so-1 p. 26-27] fonctions vl₁, vl₂ et détail de ins : ajouté (incompletude, section « Aller plus loin :
  l'incomplétude au second ordre », déf. « ω-modèle formel et satisfaction formalisée », avec un exemple
  d'insertion).
- [L-logique-premier-ordre-3 p. 249] ω-complétude arithmétique (à distinguer du sens de Heil) : ajouté (incompletude,
  déf. « ω-cohérence et correction » : théorie ω-complète, PA ne l'est pas ; renvoi au piège « quatre ω à ne pas
  confondre » de second-ordre/ordres.ts ; exercice i55). La note de M2 dans completude.ts renvoie déjà à cette section.
- Les autres lignes de la section relèvent de M1 (metalangage, ensembles, systemes, correction) ou de M2
  (completude : Ex. 4, 8, 9, construction L_n, d-consistance, Mates).

Lignes de la fiche L-logique-livre-complet-190-2 hors matrice, et éléments du message de lancement :

- [p. 141] le terme « super-nombre de Gödel » et l'avertissement : ajouté dans codage, où se fait le codage des
  démonstrations (§ « Numéroter les suites », piège « deux étages à ne pas mélanger » ; exercices c53, c54).
- [p. 120-121] exemple T₀ = {A} : ajouté dans incompletude, comme le demande le lancement, sous l'angle du vocabulaire
  (section « Le vocabulaire », ex « deux lettres, quatre théories » : {A} incomplète, {A, B} et {A, ¬B} complètes,
  {A, ¬A} incohérente ; exercice i53), avec renvoi à « La complétude » pour le lemme de Lindenbaum. La fiche visait
  completude.ts (M2) pour l'énumération B, A ∨ B, ¬A, A → B : si M2 l'ajoute, qu'il renvoie à cet exemple plutôt que de
  redire complet / incomplet.
- [p. 135] « pairs » et « premiers » comme ensembles définissables : ajouté dans arithmetique, où sont leurs formules
  (section « Le langage de l'arithmétique », déf. « ensemble définissable dans ℕ », lecture de ℕ ⊨ φ(n̄), piège « tout
  ensemble d'entiers n'est pas définissable » ; notion `definissable` ; exercices a78, a79, a80).
- [p. 124] piège « incohérente n'est pas la négation d'incomplète » : ajouté (incompletude, section « Le vocabulaire »,
  définition d'« incomplète » et piège « incomplète n'est pas le contraire de cohérente » ; exercice i54).
- [p. 137] Q₁ = Q + φ₀ encore incomplète : ajouté (exercice a76).
- [p. 177] formule de Rosser : vérifiée ; la version du site (avec ≤ et les deux cas de la preuve) est juste.
- [p. 182-183] trajet de Gödel (Transsibérien, Japon, San Francisco, mars 1940) : déjà présent, conservé.
- [p. 125] l'hypothèse du continu, premier problème de Hilbert : déjà présent, gardé dans le rappel.
- [p. 183] bibliographie (Cori-Lascar, Enderton, Smith, Delahaye, Cassou-Noguès) : déjà présent (rem « pour aller plus
  loin »).
- [p. 140, 144, 150-152, 157] SS0, est_terme, Prop. 1, conventions N⁰ et n!, axiomes de PA par ∃ borné : déjà présents.
- [L-prop-3 p. 9] axiomes de < (Roegel) : présents dans predicats/theories.ts (Q6), rem « Autre signature
  possible » ; renvoi ajouté (arithmetique, rem « et si < était un symbole primitif ? » : dans notre présentation ce
  sont des théorèmes de Q) ; exercice a77 (Q démontre ∀x ¬∃z x + s(z) = 0, preuve vérifiée).
- [L-logique-premier-ordre-2 p. 139] « induction mathématique ≠ raisonnement inductif » : traité par P4
  (propositionnelle/deduction-naturelle.ts) ; renvoi ajouté (arithmetique, section « L'arithmétique de Peano PA »).

Plancher `metatheorie` (vérifié pour un débutant) :

- hiérarchie arithmétique : enrichi (arithmetique, intertitre « Les recherches sans fin : la hiérarchie
  arithmétique » : intuition, ex « un tiroir et une plage sans fin », lecture de Δ₀, Σ₁, Π₁, ex « classer quelques
  phrases » (91 premier, nombre parfait impair, Goldbach, infinité des premiers), piège « la classe d'une écriture,
  et non d'un fait », histoire Kleene, Mostowski, Post, « À retenir » ; exercices a72, a73, a74, a79).
- Rosser : enrichi (incompletude, ex « une course entre démonstrations » ; exercice i56).
- Gentzen et ε₀ : enrichi (ex « une descente qui finit toujours », lecture « epsilon zéro », renvoi aux ordinaux
  d'ensembles.ts, piège « une preuve de cohérence vaut ce que vaut son principe » ; exercice i60).
- Goodstein et Paris-Harrington : Goodstein déjà accessible (définitions, deux suites pas à pas, exercices) ;
  Paris-Harrington enrichi (ex « six invités, deux couleurs », parties « relativement grandes » ; exercice i61).
- Ackermann : enrichi (calcul de A(1, 1) à la main, rem « pourquoi elle échappe aux fonctions récursives
  primitives », attribution Péter 1935, Robinson 1948 ; exercice a81).
- Turing et le problème de l'arrêt : renvoi (decidabilite.ts, M2) ; ajouté dans incompletude la preuve de
  l'incomplétude par l'arrêt (rem « une autre preuve, par le problème de l'arrêt » ; exercice i57).
- Rice : renvoi (decidabilite.ts, M2, thm « Théorème de Rice (1953) ») ; rien dans mes fichiers.
- Löb : enrichi (incompletude : idée en une phrase, ex « la phrase qui promet la Lune », rem « Löb et le paradoxe de
  Curry » avec renvoi à paradoxes/menteur.ts, piège « Löb ne dit pas que T doute de ses théorèmes » ; exercices i58,
  i59 ; renvoi depuis prouvabilite).
- indéfinissabilité de Tarski : enrichi (codage : idée en une phrase, ex « un juge qui ne peut pas s'écrire », lecture
  de ℕ ⊨ φ).

## Débutants

- arithmetique : rem sur < primitif ; ensembles définissables (définition lue à voix haute, deux exemples vérifiés à
  la main, piège du dénombrement) ; hiérarchie arithmétique complète (voir Plancher) ; 2 + 2 = 4 pas à pas ;
  Ackermann (calcul à la main, intuition diagonale) ; PR par étages (théorème, exemple, preuve) ; Zermelo contre von
  Neumann ; récurrence ≠ induction des sciences (renvoi) ; 13 exercices (a72 à a84).
- codage : lecture de ⌜e⌝ et de ⌜φ⌝̄ ; autre convention (Smith) ; super-nombre et piège des deux étages ; codage
  ensembliste dans V_ω (intuition, définition, exemple calculé et lu, lien avec les numéros par Ackermann) ; tableau
  de Gödel (la diagonale de Cantor devient un trou) ; image du juge pour Tarski et lecture de ℕ ⊨ φ ; la phrase de
  Gödel en mots, à la manière de Quine ; 7 exercices (c53 à c59).
- incompletude : section neuve « Les deux théorèmes, racontés pas à pas » (énoncés en deux phrases, image de la
  machine honnête, six pas de Gödel, piège « l'image n'est pas la preuve », « À retenir ») ; vocabulaire (incomplète,
  exemple à deux lettres, piège du « et », ω-complétude) ; Rosser (course) ; preuve par l'arrêt ; Löb (idée, image,
  Curry, piège) ; Gentzen (descente, lecture, piège) ; Paris-Harrington (six invités) ; 12 exercices (i50 à i61).
- prouvabilite : image du registre des théorèmes (K, 4, pas de T, Löb) ; image de la hiérarchie d'entreprise pour les
  cadres de GL ; renvoi vers l'explication de Löb ; 2 exercices (p34, p35).

## Répétitions

Réduites de mon côté (rappel et renvoi) :

- codage, section « Rappel : l'argument diagonal de Cantor » (doublon signalé par M1) : thm « Théorème de Cantor »
  réduit à un rappel de deux phrases ; thm « ℝ n'est pas dénombrable » et rems « pourquoi 1 et 2 » et « les réels et
  les parties de ℕ » réduits à un rappel avec renvoi vers ensembles.ts (« Le théorème de Cantor », « Le continu : ℝ et
  les parties de ℕ ») ; notion `reels` et exercices c48, c49 retirés (mêmes questions qu'ensembles en6, en17). Gardé ce
  qui sert le codage : la diagonale ligne à ligne, les cartes Cantor / Russell / Turing / Tarski-Gödel, et le nouveau
  tableau de Gödel.
- incompletude, intertitre « L'hypothèse du continu » : déf. HC et thm d'indépendance redisaient ensembles.ts (section
  « Cardinaux, alephs et hypothèse du continu », enrichie par M1) ; réduits à un paragraphe de rappel (Cantor 1878,
  premier problème de Hilbert, Gödel 1938, Cohen 1963) avec renvoi ; gardé la rem propre à l'incomplétude ; exercice
  i35 (2⁵ = 32) retiré, doublon d'ensembles en8.
- codage, histoire « Le Menteur chez les logiciens de langue arabe » : deux paragraphes réduits à un rappel avec renvoi
  vers paradoxes/tradition.ts (« Les solutions arabes et médiévales »), qui traite al-Abharī, al-Ṭūsī, Dawānī et la
  précaution sur Tarski.
- arithmetique, exercice a52 (« combien d'éléments a 4 chez von Neumann ? ») : même question qu'un exercice d'ensembles
  (ordinal 4) ; remplacé par a84 (4 chez Zermelo), qui contraste les deux constructions.

Renvois ajoutés vers d'autres modules : paradoxes/ensembles.ts (« Une même structure : la diagonale »),
paradoxes/menteur.ts (Curry, Menteur de Quine), paradoxes/tradition.ts, second-ordre/ordres.ts (« quatre ω »),
predicats/theories.ts (< primitif), predicats/semantique.ts (hiérarchie des Vₙ), propositionnelle/deduction-naturelle.ts
(récurrence), ensembles.ts (ordinaux, ZF, HC).

Doublons repérés hors de mes fichiers (à traiter) :

- paradoxes/ensembles.ts, section « Une même structure : la diagonale » : ses cartes Cantor / Russell / Menteur
  recoupent les cartes de codage (Cantor / Russell / Turing / Tarski-Gödel) ; complémentaires, un renvoi suffit de son
  côté vers codage pour Gödel et Turing.
- predicats/theories.ts (Q6), rem « Autre signature possible » : axiomes de < ; mon côté ne les redit pas, il renvoie.

## Erreurs

- codage, paragraphe d'ouverture : le plan renvoyait à des « sections 2 à 6 » qui ne correspondaient plus au chapitre
  (neuf sections) ; remplacé par un plan sans numéros.
- incompletude, renvois internes : « le piège de la section 1 » visait un piège inexistant ; « l'exemple de la
  section 1 / 2 » ; remplacés par les titres de section (la nouvelle section de tête aurait de toute façon décalé les
  numéros).
- incompletude, vie de Gödel : « examen de naturalisation américaine, en 1948 » → audience de décembre 1947
  (citoyenneté en 1948), témoins Einstein et Oskar Morgenstern ; « ses témoins l'en dissuadèrent » → ils tentèrent de
  l'en dissuader et le juge écourta la discussion (récit de Morgenstern). « Se tourne alors… vers la relativité »,
  placé après 1955, laissait croire à un travail postérieur à la mort d'Einstein : l'univers en rotation date de 1949.
  Entrée à l'université de Vienne « en 1923 » : les sources divergent (1923 pour MacTutor et l'IAS, 1924 pour la SEP et
  l'université de Vienne) ; formulation adoucie (« au milieu des années 1920 »).
- arithmetique, Ackermann : « variante de Péter et Robinson de la fonction d'Ackermann, 1928 » était ambigu ; précisé
  (Péter 1935, Robinson 1948, Ackermann 1928).
- Note : WebSearch n'a renvoyé que des titres et des liens, sans extraits ; les dates retenues sont celles que
  confirment les pages trouvées par recherche exacte, ou adoucies quand elles divergent.

## Chiffres

- Sections : 1 ajoutée (incompletude, « Les deux théorèmes, racontés pas à pas ») ; 2 intertitres ajoutés
  (arithmetique, hiérarchie arithmétique ; codage, codage par des ensembles).
- Notions : 3 ajoutées (`definissable`, `ensembliste`, `recit`), 1 retirée (`reels`, doublon), 2 renommées
  (`delta-sigma`, `cantor`).
- Exercices : 34 ajoutés, 4 retirés (a52, c48, c49, i35 : doublons) ; arithmetique 71 → 83, codage 52 → 57,
  incompletude 49 → 60, prouvabilite 33 → 35.
- Tests : `test-logique-chapitre.mts` sur les quatre chapitres : 0 erreur, 0 avertissement ;
  `test-logique-contenu.mts` : 315 chapitres, 15 062 exercices, 0 erreur, 0 avertissement ;
  `test-logique-symboles.mts` : 237 symboles, 0 erreur, 0 avertissement.
