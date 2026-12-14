# INT-S1 : module `second-ordre` (rapport d'intégration)

Fichiers modifiés : `second-ordre/{motivation,langage,semantique,expressivite,metatheorie,types,debat}.ts`, `second-ordre/index.ts`,
bloc `second-ordre` de `contenu/carte.ts` (liste `chapitres` seulement). Fichier créé : `second-ordre/ordres.ts`
(« Du troisième ordre à l'ordre ω », placé entre `metatheorie` et `types` dans l'index et dans la carte).

## Manques

### Matrice, section « second-ordre »

- [L-logique-livre-complet-190-1 p. 57] « fini », dimension d'un espace vectoriel, local / global : ajouté de mon côté l'exemple « la dimension finie d'un espace vectoriel » (expressivite, section « Fini, infini, dénombrable », bloc `ex`) ; le reste vise `metatheorie/compacite.ts` (dimension non définissable au premier ordre) et `predicats/pourquoi.ts` (formule « local / global ») : renvoi aux groupes de ces modules.
- [L-so-1 p. 2] troisième ordre, hiérarchie de l'ordre n : ajouté (chapitre neuf `ordres`, sections « La hiérarchie des niveaux », « Le langage et la sémantique de l'ordre n », « Ce que chaque ordre ajoute »).
- [L-so-1 p. 6] définition de *Γ ⊢_T F* : ajouté (langage, section « Les règles de déduction du second ordre », déf. « séquent », 2ᵉ alinéa ; « À retenir » ; exercice l37).
- [L-so-1 p. 13] existentiel à n clauses ∃x{A₁, …, Aₙ} : déjà présent (expressivite, section « Les connecteurs de Church et Prawitz », déf. « l'existentiel : du premier au second ordre », 3ᵉ alinéa) ; la matrice s'était trompée.
- [L-so-1 p. 24] ex. 3, décidabilité de « exactement n individus » : déjà présent (metatheorie, exercice tm20, notion « Les modèles généraux d'un domaine fini sont pleins »).

### Autres lignes de la fiche L-so-1 qui touchent le module

- [L-so-1 p. 23-24] bon ordre sur 𝒫(ℕ), réserve « on ne dit pas qu'on pourrait quantifier sur R » : ajouté (expressivite, même section, paragraphe de renvoi ; traité en détail dans `ordres`).
- [L-so-1, « Troisième ordre, ordre ω… »] lien sortes πₙ / types simples : ajouté (ordres, section « Ce que la métathéorie en dit », cartes « La sorte ι : le type ι »… et piège « l'indice de πₙ compte des places, pas des étages », qui reprend la nuance de la fiche : πₙ indexe l'arité, non le niveau).
- [idem] ordre ω à distinguer des ω-modèles : ajouté (ordres, section « L'ordre ω », piège « quatre ω à ne pas confondre » : ordre ω, ω-modèle, règle ω et ω-logique, ω-cohérence, avec renvois à `metatheorie/incompletude`).
- [idem] suite de Cantor ℕ, 𝒫(ℕ), 𝒫(𝒫(ℕ))… : ajouté (ordres, rem « la suite de Cantor », renvoi à « Rappels de théorie des ensembles », section « Le théorème de Cantor » ; aplatissement en sémantique de Henkin dans « Ce que la métathéorie en dit »).
- [L-so-1, Erreurs p. 23] choix dépendant sans point de départ : précisé (expressivite, déf. « axiome du choix dépendant (schéma) » : forme usuelle avec Z₀ = X₀, et la forme du site en est une conséquence).
- [L-so-1 p. 5] loi de Peirce, étages minimal / intuitionniste / classique : non traité, vise `predicats/deduction.ts` ou `intuitionniste/constructivisme.ts` (autre groupe).
- [L-so-1 p. 26-27] fonctions vl₁, vl₂ et détail de ins des ω-modèles formels : non traité, vise `metatheorie/incompletude.ts` (autre groupe).

### Plancher « second-ordre »

- sémantique standard / Henkin : déjà présent (semantique, metatheorie) ; généralisé à tous les ordres (ordres, h « La sémantique de Henkin, à tous les étages »).
- perte complétude / compacité : déjà présent (metatheorie) ; « À retenir » ajouté aux trois pertes ; vaut à tout ordre (ordres, thm « aucun système complet, à aucun ordre supérieur »).
- catégoricité PA2 : déjà présent (expressivite).
- réels au second ordre : déjà présent (expressivite) ; repris pour « second ordre sur ℝ / troisième sur ℕ » (ordres).
- compréhension : déjà présent (langage, metatheorie) ; à chaque niveau (ordres, déf. « modèle général d'ordre n »).
- paradoxe de Russell : déjà présent (types).
- types ramifiée : déjà présent (types) ; piège ajouté sur l'« ordre » ramifié.
- types simples de Church : déjà présent (types) ; lecture de ι, o, α → β ajoutée.
- λ-calcul : déjà présent (types) ; piège de la capture ajouté.
- troisième ordre : ajouté (chapitre `ordres`).
- ordre ω (« absent ? ») : ajouté (ordres, section « L'ordre ω »).
- réduction de Hintikka (« absent ? ») : ajouté (ordres, section « Ce que la métathéorie en dit », thm « Hintikka (1955) ; Montague (1965) », preuve par domaine élargi, deux évaluateurs, cartes « ce qu'elle dit / ne dit pas », piège).
- Boolos, pluriel : déjà présent (debat).
- loi V de Frege (« insuffisant ? ») : ajouté (debat, section « Un enjeu historique : le logicisme », h « La loi V, et pourquoi elle est contradictoire » : déf. lue à voix haute, thm et preuve pas à pas, piège Cantor).
- principe de Hume : enrichi (debat, h « Le principe de Hume et le théorème de Frege » : intuition du berger, déf. lue, cartes des définitions de Frege, histoire).
- néologicisme : enrichi (debat, même h : Hale et Wright, analyticité, César, mauvaise compagnie, piège).
- objection de Quine : déjà présent (debat).
- monadique, Büchi, Rabin : déjà présent (langage).
- Fagin : déjà présent (langage).
- assistants de preuve (HOL, Coq, Lean) : déjà présent (types), regroupé dans ordres, section « À quoi servent les ordres supérieurs » (cartes, piège « un assistant de preuve n'échappe pas à Gödel ») ; renvoi à `intuitionniste/curry-howard` pour Coq et Lean.
- Montague (« absent ? ») : ajouté (ordres : réduction de 1965 ; usages, carte et exemple travaillé « tout homme » comme propriété de propriétés ; renvoi à `predicats/formalisation`, section « Ce qui ne se traduit pas »).
- Väänänen (« insuffisant ? ») : ajouté (debat, section « Shapiro : défendre le second ordre », rem « Väänänen : le second ordre face à la théorie des ensembles » : les articles de 2001 et 2012, la catégoricité interne avec Wang, 2015).
- Shapiro : vérifié ; quasi-catégoricité de Zermelo énoncée exactement (debat).
- théorème de Frege : enrichi (debat, thm « théorème de Frege » avec idée de preuve).
- Dedekind : déjà présent (motivation, expressivite) ; image de l'hôtel de Hilbert ajoutée (motivation).
- types de Russell : déjà présent (types).

Écarté : rien.

## Débutants

- **motivation** (premier chapitre) : intuition d'ouverture sans jargon ; cartes « lire les quantificateurs, les prédicats, les connecteurs, le second ordre » (lecture à voix haute de ∀x, ∃x, F(x), R(x, y), ¬ ∧ ∨ → ↔, ∀X, ∃X, X(a)) ; récurrence : image des dominos et lecture de s(x) ; infini de Dedekind : hôtel de Hilbert ; piège « à l'infini, une partie peut valoir le tout » ; exercice m23 ; annonce de l'ordre ω et renvois au chapitre neuf.
- **langage** : *Γ ⊢_T C* lu à voix haute ; « À retenir » de la section des règles ; exercice l37.
- **semantique** : exemple courant « toutes les parties, avec trois amis » ; piège « toutes les parties ne veut pas dire toutes celles qu'on sait décrire ».
- **expressivite** : bon ordre (intuition de la file d'attente, piège « un ordre total n'est pas toujours un bon ordre », exercice ex23) ; connexité (piège « chaque sommet a un voisin ne fait pas un graphe connexe », exercice ex24 à clé calculée) ; intuition des définitions de Church et Prawitz (« on définit un énoncé par ce qu'on peut en tirer ») ; exemple de la dimension finie.
- **metatheorie** : « À retenir » des trois pertes ; image de la boutique pour la sémantique de Henkin (première apparition).
- **ordres** (neuf) : pour chaque notion, intuition (escalier, immeuble sans dernier étage, registre d'hôtel), exemples courants (« la sagesse est rare », « toutes les qualités de son père », « le rouge est une couleur »), définitions lues à voix haute (𝒳(X), ∀𝒳, ∃𝒳, niveaux, ordre n, ω), exemples travaillés (classer quatre phrases ; calculer sur deux individus ; hypothèse du continu ; réduction sur un domaine élargi, avec deux évaluateurs ; « tout homme » chez Montague), 7 pièges, repères historiques, un « À retenir » par section, 41 exercices de niveaux 1 à 5.
- **types** : lecture de ι, o, α → β ; pièges « l'ordre de Russell n'est pas l'ordre d'une logique » et « la capture d'une variable » (exercices y27, y28) ; remarque et notion « types dépendants » (exercices y25, y26).
- **debat** : loi V (intuition des extensions, exemple courant, définition lue, contradiction pas à pas, piège), principe de Hume (le berger, définition lue, cartes des définitions de Frege, thm, histoire, néologicisme, piège « un théorème n'est pas une victoire philosophique »), Väänänen ; exercices d23 à d31.

## Répétitions

Réduites (rappel d'une ligne et renvoi) :
- types : l'ordre d'une logique (→ ordres) ; l'histoire « Church, 1940 », qui redisait la définition des types simples ; Curry-Howard (→ `intuitionniste/curry-howard`) ; les deux sémantiques de HOL et les assistants (→ ordres) ; la définition de HOL (liste des ordres) ; les trois volumes des *Principia* (cités deux fois) ; Wittgenstein et Ramsey sur la réductibilité (cités deux fois).
- debat : la liste des livres de Frege (déjà dans motivation, section « Frege et les concepts »).
- motivation : carte « défauts de sa sœur » (→ ordres) ; ordres : image de la boutique, placée dans metatheorie.

Doublons avec d'autres modules (non modifiés, renvoi ajouté de mon côté) :
- types, « Aperçu du λ-calcul simplement typé » et normalisation de Tait ↔ `intuitionniste/curry-howard.ts`, sections « Le λ-calcul simplement typé » et « Normalisation » (doublon partiel ; renvoi ajouté).
- debat, définition de la loi V ↔ `paradoxes/ensembles.ts`, déf. « compréhension naïve » (une phrase là-bas, l'explication complète ici).
- debat, exigence « sans lacune » de Frege ↔ `predicats/pourquoi.ts` (et `philosophie/sciences/modeles-ingenierie-objectivite.ts`) : renvoi ajouté.
- Date du système F : Girard (1972) dans `second-ordre/expressivite.ts`, Girard (1971) dans `intuitionniste/curry-howard.ts` (1971 première publication, 1972 thèse) : harmonisé de mon côté en « Girard (1971-1972) ».

## Erreurs du site corrigées

- types, rem « à quoi sert-elle ? » : les assistants HOL « s'appuient sur la sémantique de Henkin et donc sur un système de preuve complet » → leur calcul est correct pour la sémantique pleine et complet seulement pour celle de Henkin.
- debat : « Väänänen (2001) en tire une lecture symétrique : le choix de la sémantique décide de tout… » (attribution non vérifiable) → présentation des articles de 2001 et 2012 et de la catégoricité interne (Väänänen et Wang, 2015).
- debat : histoire du théorème de Frege (« découvert par Wright 1983, puis Boolos et Heck ») → Parsons (1965), Wright (1983), Boolos (1987), Heck (1993), chacun avec son apport.
- debat : quasi-catégoricité de Zermelo « à de rares différences près » → « à isomorphisme près, les V_κ, κ fortement inaccessible ; deux modèles ne diffèrent que par leur hauteur ».

Vérifications web (WebSearch ne renvoie que des titres, sans extraits) : confirmés Henkin 1950 (*JSL* 15, p. 81-91), Church 1940 (*JSL* 5), Hintikka 1955 (*Acta Philosophica Fennica* 8, *Two papers on symbolic logic*), Montague 1965 (*Reductions of higher-order logic*), Väänänen 2001 et 2012 (*BSL*), Väänänen et Wang 2015 (*NDJFL* 56), Heck 1993 (*JSL*). L'apport exact de Montague n'a pas pu être lu : le texte dit seulement qu'il « reprend et généralise » les réductions, et que l'ordre ω suit des ordres finis (une phrase n'emploie qu'un nombre fini de niveaux).

## Chiffres

- Sections ajoutées : 6 (chapitre `ordres`) ; ailleurs, blocs seulement.
- Notions ajoutées : 18 (14 dans ordres ; types : `dependants` ; debat : `loi-v`, `hume`, `vaananen`).
- Exercices ajoutés : 58 (ordres 41 ; debat 9 ; types 4 ; expressivite 2 ; motivation 1 ; langage 1). Module : 241 → 299 exercices, 7 → 8 chapitres.
- Tests : `test-logique-chapitre` sur les 8 chapitres : 0 erreur, 0 avertissement ; `test-logique-contenu.mts second-ordre` : 0 erreur ; `test-logique-symboles.mts` : 237 symboles, 0 erreur (sections citées « L'alphabet » et « Les types simples » inchangées) ; `tsc` limité à mes fichiers : 0 erreur. `test-logique-contenu.mts` complet : 1 erreur hors de mes fichiers (`metatheorie/codage/c14`, « le moteur ne tranche pas cet argument »), qui passe quand le chapitre est vérifié seul : délai de 3 s dépassé sous la charge des tests simultanés.

## Reste à faire (autres groupes)

- Loi de Peirce et étages minimal / intuitionniste / classique (`predicats/deduction.ts` ou `intuitionniste`).
- vl₁, vl₂ et ins des ω-modèles formels (`metatheorie/incompletude.ts`).
- « Dimension d'un espace vectoriel non définissable » et « local / global » (`metatheorie/compacite.ts`, `predicats/pourquoi.ts`).
