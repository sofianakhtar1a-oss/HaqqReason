import type { Chapitre, ModeleSaisi } from "../types";

/** Le temps de Diodore : trois instants, de plus en plus tard ; chaque monde voit les instants qui le suivent, lui compris. */
const diodore: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w1"], ["w1", "w2"], ["w1", "w3"], ["w2", "w2"], ["w2", "w3"], ["w3", "w3"]] },
  valuation: { p: ["w2", "w3"], q: ["w1"] },
};

/** Aujourd'hui (w1) et deux lendemains possibles : bataille navale en w2 (p vraie), pas de bataille en w3. */
const bataille: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"]] },
  valuation: { p: ["w2"] },
};

/** Trois mondes possibles qui se voient tous : p (« deux et deux font quatre ») partout, q (« César franchit le Rubicon ») en w1 et w2. */
const leibniz: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: {
    "": [
      ["w1", "w1"], ["w1", "w2"], ["w1", "w3"],
      ["w2", "w1"], ["w2", "w2"], ["w2", "w3"],
      ["w3", "w1"], ["w3", "w2"], ["w3", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2", "w3"], q: ["w1", "w2"] },
};

/** Les quatre descriptions d'état de Carnap sur deux phrases p et q : w1 (p, q), w2 (p, non-q), w3 (non-p, q), w4 (ni p ni q). */
const carnap: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "": ["w1", "w2", "w3", "w4"].flatMap((a) => ["w1", "w2", "w3", "w4"].map((b): [string, string] => [a, b])),
  },
  valuation: { p: ["w1", "w2"], q: ["w1", "w3"] },
};

export const histoire: Chapitre = {
  id: "histoire",
  titre: "Des mégariques à Kripke",
  resume: "Diodore, Aristote, Ibn Sīnā, Leibniz, C. I. Lewis et les systèmes S1 à S5, Kripke.",
  notions: [
    { id: "diodore", nom: "Diodore Cronos, Philon et l'argument dominateur" },
    { id: "aristote", nom: "Aristote : le carré, le contingent, la bataille navale" },
    { id: "ibn-sina", nom: "Ibn Sīnā : modalités et existence" },
    { id: "medievaux", nom: "Les médiévaux : sens composé et divisé, contingence" },
    { id: "leibniz", nom: "Leibniz et les mondes possibles" },
    { id: "lewis", nom: "C. I. Lewis, l'implication stricte et les systèmes S1 à S5" },
    { id: "precurseurs", nom: "Carnap, Kanger, Hintikka : avant Kripke" },
    { id: "kripke", nom: "Kripke (1959-1963) et la relation d'accessibilité" },
    { id: "renouveau", nom: "Le renouveau de la logique modale après 1960" },
  ],
  sections: [
    {
      id: "antiquite",
      titre: "L'Antiquité : Mégare et Aristote",
      blocs: [
        {
          b: "p",
          t: "On ne parle du nécessaire et du possible qu'à partir du moment où l'on se demande si l'avenir est écrit. Dès le IVᵉ siècle avant notre ère, deux traditions s'opposent sur ce point : celle d'Aristote, qui défend des futurs ouverts, et celle de l'école de Mégare, qui y voit un problème logique redoutable. De cette discussion naîtront les mots et les distinctions qu'on emploie encore.",
        },
        {
          b: "h",
          t: "Diodore Cronos et l'argument dominateur",
        },
        {
          b: "p",
          t: "**Diodore Cronos** (mort vers 284 avant notre ère), de l'école de Mégare, donne la première définition connue des modalités qui dépend du temps. Pour lui, est **possible** ce qui est vrai maintenant ou le sera un jour. Est **nécessaire** ce qui est vrai et ne sera jamais faux. Est **impossible** ce qui n'est pas vrai et ne le sera jamais.",
        },
        {
          b: "p",
          t: "Il défend cette conception par un raisonnement célèbre, l'**argument dominateur** (*kyrieuôn logos*), que nous connaissons par Épictète (*Entretiens*, II, 19). Trois propositions, plausibles chacune, sont incompatibles : (1) tout le passé est vrai et nécessaire ; (2) l'impossible ne suit pas du possible ; (3) il y a du possible qui n'est ni ne sera vrai. Diodore garde les deux premières et rejette la troisième. Les stoïciens refusent d'en passer par là : Cléanthe rejette (1) et Chrysippe (2). La reconstruction de l'argument se fait dans le chapitre « Les arguments modaux », où l'on voit comment la logique modale permet de le tester.",
        },
        {
          b: "kripke",
          modele: diodore,
          formules: ["◇p", "□p", "◇q"],
          titre: "Les modalités de Diodore sur trois instants",
          legende: "Chaque monde est un instant et voit lui-même et les instants suivants : $◇p$ veut dire « $p$ est vrai maintenant ou le sera » et $□p$ « $p$ est vrai maintenant et toujours ». Si $p$ (« la vitre est brisée ») devient vraie en w2, alors $◇p$ est vraie en w1, w2 et w3, mais $□p$ seulement à partir de w2. Et $q$ (« la vitre est intacte »), vraie seulement en w1, devient impossible dès w2 : pour Diodore, ce qui n'est plus et ne sera plus est impossible.",
        },
        {
          b: "rem",
          t: "Le système obtenu pour un temps qui se déroule sur une ligne est de la famille de S4.3 (S4 plus l'axiome de la linéarité du temps), étudié au XXᵉ siècle par Prior, Dummett et Lemmon. Le même Diodore a aussi proposé une implication plus exigeante que celle de son condisciple **Philon de Mégare**. Pour Philon, « si A, alors B » est vrai sauf quand A est vrai et B faux, comme notre implication matérielle. Pour Diodore, elle exige qu'il ne soit jamais possible que A soit vrai et B faux : c'est déjà l'idée de l'implication stricte, qu'on retrouvera avec Lewis. Philon est aussi l'auteur d'une définition du possible plus large : est possible ce qui est susceptible d'être vrai par sa nature propre, même si des circonstances extérieures l'empêchent (un morceau de bois est combustible même s'il est jeté à la mer).",
        },
        {
          b: "h",
          t: "Aristote",
        },
        {
          b: "p",
          t: "**Aristote** (384-322 avant notre ère) fonde la théorie des modalités, et ce dans plusieurs ouvrages. Dans *De l'interprétation* (12-13), il pose les éléments du carré des modalités (voir « Nécessaire, possible, contingent »). Dans les *Premiers analytiques* (I, 3 et 8-22), il construit une **syllogistique modale**, c'est-à-dire une théorie des syllogismes dont les prémisses peuvent être nécessaires ou contingentes, et introduit à cette occasion le contingent bilatéral. Cette théorie est reprise dans le chapitre « La syllogistique modale » de la logique des termes. Dans la *Métaphysique* (livre Θ), il critique les mégariques : on peut avoir la capacité de construire sans être en train de construire, donc le possible n'est pas ce qui est ou sera réalisé.",
        },
        {
          b: "histoire",
          titre: "la bataille navale (De l'interprétation, 9)",
          t: [
            "Aristote se demande si la phrase « demain, il y aura une bataille navale » est déjà vraie ou fausse aujourd'hui. S'il est vrai aujourd'hui qu'il y aura demain une bataille, il semble qu'elle soit inévitable, et plus rien ne dépend de nous. Il conclut qu'il est nécessaire qu'il y ait ou qu'il n'y ait pas de bataille demain, mais qu'il n'est nécessaire ni qu'il y en ait une, ni qu'il n'y en ait pas.",
            "En symboles, c'est $□(p ∨ ¬p)$ sans $□p ∨ □¬p$ : la nécessité de la disjonction ne se distribue pas sur ses membres. Les logiques du futur (Łukasiewicz, Prior) discutent encore comment lire la solution d'Aristote : voir le chapitre « Le temps en logique » des logiques temporelles. Le raisonnement fataliste que cette solution désamorce est examiné dans « Les arguments modaux ».",
          ],
        },
        {
          b: "kripke",
          modele: bataille,
          formules: ["□(p ∨ ¬p)", "□p ∨ □¬p", "◇p", "◇¬p"],
          titre: "La bataille navale",
          legende: "Au monde w1 (aujourd'hui), deux lendemains sont ouverts : w2, où la bataille a lieu ($p$), et w3, où elle n'a pas lieu. En w1, $□(p ∨ ¬p)$ est vraie (dans les deux lendemains, il y a bataille ou non). Mais ni $□p$ ni $□¬p$ ne le sont : $□p ∨ □¬p$ est fausse, c'est la thèse d'Aristote.",
        },
        {
          b: "rem",
          t: "Le disciple d'Aristote, **Théophraste**, a développé une syllogistique modale en partie différente de celle de son maître : pour lui, la conclusion suit la plus faible des deux prémisses. Les **stoïciens** ont discuté la nature du possible : Chrysippe tient pour possible ce qui est susceptible d'être vrai si rien d'extérieur ne l'empêche. Rien de cela n'est repris tel quel dans la logique moderne, mais tout y a laissé des traces.",
        },
      ],
    },
    {
      id: "moyen-age",
      titre: "Ibn Sīnā et les médiévaux",
      blocs: [
        {
          b: "h",
          t: "Ibn Sīnā",
        },
        {
          b: "p",
          t: "**Ibn Sīnā** (Avicenne, 980-1037) donne à la modalité une portée métaphysique. Avant lui, al-Fārābī (mort en 950) avait commenté le *De l'interprétation*, y compris son chapitre 9 sur les futurs contingents. Dans le *Shifāʾ* et les *Ishārāt*, il distingue trois modes d'être : le **nécessaire** (*wājib*, واجب), le **possible** (*mumkin*, ممكن) et l'**impossible** (*mumtaniʿ*, ممتنع). Il en déduit que tout ce qui existe est ou bien nécessaire par soi, ou bien possible par soi. Un être possible par soi, quand il existe, n'existe que parce qu'une cause le rend nécessaire : il est alors **nécessaire par un autre**. Il en tire une preuve de l'existence d'un être **nécessaire par soi** (*wājib al-wujūd*, واجب الوجود), qui met fin à la chaîne des causes. Cette preuve, dite de la contingence, est reprise et discutée au chapitre « Les arguments modaux ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nécessaire par soi", t: "*Wājib bi-dhātihi* : son essence suffit à le faire exister. Seul l'être premier est ainsi." },
            { titre: "Possible par soi", t: "*Mumkin bi-dhātihi* : son essence n'exige ni l'existence ni la non-existence. C'est le cas de tout être du monde." },
            { titre: "Nécessaire par un autre", t: "*Wājib bi-ghayrihi* : un être possible par soi qui existe parce que sa cause le rend nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Ibn Sīnā est aussi un logicien des modalités. Il distingue, pour lire une proposition modale, le sujet pris selon son essence (*dhātī*) ou selon sa description (*waṣfī*), distinction proche du de dicto et du de re. Il discute les modalités liées au temps, comme « toujours » ou « tant que l'essence du sujet dure ». Ses œuvres, traduites en latin au XIIᵉ siècle, ont marqué les scolastiques. Le détail de sa syllogistique modale relève de la logique arabe classique (chapitre « Les propositions modales »).",
        },
        {
          b: "h",
          t: "Les médiévaux latins",
        },
        {
          b: "p",
          t: "Les logiciens latins (Boèce, Abélard, Thomas d'Aquin, Duns Scot, Guillaume d'Ockham, Jean Buridan) font de la théorie des modalités un chapitre central de leur logique. Retenons trois apports.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sens composé et sens divisé", t: "Héritée d'Aristote, la distinction est précisée par Abélard (1079-1142) sous la forme de modales *de dicto* et *de re*. Elle règle l'ambiguïté de « un homme debout peut être assis »." },
            { titre: "Contingence synchronique", t: "Pour Duns Scot (vers 1266-1308), est contingent ce qui pourrait ne pas être *au même instant*. Le possible n'est plus seulement ce qui arrivera plus tard : c'est ce qui aurait pu être à ce moment-là, ce qui annonce les mondes possibles." },
            { titre: "Théorie des conséquences", t: "Ockham, Buridan et leurs successeurs étudient les règles qui relient les modalités (le principe *ab esse ad posse*, vu au chapitre « Nécessaire, possible, contingent », en est une). Ils énoncent aussi « de l'impossible suit tout », qu'on retrouve dans les paradoxes de l'implication stricte." },
          ],
        },
      ],
    },
    {
      id: "leibniz",
      titre: "Leibniz et les mondes possibles",
      blocs: [
        {
          b: "p",
          t: "**Leibniz** (1646-1716) donne aux modalités leur image moderne. Dans la *Monadologie* (§§ 33 et 53-55) et la *Théodicée* (1710), il distingue les **vérités de raison**, nécessaires, dont le contraire implique contradiction, et les **vérités de fait**, contingentes, dont le contraire reste possible. Ces dernières ne sont vraies que dans certains des *mondes possibles* que Dieu avait en vue : parmi une infinité de mondes possibles, Dieu en choisit un, le meilleur.",
        },
        {
          b: "kripke",
          modele: leibniz,
          formules: ["p", "□p", "q", "◇¬q", "□p ∧ ◇¬q"],
          titre: "Vérité de raison, vérité de fait",
          legende: "Trois mondes possibles qui se voient tous. $p$ (« deux et deux font quatre ») est vraie dans tous : c'est une vérité de raison, nécessaire. $q$ (« César franchit le Rubicon ») n'est vraie qu'en w1 et w2 : en w1, c'est une vérité de fait, qui aurait pu être fausse ($◇¬q$).",
        },
        {
          b: "p",
          t: "Cette idée peut se dire en une phrase : **nécessaire** veut dire « vrai dans tous les mondes possibles », **possible** « vrai dans au moins un ». C'est la sémantique que Kripke rendra précise. Leibniz ne l'a pas formalisée, et il pense les mondes possibles comme des idées dans l'entendement divin, non comme des objets du même genre que le nôtre. Mais l'intuition est là, et c'est pourquoi on lui attribue la paternité des mondes possibles. Il a aussi vu l'analogie entre le possible, le permis et le nécessaire de l'ordre juridique, dans les *Elementa juris naturalis* (1671-1672), vers la logique déontique.",
        },
      ],
    },
    {
      id: "lewis",
      titre: "C. I. Lewis et l'implication stricte",
      blocs: [
        {
          b: "p",
          t: "Au XIXᵉ siècle, Boole, Frege et leurs successeurs font de la logique un calcul. L'implication qu'on y met, celle du connecteur $→$, a des conséquences curieuses : une proposition fausse implique n'importe quoi, et une proposition vraie est impliquée par n'importe quoi. Ces traits, que le chapitre « Les connecteurs, un par un » a vus, sont appelés les paradoxes de l'implication matérielle. Le logicien écossais **Hugh MacColl** (1837-1909) s'en préoccupe déjà, en proposant une implication plus forte, liée au possible.",
        },
        {
          b: "p",
          t: "**Clarence Irving Lewis** (1883-1964), philosophe américain de Harvard, reprend le projet. Il propose en 1912 (« Implication and the Algebra of Logic », *Mind*) puis dans le *Survey of Symbolic Logic* (1918) de remplacer $→$ par une implication qui exige un lien plus fort entre les propositions : **p implique strictement q** quand il est **impossible** que $p$ soit vraie sans que $q$ le soit. Il note ce connecteur $⥽$ (l'« hameçon », *fishhook*) ; sa définition précise, qui revient à $□(φ → ψ)$, est donnée au chapitre « Le langage modal ». Sa notion première est la compatibilité de deux propositions en 1918, puis la possibilité $◇$ en 1932.",
        },
        {
          b: "p",
          t: "La définition de Lewis ne supprime pas toutes les bizarreries de l'implication matérielle : une impossibilité implique strictement tout, et un énoncé nécessaire est impliqué strictement par tout (voir « Le langage modal » pour ces paradoxes). Lewis les assume ; le refus de cette réponse est à l'origine des logiques de la pertinence.",
        },
        {
          b: "p",
          t: "En 1932, avec Cooper Harold Langford, Lewis publie *Symbolic Logic*, dont une annexe présente cinq systèmes d'axiomes pour l'implication stricte, du plus faible au plus fort : **S1, S2, S3, S4 et S5**. Chacun contient les théorèmes du précédent. Seuls S4 et S5 sont des logiques dites normales (S1 à S3 n'admettent pas la règle de nécessitation) ; ce sont eux qui rejoindront K, T, B… dans la famille des systèmes de Kripke. S2 et S3 recevront eux aussi une sémantique, avec des mondes « non normaux » (Kripke, 1965). Leurs différences portent sur l'itération des modalités, et on y reviendra au chapitre « T, B, S4, S5 et les autres » : S4 admet $◇◇p → ◇p$ (le possible du possible est possible) ; S5 admet en plus $◇□p → □p$, ce qui ramène toutes les modalités itérées à une seule.",
        },
        {
          b: "histoire",
          titre: "après Lewis : d'autres présentations",
          t: [
            "L'impulsion de Lewis est suivie par d'autres présentations. Gödel (1933) montre qu'on peut prendre $□$ comme primitive et qu'une axiomatisation de S4 permet d'interpréter la logique intuitionniste (« $□p$ » se lit « $p$ est démontrable »). Feys (1937) puis von Wright (1951) isolent le système T, plus faible que S4. Ruth Barcan (1946) construit la première logique modale du premier ordre. Dès 1920, Łukasiewicz avait proposé une logique à trois valeurs dont la troisième, « possible », devait accueillir les futurs contingents d'Aristote.",
            "Dans la foulée, McKinsey et Tarski (1944-1948) donnent à S4 une interprétation en topologie : $□$ y désigne l'intérieur d'un ensemble, et $◇$ son adhérence. Cette variété d'interprétations est un premier signe que le cadre est plus général que l'implication.",
          ],
        },
      ],
    },
    {
      id: "kripke",
      titre: "Vers la sémantique des mondes possibles",
      blocs: [
        {
          b: "p",
          t: "Les systèmes de Lewis étaient donnés par des axiomes : on savait ce qu'on pouvait démontrer, mais non ce que les formules *voulaient dire*. Un demi-siècle durant, on ne disposait d'aucune sémantique qui épouse leurs différences. Ce sont plusieurs logiciens, entre 1920 et 1960, qui la préparent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Wittgenstein (1921)", t: "Dans le *Tractatus*, les mondes sont des combinaisons possibles d'états de choses ; une tautologie est vraie dans tous, et c'est ce qui la rend nécessaire." },
            { titre: "Carnap (1946-1947)", t: "Dans *Meaning and Necessity*, il définit les « descriptions d'état » (une distribution de valeurs aux phrases atomiques). Une phrase est **nécessaire** quand elle est vraie dans toutes les descriptions d'état. Tout se passe comme si tous les mondes se voyaient les uns les autres : c'est la logique S5." },
            { titre: "Kanger (1957), Hintikka (1957-1962), Montague (1960)", t: "Ils étudient des modèles où chaque monde ne voit qu'une partie des autres : Hintikka, dans *Knowledge and Belief* (1962), parle de mondes « alternatifs » pour modéliser le savoir ; Montague relie le possible à une relation entre mondes." },
            { titre: "Prior (1957)", t: "Dans *Time and Modality*, il interprète les modalités par le temps et ouvre la logique temporelle, qui utilise la même idée de mondes ordonnés." },
          ],
        },
        {
          b: "kripke",
          modele: carnap,
          formules: ["□(p ∨ ¬p)", "◇(p ∧ ¬q)", "□(p → q)", "□(p ∨ q)"],
          titre: "Les descriptions d'état de Carnap",
          legende: "Pour les deux phrases $p$ et $q$, il y a quatre descriptions d'état : w1 ($p$ et $q$), w2 ($p$ sans $q$), w3 ($q$ sans $p$) et w4 (ni l'un ni l'autre). Tous les mondes se voient. $□(p ∨ ¬p)$ est vraie partout : c'est une vérité logique. $□(p → q)$ est fausse partout : w2 est une description où $p → q$ est fausse. $□(p ∨ q)$ aussi : w4 la falsifie.",
        },
        {
          b: "histoire",
          titre: "Kripke (1959-1963)",
          t: [
            "**Saul Kripke** (1940-2022), alors étudiant, publie en 1959 « A Completeness Theorem in Modal Logic » (*Journal of Symbolic Logic*) : il démontre la complétude de la logique modale quantifiée S5 par rapport à des modèles. En 1963, il généralise (« Semantical Analysis of Modal Logic I » et « Semantical Considerations on Modal Logic ») avec une idée simple qui lui est devenue propre : introduire une **relation d'accessibilité** $R$ entre les mondes.",
            "Cela change tout. Chez Carnap, tous les mondes se voyaient et le possible ne dépendait pas du point de départ ; avec $R$, ce qui est possible varie d'un monde à l'autre, et en jouant sur les propriétés de $R$ on obtient les systèmes T, S4, B, S5 et bien d'autres, chaque axiome étant la trace d'une propriété de la relation (voir « La sémantique de Kripke », puis « Axiomes et propriétés des cadres »). Le système minimal, qui ne suppose rien de $R$, porte la lettre K en son honneur. Deux ans plus tard (1965), Kripke traite aussi les systèmes non normaux comme S2 et S3, avec des mondes « non normaux » où toute formule $□φ$ est fausse.",
          ],
        },
        {
          b: "rem",
          t: "L'idée de relation entre mondes n'est pas née chez Kripke seul : on la trouve chez Kanger, Hintikka, Montague, et des précurseurs algébriques (Jónsson et Tarski, 1951). Mais c'est Kripke qui l'applique de façon systématique aux systèmes propositionnels et lui donne des théorèmes de complétude. Le mot « accessibilité » s'impose ensuite. Retiens aussi que la sémantique des mondes possibles n'est pas un jeu de physique spéculative : les mondes sont des *points d'un modèle mathématique*, dont la nature métaphysique reste un débat à part.",
        },
      ],
    },
    {
      id: "renouveau",
      titre: "Le renouveau après 1960",
      blocs: [
        {
          b: "p",
          t: "Avec les modèles de Kripke, la logique modale sort de la philosophie. Dans les trente années qui suivent, elle devient un outil de choix pour parler de systèmes qui évoluent, de savoir, de preuves et de langages formels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Philosophie du langage", t: "Kripke, *La logique des noms propres* (conférences de 1970, publiées en 1972 sous le titre anglais *Naming and Necessity*), défend l'existence de nécessités a posteriori ; Lewis (David) étudie les contrefactuels avec des mondes possibles en 1973 (voir « Logique conditionnelle »)." },
            { titre: "Informatique", t: "Pratt (1976) invente la logique dynamique pour raisonner sur les programmes ; Pnueli (1977) introduit la logique temporelle pour la vérification (voir « Logique dynamique » et « LTL : le temps linéaire ») ; les structures de Kripke sont le modèle de la vérification de modèles." },
            { titre: "Intelligence artificielle", t: "La logique épistémique, d'après Hintikka, sert à modéliser ce que savent des agents (Fagin, Halpern, Moses, Vardi, 1995). Les logiques de description (années 1990) sont des logiques modales à plusieurs relations." },
            { titre: "Mathématiques", t: "Solovay (1976) montre que la logique de la prouvabilité GL est la logique modale de la démonstrabilité en arithmétique ; Sahlqvist (1975) et van Benthem (1976) étudient la correspondance entre formules modales et logique du premier ordre ; Fine et Thomason (1974) exhibent des logiques modales sans modèle de Kripke." },
          ],
        },
        {
          b: "p",
          t: "Aujourd'hui, la logique modale est vue comme un langage pour **parler de structures relationnelles** (graphes, systèmes de transitions, arbres), plus que comme la seule théorie du nécessaire. Les manuels de Hughes et Cresswell (1968, 1996), Lemmon et Scott (1977), Chellas (1980), et Blackburn, de Rijke et Venema (2001) en donnent la synthèse. Les chapitres suivants du cours suivent cette perspective, en commençant par le langage formel.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Vers 350 avant notre ère : Aristote, le carré des modalités et la bataille navale ; vers 300 : Diodore Cronos et l'argument dominateur.",
            "Vers 1030 : Ibn Sīnā et la distinction du nécessaire par soi et du possible par soi.",
            "1710 : Leibniz, *Théodicée* et les mondes possibles.",
            "1912-1932 : Lewis et l'implication stricte ; les systèmes S1 à S5 (1932).",
            "1946-1957 : Barcan, Carnap, Kanger, Hintikka, Prior.",
            "1959-1965 : Kripke et la relation d'accessibilité.",
            "Après 1960 : la logique modale en philosophie du langage, en informatique et en mathématiques.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "h01",
      niveau: 1,
      notions: ["diodore"],
      type: "mondes",
      modele: diodore,
      formule: "◇p",
      consigne: "Trois instants se suivent (w1, w2, w3) ; chacun voit lui-même et les suivants. $p$ (« la vitre est brisée ») devient vraie en w2. En quels instants $◇p$, le possible de Diodore, est-elle vraie ?",
    },
    {
      id: "h02",
      niveau: 1,
      notions: ["diodore"],
      type: "monde",
      modele: diodore,
      formule: "◇q",
      monde: "w2",
      consigne: "$q$ (« la vitre est intacte ») n'est vraie qu'en w1. Selon Diodore, ce qui n'est pas et ne sera jamais est impossible. La formule $◇q$ est-elle vraie en w2 ?",
    },
    {
      id: "h03",
      niveau: 1,
      notions: ["leibniz"],
      type: "monde",
      modele: leibniz,
      formule: "□p",
      monde: "w1",
      consigne: "Chez Leibniz, une vérité de raison est vraie dans tous les mondes possibles. $p$ (« deux et deux font quatre ») l'est ici. La formule $□p$ est-elle vraie au monde w1 ?",
    },
    {
      id: "h04",
      niveau: 1,
      notions: ["aristote"],
      type: "qcm",
      question: "De quoi parle le chapitre 9 du *De l'interprétation* d'Aristote, avec la bataille navale ?",
      options: [
        { t: "Des futurs contingents : une phrase sur l'avenir est-elle déjà vraie ou fausse ?", juste: true, pourquoi: "C'est le problème : si « il y aura une bataille demain » est déjà vraie, la bataille semble inévitable." },
        { t: "De l'art de la guerre navale.", pourquoi: "Il ne s'agit que d'un exemple pour une question de logique." },
        { t: "De la preuve de l'existence de Dieu.", pourquoi: "Ce n'est pas le sujet de ce chapitre." },
      ],
    },
    {
      id: "h05",
      niveau: 1,
      notions: ["leibniz"],
      type: "qcm",
      question: "Dans l'interprétation moderne de Leibniz, qu'est-ce qu'une vérité nécessaire ?",
      options: [
        { t: "Une vérité vraie dans tous les mondes possibles.", juste: true, pourquoi: "Les vérités de raison sont vraies quel que soit le monde que Dieu aurait choisi." },
        { t: "Une vérité vraie dans le monde actuel.", pourquoi: "Cela dit seulement qu'elle est vraie ; les vérités de fait aussi sont vraies dans le monde actuel." },
        { t: "Une vérité connue de tous.", pourquoi: "Rien à voir avec le savoir : la nécessité tient à la manière dont une chose est vraie." },
      ],
    },
    {
      id: "h06",
      niveau: 1,
      notions: ["kripke"],
      type: "vraifaux",
      affirmation: "Kripke est le premier à avoir parlé de mondes possibles en philosophie.",
      juste: false,
      pourquoi: "L'idée vient de Leibniz, et elle est précisée en logique par Carnap, puis par Kanger, Hintikka et Montague, qui emploient déjà des relations entre mondes. L'apport de Kripke est une sémantique générale pour les systèmes normaux, avec des théorèmes de complétude.",
    },
    {
      id: "h07",
      niveau: 1,
      notions: ["lewis"],
      type: "nombre",
      question: "Combien de systèmes de l'implication stricte Lewis et Langford présentent-ils en 1932 (de S1 à S5) ?",
      reponse: 5,
      pourquoi: "Cinq systèmes, de plus en plus forts : S1, S2, S3, S4, S5.",
    },
    {
      id: "h08",
      niveau: 2,
      notions: ["precurseurs"],
      type: "mondes",
      modele: carnap,
      formule: "◇(p ∧ ¬q)",
      consigne: "Les quatre descriptions d'état de Carnap se voient toutes. En quelles descriptions $◇(p ∧ ¬q)$ est-elle vraie ?",
    },
    {
      id: "h09",
      niveau: 2,
      notions: ["precurseurs", "lewis"],
      type: "monde",
      modele: carnap,
      formule: "□(p → q)",
      monde: "w2",
      consigne: "Pour Carnap, $p → q$ est nécessaire quand elle est vraie dans toutes les descriptions d'état. L'est-elle ? Réponds pour la description w2 (où $p$ est vraie et $q$ fausse).",
    },
    {
      id: "h11",
      niveau: 2,
      notions: ["ibn-sina"],
      type: "qcm",
      question: "Que signifie *wājib bi-dhātihi* chez Ibn Sīnā ?",
      options: [
        { t: "Nécessaire par soi : l'essence suffit à faire exister.", juste: true, pourquoi: "C'est l'être premier, dont l'essence est son existence." },
        { t: "Nécessaire par un autre : une cause le rend nécessaire.", pourquoi: "Cela se dit *wājib bi-ghayrihi*, un être possible par soi qui existe par sa cause." },
        { t: "Possible par soi : l'essence n'exige ni existence ni non-existence.", pourquoi: "C'est *mumkin bi-dhātihi*, le propre des êtres du monde." },
        { t: "Impossible.", pourquoi: "L'impossible se dit *mumtaniʿ*." },
      ],
    },
    {
      id: "h12",
      niveau: 2,
      notions: ["medievaux"],
      type: "qcm",
      question: "À quelle distinction médiévale correspondent les lectures *de dicto* et *de re* d'une modale ?",
      options: [
        { t: "Le sens composé et le sens divisé.", juste: true, pourquoi: "Sens composé : la modalité porte sur l'énoncé entier (de dicto) ; sens divisé : elle porte sur une propriété de la chose (de re)." },
        { t: "Le sens propre et le sens figuré.", pourquoi: "Cette distinction oppose l'usage littéral et la métaphore ; elle n'a pas de rapport avec la modalité." },
        { t: "L'universel et le particulier.", pourquoi: "C'est la quantité d'une proposition, pas la portée d'une modalité." },
      ],
    },
    {
      id: "h13",
      niveau: 2,
      notions: ["aristote", "medievaux"],
      type: "valide-modal",
      formule: "p → ◇p",
      systeme: "T",
      consigne: "« De l'être au pouvoir être, la conséquence est valable. » Cette formule est-elle valide dans le système T (relation réflexive) ?",
    },
    {
      id: "h14",
      niveau: 2,
      notions: ["renouveau"],
      type: "qcm",
      question: "Quelle discipline emploie les structures de Kripke pour vérifier qu'un programme respecte une propriété ?",
      options: [
        { t: "La vérification de modèles (model checking), avec les logiques temporelles.", juste: true, pourquoi: "Un programme est vu comme un graphe d'états, c'est-à-dire une structure de Kripke ; on y teste des formules modales ou temporelles." },
        { t: "La théorie des couleurs.", pourquoi: "Aucun rapport avec la logique modale." },
        { t: "La géométrie descriptive.", pourquoi: "Les structures de Kripke sont des graphes étiquetés, pas des figures géométriques." },
      ],
    },
    {
      id: "h40",
      niveau: 2,
      notions: ["renouveau"],
      type: "vraifaux",
      affirmation: "Dans la logique de la prouvabilité que Solovay étudie en 1976, $□φ$ se lit « $φ$ est démontrable en arithmétique ».",
      juste: true,
      pourquoi: "C'est la lecture de la logique de la prouvabilité GL : la modalité n'exprime plus la nécessité mais la démontrabilité. Solovay montre que GL est exactement la logique modale de la démonstrabilité en arithmétique.",
    },
    {
      id: "h15",
      niveau: 3,
      notions: ["aristote"],
      type: "monde",
      modele: bataille,
      formule: "□p ∨ □¬p",
      monde: "w1",
      consigne: "Aujourd'hui (w1), deux lendemains sont ouverts : une bataille navale en w2, aucune en w3. Est-il vrai en w1 que la bataille est nécessaire ou impossible ($□p ∨ □¬p$) ?",
    },
    {
      id: "h16",
      niveau: 3,
      notions: ["aristote"],
      type: "mondes",
      modele: bataille,
      formule: "□(p ∨ ¬p)",
      consigne: "Dans quels mondes $□(p ∨ ¬p)$ est-elle vraie ? Comparer avec l'exercice précédent est la solution d'Aristote.",
    },
    {
      id: "h17",
      niveau: 3,
      notions: ["aristote"],
      type: "formaliser",
      phrase: "Il est nécessaire qu'il y ait ou qu'il n'y ait pas une bataille navale demain, mais il n'est nécessaire ni qu'il y en ait une, ni qu'il n'y en ait pas.",
      dictionnaire: { p: "Il y a une bataille navale demain." },
      attendue: "□(p ∨ ¬p) ∧ ¬□p ∧ ¬□¬p",
      l: "modale",
    },
    {
      id: "h18",
      niveau: 3,
      notions: ["diodore"],
      type: "qcm",
      question: "L'argument dominateur oppose trois propositions. Laquelle Diodore rejette-t-il ?",
      options: [
        { t: "Il y a du possible qui n'est ni ne sera vrai.", juste: true, pourquoi: "Diodore définit au contraire le possible comme ce qui est ou sera vrai." },
        { t: "Tout le passé est vrai et nécessaire.", pourquoi: "C'est la première, que Cléanthe a rejetée." },
        { t: "L'impossible ne suit pas du possible.", pourquoi: "C'est la deuxième, que Chrysippe a rejetée." },
      ],
    },
    {
      id: "h21",
      niveau: 3,
      notions: ["lewis"],
      type: "valide-modal",
      formule: "(p ⥽ q) → (p → q)",
      systeme: "T",
      consigne: "Une implication stricte entraîne-t-elle l'implication matérielle ? La formule $(p ⥽ q) → (p → q)$ est-elle valide dans T ? (Que se passe-t-il dans K ?)",
    },
    {
      id: "h23",
      niveau: 3,
      notions: ["ibn-sina"],
      type: "vraifaux",
      affirmation: "Pour Ibn Sīnā, un être possible par soi qui existe est nécessaire par sa cause.",
      juste: true,
      pourquoi: "Rien n'existe tant que ce qui est possible en soi n'est pas rendu nécessaire par une cause : ce qui existe sans être nécessaire par soi est nécessaire par un autre.",
    },
    {
      id: "h24",
      niveau: 3,
      notions: ["medievaux"],
      type: "vraifaux",
      affirmation: "Pour Duns Scot, est contingent ce qui pourrait ne pas être au même instant.",
      juste: true,
      pourquoi: "C'est la contingence synchronique : le contingent n'est pas seulement ce qui peut changer plus tard, mais ce qui aurait pu être autrement à ce moment même.",
    },
    {
      id: "h39",
      niveau: 3,
      notions: ["diodore"],
      type: "vraifaux",
      affirmation: "Chrysippe rejette la première des trois propositions de l'argument dominateur (« tout le passé est vrai et nécessaire »).",
      juste: false,
      pourquoi: "C'est Cléanthe qui rejette la première. Chrysippe rejette la deuxième (« l'impossible ne suit pas du possible ») ; Diodore, lui, rejette la troisième.",
    },
    {
      id: "h25",
      niveau: 3,
      notions: ["kripke", "precurseurs"],
      type: "qcm",
      question: "Qu'ajoute Kripke (1963) à la sémantique de Carnap, où tous les mondes se voient ?",
      options: [
        { t: "Une relation d'accessibilité entre mondes, dont les propriétés distinguent les systèmes.", juste: true, pourquoi: "Sans condition, on a K ; réflexive, T ; réflexive et transitive, S4 ; d'équivalence, S5." },
        { t: "Une troisième valeur de vérité.", pourquoi: "La sémantique reste bivalente en chaque monde." },
        { t: "Un symbole nouveau pour l'implication.", pourquoi: "C'est Lewis qui a introduit $⥽$, bien avant." },
      ],
    },
    {
      id: "h29",
      niveau: 4,
      notions: ["lewis"],
      type: "vraifaux",
      affirmation: "L'implication stricte de Lewis supprime tous les paradoxes de l'implication matérielle.",
      juste: false,
      pourquoi: "Elle en supprime certains (par exemple $p → (q → p)$ n'est plus valide en version stricte), mais en garde d'autres : une impossibilité implique strictement tout, et un énoncé nécessaire est impliqué strictement par tout.",
    },
    {
      id: "h32",
      niveau: 4,
      notions: ["aristote", "kripke"],
      type: "construire-kripke",
      vraies: ["□(p ∨ ¬p)"],
      fausses: ["□p", "□¬p"],
      consigne: "Construis un modèle et un monde où $□(p ∨ ¬p)$ est vraie, mais ni $□p$ ni $□¬p$ (la solution d'Aristote à la bataille navale).",
    },
    {
      id: "h33",
      niveau: 4,
      notions: ["leibniz", "kripke"],
      type: "construire-kripke",
      vraies: ["□p", "◇q", "◇¬q"],
      fausses: [],
      systeme: "S5",
      consigne: "Chez Leibniz, il y a des vérités de raison ($p$ nécessaire) et des vérités de fait ($q$ contingente). Construis un modèle d'équivalence et un monde où $□p$, $◇q$ et $◇¬q$ sont vraies.",
    },
  ],
};
