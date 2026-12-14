# INT-M1 — module `metatheorie` : metalangage, ensembles, systemes, correction

Fichiers modifiés (et eux seuls) : `src/lib/logique-formelle/contenu/metatheorie/metalangage.ts`, `ensembles.ts`,
`systemes.ts`, `correction.ts`. Ni `index.ts` ni `carte.ts` n'ont été touchés.

## Manques

Matrice, section « ### metatheorie », lignes qui visent mes fichiers :

- [A-metaphysique-voc-1 p. 42] axiomatique (« vérités évidentes », « complet = nécessaire et suffisant ») : ajouté
  (metalangage, section « Qu'est-ce qu'un système formel ? », rem « un axiome n'a pas à être évident » ; section
  « Les théorèmes sur un système », déf. « théorie complète » complétée par les trois sens de « complet » et
  « À retenir » ; exercices mt68, mt71). L'erreur de la fiche n'est pas reprise.
- [A-metaphysique-voc-1 p. 42] axiome d'exemple « le tout contient plus que la partie » : ajouté (ensembles, section
  « Équipotence et cardinal », piège « « le tout est plus grand que la partie » : deux sens de « plus grand » »,
  avec Galilée 1638 et renvois vers « Les cinq arts » (manṭiq) et « Nécessaire, possible, cause et Dieu comme Être
  nécessaire » (taṭbīq) ; exercices en50, en51).
- [A-metaphysique-voc-1 p. 42] axiome d'exemple « quelque chose ne peut provenir de rien » : écarté (principe
  métaphysique, sans contenu métathéorique ; traité dans `philosophie/nature/creation-du-monde.ts`).
- [A-metaphysique-voc-1 p. 97] « axiomes » de l'in extenso (∞ unique, ±x = ∞) confrontés à l'arithmétique des
  cardinaux : ajouté (ensembles, section « Ensembles dénombrables », intertitre « Calculer avec ℵ₀ » : hôtel de
  Hilbert, déf. somme et produit de cardinaux, thm « L'arithmétique de ℵ₀ », rem sur le cas général avec le choix,
  piège « ni soustraction, ni infini unique » ; exercices en47, en48, en49, en52). L'erreur de la fiche (p. 5 et
  p. 97) n'est pas reprise ; la fiche disait « ℵ₀ − n n'est pas défini », formulation inexacte : retirer un nombre
  fini d'éléments laisse ℵ₀, c'est ℵ₀ − ℵ₀ qui n'a pas de valeur (c'est ce que dit le site).
- [L-logique-complet-max-1 p. 102-103] dialectique syntaxe/sémantique : déjà présent (metalangage, section
  « Syntaxe et sémantique », ex « une règle justifiée par le sens… », avec le lemme d'Euclide) ; les deux exemples
  manquants sont destinés à `predicats/langage.ts` (groupe P).
- [L-logique-complet-max-2 p. 185] Bourbaki : déjà présent (`predicats/pourquoi.ts`, carte « Bourbaki (1939-1954) ») ;
  renvoi ajouté (ensembles, section « Pourquoi des ensembles… », histoire « d'un monde d'objets divers… »).
- [L-logique-livre-complet-190-1 p. 110] Ex. 1, Γ ⊢ P et P ⊢ Q donnent Γ ⊢ Q (recollement, puis correction +
  complétude) : propriété déjà présente (metalangage, thm « Propriétés structurelles », coupure) ; exercices ajoutés
  (mt69 recollement, mt70 voie sémantique). Ex. 2 (symétrique + transitive ⇏ réflexive) : laissé à
  `predicats/relations.ts` (groupe P), comme le prévoit la matrice.
- [L-logique-livre-complet-190-2 p. 138] axiome du choix : ajouté (ensembles, section « L'axiome du choix » : (6)
  théorème de Krull dans les équivalents, Krull 1929 et Hodges 1979 ; cartes « Des parties de ℝ sans longueur
  (Vitali) » avec Solovay 1970, et « Prolonger une forme linéaire (Hahn-Banach) » : Zorn en général, rien dans le
  cas séparable, découle du lemme de l'ultrafiltre et n'équivaut pas au choix ; exercices en63, en64). L'erreur de
  la fiche (indépendance sans « si ZF est cohérente ») est corrigée dans l'« À retenir » de la section.
- [L-logique-livre-complet-190-2 p. 146] paradoxe du barbier : le raisonnement était déjà présent
  (`predicats/deduction.ts`, section « Théorèmes classiques ») ; ajouté (ensembles, section « Le théorème de
  Cantor », piège « le barbier n'est pas un paradoxe » : pourquoi le barbier est une simple non-existence et Russell
  la ruine d'un principe ; renvois vers ce chapitre et vers « Les paradoxes des ensembles » ; exercice en54).
- [L-logique-livre-complet-190-2 p. 157-158] liste des axiomes de Hilbert du premier ordre : déjà présent
  (correction, section « La correction du système de Hilbert », liste Q1, Q2, E1, E2, MP, Gen) ; enrichi (lecture
  de chaque axiome, condition « y libre pour x » de E2) ; renvoi ajouté dans systemes (section « Traductions et
  équivalence », rem « au premier ordre ») ; exercices co41, co42.
- [L-logique-premier-ordre-2 p. 140] Hunter, Kleene, Teller : déjà présent (metalangage, section « Les théorèmes sur
  un système », rem « pour aller plus loin »).
- Les autres lignes de la section (completude, codage, arithmetique, incompletude, decidabilite) relèvent de M2 et
  M3.

Lignes d'autres sections qui citent mes fichiers :

- [L-logique-complet-740-pages-1 p. 130-132] lecture de « ¬A » par concaténation, guillemets : P1 a ajouté
  l'explication complète dans `propositionnelle/langage.ts` (section « Des phrases aux variables », rem « que désigne
  au juste « ¬φ » ? ») ; dans metalangage, la rem « les guillemets, en pratique » est réduite à un rappel (le mot
  « concaténation », le principe de la mention) suivi d'un renvoi ; exercices ajoutés au premier ordre (mt66 QCM,
  mt67 équivalence calculée, ¬(Fa ∧ Ga) contre ¬Fa ∧ Ga).
- [L-so-1 p. 5] loi de Peirce comme axiome classique, trois étages minimal / intuitionniste / classique : vérifié,
  les étages et l'équivalence des principes classiques (Peirce compris) sont déjà dans
  `intuitionniste/deduction.ts` (Johansson, thm « Équivalence des principes classiques ») ; ajouté dans systemes
  (section « Traductions et équivalence », intertitre « Un même système, trois étages » : trois cartes brèves avec
  renvoi, et rem « la loi de Peirce, un principe classique sans négation » : A1 + A2 = fragment implicatif
  intuitionniste, A1 + A2 + Peirce = fragment implicatif classique ; notion `etages` ; exercices sy32 statut
  calculé, sy33 preuve calculée, sy34, sy35). Rien à ajouter dans `predicats/deduction.ts` de mon côté.
- [L-logique-complet-max-2 p. 135] Quine, « implique » et → : déjà présent (metalangage, rem « implication et
  conséquence chez Quine »).
- [L-logique-premier-ordre-1 p. 79] le menteur : déjà présent (metalangage, rem « des rôles… » et histoire Tarski) ;
  la remarque propositionnelle est à P1.
- [L-logique-complet-max-1 p. 14-15] logique préalable : déjà présent (metalangage, rem « la logique qu'on emploie
  pour étudier la logique »).
- [L-logique-complet-max-1 p. 40-41] trois niveaux attribués à Aristote : laissé au groupe P (`predicats/semantique.ts`) ;
  la distinction « valide / correct » est déjà dans correction (piège « système correct, argument correct »).
- [L-logique-complet-max-3 p. 361] tous les objets sont des ensembles : déjà présent (ensembles, histoire « d'un monde
  d'objets divers à une seule sorte d'objets »).
- [L-pred-1 p. 10] ⊢ et ⊨ distingués : déjà présent (metalangage, section « Les deux conséquences »).

Fiche Cantor (L-so-1, Paris-Dauphine), erreurs à ne pas reprendre :

- ℵ₁ := card 𝒫(ℕ) : déjà corrigé (ensembles, piège « ℵ₁ n'est pas « le cardinal de 𝒫(ℕ) » »).
- Φ bijective sur ]0,1[ : déjà juste (ensembles, preuve de ℝ ≃ 𝒫(ℕ), F ≃ ]0, 1]).
- entrelacement des décimales : déjà signalé (ensembles, rem après « Le plan a autant de points que la droite »).
- injection ⇔ surjection sans « E non vide » : la condition figurait dans le thm ; ajouté le piège « pourquoi « E non
  vide » ? » (contre-exemple E = ∅) et l'exercice en55 ; « À retenir » précisé.

Plancher `metatheorie` (vérifié par grep, pour un débutant) :

- ordinaux : employés (ε₀, ω^ω, ω₁) dans incompletude et lowenheim-skolem mais jamais définis ; ajouté (ensembles,
  section neuve « Compter au-delà du fini : les ordinaux » : intuition, file d'attente, déf. bon ordre / type /
  ordinal de von Neumann / successeur / limite, thm « Tout bon ordre a un ordinal », ex « ranger ℕ de plusieurs
  façons » jusqu'à ε₀, piège « ordinal n'est pas cardinal », thm « Récurrence transfinie » avec preuve, usage
  (complétude, Gentzen, Goodstein), déf. ω₁ (Hartogs), histoire Cantor 1883 / von Neumann 1923, « À retenir » ;
  notions `ordinaux`, `recurrence-transfinie` ; exercices en56 à en62).
- hypothèse du continu : présente ; enrichie (ensembles, section « Cardinaux, alephs et hypothèse du continu » :
  question posée sans symboles, Cantor 1884 pour les fermés, Alexandrov et Hausdorff 1916 pour les boréliens,
  lectures de 2^ℵ₀ et ℵ₁, lien ℵ₀ = ω, ℵ₁ = ω₁ ; exercice en67).
- forcing (Cohen) : présent seulement de nom ; ajouté (même section, intertitre « Comment Gödel et Cohen s'y sont
  pris » : cartes « rétrécir l'univers » (L) et « agrandir l'univers » (forcing, conditions, partie générique,
  ¬CH, ¬AC), ex « une partie générique, comme un questionnaire infini », piège « un modèle n'est pas une preuve de
  vérité » ; notion `forcing` ; exercices en65, en66, en68).

## Débutants

- metalangage (premier chapitre) : ouverture lisible sans prérequis (ce qu'est une formule, lecture de ∀x(Fx → Gx)) ;
  ex « deux langues dans un même manuel » (langage-objet / métalangage) ; lecture à voix haute de Γ ⊢ φ et Γ ⊨ φ
  dans les cartes de définition, rem « lire les autres emplois » (⊢ φ, ⊨ φ, M ⊨ φ, ⊬, ⊭, renvoi aux noms des
  signes) ; ex « deux façons de savoir qu'une chose suit d'une autre » (échecs) ; ex « la réponse qu'on attend »
  (semi-décidable / décidable) ; rem « un axiome n'a pas à être évident » ; ex « une image : le détecteur de fumée »
  (correction = pas de fausse alerte, complétude = aucun feu manqué, détecteur débranché, sirène continue) ;
  trois sens de « complet » ; « À retenir » de la section des métathéorèmes ; exercices mt61 à mt71 (niveaux 1 à 4).
- ensembles : ex « des chaises et des invités » (et le berger) avant la définition ; lectures de ≃, card, ℵ₀, 𝒫(E),
  2^ℵ₀, ≼, ℵ₁, ω, ω₁ ; piège du tout et de la partie ; ex « des tickets numérotés » ; « Calculer avec ℵ₀ » (hôtel,
  définitions, théorème, pièges) ; ex « la partie oubliée, sur un petit exemple » (diagonale de Cantor pas à pas) ;
  piège du barbier ; section des ordinaux complète (intuition → exercices) ; CH expliquée sans symboles ; forcing
  par le questionnaire infini ; pièges E = ∅ et « modèle ≠ preuve » ; exercices en46 à en68 (niveaux 1 à 5).
- systemes : ex « deux cartes routières » (équivalence de systèmes et longueur des preuves) ; trois étages en cartes ;
  loi de Peirce et fragment implicatif ; exercices sy32 à sy35.
- correction : lecture en mots de l'énoncé ; rem « le détecteur de fumée » (rappel de l'image, renvoi) ; exemple
  quotidien de règle incorrecte (route mouillée) ; lecture de chaque axiome de Hilbert ; cartes « correct mais
  incomplet / complet mais incorrect » reliées à l'image ; exercices co40 à co42.

## Répétitions

Réduites de mon côté (rappel d'une ligne et renvoi) :

- metalangage, rem « les guillemets, en pratique » → `propositionnelle/langage.ts` (rem de P1 sur ¬φ).
- metalangage, histoire « Tarski, la vérité et la hiérarchie des langues » (trois paragraphes → un) →
  `paradoxes/tarski.ts` (« Tarski et la hiérarchie des langages »), qui traite la convention T avec le même exemple.
- ensembles, rem « ZF parle de lui-même » (résolution du paradoxe de Skolem) → `lowenheim-skolem.ts`, section « Le
  paradoxe de Skolem ».
- ensembles, déf. des ordinaux : s'appuie sur le codage de von Neumann de la section ZF au lieu de le redire.
- metalangage : renvois ajoutés vers `propositionnelle/consequence.ts` (insatisfiabilité, exemple de Tweety) ;
  ensembles : renvois vers `paradoxes/ensembles.ts` (Russell, Burali-Forti) et `predicats/pourquoi.ts` (Bourbaki) ;
  systemes : renvois vers `correction.ts` (axiomes de Hilbert), `intuitionniste/deduction.ts` (étages),
  `propositionnelle/sequents.ts` (cohérence).

Doublons repérés hors de mes fichiers (à traiter) :

- `metatheorie/codage.ts` (M3), section « Rappel : l'argument diagonal de Cantor » : redémontre le théorème de Cantor
  et la non-dénombrabilité de ℝ, déjà démontrés dans ensembles ; le titre dit « Rappel » : réduire à un rappel avec
  renvoi vers « Rappels de théorie des ensembles », section « Le théorème de Cantor », en gardant les cartes
  Cantor / Russell / Turing / Tarski propres au codage.
- `metatheorie/completude.ts` (M2), déf. « cohérent, satisfiable, adéquat » : redéfinit « cohérent » et « satisfiable »,
  déjà définis dans metalangage (section « Les deux conséquences », déf. « cohérent, satisfiable ») ; un rappel suffit.
  M2 peut reprendre l'image du détecteur de fumée par renvoi (metalangage, section « Les théorèmes sur un système »).
- `paradoxes/ensembles.ts` : rem « une subtilité de langage » (l'équipotence n'est pas une relation sur un ensemble)
  = ensembles, rem « une « relation d'équivalence » entre ensembles ? » ; le théorème de Cantor y est redémontré ; sa
  rem renvoie à `codage.ts` pour le choix des chiffres de la diagonale, alors que la preuve avec les chiffres 1 à 8
  est dans ensembles (thm « L'argument diagonal »).
- `propositionnelle/sequents.ts`, carte « Cohérence » = systemes, paragraphe « Cohérence du calcul des séquents »
  (version du premier ordre, plus détaillée) ; renvoi ajouté de mon côté.
- `intuitionniste/deduction.ts`, cartes des systèmes (minimal, intuitionniste, classique) : systemes en donne un
  résumé de trois lignes avec renvoi ; seule la remarque sur la loi de Peirce et le fragment implicatif est neuve.

## Erreurs du site corrigées

- correction, section « La correction du système de Hilbert » : « le système usuel (celui de Mendelson ou
  d'Enderton) » était inexact (Enderton n'a pas de règle de généralisation et des axiomes différents) ; le système
  est maintenant attribué à Mendelson, avec la variante d'Enderton décrite.
- correction, axiome (E2) $x = y → (φ(x) → φ(y))$ : la condition « y libre pour x dans φ » manquait (sans elle,
  l'instance pour ∃y ¬(y = x) n'est pas valide) ; ajoutée, et illustrée par l'exercice co42.
- ensembles, « À retenir » du choix : « Indépendant de ZF » sans « si ZF est cohérente » ; corrigé.
- systemes, section « La propriété de la sous-formule » : « la cohérence, qu'on vient de démontrer » annonçait comme
  faite une preuve qui suit ; corrigé.
- metalangage, exercice mt24 : apostrophes courbes remplacées par des apostrophes droites.

## Chiffres

- Sections : +1 (ensembles, « Compter au-delà du fini : les ordinaux »), et 3 intertitres (« Calculer avec ℵ₀ »,
  « Comment Gödel et Cohen s'y sont pris », « Un même système, trois étages »). Ensembles a désormais 10 sections
  (9 avant), au-delà des 4 à 8 conseillées : les ordinaux devaient précéder le choix et suivre ZF.
- Notions : +6 (ensembles : `tout-partie`, `arithmetique-cardinaux`, `ordinaux`, `recurrence-transfinie`, `forcing` ;
  systemes : `etages`), chacune avec au moins deux exercices.
- Exercices : +41 (metalangage 57 → 68 ; ensembles 45 → 68 ; systemes 37 → 41 ; correction 39 → 42), dont 3 à clé
  calculée par le moteur (mt67 équivalence, sy32 statut, sy33 preuve de la loi de Peirce) et 5 à réponse numérique
  (en47, en48, en53, en56, en62) ; les autres sont des QCM et vrai-faux sur des notions conceptuelles.
- Tests : `test-logique-chapitre` sur les quatre chapitres : 0 erreur, 0 avertissement.
  `test-logique-symboles` : 237 symboles, 0 erreur. `test-logique-contenu` : 303 chapitres, 14 142 exercices,
  1 erreur hors de mes fichiers (`predicats/quantificateurs` : la notion « La plupart » sans exercice, chantier
  d'un autre intégrateur).

## Reste à faire (hors de mon périmètre)

- `carte.ts` : le résumé du chapitre « ensembles » pourrait mentionner les ordinaux et le forcing (je n'étais pas
  autorisé à modifier la carte ; le résumé du chapitre lui-même est à jour).
- Les doublons listés plus haut dans `codage.ts`, `completude.ts`, `paradoxes/ensembles.ts`, `propositionnelle/sequents.ts`.
