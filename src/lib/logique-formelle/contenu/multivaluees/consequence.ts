import type { Chapitre } from "../types";

export const consequence: Chapitre = {
  id: "consequence",
  titre: "Valeurs désignées et conséquence",
  resume: "Conséquence par préservation des valeurs désignées, théorème de déduction local, compacité, logiques sans matrice finie, conséquence mixte (strict-tolérant) et thèse de Suszko.",
  notions: [
    { id: "conseq", nom: "Conséquence dans une matrice et choix des valeurs désignées" },
    { id: "taut-conseq", nom: "Mêmes tautologies, conséquences différentes" },
    { id: "tarski", nom: "Réflexivité, monotonie, coupure, structuralité" },
    { id: "dt-local", nom: "Le théorème de déduction local de Łn" },
    { id: "degres", nom: "Conserver la vérité ou conserver le degré" },
    { id: "finitaire", nom: "Compacité des matrices finies" },
    { id: "non-compact", nom: "Ł∞ n'est pas compacte" },
    { id: "sans-matrice", nom: "Logiques sans matrice finie ; matrices infinies et Łoś-Suszko" },
    { id: "produit", nom: "Sous-matrices et produits de matrices" },
    { id: "mixte", nom: "Conséquence mixte : strict-tolérant (Cobreros, Égré, Ripley, van Rooij)" },
    { id: "st-classique", nom: "ST sur Kleene fort égale la logique classique" },
    { id: "ts", nom: "Tolérant-strict : l'inférence qui échoue toujours" },
    { id: "suszko", nom: "La réduction de Suszko : bivaluations" },
    { id: "suszko-limites", nom: "La thèse de Suszko : portée et critiques" },
    {
      "id": "signes-consequence",
      "nom": "⊨ et ⊢ dans une matrice ; noms des valeurs (V, F, A, B, N)"
    },
  ],
  sections: [
    {
      id: "definition",
      titre: "Au-delà des tautologies",
      blocs: [
        {
          b: "p",
          t: "On a défini au premier chapitre la conséquence d'une matrice : $Γ ⊨ φ$ quand toute valuation qui désigne chaque formule de $Γ$ désigne $φ$. Cette relation est plus fine que l'ensemble des tautologies : deux matrices peuvent avoir les mêmes tautologies et des conséquences différentes, et deux logiques qui ont les mêmes tables mais d'autres valeurs désignées se séparent.",
        },
        {
          b: "ex",
          titre: "mêmes tautologies, conséquences différentes",
          t: "K3 et B3 n'ont aucune tautologie, et pourtant se séparent sur la conséquence : $p ⊨ p ∨ q$ vaut dans l'une et non dans l'autre (voir le chapitre « Les logiques de Kleene et de Bochvar »). Autre couple : la logique classique et LP (la logique du paradoxe, voir la logique « Logiques paraconsistantes ») ont les mêmes tautologies, mais le syllogisme disjonctif $p, ¬p ∨ q ⊨ q$ n'est valide que dans la première.",
        },
        {
          b: "table-n",
          matrice: "LP",
          f: ["p", "¬p ∨ q", "q"],
          legende: "Dans LP (B : à la fois vrai et faux ; V et B désignées), la ligne p = B, q = F désigne les deux prémisses sans désigner la conclusion : le syllogisme disjonctif est invalidé.",
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "⊨ n'a pas partout la même force",
              "t": "Dans toute matrice, $Γ ⊨ φ$ se lit « toute valuation qui désigne $Γ$ désigne $φ$ ». Mais *désigner* ne veut pas dire la même chose dans K3 (1 seule), dans LP (1 et ½) ou en logique classique : le même signe donne donc des conséquences différentes. Exemple : $p, ¬p ∨ q ⊨ q$ vaut dans K3 et dans la classique, pas dans LP."
            },
            {
              "titre": "Les noms des valeurs",
              "t": "Vrai se note 1 ou V ; faux 0 ou F ; la valeur intermédiaire ½ (K3, Ł3), A (B3, dénué de sens), B (LP, FDE : « les deux ») et, pour FDE, N (« aucune »). Dans les matrices du moteur, un nom suit la matrice : K3 et Ł3 emploient 1, ½, 0 ; B3 emploie V, A, F ; LP emploie V, B, F."
            },
            {
              "titre": "⊨ n'est pas ⊢",
              "t": "⊨ passe par des valuations ; ⊢ (dérivable) passe par un calcul de règles. Une matrice peut avoir un calcul correct et complet, ou n'en avoir aucun qui soit fini (voir la section sur la compacité)."
            }
          ]
        },
        {
          b: "thm",
          nom: "Propriétés structurelles de la conséquence matricielle",
          t: [
            "Pour toute matrice, la relation $⊨$ vérifie : **réflexivité** (si φ ∈ Γ, alors $Γ ⊨ φ$) ; **monotonie** (si $Γ ⊨ φ$, alors $Γ ∪ Δ ⊨ φ$) ; **coupure** (si $Γ ⊨ ψ$ pour chaque ψ ∈ Δ et $Γ ∪ Δ ⊨ φ$, alors $Γ ⊨ φ$) ; **structuralité** (elle est stable sous substitution uniforme des variables par des formules).",
          ],
          preuve: "La réflexivité est immédiate. Pour la monotonie, plus de prémisses restreignent les valuations à considérer. Pour la coupure, toute valuation qui désigne Γ désigne chaque ψ de Δ, donc Γ ∪ Δ, donc φ. Pour la structuralité, la valeur d'une formule substituée sous v est la valeur de la formule d'origine sous la valuation v' qui envoie chaque variable sur la valeur de sa substitution.",
        },
        {
          b: "p",
          t: "Les trois premières sont celles d'une *relation de conséquence de Tarski* ; la quatrième la rend *structurelle*. On y reviendra à propos de Suszko : sa thèse porte sur de telles relations, et c'est en relâchant l'une d'elles qu'on y échappe.",
        },
      ],
    },
    {
      id: "deduction",
      titre: "Déduction et degrés",
      blocs: [
        {
          b: "p",
          t: "En logique classique, $Γ, φ ⊨ ψ$ si et seulement si $Γ ⊨ φ → ψ$ : c'est le théorème de déduction. Il échoue dans Ł3 sous cette forme. Ainsi $p ∧ ¬p ⊨ q$ est valide (la prémisse n'est jamais vraie), mais $(p ∧ ¬p) → q$ n'est pas une tautologie : pour p = ½ et q = 0, elle vaut ½.",
        },
        {
          b: "thm",
          nom: "Déduction locale dans Łn",
          t: [
            "Dans Łn (n ≥ 2 valeurs), $Γ, φ ⊨ ψ$ si et seulement si Γ ⊨ φ^{(n−1)} → ψ, où φ^{(k)} est la conjonction forte de k copies de φ, de valeur max(0, k·a − (k − 1)).",
            "Pour Ł3 : $Γ, φ ⊨ ψ$ si et seulement si $Γ ⊨ φ → (φ → ψ)$. Pour Ł2, c'est le théorème de déduction classique.",
          ],
          preuve: "Sens « si » : par modus ponens, qui préserve la valeur 1 (si a = 1 et a → b = 1, alors b = 1). Sens « seulement si » : soit v une valuation qui désigne Γ et a la valeur de φ. Si a = 1, alors ψ est désignée (hypothèse), donc φ^{(n−1)} → ψ vaut 1. Sinon a ≤ (n − 2)/(n − 1), et (n − 1)·a − (n − 2) ≤ 0 : φ^{(n−1)} vaut 0, et 0 → ψ vaut 1. Pour Ł3, φ^{(2)} → ψ est équivalente à φ → (φ → ψ) par la loi de résiduation (a ⊗ b) → c = a → (b → c).",
        },
        {
          b: "table-n",
          matrice: "L3",
          f: ["(p ∧ ¬p) → q", "(p ∧ ¬p) → ((p ∧ ¬p) → q)"],
          legende: "La première colonne n'est pas toujours 1 ; la seconde l'est, comme le prévoit le théorème de déduction locale.",
        },
        {
          b: "h",
          t: "Conserver la vérité, ou conserver le degré",
        },
        {
          b: "p",
          t: "Pour une matrice linéaire, on peut aussi définir la conséquence **par préservation des degrés** : φ se déduit de Γ par degrés quand, sous toute valuation, la valeur de φ est au moins égale à la plus petite valeur des prémisses (Gottwald ; Font, 2009). Pour une prémisse unique, φ se déduit de ψ par degrés si et seulement si $ψ → φ$ est une tautologie de Łukasiewicz : le théorème de déduction ordinaire survit sous cette forme. Mais ce n'est plus la préservation de la vérité : $p ∧ ¬p ⊨ q$ est valide dans Ł3 par préservation de la vérité, et non par préservation des degrés. Le choix entre les deux est un choix philosophique : veut-on que les raisonnements conservent la vérité complète, ou qu'ils ne fassent pas baisser le degré ? La logique floue reprend cette conséquence (remarque « Conséquence de degré » du chapitre « Les logiques floues » de la logique « Logique floue »).",
        },
        {
          b: "retenir",
          t: [
            "La conséquence matricielle est réflexive, monotone, avec coupure et structurelle.",
            "Dans Łn, le théorème de déduction est local : $Γ, φ ⊨ ψ$ revient à Γ ⊨ φ^{(n−1)} → ψ ; dans Ł3, $φ → (φ → ψ)$.",
            "Préserver la vérité et préserver le degré donnent deux conséquences distinctes.",
          ],
        },
      ],
    },
    {
      id: "finitude",
      titre: "Compacité, matrices finies, matrices infinies",
      blocs: [
        {
          "b": "def",
          "titre": "⊢ : dérivable dans un calcul",
          "t": "$Γ ⊢ φ$ se lit « de $Γ$ on dérive $φ$ » dans un système de règles (chapitre « Langage et métalangage » de la logique de la métathéorie). Un calcul est **correct** quand $Γ ⊢ φ$ entraîne $Γ ⊨ φ$ et **fortement complet** quand $Γ ⊨ φ$ entraîne $Γ ⊢ φ$. C'est ce qui sert dans l'argument ci-dessous."
        },
        {
          b: "thm",
          nom: "Compacité des matrices finies",
          t: "Si une matrice a un nombre fini de valeurs, alors $Γ ⊨ φ$ si et seulement s'il existe un sous-ensemble fini $Γ₀ ⊆ Γ$ tel que $Γ₀ ⊨ φ$.",
          preuve: "Supposons qu'aucun Γ₀ fini ne donne la conséquence : pour chaque Γ₀, il y a une valuation qui désigne Γ₀ et ne désigne pas φ. L'espace des valuations est un produit de copies de l'ensemble fini V, donc compact (Tychonoff). Les ensembles de valuations qui désignent un γ donné, ou qui ne désignent pas φ, sont fermés (ouverts-fermés), et leur famille a la propriété d'intersection finie. Leur intersection est donc non vide : une valuation désigne tout Γ sans désigner φ. Donc $Γ ⊭ φ$.",
        },
        {
          b: "p",
          t: "Une matrice infinie peut n'être pas compacte. C'est le cas de Ł∞ avec la seule valeur 1 désignée : sa conséquence n'est pas finitaire, de sorte qu'aucun système de preuve fini (dont les preuves n'emploient qu'un nombre fini de prémisses) ne lui est fortement complet. Le théorème de non-compacité de Ł∞ et ses suites (complétude faible, complétude standard finie forte) sont au chapitre « Les logiques floues » de la logique « Logique floue ». Les Łn finis, eux, sont compacts, donc finitaires. Le nombre de valeurs ne décide pas seul : on peut dédoubler à l'infini les valeurs 1 et 0 de la matrice classique sans changer sa conséquence, qui reste compacte.",
        },
        {
          b: "h",
          t: "Quand aucune matrice finie ne suffit",
        },
        {
          b: "p",
          t: "Le principe des tiroirs du chapitre « Gödel, Post et les logiques à n valeurs » s'applique à toute logique qui valide $(p ↔ p) ∨ q$ et qui réfute chaque formule à tiroirs $F_n$ : c'est le cas de Ł∞ (donnez à n + 1 variables n + 1 valeurs distinctes) et de la logique de Gödel-Dummett LC. Aucune des deux n'est donc caractérisée par une matrice finie, et c'est aussi le cas de la logique intuitionniste (Gödel), pour laquelle une suite de matrices finies suffit toutefois (Jaśkowski). En revanche, toute logique dont la conséquence est structurelle a une sémantique par matrices, éventuellement infinies, par la construction de Lindenbaum : les formules elles-mêmes servent de valeurs, les valeurs désignées étant les formules d'une théorie. C'est le théorème de Łoś et Suszko (1958), repris par Wójcicki : toute relation de conséquence structurelle de Tarski est la conséquence d'une classe de matrices.",
        },
        {
          b: "def",
          titre: "sous-matrice et produit",
          t: [
            "Une **sous-matrice** est une matrice dont les valeurs sont une partie de celles de la première, stable sous les tables, avec les valeurs désignées correspondantes. Les tautologies d'une matrice sont incluses dans celles de ses sous-matrices (c'est ce qui sous-tend la comparaison des Łn).",
            "Le **produit** de deux matrices a pour valeurs les couples, pour tables les tables composante par composante, et pour valeurs désignées les couples de valeurs désignées. Ses tautologies sont l'intersection de celles des deux matrices, puisque une valuation du produit est un couple de valuations.",
          ],
        },
        {
          b: "rem",
          t: "C'est ainsi que les tautologies de Ł∞ sont celles du produit (infini) des Łn. Pour la *conséquence*, le produit n'est pas l'intersection : il valide en général davantage. Si les prémisses Γ sont insatisfiables dans l'une des deux matrices, aucune valuation du produit ne désigne Γ, et tout raisonnement de prémisses Γ y est valide, même s'il échoue dans l'autre matrice.",
        },
      ],
    },
    {
      id: "mixte",
      titre: "Deux ensembles de valeurs : strict et tolérant",
      blocs: [
        {
          b: "p",
          t: "Pourquoi une seule famille de valeurs désignées pour les prémisses et la conclusion ? Cobreros, Égré, Ripley et van Rooij (*Tolerant, classical, strict*, 2012) proposent de séparer. Pour les prédicats vagues, il faut des prémisses qu'on accepte au sens strict et une conclusion acceptée au sens tolérant : c'est la **conséquence strict-tolérante**, ST.",
        },
        {
          b: "def",
          titre: "conséquence mixte",
          t: "Sur les tables de Kleene fort, on distingue la vérité **stricte** (la valeur 1) et la vérité **tolérante** (une valeur au moins égale à ½, c'est-à-dire différente de 0). La conséquence mixte Γ ⊨ ST φ demande : sous toute valuation qui rend toutes les prémisses strictement vraies, φ est tolérantement vraie. De même ⊨ SS (c'est K3), ⊨ TT (c'est LP) et ⊨ TS.",
        },
        {
          b: "cartes",
          items: [
            { titre: "SS : strict-strict", t: "Prémisses à 1, conclusion à 1. C'est K3 : on perd le tiers exclu comme loi." },
            { titre: "TT : tolérant-tolérant", t: "Prémisses ≥ ½, conclusion ≥ ½. C'est LP : on perd le syllogisme disjonctif et le modus ponens." },
            { titre: "ST : strict-tolérant", t: "Prémisses à 1, conclusion ≥ ½. Elle est classique pour les inférences, sans transitivité en présence d'un prédicat de vérité transparent (Ripley 2013)." },
            { titre: "TS : tolérant-strict", t: "Prémisses ≥ ½, conclusion à 1. Sans constantes, aucune inférence n'est valide." },
          ],
        },
        {
          b: "thm",
          nom: "ST égale la logique classique",
          t: "Dans le langage de ¬, ∧, ∨, → (avec les tables de Kleene fort), Γ ⊨ ST φ si et seulement si $Γ ⊨ φ$ en logique classique. En particulier, toute tautologie classique est tolérantement vraie sous toute valuation de K3, et le tiers exclu est ST-valide.",
          preuve: "Si $Γ ⊨ φ$ classiquement et qu'une valuation de K3 donne 1 aux prémisses et 0 à φ, tout raffinement classique de cette valuation (monotonie de Kleene) garde les prémisses à 1 et φ à 0 : contre-exemple classique, absurde. Réciproquement, un contre-exemple classique est une valuation de K3 qui donne 1 aux prémisses et 0 à φ.",
        },
        {
          b: "p",
          t: "La conséquence ST ne perd donc rien sur les inférences classiques, mais la propriété de coupure (voir plus haut) y est invalidée dès qu'on ajoute un prédicat de vérité transparent : c'est ce qui permet à la théorie de traiter le menteur, et (selon ses auteurs) le sorite, sans abandonner aucune inférence classique, mais en abandonnant la transitivité de la conséquence.",
        },
        {
          b: "thm",
          nom: "TS est vide",
          t: "Dans le langage sans constantes, aucune inférence n'est TS-valide, pas même p ⊨ TS p : la réflexivité tombe.",
          preuve: "Sous la valuation qui donne ½ à toutes les variables, toute formule vaut ½ : toutes les prémisses sont tolérantement vraies, mais la conclusion n'est pas strictement vraie.",
        },
        {
          b: "p",
          t: "Chemla, Égré et Spector (2017) étudient les couples (valeurs désignées des prémisses, valeurs désignées de la conclusion) possibles, et les généralisent à des conclusions multiples (séquents), ce qui restitue la symétrie entre prémisses et conclusions.",
        },
      ],
    },
    {
      id: "suszko",
      titre: "La thèse de Suszko",
      blocs: [
        {
          b: "histoire",
          titre: "Suszko, 1975-1977",
          t: "Roman Suszko, dans *Remarks on Łukasiewicz's three-valued logic* (1975) et *The Fregean axiom and Polish mathematical logic in the 1920s* (1977), soutient que les logiques à plusieurs valeurs sont, en un sens précis, des logiques à deux valeurs : les valeurs en plus sont des valeurs *algébriques*, auxiliaires du calcul, non des valeurs logiques. Il n'y a que deux valeurs logiques, le vrai (valeurs désignées) et le faux (les autres).",
        },
        {
          b: "def",
          titre: "bivaluation associée à une valuation",
          t: "Soit une matrice M, de valeurs désignées D. À chaque valuation v, on associe la **bivaluation** t v qui envoie chaque formule sur 1 si sa valeur sous v est désignée, sur 0 sinon.",
        },
        {
          b: "thm",
          nom: "Réduction de Suszko",
          t: "Γ ⊨ M φ si et seulement si toute bivaluation t v qui donne 1 à toutes les formules de Γ donne 1 à φ.",
          preuve: "C'est une reformulation : t v(γ) = 1 signifie que v(γ) est désignée. Une valuation qui est un contre-exemple de Γ ⊨ M φ est exactement une valuation dont la bivaluation donne 1 à Γ et 0 à φ.",
        },
        {
          b: "p",
          t: "La preuve est triviale ; l'intérêt est de retrouver la même conséquence avec seulement deux valeurs, pour *toute* matrice, et même pour toute relation structurelle de Tarski (Łoś-Suszko). Mais la réduction a un prix : les bivaluations ne sont pas vérifonctionnelles.",
        },
        {
          b: "ex",
          titre: "une négation qui n'est plus une table",
          t: "Dans Ł3, p = ½ et p = 0 donnent tous deux t(p) = 0. Mais pour p = ½, t(¬p) = 0 (car ¬p = ½) ; pour p = 0, t(¬p) = 1. La valeur de t(¬p) n'est pas une fonction de t(p) : la bivalence est retrouvée, la vérifonctionnalité perdue.",
        },
        {
          b: "h",
          t: "Portée et critiques",
        },
        {
          b: "liste",
          items: [
            "**Pour Suszko** : les valeurs « algébriques » sont un artifice de calcul ; la logique n'a que deux valeurs de vérité, comme le voulait Frege.",
            "**Contre** : une sémantique bivalente sans vérifonctionnalité n'explique plus la valeur d'un composé par celles de ses parties, ce que font les matrices : les bivaluations se lisent sur les matrices, qu'elles ne remplacent pas pour le calcul. Caleiro, Carnielli, Coniglio et Marcos (2005) défendent au contraire la thèse et en donnent une version effective pour les matrices finies.",
            "**Les limites** : la thèse vaut pour les relations de conséquence réflexives, monotones et transitives. Elle ne dit rien des relations qui sortent de ce cadre : la conséquence TS (non réflexive), la conséquence ST en présence d'un prédicat de vérité transparent (non transitive) et la q-conséquence de Malinowski (1990), qui fait intervenir des valeurs *rejetées* en plus des valeurs désignées. Sans prédicat de vérité, ST est la logique classique, donc tarskienne.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Tautologies et conséquence se séparent : deux matrices peuvent avoir les mêmes tautologies et des conséquences différentes (K3 et B3 ; la logique classique et LP).",
            "Les matrices finies sont compactes ; Ł∞ ne l'est pas ; Ł∞, LC et l'intuitionnisme n'ont pas de matrice finie.",
            "La conséquence mixte sépare strict et tolérant : ST est classique sur les inférences, TS est vide.",
            "Suszko : toute conséquence de matrice se représente par des bivaluations, au prix de la vérifonctionnalité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "c01", niveau: 1, notions: ["conseq"], type: "consequence-n", matrice: "K3", premisses: ["p", "q"], conclusion: "p ∧ q" },
    { id: "c02", niveau: 1, notions: ["conseq"], type: "consequence-n", matrice: "classique", premisses: ["p ∨ q", "¬p"], conclusion: "q" },
    { id: "c03", niveau: 1, notions: ["conseq", "taut-conseq"], type: "consequence-n", matrice: "LP", premisses: ["p", "¬p ∨ q"], conclusion: "q" },
    { id: "c04", niveau: 2, notions: ["taut-conseq"], type: "tautologie-n", matrice: "LP", formule: "p ∨ ¬p" },
    { id: "c05", niveau: 2, notions: ["taut-conseq"], type: "vraifaux", affirmation: "Deux matrices qui ont les mêmes tautologies ont forcément la même conséquence.", juste: false, pourquoi: "La logique classique et LP ont les mêmes tautologies, mais $p, ¬p ∨ q ⊨ q$ n'est valide que dans la première." },
    { id: "c06", niveau: 2, notions: ["tarski"], type: "qcm", question: "Quelle propriété dit que si Γ ⊨ φ, alors Γ ∪ Δ ⊨ φ ?", options: [
      { t: "La monotonie", juste: true, pourquoi: "Ajouter des prémisses ne retire rien." },
      { t: "La réflexivité", pourquoi: "Elle dit que Γ ⊨ φ si φ ∈ Γ." },
      { t: "La coupure", pourquoi: "Elle permet d'éliminer un lemme intermédiaire." },
      { t: "La structuralité", pourquoi: "Elle dit que la conséquence est stable par substitution." },
    ] },
    { id: "c07", niveau: 2, notions: ["tarski"], type: "vraifaux", affirmation: "La conséquence de toute matrice est réflexive : si φ appartient à Γ, alors Γ ⊨ φ.", juste: true, pourquoi: "Une valuation qui désigne toutes les formules de Γ désigne en particulier φ." },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-consequence"
      ],
      "type": "consequence-n",
      "matrice": "K3",
      "premisses": [
        "p",
        "¬p ∨ q"
      ],
      "conclusion": "q"
    },
    {
      "id": "sg3",
      "niveau": 2,
      "notions": [
        "signes-consequence"
      ],
      "type": "qcm",
      "question": "Le syllogisme disjonctif (p, ¬p ∨ q ⊨ q) est invalide dans LP et valide dans K3. Quelle est la raison ?",
      "options": [
        {
          "t": "Les tables sont les mêmes, mais LP désigne aussi ½ : une valuation peut désigner les prémisses sans désigner q",
          "juste": true,
          "pourquoi": "Avec p = ½ et q = 0, p vaut ½ (désignée), ¬p ∨ q vaut ½ (désignée), et q vaut 0."
        },
        {
          "t": "LP n'a pas de négation",
          "pourquoi": "Elle existe et laisse ½ en place."
        },
        {
          "t": "K3 désigne plus de valeurs que LP",
          "pourquoi": "C'est l'inverse : K3 ne désigne que 1."
        },
        {
          "t": "Le signe ⊨ change de table de vérité entre les deux logiques",
          "pourquoi": "Ce sont les valeurs désignées qui changent, pas les tables."
        }
      ]
    },
    { id: "c08", niveau: 3, notions: ["tarski", "conseq"], type: "consequence-n", matrice: "K3", premisses: ["p ∨ q", "¬p ∨ r"], conclusion: "q ∨ r" },
    { id: "c09", niveau: 3, notions: ["dt-local"], type: "consequence-n", matrice: "L3", premisses: ["p ∧ ¬p"], conclusion: "q" },
    { id: "c10", niveau: 3, notions: ["dt-local"], type: "tautologie-n", matrice: "L3", formule: "(p ∧ ¬p) → q" },
    { id: "c11", niveau: 3, notions: ["dt-local"], type: "tautologie-n", matrice: "L3", formule: "(p ∧ ¬p) → ((p ∧ ¬p) → q)" },
    { id: "c12", niveau: 3, notions: ["dt-local"], type: "qcm", question: "Dans Ł3, $Γ, φ ⊨ ψ$ équivaut à…", options: [
      { t: "$Γ ⊨ φ → (φ → ψ)$", juste: true, pourquoi: "C'est le théorème de déduction local pour trois valeurs." },
      { t: "$Γ ⊨ φ → ψ$", pourquoi: "C'est le théorème classique, qui échoue dans Ł3." },
      { t: "$Γ ⊨ ψ → φ$", pourquoi: "Ce serait la réciproque, sans lien avec la déduction." },
      { t: "$Γ ⊨ φ ∧ ψ$", pourquoi: "Aucun rapport." },
    ] },
    { id: "c13", niveau: 3, notions: ["degres"], type: "vraifaux", affirmation: "Dans Ł3, $p ∧ ¬p ⊨ q$ est valide pour la conséquence par préservation de la vérité, mais non pour la conséquence par préservation du degré.", juste: true, pourquoi: "La prémisse n'est jamais à 1 (premier cas), mais pour p = ½ et q = 0 son degré ½ dépasse celui de la conclusion (second cas)." },
    { id: "c14", niveau: 3, notions: ["degres"], type: "valeur-n", matrice: "L3", formule: "(p ∧ ¬p) → q", valuation: { p: "½", q: "0" }, consigne: "Cette valeur, inférieure à 1, montre l'échec de la conséquence par degrés." },
    { id: "c15", niveau: 3, notions: ["finitaire"], type: "qcm", question: "Pourquoi la conséquence d'une matrice finie est-elle compacte ?", options: [
      { t: "L'espace des valuations est compact, produit de copies d'un ensemble fini", juste: true, pourquoi: "Une famille de fermés qui a la propriété d'intersection finie a une intersection non vide." },
      { t: "Parce que toute matrice finie est classique", pourquoi: "Ł3 est finie et n'est pas classique." },
      { t: "Parce qu'il n'y a que deux valeurs", pourquoi: "On parle de n valeurs quelconques." },
      { t: "Parce que les formules sont en nombre fini", pourquoi: "Il y en a une infinité." },
    ] },
    { id: "c16", niveau: 3, notions: ["finitaire", "non-compact"], type: "vraifaux", affirmation: "Toute logique à une infinité de valeurs est non compacte.", juste: false, pourquoi: "Ł∞ ne l'est pas, mais le nombre de valeurs ne décide pas à lui seul : la matrice classique dont on dédouble à l'infini les valeurs 1 et 0 est infinie et sa conséquence reste compacte." },
    { id: "c22", niveau: 3, notions: ["produit"], type: "vraifaux", affirmation: "Les tautologies du produit de deux matrices sont celles qui sont des tautologies des deux.", juste: true, pourquoi: "Une valuation du produit est un couple de valuations, et la valeur est désignée si les deux composantes le sont." },
    { id: "c23", niveau: 3, notions: ["produit"], type: "vraifaux", affirmation: "Ł4 est, à isomorphisme près, une sous-matrice de Ł7 : toute tautologie de Ł7 est donc une tautologie de Ł4.", juste: true, pourquoi: "Les valeurs 0, 2/6, 4/6, 1 de Ł7 sont stables sous les tables et forment une copie de Ł4 (3 divise 6). Une tautologie de Ł7 est désignée sous toute valuation, en particulier sous celles qui restent dans cette sous-matrice." },
    { id: "c24", niveau: 3, notions: ["mixte"], type: "qcm", question: "Dans la conséquence ST, que demande-t-on ?", options: [
      { t: "Prémisses strictement vraies (valeur 1), conclusion tolérantement vraie (valeur ≥ ½)", juste: true, pourquoi: "C'est la définition de strict-tolérant." },
      { t: "Prémisses et conclusion à la valeur 1", pourquoi: "C'est SS, c'est-à-dire K3." },
      { t: "Prémisses et conclusion à ≥ ½", pourquoi: "C'est TT, c'est-à-dire LP." },
      { t: "Prémisses ≥ ½ et conclusion à 1", pourquoi: "C'est TS." },
    ] },
    { id: "c25", niveau: 3, notions: ["mixte"], type: "nombre", question: "Avec les deux seuils strict (valeur 1) et tolérant (valeur ≥ ½), combien de couples (prémisses, conclusion) peut-on former ?", reponse: 4, pourquoi: "Deux choix pour les prémisses, deux pour la conclusion : SS, ST, TS, TT." },
    { id: "c30", niveau: 3, notions: ["suszko"], type: "qcm", question: "Dans la réduction de Suszko, la bivaluation d'une valuation v donne 1 à une formule quand…", options: [
      { t: "sa valeur sous v est désignée", juste: true, pourquoi: "On réduit les valeurs aux deux classes : désignées et non désignées." },
      { t: "sa valeur sous v est 1", pourquoi: "Cela serait vrai seulement si 1 est la seule valeur désignée." },
      { t: "elle est une tautologie", pourquoi: "La bivaluation est définie pour toute formule, tautologique ou non." },
      { t: "sa valeur est ½", pourquoi: "½ n'est pas désignée dans la plupart des logiques du cours." },
    ] },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-consequence"
      ],
      "type": "consequence-n",
      "matrice": "LP",
      "premisses": [
        "p",
        "¬p ∨ q"
      ],
      "conclusion": "q"
    },
    { id: "c17", niveau: 4, notions: ["non-compact", "finitaire"], type: "vraifaux", affirmation: "Une logique dont la conséquence n'est pas compacte peut avoir un système de preuve fini (preuves à prémisses en nombre fini) fortement complet.", juste: false, pourquoi: "Si le système était correct et fortement complet, $Γ ⊨ φ$ donnerait $Γ ⊢ φ$, donc $Γ₀ ⊢ φ$ pour une partie finie $Γ₀$ de $Γ$ (une preuve est finie), donc $Γ₀ ⊨ φ$ : la conséquence serait compacte." },
    { id: "c18", niveau: 4, notions: ["non-compact", "finitaire"], type: "qcm", question: "Pour quelles matrices le cours garantit-il une conséquence compacte ?", options: [
      { t: "Toutes les matrices finies, par exemple Ł7", juste: true, pourquoi: "L'espace des valuations est un produit de copies d'un ensemble fini, donc compact." },
      { t: "Ł∞, parce que ses valeurs forment un intervalle borné", pourquoi: "Ł∞ n'est pas compacte, malgré la bornitude de [0, 1] : la compacité des valuations ne suffit pas, car les ensembles de valuations en jeu ne sont pas fermés." },
      { t: "Toutes les matrices infinies", pourquoi: "Certaines le sont, d'autres non : tout dépend de la matrice." },
      { t: "Seulement la matrice classique", pourquoi: "Toute matrice finie convient, comme Ł3 ou K3." },
    ] },
    { id: "c20", niveau: 4, notions: ["sans-matrice"], type: "qcm", question: "Quel résultat affirme que toute logique à conséquence structurelle de Tarski a une sémantique matricielle ?", options: [
      { t: "Łoś et Suszko (1958), avec les matrices de Lindenbaum", juste: true, pourquoi: "Les formules servent de valeurs, les théories de valeurs désignées." },
      { t: "Gödel (1932)", pourquoi: "Gödel montre l'absence de matrice finie pour l'intuitionnisme." },
      { t: "Słupecki (1936)", pourquoi: "Il s'agit de complétude fonctionnelle." },
      { t: "McNaughton (1951)", pourquoi: "Il s'agit des fonctions définissables dans Ł∞." },
    ] },
    { id: "c21", niveau: 4, notions: ["sans-matrice", "produit"], type: "vraifaux", affirmation: "La logique de Łukasiewicz à une infinité de valeurs n'est caractérisée par aucune matrice finie.", juste: true, pourquoi: "Elle valide $(p ↔ p) ∨ q$ mais réfute chaque formule à tiroirs $F_n$ (on donne à n + 1 variables n + 1 valeurs distinctes) : par le principe des tiroirs, aucune matrice à n valeurs ne peut la caractériser." },
    { id: "c26", niveau: 4, notions: ["st-classique"], type: "vraifaux", affirmation: "Le tiers exclu est ST-valide : sous toute valuation de K3, $p ∨ ¬p$ vaut au moins ½.", juste: true, pourquoi: "Les valeurs possibles de $p ∨ ¬p$ sont 1 (p = 1 ou 0) et ½ (p = ½) : jamais 0." },
    { id: "c27", niveau: 4, notions: ["st-classique"], type: "qcm", question: "Pourquoi une inférence classiquement valide est-elle ST-valide ?", options: [
      { t: "Par monotonie de Kleene : un contre-exemple de K3 se raffinerait en contre-exemple classique", juste: true, pourquoi: "Si les prémisses valent 1 et la conclusion 0, tout raffinement classique garde ces valeurs." },
      { t: "Parce que K3 a des tautologies", pourquoi: "K3 n'en a pas." },
      { t: "Parce que ½ est désigné", pourquoi: "Seule la conclusion est jugée tolérante." },
      { t: "Parce que ST n'a aucune règle", pourquoi: "Elle valide toutes les règles classiques." },
    ] },
    { id: "c28", niveau: 4, notions: ["ts"], type: "qcm", question: "Quelle valuation de K3 réfute à elle seule toute inférence TS sans constantes ?", options: [
      { t: "Celle qui donne ½ à toutes les variables", juste: true, pourquoi: "Toute formule vaut alors ½ : les prémisses sont tolérantement vraies, la conclusion n'est pas strictement vraie." },
      { t: "Celle qui donne 1 à toutes les variables", pourquoi: "Elle ne réfute pas $p ⊨ p$ : la conclusion y vaut 1." },
      { t: "Celle qui donne 0 à toutes les variables", pourquoi: "Elle ne réfute pas $p ⊨ p$ : la prémisse y vaut 0, donc n'est pas tolérantement vraie." },
      { t: "Aucune valuation ne le fait", pourquoi: "La valuation constante ½ le fait : TS est vide sans constantes." },
    ] },
    { id: "c29", niveau: 4, notions: ["ts", "mixte"], type: "qcm", question: "Laquelle de ces propriétés manque à la conséquence TS ?", options: [
      { t: "La réflexivité", juste: true, pourquoi: "φ ⊨_TS φ est refusée par la valuation où φ vaut ½." },
      { t: "Rien ne lui manque", pourquoi: "Elle est vide, donc non réflexive." },
      { t: "La monotonie, seule", pourquoi: "Elle est vacuement monotone, ne valant aucune inférence." },
      { t: "La structuralité, seule", pourquoi: "Une relation vide est structurelle." },
    ] },
    { id: "c31", niveau: 4, notions: ["suszko"], type: "vraifaux", affirmation: "Dans Ł3, la valeur de t(¬p) est une fonction de t(p).", juste: false, pourquoi: "p = ½ et p = 0 donnent t(p) = 0, mais t(¬p) = 0 dans le premier cas et 1 dans le second." },
    { id: "c32", niveau: 4, notions: ["suszko-limites"], type: "qcm", question: "Pourquoi la thèse de Suszko ne s'applique-t-elle pas à la conséquence TS ?", options: [
      { t: "Elle porte sur les relations réflexives, monotones et transitives, et TS n'est pas réflexive", juste: true, pourquoi: "p ⊨ p échoue en TS : elle sort du cadre tarskien." },
      { t: "Parce que TS est vérifonctionnelle", pourquoi: "La vérifonctionnalité n'est pas la question." },
      { t: "Parce que TS n'a que deux valeurs", pourquoi: "Elle en a trois." },
      { t: "Parce que Suszko ne parle pas de Kleene", pourquoi: "Ce n'est pas la raison." },
    ] },
    { id: "c33", niveau: 5, notions: ["suszko-limites", "suszko"], type: "vraifaux", affirmation: "Dans K3, avec la seule valeur 1 désignée, la bivaluation t est vérifonctionnelle pour la conjonction (t(p ∧ q) dépend de t(p) et de t(q)) mais non pour la négation.", juste: true, pourquoi: "t(p ∧ q) = 1 exactement quand t(p) = t(q) = 1. Mais p = ½ et p = 0 donnent t(p) = 0 alors que t(¬p) = 0 dans le premier cas et 1 dans le second." },
    { id: "c34", niveau: 5, notions: ["conseq"], type: "consequence-n", matrice: "G3", premisses: ["¬¬p"], conclusion: "p", consigne: "Dans G3, l'élimination de la double négation est-elle valide comme règle ?" },
    { id: "c35", niveau: 5, notions: ["conseq", "taut-conseq"], type: "consequence-n", matrice: "L3", premisses: ["¬¬p"], conclusion: "p" },
  ],
};
