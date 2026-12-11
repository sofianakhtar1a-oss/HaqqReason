import type { Chapitre, Exercice } from "../types";

const taut = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, formule: string, explication: string): Exercice => ({ id, niveau, notions, type: "tautologie-n", matrice, formule, explication });
const csq = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "consequence-n", matrice, premisses, conclusion, explication });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const partage: Chapitre = {
  id: "partage",
  titre: "Le partage des variables",
  resume: "Le critère minimal de pertinence : si $φ → ψ$ est un théorème de R, de E ou de T, alors $φ$ et $ψ$ ont une variable en commun. Énoncé, preuves (premier degré et matrice de Belnap), limites et usage.",
  notions: [
    { id: "vsp", nom: "Le principe de partage des variables (Belnap, 1960)" },
    { id: "rejets", nom: "Rejeter un paradoxe : directement, ou par un détour avec le modus ponens" },
    { id: "preuve-fde", nom: "Preuve du partage pour le premier degré : les valeurs B et N" },
    { id: "matrice-belnap", nom: "Preuve pour R : la matrice de Belnap et le lemme de séparation" },
    { id: "insuffisant", nom: "Un critère nécessaire, non suffisant" },
    { id: "premier-degre", nom: "La conséquence de premier degré et le critère des littéraux (Anderson et Belnap)" },
    { id: "rm", nom: "R-mingle et RM3 violent le partage" },
    { id: "methode", nom: "Une méthode pour décider si une formule peut être un théorème" },
  ],
  sections: [
    {
      id: "enonce",
      titre: "L'énoncé du principe",
      blocs: [
        {
          b: "p",
          t: "Le chapitre précédent a montré ce que la pertinence refuse. Il faut maintenant un critère *précis*, qu'on puisse démontrer et utiliser. Le plus simple est aussi le plus ancien : une implication vraie doit au moins parler d'un même sujet. En langage formel, les deux côtés doivent avoir une **variable propositionnelle en commun**.",
        },
        {
          b: "def",
          titre: "propriété de partage des variables",
          t: [
            "Une logique a la **propriété de partage des variables** (en anglais *variable sharing property*, abrégé VSP) quand, pour toutes formules $φ$ et $ψ$ : si $φ → ψ$ est un théorème, alors $φ$ et $ψ$ ont au moins une variable propositionnelle en commun.",
            "On dit « partage » plutôt que « inclusion » : la variable commune peut figurer n'importe où dans $φ$ et dans $ψ$, y compris dans une sous-formule, au milieu d'une négation ou d'une autre implication.",
          ],
        },
        {
          b: "thm",
          nom: "Belnap, 1960",
          t: "Les systèmes R, E et T ont la propriété de partage des variables. Autrement dit, si $φ → ψ$ est un théorème de l'un d'eux, $φ$ et $ψ$ ont une variable commune.",
          preuve: "Voir les deux sections suivantes : une preuve complète pour le fragment du premier degré (sans implication imbriquée), puis le principe général de la preuve de Belnap par une matrice. Le résultat a été établi par Nuel Belnap en 1960 (« Entailment and Relevance », *Journal of Symbolic Logic* 25) et repris dans *Entailment*, vol. I, § 22.1.3.",
        },
        {
          b: "ex",
          titre: "des implications refusées d'emblée",
          t: [
            "$(p ∧ ¬p) → q$ : l'antécédent n'a que $p$, le conséquent que $q$. Aucune variable commune, donc ce n'est pas un théorème de R.",
            "$p → (q ∨ ¬q)$ et $p → (q → q)$ : même diagnostic.",
            "$(p → p) → (q → q)$ : deux thèses d'identité, chacune démontrable, mais l'implication de l'une vers l'autre ne l'est pas : elles n'ont aucune variable commune. Même une vérité logique ne se déduit pas d'une autre sans rapport.",
          ],
        },
        {
          b: "ex",
          titre: "des implications acceptées",
          t: "$(p ∧ q) → p$, $p → (p ∨ q)$, $(p → q) → (¬q → ¬p)$ ont toutes une variable commune, et ce sont des théorèmes de R. Mais l'inverse (avoir une variable commune garantit d'être un théorème) est faux : voir plus bas.",
        },
        {
          b: "rem",
          titre: "le principe porte sur les implications, pas sur les formules",
          t: "Il dit quelque chose de toute formule de la forme $φ → ψ$ **au sommet**. Il ne dit rien d'une formule qui n'est pas une implication, comme $p ∨ ¬p$ ou $¬(p ∧ ¬p)$, et ne dit rien, au sommet, des implications qui partagent une variable : $p → ((q → q) → p)$ n'est pas interdite par lui, et pourtant ce n'est pas un théorème de R (même détour que ci-dessous).",
        },
      ],
    },
    {
      id: "rejets",
      titre: "Rejeter les paradoxes avec le partage des variables",
      blocs: [
        {
          b: "p",
          t: "Parmi les paradoxes du chapitre précédent, le partage rejette immédiatement ceux dont les deux côtés n'ont rien en commun : l'explosion $(p ∧ ¬p) → q$, le tiers exclu en conséquent $p → (q ∨ ¬q)$, la vérité triviale $p → (q → q)$. Les deux plus célèbres, en revanche, partagent une variable : $p → (q → p)$ et $¬p → (p → q)$. Il faut un détour.",
        },
        {
          b: "thm",
          nom: "le détour par le modus ponens",
          t: "Ni $p → (q → p)$, ni $¬p → (p → q)$ ne sont des théorèmes de R, de E ou de T.",
          preuve: [
            "Supposons que $p → (q → p)$ soit un théorème : c'est un schéma, on peut donc y remplacer $p$ par n'importe quelle formule, par exemple par le théorème $r → r$. On obtient le théorème $(r → r) → (q → (r → r))$. Par modus ponens avec le théorème $r → r$, on obtient $q → (r → r)$, un théorème d'antécédent $q$ et de conséquent $r → r$ : aucune variable commune. Cela contredit le partage ; donc l'hypothèse est fausse.",
            "Même argument pour $¬p → (p → q)$ : on remplace $p$ par $¬(r → r)$, ce qui donne $¬¬(r → r) → (¬(r → r) → q)$. Or $¬¬(r → r)$ est un théorème (identité puis double négation). Par modus ponens, $¬(r → r) → q$ serait un théorème, sans variable commune : contradiction.",
          ],
        },
        {
          b: "p",
          t: "La méthode est générale : les théorèmes d'un système sont clos par substitution et par modus ponens, et ils ont tous la propriété de partage. Pour rejeter une thèse dont l'implication partage une variable, on en prend une instance qui, détachée par un théorème connu, laisse une implication sans variable commune.",
        },
        {
          b: "piege",
          titre: "le partage n'est pas la pertinence",
          t: "Ne retiens pas : « une implication est pertinente quand elle partage une variable ». Le partage est une condition **nécessaire** pour qu'une thèse soit un théorème de R. Elle n'est pas suffisante : $p → (q → p)$ la satisfait au sommet et n'est pourtant pas un théorème ; $(p ∧ (¬p ∨ q)) → q$ aussi, et n'est pas un théorème non plus (c'est le syllogisme disjonctif, étudié au dernier chapitre).",
        },
      ],
    },
    {
      id: "preuve",
      titre: "Preuves du principe",
      blocs: [
        {
          b: "h",
          t: "Le premier degré : une preuve complète",
        },
        {
          b: "p",
          t: "Une implication du **premier degré** est une formule $φ → ψ$ où ni $φ$ ni $ψ$ ne contiennent $→$ (on n'y trouve que $∧$, $∨$, $¬$). Pour elles, on dispose de la sémantique à quatre valeurs de Belnap et Dunn (voir le chapitre « Les quatre valeurs de Belnap et Dunn » de la logique paraconsistante) : V (seulement vrai), F (seulement faux), B (à la fois vrai et faux), N (ni l'un ni l'autre) ; V et B sont désignées, et $φ → ψ$ est valide quand toute valuation qui désigne $φ$ désigne $ψ$.",
        },
        {
          b: "thm",
          nom: "partage pour le premier degré",
          t: "Si $φ$ et $ψ$ sont des formules en $∧$, $∨$, $¬$ sans variable commune, alors $φ → ψ$ n'est pas valide au premier degré (dans FDE).",
          preuve: [
            "Donnons à toute variable de $φ$ la valeur B, et à toute variable de $ψ$ la valeur N (c'est possible, car aucune variable n'est dans les deux ; les autres variables reçoivent une valeur quelconque).",
            "Par récurrence sur la structure, une formule en $∧$, $∨$, $¬$ dont toutes les variables valent B vaut B : $¬$B vaut B, B $∧$ B vaut B, B $∨$ B vaut B. De même une formule dont toutes les variables valent N vaut N : $¬$N vaut N, N $∧$ N et N $∨$ N valent N.",
            "Donc $φ$ vaut B, valeur désignée, et $ψ$ vaut N, valeur non désignée. La conséquence échoue.",
          ],
        },
        {
          b: "rem",
          titre: "pourquoi ces deux valeurs",
          t: "B et N sont les deux valeurs « fixes » de la négation : elle les laisse inchangées. Une formule construite à partir d'une seule des deux ne peut donc jamais en sortir. C'est exactement ce que le partage exige : les deux côtés, privés de variable commune, vivent dans des mondes de valeurs séparés.",
        },
        {
          b: "h",
          t: "Le cas général : la matrice de Belnap",
        },
        {
          b: "p",
          t: "Pour R tout entier, la preuve de Belnap suit la même idée, mais il faut une structure qui interprète aussi l'implication imbriquée. Elle repose sur un lemme de séparation, que l'on peut énoncer sans connaître le détail de la matrice.",
        },
        {
          b: "thm",
          nom: "lemme de séparation (principe de la preuve de Belnap)",
          t: "Belnap exhibe une matrice finie *M* (ensemble de valeurs, partie *D* de valeurs désignées, opérations pour $∧$, $∨$, $¬$, $→$) et deux parties disjointes *X* et *Y* de ses valeurs, ayant les propriétés suivantes (présentation simplifiée de sa construction) : (1) *M* est un modèle de R : chaque axiome prend une valeur désignée sous toute valuation, et le modus ponens et l'adjonction préservent la désignation ; (2) *X* et *Y* sont closes par $∧$, $∨$, $¬$ et $→$ ; (3) pour tous $x$ dans *X* et $y$ dans *Y*, la valeur $x → y$ n'est pas désignée.",
          preuve: "Cette matrice a été construite par Belnap ; on la trouve dans *Entailment*, vol. I, § 22.1.3, et, plus brièvement, dans Dunn et Restall, « Relevance Logic » (*Handbook of Philosophical Logic*). La table exacte et sa vérification, cas par cas, ne sont pas reproduites ici ; on retient le principe, qui suffit à comprendre pourquoi le partage vaut.",
        },
        {
          b: "thm",
          nom: "le lemme entraîne le partage",
          t: "S'il existe une telle matrice *M* pour un système, alors ce système a la propriété de partage des variables.",
          preuve: "Soit $φ → ψ$ une formule dont les deux côtés n'ont aucune variable commune. Choisissons une valuation de *M* qui donne à chaque variable de $φ$ une valeur de *X*, à chaque variable de $ψ$ une valeur de *Y* (possible : les variables sont distinctes ; les autres variables reçoivent n'importe quelle valeur). Comme *X* est close par les opérations, $φ$ prend une valeur $x$ de *X* ; de même $ψ$ prend une valeur $y$ de *Y*. Par (3), $x → y$ n'est pas désignée. Donc $φ → ψ$ n'est pas valide dans *M*. Mais tout théorème est valide dans *M* par (1) : $φ → ψ$ n'est pas un théorème.",
        },
        {
          b: "p",
          t: "Remarque sur les ingrédients. *X* et *Y* sont forcément disjointes : une valeur $x$ commune aux deux rendrait $x → x$ non désignée par (3), alors que l'identité est un théorème, désigné par (1). Ce que la construction de Belnap a de remarquable est d'obtenir cette séparation pour toutes les formules en même temps, y compris celles qui contiennent des implications imbriquées : c'est le prix d'une matrice assez riche.",
        },
        {
          b: "histoire",
          titre: "une preuve par matrice",
          t: "Le résultat de Belnap (1960) est la première démonstration d'une propriété de « pertinence » pour un système formel de l'implication. Il a ensuite été étendu à des systèmes plus faibles que R (B, DW, TW…) grâce à la sémantique ternaire du chapitre « La sémantique de Routley et Meyer ».",
        },
      ],
    },
    {
      id: "limites",
      titre: "Limites du critère",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Nécessaire, pas suffisant", t: "Le partage est une condition qui élimine ; il ne dit pas qu'une implication qui le vérifie est un théorème. Contre-exemples : $p → (q → p)$ et $(p ∧ (¬p ∨ q)) → q$ partagent une variable sans être des théorèmes de R (voir plus haut)." },
            { titre: "Un critère de lettres", t: "Il ne regarde que les *lettres*, pas le lien réel : une même lettre peut figurer des deux côtés sans qu'aucun lien n'existe. Il faut des critères plus fins : le signe des occurrences, l'usage des hypothèses (la déduction à indices du chapitre « Les systèmes R et E »)." },
            { titre: "Version à signes", t: "Anderson et Belnap ont établi une version plus forte, qui tient compte du *signe* des occurrences (polarité par la négation et la position d'antécédent) : une variable doit être commune avec le même signe. Elle vaut pour R et E, et elle sépare des cas que le partage simple laisse passer." },
            { titre: "Systèmes qui ne l'ont pas", t: "La logique classique ne l'a pas (elle prouve $p → (q → p)$), ni R-mingle (voir plus bas), ni les logiques de Lewis (*⥽*) : la condition est discriminante." },
          ],
        },
        {
          b: "h",
          t: "R-mingle viole le partage",
        },
        {
          b: "p",
          t: "Le système RM, ou R-mingle (R plus l'axiome de **mélange** $p → (p → p)$ ; chapitre suivant), contient $(p ∧ ¬p) → (q ∨ ¬q)$. C'est une conséquence de la sémantique de RM (les matrices de Sugihara), dont RM3 est la plus petite chaîne non classique :",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["(p ∧ ¬p) → (q ∨ ¬q)"],
          colonnes: "toutes",
          legende: "La formule est désignée sous les neuf valuations de RM3 : $p ∧ ¬p$ vaut toujours *0* ou *½*, $q ∨ ¬q$ toujours *½* ou *1*, et dans ce cas $a → b$ vaut $¬a ∨ b$, désignée. Aucune variable commune, pourtant : RM3 (et RM) n'a pas la propriété de partage.",
        },
        {
          b: "p",
          t: "Cela ne fait pas de RM une logique sans intérêt. Cela dit que **RM3 est un instrument de réfutation pour R**, pas une sémantique adéquate : tout théorème de R y est valide, mais l'inverse est faux (voir le chapitre « La sémantique de Routley et Meyer »).",
        },
      ],
    },
    {
      id: "premier-degre",
      titre: "La conséquence de premier degré",
      blocs: [
        {
          b: "p",
          t: "Pour les implications sans imbrication, le partage se précise en un **critère exact**. Une implication $φ → ψ$ du premier degré est un **entraînement tautologique** (*tautological entailment*, Anderson et Belnap, 1962) quand elle est valide dans FDE, c'est-à-dire quand toute valuation à quatre valeurs qui désigne $φ$ désigne $ψ$ ; ce sont exactement les implications du premier degré démontrables dans R et dans E.",
        },
        {
          b: "p",
          t: "Le critère exact (Anderson et Belnap) est : on met $φ$ en forme normale disjonctive et $ψ$ en forme normale conjonctive, sans simplifier $p ∧ ¬p$ ni $p ∨ ¬p$ ; alors $φ → ψ$ est valide dans FDE si et seulement si chaque disjoint de $φ$ et chaque conjoint de $ψ$ ont un **littéral** (une variable, niée ou non) en commun. Il est énoncé, démontré et illustré dans le chapitre « Les quatre valeurs de Belnap et Dunn » de la logique paraconsistante ; on ne le répète pas ici. Il contient le partage des variables (un littéral commun est une variable commune), mais il est bien plus fin : il regarde le signe, et confronte chaque disjoint à chaque conjoint.",
        },
        {
          b: "ex",
          titre: "le critère face au syllogisme disjonctif et à la distribution",
          t: [
            "$((p ∨ q) ∧ ¬p) → q$ : la forme disjonctive de l'antécédent est $(p ∧ ¬p) ∨ (q ∧ ¬p)$ ; le disjoint $p ∧ ¬p$ n'a pas le littéral $q$. Non valide : c'est le **syllogisme disjonctif**, qu'on étudie au dernier chapitre.",
            "$(p ∧ (q ∨ r)) → ((p ∧ q) ∨ r)$ : la forme disjonctive de l'antécédent est $(p ∧ q) ∨ (p ∧ r)$ ; la forme conjonctive du conséquent est $(p ∨ r) ∧ (q ∨ r)$. Chaque disjoint partage un littéral avec chaque conjoint ($p ∧ q$ avec $p ∨ r$ par $p$ et avec $q ∨ r$ par $q$ ; $p ∧ r$ avec les deux, par $p$ puis par $r$). Valide : c'est une forme de la distribution.",
          ],
        },
        {
          b: "retenir",
          t: [
            "**Partage des variables** : si $φ → ψ$ est un théorème de R, E ou T, alors $φ$ et $ψ$ ont une variable commune (Belnap, 1960).",
            "C'est une condition **nécessaire** de pertinence, pas suffisante : $p → (q → p)$ la satisfait au sommet et n'est pas un théorème.",
            "On rejette $p → (q → p)$ et $¬p → (p → q)$ par un détour : substituer, puis détacher avec une identité.",
            "Au premier degré, preuve par les valeurs B et N ; en général, preuve par la matrice de Belnap, qui sépare deux jeux de valeurs.",
            "Au premier degré, le critère exact est : chaque disjoint de la FND de $φ$ partage un littéral avec chaque conjoint de la FNC de $ψ$.",
            "R-mingle et RM3 violent le partage : RM3 sert à réfuter, non à fonder.",
          ],
        },
      ],
    },
    {
      id: "methode",
      titre: "Comment s'en servir : décider si une formule peut être un théorème",
      blocs: [
        {
          b: "p",
          t: "Voici une méthode en quatre temps pour réfuter qu'une formule soit un théorème de R (aucune ne le démontre : si toutes échouent, il faut chercher une preuve).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le sommet.** La formule est-elle de la forme $φ → ψ$ ? Si oui et si $φ$, $ψ$ n'ont aucune variable commune, ce n'est pas un théorème (partage).",
            "**Le détour.** Substitue des identités ($r → r$) ou leurs négations pour faire apparaître une implication sans variable commune, comme pour $p → (q → p)$.",
            "**Le test matriciel.** Calcule la formule dans RM3 : une valeur 0 réfute. Calcule-la, s'il s'agit du premier degré, dans FDE.",
            "**Le contre-modèle.** Construis un modèle de Routley-Meyer qui la rend fausse au monde normal (chapitre « La sémantique de Routley et Meyer »).",
          ],
        },
        {
          b: "ex",
          titre: "appliquer la méthode à $(p → q) → (p → (r → q))$",
          t: "Le sommet a une variable commune ($p$, $q$) : on ne conclut pas. Dans RM3, avec $p$ et $q$ valant ½ et $r$ valant 1, la formule vaut 0 : ce n'est pas un théorème de R. Elle est pourtant classiquement valide, et c'est une forme de l'affaiblissement.",
        },
        {
          b: "table-n",
          matrice: "RM3",
          f: ["(p → q) → (p → (r → q))"],
          legende: "Avec *p = ½*, *q = ½*, *r = 1* (une ligne de la table), la formule prend la valeur 0.",
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "e01",
      niveau: 1,
      notions: ["vsp"],
      type: "qcm",
      question: "Que dit la propriété de partage des variables ?",
      options: [
        { t: "Si $φ → ψ$ est un théorème, $φ$ et $ψ$ ont une variable propositionnelle commune", juste: true, pourquoi: "C'est l'énoncé de Belnap (1960), vrai pour R, E et T." },
        { t: "Si $φ$ et $ψ$ ont une variable commune, $φ → ψ$ est un théorème", pourquoi: "C'est la réciproque, qui est fausse : $p → (q → p)$ a une variable commune sans être un théorème de R." },
        { t: "Toute formule d'un théorème a une variable commune avec toutes les autres", pourquoi: "Le principe ne concerne que les implications, et seulement leurs deux côtés." },
        { t: "Toute variable d'un théorème apparaît dans une implication", pourquoi: "Le principe ne dit rien d'une telle chose." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["vsp", "rejets"],
      type: "qcm",
      question: "Laquelle de ces formules est rejetée **immédiatement** par le partage des variables ?",
      options: [
        { t: "$p → (q ∨ ¬q)$", juste: true, pourquoi: "L'antécédent n'a que $p$, le conséquent que $q$ : aucune variable commune." },
        { t: "$p → (q → p)$", pourquoi: "L'antécédent $p$ et le conséquent $q → p$ partagent $p$. Il faut un détour pour la rejeter." },
        { t: "$(p ∧ q) → p$", pourquoi: "Elle partage $p$ et c'est un théorème." },
        { t: "$¬p → (p → q)$", pourquoi: "Elle partage $p$ : le détour est nécessaire." },
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["vsp"],
      type: "vraifaux",
      affirmation: "Le principe de partage des variables a été démontré par Nuel Belnap en 1960.",
      juste: true,
      pourquoi: "C'est l'article « Entailment and Relevance » (*Journal of Symbolic Logic*, 25, 1960), repris dans *Entailment*.",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["vsp", "rejets"],
      type: "nombre",
      question: "Combien de variables communes ont l'antécédent et le conséquent de $(p ∧ q) → (q ∨ r)$ ?",
      reponse: 1,
      pourquoi: "Seule $q$ figure des deux côtés : $p$ n'est que dans l'antécédent, $r$ que dans le conséquent.",
    },
    {
      id: "e05",
      niveau: 2,
      notions: ["insuffisant"],
      type: "vraifaux",
      affirmation: "Si $φ$ et $ψ$ ont une variable commune, alors $φ → ψ$ est un théorème de R.",
      juste: false,
      pourquoi: "Le partage est nécessaire, non suffisant. Contre-exemple : $p → (q → p)$.",
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["rejets", "vsp"],
      type: "qcm",
      question: "Pour rejeter $p → (q → p)$ avec le partage, on remplace $p$ par $r → r$ puis on applique le modus ponens. Quelle implication sans variable commune obtient-on ?",
      options: [
        { t: "$q → (r → r)$", juste: true, pourquoi: "On obtient $(r → r) → (q → (r → r))$ ; on détache $r → r$ (un théorème) ; reste $q → (r → r)$, d'antécédent $q$ et de conséquent $r → r$ : rien en commun." },
        { t: "$r → (q → r)$", pourquoi: "Elle partage $r$ : elle n'est pas sans variable commune." },
        { t: "$(q → q) → p$", pourquoi: "On n'obtient rien de tel : $p$ a été remplacée par $r → r$." },
        { t: "$(r → r) → (r → r)$", pourquoi: "Elle partage $r$, et c'est un théorème." },
      ],
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["rejets"],
      type: "qcm",
      question: "Pour rejeter $¬p → (p → q)$ par le détour, par quelle formule remplace-t-on $p$ ?",
      options: [
        { t: "$¬(r → r)$, ce qui rend $¬p$ démontrable (double négation d'un théorème)", juste: true, pourquoi: "Alors $¬¬(r → r)$ est un théorème, on détache, et il reste $¬(r → r) → q$ : aucune variable commune." },
        { t: "$r → r$", pourquoi: "Alors $¬p$ devient $¬(r → r)$, qui n'est pas un théorème : on ne peut pas détacher." },
        { t: "$q$", pourquoi: "On obtiendrait $¬q → (q → q)$ qui partage $q$ et ne mène nulle part." },
        { t: "$¬q$", pourquoi: "Aucun détachement ne devient possible." },
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["rejets", "methode"],
      type: "vraifaux",
      affirmation: "$(p → p) → (q → q)$ n'est pas un théorème de R, bien que $p → p$ et $q → q$ en soient.",
      juste: true,
      pourquoi: "Les deux côtés n'ont aucune variable commune. Un théorème n'est pas impliqué par un autre simplement parce qu'il est vrai.",
    },
    csq("e09", 2, ["premier-degre"], "FDE", ["p ∧ q"], "p", "Valide dans FDE : si $p ∧ q$ est désignée, $p$ l'est (V ou B). C'est l'élimination de la conjonction, une inférence de premier degré et pertinente (le littéral $p$ est partagé)."),
    csq("e10", 2, ["premier-degre"], "FDE", ["p"], "p ∨ q", "Valide dans FDE : si $p$ est désignée, $p ∨ q$ l'est. C'est l'introduction de la disjonction ; le littéral $p$ est partagé."),
    {
      id: "e11",
      niveau: 2,
      notions: ["preuve-fde"],
      type: "valeur-n",
      matrice: "FDE",
      formule: "¬p ∧ (p ∨ ¬p)",
      valuation: { p: "B" },
      explication: "*¬B = B* ; *B ∨ B = B* ; *B ∧ B = B*. La valeur B est stable par $¬$, $∧$ et $∨$ : c'est ce qui permet, dans la preuve du partage pour le premier degré, de donner B à toutes les variables de l'antécédent.",
    },
    csq("e12", 2, ["premier-degre", "preuve-fde"], "FDE", ["p"], "q ∨ ¬q", "Non valide : avec *p* valant V (ou B) et *q* valant N, la conclusion vaut N, non désignée. Aucune variable commune : la valuation B pour *p* et N pour *q* de la preuve convient aussi."),
    csq("e13", 3, ["premier-degre"], "FDE", ["(p ∨ q) ∧ r"], "(p ∧ r) ∨ q", "Valide : l'antécédent s'écrit $(p ∧ r) ∨ (q ∧ r)$ et le conséquent $(p ∨ q) ∧ (r ∨ q)$ ; chaque disjoint partage un littéral avec chaque conjoint ($p ∧ r$ avec $p ∨ q$ par $p$, avec $r ∨ q$ par $r$ ; $q ∧ r$ avec $p ∨ q$ par $q$, avec $r ∨ q$ par $q$ et $r$)."),
    csq("e14", 3, ["premier-degre", "insuffisant"], "FDE", ["p ∧ (¬p ∨ q)"], "q", "Non valide, bien que $q$ soit partagée : le disjoint $p ∧ ¬p$ de la forme disjonctive n'a rien en commun avec le conjoint $q$ ; avec $p$ valant B et $q$ valant F, la prémisse vaut B."),
    csq("e15", 3, ["premier-degre"], "FDE", ["¬(p ∧ q)"], "¬p ∨ ¬q", "Valide : c'est une loi de De Morgan, qui vaut dans FDE ($¬(a ∧ b)$ et $¬a ∨ ¬b$ y ont la même valeur)."),
    csq("e16", 3, ["premier-degre"], "FDE", ["p ∧ (q ∨ r)"], "(p ∧ q) ∨ r", "Valide : la distribution vaut dans FDE ; l'antécédent s'écrit $(p ∧ q) ∨ (p ∧ r)$ et chaque disjoint partage un littéral avec chaque conjoint $p ∨ r$ et $q ∨ r$ de la conclusion."),
    csq("e17", 3, ["premier-degre"], "FDE", ["(p ∧ q) ∨ r"], "p ∨ r", "Valide : les disjoints de la prémisse sont $p ∧ q$ et $r$ ; ils partagent respectivement $p$ et $r$ avec l'unique conjoint $p ∨ r$."),
    csq("e18", 4, ["premier-degre"], "FDE", ["p"], "(p ∨ q) ∧ (¬p ∨ q)", "Non valide : le conjoint $¬p ∨ q$ et le disjoint $p$ n'ont aucun littéral commun. Avec *p* valant V et *q* valant F, $p ∨ q$ vaut V mais $¬p ∨ q$ vaut F, donc la conclusion vaut F."),
    csq("e19", 3, ["premier-degre"], "FDE", ["¬¬p"], "p", "Valide : la double négation est neutre dans FDE (échanger « dit vrai » et « dit faux » deux fois)."),
    taut("e20", 3, ["rm", "vsp"], "RM3", "(p ∧ ¬p) → (q ∨ ¬q)", "Valide dans RM3 alors que l'antécédent et le conséquent n'ont aucune variable commune : RM3 n'a pas la propriété de partage."),
    taut("e21", 3, ["rm", "methode"], "RM3", "(p → p) → (q → q)", "Avec $p → p$ valant 1 (pour $p$ valant 1 ou 0) et $q → q$ valant ½ (pour $q$ valant ½), *1 → ½ = 0* : non désignée. RM3 la réfute ici, alors que le partage la réfute déjà."),
    taut("e22", 4, ["methode", "insuffisant"], "RM3", "(p → q) → (p → (r → q))", "Avec *p = ½*, *q = ½*, *r = 1* : $p → q$ vaut ½ ; $r → q$ vaut *1 → ½ = 0* ; $p → (r → q)$ vaut *½ → 0 = 0* ; enfin *½ → 0 = 0* : la formule vaut 0. Les variables sont partagées et la formule est classique, mais ce n'est pas un théorème de R."),
    {
      id: "e23",
      niveau: 3,
      notions: ["premier-degre"],
      type: "nombre",
      question: "Combien de disjoints a la forme normale disjonctive (sans simplification) de $(p ∨ q) ∧ r$ ?",
      reponse: 2,
      pourquoi: "On distribue : $(p ∧ r) ∨ (q ∧ r)$, soit deux disjoints.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["preuve-fde"],
      type: "qcm",
      question: "Dans la preuve du partage pour le premier degré, quelles valeurs donne-t-on aux variables de $φ$ et à celles de $ψ$ ?",
      options: [
        { t: "B aux variables de $φ$, N à celles de $ψ$", juste: true, pourquoi: "Ces deux valeurs sont stables par $∧$, $∨$, $¬$ : $φ$ vaut B (désignée) et $ψ$ vaut N (non désignée)." },
        { t: "V aux variables de $φ$, F à celles de $ψ$", pourquoi: "V et F ne sont pas stables par la négation (*¬V* vaut F), donc la valeur de $φ$ n'est pas assurée." },
        { t: "N aux variables de $φ$, B à celles de $ψ$", pourquoi: "Le rôle est inversé : $φ$ vaudrait N, non désignée, et il n'y aurait rien à réfuter." },
        { t: "V partout", pourquoi: "La valeur désignée partout désigne aussi $ψ$ : on ne tient aucun contre-exemple." },
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["preuve-fde"],
      type: "vraifaux",
      affirmation: "Dans FDE, une formule en $∧$, $∨$, $¬$ dont toutes les variables valent N vaut N.",
      juste: true,
      pourquoi: "Par récurrence : $¬$N vaut N, N $∧$ N vaut N, N $∨$ N vaut N. La valeur N est stable.",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["matrice-belnap"],
      type: "qcm",
      question: "Quelle condition le lemme de séparation de Belnap impose-t-il entre *X* et *Y* ?",
      options: [
        { t: "*X* et *Y* sont closes par les opérations et, pour $x$ dans *X* et $y$ dans *Y*, $x → y$ n'est pas désignée", juste: true, pourquoi: "C'est ce qui permet d'affecter à $φ$ une valeur de *X* et à $ψ$ une valeur de *Y*, et de conclure que $φ → ψ$ prend une valeur non désignée." },
        { t: "*X* et *Y* contiennent toutes les valeurs désignées", pourquoi: "Alors $x → y$ aurait des chances d'être désignée, ce qui est contraire au but." },
        { t: "*X* et *Y* sont égales", pourquoi: "Alors $x → x$ serait non désignée, ce qui est faux : l'identité est un théorème." },
        { t: "*X* est vide", pourquoi: "Il faudrait alors donner des valeurs aux variables hors de *X* : le lemme n'aurait aucun sens." },
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["matrice-belnap", "vsp"],
      type: "vraifaux",
      affirmation: "Pour que la preuve par matrice marche, il faut que *X* et *Y* soient disjointes.",
      juste: true,
      pourquoi: "Si une valeur $x$ était à la fois dans *X* et dans *Y*, le cas $x → x$ serait à la fois désigné (identité, théorème) et non désigné (condition 3) : contradiction.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["rm", "vsp"],
      type: "qcm",
      question: "Pourquoi RM3 ne peut-elle pas servir à démontrer le partage des variables pour R ?",
      options: [
        { t: "Parce qu'elle valide des formules sans variable commune, comme $(p ∧ ¬p) → (q ∨ ¬q)$", juste: true, pourquoi: "Une matrice qui valide un contre-exemple au partage ne peut pas séparer les variables : la preuve de Belnap exige une matrice plus riche." },
        { t: "Parce qu'elle a trop de valeurs", pourquoi: "Elle n'en a que trois : c'est justement sa petitesse qui la limite." },
        { t: "Parce qu'elle n'est pas un modèle de R", pourquoi: "Elle en est un : les théorèmes de R y sont valides. C'est une autre propriété qui manque." },
        { t: "Parce qu'elle n'a pas de négation", pourquoi: "Elle a une négation, qui échange 1 et 0." },
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["methode", "insuffisant"],
      type: "qcm",
      question: "Que faire face à $((p → q) → p) → p$ (la loi de Peirce) ?",
      options: [
        { t: "Le sommet partage $p$ : le partage ne tranche pas ; RM3 la réfute (avec $p$ valant ½ et $q$ valant 0)", juste: true, pourquoi: "Le test matriciel suffit ici : la valeur est 0, donc ce n'est pas un théorème de R." },
        { t: "Le partage la rejette immédiatement", pourquoi: "L'antécédent contient $p$ et $q$, le conséquent $p$ : il y a une variable commune." },
        { t: "C'est un théorème de R car classiquement valide", pourquoi: "Tout théorème de R est classique, non l'inverse." },
        { t: "On ne peut rien faire sans la sémantique de Routley-Meyer", pourquoi: "RM3 suffit dans ce cas." },
      ],
    },
    {
      id: "e30",
      niveau: 5,
      notions: ["rejets", "vsp", "methode"],
      type: "vraifaux",
      affirmation: "Le partage des variables rejette immédiatement $p → ((q → r) → (q → r))$.",
      juste: true,
      pourquoi: "L'antécédent n'a que la variable $p$ ; le conséquent $(q → r) → (q → r)$ n'a que $q$ et $r$. Aucune variable commune : ce n'est pas un théorème de R, bien que $(q → r) → (q → r)$ en soit un.",
    },
  ]),
};
