# RED-W1 : rapport du rédacteur des chapitres `analytique/definitions-histoire` et `analytique/fondateurs`

Fichiers créés (rien d'autre n'a été modifié sur le site ; `analytique/index.ts` et `carte.ts` sont intacts) :

- `src/lib/logique-formelle/philosophie/analytique/definitions-histoire.ts` (export `definitionsHistoire`)
- `src/lib/logique-formelle/philosophie/analytique/fondateurs.ts` (export `fondateurs`)

Vérification : `npx tsx tests/test-logique-chapitre.mts analytique <fichier>` donne, pour chacun, **0 erreur, 0 avertissement**
(57 et 60 exercices). Contrôle de types complémentaire (`tsc --ignoreConfig --noEmit --strict` sur les deux fichiers seuls) : sans
erreur. Les scripts d'appoint (lecture des formules, statistiques, contrôle des renvois) sont hors du site, dans
`/home/claude/outils-w1/`. Tous les titres de chapitres et de sections cités entre guillemets ont été contrôlés contre les
cartes et les fichiers existants (script `renvois.mts`).

Coordination : `analytique-continentale.ts` et `davidson-kripke-putnam.ts` ont été écrits en parallèle. Le premier développe déjà
le critère de Dummett (avec Evans et l'objection de Glock), l'image du Rhin et du Danube, les critères du clivage (lieu, langue,
style), la scène française, l'affaire Derrida de 1992, Rorty et le « post-analytique ». J'ai donc **retiré ou réduit à un renvoi**
ces points dans `definitions-histoire` (et remplacé deux exercices). Il annonce lui-même que les définitions de la tradition
relèvent de `definitions-histoire`.

---

## 1. `definitions-histoire` : « Qu'est-ce que la philosophie analytique ? Définitions, frontières, histoire »

Titre et résumé : ceux de la carte.

### Sections (8)

1. `idee` : Une première idée, sans rien savoir de la philosophie (argument et logique en deux phrases ; « analyser » dans la vie
   courante ; une analyse en miniature, savoir et croyance vraie ; définition d'attente ; le nom et son histoire ; piège des autres
   sens d'« analytique » : Aristote, Kant, Heidegger, mathématiques, psychanalyse ; carte du domaine, une carte par chapitre).
2. `methode` : Définir par la méthode : l'analyse (trois conceptions de Beaney, régressive, décompositionnelle, transformatrice ;
   « célibataire » en `po` lu à voix haute ; forme grammaticale et forme logique, « les licornes n'existent pas » ; trop large et
   trop étroit ; paradoxe de l'analyse en renvoi ; histoire du mot).
3. `style` : Définir par le style (traits du style, Føllesdal ; mise en forme d'un argument sur la liberté ; inversion des
   quantificateurs sur « tout a une cause », avec contre-modèle `evaluateur-po`, et ce que le diagnostic ne réfute pas ; limites du
   critère ; l'article comme unité de travail, Gettier 1963).
4. `doctrine` : Définir par la doctrine (définition doctrinale, critère de Dummett en bref ; réfutation par un contre-exemple,
   Quine, en `po` ; cinq doctrines candidates et leurs contre-exemples ; remarque de Blackburn ; tournant au sens de méthode et au
   sens de doctrine ; définitions qui suivent les époques).
5. `genealogie` : Définir par l'histoire (madhhab comme analogie ; Glock, influence et air de famille ; six cas classés pas à pas :
   Quine, Bolzano, Husserl, Lwów-Varsovie, Plantinga, Derrida ; risques de l'influence seule et de la ressemblance seule,
   Mandelbaum, Preston ; fausses pistes du sujet et de la géographie ; frontières).
6. `periodes` : Les grandes périodes (neuf cartes, chacune avec son chapitre ; définition du naturalisme ; « qu'est-ce qu'un
   nombre ? » à travers les périodes ; piège ; l'exil des années 1930).
7. `ecoles` : Lieux et écoles (neuf foyers ; les femmes de la tradition).
8. `critiques` : Ce qu'on lui reproche (reproches du dehors avec réponses : scientisme, oubli de l'histoire, technicité stérile,
   culte de la clarté ; critiques internes : Wittgenstein, Quine, Rorty, philosophie expérimentale, fin du tournant ; piège ;
   l'affaire Gellner).

### Notions (15) et nombre d'exercices par notion

`idee` 3 · `nom` 3 · `analyse` 7 · `forme-logique` 4 · `methode` 6 · `style` 4 · `reconstruction` 5 · `doctrine` 6 ·
`genealogie` 5 · `fausses-pistes` 2 · `frontieres` 3 · `periodes` 5 · `ecoles` 3 · `critiques` 5 · `critiques-internes` 3.

### Exercices : 57

Par niveau : 1 → 7 ; 2 → 17 ; 3 → 18 ; 4 → 11 ; 5 → 4.
Par type : 35 `qcm`, 12 `vraifaux`, 4 `formaliser` (`po`), 5 `validite` (`po`), 1 `contremodele` (`po`).

### Renvois posés vers l'existant

Logiques : « Raisonner, argumenter, valider » ; « Les quantificateurs » ; « L'existence est-elle un prédicat ? » (logique libre) ;
« Port-Royal, Leibniz et Boole ». Philosophie : « Savoir, croyance, vérité : définir la connaissance » ; « Les sources du savoir :
perception, raison, a priori et innéité » ; « Définir, nommer, employer les mots » (sections « Les pièges de la définition » et
« Signification et usage (Wittgenstein) ») ; « Le langage et le signe » ; « Qu'est-ce que la philosophie de l'esprit ? » (section
« Le retour de l'esprit et le naturalisme ») ; « Causalité naturelle et divine, occasionnalisme » (section « Déterminisme,
indéterminisme et liberté ») ; « Nécessaire, possible, cause et Dieu comme Être nécessaire » ; « Esthétique et théories de l'art »
(objection de Mandelbaum). Domaine analytique : chaque chapitre de la carte (carte du domaine, périodes) ; « Analytique et
continentale » (sections « Deux traditions ? Ce que recouvre le clivage », « Dummett : une source commune, Frege et Husserl »,
« Derrida, Searle et Rorty : polémiques et ponts », « La philosophie analytique en France »).

### Lignes des fiches `A-*` intégrées

- `A-structure-de-la-realite-real-1`, p. 13 (Blackburn 2003 : l'analyse née contre les perversions indisciplinées de la
  métaphysique, non contre elle ; Moore et Russell préoccupés de ce qu'il y a vraiment) → section `doctrine`, remarque « les
  fondateurs n'étaient pas des antimétaphysiciens », et carte « Le refus de la métaphysique » ; exercice d31. La citation anglaise
  du mémoire a été reformulée, non traduite mot à mot.
- Aucune autre ligne des trois fiches ne vise ce chapitre ; les lignes `[ANA oui → …]` de `A-metaphysique-voc-1` visent d'autres
  chapitres (cercle-vienne, metaphysique-analytique, methodes, langage-ordinaire, branches, analytique-continentale).

---

## 2. `fondateurs` : « Les fondateurs : Frege, Moore et Russell »

Titre et résumé : ceux de la carte.

### Sections (8)

1. `paysage` : Vers 1900 : ce contre quoi ils pensent (idéalisme britannique, psychologisme, question des fondements ; trois cartes
   de figures : dates, œuvres avec titre français et année, thèse centrale ; réception tardive de Frege ; piège « pourquoi trois ? »).
2. `frege-logique` : Frege : une logique nouvelle, instrument de la philosophie (« quelqu'un » n'est pas un nom : la voiture et le
   vélo ; quantificateur comme concept de second niveau ; preuve pas à pas que $∃x Vxa$, $∃x Vxb$ n'entraînent pas
   $∃x(Vxa ∧ Vxb)$, bloc `argument` ; la préface de l'*Idéographie* et l'« empire des mots » ; langue idéale et langues réelles ;
   Peirce et Mitchell).
3. `frege-pensee` : Frege : la pensée n'est pas dans la tête (les trois principes des *Fondements* ; antipsychologisme, lois de
   l'être-vrai, troisième règne ; argument du théorème de Pythagore reconstruit ; l'arithmétique des cailloux contre Mill ; le prix
   du troisième règne ; principe du contexte, « Mars a exactement deux lunes » en `po`, trois lectures ; concept et objet,
   insaturation, « le concept cheval n'est pas un concept » ; sens et dénotation en renvoi).
4. `logicisme` : Le logicisme, de Frege à Russell (contre Kant et Mill ; définir le nombre pas à pas : correspondance terme à
   terme, principe de Hume, problème de Jules César, définition du § 68, zéro au § 74, la définition de Russell ; loi V et
   paradoxe en renvoi ; ce que l'échec a appris ; ce qui reste de Frege après 1902).
5. `moore-idealisme` : Moore : la révolte contre l'idéalisme (1898-1903 ; *esse est percipi* ; argument de l'acte et de l'objet
   reconstruit ; le diaphane ; ce que l'argument ne fait pas ; relations internes et externes ; diagnostic modal de Moore, 1919-1920,
   en deux formules `modale-po`).
6. `moore-sens-commun` : Moore : le sens commun et l'analyse (le retournement de Moore et le « G. E. Moore shift » de Rowe, bloc
   `argument` en `prop` ; application au problème du mal ; sens commun et opinion ; analysandum et analysans ; l'exemple du frère et
   le demi-frère ; paradoxe de l'analyse, *Principia Ethica* et paradoxe de Moore en renvoi).
7. `russell` : Russell : relations, descriptions, constructions (le livre sur Leibniz, les *Principes* § 27 et la dette envers
   Moore ; « plus grand que » ne se réduit pas à deux propriétés, pas à pas et en bloc `argument` ; les descriptions comme
   paradigme selon Ramsey, « l'auteur de Waverley », symbole incomplet et définition contextuelle ; quatre raisons du paradigme ;
   la maxime de 1914 et la table construite ; après 1914 : Carnap 1928, *L'Analyse de la matière* 1927, objection de Newman ;
   « Sur la notion de cause »).
8. `tournant` : Le tournant linguistique (ce qu'en a fait chaque fondateur, et Wittgenstein ; propositions russelliennes et pensées
   frégéennes, la querelle du Mont-Blanc ; Evans et Williamson ; langue idéale contre langage ordinaire ; trois héritages).

### Notions (15) et nombre d'exercices par notion

`paysage` 3 · `nouvelle-logique` 5 · `antipsychologisme` 5 · `contexte` 5 · `concept-objet` 3 · `logicisme` 6 · `idealisme` 4 ·
`relations` 5 · `sens-commun` 4 · `analyse-moore` 3 · `descriptions` 5 · `constructions` 5 · `tournant` 5 · `propositions` 2 ·
`heritage` 2.

### Exercices : 60

Par niveau : 1 → 5 ; 2 → 16 ; 3 → 20 ; 4 → 14 ; 5 → 5.
Par type : 41 `qcm` (dont un en `modale-po`), 8 `vraifaux`, 3 `formaliser` (`po`), 6 `validite` (5 en `po`, 1 en `prop`),
1 `modele`, 1 `contremodele`.

### Vérification des renvois proposés dans le message de lancement

- `philosophie/langage/sens-reference-verite.ts` : confirmé ; renvois posés (sens et dénotation, descriptions et accointance,
  Strawson et Donnellan, référence directe et néo-frégéens).
- `contenu/description` : **ce n'est pas la théorie des descriptions** mais la logique de description ALC. La théorie de Russell
  est dans `contenu/libre/descriptions.ts` (« Les descriptions définies ») et `contenu/predicats/identite.ts` (« L'identité et le
  dénombrement », section « Les descriptions définies de Russell ») : renvois posés vers ces deux chapitres.
- `contenu/paradoxes` : confirmé, `paradoxes/ensembles.ts` (« Les paradoxes des ensembles », lettre du 16 juin 1902).
- `contenu/predicats/pourquoi.ts` : confirmé (sections « Ouvrir la proposition : ce qu'il faut ajouter » et « L'Idéographie de
  Frege (1879) ») ; le fait que « tout homme » ne nomme personne y est déjà : je n'en ai pas refait l'exemple.
- `contenu/second-ordre/debat.ts` : confirmé pour le logicisme, le principe de Hume et le néologicisme (section « Un enjeu
  historique : le logicisme ») ; la loi V et la forme logique du paradoxe sont dans `second-ordre/types.ts` (« Types et ordre
  supérieur »), le barbier dans `predicats/deduction.ts` : renvois posés vers les trois.

### Autres renvois posés vers l'existant

« Lois et équivalences du premier ordre » ; « Les propriétés des relations » ; « La déduction naturelle du premier ordre » ;
« L'existence est-elle un prédicat ? » ; « Nécessaire, possible, contingent » (section « De dicto et de re », nécessité de la
conséquence et du conséquent) ; « Paradoxes du savoir » ; « Le temps en logique » ; « Qui sont les vérifacteurs ? » ;
« Composition, coïncidence, et Rāzī » ; « Logicisme et fondements » (« Modèles, technologie, sciences de l'ingénieur et
objectivité ») ; « Les sources du savoir » ; « Qu'est-ce que la philosophie de l'esprit ? » (section « Le divorce Frege/Husserl et
le psychologisme ») ; « Intentionnalité, croyance et contenu mental » ; « La logique de l'identité » (section « Compter suppose un
concept ») ; « Identité, nécessité et référence : de Frege à Kripke » ; « Épistémologie et philosophie : Russell, Poincaré, Kant… »
(principe des relations externes) ; « Substance, accident, matière et forme » (régression de Bradley) ; « Scepticisme, doute et
relativisme » (section « Réponses pragmatiques : Moore, Wittgenstein ») ; « Finalité, ordre du monde et théodicée » (section « Le
problème du mal », le faon de Rowe) ; « Métaéthique, valeurs et faits » ; « Définir, nommer, employer les mots » ; « Grammaire,
logique et norme (linguistique) » (section « Langue logique ») ; « Causalité naturelle et divine, occasionnalisme » (sections
« Hume : l'analyse de l'idée de cause » et « Le débat contemporain ») ; « Le langage et le signe ».

Renvois vers des chapitres analytiques **non encore écrits**, que leurs rédacteurs doivent honorer : `tractatus-atomisme` (dire et
montrer, *Tractatus* 4.0031, datation du tournant par Hacker) ; `cercle-vienne` (*La construction logique du monde*, 1928) ;
`methodes` (paradoxe de l'analyse et ses réponses, philosophie expérimentale, intuitions) ; `metaphysique-analytique` (réalisme
structural, Russell 1927 et Newman, métaphysique des relations) ; `langage-ordinaire` (querelle langue idéale et langage
ordinaire) ; `quine` ; `branches`.

### Lignes des fiches `A-*` intégrées

- `A-structure-de-la-realite-real-1`, p. 13 (Blackburn ; méthode de Russell 1918) → section `moore-idealisme` (renvoi à la
  remarque de `definitions-histoire`) et carte de Russell.
- p. 16 (Russell, *L'Analyse de la matière*, 1927 : connaissance du monde comme cause des perceptions, partielle, par la structure ;
  garanties ordinaires d'une théorie scientifique) → section `russell`, remarque « après 1914 », avec l'objection de Newman (1928)
  et le renvoi au réalisme structural ; exercice f51.
- p. 17 (Moore 1925 : présomption en faveur du sens commun, charge de la preuve) → section `moore-sens-commun`, définition du
  retournement de Moore.
- p. 111-112 (Russell, *Principes*, § 27 : propositions relationnelles, conviction reçue de Moore ; le monadique comme cas
  particulier du polyadique) → section `russell`, « Les relations ne se ramènent pas aux propriétés » ; exercices f32-f35.
- Section « Erreurs » de la même fiche, p. 62 (l'insaturation frégéenne étendue aux entités est une extension de l'auteur) :
  respectée ; l'insaturation n'est présentée que pour les concepts.
- `A-philosophie-du-language-comp-1`, p. 59-65 et conclusion (Frege et la langue idéale → `ling-grammaire-logique-norme.ts`,
  section « Langue logique ») et le « fait relevé en marge » (antécédents de la langue non logique) → section `frege-logique`,
  remarque « langue idéale et langues réelles ».
- `A-metaphysique-voc-1`, p. 92 (Hume, succession et causation ; `[ANA oui → fondateurs / metaphysique-analytique]`) → section
  `russell`, remarque « la cause, un vestige ? » (Russell 1912-1913) avec renvoi à Hume et au débat contemporain. La formule
  « reconstituée, non littérale » de la fiche n'est pas reprise.

---

## 3. Faits vérifiés par recherche

L'outil de recherche n'a rendu que des titres et des adresses, sans extraits ; `WebFetch` étant exclu, la vérification se limite à
ce que les titres confirment :

- Ernest Nagel, « Impressions and Appraisals of Analytic Philosophy in Europe » (*Journal of Philosophy*, 1936) :
  [PhilArchive](https://dc2.philarchive.org/rec/NAGIAA).
- L'expression « philosophie analytique » apparaît en Grande-Bretagne au début des années 1930 : titre de l'article de Kosecki,
  [« The Rise of the Term ‘Analytic Philosophy’ in Britain in the Early 1930s »](https://forumphilosophicum.ignatianum.edu.pl/docannexe/file/7508/01.kosecki.pdf).
- Aaron Preston, *Analytic Philosophy : The History of an Illusion* (2007) :
  [NDPR](https://ndpr.nd.edu/reviews/analytic-philosophy-the-history-of-an-illusion/).
- William Rowe, « The Problem of Evil and Some Varieties of Atheism » (1979) :
  [IEP, « The Evidential Problem of Evil »](https://iep.utm.edu/e/evil-evi.htm).
- Ernest Gellner, *Words and Things* (Gollancz, 1959), avec une introduction de Russell :
  [notice de *Philosophy*, Cambridge](https://resolve.cambridge.org/core/journals/philosophy/article/words-and-things-an-examination-of-and-an-attack-on-linguistic-philosophy-by-gellner-ernest-with-an-introduction-by-russell-bertrand-london-victor-gollancz-ltd-1959-pp-270-price-25s/D5FBC3399CD4A0373A78D4AA27139F3B).
- La correspondance Frege-Russell sur le Mont-Blanc :
  [« Russell contra Sense/Reference : the Mont Blanc Correspondence »](https://centaur.reading.ac.uk/109457/1/Russell%20Contra%20Sense%20Reference%20the%20Mont%20Blanc%20Correspondence.pdf).
- Russell, « On the Notion of Cause », *Proceedings of the Aristotelian Society* (1912-1913) :
  [*The Spectator*, 18 octobre 1913](https://archive.spectator.co.uk/article/18th-october-1913/25/proceedings-of-the-aristotelian-society-vol-xiil-a).
- Peter Hacker, « The Linguistic Turn in Analytic Philosophy » :
  [texte de l'auteur](https://pmshacker.co.uk/_files/ugd/ff19f1_67fd641409de4fe386ab30127ab181ff.pdf).
- La maxime des constructions logiques (1914) : entrée [« Logical Constructions » de la SEP](https://plato.stanford.edu/archives/spr2016/entries/logical-construction/)
  (titre seulement).
- Vérifiés aussi, puis non employés après le partage avec `analytique-continentale` : Pascal Engel, *La dispute. Une introduction à
  la philosophie analytique* ([notice](https://bibliotheques.paris.fr/2022/doc/SYRACUSE/304621/la-dispute-une-introduction-a-la-philosophie-analytique)) ;
  l'image du Rhin et du Danube chez Dummett.
- Les citations du mémoire de Du Moulinet d'Hardemare (Blackburn 2003, p. 70 ; Russell 1903, § 27 ; Russell 1927, p. 159-160)
  ont été relues dans la source (`/home/claude/sources3/txt/structure-de-la-realite-realite-de-la-structure/`, p. 13, 16-17,
  111-112).

## 4. Ce qui reste incertain (formulé avec prudence)

- La phrase de Ramsey (« ce paradigme de la philosophie ») : très citée, non confirmée par un extrait.
- Le jugement de Moore sur « La réfutation de l'idéalisme » (« très confus », préface de 1922) : de mémoire ; écrit sans date ni
  citation.
- La moquerie de Frege sur l'arithmétique « des cailloux et des pains d'épice » : de mémoire, sans numéro de paragraphe.
- La référence de Blackburn (2003) : prise au mémoire, non vérifiée dans l'ouvrage (probablement le chapitre « Metaphysics » du
  *Blackwell Companion to Philosophy*) ; présentée comme une remarque, sans citation.
- La lettre de Frege de 1904 : sa raison est présentée comme « sa théorie générale », non comme le contenu exact de la lettre.
- L'exemple du frère chez Moore (réponse à Langford, 1942) et l'aveu de Moore de ne pas avoir de réponse pleinement satisfaisante :
  de mémoire, formulés « en substance ».
- Que Rowe ait jugé le retournement rationnellement possible : de mémoire.
- Les dates d'institutions (Moore professeur 1925-1939, directeur de *Mind* 1921-1947 ; Frege à Iéna 1874-1918) et l'abandon du
  logicisme par Frege en fin de vie : connaissances courantes, non revérifiées par extrait.
- L'argument simplifié sur « plus grand que » (deux propriétés monadiques) est présenté comme une version simplifiée de l'argument
  du chapitre XXVI des *Principes*, non comme le texte de Russell.
