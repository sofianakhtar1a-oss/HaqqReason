# Chantier LOGIQUE-3 : traitement des doublons entre modules

Règle appliquée : une même chose n'est expliquée qu'une fois sur le site. Pour chaque doublon, les deux passages ont
été lus en entier ; la version la plus complète est gardée à la place la plus naturelle, après y avoir fusionné ce
qui ne se trouvait que dans l'autre ; l'autre est réduite à une ou deux phrases de rappel suivies d'un renvoi précis
(logique ou domaine, chapitre, section). Rien d'autre n'a été supprimé : aucun exercice retiré, aucune section ni
notion renommée, aucune section citée dans `symboles.ts` touchée. Chaque renvoi écrit a été vérifié sur les titres
réels des chapitres et des sections.

Chemins relatifs à `src/lib/logique-formelle/`.

## 1. Le nafs al-amr

- **Gardée** : `contenu/verifacteurs/tradition.ts`, section « Le réel : wāqiʿ et nafs al-amr ».
- **Réduites** :
  - `contenu/paradoxes/connaissance.ts`, section « Les solutions de la tradition » (réponse 6) : la définition en
    trois paragraphes et le piège « le nafs al-amr n'est pas « plus large que le mental » » deviennent une remarque
    « rappel : le nafs al-amr » (définition, étendue, rapport au mental, nom de « mental essentiel », utile plus loin
    dans le chapitre) et un renvoi.
  - `contenu/paradoxes/commentaires.ts` (même définition, troisième exemplaire, hors de la liste mais même doublon ;
    fichier libre) : la définition « nafs al-amr et wāqiʿ » et le piège « wāqiʿī ne veut pas dire « actuel » »
    deviennent une remarque « rappel : nafs al-amr et wāqiʿ » et un renvoi. La formule sur la relation réelle reste
    dans le paragraphe précédent du même chapitre.
- **Fusionné dans la version gardée** : l'expression *nafs al-shayʾ fī ḥadd dhātihi* ; un bloc `histoire`
  « le nafs al-amr, de Jurjānī à Ṭāshköprüzāde » (terme majeur des XVᵉ-XVIᵉ siècles, en mathématiques comme en
  logique, études de Fazlıoğlu ; étendue selon Ṭāshköprüzāde : science divine, science humaine et objets extérieurs ;
  « correspondre au nafs al-amr » ne se dit que de la connaissance humaine) ; le *Sirāj al-mīzān* de Rāmbūrī comme
  second dictionnaire qui atteste la synonymie de wāqiʿ et de nafs al-amr. Les deux renvois de tradition.ts qui
  envoyaient chercher ces points dans connaissance.ts sont remplacés par un renvoi vers la querelle de l'inconnu absolu.
- Note : l'attribution du *Sirāj al-mīzān* à Rāmbūrī est reprise telle quelle de commentaires.ts ; la recherche web
  ne l'a pas recoupée. À vérifier.

## 2. La régression de Bradley

- **Gardée** : `contenu/verifacteurs/candidats.ts`, chapitre « Qui sont les vérifacteurs ? », section « États de
  choses et faits » (argument pas à pas, conclusion, piège « toute régression infinie n'est pas vicieuse », réponses).
- **Réduite** : `philosophie/metaphysique/substance-accident.ts`, section « Relation », paragraphe sous « La régression
  de la relation » : rappel en une phrase et renvoi ; la transition vers la régression de Rāzī (lieu de la chaleur),
  propre au chapitre, est gardée.
- **Fusionné** : carte « La réponse des péripatéticiens » (la relation est relative par elle-même). Le renvoi de
  candidats.ts vers substance-accident.ts ne parle plus que de l'usage de Rāzī.

## 3. Réalisme modal et ersatzisme

- **Gardée** : `contenu/modale/premier-ordre.ts`, section « Les contreparties de Lewis, et ce que sont les mondes ».
- **Réduites** : les cartes « Réalisme modal » et « Ersatzisme » de `contenu/verifacteurs/verites-difficiles.ts`,
  ramenées à leur point propre (ce qui rend vraie « possiblement φ ») et à un renvoi. Les six pistes et le À retenir
  restent cohérents.
- **Fusionné** : la carte « L'ersatzisme » de la modale dit maintenant qu'il reste à expliquer comment une entité
  abstraite représente.

## 4. Ibn Sīnā : statuts modaux et preuve de la contingence

- **Statuts (nécessaire, possible, impossible, par soi, par un autre) gardés** dans
  `philosophie/metaphysique/necessaire-dieu.ts`, section « Nécessaire, possible, impossible : les statuts de l'être ».
  **Fusionné** : définition « nécessaire par soi, nécessaire par un autre » (l'essence suffit ; seul l'être premier ;
  possible rendu nécessaire par sa cause), et « son essence n'exige ni l'existence ni la non-existence » pour le
  possible par soi. L'ouverture de la section ne renvoie plus à « Des mégariques à Kripke » pour les définitions.
- **Preuve de la contingence gardée** dans `contenu/modale/arguments.ts`, section « L'argument de la contingence ».
  **Fusionné** : le nom *wājib al-wujūd* et « qui met fin à la chaîne des causes ». Son renvoi pour les quatre statuts
  pointe désormais vers necessaire-dieu.ts.
- **Réduite** : `contenu/modale/histoire.ts`, section « Ibn Sīnā et les médiévaux » : le début de preuve et les trois
  cartes des statuts deviennent un rappel (avec les termes arabes dont ont besoin les exercices h11 et h23) et deux
  renvois ; la phrase sur al-Fārābī reste.

## 5. « L'eau est H₂O », les deux dimensions et le trio a priori / nécessaire / analytique

- **Gardée** : `philosophie/identite/necessite-reference.ts` (sections « A priori, nécessaire, analytique : trois
  distinctions à ne pas confondre » et « Identités nécessaires a posteriori et illusion de contingence »).
- **Réduite** : `contenu/modale/modalites.ts`, piège « nécessaire, a priori, analytique : trois couples distincts »
  (trois paragraphes, puis un rappel et un renvoi).
- **Fusionné** dans la remarque « La sémantique à deux dimensions » : la filiation (Stalnaker, 1978 ; Davies et
  Humberstone, 1980), le mécanisme des deux dimensions (faire varier le monde pris pour réel, ou le monde
  d'évaluation) et un renvoi vers la forme logique (`premier-ordre.ts`, section « Désignateurs rigides et
  descriptions »).
- **Renvois corrigés** : deux passages de `contenu/modale/premier-ordre.ts` qui envoyaient au piège de modalites.ts
  pointent vers necessite-reference.ts.

## 6. predicats/langage.ts : « Grands opérateurs » et « La ponctuation des mathématiciens »

- **Gardée** : `contenu/predicats/quantificateurs.ts` (définitions « quantificateurs et domaine fini » et
  « quantification restreinte et relativisée »).
- **Réduites** : les deux cartes de `contenu/predicats/langage.ts` gardent la notation (⋀ₓ, ⋁ₓ ; virgule et
  deux-points), avec rappel et renvoi.
- **Fusionné** : la virgule et le deux-points ne sont pas des symboles logiques ; la virgule après « pour tout »,
  le deux-points (« tel que ») après « il existe ». La définition disait que les deux se lisent « tel que », même après
  ∀ (« ∀x ∈ ℕ : x < 5 »), ce qui ferait lire une restriction : l'exemple universel s'écrit maintenant avec une virgule.

## 7 et 10. paradoxes/ensembles.ts face à la métathéorie

- **Gardées** : `contenu/metatheorie/ensembles.ts` (section « Le théorème de Cantor » ; remarque « une « relation
  d'équivalence » entre ensembles ? ») et `contenu/metatheorie/codage.ts` (section « Rappel : l'argument diagonal de
  Cantor », pour Gödel, Tarski et Turing).
- **Réduites** dans `contenu/paradoxes/ensembles.ts` : le théorème de Cantor (preuve, exemple fini, remarque
  « strictement plus ») devient un théorème-rappel en une phrase et un renvoi ; la remarque « une subtilité de
  langage » devient un rappel et un renvoi ; le paragraphe sur Lawvere reçoit un renvoi précis vers codage.ts.
- **Fusionné dans metatheorie/ensembles.ts** : la séparation de la partie diagonale à l'intérieur de E (pas de
  compréhension naïve : c'est un théorème, non un paradoxe) ; la « classe propre » dans la remarque sur l'équipotence.
- **Renvois corrigés** : deux renvois de paradoxes/ensembles.ts (remarque sur l'inégalité stricte, paradoxe de
  Richard) envoyaient à codage.ts pour le choix des chiffres de la diagonale, qui est dans metatheorie/ensembles.ts.
- Laissé tel quel : les cartes Cantor et Russell figurent dans les deux tableaux de famille (codage.ts et
  paradoxes/ensembles.ts), en une ligne chacune, avec des renvois croisés.

## 8. Le scepticisme et la clôture

- `philosophie/connaissance/scepticisme.ts` : la légende de l'argument par simples lettres dit maintenant que la
  première prémisse vient de la clôture, et renvoie à sa forme épistémique (`contenu/epistemique/principes.ts`,
  section « L'omniscience logique », passage « La clôture en épistémologie, et le scepticisme »). Rien n'est réduit.

## 9. La dépendance des témoins (Q5)

- **Gardée** : `contenu/predicats/deduction.ts`, section « Pourquoi ces conditions : les preuves fausses »,
  faute n° 4.
- **Réduite** : piège « un témoin dépend de ce qui le précède » de `contenu/predicats/quantificateurs.ts`.
- **Fusionné** : la notation η(ε) (ou N(ε)) pour ne pas oublier la dépendance.

## 11. La preuve de la congruence

- **Gardée** : `contenu/predicats/fonctions.ts`, section « Raisonner avec des termes ».
- **Réduite** : la preuve de `contenu/predicats/deduction.ts` (section « L'identité ») devient une remarque
  « rappel : la congruence ».
- **Fusionné** : la substitution de =E porte aussi sur un terme à l'intérieur d'un autre terme.

## 12. La prémisse de transitivité

- **Gardée** : `contenu/predicats/relations.ts`, section « Dire les propriétés en français ».
- **Réduite** : dans `contenu/predicats/pourquoi.ts`, l'exemple « pourquoi un prédicat unaire ne suffit pas » garde
  son propos ; son second paragraphe et l'argument avec la prémisse de transitivité deviennent un rappel et un renvoi
  (les exercices q14 et q15 restent).
- **Fusionné** : le contre-exemple de « admire » (Alcibiade, Socrate, Platon).

## 13. Exemple, contre-exemple, hors-sujet

- **Gardée** : `contenu/propositionnelle/connecteurs.ts`, section « Tester une implication : exemples,
  contre-exemples, hors-sujet » (la plus complète, déjà citée par tables.ts et par raisonnements.ts).
- **Réduite** : dans `contenu/predicats/raisonnements.ts`, le paragraphe, les trois cartes et l'exemple « si n est
  pair, alors 4 divise n » deviennent un rappel et un renvoi ; le boîtier, l'évaluateur et les deux pièges propres à
  l'énoncé quantifié restent.
- **Fusionné** : une quatrième erreur d'élève, prendre un exemple pour un contre-exemple.

## 14. « Une valeur fixée, ou tous les nombres ? » (Mesnil)

- **Gardée** : `contenu/predicats/raisonnements.ts`, section « Le « pour tout » caché de l'implication ».
- **Réduite** : les quatre cartes de `contenu/propositionnelle/connecteurs.ts` deviennent un rappel (valeur fixée
  contre énoncé universel, avec *n* = 3, 4, 15) et un renvoi ; les exercices de la notion « impl-libre » restent.
- **Fusionné** : la disjonction déguisée (¬φ ∨ ψ ≡ φ → ψ ; fausse pour n = 4, vraie pour 20 et 3) dans la carte de
  raisonnements.ts qui renvoyait à connecteurs.ts.

## 15. predicats/theories.ts face à la métathéorie

- **Non-catégoricité gardée** dans `contenu/metatheorie/lowenheim-skolem.ts`, section « Non-catégoricité des théories
  infinies » ; **réduite** dans `contenu/predicats/theories.ts` (théorème et paragraphe, puis théorème-rappel avec
  renvoi). La définition de la catégoricité et le test de Łoś-Vaught restent dans theories.ts, sur lesquels
  lowenheim-skolem.ts s'appuie. **Fusionné** : le compromis expressivité contre complétude et compacité (avec renvoi
  vers Lindström) et une carte « Les réels » ((ℝ, <, +, ×) a des modèles dénombrables, ainsi les réels algébriques,
  élémentairement équivalents à ℝ selon Tarski).
- **Ensembles gardés** dans `contenu/metatheorie/ensembles.ts`, section « Les axiomes de ZF » ; **réduits** dans
  theories.ts, section « Une théorie, la théorie des ensembles » (liste d'axiomes, cartes Z, ZF, ZFC, paragraphe sur le
  codage), puis un paragraphe de rappel et un renvoi. **Fusionné** : liste de 1908 avec le choix et conventions Z/ZC ;
  Z, ZF et ZFC ne démontrent pas les mêmes énoncés ; réciproque de l'extensionnalité par les lois de l'identité ;
  exemple de la réunion ({{1, 2}, {3}, {4, 5}}) ; inclusion comme abréviation éliminable ; axiome de l'ensemble vide
  et son unicité. La phrase confuse « une même théorie peut avoir plusieurs axiomatisations, et deux axiomatisations
  ne démontrent pas les mêmes énoncés » disparaît au profit de « trois théories différentes ».

## 16. « Invalide n'est pas fallacieux »

- **Gardée** : `contenu/argumentation/sophismes.ts`, section « Qu'est-ce qu'un sophisme, et que faire d'un
  sophisme ? ».
- **Réduite** : remarque « invalide ou fallacieux ? » de `contenu/syllogistique/organon.ts`.
- **Fusionné** (seule retouche de sophismes.ts, une proposition) : la faute de la pétition de principe n'est pas de
  forme, mais de dialogue.

## Erreurs du site corrigées

- necessaire-dieu.ts, exemple de l'olivier : « son inexistence était impossible de réaliser par un autre » disait
  l'inverse de ce qu'il fallait. Remplacé par : son existence était impossible par un autre (*mumtaniʿ bi-ghayrihi*),
  faute de ses causes, sans être impossible en elle-même.
- quantificateurs.ts : lecture « tel que » du deux-points après ∀ (voir 6).
- paradoxes/ensembles.ts : deux renvois vers le mauvais chapitre (voir 7).
- theories.ts : phrase confuse sur les axiomatisations (voir 15).

## Doublons repérés, non traités

- `philosophie/analytique/metaphysique-analytique.ts` (fichier interdit) développe deux fois la régression de Bradley
  (« Fond et forme : la régression de Bradley », « La régression de Bradley, dans sa forme d'origine »). Il faudrait la
  réduire à un rappel avec renvoi vers candidats.ts, ou arbitrer entre ces deux places.
- `philosophie/analytique/davidson-kripke-putnam.ts` (fichier interdit), remarque « deux dimensions » : même
  explication de « l'eau est H₂O » ; un renvoi vers necessite-reference.ts suffirait.
- L'objection « Untel pense » (critère de Dawānī) est exposée dans tradition.ts (section « Le réel ») et dans
  commentaires.ts (argument formalisé, avec Khafrī), avec la même réponse. Hors de ma liste ; à arbitrer
  (commentaires.ts semble la place naturelle).
- La preuve d'Ibn Sīnā est exposée sous deux angles, la forme modale dans arguments.ts et la structure des prémisses
  dans necessaire-dieu.ts. Elles se recoupent sur les œuvres, le nom *burhān al-ṣiddīqīn* et la chaîne infinie ou
  circulaire ; elles se renvoient déjà l'une à l'autre. Laissé.
- langage.ts, carte « Comment les lire », recoupe légèrement « Les lectures françaises » de quantificateurs.ts ; elle
  renvoie déjà ailleurs. Laissé.

## Chiffres et tests

- 16 doublons traités ; 27 fichiers modifiés ; aucun exercice ajouté ni retiré ; aucune notion ni section renommée.
- Tests par chapitre : 0 erreur, 0 avertissement pour chacun des 27 fichiers.
- `npx tsx tests/test-logique-contenu.mts` : 315 chapitres, 15 230 exercices, 0 erreur, 0 avertissement.
- `npx tsx tests/test-logique-symboles.mts` : 237 symboles, 0 erreur, 0 avertissement.
