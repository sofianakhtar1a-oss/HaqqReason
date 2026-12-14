# INT-A4 : module `argumentation`, chapitres « Au-delà de Dung », « L'argumentation déductive », « Calculer les arguments », « Conflits sans contradiction »

Fichiers modifiés : `src/lib/logique-formelle/contenu/argumentation/au-dela-de-dung.ts`, `deductive.ts`, `calculer.ts`, `conflits.ts`. Aucun autre fichier du site.

Vérifications par calcul : deux petits vérificateurs écrits hors du dépôt (`/tmp/a4/mp.mts` pour la logique MP à conditionnels plats et la contrariété de Raddaoui, `/tmp/a4/cl.mts` pour les tableaux de la logique consommatrice CL). Ils reproduisent tous les résultats déjà affirmés sur le site et dans `pertinence/ressources.ts` (exemples 66, 67, 68, l'euro, la coupure, l'introduction du ET, a∧a ⊢ a, etc.) ; chaque exemple ajouté a été recalculé avec eux. Les exemples CL ajoutés tiennent aussi sous une lecture plus stricte des tableaux, où chaque occurrence (et non seulement chaque littéral) ne sert qu'une fois dans tout le tableau (`/tmp/a4/cl-strict.mts`).

## Manques

### Lignes de la matrice (section « ### argumentation »)

- [L-theorie-de-l-argumentation-l-1 p. 17-18] trois familles d'approches de l'incohérence : ajouté (deductive.ts, « Pourquoi ouvrir la boîte » : phrase de cadrage et cartes enrichies ; expansion quand l'information nouvelle est cohérente ; renvoi à « La croyance », section « La révision des croyances »).
- [L-1 p. 58] argumentation hiérarchique de Modgil (2006) : ajouté (au-dela-de-dung.ts, « Préférences, et attaques sur les attaques », paragraphe avant le cadre étendu de 2009 ; notion renommée « Argumentation hiérarchique et attaques sur les attaques » ; exercice h44). La matrice proposait dung.ts : A3 y a déjà le nom, avec un renvoi vers mon chapitre, qui donne maintenant le contenu.
- [L-1 p. 69] proposition 8, arguments minimaux : ajouté sous une forme corrigée (deductive.ts, rem « un préordre »). L'énoncé de la thèse (« n'existent que si toutes les formules de Δ sont incohérentes ») est faux, voir « Erreurs ». Le site donne l'énoncé juste, avec sa preuve : pour un support Γ maximal et χ sa conjonction, ⟨Γ, χ⟩ est minimal ; il en existe donc toujours. Exercice v108.
- [L-1 p. 89] complexités de Wooldridge, Dunne et Parsons (2006) : ajouté (deductive.ts, paragraphe du pont déductif-abstrait) : équivalence de deux ensembles d'arguments coNP-complète, ensemble maximal coNP-complet, ensemble distinct NP-complet (appartenance à NP justifiée). Exercice v106.
- [L-1 p. 89, fiche « Erreurs »] complexité « douteuse » de la vérification d'un argument (P^NP ou DP) : tranchée. Le problème est DP-complet (Parsons, Wooldridge et Amgoud, 2003) ; le site en donne maintenant la raison (cohérence et minimalité dans NP, déduction dans coNP) et note que la borne P^NP de la thèse est vraie mais trop large (DP ⊆ P^NP). Exercice v105. La recherche web confirme les références (articles de Creignou et al. sur la classification de ces problèmes) sans en afficher le texte ; l'appartenance à DP est démontrée dans le chapitre.
- [L-2 p. 109] ex. 44 : déjà présent (conflits.ts : l'exemple fil rouge, « un conditionnel contre une implication », « une condition de plus, sur une disjonction », « contrariété mutuelle par incohérence » transposent les quatre cas).
- [L-2 p. 112] ex. 48, second cas : ajouté (conflits.ts, ex. « un équivalent propre à MP » : ⟨{p ∧ q}, (¬p → p) ∧ q⟩ quasi-identique à ⟨{p ∧ q}, p ∧ q⟩). Exercice c58.
- [L-2 p. 113] ex. 49, rebuttal assemblé par CC : ajouté (ex. « un rebuttal sans contradiction », troisième paragraphe, vérifié).
- [L-2 p. 113-114] ex. 50 : déjà présent (fil rouge reconstruit et vérifié).
- [L-2 p. 114] ex. 52, antécédent disjonctif : ajouté (ex. « règle générale contre règle plus précise », vérifié).
- [L-2 p. 117] ex. 54, tri des defeaters pertinents : ajouté (nouvel ex. « trier les defeaters du fil rouge » : variantes quasi-identiques écartées, D₃ dominé, cinq defeaters pertinents par support, calculés). Exercice c48.
- [L-2 p. 118] ex. 55, arbre conditionnel : ajouté, transposé sur le fil rouge (nouvel ex. « l'arbre complet du fil rouge » : liste, graphe d'attaques, marquage ; 10 nœuds, calculés). Le calcul révèle un cas instructif, devenu un piège : (p ∧ ¬t) □→ r contrarie p □→ q par un conséquent affaibli commun. Exercices c49, c51.
- [L-2 p. 118] ex. 56, conflit conditionnel puis conflit logique : ajouté (nouvel ex. « un conflit conditionnel, puis un conflit logique », Paul, son argent et son découvert ; 3 nœuds, calculés). Exercice c50.
- [L-2 p. 121-122] ex. 61 et 62 : erreur de la thèse, non reprise ; « un arbre modal » dit maintenant pourquoi (¬r n'entraîne pas ¬◇r dans K).
- [L-2 p. 122] ex. 63 et 64 (challenge modal, defeater conservatif maximal modal) : écarté. Les exemples de la thèse perdent le □ ; établir un challenge modal exige de montrer qu'aucune conséquence de la cible ne contrarie l'attaquant, ce que ni la thèse ni le site ne savent faire en général (même réserve que pour le challenge conditionnel), et la conservativité maximale bute sur l'affaiblissement des conclusions déjà signalé. À la place, la section modale gagne la définition corrigée, un piège et un exemple d'auto-contrariété (exercices c54, c55).
- [L-2 p. 122] ex. 65 : déjà présent (arbre modal reconstruit ; vérifié compatible avec la définition corrigée).
- [L-2 p. 138] ex. 69 : déjà présent (transposé : « des arguments avec exemplaires multiples »).
- [L-2 p. 139] ex. 70 : ajouté (⟨{s → ¬p, p}, ¬s⟩ sous-argument de ⟨{s → ¬p, p, p}, ¬s ∧ p⟩, dans « compter les sous-arguments »).
- [L-2 p. 140] ex. 72 et 73 : ajouté (⟨{p, p ∧ q}, p ∧ q ∧ p⟩ : un même conjoint obtenu par deux supports, trois sous-arguments minimaux et un non minimal). Exercice c56.
- [L-2 p. 141] ex. 74 : ajouté (les deux cas : plus conservatif et sous-argument ; plus conservatif sans l'être).
- [L-2 p. 143] proposition 46 et ex. 78 : déjà présent (théorème, preuve, sous-arguments) ; ajouté un undercut concret du sous-argument qui attaque le tout.
- [L-2 p. 143-144] ex. 79 : déjà présent (transposé, recalculé : supports {r, ¬r ∨ ¬p} et {p, ¬q ∨ r, ¬r ∨ ¬p}).
- [L-2 p. 144] proposition 48 : déjà présent (conflits.ts, déf. 78 et 79 : « il n'a aucun sous-argument (proposition 48) ») ; la matrice le croyait absent.
- [L-2 p. 144] permutations cycliques de la conclusion : déjà présent (« rotation de la conjonction », même définition).
- [L-2 p. 144] ex. 80, sélection des undercuts pertinents : ajouté (une phrase dans « undercuts conservatifs maximaux »).
- [L-2 p. 145] ex. 81, les trois conséquences : ajouté (dans « compter les undercuts pertinents », vérifiées ; la troisième montre qu'un ensemble à un seul p est cohérent dans CL).
- [L-2 p. 146-147] ex. 83 et lecture de la fig. 6.6 (« attaquer l'attaque ») : ajouté, reconstruit (nouvel ex. « attaquer l'attaque, et compter les exemplaires » ; 6 nœuds, calculés). La figure de la thèse est fausse, voir « Erreurs ».
- [L-2 p. 147] ex. 84 (quatre fils, base à plusieurs exemplaires) : ajouté dans le même exemple (quatre fils ; le quatrième n'existe que grâce aux deux exemplaires de p). Exercice c52.
- [L-2 p. 147-148] ex. 85 : déjà présent (arbre complet en chaîne) ; les branches parallèles sont couvertes par le nouvel exemple.
- [L-2 p. 148] ex. 86, sous-arbre d'un sous-argument minimal : ajouté dans le même exemple (quatre fils, dont un support qui contient celui du nœud correspondant : illustration de la proposition 52 corrigée). Exercice c53.
- [L-2 p. 153-154] bilan, undercuts canoniques et defeaters pertinents : ajouté prudemment (carte « La contribution » : affirmation de la thèse, non démontrée, et ce qui manque pour qu'elle le soit).
- [L-2 p. 155] perspectives C4, C4.3, C5 et S4, S4.3, S5 : ajouté (carte « Les perspectives de la thèse », avec renvois aux chapitres conditionnel et modal).
- [L-2 p. 157] prix ECSQARU 2013 : écarté (anecdote sans valeur pour le lecteur).

Lignes citées dans la consigne mais qui ne visent pas mes fichiers, laissées à leur intégrateur : notation {a, b} d'une valuation (propositionnelle/tables.ts), les trois théorèmes de la proposition 2 (propositionnelle/axiomatique.ts), modèles minimaux de Chellas (modale/kripke.ts ou systeme-k.ts), exemple 8 de Dung et sémantiques CF2 et naïve (dung.ts, extensions.ts).

Ligne ajoutée par le coordinateur ([A-esprit-1 p. 31]) : système de maintien de la vérité de Doyle (1979) et réseau NETL de Fahlman (1979) : ajouté (calculer.ts, à la fin de la nouvelle sous-section sur les défauts et la circonscription ; dates vérifiées).

### Plancher

- ASPIC+ : déjà présent (deductive.ts, section « ASPIC+ » ; préférences de Modgil et Prakken précisées).
- ABA : déjà présent (calculer.ts, système BDKT ; le site dit maintenant que BDKT est l'ABA d'aujourd'hui ; carte de deductive.ts reliée).
- Argumentation bipolaire, valeurs de Bench-Capon, graphes pondérés, sémantiques graduelles et par classement : déjà présents (au-dela-de-dung.ts) ; passe débutant faite pour les graduelles.
- Logique des défauts de Reiter : ajouté (calculer.ts, nouvelle sous-section « Ce que l'argumentation retrouve : les défauts et la circonscription »). Le site ne faisait que la nommer. Défaut, lecture, extension (point fixe), Titi, diamant de Nixon, théorie sans extension, défauts normaux, lien avec les extensions stables (Dung, 1995). Notion « defauts », exercices k55, k56, k57, k61, k62.
- Circonscription : ajouté (même sous-section) : prédicats d'anormalité, modèles minimaux, exemple propositionnel, non-monotonie ; BDKT n'en capture que « certains cas » (formulation corrigée). Notion « circonscription », exercices k58, k59, k60.

## Débutants

- **Au-delà de Dung** : sémantiques graduelles : exemple de la vie courante (l'ami, le critique et le restaurant) avant la définition ; lecture à voix haute de h(A) = 1 / (1 + Σ h(B)) ; exemple travaillé relié à l'histoire (la chaîne) ; piège « un degré n'est pas un verdict » (ni une probabilité) ; usage (classer) ; « À retenir » de section ; exercices h41 (niveau 1), h42 (2), h45 (5). Préférences : la défense d'Amgoud et Cayrol (« se défend »), exercice h43 (3). Modgil 2006 : exercice h44 (3).
- **L'argumentation déductive** : argument : intuition, exemple « le carnet de l'enquêteur » (repris ensuite par les exemples formels), lecture de ⟨Γ, φ⟩, Γ ⊆ Δ, Γ ⊢ φ, Γ ⊬ ⊥, piège « minimal ne veut pas dire le plus petit », « À retenir » de section ; exercices v101 (1), v102 (2), v108 (4). Attaques : exemple « trois façons de contester l'enquêteur » avant les définitions, lecture de ¬(γ₁ ∧ … ∧ γₙ) ; exercices v103 (1), v109 (3). Arbres : exemple « une dispute sur Marc, dessinée en arbre » (repris par l'exemple formel), lecture de U et D, piège « on ne compte pas les attaquants » ; exercice v104 (2). Trois familles : exercice v107 (1). Complexité : v105 (4), v106 (5).
- **Calculer les arguments** : défauts et circonscription : intuition historique, exemple de la vie courante (conclure par défaut), définitions avec lecture de α : β / γ, exemples travaillés (Titi, Nixon, Titi en modèles minimaux), piège (théorie sans extension), origine et usage (Dung 1995, BDKT), « À retenir » ; huit exercices de niveaux 1 à 5.
- **Conflits sans contradiction** : contrariété modale : définition corrigée, lecture des deux sous-cas, piège « qui doit exclure χ ? », exemple d'auto-contrariété ; exercices c54 (2), c55 (4). Arbres conditionnels : exemple de la vie courante (Paul, son argent, son découvert), arbre complet du fil rouge, piège du conséquent affaibli ; exercices c50 (2), c51 (4), c49 (4). Defeaters pertinents : c48 (3). CL : c56 (3), c57 (3), c52 (4), c53 (5). Quasi-identité : c58 (2).

## Répétitions

Réduites dans mon groupe :
- Préférences (deductive.ts et au-dela-de-dung.ts) : la définition de la défaite, la défense d'Amgoud et Cayrol, l'exemple d'attaque mutuelle départagée et le piège de deductive.ts sont réduits à un rappel et un renvoi vers « Au-delà de Dung », section « Préférences, et attaques sur les attaques », où la défense d'Amgoud et Cayrol est désormais dite. deductive.ts garde ce qui est propre à ASPIC+ (coupures toujours réussies, dernier maillon, maillon le plus faible, Tweety).
- h-catégoriseur : deductive.ts garde la formule appliquée à l'arbre, l'explication est renvoyée à « Au-delà de Dung », section « Sémantiques graduelles ».
- Système d'Amgoud et Cayrol (calculer.ts et deductive.ts) : la définition de calculer.ts est réduite à un rappel et un renvoi.
- Cartes ABA, DeLP et « travaux de Raddaoui » de deductive.ts : renvois ajoutés vers « Calculer les arguments », « Conflits sans contradiction » et « Logiques de ressources ».

Doublons repérés, à traiter hors de mes fichiers :
- dung.ts (A3), carte « Préférences » : elle situe la définition dans « L'argumentation déductive » ; elle est maintenant dans « Au-delà de Dung : soutien, valeurs, poids ».
- dialogue.ts (A3), déf. « arbre de dialogue (Amgoud et Cayrol) » : réexplique le marquage U / D, défini dans deductive.ts (« structure argumentative, jugement »). Réductible à un rappel, ou à garder si l'on tient à l'application aux cadres abstraits.
- conflits.ts, section « Le système MP » et cartes « Valides / Non valides dans MP » : recoupent conditionnelle/systemes.ts (déf. « le système normal MP ») et le chapitre « Ce qui ne vaut plus » ; renvoi ajouté de mon côté.
- conflits.ts et pertinence/ressources.ts : l'exemple de l'euro ; il est maintenant présenté comme un renvoi.

## Erreurs

Du site, corrigées :
- conflits.ts, contrariété modale (définition 65) : le cas II était écrit « l'un ou l'autre disjoint prouve ¬χ », ce qui rend la relation symétrique (◇p contrarierait ¬p) et contredisait l'asymétrie affirmée par le chapitre et l'exercice c18. Rétabli d'après la thèse (p. 121) : (II.1) l'attaquant prouve ¬χ et les deux ensemble ◇χ, ou (II.2) la cible prouve ¬χ ∧ ◇χ. L'arbre modal du chapitre reste juste avec la définition corrigée (vérifié à la main).
- deductive.ts, l'« undercut de Pollock » : le site suivait la thèse (négation de la conjonction de tout le support). Présenté maintenant comme une transposition propositionnelle, avec la notion d'origine de Pollock (attaque du lien) et un renvoi à « La structure d'un argument » ; exemples et exercices v57, v58, k22, k23 et notions ajustés.
- calculer.ts : renvoi à un chapitre inexistant (« Les extensions de Dung ») corrigé en « Les extensions » ; « la circonscription » s'exprime dans BDKT ramené à « certains cas de circonscription ».
- deductive.ts : année de Hirsch et Gorogiannis harmonisée (2010, revue *Journal of Logic and Computation*), le chapitre disait tantôt 2009, tantôt 2010.

De la thèse, vérifiées absentes du site (fiche L-1, 16 erreurs) : sept clauses sur quatre variables (le site : six sur trois) ; MUS « Δ₂ᴾ-complet » (le site : DP-complet) ; sphères ⟨W, f, v⟩, contingence ¬□α seul, « et » de la définition 33 (absents de mes fichiers) ; « reductio absurdum attack » (absent) ; undercut de Pollock (corrigé, ci-dessus) ; condition 3 ou 4 de l'exemple 13 (la numérotation du site est cohérente) ; « l-catégoriseur » (le site : b) ; 0,17 (le site : 0,18) ; graphe fermé (signalé par le site) ; proposition 19 (le site vise le bon support) ; P^NP (tranché, ci-dessus) ; « proposition 4 » (corrigé par le site) ; raison du rejet de Γ₃ (corrigée par le site) ; trois MUS au lieu de quatre (le site en donne quatre). Fiche L-2 : les 18 erreurs sont toutes déjà corrigées ou signalées dans conflits.ts, et aucune n'est reprise dans les ajouts.

De la thèse, nouvelles (absentes des fiches) :
- Proposition 8 (p. 69) : « les arguments minimaux existent seulement si toutes les formules de Δ sont incohérentes » est faux (dans {p}, ⟨{p}, p⟩ est minimal ; les minimaux existent toujours). La ligne de la matrice reprenait cet énoncé : il n'a pas été recopié.
- Exemples 83 et 84 (fig. 6.6 et 6.7) : des fils ont un support non minimal (fig. 6.6 : {a, b} alors que {b} suffit ; fig. 6.7 : {¬b, d} et le support Ψ₂ contiennent {¬b}, qui suffit) ; ce ne sont pas des undercuts pertinents. Signalé dans le nouvel exemple CL.

Remarque pour le module « pertinence » (hors de mes fichiers) : la définition des tableaux de CL, telle que `ressources.ts` la donne (« une règle ne s'applique qu'à une occurrence non encore traitée du chemin »), permet de décomposer une même occurrence dans deux branches sœurs ; seuls les littéraux sont alors comptés une fois pour tout le tableau. Sous cette lecture, la racine de l'exemple 84 de la thèse n'est pas minimale (un seul exemplaire de chaque clause suffit, chaque branche réutilisant les siennes). Il serait utile de préciser dans `ressources.ts` si une formule non littérale peut servir dans deux branches.

## Chiffres

- Sections : aucune nouvelle (le contenu entre dans les sections existantes ; une sous-section titrée dans calculer.ts).
- Blocs ajoutés : environ 4 (au-dela-de-dung.ts), 6 nets (deductive.ts, après réduction des préférences), 11 (calculer.ts), 8 (conflits.ts), plus de nombreux paragraphes complétés.
- Notions : 2 ajoutées (calculer.ts : « defauts », « circonscription ») ; 3 renommées (meta-attaques, pollock-ac, preferences).
- Exercices : 33 ajoutés (au-dela-de-dung 40 → 45, deductive 100 → 109, calculer 53 → 61, conflits 47 → 58).
- Tests : `test-logique-chapitre` sur les quatre fichiers : 0 erreur, 0 avertissement ; `test-logique-contenu` : 315 chapitres, 15 247 exercices (le total bouge avec le travail des autres intégrateurs), 0 erreur, 0 avertissement ; `test-logique-symboles` : 237 symboles, 0 erreur, 0 avertissement.
