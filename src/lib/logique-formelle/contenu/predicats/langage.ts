import type { Chapitre } from "../types";

export const langage: Chapitre = {
  id: "langage",
  titre: "Le langage du premier ordre",
  resume: "Constantes, variables, prédicats, fonctions, quantificateurs, formules bien formées, portée.",
  notions: [
    { id: "vocabulaire", nom: "Le vocabulaire : constantes, variables, prédicats, fonctions" },
    { id: "arite", nom: "Arité d'un symbole" },
    { id: "termes", nom: "Termes (définition inductive)" },
    { id: "atomiques", nom: "Formules atomiques" },
    { id: "formules", nom: "Formules (définition inductive)" },
    { id: "identite", nom: "Le symbole d'identité" },
    { id: "abreviations", nom: "Symboles primitifs et abréviations (≠, ∃!)" },
    { id: "portee", nom: "Quantificateurs et portée" },
    { id: "conventions", nom: "Conventions d'écriture : Fa et F(a), parenthèses, priorités" },
    { id: "infixe", nom: "Notations infixes (x < y, x + y)" },
    { id: "arbre", nom: "Arbre d'une formule, sous-formules, connecteur principal" },
    { id: "signature", nom: "Signature et langage d'une théorie" },
    { id: "malformees", nom: "Formules bien formées et mal formées" },
    { id: "induction", nom: "Induction sur les formules, lecture unique" },
    { id: "exists-unique", nom: "Au moins un (∃) et exactement un (∃!)" },
  ],
  sections: [
    {
      id: "vocabulaire",
      titre: "Le vocabulaire",
      blocs: [
        {
          b: "p",
          t: "Un langage formel se décrit en deux temps : on donne d'abord son **alphabet** (les symboles qu'on a le droit d'écrire), puis sa **grammaire** (les façons correctes de les assembler). Le langage de la logique des prédicats prolonge celui de la logique propositionnelle : les connecteurs $¬$, $∧$, $∨$, $→$, $↔$ restent, avec leurs sens et leurs priorités, et l'on ajoute de quoi parler d'individus.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Constantes", t: "Elles nomment des individus précis : $a$, $b$, $c$, ou des noms en minuscules ($socrate$, $marie$, $laval$) ou des chiffres ($0$, $1$). Une constante désigne toujours un individu, qu'on le connaisse ou non." },
            { titre: "Variables", t: "$u$, $v$, $w$, $x$, $y$, $z$ (avec indices ou primes : $x₁$, $x'$). Elles tiennent lieu d'individus quelconques ; elles se lient par des quantificateurs." },
            { titre: "Symboles de prédicats", t: "Des majuscules ($F$, $G$, $R$) ou des mots à majuscule initiale ($Homme$, $Aime$, $Élève$). Un prédicat exprime une propriété ou une relation. Il a une arité." },
            { titre: "Symboles de fonctions", t: "$f$, $g$, $h$ ou des mots en minuscules suivis d'une parenthèse ($père(a)$, $s(0)$). Une fonction prend des individus et en rend un : le père de $a$, le successeur de $0$. Elle a une arité, au moins 1." },
            { titre: "Identité", t: "Le symbole $=$ (et son abréviation $≠$) dit que deux termes désignent le même individu : $a = b$. Il fait partie de la logique, au même titre que les connecteurs." },
            { titre: "Connecteurs et quantificateurs", t: "$¬$, $∧$, $∨$, $→$, $↔$ comme en logique propositionnelle ; $∀$ (« pour tout ») et $∃$ (« il existe »). Auxiliaires : parenthèses et virgules." },
          ],
        },
        {
          b: "def",
          titre: "arité",
          t: [
            "L'**arité** d'un symbole de prédicat ou de fonction est le nombre d'arguments qu'il demande. Un prédicat d'arité 1 est **unaire** (une propriété : $Homme(x)$) ; d'arité 2, **binaire** (une relation : $Aime(x, y)$) ; d'arité 3, **ternaire** ($Entre(x, y, z)$). De même pour les fonctions : $père$ est unaire, *+* binaire.",
            "Un prédicat d'arité 0 s'écrit sans argument : c'est une lettre propositionnelle ($P$, $Q$). La logique propositionnelle est donc le cas particulier du premier ordre où tous les prédicats sont d'arité 0 ; de même, une constante est une fonction d'arité 0.",
          ],
        },
        {
          b: "piege",
          titre: "une arité par symbole",
          t: "Chaque symbole a **une** arité, fixée une fois pour toutes. On ne peut pas employer $R$ avec un argument dans une formule et avec deux dans une autre : si l'on a besoin des deux, on prend deux symboles. (« Marie aime » et « Marie aime Paul » demandent deux prédicats distincts, par exemple $Aime₁$ et $Aime₂$.)",
        },
        {
          b: "rem",
          t: "Les lettres sont des conventions. Dans ce cours, les variables sont $u$ à $z$ ; les autres minuscules et les mots en minuscules ($a$, $b$, $socrate$…) sont des constantes, sauf quand une parenthèse ouvrante les suit : $f(x)$, $père(a)$ sont alors des symboles de fonction ; une majuscule initiale (avec accents permis) est un prédicat. Le sens de chaque symbole ne vient pas du langage mais de ce qu'on décide : c'est le rôle du **dictionnaire** (ci-dessous) puis des structures (chapitre « Structures et vérité »).",
        },
        {
          b: "ex",
          titre: "un dictionnaire",
          t: [
            "Constantes : $socrate$ (Socrate), $marie$ (Marie), $0$ (le nombre zéro).",
            "Prédicats : $Homme$ (1 place, « $x$ est un homme »), $Aime$ (2 places, « $x$ aime $y$ »), $Entre$ (3 places, « $x$ est entre $y$ et $z$ »).",
            "Fonctions : $père$ (1 place, « le père de $x$ »), $s$ (1 place, « le successeur de $x$ »), *+* (2 places, « la somme de $x$ et $y$ »).",
          ],
        },
        {
          b: "p",
          t: "Les symboles logiques (connecteurs, quantificateurs, identité, parenthèses) ont un sens fixe, le même dans toute théorie. Les **symboles non logiques** (constantes, prédicats, fonctions) changent d'une théorie à l'autre : on en dresse la liste dans une **signature** (dernière section).",
        },
      ],
    },
    {
      id: "termes",
      titre: "Les termes : nommer des individus",
      blocs: [
        {
          b: "p",
          t: "Les **termes** sont les expressions qui, une fois interprétées, désignent un individu : ce sont les groupes nominaux du langage. Ils se construisent à partir des constantes et des variables, en appliquant des fonctions.",
        },
        {
          b: "def",
          titre: "terme",
          t: [
            "Les **termes** forment le plus petit ensemble d'expressions tel que :",
            "(T1) toute constante est un terme ;",
            "(T2) toute variable est un terme ;",
            "(T3) si $f$ est un symbole de fonction d'arité $n$ ≥ 1 et si $t₁$, …, $tₙ$ sont des termes, alors *f(t₁, …, tₙ)* est un terme.",
            "Rien d'autre n'est un terme. C'est une **définition inductive** : les clauses (T1) et (T2) donnent les termes de base ; (T3) construit de nouveaux termes à partir de termes déjà construits.",
          ],
        },
        {
          b: "ex",
          titre: "des termes",
          t: [
            "$marie$ et $x$ sont des termes (T1, T2). $père(marie)$ est un terme (T3, avec le terme $marie$) ; $père(père(marie))$, le grand-père paternel, aussi. $g(x, f(y))$ est un terme à deux fonctions.",
            "En arithmétique : $0$, $s(0)$ (le nombre 1), $s(s(0))$ (le nombre 2) sont des termes ; $x + s(0)$ l'est aussi (écriture infixe de *+(x, s(0))*).",
          ],
        },
        {
          b: "def",
          titre: "terme clos",
          t: "Un terme est **clos** quand il ne contient aucune variable : $père(marie)$ est clos, $père(x)$ ne l'est pas. Un terme clos désigne, une fois le langage interprété, un individu bien déterminé ; un terme avec variable désigne un individu qui dépend de la valeur de la variable.",
        },
        {
          b: "piege",
          titre: "un terme n'est pas une formule",
          t: [
            "$père(marie)$ ne dit rien de vrai ni de faux : il **nomme** quelqu'un. Seule une formule peut être vraie ou fausse. Pour en faire une phrase, il faut un prédicat ou l'identité : $Homme(père(marie))$ (le père de Marie est un homme), ou $père(marie) = paul$ (Paul est le père de Marie).",
            "Un prédicat construit des **formules** à partir de termes ; une fonction construit des **termes** à partir de termes. Les deux se notent avec des parenthèses, mais le résultat n'a pas le même type : $Père(a, b)$ est une phrase, $père(a)$ est un nom.",
          ],
        },
        {
          b: "rem",
          titre: "fonction ou prédicat ?",
          t: "On choisit une fonction quand tout individu a **exactement un** résultat : chacun a un père, un entier a un successeur. Quand le résultat peut manquer ou être multiple (« enfant de », « racine carrée de » dans les réels, « le roi de France »), on prend un prédicat, car une fonction du premier ordre est toujours **totale**. Le chapitre « Fonctions et termes » développe ce choix.",
        },
        {
          b: "retenir",
          t: [
            "Un terme est une constante, une variable, ou une fonction appliquée à des termes.",
            "Un terme **nomme** un individu ; il n'est ni vrai ni faux.",
            "Une constante est une fonction d'arité 0 ; un terme clos n'a pas de variable.",
          ],
        },
      ],
    },
    {
      id: "formules",
      titre: "Les formules",
      blocs: [
        { b: "h", t: "Formules atomiques" },
        {
          b: "def",
          titre: "formule atomique",
          t: [
            "Une **formule atomique** est l'une de ces expressions :",
            "(A1) *P(t₁, …, tₙ)* où $P$ est un prédicat d'arité $n$ et $t₁$, …, $tₙ$ des termes (avec $n$ = 0, c'est simplement $P$) ;",
            "(A2) $s = t$ où $s$ et $t$ sont des termes (identité).",
            "Ce sont les phrases les plus simples : le prédicat dit quelque chose des individus nommés par ses arguments.",
          ],
        },
        {
          b: "ex",
          titre: "des formules atomiques",
          t: [
            "$Homme(socrate)$, $Aime(x, père(y))$, $x = y$, $père(a) = b$, $0 < s(x)$ et la lettre $P$ sont atomiques.",
            "En revanche, $¬Homme(socrate)$ (il y a un connecteur) et $∀x Homme(x)$ (il y a un quantificateur) ne le sont pas.",
          ],
        },
        { b: "h", t: "Formules" },
        {
          b: "def",
          titre: "formule",
          t: [
            "Les **formules** forment le plus petit ensemble tel que :",
            "(F1) toute formule atomique est une formule ;",
            "(F2) si $φ$ est une formule, alors $¬φ$ est une formule ;",
            "(F3) si $φ$ et $ψ$ sont des formules, alors $(φ ∧ ψ)$, $(φ ∨ ψ)$, $(φ → ψ)$ et $(φ ↔ ψ)$ sont des formules ;",
            "(F4) si $φ$ est une formule et $x$ une variable, alors $∀x φ$ et $∃x φ$ sont des formules.",
            "Rien d'autre n'est une formule. (Certains auteurs ajoutent les constantes $⊤$ et $⊥$ ; ce cours les accepte aussi.)",
          ],
        },
        {
          b: "ex",
          titre: "construire une formule pas à pas",
          t: [
            "Voici la **suite de formation** de $∀x(Homme(x) → ∃y Aime(x, y))$ :",
            "1. $Homme(x)$ et $Aime(x, y)$ sont atomiques (F1) ;",
            "2. $∃y Aime(x, y)$ est une formule (F4, avec la variable $y$) ;",
            "3. $Homme(x) → ∃y Aime(x, y)$ est une formule (F3) ;",
            "4. $∀x(Homme(x) → ∃y Aime(x, y))$ est une formule (F4, avec la variable $x$).",
            "Lue en français : « tout homme aime quelqu'un ».",
          ],
        },
        {
          b: "formule",
          f: "∀x(Homme(x) → ∃y Aime(x, y))",
          legende: "Un quantificateur universel au-dessus d'une implication dont le conséquent contient un quantificateur existentiel.",
        },
        {
          b: "rem",
          t: "La clause (F4) n'exige pas que la variable $x$ apparaisse dans $φ$. $∀x Homme(socrate)$ est une formule bien formée (elle est équivalente à $Homme(socrate)$, puisqu'un domaine n'est jamais vide) ; on parle de **quantificateur vide**. Et $x$ peut déjà être quantifiée dans $φ$ : $∀x(Fx → ∃x Gx)$ est bien formée aussi, mais peu recommandable (chapitre « Variables libres et liées, substitution »).",
        },
        { b: "h", t: "L'identité" },
        {
          b: "p",
          t: "Le symbole $=$ relie deux **termes**, jamais deux formules. $père(a) = b$ dit que l'individu désigné par $père(a)$ est le même que celui que désigne $b$ ; « Fa = Gb » n'a aucun sens (pour dire que deux formules ont la même valeur de vérité, on emploie $↔$). Le premier ordre « avec identité » en fait un symbole logique : il a le même sens dans toute structure (deux termes sont identiques quand ils désignent le même élément). Le chapitre « L'identité et le dénombrement » en tire dénombrement et unicité.",
        },
        { b: "h", t: "Symboles primitifs et abréviations" },
        {
          b: "p",
          t: "On peut en retirer de la liste sans rien perdre. Comme en logique propositionnelle, $∧$, $∨$, $→$, $↔$ s'expriment à l'aide de $¬$ et d'un seul d'entre eux ; en plus, $∃x φ$ est équivalente à $¬∀x¬φ$ (et réciproquement), si bien qu'un seul quantificateur suffit. On garde les deux pour la lisibilité (leur dualité fait l'objet du chapitre « Les quantificateurs »). Deux abréviations d'usage constant :",
        },
        {
          b: "liste",
          items: [
            "$s ≠ t$ abrège $¬ s = t$ (« $s$ et $t$ désignent des individus différents »).",
            "$∃!x φ$ (« il existe exactement un $x$ tel que $φ$ ») abrège $∃x(φ ∧ ∀y(φ(y) → y = x))$, où $y$ est une variable nouvelle et $φ(y)$ le résultat de remplacer $x$ par $y$ dans $φ$.",
          ],
        },
        {
          b: "piege",
          titre: "$∃$ ou $∃!$ ? « Au moins un » ou « exactement un »",
          t: "$∃x Fx$ dit qu'il y a **au moins un** élément qui est $F$ ; $∃!x Fx$ dit qu'il y en a **exactement un**. Dans un domaine de trois éléments, 1, 2 et 3, où $F$ est vrai de 1 et de 2 seulement, $∃x Fx$ est vraie, $∃!x Fx$ est fausse et $∀x Fx$ est fausse. Traduire « il y a un voleur » par $∃!$, ou « il y a un seul voleur » par $∃$, est une erreur de formalisation : le « un » du français est ambigu entre les deux. Le quantificateur $∃!$ s'exprime avec $∃$, $∀$ et $=$ (c'est son abréviation), et il est étudié en détail au chapitre « L'identité et le dénombrement »."
        },
        {
          b: "p",
          t: "Vérifions sur un exemple : $∃!x Fx$ et $∃x(Fx ∧ ∀y(Fy → y = x))$ sont logiquement équivalentes ; c'est exactement l'idée de « un et un seul ».",
        },
        {
          b: "retenir",
          t: [
            "Atomique : un prédicat appliqué à des termes (arité respectée), ou $s = t$ entre deux termes.",
            "Formule : atomique, ou obtenue par $¬$, un connecteur binaire, $∀x$ ou $∃x$ à partir de formules.",
            "$≠$ et $∃!$ sont des abréviations ; $=$ relie des termes, $↔$ relie des formules.",
          ],
        },
      ],
    },
    {
      id: "portee",
      titre: "Quantificateurs et portée",
      blocs: [
        {
          b: "def",
          titre: "portée d'un quantificateur",
          t: [
            "Dans $∀x φ$ (ou $∃x φ$), la formule $φ$ est la **portée** du quantificateur, et $x$ sa **variable**. Le quantificateur *agit sur* tout ce que sa portée contient : toute occurrence de $x$ dans $φ$ est **liée** par lui, sauf si un quantificateur intérieur sur la même variable la reprend.",
            "On lit $∀x φ$ « pour tout individu $x$, $φ$ » et $∃x φ$ « il existe un individu $x$ tel que $φ$ ».",
          ],
        },
        {
          b: "p",
          t: "Touche un quantificateur dans les deux formules ci-dessous : les occurrences de variables qu'il lie s'éclairent. Touche aussi une variable pour voir qui la lie. Remarque que le dernier $Hx$ de la première formule n'est dans la portée d'aucun $∀x$.",
        },
        {
          b: "liaisons",
          f: "∀x(Fx → Gx) ∧ Hx",
          legende: "La portée de $∀x$ s'arrête avant le $∧$ : le $x$ de $Hx$ n'est pas lié.",
        },
        {
          b: "liaisons",
          f: "∃x∀y(Rxy → ∃z(Ryz ∧ Fz))",
          legende: "Quantificateurs imbriqués : la portée de $∃x$ contient celle de $∀y$, qui contient celle de $∃z$.",
        },
        {
          b: "p",
          t: "Ce qu'on met dans la portée n'est pas un détail : $∀x(Fx → Gb)$ et $∀x Fx → Gb$ n'ont pas du tout le même sens, et ne sont pas équivalentes. Dans la structure ci-dessous, deux des quatre formules sont vraies ; devine lesquelles, puis vérifie.",
        },
        {
          b: "evaluateur-po",
          structure: {
            domaine: ["1", "2"],
            constantes: { b: "2" },
            predicats: { F: ["1"], G: [] },
          },
          formules: ["∀x Fx → Gb", "∀x(Fx → Gb)", "∀x Fx → ∀x Gx", "∀x(Fx → Gx)"],
          legende: "Domaine {1, 2} ; $F$ est vraie de 1 seulement ; $G$ n'est vraie de rien ; $b$ désigne 2.",
        },
        {
          b: "p",
          t: "La première formule se lit $(∀x Fx) → Gb$ : son antécédent est faux (2 n'est pas $F$), donc elle est vraie. La seconde dit « pour chaque $x$, si $x$ est $F$ alors $Gb$ » : pour $x$ = 1, $F1$ est vrai et $Gb$ faux, elle est fausse. De même, la troisième est vraie (son antécédent $∀x Fx$ est faux) et la quatrième fausse (1 est $F$ sans être $G$). Un quantificateur qu'on place devant ou autour d'une implication change le sens de la phrase.",
        },
        {
          b: "piege",
          titre: "la portée minimale",
          t: "Par convention, un quantificateur ne porte que sur la **plus petite** formule qui le suit : $∀x Fx ∧ Gx$ se lit $(∀x Fx) ∧ Gx$, et le $x$ de $Gx$ reste libre. Quand on veut qu'il porte sur toute la conjonction, on écrit les parenthèses : $∀x(Fx ∧ Gx)$. Mets toujours les parenthèses quand la portée contient un connecteur binaire.",
        },
        {
          b: "rem",
          titre: "deux quantificateurs, une variable",
          t: "On peut quantifier deux fois la même variable : dans $∀x(Fx → ∃x Gx)$, le second $x$ appartient au quantificateur intérieur. Ce n'est pas une erreur de syntaxe, mais c'est une source de confusions ; on renomme alors une des variables (renommage de variable liée, chapitre « Variables libres et liées, substitution »).",
        },
        {
          b: "retenir",
          t: [
            "La portée de $∀x$ ou $∃x$ est la formule qui le suit immédiatement : la plus courte possible, sauf parenthèses.",
            "$∀x Fx → Gb$ et $∀x(Fx → Gb)$ ne disent pas la même chose.",
            "Une occurrence de variable dans la portée d'un quantificateur sur la même variable est liée ; sinon elle est libre.",
          ],
        },
      ],
    },
    {
      id: "ecriture",
      titre: "Conventions d'écriture",
      blocs: [
        {
          b: "p",
          t: "Pour que les formules restent lisibles, on s'autorise quelques abréviations d'écriture. Elles ne changent pas la grammaire : chaque formule abrégée est la forme courte d'une formule officielle, toujours la même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fa et F(a)", t: "Pour un prédicat dont les arguments sont des lettres uniques, on peut omettre les parenthèses : $Fa$ et $F(a)$ sont la même formule, de même que $Rab$ et $R(a, b)$. Avec un nom long, des termes composés ou un doute possible, on garde parenthèses et virgules : $Aime(marie, paul)$, $R(f(x), y)$." },
            { titre: "Les mots comme symboles", t: "On peut prendre des mots : $Homme(x)$, $Mortel(x)$, $Élève(x)$, $père(a)$. Un nom de prédicat commence par une majuscule, un nom de constante ou de fonction par une minuscule. Les mots rendent un exercice de traduction beaucoup plus lisible." },
            { titre: "Priorité des symboles", t: "Comme en logique propositionnelle : $¬$ lie le plus fort, puis $∧$, puis $∨$, puis $→$ (qui s'associe à droite), puis $↔$. Les quantificateurs ont le rang de $¬$ : ils ne portent que sur la plus petite formule qui les suit." },
            { titre: "Parenthèses extérieures", t: "On omet les parenthèses qui entourent toute la formule : $Fa ∧ Ga$ plutôt que $(Fa ∧ Ga)$." },
            { titre: "Notations infixes", t: "Pour les relations et fonctions usuelles, on écrit le symbole entre ses arguments : $x < y$ au lieu de *<(x, y)* ; $x ≤ y$, $x ∈ y$ ; $x = y$, $x ≠ y$ ; et pour les fonctions $x + y$, $x × y$. Le produit lie plus fort que la somme : $x × y + z$ se lit $(x × y) + z$." },
            { titre: "Suites de quantificateurs", t: "On écrit un quantificateur par variable : $∀x∀y Rxy$ (et non « ∀xy »). On peut les séparer par une espace pour la lisibilité : $∀x ∃y Rxy$." },
          ],
        },
        {
          b: "p",
          t: "Voici une formule écrite avec ces conventions, puis la même avec toutes ses parenthèses. Chaque ligne dit exactement la même chose.",
        },
        { b: "formule", f: "∀x(Fx → ∃y(Rxy ∧ ¬Gy)) ∨ Hb", legende: "Version courte : $∨$ lie moins que le quantificateur $∀x$, dont la portée est la parenthèse qui le suit." },
        { b: "formule", f: "((∀x(Fx → ∃y(Rxy ∧ ¬Gy))) ∨ Hb)", legende: "Version complète : elle montre que la disjonction relie une formule universelle et $Hb$." },
        {
          b: "ex",
          titre: "lecture de $Rab$",
          t: "$Rab$ se lit « $a$ est en relation $R$ avec $b$ », dans cet ordre. $Rba$ en est la **réciproque** : si $R$ est « aime », $Rab$ dit « $a$ aime $b$ » et $Rba$ « $b$ aime $a$ ». Dans $R(a, b)$, l'ordre des arguments compte toujours ; il n'y a que les prédicats symétriques (comme « est le frère ou la sœur de ») pour lesquels $Rab$ et $Rba$ disent la même chose.",
        },
        {
          b: "rem",
          titre: "d'autres écritures dans les manuels",
          t: "Tu rencontreras aussi (x) Fx ou (∀x) Fx pour $∀x Fx$, ∼ pour $¬$, ⊃ pour $→$, & pour $∧$, $Fxy$ pour $F(x, y)$, et parfois un point ou un deux-points après le quantificateur (∀x : Fx). Ce sont les mêmes formules sous un autre habit ; cet espace accepte les plus courantes. Les écritures concurrentes des connecteurs (∼, ⊃, &, le point) sont détaillées au chapitre « Les connecteurs, un par un » de la logique propositionnelle. Retiens surtout que (x) y est le quantificateur universel de Russell : ne le prends pas pour une variable entre parenthèses.",
        },
      ],
    },
    {
      id: "arbres",
      titre: "L'arbre d'une formule",
      blocs: [
        {
          b: "p",
          t: "Comme en logique propositionnelle, une formule du premier ordre a un **arbre** : la racine est la formule entière, les nœuds sont ses sous-formules, les feuilles ses formules atomiques. Un quantificateur est un nœud à un seul fils, comme la négation : $∀x$ a pour fils sa portée.",
        },
        { b: "arbre", f: "∀x(Homme(x) → ∃y(Aime(x, y) ∧ ¬Mortel(y)))" },
        {
          b: "def",
          titre: "connecteur principal, sous-formule",
          t: [
            "Le **connecteur principal** d'une formule est le symbole logique de la racine de son arbre : la négation, un connecteur binaire, ou un quantificateur. C'est le dernier symbole utilisé dans la suite de formation. Il donne son **type** à la formule : négation, conjonction, disjonction, implication, biconditionnel, formule universelle, formule existentielle (ou atomique, s'il n'y en a pas).",
            "Une **sous-formule** de $φ$ est une formule qui apparaît dans l'arbre de $φ$ : $φ$ elle-même, puis récursivement les sous-formules de ses fils. Les termes ne sont pas des sous-formules : une formule atomique est une feuille.",
          ],
        },
        {
          b: "ex",
          titre: "le connecteur principal change tout",
          t: [
            "$∀x Fx → ∃y Gy$ est une **implication** : son arbre commence par $→$, avec deux fils $∀x Fx$ et $∃y Gy$.",
            "$∀x(Fx → ∃y Gy)$ est une formule **universelle** : son arbre commence par $∀x$, dont l'unique fils est l'implication $Fx → ∃y Gy$.",
          ],
        },
        {
          b: "def",
          titre: "degré, hauteur",
          t: "Le **degré** d'une formule est le nombre d'occurrences de connecteurs et de quantificateurs qu'elle contient ; sa **hauteur** est la hauteur de son arbre (une formule atomique a le degré 0 et la hauteur 0). Elles servent aux démonstrations par induction. Pour $∀x(Fx → ∃y(Rxy ∧ ¬Gy))$ : cinq symboles logiques ($∀$, $→$, $∃$, $∧$, $¬$), donc le degré 5 ; la hauteur est 5 aussi, puisque la branche la plus longue passe par les cinq symboles avant la feuille $Gy$.",
        },
        {
          b: "rem",
          titre: "l'arbre d'un terme",
          t: "Les termes ont aussi leur arbre, où chaque fonction est un nœud dont les fils sont ses arguments : celui de $g(x, f(a))$ a pour racine $g$, avec deux fils, $x$ et $f(a)$, le second ayant pour fils $a$. Comme celui des formules, il se lit par niveaux ; ses feuilles sont des variables ou des constantes, jamais des formules atomiques.",
        },
      ],
    },
    {
      id: "induction",
      titre: "Induction et lecture unique",
      blocs: [
        {
          b: "p",
          t: "Comme les formules sont définies de façon inductive, on peut démontrer qu'elles ont toutes une propriété par **induction sur la construction** : on vérifie que les formules atomiques l'ont, puis que la propriété se transmet par chaque façon de construire (négation, connecteur binaire, quantificateur).",
        },
        {
          b: "thm",
          nom: "principe d'induction sur les formules",
          t: "Soit *Φ* une propriété. Si (1) toute formule atomique a *Φ*, (2) quand $φ$ a *Φ*, $¬φ$ a *Φ*, (3) quand $φ$ et $ψ$ ont *Φ*, $(φ ∧ ψ)$, $(φ ∨ ψ)$, $(φ → ψ)$ et $(φ ↔ ψ)$ ont *Φ*, (4) quand $φ$ a *Φ*, $∀x φ$ et $∃x φ$ ont *Φ*, alors **toute** formule a *Φ*.",
          preuve: "Les formules qui ont *Φ* forment un ensemble qui contient les atomiques et qui est clos par les constructions (2), (3), (4). Or l'ensemble des formules est le plus petit ensemble qui contient les atomiques et est clos par ces constructions : il est donc contenu dans celui des formules qui ont *Φ*.",
        },
        {
          b: "ex",
          titre: "une propriété démontrée par induction",
          t: [
            "Propriété : « dans la version complète de $φ$, il y a autant de parenthèses ouvrantes que de fermantes ».",
            "Atomique : *P(t₁, …, tₙ)* ouvre et ferme autant de parenthèses que ses termes et la sienne ; un terme *f(t₁, …, tₙ)* de même (induction analogue sur les termes). C'est vrai pour $s = t$ aussi.",
            "Négation et quantificateur : on ne rajoute aucune parenthèse, la propriété se conserve. Connecteur binaire : $(φ ∧ ψ)$ rajoute une ouvrante et une fermante, à celles de $φ$ et de $ψ$ : la propriété se conserve.",
            "Par le principe d'induction, elle est vraie de toute formule.",
          ],
        },
        {
          b: "thm",
          nom: "lecture unique",
          t: "Toute formule se construit d'**une seule** façon : une formule n'est ni atomique, ni une négation, ni une conjonction, etc. de deux façons différentes, et sa suite de formation est unique à l'ordre près. Le connecteur principal d'une formule est donc bien défini.",
          preuve: "Elle se démontre en comptant les parenthèses (le connecteur principal d'une conjonction $(φ ∧ ψ)$ est le seul qui se trouve à la profondeur 1). La preuve complète est classique (Enderton, van Dalen) ; l'idée est ici admise.",
        },
        {
          b: "p",
          t: "La lecture unique garantit qu'une formule a un sens univoque : sans elle, on ne pourrait pas définir la vérité d'une formule en regardant son connecteur principal. C'est aussi pourquoi les conventions de parenthèses doivent être précises : sans parenthèses, $φ ∧ ψ ∨ χ$ serait ambiguë ; la priorité de $∧$ sur $∨$ la lève.",
        },
        {
          b: "rem",
          titre: "définir par récursion",
          t: "Grâce à la lecture unique, on peut aussi **définir** une fonction sur les formules par récursion : on dit ce qu'elle vaut sur les atomiques, puis comment sa valeur sur $¬φ$, $φ ∧ ψ$, $∀x φ$… se calcule à partir de ses valeurs sur $φ$ et $ψ$. Le degré, l'ensemble des sous-formules, celui des variables libres (chapitre « Variables libres et liées, substitution ») et la valeur de vérité dans une structure (chapitre « Structures et vérité ») se définissent ainsi.",
        },
        {
          b: "retenir",
          t: [
            "Termes et formules sont des ensembles définis par induction : on démontre leurs propriétés par induction.",
            "Chaque formule a une lecture et un connecteur principal uniques.",
          ],
        },
      ],
    },
    {
      id: "signature",
      titre: "Signature et langage d'une théorie",
      blocs: [
        {
          b: "p",
          t: "La logique des prédicats est une seule logique, mais chaque domaine de pensée a son vocabulaire : on ne parle pas des mêmes choses en arithmétique, en théorie des groupes ou en généalogie. On précise donc le vocabulaire non logique employé.",
        },
        {
          b: "def",
          titre: "signature, langage",
          t: [
            "Une **signature** (ou **vocabulaire**) est la liste des symboles non logiques — constantes, symboles de fonctions et de prédicats, chacun avec son arité — dont on se sert. Les termes et les formules construits avec ces symboles et les symboles logiques forment le **langage** de la signature. La signature est parfois notée σ, et le langage *L(σ)*.",
            "Un langage est **relationnel** quand il ne contient que des prédicats (ni fonctions ni constantes), **monadique** quand ses prédicats sont tous unaires. Le fragment monadique, sans fonctions ni identité, est celui où se logent les syllogismes d'Aristote ; sa logique est décidable (Löwenheim, 1915).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Arithmétique", t: "Constante $0$ ; fonctions $s$ (unaire, le successeur), *+* et *×* (binaires) ; prédicat *<* (binaire). On y écrit : $∀x 0 ≠ s(x)$ (zéro n'est le successeur de rien) et $∀x∀y(s(x) = s(y) → x = y)$ (le successeur est injectif)." },
            { titre: "Groupes", t: "Constante $e$ (l'élément neutre) ; fonctions *×* (binaire) et $inv$ (unaire, l'inverse). Les axiomes : $∀x(e × x = x ∧ x × e = x)$, $∀x(x × inv(x) = e ∧ inv(x) × x = e)$, et l'associativité $∀x∀y∀z((x × y) × z = x × (y × z))$." },
            { titre: "Ordres", t: "Un seul prédicat binaire *<*. L'ordre strict : $∀x ¬ x < x$ (irréflexivité), $∀x∀y∀z((x < y ∧ y < z) → x < z)$ (transitivité)." },
            { titre: "Ensembles", t: "Un seul prédicat binaire $∈$. L'extensionnalité : $∀x∀y(∀z(z ∈ x ↔ z ∈ y) → x = y)$ (deux ensembles qui ont mêmes éléments sont égaux)." },
            { titre: "Graphes", t: "Un seul prédicat binaire $R$ (« est relié à »), langage relationnel. Un graphe non orienté : $∀x∀y(Rxy → Ryx)$ (symétrie), $∀x ¬Rxx$ (sans boucle)." },
            { titre: "Généalogie", t: "Constantes $marie$, $paul$ ; fonction $père$ ; prédicats $Femme$, $Parent$. On y écrit : $∀x(Femme(x) → ¬Femme(père(x)))$ (le père d'une femme n'est pas une femme)." },
          ],
        },
        {
          b: "p",
          t: "Une signature ne dit rien du **sens** des symboles : *<* peut valoir pour l'ordre des nombres, pour l'inclusion des ensembles, ou pour n'importe quelle autre relation binaire. Le sens est donné par une **structure** (un domaine et une interprétation des symboles ; chapitre « Structures et vérité »). Une **théorie** est un ensemble de formules closes (les axiomes) dans un langage donné (chapitre « Théories et modèles »).",
        },
        {
          b: "rem",
          titre: "logiques multisortes",
          t: "Quand on parle de plusieurs sortes d'objets (des points et des droites, des vecteurs et des scalaires), on peut fournir au langage plusieurs sortes de variables : c'est la **logique multisorte**. Elle se ramène au premier ordre ordinaire en ajoutant un prédicat unaire par sorte ($Point(x)$, $Droite(x)$). Ce cours se limite à une seule sorte d'individus.",
        },
        {
          b: "piege",
          titre: "le langage n'est pas la logique",
          t: "Changer de signature ne change pas de logique : les connecteurs, les quantificateurs et les règles de raisonnement restent les mêmes. Ce qui change, c'est ce dont on peut parler. Et inversement, restreindre le langage (par exemple en renonçant aux fonctions, ou à l'identité) revient à étudier des fragments de la même logique.",
        },
      ],
    },
    {
      id: "malformees",
      titre: "Bien formée ou mal formée ?",
      blocs: [
        {
          b: "p",
          t: "Une expression qui ne se construit pas par les clauses des définitions n'est **pas une formule** : elle n'est ni vraie ni fausse, elle n'a pas de sens. Pour savoir si une expression est bien formée, on la décompose du dehors vers le dedans : on cherche son connecteur principal, puis on vérifie chaque morceau, en s'assurant que (1) chaque prédicat reçoit des **termes**, en bon nombre ; (2) chaque connecteur relie des **formules** ; (3) chaque quantificateur est suivi d'une **variable** puis d'une formule ; (4) les parenthèses s'équilibrent.",
        },
        {
          b: "p",
          t: "Voici les erreurs les plus fréquentes. Les expressions fautives sont écrites en texte ordinaire (elles ne sont pas des formules, donc elles ne peuvent pas s'afficher comme telles).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un prédicat appliqué à une formule", t: "« F(Gx) » : $F$ attend un terme, et $Gx$ est une formule. Pour dire que $x$ est $F$ et $G$, on écrit $Fx ∧ Gx$. (Appliquer un prédicat à un prédicat serait du second ordre.)" },
            { titre: "Un connecteur appliqué à un terme", t: "« ¬a », « père(a) ∧ Fa » : $a$ et $père(a)$ sont des termes, pas des formules. Le connecteur $¬$ ne se place que devant une formule : $¬Fa$." },
            { titre: "Un terme laissé seul", t: "« père(a) » ou « x » n'est pas une formule : il manque un prédicat ou une relation. Il fallait $Fx$, $père(a) = b$, etc." },
            { titre: "L'identité entre formules", t: "« Fa = Gb » : le signe $=$ relie des termes. Pour dire que $Fa$ et $Gb$ ont la même valeur de vérité, on écrit $Fa ↔ Gb$." },
            { titre: "Quantifier un prédicat", t: "« ∀F Fa » : au premier ordre, on ne quantifie que sur des variables d'individus ($x$, $y$, $z$…). Quantifier sur $F$ serait du second ordre." },
            { titre: "Quantifier une constante", t: "« ∀a Fa » : $a$ nomme un individu précis, elle ne peut pas être liée. Une variable est requise : $∀x Fx$." },
            { titre: "Un quantificateur sans variable ou sans formule", t: "« ∀(Fx → Gx) » (il manque la variable : $∀x(Fx → Gx)$), « ∀x » (il manque la portée), « ∃ Fx »." },
            { titre: "Deux formules collées", t: "« Fx Gx », « ∀x Fx ∃y Gy » : il manque un connecteur ($∧$, $→$…) entre elles." },
            { titre: "Une mauvaise arité", t: "Avec $R$ binaire, « R(a) » et « R(a, b, c) » sont mal formées (« R(a) » est correcte seulement si $R$ est déclarée unaire). L'arité fait partie de la signature, pas de l'écriture." },
            { titre: "Des parenthèses mal rangées", t: "« ∀x(Fx → Gx » (il manque une fermante) ; « (Fx ∧) Gx » (le connecteur n'a qu'un argument)." },
          ],
        },
        {
          b: "p",
          t: "À l'inverse, certaines expressions sont **bien formées** bien qu'elles aient l'air étranges. Un quantificateur vide ($∀x Fa$), une variable libre isolée ($Fx$), ou une même variable quantifiée deux fois ($∃x(Fx ∧ ∃x Gx)$) sont des formules ; elles ne sont fautives que si l'on croit qu'elles disent une chose qu'elles ne disent pas.",
        },
        {
          b: "retenir",
          t: [
            "Bien formée : tout se construit par les clauses (F1) à (F4), avec des prédicats appliqués à des **termes** dans la bonne arité.",
            "Les erreurs typiques : prédicat appliqué à une formule, connecteur appliqué à un terme, $=$ entre formules, quantificateur sans variable d'individu, deux formules sans connecteur.",
            "Être bien formée ne veut pas dire être vraie : une formule bien formée peut être fausse, ou n'avoir une valeur qu'après qu'on a lié ses variables.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "l1",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces symboles sont des symboles **non logiques** (propres à une signature) ?",
      options: [
        { t: "$Aime$ (un prédicat binaire)", juste: true, pourquoi: "Un prédicat est un symbole non logique : son sens dépend de la structure dans laquelle on interprète le langage." },
        { t: "$socrate$ (une constante)", juste: true, pourquoi: "Une constante est un symbole non logique : elle désigne un individu qui dépend de l'interprétation." },
        { t: "$∀$", pourquoi: "Les quantificateurs sont des symboles logiques : leur sens est le même dans toute théorie." },
        { t: "$=$", pourquoi: "Au premier ordre avec identité, $=$ est un symbole logique : deux termes sont égaux quand ils désignent le même élément, dans toute structure." },
      ],
    },
    {
      id: "l2",
      niveau: 1,
      notions: ["arite"],
      type: "nombre",
      question: "Combien d'arguments la formule atomique $R(f(x), y, g(a, b))$ donne-t-elle à son prédicat ?",
      reponse: 3,
      pourquoi: "Les arguments de $R$ sont séparés par les virgules du premier niveau : $f(x)$, $y$ et $g(a, b)$. Les virgules de $g(a, b)$ appartiennent au terme $g(a, b)$. Le prédicat $R$ est donc ternaire.",
    },
    {
      id: "l3",
      niveau: 1,
      notions: ["arite", "vocabulaire"],
      type: "vraifaux",
      affirmation: "Un même symbole de prédicat peut être unaire dans une formule et binaire dans une autre, à l'intérieur d'une même signature.",
      juste: false,
      pourquoi: "Chaque symbole a une arité unique, fixée par la signature. Pour employer une propriété et une relation, il faut deux symboles différents.",
    },
    {
      id: "l4",
      niveau: 1,
      notions: ["termes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces expressions sont des **termes** ?",
      options: [
        { t: "$père(marie)$", juste: true, pourquoi: "Une fonction appliquée à un terme (la constante $marie$) est un terme (clause T3)." },
        { t: "$s(s(0))$", juste: true, pourquoi: "Le successeur du successeur de 0 : une fonction appliquée à un terme, deux fois." },
        { t: "$Homme(marie)$", pourquoi: "C'est une formule atomique : un prédicat appliqué à un terme, qui est vraie ou fausse ; elle ne nomme pas un individu." },
        { t: "$∀x Fx$", pourquoi: "C'est une formule, pas un terme." },
      ],
    },
    {
      id: "l5",
      niveau: 1,
      notions: ["termes", "atomiques"],
      type: "vraifaux",
      affirmation: "L'expression $père(marie)$ est vraie si Marie a un père.",
      juste: false,
      pourquoi: "$père(marie)$ est un terme : elle nomme un individu (le père de Marie). Elle n'est ni vraie ni fausse. Pour obtenir une phrase, il faut un prédicat ou une identité, par exemple $Homme(père(marie))$.",
    },
    {
      id: "l6",
      niveau: 1,
      notions: ["atomiques"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces formules sont **atomiques** ?",
      options: [
        { t: "$Aime(x, père(y))$", juste: true, pourquoi: "Un prédicat binaire appliqué à deux termes : $x$ et $père(y)$." },
        { t: "$x = père(y)$", juste: true, pourquoi: "Une identité entre deux termes (clause A2)." },
        { t: "$¬Aime(x, y)$", pourquoi: "Il y a une négation : la formule est une négation, de formule atomique $Aime(x, y)$." },
        { t: "$∃y Aime(x, y)$", pourquoi: "Il y a un quantificateur : c'est une formule existentielle." },
      ],
    },
    {
      id: "l7",
      niveau: 1,
      notions: ["portee"],
      type: "vraifaux",
      affirmation: "Dans $∀x Fx ∧ Gx$, le quantificateur $∀x$ porte sur toute la conjonction.",
      juste: false,
      pourquoi: "Par la convention de portée minimale, $∀x$ ne porte que sur $Fx$ : la formule se lit $(∀x Fx) ∧ Gx$, et le $x$ de $Gx$ est libre. Pour porter sur toute la conjonction, il faut écrire $∀x(Fx ∧ Gx)$.",
    },
    {
      id: "l8",
      niveau: 2,
      notions: ["arbre", "formules"],
      type: "principal",
      formule: "∀x Fx → ∃y Gy",
      consigne: "Touche le connecteur principal.",
    },
    {
      id: "l9",
      niveau: 2,
      notions: ["arbre", "portee"],
      type: "principal",
      formule: "∀x(Fx → ∃y Gy)",
      consigne: "Touche le connecteur principal : attention, les parenthèses changent la portée de $∀x$.",
    },
    {
      id: "l10",
      niveau: 2,
      notions: ["arbre"],
      type: "principal",
      formule: "¬∃x(Fx ∧ Gx)",
    },
    {
      id: "l11",
      niveau: 2,
      notions: ["malformees"],
      type: "qcm",
      question: "Laquelle de ces expressions est une formule bien formée ?",
      options: [
        { t: "$∀x(Fx → Gx)$", juste: true, pourquoi: "Un quantificateur, une variable, puis une implication entre deux formules atomiques : tout est en règle." },
        { t: "F(Gx)", pourquoi: "$F$ attend un terme, et $Gx$ est une formule : un prédicat n'est pas appliqué à une formule." },
        { t: "∀(Fx → Gx)", pourquoi: "Il manque la variable après ∀." },
        { t: "∀F Fa", pourquoi: "On ne quantifie pas sur un prédicat au premier ordre." },
      ],
    },
    {
      id: "l12",
      niveau: 2,
      notions: ["malformees", "identite"],
      type: "qcm",
      question: "Pourquoi l'expression « Fa = Gb » n'est-elle pas une formule ?",
      options: [
        { t: "Parce que le signe = relie des termes, et que $Fa$ et $Gb$ sont des formules.", juste: true, pourquoi: "Pour dire que deux formules ont la même valeur de vérité, on emploie le biconditionnel : $Fa ↔ Gb$." },
        { t: "Parce que $F$ et $G$ sont deux prédicats différents.", pourquoi: "Rien n'interdit d'employer plusieurs prédicats dans une même expression." },
        { t: "Parce que le signe = n'existe pas au premier ordre.", pourquoi: "Il existe : c'est le symbole d'identité, qui relie des termes (par exemple $a = b$)." },
      ],
    },
    {
      id: "l13",
      niveau: 2,
      notions: ["termes", "vocabulaire", "identite"],
      type: "formaliser",
      phrase: "Le père de Marie est Paul.",
      dictionnaire: { père: "le père de x", marie: "Marie", paul: "Paul" },
      attendue: "père(marie) = paul",
    },
    {
      id: "l14",
      niveau: 2,
      notions: ["identite", "abreviations"],
      type: "formaliser",
      phrase: "Socrate n'est pas Platon.",
      dictionnaire: { socrate: "Socrate", platon: "Platon" },
      attendue: "socrate ≠ platon",
    },
    {
      id: "l15",
      niveau: 2,
      notions: ["conventions"],
      type: "qcm",
      question: "Que signifie $Rab$, écrit sans parenthèses ni virgule ?",
      options: [
        { t: "$R(a, b)$ : le prédicat binaire $R$ appliqué à $a$ puis à $b$, dans cet ordre.", juste: true, pourquoi: "Pour des arguments d'une lettre, on peut omettre les parenthèses et les virgules : $Rab$ est la même formule que $R(a, b)$." },
        { t: "$R(a) ∧ R(b)$.", pourquoi: "Rien ne justifie de distribuer $R$ : il n'y a aucun connecteur dans $Rab$." },
        { t: "Un terme, $Rab$, composé de trois lettres.", pourquoi: "$R$ est une majuscule : c'est un prédicat ; et un prédicat appliqué à des termes forme une formule, pas un terme." },
      ],
    },
    {
      id: "l16",
      niveau: 2,
      notions: ["infixe", "conventions"],
      type: "vraifaux",
      affirmation: "$x < y$ et *<(x, y)* désignent la même formule : le prédicat binaire *<* appliqué à $x$ et à $y$.",
      juste: true,
      pourquoi: "L'écriture infixe est une simple commodité : $x < y$ est la forme usuelle de la formule atomique construite avec le prédicat binaire *<*. Il en va de même de $x ≤ y$, $x ∈ y$ et $x = y$.",
    },
    {
      id: "sy27",
      niveau: 2,
      notions: [
        "exists-unique"
      ],
      type: "qcm",
      question: "Dans un domaine de trois éléments où $F$ est vrai de deux éléments exactement, que valent $∃x Fx$ et $∃!x Fx$ ?",
      options: [
        {
          t: "$∃x Fx$ est vraie, $∃!x Fx$ est fausse.",
          juste: true,
          pourquoi: "Il y a au moins un élément $F$ (il y en a deux) ; il n'y en a pas exactement un."
        },
        {
          t: "Les deux sont vraies.",
          pourquoi: "$∃!x Fx$ exige qu'il y ait un seul élément $F$, or il y en a deux."
        },
        {
          t: "Les deux sont fausses.",
          pourquoi: "$∃x Fx$ est vraie dès qu'un élément au moins est $F$."
        },
        {
          t: "$∃x Fx$ est fausse, $∃!x Fx$ est vraie.",
          pourquoi: "C'est impossible : $∃!x Fx$ entraîne $∃x Fx$."
        }
      ]
    },
    {
      id: "l17",
      niveau: 3,
      notions: ["portee", "conventions"],
      type: "equivalence",
      a: "∀x Fx → Gb",
      b: "∀x(Fx → Gb)",
      consigne: "Ces deux formules sont-elles équivalentes ? Sinon, construis une structure qui les sépare.",
    },
    {
      id: "l18",
      niveau: 3,
      notions: ["portee"],
      type: "modele",
      structure: { domaine: ["1", "2"], constantes: { b: "2" }, predicats: { F: ["1"], G: [] } },
      formule: "∀x(Fx → Gb)",
    },
    {
      id: "l19",
      niveau: 3,
      notions: ["portee", "malformees"],
      type: "contremodele",
      vraies: ["∀x Fx → ∀x Gx"],
      fausses: ["∀x(Fx → Gx)"],
      consigne: "Construis une structure où $∀x Fx → ∀x Gx$ est vraie mais où $∀x(Fx → Gx)$ est fausse. Elle montre que les deux formules n'ont pas le même sens.",
    },
    {
      id: "l20",
      niveau: 3,
      notions: ["abreviations", "identite"],
      type: "equivalence",
      a: "∃!x Fx",
      b: "∃x(Fx ∧ ∀y(Fy → y = x))",
      consigne: "Cette définition de $∃!$ est-elle correcte ?",
    },
    {
      id: "l21",
      niveau: 3,
      notions: ["abreviations"],
      type: "vraifaux",
      affirmation: "$a ≠ b$ est une abréviation de $¬ a = b$.",
      juste: true,
      pourquoi: "Le signe $≠$ n'est pas primitif : $s ≠ t$ est la négation de l'identité $s = t$.",
    },
    {
      id: "l22",
      niveau: 3,
      notions: ["arbre", "formules"],
      type: "nombre",
      question: "Quel est le degré (nombre de connecteurs et de quantificateurs) de $∀x(Fx → ∃y(Rxy ∧ ¬Gy))$ ?",
      reponse: 5,
      pourquoi: "On compte $∀$, $→$, $∃$, $∧$ et $¬$ : cinq symboles logiques. Les prédicats et les variables ne comptent pas.",
    },
    {
      id: "l23",
      niveau: 3,
      notions: ["arbre"],
      type: "nombre",
      question: "Combien de sous-formules **distinctes** (elle-même comprise) la formule $∀x(Fx → Gx) ∧ Fx$ a-t-elle ?",
      reponse: 5,
      pourquoi: "Les sous-formules sont : $∀x(Fx → Gx) ∧ Fx$ elle-même, $∀x(Fx → Gx)$, $Fx → Gx$, $Fx$ et $Gx$. $Fx$ figure deux fois dans la formule mais on ne le compte qu'une fois.",
    },
    {
      id: "l24",
      niveau: 3,
      notions: ["signature", "infixe"],
      type: "qcm",
      question: "Quelle signature faut-il pour écrire « l'addition est commutative » dans les entiers ?",
      options: [
        { t: "Une fonction binaire *+* (et le symbole d'identité).", juste: true, pourquoi: "$∀x∀y x + y = y + x$ n'utilise que *+* et $=$." },
        { t: "Un prédicat unaire $Somme$, seul.", pourquoi: "Un prédicat unaire n'exprime qu'une propriété de nombres : il ne permet ni de parler de somme ni de comparer deux termes." },
        { t: "Aucun symbole : tout est dans les connecteurs.", pourquoi: "Sans fonction pour parler de somme, la commutativité n'a pas de sens." },
      ],
    },
    {
      id: "l25",
      niveau: 3,
      notions: ["termes", "signature"],
      type: "formaliser",
      phrase: "Zéro n'est le successeur de rien.",
      dictionnaire: { s: "le successeur de x", "0": "zéro" },
      attendue: "∀x 0 ≠ s(x)",
    },
    {
      id: "l26",
      niveau: 3,
      notions: ["termes", "vocabulaire"],
      type: "deduction",
      premisses: ["∀x Fx"],
      conclusion: "F(père(a))",
      solution: [
        ["∀x Fx", 0, "hyp"],
        ["F(père(a))", 0, "toutE", 1],
      ],
      consigne: "Instancie la prémisse par un terme composé, non par une simple constante : un terme quelconque peut remplacer $x$.",
    },
    {
      id: "sy28",
      niveau: 3,
      notions: [
        "exists-unique"
      ],
      type: "vraifaux",
      affirmation: "Les formules $∃x Fx$ et $∃!x Fx$ sont équivalentes.",
      juste: false,
      pourquoi: "$∃!x Fx$ entraîne $∃x Fx$, mais pas l'inverse : dans une structure où deux éléments sont $F$, $∃x Fx$ est vraie et $∃!x Fx$ fausse."
    },
    {
      id: "l27",
      niveau: 4,
      notions: ["portee", "formules"],
      type: "formaliser",
      phrase: "Si tout le monde est fatigué, alors Marie est fatiguée.",
      dictionnaire: { Fatigue: "x est fatigué", marie: "Marie" },
      attendue: "∀x Fatigue(x) → Fatigue(marie)",
    },
    {
      id: "l28",
      niveau: 4,
      notions: ["portee", "malformees"],
      type: "formaliser",
      phrase: "Si quelqu'un est fatigué, alors tout le monde est fatigué.",
      dictionnaire: { Fatigue: "x est fatigué" },
      attendue: "∃x Fatigue(x) → ∀y Fatigue(y)",
      consigne: "Tu peux employer deux variables différentes, $x$ et $y$.",
    },
    {
      id: "l29",
      niveau: 4,
      notions: ["malformees", "termes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces expressions sont **mal formées** (avec $F$ unaire, $R$ binaire, $f$ unaire) ?",
      options: [
        { t: "« F(f) »", juste: true, pourquoi: "$f$ est un symbole de fonction : il lui faut un argument pour former un terme. Sans argument, ce n'est pas un terme." },
        { t: "« F(Rab) »", juste: true, pourquoi: "$Rab$ est une formule, et un prédicat s'applique à des termes." },
        { t: "$F(f(a)) → ∃x Rxa$", pourquoi: "Un prédicat appliqué à un terme ($f(a)$), une implication, un quantificateur : tout est bien formé." },
        { t: "$∀x Fa$", pourquoi: "Un quantificateur vide est bien formé : la variable $x$ n'apparaît pas dans sa portée." },
      ],
    },
    {
      id: "l30",
      niveau: 4,
      notions: ["induction", "formules"],
      type: "vraifaux",
      affirmation: "Pour démontrer qu'une propriété est vraie de toutes les formules, il suffit de la vérifier sur les formules atomiques et de montrer qu'elle se conserve par $¬$, par les connecteurs binaires et par les quantificateurs.",
      juste: true,
      pourquoi: "C'est le principe d'induction sur les formules : les formules forment le plus petit ensemble qui contient les atomiques et est clos par ces constructions.",
    },
    {
      id: "l31",
      niveau: 4,
      notions: ["induction", "arbre"],
      type: "qcm",
      question: "À quoi sert la **lecture unique** ?",
      options: [
        { t: "À garantir qu'une formule a un seul connecteur principal, donc un sens univoque.", juste: true, pourquoi: "On définit la vérité d'une formule d'après son connecteur principal ; sans lecture unique, cette définition serait ambiguë." },
        { t: "À interdire qu'une même formule contienne deux fois le même symbole.", pourquoi: "Rien de tel : une formule peut contenir autant d'occurrences d'un symbole qu'on veut." },
        { t: "À rendre toutes les formules vraies.", pourquoi: "La lecture unique concerne la syntaxe, pas la vérité." },
      ],
    },
    {
      id: "l32",
      niveau: 5,
      notions: ["signature", "termes"],
      type: "qcm",
      plusieurs: true,
      question: "Dans la signature des groupes (constante $e$, fonctions *×* et $inv$, identité), lesquelles de ces expressions sont des formules bien formées ?",
      options: [
        { t: "$∀x(x × inv(x) = e)$", juste: true, pourquoi: "Un terme $x × inv(x)$ identifié à la constante $e$ : c'est l'axiome de l'inverse." },
        { t: "$∀x∀y∀z((x × y) × z = x × (y × z))$", juste: true, pourquoi: "L'associativité : une identité entre deux termes composés." },
        { t: "« ∀x(x × inv = e) »", pourquoi: "$inv$ est une fonction unaire : sans argument, $inv$ n'est pas un terme." },
        { t: "« ∀x(x × e) »", pourquoi: "$x × e$ est un terme, pas une formule : il manque un prédicat ou une identité." },
      ],
    },
    {
      id: "l33",
      niveau: 5,
      notions: ["portee", "conventions", "arbre"],
      type: "qcm",
      question: "Quelle formule, écrite avec toutes ses parenthèses, correspond à $∀x Fx ∧ ∃y Gy → Hx$ ?",
      options: [
        { t: "$(((∀x Fx) ∧ (∃y Gy)) → Hx)$", juste: true, pourquoi: "Les quantificateurs ne portent que sur l'atome qui les suit ; $∧$ lie plus fort que $→$ : on groupe d'abord les quantificateurs avec leur atome, puis la conjonction, puis l'implication." },
        { t: "$∀x(Fx ∧ ∃y(Gy → Hx))$", pourquoi: "Ici $∀x$ porte sur tout le reste, et $→$ est dans la portée de $∃y$ : ce n'est pas la lecture de la formule de départ." },
        { t: "$∀x(Fx ∧ ∃y Gy) → Hx$", pourquoi: "Ici $∀x$ porte sur la conjonction $Fx ∧ ∃y Gy$ : il faudrait des parenthèses dans la formule de départ." },
      ],
    },
    {
      id: "l34",
      niveau: 5,
      notions: ["abreviations", "signature", "identite"],
      type: "equivalence",
      a: "∃!x Fx",
      b: "∃x Fx ∧ ∀x∀y((Fx ∧ Fy) → x = y)",
      consigne: "C'est une seconde définition possible de « il existe exactement un $x$ tel que $Fx$ ». Est-elle équivalente à la première ?",
    },
  ],
};
