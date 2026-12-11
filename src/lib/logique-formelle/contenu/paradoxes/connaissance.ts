import type { Chapitre } from "../types";

export const connaissance: Chapitre = {
  id: "connaissance",
  titre: "Paradoxes de la connaissance",
  resume: "Le paradoxe du connaisseur (Kaplan et Montague, 1960), le paradoxe de Ménon et celui de l'« inconnu absolu » de Fakhr al-Dīn al-Rāzī avec les huit réponses de sa postérité (lectures, concept et référents, nafs al-amr, états du jugement) et la solution de Ṭāshköprüzāde (fixation du sujet et du prédicat) ; renvoi à la logique épistémique pour Fitch, Moore et l'examen surprise.",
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
    { id: "esclave", nom: "L'esclave en fuite : connu sous un aspect, inconnu sous un autre (le Mirqāt)" },
    { id: "retournement", nom: "Le déplacement de la question : Fārābī, Avicenne et le retournement du Ménon" },
    { id: "options-ab", nom: "Où loger le sujet de R2 : cas A (inconnu) et cas B (connu)" },
    { id: "contradictoire", nom: "Contraire et contradictoire de R2" },
    { id: "auteurs", nom: "Qui est qui : les auteurs, leurs dates et leurs œuvres" },
    { id: "huit-reponses", nom: "Les huit réponses rapportées par Ṭāshköprüzāde" },
    { id: "boite-outils", nom: "La boîte à outils : six distinctions, une règle d'emploi" },
    { id: "reconstruction", nom: "La reconstruction conditionnelle de Khūnajī et d'Urmawī" },
    { id: "renversement", nom: "Le renversement des lectures essentielle et externe" },
    { id: "critiques-ek", nom: "Les critiques de la lecture essentielle/externe (Jurjānī, Samarqandī, Quṭb)" },
    { id: "descriptionnelle", nom: "La lecture descriptionnelle : Quṭb, Jurjānī, Samarqandī" },
    { id: "muarada", nom: "Contre-objection (muʿāraḍa) et solution (ḥall)" },
    { id: "concept-referents", nom: "Concept et référents, les deux états de l'inconnu absolu" },
    { id: "predicat-prediction", nom: "Prédicat et prédication" },
    { id: "syntaxique", nom: "La réponse syntaxique, jugée verbale" },
    { id: "nafs-al-amr", nom: "Le nafs al-amr : définition, étendue, rapport au mental" },
    { id: "supposition-nafs", nom: "La solution par le nafs al-amr et la supposition, et sa critique" },
    { id: "etats-jugement", nom: "Les états du jugement (Ṣadr al-Sharīʿa) et la critique de Ṭāshköprüzāde" },
    { id: "facile", nom: "La réponse « la plus facile » de Jurjānī" },
    { id: "universaux-suppositifs", nom: "Les universaux suppositifs (kulliyyāt farḍiyya)" },
    { id: "supposition-types", nom: "Supposition par abstraction et supposition par fiction" },
    { id: "concept-fictif", nom: "Le concept fictif d'inconnu absolu : formation, universalité, prédication" },
    { id: "fixation", nom: "Fixation du sujet et du prédicat : unification et association" },
    { id: "solution-tashk", nom: "La solution de Ṭāshköprüzāde pas à pas, et ce qui la distingue" },
    { id: "genealogie", nom: "Généalogie des réponses et condition d'opposition qu'on fait sauter" },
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
          t: "Platon répond par la **réminiscence** (*anamnèse*) : nous savons déjà, sans le savoir. Aristote (*Seconds Analytiques*, I, 1, 71a1) pose que tout enseignement et tout apprentissage rationnels s'appuient sur une connaissance préalable, sans quoi on tomberait dans une régression infinie, mais cette connaissance est partielle (on connaît l'universel, pas encore le cas particulier, ou l'on sait que la chose existe sans savoir ce qu'elle est). Les philosophes arabes reprennent la question : al-Fārābī (mort en 339/950) et Avicenne (mort en 428/1037) l'examinent dans leur *Livre de la démonstration* (*Kitāb al-Burhān*), qui répond aux *Seconds Analytiques*. Leur outil est la division de toute connaissance en **conception** (*taṣawwur*) et **assentiment** (*taṣdīq*) : on peut avoir conçu une chose, c'est-à-dire savoir ce qu'elle signifie, sans avoir encore assenti à une proposition qui la concerne. C'est ce petit écart qui rend la recherche possible (voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) »).",
        },
        {
          b: "ex",
          titre: "l'esclave en fuite",
          t: [
            "Le manuel de logique *al-Mirqāt* (Faḍl Imām al-Khayrābādī, XIXᵉ siècle) resserre le dilemme : on ne peut atteindre l'inconnu, car, si on l'atteint, comment saurait-on que c'est bien cela qu'on cherchait ? Ou bien l'ignorance demeure, et l'on ne peut savoir que c'est lui ; ou bien la connaissance préexiste, et il n'y a rien à obtenir.",
            "Sa réponse tient dans un exemple. Un esclave a pris la fuite : on connaît sa personne, son visage, sa silhouette ; on ignore où il est. La chose cherchée est donc connue **sous un aspect** (qui il est) et inconnue sous un autre (où il se trouve). En le rencontrant, on le reconnaît par ce que l'on savait déjà de lui : il y a de quoi chercher (le lieu manque) et de quoi reconnaître (la personne est connue). C'est déjà l'esprit de la règle de Rāzī, qu'on lit plus bas : un sujet doit être connu sous un aspect pour qu'on puisse en juger.",
          ],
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
          b: "rem",
          titre: "le déplacement de la question",
          t: "Chez Platon et chez Aristote, la question est : peut-on **apprendre** ? Chez Rāzī et ses héritiers, elle devient : si tout jugement exige que son sujet soit déjà conçu, comment peut-on juger de ce qui n'est conçu d'aucune façon, et comment penser un concept qui n'a pas d'individu, comme l'inconnu absolu (*al-majhūl al-muṭlaq*) ? Le paradoxe cesse d'être un problème de pédagogie pour devenir un problème sur la **structure du savoir** : comment conception et assentiment se produisent-ils, et dans quel ordre doit-on exposer la logique, puisque l'assentiment suppose la conception ?",
        },
        {
          b: "piege",
          titre: "Rāzī ne répète pas le Ménon",
          t: "L'ancienne réponse disait : on peut chercher ce qu'on a conçu sans l'avoir encore affirmé. La nouvelle difficulté sort de cette même réponse : si tout jugement exige un sujet conçu, le jugement qui porte sur ce qui n'est pas conçu du tout, l'inconnu absolu, est impossible, et c'est pourtant ce que l'on fait en le disant. L'outil qui dissolvait le Ménon en a fait naître un autre.",
        },
        {
          b: "def",
          titre: "la règle R1",
          t: "Tout jugement (assentiment) suppose que le sujet du jugement soit **connu sous un aspect** (*bi-wajhin mā*). Un jugement a trois composantes à concevoir : le sujet, le prédicat, le lien. Sans concevoir le sujet, on ne peut pas dire de lui quoi que ce soit.",
        },
        {
          b: "p",
          t: "La règle vient de la division de la connaissance que la tradition tient d'al-Fārābī : tout assentiment repose sur trois conceptions, celle du sujet, celle du prédicat et celle du lien qui les unit (la formulation de manuel est de Khūnajī : voir le chapitre « Concept et jugement »). Mais conception et assentiment sont deux parties d'un même savoir, et expliquer l'une par l'autre prête le flanc à des objections, que Rāzī connaît et discute lui-même dans le *Mulakhkhaṣ*.",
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
          b: "rem",
          titre: "contraire ou contradictoire ?",
          t: "R2 s'écrit « nul inconnu n'est jugé », une négative universelle. Sa **contradictoire** est « quelque inconnu est jugé » (une particulière affirmative) ; « tout inconnu est jugé » n'en est que le **contraire**. Or R2 est elle-même un jugement qui porte sur l'inconnu absolu : elle réalise donc sa propre contradictoire. L'étape « certains inconnus sont jugés » du paradoxe n'est donc pas un contraire que R2 pourrait écarter, c'est sa contradictoire. Voir le chapitre « La contradiction » de la logique du manṭiq.",
        },
        {
          b: "p",
          t: "Rāzī n'y répond pas. Il tient R1 pour une proposition **nécessaire**, de celles dont on ne retient pas les doutes : *al-tashkīk fī l-ḍarūriyyāt lā yuqdaḥ fīhā*, « le doute porté sur les propositions nécessaires n'est pas retenu ». Son commentateur Kātibī (*al-Munaṣṣaṣ fī sharḥ al-Mulakhkhaṣ*) confirme qu'il s'en est tenu là. C'est l'évidence employée comme argument : si R1 est une première évidence, aucun raisonnement qui conclut à sa fausseté ne peut la renverser, et c'est plutôt le raisonnement du paradoxe qui devient suspect. Le problème est resté ouvert.",
        },
        {
          b: "p",
          t: "On y a vu un paradoxe **combiné** : un Ménon (le savoir préalable) et une auto-référence (R2 se prend pour sujet). Il se distingue du Menteur parce que le prédicat en jeu est « connu », non « vrai », et il est voisin du connaisseur de Kaplan et Montague.",
        },
        {
          b: "def",
          titre: "où loger le sujet de R2 ? (clé de lecture des solutions)",
          t: [
            "Puisque le paradoxe combine deux difficultés, celui qui répond doit choisir dans quel cas du dilemme il se place.",
            "**Cas A : le sujet est pris pour inconnu.** L'auto-référence disparaît (R2 ne se prend pas pour un connu), mais il faut montrer que R2 ne contredit pas R1.",
            "**Cas B : le sujet est pris pour connu.** R2 ne contredit plus R1, mais il faut montrer qu'elle ne se nie pas elle-même.",
            "Toute solution choisit le cas A ou le cas B, ou refuse le dilemme. Khūnajī, Urmawī et Ṭāshköprüzāde choisissent le cas A ; la suite dit comment.",
          ],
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
          t: "Qui est qui",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fārābī (m. 339/950) et Avicenne (m. 428/1037)", t: "*Kitāb al-Burhān* : la division conception/assentiment, outil contre le Ménon." },
            { titre: "Fakhr al-Dīn al-Rāzī (m. 606/1210)", t: "*Manṭiq al-Mulakhkhaṣ* : pose R1 et le paradoxe, sans y répondre. C'est aussi chez lui que la distinction essentielle/externe, avicennienne par son esprit, devient un outil explicite (voir T. Street, article « Arabic and Islamic Philosophy of Language and Logic », *Stanford Encyclopedia of Philosophy*)." },
            { titre: "Khūnajī (m. 646/1249) et Urmawī (m. 682/1283)", t: "*Kashf al-asrār ʿan ghawāmiḍ al-afkār* et *Maṭāliʿ al-anwār* : première solution, par les lectures essentielle et externe." },
            { titre: "Abharī (m. 663/1265) et Ṭūsī (m. 672/1274)", t: "Le concept et ses référents. Ṭūsī : *Taʿdīl al-miʿyār fī naqd Tanzīl al-afkār*." },
            { titre: "Kātibī (m. 675/1277)", t: "*al-Shamsiyya* ; commentaires du *Mulakhkhaṣ* (*al-Munaṣṣaṣ*) et du *Kashf al-asrār*." },
            { titre: "Samarqandī (m. 702/1303)", t: "*Qisṭās al-afkār* : critique la solution de Khūnajī et d'Urmawī, propose la lecture descriptionnelle." },
            { titre: "Ḥillī (m. 726/1326)", t: "Rapporte avec réserve la réponse syntaxique ; emploie déjà l'expression « état du jugement »." },
            { titre: "Ṣadr al-Sharīʿa (m. 747/1346)", t: "*Taʿdīl al-ʿulūm* : les états du jugement. Figure de l'école ḥanafite et māturīdite, ce qui rappelle que le débat traverse la théologie (*kalām*) autant que la logique." },
            { titre: "Quṭb al-Dīn al-Rāzī (al-Taḥtānī, m. 766/1365)", t: "*Sharḥ al-Maṭāliʿ* et *Lawāmiʿ al-asrār* : recense cinq solutions. À ne pas confondre avec Quṭb al-Dīn al-Shīrāzī." },
            { titre: "Jurjānī (m. 816/1413)", t: "Glose (*ḥāshiya*) sur le *Maṭāliʿ* : le *nafs al-amr*, la supposition, la réponse « la plus facile »." },
            { titre: "Ṭāshköprüzāde (m. 968/1561)", t: "*Fatḥ al-amr al-mughlaq fī masʾalat al-majhūl al-muṭlaq* : critique toutes les réponses et donne la sienne." },
          ],
        },
        {
          b: "h",
          t: "La boîte à outils",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Lecture essentielle et lecture externe", t: "Dit-on la proposition de tout ce qui *serait* sujet, ou seulement de ce qui existe ? (Khūnajī, Urmawī.)" },
            { titre: "2. Lecture substantielle et lecture descriptionnelle", t: "La nécessité dure-t-elle tant que la substance existe, ou tant que le sujet porte sa description ? (Quṭb, Samarqandī.)" },
            { titre: "3. Existence suppositive et existence externe", t: "Ce que l'esprit pose par supposition (*farḍ*) n'existe pas pour autant hors de lui. (Quṭb, Jurjānī.)" },
            { titre: "4. Substance et supposition mentale", t: "Ce que la chose est en elle-même, dans le *nafs al-amr*, n'est pas ce que l'esprit lui prête. (Quṭb, Jurjānī.)" },
            { titre: "5. Prédicat et prédication", t: "L'impossibilité qu'affirme R2 est dans le prédicat ; l'acte d'attribuer ce prédicat est un autre fait. (Abharī, Ṭūsī, Quṭb.)" },
            { titre: "6. État du jugement et état de la considération du jugement", t: "Le moment où l'on assent n'est pas celui où l'on considère ce que l'assentiment implique. (Ṣadr al-Sharīʿa.)" },
          ],
        },
        {
          b: "rem",
          t: "On peut appliquer un outil à R1, à R2 ou aux deux. Le but est toujours de faire disparaître une condition de la contradiction (même sujet, même prédicat, même lecture, même modalité : voir le chapitre « La contradiction » de la logique du manṭiq). Ṭāshköprüzāde ajoute des outils inhabituels, la fixation du sujet et du prédicat, qu'on lira en dernier.",
        },
        {
          b: "h",
          t: "Les huit réponses rapportées par Ṭāshköprüzāde",
        },
        {
          b: "p",
          t: "Avant de donner la sienne, Ṭāshköprüzāde passe en revue huit réponses : cinq se trouvent dans le commentaire du *Maṭāliʿ* par Quṭb al-Dīn al-Rāzī, auxquelles il joint celle de Samarqandī, la réponse « la plus facile » de Jurjānī et celle de Ṣadr al-Sharīʿa. On les lit dans cet ordre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Lectures essentielle et externe (Khūnajī, Urmawī).",
            "Lectures substantielle et descriptionnelle (Quṭb).",
            "La lecture descriptionnelle de R2 seule (Samarqandī).",
            "Concept et référents, prédicat et prédication (Abharī, Ṭūsī, Quṭb).",
            "La réponse « syntaxique » (Quṭb, *Lawāmiʿ al-asrār*).",
            "Le *nafs al-amr* contre la supposition, la réponse « définitive » (Quṭb, Jurjānī).",
            "La réponse « la plus facile » (Jurjānī).",
            "Les états du jugement (Ṣadr al-Sharīʿa).",
          ],
        },
        {
          b: "h",
          t: "Distinguer les lectures",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture essentielle et lecture externe", t: "Dans la lecture **essentielle** (*ḥaqīqī*), « tout C est B » vaut pour tout ce qui, s'il existait, serait C : le sujet n'a pas à exister. Dans la lecture **externe** (*khārijī*), elle vaut pour les C qui existent (passés ou présents). Exemple : « tout carré est une figure » est vraie en lecture essentielle même s'il n'y avait pas de carré, fausse en lecture externe. Le principe général de ces solutions est de lire R1 et R2 dans des lectures différentes : les deux propositions ne s'opposent alors plus. Les détails attribués à Khūnajī et à Urmawī varient selon les sources." },
            { titre: "Lecture substantielle et descriptionnelle", t: "Dans la lecture **substantielle** (*dhātī*), la proposition porte sur la substance du sujet ; dans la lecture **descriptionnelle** (*waṣfī*), sur ce que le sujet est sous une description. La distinction vient d'Avicenne et se rapproche usuellement de celle du *de re* et du *de dicto* en logique modale (rapprochement, non équivalence). Ses définitions et ses exemples sont au chapitre « Les propositions modales » de la logique du manṭiq (section « Essence ou description ? »). Samarqandī s'en sert pour réfuter la contradictoire de R2." },
            { titre: "La critique de Ṣadr al-Sharīʿa", t: "Réfuter la contradictoire de R2 n'est pas résoudre le paradoxe : c'est seulement une **contre-objection** (*muʿāraḍa*), non une **solution** (*ḥall*). Dans la dispute, celui qui pose le sophisme (*mughāliṭ*) avance un raisonnement ; le répondant peut soit montrer la faille du raisonnement (*ḥall*), soit lui opposer un argument contraire (*muʿāraḍa*). La seconde voie établit que la conclusion est fausse, non pourquoi le raisonnement échoue ; face à un sophisme, elle n'est pas admise. Ici, l'adversaire tient R2 pour fausse parce qu'elle impliquerait le faux, le répondant la tient pour vraie parce que sa contradictoire n'est pas vraie : cela prouve seulement que l'affirmation de l'adversaire est falsifiée par d'autres preuves, sans réfuter ses propres preuves." },
            { titre: "La critique de Jurjānī", t: "« Connu sous un aspect » ne veut pas dire « connu seulement sous cet aspect »." },
          ],
        },
        {
          b: "h",
          t: "Réponse 1 : essentielle et externe (Khūnajī, Urmawī)",
        },
        {
          b: "p",
          t: "D'après Quṭb al-Dīn al-Rāzī, Khūnajī et Urmawī lisent le paradoxe comme une réfutation de R1 par l'absurde. Si juger de quelque chose exige qu'il soit connu sous un aspect (l'antécédent $a$), alors l'inconnu absolu ne peut être jugé (le conséquent $b$, c'est-à-dire R2). Or ce conséquent mène au paradoxe : il est faux. Donc l'antécédent est faux, « car le vrai n'implique pas le faux » (*imtināʿ istilzām al-ṣādiq al-kādhib*). Lameer note qu'Urmawī établit l'implication entre les termes (« juger de quelque chose » et « connaître cela ») plutôt qu'entre des propositions.",
        },
        {
          b: "argument",
          premisses: ["a → b", "¬b"],
          conclusion: "¬a",
          legende: "Le raisonnement que les deux auteurs veulent désamorcer : $a$ = « juger exige un sujet connu sous un aspect » (R1), $b$ = « l'inconnu absolu ne peut être jugé » (R2). C'est un modus tollens, valide : leur réponse porte donc sur les prémisses (l'équivalence de R1 et de R2), non sur la forme.",
        },
        {
          b: "ex",
          titre: "le renversement des deux lectures",
          t: [
            "Imaginons un monde où le seul objet coloré est noir (exemple de Khūnajī). « Tout blanc est une couleur » reste vraie en lecture essentielle : tout ce qui serait blanc serait une couleur. Elle est fausse (ou vide) en lecture externe, puisqu'aucun blanc n'existe. Inversement, « toute couleur est noire » est vraie en lecture externe (la seule couleur qui existe est noire) et fausse en lecture essentielle (une couleur qui serait rouge ne serait pas noire).",
            "Kātibī (*al-Shamsiyya*) donne le même renversement avec les figures : si les seules figures du monde sont des carrés, « toute figure est un carré » est vraie en lecture externe et fausse en lecture essentielle (un cercle, s'il existait, serait une figure sans être un carré). Le cas « tout carré est une figure » dans un monde sans carré est celui de la carte ci-dessus.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "R1 se lit en essentielle : tout ce qui serait jugé serait connu sous un aspect.",
            "R2 lue en externe porte sur des inconnus absolus **existants** ; comme tout existant hors de l'esprit est connu sous un aspect, il n'y en a pas, et cette lecture de R2 est fausse. Sa fausseté n'entraîne pas celle de R1 : l'équivalence de R1 et de R2 ne vaut qu'entre des lectures identiques.",
            "R2 lue en essentielle dit : tout ce qui, s'il existait, serait inconnu absolu ne peut être jugé. Elle est vraie, et son sujet est une essence qu'on peut prendre dans l'esprit comme inconnue sans la rendre connue : pas d'auto-négation. Pour Quṭb al-Dīn al-Rāzī, R2 ne peut d'ailleurs se lire qu'en essentielle.",
            "Le paradoxe n'a plus lieu : la solution consiste à distinguer les lectures, et l'on est dans le cas A.",
          ],
        },
        {
          b: "h",
          t: "Deux critiques de cette première réponse",
        },
        {
          b: "p",
          t: "**Première critique, de Jurjānī.** Rien n'oblige à concéder que tout existant extérieur soit connu sous un aspect : « connu sous un aspect » ne veut pas dire « connu seulement sous cet aspect », et l'existence extérieure ne rend pas, à elle seule, une chose connue (le passage est obscur dans l'étude de Kuşlu). Surtout, l'invalidité de R2 en lecture externe ne prouve rien sur R1 :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Khūnajī et Urmawī infèrent : R2 est fausse en lecture externe, donc l'équivalence tombe et R1 reste vraie.",
            "Cette inférence suppose que la fausseté de R2 n'accompagne pas celle de R1.",
            "Or deux propositions fausses peuvent s'impliquer, et l'objecteur pouvait précisément dire que R2 est invalide parce que R1 l'est.",
            "Donc la solution ne prouve pas que R1 est vraie.",
          ],
        },
        {
          b: "p",
          t: "**Seconde critique, de Samarqandī**, reprise par Quṭb al-Dīn al-Rāzī et Ṣadr al-Sharīʿa, et déjà présente chez Kātibī dans son commentaire du *Kashf al-asrār*. Elle vise le passage à la lecture externe :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une universelle négative « aucun A n'est B » est vraie même si aucun A n'existe : une négative n'exige pas l'existence de son sujet.",
            "R2 s'énonce naturellement comme une négative : « aucun inconnu n'est jugé ».",
            "En lecture externe, R2 est donc vraie sans inconnu extérieur, et elle reste incompatible avec R1, puisque R2 juge l'inconnu absolu.",
            "Le passage à la lecture externe ne suffit pas à écarter le paradoxe.",
          ],
        },
        {
          b: "p",
          t: "Samarqandī ajoute que, si l'on dit « il n'y a pas d'inconnu dans le monde externe », on tient le sujet pour connu, ce qui ramène au paradoxe. Quṭb al-Dīn al-Rāzī juge cette dernière objection sensée en soi, mais sans valeur dans la discussion : elle sort des règles qui disent ce qu'un opposant peut faire contre une réponse (*qānūn al-tawjīh*). Les philosophes ultérieurs ne sont de toute façon pas convaincus par cette première tentative.",
        },
        {
          b: "piege",
          titre: "le faux peut en impliquer un autre",
          t: "Un raisonnement des auteurs repose sur le principe « le vrai n'implique pas le faux » (*imtināʿ istilzām al-ṣādiq al-kādhib*). Il est juste. Mais il ne faut pas l'inverser : une proposition vraie peut très bien être impliquée par une fausse, et deux propositions fausses peuvent s'impliquer mutuellement. Dire « une vraie ne peut être impliquée que par une vraie » est une erreur.",
        },
        {
          b: "h",
          t: "Réponses 2 et 3 : la lecture descriptionnelle",
        },
        {
          b: "p",
          t: "La distinction vient d'Avicenne (*al-Ishārāt*) : la nécessité peut durer aussi longtemps que la **substance** du sujet existe (*dawām al-dhāt*), ou aussi longtemps que le sujet **reste décrit** par ce qu'on lui a assigné (*dawām kawn al-mawḍūʿ bi-mā wuḍiʿa maʿah*). Les définitions et les exemples (« tout homme est animal » ; « tout écrivain remue les doigts tant qu'il écrit ») sont au chapitre « Les propositions modales » de la logique du manṭiq ; on ne les refait pas ici. Quand la description cesse, la proposition descriptionnelle cesse de s'appliquer, la substantielle non.",
        },
        {
          b: "p",
          t: "**Quṭb al-Dīn al-Rāzī.** Selon le résumé de Ṭāshköprüzāde, R1 est une proposition **conditionnée** (*mashrūṭa*) : le sujet reste connu sous un aspect *tant qu'il porte la description d'être jugé*. R2 peut se lire de même : juger de l'inconnu absolu reste impossible tant qu'il porte la description d'être absolument inconnu. On prend alors son sujet pour inconnu : l'auto-référence est écartée, puisque R2 parle de l'inconnu sans le rendre connu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "R1 est conditionnée : une nécessité qui dure tant que le sujet est décrit comme jugé.",
            "La contradictoire de R2, prise sans égard à la description « inconnu » (« quelque inconnu absolu est, de fait, soumis à jugement »), est une proposition de fait (*muṭlaqa ʿāmma*) : elle affirme un état de choses, sans condition de description.",
            "Une proposition conditionnée et une proposition de fait n'ont pas la même modalité : il manque à leur opposition une des conditions de la contradiction.",
            "Donc R2 ne contredit pas R1.",
          ],
        },
        {
          b: "rem",
          t: "Cette reconstruction suit le résumé de Ṭāshköprüzāde ; son détail technique repose sur la table des contradictoires des modales (chapitre « Les propositions modales »), qu'on ne reprend pas ici.",
        },
        {
          b: "p",
          t: "**Objection de Jurjānī.** Si le sujet de R2 est pris pour connu (en tant qu'il porte la description « inconnu »), la proposition « soumettre l'inconnu absolu à jugement est possible tant qu'il porte la description d'être absolument inconnu » est elle aussi descriptionnelle. Elle a alors la même modalité que R1, et la contradiction réapparaît. La solution descriptionnelle ne vaut donc que pour le cas A.",
        },
        {
          b: "p",
          t: "**Samarqandī** (*Qisṭās al-afkār*) lit R2 comme descriptionnelle : « tant que l'inconnu absolu reste inconnu absolu, le juger est impossible ». Il montre que la contradictoire de cette proposition se détruit elle-même :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "R2 est vraie si et seulement si sa contradictoire est fausse.",
            "En lecture descriptionnelle, la contradictoire est : « tant qu'il reste inconnu absolu, le juger est possible ».",
            "Elle contredit la définition même de l'inconnu absolu : ce qui est inconnu en tant qu'inconnu ne peut être jugé.",
            "Elle est donc fausse, donc R2 est vraie, donc R1, qui lui est équivalente, l'est aussi. Le sujet est pris pour inconnu : plus d'auto-référence.",
          ],
        },
        {
          b: "rem",
          t: "L'article de Kuşlu formule de façon confuse la troisième étape ; on a reconstruit le raisonnement minimal. La critique de Ṣadr al-Sharīʿa (carte « La critique de Ṣadr al-Sharīʿa », plus haut) en marque la limite : l'argument est une contre-objection. Ṭāshköprüzāde ajoute que cette réponse, comme la première, ne prouve pas que R1 est vraie : elles montrent seulement que l'équivalence de R1 et de R2 n'est pas assurée, ce que l'objecteur soutient déjà.",
        },
        {
          b: "h",
          t: "Réponses 4 et 5 : concept et référents, prédicat et prédication, lecture syntaxique",
        },
        {
          b: "p",
          t: "**Abharī et Ṭūsī** distinguent le **référent** d'un terme (*madlūl*) de son **contenu**, c'est-à-dire de sa signification (*ittiṣāf*). Pour Ṭūsī (*Taʿdīl al-miʿyār fī naqd Tanzīl al-afkār*), l'impossibilité de juger vaut des référents, non du concept qu'on tient en mains : le concept « inconnu absolu » est un objet de pensée, un particulier mental. Lameer y voit un premier pas vers une hiérarchie de niveaux de lecture, rapprochable de celle de Tarski, ce qui reste un rapprochement d'interprète.",
        },
        {
          b: "p",
          t: "**Quṭb al-Dīn al-Rāzī** emploie le même découpage avec deux « états » de l'inconnu absolu : son état d'inconnaissance, et son état de connaissance en tant qu'inconnu. Les deux états sont des états connus ; l'impossibilité de juger vient de l'ignorance absolue, la possibilité de juger vient de ce que cet état d'inconnaissance est lui-même sujet de jugement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« L'inconnu absolu » pris comme **universel** (le concept, l'inconnu au sens plein) : on ne peut le juger comme tel.",
            "« L'inconnu absolu » pris comme **particulier** (le concept considéré comme un objet de pensée singulier, dont on connaît au moins qu'il est inconnaissable) : on peut le juger.",
            "Les sujets diffèrent : la condition d'opposition « même sujet » manque, et « l'inconnu absolu ne peut être jugé » coexiste avec « certains inconnus sont jugés ».",
          ],
        },
        {
          b: "rem",
          t: "On rapproche cette solution de la distinction entre **usage** et **mention** (le concept pris comme objet, par opposition à ce qu'il désigne) : voir le chapitre « Tarski et la hiérarchie des langages » de cette logique.",
        },
        {
          b: "p",
          t: "D'autres distinguent le **prédicat** (l'impossibilité de juger) de la **prédication** (l'acte d'attribuer ce prédicat à un sujet) : la modalité de l'impossibilité est celle du prédicat, celle de la possibilité de juger est celle de la prédication, et ce sont deux choses différentes ; sous deux aspects, il n'y a pas d'incohérence. Ṭāshköprüzāde objecte que, si l'on juge que « l'inconnu absolu est connu en tant qu'inconnu », on rend l'inconnu absolu connu et l'auto-référence revient.",
        },
        {
          b: "def",
          titre: "la réponse syntaxique",
          t: [
            "Quṭb al-Dīn al-Rāzī (*Lawāmiʿ al-asrār*) récrit R2 : « **juger de l'inconnu absolu est impossible** ». Le sujet n'est plus « inconnu absolu » mais le syntagme « juger de l'inconnu absolu », et l'impossibilité n'est plus une modalité mais un prédicat. Plus de contradiction avec R1 : les termes diffèrent. La syntaxe est celle de « être associé à Dieu est impossible » ou de « la coexistence de deux contradictoires est inconcevable » (Jurjānī).",
            "Quṭb et Ṭāshköprüzāde la jugent seulement **verbale** : ces phrases jugent de la possibilité d'un acte, la modalité y porte sur l'acte, alors que, dans R1 comme dans R2, elle doit appartenir au sujet ; on la déplace du sujet au prédicat. Ṭāshköprüzāde y voit non une solution, mais l'aveu de la puissance et de l'insolubilité du paradoxe. Lameer l'attribue à Ḥillī, qui ne la rapporte qu'avec réserve.",
          ],
        },
        {
          b: "h",
          t: "Réponse 6 : le nafs al-amr et la supposition",
        },
        {
          b: "def",
          titre: "nafs al-amr",
          t: [
            "Le **nafs al-amr** est la chose telle qu'elle est **en elle-même** (*nafs al-shayʾ fī ḥadd dhātihi*) : son existence ne dépend ni de la considération ni de la supposition de quiconque. Selon le *Kashshāf* de Tahānawī, ce dont l'existence ne repose pas sur une supposition fictionnelle (*farḍ ikhtirāʿī*) peut être dit dans le *nafs al-amr* ; ce qui n'existe dans l'esprit que par fiction n'y est pas.",
            "Il comprend **tout** l'extérieur et une partie seulement du mental (ce que l'esprit n'invente pas par fiction). Il est donc plus général que l'existence extérieure, absolument, et que l'existence mentale seulement de façon relative (*min wajh*) : chacune a des cas que l'autre n'a pas. Pour Ṭāshköprüzāde, il recouvre la science divine, la science humaine et les objets externes qui leur sont soumis ; « correspondre au *nafs al-amr* » ne se dit que de la connaissance humaine, car il n'est pas en notre pouvoir de vérifier la correspondance au savoir divin.",
            "Chez Jurjānī et ses héritiers, le *nafs al-amr* devient l'un des termes les plus importants des XVᵉ et XVIᵉ siècles, utilisé en mathématiques comme en logique (voir les études d'İ. Fazlıoğlu, en fin de chapitre).",
          ],
        },
        {
          b: "piege",
          titre: "le nafs al-amr n'est pas « plus large que le mental »",
          t: "Une supposition purement fictive est dans l'esprit sans être dans le *nafs al-amr* ; une chose extérieure que personne ne pense est dans le *nafs al-amr* sans être dans l'esprit. Les deux notions ne se recouvrent que partiellement. Pour la théorie de la vérité qui s'appuie sur le *nafs al-amr*, voir le chapitre « Le vrai et le réel dans la tradition islamique » de la logique « Vérifacteurs : ce qui rend vrai ».",
        },
        {
          b: "p",
          t: "La réponse que Quṭb al-Dīn al-Rāzī tient pour définitive (la cinquième de son *Sharḥ al-Maṭāliʿ*) distingue ce qui est dans le *nafs al-amr* de la supposition mentale. Jurjānī l'explique ainsi : en disant « l'inconnu absolu est tel », l'esprit s'oriente vers les individus de ce contenu, les considère comme existants, donc comme connus dans le *nafs al-amr*, et les juge en tant que connus ; la négation du jugement porte sur la supposition de leur caractère d'inconnu absolu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans le *nafs al-amr*, les individus que « inconnu absolu » désignerait sont connus, au moins par cette caractéristique.",
            "Dans la supposition de l'esprit, on les pose comme inconnus.",
            "Le jugement « on peut juger de l'inconnu » porte sur le premier niveau ; « on ne peut pas juger de l'inconnu absolu » sur le second.",
            "Deux niveaux : pas de contradiction.",
          ],
        },
        {
          b: "p",
          t: "**Critique de Ṭāshköprüzāde**, point de départ de sa propre solution :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour que l'inconnu absolu soit connu dans le *nafs al-amr*, il faut une caractéristique de sa substance qu'on puisse y énoncer.",
            "Si c'est une autre caractéristique que « être inconnu », il devient un connu et l'on retombe dans l'auto-référence.",
            "Si c'est « être absolument inconnu » lui-même, cette caractéristique n'est qu'une supposition de l'esprit, qui ne rend pas la chose connue dans le *nafs al-amr* ; et si l'implicant (*malzūm*) est suppositif, l'impliqué (*lāzim*) l'est aussi.",
            "L'inconnu absolu ne peut donc jamais être un connu dans le *nafs al-amr* : la solution rend connu ce qu'elle voulait laisser inconnu.",
          ],
        },
        {
          b: "h",
          t: "Réponse 7 : la réponse « la plus facile » (Jurjānī)",
        },
        {
          b: "p",
          t: "R1 signifie en réalité qu'une sorte de conception est nécessaire chez **celui qui juge** ; R2 dit donc que personne ne peut concevoir l'inconnu absolu : ce qui est inconnu d'un individu ne peut être jugé par lui. Ṭāshköprüzāde la rejette parce qu'elle **particularise** un concept universel : « inconnu absolu » et « connaissable sous un aspect » sont des concepts universels, qui ne dépendent pas de l'esprit d'un individu.",
        },
        {
          b: "h",
          t: "Réponse 8 : les états du jugement (Ṣadr al-Sharīʿa)",
        },
        {
          b: "p",
          t: "Ṣadr al-Sharīʿa (*Taʿdīl al-ʿulūm*) modifie la solution de Samarqandī par deux notions : l'**état du jugement** (*ḥāl al-ḥukm*) et l'**état de la considération du jugement** (*ḥāl iʿtibār al-ḥukm*). Exemples : « Léa est maintenant éditrice » (on juge et on considère au même moment : les deux états coïncident) et « Léa sera éditrice demain » (on juge maintenant, la considération est demain). Selon Ṭāshköprüzāde, l'état du jugement est le moment de l'assentiment ; l'état de la considération est ce que l'assentiment implique : l'unicité du sujet et du prédicat dans le monde externe ou le *nafs al-amr*, leur coexistence, la relation de l'un à l'autre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Au niveau de la considération du jugement, juger du sujet n'exige pas qu'il existe : on peut y tenir l'inconnu pour inconnu.",
            "Au niveau de l'état du jugement, le sujet est connu dès lors qu'on affirme.",
            "R2 est vraie regardée au niveau de la considération (« tant qu'il reste inconnu, on n'en peut juger »), et son jugement est porté à l'état du jugement, où son sujet est connu : on juge maintenant, avec vérité, l'impossibilité de juger de l'inconnu tant qu'il reste inconnu.",
            "Ni auto-référence (l'inconnu reste inconnu à la considération), ni contradiction (il est connu à l'état du jugement).",
          ],
        },
        {
          b: "p",
          t: "Ṭāshköprüzāde refuse la seconde variante de Ṣadr al-Sharīʿa, qui tient l'inconnu absolu pour connu : il ne devient connu ni par la nécessité de sa substance ni par un autre point de vue ; il ne l'est que par son caractère d'être absolument inconnu, qui ne lui appartient pas dans le *nafs al-amr*. Même si ce caractère était soumis à la connaissance, ce ne serait que comme supposition : une chose est connue par une caractéristique énonçable dans le *nafs al-amr*, non par une supposition de l'esprit, et aucune telle caractéristique n'existe pour l'inconnu absolu.",
        },
        {
          b: "h",
          t: "Ṭāshköprüzāde (1495-1561)",
        },
        {
          b: "histoire",
          titre: "Ṭāshköprüzāde (Aḥmad Afandī), *Fatḥ al-amr al-mughlaq*",
          t: "Issu d'une famille de savants ottomans, Ṭāshköprüzāde dit, dans son recueil de biographies *al-Shaqāʾiq al-Nuʿmāniyya*, avoir lu le *Maṭāliʿ* d'Urmawī, le commentaire de Quṭb al-Dīn al-Rāzī et la glose de Jurjānī. Dans son encyclopédie des sciences, *Miftāḥ al-saʿāda wa miṣbāḥ al-siyāda*, il cite Khūnajī et Urmawī juste après Avicenne et recommande, pour atteindre le sommet de la logique, le *Taʿdīl* de Ṣadr al-Sharīʿa, qui éclaircit les problèmes qui avaient perplexé les prédécesseurs. Son traité *Fatḥ al-amr al-mughlaq* (« ouvrir la chose fermée ») est bref, d'environ cinq folios : une préface qui formule le paradoxe, une première partie qui critique les huit réponses précédentes, une seconde qui donne la sienne. Il commence par Khūnajī et Urmawī sans nommer Rāzī, probablement parce que celui-ci n'avait pas répondu dans le *Mulakhkhaṣ*. Pour l'étude de Kuşlu, sa solution est l'aboutissement de la tradition.",
        },
        {
          b: "p",
          t: "Son point de départ : l'inconnu absolu **n'existe ni dans l'esprit ni dans le monde extérieur** au sens du *nafs al-amr* ; c'est une **supposition fictive**. Pour voir ce que cela veut dire, il faut distinguer deux sortes de suppositions et deux sortes de concepts universels.",
        },
        {
          b: "def",
          titre: "supposition par abstraction et supposition par fiction",
          t: [
            "La **supposition par abstraction** (*farḍ intizāʿī*) fait passer à l'acte une potentialité que la chose possède réellement : supposer qu'une sphère qui tourne autour de son axe a deux points immobiles, c'est expliciter ce qui est dans la sphère même (la chose réelle est telle que l'occurrence correspond à la supposition).",
            "La **supposition par fiction** (*farḍ ikhtirāʿī*), selon le *Kashshāf* de Tahānawī, « fictionnalise » une potentialité jamais présente dans la chose, puis la traite comme si elle l'était (l'occurrence diffère de la supposition). L'inconnu absolu s'obtient ainsi, à partir de la notion « connu sous un aspect ».",
          ],
        },
        {
          b: "def",
          titre: "universaux suppositifs (kulliyyāt farḍiyya)",
          t: "L'esprit forme des concepts universels de deux façons : en les abstrayant du monde externe (« animal »), ou en les tirant de son propre fond, sans s'appuyer sur lui (« l'impossible », obtenu en niant le nécessaire), et il peut même en faire des suppositions complètement fictives (Ṭāshköprüzāde, *Qawāʿid al-ḥamliyyāt*). Les seconds sont des **universaux suppositifs** : des concepts sans individus dans le *nafs al-amr*, comme l'impossible et l'inconnu absolu. À ne pas confondre avec les cinq universaux (*al-kulliyyāt al-khams* : genre, espèce, différence, propre, accident) : les deux expressions sont homonymes en français (voir le chapitre « Les cinq universaux » de la logique du manṭiq).",
        },
        {
          b: "p",
          t: "**Comment naît le concept d'inconnu absolu.** Il n'existe dans le *nafs al-amr* en aucun sens, ni comme externe ni comme mental essentiel : entre « absolument inconnu » et « connu sous un aspect », il y a **opposition** (*mukhālafa*), non correspondance (*muṭābaqa*). Le concept ne peut donc pas être abstrait d'une essence existante ; il découle, comme l'impossible découle de la négation du nécessaire, de sa contradiction avec l'état de connaissance sous un aspect (*al-maʿlūmiyya bi-iʿtibārin mā*). Ce n'est pas un concept abstrait de choses réelles, mais un concept fictif.",
        },
        {
          b: "p",
          t: "**En quel sens est-il universel ?** Un concept est universel s'il peut se dire d'une multiplicité. Pour les universaux fictifs, il suffit que cette multiplicité soit **supposable** : on peut supposer plusieurs inconnus absolus sans qu'il en existe aucun, pas même dans le *nafs al-amr*.",
        },
        {
          b: "p",
          t: "**Pourquoi de tels concepts ne sont pas des prédicats comme les autres.** Les suppositions universelles impliquent la coexistence de deux opposés par leur signification (non par leur essence) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Être prédicat d'une chose, c'est que le sens du prédicat soit vrai de cette chose dans le *nafs al-amr*.",
            "« Non-chose » (ou « inconnu absolu ») est, par sa signification, opposé à ce qu'il caractérise (chose, connu).",
            "Un sujet dont on dit « il est non-chose » serait à la fois chose (pour être un sujet) et non-chose : contradiction.",
            "Ces concepts ne peuvent donc pas être prédicats au sens plein ; d'où la fixation du prédicat par association, ci-dessous.",
          ],
        },
        {
          b: "def",
          titre: "fixation du sujet (ʿaqd al-waḍʿ)",
          t: "Fixer le sujet de « l'inconnu absolu ne peut être jugé », c'est caractériser ses prétendus individus par le nom « inconnu absolu » (Tahānawī). Dans le *nafs al-amr*, c'est impossible : des individus caractérisés par un nom seraient par là même connus. La caractérisation n'existe donc que dans l'esprit, par fiction : le sujet est supposé, et son caractère l'est aussi (le référent et la signification sont tous deux suppositifs).",
        },
        {
          b: "def",
          titre: "fixation du prédicat (ʿaqd al-ḥaml)",
          t: [
            "La fixation du prédicat est la manière dont la substance du sujet est caractérisée par l'attribut. Fixation du sujet et fixation du prédicat sont les deux objets auxquels s'attache le sens de la proposition. Elle peut se faire de deux façons.",
            "Par **unification** (*ittiḥād*) : le sens du prédicat est unifié à ce qu'il valide précisément dans le *nafs al-amr*. La réalisation du sujet est nécessaire à l'état du jugement, pour une affirmation comme pour une négation, et à l'état de la considération surtout pour l'affirmation. La proposition est catégorique par la forme et par le sens.",
            "Par **association** (*taʿlīq*) : le sens du prédicat est conditionné à la vérité de l'appellation supposée : « si ce nom est vrai de $x$, alors ce prédicat est vrai de $x$ ». La réalisation du sujet n'est nécessaire ni à l'état du jugement (le jugement porte sur un sujet supposé), ni à l'état de la considération (sinon il n'y aurait pas d'inconnu absolu). La proposition est catégorique par la forme et **conditionnelle par le sens**.",
          ],
        },
        {
          b: "formule",
          f: "∀x(Ax → ¬Jx)",
          l: "po",
          legende: "La lecture « par association » de R2 : $A$ = « x est dit inconnu absolu », $J$ = « x est jugé par unification ». Aucune existence de $x$ n'est requise : un universel conditionnel est vrai même si rien ne satisfait $Ax$. La lecture par unification poserait en plus ∃x Ax.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'inconnu absolu n'est dans le *nafs al-amr* ni comme externe ni comme mental essentiel : c'est une supposition fictive.",
            "Un jugement par unification exige que le sujet existe et soit connu ; un jugement par association n'exige rien de tel (« si un nom s'applique à $x$, tel prédicat s'applique à $x$ »).",
            "R2, affirmative en forme, doit être prise comme négative : « il n'est pas possible de soumettre l'inconnu absolu à un jugement **par unification** ». Ṭāshköprüzāde choisit le cas A (le sujet est inconnu).",
            "Cette phrase est elle-même un jugement par association : elle ne suppose aucun inconnu connu. L'impossibilité d'être jugé par unification n'interdit pas le jugement par association de cette impossibilité.",
            "R2 est donc vraie sans que son sujet soit connu, sans contredire R1 (qui vise les jugements par unification) et sans s'appliquer à elle-même.",
          ],
        },
        {
          b: "p",
          t: "La conclusion : R2, affirmative en forme, est une **conditionnelle quant au sens**. Elle dit que, s'il y avait un inconnu absolu, on ne pourrait le juger : elle n'a pas besoin que son sujet soit connu, ni qu'il existe. Le dilemme tombe, sans changer le sujet, le prédicat, la lecture ni la modalité : par une simple distinction sémantique.",
        },
        {
          b: "rem",
          titre: "ce qui la distingue",
          t: "Ṣadr al-Sharīʿa et Jurjānī avaient déjà recouru à la supposition et aux états du jugement, mais ils gardaient l'inconnu absolu comme un connu sous un aspect. Ṭāshköprüzāde le **sort du nafs al-amr** : il n'est ni externe ni mental essentiel, seulement une supposition fictive, et la vérité de R2 s'explique par la fixation du prédicat par association. La « simple supposition » ne le satisfaisait pas, parce qu'elle ne permettait pas d'échapper à l'état de connaissance lui-même.",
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
            "Les solutions distinguent des lectures (essentielle/externe, substantielle/descriptionnelle), des niveaux (concept/référents, *nafs al-amr*/supposition, état du jugement) ; Ṭāshköprüzāde fait de R2 une conditionnelle quant au sens, sans existence du sujet. Toute solution choisit de prendre le sujet de R2 pour inconnu (cas A) ou pour connu (cas B).",
            "Ce sont des solutions de **distinction** : elles ne touchent ni à la logique classique ni à la bivalence.",
          ],
        },
      ],
    },
    {
      id: "genealogie",
      titre: "Généalogie des réponses et pour aller plus loin",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Lectures essentielle et externe", t: "Khūnajī et Urmawī, d'après Rāzī : on fait sauter la condition de **lecture**." },
            { titre: "Lecture descriptionnelle", t: "Samarqandī, puis Ṣadr al-Sharīʿa : on fait sauter la condition de **modalité**." },
            { titre: "Concept et référents, signification", t: "Abharī, Ṭūsī : on change le **sujet** dont on parle. Leur structure est un peu différente des autres." },
            { titre: "Nafs al-amr et supposition", t: "Jurjānī, Quṭb : on sépare ce qui est connu en soi de ce qui est supposé." },
            { titre: "États du jugement", t: "Ṣadr al-Sharīʿa : on sépare le moment où l'on juge de ce que le jugement implique." },
            { titre: "Fixation du sujet et du prédicat", t: "Ṭāshköprüzāde, qui critique toutes les autres : une distinction sémantique suffit, sans toucher ni au sujet, ni au prédicat, ni à la lecture, ni à la modalité." },
          ],
        },
        {
          b: "rem",
          t: "Le fil conducteur : à chaque étape, on identifie la condition d'opposition qu'on fait sauter. Khūnajī et Urmawī, héritiers de Rāzī, ouvrent la voie ; Quṭb al-Dīn al-Rāzī la prolonge dans son commentaire du *Maṭāliʿ* ; les solutions se précisent jusqu'à Ṭāshköprüzāde, que la glose de Jurjānī et la critique de la réponse de Khūnajī ont nourri.",
        },
        {
          b: "h",
          t: "Pour aller plus loin",
        },
        {
          b: "liste",
          items: [
            "Joep Lameer, « *Ghayr al-maʿlūm yamtaniʿ al-ḥukm ʿalayhi* » (« l'inconnu ne peut être jugé »), une anthologie exploratoire d'un faux paradoxe dans la philosophie islamique médiévale, *Oriens* 42/3-4 (2014), p. 397-453 : l'étude de référence.",
            "Harun Kuşlu, étude sur le paradoxe de l'inconnu absolu, *Nazariyat* 6/1 (2020).",
            "Tony Street, article « Arabic and Islamic Philosophy of Language and Logic », *Stanford Encyclopedia of Philosophy*, § 2.3.2.",
            "Yaşar Aydınlı, sur le paradoxe de Ménon chez Fārābī et Avicenne (2009).",
            "Quṭb al-Dīn al-Rāzī, *Sharḥ al-Maṭāliʿ* (éd. al-Saʿīdī) ; Ṭāshköprüzāde, *Fatḥ al-amr al-mughlaq fī masʾalat al-majhūl al-muṭlaq*, éd. Kepekçi, Özturan et Kuşlu (2017).",
            "İhsan Fazlıoğlu, deux études sur la théorie du *nafs al-amr* chez Jurjānī (2014, 2015).",
          ],
        },
        {
          b: "rem",
          t: "L'adjectif « faux » de Lameer signifie que la tradition conteste que ce soit un véritable paradoxe, non qu'il soit sans intérêt.",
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
      id: "c34", niveau: 1, notions: ["esclave"], type: "qcm",
      question: "Dans le *Mirqāt*, comment répond-on à la difficulté : « si l'on atteint l'inconnu, comment saurait-on que c'est bien lui ? »",
      options: [
        { t: "La chose cherchée est connue sous un aspect et inconnue sous un autre : on la reconnaît par l'aspect connu.", juste: true, pourquoi: "C'est le cas de l'esclave en fuite : on connaît sa personne, on ignore où il est, et l'on reconnaît en le rencontrant ce que l'on savait de lui." },
        { t: "Apprendre, c'est se souvenir de ce que l'âme a vu avant la naissance.", pourquoi: "C'est la réminiscence de Platon, non la réponse du *Mirqāt*." },
        { t: "La chose cherchée est entièrement inconnue, et on la reconnaît par chance.", pourquoi: "Ce serait la première branche du dilemme : l'ignorance demeure et la reconnaissance est impossible." },
        { t: "La chose cherchée est déjà entièrement connue.", pourquoi: "Ce serait la seconde branche du dilemme : la connaissance préexiste et il n'y a plus rien à obtenir." },
      ],
    },
    {
      id: "c35", niveau: 1, notions: ["esclave"], type: "vraifaux",
      affirmation: "Dans l'exemple de l'esclave en fuite, ce que l'on ignore est la personne même de l'esclave.",
      juste: false,
      pourquoi: "Faux : on connaît sa personne (son visage, sa silhouette) et l'on ignore seulement où il est. C'est ce savoir partiel qui permet à la fois de chercher et de reconnaître.",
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
      id: "c36", niveau: 2, notions: ["retournement"], type: "qcm",
      question: "Quelle nouvelle difficulté Rāzī tire-t-il de la distinction entre conception et assentiment ?",
      options: [
        { t: "Si tout jugement exige un sujet déjà conçu, on ne peut juger de ce qui n'est conçu d'aucune façon, ce que l'on fait pourtant en le disant.", juste: true, pourquoi: "L'outil qui servait à dissoudre le Ménon engendre ainsi un paradoxe sur l'inconnu absolu." },
        { t: "On ne peut jamais concevoir quoi que ce soit.", pourquoi: "R1 n'interdit pas de concevoir : elle exige que la conception précède le jugement." },
        { t: "L'assentiment ne dépend d'aucune conception.", pourquoi: "C'est l'inverse de R1, qui lie l'assentiment à la conception de ses trois composantes." },
        { t: "La conception est toujours fausse.", pourquoi: "La conception n'est ni vraie ni fausse : elle précède le jugement, seul porteur de vérité." },
      ],
    },
    {
      id: "c37", niveau: 2, notions: ["retournement"], type: "vraifaux",
      affirmation: "La question que pose Rāzī est la même que celle de Platon : peut-on apprendre ?",
      juste: false,
      pourquoi: "Faux. Chez Platon, la question est celle de l'apprentissage ; chez Rāzī et ses héritiers, c'est celle de la structure du savoir : comment juger de ce qui n'est conçu d'aucune façon, si tout jugement exige un sujet conçu ?",
    },
    {
      id: "c38", niveau: 2, notions: ["contradictoire"], type: "qcm",
      question: "R2 s'écrit « nul inconnu n'est jugé ». Quelle est sa contradictoire ?",
      options: [
        { t: "Quelque inconnu est jugé.", juste: true, pourquoi: "La contradictoire d'une universelle négative est la particulière affirmative. R2 la réalise elle-même, puisqu'elle juge l'inconnu absolu." },
        { t: "Tout inconnu est jugé.", pourquoi: "C'est le contraire de R2 : les deux ne peuvent être vraies ensemble, mais peuvent être fausses ensemble." },
        { t: "Tout jugé est connu.", pourquoi: "C'est R1, qui équivaut à R2 (contraposée)." },
        { t: "Quelque connu n'est pas jugé.", pourquoi: "Cette proposition est compatible avec R2 : elle n'en nie rien." },
      ],
    },
    {
      id: "c39", niveau: 2, notions: ["auteurs"], type: "qcm",
      question: "Qui pose le paradoxe de l'inconnu absolu sans y répondre ?",
      options: [
        { t: "Fakhr al-Dīn al-Rāzī (m. 606/1210), dans le *Mulakhkhaṣ*.", juste: true, pourquoi: "Il tient R1 pour nécessaire et ne retient pas le doute porté sur les propositions nécessaires." },
        { t: "Khūnajī (m. 646/1249).", pourquoi: "Il donne, avec Urmawī, la première solution (lectures essentielle et externe)." },
        { t: "Jurjānī (m. 816/1413).", pourquoi: "Il glose le *Maṭāliʿ*, critique les solutions précédentes et propose la réponse « la plus facile »." },
        { t: "Ṭāshköprüzāde (m. 968/1561).", pourquoi: "Il écrit le dernier traité de la querelle, avec sa propre solution." },
      ],
    },
    {
      id: "c40", niveau: 2, notions: ["huit-reponses"], type: "nombre",
      question: "Combien de réponses antérieures à la sienne Ṭāshköprüzāde examine-t-il dans son traité ?",
      reponse: 8,
      pourquoi: "Cinq se trouvent dans le commentaire du *Maṭāliʿ* par Quṭb al-Dīn al-Rāzī ; il y ajoute celle de Samarqandī, la réponse « la plus facile » de Jurjānī et celle de Ṣadr al-Sharīʿa : 5 + 3 = 8.",
    },
    {
      id: "c41", niveau: 2, notions: ["boite-outils"], type: "qcm",
      question: "Quel outil distingue l'impossibilité de juger de l'acte d'attribuer ce prédicat à un sujet ?",
      options: [
        { t: "Prédicat et prédication.", juste: true, pourquoi: "La modalité de l'impossibilité est celle du prédicat, celle de la possibilité de juger est celle de la prédication." },
        { t: "Lecture essentielle et lecture externe.", pourquoi: "Cette distinction porte sur l'étendue de la proposition (tout ce qui serait sujet, ou ce qui existe)." },
        { t: "État du jugement et état de la considération.", pourquoi: "Cette distinction porte sur le moment ou le niveau où l'on juge (Ṣadr al-Sharīʿa)." },
        { t: "Lecture substantielle et lecture descriptionnelle.", pourquoi: "Cette distinction porte sur la durée de la nécessité : tant que la substance existe, ou tant que la description tient." },
      ],
    },
    {
      id: "c42", niveau: 2, notions: ["boite-outils"], type: "vraifaux",
      affirmation: "Chaque outil de la boîte à outils vise à montrer qu'une condition de la contradiction n'est pas remplie.",
      juste: true,
      pourquoi: "Vrai : toutes les solutions reposent sur la même règle de méthode, qui est de montrer qu'une condition d'opposition manque (même sujet, même prédicat, même lecture, même modalité).",
    },
    {
      id: "c43", niveau: 2, notions: ["reconstruction"], type: "validite",
      premisses: ["a → b", "¬b"], conclusion: "¬a",
      consigne: "$a$ = « juger exige un sujet connu sous un aspect » (R1), $b$ = « l'inconnu absolu ne peut être jugé » (R2). Le raisonnement que Khūnajī et Urmawī veulent désamorcer est-il valide ?",
      explication: "Valide : c'est un modus tollens. Si $a$ était vraie, $b$ le serait, et $b$ est fausse. La réponse des deux auteurs porte donc sur la prémisse $a → b$, non sur la forme.",
    },
    {
      id: "c44", niveau: 2, notions: ["reconstruction"], type: "validite",
      premisses: ["a → b", "¬a"], conclusion: "¬b",
      consigne: "Avec les mêmes lettres, de « si R1 alors R2 » et « R1 est fausse », peut-on conclure que R2 est fausse ?",
      explication: "Invalide : avec $a$ faux et $b$ vrai, les deux prémisses sont vraies et la conclusion fausse. C'est la négation de l'antécédent. On ne peut inférer la fausseté du conséquent de celle de l'antécédent.",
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
      id: "c45", niveau: 3, notions: ["options-ab"], type: "qcm",
      question: "Dans quel cas du dilemme Khūnajī et Urmawī écartent-ils la difficulté ?",
      options: [
        { t: "Dans le cas A : le sujet de R2 est pris pour inconnu ; la lecture essentielle permet de le faire sans contradiction avec R1.", juste: true, pourquoi: "R2, lue en essentielle, porte sur une essence qu'on prend comme inconnue sans la rendre connue : pas d'auto-référence, et pas d'opposition avec R1, lue autrement." },
        { t: "Dans le cas B : le sujet de R2 est pris pour connu.", pourquoi: "Leur lecture n'exige pas que le sujet soit connu." },
        { t: "Dans les deux cas à la fois.", pourquoi: "Ils ne se placent que dans le cas A." },
        { t: "Dans aucun : ils nient la règle R1.", pourquoi: "Ils la conservent, en distinguant les lectures." },
      ],
    },
    {
      id: "c46", niveau: 3, notions: ["options-ab"], type: "qcm",
      question: "Si l'on prend le sujet de R2 pour connu (cas B), que reste-t-il à montrer ?",
      options: [
        { t: "Que R2 ne se nie pas elle-même : l'auto-référence reste à écarter.", juste: true, pourquoi: "R2 ne contredit plus R1, mais elle dirait alors de l'inconnu, qui est connu, qu'on ne peut le juger." },
        { t: "Que R2 ne contredit pas R1.", pourquoi: "C'est ce qui reste à montrer dans le cas A, non dans le cas B." },
        { t: "Que R1 est fausse.", pourquoi: "Aucune solution traditionnelle ne soutient cela." },
        { t: "Rien : le cas B résout tout.", pourquoi: "Il résout la contradiction avec R1, pas l'auto-référence." },
      ],
    },
    {
      id: "c47", niveau: 3, notions: ["contradictoire"], type: "vraifaux",
      affirmation: "« Tout inconnu est jugé » est la contradictoire de R2, « nul inconnu n'est jugé ».",
      juste: false,
      pourquoi: "Faux : c'est son contraire. Les deux ne peuvent être vraies ensemble, mais peuvent être fausses ensemble (certains inconnus seulement sont jugés). La contradictoire est « quelque inconnu est jugé ».",
    },
    {
      id: "c48", niveau: 3, notions: ["renversement"], type: "qcm",
      question: "Dans un monde où tous les triangles qui existent sont rectangles, « tout triangle est rectangle » est…",
      options: [
        { t: "Vraie en lecture externe, fausse en lecture essentielle.", juste: true, pourquoi: "Les triangles existants sont rectangles ; mais ce qui serait triangle (un triangle équilatéral, par exemple) ne serait pas rectangle." },
        { t: "Vraie dans les deux lectures.", pourquoi: "En essentielle, elle porte sur tout ce qui serait triangle, y compris des triangles non rectangles." },
        { t: "Fausse dans les deux lectures.", pourquoi: "En externe, elle ne porte que sur les triangles qui existent, tous rectangles." },
        { t: "Fausse en lecture externe, vraie en lecture essentielle.", pourquoi: "C'est l'inverse de ce qui se passe ici." },
      ],
    },
    {
      id: "c49", niveau: 3, notions: ["renversement"], type: "qcm",
      question: "Dans un monde où le seul objet coloré est noir, « toute couleur est noire » est…",
      options: [
        { t: "Vraie en lecture externe, fausse en lecture essentielle.", juste: true, pourquoi: "La seule couleur qui existe est noire ; mais une couleur qui serait rouge ne serait pas noire." },
        { t: "Vraie en lecture essentielle, fausse en lecture externe.", pourquoi: "C'est le cas de « tout blanc est une couleur », qui garde sa vérité essentielle sans blanc existant." },
        { t: "Vraie dans les deux lectures.", pourquoi: "Toute couleur possible n'est pas noire." },
        { t: "Fausse dans les deux lectures.", pourquoi: "En lecture externe, elle est vraie." },
      ],
    },
    {
      id: "c50", niveau: 3, notions: ["critiques-ek"], type: "vraifaux",
      affirmation: "Si $p$ est fausse et $q$ est fausse, alors $p → q$ est vraie.",
      juste: true,
      pourquoi: "Vrai : une implication est fausse seulement quand l'antécédent est vrai et le conséquent faux. Cela montre que deux propositions fausses (R1 et R2 prises dans une lecture donnée) peuvent s'impliquer : l'objection de Jurjānī.",
    },
    {
      id: "c51", niveau: 3, notions: ["critiques-ek"], type: "vraifaux",
      affirmation: "« Aucun phénix ne vole » est fausse en lecture externe faute de phénix.",
      juste: false,
      pourquoi: "Faux : une négative universelle est vraie même si son sujet n'existe pas (aucun phénix n'existe, donc aucun ne vole). C'est l'objection de Samarqandī : R2, négative, reste vraie en lecture externe.",
    },
    {
      id: "c52", niveau: 3, notions: ["descriptionnelle"], type: "qcm",
      question: "« Tout dormeur a les yeux fermés tant qu'il dort » est une proposition…",
      options: [
        { t: "Descriptionnelle : elle vaut tant que le sujet porte sa description (dormir).", juste: true, pourquoi: "Hors du sommeil, le dormeur n'a plus de raison d'avoir les yeux fermés : la proposition cesse de s'appliquer avec la description." },
        { t: "Substantielle : elle vaut tant que l'essence du sujet existe.", pourquoi: "Un dormeur éveillé existe toujours ; la proposition ne le concerne alors plus." },
        { t: "Essentielle au sens de Khūnajī.", pourquoi: "« Essentielle » s'oppose à « externe » (lecture sur ce qui serait sujet), non à « descriptionnelle »." },
        { t: "Une négative sans sujet.", pourquoi: "Elle est affirmative et a un sujet." },
      ],
    },
    {
      id: "c53", niveau: 3, notions: ["concept-referents"], type: "qcm",
      question: "« L'inconnu absolu est inconnaissable » : dans la solution de Quṭb par les deux états, de quoi parle-t-on ?",
      options: [
        { t: "Du concept pris comme objet de pensée singulier (un particulier mental), non de ses référents.", juste: true, pourquoi: "Le concept universel ne peut être jugé comme tel ; le concept pris comme particulier mental, dont on connaît au moins qu'il est inconnaissable, peut l'être. Les sujets diffèrent : pas de contradiction." },
        { t: "Des choses extérieures inconnues.", pourquoi: "Il n'y en a pas : tout existant extérieur est connu sous un aspect." },
        { t: "Du savoir divin.", pourquoi: "La question porte sur le savoir humain." },
        { t: "De la phrase R2 elle-même et d'aucun concept.", pourquoi: "La solution distingue deux emplois du concept, non la phrase." },
      ],
    },
    {
      id: "c54", niveau: 3, notions: ["syntaxique"], type: "qcm",
      question: "Qu'est-ce qui rend « être associé à Dieu est impossible » semblable à la R2 réécrite par Quṭb (« juger de l'inconnu absolu est impossible ») ?",
      options: [
        { t: "Le sujet est un syntagme verbal, et l'impossibilité y est un prédicat, non une modalité portant sur le sujet.", juste: true, pourquoi: "C'est la syntaxe que la réponse syntaxique donne à R2." },
        { t: "Les deux sont des Menteurs.", pourquoi: "Aucune des deux ne parle de sa propre vérité." },
        { t: "Les deux sont fausses.", pourquoi: "« Être associé à Dieu est impossible » est tenue pour vraie." },
        { t: "Les deux sont des particulières.", pourquoi: "Ce sont des phrases à sujet verbal, sans quantification." },
      ],
    },
    {
      id: "c55", niveau: 3, notions: ["nafs-al-amr"], type: "vraifaux",
      affirmation: "Tout objet mental est dans le *nafs al-amr*.",
      juste: false,
      pourquoi: "Faux : ce qui n'existe dans l'esprit que par supposition fictive (*farḍ ikhtirāʿī*) n'est pas dans le *nafs al-amr*. Il comprend tout l'extérieur et une partie seulement du mental.",
    },
    {
      id: "c56", niveau: 3, notions: ["universaux-suppositifs"], type: "qcm",
      question: "Lequel de ces concepts est un universel suppositif, un concept sans individu dans le *nafs al-amr* ?",
      options: [
        { t: "Cercle carré.", juste: true, pourquoi: "Il est obtenu par la pensée seule, comme l'impossible obtenu en niant le nécessaire, et rien ne lui correspond." },
        { t: "Cheval.", pourquoi: "Il est abstrait d'individus réels." },
        { t: "Triangle rectangle.", pourquoi: "Il a des individus possibles et existants." },
        { t: "Nombre pair.", pourquoi: "Il a des individus (2, 4, 6…), et les vérités arithmétiques sont dans le *nafs al-amr*." },
      ],
    },
    {
      id: "c57", niveau: 3, notions: ["universaux-suppositifs"], type: "vraifaux",
      affirmation: "Les universaux suppositifs (*kulliyyāt farḍiyya*) sont les cinq universaux : genre, espèce, différence, propre, accident.",
      juste: false,
      pourquoi: "Faux : les cinq universaux se disent *al-kulliyyāt al-khams*. Les universaux suppositifs sont des concepts que l'esprit tire de son propre fond, sans individus dans le *nafs al-amr* ; le français les nomme de la même façon, mais ce sont deux notions.",
    },
    {
      id: "c58", niveau: 3, notions: ["supposition-types"], type: "qcm",
      question: "« Les deux points immobiles d'une sphère qui tourne sur son axe » est une supposition…",
      options: [
        { t: "Par abstraction (*farḍ intizāʿī*).", juste: true, pourquoi: "On fait passer à l'acte une potentialité que la sphère possède réellement." },
        { t: "Par fiction (*farḍ ikhtirāʿī*).", pourquoi: "Une supposition par fiction invente une possibilité que la chose n'a pas." },
        { t: "Ni l'une ni l'autre : ce n'est pas une supposition.", pourquoi: "C'en est une : on suppose, en le regardant, ce qui est dans la chose." },
        { t: "Par association (*taʿlīq*).", pourquoi: "L'association concerne la fixation du prédicat, non les sortes de suppositions." },
      ],
    },
    {
      id: "c59", niveau: 3, notions: ["genealogie"], type: "qcm",
      question: "Quel fil conducteur relie toutes les réponses de la tradition ?",
      options: [
        { t: "À chaque étape, on identifie la condition d'opposition qu'on fait sauter (lecture, modalité, sujet, niveau).", juste: true, pourquoi: "C'est la règle de méthode commune à toutes les solutions." },
        { t: "Toutes nient le principe de non-contradiction.", pourquoi: "Aucune ne le fait : ce sont des solutions de distinction." },
        { t: "Toutes rejettent la règle R1.", pourquoi: "Elles la gardent, sauf à la lire autrement." },
        { t: "Toutes adoptent une logique à trois valeurs.", pourquoi: "Elles restent en logique classique." },
      ],
    },
    {
      id: "c60", niveau: 3, notions: ["predicat-prediction"], type: "qcm",
      question: "Dans la réponse par prédicat et prédication, où loge l'impossibilité de juger ?",
      options: [
        { t: "Dans le prédicat : c'est lui qui dit qu'on ne peut juger. La possibilité de juger est dans la prédication.", juste: true, pourquoi: "Les deux modalités concernent deux choses différentes : pas d'incohérence." },
        { t: "Dans la prédication : l'acte d'attribuer est impossible.", pourquoi: "C'est l'inverse : l'acte d'attribuer ce prédicat est possible." },
        { t: "Dans le sujet, toujours.", pourquoi: "Cela change la lecture proposée par cette réponse." },
        { t: "Nulle part : R2 est fausse.", pourquoi: "Cette réponse garde R2 vraie." },
      ],
    },
    {
      id: "c61", niveau: 3, notions: ["razi-dilemme"], type: "qcm",
      question: "Pourquoi Rāzī ne tente-t-il pas de résoudre le paradoxe ?",
      options: [
        { t: "Il tient R1 pour une proposition nécessaire (première évidence), contre laquelle les doutes ne comptent pas.", juste: true, pourquoi: "Selon sa maxime, le doute porté sur les propositions nécessaires n'est pas retenu ; Kātibī confirme qu'il s'en est contenté." },
        { t: "Il ignore le paradoxe.", pourquoi: "Il le pose lui-même." },
        { t: "Il juge R2 fausse et R1 vraie, ce qui règle tout.", pourquoi: "Il ne fait pas ce raisonnement : il refuse de discuter le doute." },
        { t: "Il l'a résolu par les lectures essentielle et externe.", pourquoi: "Cette solution est de Khūnajī et d'Urmawī, après lui." },
      ],
    },
    {
      id: "c86", niveau: 3, notions: ["huit-reponses"], type: "qcm",
      question: "Laquelle de ces réponses est celle de Samarqandī ?",
      options: [
        { t: "Lire R2 comme descriptionnelle et montrer que sa contradictoire se détruit elle-même.", juste: true, pourquoi: "C'est la troisième réponse de la liste de Ṭāshköprüzāde." },
        { t: "Distinguer le concept de ses référents.", pourquoi: "C'est la réponse d'Abharī et de Ṭūsī." },
        { t: "Distinguer l'état du jugement et l'état de la considération du jugement.", pourquoi: "C'est celle de Ṣadr al-Sharīʿa." },
        { t: "Fixer le prédicat par association.", pourquoi: "C'est celle de Ṭāshköprüzāde lui-même." },
      ],
    },
    {
      id: "c87", niveau: 3, notions: ["auteurs"], type: "qcm",
      question: "Quel traité est de Ṭāshköprüzāde ?",
      options: [
        { t: "*Fatḥ al-amr al-mughlaq fī masʾalat al-majhūl al-muṭlaq*.", juste: true, pourquoi: "Un traité d'environ cinq folios, tout entier consacré à l'inconnu absolu." },
        { t: "*Qisṭās al-afkār*.", pourquoi: "C'est l'ouvrage de Samarqandī." },
        { t: "*Taʿdīl al-ʿulūm*.", pourquoi: "C'est l'ouvrage de Ṣadr al-Sharīʿa." },
        { t: "*Kashf al-asrār ʿan ghawāmiḍ al-afkār*.", pourquoi: "C'est l'ouvrage de Khūnajī." },
      ],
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
      id: "c63", niveau: 4, notions: ["critiques-ek"], type: "qcm",
      question: "Quṭb al-Dīn al-Rāzī juge l'objection de Samarqandī (« il n'y a pas d'inconnu dans le monde externe » tient le sujet pour connu) sensée mais sans valeur dans la discussion. Pourquoi ?",
      options: [
        { t: "Parce qu'elle transgresse les règles qui disent ce qu'un opposant peut faire contre une réponse (*qānūn al-tawjīh*).", juste: true, pourquoi: "L'objection est sensée en soi, mais irrecevable dans le cadre de la dispute." },
        { t: "Parce qu'elle est fausse.", pourquoi: "Quṭb la tient pour sensée." },
        { t: "Parce qu'elle a déjà été réfutée par Rāzī.", pourquoi: "Rāzī n'a pas répondu au paradoxe." },
        { t: "Parce qu'elle concerne la lecture descriptionnelle.", pourquoi: "Elle vise la lecture externe." },
      ],
    },
    {
      id: "c64", niveau: 4, notions: ["descriptionnelle"], type: "qcm",
      question: "Pourquoi, dans la solution de Quṭb, la lecture descriptionnelle de R1 ne contredit-elle pas la proposition « de fait » qui lui sert de contradictoire à R2 ?",
      options: [
        { t: "Parce qu'elles n'ont pas la même modalité : la contradiction exige l'unité de sujet, de prédicat, de lecture et de modalité.", juste: true, pourquoi: "Une nécessité conditionnée par la description et une assertion de fait sans condition ne s'opposent pas." },
        { t: "Parce qu'elles n'ont pas le même sujet.", pourquoi: "Le sujet est le même dans cette solution : c'est la modalité qui diffère." },
        { t: "Parce que l'une est fausse et l'autre vraie.", pourquoi: "Ce n'est pas le critère de la contradiction." },
        { t: "Parce que R2 est une tautologie.", pourquoi: "Elle ne l'est pas." },
      ],
    },
    {
      id: "c65", niveau: 4, notions: ["descriptionnelle"], type: "qcm",
      question: "Pourquoi Jurjānī estime-t-il que la solution descriptionnelle ne vaut que si le sujet de R2 est pris pour inconnu ?",
      options: [
        { t: "Si le sujet est pris pour connu en portant la description « inconnu », la proposition devient elle-même descriptionnelle : même modalité que R1, la contradiction revient.", juste: true, pourquoi: "La distinction de modalité disparaît dans le cas B." },
        { t: "Parce que la lecture descriptionnelle n'existe pas chez Avicenne.", pourquoi: "Elle vient d'Avicenne." },
        { t: "Parce que le sujet de R2 n'a pas de description.", pourquoi: "Il en a une : « inconnu absolu »." },
        { t: "Parce que R1 est substantielle.", pourquoi: "Dans cette solution, R1 est lue comme conditionnée." },
      ],
    },
    {
      id: "c66", niveau: 4, notions: ["muarada"], type: "vraifaux",
      affirmation: "Prouver que la conclusion d'un sophisme est fausse suffit à résoudre le sophisme.",
      juste: false,
      pourquoi: "Faux : on établit une contre-objection (*muʿāraḍa*), pas une solution (*ḥall*). Une solution montre pourquoi le raisonnement adverse échoue ; face à un sophisme, la contre-objection n'est pas admise.",
    },
    {
      id: "c67", niveau: 4, notions: ["muarada"], type: "qcm",
      question: "Pourquoi Ṭāshköprüzāde juge-t-il que les réponses de Khūnajī-Urmawī et de Samarqandī laissent R1 sans preuve ?",
      options: [
        { t: "Elles montrent seulement que l'équivalence de R1 et de R2 n'est pas assurée, ce que l'objecteur soutient déjà.", juste: true, pourquoi: "Cela invalide la relation entre les deux propositions, sans établir la vérité de R1." },
        { t: "Elles supposent que R1 est fausse.", pourquoi: "Elles la gardent vraie sans le prouver." },
        { t: "Elles s'appuient sur une logique à trois valeurs.", pourquoi: "Aucune ne le fait." },
        { t: "Elles ne parlent pas de R2.", pourquoi: "Elles parlent de R2, justement." },
      ],
    },
    {
      id: "c68", niveau: 4, notions: ["concept-referents"], type: "qcm",
      question: "Chez Abharī et Ṭūsī, que distinguent les termes *madlūl* et *ittiṣāf* ?",
      options: [
        { t: "Le référent d'un terme (*madlūl*) et son contenu ou sa signification (*ittiṣāf*).", juste: true, pourquoi: "L'impossibilité de juger vaut des référents, non du concept." },
        { t: "Le sujet et le prédicat.", pourquoi: "Ce sont les deux termes de la proposition, non ces notions." },
        { t: "La lecture essentielle et la lecture externe.", pourquoi: "Elles ont d'autres noms (*ḥaqīqī*, *khārijī*)." },
        { t: "L'état du jugement et l'état de sa considération.", pourquoi: "Ce sont *ḥāl al-ḥukm* et *ḥāl iʿtibār al-ḥukm*." },
      ],
    },
    {
      id: "c69", niveau: 4, notions: ["predicat-prediction"], type: "qcm",
      question: "Pourquoi la distinction prédicat/prédication ne suffit-elle pas, selon Ṭāshköprüzāde ?",
      options: [
        { t: "Si l'on juge que « l'inconnu absolu est connu en tant qu'inconnu », on le rend connu : l'auto-référence revient.", juste: true, pourquoi: "La réponse laisse revenir l'auto-référence dès qu'on juge que l'inconnu est connu comme inconnu." },
        { t: "Elle contredit R1.", pourquoi: "Elle la conserve." },
        { t: "Elle n'a pas de sujet.", pourquoi: "Elle en a un." },
        { t: "Elle date d'avant Avicenne.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "c70", niveau: 4, notions: ["syntaxique"], type: "qcm",
      question: "Pourquoi Quṭb et Ṭāshköprüzāde jugent-ils la réponse syntaxique seulement verbale ?",
      options: [
        { t: "Elle déplace la modalité du sujet au prédicat, alors que dans R1 comme dans R2 elle doit appartenir au sujet.", juste: true, pourquoi: "« Être associé à Dieu est impossible » juge de la possibilité d'un acte ; R2 originale juge d'un sujet." },
        { t: "Elle est fausse.", pourquoi: "Le reproche est de n'être qu'un changement de mots." },
        { t: "Elle emploie l'arabe.", pourquoi: "Aucun rapport." },
        { t: "Elle contredit la logique classique.", pourquoi: "Elle reste classique." },
      ],
    },
    {
      id: "c71", niveau: 4, notions: ["nafs-al-amr"], type: "qcm",
      question: "Quel rapport y a-t-il entre le *nafs al-amr* et l'existence mentale ?",
      options: [
        { t: "Une généralité relative (*min wajh*) : une partie du mental est dans le *nafs al-amr*, mais le *nafs al-amr* contient aussi ce qui n'est pas mental.", juste: true, pourquoi: "Les suppositions fictives sont mentales sans être dans le *nafs al-amr* ; une chose extérieure que personne ne pense y est sans être mentale." },
        { t: "Le *nafs al-amr* est plus large que le mental, absolument.", pourquoi: "Une partie du mental (les fictions) en est exclue." },
        { t: "Le mental est plus large que le *nafs al-amr*, absolument.", pourquoi: "Le *nafs al-amr* contient aussi tout l'extérieur." },
        { t: "Ils sont identiques.", pourquoi: "Ni l'un ni l'autre n'est inclus dans l'autre." },
      ],
    },
    {
      id: "c72", niveau: 4, notions: ["nafs-al-amr"], type: "vraifaux",
      affirmation: "Le *nafs al-amr* est plus général que l'existence extérieure, sans restriction : tout ce qui existe hors de l'esprit y est.",
      juste: true,
      pourquoi: "Vrai : tout l'extérieur est dans le *nafs al-amr*, qui contient en outre une partie du mental ; la généralité sur l'extérieur est absolue, celle sur le mental seulement relative.",
    },
    {
      id: "c73", niveau: 4, notions: ["supposition-nafs"], type: "qcm",
      question: "Dans la solution par le *nafs al-amr* et la supposition, sur quel niveau porte le jugement « on peut juger de l'inconnu » ?",
      options: [
        { t: "Sur le *nafs al-amr*, où les individus désignés sont connus ; « on ne peut juger de l'inconnu absolu » porte sur la supposition mentale.", juste: true, pourquoi: "Deux niveaux, donc pas de contradiction." },
        { t: "Sur la supposition mentale ; l'autre jugement porte sur le *nafs al-amr*.", pourquoi: "C'est l'inverse." },
        { t: "Sur les deux niveaux à la fois.", pourquoi: "La solution repose sur leur séparation." },
        { t: "Sur aucun niveau.", pourquoi: "Chaque jugement porte sur un niveau." },
      ],
    },
    {
      id: "c74", niveau: 4, notions: ["supposition-nafs"], type: "qcm",
      question: "Pourquoi Ṭāshköprüzāde juge-t-il que cette solution rend connu ce qu'elle voulait laisser inconnu ?",
      options: [
        { t: "Pour être connu dans le *nafs al-amr*, l'inconnu absolu devrait avoir une caractéristique énonçable ; celle qu'on lui donne, « absolument inconnu », n'est qu'une supposition, et toute autre le rendrait connu.", juste: true, pourquoi: "Il ne peut donc jamais être un connu dans le *nafs al-amr*." },
        { t: "Parce qu'elle ignore le *nafs al-amr*.", pourquoi: "Elle l'utilise." },
        { t: "Parce qu'elle date d'avant Rāzī.", pourquoi: "Elle vient de Quṭb et de Jurjānī, après Rāzī." },
        { t: "Parce qu'elle nie R1.", pourquoi: "Elle la conserve." },
      ],
    },
    {
      id: "c75", niveau: 4, notions: ["etats-jugement"], type: "qcm",
      question: "Dans la solution de Ṣadr al-Sharīʿa, à quels niveaux le sujet de R2 est-il connu, et inconnu ?",
      options: [
        { t: "Connu à l'état du jugement ; inconnu à l'état de la considération du jugement.", juste: true, pourquoi: "L'auto-référence est close par l'état de considération (l'inconnu reste inconnu), la contradiction par l'état du jugement (le sujet y est connu)." },
        { t: "Inconnu à l'état du jugement ; connu à l'état de la considération.", pourquoi: "C'est l'inverse." },
        { t: "Connu aux deux niveaux.", pourquoi: "Il serait alors connu partout, et R2 se nierait." },
        { t: "Inconnu aux deux niveaux.", pourquoi: "Il serait alors inconnu même au moment où l'on en juge, ce que R1 interdit." },
      ],
    },
    {
      id: "c76", niveau: 4, notions: ["facile"], type: "vraifaux",
      affirmation: "La réponse la plus facile (Jurjānī) fait de R2 une proposition sur l'ignorance d'un individu : ce qui m'est inconnu, je ne peux le juger.",
      juste: true,
      pourquoi: "Vrai, et c'est pourquoi Ṭāshköprüzāde la rejette : elle particularise des concepts universels (« inconnu absolu », « connaissable sous un aspect »), qui ne dépendent pas de l'esprit d'un individu.",
    },
    {
      id: "c77", niveau: 4, notions: ["facile"], type: "qcm",
      question: "Que dit la réponse « la plus facile » de R1 ?",
      options: [
        { t: "Qu'une sorte de conception est nécessaire chez celui qui juge.", juste: true, pourquoi: "Donc R2 dit que personne ne peut concevoir l'inconnu absolu." },
        { t: "Que le sujet doit exister.", pourquoi: "Ce n'est pas ce que R1 dit dans cette réponse." },
        { t: "Qu'elle est fausse.", pourquoi: "Elle est conservée, relativisée à celui qui juge." },
        { t: "Qu'elle est une conditionnelle quant au sens.", pourquoi: "C'est la solution de Ṭāshköprüzāde." },
      ],
    },
    {
      id: "c78", niveau: 4, notions: ["supposition-types"], type: "qcm",
      question: "Quelle sorte de supposition produit le concept d'inconnu absolu ?",
      options: [
        { t: "Une supposition par fiction (*farḍ ikhtirāʿī*), à partir de la notion « connu sous un aspect ».", juste: true, pourquoi: "Elle invente une possibilité que la chose n'a pas : rien n'est absolument inconnu." },
        { t: "Une supposition par abstraction (*farḍ intizāʿī*), qui explicite ce qui est dans les choses.", pourquoi: "Rien dans les choses ne correspond à l'inconnu absolu." },
        { t: "Aucune : c'est un concept abstrait de choses réelles.", pourquoi: "Il n'existe dans le *nafs al-amr* en aucun sens." },
        { t: "Une supposition par association (*taʿlīq*).", pourquoi: "L'association concerne la fixation du prédicat." },
      ],
    },
    {
      id: "c79", niveau: 4, notions: ["concept-fictif"], type: "qcm",
      question: "Comment naît le concept d'inconnu absolu, selon Ṭāshköprüzāde ?",
      options: [
        { t: "Par opposition (*mukhālafa*) avec « connu sous un aspect », comme l'impossible naît de la négation du nécessaire : c'est un concept fictif.", juste: true, pourquoi: "Il ne correspond (*muṭābaqa*) à rien dans le *nafs al-amr*." },
        { t: "Par abstraction de choses réelles inconnues.", pourquoi: "Il n'y en a pas." },
        { t: "Par définition de Rāzī.", pourquoi: "Rāzī le pose, sans l'expliquer ainsi." },
        { t: "Par addition d'une description à un individu.", pourquoi: "Il n'y a pas d'individu." },
      ],
    },
    {
      id: "c80", niveau: 4, notions: ["concept-fictif"], type: "vraifaux",
      affirmation: "« Cette table est une non-chose » peut être vraie.",
      juste: false,
      pourquoi: "Faux : être prédicat d'une chose, c'est que le sens du prédicat soit vrai d'elle dans le *nafs al-amr* ; la table serait alors à la fois chose (pour être un sujet) et non-chose, ce qui est contradictoire.",
    },
    {
      id: "c81", niveau: 4, notions: ["concept-fictif"], type: "vraifaux",
      affirmation: "Pour qu'un concept universel fictif comme « inconnu absolu » soit universel, il faut qu'il existe plusieurs individus qui le portent.",
      juste: false,
      pourquoi: "Faux : il suffit que la multiplicité soit supposable. On peut supposer plusieurs inconnus absolus sans qu'il en existe aucun, pas même dans le *nafs al-amr*.",
    },
    {
      id: "c82", niveau: 4, notions: ["fixation"], type: "formaliser", l: "po",
      phrase: "Si une chose est dite inconnu absolu, alors elle n'est pas jugée par unification.",
      dictionnaire: { A: "x est dit inconnu absolu", J: "x est jugé par unification" },
      attendue: "∀x(Ax → ¬Jx)",
      explication: "C'est la lecture de R2 par association : le sens du prédicat est conditionné à la vérité de l'appellation. L'universel conditionnel est vrai même si rien ne satisfait $Ax$ ; la lecture par unification ajouterait ∃x Ax, existence qu'aucun inconnu absolu ne peut avoir.",
    },
    {
      id: "c83", niveau: 4, notions: ["fixation"], type: "vraifaux",
      affirmation: "Dans la fixation du prédicat par association, « l'inconnu absolu ne peut être jugé » exige qu'il existe un inconnu absolu.",
      juste: false,
      pourquoi: "Faux : l'association attache le prédicat à une condition (« si ce nom est vrai de x, alors ce prédicat l'est »). La proposition est catégorique en forme, conditionnelle en sens, et n'exige pas l'existence du sujet.",
    },
    {
      id: "c84", niveau: 4, notions: ["fixation"], type: "qcm",
      question: "Pourquoi la fixation du sujet de R2 ne peut-elle se faire dans le *nafs al-amr* ?",
      options: [
        { t: "Des individus caractérisés par le nom « inconnu absolu » seraient par là même connus : la caractérisation n'existe que dans l'esprit, par fiction.", juste: true, pourquoi: "Le sujet est supposé, et son caractère l'est aussi." },
        { t: "Parce que le sujet n'a pas de nom.", pourquoi: "Il en a un : « inconnu absolu »." },
        { t: "Parce que le *nafs al-amr* exclut tout jugement.", pourquoi: "Il contient les jugements vrais en soi." },
        { t: "Parce que R2 est fausse.", pourquoi: "Ce n'est pas la raison avancée." },
      ],
    },
    {
      id: "c91", niveau: 4, notions: ["genealogie"], type: "qcm",
      question: "Quelle réponse critique toutes les précédentes et propose la fixation du sujet et du prédicat ?",
      options: [
        { t: "Celle de Ṭāshköprüzāde.", juste: true, pourquoi: "Elle est la dernière de la querelle ; elle retire l'inconnu absolu du *nafs al-amr* et distingue unification et association." },
        { t: "Celle de Khūnajī et d'Urmawī.", pourquoi: "Elle ouvre la querelle, par les lectures essentielle et externe." },
        { t: "Celle de Ṣadr al-Sharīʿa.", pourquoi: "Il distingue les états du jugement." },
        { t: "Celle de Rāzī.", pourquoi: "Rāzī ne répond pas." },
      ],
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
    {
      id: "c88", niveau: 5, notions: ["solution-tashk"], type: "qcm",
      question: "Qu'interdit au juste R2, selon la solution de Ṭāshköprüzāde ?",
      options: [
        { t: "Le jugement par unification sur l'inconnu absolu ; elle ne vise pas le jugement par association qu'est R2 elle-même.", juste: true, pourquoi: "R2 est un jugement par association, qui ne suppose aucun inconnu connu : elle n'est donc pas visée par ce qu'elle énonce." },
        { t: "Tout jugement, quel qu'il soit.", pourquoi: "Alors R2 se contredirait." },
        { t: "Seulement le jugement par association.", pourquoi: "C'est ce que R2 fait elle-même." },
        { t: "Toute pensée de l'inconnu absolu.", pourquoi: "On peut le supposer et le nommer." },
      ],
    },
    {
      id: "c89", niveau: 5, notions: ["solution-tashk"], type: "qcm",
      question: "En quoi la solution de Ṭāshköprüzāde se distingue-t-elle de celles de Ṣadr al-Sharīʿa et de Jurjānī ?",
      options: [
        { t: "Il sort l'inconnu absolu du *nafs al-amr* (ni externe ni mental essentiel, seulement une supposition fictive) ; eux le gardaient comme un connu sous un aspect.", juste: true, pourquoi: "La vérité de R2 s'explique alors par la fixation du prédicat par association." },
        { t: "Il nie R1.", pourquoi: "Il la conserve." },
        { t: "Il adopte une logique à trois valeurs.", pourquoi: "Il reste en logique classique." },
        { t: "Il reprend sans changement la réponse de Samarqandī.", pourquoi: "Il critique cette réponse." },
      ],
    },
    {
      id: "c90", niveau: 5, notions: ["etats-jugement"], type: "qcm",
      question: "Pourquoi Ṭāshköprüzāde refuse-t-il la variante où l'inconnu absolu serait tenu pour connu ?",
      options: [
        { t: "Une chose n'est connue que par un caractère vrai d'elle dans le *nafs al-amr* ; « absolument inconnu » n'est qu'une supposition de l'esprit.", juste: true, pourquoi: "Aucune caractéristique énonçable dans le *nafs al-amr* n'existe pour l'inconnu absolu." },
        { t: "Parce que R2 est une tautologie.", pourquoi: "Ce n'est pas l'argument." },
        { t: "Parce que le jugement n'a pas d'état.", pourquoi: "Il en a deux, dans cette solution." },
        { t: "Parce que Ṣadr al-Sharīʿa est un auteur tardif.", pourquoi: "Ce n'est pas un argument logique." },
      ],
    },
    {
      id: "c92", niveau: 5, notions: ["genealogie"], type: "qcm",
      question: "Dans la généalogie des réponses, quelle condition de la contradiction la lecture descriptionnelle fait-elle sauter ?",
      options: [
        { t: "La condition de modalité : la nécessité conditionnée par la description et l'assertion de fait n'ont pas la même modalité.", juste: true, pourquoi: "La lecture essentielle/externe touche, elle, à la condition de lecture." },
        { t: "La condition de lecture.", pourquoi: "C'est celle de la première réponse (essentielle/externe)." },
        { t: "La condition de temps.", pourquoi: "Elle n'est pas en jeu." },
        { t: "Aucune.", pourquoi: "Chaque réponse en fait sauter une." },
      ],
    },
  ],
};
