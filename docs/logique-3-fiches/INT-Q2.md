# LOGIQUE-3 : rapport d'intégration, groupe Q2 (module `predicats`)

Fichiers modifiés : `src/lib/logique-formelle/contenu/predicats/quantificateurs.ts` et `src/lib/logique-formelle/contenu/predicats/formalisation.ts`. Aucun autre fichier touché (ni `index.ts`, ni `carte.ts`). Aucune écriture arabe ajoutée.

Abréviations : qu = quantificateurs.ts, fo = formalisation.ts.

## Manques

Lignes de la matrice (section « ### predicats ») et des fiches qui visent qu ou fo, puis le plancher.

- [L-logique-complet-740-pages-2 p. 368-371] ∀xB(x)→B(l) contre ∀x(B(x)→B(l)), analogie avec la portée de ¬ : ajouté (qu, « Portée et parenthèses », ex « une parenthèse change tout » ; exercices q94, q95). La faute « oublier le renversement » reste dans lois.ts (Q4).
- [740-pages-2 p. 371-374] chirurgien habile, argument de Billy, « grand pour un chien » : déjà présent, transposé (fo, « Ce qui ne se traduit pas », piège « un prédicat ambigu rend valide un mauvais argument » : pianiste et cuisinière, argument d'Hugo ; carte « Adjectifs non intersectifs » ; g59, g60).
- [740-pages-2 p. 375-376] les 15 modes en premier ordre : déjà présent (syllogistique, « La syllogistique dans la logique moderne », section « Quels modes survivent ») ; renvoi et rem ajoutés (fo, « Les quatre formes catégoriques », rem « les modes du syllogisme, traduits ») ; exercices f70 (Baroco, valide), f71 (Darapti, invalide), f72 (Darapti avec ∃x Mx, valide).
- [740-pages-2 p. 376-379] symbolisations et arguments à clé : l'argument de l'ordinateur est déjà présent (fo, « Traduire tout un argument », g32) ; ajouté un sorite à la manière de Carroll (f81, avec renvoi au chapitre « Raisonnements composés » de la syllogistique). Les autres énoncés (espions, alligators, Holmes, Inquisition) sont écartés : même type d'exercice, déjà très couvert.
- [740-pages-2 p. 388-394] pierres de gué : déjà présent (fo, « La méthode », intertitre « La paraphrase, pas à pas », cinq cartes « Nina » ; f68, f69).
- [740-pages-2 p. 399-405] symbolisations à relations : famille déjà présente (f48 à f52), superlatif déjà présent (f60, f61 ; identite.ts) ; ajouté f73 (« aucun gâteau n'est meilleur que lui-même »), f75 (« Boris n'a goûté aucun gâteau »), f74 (« toute personne qui danse a une sœur qui danse »).
- [740-pages-2 p. 454-455] trois lectures de « seuls les jeunes chats sont joueurs » : déjà présent, transposé (fo, « Seuls, avec un groupe nominal complexe » : petits chiens bruyants, trois cartes selon l'accent ; f45, f46, f47).
- [740-pages-2 p. 361-362] « tout réfrigérateur est un singe » : déjà présent sur le fond (qu, vérité à vide ; fo, g50) ; exemple écarté (facultatif, d'après la fiche).
- [L-logique-complet-max-1 p. 16-17] histoire de la logique au lycée : ajouté en bref (qu, histoire « faut-il écrire ∀ et ∃ ? », second paragraphe : mathématiques modernes, recul, programme de seconde 2009 « Notations et raisonnement mathématiques », symboles non exigibles) ; le détail des dates intermédiaires (1960, 1999, 2004) est écarté, sans gain pour qui apprend.
- [max-1 p. 19-20] Durand-Guerrier, Epp, Laborde, Duval, Selden : Laborde et Duval présents (fo) ; les compétences décrites par Epp et le « dépliage » de Selden et Selden sont déjà présents, sans les noms, dans raisonnements.ts (« Le langage des démonstrations ») : renvoi depuis fo, « Registres d'écriture ».
- [max-1 p. 38] ∀n (n² = 3 ⇒ n = 0) vraie, ∃n (n² = 3 ∧ n = 0) fausse : ajouté (qu, « Quand rien n'est F », carte « Subalternes » ; q84).
- [max-1 p. 52-53] inceptive « croissante à partir du rang 6 » (sens large, non conjonctif) : ajouté (fo, « Seuls, seulement et sauf », rem « « à partir de » : un changement, ou seulement un début » ; g64).
- [max-1 p. 81] erreur d'élève (Ben Kilani), « aucun » pour nier « tous » : contenu déjà présent (qu, piège « les deux changements, le contraire, la forme négative ») ; attribution écartée (sans gain pour le lecteur).
- [max-1 p. 83-84] étude de Dubinsky et Yiparaki (2000), lecture ∀∃ préférée : ajouté (qu, « L'ordre des quantificateurs », rem « une erreur étudiée : lire « ∃ puis ∀ » comme « ∀ puis ∃ » », avec les deux énoncés ∀a>0 ∃b>0 b<a et ∃b>0 ∀a>0 b<a ; exemple courant inventé ; q91). La mention qui figurait dans le piège « M majore A » est réduite à un renvoi.
- [max-1 p. 88-89] Vygotski, Vergnaud, Hache : écarté (psychologie générale du langage, sans gain pour qui apprend à formaliser ; la fiche la juge de faible priorité).
- [max-1 p. 89-91] Laborde, deux codes en interaction : ajouté (fo, rem Laborde, second paragraphe : « *n* est pair » comme nom, « une et une seule » avec renvoi à identite.ts, reprise de la lettre là où la langue met un pronom, exemple inventé) ; les conditions des situations de classe (durée, interactions) sont écartées (didactique).
- [max-1 p. 93-94] quatre registres, formaliser n'est pas symboliser : déjà présent et juste dans raisonnements.ts (cartes « 1. Langue naturelle » à « 4. Registre symbolique », def « formaliser n'est pas symboliser ») ; fo n'en comptait que trois (erreur) : réduit à un rappel avec renvoi, en gardant ce qui ne figure qu'ici (conversion, traitement, non-congruence, de Duval) ; g66.
- [max-1 p. 94-95 et 97-98] Selden et Selden, reformulation : déjà présent (raisonnements.ts, « Déplier un énoncé… », « Dire un énoncé de plusieurs façons ») ; renvoi depuis fo.
- [max-1 p. 99] dimension pragmatique (Durand-Guerrier) : renvoi (fo, rem « le contexte ne s'écrit jamais en entier » → espace Philosophie, « Actes de langage, implicature et communication ») ; la thèse de didactique elle-même est écartée.
- [max-2 p. 129] « lim uₙ ≠ ℓ » n'est pas la négation de « lim uₙ = ℓ » : déjà présent (raisonnements.ts, piège dans « Nier un énoncé mathématique », exercice m111) ; renvoi (qu, piège « les deux changements… »).
- [max-2 p. 134] « si » présuppositionnel, contraposée gênante : ajouté (fo, rem « quand la condition n'est pas une restriction du ∀ », avec renvoi à « Indicatifs et contrefactuels », « si » de pertinence, Ducrot ; g65).
- [max-2 p. 135] « la convergence uniforme implique la convergence simple » : déjà présent (fo, « Les quantificateurs cachés », intertitre « Les implications universelles »).
- [max-2 p. 136] « s'il existe x tel que P[x] alors Q[x] » est universel : déjà présent (fo, « Quelqu'un, personne, un », piège « un indéfini dans l'antécédent » ; g44, g45) ; précisé (∃x(f(x) = 3 → x > 1) est vraie pour toute fonction, avec x = 2) ; renvoi depuis qu, « Portée et parenthèses ».
- [max-2 p. 142] Peirce, Mitchell : déjà présent (pourquoi.ts, carte « Peirce et Mitchell (1883-1885) » ; langage.ts, carte « Somme et produit ») ; ma carte « Écritures concurrentes » réduite à un rappel avec renvoi. L'erreur de la source (« Peirce le premier ») n'est pas reprise.
- [max-2 p. 147, note 22] ∃y(P∧Q) ≡ ∀y(P⇒Q) sous existence et unicité : déjà présent (identite.ts, « L'unicité », thm « un unique objet : « il existe » et « pour tout » coïncident ») ; renvoi ajouté (fo, carte « L'article défini apporte l'unicité »).
- [max-2 p. 147] Russell : « tous », « chaque », « n'importe quel » : déjà présent (fo, rem « tous, chaque, n'importe quel ») ; attribution corrigée (voir « Erreurs »).
- [max-2 p. 147] quantifications cachées (« avec », « indépendant de x », vecteur) : déjà présent (fo, cartes « Des mots qui cachent un quantificateur »).
- [max-2 p. 149-150] « ∃ε<0 », quadrilatères, réciproque d'une quantification relativisée, ln(x²) : déjà présent (qu, def « quantification restreinte et relativisée » ; fo, ex « trois formulations d'un même énoncé de collège » et rem sur ln ; raisonnements.ts, piège « nier le domaine par erreur »).
- [max-2 p. 152-153] règle de dépendance : ajouté (qu, « L'ordre… », piège « un témoin dépend de ce qui le précède », notation *N*(ε) ; q99) ; l'enquête auprès d'enseignants et le « paradoxe didactique » sont écartés (didactique, chiffres non vérifiables ici).
- [max-2 p. 222-224] manuels charnière : écarté (inventaire de manuels ; le proverbe du sot est déjà traité, fo).
- [max-3 p. 258] « la nuit, tous les chats sont gris » : déjà présent (qu, « Nier un énoncé quantifié », ex).
- [max-3 p. 282-283] compléter par un quantificateur, plus d'information : ajouté (qu, q96, q97).
- [max-3 p. 291-292] points sensibles du document de 2009 : déjà présent (qu, piège « dire le plus précis n'est pas dire le vrai » ; fo).
- [max-4 p. 366-369] « donc » lu comme implication, histoire des programmes : écarté (didactique ; le fond est en propositionnelle/raisonner.ts).
- [max-4 p. 376] ∀x((A⇒B)∨(B⇒A)) contre ∀x(A⇒B) ∨ ∀x(B⇒A) : déjà présent (qu, piège « la place du ∀ par rapport au ∨ » ; q64, q65).
- [max-4 p. 425] « et » de couple : déjà présent (fo, ex « les solutions de (x − 1)(x − 3) = 0 sont 1 et 3 » ; aussi raisonnements.ts).
- [max-5 p. 537] Math'x n° 61 (« plus de 6 bonnes réponses ») : déjà présent (raisonnements.ts, ex « une négation de manuel qui n'en est pas une » et exercice) ; non répété dans qu.
- [max-5 p. 537] Hyperbole n° 82, ∃x(x² ≠ 36 ⇒ …) : ajouté (qu, q98, forme « ∃ avec → ») ; la forme avec ∨ était déjà là (q73).
- [max-5 p. 574] ∀n implicite dans la convergence : déjà présent (raisonnements.ts, piège « la définition de la limite d'une suite, écrite avec un ∀ caché ») ; la phrase de qu (ex « nier la convergence d'une suite ») est réduite à un renvoi.
- [max-6 p. 627] tournures de l'implication universelle implicite (« lorsque », « les nombres qui ») : ajouté (fo, carte « « toujours », « forcément », « lorsque » ») ; existe aussi dans raisonnements.ts (carte « Lorsque, forcément, toujours, un »).
- [max-6 p. 629] l'implicite plus visible avec « un entier » qu'avec « ABCD » : ajouté (même carte).
- [max-6 p. 650, 652] « forcément », « obligatoirement », variable implicite : déjà présent, précisé (même carte).
- [L-logique-premier-ordre-2 p. 163] « chaque marin rêve d'un port » : ajouté (qu, « L'ordre… », ex « une phrase, deux lectures » ; q89, q90).
- [premier-ordre-2 p. 167] têtes de chevaux (Quine) : déjà présent, formule complète (fo, ex « un exemple de De Morgan, repris par Quine »).
- [premier-ordre-2 p. 184-185] domaine non restreint, Mallacoota : déjà présent sur le fond (qu, def « domaine non restreint par défaut » ; fo, « Choisir le domaine ») ; exemple écarté (facultatif).
- [L-pred-1 p. 2] « elle n'est pas la mère de Pierre », « aucun n'est le père de Paul » : déjà présent (fo, rem « le domaine se lit dans la situation »).
- [L-pred-1 p. 4] plusieurs contraires possibles, confusion contraire / contradictoire : ajouté (qu, « La dualité des quantificateurs », rem « plusieurs contraires, une seule contradictoire », exemple du feu rouge, renvoi à « Les connecteurs, un par un » ; q82, q83).
- [L-pred-1 p. 4, note 2] « marié » et « célibataire » : ajouté (même rem, avec renvoi à l'espace Philosophie, « Vocabulaire sémantique et sémiotique »).
- [L-pred-1 p. 7] les capitales et l'ordre des quantificateurs : ajouté (qu, « L'ordre… », intertitre « Avec deux variables : six formules », ex « les capitales » et évaluateur sur une structure de villes et de pays ; q92, q93). Le passage d'un prédicat à n places à n − 1 places (« ∃yP(Lyon, y) ») relève de libres-liees.ts (Q1).
- [L-pred-1 p. 15] les douze phrases : déjà présentes, transposées (f02 politiciens ; f19, f37, g05 « tous… ne… pas » ; f41 « si quelqu'un peut… » ; g38, g39 « personne n'aime un menteur » ; f56 « plus grand que n'importe lequel » ; f28 ; f57 ; f58 « tromper » ; f42 « tous ceux qui connaissent ») ; ajouté f76 (« quiconque »), f79 et f80 (« Léo critique tous ceux qui ne se critiquent pas eux-mêmes », puis C(l, l)), f77 et f78 (le barbier en formalisation, puis sa validité).
- [L-pred-1 p. 16] séries formule → français : déjà présentes, transposées (g27, g28, g29, g30, q72) ; ajouté g67 (∃x∀y¬A(x, y)). Belle-sœur et « exactement deux parents » relèvent de relations.ts et identite.ts (Q3).
- [L-prop-2 p. 11] quantificateur rejeté en fin de phrase : déjà présent (qu, piège « les quantificateurs en fin de phrase » ; q79).
- Lignes qui citent fo ou qu sans les viser en premier : [A-meta-3 p. 8-9, 13, 16-17], [A-structure-de-la-realite-real-2 p. 118-119, 138], [A-islam-1 p-0019], [L-dialectique-aristotenicienne-2 p. 183-184] (cible : analytique ou argumentation) ; [max-3 p. 235], [max-6 p. 644-645] (propositionnelle) ; [L-pred-1 p. 3] (pourquoi.ts, Q1) : laissées à leur intégrateur.
- [Plancher] quantificateurs généralisés (« la plupart », Mostowski) : vérifié, seulement une carte dans pourquoi.ts ; ajouté (qu, « Les quantificateurs restreints », intertitre « Et « la plupart » ? » : paragraphe, ex chiffré « aucun connecteur ne convient », histoire « les quantificateurs généralisés » (Mostowski 1957, Lindström 1966, Barwise et Cooper 1981), renvois à « Au-delà des propositions » et au chapitre « Löwenheim-Skolem » (Lindström) ; notion `generalises` ; q85, q86, q87 ; point d'« À retenir »).

## Débutants

### quantificateurs.ts

- **Lire ∀ et ∃** : intuition en deux gestes (la boîte d'œufs : un contre-exemple réfute « tous », un témoin suffit pour « au moins un ») ; exemple travaillé pas à pas, « vérifier à la main, élément par élément », chaque formule lue à voix haute ; la définition du domaine renvoie maintenant aux deux gestes. Exercices nouveaux : q96, q97 (compléter par « pour tout » ou « il existe »).
- **∀ avec →, ∃ avec ∧** : exemple de la vie courante, « le contrôleur du train » (la valise ne met pas la règle en défaut ; elle serait un faux témoin sous ∃ avec →).
- **« La plupart »** (notion nouvelle) : intuition (comparer deux nombres), exemple chiffré qui montre l'échec de → et de ∧, histoire, À retenir, trois exercices (q85, q86, q87).
- **Ordre des quantificateurs** : intuition (« qui choisit en premier ») ; exemple courant, « une clé pour chaque porte, ou un passe-partout », avec les deux formules lues à voix haute ; une phrase ambiguë (marin et port) ; l'erreur étudiée par Dubinsky et Yiparaki ; piège « un témoin dépend de ce qui le précède » (*N*(ε)) ; exemple évaluable (capitales) ; deux points d'À retenir. Exercices : q88, q89, q90, q91, q92, q93, q99.
- **Contraires et contradictoires** : le feu rouge (plusieurs contraires, une seule contradictoire), « marié » et « célibataire » ; q82, q83.
- **Vérité à vide** : exemple de ℕ (n² = 3) ; q84.
- **Portée** : « une parenthèse change tout » (Léa et la machine), avec l'analogie de ¬ ; q94, q95.
- **Négation** : en tête de section, intuition et exemple courant (« tous les trains de ce matin sont à l'heure ») ; q98 (∃ avec →).

### formalisation.ts

- **Quantificateurs cachés** : nouvelles tournures (« lorsque », « quand », relative), variable implicite qui passe inaperçue quand elle ressemble à un nom propre (« le carré ABCD ») ; « si » qui pose un cadre (ln), avec sa contraposée ; inceptive « à partir du rang 6 ». Exercices : g64, g65.
- **Registres** : vocabulaire de Duval gardé et précisé (conversion, traitement, non-congruence), tournures de la langue mathématique (Laborde) ; g66.
- **Formes catégoriques et syllogisme** : rem sur les modes ; f70, f71, f72 ; sorite f81 ; « quiconque » f76.
- **Relations** : f73, f74, f75 ; Léo (f79, f80) et barbier (f77, f78) ; lecture g67.
- **Ambiguïtés de portée** : le moyen de lever le doute sur « tous… ne… pas » est réuni dans la carte « Négation et tout ».

## Répétitions

### Réduites de mon côté (rappel d'une ligne et renvoi)

- qu, carte « Écritures concurrentes » ↔ langage.ts (« Les quantificateurs sous d'autres habits ») et pourquoi.ts (histoire des notations) : réduite ; je garde seulement la notation de Russell, absente ailleurs.
- qu, piège « ∀ n'est pas la conjonction des individus nommés » et rem suivante ↔ pourquoi.ts, rem « pourquoi ne pas écrire une longue conjonction ? » : exemple gardé en une phrase, raison de fond renvoyée à pourquoi.ts ; la phrase sur la « totalité ouverte » est retirée.
- qu, piège « trois raisons de rétablir le ∀ » ↔ libres-liees.ts (« trois sens de « implique » », « pourquoi l'implication est lue comme un « pour tout » », ex « si x² > 1 alors x > 1 ») : convention et domaine réduits à des renvois ; la raison propre au chapitre (la portée du ∀ omis) est gardée.
- qu, cartes démonstrateur / utilisateur ↔ raisonnements.ts (« Prouver et réfuter un énoncé quantifié », « Qui choisit, qui subit ») : remplacées par un paragraphe de deux phrases et un renvoi ; la carte « Illustration » doublait aussi l'ex « en mathématiques » du même chapitre.
- qu, ex « nier la convergence d'une suite » ↔ raisonnements.ts, piège sur le ∀ caché de la limite : la phrase sur le ∀n omis est devenue un renvoi.
- qu, mention de Dubinsky et Yiparaki dans le piège « M majore A » : renvoi à la nouvelle remarque.
- fo, « Trois registres pour un même énoncé » ↔ raisonnements.ts (« Le langage des démonstrations ») : réduit à un rappel et un renvoi (voir aussi « Erreurs »).
- fo, liste « Quelques remarques de lecture », item « Tous les F ne sont pas G » ↔ section « Ambiguïtés de portée » du même chapitre : réduit à un renvoi ; le moyen de lever le doute est passé dans la carte « Négation et tout ».

### Doublons repérés dans les fichiers d'autres intégrateurs (non modifiés)

- raisonnements.ts (Q6) : piège « « si quelqu'un… » est un quantificateur universel caché » double fo (carte « Dans l'antécédent d'une condition », piège « un indéfini dans l'antécédent ») et lois.ts (ex « le renversement dans la langue »).
- raisonnements.ts (Q6) : piège « « tous… ne… pas » est ambigu » double fo (« Ambiguïtés de portée ») et qu (piège « nier « tous… ne… pas » »).
- raisonnements.ts (Q6) : cartes « Lorsque, forcément, toujours, un » et « Avec, tel que » doublent fo (cartes « Des mots qui cachent un quantificateur ») ; ex « « 1 et 2 » : un « et » qui se traduit par un « ou » » double fo (ex « les solutions… sont 1 et 3 »). Il faudrait choisir une seule place, et mettre un renvoi dans l'autre.
- raisonnements.ts (Q6) : carte « Continuité uniforme » double qu (ex « en mathématiques », q68).
- raisonnements.ts (Q6), paragraphe « Dépister les affirmations cachées » : « « à partir de » cache une propriété et un changement » mérite la nuance de la nouvelle rem de fo (en mathématiques, on lit « à partir de » au sens large).
- langage.ts (Q1) : cartes « Grands opérateurs » et « La ponctuation des mathématiciens » doublent qu (def « quantificateurs et domaine fini », def « quantification restreinte et relativisée ») ; carte « Comment les lire » recoupe qu (« Les lectures françaises »).
- identite.ts (Q3) : la def « comparatif, superlatif, exceptif » (Fenton et Callie, « on ne dit rien du rapport ») suit une autre lecture que fo (Clio et Euterpe, clause ¬W(c, e)). J'ai ajouté dans fo une phrase qui présente les deux lectures et renvoie à identite.ts ; Q3 pourrait renvoyer à fo, section « Seuls, seulement et sauf ».
- identite.ts (Q3) : « la négation de ∃! a deux visages » recoupe une phrase de qu (« Il existe un unique ») ; recoupement mineur.
- Entre modules (renvois ajoutés de mon côté, rien de répété) : propositionnelle/connecteurs.ts (def « contradictoires et contraires ») ; philosophie/langage/vocabulaire-semantique.ts (marié et célibataire) ; syllogistique/carre.ts (histoire du carré) ; syllogistique/moderne.ts (modes qui survivent) ; syllogistique/composes.ts (sorite) ; conditionnelle/conditionnels.ts (« si » de pertinence) ; metatheorie/lowenheim-skolem.ts (Lindström).

## Erreurs du site corrigées

- qu, q06 et q36 : deux explications de QCM renvoyaient à la position d'une option (« la même erreur que la première », « la même phrase que la précédente »), alors que les options sont mélangées à l'affichage. Réécrites d'après le contenu.
- qu, « Le carré logique » : « la figure date de la tradition médiévale » était inexact. Le carré est absent chez Aristote ; il apparaît chez Apulée puis chez Boèce, qui le transmet au Moyen Âge (comme le dit syllogistique/carre.ts). Corrigé, avec un renvoi.
- fo, rem « tous, chaque, n'importe quel » : la distinction soignée entre « all », « every », « any », « a » et « some » est dans *The Principles of Mathematics* (1903, chapitre « Denoting ») ; « On Denoting » (1905) analyse ces expressions à partir de « everything », « nothing » et « something », c'est-à-dire de ∀ et de ∃. L'attribution à 1905 est corrigée.
- fo, « Trois registres » : l'analyse (Mesnil, d'après Duval) distingue quatre registres, et sépare le registre formalisé (en mots) du registre symbolique. Le texte confondait les deux. Corrigé par renvoi à la présentation juste de raisonnements.ts.
- fo, piège « un indéfini dans l'antécédent » : ∃x(f(x) = 3 → x > 1) était dite « vraie dès qu'un x rend f(x) = 3 faux ». C'est exact mais trop faible : la formule est vraie pour toute fonction (x = 2 rend le conséquent vrai). Précisé.

## Chiffres

- quantificateurs.ts : 0 section ajoutée (8) ; 16 blocs ajoutés (dont 1 intertitre et 1 évaluateur) et 1 structure (capitales) ; 1 notion ajoutée (`generalises` ; 20 au total) ; 18 exercices ajoutés (77 → 95 : q82 à q99).
- formalisation.ts : 0 section ajoutée ; 2 blocs ajoutés (rem) ; 0 notion ajoutée ; 16 exercices ajoutés (123 → 139 : f70 à f81, g64 à g67).
- Tests : `test-logique-chapitre.mts predicats …/quantificateurs.ts` : 95 exercices, 0 erreur, 0 avertissement ; `…/formalisation.ts` : 139 exercices, 0 erreur, 0 avertissement ; `test-logique-contenu.mts` : 307 chapitres, 14 441 exercices, 0 erreur, 0 avertissement ; `test-logique-symboles.mts` : 237 symboles, 0 erreur, 0 avertissement.
- Vérification des faits : les recherches web n'ont renvoyé que des liens sans texte. Les attributions (Mostowski 1957, Lindström 1966, Barwise et Cooper 1981, Dubinsky et Yiparaki 2000, Russell 1903/1905, programme de 2009) reposent sur des références classiques. Le résultat de Barwise et Cooper est formulé avec prudence (« énoncent, et l'on a démontré »).
