import type { Chapitre, ModeleSaisi } from "../types";

/** Un distributeur : w1 attente, w2 pièce insérée, w3 café servi, w4 thé servi. i insère, c et t servent, r rend la pièce. */
const dist: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { i: [["w1", "w2"]], c: [["w2", "w3"]], t: [["w2", "w4"]], r: [["w2", "w1"]] },
  valuation: { p: ["w2"], q: ["w3", "w4"], s: ["w3"] },
};

/** Un modèle abstrait : a de w1 vers w2 et w3, puis w2 vers w4 ; b de w2 vers w3 et de w3 vers w4. */
const abstrait: ModeleSaisi = {
  mondes: ["w1", "w2", "w3", "w4"],
  relations: { a: [["w1", "w2"], ["w1", "w3"], ["w2", "w4"]], b: [["w2", "w3"], ["w3", "w4"]] },
  valuation: { p: ["w2", "w4"], q: ["w3"] },
};

export const programmes: Chapitre = {
  id: "programmes",
  titre: "Actions et programmes",
  resume: "Composer, choisir, répéter, tester : les programmes comme relations entre états, et les instructions usuelles codées avec ces quatre opérations.",
  notions: [
    { id: "histoire", nom: "Origines : Floyd, Hoare, Pratt, Fischer et Ladner" },
    { id: "relation", nom: "Un programme est une relation entre états" },
    { id: "deterministe", nom: "Programmes déterministes, partiels, non déterministes" },
    { id: "composition", nom: "La composition α ; β" },
    { id: "choix", nom: "Le choix α ∪ β" },
    { id: "iteration", nom: "L'itération α*" },
    { id: "test", nom: "Le test φ?" },
    { id: "grammaire", nom: "Grammaire et priorités des programmes réguliers" },
    { id: "skip-abort", nom: "Les programmes skip et abort" },
    { id: "si-sinon", nom: "L'instruction si… alors… sinon" },
    { id: "tant-que", nom: "L'instruction tant que" },
    { id: "gardees", nom: "Répéter… jusqu'à et commandes gardées" },
    { id: "algebre", nom: "Algèbre des programmes" },
    { id: "signes-programmes", nom: "∪, * et ? : ne pas les confondre avec ∨, les ensembles, les questions" },
  ],
  sections: [
    {
      id: "origines",
      titre: "Pourquoi une logique des programmes",
      blocs: [
        {
          b: "p",
          t: "Un programme change le monde : il part d'un état de la mémoire et en produit un autre. Une formule ordinaire décrit un état ; elle ne dit rien de ce qui arrive quand on exécute quelque chose. La **logique dynamique** ajoute au langage une modalité par programme : $[α]φ$ se lit « après tout déroulement de α, φ est vrai » et $⟨α⟩φ$ « il existe un déroulement de α après lequel φ est vrai ». C'est une logique modale (voir le chapitre « La sémantique de Kripke » de la logique modale) où la boîte n'est plus unique mais indexée par des programmes, et où les programmes se construisent les uns à partir des autres.",
        },
        {
          b: "histoire",
          titre: "De la vérification à la logique dynamique",
          t: [
            "**Turing** (1949) propose déjà de vérifier un gros calcul en annotant le programme d'assertions. **Floyd** (1967, *Assigning meanings to programs*) annote les flèches d'un organigramme ; **Hoare** (1969, *An axiomatic basis for computer programming*) en tire une logique de triplets {P} C {Q} (voir le chapitre « La logique de Hoare »).",
            "**Engeler** (1967) et **Salwicki** (1970, logique algorithmique) intègrent déjà des programmes dans les formules. En 1976, **Vaughan Pratt** (*Semantical considerations on Floyd–Hoare logic*, FOCS) observe que *P → [C]Q* est une formule modale et propose la logique dynamique.",
            "**Fischer et Ladner** (1977, *Propositional modal logic of programs*, STOC ; puis 1979, *Propositional dynamic logic of regular programs*, JCSS) étudient le fragment propositionnel, la PDL : propriété du modèle fini, algorithme de décision. **Harel** (1979) traite le premier ordre. Le traité de référence est celui de Harel, Kozen et Tiuryn, *Dynamic Logic* (2000).",
          ],
        },
        {
          b: "rem",
          t: "La PDL est propositionnelle : ses états sont des points abstraits où des variables sont vraies ou fausses, et ses programmes atomiques sont des lettres. Dans la version du premier ordre, un état est une affectation de valeurs aux variables d'un programme et les programmes atomiques sont des affectations $x := t$. Ce chapitre n'a besoin que du cadre abstrait.",
        },
      ],
    },
    {
      id: "relations",
      titre: "Un programme, c'est une relation",
      blocs: [
        {
          b: "def",
          titre: "état et programme",
          t: [
            "Un **état** est une description complète de la situation pertinente (contenu de la mémoire, position d'un robot…). Dans un modèle, c'est un monde.",
            "Un **programme** α est interprété par une relation R(α) entre états : *(s, t) ∈ R(α)* quand α, lancé en s, **peut** se terminer en t. On appelle R(α) la **sémantique relationnelle** du programme.",
          ],
        },
        {
          b: "p",
          t: "Voici un distributeur de boissons. Quatre états : attente (w1), pièce insérée (w2), café servi (w3), thé servi (w4). Le programme $i$ insère la pièce, $c$ sert un café, $t$ un thé, $r$ rend la pièce. La variable $p$ dit « la pièce est dans la machine », $q$ « une boisson est servie » et $s$ « c'est un café ». Les lettres de programmes ($i$, $c$, $t$, $r$) et celles de formules ($p$, $q$, $s$) sont de natures différentes : le contexte les distingue.",
        },
        {
          b: "kripke",
          modele: dist,
          formules: ["⟨i⟩p", "[c]q", "⟨c⟩s", "[c]⊥"],
          titre: "Le distributeur",
          legende: "Chaque flèche porte le nom de son programme. Choisis une formule pour voir en quels états elle est vraie.",
        },
        {
          b: "piege",
          titre: "Vérité à vide",
          t: "Dans le distributeur, $[c]q$ est vraie même en w1, où le programme $c$ ne peut pas se dérouler : il n'y a aucun état d'arrivée, donc tous ceux-là (aucun) vérifient $q$. De même $[c]⊥$ est vraie exactement là où $c$ est **bloqué**. À l'inverse $⟨c⟩⊤$ dit que $c$ peut s'exécuter. Ne confonds pas « $[α]φ$ est vraie » et « α peut se dérouler ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déterministe", t: "Au plus un état d'arrivée depuis chaque état : R(α) est une fonction partielle. Dans le modèle, la relation du programme est « partiellement fonctionnelle »." },
            { titre: "Total", t: "Au moins un état d'arrivée depuis chaque état : $⟨α⟩⊤$ est vraie partout." },
            { titre: "Non déterministe", t: "Plusieurs arrivées possibles depuis un même état (un choix, un tirage). Les modalités *[α]* et *⟨α⟩* y diffèrent : toutes les issues contre au moins une." },
            { titre: "Bloqué ou divergent", t: "Aucune arrivée depuis cet état. La sémantique relationnelle ne distingue pas « échoue », « refuse de se lancer » et « boucle sans fin » : toutes laissent R(α) sans couple." },
          ],
        },
        {
          b: "rem",
          t: "Ce choix a un prix. Une exécution infinie ne laisse aucune trace dans R(α) : la PDL ne sait donc pas exprimer à elle seule « α se termine toujours ». On parle de **correction partielle** (si ça se termine, le résultat est bon) ; la terminaison demande un argument supplémentaire (voir le chapitre « La logique de Hoare »).",
        },
      ],
    },
    {
      id: "operations",
      titre: "Les quatre constructions",
      blocs: [
        {
          b: "p",
          t: "On part de programmes atomiques $a$, $b$, $c$… et on les combine par trois opérations de Kleene et un test. Les programmes ainsi obtenus sont dits **réguliers**, car leur structure est celle des expressions régulières de Kleene (1956).",
        },
        {
          b: "def",
          titre: "composition",
          t: "La **composition** (ou séquence) *α ; β* exécute α puis β. *(s, u) ∈ R(α ; β)* quand il existe un état t avec *(s, t) ∈ R(α)* et *(t, u) ∈ R(β)*. C'est le produit des relations. Elle est associative mais pas commutative : $[α ; β]φ$ et $[β ; α]φ$ sont en général distinctes.",
        },
        {
          b: "def",
          titre: "choix non déterministe",
          t: "Le **choix** *α ∪ β* exécute α ou β, sans qu'on dise lequel : *R(α ∪ β) = R(α) ∪ R(β)*. Ce n'est pas un choix « selon une condition » (voir plus bas l'instruction si… alors… sinon) ; on écrit parfois *α + β*, et l'analyseur accepte aussi ce signe.",
        },
        {
          b: "piege",
          titre: "∪, * et ? : des signes qui ressemblent à ceux des ensembles et des questions",
          t: [
            "**∪** : entre deux programmes, *α ∪ β* est un **programme** (« α ou β », au choix du hasard) ; ce n'est pas la disjonction $∨$ de deux formules, ni la réunion de deux ensembles d'états. Il y a pourtant un lien : la relation du programme *α ∪ β* est la réunion des relations, *R(α ∪ β) = R(α) ∪ R(β)*. Le signe de gauche relie des programmes (syntaxe), celui de droite des ensembles de couples (sémantique). Piège de lecture : $[α ∪ β]φ$ se comporte comme une **conjonction**, $[α]φ ∧ [β]φ$ (il faut que les deux issues réussissent), et $⟨α ∪ β⟩φ$ comme une disjonction.",
            "**Étoile** : l'itération de α, écrite α suivi de l'astérisque, est l'étoile de Kleene : on exécute *α* « zéro fois, une fois, deux fois… », le nombre de fois n'étant pas fixé ; ce n'est pas « $n$ fois » pour un $n$ donné. **?** : *φ?* n'est pas une question, c'est un **test** : un programme qui ne change pas l'état et ne réussit que si $φ$ y est vraie."
          ]
        },
        {
          b: "def",
          titre: "itération",
          t: "L'**itération** *α∗* exécute α un nombre fini de fois, **zéro compris**, choisi librement : R(α*) est la fermeture réflexive et transitive de R(α), c'est-à-dire la réunion des puissances *R(α)^n* pour n ≥ 0, où *R(α)^0* est l'identité. Une exécution qui ne s'arrête pas de répéter α n'est dans aucun *R(α^n)*.",
        },
        {
          b: "def",
          titre: "test",
          t: "Le **test** *φ?* ne change pas l'état et ne réussit que si φ y est vrai : *R(φ?) = \\{(s, s) : s ⊨ φ\\}*. Il filtre. Si φ est fausse, le test échoue : aucun état d'arrivée, comme un programme bloqué.",
        },
        {
          b: "piege",
          titre: "Test, assertion et affirmation",
          t: "Un test n'**affirme** pas φ : il laisse passer les états où φ est vraie et bloque les autres. C'est ce qui permet de coder les conditions de si et de tant que. Écrire $[φ?]ψ$ revient à dire $φ → ψ$ et $⟨φ?⟩ψ$ à dire $φ ∧ ψ$ (voir le chapitre « La logique dynamique propositionnelle »).",
        },
        {
          b: "p",
          t: "Calculons sur un modèle abstrait : $a$ va de w1 vers w2 et w3 puis de w2 vers w4 ; $b$ va de w2 vers w3 et de w3 vers w4 ; $p$ est vraie en w2 et w4, $q$ en w3.",
        },
        {
          b: "kripke",
          modele: abstrait,
          formules: ["⟨a ; b⟩⊤", "⟨b ; a⟩⊤", "⟨a*⟩q", "[a*]p", "⟨(a ∪ b)*⟩q"],
          titre: "Composer, répéter",
          legende: "R(a ; b) = {(w1, w3), (w1, w4)} ; R(b ; a) est vide ; R(a*) a huit couples ; R((a ∪ b)*) en a dix.",
        },
        {
          b: "liste",
          items: [
            "$a ; b$ : de w1, $a$ va en w2 puis $b$ en w3 ; ou $a$ va en w3 puis $b$ en w4. De w2, $a$ va en w4 d'où $b$ ne part pas. Donc deux couples.",
            "$b ; a$ : $b$ arrive en w3 ou w4, d'où $a$ ne part pas. La relation est vide : $[b ; a]⊥$ est vraie partout, alors que $a ; b$ ne l'est pas. La composition ne commute pas.",
            "*a∗* : l'identité (quatre couples) plus les trois couples de $a$ plus (w1, w4) via w2 : huit couples. Le couple (w1, w4) montre que *a∗* contient des couples que $a$ seul n'a pas.",
          ],
        },
      ],
    },
    {
      id: "grammaire",
      titre: "Grammaire et priorités",
      blocs: [
        {
          b: "def",
          titre: "programmes réguliers",
          t: "Les programmes et les formules se définissent ensemble : une formule contient des programmes (dans *[α]* et *⟨α⟩*) et un programme contient des formules (dans les tests). Avec $a$ atomique : *α ::= a \\mid α ; β \\mid α ∪ β \\mid α∗ \\mid φ?* et *φ ::= p \\mid ⊤ \\mid ⊥ \\mid ¬φ \\mid φ ∧ ψ \\mid φ ∨ ψ \\mid φ → ψ \\mid φ ↔ ψ \\mid [α]φ \\mid ⟨α⟩φ*.",
        },
        {
          b: "retenir",
          titre: "Priorités",
          t: [
            "L'étoile lie le plus fort, puis la séquence, puis le choix : *a ∪ b ; c∗* se lit *a ∪ (b ; (c∗))*.",
            "Pour répéter une séquence ou un choix, mets des parenthèses : $[(a ; b)*]φ$, $[(a ∪ b)*]φ$.",
            "Un test qui n'est pas une variable ou une négation se parenthèse : $[(p → q)?]r$.",
          ],
        },
        {
          b: "formule",
          f: "[a ∪ b ; c*]p ↔ [a]p ∧ [b][c*]p",
          legende: "Cette équivalence est valide : la lecture par priorités est donc *a ∪ (b ; c∗)*.",
        },
        {
          b: "rem",
          titre: "Tests pauvres et tests riches",
          t: "Si les tests n'acceptent que des formules sans modalité, on parle de **tests pauvres** ; si on autorise n'importe quelle formule, y compris dynamique, de **tests riches**. La PDL classique de Fischer et Ladner admet les tests riches : c'est pourquoi les programmes et les formules s'imbriquent.",
        },
      ],
    },
    {
      id: "instructions",
      titre: "Les instructions usuelles, codées",
      blocs: [
        {
          b: "p",
          t: "Avec quatre constructions, on retrouve les instructions des langages courants. Comme un programme seul ne s'écrit pas ici comme formule, on le montre entre crochets avec une postcondition ψ quelconque.",
        },
        {
          b: "def",
          titre: "skip et abort",
          t: "**skip** (ne rien faire) est *⊤?* : l'identité. **abort** (échec) est *⊥?* : la relation vide. On a $[⊤?]ψ ↔ ψ$ et $[⊥?]ψ ↔ ⊤$.",
        },
        {
          b: "def",
          titre: "si φ alors α sinon β",
          t: "Le programme est *(φ?; α) ∪ (¬φ?; β)* : un seul des deux tests laisse passer, donc un seul des deux chemins vit ; si α et β sont déterministes, le tout l'est.",
        },
        {
          b: "formule",
          f: "[(φ?; α) ∪ (¬φ?; β)]ψ ↔ (φ → [α]ψ) ∧ (¬φ → [β]ψ)",
          legende: "Le comportement de si… alors… sinon, valide dans tout modèle. Sans sinon (si φ alors α), on prend β = skip.",
        },
        {
          b: "def",
          titre: "tant que φ faire α",
          t: "Le programme est *(φ?; α)∗ ; ¬φ?* : on répète « tester φ puis faire α » autant de fois qu'on veut, puis on sort quand φ est fausse. Sa relation est l'ensemble des (s, t) tels qu'il existe une suite *s = s_0, s_1, …, s_n = t* avec α allant de chaque $s_k$ à $s_{k+1}$, φ vraie en *s_0, …, s_{n-1}* et fausse en t.",
        },
        {
          b: "formule",
          f: "[(φ?; α)*; ¬φ?]ψ ↔ (¬φ → ψ) ∧ (φ → [α][(φ?; α)*; ¬φ?]ψ)",
          legende: "Le dépliage de la boucle : on sort tout de suite si φ est fausse, sinon on fait α puis on recommence.",
        },
        {
          b: "piege",
          titre: "Le test de sortie est indispensable",
          t: "Sans le test final *¬φ?*, le programme *(φ?; α)∗* peut s'arrêter à n'importe quelle itération, même quand φ est encore vraie : ce n'est pas une boucle « tant que ». C'est le test *¬φ?* qui force à continuer jusqu'à ce que la condition tombe.",
        },
        {
          b: "def",
          titre: "répéter α jusqu'à φ",
          t: "Le programme est *α ; (¬φ?; α)∗ ; φ?* : α est fait **d'abord**, puis on recommence tant que φ est fausse. Il se distingue de la boucle tant que par l'exécution obligatoire de α.",
        },
        {
          b: "def",
          titre: "commandes gardées de Dijkstra",
          t: [
            "Dijkstra (1975) écrit si *g_1 → α_1* [] *g_2 → α_2* fi : on exécute l'une des branches dont la garde est vraie. Le code est *(g_1?; α_1) ∪ (g_2?; α_2)*. Le « tant que » correspondant (do … od) est *((g_1?; α_1) ∪ (g_2?; α_2))∗ ; (¬g_1 ∧ ¬g_2)?*.",
            "Si plusieurs gardes sont vraies, le choix est non déterministe ; si aucune ne l'est, le programme est bloqué.",
          ],
        },
        {
          b: "piege",
          titre: "Abort et blocage",
          t: "Chez Dijkstra, si aucune garde n'est vraie, le programme **échoue** (il est faux de le déclarer correct). Dans la sémantique relationnelle, il est simplement sans couple, ce qui rend $[α]φ$ vraie à vide : le codage donne la correction partielle seulement. Pour la correction totale, on ajoute explicitement la condition d'exécutabilité $⟨α⟩⊤$ (voir le chapitre « La logique de Hoare »).",
        },
        {
          b: "kripke",
          modele: dist,
          formules: ["⟨(i ; r)*⟩p", "⟨(¬p?; i) ∪ (p?; c)⟩s", "[(¬p?; i) ∪ (p?; c)]q"],
          titre: "Une machine à gardes",
          legende: "Si la pièce n'est pas insérée, on l'insère ; sinon on sert un café. Compare les états où chaque formule est vraie.",
        },
      ],
    },
    {
      id: "algebre",
      titre: "Algèbre des programmes",
      blocs: [
        {
          b: "p",
          t: "Deux programmes sont **équivalents** quand ils ont la même relation. Les opérations vérifient des lois qui ressemblent à celles des expressions régulières (voir Kozen, algèbres de Kleene avec tests, 1997). Les formules de la PDL traduisent ces lois par des équivalences de modalités.",
        },
        {
          b: "liste",
          items: [
            "*α ; (β ; γ) ≡ (α ; β) ; γ* ; *α ∪ β ≡ β ∪ α* ; *α ∪ α ≡ α*.",
            "*α ; (β ∪ γ) ≡ α ; β ∪ α ; γ* et *(α ∪ β) ; γ ≡ α ; γ ∪ β ; γ*.",
            "*⊤? ; α ≡ α ≡ α ; ⊤?* ; *⊥? ; α ≡ ⊥?* ; *α ∪ ⊥? ≡ α*.",
            "*φ? ; ψ? ≡ (φ ∧ ψ)?* et *φ? ∪ ψ? ≡ (φ ∨ ψ)?*.",
            "*(α ∪ β)∗ ≡ (α∗ ; β)∗ ; α∗* et *α ; (β ; α)∗ ≡ (α ; β)∗ ; α*.",
            "*α∗∗ ≡ α∗* et *α∗ ≡ ⊤? ∪ α ; α∗*.",
          ],
        },
        {
          b: "piege",
          titre: "Ce qui ne marche pas",
          t: "*α ; β* n'est pas équivalent à *β ; α* (voir le modèle abstrait : l'un est vide, l'autre non). *α ; α* n'est pas *α* ; *α ∪ β* n'est pas *α ; β* ; *(α ∪ β)∗* n'est pas *α∗ ∪ β∗* (la première enchaîne α et β dans n'importe quel ordre, la seconde non).",
        },
        {
          b: "retenir",
          t: [
            "Un programme est une relation entre états ; α et β se composent par $;$, se choisissent par $∪$, se répètent par *∗* (zéro fois comprise), se filtrent par *φ?*.",
            "Un programme déterministe a au plus une issue ; $[α]φ$ parle de toutes, $⟨α⟩φ$ d'au moins une.",
            "Si, tant que, répéter et commandes gardées se codent avec ces quatre opérations.",
            "La sémantique relationnelle oublie les exécutions infinies : elle donne la correction partielle.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "p01", niveau: 1, notions: ["relation"], type: "vraifaux",
      affirmation: "Dans la sémantique relationnelle, un programme α est interprété par un ensemble de couples d'états (s, t) tels que α, lancé en s, peut se terminer en t.",
      juste: true,
      pourquoi: "C'est la définition de R(α) ⊆ S × S.",
    },
    {
      id: "p02", niveau: 1, notions: ["relation"], type: "monde", modele: dist, formule: "⟨i⟩p", monde: "w1",
      consigne: "Dans le distributeur, la formule $⟨i⟩p$ est-elle vraie en w1 ?",
    },
    {
      id: "p03", niveau: 1, notions: ["relation", "deterministe"], type: "monde", modele: dist, formule: "[c]q", monde: "w1",
      consigne: "En w1 le programme $c$ ne peut pas se dérouler. La formule $[c]q$ y est-elle vraie ?",
    },
    {
      id: "p04", niveau: 1, notions: ["deterministe"], type: "cadre", modele: abstrait, cle: "a",
      consigne: "Quelles propriétés a la relation du programme $a$ du modèle abstrait (elle n'est pas fonctionnelle : w1 a deux issues) ?",
    },
    {
      id: "p05", niveau: 1, notions: ["deterministe"], type: "cadre", modele: dist, cle: "c",
      consigne: "Et la relation du programme $c$ du distributeur ?",
    },
    {
      id: "p06", niveau: 1, notions: ["composition"], type: "mondes", modele: abstrait, formule: "⟨a ; b⟩⊤",
      consigne: "En quels états le programme $a ; b$ peut-il se dérouler ?",
    },
    {
      id: "p07", niveau: 1, notions: ["choix"], type: "mondes", modele: dist, formule: "⟨c ∪ t⟩⊤",
      consigne: "En quels états $c ∪ t$ peut-il se dérouler ?",
    },
    {
      id: "p08", niveau: 1, notions: ["iteration"], type: "vraifaux",
      affirmation: "Le programme *α∗* peut s'exécuter zéro fois : en particulier $[α*]φ → φ$ est valide.",
      juste: true,
      pourquoi: "R(α*) contient l'identité (zéro itération), donc l'état de départ est un état d'arrivée possible : si φ est vraie après tout déroulement de α*, elle l'est déjà au départ.",
    },
    {
      id: "p09", niveau: 1, notions: ["test"], type: "qcm",
      question: "Que fait le test *φ?* lorsque φ est fausse dans l'état courant ?",
      options: [
        { t: "Il échoue : aucun état d'arrivée.", juste: true, pourquoi: "R(φ?) est l'identité restreinte aux états où φ est vraie." },
        { t: "Il rend φ vraie.", pourquoi: "Un test n'affirme rien et ne modifie pas l'état." },
        { t: "Il passe sans rien faire.", pourquoi: "C'est skip, c'est-à-dire *⊤?*." },
        { t: "Il boucle indéfiniment.", pourquoi: "La sémantique relationnelle ne distingue pas l'échec de la boucle, mais le test échoue simplement." },
      ],
    },
    {
      id: "p10", niveau: 2, notions: ["composition"], type: "nombre",
      question: "Combien de couples contient la relation du programme $a ; b$ dans le modèle abstrait ?",
      reponse: 2,
      pourquoi: "Seuls (w1, w3) via w2 et (w1, w4) via w3 conviennent ; de w2, $a$ mène en w4 d'où $b$ ne repart pas.",
    },
    {
      id: "p11", niveau: 2, notions: ["composition"], type: "mondes", modele: abstrait, formule: "⟨b ; a⟩⊤",
      consigne: "En quels états $b ; a$ peut-il se dérouler ? (Réponse vide possible : ne touche aucun monde.)",
    },
    {
      id: "p12", niveau: 2, notions: ["choix"], type: "monde", modele: dist, formule: "[c ∪ t]q", monde: "w2",
      consigne: "En w2, après $c$ ou $t$, une boisson est-elle toujours servie ?",
    },
    {
      id: "p13", niveau: 2, notions: ["choix", "deterministe"], type: "monde", modele: dist, formule: "⟨c ∪ t⟩s", monde: "w2",
      consigne: "En w2, $⟨c ∪ t⟩s$ : il existe une issue servant un café. Vrai ?",
    },
    {
      id: "p14", niveau: 2, notions: ["choix", "deterministe"], type: "monde", modele: dist, formule: "[c ∪ t]s", monde: "w2",
      consigne: "En w2, $[c ∪ t]s$ : toutes les issues servent un café. Vrai ?",
    },
    {
      id: "p15", niveau: 2, notions: ["iteration"], type: "nombre",
      question: "Combien de couples contient la relation de *a∗* dans le modèle abstrait ?",
      reponse: 8,
      pourquoi: "Quatre couples d'identité, trois de $a$ et (w1, w4) en deux pas : huit.",
    },
    {
      id: "p16", niveau: 2, notions: ["iteration"], type: "nombre",
      question: "Combien de couples contient la relation de *(a ∪ b)∗* dans le modèle abstrait ?",
      reponse: 10,
      pourquoi: "Le graphe de $a ∪ b$ est un ordre strict w1 < w2 < w3 < w4 : sa fermeture réflexive et transitive contient 4 + 3 + 2 + 1 = 10 couples.",
    },
    {
      id: "p17", niveau: 2, notions: ["test", "composition"], type: "mondes", modele: dist, formule: "⟨p? ; c⟩⊤",
      consigne: "En quels états *p? ; c* peut-il se dérouler ?",
    },
    {
      id: "p18", niveau: 2, notions: ["grammaire"], type: "qcm",
      question: "Comment se lit *a ∪ b ; c∗* ?",
      options: [
        { t: "*a ∪ (b ; (c∗))*", juste: true, pourquoi: "L'étoile lie le plus fort, puis la séquence, puis le choix." },
        { t: "*(a ∪ b) ; (c∗)*", pourquoi: "Cela suppose que le choix lie plus fort que la séquence : c'est l'inverse." },
        { t: "*(a ∪ (b ; c))∗*", pourquoi: "L'étoile ne porte que sur c, sauf parenthèses." },
        { t: "*(a ∪ b ; c)∗*", pourquoi: "Il n'y a pas de parenthèses autour de l'ensemble." },
      ],
    },
    {
      id: "p19", niveau: 2, notions: ["grammaire"], type: "vraifaux",
      affirmation: "Dans $[(a ; b)*]φ$, les parenthèses sont inutiles : $[a ; b*]φ$ dit la même chose.",
      juste: false,
      pourquoi: "Sans parenthèses l'étoile ne porte que sur $b$ : on fait $a$ une fois puis $b$ un nombre quelconque de fois, ce qui est différent de répéter la paire $a ; b$.",
    },
    {
      id: "p20", niveau: 3, notions: ["skip-abort"], type: "qcm",
      question: "Quelle formule est valide pour tout ψ ?",
      options: [
        { t: "$[⊥?]ψ$", juste: true, pourquoi: "*⊥?* n'a aucune issue : toutes les issues (aucune) vérifient ψ." },
        { t: "$⟨⊥?⟩ψ$", pourquoi: "Il n'existe aucune issue, donc elle est toujours fausse." },
        { t: "$[⊤?]ψ$", pourquoi: "Elle équivaut à ψ, qui n'est pas valide en général." },
        { t: "$⟨⊤?⟩⊥$", pourquoi: "Elle équivaut à $⊥$." },
      ],
    },
    {
      id: "p21", niveau: 3, notions: ["si-sinon"], type: "qcm",
      question: "Quel programme code « si φ alors α sinon β » ?",
      options: [
        { t: "*(φ?; α) ∪ (¬φ?; β)*", juste: true, pourquoi: "Un seul des tests passe : la branche correspondante s'exécute." },
        { t: "*α ∪ β*", pourquoi: "C'est un choix non déterministe, sans condition." },
        { t: "*(φ?; α) ∪ β*", pourquoi: "β peut s'exécuter même quand φ est vraie." },
        { t: "*φ?; (α ∪ β)*", pourquoi: "Cela bloque quand φ est fausse et ne décide pas entre α et β." },
      ],
    },
    {
      id: "p22", niveau: 3, notions: ["si-sinon", "test"], type: "mondes", modele: dist, formule: "⟨(¬p?; i) ∪ (p?; c)⟩s",
      consigne: "Si la pièce n'est pas insérée on l'insère, sinon on sert un café. En quels états peut-on obtenir un café ($s$) après ce programme ?",
    },
    {
      id: "p23", niveau: 3, notions: ["tant-que"], type: "qcm",
      question: "Quel programme code « tant que φ faire α » ?",
      options: [
        { t: "*(φ?; α)∗ ; ¬φ?*", juste: true, pourquoi: "On répète le couple test-corps, puis on exige que φ soit fausse pour sortir." },
        { t: "*(φ?; α)∗*", pourquoi: "Sans le test de sortie, on peut s'arrêter alors que φ est encore vraie." },
        { t: "*φ? ; α∗*", pourquoi: "Le test n'est fait qu'une fois, au début." },
        { t: "*(α ; φ?)∗*", pourquoi: "φ doit être testée avant chaque exécution de α, pas après." },
      ],
    },
    {
      id: "p24", niveau: 3, notions: ["tant-que", "iteration"], type: "monde", modele: dist, formule: "⟨(i ; r)*⟩p", monde: "w1",
      consigne: "Depuis w1, en répétant « insérer puis rendre la pièce » un nombre quelconque de fois, peut-on atteindre un état où $p$ est vraie ?",
    },
    {
      id: "p25", niveau: 3, notions: ["gardees"], type: "qcm",
      question: "Que donne la commande gardée si *g_1 → α_1* [] *g_2 → α_2* fi quand aucune garde n'est vraie ?",
      options: [
        { t: "Le programme est bloqué dans le codage relationnel (aucun couple) ; chez Dijkstra, c'est un échec (abort).", juste: true, pourquoi: "Le codage *(g_1?; α_1) ∪ (g_2?; α_2)* n'a pas d'issue, donc *[·]φ* y est vraie à vide : on n'obtient que la correction partielle." },
        { t: "Le programme se comporte comme skip.", pourquoi: "Ce serait le cas de si… alors sans sinon, pas d'une commande gardée." },
        { t: "Le programme choisit l'une des branches au hasard.", pourquoi: "Il faut qu'une garde soit vraie." },
        { t: "Le programme exécute une branche par défaut.", pourquoi: "Il n'y a pas de branche par défaut : si aucune garde n'est vraie, aucune branche ne peut s'exécuter." },
      ],
    },
    {
      id: "p26", niveau: 3, notions: ["gardees", "tant-que"], type: "qcm",
      question: "Quel programme code « répéter α jusqu'à φ » ?",
      options: [
        { t: "*α ; (¬φ?; α)∗ ; φ?*", juste: true, pourquoi: "α est fait d'abord, puis on recommence tant que φ est fausse." },
        { t: "*(φ?; α)∗ ; ¬φ?*", pourquoi: "C'est tant que φ faire α, qui peut ne rien faire." },
        { t: "*(α ; ¬φ?)∗*", pourquoi: "Le test de sortie φ manque." },
        { t: "*α∗ ; φ?*", pourquoi: "Rien n'oblige à retester φ entre les itérations ni à refaire α si φ est fausse." },
      ],
    },
    {
      id: "p26b", niveau: 3, notions: ["skip-abort"], type: "vraifaux",
      affirmation: "L'instruction skip se code par le test *⊤?* : $[⊤?]ψ ↔ ψ$ est valide pour toute formule ψ.",
      juste: true,
      pourquoi: "R(⊤?) est l'identité : l'unique issue de skip est l'état de départ, donc ψ y est vraie si et seulement si $[⊤?]ψ$ l'est.",
    },
    {
      id: "p27", niveau: 4, notions: ["algebre"], type: "qcm",
      question: "Quelle équivalence entre programmes est correcte ?",
      options: [
        { t: "*φ? ; ψ? ≡ (φ ∧ ψ)?*", juste: true, pourquoi: "Les deux sont l'identité restreinte aux états où φ et ψ sont vraies." },
        { t: "*α ; β ≡ β ; α*", pourquoi: "La composition ne commute pas : dans le modèle abstrait, $a ; b$ n'est pas vide mais $b ; a$ l'est." },
        { t: "*(α ∪ β)∗ ≡ α∗ ∪ β∗*", pourquoi: "Le membre de droite n'enchaîne pas α puis β." },
        { t: "*α ; α ≡ α*", pourquoi: "Faire α deux fois n'est pas la même chose que le faire une fois (par exemple si α est un incrément)." },
      ],
    },
    {
      id: "p28", niveau: 4, notions: ["algebre", "iteration"], type: "vraifaux",
      affirmation: "Les programmes *(α ∪ β)∗* et *(α∗ ; β)∗ ; α∗* ont la même relation.",
      juste: true,
      pourquoi: "C'est l'identité *(a + b)∗ = (a∗b)∗a∗* des expressions régulières : tout mot en α et β se découpe en blocs « des α puis un β » suivis d'un dernier bloc de α.",
    },
    {
      id: "p29", niveau: 4, notions: ["algebre", "choix"], type: "vraifaux",
      affirmation: "*α ; (β ∪ γ)* et *(α ; β) ∪ (α ; γ)* ont la même relation.",
      juste: true,
      pourquoi: "Un couple (s, u) est dans le premier quand il existe t avec α de s à t puis β ou γ de t à u, ce qui est exactement être dans l'un des deux membres de la réunion.",
    },
    {
      id: "p30", niveau: 4, notions: ["composition", "relation"], type: "construire-kripke",
      vraies: ["⟨a ; b⟩p", "[b ; a]⊥"], fausses: ["⟨a⟩p"],
      consigne: "Construis un modèle et un état où $a ; b$ peut atteindre $p$, où $b ; a$ est bloqué, et où $a$ seul n'atteint pas directement $p$.",
    },
    {
      id: "p31", niveau: 4, notions: ["iteration", "choix"], type: "construire-kripke",
      vraies: ["⟨(a ∪ b)*⟩p"], fausses: ["⟨a*⟩p", "⟨b*⟩p"],
      consigne: "Construis un modèle où $p$ est atteignable par *(a ∪ b)∗* depuis l'état choisi, mais ni par *a∗* ni par *b∗*.",
    },
    {
      id: "p32", niveau: 4, notions: ["deterministe", "choix"], type: "construire-kripke",
      vraies: ["⟨a⟩p", "⟨a⟩¬p"], fausses: [],
      consigne: "Construis un modèle où $a$ est non déterministe : il peut aboutir à un état où $p$ est vraie et à un état où elle est fausse.",
    },
    {
      id: "p33", niveau: 5, notions: ["tant-que", "si-sinon"], type: "qcm",
      question: "Le programme « tant que φ faire α » est déterministe si α l'est, car…",
      options: [
        { t: "à chaque tour, un seul des tests *φ?* et *¬φ?* passe, donc à chaque état un seul chemin est possible.", juste: true, pourquoi: "Tant que le test d'entrée passe, le corps déterministe donne un seul état suivant ; quand φ est fausse, on sort." },
        { t: "l'étoile choisit toujours le plus petit nombre d'itérations.", pourquoi: "L'étoile est non déterministe : c'est le test *¬φ?* qui impose le nombre d'itérations." },
        { t: "toute boucle est déterministe.", pourquoi: "Un corps non déterministe rend la boucle non déterministe." },
        { t: "le test de sortie est inutile.", pourquoi: "Sans lui, la boucle peut s'arrêter à n'importe quel tour." },
      ],
    },
    {
      id: "p34", niveau: 5, notions: ["relation", "tant-que"], type: "vraifaux",
      affirmation: "Dans la sémantique relationnelle, une boucle *(φ?; α)∗ ; ¬φ?* qui ne se termine jamais depuis l'état s a une relation qui contient (s, s).",
      juste: false,
      pourquoi: "Si elle ne se termine jamais depuis s, aucun couple (s, t) n'est dans R : elle ne contient pas (s, s). Si φ était fausse en s, elle se terminerait tout de suite et contiendrait bien (s, s), mais ce n'est pas le cas d'une boucle qui diverge.",
    },
    {
      id: "p35", niveau: 5, notions: ["histoire"], type: "qcm",
      question: "Qui propose, en 1976, de lire *P → [C]Q* comme une formule modale et fonde la logique dynamique ?",
      options: [
        { t: "Vaughan Pratt.", juste: true, pourquoi: "Dans *Semantical considerations on Floyd–Hoare logic* (FOCS 1976)." },
        { t: "Charles Hoare.", pourquoi: "Hoare propose en 1969 les triplets, non leur lecture modale." },
        { t: "Saul Kripke.", pourquoi: "Kripke donne la sémantique des mondes possibles (1959-1963) sur laquelle Pratt s'appuie, mais ne traite pas des programmes." },
        { t: "Alan Turing.", pourquoi: "Turing (1949) parle d'assertions, bien avant." },
      ],
    },
    {
      id: "p36", niveau: 5, notions: ["histoire"], type: "vraifaux",
      affirmation: "L'article de Fischer et Ladner (1979, *Propositional dynamic logic of regular programs*) étudie le fragment propositionnel de la logique dynamique, qu'on appelle PDL.",
      juste: true,
      pourquoi: "C'est là que PDL est étudiée : modèle fini et borne de complexité (voir le chapitre « Axiomes et propriétés »).",
    },
    {
      id: "c2-r01",
      niveau: 2,
      notions: [
        "signes-programmes"
      ],
      type: "qcm",
      question: "Que vaut $[a ∪ b]p$ en termes de $[a]p$ et $[b]p$ ?",
      options: [
        {
          t: "$[a]p ∧ [b]p$ : toutes les issues de a et de b doivent vérifier $p$.",
          juste: true,
          pourquoi: "Le choix est non déterministe : on doit se prémunir contre les deux issues possibles, d'où la conjonction."
        },
        {
          t: "$[a]p ∨ [b]p$.",
          pourquoi: "La disjonction demanderait qu'un seul des deux programmes soit sûr ; mais le choix peut aller sur l'autre."
        },
        {
          t: "$[a]p → [b]p$.",
          pourquoi: "Aucun lien d'implication : la boîte d'un choix est la conjonction des deux boîtes."
        },
        {
          t: "$[a ; b]p$.",
          pourquoi: "La séquence $a ; b$ n'est pas le choix : on y exécute les deux l'un après l'autre."
        }
      ]
    },
    {
      id: "c2-r02",
      niveau: 1,
      notions: [
        "signes-programmes"
      ],
      type: "vraifaux",
      affirmation: "Dans *φ?*, le signe « ? » indique qu'on pose la question de la vérité de $φ$ sans rien affirmer, et l'état n'est jamais bloqué.",
      juste: false,
      pourquoi: "*φ?* est un test : il laisse l'état inchangé si $φ$ y est vraie, et **bloque** (aucun état d'arrivée) si $φ$ y est fausse. Il filtre les états, il ne pose pas de question."
    },
  ],
};
