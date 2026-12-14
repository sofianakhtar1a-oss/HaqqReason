# LOGIQUE-3 — rapport de l'intégrateur P2 (propositionnelle : tables, tautologies, consequence)

Fichiers modifiés : `src/lib/logique-formelle/contenu/propositionnelle/tables.ts`, `tautologies.ts`, `consequence.ts`.
Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`). Les deux lots de sources d'abord en attente ont été lus ensuite (fiches L-prop-1 et L-prop-3) : voir la section « Complément L-prop » en fin de rapport.

## Manques

Matrice, section « ### propositionnelle » (lignes qui visent mes trois fichiers) :

- [L-logique-complet-740-pages-3 p. 668] équivalence préservée par substitution uniforme ; table de ¬¬A⇔A (2 lignes) contre ¬¬(B→C)⇔B→C (4 lignes) : ajouté (consequence, « Remplacer, enchaîner, démontrer sans table » : thm « substitution uniforme dans une équivalence » avec preuve, paragraphe « les lois sont des schémas » 2/4/16 lignes ; notion `substitution-equiv`, exercices c54, c55, c56) ; énoncé du « théorème de substitution » de tautologies rendu précis et relié.
- [L-logique-complet-740-pages-2 p. 332-335] séries « preuve ou table » : ajouté, transposé (tautologies m39 `p ∨ (¬p ↔ p)`, m40 `¬(p → (q ∨ q))` ; consequence c59 `¬(p ∨ (q ∨ r)) ⊨ ¬r`, c60 `¬(p ∧ (q ∨ r)) ⊭ ¬r`, c61 cohérence de deux ensembles) ; les autres énoncés ont déjà leurs équivalents de même type.
- [L-logique-complet-max-1 p. 45] loi logique (Aristote) / règle d'inférence (stoïciens) : ajouté (consequence, « Conséquence et implication », histoire « loi ou règle : une vieille question ») ; présenté comme la lecture de Łukasiewicz, contestée par Corcoran et Smiley, avec renvois à syllogistique/stoiciens (« Les thèmes et l'analyse des arguments ») et syllogistique/moderne (« Une syllogistique axiomatique »).
- [L-logique-complet-max-1 p. 40-41] vérité / validité d'une loi / validité d'un raisonnement chez Aristote : laissé à son intégrateur (la ligne vise metatheorie/metalangage ou predicats/semantique) ; consequence garde la distinction vérité/validité par un rappel vers raisonner.
- [L-logique-complet-max-2 p. 166, note 8] « … donc … » jugé valide ou non, ni vrai ni faux (Mesnil) : déjà présent (raisonner, « La validité », intertitre « « Donc » n'est ni vrai ni faux », les quatre « donc » ; connecteurs, « « Si… alors » contre « donc » ») ; renvoi ajouté (consequence, remarque « la validité préserve la vérité… », réduite à un rappel).
- [L-logique-complet-max-2 p. 207] théâtre/danse, (A∨B)→C ≡ (A→C)∧(B→C) : ajouté (tautologies, « Les lois de l'implication », ex « un « ou » dans la condition devient un « et » entre deux règles », exemple transposé du gala ; exercice m41 sur la faute qui garde le « ou », qui donne en fait (p ∧ q) → r). La loi était déjà là (thm « disjonction des cas, en formule » ; formalisation, carte « Si p ou q, alors r »).
- [L-logique-complet-max-2 p. 209] quatre formes de A⇒B, transitivité, « A⇒B⇒C », implication sans rapport : déjà présent (tautologies : définition par ∨, négation, contraposition, transitivité ; connecteurs : piège « la flèche dans les manuels et dans les copies » pour A⇒B⇒C, ex « des implications vraies qu'on n'énonce pas » pour « 2 est pair ⇒ cercle » ; langage : piège « p → q → r n'est pas une chaîne de raisonnement »).
- [L-logique-complet-max-3 p. 276] cas (***) « pas possible » du tableau : ajouté (tautologies, ex « absorption conditionnelle », quatrième cas, p → ¬q ≡ ¬(p ∧ q) ; exercice m42). Cas (*), (**), (****) déjà présents.
- [L-logique-complet-max-3 p. 280-281] former des implications/équivalences parmi trois propositions : ajouté (consequence, exercice c58 sur x² = 4, x = 2, x = ±2, notion `plus-fort`).
- [L-logique-complet-max-4 p. 382-383, 386] circuit, fixer un modèle avant de juger : ajouté sous forme transposée (tables, « Lire une table », ex « un boîtier à six réglages », modèle fixé d'avance) ; la conjecture 1 et « je suis certain » restent dans formalisation (P3).
- [L-logique-complet-max-4 p. 384-385] conjectures 2, 3, 4 : ajouté pour « fausse malgré presque que des exemples ou hors-sujet » et pour la vérification de tous les cas (boîtier) ; « aucun exemple et pourtant fausse » et « vraie à vide » : déjà présents (connecteurs, cartes de « Tester une implication… » ; consequence n41, n42) → renvoi.
- [L-logique-complet-max-4 p. 385] exhaustivité sur un nombre fini de cas, tableau qui n'est pas une table de vérité : ajouté (tables, ex du boîtier : « preuve complète, comme une table de vérité » ; notion `classement` renommée ; exercices t52, t53). Le second point était déjà dans le piège « classer des cas n'est pas dresser une table de vérité ».
- [L-logique-complet-max-6 p. 625-626] activité Vrai/Faux de Sixième : vise connecteurs (P1), laissé.
- [L-logique-complet-max-6 p. 629] « PA = PB donc P milieu de [AB] » : déjà présent (predicats/raisonnements, ex « réciproques vraies, réciproques fausses en géométrie ») ; ajouté côté consequence l'idée « une figure est un cas » (déf. « cas ») et un exercice transposé (c57, le losange).
- [L-logique-complet-max-6 p. 642-646] circuit de l'IREM, sens de « hors-sujet », implication instanciée : déjà présent (predicats/raisonnements, déf. « énoncé général et instance », piège « « c'est vrai », mais de quoi ? » ; connecteurs, « Tester une implication… ») ; complété par le boîtier (tables). Les lignes p. 642-643 et 644 visent connecteurs (P1).
- [L-logique-premier-ordre-1 p. 64-65] loterie, « le monde réel est une ligne de la grande table » : renvoi ajouté (tables, rem « conditions de vérité et valeur de vérité » : une phrase + renvoi à consequence, déf. « valuation et monde possible ») ; l'exemple de la loterie lui-même écarté (il redirait l'exemple de Vénus déjà présent).
- [L-logique-premier-ordre-2 p. 127-129] invalidité par une seule ligne, disposition horizontale : déjà présent (tables, « La méthode abrégée », intertitre « Écrire l'argument sur une ligne », ex « un essai manqué, puis réussi »).
- [L-prop-2 p. 12-13] « antilogie » : ajouté (tautologies, déf. « tautologie, contradiction, contingence » ; exercice m38).
- [L-theorie-de-l-argumentation-l-1 p. 28] valuation notée {a, b} : déjà présent (tables, « Valuations en ensembles… », déf. « valuation et ensemble des lettres vraies », exercices u8, u19).
- [L-logique-premier-ordre-1 p. 26-28] table de vérité comparée au tableau de valeurs de x ↦ x² : vise connecteurs (P1), laissé ; je ne l'ai pas mis dans tables pour éviter un doublon.
- [L-logique-complet-max-2 p. 206-207] φ(p∧q) = φ(p) ∩ φ(q) : déjà présent en substance dans tables (déf. « l'ensemble des modèles », Mod(φ ∧ ψ) = Mod(φ) ∩ Mod(ψ)…) ; la version « ensemble des x » vise connecteurs ou predicats/relations, laissée.
- [L-pred-1 p. 9] « T ⊨ F ssi T ∪ {¬F} n'a pas de modèle » : déjà présent pour le propositionnel (consequence, thm « conséquence et réfutation ») ; renforcé (notion `refutation`, exercices c50, c51). La version du premier ordre relève de predicats.

Plancher :

- Théorème de la déduction (forme sémantique) : vérifié, déjà présent (consequence, thm « déduction sémantique » et preuve, exercices c11, c12, c13, c14, c38, c42, n34) ; mis en perspective par l'histoire « loi ou règle ».
- Dualité : insuffisant (une remarque, aucun exercice) → ajouté (tautologies, « Les lois de la conjonction… », intertitre « Le principe de dualité » : déf. « formule duale » lue à voix haute, thm en quatre points avec preuve — duale ≡ négation de la formule aux lettres niées, équivalences conservées, tautologie ↔ contradiction, conséquence renversée —, ex, piège « la duale n'est pas la négation » ; notion `dualite` ; exercices m34, m35, m36, m37).
- Paradoxes de l'implication matérielle : vérifié, déjà présent (connecteurs, « L'implication matérielle et ses pièges » ; tautologies, cartes, table, ex, piège des quantificateurs) ; doublon de théorème réduit (voir Répétitions) ; renvoi ajouté vers la pertinence et le paraconsistant après l'explosion (consequence).
- Substitution uniforme : vérifié, déjà présent (tautologies, « Substituer : de la lettre à la formule » ; consequence, thm « substitution dans une conséquence ») ; complété pour l'équivalence (ci-dessus).
- Interpolation de Craig : metatheorie n'en a pas de section (une simple mention dans metatheorie/prouvabilite.ts), donc un renvoi n'y menait à rien. Ajouté un énoncé court dans consequence (« Les propriétés de ⊨ », intertitre « Ce que prémisse et conclusion partagent : l'interpolation » : thm avec preuve élémentaire, ex, cas sans lettre commune relié à l'explosion et au « partage des variables » de la pertinence, rem Craig 1957 et renvoi à sequents, carte « Interpolation de Craig ») ; notion `interpolation`, exercices c52, c53. À signaler à l'intégrateur de metatheorie.

## Débutants

- **tables** — table de vérité : intuition (« inventaire de toutes les situations »), image du cadenas pour 2ⁿ, exemple travaillé en six étapes pour (p → q) ∧ ¬q avec table de contrôle, exercices t49 (niv. 1) et t50 (niv. 2). Lecture des symboles : v(p) « v de p », v ⊨ φ « v satisfait φ », v ⊭ φ ; exercice t51 (niv. 1). Lire une table : exemple du boîtier (tous les cas passés en revue), exercices t52 (niv. 2), t53 (niv. 3).
- **tautologies** — statuts : ⊨ φ lu « φ est valide », « antilogie », exemple travaillé « une contradiction cachée, pas à pas », exercices m38 (niv. 1), m39, m40, m43 (niv. 2). Dualité traitée de bout en bout (intuition, définition, lecture, théorème, exemple, piège, « À retenir », exercices niv. 2 à 4). Exemple de la vie courante pour (p ∨ q) → r et son piège (m41) ; quatrième cas de l'absorption conditionnelle (m42).
- **consequence** — conséquence : exemple courant (la porte et la clé), Γ lu « gamma majuscule », Γ ⊨ φ lu « Γ entraîne φ », Γ ⊭ φ ; repère historique Bolzano (1837) et Tarski (1936) ; exercice c62 (niv. 1). Équivalence : intuition (« la même chose avec d'autres mots »), exemple du bus, φ ≡ ψ et φ ≢ ψ lus à voix haute ; exercice c63 (niv. 1). « À retenir » ajouté à la section « Les propriétés de ⊨ », qui n'en avait pas. La figure comme « cas » (c57).

## Répétitions

Réduites à un rappel et un renvoi :

- tables, rem « vérité nécessaire » → une ligne + renvoi à consequence (« La conséquence dans la langue : cas, possibilité, force »).
- tautologies, thm « de deux propositions, l'une implique l'autre » (déjà démontré dans connecteurs, thm « De deux implications opposées, l'une est toujours vraie ») → rappel dans la carte correspondante + renvoi.
- tautologies, déf. « substitution : la définition par récursion » (déjà dans langage, « Induction structurelle : définir et prouver ») → rem de rappel ; notation alignée sur langage (φσ au lieu de subst(φ, σ)).
- tautologies, double sens de « cohérent » → renvoi à consequence (« Ensembles cohérents… »).
- consequence, rem « la validité préserve la vérité… » (déjà dans raisonner, « La validité ») → rappel + renvoi.
- consequence, paragraphe « La méthode abrégée pour un argument » (déjà dans tables) → rappel + renvoi.
- consequence, rem « comment se nomment et se lisent ⊨ et ⊢ » → ne répète plus les lectures données dans la définition.
- consequence, carte « ⇒ » (même chose que la déf. « ⇒ et ⇔ » du même chapitre) → renvoi.
- consequence, cartes « ≡ contre ↔ » (même chose que le piège « ↔ n'est pas ≡ » de connecteurs) → paragraphe de rappel + renvoi.
- consequence, étiquettes de lois : « Comm » → « Com », et « Id » signalé comme « Taut » chez Copi et Heil, comme dans deduction-naturelle.

Doublons repérés hors de mes fichiers (non modifiés) :

- raisonner (« Validité et vérité », les quatre « donc ») et connecteurs (« « Si… alors » contre « donc » ») disent la même chose sur le « donc » (P1).
- raisonner, piège « une implication vraie n'est pas une conséquence » ≈ consequence, piège « → vrai ici et maintenant, ou ⊨ partout » (raisonner renvoie déjà à consequence ; acceptable).
- deduction-naturelle (carte « Les noms de ces remplacements ») et consequence (« Citer la loi à côté de chaque pas ») : deux catalogues d'étiquettes ; noms harmonisés de mon côté.
- Risque : la ligne [max-2 p. 608-611] (divisibilité par 10, De Morgan) vise connecteurs ; tables a déjà l'exemple de la divisibilité par 6 (ex « le « et » et le « ou » construits avec des nombres », exercices u13, u14).

## Erreurs

Corrigées dans mes fichiers :

- tautologies, rem sur la loi de Clavius : « Aristote la connaissait déjà dans les *Premiers Analytiques* » est faux. Le schéma vient d'un fragment du *Protreptique* ; les *Premiers Analytiques* (II, 4) soutiennent au contraire qu'une même chose ne peut découler d'une proposition et de sa négation (idée reprise par les logiques connexives). Texte corrigé.
- tautologies, thm « théorème de substitution » : « toute instance d'une équivalence est une équivalence » était ambigu → « une même substitution appliquée aux deux formules équivalentes donne deux formules équivalentes », avec renvoi.
- tautologies, déf. des statuts : la lecture « ⊨, « a pour conséquence », sans prémisse » ne se disait pas à voix haute → « φ est valide ».
- tautologies, histoire des trois principes : « la tradition scolastique y ajoute l'identité » adouci en « la tradition y ajoute ensuite l'identité » (la formule des « trois principes de la pensée » est surtout moderne).

Repérées ailleurs, à traiter par leurs intégrateurs :

- syllogistique/stoiciens.ts (vers l. 325) : « Avec Philon, c'est exactement la validité de la logique classique » est inexact. Un conditionnel associé vrai au sens de Philon (ici et maintenant) donne sa vérité matérielle, non la validité ; il faudrait « vrai dans tous les cas ».
- pertinence/paradoxes.ts (l. 159) : les logiques connexives y sont dites *refuser* ¬(p → ¬p) et (p → q) → ¬(p → ¬q). Elles les *adoptent* comme thèses (Aristote, Boèce), contre la logique classique qui les rejette.
- metatheorie : pas de section sur l'interpolation de Craig (plancher « insuffisant »).

## Chiffres

- Sections : 0 ajoutée (tables et consequence sont à 8 ; tautologies reste à 6). Intertitres ajoutés : « Le principe de dualité » (tautologies), « Ce que prémisse et conclusion partagent : l'interpolation » (consequence).
- Notions : +4 (`dualite` ; `refutation`, `substitution-equiv`, `interpolation`) ; 2 notions renommées (`classement`, `de-morgan-une`).
- Exercices : +29 (tables 85 → 90 ; tautologies 78 → 88 ; consequence 99 → 113).
- Tests :
  - `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement ;
  - `test-logique-symboles` : 237 symboles, 0 erreur ;
  - `test-logique-contenu` : 2 erreurs, toutes deux dans predicats/pourquoi.ts (« ¬p ∧ q » lu en `po`), un fichier d'un autre intégrateur ; aucune dans mes chapitres.

## Complément L-prop

Fiches L-prop-1 (Benferhat ; cours anonyme ; Dehornoy, chap. VI) et L-prop-3 (Roegel). Lignes PARTIEL ou ABSENT qui visent mes fichiers (aucune ne vise tautologies) :

- [L-prop-1/2 p. 52] évaluation définie par 1 − x, min, max : ajouté (tables, « De la valuation à la formule », déf. « l'algèbre des valeurs » : définition récursive complète en 0/1, y compris →, ↔, ⊕, ↑, ↓ ; exercices t54, t55). Le min et le 1 − x étaient déjà dits en passant.
- [L-prop-1/2 p. 53-61] calcul en min / max / 1 − x sur un arbre : ajouté, transposé (tables, « Calculer pas à pas », ex « le même calcul, en 0 et 1 » sur $(p ∧ q) ∨ (¬r ∧ s)$, avec d'autres lettres et une autre valuation, et un bloc `arbre`).
- [L-prop-1/3 p. 22] méthode de réduction « red » de Dehornoy : déjà présent (tables, « La méthode abrégée », intertitre « Une autre méthode : réduire aux constantes » : cartes des identités avec ⊤ et ⊥, thm « Simplification par les constantes » avec preuve, qui est F ≡ red(F), ex « décider une validité sans table » sur la même formule) ; ajouté la phrase qui justifie l'algorithme : φ est valide si et seulement si φ[⊤/p] et φ[⊥/p] le sont.
- [L-prop-1/1 p. 118-121] décomptes de modèles K1-K4 (7, 3, 3, 1) : déjà présent, transposé (consequence, exercices n05, n06, n26, n27, n28 : 7 modèles, puis 3, puis 1, puis 0 à l'incohérence) ; rien ajouté.
- [L-prop-3 p. 16] table de l'exportation, colonne par colonne, comme contrôle d'une équivalence : ajouté (consequence, « Remplacer, enchaîner, démontrer sans table », bloc `table` à toutes colonnes de ((p ∧ q) → ¬r) ↔ (p → (q → ¬r)) après la chaîne de l'exportation ; exercice c64, contrôle par la table de la distribution de → sur ∧).
- Erreurs des documents non reprises : l'attribution des tables de vérité à Wittgenstein (Roegel, p. 16) ; tables.ts donnait déjà Peirce, Post, Łukasiewicz et Wittgenstein. Le site ne dit pas non plus « distribuer ∨ sur ∧ » pour une FND (cours anonyme, p. 142).
- Autres lignes de ces fiches : elles visent langage, connecteurs, formalisation, formes-normales, resolution, sequents, metatheorie et predicats, et sont laissées à leurs intégrateurs.

## Recoupements signalés par P1

- « Exemple, contre-exemple, hors-sujet » : la meilleure place est connecteurs (section « Tester une implication : exemples, contre-exemples, hors-sujet »). Le piège de tables, « classer des cas n'est pas dresser une table de vérité », est réduit à un rappel avec renvoi. Il garde seulement ce qui est propre aux tables : la dernière colonne dit un rôle, non une valeur, et l'on retrouve la table de → en écrivant V, V, F.
- V/F contre ⊤/⊥ : la meilleure place est tables, où les valeurs sont définies et où v(⊤) = V est posé. La carte « Les constantes » de connecteurs y renvoie d'ailleurs déjà. J'ai fusionné le doublon interne de tables : la déf. « les deux valeurs de vérité et leurs noms » ne fait plus que renvoyer au piège « V et F ne sont pas ⊤ et ⊥ », qui reste l'explication complète ; la lecture « top » est laissée à langage. Côté P1, il reste trois rappels d'une ligne : la note de la fiche de ⊤ et la ligne du « À retenir » (connecteurs), et une phrase de la déf. « constantes ⊤ et ⊥ » (langage). Rien n'est à réduire de plus, sauf si le coordinateur veut fondre la note et la ligne du « À retenir », qui disent la même chose.
- J'ai aussi précisé, dans la déf. « l'algèbre des valeurs », que noter les valeurs {⊥, ⊤} revient à leur donner le nom des constantes, ce que ce cours évite.

Chiffres du complément : tables 90 → 92 exercices (t54, t55), consequence 113 → 114 (c64) ; aucune notion ni section nouvelle. Tests de chapitre relancés : tables 92, tautologies 88, consequence 114 exercices, 0 erreur, 0 avertissement.
