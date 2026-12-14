# Intégration LOGIQUE-3 : groupe M2 (module `metatheorie`)

Fichiers : `completude.ts`, `compacite.ts`, `lowenheim-skolem.ts`, `decidabilite.ts`. Aucun autre fichier modifié
(ni `index.ts`, ni `carte.ts`).

## Manques

### Matrice (section « ### metatheorie », et ligne p. 57 classée en « second-ordre »)

- [A-metaphysique-voc-1 p. 42] « complet = nécessaire et suffisant » (erreur de source) : déjà présent, sans l'erreur
  (completude, section « Ce que la complétude ne dit pas », point 2 ; metalangage, déf. « théorie, théorie complète ») ;
  les axiomes d'exemple (« le tout contient plus que la partie ») : renvoi (ensembles, M1, rem « deux sens de « plus
  grand » »).
- [L-logique-livre-complet-190-1 p. 57] dimension d'un espace vectoriel non définissable ; « local / global » :
  ajouté (compacite, section « La finitude n'est pas exprimable » : carte « La dimension d'un espace vectoriel », avec
  la preuve par compacité dans un langage à deux sortes, et la remarque sur le langage à une sorte où K ≡ K²) ; la
  formule « local / global » en rappel d'une ligne avec renvoi (predicats/pourquoi.ts, rem « le local et le global »,
  rédigée par Q1) ; exercice c65.
- [L-logique-livre-complet-190-2 p. 118] « un nouveau langage à chaque étape, donc de nouvelles formules » : ajouté
  (completude, section « La preuve de Henkin au premier ordre », rem « pourquoi une suite de langages ? », avec la
  raison pour laquelle toute phrase de Lω a son témoin).
- [190-2 p. 120] Ex. 4 (T complète ⇔ T ∪ {Q} cohérente ⇒ T ⊢ Q) : déjà présent, transposé (completude, exercice cp39).
- [190-2 p. 121] Ex. 8 (∃xP, ∃x¬P, aucun terme clos, deux témoins distincts) : déjà présent, transposé (exercice cp44) ;
  complété par l'exemple « les cinq étapes sur un petit exemple » (section Henkin) et l'exercice cp60.
- [190-2 p. 121] Ex. 9 (T ⊬ ∀xP ⇒ un témoin c avec T ⊢ ¬P(c)) : déjà présent (lemme de vérité, cas ∀ ; exercice cp45) ;
  la forme générale est dans la nouvelle rem « vocabulaire : « ω-complet » ».
- [190-2 p. 120-121, fiche] Ex. 7 (Lindenbaum chiffré) : ajouté (completude, section « Ensembles maximalement
  cohérents », ex « la construction à la main », avec la dépendance à l'énumération) ; exercice cp57.
- [190-2 p. 125] Gödel précurseur de la calculabilité : renvoi (M3 l'a développé dans codage, section « L'idée :
  l'arithmétique se regarde dans le miroir ») ; ajouté dans decidabilite, histoire « le rêve de Hilbert », une phrase de
  rappel et le fait neuf (1934, fonctions récursives générales sur une suggestion d'Herbrand).
- [L-logique-premier-ordre-3 p. 247] d-consistance (Heil) : ajouté (completude, déf. « système adéquat » : d-consistant
  contre consistant au sens sémantique, « tout ensemble d-consistant est consistant ») ; exercice cp55.
- [premier-ordre-3 p. 249] ω-complétude au sens de Heil : ajouté (completude, étape 2, rem « vocabulaire :
  « ω-complet » » : propriété des témoins, cas ∃ et ∀ pour un ensemble maximal, mise en garde contre l'ω-complétude de
  Tarski et l'ω-cohérence, renvoi à incompletude) ; exercice cp56. L'erreur de Heil (« pour une certaine constante »
  omis) n'est pas reprise.
- [premier-ordre-3 p. 249] Mates : ajouté (completude, histoire « d'où vient ce théorème », sans les pages).
- [L-logique-premier-ordre-2 p. 140] Hunter, Kleene, Teller : ajouté (même paragraphe de références, une phrase ;
  titres et dates vérifiés).
- [A-esprit-1 p. 18-20] machine de Turing selon Vignaux (demande du coordinateur) : la présentation concrète existait
  (ruban, tête, table, exemple « ajoute 1 ») ; ajouté l'état du ruban à chaque pas (carte « Sur l'entrée 11 ») et une
  rem « d'autres mots pour la même machine » (bloc logique, bloc de conduite, adresses D, G, N).

### Plancher

- Craig au premier ordre : ajouté (compacite, nouvelle section « Interpolation et définissabilité : Craig, Robinson,
  Beth » : énoncé, cas de l'identité, deux idées de preuve, exemple pas à pas, piège, histoire) ; renvois au cas
  propositionnel (propositionnelle/consequence.ts, section « Les propriétés de ⊨ ») et à la méthode de Maehara
  (propositionnelle/sequents.ts, section « La coupure et son élimination »), sans les répéter.
- Beth : ajouté (même section : définitions implicite et explicite, théorème avec preuve par Craig, exemple de
  l'inverse dans un groupe, piège sur la parité) ; renvoi à la méthode de Padoa (predicats/theories.ts, section
  « Définir dans une structure »).
- Consistance de Robinson : ajouté (même section : énoncé général et forme classique, preuve par Craig, preuve directe
  esquissée, piège où l'identité fait échouer l'hypothèse).
- Théorème de Church : déjà présent (decidabilite, thm « Théorème de Church et Turing (1936) », preuve par réduction de
  l'arrêt) ; renvoi ajouté vers predicats/arbres.ts (section « Branches infinies et indécidabilité »), où il est annoncé.
- Ehrenfeucht-Fraïssé : ajouté (lowenheim-skolem, nouvelle section « Les jeux d'Ehrenfeucht-Fraïssé ») ; renvois depuis
  compacite (connexité des graphes finis) et depuis Lindström.
- Élimination des quantificateurs, Presburger, corps réels clos : ajouté (decidabilite, section « Des fragments
  décidables », intertitres « L'élimination des quantificateurs » et « Les réels : le théorème de Tarski ») ; renvoi vers
  arithmetique (M3, section « L'arithmétique de Presburger ») pour les axiomes.
- Lindström : déjà présent (lowenheim-skolem) ; enrichi d'un piège « un portrait, pas un verdict » (renvoi à
  second-ordre/debat.ts) et de l'exercice l47.
- Complétude de Gödel-Henkin, compacité, Löwenheim-Skolem ascendant et descendant, paradoxe de Skolem, catégoricité,
  modèles non standard, ultraproduits, Turing, arrêt, Rice : déjà présents.

## Débutants

- **completude** : lecture à voix haute de la complétude forte ; rem « le détecteur de fumée, côté complétude » (rappel
  de l'image de metalangage, et pourquoi la preuve construit un contre-modèle) ; ex « la construction à la main »
  (Lindenbaum) ; ex « l'inconnu qu'on baptise » (le nom neuf) ; rem « pourquoi une suite de langages ? » ; rem sur
  « ω-complet » ; ex « les cinq étapes sur un petit exemple » (toute la preuve de Henkin sur {Fa, ∃x ¬Fx}) ; piège « un
  modèle, pas le modèle voulu » ; « À retenir » complété ; exercices cp55 à cp60 (niveaux 1 à 4).
- **compacite** : ex « une infinité de témoignages » ; lecture de Γ₀ ⊆ Γ ; carte sur la dimension ; piège des modèles
  non standard complété (le mot « fini » que le langage ne sait pas dire) ; pour Craig, Robinson et Beth : intuition,
  exemple de la vie courante (Félix ; deux experts d'un immeuble ; l'équation 2x + 3 = 11), définitions lues, exemples
  pas à pas, trois pièges, histoire, « À retenir » ; exercices c52 à c65 (niveaux 1 à 5, dont c56 et c63 à clé
  calculée).
- **lowenheim-skolem** : ex « un règlement qui ne dit pas combien de joueurs » ; ex « l'île et l'hélicoptère » pour le
  paradoxe de Skolem ; section des jeux complète (photos de foule, jeu, rang, théorème et idée de preuve, partie
  « trois contre quatre » pas à pas, évaluateur, seuil 2ⁿ − 1, parité, modèles finis, aller-retour, piège, histoire,
  « À retenir ») ; piège Lindström ; exercices l38 à l47 (l41 à clé calculée).
- **decidabilite** : ex « trois situations de la vie courante » (dictionnaire, recherche d'un contre-exemple à
  Goldbach, programme qui boucle) ; piège « « indécidable » : deux sens » (qui écarte l'erreur de L-prop-3 p. 38) ; ruban
  montré pas à pas ; élimination des quantificateurs (discriminant lu à voix haute, définition, réduction au cas ∃
  devant une conjonction, exemple DLO pas à pas, piège, Presburger et congruences, Tarski et ses conséquences, histoire) ;
  « À retenir » complété ; exercices d72 à d80 (d76 à clé calculée).

## Répétitions

Réduites :

- completude, déf. « cohérent, satisfiable, adéquat » (signalée par M1) : réduite à un rappel d'une ligne avec renvoi
  (metalangage, section « Les deux conséquences : ⊢ et ⊨ ») ; restent « adéquat » et le vocabulaire de Heil, neufs. La
  phrase « correction : satisfiable ⇒ cohérent ; complétude : cohérent ⇒ satisfiable », dite deux fois dans le chapitre,
  n'est plus que dans la rem qui suit le théorème d'existence d'un modèle.
- decidabilite, histoire : Gödel précurseur réduit à un rappel avec renvoi à codage (M3).
- decidabilite, cartes « Les réels sans l'entier » et « Une méthode… » : réduites, puisque Tarski et la méthode sont
  maintenant exposés (renommées « Les rationnels, non les réels » et « Deux voies vers la décision »).

Doublons avec d'autres modules (non modifiés ; renvoi ajouté de mon côté) :

- propositionnelle/arbres.ts, section « L'arbre des valuations », thm « arbre fermé fini et compacité » = compacite,
  thm « Compacité propositionnelle, preuve par l'arbre sémantique » (même preuve par König). La preuve est gardée en
  métathéorie ; le chapitre propositionnel pourrait garder l'énoncé et l'exemple, avec renvoi.
- predicats/theories.ts, section « Théories complètes et catégoriques », thm « complète et axiomatisée effectivement,
  donc décidable » (avec preuve) = decidabilite, thm « Complétude et décidabilité d'une théorie ».
- predicats/theories.ts, section « Les modèles non standard » (modèle non standard de PA) ≈ compacite, section
  « Modèles non standard de l'arithmétique » (version forte, Th(ℕ)) : complémentaires, renvoi qui dit la différence.
- predicats/arbres.ts, histoire « le problème de la décision » ≈ decidabilite, histoire « le rêve de Hilbert ».
- predicats/arbres.ts, section « Correction et complétude » (esquisse, définition d'« arbre systématique ») : la preuve
  complète reste dans completude (avis du coordinateur) ; vérifié qu'elle n'est pas recopiée ; renvoi ajouté vers
  « Branches achevées et contre-modèles ».
- predicats/lois.ts et predicats/arbres.ts, fragments décidables : présentation complète gardée dans decidabilite,
  énoncés harmonisés, renvoi vers lois.ts (section « La forme prénexe ») pour l'échange des préfixes.

## Erreurs du site corrigées

- completude, déf. « cohérent, satisfiable, adéquat » : « [la complétude] s'énonce aussi : Γ ⊢ φ si et seulement si
  Γ ∪ {¬φ} est incohérent » ; c'est une équivalence syntaxique (réduction à l'absurde), pas la complétude : retirée.
- completude, exercice cp36 : « Selon la complétude, Γ ⊢ φ équivaut à… » corrigé en « Dans un système classique… »,
  explications reprises.
- decidabilite, cartes « Classes décidables / indécidables » : le problème n'était pas précisé dans un chapitre consacré
  à la validité. ∀∃∀ rend la **satisfiabilité** indécidable (pour la validité, c'est ∃∀∃) ; la classe de Gödel
  ∃*∀∀∃* n'est décidable que **sans identité** (Goldfarb, 1984) : précisé (point soulevé par Q4).

## Chiffres

- Sections : +2 (compacite « Interpolation et définissabilité : Craig, Robinson, Beth », 9 sections au lieu de 8 ;
  lowenheim-skolem « Les jeux d'Ehrenfeucht-Fraïssé », 7) ; 2 intertitres dans decidabilite.
- Notions : +6 (compacite : `craig`, `robinson-jointe`, `beth` ; lowenheim-skolem : `rang`, `jeux` ; decidabilite :
  `elimination`) ; 2 renommées dans completude (`temoins`, `vocabulaire-completude`). Chaque nouvelle notion a de 3 à
  7 exercices.
- Exercices : +39 (completude 53 → 59 ; compacite 51 → 65 ; lowenheim-skolem 37 → 47 ; decidabilite 50 → 59), dont
  4 à clé calculée (c56, c63, l41, d76) et 3 numériques (l39, l40, l44).
- Tests : `test-logique-chapitre` sur les quatre chapitres : 0 erreur, 0 avertissement. `test-logique-contenu` :
  315 chapitres, 15 145 exercices, 0 erreur, 0 avertissement. `test-logique-symboles` : 237 symboles, 0 erreur.
- Vérifications : seuil 2ⁿ − 1 des jeux sur les ordres finis recalculé par force brute (n ≤ 3, longueurs ≤ 11) ;
  recherches web pour Robinson (1956), McMillan (2003), Hunter (1971), Teller (1989) ; date de Fraïssé adoucie (« au
  début des années 1950 ») ; statut de la conjecture de Goldbach non affirmé.

## Reste à faire

- `carte.ts` (non autorisé) : les résumés de compacite, lowenheim-skolem et decidabilite pourraient annoncer Craig,
  Robinson, Beth, les jeux d'Ehrenfeucht-Fraïssé et l'élimination des quantificateurs (les résumés des chapitres sont à
  jour).
- Les doublons inter-modules listés plus haut.
