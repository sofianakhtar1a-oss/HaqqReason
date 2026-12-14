# LOGIQUE-3 — rapport de l'intégrateur P5 (propositionnelle : axiomatique, sequents, resolution)

Fichiers modifiés : `src/lib/logique-formelle/contenu/propositionnelle/axiomatique.ts`, `sequents.ts`, `resolution.ts`.
Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`). Les deux compléments du coordinateur ont été suivis :
la loi de Peirce et les trois étages ne sont pas redéveloppés (une phrase et un renvoi) ; le rappel sur la forme
clausale de `resolution.ts` est réduit, et le fil rouge des cinq clauses est gardé cohérent avec `consequence.ts` et
`arbres.ts`.

## Manques

Matrice, section « ### propositionnelle » (lignes qui visent mes trois fichiers) :

- [L-prop-3 p. 27] exemple 2, preuve de → A ⊃ (B ⊃ (A ∧ B)) : ajouté, transposé (sequents, « Les règles logiques »,
  intertitre « Une première preuve, lue de bas en haut » : bloc `sequent` ⊢ p → (q → p ∧ q), puis lecture de bas en
  haut et de haut en bas).
- [L-prop-3 p. 28] exercice 2, A ⊃ B → (A ⊃ ¬B) ⊃ ¬A : ajouté, transposé (s58, q → r ⊢ (q → ¬r) → ¬q).
- [L-prop-3 p. 28] exercice 3, distribution du conditionnel : ajouté, transposé (s59, ⊢ (p → q) → ((p → (q → r)) →
  (p → r)), relié à l'axiome A2 de `axiomatique.ts`).
- [L-prop-3 p. 28] exercice 4, A ⊃ B → (C ⊃ A) ⊃ (C ⊃ B) : ajouté, transposé (s60, q → r ⊢ (p → q) → (p → r),
  relié au syllogisme hypothétique de la section « Chercher une preuve de bas en haut »).
- [L-prop-3 p. 28] exercice 5, séquent d'hypothèse de l'exportation (PARTIEL) : ajouté (s57, p ∧ q → r ⊢ p → (q → r),
  relié à l'équivalence de s18).
- [L-prop-3 p. 21] « le système de preuve détermine la manière de faire les preuves » : ajouté (sequents, « Les
  séquents face aux autres méthodes », ex « une même formule, plusieurs systèmes »).
- [L-prop-3 p. 27] comparaison chiffrée sur A ∨ ¬A et A ⊃ (B ⊃ (A ∧ B)) : ajouté (même ex : trois séquents contre les
  cinq lignes de φ → φ chez Łukasiewicz ; cinq séquents contre une ligne, l'axiome A6 du système à onze schémas,
  contre une preuve par le théorème de la déduction et deux lemmes chez Łukasiewicz ; exercices s63, s65).
- [L-prop-3 p. 26-27] cas G⊃ de la preuve de complétude : ajouté (sequents, « Quand la recherche échoue : le
  contre-exemple », thm « complétude, par récurrence sur les connecteurs » : récurrence forte, base, cas →G détaillé
  avec la validité de chacune des deux prémisses, autres cas par la réversibilité ; notion `completude-recurrence` ;
  exercices s66, s67). Erreurs de la source non reprises : la récurrence est dite forte ; la formule n'a pas à être
  déplacée par permutation ; pas de confusion G⊃ / D⊃.
- [L-prop-2 p. 19] machine de Turing alternante pour PROUVABILITÉ, AP = PSPACE en première approximation : ajouté
  (sequents, « Le calcul monolatère (Schütte, Tait) », rem « le point de vue de la machine alternante » : choix
  existentiel de la règle, choix universel de la prémisse, AP = PSPACE (Chandra, Kozen, Stockmeyer, 1981), puis coNP
  par l'inversibilité ; exercice s70). Même remarque pour la recherche de réfutation (p. 37) : une phrase et un renvoi
  (resolution, « Chercher une réfutation en partant de la clause vide », rem).
- [L-prop-2 p. 22] lemme 10.8, dérivations non redondantes et arbres sémantiques fermés : ajouté (resolution,
  « Dériver toute conséquence… », intertitre « Dans l'autre sens : d'une réfutation à un arbre fermé » : p (le
  pivot), déf. « réfutation non redondante », thm « d'une réfutation non redondante à un arbre fermé » avec preuve
  par récurrence de la racine vers les feuilles, rem (rôle de la non-redondance, feuilles plus basses que
  nécessaire, branches d'au plus n résolutions) ; point ajouté à l'« À retenir » ; notion `non-redondante` ;
  exercices r79, r81, r82). L'énoncé de la source (« un arbre sémantique fermé isomorphe ») est rendu exact : l'ordre
  des lettres peut varier d'une branche à l'autre, et une feuille peut falsifier sa clause plus bas que le premier
  échec.
- [L-prop-2 p. 21] exemples 10.1 et 10.2 : 10.2 déjà présent (resolution, ex « lire la réfutation dans l'arbre », les
  cinq clauses, six résolutions ; renvoi ajouté vers `arbres.ts`, « un arbre fermé, pas à pas ») ; 10.1 ajouté en
  exercice (r78, réfutation de la négation de la loi de Peirce en un pas).
- [L-prop-2 p. 25] exemples 11.1 et 11.2 : 11.2 et l'isomorphie des trois objets déjà présents (resolution, ex « trois
  façons de voir la même chose ») ; 11.1 transposé (resolution, « Séparer pour décider : la version nue », ex « une
  séparation qui réussit » : feuilles avec □ contre feuilles sans clause, lettres libres, quatre modèles ;
  exercices r76, r77).
- [L-prop-2 p. 11] dichotomie de Lewis : déjà présent (resolution, « Complexité de SAT en détail », rem ; P3 l'a
  rattachée aux clones dans `fonctions.ts`).
- [L-prop-1 p. 96-97] x ∨ ⊥ ≡ x : ajouté (resolution, déf. « séparation par une lettre », second alinéa : supposer x
  vrai, c'est remplacer x par ⊤ et ¬x par ⊥ ; une clause qui contient ⊤ disparaît, ⊥ s'efface d'une disjonction).
- [L-prop-1 p. 16] cryptarithme MANGER + MANGER = GROSSIR : déjà présent pour la technique (resolution, « Un
  cryptarithme : le codage de l'arithmétique » : « une valeur par lettre », lettres distinctes, addition colonne par
  colonne avec retenues, sur AB + BA = CAC) ; l'exemple lui-même écarté (même technique, plus long, sans rien
  apprendre de plus) ; exercice transposé ajouté (r80, SEND + MORE = MONEY : 80 variables). L'approximation de la
  source (neuf chiffres seulement, sans explication) n'est pas reprise.
- [L-prop-1 p. 22] méthode de réduction red : vise `tables.ts` ou `arbres.ts` (déjà traitée dans `tables.ts`, selon
  P4) ; laissée.
- [L-logique-complet-max-1 p. 71] lecture « cas exclu » du premier jugement de Frege, ∧ et ∨ par → et ¬ : déjà
  présent (axiomatique, carte « Frege (1879) »).
- [L-logique-complet-max-2 p. 163-164] axiomes à connecteurs multiples présentés comme ceux de Hilbert et Ackermann :
  déjà présent, avec l'erreur d'attribution corrigée (axiomatique, carte « Un axiome pour chaque règle » ; le système
  de 1928 est dans la carte « Hilbert et Ackermann ») ; les règles de Gentzen sont dans `deduction-naturelle.ts`.
  À vérifier par le coordinateur : cette liste ressemble au système de Hilbert et Bernays (*Grundlagen der
  Mathematik*, 1934), privé de l'axiome de permutation ; la recherche web n'a rendu que des titres, je n'ai donc rien
  changé à la prudence de la carte.
- [L-theorie-de-l-argumentation-l-1 p. 32] théorèmes de la Proposition 2 : ajouté les deux qui manquaient
  (axiomatique, « Théorèmes et règles dérivés » : « modus ponens intériorisé » φ → ((φ → ψ) → ψ) et « implication
  réfutée » φ → (¬ψ → ¬(φ → ψ)), avec preuve courte et renvoi à la méthode de Kalmár ; exercices a58, a59) ; le
  raisonnement par cas était déjà là (« Démonstration par cas »).
- [L-prop-3 p. 45] bibliographie commentée : écartée (aucun chapitre du site n'a de bibliographie ; la liste
  n'apprend rien au lecteur).

Lignes du message de lancement et des fiches qui ne sont pas dans la matrice :

- [L-prop-1 p. 10] système à onze schémas de Dehornoy : déjà présent (axiomatique, carte « Onze schémas, avec ∧ et
  ∨ (Dehornoy) »). Erreurs de la source vérifiées et non reprises : onze schémas (et non « A1 … A14 ») ; A3 est
  φ → ¬¬φ et A4 est ¬¬φ → φ (le lemme 3.8 de la source les inverse) ; l'affirmation « A1 à A5 suffisent pour ¬ et
  → » est juste (A5 et les deux doubles négations redonnent la contraposition inverse).
- [L-prop-1 p. 3] définition générale (règle effective, axiome = règle à zéro prémisse) : ajouté (axiomatique, déf.
  « système formel », troisième alinéa, avec la lecture à voix haute de ⊢ φ).
- [L-prop-3 p. 20] preuve de A ⊃ A chez Łukasiewicz avec toutes ses justifications : déjà présente (axiomatique,
  « Des preuves dans les autres systèmes » : la ligne 5 cite les lignes 4 et 3). L'omission de la source (l'axiome A3
  non cité au dernier modus ponens) fait l'objet d'une phrase de la lecture guidée (« un modus ponens cite toujours
  deux lignes ») et de l'exercice a57.
- [L-so-1 p. 5] loi de Peirce comme axiome classique ; étages minimal, intuitionniste, classique : renvoi
  (axiomatique, carte « Fragments et variantes » : une phrase, « A1, A2 et Peirce démontrent exactement les
  tautologies implicatives », et un renvoi à `metatheorie/systemes.ts`, section « Traductions et équivalence », où M1
  l'a traité). `deduction-naturelle.ts` (P4) ne développe pas ces étages : pas de doublon.

Plancher `propositionnelle` :

- Interpolation de Craig (« insuffisant ? ») : ajouté côté preuves (sequents, « La coupure et son élimination »,
  intertitre « Lire un interpolant dans une preuve sans coupure » : déf. « la méthode de Maehara » (provenance des
  formules, interpolants aux feuilles, disjonction ou conjonction aux règles à deux prémisses), ex « un interpolant,
  pas à pas » ; notion `interpolant` ; exercices s64, s68, s69). L'énoncé et la preuve sémantique sont dans
  `consequence.ts` (P2), qui renvoyait déjà à `sequents.ts` pour « lire un interpolant » : ce renvoi mène désormais à
  quelque chose. La carte « Interpolation de Craig » ne redit plus le théorème.
- Hilbert, séquents, résolution, DPLL, SAT et Cook-Levin, coNP, complexité des preuves (tiroirs), théorème de la
  déduction, 2-SAT, Horn : vérifiés, présents dans mes chapitres.

## Débutants

`axiomatique.ts` :

- Système axiomatique : ex « une image : un jeu aux règles minimales » (trois distributeurs de cartes = trois schémas,
  un seul coup = modus ponens, l'arbitre ne juge que les coups ; renvoi au système MIU de `metatheorie/metalangage.ts`) ;
  lecture à voix haute de ⊢ φ ; un axiome vu comme une règle sans prémisse ; exercice a54.
- Le modus ponens seul : intuition (les axiomes fournissent les implications, la règle « détache ») ; le sens et
  l'exemple de la vie courante restent dans `deduction-naturelle.ts` (carte →E), par renvoi ; piège « le modus ponens
  ne lit que le connecteur principal » (conjonction, antécédent composé, affirmation du conséquent) ; exercice a55.
- Lire une preuve à la Hilbert : ex « lire la preuve, ligne par ligne » (chaque instance recopiée, chaque modus
  ponens contrôlé, deux lignes citées) ; exercices a56, a57.
- Théorèmes dérivés : deux lemmes de plus, avec leur usage (Kalmár) ; exercices a58, a59.

`sequents.ts` :

- Séquent lu à voix haute : ex « lire un séquent à voix haute » (lecture de ⊢, exemple de la plage et de la montagne,
  un séquent valide et un qui ne l'est pas) ; exercices s61, s62.
- Première preuve à deux règles en cascade (exemple de Roegel, transposé), lue dans les deux sens.
- Complétude : le cas →G pas à pas ; QCM sur la validité de la première prémisse, vrai-faux sur la récurrence forte.
- Interpolant : méthode, exemple pas à pas, piège implicite de la disjonction (vrai-faux s69).
- Machine alternante : le choix « il suffit d'un » contre le choix « il faut tous ».
- Comparaison des systèmes sur deux formules, avec des nombres.

`resolution.ts` :

- Résolution sur un exemple de la vie courante : intuition en une phrase, ex « une résolution dans la vie courante »
  (le cinéma, le théâtre, le dîner) ; exercice r74 (le train et la correspondance).
- Réfutation pas à pas : ex « une réfutation pas à pas : qui viendra à la fête ? » (nier, mettre en clauses,
  résoudre, conclure) ; exercice r75 (le magasin, clé calculée).
- Séparation : pourquoi on supprime une clause et pourquoi on efface un littéral ; ex « une séparation qui réussit » ;
  exercices r76, r77.
- Réfutation non redondante : définition, théorème, remarque, exercices r79, r81, r82.

## Répétitions

Réduites de mon côté (rappel d'une ligne et renvoi) :

- resolution, « Des formules aux clauses » : les déf. « littéral et clause » et « ensemble de clauses » (la
  « nouveauté » annoncée n'en était pas une, et les deux cas limites redisaient le piège de `formes-normales.ts`)
  deviennent un paragraphe de rappel, avec renvoi à la déf. « la forme clausale, vue comme un ensemble d'ensembles » ;
  seuls restent la notation □ et ses deux confusions (ensemble vide de clauses, □ modal).
- resolution, cartes « Clause tautologique » et « Clause subsumée » : fondues en une carte « Clauses inutiles » avec
  renvoi à `formes-normales.ts` (« Nettoyer au fur et à mesure ») ; la carte de stratégie « Suppression… » ne redit
  plus les définitions.
- resolution, thm « correction de l'algorithme » (Horn) : réduit à une remarque de rappel, avec renvoi au thm
  « satisfiabilité d'un ensemble de Horn » de `formes-normales.ts`.
- resolution, ex « trois façons de voir la même chose » : la phrase qui disait le lemme 10.8 sans le prouver renvoie
  au nouveau théorème ; elle rattache aussi l'exemple au raisonnement par cas de `consequence.ts` (fil rouge des cinq
  clauses : mêmes clauses, même ordre p, q, r, même arbre à sept feuilles dans les trois chapitres).
- resolution, ex « lire la réfutation dans l'arbre » : renvoi à `arbres.ts`, qui construit l'arbre ; ex « le
  cambriolage » : renvoi à `formalisation.ts` (P3), dont il met en clauses les six règles.
- sequents, carte « Interpolation de Craig » : ne redit plus le théorème de `consequence.ts`.
- sequents, histoire « Gentzen, 1934-1935 » : NJ et NK ramenés à un renvoi vers `deduction-naturelle.ts` (histoire
  « Jaśkowski, Gentzen, Fitch »), comme P4 le signalait.
- axiomatique : le sens intuitif du modus ponens n'est pas redit (renvoi à la carte →E de `deduction-naturelle.ts`).

Doublons repérés avec d'autres modules (renvoi ajouté de mon côté ; à traiter) :

- axiomatique, « Hilbert contre déduction naturelle » (cartes « Système de Hilbert », « Déduction naturelle », « Le
  pont ») et `metatheorie/systemes.ts` (« Forces et faiblesses », thm « Hilbert et déduction naturelle prouvent la même
  chose ») : renvoi dans la carte « Le pont ».
- sequents, « Les séquents face aux autres méthodes » (cartes arbres, déduction naturelle, résolution) et
  `metatheorie/systemes.ts` (« Séquents, arbres, résolution ») : renvoi à la fin de l'ex « une même formule, plusieurs
  systèmes ».
- sequents, carte « Cohérence » et `metatheorie/systemes.ts` (« Cohérence du calcul des séquents », déjà noté par M1) :
  renvoi ajouté de mon côté.
- sequents, rem « Éliminer la coupure… » (principe des tiroirs), `resolution.ts` (rem Haken) et
  `metatheorie/systemes.ts` (« La longueur des preuves ») : renvoi ajouté ; la rem, qui fermait la section, est
  replacée juste après le Hauptsatz.
- axiomatique, déf. « système formel » et `metatheorie/metalangage.ts` (« Qu'est-ce qu'un système formel ? ») :
  renvoi (dans l'ex de l'image, vers MIU).
- axiomatique, histoire « Port-Royal : conclure sous condition » et `syllogistique/composes.ts` (« Les syllogismes
  hypothétiques de la tradition », même exemple de la Lune) : renvoi ajouté.
- axiomatique, « Correction et complétude » et `metatheorie/correction.ts`, `completude.ts` : renvoi précisé.

## Erreurs du site corrigées

- resolution : « la nouveauté ici est qu'une clause est vue comme un ensemble » était inexact (`formes-normales.ts`
  le fait déjà) ; supprimé avec la réduction.
- sequents, histoire de Gentzen : « il ne conserve ces derniers que pour… » (le calcul des séquents) était obscur ;
  reformulé : c'est pour énoncer et prouver le Hauptsatz qu'il introduit LK et LJ.
- Aucune autre erreur trouvée. La seule référence nouvelle, Chandra, Kozen et Stockmeyer (« Alternation »,
  *Journal of the ACM*, 1981), a été vérifiée par une recherche web.

## Chiffres

- Sections : aucune nouvelle ; 2 intertitres (sequents « Lire un interpolant dans une preuve sans coupure » ;
  resolution « Dans l'autre sens : d'une réfutation à un arbre fermé »). Blocs ajoutés : 4 dans `axiomatique.ts`,
  9 dans `sequents.ts`, 9 dans `resolution.ts`, plus des alinéas (déf. « système formel », deux théorèmes dérivés,
  séparation, « À retenir »). Dans `resolution.ts`, deux définitions fondues en un paragraphe de rappel, un
  théorème réduit à une remarque, deux cartes fondues en une, une carte raccourcie.
- Notions : 3 ajoutées (`completude-recurrence`, `interpolant` dans sequents ; `non-redondante` dans resolution),
  chacune avec au moins deux exercices.
- Exercices : 29 ajoutés. `axiomatique.ts` 53 → 59, `sequents.ts` 58 → 72, `resolution.ts` 73 → 82. Dont 11 à clé
  calculée (6 séquents, 2 résolutions, 1 statut, 1 validité, 1 déduction), 4 à réponse numérique, 14 QCM ou
  vrai-faux. Tous les séquents ajoutés ont été vérifiés avec le prouveur du moteur (valides, sauf s62, qui doit
  donner un contre-exemple).
- Tests : `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement. `test-logique-symboles` :
  237 symboles, 0 erreur. `test-logique-contenu` (dernier passage) : 315 chapitres, 15 101 exercices, 0 erreur,
  0 avertissement (un passage précédent montrait une erreur dans `metatheorie/incompletude`, corrigée depuis par son
  intégrateur).

## Reste à faire (hors de mon périmètre)

- Vérifier l'attribution possible de la carte « Un axiome pour chaque règle » à Hilbert et Bernays (1934).
- Les doublons entre modules listés plus haut (surtout `metatheorie/systemes.ts`).
- `carte.ts` : les résumés de `sequents` et `resolution` pourraient citer l'interpolation et les réfutations non
  redondantes (je n'étais pas autorisé à modifier la carte).
