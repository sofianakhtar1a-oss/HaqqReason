# LOGIQUE-3 : rapport de l'intégrateur Q4 (module `predicats`)

Fichiers : `src/lib/logique-formelle/contenu/predicats/semantique.ts`, `lois.ts`, `arbres.ts`.
Aucun autre fichier modifié (ni `index.ts`, ni `carte.ts`). Les deux demandes du coordinateur (histoire de Skolem
dans lois.ts, trichotomie de Heil dans semantique.ts) sont traitées : voir « Répétitions ».

## Manques

Lignes de la section « ### predicats » qui visent mes chapitres, lignes d'autres sections et de fiches qui les
nomment, et points signalés par le coordinateur :

- [L-pred-1 p. 9] « T ⊨ F ssi T ∪ {¬F} n'a pas de modèle » : déjà présent (semantique, « Validité, satisfiabilité, conséquence, équivalence », théorème « les notions se définissent les unes par les autres », point (1) ; exercice s31). Complété : la lecture pour une théorie *T* et le principe des méthodes par réfutation (arbres, résolution) dans la preuve du point (1), et une ligne de l'« À retenir » ajouté en fin de section.
- [L-logique-premier-ordre-3 p. 241-242] ∀xFx → ∀xGx ⊬ ∀x(Fx → Gx), avec son contre-modèle : ajouté (semantique, « Contre-modèles : les petits domaines », exemple « la méthode appliquée : un séquent qu'un seul élément ne réfute jamais », placé après la liste « La méthode, et ses limites » : sur {a} les deux formules coïncident, sur {a, b} on part de la conclusion et l'on propage, contre-modèle F = {a}, G = {b} ; bloc évaluateur ; exercice s97). Le théorème et ses exercices restent dans lois (« Monotonie des quantificateurs », lo17, lo35, lo47) ; le paragraphe de lois qui refaisait le calcul à un élément est devenu un rappel (voir « Répétitions »).
- [L-logique-premier-ordre-3 p. 236-237] invalidité par domaines finis (Heil) : déjà présent (semantique, « Contre-modèles : les petits domaines ») ; complété par l'exemple précédent et un « À retenir » de section.
- [L-logique-premier-ordre-3 p. 234-235] trichotomie « recopie / ingéniosité / invalidité » : renvoi (semantique, paragraphe sur les limites de la méthode : « ne pas trouver de preuve n'établit pas l'invalidité », avec renvoi à deduction, « Comment trouver une preuve », remarque « je ne trouve pas de preuve : que conclure ? », développée par Q5).
- [L-logique-premier-ordre-2 p. 199-200] une règle de remplacement porte sur toute la phrase quantifiée ou sur un quantificateur qui n'en est qu'une partie (De Morgan et Cond, quatre exemples) : déjà présent (lois, « Équivalence logique et remplacement », piège « transformer la bonne sous-formule », avec les quatre exemples ; exercice lo44).
- [L-logique-premier-ordre-2 p. 143] paraphrase des termes généraux en « est une chose qui… » : déjà présent (pourquoi, déf « terme général », troisième paragraphe). Rien à ajouter dans mes chapitres.
- [L-logique-premier-ordre-2 p. 144] sirène, griffon, cercle carré : même extension vide, sens différents : déjà présent (pourquoi, déf « terme général », qui renvoie à semantique ; semantique, « Les structures », exemple « d'autres façons de fixer une extension », exercice s52). « Griffon » ajouté dans l'exemple de semantique, pour que les deux chapitres disent la même chose.
- [L-logique-premier-ordre-2 p. 167] têtes de chevaux de Quine (à vérifier) : déjà présent (la formule complète de Quine, avec la remarque sur la lettre z inutile, est dans formalisation, exemple « un exemple de De Morgan, repris par Quine » ; l'argument est aussi dans pourquoi et dans syllogistique/moderne.ts, exercice m30). Ajouté : sa preuve par un arbre (arbres, « Stratégie », exemple « avec une relation : choisir le bon nom » et bloc tableau), qui sert d'exemple travaillé pour la question « avec quel nom instancier ? » ; exercices ar37 et ar38 (transposé : « quiconque monte un cheval monte un animal »).
- [L-logique-complet-740-pages-2 p. 349, « Erreurs » ; L-pred-1 p. 9, « Erreurs »] domaine non vide, et logique libre : ajouté (semantique, « Les structures », piège « le domaine est non vide » : une convention, non une nécessité ; renvoi précis à la logique libre, chapitre « Le prédicat d'existence », section « Le domaine peut être vide »).
- [L-logique-complet-740-pages-2 p. 368-371] ∀xB(x) → B(l) contre ∀x(B(x) → B(l)), et l'analogie avec la portée de ¬ : déjà présent (quantificateurs, « Portée et parenthèses », ajouté par Q2) ; renvoi (lois, « Faire passer un quantificateur à travers un connecteur », piège « la portée change tout, même avec le même prédicat » : un rappel, puis ce que les lois de passage disent des deux formules, ∀x(Cx → Cb) ≡ ∃x Cx → Cb et ∃x(Cx → Cb) ≡ ∀x Cx → Cb ; exercices lo51 et lo52).
- [L-logique-complet-740-pages-2 p. 487-491] évaluer des phrases dans de petites structures, graphe à cinq éléments (transitivité, euclidianité…) : déjà présent pour le type (semantique, exemples « un calcul pas à pas », « une propriété de graphe dite deux fois », exercices s09 à s12) ; ajouté : un graphe à cinq sommets et deux exercices de modèle, transitivité (s101, vraie) et euclidianité (s102, fausse). Énoncés exacts non repris.
- [L-logique-complet-740-pages-2 p. 495-496] satisfaction par des couples (formule à deux variables libres) : ajouté (semantique, « Prédicats et ensembles : le dictionnaire », exemple « deux variables libres : des couples qui satisfont » ; notion nouvelle « couples » ; exercices s93 et s94). « Le premier philosophe » était déjà présent (exemple « une formule ouverte sélectionne des objets »).
- [L-logique-complet-740-pages-2 p. 496-497] exprimabilité : une formule à variables libres exprime une relation : ajouté du côté sémantique (même exemple : l'ensemble des couples est une relation que la formule exprime, R(y, x) pour « x est né après y ») ; déjà présent du côté de la traduction (relations, « Dire les propriétés en français », intertitre « Définir une relation avec celles qu'on a ») ; renvoi ajouté.
- [L-logique-complet-740-pages-2 p. 510-512] listes de non-validités : déjà présent pour le type (semantique, « Quelques non-validités, et leur contre-modèle ») ; ajouté : trois arguments invalides transposés, Na ∧ Nb ∧ Nc ∴ ∀x Nx (s98 : des noms ne couvrent pas tout le domaine), ∀x(Dx → ∃y Tyx) ∴ ∃y∃z y ≠ z (s99 : un seul élément suffit), ∃x(Px → Qx) ∴ ∃x Px (s100).
- [L-logique-complet-740-pages-2 p. 504-505] version « Marx / von Mises » : écarté (la fiche la dit facultative ; la même forme est déjà traitée : exemple « un conditionnel sous un ∃, avec un témoin trivial », exercice s75).
- [L-logique-complet-max-1 p. 40-41] vérité d'une proposition, validité d'une loi, validité d'un raisonnement : déjà présent sur le fond (semantique, remarque « le même ⊨, avec une structure à sa gauche » : M ⊨ φ, ⊨ φ, Γ ⊨ φ ; propositionnelle/arguments.ts, « rappel : validité et vérité »). Ajouté : l'exemple courant « vrai ici, ou vrai partout » (semantique, section « Validité… »). L'attribution de la distinction à trois niveaux à Aristote est écartée : la validité d'une loi « vraie pour toute interprétation » est une notion moderne, et la même source attribue déjà à tort le modus ponens à Aristote (fiche, « Erreurs »).
- [L-logique-complet-max-4 p. 454] axiomes de groupe dans (ℤ, +, 0), (ℤ, ×, 1), (ℚ, ×, 1) : déjà présent (theories, « La théorie des groupes », paragraphe sur (ℤ, ×, 1) et exercice ; semantique, exemple « une constante et une fonction binaire » : la même formule vraie dans ℤ, fausse dans ℕ).
- [L-logique-complet-max-3 p. 275] (section « ### propositionnelle », dirigée vers semantique) trois cadres pour les intervalles : phrase, droite graduée, ensembles : ajouté (semantique, « Prédicats et ensembles : le dictionnaire », exemple « le dictionnaire en pratique », dernier paragraphe).
- [L-logique-complet-max-3 p. 276] grille des huit énoncés, pour a < b et a > b : ajouté (même section, bloc de cartes : les quatre paires de conditions avec « et » et « ou », la règle de l'inclusion, le cas impossible, le cas « tous les réels », et ce qui change pour a > b ; exercice s95, en plus de s57).
- [L-logique-complet-max-3 p. 276] lectures logiques de la grille (cas *, **, ***, ****) : déjà présent pour les tautologies (propositionnelle) ; le lien avec la grille est fait dans les cartes (inclusion : « et » garde le plus petit ensemble, « ou » le plus grand ; cas impossible : deux conditions incompatibles).
- [L-prop-3 p. 38] ni ∀xP(x) ni ∃x¬P(x) n'est valide : ajouté (semantique, « Validité… », piège « « pas valide » ne veut pas dire « fausse » », qui corrige au passage l'erreur de la source : ce fait ne dit rien de l'indécidabilité ; « À retenir » ; exercice s96).
- [L-prop-3 p. 39] renommage quand une même lettre est liée deux fois : déjà présent (lois, « Renommer, permuter », bloc de liaisons sur une formule où x est lié deux fois et libre une fois) ; ajouté l'exercice lo53 (forme prénexe de ∃x(∀x Fx → Gx), qui oblige à renommer).
- [L-pred-1 p. 2, p. 3, p. 10] univers du discours, « éléments distingués », ⊢ et ⊨ : visent formalisation et pourquoi ; laissés à Q1 et Q2.
- Plancher `predicats` : aucune notion « absent ? » ni « insuffisant ? ». Celles de mes chapitres sont présentes : satisfaction de Tarski, structures, domaine vide, équivalence élémentaire, définissabilité (semantique) ; prénexe, skolémisation, Bernays-Schönfinkel (lois) ; fragment monadique, deux variables, fragment gardé, Church-Turing (arbres).

## Débutants

**semantique (« Structures et vérité »)**

- Structure : intuition « un petit monde décrit avec précision » (une scène racontée : qui est là, qui s'appelle comment, de qui chaque mot est vrai ; ce que le langage ne dit pas n'existe pas pour la logique), avant la définition ; lecture de *Dⁿ* (« D puissance n », les listes ordonnées de n éléments).
- Satisfaction : intuition « satisfaire, c'est convenir » avec un exemple courant (un formulaire), avant la définition de Tarski ; lecture de *g[x↦d]* (« g, sauf que x vaut d ») ; l'exemple « un calcul pas à pas » réécrit en trois essais, élément par élément, avec la notation des variantes, et le cas où un seul essai échoue.
- Vrai dans une structure, et valide : exemple « vrai ici, ou vrai partout » (une classe d'élèves), piège « « pas valide » ne veut pas dire « fausse » », « À retenir » de section, exercice s96.
- Formules à deux variables libres (notion nouvelle) : intuition, exemple, la relation exprimée, exercices s93 et s94.
- Petits domaines : exemple travaillé « la méthode appliquée » (partir de la conclusion, propager aux prémisses), évaluateur, « À retenir » de section, exercice s97 ; exercices s98 à s102.
- Dictionnaire des ensembles : les trois cadres, la grille des intervalles, exercice s95.

**lois (« Lois et équivalences du premier ordre »)**

- Une phrase courante pour chaque loi qui n'en avait pas : distributivité (« tout le monde a voté et signé » ; « quelqu'un parle arabe ou turc »), passage à travers ∧, ∨ et l'antécédent d'un → (invités, parapluie), quantificateur vide (« pour toute chose, il pleut »), monotonie avec son contre-exemple dans le sens qui ne vaut pas (« si tout le monde parle chinois, tout le monde aime le thé »).
- Skolem : exemple « toute personne a une mère » (la fonction « la mère de x »), et la constante pour « il y a quelqu'un dont tout le monde descend ».
- Le paradoxe du buveur expliqué par la loi de passage elle-même (∃x(Fx → ∀y Fy) ≡ ∀x Fx → ∀y Fy).
- Portée et passage : piège, exercices lo51 et lo52 ; renommage dans la forme prénexe : exercice lo53.

**arbres (« Les arbres du premier ordre »)**

- Intuition des règles γ et δ : l'arbre comme enquête (« pour tout », une consigne permanente ; « il existe », un inconnu à nommer de neuf), avec un exemple courant, « l'enquête du vestiaire » (exercice ar36).
- Lecture du mot « instancier » dans la définition de la règle γ.
- Le premier exemple, réécrit pas à pas : sept lignes numérotées, chacune avec sa règle et la ligne qu'elle utilise.
- Quand instancier : l'arbre de l'argument de De Morgan, où toute la question est le choix du nom (exercices ar37 et ar38).
- Pourquoi la méthode peut ne pas s'arrêter : image « toute personne a une mère » (γ et δ se relancent sans fin), exercice ar39.

## Répétitions

Réduites de mon côté :

- semantique, section « La satisfaction de Tarski » : le paragraphe « domaine fini : ∀ est une conjonction, ∃ une disjonction » redisait quantificateurs (« Dire quelque chose de tous, ou de quelques-uns ») ; réduit à un rappel avec renvoi ; la définition « développer sur un domaine fini » renvoie maintenant à quantificateurs.
- semantique, piège « les pièges habituels du calcul » : la ligne « Vacuité » renvoie à quantificateurs (« Quand rien n'est F : les quantificateurs vides »).
- semantique, remarque sur l'isomorphisme : (ℚ, <) et (ℝ, <) étaient redémontrés en une phrase (Łoś-Vaught) ; réduit à un renvoi vers theories (« Les théories des ordres »).
- semantique : deux remarques disaient « on ne peut pas épuiser les structures ; Church et Turing » ; celle de « Validité… » est réduite à un renvoi vers la section suivante, qui garde l'explication.
- semantique, trichotomie de Heil : un renvoi seulement (demande du coordinateur).
- lois, « Renommer, permuter » : la variable muette, le théorème de renommage et le piège « choisir un nom déjà pris » redisaient libres-liees (« Variables muettes et renommage », plus complet, avec la preuve) ; réduits à un rappel avec renvoi. Le bloc de liaisons est gardé.
- lois, « Quantificateurs vides » : le paragraphe sur le domaine vide redisait la remarque « le quantificateur vide » de semantique ; réduit à un rappel avec renvoi.
- lois, monotonie : le calcul « à un seul élément » est maintenant fait une fois, dans semantique ; rappel avec renvoi dans lois.
- lois, paradoxe du buveur : l'argument « par cas » est laissé à deduction (« Théorèmes classiques », avec la preuve) ; lois l'explique par la loi de passage et renvoie à la preuve.
- lois, portée : rappel de quantificateurs (« Portée et parenthèses »).
- lois, carte « Ce qu'on ne peut pas faire » : renvoi à semantique (« Raisonner sur toutes les structures »).
- lois, histoire « de Skolem à Herbrand, puis à la machine » : redisait l'histoire « de Herbrand à Prolog » de resolution ; réduite à un rappel (« Skolem, 1920 ») avec renvoi (demande du coordinateur et de Q5).

Doublons repérés dans le module (fichiers d'autres intégrateurs) :

- theories.ts (Q6), « Axiomes, théories, modèles » : la définition de l'équivalence élémentaire, avec (ℚ, <) et (ℝ, <), double la définition « théorie d'une structure » de semantique (« Modèles »). theories peut la réduire à un rappel avec renvoi, et garder la démonstration par Łoś-Vaught.
- deduction.ts (Q5), « Faute n° 3 » et arbres, « Pourquoi le nom doit être nouveau » : même contre-exemple (∃x Fx, ∃x Gx ∴ ∃x(Fx ∧ Gx)), chacun pour sa règle (∃E, δ), avec un renvoi ; gardés tous les deux, comme Q5.

Doublons avec d'autres modules (renvois précis ajoutés de mon côté) :

- metatheorie/completude.ts, section « La complétude de la méthode des arbres » (lemme de Hintikka, König, même arbre ∃x Fx, ∃x Gx, ¬∃x(Fx ∧ Gx)) et arbres, théorème « Le modèle d'une branche ouverte et achevée » et section « Correction et complétude » (esquisse de preuve par König). Proposition : garder les énoncés et l'esquisse de correction dans arbres, la preuve de complétude seulement dans la métathéorie.
- metatheorie/decidabilite.ts (problème de la décision, semi-décidabilité, fragments monadique, ∃*∀*, Ackermann, Gödel, deux variables, gardé, Trakhtenbrot) et arbres, section « Branches infinies et indécidabilité » (théorème de Church et Turing, histoire de l'Entscheidungsproblem, cartes des fragments, Trakhtenbrot) ; lois, section « La forme prénexe » (classes de préfixes). Proposition : réduire les cartes des fragments d'arbres à une liste courte avec renvoi.

## Erreurs

- lois, « La forme prénexe » : « un préfixe ∀∃∀ suffit pour que le problème de la validité soit indécidable » est faux. La classe ∀∃∀ est indécidable pour la **satisfiabilité** (Kahr, Moore et Wang, 1962) ; pour la validité, c'est ∃∀∃, et la validité des formules ∀∃∀ se décide (leur négation tombe dans la classe d'Ackermann). Corrigé, en précisant aussi que les classes décidables citées le sont pour la satisfiabilité (classification standard, cohérente avec metatheorie/decidabilite.ts).
- lois, distributivité : « *le universel* » corrigé en « l'universel ».
- arbres, conséquences de la complétude : « Si Γ est satisfiable…, elle l'est » corrigé en « il l'est ».
- semantique, exercice s38 : « Pense à ce que la valeur de… » corrigé en « Pense à la valeur de… ».

## Chiffres

- Sections ajoutées : 0 (tout est entré dans des sections existantes).
- Notions ajoutées : 1 (semantique, « couples »).
- Exercices ajoutés : 17. semantique 94 → 104 (s93 à s102) ; lois 50 → 53 (lo51 à lo53) ; arbres 35 → 39 (ar36 à ar39).
- Blocs ajoutés : semantique 10 (deux paragraphes d'intuition, trois exemples, un piège, deux « À retenir », des cartes, un évaluateur, plus deux structures partagées) ; lois 2 (un exemple, un piège-rappel), et dans « Renommer, permuter » un théorème et un piège remplacés par un rappel ; arbres 6 (deux paragraphes, deux exemples, une liste pas à pas, un arbre).
- Tests : `test-logique-chapitre` sur les trois chapitres, 0 erreur et 0 avertissement ; `test-logique-contenu` : 315 chapitres, 15 062 exercices, 0 erreur, 0 avertissement ; `test-logique-symboles` : 237 symboles, 0 erreur.
