# LOGIQUE-3 : rapport de l'intégrateur O1 (module `modale`)

Fichiers : `src/lib/logique-formelle/contenu/modale/modalites.ts`, `histoire.ts`, `langage.ts`, `kripke.ts`.
`langage.ts` n'a pas été modifié : aucune ligne de la matrice ne le vise, et ses renvois vers `modalites.ts` et
`kripke.ts` évitent déjà les redites.

## Manques

Lignes de la section « ### modale » de la matrice qui visent mes chapitres :

- [L-modale-1 p. 6-7] modalités de phrase et modalités radicales, figure 4 : déjà présent (modalites.ts, « Les sortes de modalités », liste du classement des linguistes ; doxastique et prédicats d'état aussi), mais **faux sur un point** : la quantificationnelle était dite « à part ». Corrigé d'après la figure de la source : elle est radicale, dans la branche dynamique. Exercice ajouté : m72.
- [L-modale-1 p. 8] l'araignée (quantificationnelle) : déjà présent (modalites.ts, carte « Quantificationnelle » ; exercice m45).
- [L-modale-1 p. 8] verbes d'attitude propositionnelle : ajouté (modalites.ts, « Les sortes de modalités », intertitre « Les verbes d'attitude propositionnelle » : paragraphe, cartes par famille, remarque sur les deux arguments et les verbes factifs ; notion `attitudes` ; exercices m64, m65, m66).
- [L-modale-1 p. 17] le contingent (tableau « ¬□P : contingent ») : déjà présent (modalites.ts, cartes « Deux sens du possible, deux sens du contingent » : bilatéral $◇p ∧ ◇¬p$, sens large $¬□p$). La matrice (« le contingent y est □p ∧ … ») se trompe sur le site.
- [L-modale-1 p. 13] symboles □', ◇', G, F de Gardies : □', ◇', « inévitable », « éventuel » déjà présents (carte « Historique ») ; ajouté (modalites.ts, remarque « les noms et les autres écritures de □ et ◇ » : toute la liste de Gardies, G, F, Fₙ, Pₙ, O, P, O', P', Oₓ, Sₓ, Cₓ, avec renvois vers « La logique des temps de Prior » et « Obligation, permission, interdiction » ; exercice m71).
- [L-modale-1 p. 3] MacColl, C. I. Lewis, Carnap : complété (histoire.ts, « C. I. Lewis et l'implication stricte » : MacColl, ses articles de *Mind* à partir de 1880 et son livre de 1906, les énoncés certains, impossibles et variables, l'implication comme impossibilité d'avoir A sans B ; repère ajouté à la chronologie ; exercice h56). Carnap : carte précisée (1946 et 1947, absence explicite de relation d'accessibilité). Lewis (1912, 1918, 1932) : déjà présent.
- [L-modale-1 p. 22-23] vocabulaire médiéval (*possibile*, *contingens*) et sources de Gardies : ajouté (histoire.ts, « Les trois sens de « contingent » » : *Logica « Ut dicit »*, *Logica « Cum sit nostra »*, *Dialectica monacensis*, édition de Rijk ; Leibniz vers 1671-1672 pour le troisième sens). **Erreur corrigée** au passage (voir plus bas). Exercice ajouté : h57.
- [L-modale-1 p. 26] quatrième de couverture de Gardies : ajouté (histoire.ts, encart Gardies : le va-et-vient entre formel et intuitif). Les filiations Leibniz, Bolzano, Carnap, Husserl y étaient déjà. Le pont vers « analytique » est hors de mes fichiers.
- [L-logique-complet-740-pages-3 p. 642-643] lectures Hughes et Cresswell (1996), Priest (2008), Garson (2013) : ajouté (histoire.ts, « Le renouveau après 1960 », remarque « Pour aller plus loin », une ligne par ouvrage).
- [L-modale-1 p. 4] exercice du modèle à quatre mondes : ajouté sous forme transposée (autres flèches, autre valuation) (kripke.ts, modèle `ronde` ; exercices k76 à k84 : calculs en un monde, vérité dans le modèle, validité sur le cadre, avec le cas « vraie dans tout le modèle, non valide sur le cadre »). La dernière question, construire ◇p ∧ ◇q sans ◇(p ∧ q), est déjà l'exercice l23 de langage.ts : je ne l'ai pas dupliquée.
- [L-logique-complet-740-pages-3 p. 623-624] la notion de fonction rappelée avant la valuation : ajouté (kripke.ts, « Des mondes qui se voient », remarque « une fonction, et deux façons d'écrire la valuation » ; notion `fonction` ; exercices k87, k88). Cela couvre aussi la question de L-epist-1 p. 4 (une valuation donne une seule valeur par atome).
- [L-epist-1 p. 8, ex. 17] « réflexive et euclidienne ⇔ équivalence » : ajouté (kripke.ts, théorème « liens entre propriétés », point (3) énoncé en « si et seulement si », avec les deux sens prouvés ; exercices k85, k86).
- [L-theorie-de-l-argumentation-l-1 p. 44] modèles minimaux (de voisinage) de Chellas : ajouté (kripke.ts, remarque « ce que la sémantique à une relation ne couvre pas » : définition, clause de □, le modèle de Kripke comme cas particulier, exemple où le théorème de K $□p → □(p ∨ q)$ tombe, lien avec les classes de Chellas ; exercices k89, k90).
- [L-dialectique-hall-open-scienc-1 p. 60, note 110] hypothétique et conditionnel (fiche Panis) : ajouté (modalites.ts, « De dicto et de re », remarque « affirmer un conditionnel, poser une hypothèse » ; notion `hypothese` ; exercices m67, m68). Sa place n'est pas `premier-ordre.ts` : la distinction est propositionnelle et touche la nécessité de la conséquence. Les deux usages de « hypothétique » sont distingués (le sens traditionnel est celui de la syllogistique). Le rapprochement de Panis avec le de dicto et le de re est cité comme le sien, avec cette précision : la distinction oppose deux actes, pas deux portées.
- [L-modale-1 p. 2] Héraclès : renvoi. O3 l'a traité dans premier-ordre.ts (« Héraclès : où placer la nécessité ? ») ; modalites.ts y renvoie (« De dicto et de re »).
- [L-modale-1 p. 9] Porte 1987 (ρνS_a) : renvoi. kripke.ts renvoie à « Quand la complétude échoue » ; le nom du système relève de metatheorie.ts (O3).
- [L-modale-1 p. 5-6, p. 41, p. 34] postulats des sept systèmes, preuves de T1-T4, programme MLSAT : hors de mes fichiers (O2 et O3).
- [L-logique-complet-740-pages-3 p. 627-628] modèle écrit en ensembles : ajouté (kripke.ts, légende « Un modèle de quatre mondes » : W, R et V écrits en ensembles). L'exemple du manuel n'est pas repris tel quel : la série de la ronde exerce déjà la lecture.
- [L-modale-1 p. 23-24, fiche] carré des modalités de Leibniz (1671-1672) : ajouté (histoire.ts, carte « Contingent = non nécessaire »).

Planchers (« ### Plancher : modale ») :

- réalisme modal (« insuffisant ? ») : renvoi (kripke.ts, remarque sur ce que sont les mondes : le réalisme de David Lewis, l'actualisme de Plantinga et Stalnaker, renvoi vers « La logique modale du premier ordre », où O3 traite le débat).
- Stalnaker (« absent ? ») : ajouté (histoire.ts, carte « Philosophie du langage » : les contrefactuels en 1968, les mondes comme manières dont les choses auraient pu être en 1976 ; modalites.ts, sémantique bidimensionnelle ; kripke.ts, actualisme).
- sémantique bidimensionnelle (« absent ? ») : ajouté (modalites.ts, piège « nécessaire, a priori, analytique » : le principe des deux évaluations et ses auteurs, Stalnaker 1978, Davies et Humberstone 1980, Chalmers, Jackson), avec renvoi vers l'espace « Philosophie », chapitre « Identité, nécessité et référence : de Frege à Kripke », qui la développe.

## Débutants

- **modalites.ts** (porte d'entrée du module) :
  - Section « Au-delà du vrai et du faux » réordonnée : intuition, exemples courants (les quatre cartes), définition, lecture des signes, théorème, premier dessin, piège, « À retenir ». Les remarques savantes (sens large, origine du mot, extensionnel, Austin, notations) sont regroupées sous l'intertitre « Pour aller plus loin ».
  - Ajouts dans cette section : la remarque « lire les autres signes » (¬, ∧, ∨, →, ↔, ⊤, ⊥, ∀, ∃ lus à voix haute ; ce que désignent p et φ) ; la légende du premier dessin explique points, flèches et manipulation ; la remarque « trois mots des exercices » (valide dans K, valide dans S5, contre-modèle) ; le piège « possible n'est pas probable, “nécessaire à” n'est pas “nécessaire que” » ; une glose de « table de vérité » ; un « À retenir ».
  - Section « Les sortes de modalités » réordonnée : « pouvoir » et « devoir » en français, l'idée qui unifie toutes les modalités, l'exemple de Marie (avec la méthode du « parce que… »), le monde déontique, puis les catégories savantes. Ajouts : les verbes d'attitude et un « À retenir ».
  - Section « Nécessaire, possible, impossible, contingent » : exemple travaillé « classer une phrase, pas à pas » ; exemple courant de la dualité (« tu n'es pas obligé de venir ») ; piège « ¬□p n'est pas □¬p » (exercice m69) ; « tu connais déjà » remplacé par « si tu as déjà fait un peu de logique ».
  - « À retenir » ajoutés au carré et aux niveaux de nécessité ; exercice m70 (possible n'est pas probable) ; consignes de m36 et m37 complétées par la définition des propriétés.
- **kripke.ts** : la notion de fonction, avec intuition, exemples courants, les deux écritures de la valuation et sa conséquence (une seule valeur par monde) ; l'écriture ensembliste d'un modèle ; une série progressive, du niveau 2 au niveau 5, sur un même modèle (la ronde).
- **histoire.ts** : pas de notion complexe nouvelle ; compléments historiques ci-dessus.

## Répétitions

Réduites :

- histoire.ts : Gödel et S4 à □ primitive étaient présentés deux fois de suite. La première mention est réduite à un renvoi vers l'encart « Gödel (1932) » ; les dates sont harmonisées (exposé en 1932, publication en 1933).
- histoire.ts, « Vers la sémantique des mondes possibles » : trois remarques redisaient l'encart « Kripke (1959-1963) » ou la remarque sur le nom de la relation. La remarque « contraste avec Leibniz » tient maintenant en une ligne avec renvoi ; la remarque sur le texte de 1959 a perdu sa dernière phrase (redite), remplacée par un renvoi ; dans la remarque « l'idée de relation… », la liste des précurseurs est remplacée par un renvoi, la phrase « le mot accessibilité s'impose » est retirée, et « les mondes sont des points d'un modèle mathématique » renvoie à kripke.ts.
- histoire.ts, « Le renouveau après 1960 » : « structures relationnelles » était dit deux fois de suite ; la phrase sur van Benthem est réduite.
- histoire.ts, encart Gardies, et modalites.ts, « Comparer, puis combiner » : même description du plan du livre. L'encart est réduit à un rappel avec renvoi.
- modalites.ts : renvois ajoutés vers histoire.ts (« Les trois sens de “contingent” ») et vers kripke.ts (« Les mondes sans successeur »), pour ne pas redévelopper.

Vérifiés sans doublon dans le module : la dualité (langage.ts et kripke.ts renvoient à modalites.ts) ; la preuve « réflexive et euclidienne » (seulement dans kripke.ts ; systemes.ts et correspondance.ts y renvoient) ; l'exemple de Quine (premier-ordre.ts s'appuie sur modalites.ts) ; les statuts d'Ibn Sīnā (arguments.ts renvoie à histoire.ts).

Doublons avec d'autres modules, à traiter par le coordinateur :

- modalites.ts, piège « nécessaire, a priori, analytique », et philosophie/identite/necessite-reference.ts, section « A priori, nécessaire, analytique : trois distinctions à ne pas confondre » : même contenu. Un renvoi est ajouté côté modale.
- histoire.ts, cartes d'Ibn Sīnā (nécessaire par soi, possible par soi, nécessaire par un autre), et philosophie/metaphysique/necessaire-dieu.ts (ainsi que d'autres chapitres de philosophie qui emploient *wājib bi-ghayrihi*) : recouvrement probable, à vérifier.

## Erreurs du site corrigées

1. modalites.ts, classement des linguistes : « la quantificationnelle est à part ». Elle est en réalité radicale, dans la branche dynamique (figure 4 de la source, classement de Portner).
2. histoire.ts : Guillaume de Shyreswood et Pierre d'Espagne étaient cités comme témoins du sens « contingent = non nécessaire ». D'après Gardies (p. 23, note 1) et les équipollences modales de Pierre d'Espagne, ils témoignent du premier sens, où *possibile* et *contingens* sont synonymes et unilatéraux. Les cartes sont corrigées, et le troisième sens est rattaché à Leibniz (vers 1671-1672).
3. kripke.ts, carte « Euclidienne » : « on trouve aussi “circulaire” ou “cyclique” pour cette propriété » était faux. La relation circulaire (si w voit v et v voit u, alors u voit w) est une autre propriété : w1 → w2, w2 → w2 est euclidienne sans être circulaire. Corrigé, en précisant que chacune, jointe à la réflexivité, donne une équivalence.
4. histoire.ts : l'écriture arabe (واجب, ممكن, ممتنع, واجب الوجود) est remplacée par la seule translittération (*wājib*, *mumkin*, *mumtaniʿ*, *wājib al-wujūd*, avec la glose « le nécessaire d'existence »), à la demande du coordinateur.
5. histoire.ts, exercice h18 : deux explications disaient « la première » et « la deuxième » (les propositions de l'argument dominateur). Dans un QCM dont les options sont mélangées, c'était ambigu ; elles disent maintenant « la proposition (1) », « la proposition (2) ».

## Chiffres

- Sections : aucune nouvelle. Deux intertitres sont ajoutés et deux sections réordonnées dans modalites.ts.
- Notions : 3 ajoutées (modalites.ts : `attitudes`, `hypothese` ; kripke.ts : `fonction`), chacune avec au moins deux exercices.
- Exercices : 26 ajoutés. modalites.ts passe de 63 à 72 (m64 à m72) ; histoire.ts de 41 à 43 (h56, h57) ; kripke.ts de 62 à 77 (k76 à k90) ; langage.ts reste à 48.
- Tests : `test-logique-chapitre.mts` donne 0 erreur et 0 avertissement sur les quatre chapitres. `test-logique-contenu.mts` : 303 chapitres, 13 970 exercices, 0 erreur, 0 avertissement. `test-logique-symboles.mts` : 237 symboles, 0 erreur.

Limites : `WebSearch` n'a renvoyé que des liens, sans texte. Les faits ajoutés sont vérifiés sur les sources (Gardies p. 13 et 22-24, introduction p. 6-8, cours de 2009 p. 4, note 110 de Panis). Là où je ne pouvais pas vérifier, la formulation est adoucie (le nom « volitionnelle », le lien entre MacColl et Lewis).
