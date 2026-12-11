import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const cognitionApprentissage: Chapitre = {
  id: "cognition-apprentissage",
  titre: "Attention, mémoire, apprentissage et états de conscience",
  resume:
    "La psychologie cognitive appliquée, lue en philosophe : l'attention (sélection, inhibition, Stroop), les types de mémoire et leur nature reconstructive, l'oubli d'Ebbinghaus, la métacognition et la compréhension, la motivation et les émotions, les intelligences multiples, l'apprentissage (Piaget, Panis, Maier), la pensée naturelle et les biais de Kahneman et Tversky, enfin la méditation, l'hypnose et les états de conscience modifiés.",
  notions: [
    { id: "cadre", nom: "Psychologie cognitive, cognitivisme, neurosciences : le vocabulaire du cadre" },
    { id: "attention", nom: "Attention : sélective et partagée, filtre, zoom, inhibition, test de Stroop, commutation" },
    { id: "memoire-types", nom: "Les types de mémoire : perceptive, de travail, sémantique, épisodique, procédurale" },
    { id: "memoire-travail", nom: "Mémoire de travail, fonctions exécutives, empan et chunk" },
    { id: "reconstruction", nom: "Le rappel comme reconstruction : Bartlett, experts, témoignage, fiabilité des transmetteurs" },
    { id: "oubli", nom: "L'oubli : courbe d'Ebbinghaus, explications, espacement et rappel actif" },
    { id: "metacognition", nom: "Métacognition : connaissances, monitoring, contrôle ; illusion de savoir et effet Dunning-Kruger" },
    { id: "comprendre", nom: "Comprendre : connaître et comprendre, prérequis, trois phases, transfert" },
    { id: "motivation", nom: "Motivation, autodétermination, efficacité personnelle, résignation apprise, émotions" },
    { id: "intelligences", nom: "Intelligences multiples de Gardner, critiques, styles d'apprentissage, gestion mentale" },
    { id: "apprentissage", nom: "Apprendre : béhaviorisme, Piaget, Kohlberg, aporie du commencement, inhibition" },
    { id: "pensee-naturelle", nom: "Pensée naturelle et thèse comparative de Panis : Grize, Maier, Simon, apprentissage artificiel" },
    { id: "biais", nom: "Normatif et descriptif ; heuristiques et biais de Kahneman et Tversky" },
    { id: "conscience-niveaux", nom: "Niveaux de conscience : réflexif, pré-réflexif, méthodes d'explicitation" },
    { id: "meditation", nom: "Méditation : attention focalisée, monitoring ouvert, synchronie gamma (Lutz), tafakkur" },
    { id: "hypnose", nom: "Hypnose : définition, état ou rôle, réminiscence et faux souvenirs ; états modifiés" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "attention",
      titre: "Attention",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont présenté les grandes théories : les sciences cognitives et leur histoire, le cognitivisme et ses rivaux, la conscience. Celui-ci descend d'un cran, vers les **fonctions** que ces théories doivent expliquer : prêter attention, retenir, oublier, comprendre, apprendre, se motiver, et aussi ce qui change quand la conscience n'est plus l'état ordinaire de veille. Le regard est celui du philosophe : pour chaque notion, on demande ce qu'elle suppose, ce que les expériences établissent vraiment, et ce que les théories de l'esprit doivent en retenir.",
        },
        { b: "h", t: "Le cadre et son vocabulaire" },
        {
          b: "cartes",
          items: [
            { titre: "Sciences cognitives", t: "Champ interdisciplinaire qui étudie langage, mémoire, apprentissage et raisonnement (philosophie, psychologie, informatique, neurosciences, auxquelles s'ajoute d'ordinaire la linguistique). Leur définition et leur histoire sont déjà faites : voir le chapitre « Histoire et disciplines des sciences cognitives »." },
            { titre: "Psychologie cognitive", t: "La branche expérimentale de la psychologie qui étudie, par des tâches contrôlées, l'attention, les mémoires, les apprentissages, le langage, les émotions et leurs dysfonctionnements. C'est elle qui fournit presque tous les faits de ce chapitre." },
            { titre: "Cognitivisme (au sens psychologique)", t: "Approche centrée sur les **états internes** qui interviennent dans le traitement de l'information : l'individu agit selon ses besoins et ses buts en mobilisant perception, attention, mémoire, langage. Elle s'oppose au béhaviorisme, qui évite de parler d'états internes. Ses variantes (computationnelle, connexionniste) sont étudiées dans « Cognitivisme, calcul et langage de la pensée »." },
            { titre: "Neurosciences", t: "L'étude du système nerveux dans son ensemble (pas seulement du cerveau), des composants (neurones, moelle épinière) aux organes (cerveau, cervelet). Le chapitre « Neurosciences cognitives et alternatives au cognitivisme » en traite l'épistémologie." },
            { titre: "Neuro-éducation", t: "Le projet d'éclairer l'enseignement par les résultats des neurosciences et de la psychologie cognitive. Sa prudence est de rigueur : une corrélation cérébrale ne dit pas à elle seule quoi enseigner, et les « neuromythes » (cerveau droit contre cerveau gauche, dix pour cent du cerveau) prospèrent dans les stages de formation." },
          ],
        },
        { b: "h", t: "Qu'est-ce que l'attention ?" },
        {
          b: "def",
          titre: "Attention",
          t: [
            "Au sens courant : la **concentration de l'activité mentale sur un objet** au détriment des autres. William James le dit en 1890 (*The Principles of Psychology*, chap. XI) : prendre possession d'un objet de pensée parmi plusieurs possibles, ce qui suppose de se retirer des autres.",
            "Au sens des sciences cognitives, on la décrit comme un ensemble de **processus biologiques** localisables dans des réseaux reliés du cerveau, qui se développent par l'entraînement. Michael Posner et Steven Petersen (1990) en distinguent trois systèmes : l'**alerte** (se tenir prêt), l'**orientation** (aller vers une source) et le **contrôle exécutif** (résoudre les conflits). L'attention est facilitée par l'inhibition et gênée par les distracteurs.",
          ],
        },
        {
          b: "histoire",
          titre: "Les philosophes de l'attention",
          t: "La tradition philosophique a vu très tôt que l'attention est une affaire de **volonté** autant que de perception. Le lexique d'où viennent nos fiches cite la définition de Michel Bréal : la direction de toutes les forces intellectuelles vers un seul objet. Alain (*Propos sur l'éducation*, 1932) distingue trois niveaux : une attention **affective**, liée à l'étonnement, une attention **active** ou « ouvrière », liée à l'action, une attention **intellectuelle**, liée à la pensée analytique et reconstructrice. Leibniz montre pour sa part que l'attention est la réorientation vers une perception déjà présente et confuse : voir « Leibniz : perception, conscience et petites perceptions ».",
        },
        { b: "h", t: "Attention sélective et attention partagée" },
        {
          b: "cartes",
          items: [
            { titre: "Attention sélective", t: "Choisir parmi plusieurs sollicitations. Elle se décompose en deux phases : la **focalisation** sur une cible, puis la **concentration** continue qui la maintient. Exemple : lire malgré le bruit." },
            { titre: "Attention partagée", t: "Mener plusieurs tâches « en même temps », ou passer très vite d'un objet à un autre. Exemple : suivre un cours en prenant des notes. Le plus souvent, ce n'est pas un vrai parallélisme mais une **alternance rapide**, qui a un coût (voir plus bas)." },
          ],
        },
        {
          b: "p",
          t: "Pourquoi sélectionner ? Parce que la capacité de traitement est limitée. Colin Cherry (1953) étudie ce qu'il appelle le « problème du cocktail-party » : comment suivre une voix dans le brouhaha. Donald Broadbent (*Perception and Communication*, 1958) propose un **filtre** précoce : les propriétés physiques (voix, lieu) sont analysées en parallèle, puis un filtre ne laisse passer qu'un canal vers le traitement du sens. Anne Treisman (1960) l'assouplit : le canal ignoré est **atténué**, non éteint, ce qui explique que ton prénom, prononcé dans une conversation voisine, te fasse tourner la tête. J. A. Deutsch et D. Deutsch (1963) vont plus loin : tout est analysé jusqu'au sens et la sélection est **tardive**. Daniel Kahneman (*Attention and Effort*, 1973) parle plutôt d'une **capacité** limitée qu'on répartit selon l'effort et l'urgence.",
        },
        {
          b: "rem",
          titre: "Faisceau, projecteur, zoom",
          t: "Une métaphore spatiale souvent employée : l'attention est un **faisceau** dont on resserre ou élargit l'angle. Un lexique de métaphysique la décrit ainsi : plus l'angle est fermé, plus l'attention est grande et plus le champ est réduit. Le modèle est respectable : Michael Posner (1980) parle de **projecteur**, Charles Eriksen et James St James (1986) de **zoom** : plus on élargit la zone, moins la résolution est fine. Il ne faut pas le confondre avec le filtre de Broadbent, qui est une porte de sélection, non un angle. Le même lexique ajoute que l'inconscience hypnotique serait l'angle le plus ouvert, avec une réminiscence accrue : cette affirmation est fausse (voir plus bas, « Méditation, hypnose et états de conscience »).",
        },
        {
          b: "piege",
          titre: "Le mythe du multitâche",
          t: "Faire deux tâches cognitives exigeantes à la fois est presque toujours une alternance. Chaque changement coûte du temps et des erreurs : c'est le **coût de commutation** (Rogers et Monsell, 1995), lié à la flexibilité cognitive (task switching) et au temps de « raccrochage » nécessaire pour retrouver le fil. Le coût est faible quand l'une des tâches est automatisée (marcher en parlant) ; il est lourd quand toutes deux demandent du contrôle (écrire un message en suivant un exposé).",
        },
        { b: "h", t: "Inhibition et test de Stroop" },
        {
          b: "def",
          titre: "Inhibition (contrôle exécutif)",
          t: "Capacité de **bloquer** une réponse automatique ou une pensée parasite. Elle a deux visages : (a) **fixer** la pensée sur un objet ; (b) **écarter** les distracteurs. C'est l'un des trois composants des fonctions exécutives (voir la section suivante). Olivier Houdé en a fait le pivot d'une théorie de l'apprentissage : *Apprendre à résister* (voir « Apprentissage et pensée »).",
        },
        {
          b: "ex",
          titre: "Le test de Stroop (1935)",
          t: "John Ridley Stroop (« Studies of Interference in Serial Verbal Reactions », *Journal of Experimental Psychology*, 1935) présente des mots de couleur écrits dans une encre **incongruente** : le mot BLEU en encre jaune. Il faut nommer la couleur de l'**encre**, non lire le mot. On est plus lent et on se trompe plus que devant une liste de rectangles colorés : la lecture, devenue automatique, entre en conflit avec la consigne. Le test mesure l'**interférence** et, par là, la capacité d'inhiber une réponse prépotente.",
        },
        { b: "h", t: "Les propriétés de l'attention" },
        {
          b: "liste",
          num: true,
          items: [
            "**Elle est guidée par la mémoire.** Les décisions d'attention s'appuient sur un répertoire de situations connues : un expert voit d'emblée où regarder.",
            "**Elle décroît avec la répétition** (habituation) : un stimulus constant cesse de capter l'attention. Leibniz le disait déjà du bruit du moulin, qu'on n'entend plus faute de nouveauté (voir « Leibniz : perception, conscience et petites perceptions »).",
            "**Elle est attirée par ce qui promet une récompense** : le circuit de la récompense, où intervient l'amygdale, oriente l'attention vers ce qui a une valeur.",
            "**Elle divague.** La pensée spontanée, ou *mind wandering*, occupe une part considérable de la veille : dans une enquête par smartphone, Matthew Killingsworth et Daniel Gilbert (2010, *Science*) trouvent que l'esprit n'est pas sur la tâche en cours près d'une fois sur deux.",
            "**Se surveiller coûte.** Prêter attention à son attention mobilise elle-même des ressources. Un chiffre circule (un coût d'environ vingt pour cent de l'effort attentionnel) : il n'est pas sourcé et ne doit pas être cité comme un résultat établi.",
            "**Changer de tâche coûte** : voir le piège du multitâche.",
          ],
        },
        {
          b: "rem",
          titre: "Une attention qui s'éduque, y compris en islam",
          t: "Si l'attention se développe par l'entraînement, elle est une affaire d'éducation, et pas seulement de nature. Jean-Philippe Lachaux (*Les petites bulles de l'attention*, 2016) en tire des exercices pour apprendre à repérer ses propres décrochages. La tradition islamique en fait un enjeu **spirituel** : le Coran loue ceux qui sont attentifs, **humbles** (*khushūʿ*), dans leur prière. Al-Ghazālī (m. 505/1111, *Iḥyāʾ ʿulūm al-dīn*, livre sur les secrets de la prière) fait de la **présence du cœur** (*ḥuḍūr al-qalb*) l'esprit de la prière, dont les gestes seraient l'enveloppe.",
        },
        {
          b: "liste",
          items: [
            "« قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَٰشِعُونَ » (Coran 23:1-2). Traduction : « Heureux (ont réussi) les croyants, ceux qui sont humbles dans leur prière. »",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'attention est sélective (focaliser puis maintenir) ou partagée (le plus souvent une alternance coûteuse).",
            "Modèles : filtre précoce (Broadbent 1958), filtre atténuant (Treisman), sélection tardive (Deutsch et Deutsch), capacité limitée (Kahneman 1973), zoom (Eriksen et St James 1986).",
            "L'inhibition est le versant actif de l'attention ; Stroop (1935) la mesure par l'interférence entre lecture automatique et consigne.",
            "Habituation, récompense, divagation, coût de commutation : l'attention n'est ni constante ni gratuite.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "memoire",
      titre: "Mémoire",
      blocs: [
        {
          b: "def",
          titre: "Mémoire et mémorisation",
          t: [
            "La **mémoire** est la faculté de conserver et de se rappeler des états de conscience passés (et, plus largement, de l'information acquise).",
            "La **mémorisation** est le processus volontaire de fixation, terme venu de la pédagogie. Elle traverse trois phases, dont la durée varie avec le type de mémoire : la **perception** de l'information (encodage), son **intégration** à ce qu'on sait, sa **rétention** (stockage), à quoi s'ajoute au rappel la **récupération**.",
          ],
        },
        { b: "h", t: "Les cinq mémoires" },
        {
          b: "p",
          t: "Le modèle « modal » d'Atkinson et Shiffrin (1968) distingue un registre sensoriel, une mémoire à court terme et une mémoire à long terme, et s'inspire visiblement de l'architecture d'un ordinateur (tampon, mémoire vive, disque). La psychologie contemporaine préfère une classification par **types**, dont la source de ce chapitre retient cinq.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mémoire perceptive (sensorielle)", t: "Très court terme : la trace brute de ce qu'on vient de voir ou d'entendre. George Sperling (1960) montre qu'une grille de lettres affichée une fraction de seconde est d'abord tout entière disponible, puis s'efface en moins d'une seconde." },
            { titre: "Mémoire de travail", t: "Éphémère, d'empan limité : elle maintient et traite temporairement ce dont on a besoin pour la tâche en cours (voir ci-dessous)." },
            { titre: "Mémoire sémantique", t: "Les connaissances sur le monde et sur soi, détachées de leur contexte d'acquisition (« Paris est la capitale de la France »). Explicite, de durée moyenne à longue, elle demande une **consolidation** régulière." },
            { titre: "Mémoire épisodique", t: "Les souvenirs situés dans un contexte (« mon premier jour d'école »). Endel Tulving (1972) la sépare de la mémoire sémantique. Elle est autobiographique et accumule des **situations de référence** auxquelles on compare les situations nouvelles." },
            { titre: "Mémoire procédurale", t: "Les automatismes et savoir-faire (faire du vélo, taper au clavier), implicites et durables, souvent pour la vie. Elle rejoint la distinction de Gilbert Ryle entre *savoir-faire* et *savoir-que* (voir « Qu'est-ce que la philosophie de l'esprit ? »)." },
          ],
        },
        {
          b: "rem",
          titre: "Explicite et implicite",
          t: "Larry Squire regroupe mémoire sémantique et épisodique sous le nom de **mémoire déclarative** (ce qu'on peut dire), et oppose à celle-ci les mémoires non déclaratives (procédurale, amorçage). La preuve la plus célèbre de la séparation vient du patient H. M. (Scoville et Milner, 1957) : privé de ses hippocampes, il ne formait plus de souvenirs nouveaux d'événements, mais apprenait encore, sans s'en souvenir, des habiletés motrices.",
        },
        {
          b: "p",
          t: "Baddeley a ajouté en 2000 un **tampon épisodique**, interface entre la mémoire de travail et les mémoires de savoirs : il lie en une même scène des informations de sources diverses et se rattache à la conscience du moment présent.",
        },
        { b: "h", t: "Où est la mémoire dans le cerveau ?" },
        {
          b: "cartes",
          items: [
            { titre: "Hippocampe et lobe temporal médian", t: "Indispensables à la formation de nouveaux souvenirs épisodiques et à leur consolidation." },
            { titre: "Cortex préfrontal", t: "Mémoire de travail et mémoire immédiate ; stratégies de récupération." },
            { titre: "Lobes temporaux et frontaux", t: "Connaissances sémantiques, réparties sur le cortex plutôt que rangées en un point." },
            { titre: "Cervelet (et noyaux gris centraux)", t: "Apprentissage moteur et mémoire procédurale ; les noyaux gris centraux jouent le premier rôle dans les habitudes." },
            { titre: "Amygdale", t: "Charge émotionnelle des souvenirs ; elle renforce ce qui a de l'importance." },
          ],
        },
        {
          b: "piege",
          titre: "Ne localise pas trop vite",
          t: "Les schémas simplifiés du cerveau (« le préfrontal est la mémoire récente, le temporal la mémoire sémantique ») sont des repères utiles, pas une carte fidèle. Une fonction mobilise des **réseaux**, et la mémoire n'est pas un lieu où l'on dépose des objets. Pour la critique du localisationnisme, voir « Neurosciences cognitives et alternatives au cognitivisme ».",
        },
        { b: "h", t: "La mémoire de travail" },
        {
          b: "def",
          titre: "Mémoire de travail",
          t: "Système à capacité limitée qui **maintient temporairement** et **manipule** l'information nécessaire à une tâche (suivre une phrase, calculer de tête). Alan Baddeley et Graham Hitch (1974) la décomposent en une **boucle phonologique**, un **calepin visuo-spatial** et un **administrateur central**, auxquels s'ajoute le tampon épisodique (2000). Elle est plus large que la mémoire à court terme, qui se borne à retenir.",
        },
        {
          b: "piege",
          titre: "« Elle ne stocke pas » : une simplification",
          t: "On lit souvent que la mémoire de travail « ne stocke pas l'information ». C'est inexact : elle la **maintient** pour quelques secondes (dans la boucle ou le calepin), mais elle ne la **conserve** pas à long terme, rôle des mémoires de savoirs. Ce qu'elle ne fait pas, c'est de servir d'entrepôt.",
        },
        { b: "h", t: "Les trois fonctions exécutives (Miyake et coll., 2000)" },
        {
          b: "cartes",
          items: [
            { titre: "Inhibition", t: "Écarter l'accessoire, résister à la réponse automatique (voir Stroop)." },
            { titre: "Flexibilité", t: "Passer d'une tâche ou d'une règle à une autre." },
            { titre: "Mise à jour", t: "Remplacer le contenu traité par un contenu nouveau, en gardant ce qui est pertinent." },
          ],
        },
        {
          b: "def",
          titre: "Empan mnésique et chunk",
          t: "L'**empan** est le nombre maximal d'éléments qu'on peut retenir et restituer sans les traiter. Il croît jusqu'à l'âge adulte. George Miller (« The Magical Number Seven, Plus or Minus Two », 1956) l'évalue à environ sept éléments ; Nelson Cowan (2001) le ramène à environ quatre quand on empêche la répétition. Les valeurs avancées par matériel (mots, images, positions) varient avec les protocoles : retiens l'ordre de grandeur, non les chiffres. Un **chunk** (« paquet ») est un regroupement signifiant qui occupe la place d'un seul élément.",
        },
        {
          b: "ex",
          titre: "Regrouper pour retenir",
          t: "La suite 1-4-9-2-1-7-8-9 compte huit chiffres. Si tu y reconnais 1492 et 1789, tu ne retiens plus que **deux** chunks. C'est le mécanisme de la mémoire des experts : les joueurs d'échecs chevronnés retiennent presque d'un coup une position de partie réelle (Adriaan de Groot, 1965 ; Chase et Simon, 1973), parce qu'ils la voient en quelques configurations familières ; devant une position aléatoire, leur avantage disparaît.",
        },
        { b: "h", t: "Mémoire-disque ou mémoire-reconstruction ?" },
        {
          b: "p",
          t: "Le modèle modal est calqué sur l'ordinateur : l'information est inscrite, rangée à une adresse, puis **extraite** telle quelle. C'est un exemple de l'invasion de la psychologie par le modèle informatique. Deux familles de faits la contredisent.",
        },
        {
          b: "liste",
          items: [
            "**Les distorsions.** Frederic Bartlett (*Remembering*, 1932) fait raconter à plusieurs reprises une légende amérindienne (*La Guerre des fantômes*) : au fil des rappels, le récit se raccourcit, se rationalise et se conforme aux attentes culturelles du narrateur. Elizabeth Loftus et John Palmer (1974) montrent que le verbe choisi par l'interrogateur (« se sont heurtées » ou « fracassées ») modifie la vitesse estimée et le souvenir de verre brisé.",
            "**La mémoire des experts.** Ce qui est rappelé n'est pas une donnée indexée mais une **configuration réactivée** par un indice (Didierjean, Ferrari et Marmèche, 2004, sur l'expertise aux échecs). Le connexionnisme en donne un modèle : une mémoire adressable par le contenu, où un fragment ramène l'ensemble (voir « Cognitivisme, calcul et langage de la pensée »).",
          ],
        },
        {
          b: "def",
          titre: "Souvenir comme reconstruction",
          t: "Selon la thèse constructiviste de Bartlett, se souvenir n'est pas ouvrir un fichier mais **reconstruire** à partir de traces, de schémas et du contexte présent. Le souvenir est donc faillible, sans cesser d'être utile : il est fiable pour le gros du contenu, plus incertain pour les détails.",
        },
        {
          b: "p",
          t: "La conséquence philosophique est importante : si la mémoire est reconstructive, elle est une **source de savoir** faillible. La théorie de la connaissance en traite : voir les chapitres « Les sources du savoir : perception, raison, a priori et innéité » et « Finitude cognitive et faillibilisme » du domaine « Théorie de la connaissance ». Et pour l'esprit « étendu » (le carnet d'Otto de Clark et Chalmers), voir « Âme, corps et dualisme ».",
        },
        {
          b: "histoire",
          titre: "La mémoire des transmetteurs : ḍabṭ et faillibilité",
          t: "Les critiques du hadith ont construit une science de la fiabilité de la mémoire. Pour qu'un rapport soit retenu comme authentique (*ṣaḥīḥ*), le transmetteur doit être intègre (*ʿadl*) et **précis** (*ḍābiṭ*) : la précision est sa mémoire retenue (*ḍabṭ al-ṣadr*) ou ses livres (*ḍabṭ al-kitāb*). Ils distinguent les erreurs ponctuelles (*wahm*) des cas de transmetteurs dont la mémoire s'est brouillée avec l'âge (*mukhtaliṭ*) et fixent à quelle date leurs élèves ont reçu leurs rapports. On voit que la tradition savait que la mémoire peut tromper un homme honnête. Elle n'ignore donc pas la faillibilité qu'établit la psychologie, mais en tire un outil de tri : voir « Témoignage, miracle et preuves de la prophétie en islam » pour le rapport véridique.",
        },
        {
          b: "liste",
          items: [
            "« سَنُقْرِئُكَ فَلَا تَنسَىٰٓ إِلَّا مَا شَآءَ ٱللَّهُ إِنَّهُۥ يَعْلَمُ ٱلْجَهْرَ وَمَا يَخْفَىٰ » (Coran 87:6-7). Traduction : « Nous te ferons réciter, et tu n'oublieras pas, sauf ce que Dieu voudra. Il connaît ce qui est dit à voix haute et ce qui reste caché. »",
          ],
        },
        {
          b: "p",
          t: "Les exégètes lisent ce verset comme une promesse de préservation de la révélation dans le cœur du Prophète. Retiens-en seulement ce que la psychologie de la mémoire éclaire : la tradition rattache à la volonté divine l'oubli comme la rétention.",
        },
        {
          b: "retenir",
          t: [
            "Cinq types : perceptive, de travail, sémantique, épisodique, procédurale ; déclarative contre non déclarative (Squire).",
            "La mémoire de travail maintient et manipule ; elle ne conserve pas à long terme. Fonctions exécutives : inhibition, flexibilité, mise à jour.",
            "Empan : environ sept (Miller) ou quatre (Cowan) éléments ; un chunk compte pour un.",
            "Se souvenir est reconstruire (Bartlett, Loftus) : la mémoire est faillible, d'où la critique des transmetteurs.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "oubli",
      titre: "Oubli",
      blocs: [
        {
          b: "p",
          t: "Oublier n'est pas un défaut accidentel de la mémoire ; c'est une de ses propriétés. Un esprit qui retiendrait tout serait inutilisable : l'histoire de Funes dans la nouvelle de Borges (*Funes ou la mémoire*, 1942) le suggère. Nietzsche va plus loin : l'oubli est une **force active**, qui fait de la place à du nouveau (*Généalogie de la morale*, II, § 1). Paul Ricœur (*La mémoire, l'histoire, l'oubli*, 2000) en fait un thème à part entière. La psychologie en étudie le rythme et les causes.",
        },
        {
          b: "histoire",
          titre: "Hermann Ebbinghaus (1885)",
          t: "Ebbinghaus (*Über das Gedächtnis*, 1885) invente la psychologie expérimentale de la mémoire. Il apprend par cœur des listes de **syllabes sans signification** (pour éliminer l'effet du sens), puis mesure ce qu'il en garde après un délai, non par le rappel, mais par l'**économie** : combien de temps il gagne à réapprendre la même liste. Il se prend lui-même comme sujet.",
        },
        {
          b: "def",
          titre: "Courbe de l'oubli",
          t: "Graphe de la rétention en fonction du temps. Chez Ebbinghaus, l'économie de réapprentissage est d'environ 58 % après vingt minutes, un tiers environ après un jour, un quart après six jours et un peu plus de 20 % après un mois : **l'oubli est rapide d'abord, puis il ralentit**. Chaque rappel relève la courbe et en ralentit la chute.",
        },
        {
          b: "piege",
          titre: "Une erreur des supports pédagogiques",
          t: "On lit que la courbe d'Ebbinghaus va de 100 % à 20 % « en six mois » : les mesures d'Ebbinghaus s'arrêtent à **trente et un jours**. Le chiffre de six mois n'est pas de lui, et la forme exacte de la courbe (exponentielle ou puissance) reste discutée. Retiens la forme générale, non les pourcentages d'une diapositive.",
        },
        { b: "h", t: "Pourquoi oublie-t-on ?" },
        {
          b: "cartes",
          items: [
            { titre: "Déclin des traces", t: "Les traces s'affaiblissent avec le temps si on ne les réactive pas. Explication ancienne, difficile à tester seule : le temps ne fait rien par lui-même, c'est ce qui s'y passe qui compte." },
            { titre: "Interférence", t: "Les souvenirs se gênent : l'ancien perturbe le nouveau (**proactive**), le nouveau perturbe l'ancien (**rétroactive**). John McGeoch (1932) en fait le facteur principal." },
            { titre: "Défaut de récupération", t: "La trace est disponible mais **inaccessible** faute d'indice adéquat : Endel Tulving et Zena Pearlstone (1966) montrent qu'un mot « oublié » est retrouvé quand on donne le nom de sa catégorie." },
            { titre: "Consolidation", t: "Une trace récente est fragile avant de se stabiliser (Müller et Pilzecker, 1900). Un traumatisme ou une interruption peut effacer les minutes qui précèdent." },
            { titre: "Oubli motivé", t: "Freud y voit un refoulement ; l'idée est contestée sous sa forme forte (voir « Inconscient, soi, affects et identité personnelle »). Des travaux récents montrent plutôt qu'on peut réduire l'accessibilité de souvenirs gênants par un effort de contrôle." },
          ],
        },
        { b: "h", t: "Contrer l'oubli : l'apprentissage expansé et le rappel actif" },
        {
          b: "p",
          t: "Si la courbe est raide au début, c'est là qu'il faut rappeler. L'**effet d'espacement** est l'un des mieux établis de la psychologie : à durée égale, répartir les révisions dans le temps retient mieux que les concentrer (Cepeda et coll., 2006). L'**apprentissage expansé** espace les rappels de façon croissante (quelques minutes, un jour, une semaine, un mois), chaque rappel arrivant au moment où le souvenir commence à faiblir. S'y ajoute l'**effet de test** : se rappeler activement (se tester, sans regarder) retient mieux que relire (Roediger et Karpicke, 2006). Robert Bjork parle de « difficultés désirables » : un effort de récupération rend la trace plus durable.",
        },
        {
          b: "retenir",
          t: [
            "L'oubli est rapide d'abord puis ralentit (Ebbinghaus, 1885, mesures sur un mois au plus).",
            "Causes : déclin, interférence, défaut d'indice de récupération, fragilité avant consolidation, oubli motivé (contesté).",
            "Remèdes établis : espacer les révisions, se tester.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "metacognition",
      titre: "Métacognition et compréhension",
      blocs: [
        {
          b: "def",
          titre: "Métacognition",
          t: [
            "John Flavell (travaux des années 1970, dont l'article de 1979 dans *American Psychologist*) nomme ainsi la **connaissance qu'on a de ses propres processus cognitifs et de leurs produits** : la représentation qu'on se fait de ce qu'on sait, de la manière de le construire et de la manière d'en régler l'usage.",
            "Philippe Meirieu y insiste en pédagogie : c'est la réflexion du sujet sur l'interaction entre ses connaissances et lui-même, qui permet de réutiliser ses acquis **hors de l'école**.",
          ],
        },
        {
          b: "p",
          t: "C'est une **cognition de second ordre**, une cognition qui porte sur d'autres cognitions. Philosophiquement, elle rejoint les théories d'ordre supérieur de la conscience (voir « Leibniz : perception, conscience et petites perceptions », la conscience comme perception de perception) et le savoir de ses propres savoirs que formalise la logique épistémique.",
        },
        { b: "h", t: "Les trois branches (Dunlosky et Metcalfe ; Nelson et Narens, 1990)" },
        {
          b: "cartes",
          items: [
            { titre: "Connaissances métacognitives", t: "Ce qu'on sait de soi, des tâches et des stratégies. Statiques. Exemple : savoir qu'on apprend mieux dans un lieu calme." },
            { titre: "Monitoring (surveillance)", t: "Évaluer l'état de l'activité en cours : se sentir près ou loin de la solution, juger qu'on sait une leçon, avoir un mot « sur le bout de la langue » (*feeling of knowing*)." },
            { titre: "Contrôle (régulation)", t: "Agir sur le traitement en conséquence : changer de stratégie, étudier plus longtemps, abandonner. Nelson et Narens décrivent un flux d'information du niveau objet vers le méta-niveau (monitoring) et du méta-niveau vers l'objet (contrôle)." },
          ],
        },
        { b: "h", t: "Se tromper sur ce qu'on sait" },
        {
          b: "p",
          t: "Le monitoring peut se tromper. L'**illusion de savoir** est le sentiment de maîtriser une leçon parce qu'elle paraît familière à la relecture : la fluidité est prise pour de la connaissance, ce que le test révèle ensuite. L'**effet Dunning-Kruger** en est la version la plus connue : David Dunning et Justin Kruger (« Unskilled and Unaware of It », 1999) trouvent que les participants les moins performants à des tests de logique ou de grammaire surestiment fortement leur rang, tandis que les meilleurs le sous-estiment légèrement. Le défaut de compétence prive aussi de la compétence qui permet de mesurer son défaut.",
        },
        {
          b: "rem",
          titre: "Un effet à manier avec précaution",
          t: "Plusieurs statisticiens soutiennent que la forme du résultat s'explique en bonne partie par des artefacts : régression vers la moyenne et tendance générale à se juger au-dessus de la moyenne. L'effet n'est donc pas une preuve que « les incompétents ignorent tout de leur incompétence ». Un remède pratique reste valable : un **pré-test de positionnement** donne à l'apprenant une mesure externe. Ce « savoir qu'on ne sait pas » rappelle l'attitude socratique de l'*Apologie* (21d) ; la connaissance de soi comme enjeu épistémique est traitée dans « Scepticisme, doute et relativisme ».",
        },
        { b: "h", t: "Comprendre" },
        {
          b: "def",
          titre: "Comprendre",
          t: "Du latin *comprehendere* : « saisir ensemble ». **Comprendre**, c'est appréhender un phénomène par la connaissance, avoir une idée claire de ses causes et de l'enchaînement logique qui le rend intelligible. On **connaît** un fait quand on le possède ; on le **comprend** quand on saisit les raisons. La distinction est ancienne : Aristote oppose savoir le *fait* (*to hoti*) et savoir la *raison* (*to dioti*) (*Seconds Analytiques*, I, 13) ; Descartes demande l'idée claire et distincte (*Principes de la philosophie*, I, § 45). Pour la définition du savoir, voir « Savoir, croyance, vérité : définir la connaissance ».",
        },
        {
          b: "p",
          t: "Une thèse pédagogique fréquente : **« il faut d'abord savoir pour comprendre »**. Elle se reconstruit en argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Comprendre mobilise des connaissances stockées en mémoire sémantique et épisodique.",
            "Sans elles, l'information nouvelle ne s'associe à rien.",
            "Donc, pour comprendre, il faut des connaissances préalables.",
          ],
        },
        {
          b: "p",
          t: "Cette thèse est étayée par la psychologie des experts (voir les chunks plus haut) et par la formule de David Ausubel : le facteur le plus important de l'apprentissage est ce que l'apprenant sait déjà. **Objection** : on comprend aussi en construisant, en cherchant, et un élève qui découvre un résultat par lui-même le comprend mieux. **Réponse** : la construction s'appuie sur des acquis ; construire à partir de rien n'est pas possible. La conclusion reste modeste : elle ne dit pas que l'enseignant doit tout dire d'abord, seulement que la compréhension ne vient pas du vide.",
        },
        { b: "h", t: "Les trois phases de la compréhension" },
        {
          b: "cartes",
          items: [
            { titre: "1. Perception", t: "Recevoir l'information en triant ce qui est reconnu." },
            { titre: "2. Association de sens", t: "Saisir d'abord des fragments d'idées, puis les assembler grâce à la **réserve sémantique** (ce qu'on sait déjà)." },
            { titre: "3. Extension", t: "Activer automatiquement le capital en mémoire, « tisser » des liens, puis étendre par **analogie ou transfert** à des cas nouveaux, que l'enseignant peut organiser." },
          ],
        },
        {
          b: "p",
          t: "Le **transfert** (appliquer ailleurs ce qu'on a appris) est la pierre de touche : il est rare sans aide. Edward Thorndike et Robert Woodworth (1901) le limitent aux situations qui partagent des éléments identiques ; Mary Gick et Keith Holyoak (1980) montrent que des participants qui ont lu une histoire analogue au problème de Duncker (détruire une tumeur par des rayons) ne l'utilisent le plus souvent que si on leur dit de le faire. Le transfert suppose un stock de connaissances et de situations de référence.",
        },
        {
          b: "retenir",
          t: [
            "Métacognition = connaissances sur ses cognitions + monitoring + contrôle (Flavell ; Nelson et Narens).",
            "Le monitoring est faillible : illusion de savoir, Dunning-Kruger (interprétation discutée).",
            "Connaître n'est pas comprendre : comprendre, c'est saisir les raisons.",
            "Comprendre s'appuie sur des acquis ; le transfert est la preuve de la compréhension.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "motivation",
      titre: "Motivation et émotions",
      blocs: [
        {
          b: "def",
          titre: "Motivation",
          t: "Ce qui met en action et oriente le comportement : l'action de forces **conscientes ou inconscientes** qui déterminent la conduite. La définition est volontairement large : elle recouvre besoins, désirs, buts, valeurs.",
        },
        {
          b: "p",
          t: "Elle a de longs antécédents philosophiques : l'**appétition** leibnizienne (la tendance qui fait passer d'une perception à une autre) et les petites perceptions comme motifs cachés (voir « Leibniz : perception, conscience et petites perceptions »), l'inconscient freudien comme source de motifs ignorés (voir « Inconscient, soi, affects et identité personnelle »), et, dans la tradition islamique, la théorie du **motif** (*dāʿī*) de Rāzī et de ses prédécesseurs (voir « Âme et volonté dans la tradition islamique »). Les psychologues en précisent les ressorts.",
        },
        { b: "h", t: "L'autodétermination (Deci et Ryan)" },
        {
          b: "def",
          titre: "Théorie de l'autodétermination",
          t: "Edward Deci et Richard Ryan (*Intrinsic Motivation and Self-Determination in Human Behavior*, 1985 ; article de 2000, *American Psychologist*) soutiennent que la motivation de qualité repose sur la satisfaction de **trois besoins psychologiques fondamentaux** : l'**autonomie** (agir par choix), la **compétence** (se sentir capable) et l'**appartenance sociale** (être relié aux autres).",
        },
        {
          b: "p",
          t: "On distingue la motivation **intrinsèque** (agir pour l'activité elle-même) de la motivation **extrinsèque** (agir pour un résultat extérieur). La théorie ne les oppose pas absolument : elle décrit un continuum, de la contrainte externe (agir pour éviter une punition) à l'intériorisation complète (faire sienne la valeur de l'acte). Mark Lepper, David Greene et Richard Nisbett (1973) montrent un effet de **surjustification** : des enfants à qui l'on promet une récompense pour dessiner, activité qu'ils aimaient, s'y adonnent ensuite moins librement. Récompenser peut donc miner le goût.",
        },
        { b: "h", t: "Efficacité personnelle et résignation apprise" },
        {
          b: "cartes",
          items: [
            { titre: "Sentiment d'efficacité personnelle", t: "Albert Bandura (1977) : la croyance en sa capacité d'accomplir ce qu'une tâche exige. Elle dépend des réussites passées, de l'observation de pairs, des encouragements et de l'état physiologique. Elle donne confiance et implication." },
            { titre: "Résignation apprise (*learned helplessness*)", t: "Martin Seligman et Steven Maier (1967) : des chiens exposés à des chocs inévitables n'essaient plus d'y échapper quand la fuite devient possible. L'attente d'échec naît d'**échecs répétés incontrôlables**. Maier et Seligman (2016) ont depuis inversé l'explication : la passivité serait la réponse par défaut, et c'est la **maîtrise** qu'il faut détecter et apprendre." },
          ],
        },
        { b: "h", t: "Apprentissage et émotions" },
        {
          b: "p",
          t: "La thèse est que **cognition et affect sont indissociables** : apprendre est un processus à la fois cognitif et affectif. On l'appuie sur quatre liens.",
        },
        {
          b: "liste",
          items: [
            "**La peur inhibe les apprentissages** : une menace mobilise l'attention sur le danger et épuise la mémoire de travail. C'est la loi ancienne de Yerkes et Dodson (1908), selon laquelle une activation modérée aide et une activation extrême nuit.",
            "**Le sentiment d'efficacité personnelle** nourrit la confiance et l'implication.",
            "**La valorisation** active le circuit de la récompense, donc la motivation.",
            "**Les émotions guident la décision** : Antonio Damasio (*L'erreur de Descartes*, 1994) rapporte que des patients dont les lésions frontales ont coupé les émotions de la décision raisonnent bien, mais décident mal ; ses « marqueurs somatiques » seraient des signaux corporels qui orientent le choix (voir « Neurosciences cognitives et alternatives au cognitivisme »).",
          ],
        },
        {
          b: "rem",
          titre: "Une opposition ancienne",
          t: "La thèse s'oppose à la vieille image qui fait de la passion l'ennemie de la raison (Platon dans le *Phèdre* avec l'attelage ailé, les stoïciens pour qui les passions sont des jugements erronés). Elle ne la renverse pas pour autant : on peut dire que l'émotion oriente la raison sans la remplacer, et qu'elle peut aussi la fourvoyer (voir plus bas, les biais).",
        },
        {
          b: "retenir",
          t: [
            "Motivation = forces conscientes ou inconscientes qui déterminent le comportement.",
            "Autodétermination : autonomie, compétence, appartenance ; la récompense peut miner la motivation intrinsèque.",
            "Efficacité personnelle (Bandura) et résignation apprise (Seligman et Maier) se répondent.",
            "Cognition et affect sont liés (Damasio) ; l'activation extrême nuit à l'apprentissage.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "intelligences",
      titre: "Intelligences",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce que l'intelligence ? Une capacité générale, ou plusieurs ? La psychologie a d'abord mesuré. Alfred Binet et Théodore Simon (1905) construisent un test pour repérer les enfants en difficulté scolaire. Charles Spearman (1904) observe que les performances aux tests de nature différente sont corrélées et en tire un **facteur général**, le *g*. Howard Gardner s'inscrit en faux contre cette unité.",
        },
        {
          b: "def",
          titre: "Intelligences multiples (Gardner, 1983)",
          t: "Dans *Frames of Mind* (1983), Howard Gardner soutient qu'il n'existe pas une intelligence mais **plusieurs formes relativement indépendantes**, dont chacun a un **profil** propre. La première liste en compte **sept**, qu'il associe à des capacités relevant de zones du cerveau (il s'appuie sur la neuropsychologie des lésions, parmi huit critères).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Linguistique", t: "Manier les mots, comprendre et produire du sens." },
            { titre: "Logico-mathématique", t: "Raisonner, calculer, manier l'abstrait et le raisonnement formel." },
            { titre: "Spatiale", t: "Se représenter et manipuler des formes et des espaces." },
            { titre: "Musicale", t: "Percevoir et créer des structures sonores." },
            { titre: "Corporelle-kinesthésique", t: "Maîtriser son corps et manier des objets avec adresse." },
            { titre: "Interpersonnelle", t: "Comprendre les autres, leurs intentions et leurs humeurs." },
            { titre: "Intrapersonnelle", t: "Se connaître soi-même : ses émotions, ses forces et ses limites." },
          ],
        },
        {
          b: "p",
          t: "Gardner ajoutera plus tard une **intelligence naturaliste** (1999) et examine une intelligence existentielle. Il critique une école centrée sur le seul verbal et le logico-mathématique, qui ne valorise que deux des formes de talent.",
        },
        {
          b: "piege",
          titre: "Ce que Gardner n'affirme pas, et la contestation",
          t: "Gardner ne soutient pas qu'**une seule** forme domine chez chacun : chacun a un profil des sept. La correspondance à sept zones précises du cerveau n'est pas établie. Les critiques portent sur trois points : les « intelligences » ressemblent à des aptitudes ou à des talents, que rien ne distingue de façon empirique ; les mesures de ces capacités sont corrélées entre elles, ce qui plaide pour un facteur commun ; la théorie manque de tests expérimentaux. Gardner répond qu'il s'agit d'un cadre pour comprendre la diversité des talents, non d'un instrument de mesure. La théorie reste féconde en pédagogie, mais n'a pas le statut d'un résultat établi.",
        },
        { b: "h", t: "Autres conceptions, pour situer Gardner" },
        {
          b: "cartes",
          items: [
            { titre: "Sternberg (1985)", t: "Théorie triarchique : intelligence analytique, créative et pratique." },
            { titre: "Cattell, Horn, Carroll", t: "Modèle hiérarchique : un facteur général au sommet, des aptitudes plus larges (fluide, cristallisée…) en dessous." },
            { titre: "Intelligence émotionnelle", t: "Peter Salovey et John Mayer (1990), popularisée par Daniel Goleman (1995) : percevoir, comprendre et réguler les émotions, les siennes et celles d'autrui." },
          ],
        },
        { b: "h", t: "Profils, styles et gestion mentale" },
        {
          b: "p",
          t: "Il faut se garder de transformer les intelligences multiples en **styles d'apprentissage** (« je suis visuel, donc j'apprends mieux avec des images »). Hal Pashler et ses collègues (2008) ont passé en revue les études : aucune ne montre qu'enseigner selon le style déclaré améliore l'apprentissage. Cette croyance est un neuromythe répandu.",
        },
        {
          b: "p",
          t: "Antoine de La Garanderie (la **gestion mentale**) en est un cas intéressant. Il décrit l'intériorisation d'une information en trois temps : la **perception** (auditive, visuelle ou kinesthésique), l'**évocation** (la représentation mentale de l'objet en son absence), la **restitution**, liée à un projet mental. Il observe que les habitudes d'évocation varient d'une personne à l'autre, mais insiste pour qu'on ne les fige pas en types : il n'y a pas de profil type.",
        },
        {
          b: "retenir",
          t: [
            "Spearman : un facteur général ; Gardner (1983) : sept intelligences, chacun a un profil.",
            "La correspondance à des zones précises du cerveau et l'indépendance des formes sont contestées.",
            "Intelligences multiples ne veut pas dire styles d'apprentissage (non confirmés par les études).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "apprentissage-pensee",
      titre: "Apprentissage et pensée",
      blocs: [
        { b: "h", t: "Qu'est-ce qu'apprendre ?" },
        {
          b: "cartes",
          items: [
            { titre: "Le béhaviorisme", t: "Apprendre, c'est former des liens entre stimulus et réponse par conditionnement (Pavlov) et par renforcement (la loi de l'effet de Thorndike, 1898 ; Skinner). Il évite les états internes." },
            { titre: "Le cognitivisme", t: "Apprendre, c'est transformer des représentations. Edward Tolman (1948) montre que des rats apprennent un plan du labyrinthe, une « carte cognitive », sans renforcement : un **apprentissage latent**." },
            { titre: "Le constructivisme", t: "Apprendre, c'est construire des structures. Il est lié à Jean Piaget et à Lev Vygotski (la zone proximale de développement : ce qu'on fait avec l'aide d'un autre avant de pouvoir le faire seul)." },
          ],
        },
        {
          b: "def",
          titre: "Apprentissage selon Piaget et Kohlberg",
          t: [
            "Pour Piaget (*L'épistémologie génétique*, 1970), apprendre n'est pas une réduction à sens unique entre structures de niveaux différents, mais une **assimilation réciproque** : l'enfant assimile le monde à ses schèmes (**assimilation**) et modifie ses schèmes pour s'ajuster au monde (**accommodation**), jusqu'à un **équilibre** plus stable (l'équilibration).",
            "Lawrence Kohlberg (1973) l'étend aux stades du jugement moral : chaque nouveau stade, logique ou moral, est une **structure nouvelle** qui inclut les éléments des précédentes en les transformant vers un équilibre plus stable.",
          ],
        },
        {
          b: "rem",
          titre: "Le critère de Panis",
          t: "Panis (*La démonstration dialectique*) en retient un critère : un stade supérieur se **dérive** du stade inférieur par transformation, et s'enrichit en l'intégrant. Popper rejette pour sa part l'apprentissage par **répétition ou imitation** (le « seau », contre le « projecteur » de la découverte par conjectures et réfutations) : on n'apprend pas en recevant, mais en essayant et en corrigeant des erreurs. Les deux positions ne s'excluent pas : l'erreur est le moteur de la transformation.",
        },
        {
          b: "p",
          t: "Cette conception donne un sens positif à l'**erreur**. Gaston Bachelard (*La formation de l'esprit scientifique*, 1938) montre que la connaissance progresse contre des **obstacles épistémologiques**. Jean-Pierre Astolfi (*L'erreur, un outil pour enseigner*, 1997) en tire une pédagogie : l'erreur de l'élève révèle sa représentation, elle n'est pas une faute à punir.",
        },
        { b: "h", t: "L'aporie du commencement" },
        {
          b: "p",
          t: "Si tout stade, concept ou procédure de pensée résulte d'un apprentissage, y compris le raisonnement logique, on se heurte à une question ancienne : **peut-on apprendre à raisonner logiquement sans déjà savoir raisonner logiquement ?** C'est le paradoxe de Ménon (voir « Les sources du savoir : perception, raison, a priori et innéité ») appliqué à la logique. Jerry Fodor soutient que l'apprentissage d'un concept par hypothèse et test suppose déjà le concept, d'où l'innéisme ; lors du débat de Royaumont (1975), Chomsky défend l'inné contre Piaget, qui soutient une construction sans programme préétabli.",
        },
        {
          b: "p",
          t: "Panis propose une solution originale (la thèse de la section suivante) : si le **critère de préférence** décrit tout apprentissage, il est le principe du passage d'un stade à l'autre, donc la seule forme vraiment *a priori* de l'entendement. Il serait donc déjà là chez l'enfant, qui serait logique « d'un bout à l'autre ». L'aporie se dissout : le logique ne vient pas du non-logique. La pratique dialectique reste perfectible par l'éducation (Dewey ; Piaget).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout stade, concept ou procédure de pensée résulte d'un apprentissage.",
            "Le critère de préférence décrit les principes de tout apprentissage.",
            "Donc il est le principe du passage d'un stade à un autre : la forme *a priori* fondamentale de l'entendement.",
          ],
        },
        {
          b: "piege",
          titre: "Ce que l'argument suppose",
          t: "La prémisse 2 est décisive et non démontrée : elle affirme que *tout* apprentissage fonctionne par comparaison de solutions. Si l'on admet des apprentissages par conditionnement ou par simple association, le critère n'est qu'un mode parmi d'autres. L'argument dissout l'aporie en la déplaçant : il faut encore expliquer d'où vient la capacité de comparer.",
        },
        { b: "h", t: "La pensée naturelle est-elle comparative ?" },
        {
          b: "p",
          t: "On touche ici une thèse de Panis sur la **pensée naturelle**, c'est-à-dire spontanée, indépendante de toute règle prescrite (Jean-Blaise Grize, *Logique naturelle et communications*, 1996). Elle n'est pas seulement déductive ou inductive : elle serait **comparative**. On choisit une solution parce qu'elle paraît **meilleure** que ses rivales, non parce qu'elle est absolument justifiée. La délibération est une pesée du pour et du contre avant le jugement pratique (Habermas, *Entre naturalisme et religion*) ; les raisons justifient quand elles font pencher la balance. La démonstration dialectique serait un cas spécialisé de cette forme naturelle de raisonnement, d'où l'hypothèse que la pensée naturelle fonctionne fondamentalement par démonstration dialectique. Pour cette méthode, voir « La démonstration dialectique et la rationalité » ; pour son critère, « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Beaucoup d'auteurs emploient la procédure dialectique sans la nommer.",
            "Quand on décide, on compare sa solution à d'autres plutôt que de la déduire.",
            "Donc la pensée naturelle est comparative.",
          ],
        },
        {
          b: "p",
          t: "Panis l'appuie par des **confirmations empiriques**. En psychologie, il invoque Piaget (*Les formes élémentaires de la dialectique*, 1980). Il cite ensuite l'expérience de Norman Maier (1929) sur le raisonnement des rats : après avoir appris séparément des fragments d'un parcours, ils les **combinent** pour résoudre un problème nouveau. Maier y voit un raisonnement (une combinaison d'expériences) ; Panis ajoute que le choix de la meilleure parmi plusieurs tentatives relève d'une comparaison. Enfin, l'IA lui semble donner raison : les programmes récents ne se contentent plus de déduire, ils **comparent des systèmes concurrents** et retiennent les plus performants (apprentissage artificiel, robotique évolutionniste, algorithmes évolutionnaires, voir Cornuéjols et Miclet, 2002 ; Floreano ; Meyer et Guillot).",
        },
        { b: "h", t: "Évaluer la thèse comparative" },
        {
          b: "cartes",
          items: [
            { titre: "En sa faveur", t: "Les décisions réelles se prennent entre options ; l'apprentissage artificiel sélectionne des modèles ; Herbert Simon (1956) a montré que les agents réels recherchent une solution **satisfaisante** (*satisficing*) plutôt que l'optimum, ce qui est une forme de comparaison à un seuil ; Tversky (1972) décrit une élimination par aspects." },
            { titre: "Objection : décision n'est pas raisonnement", t: "Que l'on compare pour décider ne prouve pas que tout raisonnement (démontrer un théorème, inférer d'un indice) soit comparatif." },
            { titre: "Objection : les faits invoqués sont ambigus", t: "L'expérience de Maier admet une lecture sans comparaison (recombinaison de réponses apprises) ; l'apprentissage artificiel comprend aussi des méthodes qui ne comparent pas de modèles. L'analogie entre sélection de programmes et pensée humaine n'est pas une preuve." },
            { titre: "Réponse possible", t: "On peut maintenir la thèse comme **hypothèse de travail**, qu'il appartient à la psychologie de tester : tel est son statut dans l'exposé de Panis lui-même (« hypothèse », « conjecture »)." },
          ],
        },
        {
          b: "p",
          t: "Panis ajoute une conjecture de Popper, le **principe de transposition** : ce qui vaut en logique vaut aussi en psychologie et en biologie (Popper, *Objective Knowledge*, 1972 ; Dewey, *Comment nous pensons*, voyait le psychologique et le logique comme deux aboutissants d'un même mouvement). Si elle est vraie, la meilleure procédure de preuve sous finitude est peut-être aussi la manière dont l'esprit procède.",
        },
        { b: "h", t: "Normatif et descriptif" },
        {
          b: "def",
          titre: "Normatif et descriptif",
          t: "Un énoncé **descriptif** dit comment les choses sont (comment les gens pensent) ; un énoncé **normatif** dit comment elles doivent être (comment penser). La logique est **normative** : ses conclusions ne sont ni des prédictions ni des explications causales du raisonnement humain. Elle n'est pas pour autant une psychologie, mais elle ne peut ignorer ce qui est psychologiquement ou biologiquement **impossible** : prescrire l'impossible n'a pas de sens.",
        },
        {
          b: "p",
          t: "Cette distinction règle un malentendu. Gilbert Harman (*Change in View*, 1986) insiste sur le fait que la logique n'est pas une théorie du raisonnement : d'« A » et de « si A alors B » il suit logiquement « B », mais il ne suit pas qu'il faille croire B (peut-être vaut-il mieux abandonner A). Inversement, les écarts constatés à la norme ne réfutent pas la norme. Le débat a une longue histoire, du psychologisme (voir « Qu'est-ce que la philosophie de l'esprit ? ») à l'**équilibre réfléchi** de Nelson Goodman : on corrige la règle par les inférences qu'on juge bonnes, et inversement.",
        },
        { b: "h", t: "Biais de raisonnement : Kahneman et Tversky" },
        {
          b: "p",
          t: "Daniel Kahneman et Amos Tversky ont ouvert le programme « **heuristiques et biais** » (« Judgment under Uncertainty: Heuristics and Biases », *Science*, 1974). Idée : devant l'incertitude, nous ne calculons pas, nous utilisons des **règles de pouce** (heuristiques) rapides, souvent efficaces, mais qui produisent des erreurs **systématiques** et prévisibles, les **biais**. Le recueil de référence est *Judgment under Uncertainty: Heuristics and Biases* (Kahneman, Slovic et Tversky, dir., 1982). Kahneman a reçu le prix de la Banque de Suède en sciences économiques en 2002 ; Tversky était mort en 1996.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Représentativité", t: "Juger la probabilité d'un cas d'après sa ressemblance avec un type. Elle conduit à négliger les fréquences de base et à juger plus probable une conjonction détaillée qu'un de ses membres (le problème de Linda, 1983)." },
            { titre: "Disponibilité", t: "Juger la fréquence d'un événement d'après la facilité avec laquelle des exemples viennent à l'esprit : après un accident d'avion médiatisé, on le juge plus fréquent qu'il n'est." },
            { titre: "Ancrage et ajustement", t: "Une estimation reste proche d'une valeur de départ même arbitraire, et s'ajuste trop peu." },
            { titre: "Cadrage (1981)", t: "Un même choix, décrit en gains (« 200 personnes sauvées ») ou en pertes (« 400 meurent »), change les préférences." },
          ],
        },
        {
          b: "p",
          t: "La théorie des perspectives (*prospect theory*, 1979) étend la démarche à la décision : nous pesons gains et pertes à partir d'un point de référence, avec une plus grande sensibilité aux pertes. Kahneman (*Système 1, Système 2*, 2011) l'organise en deux modes : l'un **rapide, automatique, intuitif** (système 1), l'autre **lent, délibéré, coûteux** (système 2), distinction que Keith Stanovich et Richard West (2000) ont nommée. Le système 2 est l'attention et le contrôle exécutif de la section 1.",
        },
        {
          b: "rem",
          titre: "Où voir le détail des sophismes statistiques",
          t: "Le taux de base négligé, la conjonction, la main chaude et leurs règles sont expliqués, avec leur remède, dans la logique « Argumentation formelle » : voir les chapitres « Les sophismes : les reconnaître, y répondre » (section sur les probabilités) et « Évaluer un argument » (règle de Bayes). Le biais de confirmation et la fonction argumentative du raisonnement (Mercier et Sperber) sont dans « Construire un argument ». Ici, on s'en tient au versant **psychologique** : ce que ces erreurs disent de l'esprit.",
        },
        {
          b: "p",
          t: "Que conclure sur la rationalité humaine ? Trois lectures s'affrontent. (1) **Pessimiste** : nous sommes mal outillés pour le raisonnement statistique. (2) **Écologique** : Gerd Gigerenzer soutient que beaucoup d'erreurs disparaissent quand on présente l'information en **fréquences naturelles** plutôt qu'en probabilités (Gigerenzer et Hoffrage, 1995), et que des heuristiques simples sont rationnelles dans leur environnement (*Simple Heuristics That Make Us Smart*, 1999). (3) **Normative** : Jonathan Cohen (1981) objecte qu'on ne peut pas démontrer expérimentalement l'irrationalité de sujets, puisque les normes en question sont tirées de leurs propres intuitions. Les trois s'accordent sur un point : les biais sont réels et régulièrement reproduits.",
        },
        {
          b: "piege",
          titre: "Biais n'est pas sophisme",
          t: "Un **biais** est une disposition de l'esprit à une erreur ; un **sophisme** est une erreur dans un argument, ou un procédé qui trompe. On commet un biais, on énonce un sophisme. L'un explique souvent l'autre, mais ne le justifie jamais.",
        },
        { b: "h", t: "L'apprentissage comme résistance : Houdé" },
        {
          b: "p",
          t: "Olivier Houdé tire des biais une pédagogie. Dans les épreuves de conservation de Piaget (deux rangées de jetons à nombre égal, dont on espace l'une), les jeunes enfants répondent que la plus longue contient plus : ils n'ignorent pas la logique, ils suivent l'heuristique « plus long, donc plus nombreux ». Apprendre, c'est alors apprendre à **inhiber** l'heuristique (*Apprendre à résister*), ce que des études d'imagerie associent à l'activation du cortex préfrontal. Stanislas Dehaene (*Les neurones de la lecture*, 2007) y ajoute la notion de **recyclage neuronal** : des aires cérébrales évoluées pour d'autres tâches se spécialisent pour la lecture au fil de l'apprentissage.",
        },
        { b: "h", t: "L'intelligence artificielle apprend aussi" },
        {
          b: "p",
          t: "L'**apprentissage artificiel** (voir « Histoire et disciplines des sciences cognitives ») distingue trois grandes familles : **supervisé** (on fournit des exemples étiquetés), **non supervisé** (on cherche une structure) et **par renforcement** (on récompense les actions réussies). Il rappelle le débat précédent : apprendre à partir de données exige des biais d'inférence préalables, sans lesquels aucune généralisation n'est possible, ce que la philosophie des sciences connaît comme le problème de l'induction (voir « Induction, abduction, confirmation et probabilité »).",
        },
        {
          b: "retenir",
          t: [
            "Apprendre : conditionner (béhaviorisme), construire des représentations (cognitivisme), assimiler et accommoder (Piaget), dépasser par transformation (Piaget, Kohlberg, Panis).",
            "L'aporie du commencement (apprendre la logique sans la posséder) a pour réponses l'innéisme, le constructivisme et la solution de Panis, qui dépend d'une prémisse non démontrée.",
            "La thèse de la pensée comparative est une hypothèse ; l'analogie avec l'IA et l'expérience de Maier ne la démontrent pas.",
            "La logique est normative ; la psychologie est descriptive ; les biais de Kahneman et Tversky sont des erreurs systématiques que l'on discute sans nier la norme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "etats-conscience",
      titre: "Méditation, hypnose et états de conscience",
      blocs: [
        { b: "h", t: "Niveaux de conscience et accès à l'expérience" },
        {
          b: "p",
          t: "La distinction entre conscience d'accès et conscience phénoménale (Block), et celle de la conscience pré-réflexive (Sartre, Husserl), sont déjà faites : voir « Conscience, qualia et phénoménologie ». On y adjoint ici la manière dont on peut **étudier** ces niveaux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conscience réflexive", t: "Médiate et attentive, c'est la couche superficielle : on prend son expérience pour objet (« je sais que j'ai mal »)." },
            { titre: "Conscience pré-réflexive (awareness)", t: "Vigilance ouverte, **multimodale, pré-conceptuelle, pré-cognitive** : ce qui se vit sans être pensé. Natalie Depraz (2006) la décrit comme une présence attentive à ce qui se passe." },
          ],
        },
        {
          b: "p",
          t: "Pour y accéder, l'**entretien d'explicitation** (Pierre Vermersch, 1994 ; prolongé par Claire Petitmengin) guide la personne pour qu'elle décrive, après coup mais avec précision, **comment** elle a fait ou vécu quelque chose (le déroulement, non le jugement). Il donne accès au pré-réflexif, mais **pas à l'inconscient freudien**, qui est par définition non accessible à la mémoire du sujet (voir « Inconscient, soi, affects et identité personnelle »). Chaque description oriente ensuite la lecture des données objectives, et réciproquement : c'est la contrainte mutuelle de la neurophénoménologie, étudiée dans « Conscience, qualia et phénoménologie ».",
        },
        { b: "h", t: "La méditation" },
        {
          b: "p",
          t: "La **méditation** désigne des pratiques d'entraînement de l'attention et de la conscience, issues de traditions contemplatives. Antoine Lutz, Heleen Slagter, John Dunne et Richard Davidson (2008) distinguent deux grands types. Dans la méditation à **attention focalisée**, on tient l'attention sur un objet (le souffle) et l'on revient chaque fois qu'elle s'égare : c'est un entraînement à l'inhibition et à la détection des divagations. Dans la méditation de **monitoring ouvert**, on observe sans choisir ce qui survient. La pratique de la pleine conscience (*mindfulness*), adaptée de traditions bouddhistes par Jon Kabat-Zinn dans un programme de réduction du stress (années 1970-1990), en est la forme la plus répandue en clinique.",
        },
        {
          b: "ex",
          titre: "Lutz et coll. (2004)",
          t: "Antoine Lutz, Lawrence Greischar, Nancy Rawlings, Matthieu Ricard et Richard Davidson (« Long-term meditators self-induce high-amplitude gamma synchrony during mental practice », *PNAS*, 2004) enregistrent par électroencéphalographie des moines bouddhistes expérimentés en méditation de compassion : une **synchronie gamma** (oscillations rapides, autour de 25 à 42 Hz) d'amplitude exceptionnelle, plus ample que chez des novices. L'étude est exploratoire (petit échantillon, groupes différant par bien d'autres traits que la pratique). On ne peut en conclure ni que la synchronie gamma *cause* la conscience méditative, ni qu'elle en soit le signe ; il s'agit d'un **corrélat neurophysiologique**, à situer dans le problème des corrélats de la conscience.",
        },
        {
          b: "piege",
          titre: "Méditation et explicitation ne se superposent pas",
          t: "Une pratique contemplative entraîne l'attention ; l'explicitation décrit ce qui a été vécu. L'une est un exercice, l'autre une méthode d'enquête. Les corrélats cérébraux de la première ne disent pas ce que fait la seconde.",
        },
        {
          b: "rem",
          titre: "Tafakkur et dhikr dans la tradition islamique",
          t: "La tradition islamique connaît plusieurs formes de discipline de l'attention. Le **tafakkur** est la réflexion méthodique sur la création ; le **dhikr** est l'évocation (de Dieu), qui ne se réduit pas à un exercice de concentration : il s'adresse à un Dieu personnel et s'inscrit dans le culte. Il ne faut donc pas assimiler ces pratiques à la méditation bouddhiste, dont les cadres métaphysiques diffèrent ; on peut en revanche étudier, avec les outils de la psychologie, leurs effets sur l'attention et l'apaisement, sans présumer de leur valeur religieuse.",
        },
        {
          b: "liste",
          items: [
            "« ٱلَّذِينَ يَذْكُرُونَ ٱللَّهَ قِيَٰمًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِى خَلْقِ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَٰطِلًا سُبْحَٰنَكَ فَقِنَا عَذَابَ ٱلنَّارِ » (Coran 3:191). Traduction : « Ceux qui évoquent Dieu debout, assis et couchés sur leurs côtés, et qui méditent sur la création des cieux et de la terre : Notre Seigneur, Tu n'as pas créé cela en vain ; gloire à Toi ! Préserve-nous du châtiment du Feu. »",
            "Pour le verset 13:28 sur l'apaisement des cœurs par l'évocation de Dieu, voir « Inconscient, soi, affects et identité personnelle », section « Affects, thymos et émotions ».",
          ],
        },
        { b: "h", t: "L'hypnose" },
        {
          b: "def",
          titre: "Hypnose",
          t: "Selon la définition de Léon Chertok, reprise de la définition de la *Society of Psychological Hypnosis* (division 30 de l'American Psychological Association), l'hypnose est un **état passager d'attention modifiée**, avec des modifications de la conscience et de la mémoire et une **sensibilité accrue à la suggestion**. Elle s'accompagne d'un tracé électroencéphalographique particulier : ni l'éveil ordinaire, ni le sommeil lent, ni le sommeil paradoxal (François Roustang). Elle a un usage clinique (douleur, anesthésie, troubles anxieux).",
        },
        {
          b: "histoire",
          titre: "De Mesmer à Braid",
          t: "Franz Anton Mesmer prête à un « magnétisme animal » des guérisons (années 1770-1780) ; la commission royale de 1784 (Franklin, Lavoisier, Bailly) conclut que les effets viennent de l'**imagination**, non d'un fluide. James Braid forge en 1843 le terme *hypnotisme*. À la fin du XIXe siècle, Charcot (Salpêtrière) y voit une pathologie hystérique, Bernheim et Liébeault (Nancy) un effet de **suggestion**, thèse qui l'emporte. Freud, d'abord adepte, l'abandonne pour l'association libre.",
        },
        {
          b: "p",
          t: "Aujourd'hui, la querelle porte sur la **nature** de l'hypnose. Les théories de l'**état** (Hilgard, 1977, la « néo-dissociation » : la conscience se divise en flux parallèles, dont l'un reste caché) soutiennent qu'un état particulier est en jeu. Les théories du **rôle social** ou socio-cognitives (Spanos ; Kirsch) soutiennent que les sujets, attentifs et motivés, adoptent le rôle de personne hypnotisée sans qu'un état spécial soit nécessaire. L'imagerie cérébrale a montré des effets réels : Pierre Rainville et coll. (1997) font varier le caractère désagréable d'une douleur par suggestion et observent une modulation de la région cingulaire antérieure. Elle n'a pas tranché entre les deux familles : l'interprétation neurophysiologique reste débattue.",
        },
        {
          b: "piege",
          titre: "L'hypnose n'est pas une inconscience, et ne ressuscite pas le passé",
          t: "Un lexique de métaphysique voit dans l'hypnose l'angle d'attention « le plus ouvert » et une réminiscence plus grande. C'est contesté. Le sujet hypnotisé n'est pas inconscient : il est attentif, fortement absorbé. Quant à la **réminiscence**, les expériences (Dywan et Bowers, 1983, *Science*) montrent que l'hypnose augmente à la fois les souvenirs corrects et les incorrects, ainsi que la **confiance** du sujet dans ses souvenirs : elle peut engendrer de **faux souvenirs**. C'est pourquoi les tribunaux se méfient de témoignages obtenus sous hypnose (voir la mémoire reconstructive plus haut).",
        },
        { b: "h", t: "États de conscience modifiés" },
        {
          b: "p",
          t: "On appelle **états de conscience modifiés** les états qui s'écartent de la veille ordinaire : sommeil et rêve, hypnose, méditation profonde, transe, états induits par des substances, états proches de la mort. Charles Tart (*Altered States of Consciousness*, 1969) en a fait un domaine d'étude. Ils importent pour deux raisons : ils changent la cognition (attention, mémoire, perception du temps et de soi), et l'**expérience subjective** y est centrale.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les états de conscience modifiés changent le fonctionnement cognitif.",
            "La théorie cognitive standard ne les prévoit pas.",
            "Donc elle doit les intégrer (et la connaissance de soi doit en tenir compte).",
          ],
        },
        {
          b: "piege",
          titre: "La deuxième prémisse est discutable",
          t: "Elle est vraie si l'on pense à un modèle qui ne décrit que la veille ordinaire. Mais plusieurs modèles les prévoient : le contrôle attentionnel et la suggestibilité entrent dans des modèles de l'hypnose, et la méditation est étudiée dans les modèles de l'attention. L'argument vaut plutôt comme **programme de recherche** : une théorie générale de la cognition est incomplète tant qu'elle ne rend pas compte de ces états, et la connaissance de soi (voir le domaine « Théorie de la connaissance ») ne peut tout fonder sur la seule veille.",
        },
        {
          b: "retenir",
          t: [
            "Conscience réflexive (je sais que j'ai mal) ; conscience pré-réflexive (le vécu non pensé) ; l'explicitation atteint la seconde, jamais l'inconscient freudien.",
            "Méditation : attention focalisée ou monitoring ouvert ; Lutz et coll. (2004) : synchronie gamma, corrélat et non cause.",
            "Hypnose : attention modifiée et suggestibilité (Chertok) ; état ou rôle ? débat ouvert ; elle n'est pas un sommeil et produit des faux souvenirs autant que des vrais.",
            "Les états modifiés engagent un programme de recherche : intégrer l'expérience subjective à la théorie cognitive.",
          ],
        },
        {
          b: "rem",
          titre: "Pour aller plus loin",
          t: "Quatre ouvrages sont à retenir pour prolonger ce chapitre : Damasio (*L'erreur de Descartes*, 1994) sur le rôle des émotions dans la raison ; Houdé (*Apprendre à résister*) sur l'inhibition ; Dehaene (*Les neurones de la lecture*, 2007, et ses cours du Collège de France) sur le cerveau qui lit et apprend ; Astolfi (*L'erreur, un outil pour enseigner*, 1997) sur le statut de l'erreur.",
        },
      ],
    },
  ],
  exercices: [
    // ───────────────────────────── niveau 1
    {
      id: "e1", niveau: 1, notions: ["cadre"], type: "qcm",
      question: "Qu'est-ce qui distingue le cognitivisme (au sens psychologique) du béhaviorisme ?",
      options: [
        o("Il s'intéresse aux états internes qui interviennent dans le traitement de l'information.", "C'est la définition : perception, attention, mémoire, langage, buts, alors que le béhaviorisme évite les états internes.", true),
        o("Il refuse toute expérience au profit de l'introspection.", "Le cognitivisme est expérimental ; l'introspection n'en est pas la méthode."),
        o("Il étudie uniquement les neurones.", "C'est l'objet des neurosciences, pas la définition du cognitivisme."),
        o("Il nie l'existence de besoins et de buts.", "Il les prend au contraire en compte : l'individu agit selon ses besoins et ses buts."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["cadre"], type: "vraifaux",
      affirmation: "Les neurosciences étudient le système nerveux dans son ensemble, pas seulement le cerveau.",
      juste: true,
      pourquoi: "Elles couvrent des composants (neurones, moelle épinière) aux organes (cerveau, cervelet) de tout le corps.",
    },
    {
      id: "e3", niveau: 1, notions: ["attention"], type: "vraifaux",
      affirmation: "Au test de Stroop, on doit lire le mot écrit, quelle que soit la couleur de l'encre.",
      juste: false,
      pourquoi: "C'est l'inverse : on nomme la couleur de l'**encre** et l'on doit inhiber la lecture automatique du mot.",
    },
    {
      id: "e4", niveau: 1, notions: ["memoire-types"], type: "qcm",
      question: "À quel type de mémoire relève le fait de savoir faire du vélo ?",
      options: [
        o("La mémoire procédurale.", "C'est un automatisme, implicite et durable.", true),
        o("La mémoire sémantique.", "Elle conserve des connaissances sur le monde, non des savoir-faire."),
        o("La mémoire épisodique.", "Elle conserve des souvenirs situés dans un contexte, comme un premier jour d'école."),
        o("La mémoire perceptive.", "Elle ne dure qu'une fraction de seconde."),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["memoire-travail"], type: "nombre",
      question: "Combien de chunks faut-il retenir pour la suite 1-4-9-2-1-7-8-9 si l'on regroupe 1492 et 1789 ?",
      reponse: 2,
      pourquoi: "Les huit chiffres se regroupent en deux paquets signifiants, 1492 et 1789.",
    },
    {
      id: "e6", niveau: 1, notions: ["oubli"], type: "vraifaux",
      affirmation: "Selon la courbe d'Ebbinghaus, l'oubli est rapide au début puis ralentit.",
      juste: true,
      pourquoi: "La perte est la plus forte dans les premières heures ; elle se ralentit ensuite, et chaque rappel relève la courbe.",
    },
    {
      id: "e7", niveau: 1, notions: ["intelligences"], type: "nombre",
      question: "En quelle année Howard Gardner a-t-il publié *Frames of Mind*, où il présente sa théorie des intelligences multiples ?",
      reponse: 1983,
      pourquoi: "*Frames of Mind* date de 1983 ; sa première liste compte sept intelligences.",
    },
    {
      id: "e8", niveau: 1, notions: ["conscience-niveaux"], type: "qcm",
      question: "Dire « je sais que j'ai mal » relève de quel niveau de conscience ?",
      options: [
        o("La conscience réflexive.", "On prend sa propre expérience pour objet de pensée : c'est une conscience seconde et médiate.", true),
        o("La conscience pré-réflexive.", "Elle est le vécu non pensé de la douleur, avant tout jugement sur elle."),
        o("L'inconscient freudien.", "Il n'est pas accessible à la conscience du sujet."),
        o("Aucun : c'est une simple sensation.", "L'énoncé exprime un jugement sur la sensation, donc un acte réflexif."),
      ],
    },
    // ───────────────────────────── niveau 2
    {
      id: "e9", niveau: 2, notions: ["attention"], type: "qcm",
      question: "« Suivre un cours en prenant des notes » est un exemple d'attention…",
      options: [
        o("partagée, le plus souvent par alternance rapide.", "Deux tâches sont menées de front en passant vite de l'une à l'autre, avec un coût de commutation.", true),
        o("sélective, car on choisit un seul objet.", "On ne se concentre pas sur un seul objet ; l'attention sélective serait lire malgré le bruit."),
        o("inexistante, car l'attention est automatique.", "Prendre des notes en écoutant demande du contrôle."),
        o("pré-réflexive.", "Ce terme désigne un niveau de conscience, non un régime attentionnel."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["attention"], type: "qcm",
      question: "Que propose Broadbent (1958) pour expliquer la sélection auditive ?",
      options: [
        o("Un filtre précoce qui ne laisse passer qu'un canal vers le traitement du sens.", "Les propriétés physiques sont analysées en parallèle, puis le filtre choisit.", true),
        o("Une sélection tardive : tout est analysé jusqu'au sens.", "C'est la position de Deutsch et Deutsch (1963)."),
        o("Un projecteur à zoom variable.", "Ce sont Posner et Eriksen, avec des modèles visuels d'espace."),
        o("L'absence de toute sélection.", "Le modèle est une théorie de la sélection."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["memoire-types"], type: "qcm",
      question: "« Mon premier jour d'école » est un souvenir…",
      options: [
        o("épisodique.", "Il est situé dans un contexte et autobiographique.", true),
        o("sémantique.", "Un fait détaché du contexte (« Paris est la capitale ») l'est, non un souvenir daté."),
        o("procédural.", "Il ne s'agit pas d'un automatisme."),
        o("perceptif.", "La mémoire perceptive ne dure qu'une fraction de seconde."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["metacognition"], type: "qcm",
      question: "Décider d'essayer une autre stratégie parce qu'on sent qu'on s'éloigne de la solution, c'est surtout…",
      options: [
        o("du contrôle métacognitif, après un monitoring.", "Le monitoring évalue (on s'éloigne) ; le contrôle agit (on change de stratégie).", true),
        o("une connaissance métacognitive statique.", "Une connaissance serait : savoir qu'on apprend mieux au calme."),
        o("de la mémoire procédurale.", "Il s'agit d'une régulation, non d'un automatisme."),
        o("une illusion de savoir.", "L'illusion de savoir serait de croire maîtriser alors qu'on ne maîtrise pas."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["motivation"], type: "qcm",
      question: "Lequel de ces besoins ne figure pas parmi les trois besoins fondamentaux de la théorie de Deci et Ryan ?",
      options: [
        o("Le besoin de domination.", "Il n'est pas retenu : les trois besoins sont autonomie, compétence et appartenance.", true),
        o("L'autonomie.", "Elle est l'un des trois besoins (agir par choix)."),
        o("La compétence.", "Elle est l'un des trois besoins (se sentir capable)."),
        o("L'appartenance sociale.", "Elle est l'un des trois besoins (être relié aux autres)."),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["oubli"], type: "qcm",
      question: "Qu'Ebbinghaus mesurait-il pour évaluer ce qui restait d'une liste apprise ?",
      options: [
        o("L'économie de temps au réapprentissage.", "Il comparait le temps d'un second apprentissage au premier.", true),
        o("Le nombre de syllabes rappelées sans aide.", "Le rappel libre n'était pas sa mesure principale."),
        o("L'activité cérébrale par EEG.", "L'électroencéphalographie n'existait pas en 1885."),
        o("Le sentiment de savoir déclaré.", "Il mesurait un comportement, non un jugement."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["intelligences"], type: "vraifaux",
      affirmation: "Gardner soutient que chacun possède une seule forme d'intelligence, qui domine toutes les autres.",
      juste: false,
      pourquoi: "Pour Gardner, chacun a un **profil** combinant les différentes formes, non une unique forme dominante.",
    },
    {
      id: "e16", niveau: 2, notions: ["hypnose"], type: "vraifaux",
      affirmation: "L'hypnose est un sommeil particulier : le sujet est inconscient.",
      juste: false,
      pourquoi: "Le tracé électroencéphalographique n'est ni celui du sommeil lent ni celui du sommeil paradoxal ; le sujet est attentif, absorbé et plus sensible à la suggestion.",
    },
    {
      id: "e17", niveau: 2, notions: ["meditation"], type: "qcm",
      question: "Que mesurent Lutz et coll. (2004) chez des moines bouddhistes expérimentés ?",
      options: [
        o("Une synchronie gamma d'amplitude élevée pendant la méditation.", "Les moines produisent des oscillations rapides d'amplitude exceptionnelle.", true),
        o("Une disparition de toute activité cérébrale.", "Ce serait absurde : l'EEG montre une activité marquée."),
        o("Une augmentation de l'empan mnésique.", "L'étude ne porte pas sur l'empan."),
        o("Un sommeil léger.", "Les moines sont éveillés et en pratique."),
      ],
    },
    // ───────────────────────────── niveau 3
    {
      id: "e18", niveau: 3, notions: ["reconstruction", "memoire-types"], type: "qcm",
      question: "Quel fait soutient l'idée que le rappel est une reconstruction plutôt que l'extraction d'une donnée stockée ?",
      options: [
        o("Au fil des rappels, le récit de *La Guerre des fantômes* se raccourcit et se conforme aux attentes du narrateur (Bartlett).", "Une extraction fidèle ne produirait pas ces distorsions systématiques.", true),
        o("On retient mieux une liste lue deux fois qu'une fois.", "Cela montre l'effet de la répétition, compatible avec les deux modèles."),
        o("Les syllabes sans signification sont plus vite oubliées.", "Le résultat est compatible avec l'idée d'un stockage."),
        o("L'empan mnésique est d'environ sept éléments.", "C'est une limite de capacité, non un argument sur la nature du rappel."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["memoire-travail"], type: "vraifaux",
      affirmation: "La mémoire de travail ne retient aucune information : elle ne fait que la traiter.",
      juste: false,
      pourquoi: "Elle **maintient** temporairement l'information (boucle phonologique, calepin visuo-spatial, tampon épisodique) ; ce qu'elle ne fait pas, c'est la conserver à long terme.",
    },
    {
      id: "e20", niveau: 3, notions: ["oubli", "metacognition"], type: "qcm",
      question: "Pour retenir à long terme un cours, quelle stratégie est la mieux établie ?",
      options: [
        o("Répartir les révisions dans le temps et se tester sans regarder ses notes.", "L'effet d'espacement et l'effet de test sont parmi les mieux établis.", true),
        o("Relire plusieurs fois de suite la veille de l'examen.", "Les révisions concentrées donnent une impression de maîtrise, mais retiennent moins."),
        o("Souligner les passages importants.", "Cela produit une illusion de savoir plus qu'une rétention durable."),
        o("Écouter le cours en dormant.", "Aucune étude sérieuse ne l'appuie."),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["metacognition"], type: "vraifaux",
      affirmation: "Dunning et Kruger (1999) observent que les participants les moins performants surestiment nettement leur rang, mais l'interprétation de ce résultat est discutée.",
      juste: true,
      pourquoi: "Le constat est solide dans leur étude ; des statisticiens y voient en partie un artefact de régression vers la moyenne et de la tendance générale à se juger au-dessus de la moyenne.",
    },
    {
      id: "e22", niveau: 3, notions: ["comprendre"], type: "qcm",
      question: "Dans l'argument « il faut d'abord savoir pour comprendre », quelle est la prémisse qui porte la conclusion ?",
      options: [
        o("Sans connaissances en mémoire, l'information nouvelle ne s'associe à rien.", "C'est ce qui rend les connaissances préalables nécessaires.", true),
        o("L'élève qui découvre seul comprend mieux.", "C'est l'objection constructiviste, non une prémisse."),
        o("La compréhension est un luxe.", "Cette affirmation n'est pas dans l'argument."),
        o("La mémoire est une faculté volontaire.", "Cela concerne la mémorisation, non la compréhension."),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["comprendre"], type: "qcm",
      question: "Dans les trois phases de la compréhension, que fait la phase d'extension ?",
      options: [
        o("Elle active le capital en mémoire et étend à des cas nouveaux par analogie ou transfert.", "Elle suppose un stock de connaissances et de situations de référence.", true),
        o("Elle trie les éléments de l'information reçue.", "C'est la phase de perception."),
        o("Elle assemble des fragments d'idées avec la réserve sémantique.", "C'est la phase d'association de sens."),
        o("Elle fixe l'information par la répétition.", "Cela relève de la mémorisation."),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["motivation"], type: "qcm",
      question: "Que désigne la résignation apprise (Seligman et Maier) ?",
      options: [
        o("L'attente d'échec née d'échecs répétés incontrôlables.", "Face à des chocs inévitables, les animaux cessent de chercher à s'échapper.", true),
        o("La croyance en sa capacité de réussir.", "C'est le sentiment d'efficacité personnelle de Bandura."),
        o("Le plaisir pris à une activité pour elle-même.", "C'est la motivation intrinsèque."),
        o("La fatigue due à un excès d'effort.", "Ce n'est pas la notion."),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["apprentissage"], type: "qcm",
      question: "Un enfant qui connaît « chien » appelle « chien » un chat : de quoi s'agit-il chez Piaget ?",
      options: [
        o("D'une assimilation : il intègre le nouvel objet à un schème existant.", "Il ramène le nouveau à ce qu'il connaît ; l'accommodation viendrait ensuite modifier le schème.", true),
        o("D'une accommodation.", "Elle serait la modification du schème pour tenir compte du chat."),
        o("D'une équilibration complète.", "L'erreur montre un déséquilibre non résolu."),
        o("D'un conditionnement.", "Piaget décrit une construction de structures, non un conditionnement."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["intelligences"], type: "vraifaux",
      affirmation: "Les études ne montrent pas qu'enseigner selon le « style d'apprentissage » déclaré (visuel, auditif…) améliore l'apprentissage.",
      juste: true,
      pourquoi: "C'est la conclusion de la revue de Pashler et coll. (2008) : le style d'apprentissage est un neuromythe, distinct de la théorie de Gardner.",
    },
    {
      id: "e27", niveau: 3, notions: ["hypnose", "reconstruction"], type: "qcm",
      question: "Que montrent Dywan et Bowers (1983) à propos de l'hypnose et de la mémoire ?",
      options: [
        o("Elle augmente à la fois les souvenirs corrects et incorrects, ainsi que la confiance du sujet.", "Elle ne ressuscite pas le passé : elle peut créer de faux souvenirs.", true),
        o("Elle restitue fidèlement tout le passé enfoui.", "La réminiscence hypnotique n'est pas établie."),
        o("Elle supprime tous les souvenirs.", "Elle n'efface rien."),
        o("Elle améliore uniquement les souvenirs corrects.", "Elle améliore aussi les incorrects."),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["reconstruction"], type: "vraifaux",
      affirmation: "Pour les critiques du hadith, la précision de la mémoire d'un transmetteur (ḍabṭ) est distincte de son intégrité (ʿadāla).",
      juste: true,
      pourquoi: "Un homme honnête peut se tromper : la tradition exige du transmetteur l'intégrité et la précision, et repère aussi ceux dont la mémoire s'est brouillée avec l'âge.",
    },
    // ───────────────────────────── niveau 4
    {
      id: "e29", niveau: 4, notions: ["attention"], type: "qcm",
      question: "Dans le modèle du zoom d'Eriksen et St James (1986), que se passe-t-il quand on élargit la zone d'attention ?",
      options: [
        o("La résolution du traitement diminue.", "Plus le champ est large, moins le traitement est fin : c'est le compromis du zoom.", true),
        o("La résolution augmente.", "Elle augmente quand on resserre la zone."),
        o("Un filtre bloque tout canal secondaire.", "C'est le modèle du filtre de Broadbent, différent du zoom."),
        o("L'attention devient inconsciente.", "Le modèle ne dit rien de tel."),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["biais"], type: "qcm",
      question: "Après un accident d'avion très médiatisé, quelqu'un juge ce moyen de transport plus risqué qu'avant. Quelle heuristique de Kahneman et Tversky l'explique ?",
      options: [
        o("La disponibilité.", "L'événement revient facilement à l'esprit, ce qui fait surestimer sa fréquence.", true),
        o("L'ancrage.", "L'ancrage tient à une valeur de départ qui borne l'estimation."),
        o("La représentativité.", "Elle juge un cas par sa ressemblance avec un type."),
        o("Le cadrage.", "Il tient à la façon dont une même situation est décrite."),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["biais"], type: "qcm",
      question: "Quelle est l'objection principale de Gigerenzer au programme « heuristiques et biais » ?",
      options: [
        o("Beaucoup d'erreurs disparaissent avec des fréquences naturelles, et des heuristiques simples sont rationnelles dans leur environnement.", "C'est la thèse de la rationalité écologique (Gigerenzer et Hoffrage, 1995).", true),
        o("Les biais n'existent pas.", "Il ne les nie pas : il en discute l'interprétation."),
        o("L'esprit applique toujours la règle de Bayes.", "Ce n'est pas sa thèse."),
        o("Les expériences sont impossibles à reproduire.", "Les résultats sont régulièrement reproduits."),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["apprentissage"], type: "vraifaux",
      affirmation: "Pour Piaget et Kohlberg, un nouveau stade est une structure nouvelle qui inclut les éléments des précédentes en les transformant vers un équilibre plus stable.",
      juste: true,
      pourquoi: "C'est la conception constructiviste de l'apprentissage : le stade supérieur n'est ni une simple addition, ni une rupture sans lien, mais une intégration transformante.",
    },
    {
      id: "e33", niveau: 4, notions: ["apprentissage", "pensee-naturelle"], type: "qcm",
      question: "Quelle est l'aporie que la thèse de Panis sur le critère de préférence prétend dissoudre ?",
      options: [
        o("Peut-on apprendre à raisonner logiquement sans déjà savoir raisonner logiquement ?", "Si le critère de préférence est le principe de tout apprentissage, il est déjà là chez l'enfant, qui est logique d'un bout à l'autre.", true),
        o("Peut-on mesurer l'intelligence par un test ?", "Ce n'est pas la question de l'argument."),
        o("La mémoire est-elle plus fiable que la perception ?", "Elle n'est pas en cause."),
        o("Les rats raisonnent-ils vraiment ?", "L'expérience de Maier est un exemple, non l'aporie."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["meditation"], type: "qcm",
      question: "Que ne peut-on pas conclure de l'étude de Lutz et coll. (2004) ?",
      options: [
        o("Que la synchronie gamma cause la conscience méditative.", "Il s'agit d'un corrélat observé sur un petit groupe ; la causalité n'est pas établie.", true),
        o("Que des moines expérimentés présentent un tracé gamma particulier pendant la pratique.", "C'est le résultat observé."),
        o("Que la méditation a un corrélat neurophysiologique mesurable.", "Une corrélation a bien été mesurée."),
        o("Que l'étude est exploratoire.", "C'est exact : l'échantillon est petit."),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["conscience-niveaux"], type: "qcm",
      question: "À quoi l'entretien d'explicitation donne-t-il accès ?",
      options: [
        o("Au vécu pré-réflexif, décrit après coup avec précision, mais pas à l'inconscient freudien.", "Il guide la description du déroulement vécu ; l'inconscient freudien est, par définition, inaccessible au sujet.", true),
        o("À l'inconscient freudien, par libre association.", "C'est la méthode de la psychanalyse, non de l'explicitation."),
        o("Au fonctionnement neuronal direct.", "Il décrit l'expérience, non les neurones."),
        o("À la mémoire perceptive.", "Elle s'efface en une fraction de seconde."),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["intelligences"], type: "qcm",
      question: "Laquelle de ces affirmations sur Gardner est correcte ?",
      options: [
        o("Sa première liste compte sept intelligences, une huitième (naturaliste) s'y ajoute plus tard.", "Frames of Mind (1983) en compte sept ; l'intelligence naturaliste vient en 1999.", true),
        o("Chacune des sept intelligences correspond à une zone du cerveau rigoureusement établie.", "Il s'appuie sur la neuropsychologie, mais la correspondance précise n'est pas établie."),
        o("Il a reçu le prix Nobel pour sa théorie.", "Il n'a pas reçu de prix Nobel pour elle."),
        o("Il identifie l'intelligence au facteur général de Spearman.", "Il s'oppose à l'idée d'un facteur unique."),
      ],
    },
    // ───────────────────────────── niveau 5
    {
      id: "e37", niveau: 5, notions: ["biais", "apprentissage"], type: "qcm",
      question: "Dans l'épreuve de conservation du nombre, des enfants répondent que la rangée la plus longue contient plus de jetons. Comment Houdé interprète-t-il l'erreur ?",
      options: [
        o("Elle vient d'une heuristique (plus long, donc plus nombreux) que l'enfant doit apprendre à inhiber.", "L'enfant dispose de la logique mais ne résiste pas à l'heuristique : apprendre, c'est résister.", true),
        o("L'enfant n'a aucune logique avant sept ans.", "C'est la lecture classique de Piaget que Houdé nuance."),
        o("L'enfant n'a pas compris la consigne.", "L'interprétation porte sur un conflit de stratégies."),
        o("Elle montre une mémoire de travail vide.", "Aucun fait n'appuie cette explication."),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["pensee-naturelle"], type: "qcm",
      question: "Quelle est la meilleure objection à la thèse selon laquelle la pensée naturelle est comparative ?",
      options: [
        o("Que l'on compare pour décider ne montre pas que tout raisonnement soit comparatif, et les faits invoqués (Maier, IA) sont ambigus.", "Elle porte à la fois sur le saut de la décision au raisonnement et sur la valeur probante des exemples.", true),
        o("Les gens ne décident jamais.", "C'est faux."),
        o("La comparaison est impossible sans logique formelle.", "Ce n'est pas démontré, et Simon décrit une comparaison à un seuil."),
        o("Le cerveau fonctionne sans comparer.", "Ce serait une thèse de plus à démontrer."),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["biais", "pensee-naturelle"], type: "qcm",
      question: "Des sujets échouent à une tâche de raisonnement logique. Quelle conclusion est la plus prudente ?",
      options: [
        o("Cela décrit comment ils raisonnent dans cette tâche ; cela ne montre pas, à soi seul, que la norme logique soit fausse ni que les sujets soient irrationnels en général.", "Le descriptif ne réfute pas le normatif, et l'interprétation de la tâche et des normes doit être examinée.", true),
        o("La logique classique est réfutée.", "Une norme n'est pas réfutée par la conduite de sujets."),
        o("Les humains sont incapables de raisonner.", "Ils réussissent d'autres tâches, et l'échec dépend du contenu et du format."),
        o("La psychologie n'a rien à dire de la logique.", "Elle décrit les conditions réelles qui limitent ce qu'on peut exiger."),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["hypnose", "meditation"], type: "qcm",
      question: "Pourquoi la deuxième prémisse de l'argument « les états modifiés changent la cognition, or la théorie standard ne les prévoit pas, donc elle doit les intégrer » est-elle discutable ?",
      options: [
        o("Parce que plusieurs modèles (attention, suggestibilité, méditation) les prennent déjà en compte ; l'argument vaut comme programme de recherche.", "La prémisse est vraie d'un modèle limité à la veille ordinaire, non de la psychologie dans son ensemble.", true),
        o("Parce que ces états n'existent pas.", "Leurs effets sont mesurables."),
        o("Parce que l'expérience subjective ne compte pas.", "Elle est au contraire centrale."),
        o("Parce que la première prémisse est fausse.", "Les états modifiés changent bien la cognition."),
      ],
    },
  ],
};
