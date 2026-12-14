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
    { id: "agem", nom: "AGEM : l'axiomatisation directe de la méréologie atomique (SF1, SF3, SF4, SF5) et les noms des paliers" },
    { id: "bases", nom: "Extensionnalité sans atome : les bases (SF6 à SF9) et ĀGEM" },
    { id: "razi-infini-args", nom: "Rāzī : les deux étages de l'argumentation contre l'infini (inconnaissabilité, parité, divisibilité, séries ordonnées)" },
    { id: "razi-potentielles", nom: "Rāzī : parties potentielles, pseudo-parties, atomisme final" },
    { id: "razi-somme-infini", nom: "Rāzī : « somme » et « infini » (objection, retour, lectures)" },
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
            "Un **atome** (ou **simple**) est une chose qui n'a aucune partie propre : $At(x)$ abrège $∀u(P(u, x) → u = x)$, qu'on lit « toute partie de $x$ est $x$ lui-même ».",
            "Le mot ne désigne pas les atomes de la physique : un atome méréologique est ce qui est sans partie *pour la théorie*, qu'il soit petit ou grand, ponctuel ou étendu. Dans une théorie des constructions en Lego, par exemple, chaque brique est un atome : on ne compte pas ses morceaux de plastique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'atomisme", t: "$∀x∃y(At(y) ∧ P(y, x))$ : toute chose a un atome pour partie. Pas de descente sans fin." },
            { titre: "Le gunk", t: "$∀x∃y Pp(y, x)$ : toute chose a une partie propre. Aucune chose n'est un atome : la descente ne s'arrête jamais, comme un segment de droite a une moitié, qui a elle-même une moitié, et ainsi sans fin. Le mot est de Lewis (*Parts of Classes*, 1991) : le gunk est une « matière sans grain »." },
            { titre: "Le monde mixte", t: "Rien n'interdit un monde où certaines choses ont des atomes et d'autres sont du gunk. L'atomisme et le gunk sont donc **contraires** (ils ne sont pas vrais ensemble dès qu'il y a une chose) mais non **contradictoires** : un monde mixte les rend tous deux faux." },
          ],
        },
        {
          b: "rem",
          t: "La méréologie ne décide pas s'il y a des atomes : c'est une décision **extra-méréologique**, une décision de métaphysique. Le débat prend la forme d'une question : y a-t-il un niveau fondamental de la réalité (Bohn 2009) ? Les partisans des atomes, ou « simples ontologiques », les briques de la réalité (Markosian 1998, McDaniel 2007, Scala 2002), disent oui. Les partisans du gunk, selon lesquels le monde est divisible sans fin en parties toujours plus petites (Arntzenius 2012, McDaniel 2006, Sider 1993, Zimmerman 1996), disent non.",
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
            "Dans EM, si toute chose a un atome pour partie, alors $P(x, y)$ si et seulement si tout atome de $x$ est un atome de $y$. Donc deux choses qui ont les mêmes atomes sont identiques : c'est l'**extensionnalité atomique**, que la littérature numérote SF5 (SF1 étant l'atomisme lui-même) ; elle découle de SF3 ci-dessous.",
          ],
          preuve: "Le sens direct est clair. Réciproquement, si $¬P(x, y)$, SSP donne une partie $z$ de $x$ disjointe de $y$ ; par l'atomisme, $z$ a un atome $u$, qui est donc un atome de $x$. Ce $u$ n'est pas un atome de $y$ : sinon $z$ et $y$ auraient la partie commune $u$. Donc $x$ a un atome qui n'est pas partie de $y$.",
        },
        {
          b: "h",
          t: "Axiomatiser directement l'atomisme : AGEM",
        },
        {
          b: "p",
          t: "On peut aussi axiomatiser directement la méréologie atomique. **SF1** est l'atomisme (toute chose a un atome pour partie). **SF3** dit qu'une chose dont tous les atomes sont parties de $y$ est elle-même partie de $y$ : $∀x∀y(∀u((At(u) ∧ P(u, x)) → P(u, y)) → P(x, y))$. Elle remplace SSP. **SF4** dit que, s'il y a des $F$, il existe un objet dont les atomes sont exactement ceux qui sont atomes d'un $F$ : $∃xF(x) → ∃z∀u(At(u) → (P(u, z) ↔ ∃x(F(x) ∧ P(u, x))))$. Elle remplace la somme générale. Avec les axiomes de MM et SF1, SF3 et SF4 forment le système **AGEM**.",
        },
        {
          b: "piege",
          titre: "ne pas oublier SF1",
          t: "On résume parfois AGEM par « MM + SF3 + SF4 » : c'est un oubli. Sans SF1, un objet sans atome serait partie de tout objet, car la condition de SF3 (« tous ses atomes sont parties de $y$ ») serait alors trivialement satisfaite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les paliers de l'exposition du système S", t: "**M** (*Core Mereology*), **MM** (*Minimal Mereology*), **EM** (*Extensional Mereology*) et **GEM** (*General Extensional Mereology*) sont les paliers vus aux chapitres précédents." },
            { titre: "AGEM", t: "GEM + atomisme : *Atomistic General Extensional Mereology*." },
            { titre: "ĀGEM", t: "GEM + gunk : *Atomeless General Extensional Mereology*, notée aussi AGEM avec une barre." },
          ],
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
          preuve: "GEM + atomisme a le modèle à trois atomes. Pour GEM + gunk, on prend l'algèbre de Boole des **ouverts réguliers** de la droite réelle (un ouvert est régulier quand il est l'intérieur de son adhérence), privée de son zéro (l'ouvert vide) : c'est une algèbre de Boole complète sans atome, et par le théorème de Tarski un modèle de GEM. Une chose y est un ouvert régulier non vide, par exemple un intervalle ouvert ; on peut toujours en prendre une moitié. (Un ouvert régulier n'a pas de « fente » : la réunion de ]0, 1[ et de ]1, 2[ n'est pas régulière, car il lui manque le point 1 ; dans ce modèle, la fusion de ]0, 1[ et de ]1, 2[ est ]0, 2[ tout entier.)",
        },
        {
          b: "h",
          t: "Garder l'extensionnalité sans atome : les bases",
        },
        {
          b: "p",
          t: "Comment garder l'extensionnalité quand il n'y a pas d'atomes ? On choisit un prédicat $F$, appelé **base**, qui joue le rôle des atomes. **SF6** : tout objet a une partie de base, $∀x∃y(F(y) ∧ P(y, x))$. **SF7** : deux objets qui ont les mêmes parties de base sont identiques, $∀x∀y(∀z(F(z) → (P(z, x) ↔ P(z, y))) → x = y)$. SF6 remplace SF1 et SF7 remplace SF5. Les objets de base peuvent être eux-mêmes divisibles : la base n'est qu'un repère d'identité, non une dernière étape. Attention : SF6 et SF7 n'excluent pas qu'il y ait des atomes ; pour une théorie sans atome, il faut y ajouter l'absence d'atomes (SF2), $∀x∃y(P(y, x) ∧ ¬P(x, y))$.",
        },
        {
          b: "p",
          t: "On peut relativiser la base à un type d'objets $G$. **SF8** : tout objet de type $G$ a une partie $F$, $∀x(G(x) → ∃y(F(y) ∧ P(y, x)))$. **SF9** : deux objets de type $G$ qui ont les mêmes parties $F$ sont identiques, $∀x∀y((G(x) ∧ G(y) ∧ ∀z(F(z) → (P(z, x) ↔ P(z, y)))) → x = y)$. Exemples : les composants manufacturés ($F$) forment une base pour les machines ($G$) ; les cellules ($F$) forment une base pour les organismes ($G$). Le système sans atome obtenu en s'appuyant sur ces bases est appelé ĀGEM ; comme SF8 et SF9 n'imposent pas l'absence d'atomes, celle-ci reste à poser à part.",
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
          b: "h",
          t: "Deux étages contre l'infini",
        },
        {
          b: "p",
          t: "L'argumentation de Rāzī contre l'infini se joue à deux étages. **[a]** Contre **tous** les infinis numériques : un argument principal (l'infini est inconnaissable, et ce qui est inconnaissable n'existe pas) et deux arguments accessoires (la parité et la divisibilité). **[b]** Contre les infinis **essentiellement ordonnés**, ceux où chaque terme dépend du suivant (dépendance, causalité). [b] est plus étroit mais plus solide ; [a] est plus général mais fragile.",
        },
        {
          b: "p",
          t: "**L'argument de [6].** Si les parties de premier ordre d'une chose sont composées, elles se décomposent en parties de second ordre ; ou bien l'on arrive à des simples (pas de complexité infinie), ou bien l'on admet un nombre infini de parties, que Rāzī rejette par [7]. Même si l'on admettait les infinis numériques, [6] tiendrait : toute multiplicité, finie ou infinie, est faite d'unités simples en elles-mêmes, de sorte qu'une complexité infinie, sans unités simples, reste incohérente.",
        },
        {
          b: "p",
          t: "**L'argument principal de [a] : l'inconnaissabilité.** Thèse : il n'existe pas de tout aux parties infiniment nombreuses.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout ce qui existe est connaissable.",
            "Un ensemble infini de parties ne peut être parcouru ni évoqué dans l'esprit dans le détail.",
            "Donc il est inconnaissable.",
            "Donc il n'existe pas.",
          ],
        },
        {
          b: "rem",
          titre: "la prémisse faible",
          t: "La première prémisse est mal justifiée. Elle ne peut pas signifier « connaissable par tout esprit », puisque Rāzī admet que Dieu connaît les infinis (*Arbaʿīn*, *Maṭālib*) ; elle ne peut que dire « connaissable par l'esprit humain ». Or rien n'interdit qu'une chose soit hors de la portée de l'esprit humain : l'argument joue sur deux sens de « connaissable ». Rāzī reconnaît lui-même (*Sharḥ al-Ishārāt*) qu'il s'agit d'un argument rhétorique, non d'une démonstration.",
        },
        {
          b: "p",
          t: "**Les deux arguments accessoires.** Parité : tout nombre est pair ou impair ; l'infini n'est ni pair ni impair ; donc l'infini n'est pas un nombre existant. Divisibilité : un nombre se divise en portions plus petites ; l'infini non ; même conclusion. Rāzī admet que ces arguments échouent si l'on adopte les principes de la falsafa, pour lesquels l'infini en acte n'a pas à se comporter comme un nombre : on doit donc douter de son engagement envers eux.",
        },
        {
          b: "rem",
          titre: "le sophisme de l'infini traité comme un nombre",
          t: "C'est le sophisme classique qui traite l'infini comme un nombre fini. Cantor distingue les cardinaux finis des cardinaux infinis : pour un cardinal infini *κ*, on a *κ + κ = κ* et *κ + 1 = κ*. Le même cardinal est donc à la fois la somme de deux parts égales (« pair ») et celle de deux parts égales plus une unité (« impair ») ; la dichotomie « l'un ou l'autre, jamais les deux » n'est propre qu'aux nombres finis, sans que cela soit contradictoire.",
        },
        {
          b: "p",
          t: "**Ce que [b] exclut, et ce qu'il n'exclut pas.** [b] interdit une espèce dont la définition aurait une suite infinie de genres et de différences emboîtés, chaque genre dépendant du suivant. Il n'interdit pas, à lui seul, un corps fait d'une infinité d'atomes indépendants les uns des autres : c'est pourquoi Rāzī a besoin de [a] pour exclure l'infini numérique en général, et que, faute d'argument décisif pour [a], sa conclusion reste fragile. Bilan de l'étude de Zamboni : l'inconnaissabilité étant insuffisante, Rāzī n'exclut pas de façon décisive un tout infini ; il exclut seulement les séries essentiellement ordonnées. Restent possibles, du point de vue de ses arguments, les nombres infinis et les corps infiniment étendus.",
        },
        {
          b: "h",
          t: "Corps homogènes, parties potentielles, pseudo-parties",
        },
        {
          b: "p",
          t: "Dans le *Mabāḥith* et le *Mulakhkhaṣ*, Rāzī concède que certains corps homogènes n'ont que des parties **potentielles** (non actuelles), à la manière avicennienne qui nie l'atomisme. Or une partie potentielle n'existe pas encore en acte : elle ne précède pas le tout en existence, ce qui viole [2] ; et on la définit à partir du tout (la moitié de ce corps), donc elle suit le tout en connaissance, ce qui viole [1]. Même des parties réelles posent un problème : le « doigt humain » existe réellement, mais on ne peut le définir qu'à partir de l'humain (c'est le doigt d'un homme) ; sa connaissance dépend du tout, il est donc conceptuellement postérieur, contre [1].",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première lecture : des pseudo-parties", t: "Rāzī emploie « partie » au sens large, pour des choses **semblables** à des parties. Le « doigt humain » ressemble à une partie de l'homme en général, puisqu'il est partie de l'« homme parfait », qui lui ressemble ; les parties potentielles ressemblent à des parties parce qu'elles résultent de la même opération : couper un corps." },
            { titre: "Seconde lecture : une méréologie avicennisée, abandonnée", t: "Ces passages exposent une méréologie avicennisée que Rāzī a finalement rejetée, en rejetant son principe, à savoir que les corps ont des parties potentielles. C'est cette lecture que retient l'auteur de l'étude dans sa conclusion." },
          ],
        },
        {
          b: "h",
          t: "Somme et infini : l'objection et la réponse",
        },
        {
          b: "p",
          t: "Rāzī tient deux énoncés : aucun tout n'a un nombre infini de parties (les infinis numériques sont impossibles), et la série infinie des causes contingentes peut être prise comme une somme (dans la preuve des véridiques, *burhān al-ṣiddīqīn*). Il faut ou bien les réconcilier, ou bien admettre une dissonance. L'objection tirée du *Mulakhkhaṣ* : la somme ne se conçoit que sur la base du fini ; l'infini ne peut recevoir d'attributs conçus à partir du fini ; donc on ne peut parler de la somme d'une infinité de causes qu'après avoir prouvé qu'elles sont finies ; mais, si leur finitude était prouvée, la preuve des véridiques ne serait plus nécessaire. L'argument se retourne : il rend la preuve inutile ou circulaire.",
        },
        {
          b: "p",
          t: "La réponse de Rāzī est un argument *ad hominem* : celui qui soutient que la série de causes est infinie attribue « infini » à la série dans son ensemble, non à chacun de ses éléments (aucun élément n'est infini). Il la traite donc déjà comme un tout, une somme. L'objection, si elle valait, détruirait la thèse même de l'infinité des causes. Quant à la compatibilité, une première lecture dit que « tout » et « infini » ne se contredisent pas à première vue, ce qui suffit pour que la preuve en fasse un usage hypothétique ; l'incompatibilité n'apparaît qu'après un autre raisonnement (l'inconnaissabilité de l'infini). Conséquence : les deux classes, celle des touts et celle des infinis numériques, n'ont aucun élément commun.",
        },
        {
          b: "rem",
          t: "On le voit : c'est une prise de position **atomiste**, au sens de ce chapitre (la descente s'arrête), et contraire au gunk. Selon Zamboni, les difficultés des corps homogènes se résolvent par l'abandon final de la divisibilité infinie. Rien de cela n'est une démonstration formelle : on rapproche la thèse de l'atomisme moderne, on ne lui attribue pas la théorie des modèles.",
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
    { id: "at21", niveau: 1, notions: ["atome"], type: "qcm", question: "Que dit la formule $∀u(P(u, a) → u = a)$ ?", options: [
      { t: "Toute partie de $a$ est $a$ lui-même : $a$ est un atome.", juste: true, pourquoi: "« Pour toute chose $u$, si $u$ est une partie de $a$, alors $u$ est $a$ » : $a$ n'a pas de partie propre." },
      { t: "$a$ est une partie de toute chose.", pourquoi: "Ce serait $∀u P(a, u)$." },
      { t: "$a$ n'a aucune partie.", pourquoi: "$a$ a au moins une partie, lui-même : la partie au sens large est réflexive." },
      { t: "Il existe une chose égale à $a$.", pourquoi: "Ce serait $∃u(u = a)$, toujours vrai ; la formule dit beaucoup plus." },
    ] },
    { id: "t05", niveau: 1, notions: ["atome"], type: "modele", structure: sept, formule: `∃x ${At("x")}`, consigne: "Dans les sept parties non vides de trois atomes, y a-t-il un atome ?" },
    { id: "t10", niveau: 1, notions: ["gunk"], type: "qcm", question: "Qui a introduit le mot « gunk » en méréologie ?", options: [
      { t: "David Lewis, dans *Parts of Classes* (1991)", juste: true, pourquoi: "Il désigne ainsi une matière dont toute partie a elle-même des parties." },
      { t: "Leśniewski, en 1916", pourquoi: "Il n'a pas parlé de gunk." },
      { t: "Tarski, en 1935", pourquoi: "Il caractérise les modèles, mais n'emploie pas ce mot." },
      { t: "Husserl, en 1901", pourquoi: "Le mot n'existe pas encore." },
    ] },
    { id: "t02", niveau: 2, notions: ["atome"], type: "formaliser", phrase: "a est un atome : aucune chose n'est une partie propre de a.", dictionnaire: { P: "x est une partie de y", a: "la chose a" }, attendue: "∀u(P(u, a) → u = a)" },
    { id: "t03", niveau: 2, notions: ["atomisme"], type: "formaliser", phrase: "Toute chose a un atome pour partie.", dictionnaire: { P: "x est une partie de y" }, attendue: ATOMISME },
    { id: "t04", niveau: 2, notions: ["gunk"], type: "formaliser", phrase: "Toute chose a une partie propre.", dictionnaire: { P: "x est une partie de y" }, attendue: GUNK },
    { id: "t06", niveau: 2, notions: ["atomisme"], type: "modele", structure: sept, formule: ATOMISME, consigne: "L'atomisme est-il vrai dans ce modèle ?" },
    { id: "t07", niveau: 2, notions: ["gunk", "fini"], type: "modele", structure: sept, formule: GUNK, consigne: "Le gunk est-il vrai dans ce modèle ?" },
    { id: "t11", niveau: 2, notions: ["atome"], type: "nombre", question: "Combien d'atomes y a-t-il dans les sept parties non vides de {a, b, c} ?", reponse: 3, pourquoi: "Les atomes sont les trois éléments sans partie propre : $a$, $b$, $c$." },
    { id: "t12", niveau: 2, notions: ["modeles"], type: "nombre", question: "Combien d'éléments a un modèle de GEM avec exactement 4 atomes (et tout atomique) ?", reponse: 15, pourquoi: "$2⁴ − 1 = 15$ : les parties non vides d'un ensemble à quatre éléments." },
    { id: "t26", niveau: 2, notions: ["mereotopologie"], type: "qcm", question: "Que ne peut pas exprimer la méréologie pure ?", options: [
      { t: "Que deux choses disjointes se touchent.", juste: true, pourquoi: "Elle n'a ni contact, ni frontière : c'est l'objet de la méréotopologie." },
      { t: "Que deux choses se chevauchent.", pourquoi: "C'est $O$, défini à partir de $P$." },
      { t: "Qu'une chose est une partie propre d'une autre.", pourquoi: "C'est $Pp$." },
      { t: "Qu'une chose est une somme de deux autres.", pourquoi: "C'est la fusion de GEM." },
    ] },
    { id: "t27", niveau: 2, notions: ["mereotopologie"], type: "vraifaux", affirmation: "Chevaucher et se toucher sont la même relation.", juste: false, pourquoi: "Deux pays voisins se touchent sans forcément avoir de partie commune ; la méréologie pure ne dit rien du contact." },
    { id: "at02", niveau: 2, notions: ["agem"], type: "qcm", question: "Que signifie AGEM ?", options: [
      { t: "GEM + atomisme (*Atomistic General Extensional Mereology*).", juste: true, pourquoi: "Le A de AGEM est celui d'*atomistic*." },
      { t: "GEM + gunk.", pourquoi: "C'est ĀGEM, avec une barre, *atomeless*." },
      { t: "M + supplémentation faible.", pourquoi: "C'est MM." },
      { t: "EM + somme binaire.", pourquoi: "Ce n'est pas un palier nommé de l'exposition de Simons." },
    ] },
    { id: "at08", niveau: 2, notions: ["independance"], type: "qcm", question: "Le choix entre atomisme et gunk est, d'après ce chapitre, une décision…", options: [
      { t: "extra-méréologique, de métaphysique.", juste: true, pourquoi: "GEM ne tranche pas : il a des modèles atomiques et des modèles sans atome." },
      { t: "qui découle de la supplémentation forte.", pourquoi: "SSP est vrai dans les deux sortes de modèles." },
      { t: "qui découle de la transitivité de la partie.", pourquoi: "Elle est vraie dans les deux." },
      { t: "qu'un théorème de GEM règle.", pourquoi: "C'est exactement ce que GEM ne fait pas." },
    ] },
    { id: "at11", niveau: 2, notions: ["razi-infini-args"], type: "qcm", question: "Contre quels infinis l'étage [b] de l'argumentation de Rāzī argumente-t-il ?", options: [
      { t: "Les infinis essentiellement ordonnés, où chaque terme dépend du suivant (dépendance, causalité).", juste: true, pourquoi: "[b] est plus étroit mais plus solide." },
      { t: "Tous les infinis numériques.", pourquoi: "C'est l'étage [a]." },
      { t: "Seulement l'infini des nombres pairs.", pourquoi: "Aucun étage ne se limite à cela." },
      { t: "Aucun : [b] ne concerne que les corps.", pourquoi: "[b] porte sur les séries de dépendance ou de causalité." },
    ] },
    { id: "t08", niveau: 3, notions: ["fini"], type: "vraifaux", affirmation: "Dans un modèle fini de M, toute chose a un atome pour partie.", juste: true, pourquoi: "Parmi les parties de $x$, en nombre fini, on en prend une minimale pour l'ordre : elle n'a pas de partie propre, c'est un atome." },
    { id: "t09", niveau: 3, notions: ["gunk", "fini"], type: "vraifaux", affirmation: "Il existe un modèle fini de M où tout a une partie propre.", juste: false, pourquoi: "On pourrait descendre sans fin une chaîne de parties propres : dans un ensemble fini, ce serait un cycle, que la transitivité et l'asymétrie interdisent." },
    { id: "t13", niveau: 3, notions: ["modeles"], type: "nombre", question: "Un modèle fini de GEM a 31 éléments. Combien a-t-il d'atomes ?", reponse: 5, pourquoi: "$2ⁿ − 1 = 31$ donne $n = 5$." },
    { id: "t14", niveau: 3, notions: ["modeles"], type: "nombre", question: "Dans un modèle de GEM atomique à 5 atomes, combien d'éléments ont exactement 2 atomes ?", reponse: 10, pourquoi: "Le nombre de façons de choisir 2 atomes parmi 5 : 5 × 4 / 2 = 10." },
    { id: "t16", niveau: 3, notions: ["modeles"], type: "vraifaux", affirmation: "Dans EM atomique, deux choses qui ont les mêmes atomes sont identiques.", juste: true, pourquoi: "Si $¬P(x, y)$, SSP donne une partie de $x$ disjointe de $y$, qui a un atome ; cet atome est un atome de $x$ qui n'est pas un atome de $y$." },
    { id: "t17", niveau: 3, notions: ["modeles", "atome"], type: "contremodele", vraies: [R, A, T, SSP, `∃x∃y∃z(x ≠ y ∧ x ≠ z ∧ y ≠ z ∧ ${At("x")} ∧ ${At("y")} ∧ ${At("z")})`], fausses: [], consigne: "Construis un modèle d'EM avec au moins trois atomes distincts." },
    { id: "t18", niveau: 3, notions: ["atomisme", "modeles"], type: "contremodele", vraies: [R, A, T, ATOMISME], fausses: [SSP], consigne: "Construis un modèle de M où l'atomisme est vrai et SSP est fausse : l'atomisme seul n'entraîne pas la supplémentation forte." },
    { id: "t19", niveau: 3, notions: ["atome"], type: "validite", premisses: [R, A, T], conclusion: `∀x∀y((${At("x")} ∧ ${At("y")} ∧ x ≠ y) → ¬${O("x", "y")})`, consigne: "Deux atomes distincts sont-ils toujours disjoints dans un ordre partiel ?" },
    { id: "t20", niveau: 3, notions: ["atome"], type: "vraifaux", affirmation: "Dans M, un atome est partie d'une chose si et seulement si il la chevauche.", juste: true, pourquoi: "Si l'atome chevauche $x$, une partie commune est égale à l'atome (il n'a pas de partie propre), donc l'atome est partie de $x$." },
    { id: "t23", niveau: 3, notions: ["topologie"], type: "qcm", question: "Quel est un modèle de GEM sans atome ?", options: [
      { t: "Les ouverts réguliers non vides de la droite réelle, ordonnés par l'inclusion.", juste: true, pourquoi: "C'est une algèbre de Boole complète sans atome." },
      { t: "Les parties non vides d'un ensemble fini.", pourquoi: "Elles ont des atomes (les singletons)." },
      { t: "Les points de la droite réelle.", pourquoi: "Un point est un atome : il n'a pas de partie propre." },
      { t: "Les entiers naturels, ordonnés par divisibilité.", pourquoi: "Ce n'est pas un modèle de GEM (pas de supplémentation)." },
    ] },
    { id: "t24", niveau: 3, notions: ["topologie"], type: "vraifaux", affirmation: "Dans le modèle des ouverts réguliers de la droite, un point est une chose.", juste: false, pourquoi: "Un point n'est pas un ouvert non vide : les choses sont des régions étendues." },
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
    { id: "at01", niveau: 3, notions: ["agem"], type: "vraifaux", affirmation: "Sans SF1, SF3 (« une chose dont tous les atomes sont parties de $y$ est partie de $y$ ») ferait de tout objet sans atome une partie de n'importe quel objet.", juste: true, pourquoi: "Pour un objet sans atome, la condition « tous ses atomes sont parties de $y$ » est vide donc vraie : l'objet est partie de tout. C'est pourquoi AGEM ne se résume pas à MM + SF3 + SF4." },
    { id: "at03", niveau: 3, notions: ["agem"], type: "qcm", question: "Dans l'axiomatisation directe de la méréologie atomique, quel axiome remplace la supplémentation forte ?", options: [
      { t: "SF3 : une chose dont tous les atomes sont parties de $y$ est partie de $y$.", juste: true, pourquoi: "Avec l'atomisme SF1, elle donne SSP." },
      { t: "SF4 : s'il y a des $F$, il existe un objet dont les atomes sont exactement ceux des $F$.", pourquoi: "Elle remplace le principe de somme générale." },
      { t: "SF1 : toute chose a un atome pour partie.", pourquoi: "C'est l'atomisme lui-même, qu'on suppose en plus." },
      { t: "SF5 : deux objets sont identiques s'ils ont les mêmes atomes.", pourquoi: "C'est une conséquence de SF3, non un axiome de remplacement." },
    ] },
    { id: "at04", niveau: 3, notions: ["agem"], type: "vraifaux", affirmation: "Dans un système atomique, deux objets qui ont les mêmes atomes sont identiques (SF5), et c'est une conséquence de SF3.", juste: true, pourquoi: "Si $x$ et $y$ ont les mêmes atomes, SF3 donne $P(x, y)$ et $P(y, x)$, donc $x = y$ par l'antisymétrie." },
    { id: "at05", niveau: 3, notions: ["bases"], type: "vraifaux", affirmation: "SF6 (tout objet a une partie de base) et SF7 (mêmes parties de base, même objet) suffisent à exclure l'existence d'atomes.", juste: false, pourquoi: "Ils n'excluent pas les atomes : une base peut contenir des atomes. Pour une théorie sans atome, il faut ajouter SF2 (tout objet a une partie propre)." },
    { id: "at06", niveau: 3, notions: ["bases"], type: "qcm", question: "Dans SF8 et SF9, quels sont les rôles de $F$ et de $G$ pour l'exemple « cellules et organismes » ?", options: [
      { t: "$F$ : être une cellule (la base) ; $G$ : être un organisme (le type d'objets).", juste: true, pourquoi: "Les cellules forment une base pour les organismes : tout organisme a une partie cellule, et deux organismes de mêmes cellules sont identiques." },
      { t: "$F$ : être un organisme ; $G$ : être une cellule.", pourquoi: "C'est l'inverse." },
      { t: "$F$ et $G$ désignent tous deux les atomes.", pourquoi: "Les bases sont justement choisies sans supposer d'atomes." },
      { t: "$G$ : être un atome ; $F$ : être un tout.", pourquoi: "Ce n'est pas la lecture des axiomes." },
    ] },
    { id: "at09", niveau: 3, notions: ["independance"], type: "qcm", question: "Lequel de ces auteurs défend les simples ontologiques plutôt que le gunk ?", options: [
      { t: "Markosian (1998).", juste: true, pourquoi: "Il compte parmi les partisans des simples, comme McDaniel (2007) et Scala (2002)." },
      { t: "Sider (1993).", pourquoi: "Il défend la possibilité du gunk." },
      { t: "Zimmerman (1996).", pourquoi: "Même chose : il est du côté du gunk." },
      { t: "Arntzenius.", pourquoi: "Il étudie le gunk, avec la théorie de la mesure." },
    ] },
    { id: "at10", niveau: 3, notions: ["razi-infini-args"], type: "qcm", question: "Dans l'argument de l'inconnaissabilité, quelle est la prémisse faible ?", options: [
      { t: "Tout ce qui existe est connaissable.", juste: true, pourquoi: "Elle ne peut pas vouloir dire « connaissable par tout esprit » (Dieu connaît les infinis) ; limitée à l'esprit humain, elle est injustifiée." },
      { t: "Un ensemble infini ne peut être parcouru en détail dans l'esprit.", pourquoi: "Cette prémisse n'est pas ce qu'on conteste le plus." },
      { t: "Ce qui est inconnaissable n'est pas fini.", pourquoi: "Ce n'est pas une prémisse de l'argument." },
      { t: "Un tout est la somme de ses parties.", pourquoi: "Ce n'est pas une prémisse de cet argument." },
    ] },
    { id: "at12", niveau: 3, notions: ["razi-infini-args"], type: "vraifaux", affirmation: "Pour un cardinal infini *κ*, on a *κ + 1 = κ* : l'argument de la parité (un nombre est pair ou impair, jamais les deux) ne s'applique donc pas à l'infini comme à un nombre fini.", juste: true, pourquoi: "Le même cardinal infini est somme de deux parts égales et somme de deux parts égales plus une unité : la dichotomie n'est propre qu'aux nombres finis." },
    { id: "at14", niveau: 3, notions: ["razi-potentielles"], type: "qcm", question: "Pourquoi les parties potentielles d'un corps homogène contredisent-elles les propriétés [1] et [2] ?", options: [
      { t: "Elles n'existent pas encore en acte (donc ne précèdent pas le tout en existence) et se définissent à partir du tout (donc le suivent en connaissance).", juste: true, pourquoi: "Elles violent [2], puis [1]." },
      { t: "Elles sont infinies en nombre.", pourquoi: "C'est la propriété [7], non [1] et [2]." },
      { t: "Elles sont toutes négatives.", pourquoi: "Ce serait la propriété [4]." },
      { t: "Elles sont des attributs du tout.", pourquoi: "Ce serait [3]." },
    ] },
    { id: "at15", niveau: 3, notions: ["razi-potentielles"], type: "vraifaux", affirmation: "Le « doigt humain » est une partie réelle, mais conceptuellement postérieure au tout « humain », puisqu'on ne peut le définir qu'à partir de l'humain.", juste: true, pourquoi: "C'est l'exemple du *Mabāḥith* : il viole [1], d'où les deux lectures (pseudo-parties, ou méréologie avicennisée abandonnée)." },
    { id: "at17", niveau: 3, notions: ["razi-somme-infini"], type: "qcm", question: "Quelle est l'objection du *Mulakhkhaṣ* contre la preuve des véridiques ?", options: [
      { t: "La somme ne se conçoit que sur la base du fini : on ne peut parler de la somme d'une infinité de causes qu'après avoir prouvé qu'elles sont finies, ce qui rendrait la preuve inutile.", juste: true, pourquoi: "L'argument se retourne : la preuve devient superflue ou circulaire." },
      { t: "Une série infinie ne peut pas être causale.", pourquoi: "Ce n'est pas l'objection." },
      { t: "La preuve suppose que Dieu est infini.", pourquoi: "Ce n'est pas l'objection." },
      { t: "La somme n'existe pas en méréologie.", pourquoi: "L'objection porte sur le fini et l'infini." },
    ] },
    { id: "at18", niveau: 3, notions: ["razi-somme-infini"], type: "vraifaux", affirmation: "Dans sa réponse *ad hominem*, Rāzī remarque que l'adversaire attribue « infini » à la série des causes dans son ensemble, donc la traite déjà comme une somme.", juste: true, pourquoi: "Aucun élément n'est infini : l'infinité appartient à la série en tant que telle. Si la somme était impossible pour l'infini, la thèse de l'infinité des causes elle-même serait détruite." },
    { id: "at20", niveau: 3, notions: ["razi-infini-args"], type: "qcm", question: "Pourquoi la propriété [6] (pas de complexité infinie) tient-elle, selon Rāzī, même si l'on admettait les infinis numériques ?", options: [
      { t: "Parce que toute multiplicité, finie ou infinie, est faite d'unités simples en elles-mêmes : une complexité infinie, sans unités simples, reste incohérente.", juste: true, pourquoi: "[6] ne dépend donc pas de [7]." },
      { t: "Parce que l'infini est inconnaissable.", pourquoi: "C'est l'argument principal de [7], non celui de [6]." },
      { t: "Parce que tout nombre est pair ou impair.", pourquoi: "C'est l'argument de la parité, accessoire de [7]." },
      { t: "Parce que les parties potentielles existent en acte.", pourquoi: "Elles n'existent pas en acte, justement." },
    ] },
    { id: "t15", niveau: 4, notions: ["modeles"], type: "nombre", question: "Dans les sept parties non vides de trois atomes, combien de couples ordonnés de choses vérifient $P(x, y)$ ?", reponse: 19, pourquoi: "On compte, pour chaque tout $y$, ses parties non vides : trois atomes (1 chacun), trois couples d'atomes (3 chacun) et le tout (7), soit $3 + 9 + 7 = 19 = 3³ − 2³$." },
    { id: "t21", niveau: 4, notions: ["independance"], type: "vraifaux", affirmation: "GEM démontre qu'il existe au moins un atome.", juste: false, pourquoi: "L'algèbre des ouverts réguliers de la droite réelle, privée de 0, est un modèle de GEM sans atome." },
    { id: "t22", niveau: 4, notions: ["independance"], type: "vraifaux", affirmation: "GEM démontre qu'il n'existe aucun atome.", juste: false, pourquoi: "Les parties non vides de trois atomes forment un modèle de GEM avec des atomes." },
    { id: "t25", niveau: 4, notions: ["topologie", "gunk"], type: "qcm", question: "Pourquoi la théorie de Whitehead des régions est-elle une théorie du gunk ?", options: [
      { t: "Parce que ses objets premiers sont des régions divisibles sans fin et non des points.", juste: true, pourquoi: "Dans ce cadre, le point n'est pas un objet : c'est une idéalisation." },
      { t: "Parce qu'elle nie l'existence de l'espace.", pourquoi: "Elle décrit l'espace, par des régions." },
      { t: "Parce qu'elle admet des atomes de volume nul.", pourquoi: "Ce serait des points." },
      { t: "Parce qu'elle rejette la transitivité.", pourquoi: "Elle la conserve." },
    ] },
    { id: "at22", niveau: 4, notions: ["topologie", "gunk"], type: "qcm", question: "Dans le modèle des ouverts réguliers de la droite réelle, quelle est la fusion des intervalles ]0, 1[ et ]1, 2[ ?", options: [
      { t: "L'intervalle ]0, 2[ tout entier.", juste: true, pourquoi: "La fusion est le plus petit ouvert régulier qui contient les deux intervalles : la « fente » au point 1 est bouchée." },
      { t: "La réunion ]0, 1[ ∪ ]1, 2[.", pourquoi: "Elle n'est pas un ouvert régulier : il lui manque le point 1, elle n'est donc pas une chose de ce modèle." },
      { t: "L'intervalle fermé [0, 2].", pourquoi: "Un intervalle fermé n'est pas un ouvert : ce n'est pas une chose de ce modèle." },
      { t: "Elle n'existe pas, car les deux intervalles sont disjoints.", pourquoi: "Dans GEM, deux choses quelconques ont une fusion, disjointes ou non ; c'est le produit qui manque aux choses disjointes." },
    ] },
    { id: "at07", niveau: 4, notions: ["bases"], type: "qcm", question: "Dans un système à base $F$ (SF6 et SF7), les objets de base sont-ils nécessairement des atomes ?", options: [
      { t: "Non : ils peuvent être eux-mêmes divisibles, la base n'étant qu'un repère d'identité.", juste: true, pourquoi: "La base joue le rôle des atomes pour l'extensionnalité sans être une dernière étape." },
      { t: "Oui : une base est toujours faite d'atomes.", pourquoi: "Ce serait retomber dans l'atomisme." },
      { t: "Oui, sinon SF7 est faux.", pourquoi: "SF7 ne suppose rien de tel." },
      { t: "Non, car une base est toujours vide.", pourquoi: "SF6 exige que tout objet ait une partie de base." },
    ] },
    { id: "at13", niveau: 4, notions: ["razi-infini-args"], type: "vraifaux", affirmation: "Rāzī dispose d'un argument décisif contre un corps composé d'une infinité d'atomes indépendants les uns des autres.", juste: false, pourquoi: "L'étage [b] ne vise que les séries essentiellement ordonnées ; l'étage [a] repose sur l'inconnaissabilité, que Rāzī juge lui-même rhétorique. Un tel corps n'est pas exclu de façon décisive." },
    { id: "at16", niveau: 4, notions: ["razi-potentielles"], type: "qcm", question: "Quelle lecture des parties potentielles et du « doigt humain » l'auteur de l'étude retient-il dans sa conclusion ?", options: [
      { t: "Ces passages exposent une méréologie avicennisée que Rāzī a finalement rejetée, en rejetant les parties potentielles dans les corps.", juste: true, pourquoi: "C'est la seconde lecture, qui s'accorde avec l'atomisme final." },
      { t: "Rāzī emploie « partie » au sens large, pour des pseudo-parties.", pourquoi: "C'est la première lecture, que l'auteur n'adopte pas." },
      { t: "Rāzī admet finalement des parties potentielles dans tous les corps.", pourquoi: "C'est l'inverse." },
      { t: "Ces passages ne sont pas de Rāzī.", pourquoi: "Ils sont dans le *Mabāḥith* et le *Mulakhkhaṣ*." },
    ] },
    { id: "at19", niveau: 4, notions: ["razi-somme-infini"], type: "vraifaux", affirmation: "Selon la première lecture de la tension, un tout peut être un infini numérique : les deux classes ont des éléments communs.", juste: false, pourquoi: "La compatibilité n'est que de façade : l'incompatibilité apparaît après un autre raisonnement, et les deux classes (touts, infinis numériques) n'ont aucun élément commun." },
    { id: "t31", niveau: 4, notions: ["razi-fini"], type: "vraifaux", affirmation: "Pour Rāzī, l'argument de l'inconnaissabilité de l'infini est un argument décisif contre l'infini de parties.", juste: false, pourquoi: "Rāzī le juge lui-même faible, rhétorique ; il s'appuie plutôt sur l'impossibilité des séries infinies essentiellement ordonnées." },
    { id: "t32", niveau: 5, notions: ["modeles"], type: "qcm", question: "Quelle est l'explication de « 2ⁿ − 1 » comme taille des modèles finis de GEM ?", options: [
      { t: "Chaque chose est repérée par l'ensemble non vide de ses atomes, et chaque ensemble non vide d'atomes a une fusion : on a les parties non vides d'un ensemble à $n$ éléments.", juste: true, pourquoi: "Injectivité par SSP et l'atomisme, surjectivité par la fusion." },
      { t: "Chaque atome double le nombre d'éléments, et on retire le zéro.", pourquoi: "Cela redonne le nombre mais n'explique pas pourquoi les éléments sont des ensembles d'atomes." },
      { t: "Chaque chose est une partie de $n$ autres.", pourquoi: "Ce n'est pas vrai en général." },
      { t: "C'est un fait sans explication.", pourquoi: "Il se démontre à partir des axiomes." },
    ] },
  ],
};
