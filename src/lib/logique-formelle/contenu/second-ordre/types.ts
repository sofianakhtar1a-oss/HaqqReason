import type { Chapitre } from "../types";

export const types: Chapitre = {
  id: "types",
  titre: "Types et ordre supérieur",
  resume: "Le paradoxe de Russell, la théorie des types ramifiée des Principia, les types simples de Church, un aperçu du λ-calcul simplement typé et la logique d'ordre supérieur.",
  notions: [
    { id: "russell", nom: "Le paradoxe de Russell et sa forme logique" },
    { id: "ramifiee", nom: "La théorie des types ramifiée (Principia)" },
    { id: "simple", nom: "Les types simples de Ramsey et Church" },
    { id: "lambda", nom: "Le λ-calcul : termes et β-réduction" },
    { id: "typage", nom: "Le typage simple et ce qu'il interdit" },
    { id: "ordre-sup", nom: "La logique d'ordre supérieur" },
    { id: "curry-howard", nom: "Types et preuves : un aperçu de Curry-Howard" },
    { id: "fleche-types", nom: "La flèche des types contre la flèche de l'implication" },
    { id: "principia", nom: "Les Principia Mathematica : une œuvre et ses axiomes" },
    { id: "axiome-infini", nom: "L'axiome de l'infini et son statut" },
    { id: "dependants", nom: "Les types dépendants (aperçu)" },
  ],
  sections: [
    {
      id: "russell",
      titre: "Le paradoxe de Russell",
      blocs: [
        {
          b: "p",
          t: "Dans le système de Frege, toute propriété a une **extension** (un ensemble d'objets) et toute extension est un objet. La **loi fondamentale V** de Frege dit que deux concepts ont la même extension si et seulement s'ils s'appliquent aux mêmes objets. Cela revient à autoriser la compréhension sans restriction : pour toute propriété $φ$, l'ensemble *{x : φ(x)}* existe, et c'est un objet qui peut lui-même tomber sous des propriétés. (La loi V est expliquée pas à pas, avec la preuve de sa contradiction, au chapitre « Est-ce encore de la logique ? », section « Un enjeu historique : le logicisme ».)",
        },
        {
          b: "histoire",
          titre: "Russell, 1901-1902",
          t: [
            "Le paradoxe est découvert par Russell en 1901 ; l'histoire de sa lettre à Frege (1902) et la réponse ensembliste de Zermelo (1908) sont racontées dans le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité ». On garde ici ce qu'il fait à la logique : il oblige à distinguer les individus des propriétés.",
          ],
        },
        {
          b: "def",
          titre: "le paradoxe",
          t: [
            "Soit $R$ la propriété « ne pas tomber sous soi-même » : un objet $x$ la possède quand $x$ ne s'applique pas à $x$. Demandons-nous : $R$ tombe-t-elle sous $R$ ?",
            "Si oui, alors $R$ possède sa propre définition : elle ne tombe pas sous $R$. Si non, alors elle vérifie la définition : elle tombe sous $R$. Contradiction dans les deux cas.",
          ],
        },
        {
          b: "p",
          t: "La forme **purement logique** du paradoxe se voit sur une relation binaire quelconque $R$ : la formule $∃x∀y(R(x, y) ↔ ¬R(y, y))$ est **contradictoire**, car en prenant $y = x$ on obtient $R(x, x) ↔ ¬R(x, x)$. Chacun connaît la version du barbier : un barbier qui rase exactement ceux qui ne se rasent pas eux-mêmes n'existe pas. Ce n'est donc pas un paradoxe, mais un théorème : il n'y a pas de tel barbier.",
        },
        {
          b: "evaluateur-po",
          structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "2"], ["2", "2"], ["3", "1"]] } },
          formules: ["∃x∀y(R(x, y) ↔ ¬R(y, y))", "∃X∀x(X(x) ↔ ¬R(x, x))"],
          legende: "La première (le barbier) est fausse dans toute structure ; la seconde (la partie des éléments qui ne se rasent pas eux-mêmes) est vraie : elle est une partie du domaine, pas un individu du domaine.",
        },
        {
          b: "p",
          t: "Le point important est la **seconde** formule. La propriété « ne pas être $R$-reliée à soi » **existe** comme valeur d'une variable de prédicat : c'est une partie du domaine. Le paradoxe n'apparaît que si cette partie était elle aussi un *individu* du domaine, sur lequel on peut dire « il tombe sous lui-même ». Le second ordre sépare les deux niveaux : les individus d'un côté, les propriétés de l'autre. C'est pourquoi on ne peut pas écrire *X(X)* : un argument de prédicat est un terme, jamais une propriété.",
        },
        {
          b: "rem",
          titre: "ce qui reste de Frege",
          t: "Ce qui est contradictoire chez Frege, c'est la loi fondamentale V, non toute sa construction : le chapitre « Est-ce encore de la logique ? » montre ce qu'on en a sauvé (le principe de Hume et le théorème de Frege).",
        },
        {
          b: "rem",
          titre: "Grelling et Nelson (1908)",
          t: "Le paradoxe de Grelling et Nelson (1908), version « sémantique » du même schéma pour les adjectifs, est analysé dans le chapitre « Les paradoxes des ensembles » de la logique « Paradoxes et vérité » ; c'est lui qui a conduit Ramsey à séparer les deux familles de paradoxes (voir plus bas).",
        },
      ],
    },
    {
      id: "ramifiee",
      titre: "La théorie des types ramifiée",
      blocs: [
        {
          b: "histoire",
          titre: "Russell et Whitehead : les *Principles* (1903), les *Principia* (1910-1913)",
          t: [
            "Dans *The Principles of Mathematics* (1903), Russell expose le logicisme : les mathématiques pures se ramènent à la logique. Il y découvre aussi la contradiction qui porte son nom. Pour la surmonter, il écrit avec Alfred North Whitehead les *Principia Mathematica* (trois volumes, 1910, 1912 et 1913), un **système formel** muni d'une théorie des types.",
            "L'œuvre est plusieurs choses à la fois : (i) un symbolisme, dont viennent les signes *⊃* et *≡* pour le conditionnel et le biconditionnel (voir le chapitre « Les connecteurs, un par un » de la logique propositionnelle) ; (ii) une théorie des types ramifiée ; (iii) des axiomes d'infini, de réductibilité et de choix (l'axiome « multiplicatif ») ; (iv) la dérivation de l'arithmétique des nombres cardinaux, dont la preuve de $1 + 1 = 2$ n'arrive que très tard (volume I, proposition *54.43) ; (v) un modèle de rigueur. C'est aussi un état des connaissances mathématiques de l'époque, une ontologie et une philosophie des mathématiques : la théorie des descriptions et la solution à la contradiction n'ont jamais été tout à fait le même geste.",
          ],
        },
        {
          b: "p",
          t: "Russell cherche une solution *par la logique elle-même* : au lieu de restreindre la compréhension ensemble par ensemble, comme Zermelo, il hiérarchise les objets en **types**. Il l'expose dans son article de 1908, *Mathematical logic as based on the theory of types*, puis dans les *Principia*.",
        },
        {
          b: "def",
          titre: "la hiérarchie des types",
          t: [
            "Le **type 0** est celui des individus. Le **type 1** est celui des propriétés d'individus, le **type 2** celui des propriétés de propriétés d'individus, et ainsi de suite : ce sont les niveaux du chapitre « Du troisième ordre à l'ordre ω ».",
            "Une propriété ne peut s'appliquer qu'à des objets du type immédiatement inférieur. Les expressions comme « $X$ s'applique à $X$ » ne sont **ni vraies ni fausses, mais mal formées** : elles n'ont pas de sens. Le paradoxe disparaît parce que la définition de $R$ n'est plus une formule.",
          ],
        },
        {
          b: "p",
          t: "Dans le second ordre usuel de ce cours, on retrouve cette idée : les variables d'individus sont de type 0, les variables de prédicats unaires de type 1, binaires de type (0, 0) ; et un prédicat prend des *termes* en argument, jamais un prédicat.",
        },
        {
          b: "h",
          t: "La ramification",
        },
        {
          b: "p",
          t: "Les types ne suffisent pas à Russell. Il veut aussi éviter les paradoxes **sémantiques** (comme celui du menteur, ou de Berry : « le plus petit entier qu'on ne peut pas nommer en moins de dix-neuf syllabes »). Il énonce le **principe du cercle vicieux** : aucune totalité ne peut contenir des éléments définis au moyen de cette totalité. Il **ramifie** donc chaque type en **ordres** : une propriété d'ordre $n$ ne peut être définie qu'en quantifiant sur des propriétés d'ordre strictement inférieur à $n$.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Type", t: "Ce à quoi la propriété s'applique : des individus, des propriétés d'individus… Il bloque les paradoxes **logiques** (celui de Russell)." },
            { titre: "Ordre", t: "Avec quelle totalité elle est définie. Il bloque les paradoxes **sémantiques** et les définitions **imprédicatives**." },
          ],
        },
        {
          b: "piege",
          titre: "l'« ordre » de Russell n'est pas l'ordre d'une logique",
          t: "Dans « logique du troisième ordre », l'ordre compte les niveaux d'objets sur lesquels on quantifie : ce sont les **types** de Russell. L'« ordre » de la théorie ramifiée est une autre graduation, à l'intérieur d'un même type : il dit sur quelles totalités porte la définition d'une propriété. Deux propriétés d'individus, toutes deux de type 1, peuvent avoir des ordres ramifiés différents.",
        },
        {
          b: "p",
          t: "La conséquence est lourde : l'axiome de la borne supérieure pour les réels, par exemple, s'écrit en quantifiant sur toutes les parties de réels, y compris celle qu'on définit, donc il est imprédicatif et interdit. Pour sauver l'analyse, Russell ajoute un **axiome de réductibilité** : toute propriété d'un ordre quelconque est coextensive à une propriété d'ordre minimal. Cet axiome est très contesté. Ramsey le juge arbitraire ; Wittgenstein (*Tractatus*, 6.1232-6.1233) conteste qu'il soit une vérité logique ; Weyl et plus tard Feferman bâtissent une analyse **prédicative** sans cet axiome. Les *Principia* ajoutent aussi un axiome d'infini pour obtenir assez d'individus.",
        },
        {
          b: "def",
          titre: "axiome de l'infini (Principia)",
          t: "Pour tout entier naturel $n$, il existe au moins une classe de $n$ individus : le domaine des individus est infini. Sans cet axiome, rien n'assure qu'il y ait plus d'un nombre fini d'objets, donc que les entiers soient deux à deux distincts et que tout nombre ait un successeur.",
        },
        {
          b: "piege",
          titre: "ne pas confondre avec l'axiome de l'infini de Zermelo-Fraenkel",
          t: "L'axiome de Russell porte sur les **individus** : il en existe une infinité. L'axiome de l'infini de ZF affirme l'existence d'un ensemble inductif (chapitre « Rappels de théorie des ensembles »). Ce sont deux énoncés différents, dans deux cadres différents.",
        },
        {
          b: "rem",
          titre: "logique ou non ? le statut des axiomes d'infini et de réductibilité",
          t: "Ce n'est pas une vérité de logique : c'est une **hypothèse d'existence** (Russell la jugeait « empirique »). Les *Principia* la posent comme hypothèse des théorèmes qui en ont besoin. La question « logique ou philosophique ? » reste ouverte pour les deux axiomes. Si l'on appelle logique ce qui est vrai en vertu de la seule forme, l'axiome de l'infini, qui affirme l'existence de beaucoup d'objets, ne l'est pas ; la réductibilité, on l'a vu, passe pour un postulat ad hoc. Ces axiomes expriment aussi des décisions sur ce qu'on tient pour réel : les moyens apparemment techniques mis au service de la suppression de la contradiction mêlent la logique et la philosophie.",
        },
        {
          b: "rem",
          t: "La théorie ramifiée des types n'est plus utilisée en mathématiques courantes. Mais l'idée d'une hiérarchie de totalités survit : dans la hiérarchie de Gödel (les ensembles constructibles), dans la logique prédicative, dans les univers de la théorie des types de Martin-Löf.",
        },
      ],
    },
    {
      id: "simple",
      titre: "Les types simples",
      blocs: [
        {
          b: "p",
          t: "Dès 1926, Frank Ramsey (*The Foundations of Mathematics*) propose de séparer les deux familles de paradoxes et de **supprimer la ramification** : les paradoxes sémantiques relèvent de la théorie du langage, non des mathématiques. Il ne garde que les types. C'est la **théorie des types simples**.",
        },
        {
          b: "histoire",
          titre: "Church, 1940",
          t: "Alonzo Church, dans *A formulation of the simple theory of types* (1940), donne la formulation moderne : une logique où chaque terme a un **type**, et dont les termes sont ceux du λ-calcul (section suivante). C'est la logique d'ordre ω du chapitre « Du troisième ordre à l'ordre ω », écrite avec des types.",
        },
        {
          b: "def",
          titre: "les types simples",
          t: [
            "Les types sont définis par : *ι* (iota, le type des individus) et $o$ (le type des valeurs de vérité, vrai et faux) sont des types ; si *α* et *β* sont des types, *(α → β)* en est un. Il se lit « le type des fonctions de *α* dans *β* » : celles qui, à un objet de type *α*, associent un objet de type *β*.",
            "Une propriété d'individus a le type *ι → o* : on lui donne un individu, elle rend une valeur de vérité. Une relation binaire a le type *ι → ι → o* (la flèche s'associe à droite). Une propriété de propriétés d'individus a le type *(ι → o) → o*.",
          ],
        },
        {
          b: "piege",
          titre: "la flèche des types n'est pas la flèche de l'implication",
          t: [
            "Dans *(α → β)*, la flèche relie deux **types** : c'est le type des fonctions qui, à un objet de type *α*, associent un objet de type *β*. Dans $φ → ψ$, la flèche est le connecteur de l'implication et relie deux **formules**. *ι → o* ne dit donc rien comme formule : c'est la description d'un genre d'objets (les propriétés d'individus), ni vraie ni fausse. Une troisième flèche, ↦, décrit ce que devient un élément : la fonction carré a le type *ι → ι* et s'écrit *n ↦ n²*.",
            "La correspondance de Curry et Howard, rappelée plus bas, identifie pourtant la flèche des types et la flèche de l'implication : c'est un résultat à démontrer, non une confusion d'écriture. Remarque enfin que les deux flèches s'associent à droite, ce qui est cohérent : *ι → ι → o* se lit *ι → (ι → o)*, comme *p → q → r* se lit *p → (q → r)*."
          ]
        },
        {
          b: "cartes",
          items: [
            { titre: "ι", t: "Individus. Variables : $x$, $y$, $z$." },
            { titre: "ι → o", t: "Propriétés d'individus. Variables : $X$ (l'ordre 2 du cours)." },
            { titre: "ι → ι → o", t: "Relations binaires. Variables : $R$." },
            { titre: "(ι → o) → o", t: "Propriétés de propriétés : le troisième ordre. Exemple : « être une propriété non vide »." },
          ],
        },
        {
          b: "p",
          t: "Rappel : l'**ordre** d'une logique se lit sur le type le plus haut qu'elle quantifie (*ι* au premier ordre, *ι → o* au second, *(ι → o) → o* au troisième) ; voir le chapitre « Du troisième ordre à l'ordre ω », section « La hiérarchie des niveaux ».",
        },
      ],
    },
    {
      id: "lambda",
      titre: "Aperçu du λ-calcul simplement typé",
      blocs: [
        {
          b: "p",
          t: "Le λ-calcul de Church (1936) est une notation pour les fonctions. Plutôt que de nommer une fonction, on l'écrit sur place : *λx. M* est la fonction qui, à $x$, associe $M$ (qui peut contenir $x$).",
        },
        {
          b: "def",
          titre: "les termes du λ-calcul",
          t: [
            "Un **terme** est : une variable $x$ ; une **application** *M N* (la fonction $M$ appliquée à $N$) ; ou une **abstraction** *λx. M*.",
            "La **β-réduction** est la règle de calcul : *(λx. M) N* se réduit en *M[N/x]*, le terme $M$ où chaque occurrence libre de $x$ est remplacée par $N$ (en renommant au besoin les variables liées pour éviter la capture : c'est l'**α-conversion**).",
          ],
        },
        {
          b: "ex",
          titre: "des calculs",
          t: [
            "*(λx. x) a* se réduit en *a* : la fonction identité rend son argument.",
            "*(λx. λy. x) a b* se réduit en *(λy. a) b*, puis en *a* : la fonction qui garde son premier argument.",
            "*(λx. x x)(λy. y)* se réduit en *(λy. y)(λy. y)*, puis en *λy. y* : deux étapes.",
          ],
        },
        {
          b: "piege",
          titre: "la capture d'une variable",
          t: "Réduisons *(λx. λy. x) y*. Si l'on remplace naïvement *x* par *y* dans *λy. x*, on obtient *λy. y*, l'identité : le *y* libre qu'on apportait a été capturé par le *λy*. Le bon calcul renomme d'abord la variable liée (α-conversion) : *λx. λz. x*, puis la β-réduction donne *λz. y*, la fonction constante qui rend *y*. C'est le même piège que la capture dans la substitution du premier ordre.",
        },
        {
          b: "p",
          t: "Dans le λ-calcul **non typé**, on peut écrire *Ω = (λx. x x)(λx. x x)*, qui se réduit en lui-même : le calcul ne termine pas. L'auto-application *x x* est la même idée que « $R$ tombe sous $R$ » : elle donne des termes qui bouclent, comme elle donnait un paradoxe dans la théorie naïve.",
        },
        {
          b: "h",
          t: "Le typage simple",
        },
        {
          b: "def",
          titre: "typage",
          t: [
            "On dit qu'un terme a un type par trois règles. Une **variable** a le type que le contexte lui donne. Si *M* a le type *α → β* et *N* le type *α*, alors l'application *M N* a le type *β*. Si, en supposant *x* de type *α*, le terme *M* a le type *β*, alors *λx. M* a le type *α → β*.",
            "Un terme est **typable** s'il reçoit un type par ces règles.",
          ],
        },
        {
          b: "ex",
          titre: "des types",
          t: [
            "*λx. x* a le type *α → α*, pour tout type *α*.",
            "*λx. λy. x* a le type *α → β → α*.",
            "*λx. x x* n'a **aucun** type : il faudrait que *x* ait à la fois un type *α* et un type *α → β*, ce qui est impossible. C'est la version « λ-calcul » de l'interdit de la théorie des types : on ne peut pas appliquer une fonction à elle-même.",
          ],
        },
        {
          b: "thm",
          nom: "normalisation forte (Tait, 1967)",
          t: "Dans le λ-calcul simplement typé, toute suite de β-réductions d'un terme typable est **finie** : il n'y a ni boucle ni calcul sans fin.",
          preuve: "On ne la démontre pas ici : elle se fait par une récurrence sur les types, avec une notion de *calculabilité* (ou *réductibilité*) de Tait qu'il faut renforcer, parce que la récurrence directe sur les termes échoue (méthode et conséquences : chapitre « Preuves et programmes » de la logique intuitionniste, section « Normalisation : simplifier une preuve, exécuter un programme »). Le résultat explique pourquoi *Ω* n'est pas typable : sinon le calcul ne terminerait pas.",
        },
        {
          b: "rem",
          titre: "types et preuves",
          t: "Rappel : par la correspondance de Curry et Howard, un type se lit comme une **proposition** et un terme de ce type comme une **preuve** ; la β-réduction est alors l'élimination des détours dans les preuves. Elle est exposée au chapitre « Preuves et programmes » de la logique intuitionniste ; on n'y revient pas. Un seul prolongement concerne ce module : le **système F** de Girard et Reynolds, qui quantifie sur les types, correspond au second ordre propositionnel, celui des définitions de Church et Prawitz (chapitre « Ce qu'on peut exprimer »).",
        },
        {
          b: "rem",
          titre: "les types dépendants",
          t: "Dans les types simples, un type ne dépend jamais d'un terme. Les **types dépendants** (Martin-Löf, puis le calcul des constructions) le permettent : « le type des listes de longueur n » dépend du nombre n. Ils donnent un sens aux quantificateurs $∀$ et $∃$ dans la correspondance de Curry et Howard, et fondent des assistants de preuve comme Coq (Rocq) et Lean (même chapitre, section « Quantificateurs, types dépendants et assistants de preuve »).",
        },
      ],
    },
    {
      id: "ordre-sup",
      titre: "La logique d'ordre supérieur",
      blocs: [
        {
          b: "def",
          titre: "logique d'ordre supérieur",
          t: "La **logique d'ordre supérieur** (en anglais *HOL*) est la logique des types simples : ses termes s'écrivent en λ-calcul, ses variables parcourent tous les types, et on y quantifie sur des variables de n'importe quel type. C'est la logique d'ordre ω du chapitre « Du troisième ordre à l'ordre ω », écrite avec des types ; le second ordre en est un fragment.",
        },
        {
          b: "p",
          t: "La **compréhension** y devient un théorème : pour une formule $φ(x)$, le terme *λx. φ* est une propriété, et l'application d'une abstraction à un argument se réduit par β. Ainsi *(λx. φ(x)) a* se réduit en $φ(a)$, c'est-à-dire que l'instanciation *∀X ψ → ψ[φ/X]* du chapitre « Le langage du second ordre » est une simple β-réduction. Les identités de tous les types se définissent par la loi de Leibniz : $a = b$ pour des objets d'un type quelconque, par quantification sur les propriétés de ce type.",
        },
        {
          b: "p",
          t: "Rappel : elle a deux sémantiques, la **pleine** (incomplète et non compacte, puisqu'elle contient le second ordre) et celle de **Henkin**, conçue en 1950 précisément pour la théorie des types de Church (complète, mais sans catégoricité de l'arithmétique). Les deux sont présentées au chapitre « Du troisième ordre à l'ordre ω », section « Ce que la métathéorie en dit ».",
        },
        {
          b: "rem",
          titre: "à quoi sert-elle ?",
          t: "Elle est le langage d'assistants de preuve comme Isabelle/HOL, HOL4 et HOL Light (chapitre « Du troisième ordre à l'ordre ω », section « À quoi servent les ordres supérieurs »). Leur calcul est correct pour la sémantique pleine, et complet seulement pour celle de Henkin, comme tout système effectif. L'expressivité des types de haut niveau y permet d'énoncer des principes généraux (récurrence, induction structurelle, bonne fondation) comme des théorèmes à instancier.",
        },
        {
          b: "retenir",
          t: [
            "Le paradoxe de Russell vient de l'auto-application de propriétés : *R(R)* n'a pas de sens dans une logique typée.",
            "Russell répond par la théorie ramifiée des types (types + ordres) ; Ramsey et Church gardent les types simples.",
            "Le λ-calcul simplement typé donne un langage de termes avec β-réduction ; le typage interdit l'auto-application et assure la normalisation.",
            "La logique d'ordre supérieur généralise le second ordre à tous les types ; elle a une sémantique pleine (incomplète) et une sémantique de Henkin (complète).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "y1",
      niveau: 1,
      notions: ["russell"],
      type: "qcm",
      question: "Dans un langage typé, comment une propriété se distingue-t-elle d'un individu ?",
      options: [
        { t: "Elle est la valeur d'une variable de prédicat et ne peut jamais être l'argument d'un prédicat d'individus.", juste: true, pourquoi: "C'est la séparation des niveaux qui rend « $R$ tombe sous $R$ » mal formée." },
        { t: "Elle est un individu particulier, qui peut tomber sous elle-même.", pourquoi: "C'est précisément ce que la compréhension sans restriction autorisait, et d'où vient le paradoxe." },
        { t: "Elle n'existe pas : seuls les individus existent.", pourquoi: "Le second ordre quantifie sur les propriétés : elles existent, mais à un autre niveau." },
      ],
    },
    {
      id: "y2",
      niveau: 1,
      notions: ["russell"],
      type: "vraifaux",
      affirmation: "Dans la sémantique pleine du second ordre, la formule $∃X∀x(X(x) ↔ ¬R(x, x))$ est vraie dans toute structure.",
      juste: true,
      pourquoi: "Quelle que soit la relation $R$, l'ensemble des éléments qui ne sont pas reliés à eux-mêmes est une partie du domaine, et la sémantique pleine donne toutes les parties. La contradiction de Russell ne paraît pas, car cette partie n'est pas un individu.",
    },
    {
      id: "y3",
      niveau: 1,
      notions: ["simple", "ramifiee"],
      type: "qcm",
      question: "Que dit principalement la théorie des types à propos de « $R$ tombe sous $R$ » ?",
      options: [
        { t: "Que c'est faux.", pourquoi: "Ni faux ni vrai : l'expression n'est pas du tout bien formée dans la théorie des types." },
        { t: "Que ce n'est pas une expression bien formée : une propriété ne s'applique qu'à des objets d'un type inférieur.", juste: true, pourquoi: "C'est le cœur de la théorie : la définition de la propriété paradoxale n'est plus une formule, donc le paradoxe ne se pose pas." },
        { t: "Que c'est vrai.", pourquoi: "Ce ne serait pas moins paradoxal." },
      ],
    },
    {
      id: "y4",
      niveau: 2,
      notions: ["russell", "simple"],
      type: "vraifaux",
      affirmation: "Dans le langage du second ordre de ce cours, *∀X X(X)* est une formule bien formée.",
      juste: false,
      pourquoi: "Les arguments d'une variable de prédicat sont des **termes** (des individus), jamais des prédicats. Cette restriction est précisément la théorie des types en miniature : une propriété d'individus ne s'applique pas à une propriété.",
    },
    {
      id: "y5",
      niveau: 2,
      notions: ["ramifiee"],
      type: "qcm",
      question: "Quand paraissent les *Principia Mathematica* ?",
      options: [
        { t: "En 1879.", pourquoi: "C'est la date de la *Begriffsschrift* de Frege." },
        { t: "De 1910 à 1913 (trois volumes).", juste: true, pourquoi: "Le premier volume paraît en 1910, le deuxième en 1912, le troisième en 1913." },
        { t: "En 1940.", pourquoi: "C'est la date de la formulation de Church des types simples." },
      ],
    },
    {
      id: "y6",
      niveau: 2,
      notions: ["simple"],
      type: "qcm",
      question: "Dans les types simples de Church, quel est le type d'une propriété d'individus ?",
      options: [
        { t: "ι", pourquoi: "Le type ι est celui des individus eux-mêmes." },
        { t: "ι → o", juste: true, pourquoi: "On lui donne un individu, elle rend une valeur de vérité." },
        { t: "o → ι", pourquoi: "Ce serait une fonction qui prend une valeur de vérité et rend un individu." },
      ],
    },
    {
      id: "y7",
      niveau: 2,
      notions: ["russell"],
      type: "modele",
      structure: { domaine: ["1", "2"], predicats: { R: [["1", "1"], ["2", "2"]] } },
      formule: "∃X(∃x X(x) ∧ ∀x(X(x) ↔ ¬R(x, x)))",
      consigne: "Existe-t-il une partie **non vide** du domaine formée exactement des éléments qui ne sont pas reliés à eux-mêmes ?",
      explication: "Non : ici chaque élément est relié à lui-même, donc la seule partie qui convient est la partie vide, qui n'est pas non vide. La partie « des éléments non réflexifs » existe toujours, mais elle peut être vide.",
    },
    {
      id: "sy42",
      niveau: 2,
      notions: [
        "fleche-types"
      ],
      type: "qcm",
      question: "Que désigne l'écriture *ι → o* dans la théorie des types simples ?",
      options: [
        {
          t: "Le type des propriétés d'individus : on leur donne un individu, elles rendent une valeur de vérité.",
          juste: true,
          pourquoi: "*ι* est le type des individus, *o* celui des valeurs de vérité ; la flèche forme le type des fonctions de l'un dans l'autre."
        },
        {
          t: "Une implication entre la formule *ι* et la formule *o*.",
          pourquoi: "*ι* et *o* sont des types, non des formules : la flèche n'est pas ici le connecteur."
        },
        {
          t: "La fonction qui à l'individu *ι* associe l'individu *o*.",
          pourquoi: "*ι* et *o* ne sont pas des individus ; ce sont des types. Une fonction particulière se décrirait avec ↦."
        },
        {
          t: "Une formule vraie dans toute structure.",
          pourquoi: "Ce n'est pas une formule : elle n'est ni vraie ni fausse."
        }
      ]
    },
    {
      id: "y6a",
      niveau: 2,
      notions: ["axiome-infini"],
      type: "vraifaux",
      affirmation: "L'axiome de l'infini des *Principia* est une tautologie.",
      juste: false,
      pourquoi: "Il affirme l'existence d'une infinité d'individus : c'est une hypothèse d'existence, non une vérité de pure forme logique. Les *Principia* le posent comme hypothèse des théorèmes qui en ont besoin.",
    },
    {
      id: "y6b",
      niveau: 2,
      notions: ["axiome-infini", "principia"],
      type: "qcm",
      question: "Pourquoi Russell ajoute-t-il un axiome de l'infini ?",
      options: [
        { t: "Pour garantir assez d'individus : sans lui, rien n'assure que les entiers soient distincts ni que tout nombre ait un successeur.", juste: true, pourquoi: "L'arithmétique des *Principia* a besoin d'une infinité d'objets." },
        { t: "Pour affirmer qu'un ensemble inductif existe, comme dans Zermelo-Fraenkel.", pourquoi: "C'est l'axiome de ZF, qui est différent : celui de Russell porte sur les individus." },
        { t: "Pour supprimer la contradiction de Russell.", pourquoi: "Ce rôle revient à la hiérarchie des types, non à l'axiome de l'infini." },
      ],
    },
    {
      id: "y6c",
      niveau: 2,
      notions: ["principia"],
      type: "qcm",
      question: "Laquelle de ces affirmations sur les *Principia Mathematica* est exacte ?",
      options: [
        { t: "Trois volumes (1910-1913), une théorie des types ramifiée, des axiomes d'infini, de réductibilité et de choix.", juste: true, pourquoi: "C'est le contenu de l'œuvre." },
        { t: "Un seul volume de 1903, qui contient la preuve de $1 + 1 = 2$ dès la première page.", pourquoi: "1903 est la date des *Principles*, et la preuve de $1 + 1 = 2$ n'arrive que très tard (volume I, *54.43)." },
        { t: "Un traité de syllogistique, sans symbolisme.", pourquoi: "L'œuvre est au contraire un système symbolique." },
      ],
    },
    {
      id: "y8",
      niveau: 3,
      notions: ["russell", "ramifiee"],
      type: "modele",
      structure: { domaine: ["1", "2", "3"], predicats: { R: [["1", "1"], ["2", "3"]] } },
      formule: "∃X∀x(X(x) ↔ ¬R(x, x))",
      consigne: "Existe-t-il une **propriété** (une partie du domaine) qui s'applique exactement aux éléments qui ne sont pas reliés à eux-mêmes ?",
      explication: "Oui : c'est la partie {2, 3}. Aucun paradoxe, puisque cette partie n'est pas un individu du domaine.",
    },
    {
      id: "y9",
      niveau: 3,
      notions: ["russell"],
      type: "formaliser",
      phrase: "Il existe une propriété que possèdent exactement les individus qui ne s'aiment pas eux-mêmes.",
      dictionnaire: { Aime: "x aime y" },
      attendue: "∃X∀x(X(x) ↔ ¬Aime(x, x))",
    },
    {
      id: "y10",
      niveau: 3,
      notions: ["ramifiee"],
      type: "vraifaux",
      affirmation: "La théorie ramifiée des types ajoute, aux types, une notion d'**ordre** qui interdit les définitions imprédicatives.",
      juste: true,
      pourquoi: "Une propriété d'ordre $n$ ne peut être définie qu'en quantifiant sur des propriétés d'ordre inférieur : c'est le principe du cercle vicieux. Les types seuls (simples) ne l'interdisent pas.",
    },
    {
      id: "y11",
      niveau: 3,
      notions: ["ramifiee", "simple"],
      type: "qcm",
      question: "Pourquoi Russell a-t-il ajouté l'axiome de réductibilité ?",
      options: [
        { t: "Pour sauver l'analyse réelle, que la ramification rendait impossible (la borne supérieure est impredicative).", juste: true, pourquoi: "Sans lui, on ne peut pas énoncer la plupart des théorèmes sur les parties de réels. Mais l'axiome fut contesté, notamment par Ramsey." },
        { t: "Pour démontrer le paradoxe du menteur.", pourquoi: "C'est le contraire : la ramification vise à bloquer les paradoxes sémantiques." },
        { t: "Pour rendre la théorie complète.", pourquoi: "La complétude n'est pas l'enjeu : la théorie des types ne décide pas de tout." },
      ],
    },
    {
      id: "y12",
      niveau: 3,
      notions: ["simple"],
      type: "nombre",
      question: "Combien de flèches contient le type *((ι → o) → o) → o* ?",
      reponse: 3,
      pourquoi: "Il y a une flèche dans *ι → o*, une pour *(ι → o) → o*, et une pour le type complet : trois.",
    },
    {
      id: "y13",
      niveau: 3,
      notions: ["lambda"],
      type: "qcm",
      question: "À quoi se réduit *(λx. λy. x) a b* par β-réduction ?",
      options: [
        { t: "*a*", juste: true, pourquoi: "*(λx. λy. x) a* donne *λy. a* ; appliquée à *b*, cette fonction constante rend *a*." },
        { t: "*b*", pourquoi: "C'est le résultat de la fonction qui garde son *second* argument, *λx. λy. y*." },
        { t: "*a b*", pourquoi: "On ne combine pas les deux arguments : la fonction ignore le second." },
      ],
    },
    {
      id: "y14",
      niveau: 3,
      notions: ["typage"],
      type: "qcm",
      question: "Quel type a la fonction *λx. λy. x* ?",
      options: [
        { t: "*α → α*", pourquoi: "C'est le type de l'identité *λx. x*." },
        { t: "*α → β → α*", juste: true, pourquoi: "Elle prend un argument de type *α*, puis un argument de type *β* qu'elle ignore, et rend le premier : de type *α*." },
        { t: "*α → β → β*", pourquoi: "Ce serait le type de *λx. λy. y*." },
      ],
    },
    {
      id: "sy43",
      niveau: 3,
      notions: [
        "fleche-types"
      ],
      type: "vraifaux",
      affirmation: "Dans *ι → ι → o*, la flèche s'associe à droite : c'est le type *ι → (ι → o)* d'une relation binaire.",
      juste: true,
      pourquoi: "Comme pour l'implication (*p → q → r* se lit *p → (q → r)*), on groupe à droite. Une relation binaire prend un premier individu, puis un second, et rend une valeur de vérité."
    },
    {
      id: "y15",
      niveau: 4,
      notions: ["typage", "russell"],
      type: "vraifaux",
      affirmation: "Le terme *λx. x x* est typable dans le λ-calcul simplement typé.",
      juste: false,
      pourquoi: "Il faudrait que *x* ait à la fois un type *α* et un type *α → β*, ce qui est impossible. L'auto-application est interdite, comme dans la théorie des types de Russell.",
    },
    {
      id: "y16",
      niveau: 4,
      notions: ["lambda"],
      type: "nombre",
      question: "Combien de β-réductions faut-il pour réduire *(λx. x x)(λy. y)* en une forme normale ?",
      reponse: 2,
      pourquoi: "*(λx. x x)(λy. y)* → *(λy. y)(λy. y)* → *λy. y*.",
    },
    {
      id: "y17",
      niveau: 4,
      notions: ["typage"],
      type: "qcm",
      question: "Que dit le théorème de normalisation forte du λ-calcul simplement typé ?",
      options: [
        { t: "Toute suite de β-réductions d'un terme typable termine.", juste: true, pourquoi: "C'est le résultat de Tait (1967). Il explique que *Ω* n'est pas typable : sinon le calcul bouclerait." },
        { t: "Tout terme est typable.", pourquoi: "Faux : *λx. x x* ne l'est pas." },
        { t: "Deux termes qui ont le même type ont la même valeur.", pourquoi: "Le type dit à quelle classe de valeurs on appartient, pas laquelle." },
      ],
    },
    {
      id: "y18",
      niveau: 4,
      notions: ["ordre-sup", "simple"],
      type: "qcm",
      question: "Quel ordre de logique faut-il pour quantifier sur « les propriétés de propriétés d'individus », de type *(ι → o) → o* ?",
      options: [
        { t: "Le premier ordre.", pourquoi: "Le premier ordre ne quantifie que sur le type *ι*." },
        { t: "Le second ordre.", pourquoi: "Le second ordre quantifie sur les types *ι → o* et *ι → ι → o* : propriétés et relations d'individus." },
        { t: "Le troisième ordre.", juste: true, pourquoi: "On quantifie sur des objets dont les arguments sont eux-mêmes des propriétés d'individus : un cran de plus." },
      ],
    },
    {
      id: "y19",
      niveau: 4,
      notions: ["ordre-sup"],
      type: "vraifaux",
      affirmation: "En logique d'ordre supérieur, la compréhension est un théorème : toute formule $φ(x)$ définit une propriété par *λx. φ*.",
      juste: true,
      pourquoi: "L'abstraction fabrique la propriété, et la β-réduction montre que *(λx. φ) a* équivaut à $φ(a)$ : c'est exactement l'instance de compréhension. Aucun axiome supplémentaire n'est nécessaire.",
    },
    {
      id: "y20",
      niveau: 4,
      notions: ["ordre-sup", "ramifiee"],
      type: "vraifaux",
      affirmation: "La logique d'ordre supérieur, avec sa sémantique pleine, a un système de preuve effectif complet.",
      juste: false,
      pourquoi: "Elle contient le second ordre plein, déjà incomplet. Seule la sémantique de Henkin, qui n'est pas la sémantique pleine, donne un système complet.",
    },
    {
      id: "y21",
      niveau: 5,
      notions: ["ordre-sup", "curry-howard"],
      type: "qcm",
      question: "Que signifie la correspondance de Curry-Howard, en gros ?",
      options: [
        { t: "Les types sont des propositions et les termes des preuves ; la β-réduction est l'élimination des détours.", juste: true, pourquoi: "Le type *α → β* correspond à l'implication ; un terme de ce type est une preuve qui transforme toute preuve de *α* en preuve de *β*." },
        { t: "Les types sont des ensembles et les termes des éléments, sans rapport avec la logique.", pourquoi: "C'est l'intuition de départ pour les ensembles, pas la correspondance de Curry-Howard." },
        { t: "Le λ-calcul est une logique modale.", pourquoi: "Aucun rapport." },
      ],
    },
    {
      id: "y22",
      niveau: 5,
      notions: ["curry-howard", "typage"],
      type: "vraifaux",
      affirmation: "Le terme *λx. x* (de type *α → α*) correspond, par Curry-Howard, à une preuve de la tautologie *α → α*.",
      juste: true,
      pourquoi: "Il rend sa preuve de *α* telle quelle : c'est la preuve la plus simple de l'implication *α → α*. De même *λx. λy. x* est la preuve de *α → (β → α)*.",
    },
    {
      id: "y23",
      niveau: 5,
      notions: ["ordre-sup", "simple"],
      type: "vraifaux",
      affirmation: "Henkin a introduit sa sémantique en 1950 pour la théorie des types de Church (et non pour le second ordre seul).",
      juste: true,
      pourquoi: "Son article de 1950, *Completeness in the theory of types*, traite la théorie des types simples, dont le second ordre est un cas particulier.",
    },
    {
      id: "y27",
      niveau: 3,
      notions: ["lambda"],
      type: "qcm",
      question: "À quoi se réduit *(λx. λy. x) y*, en respectant la règle de la β-réduction ?",
      options: [
        { t: "*λz. y* : la fonction constante qui rend *y*.", juste: true, pourquoi: "On renomme d'abord la variable liée *y* en *z* (α-conversion), puis on remplace *x* par *y* : le *y* apporté reste libre." },
        { t: "*λy. y* : l'identité.", pourquoi: "C'est le résultat d'une substitution naïve : le *y* apporté est capturé par le *λy*, ce qui change le sens du terme." },
        { t: "*y* : le terme ne prend plus d'argument.", pourquoi: "Une seule β-réduction a lieu ; il reste une abstraction *λz. …*, qui attend encore un argument." },
      ],
    },
    {
      id: "y28",
      niveau: 3,
      notions: ["ramifiee"],
      type: "vraifaux",
      affirmation: "Dans la théorie ramifiée de Russell, l'« ordre » d'une propriété est la même chose que l'ordre d'une logique (second, troisième ordre…).",
      juste: false,
      pourquoi: "L'ordre d'une logique compte les niveaux d'objets quantifiés, qui correspondent aux **types** de Russell. L'ordre ramifié gradue autre chose, à l'intérieur d'un même type : les totalités employées pour définir une propriété.",
    },
    {
      id: "y25",
      niveau: 3,
      notions: ["dependants", "simple"],
      type: "vraifaux",
      affirmation: "Dans les types simples de Church, on peut former le type « liste de longueur n », qui dépend du nombre n.",
      juste: false,
      pourquoi: "Un type simple ne dépend jamais d'un terme : il se construit à partir de *ι* et de *o* par la seule flèche. Un type qui dépend d'un nombre est un **type dépendant** (Martin-Löf, calcul des constructions).",
    },
    {
      id: "y26",
      niveau: 4,
      notions: ["dependants", "curry-howard"],
      type: "qcm",
      question: "Dans la correspondance de Curry et Howard, à quoi correspond le type des fonctions qui, à chaque entier n, associent un objet d'un type B(n) qui dépend de n ?",
      options: [
        { t: "Au quantificateur universel : un tel objet est une preuve de « pour tout n, B(n) ».", juste: true, pourquoi: "À chaque n, la fonction fournit une preuve de B(n) : c'est la lecture constructive de $∀$, le produit dépendant." },
        { t: "Au quantificateur existentiel.", pourquoi: "Une preuve de « il existe n tel que B(n) » est un couple : un témoin n et une preuve de B(n). Une fonction qui traite chaque n correspond au quantificateur universel." },
        { t: "À la conjonction de deux propositions.", pourquoi: "La conjonction correspond aux couples de type simple ; ici, le type du résultat change avec l'argument." },
      ],
    },
    {
      id: "y24",
      niveau: 5,
      notions: ["ramifiee", "russell"],
      type: "qcm",
      question: "Quelle différence y a-t-il entre la solution de Russell (théorie des types) et celle de Zermelo (1908) au paradoxe ?",
      options: [
        { t: "Russell hiérarchise les objets en types ; Zermelo garde un univers unique d'ensembles mais restreint la compréhension (séparation).", juste: true, pourquoi: "Chez Zermelo, on ne peut former *{x ∈ a : φ(x)}* qu'à l'intérieur d'un ensemble $a$ déjà donné : la collection de tous les ensembles qui ne se contiennent pas n'est pas un ensemble." },
        { t: "Russell supprime la logique ; Zermelo la garde.", pourquoi: "Aucun des deux ne supprime la logique." },
        { t: "Il n'y en a aucune.", pourquoi: "Les deux approches ont donné deux traditions distinctes (théorie des types et théorie des ensembles)." },
      ],
    },
  ],
};
