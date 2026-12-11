import type { Chapitre } from "../types";

export const connaissance: Chapitre = {
  id: "connaissance",
  titre: "Paradoxes de la connaissance",
  resume: "Le paradoxe du connaisseur (Kaplan et Montague, 1960), le paradoxe de Ménon et celui de l'« inconnu absolu » de Fakhr al-Dīn al-Rāzī avec les solutions de sa postérité jusqu'à Ṭāshköprüzāde ; renvoi à la logique épistémique pour Fitch, Moore et l'examen surprise.",
  notions: [
    { id: "renvoi", nom: "Ce qui est traité ailleurs : Fitch, Moore, examen surprise" },
    { id: "connaisseur-pred", nom: "Le savoir comme prédicat sur des phrases" },
    { id: "connaisseur-preuve", nom: "La preuve du paradoxe du connaisseur" },
    { id: "connaisseur-issues", nom: "Issues : opérateur, restriction, abandon de la nécessitation" },
    { id: "lob", nom: "Parenté avec Tarski, Gödel et Löb" },
    { id: "menon", nom: "Le paradoxe de Ménon et la connaissance préalable" },
    { id: "razi-regle", nom: "La règle de Rāzī et sa contraposée" },
    { id: "razi-dilemme", nom: "Le dilemme de l'inconnu absolu" },
    { id: "lectures", nom: "Lectures essentielle et externe, substantielle et descriptionnelle" },
    { id: "distinctions", nom: "Concept et référents, prédicat et prédication, états du jugement" },
    { id: "tashkoprizada", nom: "La solution de Ṭāshköprüzāde : fixation du sujet et du prédicat" },
    { id: "comparaison", nom: "Ce que ces solutions ont en commun avec celles du Menteur" },
  ],
  sections: [
    {
      id: "cadre",
      titre: "Un chapitre à deux paradoxes",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre traite deux paradoxes qui portent sur ce que l'on **connaît** et dont la structure rappelle le Menteur : le **paradoxe du connaisseur**, qui apparaît quand on traite le savoir comme un prédicat sur des phrases ; le **paradoxe de l'inconnu absolu**, qui prolonge le *Ménon* de Platon et que le grand théologien et logicien Fakhr al-Dīn al-Rāzī a posé dans la tradition arabe.",
        },
        {
          b: "rem",
          titre: "ce qu'on ne refait pas ici",
          t: "Les paradoxes de Fitch (si toute vérité est connaissable, toute vérité est connue), de Moore (« il pleut et je ne le sais pas »), de la préface, de la loterie et de l'examen surprise relèvent de la logique modale du savoir. Ils sont traités en détail dans le chapitre « Paradoxes du savoir » de la logique « Logique épistémique », avec modèles et preuves. On n'y revient pas.",
        },
      ],
    },
    {
      id: "connaisseur",
      titre: "Le paradoxe du connaisseur",
      blocs: [
        {
          b: "histoire",
          titre: "Kaplan et Montague, 1960 ; Montague, 1963",
          t: "David Kaplan et Richard Montague publient en 1960 « A Paradox Regained » (*Notre Dame Journal of Formal Logic*) : en analysant l'examen surprise, ils en tirent une version **formelle** qui ne dépend plus d'une histoire de jours. Montague (1963, « Syntactical Treatments of Modality, with Corollaries on Reflexion Principles and Finite Axiomatizability ») généralise le résultat à tout prédicat qui se comporte comme le savoir. Myhill (1960, « Some Remarks on the Notion of Proof », *Journal of Philosophy*) avait indépendamment mis en évidence une difficulté voisine. Le nom « paradoxe du connaisseur » (*the Knower*) est devenu courant après coup (on le trouve notamment chez Anderson, 1983). Un paragraphe du chapitre « Paradoxes du savoir » de la logique « Logique épistémique » en donne l'idée informelle ; on ne fait ici que la version formelle.",
        },
        {
          b: "p",
          t: "Dans la logique épistémique, « savoir » est un **opérateur** : on écrit *K_a φ* et l'on évalue dans des modèles de Kripke. Mais on peut aussi vouloir le traiter comme un **prédicat** qui s'applique à des phrases (ou à leurs codes), comme on le fait pour « vrai » : « la phrase $φ$ est connue ». Dès qu'on le fait et que le langage permet l'auto-référence (arithmétique, par exemple), un Menteur épistémique apparaît.",
        },
        {
          b: "def",
          titre: "les principes du savoir prédicat",
          t: [
            "Notons *K(⌜φ⌝)* le prédicat « la phrase $φ$ est connue ». On suppose :",
            "**(F) Factivité** : pour toute phrase $φ$, *K(⌜φ⌝) → φ*. Ce qu'on sait est vrai.",
            "**(N) Nécessitation** : si $φ$ est démontrée dans la théorie, alors *K(⌜φ⌝)* l'est aussi. Ce qui se démontre est su (l'agent connaît la logique et les principes de sa théorie).",
          ],
        },
        {
          b: "p",
          t: "Ces deux principes paraissent très faibles. Ils sont pourtant incompatibles dans une théorie qui contient assez d'arithmétique pour appliquer le lemme diagonal (voir le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie »).",
        },
        {
          b: "thm",
          nom: "Théorème du connaisseur (Kaplan-Montague, Montague)",
          t: "Aucune théorie cohérente contenant assez d'arithmétique ne démontre toutes les instances de (F) tout en étant close par (N).",
          preuve: [
            "Par le lemme diagonal, il existe une phrase *κ* telle que la théorie démontre *κ ↔ ¬K(⌜κ⌝)* : « *κ* n'est pas connue ». Notons $s$ la phrase *κ* et $k$ la phrase *K(⌜κ⌝)*.",
            "Par (F), $k → s$. Avec $s ↔ ¬k$, on obtient $k → ¬k$, donc $¬k$. Par l'équivalence, $s$ est démontrée.",
            "Alors, par (N), $k$ est démontrée aussi. La théorie démontre donc $k$ et $¬k$ : contradiction.",
          ],
        },
        {
          b: "p",
          t: "La preuve a deux temps : on démontre que *κ* n'est pas connue (avec (F)), puis (N) fait de ce théorème un savoir, ce qui contredit le premier temps. C'est (N) qui supprime l'écart entre « démontré » et « su ».",
        },
        {
          b: "preuve",
          premisses: ["s ↔ ¬k", "k → s", "s → k"],
          conclusion: "⊥",
          lignes: [
            ["s ↔ ¬k", 0, "hyp"],
            ["k → s", 0, "hyp"],
            ["s → k", 0, "hyp"],
            ["k", 1, "hyp"],
            ["s", 1, "impE", 2, 4],
            ["¬k", 1, "eqE", 1, 5],
            ["⊥", 1, "nonE", 4, 6],
            ["¬k", 0, "nonI", { de: 4, a: 7 }],
            ["s", 0, "eqE", 1, 8],
            ["k", 0, "impE", 3, 9],
            ["⊥", 0, "nonE", 10, 8],
          ],
          legende: "Le cœur propositionnel du connaisseur. $s$ = « *κ* », $k$ = « *κ* est connue ». Les prémisses : *κ* dit qu'elle n'est pas connue ; ce qui est connu est vrai ; ce qui est démontré est su (la ligne $s → k$ représente (N) appliquée à $s$, déjà démontrée).",
        },
        {
          b: "piege",
          titre: "ne pas confondre avec Gödel",
          t: "La phrase de Gödel dit « je ne suis pas démontrable » et n'entraîne pas de contradiction : on ne peut pas prouver « démontrable ⇒ vrai » pour toutes les phrases (c'est la restriction qu'impose le théorème de Löb). Pour le connaisseur, la factivité est posée pour toutes les phrases et la nécessitation s'applique à tout théorème : ce sont ces deux principes trop forts, ensemble, qui produisent la contradiction (voir le chapitre « Codage de Gödel et diagonalisation »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Savoir comme opérateur", t: "Si $K$ est un opérateur modal et non un prédicat, la phrase *κ* ne peut pas être formée : un opérateur s'applique à des formules, non à des noms de formules. La logique épistémique est donc cohérente (voir le chapitre « Paradoxes du savoir »). C'est la réponse de Montague lui-même." },
            { titre: "Restreindre la factivité", t: "Ne prendre (F) que pour les phrases qui ne parlent pas de savoir, ou à un niveau (hiérarchie à la Tarski : savoir₀, savoir₁…). Le prédicat « savoir » devient comme « vrai » : stratifié." },
            { titre: "Abandonner la nécessitation", t: "Un agent n'est pas omniscient en logique : il ne sait pas tout ce qui se démontre. C'est le cas pour un agent à raison limitée. On garde (F), on perd (N)." },
            { titre: "Une théorie de la vérité et du savoir (Kripke)", t: "Le savoir est partiel, comme la vérité : la phrase *κ* est non fondée. On peut chercher des théories où le prédicat de savoir est traité à la Kripke ; ce sont des recherches ouvertes." },
          ],
        },
        {
          b: "rem",
          titre: "le lien avec Löb",
          t: "Si l'on remplace « connu » par « démontrable dans la théorie T » (le prédicat de preuve), la nécessitation vaut (c'est la condition D1 de Hilbert-Bernays-Löb), mais pas la factivité : T ne démontre « démontrable ⇒ vrai » que pour les phrases qu'elle démontre déjà (théorème de Löb). C'est la même architecture que le connaisseur, avec la factivité affaiblie : c'est ce qui rend la situation cohérente. Voir le chapitre « Les théorèmes d'incomplétude » de la logique « Métathéorie ».",
        },
        {
          b: "retenir",
          t: [
            "Savoir comme prédicat, plus auto-référence : factivité et nécessitation sont incompatibles (Kaplan-Montague, Montague).",
            "Savoir comme opérateur modal : pas de phrase diagonale, pas de paradoxe.",
            "Les issues sont les mêmes que pour la vérité : hiérarchie, restriction d'un principe, ou changement de logique.",
          ],
        },
      ],
    },
    {
      id: "menon",
      titre: "Ménon et l'inconnu absolu",
      blocs: [
        {
          b: "h",
          t: "Le paradoxe de Ménon",
        },
        {
          b: "def",
          titre: "le paradoxe de Ménon",
          t: [
            "Dans le dialogue de Platon (*Ménon*, 80d-e), Ménon demande à Socrate : comment chercheras-tu ce dont tu ne sais pas du tout ce que c'est ? Et même si tu le rencontres, comment sauras-tu que c'est cela que tu ne connaissais pas ?",
            "C'est un **dilemme** : ou bien on sait ce qu'on cherche, et alors la recherche est inutile ; ou bien on ne le sait pas, et alors la recherche est impossible (on ne saurait ni chercher ni reconnaître). Donc une recherche à la fois utile et possible n'existe pas.",
          ],
        },
        {
          b: "argument",
          premisses: ["k → ¬u", "¬k → ¬u"],
          conclusion: "¬u",
          legende: "Le dilemme de Ménon : $k$ = « on sait ce qu'on cherche », $u$ = « la recherche est à la fois utile et possible ». Valide par disjonction de cas.",
        },
        {
          b: "p",
          t: "Platon répond par la **réminiscence** (*anamnèse*) : nous savons déjà, sans le savoir. Aristote (*Seconds Analytiques*, I, 1, 71a1) pose que tout enseignement et tout apprentissage rationnels s'appuient sur une connaissance préalable, sans quoi on tomberait dans une régression infinie, mais cette connaissance est partielle (on connaît l'universel, pas encore le cas particulier, ou l'on sait que la chose existe sans savoir ce qu'elle est). Les philosophes arabes (al-Fārābī, Avicenne) reprennent la question. Ils la lient à la division de toute connaissance en **conception** (*taṣawwur*) et **assentiment** (*taṣdīq*), voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ».",
        },
        {
          b: "h",
          t: "Rāzī et la règle du jugement",
        },
        {
          b: "histoire",
          titre: "Fakhr al-Dīn al-Rāzī (1149-1210)",
          t: "Dans ses traités de logique, en particulier le *Mulakhkhaṣ*, Rāzī pose un principe sur ce que le jugement exige, qui devient le point de départ d'un paradoxe traité pendant quatre siècles. Les principaux textes sont rassemblés dans l'étude de Harun Kuşlu (2020) sur « l'inconnu absolu » (*al-majhūl al-muṭlaq*).",
        },
        {
          b: "def",
          titre: "la règle R1",
          t: "Tout jugement (assentiment) suppose que le sujet du jugement soit **connu sous un aspect** (*bi-wajhin mā*). Un jugement a trois composantes à concevoir : le sujet, le prédicat, le lien. Sans concevoir le sujet, on ne peut pas dire de lui quoi que ce soit.",
        },
        {
          b: "p",
          t: "De R1 on tire sa **contraposée**, que la source appelle « convertie » : **R2**, « l'inconnu absolu ne peut être jugé ». C'est bien une contraposition (« tout jugé est connu » équivaut à « nul inconnu n'est jugé »), non une conversion : la conversion simple échange sujet et prédicat, ce qui n'est pas valide pour une universelle affirmative. Voir le chapitre « Les conversions » de la logique du manṭiq pour la différence.",
        },
        {
          b: "formule",
          f: "(j → c) ↔ (¬c → ¬j)",
          legende: "Avec $j$ = « le sujet est l'objet d'un jugement » et $c$ = « le sujet est connu sous un aspect », la règle R1 est $j → c$ et sa contraposée R2 est $¬c → ¬j$. La formule est une tautologie : les deux règles sont équivalentes.",
        },
        {
          b: "p",
          t: "Ce qui rend R2 troublante est qu'elle est **elle-même un jugement sur l'inconnu absolu**. Si l'on prend au sérieux ce que R2 dit, on arrive à un dilemme sur son propre sujet.",
        },
        {
          b: "def",
          titre: "le dilemme de l'inconnu absolu",
          t: [
            "R2 prononce quelque chose de l'inconnu absolu : qu'il ne peut être jugé. Son sujet est-il connu ou non ?",
            "**Cas A**. Il est **inconnu**. Alors R2 est un jugement dont le sujet est inconnu : elle contredit R1. Elle est donc invalide.",
            "**Cas B**. Il est **connu** (connu comme inconnu). Alors, d'après R2 elle-même, ce qui est inconnu ne se juge pas ; mais ce sujet est connu : l'inconnu absolu est connu, ce qui est contradictoire. Elle se nie elle-même.",
            "Dans les deux cas R2 est invalide. Comme R1 et R2 sont équivalentes, R1 l'est aussi.",
          ],
        },
        {
          b: "table",
          f: ["(j → c) ∧ ¬c ∧ j"],
          colonnes: "toutes",
          legende: "Le noyau du dilemme : R1 ($j → c$), « le sujet est inconnu » ($¬c$) et « R2 le juge » ($j$) sont incompatibles. La table est fausse sur chaque ligne.",
        },
        {
          b: "p",
          t: "Rāzī n'y répond pas : il tient la règle R1 pour une proposition nécessaire, et il estime que le doute ne porte pas sur les propositions nécessaires. Le problème est resté ouvert. On y a vu un paradoxe **combiné** : un Ménon (le savoir préalable) et une auto-référence (R2 se prend pour sujet). Il se distingue du Menteur parce que le prédicat en jeu est « connu », non « vrai », et il est voisin du connaisseur de Kaplan et Montague.",
        },
        {
          b: "piege",
          titre: "ne pas confondre Ménon, R1 et R2",
          t: "Le Ménon dit qu'une **recherche** est impossible ; la règle R1 de Rāzī dit qu'un **jugement** est impossible sans connaissance préalable du sujet. Ce sont deux problèmes de même famille mais de structure distincte. Ne confonds pas non plus « connu sous un aspect » (R1) et « connu seulement sous cet aspect » : la critique de Jurjānī joue sur cette différence.",
        },
      ],
    },
    {
      id: "solutions",
      titre: "Les solutions de la tradition",
      blocs: [
        {
          b: "p",
          t: "Pendant quatre siècles (XIIIᵉ-XVIᵉ), de nombreux auteurs proposent des réponses : Khūnajī, Abharī, Ṭūsī, Kātibī, Urmawī, Samarqandī, Quṭb al-Dīn al-Rāzī, Ṣadr al-Sharīʿa, Jurjānī, Ṭāshköprüzāde. Elles se rangent en familles, selon la prémisse que l'on touche. Toutes reposent sur la même règle de méthode : une contradiction ne se dissout qu'en montrant qu'une **condition d'opposition manque** (même sujet, même prédicat, même modalité, même lecture).",
        },
        {
          b: "h",
          t: "Distinguer les lectures",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture essentielle et lecture externe", t: "Dans la lecture **essentielle** (*ḥaqīqī*), « tout C est B » vaut pour tout ce qui, s'il existait, serait C : le sujet n'a pas à exister. Dans la lecture **externe** (*khārijī*), elle vaut pour les C qui existent (passés ou présents). Exemple : « tout carré est une figure » est vraie en lecture essentielle même s'il n'y avait pas de carré, fausse en lecture externe. Le principe général de ces solutions est de lire R1 et R2 dans des lectures différentes : les deux propositions ne s'opposent alors plus. Les détails attribués à Khūnajī et à Urmawī varient selon les sources." },
            { titre: "Lecture substantielle et descriptionnelle", t: "Dans la lecture **substantielle** (*dhātī*), la proposition porte sur la substance du sujet ; dans la lecture **descriptionnelle** (*waṣfī*), sur ce que le sujet est sous une description. La distinction vient d'Avicenne et se rapproche usuellement de celle du *de re* et du *de dicto* en logique modale (rapprochement, non équivalence). Samarqandī s'en sert pour réfuter la contradictoire de R2." },
            { titre: "La critique de Ṣadr al-Sharīʿa", t: "Réfuter la contradictoire de R2 n'est pas résoudre le paradoxe : c'est seulement une **contre-objection** (*muʿāraḍa*), non une **solution** (*ḥall*). La distinction vient de l'art de la dispute : une solution montre la faille de l'argument adverse." },
            { titre: "La critique de Jurjānī", t: "« Connu sous un aspect » ne veut pas dire « connu seulement sous cet aspect »." },
          ],
        },
        {
          b: "piege",
          titre: "le faux peut en impliquer un autre",
          t: "Un raisonnement des auteurs repose sur le principe « le vrai n'implique pas le faux » (*imtināʿ istilzām al-ṣādiq al-kādhib*). Il est juste. Mais il ne faut pas l'inverser : une proposition vraie peut très bien être impliquée par une fausse, et deux propositions fausses peuvent s'impliquer mutuellement. Dire « une vraie ne peut être impliquée que par une vraie » est une erreur.",
        },
        {
          b: "h",
          t: "Concept et référents, prédicat et prédication",
        },
        {
          b: "p",
          t: "Abharī et Ṭūsī, repris par Quṭb al-Dīn al-Rāzī (al-Taḥtānī, mort en 766/1365, à ne pas confondre avec Quṭb al-Dīn al-Shīrāzī), distinguent le **concept** « inconnu absolu » (un objet de pensée, un particulier mental) de ses **référents** (les choses qu'il désignerait). L'impossibilité de juger vaut des référents, non du concept qu'on tient en mains. D'autres distinguent le **prédicat** (l'impossibilité) de la **prédication** (le fait d'attribuer ce prédicat, qui reste possible). Une réponse « syntaxique » réécrit R2 : « juger de l'inconnu absolu est impossible », où le sujet est le syntagme complexe et l'impossibilité un prédicat et non une modalité (comparer : « être associé à Dieu est impossible »). Les auteurs l'estiment seulement verbale.",
        },
        {
          b: "p",
          t: "Jurjānī invoque le **nafs al-amr**, « ce qui est dans la chose même », la réalité indépendante de ce que l'on pense ou suppose. Elle est plus large que l'existence extérieure et plus large que l'existence mentale. Ce qui est supposé à titre de simple hypothèse (une **supposition**, *farḍ*) n'y figure pas forcément. Ṣadr al-Sharīʿa distingue enfin l'**état du jugement** et l'**état de la considération du jugement** : « Léa est maintenant éditrice » (on juge et on considère au même moment) et « Léa sera éditrice demain » (on juge maintenant, la considération est demain).",
        },
        {
          b: "h",
          t: "Ṭāshköprüzāde (1495-1561)",
        },
        {
          b: "histoire",
          titre: "Ṭāshköprüzāde, *Fatḥ al-amr al-mughlaq*",
          t: "Le savant ottoman Ṭāshköprüzāde (Tashkoprizada, 1495-1561) consacre un traité, *Fatḥ al-amr al-mughlaq* (« ouvrir la chose fermée »), à ce paradoxe. Pour l'étude de Kuşlu, sa solution est l'aboutissement de la tradition.",
        },
        {
          b: "p",
          t: "Son point de départ : l'inconnu absolu **n'existe ni dans l'esprit ni dans le monde extérieur** au sens du *nafs al-amr* ; c'est une **supposition fictive** (*farḍ ikhtirāʿī*, supposition « par invention »), qu'il oppose à la supposition « par abstraction » (*farḍ intizāʿī*), qui actualise ce qui est déjà en puissance dans la chose. Les **universaux suppositifs** (*kulliyyāt farḍiyya*) sont des concepts sans individus dans le *nafs al-amr* : l'impossible, l'inconnu absolu.",
        },
        {
          b: "def",
          titre: "fixation du sujet et du prédicat",
          t: [
            "La **fixation du sujet** (*ʿaqd al-waḍʿ*) caractérise le référent du concept par le concept lui-même : le sujet est pris sous la désignation qu'on lui assigne.",
            "La **fixation du prédicat** (*ʿaqd al-ḥaml*) peut se faire de deux façons. Par **unification** (*ittiḥād*) : le prédicat est identifié à ce qui est établi dans le *nafs al-amr* ; elle suppose l'existence du sujet. Par **association** (*taʿlīq*) : le prédicat est attaché de façon conditionnelle (« si ce nom s'applique à $x$, alors le prédicat s'applique à $x$ ») ; elle n'exige pas l'existence du sujet.",
          ],
        },
        {
          b: "p",
          t: "La conclusion : R2, affirmative en forme, est une **conditionnelle quant au sens**. Elle dit que, s'il y avait un inconnu absolu, on ne pourrait le juger : elle n'a pas besoin que son sujet soit connu, ni qu'il existe. Le dilemme tombe, sans changer le sujet, le prédicat, la lecture ni la modalité : par une simple distinction sémantique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que cette solution partage avec Tarski et Dawānī", t: "Elle distingue le niveau où l'on caractérise un sujet de celui où l'on en dit quelque chose : l'esprit d'une hiérarchie, et de la solution de Dawānī qui sépare ce qu'on rapporte de ce qu'on produit. Aucune influence n'est établie ; la ressemblance est de structure." },
            { titre: "Ce qu'elle partage avec la leçon du Menteur", t: "Pas de contradiction sans conditions d'opposition réunies. Les solutions du Menteur et celles de l'inconnu absolu reposent sur la distinction de lectures ou de niveaux, jamais sur la négation d'une loi logique." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Ménon : ou bien on sait ce qu'on cherche (inutile), ou bien on ne le sait pas (impossible). Rāzī : tout jugement suppose son sujet connu sous un aspect ; sa contraposée R2 (« l'inconnu absolu ne peut être jugé ») est elle-même un jugement sur l'inconnu absolu.",
            "Les solutions distinguent des lectures (essentielle/externe, substantielle/descriptionnelle), des niveaux (concept/référents, état du jugement) ; Ṭāshköprüzāde fait de R2 une conditionnelle quant au sens, sans existence du sujet.",
            "Ce sont des solutions de **distinction** : elles ne touchent ni à la logique classique ni à la bivalence.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c01", niveau: 1, notions: ["renvoi"], type: "qcm",
      question: "Où traite-t-on en détail les paradoxes de Fitch, de Moore et de l'examen surprise ?",
      options: [
        { t: "Dans le chapitre « Paradoxes du savoir » de la logique épistémique.", juste: true, pourquoi: "Ce sont des paradoxes du savoir modélisé par un opérateur modal ; on y renvoie ici sans les refaire." },
        { t: "Dans ce chapitre, section « Le paradoxe du connaisseur ».", pourquoi: "Le connaisseur est un paradoxe différent, du savoir comme prédicat." },
        { t: "Dans le chapitre sur le codage de Gödel.", pourquoi: "Il n'en traite pas." },
        { t: "Nulle part.", pourquoi: "Ils sont traités dans la logique épistémique." },
      ],
    },
    {
      id: "c02", niveau: 1, notions: ["renvoi", "connaisseur-pred"], type: "vraifaux",
      affirmation: "Le paradoxe du connaisseur est le même que le paradoxe de Fitch.",
      juste: false,
      pourquoi: "Faux. Fitch concerne l'opérateur modal du savoir et le principe de connaissabilité ; le connaisseur concerne un **prédicat** de savoir sur des phrases, avec auto-référence.",
    },
    {
      id: "c03", niveau: 1, notions: ["connaisseur-pred"], type: "qcm",
      question: "Pourquoi le paradoxe du connaisseur ne s'écrit-il pas avec l'opérateur modal $K_a$ de la logique épistémique ?",
      options: [
        { t: "Parce qu'un opérateur s'applique à des formules, non à des noms de formules : on ne peut pas former une phrase qui dit d'elle-même qu'elle n'est pas connue.", juste: true, pourquoi: "Il faut un prédicat portant sur des codes de phrases pour obtenir l'auto-référence par le lemme diagonal." },
        { t: "Parce que $K_a$ n'est pas factif.", pourquoi: "Il l'est : *K_a φ → φ* est l'axiome T." },
        { t: "Parce que $K_a$ n'a pas de négation.", pourquoi: "Il en a." },
        { t: "Parce que le savoir est impossible.", pourquoi: "Ce n'est pas ce que montre le paradoxe." },
      ],
    },
    {
      id: "c04", niveau: 2, notions: ["connaisseur-preuve"], type: "validite",
      premisses: ["s ↔ ¬k", "k → s"], conclusion: "¬k",
      consigne: "$s$ = « *κ* », $k$ = « *κ* est connue ». De « *κ* dit qu'elle n'est pas connue » et « ce qui est connu est vrai », peut-on conclure que *κ* n'est pas connue ?",
      explication: "Valide : si $k$, alors $s$, donc $¬k$ ; contradiction ; donc $¬k$.",
    },
    {
      id: "c05", niveau: 2, notions: ["connaisseur-preuve"], type: "validite",
      premisses: ["s ↔ ¬k"], conclusion: "¬k",
      consigne: "Sans la factivité, la conclusion « *κ* n'est pas connue » suit-elle de la seule équivalence diagonale ?",
      explication: "Non : $k$ vrai et $s$ faux satisfait $s ↔ ¬k$. C'est la factivité (si $k$ alors $s$) qui élimine cette ligne.",
    },
    {
      id: "c07", niveau: 2, notions: ["connaisseur-preuve"], type: "statut",
      formule: "(s ↔ ¬k) ∧ (k → s) ∧ (s → k)",
      consigne: "Quel est le statut de la conjonction des trois hypothèses du connaisseur ?",
    },
    {
      id: "c08", niveau: 2, notions: ["connaisseur-preuve", "connaisseur-pred"], type: "qcm",
      question: "Que dit le principe de nécessitation (N) du connaisseur ?",
      options: [
        { t: "Si une phrase est démontrée dans la théorie, alors elle est connue.", juste: true, pourquoi: "L'agent connaît les théorèmes de sa propre théorie : omniscience logique." },
        { t: "Si une phrase est connue, alors elle est vraie.", pourquoi: "C'est la factivité (F)." },
        { t: "Toute phrase est connue.", pourquoi: "Beaucoup trop fort." },
        { t: "Si une phrase est vraie, alors elle est connue.", pourquoi: "C'est la connaissabilité de Fitch, un autre principe." },
      ],
    },
    {
      id: "c12", niveau: 2, notions: ["menon"], type: "validite",
      premisses: ["k → ¬u", "¬k → ¬u"], conclusion: "¬u",
      consigne: "$k$ = « on sait ce qu'on cherche », $u$ = « la recherche est à la fois utile et possible ». Le dilemme de Ménon est-il valide ?",
      explication: "Valide : par cas sur $k$. Le paradoxe est donc dans les prémisses : dire que savoir rend inutile, et ne pas savoir rend impossible.",
    },
    {
      id: "c13", niveau: 2, notions: ["menon"], type: "qcm",
      question: "Quelle est la réponse de Platon au paradoxe de Ménon ?",
      options: [
        { t: "La réminiscence : nous savons déjà, sans le savoir, et apprendre est se ressouvenir.", juste: true, pourquoi: "C'est la doctrine de l'anamnèse." },
        { t: "La recherche est impossible.", pourquoi: "C'est la conclusion du dilemme, non sa solution." },
        { t: "Le savoir est inutile.", pourquoi: "Non." },
        { t: "La hiérarchie des types.", pourquoi: "Anachronique." },
      ],
    },
    {
      id: "c14", niveau: 2, notions: ["menon", "razi-regle"], type: "vraifaux",
      affirmation: "Pour Aristote (*Seconds Analytiques*, I, 1), tout enseignement et tout apprentissage rationnels reposent sur une connaissance préalable.",
      juste: true,
      pourquoi: "Vrai : sans cela on tomberait dans une régression infinie. Cette connaissance préalable est partielle.",
    },
    {
      id: "c15", niveau: 2, notions: ["razi-regle"], type: "equivalence",
      a: "j → c", b: "¬c → ¬j",
      consigne: "La règle R1 de Rāzī ($j → c$ : tout sujet jugé est connu) et sa contraposée R2 ($¬c → ¬j$) sont-elles équivalentes ?",
    },
    {
      id: "c16", niveau: 2, notions: ["razi-regle"], type: "equivalence",
      a: "j → c", b: "c → j",
      consigne: "R1 ($j → c$) est-elle équivalente à sa **converse** $c → j$ (tout connu est jugé) ?",
      explication: "Non : un sujet peut être connu sans qu'on porte aucun jugement sur lui. La conversion simple d'une universelle affirmative n'est pas valide.",
    },
    {
      id: "c06", niveau: 3, notions: ["connaisseur-preuve"], type: "deduction",
      premisses: ["s ↔ ¬k", "k → s", "s → k"], conclusion: "⊥",
      solution: [
        ["s ↔ ¬k", 0, "hyp"],
        ["k → s", 0, "hyp"],
        ["s → k", 0, "hyp"],
        ["k", 1, "hyp"],
        ["s", 1, "impE", 2, 4],
        ["¬k", 1, "eqE", 1, 5],
        ["⊥", 1, "nonE", 4, 6],
        ["¬k", 0, "nonI", { de: 4, a: 7 }],
        ["s", 0, "eqE", 1, 8],
        ["k", 0, "impE", 3, 9],
        ["⊥", 0, "nonE", 10, 8],
      ],
      consigne: "Démontre l'absurde à partir du connaisseur : diagonale, factivité, et « ce qui est démontré est su ».",
    },
    {
      id: "c09", niveau: 3, notions: ["connaisseur-issues"], type: "qcm",
      question: "Laquelle de ces réactions au connaisseur renonce à la nécessitation ?",
      options: [
        { t: "Dire que l'agent n'est pas logiquement omniscient : il ne sait pas tout ce qui se démontre.", juste: true, pourquoi: "On garde la factivité, on perd (N)." },
        { t: "Traiter « savoir » comme un opérateur modal.", pourquoi: "C'est un changement de syntaxe, non un abandon de (N)." },
        { t: "Stratifier le prédicat « savoir » en niveaux.", pourquoi: "C'est restreindre la factivité." },
        { t: "Nier l'auto-référence.", pourquoi: "Ce n'est pas rejeter (N)." },
      ],
    },
    {
      id: "c10", niveau: 3, notions: ["connaisseur-issues"], type: "vraifaux",
      affirmation: "Le paradoxe du connaisseur montre que la logique épistémique à opérateur modal (S5, par exemple) est incohérente.",
      juste: false,
      pourquoi: "Faux. Avec un opérateur, la phrase *κ* ne peut pas être formée, et les systèmes modaux sont cohérents. Le paradoxe vise le traitement du savoir comme prédicat.",
    },
    {
      id: "c17", niveau: 3, notions: ["razi-regle", "razi-dilemme"], type: "formaliser",
      phrase: "Si un sujet est jugé, alors il est connu sous un aspect.",
      dictionnaire: { j: "le sujet est jugé", c: "le sujet est connu sous un aspect" },
      attendue: "j → c",
    },
    {
      id: "c18", niveau: 3, notions: ["razi-dilemme"], type: "statut",
      formule: "(j → c) ∧ ¬c ∧ j",
      consigne: "R1, « l'inconnu absolu est inconnu » et « R2 juge l'inconnu absolu » : quel est le statut de leur conjonction ?",
    },
    {
      id: "c19", niveau: 3, notions: ["razi-regle"], type: "qcm",
      question: "Pourquoi l'étude de Kuşlu appelle-t-elle R2 une « convertie » alors que le terme exact est autre ?",
      options: [
        { t: "R2 (« nul inconnu n'est jugé ») est la contraposée de R1 (« tout jugé est connu »), non sa conversion.", juste: true, pourquoi: "La conversion simple échange sujet et prédicat ; elle n'est pas valide pour une affirmative universelle." },
        { t: "C'est bien une conversion simple.", pourquoi: "Ce serait « tout connu est jugé », faux." },
        { t: "C'est la contradictoire de R1.", pourquoi: "Non : elle lui est équivalente." },
        { t: "C'est l'inverse de R1.", pourquoi: "Non." },
      ],
    },
    {
      id: "c20", niveau: 3, notions: ["razi-dilemme"], type: "qcm",
      question: "Dans le cas A du dilemme, le sujet de R2 est inconnu. Pourquoi R2 est-elle alors invalide ?",
      options: [
        { t: "Parce que R2 est un jugement dont le sujet est inconnu, ce que R1 interdit : elle contredit R1.", juste: true, pourquoi: "Or R1 et R2 sont équivalentes : l'une ne peut contredire l'autre sans s'effondrer." },
        { t: "Parce qu'elle est fausse.", pourquoi: "C'est la conclusion, non la raison." },
        { t: "Parce qu'elle n'a pas de sujet.", pourquoi: "Elle en a un." },
        { t: "Parce qu'elle est trop longue.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "c21", niveau: 3, notions: ["razi-dilemme"], type: "qcm",
      question: "Dans le cas B, le sujet de R2 est connu « comme inconnu ». Quelle contradiction en résulte ?",
      options: [
        { t: "R2 dit que l'inconnu n'est pas jugé ; mais ce sujet est connu : l'inconnu absolu est connu.", juste: true, pourquoi: "Elle se nie elle-même." },
        { t: "R2 devient une tautologie.", pourquoi: "Non." },
        { t: "R2 devient vraie.", pourquoi: "Non." },
        { t: "Aucune contradiction.", pourquoi: "C'est le dilemme." },
      ],
    },
    {
      id: "c22", niveau: 3, notions: ["razi-dilemme", "comparaison"], type: "vraifaux",
      affirmation: "Rāzī a résolu le paradoxe en abandonnant la règle R1.",
      juste: false,
      pourquoi: "Faux. Il tient R1 pour une proposition nécessaire, sur laquelle il juge que le doute ne porte pas, et ne répond pas au paradoxe. Ce sont ses successeurs qui proposent des solutions.",
    },
    {
      id: "c23", niveau: 3, notions: ["lectures"], type: "qcm",
      question: "Dans un monde sans aucun carré, « tout carré est une figure » est...",
      options: [
        { t: "Vraie en lecture essentielle, fausse en lecture externe.", juste: true, pourquoi: "La lecture essentielle vaut pour tout ce qui serait carré ; l'externe suppose des carrés existants." },
        { t: "Fausse dans les deux lectures.", pourquoi: "L'essentielle la rend vraie." },
        { t: "Vraie dans les deux lectures.", pourquoi: "L'externe, sans carrés existants, la rend fausse (portée existentielle)." },
        { t: "Sans valeur dans les deux.", pourquoi: "Chaque lecture lui donne une valeur." },
      ],
    },
    {
      id: "c24", niveau: 3, notions: ["lectures"], type: "vraifaux",
      affirmation: "On rapproche usuellement la lecture descriptionnelle du *de dicto* et la lecture substantielle du *de re*, sans les identifier.",
      juste: true,
      pourquoi: "Vrai : c'est le rapprochement usuel (la substance du sujet évoque le *de re*, la description sous laquelle on le prend le *de dicto*), mais c'est un rapprochement, non une équivalence.",
    },
    {
      id: "c33", niveau: 3, notions: ["lob", "connaisseur-pred"], type: "vraifaux",
      affirmation: "Le connaisseur et le Menteur sont des phrases de type Gödel qui deviennent contradictoires parce qu'on admet un principe trop fort (factivité plus nécessitation, ou schéma T sans restriction).",
      juste: true,
      pourquoi: "Vrai : pour « démontrable », on ne peut pas supposer « démontrable ⇒ vrai » pour toutes les phrases (Löb), et il n'y a pas de contradiction ; pour le connaisseur, la factivité posée pour toutes les phrases avec la nécessitation produit la contradiction.",
    },
    {
      id: "c11", niveau: 4, notions: ["lob", "connaisseur-issues"], type: "qcm",
      question: "Que se passe-t-il quand on remplace « connu » par « démontrable dans $T$ » ?",
      options: [
        { t: "La nécessitation est vraie (D1), mais la factivité ne l'est que pour les phrases déjà démontrées : c'est le théorème de Löb.", juste: true, pourquoi: "Une des deux hypothèses est affaiblie, ce qui rend l'ensemble cohérent." },
        { t: "Les deux principes restent valides, et la théorie est incohérente.", pourquoi: "Ce n'est pas le cas pour Prov." },
        { t: "La phrase diagonale disparaît.", pourquoi: "Elle subsiste : c'est la phrase de Gödel." },
        { t: "On retrouve Fitch.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "c25", niveau: 4, notions: ["lectures", "distinctions"], type: "qcm",
      question: "Pourquoi Ṣadr al-Sharīʿa juge-t-il que la solution de Samarqandī n'est qu'une contre-objection (*muʿāraḍa*) ?",
      options: [
        { t: "Parce qu'elle réfute la contradictoire de R2 sans montrer la faille du dilemme lui-même.", juste: true, pourquoi: "Une solution (*ḥall*) doit montrer ce qui ne va pas dans l'argument." },
        { t: "Parce qu'elle est fausse.", pourquoi: "Ce n'est pas le reproche." },
        { t: "Parce qu'elle est trop courte.", pourquoi: "Aucun rapport." },
        { t: "Parce qu'elle suppose l'existence de Dieu.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "c26", niveau: 4, notions: ["lectures"], type: "vraifaux",
      affirmation: "Une proposition vraie ne peut être impliquée que par une proposition vraie.",
      juste: false,
      pourquoi: "Faux. Le principe correct est qu'une proposition **vraie** n'en implique pas de fausse. Mais le vrai peut être impliqué par le faux, et deux propositions fausses peuvent s'impliquer mutuellement (Jurjānī).",
    },
    {
      id: "c27", niveau: 4, notions: ["distinctions"], type: "qcm",
      question: "Que désigne le *nafs al-amr* chez Jurjānī ?",
      options: [
        { t: "La réalité indépendante de la considération ou de la supposition de celui qui considère ; elle est plus large que l'existence extérieure.", juste: true, pourquoi: "Elle inclut tout l'extérieur et une partie du mental." },
        { t: "Le soi de chaque personne.", pourquoi: "Ce n'est pas le sens." },
        { t: "Le nom de l'inconnu absolu.", pourquoi: "Non." },
        { t: "Une sorte de syllogisme.", pourquoi: "Non." },
      ],
    },
    {
      id: "c28", niveau: 4, notions: ["distinctions"], type: "qcm",
      question: "Que montre l'exemple « Léa est maintenant éditrice » contre « Léa sera éditrice demain » ?",
      options: [
        { t: "Que l'état du jugement et l'état de la considération du jugement peuvent coïncider (maintenant) ou différer (demain).", juste: true, pourquoi: "C'est la distinction de Ṣadr al-Sharīʿa." },
        { t: "Que Léa est éditrice.", pourquoi: "C'est un exemple." },
        { t: "Que le futur est vrai.", pourquoi: "Aucun rapport." },
        { t: "Que le temps n'existe pas.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "c29", niveau: 4, notions: ["tashkoprizada"], type: "qcm",
      question: "Que change Ṭāshköprüzāde dans la lecture de R2 ?",
      options: [
        { t: "Il en fait une proposition conditionnelle quant au sens : s'il y avait un inconnu absolu, on ne pourrait le juger ; elle ne suppose pas l'existence du sujet.", juste: true, pourquoi: "C'est la fixation du prédicat par association." },
        { t: "Il nie la règle R1.", pourquoi: "Il la conserve." },
        { t: "Il change le sujet de R2.", pourquoi: "Il ne change ni sujet, ni prédicat, ni lecture, ni modalité." },
        { t: "Il rejette la logique classique.", pourquoi: "Il ne le fait pas." },
      ],
    },
    {
      id: "c30", niveau: 4, notions: ["tashkoprizada"], type: "qcm",
      question: "Quelle différence entre fixation du prédicat par unification et par association ?",
      options: [
        { t: "L'unification suppose l'existence du sujet ; l'association (« si ce nom s'applique à $x$, alors le prédicat s'applique ») ne l'exige pas.", juste: true, pourquoi: "Seule l'association convient à l'inconnu absolu, qui n'existe pas dans le *nafs al-amr*." },
        { t: "L'unification est toujours fausse.", pourquoi: "Non." },
        { t: "L'association est toujours fausse.", pourquoi: "Non." },
        { t: "Il n'y en a aucune.", pourquoi: "C'est la distinction centrale." },
      ],
    },
    {
      id: "c32", niveau: 4, notions: ["connaisseur-preuve", "connaisseur-issues"], type: "validite",
      premisses: ["s ↔ ¬k", "s → k"], conclusion: "k",
      consigne: "Avec la seule diagonale et la nécessitation (sans la factivité), peut-on conclure que *κ* est connue ($k$) ?",
      explication: "Valide : si $¬k$, alors $s$ par la diagonale, donc $k$ par (N) : absurde ; donc $k$. Il faut ensuite (F) pour tirer $s$, donc $¬k$ : c'est la combinaison de (F) et (N) qui contredit, d'où l'abandon possible de l'un ou de l'autre.",
    },
    {
      id: "c31", niveau: 5, notions: ["tashkoprizada", "comparaison"], type: "qcm",
      question: "Qu'ont en commun, par leur structure, les solutions de Ṭāshköprüzāde pour l'inconnu absolu et de Dawānī pour le Menteur ?",
      options: [
        { t: "Toutes deux gardent la logique classique et diagnostiquent un défaut dans ce que la phrase dit réellement (une condition d'opposition manque).", juste: true, pourquoi: "C'est une ressemblance de structure ; aucune influence n'est établie entre les deux auteurs." },
        { t: "Elles acceptent toutes deux des contradictions vraies.", pourquoi: "Non : aucune ne touche à la non-contradiction." },
        { t: "Elles utilisent toutes deux trois valeurs de vérité.", pourquoi: "Non." },
        { t: "Elles datent de la même année.", pourquoi: "Non : Dawānī meurt en 1502, Ṭāshköprüzāde naît en 1495." },
      ],
    },
  ],
};
