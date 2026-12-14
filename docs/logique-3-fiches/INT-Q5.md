# LOGIQUE-3 : rapport de l'intégrateur Q5 (module `predicats`)

Fichiers modifiés : `src/lib/logique-formelle/contenu/predicats/deduction.ts` et `resolution.ts`. Aucun autre fichier
(ni `index.ts`, ni `carte.ts`). Sources consultées comme données : Heil (`logique-premier-ordre`, p. 195, 209-210, 224-225),
Mesnil (`logique-complet-max`, p. 152-153, 170), Roegel (`logique-raisonnement-notion-de-base`, p. 39-41).

## Manques

Lignes de la section « ### predicats » qui visent mes fichiers, et erreurs de source signalées dans les fiches :

- [L-logique-premier-ordre-3 p. 209-210] EG sur une partie de ligne ($Fa ∧ Ga$ ↛ $∃x Fx ∧ Ga$ en un pas ; $¬(Fa ∧ Ga)$ ↛ $¬∃x(Fx ∧ Gx)$) : ajouté (deduction, « Erreurs typiques », carte « Appliquer ∃I à une partie de ligne », avec les deux généralisations correctes ; exercices dx59 (contre-modèle), dx60 (preuve)). Le moteur refuse bien les deux pas fautifs (vérifié).
- [L-logique-premier-ordre-3 p. 220-221] clause (ii) de UG, l'exemple de la crinière : ajouté (deduction, « Pourquoi ces conditions : les preuves fausses », faute n° 8, preuve corrigée $∀x(Mx → Qx) ⊢ ∀x((Hx ∧ Mx) → Qx)$ ; exercice dx67, autre antécédent conjonctif).
- [L-logique-premier-ordre-3 p. 221] Old Regret, UG dans une supposition qui contient le nom : ajouté, transposé (Bucéphale) (deduction, faute n° 8 : preuve fausse, contre-modèle à deux éléments, nuance « ce n'est pas la sous-preuve qui interdit ∀I, c'est le nom dans une hypothèse ouverte », avec renvoi à la preuve de monotonie ; exercice dx66).
- [L-logique-premier-ordre-3 p. 229] =I pour fournir le témoin, $Ab ⊢ ∃x(Ax ∧ x = b)$ : ajouté (deduction, « L'identité », preuve directe en quatre lignes au lieu de la preuve indirecte de Heil ; exercice dx63, variante $Pc ⊢ ∃x(x = c ∧ Px)$).
- [L-logique-premier-ordre-3 p. 234-235] trichotomie « recopie / ingéniosité / invalidité » : ajouté (deduction, « Comment trouver une preuve », remarque « je ne trouve pas de preuve : que conclure ? » : trois explications, l'échec ne tranche pas, pas de test comme la table de vérité, seul un contre-modèle établit l'invalidité, la quatrième explication exclue par la complétude ; exercice dx64). La partie « méthode du contre-modèle » reste à semantique.ts (Q4), qui peut renvoyer ici.
- [L-logique-premier-ordre-2 p. 199-200] règles de remplacement appliquées sous un quantificateur ou à une partie quantifiée : ajouté (deduction, « D'autres présentations des mêmes règles », carte « Remplacer sous un quantificateur », quatre exemples transposés ; exercice dx68).
- [L-prop-3 p. 40-41] note de Roegel sur la conservation de la formule quantifiée dans G∀ et D∃ : ajouté (deduction, « Le calcul des séquents du premier ordre », § « Pourquoi on recopie la formule quantifiée » : les deux règles n'introduisent pas vraiment le quantificateur ; la copie ne coûte rien, elle finit dans les axiomes ; exercice dx71).
- [L-prop-3 p. 41, note 1] variantes sans conservation : déjà présent (même paragraphe : LK, où la contraction remplace la copie ; tableaux à variables libres, où le terme est remplacé par une variable sous contraintes).
- [L-logique-complet-max-2 p. 170, « Erreurs »] condition de ∃E incomplète chez Mesnil (« ni dans P ni dans Q ») : condition complète déjà présente (cartes de la vue d'ensemble, définition « nom nouveau ») ; ajouté (deduction, faute n° 9 « un témoin qui figure dans une prémisse » : preuve fausse, contre-modèle, piège « la condition qu'on oublie », preuve corrigée ; exercices dx61, dx62). L'erreur n'est pas reprise : la troisième clause est rétablie.
- [L-logique-premier-ordre-3 p. 209-210, 214, 224, 275, 291, « Erreurs »] étiquettes de Heil mal traduites (EG noté « IE », UI déformé, EI/IE) : ajouté (deduction, carte « UI, EG, IE, UG (Heil) » réécrite avec les sigles anglais et la correspondance exacte UI = ∀E, EG = ∃I, EI/IE = ∃E, UG/GU = ∀I ; piège « les étiquettes de la traduction française de Heil », qui apprend à retrouver la règle d'après ce que fait la ligne ; exercice dx65). Vérifié dans la source (p. 195, 224-225).
- [L-logique-complet-740-pages-3 p. 556] symboliser puis prouver « quelqu'un aime tous ceux qui aiment tous ceux qu'il aime » : la preuve existait (exercice dx51, sans phrase) ; ajouté l'étape de symbolisation (exercice dx69, formaliser) et la phrase française dans la consigne de dx51.
- [L-logique-complet-max-2 p. 152-153] règle de dépendance : la règle était présente (faute n° 4) ; ajouté (deduction, après la faute n° 4 : exemple « une copie d'analyse qui oublie la dépendance », remarque « une règle de métier, une règle de logique » : Durand-Guerrier et Arsac 2003, vingt enseignants sur vingt et un, paradoxe didactique ; exercice dx70). La copie de topologie d'origine est écartée au profit d'une transposition d'une ligne (elle demande compacité et distance inférieure, trop techniques ici). La ligne nomme aussi quantificateurs.ts (Q2) : un renvoi suffit de ce côté.
- [L-so-1 p. 5] loi de Peirce, étages minimal / intuitionniste / classique : déjà présent ailleurs (intuitionniste/deduction.ts, cartes « Logique minimale / intuitionniste / classique » et section « Les principes classiques sont équivalents entre eux », Peirce compris) ; renvoi ajouté (deduction, « D'autres présentations… », remarque « trois étages, mêmes règles des quantificateurs »). Fait vérifié : Peirce seule au-dessus de la logique minimale ne donne pas l'ex falso ; d'où la formulation « au-dessus de l'intuitionniste ».
- [L-pred-1 p. 2] « certains étudiants assistent à tous les cours… » : déjà présent sous forme transposée, même forme logique (deduction, « ∀I et ∃E : les règles à condition », exemple « de la phrase à la preuve », lecteurs et livres). La ligne cite aussi raisonnements.ts (Q6).
- [L-pred-1 p. 30] $∀x∀y(Rxy ↔ x = y) ⊢ ∀x Rxx$ : la ligne vise identite.ts (Q3) ; déjà présent dans deduction (exercice dx42, et phrase de « L'identité ») : Q3 peut y renvoyer.
- [L-pred-1 p. 15] barbier en exercice de formalisation : vise formalisation.ts (Q2) ; le barbier est présent ici en preuve (deduction) et en factorisation (resolution), sans changement.
- [L-logique-complet-max-1 p. 94-95] Selden et Selden : vise raisonnements.ts ou formalisation.ts (Q6, Q2), « proche » de deduction seulement ; laissé.
- [L-prop-3 p. 34] logiques équationnelle et de Horn comme fragments : vise pourquoi.ts (Q1), déjà traité par Q1 (remarque « des fragments entre le propositionnel et le premier ordre », qui renvoie à « Unification et résolution ») ; rien à ajouter ici.
- [L-pred-1 p. 9] « F conséquence de T ssi T ∪ {¬F} n'a pas de modèle » : vise semantique.ts (Q4) ; resolution l'énonce déjà sous forme clausale.
- resolution.ts : aucune ligne PARTIEL ou ABSENT de la matrice ne le vise comme fichier à modifier (il n'y est cité qu'en appui). [L-prop-3 p. 40, « Erreurs »] variable au lieu d'un terme dans G∀ et D∃ : déjà corrigé dans deduction (remarque « Il faut distinguer les deux sortes de lettres »).
- Plancher `predicats`, notions qui relèvent de mes chapitres : skolémisation, Herbrand, unification, Prolog / clauses de Horn, toutes « présent » : déjà présent (resolution ; Skolem aussi dans lois.ts). Aucune notion « absent ? » ni « insuffisant ? ».

## Débutants

**deduction.ts**

- ∀E, ∃I, ∀I, ∃E (notions toutE, existeI, toutI, existeE) : chaque carte de la vue d'ensemble dit maintenant la règle à voix haute (« ce qui vaut pour tous vaut pour celui-ci », « celui-ci convient, donc quelqu'un convient », « prouvé d'un individu pris au hasard, sans rien supposer de lui », « appelons a l'un d'eux, sans rien savoir d'autre de lui ») avec un exemple de la vie courante (la convocation, l'exercice fini, la boîte à ouvrir, la tarte et ses doigts collants) ; lecture de $φ(t)$ (« φ de t ») dans la définition d'instance. Exercices dx57, dx58 (niveau 1).
- ∀I trop tôt (toutI, conditions, erreurs) : preuve fausse (Bucéphale), contre-modèle, nuance, puis preuve corrigée (crinière) ; carte d'erreur renvoyant à la faute n° 8 ; À retenir complété (« ferme d'abord l'hypothèse, puis généralise ») ; dx66 (niveau 3), dx67 (niveau 3).
- Témoin déjà employé (existeE, conditions) : preuve corrigée ajoutée à la faute n° 3 (deux témoins, deux noms) ; faute n° 9 complète (preuve fausse, contre-modèle, piège, preuve corrigée) ; À retenir complété (« prémisses comprises ») ; dx61, dx62 (niveau 2).
- Dépendance d'un témoin (conditions) : exemple d'une copie d'analyse et remarque sur la règle de métier ; dx70 (niveau 4).
- ∃I sur une ligne entière (existeI, erreurs) : carte avec le cas grave sous négation ; dx59, dx60.
- Stratégie (strategie) : remarque « je ne trouve pas de preuve : que conclure ? » ; dx64 (niveau 2) ; de la phrase à la preuve : dx69 (niveau 4) et consigne de dx51 (niveau 5).
- Identité (identite) : =I qui fournit un témoin ; dx63.
- Présentations (presentations, cq) : sigles de Heil, piège sur les étiquettes, remplacement sous un quantificateur, trois étages ; dx65 (niveau 2), dx68 (niveau 3).
- Séquents (sequents-po) : pourquoi ∀G et ∃D « n'introduisent » pas vraiment leur quantificateur ; dx71 (niveau 4).

**resolution.ts**

- Vue d'ensemble (clausale, skolem, unificateur, resolvante) : l'idée en deux phrases (réfuter la négation, image de l'enquêteur) et cartes « les trois gestes » (mettre en clauses, unifier, résoudre), avec l'exemple de la mère.
- Skolémisation (skolem) : lecture « le témoin choisi pour… », $m(x)$ « la mère de x », constante pour un témoin sans ∀ ; piège « une constante de Skolem à la place d'une fonction » (fausse réfutation d'un ensemble satisfiable, et rôle du test d'occurrence) ; u49 (niveau 3), u52 (niveau 4).
- Substitutions (substitution) : lecture de x ↦ t (« x devient t ») et de Eσ (« E sous σ »).
- Unification (unificateur, robinson) : intuition des fiches à trous (« ___ habite à Lyon »), variables des deux côtés, noms qui ne changent jamais ; u48 (niveau 1), u50 (niveau 3).
- Résolution (refutation, resolvante, corr-compl) : exemple travaillé de bout en bout en sept étapes (« tout le monde a une mère » : traduire, nier, skolémiser, clauses, deux résolutions avec leurs mgu, lecture de la substitution finale) ; À retenir « la marche à suivre » ; u51 (niveau 5 : l'argument ∀∃ → ∃∀, invalide, que le test d'occurrence bloque).

## Répétitions

Réduites dans mes fichiers (rappel d'une ligne et renvoi) :

- deduction, « L'identité » contre identite.ts (Q3), « L'identité en déduction naturelle » : la définition des règles, le paragraphe sur les remplacements partiels, la preuve de la symétrie et la méthode pour distinguer deux noms sont réduits à un rappel et un renvoi ; restent ici l'identité avec les quantificateurs et les termes (∀x x = x, =I pour un témoin, f(a) = f(b), loi de Leibniz universelle). La version d'identite.ts est la version de référence : Q3 ne doit pas la réduire.
- deduction, histoire « la condition de variable propre » contre propositionnelle/deduction-naturelle.ts (« Jaśkowski, Gentzen, Fitch ») : ne garde que la variable propre ; renvoi pour le reste.
- deduction, carte « Supposition déchargée » : la redéfinition de la décharge (déjà dans la déduction naturelle propositionnelle, et dans le paragraphe d'ouverture de la même section) devient un renvoi.
- resolution, remarque « élaguer l'espace de recherche » contre propositionnelle/resolution.ts (« Stratégies de résolution ») : tautologies et subsomption en rappel ; seule la subsomption par substitution, propre au premier ordre, est expliquée.

Doublons repérés hors de mes fichiers (à traiter par leur intégrateur ou par le coordinateur) :

- predicats/lois.ts (Q4), histoire « de Skolem à Herbrand, puis à la machine » : elle redit, en plus court, l'histoire « de Herbrand à Prolog » de resolution.ts ; à réduire côté lois.ts en un rappel et un renvoi.
- predicats/quantificateurs.ts (Q2) : la règle de dépendance est maintenant illustrée dans deduction (faute n° 4) ; un renvoi suffit.
- predicats/semantique.ts (Q4) : la trichotomie de Heil est dans deduction (« Comment trouver une preuve ») ; un renvoi suffit.
- predicats/arbres.ts, « Pourquoi le nom doit être nouveau », et deduction, faute n° 3 : même idée dans deux systèmes de preuve (règle δ, ∃E), avec un renvoi déjà présent ; gardés tous les deux.
- metatheorie/completude.ts, remarque « la résolution » : résumé de la preuve détaillée dans resolution (« Correction et complétude de la résolution ») ; pourrait y renvoyer.

## Erreurs

- resolution, « Des formules aux clauses » : la skolémisation était annoncée comme « huitième étape » de la liste ; c'est la sixième. Corrigé.
- Aucune erreur de source reprise : la condition d'∃E incomplète (Mesnil) et les étiquettes fautives (traduction de Heil) sont signalées et corrigées dans le texte.

## Chiffres

- Sections ajoutées : 0 (tout complète des sections existantes). Notions ajoutées : 0 (les ajouts relèvent de notions existantes, chacune avec au moins deux exercices).
- Blocs : deduction +16 (3 preuves corrigées, 1 preuve =I, 2 fautes complètes, 1 exemple, 2 remarques, 2 pièges) et 2 cartes, 3 blocs retirés comme répétitions ; resolution +6 (vue d'ensemble, intuition de l'unification, exemple pas à pas, piège).
- Exercices : deduction 88 → 103 (dx57 à dx71), resolution 46 → 51 (u48 à u52).
- Tests : `test-logique-chapitre` sur les deux fichiers : 0 erreur, 0 avertissement. `test-logique-symboles` : 237 symboles, 0 erreur. `test-logique-contenu` : 315 chapitres, 15 003 exercices, 4 erreurs, toutes hors de mes fichiers (propositionnelle/resolution, metatheorie/codage : fichiers d'autres intégrateurs en cours de modification).
