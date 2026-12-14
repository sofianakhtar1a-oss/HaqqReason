# RED-W5 — chapitres `analytique/methodes` et `analytique/branches`

Deux fichiers neufs, rien d'autre de modifié (ni `analytique/index.ts`, ni `carte.ts`, ni aucun autre fichier du site) :

- `src/lib/logique-formelle/philosophie/analytique/methodes.ts` (export `methodes`)
- `src/lib/logique-formelle/philosophie/analytique/branches.ts` (export `branches`)

Vérification : `npx tsx tests/test-logique-chapitre.mts analytique …` → **0 erreur, 0 avertissement** pour chacun (58 et 54 exercices). Contrôle de types supplémentaire (`tsc --noEmit` sur les deux fichiers, sans émission) : aucune erreur. Verdicts des exercices `validite` recalculés et comparés aux explications écrites : tous conformes (un exercice corrigé en cours de route : la constante « z », qui est une variable dans le langage `po`, remplacée par `b`). Aucune écriture arabe ajoutée.

---

## 1. `methodes` — « Les méthodes : analyse, explication, intuitions, expériences de pensée »

### Sections (8)
1. `analyse` — L'analyse conceptuelle (analysandum, analysans ; burrito et sandwich ; analyser « voler » pas à pas ; objections : Quine, Wittgenstein, Rosch, Fodor, Williamson ; défenses : analyse connective de Strawson, plan de Canberra de Jackson et Lewis).
2. `paradoxe` — Le paradoxe de l'analyse (Langford 1942, réponse de Moore, Black 1944, Church 1946, Frege 1914 ; argument en `prop` ; quatre solutions : sens et référence, l'analyse parle des mots, implicite et explicite, contenus structurés de King ; « oncle » pas à pas ; piège : la question ouverte de Moore affaiblie).
3. `conditions` — Conditions nécessaires et suffisantes, contre-exemples (forme `po` des conditions ; force modale en bloc `modale-po` ; théorème « un seul cas suffit » avec preuve de Fitch vérifiée ; Gettier pas à pas avec `evaluateur-po` ; Shope, recette de Zagzebski ; le mensonge, un contre-exemple dans chaque direction ; trois fausses réfutations ; de Socrate à aujourd'hui).
4. `explication` — L'explication de Carnap et ses héritiers (rappel des quatre critères avec renvoi ; Pluton ; histoire 1945-1950 ; « poisson » → Piscis ; paire ordonnée de Quine, Wiener, Kuratowski, formule `po` ; Quine 1951 contre 1960 ; calculable, « suit de », « vrai » ; objection de Strawson 1963 et réponse de Carnap ; ingénierie conceptuelle, Haslanger, Cappelen).
5. `equilibre` — L'équilibre réfléchi et la pesée des théories (rappel avec renvoi ; Goodman 1954, Rawls 1951 et 1971 ; jugements bien pesés, étroit et large, Daniels 1979 ; Céphale et les armes de l'ami, mis en forme `po` ; objections Hare, Singer, Brandt, Kelly et McGrath, réponse de Scanlon ; vertus théoriques ; parcimonie qualitative et quantitative, ontologie et idéologie, Schaffer ; Punch, Thorburn ; Russell et Swinburne sur le rasoir).
6. `experiences` — Les expériences de pensée (rappel avec renvoi ; Lucrèce, Avicenne, Ørsted, Mach ; Galilée pas à pas et en `prop` ; dix grandes expériences de la philosophie analytique, chacune avec renvoi ; Brown, Norton, Gendler, Williamson, Sorensen ; lecture modale `◇∃x…` contre `□∀x…` ; critiques : Dennett, Williams, Wilkes, concevable et possible).
7. `intuitions` — Les intuitions et la philosophie expérimentale (définition, méthode des cas, Bealer ; Kripke « très forte preuve », Lewis ; Williamson, Cappelen ; écho dans le kalām ; Næss 1938, Weinberg-Nichols-Stich, Knobe, Machery et al. ; résultats et non-réplications ; programmes négatif et positif ; Knobe pas à pas ; défense par l'expertise, Schwitzgebel et Cushman, campagne de réplication de Cova et al.).
8. `formelles` — Les méthodes formelles (portée de « tout le monde aime quelqu'un » avec `evaluateur-po` ; ce que la formalisation apporte ; reconstruire un argument pas à pas ; omniscience logique ; sémantique pure et appliquée de Plantinga, reprise par Haack ; calcul ou langue, van Heijenoort ; choix de la logique, anti-exceptionnalisme ; encart « tiers inclus » ; formaliser ne prouve pas ; ce que la forme ne saisit pas).

### Notions (16)
analyse-conceptuelle, analyse-defis, paradoxe-analyse, cns, contre-exemple, cycle-analyse, explication, explication-debat, equilibre, pesee, experience-pensee, te-theories, intuitions, xphi, formalisation, modeles-limites. Chacune a de 3 à 12 exercices.

### Exercices : 58
- Par niveau : 1 → 8 ; 2 → 15 ; 3 → 18 ; 4 → 11 ; 5 → 6.
- Par type : 30 `qcm`, 9 `vraifaux`, 9 `validite` (7 en `po`, 2 en `prop`), 6 `formaliser`, 3 `contremodele`, 1 `modele`.
- La forme logique des contre-exemples est travaillée en `po` : `formaliser` (m09, m10, m24, m39, m57, m58), `validite` (m03, m11, m18, m22, m36, m37, m48), `contremodele` (m13, m23, m40), `modele` (m12).

### Renvois posés (44 chapitres)
- Logiques : Argumentation formelle (« Construire un argument », « Réfuter et répondre aux objections ») ; Logique épistémique (« Savoir et croire », « Les principes du savoir », « Paradoxes du savoir ») ; Logique floue (« Le vague et les degrés ») ; Métathéorie (« Décidabilité et calculabilité », « Comparer les systèmes de preuve ») ; Logique modale (« La sémantique de Kripke », « La logique modale du premier ordre ») ; Paradoxes et vérité (« Paradoxes de la connaissance », « Tarski et la hiérarchie des langages ») ; Logique des prédicats (« Traduire en langage du premier ordre », « Raisonnements mathématiques », « Structures et vérité ») ; Logiques paraconsistantes, Logique libre (par le titre du module).
- Domaine analytique : branches, definitions-histoire, fondateurs, langage-ordinaire, metaphysique-analytique, quine, tractatus-atomisme.
- Autres domaines : connaissance/justification-fondation (régression, cohérentisme) ; langage/definition-usage (explication, équilibre des définitions, piège du paradoxe, Austin, Lalande), langage/sens-reference-verite, langage/validite-predication (encart « Les empiristes analytiques… ») ; connaissance/savoir-vrai-croyance, sources-du-savoir, scepticisme, razi-certitude-scepticisme ; esprit/ame-dualisme (encart Occam), ame-volonte-islam (homme volant), cognitivisme-calcul, conscience-phenomenologie ; identite/personne-criteres (expériences de pensée et cas réels), parfit-survie ; metaphysique/introduction-histoire (méthode et vocabulaire, rasoir), identite-parties (abstraire et séparer) ; morale/questions-morale (équilibre réfléchi), metaethique-valeurs, deontologie-consequentialisme, justice-droits-appliquee ; sciences/induction-probabilite (abduction, bayésianisme), experience-reductionnisme (tiers inclus).

---

## 2. `branches` — « Les grandes branches : esprit, connaissance, éthique, religion »

Carte historique pour l'esprit, la connaissance et l'éthique (chaque thèse rappelée en une ou deux phrases avec renvoi) ; philosophie analytique de la religion et théologie analytique écrites en entier. Rawls n'est pas absent du site (morale/justice-droits-appliquee, section « Rawls : voile d'ignorance et principes de justice ») : il est donc rappelé avec renvoi.

### Sections (8)
1. `ramification` — Une tradition qui se ramifie (quatre tournants ; revues et institutions ; enquêtes PhilPapers 2009 et 2020, chiffres non donnés).
2. `esprit-fondation` — L'esprit (1930-1970) : du béhaviorisme logique au fonctionnalisme (cartes Carnap-Hempel, Ryle, Wittgenstein, Place-Feigl-Smart, Armstrong-Lewis, Putnam-Fodor, Davidson, Kripke ; objections en chaîne ; réalisabilité multiple et fonctionnalisme mis en forme `po`, bloc `argument` ; piège types et occurrences).
3. `esprit-conscience` — L'esprit (depuis 1970) : contenu, conscience, naturalisation (contenu : Fodor, Churchland, Dennett, Putnam, Burge, Dretske, Millikan, Searle ; conscience : Nagel, Jackson, Levine, Chalmers, Block, ordre supérieur, Dennett, illusionnisme, panpsychisme ; Kim ; zombies et survenance en `po`, bloc `argument` ; retour du dualisme et néo-hylémorphisme).
4. `connaissance` — La connaissance : avant et après Gettier (Moore, Russell, Ayer, Chisholm, Sellars, Wittgenstein ; Gettier ; huit réponses datées ; justification et scepticisme ; Quine ; tournant social : Coady, Goldman, Fricker ; **désaccord entre pairs écrit en entier** (absent du site) : définition, addition au restaurant, conciliation et fermeté, cas religieux ; empiètement pragmatique, encart).
5. `ethique` — L'éthique : de Moore à Rawls, et après (siècle métaéthique ; retour du normatif : Anscombe, Foot, Rawls, Nozick, Williams, Parfit, éthique appliquée ; métaéthique renouvelée ; la question ouverte suivie de 1903 à aujourd'hui ; piège métaéthique et normatif, éthique et morale).
6. `religion-critique` — La religion (1) : de l'accusation de non-sens au renouveau (écrit en entier : définition ; Ayer, Flew, Hare, Mitchell, Hick ; fidéisme wittgensteinien, Phillips, Nielsen ; Malcolm, Plantinga, Swinburne, Mackie, Kenny ; Society of Christian Philosophers, *Faith and Philosophy*, « Advice », *Time* 1980, Quentin Smith 2001).
7. `religion-chantiers` — La religion (2) : les grands chantiers (épistémologie réformée rappelée avec renvois ; **principe de crédulité** et **pratiques doxastiques d'Alston** écrits en entier ; argument évolutionnaire contre le naturalisme ; attributs : prescience et liberté (Pike, éternité, Ockham, molinisme, théisme ouvert, Michon), omnipotence, simplicité ; arguments, chacun avec renvoi ; **silence de Dieu de Schellenberg** en entier, mis en forme `po` ; **pluralisme de Hick**, exclusivisme, inclusivisme, Pouivet).
8. `theologie-analytique` — La théologie analytique (écrite en entier : définition et différence avec la philosophie de la religion ; Crisp et Rea 2009, précurseurs Swinburne et Morris, *Journal of Analytic Theology* 2013, Logos Institute ; les cinq prescriptions de Rea ; la Trinité traitée « à la manière analytique » en quatre étapes, sans refaire le débat (renvoi) ; cartes Rea, Crisp, Alston, Stump ; quatre critiques ; extensions au judaïsme (Lebens) et à l'islam (Booth, Cambridge Muslim College), renvoi au chapitre `pensee-islamique` ; scène française : Pouivet, Michon).

### Notions (15)
ramification, esprit-etapes, realisabilite, contenu-conscience, avant-gettier, apres-gettier, social-desaccord, metaethique, normatif, religion-critique, renouveau, experience-religieuse, attributs-arguments, silence-pluralisme, theologie-analytique. Chacune a de 3 à 8 exercices.

### Exercices : 54
- Par niveau : 1 → 8 ; 2 → 14 ; 3 → 17 ; 4 → 9 ; 5 → 6.
- Par type : 33 `qcm`, 9 `vraifaux`, 5 `formaliser` (identité des types, réalisabilité multiple, fonctionnalisme, survenance, prémisse de Schellenberg), 5 `validite`, 2 `contremodele`.

### Renvois posés (40 chapitres)
- Logiques : Logique épistémique (« Savoir et croire ») ; Logique libre (« L'existence est-elle un prédicat ? ») ; Logique modale (« Les arguments modaux ») ; Vérifacteurs (« Les vérités difficiles », pour le molinisme).
- Domaine analytique : analytique-continentale (ontothéologie), cercle-vienne (Ayer), davidson-kripke-putnam, fondateurs (Moore), langage-ordinaire, metaphysique-analytique, methodes, pensee-islamique (Craig, kalām, théologie analytique musulmane), quine (naturalisme).
- Esprit : introduction (Ryle, Wittgenstein), theories-esprit (sept renvois de section), conscience-phenomenologie, intentionnalite-croyance, cognitivisme-calcul, ame-dualisme.
- Connaissance : savoir-vrai-croyance, justification-fondation, scepticisme, sources-du-savoir, grands-courants, introduction (*sensus divinitatis*), razi-certitude-scepticisme, prophetie-temoignage.
- Morale : metaethique-valeurs, deontologie-consequentialisme, sagesse-vertus, justice-droits-appliquee, questions-morale.
- Religion hors domaine : metaphysique/necessaire-dieu, identite/theologie-unicite, nature/finalite-ordre-theodicee, nature/creation-du-monde, nature/iji-kasb-motif-responsabilite, sciences/induction-probabilite, sciences/science-philosophie-querelle, langage/sens-reference-verite.

---

## 3. Lignes des fiches intégrées

**A-metaphysique-voc-1**
- `methodes` : abstraction p. 17 (piège « une analyse n'est ni un relevé d'usages, ni une séparation », renvoi « Abstraire et séparer ») ; tiers inclus p. 8 (encart « le tiers inclus », renvoi experience-reductionnisme) ; lexique analytique p. 12 (même piège, renvoi au lexique de Lalande dans definition-usage) ; abduction p. 16 (carte « Pouvoir d'explication », renvoi induction-probabilite) ; fondation p. 42 (renvoi vers justification-fondation dans l'histoire de l'équilibre réfléchi, méthode cohérentiste) ; a priori et analytique p. 36, apodictique p. 42-43 (carte Quine, renvoi sources-du-savoir et quine) ; dénotation et connotation p. 68-69 (renvoi sens-reference-verite par le paradoxe de l'analyse).
- `branches` : conscience de soi p. 54-55 (carte « Les théories d'ordre supérieur », avec la correction de la fiche : la conscience de soi n'est pas contradictoire) ; Dieu p. 63-65 (carte « Le concept de Dieu », renvoi necessaire-dieu) ; scepticisme p. 67 (renvois scepticisme) ; physicalisme p. 69-70 et épiphénomène p. 80 (encart « dualisme, physicalisme, épiphénoménisme ») ; éthique et morale p. 87-88 (piège de la section éthique) ; connaissance a priori p. 94 (renvoi sources-du-savoir) ; hylémorphisme p. 99 (encart néo-hylémorphisme) ; axiologie p. 42 (renvoi metaethique-valeurs, section « Valeurs »).

**A-structure-de-la-realite-real-1**
- p. 27-28, remarque de Kripke sur l'intuition (« très forte preuve ») → `methodes`, histoire de la section intuitions.
- p. 34-36, niveaux « formels » de Haack et sémantique « dépravée » → `methodes`, définition « sémantique pure, sémantique appliquée » (Plantinga, Haack).
- p. 52-54, rasoir d'Ockham (Thorburn, lecture de Russell : il retire les raisons sans prouver l'inexistence, charge de la preuve ; Swinburne et la simplicité) → `methodes`, section équilibre et pesée. La lecture de Vernant (« désengagement ontologique ») n'est pas reprise faute de vérification.
- p. 54-55, pouvoir explicatif qui justifie la multiplication des entités → `methodes`, cartes des vertus théoriques et piège « la parcimonie départage ».
- p. 12, conceptualisme : non développé (sujet de `metaphysique-analytique`) ; l'encart « calcul ou langue ? » (van Heijenoort) y renvoie.

**A-philosophie-du-language-comp-1** : renvoi `methodes` → definition-usage pour l'analyse et la définition (posé à plusieurs endroits).

**L-dialectique-hall-open-scienc-1** (l. 51) : renvoi `methodes` → validite-predication, encart « Les empiristes analytiques, ou la validité réduite à deux prétentions » (remarque « ce que la forme ne saisit pas »).

**L-dialectique-hall-open-scienc-2** (l. 138) : renvoi `branches` (connaissance) → sources-du-savoir, « Du rapport à deux termes au rapport à trois termes ».

---

## 4. Faits vérifiés par recherche, et ce qui reste incertain

Le quota de recherches web (partagé entre agents) a été épuisé en cours de travail ; les recherches ne renvoyaient que des titres et des liens, sans extraits. Elles ont confirmé (par titres de pages et de notices) :
Rea et Crisp (dir.), *Analytic Theology* (2009) et les prescriptions de Rea ; *Journal of Analytic Theology*, vol. 1, mai 2013 ; Logos Institute de St Andrews (ouverture annoncée fin 2015) ; Society of Christian Philosophers (1978) et *Faith and Philosophy* 1 (3), 1984, pour « Advice to Christian Philosophers » ; article de *Time* « Modernizing the Case for God » (1980) ; Quentin Smith, « The Metaphilosophy of Naturalism » (2001) ; Goodman, *Fact, Fiction, and Forecast* (Athlone, 1954 ; Harvard, 1955) ; Langford, « The Notion of Analysis in Moore's Philosophy » ; Black, « The Paradox of Analysis » (*Mind*, 1944) et compte rendu de Church ; Daniels (1979) ; Ørsted et Mach pour *Gedankenexperiment* ; « intuition pump » de Dennett ; Næss (1938) ; Weinberg-Nichols-Stich (2001) ; Machery et al. (2004) ; Kim et Yuan (2015) et « Gettier Across Cultures » ; Knobe (2003) ; Swain, Alexander et Weinberg (2008), dont les résultats ont eux-mêmes connu des échecs de réplication ; Schwitzgebel et Cushman ; Cova et al., réplication de la philosophie expérimentale ; Cappelen (2012) ; la phrase de Kripke p. 42 ; Swinburne et le principe de crédulité ; Alston, *Perceiving God* (1991) ; Schellenberg (1993) ; Pike (1965) ; Stump et Kretzmann, « Eternity » ; Nielsen, « Wittgensteinian Fideism » (1967) ; Phillips, *The Concept of Prayer* (1965) ; l'argument évolutionnaire de Plantinga ; le programme « Muslim Analytic Theology » du Cambridge Muslim College ; Booth, *Analytic Islamic Philosophy* ; Lebens, *The Principles of Judaism* (2020) ; Michon, *Prescience et liberté* ; Pouivet, *Épistémologie des croyances religieuses* ; Strawson (1963) sur l'explication et sa discussion récente (Pinder) ; Quine sur l'explication ; Zagzebski (1994) ; Fodor et al., « Against Definitions » ; Punch (1639) et Thorburn (1918) ; débat sur le « laser » de Schaffer ; Williamson et Hjortland (anti-exceptionnalisme) ; van Heijenoort (1967) ; Fitelson et Sober (1998).

Formulations adoucies, faute de vérification complète :
- Fondateurs de la Society of Christian Philosophers : « parmi lesquels William Alston et Alvin Plantinga » (liste complète non vérifiée).
- Logos Institute : « au milieu des années 2010 » ; programme du Cambridge Muslim College : « récent », sans date.
- Booth, *Analytic Islamic Philosophy* : daté 2017 d'après la notice de la British Library (l'édition en ligne a pu paraître fin 2016).
- Mensonges éhontés : « des philosophes comme Thomas Carson et Roy Sorensen », sans dates.
- Kenny (1979) : « le Dieu de la théologie philosophique, tel qu'on le définit d'ordinaire, est incohérent » (formulation générale).
- Plantinga, sémantique « dépravée » : rattachée à *The Nature of Necessity* (1974), d'après la fiche et le souvenir des sources, sans contrôle de la page.
- Campagne de réplication de Cova et al. : « environ sept études sur dix ».
- Affaire du burrito (Massachusetts, 2006) et addition au restaurant de Christensen (43 et 45) : de mémoire, cohérents avec les sources connues, non revérifiés.
- Pas de dates de naissance pour Michael Rea ni Oliver Crisp.

## 5. Points pour l'intégrateur

- Le chapitre `definitions-histoire` (carte « La philosophie expérimentale » et QCM d53) présente comme acquis que les intuitions de Gettier varient selon les cultures (Weinberg-Nichols-Stich, 2001) ; `methodes` signale que des études plus larges (Kim et Yuan, 2015 ; Machery et al., 2017) n'ont pas retrouvé cette différence. Une nuance dans `definitions-histoire` éviterait une contradiction apparente.
- `fondateurs`, `definitions-histoire`, `metaphysique-analytique`, `davidson-kripke-putnam`, `quine` et `cercle-vienne` renvoient déjà à `methodes` pour le paradoxe de l'analyse, la méthode des contre-exemples, la parcimonie, les intuitions et l'explication : ces sujets y sont développés. Après la livraison de ces chapitres, `methodes` a été resserré pour ne pas les répéter (Moore et Russell, Beaney, la méthode de Lewis, la maxime de Russell, Ayer et la théologie), et l'exemple « frère » de `fondateurs` n'est pas repris (remplacé par « voler »).
- `pensee-islamique` présente Ramon Harvey (2021) ; `branches` y renvoie pour tout le volet islamique de la théologie analytique.
- Les sous-scripts de vérification ont été écrits hors du dépôt (`/home/claude/outils-w5/`).
