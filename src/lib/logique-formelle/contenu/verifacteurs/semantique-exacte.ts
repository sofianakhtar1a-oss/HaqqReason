import type { Chapitre } from "../types";

export const semantiqueExacte: Chapitre = {
  id: "semantique-exacte",
  titre: "La sémantique exacte des vérifacteurs",
  resume:
    "Espaces d'états, fusion, vérification et falsification exactes, inexactes et lâches ; la disjonction inclusive ; ensembles convexes ; la conséquence exacte et ce qu'elle fait perdre.",
  notions: [
    { id: "espace", nom: "Espace d'états : partie et fusion" },
    { id: "fusion-prop", nom: "Propriétés de la fusion (idempotence, commutativité, associativité)" },
    { id: "possible", nom: "États possibles et impossibles, compatibilité, mondes" },
    { id: "modele", nom: "Modèle : vérifacteurs et falsifacteurs des atomes" },
    { id: "clauses", nom: "Clauses exactes de ¬, ∧, ∨ pour la vérification et la falsification" },
    { id: "non-incl", nom: "Disjonction non inclusive" },
    { id: "incl", nom: "Disjonction inclusive (et conjonction inclusive pour la falsification)" },
    { id: "calcul", nom: "Calculer les vérifacteurs d'une formule pas à pas" },
    { id: "absorption", nom: "Pourquoi p ∨ (p ∧ q) et p n'ont pas les mêmes vérifacteurs" },
    { id: "inexact", nom: "Vérification inexacte" },
    { id: "lache", nom: "Vérification lâche" },
    { id: "convexe", nom: "Ensembles convexes, ensembles clos, clôture" },
    { id: "cons-exacte", nom: "Conséquence exacte" },
    { id: "cons-inexacte", nom: "Conséquence inexacte" },
    { id: "pertes", nom: "Ce qui se perd : élimination de ∧, absorption, affaiblissement, contraction" },
    { id: "mereo", nom: "Espaces d'états et méréologie" },
    { id: "hyper", nom: "Hyperintensionnalité du contenu" },
  ],
  sections: [
    {
      id: "pourquoi",
      titre: "Des mondes aux états : pourquoi une sémantique exacte",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents de cette logique ont posé la question : qu'est-ce qui rend une phrase vraie ? Il reste à en faire une **théorie formelle**, avec des clauses précises, des calculs et des théorèmes. C'est le travail de la **sémantique exacte** (on dit aussi sémantique des vérifacteurs, *truthmaker semantics*), surtout due à Kit Fine. Ce chapitre en donne les définitions et les propriétés ; le suivant, « Vérifacteurs et logique », la relie à la logique FDE, à la pertinence, à l'analytique d'Angell et à l'argument de la fronde.",
        },
        {
          b: "p",
          t: "Point de départ : la sémantique des mondes possibles (voir la logique « Logique modale ») identifie le contenu d'une phrase à l'ensemble des mondes où elle est vraie. Deux phrases vraies dans les mêmes mondes ont alors le même contenu. C'est trop grossier dès qu'on s'intéresse à ce qui **rend** vrai. Prends $p$ = « Zayd est médecin » et $q$ = « il pleut ». Les phrases $p$ et $p ∨ (p ∧ q)$ sont vraies dans exactement les mêmes mondes, mais ce qui rend vraie la seconde peut être, au choix, que Zayd est médecin, ou que Zayd est médecin *et* qu'il pleut : la pluie fait partie de ce dont la seconde phrase parle, pas la première. Une sémantique par mondes ne voit pas cette différence ; on dit qu'elle est trop **intensionnelle** et qu'il faut une sémantique **hyperintensionnelle**, qui distingue des phrases nécessairement équivalentes.",
        },
        {
          b: "p",
          t: "L'idée de la sémantique exacte est de remplacer le monde entier, point d'évaluation unique, par des **états** de toutes tailles : un état n'est pas un monde complet, c'est une portion de réalité, qui peut être minuscule (l'état où cette tasse est sur cette table) ou énorme. Une phrase est vérifiée **exactement** par un état quand cet état est *tout entier* pertinent pour sa vérité : il la rend vraie, sans rien d'inutile en plus. Que ces états soient des faits, des états de choses, des tropes ou autre chose, c'est la question métaphysique traitée dans le chapitre « Qui sont les vérifacteurs ? » ; ici on ne retient que leur **structure** : ils ont des parties, et ils se composent.",
        },
        {
          b: "histoire",
          titre: "les repères de la sémantique exacte",
          t: [
            "Bas van Fraassen, « Facts and Tautological Entailments » (*The Journal of Philosophy*, 1969) : première sémantique où des faits vérifient et falsifient des phrases (le cours en donne une reconstruction, non une traduction fidèle) ; on en parle dans le chapitre « Vérifacteurs et logique ».",
            "Kit Fine, « Counterfactuals without Possible Worlds » (*The Journal of Philosophy*, 2012) : la sémantique exacte est appliquée aux conditionnels contrefactuels, où l'antécédent se lit par ses vérifacteurs.",
            "Kit Fine, « Truth-Maker Semantics for Intuitionistic Logic » (*Journal of Philosophical Logic*, 2014), puis « A Theory of Truthmaker Content I : Conjunction, Disjunction and Negation » et « II : Subject-matter, Common Content, Remainder and Ground » (*Journal of Philosophical Logic*, 2017), et « Truthmaker Semantics » dans le *Companion to the Philosophy of Language* (Hale, Wright et Miller éd., 2017) : la présentation de référence.",
            "Kit Fine et Mark Jago, « Logic for Exact Entailment » (*The Review of Symbolic Logic*, 2019) : la logique de la conséquence exacte, axiomatisée et prouvée complète.",
          ],
        },
        {
          b: "rem",
          titre: "notations de ce chapitre",
          t: [
            "Les états se nomment par des lettres en italique : *a*, *b*, *c*, *d*. Un état composé s'écrit en les accolant (*ab* est la fusion de *a* et de *b*), et la fusion de deux états *s* et *t* se note *s ⊔ t*. La relation de partie se note *s ⊑ t* (« s est une partie de t »).",
            "L'ensemble des **vérifacteurs exacts** de $φ$ se note *V(φ)* et l'ensemble de ses **falsifacteurs exacts** *F(φ)*. La relation « l'état *s* vérifie exactement $φ$ » s'écrit $s ⊩ φ$ : *V(φ)* est l'ensemble des états *s* tels que $s ⊩ φ$. La falsification exacte, elle, s'écrit *s ⊣ φ*. Les lettres de phrase $p$, $q$, $r$ sont les atomes.",
          ],
        },
      ],
    },
    {
      id: "espaces",
      titre: "Les espaces d'états : partie, fusion, possibilité",
      blocs: [
        {
          b: "def",
          titre: "espace d'états",
          t: [
            "Un **espace d'états** est un couple formé d'un ensemble non vide $S$ (les **états**) et d'une relation *⊑* sur $S$, la relation de **partie**, qui est un ordre partiel (réflexif, antisymétrique, transitif), telle que toute famille non vide d'états possède une **borne supérieure**, c'est-à-dire un plus petit état dont chaque membre de la famille est une partie.",
            "Cette borne supérieure est la **fusion** de la famille. La fusion de deux états *s* et *t* se note *s ⊔ t*, celle d'une famille $T$ se note *⊔T*.",
          ],
        },
        {
          b: "thm",
          nom: "propriétés de la fusion",
          t: "Dans un espace d'états : la fusion est **idempotente** (*s ⊔ s = s*), **commutative** (*s ⊔ t = t ⊔ s*), **associative** (*(s ⊔ t) ⊔ u = s ⊔ (t ⊔ u)*), et *s ⊑ t* si et seulement si *s ⊔ t = t*.",
          preuve: [
            "*s ⊔ s* est la borne supérieure de la famille {*s*}, qui est *s* elle-même. *s ⊔ t* est la borne supérieure de {*s*, *t*}, famille qui ne dépend pas de l'ordre où on l'écrit : d'où la commutativité.",
            "Pour l'associativité, les deux membres sont la borne supérieure de {*s*, *t*, *u*} : un état est au-dessus de *s ⊔ t* et de *u* si et seulement s'il est au-dessus de *s*, de *t* et de *u*, et de même de l'autre côté ; deux états qui ont les mêmes majorants sont égaux, par antisymétrie.",
            "Si *s ⊑ t*, alors *t* majore {*s*, *t*}, et tout majorant de cette famille majore *t* : *t* est la plus petite borne, donc *s ⊔ t = t*. Réciproquement, si *s ⊔ t = t*, alors *s ⊑ s ⊔ t = t*.",
          ],
        },
        {
          b: "ex",
          titre: "un espace à quatre briques",
          t: [
            "Prends quatre briques *a*, *b*, *c*, *d* et pour états toutes les parties **non vides** de {*a*, *b*, *c*, *d*}, écrites en accolant les lettres : *a*, *ab*, *abc*, *abcd*… Il y en a 2⁴ − 1 = 15. L'ordre de partie est l'inclusion, la fusion est la réunion : *ab ⊔ bc = abc*. Toute famille non vide a bien une réunion, qui est son plus petit majorant. C'est l'espace de tous les exemples de ce chapitre ; on l'appelle l'**espace E**.",
            "Ici, il n'y a pas d'état nul : une famille *vide* n'a pas de borne supérieure imposée par la définition. Fine admet qu'un espace d'états ait un état nul (partie de tous les états, fusion de la famille vide) ou n'en ait pas ; cela ne change rien à ce qui suit.",
          ],
        },
        {
          b: "def",
          titre: "états possibles, compatibilité, mondes",
          t: [
            "Dans un espace **modalisé**, certains états sont **possibles** : l'ensemble $P$ des états possibles est non vide et **clos vers le bas** (une partie d'un état possible est possible). Les autres états sont **impossibles**.",
            "Deux états sont **compatibles** quand leur fusion est possible. Un **monde** est un état possible *maximal* : tout état possible compatible avec lui en est une partie.",
          ],
        },
        {
          b: "ex",
          titre: "les états possibles de l'espace E",
          t: [
            "Dans $E$, décrétons que *a* et *c* s'excluent l'un l'autre, et que *b* et *d* s'excluent l'un l'autre : un état est possible quand il ne contient ni à la fois *a* et *c*, ni à la fois *b* et *d*. Sur les 15 états, **8** sont possibles : *a*, *b*, *c*, *d*, *ab*, *ad*, *bc*, *cd*. Les 7 autres (*ac*, *bd*, *abc*, *abd*, *acd*, *bcd*, *abcd*) sont impossibles.",
            "Les **mondes** sont les états possibles maximaux : *ab*, *ad*, *bc*, *cd*. Il y en a 4. L'état *ac*, fusion de deux états possibles incompatibles, est impossible, bien que chacune de ses parties (*a* et *c*) soit possible.",
          ],
        },
        {
          b: "piege",
          titre: "impossible n'est pas faux, et un état n'est pas un monde",
          t: [
            "Un état **impossible** n'est pas un état « faux » : ce n'est pas qu'il s'oppose à la réalité, c'est qu'il ne pourrait pas être entièrement réalisé. Les états ne sont d'ailleurs ni vrais ni faux : ce sont les *phrases* qui sont vraies ou fausses, et les états qui les vérifient ou les falsifient.",
            "Les impossibles servent à une chose précise : donner des vérifacteurs aux contradictions (la phrase $p ∧ ¬p$ est vérifiée par la fusion d'un vérifacteur de $p$ et d'un falsifacteur de $p$, qui est un état impossible quand ils sont incompatibles). Ils sont donc la contrepartie, du côté des états, de ce que la logique classique appelle « n'avoir aucun modèle ».",
          ],
        },
      ],
    },
    {
      id: "modeles",
      titre: "Les modèles et les clauses exactes",
      blocs: [
        {
          b: "def",
          titre: "modèle (bilatéral)",
          t: "Un **modèle** est un espace d'états (modalisé ou non) muni d'une **valuation** qui associe à chaque atome $p$ deux ensembles d'états : l'ensemble *V(p)* de ses **vérifacteurs exacts** et l'ensemble *F(p)* de ses **falsifacteurs exacts**. La sémantique est dite **bilatérale** parce qu'elle traite la vérification et la falsification comme deux relations indépendantes, et non comme l'une le complément de l'autre : un atome peut n'avoir ni vérifacteur ni falsifacteur, ou les deux sortes à la fois. (Ces ensembles sont, en général, non vides ; on autorise pourtant le vide, qui servira à comparer avec la logique classique.)",
        },
        {
          b: "ex",
          titre: "le modèle de travail W",
          t: [
            "Sur l'espace E, voici le modèle W, utilisé dans tout le chapitre. *V(p) = {a}*, *F(p) = {c}* : l'état *a* rend $p$ vraie, l'état *c* la rend fausse. *V(q) = {b}*, *F(q) = {d}*. *V(r) = {b, c}*, *F(r) = {a, d}* : $r$ a deux vérifacteurs distincts, et les états *a* et *d* la falsifient.",
            "Lis ce modèle avec le sens qu'on veut : par exemple $p$ = « Zayd est médecin » vérifiée par l'état *a* (Zayd exerce à Laval), falsifiée par l'état *c* (Zayd n'a aucun diplôme), etc. Les états *a* et *c* s'excluent, puisque l'état *ac* est impossible.",
          ],
        },
        {
          b: "p",
          t: "Voici maintenant les **clauses exactes**. Elles définissent, par récurrence sur la formule, la relation $s ⊩ φ$ (l'état *s* **vérifie exactement** $φ$) et la relation *s ⊣ φ* (*s* **falsifie exactement** $φ$). Pour la négation, elles échangent les deux relations. Pour la conjonction, un vérifacteur est la **fusion** de vérifacteurs des deux conjoints : le tout a besoin de ses deux morceaux. Pour la disjonction **non inclusive** (la variante inclusive est donnée plus bas), un vérifacteur est un vérifacteur d'un des deux disjoints.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Atome", t: "$s ⊩ p$ si et seulement si *s ∈ V(p)* ; *s ⊣ p* si et seulement si *s ∈ F(p)*." },
            { titre: "Négation", t: "$s ⊩ ¬φ$ si et seulement si *s ⊣ φ* ; *s ⊣ ¬φ* si et seulement si $s ⊩ φ$. Les vérifacteurs de $¬φ$ sont les falsifacteurs de $φ$, et inversement." },
            { titre: "Conjonction", t: "$s ⊩ φ ∧ ψ$ si et seulement si *s = t₁ ⊔ t₂* avec $t₁ ⊩ φ$ et $t₂ ⊩ ψ$. *s ⊣ φ ∧ ψ* si et seulement si *s ⊣ φ* ou *s ⊣ ψ* : une seule fausseté suffit." },
            { titre: "Disjonction non inclusive", t: "$s ⊩ φ ∨ ψ$ si et seulement si $s ⊩ φ$ ou $s ⊩ ψ$. *s ⊣ φ ∨ ψ* si et seulement si *s = t₁ ⊔ t₂* avec *t₁ ⊣ φ* et *t₂ ⊣ ψ* : pour falsifier une disjonction, il faut falsifier les deux disjoints." },
          ],
        },
        {
          b: "rem",
          titre: "la dualité",
          t: "Les clauses de falsification sont **exactement les clauses de vérification de l'opérateur dual** : falsifier $φ ∧ ψ$ se fait comme on vérifie $φ ∨ ψ$, et falsifier $φ ∨ ψ$ comme on vérifie $φ ∧ ψ$. C'est la raison profonde des lois de De Morgan dans cette sémantique : on ne les postule pas, elles découlent de la symétrie entre vérifier et falsifier.",
        },
        {
          b: "thm",
          nom: "les lois exactes",
          t: [
            "Pour toutes formules $φ$, $ψ$, $χ$ et tout modèle, les ensembles de vérifacteurs vérifient : *V(¬¬φ) = V(φ)* ; *V(¬(φ ∧ ψ)) = V(¬φ ∨ ¬ψ)* ; *V(¬(φ ∨ ψ)) = V(¬φ ∧ ¬ψ)* ; *V(φ ∧ ψ) = V(ψ ∧ φ)* ; *V(φ ∨ ψ) = V(ψ ∨ φ)* ; *V(φ ∧ (ψ ∧ χ)) = V((φ ∧ ψ) ∧ χ)* ; *V(φ ∧ (ψ ∨ χ)) = V((φ ∧ ψ) ∨ (φ ∧ χ))*. Les mêmes égalités valent pour les falsifacteurs, **sauf la dernière** (la distribution de ∧ sur ∨), qui échoue pour les falsifacteurs.",
            "Mais *V(φ ∨ (ψ ∧ χ))* n'est pas, en général, égal à *V((φ ∨ ψ) ∧ (φ ∨ χ))* : la distribution de ∨ sur ∧ échoue pour les vérifacteurs.",
          ],
          preuve: [
            "La double négation : les clauses échangent deux fois vérification et falsification. De Morgan : *V(¬(φ ∧ ψ)) = F(φ ∧ ψ) = F(φ) ∪ F(ψ) = V(¬φ) ∪ V(¬ψ) = V(¬φ ∨ ¬ψ)* ; de même *V(¬(φ ∨ ψ)) = F(φ) ⊔ F(ψ) = V(¬φ) ⊔ V(¬ψ) = V(¬φ ∧ ¬ψ)*, où *X ⊔ Y* désigne l'ensemble des fusions *x ⊔ y* avec *x ∈ X* et *y ∈ Y*. La commutativité et l'associativité de ∧ viennent de celles de la fusion ; celles de ∨ de la réunion.",
            "Distribution sur les vérifacteurs : *V(φ ∧ (ψ ∨ χ)) = V(φ) ⊔ (V(ψ) ∪ V(χ)) = (V(φ) ⊔ V(ψ)) ∪ (V(φ) ⊔ V(χ)) = V((φ ∧ ψ) ∨ (φ ∧ χ))*, car la fusion se distribue sur la réunion.",
            "Pour les falsifacteurs, un contre-exemple dans W : *F(p ∧ (q ∨ r)) = F(p) ∪ (F(q) ⊔ F(r)) = {c} ∪ {d ⊔ a, d} = {c, ad, d}* alors que *F((p ∧ q) ∨ (p ∧ r)) = (F(p) ∪ F(q)) ⊔ (F(p) ∪ F(r)) = {c, d} ⊔ {c, a, d} = {c, ac, cd, ad, d}* : l'état *cd* (fusion de deux falsifacteurs) falsifie la seconde formule et non la première. La non-distribution de ∨ sur ∧ pour les vérifacteurs se voit de même : *V(p ∨ (q ∧ r))* contient *a*, *bc* et *b*, alors que *V((p ∨ q) ∧ (p ∨ r))* contient en plus *ab*, *ac*, *bc*…",
          ],
        },
        {
          b: "piege",
          titre: "« inclusive » n'a pas ici son sens habituel",
          t: "Dans la logique classique, « ou inclusif » s'oppose à « ou exclusif » (voir le chapitre « Les connecteurs, un par un » de la logique propositionnelle). Ici, **les deux** disjonctions (inclusive et non inclusive) sont vraies quand l'un des deux disjoints est vrai ; elles ne diffèrent que par leurs **vérifacteurs** : l'inclusive admet en plus comme vérifacteur la fusion d'un vérifacteur de chaque disjoint (« tous les deux, ensemble »). Il n'est donc nullement question de ⊕.",
        },
        {
          b: "def",
          titre: "disjonction inclusive",
          t: [
            "La **disjonction inclusive** a les clauses de vérification suivantes : $s ⊩ φ ∨ ψ$ si et seulement si $s ⊩ φ$, ou $s ⊩ ψ$, ou *s = t₁ ⊔ t₂* avec $t₁ ⊩ φ$ et $t₂ ⊩ ψ$. Autrement dit *V(φ ∨ ψ) = V(φ) ∪ V(ψ) ∪ (V(φ) ⊔ V(ψ))*.",
            "Par dualité, la **conjonction inclusive** (pour la falsification seulement) a pour falsifacteurs ceux de l'un des deux conjoints **et** les fusions d'un falsifacteur de chaque : *F(φ ∧ ψ) = F(φ) ∪ F(ψ) ∪ (F(φ) ⊔ F(ψ))*. La vérification de ∧ et la falsification de ∨ sont inchangées. Quand on dit « sémantique inclusive », on parle de ces deux clauses ensemble.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi les deux variantes ? La non inclusive est celle de van Fraassen et de Fine (2012) : un vérifacteur de « p ou q » est ce qui rend vraie l'*un* des deux disjoints. L'inclusive est motivée par la lecture « au moins l'un est vrai » : si $p$ et $q$ sont vraies, les deux états rendent, ensemble, « p ou q » vraie. Elle a aussi l'avantage de garder les ensembles de vérifacteurs **clos** (voir plus loin) quand ceux des atomes le sont, et c'est elle qui sert à caractériser le système AC d'Angell (chapitre « Vérifacteurs et logique »).",
        },
      ],
    },
    {
      id: "calculs",
      titre: "Calculer pas à pas",
      blocs: [
        {
          b: "p",
          t: "Pour calculer les vérifacteurs d'une formule, on descend l'arbre de ses sous-formules jusqu'aux atomes, puis on remonte en appliquant les clauses. On calcule **les deux ensembles** à chaque nœud, car la négation les échange.",
        },
        {
          b: "arbre",
          f: "p ∨ (p ∧ q)",
          legende: "L'arbre de $p ∨ (p ∧ q)$ : on calcule d'abord $p ∧ q$, puis la disjonction.",
        },
        {
          b: "ex",
          titre: "calcul 1 : p ∧ q, p ∨ q et leurs falsifacteurs (modèle W, non inclusif)",
          t: [
            "*V(p ∧ q) = V(p) ⊔ V(q) = {a} ⊔ {b} = {ab}*. Un seul vérifacteur, l'état *ab*.",
            "*F(p ∧ q) = F(p) ∪ F(q) = {c} ∪ {d} = {c, d}*. Deux falsifacteurs : il suffit que $p$ soit fausse (état *c*) ou que $q$ le soit (état *d*).",
            "*V(p ∨ q) = V(p) ∪ V(q) = {a, b}* ; *F(p ∨ q) = F(p) ⊔ F(q) = {c} ⊔ {d} = {cd}*. Un seul falsifacteur : il faut que les deux soient fausses.",
            "Avec la clause inclusive, *V(p ∨ q) = {a, b, ab}* (on ajoute la fusion *a ⊔ b*), et *F(p ∧ q) = {c, d, cd}*.",
          ],
        },
        {
          b: "ex",
          titre: "calcul 2 : une contradiction et un tiers exclu (W)",
          t: [
            "*V(p ∧ ¬p) = V(p) ⊔ V(¬p) = {a} ⊔ F(p) = {a} ⊔ {c} = {ac}*. L'état *ac* est **impossible** : la contradiction a un vérifacteur, mais aucun vérifacteur possible. C'est ce qu'on attend d'une contradiction. Ses falsifacteurs : *F(p ∧ ¬p) = F(p) ∪ F(¬p) = {c} ∪ V(p) = {c, a}*.",
            "*V(p ∨ ¬p) = V(p) ∪ V(¬p) = {a, c}* ; *F(p ∨ ¬p) = F(p) ⊔ F(¬p) = {c} ⊔ {a} = {ac}*. Le tiers exclu n'est falsifié que par un état impossible.",
          ],
        },
        {
          b: "ex",
          titre: "calcul 3 : une formule à trois atomes (W)",
          t: [
            "$p ∧ (q ∨ r)$. D'abord *V(q ∨ r) = {b} ∪ {b, c} = {b, c}* (le vérifacteur *b* est commun aux deux disjoints : l'ensemble n'a qu'un exemplaire). Puis *V(p ∧ (q ∨ r)) = {a} ⊔ {b, c} = {ab, ac}*.",
            "Seul *ab* est possible : *ac* contient à la fois *a* et *c*. La formule a donc 2 vérifacteurs, dont 1 possible.",
            "Les falsifacteurs : *F(q ∨ r) = F(q) ⊔ F(r) = {d} ⊔ {a, d} = {ad, d}* ; puis *F(p ∧ (q ∨ r)) = F(p) ∪ F(q ∨ r) = {c, ad, d}* : 3 falsifacteurs.",
          ],
        },
        {
          b: "ex",
          titre: "calcul 4 : avec une négation en tête (W)",
          t: "$¬(p ∧ q) ∨ r$. *V(¬(p ∧ q)) = F(p ∧ q) = {c, d}*, et *V(r) = {b, c}*. La disjonction non inclusive donne *V(¬(p ∧ q) ∨ r) = {c, d} ∪ {b, c} = {b, c, d}* : 3 vérifacteurs. Pour les falsifacteurs : *F(¬(p ∧ q)) = V(p ∧ q) = {ab}*, *F(r) = {a, d}*, donc *F(¬(p ∧ q) ∨ r) = {ab} ⊔ {a, d} = {ab, abd}*.",
        },
        {
          b: "h",
          t: "Pourquoi p ∨ (p ∧ q) n'a pas les mêmes vérifacteurs que p",
        },
        {
          b: "p",
          t: "En logique classique, $p ∨ (p ∧ q)$ et $p$ sont équivalentes : c'est la loi d'**absorption**. Dans la sémantique exacte, elles ne le sont pas. Dans W : *V(p) = {a}*, mais *V(p ∨ (p ∧ q)) = V(p) ∪ (V(p) ⊔ V(q)) = {a} ∪ {a ⊔ b} = {a, ab}*. Le second ensemble est plus gros : l'état *ab* vérifie exactement la disjonction (par son second disjoint) et ne vérifie pas exactement $p$, puisqu'il contient quelque chose, *b*, qui n'est pas pertinent pour la vérité de $p$. Du côté des falsifacteurs, *F(p) = {c}* alors que *F(p ∨ (p ∧ q)) = F(p) ⊔ (F(p) ∪ F(q)) = {c} ⊔ {c, d} = {c, cd}*.",
        },
        {
          b: "thm",
          nom: "l'absorption échoue",
          t: [
            "Pour tout modèle, *V(φ) ⊆ V(φ ∨ (φ ∧ ψ))* et *V(φ) ⊆ V(φ ∧ (φ ∨ ψ))*, mais l'inclusion inverse peut échouer : dès qu'il existe un vérifacteur *t* de $φ$ et un vérifacteur *u* de $ψ$ tels que *t ⊔ u* ne soit pas un vérifacteur de $φ$, l'état *t ⊔ u* appartient à *V(φ ∨ (φ ∧ ψ))* sans appartenir à *V(φ)*.",
          ],
          preuve:
            "*V(φ ∨ (φ ∧ ψ)) = V(φ) ∪ (V(φ) ⊔ V(ψ))* contient *V(φ)*. Et *V(φ ∧ (φ ∨ ψ)) = V(φ) ⊔ (V(φ) ∪ V(ψ)) ⊇ V(φ) ⊔ V(φ) ⊇ V(φ)*, puisque *t ⊔ t = t*. Pour l'inclusion inverse, tout vérifacteur supplémentaire *t ⊔ u* de la première formule, avec *t ∈ V(φ)* et *u ∈ V(ψ)*, est un vérifacteur de $φ ∨ (φ ∧ ψ)$ ; s'il n'est pas dans *V(φ)* il fournit le contre-exemple. C'est le cas dans W avec *ab*.",
        },
        {
          b: "p",
          t: "Ce que cette différence dit est philosophiquement raisonnable : la phrase « Zayd est médecin, ou Zayd est médecin et il pleut » **parle de la pluie** (de ce qu'elle serait vérifiée par quelque chose qui contient la pluie), la phrase « Zayd est médecin » n'en parle pas. Le chapitre suivant en tire la notion de **sujet** d'une phrase.",
        },
        {
          b: "piege",
          titre: "même p ∧ p peut différer de p",
          t: "Le même phénomène frappe l'idempotence. Si $p$ a deux vérifacteurs *t₁* et *t₂*, alors $p ∧ p$ a pour vérifacteurs *t₁*, *t₂* **et** *t₁ ⊔ t₂*. Dans W, *V(r) = {b, c}* alors que *V(r ∧ r) = {b, c, bc}*. De même, avec la disjonction inclusive, *V(r ∨ r) = {b, c, bc}*. On retrouve l'égalité *V(φ ∧ φ) = V(φ)* seulement quand *V(φ)* est **clos par fusion** (voir plus bas).",
        },
        {
          b: "retenir",
          t: [
            "Un modèle donne, pour chaque atome, des vérifacteurs et des falsifacteurs ; les clauses se calculent par récurrence, les deux ensembles à la fois.",
            "∧ vérifie par **fusion** et falsifie par **réunion** ; ∨ non inclusive vérifie par **réunion** et falsifie par **fusion** ; ¬ **échange** les deux ensembles.",
            "Les lois de De Morgan, la double négation, la commutativité, l'associativité et la distribution de ∧ sur ∨ (sur les vérifacteurs) valent exactement ; l'absorption et l'idempotence de ∧ ne valent pas.",
            "Une contradiction a un vérifacteur impossible ; un tiers exclu a un falsifacteur impossible.",
          ],
        },
      ],
    },
    {
      id: "inexactitude",
      titre: "Vérification inexacte et lâche ; ensembles convexes et clos",
      blocs: [
        {
          b: "p",
          t: "La vérification exacte est très exigeante : tout l'état doit servir. On peut vouloir des notions plus larges, notamment pour retrouver la notion ordinaire de « vrai dans un monde ». Elles se définissent à partir de la vérification exacte et de la relation de partie.",
        },
        {
          b: "ex",
          titre: "trois façons de compter pour la vérité, dans la vie courante",
          t: [
            "Prends la phrase « Il y a du sucre et du lait dans ce café ».",
            "L'état où ce café contient du sucre et du lait la vérifie **exactement** : tout y sert, rien n'est de trop.",
            "L'état où ce café contient du sucre, du lait **et** une cuillère la vérifie **inexactement** : il contient un vérifacteur exact, plus la cuillère, qui n'y est pour rien.",
            "L'état où ce café contient du sucre la vérifie **lâchement** : il est une partie d'un vérifacteur exact ; il contribue à la vérité de la phrase sans y suffire, puisque le lait manque.",
          ],
        },
        {
          b: "def",
          titre: "vérification inexacte",
          t: "Un état *s* **vérifie inexactement** $φ$ quand *s* **contient** un vérifacteur exact de $φ$, c'est-à-dire quand *t ⊑ s* pour un état *t* tel que $t ⊩ φ$. De même, *s* **falsifie inexactement** $φ$ quand il contient un falsifacteur exact de $φ$. L'ensemble des états qui vérifient inexactement $φ$ est la **clôture vers le haut** de *V(φ)*.",
        },
        {
          b: "def",
          titre: "vérification lâche",
          t: "Un état *s* **vérifie lâchement** $φ$ quand *s* est une **partie** d'un vérifacteur exact de $φ$ : il **contribue** à la vérité de $φ$ sans forcément la garantir à lui seul. L'ensemble des états qui vérifient lâchement $φ$ est la **clôture vers le bas** de *V(φ)*. (La terminologie varie un peu d'un auteur à l'autre (« lâche » est une convention de ce cours) ; ce qui compte ici est la distinction entre « contenir un vérifacteur » et « faire partie d'un vérifacteur ».)",
        },
        {
          b: "ex",
          titre: "les trois sortes de vérification dans W",
          t: [
            "Pour $p$ (*V(p) = {a}*) : l'état *a* vérifie exactement ; les états qui contiennent *a* (il y en a 8 : *a*, *ab*, *ac*, *ad*, *abc*, *abd*, *acd*, *abcd*) vérifient inexactement ; seul *a* vérifie lâchement (il n'a pas d'autre partie).",
            "Pour $p ∨ (p ∧ q)$ (*V = {a, ab}*) : l'inexacte est la même que pour $p$ (les 8 états qui contiennent *a*) : l'inexactitude ne voit pas la différence. En revanche, la lâche donne *{a, ab, b}* (les parties de *ab* en plus de *a*) : 3 états, alors que $p$ en a 1. L'état *b* contribue à la vérité de $p ∨ (p ∧ q)$ et pas à celle de $p$.",
          ],
        },
        {
          b: "thm",
          nom: "les clauses inexactes sont celles de la sémantique classique des états",
          t: "Pour la vérification et la falsification **inexactes** (avec la disjonction inclusive ou non), on a : *s* vérifie inexactement $¬φ$ si et seulement s'il falsifie inexactement $φ$ ; *s* vérifie inexactement $φ ∧ ψ$ si et seulement s'il vérifie inexactement $φ$ **et** inexactement $ψ$ ; *s* vérifie inexactement $φ ∨ ψ$ si et seulement s'il vérifie inexactement $φ$ **ou** inexactement $ψ$. Dualement, *s* falsifie inexactement $φ ∧ ψ$ si et seulement s'il falsifie inexactement l'un ou l'autre, et $φ ∨ ψ$ si et seulement s'il falsifie les deux.",
          preuve: [
            "La négation est immédiate. Pour ∧ : si *t₁ ⊔ t₂ ⊑ s* avec $t₁ ⊩ φ$ et $t₂ ⊩ ψ$, alors *t₁ ⊑ s* et *t₂ ⊑ s*. Réciproquement, si *t₁ ⊑ s* et *t₂ ⊑ s* avec $t₁ ⊩ φ$ et $t₂ ⊩ ψ$, alors *t₁ ⊔ t₂ ⊑ s* (car *s* majore {*t₁*, *t₂*}, et *t₁ ⊔ t₂* est le plus petit majorant), et *t₁ ⊔ t₂* vérifie exactement $φ ∧ ψ$.",
            "Pour ∨ : un vérifacteur exact de $φ ∨ ψ$ est un vérifacteur d'un des disjoints, ou (variante inclusive) une fusion *t₁ ⊔ t₂*, qui contient *t₁*, vérifacteur de $φ$. Dans les deux cas, *s* vérifie inexactement $φ$ ou $ψ$ ; la réciproque est immédiate. La falsification se traite par dualité.",
          ],
        },
        {
          b: "p",
          t: "Ce théorème est important : il dit que **la sémantique inexacte est exactement la sémantique par valeurs de vérité à quatre cas** de Belnap et de Dunn, chaque état étant à la fois (ou non) vérifié et (ou non) falsifié. On en tire, dans le chapitre suivant, que la conséquence inexacte est la logique FDE. Pour les quatre valeurs elles-mêmes, voir le chapitre « Les quatre valeurs de Belnap et Dunn » de la logique « Logiques paraconsistantes ».",
        },
        {
          b: "def",
          titre: "ensemble clos, ensemble convexe, clôtures",
          t: [
            "Un ensemble $X$ d'états est **clos** (par fusion) quand la fusion de deux éléments quelconques de $X$ est encore dans $X$ ; la **clôture** de $X$ est le plus petit ensemble clos qui contient $X$ (on y ajoute toutes les fusions finies).",
            "Un ensemble $X$ est **convexe** quand, pour tous *s*, *u* ∈ $X$ et tout état *t* tel que *s ⊑ t ⊑ u*, on a *t* ∈ $X$ : il ne manque aucun état « entre » deux de ses éléments. La **clôture convexe** de $X$ est l'ensemble des états *t* tels que *s ⊑ t ⊑ u* pour deux éléments *s*, *u* de $X$ : c'est le plus petit ensemble convexe qui contient $X$.",
          ],
        },
        {
          b: "ex",
          titre: "des clôtures dans E",
          t: [
            "L'ensemble {*a*, *abc*} n'est pas convexe : *ab* et *ac* sont entre *a* et *abc*, et n'en font pas partie. Sa clôture convexe est {*a*, *ab*, *ac*, *abc*} : 4 états.",
            "L'ensemble {*b*, *c*} n'est pas clos par fusion : la fusion *bc* manque. Sa clôture est {*b*, *c*, *bc*} : c'est justement *V(r ∧ r)* dans W.",
            "Un ensemble clos n'est pas forcément convexe : {*a*, *abc*} est clos par fusion (*a ⊔ abc = abc*) mais pas convexe. Un ensemble convexe n'est pas forcément clos : {*a*, *b*} est convexe (rien n'est entre deux de ses éléments) mais pas clos (*ab* manque). {*a*, *b*, *ab*} est clos et convexe.",
          ],
        },
        {
          b: "rem",
          titre: "à quoi servent clos et convexe",
          t: "Les ensembles **clos** servent à rétablir l'idempotence et à réconcilier les deux disjonctions : si les vérifacteurs et les falsifacteurs de chaque atome forment des ensembles clos, alors c'est vrai de toutes les formules pour la sémantique inclusive, et $φ ∧ φ$ a les mêmes vérifacteurs que $φ$. Les ensembles **convexes** servent à comparer des contenus « à peu de chose près », en identifiant deux ensembles de vérifacteurs qui ne diffèrent que par des états intermédiaires : c'est la clé de l'analytique d'Angell et de la distribution de ∨ sur ∧ (voir « Vérifacteurs et logique »).",
        },
        {
          b: "thm",
          nom: "clôture et idempotence",
          t: "Si *V(φ)* est clos par fusion, alors *V(φ ∧ φ) = V(φ)*, et, avec la disjonction inclusive, *V(φ ∨ φ) = V(φ)*. Si *V(φ)* n'est pas clos, ces égalités échouent : *V(φ ∧ φ)* est alors la clôture de *V(φ)* dans le cas à deux vérifacteurs, et plus généralement l'ensemble des fusions de deux vérifacteurs de $φ$.",
          preuve: "*V(φ ∧ φ) = V(φ) ⊔ V(φ)* est l'ensemble des fusions de deux vérifacteurs de $φ$ (éventuellement le même), qui contient *V(φ)* car *t ⊔ t = t*. Si *V(φ)* est clos, ces fusions y sont déjà : égalité. Si deux vérifacteurs *t₁*, *t₂* ont une fusion hors de *V(φ)*, cette fusion est un vérifacteur de $φ ∧ φ$ qui n'en est pas un de $φ$. Pour ∨ inclusive : *V(φ ∨ φ) = V(φ) ∪ (V(φ) ⊔ V(φ)) = V(φ) ⊔ V(φ)*, même argument.",
        },
      ],
    },
    {
      id: "consequence",
      titre: "La conséquence exacte, la conséquence inexacte, ce qui se perd",
      blocs: [
        {
          b: "p",
          t: "Avec des vérifacteurs, on peut définir plusieurs relations de conséquence, selon la façon dont on conserve la vérification. L'idée directrice est que **si $φ$ entraîne $ψ$, alors ce qui rend $φ$ vraie est aussi ce qui rend $ψ$ vraie**. Selon qu'on lit « rend vraie » de manière exacte ou inexacte, on obtient deux logiques très différentes.",
        },
        {
          b: "def",
          titre: "conséquence exacte",
          t: [
            "$φ$ **entraîne exactement** $ψ$, ce qu'on note *φ ⊨ₑ ψ*, quand, dans tout modèle, tout vérifacteur exact de $φ$ est un vérifacteur exact de $ψ$ : *V(φ) ⊆ V(ψ)*.",
            "Pour plusieurs prémisses (extension naturelle adoptée par ce cours) : *φ₁, …, φₙ ⊨ₑ ψ* quand, dans tout modèle, la fusion de n'importe quels vérifacteurs exacts *t₁ ⊩ φ₁*, …, *tₙ ⊩ φₙ* est un vérifacteur exact de $ψ$.",
          ],
        },
        {
          b: "def",
          titre: "conséquence inexacte",
          t: "$φ$ **entraîne inexactement** $ψ$, notée *φ ⊨ᵢ ψ*, quand, dans tout modèle, tout état qui vérifie inexactement $φ$ vérifie inexactement $ψ$ : tout état qui **contient** un vérifacteur de $φ$ **contient** un vérifacteur de $ψ$. Pour plusieurs prémisses : tout état qui vérifie inexactement chacune des prémisses vérifie inexactement la conclusion.",
        },
        {
          b: "thm",
          nom: "la hiérarchie des conséquences",
          t: "Si *φ ⊨ₑ ψ*, alors *φ ⊨ᵢ ψ* ; et si *φ ⊨ᵢ ψ*, alors $φ ⊨ ψ$ au sens classique. Aucune des deux réciproques n'est vraie : $p ∧ q ⊨ p$ est valide inexactement et classiquement, mais pas exactement ; et la conséquence classique $p ∧ ¬p ⊨ q$ n'est pas valide inexactement.",
          preuve: [
            "Supposons *V(φ) ⊆ V(ψ)* dans tout modèle. Si *s* contient un vérifacteur de $φ$, ce vérifacteur est aussi un vérifacteur de $ψ$ ; *s* le contient : *s* vérifie inexactement $ψ$.",
            "Pour la seconde implication, soit *v* une valuation classique ; on construit un modèle à **un seul état** *s*, avec *V(p) = {s}* et *F(p) = ∅* si *v(p)* est vrai, et *V(p) = ∅* et *F(p) = {s}* sinon. Par récurrence sur $φ$ : *V(φ) = {s}* si $φ$ est vraie sous *v* et ∅ sinon, et *F(φ) = {s}* si $φ$ est fausse sous *v* et ∅ sinon. (Négation : échange. Conjonction : *{s} ⊔ {s} = {s}* et *{s} ⊔ ∅ = ∅*. Disjonction : réunion, ou fusion pour la falsification.) Alors *s* vérifie inexactement $φ$ si et seulement si $φ$ est vraie sous *v*. Si $φ$ entraîne inexactement $ψ$ et que *v* rend $φ$ vraie, *s* vérifie inexactement $φ$, donc $ψ$ : $ψ$ est vraie sous *v*.",
            "Que les réciproques échouent : dans W, *V(p ∧ q) = {ab}* n'est pas inclus dans *V(p) = {a}*, alors que *ab* contient *a* ; et $p ∧ ¬p ⊨ q$ échoue inexactement : *ac* vérifie inexactement $p ∧ ¬p$ mais ne contient aucun vérifacteur de $q$ (*b*).",
          ],
        },
        {
          b: "p",
          t: "Le chapitre suivant démontre que la conséquence inexacte est exactement la conséquence de premier degré de FDE (l'implication tautologique d'Anderson et Belnap). La conséquence exacte, elle, est la plus fine : elle ne garde que ce qui s'obtient en **gardant tout le contenu**, sans rien ajouter ni retrancher.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valides exactement", t: "$p ⊨ p ∨ q$ (addition) ; $p ⊨ p ∧ p$ ; $p ∨ q ⊨ q ∨ p$ ; $p ∧ q ⊨ q ∧ p$ ; $p ∧ (q ∨ r) ⊨ (p ∧ q) ∨ (p ∧ r)$ et la converse ; $¬¬p ⊨ p$ et la converse ; De Morgan dans les deux sens ; $p, q ⊨ p ∧ q$ (prémisses multiples) ; $p ⊨ p ∨ (p ∧ q)$ ; $p ⊨ p ∧ (p ∨ q)$." },
            { titre: "Invalides exactement, valides inexactement", t: "$p ∧ q ⊨ p$ (élimination de ∧) ; $p ∧ p ⊨ p$ ; $p ∨ (p ∧ q) ⊨ p$ et $p ∧ (p ∨ q) ⊨ p$ (absorption) ; $(p ∨ q) ∧ (p ∨ r) ⊨ p ∨ (q ∧ r)$ ; $p ∧ ¬p ⊨ p$." },
            { titre: "Invalides même inexactement", t: "$p ∧ ¬p ⊨ q$ (explosion) ; $p ⊨ q ∨ ¬q$ ; $p ∨ q, ¬p ⊨ q$ (syllogisme disjonctif) ; $p ∧ ¬p ⊨ q ∨ ¬q$." },
          ],
        },
        {
          b: "p",
          t: "Ces listes sont des **théorèmes** : les validités se prouvent en comparant les ensembles de vérifacteurs, les invalidités par un contre-modèle. Par exemple, $p ∨ (p ∧ q) ⊨ p$ échoue exactement dans W parce que *ab ∈ V(p ∨ (p ∧ q))* et *ab ∉ V(p)* ; $p ⊨ p ∨ q$ est valide parce que *V(p) ⊆ V(p) ∪ V(q)* ; et $(p ∨ q) ∧ (p ∨ r) ⊨ p ∨ (q ∧ r)$ échoue parce que le premier ensemble contient, dans W, *ab*, qui n'est pas dans *V(p ∨ (q ∧ r)) = {a, b, bc}*.",
        },
        {
          b: "h",
          t: "Ce que la conséquence exacte fait perdre",
        },
        {
          b: "p",
          t: "Quatre principes que la logique classique tient pour acquis cessent de valoir pour la conséquence exacte. Chacun a une explication par les vérifacteurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Élimination de ∧", t: "$p ∧ q ⊨ p$ échoue. Un vérifacteur de $p ∧ q$ est *t ⊔ u* ; il contient le vérifacteur *t* de $p$ mais est **plus** que lui : *u* est étranger à la vérité de $p$. L'état est trop gros pour vérifier $p$ *exactement*." },
            { titre: "Absorption", t: "$p ∨ (p ∧ q) ⊨ p$ et $p ∧ (p ∨ q) ⊨ p$ échouent, pour la même raison : *t ⊔ u* est un vérifacteur de la première phrase, et trop gros pour $p$." },
            { titre: "Affaiblissement (monotonie) des prémisses", t: "$p ⊨ p$ est valide, mais $p, q ⊨ p$ ne l'est pas : la fusion d'un vérifacteur de $p$ et d'un vérifacteur de $q$ n'est pas un vérifacteur de $p$. Ajouter une prémisse peut détruire une conséquence : c'est la perte de la **monotonie**, que la logique classique garantit." },
            { titre: "Contraction", t: "$p ⊨ p ∧ p$ est valide, mais $p, p ⊨ p$ ne l'est pas : si $p$ a deux vérifacteurs distincts, la fusion de l'un avec l'autre n'est pas un vérifacteur de $p$. Une prémisse utilisée deux fois n'est pas une prémisse utilisée une fois : la sémantique exacte compte les « ressources »." },
          ],
        },
        {
          b: "p",
          t: "Qu'est-ce qui reste ? La **réflexivité** (*φ ⊨ₑ φ*, car *V(φ) ⊆ V(φ)*) et la **transitivité**, ou coupure (si *φ ⊨ₑ ψ* et *ψ ⊨ₑ χ*, alors *V(φ) ⊆ V(ψ) ⊆ V(χ)*). Les principes de commutation et d'associativité des prémisses (l'ordre des prémisses n'a pas d'importance, parce que la fusion est commutative et associative) valent aussi. On est donc dans une logique **sous-structurelle**, proche de ce que la littérature appelle logique de la pertinence « forte » ou logique des ressources, mais avec une sémantique tout à fait naturelle.",
        },
        {
          b: "piege",
          titre: "exact n'est pas « plus faible » que classique",
          t: "On dit parfois que la conséquence exacte est « plus faible » ou « plus forte » que la classique sans préciser. Il faut distinguer. Comme **relation**, elle est *plus petite* : ce qui est valide exactement est valide classiquement (théorème de la hiérarchie), mais pas inversement. Comme **notion de contenu**, elle est *plus fine* : elle distingue des phrases que la logique classique identifie. Les deux faits sont les deux faces de la même médaille.",
        },
        {
          b: "retenir",
          t: [
            "Vérification **exacte** : l'état est tout entier pertinent ; **inexacte** : l'état *contient* un vérifacteur (clôture vers le haut) ; **lâche** : l'état est *partie* d'un vérifacteur (clôture vers le bas).",
            "*φ ⊨ₑ ψ* : *V(φ) ⊆ V(ψ)* dans tout modèle ; *φ ⊨ᵢ ψ* : tout état qui contient un vérifacteur de $φ$ en contient un de $ψ$.",
            "Exact ⊂ inexact ⊂ classique, avec inclusions strictes.",
            "L'exact perd l'élimination de ∧, l'absorption, l'affaiblissement des prémisses et la contraction ; il garde la réflexivité, la transitivité, l'addition, la commutation, l'associativité, la distribution de ∧ sur ∨ et De Morgan.",
          ],
        },
      ],
    },
    {
      id: "liens",
      titre: "Méréologie et hyperintensionnalité",
      blocs: [
        {
          b: "h",
          t: "Avec la méréologie",
        },
        {
          b: "p",
          t: "Un espace d'états est une **structure méréologique** : il a une relation de partie et des sommes. Les chapitres « La relation de partie » et « Sommes et fusions » de la logique « Méréologie » donnent les axiomes de la partie et définissent la fusion d'une famille comme plus petite borne supérieure ; c'est exactement la fusion ⊔ de ce chapitre, et la propriété d'unicité qui y est démontrée explique que *s ⊔ t* soit bien défini.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui est identique", t: "La relation de partie est un ordre partiel ; la fusion est la plus petite borne supérieure ; l'ordre et la fusion s'interdéfinissent (*s ⊑ t* si et seulement si *s ⊔ t = t*), comme dans les systèmes extensionnels de la méréologie." },
            { titre: "Ce qui n'est pas exigé", t: "Un espace d'états n'impose ni le principe de supplémentation, ni l'existence de produits ou de différences (le chapitre « Sommes et fusions » les étudie). Il n'impose pas non plus que tout état ait des parties atomiques : il peut y avoir des états sans fond, comme dans le chapitre « Atomes et divisibilité sans fin »." },
            { titre: "Ce qui est nouveau", t: "La **possibilité** : la fusion de deux états possibles peut être **impossible**. En méréologie classique, toute fusion existe ; ici, l'existence n'est pas en cause, c'est la réalisabilité qui l'est (deux états compatibles ou non)." },
            { titre: "Ce qui est propre aux états", t: "Les états sont des *portions de réalité* de toutes tailles, y compris des états de choses (que Zayd est grand), et non des objets seulement : leur partie est une **partie de contenu** (que Zayd est grand est une partie de l'état que Zayd est grand et sage). La nature des états est discutée dans « Qui sont les vérifacteurs ? »." },
          ],
        },
        {
          b: "h",
          t: "Avec l'hyperintensionnalité",
        },
        {
          b: "def",
          titre: "contexte hyperintensionnel",
          t: "Une phrase ou un opérateur est **intensionnel** quand sa valeur ne dépend que des conditions de vérité (mondes possibles) de ses arguments, **hyperintensionnel** quand il peut distinguer deux arguments *nécessairement équivalents*. Un contenu est hyperintensionnel quand il est plus fin que l'ensemble des mondes où la phrase est vraie.",
        },
        {
          b: "p",
          t: "Les contenus de la sémantique exacte (les paires d'un ensemble de vérifacteurs et d'un ensemble de falsifacteurs) sont hyperintensionnels : $p$ et $p ∨ (p ∧ q)$ sont vraies dans les mêmes mondes (voir le calcul des vérifacteurs inexacts : les états qui les vérifient inexactement sont les mêmes) et ont pourtant des vérifacteurs exacts différents. La logique classique et la modale ne distinguent pas ces deux phrases ; la sémantique exacte, oui. Cela permet de traiter des opérateurs qui ont besoin de ce grain fin : « parce que », « est fondé sur » (le fondement, voir « Débats et critiques »), le **sujet** d'une phrase, l'antécédent d'un contrefactuel (« si Zayd était médecin ou si… »).",
        },
        {
          b: "rem",
          titre: "le coût de la finesse",
          t: "Plus un contenu est fin, plus la conséquence est faible : la conséquence exacte ne garde que peu de lois (voir plus haut), et la conséquence inexacte, plus riche, est celle que le chapitre suivant reconnaît comme la logique de la pertinence du premier degré. On ne choisit pas entre elles : on choisit selon ce qu'on veut dire. *Rendre vrai exactement*, c'est la notion fine ; *contenir de quoi rendre vrai*, c'est la notion large, qui est celle de la plupart des raisonnements ordinaires.",
        },
        {
          b: "retenir",
          t: [
            "Un espace d'états est une structure méréologique munie de la notion de **possibilité** (états possibles, compatibles, mondes).",
            "Sa sémantique est **hyperintensionnelle** : deux phrases classiquement équivalentes (p et p ∨ (p ∧ q)) y ont des vérifacteurs exacts différents.",
            "Renvois : « Qui sont les vérifacteurs ? » (nature des états), « Vérifacteurs et logique » (FDE, Angell, pertinence, fronde, sujet).",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "x01", niveau: 1, notions: ["espace"], type: "nombre", question: "Combien d'états a l'espace formé des parties non vides de {a, b, c}, ordonnées par l'inclusion ?", reponse: 7, pourquoi: "Il y a 2³ = 8 parties de {a, b, c}, dont la partie vide qu'on exclut : 7 états (a, b, c, ab, ac, bc, abc)." },
    { id: "x02", niveau: 1, notions: ["espace", "fusion-prop"], type: "vraifaux", affirmation: "Dans un espace d'états, deux états quelconques ont toujours une fusion, c'est-à-dire une plus petite borne supérieure.", juste: true, pourquoi: "C'est la condition de la définition : toute famille non vide, donc en particulier {s, t}, a une borne supérieure." },
    { id: "x03", niveau: 1, notions: ["clauses"], type: "qcm", question: "Dans la sémantique exacte, quels sont les vérifacteurs de ¬φ ?", options: [
      { t: "Les falsifacteurs de φ", juste: true, pourquoi: "La négation échange vérification et falsification." },
      { t: "Les états qui ne vérifient pas φ", pourquoi: "La sémantique est bilatérale : ne pas vérifier n'est pas falsifier." },
      { t: "Les vérifacteurs de φ", pourquoi: "Ce serait ne rien nier." },
      { t: "Les parties des vérifacteurs de φ", pourquoi: "Les parties relèvent de la vérification lâche, pas de la négation." },
    ] },
    { id: "x04", niveau: 1, notions: ["modele"], type: "nombre", consigne: "Modèle W : états = parties non vides de {a, b, c, d} (fusion = réunion). V(p) = {a}, F(p) = {c} ; V(q) = {b}, F(q) = {d} ; V(r) = {b, c}, F(r) = {a, d}.", question: "Dans W, combien de falsifacteurs exacts a l'atome r ?", reponse: 2, pourquoi: "F(r) = {a, d}." },
    { id: "x05", niveau: 1, notions: ["possible"], type: "nombre", consigne: "Dans l'espace des 15 parties non vides de {a, b, c, d}, un état est possible quand il ne contient ni à la fois a et c, ni à la fois b et d.", question: "Combien d'états sont possibles ?", reponse: 8, pourquoi: "On choisit au plus une lettre dans {a, c} (3 choix : aucune, a, c) et au plus une dans {b, d} (3 choix), soit 9 combinaisons, moins l'état vide : 8 (a, b, c, d, ab, ad, bc, cd)." },
    { id: "x06", niveau: 2, notions: ["possible"], type: "nombre", consigne: "Même espace et même notion de possibilité que l'exercice précédent.", question: "Combien de mondes (états possibles maximaux) a cet espace ?", reponse: 4, pourquoi: "Les états possibles maximaux sont ab, ad, bc, cd : ajouter une lettre à l'un d'eux donnerait a et c, ou b et d ensemble." },
    { id: "x07", niveau: 2, notions: ["clauses", "calcul", "modele"], type: "nombre", consigne: "Modèle W : V(p) = {a}, F(p) = {c} ; V(q) = {b}, F(q) = {d} ; V(r) = {b, c}, F(r) = {a, d}.", question: "Combien de vérifacteurs exacts a p ∧ q dans W ?", reponse: 1, pourquoi: "V(p ∧ q) = {a} ⊔ {b} = {ab}." },
    { id: "x08", niveau: 2, notions: ["non-incl", "calcul"], type: "nombre", consigne: "Modèle W : V(p) = {a}, V(q) = {b}.", question: "Combien de vérifacteurs exacts a p ∨ q dans W (disjonction non inclusive) ?", reponse: 2, pourquoi: "V(p ∨ q) = {a} ∪ {b} = {a, b}." },
    { id: "x09", niveau: 2, notions: ["incl"], type: "nombre", consigne: "Modèle W : V(p) = {a}, V(q) = {b}.", question: "Combien de vérifacteurs exacts a p ∨ q avec la disjonction inclusive ?", reponse: 3, pourquoi: "V(p ∨ q) = {a} ∪ {b} ∪ {a ⊔ b} = {a, b, ab}." },
    { id: "x10", niveau: 2, notions: ["clauses", "calcul"], type: "nombre", consigne: "Modèle W : F(p) = {c}, F(q) = {d}.", question: "Combien de falsifacteurs exacts a p ∧ q dans W (non inclusif) ?", reponse: 2, pourquoi: "F(p ∧ q) = F(p) ∪ F(q) = {c, d} : il suffit de falsifier un des conjoints." },
    { id: "x11", niveau: 2, notions: ["possible", "calcul"], type: "qcm", consigne: "Modèle W : V(p) = {a}, F(p) = {c}, avec a et c incompatibles (ac est impossible).", question: "Quel est l'ensemble des vérifacteurs exacts de p ∧ ¬p dans W ?", options: [
      { t: "{ac}, un état impossible", juste: true, pourquoi: "V(p ∧ ¬p) = V(p) ⊔ F(p) = {a} ⊔ {c} = {ac}, et ac contient a et c." },
      { t: "L'ensemble vide", pourquoi: "C'est la lecture classique : « aucun modèle ». Ici la contradiction a un vérifacteur, mais impossible." },
      { t: "{a, c}", pourquoi: "Ce serait V(p ∨ ¬p) : une réunion, pas une fusion." },
      { t: "{a}", pourquoi: "a ne vérifie que p ; il faut aussi un vérifacteur de ¬p." },
    ] },
    { id: "x12", niveau: 2, notions: ["inexact"], type: "nombre", consigne: "Dans l'espace des 15 parties non vides de {a, b, c, d}, V(p) = {a}.", question: "Combien d'états vérifient inexactement p ?", reponse: 8, pourquoi: "Ce sont les états qui contiennent a : on choisit librement parmi b, c, d (2³ = 8 parties)." },
    { id: "x13", niveau: 2, notions: ["cons-exacte"], type: "vraifaux", affirmation: "L'addition $p ⊨ p ∨ q$ est valide pour la conséquence exacte.", juste: true, pourquoi: "V(p) ⊆ V(p) ∪ V(q) = V(p ∨ q) dans tout modèle." },
    { id: "x37", niveau: 2, notions: ["inexact", "lache"], type: "qcm", question: "Phrase : « Il y a du sucre et du lait dans ce café ». Comment l'état où ce café contient du sucre, du lait et une cuillère la vérifie-t-il ?", options: [
      { t: "Inexactement : il contient un vérifacteur exact, plus la cuillère", juste: true, pourquoi: "Il contient l'état « sucre et lait », qui vérifie exactement la phrase ; la cuillère est en trop." },
      { t: "Exactement", pourquoi: "Un vérifacteur exact ne contient rien d'inutile : la cuillère n'a rien à voir avec la phrase." },
      { t: "Lâchement", pourquoi: "Vérifier lâchement, c'est être une partie d'un vérifacteur exact ; or cet état est plus gros qu'un vérifacteur exact (il contient en plus la cuillère) : il n'en est pas une partie." },
      { t: "Pas du tout", pourquoi: "Il contient de quoi rendre la phrase vraie." },
    ] },
    { id: "x38", niveau: 2, notions: ["lache", "inexact"], type: "qcm", question: "Même phrase : « Il y a du sucre et du lait dans ce café ». Comment l'état où ce café contient seulement du sucre la vérifie-t-il ?", options: [
      { t: "Lâchement : il est une partie d'un vérifacteur exact, sans suffire", juste: true, pourquoi: "Le sucre contribue à la vérité de la phrase ; le lait manque pour la garantir." },
      { t: "Exactement", pourquoi: "Il ne suffit pas à rendre la phrase vraie : sans lait, elle est fausse." },
      { t: "Inexactement", pourquoi: "Vérifier inexactement, c'est contenir un vérifacteur exact ; cet état n'en contient aucun." },
      { t: "Il la falsifie", pourquoi: "Rien en lui ne rend la phrase fausse : il ne dit rien du lait." },
    ] },
    { id: "x14", niveau: 2, notions: ["pertes", "cons-exacte"], type: "vraifaux", affirmation: "L'élimination $p ∧ q ⊨ p$ est valide pour la conséquence exacte.", juste: false, pourquoi: "Un vérifacteur de p ∧ q est une fusion t ⊔ u qui contient en plus u, étranger à p : dans W, ab vérifie p ∧ q mais pas p." },
    { id: "x15", niveau: 3, notions: ["absorption", "calcul", "non-incl"], type: "nombre", consigne: "Modèle W : V(p) = {a}, V(q) = {b}.", question: "Combien de vérifacteurs exacts a p ∨ (p ∧ q) dans W, alors que p en a un ?", reponse: 2, pourquoi: "V(p ∨ (p ∧ q)) = {a} ∪ ({a} ⊔ {b}) = {a, ab}." },
    { id: "x16", niveau: 3, notions: ["absorption", "hyper"], type: "qcm", question: "Pourquoi p ∨ (p ∧ q) et p n'ont-elles pas les mêmes vérifacteurs exacts ?", options: [
      { t: "La seconde admet comme vérifacteur la fusion d'un vérifacteur de p et d'un vérifacteur de q, qui n'est pas un vérifacteur exact de p.", juste: true, pourquoi: "C'est l'état ab dans W : il contient b, qui n'est pas pertinent pour p." },
      { t: "Elles ne sont pas vraies dans les mêmes mondes.", pourquoi: "Elles sont vraies dans les mêmes mondes : c'est l'absorption classique." },
      { t: "La disjonction n'est pas vérifonctionnelle.", pourquoi: "Le problème n'est pas là : on compare des ensembles d'états, pas des valeurs de vérité." },
      { t: "Parce que p n'a pas de falsifacteur.", pourquoi: "p a un falsifacteur (c dans W) ; le désaccord porte sur les vérifacteurs et sur les falsifacteurs." },
    ] },
    { id: "x17", niveau: 3, notions: ["calcul", "clauses"], type: "nombre", consigne: "Modèle W : V(p) = {a}, V(q) = {b}, V(r) = {b, c}.", question: "Combien de vérifacteurs exacts a p ∧ (q ∨ r) dans W ?", reponse: 2, pourquoi: "V(q ∨ r) = {b, c}, puis {a} ⊔ {b, c} = {ab, ac}." },
    { id: "x18", niveau: 3, notions: ["calcul", "possible"], type: "nombre", consigne: "Modèle W : vérifacteurs de p ∧ (q ∨ r) = {ab, ac}. Un état est possible s'il ne contient ni a et c ensemble, ni b et d ensemble.", question: "Combien de vérifacteurs possibles a p ∧ (q ∨ r) ?", reponse: 1, pourquoi: "ab est possible ; ac contient a et c, il est impossible." },
    { id: "x19", niveau: 3, notions: ["lache"], type: "nombre", consigne: "Dans W, V(p ∨ (p ∧ q)) = {a, ab}.", question: "Combien d'états vérifient lâchement p ∨ (p ∧ q) ?", reponse: 3, pourquoi: "Les parties de a (a) et de ab (a, b, ab) : {a, b, ab}." },
    { id: "x20", niveau: 3, notions: ["convexe"], type: "nombre", consigne: "Espace des parties non vides de {a, b, c}.", question: "Combien d'états a la clôture convexe de {a, abc} ?", reponse: 4, pourquoi: "Les états t avec a ⊑ t ⊑ abc : a, ab, ac, abc." },
    { id: "x21", niveau: 3, notions: ["cons-exacte"], type: "qcm", question: "Laquelle de ces conséquences est valide pour la conséquence exacte ?", options: [
      { t: "$p ⊨ p ∨ q$", juste: true, pourquoi: "V(p) ⊆ V(p ∨ q)." },
      { t: "$p ∧ q ⊨ p$", pourquoi: "t ⊔ u n'est pas vérifacteur exact de p." },
      { t: "$p ∨ (p ∧ q) ⊨ p$", pourquoi: "L'état ab de W le réfute." },
      { t: "$p ∧ ¬p ⊨ q$", pourquoi: "ac vérifie p ∧ ¬p mais pas q." },
    ] },
    { id: "x22", niveau: 3, notions: ["hyper"], type: "qcm", question: "Laquelle de ces paires est formée de phrases classiquement équivalentes, mais de vérifacteurs exacts différents ?", options: [
      { t: "$p$ et $p ∨ (p ∧ q)$", juste: true, pourquoi: "Classiquement équivalentes (absorption) ; mais ab vérifie exactement la seconde et non la première." },
      { t: "$p$ et $¬¬p$", pourquoi: "V(¬¬p) = V(p)." },
      { t: "$p ∧ q$ et $q ∧ p$", pourquoi: "La fusion est commutative : mêmes vérifacteurs." },
      { t: "$¬(p ∧ q)$ et $¬p ∨ ¬q$", pourquoi: "Les deux ont pour vérifacteurs F(p) ∪ F(q)." },
    ] },
    { id: "x23", niveau: 3, notions: ["mereo", "possible"], type: "vraifaux", affirmation: "Dans un espace d'états modalisé, la fusion de deux états possibles peut être un état impossible.", juste: true, pourquoi: "C'est le cas de deux états incompatibles : dans W, a et c sont possibles, mais ac ne l'est pas." },
    { id: "x24", niveau: 4, notions: ["calcul", "clauses"], type: "nombre", consigne: "Modèle W : V(p) = {a}, F(p) = {c} ; V(q) = {b}, F(q) = {d} ; V(r) = {b, c}.", question: "Combien de vérifacteurs exacts a ¬(p ∧ q) ∨ r dans W (disjonction non inclusive) ?", reponse: 3, pourquoi: "V(¬(p ∧ q)) = F(p ∧ q) = {c, d} ; avec V(r) = {b, c} : {b, c, d}." },
    { id: "x25", niveau: 4, notions: ["clauses", "calcul"], type: "nombre", consigne: "Modèle W : F(p) = {c}, F(q) = {d}, F(r) = {a, d}. Disjonction non inclusive.", question: "Combien de falsifacteurs de plus a (p ∧ q) ∨ (p ∧ r) que p ∧ (q ∨ r) ?", reponse: 2, pourquoi: "F(p ∧ (q ∨ r)) = {c} ∪ ({d} ⊔ {a, d}) = {c, ad, d} : 3 états ; F((p ∧ q) ∨ (p ∧ r)) = {c, d} ⊔ {c, a, d} = {c, ac, cd, ad, d} : 5 états. La distribution échoue sur les falsifacteurs." },
    { id: "x26", niveau: 4, notions: ["incl", "convexe"], type: "nombre", consigne: "Modèle W : V(r) = {b, c}.", question: "Combien de vérifacteurs exacts a r ∨ r avec la disjonction inclusive ?", reponse: 3, pourquoi: "V(r) ∪ (V(r) ⊔ V(r)) = {b, c} ∪ {b, c, bc} = {b, c, bc}." },
    { id: "x27", niveau: 4, notions: ["convexe", "absorption"], type: "nombre", consigne: "Modèle W : V(r) = {b, c}.", question: "Combien de vérifacteurs exacts a r ∧ r dans W ?", reponse: 3, pourquoi: "V(r) ⊔ V(r) = {b, c, bc} : l'ensemble {b, c} n'est pas clos par fusion, l'idempotence échoue." },
    { id: "x28", niveau: 4, notions: ["convexe"], type: "vraifaux", affirmation: "Si les vérifacteurs de chaque atome forment un ensemble clos par fusion, alors p ∧ p et p ont les mêmes vérifacteurs exacts.", juste: true, pourquoi: "V(p) ⊔ V(p) contient V(p) (t ⊔ t = t) et est contenu dans V(p) par clôture." },
    { id: "x29", niveau: 4, notions: ["cons-inexacte", "inexact"], type: "vraifaux", affirmation: "$p ∧ q$ entraîne inexactement $p$.", juste: true, pourquoi: "Un état qui contient un vérifacteur t ⊔ u de p ∧ q contient t, vérifacteur de p." },
    { id: "x30", niveau: 4, notions: ["pertes"], type: "vraifaux", affirmation: "Pour la conséquence exacte à plusieurs prémisses, $p, q ⊨ p$ est valide.", juste: false, pourquoi: "La fusion d'un vérifacteur de p et d'un vérifacteur de q n'est pas un vérifacteur de p : l'affaiblissement des prémisses échoue (dans W, ab)." },
    { id: "x31", niveau: 4, notions: ["cons-inexacte", "cons-exacte"], type: "qcm", question: "Laquelle de ces conséquences n'est pas valide pour la conséquence inexacte ?", options: [
      { t: "$p ∧ ¬p ⊨ q$", juste: true, pourquoi: "L'état ac contient un vérifacteur de p ∧ ¬p et aucun vérifacteur de q." },
      { t: "$p ∧ q ⊨ p$", pourquoi: "Valide inexactement (mais pas exactement)." },
      { t: "$p ⊨ p ∨ q$", pourquoi: "Valide, même exactement." },
      { t: "$¬(p ∨ q) ⊨ ¬p ∧ ¬q$", pourquoi: "Valide : De Morgan." },
    ] },
    { id: "x32", niveau: 5, notions: ["cons-exacte", "cons-inexacte"], type: "vraifaux", affirmation: "Toute conséquence exacte est une conséquence classique.", juste: true, pourquoi: "Exact entraîne inexact, et un modèle à un seul état reproduit toute valuation classique : l'inexact entraîne le classique." },
    { id: "x33", niveau: 5, notions: ["pertes", "cons-inexacte"], type: "qcm", question: "Que dire de $p ∨ (p ∧ q) ⊨ p$ ?", options: [
      { t: "Invalide exactement, valide inexactement.", juste: true, pourquoi: "Exactement, ab est un contre-exemple ; inexactement, un état qui contient a ou ab contient a, vérifacteur de p." },
      { t: "Valide exactement et inexactement.", pourquoi: "Elle échoue exactement : c'est l'absorption." },
      { t: "Invalide dans les deux cas.", pourquoi: "Inexactement, elle est valide." },
      { t: "Invalide classiquement.", pourquoi: "Classiquement c'est la loi d'absorption." },
    ] },
    { id: "x34", niveau: 5, notions: ["pertes"], type: "vraifaux", affirmation: "Pour la conséquence exacte à plusieurs prémisses, $p, p ⊨ p$ est valide dans tous les modèles.", juste: false, pourquoi: "Si p a deux vérifacteurs distincts t₁ et t₂, la fusion t₁ ⊔ t₂ peut ne pas vérifier p : la contraction échoue." },
    { id: "x35", niveau: 5, notions: ["lache"], type: "nombre", consigne: "Modèle W : V(p) = {a}, F(p) = {c}, V(q) = {b}. Les vérifacteurs de ¬p ∧ q sont les fusions d'un vérifacteur de ¬p et d'un vérifacteur de q.", question: "Combien d'états vérifient lâchement ¬p ∧ q ?", reponse: 3, pourquoi: "V(¬p ∧ q) = {c} ⊔ {b} = {bc}, dont les parties sont b, c, bc." },
    { id: "x36", niveau: 5, notions: ["mereo", "fusion-prop"], type: "qcm", question: "Qu'est-ce qu'un espace d'états n'exige pas, par rapport à la méréologie classique ?", options: [
      { t: "Le principe de supplémentation ni l'existence de produits et de différences", juste: true, pourquoi: "La définition ne demande que l'ordre partiel et les bornes supérieures." },
      { t: "Une relation de partie transitive", pourquoi: "La partie est un ordre partiel, donc transitive." },
      { t: "Une fusion pour toute famille non vide", pourquoi: "C'est exigé." },
      { t: "Que s ⊑ t revienne à s ⊔ t = t", pourquoi: "C'est un théorème de la structure." },
    ] },
  ],
};
