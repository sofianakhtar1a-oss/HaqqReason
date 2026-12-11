import type { Chapitre, ModeleSaisi } from "../types";

/**
 * Un modèle à sphères : chaque monde reçoit ses sphères (liste de couches du plus proche au plus lointain) ; un monde
 * dont on ne dit rien est centré (il est seul dans sa sphère la plus proche et rien d'autre n'est accessible).
 */
const mod = (mondes: string[], valuation: Record<string, string[]>, spheres: Record<string, string[][]>): ModeleSaisi => ({
  mondes,
  relations: { "": [] },
  valuation,
  spheres: Object.fromEntries(mondes.map((w) => [w, spheres[w] ?? [[w]]])),
});

/** Kennedy. o : Oswald a tué Kennedy ; a : quelqu'un d'autre l'a tué. w1 est le monde actuel. */
const kennedy = mod(["w1", "w2", "w3"], { o: ["w1"], a: ["w3"] }, { w1: [["w1"], ["w2"], ["w3"]] });
/** Même mondes, mais w2 (Kennedy vit) est écarté : ce que nous savons exclut ce monde. Lecture indicative. */
const kennedyIndicatif = mod(["w1", "w2", "w3"], { o: ["w1"], a: ["w3"] }, { w1: [["w1"], ["w3"]] });

/** Deux modèles qui ne diffèrent que par l'issue du monde le plus proche où l'on frotte. s : on frotte ; f : elle s'enflamme. */
const frotteA = mod(["w1", "w2"], { s: ["w2"], f: ["w2"] }, { w1: [["w1"], ["w2"]] });
const frotteB = mod(["w1", "w2"], { s: ["w2"] }, { w1: [["w1"], ["w2"]] });

/** Goodman : a : New York est inclus dans la Géorgie ; s : New York est dans le Sud ; g : la Géorgie est tout entière dans le Sud. */
const geo1 = mod(["w1", "w2", "w3"], { a: ["w2", "w3"], s: ["w2"], g: ["w2"] }, { w1: [["w1"], ["w2"], ["w3"]] });
const geo2 = mod(["w1", "w2", "w3"], { a: ["w2", "w3"], s: ["w2"], g: ["w2"] }, { w1: [["w1"], ["w3"], ["w2"]] });

/** Le verre. t : le verre tombe ; r : le verre reste en l'air ; l : je lâche le verre. Actuellement je ne le lâche pas. */
const verre = mod(["w1", "w2"], { l: ["w2"], t: ["w2"] }, { w1: [["w1"], ["w2"]] });

export const conditionnels: Chapitre = {
  id: "conditionnels",
  titre: "Indicatifs et contrefactuels",
  resume: "« Si » indicatif et « si » contrefactuel (Adams, 1970), pourquoi ni l'implication matérielle ni l'implication stricte ne conviennent, Goodman (1947) et la cotenabilité, le test de Ramsey (1929).",
  notions: [
    { id: "deux-si", nom: "Deux sortes de « si » : indicatif et contrefactuel" },
    { id: "adams", nom: "La paire d'Adams (Oswald et Kennedy)" },
    { id: "forme-sens", nom: "La forme grammaticale ne fait pas la sorte (Anderson)" },
    { id: "matérielle", nom: "L'implication matérielle ne convient pas aux contrefactuels" },
    { id: "verifonct", nom: "Un contrefactuel n'est pas vérifonctionnel" },
    { id: "stricte", nom: "L'implication stricte est trop rigide : monotonie et variabilité" },
    { id: "langage", nom: "Le langage : □→, ◇→ et les modèles à sphères" },
    { id: "goodman", nom: "Goodman : lois, conditions et cotenabilité" },
    { id: "ramsey", nom: "Le test de Ramsey" },
    { id: "typologie", nom: "Autres « si » : concessifs, « biscuits », antécédents impossibles" },
    { id: "indicatif-debat", nom: "Que faire des indicatifs ? Matériel, Stalnaker, Adams" },
    { id: "trois-si", nom: "→, ⥽, □→, ◇→ : trois portées pour « si… alors »" },
    { id: "ducrot", nom: "« Si » comme deux actes (Ducrot) et « si » de pertinence" },
    { id: "hypothetique", nom: "Proposition conditionnelle et proposition hypothétique" },
    { id: "elvis", nom: "Contrefactuels à antécédent faux : kangourous et Elvis" },
    { id: "notation-fleche", nom: "Autres notations du conditionnel (⇒, >)" },
  ],
  sections: [
    {
      id: "deux-si",
      titre: "Deux sortes de « si »",
      blocs: [
        {
          b: "p",
          t: "« Si » est l'un des mots les plus courants du raisonnement, et l'un des plus difficiles à capturer. La logique propositionnelle le rend par le connecteur $→$, dont le sens est fixé par sa table de vérité (voir le chapitre « Les connecteurs, un par un » de la logique propositionnelle, qui discute déjà « si » et la causalité). Pour la plupart des raisonnements mathématiques, cela suffit. Dès qu'on parle de ce qui *aurait pu* arriver, cela ne suffit plus : la **logique conditionnelle** est née de cette insuffisance.",
        },
        {
          b: "histoire",
          titre: "Adams et la paire de Kennedy (1970)",
          t: [
            "En 1970, le logicien américain **Ernest W. Adams** publie « Subjunctive and Indicative Conditionals » dans *Foundations of Language*. Il y oppose deux phrases presque identiques :",
            "« Si Oswald n'a pas tué Kennedy, quelqu'un d'autre l'a fait » (**indicatif**), et « Si Oswald n'avait pas tué Kennedy, quelqu'un d'autre l'aurait fait » (**contrefactuel**, ou *subjonctif* dans la terminologie anglo-saxonne). La première, on l'accepte : Kennedy a bien été assassiné, donc si ce n'est pas Oswald, c'est un autre. La seconde, on la rejette, sauf à croire à un complot : sans le geste d'Oswald, Kennedy aurait très probablement achevé son mandat.",
          ],
        },
        {
          b: "p",
          t: "Voici la paire dans un modèle à mondes possibles. Trois mondes : $w1$ est le monde actuel, où Oswald a tiré ($o$) ; dans $w2$ personne n'a tiré ; dans $w3$ quelqu'un d'autre l'a fait ($a$). Les **sphères** de $w1$ rangent les mondes du plus proche au plus lointain : d'abord $w1$ lui-même, puis $w2$, puis $w3$. Le contrefactuel $¬o □→ a$ se lit « si Oswald n'avait pas tiré, un autre l'aurait fait ». Il est vrai quand le monde le plus proche où Oswald ne tire pas est un monde où un autre tire. Ici ce monde est $w2$ : Kennedy survit. Le contrefactuel est faux.",
        },
        {
          b: "kripke",
          modele: kennedy,
          formules: ["o", "a", "¬o □→ a", "¬o □→ ¬a"],
          titre: "Lecture contrefactuelle : Kennedy aurait vécu",
          legende: "Le monde le plus proche où Oswald ne tire pas est w2, où personne ne tire. Les sphères de w1 sont notées de la plus proche à la plus lointaine : {w1} ⊂ {w1, w2} ⊂ {w1, w2, w3}.",
        },
        {
          b: "p",
          t: "L'indicatif se lit autrement. Il demande ce qui est le cas *compte tenu de ce que nous savons*, et nous savons que Kennedy a été tué. Les mondes où il survit sont donc écartés d'emblée : on ne les considère plus du tout. Dans le même modèle, on représente cet écart en retirant $w2$ des sphères de $w1$. Le monde le plus proche où Oswald ne tire pas est maintenant $w3$ et la même formule devient vraie.",
        },
        {
          b: "kripke",
          modele: kennedyIndicatif,
          formules: ["¬o □→ a"],
          titre: "Lecture indicative : le monde où Kennedy vit est écarté",
          legende: "Mêmes mondes, mêmes valeurs des variables ; seules les sphères changent. C'est donc bien la manière de choisir le monde le plus proche qui distingue les deux « si », non les faits eux-mêmes.",
        },
        {
          b: "def",
          titre: "indicatif, contrefactuel",
          t: [
            "Un conditionnel **indicatif** (« s'il pleut, la rue est mouillée ») se prononce sur ce que l'on tient pour ouvert : l'antécédent est supposé, sans que l'on sache s'il est vrai ou faux. Un conditionnel **contrefactuel** (« s'il avait plu, la rue aurait été mouillée ») suppose un antécédent que l'on sait, ou que l'on tient pour, contraire aux faits, et demande ce qui se serait passé dans cette situation différente.",
            "On écrit le contrefactuel « serait » $φ □→ ψ$ et le contrefactuel « pourrait » $φ ◇→ ψ$. Le premier se lit « si $φ$ avait été le cas, $ψ$ l'aurait été » ; le second « si $φ$ avait été le cas, $ψ$ aurait pu l'être ».",
          ],
        },
        {
          b: "rem",
          titre: "Des mots et des signes",
          t: "Le signe $□→$ est celui de **David Lewis** (*Counterfactuals*, 1973) ; **Robert Stalnaker** (1968) écrit *A > B* (ce *>* n'est pas « plus grand que » : c'est le même connecteur binaire que $□→$). Le français dit « contrefactuel » (calque de l'anglais *counterfactual*), ou « conditionnel irréel » en grammaire. Le terme est un peu trompeur : un « contrefactuel » dont l'antécédent se révèle vrai n'est pas pour autant mal formé. On verra que, dans ce cas, il se ramène au conséquent.",
        },
      ],
    },
    {
      id: "forme-sens",
      titre: "La forme ne fait pas la sorte",
      blocs: [
        {
          b: "p",
          t: "On serait tenté de reconnaître un contrefactuel à sa grammaire : « si » suivi d'un imparfait ou d'un plus-que-parfait de l'indicatif, puis d'un conditionnel présent ou passé. C'est un bon indice, pas un critère. L'anglais est plus trompeur encore : l'étiquette « subjonctif » y désigne ces conditionnels bien qu'ils ne contiennent souvent aucun subjonctif.",
        },
        {
          b: "ex",
          titre: "Le contre-exemple d'Anderson (1951)",
          t: "**Alan Ross Anderson** observe qu'un médecin peut dire : « Si le patient avait pris de l'arsenic, il présenterait exactement les symptômes qu'il présente. » La phrase est au mode contrefactuel, mais elle sert à *confirmer* l'hypothèse de l'empoisonnement : le médecin raisonne à partir de ce qu'il constate, comme dans un indicatif (« s'il a pris de l'arsenic, cela explique ses symptômes »). Le sens est celui d'un indicatif habillé en contrefactuel.",
        },
        {
          b: "p",
          t: "Dans l'autre sens, un indicatif peut porter sur le passé ou sur le contraire des faits sans être contrefactuel : « Si Oswald n'a pas tué Kennedy, quelqu'un d'autre l'a fait » est au passé, comme son jumeau contrefactuel. Ce qui compte n'est donc ni le temps ni le mode, mais la **relation de l'énonciateur à l'antécédent** : est-il laissé ouvert, ou écarté par supposition ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indicatif", t: "L'antécédent est une hypothèse **ouverte**. On raisonne dans l'ensemble des mondes compatibles avec ce que l'on sait. Une information nouvelle sur le monde actuel peut faire changer d'avis. Exemple : « Si le courrier est arrivé, il est sur la table »." },
            { titre: "Contrefactuel", t: "L'antécédent est supposé **contre les faits** (ou en suspendant ce que l'on tient pour vrai). On raisonne dans un monde modifié le moins possible. Exemple : « Si le courrier était arrivé, je l'aurais lu »." },
            { titre: "Deux phrases, deux logiques", t: "Les deux sortes se comportent différemment, bien que leur logique structurelle se ressemble (chapitres « Ce qui ne vaut plus » et « Les systèmes conditionnels »). C'est pourquoi la plupart des théories les traitent avec des paramètres différents, ou séparément." },
          ],
        },
        {
          b: "piege",
          t: "Ne reconnais pas un contrefactuel à la seule présence d'un conditionnel grammatical (« serait »). Demande-toi plutôt : l'énonciateur tient-il l'antécédent pour ouvert ? Si oui, la phrase raisonne dans ce qu'il sait, et c'est un indicatif, même à l'imparfait ou au conditionnel (cas de l'arsenic).",
        },
      ],
    },
    {
      id: "materielle",
      titre: "Pourquoi pas l'implication matérielle ?",
      blocs: [
        {
          b: "p",
          t: "La première idée est de traduire « si $φ$ avait été, $ψ$ aurait été » par $φ → ψ$. Elle échoue d'abord devant l'antécédent faux, qui est le cas normal d'un contrefactuel. Une implication matérielle à antécédent faux est vraie, quel que soit son conséquent ; or on distingue sans peine les contrefactuels vrais des faux.",
        },
        {
          b: "ex",
          titre: "Le verre qu'on ne lâche pas",
          t: "Je tiens un verre dans la main et je ne le lâche pas. « Si je lâchais ce verre, il tomberait » est vrai. « Si je lâchais ce verre, il resterait suspendu en l'air » est faux. Pourtant, dans les deux phrases, l'antécédent est faux ($¬l$) et les deux conséquents sont faux en fait (le verre ne tombe pas, puisque je ne le lâche pas ; il n'est pas non plus suspendu en l'air). Les implications matérielles correspondantes sont donc **toutes les deux vraies**.",
        },
        {
          b: "kripke",
          modele: verre,
          formules: ["l → t", "l → ¬t", "l □→ t", "l □→ ¬t"],
          titre: "Matérielle contre contrefactuel",
          legende: "En w1 (le monde actuel), l est faux : les deux implications l → t et l → ¬t sont vraies. Mais le monde le plus proche où je lâche le verre est w2, où il tombe : seul l □→ t est vrai.",
        },
        {
          b: "def",
          titre: "vérifonctionnel",
          t: "Un connecteur est **vérifonctionnel** quand la valeur de vérité de la phrase composée ne dépend que des valeurs de vérité des composantes. La table de $→$ fait tout. Le contrefactuel $□→$ n'est pas vérifonctionnel : deux phrases dont les composantes ont les mêmes valeurs de vérité peuvent différer en valeur.",
        },
        {
          b: "p",
          t: "Voici la preuve la plus visible de la non-vérifonctionnalité. Dans les deux modèles suivants, le monde actuel $w1$ donne la même valeur aux variables : $s$ (on frotte l'allumette) et $f$ (elle s'enflamme) sont toutes deux fausses. Pourtant $s □→ f$ est vraie dans l'un et fausse dans l'autre, parce que le monde le plus proche où l'on frotte n'est pas le même.",
        },
        {
          b: "kripke",
          modele: frotteA,
          formules: ["s □→ f"],
          titre: "Modèle A : l'allumette sèche",
          legende: "Dans le monde le plus proche où l'on frotte (w2), elle s'enflamme.",
        },
        {
          b: "kripke",
          modele: frotteB,
          formules: ["s □→ f"],
          titre: "Modèle B : l'allumette humide",
          legende: "Dans le monde le plus proche où l'on frotte (w2), elle ne s'enflamme pas. En w1, le modèle A et le modèle B donnent les mêmes valeurs à s et f.",
        },
        {
          b: "retenir",
          t: [
            "Un contrefactuel à antécédent faux n'est pas vrai « par défaut » : c'est justement parce qu'on distingue les contrefactuels vrais des faux, alors que l'antécédent est faux, que $→$ échoue.",
            "Aucune table de vérité ne peut définir $□→$ : il faut regarder **d'autres mondes** que le monde actuel.",
            "On ne rejette pas $→$ pour autant : il reste le bon outil pour les raisonnements où la situation est fixée. Mais il ne rend ni les contrefactuels, ni (selon beaucoup) les indicatifs.",
          ],
        },
        {
          b: "p",
          t: "Trois autres lois de $→$ (la monotonie, la transitivité et la contraposition) ne tiennent pas non plus pour les contrefactuels : on les passe en revue, avec leurs contre-modèles, dans le chapitre « Ce qui ne vaut plus ».",
        },
        {
          b: "ex",
          titre: "Les kangourous et Elvis",
          t: [
            "« Si les kangourous n'avaient pas de queue, ils tomberaient à la renverse. » « Si Elvis était vivant, il serait président des États-Unis. » « Si Elvis était vivant, il ne serait pas vivant. » Ce sont des contrefactuels : leur antécédent est **faux** par construction (les kangourous ont une queue, Elvis est mort).",
            "Lu comme $φ → ψ$, chacun serait vrai, puisque l'antécédent est faux ; la dernière phrase le serait aussi bien que la première. Or on juge la première plausible, la deuxième douteuse et la troisième absurde. On évalue plutôt le conséquent dans les mondes **les plus proches** où l'antécédent est vrai : ceux où les kangourous n'ont pas de queue, ceux où Elvis vit encore. Au passage : $→$ n'exige **aucun lien** entre antécédent et conséquent, ce qui est son défaut général pour rendre le « si… alors » de la langue.",
          ],
        },
      ],
    },
    {
      id: "stricte",
      titre: "Pourquoi pas l'implication stricte ?",
      blocs: [
        {
          b: "p",
          t: "Le logicien **C. I. Lewis** avait précisément créé l'implication stricte pour éviter les paradoxes de l'implication matérielle (voir le chapitre « Le langage modal » de la logique modale pour sa définition et ses paradoxes). Il est naturel d'essayer $φ ⥽ ψ$, c'est-à-dire $□(φ → ψ)$, pour le contrefactuel. Elle n'est plus vraie par le seul fait que $φ$ est faux. Mais elle a deux autres défauts.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Trop forte : tous les mondes", t: "$□(φ → ψ)$ exige $ψ$ dans **tous** les mondes accessibles où $φ$ est vrai. Or « si j'avais lâché ce verre, il serait tombé » reste vrai bien qu'il existe des mondes lointains (où la gravité est supprimée) où le verre reste en l'air. Le contrefactuel ne regarde que les mondes *les plus proches*." },
            { titre: "Monotone : le renforcement passe", t: "Si $□(φ → ψ)$, alors $□(φ ∧ χ → ψ)$ : toute situation où $φ ∧ χ$ est vrai est une situation où $φ$ est vrai. Le renforcement de l'antécédent serait donc valide. Or « si on frottait l'allumette, elle s'enflammerait » n'entraîne pas « si on la frottait après l'avoir trempée dans l'eau, elle s'enflammerait »." },
            { titre: "Transitive et contraposable", t: "L'implication stricte vérifie aussi la transitivité et la contraposition, que les contrefactuels refusent (chapitre « Ce qui ne vaut plus »). Elle valide ces trois lois parce que sa « force » est fixe : elle ne dépend pas de l'antécédent." },
          ],
        },
        {
          b: "p",
          t: "On peut tenter de sauver la rigueur de l'implication stricte en changeant d'ensemble de mondes accessibles selon la phrase. C'est exactement ce que Stalnaker et Lewis font, de deux manières : au lieu d'un ensemble de mondes fixe, on considère, **pour chaque antécédent**, l'ensemble des mondes les plus proches où il est vrai. Le contrefactuel devient alors une implication stricte dont la « rigidité » **varie avec l'antécédent**. Lewis dit que c'est un conditionnel **strict variable** (*variably strict*).",
        },
        {
          b: "def",
          titre: "conditionnel strict variable",
          t: "Un conditionnel est **strict variable** quand $φ □→ ψ$ revient à dire que $φ → ψ$ est vrai dans tous les mondes d'un ensemble qui dépend de $φ$ : une nécessité dont la portée (l'ensemble des mondes parcourus) varie avec l'antécédent. Plus l'antécédent s'écarte de ce qui est le cas, plus il faut élargir l'ensemble parcouru pour atteindre des mondes où il est vrai ; mais on ne parcourt jamais tous les mondes, seulement ceux qui sont assez proches.",
        },
        {
          b: "rem",
          t: "L'idée de variabilité remonte à **Stalnaker** (1968) et à **Lewis** (1973). Des auteurs récents défendent même un conditionnel strict dont le domaine se déplace avec le contexte (voir, à propos des séquences de Sobel, le chapitre « Ce qui ne vaut plus »). Le chapitre suivant formalise la version à mondes les plus proches.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$p → q$ : l'implication matérielle",
              t: "Vraie en un monde quand $p$ y est fausse ou $q$ y est vraie. Elle ne regarde que **ce monde-ci** : si je ne lâche pas le verre, « si je le lâche, il ne tombe pas » est vraie."
            },
            {
              titre: "$p ⥽ q$ : l'implication stricte",
              t: "Vraie en un monde quand $p → q$ est vraie en **tous** les mondes accessibles. Elle regarde tous les mondes possibles, sans les classer : un seul contre-exemple, même lointain, la rend fausse. Elle est monotone."
            },
            {
              titre: "$p □→ q$ : le contrefactuel « serait »",
              t: "Vraie en un monde quand $q$ est vraie dans les mondes **les plus proches** où $p$ est vraie. Elle regarde un morceau des mondes possibles, choisi par la ressemblance avec le monde actuel : « si je lâchais le verre, il tomberait »."
            },
            {
              titre: "$p ◇→ q$ : le contrefactuel « pourrait »",
              t: "Vraie quand $q$ est vraie dans au moins un des mondes les plus proches où $p$ est vraie : c'est $¬(p □→ ¬q)$. À ne pas confondre avec $p □→ q$ (« serait »), plus fort, ni avec $◇$ (possibilité simple)."
            }
          ]
        },
        {
          b: "p",
          t: "Retiens les trois portées : $→$ regarde un monde, $⥽$ les regarde **tous** sans ordre, $□→$ regarde les **plus proches**. C'est pourquoi les contrefactuels se distinguent des deux autres par leur comportement : ils ne se renforcent pas, ne se transitent pas, ne se contraposent pas (voir « Ce qui ne vaut plus »). Pour la mise en garde sur le signe, ne lis jamais $□→$ comme « $□$ suivi de $→$ » : c'est un seul connecteur binaire."
        },
      ],
    },
    {
      id: "goodman",
      titre: "Goodman et la cotenabilité",
      blocs: [
        {
          b: "histoire",
          titre: "Le problème de Goodman (1947)",
          t: [
            "**Roderick Chisholm** (« The Contrary-to-Fact Conditional », *Mind*, 1946) puis **Nelson Goodman** (« The Problem of Counterfactual Conditionals », *Journal of Philosophy*, 1947) posent le problème en termes de **lois** et de **conditions**. Pour Goodman, « si $φ$ avait été, $ψ$ aurait été » est vrai quand on peut déduire $ψ$ de $φ$, des **lois** de la nature, et d'un ensemble $S$ de **conditions** (des faits vrais) compatibles avec $φ$.",
            "Reste à choisir $S$. Tous les faits vrais ne conviennent pas : si $φ$ est « l'allumette est frottée », le fait vrai « elle n'est pas enflammée » contredit la conclusion cherchée. Les conditions admises doivent être, selon Goodman, **cotenables** avec l'antécédent.",
          ],
        },
        {
          b: "def",
          titre: "cotenabilité",
          t: "Un fait $χ$ est **cotenable** avec l'antécédent $φ$ quand il n'est pas vrai que, si $φ$ avait été le cas, $χ$ n'aurait pas été le cas : $¬(φ □→ ¬χ)$. Autrement dit : supposer $φ$ ne suffirait pas à écarter $χ$ (un ensemble $S$ de faits est cotenable quand sa conjonction l'est). Le fait que l'allumette soit sèche est cotenable avec « on la frotte » : frotter ne la rendrait pas humide. Le fait qu'elle ne soit pas enflammée, en revanche, n'est pas cotenable : si on la frottait, elle s'enflammerait.",
        },
        {
          b: "p",
          t: "Voici le **cercle** que Goodman reconnaît : pour juger de la vérité de $φ □→ ψ$ il faut savoir quels $S$ sont cotenables avec $φ$ ; or dire qu'un fait $χ$ de $S$ est cotenable, c'est dire que $¬(φ □→ ¬χ)$, c'est-à-dire porter un jugement de même nature sur un autre contrefactuel. Il n'y a donc pas de définition non circulaire des contrefactuels par les lois et la cotenabilité. Cet échec motive la sémantique des mondes possibles : une notion globale de **similarité** remplace la sélection d'un ensemble de faits à retenir.",
        },
        {
          b: "ex",
          titre: "New York en Géorgie",
          t: "La paire suivante, discutée dès Chisholm (1946) et Goodman (1947), met à l'épreuve toute théorie par les lois et les conditions. « Si New York était en Géorgie, New York serait dans le Sud. » « Si la Géorgie incluait New York, la Géorgie ne serait pas entièrement dans le Sud. » Les deux antécédents décrivent le même état de choses, mais les phrases concluent à des choses opposées : le premier maintient la Géorgie à sa place et déplace New York, le second maintient New York à sa place et déplace la frontière de la Géorgie. Aucune règle purement logique ne dit lequel des deux faits (« New York est dans le Nord », « la Géorgie est dans le Sud ») il faut sacrifier : cela dépend du contexte.",
        },
        {
          b: "kripke",
          modele: geo1,
          formules: ["a □→ s", "a □→ g"],
          titre: "Premier contexte : on déplace New York",
          legende: "a : New York est inclus dans la Géorgie ; s : New York est dans le Sud ; g : la Géorgie est tout entière dans le Sud. Le monde le plus proche où a est vrai, w2, garde la Géorgie dans le Sud.",
        },
        {
          b: "kripke",
          modele: geo2,
          formules: ["a □→ s", "a □→ g", "a □→ ¬g"],
          titre: "Second contexte : on étire la Géorgie",
          legende: "Mêmes mondes et mêmes valeurs ; seul l'ordre des sphères change. Le monde le plus proche est maintenant w3, où la Géorgie n'est plus entièrement dans le Sud.",
        },
        {
          b: "rem",
          titre: "La réponse de Lewis",
          t: "Lewis garde l'idée que des faits sont maintenus et d'autres sacrifiés, mais il refuse de les trier par la cotenabilité, notion circulaire. Il les ordonne par une relation de **similarité globale** entre mondes, dont les critères sont fixés par le contexte et ne mentionnent pas les contrefactuels (voir le chapitre « Les mondes les plus proches »). La similarité fait alors le travail que Goodman attribuait aux conditions cotenables, sans cercle : l'ordre des mondes est donné avant les contrefactuels.",
        },
      ],
    },
    {
      id: "ramsey",
      titre: "Le test de Ramsey",
      blocs: [
        {
          b: "histoire",
          titre: "Ramsey (1929)",
          t: [
            "Dans une note de « General Propositions and Causality » (écrit en 1929, publié à titre posthume en 1931), le philosophe et mathématicien **Frank P. Ramsey** observe que, lorsque deux personnes se demandent « si $p$, alors $q$ ? » sans savoir si $p$ est vrai, elles *ajoutent hypothétiquement $p$ à leur stock de connaissances* et jugent de $q$ à partir de là. Elles ne se demandent pas si $p$ est faux ou vrai, mais ce qu'il en serait de $q$ une fois $p$ admis.",
            "Ramsey ne parle que de ce cas ouvert, où les deux interlocuteurs sont dans le doute. L'idée a été généralisée sous le nom de **test de Ramsey**.",
          ],
        },
        {
          b: "def",
          titre: "test de Ramsey",
          t: "Pour évaluer « si $φ$, alors $ψ$ » dans un état de croyance $K$ : on **révise** hypothétiquement $K$ pour y accueillir $φ$ (en retirant le moins possible de ce qu'on croit), puis on regarde si $ψ$ y figure. Le conditionnel est **acceptable** dans $K$ exactement quand la réponse est oui.",
        },
        {
          b: "p",
          t: "Si $φ$ est compatible avec $K$, la révision ne retire rien : on ajoute simplement $φ$, c'est le cas de Ramsey, celui des indicatifs. Si $φ$ contredit $K$, il faut sacrifier une partie de $K$ avant de pouvoir accueillir $φ$ ; le choix de ce qu'on sacrifie est celui de la similarité, de la cotenabilité de Goodman. Stalnaker (1968) généralise donc Ramsey ainsi : on joue le jeu de la révision *en mondes possibles*, et le monde obtenu est le monde le plus proche où l'antécédent est vrai.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Du test aux mondes", t: "Réviser l'état de croyance pour accueillir $φ$ revient à passer du monde actuel au monde (ou à l'ensemble de mondes) le plus proche où $φ$ est vrai. Le conditionnel est vrai quand $ψ$ y est vrai : c'est exactement la clause de Stalnaker et de Lewis." },
            { titre: "Des états de croyance", t: "Ramsey parle d'**états de croyance**, non de mondes. Chez **Adams** (1975) et **Edgington** (1995), le test s'applique aux probabilités : le degré de crédence en « si $φ$, $ψ$ » est la probabilité de $ψ$ *après* avoir ajouté $φ$ (voir le chapitre « Les systèmes conditionnels »)." },
            { titre: "Une difficulté connue", t: "**Gärdenfors** (1986) a montré que le test de Ramsey, joint à des principes très naturels de la révision des croyances (théorie AGM), mène à une trivialité. Voir le chapitre « Les systèmes conditionnels » pour l'énoncé exact." },
          ],
        },
        {
          b: "rem",
          t: "Le test de Ramsey n'est pas une définition de la vérité d'un conditionnel : c'est une condition d'**acceptation**. Beaucoup de ses défenseurs (Adams, Edgington) en tirent que les indicatifs n'ont pas de conditions de vérité du tout. Stalnaker et Lewis, eux, s'en servent pour *motiver* une sémantique par les mondes.",
        },
      ],
    },
    {
      id: "typologie",
      titre: "Ce qui n'est pas un conditionnel, et d'autres cas limites",
      blocs: [
        {
          b: "p",
          t: "Toutes les phrases en « si » ne sont pas des conditionnels au sens étudié ici. Avant de formaliser, il faut pouvoir les trier.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conditionnels « biscuits »", t: "« Il y a des biscuits dans le placard si tu as faim » (Austin, 1956, « Ifs and Cans »). Les biscuits y sont dans tous les cas : la proposition n'est pas conditionnée par la faim, qui conditionne seulement l'*à-propos* de l'énoncé. On ne les formalise pas comme un conditionnel." },
            { titre: "Concessifs : « même si »", t: "« Même si Jean avait été prévenu, il serait arrivé en retard » dit que le conséquent tient aussi bien avec que sans l'antécédent. En première approximation, on le rend par la conjonction de $φ □→ ψ$ et de $¬φ □→ ψ$ ; l'analyse précise de « même si » est discutée (Bennett, 1982)." },
            { titre: "Antécédent vrai", t: "Si l'antécédent est vrai, l'état de choses supposé est l'état de choses actuel : $φ □→ ψ$ revient alors à $ψ$. C'est le principe du **centrage** (chapitre « Les mondes les plus proches »). Il justifie que « s'il avait fait beau, nous serions sortis » soit vrai si et seulement s'il a fait beau et que nous sommes sortis." },
            { titre: "Antécédent impossible", t: "« Si 2 + 2 faisait 5, … » est un **contrapossible**. Dans la sémantique standard de Lewis, tout contrapossible est vrai « à vide » : il n'y a aucun monde où l'antécédent est vrai, donc rien à vérifier. Beaucoup (Nolan, 1997, entre autres) jugent cela excessif : « si Hobbes avait réussi la quadrature du cercle, les enfants malades des montagnes d'Amérique du Sud ne s'en seraient pas souciés » semble vrai, et « …s'en seraient souciés » faux (exemple de Nolan)." },
          ],
        },
        {
          b: "rem",
          titre: "Ducrot : « si » comme deux actes",
          t: [
            "Pour Oswald Ducrot (*Dire et ne pas dire*, 1972), « si $p$, $q$ » n'exprime pas d'abord une cause ou une condition. Le locuteur accomplit **deux actes** : (1) il demande d'**imaginer** $p$ ; (2) il **affirme** $q$ dans la situation imaginée. On entend une dépendance entre $p$ et $q$ parce qu'on voit mal pourquoi quelqu'un ferait précéder son affirmation d'une supposition s'il n'y avait aucun lien.",
            "Grammaticalement, « si » est une conjonction de subordination (subordonnée $p$, principale $q$) ; l'analyse de Ducrot est **pragmatique** : elle explique l'impression de lien sans l'inscrire dans les conditions de vérité.",
          ],
        },
        {
          b: "ex",
          titre: "Le « si » de pertinence : contraposée absurde",
          t: [
            "« Si tu as soif, il y a de la bière au frigo. » La contraposée, « s'il n'y a pas de bière au frigo, tu n'as pas soif », est absurde : le « si » ne donne pas une condition d'existence de la bière, mais une condition de **pertinence** de l'affirmation (c'est le cas du conditionnel « biscuit » ci-dessus).",
            "Un cas voisin en mathématiques : « si $x$ et $y$ sont strictement positifs, *ln(xy) = ln x + ln y* ». Pour *x* ≤ 0, *ln x* n'a pas de sens : la conclusion n'est alors ni vraie ni fausse, ce n'est donc pas une implication au sens strict. On préfère l'énoncé universel « pour tous *x*, *y* > 0, … ».",
          ],
        },
        {
          b: "rem",
          titre: "Conditionnelle et hypothétique : une distinction de Panis",
          t: "Dans *La démonstration dialectique*, Panis oppose la proposition **conditionnelle** (« si l'eau bout, elle s'évapore », que l'on peut affirmer catégoriquement parce qu'elle exprime une nécessité) à la proposition **hypothétique** (« supposons que *si A alors B* », faite pour voir où mène la supposition). Il rapproche, avec réserve, la distinction de celle entre modalités *de re* (la nécessité porte sur les choses) et *de dicto* (elle porte sur la proposition). Le rapprochement est discutable : les logiciens médiévaux appellent aussi « hypothétiques » les propositions composées (conditionnelle, disjonctive, conjonctive), et la distinction de Panis est d'ordre **pragmatique** (affirmée ou supposée) plutôt que logique. Les logiciens eux-mêmes ne l'ont pas toujours faite (Lambert, *Neues Organon*, 1764).",
        },
        {
          b: "p",
          t: "Il reste que, même parmi les « vrais » conditionnels, on ne s'entend pas sur la sémantique des indicatifs. Trois positions principales existent.",
        },
        {
          b: "liste",
          items: [
            "**Matérialisme** (Grice, Jackson, Lewis 1976 pour l'indicatif) : un indicatif a les conditions de vérité de $→$ ; l'impression qu'il en faut plus vient d'un effet de **conversation**. Grice (1967) invoque une maxime de quantité : si on sait que $φ$ est faux ou que $ψ$ est vrai, il serait pauvre de n'énoncer que le conditionnel. Jackson (1979) parle d'*implicature conventionnelle* : le conditionnel indique une connexion robuste entre $φ$ et $ψ$.",
            "**Stalnaker** (1968, 1975) : un indicatif est un conditionnel de même nature que le contrefactuel, avec la même fonction de sélection ; seule la contrainte change : le monde sélectionné doit rester dans l'ensemble des mondes compatibles avec ce qu'on sait, quand l'antécédent y est possible (voir le modèle de Kennedy plus haut).",
            "**Adams** (1965, 1975) et **Edgington** (1995) : un indicatif n'a pas de conditions de vérité ; il exprime un degré de croyance conditionnelle. Sa « probabilité » est *P(ψ | φ)* : la probabilité de $ψ$ sachant $φ$. Le théorème de trivialité de Lewis (1976) pèse sur toute tentative d'identifier cette probabilité à celle d'une proposition (chapitre « Les systèmes conditionnels »).",
          ],
        },
        {
          b: "p",
          t: "Deux autres éclairages complètent ce tableau. **Angelika Kratzer** (« Conditionals », 1986) soutient que « si » n'est pas un connecteur : il **restreint** le domaine d'un opérateur modal, explicite (« probablement », « nécessairement ») ou sous-entendu. Un conditionnel nu est alors un « serait » ou un « doit » dont la base modale est réduite aux mondes où l'antécédent est vrai. Cette analyse par **restricteur** rapproche les deux sortes de « si » : ils ne diffèrent que par la base modale choisie. D'autre part, **Allan Gibbard** (1981) imagine deux témoins également bien informés, mais sur des points différents, qui affirment l'un « s'il a suivi, il a gagné », l'autre « s'il a suivi, il a perdu » (cas dit de *Sly Pete*) : chacun a raison d'asserter son indicatif, sans que l'autre le contredise. Le conditionnel semble donc relatif à l'information de celui qui parle, ce qui rend douteux qu'un indicatif ait des conditions de vérité absolues.",
        },
        {
          b: "rem",
          titre: "Autres notations du conditionnel",
          t: "Dans une partie de la littérature d'intelligence artificielle (Chellas, Lamarre, Raddaoui), le conditionnel s'écrit *φ ⇒ ψ*, où *φ* est l'**antécédent** et *ψ* la **conclusion** : c'est le même opérateur que $φ □→ ψ$ de Lewis ; Stalnaker écrit *A > B*. Il ne faut confondre ce *⇒* ni avec l'implication matérielle $→$, ni avec le « implique » du métalangage.",
        },
        {
          b: "retenir",
          t: [
            "Un **indicatif** laisse l'antécédent ouvert ; un **contrefactuel** le suppose contraire aux faits. La paire d'Adams (Oswald et Kennedy) le montre : mêmes mots, valeurs différentes.",
            "La forme grammaticale est un indice, non un critère (l'arsenic d'Anderson).",
            "$→$ ne convient pas : un contrefactuel n'est pas vérifonctionnel (le verre, l'allumette) ; $⥽$ ne convient pas non plus : trop rigide, monotone, transitive, contraposable.",
            "La solution de Stalnaker et de Lewis : un conditionnel **strict variable** (le monde le plus proche où l'antécédent est vrai, ou les sphères de similarité).",
            "Goodman : lois et conditions cotenables ; cercle. Ramsey : ajouter l'antécédent à ses croyances, juger du conséquent. Les mondes les plus proches sont la généralisation sémantique des deux.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["deux-si"],
      type: "qcm",
      question: "Lequel de ces conditionnels est un contrefactuel ?",
      options: [
        { t: "« Si le courrier est arrivé, il est sur la table. »", pourquoi: "Faux : l'antécédent est tenu pour ouvert (on ne sait pas si le courrier est arrivé). C'est un indicatif." },
        { t: "« Si le courrier était arrivé, je l'aurais lu. »", juste: true, pourquoi: "Juste : on suppose le contraire de ce qu'on tient pour vrai (le courrier n'est pas arrivé) et l'on demande ce qui en serait résulté." },
        { t: "« Si tu viens, apporte du pain. »", pourquoi: "Faux : c'est un impératif conditionné par une hypothèse ouverte (« si tu viens »)." },
        { t: "« S'il pleut, la rue est mouillée. »", pourquoi: "Faux : l'antécédent est une hypothèse ouverte, indicatif." },
      ],
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["deux-si", "adams"],
      type: "vraifaux",
      affirmation: "Dans la paire d'Adams, les deux phrases (indicatif et contrefactuel) sont acceptables pour presque tout le monde.",
      juste: false,
      pourquoi: "L'indicatif (« si Oswald n'a pas tué Kennedy, quelqu'un d'autre l'a fait ») est accepté, puisque Kennedy a bel et bien été tué. Le contrefactuel (« …quelqu'un d'autre l'aurait fait ») est rejeté, sauf à croire à un complot. C'est ce contraste qui fait toute la paire.",
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["adams", "deux-si"],
      type: "monde",
      modele: kennedy,
      formule: "¬o □→ a",
      monde: "w1",
      consigne: "Lecture contrefactuelle de la paire d'Adams : « si Oswald n'avait pas tiré, un autre aurait tiré » est-il vrai au monde actuel ?",
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["adams", "deux-si"],
      type: "monde",
      modele: kennedyIndicatif,
      formule: "¬o □→ a",
      monde: "w1",
      consigne: "Lecture indicative (on écarte les mondes où Kennedy vit) : « si Oswald n'a pas tiré, un autre a tiré » est-il vrai au monde actuel ?",
    },
    {
      id: "c5",
      niveau: 1,
      notions: ["matérielle"],
      type: "vraifaux",
      affirmation: "Dans le monde actuel du modèle du verre (l'antécédent « je lâche » y est faux), les deux implications matérielles « si je lâche, il tombe » et « si je lâche, il reste en l'air » sont vraies.",
      juste: true,
      pourquoi: "Une implication matérielle à antécédent faux est vraie, quel que soit son conséquent. C'est justement l'embarras : la matérielle ne distingue pas le contrefactuel vrai du faux.",
    },
    {
      id: "c6",
      niveau: 1,
      notions: ["matérielle", "verifonct"],
      type: "monde",
      modele: verre,
      formule: "l → ¬t",
      monde: "w1",
      consigne: "Au monde actuel, l'implication matérielle « si je lâche le verre, il ne tombe pas » est-elle vraie ?",
    },
    {
      id: "c7",
      niveau: 1,
      notions: ["matérielle", "verifonct"],
      type: "monde",
      modele: verre,
      formule: "l □→ ¬t",
      monde: "w1",
      consigne: "Au même monde, le contrefactuel « si je lâchais le verre, il ne tomberait pas » est-il vrai ?",
    },
    {
      id: "c2-n01",
      niveau: 1,
      notions: [
        "trois-si"
      ],
      type: "monde",
      modele: {
        mondes: [
          "w1",
          "w2"
        ],
        relations: {
          "": []
        },
        valuation: {
          l: [
            "w2"
          ],
          t: [
            "w2"
          ]
        },
        spheres: {
          w1: [
            [
              "w1"
            ],
            [
              "w2"
            ]
          ],
          w2: [
            [
              "w2"
            ]
          ]
        }
      },
      formule: "l ◇→ ¬t",
      monde: "w1",
      consigne: "Le verre : $l$ « je lâche le verre », $t$ « il tombe ». Au monde actuel w1 je ne le lâche pas ; le monde le plus proche où je le lâche est w2, où il tombe. « Si je lâchais le verre, il pourrait ne pas tomber » est-il vrai en w1 ?"
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["verifonct"],
      type: "qcm",
      question: "Pourquoi dit-on que $□→$ n'est pas vérifonctionnel ?",
      options: [
        { t: "Parce que la valeur de $φ □→ ψ$ ne se déduit pas des seules valeurs de $φ$ et de $ψ$ au monde actuel.", juste: true, pourquoi: "Juste : deux modèles qui donnent les mêmes valeurs à $s$ et à $f$ au monde actuel peuvent diverger sur $s □→ f$." },
        { t: "Parce que $□→$ n'est jamais vrai quand $φ$ est faux.", pourquoi: "Faux : un contrefactuel à antécédent faux peut être vrai, c'est même le cas typique." },
        { t: "Parce que $□→$ est toujours faux quand $φ$ est vrai.", pourquoi: "Faux : si $φ$ est vrai, $φ □→ ψ$ a la valeur de $ψ$ (centrage)." },
        { t: "Parce qu'il ne s'applique qu'aux phrases du passé.", pourquoi: "Faux : les contrefactuels portent aussi sur le présent et l'avenir." },
      ],
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["verifonct", "matérielle"],
      type: "mondes",
      modele: frotteA,
      formule: "s □→ f",
      consigne: "Modèle A de l'allumette sèche : touche les mondes où « si on frottait l'allumette, elle s'enflammerait » est vrai.",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["verifonct", "matérielle"],
      type: "mondes",
      modele: frotteB,
      formule: "s □→ f",
      consigne: "Modèle B de l'allumette humide : touche les mondes où « si on frottait l'allumette, elle s'enflammerait » est vrai.",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["forme-sens"],
      type: "qcm",
      question: "« Si le patient avait pris de l'arsenic, il présenterait exactement les symptômes qu'il présente. » Que montre cet exemple d'Anderson ?",
      options: [
        { t: "Qu'une phrase grammaticalement contrefactuelle peut avoir le sens d'un indicatif.", juste: true, pourquoi: "Juste : le médecin ne suppose pas un monde contraire aux faits, il confirme une hypothèse à partir des symptômes constatés." },
        { t: "Que tous les contrefactuels sont faux.", pourquoi: "Faux : rien de tel dans l'exemple." },
        { t: "Qu'un indicatif ne peut jamais être au passé.", pourquoi: "Faux : « si Oswald n'a pas tué Kennedy… » est un indicatif au passé." },
        { t: "Que le conditionnel grammatical est toujours le signe d'un contrefactuel.", pourquoi: "Faux : c'est exactement ce que l'exemple réfute." },
      ],
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["forme-sens", "deux-si"],
      type: "vraifaux",
      affirmation: "Ce qui distingue un indicatif d'un contrefactuel, c'est le temps du verbe : l'imparfait suffit à rendre un conditionnel contrefactuel.",
      juste: false,
      pourquoi: "Le temps et le mode sont des indices, pas un critère. Ce qui compte est la relation de l'énonciateur à l'antécédent : ouvert (indicatif) ou supposé contre les faits (contrefactuel). Le cas de l'arsenic d'Anderson montre un contrefactuel de forme et un indicatif de sens.",
    },
    {
      id: "c13",
      niveau: 2,
      notions: ["stricte"],
      type: "qcm",
      question: "Pourquoi l'implication stricte $φ ⥽ ψ$ ne convient-elle pas pour « si $φ$ avait été, $ψ$ aurait été » ?",
      options: [
        { t: "Parce qu'elle est monotone : de $□(φ → ψ)$ on tire $□(φ ∧ χ → ψ)$, ce que les contrefactuels refusent.", juste: true, pourquoi: "Juste : le renforcement de l'antécédent serait valide pour $⥽$, alors que « si on frottait l'allumette, elle s'enflammerait » n'entraîne pas « si on la frottait mouillée, elle s'enflammerait »." },
        { t: "Parce qu'elle est vraie dès que $φ$ est faux.", pourquoi: "Faux : c'est le défaut de l'implication matérielle, que l'implication stricte corrige." },
        { t: "Parce qu'elle n'est pas définie en logique modale.", pourquoi: "Faux : $φ ⥽ ψ$ se définit par $□(φ → ψ)$." },
        { t: "Parce qu'elle ne permet pas le modus ponens.", pourquoi: "Faux : dans les systèmes où la relation d'accessibilité est réflexive (axiome T), de $□(φ → ψ)$ et $φ$ on tire $ψ$." },
      ],
    },
    {
      id: "c14",
      niveau: 2,
      notions: ["stricte"],
      type: "vraifaux",
      affirmation: "L'implication stricte est transitive et se contrapose, comme l'implication matérielle ; c'est un défaut pour modéliser les contrefactuels.",
      juste: true,
      pourquoi: "De $□(φ → ψ)$ et $□(ψ → χ)$ on tire $□(φ → χ)$ ; de $□(φ → ψ)$ on tire $□(¬ψ → ¬φ)$. Les contrefactuels, eux, n'ont ni l'une ni l'autre de ces propriétés (chapitre « Ce qui ne vaut plus »).",
    },
    {
      id: "c15",
      niveau: 2,
      notions: ["langage"],
      type: "qcm",
      question: "Comment se lit $p ◇→ q$ ?",
      options: [
        { t: "« Si $p$ avait été le cas, $q$ aurait pu l'être. »", juste: true, pourquoi: "Juste : $◇→$ est le contrefactuel « pourrait », défini par $¬(p □→ ¬q)$." },
        { t: "« Si $p$ avait été le cas, $q$ l'aurait été nécessairement. »", pourquoi: "Faux : c'est la lecture de $p □→ q$ (« serait »). Le « pourrait » est plus faible : il demande seulement que $q$ ne soit pas exclu." },
        { t: "« $p$ est possible et $q$ aussi. »", pourquoi: "Faux : $◇→$ est un connecteur binaire, non une conjonction de possibilités." },
        { t: "« $p$ implique strictement $q$. »", pourquoi: "Faux : l'implication stricte se note $⥽$." },
      ],
    },
    {
      id: "c2-n02",
      niveau: 2,
      notions: [
        "trois-si"
      ],
      type: "vraifaux",
      affirmation: "Au monde actuel du verre (je ne le lâche pas, et si je le lâchais il tomberait), $l → ¬t$ et $l □→ ¬t$ ont la même valeur de vérité.",
      juste: false,
      pourquoi: "$l → ¬t$ est vraie : son antécédent est faux en ce monde. $l □→ ¬t$ est fausse : dans le monde le plus proche où je lâche le verre, il tombe. L'implication matérielle ne regarde que le monde actuel ; le contrefactuel regarde le monde le plus proche."
    },
    {
      id: "kd1",
      niveau: 2,
      notions: ["ducrot"],
      type: "qcm",
      question: "Selon Ducrot, que fait un locuteur qui dit « si $p$, $q$ » ?",
      options: [
        { t: "Deux actes : demander d'imaginer $p$, puis affirmer $q$ dans la situation imaginée.", juste: true, pourquoi: "L'impression de dépendance vient de ce qu'on voit mal l'intérêt d'une supposition sans lien." },
        { t: "Il affirme que $p$ cause $q$.", pourquoi: "Pour Ducrot, « si » n'exprime pas d'abord une cause." },
        { t: "Il affirme $p ∧ q$.", pourquoi: "Il ne s'engage pas sur $p$." },
        { t: "Il nie $p$.", pourquoi: "Il ne dit rien de la vérité de $p$." },
      ],
    },
    {
      id: "kd5",
      niveau: 2,
      notions: ["elvis"],
      type: "qcm",
      question: "Pourquoi « si Elvis était vivant, il ne serait pas vivant » est-il vrai si on le lit comme $φ → ψ$ ?",
      options: [
        { t: "Parce que l'antécédent est faux, ce qui rend toute implication matérielle vraie.", juste: true, pourquoi: "C'est le défaut de $→$ pour les contrefactuels." },
        { t: "Parce que le conséquent est vrai.", pourquoi: "Le conséquent est faux (Elvis ne serait pas vivant dans le monde où il l'est)." },
        { t: "Parce que $φ → ψ$ exige un lien entre $φ$ et $ψ$.", pourquoi: "Au contraire, $→$ n'en exige aucun." },
        { t: "Il n'est pas vrai sous cette lecture.", pourquoi: "Il l'est : antécédent faux." },
      ],
    },
    {
      id: "kd7",
      niveau: 2,
      notions: ["notation-fleche"],
      type: "qcm",
      question: "Dans la littérature d'IA citée, que note *α ⇒ β* ?",
      options: [
        { t: "Le conditionnel, même opérateur que $□→$ de Lewis (α antécédent, β conclusion).", juste: true, pourquoi: "Stalnaker note *A > B*." },
        { t: "L'implication matérielle.", pourquoi: "Il ne faut pas la confondre avec $→$." },
        { t: "Le « implique » du métalangage.", pourquoi: "Il s'agit d'un connecteur du langage objet." },
        { t: "Un conditionnel probabiliste.", pourquoi: "Pas de probabilité en jeu." },
      ],
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["langage"],
      type: "monde",
      modele: kennedy,
      formule: "¬o □→ ¬a",
      monde: "w1",
      consigne: "Au monde actuel du modèle de Kennedy, « si Oswald n'avait pas tiré, personne d'autre n'aurait tiré » est-il vrai ?",
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["langage", "matérielle"],
      type: "monde",
      modele: kennedy,
      formule: "¬o □→ a",
      monde: "w3",
      consigne: "Au monde w3 (où un autre a tiré et Oswald non), « si Oswald n'avait pas tiré, un autre aurait tiré » est-il vrai ? Pense au centrage.",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["goodman"],
      type: "qcm",
      question: "Que veut dire qu'un fait $S$ est cotenable avec l'antécédent $φ$ chez Goodman ?",
      options: [
        { t: "Qu'il n'est pas vrai que, si $φ$ avait été le cas, $S$ n'aurait pas été le cas.", juste: true, pourquoi: "Juste : supposer $φ$ ne suffirait pas à écarter $S$ (si $χ$ est ce fait, c'est $¬(φ □→ ¬χ)$) ; on peut donc garder $S$ parmi les conditions auxquelles on applique les lois." },
        { t: "Que $S$ et $φ$ sont logiquement équivalents.", pourquoi: "Faux : ils peuvent être sans rapport logique (l'allumette est sèche, on la frotte)." },
        { t: "Que $S$ est une loi de la nature.", pourquoi: "Faux : les lois sont une autre composante de la définition ; $S$ est un fait particulier." },
        { t: "Que $S$ est vrai dans tous les mondes.", pourquoi: "Faux : $S$ est un fait contingent." },
      ],
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["goodman"],
      type: "vraifaux",
      affirmation: "La définition de Goodman par les lois et les conditions cotenables est circulaire : dire d'un fait qu'il est cotenable revient à juger d'un contrefactuel.",
      juste: true,
      pourquoi: "« $S$ est cotenable avec $φ$ » signifie, pour un fait $χ$, $¬(φ □→ ¬χ)$, un jugement de même nature que celui qu'on voulait définir. Ce cercle est l'une des motivations de la sémantique de la similarité.",
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["goodman"],
      type: "monde",
      modele: geo1,
      formule: "a □→ g",
      monde: "w1",
      consigne: "Premier contexte : si New York était inclus dans la Géorgie, la Géorgie serait-elle tout entière dans le Sud ?",
    },
    {
      id: "c21",
      niveau: 3,
      notions: ["goodman"],
      type: "monde",
      modele: geo2,
      formule: "a □→ g",
      monde: "w1",
      consigne: "Second contexte, mêmes mondes et mêmes faits, sphères dans un autre ordre : la même phrase est-elle encore vraie ?",
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["ramsey"],
      type: "qcm",
      question: "Qu'énonce le test de Ramsey ?",
      options: [
        { t: "Pour évaluer « si $φ$, $ψ$ », on ajoute $φ$ hypothétiquement à ses croyances (en retirant le moins possible) et on regarde si $ψ$ y figure.", juste: true, pourquoi: "Juste : c'est la formulation générale, due à Ramsey (1929) pour le cas ouvert, étendue ensuite par la révision des croyances." },
        { t: "Un conditionnel est vrai si et seulement si l'antécédent est faux.", pourquoi: "Faux : c'est la caricature de l'implication matérielle." },
        { t: "Un conditionnel est vrai si le conséquent est vrai.", pourquoi: "Faux : le test ne se contente pas de la valeur du conséquent." },
        { t: "Un conditionnel est vrai dans tous les mondes accessibles.", pourquoi: "Faux : c'est l'implication stricte." },
      ],
    },
    {
      id: "c23",
      niveau: 3,
      notions: ["ramsey", "indicatif-debat"],
      type: "vraifaux",
      affirmation: "Dans le test de Ramsey, si l'antécédent est compatible avec les croyances, la révision se réduit à une simple addition : rien n'est retiré.",
      juste: true,
      pourquoi: "C'est le cas ouvert que traitait Ramsey, celui des indicatifs. Quand l'antécédent contredit ce qu'on croit, il faut en plus choisir ce qu'on retire, et c'est là qu'interviennent la similarité (Stalnaker, Lewis) ou la cotenabilité (Goodman).",
    },
    {
      id: "c24",
      niveau: 3,
      notions: ["typologie"],
      type: "qcm",
      question: "« Il y a des biscuits dans le placard si tu as faim. » Cette phrase est :",
      options: [
        { t: "Un conditionnel « biscuit » : les biscuits sont là dans tous les cas, l'antécédent conditionne l'à-propos de l'énoncé.", juste: true, pourquoi: "Juste : c'est l'exemple d'Austin (1956). On ne le formalise pas par $φ → ψ$ ni par $□→$." },
        { t: "Un contrefactuel, parce qu'il est conditionnel.", pourquoi: "Faux : le verbe est à l'indicatif présent et l'antécédent est ouvert." },
        { t: "Un indicatif dont la vérité dépend de la faim.", pourquoi: "Faux : la présence des biscuits ne dépend pas de la faim." },
        { t: "Un contrapossible.", pourquoi: "Faux : l'antécédent n'est pas impossible." },
      ],
    },
    {
      id: "c2-n03",
      niveau: 3,
      notions: [
        "trois-si"
      ],
      type: "qcm",
      question: "Parmi $p → q$, $p ⥽ q$ et $p □→ q$, laquelle regarde les mondes les plus proches où $p$ est vraie ?",
      options: [
        {
          t: "$p □→ q$ seule.",
          juste: true,
          pourquoi: "Le contrefactuel sélectionne les mondes les plus proches où $p$ est vraie ; $→$ ne regarde que le monde courant, $⥽$ tous les mondes accessibles sans les classer."
        },
        {
          t: "$p ⥽ q$ seule.",
          pourquoi: "L'implication stricte regarde tous les mondes accessibles, quel que soit leur éloignement."
        },
        {
          t: "$p → q$ seule.",
          pourquoi: "L'implication matérielle ne regarde que le monde courant."
        },
        {
          t: "Les trois, car ce sont trois lectures du même « si… alors ».",
          pourquoi: "Ce sont trois connecteurs de portées différentes, qui n'ont pas les mêmes lois (renforcement, transitivité, contraposition)."
        }
      ]
    },
    {
      id: "kd2",
      niveau: 3,
      notions: ["ducrot"],
      type: "vraifaux",
      affirmation: "La contraposée de « si tu as soif, il y a de la bière au frigo » (« s'il n'y a pas de bière, tu n'as pas soif ») est une conséquence acceptable.",
      juste: false,
      pourquoi: "Le « si » donne une condition de pertinence de l'affirmation, non une condition d'existence de la bière : la contraposée est absurde.",
    },
    {
      id: "kd3",
      niveau: 3,
      notions: ["hypothetique"],
      type: "qcm",
      question: "Dans la distinction de Panis, que dit-on d'une proposition « hypothétique » ?",
      options: [
        { t: "C'est une supposition faite pour voir où elle mène : « supposons que si A alors B ».", juste: true, pourquoi: "Elle s'oppose à la conditionnelle, qu'on peut affirmer catégoriquement." },
        { t: "C'est une conditionnelle qui exprime une nécessité, affirmée sans supposition.", pourquoi: "C'est la conditionnelle, non l'hypothétique." },
        { t: "C'est une disjonction.", pourquoi: "Les médiévaux emploient aussi « hypothétique » pour les composées, mais ce n'est pas la distinction de Panis." },
        { t: "C'est un contrefactuel.", pourquoi: "Il s'agit d'un acte (supposer), non d'un type de conditionnel." },
      ],
    },
    {
      id: "kd6",
      niveau: 3,
      notions: ["elvis"],
      type: "vraifaux",
      affirmation: "On évalue « si les kangourous n'avaient pas de queue, ils tomberaient » en regardant les mondes les plus proches où ils n'ont pas de queue.",
      juste: true,
      pourquoi: "C'est la lecture par similarité de Stalnaker et Lewis.",
    },
    {
      id: "kd8",
      niveau: 3,
      notions: ["notation-fleche"],
      type: "vraifaux",
      affirmation: "Le > de Stalnaker et le $□→$ de Lewis sont deux notations pour la même sorte de conditionnel, mais deux sémantiques différentes.",
      juste: true,
      pourquoi: "Même rôle syntaxique ; sémantiques distinctes (monde le plus proche contre sphères).",
    },
    {
      id: "c25",
      niveau: 4,
      notions: ["typologie", "langage"],
      type: "vraifaux",
      affirmation: "Dans la sémantique de Lewis, un contrefactuel à antécédent vrai a la valeur de son conséquent.",
      juste: true,
      pourquoi: "Si l'antécédent est vrai au monde actuel, la plus petite sphère le contenant est la sphère centrale {w} (monde seul au centre, par centrage). Le conditionnel est vrai si et seulement si le conséquent est vrai en $w$.",
    },
    {
      id: "c26",
      niveau: 4,
      notions: ["typologie"],
      type: "qcm",
      question: "Que dit la sémantique standard de Lewis d'un contrapossible (« si 2 + 2 faisait 5, la Lune serait en fromage ») ?",
      options: [
        { t: "Il est vrai à vide : il n'y a aucun monde où l'antécédent est vrai, donc rien à vérifier.", juste: true, pourquoi: "Juste : c'est le sens de la clause « aucune sphère ne contient de monde-φ ». Plusieurs auteurs (Nolan, 1997) jugent cela excessif." },
        { t: "Il est toujours faux.", pourquoi: "Faux : c'est la valeur de $φ ◇→ ψ$ dans ce cas, non de $φ □→ ψ$." },
        { t: "Il n'a pas de valeur de vérité.", pourquoi: "Faux : la sémantique standard lui donne une valeur." },
        { t: "Sa valeur dépend de la couleur de la Lune.", pourquoi: "Faux : aucun monde ne rend l'antécédent vrai." },
      ],
    },
    {
      id: "c27",
      niveau: 4,
      notions: ["indicatif-debat"],
      type: "qcm",
      question: "Quelle théorie des indicatifs attribue à « si $φ$, $ψ$ » une probabilité égale à *P(ψ | φ)*, sans lui donner de conditions de vérité ?",
      options: [
        { t: "Celle d'Adams (et d'Edgington).", juste: true, pourquoi: "Juste : pour eux, un indicatif exprime une croyance conditionnelle, non une proposition." },
        { t: "Celle de Grice et de Jackson.", pourquoi: "Faux : eux gardent les conditions de vérité de l'implication matérielle et expliquent le reste par la conversation." },
        { t: "Celle de Stalnaker.", pourquoi: "Faux : Stalnaker donne des conditions de vérité (fonction de sélection)." },
        { t: "Celle de Goodman.", pourquoi: "Faux : Goodman traite des contrefactuels par les lois et la cotenabilité." },
      ],
    },
    {
      id: "c28",
      niveau: 4,
      notions: ["indicatif-debat", "deux-si"],
      type: "qcm",
      question: "Dans le modèle de Kennedy, qu'est-ce qui change entre la lecture contrefactuelle et la lecture indicative de $¬o □→ a$ ?",
      options: [
        { t: "Seules les sphères du monde actuel : on y écarte le monde où personne n'a tiré.", juste: true, pourquoi: "Juste : mêmes mondes, mêmes valeurs. L'indicatif se limite aux mondes compatibles avec ce qu'on sait (Kennedy a été tué)." },
        { t: "Les valeurs de $o$ et $a$ aux mondes.", pourquoi: "Faux : les deux modèles ont la même valuation." },
        { t: "Le connecteur, qui devient $→$.", pourquoi: "Faux : on garde $□→$ dans les deux modèles." },
        { t: "Le monde actuel.", pourquoi: "Faux : c'est $w1$ dans les deux cas." },
      ],
    },
    {
      id: "kd4",
      niveau: 4,
      notions: ["hypothetique"],
      type: "vraifaux",
      affirmation: "La distinction de Panis coïncide exactement avec la distinction modale *de re* / *de dicto*.",
      juste: false,
      pourquoi: "Le rapprochement est fait « sous toute réserve » : la distinction est pragmatique (affirmée ou supposée), et les médiévaux emploient « hypothétique » aussi pour les propositions composées.",
    },
    {
      id: "c29",
      niveau: 5,
      notions: ["indicatif-debat", "typologie"],
      type: "vraifaux",
      affirmation: "Lewis (1976) soutient que les indicatifs ont les conditions de vérité de l'implication matérielle, tout en jugeant que leur assertabilité suit la probabilité conditionnelle.",
      juste: true,
      pourquoi: "C'est la position de Lewis dans « Probabilities of Conditionals and Conditional Probabilities » : un indicatif est vrai exactement quand $φ → ψ$ l'est, mais on l'asserte à la mesure de *P(ψ | φ)*, qui diffère de la probabilité de la matérielle. Jackson (1979) défend la même combinaison.",
    },
    {
      id: "c30",
      niveau: 5,
      notions: ["stricte", "goodman"],
      type: "qcm",
      question: "Qu'est-ce qu'un conditionnel « strict variable » (variably strict) ?",
      options: [
        { t: "Un conditionnel qui parcourt, pour chaque antécédent, l'ensemble des mondes les plus proches où il est vrai : la portée de la « modalité » varie avec l'antécédent.", juste: true, pourquoi: "Juste : c'est la lecture que Lewis donne de $□→$." },
        { t: "Un conditionnel dont la table de vérité change selon la saison.", pourquoi: "Faux : rien à voir avec les tables ; il s'agit de la portée de la quantification sur les mondes." },
        { t: "Un conditionnel qui est tantôt matériel, tantôt strict, selon la valeur de l'antécédent.", pourquoi: "Faux : la variation porte sur l'ensemble des mondes parcourus." },
        { t: "Un conditionnel qui n'est jamais strict.", pourquoi: "Faux : à antécédent fixé, c'est bien une quantification universelle sur certains mondes." },
      ],
    },
    {
      id: "c31",
      niveau: 5,
      notions: ["indicatif-debat"],
      type: "qcm",
      question: "Que soutient l'analyse par restricteur de Kratzer (1986) à propos de « si » ?",
      options: [
        { t: "« Si » n'est pas un connecteur binaire : il restreint le domaine d'un opérateur modal, explicite ou sous-entendu.", juste: true, pourquoi: "Juste : un conditionnel nu contient un opérateur modal silencieux dont la base est réduite aux mondes où l'antécédent est vrai." },
        { t: "« Si » exprime toujours l'implication matérielle.", pourquoi: "Faux : c'est la thèse de Grice, de Jackson et de Lewis (1976) pour les indicatifs." },
        { t: "« Si » n'a jamais de conditions de vérité.", pourquoi: "Faux : c'est la thèse d'Adams et d'Edgington pour les indicatifs." },
        { t: "« Si » désigne toujours le monde le plus proche où l'antécédent est vrai.", pourquoi: "Faux : c'est la clause de Stalnaker, qui traite « si » comme un connecteur." },
      ],
    },
    {
      id: "c32",
      niveau: 5,
      notions: ["goodman"],
      type: "vraifaux",
      affirmation: "Chez Goodman, un fait est cotenable avec l'antécédent quand il est vrai : tout fait vrai peut donc entrer dans les conditions dont on déduit le conséquent.",
      juste: false,
      pourquoi: "Un fait vrai peut contredire ce que l'antécédent entraînerait : « l'allumette n'est pas enflammée » est vrai, mais n'est pas cotenable avec « on la frotte », puisque, si on la frottait, elle s'enflammerait. La cotenabilité demande $¬(φ □→ ¬χ)$ pour le fait $χ$ en cause, non sa simple vérité.",
    },
  ],
};
