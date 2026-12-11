import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

/** Un petit lexique : trois mots (un français, deux anglais) et les deux choses qu'ils désignent. */
const LEXIQUE = {
  domaine: ["mouton", "sheep", "mutton", "animal", "viande"],
  constantes: { a: "animal", b: "viande" },
  predicats: {
    F: ["mouton"],
    A: ["sheep", "mutton"],
    D: [
      ["mouton", "animal"],
      ["mouton", "viande"],
      ["sheep", "animal"],
      ["mutton", "viande"],
    ],
  },
};

export const langageEtSigne: Chapitre = {
  id: "langage-et-signe",
  titre: "Le langage et le signe",
  resume:
    "Présentation du domaine : qu'est-ce que le langage (vocabulaire et grammaire, langage humain et communication animale), les grandes questions de la philosophie du langage, le tournant linguistique, la réflexion indienne et grecque ; le signe (Platon, Aristote, Saussure : signifiant, signifié, arbitraire, valeur, langue et parole, synchronie et diachronie), la convention et la différance.",
  notions: [
    { id: "questions", nom: "Les grandes questions et les courants de la philosophie du langage" },
    { id: "histoire", nom: "Aux sources : l'Inde védique, Pāṇini, la Grèce, l'islam" },
    { id: "langage", nom: "Langage, langue, discours : un lexique et une grammaire" },
    { id: "animal", nom: "Langage humain et communication animale (Benveniste, Rousseau)" },
    { id: "origine", nom: "L'origine du langage : divine, conventionnelle, innée, sociale" },
    { id: "fonctions", nom: "Les fonctions du langage : décrire, agir, abstraire, argumenter" },
    { id: "formel", nom: "Langues naturelles, langues universelles et langages formels" },
    { id: "signe", nom: "Le signe : définition et typologie de Peirce (icône, indice, symbole)" },
    { id: "convention", nom: "Nature ou convention : Cratyle, Aristote, Hume, Lewis" },
    { id: "kalam", nom: "Le discours intérieur (kalām nafsī) et ses signes" },
    { id: "saussure-signe", nom: "Saussure : signifiant, signifié, arbitraire, immutabilité" },
    { id: "valeur", nom: "La valeur d'un signe et le système de la langue" },
    { id: "langue-parole", nom: "Langue et parole" },
    { id: "synchronie", nom: "Synchronie et diachronie" },
    { id: "axes", nom: "Les deux axes du langage : paradigmatique et syntagmatique" },
    { id: "semio", nom: "Sémiologie, sémiotique et fonction symbolique des choses" },
    { id: "tournant", nom: "Le tournant linguistique et la philosophie analytique" },
    { id: "differance", nom: "Derrida : différance, trace, archi-écriture" },
  ],
  sections: [
    {
      id: "questions",
      titre: "Questions et courants de la philosophie du langage",
      blocs: [
        {
          b: "p",
          t: "Tu parles depuis ta naissance, et pourtant presque rien de ce que tu fais en parlant n'est évident dès qu'on y regarde de près. Comment une suite de sons peut-elle valoir pour une montagne qui n'est pas là ? Pourquoi « Il pleut » est-il vrai un jour et faux le lendemain, alors que la phrase n'a pas changé ? Que fais-tu quand tu promets ? Une pensée existe-t-elle sans mots pour la porter ? Ce domaine du site ouvre ces questions, et ce chapitre en est le seuil : il pose ce qu'est le langage, ce qu'est un signe, et d'où viennent les outils que les chapitres suivants vont employer.",
        },
        {
          b: "def",
          titre: "philosophie du langage",
          t: [
            "La **philosophie du langage** est la partie de la philosophie qui prend le langage lui-même pour objet : sa nature, ce que signifier veut dire, la manière dont les mots se rapportent au monde, le rapport de la parole à la pensée, à la vérité et à l'action.",
            "Elle se distingue de la **linguistique**, qui décrit et explique empiriquement les langues (leurs sons, leurs mots, leur histoire). Les deux se touchent sans cesse : plusieurs chapitres de ce domaine, tirés de la *Philosophie du langage* du linguiste Albert Dauzat (1912), sont consacrés à la linguistique elle-même et portent la mention « (linguistique) » dans leur titre.",
          ],
        },
        { b: "h", t: "Les grandes questions" },
        {
          b: "p",
          t: "Voici la carte des problèmes. Chacun a son chapitre ; tu peux lire cette liste comme le plan du domaine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Comment définir et nommer ?", t: "Qu'est-ce qu'une bonne définition, et la signification d'un mot est-elle son usage ? Voir le chapitre « Définir, nommer, employer les mots »." },
            { titre: "Que signifient les termes du métier ?", t: "Le glossaire des mots de sens, de signe et de proposition (sème, assertion, déixis…). Voir le chapitre « Vocabulaire sémantique et sémiotique »." },
            { titre: "Comment les mots touchent-ils le monde ?", t: "Sens et référence chez Frege, noms propres, descriptions, indexicaux, vérité. Voir le chapitre « Sens, référence, vérité et signification »." },
            { titre: "Que prétend celui qui affirme ?", t: "Toute prédication émise prétend à la validité ; phrase et proposition, dimensions du langage. Voir « Prédication et prétention à la validité »." },
            { titre: "Que fait-on en parlant ?", t: "Promettre, ordonner, suggérer : actes de langage, implicature, fonctions de Jakobson. Voir « Actes de langage, implicature et communication »." },
            { titre: "Peut-on penser sans mots, traduire sans perte ?", t: "Langage et pensée, relativité linguistique, incommensurabilité, indétermination de la traduction. Voir « Langage, pensée, cognition et traduction »." },
            { titre: "La philosophie est-elle de la rhétorique ?", t: "Métaphore, exemple, déconstruction. Voir « Métaphore, exemple et rhétorique de la philosophie »." },
            { titre: "Que dit la linguistique ?", t: "Sept chapitres d'après Dauzat : naissance et courants, le mot et le changement de sens, la langue fait social, les sons et l'écriture, l'analogie et les emprunts, les dialectes et les familles de langues, la grammaire et la norme." },
          ],
        },
        {
          b: "rem",
          t: "La question de la **norme** (faut-il défendre la « pureté » de la langue contre les emprunts et les fautes ?) est un débat de société autant que de philosophie. Les puristes soutiennent que les changements nuisent à la pensée ; les descriptivistes répondent qu'ils sont inévitables et qu'il y en a toujours eu. Elle est traitée plus bas, dans le chapitre « Grammaire, logique et norme (linguistique) ».",
        },
        { b: "h", t: "Les grands courants du XXe siècle" },
        {
          b: "p",
          t: "Au XXe siècle, la philosophie du langage devient pour beaucoup la discipline centrale de la philosophie (voir plus loin le « tournant linguistique »). On y distingue de grandes manières de procéder, qui se répondent plus qu'elles ne s'ignorent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Langage idéal", t: "Frege, Russell, Carnap, le premier Wittgenstein : les langues naturelles masquent la forme logique des pensées ; il faut les analyser ou les remplacer par un langage formel rigoureux. Frege (1892) distingue dans un nom son **sens** (la manière dont l'objet est donné) et sa **référence** (l'objet désigné) : « l'étoile du soir » et « l'étoile du matin » ont la même référence, la planète Vénus, mais pas le même sens." },
            { titre: "Langage ordinaire", t: "Le second Wittgenstein, Ryle, Austin, Strawson : on comprend les mots en observant ce qu'on en fait dans la langue de tous les jours, non en la corrigeant." },
            { titre: "Pragmatique et intention", t: "Grice, Austin, Searle : signifier, c'est agir sur un auditeur et lui faire reconnaître une intention ; les mots servent à promettre, à asserter, à suggérer." },
            { titre: "Naturalisme et grammaire générative", t: "Quine, Chomsky : le langage est un phénomène naturel, étudié comme les autres ; la grammaire est un savoir mental réalisé dans le cerveau." },
            { titre: "Structuralisme", t: "Saussure, Jakobson, Benveniste : la langue est un système de différences, qu'on décrit par sa structure plus que par son histoire." },
            { titre: "Herméneutique et déconstruction", t: "Gadamer (*Vérité et méthode*, 1960), Derrida : comprendre, c'est interpréter, et le sens ne se laisse jamais fixer une fois pour toutes." },
          ],
        },
        {
          b: "def",
          titre: "philosophie analytique",
          t: "La **philosophie analytique** est le courant né au début du XXe siècle (Frege, Russell, Moore, Wittgenstein) pour lequel les problèmes philosophiques se clarifient par l'analyse logique du langage : la phrase, la proposition, la signification. Appliquée à l'esprit, elle revient à étudier la pensée à travers ce que disent les phrases (voir plus bas, le tournant linguistique).",
        },
        {
          b: "liste",
          items: [
            "Frege (1848-1925), Russell (1872-1970), Wittgenstein (1889-1951) : le langage idéal et la logique.",
            "Quine (1908-2000) : l'indétermination de la traduction.",
            "Austin (1911-1960) : le performatif ; Strawson (1919-2006) : la présupposition ; Grice (1913-1988) : l'implicature.",
            "Searle (né en 1932), Ducrot (né en 1930), Récanati (né en 1952) : la suite pragmatique.",
          ],
        },
        { b: "h", t: "Aux sources : l'Inde, la Grèce, l'islam" },
        {
          b: "p",
          t: "On croit parfois que la réflexion sur le langage naît en Europe au XXe siècle. Elle est bien plus ancienne, et elle est née au moins trois fois, presque indépendamment.",
        },
        {
          b: "histoire",
          titre: "L'Inde védique : la parole sacrée",
          t: [
            "Dans les textes védiques (le *Ṛgveda* se compose à partir du deuxième millénaire avant notre ère), la parole est sacrée : elle est personnifiée en une déesse, Vāc, et rapprochée du souffle. La tradition est orale ; on se méfie de l'écriture, accusée de figer la parole et de la dénaturer. Des techniques de récitation et de mémorisation très élaborées transmettent les hymnes sans une syllabe de changement.",
            "Rapproche cette méfiance de celle de Platon dans le *Phèdre* : dans les deux cas, la voix vivante est première et l'écrit vient après. Derrida y verra, à la fin de ce chapitre, un trait de toute la tradition occidentale.",
          ],
        },
        {
          b: "histoire",
          titre: "Pāṇini : la première grammaire formelle",
          t: [
            "Pāṇini (vers le Ve ou le IVe siècle avant notre ère ; la date exacte est incertaine) fixe le sanskrit classique dans l'*Aṣṭādhyāyī*, un traité d'environ quatre mille règles. Il décrit la formation des mots à partir de racines, de suffixes et d'affixes (morphologie) et classe les sons selon leur lieu et leur mode d'articulation (phonologie).",
            "Ses règles, explicites et ordonnées, ressemblent à celles d'une grammaire formelle moderne : Chomsky y a vu un précurseur. Le sanskrit (« langue bien apprêtée ») est la langue sacrée des Védas, réservée surtout aux brahmanes ; il s'oppose au prakrit, la langue parlée.",
          ],
        },
        {
          b: "p",
          t: "La Grèce y apporte l'enquête sur le rapport des mots aux choses (le *Cratyle* de Platon, *De l'interprétation* d'Aristote, les stoïciens), que la section sur le signe détaille. La tradition islamique, de son côté, s'interroge sur la signification (dalāla), sur l'imposition des mots (waḍʿ) et sur la parole divine : voir plus bas et le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ».",
        },
        {
          b: "retenir",
          t: [
            "La philosophie du langage étudie la signification, la référence, la vérité, l'action par la parole, et le rapport du langage à la pensée ; la linguistique décrit les langues.",
            "Trois grandes manières de procéder au XXe siècle : langage idéal, langage ordinaire, pragmatique ; à quoi s'ajoutent la grammaire générative, le structuralisme et l'herméneutique.",
            "La réflexion sur le langage est ancienne : Inde védique et Pāṇini, Grèce, islam.",
          ],
        },
      ],
    },
    {
      id: "langage",
      titre: "Qu'est-ce que le langage ? Langage humain et signaux animaux",
      blocs: [
        {
          b: "p",
          t: "Avant de demander ce que les mots signifient, il faut s'entendre sur ce qu'on appelle un langage. Le mot est large : on parle du langage des abeilles, du langage des fleurs, du langage informatique. Une définition précise aide à voir ce qui est partagé, et ce qui est propre à l'être humain.",
        },
        {
          b: "def",
          titre: "langage (vocabulaire et grammaire)",
          t: [
            "Un **langage** est un lexique et une grammaire : un **vocabulaire** (des mots, des signes qui nomment) et des **règles** qui disent à quelles catégories ces mots appartiennent et comment on les combine.",
            "La formule est volontairement sobre : elle convient à une langue naturelle, à un code, à un langage formel.",
          ],
        },
        {
          b: "ex",
          titre: "Un code est-il un langage ?",
          t: "Le code Morse a un lexique (des suites de points et de traits associées aux lettres) et des règles (écarts entre lettres, entre mots) : on peut y voir un langage au sens large. Un cri de douleur n'a ni lexique ni règle de combinaison : ce n'est pas un langage, c'est un signal.",
        },
        {
          b: "def",
          titre: "langage et langue",
          t: "Le **langage** est la faculté humaine de symboliser, d'exprimer et de communiquer par des signes. Une **langue** est un système particulier de signes et de règles (le français, l'arabe, le japonais), institué et stable, partagé par une communauté. On parle donc *du* langage de l'espèce, et *d'une* langue d'un peuple. La **parole**, qu'on retrouve chez Saussure, est l'usage qu'un individu fait de sa langue à tel moment.",
        },
        {
          b: "piege",
          titre: "Le langage n'est pas une langue",
          t: "« Le langage est-il une langue ? » : non, ou alors il faut préciser. Le premier est une capacité (on l'a ou non), la seconde un système appris (on parle *une* langue). Dire « le langage du corps » ou « le langage des fleurs » emploie le mot dans un sens figuré.",
        },
        {
          b: "rem",
          titre: "Et le « discours » ?",
          t: "Le mot vient du latin *discursus*, « course çà et là ». On en a tiré l'idée que le discours est un va-et-vient entre celui qui parle et ce dont il parle, entre interrogateur et interrogé, donc une relation plus complexe et plus dialectique qu'une affirmation d'autorité. Au sens courant, le discours est la langue en acte : une suite de phrases ordonnées à une fin.",
        },
        { b: "h", t: "Le langage des animaux" },
        {
          b: "p",
          t: "Les animaux communiquent : chants d'oiseaux, cris d'alarme, danse des abeilles. Est-ce du langage ? La question demande qu'on dise ce qu'on entend par langage, et c'est à ce titre qu'elle est philosophique. Voici deux thèses classiques, puis les données qui les mettent à l'épreuve.",
        },
        {
          b: "histoire",
          titre: "Benveniste et la danse des abeilles (1952)",
          t: [
            "Karl von Frisch (prix Nobel en 1973) décrit en 1950 la manière dont une abeille éclaireuse informe ses compagnes de l'endroit où se trouve la nourriture : elle exécute une danse dont la forme indique la direction et la distance. Émile Benveniste, dans « Communication animale et langage humain » (1952, repris dans *Problèmes de linguistique générale*), en tire une thèse précise.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "La danse transmet une information sur la direction et la distance de la nourriture, et provoque un comportement chez celles qui la voient : non une réponse verbale. (prémisse 1)",
            "Elle est invariable et ne se décompose pas en éléments qu'on pourrait recombiner. (prémisse 2)",
            "Il n'y a pas de dialogue : l'abeille qui reçoit le message ne le reprend pas par la même danse. (prémisse 3)",
            "Elle ne vaut que pour un seul contenu, la nourriture. (prémisse 4)",
            "Donc la danse est un code de signaux, non un langage au sens humain, qui suppose des signes composés, le dialogue et la possibilité de parler de tout. (conclusion)",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(L(x) → D(x))", "¬D(d)"],
          conclusion: "¬L(d)",
          legende: "Le cœur logique : si tout langage se décompose en éléments recombinables ($L(x)$ : x est un langage ; $D(x)$ : x se décompose), et si la danse $d$ ne se décompose pas, alors elle n'est pas un langage. C'est un *modus tollens* (voir le chapitre « Au-delà des propositions » de la logique « Logique des prédicats » pour le passage aux quantificateurs). Attention : il faut accepter le critère de la première prémisse.",
        },
        {
          b: "piege",
          titre: "La réserve de Benveniste, et ses limites",
          t: "Benveniste reconnaît lui-même que le code des abeilles est symbolique : ce n'est pas une réaction instinctive brute. Mais la fiche qui résume sa thèse simplifie : la danse a un codage plus riche qu'un signal unique (direction **et** distance), et le débat a continué avec les primates et les oiseaux. Les cris d'alarme des singes vervets distinguent par exemple le léopard, l'aigle et le serpent, ce qui ressemble à une référence à des sortes de choses ; les travaux sur le langage des signes enseigné aux singes (Washoe, dans les années 1960 et 1970) ont été vivement critiqués (Terrace, 1979) : ce qui y ressemble à une syntaxe n'est pas établi.",
        },
        {
          b: "histoire",
          titre: "Rousseau : la langue de convention est propre à l'homme",
          t: "Rousseau (*Essai sur l'origine des langues*, publié après sa mort en 1781, chapitre 1) pense que la langue de convention n'appartient qu'à l'homme, alors que le cri animal est instinctif. On en tire quatre traits du langage humain : il s'apprend, il a une grammaire, il combine à l'infini, il invente et progresse. La créativité dont parle Chomsky est le même point sous un nom moderne : un nombre infini de phrases à partir d'un nombre fini de règles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Langage humain", t: "Signes décomposables en éléments, grammaire, acquis par l'apprentissage, ouvert (on peut dire du nouveau), adaptable ; double articulation (André Martinet) : des unités significatives faites d'unités distinctives sans sens." },
            { titre: "Communication animale (le plus souvent)", t: "Signaux indécomposables, sans grammaire, innés, système fermé, un signal pour un sens ; mais des exceptions notables (vervets, primates, chants d'oiseaux) font l'objet de débats." },
          ],
        },
        {
          b: "rem",
          titre: "Signifier sans langage ?",
          t: "Paul Grice (« Meaning », 1957) distingue la signification *naturelle* (« ces taches signifient la rougeole ») de la signification *non naturelle* (je veux que tu croies quelque chose *parce que* tu reconnais mon intention). Grice n'affirme pas que les animaux sont incapables de signifier ; Jonathan Bennett (*Linguistic Behaviour*, 1976) discute justement ce que serait une communication animale qui remplisse ces intentions. Voir le chapitre « Actes de langage, implicature et communication ».",
        },
        {
          b: "retenir",
          t: [
            "Un langage : un lexique et une grammaire. Le langage est la faculté ; une langue est un système institué et partagé ; le discours est la langue en acte.",
            "Benveniste : la danse des abeilles est un code de signaux (invariable, non décomposable, sans dialogue, un seul contenu), non un langage. La thèse tient ou tombe avec le critère de langage choisi.",
            "Les traits qu'on propose du langage humain : apprentissage, grammaire, combinatoire illimitée, invention, double articulation.",
          ],
        },
      ],
    },
    {
      id: "origine-fonctions",
      titre: "Origine et fonctions du langage",
      blocs: [
        { b: "h", t: "D'où vient le langage ?" },
        {
          b: "p",
          t: "Les premières questions qu'on se pose sont des questions d'origine. D'où vient le langage ? Comment est-il apparu ? Pourquoi y a-t-il tant de langues ? Les animaux communiquent-ils comme nous ? Chacune relève d'une discipline différente : la linguistique, l'éthologie, l'anthropologie, la philosophie.",
        },
        {
          b: "histoire",
          titre: "1866 : une question interdite",
          t: "Les statuts de la Société de linguistique de Paris (fondée en 1865, statuts de 1866) écartent les communications sur l'origine du langage et sur la création d'une langue universelle : la question paraissait invérifiable et stérile. Elle est depuis revenue au premier plan, avec la biologie de l'évolution, la paléoanthropologie et les sciences cognitives. (Une source écrit « Société internationale de linguistique » : l'appellation est inexacte.) Pour l'attitude de Dauzat devant elle, voir le chapitre « Linguistique : naissance et courants (Dauzat) ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Origine divine", t: "Le langage a été donné à l'homme par Dieu. La thèse est ancienne dans toutes les traditions religieuses ; au XVIIIe siècle, le pasteur Johann Peter Süssmilch la défend, et Herder lui répond (1772) que le langage naît des facultés mêmes de l'homme." },
            { titre: "Convention", t: "Les mots sont posés par un accord, explicite ou tacite (Aristote, Hume). La section suivante la discute." },
            { titre: "Cri et onomatopée", t: "Le langage dériverait du cri naturel et de l'imitation des sons. Rousseau et Condillac (1746) y penchent ; les linguistes ont beaucoup raillé cette piste sans la réfuter entièrement." },
            { titre: "Disposition innée", t: "Steven Pinker (*L'Instinct du langage*, 1994, dans la ligne de Chomsky) : la faculté de langage est innée comme une disposition. Preuve avancée : des enfants sourds sans langue en créent une ; c'est le cas de la langue des signes du Nicaragua, née dans les années 1980 entre enfants sourds d'une école de Managua." },
            { titre: "Pression sociale (évolution)", t: "Le langage aurait été sélectionné parce qu'il sert à la vie sociale : Dessalles (voir plus bas) y voit l'argumentation et la lutte pour le prestige." },
          ],
        },
        {
          b: "histoire",
          titre: "La question dans la tradition islamique : tawqīf ou iṣṭilāḥ ?",
          t: [
            "Les juristes et les théologiens (uṣūliyyūn) posent la question à propos de l'imposition des mots (waḍʿ al-lugha) : les langues viennent-elles d'une **révélation** (tawqīf : Dieu a enseigné aux hommes les mots), d'une **convention** (iṣṭilāḥ : les hommes se sont accordés), d'un mélange des deux, ou faut-il **suspendre** le jugement (tawaqquf) faute de preuve décisive ? Le tawqīf s'appuie sur ce verset de la sourate al-Baqara (2:31) :",
            "« وَعَلَّمَ ءَادَمَ ٱلْأَسْمَآءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى ٱلْمَلَٰٓئِكَةِ فَقَالَ أَنۢبِـُٔونِى بِأَسْمَآءِ هَٰٓؤُلَآءِ إِن كُنتُمْ صَٰدِقِينَ » (Coran 2:31). Traduction : « Et Il enseigna à Adam tous les noms ; puis Il les présenta aux anges et dit : Informez-moi des noms de ceux-ci, si vous êtes véridiques. »",
            "Les tenants de la convention répondent que le verset peut vouloir dire que Dieu a donné à Adam la capacité de nommer, et non la liste des mots d'une langue. La lecture dépend donc de l'interprétation du verset, ce qui montre que le débat sur l'origine des langues touche à celui de l'exégèse.",
          ],
        },
        {
          b: "rem",
          titre: "La diversité des langues comme signe",
          t: "Le Coran compte la diversité des langues parmi les signes (āyāt) de Dieu : « وَمِنْ ءَايَٰتِهِۦ خَلْقُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱخْتِلَٰفُ أَلْسِنَتِكُمْ وَأَلْوَٰنِكُمْ » (Coran 30:22). Traduction : « Et parmi Ses signes : la création des cieux et de la terre, et la diversité de vos langues et de vos couleurs. » Le récit biblique de la tour de Babel (Genèse 11) présente au contraire la multiplicité des langues comme une division imposée aux hommes : ce sont deux manières de lire le même fait. Le verset ne donne ni théorie de l'origine des langues, ni solution à la question du tawqīf : il invite à voir dans la pluralité un objet de réflexion.",
        },
        {
          b: "histoire",
          titre: "La thèse de Dessalles : on parle pour argumenter",
          t: "Jean-Louis Dessalles (*Aux origines du langage*, 2000) soutient que le langage a évolué pour permettre de proposer des objectifs, de se faire reconnaître comme un leader et de répondre aux contestations : on parle pour argumenter, et la joute verbale est la scène où se joue le prestige.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le langage est coûteux à acquérir et à utiliser. (prémisse 1)",
            "Un coût de cette ampleur suppose un avantage de sélection. (prémisse 2)",
            "L'avantage est social : le prestige acquis en argumentant. (prémisse 3)",
            "Donc le langage a été sélectionné pour l'argumentation. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Une thèse spéculative",
          t: "La thèse est séduisante mais non démontrée : d'autres avantages sociaux (coopération, partage d'information, éducation) pourraient justifier le même coût. Le raisonnement est une inférence à la meilleure explication, dont la force dépend de ce qu'on sait des alternatives.",
        },
        { b: "h", t: "À quoi sert une langue ?" },
        {
          b: "p",
          t: "Si on laisse l'origine de côté et qu'on regarde les usages, on relève au moins trois finalités qu'on attend d'une langue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dire le réel avec précision", t: "Une langue doit permettre de décrire les choses sans équivoque." },
            { titre: "Communiquer malgré la diversité", t: "Elle doit permettre aux humains de se comprendre au-delà de la barrière des langues." },
            { titre: "Raisonner et faire de la science", t: "Elle doit porter des raisonnements rigoureux et des théories." },
          ],
        },
        {
          b: "p",
          t: "Rien ne garantit qu'une même langue soit optimale pour les trois fonctions. C'est l'origine de la recherche de langages spécialisés : les langages formels pour le raisonnement (voir le chapitre « Langage et métalangage » de la logique « Métathéorie »), les langues universelles pour la communication.",
        },
        {
          b: "histoire",
          titre: "Babel, volapük, espéranto",
          t: "Plusieurs langues ont été créées pour une communication universelle : le volapük (Johann Martin Schleyer, 1879) et l'espéranto (Ludwik Zamenhof, 1887), sans réussir à s'imposer ; l'anglais joue ce rôle de fait, pour des raisons économiques et politiques. Voir le chapitre « La langue, fait social et historique (linguistique) », section sur les langues internationales.",
        },
        { b: "h", t: "Faut-il une langue universelle pour la science ?" },
        {
          b: "p",
          t: "Si les langues naturelles sont imparfaites, pourquoi ne pas les remplacer, pour la science, par un langage rigoureux ? Leibniz en rêvait (la « caractéristique universelle »), Frege proposait l'idéographie, Carnap construisait des langages formels. L'objection suivante a l'intérêt de reconstruire ce qu'on perdrait.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une langue scientifique évolue avec l'expérience : une langue figée ne pourrait la suivre. (prémisse 1)",
            "Renoncer aux langues naturelles, c'est renoncer à habiter notre langue et au monde vécu. (prémisse 2)",
            "Le savoir scientifique n'épuise pas notre rapport au monde. (prémisse 3)",
            "Tout parler est ouvert à un infini de sens et à l'interprétation d'autrui. (prémisse 4)",
            "La science a besoin de la langue naturelle pour y découvrir et critiquer erreurs et préjugés. (prémisse 5)",
            "Donc le rêve d'une langue universelle scientifique est vain : la langue naturelle n'est pas une prison, mais la condition d'un retour critique sur soi. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument n'établit pas",
          t: "Il ne montre pas que les langages formels sont inutiles : il en montre la limite. Un langage formel est un outil excellent pour un domaine déterminé (arithmétique, logique) ; ce qu'on conteste, c'est qu'il puisse remplacer la langue commune comme lieu de la critique. Voir le chapitre « Langage et métalangage » (logique « Métathéorie »).",
        },
        { b: "h", t: "Décrire, agir, symboliser, argumenter" },
        {
          b: "p",
          t: "Quand on dit « le chat est sur le paillasson », on décrit un **état de choses**. C'est le premier modèle des fonctions du langage : la proposition est une image du fait (Wittgenstein, *Tractatus*, 1921, propositions 2 à 4) ; elle est vraie si le chat est bien sur le paillasson. Mais parler n'est pas seulement constater : on promet, on ordonne, on baptise. L'étude de cette seconde fonction est l'objet du chapitre « Actes de langage, implicature et communication ».",
        },
        {
          b: "piege",
          titre: "« L'animal cérémoniel » ne dit pas ce qu'on lui fait dire",
          t: "Une fiche de cours attribue à Wittgenstein une « fonction éthique » du langage : dire que le chat est sur le paillasson reviendrait à célébrer la communauté humaine, l'homme étant un « animal cérémoniel ». La formule vient en fait des *Remarques sur le Rameau d'or de Frazer* (rédigées entre 1931 et 1948) et concerne les **rites**, non le langage ; elle ne se trouve ni dans le *Tractatus* ni dans les *Recherches philosophiques*. L'idée qu'on peut en retenir est celle de la seconde philosophie de Wittgenstein : les mots ont un sens dans des **jeux de langage**, formes de vie partagées. Exemple des *Recherches* (1953, § 1) : « cinq pommes rouges » devient compréhensible dans un jeu d'achat. Cette thèse (« la signification est l'usage ») est développée dans le chapitre « Définir, nommer, employer les mots ».",
        },
        {
          b: "h",
          t: "Les mots généralisent",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« Arbre » s'applique à des arbres très différents. (prémisse 1)",
            "Ce n'est possible que si le mot désigne ce que ces arbres ont en commun. (prémisse 2)",
            "Donc les mots communs expriment des concepts généraux, et nous ne voyons dans chaque arbre qu'un exemplaire. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Cela fait du langage le fruit de la faculté d'abstraire. Bergson en tirera une critique : en rangeant les choses par ressemblance, le langage masque leur singularité (le chapitre « Langage, pensée, cognition et traduction » la discute). L'objection immédiate : on peut désigner l'individuel avec les noms propres et les descriptions définies (voir le chapitre « Les descriptions définies » de la logique « Logique libre »), et les concepts de la science précisent plus qu'ils n'appauvrissent.",
        },
        { b: "h", t: "Parler à autrui" },
        {
          b: "p",
          t: "Parler à quelqu'un, c'est le viser comme quelqu'un qui peut répondre. Husserl en tire une leçon pour l'intersubjectivité (*Méditations cartésiennes*, issues de conférences de 1929 et publiées d'abord en traduction française en 1931, cinquième méditation) : autrui n'est pas un objet parmi d'autres, il est un autre sujet. Une chose ne répond pas quand je lui parle ; autrui répond ; en lui parlant, je le vise comme sujet, qui me vise à son tour : la parole fonde une communauté. Chez Husserl, ce rôle revient d'abord à l'empathie (*Einfühlung*) et à la perception d'autrui par analogie avec soi ; le langage vient s'y greffer. La fiche en fait un argument sur la parole ; il faut lire cette reconstruction avec cette réserve.",
        },
        {
          b: "rem",
          titre: "Un socle commun : l'argumentation (apologétique)",
          t: "Les humains ne parlent pas la même langue, mais tous argumentent. Des traditions éloignées (indienne avec le Nyāya, grecque, arabe avec le manṭiq et l'art du débat, chinoise avec les mohistes) ont élaboré des règles de raisonnement voisines, sans être identiques. Ce fait soutient l'idée d'un fond rationnel commun, et c'est pourquoi on peut enseigner l'argumentation. Pour une réflexion d'apologétique : le débat rationnel entre croyants et non-croyants repose sur ce socle, ce qui n'impose pas de gagner tout débat mais d'en respecter les règles communes (voir le chapitre « Construire un argument » de la logique « Argumentation formelle »).",
        },
        {
          b: "retenir",
          t: [
            "Origines proposées : divine, conventionnelle, cri et onomatopée, disposition innée (Pinker), pression sociale (Dessalles). Aucune n'est démontrée ; en islam, on parle de tawqīf, iṣṭilāḥ, mélange ou suspension.",
            "Trois finalités d'une langue : dire le réel, se comprendre, raisonner. Il n'est pas sûr qu'une seule langue les remplisse toutes, d'où les langages formels et les langues universelles.",
            "Le langage décrit, mais agit aussi ; il généralise ; il nous adresse à autrui.",
          ],
        },
      ],
    },
    {
      id: "signe",
      titre: "Le signe : nature et convention (Cratyle, Aristote, Hume)",
      blocs: [
        {
          b: "def",
          titre: "signe",
          t: [
            "Un **signe** est un objet matériel (un son, un trait, un geste) qui tient lieu d'autre chose et le fait venir à l'esprit, même si cette chose est absente.",
            "La formule est ancienne. Augustin (*De la doctrine chrétienne*, II, 1) définit le signe comme une chose qui, outre l'impression qu'elle fait sur les sens, fait venir à la pensée autre chose. La tradition arabe du manṭiq dit de la signification (dalāla) qu'elle est la propriété d'une chose telle que, quand on la connaît, on connaît une autre chose : on retrouve la même idée par un autre chemin.",
          ],
        },
        {
          b: "formule",
          f: "∀x(S(x) → ∃y T(x, y))",
          l: "po",
          legende: "Tout signe tient lieu de quelque chose : $S(x)$, x est un signe ; $T(x, y)$, x tient lieu de y.",
        },
        {
          b: "rem",
          titre: "Le manṭiq a déjà classé les significations",
          t: "Le manṭiq distingue la signification verbale ou non, et, selon le lien, conventionnelle (waḍʿiyya), naturelle (ṭabʿiyya) ou rationnelle (ʿaqliyya) ; il isole aussi les trois manières de signifier d'un mot (correspondance, inclusion, implication), et il traite le rapport entre mot (lafẓ) et sens (maʿnā). Voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ». On ne le répète pas ici : le présent chapitre s'intéresse au signe en général et à ses théoriciens occidentaux.",
        },
        { b: "h", t: "La typologie de Peirce" },
        {
          b: "p",
          t: "Charles Sanders Peirce (1839-1914) classe les signes d'après le lien qui les unit à ce dont ils tiennent lieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Icône", t: "Le signe **ressemble** à la chose : un portrait, une carte, un plan de ville." },
            { titre: "Indice", t: "Le signe est lié à la chose par une **connexion de fait** (cause, contiguïté) : la fumée pour le feu, une empreinte pour un pied." },
            { titre: "Symbole", t: "Le signe est lié à la chose par une **convention** ou une règle : le mot « arbre », un panneau de sens interdit." },
          ],
        },
        {
          b: "piege",
          titre: "Un même objet est souvent plusieurs types à la fois",
          t: "Un plan de ville est une icône (il reproduit des rapports de position) mais aussi, en partie, un symbole (la couleur et les signes de la légende sont conventionnels). La typologie classe des *fonctions* d'un signe, non des objets en bloc.",
        },
        {
          b: "p",
          t: "Les Stoïciens avaient déjà trois éléments : le signifiant (le son), ce qui est signifié (un contenu de pensée qu'ils nomment *lekton*) et la chose (voir par exemple Sextus Empiricus, *Contre les logiciens*, II, 11-12). Ogden et Richards (*The Meaning of Meaning*, 1923) en font un « triangle » : le symbole, la pensée ou référence, et le référent. Cette distinction de la chose et du contenu mental est la clé de tout ce qui suit.",
        },
        { b: "h", t: "Nature ou convention ? Le Cratyle" },
        {
          b: "histoire",
          titre: "Platon, Cratyle (IVe siècle avant notre ère)",
          t: [
            "Le dialogue oppose Cratyle, pour qui les noms sont justes **par nature** (ils ressemblent aux choses, et le nom d'une chose en révèle l'essence), et Hermogène, pour qui ils sont justes **par convention**, n'importe quel nom pouvant être donné par usage ou par accord. Socrate examine les deux thèses sans tout accorder à aucune. Il fait du nom un instrument pour enseigner et pour distinguer l'essence des choses, il se livre à de longues étymologies, puis reconnaît que la convention et l'usage ont une part dans les noms, et qu'on ne peut connaître les choses *à travers les noms* sans cercle.",
            "Platon prend ici le **nom propre** comme archétype du signe linguistique : c'est le cas où l'on voit le mieux le lien entre le mot et son porteur. Pour la suite de la discussion sur les noms propres, voir le chapitre « Sens, référence, vérité et signification ».",
          ],
        },
        {
          b: "histoire",
          titre: "Aristote, De l'interprétation, 1 et 2",
          t: [
            "Aristote (*De l'interprétation*, 1) écrit que les sons émis par la voix sont les symboles des états de l'âme, et les mots écrits les symboles des sons ; l'écriture et les sons diffèrent d'un peuple à l'autre, mais les états de l'âme sont identiques chez tous, comme les choses dont ils sont les ressemblances. Au chapitre 2, le nom est « un son significatif par convention ».",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les mots signifient des états mentaux (les « affections de l'âme »). (prémisse 1)",
            "Ces états sont universels et reçoivent des choses leur forme (ils les ressemblent). (prémisse 2)",
            "Donc les langues diffèrent par les sons, non par le sens. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Deux objections",
          t: "D'abord, un concept abstrait (justice, nombre) n'a pas de forme sensible que l'âme reçoive en ressemblance. Ensuite, si les représentations sont privées (comme le pensent les modernes), comment la communication est-elle possible ? Ces deux difficultés expliquent le chemin qui mène de la théorie des images mentales aux théories de l'usage (Wittgenstein) et du sens public (Frege).",
        },
        {
          b: "histoire",
          titre: "Une doctrine de la parole intérieure en islam : kalām nafsī",
          t: "La théologie ashʿarite reprend, sur un autre plan, l'idée d'un contenu intérieur indiqué par des signes. Le **kalām nafsī** est la « parole de l'âme » : un sens (maʿnā) qui existe dans l'âme de celui qui parle, et que la parole prononcée et l'écriture ne font qu'indiquer. Al-Bāqillānī (m. 403/1013, *al-Inṣāf*) y voit la vraie parole. La doctrine permet de dire que le Coran, en tant que parole de Dieu (kalām Allāh), est incréé, tandis que les sons récités par les hommes sont créés ; les muʿtazilites la rejettent. Le rapprochement avec Aristote est une analogie de structure (parole, signes, sens intérieur), non une filiation. La doctrine est examinée de près dans le chapitre « Langage, pensée, cognition et traduction ».",
        },
        { b: "h", t: "Qui a posé la convention ?" },
        {
          b: "p",
          t: "Si les mots sont conventionnels, qui a convenu ? Contre un conventionnalisme naïf, on oppose cet argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si les mots tiennent leur sens d'une convention explicite, il faut qu'on ait convenu. (prémisse 1)",
            "Convenir exige un langage pour énoncer les termes du contrat. (prémisse 2)",
            "Donc il faut déjà un langage pour fonder le langage : régression. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Deux réponses classiques : la convention peut être **tacite** (Hume), ou le langage peut reposer sur une disposition **innée** (Pinker, voir plus haut). Le conventionnalisme n'est donc pas réfuté, mais sa forme explicite l'est.",
        },
        {
          b: "histoire",
          titre: "Hume : les deux rameurs",
          t: [
            "Hume (*Traité de la nature humaine*, III, ii, 2, 1740) prend l'exemple de deux hommes qui tirent sur les rames d'un bateau : ils le font d'un commun accord, sans que l'un ait promis quoi que ce soit à l'autre. La convention naît de l'intérêt commun, que chacun ressent chez l'autre, et elle est exprimée par des signes de conduite. Il en va de même, ajoute-t-il, des langues, qui s'établissent peu à peu par des conventions humaines sans aucune promesse.",
            "David Lewis (*Convention*, 1969) en donne une théorie rigoureuse : une convention est une régularité de comportement que chacun suit parce qu'il attend des autres qu'ils la suivent, et qui est de savoir commun. Voir, pour ce savoir commun, le chapitre « Connaissance commune et distribuée » de la logique « Logique épistémique ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "Signe : un objet matériel qui tient lieu d'autre chose. Peirce : icône (ressemblance), indice (connexion de fait), symbole (convention).",
            "Platon (*Cratyle*) : noms par nature ou par convention ; Aristote : le nom est un son significatif par convention, qui signifie des états de l'âme identiques chez tous.",
            "La convention n'est pas un contrat : Hume (les rameurs), Lewis (régularité de savoir commun).",
            "Kalām nafsī : parole intérieure indiquée par la parole et l'écriture (doctrine ashʿarite).",
          ],
        },
      ],
    },
    {
      id: "saussure",
      titre: "Saussure : signifiant, signifié, valeur, langue et parole",
      blocs: [
        {
          b: "histoire",
          titre: "Ferdinand de Saussure (1857-1913)",
          t: "Né à Genève, Saussure fait de la linguistique une discipline autonome, dont l'objet est la langue en elle-même et pour elle-même. Il n'a pas publié son *Cours de linguistique générale* : il est rédigé en 1916 par ses élèves Charles Bally et Albert Sechehaye, à partir de notes prises à trois cours donnés entre 1906 et 1911 (avec les notes d'Albert Riedlinger). Ce qu'on lit comme « la pensée de Saussure » est donc une reconstruction par ses disciples, et les spécialistes l'ont confrontée depuis aux manuscrits.",
        },
        {
          b: "def",
          titre: "signe linguistique (Saussure)",
          t: "Pour Saussure, le **signe linguistique** unit un **signifiant** (l'image acoustique : la suite de sons, de lettres, de gestes) et un **signifié** (le concept évoqué). Les deux sont indissociables, comme le recto et le verso d'une feuille de papier.",
        },
        {
          b: "piege",
          titre: "Le signifié n'est pas « ce que le mot désigne »",
          t: "Dans « arbre », le signifié est le **concept** d'arbre, et non la chose. La chose (tel arbre dans le jardin) est le **référent**. Une fiche de cours qui écrit « le signifié, c'est ce que le mot désigne » confond le concept et la chose. Il faut en distinguer encore le **sens** (*Sinn*) de Frege, qui n'est ni le signifié saussurien, ni le référent : il est la manière dont le référent est donné (voir le chapitre « Sens, référence, vérité et signification »).",
        },
        {
          b: "def",
          titre: "arbitraire du signe",
          t: "Le lien du signifiant au signifié est **arbitraire**, ou immotivé : rien, dans la suite de sons « sœur », n'évoque une sœur. La preuve en est la diversité des langues (*sister*, *Schwester*).",
        },
        {
          b: "formule",
          f: "∀x∀y(D(x, y) → ¬R(x, y))",
          l: "po",
          legende: "L'arbitraire absolu : aucun mot ne ressemble à ce qu'il désigne ($D(x, y)$, x désigne y ; $R(x, y)$, x ressemble à y). Cratyle en affirme le contraire ; Saussure sait qu'il faut traiter les cas gênants.",
        },
        {
          b: "p",
          t: "Objections : les onomatopées, les mots dérivés, un certain symbolisme sonore. Réponse de Saussure : les onomatopées sont des exceptions, et même elles varient d'une langue à l'autre (« ouaf » en français, « wouf » ou « bow-wow » ailleurs) : ce sont des imitations conventionnalisées, non des copies du son. Dire que l'arbitraire est vrai pour la plupart des mots suffit à sa thèse ; la formule ci-dessus la serait pour tous, ce qui est plus fort, et plus discutable.",
        },
        {
          b: "piege",
          titre: "Arbitraire ne veut pas dire libre",
          t: "Si le signe est arbitraire, chacun peut-il choisir le mot qu'il veut ? Non. Le signe est arbitraire *par rapport à la chose*, mais il est **imposé à l'individu** par la communauté : c'est son **immutabilité**. L'individu ne peut pas changer un signe, et pourtant les signes changent avec le temps, lentement, sous l'effet de la masse des locuteurs (**mutabilité**). Voir le chapitre « La langue, fait social et historique (linguistique) ».",
        },
        { b: "h", t: "La valeur" },
        {
          b: "p",
          t: "La pensée, avant la langue, est une masse indistincte ; le flux des sons l'est aussi. La langue découpe à la fois la pensée (en signifiés) et la masse sonore (en signifiants), et établit entre eux des correspondances. Le signifié seul n'est rien ; le signifiant seul non plus : c'est leur union, en vertu de valeurs déterminées, qui constitue la langue. Un signe n'a de **valeur** que par sa différence avec les autres.",
        },
        {
          b: "ex",
          titre: "Mouton, sheep, mutton",
          t: "En français, « mouton » désigne l'animal et la viande qu'on en tire. En anglais, deux mots se partagent la tâche : *sheep* pour l'animal, *mutton* pour la viande servie. Le mot français peut avoir la même signification que *sheep*, mais il n'en a pas la valeur : sa valeur dépend de ce que le système français ne distingue pas à cet endroit.",
        },
        {
          b: "evaluateur-po",
          structure: LEXIQUE,
          formules: [
            "∃x(F(x) ∧ D(x, a) ∧ D(x, b))",
            "∃x(A(x) ∧ D(x, a) ∧ D(x, b))",
            "∀x(A(x) → ∃y D(x, y))",
            "∀x(D(x, a) → D(x, b))",
            "∃x∃y(A(x) ∧ A(y) ∧ x ≠ y ∧ D(x, a) ∧ D(y, b))",
          ],
          legende: "Le lexique du français (F) et celui de l'anglais (A) : $D(x, y)$ signifie que le mot x désigne y ; $a$ est l'animal, $b$ la viande. Touche chaque formule : un seul mot français couvre ce que deux mots anglais découpent.",
        },
        {
          b: "argument",
          premisses: ["∃x(F(x) ∧ D(x, a) ∧ D(x, b))", "∀x(A(x) → ¬(D(x, a) ∧ D(x, b)))"],
          conclusion: "∃x∃y(F(x) ∧ A(y) ∧ x ≠ y ∧ D(x, a) ∧ D(y, a))",
          legende: "On ne conclut rien de mystérieux : la conclusion dit seulement qu'il y a deux mots distincts, l'un français et l'autre anglais, pour désigner l'animal. Ce qu'ils ne partagent pas, c'est le découpage autour d'eux, c'est-à-dire leur valeur.",
        },
        {
          b: "def",
          titre: "valeur",
          t: "La **valeur** d'un signe est la place qu'il occupe dans le système de la langue : elle vient du réseau de ses relations avec les autres signes, non d'une nature propre.",
        },
        {
          b: "histoire",
          titre: "L'analogie du jeu d'échecs",
          t: [
            "Saussure compare la langue à un jeu d'échecs. La valeur d'une pièce dépend de sa position dans l'état actuel de la partie, non de l'histoire des coups ; la matière de la pièce est indifférente (on peut remplacer un fou en bois par un bouchon, tant qu'on lui donne la même valeur). Les mots et leurs sens sont organisés les uns par rapport aux autres comme ces pièces ; les signes deviennent de pures formes dessinant un système.",
            "Cette analogie annonce un thème de la logique : un système formel est lui aussi un jeu de symboles dont la valeur tient aux règles, non à ce que les symboles seraient en dehors du système (voir Hilbert, dans le chapitre « Langage et métalangage » de la logique « Métathéorie »).",
          ],
        },
        { b: "h", t: "Langue et parole" },
        {
          b: "def",
          titre: "langue et parole",
          t: [
            "La **langue** est le système de signes partagé, produit social que l'individu enregistre passivement, sans pouvoir le changer. La **parole** est l'usage individuel de la langue : un acte de volonté et d'intelligence, les phrases effectivement prononcées.",
            "En séparant la langue de la parole, dit Saussure, on sépare du même coup ce qui est social de ce qui est individuel, et ce qui est essentiel de ce qui est accessoire.",
          ],
        },
        {
          b: "ex",
          titre: "« Il pleut »",
          t: "Quand je prononce « il pleut », la prononciation, ici et maintenant, est de la **parole** ; la règle qui rend la phrase possible (le sujet impersonnel, le verbe, l'ordre des mots) est de la **langue**.",
        },
        {
          b: "rem",
          t: "Chomsky retrouvera la distinction sous les noms de **compétence** (le savoir grammatical intériorisé du locuteur) et de **performance** (ce qu'il fait effectivement de ce savoir), dans les *Aspects de la théorie syntaxique* (1965). Les deux couples ne se recouvrent pas : la langue de Saussure est sociale, la compétence de Chomsky est individuelle et mentale.",
        },
        { b: "h", t: "Synchronie et diachronie" },
        {
          b: "def",
          titre: "synchronie et diachronie",
          t: [
            "Le point de vue **diachronique** étudie l'évolution historique d'une langue dans le temps (étymologie, évolutions phonétiques, sémantiques, lexicales, syntaxiques). Le point de vue **synchronique** étudie un état de langue à un moment donné, comme un système où chaque élément se définit par ses relations aux autres.",
            "Saussure ne nie pas l'évolution : il juge qu'on ne peut en rendre compte scientifiquement qu'en séparant les deux points de vue. La langue possède une dimension analysable en dehors de la durée.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Diachronique", t: "Le latin *cattus* devient *chat*. L'étymologie d'un mot. La mutation d'un son." },
            { titre: "Synchronique", t: "En français actuel, *chat* s'oppose à *chien* et à *chatte* : on décrit le réseau de différences d'un état de langue." },
          ],
        },
        { b: "h", t: "Deux axes : le paradigme et le syntagme" },
        {
          b: "p",
          t: "Roman Jakobson (1896-1982), dans les *Essais de linguistique générale* (1963), prolonge Saussure : le langage fonctionne selon deux opérations. La **sélection** (l'axe **paradigmatique**) consiste à choisir un mot dans une classe de mots substituables : dans « l'enfant dort », on peut choisir « court », « rit ». La **combinaison** (l'axe **syntagmatique**) consiste à enchaîner les mots choisis suivant les règles de la syntaxe. Toute phrase résulte des deux.",
        },
        {
          b: "rem",
          t: "Une fiche subdivise l'axe paradigmatique en « vertical » et « horizontal », ce qui est confus. À retenir seulement : sélection (paradigme) et combinaison (syntagme). Dans « le chat dort », remplacer *chat* par *chien* joue sur l'axe paradigmatique ; changer l'ordre des mots joue sur l'axe syntagmatique. Jakobson en tirera une théorie de la métaphore (fondée sur la sélection) et de la métonymie (fondée sur la combinaison), qu'on retrouve dans le chapitre « Métaphore, exemple et rhétorique de la philosophie ».",
        },
        {
          b: "retenir",
          t: [
            "Signe saussurien : signifiant (image acoustique) + signifié (concept) ; le signifié n'est pas la chose, qui est le référent.",
            "Arbitraire (immotivé) ne veut pas dire libre : le signe est imposé par la communauté (immutabilité) et change pourtant lentement (mutabilité).",
            "Valeur : la place dans le système ; exemple *mouton* contre *sheep*/*mutton* ; analogie des échecs.",
            "Langue (sociale, système) contre parole (individuelle, acte) ; synchronie (un état de langue) contre diachronie (l'évolution).",
            "Jakobson : deux axes, paradigmatique (sélection) et syntagmatique (combinaison).",
          ],
        },
      ],
    },
    {
      id: "semiologie",
      titre: "Sémiologie et sémiotique",
      blocs: [
        {
          b: "def",
          titre: "sémiologie et sémiotique",
          t: [
            "La **sémiologie** (du grec *sêmeion*, « signe », et *logos*, « discours ») est, selon Saussure, la science qui étudie « la vie des signes au sein de la vie sociale » (*Cours*). La **sémiotique** est le nom que Peirce donne à l'étude des signes. Les deux mots désignent aujourd'hui l'étude des systèmes de signes, verbaux (les langues) et non verbaux (code de la route, vêtements, gestes).",
            "L'environnement humain est codé : comprendre un message, c'est (dans cette perspective) le **décoder** selon un code partagé.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Saussure : un signe à deux faces", t: "Signifiant et signifié, dans un système social ; la linguistique n'est qu'une partie de la sémiologie, qui l'inclut." },
            { titre: "Peirce : un signe à trois termes", t: "Le signe (representamen), son objet, et l'interprétant, effet du signe dans l'esprit de celui qui l'interprète. La **sémiose** est cette action du signe, qui peut se continuer à l'infini (un interprétant devient lui-même signe)." },
          ],
        },
        {
          b: "piege",
          titre: "Comprendre n'est pas toujours décoder",
          t: "Le modèle du code est un point de départ, non une théorie complète : je comprends souvent plus que le code ne dit, en m'appuyant sur ce que je suppose que tu veux dire. Grice (implicature) et la pragmatique l'ont montré. Voir le chapitre « Actes de langage, implicature et communication ».",
        },
        { b: "h", t: "Un métalangage" },
        {
          b: "p",
          t: "La sémiologie est un **discours sur le discours** : un langage qui parle d'un langage. On appelle **métalangage** un langage dans lequel on parle d'un autre, le **langage-objet**. Un dictionnaire est écrit dans un métalangage : ses définitions parlent des mots. La distinction du langage-objet et du métalangage est précisée par la logique (voir les chapitres « Langage et métalangage » de la logique « Métathéorie » et « Tarski et la hiérarchie des langages » de la logique « Paradoxes et vérité »).",
        },
        { b: "h", t: "Les choses parlent : fonction d'usage et fonction symbolique" },
        {
          b: "p",
          t: "Un objet **sert** (fonction d'usage) et **signifie** (fonction symbolique). Un vêtement tient chaud, mais le choix de la couleur et de la coupe dit un rang, une époque, un milieu. Une chaise, une table, un toit disent aussi quelque chose du milieu socio-culturel qui les a produits. C'est de cette fonction symbolique que naît la sémiologie des objets (Barthes, *Mythologies*, 1957 ; *Éléments de sémiologie*, 1964).",
        },
        {
          b: "rem",
          t: "La distinction entre usage et symbole est de Barthes plus que de Saussure ; le *Cours* ne parle que de signes. Barthes parle de « fonction-signe » : l'objet d'usage devient signe dès qu'on en fait quelque chose.",
        },
        {
          b: "retenir",
          t: [
            "Sémiologie (Saussure) et sémiotique (Peirce) étudient les signes, verbaux et non verbaux ; la première est d'abord dyadique, la seconde triadique (signe, objet, interprétant).",
            "Un dictionnaire parle en métalangage ; comprendre un message n'est pas seulement le décoder.",
            "Les objets servent et signifient (Barthes).",
          ],
        },
      ],
    },
    {
      id: "tournant",
      titre: "Le tournant linguistique et la philosophie analytique",
      blocs: [
        {
          b: "p",
          t: "On appelle **tournant linguistique** (*linguistic turn*) le passage, dans la philosophie du XXe siècle, de l'étude directe des pensées à celle du langage dans lequel on les exprime. Le mot est popularisé par Gustav Bergmann puis par Richard Rorty, qui en fait en 1967 le titre d'un recueil.",
        },
        {
          b: "def",
          titre: "tournant linguistique",
          t: "Le **tournant linguistique** est la thèse que l'analyse philosophique de la pensée passe par l'analyse du langage. Les pensées sont, en quelque sorte, « localisées » dans le langage : expliquer la pensée revient à expliquer ce que disent les phrases.",
        },
        {
          b: "histoire",
          titre: "Wittgenstein : la pensée est la proposition douée de sens",
          t: "Wittgenstein, dans le *Tractatus logico-philosophicus* (1921, proposition 4), écrit que la pensée est la proposition pourvue de sens ; l'ensemble des propositions constitue le langage (4.001). Penser, ce n'est donc pas avoir une image mentale, mais formuler une proposition. Ce qui distingue le *Tractatus* est la « théorie de l'image » : la proposition est une image du fait, et le langage a une structure qui doit s'accorder à celle du monde.",
        },
        {
          b: "argument",
          premisses: ["∀x(V(x) → C(x))", "∀x(C(x) → U(x))"],
          conclusion: "∀x(V(x) → U(x))",
          legende: "Chez les tenants de la thèse de la correspondance, un énoncé scientifique est vrai ($V$) s'il correspond logiquement à un réel doué de sens ($C$), et cela exige des termes univoques, un mot, un sens ($U$). Forme : le syllogisme enchaîne deux généralités. La thèse de la correspondance elle-même est discutée dans le chapitre « Ce qui rend vrai » de la logique « Vérifacteurs : ce qui rend vrai » : on y distingue la phrase vraie de ce qui la rend vraie.",
        },
        {
          b: "rem",
          titre: "Le mot « logothéorique »",
          t: "Un auteur parle d'une science « logothéorique », qui exige des termes univoques et une syntaxe compatible avec la structure du monde ; le terme est de lui, non d'usage courant. Il renvoie au *Tractatus*, et à son idée qu'un langage décrit bien s'il a la structure de ce qu'il décrit.",
        },
        {
          b: "histoire",
          titre: "Dummett : la philosophie du langage, philosophie première",
          t: "Pour Michael Dummett (*Les origines de la philosophie analytique*), la philosophie analytique naît avec Frege, et elle se caractérise par la thèse que l'analyse du langage précède celle de la pensée, parce que le langage est un véhicule **public** de la pensée : on peut l'observer, la pensée non. La philosophie du langage devient alors la philosophie première, à la place de la théorie de la connaissance. Dummett voit même, dans un passage des *Fondements de l'arithmétique* (1884, § 62), le premier geste de ce genre : pour déterminer le sens d'un nom de nombre, Frege cherche le sens des phrases où il figure.",
        },
        {
          b: "histoire",
          titre: "Le calcul des raisonnements",
          t: "Si raisonner consiste à appliquer des règles explicites à des symboles, alors raisonner, c'est calculer. Leibniz en avait l'intuition (le *calculus ratiocinator* et la « caractéristique universelle » ; « calculons ! » dirait-on pour clore une dispute). Frege (*Idéographie*, 1879) et Russell lui donnent un cadre rigoureux ; au XXe siècle, l'idée nourrit l'informatique théorique et l'intelligence artificielle. Voir, côté logique, le chapitre « Décidabilité et calculabilité » (logique « Métathéorie ») et la logique propositionnelle comme calcul.",
        },
        {
          b: "histoire",
          titre: "Du langage formel à l'esprit et à l'action",
          t: [
            "Le tournant n'a pas été un virage définitif. Dès les années 1950, la sémantique des langues naturelles reprend la notion d'**intention** : Grice (« Meaning », 1957) définit signifier comme avoir une intention complexe adressée à un auditeur ; Austin (*Quand dire, c'est faire*, 1962) et Searle étudient les actes de langage (promettre, asserter) ; Chomsky fait de la grammaire une connaissance mentale réalisée dans le cerveau, et de la linguistique une branche de la psychologie cognitive. Carnap, au contraire, et la sémantique formelle classique considéraient les langues comme des constructions formelles et examinaient les phrases du dehors.",
            "Ainsi, de Frege à Chomsky, on est passé d'un langage étudié comme un objet logique à un langage étudié comme un acte et comme un savoir de l'esprit. L'esprit revient dans la philosophie du langage par la porte de l'intention.",
          ],
        },
        {
          b: "piege",
          titre: "Objection : réduit-on la pensée aux mots ?",
          t: "Si la pensée est dans le langage, que dire des animaux et des bébés, qui pensent sans langue ? Dummett répond que la thèse porte sur l'**ordre d'explication** : pour *analyser* une pensée, on passe par la phrase qui l'exprime, parce que celle-ci est publique ; cela ne veut pas dire qu'il n'y a pas de pensée sans langue. Les tenants d'une pensée sans mots répliquent que l'explication de la pensée par le langage se heurte à une circularité (on interprète les mots à partir de ce qu'on croit que les gens pensent). Le débat se poursuit dans le domaine « Philosophie de l'esprit » (« Intentionnalité, croyance et contenu mental ») et dans le chapitre « Langage, pensée, cognition et traduction ».",
        },
        {
          b: "liste",
          items: [
            "Frege, *Les fondements de l'arithmétique* (1884 ; trad. Claude Imbert, Seuil, 1969) : à ne pas confondre avec la date de 1883 indiquée par une source.",
            "Frege, « Sens et dénotation » (*Über Sinn und Bedeutung*, 1892), dans les *Écrits logiques et philosophiques* (trad. Claude Imbert, Seuil).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Tournant linguistique : l'analyse de la pensée passe par celle du langage (Frege, *Tractatus*, Dummett ; terme popularisé par Bergmann et Rorty, 1967).",
            "*Tractatus* 4 : la pensée est la proposition douée de sens ; le langage est une image du monde.",
            "Dès 1957, le langage est étudié comme acte (Grice, Austin, Searle) et comme savoir mental (Chomsky), non seulement comme système formel (Carnap).",
          ],
        },
      ],
    },
    {
      id: "derrida",
      titre: "Derrida : différance et trace",
      blocs: [
        {
          b: "histoire",
          titre: "Jacques Derrida (1930-2004)",
          t: "Jacques Derrida naît à El Biar, près d'Alger, en 1930 ; il meurt à Paris en 2004. Juif d'Algérie, il connaît la privation de la nationalité française : le gouvernement de Vichy abroge en octobre 1940 le décret Crémieux, qui avait fait citoyens français les Juifs d'Algérie ; la nationalité est rétablie en 1943. Il est exclu du lycée en 1942 et poursuit ses études dans une structure improvisée (la source parle d'une « école des indigènes » : le détail est à vérifier). Il entre ensuite à l'École normale supérieure et passe l'agrégation de philosophie. De cette histoire il tire une méditation sur la langue : le français est pour lui une langue maternelle étrangère à sa culture juive, aux langues locales (arabe, berbère) et à ses langues philosophiques (grec, allemand). Dans *Le Monolinguisme de l'autre* (1996), il écrit en substance : « je n'ai qu'une langue, ce n'est pas la mienne » ; il parle d'une condition d'exil originaire, et de « nostalgérie ». Toute langue est d'abord celle de l'autre.",
        },
        {
          b: "def",
          titre: "différance",
          t: [
            "La **différance** (avec un *a*) est un mot forgé par Derrida pour mêler les deux sens du verbe « différer » : ne pas être identique (**différence**, dans l'espace) et remettre à plus tard (**temporisation**, dans le temps). Le *a* se lit mais ne s'entend pas dans la prononciation : le mot se distingue de « différence » seulement à l'écrit. D'où l'idée d'un « devenir-temps de l'espace » et d'un « devenir-espace du temps » (espacement et temporisation).",
            "La conférence « La différance » a été prononcée le 27 janvier 1968 devant la Société française de philosophie ; elle a paru la même année dans le *Bulletin* de la Société et dans *Théorie d'ensemble*, puis dans *Marges de la philosophie* (1972). Derrida y dit que la différance n'est ni un concept ni un mot : un « faisceau », un système général, qui ne relève d'aucune catégorie de l'étant (ni présent, ni absent).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Différance", t: "Le jeu des différences et du retard par lequel le sens se produit, jamais présent tout entier." },
            { titre: "Trace", t: "La marque d'un absent dans un présent : un signe porte la trace de ce qu'il n'est pas et des autres signes dont il se distingue." },
            { titre: "Déconstruction", t: "Une lecture qui défait les oppositions hiérarchiques d'un texte (parole contre écriture, présence contre absence). Elle est étudiée dans le chapitre « Métaphore, exemple et rhétorique de la philosophie »." },
            { titre: "Archi-écriture", t: "La condition de possibilité de toute écriture et de toute parole : le jeu des traces qui précède le partage entre l'oral et l'écrit." },
          ],
        },
        {
          b: "p",
          t: "Pourquoi un tel vocabulaire ? Derrida dit que ces termes ne sont pas des **concepts**, mais s'imposent à la pensée pour l'empêcher de s'enfermer dans des concepts, qui mènent aux dogmes. Il s'agit donc d'une pratique de lecture plus que d'une théorie. Le point de départ est saussurien : si la valeur d'un signe est sa différence avec les autres, alors le sens n'est jamais pleinement présent dans un signe isolé. Derrida y voit une raison de reprocher à Saussure (et à toute la tradition « phonocentrique », qui fait de la voix le lieu de la présence du sens) de traiter l'écriture comme une simple représentation de la parole, alors que les traits qui valent pour l'écrit valent déjà pour la parole.",
        },
        {
          b: "piege",
          titre: "Les critiques",
          t: "Les philosophes analytiques reprochent à Derrida l'obscurité et un style qui rend la discussion difficile : la réponse de Searle (« Reiterating the Differences », 1977) à « Signature événement contexte » en est l'exemple le plus connu. Habermas (*Le discours philosophique de la modernité*, 1985) lui reproche d'effacer la différence entre philosophie et littérature. Les défenseurs répondent que cette différence est justement ce que la lecture de Derrida interroge, et que sa pratique est précise sur des textes précis. Pour une critique de la thèse de l'itérabilité, voir le chapitre « Actes de langage, implicature et communication ».",
        },
        {
          b: "retenir",
          t: [
            "Différance : différer dans l'espace et temporiser ; le *a* ne s'entend pas (conférence du 27 janvier 1968, *Marges*, 1972).",
            "Trace (marque d'un absent dans un présent), archi-écriture (condition de toute écriture et de toute parole), déconstruction (lecture qui défait les oppositions hiérarchiques).",
            "Derrida prolonge la valeur différentielle de Saussure pour critiquer le primat de la voix ; ses critiques lui reprochent l'obscurité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["questions"],
      type: "vraifaux",
      affirmation: "La philosophie du langage se confond avec la linguistique.",
      juste: false,
      pourquoi: "La linguistique décrit et explique empiriquement les langues ; la philosophie du langage s'interroge sur la signification, la référence, la vérité et le rapport du langage à la pensée. Les deux se touchent sans se confondre.",
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["questions"],
      type: "qcm",
      question: "À quelle idée associe-t-on le nom d'Austin ?",
      options: [
        o("Le performatif : parler, c'est aussi agir", "Austin (1911-1960) montre que dire peut être faire : promettre, baptiser, ordonner.", true),
        o("L'indétermination de la traduction", "C'est Quine."),
        o("La théorie des descriptions", "C'est Russell."),
        o("L'implicature conversationnelle", "C'est Grice."),
      ],
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["langage"],
      type: "qcm",
      question: "Selon la définition retenue dans ce chapitre, un langage est…",
      options: [
        o("Un lexique et une grammaire", "Des mots qui nomment, et des règles qui régissent leurs catégories et leurs combinaisons.", true),
        o("Un ensemble de cris", "Un cri n'a pas de règle de combinaison : c'est un signal."),
        o("Une langue parlée par un peuple", "C'est la définition d'une langue, non du langage en général."),
        o("Une suite de sons", "Une suite de sons sans règle ni lexique n'est pas un langage."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["langage"],
      type: "vraifaux",
      affirmation: "Le langage et une langue sont la même chose.",
      juste: false,
      pourquoi: "Le langage est la faculté humaine de symboliser ; une langue est un système particulier de signes et de règles partagé par une communauté.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["signe"],
      type: "qcm",
      question: "La fumée qui annonce le feu est, dans la typologie de Peirce…",
      options: [
        o("Un indice", "Elle est liée au feu par une connexion de fait : le feu cause la fumée.", true),
        o("Une icône", "Elle ne ressemble pas au feu."),
        o("Un symbole", "Aucune convention ne la lie au feu."),
        o("Un signifié", "C'est un terme de Saussure, non de Peirce."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["signe"],
      type: "qcm",
      question: "Un panneau de sens interdit est, dans la typologie de Peirce…",
      options: [
        o("Un symbole", "Son sens tient à une convention (code de la route).", true),
        o("Une icône", "Il ne ressemble pas à ce qu'il interdit."),
        o("Un indice", "Il n'est lié à l'interdiction par aucune cause physique."),
        o("Un signifiant sans signifié", "Il a un signifié : l'interdiction de passer."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["saussure-signe"],
      type: "qcm",
      question: "Dans le mot « arbre », que désigne le signifié selon Saussure ?",
      options: [
        o("Le concept d'arbre", "Le signifié est le concept évoqué ; le signifiant est l'image acoustique.", true),
        o("Tel arbre dans le jardin", "C'est le référent, la chose, non le signifié."),
        o("La suite de sons « arbre »", "C'est le signifiant."),
        o("Le dessin d'un arbre", "Un dessin est une icône, non un signifié."),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["langue-parole"],
      type: "qcm",
      question: "Je prononce « il pleut ». Que relève de la parole ?",
      options: [
        o("Ma prononciation de cette phrase ici et maintenant", "C'est un acte individuel, donc de la parole.", true),
        o("La règle qui rend la phrase possible", "C'est la langue, système partagé."),
        o("Le fait que le français ait un verbe « pleuvoir »", "C'est un fait de langue."),
        o("L'ensemble des mots du français", "C'est la langue."),
      ],
    },
    {
      id: "e9",
      niveau: 1,
      notions: ["histoire"],
      type: "vraifaux",
      affirmation: "Dans l'Inde védique, l'écriture est jugée supérieure à la parole.",
      juste: false,
      pourquoi: "C'est le contraire : la parole orale, rapprochée du souffle, est première et sacrée ; l'écriture est soupçonnée de figer et de dénaturer la parole.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["histoire"],
      type: "qcm",
      question: "Pāṇini est surtout connu pour…",
      options: [
        o("Sa grammaire du sanskrit, faite de règles explicites et ordonnées", "L'*Aṣṭādhyāyī* en compte environ quatre mille et ressemble à une grammaire formelle.", true),
        o("Un traité d'astronomie", "Rien de tel n'est en jeu."),
        o("La théorie du syllogisme", "C'est Aristote qui l'expose."),
        o("L'invention de l'alphabet latin", "Sans rapport."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["tournant"],
      type: "vraifaux",
      affirmation: "Selon le *Tractatus*, penser, c'est avoir une image mentale.",
      juste: false,
      pourquoi: "Pour Wittgenstein, la pensée est la proposition pourvue de sens (proposition 4), non une image mentale.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["axes"],
      type: "qcm",
      question: "Dans « le chat dort », remplacer *chat* par *chien* joue sur…",
      options: [
        o("L'axe paradigmatique", "On substitue un mot à un autre de la même classe : c'est la sélection.", true),
        o("L'axe syntagmatique", "Il porterait sur l'agencement, l'ordre des mots."),
        o("L'axe diachronique", "Il s'agit de l'évolution dans le temps, non d'une substitution."),
        o("La parole seulement", "Le choix d'un mot dans un paradigme est une opération du langage."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["axes"],
      type: "qcm",
      question: "Changer l'ordre des mots d'une phrase relève de…",
      options: [
        o("L'axe syntagmatique", "C'est la combinaison, l'agencement suivant la syntaxe.", true),
        o("L'axe paradigmatique", "Il serait question de substituer un mot à un autre."),
        o("L'étymologie", "L'étymologie relève de la diachronie."),
        o("L'arbitraire du signe", "Sans rapport avec l'ordre des mots."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["synchronie"],
      type: "vraifaux",
      affirmation: "L'étymologie d'un mot relève de la synchronie.",
      juste: false,
      pourquoi: "L'étymologie étudie l'évolution historique d'un mot : c'est de la diachronie. La synchronie décrit un état de langue.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["synchronie"],
      type: "qcm",
      question: "Laquelle de ces phrases décrit un fait synchronique ?",
      options: [
        o("« En français actuel, *chat* s'oppose à *chien* et à *chatte*. »", "On décrit un réseau de différences à un moment donné.", true),
        o("« Le latin *cattus* devient *chat*. »", "Évolution dans le temps : diachronie."),
        o("« Le mot *chat* vient du bas latin. »", "Étymologie : diachronie."),
        o("« Le *k* latin est devenu *ch* en français. »", "Mutation phonétique : diachronie."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["semio", "formel", "langue-parole"],
      type: "vraifaux",
      affirmation: "Un dictionnaire est écrit dans un métalangage.",
      juste: true,
      pourquoi: "Ses définitions parlent des mots d'une langue : c'est un langage qui parle d'un langage.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["semio"],
      type: "qcm",
      question: "Qui parle de « sémiologie », et qui de « sémiotique » ?",
      options: [
        o("Saussure parle de sémiologie, Peirce de sémiotique", "Deux traditions : la première est dyadique (signifiant, signifié), la seconde triadique (signe, objet, interprétant).", true),
        o("Peirce parle de sémiologie, Saussure de sémiotique", "L'inverse est faux."),
        o("Les deux mots sont de Barthes", "Barthes prolonge Saussure, mais les mots ne sont pas de lui."),
        o("Les deux mots sont de Frege", "Frege parle de sens et de dénotation."),
      ],
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["fonctions"],
      type: "vraifaux",
      affirmation: "Dire « je te promets de venir » est d'abord une description d'un état de choses.",
      juste: false,
      pourquoi: "Promettre est un acte : on n'y décrit rien, on s'engage. C'est le point de départ des actes de langage (voir le chapitre « Actes de langage, implicature et communication »).",
    },
    {
      id: "e19",
      niveau: 2,
      notions: ["origine", "formel"],
      type: "nombre",
      question: "La Société de linguistique de Paris écarte en 1866 les communications sur l'origine du langage. Combien d'années avant le volapük (1879) ?",
      reponse: 13,
      pourquoi: "1879 − 1866 = 13.",
    },
    {
      id: "e20",
      niveau: 2,
      notions: ["animal"],
      type: "qcm",
      question: "Laquelle de ces raisons n'est PAS invoquée par Benveniste pour refuser le langage aux abeilles ?",
      options: [
        o("Les abeilles seraient incapables de transmettre la moindre information", "Il reconnaît au contraire que la danse transmet direction et distance : c'est un code.", true),
        o("La danse n'est pas décomposable en éléments recombinables", "C'est l'une de ses raisons."),
        o("Il n'y a pas de dialogue", "C'est l'une de ses raisons."),
        o("La danse ne vaut que pour un contenu, la nourriture", "C'est l'une de ses raisons."),
      ],
    },
    {
      id: "e21",
      niveau: 2,
      notions: ["convention"],
      type: "qcm",
      question: "Dans le *Cratyle*, qui défend la justesse des noms par convention ?",
      options: [
        o("Hermogène", "Pour lui, un nom est juste parce qu'on l'a donné par usage ou par accord.", true),
        o("Cratyle", "Il défend la justesse par nature."),
        o("Aristote", "Il n'est pas un interlocuteur du dialogue."),
        o("Saussure", "Il n'est pas de l'Antiquité."),
      ],
    },
    {
      id: "e22",
      niveau: 2,
      notions: ["valeur"],
      type: "modele",
      structure: LEXIQUE,
      formule: "∃x(F(x) ∧ D(x, a) ∧ D(x, b))",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["valeur"],
      type: "modele",
      structure: LEXIQUE,
      formule: "∃x(A(x) ∧ D(x, a) ∧ D(x, b))",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["signe"],
      type: "formaliser",
      phrase: "Tout signe tient lieu de quelque chose.",
      dictionnaire: { S: "x est un signe", T: "x tient lieu de y" },
      attendue: "∀x(S(x) → ∃y T(x, y))",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["kalam"],
      type: "qcm",
      question: "Qu'est-ce que le kalām nafsī pour les ashʿarites ?",
      options: [
        o("Un sens existant dans l'âme du locuteur, indiqué par la parole et l'écriture", "C'est la « parole de l'âme » ; sons et lettres ne font que l'indiquer.", true),
        o("Les sons de la récitation", "Ce sont des signes du kalām nafsī, créés."),
        o("Une écriture sacrée", "L'écriture n'est qu'un signe."),
        o("Un silence mystique", "Sans rapport avec la doctrine."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["kalam"],
      type: "vraifaux",
      affirmation: "Les muʿtazilites acceptent la doctrine ashʿarite du kalām nafsī.",
      juste: false,
      pourquoi: "Les muʿtazilites la rejettent : pour eux, la parole est faite de sons et de lettres créés.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["saussure-signe"],
      type: "vraifaux",
      affirmation: "Si le signe est arbitraire, chacun peut choisir le mot qu'il veut pour désigner une chose.",
      juste: false,
      pourquoi: "Le signe est arbitraire par rapport à la chose, mais imposé à l'individu par la collectivité : c'est l'immutabilité.",
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["saussure-signe", "convention"],
      type: "qcm",
      question: "Quelle est la réponse de Saussure à l'objection des onomatopées ?",
      options: [
        o("Elles sont des exceptions, et varient d'une langue à l'autre", "« Ouaf » en français, *wouf* ou *bow-wow* ailleurs : ce sont des imitations conventionnalisées.", true),
        o("Elles prouvent que le signe est naturel", "Ce serait la thèse de Cratyle, non la sienne."),
        o("Elles ne sont pas des mots", "Elles le sont ; il n'a pas ce raisonnement."),
        o("Elles n'existent que dans les langues indo-européennes", "Faux : elles existent partout."),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["convention"],
      type: "qcm",
      question: "Que montre l'exemple des deux rameurs chez Hume ?",
      options: [
        o("Qu'une convention peut naître sans promesse ni contrat", "L'intérêt commun, ressenti de part et d'autre, suffit.", true),
        o("Que le langage est révélé", "Aucun rapport avec une révélation."),
        o("Que les mots ressemblent aux choses", "Ce serait la thèse de Cratyle."),
        o("Que toute convention est écrite", "Au contraire : elle est tacite."),
      ],
    },
    {
      id: "e30",
      niveau: 3,
      notions: ["convention", "origine"],
      type: "qcm",
      question: "Quelle prémisse de l'argument contre le conventionnalisme naïf est visée par la réponse de Hume ?",
      options: [
        o("Que convenir exige un langage pour énoncer les termes du contrat", "Hume montre que la convention peut être tacite : pas besoin de contrat explicite.", true),
        o("Que les mots ont un sens", "Hume ne la conteste pas."),
        o("Que les signes sont matériels", "Sans rapport."),
        o("Qu'il y a des langues", "Un fait que personne ne conteste."),
      ],
    },
    {
      id: "e31",
      niveau: 3,
      notions: ["animal"],
      type: "validite",
      premisses: ["∀x(L(x) → D(x))", "¬D(d)"],
      conclusion: "¬L(d)",
      explication: "Modus tollens : si tout langage se décompose, ce qui ne se décompose pas n'est pas un langage.",
    },
    {
      id: "e32",
      niveau: 3,
      notions: ["animal"],
      type: "validite",
      premisses: ["∀x(L(x) → D(x))", "D(d)"],
      conclusion: "L(d)",
      explication: "Affirmer le conséquent : que la danse se décompose n'établit pas qu'elle est un langage ; d'autres conditions sont nécessaires.",
    },
    {
      id: "e33",
      niveau: 3,
      notions: ["fonctions"],
      type: "qcm",
      question: "D'où vient la formule de « l'animal cérémoniel » ?",
      options: [
        o("Des *Remarques sur le Rameau d'or de Frazer*, à propos des rites", "Wittgenstein parle de l'homme comme d'un animal qui pratique des cérémonies : ce n'est pas une thèse sur le langage.", true),
        o("Du *Tractatus*", "Il ne s'y trouve pas."),
        o("Des *Recherches philosophiques*", "Il ne s'y trouve pas."),
        o("De la *Poétique* d'Aristote", "Sans rapport."),
      ],
    },
    {
      id: "e34",
      niveau: 3,
      notions: ["tournant"],
      type: "qcm",
      question: "Qui popularise l'expression « tournant linguistique » en 1967 ?",
      options: [
        o("Richard Rorty, par un recueil de ce titre", "Après Gustav Bergmann, qui l'avait employée.", true),
        o("Ferdinand de Saussure", "Il est mort en 1913."),
        o("Jacques Derrida", "Il n'est pas l'auteur du recueil."),
        o("Platon", "Sans rapport."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["valeur"],
      type: "qcm",
      question: "Pourquoi « mouton » et *sheep* ont-ils la même signification, mais pas la même valeur ?",
      options: [
        o("Le français ne distingue pas l'animal de la viande, l'anglais si (*sheep*, *mutton*)", "La valeur d'un signe dépend de ce que les autres signes du système découpent autour de lui.", true),
        o("Parce que l'un est écrit et l'autre parlé", "Les deux le sont."),
        o("Parce que le français est plus ancien", "L'ancienneté relève de la diachronie."),
        o("Parce qu'ils désignent des animaux différents", "Ils désignent le même animal."),
      ],
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["valeur"],
      type: "modele",
      structure: LEXIQUE,
      formule: "∃x∃y(A(x) ∧ A(y) ∧ x ≠ y ∧ D(x, a) ∧ D(y, b))",
    },
    {
      id: "e37",
      niveau: 4,
      notions: ["signe", "valeur"],
      type: "formaliser",
      phrase: "Il y a un mot qui désigne à la fois l'animal et la viande.",
      dictionnaire: { M: "x est un mot", D: "x désigne y", a: "l'animal", b: "la viande" },
      attendue: "∃x(M(x) ∧ D(x, a) ∧ D(x, b))",
    },
    {
      id: "e38",
      niveau: 4,
      notions: ["differance"],
      type: "qcm",
      question: "Que veut dire que le *a* de « différance » ne s'entend pas ?",
      options: [
        o("Le mot se distingue de « différence » seulement à l'écrit", "La différance se lit mais ne s'entend pas : l'écrit y joue un rôle que la voix efface.", true),
        o("Le *a* est muet dans toutes les langues", "La remarque porte sur la prononciation française."),
        o("La différance est un synonyme de « différence »", "Derrida la forge pour mêler différer (espace) et temporiser."),
        o("Le *a* est un sigle", "Sans rapport."),
      ],
    },
    {
      id: "e39",
      niveau: 4,
      notions: ["differance"],
      type: "vraifaux",
      affirmation: "Derrida présente la différance comme un concept parmi d'autres.",
      juste: false,
      pourquoi: "Il la présente comme ni un mot ni un concept, mais un « faisceau », un système général qui ne relève d'aucune catégorie de l'étant.",
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["tournant", "origine"],
      type: "qcm",
      question: "Comment Dummett répond-il à l'objection que les animaux et les bébés pensent sans langue ?",
      options: [
        o("La thèse porte sur l'ordre d'explication : on analyse la pensée par la phrase publique, sans nier une pensée sans langue", "Le langage est un véhicule public de la pensée, observable, alors que la pensée ne l'est pas.", true),
        o("Ils ne pensent pas du tout", "Il ne soutient pas cette thèse forte."),
        o("Ils parlent une langue secrète", "Sans rapport."),
        o("Il abandonne le tournant linguistique", "Il le défend."),
      ],
    },
  ],
};
