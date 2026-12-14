# INT-R1 : module `mereologie` (partie, axiomes, fusion, atomes, questions)

Fichiers modifiés : `src/lib/logique-formelle/contenu/mereologie/{partie,axiomes,fusion,atomes,questions}.ts`. Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`).

Vérification préalable (`grep` dans tout `src/lib/logique-formelle/`) : la plupart des manques « Zamboni » de la matrice sont **déjà développés hors du module**, surtout dans `philosophie/metaphysique/identite-parties.ts` (sections « Parties et touts », « Parties formelles et matérielles », « Inhérence », « Ontologie du kalām et des falāsifa »), dans `contenu/mantiq/definition.ts` (post-rāziens) et `contenu/mantiq/universaux.ts` (différence et propre relatifs). Pour ces points, j'ai mis dans `questions.ts` un **rappel court suivi d'un renvoi**, et développé seulement ce qui manquait partout (distinctivité contextuelle, lien entre l'objection à [3] et l'argument de circularité, définitions de base pour lire la section).

Recherche web : faite par `WebSearch` (titres et liens seulement, sans texte de page), jusqu'à épuisement du quota du tour. Les références ont été corroborées par leurs titres (Zamboni 2025, Zamboni 2023 « Weak Discourses… », Ibrahim 2020, Shihadeh 2012 et 2020, Benevich 2023, *Tuḥfa* d'Ibn al-Malāḥimī, al-Kātibī commentateur, Wiggins 1968, Grupp 2006, Sider « Against Parthood », Schaffer 2009, Dorr 2002, Dorr et Rosen 2002, Lewis 1971, SEP « The Problem of the Many », van Inwagen et les deux questions). Ce qui reste interprétatif est attribué (« d'après Zamboni », « selon la lecture de… ») ou adouci.

## Manques

### Matrice, section « mereologie » (25 lignes)

- [L-mereo-1 p. 8-9] chevauchement par une frontière (cellules filles) : déjà présent (partie.ts, ex. « des exemples vivants ») ; **corrigé** (voir Erreurs) et présenté comme cas discuté.
- [L-mereo-1 p. 10] Haute-Corse / « Basse-Corse » : ajouté sous forme corrigée (fusion.ts, § « Produit, différence… », carte « Produit ») : Haute-Corse et Corse-du-Sud n'ont un produit que si la frontière compte comme partie des deux ; l'erreur de la source n'est pas reprise.
- [L-mereo-1 p. 11] raquette, plus petite borne supérieure : ajouté (fusion.ts, déf. « plus petite borne supérieure » + exercice fu18).
- [L-mereo-1 p. 32] Wiggins 1968 : ajouté (questions.ts, carte « Pluralisme »), avec renvoi à Tib et Tibbles (`philosophie/identite/changement-persistance.ts`).
- [L-mereo-1 p. 33-34] perdurantisme, Goodman 1951, Rea 1997, « l'argile plus étendue dans le temps » : ajouté (questions.ts, carte « Quatre-dimensionnalisme »), avec la limite du cas de Gibbard (même histoire) ; exercices q07 (repris) et q34.
- [L-mereo-1 p. 39] nihilisme (Dorr 2002, Dorr-Rosen, Grupp 2006, Sider 2013) : ajouté (fusion.ts, carte « Nihilisme »). Sider 2011 non cité (son rôle exact pour le nihilisme n'a pas pu être vérifié).
- [L-mereo-1 p. 40] universalisme (Schaffer 2009, nombre immense de touts, question qui dépasse la méréologie) : ajouté (fusion.ts, carte « Universalisme »).
- [L-mereo-1 p. 9-10] objection à [3] (ce qui inhère pourrait causer son sujet) : ajouté (partie.ts, rem « deux difficultés que Rāzī voit lui-même » ; questions.ts, rem « deux suites de la question 4 », lien avec l'argument de circularité).
- [L-mereo-1 p. 10] prédication des parties au tout : ajouté (questions.ts, rem « un problème laissé ouvert : la prédication des parties ») + renvoi (identite-parties, « Parties et touts »).
- [L-mereo-1 p. 10] trois structures prédicatives, unité d'existence rejetée : rejet de l'unité d'existence ajouté (même rem) ; les trois structures : renvoi (identite-parties, cartes [1] [2] [3]).
- [L-mereo-1 p. 14] théorie avicennienne de la définition réelle : ajouté (questions.ts, p « L'héritage d'Avicenne », début de « 1. L'inhérentisme ») + renvoi (identite-parties, « Parties formelles et matérielles »).
- [L-mereo-1 p. 15] genre-différence ↔ matière-forme (âme rationnelle, corps animal) : ajouté (même p) + renvoi.
- [L-mereo-1 p. 15] nombres (dix, dixité, multiplicité discrète) : ajouté (même p) ; « dixité », non « dixesse ».
- [L-mereo-1 p. 15] échec pour accidents et âmes, *tarkīb dhihnī*, refus de Rāzī : ajouté (même p) + renvoi.
- [L-mereo-1 p. 16] « partie formelle » au sens large : ajouté (questions.ts, déf. « partie formelle, partie matérielle, partie distinctive »).
- [L-mereo-1 p. 18-19] humain blanc / mur blanc : ajouté (questions.ts, carte « Question 3 », point (b)).
- [L-mereo-1 p. 19-20] distinctivité contextuelle (animal / blancheur), invariance chez Avicenne : ajouté (carte « Question 3 », point (c)).
- [L-mereo-1 p. 21] objection à l'argument de circularité, réponses du *Mulakhkhaṣ* et des *Maṭālib* : ajouté en rappel (rem « deux suites de la question 4 ») + renvoi (identite-parties, « La forme est-elle cause de la matière ? »).
- [L-mereo-1 p. 21] les formes réduites à des accidents, genre/différence = espèce/propres : ajouté en rappel (même rem) + renvoi.
- [L-mereo-1 p. 22] différence et propre relatifs (corps chaud / corps léger), relatif ≠ arbitraire : ajouté en rappel (même rem) + renvois (`mantiq/universaux.ts`, identite-parties).
- [L-mereo-1 p. 25] kalām : ashʿarites, Ibn al-Malāḥimī (unité extrinsèque), Bahshamites (lecture conditionnelle de Benevich), catégorie étroite d'accidents : ajouté (questions.ts, p après le premier paragraphe de « 2. Le réductionnisme ») + renvoi (identite-parties, « Ontologie du kalām »).
- [L-mereo-1 p. 28] exemple à deux parties (priorité distributive) : déjà présent (questions.ts, « Deux conséquences » : « P₁ est antérieure au tout et P₂… »).
- [L-mereo-1 p. 28] rejet commun à la falsafa et au kalām (Ibn Fūrak, al-Baṣrī, Ibn al-Malāḥimī, Avicenne) : ajouté (questions.ts, carte « Une règle commune aux deux traditions ») + renvoi (identite-parties, « Inhérence »).
- [L-mereo-1 p. 29] relations symétriques et *taʾlīf* (Bahshamites, Ibn Mattawayh, Abū l-Hudhayl) : ajouté (carte « Des exceptions »).
- [L-mereo-1 p. 30-31] analogie corps/lieu, inhérence comme occupation dérivée, définition de Rāzī, « marqueurs de multiplication », al-Kātibī : ajouté (carte « L'analogie du corps et du lieu, et la définition de l'inhérence ») + renvoi.

Points de la fiche hors matrice, cités par la consigne ou utiles :
- [L-mereo-1 p. 24] post-rāziens (Ṭūsī ; al-Khūnajī, al-Abharī, al-Kātibī, al-Ījī, al-Jurjānī, al-Taḥtānī) : ajouté (questions.ts, histoire « après Rāzī : la définition informe-t-elle ? ») + renvoi (`mantiq/definition.ts`).
- [L-mereo-1 p. 17] objection contre l'humain avicennien (l'âme gouverne le corps sans y inhérer) : ajouté (carte « Question 1 ») + renvoi (`philosophie/esprit/ame-volonte-islam.ts`).
- [L-mereo-1 p. 20-21] thèse adverse d'Avicenne (la forme cause de sa matière) : ajouté (carte « Question 4 »).
- [L-mereo-1 p. 16] volonté et blancheur d'un même homme (quiddité « incomplète ») : ajouté (premier paragraphe de « 1. L'inhérentisme »).
- [L-mereo-1 p. 35] Shihadeh 2020 : ajouté (partie.ts, « Pour aller plus loin », avec Zamboni 2025 et Ibrahim 2020).
- [L-mereo-1 p. 6] réserve d'Avicenne sur la priorité existentielle : écarté (sans intérêt propre, d'après la fiche).

### Plancher « mereologie »

- composition spéciale (« absent ? (0) ») : déjà présent sous le nom « question spéciale de la composition » (fusion.ts) ; **enrichi** pour débutants (intuition des briques de Lego, lecture de « xx », cartes « Deux questions de van Inwagen », piège, exemple travaillé « trois cas, quatre réponses »).
- question générale de la composition : ajouté (fusion.ts, cartes « Deux questions de van Inwagen », piège « ne pas confondre les deux questions », notion `gcq`, exercices g01-g04).
- problème des multiples (« insuffisant ? (1) ») : ajouté (fusion.ts, nouvelle section « Trop de candidats : le problème des multiples » : le nuage, GEM et l'extensionnalité qui multiplient les candidats, réponses d'Unger, de Geach et de Lewis, piège, À retenir, exercices m01-m05) + renvoi à `philosophie/identite/relative-floue-criteres.ts` pour le traitement du point de vue de l'identité.
- autres notions du plancher : présentes (vérifiées).

## Débutants

- **partie.ts** (lisible sans logique) : paragraphe d'ouverture réécrit ; **nouvelle section « Lire les formules sans rien savoir de la logique »** (variables et noms ; lecture à voix haute de P, ¬, ∧, ∨, →, ↔, ∀, ∃, =, ≠ ; exemple travaillé de lecture ; piège « il existe = au moins un » ; déf. de la structure comme petit monde ; usage ; À retenir ; exercices l01-l06). Dans « Premières propriétés » : cartes réflexive, irréflexive, symétrique, asymétrique, antisymétrique, transitive (exemples de la vie courante), déf. de l'ordre partiel (partiel/total), piège « antisymétrique ≠ pas symétrique », exercices r01-r06. Exemple travaillé « vérifier un chevauchement pas à pas ». Déf. de « notion primitive ». Glose de « algèbre de Boole ». Niveaux 4 et 5 ajoutés (p35, p34, pr15).
- **axiomes.ts** : « théorie », « axiome », « théorème » expliqués ; lecture à voix haute des trois axiomes de M ; exemples courants pour WSP (moteur et voiture), SSP (bras et main), PPP (table et mobilier) ; exercices a36, a37.
- **fusion.ts** : exemple « une paire de chaussures » (fusion ≠ ensemble) ; exemple de la raquette (plus petite borne supérieure) ; section sur la composition reprise pour débutants (voir Plancher) ; exercices fu17, fu18.
- **atomes.ts** : lecture de la définition d'atome ; atome « pour la théorie » (briques de Lego) ; image du gunk (le segment et ses moitiés) ; glose des ouverts réguliers (la « fente » au point 1) ; exercices at21, at22.
- **questions.ts** : définitions de partie formelle, matérielle, distinctive avant leur emploi ; cas ordinaire de la statue distingué du cas de Gibbard ; le reste comme indiqué dans Manques.

## Répétitions

Réduites dans le module :
- partie.ts : l'argument du singleton était donné quatre fois ; la remarque qui suivait « les monstres ontologiques » réduite à sa part propre ; carte « Où l'erreur se cache » réduite à un rappel et un renvoi ; carte « ∈ » : exemple de Platon remplacé par un renvoi à l'encadré « partie et appartenance ».
- questions.ts : carte « Question 1 » : phrase sur la fièvre (redite de la question 2) remplacée par un renvoi ; paragraphe « Deux sorties échouent… » réduit (redisait les deux cartes précédentes).

Doublons avec d'autres modules (signalés, non modifiés) :
- questions.ts (Rāzī : héritage avicennien, prédication, circularité, forme et accident, inhérence, règle et exceptions, kalām) ↔ `philosophie/metaphysique/identite-parties.ts`, qui développe ces points en détail et renvoie lui-même à questions.ts pour la typologie, la distinctivité contextuelle et l'antinomie. J'ai laissé des rappels courts ; à arbitrer.
- questions.ts (différence et propre relatifs) ↔ `mantiq/universaux.ts` ; (post-rāziens) ↔ `mantiq/definition.ts` ; (humain avicennien) ↔ `philosophie/esprit/ame-volonte-islam.ts`.
- questions.ts (Gibbard, Lumpl et Goliath) ↔ `philosophie/identite/necessite-reference.ts` et `contenu/modale/premier-ordre.ts`.
- questions.ts (navire de Thésée, endurantisme et perdurantisme, intrinsèques temporaires, Wiggins) ↔ `philosophie/identite/changement-persistance.ts` (renvoi ajouté).
- fusion.ts (problème des multiples) ↔ `philosophie/identite/relative-floue-criteres.ts` (renvoi ajouté ; mon texte ne garde que l'angle méréologique).
- partie.ts (vocabulaire des relations, lecture des formules) ↔ `predicats` (« Les propriétés des relations », « Le langage du premier ordre », « Les quantificateurs ») : rappel volontaire pour le débutant, avec renvoi.

## Erreurs du site corrigées

- partie.ts : les deux cellules filles se chevaucheraient « par la membrane qu'elles partagent » ; chaque cellule a sa propre membrane. Reformulé comme cas discuté sur le statut des frontières.
- partie.ts : l'innocence de la somme renvoyait à « Sommes et fusions » ; elle est expliquée dans « Composition, coïncidence, et Rāzī » (renvoi corrigé).
- questions.ts : « l'argument de Gibbard contre l'identité » (texte, piège, exercice q04) ; Gibbard défend au contraire une identité contingente (comme le disent `necessite-reference.ts` et `modale/premier-ordre.ts`). Corrigé.
- questions.ts : « Goliath est une partie temporelle de Lumpl » (carte « Quatre-dimensionnalisme », section sur le temps, exercice q07) ; faux dans le cas de Gibbard, où les deux ont la même histoire. Le cas ordinaire et le cas de Gibbard sont maintenant distingués ; exercice q34 ajouté.
- questions.ts : récit « On l'écrase : Lumpl survit » présenté comme un fait ; la différence est modale. Corrigé.
- questions.ts, exercice sg1 : l'explication tenait la non-identité pour acquise ; elle dit maintenant que la coïncidence exclut l'identité par définition, et que le débat porte sur la coïncidence elle-même.
- questions.ts : « dépendance infra-parties », calque de la traduction automatique (la note 40 rend le terme opposé par « parties internes ») et en désaccord avec l'exercice q22 (« intra-parties ») : harmonisé en « intra-parties », avec mention de la forme de la traduction.

## Chiffres

- Sections ajoutées : 2 (partie.ts « lire » ; fusion.ts « multiples »).
- Notions ajoutées : 7 (partie : `lecture`, `vocab-relations` ; fusion : `gcq`, `multiples` ; questions : `razi-heritage`, `razi-forme`, `razi-tradition`), chacune avec au moins 4 exercices.
- Exercices : 287 → 338 (+51) : partie 62 → 77, axiomes 52 → 54, fusion 55 → 66, atomes 52 → 54, questions 66 → 87. Niveaux 1 à 5 dans chaque chapitre.
- Tests : `test-logique-chapitre.mts` sur les cinq chapitres : 0 erreur, 0 avertissement ; `test-logique-contenu.mts` : 303 chapitres, 0 erreur, 0 avertissement ; `test-logique-symboles.mts` : 237 symboles, 0 erreur, 0 avertissement.

## Reste à faire

- Arbitrer le partage entre questions.ts et `philosophie/metaphysique/identite-parties.ts` (rappels courts d'un côté, développement de l'autre).
- Vérifier, quand la recherche web sera de nouveau disponible : le terme exact de l'article anglais de Zamboni (« intra-part »), le rôle de Sider 2011 pour le nihilisme, la formule exacte de van Inwagen sur la question générale.
