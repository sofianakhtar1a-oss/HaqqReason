import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const cognitivismeCalcul: Chapitre = {
  id: "cognitivisme-calcul",
  titre: "Cognitivisme, calcul et langage de la pensée",
  resume:
    "Le paradigme computationnel-représentationnel : « penser, c'est calculer » (Hobbes, Turing, Newell et Simon), les niveaux de Marr, le langage de la pensée de Fodor, la modularité, le problème du cadre, le connexionnisme, la chambre chinoise de Searle, et les arguments de Lucas et de Penrose tirés de Gödel.",
  notions: [
    { id: "postulats", nom: "Postulats du cognitivisme : système de symboles physiques, trois thèses d'Andler, cognitivisme et sciences cognitives" },
    { id: "metaphore", nom: "Cerveau-ordinateur : hypothèse littérale ou métaphore, information de Shannon, niveau psychologique autonome" },
    { id: "marr", nom: "Les trois niveaux d'explication de Marr (tâche, algorithme, réalisation)" },
    { id: "mentalais", nom: "Langage de la pensée : syntaxe et sémantique du mentalais, innéité des concepts, objections" },
    { id: "systematicite", nom: "Productivité, systématicité, compositionnalité : l'argument de Fodor et Pylyshyn" },
    { id: "raisonnement", nom: "Règles mentales et modèles mentaux (Johnson-Laird) ; connaissance tacite" },
    { id: "modularite", nom: "Modularité : modules de Fodor, trois sens de « modulaire », modularité massive" },
    { id: "cadre", nom: "Problème du cadre, abduction et globalité ; métarègles" },
    { id: "principe-fait", nom: "Arguments de fait et arguments de principe ; Dreyfus et les limites de l'IA" },
    { id: "connexionnisme", nom: "Connexionnisme : neurone formel, poids, perceptron, ou exclusif, représentations distribuées, harmonie" },
    { id: "symbolique-connexionniste", nom: "Symbolique contre sub-symbolique ; Smolensky ; critique de Fodor et Pylyshyn" },
    { id: "chambre", nom: "Chambre chinoise de Searle : IA forte et faible, réponses et ripostes" },
    { id: "sens", nom: "Syntaxe et sémantique : le sens des symboles, sens opératoire, ancrage" },
    { id: "godel", nom: "Lucas, Penrose et Gödel : l'argument, ses prémisses cachées, les objections" },
    { id: "calculabilite", nom: "Calculabilité, machine de Turing, ordinateur quantique" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "postulats",
      titre: "Les postulats du cognitivisme",
      blocs: [
        {
          b: "p",
          t: "Peut-on expliquer la pensée en la comparant à ce que fait un ordinateur ? Le **cognitivisme** répond oui, et il en tire un programme de recherche entier. Ce chapitre en expose les thèses, les arguments qui le soutiennent et les objections qui le visent. La naissance de la discipline (Turing, la cybernétique, Dartmouth en 1956) est racontée dans « Histoire et disciplines des sciences cognitives » : on ne la refait pas ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cognitivisme et sciences cognitives", t: "Les **sciences cognitives** sont un champ de disciplines (psychologie, linguistique, neurosciences, informatique, philosophie). Le **cognitivisme** est *une* doctrine de ce champ, parmi d'autres. Les confondre est une faute d'épistémologie : on ferait de la discipline entière la servante d'une seule thèse." },
            { titre: "Une doctrine née hors de la biologie", t: "Le paradigme est élaboré par des psychologues, des logiciens, des linguistes, des informaticiens et des philosophes, non par des neurobiologistes. Ses théories sont dites « désincarnées » : elles décrivent ce que le système fait, presque sans dire de quelle chair il est fait." },
            { titre: "Deux paradigmes, une même famille", t: "Le cognitivisme et le connexionnisme (section 6) s'opposent sur la manière de calculer, mais tous deux supposent des **représentations**. Ce qui les sépare de l'énaction et du dynamicisme, qui rejettent ce point (voir « Conscience, qualia et phénoménologie » et « Neurosciences cognitives et alternatives au cognitivisme »)." },
          ],
        },
        {
          b: "histoire",
          titre: "Deux étapes",
          t: "On distingue d'ordinaire deux paradigmes. Le **paradigme computationnel-représentationnel** (noté C-R, ou cognitivisme symbolique) domine des années 1950 aux années 1970 : Turing, Newell et Simon, Chomsky, Fodor. Le **paradigme connexionniste-émergent** (C-E) s'impose dans les années 1980 : Rumelhart et McClelland (1986), puis, plus tard, la cognition incarnée, l'énaction et les systèmes dynamiques. On lit parfois que le second naît vers 1970 ; c'est son *renouveau* qui date des années 1980, car les premiers réseaux (McCulloch et Pitts, 1943 ; perceptron, 1957-1958) sont bien antérieurs.",
        },
        { b: "h", t: "Penser, c'est calculer" },
        {
          b: "def",
          titre: "système de symboles physiques",
          t: [
            "Un **symbole**, au sens des informaticiens, est un motif physique (une marque, un état de circuit, une configuration de neurones) qui est *discret*, qu'on peut copier et comparer, et qui **renvoie** à autre chose que lui-même.",
            "Un **système de symboles physiques** est une machine qui produit, modifie, copie et détruit des *expressions* (des assemblages de symboles) selon des procédures explicites. Newell et Simon le définissent ainsi dans leur conférence de remise du prix Turing (« Computer Science as Empirical Inquiry: Symbols and Search », 1976).",
          ],
        },
        {
          b: "def",
          titre: "hypothèse du système de symboles physiques (Newell et Simon, 1976)",
          t: "Un système de symboles physiques possède les moyens **nécessaires et suffisants** de l'action intelligente générale. *Nécessaires* : tout être capable d'intelligence générale (l'être humain compris) est un système de symboles physiques. *Suffisants* : toute machine de ce genre, convenablement organisée, peut être intelligente.",
        },
        {
          b: "p",
          t: "Le motif est ancien. Dans le *Léviathan* (1651, I, 5), Hobbes écrit que raisonner n'est rien d'autre que calculer : additionner et soustraire les conséquences des noms généraux. Leibniz rêve d'une **caractéristique universelle** (une langue de symboles) et d'un **calcul du raisonnement** (*calculus ratiocinator*) qui permettraient de trancher les disputes en calculant (voir, dans la logique « Syllogistique », le chapitre « Port-Royal, Leibniz et Boole »). Le cognitivisme reprend l'idée et l'appuie sur un fait neuf : depuis Turing, on sait *construire* des machines qui exécutent de tels calculs. Simon (*The Sciences of the Artificial*, 1969) plaide pour une science de ces systèmes construits, dont les programmes sont l'exemple le plus riche.",
        },
        {
          b: "p",
          t: "Qu'est-ce qu'un calcul ? Une procédure effective, c'est-à-dire un enchaînement d'étapes mécaniques sur des symboles. Turing (1936) en propose un modèle, la **machine de Turing**, et montre qu'une machine **universelle** peut exécuter toute autre machine décrite par un programme ; la thèse de Church-Turing affirme que ce modèle capte tout ce qui est effectivement calculable (voir « Décidabilité et calculabilité » dans la logique « Métathéorie »). Pour le cognitivisme, le point décisif est celui-ci : le même calcul s'exécute sur des supports physiques très différents. On peut donc étudier ce que fait un système (le programme) sans dire de quoi il est fait (la machine). C'est la porte ouverte à la réalisabilité multiple.",
        },
        {
          b: "piege",
          titre: "« Penser, c'est calculer » : thèse empirique ou thèse philosophique ?",
          t: [
            "Les deux. Newell et Simon présentent leur hypothèse comme **empirique** : on la teste en construisant des programmes, qui réussissent ou échouent. Mais ce qu'elle affirme, à savoir ce que *est* penser, est une position **philosophique** sur la nature de l'esprit, que des résultats de laboratoire ne tranchent jamais seuls.",
            "Et le mot « calculer » est élastique. Si l'on entend par là n'importe quel processus physique descriptible mathématiquement, la thèse devient triviale (tout, y compris un mur, « calculerait » quelque chose) ; si l'on entend la manipulation de symboles discrets selon des règles, elle devient substantielle et contestable. Quand on évalue une version de la thèse, demande-toi toujours quel sens de « calculer » elle emploie.",
          ],
        },
        { b: "h", t: "Trois thèses en une" },
        {
          b: "p",
          t: "Daniel Andler (*Introduction aux sciences cognitives*, 1992) ramène le cognitivisme à trois propositions emboîtées. Le cognitivisme est ce qu'on obtient en les additionnant : un **fonctionnalisme**, un **représentationnalisme** et un **computationnalisme**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Deux plans de description (fonctionnalisme)", t: "Un système cognitif se décrit à deux plans : le plan physique, et un plan **informationnel ou fonctionnel**, indépendant du premier. Le même fonctionnement peut être réalisé par des matières diverses : c'est la réalisabilité multiple (voir « Identité, fonctionnalisme et causalité mentale »)." },
            { titre: "2. Des états à contenu (représentationnalisme)", t: "Le plan fonctionnel est fait d'états internes qui **représentent** : ils portent sur quelque chose, ils sont vrais ou faux, corrects ou non. Ce sont des états à contenu (voir « Intentionnalité, croyance et contenu mental »)." },
            { titre: "3. Des formules et des calculs (computationnalisme)", t: "Ces états sont les **formules d'un langage interne**, proche de la logique formelle, sur lesquelles se font des calculs : des transformations qui ne dépendent que de la forme des formules. C'est le langage de la pensée (section 3)." },
          ],
        },
        {
          b: "piege",
          titre: "Le fonctionnalisme ne suffit pas à faire un cognitivisme",
          t: "On peut être fonctionnaliste sans être computationnaliste : définir un état mental par son rôle causal (Lewis) ne dit pas que ce rôle soit celui d'un calcul sur des symboles. Inversement, ce que le cognitivisme rejette de l'énactivisme n'est pas l'importance du corps mais la nécessité des représentations internes à structure de formule. La troisième thèse est la plus forte, et la plus exposée.",
        },
        {
          b: "p",
          t: "On résume souvent la même doctrine en quatre **postulats**, que ce chapitre examine un à un :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "la pensée est un calcul sur des symboles discrets, selon des règles (cette section) ;",
            "le cerveau est une machine à traiter de l'information (cette section) ;",
            "la pensée et le langage ont une structure logique et symbolique, avec un langage de la pensée (section 3) ;",
            "l'esprit est organisé en modules spécialisés (section 4).",
          ],
        },
        {
          b: "def",
          titre: "niveau informationnel",
          t: "Dans le cognitivisme, l'information est analysée à un niveau strictement **logique** : on décrit l'évolution des états d'une machine qui manipule des expressions, sans tenir compte de ce qui l'implémente. On travaille aux deux premiers niveaux de Marr (tâche et algorithme) et on laisse le troisième (la réalisation physique) de côté (section 2). Le connexionnisme, lui, insiste sur le niveau du *système* et de son substrat.",
        },
        { b: "h", t: "Le fonctionnalisme sépare-t-il l'esprit de la matière ?" },
        {
          b: "p",
          t: "On reproche au fonctionnalisme de ressusciter le dualisme. Si la fonction est indépendante de la matière, on retrouve la distinction entre un **programme** et son **support**, donc entre un esprit et un corps. Searle (1980) le dit lui-même contre l'IA forte : elle ne se comprend, écrit-il, que si l'on suppose que, pour l'esprit, le cerveau ne compte pas, ce qui est une forme de dualisme, non celui de Descartes mais un dualisme tout de même.",
        },
        {
          b: "p",
          t: "Les fonctionnalistes répondent en distinguant deux dualismes. Le leur est un dualisme de **types** (la fonction, qui peut être réalisée de plusieurs façons) et non de **substances** : chaque occurrence d'un état mental est un événement physique, et il n'existe pas de programme qui flotte au-dessus de toute machine. Ils ajoutent que cette séparation est celle de n'importe quelle science des fonctions (la biologie décrit « le cœur » comme une pompe, sans postuler une substance de pompe). Reste à savoir si une telle fonction suffit à *faire* un esprit : c'est l'objet de la section 7.",
        },
        { b: "h", t: "Le cerveau est-il un ordinateur ?" },
        {
          b: "p",
          t: "Le deuxième postulat veut que le cerveau soit une machine à traiter de l'information : on parle de code neural, de transfert d'information, de théorie de l'information. Il faut y distinguer deux sens du mot « information ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Information au sens de Shannon (1948)", t: "Une **quantité** : la mesure de la réduction d'incertitude qu'apporte un message, indépendante de son sens. Un bit est la réponse à une question à deux issues également probables. Cette notion sert à étudier le transfert dans un fil ou dans un nerf, jamais ce que le message *dit*." },
            { titre: "Information sémantique", t: "Un **contenu** : ce que l'état informe sur le monde, et qu'il peut dire à tort. C'est celle dont le cognitivisme a besoin pour parler de représentation. Dretske a tenté de la fonder sur la théorie de Shannon (voir « Intentionnalité, croyance et contenu mental »)." },
          ],
        },
        {
          b: "p",
          t: "D'où une question de Blanc-Lapierre : si penser, c'est traiter de l'information, la pensée est-elle *quantifiable* ? Andler répond que le programme cognitiviste est un **pari** : que les deux points de vue, la mesure et le sens, se rejoindront, sans appauvrissement décisif. Ce pari n'est pas gagné (section 7).",
        },
        {
          b: "def",
          titre: "état mental",
          t: "En physique, l'**état** d'un système à un instant est la description complète de ce qui, à cet instant, détermine son évolution. Un état est dit *markovien* quand il suffit à prédire l'avenir sans connaître l'histoire. Pour Andler, un état mental est un état d'un système physique entièrement défini à un instant : le passé n'y figure que sous la forme du **passé cognitif**, c'est-à-dire de représentations (souvenirs, descriptions symboliques stockées), jamais comme un passé physique qui agirait à distance.",
        },
        {
          b: "p",
          t: "Reste le statut de l'affirmation « le cerveau est un ordinateur ». Deux lectures s'opposent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une hypothèse empirique littérale (Pylyshyn, 1984)", t: "L'esprit a, au sens propre, l'architecture d'un calculateur : il possède des symboles, une mémoire, des opérations. Cette lecture a le mérite d'être testable. Elle exige un réductionnisme massif, que ses adversaires jugent dogmatique." },
            { titre: "Une métaphore utile (Andler, 2001)", t: "Le calculateur est un **modèle** pour penser, comme on a pensé le corps par l'horloge. Cette lecture est prudente, mais elle expose à un risque permanent : prendre la métaphore pour un acquis, puis pour une évidence que la vulgarisation répète comme un fait." },
          ],
        },
        {
          b: "rem",
          titre: "Les métaphores techniques de l'esprit",
          t: "Chaque époque a pensé l'esprit avec sa technique : horloge pour Descartes, circuit hydraulique pour Freud, central téléphonique dans l'enfance de Searle. Le calculateur est la dernière en date, et la plus forte, parce qu'elle seule est aussi une théorie mathématique. Cela ne la rend pas vraie, mais cela explique qu'on la prenne au sérieux.",
        },
        {
          b: "rem",
          titre: "« Si le cerveau est un programme, qui l'a écrit ? »",
          t: "Une objection fréquente. Elle porte sur l'analogie plus que sur la thèse : un programme informatique a un auteur, alors qu'un cerveau est le produit de l'évolution et de l'apprentissage, deux processus qui fabriquent des dispositifs réglés sans rédacteur. L'objection ne réfute donc pas le computationnalisme. Elle montre que l'analogie du programme est pauvre, et elle ne doit pas être poussée plus loin qu'elle ne va : en théologie islamique, les preuves de l'existence de Dieu reposent sur d'autres bases que cette analogie (voir le domaine « Philosophie de la nature »).",
        },
        { b: "h", t: "Un niveau psychologique autonome" },
        {
          b: "p",
          t: "Le cognitivisme suppose qu'il y a un niveau d'explication *psychologique*, ni réductible à la physique ni étranger à elle. À Jacquinot qui résumait cela en trois lignes (il y a des états mentaux ; ils sont physiquement réalisés ; la physique ne les explique pas entièrement), Andler répond que c'est un **métapostulat** : une condition de possibilité du cognitivisme et de toute psychologie scientifique, c'est-à-dire le pari qu'un niveau d'explication psychologique autonome se dégagera durablement.",
        },
        {
          b: "p",
          t: "Il le justifie ainsi, en reconnaissant que ce n'est pas une preuve mais des considérations mi-philosophiques, mi-scientifiques :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour rendre compte d'un ensemble un peu complexe de phénomènes psychologiques, les catégories naturelles de la physique ne fournissent pas un cadre plausible.",
            "L'explication psychologique est, au moins en certains cas, relativement éclairante.",
            "Donc on peut croire en un niveau psychologique autonome.",
          ],
        },
        {
          b: "p",
          t: "C'est la thèse de l'**autonomie des sciences spéciales** (Fodor, « Special Sciences », 1974) : les lois d'une science de haut niveau ne se déduisent pas de la physique, sans pour autant la contredire (voir « Identité, fonctionnalisme et causalité mentale », section sur le naturalisme). Elle partage avec le fonctionnalisme le dilemme signalé là-bas : autonomie, ou réduction.",
        },
        {
          b: "retenir",
          t: [
            "Cognitivisme n'est pas sciences cognitives ; le cognitivisme est une doctrine, née de la psychologie, de la logique et de l'informatique plus que de la biologie.",
            "Hypothèse de Newell et Simon (1976) : un système de symboles physiques a les moyens nécessaires et suffisants de l'intelligence générale ; racines : Hobbes, Leibniz, Turing.",
            "Trois thèses d'Andler : fonctionnalisme, représentationnalisme, computationnalisme.",
            "Le cerveau-ordinateur est une hypothèse littérale ou une métaphore ; il faut distinguer information de Shannon (quantité) et information sémantique (contenu).",
            "Le niveau psychologique autonome est un pari (métapostulat), non une preuve.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "marr",
      titre: "Les trois niveaux d'explication de Marr",
      blocs: [
        {
          b: "p",
          t: "Pour dire à quel niveau le cognitivisme explique, on recourt à une grille de David Marr, dans *Vision* (1982), écrite à propos de la vision mais devenue méthode générale des sciences cognitives. Marr soutient qu'un système qui traite de l'information doit être compris à **trois niveaux**, qu'on ne confond pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Théorie computationnelle (la tâche)", t: "*Que* fait le système, et *pourquoi* ? Quelle fonction calcule-t-il, de quelles entrées à quelles sorties, et pourquoi cette fonction est-elle la bonne pour son but ? Exemple : extraire les contours d'une image." },
            { titre: "2. Représentation et algorithme", t: "*Comment* ? Quelles représentations pour l'entrée et la sortie, et quelle procédure pour passer de l'une à l'autre ? Exemple : lisser l'image par convolution avec une gaussienne, puis repérer les passages par zéro de la dérivée seconde." },
            { titre: "3. Implémentation matérielle (la réalisation)", t: "*Avec quoi* ? Comment la représentation et l'algorithme sont-ils réalisés physiquement ? Exemple : des cellules ganglionnaires de la rétine à champ récepteur centre-périphérie." },
          ],
        },
        {
          b: "ex",
          titre: "La caisse enregistreuse",
          t: "Marr illustre la grille par une caisse enregistreuse. *Niveau 1* : elle additionne, et l'addition a des propriétés (commutativité, associativité, un élément neutre, un opposé) qui disent pourquoi c'est la bonne opération pour un commerçant : l'ordre dans lequel on passe les articles ne doit pas changer le total. *Niveau 2* : elle représente les nombres en chiffres arabes (ou en binaire) et applique un algorithme de retenue. *Niveau 3* : des engrenages ou des circuits électroniques. Étudier seulement le niveau 3 ne dit pas pourquoi elle additionne ; connaître seulement le niveau 1 ne dit pas comment.",
        },
        {
          b: "p",
          t: "Marr donne la priorité au premier niveau : on ne comprend pas un algorithme ou un circuit tant qu'on ignore le problème qu'ils résolvent. Il compare l'étude de la perception par les seuls neurones à l'étude du vol des oiseaux par les seules plumes. Les trois niveaux sont **faiblement couplés** : un même problème admet plusieurs algorithmes, un même algorithme plusieurs réalisations. C'est le fonctionnalisme, rangé aux deux premiers niveaux (voir « Identité, fonctionnalisme et causalité mentale »), et c'est aussi ce que le cognitivisme classique pratique : il travaille aux niveaux 1 et 2 et ignore le niveau 3.",
        },
        {
          b: "rem",
          titre: "Marr adapté et contesté",
          t: "Deux prolongements. Christopher Peacocke propose en 1986 d'adapter la tripartition à la compétence sémantique : savoir ce qu'un locuteur comprend relève du niveau de la tâche, et il insère un niveau intermédiaire (son « niveau 1,5 ») pour dire quelle information le locuteur exploite quand il comprend. D'autre part, des neuroscientifiques (Churchland et Sejnowski) contestent le faible couplage : on ne choisit pas un algorithme sans regarder ce que le cerveau peut faire, et les trois niveaux se corrigent mutuellement. L'indépendance du niveau 2 est donc un choix de méthode du cognitivisme, non une évidence.",
        },
        {
          b: "piege",
          titre: "Les niveaux de Marr ne sont pas des échelons de taille",
          t: "Ce ne sont pas les niveaux d'organisation du vivant (molécule, cellule, organe, organisme). Ce sont trois **sortes de questions** sur un même système : quoi et pourquoi, comment, avec quoi. Une affirmation comme « le cerveau utilise la convolution gaussienne » est une affirmation algorithmique (niveau 2) ; « les cellules ganglionnaires réalisent ce filtrage » est une affirmation d'implémentation (niveau 3) ; « le système cherche les endroits où l'intensité change brusquement » est une affirmation de tâche (niveau 1).",
        },
        {
          b: "retenir",
          t: [
            "Marr (*Vision*, 1982) : théorie computationnelle (tâche), représentation et algorithme, implémentation.",
            "Les niveaux sont faiblement couplés ; le cognitivisme classique travaille aux deux premiers.",
            "Le niveau 1 a la priorité ; l'indépendance du niveau 2 par rapport au niveau 3 est un choix de méthode contesté.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "langage-pensee",
      titre: "Le langage de la pensée",
      blocs: [
        {
          b: "p",
          t: "Si penser, c'est calculer sur des symboles, ces symboles doivent former un système. Le troisième postulat du cognitivisme dit lequel : un **langage de la pensée**, dont les états mentaux seraient les phrases. L'idée est ancienne, et ses critiques aussi.",
        },
        {
          b: "def",
          titre: "langage de la pensée (mentalais)",
          t: [
            "Le **langage de la pensée**, ou **mentalais** (en anglais *mentalese*), est l'hypothèse de Jerry Fodor (*The Language of Thought*, 1975) selon laquelle penser, c'est manipuler des représentations qui ont une **structure syntaxique**, comme les phrases d'un langage interne.",
            "Ces phrases mentales ont une **syntaxe** (une forme : des parties et une manière de les combiner) et une **sémantique** (un contenu : elles sont vraies ou fausses). Comme celles des langues naturelles, elles sont composées d'éléments récurrents ; mais elles sont faites pour penser, non pour communiquer, et elles ne sont pas des phrases du français : le mentalais est antérieur à la langue maternelle.",
          ],
        },
        { b: "h", t: "Un discours mental avant le discours verbal" },
        {
          b: "histoire",
          titre: "Hobbes et le discours mental",
          t: "Dans le *Léviathan* (I, 4), Hobbes écrit que l'usage général de la parole est de transformer le « discours mental » en discours verbal, c'est-à-dire l'enchaînement des pensées en un enchaînement de mots. Locke, dans l'*Essai sur l'entendement humain* (III, 2), voit lui aussi dans les mots des signes des idées. Ian Hacking rappelle dans *Le plus pur nominalisme* (1993) un argument empirique moderne : les enfants sans langage ont des anticipations équivalentes à des généralisations, sans posséder les prédicats correspondants.",
        },
        {
          b: "p",
          t: "L'argument en faveur d'un discours mental antérieur au verbal se reconstruit ainsi, et Panis (*La démonstration dialectique*) l'examine comme une objection à sa thèse que toute prédication est formulée dans une langue :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Des êtres sans langue (animaux, nourrissons) résolvent des problèmes qui supposent des jugements.",
            "Les comportements sont invariants d'une langue à l'autre.",
            "Donc il existe un discours mental antérieur au discours verbal.",
          ],
        },
        {
          b: "p",
          t: "Panis répond en trois temps. (1) L'existence de ces prédications non linguistiques reste **hypothétique** : les performances des animaux et des enfants peuvent venir d'instincts ou de coïncidences. (2) Les langues partagent de nombreux universaux (Hagège, *L'homme de paroles*, 1985), si bien que les invariances du jugement peuvent venir du langage lui-même. (3) À supposer qu'elles existent, nous n'avons **aucun accès direct** à ces prédications : la pensée n'est pas un phénomène public observable, et seules des prédications formulées dans une langue se laissent examiner (Largeault, *Énigmes et controverses*, 1980).",
        },
        {
          b: "p",
          t: "Ces réponses ont du poids contre une forme faible de l'argument, et moins contre les formes qu'on lui donne aujourd'hui. L'absence d'accès direct est vraie de tous les états mentaux, y compris ceux d'autrui, et la science y supplée par des preuves **indirectes** que le premier point sous-estime : la psychologie du développement établit que les nourrissons s'attendent à ce qu'un objet ne traverse pas un autre (Spelke et son « noyau de connaissances » : objets, nombres, agents, espace ; Carey), et distinguent assez tôt le vivant de l'inerte. Mais ces résultats montrent qu'il y a des représentations *avant* la langue ; ils ne montrent pas qu'elles aient une syntaxe.",
        },
        {
          b: "piege",
          titre: "Trois thèses à ne pas confondre",
          t: "(a) La pensée est indépendante d'une langue naturelle particulière. (b) Il existe un système de représentation interne. (c) Ce système a une syntaxe combinatoire et une sémantique compositionnelle. Seule (c) est le mentalais de Fodor. Les enfants sans langue, les animaux, les images mentales (voir « Intentionnalité, croyance et contenu mental ») peuvent établir (a) et (b) sans que (c) soit acquise ; une carte, ou une image, représente sans être une phrase.",
        },
        { b: "h", t: "Les arguments de Fodor" },
        {
          b: "p",
          t: "Fodor donne plusieurs raisons de postuler un mentalais. Les deux premières tiennent à la structure de la pensée, la troisième à l'apprentissage du langage et des concepts.",
        },
        {
          b: "def",
          titre: "productivité, systématicité, compositionnalité",
          t: [
            "La **productivité** : avec des moyens finis, on peut former un nombre illimité de pensées distinctes (« Marie croit que Jean croit que Léa… »).",
            "La **systématicité** : l'aptitude à penser certaines pensées en entraîne d'autres, de même structure. Qui peut penser que Jean aime Marie peut penser que Marie aime Jean.",
            "La **compositionnalité** : le contenu d'une pensée complexe se calcule à partir du contenu de ses parties et de la manière dont elles sont assemblées.",
          ],
        },
        {
          b: "p",
          t: "L'**argument de la systématicité** (Fodor et Pylyshyn, « Connectionism and Cognitive Architecture: A Critical Analysis », *Cognition*, 1988) se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Qui peut penser *Jean aime Marie* peut penser *Marie aime Jean*.",
            "Cela s'explique si les pensées sont composées de parties recombinables (un nom pour Jean, un nom pour Marie, un prédicat pour aimer).",
            "Donc les pensées ont une structure combinatoire : il existe un langage de la pensée.",
          ],
        },
        {
          b: "p",
          t: "On ajoute la **cohérence inférentielle** : qui peut inférer *p* de *p et q* peut inférer *q* de *q et r*, quels que soient les contenus. La règle ne porte que sur la forme. C'est exactement ce que fait une logique formelle : de $p ∧ q$ on tire $p$ quels que soient $p$ et $q$ (voir, dans la logique « Logique propositionnelle », « Raisonner, argumenter, valider »).",
        },
        {
          b: "rem",
          titre: "Le miroir de la syntaxe et du sens",
          t: "C'est l'idée centrale du cognitivisme : on peut faire opérer des mécanismes sur la **forme** des phrases mentales, et obtenir des transformations qui respectent leur **contenu**, comme les règles d'un système de preuve respectent la vérité (voir « La correction » dans la logique « Métathéorie »). Haugeland en a fait une devise : si l'on prend soin de la syntaxe, la sémantique prendra soin d'elle-même. Les langages artificiels de la logique (et, en partie, les langues naturelles) ont des traits syntaxiques qui correspondent systématiquement à des traits sémantiques. L'argument du calculateur le dit sous forme brève : un calcul est une manipulation de symboles sensible à leur seule forme ; l'esprit paraît sensible à la forme de ses pensées ; il est donc analogue à un ordinateur. La section 7 discute si cela suffit à faire du sens.",
        },
        {
          b: "h",
          t: "L'apprentissage et les concepts innés",
        },
        {
          b: "p",
          t: "Voici l'argument tiré de l'apprentissage des langues. Apprendre le sens d'un mot, c'est formuler des hypothèses sur ce qu'il signifie et les tester. Mais on ne peut formuler ces hypothèses que dans un langage déjà disponible. Ce ne peut être la langue qu'on apprend : il faut donc une autre langue, qui ne s'apprend pas. Sinon, régression à l'infini. Donc le mentalais est inné.",
        },
        {
          b: "p",
          t: "Fodor (1975, puis « The Present Status of the Innateness Controversy », 1981) généralise l'argument aux concepts :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Apprendre un concept, c'est former et tester une hypothèse qui le contient.",
            "Former cette hypothèse exige déjà d'avoir ce concept.",
            "Donc les concepts primitifs ne s'apprennent pas : ils sont innés, et seulement déclenchés par l'expérience.",
          ],
        },
        {
          b: "p",
          t: "La conclusion est paradoxale : le nourrisson posséderait-il déjà le terme mentalais d'« éléphant » ? Fodor la tient pour presque inévitable, et il précise qu'« inné » ne veut pas dire présent à la naissance, mais déclenchable par l'expérience : un mot mental amorcé, que l'expérience réveille. Les adversaires refusent plutôt la première prémisse : Jesse Prinz et Susan Carey soutiennent qu'on peut acquérir des concepts sans les posséder d'avance, par une construction progressive à partir de ressources plus pauvres (Carey parle d'amorçage, *bootstrapping*).",
        },
        { b: "h", t: "Objections" },
        {
          b: "cartes",
          items: [
            { titre: "Le connexionnisme", t: "Des réseaux de neurones, qui n'ont pas de symboles discrets, semblent reproduire la systématicité. C'est l'objet de la section 6 (Smolensky, Elman, et la riposte de Fodor et McLaughlin, 1990)." },
            { titre: "La régression de l'interprète", t: "Qui lit les phrases du mentalais ? Un petit lecteur dans la tête (l'homoncule) devrait lui-même avoir un langage. Fodor répond qu'il n'y a pas de lecteur : les phrases causent des comportements par leurs propriétés formelles, comme les instructions d'un programme causent des opérations." },
            { titre: "L'argument du langage privé", t: "Wittgenstein (*Recherches philosophiques*, §§ 243 et suivants) soutient qu'un langage dont les règles seraient fixées par un seul locuteur, sans critère public d'application, n'en est pas un. Les fodoriens répondent que le mentalais n'est pas un langage que la personne emploie en suivant des règles qu'elle fixerait seule : ses états sont sub-personnels, comme le code interne d'une machine." },
            { titre: "La psychologie populaire réifiée", t: "Dennett et d'autres voient dans le mentalais la psychologie du sens commun (les croyances comme des phrases rangées) transformée en théorie. Pour eux, il n'y a pas de « texte » à déchiffrer dans le cerveau (voir « Intentionnalité, croyance et contenu mental », section sur l'interprétationnisme)." },
          ],
        },
        {
          b: "rem",
          titre: "Le statut empirique du mentalais",
          t: "Le mentalais reste une hypothèse inégalement confirmée. Il ne faut pas le confondre avec la parole intérieure, notre langue maternelle parlée en silence (voir « Intentionnalité, croyance et contenu mental », section sur la pensée et la parole intérieure), ni avec le solipsisme méthodologique de Fodor, traité dans le même chapitre. La question du rapport entre langage et pensée occupe aussi le domaine « Philosophie du langage » : voir « Langage, pensée, cognition et traduction », qui traite le *kalām nafsī*, la « parole de l'âme » des théologiens ashʿarites, question voisine à bien des égards.",
        },
        { b: "h", t: "Règles mentales ou modèles mentaux ?" },
        {
          b: "p",
          t: "Si le mentalais est un langage logique, raisonner devrait consister à appliquer des règles de déduction à des formules. C'est la théorie des **règles mentales** (Braine ; Rips, *The Psychology of Proof*, 1994), qui prête à l'esprit une logique naturelle comparable aux systèmes de déduction de la logique formelle (voir « Comparer les systèmes de preuve » dans la logique « Métathéorie »).",
        },
        {
          b: "def",
          titre: "théorie des modèles mentaux (Johnson-Laird, 1983)",
          t: "Selon Philip Johnson-Laird (*Mental Models*, 1983), pour juger la validité d'un raisonnement, on ne cherche pas de règle : on **construit des modèles**, c'est-à-dire des représentations de situations dans lesquelles les prémisses sont vraies, puis l'on regarde si la conclusion est vraie dans *tous* ces modèles. Les erreurs viennent de modèles **omis** : plus un raisonnement exige de modèles, plus il est difficile.",
        },
        {
          b: "p",
          t: "On reconnaît la méthode sémantique de la logique : un argument est invalide quand il admet un **contre-modèle** (voir « Raisonner, argumenter, valider »). Les deux théories rivalisent comme deux manières de comprendre le même fait, qu'on raisonne de façon à peu près valide : l'une par la syntaxe (des règles sur des formules), l'autre par la sémantique (des modèles de situations). Elles ne sont pas équivalentes comme hypothèses psychologiques, car elles prédisent des erreurs différentes ; la seconde est à l'aise avec des représentations qui ne sont pas des phrases, la première avec un langage de la pensée.",
        },
        {
          b: "retenir",
          t: [
            "Le mentalais (Fodor, 1975) : représentations à syntaxe combinatoire et à sémantique compositionnelle.",
            "Panis : l'argument des jugements non linguistiques est hypothétique et sans accès direct ; on distingue trois thèses, dont une seule est le mentalais.",
            "Arguments : productivité, systématicité, cohérence inférentielle ; apprentissage et innéité des concepts primitifs.",
            "Objections : connexionnisme, régression de l'interprète, langage privé, psychologie populaire réifiée.",
            "Règles mentales (Braine, Rips) contre modèles mentaux (Johnson-Laird) : syntaxe contre sémantique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "modularite",
      titre: "La modularité de l'esprit",
      blocs: [
        {
          b: "p",
          t: "Le quatrième postulat veut que l'esprit soit fait de **modules** spécialisés dans le traitement de l'information. Fodor, qui est d'abord un philosophe du langage, en fait la théorie en 1983. On se représente les modules comme des centres de traitement reliés par des voies de communication de l'information, à la manière des diagrammes en boîtes et en flèches de la neuropsychologie cognitive.",
        },
        {
          b: "def",
          titre: "module (Fodor, 1983)",
          t: [
            "Dans *The Modularity of Mind* (1983), Fodor appelle **module** un système cognitif doté d'un certain nombre de propriétés caractéristiques. Les modules sont les systèmes **périphériques** : les systèmes d'entrée (la perception, la compréhension du langage), qui traduisent les données des organes des sens en représentations que la pensée peut utiliser.",
            "À l'opposé, les **systèmes centraux** (la fixation des croyances, le raisonnement, la décision) ne sont pas, selon Fodor, modulaires.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Spécificité de domaine", t: "Un module traite une sorte d'informations (des sons de parole, des visages), non n'importe quoi." },
            { titre: "Caractère obligatoire", t: "Il opère automatiquement : on n'entend pas un mot de sa langue comme un bruit à volonté." },
            { titre: "Accès limité", t: "On n'a pas accès à ses étapes intermédiaires, seulement à son résultat : il est peu accessible à la conscience." },
            { titre: "Rapidité", t: "Il travaille en quelques centaines de millisecondes." },
            { titre: "Encapsulation informationnelle", t: "Il ne puise pas dans l'ensemble de ce que le sujet croit : il ne dispose que d'une base de données restreinte. C'est la propriété la plus importante." },
            { titre: "Sorties « superficielles »", t: "Ses résultats sont pauvres en interprétation : il dit ce qui est vu ou entendu, non ce que cela signifie pour la situation." },
            { titre: "Architecture neuronale fixe", t: "Il est associé à des structures neuronales déterminées." },
            { titre: "Pannes caractéristiques", t: "Ses défaillances ont des formes spécifiques (aphasies, agnosies)." },
            { titre: "Développement typique", t: "Il se met en place selon un rythme et une séquence caractéristiques." },
          ],
        },
        {
          b: "ex",
          titre: "L'illusion de Müller-Lyer",
          t: "Deux segments de même longueur, terminés l'un par des pointes de flèche tournées vers l'intérieur, l'autre vers l'extérieur, paraissent inégaux. L'illusion **persiste** quand tu as mesuré les segments et que tu sais qu'ils sont égaux. Le module de la perception visuelle n'a pas accès à ta croyance : il est **encapsulé**. Une inférence ordinaire, elle, se laisse corriger par tout ce que tu sais.",
        },
        {
          b: "h",
          t: "Trois sens de « modulaire »",
        },
        {
          b: "cartes",
          items: [
            { titre: "Modularité chomskienne", t: "Un module est une base de connaissances **innée** propre à un domaine : la grammaire universelle, par exemple. Fodor distingue ces « modules de Chomsky » (des corps de savoir) de ses propres modules (des mécanismes de traitement)." },
            { titre: "Modularité de Marr", t: "Le traitement de l'information est exécuté par des parties **relativement indépendantes** les unes des autres : c'est le principe de conception modulaire de Marr, une modularité *fonctionnelle* (voir section 2)." },
            { titre: "Modularité neurologique", t: "Les fonctions sont localisées dans des régions du cerveau et se dissocient en cas de lésion : une modularité *anatomique* ou neuropsychologique." },
          ],
        },
        {
          b: "piege",
          titre: "Modularité fonctionnelle et modularité anatomique",
          t: [
            "La première **n'implique pas** la seconde : un traitement peut se décomposer en étapes indépendantes sans que chaque étape ait un siège cérébral propre.",
            "Les neuropsychologues inférent des modules à partir de **dissociations** : un patient A perd la fonction a mais garde b, un patient B perd b mais garde a (double dissociation, Teuber, 1955). L'inférence n'est solide que si la modularité est vraie. Plaut (1995) a montré qu'un réseau non modulaire lésé peut produire des doubles dissociations. William Uttal (*The New Phrenology*, 2001) soutient que les composants psychologiques sont souvent des constructions ajoutées à chaque nouvelle méthode, comme la Grande Ourse relie des étoiles sans former un objet.",
          ],
        },
        {
          b: "def",
          titre: "connaissance tacite et états subdoxastiques",
          t: "Une **connaissance tacite** est un savoir qu'on ne sait pas dire : le locuteur applique une grammaire implicite (Chomsky, *Reflections on Language*, 1975) sans pouvoir l'énoncer. Martin Davies et Stephen Stich la distinguent de la **croyance** : ses états sont dits **subdoxastiques** (en deçà de la *doxa*, de l'opinion), car ils sont inaccessibles à la conscience et isolés des inférences de la pensée ordinaire. C'est ce que prédit l'encapsulation : les états d'un module ne sont pas des croyances du sujet.",
        },
        { b: "h", t: "Les systèmes centraux et la globalité de l'abduction" },
        {
          b: "p",
          t: "Pourquoi les systèmes centraux ne seraient-ils pas modulaires ? Fodor leur reconnaît deux caractères. Ils sont **quinéens** : la confirmation d'une hypothèse dépend des propriétés du système entier de nos croyances (l'idée est de Quine). Ils sont **isotropes** : n'importe quelle croyance peut être pertinente pour n'importe quelle autre. En 1983 Fodor concluait qu'il n'y a pour ainsi dire pas d'évidence directe, pour ou contre, sur la modularité des systèmes centraux, et que notre science cognitive n'a presque pas progressé sur eux, ce qui pourrait tenir précisément à leur non-modularité.",
        },
        {
          b: "p",
          t: "Dans *The Mind Doesn't Work That Way* (2000), Fodor tourne cette idée en argument contre la **modularité massive** : la thèse, défendue par la psychologie évolutionniste (Cosmides et Tooby ; Pinker, *How the Mind Works*, 1997 ; Sperber) et déjà avancée pour les phénomènes perceptifs (on cite Treisman, 1992), que l'esprit tout entier, central compris, est fait de modules. Son argument porte sur l'**abduction**, l'inférence à la meilleure explication (voir « Raisonner, argumenter, valider », section « Déduction, induction, abduction »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le raisonnement central est abductif : on cherche l'hypothèse qui explique le mieux.",
            "L'abduction est sensible à l'ensemble des croyances d'arrière-plan : elle est **globale**.",
            "Un module est encapsulé : il n'accède qu'à un sous-ensemble de l'information, il est **local**.",
            "Donc la cognition centrale n'est pas modulaire.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "r → ¬q", "r"],
          conclusion: "¬p",
          legende: "p : la cognition centrale est massivement modulaire ; q : ses processus sont locaux (ils ne consultent qu'une partie des croyances) ; r : le raisonnement central est abductif et global. Le schéma est valide (modus tollens) : le débat porte sur la vérité de « r » et sur le sens de « local ».",
        },
        {
          b: "p",
          t: "On en tire un **dilemme** : pour modéliser des raisons fiables d'émettre des hypothèses, il faudrait connaître tout l'arrière-plan des engagements (connaissances, croyances), ce qui est impossible ; si l'on se contente d'un sous-ensemble, on ne sait pas lequel, et la validité du modèle devient douteuse. Fodor y voit la même difficulté que le problème du cadre (section 5).",
        },
        {
          b: "p",
          t: "Fodor en tire aussi un soupçon contre ses adversaires : la modularité massive serait une **stratégie pour esquiver** la globalité de l'abduction, en maintenant que les processus mentaux dépendent de propriétés *locales* des représentations. Les défenseurs de la modularité massive répondent que leurs modules ne sont pas encapsulés au sens strict, qu'ils peuvent puiser dans des bases de données partagées (Sperber, Carruthers) et que des heuristiques simples font l'économie de la globalité (Gigerenzer). Le débat n'est pas clos.",
        },
        {
          b: "rem",
          titre: "Argument de principe, et non d'état de l'art",
          t: "L'argument de Fodor est un argument de **principe** : il ne dit pas que nous ne savons pas encore modéliser l'abduction, mais qu'on ne le pourra pas avec de tels moyens (voir section 5). Le commentateur dont nous suivons l'exposé le rapproche de l'incomplétude de Gödel, sans que Fodor y fasse allusion ; ce rapprochement est de lui, et il est lâche : le théorème de Gödel est une démonstration, l'argument de Fodor une conjecture sur ce qu'exige la rationalité (section 8). La date de l'ouvrage est 2000, non 2003, qui est celle de l'édition citée par l'auteur.",
        },
        {
          b: "rem",
          titre: "James, Descartes et l'atomisme mental",
          t: "L'auteur voit l'origine du modularisme dans une méthode : celle du *Discours de la méthode* (1637, 2e partie), dont les quatre préceptes sont l'évidence, la division des difficultés en autant de parcelles qu'il faut, l'ordre (du plus simple au plus composé) et les dénombrements complets. William James critique l'application de cette méthode à l'esprit : faire des états supérieurs des assemblages d'« idées simples » est, dit-il, une illusion ; ce qui nous est donné d'abord, ce sont des états mentaux concrets et globaux (voir « Conscience, qualia et phénoménologie » pour le courant de la conscience). Le rapprochement est une thèse interprétative : la modularité fonctionnelle de Marr n'est pas un atomisme, et Fodor critique lui-même l'associationnisme, qu'il retrouve dans le connexionnisme (section 6).",
        },
        {
          b: "rem",
          titre: "Un module de la pensée d'autrui ?",
          t: "La modularité a inspiré l'hypothèse d'un module de la **théorie de l'esprit**, dont le dysfonctionnement expliquerait l'autisme (Baron-Cohen, Leslie et Frith, 1985). Le test de la fausse croyance (proposé par Dennett en 1978, pratiqué par Wimmer et Perner en 1983) est traité dans « Intentionnalité, croyance et contenu mental » : on n'y revient pas.",
        },
        {
          b: "retenir",
          t: [
            "Fodor (*The Modularity of Mind*, 1983) : les systèmes périphériques (perception, langage) sont des modules ; neuf propriétés, dont l'encapsulation informationnelle.",
            "Trois sens de « modulaire » : chomskien (base innée), de Marr (fonctionnel), neurologique ; l'un n'implique pas l'autre.",
            "Systèmes centraux : quinéens et isotropes ; Fodor (2000) : l'abduction est globale, donc la modularité massive est exclue.",
            "Les états des modules sont subdoxastiques : ce ne sont pas des croyances.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "cadre",
      titre: "Le problème du cadre et les limites de la programmation",
      blocs: [
        {
          b: "p",
          t: "Un programme exécute ce qu'on lui a écrit. Un robot qui agit dans le monde doit en plus savoir ce qui, dans le monde, **change** quand il agit, et surtout ce qui **ne change pas**. Cette exigence, d'allure anodine, est devenue l'une des plus graves difficultés du cognitivisme.",
        },
        {
          b: "def",
          titre: "problème du cadre (*frame problem*)",
          t: [
            "McCarthy et Hayes (« Some Philosophical Problems from the Standpoint of Artificial Intelligence », 1969) le posent d'abord en logique : si l'on décrit une action par ses effets, il faut aussi écrire, pour chaque action et chaque propriété du monde, que l'action *ne modifie pas* cette propriété (des **axiomes de cadre**). Leur nombre explose.",
            "Dans un sens plus large, que Dennett (« Cognitive Wheels: The Frame Problem of AI », 1984) et Fodor popularisent : comment un système détermine-t-il, parmi tout ce qu'il croit, ce qui reste **pertinent** après une action, sans tout recalculer ?",
          ],
        },
        {
          b: "ex",
          titre: "Le gâteau et le mur",
          t: "Un robot sort un gâteau du four. Ce geste change la position du gâteau et la température du plateau. Il ne change ni la couleur des murs, ni la position du frigo, ni le nombre de fenêtres. Un humain n'y pense pas ; un programme qui doit *déduire* que rien d'autre ne bouge devra examiner une infinité de faits, et il aura brûlé le gâteau avant d'avoir fini.",
        },
        {
          b: "cartes",
          items: [
            { titre: "R1 (le naïf)", t: "Dans le conte de Dennett, un robot doit sauver sa batterie, posée sur un chariot qui porte aussi une bombe à retardement. Il tire le chariot, la bombe suit, elle explose : il n'avait pas vu cet effet secondaire de son geste." },
            { titre: "R1D1 (le déducteur)", t: "On le reprogramme pour déduire les conséquences de ses actes. Il commence à constater que tirer le chariot ne change pas la couleur des murs, puis qu'il ne change pas le nombre de roues… et la bombe explose pendant qu'il déduit." },
            { titre: "R2D1 (le déducteur du pertinent)", t: "On lui apprend à distinguer le pertinent de l'impertinent. Il passe son temps à écarter une à une les conséquences impertinentes : la bombe explose encore. Il ne suffit pas de savoir ce qu'il faut ignorer : il faut le faire sans l'examiner." },
          ],
        },
        {
          b: "p",
          t: "Le problème a un versant logique. La logique dynamique raisonne sur ce que **change** un programme ; la difficulté du cadre est de dire aussi, à peu de frais, ce qu'il ne change pas. On a cherché la réponse dans des logiques **non monotones** : la circonscription (McCarthy, 1980), la logique des défauts (Reiter, 1980). Mais les solutions naïves échouent sur des cas réputés, comme le problème du « tir de Yale » (Hanks et McDermott, années 1980). Pour l'espace Logique, voir la logique « Logique dynamique ».",
        },
        {
          b: "piege",
          titre: "Trois homonymes",
          t: "Le **problème du cadre** (*frame problem*, McCarthy et Hayes, 1969) n'a rien à voir avec le *frame* de Minsky (1974), structure de représentation des connaissances, présentée dans « Histoire et disciplines des sciences cognitives » sous le nom de prototype. On le traduit aussi parfois par « problème du cadre de référence » : l'expression est trompeuse, car le « cadre de référence » (le référentiel) est un terme de physique. Dis « problème du cadre ».",
        },
        { b: "h", t: "Du système expert à l'apprentissage" },
        {
          b: "p",
          t: "Un **système expert** (défini dans « Histoire et disciplines des sciences cognitives ») emmagasine assez de connaissances pour une situation circonscrite. Lors d'une séance de philosophie des sciences, Paul Germain demande ce qui se passe quand le domaine n'a plus de limite de principe : on ne peut plus donner à la machine tout le sens pertinent de la situation. Il interprète le problème du cadre comme le cas où le robot enrichit sa base à partir de son expérience.",
        },
        {
          b: "p",
          t: "Andler répond que les systèmes **apprennent** déjà, de façon limitée, et peuvent formuler des **métarègles**, c'est-à-dire des règles qui gouvernent l'admission d'exceptions à d'autres règles. Mais il n'y a pas de limite de principe au contexte ; l'homme y réussit, et l'ordinateur y échoue presque toujours. Il ajoute que le mot « apprendre » subit ici un glissement de sens : stocker de nouvelles règles n'est pas apprendre au sens où l'on apprend à nager, et il peut y avoir des raisons philosophiques de penser que le problème du cadre ne sera jamais résolu.",
        },
        {
          b: "ex",
          titre: "Pourquoi la logique classique ne suffit pas",
          t: "« Les oiseaux volent ; Titi est un oiseau ; donc Titi vole » est de la forme $p → q, p ⊨ q$. Si l'on apprend ensuite que Titi est un manchot, on voudrait **retirer** la conclusion. Or la conséquence logique classique est **monotone** : si $Γ ⊨ φ$, alors $Γ ∪ {ψ} ⊨ φ$ pour tout $ψ$. Ajouter une prémisse ne retire jamais une conclusion (l'ensemble devient seulement inconsistant, puis explosif : voir la logique « Logiques paraconsistantes »). Les règles avec exceptions demandent donc une logique autre, ou des métarègles qui gouvernent les exceptions.",
        },
        { b: "h", t: "Les échecs et la prévision" },
        {
          b: "p",
          t: "Lépine demande comment une machine répond sur l'avenir (une fin de partie) alors qu'on ne peut lui fournir toutes les parties possibles. La réponse a été donnée dans « Histoire et disciplines des sciences cognitives » : la force brute, et l'heuristique, qui est une procédure de recherche efficace mais non garantie, par opposition à l'algorithme. Deux ajouts. À l'époque de l'exposé (milieu des années 1980), les meilleurs programmes utilisaient surtout la force brute, sans viser le mat mais une position jugée meilleure par des évaluations statistiques. Depuis, les programmes de jeu ont dépassé les meilleurs joueurs (Deep Blue contre Kasparov, 1997).",
        },
        {
          b: "ex",
          titre: "Battre la machine en la sortant de son horizon",
          t: "Marcel-Paul Schützenberger rapporte que les joueurs experts battaient les machines en **simplifiant** la position (peu de pièces), puis en inventant un algorithme gagnant qui exigeait de voir 20 à 40 coups à l'avance, bien au-delà des 10 à 15 coups que le programme pouvait calculer. La machine a un horizon de calcul ; l'humain a des plans. La leçon est celle du problème du cadre : choisir ce qui compte vaut mieux que compter plus vite.",
        },
        {
          b: "histoire",
          titre: "Un témoin sévère : l'IA vue par Schützenberger",
          t: "Schützenberger situe en 1956, à une conférence du M.I.T., trois problèmes à la mode : la traduction automatique (abandonnée), la perception (un échec complet) et la démonstration automatique de théorèmes. Celle-ci occupe une dizaine d'années, puis on constate que, hors des exercices d'école, aucun programme ne produit de résultat intéressant. Les bases de connaissances sur le base-ball, abandonnées vers 1965, reviennent sous le nom de systèmes experts. C'est un témoignage personnel : la naissance de l'IA est ordinairement datée de la conférence de Dartmouth, la même année (voir « Histoire et disciplines des sciences cognitives »).",
        },
        { b: "h", t: "Arguments de fait, arguments de principe" },
        {
          b: "cartes",
          items: [
            { titre: "Argument de fait (d'état de l'art)", t: "On constate qu'aucune machine ne réussit encore telle tâche, donc le modèle est mauvais. Exemple : la reconnaissance vocale décevante des logiciels des années 1990, invoquée contre le computationnalisme. Il est fragile : un échec technique contingent ne réfute pas une thèse de principe, et les progrès le défont." },
            { titre: "Argument de principe", t: "On soutient que, quelle que soit la technique, un certain résultat est impossible. Exemples : la chambre chinoise de Searle (section 7), les arguments tirés de Gödel (section 8), la globalité de l'abduction de Fodor (section 4). Il n'est pas affaibli par les progrès techniques, mais il exige une démonstration." },
          ],
        },
        {
          b: "p",
          t: "L'argument de la reconnaissance vocale illustre la prudence nécessaire. Il visait les modèles logico-sémantiques, qui échouaient à modéliser le langage vivant. Or la reconnaissance vocale a ensuite progressé grâce aux réseaux de neurones profonds : l'échec condamnait donc plutôt la voie symbolique que le calcul en général, ce qui est un résultat intéressant du point de vue du connexionnisme (section 6), mais ne dit rien du sens (section 7). Andler en tire une règle : il y a un danger à *surestimer* les performances et à *sous-estimer* les ambitions théoriques du cognitivisme, programme philosophique et scientifique plus subtil qu'on ne le croit ; l'échec de réalisations technologiques ne condamne pas l'approche générale, pas plus que leur réussite ne la prouve.",
        },
        { b: "h", t: "Dreyfus : la critique phénoménologique" },
        {
          b: "p",
          t: "Hubert Dreyfus attaque l'IA dès « Alchemy and Artificial Intelligence » (1965), puis dans *What Computers Can't Do* (1972, remanié en 1979 et repris en 1992 sous le titre *What Computers Still Can't Do*). Il y relève quatre **hypothèses** de l'IA classique : *biologique* (le cerveau fonctionne par interrupteurs), *psychologique* (l'esprit opère par règles sur des données), *épistémologique* (toute connaissance peut être formalisée), *ontologique* (le monde est fait de faits indépendants). Appuyé sur Heidegger, Merleau-Ponty et Wittgenstein, il soutient que l'**expertise humaine** est un savoir-faire contextuel, qui n'a pas la forme de règles : un joueur d'échecs expert voit la situation, il ne la calcule pas (Dreyfus et Dreyfus, *Mind over Machine*, 1986).",
        },
        {
          b: "p",
          t: "Le problème du cadre est, pour lui, le symptôme du vice de départ : l'arrière-plan de signification dans lequel nous agissons n'est pas un ensemble de faits qu'on pourrait énumérer, c'est une manière d'être au monde. Les partisans de la représentation répondent que le savoir-faire peut reposer sur des représentations implicites (voir « Âme, corps et dualisme », section sur les critiques du dualisme et de la représentation, et « Conscience, qualia et phénoménologie »). Dreyfus lui-même a conclu en 2007 que l'IA « heideggérienne » avait échoué à son tour (*Why Heideggerian AI Failed*) : sa critique frappe des programmes, non l'idée qu'un jour, d'une autre manière, des machines pourraient agir avec compétence.",
        },
        {
          b: "retenir",
          t: [
            "Problème du cadre (McCarthy et Hayes, 1969) : dire ce qui ne change pas ; au sens large (Dennett, Fodor) : décider de ce qui est pertinent.",
            "La conséquence logique classique est monotone : les règles avec exceptions exigent des métarègles ou une logique non monotone.",
            "Un argument de fait (échec contingent) est fragile ; un argument de principe doit être démontré.",
            "Dreyfus : l'expertise est un savoir-faire contextuel qui ne se réduit pas à des règles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "connexionnisme",
      titre: "Le connexionnisme",
      blocs: [
        {
          b: "p",
          t: "Dans le **connexionnisme**, penser n'est pas manipuler des symboles un à un, mais laisser évoluer un grand réseau d'unités simples, reliées entre elles : un calcul massivement **parallèle**, d'où se dégagent des comportements **émergents**. Le cerveau de neurones est le modèle, l'ordinateur à programme n'est plus l'étalon.",
        },
        {
          b: "def",
          titre: "réseau connexionniste, neurone formel, poids",
          t: [
            "Un **réseau connexionniste** est un ensemble d'**unités** (ou neurones formels) reliées par des **connexions**. Chaque unité reçoit les activations de ses voisines, les multiplie par le **poids** de la connexion, fait la somme, et s'**active** si la somme pondérée atteint un **seuil**.",
            "L'**apprentissage** consiste à modifier les poids. Pour Smolensky, la force d'une connexion est une relation **statistique** entre activités, et la transmission de l'activation est une inférence statistique. La règle de Hebb (1949), la plus ancienne, renforce une connexion quand ses deux extrémités sont actives ensemble.",
          ],
        },
        {
          b: "ex",
          titre: "Un neurone formel à trois entrées",
          t: "Un neurone reçoit les entrées 1, 0 et 1 par des connexions de poids 2, 5 et −1, et son seuil est 1. La somme pondérée vaut 2 × 1 + 5 × 0 + (−1) × 1 = 1. Comme 1 ≥ 1, il s'active : sa sortie est 1. Changer le poids de la deuxième connexion n'y change rien (l'entrée est nulle), tandis que changer le poids de la troisième pourrait désactiver le neurone : le poids −1 est une connexion *inhibitrice*.",
        },
        {
          b: "histoire",
          titre: "De McCulloch et Pitts au perceptron, puis à la rétropropagation",
          t: "Warren McCulloch et Walter Pitts (« A Logical Calculus of the Ideas Immanent in Nervous Activity », *Bulletin of Mathematical Biophysics*, 1943 ; la date « 1948 » qu'on lit parfois est fausse) montrent que des neurones idéalisés, à seuil, calculent des fonctions logiques. Le perceptron de Rosenblatt (1957-1958) est présenté dans « Histoire et disciplines des sciences cognitives ». Minsky et Papert (*Perceptrons*, 1969) en démontrent les limites théoriques, dont l'impossibilité du ou exclusif pour une seule couche. On répète qu'ils auraient « tué » la recherche ; ils laissent surtout sans réponse la question de savoir apprendre dans des réseaux à plusieurs couches. Hopfield (1982) puis la **rétropropagation de l'erreur** (Rumelhart, Hinton et Williams, 1986, déjà entrevue par Werbos en 1974) et les deux volumes du groupe *Parallel Distributed Processing* (Rumelhart et McClelland, 1986) relancent la voie.",
        },
        {
          b: "p",
          t: "Le rapprochement avec la logique est instructif. Une unité à deux entrées de poids 1 et de seuil 2 calcule $p ∧ q$ (elle ne s'active que si les deux entrées sont actives) ; de seuil 1, elle calcule $p ∨ q$ ; une unité à une entrée de poids −1 et de seuil 0 calcule $¬p$. Reste le ou exclusif $p ⊕ q$ :",
        },
        {
          b: "table",
          f: ["p ∧ q", "p ∨ q", "p ⊕ q"],
          colonnes: "finales",
          legende: "Trois fonctions de deux entrées. Une unité à seuil réalise les deux premières ; la troisième lui est inaccessible, tant qu'elle est seule.",
        },
        {
          b: "thm",
          nom: "Le ou exclusif n'est pas calculable par une unité à seuil unique",
          t: "Aucune unité à seuil, de deux entrées binaires, ne calcule $p ⊕ q$.",
          preuve: [
            "Soient *a* et *b* les poids, *θ* le seuil : l'unité répond 1 si et seulement si *a*·*x* + *b*·*y* ≥ *θ*. Pour calculer le ou exclusif il faudrait : (0, 0) → 0, donc 0 < *θ* ; (1, 0) → 1, donc *a* ≥ *θ* ; (0, 1) → 1, donc *b* ≥ *θ* ; (1, 1) → 0, donc *a* + *b* < *θ*.",
            "Mais *a* ≥ *θ* et *b* ≥ *θ* donnent *a* + *b* ≥ 2*θ*, et 2*θ* > *θ* puisque *θ* > 0. On aurait *a* + *b* ≥ *θ* : contradiction. (On dit que le ou exclusif n'est pas **linéairement séparable**.)",
          ],
        },
        {
          b: "p",
          t: "Avec une couche intermédiaire, on y arrive, parce que $p ⊕ q ≡ (p ∨ q) ∧ ¬(p ∧ q)$ : une première unité calcule $p ∨ q$, une deuxième $¬(p ∧ q)$, et une troisième fait la conjonction des deux. Un perceptron à une seule couche ne peut donc pas calculer le ou exclusif ; un réseau à une couche cachée le peut (voir « Fonctions de vérité, connecteurs et circuits » dans la logique « Logique propositionnelle »).",
        },
        { b: "h", t: "Représentations distribuées, schèmes et attracteurs" },
        {
          b: "cartes",
          items: [
            { titre: "Représentation locale", t: "Un concept est porté par **une unité** (la « cellule grand-mère » : un neurone pour « ma grand-mère »). Elle est lisible, mais fragile, et elle fait du réseau un système de symboles déguisé." },
            { titre: "Représentation distribuée", t: "Un concept est un **schéma d'activation** sur beaucoup d'unités, chaque unité servant à beaucoup de concepts. Elle est robuste (la perte d'une unité dégrade doucement), et les concepts voisins ont des schémas voisins. Aucune unité ne signifie rien seule." },
          ],
        },
        {
          b: "def",
          titre: "schème, attracteur, théorie de l'harmonie",
          t: [
            "Un **schème** est une structure de connaissance stéréotypée qui permet des inférences rapides (Rumelhart) : le schème « restaurant » fait attendre une carte, un serveur, une addition. Dans le paradigme connexionniste, un schème n'est pas un objet stocké : c'est un **attracteur** d'un système dynamique.",
            "Un **attracteur** est un état (ou un ensemble d'états) vers lequel le système évolue depuis des états de départ voisins. La **théorie de l'harmonie** (Smolensky, 1986) dit que le réseau cherche l'état d'activation qui maximise la cohérence avec les contraintes que codent les poids : les attracteurs sont des **maxima d'harmonie** (de façon équivalente, des minima d'« énergie » chez Hopfield).",
          ],
        },
        {
          b: "p",
          t: "Cette dynamique donne une **mémoire adressable par le contenu** : un fragment du souvenir suffit à ramener le schème tout entier, parce que le réseau s'installe dans l'attracteur le plus proche. Andler en tire une méthode : on peut stimuler les unités périphériques d'un réseau d'automates et observer le **régime** atteint après installation (stable, oscillatoire, mixte ou chaotique), au lieu de s'en tenir à la relation entrée-sortie, ce qui prive de principes d'explication pertinents. L'étude des attracteurs relève du dynamicisme, présenté dans « Neurosciences cognitives et alternatives au cognitivisme ».",
        },
        { b: "h", t: "Symbolique et sub-symbolique" },
        {
          b: "def",
          titre: "symbolique et sub-symbolique (Smolensky, 1988)",
          t: "Dans « On the Proper Treatment of Connectionism » (*Behavioral and Brain Sciences*, 1988), Smolensky appelle **symbolique** le paradigme où les descriptions cognitives se font en termes de symboles, au sens *sémantique* (le symbole dénote) ou au sens *syntaxique* (le symbole est manipulé). Le **sub-symbolique** désigne le niveau en deçà du symbole : les unités ne sont pas des concepts mais des fragments de concept (des micro-traits), et un concept est un schéma d'unités.",
        },
        {
          b: "p",
          t: "Voici le contraste, en deux cartes, d'après Smolensky, Fodor et Pylyshyn :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Paradigme symbolique (C-R)", t: "Le savoir est dans des **structures symboliques**. Les entités descriptives sont des symboles, interprétables un à un, et le niveau d'analyse est conceptuel. Les représentations sont **locales** et ont une structure logico-syntaxique, **combinatoire**. Les règles portent sur la manipulation de symboles ; les inférences sont logiques, les contraintes dures, les variables discrètes, le traitement séquentiel. Les processus mentaux sont **sensibles à la structure combinatoire** des représentations ; les unités sémantiques se combinent par concaténation. La machine équivalente est celle de Turing et de von Neumann, et le stockage est simple (par indexation : on retrouve le contenu par son adresse)." },
            { titre: "Paradigme connexionniste (C-E)", t: "Le savoir est dans la **configuration des poids**. Les entités descriptives sont des constituants de symboles ; le niveau d'analyse est sous-conceptuel, et ce sont des configurations d'activités qui s'interprètent. Les représentations sont **distribuées** et sans structure combinatoire ; les règles portent sur la propagation d'activation, selon des équations différentielles ; les inférences sont statistiques, les contraintes souples, les variables continues, le traitement parallèle. Les processus mentaux sont **insensibles** à la structure combinatoire ; les unités se combinent par superposition. La machine équivalente est analogique (systèmes dynamiques) ; le stockage est plus complexe : la mémoire se retrouve par le contenu (on récupère une configuration à partir d'un fragment)." },
          ],
        },
        {
          b: "rem",
          titre: "Une coquille corrigée dans la source",
          t: "Le tableau dont s'inspire cette présentation écrit, pour la mémoire du paradigme symbolique, que « l'adresse est trouvée par le contenu » : les termes sont inversés. Dans une machine classique, c'est le **contenu qui se trouve par l'adresse** ; c'est le paradigme connexionniste qui offre une mémoire adressable par le contenu.",
        },
        {
          b: "piege",
          titre: "Ne pas caricaturer l'opposition",
          t: [
            "Les systèmes symboliques font des inférences **statistiques** (les raisonnements bayésiens manipulent des symboles et des probabilités), et un système connexionniste simulé sur un ordinateur est exécuté par un programme : il ne calcule pas d'autres fonctions que celles qu'une machine de Turing calcule (Siegelmann et Sontag, 1995, montrent que des réseaux récurrents sont au moins aussi puissants). La différence n'est pas dans ce qui est *calculable* mais dans l'**architecture**, c'est-à-dire dans ce que le système fait naturellement et ce qu'il doit imiter.",
            "On trouve aussi des architectures hybrides. L'opposition est un contraste de paradigmes, non deux espèces de machines étanches.",
          ],
        },
        {
          b: "p",
          t: "Selon l'article suivi ici, Smolensky lui-même critiquerait la capacité du sub-symbolique à rendre compte de la cognition supérieure, et le lien empirique du paradigme avec le cerveau resterait flou. Il faut le nuancer : d'ordinaire, Smolensky présente le symbolique comme une description **approchée** d'un niveau plus fin, ce qui est une relation de compatibilité partielle, non d'exclusion ; il reconnaît cependant que les modèles du moment ne traitent pas bien le raisonnement explicite et séquentiel. La comparaison avec l'éliminativisme (le connexionnisme comme argument contre les croyances discrètes) est faite dans « Identité, fonctionnalisme et causalité mentale ».",
        },
        { b: "h", t: "Le dilemme de Fodor et Pylyshyn" },
        {
          b: "p",
          t: "L'attaque la plus célèbre est celle de Fodor et Pylyshyn (1988). Elle repose sur la **sensibilité à la structure combinatoire** : un processus mental est sensible à la structure d'une représentation quand il s'applique à tout ce qui a cette forme, indépendamment du contenu. Que de $p ∧ q$ on tire $p$ vaut pour toute paire $p$, $q$. La pensée étant productive, systématique et compositionnelle (section 3), elle opère sur des représentations à structure combinatoire. Le connexionnisme, qui n'en a pas, ne peut pas l'expliquer, **sauf comme théorie de l'implémentation** : si un réseau réalise une architecture classique, il n'est qu'un moyen de réaliser le langage de la pensée, non une alternative.",
        },
        {
          b: "p",
          t: "Les connexionnistes répondent de plusieurs façons. Smolensky (1990) propose des représentations par produit tensoriel, qui codent des structures dans des schémas distribués ; Elman (1990) montre que des réseaux récurrents apprennent à traiter des phrases à constituants ; Pollack construit des mémoires récursives ; Chalmers (1993) soutient que des transformations sensibles à la structure s'obtiennent sans symboles classiques. Fodor et McLaughlin (1990) ripostent que la question n'est pas de savoir si un réseau *peut* être systématique, mais **pourquoi il l'est toujours** : dans une architecture classique, c'est une nécessité de la forme ; dans un réseau, on peut tout aussi bien entraîner un système qui ne l'est pas. Le débat reste ouvert. Les références de base sont Smolensky (1988), Rumelhart et McClelland (1986) et Churchland et Sejnowski (1990).",
        },
        {
          b: "retenir",
          t: [
            "Unité à seuil, poids, apprentissage : McCulloch et Pitts (1943), Rosenblatt (1957-1958), rétropropagation (1986).",
            "Une unité unique ne calcule pas le ou exclusif ; avec une couche cachée, oui.",
            "Représentations distribuées, schèmes comme attracteurs, harmonie ; mémoire adressable par le contenu.",
            "Fodor et Pylyshyn (1988) : la systématicité exige une structure combinatoire ; le connexionnisme n'est alors qu'une implémentation.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "chambre",
      titre: "Le sens des symboles : la chambre chinoise",
      blocs: [
        {
          b: "p",
          t: "Le formalisme de Hilbert, qui traite les démonstrations comme des manipulations de signes sans égard à leur sens, est une idée féconde pour la philosophie des mathématiques. Le cognitivisme veut davantage : rendre intelligible **toute** la pensée. Le sens redevient alors central. Andler le dit lors du séminaire où Dieudonné présentait le formalisme : les premiers cognitivistes, fascinés par les langages formels (Simon), ont tenté de faire l'économie du sens, peut-être parce qu'ils pensaient qu'il échapperait toujours à leur explication ; aujourd'hui la plupart des cognitivistes attribuent à la dimension sémantique un rôle fondamental, qu'ils n'ont pas encore expliqué.",
        },
        {
          b: "p",
          t: "Ce que le formalisme a de fort, c'est le **miroir** dont on a parlé (section 3) : un système de preuve correct fait que des transformations de formules, aveugles au sens, respectent la vérité (voir « La correction » et « Langage et métalangage » dans la logique « Métathéorie »). Mais ce miroir est une propriété *démontrée* des systèmes logiques bien faits. Le cognitivisme la suppose de l'esprit. John Searle conteste qu'elle suffise à faire du sens.",
        },
        { b: "h", t: "L'expérience de pensée de Searle (1980)" },
        {
          b: "histoire",
          titre: "Searle, « Minds, Brains, and Programs » (1980)",
          t: "L'article paraît dans *Behavioral and Brain Sciences* (3, 1980), accompagné de nombreuses réponses publiées. Searle y vise les programmes de compréhension de récits de Roger Schank (par exemple une histoire de restaurant sur laquelle le programme répond à des questions que le texte ne pose pas explicitement). Il y reviendra dans ses conférences de la BBC (*Minds, Brains and Science*, 1984) et dans « Is the Brain's Mind a Computer Program? » (*Scientific American*, 1990). Le texte de la source ne donne pas la date de 1980, qui est celle de la publication.",
        },
        {
          b: "ex",
          titre: "La chambre",
          t: "Un homme qui ne lit pas le chinois est enfermé dans une pièce, avec des boîtes de symboles chinois (une base de données) et un livre de règles, écrit en français, qui lui dit : *si tu reçois telle suite de signes, donne telle autre suite*. On glisse sous la porte des questions en chinois ; il cherche dans le livre, applique les règles et renvoie des réponses. Si le livre est assez bon, ses réponses sont indiscernables de celles d'un locuteur chinois. Pourtant, dit Searle, **il ne comprend pas un mot de chinois**. Et comme un ordinateur numérique n'a rien de plus que cet homme (il exécute un programme, c'est-à-dire des règles sur des symboles), aucun ordinateur ne comprend davantage, du seul fait d'exécuter un programme.",
        },
        {
          b: "def",
          titre: "IA forte et IA faible",
          t: [
            "L'**IA forte** est la thèse qu'un ordinateur convenablement programmé *a* un esprit : il comprend et possède, littéralement, des états cognitifs.",
            "L'**IA faible** est la thèse qu'un ordinateur est un **outil** de modélisation de l'esprit : il le simule, comme un modèle météorologique simule une tempête sans être humide. Searle n'attaque que la première.",
          ],
        },
        {
          b: "p",
          t: "Dans ses exposés ultérieurs, Searle ramène l'argument à des prémisses :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les programmes sont purement formels, syntaxiques.",
            "Les esprits ont un contenu sémantique : comprendre, c'est avoir un contenu, non seulement manipuler des signes.",
            "La syntaxe n'est ni constitutive de la sémantique, ni suffisante pour elle (c'est ce qu'illustre la chambre).",
            "Donc exécuter un programme ne suffit pas pour qu'il y ait un esprit : l'IA forte est fausse.",
          ],
        },
        {
          b: "argument",
          premisses: ["s", "(p ∧ s) → r", "¬r"],
          conclusion: "¬p",
          legende: "p : exécuter un programme suffit à constituer un esprit ; s : un programme est purement syntaxique ; r : la syntaxe seule suffit à produire un contenu sémantique. La deuxième prémisse condense l'idée que tout esprit a un contenu : si un programme suffisait à un esprit, la syntaxe suffirait donc à la sémantique. Le schéma est valide ; reste à savoir si ses prémisses sont vraies. La plus attaquable est la troisième (« ¬r »).",
        },
        { b: "h", t: "Les réponses et les ripostes" },
        {
          b: "cartes",
          items: [
            { titre: "Réponse du système", t: "L'homme ne comprend pas, mais **le système entier** (l'homme, le livre, les boîtes, la pièce) comprend, comme aucun neurone ne comprend mais le cerveau, si. *Searle* : que l'homme **mémorise** le livre et fasse tout dans sa tête ; il n'y aura plus de système au-delà de lui, et il ne comprendra toujours pas." },
            { titre: "Réponse du robot", t: "Donnons à la machine des caméras, des bras : un système en prise causale avec le monde, dont les symboles sont **ancrés** (Harnad, « The Symbol Grounding Problem », 1990). *Searle* : les signaux des capteurs sont de nouvelles suites de symboles pour l'homme enfermé, qui ne sait pas d'où elles viennent ; ce qu'on ajoute est de la syntaxe." },
            { titre: "Réponse du simulateur de cerveau", t: "Faisons simuler au programme le déroulement des décharges de tous les neurones d'un locuteur chinois. *Searle* : on simule des relations formelles, non les propriétés causales du cerveau ; on ne mouille pas en simulant une pluie." },
            { titre: "Réponse des autres esprits", t: "Nous n'attribuons de la compréhension à autrui que par son comportement ; si la machine se comporte pareillement, pourquoi lui en refuser ? *Searle* : la question n'est pas de savoir *comment* on sait qu'il y a compréhension, mais *ce qu'*elle est ; on ne peut pas bluffer sur ce point." },
            { titre: "Réponse des « nombreuses demeures »", t: "Un jour on construira peut-être des machines à causalité adéquate. *Searle* : alors ce ne sera plus de l'IA forte, qui disait que le *programme* suffit." },
          ],
        },
        {
          b: "p",
          t: "Deux critiques portent sur la méthode. Dennett a qualifié l'expérience de **pompe à intuition** : elle fait croire à ce que notre imagination ne voit pas (un livre de règles capable de simuler le chinois serait gigantesque et la rapidité exigée inimaginable, et le « système » n'a rien d'évident à nos yeux). Paul et Patricia Churchland (« Could a Machine Think? », 1990) proposent une parabole symétrique : un homme agite un aimant dans une pièce obscure ; aucune lumière n'apparaît ; en conclura-t-on que la lumière n'est pas un rayonnement électromagnétique ? La troisième prémisse de Searle, disent-ils, ne peut être admise sans dire d'avance que la syntaxe ne suffit pas, ce qui est la question.",
        },
        {
          b: "rem",
          titre: "Searle n'est pas dualiste",
          t: "Contre une lecture fréquente, Searle ne conclut pas à une âme immatérielle. Sa thèse positive, le **naturalisme biologique**, dit que la conscience et l'intentionnalité sont causées par le cerveau comme la digestion l'est par l'estomac : ce sont les **pouvoirs causaux** propres du cerveau qui comptent, et ni un programme ni, a priori, n'importe quel substrat. Il distingue l'intentionnalité **intrinsèque** (celle d'un esprit) et l'intentionnalité **dérivée** (celle qu'un observateur attribue à un thermostat, ou à un livre). La chambre chinoise réfute donc, si elle est juste, le computationnalisme *suffisant*, non le physicalisme (voir « Identité, fonctionnalisme et causalité mentale » pour le fonctionnalisme et la « nation chinoise » de Block, et « Conscience, qualia et phénoménologie » pour la conscience).",
        },
        { b: "h", t: "Le sens est-il seulement opératoire ?" },
        {
          b: "p",
          t: "Lors d'une séance consacrée à l'exposé de G. Granger, Paul Germain objecte au cognitivisme que le « sens » dont il parle est un **sens opératoire**, à l'intérieur d'un modèle : parler de sens pour rendre opératoire un processus, c'est parler d'un sens pour agir dans un modèle déjà restreint. Conclusion : le problème du sens et l'herméneutique sont réels, mais ils ne font pas sortir des modèles, dont l'intérêt reste opératoire.",
        },
        {
          b: "p",
          t: "Qu'est-ce qui pourrait fonder un sens qui ne soit pas seulement opératoire ? Les cognitivistes ont proposé trois voies. (1) Le **rôle** du symbole dans les inférences et les actions du système (une sémantique de rôle conceptuel, ou « procédurale »). (2) Un rapport **causal** ou informationnel au monde (Dretske, Fodor : voir « Intentionnalité, croyance et contenu mental »). (3) L'**ancrage** par l'action et la perception, que défendent Harnad et les approches incarnées. Searle objecte aux trois : un rôle, un lien causal ou un ancrage sont des relations ; il leur manque l'intentionnalité *intrinsèque*.",
        },
        {
          b: "rem",
          titre: "Ce que ce débat apporte à la théologie islamique",
          t: [
            "La chambre chinoise sépare deux choses que le langage courant confond : **se comporter comme si l'on comprenait** et **comprendre**. La tradition islamique n'a jamais identifié le savoir (*ʿilm*) à une conduite : dans le kalām, ashʿarites comme muʿtazilites tiennent que le savoir, la puissance et la volonté supposent un **vivant** (*ḥayy*) pour sujet ; et, pour les falāsifa et Rāzī, la compréhension est l'acte de l'âme rationnelle (*nafs nāṭiqa*) et non d'un mécanisme (voir « Âme et volonté dans la tradition islamique » et « Âme, corps et dualisme »). L'argument de Searle apporte à cette tradition un allié sur un point précis : l'exécution d'un programme n'a pas été montrée suffisante pour comprendre.",
            "Il faut s'arrêter là. Searle refuse le dualisme, et l'argument ne démontre ni l'existence d'une âme immatérielle, ni sa survie, ni a fortiori un enseignement de la révélation. Il laisse ouvertes plusieurs sorties (naturalisme biologique, dualisme, hylémorphisme). Et ses opposants, qui disent que la question est mal posée, ont des arguments sérieux, dont la comparaison avec la lumière. L'apologétique honnête y trouve un **point d'appui**, non une preuve.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Searle (*Behavioral and Brain Sciences*, 1980) : la manipulation de symboles selon des règles ne suffit pas à constituer un contenu sémantique ; IA forte fausse, IA faible intacte.",
            "Réponses : du système, du robot, du simulateur de cerveau, des autres esprits, des « nombreuses demeures » ; Dennett : pompe à intuition ; Churchland : la pièce lumineuse.",
            "Searle est un naturaliste biologique, non un dualiste ; l'argument ne prouve pas l'immatérialité de l'âme.",
            "Le sens opératoire (Germain) et l'ancrage des symboles (Harnad) sont les deux enjeux qui restent.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "godel",
      titre: "Calcul, Gödel, Lucas et Penrose",
      blocs: [
        {
          b: "p",
          t: "Dernière famille d'arguments de principe contre le computationnalisme : celle qui s'appuie sur les limites du calcul. Les théorèmes eux-mêmes sont exposés dans la logique « Métathéorie », aux chapitres « Les théorèmes d'incomplétude » et « Décidabilité et calculabilité » ; on les rappelle en une phrase. Pour toute théorie cohérente, effectivement axiomatisée et assez riche pour parler d'arithmétique, il existe un énoncé de Gödel qui est vrai (dans les entiers naturels) mais que la théorie ne démontre pas ; et il existe des problèmes (celui de l'arrêt) qu'aucune machine de Turing ne décide. Ce chapitre-ci ne traite que de l'usage qu'on en fait pour parler de l'esprit.",
        },
        { b: "h", t: "L'argument de Lucas (1961)" },
        {
          b: "histoire",
          titre: "Lucas, « Minds, Machines and Gödel » (1961)",
          t: "John Lucas publie son article dans *Philosophy* (36, 1961). Il avait été devancé, pour la discussion, par Turing, qui range en 1950 (« Computing Machinery and Intelligence », *Mind*) l'**objection mathématique** parmi les objections à l'idée que les machines pensent : il répond que les humains se trompent aussi et que rien ne prouve que l'intelligence humaine échappe à cette limitation. Putnam (« Minds and Machines », 1960) avait déjà fait observer, à propos d'un argument voisin, que le théorème ne vaut contre un esprit que si l'on sait qu'il est cohérent.",
        },
        {
          b: "p",
          t: "Lucas raisonne ainsi. Supposons que l'esprit soit une machine, c'est-à-dire un système formel cohérent *F*. Le théorème de Gödel donne un énoncé *G*, indémontrable dans *F*. Mais **nous voyons** que *G* est vrai (puisqu'il dit qu'il est indémontrable, et qu'il l'est). Donc notre esprit fait quelque chose que *F* ne fait pas, donc il n'est pas *F*. Comme cela vaut pour toute machine, aucune machine ne modélise l'esprit.",
        },
        {
          b: "argument",
          premisses: ["p → ¬r", "r"],
          conclusion: "¬p",
          legende: "p : l'esprit est une machine formelle cohérente F ; r : l'esprit établit la vérité de l'énoncé de Gödel de F (ce que F ne peut pas faire). Le schéma est valide (modus tollens) ; toute la question est de savoir à quelles conditions on a le droit de poser « r ».",
        },
        {
          b: "p",
          t: "Voici la prémisse cachée. « Voir » que *G* est vrai suppose de **savoir que *F* est cohérente** : si *F* est incohérente, elle démontre tout, y compris *G*. Or, par le second théorème de Gödel, une théorie suffisamment riche ne peut pas démontrer sa propre cohérence. Benacerraf (« God, the Devil, and Gödel », *The Monist*, 1967) en tire le diagnostic : on n'obtient qu'un conditionnel, qui se formalise ainsi.",
        },
        {
          b: "argument",
          premisses: ["p → (r → t)", "r"],
          conclusion: "p → t",
          legende: "p : l'esprit est une machine F ; r : l'esprit établit la vérité de l'énoncé de Gödel de F ; t : l'esprit sait que F est cohérente. Première prémisse : établir la vérité de l'énoncé de Gödel de F exige de savoir que F est cohérente. Conclusion : si l'esprit est une machine et peut établir son énoncé de Gödel, alors il sait que cette machine est cohérente. Valide ; mais « t » est précisément ce que nul n'a montré, et que Gödel rend suspect.",
        },
        { b: "h", t: "Les objections" },
        {
          b: "cartes",
          items: [
            { titre: "Savoir sa propre cohérence", t: "Nous ne savons pas que nous sommes cohérents, encore moins quel programme nous serions. Si nous étions une machine, nous ne pourrions, d'après Benacerraf, soit pas savoir laquelle, soit pas la savoir cohérente. D. Lewis (« Lucas against Mechanism », 1969 ; « Lucas against Mechanism II », 1979) développe la critique : pour exhiber l'énoncé de Gödel d'une machine, il faut la connaître." },
            { titre: "Nous sommes incohérents", t: "Les humains se contredisent. Un système incohérent démontre son énoncé de Gödel (il démontre tout) : le théorème ne lui oppose rien. Lucas répond qu'un esprit incohérent affirmerait n'importe quoi, et que ce n'est pas notre cas. Mais une machine peut être incohérente en théorie sans l'être en pratique, et une logique qui refuse l'explosion a ses modèles (voir « Logiques paraconsistantes »)." },
            { titre: "Une machine plus grande", t: "L'énoncé de Gödel de *T* est démontrable dans *T* augmentée de la cohérence de *T*. Une machine peut aussi bien utiliser cette théorie plus forte, et ainsi de suite (Turing, 1939, étudie ces logiques par ordinaux). Aucune machine unique ne parcourt toute la suite, mais rien ne prouve que nous le puissions non plus." },
            { titre: "Un esprit qui apprend", t: "Un programme peut se modifier. L'argument vise un système formel *fixe*, pas un système qui change ses règles avec l'expérience ; et le théorème ne dit rien d'un processus qu'on ne peut pas décrire d'avance par un seul ensemble d'axiomes." },
          ],
        },
        {
          b: "rem",
          titre: "La disjonction de Gödel",
          t: "Gödel lui-même énonçait en 1951 une alternative : ou bien l'esprit humain surpasse toute machine finie, ou bien il existe des problèmes diophantiens absolument indécidables. Il n'a pas prétendu trancher, et les théorèmes n'établissent aucune des deux branches. Le piège « L'esprit humain dépasse les machines (Lucas, Penrose) » du chapitre « Les théorèmes d'incomplétude » en donne le défaut principal ; on en détaille ici l'histoire et la structure.",
        },
        { b: "h", t: "Penrose : *The Emperor's New Mind* et *Shadows of the Mind*" },
        {
          b: "p",
          t: "Roger Penrose reprend l'argument dans *The Emperor's New Mind* (1989) et, mieux armé, dans *Shadows of the Mind* (1994 ; la source cite la traduction française de 1995, *Les ombres de l'esprit*). Il soutient qu'il y a une **impossibilité de principe** à simuler la compréhension mathématique humaine par un algorithme. Sa version de 1994 raisonne ainsi : supposons que la compréhension mathématique de tous les humains soit capturée par une procédure calculable *F*, que nous savons correcte (qui ne démontre que des vérités) ; nous pourrions alors construire l'énoncé de Gödel de *F* et *voir* qu'il est vrai, alors que *F* ne le démontre pas ; contradiction. Donc notre compréhension n'est pas capturée par un algorithme *connaissable*.",
        },
        {
          b: "p",
          t: "La controverse est restée vive. Putnam (compte rendu de *Shadows of the Mind*, *Bulletin of the American Mathematical Society*, 1995) fait valoir que l'argument de Penrose repose sur l'hypothèse que nous savons que notre raisonnement est correct, et que les mathématiciens ne sont pas sûrs de l'être ; Chalmers et Feferman (1995, dans la revue *Psyche*) ont publié des critiques détaillées ; Penrose a répondu dans la même revue (1996), en jugeant invraisemblable qu'un algorithme **inconnaissable** soit à la source de notre insight. À l'argument s'ajoute une thèse de physique : la conscience exigerait des processus non calculables, liés à une théorie encore inconnue de la gravité quantique (Penrose et Hameroff y ajoutent un rôle des microtubules : voir « Neurosciences cognitives et alternatives au cognitivisme »). Cette partie ne dépend pas de la première.",
        },
        {
          b: "piege",
          titre: "Ce que le théorème de Gödel ne dit pas",
          t: "La source dont on tire cet exposé écrit que le théorème « postule qu'un système formel ne peut être à la fois consistant et complet », et que les paradigmes computationnels, systèmes formels, « contiennent donc leur propre incohérence ». C'est faux. Le théorème vaut pour les théories cohérentes, effectivement axiomatisées, qui contiennent assez d'arithmétique ; il ne dit pas que ces théories sont incohérentes, il dit qu'elles sont **incomplètes**. Et un programme qui simule un esprit n'est pas, comme tel, un système formel d'arithmétique soumis à ces hypothèses.",
        },
        { b: "h", t: "Ordinateurs quantiques et calculabilité" },
        {
          b: "def",
          titre: "qubit",
          t: "Un **qubit** est un système quantique à deux états de base, notés |0⟩ et |1⟩ ; son état est une superposition linéaire α|0⟩ + β|1⟩, où α et β sont des nombres complexes tels que |α|² + |β|² = 1. Un registre de *n* qubits peut être dans une superposition de 2ⁿ états de base.",
        },
        {
          b: "p",
          t: "Cette notion est parfois invoquée pour dire qu'il faudra « abandonner l'approche computationnelle non quantique ». C'est inexact, pour trois raisons. (1) La source écrit que *n bits* peuvent coder 2ⁿ valeurs ; ce sont *n qubits* qui peuvent former une superposition de 2ⁿ états ; *n* bits, eux, n'en contiennent qu'une à la fois. (2) Un ordinateur quantique ne calcule **pas plus** qu'une machine de Turing : David Deutsch (1985) définit la machine de Turing quantique, et elle calcule les mêmes fonctions ; un ordinateur classique peut la simuler, plus lentement. Il peut seulement être plus **rapide** pour certains problèmes (Shor, 1994, pour la factorisation). (3) La téléportation quantique réalisée par Bouwmeester et son équipe (1997) transfère l'**état** d'un photon à un autre ; ce n'est ni un transport de matière ni un moyen de calculer l'incalculable. Si la conscience exige un jour de la physique quantique, ce sera une hypothèse de physique, non une conséquence de la théorie du calcul (voir « Neurosciences cognitives et alternatives au cognitivisme »).",
        },
        {
          b: "rem",
          titre: "Ce que ces arguments apportent à la théologie islamique",
          t: "Des apologètes invoquent Gödel pour dire que l'esprit humain dépasse toute machine, donc qu'il y a en nous un principe immatériel. L'argument ne passe pas : il n'établit au mieux qu'une **alternative** (la disjonction de Gödel), et il ne parle pas d'âme. La tradition (Avicenne et son « homme volant », Rāzī et sa preuve de la réalité de l'âme par la conscience de soi) ne s'est d'ailleurs pas appuyée sur ce genre de preuve : voir « Âme, corps et dualisme » et « Âme et volonté dans la tradition islamique ». Ce qu'on peut dire avec rigueur est plus modeste et plus solide : **aucun résultat de logique ni de physique n'oblige à identifier l'esprit à un programme**, et personne n'a non plus démontré le contraire. La parole du Coran sur l'âme, dont on a dit dans « Âme, corps et dualisme » qu'elle ne la définit pas, invite à la même sobriété.",
        },
        {
          b: "retenir",
          t: [
            "Lucas (1961), Penrose (1989, 1994) : puisqu'une machine ne peut démontrer son énoncé de Gödel, l'esprit, qui le voit vrai, n'est pas une machine.",
            "Prémisse cachée : savoir que la machine est cohérente ; Benacerraf (1967) : on n'obtient qu'un conditionnel ; objections : incohérence, machine plus forte, esprit qui apprend.",
            "Le théorème de Gödel ne dit pas que les systèmes formels sont incohérents ; il dit qu'ils sont incomplets.",
            "Un ordinateur quantique ne calcule pas d'autres fonctions qu'une machine de Turing ; il peut seulement aller plus vite.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "hobbes-calculer",
      niveau: 1,
      notions: ["postulats"],
      type: "qcm",
      question: "Qui écrit, dans le *Léviathan* (1651), que raisonner n'est rien d'autre que calculer ?",
      options: [
        o("Thomas Hobbes", "C'est lui : raisonner, c'est additionner et soustraire les conséquences des noms généraux.", true),
        o("René Descartes", "Descartes pense l'esprit comme une substance pensante, non comme un calcul sur des noms."),
        o("Alan Turing", "Turing travaille trois siècles plus tard ; il donne un modèle précis du calcul, non la formule."),
        o("Herbert Simon", "Simon, avec Newell, reprend l'idée au XXe siècle, mais elle est plus ancienne."),
      ],
    },
    {
      id: "cogn-vs-sciences-cognitives",
      niveau: 1,
      notions: ["postulats"],
      type: "vraifaux",
      affirmation: "Les expressions « sciences cognitives » et « cognitivisme » désignent exactement la même chose.",
      juste: false,
      pourquoi: "Les sciences cognitives sont un champ de disciplines ; le cognitivisme est une doctrine particulière de ce champ (la pensée comme calcul sur des symboles). Les assimiler est une faute d'épistémologie : le connexionnisme, l'énaction ou le dynamicisme sont aussi des approches des sciences cognitives.",
    },
    {
      id: "these-hors-cognitivisme",
      niveau: 1,
      notions: ["postulats"],
      type: "qcm",
      question: "Lequel de ces mots ne désigne pas une thèse du cognitivisme classique, au sens d'Andler (1992) ?",
      options: [
        o("Fonctionnalisme", "C'est la première thèse : un plan de description fonctionnel, indépendant du plan physique."),
        o("Représentationnalisme", "C'est la deuxième : les états du niveau fonctionnel sont des états à contenu."),
        o("Computationnalisme", "C'est la troisième : ces états sont des formules, sur lesquelles se font des calculs."),
        o("Énactivisme", "C'est la réponse : l'énactivisme rejette précisément les représentations internes qu'exige le cognitivisme.", true),
      ],
    },
    {
      id: "auteur-chambre",
      niveau: 1,
      notions: ["chambre"],
      type: "qcm",
      question: "Qui a imaginé l'expérience de pensée de la « chambre chinoise » (1980) ?",
      options: [
        o("John Searle", "C'est lui, dans « Minds, Brains, and Programs », *Behavioral and Brain Sciences*, 1980.", true),
        o("Alan Turing", "Turing a proposé un test de comportement (1950) ; la chambre chinoise est dirigée, au contraire, contre l'idée que le comportement suffit."),
        o("Jerry Fodor", "Fodor est le théoricien du langage de la pensée et de la modularité."),
        o("John Lucas", "Lucas est l'auteur d'un argument tiré de Gödel (1961), non de la chambre chinoise."),
      ],
    },
    {
      id: "mentalais-def",
      niveau: 1,
      notions: ["mentalais"],
      type: "qcm",
      question: "Qu'est-ce que le « mentalais » pour Fodor ?",
      options: [
        o("Un système de représentations internes à syntaxe combinatoire et à sémantique compositionnelle", "C'est l'hypothèse du langage de la pensée : penser, c'est manipuler des phrases mentales.", true),
        o("Le français qu'on se parle silencieusement à soi-même", "Les phrases mentales ne sont pas des phrases d'une langue naturelle ; le mentalais est antérieur à la langue maternelle."),
        o("Un langage artificiel conçu pour communiquer avec les ordinateurs", "Le mentalais n'est pas fait pour communiquer, mais pour penser."),
        o("Le dialecte d'un groupe linguistique minoritaire", "Rien à voir : le mot vient de l'anglais *mentalese*."),
      ],
    },
    {
      id: "module-exemple",
      niveau: 1,
      notions: ["modularite"],
      type: "qcm",
      question: "Laquelle de ces capacités relève, selon Fodor (1983), d'un module plutôt que des systèmes centraux ?",
      options: [
        o("Reconnaître les mots d'une phrase entendue dans sa propre langue", "La perception et la compréhension du langage sont des systèmes d'entrée : rapides, obligatoires, encapsulés.", true),
        o("Décider si l'on croit un témoin", "Fixer une croyance en pesant des indices est un processus central, global, qui puise dans tout ce qu'on sait."),
        o("Choisir la meilleure explication d'un phénomène étrange", "C'est de l'abduction, que Fodor tient pour globale et donc non modulaire."),
        o("Peser les raisons d'une grande décision de vie", "Le raisonnement pratique est central, non modulaire."),
      ],
    },
    // ── niveau 2
    {
      id: "ia-forte-faible",
      niveau: 2,
      notions: ["chambre"],
      type: "qcm",
      question: "Que soutient l'« IA forte », telle que Searle l'attaque ?",
      options: [
        o("Qu'un ordinateur convenablement programmé a littéralement un esprit et comprend", "C'est la définition : l'exécution du programme suffirait à constituer des états cognitifs.", true),
        o("Qu'un ordinateur est un outil utile pour modéliser l'esprit", "C'est l'IA *faible*, que Searle ne conteste pas."),
        o("Qu'un ordinateur sera un jour plus rapide que le cerveau", "C'est une question de performance, non de nature."),
        o("Que le cerveau n'est pas un organe physique", "La thèse concerne les ordinateurs, et Searle n'est pas dualiste."),
      ],
    },
    {
      id: "neurone-formel-calcul",
      niveau: 2,
      notions: ["connexionnisme"],
      type: "nombre",
      question: "Un neurone formel reçoit les entrées 1, 0 et 1 par des connexions de poids 2, 5 et −1 ; son seuil est 1. Il sort 1 si la somme pondérée atteint ou dépasse le seuil, 0 sinon. Que vaut sa sortie ?",
      reponse: 1,
      pourquoi: "La somme pondérée vaut 2 × 1 + 5 × 0 + (−1) × 1 = 1. Comme 1 ≥ 1, le neurone s'active : sa sortie est 1.",
    },
    {
      id: "perceptron-ou-exclusif",
      niveau: 2,
      notions: ["connexionnisme"],
      type: "vraifaux",
      affirmation: "Un perceptron à une seule couche peut calculer le ou exclusif.",
      juste: false,
      pourquoi: "Le ou exclusif n'est pas linéairement séparable : aucune unité à seuil unique ne le calcule (il faut une couche cachée). C'est la limite que Minsky et Papert ont démontrée en 1969.",
    },
    {
      id: "portes-table",
      niveau: 2,
      notions: ["connexionnisme"],
      type: "table",
      formules: ["p ∧ q", "p ∨ q", "p ⊕ q"],
      colonnes: "finales",
      consigne: "Dresse la table de ces trois fonctions de deux entrées.",
      explication: "Une unité de poids 1, 1 et de seuil 2 calcule la première ; de seuil 1, la deuxième. La troisième (vraie quand les deux entrées diffèrent) n'est le résultat d'aucune unité seule.",
    },
    {
      id: "systematicite-fait",
      niveau: 2,
      notions: ["systematicite"],
      type: "qcm",
      question: "Lequel de ces faits illustre la **systématicité** de la pensée ?",
      options: [
        o("Qui peut penser que Jean aime Marie peut penser que Marie aime Jean", "C'est l'exemple de Fodor et Pylyshyn : l'aptitude à une pensée entraîne celle d'une pensée de même structure.", true),
        o("Un enfant apprend plus vite avec des images qu'avec des mots", "C'est un fait sur l'apprentissage, sans rapport avec la recombinaison de parties."),
        o("La mémoire diminue avec l'âge", "C'est un fait de psychologie, sans rapport avec la structure des pensées."),
        o("On ne peut pas décrire un goût à qui ne l'a jamais éprouvé", "Cela relève des qualia, non de la systématicité."),
      ],
    },
    {
      id: "shannon-sens",
      niveau: 2,
      notions: ["metaphore"],
      type: "vraifaux",
      affirmation: "La théorie de l'information de Shannon (1948) mesure la quantité d'information indépendamment de son sens.",
      juste: true,
      pourquoi: "Shannon mesure la réduction d'incertitude apportée par un message, en bits ; il ne dit rien de ce que le message signifie. C'est pourquoi le cognitivisme a besoin d'une notion *sémantique* d'information en plus.",
    },
    {
      id: "marr-tache",
      niveau: 2,
      notions: ["marr"],
      type: "qcm",
      question: "« Pour voir les objets, le système doit repérer les endroits où l'intensité lumineuse change brusquement. » À quel niveau de Marr appartient cette phrase ?",
      options: [
        o("La théorie computationnelle (la tâche)", "Elle dit *ce que* le système calcule et *pourquoi* : extraire les contours.", true),
        o("L'algorithme et sa représentation", "Elle ne dit pas *comment* : pas de procédure, pas de représentation."),
        o("L'implémentation matérielle", "Elle ne parle ni de neurones ni de circuits."),
        o("Aucun : ce n'est pas une affirmation sur le système", "C'est bien une affirmation sur la fonction que le système remplit."),
      ],
    },
    {
      id: "qubits-nombre",
      niveau: 2,
      notions: ["calculabilite"],
      type: "nombre",
      question: "Dans quelle superposition d'états de base un registre de 4 qubits peut-il se trouver ? Donne le nombre d'états de base superposables.",
      reponse: 16,
      pourquoi: "Un registre de n qubits peut être dans une superposition de 2ⁿ états de base ; avec n = 4, on a 2⁴ = 16. (Ce sont les qubits, non les bits, qui ont cette propriété.)",
    },
    // ── niveau 3
    {
      id: "symboles-necessaires-suffisants",
      niveau: 3,
      notions: ["postulats"],
      type: "qcm",
      question: "Newell et Simon (1976) affirment qu'un système de symboles physiques a les moyens **nécessaires et suffisants** de l'action intelligente générale. Que s'ensuit-il, si l'hypothèse est vraie ?",
      options: [
        o("Tout être capable d'intelligence générale, l'homme compris, est un système de symboles physiques ; et une machine convenablement organisée de ce genre peut être intelligente", "Nécessité : l'intelligence générale suppose un tel système. Suffisance : un tel système, bien organisé, y parvient.", true),
        o("Seuls les ordinateurs numériques sont intelligents", "La nécessité porte sur les systèmes de symboles physiques en général (le cerveau en est un, selon l'hypothèse), non sur les ordinateurs."),
        o("L'IA forte est démontrée", "L'hypothèse est présentée comme empirique ; elle se teste par des programmes, et elle ne dit rien de la conscience ni de la compréhension."),
        o("Le cerveau ne contient aucun symbole", "C'est le contraire : si l'hypothèse est vraie, il en contient."),
      ],
    },
    {
      id: "marr-algorithme",
      niveau: 3,
      notions: ["marr"],
      type: "qcm",
      question: "« On lisse l'image par une convolution avec une gaussienne, puis on cherche les passages par zéro de la dérivée seconde. » À quel niveau de Marr appartient cette phrase ?",
      options: [
        o("La représentation et l'algorithme", "Elle décrit *comment* on obtient les contours : une procédure et la représentation qu'elle manipule.", true),
        o("La théorie computationnelle", "Ce niveau dirait seulement qu'on extrait les contours, et pourquoi."),
        o("L'implémentation matérielle", "Elle ne dit pas quels neurones ou quels circuits réalisent le filtrage."),
        o("Elle relève des trois à la fois", "Les niveaux sont des questions distinctes, même s'ils sont liés."),
      ],
    },
    {
      id: "muller-lyer-encapsulation",
      niveau: 3,
      notions: ["modularite"],
      type: "qcm",
      question: "L'illusion de Müller-Lyer persiste quand tu as mesuré les segments et sais qu'ils sont égaux. Quelle propriété des modules de Fodor cela illustre-t-il ?",
      options: [
        o("L'encapsulation informationnelle", "Le module de la vision n'a pas accès à ce que tu crois : il ne puise que dans une base restreinte.", true),
        o("La rapidité", "Elle est réelle mais ne rend pas compte de la persistance de l'illusion malgré ce qu'on sait."),
        o("L'architecture neuronale fixe", "Elle concerne le siège cérébral, non la résistance à la croyance."),
        o("Les pannes caractéristiques", "Elles concernent les lésions, non cette illusion normale."),
      ],
    },
    {
      id: "frame-homonymes",
      niveau: 3,
      notions: ["cadre"],
      type: "vraifaux",
      affirmation: "Le problème du cadre (McCarthy et Hayes, 1969) et le *frame* de Minsky (1974) désignent la même chose.",
      juste: false,
      pourquoi: "Le problème du cadre demande comment un système sait ce que son action change et ne change pas, et ce qui reste pertinent. Le *frame* de Minsky est une structure de représentation des connaissances (un prototype). Les deux mots anglais coïncident, les notions non.",
    },
    {
      id: "argument-de-fait",
      niveau: 3,
      notions: ["principe-fait"],
      type: "qcm",
      question: "« Les logiciels de reconnaissance vocale des années 1990 étaient décevants : donc l'esprit n'est pas un calculateur. » De quel type d'argument s'agit-il, et que vaut-il ?",
      options: [
        o("Un argument de fait, fragile : un échec technique contingent ne réfute pas une thèse de principe", "Les progrès ultérieurs (réseaux profonds) l'ont d'ailleurs défait ; il visait surtout la voie logico-sémantique.", true),
        o("Un argument de principe, qui établit l'impossibilité de la simulation", "Un échec constaté n'établit pas une impossibilité de principe."),
        o("Un argument de logique formelle, valide quelles que soient les données", "Il s'appuie sur un fait empirique, non sur la forme."),
        o("Une tautologie", "Il n'est pas vrai en vertu de sa seule forme."),
      ],
    },
    {
      id: "searle-pas-dualiste",
      niveau: 3,
      notions: ["chambre"],
      type: "vraifaux",
      affirmation: "Searle conclut de la chambre chinoise que l'esprit est une substance immatérielle, distincte du cerveau.",
      juste: false,
      pourquoi: "Searle est un naturaliste biologique : la compréhension est causée par le cerveau, comme la digestion par l'estomac. Son argument vise le computationnalisme suffisant (le programme suffit), non le physicalisme ; il ne démontre aucune âme immatérielle.",
    },
    {
      id: "formaliser-searle",
      niveau: 3,
      notions: ["chambre", "sens"],
      type: "formaliser",
      phrase: "Si un programme est purement syntaxique et que la syntaxe ne suffit pas à la sémantique, alors un programme ne suffit pas à constituer un esprit.",
      dictionnaire: { p: "un programme est purement syntaxique", q: "la syntaxe suffit à la sémantique", r: "un programme suffit à constituer un esprit" },
      attendue: "(p ∧ ¬q) → ¬r",
      explication: "L'antécédent est une conjonction (« purement syntaxique » et « la syntaxe ne suffit pas », donc $p ∧ ¬q$) ; le conséquent est la négation de $r$.",
    },
    {
      id: "equivalence-ou-exclusif",
      niveau: 3,
      notions: ["connexionnisme"],
      type: "equivalence",
      a: "p ⊕ q",
      b: "(p ∨ q) ∧ ¬(p ∧ q)",
      explication: "Le ou exclusif est vrai quand l'une des entrées au moins est vraie ($p ∨ q$) mais pas les deux ($¬(p ∧ q)$). C'est la décomposition en trois unités d'un réseau à une couche cachée.",
    },
    {
      id: "modeles-mentaux-def",
      niveau: 3,
      notions: ["raisonnement"],
      type: "qcm",
      question: "Que fait, selon Johnson-Laird (1983), quelqu'un qui juge la validité d'un raisonnement ?",
      options: [
        o("Il construit des modèles où les prémisses sont vraies et regarde si la conclusion y est vraie partout", "C'est la méthode sémantique ; les erreurs viennent de modèles omis.", true),
        o("Il applique des règles de déduction formelles sur des formules mentales", "C'est la théorie rivale des règles mentales (Braine, Rips)."),
        o("Il consulte un dictionnaire de formes valides apprises", "Ce n'est pas la théorie des modèles mentaux."),
        o("Il calcule une table de vérité complète en toutes circonstances", "Il construit quelques modèles, non une table exhaustive : c'est pourquoi il se trompe."),
      ],
    },
    {
      id: "connaissance-tacite",
      niveau: 3,
      notions: ["raisonnement", "modularite"],
      type: "qcm",
      question: "Un locuteur applique correctement une règle de grammaire qu'il est incapable d'énoncer. De quoi s'agit-il ?",
      options: [
        o("D'une connaissance tacite, état subdoxastique et non une croyance", "Le savoir est inaccessible à la conscience et isolé des inférences ordinaires, comme le prédit l'encapsulation.", true),
        o("D'une croyance ordinaire du locuteur", "Une croyance est accessible et intégrée à ses autres croyances ; ce n'est pas le cas ici."),
        o("D'un souvenir épisodique", "Il n'y a pas d'épisode passé en jeu."),
        o("D'une illusion perceptive", "Il ne s'agit pas d'une erreur de perception."),
      ],
    },
    {
      id: "godel-hypotheses",
      niveau: 3,
      notions: ["godel"],
      type: "vraifaux",
      affirmation: "Le premier théorème d'incomplétude de Gödel s'applique à tout système formel, aussi pauvre soit-il, et dit qu'il est incohérent.",
      juste: false,
      pourquoi: "Il vaut pour les théories cohérentes, effectivement axiomatisées, qui contiennent assez d'arithmétique, et il dit qu'elles sont *incomplètes*, non incohérentes. Les systèmes très faibles (l'arithmétique de Presburger, par exemple) sont complets.",
    },
    {
      id: "dreyfus-expertise",
      niveau: 3,
      notions: ["principe-fait"],
      type: "qcm",
      question: "Pour Hubert Dreyfus, l'expertise humaine (celle du joueur d'échecs expert, par exemple) est :",
      options: [
        o("Un savoir-faire contextuel, qui n'a pas la forme de règles explicites", "Il s'appuie sur Heidegger et Merleau-Ponty : l'expert voit la situation, il ne la calcule pas.", true),
        o("L'application rapide d'un grand nombre de règles", "C'est ce que Dreyfus conteste : les règles sont une étape du novice."),
        o("Une capacité innée, non acquise", "Dreyfus la décrit comme acquise, par étapes, avec l'expérience."),
        o("Une propriété du seul cerveau gauche", "Aucun rapport avec sa thèse."),
      ],
    },
    {
      id: "monotonie",
      niveau: 3,
      notions: ["cadre"],
      type: "vraifaux",
      affirmation: "En logique classique, si $Γ ⊨ φ$, alors $Γ ∪ {ψ} ⊨ φ$ pour toute formule $ψ$ : ajouter une prémisse ne retire jamais une conclusion.",
      juste: true,
      pourquoi: "La conséquence classique est monotone : tout modèle de $Γ ∪ {ψ}$ est un modèle de $Γ$, donc rend $φ$ vrai. Les règles avec exceptions (« les oiseaux volent ») exigent donc une logique non monotone ou des métarègles.",
    },
    {
      id: "metapostulat-andler",
      niveau: 3,
      notions: ["metaphore"],
      type: "qcm",
      question: "Qu'appelle Andler le « métapostulat » du cognitivisme ?",
      options: [
        o("Le pari qu'un niveau d'explication psychologique autonome se dégagera durablement", "C'est la condition de possibilité du cognitivisme et de toute psychologie scientifique, qu'il présente comme un pari et non une preuve.", true),
        o("La thèse que la psychologie se réduit à la physique", "C'est l'inverse : le métapostulat suppose un niveau autonome."),
        o("Un théorème démontrant que le cerveau est un ordinateur", "Andler précise qu'il s'agit de considérations mi-philosophiques mi-scientifiques, non d'une preuve."),
        o("La thèse que les états mentaux n'existent pas", "C'est l'éliminativisme, étranger au métapostulat."),
      ],
    },
    // ── niveau 4
    {
      id: "fodor-chaine-valide",
      niveau: 4,
      notions: ["modularite", "cadre"],
      type: "validite",
      premisses: ["p → q", "q → s", "r → ¬s", "r"],
      conclusion: "¬p",
      consigne: "Soit $p$ : « la cognition centrale est massivement modulaire » ; $q$ : « ses processus sont encapsulés » ; $s$ : « ses processus ne consultent qu'une partie des croyances » ; $r$ : « le raisonnement central est global (il consulte tout l'arrière-plan) ». Cet argument est-il valide ?",
      explication: "Oui : de $r$ et $r → ¬s$, on tire $¬s$ ; avec $q → s$ (modus tollens), $¬q$ ; avec $p → q$, $¬p$. La discussion porte sur la vérité de $r$ (l'abduction est-elle globale ?), non sur la validité.",
    },
    {
      id: "memoire-par-contenu",
      niveau: 4,
      notions: ["symbolique-connexionniste"],
      type: "qcm",
      question: "Dans quel paradigme peut-on retrouver tout un souvenir à partir d'un fragment de son contenu ?",
      options: [
        o("Le paradigme connexionniste, dont la mémoire est adressable par le contenu", "Le réseau s'installe dans l'attracteur le plus proche du fragment donné.", true),
        o("Le paradigme symbolique classique, par l'adresse", "Dans une machine classique, le contenu se trouve par l'adresse, non l'inverse (une coquille de la source les avait permutés)."),
        o("Aucun : un souvenir ne se retrouve que par son adresse", "C'est faux pour les réseaux, qui offrent précisément une mémoire par le contenu."),
        o("Les deux de la même façon", "Les architectures diffèrent justement sur ce point."),
      ],
    },
    {
      id: "fodor-pylyshyn-bilan",
      niveau: 4,
      notions: ["systematicite", "symbolique-connexionniste"],
      type: "qcm",
      question: "Selon Fodor et Pylyshyn (1988), que montre la systématicité de la pensée, et que devient alors le connexionnisme ?",
      options: [
        o("Les pensées ont une structure combinatoire ; le connexionnisme ne l'explique que comme théorie de l'implémentation d'une architecture classique", "C'est le dilemme : ou bien le réseau réalise une architecture à structure combinatoire (il n'est alors qu'une implémentation), ou bien il n'explique pas la systématicité.", true),
        o("Les pensées n'ont aucune structure ; le connexionnisme est donc correct", "C'est le contraire de leur thèse."),
        o("Les pensées sont des images ; le connexionnisme doit les produire", "Le débat n'oppose pas ici images et phrases."),
        o("La systématicité est un artefact d'expérience, sans portée théorique", "Ils en font le cœur de leur argument."),
      ],
    },
    {
      id: "reponse-robot",
      niveau: 4,
      notions: ["chambre"],
      type: "qcm",
      question: "À la réponse du robot (des caméras et des bras pour ancrer les symboles), que répond Searle ?",
      options: [
        o("Les signaux des capteurs sont, pour l'homme enfermé, de nouvelles suites de symboles : on ajoute de la syntaxe, non du sens", "Il maintient que l'ancrage causal, tel qu'on le décrit, ne donne à l'homme aucune compréhension de ce que les signaux représentent.", true),
        o("Un robot peut comprendre, donc l'IA forte est vraie", "Searle ne concède pas cela."),
        o("Le robot n'est pas une machine", "Ce n'est pas son argument."),
        o("Les capteurs sont inutiles à l'esprit", "Il ne dit pas cela : il nie que cela fasse du sens à partir de la seule syntaxe."),
      ],
    },
    {
      id: "incoherente-demontre-tout",
      niveau: 4,
      notions: ["godel"],
      type: "vraifaux",
      affirmation: "Une théorie incohérente démontre tous ses énoncés, y compris son propre énoncé de Gödel : le théorème de Gödel n'oppose donc rien à une machine incohérente.",
      juste: true,
      pourquoi: "En logique classique, une théorie incohérente démontre toute formule (explosion). L'argument de Lucas suppose donc la cohérence de la machine, qu'on ne peut tenir pour acquise de nous-mêmes ; à moins d'adopter une logique qui refuse l'explosion.",
    },
    {
      id: "panis-reponse",
      niveau: 4,
      notions: ["mentalais"],
      type: "qcm",
      question: "À l'argument des jugements non linguistiques (animaux, nourrissons) en faveur d'un mentalais, que répond Panis ?",
      options: [
        o("Ces prédications non linguistiques sont hypothétiques, les invariances peuvent venir du langage, et nous n'avons aucun accès direct au mentalais", "Ce sont ses trois réponses ; elles ont du poids contre une forme faible de l'argument, moins contre les preuves indirectes de la psychologie du développement.", true),
        o("Les animaux ne pensent jamais", "Il ne le dit pas ; il parle de prédications dont l'existence est hypothétique."),
        o("Le mentalais est démontré par l'expérience", "C'est la thèse qu'il examine comme objection, non sa réponse."),
        o("Les langues n'ont aucun point commun", "Il soutient au contraire qu'elles partagent des universaux (Hagège)."),
      ],
    },
    {
      id: "quantique-simulation",
      niveau: 4,
      notions: ["calculabilite"],
      type: "vraifaux",
      affirmation: "Un ordinateur classique peut simuler un ordinateur quantique, plus lentement : l'ordinateur quantique ne calcule pas d'autres fonctions qu'une machine de Turing.",
      juste: true,
      pourquoi: "La machine de Turing quantique (Deutsch, 1985) calcule les mêmes fonctions que la machine de Turing ordinaire ; son avantage est la vitesse sur certains problèmes. L'idée qu'il faudrait abandonner l'approche computationnelle classique à cause des ordinateurs quantiques est donc inexacte.",
    },
    {
      id: "sens-operatoire",
      niveau: 4,
      notions: ["sens"],
      type: "qcm",
      question: "Que veut dire Germain en parlant d'un « sens opératoire » dans le cognitivisme ?",
      options: [
        o("Un sens pour agir à l'intérieur d'un modèle, qui ne fait pas sortir du modèle", "L'intérêt du problème du sens et de l'herméneutique est réel, mais il reste opératoire.", true),
        o("Un sens fondé sur l'expérience vécue du sujet", "C'est ce que vise l'herméneutique, que Germain juge extérieure à l'opératoire."),
        o("Le sens des mots dans le dictionnaire", "Il parle du sens dont un modèle a besoin pour fonctionner."),
        o("Un sens inné, déclenché par l'expérience", "C'est une thèse de Fodor sur les concepts, non l'objection de Germain."),
      ],
    },
    // ── niveau 5
    {
      id: "benacerraf-conditionnel",
      niveau: 5,
      notions: ["godel"],
      type: "validite",
      premisses: ["p → (r → t)", "r"],
      conclusion: "p → t",
      consigne: "Soit $p$ : « l'esprit est une machine F » ; $r$ : « l'esprit établit la vérité de l'énoncé de Gödel de F » ; $t$ : « l'esprit sait que F est cohérente ». Première prémisse : si l'esprit est la machine F, établir la vérité de son énoncé de Gödel exige de savoir que F est cohérente. Cet argument (le diagnostic de Benacerraf) est-il valide ?",
      explication: "Oui : supposons $p$ ; la première prémisse donne $r → t$ ; avec $r$, on a $t$. Donc $p → t$ (preuve conditionnelle). Ce que l'argument obtient est un *conditionnel* : si l'esprit était une machine et établissait son énoncé de Gödel, il saurait que cette machine est cohérente. Rien n'établit la vérité de $t$, ce qui ruine la conclusion « l'esprit n'est pas une machine ».",
    },
    {
      id: "carey-premisse",
      niveau: 5,
      notions: ["mentalais"],
      type: "qcm",
      question: "L'argument de Fodor pour l'innéité des concepts primitifs a deux prémisses : (1) apprendre un concept, c'est former et tester une hypothèse qui le contient ; (2) former l'hypothèse exige déjà d'avoir le concept. Laquelle rejettent Prinz et Carey ?",
      options: [
        o("La première : on peut acquérir un concept sans le posséder d'avance, par amorçage à partir de ressources plus pauvres", "Carey parle de *bootstrapping* : la conclusion paradoxale de Fodor tient à une conception trop étroite de l'apprentissage.", true),
        o("La seconde : on peut tester une hypothèse sans disposer de ses termes", "La seconde prémisse est ce qui rend l'argument contraignant ; les critiques s'en prennent plutôt à la première."),
        o("Les deux, parce que les concepts sont tous appris par des mots", "Ce n'est pas leur position."),
        o("Aucune : ils acceptent l'innéité d'« éléphant »", "Ils refusent justement cette conclusion paradoxale."),
      ],
    },
    {
      id: "putnam-contre-penrose",
      niveau: 5,
      notions: ["godel"],
      type: "qcm",
      question: "Quelle objection majeure Putnam (1995) oppose-t-il à l'argument de Penrose dans *Shadows of the Mind* ?",
      options: [
        o("L'argument suppose que nous savons que notre raisonnement mathématique est correct, ce que nul ne peut garantir", "Sans cette connaissance, on n'obtient pas la contradiction visée : rien n'exclut un algorithme dont nous ignorerions la correction.", true),
        o("Le théorème de Gödel est faux", "Putnam ne le conteste pas : il conteste l'usage qu'on en fait."),
        o("Un ordinateur quantique calcule plus qu'une machine de Turing", "C'est inexact, et ce n'est pas l'objection de Putnam."),
        o("Les mathématiciens sont tous incohérents", "Il met en doute la certitude que nous avons de notre correction, non l'incohérence de chacun."),
      ],
    },
  ],
};
