# INT-V1 : intégration du module `verifacteurs`

Fichiers modifiés (tous dans `src/lib/logique-formelle/contenu/verifacteurs/`) : `rendre-vrai.ts`, `principes.ts`,
`candidats.ts`, `verites-difficiles.ts`, `semantique-exacte.ts`, `logique.ts`, `debats.ts`, `tradition.ts`.
Aucun autre fichier du site n'a été touché (ni `index.ts` ni `carte.ts`).

## Manques

### Matrice (section « ### verifacteurs »)

- [L-epist-1 p. 25-27] nafs al-amr : critère de la supposition fictive et paire « quatre est pair » / « cinq est pair » :
  **ajouté** (`tradition.ts`, section « Le réel : wāqiʿ et nafs al-amr », intertitre « « Quatre est pair », « cinq est
  pair » : la frontière du nafs al-amr ») : intuition (deux élèves), définition « mental essentiel et supposition
  fictive » (Ṭāshköprüzāde d'après Kuşlu 2020 ; critère de Tahānawī : n'est hors du nafs al-amr que ce qui repose sur
  une supposition fictive, farḍ ikhtirāʿī ; la supposition par abstraction, farḍ intizāʿī, n'en fait pas sortir),
  exemple travaillé en deux questions sur trois énoncés, piège « « mental » ne veut pas dire « hors du réel » » (avec
  le raisonnement par l'absurde), ligne d'À retenir, notion `supposition`, 4 exercices (tr31-tr34). La définition de
  l'étendue (science divine, science humaine, objets) n'est pas répétée : **renvoi** à `paradoxes/connaissance.ts`,
  section « Les solutions de la tradition ». Précisions dans la définition et la carte existantes : « une simple
  supposition » devient « une supposition purement fictive », « ce qui n'est que supposé » devient « supposé par
  fiction ».

### Plancher (« ### Plancher : verifacteurs »)

- maximalisme : déjà présent (`principes.ts` « Le maximalisme et ses variantes » ; `debats.ts` « Contre le maximalisme »).
- nécessitation : déjà présent (`rendre-vrai.ts` « Rendre vrai : de quelle relation parle-t-on ? », méthode pas à pas
  ajoutée ; `principes.ts` « Le nécessitarisme et les vérités nécessaires »).
- Armstrong : déjà présent (`candidats.ts` « États de choses et faits » ; `verites-difficiles.ts` totalité, combinatoire).
- vérités négatives : déjà présent (`verites-difficiles.ts` « Les vérités négatives »).
- faits de totalité : déjà présent (`verites-difficiles.ts` « Les faits de totalité d'Armstrong » ; `candidats.ts`).
- survenance : déjà présent, enrichi (`principes.ts` « La vérité survient sur l'être » ; `debats.ts` « Trois relations
  à ne pas confondre »).
- Bigelow : déjà présent (`rendre-vrai.ts` histoire ; `principes.ts` ; `verites-difficiles.ts` lucrétianisme).
- Mulligan Simons Smith : déjà présent (`rendre-vrai.ts` histoire ; `candidats.ts` « Moments et tropes »).
- Fine exact : déjà présent (`semantique-exacte.ts` en entier ; `logique.ts`).
- van Fraassen : déjà présent (`logique.ts` « Van Fraassen et l'implication tautologique »).
- Yablo aboutness : déjà présent (`logique.ts` « Le sujet d'une phrase et l'à-propos »).
- correspondance : déjà présent (`rendre-vrai.ts` « Théorie de la vérité et théorie des vérifacteurs » ; `tradition.ts`).
- déflationnisme : déjà présent (`debats.ts` « Les lectures déflationnistes ») ; glose ajoutée à sa première mention
  (`rendre-vrai.ts`).
- vérifacteur minimal : déjà présent (`principes.ts` « Vérifacteurs minimaux »).
- projection : écarté (sans objet, d'après le message de lancement).
- nafs al-amr : complété (voir la ligne de la matrice).
- Rodriguez-Pereyra : déjà présent (`principes.ts` thèse de la conjonction, *Mind* 2006 ; `debats.ts` « Vérifacteurs et
  fondement »).
- Merricks : déjà présent (`debats.ts` « Contre le maximalisme » ; `verites-difficiles.ts` ; `rendre-vrai.ts`).
- présentisme : déjà présent (`verites-difficiles.ts` « Le passé et le futur » ; `debats.ts` « L'objection au
  présentisme vue comme un débat ») ; ajout de la réponse éternaliste de Mellor (voir plus bas).
- contrefactuels et dispositions : déjà présent (`verites-difficiles.ts` « Contrefactuelles et dispositions »).

### Fiches A-meta-3 (Mulligan), A-structure-de-la-realite-real-1 et -2 (lignes qui touchent le module)

- [A-meta-3 p. 10 ; A-structure-1 p. 24-26] trope (Williams, accident individuel, mode) : déjà présent, **enrichi**
  (`candidats.ts` « Moments et tropes » : synonymes accident individuel / mode, emprunt du mot à Santayana).
- [A-meta-3 p. 10-11] trope lié à son porteur par l'inhérence : **ajouté** (définition du trope) + **renvoi** à
  « Identité, individuation, universaux, parties et touts » (domaine Métaphysique), section « Inhérence ».
- [A-meta-3 p. 5] conception platonicienne / aristotélicienne des propriétés : **ajouté** (carte « Universaux immanents »
  de `candidats.ts`, exercice c45).
- [A-meta-3 p. 6 ; A-structure-2 p. 116-117] ordre des relata : déjà présent (`candidats.ts` « Les relations ») et
  exploité dans l'exemple pas à pas de la composition non méréologique ; présentation générale : renvoi (analytique).
- [A-meta-3 p. 11-12] régression de la ressemblance (Russell) : déjà présent ; **ajouté** la réponse par la relation
  interne (carte « La ressemblance ») et le piège « toute régression infinie n'est pas vicieuse » (exercices c43, c44).
  Argument du paradigme (tache blanche, Husserl) : écarté (variante historique de la même régression ; relève de
  l'analytique).
- [A-meta-3 p. 12] « ce qui rend vrai a ressemble à b, c'est la paire a, b » : **ajouté** sous la forme « Ali est
  distinct de Zoé » rendue vraie par Ali et Zoé (`verites-difficiles.ts`, exemple « le test, pas à pas », vd37).
- [A-meta-3 p. 15] « victoire de la particularité » d'Armstrong : **ajouté** (définition de l'état de choses, c40).
- [A-meta-3 p. 15, 17] rôle de vérifacteur des états de choses et des tropes ; « Sam existe » rendue vraie par Sam :
  déjà présent (`candidats.ts`).
- [A-meta-3 p. 18] Mellor (théorie B à vérifacteurs) : **ajouté** (`verites-difficiles.ts`, « Le passé et le
  présentisme », remarque après Armstrong ; exercice vd39 ; renvoi à « Le temps en logique », section « McTaggart : le
  temps existe-t-il ? »).
- [A-meta-3 p. 21 ; A-structure-1 p. 36-37] relation interne : déjà présent, **refondu pour le débutant**
  (`verites-difficiles.ts`, « Les relations internes ») : intuition (pommes, livre sur la table), définition par la
  nécessitation par les termes, définition de la relation externe, test pas à pas, piège à deux volets, 4 exercices
  (vd35-vd38). Contraste instanciation interne / exemplification externe (Mulligan) : écarté (technique, analytique).
- [A-meta-3 p. 21] survenance : déjà présent, **enrichi** (`principes.ts` : image de l'écran, définition générale,
  piège « survenir n'est pas dépendre », 2 exercices) ; survenance du mental et du moral : **renvoi** au chapitre
  « Identité, fonctionnalisme et causalité mentale » (domaine Philosophie de l'esprit), section « Survenance et
  exclusion causale (Kim) ».
- [A-meta-3 p. 22] Fine : priorité de l'essence sur la dépendance : **renvoi** (`verites-difficiles.ts`, remarque après
  « Socrate et son singleton », vers « La métaphysique analytique » du domaine Philosophie analytique).
- [A-structure-1 p. 28-29] trichotomie mode / état / fait de Lowe (1998, p. 236) : **ajouté** (`candidats.ts`, piège
  « trois confusions à éviter » ; exercice c41). Vérifiée sur la citation de la source.
- [A-structure-1 p. 32-34 ; A-structure-2 p. 138-140] régression de Bradley : déjà présent (liste en quatre étapes),
  **enrichi** (piège régression vicieuse / inoffensive ; renvoi à « Substance, accident, matière et forme », section
  « Relation », domaine Métaphysique). La reconstruction en constituants {R, a, b} est écartée (même argument que la
  liste, notation sans gain pour le débutant) ; versions « exemplification » de Lowe et Loux : analytique.
- [A-meta-3 p. 10 (Stout, Küng, Bacon, Denkel), p. 9 (non-parallélisme forme logique / ontologique), p. 14 (tropes
  relationnels matériels, Gardies), p. 14-15 (rôles des états de choses), p. 20 (dépendance existentielle rigide /
  générique, univocité de l'existence chez Lewis), p. 21 (essence relationnelle) ; A-structure-1 p. 31-32, 37-39, 61-63,
  107 ; A-structure-2 p. 125-137, 144-179] : relèvent de la métaphysique analytique générale (chapitre
  `metaphysique-analytique` en cours de rédaction) : non ajoutés ici, renvois posés du côté des vérifacteurs là où le
  module y touche (fondement, essence, survenance).

## Débutants

- **rendre-vrai** (premier chapitre) : « contingente » défini à sa première apparition ; « nécessairement » glosé
  (« dans toute situation possible ») ; méthode pas à pas du test de nécessitation ajoutée à l'exemple « Qui nécessite
  quoi » ; « déflationniste » et « survient » glosés à leur première apparition. Exercices e36 (contingence), e37
  (méthode), e38 (la Lune et le chat).
- **principes** : survenance (intuition par l'écran et les pixels, sens technique contre sens courant de « survenir »,
  définition générale, cas particulier de la vérité sur l'être, piège avec contre-exemple triangle / trilatère, À
  retenir, exercices p39, p40) ; lecture de $φ ⊨ ψ$ ; « monde possible » et « fusion » glosés ; renvoi vers les
  relations internes.
- **candidats** : vocabulaire particulier / universel / instancier (intuition des deux tee-shirts, définition, renvoi
  Métaphysique) ; trope (synonymes, Santayana, inhérence, exemple de la rose refait pas à pas, piège « trois
  confusions » : figure de style, universel, état de choses selon Lowe) ; état de choses (« victoire de la
  particularité », exemple pas à pas de la composition non méréologique, conceptions platonicienne et aristotélicienne) ;
  Bradley (piège régression vicieuse ou inoffensive) ; À retenir complété ; notion `universaux` ; exercices c37 à c45.
- **verites-difficiles** : relations internes et externes (intuition, définitions, test pas à pas, piège, À retenir
  refait, exercices vd35 à vd38) ; lecture à voix haute de $¬∃x Licorne(x)$ ; Mellor (vd39) ; renvoi sur
  l'essentialisme.
- **semantique-exacte** : exemple de la vie courante (le café au sucre et au lait) pour les vérifications exacte,
  inexacte et lâche ; exercices x37, x38.
- **logique** : « littéral » défini à sa première apparition.
- **debats** : propriétés du fondement glosées (irréflexive, transitive) ; exemple « des fondements ordinaires »
  (conjonction, disjonction, existentielle ; fonder n'est pas causer) ; exercices db30, db31.
- **tradition** : voir la ligne de la matrice.

## Répétitions

Réduites dans le module :

- `debats.ts`, « Contre le maximalisme » : les trois réponses à la promiscuité étaient exposées une seconde fois après
  `principes.ts` (« Le nécessitarisme et les vérités nécessaires ») ; réduites à un rappel d'une phrase (qui garde la
  condition de pertinence, utilisée par l'exercice db24) suivi d'un renvoi.

Vérifiées et laissées (déjà rappel + renvoi) : Restall (`principes` ; rappels dans `logique`, `debats`, `candidats`),
singleton de Socrate (`rendre-vrai` ; `verites-difficiles`), Austin et Strawson (`candidats` ; `debats`), Schaffer
(`candidats` ; `verites-difficiles`), objection du fondement de Sider (`verites-difficiles` ; `debats`).

Renvois posés vers d'autres modules, et doublons repérés (à traiter de l'autre côté si besoin) :

- **nafs al-amr** : la définition et l'étendue sont données en entier dans `tradition.ts` et dans
  `paradoxes/connaissance.ts` (« Réponse 6 »). La paire quatre / cinq n'est que dans `tradition.ts` ; le chapitre des
  paradoxes pourrait y renvoyer.
- **Régression de Bradley** : `candidats.ts` (unité du fait) et `philosophie/metaphysique/substance-accident.ts`
  (« Relation ») ; renvoi posé de mon côté.
- **Contreparties de Lewis** : `candidats.ts` (« Les choses « en tant que » ») → `modale/premier-ordre.ts`, « Les
  contreparties de Lewis » ; renvoi posé.
- **Essentialisme** : `verites-difficiles.ts` → `modale/premier-ordre.ts`, « L'objection de Quine et l'essentialisme » ;
  et théorie de l'essence de Fine → `analytique/metaphysique-analytique` ; renvois posés.
- **Fondement (grounding) en général** : `debats.ts` → `analytique/metaphysique-analytique` ; renvoi posé (à vérifier
  quand le chapitre existera : je le cite comme « La métaphysique analytique », domaine « Philosophie analytique »).
- **Survenance en général** : `principes.ts` (définition courte) → `philosophie/esprit/theories-esprit.ts` ; renvoi posé.
- **Universaux, inhérence, modes** : `candidats.ts` → `philosophie/metaphysique/identite-parties.ts` ; renvoi posé.
- **Relations internes / externes** : `verites-difficiles.ts` → `philosophie/connaissance/epistemologie-philosophie.ts`
  (définition « principe des relations externes ») ; renvoi posé.
- **Critère d'engagement de Quine** : expliqué dans `debats.ts`, `libre/presupposes.ts`,
  `philosophie/metaphysique/introduction-histoire.ts`, `etre-existence.ts`, `second-ordre/debat.ts` ; renvoi posé de
  `debats.ts` vers `libre/presupposes.ts`.

## Erreurs du site corrigées

- `verites-difficiles.ts`, À retenir de « Mathématiques, logique et relations internes » : « Les relations internes
  **survivent** sur leurs termes » (contresens) devient « une relation interne est fixée par la nature de ses termes »
  (ligne refaite).
- `verites-difficiles.ts`, À retenir de « Contrefactuelles et dispositions » : « le vacuisme les vrai toutes » (phrase
  fautive) devient « le vacuisme les tient toutes pour vraies ».
- `verites-difficiles.ts`, « Socrate et son singleton » : « c'est la seconde qui doit être le vérifacteur, non la
  première » (renvoi ambigu, lu à l'envers par un débutant) devient « c'est l'essence, et non la simple nécessité, qui
  doit fournir le vérifacteur ».
- `verites-difficiles.ts`, exercices : vd12b (Benacerraf) portait à tort la notion `internes`, vd12c (lois) la notion
  `dispositions` ; corrigées en `maths` et `lois, generales`. Commentaire de code « Quatre mondes » corrigé en « Trois
  mondes ».
- `candidats.ts` : « non mérologique » (5 occurrences) corrigé en « non méréologique », l'orthographe de tout le site.
  Même faute hors de mes fichiers : `symboles.ts` l. 39 (« somme mérologique »),
  `philosophie/connaissance/acceptabilite-rationnelle.ts` l. 591 et 833 (« sommes mérologiques »).
- `tradition.ts`, versets 63:1 et 34:8 : la référence était collée au texte arabe, avant la traduction ; elle suit
  désormais la traduction, comme dans `argumentation/debattre.ts` (et une parenthèse latine dans une ligne arabe
  s'affiche mal en sens bidirectionnel).

## Écriture arabe

Les deux versets de `tradition.ts` (63:1, 34:8) sont identiques, lettre pour lettre, au texte ʿuthmānī de Tanzil
(`public/coran/v1/juz-28.json`, `juz-22.json`). Chacun est suivi aussitôt de « Traduction : « … » » puis de sa référence.
Aucun n'est écrit ailleurs en arabe dans `src/` (recherche sans voyelles ni signes : seules des formules d'autres versets,
6:21 et 23:25, et le nom de la sourate al-Munāfiqūn dans une liste de sourates). Ils figurent dans les données complètes
du muṣḥaf (`public/coran/v1/`, `public/calame/coran-*.json`), qui sont le texte intégral du Coran et non des citations.
Aucun texte arabe ajouté.

## Faits vérifiés

Lowe 1998, p. 236 (citation de la source) ; Kuşlu 2020, p. 25-27 (source : critère de Tahānawī, paire quatre / cinq,
mental essentiel et supposition) ; Williams et Santayana, « victory of particularity » d'Armstrong, définition
armstrongienne de la relation interne, Mellor *Real Time II* (1998) : recherche web (titres des résultats seulement,
WebFetch interdit) recoupée avec les fiches.

## Chiffres

- Sections nouvelles : 0 (les ajouts sont des blocs dans les sections existantes ; un intertitre dans `tradition.ts`).
- Blocs ajoutés : 21 (tradition 5, candidats 5, verites-difficiles 5, principes 3, debats 2, semantique-exacte 1).
- Notions ajoutées : 2 (`tradition` : `supposition` ; `candidats` : `universaux`) ; une notion renommée
  (`principes` : `survenance`).
- Exercices ajoutés : 27 (rendre-vrai 3, principes 2, candidats 9, verites-difficiles 5, semantique-exacte 2,
  debats 2, tradition 4). Le module passe de 277 à 304 exercices.
- Tests : chaque chapitre, `test-logique-chapitre.mts` : 0 erreur, 0 avertissement (rendre-vrai 38, principes 40,
  candidats 45, verites-difficiles 44, semantique-exacte 38, logique 33, debats 32, tradition 34 exercices).
  `test-logique-contenu.mts` : 303 chapitres, 14 019 exercices, 0 erreur, 0 avertissement.
  `test-logique-symboles.mts` : 237 symboles, 0 erreur, 0 avertissement.
