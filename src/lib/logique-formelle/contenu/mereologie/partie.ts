import type { Chapitre, StructureSaisie } from "../types";

/** « x chevauche y » en n'employant que P. */
const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
/** « x est une partie propre de y ». */
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;

/** Un bras : six morceaux, la partie étant la relation réflexive « est une partie de ». */
const bras: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5", "6"],
  constantes: { pouce: "1", index: "2", paume: "3", main: "4", bras: "5", coude: "6" },
  predicats: {
    P: [
      ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"],
      ["1", "4"], ["2", "4"], ["3", "4"],
      ["1", "5"], ["2", "5"], ["3", "5"], ["4", "5"], ["6", "5"],
    ],
  },
};

/** Cinq éléments : a et c sont disjoints, d et e les chevauchent par b (chevauchement non transitif). */
const chevauchements: StructureSaisie = {
  domaine: ["1", "2", "3", "4", "5"],
  constantes: { a: "1", b: "2", c: "3", d: "4", e: "5" },
  predicats: {
    P: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["1", "4"], ["2", "4"], ["2", "5"], ["3", "5"]],
  },
};

export const partie: Chapitre = {
  id: "partie",
  titre: "La relation de partie",
  resume:
    "D'où vient la méréologie, quelle différence elle fait avec la théorie des ensembles ; la relation de partie P, la partie propre, le chevauchement, la disjonction ; le choix de la primitive ; les premières propriétés de la partie chez Fakhr al-Dīn al-Rāzī.",
  notions: [
    { id: "ambigu", nom: "Les sens du mot « partie » ; partie et appartenance" },
    { id: "histoire", nom: "Husserl, Leśniewski, Leonard et Goodman" },
    { id: "ensembles", nom: "Classe collective et classe distributive" },
    { id: "relation-p", nom: "La relation P (partie, au sens large)" },
    { id: "propre", nom: "La partie propre Pp" },
    { id: "chevauche", nom: "Le chevauchement O" },
    { id: "disjoint", nom: "La disjonction D" },
    { id: "proprietes", nom: "Propriétés formelles de Pp, O et D" },
    { id: "primitive", nom: "Le choix de la relation primitive" },
    { id: "razi", nom: "La relation partie-tout chez al-Rāzī" },
    {
      "id": "signes-partie",
      "nom": "P, Pp, ⊆, ⊂, ∈, ≤ : la partie et ses cousins graphiques"
    },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Le tout et ses parties",
      blocs: [
        {
          b: "p",
          t: "La **méréologie** (du grec *meros*, « partie ») est la théorie formelle de la relation entre une partie et son tout. Elle répond à des questions que tout le monde se pose sans le savoir : le pouce est une partie de la main, la main du bras ; donc le pouce est-il une partie du bras ? Un tout est-il autre chose que ses parties ? Existe-t-il un objet qui soit « la Tour Eiffel plus mon chat » ? Deux choses peuvent-elles avoir exactement les mêmes parties ? Existe-t-il des parties dernières, des atomes ?",
        },
        {
          b: "p",
          t: "Elle se présente comme une **théorie du premier ordre** dont l'unique relation primitive est (en général) la relation de partie, notée $P$. Tu connais déjà le langage utilisé (voir la logique des prédicats) : ce chapitre n'apporte aucun symbole nouveau, seulement un vocabulaire et des définitions écrites avec lui. Les théories elles-mêmes (les axiomes) sont l'objet du chapitre suivant.",
        },
        {
          b: "h",
          t: "« Partie » est un mot ambigu",
        },
        {
          b: "p",
          t: "Le français appelle « partie » des choses très diverses. La méréologie en retient un noyau : ce qu'une chose a **en elle**, sans se soucier de la manière dont elle y est.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pièce détachable", t: "Le pouce dans la main, le piston dans le moteur. C'est le cas de référence : la partie est un objet à part entière." },
            { titre: "Portion", t: "Un morceau du gâteau, une région du pays : la partie n'est délimitée que par la coupe qu'on fait." },
            { titre: "Dimension ou moment", t: "La couleur ou la forme d'une chose, la phase d'un processus : on parle ici de « partie » faute de mieux ; Husserl les appelle des *moments*, et la plupart des méréologues ne les comptent pas." },
            { titre: "Membre d'un ensemble", t: "Aristote est « membre » de l'Académie, mais l'appartenance n'est pas la partie : voir l'encadré suivant." },
          ],
        },
        {
          b: "piege",
          titre: "partie et appartenance",
          t: [
            "La partie est **transitive** : le pouce est une partie de la main, la main du bras, donc le pouce du bras. L'appartenance $∈$ ne l'est pas : Platon appartient à l'ensemble des disciples de Socrate, cet ensemble appartient à l'ensemble des écoles de pensée, mais Platon n'appartient pas à ce dernier. Et même si on l'appelle « membre », un philosophe n'est pas une *partie* de son école au sens du pouce.",
            "Autre différence : le singleton de $a$ est distinct de $a$ en théorie des ensembles, alors que, pour la méréologie, la seule chose faite d'un seul élément *est* cet élément.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "Histoire de la méréologie",
      blocs: [
        {
          b: "p",
          t: "Le thème est ancien : Platon se demande dans le *Théétète* si un tout est identique à la totalité de ses parties, Aristote distingue dans la *Métaphysique* (livre Δ) plusieurs sens de « partie » et de « tout ». La scolastique et la tradition du kalām y reviennent sans cesse (voir plus bas). Mais la théorie formelle date de la fin du XIXᵉ et du XXᵉ siècle.",
        },
        {
          b: "histoire",
          titre: "Les étapes de la théorie",
          t: [
            "**Brentano et Husserl.** Dans la troisième des *Recherches logiques* (1901), « Sur la doctrine des touts et des parties », Husserl distingue les **morceaux** (*Stücke*), parties qui peuvent exister indépendamment du tout, et les **moments**, parties dépendantes (la couleur d'une surface ne se détache pas d'elle). Il énonce des lois sur la dépendance et la fondation : c'est une méréologie *a priori*, sans formalisme.",
            "**Stanisław Leśniewski** (1886-1939) publie en 1916 les *Fondements de la théorie générale des ensembles* (*Podstawy ogólnej teorii mnogości*), première théorie formelle de la partie. Il invente le nom *mereologia* en 1927 et l'enchâsse, avec la « Protothétique » et l'« Ontologie », dans un système de logique fondé sur ses propres règles. La primitive y a varié : la partie propre en 1916, puis l'« ingrédient » (la partie au sens large).",
            "**Alfred Tarski** (élève de Leśniewski) donne en 1929 une version géométrique (« Les fondements de la géométrie des solides ») et montre ensuite (1935, puis dans un appendice de 1937 au livre de J. H. Woodger) comment la méréologie extensionnelle correspond à une algèbre de Boole privée de son zéro : voir le chapitre « Sommes et fusions ».",
            "**Henry S. Leonard et Nelson Goodman** publient en 1940 « The Calculus of Individuals and Its Uses ». C'est la même théorie, mais écrite dans la logique ordinaire du premier ordre, sans l'appareil de Leśniewski, avec un but philosophique précis, le nominalisme : parler de touts sans parler de classes. Goodman la reprend en 1951 dans *The Structure of Appearance*, avec le chevauchement comme primitive.",
            "**Peter Simons**, *Parts : A Study in Ontology* (1987), en donne l'exposé de référence, avec la hiérarchie des systèmes (M, MM, EM, GEM) étudiée au chapitre suivant. **Casati et Varzi**, *Parts and Places* (1999), relient la partie à l'espace ; **Varzi** a écrit l'article « Mereology » de la *Stanford Encyclopedia of Philosophy*, et **Cotnoir et Varzi** un manuel (*Mereology*, 2021).",
          ],
        },
        {
          b: "h",
          t: "La motivation de Leśniewski : classes collectives et classes distributives",
        },
        {
          b: "p",
          t: "Leśniewski est parti du paradoxe de Russell : l'« ensemble des ensembles qui ne s'appartiennent pas » est contradictoire (voir le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité »). Il a diagnostiqué une confusion entre deux sens du mot « classe ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Classe distributive", t: "La *propriété* des animaux de la ferme : la classe des vaches **n'est pas** une vache, ni une partie d'une vache ; elle existe encore (vide) s'il n'y a plus de vaches. C'est la classe des mathématiciens et de Frege, celle de Russell." },
            { titre: "Classe collective (le « tout »)", t: "Le troupeau considéré comme **un grand objet concret**, fait de ses vaches, existe quand ses vaches existent, et il n'y a pas de troupeau vide. Une vache est *une partie* du troupeau, et le troupeau d'une seule vache est cette vache." },
          ],
        },
        {
          b: "rem",
          t: "L'ensemble est donc, pour Leśniewski, l'objet obtenu en rassemblant des parties, non un objet d'un autre genre qu'elles. La méréologie n'est pas pour autant une théorie des ensembles au rabais : elle ne distingue pas un objet de son singleton, ni un ensemble de ses éléments, et ne connaît pas d'ensemble vide. Elle est plus faible sur certains points (on ne construit pas les nombres avec elle) et exprime d'autres choses (la composition des objets concrets).",
        },
      ],
    },
    {
      id: "relations",
      titre: "Partie, partie propre, chevauchement, disjonction",
      blocs: [
        {
          b: "p",
          t: "On adopte comme prédicat primitif $P(x, y)$, lu « $x$ est une partie de $y$ » (« $x$ est un ingrédient de $y$ » chez Leśniewski). Le sens est **large** : toute chose est une partie d'elle-même. Les autres notions s'en définissent, sans symbole nouveau : ce sont des abréviations de formules du premier ordre.",
        },
        {
          b: "def",
          titre: "partie propre, chevauchement, disjonction",
          t: [
            "**Partie propre** (notée $Pp$, le « PP » de la littérature) : $Pp(x, y)$ abrège $P(x, y) ∧ ¬P(y, x)$. « $x$ est une partie de $y$, mais $y$ n'est pas une partie de $x$ ». Pour une relation antisymétrique (chapitre suivant), cela revient à $P(x, y) ∧ x ≠ y$.",
            "**Chevauchement** : $O(x, y)$ abrège $∃z(P(z, x) ∧ P(z, y))$. « Il y a quelque chose qui est à la fois partie de $x$ et de $y$ ».",
            "**Disjonction** : $D(x, y)$ abrège $¬O(x, y)$. « $x$ et $y$ n'ont aucune partie commune » (la lettre $D$ vient de l'anglais *disjoint*, la lecture est celle de « discret » chez Leonard et Goodman).",
          ],
        },
        {
          "b": "h",
          "t": "P, Pp, ≤, <, ⊆, ⊂, ∈ : des signes voisins, des relations différentes"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "P : la partie (large), notée aussi ≤ ou ⊑",
              "t": "« x est une partie de y », avec x = y permis. On l'écrit parfois x ≤ y, comme l'ordre d'une algèbre de Boole, ou avec un signe d'ordre arrondi comme ⊏ ou ⊑ (le signe ⊏ de la carte de la logique) : même relation, autre graphie."
            },
            {
              "titre": "Pp : la partie propre, notée aussi PP ou <",
              "t": "« x est une partie de y, mais y n'est pas une partie de x ». C'est le **PP** de la littérature, le < de l'ordre strict. À ne pas confondre avec P : une chose est partie d'elle-même, jamais partie propre d'elle-même."
            },
            {
              "titre": "⊆ et ⊂ : l'inclusion d'ensembles",
              "t": "A ⊆ B : tout élément de A est dans B ; A ⊂ B (selon les auteurs : inclusion stricte, ou simple synonyme de ⊆) : A ⊆ B et A ≠ B. Elles ressemblent à P et à Pp : même réflexivité (⊆), même transitivité, même antisymétrie. Mais elles relient des **ensembles**, qui sont des objets d'un autre genre que leurs éléments : {a} ⊆ {a, b}, a ∈ {a, b}, et a ≠ {a}."
            },
            {
              "titre": "O : le chevauchement, que certains textes dessinent ∘",
              "t": "O(x, y) : x et y ont une partie commune ; D(x, y), la disjonction, en est la négation. Dans certains textes, un petit rond (∘ ou ○) tient la place de la lettre O. Ce rond n'a rien à voir avec le ∘ de la fusion en logique de la pertinence (un connecteur entre formules) ni avec le ∘ de la consistance en logique paraconsistante (un opérateur d'une formule) : ici, c'est une relation entre objets."
            },
            {
              "titre": "∈ : l'appartenance",
              "t": "a ∈ A : a est un élément de A. Elle n'est pas transitive : Platon ∈ {disciples de Socrate} ∈ {écoles de pensée}, sans que Platon appartienne aux écoles. La partie, elle, est transitive."
            },
            {
              "titre": "Où l'erreur se cache",
              "t": "Si l'on lit la partie comme l'appartenance, le singleton de a devient distinct de a (en théorie des ensembles, {a} ≠ a) et la transitivité s'effondre. C'est précisément cette confusion que Leśniewski dénonce en séparant la classe distributive (l'ensemble) de la classe collective (le tout) pour traiter le paradoxe de Russell."
            }
          ]
        },
        {
          b: "structure",
          titre: "Un bras",
          structure: bras,
          legende: "Le pouce, l'index et la paume sont des parties de la main ; la main et le coude sont des parties du bras. Chaque élément est partie de lui-même (les boucles). Le dessin donne les couples de $P$.",
        },
        {
          b: "evaluateur-po",
          structure: bras,
          formules: [
            "P(pouce, bras)",
            "P(bras, pouce)",
            "P(pouce, main) ∧ ¬P(main, pouce)",
            "P(pouce, pouce) ∧ ¬P(pouce, pouce)",
            "∃z(P(z, pouce) ∧ P(z, index))",
            "∃z(P(z, main) ∧ P(z, coude))",
            "∃z(P(z, main) ∧ P(z, bras))",
            "∀x P(x, bras)",
          ],
          legende: "On lit successivement : le pouce est une partie du bras (vrai) ; le bras n'est pas une partie du pouce (faux) ; le pouce est une partie propre de la main (vrai) ; aucune chose n'est une partie propre d'elle-même (faux) ; le pouce et l'index n'ont rien en commun, ni la main et le coude (les deux chevauchements sont faux) ; la main et le bras se chevauchent (vrai) ; tout est partie du bras (vrai).",
        },
        {
          b: "formule",
          f: "∃z(P(z, x) ∧ P(z, y))",
          legende: "$O(x, y)$ : le chevauchement. C'est la disjonction qui est la plus simple à voir à l'œil nu (« rien en commun »).",
        },
        {
          b: "ex",
          titre: "des exemples vivants",
          t: "La France et l'Europe chevauchent la Normandie (qui est une partie des deux) ; la Normandie est une partie propre de la France. La France et le Brésil sont disjoints. Un chat et le tapis où il dort sont disjoints (le chat est *sur* le tapis, non *dans* lui). Mais la page 12 et le chapitre 2 du livre chevauchent si le chapitre commence à la page 12.",
        },
        {
          b: "piege",
          titre: "chevaucher n'est pas toucher",
          t: "La méréologie pure ne connaît pas le contact. Deux pays qui ont une frontière commune ne chevauchent que si l'on compte la frontière comme une partie des deux, ce qui est un choix contesté (Brentano, Casati et Varzi : voir « Atomes et divisibilité sans fin », la méréotopologie). Dans le dessin ci-dessus, $O$ se lit seulement dans $P$.",
        },
      ],
    },
    {
      id: "proprietes",
      titre: "Premières propriétés",
      blocs: [
        {
          b: "p",
          t: "Quelles propriétés de $P$ faut-il imposer ? On discute les axiomes au chapitre suivant ; ici, on retient ce qui suit **de la seule** hypothèse que $P$ est un ordre partiel (réflexif, antisymétrique, transitif) pour les relations dérivées.",
        },
        {
          b: "thm",
          nom: "Les relations dérivées d'un ordre partiel",
          t: [
            "Si $P$ est réflexive, antisymétrique et transitive, alors : (1) $Pp$ est **irréflexive** ($¬Pp(x, x)$), **asymétrique** ($Pp(x, y) → ¬Pp(y, x)$) et **transitive** ; (2) $O$ est **réflexive** et **symétrique**, mais en général **non transitive** ; (3) $D$ est **irréflexive** et **symétrique**, et $D(x, y)$ équivaut à $¬O(x, y)$ ; (4) $P(x, y)$ entraîne $O(x, y)$, et $P(x, y) → (O(x, z) → O(y, z))$.",
          ],
          preuve: [
            "(1) $Pp(x, x)$ serait $P(x, x) ∧ ¬P(x, x)$ : absurde. L'asymétrie : si $P(x, y) ∧ ¬P(y, x)$ et $P(y, x) ∧ ¬P(x, y)$, on a une contradiction sur $P(y, x)$. Transitivité : $Pp(x, y)$ et $Pp(y, z)$ donnent $P(x, z)$ par transitivité de $P$ ; si on avait $P(z, x)$, on aurait $P(z, y)$ par transitivité (car $P(x, y)$), ce qui contredit $¬P(z, y)$, une des deux composantes de $Pp(y, z)$. L'antisymétrie n'intervient donc pas : la transitivité de $Pp$ ne demande que celle de $P$.",
            "(2) Pour la réflexivité, prendre $z = x$ (réflexivité de $P$). Pour la symétrie, la formule est symétrique en $x$ et $y$. Pour la non-transitivité, voir le contre-modèle dessiné ci-dessous. (3) est la définition. (4) Si $P(x, y)$, le témoin de $O(x, y)$ est $x$ lui-même ; si $z'$ est partie de $x$ et de $z$, alors par transitivité $z'$ est partie de $y$ et de $z$.",
          ],
        },
        {
          b: "structure",
          titre: "Le chevauchement n'est pas transitif",
          structure: chevauchements,
          legende: "$a$ est partie de $d$, $b$ est partie de $d$ et de $e$, $c$ est partie de $e$. Alors $d$ chevauche $e$ (par $b$), mais $a$ et $c$ sont disjoints : $O(a, d)$, $O(d, e)$, $O(e, c)$ sont vraies, pas $O(a, c)$.",
        },
        {
          b: "evaluateur-po",
          structure: chevauchements,
          formules: [
            "∃z(P(z, a) ∧ P(z, d))",
            "∃z(P(z, d) ∧ P(z, e))",
            "∃z(P(z, a) ∧ P(z, e))",
            "∃z(P(z, a) ∧ P(z, c))",
            "∀x∀y(P(x, y) → ∃z(P(z, x) ∧ P(z, y)))",
          ],
        },
        {
          b: "retenir",
          t: [
            "$P$ : partie (large) ; $Pp$ : partie propre ; $O$ : chevauchement ; $D$ : disjonction. Une seule relation primitive suffit.",
            "$Pp$ est un ordre strict ; $O$ est réflexive et symétrique mais pas transitive ; $D$ est symétrique et irréflexive.",
            "Une partie impropre est le tout lui-même ; il n'y a pas de singleton distinct de son élément.",
          ],
        },
      ],
    },
    {
      id: "primitive",
      titre: "Quelle relation prendre comme primitive ?",
      blocs: [
        {
          b: "p",
          t: "Aucune des quatre relations n'est plus fondamentale que les autres : sous des axiomes convenables, chacune définit les trois autres. La littérature en retient quatre points de départ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Partie propre $Pp$ (Leśniewski 1916, Simons)", t: "On pose que $Pp$ est un ordre strict, puis $P(x, y) := Pp(x, y) ∨ x = y$." },
            { titre: "Partie $P$ (Leśniewski plus tard, Eberle, Varzi)", t: "On pose que $P$ est un ordre partiel, puis $Pp(x, y) := P(x, y) ∧ ¬P(y, x)$ (ou, ce qui revient au même pour un ordre partiel, $P(x, y) ∧ x ≠ y$)." },
            { titre: "Disjonction (Leonard et Goodman 1940)", t: "Le primitif est « $x$ est discret de $y$ » ; $P(x, y)$ se définit par « tout ce qui est discret de $y$ est discret de $x$ »." },
            { titre: "Chevauchement (Goodman 1951)", t: "La même chose avec $O$ : $P(x, y)$ vaut « tout ce qui chevauche $x$ chevauche $y$ »." },
          ],
        },
        {
          b: "thm",
          nom: "Définir la partie par le chevauchement",
          t: "Dans toute structure où $P$ est un ordre partiel qui vérifie en plus la supplémentation forte (chapitre suivant), $P(x, y)$ équivaut à $∀z(O(z, x) → O(z, y))$.",
          preuve: "Le sens direct vaut dans tout ordre partiel (point (4) du théorème précédent). Réciproquement, si $¬P(x, y)$, la supplémentation forte fournit une partie $z$ de $x$ disjointe de $y$ ; alors $O(z, x)$ mais $¬O(z, y)$.",
        },
        {
          b: "rem",
          t: "Sans la supplémentation forte, l'équivalence peut échouer : dans un modèle à deux éléments $a, b$ où $a$ est la seule partie propre de $b$, tout ce qui chevauche $b$ chevauche $a$ (puisque $a$ est la seule chose qu'ils peuvent partager) bien que $b$ ne soit pas une partie de $a$. Le choix de la primitive n'est donc innocent que dans une théorie assez forte.",
        },
        {
          b: "piege",
          titre: "écrire $Pp$ comme $P ∧ x ≠ y$",
          t: "Pour $P$ antisymétrique les deux écritures de $Pp$ sont équivalentes. Sans l'antisymétrie, elles ne le sont pas : avec $a ≠ b$ et $P(a, b) ∧ P(b, a)$, la seconde dit que $a$ est une partie propre de $b$ et $b$ de $a$, ce qui contredit l'asymétrie. La définition $P ∧ ¬P(y, x)$ est celle qui donne toujours un ordre strict.",
        },
      ],
    },
    {
      id: "razi",
      titre: "La relation partie-tout chez Fakhr al-Dīn al-Rāzī",
      blocs: [
        {
          b: "p",
          t: "Le théologien et philosophe Fakhr al-Dīn al-Rāzī (vers 1149-1210), dans le *Mulakhkhaṣ* et les *Maṭālib al-ʿāliya*, traite longuement des parties et des touts. Francesco Omar Zamboni (« Falling to Pieces », *Nazariyat* 11/2, 2025) en a reconstruit la méréologie. Elle n'est **pas** axiomatisée : elle ne contient ni formules, ni réflexivité, ni supplémentation, ni extensionnalité. On ne lui attribue ici que ce que l'étude établit, en la comparant avec le vocabulaire moderne.",
        },
        {
          b: "p",
          t: "Pour Rāzī, la **partité** (*juzʾiyya*) et la **totalité** (*kulliyya*) sont deux attributs relationnels corrélatifs, comme parent et enfant : l'un ne se conçoit pas sans l'autre, et ils ne peuvent pas être pris ensemble selon le même rapport (un même objet peut être le tout d'une chose et la partie d'une autre). Le concept est immédiat : il ne le définit jamais, il n'en donne que des équivalents verbaux (une partie est « ce qui entre dans la composition d'une chose »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "[1] Antériorité conceptuelle", t: "On ne connaît le tout que si l'on connaît chacune de ses parties : condition nécessaire, jamais suffisante." },
            { titre: "[2] Antériorité existentielle", t: "L'existence de la partie est nécessaire à celle du tout, non l'inverse. Le composé disparaît dès qu'une de ses parties disparaît." },
            { titre: "[3] Une partie n'est pas un attribut", t: "Un attribut inhère dans un sujet, donc lui est postérieur ; une partie lui est antérieure." },
            { titre: "[4] Pas de partie négative", t: "Aucune « partie » comme « aveugle » ou « non-cheval » dans un tout réellement existant (permis dans un tout fabriqué par l'esprit)." },
            { titre: "[5] Transfert contingent des prédicats", t: "Ce qui est vrai de chaque partie peut ou non l'être du tout : un corps dont toutes les parties sont noires est noir ; mais chaque instant a commencé, et le temps entier n'a pas pour autant commencé." },
          ],
        },
        {
          b: "p",
          t: "Deux autres propriétés concernent l'infini (aucune complexité infinie, aucun nombre infini de parties) : elles se discutent au chapitre « Atomes et divisibilité sans fin ». Le reste de la méréologie de Rāzī (l'inhérence, le tout comme somme, l'antinomie des accidents multi-localisés) est au dernier chapitre.",
        },
        {
          b: "rem",
          titre: "ce que cela dit de la partie moderne",
          t: [
            "Les « parties » de Rāzī sont des parties **propres** : la priorité stricte ne peut pas être réflexive (une chose ne serait pas antérieure à elle-même). On rapproche donc sa relation de $Pp$, non de $P$. Le principe selon lequel rien n'est antérieur à soi correspond à l'**irréflexivité** de $Pp$, et la monodirectionnalité de la dépendance à son **asymétrie** : c'est une comparaison de l'interprète, non une thèse de Rāzī.",
            "La propriété [5] fait penser aux sophismes de composition et de division (rapprochement de l'interprète) : elle dit que le passage d'un prédicat des parties au tout est tantôt valide, tantôt non, selon le prédicat. Elle ne concerne pas la transitivité de $P$, qui porte sur la relation de partie elle-même et non sur les prédicats.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "p01", niveau: 1, notions: ["ambigu"], type: "vraifaux", affirmation: "La relation « est une partie de » est transitive, alors que l'appartenance ne l'est pas.", juste: true, pourquoi: "Le pouce est partie de la main, la main du bras, donc le pouce du bras. En revanche $a ∈ b$ et $b ∈ c$ n'entraînent pas $a ∈ c$ : Platon appartient à l'ensemble des disciples de Socrate, qui appartient à l'ensemble des écoles de pensée, sans que Platon y appartienne." },
    { id: "p02", niveau: 1, notions: ["ambigu"], type: "qcm", question: "Lequel de ces énoncés exprime la partie au sens de la méréologie ?", options: [
      { t: "Le moteur est une partie de la voiture.", juste: true, pourquoi: "Une pièce détachable : le cas de référence." },
      { t: "Socrate est un élément de l'ensemble des philosophes.", pourquoi: "C'est l'appartenance, non transitive, qui relève de la théorie des ensembles." },
      { t: "La rougeur est une partie de la pomme rouge.", pourquoi: "La rougeur est un moment dépendant (Husserl) ou une propriété ; ce n'est pas une partie au sens de la méréologie de base." },
      { t: "Les chats sont une espèce de mammifères.", pourquoi: "C'est une inclusion de classes (genre et espèce), non une relation de partie." },
    ] },
    { id: "p03", niveau: 1, notions: ["histoire"], type: "qcm", question: "Qui publie en 1916 les *Fondements de la théorie générale des ensembles*, première théorie formelle de la partie ?", options: [
      { t: "Stanisław Leśniewski", juste: true, pourquoi: "C'est lui qui fonde la méréologie (le mot date de 1927)." },
      { t: "Edmund Husserl", pourquoi: "Husserl traite des touts et des parties en 1901, sans théorie formelle." },
      { t: "Nelson Goodman", pourquoi: "Il publie avec Leonard en 1940." },
      { t: "Peter Simons", pourquoi: "Son ouvrage *Parts* date de 1987." },
    ] },
    { id: "p04", niveau: 2, notions: ["histoire"], type: "qcm", question: "Qu'apporte surtout l'article de Leonard et Goodman (1940) ?", options: [
      { t: "Une théorie de la partie écrite dans la logique ordinaire du premier ordre, au service du nominalisme.", juste: true, pourquoi: "C'est le « calcul des individus »." },
      { t: "La preuve que la méréologie équivaut aux algèbres de Boole complètes.", pourquoi: "Ce résultat est de Tarski." },
      { t: "La distinction entre morceaux et moments.", pourquoi: "Elle est de Husserl, en 1901." },
      { t: "Le mot « méréologie ».", pourquoi: "Il est de Leśniewski (1927)." },
    ] },
    { id: "p05", niveau: 2, notions: ["histoire"], type: "vraifaux", affirmation: "Pour Husserl (troisième *Recherche logique*), les « moments » sont les parties qui peuvent exister indépendamment du tout.", juste: false, pourquoi: "C'est la définition des **morceaux**. Les moments sont des parties dépendantes : la couleur d'une surface ne se détache pas d'elle." },
    { id: "p06", niveau: 1, notions: ["ensembles"], type: "qcm", question: "Quelle est, pour Leśniewski, la différence entre classe distributive et classe collective ?", options: [
      { t: "La classe collective est un objet concret fait de ses éléments, dont ceux-ci sont des parties ; la distributive est la propriété qui les rassemble.", juste: true, pourquoi: "Le troupeau (collectif) contient ses vaches ; la classe des vaches (distributive) n'est pas une vache." },
      { t: "La distributive est finie, la collective infinie.", pourquoi: "Cela n'a rien à voir avec la taille." },
      { t: "La collective est vide quand il n'y a rien dedans.", pourquoi: "C'est l'inverse : il n'y a pas de classe collective vide." },
      { t: "Il n'y a pas de différence, Leśniewski les identifie.", pourquoi: "Il les distingue précisément pour échapper au paradoxe de Russell." },
    ] },
    { id: "p07", niveau: 2, notions: ["ensembles"], type: "vraifaux", affirmation: "Pour Leśniewski, il existe une classe collective vide, comme l'ensemble vide des mathématiciens.", juste: false, pourquoi: "Un tout n'existe que s'il a des parties : il n'y a pas de troupeau sans vaches. Pas de classe nulle, et le tout fait d'un seul élément est cet élément." },
    { id: "p08", niveau: 1, notions: ["relation-p"], type: "modele", structure: bras, formule: "P(pouce, bras)" },
    { id: "p09", niveau: 1, notions: ["relation-p"], type: "modele", structure: bras, formule: "∀x P(x, x)", consigne: "Chaque chose est-elle une partie d'elle-même ?" },
    { id: "p10", niveau: 2, notions: ["relation-p"], type: "formaliser", phrase: "Tout ce qui est partie de a est aussi partie de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: "∀x(P(x, a) → P(x, b))" },
    { id: "p11", niveau: 1, notions: ["propre"], type: "modele", structure: bras, formule: Pp("pouce", "main") },
    { id: "p12", niveau: 2, notions: ["propre"], type: "modele", structure: bras, formule: `∃x ${Pp("x", "x")}`, consigne: "Quelque chose est-il partie propre de soi-même ?" },
    { id: "p13", niveau: 2, notions: ["propre", "relation-p"], type: "formaliser", phrase: "a est une partie propre de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: Pp("a", "b") },
    { id: "p14", niveau: 1, notions: ["chevauche"], type: "modele", structure: bras, formule: O("main", "bras") },
    { id: "p15", niveau: 2, notions: ["chevauche"], type: "modele", structure: bras, formule: O("pouce", "index"), consigne: "Le pouce et l'index se chevauchent-ils ?" },
    { id: "p16", niveau: 2, notions: ["chevauche"], type: "formaliser", phrase: "a et b ont une partie commune.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: O("a", "b") },
    { id: "p17", niveau: 1, notions: ["disjoint"], type: "modele", structure: bras, formule: `¬${O("main", "coude")}`, consigne: "La main et le coude sont-ils disjoints ?" },
    { id: "p18", niveau: 2, notions: ["disjoint"], type: "formaliser", phrase: "Aucune partie de a n'est une partie de b.", dictionnaire: { P: "x est une partie de y", a: "la chose a", b: "la chose b" }, attendue: "∀z(P(z, a) → ¬P(z, b))" },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-partie"
      ],
      "type": "vraifaux",
      "affirmation": "Comme l'inclusion d'ensembles A ⊆ B, la partie P(x, y) est réflexive : toute chose est une partie d'elle-même.",
      "juste": true,
      "pourquoi": "P est réflexive, comme ⊆. La partie propre Pp, comme ⊂ (stricte), ne l'est pas."
    },
    {
      "id": "sg2",
      "niveau": 2,
      "notions": [
        "signes-partie"
      ],
      "type": "qcm",
      "question": "Quel signe correspond à « x est une partie de y, mais y n'est pas une partie de x » ?",
      "options": [
        {
          "t": "Pp(x, y), notée aussi PP ou x < y",
          "juste": true,
          "pourquoi": "C'est la partie propre, relation irréflexive et transitive."
        },
        {
          "t": "P(x, y), notée aussi x ≤ y",
          "pourquoi": "P est la partie large : elle vaut aussi pour x = y."
        },
        {
          "t": "x ∈ y",
          "pourquoi": "C'est l'appartenance, qui n'est pas la partie."
        },
        {
          "t": "x ⊆ y",
          "pourquoi": "C'est l'inclusion d'ensembles, relation entre des ensembles."
        }
      ]
    },
    { id: "p19", niveau: 3, notions: ["disjoint", "chevauche", "proprietes"], type: "contremodele", vraies: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], fausses: [`∀x∀y∀z(${O("x", "y")} ∧ ${O("y", "z")} → ${O("x", "z")})`], consigne: "Construis un ordre partiel où le chevauchement n'est pas transitif (trois éléments suffisent)." },
    { id: "p20", niveau: 3, notions: ["proprietes", "primitive"], type: "contremodele", vraies: ["∀x P(x, x)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], fausses: ["∀x∀y(P(x, y) ∧ P(y, x) → x = y)"], consigne: "Construis une structure où P est réflexive et transitive, mais deux éléments distincts sont parties l'un de l'autre." },
    { id: "p21", niveau: 2, notions: ["proprietes"], type: "qcm", question: "Dans un ordre partiel, laquelle de ces propriétés **n'est pas** vraie en général ?", options: [
      { t: "Le chevauchement est transitif.", juste: true, pourquoi: "Faux : $a$ et $c$ disjoints, tous deux parties de $d$, donnent $O(a, d)$ et $O(d, c)$ sans $O(a, c)$." },
      { t: "Le chevauchement est symétrique.", pourquoi: "Vrai : la formule définissante est symétrique en $x$ et $y$." },
      { t: "La partie propre est asymétrique.", pourquoi: "Vrai : $P(x, y) ∧ ¬P(y, x)$ interdit $Pp(y, x)$." },
      { t: "Une chose chevauche toujours elle-même.", pourquoi: "Vrai : elle est sa propre partie commune." },
    ] },
    { id: "p22", niveau: 3, notions: ["proprietes", "disjoint"], type: "vraifaux", affirmation: "Dans un ordre partiel, si $D(x, y)$ et $P(z, x)$, alors $D(z, y)$.", juste: true, pourquoi: "Une partie commune à $z$ et $y$ serait, par transitivité, une partie commune à $x$ et $y$, ce qui contredit $D(x, y)$." },
    { id: "p23", niveau: 3, notions: ["proprietes", "propre"], type: "validite", premisses: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], conclusion: `∀x∀y∀z(${Pp("x", "y")} ∧ ${Pp("y", "z")} → ${Pp("x", "z")})`, consigne: "La partie propre est-elle transitive dans tout ordre partiel ?" },
    { id: "p24", niveau: 3, notions: ["proprietes", "chevauche"], type: "validite", premisses: ["∀x P(x, x)", "∀x∀y(P(x, y) ∧ P(y, x) → x = y)", "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))"], conclusion: `∀x∀y∀z(${O("x", "y")} ∧ ${O("y", "z")} → ${O("x", "z")})`, consigne: "Le chevauchement est-il transitif dans tout ordre partiel ? Sinon, construis un contre-modèle." },
    { id: "p25", niveau: 2, notions: ["relation-p", "propre"], type: "nombre", question: "Dans la structure du bras (six éléments), combien de couples d'éléments vérifient $P(x, y)$ ? (Les six boucles comptent.)", reponse: 14, pourquoi: "Six couples réflexifs, plus huit couples de parties propres : pouce, index, paume dans la main et dans le bras (6), main dans le bras et coude dans le bras (2)." },
    { id: "p26", niveau: 3, notions: ["propre"], type: "nombre", question: "Dans la même structure, combien de couples vérifient $Pp(x, y)$ ?", reponse: 8, pourquoi: "On retire les six boucles des quatorze couples de $P$ : il reste 8." },
    {
      "id": "sg3",
      "niveau": 3,
      "notions": [
        "signes-partie"
      ],
      "type": "qcm",
      "question": "Pour a et son singleton {a}, qu'est-ce qui sépare la théorie des ensembles de la méréologie ?",
      "options": [
        {
          "t": "En théorie des ensembles a ≠ {a} et a ∈ {a} ; en méréologie, la seule chose faite d'un seul élément est cet élément",
          "juste": true,
          "pourquoi": "La méréologie ne distingue pas un objet de son « singleton » ; la différence est celle de ∈ et de P."
        },
        {
          "t": "En théorie des ensembles, {a} est une partie propre de a",
          "pourquoi": "Elle n'est même pas partie : {a} et a sont d'autres genres d'objets."
        },
        {
          "t": "En méréologie, a ∈ {a} est une conséquence de P(a, a)",
          "pourquoi": "Rien ne relie P à ∈."
        },
        {
          "t": "Il n'y a aucune différence",
          "pourquoi": "Les différences sont fondamentales (transitivité, singletons)."
        }
      ]
    },
    { id: "p27", niveau: 4, notions: ["chevauche"], type: "nombre", question: "Dans la même structure, combien de couples ordonnés d'éléments vérifient $O(x, y)$ ?", reponse: 22, pourquoi: "Six couples réflexifs. Ensuite, huit couples non ordonnés de choses distinctes se chevauchent : pouce, index et paume avec la main (3) et avec le bras (3), la main avec le bras, le coude avec le bras ; chacun compte deux fois, soit 16. Total : 22." },
    { id: "p28", niveau: 2, notions: ["primitive"], type: "qcm", question: "Quelle relation est la primitive de Goodman dans *The Structure of Appearance* (1951) ?", options: [
      { t: "Le chevauchement", juste: true, pourquoi: "La partie s'en définit : $x$ est partie de $y$ quand tout ce qui chevauche $x$ chevauche $y$." },
      { t: "La disjonction", pourquoi: "C'était la primitive de Leonard et Goodman en 1940." },
      { t: "La partie propre", pourquoi: "C'est celle de Simons et de la version de 1916 de Leśniewski." },
      { t: "L'appartenance", pourquoi: "La méréologie ne l'emploie pas." },
    ] },
    { id: "p29", niveau: 3, notions: ["primitive", "chevauche"], type: "modele", structure: { domaine: ["1", "2"], constantes: { a: "1", b: "2" }, predicats: { P: [["1", "1"], ["2", "2"], ["1", "2"]] } }, formule: `∀z(${O("z", "b")} → ${O("z", "a")})`, consigne: "Dans cette structure où $a$ est la seule partie propre de $b$, tout ce qui chevauche $b$ chevauche-t-il $a$ ?" , explication: "Oui, alors que $b$ n'est pas une partie de $a$ : sans supplémentation forte, « tout ce qui chevauche $x$ chevauche $y$ » ne définit pas la partie." },
    { id: "p30", niveau: 2, notions: ["razi"], type: "qcm", question: "Pour Rāzī, l'antériorité conceptuelle de la partie sur le tout est…", options: [
      { t: "une condition nécessaire, jamais suffisante, pour être une partie", juste: true, pourquoi: "Si la partie est inconnue, le tout l'est ; la réciproque est fausse." },
      { t: "une condition nécessaire et suffisante", pourquoi: "Ce serait confondre la priorité conceptuelle avec la partité elle-même." },
      { t: "inexistante : le tout est connu avant ses parties", pourquoi: "C'est la thèse inverse." },
      { t: "réservée aux touts mentaux", pourquoi: "Elle vaut pour tout tout." },
    ] },
    { id: "p31", niveau: 2, notions: ["razi"], type: "vraifaux", affirmation: "Rāzī axiomatise la relation de partie et énonce sa transitivité comme un axiome.", juste: false, pourquoi: "Sa méréologie est entièrement discursive : on ne lui attribue ni axiomatique, ni transitivité, ni supplémentation." },
    { id: "p32", niveau: 3, notions: ["razi", "propre"], type: "qcm", question: "De quelle relation moderne la « partie » de Rāzī est-elle la plus proche, et pourquoi ?", options: [
      { t: "La partie propre $Pp$ : la priorité stricte ne peut pas être réflexive.", juste: true, pourquoi: "Rien n'est antérieur à soi : irréflexivité, et dépendance monodirectionnelle : asymétrie." },
      { t: "La partie large $P$, car tout est partie de soi.", pourquoi: "La réflexivité contredirait l'exigence de priorité." },
      { t: "Le chevauchement $O$.", pourquoi: "Rāzī parle d'antériorité, non de partage." },
      { t: "La disjonction $D$.", pourquoi: "Elle est symétrique, la priorité ne l'est pas." },
    ] },
    { id: "p33", niveau: 3, notions: ["razi"], type: "vraifaux", affirmation: "Selon la propriété [5] de Rāzī, ce qui est vrai de chaque partie est vrai du tout.", juste: false, pourquoi: "Le transfert est contingent : chaque partie noire donne un tout noir, mais chaque instant a commencé sans que le temps entier ait commencé." },
  ],
};
