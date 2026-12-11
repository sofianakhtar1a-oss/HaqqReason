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
    { id: "puissance-acte", nom: "Aristote : l'être en puissance et le besoin du possible" },
    { id: "contingens", nom: "Possible et contingent : les trois sens médiévaux" },
    { id: "hors-occident", nom: "Au-delà de l'Occident : jaïnisme, bouddhisme, logique arabe" },
    { id: "godel-1932", nom: "Gödel et l'axiomatisation de S4 avec □ primitif" },
    { id: "peres-semantique", nom: "Les pères de la sémantique : Meredith, Prior, Hintikka, Kanger, Montague, Kripke" },
    { id: "noms-relation", nom: "Les noms de la relation entre mondes" },
    { id: "applications-hist", nom: "Où l'on utilise les logiques modales : applications et références" },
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
          b: "h",
          t: "Pourquoi Aristote a besoin du possible",
        },
        {
          b: "p",
          t: "Le point de départ est métaphysique. Il existe des choses qui peuvent être et ne pas être : un manteau peut être coupé ou s'user, un homme assis peut se lever. Deux idées fondent cette thèse. D'abord, l'**accident** est ce qui peut appartenir ou ne pas appartenir à un sujet, de sorte que tout ne se divise pas en nécessaire et impossible. Ensuite, il existe des êtres **en puissance** (la statue dans le bloc de marbre), qui ne sont pas encore en acte sans être pour autant rien.",
        },
        {
          b: "p",
          t: "Les mégariques répondent que n'est possible que ce qui est actuellement réalisé : le non-réalisé serait impossible. Aristote réplique (*Métaphysique*, Θ 3) que cette thèse supprimerait le mouvement et le devenir : un constructeur qui ne construit pas en ce moment n'aurait plus le pouvoir de construire. Il faut donc admettre un possible non actuel, à égale distance de l'être en acte et du non-être, et c'est ce possible que visent les propositions « problématiques » de sa syllogistique.",
        },
        {
          b: "rem",
          t: "Les deux mots grecs de la modalité, *dunaton* (« possible ») et *endechomenon* (« contingent »), ne répondent pas régulièrement aux deux sens du possible : le sens **unilatéral** (« non impossible ») et le sens **bilatéral** (« ni nécessaire ni impossible »). D'un contexte à l'autre, et parfois dans un même passage, chacun des deux mots peut porter l'un ou l'autre sens. Cette ambiguïté explique une partie des débats sur la lecture de la syllogistique modale d'Aristote.",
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
          t: "Le disciple d'Aristote, **Théophraste**, a développé une syllogistique modale en partie différente de celle de son maître : pour lui, la conclusion suit la plus faible des deux prémisses. Les **stoïciens** ont discuté la nature du possible : Chrysippe tient pour possible ce qui est susceptible d'être vrai si rien d'extérieur ne l'empêche. Surtout, Théophraste fait triompher le possible **unilatéral** : dans sa syllogistique, le terme premier est le possible (ou le contingent), entendu comme simple négation de l'impossible, si bien que le nécessaire implique le possible. Les médiévaux en héritent, et représentent les modalités par un **carré**, imité de celui qu'Apulée de Madaure (IIᵉ siècle) avait dessiné pour les propositions quantifiées A, E, I, O, plutôt que par un triangle. Rien de cela n'est repris tel quel dans la logique moderne, mais tout y a laissé des traces.",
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
          b: "histoire",
          titre: "au-delà de l'Occident",
          t: [
            "Les modalités ne sont pas une affaire occidentale. Dans l'Inde jaïne, la doctrine du **syādvāda** tient toute assertion pour relative à un point de vue et la complète par un « peut-être » (*syāt*) : on en tire sept formes (« peut-être est », « peut-être n'est pas », « peut-être est et n'est pas », « peut-être est indicible », etc.), parfois lues comme une logique modale ou plurivalente. Le bouddhisme discute le **tétralemme** (*catuṣkoṭi*) : est, n'est pas, est et n'est pas, ni est ni n'est pas.",
            "Ces rapprochements avec la logique modale moderne restent **interprétatifs** : ces traditions ne forment pas des systèmes comparables aux nôtres, et il faut se garder d'y lire du Kripke. Du côté arabe, on a vu le rôle d'Ibn Sīnā et d'al-Fārābī, qui donnent aux modalités une grande place.",
          ],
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
        {
          b: "h",
          t: "Les trois sens de « contingent »",
        },
        {
          b: "p",
          t: "Le vocabulaire latin se fixe lentement. Il évolue en trois temps, qui ont en partie coexisté.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contingent = possible (XIIᵉ siècle)", t: "*Possibile* et *contingens* traduisent *dunaton* et *endechomenon* et sont synonymes : le possible **unilatéral**, « non impossible », dans la ligne de Théophraste." },
            { titre: "Contingent bilatéral", t: "Certains auteurs opposent peu à peu *possibile* (unilatéral) à *contingens* (« peut être et peut ne pas être », bilatéral). La *Dialectica monacensis* (fin du XIIᵉ siècle) donne les deux acceptions du mot ; Occam (XIVᵉ siècle) emploie ainsi les deux termes." },
            { titre: "Contingent = non nécessaire", t: "*Contingens* devient la simple négation du nécessaire : « il est contingent que $p$ » équivaut à « il est possible que non-$p$ » ($◇¬p$). Guillaume de Shyreswood et Pierre d'Espagne (XIIIᵉ siècle) en sont des témoins, et c'est le sens qui s'impose dans le carré médiéval (nécessaire et impossible en haut, possible et contingent en bas)." },
          ],
        },
        {
          b: "rem",
          t: "Gardies retient le troisième usage pour son carré : possible vaut $◇p$, contingent vaut $◇¬p$. Ne conclus pas à une succession nette : Occam, au XIVᵉ siècle, emploie encore le sens bilatéral, et le chapitre « Nécessaire, possible, contingent » rappelle pourquoi il faut dire à chaque fois dans quel sens on prend « contingent ».",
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
        {
          b: "histoire",
          titre: "Gödel (1932) : prendre □ comme primitif",
          t: [
            "En 1932, dans un exposé au colloque de Karl Menger à Vienne (un résumé d'une page environ), Kurt Gödel axiomatise S4 en prenant $□$ (noté $L$) comme primitif : (A1) toute tautologie ; (A2) $□(φ → ψ) → (□φ → □ψ)$ ; (A3) $□φ → φ$ ; (A4) $□φ → □□φ$ ; (R1) le modus ponens ; (R2) la nécessitation, de $φ$ on tire $□φ$.",
            "Cette axiomatisation est plus simple que celle de Lewis, et c'est celle qu'on utilise aujourd'hui. Elle met en évidence les **couches** : en retirant A4, on obtient T (le système de Feys) ; en retirant A4 et A3, on obtient K (la lettre est de Lemmon, en l'honneur de Kripke, qui l'avait étudié sans le nommer).",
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
          b: "rem",
          t: "Jusqu'aux années 1960, la logique modale est **purement syntaxique** : on définit des systèmes par des axiomes et des règles (thèse, dérivation, système), sans savoir précisément ce que les formules signifient. Les notions **sémantiques** (modèle, vérité, validité, cadre) arrivent avec Kripke, et la complétude relie les deux. La sémantique des mondes possibles naît de la rencontre de deux traditions : la sémantique formelle de l'école polonaise (Tarski : la vérité dans un modèle) et l'axiomatique des systèmes de Lewis (ce que l'on peut démontrer), avec pour passerelle le lien algébrique de Jónsson et Tarski.",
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
          b: "histoire",
          titre: "Kanger, Montague et l'algèbre",
          t: [
            "Le Suédois Stig Kanger donne en 1955 des séminaires à Stockholm sur l'interprétation modèle-théorique de la logique modale, publiés en 1957 (*Provability in Logic*). Richard Montague en propose, la même année, une interprétation complète de la logique modale propositionnelle dans un cours à l'université de Californie à Los Angeles (UCLA). Le lien entre l'algèbre de la logique et la sémantique remonte à Jónsson et Tarski (1951), que Kanger cite : leurs théorèmes de représentation des algèbres booléennes à opérateurs contiennent, vus rétrospectivement (Copeland, 2006), les correspondances de base entre axiomes modaux et propriétés de la relation.",
            "Chez Kanger et Montague, la relation porte pourtant sur des **modèles** et non sur des mondes d'un même modèle, ce qui les distingue de Kripke.",
          ],
        },
        {
          b: "rem",
          t: "La sémantique standard n'est pas l'œuvre d'un seul : elle est mise au point, indépendamment, entre 1955 et 1959, par Carew Meredith et Arthur Prior (travail commun de 1956, auquel Jack Copeland donne la priorité), par Jaakko Hintikka et par Saul Kripke. Les versions les mieux connues sont celles de Hintikka (1957, puis 1961) et de Kripke.",
        },
        {
          b: "rem",
          t: "Les motivations diffèrent. Hintikka cherche une sémantique pour le **savoir et la croyance** : la nécessité y est « vrai dans toutes les alternatives compatibles avec ce que l'agent sait ». Kripke vise la **nécessité métaphysique**, dans la ligne de Leibniz : « vrai dans tous les mondes possibles ». La technique est la même, et c'est le sens de la relation qui change.",
        },
        {
          b: "rem",
          t: "Le contraste avec Leibniz éclaire l'apport de Kripke. Chez Leibniz (et chez Carnap), tous les mondes possibles sont accessibles à tous, ce qui correspond à S5. Chez Kripke, la relation est **quelconque** : ce qui est possible varie d'un monde à l'autre, et l'on obtient des sémantiques pour K, T, S4, B, D et bien d'autres.",
        },
        {
          b: "rem",
          t: "La relation a changé de nom. Hintikka la nomme **relation d'alternativité** (entre états de choses possibles) ; en logique déontique, on parle de **copermissibilité** (deux mondes sont co-permis, 1957). Arthur Prior (1962), après une suggestion de Peter Geach (1960), la baptise **accessibilité** : c'est le nom resté.",
        },
        {
          b: "rem",
          t: "Le texte de 1959 est précédé d'un résumé de deux pages, « Semantical Analysis of Modal Logic » (*Journal of Symbolic Logic*, 24, p. 323-324), rédigé par Kripke, né en 1940, alors âgé d'environ dix-huit ou dix-neuf ans : la sémantique de mondes accessibles s'y annonce déjà. L'article complet de la même année démontre la complétude de S5 quantifié ; la généralisation à K, T, S4 et B date de 1963.",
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
          b: "p",
          t: "Dans cette perspective, Johan van Benthem comprend la logique modale comme un langage pour décrire des structures relationnelles (graphes, systèmes de transitions) : c'est à l'origine de son théorème de caractérisation, selon lequel les formules modales sont exactement les formules du premier ordre invariantes par bisimulation. Ce point de vue a été combiné à la théorie de la représentation du discours d'un côté, à la sémantique de jeux de Hintikka (GTS) de l'autre.",
        },
        {
          b: "histoire",
          titre: "logique modale et langage naturel",
          t: [
            "Dans les années 1970, Richard Montague propose de traiter la langue naturelle comme un langage formel doté d'une sémantique en mondes possibles : chaque phrase reçoit une **intension**, une fonction des mondes vers les valeurs de vérité. Hans Kamp prolonge ce programme avec la **théorie de la représentation du discours** (DRT, 1981), qui rend compte de la référence aux antécédents d'un discours (les anaphores). Elle est employée en linguistique informatique, en intelligence artificielle et en philosophie.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Nécessaire et possible (vers 1912)", t: "Les modalités aléthiques de Lewis. Domaine : philosophie, logique." },
            { titre: "Toujours et parfois (vers 1960)", t: "Les modalités temporelles de Prior. Elles servent à la vérification de programmes." },
            { titre: "Sait et croit (vers 1960)", t: "L'épistémique et le doxastique de Hintikka : systèmes distribués (que sait chaque processus ?), systèmes multi-agents." },
            { titre: "Obligatoire et permis (vers 1950-1970)", t: "Le déontique de von Wright et d'Anderson : normes, droit, systèmes multi-agents." },
            { titre: "Après toute exécution de l'action α (vers 1976-1980)", t: "La logique dynamique de Pratt : raisonnement sur les programmes. Une autre application est la sémantique du langage naturel (Montague, Kratzer)." },
          ],
        },
        {
          b: "rem",
          t: "Une réserve : en logique au sens strict (les méthodes de raisonnement qui conduisent à la vérité), les modalités ont peu d'applications directes, car un scientifique se demande si une proposition est vraie, non si elle est nécessaire. Alberto Bressan (*A General Interpreted Modal Calculus*, 1972) défend le point de vue opposé et cherche à donner à la physique un langage modal.",
        },
        {
          b: "histoire",
          titre: "les modalités comme objet de rationalité : Gardies",
          t: [
            "Jean-Louis Gardies publie en 1979 un *Essai sur la logique des modalités* (PUF). Il y poursuit l'analyse de la rationalité modale, après celle des normes puis celle du temps : une première partie rapproche les grands ordres de modalités (ontique, temporel, déontique, épistémique), en soulignant leurs ressemblances et leurs différences cachées ; une seconde étudie leur jeu composé, c'est-à-dire leur fonctionnement simultané dans un même raisonnement (normes et temps, normes et savoir). Il s'appuie sur la sémantique de Hintikka et de Kripke, avec peu d'appareil technique, dans une tradition qui va de Leibniz et de Bolzano à Carnap et à Husserl. C'est un ouvrage de synthèse en français.",
          ],
        },
        {
          b: "rem",
          t: "Pour aller plus loin, parmi les ouvrages de référence : Robert Feys, *Modal Logics* (1965), première synthèse du domaine et qui fixe la notation $L$ et $M$ ; E. J. Lemmon, avec D. Scott et K. Segerberg, *An Introduction to Modal Logic* (« Lemmon notes », publiées en 1977), qui présente K, T, S4, S5, B et la complétude par modèles canoniques ; Brian Chellas, *Modal Logic: An Introduction* (1980) ; Richard McArthur, *Tense Logic* (1976), pour la logique temporelle ; Jules Vuillemin, *Nécessité ou contingence : l'aporie de Diodore et les systèmes philosophiques* (1984), qui reconstruit l'argument dominateur ; Alberto Bressan (1972). Avec Hughes et Cresswell, ce sont le socle des manuels.",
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
      id: "h41",
      niveau: 1,
      notions: ["puissance-acte"],
      type: "vraifaux",
      affirmation: "Pour répondre aux mégariques, Aristote admet qu'il existe des êtres en puissance, qui ne sont pas encore en acte sans être rien.",
      juste: true,
      pourquoi: "Si seul était possible ce qui est actuellement réalisé, le constructeur qui ne construit pas n'aurait plus le pouvoir de construire, et le devenir serait supprimé.",
    },
    {
      id: "h42",
      niveau: 1,
      notions: ["godel-1932"],
      type: "qcm",
      question: "Dans l'axiomatisation de Gödel (1932) de S4 avec $□$ primitif, qu'obtient-on en retirant l'axiome $□φ → □□φ$ ?",
      options: [
        { t: "Le système T.", juste: true, pourquoi: "Il reste K (distribution), $□φ → φ$ et la nécessitation : c'est T." },
        { t: "Le système K.", pourquoi: "K s'obtient en retirant aussi $□φ → φ$." },
        { t: "Le système S5.", pourquoi: "S5 est plus fort que S4, on ne l'obtient pas en retirant un axiome." },
        { t: "Un système sans règle de nécessitation.", pourquoi: "La règle R2 reste." },
      ],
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
      id: "h43",
      niveau: 2,
      notions: ["peres-semantique"],
      type: "vraifaux",
      affirmation: "La sémantique standard des mondes possibles est entièrement l'œuvre de Kripke.",
      juste: false,
      pourquoi: "Elle est mise au point entre 1955 et 1959 par Meredith et Prior, Hintikka et Kripke, de façon indépendante, avec les travaux de Kanger et de Montague.",
    },
    {
      id: "h44",
      niveau: 2,
      notions: ["peres-semantique"],
      type: "qcm",
      question: "Qu'est-ce qui distingue la motivation de Hintikka de celle de Kripke ?",
      options: [
        { t: "Hintikka vise le savoir et la croyance ; Kripke, la nécessité métaphysique, à la manière de Leibniz.", juste: true, pourquoi: "La technique est la même ; ce qui change est le sens de la relation entre mondes." },
        { t: "Hintikka n'utilise pas de relation entre mondes.", pourquoi: "Il parle d'alternativité : c'est précisément une relation." },
        { t: "Kripke vise le temps, Hintikka l'espace.", pourquoi: "Ni l'un ni l'autre." },
        { t: "Aucune différence.", pourquoi: "Les deux lectures de $□$ diffèrent : savoir contre métaphysique." },
      ],
    },
    {
      id: "h45",
      niveau: 2,
      notions: ["noms-relation"],
      type: "qcm",
      question: "Qui a donné à la relation entre mondes le nom d'« accessibilité » ?",
      options: [
        { t: "Arthur Prior (1962), après une suggestion de Peter Geach (1960).", juste: true, pourquoi: "C'est le nom resté." },
        { t: "Hintikka, qui parlait de « relation d'alternativité ».", pourquoi: "Alternativité est son propre terme, différent." },
        { t: "Leibniz, dans la *Théodicée*.", pourquoi: "Leibniz ne formalise aucune relation entre mondes." },
        { t: "Gödel, en 1932.", pourquoi: "Gödel donne une axiomatique, sans mondes." },
      ],
    },
    {
      id: "h46",
      niveau: 2,
      notions: ["hors-occident"],
      type: "vraifaux",
      affirmation: "Le syādvāda jaïn et le tétralemme bouddhique sont exactement des logiques modales au sens de Kripke.",
      juste: false,
      pourquoi: "Ces rapprochements sont interprétatifs : on y lit parfois une logique modale ou plurivalente, mais ces traditions ne forment pas des systèmes comparables aux systèmes formels modernes.",
    },
    {
      id: "h47",
      niveau: 2,
      notions: ["hors-occident", "medievaux"],
      type: "qcm",
      question: "Que désigne le tétralemme (*catuṣkoṭi*) de la tradition bouddhique ?",
      options: [
        { t: "Les quatre positions : est, n'est pas, est et n'est pas, ni est ni n'est pas.", juste: true, pourquoi: "C'est la liste des quatre options discutées." },
        { t: "Les sept formes du « peut-être ».", pourquoi: "Ce sont celles du syādvāda jaïn." },
        { t: "Un syllogisme à quatre termes.", pourquoi: "Rien à voir." },
      ],
    },
    {
      id: "h48",
      niveau: 2,
      notions: ["applications-hist"],
      type: "qcm",
      question: "Quelle modalité est liée à la vérification de programmes et aux systèmes distribués ?",
      options: [
        { t: "Les modalités temporelles (toujours, parfois) et épistémiques (que sait chaque processus ?).", juste: true, pourquoi: "Ce sont les deux familles les plus employées dans ces domaines." },
        { t: "Les modalités déontiques seules.", pourquoi: "Elles servent surtout aux normes et au droit." },
        { t: "La syllogistique modale d'Aristote.", pourquoi: "Elle est hors sujet ici." },
      ],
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
      id: "h49",
      niveau: 3,
      notions: ["contingens"],
      type: "qcm",
      question: "Au XIIIᵉ siècle, dans l'usage qui s'impose pour le carré médiéval, que veut dire « il est contingent que $p$ » ?",
      options: [
        { t: "Il est possible que non-$p$ ($◇¬p$) : la simple négation du nécessaire.", juste: true, pourquoi: "C'est le troisième sens, que Gardies retient." },
        { t: "Il est impossible que $p$.", pourquoi: "C'est le contraire." },
        { t: "$p$ est nécessaire.", pourquoi: "Le contingent s'oppose au nécessaire." },
        { t: "$p$ est vrai maintenant.", pourquoi: "Il s'agit d'un statut modal, non d'une vérité actuelle." },
      ],
    },
    {
      id: "h50",
      niveau: 3,
      notions: ["contingens", "aristote"],
      type: "vraifaux",
      affirmation: "Chez Aristote, *dunaton* désigne toujours le possible unilatéral et *endechomenon* toujours le bilatéral.",
      juste: false,
      pourquoi: "D'un contexte à l'autre, et parfois dans un même passage, chaque mot porte l'un ou l'autre sens ; cette ambiguïté explique des débats sur sa syllogistique modale.",
    },
    {
      id: "h51",
      niveau: 3,
      notions: ["puissance-acte"],
      type: "qcm",
      question: "Que reprochent les mégariques à la notion de possible non actuel, et que répond Aristote (*Métaphysique*, Θ 3) ?",
      options: [
        { t: "Pour eux, le non-réalisé est impossible ; Aristote réplique que cela supprimerait le mouvement et le devenir.", juste: true, pourquoi: "Le constructeur au repos n'aurait plus le pouvoir de construire." },
        { t: "Pour eux, tout est possible ; Aristote réplique que tout est nécessaire.", pourquoi: "Inversé : les mégariques restreignent le possible." },
        { t: "Pour eux, le possible est ce qui est nécessaire ; Aristote l'accepte.", pourquoi: "Aristote la refuse." },
      ],
    },
    {
      id: "h52",
      niveau: 3,
      notions: ["godel-1932"],
      type: "vraifaux",
      affirmation: "Dans la présentation de Gödel (1932), en retirant les axiomes $□φ → □□φ$ et $□φ → φ$ mais en gardant la distribution et la nécessitation, on obtient le système K.",
      juste: true,
      pourquoi: "Distribution et nécessitation sur les tautologies définissent K ; T ajoute $□φ → φ$ et S4 ajoute encore $□φ → □□φ$.",
    },
    {
      id: "h53",
      niveau: 3,
      notions: ["noms-relation"],
      type: "vraifaux",
      affirmation: "Hintikka et les logiciens déontiques appelaient la relation entre mondes « relation d'alternativité » ou de « copermissibilité », avant le nom d'accessibilité.",
      juste: true,
      pourquoi: "Alternativité chez Hintikka (états de choses possibles), copermissibilité en déontique (mondes co-permis), accessibilité chez Prior en 1962.",
    },
    {
      id: "h54",
      niveau: 3,
      notions: ["applications-hist"],
      type: "vraifaux",
      affirmation: "Pour Bressan (1972), les modalités n'ont aucune place en physique.",
      juste: false,
      pourquoi: "Bressan défend le point de vue contraire : son calcul modal interprété cherche à donner à la physique un langage modal ; c'est la remarque de réserve sur l'usage scientifique qui lui est opposée.",
    },
    {
      id: "h55",
      niveau: 3,
      notions: ["peres-semantique"],
      type: "vraifaux",
      affirmation: "Avant 1960, la logique modale est essentiellement syntaxique : on définit des systèmes par des axiomes sans modèles pour dire ce que les formules signifient.",
      juste: true,
      pourquoi: "Les notions sémantiques (modèle, validité, cadre) arrivent avec Kripke, la complétude reliant les deux approches.",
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
