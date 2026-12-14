# RED-W2 — Chapitres `tractatus-atomisme` et `cercle-vienne` (domaine « Philosophie analytique »)

## Fichiers

- `src/lib/logique-formelle/philosophie/analytique/tractatus-atomisme.ts` (export `tractatusAtomisme`)
- `src/lib/logique-formelle/philosophie/analytique/cercle-vienne.ts` (export `cercleVienne`)

Aucun autre fichier du site n'a été modifié (`analytique/index.ts` et `carte.ts` non touchés : les deux chapitres restent à inscrire). Identifiants, titres et résumés repris tels quels de la carte.

## Vérifications

- `npx tsx tests/test-logique-chapitre.mts analytique …/tractatus-atomisme.ts` : 48 exercices, 0 erreur, 0 avertissement.
- `npx tsx tests/test-logique-chapitre.mts analytique …/cercle-vienne.ts` : 53 exercices, 0 erreur, 0 avertissement.
- Contrôle de types : `tsc` (sans émission) sur les deux fichiers et leurs imports, avec un tsconfig temporaire hors du dépôt (`/home/claude/outils-w2/tsc`) : aucune erreur.
- Chaque exercice calculé (validité, équivalence, statut, complétude, contre-modèle) a d'abord été jugé avec le moteur du site par un petit script hors du dépôt (`/home/claude/outils-w2/tester.mts`), pour vérifier que la question a la réponse voulue (par exemple : l'argument de Church est valide dans ses deux étapes, et invalide sans l'énoncé S).

---

## 1. `tractatus-atomisme` — « Le Tractatus de Wittgenstein et l'atomisme logique »

### Sections (8)

1. `livre` — Un livre, sept propositions : genèse (Cambridge, carnets de guerre, Monte Cassino), publication (1921, 1922, Ogden et Ramsey, titre de Moore, introduction de Russell), traductions françaises ; cartes des figures (Wittgenstein, Russell, Frege, Ramsey) ; la numérotation décimale et un exemple de lecture (2.0211) ; carte des sept propositions ; le but de la préface ; piège : un livre de logique et d'éthique (lettre à von Ficker).
2. `monde` — Faits, états de choses, objets : exemple de l'échiquier ; définitions (Gegenstand, Sachverhalt, Tatsache ; Ogden et Pears-McGuinness) ; cartes 1.1, 1.11-1.12, 2.0271, 2.04-2.06, 2.061-2.062 ; espace logique et atomisme modal (R. Bradley 1992), contraste avec la modalité russellienne de 1918 ; bloc `structure` (un monde en miniature) ; l'argument de la substance (2.0211-2.0212) reconstruit en liste et en bloc `argument` (prop), discuté ; la nature des objets (Malcolm, Copi, Stenius, Hintikka) ; pièges.
3. `image` — La théorie de l'image : la maquette du tribunal de Paris (Carnets, 29.9.1914) ; le tableau de l'entraîneur ; définitions (image, forme de représentation, forme logique, sens, vérité) ; « aRb » (3.1432) ; la proposition fausse (Platon, la relation multiple de Russell, 5.5422) ; noms et propositions (3.203, 3.144, 3.3, 4.024, 4.0312) ; piège : image n'est pas ressemblance ; Wittgenstein contre Frege.
4. `fonctions` — Propositions élémentaires et fonctions de vérité : définitions, extensionalité ; renvoi aux tables (non réexpliquées) ; 2ⁿ et 2 puissance 2ⁿ ; la notation (VVFV)(p, q) et sa lecture ; l'opération N, la forme générale [p̄, ξ̄, N(ξ̄)] (bloc `thm`) ; la généralité (5.52) ; piège : l'exclusion des couleurs (6.3751, 1929) ; probabilité (5.15) et contextes de croyance (5.542).
5. `logique` — Tautologies et contradictions : sinnlos et unsinnig ; trois statuts dans l'espace logique ; la logique ne dit rien (cartes 4.441, 5.4, 6.1-6.13, 6.127, 5.473) ; le modus ponens comme tautologie (bloc `argument`) ; théorème : conséquence et fondements de vérité (5.11-5.12, 6.1221) avec preuve ; mathématiques comme équations, seule nécessité logique, lois de la nature, induction.
6. `montrer` — Dire et montrer : l'œil et le champ visuel, la photographie ; définition ; concepts formels et pseudo-propositions ($∃x∃y(x ≠ y)$ contingente en premier ordre, $∃x(x = x)$ valide) ; le moi, l'éthique, le mystique (cartes) ; l'échelle (6.54) reconstruite comme argument autoréfutant ; Russell et Ramsey ; lectures traditionnelle, résolue et viennoise ; piège sur les trois statuts.
7. `russell` — L'atomisme logique de Russell (1918) : les conférences, la dette envers Wittgenstein ; définition ; sept cartes de thèses (faits, particuliers et noms logiquement propres, atomique et moléculaire, faits négatifs et généraux, existence, croyances, constructions logiques) ; exemple travaillé des faits généraux avec `evaluateur-po` ; suite (1924, 1940, Cambridge) ; deux atomismes comparés (cartes) ; remarque de Mulligan (états de choses positifs) ; piège : atome logique, non physique.
8. `heritage` — Du Tractatus au Cercle de Vienne, et retour : Wittgenstein après 1918, Schlick, Waismann ; ce que le Cercle a pris (quatre cartes) et refusé ou transformé (quatre cartes) ; piège : Wittgenstein n'était pas un positiviste (témoignage de Carnap) ; l'accusation de 1932 ; l'autocritique (1929, Recherches §§ 23, 46-48, 107) ; postérité.

### Notions (14)

`oeuvre`, `monde`, `substance`, `image`, `noms`, `fonctions-verite`, `operation-n`, `couleurs`, `tautologie`, `montrer`, `indicible`, `russell-1918`, `deux-atomismes`, `heritage`. Chacune a au moins deux exercices (de 2 à 6).

### Exercices : 48

- Par niveau : 1 → 9 ; 2 → 11 ; 3 → 14 ; 4 → 10 ; 5 → 4.
- Par type : qcm 27, vraifaux 6, statut 3 (`l: "prop"`), validite 3 (1 en prop, 2 en po), equivalence 2 (1 prop, 1 po), contremodele 2, formaliser 2, nombre 2, complet 1.

### Renvois posés

- Domaine `analytique` : « Les fondateurs : Frege, Moore et Russell » ; « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice » ; « Le Cercle de Vienne et l'empirisme logique ».
- Logique propositionnelle : « Tables de vérité et valuations », « Fonctions de vérité, connecteurs et circuits », « Tautologies, contradictions, contingences » (consigne : pas de réexplication des tables).
- Logique des prédicats : « Structures et vérité ». Logique libre : « Les présupposés d'existence », « L'existence est-elle un prédicat ? ». Logique modale : « Des mégariques à Kripke ». Second ordre : « La théorie des types ramifiée ». Paradoxes et vérité : « Tarski et la hiérarchie des langages ». Vérifacteurs : « Ce qui rend vrai », « Les vérités difficiles ». Méréologie (atomisme méréologique).
- Philosophie du langage : « Sens, référence, vérité et signification », « Le langage et le signe », « Vocabulaire sémantique et sémiotique », « Définir, nommer, employer les mots » (section « Signification et usage (Wittgenstein) »).
- Philosophie de l'identité : « La logique de l'identité : loi de Leibniz et indiscernables » (section « Wittgenstein : peut-on se passer du signe d'identité ? »).
- Théorie de la connaissance : « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » (solipsisme, 5.62-5.64).
- Philosophie des sciences : « Induction, abduction, confirmation et probabilité » (sections « Le problème de l'induction : Hume, Mill, Wittgenstein » et « Probabilité interne et externe, bayésianisme »).

---

## 2. `cercle-vienne` — « Le Cercle de Vienne et l'empirisme logique »

### Sections (9)

1. `histoire` — Un cercle à Vienne : Mach, Boltzmann, le « premier Cercle » ; Schlick (1922, 1924), Carnap (1926), Association Ernst Mach, *Erkenntnis*, congrès (Gödel à Königsberg) ; sept cartes de figures (Schlick, Carnap, Neurath, Hahn, Waismann, Feigl et Frank, Gödel et Menger) ; la dispersion (1931-1938, assassinat de Schlick) ; les noms du mouvement et ses deux ailes ; piège « membres et voisins » ; le manifeste de 1929 (définition, « pas de profondeurs », généalogie en cartes, dimension politique).
2. `empirisme-logique` — Deux sortes d'énoncés : la partition analytique / synthétique a posteriori, pas de synthétique a priori ; pourquoi l'empirisme avait besoin des tautologies (Mill, Kant, Hahn) ; quatre énoncés classés pas à pas ; l'a priori matériel (Husserl contre Schlick, 1930) ; piège : « vrai par convention » (Quine 1936, avec renvoi) ; la philosophie comme activité (Schlick 1930), la logique de la science (Carnap 1934).
3. `verification` — Le critère : intuition, exemple (la phrase de Bradley citée par Ayer), définition, origines, quatre versions (concluante, en principe, faible, traductibilité), application à quatre énoncés, piège « sans signification cognitive n'est pas sans valeur », remarque sur vérifiable/vrai et conditions de vérité (renvois).
4. `metaphysique` — Éliminer la métaphysique : Carnap contre Heidegger (1932). Développement complet demandé par le lancement : contexte (leçon du 24 juillet 1929, Davos renvoyé à `analytique-continentale`), publication et traductions, ce que Carnap appelle métaphysique, définition du pseudo-énoncé, signification d'un mot (phrase élémentaire, conditions de vérité, « arthropode », le mot inventé « babig »/« teavy »), « principe », « Dieu » (trois usages), la liste ; syntaxe grammaticale et logique (« César est et », « César est un nombre premier ») ; l'analyse du « Néant néantit » (deux blocs `formule` et un `evaluateur-po` en po, trois fautes, l'aveu) ; le cogito ; la métaphysique comme sentiment de la vie ; l'argument en forme (bloc `argument` po) et quatre critiques ; piège « ce que Carnap ne dit pas ».
5. `difficultes` — Les difficultés logiques du critère : lois universelles et existentielles (`evaluateur-po`, théorème d'asymétrie avec preuve) ; réponses de Schlick, Popper, Carnap ; quantification mixte (Hempel 1950) ; fermeture sous les connecteurs (S ∨ N, S ∧ N, négation) ; le critère d'Ayer (1936, 1946) et l'objection de Church (1949), en deux blocs `argument` (prop) ; l'auto-application ; piège.
6. `aufbau` — L'Aufbau (1928) : lignée (Russell, Whitehead, Nicod, Goodman), définition du système de constitution, base et relation de base, quasi-analyse, quatre étages, solipsisme méthodologique, descriptions structurales (la carte des chemins de fer), `evaluateur-po` sur la symétrie du souvenir de ressemblance ; critiques (Goodman : compagnie, communauté imparfaite ; Quine ; lecture de Friedman et Richardson) ; les deux géographes (*Scheinprobleme*, 1928) ; piège.
7. `protocoles` — Les énoncés protocolaires : positions de Carnap, Neurath, Schlick, Popper (cartes) ; la forme emboîtée du protocole de Neurath ; le bateau (renvoi) ; l'objection du conte cohérent (liste) et la réponse de Hempel (1935), réplique de Schlick, avis de Russell (1940) ; remarque sur le mythe du donné ; piège.
8. `physicalisme` — Physicalisme et unité de la science : définition (thèse sur le langage), Neurath (biographie politique), exemple travaillé (traduire un énoncé de sociologie), cartes (Neurath, Carnap, congrès et *Encyclopédie*, Isotype), piège (unité du langage n'est pas réduction des lois ; physicalisme du langage n'est pas thèse ontologique).
9. `au-dela` — Berlin, Oxford, Popper : Reichenbach et Berlin (cartes Reichenbach, Hempel, Grelling ; contextes de découverte et de justification ; théorie probabiliste du sens) ; Ayer (histoire, quatre cartes : critère, éthique, théologie, jugement de 1978) ; remarque sur l'apologétique ; la réponse de Popper (rappel bref et renvois) ; déclin et héritage (tolérance, tournant sémantique, questions internes et externes, Quine, Putnam, Kuhn, Passmore, réhabilitation).

### Notions (16)

`histoire-cercle`, `manifeste`, `analytique`, `activite`, `verification`, `lois`, `fermeture`, `metaphysique`, `neant`, `aufbau`, `protocoles`, `physicalisme`, `berlin`, `ayer`, `popper`, `heritage`. Chacune a au moins deux exercices (de 2 à 7).

### Exercices : 53

- Par niveau : 1 → 9 ; 2 → 12 ; 3 → 15 ; 4 → 11 ; 5 → 6.
- Par type : qcm 30, validite 11 (6 en po, 5 en prop : Ayer 1936, Church 1949), vraifaux 8, formaliser 3 (po), modele 1 (po).

### Renvois posés

- Domaine `analytique` : « Le Tractatus de Wittgenstein et l'atomisme logique » (section « Du Tractatus au Cercle de Vienne, et retour ») ; « Quine : les deux dogmes, le holisme et le naturalisme » (sections « Analytique et synthétique : de Kant à Carnap », « Le débat avec Carnap : cadres linguistiques, questions internes et externes ») ; « Analytique et continentale : un clivage et ses passages » (Davos) ; « La métaphysique analytique : renaissance, méthodes et critiques » ; « Les méthodes : analyse, explication, intuitions, expériences de pensée » ; « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice » ; « Méthodes analytiques et pensée islamique : kalām et falsafa relus ».
- Philosophie des sciences : « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » (section « Positivisme logique, Cercle de Vienne, Carnap et Quine » : termes dispositionnels, énoncés de réduction, naturalisation) ; « Réfutabilité, démarcation et critique de la falsification » (Popper, contexte de découverte) ; « Progrès, vérisimilitude et démonstration dialectique » ; « Induction, abduction, confirmation et probabilité » ; « Expérimentation, réductionnisme, systèmes et métascience » (encadré « Le physicalisme du Cercle de Vienne ») ; « Individualisme et holisme, explication et compréhension, valeurs » ; « Science et philosophie : querelle, autonomisation, apports ».
- Théorie de la connaissance : « Les sources du savoir : perception, raison, a priori et innéité » (sections « Analytique et synthétique », « Le mythe du donné », intertitre « Un fondationnalisme empiriste ») ; « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » (sections « Cohérentisme et non-contradiction », « Justifier les énoncés d'observation », piège sur la cohérence) ; « Finitude cognitive et faillibilisme » (intertitre « Albert, Popper, Apel : le faillibilisme peut-il se justifier ? »).
- Philosophie du langage : « Sens, référence, vérité et signification » (section « Positivisme logique et critique de la métaphysique », remarques « conditions de vérité et vérifiabilité : deux choses » et « ce que le débat apporte à la théologie », section « Noms divins et véracité de la parole divine ») ; « Prédication et prétention à la validité » (section « Dimensions syntaxique, sémantique, pragmatique », encadré « Les empiristes analytiques, ou la validité réduite à deux prétentions ») ; « Définir, nommer, employer les mots » (sections « Maxime pragmatique », « Définir en construisant le concept »).
- Philosophie de l'esprit : « Identité, fonctionnalisme et causalité mentale » (section « Physicalisme et béhaviorisme logique ») ; « Âme, corps et dualisme » ; « Qu'est-ce que la philosophie de l'esprit ? ».
- Morale et métaéthique : « Métaéthique, valeurs et faits » (section « Émotivisme, expressivisme et problème de Frege-Geach »).
- Logiques : « L'existence est-elle un prédicat ? » (Logique libre) ; « La théorie des types ramifiée » (Second ordre) ; « Les paradoxes des ensembles » (Paradoxes et vérité, pour Grelling) ; section « Le sens, la vérité et la preuve » de « Prouver, c'est construire » (Logique intuitionniste, Dummett).

### Partage avec les autres rédacteurs

- L'argument de Carnap (1932) est développé ici en entier ; `analytique-continentale.ts` (déjà déposé) le rappelle et renvoie bien vers ce chapitre ; Davos n'est ici que mentionné, avec renvoi.
- `quine.ts` développe « La vérité par convention » (1936), la tolérance et les questions internes et externes : ces points ne sont ici que rappelés en une ou deux phrases, avec renvoi à ses sections.
- Popper : seulement rappelé (critère de démarcation et non de sens, asymétrie, *Logik der Forschung* dans une collection du Cercle) ; tout le détail est renvoyé à `philosophie/sciences/refutabilite-demarcation.ts`.
- Titre français de *Logische Syntax der Sprache* aligné sur celui des chapitres `quine` et `analytique-continentale` : *Syntaxe logique du langage*.

---

## Lignes des fiches intégrées

- `A-metaphysique-voc-1.md` (Alphonse) : l. 12 (Carnap 1932 et la traduction de 1934 → `cercle-vienne` § `metaphysique`, bloc histoire) ; l. 13 (mot sans signification → exemple « un mot inventé », avec la correction : « babu » est le mot d'Alphonse, Carnap écrit « babig », « teavy » en anglais ; voir l. 179 de la fiche) ; l. 14 (argument de la formalisation → carte « Formaliser n'est pas juger du sens », avec renvoi au traitement existant) ; l. 135 (Popper → renvoi) ; synthèse l. 198.
- `A-meta-3.md` (Mulligan) : l. 11 (ce que les Viennois appelaient « métaphysique » → définition « métaphysique (au sens de Carnap) ») ; l. 13 (l'*Aufbau* construit un « monde », lignée Whitehead-Russell-Nicod-Goodman → histoire de la section `aufbau`) ; l. 70 (le *Tractatus* n'admet que des états de choses positifs → remarque « un des plus beaux apports du Tractatus ») ; l. 97 (atomisme modal, R. Bradley 1992 ; modalité de Russell par fonctions propositionnelles → section `monde`) ; l. 106 (a priori matériel, contre l'empirisme logique → intertitre « L'a priori matériel : Schlick contre la phénoménologie »).
- `A-structure-de-la-realite-real-1.md` : l. 48 (théorie du faisceau, Russell 1940) → mention en passant dans la section `russell` (cible principale : `metaphysique-analytique`).
- Lignes `L-*` qui nomment `cercle-vienne` : `L-dialectique-hall-open-scienc-1.md` l. 17 (Popper), l. 36 (tripartition de Carnap), l. 51 (empiristes analytiques) ; `-2.md` l. 122 (fondationnalisme empiriste), l. 136 (Sellars, Mach, Cercle) ; `-3.md` l. 73 (Albert, Popper, Apel) et l. 133 ; `-4.md` l. 130 (vérisimilitude). Toutes traitées par des renvois. `-6.md` l. 135 (numérotation 6.36311) : la bonne numérotation est conservée.

## Faits vérifiés par recherche, et limites

L'outil de recherche n'a renvoyé que des titres et des liens, sans extraits ; `WebFetch` était interdit. Les recherches ont donc seulement confirmé l'existence de sources concordantes :
- « babig » : les résultats donnent le texte allemand de l'article de Carnap et des cours qui citent le mot ; « teavy » : un billet anglophone intitulé « He is teavy » consacré à Carnap. D'où « babig » (original) / « teavy » (traduction anglaise).
- Le manifeste de 1929 : textes allemand et anglais en ligne (le contenu cité vient de la littérature de référence, non d'une lecture en ligne).
- Ramsey (« siffler ») : l'article « Frank Ramsey » de la Stanford Encyclopedia répond à la recherche ; la phrase est donnée « en substance », sans guillemets.
- Recherches non concluantes : la traduction française de la proposition 7 (je donne l'allemand et ma propre traduction, sans nommer de traducteur) ; l'anecdote du « M » de Neurath (présentée par « on rapporte ») ; la formule d'Ayer en 1978 (donnée « en substance »).
Le reste repose sur la littérature de référence (SEP « Vienna Circle », « Logical Empiricism », « Wittgenstein », « Carnap », « Russell's Logical Atomism » ; Hacker ; Glock ; Soames) et sur le texte même du *Tractatus*, cité par numéros.

## Ce qui reste incertain (formulations adoucies)

- Date de l'article de Carnap : écrit « tome 2 d'*Erkenntnis* (1931-1932) ; on le date d'habitude de 1932 ».
- Recueil Soulez (1985) : je dis qu'il contient une nouvelle traduction de l'article de 1932 (attribution courante, non vérifiée sur l'ouvrage).
- Périmètre de la « métaphysique » chez Carnap en 1932 : l'inclusion des thèses réaliste et idéaliste est certaine pour *Scheinprobleme* (1928), probable pour l'article de 1932.
- Postface de 1943 de Heidegger répondant au reproche d'« illogisme » : attribution standard, non revérifiée.
- Lecture de Stenius (les objets comprennent propriétés et relations) : attribution standard, non revérifiée.
- Date de fondation de la société berlinoise : écrit « à la fin des années 1920 ».
- « Y a-t-il un a priori matériel ? » de Schlick : daté de 1930 (paru dans l'annuaire 1930-1931).
- Lecture du *Tractatus* « phrase par phrase » par le Cercle : datée « au milieu des années 1920 », d'après l'autobiographie de Carnap.

## Signalements pour l'intégrateur (fichiers que je ne devais pas modifier)

- `philosophie/langage/sens-reference-verite.ts`, l. 649 : le mot inventé attribué à Carnap est « babu ». C'est la forme du glossaire d'Alphonse ; Carnap écrit « babig » (« teavy » en anglais). Correction suggérée : « un mot inventé de toutes pièces, comme « babig » ».
- `philosophie/connaissance/introduction.ts`, l. 364 : « Le positivisme du Cercle de Vienne (Ayer, *Langage, vérité et logique*, 1936) » laisse croire qu'Ayer était membre du Cercle ; écrire plutôt « le positivisme logique (Ayer, …) ».
- Inscription : ajouter `tractatusAtomisme` et `cercleVienne` à `analytique/index.ts`, dans l'ordre de la carte.
