# INT-O3 : module `modale`, chapitres deduction, metatheorie, premier-ordre, arguments

## Manques

### Matrice (section « ### modale »)

- [L-modale-1 p. 41] Preuves des équivalences T1-T4 de S5 : ajouté (deduction, section « Les systèmes T, S4 et S5 », sous-titre « Les quatre réductions de S5 »). Une carte indique la règle de chacune des huit implications. La preuve de ◇□p → □p (forme duale de 5), qui manquait, est vérifiée par le moteur. Exercices d60-d66. La dérivation axiomatique était déjà présente (systemes.ts, théorème « réduction des modalités dans S5 ») : renvoi. Renvoi aussi depuis metatheorie, « Du S5 à SAT », étape 1 : un paragraphe explique pourquoi les réécritures sont légitimes (équivalences de S5, remplacement des équivalents).
- [L-modale-1 p. 34] Programme MLSAT : ajouté sous forme de remarque (metatheorie, « Du S5 à SAT », rem « un programme : MLSAT » : C, université d'Artois, 2012, ce que fait le programme). Fichiers, en-têtes et configuration écartés : la fiche les classe hors périmètre, et ils n'apprennent rien sur la logique.
- [L-logique-complet-740-pages-3 p. 638-640] Preuve sémantique détaillée de ¬□A ⊨S5 □¬□A : ajouté (metatheorie, section « La correction », ex « vérifier un axiome sur sa classe, pas à pas » : w1, w2, w3, symétrie puis transitivité, et la remarque que l'euclidianité suffit, avec renvoi à correspondance.ts). Un bloc kripke montre l'échec sur un cadre non symétrique. Exercices m79 (S5, valide), m80 (B, contre-modèle : la symétrie seule ne suffit pas), m81 (K5, valide). La fiche proposait correspondance.ts, mais le lancement me l'a confié.
- [L-modale-1 p. 2] Raisonnement d'Héraclès : ajouté (premier-ordre, section « Syllogismes modaux et indécidabilité », sous-titre « Héraclès : où placer la nécessité ? »). Quatre lectures de la majeure en cartes : fait, de re sur le conséquent, de dicto, de re sur le conditionnel. Suivent un contre-modèle pas à pas de la lecture de re, un piège (la nécessité doit porter sur le lien) et un « À retenir ». Exercices o67, o68, o69, o72. Les validités annoncées ont été vérifiées par une recherche exhaustive de contre-modèles (domaines constants jusqu'à 3 mondes, domaines variables). L'erreur de la source (argument présenté comme valide sans nécessité de la majeure) n'est pas reprise.
- [L-dialectique-hall-open-scienc-1 p. 60, note 110] Hypothétique / conditionnel : renvoi. O1 l'a traité dans modalites.ts (section « De dicto et de re », remarque « affirmer un conditionnel, poser une hypothèse »). J'avais d'abord écrit une remarque et un piège, puis je les ai réduits à un rappel (premier-ordre, rem « supposer, affirmer »). Ce rappel ne garde que l'apport du premier ordre : la loi affirmée se lit ∀x□(Hx → Mx) ou □∀x(Hx → Mx), qui est la majeure dont Héraclès a besoin, et la décharge d'une hypothèse donne un conditionnel (→I). Lambert et Blanché sont écartés : l'attribution n'est pas vérifiable et n'apporte rien au lecteur.
- [L-modale-1 p. 9] Logiques non normales, cas de ρνSₐ (Porte, 1987) : précisé, puis réduit à un rappel avec renvoi (metatheorie, rem « les mondes non normaux »). O2 a écrit entre-temps la section complète dans systeme-k.ts (« Plus bas que K : logiques non normales et système de Porte »). Exercice m82 (vrai-faux sur Porte).
- [L-logique-complet-740-pages-3 p. 642-643] Lectures (Garson 2013) : complété (deduction, histoire « d'où viennent les boîtes » : seconde édition de Garson, 2013). Hughes-Cresswell et Priest relèvent de histoire.ts (O1).
- [L-modale-1 p. 30-31] Dérivation de 4 à partir de 5◇, RM et B : déjà présent (systemes.ts, section S5).

### Plancher

- Réalisme modal (« insuffisant ? ») : ajouté (premier-ordre, section renommée « Les contreparties de Lewis, et ce que sont les mondes », sous-titre « Que sont les mondes possibles ? »). Contenu : univers concrets, « actuel » indexical, réduction de la modalité, regard incrédule. Exercices o63, o65.
- Plantinga / ersatzisme : développé (même sous-titre). Plantinga 1974 : états de choses maximaux. Adams 1974 : romans de monde. Actualisme, et objection de Lewis (la modalité reste primitive). Exercices o64, o65.
- Stalnaker (« absent ? ») : ajouté. Carte « des manières d'être » (1976) ; proposition diagonale (1978) dans la remarque « pour aller plus loin ». Renvoi à histoire.ts (« Le renouveau après 1960 »). Exercice o66.
- Sémantique bidimensionnelle (« absent ? ») : ajouté (premier-ordre, section « Désignateurs rigides et descriptions », sous-titre « Deux dimensions »). On y trouve le caractère et le contenu (Kaplan), l'opérateur « actuellement » et la double évaluation, la diagonale, l'exemple @p → p (vrai dans tout contexte, non nécessaire), l'échec de la nécessitation, l'opérateur « fixement » (Davies et Humberstone) et la rigidification des descriptions. La lecture de Chalmers et Jackson (« l'eau est H₂O ») est déjà chez O1 (modalites.ts, piège « trois couples distincts ») : renvoi, sans répétition. Exercices o59-o61.
- Nécessaire a posteriori : développé (premier-ordre, sous-titre « Le nécessaire a posteriori : la forme de l'argument »). On y trouve le modus ponens de Kripke (1971) en bloc argument, le schéma général (espèces naturelles, origine) et un piège. Renvois à modalites.ts (les trois couples) et à philosophie/identite/necessite-reference.ts (Terre jumelle, illusion de contingence, contingent a priori). Exercices o56-o58.
- Barcan, désignateurs rigides, domaines constants ou variables : déjà présents ; passe « débutant » (ci-dessous).
- Actualisme, contreparties, essentialisme, critique de Quine : déjà présents (premier-ordre). Modèles canoniques, filtration, modèles finis, bisimulation, van Benthem, Sahlqvist, décidabilité et PSPACE : déjà présents (metatheorie).

## Débutants

- **premier-ordre**
  - Domaines : exemple travaillé « un calcul pas à pas avec deux domaines » (Ali, Béa, Chloé : existence contingente, ◇∃ et ∃◇, échec de ∀x□∃y(y = x)) ; piège « un quantificateur ne voit que son monde » ; exercices o50, o51.
  - Barcan : intuition en deux phrases et exemple de tous les jours (jouets en bois) ; exemple travaillé « les jouets, pas à pas : BF échoue » ; piège « BF ou CBF : ne pas les inverser » (avec la dérivation de ∀x□∃y(y = x) par CBF) ; exercices o52, o53.
  - Désignateurs rigides : intuition (une étiquette, un poste à pourvoir) ; définition précisée ; exemple travaillé « la dernière carte, monde par monde » ; piège « rigide ne veut dire ni essentiel ni éternel » ; « À retenir sur la désignation » ; exercices o54, o55.
  - Nécessaire a posteriori, deux dimensions, nature des mondes, Héraclès : chacun a intuition, exemple, définition, exemple travaillé (pour les mondes, « Socrate aurait pu être charpentier », lu de quatre façons), piège, origine, « À retenir », et des exercices du niveau 2 au niveau 5.
- **deduction** : réductions de S5. Intuition (« possible qu'il soit possible qu'il pleuve »), cartes des huit implications, preuve commentée, piège (ne pas effacer un opérateur hors de S5), ligne « À retenir », exercices d60-d66 (niveaux 2 à 5, preuves vérifiées par le moteur).
- **metatheorie** : correction. Exemple pas à pas (5 sur les équivalences), contre-exemple dessiné, exercices m79-m81. SAT : paragraphe sur la légitimité des réécritures et exercice m83.
- **arguments** : rien d'ajouté au cours. L'exercice a42, qui citait al-Kirmānī sans contexte, reçoit un renvoi au chapitre « Al-Ījī : kasb, motif et responsabilité ».

## Répétitions

Réduites à un rappel et un renvoi :
- premier-ordre, histoire de Kripke : la phrase qui redéfinissait nécessité et a priori renvoie au piège « nécessaire, a priori, analytique : trois couples distincts » (modalites.ts).
- premier-ordre, hypothétique / conditionnel : ma remarque et mon piège sont réduits à un rappel, avec renvoi à modalites.ts. La notion « hypothetique » et les exercices o70 et o71 sont retirés, parce qu'ils doublaient ceux d'O1.
- premier-ordre, deux dimensions : les cartes Chalmers-Jackson et Stalnaker sont remplacées par une remarque de renvois (modalites.ts, histoire.ts, necessite-reference.ts, conscience-phenomenologie.ts). L'exercice o62 (intension primaire) est retiré.
- metatheorie, mondes non normaux et Porte : rappel en une phrase, avec renvoi à systeme-k.ts (O2).
- premier-ordre, « Que sont les mondes possibles ? » : renvois aux remarques de kripke.ts (« Des mondes qui se voient »), à verites-difficiles.ts (« Les vérités modales ») et à necessite-reference.ts (« L'identité à travers les mondes possibles »), au lieu de répéter.

Doublons repérés avec d'autres fichiers, que je n'ai pas modifiés :
- verifacteurs/verites-difficiles.ts, section « Les vérités modales » : ses cartes « Réalisme modal (Lewis, 1986) » et « Ersatzisme (Plantinga, Adams) » sont des versions courtes de premier-ordre, « Que sont les mondes possibles ? ». Elles pourraient se réduire à un renvoi, ou se limiter à l'angle des vérifacteurs.
- modale/histoire.ts (O1) : son paragraphe sur Ibn Sīnā redit la première phrase de la preuve de la contingence (« tout ce qui existe est ou bien nécessaire par soi, ou bien possible par soi… »), exposée en entier dans arguments.ts. Il y renvoie déjà ; il pourrait s'arrêter à la définition des statuts.
- philosophie/identite/necessite-reference.ts, remarque « La sémantique à deux dimensions », et modalites.ts (O1), piège « trois couples distincts » : même explication de « l'eau est H₂O » par deux dimensions.

## Erreurs corrigées

- premier-ordre, « Un syllogisme qui déraille » : « □∀x(Cx → Mx), ◇Ct ⊨ ◇Mt est valide en K » était faux dans la sémantique du chapitre (domaines variables, convention de Kripke). Contre-modèle : Tom est chat en w2 sans exister en w2. Le texte précise désormais « avec des domaines constants » et dit ce qu'il faut sinon ; même correction dans l'explication de l'exercice o42.
- premier-ordre, définition du désignateur rigide : « rigidité faible / forte », avec « forte » au sens de « dans tous les mondes », contredisait l'usage de Kripke (« fortement rigide » : désignateur rigide d'un existant nécessaire). Le texte emploie maintenant la rigidité persistante ou obstinée (Salmon, 1981), signale que les constantes du chapitre sont obstinées, et rend à Kripke son sens.
- metatheorie, mondes non normaux : « on ne sait pas caractériser ainsi tous les systèmes » ne rendait pas Porte, pour qui la méthode ne s'applique pas à tous les systèmes. ρνSₐ se caractérise sans mondes non normaux (Porte, 1987). Corrigé dans le rappel.

## Chiffres

- Sections : aucune nouvelle (premier-ordre reste à 8 ; une section renommée). Intertitres ajoutés : 5 (deduction 1, premier-ordre 4).
- Notions ajoutées : 5 (deduction : reductions-s5 ; premier-ordre : a-posteriori, deux-dimensions, mondes-nature, heracles).
- Exercices ajoutés : 32. deduction passe de 58 à 65, metatheorie de 49 à 54, premier-ordre de 49 à 69, arguments reste à 38.
- Tests :
  - `test-logique-chapitre` : 0 erreur et 0 avertissement pour les quatre chapitres.
  - `test-logique-symboles` : 0 erreur.
  - `test-logique-contenu` : 0 erreur dans le module modale. Les erreurs restantes, qui varient d'une exécution à l'autre, viennent de chapitres d'autres modules en cours d'intégration : metatheorie/ensembles, predicats/quantificateurs, et un temps modale/arbres (O2).
