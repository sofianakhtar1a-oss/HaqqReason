# BAL-1 : balayage final du domaine « Philosophie analytique » (six chapitres)

Périmètre : `definitions-histoire.ts`, `fondateurs.ts`, `tractatus-atomisme.ts`, `cercle-vienne.ts`, `quine.ts`, `langage-ordinaire.ts` (dossier `src/lib/logique-formelle/philosophie/analytique/`). Aucun autre fichier du site n'a été modifié (ni `index.ts` ni `carte.ts`). Les scripts de contrôle sont restés hors du site (`/home/claude/outils-bal1/`).

## Tests

| Chapitre | Exercices | Résultat |
|---|---|---|
| definitions-histoire | 57 | 0 erreur, 0 avertissement |
| fondateurs | 63 (+3) | 0 erreur, 0 avertissement |
| tractatus-atomisme | 50 (+2) | 0 erreur, 0 avertissement |
| cercle-vienne | 56 (+3, v45 remplacé) | 0 erreur, 0 avertissement |
| quine | 47 (+1) | 0 erreur, 0 avertissement |
| langage-ordinaire | 52 (+2) | 0 erreur, 0 avertissement |

Test global (`tests/test-logique-contenu.mts`) : 315 chapitres, 15 247 exercices, 0 erreur, 0 avertissement.

Vérifications web (WebSearch seulement) : Kim et Yuan (2015, *Episteme*) ; Machery et al., « Gettier Across Cultures » (*Noûs*, 2017) ; Russell, *Principles*, § 46 ; Jacob, *De Vienne à Cambridge* (confirmé ensuite par A-sciences-1 et par le domaine `sciences`) ; « tas de grains » de Wittgenstein (sans résultat probant, voir plus bas).

## 1. Corrections demandées

- **Gettier et la variation culturelle** (definitions-histoire) : la carte « La philosophie expérimentale » ne présente plus la variation comme établie. Elle cite Weinberg, Nichols et Stich (2001) et Machery et al. (2004, cas de Kripke), puis ajoute que des études plus larges (Kim et Yuan, 2015 ; « Gettier Across Cultures », 2017) n'ont pas retrouvé la variation pour les cas de Gettier ; renvoi à `methodes` § « Les intuitions et la philosophie expérimentale ». QCM d53 réécrit : l'option « elle a établi que l'intuition change d'une culture à l'autre » est fausse, explication nuancée.
- **Sens péjoratif de « positivisme »** (A-lepistemologie-des-sciences-1 p. 21) : remarque « les noms du mouvement » de cercle-vienne (méthode unique des sciences de la nature appliquée à l'homme ; « querelle du positivisme », 1961, Adorno puis Habermas contre Popper, qui récusait l'étiquette) ; renvoi `sciences/explication-holisme-valeurs` § « Valeurs, neutralité et engagement » ; vrai-faux v55.
- **Phrase de liaison** (A-epistemologie-science-philos-1 p. 20-21, ligne 181) : cercle-vienne, § empirisme logique : le contenu théorique ramené à la syntaxe logique et aux énoncés protocolaires ; abandon de ce projet ; passage du couple formel/empirique au couple langage/empirique ; renvoi `sciences/epistemologie-philosophie` § « Cercle de Vienne, logique et naissance de l'épistémologie ».
- **Théorie de l'image** (A-epistemiologie-espace-2 p. 124) : vérifiée. Sources ajoutées : Hertz (*Principes de la mécanique*, 1894 ; 4.04, « modèles dynamiques ») et Boltzmann, dans l'histoire « un accident d'automobile au tribunal » ; 4.022 dans la carte « Comprendre sans explication ». L'erreur relevée par la fiche (un « thème hégélien ») n'est pas reprise ; le QCM t49 en fait un distracteur.
- **Tas de grains** (même fiche) : l'attribution aux *Remarques philosophiques* (p. 250) n'a pas pu être vérifiée. Le point est traité par ce qui est sûr, les *Recherches* §§ 68-71 (un concept aux contours flous reste un concept ; « tas ») : tractatus (bilan critique, exercice t50) et langage-ordinaire (carte « Les contours flous », renvois `langage/definition-usage` et logique floue § « Le sorite d'Eubulide »).

## 2. Lignes de fiches intégrées

**definitions-histoire**
- A-meta-2 p. 1 : l'article comme unité de travail, chercheurs, congrès, PhilPapers (2009, Bourget et Chalmers).
- A-meta-2 p. 2 : le style analytique exige de proposer une réponse et de la soumettre à l'évaluation (définition du style, point 4) ; Yann Schmitt (2022), quatre critères rejetés et critère de la pratique (rappel, renvoi `analytique-continentale` § France).
- A-metaphysique-voc-2 p. 150 : frontière avec le pragmatisme (carte, renvoi `langage/definition-usage` § « Maxime pragmatique »).
- A-epistemologie-science-philos-1 p. 67 : Pierre Jacob, *L'empirisme logique* (1980), carte « Avec les sciences » (renvoi `sciences/modeles` § « Distinction des ordres… »).
- A-sciences-1 l. 12-13 : la philosophie des sciences en deux mouvements (philosophie analytique des sciences, épistémologie historique : Bachelard, Canguilhem, Koyré) ; « science des énoncés » présentée comme formule partisane ; renvoi `sciences/epistemologie-courants` § « Le mot et la discipline… ».
- A-metaphysique-voc-2 p. 177 : remarque « lire la tradition en français » (Engel, Jacob, Soulez, Recanati).

**fondateurs**
- A-structure-real-2 p. 113 : remarque « la réponse de Russell : tout est terme » (*Principes*, § 46 et § 54) ; QCM f63.
- A-epistemologie-science-philos-1 p. 9, 11-12, 53-57 ; A-epistemiologie-espace-1 p. 87-88 ; -2 p. 89 : remarque « Russell contre Poincaré » (récurrence, géométrie, conventions) ; QCM f61.
- A-meta-2 p. 10, 12-13 ; A-structure-real-2 p. 173-174 : remarque « l'auteur de Waverley existe » (existence propriété des fonctions propositionnelles ; Moore, 1936) ; exercice de formalisation f62.
- A-meta-1 p. 26 : la logique comme langue et non simple calcul (renvoi `methodes` § « Les méthodes formelles »).
- A-metaphysique-voc-2 p. 177 : Frege, *Écrits logiques et philosophiques* (1971).
- A-structure-real-2 p. 115-121 : renvoi précis vers `metaphysique-analytique` § « Les relations… » (trois réductions, couples ordonnés).

**tractatus-atomisme**
- A-epistemiologie-espace-2 p. 121, 124 : lieu logique et lieu géométrique (3.4-3.411), 1.13, 5.632, 5.641, renvoi `nature` § « L'espace vu et habité… » ; sources de l'image (voir 1).
- A-meta-2 p. 12 : l'atomisme logique comme ontologie de la forme logique des faits (§ Russell).

**cercle-vienne**
- A-islam-1 p. 19, 21-24 : « empirisme logique », version libérale ; empirisme du langage ; opérationnalisme de Bridgman (1927) ; objection « comprendre avant de vérifier » et réponse de Schlick (1936), QCM v54 ; découverte et justification, mise à l'écart de l'histoire.
- A-epistemiologie-espace-1 p. 14 : le critère n'est ni le pragmatisme de James ni la logique inductive de Carnap.
- A-epistemiologie-espace-1 p. 24-25 ; A-metaphysique-voc-2 p. 125-126, 141 : conception reçue (Carnap 1956, Hanson 1958, Putnam 1962), renvois Kuhn et réalisme scientifique.
- A-epistemiologie-espace-2 p. 120-121 : conventionnalité de la simultanéité (Reichenbach, Malament 1977), QCM v56 ; p. 226-227 : science justifiée et pratique de recherche.
- A-meta-1 p. 38 : retour des dispositions (renvoi `metaphysique-analytique`).
- A-lepistemologie-des-sciences-1 p. 9-12 : Popper lu par Gellner (renvoi `sciences/scientificite-sciences-sociales`).
- A-sciences-1 l. 66 : Jacob, *De Vienne à Cambridge* (1980), avec *L'empirisme logique* et Granger, *La vérification* (1992), comme lectures françaises.

**quine**
- A-meta-1 p. 40-41 : carte « Les dispositions » (rappel bref, renvois `sciences/epistemologie-courants` et `metaphysique-analytique`), QCM q47.
- A-metaphysique-voc-2 p. 104 : sens large d'« entité » (définition de l'engagement ontologique).
- A-lepistemologie-des-sciences-1 p. 18-20 : Gellner sur le pragmatisme de Quine (renvoi `scientificite`).

**langage-ordinaire**
- A-epistemologie-science-philos-1 p. 15-16, 67 : l'exemple comme exploration des limites (renvois `metaphore-exemple` et `modeles`), QCM l51.
- A-epistemiologie-espace-2 p. 124 : contours flous (§§ 68-71).
- A-esprit-1 p. 12 : Malcolm, *Dreaming* (1959 ; la fiche dit 1960, le site garde 1959, comme `esprit/introduction`), renvoi à la définition « argument de Malcolm sur le rêve ».
- A-lepistemologie-des-sciences-1 p. 17-18 : Ryle, savoir-faire et régression ; Polanyi (renvoi `connaissance/introduction`).
- A-metaphysique-voc-2 p. 143 : tripartition de Morris (1938) ; p. 127-128 : performatif et performance (renvoi au piège du vocabulaire sémantique).
- A-lepistemologie-des-sciences-1 p. 21-23 : Winch (1958), carte « Les sciences sociales », QCM l52.

## 3. Lignes déjà présentes (rien à ajouter)

Hart, points de vue interne et externe (A-sciences-2 p. 30-32) ; Hempel, modèle déductif-nomologique ; Blackburn ; Moore 1925 ; Russell 1927 et l'objection de Newman ; *Principles* § 27 ; le concept cheval ; Ayer ; Popper et l'asymétrie (A-sciences-1 l. 31, 95) ; Mach ; Aufbau (A-sciences-1 l. 126) ; Quine à Vienne, 1968, et Duhem-Quine (l. 127-128) ; Carnap 1942 ; Austin, « je sais », « je promets », performatifs, et Grice (A-esprit-1 p. 3-6) ; règles et ressemblances de famille (A-meta-3 p. 11-13 ; A-epistemiologie-espace-2 p. 121-122) ; Benveniste (A-structure-real-1 p. 43-44) ; Tractatus 4.1121 et découverte/justification (A-esprit-1 p. 14) ; épistémologie naturalisée (A-esprit-1 p. 15-16). Les lignes d'A-esprit-1 et d'A-sciences-1 (arrivées en cours de travail) ont été relues en fin de travail : toutes sont intégrées ou déjà présentes. A-islam-2 et A-morale-1 ne visent aucun de ces six chapitres.

## 4. Lignes non reprises ici, avec la raison

- A-meta-1 p. 5 (principes réalistes) : relève de `metaphysique-analytique` (autre agent), où ils manquent encore ; ce n'est pas une définition de la tradition.
- A-lepistemologie-des-sciences-1 p. 7-8 : la fiche situe le « sophisme socratique » de Geach dans fondateurs ou tractatus ; il est en fait dans `connaissance/introduction` (ligne pour `methodes`).
- Théories de la vérité (A-metaphysique-voc-2 p. 170) : traitées dans `davidson-kripke-putnam` ; multi-ordinalité : `methodes` ; pensée sans langage : `davidson-kripke-putnam` et `esprit`.
- Peirce, symbole et synéchisme ; Russell et les pragmatistes (A-epistemologie-science-philos-1 p. 59) : marginaux, non repris (Peirce est déjà présent dans fondateurs et definitions-histoire).
- A-sciences-1, recommandations (2) et (3) : visent `metaphysique-analytique` et le domaine `sciences`.
- Malherbe (A-epistemologie-science-philos-1 p. 67) : prénom non vérifié, non cité.

## 5. Renvois corrigés

- Titres abrégés remplacés par les titres exacts : la carte du domaine (sept titres), « Analytique et continentale », « Les méthodes », « Quine », « Les fondateurs », « La métaphysique analytique », « Qu'est-ce que la philosophie analytique ? », « Les grandes branches », « Méthodes analytiques et pensée islamique », section « Dummett » (→ « Dummett : une source commune, Frege et Husserl »), « accointance et description » (→ titre complet), « l'entrée « assertion » » (→ section « Assertion, affirmation, jugement » et piège « Performance, performatif »).
- Loi V de Frege : renvoi vers « Est-ce encore de la logique ? » (logique « Second ordre et ordre supérieur », section « Un enjeu historique : le logicisme ») et « Types et ordre supérieur ».
- Renvoi circulaire tractatus ↔ langage-ordinaire supprimé : la critique du *Tractatus* est développée dans tractatus ; la philosophie nouvelle renvoie à langage-ordinaire § « Le second Wittgenstein… » et à `definition-usage` § « Signification et usage (Wittgenstein) ».
- Sections ajoutées aux renvois qui n'en avaient pas (Davos, métaontologie, métaphysique naturalisée, relations, induction, Hempel, Kuhn, réalisme scientifique, critiques de l'OLP).
- Tous les renvois des six chapitres ont été contrôlés par script (chapitre, domaine et titre de section ou de bloc) ; les signalements restants sont de faux positifs (section citée avant son chapitre, vérifiés un à un) ou des titres d'œuvres et des phrases d'exemple.

## 6. Répétitions réduites

- **Carnap et Quine** : développé dans quine ; cercle-vienne (« Déclin et héritage ») réduit à un rappel, et v45 (doublon des QCM de quine et de `methodes` sur 1950) remplacé.
- **Carnap contre Heidegger** : développé dans cercle-vienne ; Davos renvoyé à `analytique-continentale`.
- **Gettier** : definitions-histoire garde un rappel nuancé et renvoie à `methodes`.
- **Second Wittgenstein et Kripke** : l'argument est développé dans langage-ordinaire, Kripke rappelé (renvoi `davidson-kripke-putnam`).
- **Strawson** : métaphysique descriptive dans langage-ordinaire ; analyse connective et référence renvoyées.
- **Critère de Dummett** : développé dans `analytique-continentale` ; definitions-histoire garde la définition et un rappel ; d28 (doublon de ac27) réécrit.
- **Gellner (1959)** : développé dans langage-ordinaire ; l'encadré de definitions-histoire retiré, rappel d'une phrase.
- **Paradoxe de l'analyse** : trois QCM (d19, f41, m14) ; f41 gardé (angle de Moore), d19 réécrit sur l'analyse et la synthèse chez Descartes et Newton.
- **Dispositions** : quine réduit à une carte de rappel.
- Phrase sur 3.23 en double dans langage-ordinaire supprimée (gardée dans tractatus).

## 7. Exercices ajoutés ou réécrits

Ajoutés : f61, f62, f63, t49, t50, v54, v55, v56, q47, l51, l52. Réécrits : d19, d28, d53, v45.
