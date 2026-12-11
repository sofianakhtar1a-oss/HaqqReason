import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const histoireSciencesCognitives: Chapitre = {
  id: "histoire-sciences-cognitives",
  titre: "Histoire et disciplines des sciences cognitives",
  resume:
    "Comment définir les sciences cognitives (Andler, Vignaux), leur naissance autour de Turing, de la cybernétique et de l'année 1956, leurs disciplines et leurs trois hypothèses, le vieux rêve des automates, l'essor et les limites de l'intelligence artificielle, les systèmes experts (base de connaissances, moteur d'inférences, Mycin) et la question de la pensée naturelle.",
  notions: [
    { id: "definition", nom: "Définir les sciences cognitives : par extension ou par intension, écueils, datation" },
    { id: "turing-cybernetique", nom: "Turing, cybernétique, conférences Macy, von Neumann, symboles" },
    { id: "institutionnalisation", nom: "1956, Dartmouth, révolution cognitive, institutionnalisation" },
    { id: "disciplines", nom: "Les disciplines, le classement d'Imbert et ses limites, facteurs d'essor" },
    { id: "hypotheses", nom: "Les trois hypothèses d'Andler et les choix méthodologiques" },
    { id: "automates", nom: "Automates, robots, jeux d'échecs et premiers modèles du vivant" },
    { id: "essor-ia", nom: "Essor de l'IA : explosion combinatoire, deux approches, Dendral" },
    { id: "connaissances", nom: "Connaissances procédurales et déclaratives, métaconnaissances" },
    { id: "systemes-experts", nom: "Systèmes experts : architecture, Mycin, chaînage arrière, méthode" },
    { id: "pensee-naturelle", nom: "Pensée naturelle : raisonnement approximatif, non-monotonie, prototypes, représentation" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "definitions",
      titre: "Définitions : qu'appelle-t-on « sciences cognitives » ?",
      blocs: [
        {
          b: "p",
          t: "Le chapitre d'introduction a situé la philosophie de l'esprit par rapport aux sciences cognitives. Il est temps de regarder celles-ci pour elles-mêmes : d'où viennent-elles, de quelles disciplines sont-elles faites, que prétendent-elles et que peut-on leur reprocher ? Le fil conducteur est un manuel français d'introduction, *Les Sciences cognitives. Une introduction* de Georges Vignaux (La Découverte, 1991), complété par des repères que le manuel donne sans toujours les situer. Vignaux est aussi l'auteur de *L'Argumentation. Essai d'une logique discursive* (Droz, 1976) et du *Discours acteur du monde* (1988) : un linguiste et logicien du discours, ce qui explique l'attention qu'il porte au raisonnement et au langage.",
        },
        {
          b: "def",
          titre: "sciences cognitives (définition d'Andler)",
          t: [
            "Selon le philosophe Daniel Andler, que Vignaux suit, les **sciences cognitives** sont l'ensemble des disciplines qui **décrivent, expliquent et, le cas échéant, simulent** les principales dispositions et capacités de l'esprit humain : le langage, le raisonnement, la perception, la coordination motrice, la planification.",
            "Le dernier verbe compte : on ne se contente pas d'observer, on cherche à reproduire sur machine ce qu'on a décrit. C'est ce qui rend l'informatique indispensable à l'entreprise.",
          ],
        },
        {
          b: "piege",
          titre: "Deux écueils",
          t: "Vignaux met en garde contre deux lectures fausses. La première fait des sciences cognitives une **science totale**, qui absorberait toutes les autres puisque tout phénomène humain suppose de la cognition. La seconde les croit **purement descriptives**, sans enjeu philosophique : or choisir de décrire l'esprit comme un système qui traite de l'information, ou comme un organisme qui agit dans un monde, est déjà prendre parti (voir plus bas les trois hypothèses d'Andler).",
        },
        {
          b: "def",
          titre: "définition par extension, définition par intension",
          t: [
            "On peut définir un domaine **par extension** : en énumérant ses objets (langage, perception, mémoire, raisonnement, action…). On peut le définir **par intension** : en énonçant ses options théoriques (étudier l'esprit comme un calcul sur des représentations, par exemple).",
            "Le vocabulaire est celui de la sémantique logique (l'extension d'un concept est la collection de ses objets, son intension le critère qui les rassemble) ; voir le chapitre « Définir, nommer, employer les mots » du domaine « Philosophie du langage » pour les méthodes de définition en général.",
          ],
        },
        {
          b: "p",
          t: "Aucune des deux voies n'est sans danger. L'énumération ne dit pas pourquoi ces objets-là forment un domaine ; la définition par option théorique peut exclure d'avance les approches rivales et réduire le domaine à une école. Toute définition des sciences cognitives est donc **d'emblée problématique** : elle engage déjà un programme de recherche.",
        },
        {
          b: "histoire",
          titre: "Une datation, ou deux",
          t: "La version courante, dite « moderniste » (Vignaux écrit en 1991 que la naissance remonte à environ trente-cinq ans), place l'origine vers les années 1940-1950, avec l'informatique et le traitement de l'information. Mais les questions sont aussi anciennes que la philosophie : la nature de la perception, la pensée, le langage, la mémoire. Howard Gardner, dans *The Mind's New Science* (1985), a raconté cette histoire en deux étages : une préhistoire philosophique, puis une naissance précise. Ce chapitre suit le même plan.",
        },
        {
          b: "retenir",
          t: [
            "Les sciences cognitives décrivent, expliquent et simulent les capacités de l'esprit (Andler).",
            "Les définir par extension (objets) ou par intension (options théoriques) a chacune ses limites : toute définition est déjà prise de position.",
            "Elles ne sont ni une science totale ni une simple description sans enjeu philosophique.",
            "Origine « moderne » : années 1940-1950 ; questions beaucoup plus anciennes.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "turing-cybernetique",
      titre: "Turing et la cybernétique",
      blocs: [
        {
          b: "p",
          t: "Deux filières convergent vers 1950 : celle des **logiciens-calculateurs** (Turing, von Neumann) et celle des **ingénieurs de la régulation** (Wiener, McCulloch). Elles donnent aux sciences cognitives leur concept central : l'esprit comme **traitement d'information**.",
        },
        {
          b: "histoire",
          titre: "Alan Turing (1912-1954)",
          t: "En 1936, dans « On Computable Numbers », Turing définit la machine universelle, premier modèle mathématique de l'ordinateur programmable (le calcul et la machine de Turing sont expliqués au chapitre « Cognitivisme, calcul et langage de la pensée »). La logique mathématique, alors à son apogée (Gödel, Church, Turing lui-même), fournit ainsi les concepts et les outils des nouveaux calculs ; le chapitre « Décidabilité et calculabilité » de la logique « Métathéorie » explique cette théorie. En 1950, dans l'article « Computing Machinery and Intelligence » (revue *Mind*), Turing reformule la question « une machine peut-elle penser ? » en un jeu d'imitation, le **test de Turing** : un interrogateur, qui converse par écrit avec un humain et avec une machine sans les voir, doit dire lequel est la machine ; si elle le trompe aussi souvent qu'un humain, Turing propose de la tenir pour pensante. C'est un critère de comportement ; la chambre chinoise lui oppose que le comportement ne suffit pas (voir « Cognitivisme, calcul et langage de la pensée »).",
        },
        {
          b: "def",
          titre: "cybernétique",
          t: [
            "La **cybernétique** (du grec *kybernétès*, pilote) est la discipline de la commande et de la régulation des systèmes, par rétroaction, chez les machines et les êtres vivants. Elle doit son nom à Norbert Wiener (*Cybernetics*, 1948).",
            "Elle naît pendant la Seconde Guerre mondiale de besoins militaires (radars, pointage de tir, mécanismes de commande réagissant à la température, à l'orientation, à la pression) : des mathématiciens et des électroniciens étudient la régulation, puis observent qu'elle ressemble à celle du corps humain. D'où l'idée d'une science commune de la **modélisation du traitement de l'information**, dont viendront la plupart des fondateurs de l'intelligence artificielle.",
          ],
        },
        {
          b: "p",
          t: "La **première cybernétique** (vers 1943-1953) a ses textes fondateurs : l'article de Rosenblueth, Wiener et Bigelow sur le comportement, le but et la téléologie (1943), et celui de Warren McCulloch et Walter Pitts, « A Logical Calculus of the Ideas Immanent in Nervous Activity » (1943), qui décrit le neurone comme un petit élément logique. Son projet est une **réduction matérialiste ou mécaniste** du mental au physique : expliquer le but, la mémoire, la pensée par des mécanismes. Elle se développe, de 1946 à 1953, dans une dizaine de réunions interdisciplinaires, les **conférences Macy**, qui rassemblent mathématiciens, psychologues, physiologistes, sociologues, linguistes, anthropologues. Autres rencontres marquantes : un colloque new-yorkais sur les « mécanismes téléologiques » (1946) et le symposium Hixon de Pasadena (1948). McCulloch dirige ensuite un laboratoire au MIT, jusqu'à sa mort en 1969.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Von Neumann et les automates", t: "John von Neumann influence à la fois l'architecture des ordinateurs (programme enregistré en mémoire) et les théories de la nature des processus mentaux, par sa théorie des automates : comparer le cerveau et la machine, dans les deux sens." },
            { titre: "Du calcul aux symboles", t: "Dans les années 1950, on découvre que l'ordinateur peut manipuler des **symboles** et pas seulement des nombres : des mots, des formules, des positions d'échecs. C'est la prémisse de l'hypothèse du système de symboles physiques (Newell et Simon, 1976)." },
            { titre: "L'information", t: "La théorie de l'information de Shannon (1948) donne une mesure de l'information indépendante de son sens, et permet de parler de transmission et de traitement dans les cellules nerveuses comme dans les circuits." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que ce chapitre ne refait pas",
          t: "La suite de l'histoire de la cybernétique (la seconde cybernétique, l'auto-organisation, le « cerveau-ordinateur », la critique de la notion d'information) est traitée dans le chapitre « Neurosciences cognitives et alternatives au cognitivisme ». Le projet de rendre l'esprit mécaniquement explicable (la « mécanisation de l'esprit » de Jean-Pierre Dupuy) et sa critique sont évoqués dans « Conscience, qualia et phénoménologie » ; ici, on s'en tient à la généalogie.",
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "naissance-1956",
      titre: "1956 et l'institutionnalisation",
      blocs: [
        {
          b: "histoire",
          titre: "1956, année symbolique",
          t: "Deux rencontres. En septembre, le **symposium sur la théorie de l'information** du MIT réunit des psychologues et des linguistes qui veulent simuler les processus cognitifs sur ordinateur (on y entend notamment Newell et Simon sur leur programme démonstrateur de théorèmes, Chomsky sur les modèles de description du langage, George Miller sur les limites de la mémoire immédiate). Pendant l'été, au **collège de Dartmouth** (New Hampshire), John McCarthy, Marvin Minsky, Nathaniel Rochester et Claude Shannon, qui avaient proposé la réunion en 1955, adoptent l'expression **intelligence artificielle**. On retient donc 1956 comme date de naissance officielle de l'IA, et comme repère de la naissance des sciences cognitives.",
        },
        {
          b: "piege",
          titre: "Deux événements, pas un",
          t: "Le symposium du MIT et la rencontre de Dartmouth sont deux réunions distinctes, aux publics différents (psychologues et linguistes d'un côté, fondateurs de l'IA de l'autre). Le manuel de Vignaux écrit « Darmouth » : c'est Dartmouth.",
        },
        {
          b: "p",
          t: "Les années suivantes installent le courant dans les universités.",
        },
        {
          b: "liste",
          items: [
            "**1960** : Jerome Bruner et George Miller fondent à Harvard le *Center for Cognitive Studies*. La même année, Miller, Galanter et Pribram publient *Plans and the Structure of Behavior*, qui met en cause le béhaviorisme classique au profit d'une approche cybernétique : le comportement s'explique par des plans et des boucles de rétroaction.",
            "**1967** : Ulric Neisser publie *Cognitive Psychology* et plaide pour une psychologie cognitive qui se distingue de cette approche cybernétique.",
            "**Newell et Simon**, eux, défendent l'ordinateur comme **modèle du fonctionnement de l'esprit** : leurs programmes (Logic Theorist, General Problem Solver) ne sont pas seulement des outils, ce sont des théories de la résolution de problèmes, mises à l'épreuve sur machine.",
            "**Années 1970** : un réseau international de chercheurs s'organise (revues, sociétés, colloques).",
            "**Années 1980** : l'IA perd son rôle de référence dominante, au profit des neurosciences, de la philosophie, de la sémantique cognitive et de l'anthropologie.",
          ],
          num: true,
        },
        {
          b: "p",
          t: "Vignaux parle d'une **révolution** au sens copernicien : un changement de paradigme, qui fait passer le centre de gravité de la psychologie du comportement vers les processus internes. Le contexte intellectuel est celui qu'a décrit le chapitre « Qu'est-ce que la philosophie de l'esprit ? » (béhaviorisme, puis révolution cognitive, puis sciences cognitives), auquel on renvoie plutôt que de le redire.",
        },
        {
          b: "def",
          titre: "facteurs d'essor",
          t: "Les idées ne suffisent pas à expliquer le décollage ; Vignaux cite quatre apports techniques : la **neurochimie** (neurotransmetteurs, hormones), la **neurophysiologie** (enregistrement de neurones isolés), la **neuroanatomie et l'imagerie cérébrale**, et l'**informatique, les mathématiques et la physique** (langages de haut niveau, modélisation). Ces développements remettent aussi en cause les architectures d'ordinateurs : l'ordinateur séquentiel de von Neumann n'est peut-être pas le bon modèle du cerveau.",
        },
        {
          b: "rem",
          titre: "Une opposition annoncée",
          t: "Vignaux annonce que le débat central opposera le **cognitivisme** (cognition comme calcul sur symboles) et le **connexionnisme** (cognition comme activité de réseaux de neurones formels), et que la « croyance » joue un rôle dans ces affrontements philosophiques : on prend parti avant d'avoir tout prouvé. Cette opposition est exposée dans « Cognitivisme, calcul et langage de la pensée » ; on n'en dit pas plus ici.",
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "disciplines",
      titre: "Les disciplines et leurs hypothèses",
      blocs: [
        {
          b: "def",
          titre: "les disciplines du noyau",
          t: [
            "Cinq disciplines forment le noyau des sciences cognitives : les **neurosciences**, l'**intelligence artificielle**, la **philosophie**, la **psychologie** et la **linguistique**.",
            "Leur ciment est le **rapport esprit-cerveau** (*mind/brain*) et sa modélisation, avec l'analyse des fonctionnements et des conduites qui en dérivent, y compris les langages et les cultures.",
          ],
        },
        {
          b: "rem",
          titre: "Le paradoxe de l'anthropologie",
          t: "Daniel Andler relève un paradoxe : l'**anthropologie**, science des spécificités humaines universelles à travers leurs variations, a été impliquée dès l'origine, puis reléguée au second plan. La **psychologie sociale** peut faire passerelle entre l'individuel et le collectif ; la **linguistique** doit intégrer le rapport du langage au sens et à ses expressions culturelles, ce que ne font pas les modèles purement formels.",
        },
        {
          b: "h",
          t: "Le classement tripartite d'Imbert (1987)",
        },
        {
          b: "p",
          t: "Pour ranger les recherches sur la cognition, Michel Imbert propose trois directions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Aptitudes cognitives", t: "Les capacités étudiées : raisonnement, langage, perception, action. C'est la liste d'objets (la définition par extension)." },
            { titre: "2. Réalisations matérielles", t: "Les mécanismes physiques qui les supportent : neurophysiologie, électronique (le cerveau, la machine)." },
            { titre: "3. Caractérisation fonctionnelle", t: "Les processus décomposés en opérations élémentaires et modélisables. On y distingue l'étude de l'**état initial** (maturation nerveuse, capacités de départ) et celle de l'**état final** après apprentissage." },
          ],
        },
        {
          b: "p",
          t: "On étudie de plus en plus chaque fonction à des niveaux **relativement indépendants**. La difficulté est de relier l'état initial à l'état final : on sait mal décrire comment l'apprentissage transforme l'un en l'autre, y compris en apprentissage automatique (*machine learning*).",
        },
        {
          b: "piege",
          titre: "Un classement instable",
          t: "La psychologie générale et sociale (mémoire, attention, représentations sociales) et les travaux connexionnistes trouvent mal leur place dans cette grille. La preuve que la taxinomie n'est pas stable : le classement reflète lui-même les débats d'écoles. Pour l'attention, la mémoire et l'apprentissage, voir « Attention, mémoire, apprentissage et états de conscience ».",
        },
        { b: "h", t: "Les trois hypothèses d'Andler et les choix de méthode" },
        {
          b: "p",
          t: "Pour dire ce qui unit ces disciplines au-delà d'une liste, Andler dégage trois hypothèses, que Vignaux reprend. Elles sont des thèses philosophiques, non des résultats de laboratoire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hypothèse 1 : un niveau représentationnel", t: "L'explication physicaliste (bio-chimico-physique) est insuffisante. Un état d'un système physique est un **état cognitif** en tant qu'il **représente de l'information** : il faut donc un niveau d'explication propre, celui des représentations." },
            { titre: "Hypothèse 2 : le computationnalisme", t: "Les transitions entre états cognitifs ne sont pas seulement physiques : ce sont des **calculs sur des représentations**. C'est la machine de Turing prise comme modèle de l'esprit (voir « Cognitivisme, calcul et langage de la pensée »)." },
            { titre: "Hypothèse 3 : autonomie du processus interne", t: "Tout phénomène cognitif relie un stimulus à une réponse, mais l'essentiel se joue **dans l'intervalle** : les processus internes sont autonomes par rapport aux effets observés. C'est la rupture avec le béhaviorisme, qui n'étudie que l'entrée et la sortie." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que la première hypothèse n'établit pas",
          t: "Dire qu'une description physico-chimique ne suffit pas à rendre compte d'un état cognitif n'est pas dire que l'esprit est une substance immatérielle. Andler et les fonctionnalistes veulent un niveau d'explication **fonctionnel** (ce que l'état représente, ce qu'il fait), parfaitement compatible avec un physicalisme (voir « Identité, fonctionnalisme et causalité mentale »). L'argument ne démontre donc pas à lui seul l'existence d'une âme au sens où l'entendent Rāzī et les théologiens (voir « Âme, corps et dualisme » et « Âme et volonté dans la tradition islamique ») ; en revanche, il donne raison à qui refuse de réduire le mental à une description de molécules, ce qui laisse la question ouverte plutôt que de la clore dans un sens matérialiste.",
        },
        {
          b: "def",
          titre: "les trois choix méthodologiques",
          t: [
            "**Phénomène par phénomène** : on repère, décrit et simule les phénomènes cognitifs un à un (la reconnaissance d'un mot, la résolution d'un problème d'échecs…) plutôt que de viser une théorie générale d'emblée.",
            "**Interdisciplinarité et concepts transversaux** : les sciences cognitives sont nécessairement interdisciplinaires, avec des concepts partagés (représentation, calcul, information), comme étapes vers une future « science de la cognition ».",
            "**Mise entre parenthèses initiale** des facteurs sociaux, affectifs, historiques et culturels, qu'on ignore provisoirement pour isoler le fonctionnement cognitif. Vignaux souligne que ce choix a des conséquences épistémologiques lourdes : un sujet cognitif sans corps, sans émotion et sans histoire est une abstraction, dont les résultats ne se transposent pas sans précaution à des êtres réels.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Cinq disciplines noyau, unies par le rapport esprit-cerveau ; l'anthropologie y est paradoxalement reléguée.",
            "Imbert : aptitudes, réalisations matérielles, caractérisation fonctionnelle ; la grille est instable.",
            "Andler : niveau représentationnel, calcul sur représentations, autonomie des processus internes.",
            "Les mises entre parenthèses de la méthode (social, affectif, culturel) ont un coût épistémologique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "automates",
      titre: "Automates : un rêve ancien",
      blocs: [
        {
          b: "p",
          t: "Imiter la vie et la pensée par un artifice est un thème bien plus ancien que l'informatique. Vignaux y voit la généalogie, légendaire puis philosophique, de la machine intelligente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Antiquité et légende", t: "Dans l'*Iliade* (chant XVIII), les trépieds à roulettes d'Héphaïstos vont d'eux-mêmes à l'assemblée des dieux. Le **Golem** de la tradition juive est un être d'argile animé par un mot inscrit : le récit se transmet, dans ses versions médiévales, comme une mise en garde sur l'orgueil du créateur. (Le manuel écrit « bois et argile » : la tradition parle d'argile.)" },
            { titre: "Mécanique islamique", t: "Les frères Banū Mūsā (IXe siècle, Bagdad) décrivent des dispositifs automatiques dans leur *Livre des procédés ingénieux* ; al-Jazarī (début du XIIIe siècle) en donne une somme dans son *Livre de la connaissance des procédés mécaniques ingénieux*. L'automate relève de l'art de l'ingénieur (ḥiyal), pas de la prétention à créer une âme." },
            { titre: "XVIe-XVIIe siècles", t: "Les automates d'horlogerie fleurissent. Descartes en tire l'**animal-machine** : les bêtes sont des mécanismes, ce qui laisse espérer de simuler mécaniquement certaines activités humaines (voir « Âme, corps et dualisme » pour cette doctrine)." },
            { titre: "Siècle des Lumières", t: "Jacques de Vaucanson présente un flûteur (1738), puis un canard qui digère (1739) ; La Mettrie publie *L'Homme-machine* (1747) et efface la distinction entre l'homme et la machine ; le « Turc » joueur d'échecs de Wolfgang von Kempelen (1769-1770) est une **supercherie** : un joueur humain était caché dans le meuble." },
          ],
        },
        {
          b: "rem",
          titre: "Le point de vue de la théologie islamique",
          t: "Pour Rāzī et les falāsifa, l'homme véritable n'est pas son corps : il est l'âme rationnelle (*nafs nāṭiqa*), que le mécanisme des organes ne produit pas. Un automate, si perfectionné qu'il soit, est dans cette optique un artefact sans âme rationnelle ; la question moderne est de savoir si le calcul suffit à fonder ce qu'on y attache. Les arguments pour et contre sont aux chapitres « Âme et volonté dans la tradition islamique » et « Cognitivisme, calcul et langage de la pensée ».",
        },
        {
          b: "h",
          t: "Jeux d'échecs, animaux artificiels, robots",
        },
        {
          b: "liste",
          items: [
            "**Échecs.** Leonardo Torres Quevedo construit en 1912 un automate qui joue des finales (roi et tour contre roi) ; Konrad Zuse écrit en 1945 un premier langage destiné aussi aux échecs ; Claude Shannon décrit en 1949-1950 comment programmer une machine à jouer ; Turing, en 1950, fait exécuter à la main un programme d'échecs, faute d'ordinateur assez puissant.",
            "**Animaux artificiels.** Le chien *Philidog* (1929), phototrope, suit la lumière ; les « tortues » de Grey Walter (fin des années 1940) explorent un environnement et reviennent se recharger ; le renard électronique d'Albert Ducrocq (vers 1950) en est un cousin français. Ce sont les premiers robots **autonomes**.",
            "**Turing, vers 1947.** Dans un rapport à son laboratoire (mal reçu à l'époque), il envisage une créature intelligente non humaine et définit les champs d'application de l'IA : jeux, résolution de problèmes, démonstration de théorèmes, traduction.",
            "**Le mot « robot »** vient du tchèque *robota*, travail forcé ; il est popularisé par la pièce *R.U.R.* de Karel Čapek (1920). La science-fiction, d'Isaac Asimov à ses héritiers, mêle le rêve d'un serviteur parfait et l'angoisse de l'asservissement à la machine.",
          ],
        },
        {
          b: "h",
          t: "Ce que le vivant et la psychologie apportent",
        },
        {
          b: "def",
          titre: "perceptron",
          t: [
            "Le **perceptron** de Frank Rosenblatt (1958) est un dispositif électrique qui modélise grossièrement la cellule nerveuse : des éléments câblés entre eux, en trois couches, de **réception** (à la manière de cellules photoélectriques), d'**association** et de **réponse**.",
            "Il apprend à classer des formes en ajustant ses connexions. Ses limites (il traite mal les images de façon globale ; Marvin Minsky et Seymour Papert en démontrent des limites théoriques en 1969) font abandonner la piste pour un temps ; elle est relancée dans les années 1980 par les réseaux multicouches, les ancêtres directs des réseaux de neurones actuels (voir « Cognitivisme, calcul et langage de la pensée » pour le connexionnisme).",
          ],
        },
        {
          b: "p",
          t: "Deux psychologues préfigurent la méthode. Alfred Binet, qui étudie les calculateurs prodiges comme Inaudi (*Psychologie des grands calculateurs et joueurs d'échecs*, 1894), constate que leur force tient à des **astuces de mémoire** (mémoire auditive ou visuelle) et à des résultats partiels déjà connus, non à un don mystérieux. Adriaan de Groot, étudiant dès les années 1930-1940 les stratégies et les mouvements des yeux de joueurs d'échecs, montre que la force d'un maître tient à la **sélection de quelques coups essentiels**, non à la longueur des séquences explorées. Il influence les programmes d'échecs et de résolution de problèmes, qui introduiront des **heuristiques**. On retrouvera ce thème de la mémoire experte dans « Attention, mémoire, apprentissage et états de conscience ».",
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "essor-ia",
      titre: "Essor, limites et leçons de l'intelligence artificielle",
      blocs: [
        {
          b: "p",
          t: "Dans les années 1950, l'optimisme est total. L'IA va vite, et la déconvenue est instructive : elle révèle ce que penser exige.",
        },
        {
          b: "histoire",
          titre: "Un pari perdu",
          t: "En 1958, Herbert Simon et Allen Newell prédisent qu'en dix ans un programme sera champion du monde d'échecs et démontrera un théorème mathématique important. La prédiction ne s'est pas réalisée : un programme ne bat le champion du monde, Garry Kasparov, qu'en 1997 (Deep Blue, d'IBM). Entre-temps, John McCarthy a conçu le langage **Lisp** (fin des années 1950, article de 1960), qui devient l'outil des chercheurs en IA, parce qu'il manipule aisément des listes de symboles.",
        },
        {
          b: "def",
          titre: "explosion combinatoire",
          t: [
            "L'**explosion combinatoire** est la croissance exponentielle du nombre de possibilités à explorer quand on regarde plus loin devant soi. Aux échecs, on a une quarantaine de coups possibles en milieu de partie.",
            "À la profondeur 1, il y a environ 40 positions ; à la profondeur n, environ 40 à la puissance n. Prévoir « un coup, la réponse, le coup suivant » (trois demi-coups) fait déjà 64 000 positions ; passer de trois à quatre demi-coups multiplie le travail par 40, de trois à cinq par 1 600.",
          ],
        },
        {
          b: "ex",
          titre: "Deux manières de s'en sortir",
          t: "Face à cette explosion, on peut chercher à calculer plus vite (la **force brute**) ou calculer moins en choisissant mieux les coups à explorer, comme le fait un maître : c'est l'heuristique. De Groot avait vu que le maître ne parcourt pas tout, il sélectionne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Approche combinatoire", t: "Depuis 1965 environ : faire explorer à la machine une immense quantité de positions. Elle a un grand succès dans les années 1970 ; le programme d'échecs de Richard Greenblatt (1967) bat un joueur de bon niveau, et même, dit-on, le philosophe Hubert Dreyfus, qui avait annoncé qu'aucune machine ne jouerait bien. Elle atteint ses limites quand l'espace de recherche est trop grand." },
            { titre: "Approche cognitive", t: "Se rapprocher des capacités humaines, avec des contributions interdisciplinaires (psychologie, linguistique, neurosciences) : comprendre *comment* l'humain évite la combinatoire. C'est celle qui rattache l'IA aux sciences cognitives." },
          ],
        },
        {
          b: "histoire",
          titre: "La traduction automatique : un échec fécond",
          t: "Les premiers programmes de traduction automatique (russe vers anglais, avec un dictionnaire et une grammaire rudimentaire) datent de 1954 (expérience Georgetown-IBM) : le manuel les place en 1956. Ils échouent, parce que le sens d'un mot dépend du contexte et du savoir sur le monde, non de simples équivalences. Deux leçons en sont tirées : des **programmes généraux**, dont les connaissances sont indépendantes du programme, et l'importance de l'**apprentissage**. Pour le langage et la cognition, voir « Langage, pensée, cognition et traduction » du domaine « Philosophie du langage ».",
        },
        {
          b: "def",
          titre: "base de connaissances",
          t: [
            "À partir de la fin des années 1960, on comprend que ce qui manque est moins la rapidité que le **savoir** : la quantité de connaissances à gérer défie la combinatoire. D'où la notion de **base de connaissances**.",
            "**Dendral** (Stanford, Feigenbaum, Buchanan, Lederberg), qui identifie des molécules à partir de leur spectre de masse, est l'ancêtre des systèmes experts. Le milieu des années 1970 voit naître **Mycin** (voir plus bas). Un congrès international d'IA se tient en 1969 et la revue *Artificial Intelligence* est fondée en 1970 : la discipline s'institutionnalise.",
          ],
        },
        {
          b: "def",
          titre: "connaissances procédurales, connaissances déclaratives",
          t: [
            "Une connaissance est **procédurale** quand elle est mêlée aux instructions qui la mettent en œuvre : « multiplier le débit par 2 puis comparer au seuil ».",
            "Elle est **déclarative** quand elle est stockée sans mode d'emploi : « si la pression et le débit sont normaux, alors la pompe est en bon état ». Le même énoncé peut servir à plusieurs usages (diagnostiquer, expliquer, prévoir), et on le modifie sans toucher au reste.",
            "L'avantage de la forme déclarative : on **sépare la base de connaissances du moteur d'inférences**, et le moteur peut expliquer son raisonnement. L'exigence : un moteur de grande qualité, puisque c'est lui qui décide quoi faire de chaque règle.",
          ],
        },
        {
          b: "p",
          t: "Vignaux dresse la liste des champs de l'IA de son temps : systèmes experts, simulation du raisonnement, traitement du langage, reconnaissance de la parole, représentation des connaissances, robotique. Il en dégage deux questions restées ouvertes :",
        },
        {
          b: "liste",
          items: [
            "les **métaconnaissances** : comment la machine choisit-elle quelle connaissance employer, et quand ?",
            "l'**apprentissage** : comment acquiert-elle seule de nouvelles connaissances et les relie-t-elle aux précédentes ?",
          ],
        },
        {
          b: "retenir",
          t: [
            "Le pari de 1958 (champion d'échecs en dix ans) a échoué : explosion combinatoire.",
            "Deux approches : combinatoire (force brute) et cognitive (modèles des capacités humaines).",
            "Ce qui manque est le savoir : naissance de la base de connaissances, avec Dendral.",
            "Procédural (savoir mêlé aux instructions) contre déclaratif (savoir séparé du moteur).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "systemes-experts",
      titre: "Systèmes experts",
      blocs: [
        {
          b: "def",
          titre: "système expert",
          t: [
            "Un **système expert** est un programme qui simule le raisonnement d'un expert dans un domaine limité (diagnostic médical, panne, prospection géologique). Il **imite la démarche** qu'adopterait un expert face à un problème donné ; il ne raisonne pas « comme » l'humain.",
            "Sa vertu philosophique est de poser la question de la nature du raisonnement humain : pour le simuler, il faut d'abord l'analyser.",
          ],
        },
        {
          b: "p",
          t: "La démarche est celle de l'**ingénierie de la connaissance** : on interroge l'expert, on analyse ses types de raisonnement (déduction, implication, intuition…), on les code logiquement et informatiquement, on les synthétise en machine, puis on retourne à l'entretien pour corriger.",
        },
        {
          b: "h",
          t: "Trois niveaux de connaissance",
        },
        {
          b: "cartes",
          items: [
            { titre: "Niveau structurant", t: "Il construit la « **certitude** » : les représentations formelles qui disent ce qui est acquis, probable ou douteux. Le degré de certitude varie selon le domaine (physique, médecine, géologie)." },
            { titre: "Niveau conceptuel", t: "Les concepts opératoires, les **descripteurs** élémentaires et les prédicats de l'expert. Deux temps : choisir le langage d'expression, puis l'adapter à la transcription des connaissances." },
            { titre: "Niveau cognitif", t: "L'ensemble des connaissances effectivement mobilisées. Il doit pouvoir s'exprimer dans le formalisme du premier niveau, au moyen des descripteurs du second : les trois niveaux sont emboîtés." },
          ],
        },
        {
          b: "def",
          titre: "heuristique",
          t: "Une **heuristique** (du grec *heuriskein*, trouver) est un savoir-faire guidant l'exploration : un savoir local ou composite, qui ne garantit pas la solution mais l'accélère. Les systèmes experts en introduisent ; les programmes classiques les ignorent. Elle ressemble à la manière dont chacun construit ses connaissances.",
        },
        {
          b: "h",
          t: "Architecture",
        },
        {
          b: "cartes",
          items: [
            { titre: "Base de connaissances", t: "Les règles de l'expert, de forme « si… alors… », stockées de façon déclarative." },
            { titre: "Base de faits", t: "La **mémoire de travail** : les données du problème en cours (le dossier du patient, les mesures)." },
            { titre: "Moteur d'inférences", t: "Il **sélectionne** les règles applicables, **valide** leurs conditions, **déclenche** celles qu'il retient. Il peut être général, mais il n'existe pas de « moteur de déduction généralisée » unique : la recherche sur les moteurs reste active." },
          ],
        },
        {
          b: "def",
          titre: "chaînage avant, chaînage arrière",
          t: [
            "En **chaînage avant**, on part des faits connus et on applique les règles pour en tirer des conséquences.",
            "En **chaînage arrière**, on part d'un but ou d'une hypothèse (« la panne vient du moteur ») et on remonte aux conditions qui l'établiraient, pour demander les informations manquantes : raisonner du but vers les faits.",
          ],
        },
        {
          b: "ex",
          titre: "Mycin",
          t: [
            "**Mycin** (Edward Shortliffe, Stanford ; sa thèse date de 1974) aide à choisir un antibiotique avant que le germe soit identifié. Il fonctionne par des règles à **coefficient de certitude** : par exemple, une règle du genre « si la coloration de Gram est positive et si la forme est celle d'une coque, alors le germe est probablement un streptocoque » porte un coefficient inférieur à 1 (le manuel donne 0,7).",
            "Le déroulement : sélectionner les règles applicables au dossier du patient (par exemple une méningite : maux de tête depuis dix jours, ponction lombaire, protéines, globules blancs), en tirer des hypothèses de diagnostic, **remonter** (chaînage arrière) aux conditions d'origine pour demander d'autres examens, évaluer la certitude de chaque diagnostic, puis prescrire. Il peut **expliquer** son raisonnement en citant les règles employées.",
            "Mycin n'a jamais servi en routine clinique ; son importance est de méthode.",
          ],
        },
        {
          b: "h",
          t: "Bâtir un système expert",
        },
        {
          b: "liste",
          items: [
            "**Dialogue avec l'expert** : détecter les nœuds de son raisonnement et les objets et concepts qu'il manipule, sans négliger les détails du langage (ambiguïtés, vocabulaire courant qui change de sens).",
            "**Formalisation** : organiser les raisonnements. C'est difficile, car le raisonnement naturel est global, se heurte à des contradictions et s'affine à mesure.",
            "**Mise au point** de la base de connaissances finale.",
          ],
          num: true,
        },
        {
          b: "rem",
          titre: "Les enjeux",
          t: "Vignaux distingue trois enjeux. **Industriel** : capitaliser un savoir-faire, éviter qu'une expertise ne disparaisse avec le départ de l'expert. **Technique** : donner aux profanes accès à l'expertise. **Théorique** : espoir de machines qui rendent explicites les processus par lesquels nous acquérons nos connaissances. Le rêve de machines **supérieures** à l'homme lui paraît peu fondé.",
        },
        {
          b: "piege",
          titre: "Pas de formalisme unique",
          t: "Un diagnostic de panne demande des lois physiques, des connaissances techniques et le retour d'expérience : aucun formalisme ne les couvre tous, et l'on n'a aucune certitude sur un système « multifonctionnel ». Intégrer plusieurs formalismes reste un problème ouvert.",
        },
        {
          b: "def",
          titre: "métaconnaissance",
          t: "Une **métaconnaissance** est une connaissance sur l'usage des connaissances : quand et comment appliquer telle règle, laquelle essayer d'abord. Le **métaraisonnement** raisonne sur le raisonnement. Jacques Pitrat, Robert Kowalski et Alan Bundy défendent des couches de métaconnaissances qui piloteraient les règles ordinaires.",
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "pensee-naturelle",
      titre: "Logique et pensée naturelle",
      blocs: [
        {
          b: "p",
          t: "Les systèmes experts rencontrent une difficulté qui dépasse la technique : la **pensée naturelle** ne ressemble pas à la déduction des manuels. Une déduction classique peut échouer là où un raisonnement approximatif est efficace. D'où l'intérêt pour le flou, le vague et l'incertain.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Flou et vague", t: "Des catégories graduelles (« grand », « chaud ») se traitent avec des degrés plutôt qu'avec le vrai et le faux : voir la logique « Logique floue », chapitres « Le vague et les degrés » et « Raisonnement approximatif et critiques »." },
            { titre: "Non-monotonie", t: "En logique classique, ajouter une prémisse ne retire jamais une conclusion (la **monotonie**). Dans la vie, une conclusion par défaut peut être retirée par un fait nouveau : « Titi est un oiseau, donc il vole », puis « Titi est un manchot » (le cas d'école de l'oiseau Tweety). Les logiques non monotones modélisent cette révision." },
            { titre: "Métaraisonnement", t: "Savoir quand appliquer quelle règle est une question de contrôle (voir la définition de la métaconnaissance au-dessus)." },
          ],
        },
        {
          b: "h",
          t: "Catégories, prototypes, objets",
        },
        {
          b: "piege",
          titre: "Deux sens du mot « prototype »",
          t: "En IA, un **prototype** est une **structure de représentation** (un *frame*, proposé par Marvin Minsky en 1974) : un modèle en partie fixe, en partie variable, avec ses attributs et ses procédures, représentant une classe d'objets (une « chambre d'hôtel », une « salle de classe »). En psychologie de la catégorisation (Eleanor Rosch, années 1970), le **prototype** est l'exemplaire **central** d'une catégorie (le moineau est plus typique de l'oiseau que l'autruche). Le premier est un schéma de données, le second un effet de typicité : ne les confonds pas.",
        },
        {
          b: "histoire",
          titre: "De l'objet-attribut-procédure à la programmation par objets",
          t: "L'idée d'un objet doté de ses attributs et de ses procédures est reprise par une famille de langages : la **programmation orientée objet**, dont Smalltalk (Alan Kay, chez Xerox) est l'exemple. Elle fait s'intriquer structures de données et procédures, ce que la séparation déclaratif-procédural cherchait à éviter : on voit que le débat de la représentation des connaissances traverse aussi le génie logiciel.",
        },
        {
          b: "h",
          t: "Qu'est-ce que connaître ?",
        },
        {
          b: "p",
          t: "Vignaux, à propos de la représentation des connaissances, pose une question de théorie de la connaissance : **qu'est-ce que connaître ?** Savoir répondre à une liste de questions n'est pas connaître : connaître suppose l'**usage à bon escient** des informations possédées. La distinction rappelle celle du savoir-faire et du savoir-que (Ryle : voir « Qu'est-ce que la philosophie de l'esprit ? ») et prépare l'objection de la chambre chinoise de Searle (voir « Cognitivisme, calcul et langage de la pensée »), qui vaut contre l'idée qu'une machine qui répond correctement comprend. Pour la théorie générale de la connaissance (savoir, croyance, vérité), voir le domaine « Théorie de la connaissance ».",
        },
        {
          b: "p",
          t: "Les représentations dépendent de la **situation**, du **domaine**, de la **personne visée**, des notions et du langage employés. Aucune n'est neutre. Les classifications, elles, aident à « ranger nos idées » : utiles, elles ne sont pas la réalité qu'elles ordonnent.",
        },
        {
          b: "retenir",
          t: [
            "Raisonnement naturel : approximatif, révisable, global ; la déduction classique ne suffit pas à le décrire.",
            "Monotonie (une conclusion ne se perd pas) contre non-monotonie (une conclusion par défaut se retire).",
            "Prototype : *frame* en IA, exemplaire central en psychologie de la catégorisation.",
            "Connaître suppose l'usage à bon escient des informations, pas la seule capacité à répondre.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["definition"], type: "qcm",
      question: "Selon la définition d'Andler reprise par Vignaux, que font les sciences cognitives des capacités de l'esprit humain ?",
      options: [
        o("Elles les décrivent, les expliquent et au besoin les simulent.", "C'est la définition : décrire, expliquer et, le cas échéant, simuler le langage, le raisonnement, la perception, etc.", true),
        o("Elles les mesurent uniquement par des tests.", "Les tests sont un outil de la psychologie, non la définition du domaine."),
        o("Elles les réduisent à la chimie du cerveau.", "L'hypothèse 1 d'Andler dit au contraire que l'explication chimique seule est insuffisante."),
        o("Elles les remplacent par des machines.", "On simule les capacités pour les comprendre, on ne vise pas à supprimer l'esprit."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["turing-cybernetique"], type: "vraifaux",
      affirmation: "L'article « Computing Machinery and Intelligence » (1950) est celui où Turing pose la question de l'intelligence des machines et propose le jeu d'imitation.",
      juste: true,
      pourquoi: "L'article de la revue *Mind* (1950) est celui du test de Turing. Le modèle de la machine universelle date, lui, de 1936.",
    },
    {
      id: "e3", niveau: 1, notions: ["institutionnalisation"], type: "nombre",
      question: "En quelle année la rencontre de Dartmouth adopte-t-elle l'expression « intelligence artificielle » ?",
      reponse: 1956,
      pourquoi: "La rencontre de Dartmouth a lieu pendant l'été 1956, la même année que le symposium sur la théorie de l'information du MIT.",
    },
    {
      id: "e4", niveau: 1, notions: ["definition"], type: "vraifaux",
      affirmation: "Les sciences cognitives sont une science totale qui absorbe toutes les autres sciences de l'homme.",
      juste: false,
      pourquoi: "Vignaux met précisément en garde contre cette lecture, qui fait de la définition un impérialisme ; les sciences cognitives forment un ensemble de disciplines délimité.",
    },
    {
      id: "e5", niveau: 1, notions: ["disciplines"], type: "qcm",
      question: "Laquelle de ces disciplines n'appartient pas au noyau des sciences cognitives selon Vignaux ?",
      options: [
        o("La géologie.", "Elle n'est pas dans le noyau ; elle peut seulement être un domaine d'application des systèmes experts.", true),
        o("La linguistique.", "Elle est l'une des cinq disciplines du noyau."),
        o("Les neurosciences.", "Elles sont l'une des cinq disciplines du noyau."),
        o("La philosophie.", "Elle est l'une des cinq disciplines du noyau."),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["essor-ia"], type: "nombre",
      question: "Aux échecs, avec 40 coups possibles à chaque tour, combien de positions y a-t-il à la profondeur 3 (40 à la puissance 3) ?",
      reponse: 64000,
      pourquoi: "40 × 40 × 40 = 64 000.",
    },
    {
      id: "e7", niveau: 2, notions: ["turing-cybernetique"], type: "qcm",
      question: "Que sont les conférences Macy (1946-1953) ?",
      options: [
        o("Des sessions interdisciplinaires de la première cybernétique.", "Elles réunissent mathématiciens, psychologues, physiologistes, linguistes, anthropologues, sociologues.", true),
        o("Le congrès où est né le terme « intelligence artificielle ».", "C'est Dartmouth (1956), et non les conférences Macy."),
        o("Un colloque de neurochimie.", "Elles sont interdisciplinaires et visent la régulation et l'information, pas la seule neurochimie."),
        o("Les cours donnés par Turing à Manchester.", "Elles n'ont aucun rapport avec les cours de Turing."),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["definition"], type: "vraifaux",
      affirmation: "Définir les sciences cognitives par leurs options théoriques peut conduire à une définition réductrice.",
      juste: true,
      pourquoi: "Une définition par intension peut exclure d'avance les approches rivales et identifier le domaine à une école ; la définition par extension a l'inconvénient inverse (une simple liste).",
    },
    {
      id: "e9", niveau: 2, notions: ["automates"], type: "qcm",
      question: "Que fut le « Turc » joueur d'échecs de Kempelen (1769-1770) ?",
      options: [
        o("Une supercherie : un joueur humain y était caché.", "L'automate n'en était pas un, un joueur dissimulé conduisait les mouvements.", true),
        o("Le premier programme d'échecs sur ordinateur.", "Il date de l'époque du siècle des Lumières, bien avant tout ordinateur."),
        o("Un automate de Vaucanson.", "Il est dû à Wolfgang von Kempelen."),
        o("Un automate de la tradition islamique.", "C'est une œuvre européenne du XVIIIe siècle."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["systemes-experts"], type: "qcm",
      question: "Dans un système expert, où sont stockées les données du problème en cours ?",
      options: [
        o("Dans la base de connaissances.", "Elle contient les règles de l'expert, non les données du cas."),
        o("Dans la base de faits.", "La base de faits est la mémoire de travail : elle reçoit les données du problème en cours.", true),
        o("Dans le moteur d'inférences.", "Il traite les règles et les faits, il ne les stocke pas."),
        o("Dans les métaconnaissances.", "Elles pilotent l'usage des règles, elles ne conservent pas les données du cas."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["connaissances", "systemes-experts"], type: "vraifaux",
      affirmation: "Si les connaissances d'un système expert sont déclaratives, on peut les modifier sans toucher au moteur d'inférences.",
      juste: true,
      pourquoi: "Séparer base de connaissances et moteur est précisément l'avantage de la forme déclarative.",
    },
    {
      id: "e12", niveau: 2, notions: ["automates"], type: "qcm",
      question: "D'où vient le mot « robot » ?",
      options: [
        o("Du latin *robur*, la force.", "L'étymologie est tchèque, non latine."),
        o("Du tchèque *robota*, travail forcé, popularisé par Karel Čapek.", "La pièce *R.U.R.* (1920) a lancé le mot.", true),
        o("De l'anglais *rob*, voler.", "Le mot n'a rien à voir avec l'anglais *rob*."),
        o("Du grec *kybernétès*, pilote.", "C'est l'étymologie de « cybernétique »."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["institutionnalisation", "hypotheses"], type: "qcm",
      question: "Qu'opposent Miller, Galanter et Pribram (*Plans and the Structure of Behavior*, 1960) au béhaviorisme classique ?",
      options: [
        o("Une approche cybernétique : plans et boucles de rétroaction.", "Le comportement s'explique par des plans, non par de seuls couples stimulus-réponse.", true),
        o("Une approche purement physiologique.", "Le livre n'est pas un traité de physiologie."),
        o("La psychanalyse.", "Elle n'est pas leur référence."),
        o("Le dualisme cartésien.", "Ils ne défendent pas une substance pensante."),
      ],
    },
    {
      id: "e14", niveau: 3, notions: ["connaissances"], type: "qcm",
      question: "Laquelle de ces connaissances est procédurale ?",
      options: [
        o("« Si la pression et le débit sont normaux, la pompe est en bon état. »", "C'est une règle déclarative, stockée sans mode d'emploi."),
        o("« Multiplier le débit par 2, puis le comparer au seuil. »", "C'est une instruction : le savoir est mêlé à son mode d'emploi, donc procédural.", true),
        o("« Une pompe est un appareil qui déplace un liquide. »", "C'est un énoncé déclaratif, une définition."),
        o("« Mycin est un système expert médical. »", "C'est un fait déclaratif."),
      ],
    },
    {
      id: "e15", niveau: 3, notions: ["disciplines"], type: "qcm",
      question: "Dans le classement d'Imbert (1987), à quelle direction appartient l'étude neurophysiologique d'une fonction ?",
      options: [
        o("Aux aptitudes cognitives.", "Elles concernent les capacités (raisonnement, langage, perception, action)."),
        o("Aux réalisations matérielles des mécanismes.", "La neurophysiologie et l'électronique étudient le support matériel.", true),
        o("À la caractérisation fonctionnelle.", "Elle décompose les processus en opérations élémentaires modélisables."),
        o("À aucune des trois.", "Le classement la prévoit explicitement."),
      ],
    },
    {
      id: "e16", niveau: 3, notions: ["hypotheses"], type: "qcm",
      question: "Que dit l'hypothèse 2 d'Andler (le computationnalisme) ?",
      options: [
        o("Les transitions entre états cognitifs sont des calculs sur des représentations.", "C'est la formulation de l'hypothèse.", true),
        o("L'explication physique suffit à tout expliquer.", "C'est la thèse que l'hypothèse 1 conteste."),
        o("L'esprit est séparé du corps.", "Ce n'est pas un énoncé computationnaliste."),
        o("Seuls les stimuli et les réponses comptent.", "C'est le béhaviorisme, que l'hypothèse 3 dépasse."),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["institutionnalisation"], type: "vraifaux",
      affirmation: "Le symposium du MIT et la rencontre de Dartmouth de 1956 sont le même événement.",
      juste: false,
      pourquoi: "Ce sont deux réunions distinctes : le symposium sur la théorie de l'information (psychologues, linguistes) et l'atelier de Dartmouth (fondateurs de l'IA).",
    },
    {
      id: "e18", niveau: 3, notions: ["pensee-naturelle"], type: "qcm",
      question: "Lequel de ces raisonnements est non monotone ?",
      options: [
        o("« Les oiseaux volent en général ; Titi est un oiseau ; donc Titi vole. » Puis on apprend que Titi est un manchot, et on retire la conclusion.", "Une information nouvelle retire une conclusion précédente : c'est la non-monotonie.", true),
        o("« Tout homme est mortel ; Socrate est un homme ; donc Socrate est mortel. » On apprend que Socrate est grec : la conclusion reste.", "Ajouter une prémisse ne retire rien : raisonnement monotone."),
        o("Une démonstration d'un théorème de géométrie à laquelle on ajoute une hypothèse inutile.", "Une démonstration ne perd pas sa conclusion si on ajoute une hypothèse : monotone."),
        o("Un calcul de 40 puissance 3.", "Un calcul n'est pas un raisonnement qui révise sa conclusion."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["essor-ia"], type: "nombre",
      question: "Avec 40 coups possibles par tour, de combien de fois le travail est-il multiplié quand on passe de la profondeur 3 à la profondeur 5 ?",
      reponse: 1600,
      pourquoi: "Deux niveaux de plus multiplient par 40 × 40 = 1 600.",
    },
    {
      id: "e20", niveau: 3, notions: ["essor-ia", "systemes-experts"], type: "qcm",
      question: "Que montre Dendral (Stanford, spectrométrie de masse) ?",
      options: [
        o("Que la quantité de connaissances à gérer défie la combinatoire : naît la base de connaissances.", "C'est l'ancêtre des systèmes experts.", true),
        o("Que la force brute suffit pour tout résoudre.", "Dendral va au contraire dans le sens du savoir."),
        o("Que la traduction automatique est résolue.", "Dendral ne traite pas du langage."),
        o("Qu'un programme est champion du monde d'échecs.", "Cela n'a aucun rapport avec Dendral."),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["turing-cybernetique", "automates"], type: "qcm",
      question: "Qu'est-ce que Philidog (1929) ?",
      options: [
        o("Un dispositif phototrope qui suit la lumière, parmi les premiers animaux artificiels.", "Il appartient aux premiers modèles de robots autonomes, avec les tortues de Grey Walter.", true),
        o("Un programme d'échecs de Turing.", "Turing n'a rien à voir avec Philidog."),
        o("Un automate de Vaucanson.", "Il date du XXe siècle."),
        o("Un langage de programmation.", "C'est un dispositif électromécanique."),
      ],
    },
    {
      id: "e22", niveau: 4, notions: ["pensee-naturelle"], type: "qcm",
      question: "Que signifie « prototype » dans la théorie des frames (Minsky), par opposition à la psychologie de la catégorisation (Rosch) ?",
      options: [
        o("Une structure de représentation, partiellement fixe et variable, représentant la classe ; chez Rosch, l'exemplaire central de la catégorie.", "Les deux sens sont distincts : un schéma de données d'un côté, un effet de typicité de l'autre.", true),
        o("Dans les deux cas, l'exemplaire le plus typique.", "Ce n'est vrai que chez Rosch."),
        o("Dans les deux cas, un modèle de programme.", "Ce n'est vrai que de l'usage en IA."),
        o("Le premier exemplaire construit d'une machine.", "C'est le sens courant du mot en ingénierie, qui n'est pas en jeu ici."),
      ],
    },
    {
      id: "e23", niveau: 4, notions: ["systemes-experts"], type: "vraifaux",
      affirmation: "Un système expert raisonne exactement comme l'expert humain qu'il simule.",
      juste: false,
      pourquoi: "Il imite la démarche d'un expert sur un problème donné, mais ne raisonne pas « comme » lui : la simulation du résultat n'établit pas l'identité du processus.",
    },
    {
      id: "e24", niveau: 4, notions: ["systemes-experts"], type: "qcm",
      question: "Dans Mycin, que fait le chaînage arrière ?",
      options: [
        o("Il part des hypothèses de diagnostic et remonte aux conditions à vérifier, pour demander d'autres informations.", "C'est raisonner du but vers les faits.", true),
        o("Il part des faits et en tire toutes les conséquences, sans but.", "Cela décrit le chaînage avant."),
        o("Il revient sur les règles pour les effacer.", "Le chaînage n'efface rien."),
        o("Il traduit les règles en langage courant.", "Ce n'est pas son rôle."),
      ],
    },
    {
      id: "e25", niveau: 4, notions: ["hypotheses"], type: "vraifaux",
      affirmation: "Si l'explication physicaliste est insuffisante (hypothèse 1 d'Andler), alors l'esprit est une substance immatérielle.",
      juste: false,
      pourquoi: "L'hypothèse 1 réclame un niveau d'explication fonctionnel, compatible avec un physicalisme ; elle ne prouve pas à elle seule une substance immatérielle.",
    },
    {
      id: "e26", niveau: 4, notions: ["systemes-experts", "connaissances"], type: "qcm",
      question: "Quel est le rôle d'une métaconnaissance ?",
      options: [
        o("Dire quand et comment appliquer telle règle.", "Une métaconnaissance est une connaissance sur l'usage des connaissances.", true),
        o("Fournir les faits du cas courant.", "C'est la base de faits."),
        o("Stocker les règles de l'expert.", "C'est la base de connaissances."),
        o("Mesurer la vitesse de l'ordinateur.", "Aucun rapport avec la performance matérielle."),
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["automates", "disciplines"], type: "qcm",
      question: "Quelles sont les trois couches du perceptron de Rosenblatt (1958) ?",
      options: [
        o("Réception, association, réponse.", "Les cellules de réception captent, les cellules d'association combinent, les cellules de réponse décident.", true),
        o("Entrée, mémoire, sortie.", "Ce n'est pas la terminologie du perceptron."),
        o("Faits, règles, moteur.", "C'est l'architecture d'un système expert."),
        o("Niveaux structurant, conceptuel, cognitif.", "Ce sont les niveaux de connaissance des systèmes experts selon Vignaux."),
      ],
    },
    {
      id: "e28", niveau: 4, notions: ["hypotheses", "definition"], type: "vraifaux",
      affirmation: "Le choix méthodologique de mettre entre parenthèses le social, l'affectif, l'historique et le culturel est neutre et sans conséquence épistémologique.",
      juste: false,
      pourquoi: "Vignaux souligne qu'il a des conséquences épistémologiques lourdes : on étudie un sujet cognitif abstrait, dont les résultats ne se transposent pas sans précaution.",
    },
    {
      id: "e29", niveau: 5, notions: ["pensee-naturelle", "connaissances"], type: "qcm",
      question: "Pourquoi savoir répondre à une liste de questions ne suffit-il pas à connaître, selon l'argument qu'on peut tirer de Vignaux ?",
      options: [
        o("Parce que connaître suppose l'usage à bon escient des informations possédées.", "Répondre à une liste n'est pas employer ce qu'on sait à propos dans une situation nouvelle ; on rejoint l'objection de la chambre chinoise.", true),
        o("Parce que les listes de questions sont toujours incomplètes.", "Le problème n'est pas l'exhaustivité de la liste mais l'usage du savoir."),
        o("Parce que la connaissance est toujours innée.", "Ce n'est pas la thèse ; il s'agit de l'usage."),
        o("Parce que seules les machines connaissent.", "L'argument va dans l'autre sens : il interroge la compréhension des machines."),
      ],
    },
    {
      id: "e30", niveau: 5, notions: ["essor-ia"], type: "qcm",
      question: "Pourquoi l'approche combinatoire (force brute) se heurte-t-elle à une limite en IA ?",
      options: [
        o("Parce que le nombre de possibilités croît exponentiellement avec la profondeur, sans gain proportionnel.", "Chaque niveau multiplie le travail par le nombre de coups : la croissance est exponentielle.", true),
        o("Parce que les ordinateurs ne savent pas calculer.", "Ils calculent, mais pas assez vite pour explorer tout l'espace."),
        o("Parce que les échecs n'ont pas de règles.", "Les règles existent, justement."),
        o("Parce que le maître humain explore plus profond que la machine.", "De Groot montre qu'il sélectionne quelques coups, et n'explore pas plus profond."),
      ],
    },
    {
      id: "e31", niveau: 5, notions: ["turing-cybernetique", "hypotheses"], type: "qcm",
      question: "Pourquoi la machine universelle de Turing (1936) importe-t-elle aux sciences cognitives ?",
      options: [
        o("Elle fournit un modèle du calcul comme manipulation de symboles, que l'hypothèse computationnaliste applique à l'esprit.", "Le calcul sur des représentations (hypothèse 2 d'Andler) se formule dans ce cadre.", true),
        o("Elle prouve que les machines pensent.", "Turing pose la question en 1950 sans l'affirmer résolue."),
        o("Elle décrit le cerveau neurone par neurone.", "C'est un modèle abstrait de calcul, non une anatomie."),
        o("Elle date de la cybernétique de Wiener.", "Elle précède la cybernétique (1936 contre 1948)."),
      ],
    },
    {
      id: "e32", niveau: 5, notions: ["hypotheses", "institutionnalisation"], type: "qcm",
      question: "Comment l'hypothèse 3 d'Andler s'oppose-t-elle au béhaviorisme ?",
      options: [
        o("Elle admet la relation stimulus-réponse mais soutient que l'essentiel se joue dans les processus internes autonomes.", "Le béhaviorisme n'étudie que l'entrée et la sortie ; les sciences cognitives ouvrent la « boîte ».", true),
        o("Elle nie qu'il existe des stimuli.", "Elle ne le nie pas."),
        o("Elle réduit les processus internes aux réponses observées.", "C'est la thèse béhavioriste, que l'hypothèse rejette."),
        o("Elle soutient que l'esprit est immatériel.", "Ce n'est pas son contenu."),
      ],
    },
    {
      id: "e33", niveau: 5, notions: ["automates", "turing-cybernetique"], type: "vraifaux",
      affirmation: "La Mettrie (*L'Homme-machine*, 1747) prolonge l'animal-machine de Descartes en soutenant que l'homme lui-même est une machine.",
      juste: true,
      pourquoi: "Descartes limitait le mécanisme au corps et aux animaux, en réservant l'âme à l'homme ; La Mettrie efface la distinction entre l'homme et la machine.",
    },
  ],
};
