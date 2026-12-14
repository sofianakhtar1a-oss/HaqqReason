# Intégration LOGIQUE-3 — groupe Q1 (module `predicats`)

Fichiers : `src/lib/logique-formelle/contenu/predicats/pourquoi.ts`, `langage.ts`, `libres-liees.ts`.
Sources lues : section « ### predicats » de la matrice, lignes d'autres sections qui visent ces trois fichiers
(second-ordre, metatheorie, analytique, propositionnelle), et lignes des fiches marquées PRÉSENT mais avec une
partie signalée absente (forall x, Heil, Bodin, Mesnil, les quatre cours de L-pred-1 dont Michels).

Constat général : beaucoup de lignes de la matrice étaient déjà traitées dans le texte actuel (le site a évolué
depuis la lecture des fiches). Chaque ligne a été revérifiée par `grep` dans tout `src/lib/logique-formelle/`.

## Manques

### Matrice, section « ### predicats »

- [L-logique-complet-740-pages-2 p. 429-430] association à gauche de A₁ ∧ … ∧ Aₙ, pas de mélange de ∧ et ∨ sans parenthèses : déjà présent (langage.ts, section « Conventions d'écriture », carte « Autre convention : sans priorité ») ; complété par la convention propre au site (∧ et ∨ associés à gauche, sans effet sur le sens), carte « Priorité des symboles », avec renvoi vers propositionnelle/langage.ts, section « Priorités, associativité et parenthèses ».
- [L-logique-complet-740-pages-2 p. 432] repérer libres et liées dans cinq formules : ajouté (libres-liees.ts, exercices v38, v39, v40 ; formules transposées, dont une à variables indicées x₁, x₂, x₃).
- [L-logique-complet-max-1 p. 15-16] la logique, science du raisonnement et du langage (TLFi) : ajouté (pourquoi.ts, section « Un raisonnement qui échappe aux propositions », remarque « la question qui guide ce module »).
- [L-logique-complet-max-1 p. 70] Frege : le « si… alors » ne rend bien son signe que si une partie du contenu est indéterminée : ajouté (pourquoi.ts, section « L'Idéographie de Frege », remarque « un signe que « si » traduit mal », avec renvoi vers le piège « trois sens de « implique » » de libres-liees.ts ; exercice r15).
- [L-logique-complet-max-1 p. 87] Ducrot (1966) : « frère de » / « inconnu de », restreindre le langage de la logique : déjà présent sans le nom (langage.ts, exemple « lecture de Rab ») ; complété (Ducrot, 1966 ; la symétrie s'écrit comme une prémisse) ; exemple corrigé (voir « Erreurs ») ; exercice l36 (validité, contre-modèle).
- [L-logique-complet-max-1 p. 89-91] Laborde : « n est pair », lecture « n appartenant à ℕ », reprise de la lettre : déjà présent pour ce qui touche mes chapitres (libres-liees.ts, intertitre « Une lettre qui joue le rôle d'un nom ») ; les quatre catégories de Laborde relèvent de formalisation.ts (Q2).
- [L-logique-complet-max-1 p. 109-110] langue et langage ; langage et discours mathématiques : déjà présent (langage.ts, remarque « « langage » chez le linguiste et chez le logicien ») ; corrigé (voir « Erreurs ») et complété (le discours de celui qui démontre, renvoi vers raisonnements.ts, section « Le langage des démonstrations »).
- [L-logique-complet-max-1 p. 113-114] construire une expression brique par brique (x, x + 1, « x + 1 = 0 »…) : déjà présent (langage.ts, section « Bien formée ou mal formée ? », exemple « des assemblages qui ne sont pas des expressions »).
- [L-logique-complet-max-2 p. 118-119] variable = nom d'objet, « soient a et b deux réels », lettres de points et de fonctions : déjà présent (libres-liees.ts, carte « Pas seulement des nombres »).
- [L-logique-complet-max-2 p. 119] variables d'algorithmique, variables aléatoires : déjà présent (libres-liees.ts, carte « Pas une variable informatique » et remarque « pour un programmeur ») ; exercice ajouté (v42).
- [L-logique-complet-max-2 p. 142] Aristote, Peirce et Mitchell : déjà présent (pourquoi.ts, carte « Peirce et Mitchell (1883-1885) », avec le rôle de Mitchell et l'antériorité de Frege, conformément à la section « Erreurs » de la fiche).
- [L-logique-complet-max-2 p. 212-214] « f(x) = 2x + 5 » : des prédicats qui masquent ∀ ou ∃ : déjà présent (libres-liees.ts, piège « le même motif, trois quantifications »).
- [L-logique-complet-max-3 p. 274] « x + y et x − y sont tous les deux pairs » (discuter selon les valeurs) : ajouté (libres-liees.ts, exercice v45, notion « ouverte »).
- [L-logique-complet-max-4 p. 363] les fausses différences entre langue courante et langage mathématique (sous-entendus, synonymes, vocabulaire, syntaxe) : ajouté (libres-liees.ts, remarque « les fausses pistes », après la thèse de Cori).
- [L-logique-complet-max-4 p. 364] les symboles ne sont pas l'essentiel : ajouté en une phrase dans la même remarque, avec renvoi vers propositionnelle/raisonner.ts, section « Parler de la langue » (carte « les symboles ne sont pas l'essentiel »), qui traite déjà le point.
- [L-logique-complet-max-5 p. 536] « n entier multiple de 6 » : le domaine est présupposé, la négation ne le touche pas : ajouté (libres-liees.ts, piège « nier sans toucher au domaine » ; exercice v44).
- [L-logique-complet-max-5 p. 585, 587-591] syntaxe et sémantique, vers de Corneille : déjà présent ailleurs (propositionnelle/raisonner.ts, section « Parler de la langue ») ; renvoi ajouté (langage.ts, intertitre « La syntaxe d'abord, le sens ensuite »).
- [L-logique-complet-max-6 p. 623] la variable qui disparaît de la colonne « représentation » (un intervalle s'écrit sans variable) : ajouté (libres-liees.ts, définition « domaine de validité », alinéa « Ne confonds pas la condition et l'ensemble »).
- [L-logique-premier-ordre-2 p. 143] uniformisation « est une chose sage », « est une chose qui s'assoit » : déjà présent pour l'adjectif (pourquoi.ts, définition « terme général ») ; complété pour le verbe, avec renvoi vers le piège « « chose » n'est pas un prédicat » de formalisation.ts.
- [L-logique-premier-ordre-2 p. 167] Quine, têtes de chevaux, formule complète : déjà présent (formalisation.ts, exemple « un exemple de De Morgan, repris par Quine ») ; renvoi ajouté depuis pourquoi.ts (carte « Une relation et ses composés »).
- [L-logique-premier-ordre-3 p. 241-242] ∀xFx → ∀xGx ⊬ ∀x(Fx → Gx) : la ligne vise semantique.ts (Q4) ; l'exercice l19 de langage.ts existe déjà ; laissé à Q4.
- [L-pred-1 p. 3] « Tous sont gentils » : pourquoi pas une inclusion H ⊂ G ? : ajouté (pourquoi.ts, « Troisième ingrédient », remarque « pourquoi pas une inclusion ? » ; exercice r16).
- [L-pred-1 p. 11] bibliographie commentée : écarté (le site ne tient pas de bibliographie par chapitre ; une liste de titres n'aide pas le débutant ; les auteurs sont cités là où leurs idées sont enseignées).
- [L-pred-1 p. 2] univers du discours sous-entendu : « Elle n'est pas la mère de Pierre », « Aucun n'est le père de Paul » : ajouté (pourquoi.ts, « Troisième ingrédient », paragraphe sur le domaine et exemple « des domaines sous-entendus », exemples transposés ; exercices r11, r12, r17). La matrice proposait formalisation.ts ; le message de lancement l'attribuait à Q1 : le domaine est désormais introduit dès le premier chapitre, le détail restant dans quantificateurs.ts (« Le domaine compte »).
- [L-pred-1 p. 2] variable d'individu, « élément générique », « les étoiles brillent la nuit » : ajouté (libres-liees.ts, carte « Une variable ne « varie » pas », exemple transposé : « les chats ont des moustaches », le pluriel disparaît).
- [L-pred-1 p. 3] « éléments distingués » : ajouté (pourquoi.ts, remarque « on ne peut pas tout nommer »).
- [L-pred-1 p. 5] prédicat = relation homogène ; prédicat et relation : ajouté (pourquoi.ts, remarque « prédicat ou relation ? » ; exercice r17).
- [L-pred-1 p. 7] quantifier une place d'un prédicat donne un prédicat à n − 1 places (« capitale d'un état ») : déjà présent en substance (libres-liees.ts, exemple « une condition qui se vérifie ») ; complété par la règle « chaque quantificateur retire une place » et l'exemple transposé $Prête(x, y, z)$ ; exercice v43.
- [L-pred-1 p. 8] « thèse de Frege » : ajouté (pourquoi.ts, section « L'Idéographie de Frege », paragraphe après « Fonction et argument »).
- [L-pred-1 p. 10] ⊢ employé pour la validité intuitive : le site est déjà plus juste (pourquoi.ts, remarque « raisonnement et argumentation ») ; trois emplois fautifs de ⊢ dans pourquoi.ts corrigés (voir « Erreurs »).
- [L-pred-1 p. 10] « problème fondamental de la logique élémentaire » : ajouté (pourquoi.ts, remarque « la question qui guide ce module », qui annonce le plan du module : langage, sens, preuves, et la réponse nuancée : complétude, indécidabilité).
- [L-pred-1 p. 12] loi d'induction pour les termes : ajouté (langage.ts, section « Induction et lecture unique », théorème « principe d'induction sur les termes » ; exercice l35).
- [L-pred-1 p. 13] « formule ouverte » au sens de « sans quantificateur » : déjà présent (libres-liees.ts, remarque « des mots qui flottent »).
- [L-pred-1 p. 17] quatre formules et leur corrigé par le calcul de Free : ajouté (libres-liees.ts, exercices v38, v39 — quantificateur vide ∀y devant Fx —, v41 — calcul de *FV*).
- [L-pred-1 p. 2, Lassaigne] « certains étudiants assistent à tous les cours… » : vise deduction.ts ou raisonnements.ts (Q5, Q6) ; laissé.
- [L-prop-2 p. 11] quantificateur rejeté en fin de phrase : déjà présent (quantificateurs.ts, piège « les quantificateurs en fin de phrase », Q2 ; et langage.ts, « La syntaxe d'abord, le sens ensuite », *∃y, x = y², ∀x*).
- [L-prop-2 p. 8] « ∀x, P(x) » et « ∃x : P(x) » : déjà présent (langage.ts, carte « La ponctuation des mathématiciens », remarque « d'autres écritures dans les manuels ») ; renvoi ajouté vers quantificateurs.ts, section « Les quantificateurs restreints ». Le refus de l'existence non constructive relève du module intuitionniste.

### Matrice, autres sections (lignes qui visent mes fichiers)

- [L-logique-livre-complet-190-1 p. 57] (Bodin, section second-ordre) « le premier ordre décrit bien le local, mal le global », dimension d'un espace vectoriel : ajouté (pourquoi.ts, section « Ce que dit le premier ordre, et ce qu'il ne dit pas », remarque « le local et le global » et À retenir ; annoncé en une ligne dans la section « Pourquoi « premier ordre » » ; renvoi vers metatheorie, chapitre « La compacité », sections « La finitude n'est pas exprimable » et « La connexité n'est pas exprimable » ; exercices r13, r14). Placé dans la section des limites plutôt qu'en toute première page : au début, le lecteur ne connaît pas encore ∀. L'énoncé retenu, « aucune formule ne dit « cet espace est de dimension finie » », est vrai dans toutes les formalisations usuelles (une ou deux sortes) ; « il y a n vecteurs indépendants » n'est donné que « dans un langage qui parle aussi des scalaires », où il est exact. Gaifman (1982) vérifié par recherche web.
- [L-logique-complet-max-1 p. 102-103] (section metatheorie) « ∀x ∃y > x » mal formée mais tolérée, lemme d'Euclide à conjonction masquée : déjà présent (langage.ts pour « ∀x ∃y > x » ; formalisation.ts, exemple « le lemme d'Euclide, ou une conjonction cachée ») ; renvoi ajouté depuis langage.ts.
- [L-logique-complet-max-2 p. 118] (section analytique) statut logique des variables et « statuts de la lettre » de la didactique de l'algèbre : ajouté (libres-liees.ts, exemple « un paramètre est libre, une inconnue est muette », phrase d'ouverture).
- [L-logique-complet-max-2 p. 225-231] (section analytique) proposition et variable dans les manuels : écarté pour l'histoire des manuels (hors périmètre) ; la terminologie « assertion / proposition » est déjà présente (libres-liees.ts, remarque « des mots qui flottent »).
- [L-logique-complet-max-6 p. 623] (section propositionnelle) une loi écrite avec « ⇒ » a deux sens : vise d'abord propositionnelle/langage.ts ; libres-liees.ts traite déjà l'affirmation de la clôture universelle (remarque après « clôture existentielle et satisfaisabilité ») ; laissé à l'intégrateur propositionnel.
- [L-logique-complet-max-6 p. 625-626] (section propositionnelle) activité vrai/faux de Sixième : vise propositionnelle/connecteurs.ts ; laissé.
- [A-meta-3 p. 5-6], [A-structure-de-la-realite-real-1 p. 108 et p. 111-112], [A-structure-de-la-realite-real-2 p. 120] : visent analytique (fondateurs, métaphysique analytique) ; la partie logique est déjà présente (langage.ts, pourquoi.ts, relations.ts) ; rien à ajouter de mon côté.

### Fiches : lignes PRÉSENT avec une partie signalée absente

- [L-logique-complet-max-1 p. 69] juger faux = affirmer la négation : déjà présent (pourquoi.ts, définition « contenu et jugement »).
- [L-logique-complet-max-1 p. 72-74] Frege refuse le mot « variable », contraste avec Russell : déjà présent (libres-liees.ts, histoire « le mot « variable » »).
- [L-logique-complet-max-1 p. 74-75] 133 lois : ajouté en incise (pourquoi.ts, « Les lois de base et les déductions ») ; le développement est déjà dans propositionnelle/axiomatique.ts.
- [L-logique-complet-max-1 p. 76] x < y, ∀y x < y, ∃x∀y x < y : déjà présent (libres-liees.ts, exemple « de la formule ouverte à l'énoncé », avec ≤, ℕ et ℤ).
- [L-logique-complet-max-1 p. 103-104] Kouki (équations, inéquations) : écarté (didactique de l'algèbre, sans contenu logique nouveau) ; Largeault déjà présent (pourquoi.ts, « la sémantique comme échafaudage »).
- [L-logique-complet-max-2 p. 117] « équation d'inconnue » parmi les mutificateurs : déjà présent (libres-liees.ts, carte « Inconnue d'une équation »).
- [L-logique-complet-max-5 p. 508] les modes d'inférence aristotéliciens : ajouté (pourquoi.ts, « Les lois de base et les déductions » : Frege ne garde qu'un mode, le modus ponens, là où la tradition en énumérait toute une série).
- [L-logique-complet-max-5 p. 509] identité de contenu, double rôle des signes : déjà présent (identite.ts, histoire « Frege : de l'identité de contenu (1879) au sens et à la dénotation (1892) ») ; le renvoi de pourquoi.ts existait déjà.
- [L-logique-complet-max-5 p. 591-593] mathématiques arabes écrites en phrases : déjà présent (propositionnelle/langage.ts et raisonner.ts) ; renvoi ajouté (libres-liees.ts, remarque « les fausses pistes »).
- [L-logique-premier-ordre-2 p. 144] « sirène » et « griffon » : sens différents, même extension : ajouté (pourquoi.ts, définition « terme général »).
- [L-logique-premier-ordre-2 p. 149] un nom à plusieurs porteurs, un nom sans porteur : déjà présent (langage.ts, remarque sur les deux « Tim », remarque « un nom doit nommer quelque chose » avec renvoi vers la logique libre).

### Plancher : predicats

Toutes les notions qui relèvent de mes chapitres sont présentes (variables libres et liées, substitution et capture, termes, formules, portée). Rien à ajouter.

## Débutants

### pourquoi.ts (premier chapitre du module)

- **Quantificateurs** : intuition et exemples courants avant la définition (« Tout le monde a une date de naissance », « Quelqu'un a laissé la porte ouverte ») ; lecture à voix haute dans la définition (« pour tout $x$, $x$ est mortel », « il existe un $x$ tel que… », « au moins un : peut-être plusieurs, peut-être tous ») ; remarque « pourquoi pas une inclusion ? » ; exercices r1, r3, r16.
- **Domaine** (notion nouvelle) : intuition (« tout individu, mais de quoi ? »), exemples courants (la mère, le père), effet du domaine sur la valeur d'une formule ; À retenir ; exercices r11, r12, r17.
- **Termes et formules** (notion nouvelle) : définition « première approche » (groupe nominal et phrase ; « la capitale de la France » nomme, « Paris est la capitale de la France » affirme) ; À retenir ; exercices r9, r10.
- **Nouvelle section « Lire une formule : à voix haute, variables, portée »** : lecture de chaque symbole (cartes) ; exemple « lire en deux temps » (mot à mot, puis français) ; variables liées et libres en première approche (renommage, « il » sans antécédent, condition et énoncé) ; piège « une variable libre n'est pas « quelqu'un » » ; portée par analogie avec la négation et exemple travaillé de la parenthèse oubliée ; À retenir ; exercices r1 à r8 (notions nouvelles « lecture », « liee-libre », « portee »).
- **Prédicats** : remarque « prédicat ou relation ? » (relation homogène, un seul domaine) ; terme général : même extension pour des sens différents, uniformisation des verbes ; éléments distingués ; exercice r17.
- **Orientation** : remarque « la question qui guide ce module » (raisonnement et langage ; quels raisonnements sont valides ; plan langage, sens, preuves ; complétude et indécidabilité).
- **Limites** (notion nouvelle « local-global ») : remarque « le local et le global » (finitude, connexité, dimension finie), À retenir ; exercices r13, r14.
- **Frege** : « si… alors » et contenu indéterminé, thèse de Frege, un seul mode d'inférence ; exercice r15.
- Aide de lecture sous la toute première formule quantifiée du chapitre (« lis $∀x$ « pour tout individu $x$ » »).

### langage.ts

- **Induction** : intuition ajoutée (la récurrence des entiers transposée aux formules) ; principe d'induction sur les termes ; exercice l35.
- **∃!** : lecture à voix haute de l'abréviation (« au moins un » puis « au plus un »).
- **Places et symétrie** : la symétrie vient du sens et s'écrit comme une prémisse (Ducrot) ; exercice l36 (contre-modèle à construire).
- **Conventions** : association à gauche de ∧ et ∨.

### libres-liees.ts

- **Nature de la variable** : « élément générique » (le pluriel du français disparaît) ; statuts de la lettre et libre / liée ; fausses pistes de la différence entre langue et langage mathématique ; exercice v42 (affectation et égalité).
- **Formules ouvertes** : chaque quantificateur retire une place ; une condition n'est pas un ensemble ; nier sans toucher au domaine ; exercices v41, v43, v44, v45.
- **Libres et liées** : exercices v38, v39 (quantificateur vide), v40 (variables indicées).

## Répétitions

### Réduites (une ligne de rappel et un renvoi, ou un exemple remplacé)

- pourquoi.ts : la structure « cercle d'écoute » était la « ronde » de quantificateurs.ts (même cycle à trois) : remplacée par deux duos.
- pourquoi.ts : la formule de la conjecture de Goldbach figurait aussi dans quantificateurs.ts : remplacée par le théorème d'Euclide, $∀x∃y(Premier(y) ∧ y > x)$.
- langage.ts : remarque « la portée d'un quantificateur se lit comme celle d'une négation » → rappel et renvoi vers pourquoi.ts, section « Lire une formule ».
- langage.ts : carte « Grands opérateurs » (∀ et la conjonction sur un domaine fini, redit de pourquoi.ts) → notation et renvoi vers la remarque « pourquoi ne pas écrire une longue conjonction ? ».
- langage.ts : exercice pd16, même énoncé que q8 de pourquoi.ts → remplacé par une question sur la notation ⋀ₓ (pas de conjonction infinie).
- langage.ts : carte « Comment les lire » → lectures de base et renvoi vers pourquoi.ts.
- langage.ts : remarque « un nom, un individu… » (redite de la remarque « un nom, un seul objet ; un objet, plusieurs noms » de semantique.ts et de la remarque de pourquoi.ts sur la conjonction) → réduite au conseil syntaxique (deux « Tim », deux constantes) et renvoi.
- langage.ts : piège « ∃ ou ∃! ? » (son exemple sémantique redisait la section « Il existe un unique : ∃! » de quantificateurs.ts) → réduit, avec renvois ; le paragraphe « Vérifions sur un exemple » (qui ne donnait pas d'exemple et redisait l'abréviation) remplacé par la lecture de l'abréviation.
- langage.ts : carte « La ponctuation des mathématiciens » → renvoi vers quantificateurs.ts, « Les quantificateurs restreints », qui en donne le sens.
- libres-liees.ts : définition « variable libre, variable liée » (mêmes exemples $Mortel(x)$ que la nouvelle première approche de pourquoi.ts) → recentrée sur les exemples propres au chapitre (l'inconnue, l'indice de somme) et renvoi.
- libres-liees.ts : définition « fonction propositionnelle » (redite de la remarque de langage.ts) → rappel et renvoi, en gardant l'apport propre (toute formule ouverte ; fonction des assignations).

### Doublons repérés avec Q2 et d'autres modules

- quantificateurs.ts (Q2) : pendant mon travail, Q2 a déjà réduit de son côté la carte « Écritures concurrentes » et le piège « ∀ n'est pas la conjonction des individus nommés », qui renvoient maintenant vers langage.ts et pourquoi.ts (titres vérifiés). Reste une phrase commune, « une formule est de longueur finie : pas de conjonction infinie », dans la remarque de quantificateurs.ts et dans la carte « Grands opérateurs » de langage.ts : une ligne de chaque côté, acceptable.
- Renvois de mes chapitres vers quantificateurs.ts : sections « Dire quelque chose de tous, ou de quelques-uns », « Les quantificateurs restreints », « Il existe un unique : ∃! » (titres vérifiés en fin de travail) ; à mettre à jour si Q2 les renomme.
- propositionnelle : l'exercice « x + y et x − y pairs » (Queysanne-Revuz) est ajouté dans libres-liees.ts (v45) ; la matrice proposait aussi propositionnelle/connecteurs.ts : à ne pas reprendre là-bas.
- propositionnelle : Corneille et « les symboles ne sont pas l'essentiel » restent dans propositionnelle/raisonner.ts ; je n'ai posé que des renvois. Les 133 jugements de Frege sont développés dans propositionnelle/axiomatique.ts ; pourquoi.ts n'en garde qu'une incise.
- L'exemple des têtes de chevaux de De Morgan apparaît dans pourquoi.ts (motivation et repère historique), formalisation.ts (formule) et syllogistique/moderne.ts : rôles distincts, pas de réduction.

## Erreurs du site corrigées

- pourquoi.ts : quatre emplois de $⊢$ pour désigner une simple forme d'argument, en contradiction avec la remarque du chapitre (« ⊨ et ⊢ affirment quelque chose de l'argumentation ») : « sa forme propositionnelle $P, Q ⊢ R$ ne l'est pas » (À retenir), les deux options de l'exercice p2 (« $P$, $Q$ ⊢ $R$ n'est pas valide », « le modus ponens a la forme $P → Q$, $P$ ⊢ $Q$ ») et « $Homme(socrate)$ ⊢ $Mortel(socrate)$, et il est valide » → écrits avec $∴$ (et $⊭$ dans une explication).
- langage.ts : « de « Pierre est frère de Paul » on conclut « Paul est frère de Pierre » » servait d'exemple de prédicat symétrique ; « frère de » ne l'est pas (Pierre peut être le frère de Marie sans qu'elle soit son frère) → remplacé par « voisin de ».
- langage.ts : « pour un linguiste, […] le langage [est] son emploi par un locuteur » : chez Saussure, l'emploi est la **parole**, le **langage** la faculté → corrigé (langue, parole, langage ; mention de l'autre usage, le langage comme activité).

## Chiffres

- Sections ajoutées : 1 (pourquoi.ts, « Lire une formule : à voix haute, variables, portée » ; le chapitre passe de 6 à 7 sections).
- Notions ajoutées : 6 (pourquoi.ts : termes-formules, domaine, lecture, liee-libre, portee, local-global).
- Blocs ajoutés : 24 (pourquoi.ts 21, langage.ts 1, libres-liees.ts 2), plus des compléments dans une vingtaine de blocs existants.
- Exercices ajoutés : 27 (pourquoi.ts 17, de 58 à 75 ; langage.ts 2, de 62 à 64 ; libres-liees.ts 8, de 69 à 77) ; 2 réécrits (pourquoi.ts p2, langage.ts pd16).
- Tests :
  - `test-logique-chapitre.mts` : pourquoi 75 exercices, langage 64, libres-liees 77 ; 0 erreur, 0 avertissement chacun.
  - `test-logique-contenu.mts` : 303 chapitres, 14 191 exercices, 0 erreur et 0 avertissement après mes modifications. Au tout dernier passage (305 chapitres, 14 312 exercices), 1 erreur hors de mes fichiers : propositionnelle/arguments.ts, notion « Ne pas trouver la forme : traduction, chaîne manquée ou argument invalide » sans exercice (chantier en cours d'un autre intégrateur).
  - `test-logique-symboles.mts` : 237 symboles ; 0 erreur, 0 avertissement.
