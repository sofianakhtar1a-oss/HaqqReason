# INT-P4 — module `propositionnelle` : formes-normales, arbres, deduction-naturelle

Fichiers modifiés : `src/lib/logique-formelle/contenu/propositionnelle/formes-normales.ts`, `arbres.ts`,
`deduction-naturelle.ts`. Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`).

Suivi des consignes du coordinateur reçues en cours de route : la double négation de la langue et la maxime
« le faux implique n'importe quoi » (traitées par P1 dans `connecteurs.ts`), les trois étages minimal,
intuitionniste et classique et la loi de Peirce (traités par M1 dans `metatheorie/systemes.ts` et déjà dans
`intuitionniste/deduction.ts`) sont des **renvois** en une phrase, sans redéveloppement. Les lignes des fiches
L-prop-1 et L-prop-3 qui me visent sont traitées.

## Manques

### deduction-naturelle.ts

- [L-logique-complet-740-pages-2 p. 261] douze arguments de base : ajouté en partie, transposé (exercices d66
  $p → (p ∧ ¬p) ⊢ ¬p$, d67 $p ∧ q ⊢ p ↔ q$, d69 $¬p → q, p → r ⊢ q ∨ r$) ; les autres déjà présents (d7, d20,
  d58, preuve de la transitivité de ↔ dans « Les règles… »).
- [740-2 p. 286] but « répété » après IP : déjà présent (§ « Stratégies pour trouver une preuve », carte « Le
  sous-but d'une preuve indirecte »).
- [740-2 p. 290-292] exercices de stratégie : déjà présents pour la plupart (d8, d23, d25 Peirce, d26, d27,
  d35, d53, d55, d60) ; ajouté d71 $¬(p ∧ ¬q) ⊢ p → q$ (RAA dans une preuve conditionnelle).
- [740-2 p. 296] double négation du français (« pas pas heureux ») : renvoi (§ « La négation et l'absurde »,
  paragraphe après ¬¬E, une phrase vers `connecteurs.ts` § « Bien nier : négation, contraire et forme
  négative ») ; l'ancienne mention de la litote est remplacée par ce renvoi.
- [740-2 p. 300-303] justifications effacées et quatre arguments : déjà présent (q42 « preuve sans ses
  justifications » ; d54, d56) ; ajouté d68 $(p ∨ q) ∧ (r ∨ s), q → s, ¬s ⊢ p ∧ r$ (transposé).
- [740-2 p. 308-310] théorèmes, interdérivabilité, monotonie (D), non-interdérivabilité (E) : déjà présent
  (d12, d16, d20, d24, d25, d61, d65 ; q32-q33 pour D ; cartes « Prouver, et prouver qu'on ne peut pas
  prouver » pour E) ; ajouté d70 $⊢ p ↔ (p ∨ (q ∧ ¬q))$.
- [L-logique-complet-max-2 p. 135, 164, 167] maxime « le faux implique n'importe quoi » : renvoi (piège
  renommé « ⊥E demande une contradiction déjà dérivée » : une phrase vers `connecteurs.ts` § « « Si… alors »
  contre « donc » » ; seule la partie propre à la déduction naturelle est gardée : sens démonstratif, ⊥E
  exige une ligne qui est $⊥$).
- [max-2 p. 164] citation de Gentzen sur ⊥E : écarté (formule non vérifiable par une recherche web ; la mise
  en garde suffit).
- [max-2 p. 162] décharge (plusieurs fois, jamais, en partie) : déjà présent (§ « Arbre de Gentzen… », rem
  « décharger : plusieurs fois, jamais, en partie » ; d41, d42) ; ajouté la définition « ouverte /
  déchargée » (§ « Hypothèses, sous-preuves et portée ») et d67 (hypothèse qui ne sert pas).
- [max-2 p. 163-164] axiomes de Hilbert-Ackermann face aux règles de Gentzen : renvoi (relève
  d'`axiomatique.ts`, P5 ; les règles de Gentzen sont déjà dans ce chapitre).
- [L-logique-premier-ordre-1 p. 87] trouver une dérivation est une tâche perceptive : déjà présent (§
  « Stratégies… », « plus perceptive qu'intellectuelle »).
- [premier-ordre-2 p. 102] PC pour une ligne intermédiaire : déjà présent (§ « Stratégies… », carte « Un
  lemme conditionnel » ; d48, d52).
- [premier-ordre-2 p. 103] preuve indirecte de l'enquêteur : déjà présent (§ « La négation et l'absurde »,
  ex « ¬I dans une enquête »).
- [premier-ordre-2 p. 123-124] ruse DC + Taut : ajouté (§ « Les règles dérivées », rem « DC, puis Taut : la
  ruse des manuels sans Dil » ; q61). L'exemple « deux PC puis dilemme » existait déjà, transposé (d52).
- [premier-ordre-2 p. 132] théorème contre vérité de fait (Pythagore) : déjà présent dans `axiomatique.ts`
  (ex « un théorème n'est pas une application ») ; renvoi ajouté (§ « Théorèmes, interdérivabilité… », une
  ligne $p ∨ ¬p$ / $p$) ; q60.
- [premier-ordre-2 p. 139] « induction mathématique ≠ raisonnement inductif » : ajouté (§ « L'idée : raisonner
  comme on raisonne », piège « « par récurrence » : une induction qui n'a rien d'inductif », appuyé sur la
  preuve de correction ; nouvelle notion `recurrence` ; q58, q59).
- [L-so-1 p. 5] loi de Peirce et étages minimal / intuitionniste / classique : renvoi (§ « Arbre de Gentzen…
  », un paragraphe vers `metatheorie/systemes.ts` et `intuitionniste/deduction.ts`) ; ajouté l'exercice d72,
  une preuve en logique minimale (`intuitionniste` + `interdites: ["botE"]`) ; la loi de Peirce était déjà
  là (d25, carte « Exigent RAA »).
- [L-prop-3 p. 43] règle dérivée : ajouté (déf. « règle dérivée » : analogie « de x = y, tirer 2x = 2y »
  appliquée deux fois). La définition générale relève de `metatheorie/systemes.ts`.

### formes-normales.ts

- [L-prop-2 p. 14] famille ISAₙ (OBDD exponentiels sans supposer P ≠ NP) : ajouté (§ « Une forme canonique
  par partage », après le piège « le ROBDD dépend de l'ordre », rem « des formules courtes dont tout
  diagramme ordonné est énorme », avec Bryant 1991 pour la multiplication ; n79, n80).
- [L-prop-1 p. 62-63] cohérence d'une FND avec une clause : ajouté (§ « FND et FNC : existence et formes
  canoniques », intertitre « Trois tests rapides sur une FND » : thm satisfiabilité / cohérence avec une
  clause / conséquence d'une clause, preuve, ex). Les exercices n41-n44 avaient une notion sans cours : ils
  ont maintenant leur texte ; ajouté n77, n78 (validité calculée).
- [L-prop-1 p. 64-65] exercice FND à quatre questions : déjà présent (n42, même formule) ; les questions de
  cohérence sont reprises dans l'exemple du cours, sur une autre formule.
- [L-prop-1 p. 123] FND d'une formule insatisfiable = disjonction vide = ⊥ : déjà présent (§ « FND et FNC… »,
  « Les deux formes canoniques ont chacune un cas limite »).
- [L-prop-1 p. 128-145] FND d'une formule à quatre lettres : ajouté, transposé (§ « Obtenir une forme normale
  par transformations », ex « de bout en bout, sur une formule à quatre lettres », avec FND, FNC et table de
  contrôle ; n75, n76).

### arbres.ts

- [L-prop-2 p. 8] arbre sémantique fermé des cinq clauses : déjà présent (l'ex « un arbre fermé, pas à pas »
  porte exactement ce même ensemble ; la matrice se trompait). Le fil rouge est rendu explicite : renvoi vers
  `consequence.ts` dans l'exemple, ex « les mêmes cinq clauses, dans un arbre de réfutation » (dix feuilles
  fermées contre sept), rem « le fil rouge des cinq clauses » (vers `resolution.ts`, réfutation et DPLL) ;
  exercice a44 (refutation des cinq clauses).
- [L-prop-1 p. 22] méthode de réduction aux constantes ⊤ ⊥ : renvoi (déjà traitée dans `tables.ts`,
  « Réduction aux constantes et analyse par cas » ; une phrase dans la rem du fil rouge).

### Plancher `propositionnelle`

- FNC/FND, tableaux, Karnaugh / Quine-McCluskey, Tseitin, Horn : présents dans mes chapitres.
- Craig interpolation (« insuffisant ? ») : ne relève pas de mes chapitres (séquents ou métathéorie) ; non
  traité.

## Débutants

### formes-normales.ts (FND, FNC)

- Intuition et exemple de la vie courante : ex « des règles ou des scénarios » (entrée d'un musée : la FNC
  liste des règles, la FND des scénarios gagnants).
- Lecture des symboles : « $¬p$ se lit « non p » » dans la déf. du littéral.
- Exemple travaillé pas à pas : « de bout en bout » (éliminer, pousser, distribuer pour la FND, distribuer pour
  la FNC, nettoyer, vérifier par une table à seize lignes).
- Piège : « trois fautes de débutant » (mauvais connecteur distribué, distribution avant De Morgan, mauvaise
  négation).
- Usage : les tests rapides sur une FND, avec un exemple.
- Exercices : n73 (niv. 1, QCM règles ou scénarios), n74 (2), n75-n78 (3), n79 (4), n80 (5).

### arbres.ts (fermeture, pourquoi c'est une preuve)

- Ex « pourquoi un arbre fermé est une preuve » : l'enquêteur qui élimine tous les scénarios, puis quatre
  étapes (branche = scénario, aucun oubli, branche fermée = scénario impossible, tout fermé = aucun
  contre-exemple = validité), avec renvoi à la preuve en règle.
- Lecture : α « alpha », β « bêta ».
- Exercices : a45 (niv. 2, QCM), a46 (2, vrai-faux), a44 (3, arbre à construire).

### deduction-naturelle.ts

- Chaque règle lue à voix haute : paragraphe « Les noms se lisent en toutes lettres » (I = fabriquer,
  E = se servir) ; intuition ajoutée aux cartes ∧I, ∧E, ∨E, →I, →E, ↔I, ↔E, ¬¬E (∨I, ¬I, ¬E, ⊥E, RAA en
  avaient une).
- Hypothèse ouverte et déchargée : définition des deux mots, ex « une hypothèse, de l'ouverture à la décharge »
  (le train raté, puis l'image de la bulle « imaginons que… », valable pour →I, ¬I et ∨E).
- Erreurs classiques : cartes « Fermer dans le désordre » et « Prendre ∨I à l'envers ».
- Piège sur la récurrence (voir Manques).
- Exercices : q54, q55 (niv. 1) ; q56, q57, q58, q60, d66, d67 (2) ; q59, q61, d68 (3) ; d69, d70, d71, d72 (4).

## Répétitions

Réduites :

- `deduction-naturelle.ts` : double négation de la langue et maxime « le faux implique n'importe quoi »
  ramenées à une phrase de renvoi vers `connecteurs.ts` (P1).
- `deduction-naturelle.ts` : théorème contre vérité de fait ramené à une ligne et un renvoi vers
  `axiomatique.ts`, où l'exemple de Pythagore existait déjà.
- `arbres.ts` : « une valuation partielle falsifie φ » rattachée à « forcée fausse » de `tables.ts` (P2) ; la
  mise en garde qui redisait cette notion est réduite à une ligne.
- `arbres.ts` : l'ancienne remarque sur l'isomorphie avec la résolution est fondue dans la rem du fil rouge.

Doublons repérés dans des fichiers que je ne modifie pas :

- `resolution.ts` § « Des formules aux clauses » (P5) : « la nouveauté ici est qu'une clause est vue comme un
  ensemble » et « deux cas limites à retenir » redisent `formes-normales.ts` (déf. « la forme clausale, vue
  comme un ensemble d'ensembles », piège « l'ensemble vide de clauses n'est pas la clause vide »). À réduire
  côté `resolution.ts` en rappel et renvoi ; la « nouveauté » annoncée n'en est pas une.
- `resolution.ts` cartes « Clause tautologique » et « Clause subsumée » : recoupent `formes-normales.ts`
  « Nettoyer au fur et à mesure » (léger).
- Entre modules : les cartes « Prouvable sans RAA / Exigent RAA » de `deduction-naturelle.ts` et celles de
  `intuitionniste/deduction.ts` (aperçu volontaire, renvoi présent) ; l'histoire « Jaśkowski, Gentzen,
  Fitch » et celle de `sequents.ts` (NJ/NK, léger) ; `argumentation/evaluer.ts` dit aussi, en une phrase, que
  la récurrence est une déduction.

## Erreurs

Aucune erreur trouvée dans mes trois chapitres (dates et attributions contrôlées : Beth, Hintikka, Smullyan,
Jeffrey, Karnaugh, Veitch, Quine-McCluskey, Dowling-Gallier, Goldschlager, Bollig-Wegener, Bryant, Tseitin,
Johansson, Glivenko). Une erreur de la matrice : la ligne [L-prop-2 p. 8] disait l'exemple d'`arbres.ts` fait
sur un autre ensemble ; c'est le même.

## Chiffres

- Sections : aucune nouvelle (`deduction-naturelle.ts` en a déjà 10, `formes-normales.ts` 9) ; 16 blocs
  ajoutés dans les sections existantes (8 dans `formes-normales.ts`, 2 dans `arbres.ts`, 6 dans
  `deduction-naturelle.ts`), plus 2 cartes et 8 intuitions de cartes.
- Notions : 1 ajoutée (`recurrence`, dans `deduction-naturelle.ts`).
- Exercices : 26 ajoutés. `formes-normales.ts` 72 → 80, `arbres.ts` 43 → 46, `deduction-naturelle.ts`
  117 → 132.
- Tests : `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement.
  `test-logique-symboles` : 237 symboles, 0 erreur. `test-logique-contenu` : 313 chapitres, 14 810
  exercices, 1 erreur hors de mes fichiers (`predicats/relations` : la notion « Le couple ordonné en théorie
  des ensembles (Wiener, Kuratowski) » n'a aucun exercice ; travail en cours d'un autre intégrateur). Un
  passage précédent montrait une erreur dans `propositionnelle/formalisation.ts`, corrigée depuis par son
  intégrateur.

## Reste à faire

- P5 : réduire dans `resolution.ts` le rappel sur la forme clausale (voir Répétitions).
- Craig interpolation (plancher) : à placer dans `sequents.ts` ou en métathéorie.
- `predicats/relations` : erreur du test global, à traiter par son intégrateur.
