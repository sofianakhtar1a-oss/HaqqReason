import type { Chapitre, StructureSaisie } from "../types";

const O = (x: string, y: string) => `∃w(P(w, ${x}) ∧ P(w, ${y}))`;
const Pp = (x: string, y: string) => `(P(${x}, ${y}) ∧ ¬P(${y}, ${x}))`;
/** « x est un atome » : aucune partie propre. */
const At = (x: string) => `∀u(P(u, ${x}) → u = ${x})`;

const R = "∀x P(x, x)";
const A = "∀x∀y(P(x, y) ∧ P(y, x) → x = y)";
const T = "∀x∀y∀z(P(x, y) ∧ P(y, z) → P(x, z))";
const SSP = `∀x∀y(¬P(x, y) → ∃z(P(z, x) ∧ ¬${O("z", "y")}))`;
const ATOMISME = `∀x∃y(${At("y")} ∧ P(y, x))`;
const GUNK = `∀x∃y ${Pp("y", "x")}`;

const sous = ["a", "b", "c", "ab", "ac", "bc", "abc"];
const sept: StructureSaisie = {
  domaine: sous,
  predicats: {
    P: sous.flatMap((x) => sous.filter((y) => [...x].every((l) => y.includes(l))).map((y) => [x, y])),
  },
};

export const atomes: Chapitre = {
  id: "atomes",
  titre: "Atomes et divisibilité sans fin",
  resume:
    "Atomes, atomisme et « gunk » (tout a une partie propre) ; les modèles finis de GEM atomique (2ⁿ − 1 éléments) et ce qu'ils disent ; les modèles sans atome ; la méréotopologie de Casati et Varzi ; l'atomisme chez Rāzī.",
  notions: [
    { id: "atome", nom: "Atome (simple) et ses propriétés" },
    { id: "atomisme", nom: "L'atomisme : tout a un atome pour partie" },
    { id: "gunk", nom: "Le gunk : tout a une partie propre" },
    { id: "fini", nom: "Les modèles finis sont atomiques" },
    { id: "modeles", nom: "Les modèles de GEM atomique : 2ⁿ − 1 éléments" },
    { id: "independance", nom: "GEM ne tranche pas entre atomes et gunk" },
    { id: "topologie", nom: "Gunk, topologie et points" },
    { id: "mereotopologie", nom: "La méréotopologie (Casati et Varzi)" },
    { id: "razi-fini", nom: "Rāzī : pas d'infini de parties, atomisme final" },
  ],
  sections: [
    {
      id: "atomes",
      titre: "Atomes, atomisme, gunk",
      blocs: [
        {
          b: "p",
          t: "Reprenons la question de la fin de la descente : a-t-on, en divisant une chose en ses parties, en ses parties de parties, etc., une dernière étape ? Cette question est ancienne (Démocrite, Aristote, les atomistes du kalām), et la méréologie la formule exactement.",
        },
        {
          b: "def",
          titre: "atome (simple)",
          t: [
            "Un **atome** (ou **simple**) est une chose qui n'a aucune partie propre : $At(x)$ abrège $∀u(P(u, x) → u = x)$.",
            "Le mot ne désigne pas les atomes de la physique : un atome méréologique est ce qui est sans partie *pour la théorie*, qu'il soit petit ou grand, ponctuel ou étendu.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'atomisme", t: "$∀x∃y(At(y) ∧ P(y, x))$ : toute chose a un atome pour partie. Pas de descente sans fin." },
            { titre: "Le gunk", t: "$∀x∃y Pp(y, x)$ : toute chose a une partie propre. Aucune chose n'est un atome : la descente ne s'arrête jamais. Le mot est de Lewis (*Parts of Classes*, 1991) : le gunk est une « matière sans grain »." },
            { titre: "Le monde mixte", t: "Rien n'interdit un monde où certaines choses ont des atomes et d'autres sont du gunk. L'atomisme et le gunk sont donc **contraires** (ils ne sont pas vrais ensemble dès qu'il y a une chose) mais non **contradictoires** : un monde mixte les rend tous deux faux." },
          ],
        },
        {
          b: "rem",
          t: "Le gunk est possible, au sens où aucune contradiction ne le rend impossible : il a des modèles (plus bas). Que la matière réelle en soit constituée est une question de physique ou de métaphysique. Sider (1993) et Zimmerman (1996) défendent la possibilité du gunk contre van Inwagen ; Arntzenius (2008) en étudie la théorie de la mesure.",
        },
        {
          b: "thm",
          nom: "Propriétés des atomes",
          t: [
            "Dans M : (1) deux atomes distincts sont disjoints ; (2) un atome $y$ est une partie de $x$ si et seulement si il chevauche $x$ ; (3) si le modèle est fini, toute chose a un atome pour partie.",
          ],
          preuve: [
            "(1) Si $z$ est une partie commune à deux atomes, $z = y$ et $z = y'$ : donc $y = y'$. (2) Si $y$ chevauche $x$, une partie commune $z$ de $y$ et de $x$ est égale à $y$ (atome), donc $P(y, x)$. L'autre sens est clair. (3) Les parties de $x$ sont en nombre fini : on en prend une, $y$, minimale pour $P$. Si $u$ était une partie propre de $y$, $u$ serait une partie de $x$ (transitivité) strictement plus petite que $y$, contre la minimalité : $y$ est un atome.",
          ],
        },
        {
          b: "piege",
          titre: "il n'y a pas de gunk fini",
          t: "Un modèle de gunk est infini : si tout élément avait une partie propre, on pourrait en descendre une chaîne sans fin, ce qui est impossible dans un ensemble fini (la transitivité et l'antisymétrie excluent les cycles). Aucune structure finie, donc aucun dessin, ne peut illustrer le gunk.",
        },
        {
          b: "evaluateur-po",
          structure: sept,
          formules: [`∃x ${At("x")}`, ATOMISME, GUNK, `∀x∀y((${At("x")} ∧ ${At("y")} ∧ x ≠ y) → ¬${O("x", "y")})`],
          legende: "Dans les sept parties non vides de {a, b, c} : il y a des atomes (a, b, c) ; l'atomisme est vrai ; le gunk est faux ; deux atomes distincts sont disjoints.",
        },
      ],
    },
    {
      id: "modeles",
      titre: "Les modèles de GEM atomique",
      blocs: [
        {
          b: "p",
          t: "On suppose ici GEM (chapitre « Sommes et fusions ») et l'atomisme. Que reste-t-il de la liberté ? Dans le cas fini, presque rien : le modèle est entièrement déterminé par le nombre d'atomes.",
        },
        {
          b: "thm",
          nom: "Les modèles atomiques d'EM",
          t: [
            "Dans EM, si toute chose a un atome pour partie, alors $P(x, y)$ si et seulement si tout atome de $x$ est un atome de $y$. Donc deux choses qui ont les mêmes atomes sont identiques.",
          ],
          preuve: "Le sens direct est clair. Réciproquement, si $¬P(x, y)$, SSP donne une partie $z$ de $x$ disjointe de $y$ ; par l'atomisme, $z$ a un atome $u$, qui est donc un atome de $x$. Ce $u$ n'est pas un atome de $y$ : sinon $z$ et $y$ auraient la partie commune $u$. Donc $x$ a un atome qui n'est pas partie de $y$.",
        },
        {
          b: "thm",
          nom: "Les modèles finis de GEM : $2ⁿ − 1$ éléments",
          t: [
            "Un modèle d'EM avec sommes binaires (en particulier de GEM) qui a $n ≥ 1$ atomes, $n$ fini, et dont tout élément a un atome, est isomorphe à l'ensemble des **parties non vides** d'un ensemble à $n$ éléments, ordonné par l'inclusion. Il a donc $2ⁿ − 1$ éléments. En particulier, tout modèle fini de GEM (qui est atomique) a un nombre d'éléments de la forme $2ⁿ − 1$ : $1, 3, 7, 15, 31, …$.",
          ],
          preuve: "On associe à chaque chose l'ensemble de ses atomes. L'application est injective (théorème précédent) et respecte l'ordre ; elle est surjective parce que, par les sommes binaires (appliquées $n − 1$ fois), tout ensemble non vide d'atomes a une fusion dont l'ensemble d'atomes est celui-là. Dans un modèle fini, tout élément a un atome (propriété (3) ci-dessus), donc le modèle est atomique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1 atome", t: "Un seul élément : l'atome lui-même. $2¹ − 1 = 1$." },
            { titre: "2 atomes", t: "Trois éléments : les deux atomes et leur réunion. $2² − 1 = 3$." },
            { titre: "3 atomes", t: "Sept éléments : le modèle du chapitre « Les systèmes méréologiques ». $2³ − 1 = 7$." },
            { titre: "4 atomes", t: "Quinze éléments : quatre atomes, six réunions de deux, quatre de trois, un tout. $2⁴ − 1 = 15$." },
          ],
        },
        {
          b: "rem",
          t: "Combien d'éléments ont exactement *k* atomes parmi *n* ? Autant que de façons de choisir *k* objets parmi *n* (le coefficient binomial). Et le nombre de couples de choses dont la première est une partie de la seconde est 3ⁿ − 2ⁿ : pour chaque atome, trois possibilités (dans les deux, seulement dans la seconde, dans aucune), en ôtant les cas où la première est vide.",
        },
        {
          b: "p",
          t: "Pour un ensemble infini d'atomes, le même raisonnement donne l'ensemble des parties non vides de cet ensemble si la fusion de n'importe quel ensemble d'atomes existe (l'axiome pluriel, en sémantique pleine) : c'est l'algèbre de Boole complète atomique type. Le schéma du premier ordre est plus faible (voir le chapitre précédent) et admet des modèles atomiques infinis qui ne sont pas de cette forme.",
        },
      ],
    },
    {
      id: "gunk",
      titre: "Sans atome : le gunk et la topologie",
      blocs: [
        {
          b: "thm",
          nom: "GEM ne tranche pas",
          t: "Ni l'atomisme ni le gunk ne sont des théorèmes de GEM. Plus précisément, GEM + atomisme et GEM + gunk sont tous deux consistants.",
          preuve: "GEM + atomisme a le modèle à trois atomes. Pour GEM + gunk, on prend l'algèbre de Boole des **ouverts réguliers** de la droite réelle (un ouvert est régulier quand il est l'intérieur de son adhérence), privée de son zéro (l'ouvert vide) : c'est une algèbre de Boole complète sans atome, et par le théorème de Tarski un modèle de GEM. Une chose y est un ouvert régulier non vide, par exemple un intervalle ouvert ; on peut toujours en prendre une moitié.",
        },
        {
          b: "p",
          t: "Dans ce modèle, **il n'y a pas de points** : un point n'est pas un ouvert non vide. Les « choses » sont des régions étendues, divisibles sans fin. C'est la tradition de Whitehead, qui voulait une géométrie dont les objets premiers sont des régions et non des points.",
        },
        {
          b: "retenir",
          t: [
            "Atome : sans partie propre. Atomisme : tout a un atome. Gunk : tout a une partie propre. Un modèle fini est atomique ; le gunk est nécessairement infini.",
            "Modèles atomiques de GEM : les parties non vides d'un ensemble ; fini à $n$ atomes : $2ⁿ − 1$ éléments.",
            "Modèle sans atome : les ouverts réguliers de la droite réelle (sans 0). GEM ne tranche pas.",
          ],
        },
      ],
    },
    {
      id: "mereotopologie",
      titre: "La méréotopologie",
      blocs: [
        {
          b: "p",
          t: "La méréologie pure ne sait pas qu'un mur touche le plafond ni que la mer est entourée de côtes : elle n'a ni **contact**, ni **frontière**, ni **intérieur**. La **méréotopologie** (Casati et Varzi, *Parts and Places*, 1999) ajoute à la partie une relation de **connexion** (deux choses sont connectées quand elles se touchent ou se chevauchent) et en tire un vocabulaire topologique : contact externe, partie tangentielle ou non tangentielle, intérieur, fermeture.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Origines", t: "Whitehead (1929) fonde la géométrie sur des régions étendues et leurs connexions ; Clarke (1981) en donne une axiomatique ; le calcul de connexion entre régions (RCC, Randell, Cui et Cohn, 1992) en est une version courante en intelligence artificielle." },
            { titre: "Le problème de la frontière", t: "Deux carrés voisins se touchent. Si chacun contient son bord, ils *partagent* le bord commun, donc se chevauchent ; si aucun ne le contient, une ligne n'appartient à rien. Brentano soutenait que les frontières sont des entités dépendantes, que deux touts voisins ont chacun la leur, et que ces deux frontières *coïncident* ; la méréotopologie discute ces choix." },
            { titre: "Lien avec le gunk", t: "Un modèle sans atome en termes d'ouverts réguliers (voir plus haut) évite les frontières comme parties : deux régions qui se touchent n'ont pas de partie commune. La théorie des régions de Whitehead est donc une théorie du gunk." },
          ],
        },
        {
          b: "rem",
          t: "La méréotopologie dépasse GEM : elle ajoute une relation primitive. Ce chapitre se contente de la citer. Elle pose en particulier que « chevaucher » et « se toucher » sont deux relations différentes, ce que la méréologie pure ne peut pas exprimer.",
        },
      ],
    },
    {
      id: "razi",
      titre: "Rāzī et l'infini de parties",
      blocs: [
        {
          b: "p",
          t: "L'atomisme a une longue histoire en pays d'islam : les théologiens du kalām soutiennent que le corps est composé d'atomes indivisibles (*al-juzʾ alladhī lā yatajazzaʾ*), alors que les philosophes avicenniens (falāsifa) défendent la divisibilité à l'infini du corps. Fakhr al-Dīn al-Rāzī tient les deux discours : d'après l'étude de Zamboni (2025), il énonce deux propriétés de la relation partie-tout qui concernent l'infini, puis finit par rejeter la divisibilité infinie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "[6] Pas de complexité infinie", t: "Une chose composée se décompose en parties, puis en parties de ces parties, mais la descente est finie et s'achève sur des simples." },
            { titre: "[7] Pas d'infini numérique de parties", t: "Une chose ne peut pas avoir un nombre infini de parties. Rāzī avance des arguments : l'infini serait inconnaissable (argument qu'il juge lui-même faible) ; un nombre est pair ou impair (parité) ; la divisibilité ; et surtout l'impossibilité des séries infinies essentiellement ordonnées (de dépendance ou de causalité)." },
            { titre: "Une tension", t: "Il défend aussi la preuve avicennienne « des véridiques », qui traite une série infinie de causes contingentes comme un tout. Sa réponse : pour qu'il y ait une somme, il suffit de n'exclure aucun élément, la finitude n'est pas requise. Les interprètes y voient soit une compatibilité de façade, soit une défense purement dialectique." },
          ],
        },
        {
          b: "rem",
          t: "On le voit : c'est une prise de position **atomiste**, au sens de ce chapitre (la descente s'arrête), et contraire au gunk. Les corps homogènes lui posent un problème à part (leurs parties ne seraient que potentielles) ; selon Zamboni, ces difficultés se résolvent par l'abandon final de la divisibilité infinie. Rien de cela n'est une démonstration formelle : on rapproche la thèse de l'atomisme moderne, on ne lui attribue pas la théorie des modèles.",
        },
      ],
    },
  ],
  exercices: [
    { id: "t01", niveau: 1, notions: ["atome"], type: "qcm", question: "Qu'est-ce qu'un atome méréologique ?", options: [
      { t: "Une chose qui n'a aucune partie propre.", juste: true, pourquoi: "C'est la définition : $∀u(P(u, x) → u = x)$." },
      { t: "Une particule de la physique.", pourquoi: "La notion est purement formelle ; un « atome » peut être grand." },
      { t: "Une chose qui n'est partie de rien.", pourquoi: "Ce serait un sommet, non un atome." },
      { t: "Une chose disjointe de tout le reste.", pourquoi: "Un atome est une partie de bien des choses." },
    ] },
    { id: "t02", niveau: 2, notions: ["atome"], type: "formaliser", phrase: "a est un atome : aucune chose n'est une partie propre de a.", dictionnaire: { P: "x est une partie de y", a: "la chose a" }, attendue: "∀u(P(u, a) → u = a)" },
    { id: "t03", niveau: 2, notions: ["atomisme"], type: "formaliser", phrase: "Toute chose a un atome pour partie.", dictionnaire: { P: "x est une partie de y" }, attendue: ATOMISME },
    { id: "t04", niveau: 2, notions: ["gunk"], type: "formaliser", phrase: "Toute chose a une partie propre.", dictionnaire: { P: "x est une partie de y" }, attendue: GUNK },
    { id: "t05", niveau: 1, notions: ["atome"], type: "modele", structure: sept, formule: `∃x ${At("x")}`, consigne: "Dans les sept parties non vides de trois atomes, y a-t-il un atome ?" },
    { id: "t06", niveau: 2, notions: ["atomisme"], type: "modele", structure: sept, formule: ATOMISME, consigne: "L'atomisme est-il vrai dans ce modèle ?" },
    { id: "t07", niveau: 2, notions: ["gunk", "fini"], type: "modele", structure: sept, formule: GUNK, consigne: "Le gunk est-il vrai dans ce modèle ?" },
    { id: "t08", niveau: 3, notions: ["fini"], type: "vraifaux", affirmation: "Dans un modèle fini de M, toute chose a un atome pour partie.", juste: true, pourquoi: "Parmi les parties de $x$, en nombre fini, on en prend une minimale pour l'ordre : elle n'a pas de partie propre, c'est un atome." },
    { id: "t09", niveau: 3, notions: ["gunk", "fini"], type: "vraifaux", affirmation: "Il existe un modèle fini de M où tout a une partie propre.", juste: false, pourquoi: "On pourrait descendre sans fin une chaîne de parties propres : dans un ensemble fini, ce serait un cycle, que la transitivité et l'asymétrie interdisent." },
    { id: "t10", niveau: 1, notions: ["gunk"], type: "qcm", question: "Qui a introduit le mot « gunk » en méréologie ?", options: [
      { t: "David Lewis, dans *Parts of Classes* (1991)", juste: true, pourquoi: "Il désigne ainsi une matière dont toute partie a elle-même des parties." },
      { t: "Leśniewski, en 1916", pourquoi: "Il n'a pas parlé de gunk." },
      { t: "Tarski, en 1935", pourquoi: "Il caractérise les modèles, mais n'emploie pas ce mot." },
      { t: "Husserl, en 1901", pourquoi: "Le mot n'existe pas encore." },
    ] },
    { id: "t11", niveau: 2, notions: ["atome"], type: "nombre", question: "Combien d'atomes y a-t-il dans les sept parties non vides de {a, b, c} ?", reponse: 3, pourquoi: "Les atomes sont les trois éléments sans partie propre : $a$, $b$, $c$." },
    { id: "t12", niveau: 2, notions: ["modeles"], type: "nombre", question: "Combien d'éléments a un modèle de GEM avec exactement 4 atomes (et tout atomique) ?", reponse: 15, pourquoi: "$2⁴ − 1 = 15$ : les parties non vides d'un ensemble à quatre éléments." },
    { id: "t13", niveau: 3, notions: ["modeles"], type: "nombre", question: "Un modèle fini de GEM a 31 éléments. Combien a-t-il d'atomes ?", reponse: 5, pourquoi: "$2ⁿ − 1 = 31$ donne $n = 5$." },
    { id: "t14", niveau: 3, notions: ["modeles"], type: "nombre", question: "Dans un modèle de GEM atomique à 5 atomes, combien d'éléments ont exactement 2 atomes ?", reponse: 10, pourquoi: "Le nombre de façons de choisir 2 atomes parmi 5 : 5 × 4 / 2 = 10." },
    { id: "t15", niveau: 4, notions: ["modeles"], type: "nombre", question: "Dans les sept parties non vides de trois atomes, combien de couples ordonnés de choses vérifient $P(x, y)$ ?", reponse: 19, pourquoi: "On compte, pour chaque tout $y$, ses parties non vides : trois atomes (1 chacun), trois couples d'atomes (3 chacun) et le tout (7), soit $3 + 9 + 7 = 19 = 3³ − 2³$." },
    { id: "t16", niveau: 3, notions: ["modeles"], type: "vraifaux", affirmation: "Dans EM atomique, deux choses qui ont les mêmes atomes sont identiques.", juste: true, pourquoi: "Si $¬P(x, y)$, SSP donne une partie de $x$ disjointe de $y$, qui a un atome ; cet atome est un atome de $x$ qui n'est pas un atome de $y$." },
    { id: "t17", niveau: 3, notions: ["modeles", "atome"], type: "contremodele", vraies: [R, A, T, SSP, `∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z ∧ ${At("x")} ∧ ${At("y")} ∧ ${At("z")})`], fausses: [], consigne: "Construis un modèle d'EM avec au moins trois atomes distincts." },
    { id: "t18", niveau: 3, notions: ["atomisme", "modeles"], type: "contremodele", vraies: [R, A, T, ATOMISME], fausses: [SSP], consigne: "Construis un modèle de M où l'atomisme est vrai et SSP est fausse : l'atomisme seul n'entraîne pas la supplémentation forte." },
    { id: "t19", niveau: 3, notions: ["atome"], type: "validite", premisses: [R, A, T], conclusion: `∀x∀y((${At("x")} ∧ ${At("y")} ∧ x ≠ y) → ¬${O("x", "y")})`, consigne: "Deux atomes distincts sont-ils toujours disjoints dans un ordre partiel ?" },
    { id: "t20", niveau: 3, notions: ["atome"], type: "vraifaux", affirmation: "Dans M, un atome est partie d'une chose si et seulement si il la chevauche.", juste: true, pourquoi: "Si l'atome chevauche $x$, une partie commune est égale à l'atome (il n'a pas de partie propre), donc l'atome est partie de $x$." },
    { id: "t21", niveau: 4, notions: ["independance"], type: "vraifaux", affirmation: "GEM démontre qu'il existe au moins un atome.", juste: false, pourquoi: "L'algèbre des ouverts réguliers de la droite réelle, privée de 0, est un modèle de GEM sans atome." },
    { id: "t22", niveau: 4, notions: ["independance"], type: "vraifaux", affirmation: "GEM démontre qu'il n'existe aucun atome.", juste: false, pourquoi: "Les parties non vides de trois atomes forment un modèle de GEM avec des atomes." },
    { id: "t23", niveau: 3, notions: ["topologie"], type: "qcm", question: "Quel est un modèle de GEM sans atome ?", options: [
      { t: "Les ouverts réguliers non vides de la droite réelle, ordonnés par l'inclusion.", juste: true, pourquoi: "C'est une algèbre de Boole complète sans atome." },
      { t: "Les parties non vides d'un ensemble fini.", pourquoi: "Elles ont des atomes (les singletons)." },
      { t: "Les points de la droite réelle.", pourquoi: "Un point est un atome : il n'a pas de partie propre." },
      { t: "Les entiers naturels, ordonnés par divisibilité.", pourquoi: "Ce n'est pas un modèle de GEM (pas de supplémentation)." },
    ] },
    { id: "t24", niveau: 3, notions: ["topologie"], type: "vraifaux", affirmation: "Dans le modèle des ouverts réguliers de la droite, un point est une chose.", juste: false, pourquoi: "Un point n'est pas un ouvert non vide : les choses sont des régions étendues." },
    { id: "t25", niveau: 4, notions: ["topologie", "gunk"], type: "qcm", question: "Pourquoi la théorie de Whitehead des régions est-elle une théorie du gunk ?", options: [
      { t: "Parce que ses objets premiers sont des régions divisibles sans fin et non des points.", juste: true, pourquoi: "Dans ce cadre, le point n'est pas un objet : c'est une idéalisation." },
      { t: "Parce qu'elle nie l'existence de l'espace.", pourquoi: "Elle décrit l'espace, par des régions." },
      { t: "Parce qu'elle admet des atomes de volume nul.", pourquoi: "Ce serait des points." },
      { t: "Parce qu'elle rejette la transitivité.", pourquoi: "Elle la conserve." },
    ] },
    { id: "t26", niveau: 2, notions: ["mereotopologie"], type: "qcm", question: "Que ne peut pas exprimer la méréologie pure ?", options: [
      { t: "Que deux choses disjointes se touchent.", juste: true, pourquoi: "Elle n'a ni contact, ni frontière : c'est l'objet de la méréotopologie." },
      { t: "Que deux choses se chevauchent.", pourquoi: "C'est $O$, défini à partir de $P$." },
      { t: "Qu'une chose est une partie propre d'une autre.", pourquoi: "C'est $Pp$." },
      { t: "Qu'une chose est une somme de deux autres.", pourquoi: "C'est la fusion de GEM." },
    ] },
    { id: "t27", niveau: 2, notions: ["mereotopologie"], type: "vraifaux", affirmation: "Chevaucher et se toucher sont la même relation.", juste: false, pourquoi: "Deux pays voisins se touchent sans forcément avoir de partie commune ; la méréologie pure ne dit rien du contact." },
    { id: "t28", niveau: 3, notions: ["mereotopologie"], type: "qcm", question: "Quel ouvrage de 1999 présente la méréotopologie ?", options: [
      { t: "*Parts and Places*, de Casati et Varzi", juste: true, pourquoi: "Il relie partie, lieu et frontière." },
      { t: "*Parts*, de Simons", pourquoi: "Il date de 1987 et traite de la méréologie." },
      { t: "*Material Beings*, de van Inwagen", pourquoi: "Il date de 1990 et traite de la composition." },
      { t: "*Parts of Classes*, de Lewis", pourquoi: "Il date de 1991." },
    ] },
    { id: "t29", niveau: 3, notions: ["razi-fini"], type: "vraifaux", affirmation: "Rāzī conclut finalement à la divisibilité infinie des corps.", juste: false, pourquoi: "Il renonce à la divisibilité infinie au profit de l'atomisme, en tension avec les avicenniens." },
    { id: "t30", niveau: 3, notions: ["razi-fini"], type: "qcm", question: "Quelle thèse de Rāzī est la plus proche de la négation du gunk ?", options: [
      { t: "Aucune chose n'a un nombre infini de parties, et la descente s'achève sur des simples.", juste: true, pourquoi: "C'est la propriété [7] couplée à [6]." },
      { t: "Une partie n'est jamais un attribut.", pourquoi: "Cela concerne la distinction partie/attribut." },
      { t: "Un tout est la somme de ses parties.", pourquoi: "C'est le réductionnisme, étudié au chapitre suivant." },
      { t: "Un attribut vrai de chaque partie est vrai du tout.", pourquoi: "Il dit que le transfert des prédicats est contingent." },
    ] },
    { id: "t31", niveau: 4, notions: ["razi-fini"], type: "vraifaux", affirmation: "Pour Rāzī, l'argument de l'inconnaissabilité de l'infini est un argument décisif contre l'infini de parties.", juste: false, pourquoi: "Rāzī le juge lui-même faible, rhétorique ; il s'appuie plutôt sur l'impossibilité des séries infinies essentiellement ordonnées." },
    { id: "t32", niveau: 5, notions: ["modeles"], type: "qcm", question: "Quelle est l'explication de « 2ⁿ − 1 » comme taille des modèles finis de GEM ?", options: [
      { t: "Chaque chose est repérée par l'ensemble non vide de ses atomes, et chaque ensemble non vide d'atomes a une fusion : on a les parties non vides d'un ensemble à $n$ éléments.", juste: true, pourquoi: "Injectivité par SSP et l'atomisme, surjectivité par la fusion." },
      { t: "Chaque atome double le nombre d'éléments, et on retire le zéro.", pourquoi: "Cela redonne le nombre mais n'explique pas pourquoi les éléments sont des ensembles d'atomes." },
      { t: "Chaque chose est une partie de $n$ autres.", pourquoi: "Ce n'est pas vrai en général." },
      { t: "C'est un fait sans explication.", pourquoi: "Il se démontre à partir des axiomes." },
    ] },
  ],
};
