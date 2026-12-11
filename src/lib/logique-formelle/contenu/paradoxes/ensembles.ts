import type { Chapitre } from "../types";

export const ensembles: Chapitre = {
  id: "ensembles",
  titre: "Les paradoxes des ensembles",
  resume: "Russell (1901-1902), Burali-Forti (1897), Cantor (1899), leur structure diagonale commune, les réponses (ZF et la séparation, classes, NF, un rappel des types) ; Berry, Richard, Grelling et la distinction de Ramsey entre paradoxes logiques et sémantiques.",
  notions: [
    { id: "naive", nom: "La compréhension naïve et la crise des fondements" },
    { id: "russell", nom: "Le paradoxe de Russell (1901-1902) et la lettre à Frege" },
    { id: "cantor-thm", nom: "Le théorème de Cantor et l'argument diagonal" },
    { id: "cantor-par", nom: "Le paradoxe de Cantor (1899) : l'ensemble de tous les ensembles" },
    { id: "burali", nom: "Le paradoxe de Burali-Forti (1897) : les ordinaux" },
    { id: "diagonale", nom: "La structure commune : diagonale et clôture" },
    { id: "zf", nom: "Réponse de Zermelo et Fraenkel : séparation, fondation" },
    { id: "classes", nom: "Classes propres : von Neumann, Bernays, Gödel" },
    { id: "nf", nom: "Les « New Foundations » de Quine (1937) : stratification" },
    { id: "berry", nom: "Le paradoxe de Berry (1906)" },
    { id: "richard", nom: "Le paradoxe de Richard (1905)" },
    { id: "grelling", nom: "Le paradoxe de Grelling et Nelson (1908)" },
    { id: "ramsey", nom: "Paradoxes logiques et sémantiques : la division de Ramsey (1925)" },
    { id: "relation-classe", nom: "Une relation sur tous les ensembles est une relation sur une classe propre" },
    {
      "id": "signes-ensembles",
      "nom": "Les signes ∈, ∉, ⊆ et {x : φ(x)} : appartenance, inclusion, compréhension"
    },
  ],
  sections: [
    {
      id: "naive",
      titre: "La compréhension naïve",
      blocs: [
        {
          "b": "def",
          "titre": "∈, ⊆ et {x : φ(x)}",
          "t": [
            "**a ∈ A** se lit « a appartient à A » (a est un **élément** de A) ; **a ∉ A** est sa négation. **A ⊆ B** se lit « A est inclus dans B » : tout élément de A est élément de B (A est un **sous-ensemble** de B). L'inclusion est transitive ; l'appartenance ne l'est pas. Les quantificateurs ∀x (« pour tout x ») et ∃y (« il existe y »), qu'on rencontre dans les justifications, viennent de la logique des prédicats. L'écriture **{x : φ(x)}** désigne l'ensemble des x qui vérifient φ (la compréhension) : c'est le principe naïf que les paradoxes mettent en cause.",
            "Exemple : a ∈ {a, b} est vrai ; {a} ⊆ {a, b} est vrai ; {a} ∈ {a, b} est faux (l'ensemble {a} n'est pas un élément de {a, b}) et a ⊆ {a, b} n'a pas de sens si a n'est pas un ensemble. Ne confonds pas avec la relation de partie de la méréologie, qui est transitive et ne distingue pas un objet de son singleton (voir le chapitre « La relation de partie » de la logique « Méréologie »).",
            "On note encore **x ∪ y** la réunion de deux ensembles, **x ∩ y** leur intersection, **⋃x** la réunion de tous les éléments de x, et **𝒫(x)** l'ensemble des parties de x (à distinguer de P(x), une formule ou un prédicat). Pour x = {0, 1} : 𝒫(x) = {∅, {0}, {1}, {0, 1}}. On a {0} ⊆ {0, 1} et {0} ∈ 𝒫({0, 1}) ; et {0, 1} ∈ 𝒫({0, 1}) : tout ensemble est élément de l'ensemble de ses parties. Dans la construction de von Neumann (0 = ∅, 1 = {0}, 2 = {0, 1}, successeur n ∪ {n}), chaque entier est à la fois élément et partie de ses successeurs : 1 ∈ 2 et 1 ⊆ 2, 0 ∈ 2 et 0 ⊆ 2."
          ]
        },
        {
          b: "p",
          t: "À la fin du XIXᵉ siècle, Cantor, Dedekind et Frege font de la **théorie des ensembles** le fondement des mathématiques. Elle repose sur une idée d'apparence innocente : à toute propriété correspond l'ensemble des objets qui la possèdent.",
        },
        {
          b: "def",
          titre: "compréhension naïve",
          t: "Le **principe de compréhension naïve** dit : pour toute propriété $φ$, il existe un ensemble dont les éléments sont exactement les objets qui ont la propriété $φ$. Chez Frege, il prend la forme de la **loi fondamentale V** : deux concepts ont la même extension si et seulement s'ils s'appliquent aux mêmes objets, et toute extension est un objet.",
        },
        {
          b: "p",
          t: "Ce principe est contradictoire. Cette découverte, entre 1897 et 1902, est la **crise des fondements**. Le présent chapitre parcourt les paradoxes, dégage leur structure commune, présente les trois grandes réponses, puis passe aux paradoxes dits sémantiques, qui lui ressemblent. La théorie des types, avec la forme du paradoxe de Russell sur une relation binaire (le barbier), est exposée dans le chapitre « Types et ordre supérieur » de la logique « Second ordre et ordre supérieur » : on ne la refait pas ici.",
        },
      ],
    },
    {
      id: "paradoxes",
      titre: "Russell, Cantor, Burali-Forti",
      blocs: [
        {
          b: "h",
          t: "Le paradoxe de Russell",
        },
        {
          b: "histoire",
          titre: "Russell, 1901-1902",
          t: "Bertrand Russell découvre le paradoxe en 1901, en cherchant à contourner l'argument de Cantor sur le plus grand cardinal, et le signale à Frege dans une lettre du 16 juin 1902, alors que le second tome des *Lois fondamentales de l'arithmétique* est sous presse. Frege ajoute un appendice où il reconnaît que le fondement de son édifice, la loi fondamentale V, vacille. Russell publie le paradoxe dans les *Principles of Mathematics* (1903). Zermelo avait trouvé le même argument indépendamment, sans le publier : sa réponse de 1908 est présentée plus bas.",
        },
        {
          b: "def",
          titre: "l'ensemble de Russell",
          t: "Soit $R$ l'ensemble des ensembles qui **ne sont pas éléments d'eux-mêmes**. La compréhension naïve l'autorise : la propriété « ne pas être élément de soi » définit un ensemble. Demandons-nous si $R ∈ R$.",
        },
        {
          b: "thm",
          nom: "Contradiction de Russell",
          t: "Dans toute théorie où $R$ existe, on a $R ∈ R ↔ R ∉ R$, qui est contradictoire.",
          preuve: "Par définition de $R$, pour tout ensemble $x$ : $x ∈ R$ si et seulement si $x ∉ x$. Appliquons ceci à *x = R* : $R ∈ R$ si et seulement si $R ∉ R$. Si $R ∈ R$, alors $R ∉ R$ ; si $R ∉ R$, alors $R ∈ R$. Dans les deux cas, contradiction.",
        },
        {
          b: "p",
          t: "C'est la même structure que le Menteur : une propriété qui se retourne contre elle-même. Ce n'est pas un hasard (voir plus bas la diagonale). Mais ici, il n'y a ni vérité ni langue naturelle en jeu : la contradiction s'écrit dans la logique du premier ordre pure, avec un seul prédicat binaire $∈$. C'est ce qui l'a rendu si inquiétant.",
        },
        {
          b: "h",
          t: "Le théorème de Cantor",
        },
        {
          b: "thm",
          nom: "Théorème de Cantor (1891)",
          t: "Pour tout ensemble $A$, il n'y a aucune application surjective de $A$ sur l'ensemble de ses parties. Donc l'ensemble des parties de $A$ a strictement plus d'éléments que $A$.",
          preuve: "Soit $f$ une application de $A$ dans l'ensemble des parties de $A$. Posons *D = {x ∈ A : x ∉ f(x)}* (la diagonale). $D$ est une partie de $A$. Si *D = f(d)* pour un $d$ de $A$, alors $d ∈ D$ si et seulement si *d ∉ f(d) = D* : contradiction. Donc $D$ n'est pas dans l'image de $f$. (Le résultat est démontré sans compréhension naïve : on sépare $D$ à l'intérieur de $A$.)",
        },
        {
          b: "ex",
          titre: "un ensemble fini, pour sentir",
          t: "Pour $A$ à trois éléments, il y a *2³ = 8* parties, et aucune application de $A$ dans ses parties n'est surjective : 3 éléments ne peuvent pas recouvrir 8 parties. Cantor montre que cela vaut aussi pour les ensembles infinis, ce qui produit une infinité de tailles d'infini : les ensembles de parties successifs.",
        },
        {
          b: "rem",
          titre: "« strictement plus » : l'inégalité large et la stricte",
          t: "On a bien « au moins autant » : l'application *x ↦ {x}*, qui à un élément associe le singleton qu'il forme, est une injection de $A$ dans l'ensemble des parties de $A$. Avec le théorème (pas de surjection, donc pas de bijection), l'ensemble $A$ a strictement moins d'éléments que l'ensemble de ses parties : il s'y injecte, mais ne s'envoie pas sur lui. Le même argument diagonal, appliqué aux développements décimaux, montre que l'intervalle [0, 1] n'est pas dénombrable ; le choix des chiffres (qui écarte 0 et 9) y évite les écritures doubles : voir le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie ».",
        },
        {
          b: "h",
          t: "Cantor (1899)",
        },
        {
          b: "p",
          t: "Si l'**ensemble de tous les ensembles** $V$ existait, chaque partie de $V$ serait un ensemble, donc un élément de $V$ : l'ensemble des parties de $V$ serait contenu dans $V$, et aurait au plus autant d'éléments. Cela contredit le théorème de Cantor. Cantor découvre cette difficulté vers 1895-1897 et la communique à Dedekind dans une lettre de **1899**. Pour lui, il n'y a pas de contradiction dans les mathématiques mais des **multiplicités inconsistantes** : des collections trop grandes pour être des ensembles.",
        },
        {
          b: "rem",
          t: "Le paradoxe de Russell est le théorème de Cantor appliqué à l'identité de $V$ : la diagonale de l'application qui à $x$ associe $x$ lui-même est exactement $R$. Russell le cherchait en réexaminant l'argument de Cantor.",
        },
        {
          b: "rem",
          titre: "une subtilité de langage",
          t: "Quand on dit que l'équipotence est une « relation d'équivalence entre ensembles », on parle d'une relation sur **tous** les ensembles à la fois, alors qu'il n'y a pas d'ensemble de tous les ensembles : si un ensemble $U$ les contenait tous, l'argument de Russell s'appliquerait à sa partie *{x ∈ U : x ∉ x}* (voir le théorème de ZF plus bas). Les mathématiciens parlent alors d'une relation sur une **classe propre**. Le même raisonnement est donc de la famille de celui de Cantor : il interdit l'ensemble universel.",
        },
        {
          b: "h",
          t: "Burali-Forti (1897)",
        },
        {
          b: "p",
          t: "Cesare Burali-Forti publie en 1897 une note sur les nombres transfinis. L'**ordinal** d'un bon ordre est son type d'isomorphisme ; les ordinaux sont eux-mêmes bien ordonnés. Si **l'ensemble de tous les ordinaux** *Ω* existait, il serait bien ordonné, donc il aurait un ordinal *α*, plus grand que tout élément de *Ω* : mais *α* est lui-même un ordinal, donc un élément de *Ω*, et il serait plus grand que lui-même. Burali-Forti lui-même n'y voyait pas un paradoxe : il employait une définition de l'ordre entre ordinaux qui n'était pas la bonne, et en tirait que les ordinaux ne sont pas totalement ordonnés. Cantor avait aperçu la difficulté de son côté, qu'il évoque dans sa correspondance (à Hilbert en 1896, à Dedekind en 1899) ; c'est Russell (1903) qui a mis le paradoxe en forme.",
        },
        {
          b: "retenir",
          t: [
            "Russell : l'ensemble des ensembles qui ne sont pas éléments d'eux-mêmes ; lettre à Frege, 16 juin 1902.",
            "Cantor : le théorème est une preuve (sans paradoxe) ; le paradoxe naît de l'ensemble de tous les ensembles (1899).",
            "Burali-Forti : l'ensemble de tous les ordinaux (1897).",
          ],
        },
      ],
    },
    {
      id: "diagonale",
      titre: "Une même structure : la diagonale",
      blocs: [
        {
          b: "p",
          t: "Les trois paradoxes, comme le Menteur, procèdent d'un **argument diagonal**. On se donne une totalité $T$ censée être complète et une opération qui, à partir de $T$, produit un objet qui devrait être dans $T$ mais qui diffère de chaque élément de $T$ par construction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cantor", t: "Totalité : tous les ensembles. Opération : les parties d'un ensemble. L'objet diagonal est plus grand que l'ensemble de départ." },
            { titre: "Russell", t: "Totalité : tous les ensembles. L'objet diagonal est l'ensemble des ensembles qui ne se contiennent pas ; il diffère de chaque ensemble $x$ parce qu'il se prononce différemment sur $x$." },
            { titre: "Burali-Forti", t: "Totalité : tous les ordinaux. Opération : prendre le successeur du supremum. L'objet obtenu est plus grand que tout élément." },
            { titre: "Le Menteur", t: "Totalité : toutes les phrases. L'objet diagonal est la phrase qui dit de soi qu'elle n'est pas vraie (voir le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie » pour la diagonalisation en arithmétique)." },
          ],
        },
        {
          b: "histoire",
          titre: "le schéma de la clôture (Priest)",
          t: "Graham Priest (*Beyond the Limits of Thought*, 1995) propose un schéma commun, la **clôture** (*inclosure*) : une totalité *Ω* définie par une propriété, une opération qui, pour tout sous-ensemble défini de *Ω*, fournit un élément de *Ω* qui n'est pas dans ce sous-ensemble. La contradiction vient de ce que *Ω* elle-même est une telle totalité. La théorie couvre Russell, Burali-Forti, Berry, Richard, le Menteur. Les solutions diffèrent selon la prémisse qu'on rejette.",
        },
        {
          b: "p",
          t: "Le contenu technique est l'observation que Lawvere (1969) a mise en forme catégorique : si une application de $A$ vers les applications de $A$ dans $B$ est « surjective », toute opération de $B$ dans $B$ a un point fixe ; or la négation n'en a pas. Le théorème de Cantor, celui de Tarski sur la vérité, celui de Turing sur l'arrêt ont tous cette forme.",
        },
      ],
    },
    {
      id: "reponses",
      titre: "Les réponses",
      blocs: [
        {
          b: "p",
          t: "Trois attitudes sont possibles : restreindre le principe de compréhension (ZF), changer la nature de la totalité (classes), ou changer le langage (types, NF). Chacune garde la logique classique.",
        },
        {
          b: "h",
          t: "Les types",
        },
        {
          b: "p",
          t: "Russell répond par une **hiérarchie de types** (1908, puis les *Principia Mathematica*) : un objet ne peut appartenir qu'à un ensemble de type immédiatement supérieur ; l'expression « $x ∈ x$ » n'est plus une formule bien formée. Voir le chapitre « Types et ordre supérieur » de la logique « Second ordre et ordre supérieur », qui l'expose en détail ; on n'y revient pas.",
        },
        {
          b: "h",
          t: "ZF : la séparation",
        },
        {
          b: "histoire",
          titre: "Zermelo, 1908 ; Fraenkel et Skolem, 1922",
          t: "Ernst Zermelo donne en 1908 une axiomatisation de la théorie des ensembles. Son idée : on n'a plus le droit de former l'ensemble de **tous** les objets qui ont une propriété ; on peut seulement **séparer**, à l'intérieur d'un ensemble déjà donné, ceux qui la possèdent. Fraenkel et Skolem précisent en 1922 que les propriétés sont celles du langage du premier ordre et ajoutent le schéma de **remplacement**. Avec la fondation (von Neumann, 1925 ; Zermelo, 1930) on obtient la théorie ZF, et ZFC avec l'axiome du choix.",
        },
        {
          b: "p",
          t: "La liste complète des axiomes de ZF, avec leurs énoncés formels, et l'axiome du choix (indépendant de ZF : Gödel, 1938 ; Cohen, 1963) sont étudiés au chapitre « Rappels de théorie des ensembles » de la logique « Métathéorie » ; on ne les refait pas ici.",
        },
        {
          b: "def",
          titre: "schéma de séparation",
          t: "Pour toute formule *φ(x)* du langage de la théorie des ensembles : pour tout ensemble $A$ il existe un ensemble $B$ dont les éléments sont exactement les éléments de $A$ qui vérifient $φ$. Contrairement à la compréhension naïve, la collection est **bornée par $A$**.",
        },
        {
          b: "thm",
          nom: "Il n'y a pas d'ensemble de tous les ensembles (ZF)",
          t: "Dans ZF, pour tout ensemble $A$ il existe un ensemble qui n'est pas élément de $A$. Donc il n'y a pas d'ensemble universel.",
          preuve: "Séparons dans $A$ l'ensemble $B$ des $x ∈ A$ tels que $x ∉ x$. Si $B ∈ A$, alors $B ∈ B$ si et seulement si $B ∈ A$ et $B ∉ B$, donc, comme $B ∈ A$, $B ∈ B$ si et seulement si $B ∉ B$ : contradiction. Donc $B ∉ A$. Le raisonnement de Russell devient un **théorème** : il n'y a pas d'ensemble de Russell, ni d'ensemble universel.",
        },
        {
          b: "p",
          t: "Dans ZF avec fondation, on a de plus $x ∉ x$ pour tout ensemble $x$, de sorte que la collection de Russell est la collection de **tous** les ensembles : ce n'est pas un ensemble. Burali-Forti et Cantor sont de même évités : il n'y a pas d'ensemble de tous les ordinaux, ni d'ensemble de tous les ensembles.",
        },
        {
          b: "argument",
          premisses: ["p ↔ (q ∧ ¬p)"],
          conclusion: "¬q",
          legende: "La structure propositionnelle de la preuve ci-dessus : $p$ = « $B ∈ B$ », $q$ = « $B ∈ A$ ». Si $B$ est séparé dans $A$, alors $B ∈ B$ équivaut à ($B ∈ A$ et $B ∉ B$) : on en tire que $B$ n'est pas dans $A$.",
        },
        {
          b: "h",
          t: "Les classes propres",
        },
        {
          b: "p",
          t: "Si l'on veut quand même parler de « tous les ensembles » ou de « tous les ordinaux », on distingue les **ensembles** et les **classes propres**, collections trop grandes pour être éléments d'autre chose. John von Neumann (1925) puis Paul Bernays (1937) et Kurt Gödel (1940) en font une théorie : **NBG** (von Neumann-Bernays-Gödel). Les classes propres sont comme les « multiplicités inconsistantes » de Cantor. La théorie de Morse-Kelley en est une variante plus forte. NBG a les mêmes théorèmes sur les ensembles que ZF (c'est une extension conservatrice).",
        },
        {
          b: "h",
          t: "Quine et les New Foundations",
        },
        {
          b: "p",
          t: "En 1937, Quine propose les **New Foundations (NF)**. Il garde un seul genre d'objets mais restreint la compréhension aux formules **stratifiées** : celles où l'on peut attribuer des entiers aux variables de façon que « $x ∈ y$ » exige que le niveau de $y$ soit celui de $x$ plus un. La formule « $x ∉ x$ » n'est pas stratifiée : le niveau de $x$ devrait être égal à son niveau plus un. Il n'y a donc pas d'ensemble de Russell.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que NF permet", t: "Un ensemble **universel** existe, et il est élément de lui-même : « *x = x* » est stratifiée. Le complément d'un ensemble existe aussi." },
            { titre: "Le prix", t: "Specker (1953) montre que NF réfute l'axiome du choix, et donc que l'univers est infini. L'ensemble des parties de l'univers n'y est pas plus grand que l'univers : le théorème de Cantor n'y vaut que sous une forme modifiée, portant sur les singletons. La question de la **cohérence** de NF est restée ouverte pendant plus de quatre-vingts ans (une preuve due à Randall Holmes, vérifiée avec un assistant de preuve, est annoncée depuis 2024) ; la variante NFU, avec des objets qui ne sont pas des ensembles, a été montrée cohérente par Jensen (1969)." },
          ],
        },
        {
          b: "rem",
          t: "La théorie des types et NF ont la même source : un critère syntaxique (types, stratification) qui interdit la formule diagonale. ZF choisit un autre chemin : on garde toutes les formules, mais on borne ce qu'elles définissent. Une quatrième voie consiste à garder la compréhension naïve et à changer la logique, ce qu'on fait dans les théories paraconsistantes des ensembles : voir la logique « Logiques paraconsistantes ».",
        },
        {
          b: "retenir",
          t: [
            "Types : la formule diagonale est mal formée. ZF : la collection de Russell n'est pas un ensemble (séparation). NBG : c'est une classe propre. NF : la formule n'est pas stratifiée.",
            "En ZF, le paradoxe de Russell devient un théorème : il n'y a pas d'ensemble universel.",
          ],
        },
      ],
    },
    {
      id: "semantiques",
      titre: "Berry, Richard, Grelling : les paradoxes sémantiques",
      blocs: [
        {
          b: "p",
          t: "À côté des paradoxes d'ensembles, une famille de paradoxes parle de **définition**, de **nom**, de **description** : ils ont la même structure diagonale, mais mettent en jeu le sens des mots, pas le seul vocabulaire ensembliste.",
        },
        {
          b: "h",
          t: "Berry (1906)",
        },
        {
          b: "histoire",
          titre: "G. G. Berry",
          t: "Le paradoxe est dû à G. G. Berry, bibliothécaire à la Bodleian Library d'Oxford ; Russell le publie en 1906 en le lui attribuant.",
        },
        {
          b: "def",
          titre: "le paradoxe de Berry",
          t: "Il y a un nombre fini de syllabes, donc un nombre fini de phrases de moins de dix-neuf syllabes : donc un nombre fini d'entiers qu'on peut nommer avec moins de dix-neuf syllabes. Il existe donc des entiers qu'on ne peut pas nommer ainsi, et un plus petit d'entre eux. Mais « le plus petit entier qu'on ne peut pas nommer en moins de dix-neuf syllabes » est un nom de cet entier. Or ce nom, dans la formulation anglaise d'origine (*the least integer not nameable in fewer than nineteen syllables*), compte dix-huit syllabes : on a nommé en moins de dix-neuf syllabes ce qu'on ne peut pas nommer en moins de dix-neuf syllabes.",
        },
        {
          b: "p",
          t: "Le diagnostic usuel : « nommable » est un prédicat sémantique, qu'on emploie à l'intérieur du langage dont on parle. Le remède est de séparer le niveau où l'on nomme et celui où l'on parle de nommabilité : la phrase de Berry est d'un niveau supérieur aux noms qu'elle évalue (c'est la hiérarchie de Tarski, voir le chapitre qui lui est consacré). Si l'on remplace « nommable » par une notion calculable (« décrit par un programme de moins de $n$ symboles »), le prédicat devient arithmétique : on obtient la complexité de Kolmogorov et des démonstrations d'incomplétude fondées sur Berry (Chaitin, 1974 ; Boolos, 1989).",
        },
        {
          b: "h",
          t: "Richard (1905)",
        },
        {
          b: "histoire",
          titre: "Jules Richard",
          t: "Le professeur de lycée Jules Richard publie le paradoxe en 1905 dans la *Revue générale des sciences pures et appliquées*. Il s'inspire de la diagonale de Cantor.",
        },
        {
          b: "def",
          titre: "le paradoxe de Richard",
          t: [
            "Considère tous les nombres réels que l'on peut définir avec une phrase française finie. Les phrases finies sont dénombrables : on peut les ranger en liste (par longueur, puis par ordre alphabétique), donc ranger les réels définissables en une liste $r₁, r₂, r₃, …$",
            "Construis un réel $d$ dont la $n$-ième décimale est différente de celle de $r_n$ (par exemple 5 si celle de $r_n$ n'est pas 5, et 4 sinon, ce qui évite les écritures décimales doubles ; le détail de ce choix est au chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie »). Alors $d$ diffère de chaque $r_n$. Pourtant $d$ vient d'être défini en une phrase française finie : il devrait donc figurer dans la liste.",
          ],
        },
        {
          b: "p",
          t: "L'erreur est de croire que « définissable en français » est une propriété que le français sait exprimer sans cercle, comme si la liste était un ensemble défini dans le langage même : « définissable » n'est pas définissable dans le langage où l'on définit. C'est le théorème de Tarski sur l'indéfinissabilité de la vérité sous un autre habit. Poincaré, de son côté, l'analysait comme une définition **imprédicative** (qui quantifie sur une totalité dont elle est un membre).",
        },
        {
          b: "h",
          t: "Grelling et Nelson (1908)",
        },
        {
          b: "p",
          t: "Kurt Grelling et Leonard Nelson publient en 1908 la notion d'adjectif **hétérologique** : un adjectif qui ne s'applique pas à lui-même, comme « monosyllabique » (qui a cinq syllabes), par opposition à un adjectif **autologique** comme « polysyllabique ». « Hétérologique » est-il hétérologique ? S'il l'est, il ne s'applique pas à lui-même, donc il n'est pas hétérologique. S'il ne l'est pas, il s'applique à lui-même, donc il l'est. Le paradoxe est celui de Russell écrit avec des mots : la collection des adjectifs qui ne s'appliquent pas à eux-mêmes. C'est ici qu'on l'analyse ; le chapitre « Types et ordre supérieur » de la logique « Second ordre et ordre supérieur » n'en garde qu'un rappel.",
        },
        {
          b: "table",
          f: ["h ↔ ¬h"],
          colonnes: "toutes",
          legende: "Écriture propositionnelle du résultat de Grelling : $h$ = « « hétérologique » est hétérologique ». Le biconditionnel est faux sur chaque ligne.",
        },
        {
          b: "h",
          t: "La division de Ramsey",
        },
        {
          b: "histoire",
          titre: "Ramsey, 1925",
          t: "Dans « The Foundations of Mathematics » (lu en 1925, publié en 1926), Frank Ramsey propose de **séparer** deux groupes de paradoxes. Le premier (Russell, Burali-Forti, Cantor) ne contient que des notions logiques ou mathématiques (appartenance, ordinal, classe) : ce sont les paradoxes **logiques**, ceux que les mathématiques doivent résoudre par une axiomatique. Le second (Menteur, Berry, Richard, Grelling) fait intervenir le **sens**, la **vérité**, la **nommabilité** : ce sont les paradoxes **sémantiques**, à résoudre par une théorie du langage. Russell avait cherché à traiter tous les paradoxes par la théorie des types ramifiée ; pour Ramsey, les types simples suffisent aux premiers (voir le chapitre « Types et ordre supérieur »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Paradoxes logiques", t: "Russell, Burali-Forti, Cantor. Solution : ZF, NBG, NF, types simples." },
            { titre: "Paradoxes sémantiques", t: "Menteur, Berry, Richard, Grelling. Solution : théorie du langage (hiérarchie de Tarski, points fixes de Kripke)." },
          ],
        },
        {
          b: "piege",
          titre: "la frontière est discutée",
          t: "La division de Ramsey a été contestée. Pour Priest et d'autres, tous les paradoxes ont la même structure (clôture) et appellent la même solution. Pour d'autres, la sémantique ensembliste elle-même (modèles, vérité dans un modèle) emploie des notions sémantiques : la frontière entre les deux familles est moins nette qu'elle ne paraît.",
        },
        {
          b: "retenir",
          t: [
            "Berry : le plus petit entier non nommable en moins de dix-neuf syllabes ; Richard : le réel diagonal des réels définissables ; Grelling-Nelson : « hétérologique ».",
            "Tous trois dépendent d'un prédicat sémantique (nommable, définissable, s'appliquer à) employé dans le langage qu'il décrit.",
            "Ramsey sépare paradoxes logiques et paradoxes sémantiques ; la séparation est utile, mais discutée.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01", niveau: 1, notions: ["naive"], type: "qcm",
      question: "Que dit le principe de compréhension naïve ?",
      options: [
        { t: "À toute propriété correspond l'ensemble des objets qui la possèdent.", juste: true, pourquoi: "C'est le principe que le paradoxe de Russell rend contradictoire." },
        { t: "Tout ensemble est fini.", pourquoi: "Rien de tel." },
        { t: "Deux ensembles sont toujours comparables.", pourquoi: "Aucun rapport." },
        { t: "Il existe un plus grand ensemble.", pourquoi: "Le théorème de Cantor dit le contraire." },
      ],
    },
    {
      id: "e02", niveau: 1, notions: ["russell", "naive"], type: "qcm",
      question: "Quelle hypothèse la contradiction de Russell met-elle en cause ?",
      options: [
        { t: "Que la propriété « ne pas être élément de soi-même » définit un ensemble (compréhension naïve).", juste: true, pourquoi: "C'est la seule hypothèse ensembliste de la preuve : on retire donc l'existence de $R$, non la logique." },
        { t: "Que *0* est un nombre.", pourquoi: "L'arithmétique n'intervient pas." },
        { t: "Que la négation existe.", pourquoi: "La négation sert, mais elle n'est pas en cause." },
        { t: "Que les ensembles sont finis.", pourquoi: "Rien de tel n'est supposé." },
      ],
    },
    {
      id: "e04", niveau: 1, notions: ["cantor-thm"], type: "nombre",
      question: "Combien de parties a un ensemble à quatre éléments ?",
      reponse: 16,
      pourquoi: "Un ensemble à $n$ éléments a *2ⁿ* parties : *2⁴ = 16*. Le théorème de Cantor dit que ce nombre dépasse toujours $n$.",
    },
    {
      id: "e05", niveau: 1, notions: ["burali"], type: "qcm",
      question: "Que montre le paradoxe de Burali-Forti ?",
      options: [
        { t: "Qu'il n'y a pas d'ensemble de tous les ordinaux.", juste: true, pourquoi: "Un tel ensemble serait bien ordonné, donc aurait un ordinal plus grand que chacun de ses éléments, donc plus grand que lui-même." },
        { t: "Qu'il n'y a pas d'ordinaux.", pourquoi: "Les ordinaux existent." },
        { t: "Que les nombres réels sont dénombrables.", pourquoi: "Faux (Cantor)." },
        { t: "Que le Menteur est vrai.", pourquoi: "Sans rapport." },
      ],
    },
    {
      "id": "se1",
      "niveau": 1,
      "notions": [
        "signes-ensembles"
      ],
      "type": "qcm",
      "question": "Laquelle de ces affirmations est vraie pour A = {1, 2} et B = {1, 2, 3} ?",
      "options": [
        {
          "t": "A ⊆ B, et 1 ∈ A",
          "juste": true,
          "pourquoi": "Tout élément de A est dans B, donc A ⊆ B ; et 1 est élément de A."
        },
        {
          "t": "A ∈ B",
          "pourquoi": "A est un ensemble, pas un des éléments 1, 2, 3 de B."
        },
        {
          "t": "1 ⊆ A",
          "pourquoi": "⊆ relie deux ensembles ; ici on voulait 1 ∈ A."
        },
        {
          "t": "B ⊆ A",
          "pourquoi": "3 est dans B, pas dans A."
        }
      ]
    },
    {
      id: "e03", niveau: 2, notions: ["russell"], type: "vraifaux",
      affirmation: "La contradiction de Russell s'écrit dans la logique du premier ordre avec le seul symbole $∈$, sans aucune notion de vérité ni de sens.",
      juste: true,
      pourquoi: "Vrai : la phrase *∃y∀x(x ∈ y ↔ x ∉ x)* est réfutable par la logique pure (prendre *x = y*). C'est ce qui distingue ce paradoxe des paradoxes sémantiques.",
    },
    {
      id: "e06", niveau: 2, notions: ["cantor-thm", "diagonale"], type: "qcm",
      question: "Dans la preuve du théorème de Cantor, quel est l'ensemble « diagonal » associé à *f : A → 𝒫(A)* ?",
      options: [
        { t: "L'ensemble des $x$ de $A$ tels que *x ∉ f(x)*.", juste: true, pourquoi: "Il diffère de chaque *f(a)* au moins par $a$." },
        { t: "L'ensemble des $x$ de $A$ tels que *x ∈ f(x)*.", pourquoi: "Ce n'est pas la diagonale qui diffère partout." },
        { t: "L'ensemble vide.", pourquoi: "Il peut être dans l'image." },
        { t: "A tout entier.", pourquoi: "Il peut être dans l'image." },
      ],
    },
    {
      id: "e07", niveau: 2, notions: ["cantor-par"], type: "qcm",
      question: "Pourquoi l'ensemble de tous les ensembles $V$ contredit-il le théorème de Cantor ?",
      options: [
        { t: "Les parties de $V$ seraient des éléments de $V$, donc $V$ aurait au moins autant d'éléments que l'ensemble de ses parties.", juste: true, pourquoi: "Cantor dit l'inverse : strictement moins." },
        { t: "Parce que $V$ est vide.", pourquoi: "Il contiendrait tout." },
        { t: "Parce que $V$ est fini.", pourquoi: "Il serait infini." },
        { t: "Parce que $V$ n'a pas de parties.", pourquoi: "Il en a." },
      ],
    },
    {
      id: "e08", niveau: 2, notions: ["russell", "zf"], type: "validite",
      l: "po",
      premisses: ["∀x(E(x, a) ↔ (E(x, b) ∧ ¬E(x, x)))"], conclusion: "¬E(a, b)",
      consigne: "Soit $a$ l'ensemble obtenu en séparant dans $b$ les éléments qui ne sont pas éléments d'eux-mêmes (ici $E(x, y)$ se lit « $x ∈ y$ »). Peut-on conclure que $a ∉ b$ ?",
      explication: "Valide : si $a ∈ b$, alors $a ∈ a$ équivaut à ($a ∈ b$ et $a ∉ a$), donc à $a ∉ a$ : contradiction. C'est le paradoxe de Russell transformé en théorème.",
    },
    {
      id: "e10", niveau: 2, notions: ["diagonale"], type: "vraifaux",
      affirmation: "Le paradoxe de Russell est une application du théorème de Cantor à l'identité sur l'univers des ensembles.",
      juste: true,
      pourquoi: "Vrai : si *f(x) = x*, la diagonale est *{x : x ∉ x}*, l'ensemble de Russell.",
    },
    {
      id: "e11", niveau: 2, notions: ["zf"], type: "qcm",
      question: "Que dit le schéma de séparation ?",
      options: [
        { t: "Pour tout ensemble $A$ et toute propriété $φ$, les éléments de $A$ qui vérifient $φ$ forment un ensemble.", juste: true, pourquoi: "La compréhension est bornée par un ensemble $A$ déjà donné." },
        { t: "Pour toute propriété $φ$, les objets qui la vérifient forment un ensemble.", pourquoi: "C'est la compréhension naïve, contradictoire." },
        { t: "Tout ensemble se sépare en deux parties.", pourquoi: "Sans rapport." },
        { t: "Les ensembles sont disjoints.", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["cantor-thm", "diagonale"], type: "qcm",
      question: "Soit *A = {1, 2, 3}* et l'application $f$ telle que *f(1) = {1, 2}*, *f(2) = {3}*, *f(3) = {1, 3}*. Quel est l'ensemble diagonal *D = {x ∈ A : x ∉ f(x)}* ?",
      options: [
        { t: "*{2}*", juste: true, pourquoi: "1 ∈ f(1) et 3 ∈ f(3), donc 1 et 3 n'appartiennent pas à $D$ ; 2 ∉ f(2), donc 2 appartient à $D$. $D$ diffère bien de f(1), f(2) et f(3)." },
        { t: "*{1, 3}*", pourquoi: "C'est l'ensemble des $x$ tels que *x ∈ f(x)*, le complémentaire de $D$." },
        { t: "*{1, 2, 3}*", pourquoi: "1 ∈ f(1), donc 1 n'est pas dans $D$." },
        { t: "L'ensemble vide.", pourquoi: "2 ∉ f(2), donc 2 est dans $D$." },
      ],
    },
    {
      id: "e31", niveau: 2, notions: ["grelling", "ramsey"], type: "vraifaux",
      affirmation: "Dans la division de Ramsey, le paradoxe de Grelling-Nelson est un paradoxe logique.",
      juste: false,
      pourquoi: "Faux. Il fait intervenir le sens des mots (« s'appliquer à ») : Ramsey le range parmi les paradoxes sémantiques, avec le Menteur, Berry et Richard.",
    },
    {
      "id": "se2",
      "niveau": 2,
      "notions": [
        "signes-ensembles"
      ],
      "type": "vraifaux",
      "affirmation": "Le paradoxe de Russell naît d'une confusion entre ∈ et ⊆ : R ∈ R signifie que R est inclus dans R.",
      "juste": false,
      "pourquoi": "R ∈ R dit que R est un élément de lui-même, c'est l'appartenance. Que R soit inclus dans R (R ⊆ R) est vrai de tout ensemble et inoffensif ; le paradoxe vient de R ∈ R."
    },
    {
      id: "e32", niveau: 2, notions: ["signes-ensembles"], type: "qcm",
      question: "Quel est l'ensemble des parties de {0, 1} ?",
      options: [
        { t: "{∅, {0}, {1}, {0, 1}}.", juste: true, pourquoi: "Il y a 2² = 4 parties : la vide, les deux singletons et l'ensemble entier." },
        { t: "{0, 1}.", pourquoi: "C'est l'ensemble de départ, non l'ensemble de ses parties." },
        { t: "{∅, 0, 1}.", pourquoi: "Les parties sont des ensembles : on a {0} et {1}, non 0 et 1." },
        { t: "{{0}, {1}}.", pourquoi: "Il manque la partie vide et l'ensemble entier, qui sont aussi des parties." },
      ],
    },
    {
      id: "e33", niveau: 2, notions: ["signes-ensembles"], type: "vraifaux",
      affirmation: "Dans la construction de von Neumann des entiers, 1 est à la fois élément et partie de 2.",
      juste: true,
      pourquoi: "Vrai : 2 = {0, 1}, donc 1 ∈ 2 ; et 1 = {0} ⊆ {0, 1}, donc 1 ⊆ 2. Chaque entier est à la fois élément et partie de ses successeurs.",
    },
    {
      id: "e34", niveau: 2, notions: ["relation-classe"], type: "vraifaux",
      affirmation: "On peut former l'ensemble de tous les ensembles pour y définir l'équipotence comme relation d'équivalence.",
      juste: false,
      pourquoi: "Faux : un tel ensemble U permettrait de séparer {x ∈ U : x ∉ x}, ce qui redonne le paradoxe de Russell. L'équipotence est une relation sur une classe propre.",
    },
    {
      id: "e36", niveau: 2, notions: ["cantor-thm"], type: "qcm",
      question: "Quelle application montre que l'ensemble des parties de A a au moins autant d'éléments que A ?",
      options: [
        { t: "*x ↦ {x}* : à chaque élément, le singleton qu'il forme.", juste: true, pourquoi: "Deux éléments distincts donnent deux singletons distincts : c'est une injection de A dans 𝒫(A)." },
        { t: "L'application constante qui envoie tout élément sur ∅.", pourquoi: "Elle n'est pas injective dès que A a deux éléments." },
        { t: "Une surjection de A sur 𝒫(A).", pourquoi: "Il n'en existe aucune (théorème de Cantor)." },
        { t: "La partie diagonale *D = {x ∈ A : x ∉ f(x)}*.", pourquoi: "Elle sert à montrer que f n'est pas surjective, c'est-à-dire l'inégalité stricte, non l'inégalité large." },
      ],
    },
    {
      id: "e09", niveau: 3, notions: ["zf", "russell"], type: "validite",
      l: "po",
      premisses: ["∀x(E(x, a) ↔ (E(x, b) ∧ ¬E(x, x)))"], conclusion: "∃y ¬E(y, b)",
      consigne: "Même hypothèse que ci-dessus ($a$ obtenu par séparation dans $b$, $E(x, y)$ se lit « $x ∈ y$ »). Peut-on conclure qu'il existe un ensemble qui n'est pas élément de $b$ ?",
      explication: "Valide : $a$ est un tel ensemble, puisque $a ∉ b$ (étape précédente). Comme $b$ est quelconque, aucun ensemble n'est universel.",
    },
    {
      id: "e12", niveau: 3, notions: ["zf"], type: "vraifaux",
      affirmation: "Dans ZF, la collection de Russell des ensembles qui ne sont pas éléments d'eux-mêmes est un ensemble.",
      juste: false,
      pourquoi: "Faux : si elle l'était, elle serait l'ensemble de Russell, contradictoire. En ZF, ce n'est pas un ensemble (avec la fondation, c'est la collection de tous les ensembles).",
    },
    {
      id: "e15", niveau: 3, notions: ["classes"], type: "qcm",
      question: "Que sont les classes propres dans NBG ?",
      options: [
        { t: "Des collections trop grandes pour être éléments d'une autre collection.", juste: true, pourquoi: "La classe de tous les ensembles ou celle de tous les ordinaux." },
        { t: "Des ensembles finis.", pourquoi: "Aucun rapport." },
        { t: "Des ensembles de nombres.", pourquoi: "Aucun rapport." },
        { t: "Des ensembles vides.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "e16", niveau: 3, notions: ["classes", "cantor-par"], type: "vraifaux",
      affirmation: "NBG démontre plus de théorèmes sur les ensembles que ZF.",
      juste: false,
      pourquoi: "Faux : NBG est une extension conservative de ZF pour les énoncés sur les ensembles. Les classes sont une commodité, pas une puissance supplémentaire pour ces énoncés (contrairement à Morse-Kelley).",
    },
    {
      id: "e17", niveau: 3, notions: ["nf"], type: "qcm",
      question: "Pourquoi la formule « $x ∉ x$ » n'est-elle pas admise dans NF ?",
      options: [
        { t: "Elle n'est pas stratifiée : on devrait donner à $x$ un niveau égal à son propre niveau plus un.", juste: true, pourquoi: "La compréhension de NF est restreinte aux formules stratifiées." },
        { t: "Parce qu'elle est fausse.", pourquoi: "Ce n'est pas la raison." },
        { t: "Parce qu'elle contient une négation.", pourquoi: "NF a la négation." },
        { t: "Parce qu'elle n'est pas du premier ordre.", pourquoi: "Elle l'est." },
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["nf"], type: "vraifaux",
      affirmation: "Dans NF, il existe un ensemble universel qui est élément de lui-même.",
      juste: true,
      pourquoi: "Vrai : « *x = x* » est stratifiée, donc l'ensemble *{x : x = x}* existe, et il se contient. Le prix est que NF réfute l'axiome du choix (Specker, 1953).",
    },
    {
      id: "e19", niveau: 3, notions: ["berry"], type: "nombre",
      question: "Combien de syllabes compte la phrase anglaise « the least integer not nameable in fewer than nineteen syllables » ? (Compte : the, least, in-te-ger, not, name-a-ble, in, few-er, than, nine-teen, syl-la-bles.)",
      reponse: 18,
      pourquoi: "1 + 1 + 3 + 1 + 3 + 1 + 2 + 1 + 2 + 3 = 18. Cette phrase nomme donc en dix-huit syllabes l'entier qu'elle prétend ne pas pouvoir nommer en moins de dix-neuf : c'est le paradoxe de Berry.",
    },
    {
      id: "e20", niveau: 3, notions: ["berry"], type: "qcm",
      question: "Quelle est la source du paradoxe de Berry ?",
      options: [
        { t: "Le prédicat « nommable en moins de $n$ syllabes » est employé dans le langage même qu'il décrit.", juste: true, pourquoi: "Un prédicat sémantique (nommer) appliqué à ses propres noms : c'est la structure du Menteur." },
        { t: "L'infini des nombres entiers.", pourquoi: "Les phrases courtes sont en nombre fini." },
        { t: "La non-existence de plus petit entier.", pourquoi: "Tout ensemble non vide d'entiers en a un." },
        { t: "La division par zéro.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["richard"], type: "qcm",
      question: "Dans le paradoxe de Richard, d'où vient la contradiction ?",
      options: [
        { t: "Le réel diagonal est défini par une phrase finie, donc devrait figurer dans la liste de tous les réels définissables, mais diffère de chacun.", juste: true, pourquoi: "On applique la diagonale de Cantor à la liste des réels définissables." },
        { t: "La liste est infinie.", pourquoi: "Les phrases finies sont dénombrables : c'est le point de départ." },
        { t: "Les réels ne sont pas ordonnés.", pourquoi: "Sans rapport." },
        { t: "La phrase est trop longue.", pourquoi: "Elle est courte." },
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["grelling"], type: "qcm",
      question: "Lequel de ces adjectifs est hétérologique ?",
      options: [
        { t: "« Monosyllabique », qui compte cinq syllabes.", juste: true, pourquoi: "Il ne s'applique pas à lui-même : ce n'est pas un mot d'une syllabe." },
        { t: "« Polysyllabique ».", pourquoi: "Il compte cinq syllabes : il s'applique à lui-même, il est autologique." },
        { t: "« Pentasyllabique ».", pourquoi: "Il compte cinq syllabes : il s'applique à lui-même, il est autologique." },
        { t: "« Français ».", pourquoi: "C'est un mot français : il s'applique à lui-même, il est autologique." },
      ],
    },
    {
      id: "e35", niveau: 3, notions: ["relation-classe"], type: "qcm",
      question: "Pourquoi ne peut-on pas définir l'équipotence comme une relation sur un ensemble de tous les ensembles ?",
      options: [
        { t: "Si un ensemble U contenait tous les ensembles, on pourrait en séparer {x ∈ U : x ∉ x}, ce qui est contradictoire : c'est l'argument de Russell.", juste: true, pourquoi: "Il n'y a donc pas d'ensemble universel : la relation porte sur une classe propre." },
        { t: "Parce que l'équipotence n'est pas réflexive.", pourquoi: "Elle l'est : l'identité est une bijection." },
        { t: "Parce qu'il y a trop peu d'ensembles.", pourquoi: "C'est l'inverse : il y en a trop pour former un ensemble." },
        { t: "Parce que ZF interdit toute relation.", pourquoi: "ZF permet les relations entre éléments d'un ensemble donné." },
      ],
    },
    {
      id: "e14", niveau: 4, notions: ["nf", "diagonale"], type: "qcm",
      question: "Quelle différence y a-t-il entre la théorie des types de Russell et la stratification de NF ?",
      options: [
        { t: "Dans NF il n'y a qu'un seul genre d'objets ; la stratification contraint seulement la forme des formules qui définissent des ensembles. Dans la théorie des types, les objets eux-mêmes ont des types.", juste: true, pourquoi: "C'est ce qui permet à NF d'avoir un ensemble universel, qui est élément de lui-même." },
        { t: "NF interdit qu'un ensemble soit élément de lui-même, la théorie des types le permet.", pourquoi: "C'est l'inverse : NF admet un ensemble universel qui se contient." },
        { t: "NF accepte la formule « $x ∉ x$ », la théorie des types la refuse.", pourquoi: "NF la refuse aussi : elle n'est pas stratifiée." },
        { t: "Il n'y a aucune différence.", pourquoi: "Les deux systèmes sont distincts." },
      ],
    },
    {
      id: "e22", niveau: 4, notions: ["richard", "ramsey"], type: "qcm",
      question: "Pourquoi classe-t-on Richard parmi les paradoxes sémantiques et Cantor parmi les logiques ?",
      options: [
        { t: "Richard emploie « définissable en français », notion sémantique ; Cantor n'emploie que l'appartenance et les parties.", juste: true, pourquoi: "C'est la division de Ramsey (1925)." },
        { t: "Parce que Richard est plus récent.", pourquoi: "Le critère n'est pas chronologique." },
        { t: "Parce que Cantor est faux.", pourquoi: "Le théorème de Cantor est vrai." },
        { t: "Parce que Richard n'utilise pas de diagonale.", pourquoi: "Il en utilise une." },
      ],
    },
    {
      id: "e23", niveau: 4, notions: ["grelling"], type: "qcm",
      question: "Que se passe-t-il si « hétérologique » (qui ne s'applique pas à lui-même) est hétérologique ?",
      options: [
        { t: "Alors il ne s'applique pas à lui-même, donc il n'est pas hétérologique : contradiction.", juste: true, pourquoi: "Puis la supposition contraire mène aussi à une contradiction." },
        { t: "Alors tout va bien.", pourquoi: "Il y a contradiction." },
        { t: "Alors il est « autologique ».", pourquoi: "C'est le nom du cas contraire, qui est aussi contradictoire." },
        { t: "On ne peut pas dire.", pourquoi: "On peut : c'est un paradoxe." },
      ],
    },
    {
      id: "e24", niveau: 4, notions: ["grelling", "russell"], type: "vraifaux",
      affirmation: "Le paradoxe de Grelling-Nelson est une version du paradoxe de Russell, pour les adjectifs au lieu des ensembles.",
      juste: true,
      pourquoi: "Vrai : « s'appliquer à soi-même » remplace « être élément de soi ». On le range pourtant parmi les paradoxes sémantiques, puisqu'il emploie le sens des mots.",
    },
    {
      id: "e26", niveau: 4, notions: ["ramsey"], type: "qcm",
      question: "Qu'a montré Ramsey (1925) à propos de la théorie des types de Russell ?",
      options: [
        { t: "Que les types simples suffisent pour les paradoxes logiques ; la ramification n'est nécessaire que pour les paradoxes sémantiques, qui n'appartiennent pas aux mathématiques.", juste: true, pourquoi: "Cela permet d'abandonner l'axiome de réductibilité." },
        { t: "Que la théorie des types est contradictoire.", pourquoi: "Faux." },
        { t: "Que les paradoxes n'existent pas.", pourquoi: "Faux." },
        { t: "Que ZF est inutile.", pourquoi: "Faux." },
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["diagonale", "cantor-par"], type: "qcm",
      question: "Quel est le point commun entre Russell, Cantor, Burali-Forti et le Menteur ?",
      options: [
        { t: "Un argument diagonal : on suppose une totalité complète et on en tire un objet qui doit en faire partie mais en diffère.", juste: true, pourquoi: "C'est le schéma de la clôture de Priest et le théorème de point fixe de Lawvere." },
        { t: "L'usage des nombres premiers.", pourquoi: "Sans rapport." },
        { t: "L'usage de la logique à trois valeurs.", pourquoi: "Sans rapport." },
        { t: "L'usage du mot « paradoxe ».", pourquoi: "Sans rapport." },
      ],
    },
    {
      id: "e28", niveau: 5, notions: ["zf", "naive"], type: "qcm",
      question: "Quelle est la différence essentielle entre « il n'y a pas d'ensemble de Russell dans ZF » et « il n'y a pas d'ensemble de Russell dans NF » ?",
      options: [
        { t: "Dans ZF, la formule est admise mais bornée par un ensemble ; dans NF, elle n'est pas admise (non stratifiée).", juste: true, pourquoi: "Deux restrictions de nature différente : l'une porte sur la taille, l'autre sur la forme de la formule." },
        { t: "Il n'y a aucune différence.", pourquoi: "Les deux théories sont différentes." },
        { t: "Dans NF, l'ensemble de Russell existe.", pourquoi: "Il n'existe pas : la formule n'est pas stratifiée." },
        { t: "Dans ZF, l'ensemble de Russell existe.", pourquoi: "Il n'existe pas." },
      ],
    },
    {
      id: "e29", niveau: 5, notions: ["ramsey", "diagonale"], type: "vraifaux",
      affirmation: "La division de Ramsey entre paradoxes logiques et sémantiques fait l'unanimité des logiciens.",
      juste: false,
      pourquoi: "Faux. Priest et d'autres soutiennent que tous ces paradoxes partagent la même structure de clôture et appellent la même solution. D'autres notent que les notions ensemblistes employées en théorie des modèles sont elles-mêmes sémantiques.",
    },
    {
      id: "e30", niveau: 5, notions: ["burali", "cantor-par", "classes"], type: "qcm",
      question: "Pourquoi la classe de tous les ordinaux n'est-elle pas un problème dans NBG ?",
      options: [
        { t: "C'est une classe propre : elle n'est pas un ensemble, donc elle n'a pas d'ordinal et ne peut pas être élément d'une classe.", juste: true, pourquoi: "L'argument de Burali-Forti exige un ensemble de tous les ordinaux." },
        { t: "Parce que NBG nie l'existence d'ordinaux.", pourquoi: "NBG a des ordinaux." },
        { t: "Parce que NBG est fini.", pourquoi: "Aucun rapport." },
        { t: "Parce que la classe est vide.", pourquoi: "Elle est non vide." },
      ],
    },
  ],
};
