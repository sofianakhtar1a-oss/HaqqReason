# RED-W6 — Rapport de rédaction : `analytique-continentale` et `pensee-islamique`

Fichiers créés (aucun autre fichier du site modifié ; `index.ts` et `carte.ts` intacts) :

- `src/lib/logique-formelle/philosophie/analytique/analytique-continentale.ts` (export `analytiqueContinentale`)
- `src/lib/logique-formelle/philosophie/analytique/pensee-islamique.ts` (export `penseeIslamique`)

Vérification : `npx tsx tests/test-logique-chapitre.mts analytique <fichier>` donne **0 erreur, 0 avertissement** pour
les deux chapitres (50 et 61 exercices). Contrôle de types supplémentaire (`tsc --noEmit --strict` sur les deux
fichiers seuls) : sans erreur. Aucune écriture arabe dans les deux fichiers (vérifié par recherche de caractères) ; le
verset 21:22 n'est donné qu'en traduction, avec sa référence ; le verset 42:11 n'est pas cité.

---

## 1. `analytique-continentale` — « Analytique et continentale : un clivage et ses passages »

### Sections (8)

1. `etiquettes` — Deux traditions ? Ce que recouvre le clivage (définition de « continental », cinq critères et leurs
   contre-exemples, la comparaison des voitures de Bernard Williams, Glendinning, Glock ; piège « une classification
   n'est pas une partition » avec formalisation et `evaluateur-po` ; « post-analytique »).
2. `davos` — Davos (1929) : la dispute sur Kant et la séparation des chemins (cartes Cassirer, Heidegger, Carnap ;
   Friedman 2000, Gordon 2010 ; 1933 ; rappel de Carnap 1932 avec renvoi ; ce que Heidegger appelle métaphysique
   d'après Giroux ; onto-théo-logie ; deux « dépassements » ; critiques de Mulligan et de Nef).
3. `royaumont` — Royaumont (1958) : Oxford rencontre la phénoménologie (Ryle, Austin, Quine ; Merleau-Ponty ;
   Benveniste 1963 ; Taylor et Ayer 1959 ; pourquoi le dialogue a mal pris ; légende nuancée par Overgaard et Vrahimis).
4. `polemiques` — Derrida, Searle et Rorty : polémiques et ponts (rappel et renvois pour Derrida-Searle et Cambridge ;
   ce que la querelle révèle ; carte Rorty ; *L'homme spéculaire* ; argument « la vérité n'est pas un but de
   l'enquête » formalisé ; réponse d'Engel).
5. `dummett` — Dummett : une source commune, Frege et Husserl (axiome fondamental ; extrusion des pensées ; le Rhin
   et le Danube ; Føllesdal et Mohanty ; l'objection d'Evans et de Glock formalisée ; racines autrichiennes ;
   ontologie formelle ; *The Logical Basis of Metaphysics*, propositionnalisme ; remarque de Bouveresse ; piège
   « Dummett n'est pas un kantien »).
6. `metaphysique` — L'herméneutique et la métaphysique : fin ou renaissance ? (Gadamer, Grondin ; objection de Jaran
   formalisée ; Husserl « a-métaphysique » ; renaissance analytique ; lectures de Nef, Bouveresse, Mulligan ; piège
   « deux sens de métaphysique » et « structuralisme »).
7. `passages` — Les passages (Ricœur, Davidson et Gadamer, Apel et Habermas, Dreyfus et Haugeland, Sellars, McDowell,
   Brandom, phénoménologie et esprit ; principe de charité et anticipation de la perfection ; piège « charité ≠
   complaisance »).
8. `france` — La philosophie analytique en France (précurseurs : Couturat, Nicod, Herbrand, Cavaillès ; passeurs :
   Granger, Vuillemin, Bouveresse ; depuis 1990 : Engel, Tiercelin, Nef, Recanati, Descombes, Suisse romande ; trois
   débats ; obstacles et ressources selon Schmitt 2022).

### Notions (10)

`clivage`, `davos`, `carnap-heidegger`, `royaumont`, `derrida-searle`, `rorty`, `dummett`, `metaphysique`,
`passages`, `france`.

### Exercices : 50

Par niveau : 1 → 7 ; 2 → 14 ; 3 → 15 ; 4 → 10 ; 5 → 4. Par type : 32 `qcm` (dont 2 à réponses multiples),
10 `vraifaux`, 4 `validite` (partition, Rorty, Dummett-Evans, tension de Grondin), 3 `formaliser`, 1 `contremodele`.
Par notion : clivage 8, davos 4, carnap-heidegger 5, royaumont 4, derrida-searle 4, rorty 6, dummett 7,
metaphysique 6, passages 5, france 5.

### Renvois posés vers l'existant

- Domaine analytique : « Qu'est-ce que la philosophie analytique ? » (section « Définir par l'histoire : une tradition
  et un air de famille ») ; « Le Cercle de Vienne et l'empirisme logique » (section « Éliminer la métaphysique : Carnap
  contre Heidegger (1932) ») ; « Davidson, Kripke, Putnam » (section « Interpréter autrui : charité, schèmes
  conceptuels, triangulation ») ; « Les méthodes » (section « Conditions nécessaires et suffisantes, contre-exemples ») ;
  « La métaphysique analytique » (sections « Renaissance… » et « Métaphysique naturalisée et réalisme structural ») ;
  « Méthodes analytiques et pensée islamique ».
- Philosophie du langage : « Métaphore, exemple et rhétorique de la philosophie » (sections « Anglo-saxons et
  continentaux », « Déconstruction ») ; « Actes de langage, implicature et communication » (« Derrida et
  l'itérabilité ») ; « Le langage et le signe » (« Derrida : différance et trace », tournant linguistique) ;
  « Sens, référence, vérité et signification » (« Positivisme logique et critique de la métaphysique », Rorty et le
  vrai) ; « Prédication et prétention à la validité ».
- Autres domaines : « L'être, l'existence et l'essence » (« Être, étant, exister », le néant) ; « Qu'est-ce que
  l'épistémologie ? » (dispersion du Cercle) ; « Intentionnalité, croyance et contenu mental » (noème) ;
  « Conscience, qualia et phénoménologie » ; « Cognitivisme, calcul et langage de la pensée » (Dreyfus) ; « Le soi :
  récit, reconnaissance et non-soi » (Ricœur) ; « Introduction : questions, vocabulaire et histoire de la théorie de la
  connaissance » (section « Lexique : entendement, concept, jugement, synthèse », eidétique) ; « Épistémologie et
  philosophie : Russell, Poincaré, Kant… » (section « Multiplicité des philosophies », Schmid) ; « Espace, sens et
  différence » (sections « La postmodernité… » et « Les critiques : Sokal et Bricmont… ») ; « Modèles, technologie,
  sciences de l'ingénieur et objectivité » (Couturat).
- Logiques : « La relation de partie » (Méréologie, Husserl) ; « Prouver, c'est construire » (Logique intuitionniste,
  Dummett) ; « Les arguments modaux » (Diodore, Vuillemin) ; « Les sophismes » (Argumentation formelle).

### Lignes des fiches intégrées

- A-metaphysique-voc-1 : p. 65-66 (Derrida : renvoi différance), p. 73-74 (eidétique : renvoi), p. 85-87 (Heidegger,
  étant et être : renvoi « Être, étant, exister »).
- A-metaphysique-voc-2 : p. 119-120 (néant, Carnap contre Heidegger : renvoi), p. 120 (noème : renvoi), bibliographie
  (Sokal et Bricmont).
- A-structure-de-la-realite-real-1 : p. 10 (structuralisme continental et réalisme structural : piège), p. 14 et
  « Erreurs » (Dummett rangé dans le « conceptualisme exagéré » : présenté comme lecture d'auteur, corrigé).
- A-meta-3 (Mulligan) : p. 3 (l'ontologie oubliée des phénoménologues : thèse orientée), p. 15 (propositionnalisme,
  Dummett), p. 17-18 (Heidegger et les modes d'être, jugement polémique), p. 22-23 (ontologie formelle : Husserl,
  Simons, Fine 1995, Zalta 1988).
- A-meta-2 : Nef p. 8 (Kant, « erreur d'identification ») et p. 12 (Russell contre Heidegger) ; Schmitt p. 1, 2, 4-5,
  6, 8, 9 (épigraphes, critère de l'analytique, relecture de l'histoire, logique absente, ressources, culte de
  l'extrait) ; Massin et Meylan (carte « Suisse romande »).
- A-meta-1 : Jaran sur Grondin (thèses, tension formalisée, Husserl « a-métaphysique ») ; Giroux (double
  ambivalence, onto-théo-logie, le dépassement qui n'élimine pas, chronologie). La partie « histoire de l'être » est
  laissée de côté, comme demandé.
- A-islam-1 : p. 20-21 (Heidegger, 1933 et l'émigration des empiristes logiques).
- A-epistemiologie-espace-1 p. 26 (Bouveresse sur réalisme et antiréalisme) ; A-epistemiologie-espace-2 p. 131-132
  (Rorty et la postmodernité : renvoi) et p. 155 (Bouveresse contre Deleuze et Guattari).

---

## 2. `pensee-islamique` — « Méthodes analytiques et pensée islamique : kalām et falsafa relus »

### Sections (9)

1. `programme` — Relire le kalām et la falsafa avec les outils de l'analyse (ce que le site a déjà relu, en cartes de
   renvoi ; cinq apports ; quatre objections : décontextualisation, Strauss, Corbin et Nasr, soupçon d'apologétique ;
   piège « formaliser n'est pas prouver »).
2. `reconstruire` — Reconstruire et formaliser : la méthode pas à pas (neuf étapes, statut des prémisses ; la preuve par
   les accidents au premier ordre, avec la prémisse qui porte le poids ; l'unicité du Nécessaire au premier ordre :
   identité des indiscernables et simplicité ; piège de la prémisse inventée).
3. `distinguer` — Distinguer les thèses (deux ḥudūth, jabr et déterminisme, etc. en renvoi ; vrai, démontrable, connu
   sur le commencement du monde ; quatre attitudes ; possible logique et métaphysique ; identifier et exclure ;
   l'obstruction mutuelle d'al-Ījī formalisée et sa prémisse modale ; démonstratif ou persuasif, Coran 21:22 en
   traduction seulement).
4. `anachronisme` — Éviter l'anachronisme (Skinner 1969 ; les quatre genres de Rorty 1984 ; six cas : al-Ghazālī et
   Hume, kasb et compatibilisme, nafs al-amr et vérifacteur, Kukkonen, ʿilm et science, zamān-dahr-sarmad ;
   l'anachronisme inverse).
5. `kalam-craig` — L'argument cosmologique du kalām dans la philosophie analytique de la religion (rappel et renvoi ;
   Craig 1979 ; sept cartes de la littérature ; le constat de Quentin Smith ; Wolfson, Davidson, Sorabji ; « un nom
   n'est pas une généalogie »).
6. `kalam-crible` — L'argument au crible de l'analyse (équivoque sur « commencer », formalisée ; Grünbaum et le premier
   instant ; la cause personnelle comme syllogisme disjonctif ; la Faucheuse et le finitisme causal ; écarts entre
   Craig et les mutakallimūn).
7. `historiographie` — L'histoire analytique de la philosophie en terre d'islam (Renan, Gutas 2002 et les trois
   lectures ; dix cartes de savants ; trois résultats ; « arabe », « islamique », « en terre d'islam » ; piège de
   l'antériorité, El-Naggar).
8. `charge-preuve` — Rāzī, Ibn Taymiyya, Ibn al-Qayyim : la charge de la preuve (le débat de Rāzī en deux arguments
   formalisés ; ilzām et ad hominem technique ; la condition d'Ibn Taymiyya ; absence de preuve et lāzim, formalisé ;
   preuve particulière, semblables, titres partagés ; la thèse à sa taille exacte ; P1-P2-P3 ; carte en cinq étapes ;
   références avec la réserve de l'essai ; piège « un argument dans un cadre »).
9. `taymiyya` — Ibn Taymiyya et la philosophie des sciences : une relecture contemporaine (El-Naggar présenté comme
   position ; sources du savoir et fiṭra ; syllogisme, induction, lāzim et malzūm ; parallèles de Sextus et de Mill ;
   rétorsion contre Hume et piège « cause et raison » ; Kant, Popper, Kuhn, vérification, naturalisme).

### Notions (12)

`apport`, `reconstruire`, `formaliser`, `distinguer`, `anachronisme`, `kca-histoire`, `kca-analyse`,
`historiographie`, `ilzam`, `absence-preuve`, `attitudes`, `taymiyya`.

### Exercices : 61

Par niveau : 1 → 6 ; 2 → 13 ; 3 → 18 ; 4 → 17 ; 5 → 7. Par type : 41 `qcm` (dont 3 à réponses multiples),
7 `vraifaux`, 9 `validite` (preuve par les accidents avec et sans la prémisse 3, unicité, obstruction mutuelle,
équivoque, cause personnelle, Moïse, négation de l'antécédent, modus tollens du lāzim), 4 `formaliser`.
Par notion : apport 4, reconstruire 4, formaliser 8, distinguer 8, anachronisme 8, kca-histoire 5, kca-analyse 7,
historiographie 7, ilzam 5, absence-preuve 4, attitudes 7, taymiyya 5.

### Renvois posés vers l'existant

- Module manṭiq : « Le manṭiq : histoire et place » (« Après Ibn Sīnā : la logique tardive », *Radd*) ; « Les cinq
  arts » (« Les musallamāt et l'ilzām ») ; « Induction, analogie, absurde » (istiqrāʾ).
- Philosophie : « Nécessaire, possible, cause et Dieu comme Être nécessaire » (prépondérant, causalité, régression,
  unicité, attributs) ; « Création du monde : ḥudūth et qidam » (preuve par les accidents, argument cosmologique,
  tolérance) ; « Le même et l'autre dans le kalām et la falsafa » ; « Causalité naturelle et divine,
  occasionnalisme » (Hume) ; « Contrainte et choix » ; « Dieu, pouvoir et volonté chez al-Ījī » ; « Al-Ījī : kasb,
  motif et responsabilité » ; « Le compte platonicien du temps chez Rāzī » ; « La logique de l'identité » ; « Identité
  et théologie : unicité, attributs, Trinité » ; « Sens, référence, vérité et signification » (noms divins) ;
  « Langage, pensée, cognition et traduction » ; « Les sources du savoir » ; « Témoignage, miracle et preuves de la
  prophétie en islam » ; « Induction, abduction, confirmation et probabilité » ; « Progrès, vérisimilitude et
  démonstration dialectique » ; « Identité, fonctionnalisme et causalité mentale ».
- Logiques : « Le vrai et le réel dans la tradition islamique » (section « sans anachronisme ») ; « Composition,
  coïncidence, et Rāzī » ; « Les solutions arabes et médiévales » ; « Traduire en langage du premier ordre » ;
  « Nécessaire, possible, contingent » (« Nécessité logique, métaphysique, physique ») ; « Construire un argument »,
  « Débattre : l'art de la controverse », « Réfuter et répondre aux objections », « Les sophismes », « Les schémas
  d'argumentation, un par un » (l'ignorance), « Dialogue et dialectique ».
- Domaine analytique : « Les grandes branches » (sections « La religion (2) » et « La théologie analytique ») ; « Les
  méthodes » (« Les méthodes formelles ») ; « Davidson, Kripke, Putnam » (charité) ; « Le Cercle de Vienne ».

### Lignes des fiches intégrées

- A-islam-1, section 1 (El-Naggar) : p. 4 (dessein et réserve « arguments déduits »), p. 4-5 (ʿilm et science),
  p. 6-7 (eurocentrisme, présenté comme thèse à discuter), p. 10-11 (sources du savoir, sens internes, racine et non
  source unique ; « ʿaql = opération » signalé comme à vérifier), p. 14 (Popper et Kuhn « sophistiques »), p. 14-17
  (syllogisme, majeure inductive, lāzim et malzūm, réponse à Hume avec la réserve des « Erreurs »), p. 19 (Kant, avec
  la correction), p. 22 (fiṭra ; comprendre avant de vérifier), p. 37-38 (absence de connaissance contre le
  naturalisme). Les exposés de seconde main (Popper, Kuhn) ne sont pas repris : renvois aux chapitres de sciences.
- A-islam-1, section 2 (essai « Tu ne peux pas démontrer… ») : règles de transparence et statut des prémisses ; quatre
  attitudes ; possible / plausible / réfuté sous la forme vrai-démontrable-connu ; le débat de Rāzī (al-Arbaʿīn) et
  sa reconstruction ex concessis ; l'ilzām d'Ibn Taymiyya et sa condition (ahl al-ithbāt) ; preuve particulière ;
  semblables ; titres partagés d'Ibn al-Qayyim ; exception du lāzim (Ṣawāʿiq ; grande ville d'*al-Īmān al-awsaṭ*) ;
  identifier et exclure ; ce que Rāzī ne soutient pas. Contenu christologique et exégétique laissé hors périmètre,
  avec renvoi à « Identité et théologie ».
- A-islam-2 : P1-P2-P3 et leurs statuts ; P3 ne découle pas de P1 et P2 ; thèse conditionnelle et épreuve de tout
  critère nouveau ; possibilité logique et métaphysique ; le sophisme « indémontrable donc possible » ; objection 4 et
  objection 10 (charge de la preuve) ; objection 8 (Rāzī : une difficulté, non une possibilité) ; objection 9
  (argument valable dans un cadre) ; tableau des références avec la réserve al-Shāmila ; schéma 15 en cinq étapes ;
  audit des citations ; la variante manuscrite de Rāzī.
- A-metaphysique-voc-2 : p. 120 (théologie négative : carte de renvoi « Le langage sur Dieu ») ; p. 154-157 (zamān,
  dahr, sarmad, azal reclassés par J. Alphonse : cas d'anachronisme, renvoi à Rāzī).
- A-meta-2 (bilan) : la ligne « pensee-islamique : Avicenne, sujet de la métaphysique » n'a pas été développée (la
  distinction de l'essence et de l'existence est déjà sur le site ; hors du programme du chapitre).

---

## 3. Faits vérifiés par recherche (WebSearch)

Titres et existence confirmés : Friedman, *A Parting of the Ways* (Open Court, 2000) ; Gordon, *Continental Divide*
(2010) ; le dossier « Carnap's Heidegger File, including Davos transcript » (Pitt) ; Ryle, compte rendu de *Sein und
Zeit* ; *La philosophie analytique* (Cahiers de Royaumont) ; Overgaard, « Royaumont Revisited » ; Chase et Reynolds
(« Royaumont, Ryle and Hare… ») ; la lettre au *Times* du 9 mai 1992 ; Dummett, *Origins of Analytical Philosophy* ;
Rorty, *L'homme spéculaire* ; Engel et Rorty, *À quoi bon la vérité ?* ; Rorty, « The Historiography of Philosophy :
Four Genres » (*Philosophy in History*) ; chaires du Collège de France de Bouveresse (philosophie du langage et de la
connaissance), de Vuillemin (philosophie de la connaissance), de Tiercelin (leçon *La connaissance métaphysique*), de
Recanati (philosophie du langage et de l'esprit, 2019) ; prix et conférences Jean-Nicod depuis 1993 ; traduction du
*Tractatus* par Granger ; Descombes, *Le Même et l'autre* (1979) ; *Aristote chez les Helvètes. Douze essais de
métaphysique helvétique* ; Bouveresse, *Prodiges et vertiges de l'analogie* ; Nef, *Qu'est-ce que la métaphysique ?*
et *Traité d'ontologie…* ; Mulligan, Simons et Smith, « What's Wrong with Contemporary Philosophy ? » (*Topoi*, 2006) ;
Grondin, *Du sens des choses* ; Davidson et Gadamer sur le *Philèbe*. Craig, *The Kalām Cosmological Argument*
(Macmillan, 1979) ; Quentin Smith, « Kalam Cosmological Arguments for Atheism » ; Craig et Smith, *Theism, Atheism,
and Big Bang Cosmology* ; Morriston (2000) ; Grünbaum (1989) ; Koons (« Revenge of the Grim Reaper ») ; Oppy (2006,
deux livres) ; Erasmus (2018) ; H. A. Davidson (1987) ; Sorabji (1983) ; Rescher (1964, 1967) ; El-Rouayheb (2010) ;
Griffel (2009, 2021) ; Wisnovsky (2003) ; R. M. Frank (1978) ; Adamson (2016) ; Hallaq (1993) ; El-Tobgui (2020) ;
Kukkonen (*JHP*, 2000) ; Zarepour (2022) ; Hodges, « Ibn Sīnā on Reductio ad Absurdum » ; Harvey (2021).

## 4. Ce qui reste incertain (formulations adoucies ou à contrôler)

- **Le budget de recherche web a été épuisé en cours de travail** (limite partagée de la session) : les points
  suivants reposent sur mes connaissances, sans vérification en ligne, et sont formulés avec prudence.
- Royaumont : le titre exact de la communication de Ryle en français et la réplique à Merleau-Ponty (paraphrasée, sans
  guillemets) ; la date et le contenu du symposium Taylor-Ayer (1959) ; l'article de Benveniste (1963).
- Davos : l'intérêt de Carnap pour Heidegger noté dans son journal (attesté par Friedman, d'après mémoire).
- Dummett : qu'il ait lui-même noté que l'ouvrage d'Evans sortirait de sa définition ; l'objection de Glock sur Russell.
- Engel et Rorty : le lieu et la date du débat (Sorbonne, 2002) ne sont pas donnés ; seule la publication (2005).
- Taftāzānī jugeant l'argument du verset 21:22 « persuasif » (iqnāʿī) et la controverse qui suivit : connu de moi, non
  vérifié ici.
- Craig : thèse soutenue à Birmingham sous John Hick ; partie historique (al-Kindī, Saadia, al-Ghazālī) ; sa réponse à
  Grünbaum (paraphrasée « en substance »).
- Gutas (2002) : la typologie des trois lectures est rapportée de mémoire.
- Anthony Booth, *Analytic Islamic Philosophy* (2017) : repris du chapitre `branches`, non vérifié par moi.
- Les références arabes du dossier Rāzī-Ibn Taymiyya-Ibn al-Qayyim suivent l'essai (pagination al-Shāmila), avec la
  réserve de l'essai lui-même ; l'exemple de la « grande ville » est attribué à *al-Īmān al-awsaṭ* d'après A-islam-1.
- Les dates de naissance des philosophes vivants ne sont pas données (cartes avec œuvres datées seulement).

## 5. Pour la mémoire de la session principale

Aucun fait nouveau sur l'utilisateur. Pour le chantier : la référence de la ligne A-meta-2 « pensee-islamique :
Avicenne, sujet de la métaphysique » reste à placer si le créateur la juge utile (le chapitre `metaphysique-analytique`
ou `necessaire-dieu` serait plus naturel).
