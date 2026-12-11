import type { Chapitre } from "../types";

export const connecteurs: Chapitre = {
  id: "connecteurs",
  titre: "Les connecteurs, un par un",
  resume: "Négation, conjonction, disjonction, implication, biconditionnel, ou exclusif, Sheffer et Peirce : sens, tables et pièges.",
  notions: [
    { id: "vfonct", nom: "Connecteur vérifonctionnel, arité" },
    { id: "non", nom: "Négation ¬ : lectures, portée, contraires et contradictoires" },
    { id: "et", nom: "Conjonction ∧" },
    { id: "mais", nom: "« Mais », « bien que », « sans que » : des conjonctions" },
    { id: "ou", nom: "Disjonction inclusive ∨" },
    { id: "ou-excl", nom: "Ou inclusif et ou exclusif (⊕)" },
    { id: "imp", nom: "Implication matérielle →" },
    { id: "conditions", nom: "« Si », « seulement si », « pourvu que », condition nécessaire et suffisante" },
    { id: "sauf-si", nom: "« Sauf si », « à moins que », « sinon »" },
    { id: "paradoxes", nom: "Paradoxes de l'implication matérielle" },
    { id: "causalite", nom: "Implication et causalité" },
    { id: "reciproque", nom: "Réciproque, contraposée, inverse, négation d'une implication" },
    { id: "eq", nom: "Biconditionnel ↔" },
    { id: "eq-meta", nom: "↔ contre ≡ (connecteur contre relation)" },
    { id: "xor", nom: "Ou exclusif ⊕" },
    { id: "nand", nom: "Barre de Sheffer ↑ (non-et)" },
    { id: "nor", nom: "Flèche de Peirce ↓ (non-ou)" },
    { id: "ni-ni", nom: "« Ni… ni… » et « pas les deux »" },
    { id: "constantes", nom: "Constantes ⊤ et ⊥" },
    { id: "non-vf", nom: "Expressions non vérifonctionnelles" },
    { id: "signes-imp", nom: "Les signes →, ⊃ : une même implication, deux écritures" },
    { id: "signes-eq", nom: "Les signes ↔, ⇔, ≡, = qui se ressemblent" },
    { id: "signes-ou", nom: "Les signes ⊕, ⊻ et le « ou bien » du français" },
    { id: "ecritures", nom: "Autres écritures de ¬, ∧, ∨ (~, &, ·, +)" },
    { id: "sheffer-barre", nom: "La barre « | » : Sheffer, programmation, arithmétique" },
    { id: "constantes-notations", nom: "⊤ ⊥ contre 1 0 et V F" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Qu'est-ce qu'un connecteur ?",
      blocs: [
        {
          b: "p",
          t: "Un **connecteur** fabrique une phrase nouvelle à partir d'une ou de plusieurs phrases. Le nombre de phrases dont il a besoin est son **arité** : un pour $¬$ (connecteur *unaire*), deux pour les autres (*binaires*), zéro pour les constantes $⊤$ et $⊥$ (*nullaires*).",
        },
        {
          b: "def",
          titre: "connecteur vérifonctionnel",
          t: [
            "Un connecteur est **vérifonctionnel** (ou *extensionnel*) quand la valeur de vérité de la phrase composée est entièrement déterminée par les valeurs de vérité des phrases qu'il relie. Il est alors décrit par une **table de vérité** : pour chaque façon d'attribuer V ou F aux composantes, la valeur du tout.",
            "Tous les connecteurs de ce chapitre le sont : c'est ce qui rend possible un calcul des formules. On verra à la fin que beaucoup de mots du français, eux, ne le sont pas.",
          ],
        },
        {
          b: "p",
          t: "Avec deux composantes, il y a quatre cas ; chaque cas peut recevoir V ou F ; on peut donc imaginer 2⁴ = 16 connecteurs binaires. Le langage en retient sept, plus $¬$ et les deux constantes. Les seize fonctions, et le fait que ces connecteurs suffisent à toutes les exprimer, seront étudiés dans le chapitre sur les fonctions de vérité. Voici d'abord chacun d'eux, avec sa fiche : glyphe, noms, lectures, table, expressions françaises, puis ses pièges.",
        },
      ],
    },
    {
      id: "non-et-ou",
      titre: "Négation, conjonction, disjonction",
      blocs: [
        {
          b: "connecteur",
          op: "¬",
          nom: "négation",
          lectures: ["non p", "il n'est pas vrai que p", "il est faux que p"],
          f: "¬p",
          expressions: [
            "« Il ne pleut pas » : $¬p$ (avec $p$ = « il pleut »).",
            "« Il est faux que Zayd soit médecin » : $¬p$.",
            "« Il n'est pas vrai que Marie vienne et que Paul vienne » : $¬(p ∧ q)$ ; la négation porte sur tout ce qui suit.",
          ],
          note: "Seul connecteur unaire : il renverse la valeur de vérité. $¬¬p$ a la même valeur que $p$ (loi de la double négation).",
        },
        {
          b: "p",
          t: "La négation est le connecteur le plus simple, et celui où l'on se trompe le plus souvent sur **ce qu'on nie**. Nier une phrase, c'est dire qu'elle est fausse, rien de plus. « Paul n'est pas grand » est la négation de « Paul est grand » ; elle ne dit pas que Paul est petit.",
        },
        {
          b: "def",
          titre: "contradictoires et contraires",
          t: [
            "Deux phrases sont **contradictoires** quand l'une est vraie exactement lorsque l'autre est fausse : $p$ et $¬p$. Elles ne peuvent être ni vraies ensemble ni fausses ensemble.",
            "Elles sont **contraires** quand elles ne peuvent pas être vraies ensemble, mais peuvent être fausses ensemble : « Paul est grand » et « Paul est petit » (il peut être de taille moyenne). La négation formalise la contradiction, jamais la contrariété.",
          ],
        },
        {
          b: "piege",
          titre: "malheureux n'est pas « non heureux »",
          t: "« Marie est malheureuse » se formalise par une lettre propre, pas par $¬p$ avec $p$ = « Marie est heureuse » : on peut n'être ni heureux ni malheureux. Un préfixe négatif (in-, dé-, mal-) exprime souvent un contraire, pas une contradiction. De même, nier « Tous les invités sont venus » n'est pas dire que personne n'est venu : les quantificateurs viendront avec la logique des prédicats.",
        },
        {
          b: "piege",
          titre: "la portée de la négation",
          t: "$¬(p ∧ q)$ et $¬p ∧ ¬q$ ne disent pas la même chose. La première est vraie si l'un des deux au moins est faux ; la seconde exige que les deux le soient. Écrire en français « il n'est pas vrai que… » ou « il ne faut pas que… » suppose de décider jusqu'où va la négation, et la langue ne le dit pas toujours. Les lois de De Morgan, vues plus loin, les relient proprement.",
        },
        {
          b: "connecteur",
          op: "∧",
          nom: "conjonction",
          lectures: ["p et q", "p ainsi que q", "à la fois p et q"],
          f: "p ∧ q",
          expressions: [
            "« Il pleut et il fait froid. »",
            "« Il pleut mais il fait chaud », « quoique », « pourtant », « cependant », « alors que ».",
            "« Bien que Karim soit fatigué, il court » : $p ∧ q$.",
            "« Karim sort sans manteau » : $p ∧ ¬q$ (« sans » = et pas).",
            "« Non seulement $p$, mais encore $q$ » : $p ∧ q$.",
          ],
          note: "Vraie seulement quand les deux composantes sont vraies. Les conjoints jouent le même rôle : $p ∧ q$ et $q ∧ p$ ont la même table.",
        },
        {
          b: "piege",
          titre: "« mais » est un $∧$",
          t: [
            "En français, « mais » ajoute à « et » une idée d'opposition ou de surprise : « Elle est riche mais honnête » suggère que la richesse rend l'honnêteté inattendue. Pour la logique, seule compte la condition de vérité : la phrase est vraie exactement si elle est riche **et** honnête. La nuance de contraste n'est pas perdue pour autant : elle fait partie de ce qu'on *suggère*, pas de ce qu'on *affirme*. Frege parlait de « coloration » (*Färbung*), et Grice d'implicature conventionnelle.",
            "Même chose pour « bien que », « quoique », « pourtant », « cependant » : on les formalise tous par $∧$ en perdant la coloration, et cette perte est voulue.",
          ],
        },
        {
          b: "piege",
          titre: "le « et » du récit n'est pas commutatif, le $∧$ l'est",
          t: "« Elle s'est mariée et a eu un enfant » n'est pas la même chose que « Elle a eu un enfant et s'est mariée » : le français entend l'ordre des événements, parfois une cause. Mais $p ∧ q$ et $q ∧ p$ ont toujours la même valeur. En formalisant par $∧$, on garde seulement que les deux faits ont eu lieu ; l'ordre se perd, ou se code autrement (avec des lettres distinctes ou des temps, dans une logique temporelle).",
        },
        {
          b: "connecteur",
          op: "∨",
          nom: "disjonction inclusive",
          lectures: ["p ou q", "p ou q ou les deux", "au moins l'un de p, q"],
          f: "p ∨ q",
          expressions: [
            "« Les étudiants ou les enseignants peuvent entrer. »",
            "« Le candidat a une licence ou trois ans d'expérience. »",
            "« Il pleut ou il neige » (peut-être les deux).",
            "« Soit $p$, soit $q$ » et « ou bien $p$, ou bien $q$ » : souvent exclusifs, voir $⊕$ (le ou exclusif, présenté plus bas dans ce chapitre).",
          ],
          note: "Fausse seulement quand les deux composantes sont fausses. Le symbole vient du latin *vel*, le « ou » inclusif, par opposition à *aut*, plus souvent exclusif.",
        },
        {
          b: "p",
          t: "Le « ou » du français est ambigu. Il est **inclusif** quand la phrase reste vraie si les deux membres le sont : « Pour ce poste, il faut parler anglais ou allemand » est satisfait par quelqu'un qui parle les deux. Il est **exclusif** quand l'un exclut l'autre : « Le menu propose fromage ou dessert » signifie souvent l'un des deux, pas les deux. Un test simple : imagine les deux membres vrais ; si la phrase reste vraie, le « ou » est inclusif ; si on la jugerait fausse, il est exclusif.",
        },
        {
          b: "rem",
          t: "Quand les deux membres ne peuvent pas être vrais ensemble, la question ne se pose pas : « Il est né en 1990 ou en 1991 » se formalise indifféremment par $∨$ ou par $⊕$, puisque la ligne où les deux sont vrais n'existe pas dans le monde. Par défaut, dans cet espace, **ou** se traduit par $∨$ ; on choisit $⊕$ quand l'exclusion est explicitement voulue.",
        },
        {
          b: "retenir",
          t: [
            "$¬$ contredit ; elle ne dit pas le contraire.",
            "$∧$ : vrai seulement si les deux sont vrais ; « mais », « bien que », « sans » se traduisent par $∧$ (avec une négation pour « sans »).",
            "$∨$ : faux seulement si les deux sont faux ; l'exclusion est un autre connecteur.",
          ],
        },
      ],
    },
    {
      id: "implication",
      titre: "L'implication matérielle et ses pièges",
      blocs: [
        {
          b: "connecteur",
          op: "→",
          nom: "implication (conditionnel matériel)",
          lectures: ["si p, alors q", "p implique q", "p seulement si q", "q si p"],
          f: "p → q",
          expressions: [
            "« Si tu travailles, tu réussiras. »",
            "« Tu réussiras pourvu que tu travailles », « à condition que », « dès lors que », « du moment que » : $p → q$ avec $p$ = « tu travailles ».",
            "« Je réussirai seulement si je travaille » : $r → t$ (réussir $→$ travailler).",
            "« Pour que $q$, il suffit que $p$ » : $p → q$ ; « pour que $q$, il faut que $p$ » : $q → p$.",
          ],
          note: "Fausse dans un seul cas : antécédent vrai et conséquent faux. $p$ est l'**antécédent**, $q$ le **conséquent**. Ni commutative ni associative.",
        },
        {
          b: "p",
          t: "L'implication est de loin le connecteur le plus délicat. Sa table se justifie par un raisonnement en trois temps. Prends l'énoncé universel « tout nombre divisible par 4 est pair ». Il est vrai ; pourtant, il contient, pour chaque nombre, une phrase de la forme « si n est divisible par 4, alors n est pair ». Regarde trois nombres :",
        },
        {
          b: "cartes",
          items: [
            { titre: "n = 8", t: "Divisible par 4 : vrai. Pair : vrai. L'instance est vraie : V $→$ V est vrai." },
            { titre: "n = 6", t: "Divisible par 4 : faux. Pair : vrai. L'instance doit rester vraie : F $→$ V est vrai." },
            { titre: "n = 3", t: "Divisible par 4 : faux. Pair : faux. L'instance doit rester vraie : F $→$ F est vrai." },
          ],
        },
        {
          b: "p",
          t: "Comme l'énoncé général est vrai, chacune de ses instances doit l'être, quel que soit le cas où l'on tombe. La seule ligne que l'énoncé interdit est celle d'un nombre divisible par 4 et impair (V $→$ F). L'implication matérielle est précisément le connecteur qui n'est faux que dans ce cas : $p → q$ a la même table que $¬(p ∧ ¬q)$, et que $¬p ∨ q$.",
        },
        {
          b: "ex",
          titre: "la promesse",
          t: "« Si tu réussis ton examen, je t'offre un vélo. » Quand ai-je menti ? Seulement si tu as réussi et que je ne t'ai pas offert de vélo. Si tu as échoué, ma promesse n'est pas violée, que je t'offre un vélo ou non : elle est vraie, au sens de « non démentie ».",
        },
        {
          b: "histoire",
          titre: "des mégariques aux logiciens modernes",
          t: [
            "La discussion est ancienne. Philon de Mégare (fin du IVᵉ siècle avant notre ère) soutient que le conditionnel n'est faux que lorsque l'antécédent est vrai et le conséquent faux : c'est exactement l'implication matérielle. Son maître Diodore Cronos exige davantage, que l'antécédent ne puisse *jamais* être vrai sans le conséquent. Le débat était tel, rapporte-t-on, que « même les corbeaux sur les toits croassent à propos des conditionnels vrais » (Callimaque, cité par Sextus Empiricus).",
            "Frege et Russell au XIXᵉ-XXᵉ siècle reprennent la version de Philon, qui suffit aux mathématiques.",
          ],
        },
        {
          b: "h",
          t: "Les « paradoxes » de l'implication matérielle",
        },
        {
          b: "p",
          t: "Deux conséquences de la table semblent étranges, mais n'ont rien de contradictoire. Ce sont des faits de calcul, pas des erreurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le faux implique tout", t: "Si $p$ est faux, $p → q$ est vrai, quel que soit $q$. En particulier $⊥ → q$ est vrai pour toute $q$ : on l'appelle *ex falso quodlibet*." },
            { titre: "Le vrai est impliqué par tout", t: "Si $q$ est vrai, $p → q$ est vrai, quel que soit $p$. En particulier $p → ⊤$ est vrai pour toute $p$." },
            { titre: "Deux formules toujours vraies", t: "$p → (q → p)$ est vraie quelles que soient $p$ et $q$ ; et $(p → q) ∨ (q → p)$ aussi : parmi deux phrases quelconques, l'une implique l'autre au sens matériel." },
          ],
        },
        {
          b: "ex",
          t: [
            "« Si Paris est en Italie, alors la Lune est en fromage » est vraie : l'antécédent est faux. « Si Paris est en Italie, alors Paris est en Europe » aussi : l'antécédent est faux, le conséquent vrai. « S'il pleut, alors 2 + 2 = 4 » est vraie : le conséquent est vrai, quelle que soit la météo.",
            "Aucune de ces phrases ne **dit** quoi que ce soit d'utile : elles sont vraies sans que l'antécédent soit pertinent pour le conséquent.",
          ],
        },
        {
          b: "piege",
          titre: "implication matérielle et « si » du français",
          t: "Le « si » de la conversation exprime en général un lien entre les deux faits, que le connecteur $→$ ne contient pas. Grice explique l'écart par la pragmatique : on n'asserte pas « si $p$, $q$ » quand on sait déjà que $p$ est faux ou que $q$ est vrai, car ce serait moins informatif que de le dire. D'autres logiciens (Stalnaker, Lewis, Adams, Edgington) proposent une autre analyse du « si » ordinaire. Pour les mathématiques et pour tout ce cours, $→$ est le conditionnel matériel, et c'est un choix assumé.",
        },
        {
          b: "piege",
          titre: "$→$ n'est pas la causalité",
          t: [
            "« Si le thermomètre indique 40 °C, il fait chaud » exprime un signe, non une cause : le thermomètre ne cause pas la chaleur. À l'inverse, « Si le feu est mal éteint, la forêt brûlera » traduit bien une cause. La logique ne regarde que la table : $p → q$ est vraie ou fausse selon les valeurs de $p$ et de $q$, sans aucun égard pour un lien de cause, de temps ou de sens entre elles.",
            "Il ne faut pas non plus confondre $→$ avec « donc » (qui marque qu'on tire une conclusion d'un raisonnement) ni avec la conséquence logique $⊨$ (une relation entre formules, dans le métalangage) : $p → q$ est une formule, qui peut être vraie ou fausse, et qu'on peut nier.",
          ],
        },
        {
          b: "piege",
          titre: "$→$ et ⊃ : une même flèche, deux écritures",
          t: [
            "Dans les *Principia Mathematica* de Whitehead et Russell, chez Peano, chez Hilbert et Ackermann et dans bien des manuels de langue anglaise (Quine, Copi…), l'implication matérielle s'écrit avec un « fer à cheval » : *p ⊃ q* se lit comme $p → q$. C'est le même connecteur, avec la même table.",
            "Le piège vient de la théorie des ensembles, où ⊃ est l'inclusion renversée : « A ⊃ B » veut dire que B est une partie de A, c'est-à-dire « si x est dans B, alors x est dans A ». Lire cette inclusion comme « si A, alors B » inverse le sens de la flèche. Dans un livre de logique le signe sépare des formules ; dans un livre d'ensembles, des ensembles : regarde ce qui l'entoure.",
            "Les signes ⇒, ⊨ et ⊢, qui ressemblent aussi à une implication sans en être le connecteur, sont comparés au chapitre « Conséquence et équivalence »."
          ]
        },
        {
          b: "piege",
          titre: "les conditionnels contrefactuels",
          t: "« Si César avait eu une mitrailleuse, il aurait conquis la Gaule plus vite » a un antécédent faux, donc serait vrai au sens matériel — mais « Si César avait eu une mitrailleuse, il aurait perdu la guerre » le serait tout autant. Le français distingue ces deux phrases : l'implication matérielle ne le peut pas. Les logiques conditionnelles étudient ce « si » contrefactuel.",
        },
        {
          b: "retenir",
          t: [
            "$p → q$ n'est fausse que lorsque $p$ est vrai et $q$ faux ; elle équivaut à $¬p ∨ q$.",
            "Le faux implique tout ; le vrai est impliqué par tout.",
            "Pas de lien de cause, de temps ou de sens requis entre antécédent et conséquent.",
          ],
        },
      ],
    },
    {
      id: "converses",
      titre: "Réciproque, contraposée, inverse",
      blocs: [
        {
          b: "def",
          titre: "les trois implications associées",
          t: [
            "À partir de $p → q$, on forme trois autres implications :",
            "la **réciproque** $q → p$ (on échange antécédent et conséquent) ;",
            "la **contraposée** $¬q → ¬p$ (on échange *et* on nie) ;",
            "l'**inverse** $¬p → ¬q$ (on nie sans échanger).",
          ],
        },
        {
          b: "table",
          f: ["p → q", "q → p", "¬q → ¬p", "¬p → ¬q"],
          colonnes: "finales",
          legende: "Une implication, sa réciproque, sa contraposée et son inverse. Les colonnes 1 et 3 sont identiques ; les colonnes 2 et 4 aussi ; les deux couples diffèrent aux lignes 2 et 3.",
        },
        {
          b: "def",
          titre: "le signe $≡$ (équivalence logique)",
          t: [
            "Dans l'encadré qui suit, on écrit $≡$. Ce signe se lit « est logiquement équivalent à » : $φ ≡ ψ$ dit que les formules $φ$ et $ψ$ ont **la même table de vérité**, c'est-à-dire la même valeur sous toute valuation. Ainsi $p → q ≡ ¬q → ¬p$ est vrai, et $p → q ≡ q → p$ est faux. Son contraire s'écrit $≢$.",
            "Ce n'est pas un connecteur : il ne figure jamais à l'intérieur d'une formule, il parle de deux formules depuis le métalangage. La différence avec le biconditionnel $↔$ est expliquée dans la section « Biconditionnel et ou exclusif », et la définition précise au chapitre « Conséquence et équivalence »."
          ]
        },
        {
          b: "thm",
          nom: "Contraposée et réciproque",
          t: "Une implication est équivalente à sa contraposée. Elle n'est pas équivalente à sa réciproque, ni à son inverse ; la réciproque et l'inverse sont équivalentes entre elles.",
          preuve: "Lecture de la table : $p → q$ et $¬q → ¬p$ ont la colonne VFVV ; $q → p$ et $¬p → ¬q$ ont la colonne VVFV. Ces deux colonnes diffèrent aux lignes 2 et 3.",
        },
        {
          b: "ex",
          t: [
            "« Si un nombre est divisible par 4, il est pair » est vraie. Sa contraposée, « s'il est impair, il n'est pas divisible par 4 », l'est aussi. Mais sa réciproque, « s'il est pair, il est divisible par 4 », est fausse (6 est pair), et l'inverse, « s'il n'est pas divisible par 4, il est impair », l'est tout autant.",
          ],
        },
        {
          b: "piege",
          titre: "affirmer le conséquent, nier l'antécédent",
          t: "Confondre l'implication et sa réciproque est la plus répandue des fautes de raisonnement : « S'il pleut, la rue est mouillée ; la rue est mouillée ; donc il pleut » (le camion-citerne est passé). Confondre avec l'inverse en est une autre : « S'il pleut, la rue est mouillée ; il ne pleut pas ; donc la rue n'est pas mouillée ». Ces deux fautes ont des noms et sont étudiées dans le chapitre sur les arguments.",
        },
        {
          b: "p",
          t: "Il y a enfin la **négation** d'une implication, qui n'est pas une implication : $¬(p → q)$ équivaut à $p ∧ ¬q$ (« $p$ et pas $q$ »), comme on le voit en lisant la table : l'implication n'est fausse que sur la ligne V, F. Nier « Si tu réussis, tu auras un vélo » revient à dire « Tu as réussi et tu n'as pas eu de vélo ».",
        },
        {
          b: "h",
          t: "Condition nécessaire, condition suffisante",
        },
        {
          b: "p",
          t: "Dans $p → q$, $p$ est une condition **suffisante** pour $q$ et $q$ une condition **nécessaire** pour $p$ ; dans $p ↔ q$ (le biconditionnel, présenté plus bas), chacune est nécessaire et suffisante pour l'autre. Le chapitre « Traduire le français en formules » développe ce vocabulaire.",
        },
        {
          b: "ex",
          t: "Être divisible par 4 est suffisant pour être pair, mais non nécessaire (6). Être pair est nécessaire pour être divisible par 4, mais non suffisant. Avoir un billet est nécessaire pour monter dans le train, et ne suffit pas : il faut aussi le valider.",
        },
        {
          b: "retenir",
          t: [
            "$p → q ≡ ¬q → ¬p$ et $q → p ≡ ¬p → ¬q$ ; mais $p → q ≢ q → p$.",
            "$¬(p → q)$ se lit « $p$ et non $q$ ».",
            "« $p → q$ » : $p$ suffisant, $q$ nécessaire.",
          ],
        },
      ],
    },
    {
      id: "eq-xor",
      titre: "Biconditionnel et ou exclusif",
      blocs: [
        {
          b: "connecteur",
          op: "↔",
          nom: "biconditionnel (équivalence matérielle)",
          lectures: ["p si et seulement si q", "p ssi q", "p équivaut à q", "p exactement quand q"],
          f: "p ↔ q",
          expressions: [
            "« Un entier est pair si et seulement si son carré est pair. »",
            "« Tu entres exactement quand tu as un billet. »",
            "« Condition nécessaire et suffisante », « équivaut à », « autant dire que ».",
            "Dans une définition mathématique, « un entier est pair s'il est divisible par 2 » veut dire « si et seulement si ».",
          ],
          note: "Vrai quand les deux composantes ont la même valeur. $p ↔ q$ équivaut à $(p → q) ∧ (q → p)$ et à $¬(p ⊕ q)$.",
        },
        {
          b: "piege",
          titre: "$↔$ n'est pas $≡$",
          t: [
            "Le symbole $↔$ est un **connecteur** du langage : $p ↔ q$ est une formule, qui peut être vraie ou fausse selon la valuation (contingente si $p$ et $q$ sont des lettres indépendantes).",
            "Le symbole $≡$ n'appartient pas au langage : il exprime, dans le métalangage, une **relation entre deux formules** : $φ ≡ ψ$ signifie que $φ$ et $ψ$ ont la même table, c'est-à-dire que $φ ↔ ψ$ est vraie dans tous les cas. Le lien est un théorème : $φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est une tautologie. L'espace refuse d'ailleurs d'écrire $≡$ à l'intérieur d'une formule.",
          ],
        },
        {
          b: "rem",
          titre: "↔, ⇔, ≡ et = : quatre signes qui se ressemblent",
          t: [
            "**$↔$** est le connecteur du biconditionnel, dans le langage-objet. **⇔** est le « si et seulement si » du métalangage : il relie deux énoncés *sur* les formules (« $φ ≡ ψ$ ⇔ $φ ↔ ψ$ est une tautologie »), jamais deux formules à l'intérieur d'une formule ; le chapitre « Conséquence et équivalence » en parle. **≡** est ici la relation d'équivalence logique. Mais chez Whitehead et Russell, et chez beaucoup d'auteurs après eux, ≡ note le **connecteur** du biconditionnel (leur *p ≡ q* est notre $p ↔ q$), de même que leur ⊃ est notre $→$. **=** enfin est l'égalité entre **objets** : des nombres, des termes, des valeurs de vérité (v($p$) = v($q$)).",
            "Pour trancher dans un livre qu'on ne connaît pas : si le signe peut se trouver à l'intérieur d'une formule plus grande (sous une négation, entre parenthèses, dans une conjonction), c'est un connecteur ; s'il relie deux formules dans une phrase qui parle d'elles, c'est une relation.",
            "L'erreur typique est d'écrire « p ∧ q = q ∧ p » pour dire que les deux formules sont équivalentes. Entre deux formules, le signe = dirait que ce sont les mêmes mots, ce qui est faux : ce sont deux écritures différentes. Il faut écrire $p ∧ q ≡ q ∧ p$. En revanche v($p ∧ q$) = v($q ∧ p$) est correct, car l'égalité porte alors sur deux *valeurs* de vérité."
          ]
        },
        {
          b: "piege",
          titre: "« p ↔ q ↔ r » ne dit pas que les trois sont équivalentes",
          t: "Comme on l'a vu au chapitre « Le langage des propositions », la chaîne $↔$ est refusée sans parenthèses. Pour dire que $p$, $q$ et $r$ ont la même valeur, on écrit $(p ↔ q) ∧ (q ↔ r)$.",
        },
        {
          b: "connecteur",
          op: "⊕",
          nom: "disjonction exclusive (ou exclusif, xor)",
          lectures: ["p ou bien q (mais pas les deux)", "soit p, soit q", "l'un ou l'autre, pas les deux"],
          f: "p ⊕ q",
          expressions: [
            "« Le menu comprend fromage ou dessert (pas les deux). »",
            "« Ou bien tu viens, ou bien tu restes. »",
            "« Soit il pleut, soit il fait beau » (si l'on exclut la pluie sous le soleil).",
          ],
          note: "Vrai quand les deux composantes ont des valeurs différentes. $p ⊕ q$ équivaut à $¬(p ↔ q)$ et à $(p ∨ q) ∧ ¬(p ∧ q)$. C'est l'addition modulo 2 (V = 1, F = 0).",
        },
        {
          b: "piege",
          titre: "$⊕$ contre $∨$",
          t: "Les deux tables ne diffèrent que sur une ligne : celle où les deux composantes sont vraies, où $p ∨ q$ est vrai et $p ⊕ q$ faux. Prendre le « ou » exclusif pour l'inclusif, ou l'inverse, est une erreur de formalisation fréquente : « Il faut un passeport ou une carte d'identité » est inclusif (avoir les deux ne gêne personne), « Tu peux prendre le thé ou le café, au choix » est exclusif.",
        },
        {
          b: "table",
          f: ["p ∨ q", "p ⊕ q"],
          colonnes: "finales",
          legende: "Les deux « ou » : seule la première ligne les distingue.",
        },
        {
          b: "rem",
          titre: "⊕, ⊻ et « ou bien » : un connecteur, plusieurs écritures",
          t: [
            "Le ou exclusif s'écrit $⊕$ dans ce cours. On le trouve aussi ⊻ (un ∨ barré), XOR, « ^ » dans les langages C, Java et Python (bit à bit), ou encore « + » dans l'algèbre de Boole modulo 2, où 1 + 1 = 0 ; attention, en électronique « + » note au contraire le $∨$ ordinaire, où 1 + 1 = 1. Toutes ces écritures donnent la même table.",
            "Le piège de la langue est plus sérieux que celui de l'écriture. « Ou bien… ou bien » et « soit… soit » ne sont pas toujours exclusifs : « Ou bien tu viens, ou bien tu m'appelles » n'interdit pas de faire les deux. Inversement, un simple « ou » est exclusif dans « fromage ou dessert ». Ce n'est pas le mot qui décide, mais le test de la ligne où les deux composantes sont vraies.",
            "Le signe ⊕ ne désigne pas la même chose dans toutes les logiques. Ici, c'est le ou exclusif. En logique multivaluée de Łukasiewicz et en logique floue, il note la disjonction « forte » (la somme bornée, min(1, a + b)) ; en méréologie, on le rencontre parfois pour la somme de deux choses. Voir le chapitre « La logique de Łukasiewicz » (logique multivaluées) et le chapitre « Normes triangulaires et implications » (logique floue)."
          ]
        },
        {
          b: "rem",
          t: "Le ou exclusif est associatif et commutatif. $p ⊕ q ⊕ r$ est vrai quand un nombre **impair** de lettres sont vraies (une ou trois) : c'est le principe du bit de parité en informatique. Dans l'espace, $⊕$ s'enchaîne (lecture à gauche), alors que $↔$ ne s'enchaîne pas.",
        },
        {
          b: "retenir",
          t: [
            "$↔$ : même valeur ; $⊕$ : valeurs différentes ; $p ⊕ q ≡ ¬(p ↔ q)$.",
            "$↔$ est un connecteur ; $≡$ est une relation du métalangage.",
            "Pour dire que trois lettres sont équivalentes, il faut une conjonction de deux biconditionnels.",
          ],
        },
      ],
    },
    {
      id: "sheffer",
      titre: "Sheffer, Peirce et les constantes",
      blocs: [
        {
          b: "connecteur",
          op: "↑",
          nom: "barre de Sheffer (non-et, NAND)",
          lectures: ["pas à la fois p et q", "p et q sont incompatibles", "non-et"],
          f: "p ↑ q",
          expressions: [
            "« On ne peut pas être à la fois dans la salle et dehors. »",
            "« Ali et Sara ne viendront pas tous les deux. »",
            "« Ce n'est pas le cas que $p$ et $q$. »",
          ],
          note: "Faux seulement quand les deux sont vrais. $p ↑ q ≡ ¬(p ∧ q)$. Il n'est pas associatif : les deux groupements de p ↑ q ↑ r diffèrent, d'où l'interdiction de la chaîne.",
        },
        {
          b: "connecteur",
          op: "↓",
          nom: "flèche de Peirce (non-ou, NOR)",
          lectures: ["ni p ni q", "aucun de p et q", "non-ou"],
          f: "p ↓ q",
          expressions: [
            "« Ni Ali ni Sara ne viendront. »",
            "« Il ne pleut pas et il ne neige pas. »",
            "« Ni l'un ni l'autre. »",
          ],
          note: "Vrai seulement quand les deux sont faux. $p ↓ q ≡ ¬(p ∨ q) ≡ ¬p ∧ ¬q$. Non associatif lui aussi.",
        },
        {
          b: "piege",
          titre: "$↑$ ou $↓$ ? Deux fois « pas… » mais deux sens",
          t: [
            "« Ali et Sara ne viendront pas **tous les deux** » est $p ↑ q$ : l'un des deux peut venir. « **Ni** Ali **ni** Sara ne viendront » est $p ↓ q$ : aucun ne vient. Les deux phrases nient quelque chose, mais $↑$ est vraie sur trois lignes de sa table et $↓$ sur une seule ; les confondre revient à confondre « pas les deux » avec « aucun des deux ».",
            "Un moyen mnémotechnique : la flèche $↑$, pointe en haut comme $∧$, est le **non-et** ; la flèche $↓$, pointe en bas comme $∨$, est le **non-ou**."
          ]
        },
        {
          b: "p",
          t: "Ces deux connecteurs ont une propriété remarquable : **chacun suffit à exprimer tous les autres**. Avec la seule barre de Sheffer, $¬p ≡ p ↑ p$ ; $p ∧ q ≡ (p ↑ q) ↑ (p ↑ q)$ ; $p ∨ q ≡ (p ↑ p) ↑ (q ↑ q)$. Avec la seule flèche de Peirce, $¬p ≡ p ↓ p$ ; $p ∨ q ≡ (p ↓ q) ↓ (p ↓ q)$ ; $p ∧ q ≡ (p ↓ p) ↓ (q ↓ q)$. C'est pourquoi on peut construire tout circuit numérique avec des portes NAND seules, ou NOR seules. On étudiera ce phénomène, la complétude fonctionnelle, dans un chapitre à part.",
        },
        {
          b: "histoire",
          titre: "Peirce, Sheffer, Nicod",
          t: [
            "Charles S. Peirce remarque dès 1880 qu'un seul connecteur suffit, mais son texte reste inédit jusqu'en 1933. Henry Sheffer le redécouvre et le publie en 1913 ; dans sa version d'origine, c'est plutôt le « ni… ni » qu'il note par la barre. L'usage moderne réserve la barre « | » ou « $↑$ » au non-et, et la flèche « $↓$ » au non-ou, qu'on dit parfois « dague de Quine ».",
            "Jean Nicod montre en 1917 qu'on peut bâtir toute la logique propositionnelle avec cette barre, un seul axiome et une seule règle d'inférence.",
          ],
        },
        {
          b: "piege",
          titre: "la barre « | » n'a pas un seul sens",
          t: "Hors de la logique, le trait vertical note bien d'autres choses : « a | b » signifie « a divise b » en arithmétique, « {x | P(x)} » se lit « l'ensemble des x tels que P(x) », |x| est la valeur absolue, P(A | B) une probabilité conditionnelle. En programmation (C, Java, JavaScript), « | » est un **ou** bit à bit et « || » un ou logique : c'est donc le contraire du non-et de Sheffer. De même la flèche ↑ désigne chez Knuth l'exponentiation (a ↑ b = a puissance b). Quand tu rencontres l'un de ces signes dans un livre, regarde ce qu'il relie."
        },
        {
          b: "connecteur",
          op: "⊤",
          nom: "le vrai (verum)",
          lectures: ["vrai", "le vrai", "tautologie constante"],
          f: "⊤",
          expressions: [
            "Élément neutre de la conjonction : $p ∧ ⊤ ≡ p$.",
            "Absorbant de la disjonction : $p ∨ ⊤ ≡ ⊤$.",
            "« Toujours vrai », « trivialement vrai ».",
          ],
          note: "Constante : aucune valuation ne la change. À ne pas confondre avec la valeur V : $⊤$ est une formule, V est une valeur de vérité.",
        },
        {
          b: "connecteur",
          op: "⊥",
          nom: "le faux (falsum, absurde)",
          lectures: ["faux", "l'absurde", "contradiction constante"],
          f: "⊥",
          expressions: [
            "Élément neutre de la disjonction : $p ∨ ⊥ ≡ p$.",
            "Absorbant de la conjonction : $p ∧ ⊥ ≡ ⊥$.",
            "« Contradiction », « absurde ». En logique de la preuve, $¬p$ se définit souvent comme $p → ⊥$.",
          ],
          note: "Constante, toujours fausse. On a $⊤ ≡ ¬⊥$ et $⊥ ≡ ¬⊤$.",
        },
        {
          b: "p",
          t: "Les deux constantes sont des connecteurs sans argument. Elles semblent inutiles, mais servent partout : elles rendent les lois plus lisibles, donnent un sens à la conjonction ou à la disjonction « vide » (la conjonction d'aucune formule vaut $⊤$, la disjonction d'aucune formule vaut $⊥$) et permettent de définir la négation comme abréviation de $φ → ⊥$, ce que font beaucoup de systèmes de preuve.",
        },
        {
          b: "retenir",
          t: [
            "$p ↑ q ≡ ¬(p ∧ q)$ et $p ↓ q ≡ ¬(p ∨ q)$ ; chacun suffit à exprimer tous les autres connecteurs.",
            "$⊤$ est neutre pour $∧$ et absorbant pour $∨$ ; $⊥$ est neutre pour $∨$ et absorbant pour $∧$.",
            "$⊤$ et $⊥$ sont des formules ; V et F sont des valeurs.",
          ],
        },
      ],
    },
    {
      id: "francais",
      titre: "Du français aux connecteurs",
      blocs: [
        {
          b: "p",
          t: "Traduire une phrase, c'est repérer quels mots jouent le rôle de connecteurs, et sur quelles phrases ils portent. Voici les expressions courantes, rangées par connecteur. L'apprentissage méthodique de la traduction fait l'objet d'un chapitre ultérieur ; ici, on fixe le vocabulaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "$∧$", t: "et ; mais ; bien que ; quoique ; pourtant ; cependant ; alors que ; non seulement… mais encore ; de plus ; sans que (avec une négation) ; à la fois… et…" },
            { titre: "$∨$", t: "ou ; ou… ou… ; soit… soit… (inclusif sauf précision) ; au moins l'un des deux ; ou les deux." },
            { titre: "$⊕$", t: "ou bien… ou bien… ; soit… soit… (exclusif) ; l'un ou l'autre mais pas les deux ; l'un ou l'autre, exclusivement." },
            { titre: "$→$", t: "si… alors… ; $p$ seulement si $q$ ; $q$ si $p$ ; $q$ pourvu que $p$ ; $q$ à condition que $p$ ; $q$ dès que $p$ ; $p$ suffit pour $q$ ; $q$ est nécessaire à $p$ ; sauf si, à moins que (avec une négation)." },
            { titre: "$↔$", t: "si et seulement si ; ssi ; équivaut à ; exactement quand ; condition nécessaire et suffisante ; dans le cas où et seulement dans le cas où." },
            { titre: "$¬$", t: "ne… pas ; il est faux que ; il n'est pas vrai que ; sans ; ne… ni… ni… (avec $∧$) ; il n'est pas le cas que." },
          ],
        },
        {
          b: "p",
          t: "Le détail de la traduction (« si » contre « seulement si », « sauf si » et « sinon », « ni… ni… » contre « pas les deux », « au moins », « au plus », « exactement », et les ambiguïtés de structure) est l'objet du chapitre « Traduire le français en formules » : on ne le répète pas ici. Retiens pour l'instant que le français renverse parfois le sens de la flèche.",
        },
        {
          b: "h",
          t: "Les mêmes connecteurs dans d'autres livres"
        },
        {
          b: "p",
          t: "Un même connecteur s'écrit de plusieurs façons selon les livres, les époques et les disciplines. Voici, connecteur par connecteur, les écritures que tu rencontreras ; toutes désignent la même table de vérité. Les signes qui changent de sens d'un domaine à l'autre viennent ensuite."
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Négation $¬p$",
              t: "~p (Peano, Russell), p̄ (barre au-dessus, algèbre de Boole), !p (programmation), Np (notation polonaise)."
            },
            {
              titre: "Conjonction $p ∧ q$",
              t: "p & q, p . q ou pq (juxtaposition), p · q, p && q (programmation), Kpq (polonaise)."
            },
            {
              titre: "Disjonction $p ∨ q$",
              t: "p v q (la lettre v, du latin vel), p + q (électronique), p || q (programmation), Apq (polonaise). Attention : « + » vaut parfois ou exclusif, voir plus bas."
            },
            {
              titre: "Implication $p → q$",
              t: "p ⊃ q (Peano, Russell, Whitehead), p ⇒ q (certains manuels, à réserver au métalangage ici), Cpq (polonaise)."
            },
            {
              titre: "Biconditionnel $p ↔ q$",
              t: "p ≡ q (Russell), p ⇔ q (certains manuels), Epq (polonaise)."
            },
            {
              titre: "Ou exclusif $p ⊕ q$",
              t: "p ⊻ q, p ≠ q, p ^ q (programmation : ou exclusif bit à bit), p + q modulo 2."
            },
            {
              titre: "Non-et et non-ou",
              t: "$p ↑ q$ : p | q (Sheffer, NAND). $p ↓ q$ : NOR, et le signe de Peirce. Chez Sheffer, la barre signifiait d'abord « ni… ni », c'est-à-dire notre $↓$."
            },
          ]
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les barres",
              t: "Une **barre au-dessus** d'une lettre (p̄) est une négation. La **barre verticale** « | » est le non-et de Sheffer (voir l'encadré sur la barre) ; elle veut dire « divise » en arithmétique et « ou bit à bit » en programmation."
            },
            {
              titre: "« + » et le point",
              t: "En électronique, « + » est le ou ($∨$) et le point ou la juxtaposition le et ($∧$) : 1 + 1 = 1. En algèbre de Boole modulo 2, « + » est au contraire le ou exclusif ($⊕$) : 1 + 1 = 0. La ligne « 1 + 1 » dit de quelle convention il s'agit."
            },
            {
              titre: "Les constantes",
              t: "$⊤$ et $⊥$ s'écrivent 1 et 0 dans les circuits et en algèbre de Boole, T et F ou true et false en programmation. Dans nos tables, V et F sont des **valeurs**, non des formules : ne les prends pas pour $⊤$ et $⊥$."
            },
            {
              titre: "Devant un signe inconnu",
              t: "Regarde ce qu'il relie. Entre deux **formules**, à l'intérieur d'une formule plus grande : un connecteur. Entre deux formules dans une phrase qui parle d'elles : une relation du métalangage (≡, ⊨, ⊢, ⇒). Entre des **ensembles** ou des nombres : ce n'est plus de la logique propositionnelle (⊃ et ⊂, + et ·)."
            }
          ]
        },
      ],
    },
    {
      id: "non-vf",
      titre: "Quand ce n'est pas un connecteur",
      blocs: [
        {
          b: "p",
          t: "Le français regorge de mots qui relient deux phrases sans être des connecteurs vérifonctionnels. Pour le savoir, on emploie le **test de substitution** : on remplace l'une des phrases par une autre de **même valeur de vérité** ; si la valeur du tout peut changer, le mot n'est pas vérifonctionnel.",
        },
        {
          b: "ex",
          titre: "« parce que »",
          t: [
            "« La route est mouillée parce qu'il a plu » est vraie. Remplaçons « il a plu » par une phrase qui a la même valeur (vraie), « Paris est en France » : « La route est mouillée parce que Paris est en France » est fausse. Les composantes ont gardé leur valeur, le tout a changé : « parce que » n'est pas vérifonctionnel.",
            "Sa table aurait un trou : dans la ligne V, V, rien ne dit si le tout est vrai ou faux ; il dépend du lien réel entre les deux faits.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause et ordre", t: "« parce que », « puisque », « donc » (qui marque une inférence), « avant que », « après que », « pendant que », « afin que » : la valeur du tout dépend du lien, du temps ou du but, pas seulement des valeurs." },
            { titre: "Attitudes", t: "« Marie croit que », « sait que », « veut que », « craint que » : « Marie croit que 2 + 2 = 4 » et « Marie croit que Paris est en France » ont des composantes vraies et peuvent avoir des valeurs différentes." },
            { titre: "Modalités", t: "« il est nécessaire que », « il est possible que », « il est probable que », « il est interdit que » : la modalité regarde au-delà de la valeur actuelle." },
          ],
        },
        {
          b: "p",
          t: "Ces expressions ne sont pas « illogiques » ; elles relèvent d'autres logiques, que d'autres chapitres de l'espace étudient : logiques modales, épistémiques, temporelles, déontiques, conditionnelles. La logique propositionnelle classique est le socle commun : elle ne traite que ce qui se calcule sur les valeurs de vérité.",
        },
        {
          b: "piege",
          titre: "« mais », « bien que » sont, eux, vérifonctionnels",
          t: "Il ne faut pas ranger « mais » avec « parce que ». « Mais » ne change pas la valeur de vérité d'une conjonction : on peut remplacer ses composantes par d'autres de même valeur sans changer celle du tout. Seul l'effet de contraste, qui n'entre pas dans les conditions de vérité, échappe à la formalisation.",
        },
        {
          b: "retenir",
          t: [
            "Test de substitution : changer une composante en une autre de même valeur ne doit pas changer la valeur du tout.",
            "« Parce que », « avant que », « croit que », « il est nécessaire que » échouent au test ; ils ne se traduisent pas par un connecteur de ce chapitre.",
            "« Mais », « bien que », « sans » réussissent : ce sont des $∧$ (avec une négation éventuelle).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["et", "ou", "imp"],
      type: "table",
      formules: ["p ∧ q", "p ∨ q", "p → q"],
      colonnes: "finales",
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["non", "ou"],
      type: "evaluer",
      formule: "¬(p ∨ q)",
      valuation: { p: false, q: false },
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["imp", "paradoxes"],
      type: "evaluer",
      formule: "p → q",
      valuation: { p: false, q: true },
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["imp"],
      type: "evaluer",
      formule: "p → q",
      valuation: { p: true, q: false },
    },
    {
      id: "c5",
      niveau: 2,
      notions: ["paradoxes", "imp"],
      type: "vraifaux",
      affirmation: "Si $p$ est faux, alors $p → q$ est vrai, quelle que soit la valeur de $q$.",
      juste: true,
      pourquoi: "L'implication n'est fausse que dans le cas antécédent vrai et conséquent faux. Si l'antécédent est faux, ce cas n'a pas lieu : c'est le principe « le faux implique tout ».",
    },
    {
      id: "c6",
      niveau: 2,
      notions: ["paradoxes", "constantes"],
      type: "vraifaux",
      affirmation: "La formule $p → ⊤$ est vraie quelle que soit la valeur de $p$.",
      juste: true,
      pourquoi: "Le conséquent $⊤$ est toujours vrai ; or une implication à conséquent vrai est vraie (le vrai est impliqué par tout).",
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["mais", "et"],
      type: "formaliser",
      phrase: "Il pleut mais je reste au sec.",
      dictionnaire: { p: "il pleut", q: "je reste au sec" },
      attendue: "p ∧ q",
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["mais", "et"],
      type: "formaliser",
      phrase: "Bien que Karim soit fatigué, il court.",
      dictionnaire: { p: "Karim est fatigué", q: "Karim court" },
      attendue: "p ∧ q",
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["mais", "non"],
      type: "formaliser",
      phrase: "Karim sort sans prendre de manteau.",
      dictionnaire: { p: "Karim sort", q: "Karim prend un manteau" },
      attendue: "p ∧ ¬q",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["conditions", "imp"],
      type: "formaliser",
      phrase: "Je réussirai seulement si je travaille.",
      dictionnaire: { r: "je réussis", t: "je travaille" },
      attendue: "r → t",
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["conditions"],
      type: "formaliser",
      phrase: "Tu auras ton dessert pourvu que tu finisses ta soupe.",
      dictionnaire: { s: "tu finis ta soupe", d: "tu as ton dessert" },
      attendue: "s → d",
    },
    {
      id: "c16",
      niveau: 2,
      notions: ["ou-excl", "xor"],
      type: "formaliser",
      phrase: "Le menu propose fromage ou dessert, pas les deux.",
      dictionnaire: { p: "on prend du fromage", q: "on prend un dessert" },
      attendue: "p ⊕ q",
    },
    {
      id: "c17",
      niveau: 2,
      notions: ["ou", "ou-excl"],
      type: "formaliser",
      phrase: "Ce billet est valable pour les étudiants ou pour les retraités.",
      dictionnaire: { p: "l'étudiant peut l'utiliser", q: "le retraité peut l'utiliser" },
      attendue: "p ∨ q",
    },
    {
      id: "c24",
      niveau: 2,
      notions: ["nand", "et"],
      type: "equivalence",
      a: "p ↑ q",
      b: "¬(p ∧ q)",
    },
    {
      id: "c25",
      niveau: 2,
      notions: ["nor", "ni-ni"],
      type: "equivalence",
      a: "p ↓ q",
      b: "¬p ∧ ¬q",
    },
    {
      id: "c27",
      niveau: 2,
      notions: ["xor", "ou-excl"],
      type: "table",
      formules: ["p ∨ q", "p ⊕ q"],
      colonnes: "finales",
    },
    {
      id: "c31",
      niveau: 2,
      notions: ["eq", "non"],
      type: "statut",
      formule: "p ↔ ¬p",
    },
    {
      id: "c35",
      niveau: 2,
      notions: ["nand", "vfonct"],
      type: "nombre",
      question: "Sur combien de lignes de sa table de vérité à quatre lignes la formule $p ↑ q$ est-elle vraie ?",
      reponse: 3,
      pourquoi: "La barre de Sheffer n'est fausse que sur la ligne où $p$ et $q$ sont tous deux vrais : elle est vraie sur les trois autres.",
    },
    {
      id: "c36",
      niveau: 2,
      notions: ["nor"],
      type: "nombre",
      question: "Sur combien de lignes de sa table à quatre lignes la formule $p ↓ q$ est-elle vraie ?",
      reponse: 1,
      pourquoi: "« Ni $p$ ni $q$ » n'est vraie que lorsque $p$ et $q$ sont tous deux faux : une seule ligne.",
    },
    {
      id: "c39",
      niveau: 2,
      notions: ["reciproque", "conditions"],
      type: "qcm",
      question: "Quelle est la réciproque de « Si un nombre est divisible par 4, alors il est pair » ?",
      options: [
        { t: "Si un nombre est pair, alors il est divisible par 4.", juste: true, pourquoi: "On échange l'antécédent et le conséquent, sans rien nier. Elle est d'ailleurs fausse (6)." },
        { t: "Si un nombre n'est pas pair, alors il n'est pas divisible par 4.", pourquoi: "C'est la contraposée, qui reste vraie." },
        { t: "Si un nombre n'est pas divisible par 4, alors il n'est pas pair.", pourquoi: "C'est l'inverse : on nie sans échanger." },
      ],
    },
    {
      id: "c43",
      niveau: 2,
      notions: ["mais"],
      type: "vraifaux",
      affirmation: "Dans « Elle est riche mais honnête », le mot « mais » ajoute une condition de vérité que $∧$ ne contient pas.",
      juste: false,
      pourquoi: "« Mais » ajoute un contraste, c'est-à-dire une suggestion, pas une condition de vérité : la phrase est vraie exactement quand elle est riche et honnête. On la formalise donc par $∧$.",
    },
    {
      id: "c44",
      niveau: 2,
      notions: ["ou", "ou-excl"],
      type: "vraifaux",
      affirmation: "Si $p$ et $q$ sont tous deux vrais, la formule $p ∨ q$ est vraie.",
      juste: true,
      pourquoi: "$∨$ est inclusif : il n'est faux que si les deux composantes sont fausses. C'est $⊕$ qui devient faux quand les deux sont vraies.",
    },
    {
      id: "c45",
      niveau: 2,
      notions: ["non-vf", "vfonct"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquels de ces mots, appliqués à deux phrases, ne sont pas vérifonctionnels ?",
      options: [
        { t: "« parce que »", juste: true, pourquoi: "Deux phrases vraies peuvent être reliées par un lien causal réel ou non : la valeur du tout n'est pas déterminée." },
        { t: "« mais »", pourquoi: "Il se comporte comme $∧$ pour la vérité : seul son effet de contraste n'entre pas dans les conditions de vérité." },
        { t: "« avant que »", juste: true, pourquoi: "« Il est parti avant que je n'arrive » dépend de l'ordre des événements, pas seulement de leur vérité." },
        { t: "« ni… ni… »", pourquoi: "C'est $↓$ : vrai exactement quand les deux composantes sont fausses." },
      ],
    },
    {
      id: "c48",
      niveau: 2,
      notions: ["causalite", "imp"],
      type: "vraifaux",
      affirmation: "$p → q$ signifie que $p$ est la cause de $q$.",
      juste: false,
      pourquoi: "L'implication matérielle ne regarde que les valeurs de vérité : elle est fausse seulement quand $p$ est vrai et $q$ faux, sans aucun lien causal requis.",
    },
    {
      id: "c52",
      niveau: 2,
      notions: ["non"],
      type: "qcm",
      question: "« Paul est grand » et « Paul est petit » sont-elles contradictoires ?",
      options: [
        { t: "Non : ce sont des contraires, car Paul peut être de taille moyenne.", juste: true, pourquoi: "Elles ne peuvent pas être vraies ensemble, mais peuvent être fausses ensemble. Seule « Paul n'est pas grand » est la contradictoire de « Paul est grand »." },
        { t: "Oui : si l'une est vraie, l'autre est fausse.", pourquoi: "C'est vrai, mais insuffisant : deux contradictoires ne peuvent pas non plus être fausses ensemble, et ici Paul peut n'être ni grand ni petit." },
        { t: "Oui : « petit » signifie « non grand ».", pourquoi: "« Petit » n'est pas la négation de « grand » : entre les deux, il y a les tailles moyennes." },
      ],
    },
    {
      id: "sy7",
      niveau: 2,
      notions: [
        "signes-imp"
      ],
      type: "qcm",
      question: "Dans les *Principia Mathematica* de Russell et Whitehead, que signifie « p ⊃ q » ?",
      options: [
        {
          t: "« si p, alors q » : c'est notre $p → q$.",
          juste: true,
          pourquoi: "Le fer à cheval ⊃ est l'ancienne écriture de l'implication matérielle, avec la même table."
        },
        {
          t: "« q est incluse dans p », comme en théorie des ensembles.",
          pourquoi: "C'est le sens de ⊃ dans un livre d'ensembles ; ici p et q sont des propositions, pas des ensembles."
        },
        {
          t: "« p ou q ».",
          pourquoi: "La disjonction s'écrit $∨$ (ou « v » chez Russell)."
        },
        {
          t: "« q est démontrable à partir de p ».",
          pourquoi: "C'est le rôle de ⊢, qui parle de démonstration ; ⊃ est un connecteur."
        }
      ]
    },
    {
      id: "sy9",
      niveau: 2,
      notions: [
        "signes-eq"
      ],
      type: "qcm",
      question: "Dans l'énoncé « $φ ≡ ψ$ ⇔ $φ ↔ ψ$ est une tautologie », que fait le signe ⇔ ?",
      options: [
        {
          t: "Il relie deux énoncés du métalangage et se lit « si et seulement si ».",
          juste: true,
          pourquoi: "⇔ est le « ssi » de la langue mathématique : il unit deux affirmations *sur* les formules."
        },
        {
          t: "Il est le connecteur du langage-objet, comme $↔$, et peut figurer dans une formule.",
          pourquoi: "Le connecteur du langage-objet est $↔$. Écrire ⇔ à l'intérieur d'une formule est une faute de langage."
        },
        {
          t: "Il note l'égalité de deux formules.",
          pourquoi: "L'égalité entre objets s'écrit =. Ici, aucune égalité n'est affirmée."
        },
        {
          t: "Il note la conséquence sémantique.",
          pourquoi: "La conséquence s'écrit ⊨ ; ⇔ unit deux énoncés, sans parler de valuations."
        }
      ]
    },
    {
      id: "sy12",
      niveau: 2,
      notions: [
        "signes-ou"
      ],
      type: "vraifaux",
      affirmation: "Les signes ⊕ et ⊻ désignent la même table de vérité, celle du ou exclusif.",
      juste: true,
      pourquoi: "⊻, XOR, « ^ » des langages de programmation, parfois ≢ entre deux formules : ce sont des écritures concurrentes du même connecteur, vrai quand les deux valeurs sont différentes."
    },
    {
      id: "sy14",
      niveau: 2,
      notions: [
        "ecritures"
      ],
      type: "qcm",
      question: "Dans un manuel d'électronique, une porte calcule « a + b » pour deux entrées valant 0 ou 1. Que vaut 1 + 1 ?",
      options: [
        {
          t: "1 : le « + » y note le ou ($a ∨ b$).",
          juste: true,
          pourquoi: "En algèbre de Boole des circuits, « + » est la somme logique, c'est-à-dire la disjonction : 1 ∨ 1 = 1."
        },
        {
          t: "2 : c'est l'addition ordinaire.",
          pourquoi: "Les valeurs n'ont que 0 et 1 ; 2 n'en fait pas partie."
        },
        {
          t: "0 : le « + » y note le ou exclusif.",
          pourquoi: "C'est le cas de l'addition modulo 2 (⊕), mais pas de la convention des circuits, où « + » est le ou inclusif."
        },
        {
          t: "0 : le « + » y note la conjonction.",
          pourquoi: "La conjonction est le produit, noté par un point ou une simple juxtaposition."
        }
      ]
    },
    {
      id: "sy15",
      niveau: 2,
      notions: [
        "ecritures"
      ],
      type: "qcm",
      question: "Lequel de ces signes est une écriture concurrente de la conjonction $∧$ ?",
      options: [
        {
          t: "&",
          juste: true,
          pourquoi: "Très répandu ; le point · de Russell et Whitehead et le produit de l'algèbre de Boole sont d'autres écritures."
        },
        {
          t: "∪",
          pourquoi: "C'est la réunion d'ensembles, qui correspond plutôt à la disjonction."
        },
        {
          t: "⊃",
          pourquoi: "C'est l'ancienne écriture de l'implication."
        },
        {
          t: "~",
          pourquoi: "Le tilde note la négation."
        }
      ]
    },
    {
      id: "sy18",
      niveau: 2,
      notions: [
        "constantes-notations"
      ],
      type: "qcm",
      question: "Quelle correspondance est la convention usuelle de l'algèbre de Boole et des circuits ?",
      options: [
        {
          t: "$⊤$ se note 1 et $⊥$ se note 0.",
          juste: true,
          pourquoi: "On note 1 le vrai, 0 le faux. Les lettres V et F, elles, sont les valeurs dans nos tables."
        },
        {
          t: "$⊤$ se note 0 et $⊥$ se note 1.",
          pourquoi: "C'est l'inverse de la convention usuelle."
        },
        {
          t: "$⊤$ et $⊥$ se notent V et F : ce sont les mêmes objets.",
          pourquoi: "V et F sont des valeurs de vérité ; $⊤$ et $⊥$ sont des formules, qui prennent respectivement la valeur V et la valeur F."
        },
        {
          t: "$⊥$ désigne toujours un connecteur à deux arguments.",
          pourquoi: "Les deux constantes n'ont aucun argument."
        }
      ]
    },
    {
      id: "c12",
      niveau: 3,
      notions: ["sauf-si"],
      type: "formaliser",
      phrase: "Nous irons à la plage à moins qu'il ne pleuve.",
      dictionnaire: { p: "il pleut", q: "nous allons à la plage" },
      attendue: "¬p → q",
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["sauf-si", "ou"],
      type: "formaliser",
      phrase: "Dépêche-toi, sinon tu seras en retard.",
      dictionnaire: { p: "tu te dépêches", q: "tu es en retard" },
      attendue: "¬p → q",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["ni-ni", "non"],
      type: "formaliser",
      phrase: "Ni Ali ni Sara ne viendront.",
      dictionnaire: { p: "Ali viendra", q: "Sara viendra" },
      attendue: "¬p ∧ ¬q",
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["ni-ni", "nand"],
      type: "formaliser",
      phrase: "Ali et Sara ne viendront pas tous les deux.",
      dictionnaire: { p: "Ali viendra", q: "Sara viendra" },
      attendue: "¬(p ∧ q)",
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["eq", "conditions"],
      type: "formaliser",
      phrase: "Un entier est pair si et seulement si son carré est pair.",
      dictionnaire: { p: "l'entier est pair", q: "son carré est pair" },
      attendue: "p ↔ q",
    },
    {
      id: "c19",
      niveau: 3,
      notions: ["xor", "eq"],
      type: "equivalence",
      a: "p ⊕ q",
      b: "¬(p ↔ q)",
    },
    {
      id: "c20",
      niveau: 3,
      notions: ["reciproque", "imp"],
      type: "equivalence",
      a: "p → q",
      b: "q → p",
    },
    {
      id: "c21",
      niveau: 3,
      notions: ["reciproque"],
      type: "equivalence",
      a: "p → q",
      b: "¬q → ¬p",
    },
    {
      id: "c22",
      niveau: 3,
      notions: ["reciproque"],
      type: "equivalence",
      a: "q → p",
      b: "¬p → ¬q",
    },
    {
      id: "c26",
      niveau: 3,
      notions: ["ni-ni", "non"],
      type: "equivalence",
      a: "¬p ∧ ¬q",
      b: "¬p ∨ ¬q",
    },
    {
      id: "c28",
      niveau: 3,
      notions: ["paradoxes", "imp"],
      type: "statut",
      formule: "p → (q → p)",
    },
    {
      id: "c29",
      niveau: 3,
      notions: ["paradoxes"],
      type: "statut",
      formule: "(p → q) ∨ (q → p)",
    },
    {
      id: "c30",
      niveau: 3,
      notions: ["constantes", "paradoxes"],
      type: "statut",
      formule: "⊥ → p",
    },
    {
      id: "c32",
      niveau: 3,
      notions: ["constantes", "et"],
      type: "equivalence",
      a: "p ∧ ⊤",
      b: "p",
    },
    {
      id: "c33",
      niveau: 3,
      notions: ["constantes", "ou"],
      type: "equivalence",
      a: "p ∨ ⊥",
      b: "p",
    },
    {
      id: "c34",
      niveau: 3,
      notions: ["xor", "vfonct"],
      type: "evaluer",
      formule: "p ⊕ q ⊕ r",
      valuation: { p: true, q: true, r: true },
    },
    {
      id: "c40",
      niveau: 3,
      notions: ["conditions"],
      type: "qcm",
      question: "« Le train partira seulement si tous les voyageurs sont montés. » Quelle formule exprime cette phrase ? ($p$ = « le train part », $q$ = « tous les voyageurs sont montés »)",
      options: [
        { t: "$p → q$", juste: true, pourquoi: "« Seulement si » introduit une condition nécessaire : si le train part, alors tous sont montés." },
        { t: "$q → p$", pourquoi: "Ce serait « le train partira si tous les voyageurs sont montés » : on aurait renversé la direction." },
        { t: "$p ↔ q$", pourquoi: "Ce serait « si et seulement si » ; la phrase ne dit pas que le départ est assuré quand tous sont montés." },
      ],
    },
    {
      id: "c41",
      niveau: 3,
      notions: ["sauf-si"],
      type: "qcm",
      question: "« Il neigera sauf si la température monte. » Parmi ces formules ($p$ = « il neige », $q$ = « la température monte »), laquelle est la lecture standard ?",
      options: [
        { t: "$¬q → p$", juste: true, pourquoi: "« Sauf si $q$ » : si ce n'est pas $q$, alors $p$. Elle équivaut à $q ∨ p$." },
        { t: "$q → ¬p$", pourquoi: "C'est une lecture renforcée tronquée : elle dit que si la température monte, il ne neige pas, ce que la phrase n'affirme pas dans la lecture standard." },
        { t: "$p → ¬q$", pourquoi: "Elle est équivalente à $q → ¬p$ : même défaut." },
      ],
    },
    {
      id: "c42",
      niveau: 3,
      notions: ["sauf-si", "ou-excl"],
      type: "vraifaux",
      affirmation: "La lecture standard de « $p$ à moins que $q$ » est équivalente à $p ∨ q$.",
      juste: true,
      pourquoi: "$¬q → p$ est fausse seulement quand $q$ est faux et $p$ faux, comme $p ∨ q$. La nuance qu'on entend parfois (« et si $q$, alors pas $p$ ») relève de la lecture renforcée $p ⊕ q$.",
    },
    {
      id: "c46",
      niveau: 3,
      notions: ["non-vf"],
      type: "vraifaux",
      affirmation: "« Marie croit que $p$ » est vraie dès que $p$ est vraie.",
      juste: false,
      pourquoi: "Marie peut ignorer $p$, ou croire une chose fausse. La valeur de « Marie croit que $p$ » ne se déduit pas de celle de $p$ : « croit que » n'est pas vérifonctionnel.",
    },
    {
      id: "c47",
      niveau: 3,
      notions: ["non-vf", "vfonct"],
      type: "qcm",
      question: "Pourquoi « La route est mouillée parce qu'il a plu » n'est-elle pas décrite par une table de vérité ?",
      options: [
        { t: "Quand les deux phrases sont vraies, le tout peut être vrai ou faux selon le lien réel entre elles.", juste: true, pourquoi: "La ligne V, V de la table n'a pas de valeur unique : elle dépend du lien causal, absent de la table." },
        { t: "Parce que « parce que » est une conjonction déguisée.", pourquoi: "Si c'était une conjonction, la phrase serait vraie dès que les deux sont vraies ; ce n'est pas le cas." },
        { t: "Parce que la pluie n'est pas une proposition.", pourquoi: "« Il a plu » est un énoncé vrai ou faux : c'est bien une proposition." },
      ],
    },
    {
      id: "c49",
      niveau: 3,
      notions: ["causalite", "paradoxes"],
      type: "qcm",
      question: "Que vaut, au sens de l'implication matérielle, « S'il pleut, alors 2 + 2 = 4 » ?",
      options: [
        { t: "Vraie, quelle que soit la météo.", juste: true, pourquoi: "Le conséquent est vrai : le vrai est impliqué par tout. Aucun lien entre la pluie et l'arithmétique n'est exigé." },
        { t: "Fausse, car la pluie ne cause pas l'arithmétique.", pourquoi: "C'est confondre l'implication avec la causalité, que la table ignore." },
        { t: "Vraie seulement s'il pleut.", pourquoi: "Le conséquent étant vrai, la phrase est vraie qu'il pleuve ou non." },
      ],
    },
    {
      id: "sy8",
      niveau: 3,
      notions: [
        "signes-imp"
      ],
      type: "vraifaux",
      affirmation: "Le signe ⊃ a le même sens dans un cours de logique de style Russell et dans un cours de théorie des ensembles.",
      juste: false,
      pourquoi: "En logique, p ⊃ q est une implication, avec les mêmes valeurs que $p → q$. En théorie des ensembles, A ⊃ B est l'inclusion renversée : B est une partie de A, soit « si x est dans B, alors x est dans A ». La flèche de l'implication va de A vers B dans le premier cas et de B vers A dans le second."
    },
    {
      id: "sy10",
      niveau: 3,
      notions: [
        "signes-eq"
      ],
      type: "vraifaux",
      affirmation: "Pour dire que $p ∧ q$ et $q ∧ p$ sont équivalentes, on peut écrire « p ∧ q = q ∧ p », puisque = est le signe de l'égalité.",
      juste: false,
      pourquoi: "Le signe = affirme l'identité de deux objets, et les deux formules sont deux écritures différentes. L'équivalence logique s'écrit $p ∧ q ≡ q ∧ p$. L'égalité n'est correcte qu'entre des valeurs : v($p ∧ q$) = v($q ∧ p$)."
    },
    {
      id: "sy11",
      niveau: 3,
      notions: [
        "signes-eq"
      ],
      type: "qcm",
      question: "Dans un livre ancien, tu lis « ¬(p ≡ q) ∨ r ». Comment le lire ?",
      options: [
        {
          t: "Comme $¬(p ↔ q) ∨ r$ : ici ≡ est le connecteur du biconditionnel, puisqu'il est à l'intérieur d'une formule.",
          juste: true,
          pourquoi: "Un signe qui s'écrit sous une négation et avant un ∨ est un connecteur. Chez Russell et Whitehead, ≡ est le biconditionnel."
        },
        {
          t: "Comme une affirmation sur $p$ et $q$ : « $p$ est logiquement équivalente à $q$ ».",
          pourquoi: "Une relation du métalangage ne se trouve jamais à l'intérieur d'une formule ni sous un connecteur."
        },
        {
          t: "Comme une faute d'écriture : ≡ ne peut jamais servir de connecteur.",
          pourquoi: "Chez Russell, Whitehead et d'autres, il le fait. Le lecteur doit s'adapter aux conventions du livre."
        },
        {
          t: "Comme l'égalité de $p$ et de $q$.",
          pourquoi: "L'égalité s'écrit =, et ne note pas un biconditionnel."
        }
      ]
    },
    {
      id: "sy13",
      niveau: 3,
      notions: [
        "signes-ou"
      ],
      type: "qcm",
      question: "« Ou bien tu viens, ou bien tu m'appelles. » Si rien n'interdit de faire les deux, quelle formalisation est la plus fidèle ?",
      options: [
        {
          t: "$p ∨ q$",
          juste: true,
          pourquoi: "Le « ou bien » du français n'est pas toujours exclusif : ici, venir et appeler restent compatibles, donc le ou inclusif convient."
        },
        {
          t: "$p ⊕ q$",
          pourquoi: "Ce serait imposer que tu fasses exactement l'un des deux. Le « ou bien » invite à cette lecture, mais le contexte ne l'impose pas."
        },
        {
          t: "$p ↔ q$",
          pourquoi: "Ce serait dire que tu viens exactement quand tu appelles : ce n'est pas le sens."
        },
        {
          t: "$p ↑ q$",
          pourquoi: "Ce serait dire « pas les deux », ce qui revient à exclure d'avoir fait les deux, sans exiger de faire l'un d'eux."
        }
      ]
    },
    {
      id: "sy16",
      niveau: 3,
      notions: [
        "sheffer-barre"
      ],
      type: "qcm",
      question: "En langage C, que calcule l'opérateur « a | b » sur des bits ?",
      options: [
        {
          t: "Un ou (a ∨ b).",
          juste: true,
          pourquoi: "En C, | est le ou bit à bit. Le non-et de Sheffer se programme avec un ET suivi d'un NON."
        },
        {
          t: "Un non-et, comme la barre de Sheffer.",
          pourquoi: "Le même trait vertical n'y a pas ce sens : le C ne parle pas de Sheffer."
        },
        {
          t: "Un ou exclusif.",
          pourquoi: "Le ou exclusif bit à bit est « ^ »."
        },
        {
          t: "Un et.",
          pourquoi: "Le et bit à bit est « & »."
        }
      ]
    },
    {
      id: "sy17",
      niveau: 3,
      notions: [
        "sheffer-barre"
      ],
      type: "vraifaux",
      affirmation: "Dans l'article de Sheffer (1913), la barre « | » note le non-et, comme dans l'usage moderne.",
      juste: false,
      pourquoi: "Dans sa version d'origine, Sheffer note plutôt par la barre le « ni… ni » (le non-ou). L'usage moderne a réservé « | » ou $↑$ au non-et et la flèche $↓$ au non-ou ; d'où l'importance de vérifier la table dans un livre ancien."
    },
    {
      id: "sy19",
      niveau: 3,
      notions: [
        "constantes-notations"
      ],
      type: "vraifaux",
      affirmation: "La ligne « 0 0 » d'une table de vérité de manuel d'informatique correspond à la ligne « F F » de nos tables.",
      juste: true,
      pourquoi: "0 y note le faux et 1 le vrai : c'est la même valuation. Seul l'ordre des lignes change souvent d'un livre à l'autre, car les manuels d'informatique commencent par la ligne tout à 0."
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["reciproque", "imp"],
      type: "equivalence",
      a: "¬(p → q)",
      b: "p ∧ ¬q",
    },
    {
      id: "c37",
      niveau: 4,
      notions: ["nand", "vfonct"],
      type: "reecrire",
      formule: "¬p",
      connecteurs: ["↑"],
      consigne: "Écris une formule équivalente à $¬p$ qui n'utilise que le connecteur $↑$ (et la lettre $p$).",
      indice: "Que vaut $p ↑ p$ ?",
    },
    {
      id: "c50",
      niveau: 4,
      notions: ["eq-meta", "eq"],
      type: "vraifaux",
      affirmation: "Les symboles $↔$ et $≡$ désignent la même chose : l'un est une écriture abrégée de l'autre.",
      juste: false,
      pourquoi: "$↔$ est un connecteur : $p ↔ q$ est une formule, vraie ou fausse selon la valuation. $≡$ est une relation du métalangage entre deux formules : $φ ≡ ψ$ dit que $φ ↔ ψ$ est vraie dans tous les cas.",
    },
    {
      id: "c51",
      niveau: 4,
      notions: ["eq-meta"],
      type: "qcm",
      question: "Quel lien y a-t-il entre $φ ≡ ψ$ et $φ ↔ ψ$ ?",
      options: [
        { t: "$φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est une tautologie.", juste: true, pourquoi: "Deux formules ont la même table exactement quand le biconditionnel qui les relie est vrai sur toutes les lignes." },
        { t: "$φ ≡ ψ$ si et seulement si $φ ↔ ψ$ est vraie pour une valuation au moins.", pourquoi: "Ce serait seulement dire que le biconditionnel est satisfiable : $p ↔ q$ l'est ($p$ et $q$ vraies) sans que $p ≡ q$." },
        { t: "Il n'y a aucun lien : ce sont deux notions indépendantes.", pourquoi: "Le lien est précisément ce théorème." },
      ],
    },
    {
      id: "c53",
      niveau: 4,
      notions: ["conditions", "imp"],
      type: "formaliser",
      phrase: "Tu peux sortir si tu as fini tes devoirs, mais seulement si tu as prévenu tes parents.",
      dictionnaire: { p: "tu peux sortir", d: "tu as fini tes devoirs", v: "tu as prévenu tes parents" },
      attendue: "(d → p) ∧ (p → v)",
    },
    {
      id: "c38",
      niveau: 5,
      notions: ["nor", "et"],
      type: "reecrire",
      formule: "p ∧ q",
      connecteurs: ["↓"],
      consigne: "Écris une formule équivalente à $p ∧ q$ qui n'utilise que le connecteur $↓$.",
      indice: "Nie d'abord chacune des lettres avec $↓$, puis combine les résultats.",
    },
    {
      id: "c54",
      niveau: 5,
      notions: ["xor", "eq"],
      type: "equivalence",
      a: "p ⊕ q ⊕ r",
      b: "(p ↔ q) ↔ r",
      explication: "$p ⊕ q ⊕ r$ est vraie quand un nombre impair de lettres sont vraies ; $(p ↔ q) ↔ r$ est vraie quand un nombre pair sont fausses, c'est-à-dire (avec trois lettres) un nombre impair de vraies. Les tables coïncident, même si la chaîne p ↔ q ↔ r sans parenthèses est refusée dans l'espace.",
    },
    {
      id: "c55",
      niveau: 5,
      notions: ["xor", "eq", "paradoxes"],
      type: "statut",
      formule: "(p ⊕ q) ⊕ (p ↔ q)",
      explication: "Comme $p ↔ q ≡ ¬(p ⊕ q)$, la formule a la forme $φ ⊕ ¬φ$, avec $φ$ égale à $p ⊕ q$ : elle est toujours vraie.",
    },
  ],
};
