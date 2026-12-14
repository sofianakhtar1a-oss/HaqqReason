import type { Chapitre } from "../types";

export const langage: Chapitre = {
  id: "langage",
  titre: "Le langage du second ordre",
  resume: "Variables de prédicats et de relations, arité, quantification sur elles, second ordre monadique, formules bien formées, variables libres et liées, schéma de compréhension.",
  notions: [
    { id: "alphabet", nom: "L'alphabet : lettres fixes et variables de prédicats" },
    { id: "arite", nom: "Arité : propriétés et relations" },
    { id: "formules", nom: "Termes, atomes et formules bien formées" },
    { id: "quantification", nom: "Quantifier sur une variable de prédicat (∀X, ∃X)" },
    { id: "libres-liees", nom: "Variables libres et liées, individus et prédicats" },
    { id: "monadique", nom: "Le second ordre monadique" },
    { id: "comprehension", nom: "Le schéma de compréhension" },
    { id: "instanciation", nom: "Instancier une variable de prédicat par une formule" },
    { id: "variables-so", nom: "∀x contre ∀X : quantifier sur les individus ou sur les propriétés" },
    { id: "exposant", nom: "La notation de l'arité en exposant et la double lecture ensemble de n-uplets" },
    { id: "quantif-prop", nom: "Quantifier sur les contenus propositionnels (∀p, ∃p)" },
    { id: "primitives", nom: "Les primitives →, ∀ (individus), ∀ (relations) et la notation à virgules" },
    { id: "substitution-formelle", nom: "La substitution d'une formule à une variable de relation (définition par clauses)" },
    { id: "regles", nom: "Les règles de déduction du second ordre : séquents, ∀i², ∀e², ∃" },
    { id: "remplacement", nom: "Le remplacement d'équivalents" },
    { id: "sc-theoreme", nom: "La compréhension, théorème du calcul" },
  ],
  sections: [
    {
      id: "alphabet",
      titre: "L'alphabet",
      blocs: [
        {
          b: "p",
          t: "Le langage du second ordre reprend l'alphabet du premier ordre (constantes, variables d'individus, symboles de fonctions, connecteurs, quantificateurs, identité : chapitre « Le langage du premier ordre ») et lui ajoute un seul ingrédient : des **variables de prédicats**. Voici les deux sortes de lettres de prédicats.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lettres de prédicats (fixes)", t: "$F$, $G$, $R$… : des propriétés ou relations **particulières**, qu'on interprète dans chaque structure." },
            { titre: "Variables de prédicats", t: "$X$, $Y$, $Z$… : elles parcourent des propriétés ou des relations ; on peut les quantifier." },
          ],
        },
        {
          b: "rem",
          t: "La seule différence entre une lettre fixe comme $F$ et une variable comme $X$ est qu'on peut écrire $∀X$ ou $∃X$ devant la seconde. Dans une structure, $F$ reçoit *une* extension, fixée une fois pour toutes par la structure ; $X$ recevra, au fil de l'évaluation, *chacune* des extensions possibles. Dans ce cours, on garde les majuscules pour les deux ; c'est le quantificateur qui dit si une lettre est liée (variable) ou non (fixe).",
        },
        {
          b: "piege",
          titre: "$∀x$ et $∀X$ : une lettre qui change tout",
          t: [
            "Les deux quantificateurs ne diffèrent que par la casse de la lettre, mais ils ne parcourent pas les mêmes choses. $∀x$ parcourt les **individus** du domaine ; $∀X$ parcourt ses **parties** (ses propriétés). Dans un domaine de trois éléments, $∀x$ prend donc trois valeurs, tandis que $∀X$ en prend huit. Confondre les deux fait changer le sens d'une phrase. Au premier ordre, $∃x(F(x) ∧ ¬G(x))$ dit qu'il y a un **individu** qui est $F$ sans être $G$. Au second ordre, $∃X(X(a) ∧ ¬X(b))$ dit qu'il y a une **propriété** que $a$ possède et que $b$ n'a pas : elle est vraie exactement quand $a$ et $b$ sont deux éléments différents (prendre pour $X$ la partie qui ne contient que $a$), et fausse quand ils coïncident.",
            "Les conventions varient : certains manuels notent l'arité en exposant (X² pour une variable de relation binaire), d'autres emploient P, Q, R pour les variables de prédicats. Dans ce cours, les minuscules x, y, z sont des variables d'individus et les majuscules X, Y, R des variables de prédicats, et le quantificateur suit la casse de sa variable."
          ]
        },
        {
          b: "rem",
          titre: "variables de fonctions",
          t: "On peut aussi quantifier sur des **fonctions** (des quantificateurs sur des symboles de fonctions), comme le faisait Frege. Cela n'ajoute rien d'essentiel : une fonction à $n$ places se code par sa relation fonctionnelle à $n+1$ places, dont on dit qu'elle est fonctionnelle par $∀x∃!y R(x, y)$. Ce cours n'utilise que des variables de relations.",
        },
        {
          b: "h",
          t: "Arité : propriétés et relations",
        },
        {
          b: "def",
          titre: "arité",
          t: [
            "L'**arité** d'une variable de prédicat est le nombre de termes auxquels elle s'applique. Une variable d'arité 1 tient la place d'une **propriété** : $X(x)$. Une variable d'arité 2 tient la place d'une **relation binaire** : $R(x, y)$. En général, une variable d'arité $n$ tient la place d'une relation $n$-aire : *X(t₁, …, tₙ)*.",
            "Chaque variable est employée avec **une seule arité** : on n'écrit pas à la fois $X(a)$ et $X(a, b)$ pour la même $X$ ; ce sont deux variables différentes.",
          ],
        },
        {
          b: "rem",
          t: "On autorise parfois l'arité 0 : une variable d'arité 0 est une variable *propositionnelle*, qu'on quantifie comme $∀X X$. Elle se comporte comme une variable qui prend une valeur de vérité. Les chapitres suivants ne s'en servent que pour les définitions de Church et Prawitz (chapitre « Ce qu'on peut exprimer ») ; la sémantique que le cours calcule sur de petites structures porte sur les arités 1 et plus.",
        },
        {
          b: "rem",
          titre: "la notation de l'arité en exposant",
          t: "Quand il faut préciser l'arité, on la note en exposant : *X¹* est une variable de propriété (ou d'ensemble d'individus), *X²* une variable de relation binaire (ou d'ensemble de couples), *Xⁿ* une variable de relation $n$-aire (ensemble de $n$-uplets). Propriété et ensemble sont ici deux noms pour la même chose, puisque toute propriété définit l'ensemble de ceux qui la possèdent : une variable de prédicat est donc aussi une variable d'ensemble de $n$-uplets.",
        },
        {
          b: "def",
          titre: "quantifier sur les propositions",
          t: [
            "On peut quantifier non seulement sur des individus ($∀x$) et sur des propriétés ($∀X$), mais aussi sur des **contenus propositionnels** : *∀p φ* se lit « quelle que soit la proposition $p$, φ », *∃p φ* « il existe une proposition $p$ telle que φ ». C'est la quantification sur des variables d'arité 0.",
            "Elle permet d'écrire des lois générales : en logique modale, *∀p (□p → p)* (« tout ce qui est nécessaire est vrai ») ou *∀p (p → ◇p)*. Elle est mise en œuvre dans les logiques modales du second ordre et dans l'argument ontologique de Gödel.",
          ],
        },
      ],
    },
    {
      id: "formules",
      titre: "Les formules bien formées",
      blocs: [
        {
          b: "def",
          titre: "formule du second ordre",
          t: [
            "Les **termes** sont ceux du premier ordre.",
            "Les **formules atomiques** sont : $t = u$ pour deux termes ; *F(t₁, …, tₙ)* pour une lettre fixe d'arité $n$ ; **X(t₁, …, tₙ) pour une variable de prédicat d'arité $n$**.",
            "Les **formules** s'obtiennent à partir des atomes par les connecteurs du premier ordre et par les quantificateurs : $∀x φ$, $∃x φ$ pour une variable d'individu, et **$∀X φ$, $∃X φ$ pour une variable de prédicat**.",
          ],
        },
        {
          b: "p",
          t: "Les arguments d'une variable de prédicat sont toujours des **termes** : des individus, jamais d'autres propriétés. On n'écrit pas *X(Y)* ; une telle formule serait du troisième ordre (chapitre « Du troisième ordre à l'ordre ω »).",
        },
        {
          b: "ex",
          titre: "des formules bien formées",
          t: [
            "$∀X(X(a) ∨ ¬X(a))$ : une variable unaire, une constante comme argument.",
            "$∃R∀x∀y(R(x, y) ↔ R(y, x))$ : une variable binaire, des variables d'individus.",
            "$∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → R(x, y))))$ : mélange de variables des deux sortes, avec une lettre fixe $R$.",
            "$∃X∀x(X(x) ↔ F(x))$ : une variable de prédicat liée, une lettre fixe $F$.",
          ],
        },
        {
          b: "piege",
          titre: "des écritures à refuser",
          t: [
            "$∀X(X(a, b) ∧ X(c))$ : la même variable $X$ avec deux arités. Ce n'est pas une formule du second ordre usuel.",
            "*X(Y)* : une variable de prédicat en argument d'une autre. Les arguments d'un prédicat sont des termes.",
            "$∀F …$ avec $F$ une lettre qu'on interprète dans la structure : une lettre fixe ne se quantifie pas. Si l'on quantifie, c'est que c'est une variable.",
          ],
        },
        {
          b: "arbre",
          f: "∀X(X(a) → ∃y(X(y) ∧ R(a, y)))",
        },
        {
          b: "p",
          t: "On lit sur l'arbre que la variable $X$ est liée par le quantificateur du haut, et que $y$ l'est par le $∃y$ plus bas. Les parenthèses et les priorités sont celles du premier ordre : un quantificateur porte sur la plus petite formule qui le suit, d'où les parenthèses autour de *X(a) → …*.",
        },
        {
          b: "rem",
          titre: "une base minimale : →, ∀ sur les individus, ∀ sur les relations",
          t: [
            "Au second ordre, il suffit de prendre comme primitifs l'implication et les deux quantificateurs universels (sur les individus et sur les relations) : les autres connecteurs et quantificateurs se définissent (voir « Les connecteurs de Church et Prawitz », chapitre « Ce qu'on peut exprimer »).",
            "On écrit *A₁, A₂ → B* pour $A₁ → (A₂ → B)$, et *A₁, A₂, A₃ → B* pour $A₁ → (A₂ → (A₃ → B))$ : les prémisses se lisent à gauche, séparées par des virgules, et la flèche finale annonce la conclusion. Cette notation sert à écrire les définitions de $∧$, $∨$, $∃$ et la récurrence.",
          ],
        },
      ],
    },
    {
      id: "liaison",
      titre: "Variables libres et liées",
      blocs: [
        {
          b: "p",
          t: "Les notions de variable **libre**, de variable **liée** et de formule **close** (une *phrase*) sont celles du chapitre « Variables libres et liées, substitution ».",
        },
        {
          b: "p",
          t: "Au second ordre, ce vocabulaire s'applique **deux fois** : aux variables d'individus et aux variables de prédicats. Dans $∃X(X(x) ∧ ¬X(y))$, la variable $X$ est liée, mais $x$ et $y$ sont libres : la formule n'est pas close, et sa vérité dépend de ce qu'on donne à $x$ et à $y$.",
        },
        {
          b: "liaisons",
          f: "∀X(X(x) → ∀y(X(y) → R(y, z)))",
          legende: "Touche $∀y$ : il lie les $y$ qui le suivent. Les variables $x$ et $z$ ne sont liées par rien : elles sont libres.",
        },
        {
          b: "ex",
          titre: "une formule à variable de prédicat libre",
          t: "$X(a) ∧ ¬X(c)$ contient la variable de prédicat $X$ **libre**. Sa vérité dépend de la propriété que l'on donne à $X$ : on dit qu'elle n'est pas close. Pour la fermer, on écrit $∃X(X(a) ∧ ¬X(c))$ (« $a$ a une propriété que $c$ n'a pas ») ou $∀X(X(a) ∧ ¬X(c))$ (fausse dans toute structure).",
        },
        {
          b: "piege",
          titre: "une variable de prédicat libre se comporte comme une lettre fixe",
          t: "Dans une structure, une variable de prédicat **libre** est évaluée comme une lettre fixe : il faut que l'assignation lui donne une extension. Un énoncé (une phrase) ne doit contenir **aucune** variable libre, ni d'individu ni de prédicat. Les lettres fixes, elles, n'ont pas à être quantifiées : leur interprétation vient de la structure.",
        },
      ],
    },
    {
      id: "monadique",
      titre: "Le second ordre monadique",
      blocs: [
        {
          b: "def",
          titre: "second ordre monadique",
          t: "La logique du **second ordre monadique** n'autorise que des variables de prédicats d'arité 1 : on quantifie sur des **propriétés** (des ensembles d'individus), jamais sur des relations de plus d'une place. On l'abrège souvent MSO (de l'anglais).",
        },
        {
          b: "ex",
          titre: "des énoncés monadiques",
          t: [
            "« Tout ensemble non vide a un plus petit élément pour $R$ » : $∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → R(x, y))))$ (le bon ordre, quand $R$ est un ordre total).",
            "« Il y a un sous-ensemble qui contient $a$ et pas $b$ » : $∃X(X(a) ∧ ¬X(b))$.",
          ],
        },
        {
          b: "ex",
          titre: "un énoncé qui demande une relation",
          t: "« Il existe une bijection entre $F$ et $G$ » exige de quantifier sur un ensemble de **couples** : *∃R(…)* avec $R$ binaire. Il n'est donc pas, tel quel, monadique. Dans une structure munie d'un codage des couples (comme l'arithmétique), on peut parfois remplacer les relations par des ensembles d'entiers ; ce n'est pas vrai en général.",
        },
        {
          b: "histoire",
          titre: "où le monadique est utile",
          t: [
            "Büchi (1960) et Elgot montrent que le second ordre monadique sur les mots finis dit exactement les langages réguliers de l'informatique théorique ; Rabin (1969) étend ce résultat à l'arbre binaire infini. Sur ces structures, le monadique est **décidable**, alors que le second ordre complet ne l'est pas (et le monadique lui-même ne l'est plus sur des structures plus riches, comme la grille infinie des couples d'entiers).",
            "À l'autre bout, le théorème de Fagin (1974) dit que le second ordre **existentiel** sur les structures finies (formules de la forme *∃X₁ … ∃Xₖ φ* avec $φ$ du premier ordre) exprime exactement les propriétés de la classe de complexité NP.",
          ],
        },
        {
          b: "rem",
          t: "Ces deux résultats portent sur la logique **sur des structures finies**. Le second ordre plein sur des structures quelconques est une autre affaire : c'est le sujet des chapitres « La sémantique pleine » et « Ni complétude, ni compacité ».",
        },
      ],
    },
    {
      id: "comprehension",
      titre: "Le schéma de compréhension",
      blocs: [
        {
          b: "p",
          t: "Une propriété existe-t-elle pour chaque formule ? Intuitivement oui : si je peux écrire « être un nombre pair », il y a bien la propriété d'être pair. Le **schéma de compréhension** met cela en axiomes.",
        },
        {
          b: "def",
          titre: "schéma de compréhension",
          t: [
            "Pour toute formule $φ(x)$ dans laquelle la variable $X$ **n'apparaît pas libre**, la formule suivante est une instance du schéma de compréhension :",
            "$∃X∀x(X(x) ↔ φ(x))$.",
            "Elle dit : il existe une propriété dont les éléments sont exactement ceux qui vérifient $φ$. La formule $φ$ peut contenir d'autres variables libres (des **paramètres**), des lettres fixes, et des quantificateurs, y compris sur des propriétés. Il y a un schéma pour chaque arité : pour une relation binaire, $∃R∀x∀y(R(x, y) ↔ φ(x, y))$, et ainsi de suite.",
          ],
        },
        {
          b: "ex",
          titre: "des instances",
          t: [
            "$∃X∀x(X(x) ↔ F(x))$ : la propriété $F$ existe (c'est presque la même lettre, mais maintenant sous un quantificateur).",
            "$∃X∀x(X(x) ↔ ∃y R(x, y))$ : il existe la propriété « avoir un $R$-successeur ».",
            "$∃X∀x(X(x) ↔ ¬F(x))$ : le complémentaire de $F$ existe.",
            "$∃X∀x(X(x) ↔ x = a)$ : le singleton de $a$ existe.",
          ],
        },
        {
          b: "piege",
          titre: "pourquoi la condition « X non libre dans φ » ?",
          t: "Sans elle, on obtiendrait $∃X∀x(X(x) ↔ ¬X(x))$ : une propriété qui contient exactement les éléments qui ne la contiennent pas, ce qui est contradictoire. C'est une version de la structure du paradoxe de Russell. La condition interdit à la définition de $X$ de parler de $X$ elle-même (au sens où elle y est libre).",
        },
        {
          b: "rem",
          titre: "compréhension imprédicative",
          t: "La formule $φ$ peut quantifier sur **toutes** les propriétés, y compris sur celle qu'on est en train de définir : la propriété est définie par une totalité dont elle fait elle-même partie. On dit que la compréhension est **imprédicative** (Poincaré et Russell y voient un cercle vicieux). Elle n'est pas contradictoire en sémantique pleine, où la totalité des parties du domaine est donnée d'avance, mais elle est discutée : la théorie ramifiée des types de Russell la rejette (chapitre « Types et ordre supérieur »).",
        },
        {
          b: "h",
          t: "Instancier une variable de prédicat",
        },
        {
          b: "p",
          t: "La règle d'élimination du quantificateur se généralise : de $∀X ψ$, on déduit $ψ$ où l'on a remplacé $X$ par n'importe quelle propriété. Mais « remplacer $X$ par une propriété » demande de remplacer les atomes $X(t)$, un à un, par la formule qui définit cette propriété, appliquée à $t$.",
        },
        {
          b: "def",
          titre: "instanciation d'une variable de prédicat",
          t: [
            "Soit $φ$ une formule et $ψ(x)$ une formule qui joue le rôle de « être $ψ$ ». Remplacer $X$ par $ψ$ dans $φ$, c'est remplacer chaque atome $X(t)$ de $φ$ par $ψ(t)$, c'est-à-dire par $ψ$ où $x$ est remplacé par $t$. On obtient la formule *φ[ψ/X]*.",
            "Il faut, comme pour les termes, **éviter la capture** : si $ψ$ contient des variables libres (paramètres) qui deviendraient liées par un quantificateur de $φ$, on renomme d'abord les variables liées de $φ$.",
          ],
        },
        {
          b: "ex",
          titre: "instanciation sans piège",
          t: [
            "De $∀X(X(a) → X(b))$, on tire, en remplaçant $X$ par « être $F$ ou $G$ » (la formule $F(x) ∨ G(x)$) : $(F(a) ∨ G(a)) → (F(b) ∨ G(b))$.",
            "Avec « être égal à $a$ » (la formule $x = a$) : $a = a → b = a$, donc $b = a$. C'est ainsi que la définition de Leibniz donne l'identité.",
          ],
        },
        {
          b: "def",
          titre: "substitution d'une formule à une variable de relation, clause par clause",
          t: [
            "Soit $A$ une formule, $X$ une variable $n$-aire et $F$ une formule vue comme un prédicat des variables $x₁, …, xₙ$ (elle peut contenir d'autres variables libres, qui jouent le rôle de **paramètres**). On définit *A[F⟨x₁, …, xₙ⟩/X]* par induction sur $A$ :",
          ],
        },
        {
          b: "liste",
          items: [
            "un atome qui ne contient pas $X$ est inchangé ;",
            "l'atome *X(t₁, …, tₙ)* devient $F$, où chaque $xᵢ$ est remplacé par $tᵢ$ ;",
            "une implication $B → C$ devient *B[…] → C[…]* ;",
            "$∀x B$ devient $∀x$ *B[…]*, à condition que $x$ ne figure pas libre dans $F$ (sinon on renomme d'abord $x$) ;",
            "$∀Y B$ devient $∀Y$ *B[…]* si $Y$ est différente de $X$ et absente de $F$ ;",
            "$∀X B$ est laissée telle quelle, car $X$ y est liée et n'est plus la variable à remplacer.",
          ],
        },
        {
          b: "p",
          t: "Le but des conditions est qu'aucune variable libre de $F$, du premier ou du second ordre, ne soit capturée.",
        },
        {
          b: "thm",
          nom: "compréhension et instanciation",
          t: "Dans la sémantique pleine, toute instance du schéma de compréhension est valide, et l'instanciation d'une formule universelle *∀X ψ → ψ[φ/X]* est valide pour toute formule $φ$ (sans capture).",
          preuve: "Compréhension : dans une structure, l'ensemble $A$ des éléments qui vérifient $φ$ est une partie du domaine ; il est donc une valeur possible de $X$, et, pour cette valeur, $X(d)$ et $φ(d)$ ont la même valeur de vérité. Instanciation : si $ψ$ est vraie pour toute valeur de $X$, elle l'est pour la partie $A$ définie par $φ$ ; et évaluer $ψ$ avec $X := A$ revient à évaluer *ψ[φ/X]* (lemme de substitution, par récurrence sur $ψ$).",
        },
        {
          b: "retenir",
          t: [
            "Le langage du second ordre ajoute au premier ordre des variables de prédicats d'une arité donnée, que l'on peut quantifier.",
            "Les arguments d'un prédicat sont des termes ; une variable garde la même arité partout.",
            "Libre et lié s'appliquent aux variables d'individus et aux variables de prédicats ; une phrase est close.",
            "Le monadique se limite aux variables unaires.",
            "La compréhension affirme l'existence d'une propriété pour chaque formule, à condition que $X$ n'y soit pas libre ; elle est imprédicative.",
          ],
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles de déduction du second ordre",
      blocs: [
        {
          b: "p",
          t: "Le calcul de déduction naturelle du second ordre (Prawitz) reprend les règles du premier ordre et leur ajoute celles de $∀X$. Les règles du premier ordre sont celles du chapitre « La déduction naturelle du premier ordre » de la logique des prédicats ; on ne les répète pas.",
        },
        {
          b: "def",
          titre: "séquent",
          t: [
            "On écrit $Γ ⊢ C$ (« $C$ se déduit de $Γ$ ») pour un **séquent** : $Γ$ est un ensemble fini d'hypothèses, $C$ la conclusion. Pour que deux hypothèses identiques puissent être déchargées séparément, on les numérote : le contexte est alors un multi-ensemble, et deux copies d'une même formule ne sont la même hypothèse que si elles portent le même numéro. $Γ, Δ$ désigne la réunion des deux contextes. Les règles structurelles (contraction, affaiblissement) ne sont pas écrites : l'affaiblissement n'intervient qu'aux axiomes, et la contraction est automatique entre hypothèses de même numéro.",
            "Si $T$ est une **théorie** (un ensemble d'axiomes), on écrit *Γ ⊢_T C*, qui se lit « $C$ se déduit de $Γ$ dans $T$ », quand $C$ se déduit de $Γ$ en s'autorisant aussi des axiomes de $T$. La relation se définit par induction, comme $Γ ⊢ C$ : on ajoute seulement aux séquents de départ ceux dont la conclusion est un axiome de $T$. Avec $T$ vide, on retrouve $Γ ⊢ C$.",
          ],
        },
        {
          b: "def",
          titre: "introduction et élimination de ∀X",
          t: [
            "**Introduction** (∀i²). Si l'on a *Γ ⊢ A[Y/X]* pour une variable de relation $Y$ de même arité que $X$, qui n'est libre ni dans $Γ$ ni dans $∀X A$, on conclut $Γ ⊢ ∀X A$.",
            "**Élimination** (∀e²). De *Γ ⊢ ∀Xⁿ A*, on déduit *Γ ⊢ A[F⟨x₁, …, xₙ⟩/Xⁿ]* pour **toute formule** $F$ du langage du second ordre (qui peut elle-même contenir des quantificateurs sur des relations).",
          ],
        },
        {
          b: "rem",
          t: "L'introduction ressemble à celle du premier ordre. C'est l'élimination qui donne sa force au second ordre, car elle permet de remplacer $X$ par n'importe quelle propriété définissable. Sa version restreinte aux variables (l'élimination faible) est étudiée au chapitre « Ni complétude, ni compacité ».",
        },
        {
          b: "thm",
          nom: "remplacement d'équivalents",
          t: "Si $F$ et $G$ sont équivalentes pour tous les arguments, c'est-à-dire si $∀x₁ … ∀xₙ(F ↔ G)$ est acquis, alors pour toute formule $A$ et toute variable $n$-aire $X$, *A[F/X]* et *A[G/X]* sont équivalentes : $∀x₁ … ∀xₙ(F ↔ G) ⊢$ *A[F/X] ↔ A[G/X]*. Il justifie de remplacer une définition par une autre sans changer le sens de l'énoncé.",
          preuve: [
            "Par induction sur $A$. Atome sans $X$ : les deux membres sont identiques. Atome *X(t₁, …, tₙ)* : les deux membres sont $F$ et $G$ appliqués aux $tᵢ$, équivalents par hypothèse. Implication $B → C$ : on combine les hypothèses d'induction sur $B$ et sur $C$. Quantificateur sur $X$ : $A$ ne change pas, et $A ↔ A$ est démontrable.",
            "Quantificateur $∀x$ ou $∀Y$ sur une autre variable (que l'on a renommée si besoin, de sorte qu'elle ne figure pas dans l'hypothèse) : on applique l'hypothèse d'induction à l'intérieur, puis l'introduction et l'élimination de $∀$ et de $→$. Dans le cas $∀Y$, l'élimination de $∀$ n'est employée qu'avec une variable, jamais avec une formule complexe : la preuve vaut donc aussi quand on n'a que la règle faible.",
          ],
        },
        {
          b: "rem",
          titre: "↔ n'est pas primitif",
          t: "Dans le langage de base ($→$ et $∀$ seulement), l'équivalence $F ↔ G$ abrège $F → G$ et $G → F$ réunies par la conjonction définie par Prawitz. On peut aussi énoncer le théorème en deux implications : de *∀x̄(F → G)* on déduit *A[F/X] → A[G/X]* pour une occurrence positive de $X$ dans $A$, et la réciproque pour une occurrence négative.",
        },
        {
          b: "def",
          titre: "règles de ∃X",
          t: [
            "**Introduction.** De *Γ ⊢ A[F⟨x₁, …, xₙ⟩/Xⁿ]* on tire *Γ ⊢ ∃Xⁿ A* : si l'on a démontré $A$ avec $X$ remplacée par la formule $F$, alors $∃X A$.",
            "**Élimination.** De $Γ ⊢ ∃X A$ et de *Γ', A[Y/X] ⊢ C*, on tire $Γ, Γ' ⊢ C$, à condition que $Y$ ne soit libre ni dans $Γ'$, ni dans $A$, ni dans $C$ : si $C$ se déduit de $A$ pour une variable fraîche, alors $C$ se déduit de $∃X A$.",
          ],
        },
        {
          b: "thm",
          nom: "les règles de ∃ se dérivent de ∀",
          t: "Avec la définition $∃X A ≡ ∀Y(∀X(A → Y) → Y)$ ($Y$ propositionnelle, absente de $A$), les règles d'introduction et d'élimination de $∃X$ sont des règles dérivées.",
          preuve: [
            "Introduction. Supposons *A[F/X]* et, comme hypothèse, $∀X(A → Y)$ avec $Y$ fraîche. Par ∀e² avec $F$, on obtient *A[F/X] → Y* ; avec *A[F/X]*, on obtient $Y$. On décharge l'hypothèse, puis ∀i² donne $∀Y(∀X(A → Y) → Y)$, c'est-à-dire $∃X A$.",
            "Élimination. De $∃X A$, c'est-à-dire $∀Y(∀X(A → Y) → Y)$, on instancie $Y$ par $C$ (∀e²) : $∀X(A → C) → C$. Si *Γ', A[Y'/X] ⊢ C* avec $Y'$ fraîche, alors ∀i² sur $Y'$ puis l'introduction de $→$ donnent $Γ' ⊢ ∀X(A → C)$ ; on conclut $C$.",
          ],
        },
        {
          b: "thm",
          nom: "la compréhension est un théorème du calcul",
          t: "Dans le calcul de déduction naturelle du second ordre, toute instance du schéma de compréhension (voir plus haut) est démontrable : *⊢ ∃X∀x̄(X(x̄) ↔ F)*, pour $F$ où $X$ n'est pas libre.",
          preuve: "La formule *∀x̄(F ↔ F)* est démontrable (c'est une tautologie). Il reste à introduire le quantificateur existentiel sur $X$ en remplaçant $X$ par la formule $F$ elle-même : c'est exactement l'introduction de $∃$, qui repose sur ∀e². On obtient *∃X∀x̄(X(x̄) ↔ F)*, puis on généralise sur les paramètres par ∀i. L'élimination de $∀X$ par une formule quelconque contient donc tout le schéma de compréhension. C'est la version syntaxique du théorème « compréhension et instanciation » démontré plus haut dans la sémantique.",
        },
        {
          b: "retenir",
          t: [
            "Les règles du second ordre sont celles du premier ordre, plus deux règles pour $∀X$ : l'introduction sur une variable fraîche (∀i²) et l'élimination par une formule quelconque (∀e²).",
            "Les règles de $∃X$ s'en dérivent ; le remplacement d'équivalents permet d'échanger deux définitions équivalentes.",
            "L'élimination forte contient la compréhension : chaque instance du schéma est un théorème.",
            "*Γ ⊢_T C* : $C$ se déduit de $Γ$ avec, en plus, les axiomes de la théorie $T$.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "l1",
      niveau: 1,
      notions: ["alphabet"],
      type: "qcm",
      question: "Dans $∀X(X(a) → F(b))$, laquelle de ces lettres est une variable de prédicat ?",
      options: [
        { t: "$a$", pourquoi: "C'est une constante d'individu : elle nomme un individu précis." },
        { t: "$F$", pourquoi: "C'est une lettre de prédicat **fixe** : aucun quantificateur ne la lie, la structure lui donne son sens." },
        { t: "$X$", juste: true, pourquoi: "Elle est quantifiée par $∀X$ : c'est une variable de prédicat, liée." },
      ],
    },
    {
      id: "l2",
      niveau: 1,
      notions: ["quantification", "alphabet"],
      type: "vraifaux",
      affirmation: "Au second ordre, on ne dispose que du quantificateur universel pour les variables de prédicats.",
      juste: false,
      pourquoi: "On dispose des deux : $∀X$ (« pour toute propriété ») et $∃X$ (« il existe une propriété »). Ils sont duaux : $¬∀X φ$ équivaut à $∃X ¬φ$.",
    },
    {
      id: "l3",
      niveau: 1,
      notions: ["arite"],
      type: "nombre",
      question: "Quelle est l'arité de la variable $R$ dans $∃R∀x∀y(R(x, y) → R(y, x))$ ?",
      reponse: 2,
      pourquoi: "$R$ s'applique à deux termes : c'est une variable de relation binaire.",
    },
    {
      id: "l23",
      niveau: 1,
      notions: ["exposant"],
      type: "qcm",
      question: "Que désigne *X²* dans la notation à exposant ?",
      options: [
        { t: "Une variable de relation binaire, c'est-à-dire une variable d'ensemble de couples.", juste: true, pourquoi: "L'exposant donne l'arité : 2 places, donc des couples." },
        { t: "Le carré de la variable $X$.", pourquoi: "L'exposant note ici l'arité, non une puissance." },
        { t: "Une variable de propriété (ensemble d'individus).", pourquoi: "C'est *X¹*, d'arité 1." },
      ],
    },
    {
      id: "l24",
      niveau: 1,
      notions: ["exposant"],
      type: "vraifaux",
      affirmation: "Au second ordre, une variable de propriété et une variable d'ensemble d'individus sont deux manières de parler de la même chose.",
      juste: true,
      pourquoi: "Toute propriété définit l'ensemble de ceux qui la possèdent ; on identifie les deux.",
    },
    {
      id: "l25",
      niveau: 1,
      notions: ["quantif-prop"],
      type: "vraifaux",
      affirmation: "Quantifier sur des contenus propositionnels revient à quantifier sur des variables d'arité 0.",
      juste: true,
      pourquoi: "Une variable propositionnelle est une variable de prédicat d'arité 0 : elle prend une valeur de vérité.",
    },
    {
      id: "l4",
      niveau: 2,
      notions: ["monadique", "arite"],
      type: "qcm",
      question: "Laquelle de ces formules est du second ordre monadique ?",
      options: [
        { t: "$∃X(X(a) ∧ ¬X(b))$", juste: true, pourquoi: "Seule une variable unaire est quantifiée." },
        { t: "$∃R∀x∀y(R(x, y) ↔ R(y, x))$", pourquoi: "La variable $R$ est binaire : ce n'est plus monadique." },
        { t: "$∀x∃y R(x, y)$", pourquoi: "C'est du premier ordre : aucune variable de prédicat n'est quantifiée." },
      ],
    },
    {
      id: "l5",
      niveau: 2,
      notions: ["libres-liees"],
      type: "libres",
      formule: "∀X(X(x) → X(y))",
      consigne: "Touche les occurrences libres des variables d'individus.",
    },
    {
      id: "l6",
      niveau: 2,
      notions: ["libres-liees", "quantification"],
      type: "libres",
      formule: "∃X(X(a) ∧ ∀x(X(x) → R(x, y)))",
      consigne: "Touche les occurrences libres des variables d'individus (les constantes ne comptent pas).",
      explication: "$x$ est liée par $∀x$ ; seule la variable $y$ de $R(x, y)$ est libre.",
    },
    {
      id: "l7",
      niveau: 2,
      notions: ["formules", "quantification"],
      type: "formaliser",
      phrase: "Toute propriété de a est une propriété de b ou de c.",
      dictionnaire: { a: "le premier individu", b: "le deuxième", c: "le troisième" },
      attendue: "∀X(X(a) → X(b) ∨ X(c))",
    },
    {
      id: "l8",
      niveau: 2,
      notions: ["arite", "formules"],
      type: "formaliser",
      phrase: "Il existe une relation symétrique qui relie a et b.",
      dictionnaire: { a: "le premier individu", b: "le deuxième" },
      attendue: "∃R(R(a, b) ∧ ∀x∀y(R(x, y) → R(y, x)))",
    },
    {
      id: "sy40",
      niveau: 2,
      notions: [
        "variables-so"
      ],
      type: "qcm",
      question: "Dans un domaine de trois éléments, sur combien de valeurs possibles parcourent respectivement $∀x$ et $∀X$ (avec $X$ une variable de propriété) ?",
      options: [
        {
          t: "$∀x$ sur 3 individus ; $∀X$ sur 8 parties.",
          juste: true,
          pourquoi: "Un domaine de trois éléments a trois individus et $2³ = 8$ parties, la partie vide et le domaine entier compris."
        },
        {
          t: "$∀x$ sur 3 individus ; $∀X$ sur 3 propriétés aussi.",
          pourquoi: "Une variable de propriété parcourt toutes les parties du domaine, pas autant que d'individus."
        },
        {
          t: "$∀x$ sur 8 ; $∀X$ sur 3.",
          pourquoi: "C'est l'inverse."
        },
        {
          t: "Les deux sur 8 valeurs.",
          pourquoi: "Une variable d'individu parcourt les éléments du domaine, au nombre de trois."
        }
      ]
    },
    {
      id: "l26",
      niveau: 2,
      notions: ["quantif-prop"],
      type: "qcm",
      question: "Quelle formule dit « tout ce qui est nécessaire est vrai » ?",
      options: [
        { t: "*∀p (□p → p)*", juste: true, pourquoi: "Pour toute proposition $p$, si $p$ est nécessaire alors $p$ est vraie." },
        { t: "*∃p (□p → p)*", pourquoi: "Elle dit seulement qu'il existe une proposition pour laquelle c'est le cas." },
        { t: "*∀p (p → □p)*", pourquoi: "Elle dit que tout ce qui est vrai est nécessaire, ce qui est tout autre chose." },
      ],
    },
    {
      id: "l27",
      niveau: 2,
      notions: ["primitives"],
      type: "qcm",
      question: "Que veut dire la notation *A₁, A₂, A₃ → B* ?",
      options: [
        { t: "$A₁ → (A₂ → (A₃ → B))$ : les prémisses à gauche, la conclusion à droite.", juste: true, pourquoi: "Chaque virgule est une implication emboîtée à droite." },
        { t: "$(A₁ ∧ A₂ ∧ A₃) ∨ B$.", pourquoi: "Les virgules ne sont ni des conjonctions ni des disjonctions, et la flèche reste une implication." },
        { t: "$((A₁ → A₂) → A₃) → B$.", pourquoi: "L'implication s'emboîte à droite, non à gauche." },
      ],
    },
    {
      id: "l28",
      niveau: 2,
      notions: ["primitives"],
      type: "vraifaux",
      affirmation: "Au second ordre, il faut prendre $∧$, $∨$ et $∃$ comme primitifs : on ne peut pas les définir à partir de $→$ et $∀$.",
      juste: false,
      pourquoi: "Il suffit de $→$ et des deux quantificateurs universels : les autres se définissent (définitions de Church et Prawitz).",
    },
    {
      id: "l9",
      niveau: 3,
      notions: ["comprehension"],
      type: "formaliser",
      phrase: "Il existe une propriété que possèdent exactement les éléments qui ont la propriété F.",
      dictionnaire: { F: "x est F" },
      attendue: "∃X∀x(X(x) ↔ F(x))",
    },
    {
      id: "l10",
      niveau: 3,
      notions: ["comprehension"],
      type: "vraifaux",
      affirmation: "$∃X∀x(X(x) ↔ ∃y R(x, y))$ est une instance du schéma de compréhension.",
      juste: true,
      pourquoi: "La formule à droite de $↔$, « $x$ a un $R$-successeur », ne contient pas $X$. Elle définit donc une propriété qui existe : celle d'avoir au moins un $R$-successeur.",
    },
    {
      id: "l11",
      niveau: 3,
      notions: ["comprehension"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { F: ["1", "3"], R: [["1", "2"], ["2", "3"]] } },
      formule: "∃X∀x(X(x) ↔ ∃y R(x, y))",
      consigne: "Cette instance de compréhension est-elle vraie ?",
      explication: "Elle est vraie : la partie ${1, 2}$ des éléments qui ont un successeur est une valeur possible de $X$.",
    },
    {
      id: "l12",
      niveau: 3,
      notions: ["comprehension", "libres-liees"],
      type: "modele",
      structure: { domaine: ["1"], predicats: {} },
      formule: "∃X∀x(X(x) ↔ ¬X(x))",
      consigne: "Une propriété qui contient exactement les éléments qui ne la contiennent pas : cette formule est-elle vraie dans ce domaine à un seul élément ?",
      explication: "Non : pour chaque propriété possible, $X(1)$ et $¬X(1)$ ont des valeurs opposées. Ce n'est pas une instance du schéma, car $X$ est libre dans le membre de droite.",
    },
    {
      id: "l13",
      niveau: 3,
      notions: ["comprehension", "quantification"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: {} },
      formule: "∀X∃Y∀x(Y(x) ↔ ¬X(x))",
      consigne: "Toute propriété a-t-elle un complémentaire ?",
    },
    {
      id: "l14",
      niveau: 3,
      notions: ["alphabet", "libres-liees"],
      type: "nombre",
      question: "Combien de variables de prédicats distinctes figurent dans $(∀X∃Y(X(a) → Y(b))) ∧ Z(c)$ (liées ou libres) ?",
      reponse: 3,
      pourquoi: "$X$ et $Y$ sont liées, $Z$ est libre : trois variables distinctes. Les lettres $a$, $b$, $c$ sont des constantes d'individus.",
    },
    {
      id: "l15",
      niveau: 3,
      notions: ["formules", "arite"],
      type: "qcm",
      question: "Laquelle de ces écritures n'est PAS une formule bien formée du second ordre ?",
      options: [
        { t: "$∃X(X(a) ∧ ¬X(b))$", pourquoi: "Bien formée : une variable unaire appliquée à deux constantes." },
        { t: "$∀X(X(a, b) ∧ X(c))$", juste: true, pourquoi: "La même variable $X$ est employée avec deux arités (deux places puis une) : ce n'est pas une formule du second ordre usuel." },
        { t: "$∃R R(a, b)$", pourquoi: "Bien formée : une variable binaire appliquée à deux termes." },
      ],
    },
    {
      id: "sy41",
      niveau: 3,
      notions: [
        "variables-so"
      ],
      type: "vraifaux",
      affirmation: "La phrase $∃X(X(a) ∧ ¬X(b))$ est vraie dans une structure exactement quand $a$ et $b$ y désignent deux éléments différents.",
      juste: true,
      pourquoi: "Si $a$ et $b$ désignent des éléments différents, la partie qui ne contient que $a$ est une propriété que $a$ possède et que $b$ n'a pas. S'ils désignent le même élément, toute propriété de $a$ est aussi une propriété de $b$ : la phrase est fausse. C'est la définition de Leibniz de l'identité, niée."
    },
    {
      id: "l29",
      niveau: 3,
      notions: ["substitution-formelle"],
      type: "qcm",
      question: "Soit $A$ la formule $∀y(X(y) → X(a))$ et $F$ la formule $R(x, w)$ vue comme prédicat de $x$ (le paramètre $w$ est libre). Que vaut *A[F/X]* ?",
      options: [
        { t: "$∀y(R(y, w) → R(a, w))$", juste: true, pourquoi: "Chaque atome $X(t)$ devient $F$ où $x$ est remplacé par $t$ ; $y$ n'est pas libre dans $F$ : aucune capture." },
        { t: "$∀y(R(x, w) → R(x, w))$", pourquoi: "On a oublié de remplacer $x$ par l'argument de chaque atome." },
        { t: "$∀y(R(y, y) → R(a, y))$", pourquoi: "Le paramètre $w$ n'est pas lié par $∀y$ : il garde son nom." },
      ],
    },
    {
      id: "l30",
      niveau: 3,
      notions: ["substitution-formelle"],
      type: "qcm",
      question: "Que devient *A[F/X]* quand $A$ est $∀X(X(a) → X(b))$ ?",
      options: [
        { t: "$A$ elle-même, inchangée.", juste: true, pourquoi: "$X$ est liée dans $A$ : la clause du quantificateur sur $X$ laisse la formule telle quelle." },
        { t: "$∀X(F(a) → F(b))$.", pourquoi: "On ne remplace que les occurrences libres : $X$ est ici liée." },
        { t: "Une formule mal formée.", pourquoi: "La substitution est bien définie : elle est simplement sans effet." },
      ],
    },
    {
      id: "l31",
      niveau: 3,
      notions: ["regles"],
      type: "qcm",
      question: "Quelle condition porte sur la règle d'introduction de $∀X$ (∀i²) ?",
      options: [
        { t: "La variable $Y$ qu'on généralise n'est libre ni dans le contexte $Γ$ ni dans $∀X A$.", juste: true, pourquoi: "C'est la condition de la variable fraîche, comme pour $∀x$ au premier ordre." },
        { t: "La formule $F$ substituée ne contient aucun quantificateur.", pourquoi: "Cette restriction n'existe pas : $F$ peut quantifier sur des relations (imprédicativité)." },
        { t: "La conclusion doit être une phrase close.", pourquoi: "Aucune clôture n'est exigée." },
      ],
    },
    {
      id: "l37",
      niveau: 2,
      notions: ["regles"],
      type: "qcm",
      question: "Que veut dire *Γ ⊢_T C*, quand $T$ est une théorie ?",
      options: [
        { t: "$C$ se déduit de $Γ$ par les règles, en s'autorisant aussi les axiomes de $T$.", juste: true, pourquoi: "C'est la déduction relative à une théorie ; avec $T$ vide, on retrouve $Γ ⊢ C$." },
        { t: "$C$ est vraie dans tous les modèles de $T$ où les formules de $Γ$ sont vraies.", pourquoi: "C'est la conséquence sémantique, notée avec $⊨$ ; le signe $⊢$ parle de déductions." },
        { t: "$T$ se déduit de $Γ$ et de $C$.", pourquoi: "L'indice $T$ désigne la théorie dont on peut employer les axiomes, non une conclusion." },
      ],
    },
    {
      id: "l32",
      niveau: 3,
      notions: ["regles"],
      type: "vraifaux",
      affirmation: "Ce qui donne sa force au second ordre dans le calcul de déduction naturelle, c'est l'élimination de $∀X$ par une formule quelconque.",
      juste: true,
      pourquoi: "L'introduction ressemble à celle du premier ordre ; l'élimination permet de remplacer $X$ par toute propriété définissable.",
    },
    {
      id: "l16",
      niveau: 4,
      notions: ["comprehension", "monadique"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "1"], ["1", "2"], ["1", "3"], ["2", "2"], ["2", "3"], ["3", "3"]] } },
      formule: "∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → R(x, y))))",
      consigne: "R est l'ordre habituel ≤ sur {1, 2, 3}. La formule dit que toute partie non vide a un $R$-plus petit élément. Est-elle vraie ?",
    },
    {
      id: "l17",
      niveau: 4,
      notions: ["monadique", "quantification"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "2"], ["2", "3"], ["3", "1"]] } },
      formule: "∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → R(x, y))))",
      consigne: "Cette fois $R$ est un cycle : *1 → 2 → 3 → 1*. Même formule : est-elle vraie ?",
      explication: "Prends $X$ égal au domaine entier : aucun $x$ ne vérifie $R(x, y)$ pour tout $y$ (en particulier pour $y = x$, car $R$ n'est pas réflexive). La formule est fausse.",
    },
    {
      id: "l18",
      niveau: 4,
      notions: ["instanciation"],
      type: "qcm",
      question: "On instancie la variable $X$ de $∀X(X(a) → X(b))$ par la formule $F(x) ∨ G(x)$. Qu'obtient-on ?",
      options: [
        { t: "$F(a) ∨ G(a) → F(b) ∨ G(b)$", juste: true, pourquoi: "On remplace chaque atome $X(t)$ par $F(t) ∨ G(t)$ : $X(a)$ devient $F(a) ∨ G(a)$ et $X(b)$ devient $F(b) ∨ G(b)$." },
        { t: "$F(a) ∨ G(b)$", pourquoi: "On a confondu le remplacement de la variable avec celui des termes ; la formule perd la structure d'implication." },
        { t: "$F(x) ∨ G(x) → F(x) ∨ G(x)$", pourquoi: "Les arguments $a$ et $b$ des atomes $X(a)$ et $X(b)$ doivent être conservés, pas remplacés par $x$." },
      ],
    },
    {
      id: "l19",
      niveau: 4,
      notions: ["instanciation", "libres-liees"],
      type: "qcm",
      question: "On veut instancier $X$ dans $∀X∃y(X(y) ∧ ¬X(a))$ par la formule $R(x, y)$ (où $y$ est un paramètre libre). Quel est le piège ?",
      options: [
        { t: "Aucun : on remplace simplement $X(y)$ par $R(y, y)$ et $X(a)$ par $R(a, y)$.", pourquoi: "Le $y$ libre de la formule insérée est capturé par le quantificateur $∃y$ de la formule, ce qui change le sens." },
        { t: "Le $y$ libre de l'instance serait capturé par $∃y$ : il faut d'abord renommer la variable liée.", juste: true, pourquoi: "La capture transformerait un paramètre en variable liée. On renomme d'abord $∃y$ en $∃z$, puis on substitue." },
        { t: "On ne peut jamais instancier une variable de prédicat par une formule à paramètres.", pourquoi: "Au contraire, c'est permis (c'est ce qui rend la compréhension très puissante) ; il suffit d'éviter la capture." },
      ],
    },
    {
      id: "l20",
      niveau: 4,
      notions: ["monadique", "arite"],
      type: "vraifaux",
      affirmation: "En second ordre monadique, on peut exprimer qu'il existe une bijection entre $F$ et $G$.",
      juste: false,
      pourquoi: "Une bijection est un ensemble de couples : il faut quantifier sur une relation binaire, donc sortir du monadique (sauf si la structure offre un codage des couples).",
    },
    {
      id: "l33",
      niveau: 4,
      notions: ["sc-theoreme", "regles"],
      type: "vraifaux",
      affirmation: "Dans le calcul avec élimination forte de $∀X$, toute instance du schéma de compréhension est un théorème.",
      juste: true,
      pourquoi: "On part de *∀x̄(F ↔ F)*, tautologie, et l'introduction de $∃$ (qui repose sur ∀e² avec $F$) donne *∃X∀x̄(X(x̄) ↔ F)*.",
    },
    {
      id: "l34",
      niveau: 4,
      notions: ["sc-theoreme"],
      type: "qcm",
      question: "Quelle règle, appliquée à $F$ elle-même, produit l'existence de la propriété dans la preuve syntaxique de la compréhension ?",
      options: [
        { t: "L'introduction de $∃X$, dérivée de l'élimination forte de $∀X$.", juste: true, pourquoi: "On remplace $X$ par la formule $F$ qui définit la propriété." },
        { t: "L'introduction de $∀X$ sur une variable fraîche.", pourquoi: "Elle généralise, mais ne fournit pas de témoin." },
        { t: "Le tiers exclu.", pourquoi: "La preuve est intuitionniste : elle n'utilise pas le tiers exclu." },
      ],
    },
    {
      id: "l35",
      niveau: 4,
      notions: ["remplacement"],
      type: "vraifaux",
      affirmation: "Dans la preuve du théorème de remplacement d'équivalents, l'élimination de $∀$ n'est employée qu'avec une variable, jamais avec une formule complexe.",
      juste: true,
      pourquoi: "C'est le cas du quantificateur $∀Y$ sur une autre variable : la preuve vaut donc aussi avec la règle faible.",
    },
    {
      id: "l36",
      niveau: 4,
      notions: ["remplacement"],
      type: "qcm",
      question: "Si $∀x₁ … ∀xₙ(F ↔ G)$ est acquis, que peut-on conclure pour une formule $A$ quelconque ?",
      options: [
        { t: "*A[F/X]* et *A[G/X]* sont équivalentes.", juste: true, pourquoi: "C'est le théorème de remplacement d'équivalents." },
        { t: "*A[F/X]* et *A[G/X]* sont identiques comme formules.", pourquoi: "Elles sont équivalentes, pas syntaxiquement égales." },
        { t: "$F$ et $G$ ont la même arité mais pas le même sens.", pourquoi: "Le théorème dit au contraire qu'on peut passer de l'une à l'autre sans changer le sens de l'énoncé." },
      ],
    },
    {
      id: "l21",
      niveau: 5,
      notions: ["comprehension", "instanciation"],
      type: "vraifaux",
      affirmation: "Dans la sémantique où les variables de prédicats parcourent toutes les parties du domaine, *∀X ψ → ψ[φ/X]* est valide pour toute formule $φ$, à condition d'éviter la capture.",
      juste: true,
      pourquoi: "La formule $φ$ définit une partie du domaine, donc une valeur admissible de $X$ ; si $ψ$ est vraie pour toutes les valeurs, elle l'est pour celle-là. C'est le lemme de substitution, qui s'appuie sur la compréhension.",
    },
    {
      id: "l22",
      niveau: 5,
      notions: ["comprehension", "libres-liees"],
      type: "contremodele",
      vraies: ["∀X(∃x X(x) → ∃x(X(x) ∧ ∀y(X(y) → R(x, y))))", "∃x∃y ¬R(x, y)"],
      fausses: [],
      tailleMax: 3,
      consigne: "Construis une structure où toute partie non vide a un $R$-plus petit élément, mais où $R$ n'est pas la relation pleine (il existe $x$ et $y$ avec $¬R(x, y)$).",
    },
  ],
};
