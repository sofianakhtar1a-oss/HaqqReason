import type { Chapitre } from "../types";

export const langage: Chapitre = {
  id: "langage",
  titre: "Le langage des propositions",
  resume: "Variables, connecteurs, formules bien formées, parenthèses, priorités, arbres, connecteur principal, notation polonaise.",
  notions: [
    { id: "atomes", nom: "Propositions atomiques, variables propositionnelles et constantes" },
    { id: "metavariables", nom: "Schémas et métavariables (φ, ψ, χ)" },
    { id: "alphabet", nom: "L'alphabet du langage" },
    { id: "fbf", nom: "Formules bien formées (définition inductive)" },
    { id: "sous-formules", nom: "Sous-formules" },
    { id: "principal", nom: "Connecteur principal" },
    { id: "arbre", nom: "Arbre d'une formule" },
    { id: "priorites", nom: "Priorités des connecteurs et associativité" },
    { id: "chaines", nom: "Parenthèses et chaînes interdites" },
    { id: "lecture-unique", nom: "Lecture unique" },
    { id: "induction", nom: "Induction structurelle : définir et prouver" },
    { id: "mesures", nom: "Degré, hauteur, nombre d'occurrences, nombre de parenthèses" },
    { id: "polonaise", nom: "Notation polonaise de Łukasiewicz" },
    { id: "polonaise-inverse", nom: "Notation polonaise inverse" },
    { id: "lire-connecteurs", nom: "Lire les huit connecteurs en français" },
    { id: "signes-ensembles", nom: "Signes d'ensembles : { }, ∅, ∈, ⊆, ∪" },
  ],
  sections: [
    {
      id: "atomes",
      titre: "Des phrases aux variables",
      blocs: [
        {
          b: "p",
          t: "La logique propositionnelle se donne un petit langage artificiel, sans ambiguïté, dans lequel on écrit des **formules**. Une formule se construit comme un jeu de briques : des briques de base, les propositions atomiques, et de la colle, les connecteurs (non, et, ou, si… alors…). Avant de coller quoi que ce soit, il faut savoir ce qu'est une brique.",
        },
        {
          b: "def",
          titre: "proposition atomique",
          t: [
            "Une **proposition atomique** est un énoncé que la logique propositionnelle ne décompose pas : on ne le découpe pas en énoncés plus petits reliés par un mot logique.",
            "« Il pleut », « Zayd est médecin », « 7 est un nombre premier » sont atomiques. « Il pleut et il fait froid » est **composée** : elle relie deux atomiques par « et ».",
          ],
        },
        {
          b: "piege",
          titre: "un « et » qui n'en est pas un",
          t: [
            "« Marie et Paul se sont rencontrés » ne se découpe pas en « Marie s'est rencontrée » et « Paul s'est rencontré » : le verbe exprime une relation entre eux deux. La phrase est atomique ; le « et » y relie des noms, pas des phrases.",
            "À l'inverse, « Marie et Paul sont médecins » se découpe bien : elle dit « Marie est médecin » **et** « Paul est médecin ». Pour savoir si un mot logique relie des phrases, essaie de reconstituer deux phrases complètes qui ont le même sens.",
          ],
        },
        {
          b: "p",
          t: "Le découpage dépend de ce qu'on veut voir. Pour la logique propositionnelle, « Tous les hommes sont mortels » est un bloc : on ne regarde pas à l'intérieur. C'est une limite assumée, que la logique des prédicats lèvera plus tard ; ici, on s'intéresse seulement aux liens entre phrases entières.",
        },
        {
          b: "def",
          titre: "variable propositionnelle",
          t: [
            "Une **variable propositionnelle** est une lettre — $p$, $q$, $r$, $s$, $t$, puis $p₁$, $p₂$… quand les lettres manquent — qui tient la place d'une proposition atomique. Les majuscules $P$, $Q$, $R$ sont aussi acceptées dans l'espace.",
            "Le lien entre lettres et phrases s'écrit dans un **dictionnaire** : $p$ = « il pleut », $q$ = « je prends mon parapluie ». La règle est stricte : **une même phrase reçoit toujours la même lettre, deux phrases différentes reçoivent deux lettres différentes**.",
          ],
        },
        {
          b: "ex",
          t: [
            "Avec le dictionnaire ci-dessus, « Il pleut et je prends mon parapluie » s'écrit $p ∧ q$, et « Il ne pleut pas » s'écrit $¬p$ : la même lettre $p$ sert aux deux phrases, la seconde étant la négation de la première. Le signe $∧$ se lit « et » et le signe $¬$ « non » ; la section suivante donne la liste de tous les signes, et le chapitre « Les connecteurs, un par un » les étudie un par un.",
          ],
        },
        {
          b: "p",
          t: "Une variable n'est ni vraie ni fausse « en soi » : elle prend sa valeur dans une *valuation*, qui choisit pour chaque lettre vrai ou faux (c'est l'objet du chapitre sur les tables de vérité). Écrire $p$, c'est écrire une lettre ; dire si elle est vraie, c'est déjà fixer un monde possible.",
        },
        {
          b: "def",
          titre: "constantes $⊤$ et $⊥$",
          t: "Le langage comporte deux formules atomiques particulières : $⊤$ (« le vrai »), toujours vraie, et $⊥$ (« le faux » ou « l'absurde »), toujours fausse. Ce ne sont pas des variables : aucune valuation ne peut changer leur valeur. Elles sont des formules ; V et F, eux, sont des valeurs de vérité.",
        },
        {
          b: "def",
          titre: "métavariable et schéma",
          t: [
            "Les lettres grecques $φ$, $ψ$, $χ$ ne sont pas des variables du langage : ce sont des **métavariables**, des lettres du métalangage qui désignent une formule *quelconque*. Une écriture qui en contient, comme $φ → (ψ → φ)$, est un **schéma** de formules.",
            "On obtient une **instance** du schéma en remplaçant chaque métavariable par une formule, la même formule à chaque endroit où elle apparaît.",
          ],
        },
        {
          b: "ex",
          t: [
            "Instances de $φ → (ψ → φ)$ : $p → (q → p)$ ; $(p ∧ q) → (¬r → (p ∧ q))$ ; $p → (p → p)$ (rien n'oblige à prendre des formules différentes).",
            "Ne sont pas des instances : $p → (q → r)$ (la dernière lettre devrait redonner la première) et $(p → q) → p$ (la forme n'est pas la même).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une proposition atomique est un énoncé qu'on ne découpe pas ; une variable en tient la place ; un dictionnaire dit laquelle.",
            "Même phrase, même lettre ; phrases différentes, lettres différentes.",
            "$⊤$ et $⊥$ sont des formules constantes ; $φ$, $ψ$, $χ$ sont des lettres du métalangage, pas du langage.",
          ],
        },
      ],
    },
    {
      id: "formules",
      titre: "L'alphabet et les formules bien formées",
      blocs: [
        {
          b: "def",
          titre: "alphabet",
          t: "L'**alphabet** du langage est l'ensemble des symboles qu'on a le droit d'écrire. Une suite finie de symboles de l'alphabet s'appelle un **mot** ; toute formule est un mot, mais presque aucun mot n'est une formule.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Variables", t: "$p$, $q$, $r$, $s$, $t$, $p₁$, $p₂$… (une infinité de lettres, pour ne jamais en manquer)." },
            { titre: "Constantes", t: "$⊤$ et $⊥$." },
            { titre: "Connecteurs", t: "Un connecteur à un argument (unaire) : $¬$. Sept connecteurs à deux arguments (binaires) : $∧$, $∨$, $→$, $↔$, $⊕$, $↑$, $↓$." },
            { titre: "Parenthèses", t: "( et ). Elles ne disent rien par elles-mêmes : elles servent à regrouper." },
          ],
        },
        {
          b: "p",
          t: "Chaque connecteur se lit en français ainsi (le sens exact, par table de vérité, est l'objet du chapitre suivant ; les signes qu'on risque de confondre avec eux y sont distingués) :"
        },
        {
          b: "cartes",
          items: [
            {
              titre: "$¬$ : « non »",
              t: "La **négation**. Le seul connecteur à un argument : $¬p$ se lit « non $p$ », « il est faux que $p$ »."
            },
            {
              titre: "$∧$ : « et »",
              t: "La **conjonction** : $p ∧ q$ se lit « $p$ et $q$ »."
            },
            {
              titre: "$∨$ : « ou »",
              t: "La **disjonction** (inclusive) : $p ∨ q$ se lit « $p$ ou $q$, ou les deux »."
            },
            {
              titre: "$→$ : « si… alors »",
              t: "L'**implication** : $p → q$ se lit « si $p$, alors $q$ »."
            },
            {
              titre: "$↔$ : « si et seulement si »",
              t: "Le **biconditionnel** : $p ↔ q$ se lit « $p$ si et seulement si $q$ » (en abrégé « $p$ ssi $q$ »)."
            },
            {
              titre: "$⊕$ : « ou bien… ou bien »",
              t: "Le **ou exclusif** : $p ⊕ q$ se lit « l'un ou l'autre, mais pas les deux »."
            },
            {
              titre: "$↑$ : « pas les deux »",
              t: "La **barre de Sheffer** (non-et) : $p ↑ q$ se lit « $p$ et $q$ ne sont pas vraies toutes deux »."
            },
            {
              titre: "$↓$ : « ni… ni »",
              t: "La **flèche de Peirce** (non-ou) : $p ↓ q$ se lit « ni $p$ ni $q$ »."
            }
          ]
        },
        {
          b: "def",
          titre: "formule bien formée",
          t: [
            "Les **formules** (on dit aussi *formules bien formées*, en abrégé fbf) sont définies par induction :",
            "(1) toute variable, $⊤$ et $⊥$ sont des formules — les formules **atomiques** ;",
            "(2) si $φ$ est une formule, alors $¬φ$ en est une ;",
            "(3) si $φ$ et $ψ$ sont des formules et si ∗ est l'un des sept connecteurs binaires, alors (φ ∗ ψ) est une formule ;",
            "(4) il n'y a pas d'autres formules : tout ce qui est formule s'obtient en appliquant (1), (2), (3) un nombre fini de fois.",
          ],
        },
        {
          b: "p",
          t: "La clause (4), dite **clause de clôture**, est ce qui rend la définition complète : l'ensemble des formules est le *plus petit* ensemble qui contient les atomes et qui est fermé par les clauses (2) et (3). Elle autorise les preuves par induction, qu'on verra plus bas.",
        },
        {
          b: "ex",
          titre: "une suite de formation",
          t: [
            "Pour montrer que $(p ∧ q) → ¬r$ est une formule, on la construit pas à pas : $p$, $q$, $r$ (clause 1) ; $p ∧ q$ (clause 3) ; $¬r$ (clause 2) ; enfin $(p ∧ q) → ¬r$ (clause 3). Chaque étape utilise seulement ce qui précède.",
          ],
        },
        {
          b: "ex",
          titre: "des mots qui ne sont pas des formules",
          t: [
            "« p ∧ » (il manque un second argument) ; « (p q) » (aucun connecteur) ; « p → → q » (deux connecteurs de suite) ; « $¬$ » (négation de rien) ; « ($p ∧ q$ » (parenthèse jamais fermée) ; « ∧ p q » (le connecteur est mal placé : on le met entre ses arguments).",
            "Sont en revanche des formules : $¬¬p$ (une négation peut porter sur une négation), $p ∧ p$ (rien n'oblige à prendre deux lettres différentes), $⊤ → ⊥$.",
          ],
        },
        {
          b: "rem",
          t: "À la rigueur de la définition, chaque connecteur binaire s'accompagne de parenthèses : on écrit $(p ∧ q) ∨ r$ et non $p ∧ q ∨ r$, et même $((p ∧ q) ∨ r)$ avec la parenthèse extérieure. C'est l'**écriture stricte**. Pour la lisibilité, on l'abrège par des conventions de priorité (section suivante) ; l'espace accepte l'écriture abrégée, et elle représente toujours une et une seule formule stricte.",
        },
        {
          b: "rem",
          t: "Il y a une infinité de formules, même avec une seule variable : $p$, $¬p$, $¬¬p$, $p ∧ p$, $p ∧ ¬p$… Chacune est finie. L'ensemble des formules est infini, mais dénombrable. Le langage étudié ici garde tous les connecteurs comme primitifs ; d'autres manuels n'en gardent que deux ($¬$ et $→$, par exemple) et définissent les autres comme abréviations. On y reviendra à propos des systèmes complets de connecteurs.",
        },
        {
          b: "retenir",
          t: [
            "Une formule est un mot construit en un nombre fini d'étapes par les clauses (1), (2), (3).",
            "En écriture stricte, un connecteur binaire est toujours entouré de ses deux arguments et de parenthèses.",
            "Un mot qui ne vient d'aucune suite de formation n'est pas une formule.",
          ],
        },
      ],
    },
    {
      id: "structure",
      titre: "Sous-formules, connecteur principal, arbre",
      blocs: [
        {
          b: "def",
          titre: "sous-formule",
          t: [
            "Les **sous-formules immédiates** de $¬φ$ sont $φ$ seule ; celles de (φ ∗ ψ) sont $φ$ et $ψ$ ; un atome n'en a pas.",
            "Les **sous-formules** d'une formule sont elle-même, ses sous-formules immédiates, les sous-formules de celles-ci, et ainsi de suite. Elles sont **propres** quand elles diffèrent de la formule.",
          ],
        },
        {
          b: "ex",
          t: [
            "Les sous-formules de $(p → q) ∧ ¬p$ sont : $p$, $q$, $p → q$, $¬p$ et la formule entière : cinq formules distinctes, bien que la lettre $p$ y figure deux fois. On distingue donc une sous-formule (un objet) de ses **occurrences** (les endroits où elle apparaît) : ici $p$ a deux occurrences, ce qui fait six occurrences de sous-formules.",
          ],
        },
        {
          b: "piege",
          titre: "un morceau de texte n'est pas toujours une sous-formule",
          t: "Dans $p ∧ q ∨ r$, le morceau « $q ∨ r$ » ressemble à une sous-formule, mais la formule se lit $(p ∧ q) ∨ r$ : ses sous-formules sont $p ∧ q$, $p$, $q$, $r$ et elle-même, pas $q ∨ r$. C'est la structure, et non l'ordre d'écriture, qui décide.",
        },
        {
          b: "def",
          titre: "connecteur principal",
          t: [
            "Le **connecteur principal** d'une formule non atomique est le connecteur de la dernière étape de sa construction : celui qu'on applique en dernier, qui enveloppe tout le reste. Une formule atomique n'a pas de connecteur principal.",
            "Il donne son nom à la formule : une formule de connecteur principal $→$ est une **implication**, de **antécédent** son premier argument et de **conséquent** son second ; de connecteur principal $∧$, une **conjonction** (aux **conjoints**) ; de $∨$, une **disjonction** (aux **disjoints**) ; de $¬$, une **négation**.",
          ],
        },
        {
          b: "h",
          t: "Trouver le connecteur principal en pratique",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Repère les connecteurs qui sont hors de toute parenthèse (à « profondeur zéro »). Si la formule entière est entourée de parenthèses, enlève-les d'abord.",
            "S'il y a des connecteurs binaires à ce niveau, le principal est celui de plus **faible priorité**. À priorité égale, c'est le **dernier** pour un connecteur qui s'associe à gauche ($∧$, $∨$, $⊕$), le **premier** pour $→$, qui s'associe à droite.",
            "S'il n'y a aucun connecteur binaire à ce niveau, la formule commence par $¬$, et c'est lui le principal.",
          ],
        },
        {
          b: "ex",
          t: [
            "Dans $¬p ∧ q$, la négation ne porte que sur $p$ : le connecteur principal est $∧$. Dans $¬(p ∧ q)$, la parenthèse cache le $∧$ : le principal est $¬$.",
            "Dans $p → q → r$, lue $p → (q → r)$, le principal est le premier $→$ ; dans $p ∧ q ∧ r$, lue $(p ∧ q) ∧ r$, c'est le second $∧$.",
          ],
        },
        {
          b: "def",
          titre: "arbre d'une formule",
          t: "L'**arbre** d'une formule la dessine comme elle est construite : sa **racine** est le connecteur principal ; chaque connecteur est un nœud qui a un fils (pour $¬$) ou deux fils (pour un connecteur binaire), qui sont ses sous-formules immédiates ; les **feuilles** sont les atomes. Chaque nœud est l'occurrence d'une sous-formule, avec tout ce qui pend en dessous.",
        },
        {
          b: "p",
          t: "Voici l'arbre de $(p → q) ∧ ¬(r ∨ s)$. La racine est $∧$ ; à gauche le sous-arbre de $p → q$, à droite celui de $¬(r ∨ s)$.",
        },
        { b: "arbre", f: "(p → q) ∧ ¬(r ∨ s)" },
        {
          b: "p",
          t: "L'arbre met à nu ce que l'écriture en ligne cache. Voici celui de $p → q → r$ : l'implication qui s'associe à droite pend à droite, ce qui est la seule façon de la lire.",
        },
        { b: "arbre", f: "p → q → r" },
        {
          b: "p",
          t: "Et celui de $¬(p ∧ q) ↔ (¬p ∨ ¬q)$, où la racine est un biconditionnel entre deux sous-arbres de formes différentes :",
        },
        { b: "arbre", f: "¬(p ∧ q) ↔ (¬p ∨ ¬q)" },
        {
          b: "retenir",
          t: [
            "Connecteur principal = racine de l'arbre = dernière étape de la construction.",
            "Sous-formules = sous-arbres ; une sous-formule peut avoir plusieurs occurrences.",
            "Pour lire une formule, dessine d'abord son arbre : il n'a qu'une forme.",
          ],
        },
      ],
    },
    {
      id: "priorites",
      titre: "Priorités, associativité et parenthèses",
      blocs: [
        {
          b: "p",
          t: "L'écriture stricte est exacte mais lourde : $((p ∧ q) → (¬r ∨ s))$. Pour alléger, on convient d'un ordre de liaison entre connecteurs, comme en arithmétique où a + b × c se lit a + (b × c). Voici les conventions de l'espace, du connecteur qui lie le plus fort au plus faible.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "$¬$ : la négation lie le plus fort ; elle ne porte que sur ce qui la suit immédiatement.",
            "$∧$ et $↑$.",
            "$∨$, $⊕$ et $↓$.",
            "$→$.",
            "$↔$ : le biconditionnel lie le plus faible.",
          ],
        },
        {
          b: "ex",
          t: [
            "$p ∨ q ∧ r$ se lit $p ∨ (q ∧ r)$ ; $p ∧ q → r$ se lit $(p ∧ q) → r$ ; $p → q ↔ r$ se lit $(p → q) ↔ r$ ; $¬p ∧ q$ se lit $(¬p) ∧ q$ et non $¬(p ∧ q)$.",
            "Un exemple plus long : $¬p ∨ q ∧ r → s ↔ t$ se lit $((¬p ∨ (q ∧ r)) → s) ↔ t$. On parenthèse dans l'ordre : d'abord $¬p$, puis $q ∧ r$, puis le $∨$, puis le $→$, puis le $↔$.",
          ],
        },
        { b: "arbre", f: "¬p ∨ q ∧ r → s ↔ t" },
        {
          b: "def",
          titre: "associativité",
          t: [
            "Quand le même connecteur (ou deux connecteurs de même priorité) se suit sans parenthèses, une règle d'**associativité** dit comment grouper.",
            "$∧$, $∨$ et $⊕$ s'associent **à gauche** : $p ∧ q ∧ r$ se lit $(p ∧ q) ∧ r$. Ce choix est sans conséquence sur le sens, car ces trois connecteurs sont associatifs (les deux groupements ont la même table), mais il fixe l'arbre.",
            "$→$ s'associe **à droite** : $p → q → r$ se lit $p → (q → r)$. Ici le choix change le sens.",
          ],
        },
        {
          b: "table",
          f: ["p → q → r", "(p → q) → r"],
          colonnes: "finales",
          legende: "Les deux groupements de trois lettres autour de $→$. Les colonnes diffèrent aux lignes 6 et 8 : $p → q → r$ n'est pas $(p → q) → r$.",
        },
        {
          b: "piege",
          titre: "« $p → q → r$ » n'est pas une chaîne de raisonnement",
          t: "On est tenté de lire $p → q → r$ comme « de $p$ on passe à $q$, de $q$ à $r$ », ce qui voudrait dire $(p → q) ∧ (q → r)$. Ce n'est pas du tout cela : la formule dit « si $p$, alors (si $q$, alors $r$) ». Pour une chaîne, écris la conjonction explicitement.",
        },
        {
          b: "def",
          titre: "chaînes interdites",
          t: [
            "Dans l'espace, deux situations demandent des parenthèses, parce qu'aucune lecture n'est universellement admise :",
            "(a) enchaîner deux fois $↔$, $↑$ ou $↓$ : p ↔ q ↔ r, p ↑ q ↑ r et p ↓ q ↓ r sont refusées ;",
            "(b) mélanger deux connecteurs de même priorité : $p ∧ q$ avec $↑$ (niveau 2), ou $∨$, $⊕$, $↓$ entre eux (niveau 3) — p ∨ q ⊕ r est refusée.",
            "Les chaînes de $∧$, de $∨$, de $⊕$ et de $→$ restent permises, et deux connecteurs de niveaux différents ne posent aucun problème : $p ↑ q ∨ r$ se lit $(p ↑ q) ∨ r$.",
          ],
        },
        {
          b: "rem",
          t: "Pourquoi refuser p ↔ q ↔ r alors que $↔$ est associatif ? Parce que le lecteur y voit presque toujours « $p$, $q$ et $r$ sont équivalents », ce qui se dit $(p ↔ q) ∧ (q ↔ r)$ ; or $(p ↔ q) ↔ r$ est vrai dans d'autres cas (quand le nombre de lettres fausses est pair). Quant à $↑$ et $↓$, ils ne sont pas associatifs du tout : les deux groupements diffèrent. Exiger les parenthèses supprime le piège.",
        },
        {
          b: "piege",
          titre: "d'un manuel à l'autre",
          t: "Ces conventions sont les plus répandues, mais pas universelles : certains manuels mettent $∧$ et $∨$ au même niveau et exigent des parenthèses, d'autres lisent $→$ de gauche à droite, et les *Principia Mathematica* de Whitehead et Russell remplaçaient les parenthèses par des points. Un exercice venu d'ailleurs peut donc se lire autrement. Dans tout cet espace, ce sont les règles de cette section qui valent ; en cas de doute, ajoute des parenthèses : elles sont toujours permises.",
        },
        {
          b: "retenir",
          t: [
            "Priorités, du plus fort au plus faible : $¬$ ; $∧$ $↑$ ; $∨$ $⊕$ $↓$ ; $→$ ; $↔$.",
            "$∧$, $∨$, $⊕$ à gauche ; $→$ à droite ; $↔$, $↑$, $↓$ ne s'enchaînent pas.",
            "On ne mélange pas deux connecteurs de même niveau sans parenthèses.",
          ],
        },
      ],
    },
    {
      id: "unicite",
      titre: "Une seule lecture",
      blocs: [
        {
          b: "p",
          t: "Une formule doit avoir **un seul sens**. Si $p ∨ q ∧ r$ pouvait se lire de deux façons, on ne saurait pas calculer sa valeur. Il faut donc s'assurer que la définition inductive ne produit jamais deux constructions différentes pour la même suite de symboles. C'est le théorème de lecture unique.",
        },
        {
          b: "thm",
          nom: "Lemme de l'équilibre",
          t: "Dans l'écriture stricte : (a) toute formule contient autant de parenthèses ouvrantes que de fermantes ; (b) tout segment initial propre et non vide d'une formule est ou bien formé seulement de négations, ou bien contient strictement plus de parenthèses ouvrantes que de fermantes. En particulier, aucun segment initial propre d'une formule n'est une formule.",
          preuve: [
            "Par induction sur la formule. Un atome n'a pas de segment initial propre non vide ; il a zéro parenthèse : (a) et (b) sont vrais.",
            "Soit $¬φ$. Ses parenthèses sont celles de $φ$ : (a) passe. Un segment initial propre non vide est « $¬$ » seul, ou « $¬$ » suivi d'un segment initial propre non vide de $φ$ (le segment « $¬φ$ » entier n'est pas propre). Dans le premier cas il n'a que des négations ; dans le second, ou bien le segment de $φ$ n'a que des négations (donc le tout aussi), ou bien il a plus d'ouvrantes que de fermantes d'après l'hypothèse d'induction.",
            "Soit (φ ∗ ψ). Elle a une ouvrante et une fermante de plus que $φ$ et $ψ$ ensemble : (a) passe. Un segment initial propre non vide est de la forme « ( », « (α » avec α segment initial de $φ$, « ($φ$ », « (φ ∗ », « (φ ∗ β » avec β segment initial de $ψ$, ou « (φ ∗ ψ » (on exclut la formule entière). Dans chaque cas on compte une ouvrante de plus que de fermantes, plus le déséquilibre de α ou β, qui est positif ou nul d'après l'hypothèse d'induction (une formule ou un segment fait de négations seules a un déséquilibre nul). Le total est strictement positif : (b) passe.",
            "Enfin une formule a un équilibre nul ; un segment initial propre non vide ne contenant que des négations n'est pas une formule ; un autre a un équilibre strictement positif : aucun n'est une formule.",
          ],
        },
        {
          b: "thm",
          nom: "Lecture unique",
          t: "Toute formule non atomique, en écriture stricte, est de l'une des formes $¬φ$ ou (φ ∗ ψ), et dans ce cas $φ$, $ψ$ et le connecteur sont uniquement déterminés.",
          preuve: [
            "La première forme commence par $¬$, la seconde par une parenthèse : une formule ne peut être des deux. Pour $¬φ$, la formule $φ$ est ce qui reste après le $¬$ : elle est déterminée.",
            "Supposons (φ ∗ ψ) = (φ′ ∗′ ψ′). Les mots φ et φ′ commencent au même endroit, donc l'un est un segment initial de l'autre. Mais ce sont deux formules : d'après le lemme, aucun segment initial propre d'une formule n'est une formule, donc φ = φ′. Le symbole suivant donne ∗ = ∗′, et le reste donne ψ = ψ′.",
          ],
        },
        {
          b: "p",
          t: "Trois conséquences en découlent. Le connecteur principal est bien défini. L'arbre de la formule est unique. Et surtout, on peut **définir des fonctions** sur les formules en disant seulement ce qu'elles font sur les atomes, sur $¬φ$ et sur (φ ∗ ψ) : comme chaque formule se lit d'une seule façon, la fonction est bien définie. C'est ce qui rendra possible la définition de la valeur de vérité d'une formule.",
        },
        {
          b: "piege",
          titre: "le lemme ne vaut que pour l'écriture stricte",
          t: "Dans l'écriture abrégée, $p ∧ q$ *est* un segment initial de $p ∧ q ∨ r$, et c'est bien une formule. Le lemme n'est pas faux : il parle de l'écriture stricte, où l'on aurait $((p ∧ q) ∨ r)$ et où le segment « ($(p ∧ q)$ » n'est pas une formule. Les conventions de priorité sont une façon de retrouver, sans parenthèses, la seule écriture stricte voulue ; elles ne font pas apparaître de seconde lecture.",
        },
        {
          b: "rem",
          t: "Avec un connecteur binaire écrit *entre* ses arguments, les parenthèses sont indispensables : sans elles, $p ∨ q ∧ r$ aurait deux arbres. Avec le connecteur écrit *avant* ou *après* ses arguments (notations polonaises, plus bas), elles deviennent inutiles : la place du connecteur suffit.",
        },
      ],
    },
    {
      id: "induction",
      titre: "Induction structurelle : définir et prouver",
      blocs: [
        {
          b: "p",
          t: "Comme toute formule s'obtient en un nombre fini d'étapes à partir des atomes, et se lit d'une seule façon, on peut raisonner sur toutes les formules à la fois en suivant leur construction. C'est l'analogue, pour les formules, de la récurrence sur les entiers.",
        },
        {
          b: "thm",
          nom: "Principe d'induction structurelle",
          t: "Soit P une propriété des formules. Si (base) P est vraie de chaque variable, de $⊤$ et de $⊥$, et si (étapes) pour toutes formules $φ$ et $ψ$ : P($φ$) entraîne P($¬φ$), et P($φ$) avec P($ψ$) entraîne P((φ ∗ ψ)) pour chacun des sept connecteurs binaires ∗, alors P est vraie de **toutes** les formules.",
          preuve: "L'ensemble des formules qui ont la propriété P contient les atomes (base) et est fermé par $¬$ et par chaque connecteur binaire (étapes). Or l'ensemble des formules est le plus petit ensemble ayant ces deux propriétés (clause de clôture) : il est donc contenu dans celui des formules qui ont P.",
        },
        {
          b: "def",
          titre: "définition par récursion",
          t: "Pour **définir** une fonction f sur les formules, il suffit de dire sa valeur sur les atomes, puis, pour chaque connecteur, comment obtenir f($¬φ$) à partir de f($φ$) et f((φ ∗ ψ)) à partir de f($φ$) et f($ψ$). La lecture unique garantit qu'il y a exactement une telle fonction.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "{a, b} et ∅",
              t: "Les accolades enferment les éléments d'un **ensemble** : {$p$, $q$} est l'ensemble qui contient $p$ et $q$. Le signe ∅ note l'ensemble vide, sans aucun élément."
            },
            {
              titre: "x ∈ A",
              t: "« $x$ appartient à $A$ » : $x$ est un élément de $A$. Sa négation s'écrit ∉. Ne le confonds pas avec l'inclusion : p ∈ {p, q} est vrai, mais {p} ∈ {p, q} est faux."
            },
            {
              titre: "A ⊆ B",
              t: "« $A$ est incluse dans $B$ » : tout élément de $A$ est dans $B$. Le signe ⊂ s'emploie chez certains auteurs dans le même sens, chez d'autres pour l'inclusion stricte (alors ⊆ admet l'égalité, ⊊ ou ⊂ non) : lis la préface du livre. Dans ce cours, ⊆ admet l'égalité."
            },
            {
              titre: "A ∪ B",
              t: "La **réunion** de $A$ et de $B$ : les éléments qui sont dans l'un, dans l'autre, ou dans les deux. Le signe ∪ ressemble à $∨$ comme ∩ (l'intersection, vue au chapitre « Fonctions de vérité ») ressemble à $∧$, et ce n'est pas un hasard ; mais ∪ s'écrit entre des ensembles, $∨$ entre des formules."
            }
          ]
        },
        {
          b: "p",
          t: "Voici les mesures de base, définies par récursion.",
        },
        {
          b: "liste",
          items: [
            "**Degré** d : d(atome) = 0 ; d($¬φ$) = 1 + d($φ$) ; d((φ ∗ ψ)) = 1 + d($φ$) + d($ψ$). C'est le nombre d'occurrences de connecteurs, $¬$ compris.",
            "**Hauteur** h : h(atome) = 0 ; h($¬φ$) = 1 + h($φ$) ; h((φ ∗ ψ)) = 1 + le plus grand de h($φ$) et h($ψ$). C'est la longueur du plus long chemin de la racine à une feuille.",
            "**Variables** Var : Var(variable) = elle seule ; Var($⊤$) = Var($⊥$) = ensemble vide ; Var($¬φ$) = Var($φ$) ; Var((φ ∗ ψ)) = Var($φ$) ∪ Var($ψ$).",
            "**Sous-formules** Sub : Sub(atome) = lui seul ; Sub($¬φ$) = {$¬φ$} ∪ Sub($φ$) ; Sub((φ ∗ ψ)) = {(φ ∗ ψ)} ∪ Sub($φ$) ∪ Sub($ψ$).",
          ],
        },
        {
          b: "ex",
          t: [
            "Pour $(p → q) ∧ ¬(r ∨ s)$ : le degré est 4 ($∧$, $→$, $¬$, $∨$) ; la hauteur est 3 (le chemin le plus long est $∧$, $¬$, $∨$, puis une feuille) ; Var = {$p$, $q$, $r$, $s$} ; il y a quatre feuilles et huit sous-formules.",
          ],
        },
        {
          b: "thm",
          nom: "Compter les parenthèses",
          t: "Dans l'écriture stricte, une formule qui contient b occurrences de connecteurs binaires a exactement b parenthèses ouvrantes et b fermantes, soit 2b parenthèses en tout.",
          preuve: [
            "Induction. Un atome n'a ni connecteur binaire ni parenthèse : b = 0 et 0 parenthèse. Pour $¬φ$, rien ne change par rapport à $φ$.",
            "Pour (φ ∗ ψ), si $φ$ a b₁ connecteurs binaires et $ψ$ en a b₂, la formule en a b₁ + b₂ + 1 ; ses parenthèses sont celles de $φ$ et de $ψ$ (2b₁ + 2b₂) plus la paire qu'on ajoute : 2(b₁ + b₂ + 1). Ouvrantes et fermantes se partagent à égalité.",
          ],
        },
        {
          b: "thm",
          nom: "Feuilles et connecteurs binaires",
          t: "Si une formule a a occurrences d'atomes (variables ou constantes) et b occurrences de connecteurs binaires, alors a = b + 1.",
          preuve: [
            "Induction. Un atome : a = 1, b = 0. Pour $¬φ$ : a et b sont ceux de $φ$, et l'égalité passe. Pour (φ ∗ ψ) : a = a₁ + a₂ = (b₁ + 1) + (b₂ + 1) par hypothèse d'induction, et b = b₁ + b₂ + 1 ; donc a = b + 1.",
          ],
        },
        {
          b: "p",
          t: "Ces deux résultats donnent des comptes utiles : si une formule a 7 occurrences de lettres, elle a 6 connecteurs binaires et donc 12 parenthèses en écriture stricte. Si elle a en outre u négations, son arbre compte 1 + 2b + u nœuds, car a + b + u = (b + 1) + b + u.",
        },
        {
          b: "thm",
          nom: "Encadrement du degré par la hauteur",
          t: "Pour toute formule, h($φ$) ≤ d($φ$) ≤ 2^h($φ$) − 1.",
          preuve: [
            "Induction. Un atome : 0 ≤ 0 ≤ 2⁰ − 1 = 0. Pour $¬φ$ : h = 1 + h($φ$) ≤ 1 + d($φ$) = d($¬φ$), et d($¬φ$) = 1 + d($φ$) ≤ 2^h($φ$) ≤ 2^(h($φ$)+1) − 1.",
            "Pour (φ ∗ ψ), notons m le plus grand de h($φ$) et h($ψ$). Alors h = 1 + m ≤ 1 + max(d($φ$), d($ψ$)) ≤ 1 + d($φ$) + d($ψ$) = d. Et d = 1 + d($φ$) + d($ψ$) ≤ 1 + (2^m − 1) + (2^m − 1) = 2^(m+1) − 1 = 2^h − 1.",
          ],
        },
        {
          b: "p",
          t: "Lisons le résultat : une formule de hauteur h ne peut pas contenir plus de 2^h − 1 connecteurs, et une formule à d connecteurs a une hauteur au moins égale à environ log₂(d + 1). Une formule « large » est donc peu profonde ; une formule « profonde » comme $¬¬¬¬p$ est étroite (hauteur 4, degré 4, et on atteint bien le minimum h = d).",
        },
        {
          b: "h",
          t: "Comment rédiger une preuve par induction structurelle",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Énoncer la propriété P précisément, pour une formule quelconque.",
            "Base : la vérifier pour une variable, pour $⊤$ et pour $⊥$.",
            "Étape pour $¬$ : supposer P($φ$) (l'**hypothèse d'induction**) et en tirer P($¬φ$).",
            "Étape pour un connecteur binaire ∗ : supposer P($φ$) et P($ψ$), en tirer P((φ ∗ ψ)). Si le raisonnement ne dépend pas du connecteur, le dire ; sinon, traiter chaque connecteur.",
            "Conclure : P est vraie pour toutes les formules.",
          ],
        },
        {
          b: "piege",
          titre: "les trois oublis classiques",
          t: "(1) Oublier un cas de base — $⊤$ et $⊥$ en font partie. (2) Oublier un connecteur dans l'étape — avec huit connecteurs primitifs, il y a huit étapes, qu'on regroupe seulement si l'argument est le même. (3) Supposer la propriété pour la formule qu'on étudie au lieu de la supposer pour ses sous-formules immédiates : c'est tourner en rond.",
        },
        {
          b: "rem",
          t: "L'induction structurelle équivaut à une récurrence forte sur le degré : P est vraie des formules de degré 0 (les atomes), et si elle est vraie de toutes les formules de degré inférieur à n, elle l'est des formules de degré n, car leurs sous-formules immédiates ont un degré strictement inférieur. La version structurelle est plus directe et c'est celle que les chapitres suivants emploient pour définir la valeur de vérité.",
        },
        {
          b: "retenir",
          t: [
            "Pour prouver : la base (tous les atomes) et une étape par connecteur.",
            "Pour définir : la valeur sur les atomes et la façon de recomposer, rendues sûres par la lecture unique.",
            "En écriture stricte : 2b parenthèses, a = b + 1, et h ≤ d ≤ 2^h − 1.",
          ],
        },
      ],
    },
    {
      id: "polonaise",
      titre: "Sans parenthèses : les notations polonaises",
      blocs: [
        {
          b: "histoire",
          titre: "Łukasiewicz et la notation sans parenthèses",
          t: [
            "Jan Łukasiewicz (1878-1956), logicien de l'école de Lwów-Varsovie, remarque vers 1924 qu'on peut se passer de parenthèses en écrivant chaque connecteur *avant* ses arguments. On l'appelle la **notation polonaise** (ou préfixe).",
            "Son but était de simplifier l'écriture des axiomes et des preuves. L'idée a connu une seconde vie en informatique, avec la notation inverse, bien adaptée au calcul sur une pile.",
          ],
        },
        {
          b: "def",
          titre: "notation polonaise (préfixe)",
          t: [
            "Chaque connecteur s'écrit par une **majuscule** placée avant ses arguments, les variables restant en **minuscules** pour qu'on ne les confonde pas : N pour $¬$, K pour $∧$, A pour $∨$, C pour $→$, E pour $↔$. Dans l'espace, on emploie aussi D pour $↑$, X pour $↓$ et J pour $⊕$ (conventions de la maison, qui ne sont pas universelles). Pour les retenir : N comme négation, K comme conjonction, A comme alternative, C comme conditionnel, E comme équivalence. Ces majuscules n'ont pas le même sens dans les autres logiques du site : K_a y est l'opérateur « l'agent a sait » (logique épistémique), P et F y sont « il a été » et « il sera » (logique temporelle), ou « permis » et « interdit » (logique déontique).",
            "La traduction est récursive : pol(variable) = la variable ; pol($¬φ$) = N pol($φ$) ; pol((φ ∗ ψ)) = la lettre de ∗, puis pol($φ$), puis pol($ψ$).",
          ],
        },
        {
          b: "ex",
          t: [
            "$(p ∧ q) → r$ devient CKpqr : on écrit d'abord le principal, C, puis la traduction de $p ∧ q$ (Kpq), puis celle de $r$. En revanche $p ∧ (q → r)$ devient KpCqr : la place des lettres suffit à dire le regroupement, sans parenthèses.",
            "$(p → q) ∧ (¬q → ¬p)$ devient KCpqCNqNp.",
          ],
        },
        {
          b: "p",
          t: "**Lire** une formule polonaise se fait de gauche à droite en comptant. On attribue un poids à chaque symbole : −1 à une variable (ou à $⊤$, $⊥$), 0 à N, +1 à un connecteur binaire. Un mot est une formule polonaise si et seulement si la somme de tous les poids vaut −1 et si chaque segment initial propre a une somme au moins égale à 0. Autrement dit, l'écriture « se ferme » exactement à la fin.",
        },
        {
          b: "ex",
          titre: "tester CKpqr",
          t: "Poids : C = +1, K = +1, $p$ = −1, $q$ = −1, $r$ = −1. Sommes successives : 1, 2, 1, 0, −1. Elles restent positives ou nulles jusqu'au dernier symbole, où l'on atteint −1 : c'est une formule. Pour « CKpq », les sommes sont 1, 2, 1, 0 : on n'atteint jamais −1, il manque un argument. Pour « Kpqr », la somme tombe à −1 après $q$ (le mot est « complet » après Kpq), mais il reste $r$ : c'est un mot de trop.",
        },
        {
          b: "p",
          t: "Le même raisonnement que pour le lemme de l'équilibre montre que cette notation a aussi la **lecture unique**, sans aucune parenthèse : le premier symbole indique combien d'arguments suivent, et chaque argument s'arrête là où le décompte se ferme.",
        },
        {
          b: "def",
          titre: "notation polonaise inverse (suffixe)",
          t: [
            "Dans la **notation polonaise inverse** (en anglais *reverse Polish notation*, RPN), le connecteur s'écrit **après** ses arguments : pol'(variable) = la variable ; pol'($¬φ$) = pol'($φ$) puis $¬$ ; pol'((φ ∗ ψ)) = pol'($φ$), pol'($ψ$), puis ∗. On garde ici les symboles $¬$ $∧$ $∨$ $→$ $↔$.",
            "Exemples : $(p ∧ q) → r$ s'écrit « p q ∧ r → » ; $¬(p ∨ q) ∧ r$ s'écrit « p q ∨ ¬ r ∧ ».",
          ],
        },
        {
          b: "p",
          t: "Son intérêt est le **calcul sur une pile**. On lit de gauche à droite : une variable est remplacée par sa valeur et empilée ; un $¬$ dépile une valeur et empile son contraire ; un connecteur binaire dépile deux valeurs (la première dépilée est l'argument de droite, la seconde celui de gauche), calcule, et empile le résultat. À la fin, il reste une seule valeur : celle de la formule. Aucune priorité, aucune parenthèse à gérer.",
        },
        {
          b: "ex",
          titre: "évaluer « p q ∧ r → » avec $p$ = V, $q$ = F, $r$ = V",
          t: [
            "On empile V ($p$) et F ($q$). Le $∧$ dépile F puis V, calcule V $∧$ F = F, empile F. On empile V ($r$). Le $→$ dépile V (conséquent) puis F (antécédent), calcule F $→$ V = V, empile V : la formule est vraie.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "$(p ∧ q) → r$", t: "Préfixe : CKpqr. Suffixe : p q ∧ r →." },
            { titre: "$p ∧ (q → r)$", t: "Préfixe : KpCqr. Suffixe : p q r → ∧." },
            { titre: "$¬(p ∨ q) ∧ r$", t: "Préfixe : KNApqr. Suffixe : p q ∨ ¬ r ∧." },
            { titre: "$p → q → r$", t: "Préfixe : CpCqr. Suffixe : p q r → →." },
            { titre: "$(p → q) → r$", t: "Préfixe : CCpqr. Suffixe : p q → r →." },
          ],
        },
        {
          b: "rem",
          t: "La notation préfixe, avec des parenthèses autour de chaque application, est celle du langage Lisp, et la suffixe celle des calculatrices HP et des langages Forth et PostScript. Pour convertir une expression ordinaire en notation suffixe, les compilateurs emploient depuis 1961 l'algorithme de la « gare de triage » de Dijkstra (*shunting-yard*), qui gère précisément les priorités et l'associativité vues plus haut.",
        },
        {
          b: "retenir",
          t: [
            "Préfixe : connecteur avant ses arguments (N, K, A, C, E ; D, X, J dans l'espace) ; suffixe : après.",
            "Sans parenthèses, mais avec lecture unique : pour le vérifier, compter −1 par variable, 0 pour N, +1 pour un connecteur binaire.",
            "La notation suffixe s'évalue à la pile : empiler les variables, dépiler un ou deux arguments par connecteur.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "a1",
      niveau: 1,
      notions: ["atomes"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces phrases sont atomiques, c'est-à-dire non décomposables par un mot logique reliant des phrases ?",
      options: [
        { t: "Le lait bout.", juste: true, pourquoi: "Aucun connecteur : c'est une phrase simple." },
        { t: "Le lait bout et le gaz est allumé.", pourquoi: "Le « et » relie deux phrases complètes : elle est composée." },
        { t: "Marie et Paul se sont rencontrés.", juste: true, pourquoi: "Le verbe exprime une relation entre eux deux ; on ne peut pas la découper en deux phrases. Le « et » relie des noms." },
        { t: "S'il fait beau, nous sortirons.", pourquoi: "« Si… alors » relie deux phrases : c'est une implication." },
      ],
    },
    {
      id: "a2",
      niveau: 1,
      notions: ["atomes"],
      type: "vraifaux",
      affirmation: "Deux phrases différentes d'un même texte peuvent recevoir la même lettre dans le dictionnaire.",
      juste: false,
      pourquoi: "La règle est stricte : une même phrase reçoit toujours la même lettre, et deux phrases différentes reçoivent deux lettres différentes. Sinon on perdrait la forme du raisonnement.",
    },
    {
      id: "a5",
      niveau: 1,
      notions: ["alphabet"],
      type: "qcm",
      question: "Lequel de ces symboles n'appartient pas à l'alphabet de la logique propositionnelle de l'espace ?",
      options: [
        { t: "$⊕$", pourquoi: "Le ou exclusif est l'un des sept connecteurs binaires." },
        { t: "$↑$", pourquoi: "La barre de Sheffer est l'un des sept connecteurs binaires." },
        { t: "∀", juste: true, pourquoi: "Le quantificateur universel appartient à la logique des prédicats, pas au langage propositionnel." },
        { t: "$⊥$", pourquoi: "Le faux est l'une des deux constantes." },
      ],
    },
    {
      id: "a6",
      niveau: 1,
      notions: ["alphabet", "fbf"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces mots sont des formules (en écriture abrégée) ?",
      options: [
        { t: "$p ∧ ¬q$", juste: true, pourquoi: "C'est la conjonction de $p$ et de $¬q$." },
        { t: "$¬¬p$", juste: true, pourquoi: "Une négation peut porter sur une négation." },
        { t: "p ∧", pourquoi: "Le connecteur $∧$ attend deux arguments : il manque le second." },
        { t: "(p q) → r", pourquoi: "« p q » ne contient aucun connecteur entre les deux lettres : ce n'est pas une formule." },
      ],
    },
    {
      id: "a13",
      niveau: 1,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "p ∧ q → r",
    },
    {
      id: "a36",
      niveau: 1,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "p ∧ q",
      sens: "vers",
    },
    {
      id: "a48",
      niveau: 1,
      notions: ["atomes", "alphabet"],
      type: "evaluer",
      formule: "⊤ ∧ ¬⊥",
      valuation: {},
      explication: "$⊤$ est toujours vraie et $⊥$ toujours fausse : aucune valuation ne change leur valeur. La formule est donc vraie.",
    },
    {
      id: "sy3",
      niveau: 1,
      notions: [
        "lire-connecteurs"
      ],
      type: "qcm",
      question: "Lequel de ces connecteurs se lit « si et seulement si » ?",
      options: [
        {
          t: "$↔$",
          juste: true,
          pourquoi: "Le biconditionnel : $p ↔ q$ est vrai quand $p$ et $q$ ont la même valeur."
        },
        {
          t: "$→$",
          pourquoi: "La flèche se lit « si… alors » : elle ne va que dans un sens."
        },
        {
          t: "$⊕$",
          pourquoi: "Le ou exclusif est vrai quand les valeurs sont **différentes** : c'est le contraire du biconditionnel."
        },
        {
          t: "$∨$",
          pourquoi: "Le « ou » : vrai dès que l'un au moins est vrai."
        }
      ]
    },
    {
      id: "a3",
      niveau: 2,
      notions: ["atomes", "fbf"],
      type: "formaliser",
      phrase: "Il pleut et je n'ai pas de parapluie.",
      dictionnaire: { p: "il pleut", q: "j'ai un parapluie" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "a4",
      niveau: 2,
      notions: ["atomes", "metavariables"],
      type: "vraifaux",
      affirmation: "La lettre $φ$ est une variable propositionnelle du langage, comme $p$ ou $q$.",
      juste: false,
      pourquoi: "$φ$ est une métavariable : une lettre du métalangage qui désigne une formule quelconque. Une écriture comme $φ → (ψ → φ)$ est un schéma, pas une formule du langage.",
    },
    {
      id: "a7",
      niveau: 2,
      notions: ["fbf"],
      type: "qcm",
      question: "Pourquoi « p → → q » n'est-il pas une formule ?",
      options: [
        { t: "Un connecteur binaire doit se trouver entre deux formules ; ici le premier $→$ n'a pas de second argument.", juste: true, pourquoi: "Après un $→$, la clause (3) demande une formule. Or « → q » n'en est pas une : il n'existe aucune suite de formation de ce mot." },
        { t: "Parce qu'on ne peut pas utiliser deux fois le même connecteur.", pourquoi: "On le peut : $p → (q → r)$ en utilise deux." },
        { t: "Parce qu'une formule ne peut pas commencer par une variable.", pourquoi: "Beaucoup de formules commencent par une variable, comme $p ∧ q$." },
      ],
    },
    {
      id: "a8",
      niveau: 2,
      notions: ["fbf"],
      type: "vraifaux",
      affirmation: "En n'utilisant que la variable $p$ et les connecteurs du langage, on ne peut écrire qu'un nombre fini de formules.",
      juste: false,
      pourquoi: "Il y en a une infinité : $p$, $¬p$, $¬¬p$, $¬¬¬p$… ou $p ∧ p$, $(p ∧ p) ∧ p$, etc. Chaque formule est finie, mais il n'y a pas de borne à leur taille.",
    },
    {
      id: "a10",
      niveau: 2,
      notions: ["sous-formules", "arbre"],
      type: "nombre",
      question: "Combien de sous-formules distinctes (la formule elle-même comprise) a $(p → q) ∧ (p → q)$ ?",
      reponse: 4,
      pourquoi: "Ce sont $p$, $q$, $p → q$ et la formule entière. Les deux occurrences de $p → q$ comptent pour une seule sous-formule.",
    },
    {
      id: "a11",
      niveau: 2,
      notions: ["sous-formules", "mesures"],
      type: "nombre",
      question: "Combien de sous-formules distinctes (la formule elle-même comprise) a $¬(p ∧ ¬q) → r$ ?",
      reponse: 7,
      pourquoi: "$p$, $q$, $r$, $¬q$, $p ∧ ¬q$, $¬(p ∧ ¬q)$ et la formule entière : sept formules distinctes.",
    },
    {
      id: "a14",
      niveau: 2,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "¬p ∧ q",
      explication: "La négation ne porte que sur $p$ : le connecteur principal est $∧$.",
    },
    {
      id: "a15",
      niveau: 2,
      notions: ["principal"],
      type: "principal",
      formule: "¬(p ∨ q)",
    },
    {
      id: "a19",
      niveau: 2,
      notions: ["arbre", "mesures"],
      type: "nombre",
      question: "Combien de feuilles (occurrences de lettres) a l'arbre de $(p → q) ∧ ¬(r ∨ s)$ ?",
      reponse: 4,
      pourquoi: "Les feuilles sont $p$, $q$, $r$ et $s$, chacune apparaissant une fois.",
    },
    {
      id: "a21",
      niveau: 2,
      notions: ["mesures"],
      type: "nombre",
      question: "Quel est le degré (nombre d'occurrences de connecteurs) de $¬(p ∧ ¬q) → r$ ?",
      reponse: 4,
      pourquoi: "Les connecteurs sont $¬$ (extérieur), $∧$, $¬$ (devant $q$) et $→$ : quatre.",
    },
    {
      id: "a22",
      niveau: 2,
      notions: ["priorites"],
      type: "qcm",
      question: "Comment se lit $p ∨ q ∧ r$ avec les conventions de l'espace ?",
      options: [
        { t: "$p ∨ (q ∧ r)$", juste: true, pourquoi: "$∧$ lie plus fort que $∨$ : on groupe $q ∧ r$ d'abord." },
        { t: "$(p ∨ q) ∧ r$", pourquoi: "Ce serait le cas si $∨$ liait plus fort que $∧$ ; ce n'est pas le cas." },
        { t: "Elle est refusée : il faut des parenthèses.", pourquoi: "$∧$ et $∨$ n'ont pas la même priorité : aucune ambiguïté, donc aucun refus." },
      ],
    },
    {
      id: "a23",
      niveau: 2,
      notions: ["priorites"],
      type: "qcm",
      question: "Comment se lit $¬p → q ∨ r$ ?",
      options: [
        { t: "$(¬p) → (q ∨ r)$", juste: true, pourquoi: "$¬$ lie le plus fort, $∨$ plus fort que $→$." },
        { t: "$¬(p → (q ∨ r))$", pourquoi: "La négation ne porte que sur ce qui la suit immédiatement, ici $p$." },
        { t: "$((¬p) → q) ∨ r$", pourquoi: "$∨$ lie plus fort que $→$ : $q ∨ r$ se groupe avant." },
      ],
    },
    {
      id: "a26",
      niveau: 2,
      notions: ["priorites", "chaines"],
      type: "evaluer",
      formule: "p → q → r",
      valuation: { p: false, q: false, r: false },
    },
    {
      id: "a27",
      niveau: 2,
      notions: ["chaines"],
      type: "vraifaux",
      affirmation: "L'espace accepte d'écrire p ↔ q ↔ r sans parenthèses.",
      juste: false,
      pourquoi: "$↔$ ne peut pas être enchaîné : on écrit $(p ↔ q) ↔ r$ ou $p ↔ (q ↔ r)$ pour dire ce qu'on veut, ou $(p ↔ q) ∧ (q ↔ r)$ pour dire que les trois sont équivalentes.",
    },
    {
      id: "a37",
      niveau: 2,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "¬p → q",
      sens: "vers",
    },
    {
      id: "a46",
      niveau: 2,
      notions: ["fbf", "alphabet"],
      type: "formaliser",
      phrase: "Si le ciel est dégagé ou si le vent tombe, la randonnée aura lieu.",
      dictionnaire: { p: "le ciel est dégagé", q: "le vent tombe", r: "la randonnée aura lieu" },
      attendue: "p ∨ q → r",
    },
    {
      id: "sy4",
      niveau: 2,
      notions: [
        "lire-connecteurs"
      ],
      type: "qcm",
      question: "Quel connecteur se lit « ni… ni… » ?",
      options: [
        {
          t: "$↓$",
          juste: true,
          pourquoi: "La flèche de Peirce : $p ↓ q$ est vraie seulement quand $p$ et $q$ sont toutes deux fausses."
        },
        {
          t: "$↑$",
          pourquoi: "La barre de Sheffer se lit « pas les deux » : elle est vraie dès que l'une des deux est fausse, ce qui est bien plus souvent."
        },
        {
          t: "$⊕$",
          pourquoi: "Le ou exclusif se lit « l'un ou l'autre, pas les deux »."
        },
        {
          t: "$∨$",
          pourquoi: "La disjonction est exactement la **négation** de « ni… ni »."
        }
      ]
    },
    {
      id: "sy5",
      niveau: 2,
      notions: [
        "signes-ensembles"
      ],
      type: "qcm",
      question: "Lequel de ces énoncés sur les ensembles est faux ?",
      options: [
        {
          t: "{p} ∈ {p, q}",
          juste: true,
          pourquoi: "L'ensemble {p} est une partie de {p, q}, pas l'un de ses éléments : les éléments de {p, q} sont p et q. On écrit {p} ⊆ {p, q}."
        },
        {
          t: "p ∈ {p, q}",
          pourquoi: "Vrai : $p$ est l'un des éléments."
        },
        {
          t: "{p} ⊆ {p, q}",
          pourquoi: "Vrai : tout élément de {p} est dans {p, q}."
        },
        {
          t: "∅ ⊆ {p, q}",
          pourquoi: "Vrai : l'ensemble vide est inclus dans tout ensemble, faute d'élément qui y échappe."
        }
      ]
    },
    {
      id: "a9",
      niveau: 3,
      notions: ["fbf", "sous-formules"],
      type: "vraifaux",
      affirmation: "$p ∧ p$ est une formule dont les deux sous-formules immédiates sont identiques.",
      juste: true,
      pourquoi: "Rien n'oblige à prendre des formules différentes : $p ∧ p$ vient de la clause (3) avec $φ$ = $ψ$ = $p$. Ses deux sous-formules immédiates sont la même formule $p$, en deux occurrences.",
    },
    {
      id: "a12",
      niveau: 3,
      notions: ["sous-formules", "priorites"],
      type: "qcm",
      question: "Laquelle de ces formules est une sous-formule de $p ∧ q ∨ r$ ?",
      options: [
        { t: "$p ∧ q$", juste: true, pourquoi: "La formule se lit $(p ∧ q) ∨ r$ : $p ∧ q$ en est une sous-formule immédiate." },
        { t: "$q ∨ r$", pourquoi: "Le texte « $q ∨ r$ » apparaît bien, mais la lecture est $(p ∧ q) ∨ r$ ; $q ∨ r$ n'est pas un sous-arbre." },
        { t: "$p ∧ r$", pourquoi: "Ce mot n'apparaît même pas dans la formule." },
      ],
    },
    {
      id: "a16",
      niveau: 3,
      notions: ["principal", "chaines"],
      type: "principal",
      formule: "p → q → r ∨ s",
      explication: "$→$ s'associe à droite : la formule se lit $p → (q → (r ∨ s))$. Le principal est le premier $→$.",
    },
    {
      id: "a17",
      niveau: 3,
      notions: ["principal", "arbre"],
      type: "principal",
      formule: "(p ↔ q) ↔ (¬p ↔ ¬q)",
    },
    {
      id: "a20",
      niveau: 3,
      notions: ["arbre", "mesures"],
      type: "nombre",
      question: "Quelle est la hauteur de $(p → q) ∧ ¬(r ∨ s)$ ? (Un atome a la hauteur 0.)",
      reponse: 3,
      pourquoi: "Le plus long chemin va de $∧$ à $¬$, puis $∨$, puis une feuille ($r$ ou $s$) : trois arêtes. La branche $p → q$ est plus courte (deux arêtes).",
    },
    {
      id: "a24",
      niveau: 3,
      notions: ["priorites", "chaines"],
      type: "equivalence",
      a: "p → q → r",
      b: "(p → q) → r",
    },
    {
      id: "a25",
      niveau: 3,
      notions: ["priorites"],
      type: "equivalence",
      a: "p ∨ q ∧ r",
      b: "(p ∨ q) ∧ r",
    },
    {
      id: "a28",
      niveau: 3,
      notions: ["chaines", "priorites"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces écritures sont acceptées telles quelles ?",
      options: [
        { t: "$p ∧ q ∧ r$", juste: true, pourquoi: "$∧$ s'associe à gauche : $(p ∧ q) ∧ r$." },
        { t: "$p → q → r$", juste: true, pourquoi: "$→$ s'associe à droite : $p → (q → r)$." },
        { t: "p ∨ q ⊕ r", pourquoi: "$∨$ et $⊕$ ont la même priorité et ne se mélangent pas sans parenthèses." },
        { t: "p ↑ q ↑ r", pourquoi: "$↑$ ne s'enchaîne pas : les deux groupements n'ont pas la même table." },
        { t: "$p ↑ q ∨ r$", juste: true, pourquoi: "$↑$ (niveau 2) lie plus fort que $∨$ (niveau 3) : $(p ↑ q) ∨ r$." },
      ],
    },
    {
      id: "a29",
      niveau: 3,
      notions: ["chaines"],
      type: "vraifaux",
      affirmation: "p ∧ q ↑ r est refusée parce que $∧$ et $↑$ ont la même priorité sans être le même connecteur.",
      juste: true,
      pourquoi: "$∧$ et $↑$ sont tous deux au niveau 2. Les mélanger sans parenthèses laisserait le lecteur choisir entre $(p ∧ q) ↑ r$ et $p ∧ (q ↑ r)$ : on exige donc les parenthèses.",
    },
    {
      id: "a30",
      niveau: 3,
      notions: ["lecture-unique"],
      type: "qcm",
      question: "Que garantit le théorème de lecture unique ?",
      options: [
        { t: "Toute formule en écriture stricte a un seul arbre, donc un seul connecteur principal.", juste: true, pourquoi: "C'est l'énoncé du théorème : la décomposition en $¬φ$ ou (φ ∗ ψ) est unique." },
        { t: "Deux formules différentes ont toujours des valeurs différentes.", pourquoi: "Faux : $p ∧ q$ et $q ∧ p$ sont deux formules différentes mais ont la même table." },
        { t: "Toute formule a un seul nombre de sous-formules, quel que soit le langage.", pourquoi: "Ce n'est pas l'objet du théorème, qui porte sur la décomposition d'un mot en construction." },
      ],
    },
    {
      id: "a34",
      niveau: 3,
      notions: ["induction"],
      type: "vraifaux",
      affirmation: "Pour prouver par induction structurelle qu'une propriété est vraie de toutes les formules, il suffit de la vérifier pour les variables et de vérifier qu'elle passe de $φ$ à $¬φ$.",
      juste: false,
      pourquoi: "Il manque les étapes pour les sept connecteurs binaires (et les constantes $⊤$ et $⊥$ dans la base). Sans elles, on ne couvre que les formules faites de négations de variables.",
    },
    {
      id: "a38",
      niveau: 3,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "(p → q) ∧ (¬q → ¬p)",
      sens: "vers",
    },
    {
      id: "a39",
      niveau: 3,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "(p ∨ q) → r",
      sens: "depuis",
      consigne: "Écris la formule ordinaire qui correspond à cette notation polonaise.",
    },
    {
      id: "a42",
      niveau: 3,
      notions: ["polonaise", "lecture-unique"],
      type: "vraifaux",
      affirmation: "En notation polonaise, il faut des parenthèses pour que chaque formule ait une seule lecture.",
      juste: false,
      pourquoi: "Le premier symbole dit combien d'arguments suivent, et chaque argument se termine là où le décompte des poids se ferme : la lecture est unique sans aucune parenthèse.",
    },
    {
      id: "a43",
      niveau: 3,
      notions: ["polonaise-inverse"],
      type: "qcm",
      question: "Quelle est l'écriture suffixe (polonaise inverse) de $¬(p → q) ∨ r$ ?",
      options: [
        { t: "p q → ¬ r ∨", juste: true, pourquoi: "On écrit p q →, puis $¬$ après son argument, puis $r$, puis $∨$ qui vient en dernier : c'est le connecteur principal." },
        { t: "∨ ¬ → p q r", pourquoi: "C'est une notation préfixe, avec les symboles ordinaires (et dans le désordre)." },
        { t: "p q ¬ → r ∨", pourquoi: "Ici $¬$ ne s'applique qu'à $q$ : cela correspond à $(p → ¬q) ∨ r$." },
      ],
    },
    {
      id: "a45",
      niveau: 3,
      notions: ["metavariables"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces formules sont des instances du schéma $φ → (ψ → φ)$ ?",
      options: [
        { t: "$p → (q → p)$", juste: true, pourquoi: "$φ$ = $p$ et $ψ$ = $q$." },
        { t: "$(p ∧ q) → (r → (p ∧ q))$", juste: true, pourquoi: "$φ$ = $p ∧ q$ et $ψ$ = $r$ : la même formule $φ$ apparaît deux fois." },
        { t: "$p → (q → r)$", pourquoi: "La dernière lettre devrait être la même formule que la première : $p$ et $r$ diffèrent." },
        { t: "$p → (p → p)$", juste: true, pourquoi: "$φ$ = $ψ$ = $p$ : rien n'empêche de prendre la même formule pour les deux métavariables." },
      ],
    },
    {
      id: "a47",
      niveau: 3,
      notions: ["polonaise-inverse", "arbre"],
      type: "qcm",
      question: "L'écriture suffixe « p q r → ∧ » correspond à laquelle de ces formules ?",
      options: [
        { t: "$p ∧ (q → r)$", juste: true, pourquoi: "Le $→$ dépile $q$ et $r$ et donne $q → r$ ; le $∧$ dépile alors cette valeur et $p$." },
        { t: "$(p ∧ q) → r$", pourquoi: "Ce serait « p q ∧ r → »." },
        { t: "$p → (q ∧ r)$", pourquoi: "Ce serait « p q r ∧ → »." },
      ],
    },
    {
      id: "sy6",
      niveau: 3,
      notions: [
        "signes-ensembles"
      ],
      type: "vraifaux",
      affirmation: "Le signe ⊂ désigne dans tous les livres l'inclusion stricte (A est incluse dans B et A est différente de B).",
      juste: false,
      pourquoi: "L'usage varie : beaucoup d'auteurs écrivent A ⊂ B pour « A est incluse dans B » (l'égalité est permise), d'autres réservent ⊂ à l'inclusion stricte et écrivent ⊆ pour la large. Pour éviter l'ambiguïté, ce cours écrit ⊆ pour l'inclusion qui admet l'égalité, et dit « strictement » quand il l'exclut."
    },
    {
      id: "a18",
      niveau: 4,
      notions: ["principal", "priorites"],
      type: "principal",
      formule: "¬¬(p → q) ∨ ¬p ∧ q",
      explication: "Les parenthèses isolent $p → q$. À la profondeur zéro, il y a $∨$ et $∧$ : le plus faible est $∨$.",
    },
    {
      id: "a31",
      niveau: 4,
      notions: ["lecture-unique"],
      type: "vraifaux",
      affirmation: "Dans l'écriture abrégée avec priorités, un segment initial propre d'une formule peut être lui-même une formule.",
      juste: true,
      pourquoi: "$p ∧ q$ est un segment initial de $p ∧ q ∨ r$, et c'est une formule. Le lemme d'équilibre ne vaut que pour l'écriture stricte, où l'on aurait $((p ∧ q) ∨ r)$ et où « ($(p ∧ q)$ » n'est pas une formule.",
    },
    {
      id: "a32",
      niveau: 4,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Combien de parenthèses (ouvrantes et fermantes) compte $p ∧ (q → ¬r) ∨ s$ en écriture stricte ?",
      reponse: 6,
      pourquoi: "La formule se lit $((p ∧ (q → ¬r)) ∨ s)$ : trois connecteurs binaires ($∧$, $→$, $∨$), donc 2 × 3 = 6 parenthèses. La négation n'en ajoute aucune.",
    },
    {
      id: "a33",
      niveau: 4,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Une formule contient 7 occurrences de lettres (et aucune constante). Combien contient-elle de connecteurs binaires ?",
      reponse: 6,
      pourquoi: "On a démontré par induction que le nombre d'occurrences d'atomes est égal au nombre de connecteurs binaires plus un : a = b + 1, donc b = 6. Les négations n'y changent rien.",
    },
    {
      id: "a35",
      niveau: 4,
      notions: ["induction", "mesures"],
      type: "qcm",
      question: "On prouve par induction que h($φ$) ≤ d($φ$). Dans l'étape pour une formule (φ ∗ ψ), que faut-il établir ?",
      options: [
        { t: "1 + max(h($φ$), h($ψ$)) ≤ 1 + d($φ$) + d($ψ$), en s'appuyant sur h($φ$) ≤ d($φ$) et h($ψ$) ≤ d($ψ$).", juste: true, pourquoi: "C'est exactement l'étape : on utilise l'hypothèse d'induction pour les deux sous-formules immédiates, puis max(a, b) ≤ a + b pour des entiers positifs." },
        { t: "h((φ ∗ ψ)) ≤ d((φ ∗ ψ)), en supposant déjà cette inégalité pour (φ ∗ ψ).", pourquoi: "Ce serait supposer ce qu'on veut démontrer : l'hypothèse d'induction porte sur les sous-formules, pas sur la formule étudiée." },
        { t: "h($p$) ≤ d($p$) pour toutes les variables $p$.", pourquoi: "C'est la base, pas l'étape (et elle est évidente : 0 ≤ 0)." },
      ],
    },
    {
      id: "a40",
      niveau: 4,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "¬(p ∧ q) ↔ (¬p ∨ ¬q)",
      sens: "depuis",
      consigne: "Écris la formule ordinaire qui correspond à cette notation polonaise.",
    },
    {
      id: "a41",
      niveau: 4,
      notions: ["polonaise"],
      type: "polonaise",
      formule: "p ⊕ (q ↑ r)",
      sens: "vers",
      indice: "Dans l'espace, J note $⊕$ et D note $↑$.",
    },
    {
      id: "a44",
      niveau: 4,
      notions: ["polonaise-inverse"],
      type: "qcm",
      question: "Avec $p$ = F, $q$ = F et $r$ = F, que vaut la formule « p q ∨ ¬ r → » en notation suffixe ?",
      options: [
        { t: "F", juste: true, pourquoi: "p q ∨ donne F ; le $¬$ donne V ; puis V $→$ F ($r$ est le conséquent) donne F. La formule ordinaire est $¬(p ∨ q) → r$." },
        { t: "V", pourquoi: "On obtiendrait V en inversant les deux arguments du $→$ (F $→$ V est vrai). Mais l'antécédent est $¬(p ∨ q)$, qui vaut V, et le conséquent est $r$, qui vaut F : V $→$ F est faux." },
      ],
    },
    {
      id: "a49",
      niveau: 5,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Quel est le nombre maximal de connecteurs (négations comprises) d'une formule de hauteur 3 ?",
      reponse: 7,
      pourquoi: "On a h ≤ d ≤ 2^h − 1 pour toute formule, donc d ≤ 2³ − 1 = 7. Cette borne est atteinte par un arbre binaire complet de hauteur 3 : sept connecteurs binaires, huit feuilles, par exemple $((p ∧ q) ∨ (r ∧ s)) → ((p ∨ q) ∧ (r ∨ s))$.",
    },
    {
      id: "a50",
      niveau: 5,
      notions: ["mesures", "induction"],
      type: "nombre",
      question: "Une formule contient 5 occurrences de lettres et 3 négations (aucune constante). Combien de nœuds compte son arbre ?",
      reponse: 12,
      pourquoi: "Avec a = 5 feuilles, on a b = a − 1 = 4 connecteurs binaires. Les nœuds sont les feuilles, les connecteurs binaires et les négations : 5 + 4 + 3 = 12.",
    },
  ],
};
