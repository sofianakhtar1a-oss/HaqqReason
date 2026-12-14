# INT-A2 — module `argumentation` : sophismes, refuter, justifier

Fichiers modifiés : `src/lib/logique-formelle/contenu/argumentation/sophismes.ts`, `refuter.ts`, `justifier.ts` (aucun autre).

## Manques

Lignes de la section « ### argumentation » de la matrice (et lignes voisines des fiches) qui visent mes trois chapitres. Plusieurs verdicts PARTIEL ou ABSENT étaient en réalité déjà traités dans l'espace Philosophie ou dans la Syllogistique : j'y ai mis un rappel court et un renvoi, sans répéter.

### sophismes.ts

- [L-argu-1 p. 8] Redéfinition explicite menant à l'équivoque ou à l'homme de paille : ajouté (sophismes, § « Sophismes du langage », fiche « Définition persuasive et redéfinition », forme légitime ; exemple inventé « drogue / café »).
- [L-argu-1 p. 8, n. 7] Test de prédictivité du « vrai Écossais » : ajouté (§ « Sophismes de présomption », fiche « Aucun vrai Écossais », forme légitime ; rattaché aux « espèces réelles » de Mill).
- [L-argu-1 p. 8-9] Sorite, reformulation graduelle de la seconde prémisse : renvoi (floue/vague.ts, déf. « le sorite en degrés ») avec un rappel d'une phrase, présentée comme une solution parmi d'autres (la fiche signale que Cruel en fait à tort la seule) ; faute de qui lie une décision binaire à un mot flou : ajouté (§ langage, ex. « le tas d'Eubulide, et un mot flou pour une décision tout ou rien », exemple transposé de la piscine).
- [L-argu-1 p. 16-17] Longueur de la boucle dans la pétition de principe : ajouté (fiche « Pétition de principe », forme légitime : une boucle d'équivalences en mathématiques informe sans justifier son départ ; « pourquoi il trompe » : boucle longue, idée reformulée). L'exemple de l'argument ontologique comme pétition n'est pas repris : Cruel présente comme un fait un jugement contesté.
- [L-argu-1 p. 17] Argument irréfutable : ajouté (fiche propre « Argument irréfutable (une thèse immunisée par construction) », en tête de « Protéger sa thèse contre toute objection », avec un paragraphe qui distingue immunisation par construction et après coup ; Popper, *Conjectures et réfutations*, vérifié ; forme légitime : les énoncés non empiriques ne sont pas des sophismes ; nouvelle notion `irrefutable`, 4 exercices).
- [L-dialectique-aristotenicienne-5 p. 476] « Sophisme » (*Topiques* VIII, 11, 162a) : ajouté (§ Aristote, rem. « le mot « sophisme » chez Aristote » : philosophème, épichérème, sophisme, aporème ; absent de tout le site). La glose de la fiche (« défaut du répondeur ») n'est pas reprise : le passage est une classification des raisonnements.
- [L-dialectique-aristotenicienne-5 p. 473] « Dialogue bien déficient » (164b13) : écarté (détail de vocabulaire des *Topiques*, sans valeur pour le lecteur de ce chapitre).
- [A-epistemiologie-espace-2 p. 124] Sorite chez Wittgenstein (« à vérifier dans sophismes.ts ») : déjà présent pour le sorite (fiche « Sophisme du continuum », ex. du tas ; floue/vague.ts) ; le volet Wittgenstein relève d'`analytique`.
- [A-islam-1 p-0019] Quantificateur limité par le contexte : hors de mes fichiers (la matrice l'envoie à `analytique/pensee-islamique`).

### refuter.ts

- [L-dialectique-hall-open-scienc-6 p. 403] Raisonnement par l'absurde / par l'impossible (*Topiques* VIII, 2) : déjà présent (syllogistique/dialectique.ts, rem. « voie directe ou voie indirecte ? », piège « absurde dialectique, impossible absolu ») ; renvoi ajouté dans le piège « les faux absurdes ».
- [L-dialectique-hall-open-scienc-2 p. 86] Invalider les rivales confirme la thèse (eau à 100 °C) : déjà présent (refuter, § « Réfuter : que veut-on… », rem. « réfuter les rivales pour soutenir une thèse ») ; la matrice le disait absent.
- [A-islam-2 p. 81] Objection 8 d'al-Rāzī (réduction à l'absurde par les concessions) : renvoi à poser depuis `analytique/pensee-islamique` vers refuter (rien à ajouter de mon côté).

### justifier.ts

- [L-dialectique-hall-open-scienc-2 p. 81-82] Quatre différences identité / non-contradiction, locutions atténuantes : déjà présent (philosophie/langage/sens-reference-verite.ts, § « Non-contradiction, identité et prétentions à la validité », cartes « Cause d'exclusion », « Objets », « Étendue », « Durée ») ; renvoi et rappel orienté argumentation (§ « Comparer les positions », rem. « ce qu'une prédication exclut », avec l'usage pratique des locutions « supposons que », « par exemple »).
- [… p. 84] Non-contradiction n'est pas déductibilité ; indépendance (Saccheri) : déjà présent (sens-reference-verite.ts ; syllogistique/modernes.ts, « Saccheri et l'indépendance de deux propositions ») ; lien ajouté (rem. « ce qu'une prédication exclut » et rem. « critiquer la déduction n'est pas renier la logique »).
- [… p. 86] Eau à 100 °C ; on n'examine que les rivales pertinentes : déjà présent (refuter) ; renvoi depuis la rem. « ce qu'une prédication exclut ».
- [… p. 113-114] Contre-exemples de « 2 + 2 = 4 » : ajouté (§ trilemme, piège « même « 2 + 2 = 4 » ? ») avec correction : les exemples montrent qu'une opération physique n'est pas une addition, non que l'arithmétique est fausse ; la thèse « l'arithmétique n'est pas absolument irréfutable » est ramenée au second théorème de Gödel ; exemples transposés (eau et alcool, températures, gouttes) ; renvoi à « Faillibilisme et histoire des réfutations » pour Euclide.
- [L-dialectique-hall-open-scienc-3 p. 163, n. 293] Duhem, la lumière : déjà présent (philosophie/sciences/faillibilisme.ts, intertitre « Les limites logiques de l'expérience cruciale ») ; la matrice le disait absent ; rappel court et renvoi (§ « Contraires, contradictoires », ex. « la lumière : corpuscules ou ondes ? »).
- [… p. 218] Test d'Einstein (décalage vers le rouge), question de Popper : déjà présent (faillibilisme.ts, « Deux conséquences de méthode ») ; renvoi depuis la fiche pratique (étape 7).
- [… p. 222] La « position » de Panis n'est pas le « programme de recherche » de Lakatos : ajouté (piège « ce qui n'est pas une réplique »).
- [L-dialectique-hall-open-scienc-4 p. 269] Objections et prétentions encore inconnues (Bitbol, d'Espagnat) : ajouté (§ statut de la position meilleure, puce « Précaire »).
- [… p. 278-279] Quand la traduction est-elle nécessaire : déjà présent (philosophie/sciences/paradigmes-choix.ts, rem. « Quand traduire ? ») ; rappel et renvoi (rem. « comparer sans tout traduire »).
- [L-dialectique-hall-open-scienc-6 p. 403] Absurde / impossible : rappel et renvoi (§ preuve directe et indirecte, rem. « par l'absurde ou par l'impossible ? », avec *Métaphysique* Γ 4).
- [L-dialectique-hall-open-scienc-7 p. 444-446] Objection de Kant au critère de scientificité : ajouté (§ « Limites, écueils… », rem. « l'objection de Kant » : concept apodictique de science, indécidabilité, versants positifs) ; absent du site.
- [… p. 451] La dialectique « formelle » au seul sens de l'universalité d'application (n. 867) : déjà présent (philosophie/sciences/progres-dialectique.ts, carte « 4. La forme ») ; rappel et renvoi (rem. « la déduction avec « meilleur que » »).
- [… p. 455-456] Axiomes non déductibles les uns des autres : ajouté (rem. « critiquer la déduction n'est pas renier la logique », exemple du postulat des parallèles).
- [… p. 456-457] Objection du tiers exclu, quatre valeurs ramenées à deux : ajouté (rem. « pas une logique plurivalente : l'objection du tiers exclu », en objection et réponse).
- [… p. 478-479] Second cercle (discussion et règles de la dialectique) : déjà présent (philosophie/connaissance/dialectique-rationalite.ts, § « Limites et portée ») ; paragraphe court et renvoi (§ « L'auto-validation »).
- [… p. 482] *Disputatio*, « penser, c'est comparer » : déjà présent (debattre.ts, rem. « des antécédents de la démonstration comparative » ; dialectique-rationalite.ts) ; une phrase et un renvoi (déf. « démonstration dialectique »).
- [L-dialectique-aristotenicienne-5 p. 460-463] Toulmin : titre français daté de 1958 : corrigé (« *The Uses of Argument*, 1958 ; trad. fr. *Les usages de l'argumentation*, PUF, 1993 » ; « trad. fr., p. 293 », page vérifiée dans la thèse de Panis). Le reste de la ligne (bibliographie des *Topiques*) vise la Syllogistique.
- [L-dialectique-hall-open-scienc-5 p. 312-313] Justification « constructive » : déjà présent pour l'idée (justifier, § statut de la position meilleure, Habermas) ; le nom de Wingert, détail, non ajouté.
- Lignes 140, 142, 145, 148, 157 de la section (Lakatos et les prosleptiques, Mach, Churchill, pièce de Bayes, Rambach) : cibles hors de mes fichiers (philosophie, debattre), non traitées.

### Plancher

Toutes les notions du plancher `argumentation` sont présentes. Vérifié pour mes chapitres : Hamblin, Walton et les questions critiques, Topiques, jadal et munāẓara (sophismes, refuter) ; pragma-dialectique : l'attribution des dix règles à van Eemeren et Grootendorst est désormais explicite dans sophismes (déf. « sophisme, paralogisme »).

## Débutants

### sophismes.ts

- **Chaque sophisme** : les fonctions `fal` et `arist` prennent un dernier argument `{ forme, trompe }`, affiché en « **Sa forme.** » (le squelette, des lettres à la place du contenu) et « **Pourquoi il trompe.** » (ce qui le rend convaincant). Rempli pour les 71 fiches modernes, la nouvelle fiche « argument irréfutable » et les 7 fiches d'Aristote sans descendant moderne (composition, division, accentuation, forme d'expression, *secundum quid*, conséquent, non-cause) ; les autres renvoient déjà à leur fiche moderne.
- Nouveau guide « Comment lire les fiches de ce chapitre » (fin de la première section).
- Exemples courants ajoutés aux fiches d'Aristote qui n'en avaient qu'un savant : composition (« celui qui ne sait pas nager peut nager »), forme d'expression (« le marché a décidé de punir cette entreprise »).
- « Pourquoi les sophismes trompent » : la cause de l'illusion selon Aristote (*Réfutations sophistiques*, 7, vérifié).
- « À retenir » complété (forme et raison de tromper ; argument irréfutable).
- Exercices : forme de l'*ad hominem* (g91), pourquoi trompent l'homme de paille, la pétition, le biais du survivant, la pente glissante chiffrée (g96, g92, g93, g95), cause de l'illusion chez Aristote (g97), validité du conséquent (g94), et les exercices des ajouts (g82-g90).

### refuter.ts

- Contre-exemple, réduction à l'absurde, distinguo : trois exemples **pas à pas**, chaque étape de la méthode numérotée et appliquée (l'ornithorynque contre « tous les mammifères… » ; « ne rien croire sans l'avoir vérifié soi-même » ; « j'ai le droit de donner mon avis »).
- Réduction à l'absurde : intuition « en une phrase » ; lecture à voix haute de $p → q$ et de $¬r$ ; Kant et Benjamin Constant (1797) comme exemple de la parade « assumer ».
- Espèces d'objection : cartes complétées (réfutation ajoutée ; incomplétude et insuffisance séparées ; Popper dans l'imprécision).
- Exercices r61-r67 (dont une validité calculée, r64).

### justifier.ts

- « Le chapitre en trois idées » en tête (intuition générale, exemple du garagiste).
- Piège « même « 2 + 2 = 4 » ? ».
- Critère de préférence : lecture à voix haute de la notation ensembliste ; exemple **pas à pas** « pourquoi la voiture ne démarre-t-elle pas ? » (trois positions, verdict, fait nouveau, équivalence, position nouvelle qui l'emporte, clause des résolutions fondées sur une prémisse réfutée).
- Ce qu'une prédication exclut, et l'usage des locutions atténuantes (nouvelle notion `exclusion`).
- Objections et réponses rendues explicites : tiers exclu, Kant, second cercle, Lakatos.
- Exercices j54-j65 (dont un calcul de préférences, j61).

## Répétitions

Réduites (dans le module) :
- `justifier` / `refuter` : définition de l'objection et ses cinq cartes en double. Gardées dans refuter (complétées), réduites dans justifier à un rappel et un renvoi.
- `refuter` / `justifier` : histoire du trilemme (Agrippa, Sextus, Albert) dans la carte « Prouve-moi cela… » : rappel et renvoi.
- `refuter` / `debattre` (A3) : *concedo, nego, distinguo, transeat* : réduit dans refuter (gardé *nego consequentiam* et le modèle de distinguo), renvoi à debattre.
- `sophismes` / `refuter` : forme légitime du renversement de la charge de la preuve : rappel et renvoi à « La charge de la preuve ».
- `sophismes` (dans le chapitre) : piège « le sophisme du sophisme » et fiche « Appel au sophisme » : piège réduit, renvoi à la fiche.
- `sophismes` / `evaluer` (A1, signalé par le coordinateur) : Neptune et Vulcain : rappel et renvoi à l'exemple « Neptune réussit, Vulcain échoue ».
- `sophismes` / `construire` (A1, signalé) : Mercier et Sperber : rappel et renvoi au piège « chercher des raisons pour la conclusion qu'on a déjà » ; gardé de mon côté le point propre au chapitre (l'enseignement de l'esprit critique change peu le raisonnement motivé).

Doublons avec d'autres modules (réduits de mon côté, ou à traiter de l'autre) :
- Syllogistique, `organon.ts` : rem. « tous les sophismes se ramènent-ils à l'*ignoratio elenchi* ? » (réduite chez moi à un rappel) ; rem. « invalide ou fallacieux ? », qui double mon piège « invalide n'est pas fallacieux » (gardé chez moi, principe du chapitre : à réduire côté Syllogistique) ; piège « composition et division : deux sens du mot », qui double mes remarques des fiches composition et division (mineur).
- Syllogistique, `dialectique.ts` : les cinq buts du sophiste (*Réf. soph.* 3) : réduit chez moi à un rappel et un renvoi.
- Syllogistique, `jeu-dialectique.ts` : formule du répondant devant une pétition de principe : réduite chez moi à un renvoi.
- Module `argumentation`, `dialogue.ts` (A3) : déf. « sophisme (conception pragmatique) » et cartes règle / sophismes recoupent ma déf. « sophisme, paralogisme » (Hamblin, Walton) : doublon partiel, laissé (base de mon chapitre), avec renvoi.
- Philosophie : les contenus de Panis déjà présents (sens-reference-verite, faillibilisme, paradigmes-choix, progres-dialectique, dialectique-rationalite) reçoivent des renvois depuis justifier, sans répétition.

## Erreurs du site corrigées

- justifier : « Toulmin (*Les usages de l'argumentation*, 1958) » mêlait le titre de la traduction française (1993) et la date de l'original ; corrigé, et la page 293 rapportée à la traduction.
- refuter : la carte « Incomplétude, insuffisance » confondait deux espèces d'objection de Panis et prêtait à « une théorie de la physique quantique » la prétention de décrire toutes les interactions ; réécrite (deux cartes ; exemple exact du modèle standard, trois interactions sur quatre).
- sophismes : les dix règles de la discussion critique semblaient attribuées à Walton ; attribution rendue à la pragma-dialectique (van Eemeren et Grootendorst).
- Erreurs de source non reprises : sorite « résolu seulement » par les degrés (Cruel) ; argument ontologique donné comme pétition (Cruel) ; « l'arithmétique n'est pas absolument irréfutable » (Panis), ramené au second théorème de Gödel.

## Chiffres

- sophismes : 8 sections (inchangé) ; blocs ajoutés : 1 fiche, 1 exemple, 1 remarque, 1 intertitre, 1 liste, 2 paragraphes (et une définition réduite en remarque de rappel) ; 78 fiches complétées (forme, pourquoi il trompe) ; notions 31 → 32 ; exercices 78 → 94 (+16).
- refuter : 9 sections ; 3 exemples pas à pas ajoutés ; notions 20 ; exercices 54 → 61 (+7).
- justifier : 8 sections ; blocs ajoutés : 1 intertitre et 1 bloc de cartes, 1 piège, 2 exemples, 5 remarques, 1 paragraphe ; notions 18 → 19 ; exercices 53 → 65 (+12).
- Total : 2 notions et 35 exercices ajoutés (niveaux 1 à 5).
- Tests : `test-logique-chapitre` sur les trois chapitres : 0 erreur, 0 avertissement ; `test-logique-contenu` (dernier passage, avec le travail parallèle des autres intégrateurs) : 315 chapitres, 15 202 exercices, 0 erreur, 0 avertissement ; `test-logique-symboles` : 237 symboles, 0 erreur, 0 avertissement.
- Vérifications web (WebSearch) : Popper sur l'irréfutabilité (*Conjectures et réfutations*, 1963) ; *Réfutations sophistiques* 7 ; *Topiques* VIII 11 ; espèces réelles de Mill. Aucune écriture arabe ajoutée.
