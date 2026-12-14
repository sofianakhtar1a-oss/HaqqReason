# Intégration LOGIQUE-3 — groupe Q6 (module `predicats`)

Fichiers : `src/lib/logique-formelle/contenu/predicats/raisonnements.ts` et `theories.ts`.
Sources lues : section « ### predicats » de la matrice, lignes d'autres sections qui citent ces deux fichiers
(propositionnelle, metatheorie, analytique, autres), sections « Erreurs » des fiches, plancher `predicats`, pages de la
thèse de Mesnil (p. 148-149, 335-336, 382-389) pour transposer les réponses d'élèves. Coordination par lecture des
fichiers de Q1 à Q5, de P1, P2 et de M3 (metatheorie/arithmetique.ts), et des rapports INT-Q1 à INT-Q5 et INT-M3.

## Manques

### Matrice, section « ### predicats »

- [L-logique-complet-max-1 p. 14-15] la « logique préalable » du logicien : ajouté (raisonnements, « Le langage des démonstrations », rem « deux sens de « logique » », avec renvoi vers metatheorie, « Langage et métalangage »).
- [L-logique-complet-max-1 p. 94-95] Selden et Selden, *unpacking* : ajouté (raisonnements, intertitre « Déplier un énoncé… » : article de 1995, vérifié par recherche web ; le **cadre** de la preuve dicté par la forme logique). L'« image » d'un énoncé était déjà présente.
- [L-logique-complet-max-1 p. 97-98] reformulation, lien entre structure de l'énoncé et structure de la preuve : déjà présent (« Dire un énoncé de plusieurs façons ») ; complété par le cadre de la preuve (ci-dessus).
- [L-logique-complet-max-1 p. 100-101] canevas de démonstration au collège : ajouté (raisonnements, « Une démonstration est faite de boîtes », piège « un canevas rempli n'est pas une preuve » : un canevas bien rempli qui cite la réciproque ; exercice m150). Le nom de Gandit et le « contrat didactique » sont écartés (didactique, sans apport pour le lecteur).
- [L-logique-complet-max-1 p. 101-102] outil et objet (Douady) : renvoi (raisonnements, rem « deux sens de « logique » » → propositionnelle/raisonner.ts, section « Parler de la langue », qui cite Douady). La comparaison des degrés de formalisation est AILLEURS (syllogistique/modernes.ts).
- [L-logique-complet-max-1 p. 111-112] « n est pair donc n² est pair » n'est pas une proposition : ajouté (raisonnements, paragraphe des deux couches, avec l'instance « 3 est pair, donc 3² est pair » et renvoi vers raisonner.ts, intertitre « « Donc » n'est ni vrai ni faux » ; exercice m149).
- [L-logique-complet-max-2 p. 148-149] « soit x un réel », présentation-quantification universelle différée (Rakotovoavy, 1983, vérifié dans la source), démonstration qui ne conclut pas « pour tout x » : ajouté (raisonnements, piège « « x est un réel, montre que x² ≥ 0 » » ; exercice m148).
- [L-logique-complet-max-2 p. 150-151] Chellougui (« M majore A »), Dubinsky et Yiparaki : déjà présent (quantificateurs.ts, Q2 : rem et piège « « M majore A » n'est pas « A est majoré » ») ; raisonnements y renvoie déjà (« L'ordre des quantificateurs »).
- [L-logique-complet-max-2 p. 172] récurrence, hypothèses mal écrites : déjà présent (deux formulations) ; complété par la troisième (« pour un n quelconque », ambigu) ; piège renommé « trois écritures fautives de l'hérédité ».
- [L-logique-complet-max-2 p. 212-214] programme 2009, exemples 3 et 5 : déjà présent (libres-liees.ts pour l'exemple 3, Q1 ; raisonnements, piège « vrai n'est pas le plus informatif » et m84 pour l'exemple 5).
- [L-logique-complet-max-3 p. 258] « la nuit, tous les chats sont gris », deux ∀ implicites : déjà présent (quantificateurs.ts, Q2) ; exercice m140 ajouté (négation à deux ∃) et explication de m108 complétée (renvoi).
- [L-logique-complet-max-3 p. 274] « x + y et x − y sont tous deux pairs » : déjà présent (libres-liees.ts, v45, Q1) ; ajouté dans theories.ts comme exemple de théorème (énoncé infini, démontré une fois pour toutes), sans redire la discussion.
- [L-logique-complet-max-3 p. 284-285] identifier un type de raisonnement, compléter par « donc » ou « car » : ajouté (exercices m129, m130, m131).
- [L-logique-complet-max-3 p. 286] réciproque d'une implication à antécédent disjonctif : déjà présent ailleurs (propositionnelle/connecteurs.ts, ex « de l'équation à la phrase », P1) ; rappel et renvoi (raisonnements, ex « la réciproque d'une implication à conclusion disjonctive ») ; exercices m132 (équivalence) et m133 (non-équivalence avec une conjonction).
- [L-logique-complet-max-3 p. 335-336] réactions à trois phrases à variable libre : ajouté (raisonnements, « Le « pour tout » caché de l'implication », paragraphe et cartes des réponses typiques, chacune jugée ; exercice m134). La répartition chiffrée des réponses est écartée (sans valeur pour le lecteur).
- [L-logique-complet-max-4 p. 383] la conjecture « je suis certain » quantifie sur tous les réglages ; fixer un modèle : ajouté (raisonnements, ex « le « pour tout » des réglages » et évaluateur sur le boîtier de propositionnelle/tables.ts (P2), lu comme une structure du premier ordre ; exercices m135, m136, m137).
- [L-logique-complet-max-4 p. 386, 389] arguments d'élèves sur le circuit : déjà présent pour deux d'entre eux (piège « répondre sur un cas au lieu de répondre sur la loi ») ; complété (les cinq familles de réponses, avec renvoi vers connecteurs.ts, piège « trois erreurs d'élève »).
- [L-logique-complet-max-4 p. 454] axiomes de groupe lus dans (ℤ, +, 0), (ℤ, ×, 1), (ℚ, ×, 1) : ajouté (theories, « La théorie des groupes », ex « mêmes axiomes, trois structures ») ; exercices t64 à t66 déjà présents.
- [L-logique-complet-max-5 p. 522] ⇔ de définition et ⇔ démontrée : déjà présent (raisonnements, rem « convention et théorème »).
- [L-logique-complet-max-6 p. 619] la logique ne tranche pas entre équivalence et deux implications : déjà présent (raisonnements, « Une équivalence, quatre usages »).
- [L-logique-complet-max-6 p. 630-631] brevet blanc, affirmations (1), (2), (4) : ajouté, transposé (raisonnements, ex « un ∃ caché dans « est un carré » » ; ex « réfuter un « il n'existe pas » : le domaine compte » ; exercice m138). L'affirmation (3) relève d'identite.ts (Q3, déjà présente).
- [L-logique-complet-max-6 p. 630] « il n'existe pas » = un universel ; ∃ caché dans « est le carré d'un entier » : ajouté (mêmes exemples).
- [L-logique-complet-max-6 p. 631] « il y a bien trois septièmes mais ce n'est pas un nombre » : ajouté, transposé (deux tiers ; le désaccord porte sur le domaine ; exercice m139). « C'est dans le cahier de leçons » est écarté (argument d'autorité, sans contenu logique).
- [L-logique-complet-max-6 p. 631] expliciter le « pour tout » fait revenir la preuve par les exemples : ajouté (piège « des exemples ne font pas une preuve », second alinéa).
- [L-logique-complet-max-6 p. 632] garder les énoncés à quantification implicite : déjà présent (piège « tu peux garder l'habitude, à condition de savoir rétablir ») ; la consigne faite aux enseignants est écartée (didactique).
- [L-pred-1 p. 2] « certains étudiants assistent à tous les cours… » : déjà présent (deduction.ts, Q5, transposé).
- [L-pred-1 p. 9] F conséquence de T ssi T ∪ {¬F} n'a pas de modèle : déjà présent (semantique.ts, Q4) ; renvoi ajouté (theories, paragraphe sur le contre-modèle).
- [L-prop-2 p. 11] quantificateur rejeté en fin de phrase : déjà présent (quantificateurs.ts, piège « les quantificateurs en fin de phrase », Q2).
- [L-prop-2 p. 6] « propriété intrinsèque » : déjà présent (theories, rem sur « caractériser ») ; l'emploi inexact du document n'est pas repris.
- [L-prop-3 p. 9] axiomes de < en arithmétique (Roegel) : ajouté (theories, def « les axiomes de base », avec lecture à voix haute ; ex « 1 < 2, par les axiomes de l'ordre » ; exercices t74 et t77, preuves vérifiées) ; la remarque qui les donnait est réduite à la définition de < quand il n'est pas primitif. M3 renvoie à cette section (arithmetique, rem « et si < était un symbole primitif ? »).

### Matrice, autres sections (lignes qui citent mes fichiers)

- [L-logique-premier-ordre-2 p. 132] théorème et vérité empirique (Pythagore, le Nebraska) : déjà présent (propositionnelle/axiomatique.ts, ex « un théorème n'est pas une application ») ; ajouté l'angle du premier ordre (raisonnements, ex « un théorème, et ce qu'on en tire » : l'application instancie le ∀ et ajoute des mesures ; exercice m151). Les « cinq axiomes » de la source (voir ses Erreurs) ne sont pas repris.
- [L-logique-premier-ordre-2 p. 123-124] Elvis et Fenton, DC puis Taut : déjà présent (propositionnelle/deduction-naturelle.ts, rem « DC, puis Taut », exercices d52 et q61) ; rappel et renvoi (raisonnements, « Disjonction des cas ») ; transposé au premier ordre (exercice m141, preuve vérifiée).
- [L-logique-premier-ordre-2 p. 103] Holmes, preuve indirecte : déjà présent (propositionnelle/deduction-naturelle.ts, le suspect et Londres) ; un autre exemple courant ajouté pour l'absurde (voir « Débutants »).
- [L-logique-complet-max-1 p. 43-44] Philon et Diodore : traité par P1 (connecteurs.ts, avec renvoi au labyrinthe de raisonnements) ; rien à ajouter.
- [L-logique-complet-max-2 p. 166-167], [p. 210-211], [max-3 p. 280-281] : traités par P1 et P2 (connecteurs pr65, pr72, pr73 ; consequence c58) ; rien à ajouter ici.
- [L-logique-complet-max-4 p. 382-386] circuit : traité par P2 (tables, boîtier) ; repris au premier ordre ici (ligne p. 383 ci-dessus).
- [L-logique-complet-max-6 p. 629] « PA = PB » : déjà présent (raisonnements, ex « réciproques vraies, réciproques fausses en géométrie »).
- [L-prop-2 p. 5-6] proposition, assertion, conjecture : déjà présent (raisonnements, rem « proposition, assertion, conjecture »).
- [L-logique-complet-max-2 p. 185] (metatheorie) Bourbaki : ajouté (theories, histoire « des tables, des chaises et des chopes de bière » : Hilbert, les structures de Bourbaki (1948), Tarski et la théorie des modèles ; Hilbert formulé « aurait dit, selon Blumenthal ») ; les notations restent dans pourquoi.ts (renvoi).
- [A-structure-de-la-realite-real-2 p. 120] (analytique) lecture ontologique des structures de Bourbaki : laissé (vise analytique/metaphysique-analytique).
- [L-logique-complet-max-6 p. 617-618] instructions du collège, contraposée présentée par l'absurde : déjà présent (rem « contraposée ou contraposition ? ») ; le sort de « réciproque de Pythagore » dans les manuels est écarté (histoire de l'enseignement).
- [L-logique-complet-max-5 p. 518] instructions de 1960 : écarté (histoire de l'enseignement, sans contenu logique).

### Erreurs signalées par les fiches

- [L-logique-livre-complet-190-1 p. 74] l'axiome « tout sommet autre que la racine a un parent » n'assure pas la connexité d'un arbre fini : la réserve du site (« fini et sans cycle ») était juste ; formulation précisée et contre-exemple fini ajouté (theories, piège « « fini » ne suffit pas : il faut aussi « sans cycle » », structure dessinée, exercices t76 et t78).
- [L-logique-premier-ordre-2 p. 132] « cinq axiomes » pour Peano et Euclide : non repris.
- [L-logique-complet-max-4 p. 455] théorie complète confondue avec cohérente : non repris (le site pose la cohérence à part).

### Plancher : predicats

Toutes les notions qui relèvent de mes chapitres sont présentes (équivalence élémentaire, définissabilité, catégoricité, théories classiques). Rien à ajouter.

## Débutants

### raisonnements.ts

- **Contre-exemple** : exemple courant (« tous les mois ont au moins trente jours », février) ; pièges existants ; exercices m144, m139.
- **Absurde** : exemple courant (trente élèves, vingt-six lettres : une existence sans témoin) ; piège « supposer le contraire au lieu de la négation » (∀ nié en ∀¬ au lieu de ∃¬) ; exercices m129, m145.
- **Contraposée** : exemple courant avec ∀ (« tout article soldé porte une étiquette rouge ») ; piège « la contraposée garde le « pour tout » et le domaine » ; exercices m130, m146.
- **Récurrence** : exemple courant (le bouche-à-oreille : initialisation et hérédité à chaque rang) ; piège complété ; repère historique (Maurolico, Pascal et ses deux lemmes, Dedekind et Peano) ; renvoi vers la version formelle dans PA ; exercice m147.
- **Disjonction des cas** : chaque cas donne plus qu'il ne faut (renvoi DC puis Taut) ; exercice m141.
- **Prémisses implicites** (notion nouvelle « implicites ») : ex « une prémisse cachée dans un mot : les logigrammes » (enfant unique, symétrie de la fratrie, écrite au premier ordre) ; exercices m142 (invalide sans la prémisse) et m143 (valide avec).
- **∀ implicite** : réponses typiques jugées (cartes) ; boîtier lu au premier ordre (évaluateur) ; exercices m134 à m137.
- **Langage des démonstrations** : théorème et application (m151), « donc » et « car » (m131), inférence et proposition (m149), canevas (m150), « soit x un réel » (m148).

### theories.ts

- **Théorie, modèle, conséquence** : intuition (règles posées, ce qui en découle ; le fou des échecs) ; exemple courant (« passe avant » : la file d'attente et la famille, deux modèles ; un théorème démontré pas à pas ; un énoncé que la théorie ne tranche pas ; la parité de x + y et x − y) ; lecture à voix haute de T = {φ : Σ ⊨ φ}, M ⊨ Σ, Σ ⊨ φ, Mod(Σ), Th(M), et les deux emplois de ⊨ ; piège sur le sens courant de « théorie » et le sens inverse de « modèle » ; histoire (Hilbert, Bourbaki, Tarski) ; l'énigme comme petite théorie (modèle unique, axiome implicite) ; À retenir complété ; exercices t69, t70, t71, t72, t73, t75.
- **Groupes** : exemple travaillé (trois structures, mêmes axiomes).
- **Peano** : lecture à voix haute des axiomes ; axiomes de < ; exemple travaillé (1 < 2) ; exercices t74, t77.
- **Arbre binaire** : piège, structure dessinée ; exercices t76, t78.

## Répétitions

### Réduites dans mes fichiers (rappel et renvoi)

- raisonnements, cartes « Lorsque, forcément, toujours, un » et « Avec, tel que » → une carte de rappel, renvoi vers formalisation.ts, « Les quantificateurs cachés » (Q2).
- raisonnements, ex « « 1 et 2 » : un « et » qui se traduit par un « ou » » → rappel, renvoi vers formalisation.ts (ex « les solutions de (x − 1)(x − 3) = 0 sont 1 et 3 »).
- raisonnements, piège « « si quelqu'un… » est un quantificateur universel caché » → rappel, renvoi vers formalisation.ts (« Quelqu'un, personne, un »).
- raisonnements, piège « « tous… ne… pas » est ambigu » → rappel, renvoi vers formalisation.ts (« Ambiguïtés de portée »).
- raisonnements, carte « Continuité uniforme » → rappel, renvoi vers quantificateurs.ts (« L'ordre des quantificateurs », ex « en mathématiques »).
- raisonnements, « à partir de » : nuance ajoutée (sens large en mathématiques), renvoi vers formalisation.ts.
- raisonnements, mes cartes sur la phrase (2) redisaient l'exemple « « n est impair ⇒ n est premier » » : réduites.
- theories, définition « isomorphisme et équivalence élémentaire » et théorème « isomorphe entraîne élémentairement équivalent » → rappel, renvoi vers semantique.ts (« Modèles », Q4) ; gardés : les trois ≡ et (ℚ, <) / (ℝ, <), vers lesquels semantique renvoie.
- theories, section « L'égalité et le dénombrement » : lois de l'égalité, cartes « au moins / au plus / exactement », structure et évaluateur → un paragraphe de rappel, renvoi vers identite.ts (Q3) ; gardé ce qui sert aux théories (dénombrement comme axiome, λₙ, l'infini).
- theories, preuve de l'asymétrie d'un ordre strict → renvoi vers relations.ts (« Implications entre propriétés », Q3) ; le raisonnement reste, en langage courant, dans l'exemple d'ouverture, où il illustre ce qu'est un théorème.
- theories, Peano : preuve de 0 + x = x, remarques sur Q et Presburger, forme des modèles non standard et Tennenbaum → rappels, renvois vers metatheorie (« L'arithmétique formelle », « La compacité ») ; remarque épistémologique → renvoi vers « Les théorèmes d'incomplétude », section « Ce qu'ils ne disent pas ».
- theories, preuve « le fini n'est pas axiomatisable » → idée et renvoi vers « La compacité » ; Morley et la catégoricité non dénombrable de DLO → renvoi vers « Löwenheim-Skolem » ; Gödel (1938) et Cohen (1963) → renvoi vers « Rappels de théorie des ensembles ».

### Doublons repérés avec d'autres modules (non modifiés, à arbitrer)

- raisonnements, « Exemple, contre-exemple, hors-sujet » ↔ propositionnelle/connecteurs.ts, section « Tester une implication : exemples, contre-exemples, hors-sujet » (même classement, mêmes erreurs d'élèves) : renvoi posé de mon côté ; ma version porte sur l'énoncé quantifié.
- raisonnements, rem « le « si… alors » porte un ∀ » ↔ connecteurs.ts, cartes « Une valeur fixée, ou tous les nombres ? » (« Une paire minimale », « Une disjonction déguisée ») : même matériau de Mesnil ; renvoi posé dans une de mes cartes.
- theories, « Une théorie, la théorie des ensembles » ↔ metatheorie/ensembles.ts (axiomes de ZF, choix) : renvoi posé ; les cartes Z, ZF, ZFC restent, courtes.
- theories, théorème de non-catégoricité ↔ metatheorie/lowenheim-skolem.ts (même théorème, prouvé) : court des deux côtés ; lowenheim-skolem s'appuie sur theories pour les définitions et pour Łoś-Vaught.
- theories, ouverture « Axiomes, théories, modèles » ↔ semantique.ts, définition « modèle » (qui parle déjà d'ensemble d'énoncés « regardé comme une description ») : rôles différents (première approche ici, définition sémantique là).

## Erreurs du site corrigées

- theories, modèles non standard : « ils satisfont tous les axiomes de PA, mais pas exactement les mêmes énoncés que ℕ » était dit de **tous** les modèles non standard ; or certains (ceux de Th(ℕ)) satisfont exactement les énoncés vrais dans ℕ. Corrigé : certains oui, d'autres rendent faux l'énoncé de Gödel.
- theories, remarque « Lecture épistémologique du premier théorème d'incomplétude » : elle décrivait le second (une théorie ne démontre pas sa propre cohérence). Corrigé dans le rappel.
- theories, « « être dénombrable » n'est pas exprimable » était attribué à la compacité seule : c'est Löwenheim-Skolem. Corrigé.
- theories, remarque sur l'axiome de connexité : phrase bancale (« permet de remonter…, donc que l'arbre soit d'un seul morceau ») ; reformulée (remontée qui s'arrête sur la racine si la structure est finie et sans cycle).
- theories, renvoi « (voir plus haut) » de la preuve d'invariance par automorphisme : il visait un théorème réduit ; redirigé vers semantique.ts (« les isomorphes sont indiscernables »).

## Chiffres

- Sections ajoutées : 0 (tout est entré dans les sections existantes).
- Notions ajoutées : 1 (raisonnements : « implicites »).
- Blocs ajoutés : raisonnements 16, theories 9 ; une vingtaine de blocs existants complétés.
- Réductions à un rappel avec renvoi : raisonnements 5 (trois blocs, deux cartes), theories 12 (dont la section de l'égalité, six blocs ramenés à un, et le théorème « isomorphe entraîne élémentairement équivalent », remplacé par le rappel).
- Exercices ajoutés : raisonnements 23 (m129 à m151 ; 128 → 151), theories 10 (t69 à t78 ; 70 → 80).
- Tests :
  - `test-logique-chapitre.mts` : raisonnements 151 exercices, theories 80 exercices ; 0 erreur, 0 avertissement chacun.
  - `test-logique-contenu.mts` : 315 chapitres, 15 164 exercices ; 0 erreur, 0 avertissement.
  - `test-logique-symboles.mts` : 237 symboles ; 0 erreur, 0 avertissement.
- Note technique : un contre-modèle à deux relations binaires sur trois éléments dépasse le budget de recherche du moteur (exercice d'arbre) ; il est posé en deux exercices « modèle », à clé calculée.
