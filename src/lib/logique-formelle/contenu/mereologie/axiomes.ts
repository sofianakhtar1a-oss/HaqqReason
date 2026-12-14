import type { Chapitre, StructureSaisie } from "../types";

/** « x chevauche y » en n'employant que P (la variable liée est w). */
const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
/** « x est une partie propre de y ». */
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

const R = "∀x P(x, x)";
const A = "∀x∀y(P(x, y) ∧ P(y, x) → x = y)";
const T = "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))";
const WSP = `∀x∀y(${Pp("x", "y")} → ∃z(P(z, y) ∧ ¬${O("z", "x")}))`;
const SSP = `∀x∀y(¬P(x, y) → ∃z(P(z, x) ∧ ¬${O("z", "y")}))`;
const PPP = `∀x∀y((∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} → ${Pp("z", "y")})) → P(x, y))`;
const EXT = `∀x∀y((∃z ${Pp("z", "x")} ∧ ∀z(${Pp("z", "x")} ↔ ${Pp("z", "y")})) → x = y)`;

/** Deux éléments, l'un partie propre de l'autre : un modèle de M qui n'est pas un modèle de MM. */
const chaine: StructureSaisie = {
  domaine: ["1", "2"],
  constantes: { a: "1", b: "2" },
  predicats: { P: [["1", "1"], ["2", "2"], ["1", "2"]] },
};

/** Quatre éléments : a et b disjoints, c et d ont les mêmes parties propres a, b. */
const jumeaux: StructureSaisie = {
  domaine: ["1", "2", "3", "4"],
  constantes: { a: "1", b: "2", c: "3", d: "4" },
  predicats: { P: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["1", "3"], ["2", "3"], ["1", "4"], ["2", "4"]] },
};

/** Trois éléments : deux atomes et leur réunion. */
const trois: StructureSaisie = {
  domaine: ["1", "2", "3"],
  constantes: { a: "1", b: "2", c: "3" },
  predicats: { P: [["1", "1"], ["2", "2"], ["3", "3"], ["1", "3"], ["2", "3"]] },
};

/** Sept éléments : les parties non vides de {a, b, c}, ordonnées par inclusion. */
const sous = ["a", "b", "c", "ab", "ac", "bc", "abc"];
const sept: StructureSaisie = {
  domaine: sous,
  predicats: {
    P: sous.flatMap((x) => sous.filter((y) => [...x].every((l) => y.includes(l))).map((y) => [x, y])),
  },
};

/** Deux touts qui se chevauchent par a et b, sans produit : un modèle d'EM où SA6 est faux. */
const deuxTouts: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5", "6"],
  constantes: { a: "1", b: "2", c: "3", d: "4", gauche: "5", droit: "6" },
  predicats: {
    P: [
      ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"],
      ["1", "5"], ["2", "5"], ["3", "5"],
      ["1", "6"], ["2", "6"], ["4", "6"],
    ],
  },
};
const SA6 = `∀x∀y(${O("x", "y")} → ∃z∀w(P(w, z) ↔ (P(w, x) ∧ P(w, y))))`;

export const axiomes: Chapitre = {
  id: "axiomes",
  titre: "Les systèmes méréologiques",
  resume:
    "L'ordre partiel M, la supplémentation faible (MM) et forte (EM), l'extensionnalité, leurs preuves d'indépendance par des modèles finis, la hiérarchie des systèmes, et les contre-exemples à l'extensionnalité (la statue et l'argile).",
  notions: [
    { id: "ordre", nom: "M : réflexivité, antisymétrie, transitivité" },
    { id: "pp-primitive", nom: "M écrit avec la partie propre comme primitive" },
    { id: "wsp", nom: "La supplémentation faible (WSP) et le système MM" },
    { id: "ssp", nom: "La supplémentation forte (SSP) et le système EM" },
    { id: "ppp", nom: "Le principe des parties propres (PPP)" },
    { id: "ext", nom: "L'extensionnalité" },
    { id: "independance", nom: "Preuves d'indépendance par des modèles finis" },
    { id: "hierarchie", nom: "La hiérarchie M, MM, EM, CEM, GEM" },
    { id: "contre", nom: "Contre-exemples et remises en cause des axiomes" },
    { id: "classique-ext", nom: "Méréologie classique et extensionnelle ; variantes non classiques et non extensionnelles" },
    { id: "echelle", nom: "Les axiomes d'existence de Simons : produit, limites supérieures, sommes (SA6 à SA22)" },
    {
      "id": "signes-theorie",
      "nom": "⊢ et ⊬ : théorème d'un système, et ce qu'il ne démontre pas"
    },
  ],
  sections: [
    {
      id: "ordre",
      titre: "M : la partie est un ordre partiel",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a défini $Pp$, $O$ et $D$ à partir de $P$ ; il n'a rien supposé sur $P$ sauf quand c'était dit. Une **théorie méréologique** est une liste d'**axiomes** : des phrases qu'on pose comme vraies au départ, écrites avec le seul signe propre $P$ (en termes savants, une théorie du premier ordre avec identité dont le seul symbole non logique est $P$). Tout ce qui se déduit des axiomes est un **théorème** de la théorie. Les systèmes qu'on étudie sont emboîtés : chacun ajoute un axiome au précédent. Les notations $Pp$, $O$ et $D$ restent des abréviations (voir le chapitre « La relation de partie »).",
        },
        {
          b: "def",
          titre: "le système M (méréologie de base)",
          t: [
            "**M** est la théorie dont les axiomes sont les trois suivants :",
            "(**réflexivité**) $∀x P(x, x)$ : « toute chose est une partie d'elle-même » ; (**antisymétrie**) $∀x∀y(P(x, y) ∧ P(y, x) → x = y)$ : « si deux choses sont parties l'une de l'autre, ce sont la même chose » ; (**transitivité**) $∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))$ : « une partie d'une partie est une partie du tout », comme le pouce, partie de la main, est partie du bras.",
            "Autrement dit : $P$ est un **ordre partiel** (voir « Premières propriétés », au chapitre précédent). Tout ce que l'on a démontré sur $Pp$, $O$ et $D$ au chapitre précédent vaut dans M.",
          ],
        },
        {
          b: "rem",
          t: "Ce sont les axiomes que la plupart des auteurs acceptent. Les trois propriétés se discutent pourtant (voir la dernière section : transitivité, antisymétrie), mais M est le plancher commun de la hiérarchie qui suit.",
        },
        {
          b: "rem",
          titre: "le sens même du mot « partie »",
          t: "Peter Simons voit dans l'asymétrie et la transitivité de la partie propre le sens même du mot « partie » : celui qui les refuse, dit-il, n'a pas compris ce que « partie » veut dire (*Parts*, 1987, p. 20). Cela explique que les débats portent presque toujours sur les axiomes suivants (la supplémentation, l'extensionnalité, la somme) et très peu sur M.",
        },
        {
          b: "h",
          t: "La même théorie avec la partie propre comme primitive",
        },
        {
          b: "thm",
          nom: "M avec $Pp$ primitive",
          t: [
            "Soit une relation $Pp$ **irréflexive** ($∀x ¬Pp(x, x)$) et **transitive**. Alors elle est asymétrique, et la relation $P$ définie par « $Pp(x, y) ∨ x = y$ » est un ordre partiel. Réciproquement, si $P$ est un ordre partiel, la relation définie par $P(x, y) ∧ ¬P(y, x)$ est irréflexive et transitive, et on retrouve $P$ comme « $Pp(x, y) ∨ x = y$ ». Les deux axiomatisations (celle de Simons, avec asymétrie et transitivité de $Pp$, et celle-ci) sont donc équivalentes.",
          ],
          preuve: [
            "Asymétrie : $Pp(x, y)$ et $Pp(y, x)$ donneraient, par transitivité, $Pp(x, x)$. Réflexivité de $P$ : $x = x$. Antisymétrie : si $P(x, y)$, $P(y, x)$ et $x ≠ y$, on aurait $Pp(x, y)$ et $Pp(y, x)$, ce qui est exclu. Transitivité : si $P(x, y)$ et $P(y, z)$, on regarde les cas ; si l'un est une égalité, c'est immédiat ; sinon $Pp(x, y)$ et $Pp(y, z)$ donnent $Pp(x, z)$.",
            "Réciproquement, l'irréflexivité et la transitivité de la partie propre définie par $P ∧ ¬P(y, x)$ sont celles du chapitre précédent. Enfin, si $P(x, y)$ et $x ≠ y$, alors $¬P(y, x)$ (antisymétrie), c'est-à-dire $Pp(x, y)$.",
          ],
        },
        {
          b: "rem",
          t: "Dans la suite on garde $P$ comme primitive, pour que chaque axiome soit une formule écrite sans autre abréviation que $Pp$, $O$ et $D$.",
        },
      ],
    },
    {
      id: "supplementation",
      titre: "La supplémentation",
      blocs: [
        {
          b: "p",
          t: "Dans M, il existe des choses bizarres : un objet qui a une seule partie propre. Dans le premier modèle ci-dessous, $b$ est un tout qui n'a qu'une seule partie propre, $a$. Or une partie propre ne peut pas, semble-t-il, épuiser le tout : s'il y a une partie propre, il y a un **reste**. C'est l'idée de la supplémentation : une partie propre doit être « supplémentée » par une autre.",
        },
        {
          b: "structure",
          titre: "Un modèle de M où un tout n'a qu'une partie propre",
          structure: chaine,
          legende: "$a$ est partie propre de $b$. Les trois axiomes de M sont vrais, mais $b$ n'a aucune partie disjointe de $a$ : on ne voit pas ce qui fait de $b$ un tout plus grand que $a$.",
        },
        {
          b: "def",
          titre: "supplémentation faible (WSP)",
          t: [
            "**Supplémentation faible** : $∀x∀y(Pp(x, y) → ∃z(P(z, y) ∧ D(z, x)))$ — si $x$ est une partie propre de $y$, alors $y$ a une partie disjointe de $x$.",
            "Exemple : le moteur est une partie propre de la voiture ; la voiture a donc une autre partie, une roue par exemple, qui n'a rien de commun avec le moteur. Un tout ne se réduit jamais à une seule de ses parties propres.",
            "**MM** (méréologie minimale) est la théorie M + WSP.",
          ],
        },
        {
          b: "def",
          titre: "supplémentation forte (SSP)",
          t: [
            "**Supplémentation forte** : $∀x∀y(¬P(x, y) → ∃z(P(z, x) ∧ D(z, y)))$ — si $x$ n'est pas une partie de $y$, alors $x$ a une partie disjointe de $y$.",
            "**EM** (méréologie extensionnelle) est la théorie M + SSP. On lit la formule ainsi : si $x$ « dépasse » $y$, ce dépassement est une partie de $x$ qui n'a rien de commun avec $y$. Exemple : le bras n'est pas une partie de la main ; il a en effet une partie, le coude, qui n'a rien de commun avec la main.",
          ],
        },
        {
          b: "evaluateur-po",
          structure: jumeaux,
          formules: [R, A, T, WSP, SSP, EXT],
          legende: "Quatre éléments : $a$ et $b$ sont des atomes ; $c$ et $d$ ont $a$ et $b$ pour seules parties propres. Les trois axiomes de M et WSP sont vrais ; SSP est faux (prends $x = c$, $y = d$ : $c$ n'est pas une partie de $d$, mais tout ce qui est partie de $c$ chevauche $d$) ; l'extensionnalité aussi.",
        },
        {
          b: "thm",
          nom: "SSP entraîne WSP",
          t: "Dans M, la supplémentation forte entraîne la supplémentation faible. La réciproque est fausse.",
          preuve: "Supposons $Pp(x, y)$, donc $P(x, y)$ et $¬P(y, x)$. SSP appliquée à $y$ et $x$ donne une partie $z$ de $y$ disjointe de $x$ : c'est la conclusion de WSP. Contre-exemple pour la réciproque : le modèle à quatre éléments ci-dessus satisfait WSP mais non SSP.",
        },
        {
          b: "def",
          titre: "principe des parties propres (PPP)",
          t: "**Principe des parties propres** (Simons) : $∀x∀y((∃z Pp(z, x) ∧ ∀z(Pp(z, x) → Pp(z, y))) → P(x, y))$ — si $x$ a au moins une partie propre et que chacune de ses parties propres est aussi partie propre de $y$, alors $x$ est une partie de $y$. Exemple : si toutes les parties propres d'une table (son plateau, ses pieds, leurs vis…) sont des parties propres du mobilier de la pièce, la table elle-même est une partie de ce mobilier. La clause « au moins une partie propre » écarte les atomes, qui n'en ont aucune.",
        },
        {
          b: "thm",
          nom: "Les trois principes de supplémentation",
          t: [
            "Dans M : (1) SSP entraîne PPP ; (2) PPP n'entraîne pas WSP ; (3) WSP n'entraîne pas PPP. En particulier ni PPP ni WSP n'entraîne SSP.",
          ],
          preuve: [
            "(1) Supposons que $x$ a une partie propre et que toutes ses parties propres sont des parties propres de $y$, et $¬P(x, y)$. SSP donne une partie $z$ de $x$ disjointe de $y$. Si $z ≠ x$, $z$ est une partie propre de $x$, donc de $y$, donc elle chevauche $y$ : contradiction. Si $z = x$, soit $w$ une partie propre de $x$ : elle est partie de $y$, donc $x$ chevauche $y$ (par $w$) : contradiction.",
            "(2) Le modèle à deux éléments (une chaîne $a ≤ b$) vérifie PPP — $b$ est la seule chose dont la seule partie propre $a$ est une partie propre — mais pas WSP. (3) Le modèle à quatre éléments vérifie WSP, mais pas PPP : $c$ a les mêmes parties propres que $d$ sans en être une partie.",
          ],
        },
        {
          b: "evaluateur-po",
          structure: chaine,
          formules: [R, A, T, WSP, PPP, SSP],
          legende: "La chaîne à deux éléments : M est vrai, WSP faux, PPP vrai ($b$ est la seule chose qui ait une partie propre, et $a$ est partie propre de $b$), SSP faux.",
        },
        {
          b: "evaluateur-po",
          structure: trois,
          formules: [R, A, T, WSP, PPP, SSP, EXT],
          legende: "Deux atomes $a$, $b$ et leur réunion $c$ : un modèle d'EM (donc de tout ce qui précède).",
        },
        {
          b: "retenir",
          t: [
            "M = ordre partiel ; MM = M + WSP ; EM = M + SSP.",
            "SSP ⇒ WSP et SSP ⇒ PPP, mais WSP et PPP sont indépendants l'un de l'autre et plus faibles que SSP.",
            "Un modèle de M peut avoir un objet à une seule partie propre ; WSP l'interdit (un objet composé a au moins deux parties propres disjointes).",
          ],
        },
      ],
    },
    {
      id: "extensionnalite",
      titre: "L'extensionnalité",
      blocs: [
        {
          b: "p",
          t: "En théorie des ensembles, deux ensembles qui ont les mêmes éléments sont identiques. L'analogue méréologique : deux choses qui ont les mêmes parties sont identiques. Mais attention à la formulation.",
        },
        {
          b: "piege",
          titre: "des parties, ou des parties propres ?",
          t: "« Deux choses qui ont les mêmes parties **sont identiques** » est un théorème de M : si $∀z(P(z, x) ↔ P(z, y))$, alors $P(x, y)$ (prendre $z = x$) et $P(y, x)$, donc $x = y$ par antisymétrie. Il ne dit rien d'intéressant. Le principe fort parle des parties **propres**, et ne vaut que pour les choses **composées** : si on disait « mêmes parties propres, donc identiques » sans restriction, deux atomes distincts (qui n'ont ni l'un ni l'autre de partie propre) seraient identiques.",
        },
        {
          b: "def",
          titre: "extensionnalité des parties propres",
          t: "$∀x∀y((∃z Pp(z, x) ∧ ∀z(Pp(z, x) ↔ Pp(z, y))) → x = y)$ : deux choses qui ont les mêmes parties propres, et au moins une, sont identiques. On peut aussi dire : pas deux touts distincts faits des mêmes morceaux.",
        },
        {
          b: "thm",
          nom: "SSP entraîne l'extensionnalité",
          t: [
            "Dans EM, deux choses composées qui ont les mêmes parties propres sont identiques. Plus généralement, dans M, SSP est équivalent à : $P(x, y) ⇔ ∀z(P(z, x) → O(z, y))$.",
          ],
          preuve: [
            "Si $x$ et $y$ ont les mêmes parties propres, et $x$ en a une, PPP (conséquence de SSP) donne $P(x, y)$ ; l'inverse est symétrique ($y$ a aussi une partie propre) ; par antisymétrie $x = y$.",
            "Pour l'équivalence : si $P(x, y)$, toute partie $z$ de $x$ est une partie de $y$, donc chevauche $y$. Réciproquement, si $¬P(x, y)$, SSP donne une partie $z$ de $x$ disjointe de $y$, ce qui contredit « toute partie de $x$ chevauche $y$ ». Dans l'autre sens, la contraposée de « $∀z(P(z, x) → O(z, y))$ implique $P(x, y)$ » est exactement SSP.",
          ],
        },
        {
          b: "rem",
          t: "Dans M, et même dans MM, l'extensionnalité peut échouer : dans le modèle à quatre éléments, $c$ et $d$ ont les mêmes parties propres $a$ et $b$ sans être identiques. C'est la raison d'être de SSP : elle rend l'identité d'un tout **déterminée par ses parties**.",
        },
        {
          b: "p",
          t: "On le dit parfois d'une autre manière : dans EM, **un tout n'est rien de plus que ses parties** ; le tout ne contient pas de supplément qui ne serait pas dans une de ses parties. C'est une thèse à la fois technique (c'est ce que SSP démontre) et philosophique (contestée, voir plus bas).",
        },
        {
          b: "rem",
          titre: "le principe nominaliste de Goodman",
          t: "Cette thèse est le pendant du principe nominaliste de Goodman (1951) : il n'y a pas de distinction d'entité sans différence de contenu. Deux choses qui n'ont rien de plus ni de moins l'une que l'autre dans leurs parties ne font qu'une seule chose. C'est aussi pourquoi les nominalistes (Leśniewski, Goodman) aimaient la méréologie.",
        },
      ],
    },
    {
      id: "hierarchie",
      titre: "La hiérarchie des systèmes",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "M", t: "Ordre partiel. Rien de plus." },
            { titre: "MM", t: "M + supplémentation faible : tout objet composé a au moins deux parties propres disjointes." },
            { titre: "EM", t: "M + supplémentation forte : l'identité est déterminée par les parties. Modèles : des structures ordonnées par inclusion de supports (voir plus bas)." },
            { titre: "CEM et GEM", t: "EM + des axiomes d'existence : des sommes (binaires, ou de toute pluralité). Elles font l'objet du chapitre suivant ; le sigle CEM (méréologie extensionnelle classique) est employé avec des sens un peu différents selon les auteurs." },
          ],
        },
        {
          b: "def",
          titre: "méréologie classique, méréologie extensionnelle",
          t: [
            "Une méréologie est dite **classique** quand elle est atemporelle (« $x$ est une partie de $y$ » est vrai ou faux tout court, sans date) et non modale (elle ne distingue pas ce qui est nécessairement partie de ce qui ne l'est qu'en fait). Elle est dite **extensionnelle** quand elle possède un principe d'extensionnalité (SSP) et un principe de somme générale. La méréologie extensionnelle classique de Simons (CEM) a ces quatre traits : atemporelle, non modale, extensionnelle, avec somme générale.",
            "On sait développer des méréologies **non classiques**, temporelles ou modales (Whitehead 1916 ; Simons 1987, p. 175-187 ; Bittner et Donnelly 2006 et 2009 ; Hovda 2013), et des méréologies **non extensionnelles** (Cotnoir 2010, qui lève l'antisymétrie ; Cotnoir et Bacon 2012, qui lève la bonne fondation).",
          ],
        },
        {
          "b": "rem",
          "titre": "⊢ et ⊬ : « se démontre » et « ne se démontre pas »",
          "t": "*M ⊢ φ* se lit « φ est un théorème de M » : on la démontre à partir des axiomes de M par les règles de la logique du premier ordre. *M ⊬ φ* est sa négation : φ n'est pas un théorème de M. Pour l'établir, on exhibe un **modèle** de M où φ est fausse (voir les modèles à deux et quatre éléments ci-dessous). Ce ⊢ relie une théorie à une formule ; il ne faut pas le confondre avec le connecteur → ni avec le ⊆ des ensembles."
        },
        {
          b: "p",
          t: "Chaque système est **strictement** plus fort que le précédent : les modèles à deux et à quatre éléments montrent que M ⊬ WSP et MM ⊬ SSP. Ils aident à voir ce que chaque axiome dit, et à vérifier qu'aucun n'est inutile : c'est une **preuve d'indépendance par un modèle**.",
        },
        {
          b: "p",
          t: "Pour garder les pieds sur terre, voici un modèle d'EM un peu plus gros : les parties non vides de l'ensemble de trois atomes *a, b, c*, ordonnées par l'inclusion. Il a sept éléments.",
        },
        {
          b: "structure",
          titre: "Un modèle d'EM à sept éléments",
          structure: sept,
          legende: "Chaque élément est repéré par ses atomes : $ab$ est « la réunion de $a$ et de $b$ ». $P$ est l'inclusion. Les trois atomes sont $a$, $b$, $c$ ; $abc$ est le tout.",
        },
        {
          b: "evaluateur-po",
          structure: sept,
          formules: [R, A, T, WSP, SSP, EXT],
          legende: "SSP est vrai : si un ensemble d'atomes n'est pas contenu dans un autre, un de ses atomes est en dehors du second. Tous les axiomes précédents sont donc vrais.",
        },
        {
          b: "rem",
          t: "Dans un modèle fini d'EM à $n$ atomes, chaque élément est repéré par l'ensemble des atomes qu'il contient (SSP assure que deux éléments ayant les mêmes atomes sont égaux), donc il y a **au plus** 2ⁿ − 1 éléments (autant que de parties non vides) ; la suite précise quand on atteint ce nombre.",
        },
      ],
    },
    {
      id: "echelle",
      titre: "Les axiomes d'existence de Simons : de SA6 à SA22",
      blocs: [
        {
          b: "p",
          t: "EM dit ce que sont les parties d'une chose, non qu'il existe des objets nouveaux. Simons le complète par une **échelle d'axiomes d'existence** (numérotés SA6 à SA22), qui affirment l'existence de produits, de bornes supérieures et de sommes, de plus en plus forte. Les notions mises en jeu (fusion, plus petite borne supérieure, produit) sont étudiées au chapitre « Sommes et fusions » ; on les énonce ici comme axiomes. Une **limite supérieure** (ou borne supérieure) de $x$ et de $y$ est un objet dont $x$ et $y$ sont tous deux parties.",
        },
        {
          b: "h",
          t: "Le produit : SA6",
        },
        {
          b: "p",
          t: "EM n'impose pas que deux choses qui se chevauchent aient un produit, c'est-à-dire une partie commune maximale. Contre-modèle : quatre atomes $a$, $b$, $c$, $d$ et deux touts, *gauche* dont les parties propres sont $a$, $b$, $c$, et *droit* dont les parties propres sont $a$, $b$, $d$. Les deux se chevauchent (ils ont $a$ et $b$ en commun), mais il n'existe aucun objet dont les parties soient exactement $a$ et $b$. Pourtant SSP est vrai : par exemple $c$ n'est pas partie de *droit*, et $c$ est disjoint de *droit* ; $d$ n'est pas partie de *gauche* et lui est disjoint.",
        },
        {
          b: "structure",
          structure: deuxTouts,
          titre: "Un modèle d'EM sans produit",
          legende: "$a$ et $b$ sont communs aux deux touts, $c$ est propre à *gauche*, $d$ à *droit*. Il n'y a aucun objet dont les parties soient seulement $a$ et $b$.",
        },
        {
          b: "evaluateur-po",
          structure: deuxTouts,
          formules: [
            "∃w(P(w, gauche) ∧ P(w, droit))",
            "∃z∀w(P(w, z) ↔ (P(w, gauche) ∧ P(w, droit)))",
            SSP,
            SA6,
          ],
          legende: "Les deux touts se chevauchent (vrai) mais n'ont pas de produit (faux) ; SSP est vrai dans cette structure ; l'axiome SA6, lui, est faux.",
        },
        {
          b: "def",
          titre: "SA6 : existence du produit",
          t: "On ajoute alors l'axiome SA6 : $∀x∀y(O(x, y) → ∃z∀w(P(w, z) ↔ (P(w, x) ∧ P(w, y))))$. Si deux objets se chevauchent, il existe un objet dont les parties sont exactement les parties communes à $x$ et à $y$ : leur **produit**.",
        },
        {
          b: "h",
          t: "Limite supérieure, plus petite limite supérieure, somme",
        },
        {
          b: "p",
          t: "Une **plus petite limite supérieure** de $x$ et de $y$ est une limite supérieure $z$ qui est partie de toute autre limite supérieure : $P(x, z) ∧ P(y, z) ∧ ∀v(P(x, v) ∧ P(y, v) → P(z, v))$. Dans un ordre partiel, elle est unique quand elle existe (par l'antisymétrie). Mais elle n'est pas toujours une **somme** (une fusion de $x$ et de $y$, où rien d'étranger n'entre) : voir la structure à quatre éléments du chapitre « Sommes et fusions ». Chaque exigence existe sous deux formes, une **conditionnelle** (pour deux objets qui se chevauchent), une **inconditionnelle** (pour deux objets quelconques).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Limite supérieure : SA7 et SA12", t: "SA7 (conditionnelle) : $∀x∀y(O(x, y) → ∃z(P(x, z) ∧ P(y, z)))$ : deux objets qui se chevauchent sont tous deux parties d'un même objet. SA12 (inconditionnelle) : $∀x∀y∃z(P(x, z) ∧ P(y, z))$ : deux objets quelconques ont une limite supérieure. SA12 est forte ; avec l'existence de l'Univers (SA16 ci-dessous), elle est automatique, puisque tout objet est partie de l'Univers." },
            { titre: "Plus petite limite supérieure : SA8 et SA13", t: "SA8 : deux objets qui se chevauchent ont une unique plus petite limite supérieure : $∀x∀y(O(x, y) → ∃!z(P(x, z) ∧ P(y, z) ∧ ∀v(P(x, v) ∧ P(y, v) → P(z, v))))$. SA13 : la même chose pour deux objets quelconques. La plus petite limite supérieure est une « somme faible »." },
            { titre: "Somme : SA9 et SA14", t: "SA9 : deux objets qui se chevauchent ont exactement une somme : $∀x∀y(O(x, y) → ∃!z(P(x, z) ∧ P(y, z) ∧ ∀v(P(v, z) → (O(v, x) ∨ O(v, y)))))$. Un marteau est la somme de son manche et de sa tête. SA14, le **principe de somme binaire** (BSP), l'étend à deux objets quelconques, même sans rapport : mon ordinateur et mon chat forment une somme, un objet qui n'a pour parties que ce qui est partie de l'ordinateur ou du chat." },
            { titre: "Un simple point commun suffit : SA10 et SA11", t: "SA10 : deux objets qui ont une limite supérieure ont une unique plus petite limite supérieure. SA11 : deux objets qui ont une limite supérieure ont une unique somme. Être contenus dans un même tout devient ainsi une condition suffisante pour pouvoir être additionnés." },
            { titre: "SA15 : ce qui distingue une somme", t: "Si $z$ chevauche la plus petite limite supérieure de $x$ et de $y$, alors $z$ chevauche $x$ ou chevauche $y$ : $∀x∀y∀z∀u((P(x, u) ∧ P(y, u) ∧ ∀v(P(x, v) ∧ P(y, v) → P(u, v)) ∧ O(z, u)) → (O(z, x) ∨ O(z, y)))$. C'est la propriété qui sépare une somme (rien d'étranger n'y entre) d'une simple plus petite limite supérieure." },
            { titre: "SA16 : l'Univers", t: "$∃x∀y P(y, x)$ : il existe un objet dont tous les objets sont parties, l'**Univers** $U$. Il ne résulte pas des axiomes de limite précédents, qui supposent chaque fois quelque chose de donné." },
          ],
        },
        {
          b: "h",
          t: "De deux objets à une condition F : SA17 à SA22",
        },
        {
          b: "p",
          t: "Pour une condition $F$ quelconque, on veut que les objets qui la satisfont aient une **plus petite limite supérieure générale** et une **somme générale**, sous une hypothèse sur $F$. Simons envisage trois hypothèses différentes. Dans chacune, on suppose qu'il y a au moins un objet qui satisfait $F$. La conclusion « plus petite limite supérieure générale » s'écrit $∃!z(∀x(F(x) → P(x, z)) ∧ ∀v(∀x(F(x) → P(x, v)) → P(z, v)))$ ; la conclusion « somme générale » s'écrit $∃!z(∀x(F(x) → P(x, z)) ∧ ∀v(P(v, z) → ∃x(F(x) ∧ O(v, x))))$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première condition : SA17 et SA18", t: "Tous les objets qui satisfont $F$ se chevauchent **deux à deux** : $∃xF(x) ∧ ∀x∀y(F(x) ∧ F(y) → O(x, y))$. Alors $F$ a une plus petite limite supérieure générale (SA17) et une somme générale (SA18)." },
            { titre: "Deuxième condition : SA19 et SA20", t: "Il n'est pas nécessaire que deux objets $F$ se chevauchent : il suffit qu'ils soient reliés par une chaîne de chevauchements (ils se chevauchent, ou bien chacun chevauche un objet qui chevauche le suivant, et ainsi de suite). On note $x$ o* $y$ ce lien. Si tous les objets $F$ sont reliés deux à deux de cette façon, $F$ a une plus petite limite supérieure générale (SA19) et une somme générale (SA20). Exemple : les parcelles d'un cadastre où chaque parcelle empiète sur sa voisine, sans que deux parcelles éloignées se chevauchent." },
            { titre: "Troisième condition : SA21 et SA22", t: "Les objets $F$ ont une **limite supérieure** (il y a un objet dont ils sont tous parties). Alors ils ont une unique plus petite limite supérieure générale (SA21) et une unique somme générale (SA22). Si l'Univers existe (SA16), cette hypothèse est toujours remplie (tout objet est partie de l'Univers) : SA22 devient alors le principe de somme générale pour toute condition non vide." },
          ],
        },
        {
          b: "rem",
          t: "Pour le **produit général** (celui des objets qui satisfont $F$), l'hypothèse qu'il faut est une autre : que les objets $F$ aient une partie commune (voir « Sommes et fusions »). Il ne suffit pas qu'ils se chevauchent deux à deux : trois disques qui se recouvrent deux à deux peuvent n'avoir aucune zone commune aux trois.",
        },
        {
          b: "retenir",
          t: [
            "SA6 : le produit ; SA7 à SA9 : limite supérieure, plus petite limite supérieure, somme, pour deux objets qui se chevauchent ; SA12 à SA14 : les mêmes pour deux objets quelconques (SA14 est le principe de somme binaire) ; SA10, SA11 : un point commun suffit ; SA15 : ce qui fait d'une limite une somme ; SA16 : l'Univers.",
            "SA17 à SA22 : les mêmes exigences pour une condition $F$, sous trois hypothèses différentes (chevauchement deux à deux, chaîne de chevauchements, existence d'une limite supérieure).",
            "Chaque version inconditionnelle entraîne la version conditionnelle correspondante ; aucune des deux ne se déduit d'EM.",
          ],
        },
      ],
    },
    {
      id: "contre",
      titre: "Les contre-exemples à l'extensionnalité",
      blocs: [
        {
          b: "p",
          t: "L'extensionnalité est la thèse la plus contestée : on cite des paires d'objets qui semblent avoir les mêmes parties sans être identiques. Ce sont des arguments **métaphysiques** : aucun n'est une contradiction logique. Les cartes qui suivent exposent chacun, avec la réponse type.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La statue et l'argile", t: "Une statue est façonnée dans un bloc d'argile. Elles occupent le même lieu et ont les mêmes atomes, mais le bloc existait avant la statue et lui survivra si on l'écrase. Les réponses (monisme, pluralisme, parties temporelles) sont étudiées dans le dernier chapitre." },
            { titre: "La maison et le tas de briques", t: "Les mêmes briques, démontées en tas ou assemblées en maison : mêmes parties matérielles, mais pas le même objet. Réponse : l'agencement compte comme une partie de plus, ou bien le tas et la maison ne sont pas les mêmes touts." },
            { titre: "Les isomères", t: "L'éthanol et l'éther diméthylique ont les mêmes atomes en même nombre (C₂H₆O) mais des molécules différentes. Même diagnostic : c'est la **structure** qui compte." },
            { titre: "Le tout et sa forme", t: "Si la forme (la structure) d'un objet est comptée parmi ses parties, comme chez les partisans des composants formels (Koslicki), deux objets de même matière peuvent différer par leur partie formelle : l'objection se déplace. Mais la plupart des méréologues refusent de compter la structure comme une partie, et le tout n'est plus alors une simple somme de matière." },
            { titre: "Un tout à une seule partie propre : Brentano", t: "Un tout peut-il n'avoir qu'une seule partie propre ? Brentano le pense (*Kategorienlehre*, 1933). Pour lui, la substance est une partie propre de l'accident : Socrate (la substance) est une partie propre de Socrate assis (le tout formé de la substance et de son accident), et rien ne vient s'ajouter à Socrate pour former Socrate assis. Si c'est vrai, la supplémentation faible est fausse (voir le modèle à deux éléments plus haut). Réponse habituelle : le rapport de la substance à l'accident n'est pas purement méréologique ; la supplémentation reste donc valable pour les parties au sens de la méréologie." },
          ],
        },
        {
          b: "p",
          t: "Deux autres axiomes sont discutés. La **transitivité** : « la main de Jean est partie de Jean, Jean est partie de l'orchestre, mais la main n'est pas partie de l'orchestre » (exemple dans l'esprit de Cruse, 1979). La réponse habituelle est que « partie » est ici ambigu (Jean est *membre* de l'orchestre, non partie de lui au sens d'un corps) : voir le début du chapitre « La relation de partie ». Et l'**antisymétrie** : des méréologies non antisymétriques (Cotnoir) permettent à deux objets distincts d'être parties l'un de l'autre.",
        },
        {
          b: "rem",
          t: "Ces objections ont conduit à étudier des systèmes sans extensionnalité (M, MM, et des théories à parties temporelles ou à composants formels, présentées dans le dernier chapitre) : la hiérarchie du chapitre est un moyen de savoir **jusqu'où** on peut s'accorder.",
        },
        {
          b: "piege",
          titre: "ce qu'un modèle prouve, et ce qu'il ne prouve pas",
          t: "Montrer que MM n'entraîne pas SSP en exhibant un modèle à quatre éléments est une démonstration, au sens strict. Dire que la statue réfute SSP n'en est pas une : c'est un argument qui suppose que l'on décrit la situation avec $P$, et qu'on lit « mêmes parties » comme dans le modèle. La logique prouve ce que les axiomes impliquent ; elle ne dit pas lesquels sont vrais du monde.",
        },
      ],
    },
  ],
  exercices: [
    { id: "a01", niveau: 1, notions: ["ordre"], type: "vraifaux", affirmation: "M est la théorie qui dit seulement que la relation de partie est un ordre partiel : réflexive, antisymétrique et transitive.", juste: true, pourquoi: "Ce sont exactement les trois axiomes de M." },
    { id: "a02", niveau: 1, notions: ["ordre"], type: "modele", structure: chaine, formule: A, consigne: "La relation de la chaîne $a ≤ b$ est-elle antisymétrique ?" },
    { id: "a36", niveau: 1, notions: ["wsp"], type: "qcm", question: "Le moteur est une partie propre de la voiture. Que garantit la supplémentation faible ?", options: [
      { t: "La voiture a une autre partie, qui n'a rien de commun avec le moteur.", juste: true, pourquoi: "Si $x$ est une partie propre de $y$, alors $y$ a une partie disjointe de $x$ : une roue, par exemple." },
      { t: "Le moteur a une partie qui n'est pas dans la voiture.", pourquoi: "C'est impossible : toute partie du moteur est une partie de la voiture (transitivité)." },
      { t: "La voiture est une partie du moteur.", pourquoi: "C'est faux : la partie propre va dans un seul sens (asymétrie)." },
      { t: "Le moteur n'a aucune partie.", pourquoi: "La supplémentation ne dit rien des parties du moteur." },
    ] },
    { id: "a37", niveau: 2, notions: ["ssp"], type: "qcm", question: "Le bras n'est pas une partie de la main. Que garantit la supplémentation forte ?", options: [
      { t: "Le bras a une partie qui n'a rien de commun avec la main, le coude par exemple.", juste: true, pourquoi: "Si $x$ n'est pas une partie de $y$, alors $x$ a une partie disjointe de $y$ : c'est ce « dépassement » qui fait que $x$ n'est pas contenu dans $y$." },
      { t: "La main a une partie qui n'a rien de commun avec le bras.", pourquoi: "C'est faux ici : toute partie de la main est une partie du bras. SSP part de la chose qui n'est pas contenue, ici le bras." },
      { t: "La main et le bras sont disjoints.", pourquoi: "Ils se chevauchent : la main est une partie du bras." },
      { t: "Le bras est un atome.", pourquoi: "Le bras a de nombreuses parties." },
    ] },
    { id: "a03", niveau: 1, notions: ["wsp"], type: "modele", structure: chaine, formule: WSP, consigne: "Cette chaîne à deux éléments satisfait-elle la supplémentation faible ?" },
    { id: "a04", niveau: 2, notions: ["wsp", "independance"], type: "contremodele", vraies: [R, A, T], fausses: [WSP], consigne: "Construis un modèle de M qui n'est pas un modèle de MM : tu montres que WSP est indépendant de M." },
    { id: "a05", niveau: 2, notions: ["ordre", "pp-primitive"], type: "vraifaux", affirmation: "Si la relation $Pp$ est irréflexive et transitive, alors elle est asymétrique.", juste: true, pourquoi: "Si $Pp(x, y)$ et $Pp(y, x)$, la transitivité donne $Pp(x, x)$, ce que l'irréflexivité interdit." },
    { id: "a08", niveau: 2, notions: ["ordre"], type: "qcm", question: "Lequel de ces axiomes n'appartient **pas** à M ?", options: [
      { t: "La supplémentation faible", juste: true, pourquoi: "Elle définit MM, non M." },
      { t: "La réflexivité de $P$", pourquoi: "C'est un des trois axiomes de M." },
      { t: "L'antisymétrie de $P$", pourquoi: "C'est un des trois axiomes de M." },
      { t: "La transitivité de $P$", pourquoi: "C'est un des trois axiomes de M." },
    ] },
    { id: "a09", niveau: 2, notions: ["wsp"], type: "formaliser", phrase: "Si a est une partie propre de b, alors b a une partie qui n'a aucune partie commune avec a.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: `${Pp("a", "b")} → ∃z(P(z, b) ∧ ¬∃w(P(w, z) ∧ P(w, a)))` },
    { id: "a12", niveau: 2, notions: ["wsp", "independance"], type: "modele", structure: jumeaux, formule: WSP },
    { id: "a15", niveau: 2, notions: ["ssp", "wsp"], type: "vraifaux", affirmation: "Dans M, la supplémentation forte entraîne la supplémentation faible.", juste: true, pourquoi: "Si $x$ est une partie propre de $y$, alors $y$ n'est pas une partie de $x$ ; SSP appliquée à $y$ et $x$ donne une partie de $y$ disjointe de $x$." },
    { id: "a21", niveau: 2, notions: ["ext"], type: "formaliser", phrase: "Deux choses qui ont les mêmes parties sont identiques.", dictionnaire: { P: "x est une partie de y" }, attendue: "∀x∀y(∀z(P(z, x) ↔ P(z, y)) → x = y)" },
    { id: "a29", niveau: 2, notions: ["contre"], type: "qcm", question: "Quel argument est le plus souvent opposé à l'extensionnalité ?", options: [
      { t: "La statue et le bloc d'argile : mêmes parties, mais le bloc existait avant la statue.", juste: true, pourquoi: "C'est le contre-exemple classique." },
      { t: "Le paradoxe de Russell.", pourquoi: "Il concerne les ensembles, non la partie." },
      { t: "La densité des nombres réels.", pourquoi: "Aucun rapport avec la supplémentation." },
      { t: "L'axiome du choix.", pourquoi: "Aucun rapport direct avec l'extensionnalité méréologique." },
    ] },
    { id: "a32", niveau: 2, notions: ["contre", "ordre"], type: "vraifaux", affirmation: "L'exemple de la main de Jean, de Jean et de l'orchestre est une objection contre la transitivité de la partie.", juste: true, pourquoi: "La main est partie de Jean, Jean est partie de l'orchestre, et pourtant la main ne semble pas être partie de l'orchestre ; on répond que le mot « partie » change de sens d'un cas à l'autre." },
    { id: "a33", niveau: 2, notions: ["hierarchie"], type: "qcm", question: "Quelle suite d'inclusions décrit les systèmes (du plus faible au plus fort) ?", options: [
      { t: "M, MM, EM (puis GEM)", juste: true, pourquoi: "Chaque système ajoute un axiome au précédent." },
      { t: "EM, MM, M", pourquoi: "C'est l'ordre inverse." },
      { t: "MM, M, EM", pourquoi: "M est le plus faible." },
      { t: "M, EM, MM", pourquoi: "MM est strictement plus faible qu'EM." },
    ] },
    { id: "ax03", niveau: 2, notions: ["echelle"], type: "vraifaux", affirmation: "Chaque version inconditionnelle (SA12, SA13, SA14) entraîne la version conditionnelle correspondante (SA7, SA8, SA9).", juste: true, pourquoi: "La conclusion est la même ; l'inconditionnelle l'affirme pour deux objets quelconques, donc en particulier pour deux objets qui se chevauchent." },
    { id: "ax11", niveau: 2, notions: ["classique-ext"], type: "qcm", question: "Quels sont les quatre traits de la méréologie extensionnelle classique (CEM) de Simons ?", options: [
      { t: "Atemporelle, non modale, avec extensionnalité, avec somme générale.", juste: true, pourquoi: "Les deux premiers la rendent classique, les deux derniers extensionnelle." },
      { t: "Temporelle, modale, avec extensionnalité, avec somme générale.", pourquoi: "Une méréologie temporelle ou modale est non classique." },
      { t: "Atemporelle, non modale, sans extensionnalité, sans somme.", pourquoi: "Elle ne serait pas extensionnelle." },
      { t: "Atemporelle, modale, avec antisymétrie, avec atomes.", pourquoi: "Ce ne sont pas les quatre traits." },
    ] },
    { id: "ax14", niveau: 2, notions: ["ext"], type: "qcm", question: "Que dit le principe nominaliste de Goodman (1951), pendant de l'extensionnalité ?", options: [
      { t: "Pas de distinction d'entité sans différence de contenu.", juste: true, pourquoi: "Deux choses qui n'ont ni plus ni moins l'une que l'autre dans leurs parties ne font qu'une." },
      { t: "Toute chose a un atome pour partie.", pourquoi: "C'est l'atomisme." },
      { t: "Tout ensemble a un élément.", pourquoi: "Cela relève de la théorie des ensembles." },
      { t: "La partie est transitive.", pourquoi: "C'est un axiome de M, non ce principe." },
    ] },
    { id: "ax15", niveau: 2, notions: ["ordre"], type: "vraifaux", affirmation: "Pour Simons, qui refuse l'asymétrie et la transitivité de la partie propre n'a pas compris le sens du mot « partie ».", juste: true, pourquoi: "Ces deux axiomes, dit-il, font le sens même du mot (*Parts*, 1987, p. 20). Les débats portent donc plutôt sur la supplémentation, l'extensionnalité et la somme." },
    {
      "id": "sg1",
      "niveau": 3,
      "notions": [
        "signes-theorie"
      ],
      "type": "vraifaux",
      "affirmation": "M ⊬ WSP signifie que WSP est faux dans tous les modèles de M.",
      "juste": false,
      "pourquoi": "M ⊬ WSP signifie seulement qu'on ne démontre pas WSP à partir de M, c'est-à-dire qu'il y a au moins un modèle de M où WSP est faux. WSP peut très bien être vrai dans d'autres modèles de M."
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-theorie"
      ],
      "type": "qcm",
      "question": "Comment établit-on qu'un axiome n'est pas un théorème d'une théorie (T ⊬ φ) ?",
      "options": [
        {
          "t": "En exhibant un modèle de T où φ est fausse",
          "juste": true,
          "pourquoi": "Un tel modèle montre que φ ne suit pas de T : la correction du calcul interdit de la démontrer."
        },
        {
          "t": "En ne trouvant aucune preuve de φ pendant une heure",
          "pourquoi": "L'absence de preuve trouvée n'est pas une preuve d'absence."
        },
        {
          "t": "En démontrant φ → ⊥ à partir de T",
          "pourquoi": "Ce serait démontrer ¬φ, ce qui est plus fort ; ¬φ peut aussi être non démontrable."
        },
        {
          "t": "En montrant que φ est vraie dans tous les modèles de T",
          "pourquoi": "Alors φ serait un théorème (par complétude)."
        }
      ]
    },
    { id: "a06", niveau: 3, notions: ["pp-primitive"], type: "validite", premisses: [R, A, T], conclusion: "∀x∀y(P(x, y) ∧ x ≠ y → ¬P(y, x))", consigne: "Dans un ordre partiel, une partie distincte de son tout n'est-elle jamais en même temps un tout pour lui ?" },
    { id: "a07", niveau: 3, notions: ["ordre", "pp-primitive"], type: "validite", premisses: [R, T], conclusion: "∀x∀y(P(x, y) ∧ x ≠ y → ¬P(y, x))", consigne: "Sans l'antisymétrie, la même conclusion vaut-elle ? Sinon, construis un contre-modèle." },
    { id: "a10", niveau: 3, notions: ["ssp"], type: "formaliser", phrase: "Si une chose n'est pas une partie d'une autre, elle a une partie disjointe de cette autre.", dictionnaire: { P: "x est une partie de y" }, attendue: SSP },
    { id: "a11", niveau: 3, notions: ["ssp", "wsp"], type: "modele", structure: jumeaux, formule: SSP, consigne: "Les éléments $c$ et $d$ ont les mêmes parties propres $a$ et $b$. La supplémentation forte est-elle vraie dans cette structure ?" },
    { id: "a13", niveau: 3, notions: ["ssp", "independance"], type: "qcm", question: "Le modèle à quatre éléments (deux atomes $a$, $b$ et deux choses $c$, $d$ qui ont toutes deux $a$ et $b$ pour seules parties propres) montre que…", options: [
      { t: "MM n'entraîne pas EM : WSP y est vraie, SSP fausse.", juste: true, pourquoi: "Aucune partie de $c$ n'est disjointe de $d$, donc SSP échoue pour $c$ et $d$ alors que WSP est vérifiée." },
      { t: "M entraîne MM.", pourquoi: "C'est le modèle à deux éléments (chaîne) qui réfute cette implication." },
      { t: "EM n'est pas cohérente.", pourquoi: "EM a des modèles (par exemple le modèle à trois éléments)." },
      { t: "L'antisymétrie est inutile.", pourquoi: "Le modèle vérifie l'antisymétrie ; il ne dit rien sur son indépendance." },
    ] },
    { id: "a14", niveau: 3, notions: ["ssp"], type: "modele", structure: sept, formule: SSP, consigne: "Dans le modèle des sept parties non vides de {a, b, c}, la supplémentation forte est-elle vraie ?" },
    { id: "a17", niveau: 3, notions: ["ppp"], type: "modele", structure: chaine, formule: PPP, consigne: "Le principe des parties propres est-il vrai dans la chaîne à deux éléments ?" },
    { id: "a22", niveau: 3, notions: ["ext", "ordre"], type: "vraifaux", affirmation: "« Deux choses qui ont exactement les mêmes parties (impropres comprises) sont identiques » est déjà un théorème de M.", juste: true, pourquoi: "Si $x$ et $y$ ont les mêmes parties, $x$ est partie de $y$ et inversement (réflexivité) ; l'antisymétrie donne $x = y$." },
    { id: "a23", niveau: 3, notions: ["ext"], type: "qcm", question: "Pourquoi l'extensionnalité forte parle-t-elle de parties **propres** et d'objets **composés** ?", options: [
      { t: "Sinon deux atomes distincts, sans partie propre, seraient identifiés.", juste: true, pourquoi: "Ils ont tous deux zéro partie propre : « mêmes parties propres » serait vrai, et l'identité fausse." },
      { t: "Parce qu'il n'y a pas d'atomes en méréologie.", pourquoi: "Rien n'interdit les atomes : c'est justement le sujet du chapitre « Atomes »." },
      { t: "Parce que la réflexivité rend l'énoncé faux.", pourquoi: "La réflexivité ne fait pas échouer l'énoncé avec « parties propres »." },
      { t: "Parce que l'énoncé avec les parties est faux dans M.", pourquoi: "Il est un théorème de M : c'est l'antisymétrie." },
    ] },
    { id: "a24", niveau: 3, notions: ["ext", "independance"], type: "modele", structure: jumeaux, formule: EXT, consigne: "Les choses $c$ et $d$ ont les mêmes parties propres et ne sont pas identiques. L'extensionnalité des parties propres est-elle vraie dans cette structure ?" },
    { id: "a27", niveau: 3, notions: ["wsp"], type: "nombre", question: "Combien d'éléments au minimum a un modèle de MM dans lequel une chose a une partie propre ?", reponse: 3, pourquoi: "Si $x$ est une partie propre de $y$, WSP donne $z ≤ y$ disjointe de $x$ : $z ≠ x$, et $z ≠ y$ car $y$ chevauche $x$. Trois éléments : $x$, $z$, $y$ ; le modèle à trois éléments (deux atomes et leur réunion) convient." },
    { id: "a28", niveau: 3, notions: ["hierarchie", "ext"], type: "nombre", question: "Au plus combien d'éléments a un modèle fini d'EM à 3 atomes ?", reponse: 7, pourquoi: "Chaque élément est repéré par l'ensemble non vide des atomes qu'il contient ; il y a 2³ − 1 = 7 tels ensembles, et le modèle des sept parties non vides atteint ce maximum." },
    { id: "a30", niveau: 3, notions: ["contre"], type: "qcm", question: "Dans le cas de la maison et du tas de briques, quel diagnostic est usuel ?", options: [
      { t: "C'est l'agencement des briques, et non seulement leur liste, qui fait l'objet : il faut en tenir compte comme d'une partie de plus ou refuser l'extensionnalité.", juste: true, pourquoi: "C'est la réponse « structure »." },
      { t: "La maison n'existe pas.", pourquoi: "Ce serait le nihilisme, qui n'est pas la réponse à ce cas." },
      { t: "Les briques ne sont pas des parties.", pourquoi: "Elles le sont, de la maison comme du tas." },
      { t: "La relation de partie n'est pas transitive.", pourquoi: "Aucun rapport." },
    ] },
    { id: "a31", niveau: 3, notions: ["contre"], type: "vraifaux", affirmation: "Si on compte la forme d'un objet parmi ses parties, la maison et le tas de mêmes briques ne sont plus un contre-exemple à l'extensionnalité.", juste: true, pourquoi: "La maison a une partie de plus que le tas (sa forme, son agencement) : ils n'ont plus les mêmes parties. Le prix est de refuser que le tout soit une simple somme de matière, ce que la plupart des méréologues refusent de payer." },
    { id: "a34", niveau: 3, notions: ["independance", "ordre"], type: "contremodele", vraies: [R, A, T], fausses: ["∀x∀y(P(x, y) ∨ P(y, x))"], consigne: "Construis un ordre partiel qui n'est pas total : deux choses ne sont comparables ni dans un sens ni dans l'autre." },
    { id: "ax01", niveau: 3, notions: ["echelle"], type: "modele", structure: deuxTouts, formule: SA6, consigne: "L'axiome SA6 (deux objets qui se chevauchent ont un produit) est-il vrai dans cette structure ?" },
    { id: "ax02", niveau: 3, notions: ["echelle", "ssp"], type: "modele", structure: deuxTouts, formule: SSP, consigne: "La supplémentation forte est-elle vraie dans cette structure ?" },
    { id: "ax04", niveau: 3, notions: ["echelle"], type: "qcm", question: "Que dit le principe de somme binaire (BSP, SA14) ?", options: [
      { t: "Deux objets quelconques, même sans rapport, ont une somme.", juste: true, pourquoi: "Mon ordinateur et mon chat forment une somme." },
      { t: "Deux objets qui se chevauchent ont une somme.", pourquoi: "C'est la version conditionnelle, SA9." },
      { t: "Il existe un objet dont tous les objets sont parties.", pourquoi: "C'est SA16, l'existence de l'Univers." },
      { t: "Deux objets quelconques ont un produit.", pourquoi: "Faux dès qu'ils sont disjoints : il n'y a pas de zéro." },
    ] },
    { id: "ax05", niveau: 3, notions: ["echelle"], type: "vraifaux", affirmation: "Si l'Univers existe (SA16), alors deux objets quelconques ont une limite supérieure (SA12).", juste: true, pourquoi: "Tout objet est partie de l'Univers : celui-ci est une limite supérieure de $x$ et de $y$." },
    { id: "ax09", niveau: 3, notions: ["contre"], type: "qcm", question: "Quel axiome l'objection de Brentano (la substance est partie propre de l'accident) met-elle en cause ?", options: [
      { t: "La supplémentation faible : un tout n'a ici qu'une seule partie propre.", juste: true, pourquoi: "Socrate est la seule partie propre de Socrate assis ; WSP exigerait une seconde partie propre disjointe de la première." },
      { t: "La réflexivité de la partie.", pourquoi: "Elle n'est pas en cause." },
      { t: "La transitivité de la partie.", pourquoi: "Ce n'est pas l'objet de l'exemple." },
      { t: "L'existence de l'Univers.", pourquoi: "Rien à voir." },
    ] },
    { id: "ax10", niveau: 3, notions: ["contre"], type: "vraifaux", affirmation: "La réponse habituelle à l'objection de Brentano est que la substance et l'accident ne forment pas un tout au sens purement méréologique.", juste: true, pourquoi: "La supplémentation reste alors valable pour les parties au sens de la méréologie." },
    { id: "ax12", niveau: 3, notions: ["classique-ext"], type: "vraifaux", affirmation: "Une méréologie qui date la relation de partie (« $x$ est partie de $y$ à l'instant $t$ ») est classique.", juste: false, pourquoi: "Une méréologie classique est atemporelle ; datée, elle est temporelle, donc non classique." },
    { id: "ax13", niveau: 3, notions: ["classique-ext"], type: "qcm", question: "Quelle propriété la méréologie non extensionnelle de Cotnoir (2010) abandonne-t-elle ?", options: [
      { t: "L'antisymétrie de la partie.", juste: true, pourquoi: "Deux objets distincts peuvent alors être parties l'un de l'autre." },
      { t: "La réflexivité.", pourquoi: "Elle est conservée." },
      { t: "La bonne fondation.", pourquoi: "C'est ce que lèvent Cotnoir et Bacon (2012)." },
      { t: "La supplémentation faible seule.", pourquoi: "Ce n'est pas l'objet de cet article." },
    ] },
    { id: "a16", niveau: 4, notions: ["ssp", "wsp", "independance"], type: "vraifaux", affirmation: "Si une structure vérifie M et WSP, alors elle vérifie SSP.", juste: false, pourquoi: "Le modèle à quatre éléments ($a$, $b$ atomes ; $c$ et $d$ qui ont tous deux pour parties propres $a$ et $b$) vérifie M et WSP, mais pas SSP." },
    { id: "a18", niveau: 4, notions: ["ppp", "wsp", "independance"], type: "contremodele", vraies: [R, A, T, PPP], fausses: [WSP], consigne: "Construis un modèle de M où PPP est vrai mais WSP est faux : tu montres que PPP n'entraîne pas WSP." },
    { id: "a19", niveau: 4, notions: ["ppp", "ssp"], type: "vraifaux", affirmation: "Dans M, la supplémentation forte entraîne le principe des parties propres.", juste: true, pourquoi: "Si $x$ a une partie propre, que toutes ses parties propres sont parties propres de $y$, et que $¬P(x, y)$, SSP donne une partie de $x$ disjointe de $y$ ; mais cette partie est soit une partie propre de $x$ (donc de $y$), soit $x$ lui-même, qui contient une partie propre commune avec $y$ : contradiction dans les deux cas." },
    { id: "a20", niveau: 4, notions: ["ppp", "independance"], type: "modele", structure: jumeaux, formule: PPP, consigne: "Dans le modèle à quatre éléments, le principe des parties propres est-il vrai ? Ce modèle satisfait WSP : il montre donc que WSP n'entraîne pas PPP." },
    { id: "a25", niveau: 4, notions: ["ext", "ssp"], type: "vraifaux", affirmation: "Il existe un modèle d'EM où deux choses distinctes ont les mêmes parties propres et au moins une.", juste: false, pourquoi: "SSP entraîne PPP : $x$ serait partie de $y$ et réciproquement, donc égaux par antisymétrie." },
    { id: "a26", niveau: 4, notions: ["ext", "ssp"], type: "vraifaux", affirmation: "Dans M, la supplémentation forte équivaut à : $P(x, y)$ si et seulement si toute partie de $x$ chevauche $y$.", juste: true, pourquoi: "Le sens direct vaut dans tout ordre partiel ; le sens réciproque est la contraposée de SSP." },
    { id: "ax06", niveau: 4, notions: ["echelle"], type: "qcm", question: "Que dit SA15 ?", options: [
      { t: "Un objet qui chevauche la plus petite limite supérieure de $x$ et de $y$ chevauche $x$ ou $y$.", juste: true, pourquoi: "C'est ce qui distingue une somme (rien d'étranger n'y entre) d'une simple plus petite limite supérieure." },
      { t: "Deux objets quelconques ont une plus petite limite supérieure.", pourquoi: "C'est SA13." },
      { t: "Un objet qui chevauche $x$ et $y$ chevauche leur produit.", pourquoi: "Ce n'est pas un axiome de Simons, et c'est faux en général." },
      { t: "Tout objet est partie de l'Univers.", pourquoi: "C'est SA16." },
    ] },
    { id: "ax07", niveau: 4, notions: ["echelle"], type: "qcm", question: "Les parcelles d'un cadastre, où chaque parcelle empiète sur sa voisine mais pas sur les parcelles éloignées, ont-elles une somme générale selon SA17-SA18 ou SA19-SA20 ?", options: [
      { t: "SA19-SA20 : elles sont reliées deux à deux par une chaîne de chevauchements.", juste: true, pourquoi: "SA17-SA18 exigent que les parcelles se chevauchent deux à deux, ce qui est faux pour deux parcelles éloignées." },
      { t: "SA17-SA18 : les parcelles se chevauchent deux à deux.", pourquoi: "Deux parcelles éloignées ne se chevauchent pas." },
      { t: "Aucune des deux.", pourquoi: "La chaîne de chevauchements suffit pour SA19-SA20." },
      { t: "Seulement SA16.", pourquoi: "SA16 est l'existence de l'Univers, sans lien avec cette condition." },
    ] },
    { id: "ax08", niveau: 4, notions: ["echelle"], type: "vraifaux", affirmation: "Si l'Univers existe, SA22 donne une somme générale à toute condition $F$ qui a au moins un objet.", juste: true, pourquoi: "L'Univers est alors une limite supérieure de tous les objets $F$ : l'hypothèse de SA22 est remplie." },
    { id: "a35", niveau: 5, notions: ["ssp", "independance"], type: "contremodele", vraies: [R, A, T, SSP], fausses: ["∀x∀y(x = y)", "∃x∃y(x ≠ y ∧ ∀z(P(z, x) → P(z, y)))"], consigne: "Construis un modèle d'EM à plusieurs éléments où aucune chose n'est partie d'une chose distincte : que dit SSP quand tout est un atome ?" },
  ],
};
