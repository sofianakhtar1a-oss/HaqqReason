import type { Chapitre } from "../types";

export const sequents: Chapitre = {
  id: "sequents",
  titre: "Le calcul des séquents",
  resume: "Séquents Γ ⊢ Δ, règles à gauche et à droite, présentation G3 et LK de Gentzen, recherche de preuve de bas en haut, contre-exemple sur une feuille ouverte, coupure et propriété de la sous-formule.",
  notions: [
    { id: "sequent", nom: "Séquent $Γ ⊢ Δ$ et sa lecture" },
    { id: "axiomes", nom: "Les axiomes du calcul" },
    { id: "regles", nom: "Règles logiques gauche et droite pour chaque connecteur" },
    { id: "g3", nom: "Présentation G3 : règles réversibles, structurelles intégrées" },
    { id: "lk", nom: "LK de Gentzen : règles structurelles et coupure" },
    { id: "recherche", nom: "Recherche de preuve de bas en haut" },
    { id: "terminaison", nom: "Terminaison et complexité" },
    { id: "contre-exemple", nom: "Contre-exemple lu sur une feuille ouverte" },
    { id: "coupure", nom: "Élimination des coupures (Hauptsatz)" },
    { id: "sous-formule", nom: "Propriété de la sous-formule" },
    { id: "liens", nom: "Séquents, déduction naturelle et arbres" },
    { id: "fleches-sequent", nom: "La flèche du séquent (⊢, ⇒, →) et la dérivabilité" },
  ],
  sections: [
    {
      id: "sequent",
      titre: "Le séquent : une affirmation sur la déduction",
      blocs: [
        {
          b: "p",
          t: "Dans les systèmes axiomatiques, on démontre des **formules**. Dans la déduction naturelle, on démontre des formules sous des hypothèses, écrites à part. Gentzen (1934) propose de démontrer une chose plus riche : un **séquent**, c'est-à-dire l'énoncé complet « sous ces hypothèses, voici ce qu'on peut conclure ». Les hypothèses et les conclusions font partie de l'objet démontré, et les règles agissent sur lui tout entier.",
        },
        {
          b: "def",
          titre: "séquent",
          t: [
            "Un **séquent** est une expression $Γ ⊢ Δ$, où $Γ$ (l'**antécédent**) et $Δ$ (le **succédent**) sont deux listes finies de formules, éventuellement vides. Les formules de $Γ$ sont les **hypothèses**, celles de $Δ$ les **conclusions possibles**.",
            "**Lecture :** si toutes les formules de $Γ$ sont vraies, alors **l'une au moins** des formules de $Δ$ est vraie. Autrement dit, $Γ ⊢ Δ$ équivaut à la formule « conjonction de $Γ$ implique disjonction de $Δ$ ».",
          ],
        },
        {
          b: "p",
          t: "La virgule a donc deux sens, selon le côté : à gauche elle veut dire « et », à droite elle veut dire « ou ». Cette asymétrie apparente est précisément ce qui donne au calcul sa symétrie profonde entre gauche et droite.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$p, q ⊢ r$", t: "Si $p$ et $q$ sont vraies, alors $r$ l'est : même chose que $p ∧ q → r$." },
            { titre: "$p ⊢ q, r$", t: "Si $p$ est vraie, alors $q$ ou $r$ l'est : même chose que $p → q ∨ r$. Le succédent à plusieurs formules est la nouveauté du calcul." },
            { titre: "$⊢ φ$", t: "L'antécédent est vide (une conjonction vide est vraie) : $φ$ est vraie sans condition, c'est une **tautologie**." },
            { titre: "$Γ ⊢$", t: "Le succédent est vide (une disjonction vide est fausse) : les formules de $Γ$ ne peuvent pas être toutes vraies ; $Γ$ est **insatisfiable**." },
            { titre: "$⊢$", t: "Le séquent vide dit : « le faux ». Il n'est jamais démontrable, et c'est ce qu'on entend par **cohérence** du calcul." },
          ],
        },
        {
          b: "def",
          titre: "séquent valide",
          t: "Un séquent est **valide** quand toute valuation qui rend vraies toutes les formules de $Γ$ rend vraie au moins une formule de $Δ$. Un **contre-exemple** est une valuation qui rend vraies toutes les formules de $Γ$ et fausses toutes celles de $Δ$.",
        },
        {
          b: "rem",
          t: "Quand $Γ$ et $Δ$ sont réduits à une formule chacune, $φ ⊢ ψ$ est valide exactement quand $ψ$ est conséquence de $φ$. Quand $Δ$ ne contient qu'une formule, on retrouve la conséquence logique $Γ ⊨ φ$. Dans ce chapitre, un séquent est d'abord lu comme une affirmation de validité ; le calcul, plus bas, **démontre** ceux qui le sont, et $⊢$ reprend alors le sens syntaxique vu aux chapitres précédents.",
        },
        {
          b: "piege",
          titre: "la flèche du séquent : $⊢$, ⇒ ou → selon les livres, et ce n'est pas l'implication",
          t: [
            "Gentzen (1934) écrit ses séquents avec une simple flèche : A₁, …, Aₘ → B₁, …, Bₙ. Beaucoup de manuels modernes la notent ⇒ pour ne pas la confondre avec le connecteur de l'implication ; d'autres, comme ici, écrivent $⊢$. Dans tous les cas, le signe qui sépare les deux listes **n'est pas le connecteur** $→$ : $p ⊢ q$ n'est pas la formule $p → q$, mais un séquent qu'on peut déclarer valide ou non. Le lien est un théorème : le séquent $p ⊢ q$ est valide exactement quand $p → q$ est une tautologie.",
            "Il faut aussi distinguer le $⊢$ du séquent et le $⊢$ de la dérivabilité d'un système (« $Γ ⊢ φ$ : il existe une preuve »). Écrire un séquent n'affirme rien : on peut écrire $p ⊢ q$, qui n'est pas valide. Écrire « $Γ ⊢ φ$ » dans un cours de déduction naturelle, c'est au contraire affirmer qu'une preuve existe. Le contexte dit lequel des deux emplois est en jeu."
          ]
        },
        {
          b: "piege",
          titre: "à gauche : et, à droite : ou",
          t: "Le séquent $p, q ⊢ r, s$ ne veut pas dire « $p$ et $q$ impliquent $r$, et $p$ et $q$ impliquent $s$ ». Il veut dire « $p$ et $q$ impliquent $r$ ou $s$ ». La seconde lecture, avec « et », serait celle d'une virgule à droite lue comme une conjonction : c'est la faute la plus courante.",
        },
        {
          b: "h",
          t: "Les axiomes",
        },
        {
          b: "def",
          titre: "axiomes du calcul",
          t: [
            "**Identité** : $Γ, φ ⊢ φ, Δ$. Une même formule des deux côtés : si elle est vraie à gauche, elle l'est à droite, et le séquent est valide quel que soit le reste.",
            "**Faux à gauche** : $Γ, ⊥ ⊢ Δ$. Une hypothèse fausse rend le séquent trivialement valide. Symétriquement, $⊤$ à droite : $Γ ⊢ ⊤, Δ$.",
          ],
        },
        {
          b: "ex",
          t: "Les séquents $p, q ⊢ q, r$ et $p ∧ q ⊢ r, p ∧ q$ sont des axiomes : le premier a $q$ des deux côtés, le second a la formule $p ∧ q$ des deux côtés. En revanche $p ⊢ q$ n'en est pas un : aucune formule ne se retrouve des deux côtés, et il n'est d'ailleurs pas valide.",
        },
      ],
    },
    {
      id: "regles",
      titre: "Les règles logiques",
      blocs: [
        {
          b: "p",
          t: "Chaque connecteur a deux règles : une qui l'introduit **à gauche** (dans l'antécédent), une qui l'introduit **à droite** (dans le succédent). Lue de haut en bas, la règle construit un séquent plus gros à partir de séquents plus petits ; lue de bas en haut, elle **décompose** la formule principale. Les séquents au-dessus du trait sont les **prémisses**, celui du dessous la **conclusion**. Dans les règles, $Γ$ et $Δ$ représentent le reste du séquent, qui ne change pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Négation, à gauche (¬G)", t: "Prémisse : $Γ ⊢ φ, Δ$. Conclusion : $Γ, ¬φ ⊢ Δ$. Une hypothèse $¬φ$ revient à conclure $φ$." },
            { titre: "Négation, à droite (¬D)", t: "Prémisse : $Γ, φ ⊢ Δ$. Conclusion : $Γ ⊢ ¬φ, Δ$. Conclure $¬φ$ revient à supposer $φ$." },
            { titre: "Conjonction, à gauche (∧G)", t: "Prémisse : $Γ, φ, ψ ⊢ Δ$. Conclusion : $Γ, φ ∧ ψ ⊢ Δ$. Supposer $φ ∧ ψ$, c'est supposer les deux." },
            { titre: "Conjonction, à droite (∧D)", t: "Deux prémisses : $Γ ⊢ φ, Δ$ et $Γ ⊢ ψ, Δ$. Conclusion : $Γ ⊢ φ ∧ ψ, Δ$. Il faut établir les deux." },
            { titre: "Disjonction, à gauche (∨G)", t: "Deux prémisses : $Γ, φ ⊢ Δ$ et $Γ, ψ ⊢ Δ$. Conclusion : $Γ, φ ∨ ψ ⊢ Δ$. Raisonnement par cas." },
            { titre: "Disjonction, à droite (∨D)", t: "Prémisse : $Γ ⊢ φ, ψ, Δ$. Conclusion : $Γ ⊢ φ ∨ ψ, Δ$. Conclure $φ$ ou $ψ$, c'est conclure « $φ$, $ψ$ » en liste." },
            { titre: "Implication, à gauche (→G)", t: "Deux prémisses : $Γ ⊢ φ, Δ$ et $Γ, ψ ⊢ Δ$. Conclusion : $Γ, φ → ψ ⊢ Δ$. Soit $φ$ est établi, soit $ψ$ peut servir." },
            { titre: "Implication, à droite (→D)", t: "Prémisse : $Γ, φ ⊢ ψ, Δ$. Conclusion : $Γ ⊢ φ → ψ, Δ$. Pour prouver $φ → ψ$, suppose $φ$ et prouve $ψ$." },
            { titre: "Biconditionnel, à gauche (↔G)", t: "Deux prémisses : $Γ, φ, ψ ⊢ Δ$ et $Γ ⊢ φ, ψ, Δ$. Conclusion : $Γ, φ ↔ ψ ⊢ Δ$. Soit les deux sont vrais, soit les deux sont faux." },
            { titre: "Biconditionnel, à droite (↔D)", t: "Deux prémisses : $Γ, φ ⊢ ψ, Δ$ et $Γ, ψ ⊢ φ, Δ$. Conclusion : $Γ ⊢ φ ↔ ψ, Δ$. Il faut les deux implications." },
          ],
        },
        {
          b: "p",
          t: "Regarde la symétrie. Les règles de la conjonction à droite et de la disjonction à gauche sont à **deux prémisses** (il faut deux preuves) ; celles de la conjonction à gauche et de la disjonction à droite sont à **une prémisse**. La négation fait passer une formule d'un côté à l'autre. Et l'implication est une disjonction déguisée : à gauche elle est « soit $φ$ est faux, soit $ψ$ est vrai ». Si tu sais lire la règle ∨G, tu sais lire →G.",
        },
        {
          b: "rem",
          t: "Le ou exclusif et les connecteurs $↑$, $↓$ n'ont pas de règle propre : on les réécrit d'abord avec $¬$, $∧$, $∨$, ce qui est toujours possible. De même, $⊤$ et $⊥$ se traitent par les axiomes et n'ont besoin d'aucune règle.",
        },
        {
          b: "h",
          t: "Une première preuve, lue de bas en haut",
        },
        {
          b: "sequent",
          s: "p ∧ q ⊢ q ∧ p",
          legende: "La conjonction est commutative. On décompose $∧$ à gauche (une prémisse), puis $∧$ à droite (deux prémisses) ; chaque feuille est un axiome.",
        },
        {
          b: "p",
          t: "Lis de bas en haut : le séquent à prouver est $p ∧ q ⊢ q ∧ p$. La formule principale à gauche est $p ∧ q$ ; ∧G donne $p, q ⊢ q ∧ p$. À droite, la formule principale est $q ∧ p$ ; ∧D donne deux prémisses, $p, q ⊢ q$ et $p, q ⊢ p$. Chacune est un axiome. La preuve est un **arbre** dont la racine est le séquent à prouver et dont toutes les feuilles sont des axiomes.",
        },
        {
          b: "sequent",
          s: "p → q, p ⊢ q",
          legende: "Le modus ponens. →G a deux prémisses : l'une établit l'antécédent ($p ⊢ p, q$), l'autre utilise le conséquent ($q, p ⊢ q$).",
        },
        {
          b: "sequent",
          s: "⊢ p ∨ ¬p",
          legende: "Le tiers exclu. ∨D met $p$ et $¬p$ côte à côte à droite, ¬D déplace $p$ à gauche : on tombe sur l'axiome $p ⊢ p$.",
        },
        {
          b: "p",
          t: "Cette dernière preuve montre ce qui fait la force du succédent à plusieurs formules : le tiers exclu est démontrable en trois pas, sans artifice. Dans un calcul où le succédent n'a qu'une formule (celui de la logique intuitionniste, noté LJ), on ne peut pas poser $p$ et $¬p$ côte à côte à droite, et c'est ce qui sépare les deux logiques.",
        },
      ],
    },
    {
      id: "systemes",
      titre: "Deux présentations : G3 et LK",
      blocs: [
        {
          b: "p",
          t: "Les règles de la section précédente forment le système que les logiciens appellent **G3** (Kleene, puis Troelstra et Schwichtenberg). C'est la version commode pour faire de la recherche de preuve. Gentzen, lui, a défini en 1934 un système voisin, **LK**, plus proche de la structure des raisonnements ; on le présente pour comprendre les différences.",
        },
        {
          b: "h",
          t: "G3 : tout est intégré",
        },
        {
          b: "retenir",
          titre: "deux traits de G3",
          t: [
            "Les **règles structurelles sont intégrées** : l'axiome autorise un contexte quelconque ($Γ$, $Δ$), si bien qu'on n'a pas besoin de règle d'affaiblissement pour « jeter » une formule. Les règles conservent tout le contexte dans leurs prémisses ; on n'a pas besoin de règle de contraction pour « recopier » une formule.",
            "Les règles sont **réversibles** (ou **inversibles**) : si la conclusion d'une règle est valide, **chacune** de ses prémisses l'est aussi. On peut donc décomposer les formules dans n'importe quel ordre sans jamais compromettre la preuve.",
          ],
        },
        {
          b: "thm",
          nom: "réversibilité des règles de G3",
          t: "Pour chaque règle, si la conclusion est valide, chaque prémisse est valide. En particulier, si le séquent est valide, tout choix de formule principale mène à des prémisses valides.",
          preuve: "Prenons ∨G : conclusion $Γ, φ ∨ ψ ⊢ Δ$, prémisses $Γ, φ ⊢ Δ$ et $Γ, ψ ⊢ Δ$. Supposons la conclusion valide et une valuation qui rend vraies $Γ$ et $φ$. Elle rend alors $φ ∨ ψ$ vraie, donc, par validité, une formule de $Δ$ vraie : la première prémisse est valide ; de même pour la seconde. Les autres règles se traitent de la même manière, en regardant comment la valeur de la formule principale se calcule à partir de celle de ses composantes.",
        },
        {
          b: "h",
          t: "LK : les règles structurelles apparaissent",
        },
        {
          b: "p",
          t: "Dans LK, $Γ$ et $Δ$ sont des **suites** de formules, et le calcul a des règles dédiées à leur manipulation, que Gentzen a nommées **structurelles** parce qu'elles ne touchent aucun connecteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Affaiblissement", t: "À gauche : de $Γ ⊢ Δ$ tirer $Γ, φ ⊢ Δ$. À droite : de $Γ ⊢ Δ$ tirer $Γ ⊢ φ, Δ$. On peut ajouter une formule inutile, parce qu'ajouter une hypothèse ou une alternative ne rend pas un séquent invalide." },
            { titre: "Contraction", t: "À gauche : de $Γ, φ, φ ⊢ Δ$ tirer $Γ, φ ⊢ Δ$ ; à droite de même. Une formule peut être utilisée plusieurs fois et se « recopier » en un seul exemplaire." },
            { titre: "Échange", t: "On peut permuter deux formules voisines d'un côté. C'est ce qui fait que l'ordre dans les suites ne compte pas ; avec des multi-ensembles on s'en passe." },
            { titre: "Coupure", t: "De $Γ ⊢ φ, Δ$ et $Γ', φ ⊢ Δ'$ tirer $Γ, Γ' ⊢ Δ, Δ'$. On démontre un lemme $φ$ puis on l'emploie : c'est le raisonnement par lemme, ou le modus ponens du calcul." },
          ],
        },
        {
          b: "p",
          t: "Les règles logiques de LK sont proches de celles de G3, avec une différence notable : pour la conjonction à gauche et pour la disjonction à droite, LK a **deux règles** au lieu d'une (de $Γ, φ ⊢ Δ$ tirer $Γ, φ ∧ ψ ⊢ Δ$ ; de $Γ, ψ ⊢ Δ$ tirer $Γ, φ ∧ ψ ⊢ Δ$). L'axiome d'identité est réduit à $φ ⊢ φ$ ; les contextes se retrouvent par affaiblissement. La contraction devient alors indispensable.",
        },
        {
          b: "ex",
          titre: "pourquoi la contraction est nécessaire dans LK",
          t: "Pour démontrer $⊢ p ∨ ¬p$ dans LK, aucune des deux règles ∨D ne convient d'emblée : ni $⊢ p$ ni $⊢ ¬p$ n'est valide. On part de l'axiome $p ⊢ p$ ; ¬D donne $⊢ p, ¬p$ ; une première règle ∨D donne $⊢ p, p ∨ ¬p$, une seconde $⊢ p ∨ ¬p, p ∨ ¬p$ ; et la **contraction** à droite ramène à $⊢ p ∨ ¬p$. En G3, la règle ∨D garde les deux composantes dans le succédent, ce qui incorpore la contraction.",
        },
        {
          b: "thm",
          nom: "équivalence de LK et de G3",
          t: "Un séquent est démontrable dans LK si et seulement s'il est démontrable dans G3 (et si et seulement s'il est valide). Dans G3, l'affaiblissement et la contraction sont **admissibles** : on peut les ajouter sans rien démontrer de nouveau, et la contraction ne fait pas croître la hauteur d'une preuve.",
        },
        {
          b: "piege",
          titre: "règles additives et multiplicatives",
          t: "Pour la conjonction à droite, on peut partager le contexte entre les deux prémisses (version **additive**, celle de LK et de G3 ci-dessus), ou le répartir (version **multiplicative**). Avec les règles structurelles, les deux versions sont équivalentes ; sans elles (comme en logique linéaire de Girard), elles deviennent deux connecteurs distincts.",
        },
      ],
    },
    {
      id: "recherche",
      titre: "Chercher une preuve de bas en haut",
      blocs: [
        {
          b: "p",
          t: "Le grand avantage de G3 est qu'il mène à un **algorithme** : pour démontrer un séquent, on le décompose de bas en haut jusqu'à ce qu'il ne reste que des séquents sans connecteur.",
        },
        {
          b: "def",
          titre: "algorithme de recherche de preuve",
          t: [
            "Entrée : un séquent. Tant qu'un séquent de l'arbre n'est ni un axiome ni formé uniquement de variables, choisis une de ses formules composées et applique à sa formule principale la règle de son connecteur (à gauche si elle est dans $Γ$, à droite si elle est dans $Δ$) ; les prémisses deviennent les enfants du séquent.",
            "Quand plus aucun séquent n'est développable : si **toutes** les feuilles sont des axiomes, le séquent est valide et l'arbre est une preuve ; si **une** feuille ne contient que des variables, sans variable commune à gauche et à droite, le séquent n'est pas valide.",
          ],
        },
        {
          b: "p",
          t: "Quelques conseils d'efficacité. Applique d'abord les règles **à une seule prémisse** (¬G, ¬D, ∧G, ∨D, →D) : elles ne multiplient pas les branches. Garde pour plus tard les règles à deux prémisses (∧D, ∨G, →G, ↔G, ↔D). Arrête dès qu'une branche est un axiome. L'ordre ne change pas le verdict, grâce à la réversibilité.",
        },
        {
          b: "sequent",
          s: "p → q, q → r ⊢ p → r",
          legende: "Le syllogisme hypothétique : on décompose →D (une prémisse), puis →G deux fois. Toutes les feuilles sont des axiomes.",
        },
        {
          b: "sequent",
          s: "¬(p ∧ q) ⊢ ¬p ∨ ¬q",
          legende: "Une loi de De Morgan. ¬G et ∨D se font sans branchement, ¬D et ∧D les suivent.",
        },
        {
          b: "sequent",
          s: "⊢ ((p → q) → p) → p",
          legende: "La loi de Peirce, démontrée par le calcul. Elle n'est pas démontrable dans le calcul à succédent unique (LJ).",
        },
        {
          b: "h",
          t: "Terminaison",
        },
        {
          b: "thm",
          nom: "terminaison de la recherche",
          t: "En logique propositionnelle, la recherche de preuve s'arrête toujours. Chaque règle diminue de un le nombre total d'occurrences de connecteurs dans le séquent (dans chacune de ses prémisses), donc la hauteur de l'arbre est au plus égale à ce nombre. (Pour $⊕$, $↑$ et $↓$, que la recherche réécrit d'abord avec $¬$, $∧$, $∨$, $↔$, le décompte se fait sur le séquent réécrit.)",
          preuve: "Dans chaque règle, la formule principale perd son connecteur principal, et ses sous-formules sont les seules nouvelles formules ; les formules du contexte sont recopiées sans changement. Le nombre de connecteurs du séquent baisse donc d'une unité exactement (on passe de $¬φ$ à $φ$, de $φ ∧ ψ$ à $φ$ et $ψ$, etc.). Une branche a ainsi au plus autant de pas que de connecteurs. Comme chaque nœud a au plus deux enfants, l'arbre est fini.",
        },
        {
          b: "p",
          t: "Ce résultat est une particularité du propositionnel : avec des quantificateurs, la recherche peut ne jamais s'arrêter (on ne peut pas décider du premier ordre). La **taille** de l'arbre peut en revanche être exponentielle : avec n connecteurs, au plus 2ⁿ feuilles. Cette explosion est inévitable en général, la validité étant un problème coNP-complet (voir le chapitre « Résolution et SAT »).",
        },
        {
          b: "retenir",
          t: [
            "La recherche de preuve de bas en haut est un algorithme de décision, qui s'arrête toujours.",
            "Les règles à une prémisse d'abord ; l'ordre n'a aucune incidence sur le verdict.",
            "Au pire, la preuve est exponentielle en la taille du séquent.",
          ],
        },
      ],
    },
    {
      id: "contre-exemple",
      titre: "Quand la recherche échoue : le contre-exemple",
      blocs: [
        {
          b: "p",
          t: "Le calcul des séquents a une propriété précieuse : quand la recherche de preuve échoue, elle ne dit pas seulement « non », elle donne la raison.",
        },
        {
          b: "def",
          titre: "feuille ouverte",
          t: "Une **feuille ouverte** est un séquent sans connecteur (il ne contient que des variables) qui n'est pas un axiome : aucune variable n'est à la fois à gauche et à droite.",
        },
        {
          b: "thm",
          nom: "contre-exemple lu sur une feuille ouverte",
          t: "Si la recherche de preuve d'un séquent s'arrête sur une feuille ouverte, la valuation qui rend vraies les variables de son antécédent et fausses celles de son succédent est un contre-exemple du séquent de départ.",
          preuve: [
            "Sur la feuille : toutes les formules de l'antécédent sont des variables rendues vraies, et toutes celles du succédent des variables rendues fausses ; c'est cohérent, puisqu'aucune variable n'est des deux côtés. Cette valuation falsifie la feuille.",
            "Remontons : chaque règle conserve la validité, au sens fort suivant : si une valuation falsifie une prémisse, la même valuation falsifie la conclusion (on le vérifie connecteur par connecteur, comme pour la réversibilité). La valuation falsifie donc tous les séquents de la branche jusqu'à la racine.",
          ],
        },
        {
          b: "sequent",
          s: "p ∨ q ⊢ p ∧ q",
          legende: "Séquent non valide : la feuille ouverte donne un contre-exemple (voir la valuation indiquée).",
        },
        {
          b: "ex",
          titre: "lire le contre-exemple",
          t: [
            "Pour $p ∨ q ⊢ p ∧ q$ : ∨G donne deux séquents, $p ⊢ p ∧ q$ et $q ⊢ p ∧ q$. Dans le premier, ∧D donne $p ⊢ p$ (axiome) et $p ⊢ q$ (feuille ouverte : $p$ à gauche, $q$ à droite).",
            "La feuille $p ⊢ q$ donne la valuation $p$ = V, $q$ = F. On vérifie : $p ∨ q$ est vraie, $p ∧ q$ est fausse. C'est bien un contre-exemple.",
          ],
        },
        {
          b: "p",
          t: "Cette propriété donne au passage la **complétude** du calcul propositionnel, au sens du chapitre « Les systèmes axiomatiques » : si un séquent est valide, aucune feuille ouverte ne peut apparaître (elle fournirait un contre-exemple), donc toutes les feuilles sont des axiomes et on a trouvé une preuve. La correction est immédiate ici : les axiomes sont valides et chaque règle conserve la validité.",
        },
        {
          b: "rem",
          t: "Il y a en général plusieurs contre-exemples : chaque feuille ouverte en donne au moins un (les variables absentes de la feuille restent libres). Le calcul des séquents et la méthode des arbres sont ici très proches : voir la dernière section.",
        },
      ],
    },
    {
      id: "coupure",
      titre: "La coupure et son élimination",
      blocs: [
        {
          b: "p",
          t: "La règle de coupure, de $Γ ⊢ φ, Δ$ et $Γ, φ ⊢ Δ$ tirer $Γ ⊢ Δ$ (version simplifiée), formalise le raisonnement par lemme : on démontre un énoncé intermédiaire $φ$, puis on s'en sert. Elle a une particularité qui n'a pas d'équivalent dans les autres règles : la formule $φ$ **disparaît** de la conclusion. En remontant, il faut donc **inventer** $φ$, un énoncé qui n'est pas dans le séquent.",
        },
        {
          b: "thm",
          nom: "Hauptsatz de Gentzen (1934)",
          t: "Tout séquent démontrable dans LK, avec coupures, est démontrable sans coupure.",
          preuve: [
            "Gentzen donne un procédé qui transforme une preuve en une preuve du même séquent où la coupure a disparu. L'idée : on remplace une coupure sur une formule composée par des coupures sur ses sous-formules (par exemple, une coupure sur $φ ∧ ψ$ par des coupures sur $φ$ et sur $ψ$), ou on la fait remonter dans la preuve. On termine par une induction sur le couple (complexité de la formule coupée, hauteur des prémisses).",
            "Ce procédé peut faire exploser la taille de la preuve : en général, une tour d'exponentielles. L'élimination des coupures est donc un résultat d'existence, pas une méthode économique.",
          ],
        },
        {
          b: "p",
          t: "En propositionnel, on obtient ce résultat plus simplement : G3 est complet **sans coupure** (on le voit avec la recherche de preuve), donc la coupure y est admissible. Le théorème de Gentzen garde toute son importance pour deux raisons : il s'étend à la logique du premier ordre, où la recherche ne s'arrête pas, et il a des conséquences conceptuelles.",
        },
        {
          b: "h",
          t: "La propriété de la sous-formule",
        },
        {
          b: "def",
          titre: "propriété de la sous-formule",
          t: "Dans une preuve **sans coupure** d'un séquent, toute formule qui apparaît est une **sous-formule** d'une formule du séquent final. Les règles logiques ne font que décomposer : une prémisse ne contient que des sous-formules de la conclusion.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cohérence", t: "Le séquent vide $⊢$ n'a pas de preuve sans coupure : il n'est pas un axiome, et aucune règle logique ne le donne pour conclusion (elle introduit toujours un connecteur). Donc il n'est pas démontrable du tout, par le Hauptsatz : le calcul est cohérent. Gentzen a prolongé cette idée en 1936 pour prouver la cohérence de l'arithmétique de Peano, au prix d'une induction transfinie jusqu'à ε₀." },
            { titre: "Recherche de preuve", t: "On n'a qu'un nombre fini d'options à chaque pas : celles que fournissent les formules du séquent. La coupure, qui demande d'inventer une formule, rendrait la recherche impossible. La sous-formule est ce qui rend l'automatisation possible." },
            { titre: "Interpolation de Craig", t: "Une preuve sans coupure permet d'extraire, entre $Γ$ et $Δ$, une formule d'interpolation qui ne contient que des variables communes (méthode de Maehara) : si $φ → ψ$ est une tautologie, il existe $θ$ dont les variables sont communes à $φ$ et $ψ$ (avec $⊤$ ou $⊥$ s'il n'y en a aucune) telle que $φ → θ$ et $θ → ψ$ le soient." },
            { titre: "Analyticité", t: "Une preuve sans coupure est « analytique » : elle ne fait appel à rien d'extérieur à ce qu'elle démontre. C'est l'idée de preuve directe, sans détour." },
          ],
        },
        {
          b: "rem",
          t: "Éliminer la coupure ne veut pas dire que la coupure est inutile. Avec elle, certaines preuves sont **beaucoup plus courtes** : on sait par exemple que le principe des tiroirs (en propositionnel) a des preuves de taille polynomiale avec coupure, et seulement des preuves de taille exponentielle sans. Les lemmes sont des raccourcis efficaces ; les éliminer rend la preuve plus explicite, mais plus longue.",
        },
        {
          b: "histoire",
          titre: "Gentzen, 1934-1935",
          t: "Gerhard Gentzen, alors étudiant de Bernays à Göttingen, publie en 1934-1935 les *Recherches sur la déduction logique*, où il introduit à la fois la déduction naturelle (systèmes NJ et NK) et le calcul des séquents (LJ et LK) ; il ne conserve ces derniers que pour pouvoir énoncer et prouver le Hauptsatz (« théorème principal »). Le nom « séquent » (*Sequenz*) est de lui. Gentzen est mort en 1945, en détention à Prague.",
        },
      ],
    },
    {
      id: "liens",
      titre: "Les séquents face aux autres méthodes",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Arbres de réfutation", t: "Un arbre pour $Γ ∪ {¬φ}$ est un calcul des séquents pour $Γ ⊢ φ$, lu à l'envers et avec les formules de droite niées et passées à gauche. Une branche fermée correspond à un axiome ; une branche ouverte à une feuille ouverte. Les règles sont les mêmes : l'une est une écriture compacte de l'autre." },
            { titre: "Déduction naturelle", t: "Les règles d'introduction correspondent, à peu près, aux règles à droite (→D est →I) et les règles d'élimination aux règles à gauche. NK a un seul côté droit (une formule) et traite les hypothèses à part ; dans LK, tout est dans le séquent. Le calcul des séquents est plus commode pour les recherches automatiques, la déduction naturelle pour écrire des preuves lisibles." },
            { titre: "Le calcul monolatère", t: "Si on met les formules sous forme normale négative, on peut tout passer à droite et on n'a plus qu'un côté : $⊢ Γ$. Les règles se réduisent à l'axiome $⊢ Γ, p, ¬p$, à ∧ (deux prémisses) et à ∨ (une prémisse). C'est la version de Schütte et de Tait, la plus économique." },
            { titre: "Résolution", t: "La résolution est un calcul des séquents où toutes les formules sont des clauses et où la seule règle est une coupure sur un littéral : elle recourt à la coupure, mais seulement sur des variables (voir le chapitre suivant)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Un séquent $Γ ⊢ Δ$ dit : si tout $Γ$ est vrai, un des $Δ$ est vrai.",
            "G3 : règles réversibles et structurelles intégrées ; chaque règle supprime un connecteur.",
            "LK : affaiblissement, contraction, échange et coupure sont des règles à part.",
            "Recherche de bas en haut : toujours terminée ; une feuille ouverte donne un contre-exemple.",
            "Hauptsatz : la coupure est éliminable ; d'où la propriété de la sous-formule et la cohérence.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "s35",
      niveau: 1,
      notions: ["axiomes", "sequent"],
      type: "sequent",
      s: "p, ¬p ⊢ q",
      explication: "Les hypothèses se contredisent : le séquent est valide quel que soit le succédent. Une seule règle, ¬G, fait apparaître $p$ des deux côtés.",
    },
    {
      id: "s1",
      niveau: 1,
      notions: ["axiomes", "recherche"],
      type: "sequent",
      s: "p, q ⊢ p ∧ q",
    },
    {
      id: "s2",
      niveau: 1,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p ∧ q ⊢ p",
    },
    {
      id: "s3",
      niveau: 1,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p ⊢ p ∨ q",
    },
    {
      id: "s4",
      niveau: 1,
      notions: ["axiomes", "sequent"],
      type: "sequent",
      s: "⊢ p → p",
    },
    {
      id: "s21",
      niveau: 1,
      notions: ["sequent"],
      type: "equivalence",
      a: "p ∧ q → r",
      b: "p → (q → r)",
      consigne: "Les séquents $p, q ⊢ r$ et $p ⊢ q → r$ disent la même chose : vérifie-le sur les formules correspondantes.",
    },
    {
      id: "s24",
      niveau: 1,
      notions: ["sequent"],
      type: "qcm",
      question: "Comment se lit le séquent $p, q ⊢ r, s$ ?",
      options: [
        { t: "Si $p$ et $q$ sont vraies, alors $r$ ou $s$ est vraie.", juste: true, pourquoi: "À gauche la virgule est un « et » ; à droite c'est un « ou »." },
        { t: "Si $p$ et $q$ sont vraies, alors $r$ et $s$ sont vraies.", pourquoi: "À droite, la virgule signifie « ou », pas « et »." },
        { t: "Si $p$ ou $q$ est vraie, alors $r$ ou $s$ est vraie.", pourquoi: "À gauche, la virgule signifie « et » : toutes les hypothèses doivent être vraies." },
      ],
    },
    {
      id: "s36",
      niveau: 2,
      notions: ["regles", "g3"],
      type: "sequent",
      s: "⊢ ¬(p ∧ ¬p)",
      explication: "Le principe de non-contradiction : ¬D, puis ∧G, puis ¬G font apparaître $p$ des deux côtés.",
    },
    {
      id: "s37",
      niveau: 2,
      notions: ["sequent"],
      type: "vraifaux",
      affirmation: "Le séquent vide $⊢$ (sans hypothèse ni conclusion) est valide.",
      juste: false,
      pourquoi: "Il dirait : « si toutes les formules d'une liste vide sont vraies (c'est toujours le cas), alors l'une des formules d'une liste vide est vraie » : une disjonction vide est fausse. Aucune valuation ne le rend vrai, il n'est donc jamais valide.",
    },
    {
      id: "s5",
      niveau: 2,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p → q, p ⊢ q",
    },
    {
      id: "s6",
      niveau: 2,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p → q, ¬q ⊢ ¬p",
    },
    {
      id: "s7",
      niveau: 2,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p ∨ q, ¬p ⊢ q",
    },
    {
      id: "s8",
      niveau: 2,
      notions: ["regles", "g3"],
      type: "sequent",
      s: "¬(p ∨ q) ⊢ ¬p ∧ ¬q",
    },
    {
      id: "s9",
      niveau: 2,
      notions: ["contre-exemple", "terminaison"],
      type: "sequent",
      s: "p ∨ q ⊢ p ∧ q",
      consigne: "Ce séquent n'est pas valide : décompose-le jusqu'à une feuille ouverte et lis le contre-exemple.",
    },
    {
      id: "s22",
      niveau: 2,
      notions: ["sequent", "contre-exemple"],
      type: "validite",
      premisses: ["p ∨ q"],
      conclusion: "p ∧ q",
      consigne: "Le séquent $p ∨ q ⊢ p ∧ q$ est-il valide ? Donne un contre-exemple.",
    },
    {
      id: "s23",
      niveau: 2,
      notions: ["sequent"],
      type: "statut",
      formule: "(p → q) ∨ (q → p)",
      consigne: "Le séquent $⊢ (p → q) ∨ (q → p)$ est valide exactement si cette formule est une tautologie.",
    },
    {
      id: "s25",
      niveau: 2,
      notions: ["regles"],
      type: "qcm",
      question: "Quelle règle de décomposition de bas en haut a **deux** prémisses ?",
      plusieurs: true,
      options: [
        { t: "La conjonction à droite (∧D)", juste: true, pourquoi: "Il faut prouver chaque conjoint séparément." },
        { t: "La disjonction à gauche (∨G)", juste: true, pourquoi: "Raisonnement par cas : on suppose tour à tour chaque disjoint." },
        { t: "La conjonction à gauche (∧G)", pourquoi: "Les deux conjoints deviennent simplement deux hypothèses : une seule prémisse." },
        { t: "La disjonction à droite (∨D)", pourquoi: "Les deux disjoints deviennent deux conclusions possibles : une seule prémisse." },
      ],
    },
    {
      id: "s26",
      niveau: 2,
      notions: ["regles"],
      type: "nombre",
      question: "On applique la règle →G (implication à gauche) à un séquent dont la formule principale est une implication. Combien de séquents prémisses obtient-on ?",
      reponse: 2,
      pourquoi: "→G a deux prémisses : l'une établit l'antécédent (à droite), l'autre utilise le conséquent (à gauche).",
    },
    {
      id: "s28",
      niveau: 2,
      notions: ["g3", "lk"],
      type: "vraifaux",
      affirmation: "Dans G3, les règles sont réversibles : si la conclusion est valide, chaque prémisse l'est aussi.",
      juste: true,
      pourquoi: "C'est la propriété centrale de G3 : on peut décomposer les formules dans n'importe quel ordre sans jamais perdre la possibilité de prouver un séquent valide.",
    },
    {
      id: "sy25",
      niveau: 2,
      notions: [
        "fleches-sequent"
      ],
      type: "vraifaux",
      affirmation: "Dans un séquent « $p ⊢ q$ », le signe $⊢$ est le connecteur de l'implication, et « $p ⊢ q$ » est la même formule que $p → q$.",
      juste: false,
      pourquoi: "Le signe du séquent sépare deux listes de formules : ce n'est pas un connecteur, et $p ⊢ q$ n'est pas une formule. Le lien avec l'implication est un théorème : le séquent $p ⊢ q$ est valide exactement quand $p → q$ est une tautologie."
    },
    {
      id: "s10",
      niveau: 3,
      notions: ["contre-exemple", "recherche"],
      type: "sequent",
      s: "p → q ⊢ q → p",
      consigne: "Valide ou non ? Si non, quelle valuation est un contre-exemple ?",
    },
    {
      id: "s11",
      niveau: 3,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "¬(p ∧ q) ⊢ ¬p ∨ ¬q",
    },
    {
      id: "s12",
      niveau: 3,
      notions: ["regles", "g3"],
      type: "sequent",
      s: "⊢ ((p → q) → p) → p",
      consigne: "La loi de Peirce : prouve-la dans le calcul à succédent multiple.",
    },
    {
      id: "s13",
      niveau: 3,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p → (q → r) ⊢ (p → q) → (p → r)",
    },
    {
      id: "s14",
      niveau: 3,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p → q, r → s ⊢ (p ∧ r) → (q ∧ s)",
    },
    {
      id: "s15",
      niveau: 3,
      notions: ["regles"],
      type: "sequent",
      s: "p ⊕ q ⊢ ¬(p ↔ q)",
    },
    {
      id: "s27",
      niveau: 3,
      notions: ["terminaison"],
      type: "nombre",
      question: "Combien d'occurrences de connecteurs contient le séquent $¬(p ∧ q) ⊢ ¬p ∨ ¬q$ ? Ce nombre borne la hauteur de tout arbre de recherche de preuve.",
      reponse: 5,
      pourquoi: "À gauche : $¬$ et $∧$ (2). À droite : $∨$, $¬$, $¬$ (3). Chaque règle en supprime un exactement, donc une branche compte au plus 5 pas.",
    },
    {
      id: "s29",
      niveau: 3,
      notions: ["lk", "g3"],
      type: "qcm",
      question: "Quelles règles sont **structurelles** dans LK (c'est-à-dire sans connecteur) ?",
      plusieurs: true,
      options: [
        { t: "L'affaiblissement", juste: true, pourquoi: "Il ajoute une formule inutile, sans en toucher aucune." },
        { t: "La contraction", juste: true, pourquoi: "Elle fond deux copies d'une formule en une." },
        { t: "La coupure", juste: true, pourquoi: "Elle ne décompose aucun connecteur : elle combine deux preuves autour d'une formule." },
        { t: "La disjonction à gauche", pourquoi: "C'est une règle logique : elle introduit le connecteur $∨$." },
      ],
    },
    {
      id: "s30",
      niveau: 3,
      notions: ["coupure", "sous-formule"],
      type: "vraifaux",
      affirmation: "Dans une preuve sans coupure de $φ ⊢ ψ$, toute formule qui apparaît est une sous-formule de $φ$ ou de $ψ$.",
      juste: true,
      pourquoi: "C'est la propriété de la sous-formule : les règles logiques ne font que décomposer, et les axiomes ne créent aucune formule nouvelle.",
    },
    {
      id: "s31",
      niveau: 3,
      notions: ["coupure"],
      type: "vraifaux",
      affirmation: "Le théorème d'élimination des coupures dit que la coupure est inutile pour obtenir une preuve courte.",
      juste: false,
      pourquoi: "Il dit seulement que tout séquent démontrable avec coupure l'est aussi sans. Mais la preuve sans coupure peut être beaucoup plus longue : les lemmes sont des raccourcis efficaces.",
    },
    {
      id: "sy26",
      niveau: 3,
      notions: [
        "fleches-sequent"
      ],
      type: "qcm",
      question: "Dans le texte de Gentzen (1934) comme dans beaucoup de manuels modernes, la flèche entre l'antécédent et le succédent d'un séquent est notée « → » ou « ⇒ ». Pourquoi beaucoup d'auteurs préfèrent-ils ⇒ ?",
      options: [
        {
          t: "Pour ne pas la confondre avec le connecteur $→$ de l'implication, qui se place dans les formules.",
          juste: true,
          pourquoi: "La flèche du séquent est un signe du métalangage ; on la distingue du connecteur par une écriture différente."
        },
        {
          t: "Parce que ⇒ est un connecteur plus fort que $→$.",
          pourquoi: "Aucun connecteur ne s'appelle ainsi : ⇒ n'est pas dans le langage des formules."
        },
        {
          t: "Parce que ⇒ exprime la dérivabilité dans un système donné, alors que → exprime la validité.",
          pourquoi: "Ni l'un ni l'autre n'exprime la dérivabilité ; c'est le rôle de $⊢$ dans « $Γ ⊢ φ$ ». Le choix entre → et ⇒ est une affaire de typographie."
        },
        {
          t: "Parce que la flèche du séquent doit toujours être dirigée vers la gauche.",
          pourquoi: "Elle est toujours dirigée de l'antécédent vers le succédent, quelle que soit l'écriture."
        }
      ]
    },
    {
      id: "s16",
      niveau: 4,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "p ↔ q, q ↔ r ⊢ p ↔ r",
    },
    {
      id: "s17",
      niveau: 4,
      notions: ["regles", "g3"],
      type: "sequent",
      s: "(p → q) ∧ (r → s), p ∨ r ⊢ q ∨ s",
      consigne: "Le dilemme constructif.",
    },
    {
      id: "s18",
      niveau: 4,
      notions: ["regles", "recherche"],
      type: "sequent",
      s: "⊢ (p ∧ q → r) ↔ (p → (q → r))",
    },
    {
      id: "s32",
      niveau: 4,
      notions: ["coupure", "sous-formule"],
      type: "qcm",
      question: "Pourquoi la propriété de la sous-formule rend-elle la recherche de preuve automatique possible ?",
      options: [
        { t: "À chaque pas, les seules formules à considérer sont celles du séquent : il n'y a rien à inventer.", juste: true, pourquoi: "Avec la coupure, il faudrait deviner une formule intermédiaire parmi une infinité ; sans elle, le choix est fini." },
        { t: "Parce que toutes les preuves sont de longueur constante.", pourquoi: "Faux : la taille d'une preuve peut être exponentielle." },
        { t: "Parce que la règle d'affaiblissement est toujours disponible.", pourquoi: "L'affaiblissement ne détermine rien : il n'a pas de rôle dans la décision de la recherche." },
      ],
    },
    {
      id: "s33",
      niveau: 4,
      notions: ["liens", "sous-formule"],
      type: "qcm",
      question: "Que devient, dans le calcul des séquents, une branche fermée d'un arbre de réfutation de $Γ ∪ {¬φ}$ ?",
      options: [
        { t: "Une feuille qui est un axiome du séquent $Γ ⊢ φ$.", juste: true, pourquoi: "La contradiction trouvée (une formule et sa négation) devient une formule présente des deux côtés du séquent." },
        { t: "Une application de la règle de coupure.", pourquoi: "Les arbres, comme les preuves de G3, sont sans coupure." },
        { t: "Une feuille ouverte qui donne un contre-exemple.", pourquoi: "Cela correspond à une branche ouverte, non fermée." },
      ],
    },
    {
      id: "s34",
      niveau: 4,
      notions: ["liens", "lk"],
      type: "vraifaux",
      affirmation: "En logique intuitionniste, on restreint le séquent à au plus une formule à droite, et c'est pour cela que le tiers exclu $⊢ p ∨ ¬p$ n'y est pas démontrable.",
      juste: true,
      pourquoi: "Avec au plus une formule à droite, on ne peut pas poser $p$ et $¬p$ côte à côte comme dans la preuve classique ; le calcul LJ ne démontre pas $p ∨ ¬p$.",
    },
    {
      id: "s19",
      niveau: 5,
      notions: ["regles", "terminaison"],
      type: "sequent",
      s: "(p → q) → r ⊢ (p → r) ∨ (q → r)",
    },
    {
      id: "s20",
      niveau: 5,
      notions: ["contre-exemple", "g3"],
      type: "sequent",
      s: "(p → q) ∨ (q → r) ⊢ p ∧ r",
      consigne: "Le séquent est-il valide ? Donne un contre-exemple s'il ne l'est pas.",
    },
  ],
};
