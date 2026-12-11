import type { Chapitre } from "../types";

export const libresLiees: Chapitre = {
  id: "libres-liees",
  titre: "Variables libres et liées, substitution",
  resume: "Occurrences libres et liées, formules closes, substitution sans capture, renommage.",
  notions: [
    { id: "occurrence", nom: "Occurrence d'une variable" },
    { id: "liee", nom: "Occurrence liée et quantificateur lieur" },
    { id: "libre", nom: "Occurrence libre, variables libres d'une formule" },
    { id: "close", nom: "Formules closes (énoncés) et formules ouvertes" },
    { id: "cloture", nom: "Clôture universelle" },
    { id: "muette", nom: "Variable muette et renommage des variables liées" },
    { id: "alpha", nom: "α-équivalence" },
    { id: "substitution", nom: "Substitution φ[t/x]" },
    { id: "libre-pour", nom: "Terme libre pour une variable" },
    { id: "capture", nom: "Capture de variable" },
    { id: "pieges", nom: "Pièges : variable libre et liée à la fois, ombre, quantificateur vide" },
    { id: "signes-definition", nom: "Les signes ↦, := et ≝, et ≡_α" },
  ],
  sections: [
    {
      id: "intuition",
      titre: "Des variables qui parlent et des variables muettes",
      blocs: [
        {
          b: "p",
          t: "Dans « x² + 3x = 4 », la lettre x est une inconnue : on peut demander sa valeur, et l'égalité est vraie pour certaines valeurs de x et fausse pour d'autres. Dans « la somme des *i* pour *i* de 1 à *n* », la lettre *i* ne désigne rien : elle sert à écrire la somme, et l'on pourrait la remplacer par *k* sans que rien ne change ; mais *n* garde son importance. Cette distinction est aussi celle qui sépare, en logique, les variables **libres** des variables **liées**.",
        },
        {
          b: "def",
          titre: "variable libre, variable liée",
          t: [
            "Une variable est **libre** quand sa valeur compte : elle joue le rôle d'un pronom dont on doit encore dire à qui il renvoie. « $x$ est mortel » ne dit rien de précis tant qu'on ne sait pas qui est $x$.",
            "Une variable est **liée** quand un quantificateur la rend muette : dans $∀x Mortel(x)$, la lettre $x$ n'est qu'un moyen de dire « tout individu » ; on peut l'écrire $y$ ou $z$ sans changer le sens.",
          ],
        },
        {
          b: "p",
          t: "Dans une même formule, une variable peut être libre à un endroit et liée à un autre. Il ne faut donc pas parler de « la variable $x$ est libre » sans dire **où**. On raisonne sur des **occurrences**.",
        },
        {
          b: "def",
          titre: "occurrence",
          t: [
            "Une **occurrence** d'une variable dans une formule est une des places où elle est écrite. Dans $Rxy ∧ ∀x Fx$, la variable $x$ a trois occurrences : celle de $Rxy$, celle qui suit le quantificateur ($∀x$), et celle de $Fx$. $y$ en a une.",
            "L'occurrence qui suit un quantificateur ($∀x$, $∃y$) est l'occurrence **liante** : elle annonce la variable que le quantificateur lie. Elle est toujours liée, par ce quantificateur lui-même. Dans les exercices de ce chapitre, on classe les occurrences qui apparaissent comme **arguments** des prédicats, c'est-à-dire dans les formules atomiques.",
          ],
        },
      ],
    },
    {
      id: "definitions",
      titre: "Occurrences libres et liées",
      blocs: [
        {
          b: "p",
          t: "On commence par l'idée, puis par la définition précise, par induction sur les formules.",
        },
        {
          b: "def",
          titre: "occurrence liée, occurrence libre (idée)",
          t: "Une occurrence d'une variable $x$ est **liée** quand elle se trouve dans la portée d'un quantificateur $∀x$ ou $∃x$. Quand il y en a plusieurs, c'est le quantificateur **le plus proche** (le plus intérieur) qui la lie. Elle est **libre** quand aucun quantificateur sur $x$ ne la contient dans sa portée.",
        },
        {
          b: "p",
          t: "Touche les quantificateurs et les variables de ces formules pour voir qui lie quoi. Observe en particulier que la dernière occurrence de $x$ dans la première n'est pas liée.",
        },
        { b: "liaisons", f: "∀x Fx → Gx", legende: "La portée de $∀x$ est $Fx$ : l'occurrence de $x$ dans $Gx$ est libre." },
        { b: "liaisons", f: "∃x(Fx ∧ ∀y Rxy) ∨ Fy", legende: "Le $y$ de $Rxy$ est lié par $∀y$ ; celui de $Fy$, à la fin, est hors de sa portée : il est libre." },
        { b: "liaisons", f: "∀x(Fx → ∃x Gx)", legende: "Le second $∃x$ **reprend** la variable : le $x$ de $Gx$ est lié par lui, et non par le $∀x$ extérieur. Les deux quantificateurs ne disent pas la même chose." },
        {
          b: "def",
          titre: "occurrence libre (définition inductive)",
          t: [
            "Les occurrences **libres** d'une variable $x$ se définissent par induction sur la formule :",
            "(L1) dans une formule atomique, **toute** occurrence de $x$ est libre ;",
            "(L2) les occurrences libres de $x$ dans $¬φ$ sont celles de $φ$ ; dans $φ ∧ ψ$ (ou ∨, →, ↔), ce sont celles de $φ$ et celles de $ψ$ ;",
            "(L3) dans $∀y φ$ et $∃y φ$ : si $x$ est la variable $y$ elle-même, aucune occurrence de $x$ n'est libre ; si $x$ est une autre variable, les occurrences libres de $x$ sont celles de $φ$.",
            "Une occurrence qui n'est pas libre est **liée**. Le quantificateur qui la **lie** est le $∀y$ ou $∃y$ le plus intérieur dont la portée contient l'occurrence, avec $y$ = $x$.",
          ],
        },
        {
          b: "def",
          titre: "variables libres d'une formule",
          t: [
            "Une variable est **libre dans une formule** quand elle y a **au moins une** occurrence libre. L'ensemble des variables libres de $φ$ se note *FV(φ)* (de l'anglais *free variables*) et se calcule par induction :",
            "*FV* d'une formule atomique : l'ensemble des variables des termes qui la composent ;",
            "*FV(¬φ)* = *FV(φ)* ; *FV(φ ∧ ψ)* = *FV(φ)* ∪ *FV(ψ)* (de même pour ∨, →, ↔) ;",
            "*FV(∀x φ)* = *FV(∃x φ)* = *FV(φ)* privé de $x$.",
          ],
        },
        {
          b: "ex",
          titre: "calculer FV pas à pas",
          t: [
            "Soit $φ$ = $∀x(Rxy → ∃z Rzx)$.",
            "*FV(Rxy)* = ${x, y}$ ; *FV(Rzx)* = ${z, x}$.",
            "*FV(∃z Rzx)* = ${z, x}$ privé de $z$ = ${x}$.",
            "*FV(Rxy → ∃z Rzx)* = ${x, y}$ ∪ ${x}$ = ${x, y}$.",
            "*FV(∀x(…))* = ${x, y}$ privé de $x$ = ${y}$. Seule la variable $y$ est libre.",
          ],
        },
        {
          b: "thm",
          nom: "un quantificateur lie sa variable",
          t: "Pour toute formule $φ$ et toute variable $x$, la variable $x$ n'est pas libre dans $∀x φ$ ni dans $∃x φ$. En revanche, d'autres variables de $φ$ peuvent y rester libres.",
          preuve: "C'est la clause (L3) de la définition : toutes les occurrences de $x$ à l'intérieur d'une formule $∀x φ$ sont liées, y compris l'occurrence liante. Les autres variables ne sont pas touchées par le quantificateur.",
        },
        {
          b: "piege",
          titre: "libre dans un morceau, liée dans le tout",
          t: "Le statut d'une occurrence dépend de **toute la formule qui l'entoure**. Dans $Fx$, l'occurrence de $x$ est libre ; dans $∀x Fx$, la même occurrence est liée. De même, les sous-formules d'une formule close peuvent avoir des variables libres : $∀x(Fx → Gx)$ est close, bien que $Fx → Gx$ ne le soit pas.",
        },
        {
          b: "retenir",
          t: [
            "Libre ou liée, c'est une propriété d'une **occurrence**, pas d'une lettre.",
            "Une occurrence est liée par le quantificateur le plus intérieur sur cette lettre qui la contient dans sa portée ; sinon elle est libre.",
            "*FV(∀x φ)* = *FV(φ)* sans $x$ ; dans une formule atomique, toutes les variables sont libres.",
          ],
        },
      ],
    },
    {
      id: "closes",
      titre: "Formules closes et formules ouvertes",
      blocs: [
        {
          b: "def",
          titre: "formule close, formule ouverte",
          t: [
            "Une formule est **close** (on dit aussi un **énoncé**, une **phrase**) quand elle n'a aucune variable libre. Elle est **ouverte** dans le cas contraire.",
            "$∀x(Fx → Gx)$ et $∃y Rya$ sont closes ; $Fx → Gx$ et $∃y Rxy$ sont ouvertes ($x$ est libre dans chacune).",
          ],
        },
        {
          b: "p",
          t: "Cette distinction a un sens profond. Une formule close **dit quelque chose** : elle est vraie ou fausse dans une structure donnée, sans qu'on ait rien d'autre à préciser. Une formule ouverte **exprime une condition** sur les valeurs de ses variables libres : « $x$ est mortel », « $x$ aime $y$ ». Elle devient vraie ou fausse seulement quand on dit de quels individus on parle, par une **assignation** (chapitre « Structures et vérité »).",
        },
        {
          b: "ex",
          titre: "une condition qui se vérifie",
          t: [
            "$Homme(x) ∧ Philosophe(x)$ n'est ni vraie ni fausse : elle est vraie de Socrate et de Platon, fausse de Marie qui est une boulangère. C'est une **propriété** de $x$.",
            "$Aime(x, y)$ est une **relation** entre $x$ et $y$ ; $∃y Aime(x, y)$ est une propriété de $x$ (« $x$ aime quelqu'un »), qui ne dépend plus de $y$, puisque $y$ est liée.",
            "$∀x∃y Aime(x, y)$ est un énoncé : « tout le monde aime quelqu'un ».",
          ],
        },
        {
          b: "p",
          t: "Quand on veut mettre en évidence les variables libres, on les nomme entre parenthèses : $φ(x)$ ou $φ(x, y)$. Cela signifie que les variables libres de la formule sont parmi celles qui sont nommées ; $φ(x, y)$ est une propriété de deux variables, une relation binaire.",
        },
        {
          b: "piege",
          titre: "traduire en laissant une variable libre",
          t: "Quand on traduit une phrase du français, on doit obtenir un énoncé (une formule close). « Marie aime quelqu'un » est $∃x Aime(marie, x)$ ; si l'on écrit $Aime(marie, x)$, on a oublié le quantificateur : la formule parle d'un $x$ dont personne ne dit qui il est. Sauf cas particulier, une formule qui traduit une phrase n'a **aucune** variable libre.",
        },
        { b: "h", t: "La clôture universelle" },
        {
          b: "def",
          titre: "clôture universelle, clôture existentielle",
          t: [
            "Si les variables libres de $φ$ sont $x₁$, …, $xₙ$, la **clôture universelle** de $φ$ est l'énoncé $∀x₁ … ∀xₙ φ$ ; la **clôture existentielle** est $∃x₁ … ∃xₙ φ$. Dans les deux cas, on quantifie **exactement** les variables libres de $φ$.",
            "Comme les $∀$ consécutifs commutent ($∀x∀y φ$ équivaut à $∀y∀x φ$, ce qui se démontrera au chapitre « Lois et équivalences du premier ordre »), l'ordre dans lequel on les écrit n'importe pas.",
          ],
        },
        {
          b: "ex",
          t: [
            "La clôture universelle de $x < y → ∃z(x < z ∧ z < y)$ (dont les variables libres sont $x$ et $y$, car $z$ est liée) est $∀x∀y(x < y → ∃z(x < z ∧ z < y))$ : « entre deux éléments comparables, on en trouve un troisième ». C'est la propriété de densité d'un ordre.",
            "Sa clôture existentielle, $∃x∃y(x < y → ∃z(x < z ∧ z < y))$, dit tout autre chose.",
          ],
        },
        {
          b: "rem",
          t: "En mathématiques, on écrit souvent une formule ouverte pour affirmer sa clôture universelle : « $x + y = y + x$ » asserte que cela vaut pour tous $x$ et $y$. De même, on dit qu'une formule ouverte est **valide** quand sa clôture universelle l'est. Cette convention est commode, mais elle n'est pas innocente : « $Fx$ ⊨ $∀x Fx$ » est juste ou non selon qu'on lit les formules ouvertes avec la convention globale ou locale. Le chapitre « Structures et vérité » fixe les définitions ; ici, on n'écrit que des énoncés quand on parle de conséquence.",
        },
        {
          b: "retenir",
          t: [
            "Formule close = aucune variable libre : un énoncé, vrai ou faux dans une structure.",
            "Formule ouverte = au moins une variable libre : une condition, qui demande une assignation.",
            "La clôture universelle quantifie exactement les variables libres, par des $∀$.",
          ],
        },
      ],
    },
    {
      id: "muettes",
      titre: "Variables muettes et renommage",
      blocs: [
        {
          b: "p",
          t: "Une variable liée est **muette** : son nom n'a aucune importance, seul compte le fait qu'elle est liée au même quantificateur partout. $∀x Fx$ et $∀y Fy$ disent la même chose, comme ∫₀¹ t² dt et ∫₀¹ u² du désignent le même nombre. Une variable libre, au contraire, n'est pas renommable : $Fx$ et $Fy$ ne parlent pas du même individu.",
        },
        {
          b: "def",
          titre: "renommage d'une variable liée",
          t: "**Renommer** la variable liée $x$ d'une sous-formule $∀x φ$ en $y$, c'est la remplacer par $∀y φ'$ où $φ'$ est obtenue en mettant $y$ à la place de chaque occurrence libre de $x$ dans $φ$. C'est permis lorsque deux conditions sont réunies : (1) $y$ n'a **aucune occurrence libre** dans $φ$, et (2) aucune occurrence libre de $x$ dans $φ$ n'est dans la portée d'un quantificateur sur $y$ (on dit que $y$ est **libre pour** $x$ dans $φ$). On renomme de même $∃x φ$.",
        },
        {
          b: "ex",
          titre: "renommages permis et interdits",
          t: [
            "Permis : $∀x(Fx → ∃y Rxy)$ devient $∀u(Fu → ∃y Ruy)$ (on remplace $x$ par une variable neuve $u$).",
            "Interdit : $∀x Rxy$ en $∀y Ryy$. La condition (1) est violée : $y$ est libre dans $Rxy$, et après le renommage elle est capturée par le nouveau $∀y$. La formule initiale parle d'un $y$ extérieur ; la nouvelle, plus du tout.",
            "Interdit aussi : $∀x∃y Rxy$ en $∀y∃y Ryy$. La condition (2) est violée : l'occurrence de $x$ dans $Rxy$ est dans la portée de $∃y$ ; elle serait capturée.",
          ],
        },
        {
          b: "def",
          titre: "α-équivalence",
          t: "Deux formules sont **α-équivalentes** quand l'une s'obtient de l'autre par une suite de renommages de variables liées. Elles ont la même structure et les mêmes variables libres, aux noms des variables liées près. On note parfois φ ≡_α ψ.",
        },
        {
          b: "rem",
          t: "Le signe ≡_α n'est pas l'équivalence logique ≡ : c'est une relation **purement syntaxique** (deux formules identiques aux noms des variables liées près). Deux formules α-équivalentes sont logiquement équivalentes, mais la réciproque est fausse : $Fx ∧ Gx$ et $Gx ∧ Fx$ sont logiquement équivalentes sans être α-équivalentes."
        },
        {
          b: "def",
          titre: "trois signes du métalangage qui servent à décrire : ↦, := et ≝",
          t: [
            "**↦** (« est envoyé sur ») décrit une fonction ou une substitution point par point : $x ↦ d$ dit que $x$ reçoit la valeur $d$, comme dans la fonction carré, $n ↦ n²$. Ne le confonds pas avec la flèche simple → : celle de l'implication relie des formules ; celle des types de fonctions (*f : ℕ → ℕ*) relie des ensembles de départ et d'arrivée, alors que ↦ décrit ce que devient un élément.",
            "**:=** se lit « est défini comme » ou « reçoit la valeur » : il introduit une notation ou une valeur (comme l'affectation en programmation). Ne le confonds pas avec **=** : « $x := 3$ » est une décision, ni vraie ni fausse, tandis que « $x = 3$ » est une affirmation, vraie ou fausse. Le signe **≝** (ou ≜, ou « =def ») a le même emploi chez certains auteurs ; d'autres écrivent = ou ≡ dans une définition, ce qui prête à confusion avec l'égalité et l'équivalence logique : lis le contexte.",
            "Ces signes sont du métalangage : ils ne figurent jamais dans une formule."
          ]
        },
        {
          b: "ex",
          titre: "α-équivalentes ou non",
          t: [
            "$∀x(Fx → ∃y Rxy)$, $∀y(Fy → ∃x Ryx)$ et $∀u(Fu → ∃v Ruv)$ sont α-équivalentes : la même phrase, avec des noms de variables liées différents.",
            "$∀x(Fx → ∃y Rxy)$ et $∀x(Fx → ∃y Ryx)$ ne le sont pas : dans la seconde, la relation est lue à l'envers (la première dit « tout $F$ aime quelqu'un », la seconde « tout $F$ est aimé de quelqu'un »). Ce ne sont pas non plus deux formules équivalentes : on peut les séparer par une structure.",
          ],
        },
        {
          b: "thm",
          nom: "le renommage conserve le sens",
          t: "Si $y$ n'a aucune occurrence libre dans $φ$ et est libre pour $x$ dans $φ$, alors $∀x φ$ est logiquement équivalente à $∀y φ'$ (où $φ'$ est le résultat de la substitution de $y$ à $x$ dans $φ$). Deux formules α-équivalentes sont donc logiquement équivalentes.",
          preuve: "Soit *M* une structure et *g* une assignation. Par le lemme de substitution (section suivante), *M, g[y ↦ d] ⊨ φ'* si et seulement si *M, g[y ↦ d][x ↦ d] ⊨ φ*, pour tout élément *d*. Comme $y$ n'est pas libre dans $φ$, la valeur donnée à $y$ n'intervient pas dans $φ$ : cette condition revient à *M, g[x ↦ d] ⊨ φ*. Dire que cela vaut pour tout *d* revient à dire *M, g ⊨ ∀x φ* d'une part, *M, g ⊨ ∀y φ'* d'autre part.",
        },
        {
          b: "rem",
          titre: "la convention de variables propres",
          t: "On suppose souvent, par commodité, que dans une formule donnée les variables liées ont toutes des noms **différents** les uns des autres et **différents** des variables libres (on dit qu'on a choisi des variables « propres », ou *hygiéniques*). On y arrive par renommage, puisque l'α-équivalence ne change pas le sens. En informatique, c'est la même idée que la portée lexicale des variables d'un programme et l'α-conversion du λ-calcul ; les indices de De Bruijn (1972) poussent l'idée à l'extrême en supprimant les noms de variables liées.",
        },
        {
          b: "retenir",
          t: [
            "Une variable liée est muette : on peut la renommer, pourvu que le nouveau nom ne soit ni libre dans la portée, ni capturé par un quantificateur intérieur.",
            "Deux formules α-équivalentes disent la même chose.",
            "Une variable libre ne se renomme pas : $Fx$ et $Fy$ sont des conditions différentes.",
          ],
        },
      ],
    },
    {
      id: "substitution",
      titre: "La substitution",
      blocs: [
        {
          b: "p",
          t: "Pour appliquer une propriété générale à un cas particulier, on remplace la variable par un terme : de « pour tout $x$, $x$ est mortel » on passe à « Socrate est mortel ». Cette opération, la **substitution**, est au cœur des règles de raisonnement du premier ordre (∀E, ∃I) ; il faut la définir avec soin.",
        },
        {
          b: "def",
          titre: "substitution dans un terme",
          t: [
            "Le résultat de la substitution du terme $t$ à la variable $x$ dans un terme $u$ se note *u[t/x]* et se définit par induction sur $u$ :",
            "si $u$ est la variable $x$, *u[t/x]* = $t$ ; si $u$ est une autre variable ou une constante, *u[t/x]* = $u$ ;",
            "si $u$ = *f(u₁, …, uₙ)*, *u[t/x]* = *f(u₁[t/x], …, uₙ[t/x])*.",
          ],
        },
        {
          b: "def",
          titre: "substitution dans une formule",
          t: [
            "Le résultat de la substitution de $t$ à $x$ dans la formule $φ$, noté *φ[t/x]*, remplace chaque occurrence **libre** de $x$ dans $φ$ par $t$ :",
            "pour une formule atomique, on substitue dans chaque terme ; *(¬φ)[t/x]* = ¬*φ[t/x]* ; *(φ ∧ ψ)[t/x]* = *φ[t/x]* ∧ *ψ[t/x]* (de même pour ∨, →, ↔) ;",
            "pour un quantificateur $∀y$ (ou $∃y$) : si $y$ est $x$, rien ne change ($x$ n'est pas libre dans la portée) ; si $y$ est une autre variable qui n'est pas dans $t$, ou si $x$ n'est pas libre dans la portée, on substitue dans la portée ; si au contraire $y$ est dans $t$ et que $x$ est libre dans la portée, il y a risque de **capture** (section suivante) : on renomme d'abord $y$.",
          ],
        },
        {
          b: "ex",
          titre: "des substitutions",
          t: [
            "$Fx → Gx$ avec $a$ à la place de $x$ donne $Fa → Ga$.",
            "$∀x Fx → Gx$ avec $b$ à la place de $x$ donne $∀x Fx → Gb$ : seule l'occurrence **libre** (celle de $Gx$) est remplacée, l'occurrence liée de $∀x Fx$ ne l'est pas.",
            "$Rxy ∧ ∃x Fx$ avec $père(a)$ à la place de $x$ donne $R(père(a), y) ∧ ∃x Fx$.",
            "$∃y Rxy$ avec $f(a)$ à la place de $x$ donne $∃y R(f(a), y)$.",
          ],
        },
        {
          b: "p",
          t: "On écrit $φ(x)$ pour une formule dont on regarde la variable $x$, et $φ(t)$ pour *φ[t/x]* : « $φ$ appliqué au terme $t$ ». La notation *φ[t/x]* est parfois écrite *φ(t/x)*, *φ(x := t)* ou *{t/x}φ* ; elle dit la même chose.",
        },
        {
          b: "rem",
          titre: "substitution simultanée",
          t: "On peut substituer plusieurs termes d'un seul coup, en même temps : *φ[t₁/x₁, t₂/x₂]*. Le résultat dépend du caractère simultané des remplacements. Pour $Rxy$ : la substitution simultanée de $y$ à $x$ et de $x$ à $y$ donne $Ryx$ (on échange), tandis que faire d'abord $y$ à la place de $x$ ($Ryy$) puis $x$ à la place de $y$ donne $Rxx$. L'unification (chapitre « Unification et résolution ») utilise des substitutions simultanées.",
        },
        {
          b: "thm",
          nom: "lemme de substitution",
          t: "Si $t$ est libre pour $x$ dans $φ$, alors pour toute structure *M* et toute assignation *g* : *φ[t/x]* est vraie dans *M* sous *g* si et seulement si $φ$ est vraie dans *M* sous l'assignation qui envoie $x$ sur la valeur de $t$ dans *M* sous *g*. On dit que substituer $t$ à $x$ revient à donner à $x$ la valeur de $t$.",
          preuve: "Par induction sur $φ$. Les cas atomiques se règlent sur les termes ; ceux de ¬ et des connecteurs binaires sont immédiats. Pour $∀y ψ$ : si $y$ est $x$ ou si $x$ n'est pas libre dans $ψ$, rien n'est à faire ; sinon, $y$ n'est pas dans $t$ (puisque $t$ est libre pour $x$), si bien que modifier la valeur de $y$ ne change pas la valeur de $t$, et l'hypothèse de récurrence sur $ψ$ s'applique. La condition « libre pour » intervient exactement à cet endroit.",
        },
        {
          b: "p",
          t: "Ce lemme est ce qui justifie la règle ∀E de la déduction naturelle : de $∀x φ$ on tire *φ[t/x]*, **à condition** que $t$ soit libre pour $x$ dans $φ$. Les règles ∀I et ∃E font l'opération inverse : elles remplacent un nom $a$ par une variable, ce qui est une substitution de $x$ à $a$ lue à l'envers.",
        },
        {
          b: "retenir",
          t: [
            "*φ[t/x]* remplace par $t$ les occurrences **libres** de $x$ dans $φ$, et elles seules.",
            "Pour un quantificateur sur $x$, il n'y a rien à substituer à l'intérieur : $x$ y est lié.",
            "Si une variable de $t$ tombe sous un quantificateur de $φ$, il y a capture : il faut renommer avant de substituer.",
          ],
        },
      ],
    },
    {
      id: "capture",
      titre: "Termes libres pour une variable, capture",
      blocs: [
        {
          b: "p",
          t: "La substitution a un danger : si on met un terme contenant la variable $y$ dans la portée d'un quantificateur sur $y$, cette variable est **capturée** : elle devient liée, et le sens de la formule change. Voici l'exemple fondamental.",
        },
        {
          b: "ex",
          titre: "une capture, et ce qu'elle casse",
          t: [
            "Soit $φ$ = $∃y x ≠ y$, qui dit : « il existe un individu différent de $x$ ». Cette formule est vraie, quelle que soit la valeur de $x$, dès qu'il y a au moins deux individus.",
            "Substituons-y $y$ à $x$, **sans précaution** : on obtient $∃y y ≠ y$, qui dit « il existe un individu différent de lui-même » : une formule fausse partout. Le $y$ qu'on a introduit a été capturé par le $∃y$ qui le surplombait.",
            "La bonne substitution renomme d'abord la variable liée : $∃z x ≠ z$ devient, après substitution, $∃z y ≠ z$ : « il existe un individu différent de $y$ ». Le sens est préservé.",
          ],
        },
        {
          b: "liaisons",
          f: "∃y y ≠ y",
          legende: "Le résultat fautif de la substitution naïve : les deux $y$ sont désormais liés par le même $∃y$, ce qui n'est pas ce qu'on voulait.",
        },
        {
          b: "def",
          titre: "terme libre pour une variable",
          t: [
            "Un terme $t$ est **libre pour** $x$ dans $φ$ quand aucune variable de $t$ n'est capturée par la substitution : aucune occurrence libre de $x$ dans $φ$ ne se trouve dans la portée d'un quantificateur $∀y$ ou $∃y$ où $y$ est une variable de $t$. On dit aussi que $t$ est **substituable** à $x$ dans $φ$.",
            "Quelques cas simples : un terme **clos** (sans variable) est libre pour toute variable dans toute formule ; la variable $x$ est libre pour elle-même ; si $x$ n'est pas libre dans $φ$, tout terme est libre pour $x$ (il n'y a rien à substituer).",
          ],
        },
        {
          b: "ex",
          titre: "libre pour, ou non",
          t: [
            "$y$ est libre pour $x$ dans $Fx → Gy$ (aucun quantificateur).",
            "$y$ n'est **pas** libre pour $x$ dans $∃y Rxy$ : l'occurrence libre de $x$ est dans la portée de $∃y$.",
            "$y$ est libre pour $x$ dans $∃y Rzy$ : $x$ n'y est pas libre, il n'y a rien à remplacer.",
            "$f(y)$ n'est pas libre pour $x$ dans $∀y(Fy → Rxy)$ : la variable $y$ de $f(y)$ serait capturée par $∀y$.",
            "$a$ (une constante) est libre pour $x$ dans toute formule.",
          ],
        },
        {
          b: "def",
          titre: "substitution sans capture",
          t: "Deux façons de procéder. (1) On ne **définit** la substitution *φ[t/x]* que lorsque $t$ est libre pour $x$ dans $φ$ (c'est la convention de nombreux manuels). (2) On **permet** toujours la substitution, en renommant automatiquement les variables liées gênantes avant de substituer : c'est la convention de cet espace. Dans $∃y Rxy$ avec $y$ à la place de $x$, on renomme $y$ en une variable neuve $z$ : $∃z Rxz$, puis on substitue : $∃z Ryz$. Le résultat est défini à α-équivalence près : $∃u Ryu$ conviendrait aussi.",
        },
        {
          b: "p",
          t: "Pour voir que la condition est indispensable, regarde la conséquence suivante : de $∀x∃y x ≠ y$ (« il y a toujours quelqu'un d'autre ») on peut conclure $∃z a ≠ z$ (une bonne instance), mais **pas** $∃y y ≠ y$ (l'instance capturée). Un contre-modèle de l'inférence, c'est toute structure d'au moins deux éléments : la prémisse y est vraie, et la conclusion, fausse partout.",
        },
        {
          b: "piege",
          titre: "oublier de renommer, ou renommer trop",
          t: "Deux erreurs symétriques. Substituer sans renommer quand il y a capture change le sens (exemple ci-dessus). Et renommer, ou substituer, aussi les occurrences **liées** de $x$ est une faute : $∀x Fx → Gx$ avec $b$ à la place de $x$ donne $∀x Fx → Gb$, et non « ∀b Fb → Gb » (ce qui n'a même pas de sens : on ne quantifie pas une constante).",
        },
        {
          b: "retenir",
          t: [
            "$t$ est libre pour $x$ dans $φ$ quand aucune variable de $t$ n'est capturée par un quantificateur de $φ$ au-dessus d'une occurrence libre de $x$.",
            "Un terme clos est toujours libre pour toute variable ; une variable est libre pour elle-même.",
            "Quand $t$ n'est pas libre pour $x$, on renomme les variables liées gênantes avant de substituer.",
          ],
        },
      ],
    },
    {
      id: "pieges",
      titre: "Pièges et habitudes",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Une variable à la fois libre et liée", t: "Dans $Fx ∧ ∃x Gx$, le premier $x$ est libre, le second est lié. La formule est ouverte, et la variable $x$ est libre dans la formule (elle y a une occurrence libre) bien qu'elle y soit aussi quantifiée. On évite d'écrire de telles formules en renommant : $Fx ∧ ∃y Gy$." },
            { titre: "L'ombre", t: "Dans $∀x(Fx → ∃x Gx)$, le quantificateur intérieur *masque* le quantificateur extérieur pour tout ce qui est dans sa portée. Les deux $∃x$ et $∀x$ ne disent pas la même chose, bien que la lettre soit la même. Pour la lisibilité, on écrit plutôt $∀x(Fx → ∃y Gy)$." },
            { titre: "Le quantificateur vide", t: "Dans $∀x Fa$, la variable $x$ n'apparaît pas dans la portée : le quantificateur ne lie rien. La formule est bien formée (son équivalence avec $Fa$ est expliquée au chapitre « Lois et équivalences du premier ordre »). On le signale parfois comme une faute de style." },
            { titre: "Deux ∃x ne sont pas un ∃x", t: "$∃x Fx ∧ ∃x Gx$ (« il y a un $F$ et il y a un $G$ ») ne dit pas $∃x(Fx ∧ Gx)$ (« il y a un individu à la fois $F$ et $G$ »). Les deux $x$ sont des variables muettes indépendantes : les deux témoins peuvent être différents." },
            { titre: "Variable libre et constante", t: "Une constante désigne un individu fixe. Une variable libre est un trou à remplir par une assignation, qui peut changer. Dans une preuve, on emploie des **noms** (des constantes) pour parler d'un individu quelconque : $Fa$, et non $Fx$ ; le chapitre « La déduction naturelle du premier ordre » le précise." },
          ],
        },
        {
          b: "p",
          t: "Une bonne méthode, quand une formule est confuse : **repérer** d'abord chaque quantificateur et sa portée, puis **classer** chaque occurrence (liée par lequel ? libre ?), enfin **renommer** les variables liées pour qu'il n'y en ait pas deux qui portent le même nom. C'est la routine qu'on applique avant toute manipulation (substitution, passage à la forme prénexe, skolémisation).",
        },
        {
          b: "retenir",
          t: [
            "Avant de manipuler une formule, classe ses occurrences ; en cas de doute, renomme les variables liées pour qu'elles aient chacune leur nom.",
            "Un énoncé n'a pas de variable libre ; une formule qui en a n'est vraie ou fausse que sous une assignation.",
            "$∃x Fx ∧ ∃x Gx$ n'équivaut pas à $∃x(Fx ∧ Gx)$.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "v1",
      niveau: 1,
      notions: ["libre", "occurrence"],
      type: "libres",
      formule: "Fx ∧ Gy",
      consigne: "Touche les occurrences **libres**.",
    },
    {
      id: "v2",
      niveau: 1,
      notions: ["liee", "libre"],
      type: "libres",
      formule: "∀x Fx",
      consigne: "Touche les occurrences libres (s'il y en a).",
    },
    {
      id: "v3",
      niveau: 1,
      notions: ["libre", "liee"],
      type: "libres",
      formule: "∀x Fx → Gx",
      consigne: "Touche les occurrences libres. Attention à la portée de $∀x$.",
    },
    {
      id: "v4",
      niveau: 1,
      notions: ["liee"],
      type: "vraifaux",
      affirmation: "Dans $∀x Fx$, la variable $x$ est libre.",
      juste: false,
      pourquoi: "Toutes les occurrences de $x$ y sont liées par $∀x$, y compris celle de $Fx$. La formule est close.",
    },
    {
      id: "v5",
      niveau: 1,
      notions: ["occurrence"],
      type: "nombre",
      question: "Combien d'occurrences de $x$ contiennent les **formules atomiques** de $Rxx ∧ ∀x Fx$ ?",
      reponse: 3,
      pourquoi: "$Rxx$ en contient deux et $Fx$ une : trois occurrences de $x$ dans des formules atomiques. (On ne compte pas l'occurrence liante, qui suit le quantificateur.)",
    },
    {
      id: "v6",
      niveau: 2,
      notions: ["libre", "liee"],
      type: "libres",
      formule: "∀x(Fx → Gy)",
      consigne: "Touche les occurrences libres.",
    },
    {
      id: "v7",
      niveau: 2,
      notions: ["libre", "liee"],
      type: "libres",
      formule: "∃x Rxy ∧ Fx",
      consigne: "Touche les occurrences libres.",
    },
    {
      id: "v8",
      niveau: 2,
      notions: ["pieges", "libre"],
      type: "libres",
      formule: "Fx ∧ ∃x Gx",
      consigne: "Touche les occurrences libres : la même variable est libre à un endroit et liée à un autre.",
    },
    {
      id: "v9",
      niveau: 2,
      notions: ["libre", "close"],
      type: "nombre",
      question: "Combien de variables **distinctes** sont libres dans $∀x(Rxy → ∃z Rzw)$ ?",
      reponse: 2,
      pourquoi: "Quatre variables apparaissent : $x$, $y$, $z$, $w$. Mais $z$ est liée par $∃z$ et $x$ par $∀x$ : il reste $y$ et $w$, qui sont libres. Deux variables libres.",
    },
    {
      id: "v10",
      niveau: 2,
      notions: ["pieges", "libre", "liee"],
      type: "vraifaux",
      affirmation: "Une même variable peut avoir une occurrence libre et une occurrence liée dans la même formule.",
      juste: true,
      pourquoi: "Oui : dans $Fx ∧ ∃x Gx$, le $x$ de $Fx$ est libre, celui de $Gx$ est lié. C'est pourquoi on parle d'occurrences libres ou liées, et non de variables libres ou liées tout court.",
    },
    {
      id: "v11",
      niveau: 2,
      notions: ["close"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces formules sont closes (des énoncés) ?",
      options: [
        { t: "$∀x(Fx → Gx)$", juste: true, pourquoi: "Toutes les occurrences de $x$ sont liées par $∀x$ : aucune variable libre." },
        { t: "$∃y Rya$", juste: true, pourquoi: "La variable $y$ est liée ; $a$ est une constante, pas une variable." },
        { t: "$∃y Rxy$", pourquoi: "La variable $x$ y est libre : la formule est ouverte (« $x$ aime quelqu'un »)." },
        { t: "$Fx → ∀x Gx$", pourquoi: "Le premier $x$, celui de $Fx$, est libre : la formule est ouverte, même si le second est lié." },
      ],
    },
    {
      id: "v12",
      niveau: 2,
      notions: ["substitution"],
      type: "substitution",
      formule: "Fx → Gx",
      variable: "x",
      terme: "a",
    },
    {
      id: "v13",
      niveau: 2,
      notions: ["substitution", "liee"],
      type: "substitution",
      formule: "∀x Fx → Gx",
      variable: "x",
      terme: "b",
      consigne: "Remplace $x$ par $b$ : tu ne dois toucher que les occurrences libres.",
    },
    {
      id: "v14",
      niveau: 2,
      notions: ["substitution"],
      type: "substitution",
      formule: "Rxy ∧ ∃x Fx",
      variable: "x",
      terme: "père(a)",
    },
    {
      id: "v15",
      niveau: 2,
      notions: ["close", "cloture"],
      type: "qcm",
      question: "Quelle est la clôture universelle de $x < y → ∃z(x < z ∧ z < y)$ ?",
      options: [
        { t: "$∀x∀y(x < y → ∃z(x < z ∧ z < y))$", juste: true, pourquoi: "Les variables libres sont $x$ et $y$ ($z$ est liée) ; on les quantifie universellement, toutes les deux, et elles seules." },
        { t: "$∃x∃y(x < y → ∃z(x < z ∧ z < y))$", pourquoi: "C'est la clôture existentielle, pas l'universelle." },
        { t: "$∀x(x < y → ∃z(x < z ∧ z < y))$", pourquoi: "$y$ reste libre : la formule n'est pas close, la clôture n'est pas faite." },
      ],
    },
    {
      id: "sy29",
      niveau: 2,
      notions: [
        "signes-definition"
      ],
      type: "qcm",
      question: "Quelle différence y a-t-il entre « $x := 3$ » et « $x = 3$ » ?",
      options: [
        {
          t: "« $x := 3$ » est une décision (on donne la valeur 3 à $x$) ; « $x = 3$ » est une affirmation, vraie ou fausse.",
          juste: true,
          pourquoi: "Le signe := définit ou affecte ; le signe = affirme une égalité qui peut être fausse."
        },
        {
          t: "Aucune : ce sont deux écritures de l'égalité.",
          pourquoi: "Le deux-points change tout : := n'affirme rien, il introduit une valeur ou une notation."
        },
        {
          t: "« $x = 3$ » est une décision et « $x := 3$ » une affirmation.",
          pourquoi: "C'est l'inverse."
        },
        {
          t: "« $x := 3$ » est une formule du premier ordre, « $x = 3$ » n'en est pas une.",
          pourquoi: "Le signe = est la seule des deux écritures à pouvoir figurer dans une formule du premier ordre ; := appartient au métalangage."
        }
      ]
    },
    {
      id: "v16",
      niveau: 3,
      notions: ["libre", "liee"],
      type: "libres",
      formule: "∀x(Fx → ∃y Rxy) ∨ Gy",
      consigne: "Touche les occurrences libres.",
    },
    {
      id: "v17",
      niveau: 3,
      notions: ["libre", "liee", "pieges"],
      type: "libres",
      formule: "∃x(Rxy ∧ ∀y(Fy → Rxy))",
      consigne: "Touche les occurrences libres. Regarde bien quel quantificateur lie chaque $y$.",
    },
    {
      id: "v18",
      niveau: 3,
      notions: ["pieges", "liee"],
      type: "libres",
      formule: "∀x(Fx → ∃x Gx)",
      consigne: "Touche les occurrences libres (s'il y en a) : attention à l'ombre du quantificateur intérieur.",
    },
    {
      id: "v19",
      niveau: 3,
      notions: ["substitution", "libre-pour"],
      type: "substitution",
      formule: "∃y Rxy",
      variable: "x",
      terme: "z",
      consigne: "Remplace $x$ par $z$ : y a-t-il un risque de capture ?",
    },
    {
      id: "v20",
      niveau: 3,
      notions: ["capture", "substitution"],
      type: "substitution",
      formule: "∃y Rxy",
      variable: "x",
      terme: "y",
      consigne: "Remplace $x$ par $y$. Attention : $y$ est quantifiée dans la formule.",
      indice: "Renomme d'abord la variable liée $y$ en une variable neuve, puis substitue.",
    },
    {
      id: "v21",
      niveau: 3,
      notions: ["capture", "substitution"],
      type: "substitution",
      formule: "∀y(Fy → Rxy)",
      variable: "x",
      terme: "g(y, a)",
    },
    {
      id: "v22",
      niveau: 3,
      notions: ["substitution", "liee"],
      type: "substitution",
      formule: "Rxy ∨ ∀x Fx",
      variable: "x",
      terme: "y",
    },
    {
      id: "v23",
      niveau: 3,
      notions: ["libre-pour", "capture"],
      type: "vraifaux",
      affirmation: "La variable $y$ est libre pour $x$ dans $∃y Rxy$.",
      juste: false,
      pourquoi: "L'occurrence libre de $x$ dans $Rxy$ est dans la portée de $∃y$ : la substitution de $y$ à $x$ la capturerait. $y$ est libre pour $x$ si, par exemple, $∃y$ est remplacé par $∃z$.",
    },
    {
      id: "v24",
      niveau: 3,
      notions: ["libre-pour"],
      type: "qcm",
      plusieurs: true,
      question: "Pour la formule $∀y(Rxy ∨ Fz)$ et la variable $x$, lesquels de ces termes sont libres pour $x$ ?",
      options: [
        { t: "$a$", juste: true, pourquoi: "Un terme clos est libre pour toute variable." },
        { t: "$z$", juste: true, pourquoi: "Le quantificateur est $∀y$ ; $z$ n'est pas $y$, donc rien n'est capturé." },
        { t: "$f(z)$", juste: true, pourquoi: "Seule la variable $z$ intervient dans ce terme, et aucun quantificateur ne la lie dans la formule." },
        { t: "$y$", pourquoi: "L'occurrence libre de $x$ dans $Rxy$ est dans la portée de $∀y$ : $y$ y serait capturée." },
        { t: "$f(y)$", pourquoi: "Elle contient la variable $y$, qui serait capturée pour la même raison." },
      ],
    },
    {
      id: "v25",
      niveau: 3,
      notions: ["close", "libre"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "3"], ["3", "2"]] } },
      formule: "∃z(Rxz ∧ Rzy)",
      assignation: { x: "1", y: "2" },
      consigne: "Pour l'assignation donnée ($x$ = 1, $y$ = 2), la formule ouverte est-elle vraie ?",
    },
    {
      id: "v26",
      niveau: 3,
      notions: ["close", "muette"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "3"], ["3", "2"]] } },
      formule: "∃x∃y(Rxy ∧ Ryx)",
      consigne: "Cet énoncé n'a pas de variable libre : sa valeur ne dépend d'aucune assignation.",
    },
    {
      id: "v27",
      niveau: 3,
      notions: ["alpha", "muette"],
      type: "equivalence",
      a: "∀x(Fx → ∃y Rxy)",
      b: "∀y(Fy → ∃x Ryx)",
      consigne: "Ces deux formules sont-elles équivalentes ?",
    },
    {
      id: "sy30",
      niveau: 3,
      notions: [
        "signes-definition"
      ],
      type: "vraifaux",
      affirmation: "Dans « $n ↦ n²$ », la flèche ↦ est le connecteur de l'implication.",
      juste: false,
      pourquoi: "↦ se lit « est envoyé sur » : il décrit la valeur que prend la fonction en $n$. L'implication s'écrit →, et relie deux formules, non deux termes."
    },
    {
      id: "sy31",
      niveau: 3,
      notions: [
        "signes-definition"
      ],
      type: "vraifaux",
      affirmation: "Si deux formules sont logiquement équivalentes, elles sont α-équivalentes.",
      juste: false,
      pourquoi: "L'α-équivalence est syntaxique : même formule aux noms des variables liées près. Les formules $Fx ∧ Gx$ et $Gx ∧ Fx$ sont logiquement équivalentes, mais ne sont pas α-équivalentes (ce sont deux formules différentes). La réciproque est vraie."
    },
    {
      id: "v28",
      niveau: 4,
      notions: ["alpha", "muette", "pieges"],
      type: "equivalence",
      a: "∀x∃y Rxy",
      b: "∀y∃x Ryx",
      consigne: "On a renommé les variables liées **et** celles de $Rxy$ en même temps. Les deux formules sont-elles équivalentes ? Sinon, sépare-les par une structure.",
    },
    {
      id: "v29",
      niveau: 4,
      notions: ["muette", "capture"],
      type: "vraifaux",
      affirmation: "On peut renommer la variable liée $x$ de $∀x Rxy$ en $y$ : la formule $∀y Ryy$ obtenue est équivalente à la première.",
      juste: false,
      pourquoi: "Dans $∀x Rxy$, la variable $y$ est libre, et le renommage la capture : $∀y Ryy$ dit « $R$ est vraie de chaque élément avec lui-même », tout autre chose que « $R$ est vraie de chaque $x$ avec le $y$ donné ». Il faut un nom neuf : $∀u Ruy$.",
    },
    {
      id: "v30",
      niveau: 4,
      notions: ["capture", "libre-pour"],
      type: "validite",
      premisses: ["∀x∃y x ≠ y"],
      conclusion: "∃y y ≠ y",
      consigne: "On a substitué $y$ à $x$ dans $∃y x ≠ y$ sans renommer. La conclusion obtenue découle-t-elle de la prémisse ? Sinon, construis un contre-modèle.",
    },
    {
      id: "v31",
      niveau: 4,
      notions: ["capture", "substitution"],
      type: "validite",
      premisses: ["∀x∃y x ≠ y"],
      conclusion: "∃z a ≠ z",
      consigne: "Cette fois, on a renommé la variable liée avant de substituer $a$ à $x$. La conclusion découle-t-elle de la prémisse ?",
    },
    {
      id: "v32",
      niveau: 4,
      notions: ["capture", "alpha"],
      type: "contremodele",
      vraies: ["∀x∃y x ≠ y"],
      fausses: ["∃y y ≠ y"],
      consigne: "Construis une structure où $∀x∃y x ≠ y$ est vraie : elle réfute la conclusion capturée, qui est fausse partout.",
    },
    {
      id: "v33",
      niveau: 4,
      notions: ["close", "cloture"],
      type: "formaliser",
      phrase: "Quelqu'un aime Marie.",
      dictionnaire: { Aime: "x aime y", marie: "Marie" },
      attendue: "∃x Aime(x, marie)",
      consigne: "Attention : une phrase se traduit par un énoncé, sans variable libre.",
    },
    {
      id: "v34",
      niveau: 4,
      notions: ["pieges", "close"],
      type: "formaliser",
      phrase: "Il y a un étudiant et il y a un philosophe.",
      dictionnaire: { Etudiant: "x est un étudiant", Philosophe: "x est un philosophe" },
      attendue: "∃x Etudiant(x) ∧ ∃y Philosophe(y)",
      consigne: "La phrase ne dit pas que c'est la même personne.",
    },
    {
      id: "v35",
      niveau: 4,
      notions: ["pieges", "muette"],
      type: "equivalence",
      a: "∃x Fx ∧ ∃x Gx",
      b: "∃x(Fx ∧ Gx)",
      consigne: "Ces deux formules sont-elles équivalentes ? Sinon, sépare-les par une structure.",
    },
    {
      id: "v36",
      niveau: 5,
      notions: ["substitution", "libre-pour", "capture"],
      type: "qcm",
      question: "Que donne la substitution de $g(y)$ à $x$ dans $∀y(Rxy → ∃x Fx)$, avec renommage de la variable liée gênante ?",
      options: [
        { t: "$∀z(R(g(y), z) → ∃x Fx)$", juste: true, pourquoi: "La variable $y$ de $g(y)$ serait capturée par $∀y$ : on renomme d'abord $y$ en $z$. Seule l'occurrence libre de $x$ est remplacée ; celle de $Fx$ est liée par $∃x$." },
        { t: "$∀y(R(g(y), y) → ∃x Fx)$", pourquoi: "C'est la substitution naïve : le $y$ de $g(y)$ est capturé par $∀y$ et la formule change de sens." },
        { t: "$∀z(R(g(y), z) → ∃x F(g(y)))$", pourquoi: "On a aussi remplacé l'occurrence liée de $Fx$, ce qui est une faute : seule une occurrence libre se remplace." },
      ],
    },
    {
      id: "v37",
      niveau: 5,
      notions: ["substitution", "muette", "alpha"],
      type: "deduction",
      premisses: ["∀x∀y Rxy"],
      conclusion: "∀x Rxx",
      solution: [
        ["∀x∀y Rxy", 0, "hyp"],
        ["∀y Ray", 0, "toutE", 1],
        ["Raa", 0, "toutE", 2],
        ["∀x Rxx", 0, "toutI", 3],
      ],
      consigne: "Démontre que $∀x∀y Rxy$ entraîne $∀x Rxx$. Après ∀E, la variable $y$ est remplacée par le nom $a$, le même que celui de $x$ : c'est une substitution sans capture.",
    },
  ],
};
