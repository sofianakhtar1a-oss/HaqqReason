import type { Chapitre } from "../types";

export const tarski: Chapitre = {
  id: "tarski",
  titre: "Tarski et la hiérarchie des langages",
  resume: "La convention T, la définition récursive de la vérité, l'indéfinissabilité de la vérité dans un langage assez riche (Tarski, 1933), objet et métalangage, la hiérarchie et ses limites.",
  notions: [
    { id: "projet", nom: "Le projet de Tarski : adéquation matérielle et correction formelle" },
    { id: "convT", nom: "La convention T et les phrases-T" },
    { id: "usage", nom: "Usage et mention dans les phrases-T" },
    { id: "recursif", nom: "Définir la vérité par récurrence (langages formalisés)" },
    { id: "indefinissable", nom: "Le théorème d'indéfinissabilité" },
    { id: "objet-meta", nom: "Langage-objet et métalangage" },
    { id: "hierarchie", nom: "La hiérarchie des langages L₀, L₁, L₂…" },
    { id: "cloture", nom: "Clôture sémantique et langues naturelles" },
    { id: "menteur-niveaux", nom: "Le Menteur et le Menteur renforcé dans la hiérarchie" },
    { id: "critiques", nom: "Critiques et usages : Kripke, contexte, déflationnisme, Davidson" },
    { id: "troisieme-valeur", nom: "La hiérarchie n'introduit pas de troisième valeur" },
    {
      "id": "signes-verite",
      "nom": "Les signes de la vérité : ⌜φ⌝, V, T, λ et le biconditionnel de la phrase-T"
    },
  ],
  sections: [
    {
      id: "projet",
      titre: "Le projet : définir la vérité sans paradoxe",
      blocs: [
        {
          b: "histoire",
          titre: "Tarski, 1933",
          t: "Alfred Tarski (1901-1983) publie en polonais, en 1933, *Le concept de vérité dans les langages des sciences déductives*, traduit en allemand en 1935 (*Der Wahrheitsbegriff in den formalisierten Sprachen*) puis en anglais en 1956. Tarski en donne un exposé informel dans « Grundlegung der wissenschaftlichen Semantik » (1936, d'après une communication faite à Paris en 1935), et le reprend en 1944 dans « The Semantic Conception of Truth ». Son but : donner une définition **rigoureuse** de « phrase vraie » pour des langages formalisés, qui capte l'idée aristotélicienne (dire de ce qui est qu'il est) sans retomber dans le Menteur. Le résultat est double : une définition réussie pour une classe de langages, et un théorème qui montre qu'elle ne peut pas s'étendre aux langages qui contiennent leur propre vérité.",
        },
        {
          b: "p",
          t: "Pourquoi une définition formelle ? Dans les sciences déductives, la vérité est une notion qu'on emploie sans la définir ; le Menteur montre que l'usage naïf est dangereux. Tarski impose deux exigences à toute définition acceptable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Adéquation matérielle", t: "La définition doit capter le **contenu** de l'idée de vérité : elle doit impliquer, pour chaque phrase du langage, l'équivalence qui dit que la phrase est vraie quand les choses sont comme elle le dit. C'est la convention T." },
            { titre: "Correction formelle", t: "La définition doit être faite **sans cercle**, avec des notions déjà claires (logique, théorie des ensembles, syntaxe du langage) dans un langage bien défini, sans introduire « vrai » comme notion primitive." },
          ],
        },
      ],
    },
    {
      id: "convT",
      titre: "La convention T",
      blocs: [
        {
          b: "def",
          titre: "convention T",
          t: [
            "Soit $L$ un langage (le **langage-objet**) et $M$ un langage dans lequel on parle de $L$ (le **métalangage**). Une définition de « phrase vraie de $L$ » est **matériellement adéquate** si elle implique, pour chaque phrase $φ$ de $L$, la **phrase-T** : « $φ$ » est vraie si et seulement si $φ$.",
            "À gauche figure un **nom** de la phrase (une citation, ou une description structurale) ; à droite figure sa **traduction** dans le métalangage. Si le métalangage contient $L$, la traduction est la phrase elle-même.",
          ],
        },
        {
          b: "ex",
          titre: "exemples canoniques",
          t: [
            "« La neige est blanche » est vraie si et seulement si la neige est blanche : c'est l'exemple de Tarski, dans le cas où le métalangage contient le langage-objet.",
            "Avec le français pour langage-objet et l'anglais pour métalangage : « La neige est blanche » est vraie si et seulement si *snow is white*. La phrase-T donne alors une **traduction**, elle est informative.",
          ],
        },
        {
          b: "piege",
          titre: "usage et mention : « P » n'est pas P",
          t: "À gauche, la phrase est **mentionnée** (entre guillemets : on parle d'elle, c'est un nom). À droite, elle est **utilisée** (on l'asserte). La neige est blanche ; « la neige est blanche » est une suite de lettres. La phrase-T n'est donc pas la tautologie $p ↔ p$ : ce qui est difficile n'est pas une instance, mais de donner **une seule définition** dont toutes les instances sont conséquences, pour un langage qui a une infinité de phrases.",
        },
        {
          b: "p",
          t: "La convention T n'est pas une définition de la vérité, c'est un **critère** d'adéquation : tout prédicat qui vérifie la phrase-T pour toutes les phrases a la même extension que la vérité. Elle ne dit pas ce qu'est la vérité (correspondance, cohérence, utilité). Tarski la présente comme neutre sur cette question, bien qu'il la juge fidèle à la conception aristotélicienne.",
        },
        {
          b: "rem",
          t: "Quand le prédicat de vérité apparaît **dans le langage même** et qu'on admet toutes les phrases-T, le Menteur surgit. Soit $λ$ la phrase qui dit « $λ$ n'est pas vraie », $t$ la lettre pour « $λ$ est vraie » et $l$ celle pour « $λ$ ». Alors $l ↔ ¬t$ par construction, et $t ↔ l$ par la phrase-T : on en tire l'absurde, par la preuve vue dans le chapitre « Le Menteur et ses variantes ».",
        },
        {
          b: "p",
          t: "Ce n'est pas la convention T qui est en cause, mais son **application sans limite**. Pour un langage qui ne contient pas son propre prédicat de vérité, toutes les phrases-T sont cohérentes. Le problème apparaît à l'instant où « vrai » peut s'appliquer aux phrases qui l'emploient.",
        },
      ],
    },
    {
      id: "recursif",
      titre: "Définir la vérité par récurrence",
      blocs: [
        {
          b: "p",
          t: "Pour un langage assez simple, on peut **définir** la vérité à partir de la structure des phrases : c'est ce que fait la sémantique usuelle. Dans le langage propositionnel, la vérité d'une formule relative à une valuation se définit par récurrence sur sa construction.",
        },
        {
          b: "def",
          titre: "vérité par récurrence (cas propositionnel)",
          t: [
            "Fixons une valuation $v$ des lettres. Une formule est **vraie** (sous $v$) selon les clauses :",
            "– une lettre $p$ est vraie si et seulement si *v(p)* = V ;",
            "– $¬φ$ est vraie si et seulement si $φ$ n'est pas vraie ;",
            "– $φ ∧ ψ$ est vraie si et seulement si $φ$ est vraie et $ψ$ est vraie ;",
            "– $φ ∨ ψ$ est vraie si et seulement si $φ$ est vraie ou $ψ$ est vraie ;",
            "– $φ → ψ$ est vraie si et seulement si $φ$ n'est pas vraie ou $ψ$ est vraie.",
          ],
        },
        {
          b: "evaluateur",
          f: "p ∧ ¬q",
          l: "prop",
        },
        {
          b: "p",
          t: "Cette définition est correcte : elle n'emploie « vrai » que dans le métalangage, et elle porte sur le langage-objet. Elle est adéquate : elle implique par induction toutes les phrases-T du langage propositionnel. Pour le premier ordre, il faut **la satisfaction** : on définit « la suite $s$ d'objets satisfait la formule $φ$ » par récurrence sur $φ$, puis « $φ$ est vraie » si toute suite la satisfait (pour une formule close). C'est la construction du chapitre « Structures et vérité » de la logique « Logique des prédicats » : elle est la contribution technique de Tarski.",
        },
        {
          b: "rem",
          t: "La définition est donnée **dans un métalangage** : la clause pour $¬$ dit « n'est pas vraie », le prédicat de vérité du langage-objet est un prédicat du métalangage. C'est précisément ce que le théorème suivant rend nécessaire.",
        },
      ],
    },
    {
      id: "indefinissable",
      titre: "Le théorème d'indéfinissabilité",
      blocs: [
        {
          "b": "def",
          "titre": "⌜φ⌝ : le nom d'une phrase, et le prédicat V",
          "t": [
            "Pour parler **d'une phrase** dans le langage formel, on lui donne un **nom**. En français, on met des guillemets (« la neige est blanche »). En arithmétique, on emploie le **code de Gödel** de la phrase, un nombre, et son numéral. Ce nom s'écrit **⌜φ⌝** (coins de Quine ; on trouve aussi ⌈φ⌉ ou #φ). Ainsi *V(⌜φ⌝)* se lit « la phrase φ est vraie » : $V$ s'applique au *nom*, pas à la phrase.",
            "À ne pas confondre : $φ$ (la phrase **utilisée**, qu'on asserte) et ⌜φ⌝ (la phrase **mentionnée**, dont on parle). La phrase-T *V(⌜φ⌝) ↔ φ* relie les deux par le biconditionnel : c'est l'équivalence de la convention T, qui n'est ni une égalité entre un nom et une phrase, ni une tautologie.",
            "Le prédicat de vérité se note V (Vrai) chez Tarski dans ce chapitre, T au chapitre « Kripke et la vérité partielle » (et Tr ou True dans beaucoup de textes) : c'est le même rôle, dans des théories différentes. Enfin $λ$ est ici le **nom de la phrase du Menteur** ; il n'a rien à voir avec le λ de l'abstraction du λ-calcul, au chapitre « Preuves et programmes » de la logique intuitionniste."
          ]
        },
        {
          b: "thm",
          nom: "Indéfinissabilité de la vérité (Tarski, 1933)",
          t: "Soit $T$ une théorie cohérente, dans le langage de l'arithmétique, qui contient l'arithmétique de Robinson $Q$. Il n'existe aucune formule *V(x)* telle que, pour toute phrase $φ$, la phrase-T *V(⌜φ⌝) ↔ φ* soit démontrable dans $T$. Version sémantique : aucune formule arithmétique ne définit la vérité dans ℕ.",
          preuve: "On applique le lemme diagonal à *¬V(x)* : on obtient une phrase $λ$ équivalente à *¬V(⌜λ⌝)*, donc, avec la phrase-T de $λ$, équivalente à sa propre négation. Les deux énoncés, avec leurs preuves complètes, sont dans le chapitre « Codage de Gödel et diagonalisation » de la logique « Métathéorie » ; on ne les refait pas ici.",
        },
        {
          b: "p",
          t: "Il faut bien lire l'énoncé. Le théorème ne dit pas que la vérité est indéfinissable **tout court**. Il dit qu'**une théorie assez riche ne peut pas définir sa propre vérité**. La vérité d'un langage $L$ est définissable dans un langage **plus riche** : l'arithmétique du second ordre, ou la théorie des ensembles, pour l'arithmétique du premier ordre. La preuve donne donc, du même coup, la naissance de la hiérarchie.",
        },
        {
          b: "retenir",
          t: [
            "La vérité d'un langage n'est pas définissable dans ce langage (si la théorie est assez riche pour coder sa syntaxe, et cohérente).",
            "Elle est définissable dans un métalangage plus riche.",
            "La preuve est une diagonalisation, la même que pour Gödel avec « démontrable » à la place de « vrai ».",
          ],
        },
      ],
    },
    {
      id: "hierarchie",
      titre: "La hiérarchie des langages",
      blocs: [
        {
          b: "def",
          titre: "langage-objet et métalangage",
          t: "Le **langage-objet** est celui dont on parle ; le **métalangage** est celui dans lequel on parle. Un même texte peut contenir les deux : un manuel de logique est écrit en français (métalangage) et étudie des formules (langage-objet). Voir le chapitre « Langage et métalangage » de la logique « Métathéorie ».",
        },
        {
          b: "def",
          titre: "la hiérarchie de Tarski",
          t: [
            "Partons d'un langage $L₀$ sans prédicat de vérité. Le langage $L₁$ est $L₀$ plus un prédicat $V₀$ qui exprime la vérité de $L₀$. Le langage $L₂$ ajoute $V₁$, vérité de $L₁$, et ainsi de suite.",
            "Le prédicat $Vₙ$ ne s'applique qu'aux phrases de $Lₙ$ ; il appartient à *Lₙ₊₁*. La vérité de $Lₙ$ est définissable dans *Lₙ₊₁*, jamais dans $Lₙ$.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L₀", t: "Langage sans vérité : « la neige est blanche », « 2 + 2 = 4 »." },
            { titre: "L₁", t: "Parle de la vérité de $L₀$ : « « la neige est blanche » est vraie₀ »." },
            { titre: "L₂", t: "Parle de la vérité de $L₁$ : « « « la neige est blanche » est vraie₀ » est vraie₁ »." },
            { titre: "…", t: "On peut prolonger sans fin, et même au-delà de l'infini dénombrable par des ordinaux." },
          ],
        },
        {
          b: "h",
          t: "Le Menteur dans la hiérarchie",
        },
        {
          b: "p",
          t: "La phrase « cette phrase n'est pas vraie₀ » est une phrase de $L₁$ (elle emploie $V₀$), pas de $L₀$. Or $V₀$ ne s'applique qu'aux phrases de $L₀$ : la phrase n'est pas dans son extension, donc elle **n'est pas vraie₀**, ce qu'elle dit. Elle est donc vraie, mais **vraie₁**, non vraie₀. Il n'y a pas de paradoxe, parce que la vérité de la phrase est dans un niveau supérieur au niveau où elle dit sa propre non-vérité. Une phrase de $L₁$ qui dirait d'elle-même qu'elle n'est pas vraie₁ ne serait pas une phrase de $L₁$ : elle appartiendrait à $L₂$, puisqu'elle emploie $V₁$.",
        },
        {
          b: "p",
          t: "Même traitement pour le Menteur renforcé et le cycle de Jourdain : toute phrase du cycle devrait porter sur la vérité de l'autre, donc être d'un niveau strictement supérieur ; deux phrases ne peuvent pas être chacune d'un niveau supérieur à l'autre. Le cycle n'est pas une paire de phrases bien formées.",
        },
        {
          b: "rem",
          titre: "pas de troisième valeur",
          t: "La hiérarchie évite le Menteur en interdisant à un langage de contenir son propre prédicat de vérité : un métalangage prend un langage-objet pour objet, et une proposition qui mêle les niveaux est dite « incorrecte » ou « paradoxale ». Une lecture critique (celle de Panis, d'après Engel, *La norme du vrai*) lui reproche d'introduire ainsi une troisième valeur, « incorrect », incompatible avec la bivalence de la déduction. C'est inexact chez Tarski : la phrase qui mêle les niveaux n'est pas une phrase du langage-objet ; elle n'y existe pas, elle n'a donc ni la valeur vrai, ni la valeur faux, ni une troisième. Les logiques à trois valeurs (Kleene), à lacunes (Kripke) ou paraconsistantes (Priest) sont d'autres traitements, qui gardent la phrase dans le langage : voir le chapitre « Kripke et la vérité partielle » et les logiques « Logiques à plusieurs valeurs » et « Logiques paraconsistantes ».",
        },
        {
          b: "piege",
          titre: "il n'y a pas « un » prédicat « vrai »",
          t: "Dans la hiérarchie, « vrai » est une **infinité** de prédicats : $V₀$, $V₁$, $V₂$… Le français n'en a qu'un. Tarski en tire que le mot « vrai » de la langue naturelle est ambigu, ou plutôt que la langue naturelle ne se prête pas à une définition rigoureuse de la vérité.",
        },
        {
          b: "rem",
          titre: "clôture sémantique",
          t: "Tarski appelle **sémantiquement close** une langue qui contient ses propres noms de phrases et son propre prédicat de vérité. Il montre que, dans une telle langue gouvernée par la logique classique et la convention T, on obtient une contradiction. Il en conclut que les langues naturelles, qui sont sémantiquement closes, sont incohérentes ou ne peuvent pas être soumises à une définition formelle de la vérité ; il limite donc sa théorie aux langages formalisés. Beaucoup de ses successeurs ont refusé cette conclusion.",
        },
      ],
    },
    {
      id: "critiques",
      titre: "Critiques et héritages",
      blocs: [
        {
          b: "p",
          t: "La solution de Tarski est remarquable pour les langages formalisés, mais elle laisse des questions : peut-elle s'appliquer à la langue ordinaire ? La réponse est généralement négative.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le niveau est inconnu d'avance", t: "Kripke (1975) montre qu'une phrase ordinaire comme « la plupart des assertions de Nixon sur Watergate sont fausses » (dite par Jones) est vraie ou fausse selon des faits que nous ne connaissons pas : rien ne permet d'attribuer un niveau à la phrase à l'avance. Si deux personnes parlent l'une de l'autre, il faudrait que chaque phrase soit d'un niveau supérieur à l'autre." },
            { titre: "Trop restrictif", t: "La hiérarchie interdit des phrases vraies et innocentes, comme « tout ce que je dis est vrai ou faux » ou « toute phrase est vraie ou fausse », qui portent sur toutes les phrases, y compris elles-mêmes (c'est, en substance, l'objection que Dashtakī adresse à Dawānī : voir le chapitre « Les solutions arabes et médiévales »)." },
            { titre: "La vengeance", t: "La notion de « niveau » se dit dans un métalangage : peut-on dire « cette phrase n'est vraie à aucun niveau » ? La phrase « cette phrase n'est vraie dans aucun niveau de la hiérarchie » est vraie, mais d'un niveau qui n'existe pas." },
            { titre: "Les approches contextuelles", t: "Burge (1979), Parsons, Glanzberg : le niveau n'est pas dans le langage, mais fixé par le contexte d'emploi. Ce sont des variantes de la hiérarchie qui répondent à l'objection du niveau inconnu." },
          ],
        },
        {
          b: "rem",
          titre: "déflationnisme et sémantique des conditions de vérité",
          t: "Deux héritages de la convention T. Les **déflationnistes** (Ramsey, Quine, Horwich) soutiennent que la vérité n'a pas de nature profonde : le schéma-T épuise ce qu'on peut dire de la vérité. Et Davidson (1967) propose de donner le **sens** d'une phrase par la phrase-T qui lui correspond (la théorie de la signification comme théorie de la vérité). Les deux projets sont distincts de celui de Tarski, qui ne voulait ni la nature de la vérité, ni une théorie de la signification.",
        },
        {
          b: "retenir",
          t: [
            "Convention T : « $φ$ » est vraie si et seulement si $φ$ (mention à gauche, usage à droite) ; c'est un critère d'adéquation.",
            "Pour les langages formalisés, la vérité se définit par récurrence dans un métalangage.",
            "Théorème : un langage assez riche ne définit pas sa propre vérité ; d'où la hiérarchie $L₀, L₁, L₂…$",
            "La hiérarchie évite le Menteur mais interdit des phrases ordinaires ; les théories de Kripke et les approches contextuelles cherchent à faire mieux.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "k01", niveau: 1, notions: ["convT"], type: "qcm",
      question: "Quelle est la phrase-T de Tarski pour la phrase « la neige est blanche » ?",
      options: [
        { t: "« La neige est blanche » est vraie si et seulement si la neige est blanche.", juste: true, pourquoi: "Mention à gauche, usage à droite : c'est la convention T." },
        { t: "La neige est blanche si et seulement si la neige est blanche.", pourquoi: "Elle n'a plus de mention : c'est la tautologie triviale." },
        { t: "« La neige est blanche » est vraie si et seulement si « la neige est blanche » est vraie.", pourquoi: "Même mention des deux côtés : trivial, et circulaire." },
        { t: "La neige est blanche parce que « la neige est blanche » est vraie.", pourquoi: "C'est un énoncé causal, non l'équivalence demandée." },
      ],
    },
    {
      id: "k02", niveau: 1, notions: ["usage"], type: "vraifaux",
      affirmation: "Dans la phrase-T, la phrase figure entre guillemets à gauche (mention) et sans guillemets à droite (usage).",
      juste: true,
      pourquoi: "Vrai : à gauche on parle de la phrase, à droite on l'utilise pour dire quelque chose du monde.",
    },
    {
      id: "k03", niveau: 1, notions: ["projet"], type: "qcm",
      question: "Quelles sont les deux exigences de Tarski pour une définition de la vérité ?",
      options: [
        { t: "L'adéquation matérielle (convention T) et la correction formelle (pas de cercle).", juste: true, pourquoi: "C'est le cadre de son article de 1933." },
        { t: "La simplicité et la brièveté.", pourquoi: "Non : la définition de Tarski est longue." },
        { t: "La complétude et la décidabilité.", pourquoi: "Ce sont des propriétés des systèmes déductifs." },
        { t: "La beauté et la clarté.", pourquoi: "Non." },
      ],
    },
    {
      id: "k04", niveau: 1, notions: ["objet-meta"], type: "qcm",
      question: "Dans « « Il pleut » est une phrase française de deux mots », quel est le langage-objet ?",
      options: [
        { t: "Le français de la phrase « il pleut ».", juste: true, pourquoi: "C'est le langage dont on parle ; le métalangage est celui de l'énoncé qui en parle." },
        { t: "Le latin.", pourquoi: "Aucun latin ici." },
        { t: "L'arithmétique.", pourquoi: "Aucun rapport." },
        { t: "Il n'y en a pas.", pourquoi: "Il y en a un : la phrase citée." },
      ],
    },
    {
      id: "k05", niveau: 1, notions: ["recursif"], type: "evaluer",
      formule: "p ∧ ¬q", valuation: { p: true, q: false },
      consigne: "Avec la définition récursive de la vérité, la formule $p ∧ ¬q$ est-elle vraie quand $p$ est vraie et $q$ fausse ?",
    },
    {
      id: "k06", niveau: 2, notions: ["recursif"], type: "evaluer",
      formule: "¬(p ∨ q) → r", valuation: { p: false, q: false, r: false },
      consigne: "Calcule la vérité de $¬(p ∨ q) → r$ en appliquant les clauses de la définition de Tarski.",
    },
    {
      id: "k07", niveau: 2, notions: ["recursif"], type: "qcm",
      question: "Quelle clause de la définition récursive est correcte ?",
      options: [
        { t: "$φ ∧ ψ$ est vraie si et seulement si $φ$ est vraie et $ψ$ est vraie.", juste: true, pourquoi: "C'est la clause de la conjonction." },
        { t: "$φ ∧ ψ$ est vraie si et seulement si $φ$ est vraie ou $ψ$ est vraie.", pourquoi: "C'est la clause de la disjonction." },
        { t: "$¬φ$ est vraie si et seulement si $φ$ est vraie.", pourquoi: "Elle est à l'envers." },
        { t: "$φ → ψ$ est vraie si et seulement si $φ$ est vraie et $ψ$ est vraie.", pourquoi: "Elle confond implication et conjonction." },
      ],
    },
    {
      id: "k08", niveau: 2, notions: ["convT", "indefinissable"], type: "deduction",
      premisses: ["l ↔ ¬t", "t ↔ l"], conclusion: "q",
      solution: [
        ["l ↔ ¬t", 0, "hyp"],
        ["t ↔ l", 0, "hyp"],
        ["t", 1, "hyp"],
        ["l", 1, "eqE", 2, 3],
        ["¬t", 1, "eqE", 1, 4],
        ["⊥", 1, "nonE", 3, 5],
        ["¬t", 0, "nonI", { de: 3, a: 6 }],
        ["l", 0, "eqE", 1, 7],
        ["t", 0, "eqE", 2, 8],
        ["⊥", 0, "nonE", 9, 7],
        ["q", 0, "botE", 10],
      ],
      consigne: "Le Menteur ($l$ équivaut à $¬t$) et sa phrase-T ($t$ équivaut à $l$) : démontre qu'on en tire n'importe quelle phrase $q$ (une théorie de la vérité naïve est triviale).",
    },
    {
      id: "k09", niveau: 2, notions: ["convT", "menteur-niveaux"], type: "statut",
      formule: "(l ↔ ¬t) ∧ (t ↔ l)",
      consigne: "Quel est le statut de la conjonction de la définition du Menteur et de sa phrase-T ?",
    },
    {
      id: "k10", niveau: 2, notions: ["indefinissable"], type: "vraifaux",
      affirmation: "Le théorème de Tarski dit que la vérité n'est définissable dans aucun langage.",
      juste: false,
      pourquoi: "Faux. Il dit qu'un langage assez riche ne définit pas **sa propre** vérité. La vérité d'un langage est définissable dans un langage plus riche (second ordre, théorie des ensembles).",
    },
    {
      id: "k11", niveau: 2, notions: ["indefinissable"], type: "qcm",
      question: "Quelle hypothèse sur $L$ est nécessaire pour le théorème d'indéfinissabilité ?",
      options: [
        { t: "Qu'il puisse coder sa propre syntaxe (assez d'arithmétique) et soit cohérent.", juste: true, pourquoi: "Cela donne le lemme diagonal." },
        { t: "Qu'il soit fini.", pourquoi: "Aucun langage utile ne l'est." },
        { t: "Qu'il soit propositionnel.", pourquoi: "Il faut de quoi coder les phrases." },
        { t: "Qu'il soit décidable.", pourquoi: "Ce n'est pas nécessaire." },
      ],
    },
    {
      id: "k12", niveau: 2, notions: ["hierarchie"], type: "nombre",
      question: "Dans la hiérarchie $L₀, L₁, L₂, …$ de Tarski, le prédicat $V₂$ (vérité de $L₂$) appartient à $L_k$ : quel est $k$ ?",
      reponse: 3,
      pourquoi: "Le prédicat $Vₙ$ qui définit la vérité de $Lₙ$ appartient à *Lₙ₊₁* : $V₂$ appartient donc à $L₃$.",
    },
    {
      id: "k13", niveau: 2, notions: ["hierarchie", "objet-meta"], type: "qcm",
      question: "Où se définit la vérité de $L₁$ ?",
      options: [
        { t: "Dans $L₂$.", juste: true, pourquoi: "La vérité de $Lₙ$ se définit dans *Lₙ₊₁*." },
        { t: "Dans $L₁$.", pourquoi: "C'est exactement ce que le théorème interdit." },
        { t: "Dans $L₀$.", pourquoi: "Plus pauvre : elle ne peut pas parler de $L₁$." },
        { t: "Nulle part.", pourquoi: "Elle est définissable dans le niveau suivant." },
      ],
    },
    {
      "id": "sv1",
      "niveau": 2,
      "notions": [
        "signes-verite"
      ],
      "type": "qcm",
      "question": "Dans la phrase-T V(⌜φ⌝) ↔ φ, que désigne ⌜φ⌝ ?",
      "options": [
        {
          "t": "Un nom de la phrase φ (par exemple son code de Gödel)",
          "juste": true,
          "pourquoi": "V s'applique à des noms de phrases ; ⌜φ⌝ est le nom, φ la phrase elle-même, utilisée à droite du biconditionnel."
        },
        {
          "t": "La phrase φ elle-même, dont on affirme la vérité",
          "pourquoi": "C'est φ à droite du ↔, utilisée."
        },
        {
          "t": "La négation de φ",
          "pourquoi": "Les coins ne sont pas une négation."
        },
        {
          "t": "La valeur de vérité de φ",
          "pourquoi": "V est un prédicat ; ⌜φ⌝ est un nom, pas une valeur."
        }
      ]
    },
    {
      id: "k14", niveau: 3, notions: ["menteur-niveaux"], type: "qcm",
      question: "Dans la hiérarchie, la phrase « cette phrase n'est pas vraie₀ » est...",
      options: [
        { t: "Une phrase de $L₁$, vraie₁, non vraie₀ : il n'y a pas de paradoxe.", juste: true, pourquoi: "Elle n'est pas dans $L₀$, donc pas dans l'extension de $V₀$ : ce qu'elle dit est le cas." },
        { t: "Une phrase de $L₀$ paradoxale.", pourquoi: "Elle emploie $V₀$, donc elle n'est pas dans $L₀$." },
        { t: "Une phrase à la fois vraie₀ et fausse₀.", pourquoi: "Elle n'est ni l'une ni l'autre au niveau 0." },
        { t: "Une phrase sans sens.", pourquoi: "Elle est bien formée dans $L₁$." },
      ],
    },
    {
      id: "k15", niveau: 3, notions: ["menteur-niveaux"], type: "vraifaux",
      affirmation: "Dans la hiérarchie, le cycle de Jourdain ne pose pas de problème, car les deux phrases ne peuvent pas être chacune d'un niveau supérieur à l'autre.",
      juste: true,
      pourquoi: "Vrai : chaque phrase parle de la vérité de l'autre, il lui faut donc un niveau strictement supérieur ; c'est impossible pour les deux à la fois. Le cycle n'est pas bien formé.",
    },
    {
      id: "k16", niveau: 3, notions: ["cloture"], type: "qcm",
      question: "Qu'est-ce qu'un langage sémantiquement clos ?",
      options: [
        { t: "Un langage qui contient les noms de ses propres phrases et son propre prédicat de vérité.", juste: true, pourquoi: "Tarski montre qu'avec la logique classique et la convention T, un tel langage est incohérent." },
        { t: "Un langage qui n'a pas de verbes.", pourquoi: "Aucun rapport." },
        { t: "Un langage fini.", pourquoi: "La clôture n'est pas une question de taille." },
        { t: "Un langage sans négation.", pourquoi: "Ce n'est pas la définition." },
      ],
    },
    {
      id: "k17", niveau: 3, notions: ["cloture", "critiques"], type: "vraifaux",
      affirmation: "Tarski concluait que sa définition pouvait s'appliquer sans modification à la langue naturelle.",
      juste: false,
      pourquoi: "Faux. Il jugeait les langues naturelles sémantiquement closes, donc inaptes à une définition rigoureuse de la vérité ; il limitait sa théorie aux langages formalisés.",
    },
    {
      id: "k18", niveau: 3, notions: ["critiques"], type: "qcm",
      question: "Quelle objection de Kripke vise la hiérarchie de Tarski ?",
      options: [
        { t: "Le niveau d'une phrase ordinaire dépend de faits empiriques, donc on ne peut pas l'attribuer à l'avance.", juste: true, pourquoi: "Son exemple : Jones dit « la plupart des assertions de Nixon sur Watergate sont fausses » ; la valeur de cette phrase dépend des assertions de Nixon, et celles-ci peuvent à leur tour parler de ce que dit Jones." },
        { t: "La hiérarchie est contradictoire.", pourquoi: "Elle est cohérente." },
        { t: "La hiérarchie n'a pas de niveau 0.", pourquoi: "Elle en a un." },
        { t: "La convention T est fausse.", pourquoi: "Kripke ne la rejette pas." },
      ],
    },
    {
      id: "k19", niveau: 3, notions: ["convT", "usage"], type: "vraifaux",
      affirmation: "La phrase-T « « 2 + 2 = 4 » est vraie si et seulement si 2 + 2 = 4 » est une tautologie logique.",
      juste: false,
      pourquoi: "Faux. À gauche on parle d'une suite de signes, à droite on dit quelque chose des nombres. L'équivalence tient parce que la définition de la vérité est adéquate, non parce qu'elle est triviale.",
    },
    {
      id: "k20", niveau: 3, notions: ["convT", "projet"], type: "qcm",
      question: "Pourquoi la convention T n'est-elle pas une définition de la vérité ?",
      options: [
        { t: "Elle donne un critère d'adéquation (les phrases-T doivent suivre de toute définition correcte) mais ne dit pas ce qu'est la vérité.", juste: true, pourquoi: "Elle fixe l'extension de la vérité, mais ne dit pas ce qu'est la vérité ; une définition correcte doit en plus la construire sans cercle (par exemple par récurrence)." },
        { t: "Elle est fausse.", pourquoi: "Elle est correcte pour les langages sans vérité." },
        { t: "Elle ne s'applique qu'aux nombres.", pourquoi: "Elle s'applique à toute phrase du langage-objet." },
        { t: "Elle est trop longue.", pourquoi: "Elle est courte." },
      ],
    },
    {
      "id": "sv2",
      "niveau": 3,
      "notions": [
        "signes-verite"
      ],
      "type": "vraifaux",
      "affirmation": "V(φ) et V(⌜φ⌝) sont deux écritures équivalentes de « φ est vraie » : on peut omettre les coins.",
      "juste": false,
      "pourquoi": "V est un prédicat qui s'applique à des objets (les noms de phrases). V(φ) appliquerait V à la phrase elle-même, comme si elle était un objet : c'est la confusion entre usage et mention. Les coins forment le nom."
    },
    {
      id: "k29", niveau: 3, notions: ["troisieme-valeur"], type: "vraifaux",
      affirmation: "Dans la hiérarchie de Tarski, une phrase qui mêle les niveaux reçoit une troisième valeur de vérité, « incorrecte ».",
      juste: false,
      pourquoi: "Faux : elle n'est pas une phrase du langage-objet, donc elle n'y a aucune valeur, même une troisième. La hiérarchie reste bivalente à chaque niveau ; ce sont d'autres théories (Kleene, Kripke, Priest) qui gardent la phrase et changent les valeurs.",
    },
    {
      id: "k30", niveau: 3, notions: ["troisieme-valeur"], type: "qcm",
      question: "Laquelle de ces approches garde le Menteur dans le langage en lui donnant un statut particulier, au lieu de l'exclure comme phrase mal formée ?",
      options: [
        { t: "Les trous de vérité de Kripke : le Menteur n'est ni vrai ni faux.", juste: true, pourquoi: "La phrase appartient au langage ; c'est la sémantique qui est partielle." },
        { t: "La hiérarchie de Tarski.", pourquoi: "Elle exclut la phrase du langage-objet : elle n'y existe pas." },
        { t: "Aucune : toutes excluent le Menteur.", pourquoi: "Kripke, Priest et d'autres le gardent." },
        { t: "La convention T prise seule.", pourquoi: "Elle fixe un critère d'adéquation, non un traitement du Menteur." },
      ],
    },
    {
      id: "k21", niveau: 4, notions: ["indefinissable", "hierarchie"], type: "qcm",
      question: "La vérité de l'arithmétique du premier ordre n'est pas définissable en arithmétique. Dans quel langage est-elle définissable ?",
      options: [
        { t: "Dans un langage plus riche, comme celui de l'arithmétique du second ordre ou de la théorie des ensembles.", juste: true, pourquoi: "C'est le niveau suivant de la hiérarchie : la vérité de $L$ se définit dans un métalangage plus riche que $L$." },
        { t: "Dans le langage de l'arithmétique lui-même, en ajoutant un axiome.", pourquoi: "Ajouter un axiome ne change pas le langage : le théorème interdit toute formule arithmétique." },
        { t: "Dans aucun langage : la vérité est indéfinissable tout court.", pourquoi: "Le théorème porte sur la définition de la vérité d'un langage dans ce même langage." },
        { t: "Dans un langage plus pauvre, comme celui de la logique propositionnelle.", pourquoi: "Un langage plus pauvre ne peut même pas parler des phrases de l'arithmétique." },
      ],
    },
    {
      id: "k22", niveau: 4, notions: ["menteur-niveaux", "critiques"], type: "qcm",
      question: "Pourquoi la phrase « cette phrase n'est vraie à aucun niveau de la hiérarchie » est-elle un problème pour Tarski ?",
      options: [
        { t: "Elle est vraie, mais elle parle de tous les niveaux : elle serait d'un niveau qui n'existe pas dans la hiérarchie.", juste: true, pourquoi: "C'est une forme de vengeance : la solution ne peut pas dire sa propre limite." },
        { t: "Elle est fausse.", pourquoi: "Si elle l'était, elle serait vraie à un niveau, ce qui la rendrait vraie." },
        { t: "Elle est triviale.", pourquoi: "Non, elle est le point faible." },
        { t: "Elle n'est pas une phrase.", pourquoi: "Elle est grammaticalement correcte." },
      ],
    },
    {
      id: "k23", niveau: 4, notions: ["critiques"], type: "qcm",
      question: "Que propose Davidson (1967) à partir de la convention T ?",
      options: [
        { t: "Une théorie de la signification dont les théorèmes sont des phrases-T : comprendre une phrase, c'est connaître ses conditions de vérité.", juste: true, pourquoi: "C'est la sémantique vériconditionnelle." },
        { t: "Une solution au Menteur.", pourquoi: "Ce n'est pas son but." },
        { t: "La hiérarchie des langages.", pourquoi: "C'est Tarski." },
        { t: "Une réfutation de Tarski.", pourquoi: "Il s'en sert." },
      ],
    },
    {
      id: "k24", niveau: 4, notions: ["critiques", "cloture"], type: "vraifaux",
      affirmation: "Les approches contextuelles (Burge, Parsons, Glanzberg) rejettent toute idée de niveaux.",
      juste: false,
      pourquoi: "Faux. Elles gardent des niveaux, mais fixés par le contexte d'emploi, non attachés d'avance à la phrase. Elles répondent ainsi à l'objection du niveau inconnu.",
    },
    {
      id: "k25", niveau: 4, notions: ["recursif", "indefinissable"], type: "vraifaux",
      affirmation: "La définition récursive de la vérité propositionnelle est donnée dans le langage propositionnel lui-même.",
      juste: false,
      pourquoi: "Faux. Elle est donnée dans le métalangage (le français, des ensembles, des fonctions) : le langage propositionnel n'a pas de prédicat « vrai ». C'est cette séparation qui évite le Menteur.",
    },
    {
      id: "k26", niveau: 5, notions: ["hierarchie", "critiques"], type: "qcm",
      question: "Que montre la phrase « tout ce que je dis est vrai ou faux » pour la hiérarchie de Tarski ?",
      options: [
        { t: "Qu'une phrase innocente, portant sur toutes les phrases (la sienne comprise), est interdite : la hiérarchie est trop restrictive.", juste: true, pourquoi: "Elle devrait être de niveau supérieur à elle-même." },
        { t: "Que la hiérarchie est cohérente.", pourquoi: "Ce n'est pas le point." },
        { t: "Que la phrase est paradoxale.", pourquoi: "Elle ne l'est pas." },
        { t: "Que Tarski se trompait sur le Menteur.", pourquoi: "L'objection porte sur la généralité de la solution." },
      ],
    },
    {
      id: "k27", niveau: 5, notions: ["convT", "menteur-niveaux"], type: "validite",
      premisses: ["l ↔ ¬t", "t → l"], conclusion: "¬t",
      consigne: "Si on garde la définition du Menteur mais qu'on ne garde que la moitié « vrai ⇒ ainsi » de la phrase-T, est-il valide que $λ$ n'est pas vraie ?",
      explication: "Valide : si $t$, alors $l$, donc $¬t$ ; contradiction ; donc $¬t$. Le Menteur est « non vrai » et, comme $l$ équivaut à $¬t$, les choses sont comme il le dit : c'est la position de Swyneshed (voir le chapitre « Les solutions arabes et médiévales »).",
    },
    {
      id: "k28", niveau: 5, notions: ["convT", "menteur-niveaux"], type: "validite",
      premisses: ["l ↔ ¬t", "l → t"], conclusion: "t",
      consigne: "Si on ne garde que l'autre moitié, « ainsi ⇒ vrai », peut-on conclure que le Menteur est vrai ?",
      explication: "Valide : si $¬t$, alors $l$, donc $t$ ; contradiction ; donc $t$. Le Menteur est alors vrai bien que les choses ne soient pas comme il le dit : situation symétrique de la précédente. Les deux moitiés du schéma de vérité ne jouent pas le même rôle.",
    },
  ],
};
