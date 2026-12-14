# LOGIQUE-3 : rapport d'intégration, groupe Q3 (module `predicats`)

Fichiers modifiés : `src/lib/logique-formelle/contenu/predicats/identite.ts`, `fonctions.ts` et `relations.ts`. Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`). Aucune écriture arabe ajoutée (*tawḥīd* en translittération).

Abréviations : id = identite.ts, fn = fonctions.ts, rel = relations.ts.

## Manques

Lignes de la section « ### predicats » de la matrice qui visent id, fn ou rel, lignes d'autres sections que le message de lancement m'a confiées, puis le plancher.

- [A-structure-de-la-realite-real-2 p. 118] relation = ensemble de couples, couple = ensemble (procédure de Wiener-Kuratowski) : ajouté (rel, « Relations binaires et graphes », sous-partie « Pour aller plus loin : qu'est-ce qu'un couple ? » : intuition, définition lue à voix haute, exemple calculé, théorème de la propriété caractéristique avec sa preuve, piège « la paire n'est pas le couple », retenir ; notion `couple` ; exercices p69 à p73).
- [A-structure-de-la-realite-real-2 p. 121-122] définitions de Kuratowski et de Wiener, « représentation » plutôt que « réduction » : ajouté (rel, histoire « Wiener, Hausdorff, Kuratowski »), avec la formule exacte de Wiener, (a, b) = {{{a}, ∅}, {{b}}}, et non celle du mémoire (voir ses « Erreurs ») ; la discussion « réduire ou représenter » est un renvoi vers philosophie/analytique (« La métaphysique analytique… », section « Une relation est-elle un ensemble de couples ? », et « Les méthodes… », la paire de Quine) ; les axiomes de paire et de réunion, renvoi vers metatheorie/ensembles.
- [A-structure-de-la-realite-real-2 p. 123-124] « l'ordre est caché, non réduit » : relève de philosophie/analytique (déjà traité là-bas, avec le piège sur l'appartenance non transitive) ; rel n'en reprend que les définitions d'ordre, déjà présentes. L'erreur du mémoire sur les propriétés d'ordre de ∈ n'est pas reprise.
- [L-logique-livre-complet-190-1 p. 110, ex. 2] (section metatheorie de la matrice, confiée par le lancement) « symétrique et transitive n'entraîne pas réflexive », la fausse preuve « prenons y tel que R(x, y) » : ajouté (rel, « Implications entre propriétés » : le paragraphe sur le contre-modèle devient le piège « « symétrique et transitive, donc réflexive » : où est la faute ? », qui écrit la fausse preuve, montre l'hypothèse cachée de sérialité et donne deux contre-modèles ; exercice p74).
- [L-logique-premier-ordre-3 p. 229] Ab ⊢ ∃x(Ax ∧ x = b) par =I : déjà présent dans deduction.ts (Q5 l'y a ajouté, section « L'identité », preuve commentée). id le rappelle en une phrase (« deux emplois typiques de =I ») avec renvoi ; ajouté l'exercice réciproque n38 (∃x(A(x) ∧ x = b) ⊢ A(b)). Les erreurs de numérotation de lignes du manuel ne sont pas reprises.
- [L-pred-1 p. 30] ∀x∀y(Rxy ↔ x = y) ⊢ ∀xRxx : déjà présent (deduction.ts, exercice dx42) ; renvoi depuis id (même phrase), comme l'a demandé le coordinateur ; ajouté la variante « elle hérite aussi de la symétrie » (n41, niveau 4).
- [740-pages-3 p. 576-577] =E : sens du remplacement, ordre des citations : ajouté (id, carte « =E » : le remplacement vaut dans les deux sens, les lignes se citent dans n'importe quel ordre, *forall x* cite l'identité en premier). Vérifié dans le moteur (egalE accepte les deux sens et les deux ordres).
- [740-pages-3 p. 578-579] preuves en DN de la symétrie et de la transitivité de = : déjà présent (id, « L'identité en déduction naturelle » : symétrie, transitivité, symétrie comme théorème ; transitivité comme théorème en exercice i35). Cette section est désormais la version de référence du module (deduction.ts y renvoie) : gardée complète.
- [740-pages-3 p. 581] argument « exactement un F, exactement un G, rien n'est F et G ∴ exactement deux F ou G » : la preuve complète était déjà l'exercice n32 ; ajouté son plan en quatre étapes (id, ex « un argument de dénombrement : « exactement deux » »).
- [740-pages-2 p. 447-451] exercices sur l'identité et les descriptions (coffre, cartes, pré, « Nick est le traître ») : transposés (n39 : les deux écritures de « Nick est le traître » sont équivalentes ; n40 : « Inès fait confiance à Hugo, et à personne d'autre » ; n42 : « la personne qui connaît le code du coffre n'est pas une espionne » ; n43 : « un seul animal du pré a des ailes » ; n44 : « si l'as de cœur est un joker, il y a exactement un joker »). Les autres énoncés (valets borgnes, Pégase) sont écartés : même type que les exercices de dénombrement existants.
- [740-pages-2 p. 496-497] une formule à variables libres exprime une relation : déjà présent (rel, « Définir une relation avec celles qu'on a » : converse, maître commun, mêmes élèves).
- [740-pages-2 p. 497-498] relations de parenté à exprimer : déjà présent, transposé (rel, p58 à p64) ; ajouté la belle-sœur (p75), signalée par Q2 depuis [L-pred-1 p. 16]. « Exactement deux parents distincts » : déjà présent (id, n24).
- [740-pages-2 p. 399-405] symbolisations à relations : relève de formalisation.ts (Q2) ; la part parenté est déjà présente dans rel.
- [L-logique-complet-max-1 p. 87] Ducrot, « Pierre est frère de Paul » / « inconnu de » : déjà présent (rel, ex « la symétrie vient du sens des mots, non de la forme », exercice p51) ; la thèse générale de Ducrot relève de pourquoi.ts (Q1).
- [L-logique-complet-max-2 p. 147, note 22] ∃y(P∧Q) ≡ ∀y(P→Q) sous existence et unicité : déjà présent (id, « L'unicité », thm « un unique objet… », exercices n22, n23) ; gardé (Q2 y renvoie) ; fn y renvoie désormais dans la preuve du théorème « éliminer un terme fonctionnel ».
- [L-logique-complet-max-6 p. 630-631] point (3), l'expression qui « prend la valeur 49 » : déjà présent (id, rem « une expression de calcul est un nom », n01) ; les points (1), (2), (4) relèvent de raisonnements.ts (Q6).
- [L-logique-premier-ordre-2 p. 172] identité informative : renvoi ajouté (id, rem « l'identité informative » : pourquoi = sert, l'énigme, renvoi vers philosophie/identite « Identité, nécessité et référence : de Frege à Kripke » et philosophie/langage « Sens, référence, vérité et signification »).
- [L-logique-premier-ordre-2 p. 175] « Combien de dieux ? » : ajouté avec les bonnes étiquettes (id, rem « compter les dieux », renvoi vers « Identité et théologie : unicité, attributs, Trinité » ; QCM n37). Les étiquettes fautives du manuel (« agnosticisme = au plus un », « gnosticisme = exactement deux ») ne sont pas reprises ; l'agnosticisme sert de piège corrigé dans n37.
- [L-logique-premier-ordre-2 p. 176] identité et indiscernabilité : déjà présent (id) ; renvoi ajouté vers philosophie/identite « La logique de l'identité : loi de Leibniz et indiscernables ».
- [L-logique-premier-ordre-2 p. 178] propriétés de l'identité comme relation : déjà présent (id, rel).
- [L-pred-1 p. 5] « prédicat = relation homogène » : vise pourquoi.ts (Q1), laissé.
- [L-logique-complet-max-2 p. 206-207 et 209] (section propositionnelle) connecteurs et opérations ensemblistes, inclusion et ∀x(p(x) ⇒ q(x)) : non traité dans rel, car déjà présent dans semantique.ts (« Prédicats et ensembles : le dictionnaire ») ; laissé à l'intégrateur propositionnel.
- Plancher `predicats` : aucune notion « absent ? » ni « insuffisant ? » (identité 174, fonctions 52) ; rien à ajouter.

## Débutants

### identite.ts

- Le signe = et le mot « est » : lecture à voix haute de ≠ ajoutée au premier paragraphe ; piège « « est un » ou « est le » : quand écrire = » (= seulement entre termes ; « Socrate est un homme » ; « Pierre est un / le menteur » ; « Paris est la capitale de la France », avec renvoi aux fonctions) ; exercices n33 (niveau 1) et n34.
- Compter : exemple travaillé « il y a au moins deux chats, pas à pas » (essai, test sur une maison à un seul chat, correction par ≠, lecture à voix haute) et un évaluateur sur cette maison (contre-exemple visible) ; lecture à voix haute des cartes « au moins deux » et « au plus un » ; piège de la vacuité (« au plus un » n'affirme rien) dans la carte et dans le retenir ; rem « compter les dieux » (usage) ; exercices n35 (modèle), n36 (vacuité), n37 (QCM).
- Exceptif : harmonisé avec formalisation.ts (voir « Répétitions ») ; exercice n17 corrigé et expliqué.
- Déduction : carte =E complétée ; phrase « deux emplois typiques de =I » (avec renvois) ; plan de la preuve « exactement deux » ; retenir complété ; exercices n38, n41.
- Descriptions et « le seul » : exercices transposés n39, n40, n42, n43, n44.

### fonctions.ts

- Symboles de fonction par des exemples courants : paragraphe d'intuition (« une machine : un individu donné, un seul désigné ») et cartes « la mère de », « le successeur de », « la somme de », chacune avec sa lecture à voix haute et un exemple emboîté ; lecture de f(t₁, …, tₙ) ajoutée à la définition ; exercices f48 (lire mère(mère(léa))) et f49 (« Léa et Tom ont la même mère »).
- Usage : renvoi vers « Équipotence et cardinal » (metatheorie/ensembles) à la définition de la bijection.

### relations.ts

- Chaque propriété avec son dessin et un contre-exemple : réflexivité (évaluateur « admire », ni réflexive ni irréflexive) ; symétrie (évaluateur « aime », une flèche sans retour) ; transitivité (la chaîne existante, relue « est le parent de » ; l'équivalence existante en exemple) ; ordre (la divisibilité existante ; nouvel évaluateur « n'est pas plus âgé que », préordre non antisymétrique) ; équivalence (l'équivalence existante ; nouvel évaluateur « est un ami de », symétrique non transitive).
- Lecture à voix haute des formules de la réflexivité, de l'irréflexivité, de la symétrie, de l'asymétrie, de l'antisymétrie et de la transitivité.
- Usage : rem « à quoi servent ces propriétés » en tête de section.
- À retenir ajoutés aux sections « Relations binaires et graphes », « Réflexivité, symétrie, transitivité », « Relations d'équivalence », « Préordres et ordres ».
- Exercices p67 (pas réflexive ≠ irréflexive), p68 (lire la symétrie), p74 (trouver la faute de la fausse preuve).

## Répétitions

### Réduites de mon côté (rappel d'une ligne et renvoi)

- fn, définition de « terme » ↔ langage.ts (« Les termes : nommer des individus ») : réduite à un rappel ; l'exemple des expressions qui ne sont pas des termes (arité, formule en argument) est gardé, il est propre à fn.
- fn, rem « constante = fonction d'arité 0, signature » ↔ langage.ts (« Le vocabulaire », « Signature et langage d'une théorie ») : rappel d'une ligne.
- fn, définition « terme clos » ↔ langage.ts : réduite à un rappel, avec la notion propre à fn (« variables d'un terme »).
- fn, piège « un terme n'est pas une formule » ↔ langage.ts (même piège) : rappel d'une ligne et renvoi.
- fn, théorème « substituer dans une formule universelle » et paragraphe sur ∀E ↔ libres-liees.ts (lemme de substitution, contre-exemple ∀x∃y x ≠ y) : remplacés par un rappel qui garde ce qui est propre aux termes composés.
- fn, preuve du théorème « éliminer un terme fonctionnel » ↔ id, thm « un unique objet… » : la preuve renvoie à ce théorème.
- id, négation de ∃! ↔ quantificateurs.ts (« Il existe un unique : ∃! », signalé par Q2) : rappel et renvoi ; la formule de la forme (3) est gardée.
- id, exceptif (Fenton et Callie) ↔ formalisation.ts (Clio et Euterpe), demande du coordinateur : une seule lecture, la bonne (l'exception échappe vraiment à la comparaison, comme pour tout « sauf »). id la présente en une phrase et renvoie à fo pour la formalisation ; la phrase « on ne dit rien du rapport » est supprimée.
- id, preuves « =I fournit un témoin » et ∀xRxx (ajoutées par moi en cours de chantier) ↔ deduction.ts (preuve du témoin ajoutée par Q5, exercice dx42) : réduites à une phrase avec renvois.

### Doublons repérés dans les fichiers d'autres intégrateurs (non modifiés)

- formalisation.ts (Q2), ex « Clio est la muse la plus sage, sauf Euterpe » : la fin de phrase « c'est la lecture que retient le chapitre « L'identité et le dénombrement » (définition « comparatif, superlatif, exceptif ») » est devenue fausse (id ne retient plus la lecture « sauf peut-être »). À corriger : supprimer cette fin de phrase, ou dire « certains manuels (Heil) l'omettent ».
- deduction.ts (Q5), section « L'identité » : la preuve de la congruence (a = b ⊢ f(a) = f(b)) double fn (« Raisonner avec des termes », preuve et rem sur la congruence, exercice f38) ; fn vient avant dans le module et a la remarque en plus.
- theories.ts (Q6), « L'égalité et le dénombrement » : les cartes « au moins 2 », « au plus 2 », « exactement 2 », « au moins 3 », l'évaluateur à deux éléments et les lois de l'égalité doublent id (« Compter avec l'identité », « Structures avec identité et taille du domaine », rem sur l'axiomatisation) ; seule la partie λₙ et compacité est propre à theories.ts.
- theories.ts (Q6), « Les théories des ordres » : « irréflexive et transitive donc asymétrique » double rel (thm du même nom, exercice p50).
- pourquoi.ts (Q1), ex « pourquoi un prédicat unaire ne suffit pas » : la remarque sur la prémisse de transitivité (et son argument) double rel (« Quand le raisonnement repose sur le sens de la relation », p53, p54).
- Entre modules : philosophie/analytique (metaphysique-analytique et methodes) donne aussi les couples de Wiener et de Kuratowski : rel ne garde que la définition, la preuve et une histoire de trois lignes, et renvoie pour le débat. philosophie/identite (« Identité, nécessité et référence ») reprend l'histoire « Frege 1879 / 1892 » de id : renvoi ajouté de mon côté. philosophie/identite (« La logique de l'identité ») approfondit les indiscernables : complémentaire, renvoi ajouté. metatheorie/ensembles.ts : pas de doublon (il renvoie déjà à rel pour le bon ordre) ; renvoi ajouté de fn vers « Équipotence et cardinal ».

## Erreurs du site corrigées

- id, exceptif : la définition disait « on ne dit rien du rapport entre Fenton et Callie » alors que le piège voisin disait que l'oubli de l'exception « contredit « à part Callie » », et que le module lit partout « sauf » avec sa clause d'exception. Harmonisé ; la clé de n17 devient S(f) ∧ S(c) ∧ ∀x((S(x) ∧ x ≠ f ∧ x ≠ c) → G(f, x)) ∧ ¬G(f, c), avec une explication.
- rel, densité et convergence : « deux boucles et deux flèches 1 → 2 et 1 → 3 » ne donnait pas une relation réflexive ; corrigé en « les trois boucles sur {1, 2, 3} ».

## Chiffres

- Sections ajoutées : 0 (une sous-partie à intertitre dans rel, « Pour aller plus loin : qu'est-ce qu'un couple ? »).
- Notions ajoutées : 1 (rel, `couple`, avec 5 exercices).
- Exercices ajoutés : 23 (id 77 → 89 : n33 à n44 ; fn 47 → 49 : f48, f49 ; rel 66 → 75 : p67 à p75). Exercice corrigé : n17.
- Blocs ajoutés : id 7 (1 piège, 2 rem, 1 exemple pas à pas, 1 évaluateur, 1 paragraphe, 1 plan de preuve) ; fn 2 (paragraphe et cartes) ; rel 16 (sous-partie couple : 7 blocs et un retenir ; 1 rem ; 4 évaluateurs ; 3 retenir), plus le piège qui remplace un paragraphe.
- Tests : `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement. `test-logique-symboles` : 237 symboles, 0 erreur. `test-logique-contenu` (dernier passage) : 315 chapitres, 15 086 exercices, 0 erreur, 0 avertissement.
