import type { Chapitre } from "../types";

export const constructivisme: Chapitre = {
  id: "constructivisme",
  titre: "Prouver, c'est construire",
  resume: "Brouwer, Heyting, Kolmogorov et l'interprétation BHK : pourquoi on refuse le tiers exclu, ce qu'on refuse au juste, et ce que les autres constructivismes en retiennent.",
  notions: [
    { id: "brouwer", nom: "Brouwer, 1907-1908 : mathématiques comme construction et critique du tiers exclu" },
    { id: "tiers-exclu", nom: "Le refus du tiers exclu : omniscience et infini" },
    { id: "bhk", nom: "Heyting, Kolmogorov et l'interprétation BHK" },
    { id: "negation", nom: "La négation constructive et la double négation" },
    { id: "refus", nom: "Ce que l'intuitionniste refuse, ce qu'il garde" },
    { id: "decidable", nom: "Formules décidables et formules stables" },
    { id: "existence-pure", nom: "Existence pure et existence constructive (Bishop)" },
    { id: "refuter-inexistence", nom: "Réfuter l'inexistence ne fournit pas d'objet (Brouwer)" },
    { id: "exemples", nom: "Preuves non constructives et contre-exemples faibles" },
    { id: "bishop", nom: "Bishop, l'école russe, Martin-Löf : les autres constructivismes" },
    { id: "omniscience", nom: "L'échelle LPO, WLPO, LLPO et la mathématique constructive à rebours" },
    { id: "philosophie", nom: "Anti-réalisme, sens et vérification (Dummett, Prawitz)" },
    {
      "id": "signes",
      "nom": "Les signes ¬, ⊥, ⇒ et ≠ : mêmes formes, autres sens"
    },
  ],
  sections: [
    {
      id: "brouwer",
      titre: "Brouwer et la critique du tiers exclu",
      blocs: [
        {
          b: "p",
          t: "Tout le cours de logique classique repose sur un principe qu'on ne questionne presque jamais : chaque énoncé est vrai ou faux, et un énoncé qui n'est pas faux est vrai. Ce chapitre raconte comment un mathématicien a voulu, il y a plus d'un siècle, retirer ce principe aux mathématiques, et comment cette révolte est devenue une logique à part entière, d'une grande élégance. Les chapitres suivants en donneront les règles, la sémantique, les traductions, la version quantifiée, puis la face informatique. Celui-ci donne l'idée.",
        },
        {
          b: "histoire",
          titre: "L. E. J. Brouwer (1881-1966)",
          t: [
            "**Luitzen Egbertus Jan Brouwer**, professeur à Amsterdam, est un topologue de premier plan (théorème du point fixe, 1911 ; invariance de la dimension). Dans sa thèse de 1907, *Over de grondslagen der wiskunde* (« Sur les fondements des mathématiques »), il défend une conception philosophique des mathématiques : elles sont une **activité mentale libre**, fondée sur l'intuition primitive du temps, celle d'un moment qui se détache d'un autre et dont la répétition engendre les nombres entiers. Les objets mathématiques n'existent que dans la mesure où l'esprit les construit ; la langue et la logique ne servent qu'à les communiquer.",
            "En 1908, dans un article court et décisif, *De onbetrouwbaarheid der logische principes* (« De la non-fiabilité des principes logiques »), il soutient que le principe du tiers exclu, valable pour les ensembles finis, a été étendu sans justification aux ensembles infinis, parce que la logique avait été abstraite de mathématiques du fini. À partir de 1918-1919, il reconstruit la théorie des ensembles et l'analyse sans ce principe, et montre que des théorèmes classiques célèbres tombent avec lui.",
          ],
        },
        {
          b: "p",
          t: "La thèse de Brouwer est plus forte qu'un simple changement d'axiomes. Pour lui, la logique ne précède pas les mathématiques, elle en **dérive** : c'est une description des régularités qu'on observe dans les constructions mathématiques déjà faites. Une logique tirée du fini ne dit donc rien de sûr sur l'infini. Brouwer se méfiait aussi de la formalisation : écrire des règles ne ferait que dessiner une ombre de l'activité mathématique, jamais l'activité elle-même.",
        },
        {
          b: "histoire",
          titre: "Les « préintuitionnistes » et la querelle des fondements",
          t: [
            "Brouwer se réclame de prédécesseurs qu'il appelle préintuitionnistes : **Kronecker** (1823-1891, à qui l'on attribue la phrase « Dieu a fait les nombres entiers, tout le reste est l'œuvre de l'homme »), **Poincaré**, et l'école française de l'analyse, **Borel**, **Baire**, **Lebesgue**, qui se méfient des preuves d'existence sans procédé de construction.",
            "Dans les années 1920, la querelle avec **Hilbert** devient publique. Hilbert veut sauver « le paradis de Cantor » par un programme formaliste ; il compare l'interdiction du tiers exclu à celle du télescope pour l'astronome. **Hermann Weyl**, d'abord proche de Hilbert, se rallie un temps à Brouwer en 1921 (« Sur la nouvelle crise des fondements des mathématiques »). Le conflit s'envenime en 1928, quand Hilbert écarte Brouwer du comité de la revue *Mathematische Annalen*. Il s'apaise ensuite, mais le programme de Hilbert subira l'échec que Gödel démontre en 1931.",
          ],
        },
        {
          b: "rem",
          t: "L'intuitionnisme n'est donc pas, à l'origine, une logique : c'est une doctrine sur la nature des mathématiques. Sa logique vient après, comme conséquence. C'est un point à garder en tête pour la suite : les chapitres qui suivent étudient la **logique intuitionniste**, que l'on peut défendre pour des raisons que Brouwer n'aurait pas toutes acceptées (en particulier sans adopter ses principes sur les suites de choix, voir la section « Bishop, l'école russe, Martin-Löf »).",
        },
      ],
    },
    {
      id: "refus-tiers-exclu",
      titre: "Pourquoi refuser le tiers exclu",
      blocs: [
        {
          b: "p",
          t: "Le tiers exclu $φ ∨ ¬φ$ dit que, pour tout énoncé, on peut affirmer l'énoncé ou affirmer sa négation. Pour un intuitionniste, **affirmer une disjonction** exige de savoir laquelle de ses deux branches est vraie (on le précisera avec l'interprétation BHK). Asserter $φ ∨ ¬φ$ pour tout $φ$ reviendrait à prétendre disposer d'une méthode qui, pour chaque énoncé, décide s'il est vrai ou s'il est réfutable. Cette prétention est ce que Bishop appellera plus tard un **principe d'omniscience**.",
        },
        {
          b: "ex",
          titre: "Un énoncé que personne ne sait décider",
          t: "La conjecture de Goldbach dit que tout entier pair plus grand que 2 est somme de deux nombres premiers. À l'heure où ces lignes sont écrites, personne n'en connaît ni preuve ni réfutation. Appelons-la $p$. L'intuitionniste ne dit pas que $p$ est vraie ou fausse en un sens caché : il dit que $p ∨ ¬p$ n'est **pas assertable** tant qu'on ne dispose ni d'une preuve de $p$ ni d'une preuve de $¬p$. Avant 1994-1995, il en allait de même pour le grand théorème de Fermat. Le classique, lui, assure d'avance que l'une des deux branches est vraie, même si nul ne sait laquelle.",
        },
        {
          b: "p",
          t: "Un cas se règle pourtant sans peine : pour un ensemble **fini**, ou un énoncé **décidable** (on a un algorithme qui répond), le tiers exclu se démontre. L'intuitionniste ne rejette donc pas le tiers exclu partout. Il refuse de le tenir pour une **loi logique universelle**, valable pour tout énoncé quelle que soit la façon dont on pourrait le prouver ou le réfuter. Dire « $p ∨ ¬p$ n'est pas démontrable » ne veut pas dire « $p ∨ ¬p$ est faux » : on verra qu'il est impossible de le réfuter, puisque $¬¬(p ∨ ¬p)$ est un théorème.",
        },
        {
          b: "piege",
          titre: "« Rejeter » n'est pas « nier »",
          t: "L'intuitionniste ne soutient **pas** que le tiers exclu est faux, ni qu'il existe des énoncés qui ne sont ni vrais ni faux. Une telle affirmation serait même contradictoire pour lui, puisque $¬(φ ∨ ¬φ)$ conduit à l'absurde. Il dit seulement qu'on n'a pas le droit de l'**affirmer** en général. La différence entre « ne pas pouvoir affirmer » et « pouvoir nier » est le cœur de toute la logique intuitionniste. Les logiques à trois valeurs (voir la logique multivaluée) sont d'un autre genre : elles ajoutent une valeur de vérité, alors qu'ici on garde la notion de preuve et on retire un droit.",
        },
        {
          b: "h",
          t: "L'omniscience limitée",
        },
        {
          b: "def",
          titre: "principe limité d'omniscience (LPO)",
          t: "Soit (a_n) une suite de 0 et de 1. Le **principe limité d'omniscience** (*Limited Principle of Omniscience*, Bishop, 1967) dit : ou bien tous les a_n valent 0, ou bien il existe un n tel que a_n = 1. C'est le tiers exclu restreint aux énoncés de la forme « tous les termes de cette suite sont nuls ».",
        },
        {
          b: "p",
          t: "Ce principe n'a rien d'évident : pour le justifier, il faudrait parcourir toute la suite, ce qui demande une infinité d'étapes. Si la suite est donnée par un algorithme, on peut sans doute la calculer terme à terme, mais pas conclure qu'aucun terme ne sera un jour égal à 1. Une suite construite à partir de la conjecture de Goldbach (on met a_n = 1 au premier n pair qui n'est pas somme de deux premiers) transformerait le LPO en solution de cette conjecture. C'est pour cette raison qu'un très grand nombre de théorèmes de l'analyse classique, qui l'utilisent sans le dire, ne se démontrent pas constructivement.",
        },
      ],
    },
    {
      id: "bhk",
      titre: "L'interprétation de Brouwer-Heyting-Kolmogorov",
      blocs: [
        {
          b: "histoire",
          titre: "Heyting et Kolmogorov",
          t: [
            "**Arend Heyting** (1898-1980), élève de Brouwer, publie en 1930, dans les comptes rendus de l'Académie de Prusse, *Die formalen Regeln der intuitionistischen Logik* (« Les règles formelles de la logique intuitionniste »), suivi d'articles sur les mathématiques intuitionnistes. Pour la première fois, la logique que Brouwer pratiquait sans l'écrire est un système de règles, avec ses axiomes. En 1931, dans *Die intuitionistische Grundlegung der Mathematik*, il explique le sens des connecteurs par ce qu'est une preuve.",
            "Indépendamment, **Andreï Kolmogorov** (1903-1987) avait publié dès 1925 un article en russe, *O principe tertium non datur* (« Sur le principe du tiers exclu »), qui étudie un fragment de cette logique (plus tard appelé minimal) et ses liens avec la logique classique. En 1932, dans *Zur Deutung der intuitionistischen Logik*, il propose de lire les formules comme des **problèmes** : $φ → ψ$ est le problème de transformer toute solution de $φ$ en solution de $ψ$. Leurs lectures diffèrent dans le détail (preuves chez Heyting, problèmes chez Kolmogorov), mais leur combinaison avec la lecture de Brouwer a pris le nom d'**interprétation BHK** (Troelstra et van Dalen, 1988).",
          ],
        },
        {
          b: "def",
          titre: "interprétation BHK",
          t: [
            "L'interprétation de Brouwer-Heyting-Kolmogorov dit ce qu'est une preuve d'une formule, par récurrence sur sa forme. Elle remplace la question « à quelles conditions $φ$ est-elle vraie ? » (les tables de vérité) par « qu'est-ce qui compte comme une **preuve** de $φ$ ? ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "⊥ (absurde)", t: "Il n'y a **aucune** preuve de $⊥$." },
            { titre: "∧ (conjonction)", t: "Une preuve de $φ ∧ ψ$ est un **couple** formé d'une preuve de $φ$ et d'une preuve de $ψ$." },
            { titre: "∨ (disjonction)", t: "Une preuve de $φ ∨ ψ$ est une preuve de $φ$ **ou** une preuve de $ψ$, accompagnée de l'indication de la branche choisie." },
            { titre: "→ (implication)", t: "Une preuve de $φ → ψ$ est une **construction** qui transforme toute preuve de $φ$ en une preuve de $ψ$." },
            { titre: "¬ (négation)", t: "$¬φ$ est une abréviation de $φ → ⊥$ : une preuve de $¬φ$ est une construction qui transforme toute preuve de $φ$ en preuve d'absurde. C'est donc une **réfutation**." },
            { titre: "∀ et ∃ (premier ordre)", t: "Une preuve de « pour tout x, φ(x) » est une construction qui, à tout élément d du domaine, associe une preuve de φ(d) ; une preuve de « il existe x tel que φ(x) » est un **couple** formé d'un élément d et d'une preuve de φ(d) (voir le chapitre « Le premier ordre intuitionniste »)." },
          ],
        },
        {
          b: "p",
          t: "Ce qui frappe, c'est la disjonction : on ne peut asserter $φ ∨ ψ$ qu'en possédant déjà une preuve d'un des deux côtés, ce qui rend le tiers exclu injustifiable en général. Même chose pour $∃$ : démontrer qu'il existe un x, c'est en donner un. Ce sont les deux clauses qui font la différence avec la sémantique classique, où une disjonction ou une existence peuvent être vraies sans qu'on sache lesquelles.",
        },
        {
          b: "ex",
          titre: "Des preuves BHK pour trois formules",
          t: [
            "**$p ∧ q → q ∧ p$.** Une preuve est une construction qui prend un couple (preuve de $p$, preuve de $q$) et rend le couple (preuve de $q$, preuve de $p$) : l'échange des deux composantes.",
            "**$p → (q → p)$.** Une construction qui, à une preuve a de $p$, associe une construction qui, à toute preuve de $q$, rend a : la fonction constante.",
            "**$p → ¬¬p$.** Soit a une preuve de $p$. Il faut une construction qui, à toute réfutation k de $p$ (une fonction qui transforme les preuves de $p$ en absurde), associe un absurde : on applique k à a. Cette construction ne dépend d'aucune hypothèse sur $p$, c'est pourquoi elle est acceptée.",
          ],
        },
        {
          b: "preuve",
          premisses: ["p"],
          conclusion: "¬¬p",
          lignes: [
            ["p", 0, "hyp"],
            ["¬p", 1, "hyp"],
            ["⊥", 1, "nonE", 1, 2],
            ["¬¬p", 0, "nonI", { de: 2, a: 3 }],
          ],
          legende: "La preuve de déduction naturelle suit la construction BHK à la lettre : la ligne 3 est « on applique la réfutation à la preuve de $p$ » ; la règle ¬I qui ferme l'hypothèse ¬p est la fabrication de la fonction.",
        },
        {
          b: "p",
          t: "Pour la réciproque $¬¬p → p$, il faudrait une construction qui, à partir d'une preuve de « il est absurde qu'il soit absurde que $p$ », produise une preuve de $p$ elle-même. Rien dans l'hypothèse ne contient le matériel qui permettrait de la fabriquer : on sait seulement que la voie de la réfutation est fermée. De même pour $p ∨ ¬p$, il faudrait savoir à l'avance laquelle des deux preuves on possède.",
        },
        {
          b: "rem",
          titre: "Ce qu'est une « construction »",
          t: "BHK n'est pas une sémantique au sens de Tarski : « preuve » et « construction » y sont des notions primitives, qu'on ne définit pas par un modèle. Elle pose des difficultés bien connues : dans la clause de l'implication, il faut non seulement que la construction transforme les preuves de $φ$ en preuves de $ψ$, mais aussi qu'on sache qu'elle le fait, sans quoi on ne dispose pas d'une preuve ; et la quantification sur « toutes les preuves de $φ$ » est elle-même impredicative. Kreisel (1962) a proposé des raffinements pour la préciser ; la réalisabilité de Kleene (1945) en donne un cadre précis pour l'arithmétique ; la correspondance de Curry-Howard (dernier chapitre) en est la version typée.",
        },
      ],
    },
    {
      id: "negation",
      titre: "La négation constructive et la double négation",
      blocs: [
        {
          b: "p",
          t: "Pour l'intuitionniste, la négation n'est pas un connecteur à part : $¬φ$ **veut dire** $φ → ⊥$, « on peut réfuter $φ$ ». Cette définition, déjà chez Kolmogorov, explique deux faits qui déroutent au début.",
        },
        {
          b: "liste",
          items: [
            "**La négation n'est pas involutive.** Une preuve de $¬¬φ$ est une méthode qui transforme toute réfutation de $φ$ en absurde ; c'est dire que $φ$ **ne peut pas être réfutée**. Ce n'est pas dire qu'on a une preuve de $φ$. L'implication $φ → ¬¬φ$ est valide, la réciproque ne l'est pas.",
            "**La triple négation vaut la simple.** $¬¬¬φ$ et $¬φ$ sont équivalentes (on le démontre au chapitre suivant). Une réfutation ne gagne rien à être réfutée deux fois de plus : la double négation « passe » une couche, la troisième la défait.",
          ],
        },
        {
          b: "def",
          titre: "double négation, énoncé « non réfutable »",
          t: "$¬¬φ$ se lit « il n'est pas réfutable que $φ$ » ou « $φ$ ne peut pas être absurde ». Elle est strictement plus faible que $φ$ : c'est ce qu'on a quand on a écarté l'absurde sans avoir construit de témoin.",
        },
        {
          b: "ex",
          titre: "Un « il est faux que… » qui ne livre rien",
          t: "Supposons qu'on sache seulement : « il est absurde qu'aucune solution n'existe pour cette équation ». L'intuitionniste en tire ¬¬∃x φ(x), pas ∃x φ(x) : on sait que chercher à prouver l'absence de solution est vain, mais on n'a pas la solution. Le classique conclurait à l'existence, ce qui est précisément ce que la preuve par l'absurde « positive » ne fournit pas ici.",
        },
        {
          "b": "cartes",
          "items": [
            {
              "titre": "¬ classique : on inverse la valeur",
              "t": "Au chapitre « Les connecteurs, un par un » de la logique propositionnelle, $¬φ$ est une **fonction de vérité** : elle est vraie quand $φ$ est fausse, fausse quand $φ$ est vraie. Et $¬¬φ$ a toujours la valeur de $φ$."
            },
            {
              "titre": "¬ intuitionniste : on réfute",
              "t": "Ici $¬φ$ **abrège** $φ → ⊥$. Il n'y a plus de table : $¬φ$ est prouvée quand on possède une méthode qui transforme toute preuve de $φ$ en preuve de l'absurde. Le signe est le même, la notion est une *réfutation*."
            },
            {
              "titre": "Ce que ce changement coûte",
              "t": "$¬¬φ$ ne donne plus $φ$ (voir plus haut), $¬(φ ∧ ψ)$ ne donne plus $¬φ ∨ ¬ψ$, *¬∀x φ* ne donne plus *∃x ¬φ* : chaque fois, la version classique demanderait de **désigner** un côté ou un témoin que la simple absurdité ne livre pas. Les lois qui ne font que *réfuter* passent, comme $¬¬¬φ ↔ ¬φ$ ou $¬(φ ∨ ψ) ↔ ¬φ ∧ ¬ψ$."
            },
            {
              "titre": "∼ : la négation forte de Nelson",
              "t": "Nelson (1949) a ajouté à la logique intuitionniste une seconde négation, ∼, la **fausseté constructive** : ∼φ est établie quand on a une construction qui montre que φ est *fausse*, et non seulement réfutable. Elle diffère de ¬ (qui se contente de rendre φ absurde) : on la note ∼ pour ne pas la confondre. Ce cours écrit ¬ ; le ∼ revient en logique paraconsistante, pour une négation forte (« Da Costa, Jaśkowski et les autres »)."
            },
            {
              "titre": "¬ et le signe ≠ des nombres",
              "t": "Pour deux réels, « x ≠ y » se lit en général *¬(x = y)* : une négation, donc une réfutation de l'égalité. Les constructivistes distinguent de cette négation faible la relation **d'écart** (notée x # y), qui dit qu'on peut séparer x et y par une différence mesurable. Écart entraîne « différent » ; la réciproque n'est pas démontrable."
            }
          ]
        },
        {
          b: "retenir",
          t: [
            "BHK explique chaque connecteur par ce qu'est une **preuve** de la formule composée.",
            "$¬φ$ est $φ → ⊥$ : une réfutation de $φ$ (et ⊥ n'a aucune preuve).",
            "$φ → ¬¬φ$ est acceptée ; $¬¬φ → φ$ ne l'est pas : « non réfutable » est plus faible que « démontré ».",
          ],
        },
      ],
    },
    {
      id: "refus",
      titre: "Ce que l'intuitionniste refuse, ce qu'il garde",
      blocs: [
        {
          b: "p",
          t: "Le catalogue précis des formules démontrables et non démontrables est donné avec les règles, au chapitre « La déduction naturelle intuitionniste ». Voici le principe qui les sépare, avec sa raison BHK.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Refusés", t: "Les principes qui concluent une branche ou un témoin sans le livrer : le tiers exclu $φ ∨ ¬φ$, l'élimination de la double négation $¬¬φ → φ$ (et la réduction à l'absurde « positive » qui conclut $φ$ d'une réfutation de $¬φ$), et tout ce qui leur est équivalent, comme la loi de Peirce." },
            { titre: "Gardés", t: "Tout ce qui se construit : l'introduction de la négation (supposer $φ$, atteindre ⊥, conclure $¬φ$), la double négation introduite $φ → ¬¬φ$, la non-contradiction $¬(φ ∧ ¬φ)$, le syllogisme disjonctif et l'**ex falso quodlibet** : de $⊥$, on tire n'importe quoi." },
            { titre: "Admis sous condition", t: "Tout ce qui est classique reste vrai pour les énoncés **décidables** (section suivante). La double négation du tiers exclu $¬¬(φ ∨ ¬φ)$ est un théorème : on ne peut jamais réfuter une instance du tiers exclu." },
          ],
        },
        {
          b: "piege",
          titre: "Deux « preuves par l'absurde » très différentes",
          t: [
            "On confond souvent deux schémas. Le premier : pour montrer $¬φ$, on suppose $φ$ et on aboutit à une contradiction. Il est parfaitement constructif : c'est la définition même de $¬φ$. Le second : pour montrer $φ$, on suppose $¬φ$ et on aboutit à une contradiction, donc $¬¬φ$, puis on conclut $φ$. Ce dernier saut, de $¬¬φ$ à $φ$, est le seul qui soit refusé.",
            "Quand une preuve classique « par l'absurde » démontre une négation (« √2 n'est pas rationnel » : on suppose √2 = m/n et l'on aboutit à une contradiction), elle est du premier type et se lit sans modification. La difficulté ne se pose que pour les conclusions positives comme « il existe un x tel que… ».",
          ],
        },
        {
          b: "rem",
          t: "L'ex falso est accepté par Heyting : puisque ⊥ n'a aucune preuve, la construction « de toute preuve de ⊥ vers une preuve de n'importe quoi » n'a aucune donnée à traiter et est donc trivialement correcte. Il a pourtant été contesté : la **logique minimale** le retire (voir le chapitre « La déduction naturelle intuitionniste »).",
        },
        {
          b: "rem",
          titre: "Réfuter l'inexistence ne fournit pas d'objet",
          t: "Brouwer en tire une conséquence : montrer qu'il est **contradictoire** qu'aucun nombre n'ait la propriété *P* ne permet pas d'**inférer** qu'un tel nombre existe. Pour lui, un objet se construit à partir d'une intuition, non indirectement par une opération logique. La preuve par l'absurde qui conclut à une **négation** (« *P* est absurde, donc non-*P* ») reste admise ; ce qui est refusé, c'est la double négation éliminée, *¬¬A ⊢ A*, donc ici le passage de « il est absurde qu'il n'existe pas de *x* » à « il existe un *x* ».",
        },
      ],
    },
    {
      id: "decidable",
      titre: "Décidabilité et stabilité",
      blocs: [
        {
          b: "p",
          t: "Pour dire exactement jusqu'où le raisonnement classique reste utilisable constructivement, on dispose de deux notions très simples.",
        },
        {
          b: "def",
          titre: "formule décidable, formule stable",
          t: [
            "Une formule $φ$ est **décidable** quand $φ ∨ ¬φ$ est démontrable : on sait ou bien prouver $φ$, ou bien la réfuter.",
            "Elle est **stable** quand $¬¬φ → φ$ est démontrable : savoir qu'elle n'est pas réfutable suffit à l'asserter.",
          ],
        },
        {
          b: "thm",
          nom: "Toute formule décidable est stable",
          t: "Si $φ ∨ ¬φ$ est démontrable, alors $¬¬φ → φ$ l'est aussi.",
          preuve: "Supposons $φ ∨ ¬φ$ et $¬¬φ$, et raisonnons par cas. Si $φ$, c'est ce qu'on voulait. Si $¬φ$, avec $¬¬φ$ on obtient ⊥, d'où $φ$ par ex falso. Dans les deux cas $φ$ : la règle de disjonction conclut, puis $→$I fournit $¬¬φ → φ$. Aucune règle classique n'a servi.",
        },
        {
          b: "p",
          t: "La réciproque est fausse (il existe des formules stables non décidables, comme $¬p$, dont la stabilité est la triple négation, ou comme certaines formules arithmétiques). Les énoncés de la forme « a = b » entre entiers, « n est premier », « tel programme s'arrête en moins de k pas » sont décidables ; les énoncés de la forme « il existe n tel que… » ne le sont en général pas, car pour les décider il faut parcourir l'infini. Toute **négation** $¬φ$ est stable (c'est $¬¬¬φ → ¬φ$), de même que $⊥$ et les conjonctions de formules stables.",
        },
        {
          b: "retenir",
          t: [
            "Pour les énoncés décidables, tout le raisonnement classique reste légitime.",
            "Les mathématiques constructives n'ont pas « moins de preuves » dans le fini ; elles refusent d'étendre sans précaution au domaine infini ce qu'on sait du fini.",
          ],
        },
      ],
    },
    {
      id: "exemples",
      titre: "Des preuves non constructives",
      blocs: [
        {
          b: "p",
          t: "Voici les deux illustrations classiques de ce qu'une preuve non constructive donne, et ne donne pas.",
        },
        {
          b: "ex",
          titre: "Deux irrationnels dont une puissance est rationnelle",
          t: [
            "**Énoncé.** Il existe deux nombres irrationnels a et b tels que a^b est rationnel.",
            "**Preuve classique.** On sait que √2 est irrationnel. Considérons c = √2^√2. Par le tiers exclu, c est rationnel ou irrationnel. S'il est rationnel, on prend a = b = √2. S'il est irrationnel, on prend a = c et b = √2 : alors a^b = (√2^√2)^√2 = √2^2 = 2, qui est rationnel.",
            "**Ce qu'elle ne donne pas.** La preuve n'indique pas lequel des deux cas se produit : on ne sait pas, après l'avoir lue, quel couple (a, b) convient. L'existence est établie, mais pas **exhibée**. L'argument applique le tiers exclu à l'énoncé « c est rationnel », sans disposer d'aucun moyen de le décider.",
            "**Preuve constructive.** On prend a = √2 et b = 2·log₂ 3 = log₂ 9. Alors a^b = 2^(log₂ 3) = 3. Il reste à voir que b est irrationnel : si log₂ 9 = m/n avec m, n entiers positifs, alors 2^m = 9^n, ce qui est impossible parce que 2^m est pair et 9^n est impair. (Le théorème de Gelfond-Schneider, 1934, montre de plus que √2^√2 est irrationnel, et même transcendant, ce qui tranche a posteriori la question du premier argument.)",
          ],
        },
        {
          b: "p",
          t: "Cet exemple montre à la fois ce qui est perdu et ce qui ne l'est pas. Le résultat reste vrai constructivement, il suffit de le démontrer autrement. Mais tout le monde ne s'en tire pas à si bon compte : certains énoncés classiques sont, eux, constructivement faux ou indémontrables.",
        },
        {
          b: "h",
          t: "Les contre-exemples faibles de Brouwer",
        },
        {
          b: "p",
          t: "Brouwer ne se contentait pas de dire qu'un principe était injustifié : il construisait des **contre-exemples faibles**, qui montrent qu'accepter ce principe équivaudrait à résoudre un problème ouvert. Prenons, pour Goldbach, la suite de rationnels (a_n) définie ainsi : tant qu'aucun contre-exemple n'a été trouvé jusqu'à l'étape n, a_n = 0 ; si le plus petit contre-exemple apparaît à l'étape k, a_n = 2^-k pour tout n ≥ k. Cette suite converge vers un réel a, et a = 0 si et seulement si Goldbach est vraie, tandis que a > 0 si et seulement si elle est fausse.",
        },
        {
          b: "p",
          t: "Si l'on pouvait démontrer « tout réel est nul ou non nul », on aurait donc décidé Goldbach. Une preuve constructive de ∀x ∈ ℝ (x = 0 ∨ x ≠ 0) résoudrait ainsi un problème ouvert. Ce raisonnement est un **contre-exemple faible** : il ne réfute pas le principe, il montre qu'on n'a aucune chance de le démontrer tant que le problème reste ouvert, et que le prouver reviendrait à le résoudre. Brouwer en tirait que des théorèmes classiques majeurs (la dichotomie sur ℝ, le théorème des valeurs intermédiaires dans sa version générale) n'ont pas de preuve constructive.",
        },
        {
          b: "h",
          t: "Une échelle de principes : LPO, WLPO, LLPO",
        },
        {
          "b": "rem",
          "titre": "⇒ et ⇔ : des flèches pour parler des formules",
          "t": "Le texte emploie ci-dessous « LPO ⇒ WLPO » : les flèches **⇒** (« entraîne ») et **⇔** (« équivaut à ») sont des signes du *métalangage* : elles servent à énoncer des résultats sur les formules et les principes. Elles ne font pas partie du langage formel, où l'implication s'écrit $→$ et l'équivalence $↔$. « LPO ⇒ WLPO » est donc un théorème (« en ajoutant LPO, on démontre WLPO »), alors que $φ → ψ$ est une formule qu'on peut démontrer ou non. Attention : le même signe ⇒ a deux autres emplois plus loin, sans rapport : dans l'algèbre de Heyting, a ⇒ b est un élément (le pseudo-complément relatif, chapitre « La déduction naturelle intuitionniste »), et dans la syntaxe des termes, « x ⇒ M » introduit la branche d'une analyse par cas (chapitre « Preuves et programmes »)."
        },
        {
          b: "p",
          t: "Pour une suite binaire (a_n), on distingue trois principes de plus en plus faibles, tous non démontrables constructivement (chacun trancherait un problème ouvert pour une suite bien choisie). Le **LPO** est défini plus haut. Le **WLPO** (*weak* LPO) dit : ou bien tous les a_n sont nuls, ou bien il n'est pas vrai que tous le soient ; il équivaut à « tout réel est nul ou non nul ». Le **LLPO** (*lesser* LPO) dit : si la suite a au plus un terme égal à 1, alors tous ses termes de rang pair sont nuls ou tous ses termes de rang impair le sont ; il équivaut à « tout réel est négatif ou nul, ou positif ou nul » (x ≤ 0 ∨ x ≥ 0) et il est exactement ce qui manque pour démontrer le théorème des valeurs intermédiaires dans sa forme exacte. On a LPO ⇒ WLPO ⇒ LLPO, et aucune de ces implications ne se renverse. Cette classification des théorèmes de l'analyse selon le principe d'omniscience qu'ils contiennent est la **mathématique constructive à rebours** (Ishihara, Bridges).",
        },
        {
          b: "rem",
          t: "Contre-exemple faible et contre-exemple fort sont à distinguer. Le fort réfute le principe dans la théorie constructive, grâce à des axiomes supplémentaires de Brouwer (suites de choix, continuité : voir la section suivante). Avec ces axiomes, « toute fonction réelle totale est continue » est un théorème de l'analyse brouwerienne, et la dichotomie « x = 0 ou x ≠ 0 » pour tout réel s'y réfute.",
        },
      ],
    },
    {
      id: "autres",
      titre: "Bishop, l'école russe, Martin-Löf",
      blocs: [
        {
          b: "p",
          t: "Brouwer a beaucoup d'héritiers, qui ne s'accordent pas tous. Leur point commun est la **logique** (la logique intuitionniste de Heyting) ; leurs mathématiques diffèrent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Brouwer : l'intuitionnisme", t: "Ajoute à la logique des principes propres, issus de la notion de **suite de choix** (une suite engendrée librement, dont on n'a connu qu'un début) : le principe de continuité, le théorème de l'éventail, l'induction sur les barres. Ces principes contredisent l'analyse classique." },
            { titre: "Bishop : le constructivisme", t: "**Errett Bishop** (1928-1983), *Foundations of Constructive Analysis* (1967), refait l'analyse sans tiers exclu **et sans principes supplémentaires**. Ses théorèmes sont aussi valides en mathématique classique. Il écrit en 1973 sur la « schizophrénie » de la mathématique contemporaine, qui sépare le calcul de la signification." },
            { titre: "L'école russe de Markov", t: "**A. A. Markov** (1903-1979) développe dans les années 1950 une analyse fondée sur les **algorithmes** : tout objet est donné par un procédé de calcul. Elle admet le **principe de Markov**, que Brouwer et Bishop refusent (défini au chapitre « Le premier ordre intuitionniste »)." },
            { titre: "Martin-Löf : la théorie des types", t: "**Per Martin-Löf** (né en 1942) propose dans les années 1970-1980 une théorie des types intuitionniste, où les propositions sont des types et leurs preuves des programmes (voir le chapitre « Preuves et programmes »). Elle sert de fondement à plusieurs assistants de preuve." },
          ],
        },
        {
          b: "rem",
          titre: "Existence pure et existence constructive",
          t: "La mathématique constructive distingue **démontrer** qu'un objet existe, sans pouvoir le produire (existence « pure »), et le **construire** explicitement. Bishop (*Foundations of Constructive Analysis*, 1967) y voit une exigence de sens, et dénonce ce qu'il tient pour un **avilissement** (*debasement*) du sens des mots dans la mathématique classique, vidés de contenu calculable. Les classicistes jugent ces restrictions contraignantes, voire d'une sensibilité terminologique excessive. Le débat est un bon exemple de distinction conceptuelle jugée « subtile » qui engage pourtant toute une méthodologie.",
        },
        {
          b: "rem",
          t: "Ne pas confondre : **logique intuitionniste** (le système de Heyting, objet de ce module) et **mathématiques intuitionnistes** (celles de Brouwer, avec leurs principes propres). Tout théorème de la logique intuitionniste est un théorème de la logique classique ; en revanche, les mathématiques de Brouwer ne sont pas un sous-ensemble des mathématiques classiques, puisqu'elles démontrent des énoncés que la logique classique réfute (« toute fonction de ℝ dans ℝ est continue »). Bishop a justement voulu rester du côté sûr : toute sa mathématique est un fragment de la classique.",
        },
      ],
    },
    {
      id: "philosophie",
      titre: "Le sens, la vérité et la preuve",
      blocs: [
        {
          b: "p",
          t: "Au-delà des mathématiques, l'intuitionnisme a nourri un débat philosophique général sur la signification. Pour un **réaliste**, le sens d'un énoncé tient à ses **conditions de vérité** : on comprend un énoncé quand on sait dans quelles circonstances il serait vrai, que nous puissions ou non les reconnaître. Pour un **anti-réaliste**, le sens tient à ce qui compte comme une **vérification** (ou une réfutation) de l'énoncé : comprendre, c'est savoir reconnaître une preuve. Si ce que nous maîtrisons est la reconnaissance des preuves, rien ne nous autorise à postuler que tout énoncé est déjà déterminé, vrai ou faux, hors de nos moyens de connaissance. Le tiers exclu n'a plus de garantie.",
        },
        {
          b: "histoire",
          titre: "Dummett et Prawitz",
          t: [
            "**Michael Dummett** (1925-2011), dans « The Philosophical Basis of Intuitionistic Logic » (1973, publié en 1975) puis *Elements of Intuitionism* (1977), reprend le cadre de Brouwer en le détachant de sa psychologie : il demande quelle théorie du sens justifierait la logique intuitionniste, et répond que c'est une théorie fondée sur l'**usage** (ce qu'on sait faire avec les énoncés), non sur des vérités transcendantes.",
            "**Dag Prawitz** (né en 1936) bâtit la **sémantique de la théorie de la démonstration** : le sens d'un connecteur est donné par ses règles d'introduction, ses règles d'élimination doivent en être une conséquence « en harmonie ». La normalisation des preuves (Prawitz, 1965) exprime cette harmonie. Dans ce cadre, la règle de réduction à l'absurde classique est en défaut : elle ne se justifie pas à partir d'introductions. C'est l'argument le plus influent contre la logique classique, à côté de l'argument de l'omniscience.",
          ],
        },
        {
          b: "piege",
          titre: "« Vrai » et « prouvable » ne sont pas synonymes",
          t: "Dire que la vérité est la prouvabilité, c'est exposer l'intuitionnisme à un vieux contresens. Pour Brouwer, une proposition vraie est une proposition **dont on a une preuve** (au sens d'une construction faite), non une proposition « démontrable dans un système formel donné ». Il y a plus de preuves possibles que n'en capte un système formel fixé, et c'est justement ce qui rend l'intuitionnisme compatible avec le théorème d'incomplétude de Gödel : il ne l'accepte pas comme un défaut de la vérité, mais comme un trait de tout système de règles.",
        },
        {
          b: "retenir",
          t: [
            "L'intuitionnisme est d'abord une doctrine de Brouwer (1907-1908) : les mathématiques sont une construction, le tiers exclu est un principe du fini qu'on a étendu à tort à l'infini.",
            "La logique en est extraite par Heyting (1930) ; l'interprétation BHK explique ses connecteurs par la notion de preuve.",
            "On refuse $φ ∨ ¬φ$ et $¬¬φ → φ$, pas $φ → ¬¬φ$ ni l'introduction de la négation.",
            "Les formules décidables sont stables ; le raisonnement classique reste correct pour elles.",
            "Bishop, Markov et Martin-Löf sont d'autres routes constructives, avec la même logique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["brouwer"],
      type: "qcm",
      question: "Qui a publié en 1930 la première axiomatisation de la logique intuitionniste ?",
      options: [
        { t: "Arend Heyting", juste: true, pourquoi: "Heyting, élève de Brouwer, publie en 1930 *Die formalen Regeln der intuitionistischen Logik*, avec les axiomes et les règles du système." },
        { t: "L. E. J. Brouwer", pourquoi: "Brouwer a critiqué la logique classique et construit des mathématiques sans tiers exclu, mais il se méfiait de la formalisation et n'a pas écrit le système." },
        { t: "David Hilbert", pourquoi: "Hilbert était l'adversaire de Brouwer et défendait la logique classique." },
        { t: "Kurt Gödel", pourquoi: "Gödel a étudié les rapports entre logique intuitionniste et classique à partir de 1932-1933, après la formalisation de Heyting." },
      ],
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["brouwer", "philosophie"],
      type: "vraifaux",
      affirmation: "Pour Brouwer, la logique précède les mathématiques et en fournit le fondement.",
      juste: false,
      pourquoi: "C'est l'inverse : pour Brouwer, les mathématiques sont une activité mentale constructive et la logique en dérive comme une description de régularités observées. Une logique tirée de mathématiques finies ne garantit rien pour l'infini.",
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["bhk"],
      type: "qcm",
      question: "Dans l'interprétation BHK, qu'est-ce qu'une preuve de $φ ∧ ψ$ ?",
      options: [
        { t: "Un couple formé d'une preuve de $φ$ et d'une preuve de $ψ$", juste: true, pourquoi: "Prouver une conjonction, c'est fournir ses deux composantes." },
        { t: "Une preuve de $φ$ ou une preuve de $ψ$, au choix", pourquoi: "C'est la clause de la disjonction, pas celle de la conjonction." },
        { t: "Une construction qui transforme toute preuve de $φ$ en preuve de $ψ$", pourquoi: "C'est la clause de l'implication." },
        { t: "Une preuve que $φ$ et $ψ$ ne sont pas absurdes à la fois", pourquoi: "Ce serait une double négation, non une conjonction." },
      ],
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["bhk", "tiers-exclu"],
      type: "qcm",
      question: "Que faut-il posséder pour asserter $φ ∨ ψ$ selon BHK ?",
      options: [
        { t: "Une preuve de $φ$ ou une preuve de $ψ$, avec l'indication de laquelle", juste: true, pourquoi: "La disjonction exige de connaître la branche. C'est ce qui rend le tiers exclu injustifiable en général." },
        { t: "Une preuve que $φ$ et $ψ$ ne sont pas tous les deux faux", pourquoi: "Ce serait $¬(¬φ ∧ ¬ψ)$, plus faible que $φ ∨ ψ$ pour un intuitionniste." },
        { t: "Une preuve de $φ ∧ ψ$", pourquoi: "La conjonction implique la disjonction, mais n'est pas exigée." },
        { t: "Aucune preuve : la disjonction se définit par $¬φ → ψ$", pourquoi: "Cette définition est classique ; pour l'intuitionniste, elle fait perdre la propriété que la disjonction livre sa branche." },
      ],
    },
    {
      id: "c5",
      niveau: 1,
      notions: ["bhk", "negation"],
      type: "vraifaux",
      affirmation: "Dans l'interprétation BHK, $¬φ$ s'entend comme $φ → ⊥$ : une preuve de $¬φ$ est une construction qui transforme toute preuve de $φ$ en preuve de $⊥$.",
      juste: true,
      pourquoi: "C'est la définition de la négation constructive. Comme $⊥$ n'a aucune preuve, une preuve de $¬φ$ montre qu'il ne peut pas y avoir de preuve de $φ$.",
    },
    {
      id: "c6",
      niveau: 1,
      notions: ["refus", "tiers-exclu"],
      type: "qcm",
      question: "Lequel de ces principes l'intuitionniste refuse-t-il d'asserter en général ?",
      options: [
        { t: "$φ ∨ ¬φ$", juste: true, pourquoi: "C'est le tiers exclu : il faudrait savoir à l'avance quelle branche est prouvable." },
        { t: "$φ → ¬¬φ$", pourquoi: "Elle est acceptée : à partir d'une preuve de $φ$ et d'une réfutation de $φ$, on obtient l'absurde." },
        { t: "$¬(φ ∧ ¬φ)$", pourquoi: "Le principe de non-contradiction est constructif : supposer la conjonction mène à ⊥." },
        { t: "$⊥ → φ$", pourquoi: "L'ex falso est accepté par Heyting (seule la logique minimale le retire)." },
      ],
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["negation", "refus"],
      type: "vraifaux",
      affirmation: "L'intuitionniste accepte $φ → ¬¬φ$ mais n'accepte pas $¬¬φ → φ$.",
      juste: true,
      pourquoi: "De $φ$ on déduit $¬¬φ$ (on applique à la preuve de $φ$ toute réfutation supposée). Dans l'autre sens, savoir que $φ$ est non réfutable ne donne pas la construction de $φ$.",
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["negation", "bhk"],
      type: "prouvable-int",
      formule: "(p ∧ ¬¬q) → ¬¬(p ∧ q)",
      consigne: "Cette formule est-elle démontrable en logique intuitionniste ? (Une preuve de $p$ et une preuve de « $q$ est non réfutable » donnent « $p ∧ q$ est non réfutable ».)",
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["tiers-exclu", "refus"],
      type: "prouvable-int",
      formule: "p ∨ ¬p",
      consigne: "Est-ce démontrable en logique intuitionniste ? Sinon, construis un contre-modèle (la sémantique est détaillée au chapitre sur les modèles de Kripke : deux mondes suffisent).",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["bhk"],
      type: "qcm",
      question: "Quelle construction BHK prouve $p → (q → p)$ ?",
      options: [
        { t: "À une preuve a de $p$, on associe la fonction qui, à toute preuve de $q$, rend a", juste: true, pourquoi: "C'est la fonction constante : elle utilise la preuve de $p$ et ignore celle de $q$." },
        { t: "À une preuve de $p$, on associe une preuve de $¬p$", pourquoi: "Ce serait une absurdité : on aurait à la fois $p$ et $¬p$." },
        { t: "On cherche d'abord si $p$ est vraie ou fausse, puis on distingue deux cas", pourquoi: "Cela suppose le tiers exclu, dont on n'a pas besoin ici ; la preuve est directe." },
        { t: "On échange les deux composantes d'un couple", pourquoi: "C'est la preuve de $p ∧ q → q ∧ p$." },
      ],
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["exemples", "tiers-exclu"],
      type: "qcm",
      question: "Pourquoi la preuve avec √2^√2 (rationnel ou irrationnel) n'est-elle pas constructive ?",
      options: [
        { t: "Elle utilise le tiers exclu sur « √2^√2 est rationnel » et ne dit pas quel cas se produit : elle n'exhibe aucun couple", juste: true, pourquoi: "Les deux couples candidats sont donnés, mais la preuve ne dit pas lequel convient." },
        { t: "Elle repose sur l'irrationalité de √2, qui est fausse", pourquoi: "L'irrationalité de √2 est vraie, et se démontre constructivement (elle est de la forme « ce n'est pas rationnel »)." },
        { t: "Parce que √2^√2 n'est pas un nombre réel", pourquoi: "C'est un réel bien défini." },
        { t: "Parce qu'elle conclut une négation par l'absurde", pourquoi: "Le raisonnement par l'absurde qui conclut une négation est constructif ; ce n'est pas ici le défaut." },
      ],
    },
    {
      id: "c12",
      niveau: 2,
      notions: ["refus", "negation"],
      type: "vraifaux",
      affirmation: "L'intuitionniste refuse toute preuve par l'absurde, y compris celle qui conclut une négation en supposant l'énoncé et en atteignant ⊥.",
      juste: false,
      pourquoi: "Conclure $¬φ$ en supposant $φ$ et en atteignant ⊥ est la définition de la négation constructive : c'est accepté. Seul le passage de $¬¬φ$ à $φ$ (ou la conclusion positive après avoir supposé $¬φ$) est refusé.",
    },
    {
      id: "c13",
      niveau: 2,
      notions: ["bhk", "brouwer"],
      type: "qcm",
      question: "Que propose Kolmogorov en 1932 dans *Zur Deutung der intuitionistischen Logik* ?",
      options: [
        { t: "Lire les formules comme des problèmes, $φ → ψ$ étant le problème de transformer toute solution de $φ$ en solution de $ψ$", juste: true, pourquoi: "C'est le calcul des problèmes, parent de l'interprétation BHK." },
        { t: "Donner des tables de vérité à trois valeurs", pourquoi: "C'est l'œuvre de Łukasiewicz (1920), dans une autre direction." },
        { t: "Interpréter la logique intuitionniste dans le système modal S4", pourquoi: "C'est Gödel, en 1933." },
        { t: "Axiomatiser la logique intuitionniste en un système de Hilbert", pourquoi: "C'est Heyting, en 1930." },
      ],
    },
    {
      id: "c14",
      niveau: 2,
      notions: ["refus", "negation"],
      type: "nombre",
      question: "Parmi $p → ¬¬p$, $¬¬p → p$, $¬¬¬p → ¬p$, $p ∨ ¬p$, $¬(p ∧ ¬p)$ et $(p → q) → (¬q → ¬p)$, combien sont démontrables en logique intuitionniste ?",
      reponse: 4,
      pourquoi: "Sont démontrables : $p → ¬¬p$, $¬¬¬p → ¬p$, $¬(p ∧ ¬p)$ et la contraposition $(p → q) → (¬q → ¬p)$, soit quatre. Ne le sont pas : $¬¬p → p$ et le tiers exclu $p ∨ ¬p$.",
    },
    {
      id: "c15",
      niveau: 2,
      notions: ["refus"],
      type: "deduction",
      intuitionniste: true,
      premisses: ["p ∧ ¬p"],
      conclusion: "q",
      consigne: "L'ex falso quodlibet : de l'absurde, on tire n'importe quoi. Il est accepté en logique intuitionniste.",
      solution: [
        ["p ∧ ¬p", 0, "hyp"],
        ["p", 0, "etE", 1],
        ["¬p", 0, "etE", 1],
        ["⊥", 0, "nonE", 2, 3],
        ["q", 0, "botE", 4],
      ],
    },
    {
      "id": "s1",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "Un classique et un intuitionniste écrivent tous deux ¬p. Quelle est la différence essentielle ?",
      "options": [
        {
          "t": "Pour l'intuitionniste, ¬p abrège p → ⊥ : c'est une réfutation de p, non l'inversion d'une valeur",
          "juste": true,
          "pourquoi": "C'est la définition constructive : une preuve de ¬p transforme toute preuve de p en preuve de l'absurde."
        },
        {
          "t": "Le signe n'a pas la même forme dans les deux logiques",
          "pourquoi": "La forme est la même : c'est précisément ce qui piège."
        },
        {
          "t": "L'intuitionniste refuse que ¬p ait un sens",
          "pourquoi": "Il l'accepte et la définit par p → ⊥."
        },
        {
          "t": "Seul le classique peut démontrer ¬¬p à partir de p",
          "pourquoi": "De p, on obtient ¬¬p dans les deux logiques ; la réciproque est ce qui sépare."
        }
      ]
    },
    {
      "id": "s2",
      "niveau": 2,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Dans « LPO ⇒ WLPO », le signe ⇒ est une implication $→$ du langage formel, qu'on pourrait démontrer ou non comme n'importe quelle formule.",
      "juste": false,
      "pourquoi": "⇒ est un signe du métalangage : il dit qu'on démontre WLPO en ajoutant LPO. L'implication $→$ appartient aux formules."
    },
    {
      id: "ic1",
      niveau: 2,
      notions: ["existence-pure"],
      type: "qcm",
      question: "Qu'est-ce que l'existence « pure » ?",
      options: [
        { t: "Savoir qu'un objet existe sans pouvoir le produire.", juste: true, pourquoi: "Par opposition à l'existence constructive, qui exhibe l'objet." },
        { t: "L'existence d'un objet explicitement construit.", pourquoi: "C'est l'existence constructive." },
        { t: "L'existence d'objets physiques.", pourquoi: "Il s'agit de mathématiques." },
        { t: "L'inexistence prouvée.", pourquoi: "Ce n'est pas l'existence." },
      ],
    },
    {
      id: "ic4",
      niveau: 2,
      notions: ["refuter-inexistence"],
      type: "vraifaux",
      affirmation: "Pour un intuitionniste, la preuve « supposons *P* ; contradiction ; donc non-*P* » est irrecevable.",
      juste: false,
      pourquoi: "Elle est admise : c'est la définition de la négation. Le refus porte sur le passage de ¬¬A à A.",
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["decidable", "tiers-exclu"],
      type: "qcm",
      question: "Pour lequel de ces énoncés le tiers exclu est-il constructivement démontrable, sans hypothèse supplémentaire ?",
      options: [
        { t: "« L'entier n donné est pair »", juste: true, pourquoi: "On calcule le reste de n par 2 : le prédicat est décidable, donc $φ ∨ ¬φ$ se démontre." },
        { t: "« Il existe un entier pair plus grand que 2 qui n'est pas somme de deux nombres premiers »", pourquoi: "C'est la négation de Goldbach : on ne sait pas la décider." },
        { t: "« Tout réel est nul ou non nul »", pourquoi: "C'est le contre-exemple faible de Brouwer : l'accepter reviendrait à résoudre Goldbach." },
        { t: "« La décimale de rang n de π est 7 pour une infinité de n »", pourquoi: "Cet énoncé quantifie sur l'infini et on ne sait pas le décider." },
      ],
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["decidable", "negation"],
      type: "vraifaux",
      affirmation: "Pour toute formule $φ$, la formule $¬φ$ est stable : $¬¬¬φ → ¬φ$ est démontrable en logique intuitionniste, même si $¬φ$ n'est pas décidable.",
      juste: true,
      pourquoi: "Supposons $¬¬¬φ$ et $φ$ : de $φ$ on tire $¬¬φ$ (par ¬I), ce qui contredit $¬¬¬φ$ ; on conclut $¬φ$. Aucune règle classique ne sert. La stabilité n'exige donc pas la décidabilité : $¬p$ est stable sans être décidable.",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["exemples", "tiers-exclu"],
      type: "qcm",
      question: "Dans le contre-exemple faible de Brouwer pour Goldbach, que donnerait une preuve de « le réel a est nul ou non nul » ?",
      options: [
        { t: "La solution de la conjecture de Goldbach : a = 0 ssi elle est vraie, a > 0 ssi elle est fausse", juste: true, pourquoi: "Par construction de la suite, a est nul quand aucun contre-exemple n'existe et strictement positif quand il en existe un. Décider l'alternative revient à trancher Goldbach." },
        { t: "Une preuve que tous les réels sont rationnels", pourquoi: "L'énoncé porte sur la nullité du réel $a$, non sur sa rationalité : il n'en dit rien." },
        { t: "Une contradiction, puisque ce réel n'existe pas", pourquoi: "Le réel est bien défini ; il n'y a pas de contradiction, seulement un problème ouvert." },
        { t: "Rien de précis : l'énoncé est trivialement vrai", pourquoi: "L'énoncé n'est pas trivial : c'est exactement le tiers exclu pour Goldbach." },
      ],
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["bishop", "refus"],
      type: "vraifaux",
      affirmation: "Tout théorème de la logique intuitionniste est aussi un théorème de la logique classique.",
      juste: true,
      pourquoi: "La logique intuitionniste est un sous-système de la classique : on obtient celle-ci en ajoutant la réduction à l'absurde (ou le tiers exclu). En revanche, les mathématiques intuitionnistes de Brouwer, avec leurs principes sur les suites de choix, ne sont pas un fragment des mathématiques classiques.",
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["negation", "tiers-exclu"],
      type: "prouvable-int",
      formule: "¬¬(p ∨ ¬p)",
      consigne: "Cette double négation du tiers exclu est-elle démontrable en logique intuitionniste ? C'est ce qui interdit de réfuter le tiers exclu.",
    },
    {
      id: "c21",
      niveau: 3,
      notions: ["bishop"],
      type: "qcm",
      question: "Qu'est-ce qui distingue le constructivisme de Bishop (1967) de l'intuitionnisme de Brouwer ?",
      options: [
        { t: "Bishop n'ajoute aucun principe propre (suites de choix, continuité) : ses théorèmes sont aussi valides en mathématique classique", juste: true, pourquoi: "Les mathématiques de Bishop sont un fragment de la mathématique classique, que Brouwer dépasse avec des principes qui contredisent la classique." },
        { t: "Bishop accepte le tiers exclu pour tous les énoncés", pourquoi: "Bishop le refuse comme principe général : il rejette le LPO." },
        { t: "Bishop utilise une logique à trois valeurs", pourquoi: "Sa logique est la logique intuitionniste ordinaire." },
        { t: "Bishop travaille uniquement sur des algorithmes", pourquoi: "C'est l'école russe de Markov." },
      ],
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["bishop"],
      type: "qcm",
      question: "Quel est le point commun de Brouwer, de Bishop, de l'école de Markov et de Martin-Löf, d'après ce chapitre ?",
      options: [
        { t: "Leur logique : la logique intuitionniste de Heyting, sans tiers exclu général", juste: true, pourquoi: "Leurs mathématiques diffèrent (suites de choix chez Brouwer, algorithmes chez Markov, types chez Martin-Löf), mais tous refusent le tiers exclu comme loi universelle." },
        { t: "L'usage des suites de choix et du principe de continuité", pourquoi: "C'est propre à Brouwer ; Bishop s'en passe volontairement." },
        { t: "L'acceptation du principe de Markov", pourquoi: "Seule l'école russe l'admet ; Brouwer et Bishop le refusent." },
        { t: "L'adoption du tiers exclu pour tous les énoncés décidables et de lui seul, sans aucune autre restriction", pourquoi: "Le tiers exclu est démontrable pour les énoncés décidables sans être posé comme principe ; ce n'est pas ce qui rassemble ces écoles." },
      ],
    },
    {
      id: "c31",
      niveau: 3,
      notions: ["omniscience", "tiers-exclu"],
      type: "qcm",
      question: "Lequel de ces principes est équivalent à « tout réel est nul ou non nul » ?",
      options: [
        { t: "Le WLPO : ou bien tous les termes d'une suite binaire sont nuls, ou bien il n'est pas vrai que tous le soient", juste: true, pourquoi: "Un réel construit à partir de la suite est nul exactement quand tous les termes le sont ; décider « nul ou non nul » revient à décider cette alternative." },
        { t: "Le LPO : ou bien tous les termes sont nuls, ou bien l'un d'eux vaut 1", pourquoi: "Le LPO est strictement plus fort : il livre un terme égal à 1, alors que le WLPO ne donne qu'une négation." },
        { t: "Le LLPO : si au plus un terme vaut 1, tous les termes pairs ou tous les termes impairs sont nuls", pourquoi: "Le LLPO est plus faible que le WLPO ; il correspond à « x ≤ 0 ou x ≥ 0 »." },
        { t: "Le principe de Markov", pourquoi: "Markov passe de ¬¬∃n(a_n = 1) à ∃n(a_n = 1) : il ne fournit aucune alternative." },
      ],
    },
    {
      "id": "s3",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "qcm",
      "question": "En analyse constructive, quelle est la relation entre « x ≠ y » (au sens ¬(x = y)) et l'écart x # y ?",
      "options": [
        {
          "t": "x # y entraîne x ≠ y, mais la réciproque n'est pas démontrable",
          "juste": true,
          "pourquoi": "Un écart mesurable réfute l'égalité ; savoir que l'égalité est absurde ne fournit pas la différence mesurable."
        },
        {
          "t": "Elles sont équivalentes, comme en logique classique des nombres",
          "pourquoi": "Passer de ¬(x = y) à x # y est un principe non constructif."
        },
        {
          "t": "x ≠ y entraîne x # y, mais la réciproque est fausse",
          "pourquoi": "C'est le sens inverse qui est démontrable."
        },
        {
          "t": "Ce sont deux écritures de la négation classique",
          "pourquoi": "La première est une négation, la seconde une relation positive."
        }
      ]
    },
    {
      "id": "s5",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "La négation forte ∼ de Nelson et la négation ¬ de Heyting sont deux écritures de la même négation constructive.",
      "juste": false,
      "pourquoi": "¬φ dit que φ conduit à l'absurde (une réfutation) ; ∼φ dit que φ est constructivement fausse, ce qui est plus fort. Deux connecteurs distincts, d'où deux signes."
    },
    {
      "id": "s4",
      "niveau": 3,
      "notions": [
        "signes"
      ],
      "type": "vraifaux",
      "affirmation": "Pour un intuitionniste, $¬(p ∧ q) → ¬p ∨ ¬q$ est démontrable parce que, comme en logique classique, la négation échange le vrai et le faux.",
      "juste": false,
      "pourquoi": "La négation n'échange rien : elle réfute. Savoir que la conjonction est absurde ne dit pas quel côté est réfuté, et la formule n'est pas démontrable (seul le sens inverse l'est)."
    },
    {
      id: "ic2",
      niveau: 3,
      notions: ["existence-pure"],
      type: "vraifaux",
      affirmation: "Bishop reproche à la mathématique classique d'avilir le sens des mots en les vidant de contenu calculable.",
      juste: true,
      pourquoi: "Il y voit une exigence de sens ; les classicistes jugent ces restrictions contraignantes.",
    },
    {
      id: "ic3",
      niveau: 3,
      notions: ["refuter-inexistence"],
      type: "qcm",
      question: "Qu'est-ce que Brouwer refuse ?",
      options: [
        { t: "Passer de « il est absurde qu'il n'existe pas de nombre *P* » à « il existe un nombre *P* ».", juste: true, pourquoi: "C'est l'élimination de la double négation : elle ne fournit aucun objet." },
        { t: "Conclure à une négation à partir d'une absurdité.", pourquoi: "La preuve par l'absurde d'une négation reste admise." },
        { t: "Toute démonstration d'existence.", pourquoi: "Il demande qu'elle soit constructive." },
        { t: "Le principe de non-contradiction.", pourquoi: "Il est conservé." },
      ],
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["negation", "bhk"],
      type: "qcm",
      question: "Comment lire, en termes BHK, une preuve de $¬¬p$ ?",
      options: [
        { t: "Une construction qui, à toute réfutation de $p$, associe un absurde : elle montre que $p$ est non réfutable", juste: true, pourquoi: "$¬¬p$ est $(p → ⊥) → ⊥$ ; c'est un énoncé sur les réfutations, pas une preuve de $p$." },
        { t: "Une preuve de $p$", pourquoi: "On passe de $p$ à $¬¬p$, pas l'inverse." },
        { t: "Une preuve de $p ∨ ¬p$", pourquoi: "$¬¬p$ ne donne pas la branche." },
        { t: "Une preuve que $p$ est décidable", pourquoi: "La décidabilité demande $p ∨ ¬p$, non $¬¬p$." },
      ],
    },
    {
      id: "c24",
      niveau: 4,
      notions: ["refus", "negation"],
      type: "prouvable-int",
      formule: "(¬p → q) → (p ∨ q)",
      consigne: "C'est la définition classique de la disjonction par l'implication. Est-elle démontrable en logique intuitionniste ? Sinon, construis un contre-modèle.",
    },
    {
      id: "c25",
      niveau: 4,
      notions: ["refus", "tiers-exclu"],
      type: "prouvable-int",
      formule: "¬(p ∧ q) → (¬p ∨ ¬q)",
      consigne: "Cette loi de De Morgan est-elle démontrable en logique intuitionniste ? Sinon, construis un contre-modèle.",
    },
    {
      id: "c26",
      niveau: 4,
      notions: ["negation", "refus"],
      type: "vraifaux",
      affirmation: "Puisque $¬¬p → p$ n'est pas démontrable, on peut réfuter $¬¬p → p$ en logique intuitionniste, c'est-à-dire démontrer $¬(¬¬p → p)$.",
      juste: false,
      pourquoi: "On ne peut pas la réfuter : $¬¬(¬¬p → p)$ est un théorème, de sorte que $¬(¬¬p → p)$ conduirait à une contradiction. Ne pas pouvoir démontrer n'est pas pouvoir réfuter.",
    },
    {
      id: "c27",
      niveau: 4,
      notions: ["negation", "refus"],
      type: "deduction",
      intuitionniste: true,
      premisses: ["p → q"],
      conclusion: "¬¬p → ¬¬q",
      consigne: "La double négation passe aux conséquences, sans règle classique.",
      solution: [
        ["p → q", 0, "hyp"],
        ["¬¬p", 1, "hyp"],
        ["¬q", 2, "hyp"],
        ["p", 3, "hyp"],
        ["q", 3, "impE", 1, 4],
        ["⊥", 3, "nonE", 5, 3],
        ["¬p", 2, "nonI", { de: 4, a: 6 }],
        ["⊥", 2, "nonE", 7, 2],
        ["¬¬q", 1, "nonI", { de: 3, a: 8 }],
        ["¬¬p → ¬¬q", 0, "impI", { de: 2, a: 9 }],
      ],
    },
    {
      id: "c28",
      niveau: 4,
      notions: ["philosophie", "brouwer"],
      type: "qcm",
      question: "Pour Dummett, quelle théorie du sens justifie la logique intuitionniste ?",
      options: [
        { t: "Une théorie fondée sur l'usage et la capacité à reconnaître des preuves, non sur des conditions de vérité transcendantes", juste: true, pourquoi: "C'est l'anti-réalisme : si le sens est déterminé par ce qu'on peut reconnaître comme preuve, rien ne garantit la bivalence." },
        { t: "Une théorie réaliste où tout énoncé est vrai ou faux indépendamment de nous", pourquoi: "C'est la position qui justifie la logique classique." },
        { t: "Une théorie qui identifie le sens à la référence d'un énoncé", pourquoi: "Cela correspond plutôt à une sémantique classique de la référence." },
        { t: "Une théorie du sens qui supprime toute notion de preuve", pourquoi: "C'est le contraire : la preuve y est la notion centrale." },
      ],
    },
    {
      id: "c32",
      niveau: 4,
      notions: ["omniscience", "bishop"],
      type: "vraifaux",
      affirmation: "On a LPO ⇒ WLPO ⇒ LLPO, mais aucune de ces implications ne se renverse constructivement.",
      juste: true,
      pourquoi: "Le LPO donne l'alternative avec témoin, qui entraîne l'alternative avec simple négation (WLPO), qui entraîne à son tour le LLPO. Les réciproques ne se démontrent pas : ce sont trois principes distincts.",
    },
    {
      id: "c29",
      niveau: 5,
      notions: ["negation", "tiers-exclu", "refus"],
      type: "deduction",
      intuitionniste: true,
      premisses: [],
      conclusion: "¬¬(¬¬p → p)",
      consigne: "On ne peut pas démontrer $¬¬p → p$, mais on ne peut jamais la réfuter : démontre sa double négation sans règle classique.",
      indice: "Suppose $¬(¬¬p → p)$. Montre d'abord $¬p$ (en supposant $p$, tu obtiens $¬¬p → p$ par →I), puis dérive ⊥ avec $¬¬p$ supposée.",
      solution: [
        ["¬(¬¬p → p)", 1, "hyp"],
        ["¬¬p", 2, "hyp"],
        ["p", 3, "hyp"],
        ["¬¬p", 4, "hyp"],
        ["p", 4, "reit", 3],
        ["¬¬p → p", 3, "impI", { de: 4, a: 5 }],
        ["⊥", 3, "nonE", 6, 1],
        ["¬p", 2, "nonI", { de: 3, a: 7 }],
        ["⊥", 2, "nonE", 8, 2],
        ["p", 2, "botE", 9],
        ["¬¬p → p", 1, "impI", { de: 2, a: 10 }],
        ["⊥", 1, "nonE", 11, 1],
        ["¬¬(¬¬p → p)", 0, "nonI", { de: 1, a: 12 }],
      ],
    },
    {
      id: "c30",
      niveau: 5,
      notions: ["bishop", "tiers-exclu", "exemples"],
      type: "qcm",
      question: "Pourquoi l'acceptation du LPO (principe limité d'omniscience) est-elle refusée par Bishop ?",
      options: [
        { t: "Elle permettrait de décider tout énoncé de la forme « tous les termes de cette suite sont nuls », et donc de résoudre mécaniquement des problèmes ouverts comme Goldbach", juste: true, pourquoi: "Pour toute suite de 0 et de 1, le LPO affirme « tous nuls ou un terme vaut 1 » ; appliqué à la suite associée à Goldbach, il trancherait la conjecture." },
        { t: "Elle est contradictoire avec l'arithmétique des entiers", pourquoi: "Elle est consistante avec l'arithmétique ; c'est son caractère non constructif qui la fait refuser." },
        { t: "Elle n'est pas un cas particulier du tiers exclu", pourquoi: "Elle l'est : c'est le tiers exclu restreint aux énoncés « ∀n(a_n = 0) »." },
        { t: "Elle est démontrée par l'intuitionnisme de Brouwer", pourquoi: "Brouwer la rejette, et ses principes sur les suites de choix la réfutent." },
      ],
    },
  ],
};
