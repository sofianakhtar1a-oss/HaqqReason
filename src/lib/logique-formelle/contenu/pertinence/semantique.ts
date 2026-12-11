import type { Chapitre, Exercice } from "../types";

const taut = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, formule: string, explication: string): Exercice => ({ id, niveau, notions, type: "tautologie-n", matrice, formule, explication });
const csq = (id: string, niveau: 1 | 2 | 3 | 4 | 5, notions: string[], matrice: string, premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "consequence-n", matrice, premisses, conclusion, explication });

/* Les exercices se présentent du niveau 1 au niveau 5 (le tri est stable : l'ordre d'écriture est gardé à niveau égal). */
const parNiveau = (l: Exercice[]): Exercice[] => [...l].sort((a, b) => a.niveau - b.niveau);

export const semantique: Chapitre = {
  id: "semantique",
  titre: "La sémantique de Routley et Meyer",
  resume: "Une relation à trois places pour l'implication, des mondes normaux, l'étoile de Routley pour la négation : le cadre, les conditions de chaque système, l'interprétation informationnelle, des contre-modèles, et la matrice RM3 de Sobociński.",
  notions: [
    { id: "ternaire", nom: "Pourquoi une relation ternaire : de Kripke à Routley et Meyer" },
    { id: "cadre", nom: "Cadres et modèles : mondes, mondes normaux, $R$, étoile, hérédité" },
    { id: "clauses", nom: "Les clauses de vérité et la validité aux mondes normaux" },
    { id: "etoile", nom: "L'étoile de Routley et la négation" },
    { id: "conditions", nom: "Les conditions sur $R$ associées aux axiomes et aux systèmes" },
    { id: "interpretation", nom: "Interprétation informationnelle ; plan américain et plan australien" },
    { id: "modeles", nom: "Des contre-modèles à deux mondes" },
    { id: "correction", nom: "Correction : le modus ponens et l'assertion" },
    { id: "completude", nom: "Complétude et décidabilité : le modèle canonique, Urquhart" },
    { id: "rm3", nom: "La matrice RM3 de Sobociński et sa place parmi les modèles de R" },
    { id: "lp-rm3", nom: "RM3 et LP : mêmes $∧$, $∨$, $¬$, autre implication" },
    {
      "id": "signes-negation",
      "nom": "Quatre négations ¬ : classique, intuitionniste, de Routley, de LP"
    },
  ],
  sections: [
    {
      id: "motivation",
      titre: "Pourquoi une relation à trois places",
      blocs: [
        {
          b: "p",
          t: "Pendant longtemps, les logiques de la pertinence n'ont eu que des systèmes d'axiomes et des matrices. On savait démontrer, on savait réfuter par RM3, mais on ne disposait pas de la chose qui rend une logique intelligible : une sémantique où chaque formule a une valeur selon ce qu'elle *dit*. Elle est venue en 1972-1973, des travaux de Richard Routley et Robert Meyer (« The Semantics of Entailment », dans H. Leblanc (éd.), *Truth, Syntax and Modality*, 1973) ; Alasdair Urquhart (1972) et Kit Fine (1974) en avaient trouvé des variantes indépendantes.",
        },
        {
          b: "p",
          t: "Rappelle-toi la sémantique de Kripke de la logique modale : *□φ* est vrai en $w$ quand $φ$ est vrai dans **tous les mondes accessibles** depuis $w$, par une relation binaire. L'implication stricte de Lewis s'y lit : *φ ⥽ ψ* est vraie en $w$ quand, en tout monde accessible, $φ$ vrai entraîne $ψ$ vrai. Les paradoxes subsistent pourtant : si $φ$ n'est vraie en aucun monde accessible, *φ ⥽ ψ* est vraie pour tout $ψ$.",
        },
        {
          b: "def",
          titre: "l'idée de Routley et Meyer",
          t: "Pour que $φ → ψ$ ne soit pas vraie « gratuitement », il faut qu'elle fasse intervenir **deux** autres mondes : un monde $b$ où l'on suppose $φ$, un monde $c$ où l'on regarde $ψ$, et une relation **ternaire** $R$ qui dit quand $a$ « applique » $b$ à $c$. On écrit *Rabc*. L'implication $φ → ψ$ est vraie en $a$ quand, pour tous $b$ et $c$ tels que *Rabc*, si $φ$ est vraie en $b$ alors $ψ$ est vraie en $c$.",
        },
        {
          b: "p",
          t: "Cette structure règle la question du lien. Pour que $φ → ψ$ soit vraie en $a$, il ne suffit plus que $φ$ soit fausse en $a$ : il faut examiner tous les triplets *Rabc*, y compris ceux qui passent par des mondes où $φ$ est vraie et $ψ$ fausse. La relation à trois places n'est donc plus le reflet d'une vérité sur les valeurs : elle est elle-même une donnée du modèle. Les différentes logiques de la pertinence se distinguent par les **conditions** qu'on impose à $R$ (section suivante).",
        },
      ],
    },
    {
      id: "cadres",
      titre: "Cadres, modèles, clauses de vérité",
      blocs: [
        {
          b: "def",
          titre: "cadre de Routley-Meyer",
          t: [
            "Un **cadre** est un quadruplet *(W, N, R, ∗)* où : *W* est un ensemble non vide de **mondes** (ou *situations*) ; *N ⊆ W* est l'ensemble des **mondes normaux** (ou *de base*, ou *réguliers*), non vide ; *R* est une relation **ternaire** sur *W* ; et *∗* est une application de *W* dans *W*, l'**étoile de Routley**, *a ↦ a∗*.",
            "On définit *a ≤ b* par : il existe un monde normal $n$ tel que *Rnab*. On demande que ≤ soit réflexive et transitive, que *a∗∗ = a*, que *a ≤ b* entraîne *b∗ ≤ a∗*, et que, pour tout monde normal $n$, *n∗ ≤ n* (pour valider le tiers exclu).",
          ],
        },
        {
          b: "def",
          titre: "modèle et hérédité",
          t: "Un **modèle** ajoute au cadre une **valuation** : à chaque variable, l'ensemble des mondes où elle est vraie. Cette valuation doit être **héréditaire** : si $p$ est vraie en $a$ et *a ≤ b*, alors $p$ est vraie en $b$. L'hérédité s'étend de proche en proche à toutes les formules (ce qui est vrai en $a$ reste vrai en tout monde $b$ où *a ≤ b*), pourvu que *R* soit héréditaire : si *Rabc*, alors *Rxbc* pour tout *x ≤ a*, *Raxc* pour tout *x ≤ b*, et *Rabx* pour tout *x* tel que *c ≤ x*.",
        },
        {
          b: "def",
          titre: "clauses de vérité",
          t: [
            "Dans un modèle, on définit « $φ$ est vraie au monde $a$ » par récurrence :",
            "**Variable.** Vraie en $a$ quand $a$ est dans la valuation de la variable.",
            "**Conjonction, disjonction.** $φ ∧ ψ$ est vraie en $a$ quand $φ$ et $ψ$ le sont ; $φ ∨ ψ$ quand l'une des deux l'est. Point par point, comme en logique classique.",
            "**Négation.** $¬φ$ est vraie en $a$ quand $φ$ n'est **pas** vraie en *a∗*.",
            "**Implication.** $φ → ψ$ est vraie en $a$ quand, pour tous mondes $b$ et $c$ tels que *Rabc* : si $φ$ est vraie en $b$, alors $ψ$ est vraie en $c$.",
            "**Fusion.** $φ ∘ ψ$ est vraie en $c$ quand il existe $a$ et $b$ tels que *Rabc*, $φ$ est vraie en $a$ et $ψ$ est vraie en $b$.",
          ],
        },
        {
          b: "def",
          titre: "validité",
          t: "Une formule est **valide dans un modèle** quand elle est vraie en **tout monde normal**. Elle est **valide pour un système** (R, E…) quand elle est valide dans tout modèle dont le cadre satisfait les conditions de ce système.",
        },
        {
          b: "rem",
          titre: "pourquoi des mondes normaux ?",
          t: "Les mondes « normaux » sont ceux où les lois logiques sont vraies, comme dans les mondes ordinaires. Les autres mondes sont des mondes **non normaux** : on y trouve des implications qui ne sont pas des lois, et les lois n'y valent pas forcément. C'est là que se logent les contre-exemples : une implication échoue en un monde normal parce qu'elle prend en compte un monde non normal $b$ ou $c$, où la relation *R* fait un lien surprenant. C'est cette distinction qui permet de rejeter un schéma comme $p → (q → p)$ tout en gardant la règle du modus ponens (voir plus bas).",
        },
        {
          b: "h",
          t: "Un cadre à deux mondes",
        },
        {
          b: "p",
          t: "Voici le plus petit cadre utile. Il a deux mondes, $n$ (normal) et $m$ (non normal) ; l'étoile est l'identité (*n∗ = n*, *m∗ = m*) ; la relation *R* contient exactement cinq triplets.",
        },
        {
          b: "liste",
          items: [
            "*Rnnn* et *Rnmm* : le monde normal $n$ « applique » chaque monde à lui-même (c'est ce qui donne *a ≤ a* pour tout $a$).",
            "*Rmnm* : la version permutée de *Rnmm* (commutativité).",
            "*Rmmn* et *Rmmm* : le monde non normal $m$ s'applique à lui-même et peut produire $n$ comme $m$.",
          ],
        },
        {
          b: "p",
          t: "Ce cadre satisfait toutes les conditions de R listées ci-dessous (le moteur de ce cours le vérifie). Trois valuations différentes y réfutent trois formules classiques que R rejette.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Affaiblissement : $p → (q → p)$", t: "Avec $p$ vraie en $n$ seulement et $q$ vraie en $m$ seulement. En $n$, prenons *Rnnn* : $p$ est vraie en $n$ ; il faut que $q → p$ le soit en $n$. Or *Rnmm* donne *b = m* où $q$ est vraie, et $p$ est fausse en $m$ : $q → p$ est fausse en $n$. L'implication $p → (q → p)$ est donc fausse en $n$." },
            { titre: "Linéarité : $(p → q) ∨ (q → p)$", t: "Avec $p$ vraie en $m$ seulement, $q$ vraie en $n$ seulement. $p → q$ est fausse en $n$ (par *Rnmm* : $p$ vraie en $m$, $q$ fausse en $m$) ; $q → p$ est fausse en $n$ (par *Rnnn* : $q$ vraie en $n$, $p$ fausse en $n$). Aucune des deux n'est vraie en $n$ : la disjonction est fausse." },
            { titre: "Mélange : $p → (p → p)$", t: "Avec $p$ vraie en $m$ seulement. En $n$, *Rnmm* donne $p$ vraie en $m$, il faut donc $p → p$ en $m$. Or *Rmmn* fait que $p$ est vraie en $m$ sans l'être en $n$ : $p → p$ est fausse en $m$. Le mélange est donc faux en $n$ : il n'est pas un théorème de R." },
          ],
        },
        {
          b: "p",
          t: "Dans ce même modèle, $p → p$ est vraie en $n$ (identité) mais fausse en $m$ : une loi peut échouer en un monde non normal, d'où l'exigence de ne tester la validité qu'aux mondes normaux.",
        },
      ],
    },
    {
      id: "negation",
      titre: "La négation : l'étoile de Routley",
      blocs: [
        {
          b: "p",
          t: "La négation classique ne demande que la valeur de $φ$ au monde lui-même. Pour accueillir à la fois les mondes incohérents (où $φ$ et $¬φ$ sont vraies) et les mondes lacunaires (où ni l'une ni l'autre ne l'est), Routley et Routley (1972, « The Semantics of First Degree Entailment ») introduisent un second monde, l'**étoile** *a∗*, et posent : $¬φ$ est vraie en $a$ **si et seulement si $φ$ n'est pas vraie en *a∗***.",
        },
        {
          b: "cartes",
          items: [
            { titre: "*a∗ = a*", t: "Le monde est **cohérent et complet** : $¬φ$ est vraie en $a$ exactement quand $φ$ ne l'est pas. C'est la négation classique. Dans un tel monde, $φ ∧ ¬φ$ n'est jamais vraie et $φ ∨ ¬φ$ l'est toujours." },
            { titre: "$φ$ vraie en $a$ et fausse en *a∗*", t: "$φ$ et $¬φ$ sont vraies en $a$ : le monde est **incohérent** (inconsistant). C'est lui qui permet de contester l'explosion." },
            { titre: "$φ$ fausse en $a$ et vraie en *a∗*", t: "Ni $φ$ ni $¬φ$ ne sont vraies en $a$ : le monde est **lacunaire** (incomplet). Pour que les mondes *normaux* n'en aient pas, on impose *n∗ ≤ n* : le tiers exclu y est valide." },
          ],
        },
        {
          "b": "h",
          "t": "¬ : quatre négations, un seul signe"
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "Classique",
              "t": "¬φ est vraie en a quand φ n'est **pas** vraie en a. Une valuation à deux valeurs suffit."
            },
            {
              "titre": "Intuitionniste",
              "t": "¬φ est vraie en a quand φ n'est vraie en **aucun monde plus avancé** que a (clause de Kripke). On regarde l'avenir de a."
            },
            {
              "titre": "Pertinente (Routley)",
              "t": "¬φ est vraie en a quand φ n'est **pas** vraie en a∗. On regarde un monde compagnon, a∗, non l'avenir. Elle accepte des mondes incohérents ou incomplets."
            },
            {
              "titre": "LP et FDE",
              "t": "On évalue vrai et faux **séparément** (V, F, B, N) : ¬φ est vraie quand φ est fausse. Pour les formules sans →, la sémantique de Routley sur des mondes à étoile redonne FDE."
            },
            {
              "titre": "Que retenir",
              "t": "Même signe, quatre procédés : regarder le monde lui-même (classique), son futur (intuitionniste), son étoile (Routley), la fausseté (LP, FDE). Les trois derniers laissent échouer le tiers exclu ou la non-contradiction selon le cas."
            }
          ]
        },
        {
          b: "p",
          t: "On lit sur ces clauses pourquoi R est paraconsistant sans être paracomplet : la condition *n∗ ≤ n* rend les mondes normaux complets (le tiers exclu vaut), mais elle ne les force pas à être cohérents. Un monde incohérent peut servir de contre-modèle à l'explosion.",
        },
        {
          b: "h",
          t: "Un contre-modèle de l'explosion",
        },
        {
          b: "liste",
          items: [
            "Deux mondes $n$ (normal) et $m$ ; ici l'étoile **échange** les deux : *n∗ = m*, *m∗ = n*.",
            "*R* contient : *Rnnn*, *Rnmn*, *Rnmm*, *Rmnn*, *Rmnm*, *Rmmn*, *Rmmm* (tous les triplets, sauf *Rnnm*).",
            "$p$ est vraie en $n$ seulement ; $q$ est fausse partout.",
          ],
          num: true,
        },
        {
          b: "p",
          t: "En $n$, $p$ est vraie ; $¬p$ aussi, puisque $p$ est fausse en *n∗ = m*. Donc $p ∧ ¬p$ est vraie en $n$, mais $q$ est fausse en $n$. Avec *Rnnn*, l'implication $(p ∧ ¬p) → q$ est fausse en $n$ : **l'explosion n'est pas valide**. Les autres lois restent valides dans ce modèle : $p ∨ ¬p$ et $¬(p ∧ ¬p)$ sont vraies en $n$.",
        },
        {
          b: "p",
          t: "Le même modèle réfute le syllogisme disjonctif sous forme de thèse : en $n$, $p ∨ q$ et $¬p$ sont toutes deux vraies, $q$ est fausse, donc $((p ∨ q) ∧ ¬p) → q$ est fausse en $n$. On y revient au dernier chapitre.",
        },
      ],
    },
    {
      id: "conditions",
      titre: "Les conditions sur R, axiome par axiome",
      blocs: [
        {
          b: "p",
          t: "Chaque axiome de R correspond à une condition sur *R*, dans le sens suivant : l'axiome est valide dans tout cadre qui vérifie la condition (et, pour la plupart, la condition est nécessaire). On pose, pour simplifier, *R²abcd* : il existe $x$ tel que *Rabx* et *Rxcd*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Identité $φ → φ$", t: "Aucune condition de plus : elle vient de la définition de ≤ (*Rnab* signifie *a ≤ b*) et de l'hérédité." },
            { titre: "Permutation / assertion", t: "**Commutativité** : *Rabc* entraîne *Rbac*. C'est la condition de l'assertion $φ → ((φ → ψ) → ψ)$ (voir la preuve ci-dessous) ; la permutation complète en demande, en toute rigueur, une forme plus forte (*R²abcd* entraîne *R²acbd*)." },
            { titre: "Contraction", t: "*Rabc* entraîne *R²abbc* (on peut utiliser $b$ deux fois)." },
            { titre: "Préfixage", t: "*R²abcd* entraîne *R²a(bc)d*, où *R²a(bc)d* veut dire : il existe $x$ avec *Rbcx* et *Raxd*. C'est une forme d'**associativité** (on regroupe $b$ et $c$ avant de les appliquer)." },
            { titre: "Suffixage", t: "*R²abcd* entraîne *R²b(ac)d*, qui, avec la commutativité, est équivalent au préfixage." },
            { titre: "Contraposition", t: "*Rabc* entraîne *Rac∗b∗*, et *a ≤ b* entraîne *b∗ ≤ a∗*. La condition relie la négation à la relation ternaire." },
            { titre: "Double négation", t: "*a∗∗ = a*." },
            { titre: "Mélange (pour RM)", t: "*Rabc* entraîne *a ≤ c* ou *b ≤ c* : le mélange $φ → (φ → φ)$ en découle." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "R", t: "Toutes les conditions ci-dessus sauf le mélange : commutativité, contraction, associativité (préfixage), contraposition, hérédité." },
            { titre: "E", t: "La commutativité est remplacée par une condition plus faible, et la structure des mondes normaux est contrainte pour que les implications soient nécessaires. Ces conditions sont plus délicates (Routley et Meyer, 1973 ; Restall, *An Introduction to Substructural Logics*, 2000) : on ne les détaille pas." },
            { titre: "T", t: "Les conditions de R sans la commutativité : l'ordre des deux premières places de *R* compte, et il faut les deux formes d'associativité (préfixage et suffixage)." },
            { titre: "B et ses voisins", t: "Seulement la définition de ≤, l'hérédité, et la négation. B est le plus faible système de Routley et Meyer, DW lui ajoute la contraposition." },
            { titre: "RM", t: "R plus la condition du mélange. Ses modèles typiques sont les chaînes de Sugihara, dont RM3 est la plus petite non classique." },
          ],
        },
        {
          b: "h",
          t: "Deux preuves de correction",
        },
        {
          b: "thm",
          nom: "le modus ponens préserve la validité",
          t: "Si $φ$ et $φ → ψ$ sont vraies en tout monde normal d'un modèle, alors $ψ$ l'est aussi.",
          preuve: "Soit $n$ un monde normal. Comme *n ≤ n*, il existe un monde normal $x$ tel que *Rxnn*. La formule $φ → ψ$ est vraie en $x$ (normal) : pour *b = n* et *c = n*, si $φ$ est vraie en $n$, $ψ$ l'est en $n$. Or $φ$ est vraie en $n$ par hypothèse : donc $ψ$ est vraie en $n$.",
        },
        {
          b: "thm",
          nom: "l'assertion est valide quand R est commutative",
          t: "Dans tout modèle dont la relation *R* est héréditaire et commutative (*Rabc* entraîne *Rbac*), la formule $φ → ((φ → ψ) → ψ)$ est vraie en tout monde normal.",
          preuve: "Soit $n$ normal, et $b$, $c$ tels que *Rnbc* ; supposons $φ$ vraie en $b$. Comme *Rnbc* signifie *b ≤ c*, l'hérédité donne $φ$ vraie en $c$. Il faut montrer que $(φ → ψ) → ψ$ est vraie en $c$. Soient $d$, $e$ tels que *Rcde*, avec $φ → ψ$ vraie en $d$. Par commutativité, *Rdce*. Comme $φ$ est vraie en $c$ et $φ → ψ$ en $d$, la clause de l'implication (appliquée à *Rdce*) donne $ψ$ vraie en $e$. Donc l'assertion est vraie en $n$.",
        },
        {
          b: "rem",
          titre: "lire les conditions comme des principes sur l'information",
          t: "On voit sur ces preuves que chaque condition sert à rendre un pas de la preuve possible. Dans la preuve de l'assertion, la commutativité *Rcde → Rdce* est exactement ce qui permet d'« appliquer » $φ → ψ$ à $φ$ alors que $φ$ vient « du côté de $c$ ». C'est pourquoi T, sans commutativité, n'a pas l'assertion.",
        },
      ],
    },
    {
      id: "interpretation",
      titre: "Comment comprendre cette sémantique",
      blocs: [
        {
          b: "p",
          t: "Les mondes de Routley et Meyer ne sont pas des mondes possibles. Ce sont des **situations**, éventuellement incomplètes ou incohérentes, qui n'ont pas à être maximales. Trois lectures ont été proposées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture informationnelle", t: "Chez Mares, Restall et d'autres, un monde est un **état d'information**. *Rabc* se lit : l'information $a$, appliquée à l'information $b$, est incluse dans l'information $c$. Un monde normal est un état qui contient les lois (l'information « logique »). La condition *a ≤ b* veut dire que $b$ contient au moins l'information de $a$." },
            { titre: "Lecture par la compatibilité", t: "Routley et Routley : l'étoile *a∗* est le monde le plus grand qui soit **compatible** avec $a$, et $¬φ$ est vraie en $a$ quand $φ$ n'est pas vraie dans ce monde-là. Un monde est cohérent quand tout ce qui est vrai en lui l'est aussi en son étoile (*a ≤ a∗*)." },
            { titre: "Lecture par les opérations (Urquhart, Fine)", t: "Dans la sémantique à opération d'Urquhart (1972), les situations forment un demi-treillis muni d'une opération *a · b*, et $φ → ψ$ est vraie en $a$ quand, pour tout $b$ où $φ$ est vraie, $ψ$ l'est en *a · b*. Celle de Fine (1974) et les sémantiques algébriques sont apparentées à la relation ternaire : on retrouve *Rabc* comme « *a · b ≤ c* »." },
          ],
        },
        {
          b: "rem",
          titre: "le plan américain",
          t: "Il existe une autre manière, due à Dunn (années 1960 et 1970) et à Belnap (1977), de donner des valeurs à la négation : **séparer** la vérité et la fausseté (une formule est dite vraie, fausse, les deux ou aucune). On l'appelle le **plan américain**, par opposition au **plan australien** de l'étoile de Routley. Les deux sont équivalents pour les implications de premier degré ; pour l'implication en général, c'est le plan australien qui a prévalu (voir le chapitre « Les quatre valeurs de Belnap et Dunn » de la logique paraconsistante).",
        },
        {
          b: "p",
          t: "Malgré ces lectures, la sémantique reste moins intuitive que celle de Kripke : *R* est un objet technique plus qu'un concept. Certains y ont vu un défaut (Copeland 1979 a soutenu que la sémantique de Routley-Meyer n'est qu'une traduction formelle de la syntaxe, sans pouvoir explicatif). Les lectures informationnelles sont les réponses à cette critique.",
        },
      ],
    },
    {
      id: "metatheorie",
      titre: "Correction, complétude, décidabilité",
      blocs: [
        {
          b: "thm",
          nom: "correction et complétude (Routley-Meyer)",
          t: "Pour les systèmes B, T, E, R et plusieurs de leurs voisins, la sémantique ternaire est **correcte et complète** : une formule est un théorème du système si et seulement si elle est valide dans tous les modèles dont le cadre satisfait les conditions correspondantes.",
          preuve: [
            "*Correction* : on vérifie que chaque axiome est valide et que le modus ponens et l'adjonction préservent la validité, comme dans les deux preuves ci-dessus.",
            "*Complétude* (esquisse) : on construit un **modèle canonique**. Ses mondes sont les **théories premières** (ensembles de formules clos par conséquence et par adjonction, tels que $φ ∨ ψ$ dans l'ensemble entraîne $φ$ ou $ψ$). Les mondes normaux sont ceux qui contiennent tous les théorèmes. On pose *Rabc* quand, pour toute implication $φ → ψ$ de $a$, si $φ$ est dans $b$ alors $ψ$ est dans $c$ ; et *a∗* est l'ensemble des formules $φ$ telles que $¬φ$ n'est pas dans $a$. Un lemme d'extension (en un monde premier) montre que chaque formule non démontrée est fausse en un monde normal du modèle canonique, et que le cadre canonique satisfait les conditions.",
          ],
        },
        {
          b: "p",
          t: "La correspondance entre axiomes et conditions est plus fine que ce qu'on a dit. Pour E, la sémantique demande une structure supplémentaire, et sa complétude a été achevée par Maksimova (1973) ; au premier ordre, Fine (1988) a étudié les difficultés propres de la logique quantifiée, pour laquelle la sémantique naturelle ne suffit pas. Enfin R n'a pas la propriété du modèle fini : ses cadres ne sont pas tous finis (c'est une conséquence de l'indécidabilité ci-dessous).",
        },
        {
          b: "thm",
          nom: "indécidabilité (Urquhart, 1984)",
          t: "Les systèmes R, E et T sont **indécidables** : il n'existe pas d'algorithme qui, étant donnée une formule, dise si elle est un théorème.",
          preuve: "Résultat d'Alasdair Urquhart (« The Undecidability of Entailment and Relevant Implication », *Journal of Symbolic Logic*, 1984) : il réduit à R un problème indécidable de la théorie des treillis modulaires complémentés. La preuve n'est pas reproduite ici.",
        },
        {
          b: "p",
          t: "C'est une rupture avec la logique propositionnelle classique (décidable) et avec la plupart des logiques modales usuelles : R, bien que propositionnelle, est indécidable comme le calcul des prédicats. Les fragments implicatifs R→ et E→ (Kripke, 1959) et le système RM sont, eux, décidables.",
        },
      ],
    },
    {
      id: "rm3",
      titre: "RM3, la matrice de Sobociński",
      blocs: [
        {
          b: "p",
          t: "On a déjà utilisé RM3 comme outil de réfutation ; la définition de son implication est donnée au chapitre « Les paradoxes de l'implication ». Voici son origine et sa place. Bolesław **Sobociński** l'a introduite en 1952 (« Axiomatization of a Partial System of Three-Value Calculus of Propositions », *The Journal of Computing Systems*), et **Sugihara** (1955) en a fait une famille de chaînes. Dunn (1970) a démontré que RM, c'est-à-dire R plus le mélange, est la logique de la classe de toutes ces chaînes ; la logique de RM3 seule est strictement plus forte que RM.",
        },
        {
          b: "rem",
          titre: "RM3 est un modèle de R, non son modèle caractéristique",
          t: "Tout théorème de R est désigné dans RM3 : elle réfute donc les paradoxes. Mais elle valide aussi des formules que R rejette : le mélange $p → (p → p)$, la linéarité $(p → q) ∨ (q → p)$ et $(p ∧ ¬p) → (q ∨ ¬q)$. Les deux premières sont réfutées par le cadre à deux mondes de ce chapitre, la troisième par le partage des variables. Un contre-modèle dans RM3 prouve donc un non-théorème ; l'absence de contre-modèle ne prouve rien.",
        },
        {
          b: "h",
          t: "RM3 et LP : un même noyau, deux implications",
        },
        {
          b: "p",
          t: "Pour $∧$, $∨$ et $¬$, RM3 a les mêmes tables que la logique LP de Priest, la valeur ½ jouant le rôle de « les deux ». Seule l'implication diffère : LP prend toujours $¬a ∨ b$ (la matérielle) ; RM3 la **corrige** quand l'antécédent dépasse le conséquent, en prenant $¬a ∧ b$. C'est cette correction qui rétablit le modus ponens : pour *p = ½* et *q = 0*, LP donne à $p → q$ la valeur ½ (désignée), RM3 la valeur 0. Le chapitre « La logique LP de Priest » de la logique paraconsistante en fait la voie d'un conditionnel détachable pour LP.",
        },
        {
          b: "retenir",
          t: [
            "Un modèle de Routley-Meyer a des mondes, des mondes normaux, une relation ternaire *R*, et une étoile pour la négation.",
            "$φ → ψ$ est vraie en $a$ quand, pour tous *Rabc*, $φ$ en $b$ entraîne $ψ$ en $c$ ; $¬φ$ est vraie en $a$ quand $φ$ est fausse en *a∗* ; la validité se juge aux mondes normaux.",
            "Chaque axiome a sa condition : commutativité (permutation, assertion), *R²abbc* (contraction), associativité (préfixage), contraposition et *a∗∗ = a* (négation), *a ≤ c* ou *b ≤ c* (mélange).",
            "Un monde incohérent ($φ$ et $¬φ$ vraies) réfute l'explosion ; la condition *n∗ ≤ n* garde le tiers exclu aux mondes normaux.",
            "La sémantique est correcte et complète pour R, E, T (Routley-Meyer, 1972-1973) ; R, E, T sont indécidables (Urquhart, 1984).",
            "RM3 est un modèle de R : elle réfute les paradoxes, mais valide aussi des formules que R rejette (mélange, linéarité).",
          ],
        },
      ],
    },
  ],
  exercices: parNiveau([
    {
      id: "e01",
      niveau: 1,
      notions: ["ternaire"],
      type: "qcm",
      question: "Que fait intervenir la clause de vérité de $φ → ψ$ dans un modèle de Routley-Meyer ?",
      options: [
        { t: "Deux autres mondes $b$ et $c$ tels que *Rabc*", juste: true, pourquoi: "$φ → ψ$ est vraie en $a$ quand, pour tous $b$, $c$ avec *Rabc*, $φ$ vraie en $b$ entraîne $ψ$ vraie en $c$." },
        { t: "Un seul monde accessible depuis $a$", pourquoi: "C'est la clause de *□* dans la sémantique de Kripke." },
        { t: "Le monde $a$ seulement", pourquoi: "C'est la table classique de $→$, vérifonctionnelle." },
        { t: "L'étoile *a∗*", pourquoi: "L'étoile intervient pour la négation, non pour l'implication." },
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["cadre", "clauses"],
      type: "qcm",
      question: "Dans un cadre de Routley-Meyer, où juge-t-on la validité d'une formule ?",
      options: [
        { t: "Aux mondes normaux", juste: true, pourquoi: "Une formule est valide dans un modèle quand elle est vraie en tout monde normal ; les autres mondes peuvent rendre fausses des lois." },
        { t: "En tous les mondes", pourquoi: "Même $p → p$ peut être fausse en un monde non normal : cette exigence rendrait presque tout invalide." },
        { t: "En un seul monde choisi", pourquoi: "La validité porte sur tous les mondes normaux." },
        { t: "Aux mondes qui ont une étoile", pourquoi: "Tous les mondes ont une étoile." },
      ],
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["etoile", "clauses"],
      type: "qcm",
      question: "Quand $¬φ$ est-elle vraie au monde $a$ ?",
      options: [
        { t: "Quand $φ$ n'est pas vraie en *a∗*", juste: true, pourquoi: "C'est la clause de Routley : la négation regarde le monde étoile." },
        { t: "Quand $φ$ n'est pas vraie en $a$", pourquoi: "C'est la clause classique ; elle ne vaut que si *a∗ = a*." },
        { t: "Quand $φ$ est vraie en *a∗*", pourquoi: "C'est l'inverse : il faut que $φ$ soit **non** vraie en *a∗*." },
        { t: "Quand $φ$ est fausse en tous les mondes", pourquoi: "La négation est locale : elle regarde un seul monde, l'étoile." },
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["etoile"],
      type: "vraifaux",
      affirmation: "Si *a∗ = a*, la négation se comporte en $a$ comme en logique classique.",
      juste: true,
      pourquoi: "$¬φ$ est vraie en $a$ quand $φ$ n'est pas vraie en *a∗ = a* : c'est la clause classique.",
    },
    {
      id: "e05",
      niveau: 2,
      notions: ["etoile", "modeles"],
      type: "qcm",
      question: "Quel type de monde réfute l'explosion ?",
      options: [
        { t: "Un monde où $φ$ est vraie en $a$ mais fausse en *a∗* (monde incohérent)", juste: true, pourquoi: "Alors $φ$ et $¬φ$ sont vraies en $a$ : $φ ∧ ¬φ$ est vraie, et on peut rendre $ψ$ fausse." },
        { t: "Un monde où *a∗ = a*", pourquoi: "Un tel monde est cohérent : $φ ∧ ¬φ$ n'y est jamais vraie." },
        { t: "Un monde où $φ$ est fausse en $a$ et vraie en *a∗*", pourquoi: "C'est un monde lacunaire : il réfute plutôt le tiers exclu en ce monde." },
        { t: "Tout monde normal", pourquoi: "On peut avoir un monde normal incohérent, mais ce n'est pas un trait de tous." },
      ],
    },
    {
      id: "e06",
      niveau: 2,
      notions: ["cadre"],
      type: "vraifaux",
      affirmation: "La relation *a ≤ b* se définit par : il existe un monde normal $n$ tel que *Rnab*.",
      juste: true,
      pourquoi: "C'est la définition usuelle ; l'identité $φ → φ$ en est une conséquence directe, avec l'hérédité.",
    },
    {
      id: "e07",
      niveau: 2,
      notions: ["conditions"],
      type: "qcm",
      question: "Quelle condition sur *R* correspond à la permutation (et à l'assertion) ?",
      options: [
        { t: "*Rabc* entraîne *Rbac* (commutativité)", juste: true, pourquoi: "C'est exactement ce que la preuve de validité de l'assertion utilise." },
        { t: "*Rabc* entraîne *Raab*", pourquoi: "Cette condition n'est pas l'une des conditions usuelles." },
        { t: "*a∗∗ = a*", pourquoi: "C'est la condition de la double négation." },
        { t: "*Rabc* entraîne *a ≤ c* ou *b ≤ c*", pourquoi: "C'est la condition du mélange (système RM)." },
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["conditions"],
      type: "qcm",
      question: "Quelle condition correspond à la contraction ?",
      options: [
        { t: "*Rabc* entraîne *R²abbc*", juste: true, pourquoi: "On peut utiliser $b$ deux fois : il existe $x$ avec *Rabx* et *Rxbc*." },
        { t: "*Rabc* entraîne *Rbac*", pourquoi: "C'est la commutativité (permutation)." },
        { t: "*a ≤ b* entraîne *b∗ ≤ a∗*", pourquoi: "C'est la condition de la négation (contraposition)." },
        { t: "*R²abcd* entraîne *R²a(bc)d*", pourquoi: "C'est l'associativité (préfixage)." },
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["conditions", "rm3"],
      type: "qcm",
      question: "Quelle condition fait passer de R à RM ?",
      options: [
        { t: "*Rabc* entraîne *a ≤ c* ou *b ≤ c*", juste: true, pourquoi: "C'est la condition du mélange $φ → (φ → φ)$." },
        { t: "La commutativité", pourquoi: "R l'a déjà." },
        { t: "La double négation", pourquoi: "R l'a déjà." },
        { t: "L'hérédité", pourquoi: "R l'a déjà." },
      ],
    },
    {
      id: "e10",
      niveau: 3,
      notions: ["modeles", "cadre"],
      type: "qcm",
      question: "Dans le cadre à deux mondes du cours ($n$ normal, $m$ non normal, étoile identité, *R* = {*Rnnn*, *Rnmm*, *Rmnm*, *Rmmn*, *Rmmm*}), avec $p$ vraie en $n$ seulement et $q$ vraie en $m$ seulement, que vaut $q → p$ en $n$ ?",
      options: [
        { t: "Fausse : *Rnmm* avec $q$ vraie en $m$ et $p$ fausse en $m$", juste: true, pourquoi: "Pour *b = m*, *c = m*, $q$ est vraie en $b$, mais $p$ est fausse en $c$ : la clause de l'implication échoue." },
        { t: "Vraie : $q$ n'est pas vraie en $n$", pourquoi: "Cela serait vrai pour la table classique ; ici il faut regarder tous les triplets *Rnbc*." },
        { t: "Vraie : *Rnnn* donne $p$ en $n$", pourquoi: "Le triplet *Rnnn* n'est pas le seul ; *Rnmm* fait échouer la clause." },
        { t: "Indéterminée", pourquoi: "La valeur est entièrement déterminée par le modèle." },
      ],
    },
    {
      id: "e11",
      niveau: 3,
      notions: ["modeles"],
      type: "nombre",
      question: "Dans le cadre à deux mondes du cours, avec $p$ vraie en $m$ seulement, en combien de mondes $p → p$ est-elle vraie ?",
      reponse: 1,
      pourquoi: "En $n$, $p → p$ est vraie (identité : *Rnbc* revient à *b ≤ c* et l'hérédité). En $m$, le triplet *Rmmn* donne *b = m*, *c = n* avec $p$ vraie en $m$ et fausse en $n$ : l'implication y est fausse. Une seule réponse : le monde normal.",
    },
    {
      id: "e12",
      niveau: 3,
      notions: ["modeles", "etoile"],
      type: "nombre",
      question: "Dans le contre-modèle de l'explosion du cours (étoile échangeant $n$ et $m$, $p$ vraie en $n$ seulement), en combien de mondes $p ∧ ¬p$ est-elle vraie ?",
      reponse: 1,
      pourquoi: "En $n$ : $p$ est vraie, et $¬p$ aussi puisque $p$ est fausse en *n∗ = m*. En $m$ : $p$ est fausse. Donc un monde seulement.",
    },
    {
      id: "e13",
      niveau: 3,
      notions: ["modeles", "etoile"],
      type: "vraifaux",
      affirmation: "Dans le contre-modèle de l'explosion du cours, $p ∨ ¬p$ est vraie au monde normal $n$.",
      juste: true,
      pourquoi: "$p$ est vraie en $n$. La disjonction est donc vraie en $n$ : le tiers exclu reste valide, car le monde normal $n$ est « complet ».",
    },
    {
      id: "e14",
      niveau: 3,
      notions: ["modeles"],
      type: "qcm",
      question: "Le cadre à deux mondes du cours réfute-t-il le mélange $p → (p → p)$ ? Avec quelle valuation ?",
      options: [
        { t: "Oui : avec $p$ vraie en $m$ seulement", juste: true, pourquoi: "En $n$, par *Rnmm*, $p$ est vraie en $m$ et $p → p$ doit être vraie en $m$ ; or *Rmmn* la rend fausse (vraie en $m$, fausse en $n$)." },
        { t: "Oui : avec $p$ vraie en $n$ seulement", pourquoi: "Avec $p$ vraie en $n$ seulement, le mélange est vrai en $n$ : on le vérifie par les triplets de *R*." },
        { t: "Non : le mélange est valide dans tout cadre", pourquoi: "Il n'est pas un théorème de R : ce cadre le réfute." },
        { t: "Non : le cadre n'est pas un cadre de R", pourquoi: "Il vérifie les conditions de R." },
      ],
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["correction"],
      type: "qcm",
      question: "Dans la preuve que le modus ponens préserve la validité, quel monde utilise-t-on pour appliquer $φ → ψ$ ?",
      options: [
        { t: "Un monde normal $x$ tel que *Rxnn*", juste: true, pourquoi: "Comme *n ≤ n*, un tel $x$ existe ; $φ → ψ$ est vraie en $x$, et on applique la clause avec *b = c = n*." },
        { t: "Le monde *n∗*", pourquoi: "L'étoile ne sert que pour la négation." },
        { t: "Un monde non normal choisi au hasard", pourquoi: "On ne sait rien de $φ → ψ$ en un monde non normal." },
        { t: "Aucun : le modus ponens est une définition", pourquoi: "C'est une règle qu'il faut montrer valide." },
      ],
    },
    {
      id: "e16",
      niveau: 4,
      notions: ["correction", "conditions"],
      type: "vraifaux",
      affirmation: "La preuve de validité de l'assertion utilise la commutativité de *R* et l'hérédité.",
      juste: true,
      pourquoi: "L'hérédité fait passer $φ$ de $b$ à $c$ (car *Rnbc* est *b ≤ c*) ; la commutativité transforme *Rcde* en *Rdce*, pour appliquer $φ → ψ$ en $d$ à $φ$ en $c$.",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["interpretation"],
      type: "qcm",
      question: "Dans la lecture informationnelle, que veut dire *Rabc* ?",
      options: [
        { t: "L'information $a$ appliquée à l'information $b$ est incluse dans $c$", juste: true, pourquoi: "C'est la lecture de Restall et de Mares : $a$ agit comme une règle, $b$ comme une donnée, $c$ comme le résultat." },
        { t: "Le monde $c$ est accessible depuis $a$ puis $b$", pourquoi: "C'est une lecture de la composition de relations binaires, non de la relation ternaire." },
        { t: "$a$, $b$, $c$ sont trois valeurs de vérité", pourquoi: "Ce sont des mondes (états d'information), non des valeurs." },
        { t: "$a$ est contradictoire avec $b$ et $c$", pourquoi: "La contradiction est portée par l'étoile." },
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["interpretation", "etoile"],
      type: "qcm",
      question: "Qu'est-ce que le « plan américain » face au « plan australien » ?",
      options: [
        { t: "Le plan américain sépare vérité et fausseté (Dunn, Belnap) ; le plan australien utilise l'étoile de Routley", juste: true, pourquoi: "Deux façons de traiter la négation sans bivalence : une relation de « fausseté » ou un monde étoile." },
        { t: "Le plan américain est la logique classique, le plan australien est R", pourquoi: "Il ne s'agit pas de deux logiques mais de deux façons de définir la négation." },
        { t: "Le plan américain n'a pas de négation", pourquoi: "Il en a une, définie par la fausseté." },
        { t: "Le plan australien est propre à E", pourquoi: "Il vaut pour R, E, FDE…" },
      ],
    },
    {
      id: "e19",
      niveau: 4,
      notions: ["completude"],
      type: "qcm",
      question: "Dans le modèle canonique de la preuve de complétude, que sont les mondes ?",
      options: [
        { t: "Des théories premières", juste: true, pourquoi: "Ensembles de formules clos par conséquence et par adjonction, tels qu'une disjonction dans l'ensemble en met un membre dans l'ensemble." },
        { t: "Des valuations classiques", pourquoi: "Ce sont les « mondes » de la logique classique, non du modèle canonique de R." },
        { t: "Des ensembles maximaux consistants", pourquoi: "R admet des théories contradictoires non triviales : on ne se restreint pas aux ensembles cohérents." },
        { t: "Des formules", pourquoi: "Ce sont des ensembles de formules." },
      ],
    },
    {
      id: "e20",
      niveau: 4,
      notions: ["completude"],
      type: "vraifaux",
      affirmation: "Le système R est décidable : on peut tester par algorithme si une formule en est un théorème.",
      juste: false,
      pourquoi: "Urquhart a démontré en 1984 que R, E et T sont indécidables.",
    },
    {
      id: "e21",
      niveau: 2,
      notions: ["completude"],
      type: "nombre",
      question: "En quelle année Urquhart démontre-t-il l'indécidabilité de R et de E ?",
      reponse: 1984,
      pourquoi: "L'article « The Undecidability of Entailment and Relevant Implication » paraît dans le *Journal of Symbolic Logic* en 1984.",
    },
    {
      id: "e22",
      niveau: 2,
      notions: ["rm3"],
      type: "valeur-n",
      matrice: "RM3",
      formule: "p → q",
      valuation: { p: "1", q: "½" },
      explication: "Comme *1 > ½*, on prend *¬1 ∧ ½ = 0 ∧ ½ = 0* : l'implication est fausse (non désignée).",
    },
    {
      id: "e23",
      niveau: 2,
      notions: ["rm3"],
      type: "valeur-n",
      matrice: "RM3",
      formule: "p → q",
      valuation: { p: "½", q: "1" },
      explication: "Comme *½ ≤ 1*, on prend *¬½ ∨ 1 = ½ ∨ 1 = 1* : l'implication est vraie.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["rm3"],
      type: "valeur-n",
      matrice: "RM3",
      formule: "p → (p → p)",
      valuation: { p: "½" },
      explication: "$p → p$ vaut *½ → ½ = ¬½ ∨ ½ = ½* ; puis *½ → ½ = ½* : désignée.",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["rm3"],
      type: "table-n",
      matrice: "RM3",
      formules: ["¬p ∨ q", "p → q"],
      colonnes: "finales",
      explication: "Les deux colonnes ne diffèrent qu'aux deux lignes *p = 1, q = ½* et *p = ½, q = 0* : là, $p$ dépasse $q$, et l'implication vaut 0 tandis que $¬p ∨ q$ vaut ½.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["modeles", "cadre"],
      type: "vraifaux",
      affirmation: "Dans le cadre à deux mondes du cours, avec $p$ vraie en $m$ seulement et $q$ vraie en $n$ seulement, aucune des deux implications $p → q$ et $q → p$ n'est vraie en $n$.",
      juste: true,
      pourquoi: "$p → q$ est fausse en $n$ par *Rnmm* ($p$ vraie en $m$, $q$ fausse en $m$) ; $q → p$ est fausse en $n$ par *Rnnn* ($q$ vraie en $n$, $p$ fausse en $n$). La linéarité $(p → q) ∨ (q → p)$ est donc fausse au monde normal : ce n'est pas un théorème de R, alors que RM3 la valide.",
    },
    taut("e28", 4, ["rm3"], "RM3", "(p ∧ (p → q)) → q", "Valide : le modus ponens sous forme de thèse (théorème de R). Dans RM3, si $p$ est désignée et $p → q$ aussi, $q$ l'est."),
    csq("e29", 3, ["rm3", "correction"], "RM3", ["p → q", "q → r"], "p → r", "Valide dans RM3 : la transitivité sous forme de règle se tire du suffixage et du modus ponens, et RM3 est un modèle de R."),
    csq("e30", 3, ["lp-rm3"], "LP", ["p", "p → q"], "q", "Non valide dans LP : avec $p$ valant B et $q$ valant F, $p → q$ vaut B ($¬p ∨ q$ avec *¬B = B*), toutes deux sont désignées, mais $q$ vaut F. LP perd le modus ponens pour son implication."),
    {
      id: "e31",
      niveau: 4,
      notions: ["lp-rm3"],
      type: "qcm",
      question: "En quoi RM3 diffère-t-elle de LP ?",
      options: [
        { t: "Même $∧$, $∨$, $¬$ ; l'implication de RM3 corrige la matérielle quand l'antécédent dépasse le conséquent", juste: true, pourquoi: "C'est l'unique différence : $a → b$ vaut $¬a ∧ b$ au lieu de $¬a ∨ b$ quand *a > b*. Elle rétablit le modus ponens." },
        { t: "RM3 a quatre valeurs, LP trois", pourquoi: "Les deux ont trois valeurs." },
        { t: "RM3 n'a pas de valeur « les deux »", pourquoi: "La valeur ½ de RM3 est exactement le « B » de LP." },
        { t: "LP a l'étoile de Routley, RM3 non", pourquoi: "Aucune des deux n'est présentée avec l'étoile." },
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["lp-rm3", "rm3"],
      type: "nombre",
      question: "Sur les 9 valuations de $p$ et $q$ dans RM3, combien rendent $p → q$ non désignée ?",
      reponse: 3,
      pourquoi: "L'implication de RM3 vaut 0 pour *(p, q) = (1, 0)*, *(1, ½)* et *(½, 0)* : chaque fois que l'antécédent dépasse le conséquent et que la conjonction $¬a ∧ b$ donne 0. Dans LP, où $p → q$ vaut $¬p ∨ q$, il n'y en a qu'une seule (*p* vrai et *q* faux) : la correction de RM3 retire deux valuations désignées.",
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["conditions", "etoile"],
      type: "qcm",
      question: "Pourquoi impose-t-on *n∗ ≤ n* pour tout monde normal $n$ ?",
      options: [
        { t: "Pour que $φ ∨ ¬φ$ soit vraie aux mondes normaux : si $φ$ est vraie en *n∗*, l'hérédité la rend vraie en $n$", juste: true, pourquoi: "Sinon $φ$ pourrait être fausse en $n$ et vraie en *n∗* : alors $¬φ$ serait fausse aussi en $n$, et le tiers exclu échouerait." },
        { t: "Pour que $φ ∧ ¬φ$ soit fausse aux mondes normaux", pourquoi: "On ne l'impose pas : un monde normal peut être incohérent. C'est le tiers exclu qui est en jeu." },
        { t: "Pour que le modus ponens soit valide", pourquoi: "Le modus ponens ne demande que la réflexivité de ≤." },
        { t: "Pour que R soit décidable", pourquoi: "Cette condition n'a aucun lien avec la décidabilité." },
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["ternaire", "interpretation"],
      type: "qcm",
      question: "Pourquoi la sémantique ternaire permet-elle de rejeter $p → (q → p)$ tout en gardant le modus ponens ?",
      options: [
        { t: "Parce que $p → (q → p)$ peut être fausse en un monde normal à cause d'un triplet *Rnbc* qui lie un monde non normal, alors que le modus ponens ne demande que *Rxnn*", juste: true, pourquoi: "L'implication est une quantification sur des triplets de *R*, indépendante des valeurs de vérité locales ; on peut l'ajuster sans toucher à la réflexivité de ≤." },
        { t: "Parce que le modus ponens est supprimé dans les mondes non normaux", pourquoi: "Il n'est pas supprimé : il est valide aux mondes normaux, qui sont ceux qui comptent pour la validité." },
        { t: "Parce que $p → (q → p)$ est contradictoire", pourquoi: "Elle est classiquement valide, non contradictoire." },
        { t: "Parce que la sémantique est vérifonctionnelle", pourquoi: "Elle ne l'est pas : c'est tout son intérêt." },
      ],
    },
    {
      "id": "sg1",
      "niveau": 2,
      "notions": [
        "signes-negation"
      ],
      "type": "qcm",
      "question": "Dans la sémantique de Routley et Meyer, ¬φ est vraie en a quand…",
      "options": [
        {
          "t": "φ n'est pas vraie en a∗",
          "juste": true,
          "pourquoi": "La négation regarde l'étoile du monde, non le monde lui-même."
        },
        {
          "t": "φ n'est pas vraie en a",
          "pourquoi": "C'est la négation classique (cas a∗ = a)."
        },
        {
          "t": "φ n'est vraie dans aucun monde plus avancé",
          "pourquoi": "C'est la clause intuitionniste de Kripke."
        },
        {
          "t": "φ est fausse en tout monde",
          "pourquoi": "Cela dépend de a seulement, par l'étoile."
        }
      ]
    },
    {
      "id": "sg2",
      "niveau": 3,
      "notions": [
        "signes-negation"
      ],
      "type": "vraifaux",
      "affirmation": "Quand a∗ = a, la négation de Routley redonne exactement la négation classique.",
      "juste": true,
      "pourquoi": "Si a∗ = a, ¬φ est vraie en a exactement quand φ ne l'est pas : c'est la clause classique."
    },
  ]),
};
