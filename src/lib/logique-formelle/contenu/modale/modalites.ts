import type { Chapitre, ModeleSaisi } from "../types";

/** Trois mondes qui se voient tous : p vrai partout, q vrai en w1 et w2, r nulle part. */
const univ: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: {
    "": [
      ["w1", "w1"], ["w1", "w2"], ["w1", "w3"],
      ["w2", "w1"], ["w2", "w2"], ["w2", "w3"],
      ["w3", "w1"], ["w3", "w2"], ["w3", "w3"],
    ],
  },
  valuation: { p: ["w1", "w2", "w3"], q: ["w1", "w2"], r: [] },
};

/** Un monde isolé : il ne voit aucun monde. */
const isole: ModeleSaisi = { mondes: ["w1"], relations: { "": [] }, valuation: { p: ["w1"] } };

/** w1 voit w2 et w3, où p est vrai ; p est faux en w1 : on « doit » p sans que p soit. */
const ideal: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w1", "w3"]] },
  valuation: { p: ["w2", "w3"] },
};

/** Une chaîne w1 → w2 → w3 (sans flèche de retour) ; p vrai en w2 et w3, q vrai en w3. */
const chaine: ModeleSaisi = {
  mondes: ["w1", "w2", "w3"],
  relations: { "": [["w1", "w2"], ["w2", "w3"]] },
  valuation: { p: ["w2", "w3"], q: ["w3"] },
};

/** Quatre mondes, chacun voit tous les autres et lui-même ; p vrai en w1 et w2, q vrai en w2 seulement. */
const quatre: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: {
    "": ["w1", "w2", "w3", "w4"].flatMap((a) => ["w1", "w2", "w3", "w4"].map((b): [string, string] => [a, b])),
  },
  valuation: { p: ["w1", "w2"], q: ["w2"] },
};

export const modalites: Chapitre = {
  id: "modalites",
  titre: "Nécessaire, possible, contingent",
  resume: "Les sortes de modalités, de dicto et de re, le carré et l'hexagone modaux.",
  notions: [
    { id: "modalite", nom: "Modalité, opérateur modal, non-vériconditionnalité" },
    { id: "sortes", nom: "Les sortes de modalités (aléthique, épistémique, déontique, temporelle)" },
    { id: "statuts", nom: "Nécessaire, possible, impossible, contingent" },
    { id: "bilateral", nom: "Les deux sens du possible et du contingent" },
    { id: "dualite", nom: "La dualité de □ et de ◇" },
    { id: "carre", nom: "Le carré modal et le triangle des modalités" },
    { id: "hexagone", nom: "L'hexagone modal de Blanché" },
    { id: "niveaux", nom: "Nécessité logique, métaphysique, physique" },
    { id: "dicto-re", nom: "Modalités de dicto et de re" },
    { id: "portee", nom: "Portée de l'opérateur : □(p → q) et p → □q" },
    { id: "notations", nom: "Noms (boîte, diamant) et autres écritures de □ et ◇ : L, M, N, P" },
    { id: "homonymes", nom: "Les mêmes lettres, d'autres sens, dans les logiques voisines" },
  ],
  sections: [
    {
      id: "modalite",
      titre: "Au-delà du vrai et du faux",
      blocs: [
        {
          b: "p",
          t: "La logique classique ne connaît que deux statuts : une proposition est vraie ou elle est fausse. Or nous parlons constamment de la *manière* dont une chose est vraie. « Deux et deux font quatre » est vraie ; « Paris est la capitale de la France » l'est aussi. Pourtant, la première ne pouvait pas être autrement, tandis que la seconde aurait pu l'être : une autre ville aurait pu être choisie. Cette différence de manière d'être vrai, ou d'être faux, s'appelle une **modalité**.",
        },
        {
          b: "def",
          titre: "modalité et opérateur modal",
          t: [
            "Une **modalité** est une manière dont une proposition est vraie ou fausse : nécessairement, possiblement, contingemment, sûrement, de façon obligatoire, depuis toujours…",
            "En logique, on les traite par des **opérateurs modaux**, qui s'appliquent à une phrase entière pour en former une autre. Les deux opérateurs de base sont $□$ (« il est nécessaire que ») et $◇$ (« il est possible que »). Ainsi, $□p$ se lit « il est nécessaire que $p$ » et $◇p$ « il est possible que $p$ ».",
          ],
        },
        {
          b: "rem",
          titre: "les noms et les autres écritures de □ et ◇",
          t: [
            "On appelle $□$ la **boîte** (*box*) et $◇$ le **diamant** (*diamond*) : ce sont leurs noms usuels dans la littérature. Chacun a plusieurs lectures : $□p$ se lit « nécessairement $p$ », « il faut que $p$ », « $p$ est vraie dans tous les mondes envisageables » ; $◇p$ se lit « possiblement $p$ », « il se peut que $p$ », « $p$ est vraie dans au moins un monde envisageable » (la clause de vérité exacte est au chapitre « La sémantique de Kripke »).",
            "Selon les auteurs, les deux opérateurs s'écrivent autrement. Łukasiewicz, Feys et von Wright notent **L** la nécessité et **M** la possibilité (*L p*, *M p*) ; certains manuels écrivent **N** (« necessarily ») et **P** (« possibly »). Les signes ☐ et ◊ ne sont que des variantes typographiques. Ce sont les mêmes opérateurs sous d'autres noms, et ce cours garde $□$ et $◇$. Mais ces lettres servent aussi ailleurs : **M** est le nom du système KT (voir « T, B, S4, S5 et les autres »), et **P** celui de « il a été le cas que » en logique du temps et de « permis » en logique déontique (voir plus bas)."
          ]
        },
        {
          b: "cartes",
          items: [
            { titre: "Vraie et nécessaire", t: "« Un triangle a trois côtés. » Elle ne pouvait pas être fausse." },
            { titre: "Vraie et contingente", t: "« Il y a des nuages sur Laval en ce moment. » Elle est vraie, elle aurait pu être fausse." },
            { titre: "Fausse mais possible", t: "« Il neige à Laval en plein mois d'août. » Elle est fausse, mais rien ne l'interdit absolument." },
            { titre: "Fausse et impossible", t: "« Un triangle a quatre côtés. » Elle ne pouvait pas être vraie." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre cas montrent que la valeur de vérité d'une phrase ne suffit pas à dire si elle est nécessaire ou seulement possible. C'est ce qui rend les opérateurs modaux différents de ceux que tu connais.",
        },
        {
          b: "thm",
          nom: "$□$ n'est pas un connecteur vériconditionnel",
          t: "Il n'existe aucune table de vérité pour $□$ : la valeur de $□p$ n'est pas déterminée par celle de $p$.",
          preuve: "Prenons deux propositions vraies, « un triangle a trois côtés » (nécessaire) et « Paris est la capitale de la France » (contingente). Elles ont la même valeur, le vrai, mais la première rend $□p$ vraie et la seconde la rend fausse. Si $□$ avait une table de vérité, $□p$ aurait la même valeur dans les deux cas. Un argument parallèle vaut pour $◇$ avec deux propositions fausses, l'une impossible, l'autre simplement fausse.",
        },
        {
          b: "p",
          t: "Pour calculer $□p$, il faut donc regarder autre chose que la valeur actuelle de $p$ : ce qui se passe dans *d'autres situations*. C'est l'idée de Leibniz que Kripke a rendue précise (voir le chapitre « La sémantique de Kripke ») : une proposition est nécessaire quand elle est vraie dans toutes les situations envisageables, possible quand elle l'est dans au moins une. Voici un petit modèle pour s'en faire une première idée.",
        },
        {
          b: "kripke",
          modele: univ,
          formules: ["p", "□p", "◇q", "□q", "◇r", "◇q ∧ ◇¬q"],
          titre: "Trois situations qui se voient toutes",
          legende: "Les trois mondes sont les situations envisageables ; chacun les voit toutes. $p$ est vraie dans les trois : $□p$ est vraie partout. $q$ est vraie en w1 et w2 seulement : $◇q$ est vraie partout, mais $□q$ est fausse partout. $r$ n'est vraie nulle part : $◇r$ est fausse partout. Enfin $◇q ∧ ◇¬q$ est vraie partout : $q$ est contingente.",
        },
      ],
    },
    {
      id: "sortes",
      titre: "Les sortes de modalités",
      blocs: [
        {
          b: "p",
          t: "Le mot « nécessaire » n'a pas toujours le même sens. « Il faut que tu fasses tes devoirs » (une obligation), « il se peut qu'il pleuve » (une incertitude) et « l'eau bout à 100 °C sous une atmosphère » (une loi de la nature) emploient des modalités différentes. On les range en familles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aléthique (du grec alêtheia, « vérité »)", t: "Nécessaire, possible, impossible, contingent : la manière dont une chose est vraie. C'est l'objet de ce cours." },
            { titre: "Épistémique", t: "Savoir et croire : « a sait que p », « a croit que p ». Ce qui est vrai ou possible *compte tenu de ce qu'un agent sait*. Voir la « Logique épistémique »." },
            { titre: "Déontique", t: "L'obligatoire, le permis, l'interdit : « il faut que p », « il est permis que p », « il est interdit que p ». Voir la « Logique déontique »." },
            { titre: "Temporelle", t: "Toujours, un jour, jusqu'à ce que, désormais : « p sera toujours vrai », « p a été vrai ». Voir les « Logiques temporelles » (ce sont deux modalités, G pour le futur et H pour le passé, qui jouent le rôle de □)." },
            { titre: "Dynamique", t: "Ce qui est vrai après l'exécution d'un programme ou d'une action : « après toute exécution de a, p ». Voir la « Logique dynamique »." },
          ],
        },
        {
          b: "p",
          t: "La langue française mélange ces sens dans un même verbe. « **Pouvoir** » exprime selon le contexte une capacité (« il peut soulever cent kilos »), une permission (« tu peux sortir »), une possibilité aléthique (« un dé peut donner six ») ou une éventualité épistémique (« il peut être chez lui »). « **Devoir** » balance de même entre l'obligation (« tu dois payer »), la nécessité (« tout nombre pair doit être divisible par 2 ») et la conjecture (« il doit être chez lui » : sans doute y est-il). Avant de formaliser une phrase, il faut donc décider de quelle modalité on parle.",
        },
        {
          b: "p",
          t: "Pourquoi une seule logique pour tant de sens ? Parce que, dans chaque cas, « nécessaire » veut dire « vrai dans toutes les situations d'un certain ensemble » et « possible » « vrai dans au moins une ». Seul change l'ensemble de situations considéré : les situations compatibles avec ce que je sais (épistémique), celles où les règles sont respectées (déontique), les instants à venir (temporelle). Les linguistes disent que la modalité est toujours *relative* à une base de conversation (ce qu'on sait, ce que la loi impose, ce que les lois de la nature permettent) : le même mot « devoir » change de sens quand la base change. On étudie donc d'abord le cas aléthique, puis on adapte.",
        },
        {
          b: "piege",
          titre: "mêmes lettres, autres sens",
          t: [
            "Les logiques voisines emploient des lettres qui existent déjà ici, avec un autre sens. Retiens les collisions, elles sont la source d'erreurs de lecture les plus fréquentes :",
            "**P** : « il a été le cas que » en logique du temps (« La logique des temps de Prior »), « permis » en logique déontique (« Obligation, permission, interdiction »). **F** : « il sera le cas que » en logique du temps, « interdit » en logique déontique. **K** : le savoir de l'agent a ($K_a$, « Savoir et croire »), mais aussi l'axiome de distribution et le système minimal K de ce cours. **B** : la croyance ($B_a$), l'axiome de Brouwer et le système B. **D** : l'axiome de sérialité, et le savoir distribué $D_G$ (« Connaissance commune et distribuée »). **R** : la relation d'accessibilité, mais aussi l'opérateur de libération de la LTL (« LTL : le temps linéaire »). **W** : l'ensemble des mondes, mais aussi « jusqu'à faible » en LTL. **O** : l'obligation déontique, mais aussi le coin O du carré ci-dessous. **A**, **E**, **I**, **O** : les lettres des coins du carré viennent de la syllogistique d'Aristote, et ne sont ni les quantificateurs de chemins de la CTL (A, E), ni l'obligation.",
            "Devant une lettre, demande-toi toujours dans quelle logique tu es et si elle est opérateur, axiome, système ou ensemble."
          ]
        },
        {
          b: "kripke",
          modele: ideal,
          formules: ["p", "□p", "◇p", "□p → p"],
          titre: "Il faut que p, mais p n'est pas vrai",
          legende: "Au monde w1, les mondes accessibles (w2 et w3) sont ceux où la règle est respectée. $□p$ y est vraie (« il faut que $p$ »), alors que $p$ y est fausse. En lecture déontique, on ne s'étonne pas : on n'obéit pas toujours. En lecture aléthique, $□p → p$ doit au contraire être vraie : ce qui est nécessaire est vrai.",
        },
        {
          b: "rem",
          t: "Les principes qui valent pour une modalité ne valent pas pour une autre. « Ce qui est nécessaire est vrai » est une loi de la nécessité aléthique, mais « ce qui est obligatoire est fait » est faux. On verra dans le chapitre « Axiomes et propriétés des cadres » comment chaque principe se rattache à une propriété de la relation entre situations.",
        },
      ],
    },
    {
      id: "statuts",
      titre: "Nécessaire, possible, impossible, contingent",
      blocs: [
        {
          b: "p",
          t: "On fixe maintenant le vocabulaire de la modalité aléthique. On prend $□$ et $◇$ comme les deux opérateurs de base, et on décrit les autres statuts à partir d'eux.",
        },
        {
          b: "def",
          titre: "les quatre statuts",
          t: [
            "$p$ est **nécessaire** quand $□p$ : elle ne peut pas être fausse.",
            "$p$ est **possible** quand $◇p$ : elle peut être vraie, c'est-à-dire que sa négation n'est pas nécessaire ($◇p$ équivaut à $¬□¬p$).",
            "$p$ est **impossible** quand elle ne peut pas être vraie : $¬◇p$, ce qui revient à $□¬p$.",
            "$p$ est **contingente** quand elle peut être vraie et peut être fausse : $◇p ∧ ◇¬p$, ce qui revient à $¬□p ∧ ¬□¬p$.",
          ],
        },
        {
          b: "thm",
          nom: "la dualité de □ et de ◇",
          t: [
            "Pour toute formule $φ$, les formules suivantes sont équivalentes deux à deux (elles sont vraies aux mêmes mondes de tout modèle) :",
            "$□φ$ et $¬◇¬φ$ ; $◇φ$ et $¬□¬φ$ ; $¬□φ$ et $◇¬φ$ ; $¬◇φ$ et $□¬φ$.",
          ],
          preuve: "Dans un modèle, $□φ$ est vraie en un monde quand $φ$ est vraie dans tous les mondes accessibles. Sa négation dit qu'il existe un monde accessible où $φ$ est fausse, c'est-à-dire un monde accessible où $¬φ$ est vraie, c'est-à-dire $◇¬φ$. Les autres équivalences s'en déduisent en niant ou en remplaçant $φ$ par $¬φ$.",
        },
        {
          b: "p",
          t: "On dit que $□$ et $◇$ sont **duaux**. Tu connais déjà deux couples de ce genre : $∀$ et $∃$ (« ne pas tout vérifier » revient à « en avoir un qui échoue »), $∧$ et $∨$ (lois de De Morgan). La dualité permet de ne garder qu'un seul opérateur primitif, l'autre se définissant par lui : on y reviendra dans le chapitre « Le langage modal ».",
        },
        {
          b: "p",
          t: "Dans la modalité aléthique, on admet deux principes de bon sens, qui ne sont pas des lois de la logique modale la plus faible mais qu'on verra sous les noms T et D : ce qui est nécessaire est vrai ($□p → p$), et ce qui est vrai est possible ($p → ◇p$) ; en particulier ce qui est nécessaire est possible ($□p → ◇p$). Les médiévaux résumaient ces principes par l'adage « de l'être au pouvoir être, la conséquence est valable » (*ab esse ad posse valet illatio*). Les propriétés qui suivent supposent ce bon sens.",
        },
        {
          b: "retenir",
          t: [
            "Tout énoncé est exactement dans l'un de ces trois cas : nécessaire ($□p$), impossible ($□¬p$) ou contingent ($◇p ∧ ◇¬p$). Ces trois statuts s'excluent deux à deux, dès que $□p → ◇p$ est admis.",
            "« Possible » n'est donc pas un quatrième statut mais la réunion de deux : un énoncé possible est nécessaire ou contingent.",
          ],
        },
        {
          b: "rem",
          t: "Certains logiciens (Montgomery et Routley, 1966) prennent le contingent $◇p ∧ ◇¬p$ comme opérateur primitif, qu'ils notent ∇p : c'est la *logique de la contingence*, plus pauvre que la logique modale usuelle, puisque $□$ n'y est pas définissable en général.",
        },
        {
          b: "h",
          t: "Deux sens du possible, deux sens du contingent",
        },
        {
          b: "p",
          t: "Aristote distingue déjà deux manières d'entendre « possible ». Au sens **unilatéral**, « possible » veut dire « non impossible » : ce qui est nécessaire est alors possible a fortiori. Au sens **bilatéral**, il veut dire « qui peut aussi bien être que ne pas être » : ce qui est nécessaire n'est plus possible. Ce second sens correspond à ce qu'on appelle aujourd'hui le contingent. Le vocabulaire a longtemps flotté : au Moyen Âge, « contingens » a désigné tour à tour le possible, le possible bilatéral, puis le simple « non nécessaire ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Possible (unilatéral)", t: "$◇p$, soit $¬□¬p$. Compatible avec le nécessaire : le nécessaire est possible." },
            { titre: "Contingent (bilatéral)", t: "$◇p ∧ ◇¬p$. Exclut le nécessaire et l'impossible. C'est le sens de ce cours." },
            { titre: "Contingent (« non nécessaire »)", t: "$¬□p$, soit $◇¬p$. Sens de Leibniz et de beaucoup d'auteurs : le contingent est ce dont le contraire est possible. Il laisse de côté l'impossible, qui est aussi non nécessaire." },
          ],
        },
        {
          b: "piege",
          titre: "possible n'est pas contingent",
          t: "Un cours confond parfois les deux : « possible = contingent ». C'est faux. « Deux et deux font quatre » est possible (puisqu'elle est nécessaire) et n'est pas contingente. Pour dire qu'une chose est possible *sans être nécessaire*, on écrit $◇p ∧ ¬□p$.",
        },
      ],
    },
    {
      id: "carre",
      titre: "Le carré, le triangle et l'hexagone",
      blocs: [
        {
          b: "p",
          t: "Aristote (*De l'interprétation*, 12-13) fournit de quoi ranger les modalités dans un carré, imité du carré des propositions quantifiées (« tout », « aucun », « quelque »). Le rôle de « tout » y est joué par $□$, celui de « quelque » par $◇$. Aux quatre coins se trouvent $□p$, $□¬p$, $◇p$ et $◇¬p$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coin A : $□p$", t: "« Il est nécessaire que $p$. »" },
            { titre: "Coin E : $□¬p$", t: "« Il est impossible que $p$. » Aussi : $¬◇p$." },
            { titre: "Coin I : $◇p$", t: "« Il est possible que $p$. » Aussi : $¬□¬p$." },
            { titre: "Coin O : $◇¬p$", t: "« Il est possible que non-$p$ », autrement dit « il n'est pas nécessaire que $p$ » ($¬□p$)." },
          ],
        },
        {
          b: "def",
          titre: "les relations du carré",
          t: [
            "**Contradictoires** : toujours de valeurs opposées. $□p$ et $◇¬p$ ; $□¬p$ et $◇p$. C'est la dualité.",
            "**Contraires** : jamais vraies ensemble (mais peuvent être fausses ensemble). $□p$ et $□¬p$.",
            "**Subcontraires** : jamais fausses ensemble (mais peuvent être vraies ensemble). $◇p$ et $◇¬p$.",
            "**Subalternes** : la première entraîne la seconde. $□p$ entraîne $◇p$, et $□¬p$ entraîne $◇¬p$.",
          ],
        },
        {
          b: "piege",
          titre: "le carré suppose que quelque chose soit possible",
          t: "Seule la contradiction vient de la dualité, donc vaut toujours. Les trois autres relations reposent sur $□p → ◇p$ : sans lui, elles tombent (le modèle ci-dessous montre un monde où il échoue). En modalité aléthique, un tel monde n'existe pas, puisque tout monde se voit lui-même.",
        },
        {
          b: "kripke",
          modele: isole,
          formules: ["□p", "□¬p", "◇p", "◇¬p", "□⊥"],
          titre: "Un monde sans issue",
          legende: "Le monde w1 ne voit aucun monde : rien à vérifier pour $□$, rien à trouver pour $◇$. $□p$ et $□¬p$ sont vraies ensemble (les « contraires » ne le sont plus), $◇p$ et $◇¬p$ fausses ensemble (les « subcontraires » non plus), et $□p$ est vraie sans que $◇p$ le soit (la subalternation échoue). Seules restent les contradictions : $□p$ s'oppose à $◇¬p$ et $□¬p$ à $◇p$.",
        },
        {
          b: "p",
          t: "Aristote a aussi présenté un **triangle** (*Premiers analytiques*, I, 13), où le contingent prend la place du possible. Ses trois sommets sont le nécessaire $□p$, l'impossible $□¬p$ et le contingent bilatéral $◇p ∧ ◇¬p$. Chacun exclut les deux autres, et ils épuisent toutes les possibilités : on retrouve la tripartition vue plus haut. Le carré et le triangle ne se superposent pas : dans le premier, le possible est ce qui n'est pas impossible ; dans le second, le contingent est ce qui n'est ni impossible ni nécessaire.",
        },
        {
          b: "h",
          t: "L'hexagone de Blanché",
        },
        {
          b: "p",
          t: "Robert Blanché (*Structures intellectuelles*, 1966) fusionne le carré et le triangle en un **hexagone** en ajoutant deux sommets. Le premier, U, dit que la question est tranchée : $□p ∨ □¬p$ (« $p$ est déterminée »). Le second, Y, dit qu'elle ne l'est pas : $◇p ∧ ◇¬p$ (le contingent bilatéral).",
        },
        {
          b: "cartes",
          items: [
            { titre: "A : le nécessaire", t: "$□p$" },
            { titre: "E : l'impossible", t: "$□¬p$" },
            { titre: "I : le possible", t: "$◇p$, qui revient à A ou Y" },
            { titre: "O : le non-nécessaire", t: "$◇¬p$, qui revient à E ou Y" },
            { titre: "U : le déterminé", t: "$□p ∨ □¬p$, qui revient à A ou E" },
            { titre: "Y : le contingent", t: "$◇p ∧ ◇¬p$, qui revient à I et O" },
          ],
        },
        {
          b: "liste",
          items: [
            "Trois couples de contradictoires : A et O, E et I, U et Y.",
            "Le triangle de A, E et Y : trois contraires, dont l'un est toujours vrai (le triangle d'Aristote).",
            "Le triangle de I, O et U : trois subcontraires, dont l'un au moins est vrai.",
            "Chaque sommet d'en haut entraîne ceux de côté : A entraîne U et I ; E entraîne U et O ; Y entraîne I et O.",
          ],
        },
        {
          b: "rem",
          t: "Pour écrire tout l'hexagone, deux pôles suffisent, pourvu qu'ils ne soient pas contradictoires : par exemple, A et E donnent O comme non-A, I comme non-E, U comme « A ou E » et Y comme non-U. Comme pour le carré, l'hexagone suppose que $□p → ◇p$ soit admis.",
        },
      ],
    },
    {
      id: "niveaux",
      titre: "Nécessité logique, métaphysique, physique",
      blocs: [
        {
          b: "p",
          t: "Même en restant dans l'aléthique, « nécessaire » ne dit pas toujours la même chose. On distingue des *niveaux* de nécessité, selon l'ensemble des situations qu'on prend en compte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nécessité logique", t: "Vraie par la seule forme, quelle que soit la signification des mots non logiques : $p ∨ ¬p$ ; « s'il pleut et s'il vente, il pleut ». Nier une telle vérité est contradictoire." },
            { titre: "Nécessité conceptuelle (analytique)", t: "Vraie par le sens des mots : « aucun célibataire n'est marié ». Elle dépasse la logique stricte, puisqu'elle dépend du sens de « célibataire »." },
            { titre: "Nécessité mathématique", t: "« 7 + 5 = 12 ». Certains, comme les logicistes, la tiennent pour une nécessité logique ; d'autres y voient une nécessité propre." },
            { titre: "Nécessité métaphysique", t: "Vraie de toute façon, quelle que soit la manière dont le monde aurait pu être, mais pas par la forme ni le sens : « l'eau est H₂O » (Kripke), « cette personne est issue de ces parents-là » (selon l'essentialisme d'origine)." },
            { titre: "Nécessité physique (nomique)", t: "Vraie en vertu des lois de la nature : « rien ne dépasse la vitesse de la lumière dans le vide ». Une autre physique serait possible en un sens plus large." },
            { titre: "Nécessité relative (hypothétique)", t: "Nécessaire *étant donné* certaines hypothèses : « puisque la porte est fermée à clé, il est nécessaire que tu passes par la fenêtre ». On la traite en ne retenant que les situations où les hypothèses sont vraies : c'est une modalité relative à une base, au sens vu plus haut." },
          ],
        },
        {
          b: "p",
          t: "Ces niveaux sont emboîtés. Plus on retient de situations, plus la condition « vrai dans toutes » est exigeante, plus la nécessité est forte. Les situations logiquement possibles sont les plus nombreuses, les physiquement possibles les moins. Toute vérité logiquement nécessaire est donc nécessaire conceptuellement, métaphysiquement, physiquement ; l'inverse est faux. Par contraposition, ce qui est physiquement possible est métaphysiquement possible, et à son tour logiquement possible.",
        },
        {
          b: "ex",
          titre: "un cheval qui parle",
          t: "« Un cheval récite l'alphabet » est physiquement impossible (aucune loi biologique ne le permet) mais logiquement possible (aucune contradiction). « Un célibataire est marié » est logiquement possible au sens strict, car sa seule forme n'a rien de contradictoire, mais il est conceptuellement impossible. « Un carré a cinq côtés » est impossible à tous les niveaux.",
        },
        {
          b: "piege",
          titre: "nécessaire, a priori, analytique : trois couples distincts",
          t: [
            "Kripke a séparé trois notions que la tradition confondait. **Nécessaire** et **contingent** parlent de la manière dont une chose est vraie. **A priori** et **a posteriori** parlent de la manière dont on le sait (sans expérience, ou par l'expérience). **Analytique** et **synthétique** parlent de ce qui la rend vraie (le sens des mots ou le monde).",
            "« L'eau est H₂O » est nécessaire (si l'eau existe, c'est cette substance), mais on l'a appris par l'expérience : nécessaire a posteriori. « Le mètre étalon de Paris mesure un mètre » est connu sans mesurer, alors que l'objet aurait pu avoir une autre longueur : contingent a priori.",
          ],
        },
        {
          b: "rem",
          t: "Le choix d'un système modal reflète une thèse sur le niveau de nécessité qu'on étudie. Si les situations se voient toutes, on obtient le système S5, traditionnellement associé à la nécessité logique ou métaphysique. Pour la nécessité physique, ou pour l'idée que ce qui est possible dépend de la situation de départ, des systèmes plus faibles sont plus naturels. Ce sera l'objet des chapitres « Axiomes et propriétés des cadres » et « T, B, S4, S5 et les autres ».",
        },
      ],
    },
    {
      id: "dicto-re",
      titre: "De dicto et de re",
      blocs: [
        {
          b: "p",
          t: "Dans une phrase modale, l'opérateur peut porter sur la phrase entière ou sur la manière dont un objet particulier possède une propriété. La tradition médiévale parlait de sens *composé* et de sens *divisé*, la tradition moderne de **de dicto** (à propos du dit, de l'énoncé) et de **de re** (à propos de la chose).",
        },
        {
          b: "def",
          titre: "modalité de dicto, modalité de re",
          t: [
            "Une modalité est **de dicto** quand elle s'applique à un énoncé complet : « il est nécessaire que *l'énoncé* soit vrai ». C'est la forme $□φ$.",
            "Elle est **de re** quand elle attribue à un objet précis une propriété nécessaire ou possible : « *cet objet* est nécessairement ainsi ». L'opérateur y est dans la portée du nom ou du quantificateur qui désigne l'objet.",
          ],
        },
        {
          b: "ex",
          titre: "le nombre des planètes (Quine)",
          t: [
            "« Le nombre des planètes est nécessairement supérieur à 7. » Deux lectures.",
            "**De dicto** : il est nécessaire que, quel que soit le nombre de planètes du système solaire, ce nombre dépasse 7. C'est faux : il aurait pu y en avoir cinq. Le système solaire a compté neuf planètes avant 2006, et en compte huit depuis la décision de l'Union astronomique internationale, ce qui montre que ce nombre est affaire de fait.",
            "**De re** : le nombre qui se trouve être celui des planètes, c'est-à-dire huit, est nécessairement supérieur à 7. C'est vrai : être plus grand que 7 est, pour un nombre donné, une affaire de mathématiques : c'est nécessaire dès que c'est vrai.",
          ],
        },
        {
          b: "p",
          t: "L'exemple montre que, dans une phrase modale, on ne peut pas remplacer un terme par un autre qui désigne la même chose. « 8 est nécessairement supérieur à 7 » est vraie, « le nombre des planètes est égal à 8 » aussi, et pourtant « le nombre des planètes est nécessairement supérieur à 7 » est fausse en lecture de dicto. Quine en tirait un doute sur le sens de la modalité *de re* : à ses yeux, dire qu'un objet possède une propriété « nécessairement » dépend de la manière de le désigner. Kripke et d'autres ont répondu en distinguant les noms propres (qui désignent le même objet dans toute situation) des descriptions (qui peuvent changer de référent). La suite de cette logique, au premier ordre, y revient.",
        },
        {
          b: "h",
          t: "Ce que cela donne en logique propositionnelle",
        },
        {
          b: "p",
          t: "Sans quantificateurs, la même ambiguïté se voit dans la **portée** de l'opérateur. Soit $p$ : « Paul est célibataire » ; $q$ : « Paul n'est pas marié ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "$□(p → q)$ : nécessité de la conséquence", t: "« Nécessairement, si Paul est célibataire, il n'est pas marié. » Vraie : c'est une affaire de sens. C'est l'analogue de la lecture de dicto (nécessité de la conséquence)." },
            { titre: "$p → □q$ : nécessité du conséquent", t: "« Si Paul est célibataire, alors il est nécessairement non marié. » Fausse : Paul pourrait se marier. C'est l'analogue, sans quantificateur, de la lecture de re (nécessité du conséquent) : on suppose $p$ vraie, puis on affirme que $q$ est nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Les médiévaux appelaient cette distinction *necessitas consequentiae* et *necessitas consequentis*. Elle explique de vieilles confusions. Aristote écrit que « ce qui est, quand il est, est nécessairement » : *si* Socrate est assis, *alors* il est assis nécessairement, c'est-à-dire $□(p → p)$, ce qui est trivial. Il ne faut surtout pas lire $p → □p$, qui dirait que tout ce qui est vrai est nécessaire, et supprimerait toute contingence. De même, « un homme debout peut être assis » est vraie au sens divisé (cet homme, debout, a la capacité de s'asseoir) et fausse au sens composé (il n'est pas possible d'être debout et assis à la fois : $◇(p ∧ q)$ avec $p$ « il est debout » et $q$ « il est assis »).",
        },
        {
          b: "retenir",
          t: [
            "$□(p → q)$ et $p → □q$ ne sont pas équivalentes, et aucune des deux n'entraîne l'autre.",
            "Avant de formaliser, demande-toi sur quoi porte « nécessairement » : la phrase entière, ou seulement ce qui suit « alors ».",
            "Devant un terme qui décrit un objet (« le nombre des planètes »), « nécessairement » se lit de dicto ou de re, et la valeur de vérité peut changer.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "m01",
      niveau: 1,
      notions: ["statuts", "modalite"],
      type: "mondes",
      modele: univ,
      formule: "◇q",
      consigne: "Trois mondes se voient tous ; $q$ est vraie en w1 et w2. Touche les mondes où $◇q$ est vraie.",
    },
    {
      id: "m02",
      niveau: 1,
      notions: ["statuts", "bilateral"],
      type: "monde",
      modele: univ,
      formule: "◇q ∧ ◇¬q",
      monde: "w1",
      consigne: "Dans ce modèle, $q$ est-elle contingente au monde w1 (c'est-à-dire $◇q ∧ ◇¬q$ y est-elle vraie) ?",
    },
    {
      id: "m03",
      niveau: 1,
      notions: ["statuts", "dualite"],
      type: "monde",
      modele: univ,
      formule: "¬◇r",
      monde: "w2",
      consigne: "La proposition $r$ est fausse partout. Est-elle impossible au monde w2 (la formule $¬◇r$ y est-elle vraie) ?",
    },
    {
      id: "m04",
      niveau: 1,
      notions: ["modalite"],
      type: "qcm",
      question: "Parmi ces phrases vraies, laquelle est contingente ?",
      options: [
        { t: "Un triangle a trois côtés.", pourquoi: "Elle ne peut pas être fausse : elle est nécessaire." },
        { t: "La Mayenne est un département français.", juste: true, pourquoi: "Elle est vraie, mais l'histoire administrative aurait pu découper autrement le territoire : elle est contingente." },
        { t: "Aucun célibataire n'est marié.", pourquoi: "Vraie par le sens des mots : nécessaire (conceptuellement)." },
        { t: "Si la neige est blanche, la neige est blanche.", pourquoi: "C'est une tautologie : nécessaire." },
      ],
    },
    {
      id: "m05",
      niveau: 1,
      notions: ["modalite"],
      type: "vraifaux",
      affirmation: "Si $p$ est vraie, alors $□p$ est vraie.",
      juste: false,
      pourquoi: "Ce serait dire que toute vérité est nécessaire. « Paris est la capitale de la France » est vraie sans être nécessaire : elle aurait pu être fausse. D'où l'absence de table de vérité pour $□$.",
    },
    {
      id: "m06",
      niveau: 1,
      notions: ["sortes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases expriment une modalité déontique ?",
      options: [
        { t: "Il est interdit de stationner ici.", juste: true, pourquoi: "Une interdiction relève des normes : modalité déontique." },
        { t: "Il se peut qu'il pleuve demain.", pourquoi: "Une éventualité : modalité aléthique ou épistémique, selon qu'on parle du monde ou de ce qu'on sait." },
        { t: "Tu dois rendre ce livre avant vendredi.", juste: true, pourquoi: "Une obligation : modalité déontique." },
        { t: "Il sait que Paris est en France.", pourquoi: "Savoir est une modalité épistémique." },
      ],
    },
    {
      id: "m07",
      niveau: 1,
      notions: ["dualite", "statuts"],
      type: "valide-modal",
      formule: "□p ↔ ¬◇¬p",
      systeme: "K",
      consigne: "La nécessité de $p$ revient-elle à l'impossibilité de la négation de $p$ ? La formule $□p ↔ ¬◇¬p$ est-elle valide dans le système K ?",
    },
    {
      id: "c2-m01",
      niveau: 1,
      notions: [
        "notations"
      ],
      type: "qcm",
      question: "Un vieux manuel écrit « $Mp$ » pour « il est possible que $p$ ». Quel opérateur de ce cours est le même ?",
      options: [
        {
          t: "$◇$ (le diamant).",
          juste: true,
          pourquoi: "Łukasiewicz, Feys et von Wright notent M la possibilité : $Mp$ est notre $◇p$."
        },
        {
          t: "$□$ (la boîte).",
          pourquoi: "$□$ est la nécessité ; la lettre L joue son rôle chez ces auteurs, pas M."
        },
        {
          t: "Aucun : M est un système de logique et non un opérateur.",
          pourquoi: "M est bien aussi le nom du système KT, mais ici la lettre est suivie d'une formule : c'est l'opérateur de possibilité."
        },
        {
          t: "$¬□p$.",
          pourquoi: "$¬□p$ dit seulement que $p$ n'est pas nécessaire, ce qui est un autre énoncé."
        }
      ]
    },
    {
      id: "m08",
      niveau: 2,
      notions: ["modalite", "sortes"],
      type: "mondes",
      modele: ideal,
      formule: "□p",
      consigne: "Les mondes accessibles à w1 sont ceux où la règle est respectée ($p$ y est vraie). Touche les mondes où $□p$ est vraie. Que remarques-tu sur w2 et w3 ?",
      explication: "En w2 et w3, aucun monde n'est accessible : $□p$ y est vraie sans rien à vérifier, comme « toutes les licornes de cette pièce sont blanches » est vraie à vide. C'est aussi pourquoi $□p → ◇p$ n'est pas valide dans K.",
    },
    {
      id: "m09",
      niveau: 2,
      notions: ["sortes", "carre"],
      type: "construire-kripke",
      vraies: ["□p"],
      fausses: ["p"],
      consigne: "Construis un modèle et un monde où $□p$ est vraie et $p$ fausse (« il faut que $p$ » sans que $p$ soit réalisée).",
    },
    {
      id: "m10",
      niveau: 2,
      notions: ["statuts", "bilateral"],
      type: "construire-kripke",
      vraies: ["◇p", "◇¬p"],
      fausses: ["□p", "□¬p"],
      consigne: "Construis un modèle et un monde où $p$ est contingente.",
    },
    {
      id: "m11",
      niveau: 2,
      notions: ["bilateral", "statuts"],
      type: "qcm",
      question: "Quelle formule exprime « $p$ est contingente » au sens bilatéral ?",
      options: [
        { t: "$◇p ∧ ◇¬p$", juste: true, pourquoi: "La proposition peut être vraie et peut être fausse." },
        { t: "$◇p$", pourquoi: "Elle dit seulement que $p$ est possible : le nécessaire l'est aussi." },
        { t: "$¬□p$", pourquoi: "C'est le sens faible (« non nécessaire »). Il est vrai aussi d'une proposition impossible." },
        { t: "$□p ∨ □¬p$", pourquoi: "C'est la négation du contingent : $p$ est déterminée (nécessaire ou impossible)." },
      ],
    },
    {
      id: "m12",
      niveau: 2,
      notions: ["statuts", "dualite"],
      type: "formaliser",
      phrase: "Il est impossible qu'il pleuve et qu'il ne pleuve pas en même temps.",
      dictionnaire: { p: "Il pleut." },
      attendue: "¬◇(p ∧ ¬p)",
      l: "modale",
    },
    {
      id: "m13",
      niveau: 2,
      notions: ["bilateral", "statuts"],
      type: "formaliser",
      phrase: "Il est contingent qu'il pleuve : il peut pleuvoir comme ne pas pleuvoir.",
      dictionnaire: { p: "Il pleut." },
      attendue: "◇p ∧ ◇¬p",
      l: "modale",
    },
    {
      id: "c2-m02",
      niveau: 2,
      notions: [
        "notations"
      ],
      type: "vraifaux",
      affirmation: "Dans la notation L, M, la formule *L p ↔ ¬M¬p* exprime la même dualité que $□p ↔ ¬◇¬p$.",
      juste: true,
      pourquoi: "L et M sont $□$ et $◇$ sous d'autres noms : la dualité (nécessaire = non possible que non) ne dépend pas de la lettre choisie."
    },
    {
      id: "c2-m03",
      niveau: 2,
      notions: [
        "homonymes"
      ],
      type: "vraifaux",
      affirmation: "Le $P$ de la logique déontique (« permis ») est le même opérateur que le $P$ de la logique du temps (« il a été le cas que »).",
      juste: false,
      pourquoi: "Même lettre, deux opérateurs : l'un parle de normes (« il est permis que »), l'autre du passé (« à un instant antérieur »). Leurs axiomes diffèrent : *O p → P p* (l'obligatoire est permis) n'a aucun équivalent pour le passé."
    },
    {
      id: "m19",
      niveau: 3,
      notions: ["bilateral", "hexagone"],
      type: "mondes",
      modele: quatre,
      formule: "◇p ∧ ◇¬p",
      consigne: "Quatre mondes se voient tous ; $p$ est vraie en w1 et w2. En quels mondes $p$ est-elle contingente (le sommet Y de l'hexagone) ?",
    },
    {
      id: "m20",
      niveau: 3,
      notions: ["hexagone", "carre"],
      type: "mondes",
      modele: quatre,
      formule: "□p ∨ □¬p",
      consigne: "Même modèle. En quels mondes $p$ est-elle déterminée (le sommet U : nécessaire ou impossible) ?",
    },
    {
      id: "m21",
      niveau: 3,
      notions: ["hexagone"],
      type: "qcm",
      question: "Dans l'hexagone de Blanché, quel pôle est contradictoire du sommet Y (« contingent », $◇p ∧ ◇¬p$) ?",
      options: [
        { t: "U : $□p ∨ □¬p$", juste: true, pourquoi: "La négation de $◇p ∧ ◇¬p$ est $¬◇p ∨ ¬◇¬p$, c'est-à-dire $□¬p ∨ □p$ : exactement U." },
        { t: "A : $□p$", pourquoi: "A est contradictoire de O ; elle est seulement incompatible avec Y." },
        { t: "I : $◇p$", pourquoi: "I est contradictoire de E. Et Y entraîne I : elles peuvent être vraies ensemble." },
        { t: "O : $◇¬p$", pourquoi: "Y entraîne O ; elles ne sont donc pas contradictoires." },
      ],
    },
    {
      id: "m22",
      niveau: 3,
      notions: ["niveaux"],
      type: "qcm",
      question: "Laquelle de ces phrases est physiquement impossible mais logiquement possible ?",
      options: [
        { t: "Une pierre lâchée dans le vide remonte d'elle-même vers le haut, sans cause.", juste: true, pourquoi: "Contraire aux lois de la physique, mais non contradictoire : une autre physique la permettrait." },
        { t: "Un carré a cinq côtés.", pourquoi: "Impossible à tous les niveaux, c'est une contradiction de sens." },
        { t: "Il pleut ou il ne pleut pas.", pourquoi: "Nécessaire à tous les niveaux." },
        { t: "Un homme est à la fois grand et petit pour la même mesure.", pourquoi: "Contradictoire : logiquement impossible." },
      ],
    },
    {
      id: "m23",
      niveau: 3,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "Une vérité logiquement nécessaire est toujours physiquement nécessaire, mais l'inverse est faux.",
      juste: true,
      pourquoi: "Les situations physiquement possibles sont parmi les logiquement possibles. Ce qui est vrai dans toutes les secondes l'est donc dans toutes les premières. Mais une loi de la nature est physiquement nécessaire sans l'être logiquement : une autre physique n'est pas contradictoire.",
    },
    {
      id: "m24",
      niveau: 3,
      notions: ["niveaux"],
      type: "vraifaux",
      affirmation: "Si une vérité est connue a priori, elle est nécessaire.",
      juste: false,
      pourquoi: "A priori décrit la manière de connaître, nécessaire la manière d'être vrai. Kripke donne des vérités contingentes a priori, comme « le mètre étalon de Paris mesure un mètre » (pour qui a fixé l'unité par cet objet).",
    },
    {
      id: "m25",
      niveau: 3,
      notions: ["dicto-re", "portee"],
      type: "formaliser",
      phrase: "Nécessairement, si Paul est célibataire, il n'est pas marié.",
      dictionnaire: { p: "Paul est célibataire.", q: "Paul n'est pas marié." },
      attendue: "□(p → q)",
      l: "modale",
    },
    {
      id: "m26",
      niveau: 3,
      notions: ["dicto-re", "portee"],
      type: "formaliser",
      phrase: "Si Paul est célibataire, alors il est nécessairement non marié.",
      dictionnaire: { p: "Paul est célibataire.", q: "Paul est non marié." },
      attendue: "p → □q",
      l: "modale",
    },
    {
      id: "m38",
      niveau: 3,
      notions: ["hexagone", "dualite"],
      type: "monde",
      modele: ideal,
      formule: "¬(□p ∨ □¬p)",
      monde: "w1",
      consigne: "Dans le modèle où w1 voit w2 et w3 (où $p$ est vraie), $p$ est-elle contingente en w1 ? Autrement dit, la négation de « $p$ est déterminée », $¬(□p ∨ □¬p)$, y est-elle vraie ?",
    },
    {
      id: "m39",
      niveau: 3,
      notions: ["hexagone", "statuts"],
      type: "formaliser",
      phrase: "Il est déjà tranché s'il pleuvra : ou bien c'est nécessaire, ou bien c'est impossible.",
      dictionnaire: { p: "Il pleut." },
      attendue: "□p ∨ □¬p",
      l: "modale",
    },
    {
      id: "c2-m04",
      niveau: 3,
      notions: [
        "homonymes"
      ],
      type: "qcm",
      question: "Dans le carré modal, que désigne le coin « E » ?",
      options: [
        {
          t: "$□¬p$ : il est impossible que $p$ (la proposition universelle négative d'Aristote).",
          juste: true,
          pourquoi: "Les lettres A, E, I, O viennent de la syllogistique : A universelle affirmative ($□p$), E universelle négative ($□¬p$), I particulière affirmative ($◇p$), O particulière négative ($◇¬p$)."
        },
        {
          t: "Le quantificateur de chemin « il existe un chemin » de la CTL.",
          pourquoi: "C'est une autre logique, qui a seulement la même lettre."
        },
        {
          t: "« Tout le monde sait que », l'opérateur $E_G$.",
          pourquoi: "$E_G$ est épistémique, avec un indice de groupe ; rien à voir avec le coin du carré."
        },
        {
          t: "L'existence d'un individu, notée *E!* en logique libre.",
          pourquoi: "Encore un autre sens de la lettre E."
        }
      ]
    },
    {
      id: "c2-m05",
      niveau: 3,
      notions: [
        "homonymes",
        "notations"
      ],
      type: "qcm",
      question: "Le nom « M » apparaît dans « le système M » et dans « $Mp$ ». Que peut-on dire ?",
      options: [
        {
          t: "Le système M est un autre nom de KT ; dans $Mp$, M est l'opérateur de possibilité. Seul le contexte les distingue.",
          juste: true,
          pourquoi: "Un système (ensemble de formules démontrables) et un opérateur (qui forme une formule) n'ont rien de commun que la lettre."
        },
        {
          t: "M est partout l'opérateur de possibilité, car le système M est le système de la possibilité.",
          pourquoi: "Faux : le système M est KT, le système de la réflexivité ; la possibilité n'y est pas plus à l'honneur que dans K."
        },
        {
          t: "M est partout un système, jamais un opérateur.",
          pourquoi: "Faux : chez Łukasiewicz, Feys et von Wright, M est bien l'opérateur de possibilité."
        },
        {
          t: "M désigne un monde de Kripke.",
          pourquoi: "Les mondes se notent w, v, u ; M s'écrit parfois pour un modèle, jamais pour un monde."
        }
      ]
    },
    {
      id: "m27",
      niveau: 4,
      notions: ["dicto-re"],
      type: "qcm",
      question: "« Le nombre des planètes est nécessairement supérieur à 7. » De quelle lecture dit-on qu'elle est vraie ?",
      options: [
        { t: "De re : le nombre qui est en fait celui des planètes (huit) est nécessairement supérieur à 7.", juste: true, pourquoi: "Un nombre précis est ou n'est pas supérieur à 7 de toute nécessité : pour huit, c'est le cas." },
        { t: "De dicto : dans toute situation, le système solaire a plus de sept planètes.", pourquoi: "Faux : il aurait pu en avoir moins. Le nombre de planètes est contingent." },
        { t: "Les deux lectures sont vraies.", pourquoi: "Seule la lecture de re l'est ; la lecture de dicto porte sur une description qui peut varier." },
        { t: "Aucune des deux.", pourquoi: "La lecture de re est vraie : huit est nécessairement supérieur à 7." },
      ],
    },
    {
      id: "m28",
      niveau: 4,
      notions: ["dicto-re", "portee"],
      type: "vraifaux",
      affirmation: "« Un homme debout peut être assis » est vraie au sens composé (on peut être debout et assis à la fois), et fausse au sens divisé.",
      juste: false,
      pourquoi: "C'est l'inverse. Au sens composé, il faudrait que $◇(p ∧ q)$ : être debout et assis en même temps, ce qui est impossible. Au sens divisé, l'homme qui est debout peut s'asseoir : $p ∧ ◇q$, ce qui est vrai.",
    },
    {
      id: "m29",
      niveau: 4,
      notions: ["portee", "dicto-re"],
      type: "valide-modal",
      formule: "□(p → q) → (p → □q)",
      systeme: "S5",
      consigne: "Aristote ne confond pas la nécessité de la conséquence ($□(p → q)$) et celle du conséquent ($p → □q$). La première entraîne-t-elle la seconde dans S5 ? Sinon, construis un contre-modèle.",
    },
    {
      id: "m30",
      niveau: 4,
      notions: ["portee", "dicto-re"],
      type: "valide-modal",
      formule: "(p → □q) → □(p → q)",
      systeme: "S5",
      consigne: "Et la réciproque : $p → □q$ entraîne-t-elle $□(p → q)$ dans S5 ? Sinon, construis un contre-modèle.",
    },
    {
      id: "m31",
      niveau: 4,
      notions: ["portee", "statuts"],
      type: "valide-modal",
      formule: "□(p ∨ ¬p) → (□p ∨ □¬p)",
      systeme: "S5",
      consigne: "Il est nécessaire que $p$ ou non-$p$ (la bataille navale a lieu demain ou n'a pas lieu). En découle-t-il que $p$ est nécessaire ou que sa négation l'est ? Dans S5, la formule est-elle valide ?",
    },
    {
      id: "m32",
      niveau: 4,
      notions: ["hexagone", "dualite"],
      type: "valide-modal",
      formule: "¬(□p ∨ □¬p) ↔ (◇p ∧ ◇¬p)",
      systeme: "K",
      consigne: "Le sommet U de l'hexagone (« déterminé ») et le sommet Y (« contingent ») sont contradictoires. Cette équivalence est-elle valide dans K ?",
    },
    {
      id: "m40",
      niveau: 4,
      notions: ["bilateral", "statuts", "dicto-re"],
      type: "formaliser",
      phrase: "Paul est célibataire, mais il aurait pu ne pas l'être.",
      dictionnaire: { p: "Paul est célibataire." },
      attendue: "p ∧ ◇¬p",
      l: "modale",
    },
    {
      id: "m33",
      niveau: 5,
      notions: ["niveaux", "statuts"],
      type: "construire-kripke",
      vraies: ["p", "◇¬p"],
      fausses: [],
      systeme: "S5",
      consigne: "Construis un modèle à relation d'équivalence et un monde où $p$ est vraie et contingente (une vérité qui aurait pu être fausse).",
    },
    {
      id: "m34",
      niveau: 5,
      notions: ["carre", "hexagone"],
      type: "construire-kripke",
      vraies: ["□p ∨ □¬p"],
      fausses: ["□p"],
      systeme: "S5",
      consigne: "Construis un modèle à relation d'équivalence et un monde où $p$ est déterminée (sommet U) sans être nécessaire : elle est donc impossible.",
    },
    {
      id: "m35",
      niveau: 5,
      notions: ["bilateral", "statuts"],
      type: "valide-modal",
      formule: "□p ∨ □¬p ∨ (◇p ∧ ◇¬p)",
      systeme: "K",
      consigne: "La tripartition nécessaire, impossible, contingent est-elle exhaustive dans K, sans supposer que $□p → ◇p$ ? Cette formule est-elle valide dans K ? (Ses exclusions, elles, demandent D : voir l'exercice sur $□p$ et $□¬p$ vrais ensemble.)",
    },
    {
      id: "m36",
      niveau: 5,
      notions: ["niveaux", "sortes"],
      type: "cadre",
      modele: quatre,
      consigne: "Dans ce modèle, les quatre situations se voient toutes, comme dans la lecture traditionnelle de la nécessité logique. Quelles propriétés a la relation ?",
    },
    {
      id: "m37",
      niveau: 5,
      notions: ["sortes", "carre"],
      type: "cadre",
      modele: ideal,
      consigne: "Dans ce modèle déontique, w1 voit w2 et w3. Quelles propriétés a la relation ? En particulier, un monde sans successeur existe-t-il (rappel : il casse le carré) ?",
    },
  ],
};
