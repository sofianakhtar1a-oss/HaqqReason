# LOGIQUE-3 : rapport de l'intégrateur P1 (module `propositionnelle`)

Fichiers : `src/lib/logique-formelle/contenu/propositionnelle/raisonner.ts`, `langage.ts`, `connecteurs.ts`.
Aucun autre fichier modifié (ni `index.ts`, ni `carte.ts`). Les deux lots d'abord en attente (fiches L-prop-1 et
L-prop-3) ont été traités ensuite : voir la section « Complément L-prop » à la fin.

## Manques

Lignes de la matrice (section « ### propositionnelle », et lignes d'autres sections qui nomment mes fichiers) :

- [L-logique-complet-740-pages-1 p. 39-40] bivalence contestée, phrases à la fois vraies et fausses : ajouté (raisonner, « Les propositions », paragraphe de la bivalence : V et F, image de l'interrupteur, les deux façons d'y renoncer, LP de Priest et le menteur, renvoi à « La logique LP de Priest » des « Logiques paraconsistantes » ; exercice r23).
- [L-logique-complet-740-pages-1 p. 130-132] métavariables, « ¬A » lu comme concaténation, pourquoi pas de guillemets : ajouté (langage, « Des phrases aux variables », remarque « que désigne au juste ¬φ ? », avec le piège des parenthèses et les quasi-guillemets de Quine ; exercice a52).
- [L-logique-complet-740-pages-1 p. 181-183] l'athée et ¬(G → M) qui entraîne G : ajouté (connecteurs, « Réciproque, contraposée, inverse », exemple « le majordome, le jardinier et Paul », troisième paragraphe).
- [L-logique-complet-740-pages-2 p. 296] « Jane n'est pas pas heureuse » : déjà présent (connecteurs, « Bien nier », exemple « indémontable » : « pas malheureux » n'entraîne pas « heureux »). La remarque après ¬¬E revient à deduction-naturelle.ts (P4), qui peut y renvoyer.
- [L-logique-complet-max-1 p. 43-44] Philon, Diodore, et la lecture de Mesnil (implication à un instant contre implication quantifiée sur le temps) : ajouté (connecteurs, « L'implication matérielle et ses pièges », histoire « des mégariques aux logiciens modernes », deuxième paragraphe, avec renvoi au labyrinthe de predicats/raisonnements.ts). Chrysippe reste dans syllogistique/stoiciens.ts.
- [L-logique-complet-max-2 p. 122] « et » d'énumération (« 1 et 3 sont les solutions… ») : ajouté (connecteurs, « Négation, conjonction, disjonction », piège « verte et rouge », troisième paragraphe ; exercice pr61, transposé).
- [L-logique-complet-max-2 p. 123] exercice « compléter par et ou ou » et débat sur le corrigé : déjà présent (formalisation.ts, remarque « compléter par ET ou par OU » ; connecteurs, piège « une disjonction vraie peut sembler fausse », exercices pr6 et pr30). Récit de classe écarté (didactique).
- [L-logique-complet-max-2 p. 125] pas d'opérateur NON en français ; grec et arabe ; « non » devant un adjectif : ajouté et corrigé (connecteurs, « Bien nier », carte « Pas de mot « non » devant la phrase » ; voir « Erreurs »).
- [L-logique-complet-max-2 p. 127] Hyperbole n° 37, fonctions non croissantes, erreur de Pierre : ajouté (connecteurs, exercice pr67, transposé ; la progression conseillée, négation d'abord puis comparaison avec « décroissante », est dans l'explication). L'erreur de Pierre est juste : un couple suffit à « pas croissante », pas à « décroissante ».
- [L-logique-complet-max-2 p. 135] « implique », « entraîne » non grammaticaux entre propositions : ajouté (connecteurs, remarque « conditionnel ou implication ? », second paragraphe).
- [L-logique-complet-max-2 p. 135] Quine : « implique » relie des noms d'énoncés : ajouté (même paragraphe : « p ∧ q implique p » vaut la conséquence p ∧ q ⊨ p).
- [L-logique-complet-max-2 p. 135] « le faux implique n'importe quoi », maxime imprudente : ajouté (connecteurs, piège « « faux implique faux » n'est pas un cheminement » : d'une prémisse seulement fausse on ne déduit pas tout ; seule une prémisse contradictoire le permet, règle ⊥E ; exercice pr66). Le côté ⊥E reste à deduction-naturelle.ts (P4), qui peut y renvoyer.
- [L-logique-complet-max-2 p. 139-140] Rogalski et Rogalski 2004, profils face à une prémisse fausse : ajouté (connecteurs, « L'implication matérielle et ses pièges », remarque « une ligne qui ne va pas de soi, même pour des spécialistes » : environ un cinquième « logique », un cinquième « pertinent », quatre sur dix « non conditionnel »). Chiffres vérifiés dans la source (p. 136-137 de la thèse).
- [L-logique-complet-max-2 p. 140] Deloustal-Jorrand 2004, 16 sur 17 : ajouté (même remarque).
- [L-logique-complet-max-2 p. 166] note 8 (12, 14, 13 multiples de 4) : déjà présent (raisonner, « La validité », cartes des quatre « donc »).
- [L-logique-complet-max-2 p. 166-167] modus tollens dès huit ans ; deux cas de déduction, quatre pour l'équivalence : ajouté (connecteurs, « Réciproque, contraposée, inverse », remarque « ce qu'une implication vraie permet de conclure » ; exercice pr65). Les deux cas et les quatre étaient déjà dans arguments.ts : ma remarque est réduite à un rappel avec renvoi, plus l'exemple et le fait nouveau (huit ans, d'après Durand-Guerrier).
- [L-logique-complet-max-2 p. 167] « de faux, une démonstration de n'importe quoi » : ajouté (même piège que la ligne p. 135).
- [L-logique-complet-max-2 p. 206-207] connecteurs et opérations ensemblistes : ajouté (connecteurs, « Négation, conjonction, disjonction », remarque « les connecteurs et les ensembles » : ∩, ∪, complémentaire, inclusion, renvois à Mod(φ) de tables.ts et à « Prédicats et ensembles : le dictionnaire » de predicats/semantique.ts ; exercice pr60). Commutativité et associativité : déjà présentes (fiches).
- [L-logique-complet-max-2 p. 209] commentaire de 1970 sur l'implication : déjà présent pour les quatre formes, la contraposée, « A ⇒ B ⇒ C » et l'implication « sans lien » (connecteurs) ; ajouté : l'inclusion comme implication universelle (remarque « les connecteurs et les ensembles ») et les deux usages modus ponens / modus tollens (remarque citée plus haut).
- [L-logique-complet-max-2 p. 208] notation de la négation dans les programmes : déjà présent (connecteurs, carte « Lire à voix haute : NON, ET, OU », textes de 1970) ; le reste écarté (histoire des programmes).
- [L-logique-complet-max-2 p. 210-211] document ressource 2009, exemple 6 (a² = b², a = b, a = −b…) : ajouté (connecteurs, exercice pr72, transposé).
- [L-logique-complet-max-2 p. 211] les cosmonautes : ajouté (connecteurs, exercice pr68, transposé : « tous les joueurs de l'équipe A portent un maillot vert », quatre conclusions).
- [L-logique-complet-max-3 p. 241] trois façons de nier, pluralité des négations : déjà présent (connecteurs, « Bien nier », carte « Nier une relation »).
- [L-logique-complet-max-3 p. 274] tâches 1.1 à 1.5 sur ET/OU : ajouté (connecteurs, exercices pr62 pour le type 1.2, pr63 et pr74 pour le type 1.5). La typologie des manuels elle-même est écartée (classement de manuels, sans valeur pour le lecteur).
- [L-logique-complet-max-3 p. 280-281] former des implications et équivalences vraies entre trois propositions (a × b = 0…) : ajouté dans connecteurs plutôt que dans raisonner, où la notion « implication d'une valeur fixée contre énoncé universel » a sa place (exercice pr73).
- [L-logique-complet-max-4 p. 364] les symboles ne sont pas l'essentiel : déjà présent (langage, histoire « des phrases aux symboles ») ; le doublon de raisonner est réduit (voir « Répétitions »).
- [L-logique-complet-max-4 p. 366] « n est impair donc n est premier » : déjà présent (connecteurs, « Si… alors contre donc », carte « Pas de « pour tout » implicite » ; exercice pr24).
- [L-logique-complet-max-4 p. 366-369] « donc » lu comme une implication dans les manuels : déjà présent (connecteurs, piège « la flèche dans les manuels et dans les copies » ; raisonner, « « Donc » n'est ni vrai ni faux »). L'historique des programmes (1969-1999) est écarté : histoire des programmes scolaires, sans valeur pour le lecteur.
- [L-logique-complet-max-4 p. 367] « faux au départ, faux à la fin, donc vrai » : déjà présent (connecteurs, piège « « faux implique faux » n'est pas un cheminement » ; exercice pr26).
- [L-logique-complet-max-4 p. 376] (A ⇒ B) ∨ (B ⇒ A) : déjà présent (connecteurs, théorème « De deux implications opposées… » ; exercice c29) ; la version quantifiée relève de predicats/quantificateurs.ts.
- [L-logique-complet-max-4 p. 390-392] statut de la conjecture 1 (« tu as raison », « tu as tort ») : déjà présent (raisonner, « La validité », remarque « Si je vois de la lumière sous la porte… »). La nuance de Hache (« hors-sujet pour le donc ») relève de tables.ts (P2).
- [L-logique-complet-max-4 p. 425] « et » de couple contre « et » propositionnel : la ligne vise formalisation.ts (P3) ; l'analyse est maintenant dans connecteurs (« et » d'énumération, exercice pr61) : P3 peut y renvoyer.
- [L-logique-complet-max-5 p. 522] « 2 est pair ⇒ trois points non alignés déterminent un cercle » : déjà présent (connecteurs, exemple « des implications vraies qu'on n'énonce pas »).
- [L-logique-complet-max-5 p. 530] « fromage ou dessert ? » : déjà présent (connecteurs, paragraphe sur le « ou » de la langue, carte « Fromage ou dessert ? – Oui. », exercice c16).
- [L-logique-complet-max-5 p. 585, 587-591] Corneille, syntaxe et sémantique : déjà présent (raisonner, « Parler de la langue », exemple « mêmes mots, deux regards, trois dimensions »).
- [L-logique-complet-max-5 p. 608, 610-611] divisibles par 10, négation d'un ET : déjà présent sous une forme voisine (tables.ts, « Lire une table », exemple de la divisibilité par 6 avec De Morgan) ; renvoi ajouté (connecteurs, piège « la portée de la négation »). Pas de second exemple, pour ne pas doubler.
- [L-logique-complet-max-6 p. 620-621] « compléter par et ou ou » (manuel Indice) : déjà présent (formalisation.ts, remarque « compléter par ET ou par OU » ; connecteurs pr6, pr30).
- [L-logique-complet-max-6 p. 622] réunion définie sans « ou », « et d'adjonction » de R. Cori : ajouté (connecteurs, piège « verte et rouge », deuxième paragraphe ; attribution vérifiée dans la source).
- [L-logique-complet-max-6 p. 623] écrire une proposition n'est pas affirmer sa vérité ; écrire une loi avec ⇒ : ajouté (langage, piège « « p » n'est pas « p est vraie » », troisième paragraphe ; exercice n35).
- [L-logique-complet-max-6 p. 625-626] activité Vrai/Faux en Sixième : ajouté (connecteurs, exercices pr70, énoncés universels cachés, et pr71, un « donc » sur la divisibilité, transposés). Le dispositif de classe est écarté (didactique).
- [L-logique-complet-max-6 p. 627] formes des affirmations : déjà présent pour la part de raisonner (« A donc B » est un raisonnement) ; l'inventaire des tournures relève de predicats/formalisation.ts.
- [L-logique-complet-max-6 p. 642-643] circuit de Grenoble, conjectures 2 à 4 : ajouté (connecteurs, exercice pr69 : une conjecture sans aucun exemple, et pourtant fausse) ; déjà présent : la vérité à vide (pr51) et le contre-exemple unique (pr37, cartes « Presque rien que des exemples… »). Les votes et le déroulement de classe sont écartés (didactique).
- [L-logique-complet-max-6 p. 644] conjecture 3 « si L3 alors L2 » : ajouté (pr69, transposé avec une lampe L4).
- [L-logique-complet-max-6 p. 650] condition nécessaire (« obligatoirement ») : déjà présent (connecteurs, « Condition nécessaire, condition suffisante »).
- [L-logique-livre-complet-190-1 p. 17] notation polonaise = parcours préfixe de l'arbre ; adaptée aux machines : ajouté (langage, « Sans parenthèses : les notations polonaises » : paragraphe sur les parcours préfixe, suffixe et infixe, arbre de (p ∧ q) → ¬r ; exercice a51).
- [L-logique-complet-740-pages-2 p. 429-430] longues conjonctions associées à gauche (« vérifier propositionnelle/langage.ts ») : déjà présent (langage, « Priorités, associativité et parenthèses », définition « associativité »).
- [L-logique-premier-ordre-1 p. 15] la logique éclaire la structure des langues : déjà présent (raisonner, remarques « la forme ne dépend pas de la langue » et « pourquoi étudier des phrases éclaire-t-il la pensée ? »).
- [L-logique-premier-ordre-1 p. 16] notation canonique : renvoi (raisonner, « Modéliser, et choisir une logique », vers la remarque « une notation canonique ? » de predicats/pourquoi.ts, où l'élément est déjà traité).
- [L-logique-premier-ordre-1 p. 17] pas de transfert d'un domaine à l'autre : déjà présent (raisonner, piège « la logique ne rend pas meilleur penseur en tout » ; exercice n04).
- [L-logique-premier-ordre-1 p. 18-19] apprendre à traduire et à dériver est un savoir-faire, affaire de coup d'œil : ajouté (raisonner, « Ce que fait la logique », remarque « apprendre la logique : un savoir-faire » ; exercice r21).
- [L-logique-premier-ordre-1 p. 23] phrase et proposition, ambiguïté, désaccord sur ce que sont les propositions : ajouté (raisonner, « Les propositions », remarque « phrase et proposition » ; exercice r22). L'exemple ambigu est « L'avocat est mûr » (« La petite brise la glace » est déjà dans formalisation.ts).
- [L-logique-premier-ordre-1 p. 26-28] la table de vérité comme table d'une fonction (carré, domaine, image) : ajouté (connecteurs, « Qu'est-ce qu'un connecteur ? », exemple « lire une table comme la table d'une fonction »).
- [L-logique-premier-ordre-1 p. 51] coût d'un connecteur de plus ; les langues ont fait le même tri : ajouté (connecteurs, même section, paragraphe des seize connecteurs).
- [L-logique-premier-ordre-1 p. 58-60] la promesse du dollar lue comme un biconditionnel : déjà présent (formalisation.ts, carte « La perfection conditionnelle ») ; renvoi ajouté (connecteurs, piège « ↔ contre → »).
- [L-logique-premier-ordre-1 p. 79] le menteur ne s'écrit pas dans le langage propositionnel : ajouté (langage, « Des phrases aux variables », remarque « le menteur ne trouve pas de place ici » : p ↔ ¬p n'a aucun modèle, pas d'autoréférence ; renvoi à « Le Menteur et ses variantes » ; exercice n36).
- [L-prop-2 p. 4-5] table de l'implication justifiée par la disjonction ; exemple de l'alibi : ajouté (connecteurs, carte « La disjonction » ; intertitre devenu « Sept autres façons de se convaincre de la table ») ; l'alibi est déjà présent sous une autre forme (carte « Le crime »).
- [L-prop-2 p. 5-6] « proposition » = énoncé non encore tranché, « assertion » une fois démontré : renvoi (langage, définition « bien formée, vraie, fausse », vers la remarque « proposition, assertion, conjecture » de predicats/raisonnements.ts, qui traite déjà cette variante).
- [L-prop-2 p. 12-13] le mot « antilogie » : la ligne vise tautologies.ts (P2), qui l'a déjà ajouté. Rien ici.
- [L-logique-complet-max-1 p. 101-102] distinction outil/objet (Douady) : déjà présent (raisonner, « Parler de la langue », dernière remarque).
- [L-logique-complet-max-1 p. 111-112] « n est pair donc n² est pair » n'est pas une proposition : déjà présent (raisonner, « « Donc » n'est ni vrai ni faux ») ; l'ajout prévu vise predicats/raisonnements.ts.
- [L-logique-complet-max-1 p. 114-115] assertion et actes de langage d'Austin : déjà présent (raisonner, remarque sur l'assertion) ; renvoi ajouté vers « Actes de langage, implicature et communication » (« Philosophie du langage », espace « Philosophie »).
- [L-logique-complet-max-1 p. 19-20, 89-91, 93-94] registres de représentation (Duval, Laborde) : ces lignes visent predicats/formalisation.ts, où les registres sont présents ; renvoi ajouté (raisonner, définition « langue naturelle et langue formelle », vers « Trois registres pour un même énoncé »).

Plancher (« ### Plancher : propositionnelle »), notions qui relèvent de mes chapitres :

- lecture et nuances des connecteurs : présent (connecteurs), complété (lecture d'une table, ↔ contre →, « et » d'énumération).
- notation polonaise : présent (langage), complété (parcours de l'arbre).
- seize connecteurs binaires : présent (connecteurs, « Qu'est-ce qu'un connecteur ? » ; le détail est dans fonctions.ts).
- paradoxes de l'implication matérielle : présent (connecteurs), complété (déduire du faux, enquête Rogalski).
- implicatures (Grice) : présent (connecteurs et formalisation.ts).
- Craig (« insuffisant ? ») : hors de mes chapitres (métathéorie, conséquence).

## Débutants

- **raisonner.ts** (porte d'entrée ; structure gardée, aucune section ajoutée) :
  - Validité : exemple travaillé pas à pas (deux arguments sur Félix : la méthode du contre-exemple, puis l'échec de la recherche) ; exercice r20 (reconnaître un contre-exemple).
  - Proposition et bivalence : notation V et F, intuition de l'interrupteur, les deux façons de renoncer à la bivalence ; remarque « phrase et proposition » ; exercices r22, r23 (dont le piège « bivalence » contre « contingence »).
  - Premiers signes lus à voix haute : « p ou q ; non p ; donc q », → « si p, alors q », ∧ « et », ⊨ « a pour conséquence ».
  - Méthode : remarque « apprendre la logique : un savoir-faire » ; exercice r21.
  - Six « À retenir » ajoutés (sections « Ce que fait la logique », « Les propositions », « La forme logique », « Déduction, induction, abduction », « Modéliser », « Parler de la langue ») ; la section « La validité » avait déjà le sien.
  - Gloses pour les termes employés avant leur définition : la lettre p, « valuation », « affirmation du conséquent » (renvoi à la section qui l'explique).
- **langage.ts** :
  - Métavariables : lecture à voix haute du schéma, image de l'identité algébrique (a + b)², lecture de ¬φ par concaténation et piège des parenthèses ; exercice a52.
  - Lecture unique : note de lecture (les deux preuves peuvent être sautées à la première lecture).
  - Induction structurelle : intuition de la recette sans gluten.
  - Signes d'ensembles : phrase d'introduction avant les cartes, qui arrivaient sans transition.
  - Notation polonaise : les trois parcours de l'arbre, avec un arbre dessiné ; exercice a51.
  - Assertion : écrire une loi n'est pas l'affirmer ; exercice n35. Menteur : exercice n36.
- **connecteurs.ts** :
  - Lire une table : image de la table d'une fonction ; « À retenir » de la première section.
  - ∧, ∨ : dictionnaire avec les ensembles (Venn), « et » d'énumération et d'adjonction ; exercices pr60 à pr63, pr74.
  - ¬ : « non » devant un adjectif ; exercice pr67 (non croissante n'est pas décroissante).
  - → : septième justification (par la disjonction), enquête sur la ligne « antécédent faux », déduire d'une prémisse fausse, l'exemple de l'athée, « implique » et la grammaire, modus tollens ; exercices pr65, pr66, pr68 à pr73.
  - ↔ : piège « ↔ contre → » avec sa table (une seule ligne les sépare) ; exercices pr59, pr64.

## Répétitions

Réduites dans mes fichiers (rappel d'une ligne et renvoi) :

- raisonner, histoire « les symboles ne sont pas l'essentiel » : doublait langage, histoire « des phrases aux symboles » (plus complète, avec l'équation d'al-Khwārizmī). Réduite à un rappel et un renvoi.
- langage, remarque « une proposition parle des objets… » (premier paragraphe) : doublait raisonner, définition « langage et discours ». Réduite à un rappel et un renvoi.
- connecteurs, définition « « p, donc q » » (premier paragraphe) : doublait raisonner, « « Donc » n'est ni vrai ni faux ». Réduite à un rappel et un renvoi ; le second paragraphe, propre au conditionnel, est gardé.
- connecteurs, piège « la flèche dans les manuels » (« A ⇒ B ⇒ C ») : doublait langage, piège « p → q → r n'est pas une chaîne de raisonnement » (vérification par les valeurs comprise). Réduit à un rappel et un renvoi.
- connecteurs, piège « ↔ n'est pas ≡ » : redisait la définition de ≡ donnée deux sections plus haut. Réduit à un rappel, en gardant le théorème qui relie ↔ et ≡.
- connecteurs, carte « Les constantes » : redisait « V et F sont des valeurs, non des formules » (déjà dans les fiches de ⊤ et de ⊥, dans langage et dans tables.ts). Réduite à un rappel et un renvoi.
- connecteurs, ma remarque sur ce qu'une implication vraie permet de conclure : arguments.ts a déjà la remarque « ce qu'une implication vraie autorise ». Réduite à un rappel avec renvoi ; seuls l'exemple et le fait nouveau (modus tollens dès huit ans) restent.

`tables.ts` répète-t-il les tables des connecteurs ? Non : sa définition récursive de la valeur (une clause par connecteur) est la version formelle, nécessaire à ce chapitre, et sa section « Des raccourcis sûrs » renvoie déjà aux fiches de connecteurs.ts. Deux recoupements à traiter côté P2 (je ne modifie pas tables.ts) :

- tables.ts, piège « classer des cas n'est pas dresser une table de vérité » : il redéfinit exemple, contre-exemple et hors-sujet et leur correspondance avec la table de →, ce que fait déjà connecteurs.ts (section « Tester une implication », définition et paragraphe suivant). Proposition : remplacer les trois définitions par un rappel et un renvoi, et garder le point propre au piège (ce tableau n'est pas une table de vérité).
- tables.ts dit deux fois que V et F ne sont pas ⊤ et ⊥ (définition « les deux valeurs de vérité et leurs noms », puis piège « V et F ne sont pas ⊤ et ⊥ »), après langage.ts (définition « constantes ⊤ et ⊥ »). Proposition : garder le piège et réduire la phrase de la définition.

Autres recoupements dans le module, à surveiller :

- consequence.ts, cartes « ≡ contre ↔ » : c'est le lieu formel ; connecteurs.ts garde un piège court (le contraste avec le voisin ↔) qui renvoie à consequence.ts.
- Circuits : connecteurs.ts a trois exercices de circuit (pr37, pr51, pr69) et les trois cartes « exemple, contre-exemple, hors-sujet ». Si P2 développe le circuit de Grenoble dans tables.ts (lignes max-4 p. 382-386), il gagnera à renvoyer à connecteurs.ts plutôt qu'à reprendre ces cas.
- Cosmonautes (ligne max-3 p. 281, arguments.ts, P3) : connecteurs.ts a maintenant la version transposée (pr68, maillots). Si P3 ajoute l'exercice, qu'il le transpose autrement ou renvoie.
- Double négation de la langue (ligne 740-2 p. 296, deduction-naturelle.ts, P4) et règle ⊥E (lignes max-2 p. 135, 164, 167) : connecteurs.ts traite le versant langue et le versant « implique » ; P4 peut renvoyer.

Doublons avec d'autres modules : aucun créé. Les éléments déjà traités ailleurs reçoivent un renvoi (predicats/raisonnements.ts pour « proposition, assertion, conjecture » et le labyrinthe ; predicats/pourquoi.ts pour la notation canonique ; predicats/formalisation.ts pour les registres ; predicats/semantique.ts pour le dictionnaire ensembliste ; paradoxes pour le Menteur ; paraconsistante pour LP ; philosophie/langage pour les actes de langage).

## Erreurs du site corrigées

- connecteurs.ts, carte « Pas de mot « non » devant la phrase » : « certaines langues (le grec ancien, l'arabe) marquent la négation par une particule distincte » était imprécis (le français a lui aussi des particules, « ne… pas ») et ne disait pas ce qui compte. Remplacé par ce que dit la source : les stoïciens exigeaient, pour nier une proposition, la particule négative en tête de toute la phrase, où elle joue le rôle de ¬ ; l'opérateur arabe est attribué à Durand-Guerrier et Ben Kilani (2004), sans détail non vérifié.
- Aucune autre erreur trouvée dans les trois chapitres. Les faits nouveaux ont été vérifiés dans les sources (enquête Rogalski, thèse Deloustal-Jorrand, modus tollens à huit ans, Diodore et le temps, « et d'adjonction » de Cori, convention de concaténation et exemple de l'athée de *forall x*) ; la recherche web sur Ben Kilani n'a rien donné d'exploitable, d'où la formulation prudente.

## Chiffres

- Sections ajoutées : 0 (structure de raisonner.ts gardée). Un intertitre renommé : « Sept autres façons de se convaincre de la table ».
- Blocs ajoutés : 21 (raisonner 9, dont 6 « À retenir » ; langage 5 ; connecteurs 7), plus une carte (« La disjonction ») et des paragraphes ajoutés à des blocs existants.
- Notions ajoutées : 0 (chaque ajout se rattache à une notion existante, qui a toujours au moins deux exercices).
- Exercices ajoutés : 24. raisonner 63 → 67 (r20 à r23) ; langage 88 → 92 (a51, a52, n35, n36) ; connecteurs 126 → 142 (pr59 à pr74).
- Tests :
  - `test-logique-chapitre` : raisonner 67 exercices, langage 92, connecteurs 142 ; 0 erreur, 0 avertissement chacun.
  - `test-logique-symboles` : 237 symboles ; 0 erreur, 0 avertissement.
  - `test-logique-contenu` (dernier passage) : 303 chapitres, 14 171 exercices ; 1 erreur, dans argumentation/schemas.ts (fichier d'un autre intégrateur, en cours de modification : une notion sans exercice) ; aucune dans propositionnelle. Un passage précédent signalait deux erreurs dans predicats/pourquoi.ts, corrigées depuis par leur intégrateur.

## Complément L-prop

Fiches L-prop-1 (Benferhat ; cours complet ; Dehornoy) et L-prop-3 (Roegel), lignes de la matrice régénérée qui visent
mes trois fichiers. Aucune ne vise connecteurs.ts : les éléments de L-prop-1 qui le nomment (lectures, tables, carré
rouge et gris, biconditionnel) sont tous PRÉSENT, et le fichier n'a pas changé.

Manques :

- [L-prop-3 p. 5-6] faits abstraits mis en correspondance avec des faits concrets, image du monde révisable : déjà présent (raisonner, « Modéliser, et choisir une logique » : paragraphe d'ouverture, définition « la modélisation en trois temps », remarque « le problème de l'adéquation », qui dit que la formalisation se révise quand les connaissances changent).
- [L-prop-3 p. 11] atome conjonctif « la climatisation est branchée et il fait frais » : déjà présent, et la fiche se trompe de verdict (langage, « Des phrases aux variables », exemple « le découpage décide de ce qu'on peut déduire », avec exactement cet exemple ; exercice n10). Rien à ajouter.
- [L-prop-3 p. 12] atomes entre guillemets, les cinq phrases du tableau : complété (langage, exemple « mettre les atomes entre guillemets », troisième paragraphe : une conjonction de négations, et une négation cachée dans « personne » qu'on sort de l'atome). Exemples transposés, pas ceux du document ; exercice a53 (traduction, avec la méthode en explication).
- [L-prop-3 p. 13] la vache dans le désert, prémisse cachée : déjà présent, la fiche se trompe là aussi (raisonner, exemple « la vache dans le désert », deux blocs d'argument, exercices n34 et n35, conseil « elle montre ce qu'il faut ajouter »). Complété d'une phrase : le sens de « désert » ne sert à rien au calcul, qui n'entre pas dans les atomes ; on écrit la prémisse sous-entendue au lieu de forcer la déduction, et le mot « enthymème » renvoie à la carte « Prémisse sous-entendue » d'arguments.ts, où il est déjà défini.
- [L-prop-3 p. 45] bibliographie commentée : ajouté (raisonner, liste « Pour aller plus loin », ligne « Pour s'initier » : Quine, Rivenc, Gochet et Gribomont, Lalement, avec un mot sur chacun). Sans éditeur ni année : la recherche web n'a pas permis de confirmer ceux de la fiche (par exemple « Quine, PUF 1973 »). Largeault est écarté pour la même raison.
- [L-prop-1 p. 21-23] λ-abstraction, fonction anonyme, lambda de Python : ajouté (langage, carte « λ, ω », exemple λx. x² et renvoi au chapitre « Preuves et programmes » de la logique intuitionniste).
- [L-prop-1 p. 40-43] substitution montrée sur des arbres (élément PRÉSENT, avec une réserve sur l'illustration) : ajouté (langage, « Induction structurelle », paragraphe « substituer, c'est greffer » et deux arbres, avant et après [¬q/p]).
- Les autres lignes de ces fiches visent tables.ts, consequence.ts, formes-normales.ts, resolution.ts, sequents.ts (P2, P4, P5), les prédicats ou la métathéorie : laissées à leurs intégrateurs.

Erreurs : celles que signalent les fiches ne touchent pas mes chapitres. La convention de priorités de Benferhat (⇔ et ⇒ au même niveau) est déjà décrite dans langage.ts comme une convention parmi d'autres ; le Tractatus est cité en 1.1 et 1.2 dans raisonner.ts, sans la numérotation fautive « 1.2.1 ».

Débutants : intuition de la greffe pour la substitution ; méthode des guillemets étendue aux négations cachées ; lecture du λ.

Chiffres : 0 section, 0 notion ; 3 blocs ajoutés (langage : un paragraphe et deux arbres) et 4 compléments de blocs existants (vache, liste de lectures, carte λ, exemple des guillemets) ; 1 exercice ajouté (langage 92 → 93). Tests de chapitre : raisonner 67, langage 93, connecteurs 142 exercices ; 0 erreur, 0 avertissement chacun.
