import type { Chapitre, StructureSaisie } from "../types";

const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

/** Quatre éléments : deux atomes, et deux choses distinctes qui ont les mêmes parties propres (la statue et l'argile). */
const coincidents: StructureSaisie = {
  domaine: ["1", "2", "3", "4"],
  constantes: { a: "1", b: "2", statue: "3", argile: "4" },
  predicats: { P: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["1", "3"], ["2", "3"], ["1", "4"], ["2", "4"]] },
};

const sous = ["a", "b", "c", "ab", "ac", "bc", "abc"];
const sept: StructureSaisie = {
  domaine: sous,
  predicats: {
    P: sous.flatMap((x) => sous.filter((y) => [...x].every((l) => y.includes(l))).map((y) => [x, y])),
  },
};

export const questions: Chapitre = {
  id: "questions",
  titre: "Composition, coïncidence, et Rāzī",
  resume:
    "Les grandes questions de la méréologie : la constitution et la coïncidence (la statue et l'argile), l'identité à travers le temps et les parties temporelles, la composition comme identité, la logique plurielle de Boolos ; la méréologie de Fakhr al-Dīn al-Rāzī : l'inhérence, le tout comme somme, l'antinomie des accidents multi-localisés.",
  notions: [
    { id: "coincidence", nom: "Constitution et coïncidence : la statue et l'argile" },
    { id: "reponses", nom: "Monisme, pluralisme, éliminativisme" },
    { id: "endurance", nom: "Endurantisme et perdurantisme : les parties temporelles" },
    { id: "theseus", nom: "Le bateau de Thésée et l'essentialisme méréologique" },
    { id: "cai", nom: "La composition comme identité" },
    { id: "innocence", nom: "L'innocence ontologique de la méréologie" },
    { id: "plurielle", nom: "Logique plurielle (Boolos) et axiome de fusion unique" },
    { id: "razi-inherence", nom: "Rāzī : l'inhérentisme (composition restreinte)" },
    { id: "razi-reduction", nom: "Rāzī : le tout est la somme de ses parties" },
    { id: "razi-antinomie", nom: "Rāzī : l'antinomie des accidents multi-localisés" },
    {
      "id": "signes-identite",
      "nom": "= (identité ordinaire), identité plurielle, coïncidence : trois notions, un seul signe ="
    },
  ],
  sections: [
    {
      id: "coincidence",
      titre: "Constitution et coïncidence",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Les systèmes méréologiques » a présenté le contre-exemple à l'extensionnalité. Voici le détail du débat, car il structure toute la métaphysique des objets matériels.",
        },
        {
          b: "p",
          t: "Un sculpteur façonne une statue, *Goliath*, dans un bloc d'argile, *Lumpl* (les noms sont de Gibbard, 1975, « Contingent Identity »). On l'écrase : Lumpl survit, Goliath n'existe plus. Ils ont donc des propriétés différentes (Lumpl peut survivre à l'aplatissement, Goliath non), alors qu'ils semblent occuper le même lieu et avoir les mêmes parties. Par la loi de Leibniz (voir « L'identité et le dénombrement » dans la logique des prédicats), ils sont distincts : on a deux objets coïncidents.",
        },
        {
          b: "def",
          titre: "coïncidence",
          t: "Deux choses **coïncident** (à un moment) quand elles ont les mêmes parties propres (à ce moment) sans être identiques. C'est exactement ce que SSP interdit. Dans le modèle ci-dessous (deux atomes $a$ et $b$ ; un modèle de MM, non d'EM), la statue et l'argile coïncident : elles ont les mêmes parties propres $a$ et $b$ sans être identiques.",
        },
        {
          b: "evaluateur-po",
          structure: coincidents,
          formules: [
            `∃x∃y(x ≠ y ∧ ∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} ↔ ${Pp("z", "y")}))`,
            "∀x∀y(∀z(P(z, x) ↔ P(z, y)) → x = y)",
            "P(statue, argile)",
          ],
          legende: "Il existe deux choses distinctes qui ont les mêmes parties propres (vrai) ; mais deux choses qui ont **exactement** les mêmes parties (impropres comprises) sont identiques (vrai : c'est l'antisymétrie) ; la statue n'est pas une partie de l'argile (faux).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Monisme (identité)", t: "Il n'y a qu'un objet. Les propriétés qui semblent différer se disent autrement : selon le « sortal » dont on part (« statue », « motte »), le même objet est dit survivre ou non (Geach, identité relative ; Lewis, théorie des contreparties, qui en fait des cas de *contreparties* différentes pour un même objet)." },
            { titre: "Pluralisme (constitution)", t: "Il y a deux objets, dont l'un, la statue, est **constitué** par l'autre. La constitution n'est pas l'identité (Wiggins, Baker 2000, Fine 2003). Le prix : accepter des objets coïncidents, donc rejeter l'extensionnalité au sens fort." },
            { titre: "Éliminativisme", t: "Ni la statue ni l'argile, au sens ordinaire, n'existent : il n'y a que des atomes arrangés en forme de statue (van Inwagen, qui ne garde que les simples et les organismes, Merricks ; voir le nihilisme et l'organicisme dans « Sommes et fusions »)." },
            { titre: "Quatre-dimensionnalisme", t: "Les deux objets sont composés de parties temporelles et ne coïncident que **pendant la période** où la statue existe. Goliath est une partie temporelle de Lumpl : il n'y a pas deux choses aux mêmes parties propres (section suivante)." },
          ],
        },
        {
          b: "piege",
          titre: "ce que prouve l'exemple, et ce qu'il ne prouve pas",
          t: "L'argument de Gibbard est une preuve de non-identité **si** on admet que Goliath et Lumpl ont des propriétés différentes. Le monisme nie la prémisse, ou dit qu'« avoir des propriétés modales » dépend du nom employé. La méréologie ne tranche pas : elle donne seulement le vocabulaire (même $Pp$, même $O$) dans lequel chaque camp s'exprime, et dit exactement quel axiome (SSP) chacun accepte.",
        },
      ],
    },
    {
      id: "temps",
      titre: "Le temps : endurance et perdurance",
      blocs: [
        {
          b: "p",
          t: "La méréologie de M à GEM est **atemporelle** : $P(x, y)$ est vraie ou fausse, sans date. Or les parties d'un objet changent : un arbre perd une branche, un navire change de planches. Comment en rendre compte ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Endurantisme", t: "Un objet persiste en étant **tout entier présent** à chaque instant de son existence. Il n'a pas de parties temporelles. Ses parties changent : la partie devient une relation à trois places, $P(x, y, t)$ (« $x$ est partie de $y$ à $t$ »), et les axiomes valent à chaque instant (Thomson 1998, Simons 1987)." },
            { titre: "Perdurantisme (quatre-dimensionnalisme)", t: "Un objet persiste en **s'étendant dans le temps** : il a des **parties temporelles**, comme il a des parties spatiales (Quine, Lewis 1986, Sider 2001). Un arbre est une chose à quatre dimensions, faite de ses stades. La partie reste atemporelle : $P(x, y)$ est vraie tout court." },
            { titre: "Théorie des stades", t: "Les noms désignent des stades, et « persister » se dit par une relation de contrepartie temporelle entre stades (Sider 1996, Hawley 2001)." },
          ],
        },
        {
          b: "p",
          t: "Le perdurantisme a un avantage logique : il garde les axiomes tels quels. Les parties temporelles se traitent comme les parties spatiales, et l'extensionnalité, appliquée à des objets à quatre dimensions, devient plausible (Goliath est une partie temporelle de Lumpl). Il s'attaque aussi au **problème des intrinsèques temporaires** (Lewis 1986) : comment la même chose peut-elle être assise puis debout, si « assis » et « debout » sont incompatibles ? Pour le perdurantiste, ce sont ses stades qui ont ces formes ; l'endurantiste doit relativiser les propriétés au temps.",
        },
        {
          b: "ex",
          titre: "des stades et des atomes",
          t: "Si le temps est discret, avec trois instants $t_1, t_2, t_3$ et si le stade de l'objet à chaque instant est un atome, alors l'objet, fusion de ses trois stades, a les sept parties temporelles non vides de l'ensemble des stades : il y a un modèle de GEM à sept éléments (voir « Atomes et divisibilité sans fin »).",
        },
        {
          b: "h",
          t: "Le bateau de Thésée et l'essentialisme méréologique",
        },
        {
          b: "p",
          t: "Plutarque rapporte (*Vie de Thésée*) que les Athéniens conservèrent le navire de Thésée en remplaçant, une à une, ses planches pourries. Hobbes (*De Corpore*, 1655) y ajoute : et si on assemblait les planches retirées pour en faire un navire ? Lequel est le navire de Thésée ? L'extensionnalité semble dire que le premier a perdu son identité dès qu'il a perdu une partie.",
        },
        {
          b: "def",
          titre: "essentialisme méréologique",
          t: "**Essentialisme méréologique** (Chisholm, « Parts as Essential to Their Wholes », 1973 ; *Person and Object*, 1976) : un objet ne peut pas exister sans ses parties : toute partie lui est essentielle. Le premier navire n'est alors pas le même après le remplacement de ses planches. C'est une conséquence extrême de l'extensionnalité si on la lit comme une thèse modale et temporelle ; les endurantistes l'évitent en réservant l'identité à une continuité de forme ou de fonction, les perdurantistes en identifiant le navire à un objet à quatre dimensions, fait de stades successifs.",
        },
      ],
    },
    {
      id: "cai",
      titre: "La composition comme identité",
      blocs: [
        {
          b: "p",
          t: "Plusieurs auteurs (Baxter 1988, Wallace 2011, Cotnoir 2013) soutiennent que la composition **est** une identité : un tout n'est rien de plus que ses parties prises ensemble, une fusion est identique aux choses qu'elle fusionne. Lewis (1991) la tient seulement pour presque une identité. C'est la thèse la plus radicale sur le lien entre le tout et ses parties, et la façon de comprendre l'extensionnalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse forte", t: "Les $xx$ composent $y$ **si et seulement si** les $xx$ sont identiques à $y$ (identité entre une pluralité et un objet, au sens plein de l'identité)." },
            { titre: "Thèse faible (Lewis)", t: "La composition ressemble à l'identité : elle en a des propriétés (innocence ontologique, unicité), sans en être une." },
            { titre: "Objection du nombre", t: "Les parties sont **plusieurs**, leur fusion est **une** : par la loi de Leibniz, elles ne peuvent pas être identiques. Réponse : le nombre dépend de la façon de compter (compter *sous une description*)." },
          ],
        },
        {
          b: "histoire",
          titre: "l'innocence ontologique",
          t: "Lewis soutient que si la composition est « quasi identité », alors affirmer que la fusion existe en plus de ses parties n'ajoute rien à l'inventaire : « innocence ontologique ». La formule vient de *Parts of Classes* (1991, p. 81). Yi (1999) conteste cette innocence.",
        },
        {
          b: "rem",
          t: "Le débat est surtout une question de logique des **pluriels** : « être identique à plusieurs choses » n'a de sens que dans une logique qui parle de pluralités (section suivante). Sider (2007) et Cotnoir (2013) y montrent des tensions : si une pluralité est identique à l'objet qu'elle compose, la loi de Leibniz force à attribuer à l'une les propriétés de l'autre, ce qui trouble la distinction entre singulier et pluriel.",
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "x = y : l'identité ordinaire",
              "t": "Deux noms pour un seul objet. C'est la relation du premier ordre, qu'on lit avec la loi de Leibniz (indiscernabilité des identiques)."
            },
            {
              "titre": "Les xx = y : l'identité plurielle",
              "t": "Chez Baxter ou Cotnoir, une pluralité est identique à un objet quand ils composent ce dernier. La relation n'est plus entre un objet et un objet : le même signe = relie plusieurs choses et une chose. Elle est censée garder les lois de l'identité, ce qui est discuté."
            },
            {
              "titre": "Coïncidence : pas =",
              "t": "Goliath et Lumpl coïncident : mêmes parties propres, mais ils ne sont pas identiques (Goliath ne survit pas à l'aplatissement). La coïncidence n'est donc pas =, et c'est justement ce qu'elle a de problématique."
            },
            {
              "titre": "Où l'erreur se cache",
              "t": "Confondre la coïncidence avec l'identité revient à adopter le monisme ; confondre l'identité plurielle avec l'identité ordinaire fait croire que la composition « est » une identité au sens strict, et rend l'innocence ontologique évidente : la discussion est précisément dans ce glissement."
            }
          ]
        },
      ],
    },
    {
      id: "plurielle",
      titre: "Logique plurielle et axiome unique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Sommes et fusions » a vu que GEM est, au premier ordre, un schéma. Pour parler de **toute pluralité**, il faut une logique où l'on quantifie sur plusieurs choses à la fois : la quantification **plurielle** de Boolos (1984), dont le chapitre « Est-ce encore de la logique ? » de la logique du second ordre donne la lecture ($∃X$ : « il y a des choses $X$… ») et le débat. Avec la sémantique pleine, l'axiome ci-dessous est celui qui donne le théorème de Tarski.",
        },
        {
          b: "formule",
          f: "∀X(∃x X(x) → ∃z(∀y(X(y) → P(y, z)) ∧ ∀u(P(u, z) → ∃y(X(y) ∧ ∃w(P(w, u) ∧ P(w, y))))))",
          l: "so",
          legende: "Le **principe de somme générale** : toutes choses $X$, s'il y en a au moins une, ont une fusion $z$. Un seul axiome remplace le schéma du premier ordre.",
        },
        {
          b: "rem",
          t: "On dit parfois que Lewis exploite cette logique pour dire que la fusion est « innocente » : parler d'une fusion n'est qu'une manière de parler *plusieurs* choses en une seule fois, sans en poser une de plus. Mais c'est l'objet d'une discussion qu'on ne reprend pas ici.",
        },
        {
          b: "retenir",
          t: [
            "La coïncidence est un modèle de M ou MM qui viole SSP : c'est l'objet d'un débat entre monisme, pluralisme et éliminativisme.",
            "Le temps se traite par des parties temporelles (perdurantisme) ou par une partie relativisée au temps (endurantisme).",
            "La composition comme identité : la fusion n'est rien de plus que ses parties ; elle suppose une logique des pluriels.",
          ],
        },
      ],
    },
    {
      id: "razi",
      titre: "La méréologie de Fakhr al-Dīn al-Rāzī",
      blocs: [
        {
          b: "p",
          t: "Ce qui suit rend compte, d'après l'étude de Zamboni (« Falling to Pieces », *Nazariyat* 11/2, 2025), de la méréologie de Fakhr al-Dīn al-Rāzī (vers 1149-1210) dans le *Mulakhkhaṣ* et les *Maṭālib al-ʿāliya*. Elle n'est pas formalisée : les comparaisons avec la méréologie moderne sont de l'interprète. Ses propriétés fondamentales de la partie (antériorité, absence de partie négative…) ont été vues au chapitre « La relation de partie » ; son atomisme final, au chapitre « Atomes et divisibilité sans fin ». Restent trois thèses.",
        },
        {
          b: "h",
          t: "1. L'inhérentisme : un tout n'est pas n'importe quelle collection",
        },
        {
          b: "p",
          t: "Pour Rāzī, un « vrai tout » n'est pas une collection quelconque : il exige que **l'une au moins de ses parties dépende des autres de façon asymétrique**, c'est-à-dire sans que les autres dépendent d'elle. Le cas typique est l'**inhérence** (*ḥulūl*) : une partie « formelle » inhère dans une ou plusieurs parties « matérielles » (la forme corporelle dans la matière première). Une dépendance envers un tiers extérieur (deux accidents dans une même substance) ne suffit pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Question 1 : l'inhérence est-elle toujours requise ?", t: "Oui : c'est la forme que prend la dépendance asymétrique entre parties dans presque tous les cas." },
            { titre: "Question 2 : suffit-elle ?", t: "Non : dans le cas de la fièvre (corruption des humeurs et élévation de la chaleur, deux attributs inhérents à un même sujet, dont l'un cause l'autre), la dépendance entre parties est une causalité, que l'inhérence ne fournit pas." },
            { titre: "Question 3 : les parties formelles sont-elles toujours distinctives ?", t: "Non : la capacité de différencier la quiddité composée des autres varie avec le contexte (genre ou différence selon ce qu'on veut distinguer)." },
            { titre: "Question 4 : la forme peut-elle causer la matière ?", t: "Non : la matière subsiste quand la forme est anéantie, alors qu'un effet ne survit pas à sa cause ; et la forme dépend déjà de la matière par l'inhérence, ce qui rendrait la causalité circulaire. Des causes de même espèce n'ont pas d'effets différents." },
          ],
        },
        {
          b: "ex",
          titre: "un orchestre",
          t: "Un orchestre est composé de musiciens individuels ; ce qui en fait un orchestre est une organisation d'ensemble (sa « structure combinatoire »), qui dépend des musiciens, non l'inverse. Une simple collection de musiciens, sans cette dépendance asymétrique, serait au mieux un tout construit par l'esprit (*iʿtibārī*).",
        },
        {
          b: "rem",
          t: "On rapproche volontiers cette thèse de la **composition restreinte** (van Inwagen, Koslicki : voir « Sommes et fusions ») : tous les ensembles ne composent pas un vrai tout. Mais Rāzī répond à sa propre question et n'emploie pas le vocabulaire moderne ; on ne lui attribue pas la réponse de van Inwagen.",
        },
        {
          b: "h",
          t: "2. Le réductionnisme : le tout est la somme de ses parties",
        },
        {
          b: "p",
          t: "D'origine kalāmique (Ibn al-Malāḥimī, atomiste : seuls existent les atomes, les accidents et Dieu), le réductionnisme dit que **le tout est identique à la somme de ses parties** : énumérer toutes les parties épuise le tout. Il s'oppose au non-réductionnisme d'Avicenne (le tout est autre chose, une entité émergente). Ibn al-Malāḥimī argumente : le tout et la somme sont inséparables dans la pensée, donc identiques. Rāzī refuse cette prémisse : père et fils sont inséparables sans être identiques.",
        },
        {
          b: "p",
          t: "Rāzī donne un argument par trichotomie : entre un tout et la somme de ses parties, il n'y a que trois relations possibles, l'**identité**, l'**inclusion** (la somme est interne au tout) et l'**extériorité** (la somme est externe) ; les deux dernières sont immédiatement fausses ; reste l'identité.",
        },
        {
          b: "piege",
          titre: "une trichotomie incomplète ?",
          t: "En méréologie classique, deux choses quelconques peuvent se **chevaucher partiellement** sans que l'une soit partie de l'autre et sans être disjointes : dans le modèle à sept éléments du chapitre « Les systèmes méréologiques », $ab$ et $bc$. La trichotomie « identité, inclusion, extériorité » n'est donc pas exhaustive pour des choses quelconques. Elle l'est pourtant pour un tout et la somme de *ses* parties : en EM, un tout est la fusion de ses parties, donc identique à leur somme (unicité de la fusion). Remarque du rédacteur du cours, ni de Rāzī ni de Zamboni : la conclusion de Rāzī est un théorème de la méréologie classique ; on ne dit pas que son argument est complet pour autant.",
        },
        {
          b: "p",
          t: "Deux conséquences. D'abord, une **définition réelle** qui énumère toutes les parties d'une chose n'est pas informative : le définiens, antérieur au défini, serait identique à lui. Ensuite, si le tout est la somme de ses parties, comment ses parties lui seraient-elles antérieures ? Rāzī distingue la **priorité distributive** (chaque partie est antérieure au tout) de la **priorité collective** (les parties prises ensemble le seraient) : seule la première est acceptée, car elle se lit comme la conjonction « $P_1$ est antérieure au tout et $P_2$ est antérieure au tout », et non comme une priorité de la somme, qui est le tout.",
        },
        {
          b: "piege",
          titre: "une tension non levée",
          t: "La distinction collectif/distributif écarte l'auto-antériorité mais pas l'objection de fond : sous un réductionnisme strict, la loi de Leibniz exigerait que les parties, prises ensemble, aient les propriétés du tout, y compris celle d'être antérieures à chacune de ses parties (voir plus haut Sider 2007, Cotnoir 2013). Cette difficulté est celle de la littérature moderne, non celle que Rāzī formule.",
        },
        {
          b: "h",
          t: "3. L'antinomie des accidents multi-localisés",
        },
        {
          b: "p",
          t: "Un **accident multi-localisé** est un accident numériquement un qui inhère en plusieurs sujets à la fois ; un accident **mono-localisé** n'a qu'un sujet. Rāzī rejette les premiers (sinon, un corps pourrait être en deux lieux ; et deux accidents mono-localisés seraient indiscernables d'un accident multi-localisé).",
        },
        {
          b: "p",
          t: "Or les « structures combinatoires » qui font les touts, l'unité du tout, son existence, la totalité elle-même devraient être de tels accidents : une seule structure appartient à plusieurs parties. D'où un **trilemme** : trois principes que Rāzī tient et qui sont incompatibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(1) Pas d'accident multi-localisé", t: "Il n'y a pas d'accident numériquement un dans plusieurs sujets." },
            { titre: "(2) Les parties formelles sont multi-localisées", t: "La structure, l'unité, l'existence et la totalité d'un tout sont des accidents qui inhèrent dans plusieurs parties à la fois." },
            { titre: "(3) Il y a de vrais touts", t: "Des touts existent au sens de l'inhérentisme." },
          ],
        },
        {
          b: "p",
          t: "Deux sorties échouent : poser un sujet unitaire pour l'accident, ou faire de l'accident un accident composé ; elles ne font que déplacer le problème. Le dilemme sur l'unité des parties assemblées : elles acquièrent toutes une unité unique (accident multi-localisé), chacune une portion (l'unité se divise), ou aucune (pas d'unité de composé, donc les simples ne sont parties de rien). L'antinomie reste ouverte dans l'article. Remarque du rédacteur du cours, non de Zamboni : l'argument d'indiscernabilité passe de ce qu'on ne saurait plus *distinguer* (indiscernabilité épistémique) à ce qui n'*existe* pas ; la littérature sur Leibniz sépare ces deux plans.",
        },
        {
          b: "rem",
          titre: "et le paradoxe de Ménon ?",
          t: "Rāzī est aussi l'auteur d'une discussion du paradoxe de Ménon et de l'« inconnu absolu ». Elle ne relève pas de la méréologie : on la trouvera dans la logique « Paradoxes et vérité », au chapitre « Paradoxes de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Inhérentisme : un tout exige une dépendance asymétrique entre ses parties, en général l'inhérence d'une partie formelle dans une partie matérielle.",
            "Réductionnisme : le tout est la somme de ses parties ; la priorité est distributive, jamais collective ; la tension avec la loi de Leibniz subsiste.",
            "L'antinomie des accidents multi-localisés reste ouverte : trois principes incompatibles.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "q01", niveau: 1, notions: ["coincidence"], type: "qcm", question: "Que veut dire « coïncider » pour deux objets ?", options: [
      { t: "Avoir les mêmes parties propres sans être identiques.", juste: true, pourquoi: "C'est exactement le cas que la supplémentation forte interdit." },
      { t: "Être identiques.", pourquoi: "Alors il n'y a qu'un objet." },
      { t: "Être disjoints.", pourquoi: "Ils ont toutes leurs parties en commun." },
      { t: "Être l'un partie de l'autre.", pourquoi: "Ce n'est pas la coïncidence." },
    ] },
    { id: "q02", niveau: 2, notions: ["coincidence"], type: "modele", structure: coincidents, formule: `∃x∃y(x ≠ y ∧ ∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} ↔ ${Pp("z", "y")}))`, consigne: "Y a-t-il deux choses distinctes qui ont les mêmes parties propres (et au moins une) ?" },
    { id: "q03", niveau: 3, notions: ["coincidence"], type: "modele", structure: coincidents, formule: "∀x∀y(∀z(P(z, x) ↔ P(z, y)) → x = y)", consigne: "Dans ce modèle, deux choses qui ont **exactement** les mêmes parties (impropres comprises) sont-elles identiques ?" },
    { id: "q04", niveau: 2, notions: ["coincidence"], type: "vraifaux", affirmation: "L'argument de Gibbard contre l'identité de Goliath et de Lumpl repose sur la loi de Leibniz.", juste: true, pourquoi: "Si Goliath et Lumpl étaient identiques, ils auraient exactement les mêmes propriétés (indiscernabilité des identiques) ; or l'un survit à l'aplatissement et pas l'autre." },
    { id: "q05", niveau: 2, notions: ["reponses"], type: "qcm", question: "Quelle réponse refuse d'admettre deux objets coïncidents en niant la prémisse sur les propriétés ?", options: [
      { t: "Le monisme", juste: true, pourquoi: "Il identifie la statue et l'argile et relativise les propriétés au sortal." },
      { t: "Le pluralisme de la constitution", pourquoi: "Il admet deux objets distincts." },
      { t: "L'éliminativisme", pourquoi: "Il refuse les objets ordinaires eux-mêmes, au lieu de discuter leurs propriétés." },
      { t: "L'essentialisme méréologique", pourquoi: "Il porte sur les parties, non sur la coïncidence." },
    ] },
    { id: "q06", niveau: 3, notions: ["reponses"], type: "qcm", question: "Que dit la théorie de la constitution (Wiggins, Baker, Fine) ?", options: [
      { t: "La statue est constituée par l'argile sans lui être identique : il y a deux objets.", juste: true, pourquoi: "La constitution n'est pas l'identité." },
      { t: "La statue est identique à l'argile.", pourquoi: "C'est le monisme." },
      { t: "Ni l'un ni l'autre n'existe.", pourquoi: "C'est l'éliminativisme." },
      { t: "La statue est une partie temporelle de l'argile.", pourquoi: "C'est le quatre-dimensionnalisme." },
    ] },
    { id: "q07", niveau: 3, notions: ["reponses", "endurance"], type: "vraifaux", affirmation: "Pour un perdurantiste, Goliath est une partie temporelle de Lumpl : ils ne coïncident que pendant une période, sans avoir exactement les mêmes parties propres.", juste: true, pourquoi: "Lumpl a des parties temporelles (avant et après la statue) que Goliath n'a pas : ils n'ont pas les mêmes parties propres." },
    { id: "q08", niveau: 1, notions: ["endurance"], type: "qcm", question: "Qu'est-ce que l'endurantisme ?", options: [
      { t: "Un objet persiste en étant tout entier présent à chaque instant.", juste: true, pourquoi: "Il n'a pas de parties temporelles." },
      { t: "Un objet persiste en ayant des parties temporelles.", pourquoi: "C'est le perdurantisme." },
      { t: "Un objet n'existe qu'un instant.", pourquoi: "C'est une thèse sur la durée, non sur la persistance." },
      { t: "Un objet n'a pas de parties.", pourquoi: "Cela décrit un simple, non une thèse sur la persistance." },
    ] },
    { id: "q09", niveau: 3, notions: ["endurance"], type: "qcm", question: "Quel est le « problème des intrinsèques temporaires » (Lewis 1986) ?", options: [
      { t: "Une chose a des propriétés intrinsèques incompatibles à des moments différents (assise puis debout) sans contradiction.", juste: true, pourquoi: "Le perdurantiste attribue les formes aux stades ; l'endurantiste les relativise au temps." },
      { t: "Une chose perd toutes ses parties.", pourquoi: "C'est le bateau de Thésée." },
      { t: "Deux objets ont les mêmes parties.", pourquoi: "C'est la coïncidence." },
      { t: "Il n'y a pas de temps.", pourquoi: "Aucun rapport." },
    ] },
    { id: "q10", niveau: 3, notions: ["endurance"], type: "qcm", question: "Comment l'endurantiste écrit-il la relation de partie ?", options: [
      { t: "Comme une relation à trois places, $P(x, y, t)$ : $x$ est partie de $y$ à l'instant $t$.", juste: true, pourquoi: "L'objet est tout entier présent à chaque instant, et ses parties changent : la partie est relativisée au temps." },
      { t: "Comme une relation à deux places, sans date, appliquée à des parties temporelles.", pourquoi: "C'est la solution du perdurantiste." },
      { t: "Comme l'appartenance $∈$.", pourquoi: "La partie n'est pas l'appartenance." },
      { t: "Elle n'a pas de sens pour un objet qui change.", pourquoi: "Elle en a un, une fois relativisée au temps." },
    ] },
    { id: "q11", niveau: 2, notions: ["theseus"], type: "qcm", question: "Qui ajoute au bateau de Thésée de Plutarque la variante des planches retirées et réassemblées ?", options: [
      { t: "Hobbes, dans *De Corpore*", juste: true, pourquoi: "C'est son prolongement du paradoxe (1655)." },
      { t: "Chisholm", pourquoi: "Il en tire l'essentialisme méréologique, au XXᵉ siècle." },
      { t: "Lewis", pourquoi: "Il traite d'autres cas." },
      { t: "Leśniewski", pourquoi: "Il ne s'en occupe pas." },
    ] },
    { id: "q12", niveau: 3, notions: ["theseus"], type: "qcm", question: "Que dit l'essentialisme méréologique de Chisholm ?", options: [
      { t: "Un objet ne peut pas exister sans l'une quelconque de ses parties.", juste: true, pourquoi: "Toute partie lui est essentielle." },
      { t: "Un objet peut tout changer sauf sa forme.", pourquoi: "C'est une autre thèse (la forme est essentielle)." },
      { t: "Il n'y a pas de touts, seulement des simples.", pourquoi: "C'est le nihilisme." },
      { t: "Un objet a toujours un atome.", pourquoi: "C'est l'atomisme." },
    ] },
    { id: "q13", niveau: 2, notions: ["cai"], type: "qcm", question: "Que dit la thèse de la composition comme identité ?", options: [
      { t: "Un tout n'est rien de plus que ses parties prises ensemble.", juste: true, pourquoi: "La fusion est identique (ou presque) aux choses qu'elle fusionne." },
      { t: "Un tout est un ensemble.", pourquoi: "Ce n'est pas la méréologie." },
      { t: "Un tout est plus que ses parties.", pourquoi: "C'est le non-réductionnisme." },
      { t: "Un tout n'a pas de parties.", pourquoi: "Cela nierait la méréologie elle-même." },
    ] },
    { id: "q14", niveau: 3, notions: ["cai"], type: "vraifaux", affirmation: "L'objection du nombre dit que les parties sont plusieurs et leur fusion une, donc par la loi de Leibniz elles ne peuvent pas être identiques.", juste: true, pourquoi: "C'est l'objection classique ; la réponse consiste à compter selon une description." },
    { id: "q15", niveau: 3, notions: ["innocence"], type: "vraifaux", affirmation: "La formule « innocence ontologique » de Lewis vient de *Parts of Classes* (1991).", juste: true, pourquoi: "Elle est de la page 81 de ce livre, et non de *De la pluralité des mondes*, comme on le lit parfois." },
    { id: "q16", niveau: 3, notions: ["innocence", "cai"], type: "qcm", question: "Que veut dire l'innocence ontologique de la composition ?", options: [
      { t: "Admettre la fusion en plus de ses parties n'ajoute rien à l'inventaire de ce qui existe.", juste: true, pourquoi: "Parce que la fusion est « presque » identique à ses parties." },
      { t: "Les fusions n'existent pas.", pourquoi: "C'est le nihilisme." },
      { t: "Les parties sont innocentes de tout.", pourquoi: "Sans rapport." },
      { t: "La méréologie ne contient aucun axiome.", pourquoi: "Faux." },
    ] },
    { id: "q17", niveau: 3, notions: ["plurielle"], type: "qcm", question: "Pourquoi la logique plurielle permet-elle un axiome de fusion unique ?", options: [
      { t: "Parce qu'elle quantifie sur toutes les pluralités à la fois, au lieu d'une formule à la fois.", juste: true, pourquoi: "Le schéma devient « pour toutes choses $X$, s'il y en a, elles ont une fusion »." },
      { t: "Parce qu'elle supprime l'identité.", pourquoi: "Elle la garde." },
      { t: "Parce qu'elle remplace $P$ par $∈$.", pourquoi: "La partie n'est pas l'appartenance." },
      { t: "Parce qu'elle est plus faible que le premier ordre.", pourquoi: "Elle est plus forte, donc caractérise les modèles." },
    ] },
    {
      "id": "sg1",
      "niveau": 3,
      "notions": [
        "signes-identite"
      ],
      "type": "vraifaux",
      "affirmation": "Si Goliath (la statue) et Lumpl (l'argile) coïncident, alors Goliath = Lumpl au sens de l'identité ordinaire.",
      "juste": false,
      "pourquoi": "La coïncidence (mêmes parties propres, mêmes lieux) n'implique pas l'identité : Goliath et Lumpl ont des propriétés différentes (survivre à l'aplatissement), donc, par la loi de Leibniz, ils ne sont pas identiques."
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-identite"
      ],
      "type": "qcm",
      "question": "Dans la thèse « la composition est identité », que relie le signe = ?",
      "options": [
        {
          "t": "Plusieurs choses (les xx) et un objet (leur fusion)",
          "juste": true,
          "pourquoi": "C'est l'identité plurielle : elle ne relie plus un objet à un objet."
        },
        {
          "t": "Seulement deux noms d'un même objet",
          "pourquoi": "C'est l'identité ordinaire."
        },
        {
          "t": "Un objet et son singleton",
          "pourquoi": "La méréologie ne distingue pas un objet de son singleton."
        },
        {
          "t": "Deux ensembles de même cardinal",
          "pourquoi": "Cela ne parle pas de composition."
        }
      ]
    },
    { id: "q18", niveau: 4, notions: ["plurielle"], type: "vraifaux", affirmation: "En sémantique pleine, EM avec l'axiome de fusion plurielle a des modèles infinis dénombrables.", juste: false, pourquoi: "Ses modèles sont, d'après Tarski, les algèbres de Boole complètes sans zéro ; une algèbre complète infinie a au moins autant d'éléments que de réels. Le schéma du premier ordre, lui, a un modèle dénombrable (Löwenheim-Skolem)." },
    { id: "q19", niveau: 3, notions: ["plurielle"], type: "qcm", question: "Dans l'axiome pluriel de somme générale, pourquoi la condition « $∃x X(x)$ » figure-t-elle en prémisse ?", options: [
      { t: "Pour exclure la pluralité vide : il n'y a pas de fusion de zéro chose, car la méréologie n'a pas de zéro.", juste: true, pourquoi: "Une fusion de rien serait une chose partie de toute chose, ce que la méréologie classique ne contient pas (algèbre de Boole sans zéro)." },
      { t: "Pour que la fusion soit unique.", pourquoi: "L'unicité vient de SSP, non de cette condition." },
      { t: "Pour que les $X$ ne se chevauchent pas.", pourquoi: "Les $X$ peuvent se chevaucher : c'est la différence entre somme et composition." },
      { t: "Pour que les $X$ soient des atomes.", pourquoi: "Aucune condition sur les atomes." },
    ] },
    { id: "q20", niveau: 3, notions: ["coincidence"], type: "formaliser", phrase: "a et b coïncident : ils sont distincts, a a au moins une partie propre, et ils ont les mêmes parties propres.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: `a ≠ b ∧ ∃z ${Pp("z", "a")} ∧ ∀z(${Pp("z", "a")} ↔ ${Pp("z", "b")})` },
    { id: "q21", niveau: 2, notions: ["razi-inherence"], type: "qcm", question: "Pour Rāzī, que faut-il pour qu'un ensemble de parties forme un vrai tout ?", options: [
      { t: "Qu'au moins une partie dépende asymétriquement des autres, typiquement par inhérence.", juste: true, pourquoi: "C'est l'inhérentisme." },
      { t: "Qu'elles soient voisines dans l'espace.", pourquoi: "Ce serait le contact, une réponse moderne." },
      { t: "Qu'on puisse les nommer ensemble.", pourquoi: "Le tout mental (*iʿtibārī*) existe aussi, mais n'est pas un vrai tout." },
      { t: "Rien : toute collection est un tout.", pourquoi: "C'est l'universalisme, que Rāzī n'adopte pas." },
    ] },
    { id: "q22", niveau: 3, notions: ["razi-inherence"], type: "vraifaux", affirmation: "Pour Rāzī, une dépendance de deux parties envers un tiers extérieur (deux accidents dans une même substance) suffit à les faire former un tout.", juste: false, pourquoi: "Il faut une dépendance **entre** les parties (intra-parties), asymétrique ; la dépendance extra-parties ne suffit pas." },
    { id: "q23", niveau: 4, notions: ["razi-inherence"], type: "vraifaux", affirmation: "On peut attribuer à Rāzī la réponse de van Inwagen à la question spéciale de la composition (l'organicisme).", juste: false, pourquoi: "On rapproche les deux problèmes, mais Rāzī répond avec ses propres concepts (inhérence, dépendance) ; l'organicisme est une thèse moderne." },
    { id: "q24", niveau: 3, notions: ["razi-reduction"], type: "qcm", question: "Quel est le contre-exemple de Rāzī à l'argument « inséparable dans la pensée, donc identique » d'Ibn al-Malāḥimī ?", options: [
      { t: "Le père et le fils.", juste: true, pourquoi: "Corrélatifs et inséparables dans la pensée, mais non identiques." },
      { t: "Le feu et la chaleur.", pourquoi: "C'est l'exemple pour distinguer condition nécessaire et suffisante." },
      { t: "L'oxymel.", pourquoi: "C'est l'exemple du mélange, contre l'émergence." },
      { t: "La fièvre.", pourquoi: "C'est le cas de causalité intra-partie." },
    ] },
    { id: "q25", niveau: 3, notions: ["razi-reduction"], type: "qcm", question: "Quelles trois relations Rāzī considère-t-il entre un tout et la somme de ses parties ?", options: [
      { t: "Identité, inclusion, extériorité", juste: true, pourquoi: "Les deux dernières sont, pour lui, immédiatement fausses." },
      { t: "Identité, chevauchement, disjonction", pourquoi: "Ce sont des relations modernes, qu'il ne considère pas." },
      { t: "Partie, tout, attribut", pourquoi: "Cela n'a pas de rapport avec la trichotomie." },
      { t: "Cause, effet, condition", pourquoi: "Aucun rapport." },
    ] },
    { id: "q26", niveau: 4, notions: ["razi-reduction"], type: "modele", structure: sept, formule: `∃x∃y(¬P(x, y) ∧ ¬P(y, x) ∧ ${O("x", "y")})`, consigne: "Dans les sept parties non vides de trois atomes, y a-t-il deux choses qui se chevauchent sans qu'aucune soit partie de l'autre ?", explication: "Oui : $ab$ et $bc$ (par $b$). La trichotomie « identité, inclusion, extériorité » ne couvre donc pas tous les cas de figure pour deux choses quelconques." },
    { id: "q27", niveau: 3, notions: ["razi-reduction"], type: "vraifaux", affirmation: "La définition réelle par énumération complète des parties est, selon Rāzī, non informative.", juste: true, pourquoi: "Le définiens (la somme des parties) serait identique au défini, tout en lui étant antérieur : une chose antérieure à elle-même." },
    { id: "q28", niveau: 4, notions: ["razi-reduction"], type: "qcm", question: "Comment Rāzī écarte-t-il l'auto-antériorité de la somme ?", options: [
      { t: "Par la distinction entre priorité distributive (chaque partie) et collective (toutes ensemble).", juste: true, pourquoi: "Seule la première est acceptée : « $P_1$ est antérieure au tout et $P_2$ aussi »." },
      { t: "En niant que le tout soit la somme.", pourquoi: "Il l'affirme." },
      { t: "En niant que les parties soient antérieures.", pourquoi: "Il y tient (propriété [2])." },
      { t: "En admettant des parties négatives.", pourquoi: "Il les exclut (propriété [4])." },
    ] },
    { id: "q29", niveau: 5, notions: ["razi-reduction", "cai"], type: "vraifaux", affirmation: "La distinction collectif/distributif suffit à lever toute difficulté du réductionnisme strict.", juste: false, pourquoi: "Sous une composition strictement identique, la loi de Leibniz force à attribuer aux parties prises ensemble les propriétés du tout, y compris « antérieur à chacune de ses parties » : la tension subsiste (Sider, Cotnoir)." },
    { id: "q30", niveau: 3, notions: ["razi-antinomie"], type: "qcm", question: "Qu'est-ce qu'un accident multi-localisé ?", options: [
      { t: "Un accident numériquement un qui inhère en plusieurs sujets.", juste: true, pourquoi: "Rāzī le rejette (il multiplierait les lieux)." },
      { t: "Un accident présent à plusieurs moments.", pourquoi: "Il s'agit de plusieurs sujets, non de plusieurs moments." },
      { t: "Un accident qui change de sujet.", pourquoi: "Ce n'est pas la définition." },
      { t: "Une substance en plusieurs lieux.", pourquoi: "C'est l'analogie qu'il fait avec le corps, non la définition." },
    ] },
    { id: "q31", niveau: 4, notions: ["razi-antinomie"], type: "qcm", question: "Quels trois principes forment l'antinomie ?", options: [
      { t: "Pas d'accident multi-localisé ; les parties formelles des touts sont multi-localisées ; il y a de vrais touts.", juste: true, pourquoi: "Ils sont incompatibles ; l'article n'en résout aucun." },
      { t: "Le tout est la somme ; le tout est plus que la somme ; la somme n'existe pas.", pourquoi: "C'est une autre tension, sur le réductionnisme." },
      { t: "Tout a une partie ; tout est un atome ; rien n'est partie.", pourquoi: "Ce sont des thèses de ce chapitre sur l'atomisme." },
      { t: "Le feu précède la chaleur ; la chaleur précède le feu ; ni l'un ni l'autre.", pourquoi: "C'est un exemple sur la causalité." },
    ] },
    { id: "q32", niveau: 4, notions: ["razi-antinomie"], type: "vraifaux", affirmation: "Rāzī rejette l'accident multi-localisé en partie parce qu'on ne pourrait plus distinguer un accident unique en plusieurs sujets de plusieurs accidents, un par sujet.", juste: true, pourquoi: "C'est son argument d'indiscernabilité : un accident multi-localisé équivaudrait, en toutes ses propriétés, à plusieurs accidents mono-localisés, et l'on ne saurait plus dire s'il y en a un ou plusieurs, ce qu'il juge absurde." },
    { id: "q33", niveau: 2, notions: ["razi-inherence"], type: "vraifaux", affirmation: "Pour Rāzī, l'inhérence d'une partie formelle dans une partie matérielle suffit toujours à expliquer l'unité d'un tout.", juste: false, pourquoi: "Elle est presque toujours requise, mais ne suffit pas : dans le cas de la fièvre, la dépendance entre les deux attributs est une causalité, qui s'ajoute à leur inhérence dans un même sujet." },
  ],
};
