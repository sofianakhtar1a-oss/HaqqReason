import type { Chapitre, ModeleSaisi } from "../types";

/** Quatre instants en ligne t1 < t2 < t3 < t4 (ordre strict, transitif) : p vraie en t2 et t3, q vraie en t1. */
const ligne4: ModeleSaisi = {
  mondes: ["t1", "t2", "t3", "t4"],
  relations: {
    "": [
      ["t1", "t2"], ["t1", "t3"], ["t1", "t4"],
      ["t2", "t3"], ["t2", "t4"],
      ["t3", "t4"],
    ],
  },
  valuation: { p: ["t2", "t3"], q: ["t1"] },
};

/**
 * Un temps ramifié vers l'avenir : aujourd'hui (t0), deux lendemains possibles (t1a avec bataille, t1b sans bataille),
 * puis un surlendemain sur chaque branche. La relation est transitive : t0 précède les quatre autres instants.
 */
const arbre: ModeleSaisi = {
  mondes: ["t0", "t1a", "t1b", "t2a", "t2b"],
  relations: {
    "": [
      ["t0", "t1a"], ["t0", "t1b"], ["t0", "t2a"], ["t0", "t2b"],
      ["t1a", "t2a"], ["t1b", "t2b"],
    ],
  },
  valuation: { p: ["t1a"], q: ["t2a"] },
};

/** Un temps circulaire à trois instants : chacun précède chacun (lui-même compris). p vraie en a seulement. */
const cercle: ModeleSaisi = {
  mondes: ["a", "b", "c"],
  relations: {
    "": [
      ["a", "a"], ["a", "b"], ["a", "c"],
      ["b", "a"], ["b", "b"], ["b", "c"],
      ["c", "a"], ["c", "b"], ["c", "c"],
    ],
  },
  valuation: { p: ["a"] },
};

/** Trois instants en ligne, avec un « présent » t2 : p vraie en t1 et t3 mais pas en t2. */
const ligne3: ModeleSaisi = {
  mondes: ["t1", "t2", "t3"],
  relations: { "": [["t1", "t2"], ["t1", "t3"], ["t2", "t3"]] },
  valuation: { p: ["t1", "t3"], q: ["t2"] },
};

/** Les entiers naturels 0 < 1 < 2 < 3, tronqués à quatre instants, avec p vraie en 1 et 3. */
const entiers: ModeleSaisi = {
  mondes: ["0", "1", "2", "3"],
  relations: {
    "": [
      ["0", "1"], ["0", "2"], ["0", "3"],
      ["1", "2"], ["1", "3"],
      ["2", "3"],
    ],
  },
  valuation: { p: ["1", "3"] },
};

export const temps: Chapitre = {
  id: "temps",
  titre: "Le temps en logique",
  resume:
    "Diodore et l'argument dominateur, la bataille navale d'Aristote, les futurs contingents, Ockham, McTaggart et ses séries A et B ; temps linéaire, ramifié, discret, dense ; instants et intervalles.",
  notions: [
    { id: "raisons", nom: "Pourquoi une logique du temps : la logique classique est sans temps" },
    { id: "deux-approches", nom: "Deux manières de traiter le temps : variables de dates ou opérateurs de temps" },
    { id: "diodore", nom: "Les modalités de Diodore écrites avec F et G" },
    { id: "bataille", nom: "La bataille navale dans un temps ramifié : un passé fixé, un avenir ouvert" },
    { id: "reponses", nom: "Futurs contingents : Łukasiewicz, supervaluations" },
    { id: "ockham", nom: "Ockham, Peirce, les futurs contingents et le temps ramifié" },
    { id: "paresseux", nom: "L'argument paresseux et les événements « co-fatés » de Chrysippe" },
    { id: "mctaggart", nom: "McTaggart : les séries A et B et l'irréalité du temps" },
    { id: "a-theorie", nom: "Prior et la primauté du temps grammatical" },
    { id: "lineaire", nom: "Temps linéaire" },
    { id: "ramifie", nom: "Temps ramifié" },
    { id: "discret-dense", nom: "Temps discret, dense, continu, borné" },
    { id: "cyclique", nom: "Temps circulaire et temps sans début ni fin" },
    { id: "intervalles", nom: "Instants et intervalles" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Pourquoi une logique du temps ?",
      blocs: [
        {
          b: "p",
          t: "Les logiques que tu as rencontrées jusqu'ici ne connaissent pas le temps. Une proposition y est vraie ou fausse, point final : « Socrate est mortel », « 2 + 2 = 4 ». On les écrit toutes au présent, mais c'est un présent qui ne date de rien, le présent « de la vérité éternelle » des mathématiques. Dans la langue de tous les jours, au contraire, presque chaque phrase est conjuguée, et sa vérité dépend du moment où on la prononce : « Il pleut » est vrai ce matin et faux ce soir.",
        },
        {
          b: "p",
          t: "Le temps du verbe n'est pas un détail de grammaire : il commande des raisonnements. De « Léa a voyagé », « qui a voyagé est cultivé », « qui est cultivé enseignera », on conclut « Léa enseignera ». Ce raisonnement est valide, mais la logique des prédicats ne le voit qu'au prix d'un artifice : on traite « a voyagé », « est cultivé » et « enseignera » comme trois prédicats sans lien. Elle manque alors ce qui fait la parenté de « Léa enseigne », « Léa a enseigné » et « Léa enseignera », et toutes les lois qui en découlent (par exemple : ce qui est vrai maintenant sera toujours passé plus tard).",
        },
        {
          b: "histoire",
          titre: "le temps est-il extérieur à la logique ?",
          t: [
            "Pendant longtemps, la logique a rangé le temps parmi les affaires de la grammaire ou de la physique. Chez les Anciens et chez les médiévaux, on trouve des idées de génie (Diodore, Ockham, on y vient), mais aucun calcul.",
            "Il faut attendre le milieu du XXᵉ siècle pour que des calculs précis apparaissent. En 1957, **Arthur N. Prior** publie *Time and Modality* et fonde la logique temporelle moderne ; ses idées sont reprises dans *Past, Present and Future* (1967). Le chapitre « La logique des temps de Prior » en donne le détail. Celui-ci raconte ce qui l'a préparé : vingt-quatre siècles de réflexion sur le passé, le futur et la vérité.",
          ],
        },
        {
          b: "h",
          t: "Deux manières de faire entrer le temps",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Des variables de dates",
              t: "On garde la logique des prédicats et on ajoute le temps comme un argument supplémentaire : « Il pleut » devient Pluie(t), où t est un instant, et « avant » une relation entre instants. C'est la voie de Russell et de Quine, qui voulait réécrire toute phrase en une « phrase éternelle », vraie ou fausse une fois pour toutes, avec sa date explicite (*Word and Object*, 1960). Le temps est alors un domaine d'objets comme un autre.",
            },
            {
              titre: "Des opérateurs de temps",
              t: "On garde la phrase telle qu'elle est et on la modifie par un opérateur : « Il pleut », « Il a plu », « Il pleuvra », « Il pleuvra toujours ». Les opérateurs jouent pour le temps le rôle que $□$ et $◇$ jouent pour le nécessaire et le possible. C'est la voie de Prior, que son système rend très proche de la logique modale. L'opérateur est le même pour toutes les phrases, et la date n'est jamais nommée : on parle depuis un moment qui est le moment de l'énoncé.",
            },
          ],
        },
        {
          b: "p",
          t: "Les deux voies se rejoignent plus qu'elles ne s'opposent. On verra que toute formule à opérateurs de temps se traduit en formule du premier ordre avec des variables d'instants, et que les opérateurs de Kamp, $U$ (« until », « jusqu'à ce que ») et $S$ (« since », « depuis que »), suffisent sur les entiers et sur les réels à dire tout ce que dit cette dernière (voir « La logique des temps de Prior »). Mais le choix a des conséquences philosophiques : si le langage de base est celui des opérateurs, le passé, le présent et le futur sont des notions premières ; si c'est celui des dates, il n'y a que des instants plus ou moins éloignés les uns des autres, et rien ne distingue « maintenant ». Cette différence est au cœur de l'argument de McTaggart, plus loin.",
        },
        {
          b: "retenir",
          t: [
            "La logique classique est sans temps : la vérité d'une proposition ne dépend d'aucun moment.",
            "Le temps du verbe commande des raisonnements valides qu'on ne peut pas formaliser sans lui.",
            "Deux stratégies : ajouter des variables de dates (logique des prédicats) ou ajouter des opérateurs de temps (Prior).",
          ],
        },
      ],
    },
    {
      id: "diodore-section",
      titre: "Diodore et le temps des modalités",
      blocs: [
        {
          b: "p",
          t: "Diodore Cronos, Philon et la définition du possible par le temps sont présentés dans le chapitre « Des mégariques à Kripke » de la logique modale, et l'argument dominateur dans « Les arguments modaux » ; on n'y revient pas. On ne garde ici que ce qui relève du temps : la traduction des trois modalités de Diodore dans le langage de Prior.",
        },
        {
          b: "def",
          titre: "modalités diodoriennes en F et G",
          t: [
            "Avec les opérateurs de Prior ($F$ : « il sera le cas que », $G$ : « il sera toujours le cas que »), le possible de Diodore (« $p$ est vraie maintenant ou le sera ») s'écrit $p ∨ F p$, son nécessaire (« vraie maintenant et jamais fausse ensuite ») s'écrit $p ∧ G p$ et son impossible (« ni vraie, ni jamais vraie ») s'écrit $¬p ∧ ¬F p$.",
            "Ici $F$ et $G$ portent sur l'avenir *strict*, d'où la disjonction et la conjonction avec $p$ : elles y incluent le présent. On note ◇p := p ∨ F p la première lecture et □p := p ∧ G p la seconde : ce sont le ◇ et le □ de la relation « antérieur ou égal ».",
            "Leurs pendants tournés vers le passé sont $P$ (« il a été le cas que ») et $H$ (« il a toujours été le cas que ») : on les rencontre dès ce chapitre dans les arbres du temps, et le chapitre « La logique des temps de Prior » les définit avec leur dualité. $F$ et $P$ sont les « un jour », $G$ et $H$ les « toujours », comme $◇$ et $□$.",
          ],
        },
        {
          b: "kripke",
          modele: ligne4,
          formules: ["p ∨ F p", "p ∧ G p", "q ∨ F q", "¬q ∧ ¬F q"],
          titre: "Les modalités de Diodore sur quatre instants",
          legende: "Les instants se suivent de t1 à t4 ; $p$ est vraie en t2 et t3 seulement, $q$ en t1 seulement. En t1, $p ∨ F p$ (possible) est vraie et $p ∧ G p$ (nécessaire) est fausse. En t2, $q ∨ F q$ est fausse : $q$ est devenue impossible, et $¬q ∧ ¬F q$ le dit. Même $p$ n'est jamais nécessaire, parce qu'elle est fausse en t4 : le nécessaire est ce qui est vrai pour toujours.",
        },
        {
          b: "thm",
          nom: "Les modalités de Diodore forment un S4 de temps linéaire",
          t: "Sur un ordre strict transitif, les modalités diodoriennes ◇p := p ∨ F p et □p := p ∧ G p satisfont les axiomes de S4 : □(p → q) → (□p → □q), □p → p et □p → □□p. Si l'ordre est de plus linéaire, elles satisfont aussi l'axiome de linéarité de S4.3 : ◇p ∧ ◇q → ◇(p ∧ ◇q) ∨ ◇(p ∧ q) ∨ ◇(q ∧ ◇p).",
          preuve: [
            "On lit □p comme « p est vraie en tout instant égal à t ou postérieur à t ». C'est la modalité de la relation « antérieur ou égal », qui est réflexive (d'où l'axiome T) et transitive (d'où l'axiome 4, la distribution de K valant pour toute relation) : la correspondance est celle des chapitres « Axiomes et propriétés des cadres » et « T, B, S4, S5 et les autres » de la logique modale.",
            "Si l'ordre est linéaire, deux instants futurs de t sont toujours comparables ou égaux. Si p est vraie en un instant u et q en un instant v, tous deux égaux à t ou postérieurs, alors u et v sont égaux (et p ∧ q y est vraie), ou u précède v (et p ∧ ◇q est vraie en u), ou v précède u (et q ∧ ◇p l'est en v). C'est exactement l'axiome de linéarité.",
          ],
        },
        {
          b: "rem",
          t: "C'est bien S4.3 que Prior, Dummett et Lemmon associent à Diodore. Si le temps est celui des entiers naturels, la logique de *(ℕ, ≤)* est un peu plus forte : on y ajoute l'axiome de Dummett (la logique obtenue est parfois notée S4.3.1 ou Dum). Les ordres de ce genre, qui dépendent de propriétés non définissables au premier ordre, sont étudiés dans « Les propriétés du temps ».",
        },
        {
          b: "rem",
          t: "La tradition arabe, elle aussi, mêle modalité et temps. Les logiciens du manṭiq distinguent des propositions modales selon qu'elles valent « toujours » (dāʾima), « à un moment déterminé » (waqtiyya) ou « de fait » dans l'un des trois temps (muṭlaqa ʿāmma). On les étudie dans le chapitre « Les propositions modales » du manṭiq, où l'on voit que « toujours » et « un jour » y jouent le rôle de $G$ et $F$.",
        },
        ],
    },
    {
      id: "futurs",
      titre: "Les futurs contingents vus du temps",
      blocs: [
        {
          b: "p",
          t: "La bataille navale d'Aristote est exposée dans le chapitre « Des mégariques à Kripke » de la logique modale ; l'argument fataliste, avec la distinction entre nécessité de la conséquence et nécessité du conséquent, l'est dans « Les arguments modaux ». Ici, on regarde la même question avec le *temps* : qu'est-ce qui distingue l'avenir ouvert du passé fixé ?",
        },
        {
          b: "p",
          t: "Voici un temps ramifié vers l'avenir : aujourd'hui (t0), demain une bataille (t1a, où $p$ est vraie) ou pas (t1b), puis le surlendemain. Ce que la modalité seule ne montre pas, c'est que chaque instant a un passé unique.",
        },
        {
          b: "kripke",
          modele: arbre,
          formules: ["F p", "F ¬p", "G p", "G(p ∨ ¬p)", "P p", "F P p"],
          titre: "Un temps qui se ramifie vers l'avenir",
          legende: "Chaque instant précède tous ceux qui le suivent sur son chemin. En t0, $F p$ et $F ¬p$ sont vraies, au sens de « il y a un avenir possible où » ; $G p$ et $G ¬p$ sont fausses. En t2a, $P p$ est vraie : sur ce chemin la bataille a eu lieu, et plus rien n'y peut changer. En t2b, $P p$ est fausse. Le passé de chaque instant est un chemin unique, alors que l'avenir de t0 est une fourche.",
        },
        {
          b: "rem",
          titre: "attention à la lecture de F et G sur un arbre",
          t: "Dans ce bloc, comme dans tout système de Prior sur un temps ramifié, $F p$ se lit « il y a un avenir possible dans lequel $p$ » et $G p$ « dans tous les avenirs possibles, toujours $p$ ». Ce n'est pas la lecture de la langue : « il y aura une bataille » ne veut pas dire « il y a une possibilité de bataille ». La lecture ordinaire du futur demande qu'on parle d'un *chemin* particulier de l'arbre (voir plus bas).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Nier la bivalence",
              t: "Les phrases sur un futur contingent ne sont ni vraies ni fausses *aujourd'hui*. C'est le choix de **Łukasiewicz** (1920), qui introduit une troisième valeur ; voir le chapitre « La logique de Łukasiewicz » des logiques multivaluées. Défaut : $p ∨ ¬p$ prend elle aussi la valeur du milieu, ce qui contredit la thèse d'Aristote que cette disjonction est vraie.",
            },
            {
              titre: "Supervaluer sur les futurs possibles",
              t: "On garde deux valeurs, mais une phrase est vraie quand elle l'est sur *tous* les futurs possibles : c'est la méthode des **supervaluations** (van Fraassen 1966, appliquée au temps par Thomason 1970). $p ∨ ¬p$ est vraie parce qu'elle l'est sur chaque futur ; ni $p$ ni $¬p$ ne l'est.",
            },
            {
              titre: "Garder la vérité du futur sans sa nécessité",
              t: "C'est la solution d'**Ockham** (vers 1322-1324), détaillée dans la section suivante : une phrase sur le futur peut être vraie *maintenant* sans que sa vérité soit nécessaire.",
            },
          ],
        },
      ],
    },
    {
      id: "ockham-section",
      titre: "Ockham, Peirce et le temps ramifié",
      blocs: [
        {
          b: "p",
          t: "**Guillaume d'Ockham** (vers 1285-1347) traite la question dans son *Traité sur la prédestination et la prescience divine à l'égard des futurs contingents*. Il y soutient que, pour Dieu comme pour nous, de deux contradictoires sur le futur contingent, l'une est vraie et l'autre fausse, mais que cette vérité est elle-même contingente. Son outil est une distinction entre deux sortes de propositions au passé ou au présent.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Strictement au passé",
              t: "Elle ne dépend que de ce qui s'est passé, sans rien dire du futur : « Hier, il a plu. » Elle est nécessaire (au sens de : plus aucune action ne peut la changer).",
            },
            {
              titre: "Au passé seulement en apparence",
              t: "Elle est grammaticalement au passé, mais elle équivaut à une proposition sur le futur : « Il y a dix ans, il était vrai qu'il pleuvrait aujourd'hui. » Sa vérité dépend de l'avenir ; elle n'est donc pas nécessaire. Les modernes parlent de **faits durs** (vraiment du passé) et de **faits mous** (qui dépendent du futur).",
            },
          ],
        },
        {
          b: "p",
          t: "L'argument fataliste suppose la fixité du passé *en bloc*. Ockham la restreint aux faits durs. Le fait que « il était vrai hier que la bataille aurait lieu » n'est pas un fait dur : c'est un fait mou, qui dépend de la bataille elle-même.",
        },
        {
          b: "def",
          titre: "temps ramifié (arbre)",
          t: "Un **temps ramifié** vers l'avenir est un ensemble d'instants muni d'un ordre strict $<$ dans lequel le passé de chaque instant est linéaire : deux instants antérieurs à un même instant sont toujours comparables. L'avenir peut se diviser. Une **histoire** (ou chemin, ou ligne) est une partie maximale d'instants deux à deux comparables : une manière que le temps a de se dérouler de bout en bout.",
        },
        {
          b: "p",
          t: "Prior, dans *Past, Present and Future* (1967), met en regard deux manières de lire « il y aura » sur un temps ramifié, qu'il rattache à deux noms. Il ne faut pas les confondre avec l'opérateur $F$ de la logique de Prior sur un arbre, qui parle de tous les avenirs possibles.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Lecture peircéenne",
              t: "« Il y aura $p$ » veut dire : quel que soit le chemin que prendra le temps à partir d'ici, il y aura un instant où $p$. L'avenir est vrai seulement quand il est inévitable. Prior rattache cette lecture à Peirce, pour qui « sera » signifie « sera nécessairement ». Dans l'arbre ci-dessus, « il y aura bataille » est fausse en t0 (un chemin l'évite) et « il n'y aura jamais de bataille » aussi (un chemin la contient). En revanche « il y aura bataille ou il n'est pas vrai qu'il y en aura » est vraie : le tiers exclu reste valide, et c'est la solution d'Aristote ; ce qui tombe, c'est la loi « il y aura $p$ ou il y aura non-$p$ ».",
            },
            {
              titre: "Lecture ockhamiste",
              t: "On évalue la phrase *en un instant et le long d'un chemin* : « il y aura $p$ » est vraie en t0 sur le chemin qui passe par t1a (parce que $p$ est vraie en t1a), fausse sur celui qui passe par t1b. Un opérateur de nécessité (« c'est fixé que ») parle de tous les chemins qui passent par l'instant. Les futurs sont donc vrais ou faux, comme chez Ockham, et c'est le choix du chemin qui détermine la valeur.",
            },
          ],
        },
        {
          b: "p",
          t: "Chacune a ses défauts. La lecture ockhamiste fait dépendre la vérité d'un chemin, mais quel chemin est le « vrai » ? Belnap et Green (1994) ont soutenu qu'il n'y a pas, parmi les chemins, de « ligne rouge mince » qui serait le futur réel, et que la sémantique ockhamiste l'oublie. La lecture peircéenne rend faux « il y aura demain une bataille », même quand elle est probable. On retrouvera cette divergence quand on distinguera les quantificateurs de chemin de la logique CTL (« CTL : le temps arborescent ») : le quantificateur *A* y joue le rôle de la lecture peircéenne.",
        },
        {
          b: "histoire",
          titre: "l'argument paresseux",
          t: [
            "Les Anciens tiraient du fatalisme un argument pratique, que les stoïciens nommaient l'**argument paresseux** (*argos logos*) ; Cicéron le rapporte dans le *Du destin* (§ 28-30) et Origène dans le *Contre Celse* (II, 20). En substance : si tu dois guérir de cette maladie, tu en guériras, que tu appelles le médecin ou non ; si tu dois ne pas en guérir, tu n'en guériras pas, que tu l'appelles ou non ; or l'un ou l'autre est ton destin ; il est donc inutile d'appeler le médecin.",
            "**Chrysippe** répond que certains événements sont **co-fatés** (*confatalia*) : il est fixé que tu guériras *et* que tu appelleras le médecin, les deux faits vont ensemble, et la prémisse « que tu l'appelles ou non » sépare à tort ce que le destin tient lié. Dans le vocabulaire de ce chapitre : sur un temps ramifié, « tu guériras » n'a pas la même valeur sur la branche où tu appelles le médecin et sur celle où tu ne l'appelles pas, et c'est ton choix qui sélectionne la branche. L'argument paresseux est un fatalisme appliqué à l'action ; il tombe pour la même raison que le fatalisme logique (confondre la nécessité de la conséquence et celle du conséquent : voir « Les arguments modaux »).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Aristote : la disjonction « bataille ou pas de bataille » est nécessaire, aucun de ses membres ne l'est.",
            "Une phrase sur le futur peut être vraie maintenant sans que son contenu soit nécessaire : c'est la distinction d'Ockham entre faits durs et faits mous.",
            "L'argument paresseux (« inutile d'agir, tout est fixé ») est un fatalisme appliqué à l'action ; Chrysippe lui oppose les événements co-fatés.",
            "Trois réponses : nier la bivalence (Łukasiewicz), supervaluer sur les futurs possibles (Thomason), ou garder la vérité du futur sans la nécessité (Ockham).",
            "Sur un temps ramifié, « il y aura » peut se lire comme « il y aura inévitablement » (Peirce) ou comme « il y aura sur ce chemin-ci » (Ockham).",
          ],
        },
      ],
    },
    {
      id: "mctaggart-section",
      titre: "McTaggart : le temps existe-t-il ?",
      blocs: [
        {
          b: "p",
          t: "En 1908, le philosophe de Cambridge **J. M. E. McTaggart** publie dans la revue *Mind* un article intitulé « L'irréalité du temps » (*The Unreality of Time*), qu'il reprend en 1927 dans *The Nature of Existence*. Il y défend que le temps n'existe pas. L'argument est devenu le point de départ de toute philosophie contemporaine du temps, et il a servi de repoussoir à Prior.",
        },
        {
          b: "h",
          t: "Deux manières d'ordonner les événements",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Série A",
              t: "On place les événements selon qu'ils sont **passés, présents ou futurs**. La mort de la reine Anne est passée, ce cours est présent, ta retraite est future. Ces déterminations changent : ce qui est futur devient présent, puis passé. C'est la série du temps qui passe.",
            },
            {
              titre: "Série B",
              t: "On place les événements selon qu'ils sont **antérieurs, simultanés ou postérieurs** les uns aux autres. La mort de la reine Anne est antérieure à ce cours, et le restera pour toujours. Ces relations ne changent pas : si un événement est antérieur à un autre, il l'est de façon permanente.",
            },
          ],
        },
        {
          b: "p",
          t: "Les modernes ont baptisé les deux conceptions du temps qui en découlent : la **théorie de la série A** (ou théorie « dynamique », « tensée » : passé, présent et futur sont réels et irréductibles) et la **théorie de la série B** (« statique », « sans temps grammatical » : il n'y a que des relations d'antériorité entre événements, et « maintenant » est un mot indexical, qui désigne l'instant où on le prononce).",
        },
        {
          b: "def",
          titre: "l'argument de McTaggart",
          t: [
            "(1) Il n'y a pas de temps sans changement. (2) Il n'y a de changement que dans la série A : les relations de la série B sont permanentes, donc un événement n'y devient jamais autre chose que ce qu'il est ; seul le fait d'être futur, puis présent, puis passé le fait changer. (3) Or la série A est **contradictoire** : chaque événement doit y être passé, présent et futur, trois déterminations incompatibles. (4) On objecte qu'un événement n'est pas les trois à la fois, mais successivement : il *est* futur, *sera* présent, *a été* futur. Mais cette réponse présuppose le temps pour l'expliquer : elle suppose une seconde série A pour dater la première, puis une troisième, et ainsi sans fin. Cette régression est vicieuse. (5) Donc la série A n'existe pas, donc il n'y a pas de changement, donc pas de temps.",
          ],
        },
        {
          b: "p",
          t: "Chacune des étapes a été attaquée. Les partisans de la série B rejettent (2) : le changement n'est que le fait qu'une chose a des propriétés différentes à des instants différents (ce que dit « ce marron était vert »), comme une route est large ici et étroite là. Ils rejettent donc l'idée que le temps ait besoin de la série A. Les partisans de la série A rejettent (3) ou (4) : la série A n'est contradictoire que si on la lit avec des déterminations « sans temps verbal ». Si l'on prend au sérieux le verbe conjugué, « sera présent » n'est pas incompatible avec « est futur ».",
        },
        {
          b: "def",
          titre: "la primauté du temps grammatical (Prior)",
          t: [
            "**Prior** tient pour la série A. Selon lui, le temps verbal est une donnée première de notre pensée, qui ne se ramène pas à des relations entre instants. Dans « Thank Goodness That's Over » (1959), il observe qu'on est soulagé qu'une douleur *soit finie*, et non qu'elle soit antérieure à ce moment-ci de la parole : ce qui compte, c'est qu'elle soit passée.",
            "La logique des opérateurs est pour lui le bon langage : $F$ et $P$ sont les formes premières, et les instants se construisent à partir d'elles (Prior imagine de les traiter comme des propositions « d'instant », dont chacune dit à peu près : « il est maintenant tel jour »). Cette idée est à l'origine des logiques *hybrides* modernes, que le chapitre « La logique des temps de Prior » évoque.",
          ],
        },
        {
          b: "rem",
          t: "À la théorie de la série A se rattache une thèse sur ce qui existe. Le **présentisme** soutient que seul le présent existe ; l'**éternalisme** (ou « univers-bloc ») que passé, présent et futur existent au même titre, le présent n'étant qu'un point de vue ; la théorie du **bloc croissant** que passé et présent existent, mais pas encore le futur. Ces thèses ne sont pas des théories logiques, mais elles guident le choix d'une sémantique : le temps ramifié de plus haut est un bloc croissant, dont l'avenir est ouvert.",
        },
        {
          b: "piege",
          titre: "ne pas confondre les deux « séries » avec les deux « approches »",
          t: "Les opérateurs de Prior peuvent s'interpréter, comme on le fera, sur des ordres d'instants, qui ressemblent à la série B. Cela ne fait pas de la logique de Prior une logique « B » : c'est un choix de philosophie, pas de mathématique. Un partisan de la série B utilise aussi les opérateurs, et ses formules se traduisent en formules du premier ordre sur la relation $<$. Le logicien est donc libre de ne pas trancher.",
        },
      ],
    },
    {
      id: "structures",
      titre: "À quoi ressemble le temps ?",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici nous avons parlé du temps en philosophe. Pour faire de la logique, il faut le décrire comme une **structure mathématique** : un ensemble d'instants et une relation d'antériorité. Chaque choix de structure donne une logique différente. Les propriétés qui suivent sont étudiées en détail, avec leurs axiomes, dans le chapitre « Les propriétés du temps ».",
        },
        {
          b: "def",
          titre: "ordre strict du temps",
          t: "Une **structure de temps** est un couple (T, <) où T est l'ensemble des **instants** (non vide) et < la relation « est antérieur à ». On suppose presque toujours < **irréflexive** (aucun instant n'est antérieur à lui-même) et **transitive** (si t < u et u < v alors t < v) : c'est un *ordre strict*.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Linéaire",
              t: "Deux instants distincts sont toujours comparables : l'un est avant l'autre. Le temps est une ligne. C'est le cadre du temps ordinaire et celui de LTL.",
            },
            {
              titre: "Ramifié vers l'avenir",
              t: "Le passé de chaque instant est linéaire, mais l'avenir peut se diviser (le temps de l'indéterminisme). C'est le cadre de CTL et de la bataille navale.",
            },
            {
              titre: "Ramifié vers le passé",
              t: "Symétrique du précédent : des passés possibles qui convergent. Il sert à modéliser notre ignorance du passé, ou la reconstruction d'histoires.",
            },
            {
              titre: "Discret",
              t: "Chaque instant qui a un successeur en a un *immédiat* : rien ne s'intercale entre eux. Les entiers $ℕ$ ou $ℤ$ en sont l'exemple, avec les « étapes » d'un programme.",
            },
            {
              titre: "Dense",
              t: "Entre deux instants quelconques, il y en a toujours un autre. Les rationnels $ℚ$ en sont l'exemple. Tout instant est alors limite d'instants qui le précèdent ou le suivent.",
            },
            {
              titre: "Continu",
              t: "Dense et sans lacune, au sens de Dedekind : toute coupure de la ligne en deux parties est faite en un instant. Les réels $ℝ$ en sont l'exemple, et ce sont eux que la physique prend pour le temps. Cette propriété distingue $ℝ$ de $ℚ$.",
            },
            {
              titre: "Borné, ou non",
              t: "Le temps peut avoir un premier instant (un début) ou un dernier (une fin) ; il peut aussi n'en avoir aucun. On parle de temps **sans extrémités** quand il n'a ni l'un ni l'autre.",
            },
            {
              titre: "Circulaire",
              t: "Chaque instant précède tous les autres, et lui-même : le temps revient sur lui-même. Ce n'est plus un ordre strict. C'est l'idée du retour éternel, et de la fin d'un cycle cosmique chez les stoïciens.",
            },
          ],
        },
        {
          b: "p",
          t: "Pour un philosophe, chacune de ces propriétés est une thèse. Le temps a-t-il un début ? Aristote le refuse (*Physique*, VIII) ; les théologiens du kalām, comme al-Ghazālī après Jean Philopon, soutiennent que le monde a eu un commencement ; Kant en fait la première de ses antinomies. Pour le logicien, c'est une propriété de la structure, qu'on peut exprimer par un axiome : on verra par exemple que « il y a toujours un passé » correspond à $H p → P p$. Quelle logique du temps on obtient dépend de ces choix, et c'est tout l'objet du chapitre « Les propriétés du temps ».",
        },
        {
          b: "kripke",
          modele: cercle,
          formules: ["F p", "P p", "G p", "F p ↔ P p", "G P p"],
          titre: "Un temps circulaire",
          legende: "Trois instants a, b, c, et chacun précède tous les autres, lui-même compris. En a, $p$ est vraie, donc $F p$ est vraie en chaque instant (a précède b, c, et lui-même) ; de même $P p$. La formule $F p ↔ P p$ est vraie partout : dans un temps qui boucle, le futur et le passé sont une seule et même chose. Et $G p$ est fausse partout. Ce modèle est celui de S5 : le cadre est une relation d'équivalence.",
        },
        {
          b: "kripke",
          modele: entiers,
          formules: ["p", "F p", "G p", "P p", "H p"],
          titre: "Un début, pas de fin : les entiers",
          legende: "Les quatre premiers entiers, ordonnés comme d'habitude, avec $p$ vraie en 1 et en 3. En 0, il n'y a pas de passé : $H p$ y est vraie (rien ne la contredit) et $P p$ y est fausse. À la fin d'un morceau fini comme celui-ci, le même phénomène : en 3, $G p$ est vraie parce qu'il n'y a pas d'avenir. Dans les entiers vrais, qui n'ont pas de dernier instant, $G p$ ne peut pas être vraie « par défaut ».",
        },
        {
          b: "rem",
          t: "Un temps *fini* est toujours un peu artificiel : le dernier instant n'a pas d'avenir, et $G p$ y est vraie pour n'importe quel $p$, par vacuité. Nous utiliserons de petits modèles pour calculer à la main, mais on garde en tête qu'on y voit des extraits de temps infinis.",
        },
      ],
    },
    {
      id: "intervalles-section",
      titre: "Instants ou intervalles ?",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici l'unité de temps est l'**instant**, un point sans épaisseur. Est-ce raisonnable ? Personne n'a jamais vécu un instant : on vit des durées. Dès l'Antiquité, Aristote voit dans le « maintenant » une limite entre le passé et l'avenir, et non une partie du temps (*Physique*, IV et VI). Les modernes reprennent cette intuition de deux façons.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les instants sont premiers",
              t: "C'est l'option de Prior et de la sémantique de Kripke : le temps est un ensemble de points, et une phrase est vraie ou fausse en chaque point. Le calcul est simple. Le point faible est l'épaisseur du temps : « Marie traverse la rue » ne peut pas se dire vraie en un point.",
            },
            {
              titre: "Les intervalles sont premiers",
              t: "L'unité est un morceau de temps d'une certaine durée, avec des relations comme « avant », « contient », « chevauche ». Les instants, s'il y en a, sont des constructions (Russell 1914, Whitehead 1920, puis Hamblin 1972 et Humberstone 1979 pour la logique). Allen (1983) en a tiré une algèbre de treize relations, vue dans le chapitre « Le temps dans la langue ».",
            },
            {
              titre: "Les événements sont premiers",
              t: "Pour le langage et l'intelligence artificielle, ce qui occupe le temps ce sont des événements, avec une durée et une structure interne. Davidson (1967) a traité l'événement comme un objet du modèle ; Kamp (1979) en a tiré une structure d'événements. Ce point de vue est développé dans « Le temps dans la langue ».",
            },
          ],
        },
        {
          b: "p",
          t: "Le choix des intervalles pose un problème : dans quels intervalles une phrase est-elle vraie ? « Marie dort » est vraie sur un intervalle si elle dort sur chaque partie de l'intervalle ; on parle de **propriété de sous-intervalle** (Bennett et Partee 1972) : les états et les activités l'ont. Mais « Marie traverse la rue » n'a pas cette propriété : elle est vraie sur l'intervalle entier de la traversée, et non sur la dernière seconde de celle-ci, où Marie ne fait que finir de traverser. Cette différence entre ce qui est homogène et ce qui vise un terme est le point de départ de l'étude de l'aspect (voir « Le temps dans la langue »).",
        },
        {
          b: "p",
          t: "Pour la logique, les deux options ne sont pas rivales. Halpern et Shoham (1991) ont défini une logique modale des intervalles dont les opérateurs parlent du début, de la fin et de ce qui contient l'intervalle, et qui est bien plus expressive que celle des instants, mais aussi indécidable en général. À l'inverse, on peut voir un intervalle comme une paire d'instants (t1, t2) et se ramener à la logique des instants. La suite de ce cours reste sur les instants, qui suffisent à presque tout et dont la théorie est la plus simple.",
        },
        {
          b: "retenir",
          t: [
            "Le temps est une structure : un ensemble d'instants et un ordre. Linéaire, ramifié, discret, dense, borné ou circulaire, chaque choix donne une logique.",
            "Instants, intervalles et événements sont trois ontologies du temps ; la logique de Prior prend les instants.",
            "McTaggart : la série A (passé, présent, futur) change, la série B (avant, après) ne change pas. Prior défend la primauté de la série A.",
            "Diodore : possible = vrai maintenant ou plus tard, nécessaire = vrai maintenant et toujours. Avec $F$ et $G$, ce sont $p ∨ F p$ et $p ∧ G p$.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "t1",
      niveau: 1,
      notions: ["raisons"],
      type: "vraifaux",
      affirmation: "En logique des propositions classique, « Il pleut » et « Il pleuvra » se traduisent par deux variables $p$ et $q$ sans aucun lien l'une avec l'autre.",
      juste: true,
      pourquoi: "Le calcul classique ne connaît pas le temps du verbe : une variable propositionnelle représente une phrase entière, quelle que soit sa conjugaison. La parenté entre les deux phrases est précisément ce que la logique du temps veut exprimer.",
    },
    {
      id: "t2",
      niveau: 1,
      notions: ["diodore"],
      type: "qcm",
      question: "Pour Diodore Cronos, qu'est-ce qui est possible ?",
      options: [
        { t: "Ce qui est vrai maintenant ou le sera un jour.", juste: true, pourquoi: "C'est sa définition : le possible se mesure à l'avenir, le présent compris. Ce qui n'est pas et ne sera jamais est impossible." },
        { t: "Ce qui n'implique pas de contradiction.", pourquoi: "C'est une définition de type leibnizien, indépendante du temps. Diodore la refuse." },
        { t: "Ce qui est susceptible d'être vrai par sa nature, même si les circonstances l'empêchent.", pourquoi: "C'est la conception de son condisciple Philon, qui ne dépend pas du temps." },
        { t: "Ce qui est vrai dans tous les mondes possibles.", pourquoi: "Cela définit le nécessaire chez Leibniz, et ne se trouve pas chez Diodore." },
      ],
    },
    {
      id: "t4",
      niveau: 1,
      notions: ["mctaggart"],
      type: "qcm",
      question: "Dans le vocabulaire de McTaggart, « la mort de la reine Anne est antérieure à ce cours » exprime…",
      options: [
        { t: "Une relation de la série B, qui ne change jamais.", juste: true, pourquoi: "« Antérieur à » est une relation entre deux événements, et elle est permanente." },
        { t: "Une détermination de la série A, qui change avec le temps.", pourquoi: "Les déterminations de la série A sont « passé », « présent », « futur », pas des relations entre deux événements." },
        { t: "Une détermination de la série A et de la série B à la fois.", pourquoi: "Les deux séries sont distinctes : « antérieur à » relève de la seconde seulement." },
        { t: "Une phrase contradictoire.", pourquoi: "Cette relation n'a rien de contradictoire : c'est, selon McTaggart, la série A qui l'est." },
      ],
    },
    {
      id: "t5",
      niveau: 1,
      notions: ["lineaire", "diodore"],
      type: "mondes",
      modele: ligne4,
      formule: "p ∨ F p",
      consigne: "Les instants t1 < t2 < t3 < t4, avec $p$ vraie en t2 et t3. Touche les instants où $p ∨ F p$ (« $p$ est possible », au sens de Diodore) est vraie.",
    },
    {
      id: "t6",
      niveau: 1,
      notions: ["ramifie"],
      type: "vraifaux",
      affirmation: "Dans un temps ramifié vers l'avenir, le passé de chaque instant est linéaire.",
      juste: true,
      pourquoi: "C'est la définition : l'avenir peut se diviser, mais deux instants antérieurs à un même instant sont comparables. Si le passé aussi se divisait, le temps serait ramifié dans les deux sens.",
    },
    {
      id: "t7",
      niveau: 1,
      notions: ["discret-dense"],
      type: "qcm",
      question: "Lequel de ces ensembles, ordonné comme d'habitude, est un temps dense ?",
      options: [
        { t: "Les rationnels $ℚ$.", juste: true, pourquoi: "Entre deux rationnels, il y a toujours un autre rationnel (leur moyenne)." },
        { t: "Les entiers $ℤ$.", pourquoi: "Entre 3 et 4, il n'y a aucun entier : le temps des entiers est discret." },
        { t: "Les entiers naturels $ℕ$.", pourquoi: "Même raison que pour $ℤ$ : chaque entier a un successeur immédiat." },
        { t: "Un ensemble fini d'instants en ligne.", pourquoi: "Entre deux instants consécutifs d'une ligne finie, il n'y a rien." },
      ],
    },
    {
      id: "t8",
      niveau: 2,
      notions: ["deux-approches", "raisons"],
      type: "qcm",
      question: "Quelle est la différence essentielle entre l'approche de Prior et celle de Quine (« phrases éternelles ») ?",
      options: [
        { t: "Chez Prior, le temps s'exprime par des opérateurs qui modifient des phrases, et la date n'est jamais nommée ; chez Quine, toute phrase est réécrite avec une date explicite.", juste: true, pourquoi: "Prior garde la phrase conjuguée et lui applique $F$, $P$, $G$, $H$. Quine veut des phrases sans temps grammatical, avec des variables d'instants." },
        { t: "Prior refuse la logique classique ; Quine l'accepte.", pourquoi: "La logique de Prior contient la logique classique : elle ajoute des opérateurs, elle ne retire rien." },
        { t: "Quine ne traite que le passé ; Prior ne traite que l'avenir.", pourquoi: "Prior traite le passé et l'avenir ($P$, $H$ et $F$, $G$), et Quine les deux par des dates." },
        { t: "Il n'y en a aucune : ce sont des notations différentes pour la même chose.", pourquoi: "Les deux sont reliées (traduction standard) mais elles ne sont pas équivalentes philosophiquement : le statut de « maintenant » diffère." },
      ],
    },
    {
      id: "t9",
      niveau: 2,
      notions: ["diodore"],
      type: "monde",
      modele: ligne4,
      formule: "p ∧ G p",
      monde: "t3",
      consigne: "Dans le temps t1 < t2 < t3 < t4, avec $p$ vraie en t2 et t3 : la formule $p ∧ G p$, nécessaire au sens de Diodore, est-elle vraie en t3 ?",
    },
    {
      id: "t10",
      niveau: 2,
      notions: ["diodore", "lineaire"],
      type: "mondes",
      modele: ligne4,
      formule: "q ∨ F q",
      consigne: "Avec $q$ vraie en t1 seulement, en quels instants $q$ est-elle possible au sens de Diodore ($q ∨ F q$) ? Cherche ensuite en quel instant elle devient impossible.",
    },
    {
      id: "t14",
      niveau: 2,
      notions: ["bataille", "ramifie"],
      type: "monde",
      modele: arbre,
      formule: "P p",
      monde: "t2a",
      consigne: "Dans le temps ramifié, $p$ (« la bataille a lieu ») est vraie en t1a seulement. Le surlendemain t2a, $P p$ est-elle vraie ?",
    },
    {
      id: "t15",
      niveau: 2,
      notions: ["bataille", "ramifie"],
      type: "mondes",
      modele: arbre,
      formule: "F p",
      consigne: "Dans le temps ramifié, touche les instants où $F p$ (« il y a un avenir possible où la bataille a lieu ») est vraie.",
    },
    {
      id: "t16",
      niveau: 2,
      notions: ["reponses"],
      type: "qcm",
      question: "Pourquoi la solution de Łukasiewicz (trois valeurs) est-elle jugée insuffisante pour les futurs contingents ?",
      options: [
        { t: "Parce que $p ∨ ¬p$ prend la valeur du milieu comme $p$ elle-même, alors qu'Aristote la tient pour nécessairement vraie.", juste: true, pourquoi: "Si $p$ vaut ½, $¬p$ vaut ½ et la disjonction (maximum) vaut ½ : le tiers exclu n'est plus une tautologie." },
        { t: "Parce qu'elle conserve la bivalence.", pourquoi: "Au contraire, elle l'abandonne en ajoutant une troisième valeur." },
        { t: "Parce qu'elle est incohérente.", pourquoi: "La logique de Łukasiewicz est cohérente. Le reproche porte sur la fidélité à Aristote." },
        { t: "Parce qu'elle ne parle pas du futur.", pourquoi: "Elle a été conçue précisément pour les futurs contingents." },
      ],
    },
    {
      id: "t17",
      niveau: 2,
      notions: ["reponses", "ockham"],
      type: "vraifaux",
      affirmation: "Pour la méthode des supervaluations, $p ∨ ¬p$ est vraie sur un futur contingent, bien que ni $p$ ni $¬p$ ne soit vraie.",
      juste: true,
      pourquoi: "Une phrase est vraie quand elle est vraie sur tous les futurs possibles. Sur chacun, $p ∨ ¬p$ l'est ; mais $p$ est fausse sur certains et $¬p$ sur d'autres, donc ni l'une ni l'autre n'est vraie. La disjonction est vraie sans qu'aucun de ses membres le soit.",
    },
    {
      id: "t35",
      niveau: 2,
      notions: ["intervalles"],
      type: "qcm",
      question: "Dans une ontologie où les intervalles sont premiers, que devient l'instant ?",
      options: [
        { t: "Une construction à partir des intervalles (par exemple une limite ou un ensemble d'intervalles emboîtés).", juste: true, pourquoi: "C'est la démarche de Russell, de Whitehead puis de Hamblin : on part de durées et on en tire les points." },
        { t: "Une notion primitive, dont les intervalles sont des paires.", pourquoi: "C'est l'inverse : c'est le choix où les instants sont premiers." },
        { t: "Une notion sans sens, qu'il faut proscrire de la langue.", pourquoi: "On peut en parler, mais comme d'un objet construit." },
        { t: "Un événement de durée nulle, qui est donc un intervalle.", pourquoi: "On ne confond pas instant et intervalle de durée nulle ; les intervalles propres ont un début strictement avant leur fin." },
      ],
    },
    {
      id: "t18",
      niveau: 3,
      notions: ["ockham"],
      type: "qcm",
      question: "Qu'est-ce qu'un « fait mou » au sens d'Ockham et de ses successeurs ?",
      options: [
        { t: "Un énoncé au passé dont la vérité dépend de l'avenir, comme « il y a dix ans, il était vrai qu'il pleuvrait aujourd'hui ».", juste: true, pourquoi: "Il n'est qu'en apparence strictement au passé : sa vérité dépend de ce qui se passera, donc il n'est pas fixé." },
        { t: "Un énoncé au futur qui est probable.", pourquoi: "La probabilité n'intervient pas dans cette distinction." },
        { t: "Un énoncé au présent qu'on peut réviser.", pourquoi: "Rien à voir : la distinction oppose deux sortes d'énoncés au passé." },
        { t: "Un énoncé qui est faux.", pourquoi: "Un fait mou peut être vrai." },
      ],
    },
    {
      id: "t19",
      niveau: 3,
      notions: ["ockham", "ramifie"],
      type: "qcm",
      question: "Sur un temps ramifié, laquelle de ces lectures de « il y aura une bataille demain » rend la phrase fausse tant que la bataille n'est pas inévitable ?",
      options: [
        { t: "La lecture peircéenne : il y aura $p$ sur tous les chemins.", juste: true, pourquoi: "Si un chemin évite la bataille, « il y aura bataille » est fausse. C'est la lecture de Peirce, selon Prior." },
        { t: "La lecture ockhamiste : il y aura $p$ le long du chemin considéré.", pourquoi: "Sur un chemin où la bataille a lieu, la phrase est vraie même si un autre chemin l'évite." },
        { t: "La lecture de Kt sur l'arbre : il y a un avenir possible où $p$.", pourquoi: "Cette lecture rend la phrase vraie dès que la bataille est possible, ce qui est l'inverse." },
        { t: "Aucune.", pourquoi: "La lecture peircéenne répond à la question." },
      ],
    },
    {
      id: "t20",
      niveau: 3,
      notions: ["mctaggart"],
      type: "vraifaux",
      affirmation: "Dans l'argument de McTaggart, l'étape qui mène à la régression est la réponse « un événement est futur, sera présent et a été futur ».",
      juste: true,
      pourquoi: "Cette réponse utilise le temps verbal (« sera », « a été ») pour expliquer qu'un événement ait les trois déterminations de la série A, c'est-à-dire qu'elle suppose une seconde série A, et ainsi de suite. McTaggart y voit une régression vicieuse, qui montre que la série A est contradictoire.",
    },
    {
      id: "t21",
      niveau: 3,
      notions: ["mctaggart", "a-theorie"],
      type: "qcm",
      question: "Pourquoi Prior, dans « Thank Goodness That's Over », cite-t-il le soulagement qu'on éprouve quand une douleur est finie ?",
      options: [
        { t: "Parce que ce qui nous soulage, c'est que la douleur soit passée, ce qui n'est pas qu'elle soit antérieure à un moment de la parole.", juste: true, pourquoi: "Le soulagement porte sur le fait que la douleur est maintenant du passé : c'est un fait de la série A, irréductible à la série B." },
        { t: "Parce que la douleur est un événement physique.", pourquoi: "Le contenu physique de la douleur n'est pas en cause." },
        { t: "Parce que le soulagement est toujours illusoire.", pourquoi: "Prior ne dit rien de tel." },
        { t: "Parce que la douleur n'est pas datée.", pourquoi: "Elle l'est ; le point est qu'on ne se soucie pas de la date mais du fait d'être passé." },
      ],
    },
    {
      id: "t22",
      niveau: 3,
      notions: ["a-theorie", "deux-approches"],
      type: "vraifaux",
      affirmation: "Utiliser les opérateurs de Prior oblige à soutenir la théorie de la série A.",
      juste: false,
      pourquoi: "Les opérateurs se lisent sur des ordres d'instants, qui ressemblent à la série B, et ils se traduisent en formules du premier ordre sur $<$. Le choix entre les séries est philosophique : un partisan de la série B peut employer les mêmes opérateurs, comme une commodité d'écriture.",
    },
    {
      id: "t23",
      niveau: 3,
      notions: ["cyclique"],
      type: "mondes",
      modele: cercle,
      formule: "G P p",
      consigne: "Dans le temps circulaire a, b, c (chacun précède chacun, y compris lui-même), avec $p$ vraie en a seulement, en quels instants $G P p$ est-elle vraie ?",
    },
    {
      id: "t24",
      niveau: 3,
      notions: ["cyclique", "lineaire"],
      type: "cadre",
      modele: cercle,
      proprietes: ["reflexif", "seriel", "symetrique", "transitif", "dense"],
      consigne: "Le temps circulaire à trois instants. Coche les propriétés de la relation.",
    },
    {
      id: "t25",
      niveau: 3,
      notions: ["ramifie", "discret-dense"],
      type: "cadre",
      modele: arbre,
      proprietes: ["reflexif", "seriel", "transitif", "dense", "convergent"],
      consigne: "Le temps ramifié de la bataille navale (cinq instants, la relation est transitive). Coche les propriétés qu'a la relation « est antérieur à ».",
    },
    {
      id: "t26",
      niveau: 3,
      notions: ["discret-dense", "lineaire"],
      type: "cadre",
      modele: ligne3,
      proprietes: ["reflexif", "seriel", "transitif", "dense", "convergent", "symetrique"],
      consigne: "Trois instants en ligne. Coche les propriétés de la relation. Pense à la vacuité : une propriété qui commence par « pour tous » est vraie quand rien ne la viole.",
    },
    {
      id: "t27",
      niveau: 3,
      notions: ["intervalles"],
      type: "qcm",
      question: "Lequel de ces énoncés a la propriété de sous-intervalle (vrai sur un intervalle ⇒ vrai sur tous ses sous-intervalles) ?",
      options: [
        { t: "« Marie dort. »", juste: true, pourquoi: "Si elle dort pendant une heure, elle dort pendant chaque minute de l'heure. C'est un état, ou une activité homogène." },
        { t: "« Marie traverse la rue. »", pourquoi: "Elle traverse pendant la durée totale du trajet, pas pendant une seconde isolée de ce trajet, au sens de « traverser la rue ». C'est un accomplissement." },
        { t: "« Marie écrit une lettre. »", pourquoi: "Même raison : écrire *une* lettre demande l'intervalle entier, un sous-intervalle ne suffit pas." },
        { t: "« Marie atteint le sommet. »", pourquoi: "C'est un achèvement, instantané : il n'a pas de sous-intervalles pertinents." },
      ],
    },
    {
      id: "t28",
      niveau: 3,
      notions: ["discret-dense"],
      type: "qcm",
      question: "Qu'est-ce qui distingue les réels $ℝ$ des rationnels $ℚ$ comme temps ?",
      options: [
        { t: "La complétude de Dedekind : toute coupure de la ligne en deux parties est faite en un instant.", juste: true, pourquoi: "Dans $ℚ$, la coupure entre les rationnels de carré inférieur à 2 et les autres ne correspond à aucun rationnel ; dans $ℝ$, elle est faite en √2." },
        { t: "La densité.", pourquoi: "Les deux sont denses." },
        { t: "L'absence de début et de fin.", pourquoi: "Les deux n'ont ni premier ni dernier instant." },
        { t: "La linéarité.", pourquoi: "Les deux sont des ordres linéaires." },
      ],
    },
    {
      id: "t37",
      niveau: 3,
      notions: ["paresseux"],
      type: "qcm",
      question: "Que répond Chrysippe à l'argument paresseux (« si tu dois guérir, tu guériras, que tu appelles le médecin ou non ») ?",
      options: [
        { t: "Appeler le médecin et guérir sont des événements co-fatés : le destin fixe les deux ensemble, et la prémisse les sépare à tort.", juste: true, pourquoi: "C'est la réponse rapportée par Cicéron : le destin ne fixe pas la guérison indépendamment des moyens employés ; la guérison est liée à l'appel du médecin." },
        { t: "Les phrases sur l'avenir ne sont ni vraies ni fausses.", pourquoi: "C'est la voie de Łukasiewicz, et ce n'est pas celle de Chrysippe, qui tient fermement la bivalence." },
        { t: "Le destin n'existe pas.", pourquoi: "Chrysippe est un défenseur du destin : il cherche à le concilier avec l'action." },
        { t: "Le médecin guérit toujours.", pourquoi: "La réponse ne porte pas sur l'efficacité du médecin, mais sur la façon dont le destin lie les événements." },
      ],
    },
    {
      id: "t38",
      niveau: 3,
      notions: ["paresseux", "bataille"],
      type: "vraifaux",
      affirmation: "Sur un temps ramifié, « tu guériras » peut être vraie sur la branche où tu appelles le médecin et fausse sur celle où tu ne l'appelles pas.",
      juste: true,
      pourquoi: "Les deux branches sont deux avenirs possibles et la valeur d'une phrase sur l'avenir se lit le long d'un chemin. La prémisse de l'argument paresseux (« que tu appelles le médecin ou non, le résultat est le même ») suppose précisément que la branche choisie ne change rien, ce que le temps ramifié permet de refuser.",
    },
    {
      id: "t29",
      niveau: 4,
      notions: ["diodore", "lineaire"],
      type: "construire-kripke",
      vraies: ["p ∨ F p", "¬(p ∧ G p)"],
      fausses: [],
      consigne: "Construis un temps et un instant où $p$ est possible au sens de Diodore sans y être nécessaire : $p ∨ F p$ vraie et $p ∧ G p$ fausse.",
    },
    {
      id: "t31",
      niveau: 4,
      notions: ["ramifie", "ockham"],
      type: "construire-kripke",
      vraies: ["F p", "F ¬p", "G(p ∨ ¬p)"],
      fausses: ["G p", "G ¬p"],
      consigne: "Construis la bataille navale : un instant d'où le futur se divise, $p$ étant possible et non-$p$ aussi, sans qu'aucune des deux soit inévitable, tandis que « $p$ ou non-$p$ » reste vraie à tout instant futur.",
    },
    {
      id: "t32",
      niveau: 4,
      notions: ["ockham", "bataille"],
      type: "construire-kripke",
      vraies: ["F p", "P ¬p"],
      fausses: ["P p", "G p"],
      consigne: "Construis un instant qui a un passé où $p$ était fausse, un avenir où $p$ sera vraie, sans aucun passé où $p$ était vraie, et où $p$ n'est pas vraie en tout instant futur.",
    },
    {
      id: "t33",
      niveau: 4,
      notions: ["cyclique", "lineaire"],
      type: "construire-kripke",
      vraies: ["F p ∧ P p", "¬p"],
      fausses: [],
      systeme: "S5",
      consigne: "Dans un temps circulaire (la relation est une équivalence), construis un instant où $p$ est fausse, a été vraie et sera vraie.",
    },
    {
      id: "t36",
      niveau: 4,
      notions: ["intervalles", "deux-approches"],
      type: "vraifaux",
      affirmation: "La logique modale des intervalles de Halpern et Shoham (1991) est plus expressive que celle des instants et décidable.",
      juste: false,
      pourquoi: "Elle est bien plus expressive, mais elle est **indécidable** en général : c'est le prix de l'expressivité. Beaucoup de fragments décidables ont été étudiés depuis.",
    },
    {
      id: "t34",
      niveau: 5,
      notions: ["diodore"],
      type: "valide-modal",
      formule: "(p ∧ G p) → G(p ∧ G p)",
      systeme: "Kt4",
      consigne: "La nécessité de Diodore ($p ∧ G p$) se transmet-elle à tout instant futur ? C'est l'axiome 4 du S4 diodorien. Dis si la formule est valide dans Kt4 (temps transitif) ; sinon, construis un contre-modèle.",
    },
  ],
};
