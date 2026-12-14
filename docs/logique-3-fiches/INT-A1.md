# INT-A1 : rapport d'intégration (module `argumentation`, groupe A1)

Fichiers modifiés : `src/lib/logique-formelle/contenu/argumentation/structure.ts`, `construire.ts`, `schemas.ts`,
`evaluer.ts`. Aucun autre fichier du site touché (ni `index.ts`, ni `carte.ts`).

## Manques

Lignes de la section « ### argumentation » de `docs/LOGIQUE-3-COUVERTURE.md` qui visent mes chapitres, et lignes
PARTIEL des fiches qui les visent sans figurer dans la matrice.

- [A-metaphysique-voc-1 p. 15] « a contrario » : ajouté (`schemas.ts`, section « Les arguments quasi logiques de
  Perelman », rem « l'argument a contrario » : définition, exemple, validité selon que la règle est limitative ou
  indicative, questions critiques, concurrence avec l'analogie, Perelman et Tarello, *mafhūm al-mukhālafa* ; piège
  « a contrario n'est pas « par l'absurde » » ; notion `acontrario` ; exercices g9 à g13). La piste de la fiche (« la
  définition de l'a contrario comme conclusion par l'absurde ») n'est pas reprise : elle lit mal la source, dont la
  définition (« conclure… l'opposé dans les conséquences ») est la définition classique ; le piège sépare les deux.
- [L-argu-1 p. 2] trois tâches du formateur (Micheli) : ajouté (`structure.ts`, section « Une notion, plusieurs
  définitions », histoire « 1958 : la renaissance » : une phrase, tournée vers le lecteur).
- [L-argu-1 p. 9] formule d'Aristote, *Rhétorique* I, 2, 1355b : ajouté (`structure.ts`, rem « une définition par le
  but : téléologique »), avec renvoi à `rhetorique.ts`, où elle figure déjà (histoire « d'un art décrié à une
  discipline »).
- [L-dialectique-aristotenicienne-4 p. 384-385] justification lexicale du mot « instrument » : ajouté (`construire.ts`,
  section « Enquêter d'abord », déf. « instrument : une opération avant d'être un objet », 3ᵉ paragraphe : le sens de
  moyen, exemple transposé, *Cratyle* 388b-c).
- [L-dialectique-aristotenicienne-4 p. 387] justification des quatre instruments (argumenter, c'est comparer) et
  *Topiques* I, 13, 105a25-26 : ajouté (`construire.ts`, même section, paragraphe « Pourquoi ces quatre-là… »).
- [L-dialectique-aristotenicienne-4 p. 390-391] l'exemple de l'amour : ajouté (`construire.ts`, carte « 2. Distinguer
  les sens », reformulé, avec le test des contraires d'Aristote sur « aimer », *Topiques* I, 15).
- [L-dialectique-aristotenicienne-4 p. 396] raison de l'ordre des instruments : ajouté (`construire.ts`, paragraphe
  « Aristote range ces instruments dans l'ordre de leur utilité… » : la racine, les deux monologues évités, la
  définition et sa différence dernière, la préférence de l'attaquant pour les différences, renvoi à l'asymétrie de la
  preuve de `syllogistique/dialectique.ts`).
- [L-dialectique-hall-open-scienc-1 p. 44, n. 93] exponibles de Port-Royal : renvoi (`structure.ts`, section 1, rem
  « une phrase, plusieurs prémisses », vers `syllogistique/propositions.ts`, rem « Exclusives et exceptives, les
  « exponibles » »), avec ce qui manquait au module : leur usage pour reconstruire un argument.
- [L-dialectique-hall-open-scienc-2 p. 75] méthode heuristique de Habermas (« Le Président est malade ») : ajouté
  (`construire.ts`, section « De la question à la thèse », ex « repérer une prétention : de combien de façons peut-on
  dire non ? », exemple transposé) ; renvoi à `philosophie/langage/actes-implicature.ts` (« Pragmatique formelle »).
- [L-dialectique-hall-open-scienc-2 p. 84] non-contradiction et déductibilité : déjà présent (`structure.ts`, argument
  d'inclusion) ; renvoi ajouté vers « Saccheri et l'indépendance de deux propositions » (`syllogistique/modernes.ts`).
  Le lien manquant dans `justifier.ts` relève d'A2.
- [L-dialectique-hall-open-scienc-5 p. 350-352] critère de préférence appliqué à la reconstruction (*A*'' meilleure que
  *A*') et distinction avec la démonstration dialectique : ajouté (`construire.ts`, section « Exposer par
  comparaison », déf. « choisir entre deux reconstructions » et ex « deux versions du « livre de 1950 » » ; notion
  `reconstruction`) ; renvoi à `philosophie/sciences/progres-dialectique.ts` (Mittelstraß).
- [L-dialectique-hall-open-scienc-5 p. 349-350] des positions plutôt que des auteurs : ajouté (`construire.ts`, même
  section, paragraphe après « Dire de qui l'on parle », avec le cas de Popper et du critère de l'absence d'objection).
- [L-dialectique-hall-open-scienc-5 p. 338-339] la maxime « il ne faut pas tuer » et l'infinité des rivales : ajouté
  (`construire.ts`, piège « l'impasse du nombre infini de rivales »).
- [L-dialectique-hall-open-scienc-5 p. 329] critique de Bouvier : écarté (polémique savante de détail ; l'objection de
  Sfez, présente, reçoit la même réponse).
- [L-argu-1 p. 6] les cinq catégories du premier groupe de Walton et les « chaînes qui relient des règles à des cas » :
  déjà présent (`schemas.ts`, cartes « Le raisonnement (5) » et « Les règles appliquées aux cas (4) »), vérifié ; la
  carte voisine, fausse, est corrigée (voir Erreurs).
- [A-islam-1 p-0006 à p-0007, p-0014, p-0023 à p-0024, p-0026] argument d'ignorance et principe d'Ibn Taymiyya et
  d'Ibn al-Qayyim (l'absence de preuve vaut preuve d'absence quand la preuve est nécessairement liée à la chose,
  *lāzim*) : renvoi (`schemas.ts`, fiche « L'ignorance (quand l'absence de preuve compte) », une phrase, puis renvoi au
  chapitre « Méthodes analytiques et pensée islamique : kalām et falsafa relus » du domaine « Philosophie
  analytique »). Ce chapitre n'existe pas encore dans le dépôt : le renvoi porte sur son titre de carte.
- [L-dialectique-hall-open-scienc-6 p. 391, n. 735] Hempel 1943 et la confirmation : précisé dans `evaluer.ts`
  (déf. « projection faible » : « syntaxique » expliqué) avec renvoi à « Induction, abduction, confirmation et
  probabilité » ; la formule de Goodman relève de ce chapitre de philosophie.

Plancher (`### Plancher : argumentation`), vérifié pour mes chapitres :

- Toulmin : déjà présent (`structure.ts`, sections « Le garant et le modèle de Toulmin » et « La déduction est-elle
  toute la logique ? »).
- Pragma-dialectique : déjà présent (`structure.ts`, définition de van Eemeren ; `schemas.ts`, les trois familles) ;
  renvoi ajouté vers les quatre stades et les dix règles (`dialogue.ts`, section « Les règles de la discussion critique
  et les sophismes »).
- Walton et les questions critiques : déjà présent (`structure.ts`, section « Les schémas d'arguments de Walton » ;
  `schemas.ts` en entier).
- Perelman : déjà présent (`structure.ts`, définitions ; `schemas.ts`, arguments quasi logiques, familles, valeurs ;
  `construire.ts`, points d'accord et ordre des raisons).

## Débutants

**`structure.ts`** (porte d'entrée du module ; section 1 retitrée « Qu'est-ce qu'un argument ? Premiers pas »).

- Prémisses, conclusion, forme standard (notion `premisses`) : intuition et exemple courant (le parapluie),
  définition (les deux questions qui trouvent conclusion et prémisses), lecture de $∴$ (« donc »), exemple travaillé en
  quatre étapes (la voiture d'occasion, contrôle par « car » et « donc »), rem « une phrase, plusieurs prémisses »,
  « À retenir ». L'ancien paragraphe d'ouverture, qui renvoyait le lecteur à la logique propositionnelle (« on ne revient
  pas dessus »), est réécrit pour venir après ces bases.
- Indicateurs (notion `indicateurs`) : cartes (conclusion, prémisse, prémisse ajoutée, objection, avec le rôle de « or »
  et de « mais »), piège « les indicateurs trompent parfois » (« donc » d'insistance, « parce que » explicatif,
  conditionnel seul, question rhétorique, absence d'indicateur).
- Évaluer un argument : exemple « les trois questions, pas à pas » (un bon argument non valide ; la suffisance relative
  à l'enjeu).
- Raisons liées et convergentes : image (amarres et échelle), exemple travaillé du test du retrait (un cas convergent,
  un cas lié), piège « le mot « et » ne décide pas », renvoi au dessin des structures (`construire.ts`), « À retenir ».
- Schémas et questions critiques : image (le moule et la liste de contrôle du pilote).
- Exercices s70 à s84 (15, niveaux 1 à 5 : QCM, vrai-faux, nombres, une formalisation calculée).

**`construire.ts`**

- Prétentions : exemple de la méthode des refus (vérité, sincérité, norme, intelligibilité) ; exercices c53, c54.
- Les quatre instruments (notion `instruments`) : pourquoi ces quatre, pourquoi cet ordre, l'exemple d'« aimer » et son
  test, « À retenir » ; exercices c55 à c58, c63.
- Reconstruction (notion `reconstruction`) : positions et auteurs, définition, exemple travaillé (deux versions du
  « livre de 1950 »), « À retenir » ; exercices c59 à c61, c64. Rivales : la maxime morale ; exercice c62.
- Lecture de $∨$ et de $→$ dans la légende du dilemme de l'exposé.

**`schemas.ts`** : l'a contrario reçoit définition, exemple, analyse de validité en $p$ et $q$, questions critiques,
piège et cinq exercices (deux validités calculées).

**`evaluer.ts`** : le *modus ponens* se lit à voix haute dans la légende du premier argument ; « syntaxique » expliqué.

## Répétitions

Réduites (rappel d'une ligne et renvoi) :

- `structure.ts`, déf. « interaction argumentative et question argumentative » : même explication que `dialogue.ts`
  (déf. « situation argumentative (Plantin) ») ; réduite.
- `structure.ts`, cartes « Conséquences pratiques », « Signe », « Exemple » : mêmes questions critiques que les fiches
  de `schemas.ts` ; remplacées par une ligne de renvoi (`schemas.ts` annonçait d'ailleurs « trois schémas en
  raccourci »).
- `schemas.ts`, critique des transmetteurs (*ʿilm al-rijāl*) : répétait l'exemple plus complet d'`evaluer.ts` ; réduite.
- `schemas.ts`, transmission des lieux par Cicéron et Boèce : renvoi à l'histoire de `construire.ts`.
- `schemas.ts`, pente glissante : renvoi à « Les chaînes : le produit des probabilités » (`evaluer.ts`).
- `schemas.ts`, « Construire : choisir le schéma selon la question » : présenté comme complément de « Les types
  d'appui » (`construire.ts`), sans redite.
- `evaluer.ts`, ex « le précédent et la différence décisive » : redisait la fiche « Le précédent » de `schemas.ts` ;
  réduit.
- `evaluer.ts`, carte « La monotonie, ou son absence » : l'exemple du manchot y figurait deux fois dans le chapitre ;
  réduite à un renvoi vers la section « Défaisabilité, présomption, preuve et pesée ».
- `evaluer.ts`, carte « L'absence de preuve est un indice » : renvoi à la fiche de `schemas.ts`.
- Le nouvel exemple de `structure.ts` sur les trois critères montre un bon argument, pour ne pas doubler l'exemple
  « embaucher ? » d'`evaluer.ts` (un argument insuffisant).

Doublons repérés hors de mes fichiers (à traiter par leur intégrateur) :

- Neptune et Vulcain : racontés en entier dans `evaluer.ts` (ex « Neptune réussit, Vulcain échoue ») et dans
  `sophismes.ts` (A2, autour de la l. 603). Garder `evaluer.ts`.
- Mercier et Sperber : version complète dans `construire.ts` (piège « chercher des raisons pour la conclusion qu'on a
  déjà ») ; reprise dans `sophismes.ts` (A2, l. 110).
- Les trois familles de Perelman et la règle de justice : détail dans `schemas.ts` ; carte, exemple « Léa et Maxime » et
  piège « les quasi logiques ne sont pas des preuves » dans `rhetorique.ts` (A3), qui recoupe la rem « formel ou quasi
  logique ? » de `schemas.ts`.
- Entre modules : la liste des indicateurs de `structure.ts` recoupe la déf. « argument » de
  `propositionnelle/raisonner.ts` (liste courte) ; gardée parce que le premier chapitre du module doit se lire sans
  prérequis, et complétée de ce que `raisonner.ts` n'a pas (pièges, forme standard, méthode). Les quatre instruments :
  usage dans `construire.ts`, théorie dans `syllogistique/dialectique.ts` (renvoi posé). Habermas et *A*''/*A*' :
  versions courtes dans `construire.ts`, complètes dans `actes-implicature.ts` et `progres-dialectique.ts` (renvois
  posés).

## Erreurs du site corrigées

- `schemas.ts`, carte « Walton, Reed et Macagno (2008) » : elle prêtait aux auteurs le regroupement du chapitre (source,
  ressemblance, causes, pratique, règles) et contredisait le paragraphe suivant (trois groupes, treize catégories).
- `schemas.ts` : « une évidence d'absence » (anglicisme) devient « un indice d'absence » (fiche et exercice e27).
- `schemas.ts` : « irruption cutanée » devient « éruption cutanée » (exemple du diagnostic, exercice g4).
- `schemas.ts` : « Alvin Goldman (1999) » devient « Experts: Which Ones Should You Trust? », 2001 (l'article des cinq
  sources d'indices) ; date de Stevenson alignée sur `construire.ts` (1938, puis 1944).
- `schemas.ts`, rem « schéma, garant et questions critiques » : une question critique n'ouvre pas toujours une coupure
  (elle peut préparer une sape ou une réfutation, comme le dit `structure.ts`) ; harmonisé.
- `structure.ts` : « les cadres abstraits du chapitre suivant », « (chapitre suivant) », « chapitres suivants » : le
  chapitre suivant est « Construire un argument » ; remplacés par les titres exacts.

## Chiffres

- Sections ajoutées : 0 (consigne : compléter plutôt que créer ; la section 1 de `structure.ts` est retitrée et
  enrichie). Blocs ajoutés : 24 (16 dans `structure.ts`, 5 dans `construire.ts`, 3 dans `schemas.ts`), sans compter
  les blocs existants complétés.
- Notions ajoutées : 5 (`premisses`, `indicateurs` ; `instruments`, `reconstruction` ; `acontrario`).
- Exercices ajoutés : 32 (`structure.ts` 68 → 83 ; `construire.ts` 52 → 64 ; `schemas.ts` 47 → 52 ; `evaluer.ts` 63).
- Tests : `test-logique-chapitre.mts` sur les quatre chapitres : 0 erreur, 0 avertissement ;
  `test-logique-contenu.mts` : 305 chapitres, 14 324 exercices, 0 erreur, 0 avertissement ;
  `test-logique-symboles.mts` : 237 symboles, 0 erreur.

## Ce qui reste

- Le chapitre analytique « Méthodes analytiques et pensée islamique » n'existe pas encore : il devra développer le
  principe du *lāzim* et poser le renvoi réciproque vers la fiche « L'ignorance » de `schemas.ts`.
- Le résumé du chapitre `structure` dans `carte.ts` (« Le modèle de Toulmin : données, conclusion, garantie,
  réfutation. ») ne dit plus les premiers pas ; je n'étais pas autorisé à modifier `carte.ts`.
- Les doublons signalés dans `sophismes.ts` (A2) et `rhetorique.ts` (A3).
