import type { Chapitre, ModeleSaisi } from "../types";

/** Un modèle à sphères. Un monde dont on ne dit rien est centré : seul dans sa sphère la plus proche, rien d'autre n'est accessible. */
const mod = (mondes: string[], valuation: Record<string, string[]>, spheres: Record<string, string[][]>): ModeleSaisi => ({
  mondes,
  relations: { "": [] },
  valuation,
  spheres: Object.fromEntries(mondes.map((w) => [w, spheres[w] ?? [[w]]])),
});

/** Un ordre strict : une couche par monde. p : la pièce est lancée ; c : elle tombe sur pile ; r : elle tombe sur face. */
const ordreStrict = mod(["w1", "w2", "w3", "w4"], { p: ["w2", "w3", "w4"], c: ["w2"], r: ["w3", "w4"] }, { w1: [["w1"], ["w2"], ["w3"], ["w4"]] });

/** Bizet et Verdi. c : ils sont compatriotes ; i : Bizet est italien ; f : Verdi est français. Deux mondes à égale distance. */
const bizet = mod(["w1", "w2", "w3"], { c: ["w2", "w3"], i: ["w2"], f: ["w3"] }, { w1: [["w1"], ["w2", "w3"]] });
/** Le même, mais avec un ordre strict : le monde unique le plus proche est w2 (Stalnaker). */
const bizetStalnaker = mod(["w1", "w2", "w3"], { c: ["w2", "w3"], i: ["w2"], f: ["w3"] }, { w1: [["w1"], ["w2"], ["w3"]] });

/** Un modèle non centré : w1 est dans une sphère extérieure à celle de w2. p vrai en w1 mais le conséquent q faux. */
const nonCentre = mod(["w1", "w2"], { p: ["w1", "w2"], q: ["w2"] }, { w1: [["w2"], ["w1"]] });
/** Un modèle faiblement centré : w1 est dans toutes les sphères non vides, mais pas seul. */
const faibleCentre = mod(["w1", "w2"], { p: ["w1", "w2"], q: ["w1"] }, { w1: [["w1", "w2"]] });
/** Le même modèle centré (fortement). */
const fortCentre = mod(["w1", "w2"], { p: ["w1", "w2"], q: ["w1"] }, { w1: [["w1"], ["w2"]] });

/** Imbrication : les sphères de w2 comptent pour évaluer un contrefactuel dans le conséquent. */
const imbrique = mod(
  ["w1", "w2", "w3", "w4"],
  { p: ["w2", "w3"], q: ["w3", "w4"], r: ["w3"] },
  { w1: [["w1"], ["w2"], ["w3"], ["w4"]], w2: [["w2"], ["w4"], ["w3"]] },
);

/** Un antécédent impossible : aucun monde où p est vrai. */
const vide = mod(["w1", "w2"], { q: ["w2"] }, { w1: [["w1"], ["w2"]] });

/** Deux antécédents, quatre mondes : comparaison de possibilité. a : on gagne au loto ; b : on rencontre un ancien ami. */
const loto = mod(["w1", "w2", "w3"], { a: ["w3"], b: ["w2"] }, { w1: [["w1"], ["w2"], ["w3"]] });

export const semantique: Chapitre = {
  id: "semantique",
  titre: "Les mondes les plus proches",
  resume: "La sémantique de Stalnaker (1968 : fonction de sélection, monde le plus proche) et celle de Lewis (1973 : systèmes de sphères, similarité comparative), l'hypothèse de la limite, le conditionnel « might » (◇→), la différence entre les deux (tiers exclu conditionnel).",
  notions: [
    { id: "selection", nom: "La fonction de sélection de Stalnaker" },
    { id: "conditions", nom: "Les quatre conditions sur la sélection" },
    { id: "similarite", nom: "Similarité et critères (Lewis 1979)" },
    { id: "spheres", nom: "Les systèmes de sphères de Lewis" },
    { id: "clause", nom: "La clause de vérité de Lewis" },
    { id: "centrage", nom: "Centrage fort et centrage faible" },
    { id: "limite", nom: "L'hypothèse de la limite" },
    { id: "might", nom: "Le contrefactuel « might » ◇→" },
    { id: "cem", nom: "Le tiers exclu conditionnel" },
    { id: "bizet", nom: "Bizet et Verdi : Stalnaker contre Lewis" },
    { id: "imbrication", nom: "Contrefactuels imbriqués" },
    { id: "vide", nom: "Antécédent impossible et vérité à vide" },
    { id: "pont-modal", nom: "Pont entre logiques modales et conditionnelles (R réflexive et transitive)" },
    { id: "katsuno", nom: "Généralisations des sphères (Katsuno-Satoh, voisinages)" },
    { id: "stock-croyances", nom: "Le monde possible comme stock de croyances hypothétiques" },
    { id: "comparatif", nom: "La possibilité comparative" },
  ],
  sections: [
    {
      id: "stalnaker",
      titre: "Stalnaker : le monde le plus proche",
      blocs: [
        {
          b: "histoire",
          titre: "« A Theory of Conditionals » (1968)",
          t: [
            "En 1968, **Robert Stalnaker** publie « A Theory of Conditionals » dans un volume dirigé par Nicholas Rescher. Il y transforme le test de Ramsey (voir le chapitre précédent) en une sémantique par les mondes possibles : pour évaluer « si $φ$, alors $ψ$ », on se place dans le monde où $φ$ est vrai qui **ressemble le plus** au monde actuel, et l'on regarde si $ψ$ y est vrai.",
            "Avec **Richmond Thomason**, il en donne la logique (« A Semantic Analysis of Conditional Logic », *Theoria*, 1970). Stalnaker écrit son conditionnel *A > B*. Nous gardons ici le signe $□→$ de Lewis, qui désigne la même chose dans ce modèle.",
          ],
        },
        {
          b: "rem",
          titre: "Un monde possible, c'est un stock de croyances hypothétiques",
          t: "Stalnaker présente son monde sélectionné comme l'analogue, sur le plan de l'**être**, de ce que le test de Ramsey fait sur celui de la **croyance** : un stock de croyances hypothétiques, rendu cohérent après qu'on y a ajouté l'antécédent. L'implication matérielle échoue précisément parce qu'elle ne regarde que les mondes où l'antécédent est **faux**, au lieu de se placer dans ceux où il est vrai.",
        },
        {
          b: "def",
          titre: "fonction de sélection",
          t: [
            "Un **modèle de Stalnaker** comprend un ensemble de mondes, une valuation des variables, et une **fonction de sélection** $f$ : à une proposition $φ$ et à un monde $w$, elle associe un monde *f(φ, w)*, le monde où $φ$ est vrai qui est **le plus proche** de $w$. S'il n'y en a aucun, on convient que $f$ rend un monde fictif $λ$, le **monde absurde**, où toute formule est vraie.",
            "Un conditionnel est vrai en $w$ quand son conséquent est vrai au monde sélectionné : $φ □→ ψ$ est vrai en $w$ si et seulement si $ψ$ est vrai en *f(φ, w)*.",
          ],
        },
        {
          b: "p",
          t: "Le monde absurde $λ$ n'est pas un monde possible. Il sert à donner une valeur aux contrefactuels dont l'antécédent est impossible : ils sont tous vrais, puisque $λ$ satisfait tout.",
        },
        {
          b: "def",
          titre: "conditions de Stalnaker",
          t: [
            "La fonction $f$ doit respecter quatre conditions (version simplifiée de celles de 1968, qui font aussi intervenir une relation d'accessibilité entre mondes) :",
            "(1) **Succès** : *f(φ, w)* est un monde où $φ$ est vrai. (2) **Absurdité** : *f(φ, w) = λ* seulement si aucun monde (accessible) ne rend $φ$ vrai. (3) **Centrage** : si $φ$ est vrai en $w$, alors *f(φ, w) = w*. (4) **Cohérence** : si *f(φ, w)* rend $ψ$ vrai et si *f(ψ, w)* rend $φ$ vrai, alors *f(φ, w) = f(ψ, w)*.",
          ],
        },
        {
          b: "p",
          t: "Chaque condition garantit une loi. Le **succès** donne l'identité $φ □→ φ$ et la validité de $φ □→ ψ$ quand $ψ$ est conséquence logique de $φ$. Le **centrage** donne le modus ponens (de $φ$ et $φ □→ ψ$, on tire $ψ$) et son converse : de $φ ∧ ψ$ on tire $φ □→ ψ$. La **cohérence** donne le remplacement des antécédents équivalents *relativement à $w$*. Elle dit que si le monde le plus proche où $φ$ est vrai est un monde où $ψ$ est vrai, et réciproquement, alors $φ$ et $ψ$ sont à la même distance de $w$.",
        },
        {
          b: "p",
          t: "Dans le modèle suivant, la pièce n'est pas lancée au monde actuel $w1$. Les mondes où elle est lancée sont rangés du plus proche au plus lointain : $w2$ (pile), $w3$ (face), $w4$ (face encore, mais dans un monde plus lointain). Le monde sélectionné pour $p$ est $w2$.",
        },
        {
          b: "kripke",
          modele: ordreStrict,
          formules: ["p □→ c", "p □→ r", "(p □→ c) ∨ (p □→ r)", "p ∧ r □→ ¬c"],
          titre: "Un ordre strict des mondes autour de w1",
          legende: "Chaque couche contient un seul monde : il y a toujours un monde unique le plus proche pour chaque antécédent (p : w2 ; p ∧ r : w3). Le conditionnel « si on lance, ce sera pile » est donc vrai au monde actuel, quoique rien dans le monde actuel ne le justifie : c'est l'ordre qui parle. L'objection à Stalnaker part de là.",
        },
      ],
    },
    {
      id: "similarite",
      titre: "Qu'est-ce que « le plus proche » ?",
      blocs: [
        {
          b: "p",
          t: "Le mot « proche » ne désigne pas une distance géographique : c'est une **similarité globale** entre mondes. Aucun des deux auteurs ne prétend la définir complètement ; Stalnaker dit même qu'elle est fixée en partie par le contexte. Lewis tente néanmoins d'en donner le profil général.",
        },
        {
          b: "histoire",
          titre: "Les priorités de Lewis (1979)",
          t: [
            "Dans « Counterfactual Dependence and Time's Arrow » (*Noûs*, 1979), Lewis répond à une objection de **Kit Fine** (1975). Fine fait remarquer qu'avec un critère de ressemblance naïf, « si Nixon avait appuyé sur le bouton, il y aurait eu une guerre nucléaire » devient faux : un monde où le bouton est pressé mais où, par un hasard minuscule, rien ne se passe, ressemble davantage au nôtre (où il n'y a pas de guerre) que le monde de la guerre.",
            "Lewis propose alors, pour juger de la ressemblance entre mondes **déterministes**, l'ordre de priorité suivant : (1) éviter les violations *grandes et nombreuses* des lois de notre monde (**grands miracles**) ; (2) maximiser la région où les faits particuliers concordent parfaitement ; (3) éviter les petites violations localisées des lois (**petits miracles**) ; (4) accorder peu ou pas d'importance à la ressemblance approximative des faits particuliers. Dans le cas de Nixon, un petit miracle suffit à lui faire appuyer ; après quoi, les lois suivent leur cours et la guerre éclate. Le monde où il appuie sans que rien n'arrive exigerait un second miracle, pour empêcher la suite normale : il est donc plus lointain.",
          ],
        },
        {
          b: "piege",
          t: "Ces priorités ne sont pas une définition de la vérité des contrefactuels, mais une description de l'ordre qu'il faut avoir en tête pour que les jugements ordinaires soient justes. Elles dépendent du **contexte** : dans un contexte où l'on cherche à *remonter* aux causes (« si l'allumette s'était enflammée quand on l'a frottée, c'est qu'elle aurait été sèche »), un autre ordre peut prévaloir (c'est la question des contrefactuels *rétrogrades*, ou *backtracking*).",
        },
        {
          b: "rem",
          t: "Sans critères fixes, la logique des contrefactuels ne peut pas porter sur la vérité d'un contrefactuel particulier, mais seulement sur les formes **valides** : celles qui sont vraies quel que soit l'ordre des mondes, pourvu qu'il respecte certaines contraintes générales. C'est ce que font les sphères de Lewis.",
        },
        {
          b: "rem",
          titre: "Quand la proximité devient un ordre de préférence : le pont modal",
          t: "On peut traduire un conditionnel dans un langage **modal** quand l'accessibilité représente une relation de préférence ou de proximité entre mondes. Il faut alors que cette relation soit **réflexive** (un monde est au moins aussi proche de lui-même que tout autre) et **transitive** (si $w'$ est au moins aussi proche que $w''$, et $w''$ que $w'''$, alors $w'$ l'est de $w'''$). On travaille donc dans un cadre de type S4 (voir le chapitre « T, B, S4, S5 et les autres »). Cette correspondance entre logiques modales et conditionnelles est présentée par Lamarre (1992) ; elle exige que le conditionnel soit traduisible dans le langage modal choisi.",
        },
      ],
    },
    {
      id: "lewis",
      titre: "Lewis : les systèmes de sphères",
      blocs: [
        {
          b: "histoire",
          titre: "« Counterfactuals » (1973)",
          t: "**David Lewis** publie *Counterfactuals* en 1973 (Blackwell, Oxford). Il y traite le contrefactuel comme un conditionnel **strict variable** et en donne deux sémantiques équivalentes : par **systèmes de sphères** et par **similarité comparative**. Il y propose une famille de systèmes (**V**, **VW**, **VC**, **VCS**…) et y défend la différence entre « serait » et « pourrait » contre Stalnaker.",
        },
        {
          b: "def",
          titre: "système de sphères",
          t: [
            "Pour chaque monde $w$, un **système de sphères** centré en $w$ est un ensemble de sphères (des ensembles de mondes) qui est :",
            "**emboîté** (deux sphères sont toujours comparables par inclusion) ; **clos par réunion** (la réunion de sphères du système est une sphère du système) ; **clos par intersection non vide**. On dit qu'un monde est *plus proche* de $w$ qu'un autre quand il appartient à une sphère plus petite. Un monde qui n'est dans aucune sphère est **inaccessible** depuis $w$.",
          ],
        },
        {
          b: "p",
          t: "Dans ce cours, un modèle fini représente un système de sphères par une **liste de couches** du plus proche au plus lointain : la sphère de rang *i* est la réunion des couches de rang 0 à *i*. Deux mondes d'une même couche sont **à égale distance** de $w$ ; un monde absent de toutes les couches est hors de toute sphère. Les propriétés d'emboîtement et de clôture sont alors automatiques.",
        },
        {
          b: "def",
          titre: "clause de vérité de Lewis",
          t: [
            "$φ □→ ψ$ est vrai en $w$ si et seulement si l'une des deux conditions suivantes est remplie :",
            "(i) **à vide** : aucune sphère du système de $w$ ne contient de monde où $φ$ est vrai ; ou (ii) il existe une sphère $S$ du système de $w$ qui contient au moins un monde où $φ$ est vrai, et $φ → ψ$ est vrai en **tous** les mondes de $S$.",
            "Le contrefactuel « pourrait » se définit par dualité : $φ ◇→ ψ$ est $¬(φ □→ ¬ψ)$.",
          ],
        },
        {
          b: "p",
          t: "Lisons la clause avec des couches. On parcourt les couches de la plus proche à la plus lointaine et l'on s'arrête à la **première qui contient un monde où $φ$ est vrai**. Alors $φ □→ ψ$ est vrai si $ψ$ est vrai en tous les mondes-$φ$ de cette couche. Si l'on ne trouve jamais de monde-$φ$, le conditionnel est vrai à vide (et $φ ◇→ ψ$ est faux). Les mondes plus lointains ne comptent pas.",
        },
        {
          b: "thm",
          nom: "équivalence avec la similarité comparative",
          t: "Soit un préordre total sur les mondes, « est au moins aussi proche de $w$ que », dont $w$ est l'unique minimum. Les sphères sont les ensembles qui contiennent, avec chaque monde, tous les mondes au moins aussi proches que lui. Alors $φ □→ ψ$ est vrai en $w$ si et seulement si, ou bien il n'y a aucun monde-$φ$, ou bien il existe un monde où $φ ∧ ψ$ est vrai qui est **strictement plus proche** de $w$ que tout monde où $φ ∧ ¬ψ$ est vrai (la condition est remplie s'il n'existe aucun monde $φ ∧ ¬ψ$).",
          preuve: "Dans le sens direct : si la sphère $S$ contient un monde-$φ$ et que $φ → ψ$ vaut dans $S$, un monde où $φ ∧ ψ$ est vrai y est situé, et aucun monde de $φ ∧ ¬ψ$ n'y est : tous sont hors de $S$, donc plus lointains. Dans le sens converse, la sphère formée des mondes au moins aussi proches que le monde $φ ∧ ψ$ donné convient : elle ne contient aucun monde où $φ ∧ ¬ψ$ est vrai, par hypothèse de stricte proximité.",
        },
        {
          b: "p",
          t: "Cette dernière forme n'exige pas qu'il existe un monde-$φ$ **le plus proche** : elle est donc plus générale que celle de Stalnaker. C'est le point suivant.",
        },
      ],
    },
    {
      id: "centrage",
      titre: "Centrage",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qui garantit que le monde actuel est le monde le plus proche de lui-même ? Une condition sur les sphères : le **centrage**. Il en existe deux degrés, qui distinguent les systèmes de Lewis.",
        },
        {
          b: "def",
          titre: "centrage fort et faible",
          t: [
            "Le système de sphères de $w$ est **fortement centré** si la sphère réduite au seul monde $w$ appartient au système : $w$ est seul dans la plus petite sphère. Il est **faiblement centré** si $w$ appartient à toute sphère non vide, mais peut y figurer avec d'autres mondes.",
            "Le centrage fort valide le modus ponens et son converse (de $φ ∧ ψ$ on tire $φ □→ ψ$) ; le centrage faible ne valide que le modus ponens. Le système **VC** de Lewis suppose le centrage fort, le système **VW** le centrage faible.",
          ],
        },
        {
          b: "p",
          t: "Les modèles suivants le montrent. Le premier n'est pas centré du tout : au monde actuel $w1$, où $p$ est vrai et $q$ faux, on a pourtant $p □→ q$, parce que le monde le plus proche de $w1$ est $w2$ ($p$ et $q$ vrais) et que $w1$ lui-même est plus loin. Le modus ponens est violé. Le deuxième est faiblement centré : $w1$ est dans la plus petite sphère, mais avec $w2$ ; le conditionnel $p □→ q$ est faux en $w1$ bien que $p ∧ q$ y soit vrai (le converse est violé, mais pas le modus ponens). Le troisième est fortement centré : $p ∧ q$ vrai entraîne $p □→ q$ vrai.",
        },
        {
          b: "kripke",
          modele: nonCentre,
          formules: ["p", "q", "p □→ q"],
          titre: "Aucun centrage : le modus ponens tombe",
          legende: "Au monde w1, p est vrai, q est faux, et pourtant p □→ q est vrai : la plus petite sphère contenant un monde-p est {w2}, qui exclut w1.",
        },
        {
          b: "kripke",
          modele: faibleCentre,
          formules: ["p ∧ q", "p □→ q"],
          titre: "Centrage faible : w1 est avec w2 dans la plus petite sphère",
          legende: "w1 est dans toute sphère non vide, donc le modus ponens vaut. Mais w2, où q est faux, est à égale distance : p □→ q est faux malgré p ∧ q.",
        },
        {
          b: "kripke",
          modele: fortCentre,
          formules: ["p ∧ q", "p □→ q"],
          titre: "Centrage fort : w1 est seul au centre",
          legende: "La plus petite sphère contenant un monde-p est {w1}, où q est vrai : p □→ q est vrai.",
        },
        {
          b: "rem",
          t: "Dans le moteur du cours, un modèle « centré » met le monde seul dans sa couche la plus proche. Les mondes que tes exercices ne décrivent pas explicitement sont donc fortement centrés. Les modèles non centrés ci-dessus servent à montrer ce qui tombe quand on abandonne cette condition.",
        },
      ],
    },
    {
      id: "limite",
      titre: "L'hypothèse de la limite",
      blocs: [
        {
          b: "def",
          titre: "hypothèse de la limite",
          t: "L'**hypothèse de la limite** (*limit assumption*) dit que, pour tout antécédent $φ$ possible, il existe un monde-$φ$ (ou un ensemble de mondes-$φ$) **le plus proche**. Elle est automatiquement satisfaite dans les modèles finis, comme ceux de ce cours. Stalnaker la suppose ; Lewis la **rejette**.",
        },
        {
          b: "ex",
          titre: "La ligne d'un centimètre",
          t: "Une ligne mesure exactement 1 cm. Considère « si cette ligne mesurait plus de 1 cm, elle mesurerait moins de 2 cm ». Parmi les mondes où elle dépasse 1 cm, chacun avec une longueur de 1 + *ε* cm (*ε* > 0) : pour chacun, il en existe un plus proche en prenant *ε* plus petit. Il n'y a **aucun monde le plus proche**. Pourtant le contrefactuel est intuitivement vrai, et la clause de Lewis le rend vrai : il existe un monde où la longueur est 1,001 cm, qui est strictement plus proche que tout monde où elle atteint 2 cm ou davantage.",
        },
        {
          b: "p",
          t: "Pour une théorie qui admet la limite, la clause est plus simple : $φ □→ ψ$ est vrai quand $ψ$ vaut dans **tous les mondes-$φ$ les plus proches**. Sans la limite, il faut la formulation par la comparaison de mondes. Les deux coïncident quand la limite est satisfaite. Dans la suite, tous les modèles sont finis et la limite n'est pas une difficulté.",
        },
        {
          b: "rem",
          t: "L'hypothèse de la limite ne change pas la **logique** : les formules valides dans tous les modèles sont les mêmes que celles qui sont valides dans les seuls modèles qui la satisfont (les systèmes de Lewis ont la propriété des petits modèles finis). Elle change la **lecture** : sans elle, « le » monde le plus proche n'existe pas toujours, et « pourrait » ne se lit plus « un des mondes les plus proches rend $ψ$ vrai ».",
        },
      ],
    },
    {
      id: "might",
      titre: "« Would » et « might »",
      blocs: [
        {
          b: "p",
          t: "Lewis introduit, à côté du « serait » $□→$, le contrefactuel **« pourrait »** $◇→$. Il le **définit** à partir de $□→$ : $φ ◇→ ψ$ est $¬(φ □→ ¬ψ)$, soit « il n'est pas vrai que, si $φ$ avait été le cas, $¬ψ$ l'aurait été ». La condition se lit directement dans les couches : on cherche la première couche qui contient un monde-$φ$ et l'on demande si au moins un monde-$φ$ de cette couche rend $ψ$ vrai.",
        },
        {
          b: "thm",
          nom: "dualité des contrefactuels",
          t: [
            "En vertu de la définition, $φ ◇→ ψ$ est équivalent à $¬(φ □→ ¬ψ)$, et $φ □→ ψ$ à $¬(φ ◇→ ¬ψ)$.",
            "Si $φ$ est possible (il existe un monde-$φ$ accessible), alors $φ □→ ψ$ entraîne $φ ◇→ ψ$ ; si $φ$ est impossible, $φ □→ ψ$ est vrai à vide et $φ ◇→ ψ$ faux.",
          ],
          preuve: "La première partie est la définition et la double négation. Pour la seconde, la première couche contenant un monde-$φ$ existe ; si tous ses mondes-$φ$ vérifient $ψ$, au moins un le vérifie (la couche contient un monde-$φ$). Si $φ$ est impossible, aucun monde-$φ$ n'existe : la clause à vide rend $φ □→ ¬ψ$ vrai, donc $φ ◇→ ψ$ faux.",
        },
        {
          b: "ex",
          titre: "Un contrefactuel qui « pourrait » sans « serait »",
          t: "Si j'avais jeté un dé, il aurait pu donner six, sans qu'il l'ait nécessairement donné : $p ◇→ q$ est vrai et $p □→ q$ faux. La pièce lancée de l'exemple plus haut (ordre strict) ne permet pas ce partage, car les couches y sont des singletons : le « pourrait » et le « serait » y coïncident. Pour les distinguer, il faut des mondes à égale distance.",
        },
        {
          b: "piege",
          t: "Ne confonds pas le « pourrait » contrefactuel avec le « peut-être » **épistémique** : « il se peut que Pierre soit venu » parle de ce qu'on ne sait pas, non de ce qui aurait été si… De même, $φ ◇→ ψ$ n'est pas la conjonction de $◇φ$ et de $◇ψ$ (possibilités séparées) : elle demande que $ψ$ soit possible *sous l'hypothèse* $φ$.",
        },
      ],
    },
    {
      id: "stalnaker-lewis",
      titre: "Stalnaker contre Lewis : le tiers exclu conditionnel",
      blocs: [
        {
          b: "p",
          t: "Dans la sémantique de Stalnaker, le monde le plus proche est **unique**. Donc, pour tout antécédent possible, le conséquent est vrai ou faux en ce monde : $(φ □→ ψ) ∨ (φ □→ ¬ψ)$ est toujours vrai. C'est le **tiers exclu conditionnel** (*conditional excluded middle*, CEM). Lewis le rejette, parce qu'il croit qu'il peut y avoir plusieurs mondes **à égale distance** (des *ex aequo*).",
        },
        {
          b: "histoire",
          titre: "Bizet et Verdi",
          t: "L'exemple vient de **W. V. Quine** (*Methods of Logic*, 1950). « Si Bizet et Verdi avaient été compatriotes, Bizet serait italien » et « …Verdi serait français » ne semblent ni l'un ni l'autre vrais ; on les modélise ci-dessous par $i$ et par $¬i$ (Bizet resterait français). Dans le vocabulaire de Lewis, il y a deux mondes également proches où les deux sont compatriotes : dans l'un, Bizet est italien ; dans l'autre, Verdi est français. Le « serait » est faux dans les deux directions, mais « pourrait » est vrai dans les deux.",
        },
        {
          b: "kripke",
          modele: bizet,
          formules: ["c □→ i", "c □→ ¬i", "(c □→ i) ∨ (c □→ ¬i)", "c ◇→ i", "c ◇→ ¬i"],
          titre: "Lewis : deux mondes à égale distance",
          legende: "c : ils sont compatriotes ; i : Bizet est italien. La première couche qui contient un monde-c est {w2, w3} ; i est vrai en w2 seulement. Ni c □→ i ni c □→ ¬i n'est vrai, et leur disjonction est fausse en w1 : le tiers exclu conditionnel échoue.",
        },
        {
          b: "kripke",
          modele: bizetStalnaker,
          formules: ["c □→ i", "c □→ ¬i", "(c □→ i) ∨ (c □→ ¬i)", "c ◇→ i"],
          titre: "Stalnaker : un seul monde le plus proche",
          legende: "Mêmes mondes, mais w2 est strictement plus proche que w3. Alors c □→ i est vrai, et la disjonction aussi. Le « pourrait » collapse sur le « serait » : c ◇→ i et c □→ i ont la même valeur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Stalnaker : indétermination", t: "Stalnaker reconnaît l'intuition de Quine, mais la lit comme une **indétermination sémantique**, non comme un ex aequo. Le contexte ne détermine pas quelle fonction de sélection est la bonne ; il y a plusieurs fonctions *admissibles*. Chaque contrefactuel est vrai (ou faux) selon *toutes* les fonctions admissibles ; sinon il est indéterminé. La **supervaluation** de **Bas van Fraassen** (1974) donne l'outil, que Stalnaker développe dans « A Defense of Conditional Excluded Middle » (1981) : le CEM, tautologique sous chaque fonction, reste vrai (« supervrai »), alors qu'aucun de ses disjoints ne l'est." },
            { titre: "Lewis : égalité de distance", t: "Lewis préfère reconnaître des égalités : il n'y a pas de raison de croire que les mondes se rangent en un ordre strict. Il évite ainsi la supervaluation. La conséquence est que « serait » et « pourrait » ne coïncident pas." },
            { titre: "Ce qui sépare les deux", t: "Stalnaker valide le tiers exclu conditionnel et fait coïncider « serait » et « pourrait » (pour un antécédent possible). Lewis n'a aucune de ces deux propriétés. Sinon les deux théories s'accordent : mêmes principes sur le centrage, les antécédents équivalents, les conjonctions de conséquents." },
          ],
        },
        {
          b: "thm",
          nom: "CEM et unicité",
          t: "Dans un modèle fini, le tiers exclu conditionnel est vrai en $w$ pour tous les antécédents et tous les conséquents sans contrefactuel si et seulement si, pour chaque antécédent possible, tous les mondes les plus proches de $w$ où il est vrai donnent la même valeur à toutes les variables.",
          preuve: "Si les mondes les plus proches s'accordent sur toutes les variables, $ψ$ y est vrai partout ou faux partout ; donc $φ □→ ψ$ ou $φ □→ ¬ψ$ est vrai. Réciproquement, deux mondes les plus proches qui diffèrent sur une variable $q$ rendraient faux à la fois $φ □→ q$ et $φ □→ ¬q$, donc le tiers exclu serait faux pour $q$.",
        },
        {
          b: "retenir",
          t: [
            "Stalnaker : un monde le plus proche, **unique** ; CEM valide ; « serait » et « pourrait » coïncident quand l'antécédent est possible.",
            "Lewis : sphères, éventuellement à égale distance ; pas de CEM ; « pourrait » est le dual de « serait » ; pas d'hypothèse de la limite.",
            "Les deux théories s'accordent sur le reste : centrage fort, mêmes lois (voir le chapitre « Ce qui ne vaut plus »).",
          ],
        },
      ],
    },
    {
      id: "imbrication",
      titre: "Imbrication, antécédents impossibles, comparaison",
      blocs: [
        {
          b: "p",
          t: "**Imbrication.** Un contrefactuel peut apparaître dans le conséquent d'un autre : $φ □→ (ψ □→ χ)$. Pour l'évaluer en $w$, on trouve le monde (ou les mondes) $v$ le plus proche de $w$ où $φ$ est vrai, puis on évalue $ψ □→ χ$ **en $v$**, avec les sphères *de $v$*, non celles de $w$. Un modèle doit donc donner des sphères à chaque monde, pas seulement au monde actuel. C'est pourquoi tous les mondes de nos modèles portent leurs sphères.",
        },
        {
          b: "kripke",
          modele: imbrique,
          formules: ["p □→ (q □→ r)", "p ∧ q □→ r", "p □→ (q → r)"],
          titre: "Importation et exportation ne se confondent pas",
          legende: "En w1, le monde le plus proche où p est vrai est w2. Les sphères de w2 mettent w4 (q vrai, r faux) avant w3 : q □→ r est faux en w2. Donc p □→ (q □→ r) est faux en w1. En revanche, le monde le plus proche de w1 où p ∧ q est vrai est w3 (r vrai) : p ∧ q □→ r est vrai.",
        },
        {
          b: "p",
          t: "**Antécédent impossible.** Quand aucune sphère ne contient de monde-$φ$, $φ □→ ψ$ est vrai à vide pour tout $ψ$, et $φ ◇→ ψ$ est faux. Chez Stalnaker, ce rôle est tenu par le monde absurde $λ$. On l'obtient dans le modèle ci-dessous : $p$ n'est vrai dans aucun monde.",
        },
        {
          b: "kripke",
          modele: vide,
          formules: ["p □→ q", "p □→ ¬q", "p ◇→ q"],
          titre: "Un antécédent qui n'est vrai nulle part",
          legende: "Aucune couche ne contient de monde où p est vrai : p □→ q et p □→ ¬q sont vrais à vide, p ◇→ q est faux.",
        },
        {
          b: "def",
          titre: "possibilité comparative",
          t: "Lewis (« Counterfactuals and Comparative Possibility », 1973) définit à partir du contrefactuel une relation de **possibilité comparative** : $φ$ est **au moins aussi possible que** $ψ$ (le monde $φ$ le plus proche est au moins aussi proche que le monde $ψ$ le plus proche) quand $(φ ∨ ψ) ◇→ φ$ est vrai. Elle exprime « il aurait été au moins aussi facile que $φ$ soit que $ψ$ soit ».",
        },
        {
          b: "kripke",
          modele: loto,
          formules: ["(b ∨ a) ◇→ b", "(b ∨ a) ◇→ a", "(b ∨ a) □→ b"],
          titre: "Rencontrer un ami est plus facile que gagner au loto",
          legende: "a : on gagne au loto (monde le plus lointain, w3) ; b : on rencontre un ancien ami (w2, plus proche). La première couche contenant un monde-(a ou b) est {w2}, où b est vrai : (b ∨ a) ◇→ b est vrai, (b ∨ a) ◇→ a est faux.",
        },
        {
          b: "rem",
          titre: "Katsuno et Satoh, et d'autres sémantiques",
          t: "Katsuno et Satoh (1991) généralisent les sphères : à chaque monde, ils associent non plus un système emboîté, mais un ensemble de mondes muni d'un **ordre** ou d'une **relation d'accessibilité** dont les propriétés (réflexive, transitive…) caractérisent les systèmes obtenus. D'autres cadres existent : modèles relationnels, **fonctions de sélection** de classes de mondes, modèles extensionnels, sémantiques de **voisinage** (Nute 1980, Burgess 1981, Arló-Costa et Shapiro 1992).",
        },
        {
          b: "retenir",
          t: [
            "**Stalnaker** : fonction de sélection $f$, monde absurde $λ$, quatre conditions (succès, absurdité, centrage, cohérence).",
            "**Lewis** : sphères emboîtées ; $φ □→ ψ$ vrai à vide, ou une sphère contient un monde-$φ$ et $φ → ψ$ vaut sur toute la sphère ; sans hypothèse de la limite.",
            "Centrage : fort (VC) ou faible (VW) ; non centré, le modus ponens tombe.",
            "$◇→$ est le dual de $□→$ ; la comparaison de mondes se lit avec $(φ ∨ ψ) ◇→ φ$.",
            "Tiers exclu conditionnel : Stalnaker oui (unicité), Lewis non (Bizet et Verdi).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "s1",
      niveau: 1,
      notions: ["selection"],
      type: "qcm",
      question: "Dans la sémantique de Stalnaker, $φ □→ ψ$ est vrai en $w$ quand :",
      options: [
        { t: "$ψ$ est vrai au monde *f(φ, w)*, le monde le plus proche de $w$ où $φ$ est vrai.", juste: true, pourquoi: "Juste : c'est la clause de vérité de Stalnaker." },
        { t: "$ψ$ est vrai dans tous les mondes où $φ$ est vrai.", pourquoi: "Faux : c'est l'implication stricte, qui ne regarde pas la proximité." },
        { t: "$φ$ est faux en $w$.", pourquoi: "Faux : ce serait l'implication matérielle (à antécédent faux)." },
        { t: "$ψ$ est vrai en $w$.", pourquoi: "Faux : la valeur de $ψ$ en $w$ n'est pertinente que par centrage, quand $φ$ est vrai en $w$." },
      ],
    },
    {
      id: "s2",
      niveau: 1,
      notions: ["selection", "conditions"],
      type: "vraifaux",
      affirmation: "Pour Stalnaker, si $φ$ est vrai en $w$, le monde sélectionné pour $φ$ est $w$ lui-même.",
      juste: true,
      pourquoi: "C'est la condition de centrage : si $φ$ est vrai en $w$, le monde le plus proche où $φ$ est vrai est $w$ (aucun monde n'est plus proche de $w$ que $w$).",
    },
    {
      id: "s3",
      niveau: 1,
      notions: ["selection"],
      type: "monde",
      modele: ordreStrict,
      formule: "p □→ c",
      monde: "w1",
      consigne: "Dans l'ordre strict, le monde le plus proche où l'on lance la pièce est w2, où elle tombe sur pile. « Si on la lançait, elle tomberait sur pile » est-il vrai en w1 ?",
    },
    {
      id: "s4",
      niveau: 1,
      notions: ["spheres", "clause"],
      type: "qcm",
      question: "Dans un modèle écrit par couches, que veut dire « la première couche qui contient un monde-$φ$ » ?",
      options: [
        { t: "La plus petite sphère qui contient un monde où $φ$ est vrai : c'est elle que lit la clause de Lewis.", juste: true, pourquoi: "Juste : les sphères sont emboîtées ; la plus petite qui touche $φ$ est la réunion des couches jusqu'à celle-là, et seule cette dernière couche contient des mondes-$φ$." },
        { t: "Le monde actuel, toujours.", pourquoi: "Faux : le monde actuel n'est dans cette couche que si $φ$ y est vrai." },
        { t: "La couche la plus lointaine.", pourquoi: "Faux : on cherche la plus proche." },
        { t: "La couche qui contient le plus de mondes.", pourquoi: "Faux : la taille de la couche ne joue pas." },
      ],
    },
    {
      id: "s5",
      niveau: 1,
      notions: ["spheres", "clause"],
      type: "monde",
      modele: ordreStrict,
      formule: "p ∧ r □→ ¬c",
      monde: "w1",
      consigne: "Le monde le plus proche où l'on lance la pièce et où elle tombe sur face est w3. Dans ce monde, elle ne tombe pas sur pile : la formule est-elle vraie en w1 ?",
    },
    {
      id: "s6",
      niveau: 2,
      notions: ["centrage"],
      type: "monde",
      modele: nonCentre,
      formule: "p □→ q",
      monde: "w1",
      consigne: "Modèle non centré : la plus petite sphère de w1 qui contient un monde-p est {w2}. La formule est-elle vraie en w1 ?",
    },
    {
      id: "s7",
      niveau: 2,
      notions: ["centrage"],
      type: "qcm",
      question: "Dans le modèle non centré (w1 : p vrai, q faux ; w2 : p et q vrais ; la sphère la plus petite de w1 est {w2}), quel principe est violé en w1 ?",
      options: [
        { t: "Le modus ponens : p □→ q est vrai, p est vrai, mais q est faux.", juste: true, pourquoi: "Juste : sans centrage, le monde actuel n'est pas le plus proche de lui-même." },
        { t: "L'identité : p □→ p est faux.", pourquoi: "Faux : p □→ p est vrai quel que soit le modèle." },
        { t: "La dualité de ◇→ et □→.", pourquoi: "Faux : elle vaut par définition." },
        { t: "La clôture des sphères par réunion.", pourquoi: "Faux : les sphères {w2} et {w1, w2} sont emboîtées et closes." },
      ],
    },
    {
      id: "s8",
      niveau: 2,
      notions: ["centrage"],
      type: "monde",
      modele: faibleCentre,
      formule: "p □→ q",
      monde: "w1",
      consigne: "Centrage faible : w1 est avec w2 dans la plus petite sphère. En w1, p ∧ q est vrai ; p □→ q l'est-il ?",
    },
    {
      id: "s9",
      niveau: 2,
      notions: ["centrage"],
      type: "vraifaux",
      affirmation: "Le centrage faible suffit à valider le modus ponens, mais pas le principe selon lequel $φ ∧ ψ$ entraîne $φ □→ ψ$.",
      juste: true,
      pourquoi: "Le centrage faible met $w$ dans toute sphère non vide : si $φ$ est vrai et si $φ □→ ψ$ est vrai, $w$ appartient à la sphère qui contient un monde-$φ$, où $φ → ψ$ vaut : $ψ$ est donc vrai en $w$. Mais $φ ∧ ψ$ vrai en $w$ n'exclut pas qu'un autre monde-$φ$ de la même sphère rende $ψ$ faux (modèle de l'énoncé).",
    },
    {
      id: "s10",
      niveau: 2,
      notions: ["centrage"],
      type: "monde",
      modele: fortCentre,
      formule: "p □→ q",
      monde: "w1",
      consigne: "Centrage fort : w1 est seul dans la plus petite sphère. p ∧ q est vrai en w1 ; p □→ q l'est-il ?",
    },
    {
      id: "s11",
      niveau: 2,
      notions: ["might"],
      type: "qcm",
      question: "Comment Lewis définit-il $φ ◇→ ψ$ ?",
      options: [
        { t: "Comme $¬(φ □→ ¬ψ)$.", juste: true, pourquoi: "Juste : « il n'est pas vrai que, si $φ$ avait été, $¬ψ$ l'aurait été »." },
        { t: "Comme $φ □→ ¬ψ$.", pourquoi: "Faux : c'est l'inverse." },
        { t: "Comme $◇φ ∧ ◇ψ$.", pourquoi: "Faux : $◇→$ n'est pas une conjonction de possibilités séparées." },
        { t: "Comme $¬φ ∨ ψ$.", pourquoi: "Faux : c'est l'implication matérielle." },
      ],
    },
    {
      id: "s12",
      niveau: 2,
      notions: ["might", "clause"],
      type: "monde",
      modele: bizet,
      formule: "c ◇→ i",
      monde: "w1",
      consigne: "« Si Bizet et Verdi avaient été compatriotes, Bizet aurait pu être italien » : vrai en w1 ?",
    },
    {
      id: "s13",
      niveau: 2,
      notions: ["bizet", "cem"],
      type: "monde",
      modele: bizet,
      formule: "(c □→ i) ∨ (c □→ ¬i)",
      monde: "w1",
      consigne: "Chez Lewis (deux mondes à égale distance) : le tiers exclu conditionnel est-il vrai en w1 ?",
    },
    {
      id: "s14",
      niveau: 2,
      notions: ["bizet", "cem"],
      type: "monde",
      modele: bizetStalnaker,
      formule: "(c □→ i) ∨ (c □→ ¬i)",
      monde: "w1",
      consigne: "Chez Stalnaker (un seul monde le plus proche, w2) : le tiers exclu conditionnel est-il vrai en w1 ?",
    },
    {
      id: "ks5",
      niveau: 2,
      notions: ["stock-croyances"],
      type: "qcm",
      question: "Pour Stalnaker, que joue sur le plan de l'être le même rôle que le test de Ramsey sur celui de la croyance ?",
      options: [
        { t: "Le monde sélectionné, c'est-à-dire un stock de croyances hypothétiques rendu cohérent.", juste: true, pourquoi: "L'analogie unit le test de Ramsey et la sémantique des mondes." },
        { t: "L'implication matérielle.", pourquoi: "Elle ne regarde que les mondes où l'antécédent est faux." },
        { t: "Le centrage fort.", pourquoi: "Le centrage est une condition sur la sélection." },
        { t: "La clôture par union.", pourquoi: "Elle concerne les sphères de Lewis." },
      ],
    },
    {
      id: "s15",
      niveau: 3,
      notions: ["cem", "might"],
      type: "mondes",
      modele: bizet,
      formule: "c ◇→ ¬i",
      consigne: "Dans le modèle de Lewis, touche les mondes où « Bizet aurait pu ne pas être italien » est vrai.",
    },
    {
      id: "s16",
      niveau: 3,
      notions: ["might", "cem"],
      type: "vraifaux",
      affirmation: "Dans un modèle de Stalnaker (monde le plus proche unique), pour un antécédent possible, $φ ◇→ ψ$ et $φ □→ ψ$ ont la même valeur.",
      juste: true,
      pourquoi: "Avec un seul monde sélectionné, $¬(φ □→ ¬ψ)$ revient à « $¬ψ$ est faux au monde sélectionné », c'est-à-dire « $ψ$ y est vrai » : la valeur de $φ □→ ψ$. C'est ce qui sépare Stalnaker de Lewis.",
    },
    {
      id: "s17",
      niveau: 3,
      notions: ["limite"],
      type: "qcm",
      question: "Qu'affirme l'hypothèse de la limite ?",
      options: [
        { t: "Pour tout antécédent possible, il existe un ou des mondes les plus proches où il est vrai.", juste: true, pourquoi: "Juste : sans elle, la distance peut décroître à l'infini (la ligne de 1 cm)." },
        { t: "Tout contrefactuel est vrai ou faux.", pourquoi: "Faux : c'est le tiers exclu conditionnel, autre thèse." },
        { t: "Le nombre de mondes est fini.", pourquoi: "Faux : la limite vaut aussi pour certains modèles infinis (ceux où les chaînes décroissantes de distances sont finies)." },
        { t: "Le centrage est fort.", pourquoi: "Faux : c'est une autre condition, sur le monde actuel." },
      ],
    },
    {
      id: "s18",
      niveau: 3,
      notions: ["limite", "clause"],
      type: "vraifaux",
      affirmation: "Lewis rejette l'hypothèse de la limite, et c'est pour cela que sa clause de vérité est formulée par la comparaison des mondes $φ ∧ ψ$ et $φ ∧ ¬ψ$ plutôt que par « tous les mondes-$φ$ les plus proches ».",
      juste: true,
      pourquoi: "Sans monde le plus proche, la formulation « tous les plus proches » n'a plus de sens. La clause de Lewis (un monde $φ ∧ ψ$ strictement plus proche que tout monde $φ ∧ ¬ψ$) la remplace.",
    },
    {
      id: "s19",
      niveau: 3,
      notions: ["limite", "clause"],
      type: "qcm",
      question: "Une ligne mesure 1 cm. Pourquoi « si elle mesurait plus de 1 cm, elle mesurerait moins de 2 cm » est-il vrai chez Lewis, alors qu'aucun monde n'est le plus proche ?",
      options: [
        { t: "Parce qu'il existe un monde où elle mesure 1,001 cm, plus proche que tout monde où elle mesure 2 cm ou plus.", juste: true, pourquoi: "Juste : c'est la clause de comparaison, qui n'exige pas de monde le plus proche." },
        { t: "Parce qu'il existe un monde le plus proche où elle mesure exactement 1 cm.", pourquoi: "Faux : à 1 cm exactement, l'antécédent « plus de 1 cm » serait faux." },
        { t: "Parce que tout contrefactuel à antécédent possible est vrai.", pourquoi: "Faux : beaucoup de contrefactuels à antécédent possible sont faux." },
        { t: "Parce que la similarité n'est pas définie.", pourquoi: "Faux : elle est définie par un préordre, qui n'a simplement pas de minimum sur l'antécédent." },
      ],
    },
    {
      id: "s20",
      niveau: 3,
      notions: ["imbrication"],
      type: "monde",
      modele: imbrique,
      formule: "p □→ (q □→ r)",
      monde: "w1",
      consigne: "Contrefactuel imbriqué : le monde le plus proche de w1 où p est vrai est w2 ; évalue q □→ r avec les sphères de w2.",
    },
    {
      id: "s21",
      niveau: 3,
      notions: ["imbrication"],
      type: "monde",
      modele: imbrique,
      formule: "p ∧ q □→ r",
      monde: "w1",
      consigne: "Mêmes mondes : le monde le plus proche de w1 où p ∧ q est vrai est w3. La formule est-elle vraie en w1 ?",
    },
    {
      id: "s22",
      niveau: 3,
      notions: ["vide"],
      type: "monde",
      modele: vide,
      formule: "p □→ q",
      monde: "w1",
      consigne: "p n'est vrai dans aucun monde. « Si p avait été le cas, q l'aurait été » est-il vrai en w1 ?",
    },
    {
      id: "s23",
      niveau: 3,
      notions: ["vide", "might"],
      type: "monde",
      modele: vide,
      formule: "p ◇→ q",
      monde: "w1",
      consigne: "Même modèle : « si p avait été le cas, q aurait pu l'être » est-il vrai en w1 ?",
    },
    {
      id: "ks1",
      niveau: 3,
      notions: ["pont-modal"],
      type: "qcm",
      question: "Pour traduire un conditionnel dans un langage modal à l'aide d'une relation de préférence, quelles propriétés de $R$ demande-t-on ?",
      options: [
        { t: "Réflexive et transitive : un cadre de type S4.", juste: true, pourquoi: "Un monde est au moins aussi proche de lui-même ; la proximité s'enchaîne." },
        { t: "Symétrique seulement.", pourquoi: "La proximité n'est pas symétrique par nature." },
        { t: "Euclidienne et sérielle.", pourquoi: "Ce sont les propriétés de KD45." },
        { t: "Aucune.", pourquoi: "Sans propriétés, la traduction n'est pas garantie." },
      ],
    },
    {
      id: "ks3",
      niveau: 3,
      notions: ["katsuno"],
      type: "qcm",
      question: "Que changent Katsuno et Satoh (1991) par rapport aux sphères de Lewis ?",
      options: [
        { t: "À chaque monde, ils associent un ensemble de mondes muni d'un ordre ou d'une accessibilité, au lieu d'un système emboîté.", juste: true, pourquoi: "Les propriétés de la relation caractérisent les systèmes obtenus." },
        { t: "Ils suppriment la notion de monde.", pourquoi: "Les mondes restent." },
        { t: "Ils remplacent les mondes par des probabilités.", pourquoi: "Le cadre reste qualitatif." },
        { t: "Ils reviennent à l'implication matérielle.", pourquoi: "Au contraire, ils généralisent les sphères." },
      ],
    },
    {
      id: "ks6",
      niveau: 3,
      notions: ["stock-croyances"],
      type: "vraifaux",
      affirmation: "L'implication matérielle échoue, dit Stalnaker, parce qu'elle regarde les mondes où l'antécédent est faux.",
      juste: true,
      pourquoi: "Il faut se placer dans les mondes où l'antécédent est vrai.",
    },
    {
      id: "s24",
      niveau: 4,
      notions: ["vide"],
      type: "qcm",
      question: "Chez Stalnaker, quel mécanisme rend vrais les contrefactuels à antécédent impossible ?",
      options: [
        { t: "Le monde absurde $λ$, où toute formule est vraie, que la fonction de sélection retourne quand aucun monde ne convient.", juste: true, pourquoi: "Juste : $λ$ satisfait tout conséquent." },
        { t: "La condition de centrage.", pourquoi: "Faux : le centrage traite le cas de l'antécédent vrai." },
        { t: "La clause de cohérence.", pourquoi: "Faux : elle compare deux antécédents entre eux." },
        { t: "L'hypothèse de la limite.", pourquoi: "Faux : elle traite l'existence d'un monde le plus proche quand l'antécédent est possible." },
      ],
    },
    {
      id: "s25",
      niveau: 4,
      notions: ["similarite"],
      type: "qcm",
      question: "Que veut dire Lewis par « petit miracle » dans ses priorités de similarité (1979) ?",
      options: [
        { t: "Une violation locale et limitée des lois de notre monde, qui coûte moins qu'un grand miracle à la ressemblance.", juste: true, pourquoi: "Juste : un petit miracle suffit à faire diverger un monde du nôtre au moment voulu ; les lois suivent ensuite leur cours." },
        { t: "Un événement heureux improbable.", pourquoi: "Faux : il s'agit d'une exception aux lois, non d'une coïncidence." },
        { t: "Une violation des lois dans une région étendue.", pourquoi: "Faux : c'est un grand miracle, à éviter en priorité." },
        { t: "Un monde où les lois sont les mêmes que dans le nôtre.", pourquoi: "Faux : un monde sans miracle n'est pas un monde de l'antécédent contraire aux faits." },
      ],
    },
    {
      id: "s26",
      niveau: 4,
      notions: ["similarite"],
      type: "vraifaux",
      affirmation: "Les priorités de Lewis (1979) servent à rendre vrai « si Nixon avait appuyé sur le bouton, il y aurait eu une guerre nucléaire » malgré l'objection de Fine.",
      juste: true,
      pourquoi: "Dans un monde où le bouton est pressé et où rien ne se passe, il faut un second miracle (une violation des lois) pour empêcher la suite normale ; le monde de la guerre n'en demande qu'un, celui qui fait appuyer. Éviter les violations des lois rend donc la guerre plus proche que la non-guerre.",
    },
    {
      id: "s27",
      niveau: 4,
      notions: ["comparatif"],
      type: "monde",
      modele: loto,
      formule: "(b ∨ a) ◇→ b",
      monde: "w1",
      consigne: "b (rencontrer un ami) est-il au moins aussi possible que a (gagner au loto) ? Formule : (b ∨ a) ◇→ b.",
    },
    {
      id: "s28",
      niveau: 4,
      notions: ["comparatif"],
      type: "monde",
      modele: loto,
      formule: "(b ∨ a) ◇→ a",
      monde: "w1",
      consigne: "Et a (gagner au loto) est-il au moins aussi possible que b ? Formule : (b ∨ a) ◇→ a.",
    },
    {
      id: "ks2",
      niveau: 4,
      notions: ["pont-modal"],
      type: "vraifaux",
      affirmation: "Cette correspondance est valable pour n'importe quel conditionnel, sans condition de traduisibilité.",
      juste: false,
      pourquoi: "Il faut que le conditionnel soit traduisible dans le langage modal choisi (Lamarre, 1992).",
    },
    {
      id: "ks4",
      niveau: 4,
      notions: ["katsuno"],
      type: "vraifaux",
      affirmation: "Les sémantiques de voisinage sont l'un des cadres alternatifs aux sphères cités pour les conditionnels.",
      juste: true,
      pourquoi: "Avec les modèles relationnels, les fonctions de sélection de classes et les modèles extensionnels.",
    },
    {
      id: "s29",
      niveau: 5,
      notions: ["conditions", "selection"],
      type: "qcm",
      question: "Que garantit la condition de cohérence de Stalnaker (si *f(φ, w) ⊨ ψ* et *f(ψ, w) ⊨ φ*, alors *f(φ, w) = f(ψ, w)*) ?",
      options: [
        { t: "Que deux antécédents qui s'entraînent mutuellement dans leur monde le plus proche sont sélectionnés au même monde, donc que $φ □→ χ$ et $ψ □→ χ$ ont la même valeur.", juste: true, pourquoi: "Juste : c'est le principe CSO (remplacement d'antécédents) de la logique des contrefactuels." },
        { t: "Que $φ □→ φ$ est valide.", pourquoi: "Faux : c'est la condition de succès." },
        { t: "Que le modus ponens est valide.", pourquoi: "Faux : c'est le centrage." },
        { t: "Que l'antécédent impossible est sélectionné en $λ$.", pourquoi: "Faux : c'est la condition d'absurdité." },
      ],
    },
    {
      id: "s30",
      niveau: 5,
      notions: ["bizet", "cem", "limite"],
      type: "qcm",
      question: "Stalnaker défend le tiers exclu conditionnel en s'appuyant sur :",
      options: [
        { t: "L'indétermination sémantique : plusieurs fonctions de sélection sont admissibles, et le CEM est vrai selon chacune (supervrai) sans que ses disjoints le soient.", juste: true, pourquoi: "Juste : c'est la lecture par supervaluation de van Fraassen." },
        { t: "L'existence de mondes à égale distance.", pourquoi: "Faux : c'est la position de Lewis." },
        { t: "Le rejet du centrage.", pourquoi: "Faux : Stalnaker maintient le centrage." },
        { t: "Le rejet de la possibilité comparative.", pourquoi: "Faux : sans rapport." },
      ],
    },
    {
      id: "s31",
      niveau: 5,
      notions: ["imbrication", "spheres"],
      type: "nombre",
      question: "Dans le modèle imbriqué (quatre mondes), en combien de mondes la formule $p □→ (q □→ r)$ est-elle vraie ? Évalue-la monde par monde en utilisant les sphères de chacun.",
      reponse: 2,
      pourquoi: "En w1 elle est fausse (le monde p le plus proche est w2, où q □→ r est faux). En w2 : p est vrai, donc le monde sélectionné est w2 lui-même, où q □→ r est faux (la plus proche couche avec un monde-q est {w4}, où r est faux) : faux. En w3 (centré) : p vrai, sélection w3, q □→ r vrai (w3 : q et r vrais) : vrai. En w4 (centré) : le monde p le plus proche de w4 n'existe pas (seul w4 est dans ses sphères, p y est faux) : vrai à vide. Soit w3 et w4 : 2 mondes.",
    },
  ],
};
