import type { Chapitre } from "../types";

export const menteur: Chapitre = {
  id: "menteur",
  titre: "Le Menteur et ses variantes",
  resume: "Le Menteur d'Eubulide, sa preuve des deux sens, le Menteur renforcé, les cycles de Jourdain, Yablo sans auto-référence, Curry : ce qui fait un paradoxe, et ce qu'on peut sacrifier.",
  notions: [
    { id: "eubulide", nom: "Eubulide, le Menteur simple et ses formulations" },
    { id: "epimenide", nom: "Épiménide : une confusion fréquente" },
    { id: "preuve", nom: "La preuve informelle des deux sens" },
    { id: "principes", nom: "Les hypothèses du paradoxe : bivalence, schéma de vérité, auto-référence" },
    { id: "contingent", nom: "Menteurs contingents et auto-référence sans « cette phrase »" },
    { id: "verite", nom: "Le Véridique (truth-teller) : une phrase sans paradoxe, mais sans valeur" },
    { id: "renforce", nom: "Le Menteur renforcé et la vengeance" },
    { id: "cycle", nom: "Les cycles : le Menteur à deux phrases (Jourdain, 1913) et à n phrases" },
    { id: "yablo", nom: "Le paradoxe de Yablo (1993)" },
    { id: "curry", nom: "Le paradoxe de Curry (1942)" },
    { id: "solutions", nom: "Panorama des issues : quel principe sacrifier ?" },
  ],
  sections: [
    {
      id: "origine",
      titre: "Eubulide et l'histoire d'une phrase",
      blocs: [
        {
          b: "p",
          t: "Voici une phrase : « **Cette phrase est fausse.** » Si tu essaies de lui donner une valeur de vérité, tu tournes en rond. C'est le **Menteur**, le plus célèbre des paradoxes sémantiques : il met en cause le rapport entre une phrase et sa propre vérité. Ce chapitre l'étudie en lui-même, avec ses variantes. Les solutions de la tradition arabe et médiévale, celles de Tarski et de Kripke ont chacune leur chapitre dans cette logique.",
        },
        {
          b: "histoire",
          titre: "Eubulide de Milet",
          t: [
            "La tradition antique attribue le Menteur (*ho pseudomenos*) à **Eubulide de Milet**, philosophe de l'école de Mégare au IVᵉ siècle avant notre ère, rival d'Aristote et auteur de plusieurs paradoxes (le Voilé, le Tas, le Chauve, le Cornu). Sa forme antique est une question : « Un homme dit qu'il ment. Dit-il vrai ou faux ? »",
            "Le problème a passionné les Anciens. On rapporte que Chrysippe, le grand logicien stoïcien, lui consacra de nombreux ouvrages, aujourd'hui perdus ; on dit aussi que le poète Philétas de Cos en serait mort de fatigue, mais cette anecdote est à prendre pour ce qu'elle est : une légende. Au Moyen Âge, le Menteur est l'un des *insolubilia* les plus étudiés, en latin comme en arabe : voir le chapitre « Les solutions arabes et médiévales ».",
          ],
        },
        {
          b: "def",
          titre: "le Menteur simple",
          t: [
            "Le **Menteur simple** est une phrase $λ$ qui dit d'elle-même qu'elle est fausse. Sous la forme d'une équivalence que l'on notera avec la lettre $p$ pour « λ est vraie », elle exprime : $λ$ est vraie si et seulement si $λ$ est fausse.",
            "Il y a deux manières d'obtenir une telle phrase : par **auto-désignation directe** (« Cette phrase est fausse »), ou par **description** : la phrase du tableau numéro 3 de cette salle dit « la phrase écrite au tableau numéro 3 est fausse ». Dans le second cas, c'est un fait empirique, non la grammaire, qui fait que la phrase parle d'elle-même.",
          ],
        },
        {
          b: "piege",
          titre: "Épiménide n'est pas un menteur paradoxal",
          t: [
            "On cite souvent « Un Crétois, Épiménide, dit : tous les Crétois sont menteurs » comme si c'était le Menteur. L'attribution à Épiménide, poète crétois du VIᵉ siècle avant notre ère, est devenue proverbiale (on en trouve un écho dans l'*Épître à Tite*, 1, 12). Mais **la phrase n'est pas paradoxale**.",
            "Raisonne. Supposons la phrase vraie : alors tous les Crétois, Épiménide compris, disent toujours faux ; or Épiménide vient de dire vrai, ce qui est contradictoire. Elle est donc **fausse**. Être fausse signifie seulement qu'*au moins un* Crétois dit parfois vrai : Épiménide un autre jour, ou un autre Crétois. Aucune contradiction ne subsiste. Le paradoxe n'apparaît que si l'on ajoute un fait de fond (aucun Crétois ne dit jamais rien de vrai, hors cette phrase) : la seule vérité possible serait alors la phrase elle-même, qui devrait donc être vraie après avoir été déclarée fausse. On fabrique ainsi un Menteur *contingent*, comme dans la tradition arabe (voir plus loin).",
          ],
        },
      ],
    },
    {
      id: "preuve",
      titre: "Pourquoi c'est un paradoxe",
      blocs: [
        {
          b: "p",
          t: "Un **paradoxe**, au sens logique, est un raisonnement qui part de principes apparemment acceptables, avance par des pas apparemment valides, et conclut à une contradiction. Il faut donc, devant lui, rejeter une prémisse ou un pas ; et le choix n'est jamais gratuit. Voyons la preuve.",
        },
        {
          b: "thm",
          nom: "La preuve informelle du Menteur",
          t: [
            "Soit $λ$ la phrase « $λ$ est fausse ». Alors $λ$ n'est ni vraie ni fausse ; si l'on admet de plus que toute phrase est vraie ou fausse, on obtient une contradiction.",
          ],
          preuve: [
            "Premier sens. Supposons $λ$ vraie. Ce qu'elle dit est donc le cas : elle est fausse. Une phrase vraie qui est fausse : contradiction. Donc $λ$ n'est pas vraie.",
            "Second sens. Supposons $λ$ fausse. C'est exactement ce qu'elle dit : elle est donc vraie. Une phrase fausse qui est vraie : contradiction. Donc $λ$ n'est pas fausse.",
            "Il reste une seule possibilité : $λ$ n'est ni vraie ni fausse. Ce n'est pas encore une contradiction, c'est la négation de la bivalence. Si l'on admet que toute phrase est vraie ou fausse, on a une contradiction : $λ$ est vraie (ou fausse), alors qu'on vient de montrer qu'elle n'est ni l'une ni l'autre.",
          ],
        },
        {
          b: "p",
          t: "La preuve utilise trois choses, qu'on ne remarque pas assez. Les nommer, c'est dresser la carte des solutions possibles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le schéma de vérité", t: "Si une phrase est vraie, les choses sont comme elle le dit ; si elles sont comme elle le dit, elle est vraie. Pour $λ$, « elle est vraie » équivaut à « elle est fausse ». On le note avec une lettre : si $p$ est « $λ$ est vraie », alors $p ↔ ¬p$, où « fausse » est lu comme « non vraie »." },
            { titre: "La bivalence", t: "Toute phrase est vraie ou fausse (et pas les deux). Sans elle, la dernière étape de la preuve ne mène pas à une contradiction : $λ$ pourrait n'avoir aucune valeur." },
            { titre: "L'auto-référence", t: "Il existe des phrases qui parlent d'elles-mêmes et le langage peut dire « vrai » et « faux » de ses propres phrases. Sans prédicat de vérité dans le langage même, ou sans moyen de désigner $λ$, la phrase ne se forme pas." },
            { titre: "La logique classique", t: "Raisonnement par cas, réduction à l'absurde, explosion. Les logiques non classiques gardent le schéma de vérité, mais changent le raisonnement ou les valeurs : elles sont étudiées dans les logiques « Logiques à plusieurs valeurs » et « Logiques paraconsistantes »." },
          ],
        },
        {
          "b": "rem",
          "titre": "Lire ↔, ⇒ et ⇔",
          "t": "Dans les formules, $↔$ est le biconditionnel : « p si et seulement si q ». Dans les justifications du chapitre, les flèches doubles ⇒ et ⇔ sont celles du métalangage : ⇒ se lit « donc », « entraîne » et ⇔ « équivaut à ». Elles ne font pas partie du langage des formules."
        },
        {
          b: "formule",
          f: "p ↔ ¬p",
          legende: "Le cœur propositionnel du Menteur : $p$ est « $λ$ est vraie ». Cette formule est insatisfiable en logique classique : la table donne F sur chaque ligne.",
        },
        {
          b: "table",
          f: ["p ↔ ¬p"],
          colonnes: "toutes",
          legende: "Sur chaque ligne, $p$ et $¬p$ ont des valeurs opposées : leur biconditionnel est toujours faux.",
        },
        {
          b: "p",
          t: "Cette formule n'est pas contradictoire à cause d'un défaut de la logique propositionnelle : elle l'est parce que $p$ et $¬p$ ne peuvent jamais avoir la même valeur. Le *paradoxe* est ailleurs : l'équivalence $p ↔ ¬p$ n'est pas une formule bien choisie, elle est **déduite** de principes plausibles sur la vérité et sur le langage. C'est cela qui est paradoxal.",
        },
        {
          b: "preuve",
          premisses: ["p ↔ ¬p"],
          conclusion: "⊥",
          lignes: [
            ["p ↔ ¬p", 0, "hyp"],
            ["p", 1, "hyp"],
            ["¬p", 1, "eqE", 1, 2],
            ["⊥", 1, "nonE", 2, 3],
            ["¬p", 0, "nonI", { de: 2, a: 4 }],
            ["p", 0, "eqE", 1, 5],
            ["⊥", 0, "nonE", 6, 5],
          ],
          legende: "La preuve du Menteur, écrite en déduction naturelle : de $p ↔ ¬p$ on tire $⊥$. Elle suit exactement les deux sens de la preuve informelle.",
        },
        {
          b: "rem",
          t: "Que « fausse » signifie « non vraie » est lui-même une hypothèse. Dans la tradition, « fausse » veut dire « dont la négation est vraie ». Quand on les distingue, le Menteur *simple* (qui dit « je suis fausse ») et le Menteur *renforcé* (qui dit « je ne suis pas vraie ») cessent d'être équivalents. C'est le sujet de la section suivante.",
        },
      ],
    },
    {
      id: "variantes",
      titre: "Les variantes d'une même idée",
      blocs: [
        {
          b: "h",
          t: "Des Menteurs sans « cette phrase »",
        },
        {
          b: "def",
          titre: "Menteur contingent",
          t: "Un **Menteur contingent** est une phrase qui ne devient paradoxale qu'à cause d'un fait extérieur à la phrase. Exemple : Zayd dit « tout ce que Amr dira aujourd'hui est faux », et Amr dit seulement « ce que Zayd a dit est vrai » ; ou encore Zayd dit « tout ce que je dis aujourd'hui est faux » et ne dit rien d'autre ce jour-là. La phrase de Zayd ne contient aucun mot qui la désigne : c'est l'état du monde (ce qu'il dit, rien d'autre) qui la fait parler d'elle-même.",
        },
        {
          b: "rem",
          t: "La version de la tradition arabe, « tout ce que je dis maintenant est faux », est de ce type : elle est paradoxale seulement sous l'hypothèse que c'est le seul énoncé du locuteur. On y revient dans le chapitre « Les solutions arabes et médiévales ». La conséquence est importante : **une interdiction grammaticale de l'auto-référence ne suffit pas**, puisque la phrase ne contient aucune auto-désignation.",
        },
        {
          b: "ex",
          titre: "le Menteur de Quine",
          t: "Quine a construit un Menteur sans pronom ni description : « donne une fausseté lorsqu'il est précédé de sa citation » donne une fausseté lorsqu'il est précédé de sa citation. La phrase obtenue en faisant précéder l'expression de sa propre citation affirme que cette même phrase est fausse. C'est une auto-référence par **diagonalisation**, procédé analogue à celui que Gödel utilise en arithmétique (voir le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie »).",
        },
        {
          b: "h",
          t: "Le Véridique",
        },
        {
          b: "def",
          titre: "le Véridique (truth-teller)",
          t: "Le **Véridique** est la phrase qui dit d'elle-même qu'elle est vraie : « Cette phrase est vraie. » Elle est consistante : la supposer vraie ou la supposer fausse ne mène à aucune contradiction. Mais rien ne la fixe : le schéma de vérité donne $p ↔ p$, que satisfont les deux valeurs.",
        },
        {
          b: "p",
          t: "Le Véridique n'est donc pas un paradoxe mais une **indétermination** : la logique permet de le dire vrai et permet de le dire faux, aucun fait ne tranche. Il sert de témoin : une théorie de la vérité qui veut seulement éviter la contradiction n'en dit rien, une théorie qui veut dire à chaque phrase sa valeur ne peut pas la lui donner. On en reparle avec Kripke, pour qui le Véridique est « non fondé », comme le Menteur, mais sans être paradoxal.",
        },
        {
          b: "table",
          f: ["p ↔ p"],
          colonnes: "toutes",
          legende: "Le Véridique : deux lignes sur deux sont satisfaisantes. Il n'y a pas de contradiction, mais aucune ligne n'est privilégiée.",
        },
        {
          b: "h",
          t: "Le Menteur renforcé",
        },
        {
          b: "def",
          titre: "Menteur renforcé",
          t: [
            "Beaucoup de théories échappent au Menteur simple en disant que « Cette phrase est fausse » n'est **ni vraie ni fausse**. Elles se heurtent alors au **Menteur renforcé** : « *Cette phrase n'est pas vraie.* »",
            "Si elle est vraie, elle n'est pas vraie. Si elle n'est pas vraie, c'est ce qu'elle dit : elle est vraie. Et si elle est « ni vraie ni fausse », alors elle n'est pas vraie, donc ce qu'elle dit est le cas : elle est vraie. Le trou de vérité ne sert plus de refuge.",
          ],
        },
        {
          b: "p",
          t: "La leçon est générale : on obtient un Menteur dès qu'on peut formuler, **dans le langage même**, la négation de la vérité. Toute solution qui introduit un nouveau statut (« ni vrai ni faux », « non fondé », « non apte à la vérité ») se voit demander si la phrase « cette phrase n'a pas le statut vrai » est vraie. On appelle cela le **problème de la vengeance** (*revenge*) : le paradoxe renaît dans le vocabulaire même de sa solution. Elle est au cœur de la discussion de la théorie de Kripke et de celle de Dawānī (voir les chapitres qui leur sont consacrés) ; elle menace aussi le dialethéisme (voir le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes »).",
        },
        {
          b: "retenir",
          t: [
            "Menteur simple : « je suis fausse » ; Menteur renforcé : « je ne suis pas vraie ». Ils ne coïncident que si « fausse » signifie « non vraie ».",
            "Le Menteur renforcé ruine les solutions par trou de vérité si le trou se dit dans le langage.",
            "Un Menteur contingent n'a pas besoin de « cette phrase » : il suffit d'un fait.",
          ],
        },
        {
          b: "h",
          t: "Les cycles : le Menteur à plusieurs phrases",
        },
        {
          b: "def",
          titre: "cycle du Menteur",
          t: [
            "Un **cycle** est un ensemble de phrases dont aucune ne parle d'elle-même, mais dont l'ensemble reboucle. Le plus simple est le cycle à deux phrases, popularisé par Philip Jourdain en 1913 sous la forme d'une carte : sur une face est écrit « la phrase de l'autre face est vraie », sur l'autre « la phrase de l'autre face est fausse ».",
            "Soit $a$ la phrase du recto et $b$ celle du verso. Si $a$ est vraie, alors $b$ est vraie, donc $a$ est fausse. Si $a$ est fausse, alors $b$ est fausse, donc $a$ est vraie. Contradiction dans les deux cas.",
          ],
        },
        {
          b: "p",
          t: "Chacune de ces deux phrases est parfaitement innocente isolément : si on remplace l'autre face par une phrase quelconque, elle est vraie ou fausse. Le paradoxe vient du couple. Des cycles sont déjà discutés dans les *insolubilia* médiévaux, et dans la tradition arabe (le cycle « différé » d'al-Taftāzānī). Ils interdisent toute solution qui se bornerait à écarter les phrases qui se désignent elles-mêmes.",
        },
        {
          b: "table",
          f: ["p ↔ q", "q ↔ ¬p"],
          colonnes: "finales",
          legende: "Le cycle de Jourdain : $p$ = « $a$ est vraie », $q$ = « $b$ est vraie ». Le recto dit « $b$ est vraie » ($p ↔ q$), le verso dit « $a$ est fausse » ($q ↔ ¬p$). Aucune ligne ne satisfait les deux formules à la fois.",
        },
        {
          b: "p",
          t: "Les cycles plus longs se construisent de même. Avec trois phrases, $s₁$ dit « $s₂$ est vraie », $s₂$ dit « $s₃$ est vraie », $s₃$ dit « $s₁$ est fausse » : un nombre **impair** de négations dans le cycle rend le paradoxe, un nombre **pair** (zéro compris) donne plutôt des Véridiques, sans contradiction.",
        },
      ],
    },
    {
      id: "yablo",
      titre: "Yablo : un paradoxe sans cercle",
      blocs: [
        {
          b: "histoire",
          titre: "Stephen Yablo, 1993",
          t: "Dans « Paradox without Self-Reference » (*Analysis*, 1993), Stephen Yablo propose une suite infinie de phrases qui n'ont aucune auto-référence, directe ou cyclique. Il voulait ainsi montrer que l'auto-référence n'est pas la cause du paradoxe. La discussion est toujours ouverte : Priest (1997) soutient qu'il y a une circularité cachée, Cook (2014) a consacré un livre au sujet.",
        },
        {
          b: "def",
          titre: "la suite de Yablo",
          t: [
            "Considère les phrases $p₁, p₂, p₃, …$ en nombre infini, où chaque $pₙ$ dit : « *toutes les phrases d'indice supérieur à n sont fausses* ». Donc $p₁$ parle de $p₂, p₃, …$ ; $p₂$ de $p₃, p₄, …$, et ainsi de suite. Chaque phrase ne parle que de phrases d'indice plus grand : il n'y a ni boucle ni phrase qui se désigne.",
          ],
        },
        {
          b: "thm",
          nom: "La suite de Yablo est paradoxale",
          t: "Aucune attribution de vérité aux phrases $p₁, p₂, …$ n'est compatible avec leur sens.",
          preuve: [
            "Supposons que $pₙ$ soit vraie. Alors toutes les phrases d'indice supérieur à $n$ sont fausses, en particulier *pₙ₊₁* et toutes les suivantes. Mais *pₙ₊₁* fausse veut dire qu'il existe une phrase d'indice supérieur à *n + 1* qui est vraie. C'est contradictoire avec « toutes les phrases d'indice supérieur à n sont fausses ». Donc aucune $pₙ$ n'est vraie.",
            "Alors toutes les phrases sont fausses. En particulier toutes celles d'indice supérieur à 1 le sont : ce que dit $p₁$ est le cas, et $p₁$ est vraie. Contradiction avec la première partie.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement ne se fait pas dans une phrase isolée, il utilise une **infinité** de phrases. Si l'on se limite à un nombre fini de phrases, aucune contradiction n'apparaît : ce n'est que l'ensemble complet qui est inconsistant. La suite est « ω-inconsistante » mais chacune de ses parties finies est satisfaisable.",
        },
        {
          b: "rem",
          t: "Pour apprécier l'objection de Priest : pour écrire la suite, il faut un moyen de désigner « la phrase d'indice $k$ » de façon uniforme pour tout $k$. Priest soutient que cette définition passe par un point fixe (la phrase $pₙ$ est définie à l'aide de la suite entière, dont elle fait partie), donc par une forme d'auto-référence qui revient par la porte de service. D'autres répondent que la suite se définit sans cercle (chaque $pₙ$ ne dépend que de phrases d'indice supérieur) et que le paradoxe sans auto-référence est bien réel. Le débat montre surtout qu'« auto-référence » n'est pas une notion univoque.",
        },
        {
          b: "retenir",
          t: [
            "Auto-référence directe, cycle, Menteur contingent, suite infinie sans boucle : le paradoxe réapparaît à chaque fois.",
            "Une solution sérieuse doit s'en prendre à la **vérité**, non à la seule grammaire de l'auto-référence.",
          ],
        },
      ],
    },
    {
      id: "curry",
      titre: "Curry : un paradoxe sans négation",
      blocs: [
        {
          b: "histoire",
          titre: "Curry, 1942",
          t: "Haskell B. Curry présente en 1942, dans « The Inconsistency of Certain Formal Logics » (*Journal of Symbolic Logic*), un argument qui construit une contradiction sans aucune négation. Il touche toutes les théories qui admettent une **compréhension naïve** (en théorie des ensembles) ou un **prédicat de vérité naïf**. On l'appelle aussi parfois paradoxe de Löb ; le lien avec le théorème de Löb est étudié dans la logique « Métathéorie ».",
        },
        {
          b: "def",
          titre: "la phrase de Curry",
          t: "Pour toute phrase $p$ (même fausse, même absurde), la **phrase de Curry** $c$ dit : « Si cette phrase est vraie, alors $p$. » Avec le schéma de vérité, on obtient $c ↔ (c → p)$.",
        },
        {
          b: "thm",
          nom: "Curry",
          t: "De $c ↔ (c → p)$, on tire $p$, pour n'importe quelle phrase $p$.",
          preuve: [
            "Supposons $c$. Par l'équivalence, $c → p$ est vraie. Par modus ponens avec l'hypothèse, $p$. Donc, sans hypothèse, $c → p$ (par introduction de l'implication).",
            "Mais l'équivalence donne aussi : de $c → p$, on tire $c$. Donc $c$ est démontrée. Par modus ponens, $p$.",
          ],
        },
        {
          b: "preuve",
          premisses: ["c ↔ (c → p)"],
          conclusion: "p",
          lignes: [
            ["c ↔ (c → p)", 0, "hyp"],
            ["c", 1, "hyp"],
            ["c → p", 1, "eqE", 1, 2],
            ["p", 1, "impE", 3, 2],
            ["c → p", 0, "impI", { de: 2, a: 4 }],
            ["c", 0, "eqE", 1, 5],
            ["p", 0, "impE", 5, 6],
          ],
          legende: "La preuve de Curry en déduction naturelle. Aucune négation, aucun $⊥$ : seulement l'implication et le biconditionnel.",
        },
        {
          b: "p",
          t: "Le Menteur est le cas particulier où $p$ est une absurdité $⊥$ : $c ↔ (c → ⊥)$, c'est-à-dire $c ↔ ¬c$. L'importance de Curry est que **la négation n'y est pour rien**. Une logique qui refuse l'explosion (une paraconsistante comme LP : voir le chapitre « La logique LP de Priest ») évite le Menteur sans prouver tout et n'importe quoi ; mais ce refus ne touche pas la preuve de Curry, qui ne passe par aucune contradiction. Pour les théories qui acceptent la vérité naïve, la solution doit toucher à l'implication elle-même : on refuse la **contraction** (on utilise $c$ deux fois dans la preuve) ou le modus ponens pour le conditionnel employé. C'est ce que font les dialethéistes, voir le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes ».",
        },
        {
          b: "piege",
          titre: "ne pas confondre Curry et le Menteur",
          t: "Le Menteur affirme une chose contradictoire ; Curry affirme n'importe quoi. Un traitement du Menteur par trou de vérité (ni vrai ni faux) ne dit pas encore ce qu'on fait de Curry ; il faut vérifier que le conditionnel de la théorie ne permet pas la preuve ci-dessus.",
        },
      ],
    },
    {
      id: "issues",
      titre: "Que sacrifier ?",
      blocs: [
        {
          b: "p",
          t: "Chaque ingrédient de la preuve a eu ses défenseurs. Voici la carte des positions, que les chapitres suivants et d'autres logiques détaillent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ne pas avoir de vérité dans le langage", t: "Tarski (1933) : le prédicat « vrai » d'un langage appartient à un métalangage plus riche, d'où une hiérarchie. Voir le chapitre « Tarski et la hiérarchie des langages »." },
            { titre: "Des trous de vérité", t: "Le Menteur n'est ni vrai ni faux (Ṭūsī au XIIIᵉ siècle, Kripke en 1975). On perd la bivalence et le tiers exclu ; on retrouve la vengeance. Voir le chapitre « Kripke et la vérité partielle » et la logique « Logiques à plusieurs valeurs »." },
            { titre: "Des excès de vérité", t: "Le Menteur est vrai et faux (Priest, dialethéisme ; déjà al-Baghdādī dans le kalām). On refuse l'explosion. Voir la logique « Logiques paraconsistantes »." },
            { titre: "Un schéma de vérité restreint", t: "On refuse l'une des directions du schéma : Buridan et Albert de Saxe disent que toute phrase signifie aussi sa propre vérité, de sorte que le Menteur signifie une contradiction et est simplement faux." },
            { titre: "Le contexte", t: "Le prédicat « vrai » est sensible au contexte ; chaque emploi du Menteur change de niveau (Burge, Parsons, Glanzberg). Ce sont des variantes contemporaines de la hiérarchie." },
            { titre: "Refuser la logique classique ailleurs", t: "Curry et la contraction : les logiques sous-structurelles renoncent à la règle qui permet d'utiliser une hypothèse deux fois." },
          ],
        },
        {
          b: "rem",
          t: "Aucune de ces positions n'est universellement admise. Le Menteur reste un problème ouvert : on peut le résoudre pour une théorie précise de la vérité, on ne peut pas encore dire qu'il est résolu pour la vérité du langage naturel.",
        },
        {
          b: "retenir",
          t: [
            "Le Menteur résulte de la jonction : schéma de vérité, bivalence, auto-référence, logique classique. Rejeter l'un d'eux suffit à bloquer la preuve.",
            "Les variantes (renforcé, cycles, Yablo, Curry) montrent que les solutions simples échouent : le paradoxe se déplace.",
            "Épiménide n'est pas le Menteur : sa phrase est simplement fausse, sans contradiction.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "m01", niveau: 1, notions: ["eubulide"], type: "qcm",
      question: "À qui la tradition antique attribue-t-elle le paradoxe du Menteur ?",
      options: [
        { t: "Eubulide de Milet, de l'école de Mégare.", juste: true, pourquoi: "C'est l'attribution traditionnelle (IVᵉ siècle av. J.-C.)." },
        { t: "Aristote.", pourquoi: "Aristote discute des paradoxes voisins (Réfutations sophistiques) mais n'est pas l'auteur du Menteur." },
        { t: "Bertrand Russell.", pourquoi: "Russell l'a discuté au XXᵉ siècle, il ne l'a pas inventé." },
        { t: "Tarski.", pourquoi: "Tarski l'a analysé en 1933, plus de deux mille ans après." },
      ],
    },
    {
      id: "m02", niveau: 1, notions: ["epimenide"], type: "vraifaux",
      affirmation: "La phrase « Tous les Crétois sont menteurs », dite par un Crétois, est paradoxale.",
      juste: false,
      pourquoi: "Faux. Elle est simplement fausse : il suffit qu'un Crétois ait dit au moins une chose vraie. Elle ne devient paradoxale qu'en ajoutant des faits de fond qui en font un Menteur contingent.",
    },
    {
      id: "m03", niveau: 1, notions: ["preuve"], type: "evaluer",
      formule: "p ↔ ¬p", valuation: { p: true },
      consigne: "Avec $p$ = « le Menteur est vrai » valant V, quelle est la valeur de $p ↔ ¬p$ ?",
    },
    {
      id: "m04", niveau: 1, notions: ["preuve", "principes"], type: "statut",
      formule: "p ↔ ¬p",
      consigne: "Quel est le statut de la formule du Menteur, $p ↔ ¬p$, en logique classique ?",
    },
    {
      id: "m05", niveau: 1, notions: ["verite"], type: "statut",
      formule: "p ↔ p",
      consigne: "Le Véridique donne la formule $p ↔ p$ : quel est son statut classique ?",
      explication: "C'est une tautologie : le schéma de vérité n'exclut aucune valeur. Le Véridique n'est pas paradoxal, il est seulement indéterminé.",
    },
    {
      id: "m06", niveau: 1, notions: ["principes"], type: "qcm",
      question: "Laquelle de ces hypothèses n'est PAS utilisée dans la preuve du Menteur ?",
      options: [
        { t: "L'existence d'infinis non dénombrables.", juste: true, pourquoi: "Le Menteur n'a rien à voir avec les infinis de Cantor." },
        { t: "Le schéma de vérité (vrai ssi les choses sont comme dit).", pourquoi: "Utilisé à chaque étape de la preuve." },
        { t: "La bivalence.", pourquoi: "Nécessaire pour exclure l'issue « ni vrai ni faux »." },
        { t: "L'existence d'une phrase qui parle d'elle-même.", pourquoi: "Sans elle, la phrase ne se forme pas." },
      ],
    },
    {
      id: "m07", niveau: 2, notions: ["preuve", "principes"], type: "deduction",
      premisses: ["p ↔ ¬p"], conclusion: "⊥",
      solution: [
        ["p ↔ ¬p", 0, "hyp"],
        ["p", 1, "hyp"],
        ["¬p", 1, "eqE", 1, 2],
        ["⊥", 1, "nonE", 2, 3],
        ["¬p", 0, "nonI", { de: 2, a: 4 }],
        ["p", 0, "eqE", 1, 5],
        ["⊥", 0, "nonE", 6, 5],
      ],
      consigne: "Démontre l'absurde à partir de l'équivalence du Menteur.",
    },
    {
      id: "m08", niveau: 2, notions: ["renforce"], type: "qcm",
      question: "Quelle phrase est un Menteur renforcé ?",
      options: [
        { t: "« Cette phrase n'est pas vraie. »", juste: true, pourquoi: "Elle nie la vérité, non pas affirme la fausseté ; un trou de vérité ne l'épargne pas." },
        { t: "« Cette phrase est vraie. »", pourquoi: "C'est le Véridique, sans contradiction." },
        { t: "« Tous les Crétois sont menteurs. »", pourquoi: "Phrase simplement fausse, voir Épiménide." },
        { t: "« Cette phrase est écrite en français. »", pourquoi: "Auto-référente, mais vraie sans problème." },
      ],
    },
    {
      id: "m09", niveau: 2, notions: ["renforce", "solutions"], type: "vraifaux",
      affirmation: "Dire que le Menteur est « ni vrai ni faux » suffit à résoudre le Menteur renforcé.",
      juste: false,
      pourquoi: "Faux. Si la phrase « Cette phrase n'est pas vraie » est ni vraie ni fausse, alors elle n'est pas vraie, ce qui est exactement ce qu'elle dit : elle est vraie. C'est la vengeance.",
    },
    {
      id: "m10", niveau: 2, notions: ["contingent"], type: "qcm",
      question: "Pourquoi un Menteur contingent est-il embarrassant pour une solution qui interdirait l'auto-référence ?",
      options: [
        { t: "Parce que la phrase ne contient aucun mot qui la désigne : c'est un fait extérieur qui la rend auto-référente.", juste: true, pourquoi: "Le paradoxe vient de la situation, non de la forme grammaticale." },
        { t: "Parce qu'elle est toujours vraie.", pourquoi: "Elle est paradoxale, pas vraie." },
        { t: "Parce qu'elle utilise la négation.", pourquoi: "Ce n'est pas le point : le problème est la désignation." },
        { t: "Parce qu'elle est écrite en arabe.", pourquoi: "La langue n'a aucune importance." },
      ],
    },
    {
      id: "m11", niveau: 2, notions: ["cycle"], type: "qcm",
      question: "Sur la carte de Jourdain, le recto dit « la phrase du verso est vraie » et le verso « la phrase du recto est fausse ». Supposons le recto vrai. Qu'obtient-on ?",
      options: [
        { t: "Le verso est vrai, donc le recto est faux : contradiction.", juste: true, pourquoi: "Recto vrai ⇒ verso vrai ⇒ ce qu'il dit est le cas : recto faux." },
        { t: "Le verso est faux, donc le recto est vrai : tout va bien.", pourquoi: "Le recto affirme que le verso est vrai, pas faux." },
        { t: "Le recto et le verso sont tous deux vrais.", pourquoi: "Le verso dit que le recto est faux : il ne peut être vrai si le recto l'est." },
        { t: "On ne peut rien dire.", pourquoi: "On obtient une contradiction nette." },
      ],
    },
    {
      id: "m12", niveau: 2, notions: ["cycle"], type: "formaliser",
      phrase: "La phrase a est vraie si et seulement si la phrase b est vraie, et la phrase b est vraie si et seulement si a est fausse.",
      dictionnaire: { p: "la phrase a est vraie", q: "la phrase b est vraie" },
      attendue: "(p ↔ q) ∧ (q ↔ ¬p)",
      explication: "Cette conjonction est insatisfiable : de $p ↔ q$ et $q ↔ ¬p$ on tire $p ↔ ¬p$.",
    },
    {
      id: "m13", niveau: 2, notions: ["cycle"], type: "validite",
      premisses: ["p ↔ q", "q ↔ ¬p"], conclusion: "r",
      consigne: "Le cycle de Jourdain est incohérent : l'argument ci-contre est-il valide ?",
      explication: "Valide : les prémisses ne sont satisfaites par aucune valuation, donc toute conclusion s'en tire (explosion).",
    },
    {
      id: "m14", niveau: 2, notions: ["verite", "cycle"], type: "validite",
      premisses: ["p ↔ q", "q ↔ p"], conclusion: "p",
      consigne: "Deux phrases se disent mutuellement vraies ; la conclusion « $p$ est vraie » en découle-t-elle ?",
      explication: "Non : la valuation qui rend $p$ et $q$ fausses satisfait les prémisses. Ce cycle sans négation est un double Véridique, indéterminé mais non paradoxal.",
    },
    {
      id: "m32", niveau: 2, notions: ["epimenide"], type: "qcm",
      question: "Pourquoi la phrase d'Épiménide, « Tous les Crétois sont menteurs », dite par un Crétois, est-elle simplement fausse et non paradoxale ?",
      options: [
        { t: "Si elle était vraie, son auteur dirait une vérité, donc ne mentirait pas toujours : elle est donc fausse, ce qui est cohérent (un Crétois a dit au moins une vérité ailleurs).", juste: true, pourquoi: "La supposition « vraie » mène à « fausse », pas à une contradiction globale : on conclut seulement qu'elle est fausse." },
        { t: "Parce qu'Épiménide n'a jamais existé.", pourquoi: "Sans rapport avec la logique de la phrase." },
        { t: "Parce qu'elle ne parle pas de vérité.", pourquoi: "Elle parle bien de menterie, donc de fausseté, mais pas d'elle-même seule." },
        { t: "Parce qu'elle est équivalente au Véridique.", pourquoi: "Ce n'est pas le cas." },
      ],
    },
    {
      id: "m15", niveau: 3, notions: ["yablo"], type: "qcm",
      question: "Dans la suite de Yablo, que dit la phrase $p₃$ ?",
      options: [
        { t: "Toutes les phrases d'indice supérieur à 3 sont fausses.", juste: true, pourquoi: "C'est la définition : $pₙ$ parle des phrases d'indice supérieur à n." },
        { t: "La phrase $p₃$ est fausse.", pourquoi: "Ce serait de l'auto-référence directe ; Yablo veut l'éviter." },
        { t: "Toutes les phrases d'indice inférieur à 3 sont fausses.", pourquoi: "La direction est inversée : $pₙ$ regarde vers les indices plus grands." },
        { t: "La phrase $p₄$ est vraie.", pourquoi: "Ce serait un cycle ou une chaîne finie, pas la suite de Yablo." },
      ],
    },
    {
      id: "m16", niveau: 3, notions: ["yablo"], type: "vraifaux",
      affirmation: "Si une seule phrase de la suite de Yablo était vraie, tout irait bien.",
      juste: false,
      pourquoi: "Faux. Si $pₙ$ est vraie, alors *pₙ₊₁* et toutes les suivantes sont fausses ; mais *pₙ₊₁* fausse exige une phrase vraie après elle, qui contredit « toutes les suivantes de $pₙ$ sont fausses ».",
    },
    {
      id: "m17", niveau: 3, notions: ["yablo"], type: "vraifaux",
      affirmation: "Si l'on s'arrête à la dixième phrase, de sorte que la dernière dit « toutes les phrases suivantes sont fausses » à propos d'une liste vide, la contradiction disparaît.",
      juste: true,
      pourquoi: "Vrai : la dernière phrase est alors vraie (une affirmation universelle sur rien) ; toutes les précédentes sont fausses, puisque chacune a devant elle une phrase vraie (la dernière). Cette attribution est cohérente : la liste finie est satisfaisable. C'est l'infinité de la suite qui produit la contradiction.",
    },
    {
      id: "m18", niveau: 3, notions: ["curry"], type: "validite",
      premisses: ["c ↔ (c → p)"], conclusion: "p",
      consigne: "Cet argument (la phrase de Curry) est-il valide ?",
      explication: "Valide : si $c$ est faux, alors $c → p$ est vrai ; le biconditionnel serait faux. Donc $c$ est vrai, donc $c → p$ est vrai, donc $p$.",
    },
    {
      id: "m19", niveau: 3, notions: ["curry"], type: "deduction",
      premisses: ["c ↔ (c → p)"], conclusion: "p",
      solution: [
        ["c ↔ (c → p)", 0, "hyp"],
        ["c", 1, "hyp"],
        ["c → p", 1, "eqE", 1, 2],
        ["p", 1, "impE", 3, 2],
        ["c → p", 0, "impI", { de: 2, a: 4 }],
        ["c", 0, "eqE", 1, 5],
        ["p", 0, "impE", 5, 6],
      ],
      consigne: "Démontre $p$ à partir de la phrase de Curry.",
    },
    {
      id: "m20", niveau: 3, notions: ["curry", "preuve"], type: "qcm",
      question: "Que devient la phrase de Curry quand on choisit $p$ égal à $⊥$ ?",
      options: [
        { t: "Le Menteur : $c ↔ ¬c$.", juste: true, pourquoi: "$c → ⊥$ équivaut à $¬c$." },
        { t: "Le Véridique.", pourquoi: "Le Véridique correspond à $c ↔ c$." },
        { t: "Une tautologie.", pourquoi: "$c ↔ ¬c$ n'est jamais vraie." },
        { t: "Une phrase sans rapport avec le Menteur.", pourquoi: "Curry généralise précisément le Menteur." },
      ],
    },
    {
      id: "m21", niveau: 3, notions: ["curry", "solutions"], type: "vraifaux",
      affirmation: "Une logique qui refuse l'explosion suffit à bloquer le paradoxe de Curry.",
      juste: false,
      pourquoi: "Faux. La preuve de Curry n'utilise ni négation ni explosion, seulement l'implication, le modus ponens et la contraction. Il faut toucher à l'une de ces règles.",
    },
    {
      id: "m22", niveau: 3, notions: ["renforce", "solutions"], type: "vraifaux",
      affirmation: "Le problème de la vengeance ne menace que les théories qui admettent des trous de vérité.",
      juste: false,
      pourquoi: "Faux. Il touche toute théorie dont la solution introduit un statut qu'on peut dire dans le langage même : « ni vraie ni fausse » pour les trous de vérité, mais aussi « seulement vraie » pour le dialethéisme (voir le chapitre « Le dialethéisme » de la logique « Logiques paraconsistantes »).",
    },
    {
      id: "m23", niveau: 3, notions: ["cycle"], type: "nombre",
      question: "Quel est le plus petit nombre de phrases d'un cycle paradoxal où aucune phrase ne parle d'elle-même ?",
      reponse: 2,
      pourquoi: "Avec une seule phrase, le cycle est une auto-référence directe. Avec deux, la carte de Jourdain suffit : chaque phrase est innocente, le couple ne l'est pas.",
    },
    {
      id: "m24", niveau: 3, notions: ["cycle"], type: "qcm",
      question: "Quatre phrases forment un cycle : chacune dit de la suivante (la quatrième, de la première) qu'elle est vraie ou fausse ; exactement deux des quatre disent « fausse ». Le cycle est-il paradoxal ?",
      options: [
        { t: "Non : le nombre de négations est pair, on peut attribuer des valeurs de vérité de façon cohérente.", juste: true, pourquoi: "Un cycle est paradoxal si et seulement si le nombre de « fausse » est impair. Avec deux, deux attributions cohérentes existent." },
        { t: "Oui : tout cycle est paradoxal.", pourquoi: "Le double Véridique, par exemple, est cohérent." },
        { t: "Oui : deux négations s'annulent mais laissent un cycle.", pourquoi: "Elles s'annulent, justement : l'attribution est alors possible." },
        { t: "Non : un cycle de plus de trois phrases n'est jamais paradoxal.", pourquoi: "La longueur n'est pas en cause : un cycle de quatre phrases avec trois négations est paradoxal." },
      ],
    },
    {
      id: "m25", niveau: 3, notions: ["contingent"], type: "qcm",
      question: "Qu'a de remarquable le Menteur de Quine, « donne une fausseté lorsqu'il est précédé de sa citation » précédé de sa citation ?",
      options: [
        { t: "Il n'emploie ni « cette phrase » ni description : l'auto-référence naît d'une opération de citation, une diagonalisation.", juste: true, pourquoi: "C'est le procédé que Gödel emploie en arithmétique." },
        { t: "Il est vrai.", pourquoi: "Il dit de lui-même qu'il est faux : il est paradoxal." },
        { t: "Il utilise un cycle de deux phrases.", pourquoi: "C'est une seule phrase, obtenue par citation." },
        { t: "Il suppose que le locuteur ne dit rien d'autre.", pourquoi: "C'est le cas des Menteurs contingents, non de celui de Quine." },
      ],
    },
    {
      id: "m33", niveau: 3, notions: ["contingent"], type: "vraifaux",
      affirmation: "Un locuteur qui dit « tout ce que je dis aujourd'hui est faux » et qui dit, le même jour, « il fait beau » (vrai) a prononcé une phrase paradoxale.",
      juste: false,
      pourquoi: "Faux. La phrase est simplement fausse, car « il fait beau » est un contre-exemple vrai. Le paradoxe n'apparaît que si la phrase est le seul énoncé du jour (ou si tout le reste est faux).",
    },
    {
      id: "m28", niveau: 4, notions: ["eubulide", "principes"], type: "qcm",
      question: "Quel rôle joue la bivalence dans la preuve du Menteur ?",
      options: [
        { t: "Elle exclut que le Menteur soit ni vrai ni faux, ce qui permet de conclure à une contradiction.", juste: true, pourquoi: "Sans elle, les deux réfutations montrent seulement que le Menteur n'est ni vrai ni faux." },
        { t: "Elle sert à définir « cette phrase ».", pourquoi: "L'auto-désignation n'a rien à voir avec la bivalence." },
        { t: "Elle n'y joue aucun rôle.", pourquoi: "Elle est indispensable à la conclusion." },
        { t: "Elle prouve que la phrase est vraie.", pourquoi: "Elle ne prouve pas cela." },
      ],
    },
    {
      id: "m29", niveau: 4, notions: ["solutions"], type: "qcm",
      question: "Quelle solution consiste à dire que toute phrase signifie aussi sa propre vérité, de sorte que le Menteur signifie une contradiction et est simplement faux ?",
      options: [
        { t: "Celle de Buridan (et d'Albert de Saxe).", juste: true, pourquoi: "Elle restreint le schéma de vérité au lieu de toucher à la bivalence." },
        { t: "Celle de Priest.", pourquoi: "Priest accepte que le Menteur soit vrai et faux." },
        { t: "Celle de Tarski.", pourquoi: "Tarski hiérarchise les langages." },
        { t: "Celle de Yablo.", pourquoi: "Yablo n'a pas proposé de solution mais un paradoxe." },
      ],
    },
    {
      id: "m30", niveau: 5, notions: ["yablo", "principes"], type: "qcm",
      question: "Que montre le paradoxe de Yablo, si l'on admet qu'il n'a pas de circularité ?",
      options: [
        { t: "Que l'auto-référence n'est pas nécessaire pour produire un paradoxe de la vérité.", juste: true, pourquoi: "C'est la thèse de Yablo ; elle est contestée par ceux qui y voient une circularité cachée." },
        { t: "Que la logique classique est incohérente.", pourquoi: "Le raisonnement est valide ; c'est le schéma de vérité naïf qui est incohérent." },
        { t: "Que l'infini n'existe pas.", pourquoi: "Rien de tel n'est établi." },
        { t: "Que le Menteur est vrai.", pourquoi: "Yablo ne tranche pas sur la valeur." },
      ],
    },
    {
      id: "m31", niveau: 5, notions: ["curry", "solutions"], type: "qcm",
      question: "Pourquoi le paradoxe de Curry est-il plus redoutable pour une théorie paraconsistante de la vérité naïve que le Menteur ?",
      options: [
        { t: "Parce qu'il prouve n'importe quelle phrase sans passer par une négation : l'explosion n'est pas en cause.", juste: true, pourquoi: "Il faut alors restreindre le conditionnel ou la contraction." },
        { t: "Parce qu'il n'utilise pas le schéma de vérité.", pourquoi: "Il l'utilise." },
        { t: "Parce qu'il ne comporte pas d'auto-référence.", pourquoi: "Il en comporte une." },
        { t: "Parce qu'il est faux.", pourquoi: "C'est un argument valide." },
      ],
    },
  ],
};
