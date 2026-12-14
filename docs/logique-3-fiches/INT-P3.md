# LOGIQUE-3 : rapport de l'intégrateur P3 (module `propositionnelle`)

Fichiers : `src/lib/logique-formelle/contenu/propositionnelle/arguments.ts`, `formalisation.ts`, `fonctions.ts`.
Aucun autre fichier n'a été modifié (ni `index.ts`, ni `carte.ts`).

## Manques

Lignes de la section « ### propositionnelle » de la matrice (régénérée avec L-prop-1 et L-prop-3) qui visent mes
chapitres, plus les éléments nommés dans le message de lancement.

### formalisation.ts

- [L-logique-premier-ordre-1 p. 63] incise concessive au milieu d'un conditionnel : ajouté (« « Et » et « ou » dans la langue », ex « une incise au milieu d'un conditionnel » ; notion `incise` ; exercices f33, f34, f35). La traduction de la source, (F ⊃ H) ∧ ¬C, est une erreur relevée par la fiche : elle n'est pas reprise. Elle est présentée comme fautive pour « même si » (elle affirme l'incise) et juste pour « bien que » ; (F ∧ ¬C) ⊃ H est expliquée comme trop faible.
- [L-logique-premier-ordre-1 p. 58-60] promesse « vaisselle / dollar », politique « ↔ seulement si le texte le dit » : déjà présent (carte « La perfection conditionnelle », voiture lavée et dix euros ; exercice pf01 ; remarque « dans le doute, → plutôt que ↔ » ; la ligne où → et ↔ diffèrent est dans connecteurs.ts, piège « ↔ contre → »). Ajouté à la remarque : ce que coûte l'erreur inverse (traduire par → un vrai « si et seulement si » perd la réciproque et ses inférences), ce qui corrige l'approximation de la source signalée par la fiche.
- [L-logique-complet-max-3 p. 235] liste suivie d'un « ou » : déjà présent (piège « 2 et 3 sont pairs ou multiples de 3 », exercice el04) ; exercice el10 ajouté (la lecture imposée par « chacun »).
- [L-logique-complet-max-3 p. 276] grille des huit énoncés « x < a ET/OU x > b » : ajouté (« « Et » et « ou » qui ne relient pas des phrases », intertitre « La grille des huit énoncés » : huit cartes pour a = 1 et b = 4, avec intervalle ou réunion et lecture sur la droite graduée, puis l'échange de a et b ; notion `grille` ; exercices gr01, gr02, gr03). Nombres choisis pour ne pas recopier l'exemple x < 2 / x < 5 de tautologies.ts.
- [L-logique-complet-max-3 p. 276] lectures logiques de la grille : cas (*) et (**) déjà présents (tautologies.ts, ex « absorption conditionnelle »), renvoi ajouté ; cas (***) et (****) ajoutés (remarque « ce que la logique lit dans la grille » : $p ∧ r$ est contingente et ne devient insatisfiable qu'avec la prémisse arithmétique $p → ¬r$ ; exercice gr03).
- [L-logique-complet-max-6 p. 619-622] trois registres (inégalités, intervalles, droite graduée) : ajouté (même grille) ; l'exemple « ET et intersection, OU et réunion » était déjà là.
- [L-logique-complet-max-5 p. 608-611] multiples de 10, négation d'un ET : ajouté (« Négation, portée et ambiguïtés », ex « nier un ET : les multiples de 10 » ; exercices dz01, dz02). Première version de l'activité (315, 4864) écartée : détail de déroulement de classe.
- [L-logique-complet-max-2 p. 123 ; max-6 p. 620-621 ; max-6 p. 621] compléter par « et » ou « ou » (manuels Indice et Repère) : ajouté (ex « compléter par ET ou par OU : trois cadres » : phrase vraie, équivalence, description d'ensemble ; données transposées : x(x − 1) = 0, x(x − 1) ≠ 0, un quotient ; notion `completer` ; exercices co01, co02, co03). Le débat « pas de proposition plus vraie qu'une autre » est déjà dans connecteurs.ts ; le récit de classe (90 % d'élèves, quinze jours de questions) est écarté : anecdote de stage.
- [L-logique-complet-max-6 p. 628] affirmation 9, phrase qui met en scène un raisonnement : ajouté (« Derrière la surface », piège « une phrase qui raconte au lieu d'affirmer » ; exercice su03).
- [L-logique-complet-max-6 p. 633 et 639] logigrammes de niveaux 2 et 3, « rien à voir avec la logique » : ajouté (« Modéliser un petit monde », remarque « toutes les énigmes ne relèvent pas des connecteurs » : énigme d'ordre transposée, transitivité, renvoi vers « Les propriétés des relations » ; piège « l'implicite de l'énumération » complété par le sens des mots, l'enfant unique ; exercices sc12 et sc10, transposés).
- [L-logique-complet-max-6 p. 633, 638] logigramme de niveau 4 (cinq commerçants) : ajouté sous forme transposée (exercice sc11 : quatre musiciens, mêmes implicites d'énumération) ; le piège sur l'implicite était déjà là.
- [L-logique-complet-max-6 p. 639] modélisation à 25 lettres et son coût : ajouté (ex « le logigramme : les règles implicites », troisième paragraphe : 25 lettres, 2²⁵ valuations, 120 répartitions, 110 clauses implicites ; exercices sc08, sc09).
- [L-logique-complet-max-6 p. 641] la logique éclaire ces exercices sans être l'outil le plus rapide : ajouté (même paragraphe).
- [L-logique-complet-max-6 p. 636-638] dénombrements : codes ajoutés (« Dénombrer », remarque « compter les valuations, c'est compter des mots » : 2ⁿ, et 3ⁿ pour trois valeurs ; exercice dm07). Cornets de glace écartés : combinaisons avec répétition, sans lien avec la logique.
- [L-logique-complet-max-6 p. 634, 638, 640] opérations à symboles figuratifs : écarté (algèbre élémentaire, hors du chapitre).
- [L-logique-complet-max-6 p. 649-650] fixer les règles d'un exemple de la vie courante : ajouté (ex « le circuit et la lampe », conseil pratique).
- [L-logique-complet-max-6 p. 642-643] circuit de Grenoble : conjecture 1 déjà présente (même exemple) ; conjectures 2 à 4 hors de mes fichiers (connecteurs.ts, P1).
- [L-logique-complet-max-2 p. 121] frères d'Antoine et Julien, successeurs, majorants : majorants et successeurs déjà présents ; exemple des cousins (transposé) ajouté au piège « factoriser peut rendre ambigu ».
- [L-logique-complet-max-2 p. 121] les mathématiciens n'emploient guère ∧ et ∨ ; ET, OU en majuscules : déjà présent (connecteurs.ts, carte « Lire à voix haute : NON, ET, OU »).
- [L-logique-complet-max-2 p. 122] « A et B sont non vides et disjoints » : déjà présent (ex et exercice el05).
- [L-logique-complet-max-4 p. 425] « et » de couple : déjà présent (connecteurs.ts, « et » d'énumération). Dans formalisation.ts, les cartes « « et » de liste » et « « et » qui cache un « ou » » sont réduites à un rappel avec renvoi, comme le demandait le coordinateur.
- [L-logique-complet-max-2 p. 207] théâtre ou danse : un « ou » dans la condition devient un « et » : déjà présent (tautologies.ts, ex du gala, P2) ; renvoi ajouté (carte « Si p ou q, alors r »).
- Réciproque d'une implication à antécédent disjonctif [L-logique-complet-max-3 p. 286, ligne rangée sous « predicats »] : déjà présent (connecteurs.ts, ex « de l'équation à la phrase ») ; renvoi ajouté (même carte).
- Équivalence logique et équivalence verbale [L-logique-complet-max-5 p. 522, ligne rangée sous « predicats »] : déjà présent (predicats/raisonnements.ts, remarque « convention et théorème ») ; ajouté dans formalisation.ts (« « Si » et ses variantes », remarque sur les définitions) : équivalence de définition, équivalence démontrée et équivalence logique ≡, avec renvoi.
- [L-logique-premier-ordre-1 p. 53-54] surface et profondeur, quatre phrases ambiguës : déjà présent (ex « quatre phrases à deux lectures », transposées).
- [L-logique-premier-ordre-1 p. 52] Davidson : déjà présent (histoire « Davidson : les langues sont-elles intertraduisibles ? ») ; le développement relève d'analytique.
- [L-prop-1 p. 80-84] simplification pas à pas de « exactement deux ⇒ a » : ajouté (ex « « exactement deux » parmi trois », troisième paragraphe : De Morgan, distribution, deux clauses tautologiques supprimées).
- Exemples d'élèves (Mesnil) : traités par les lignes ci-dessus (affirmation 9, multiples de 10, compléter par ET ou OU, logigrammes, circuit).

### arguments.ts

- [L-logique-complet-max-2 p. 138-139] conception « affirmer un conditionnel, c'est affirmer son antécédent » : ajouté (piège « prendre l'antécédent pour acquis » : la conception nommée et son origine dans l'usage scolaire du modus ponens) ; la question des domaines D₁, D₂ était déjà là (même piège, exercice r07).
- [L-logique-complet-max-2 p. 141] items de « contrat social » : ajouté (remarque « règle arbitraire, contrat social » après la tâche de Wason : Griggs et Cox 1982, hypothèse de Cosmides 1989, la promesse de récompense ; exercice r32). Corrélation avec la réussite au CAPES écartée : statistique de stage, sans usage pour le lecteur.
- [L-logique-complet-max-3 p. 277-278] déductions en situation (produit nul) : ajouté (ex « en algèbre, sans les nommer » : syllogisme disjonctif et simplification dans un calcul ; exercice r31).
- [L-logique-complet-max-5 p. 561-562] variante numérique du problème des trois jetons : ajouté (exercices r35, r36, données transposées : trois réels u, v, w, solution unique à antécédents tous faux).
- [L-logique-complet-max-2 p. 211 ; max-3 p. 281] cosmonautes, inférences tirées d'une implication vraie : déjà présent (connecteurs.ts, exercice pr68 des maillots verts ; arguments.ts, exercices r10, r12, r23). Rien ajouté, pour ne pas doubler pr68.
- Trichotomie « erreur de recopie, dérivation manquée, invalidité » [L-logique-premier-ordre-3 p. 234-235, ligne rangée sous « predicats », attribuée par le lancement] : ajouté (« Repérer la forme d'un argument français », remarque « quand aucune forme connue n'apparaît » : version propositionnelle, où la table tranche ; renvoi vers « La déduction naturelle du premier ordre », qui a la version du premier ordre ; notion `echec` ; exercices r33, r34).

### fonctions.ts

- [L-prop-2 p. 12] treillis de Post complet, cinq clones maximaux : ajouté (« Systèmes incomplets et critère de Post », remarque « le treillis de Post et ses cinq clones maximaux » : stabilité par intersection, treillis complet, les cinq clones maximaux T₀, T₁, S, M, L et la relecture du critère ; notion `treillis` ; exercices g56, g57, g58).
- [L-prop-2 p. 11] dichotomie de Lewis : déjà présent (resolution.ts, section « Complexité de SAT en détail », P5) ; ajouté un rappel qui la rattache aux clones, avec renvoi (même remarque ; notion `lewis` ; exercices g59, g60).
- Compte des fonctions de vérité [L-logique-complet-740-pages-3 p. 655-656] : déjà présent (« Combien de fonctions de vérité ? ») ; ajouté le détail pour une variable (les quatre colonnes) et un connecteur à trois places dans la définition de « connecteur ».
- [L-logique-premier-ordre-1 p. 51] coût d'un connecteur de plus, comparaison avec les langues : déjà présent (connecteurs.ts, introduction) ; la remarque « économie contre commodité » de fonctions.ts est réduite à un rappel avec renvoi.
- [L-logique-premier-ordre-1 p. 26-28] analogie entre table de vérité et table d'une fonction (ligne qui vise connecteurs.ts) : faite en une phrase dans la lecture de {0, 1}ⁿ → {0, 1} (fonction carré).

### Plancher et nouvelles fiches

- « ### Plancher : propositionnelle » : les notions qui relèvent de mes chapitres (complétude fonctionnelle, Post, Sheffer, Peirce, algèbres de Boole, seize connecteurs binaires, implicatures) sont présentes. Craig (« insuffisant ? ») ne relève pas de mes fichiers.
- L-prop-1 et L-prop-3 : une seule ligne me vise (L-prop-1 p. 80-84, ci-dessus) ; les autres visent tables, formes-normales, resolution, sequents, langage, raisonner, metatheorie et predicats.

## Débutants

### arguments.ts

- Forme d'un argument : intuition (le squelette) et lecture de la notation en colonne et de $∴$ ajoutées au paragraphe d'ouverture, avec renvoi à « La forme logique ».
- Reconnaître une forme : piège « une négation dans la phrase n'est pas une négation de l'antécédent » (trois exemples pas à pas et la méthode : antécédent et conséquent tels qu'ils sont écrits) ; exercices r28, r29, r30.
- Les formes dans un calcul : ex « en algèbre, sans les nommer » ; exercice r31.
- Que faire quand on ne voit pas la forme : remarque et exercices r33, r34.
- « À retenir » ajouté à la section « Repérer la forme d'un argument français », qui n'en avait pas.

### formalisation.ts

- Lecture des six connecteurs rappelée en une phrase, en tête, avec renvoi.
- Exemple de bout en bout complété par le quatrième geste : vérifier en testant deux situations ; exercice mt01 ; « À retenir » ajusté.
- Feuille de route « six pièges à guetter » (ou, si et seulement si, sauf si, ni… ni, portée de la négation, « et » qui ne relie pas des phrases).
- Incise « même si » ou « bien que », nier un ET, compléter par ET ou OU, grille des intervalles : chaque fois intuition, exemple, piège, et exercices des niveaux 1 à 4.

### fonctions.ts (première section)

- Intuition et exemple de la vie courante : la lampe du couloir commandée par deux interrupteurs, qui donne la fonction de $↔$.
- Définition : lecture à voix haute de {0, 1}ⁿ → {0, 1} et de f(1, 0) = 0, comparaison avec la fonction carré.
- Exemple travaillé : la fonction de vérité de $¬p ∨ q$, calculée ligne par ligne, avec sa table, égale à celle de $p → q$.
- Piège « une valeur, une ligne, une fonction ».
- Le compte détaillé pour une variable ; le connecteur à trois places ; « À retenir » de section.
- Exercices g52, g53, g54, g55 (niveaux 1 et 2).

## Répétitions

Réduites à un rappel suivi d'un renvoi :

- arguments.ts, ex « valide, prémisses fausses, conclusion vraie » : les quatre combinaisons sont expliquées dans raisonner.ts (« La validité ») ; réduit au rappel « validité et vérité » (l'exemple des planètes gardé en une phrase).
- arguments.ts, carte « Un mot, deux propositions », et formalisation.ts, piège « tout « et » n'est pas une conjonction de propositions » : renvoi vers langage.ts (piège « un « et » qui n'en est pas un »).
- formalisation.ts, cartes « « et » de liste » et « « et » qui cache un « ou » » : une carte de rappel, renvoi vers connecteurs.ts (« verte et rouge »).
- formalisation.ts, remarque « compléter par ET ou par OU » : la phrase « divisible par 4 et par 6, donc par 24 » devient un renvoi vers arguments.ts.
- formalisation.ts, piège « « il faut » n'indique pas toujours la même flèche » : la phrase sur démontrer et utiliser un théorème devient un renvoi vers arguments.ts, dont la remarque renvoie à predicats/raisonnements.ts.
- fonctions.ts, remarque « économie contre commodité » : rappel et renvoi vers connecteurs.ts (introduction).
- fonctions.ts, « Calcul arithmétique » : 1 − x, minimum et maximum sont maintenant définis dans tables.ts (« l'algèbre des valeurs ») ; rappel et renvoi. Le produit, la somme moins le produit et la somme modulo 2, propres au chapitre, restent.
- fonctions.ts, « Le dictionnaire avec les ensembles » : renvoi ajouté vers la définition de Mod(φ) dans tables.ts ; le dictionnaire complet reste ici (situations quelconques, $⊤$, $⊥$, $→$, $⊕$, Stone).

Doublons repérés dans les fichiers des autres (non modifiés) :

- tables.ts (P2), paragraphe sur la colonne finale : refait le compte 2^(2ⁿ) (4, 16, 256, 65 536) que fonctions.ts développe ; un renvoi suffirait.
- Le dictionnaire entre connecteurs et ensembles est dans connecteurs.ts (remarque), tables.ts (Mod) et fonctions.ts ; la remarque de connecteurs.ts pourrait aussi renvoyer à fonctions.ts.
- connecteurs.ts (P1) : une question de QCM commence par « Même circuit que ci-dessus » : référence de position, fragile si les exercices s'affichent séparément.
- deduction-naturelle.ts (P4), « avant de t'acharner, vérifie par une table » : même idée que ma remarque « quand aucune forme connue n'apparaît », dans un autre contexte (preuves contre formes nommées).

Entre modules :

- arguments.ts, ex « la preuve de n'importe quoi » (Guillaume de Soissons, Pseudo-Scot), et paraconsistante/explosion.ts, qui en fait l'histoire complète : renvoi ajouté de mon côté.
- formalisation.ts, remarque sur les énigmes d'ordre, et predicats/relations.ts (transitivité perdue par la symbolisation) : complémentaires, renvoi ajouté.

## Erreurs

- Aucune erreur de fond trouvée dans mes trois chapitres. Forme : « {0, 1}^n » écrit {0, 1}ⁿ (fonctions.ts).
- Erreurs des sources non reprises : la traduction (F ⊃ H) ∧ ¬C de l'incise « même si » (présentée comme fautive) ; l'idée qu'un biconditionnel traduit par un conditionnel « ne manque pas son but » (nuancée : on perd la réciproque) ; le dénombrement des cornets (écarté).

## Chiffres

- Sections : aucune nouvelle ; un intertitre ajouté (formalisation.ts, « La grille des huit énoncés »).
- Notions : 6 ajoutées (arguments `echec` ; formalisation `incise`, `grille`, `completer` ; fonctions `treillis`, `lewis`) ; une renommée (arguments `forme-complexe`).
- Blocs : 23 ajoutés (arguments 5, formalisation 12, fonctions 6) ; 1 remplacé par un rappel (arguments).
- Exercices : 38 ajoutés. arguments.ts 77 → 86, formalisation.ts 119 → 139, fonctions.ts 72 → 81.
- Tests : `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement. `test-logique-symboles` : 237 symboles, 0 erreur. `test-logique-contenu` : 0 erreur à mon dernier passage complet (313 chapitres, 14 836 exercices) ; au passage final, 315 chapitres, 15 014 exercices, 1 erreur hors de mes fichiers (`metatheorie/incompletude` : une notion sans exercice, travail en cours d'un autre intégrateur).

## Reste à faire

- tables.ts (P2) : réduire le compte 2^(2ⁿ) à un renvoi vers fonctions.ts.
- connecteurs.ts (P1) : « Même circuit que ci-dessus » dans une question de QCM.
- `metatheorie/incompletude` : erreur du test global, à traiter par son intégrateur.
- Craig (plancher) : hors de mes fichiers.
