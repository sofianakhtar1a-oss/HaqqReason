# RED-W3 : rapport du rédacteur des chapitres `analytique/quine` et `analytique/langage-ordinaire`

Fichiers créés (aucun autre fichier du site n'a été modifié ; `analytique/index.ts` et `carte.ts` sont intacts) :

- `src/lib/logique-formelle/philosophie/analytique/quine.ts` (export `quine`)
- `src/lib/logique-formelle/philosophie/analytique/langage-ordinaire.ts` (export `langageOrdinaire`)

Vérification : `npx tsx tests/test-logique-chapitre.mts analytique <fichier>` donne **0 erreur, 0 avertissement** pour chacun
(46 et 50 exercices). Contrôle de types complémentaire (`tsc --ignoreConfig --noEmit --strict` sur les deux fichiers seuls) : sans
erreur. Toutes les clés calculées (validité, équivalence, modèle, contre-modèle) ont été recalculées par le moteur avant écriture,
et les explications concordent avec le verdict. Tous les titres de chapitres cités après « chapitre », « section », « domaine »,
« logique » ont été contrôlés contre les cartes et les fichiers existants (script `renvois.py`) ; il ne reste aucun renvoi
introuvable. Aucun caractère arabe dans les deux fichiers. Scripts d'appoint hors du site : `/home/claude/outils-red-w3/`
(`parse.mts`, `verdicts.mts`, `verdicts2.mts`, `renvois.py`, `renvois2.py`).

---

## 1. `quine` : « Quine : les deux dogmes, le holisme et le naturalisme »

Titre et résumé : ceux de la carte.

### Sections (8)

1. `tradition` : Quine dans la tradition analytique (biographie ; cartes Quine, Carnap, Goodman avec œuvres, titres français et
   années originales, thèse centrale ; l'amitié et le long débat avec Carnap, 1936-1951 ; Morton White et Goodman ; liste des
   renvois).
2. `analytique` : Analytique et synthétique, de Kant à Carnap (les trois critères rappelés et renvoyés ; pourquoi l'empirisme
   logique avait besoin de l'analyticité : Mill, Kant, tautologies du *Tractatus* ; vérité logique et analyticité au sens large,
   formalisées en `po` et lues à voix haute ; évaluateur avec un « célibataire marié » ; argument « définition ⊨ conclusion » ;
   « La vérité par convention » (1936) reconstruite (P1-P3, C) ; Carnap, syntaxe et tolérance ; piège usage/mention).
3. `deux-dogmes` : « Les deux dogmes de l'empirisme » (1951) (contexte ; les deux dogmes définis ; les quatre voies en cartes :
   définition, interchangeabilité avec cœur/reins, règles sémantiques, vérification ; le cercle reconstruit ; piège « un cercle
   n'est pas une réfutation » ; réductionnisme, *Aufbau* ; holisme défini, argument `(H ∧ A) → O` rappelé et renvoyé ; pourquoi les
   deux dogmes sont « au fond identiques » ; centralité ; objets posés comme les dieux d'Homère ; pragmatisme jusqu'au bout ;
   piège « tout est révisable ≠ tout se vaut » avec 1970 et 1991).
4. `engagement` : L'engagement ontologique (intuition et exemple courant ; rappel de la barbe de Platon, McX et Wyman renvoyé ;
   définition du critère et lecture de `$∃x Fx$` ; « certains chiens sont blancs » et « certaines espèces sont interfécondes » en
   `po` ; paraphrase pas à pas de « il y a une différence d'âge » ; notation canonique ; ontologie et idéologie ; réalisme,
   conceptualisme, nominalisme ↔ logicisme, intuitionnisme, formalisme ; ce que Quine admet et refuse ; argument d'indispensabilité
   reconstruit et formalisé, objections de Field, Maddy, Sober ; six objections au critère ; piège « le critère dit ce qu'une
   théorie affirme »).
5. `carnap` : Le débat avec Carnap (développé en entier, comme demandé : « Empirisme, sémantique et ontologie » 1950 ; cadre
   linguistique ; questions internes et externes avec les exemples de Carnap ; exemple travaillé et argument `N(zéro) ⊨ ∃x Nx` ;
   tolérance ; argument de Carnap reconstruit ; réponse de Quine 1951 à deux étages, catégories et sous-classes, plus
   d'analytique ; argument de Quine reconstruit ; ce qui les unit et les sépare ; la suite, avec renvoi aux héritiers dans
   `metaphysique-analytique` ; piège « Carnap n'est pas nominaliste »).
6. `traduction` : Traduction, référence et relativité ontologique (traduction radicale rappelée et renvoyée ; mythe du musée ;
   inscrutabilité de la référence, exemple « est-ce le même gavagai ? » pas à pas ; relativité ontologique ; fonctions de
   substitution avec deux structures permutées, un évaluateur et un théorème d'invariance par isomorphisme démontré ;
   structuralisme global, renvoi à Putnam ; arguments par le bas et par le haut ; Evans, Searle ; piège « inscrutable ≠ inconnu »).
7. `naturalisme` : Le naturalisme (épistémologie naturalisée rappelée et renvoyée ; définition de 1981 ; « l'embarras humien » ;
   physicalisme, extensionnalisme, behaviorisme sémantique, ontologie scientifique ; ce que le naturalisme a changé dans la
   tradition et ses adversaires ; piège).
8. `reponses` : Réponses, révisions et héritage (Carnap 1952 et 1955 ; Grice et Strawson, l'enfant du voisin ; Putnam 1962 et
   « ‹ Two Dogmas › Revisited » ; Quine 1974 et 1991 ; Williamson, Chalmers ; héritiers et lecteurs français).

### Notions (16)

`place`, `analyticite`, `convention`, `cercle`, `reductionnisme`, `holisme`, `engagement`, `paraphrase`, `indispensabilite`,
`objections`, `cadres`, `reponse-carnap`, `inscrutabilite`, `relativite`, `naturalisme`, `reponses` ; chacune a au moins deux
exercices (`engagement` en a six).

### Exercices : 46

Niveau 1 : 9 ; niveau 2 : 10 ; niveau 3 : 11 ; niveau 4 : 9 ; niveau 5 : 7.
Types : 24 `qcm`, 9 `vraifaux`, 8 `validite` en `po` (vérité logique, contre-modèle du célibataire marié, définition comme
postulat, généralisation existentielle sur `pégase`, négation de Pégase par description, indispensabilité, question interne de
Carnap, substitution de prédicats coextensifs), 3 `formaliser` en `po`, 1 `modele` (structure permutée), 1 `contremodele` (« certains
chiens sont blancs » sans propriété : non-engagement).

### Renvois posés vers l'existant

- Théorie de la connaissance : « Les sources du savoir : perception, raison, a priori et innéité » (section « Analytique et
  synthétique », trois critères, Grice-Strawson et Boghossian) ; « Les grands courants… » (épistémologie naturalisée).
- Philosophie des sciences : « Réfutabilité, démarcation et critique de la falsification » (Duhem-Quine) ; « Qu'est-ce que
  l'épistémologie ? Définitions, histoire et grands courants » (naturalisation, Neurath, Kim).
- Philosophie du langage : « Langage, pensée, cognition et traduction » (traduction radicale, Chomsky, Davidson, Dennett) ;
  « Sens, référence, vérité et signification » ; « Définir, nommer, employer les mots » (Carroll, autonymie) ; « Vocabulaire
  sémantique et sémiotique ».
- Logiques : « Les présupposés d'existence », « Le prédicat d'existence », « L'existence est-elle un prédicat ? » (Logique libre) ;
  « Est-ce encore de la logique ? » (second ordre) ; « Structures et vérité » (quantification substitutionnelle) ; « Débats et
  critiques » (vérifacteurs) ; « Le dialethéisme » (changer de logique, changer de sujet) ; « La logique modale du premier ordre » ;
  « La sémantique de Kripke » ; « Formes normales » (Quine-McCluskey).
- Métaphysique : « L'être, l'existence et l'essence » (thubūt muʿtazilite) ; « Identité, individuation, universaux, parties et
  touts » ; « Introduction à la métaphysique et son histoire » (univocité scotiste). Identité : « Identité relative, identité floue
  et critères d'identité » (pas d'entité sans identité).
- Domaine analytique : « Le Cercle de Vienne… », « Le Tractatus… », « La philosophie du langage ordinaire… », « La métaphysique
  analytique… » (héritiers de la métaontologie), « Davidson, Kripke, Putnam… », « Les méthodes… ».

---

## 2. `langage-ordinaire` : « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice »

Titre et résumé : ceux de la carte.

### Sections (8)

1. `mouvement` : Un mouvement, deux villes (définition ; Ryle 1953, emploi et coutume ; cartes Cambridge et Oxford ; cartes des cinq
   figures, avec œuvres, années, thèse ; cartes Waismann, Wisdom, Malcolm, Anscombe-Hart-Hare ; repères chronologiques ; piège
   « une méthode, non une branche »).
2. `recherches` : Le second Wittgenstein (préface, autocritique renvoyée au chapitre du *Tractatus* ; rappel en trois cartes de
   l'usage, des jeux de langage et des ressemblances, renvoyé ; développé : la philosophie comme description, grammaire et
   remarque grammaticale, les §§ 109-133 et 255, le temps d'Augustin pas à pas, la mouche ; piège « laisser tout en l'état » ;
   voir-comme et *De la certitude* renvoyés).
3. `regles-prive` : Suivre une règle, langage privé (Wittgenstein lui-même, comme demandé ; Kripke renvoyé à
   `davidson-kripke-putnam` ; §§ 199-202, 206, 217, 241-242 ; argument reconstruit ; langage privé défini (§ 243) et distingué de la
   privauté de fait ; argument reconstruit en cinq pas et formalisé ; lectures communautaire, objection de Robinson (Ayer, 1954),
   lecture grammaticale ; § 244 et § 580 ; piège « ni béhaviorisme ni négation des sensations »).
4. `ryle` : Ryle (« Expressions systématiquement trompeuses », quatre familles, formalisées en `po` ; catégories (1938) et
   absurdité ; erreur de catégorie (renvoi à l'esprit) ; « exister » en plusieurs sens contre Quine ; géographie logique ; théorie
   « Fido »-Fido ; *Dilemmas* ; piège : absurde ≠ faux, objection de Smart, renvoi à Bochvar-Halldén).
5. `austin` : Austin (méthode renvoyée ; excuses et justifications ; l'âne, mégarde et accident pas à pas ; pas de modification
   sans aberration ; *Le langage de la perception* : argument de l'illusion reconstruit et quatre réponses ; piège : la réponse
   d'Ayer de 1967 ; actes de langage rappelés sous l'angle historique (illusion descriptive, Royaumont) et renvoyés ; « Autrui » et
   le chardonneret ; « Si et pouvoir » ; « La vérité »).
6. `strawson` : Strawson (phrase, emploi, énoncé ; « le langage ordinaire n'a pas de logique exacte » ; *Introduction to Logical
   Theory* et les connecteurs, exemple `M ∧ E` ; *Les individus* : particuliers de base, monde des sons, personnes ; argument
   transcendantal et objection de Stroud ; analyse connective rappelée et renvoyée à `methodes`).
7. `grice` : Grice (implicatures renvoyées ; le schéma d'argument visé ; la réponse reconstruite ; la tomate pas à pas ; Searle,
   sophisme de l'assertion et de l'acte de langage ; conséquences : Davidson, Montague ; piège : le test d'annulation trie sens et
   conversation).
8. `bilan` : Critiques, déclin et héritage (Russell, Gellner, Mates et Cavell, Chomsky et la sémantique formelle, retour de la
   métaphysique ; pragmatique, action, droit (Hart, texture ouverte), morale (Hare), connaissance, méthodes ; réception française :
   Benveniste et les catégories d'Aristote, Benveniste et Austin, les passeurs renvoyés à `analytique-continentale` ; piège « déclin
   n'est pas réfutation »).

### Notions (16)

`olp`, `ecoles`, `recherches`, `therapie`, `regles`, `prive`, `trompeuses`, `categories`, `excuses`, `perception`,
`austin-apports`, `strawson-logique`, `strawson-metaphysique`, `grice`, `declin`, `heritage` ; chacune a au moins deux exercices
(`grice` en a sept).

### Exercices : 50

Niveau 1 : 9 ; niveau 2 : 9 ; niveau 3 : 13 ; niveau 4 : 12 ; niveau 5 : 7.
Types : 31 `qcm` (dont un à plusieurs réponses), 9 `vraifaux`, 5 `validite` (langage privé, paradoxe de l'implication et
Strawson, implicature scalaire, deux sur le « si » de « Si et pouvoir »), 2 `equivalence` (`M ∧ E` / `E ∧ M` ; reformulation de
Ryle), 3 `formaliser` en `po` (vaches carnivores, inexactitude, histoires de licornes).

### Renvois posés vers l'existant

- Philosophie du langage : « Définir, nommer, employer les mots » (méthode d'Austin, usage, jeux, ressemblances, règle, Cavell,
  antonyme) ; « Actes de langage, implicature et communication » ; « Sens, référence, vérité et signification » ; « Le langage et le
  signe » ; « Vocabulaire sémantique et sémiotique » (assertion, antonymes) ; « Le mot, l'idée et le changement de sens
  (linguistique) ».
- Philosophie de l'esprit : « Qu'est-ce que la philosophie de l'esprit ? », « Âme, corps et dualisme » (journal, scarabée, § 304,
  Ryle), « Identité, fonctionnalisme et causalité mentale », « Inconscient, soi, affects et identité personnelle » (personne).
- Théorie de la connaissance : « Les sources du savoir… » (canard-lapin), « Scepticisme, doute et relativisme » (gonds,
  contextualisme). Sciences : « Épistémologie du droit et interdisciplinarité ». Morale : « Métaéthique, valeurs et faits ».
  Métaphysique : « Introduction à la métaphysique et son histoire » (descriptive/révisionnaire, catégories d'Aristote).
- Logiques : « Les descriptions définies » (Logique libre) ; « Indicatifs et contrefactuels » (biscuits) ; « Qui sont les
  vérifacteurs ? » (Austin-Strawson 1950) ; « Le carré logique et l'hexagone » ; « Pourquoi plus de deux valeurs ? ».
- Domaine analytique : « Les fondateurs… », « Le Tractatus… », « Le Cercle de Vienne… », « Quine… », « Davidson, Kripke, Putnam… »
  (Kripke et la règle), « Les méthodes… » (analyse connective, Strawson contre Carnap, philosophie expérimentale), « Analytique et
  continentale… » (Royaumont, passeurs), « La métaphysique analytique… ».

---

## 3. Lignes des fiches `A-*` intégrées

- `A-metaphysique-voc-1`, p. 11 (Wittgenstein, le sens par le contexte) : renvoi vers `definition-usage` dans `langage-ordinaire`,
  section 2.
- id., p. 31-32 (antonymie) : renvoi vers « Vocabulaire sémantique et sémiotique » et la méthode de l'antonyme, carte « ‹ Réel › et
  ses contraires » (Austin).
- id., p. 36 (a priori) et p. 42-43 (assertorique, apodictique) : renvois dans `quine`, section 2 (vers « Les sources du savoir » et
  « Vocabulaire sémantique et sémiotique »).
- id., p. 39-40 (assertion) : renvoi vers les actes de langage et l'entrée « assertion », `langage-ordinaire`, section 5.
- `A-structure-de-la-realite-real-1`, p. 8 (« qu'y a-t-il ? tout ») : une phrase dans `quine`, section 4, avec renvoi à
  `metaphysique-analytique`, qui développe le point.
- id., p. 43-44 (Benveniste, catégories de langue et de pensée, ABSENT) : carte développée dans `langage-ordinaire`, section 8, avec
  la nuance de la prédisposition.
- id., p. 55-56 (univocité de l'existence, Lowe 2002 ; quantification objectuelle et substitutionnelle, Haack 1978) : cartes
  « Un seul sens d'‹ exister › ? » et « La quantification substitutionnelle » de `quine`, section 4 ; renvoi au second ordre ;
  distinction avec l'univocité scotiste.
- id., p. 113 (propositions de renvois depuis `quine`) : faits.
- `A-philosophie-du-language-comp-1`, p. 52 et 74 (sens et usage) : renvois vers `definition-usage` et `ling-mot-sens`,
  `langage-ordinaire`, sections 1 et 2.

## 4. Coordination avec les autres rédacteurs

Les chapitres `cercle-vienne`, `davidson-kripke-putnam`, `metaphysique-analytique`, `methodes`, `analytique-continentale`,
`tractatus-atomisme`, `branches` et `definitions-histoire` ont été écrits en parallèle. Ils renvoient déjà à mes deux chapitres
(par exemple `cercle-vienne` vers la section « Analytique et synthétique : de Kant à Carnap » pour « La vérité par convention »,
`metaphysique-analytique` vers `quine` pour le débat Carnap-Quine, `davidson-kripke-putnam` vers `langage-ordinaire` pour le texte de
Wittgenstein). Pour ne pas développer deux fois le même sujet, j'ai **réduit à un rappel et un renvoi** : l'analyse connective de
Strawson (développée dans `methodes`), les passeurs français Bouveresse et Recanati (cartes dans `analytique-continentale`, qui
mentionne aussi Benveniste 1963 ; ma carte garde seulement le contenu de la critique des performatifs), la question « qu'y
a-t-il ? » (développée dans `metaphysique-analytique`). Recoupements mineurs qui restent : Lowe et l'univocité (une proposition
dans `quine`, une carte dans `metaphysique-analytique`) ; l'aperçu de l'autocritique de Wittgenstein (une phrase chez moi, renvoyée
au chapitre du *Tractatus*).

## 5. Faits vérifiés par recherche, et ce qui reste incertain

L'outil de recherche n'a renvoyé que des titres et des adresses, sans extraits ; puis le budget de recherche partagé a été épuisé.
Les vérifications sont donc partielles. Confirmés par les titres des résultats : *Analyse et métaphysique* de Strawson (Vrin, 1985) ;
*Le langage de la perception* d'Austin (1971) ; l'exemple de l'âne (« by mistake », « by accident ») chez Austin ; « Two Dogmas in
Retrospect » (*Canadian Journal of Philosophy*, 1991) ; les titres français *Le mot et la chose* et *Signification et nécessité* ;
l'existence d'une traduction de « Logique et conversation ». Le reste vient de la littérature de référence connue (SEP, Glock,
Soames, Hacker), et j'ai adouci la formulation là où je doutais.

Points à confirmer par l'intégrateur s'il en a le moyen :

- l'origine de la formule « être, c'est être la valeur d'une variable » dès 1939 (« Designation and Existence ») ;
- la note renvoyant à Duhem ajoutée dans la version de 1953 de « Deux dogmes » ;
- la phrase de Quine sur Carnap, « mon plus grand maître » (« Homage to Rudolf Carnap », 1970) ;
- le « complément cosmique » comme exemple de fonction de substitution chez Quine (probablement « Things and Their Place in
  Theories », 1981 ; le texte ne donne pas de date) ;
- l'exemple « samedi est au lit » dans « Catégories » (1938) de Ryle, et la comparaison de l'auditeur des comptes d'un collège dans
  *Dilemmas* (1954) ;
- l'objection de J. J. C. Smart (« A Note on Categories », 1953) ;
- le compte rendu de *Signification et nécessité* par Ryle (1949), cité sans lui attribuer l'étiquette « Fido »-Fido, réservée à
  l'article de 1957 ;
- le détail de la critique des performatifs par Benveniste (1963) ;
- le titre *Du réel à l'ordinaire* (Laugier, 1999) ;
- l'illustration de l'objection d'Evans (le lapin brun à la queue blanche) est un exemple du chapitre, présenté comme tel.

Par prudence, des ouvrages dont je ne suis pas sûr qu'ils aient été traduits sont cités sous leur titre original avec une glose
française (*Introduction to Logical Theory*, *The Bounds of Sense*, *Dilemmas*, *The Language of Morals*, *Skepticism and Naturalism*,
*The Structure of Appearance*). Remarque hors de mon périmètre : d'autres chapitres du site écrivent « Récanati » ; l'orthographe
exacte est « Recanati » (c'est celle que j'emploie, comme `analytique-continentale`).
