import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const introductionNature: Chapitre = {
  id: "introduction-nature",
  titre: "La philosophie de la nature : questions, histoire, courants",
  resume:
    "Présente le domaine : de l'enquête présocratique sur la physis (Thalès, Empédocle, Parménide) à la renaissance contemporaine de la philosophie de la Nature (Jonas, Husserl), et ses rapports avec la physique moderne (relativité, quantique, complexité, Einstein, Mach).",
  notions: [
    { id: "objet", nom: "L'objet de la philosophie de la nature et ses frontières" },
    { id: "presocratiques", nom: "Les présocratiques : phusis, archè, enquête sur la Nature" },
    { id: "parmenide", nom: "Parménide selon Sachot : forces contraires, mixte, daimôn, Éros, absurde et mal" },
    { id: "natura", nom: "Nature naturante et nature naturée ; Deus sive Natura" },
    { id: "surnaturel", nom: "Surnaturel, préternaturel, transnaturel ; miracle" },
    { id: "cosmos", nom: "Univers, cosmos, monde, chaos" },
    { id: "progres", nom: "Progrès et histoire : apprentissage, contingence, progrès fort et faible" },
    { id: "finalite-histoire", nom: "La finalité en histoire des sciences et dans la vie (Barreau, Husserl, Jonas)" },
    { id: "physique", nom: "Matière, quantique et problème de la mesure : le cadre de la physique actuelle" },
    { id: "espace-temps", nom: "Espace, temps, principe de Mach, flèche du temps et voyage dans le temps" },
    { id: "echelles", nom: "L'argument des deux échelles (Hamburger) et sa réfutation" },
    { id: "information", nom: "Entropie, information et organisation du vivant" },
    { id: "emergence", nom: "Chaos, émergence, auto-organisation, niveaux" },
    { id: "renouveau", nom: "Le retour de la philosophie de la Nature (Jonas, Husserl, Barreau)" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "objet",
      titre: "Qu'est-ce que la philosophie de la nature ?",
      blocs: [
        {
          b: "p",
          t: "Tu regardes tomber une pierre. Le physicien te donne la loi de sa chute et la durée exacte du trajet. Mais d'autres questions restent debout : qu'est-ce qu'un *lieu*, pour que la pierre soit « ici » plutôt que « là » ? Le temps existe-t-il en dehors de ce qui change ? La pierre tombe-t-elle *parce que* quelque chose la fait tomber, ou *pour* aller à sa place naturelle ? Et le monde où elle tombe a-t-il toujours été là ? Ces questions ne se règlent pas par une mesure de plus. Elles forment la **philosophie de la nature**, domaine que ce chapitre ouvre.",
        },
        {
          b: "def",
          titre: "philosophie de la nature",
          t: [
            "La **philosophie de la nature** est la réflexion sur ce qu'est la nature en général : ses grands concepts (lieu, espace, temps, mouvement, matière, cause, fin, infini), son origine et son ordre, et la place qu'y tient l'être humain.",
            "Elle ne s'oppose pas à la science : elle en examine les *présupposés* et les *concepts de base*, et elle pose les questions que la science rencontre sans pouvoir les trancher seule.",
          ],
        },
        {
          b: "p",
          t: "Son statut a beaucoup changé. Pour les Grecs, étudier la nature (*phusis*) et philosopher, c'est une seule activité ; la « physique » d'Aristote est une philosophie. À partir du XVIIe siècle, la physique devient mathématique et expérimentale et se détache ; la philosophie de la nature de Schelling et de Hegel, au XIXe siècle, prétend encore penser la nature d'un seul trait et se voit rejetée par les savants. Au XXe siècle, la relativité et la théorie quantique rouvrent des questions que l'on croyait closes. C'est cette histoire que le chapitre parcourt.",
        },
        {
          b: "h",
          t: "Les grandes questions du domaine",
        },
        {
          b: "p",
          t: "Chacune des questions suivantes a ses chapitres. Ils la développent : ici, on se contente de la situer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Où ? Le lieu et l'espace", t: "Un corps est-il dans la surface qui l'entoure, dans une étendue, dans un espace absolu, dans un réseau de relations ? Voir « Le lieu selon Rāzī : les théories et leur défense », « Le lieu selon Rāzī : l'attaque de la théorie de la surface », puis « L'espace : une problématique, de la Grèce à Lucrèce », « Du cosmos médiéval à Newton et Leibniz » et « Espace et temps de Hegel à Deleuze »." },
            { titre: "Quand ? Le temps", t: "Le temps existe-t-il, est-il une mesure du mouvement ou une durée qui subsiste par elle-même ? Voir les trois chapitres consacrés au temps chez Rāzī, dont « Le compte platonicien du temps chez Rāzī »." },
            { titre: "Depuis quand ? La création", t: "Le monde a-t-il un commencement (ḥudūth) ou est-il éternel (qidam) ? Voir « Création du monde : ḥudūth et qidam »." },
            { titre: "Par quoi ? La causalité", t: "Les choses agissent-elles les unes sur les autres, ou Dieu seul agit-il à leur occasion ? Voir « Causalité naturelle et divine, occasionnalisme »." },
            { titre: "Pour quoi ? La finalité", t: "La nature a-t-elle des fins, et le monde est-il le meilleur possible ? Voir « Finalité, ordre du monde et théodicée »." },
            { titre: "Qui décide ? Contrainte et choix", t: "L'être humain agit-il librement, ou est-il contraint (jabr) ? Voir « Contrainte et choix : positions et débats ottomans » et les chapitres sur Rāzī et al-Ījī." },
            { titre: "Beau et nature", t: "Comment l'espace et la nature entrent-ils dans l'art ? Voir « L'espace dans les arts » et « Esthétique et théories de l'art »." },
            { titre: "Les mots de la nature", t: "Continu, infini, cocréation, extemporanéité : voir « Lexique de la nature, du continu et de l'infini »." },
          ],
        },
        {
          b: "rem",
          t: "Ce domaine fait une place égale à deux traditions. Les Grecs (Aristote, Platon, Lucrèce) et les modernes (Descartes, Newton, Leibniz, Bergson) d'un côté ; de l'autre les falāsifa (Avicenne) et les théologiens du kalām (Fakhr al-Dīn al-Rāzī, al-Ījī), qui discutent les mêmes problèmes avec leurs propres arguments. Ce chapitre-ci pose le cadre commun.",
        },
        {
          b: "retenir",
          t: [
            "La philosophie de la nature examine les concepts et les présupposés de la science de la nature, et les questions qu'elle ne peut trancher seule.",
            "Elle a été d'abord indiscernable de la science, puis s'en est séparée, puis a été relancée par les crises de la physique du XXe siècle.",
            "Ses grandes questions : lieu et espace, temps, création du monde, causalité, finalité, liberté.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "presocratiques",
      titre: "Les présocratiques et la physis",
      blocs: [
        {
          b: "def",
          titre: "phusis (physis)",
          t: "Le mot grec **phusis**, que l'on translittère aussi *physis* et que l'on traduit par « nature », vient du verbe *phuein*, « croître, pousser ». La nature est d'abord le processus universel par lequel les choses naissent, grandissent et dépérissent.",
        },
        {
          b: "p",
          t: "Au VIe siècle avant J.-C., à Milet, Thalès, Anaximandre et Anaximène ouvrent une enquête sur la Nature (*historia peri phuseôs*) : ils cherchent un **principe** (*archè*) unique d'où tout vient et où tout retourne. Pour Thalès, c'est l'eau ; pour Anaximandre, l'*apeiron*, l'illimité, qui n'est aucun des éléments connus ; pour Anaximène, l'air, dont l'épaississement et la raréfaction produisent les autres choses. L'important n'est pas la réponse, mais la méthode : expliquer le monde par des principes naturels, non par les caprices de divinités.",
        },
        {
          b: "p",
          t: "Après eux, la question se complique. Parménide d'Élée (fin du VIe, début du Ve siècle) soutient dans son poème que l'être est un, inengendré et immobile ; il oppose à cette « voie de la vérité » une « voie de l'opinion » qui décrit malgré tout le monde de l'engendrement. Empédocle d'Agrigente (Ve siècle) réconcilie le changement et la permanence : il compose le monde de quatre « racines » (terre, eau, air, feu) que deux forces, l'Amour et la Haine, unissent et séparent tour à tour. Aristote (IVe siècle) systématise ensuite les quatre causes (matérielle, formelle, efficiente, finale) ; sa physique domine jusqu'au XVIIe siècle. Les quatre causes sont reprises dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "histoire",
          titre: "Trois façons de penser le changement",
          t: "Thalès, Anaximandre et Anaximène posent *un* principe qui se transforme. Parménide nie qu'un principe puisse changer. Empédocle répond en multipliant les principes et en leur donnant des forces qui les meuvent. Presque toute la philosophie de la nature ultérieure est un dialogue avec ces trois positions.",
        },
        {
          b: "h",
          t: "Parménide et les forces : la lecture de Sachot",
        },
        {
          b: "p",
          t: "On lit d'ordinaire Parménide pour sa « voie de la vérité », qui fonde la logique de l'être. Maurice Sachot attire l'attention sur la seconde partie, la doxa, et y voit un modèle de la nature qui fait de Parménide l'un des fondateurs de l'épistémologie et de la science. Sa lecture est une interprétation, non un consensus : elle est exposée ici avec ses arguments, sans l'imposer. Les numéros de fragments sont ceux de Sachot. Ce que Sachot tire de la voie de la vérité (règles de la pensée, principe d'existence, contraires permanents) est exposé dans « Les sources du savoir : perception, raison, a priori et innéité » et « Introduction à la métaphysique et son histoire » ; on ne suit ici que sa lecture de la doxa.",
        },
        {
          b: "def",
          titre: "dunamis (« force »)",
          t: "Chez Parménide, selon Sachot, la **dunamis** (force) n'est ni une matière, ni un élément, ni un atome : c'est un principe actif, universel, constant, qui se réfracte en une infinité de configurations (fr. IX). C'est une propriété de la nature.",
        },
        {
          b: "p",
          t: "Il y a deux formes contraires de forces, que le poème appelle le Feu et la Nuit. Le raisonnement de l'équilibre se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le monde naît de la rencontre de forces contraires.",
            "Si l'une l'emportait sur l'autre, l'autre disparaîtrait et la génération cesserait.",
            "Donc les deux forces sont nécessairement égales pour que le monde dure.",
            "Pour préserver cet équilibre, le monde est sphérique (aucune direction n'y est privilégiée).",
          ],
        },
        {
          b: "p",
          t: "Reste à expliquer comment des contraires, qui tendent à se détruire, produisent des êtres. Seconde innovation : les êtres singuliers sont des **mixtes** (*mixis*), sur le modèle de l'engendrement des êtres sexués, où les deux forces se rencontrent sans s'altérer et sont transmises intactes. Deux médiations interviennent : la divinité (*daimôn*) et Éros (l'Amour).",
        },
        {
          b: "p",
          t: "Le fragment XII décrit les couronnes concentriques : des couronnes de Feu sans mélange, d'autres de Nuit, avec entre elles un lot de flammes ; et, selon la formule de Parménide, « au milieu, la divinité qui gouverne tout » (fr. XII, numérotation de Sachot). Ce modèle en couronnes appartient à la doxa : c'est une cosmologie ancienne, non une théorie vérifiable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Daimôn", t: "Puissance qui répartit et gouverne, rationnelle, analogue à l'intelligence humaine, située « au milieu » (fr. XVI), à la façon du cœur que les Grecs tenaient pour siège de la pensée. Pour Sachot, c'est encore une propriété de la nature, non un être extérieur." },
            { titre: "Éros (l'Amour)", t: "« Premier de tous les dieux » (fr. XIII) : force d'engendrement et versant affectif de la nature, désir qui peut être intellectuel. Éros est déjà un principe cosmique chez Hésiode (*Théogonie*) ; il reviendra chez Empédocle (l'Amour et la Haine) et chez Platon (*Banquet*)." },
            { titre: "Le mixte", t: "Le réel singulier et contingent est un mélange où les deux forces demeurent intactes. Sachot le rapproche des quatre interactions fondamentales de la physique, qui demeurent inaltérées dans leurs effets." },
          ],
        },
        {
          b: "rem",
          titre: "Prudence sur le parallèle avec la physique moderne",
          t: [
            "Le rapprochement avec les quatre interactions fondamentales (gravitation, électromagnétisme, interactions nucléaires forte et faible) est une **analogie**, non une identité : la physique moderne est une théorie mathématique et expérimentale que Parménide n'a pas. Il faut aussi nuancer l'affirmation selon laquelle la « force » ne réapparaîtrait qu'à l'époque moderne : *dunamis* est, chez Aristote, la puissance qui s'actualise, et cette notion traverse toute la philosophie médiévale.",
            "De même, l'idée que chaque individu transmet les deux forces est un modèle hérité d'une biologie antique de la procréation, sans lien avec la génétique moderne : c'est une doxa antique.",
          ],
        },
        {
          b: "piege",
          titre: "Le daimôn n'est pas Dieu",
          t: "Le daimôn de Parménide est une puissance rationnelle et impersonnelle qui répartit et gouverne, comme une loi qui ordonne. Il ne crée pas le monde à partir de rien : forces et matière sont supposées. Le Dieu de la théologie islamique est un Créateur unique, libre et transcendant, distinct du monde (tanzīh). Assimiler l'un à l'autre est un contresens. Pour la théologie islamique, ce que le modèle parménidien montre, c'est qu'un ordre rationnel du monde est reconnu depuis longtemps ; la création, elle, est discutée dans « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "h",
          t: "Le monde absurde et le mal naturel",
        },
        {
          b: "p",
          t: "Sachot relève aussi un versant sombre. Les êtres sont voués à la destruction et à la mort (fr. XIX) ; le poème emploie des mots d'amertume (l'engendrement y est dit « odieux », fr. XII ; il parle d'anomalies dans le mélange des semences, fr. XVIII). Il en tire un monde « absurde » au sens d'Albert Camus (*Le Mythe de Sisyphe*, 1942), l'absurde étant la confrontation entre l'exigence humaine de sens et le silence déraisonnable du monde. La mort, seule question véritable, est ce que chacun cherche à oublier.",
        },
        {
          b: "p",
          t: "La seconde remarque touche le **mal naturel** : la divinité et l'Amour ne peuvent empêcher les anomalies dans le mélange (monstruosités, malformations). Un monde ordonné par une force rationnelle admet donc des désordres. C'est, dans un cadre sans Créateur, la forme première du problème du mal, que « Finalité, ordre du monde et théodicée » traite avec Leibniz et Voltaire. La réponse religieuse à la mort et au sens de l'existence relève de la morale (voir « Qu'est-ce que la philosophie morale ? »), non de ce chapitre.",
        },
        {
          b: "retenir",
          t: [
            "La *phusis* est le processus de naissance, croissance et déclin ; l'enquête milésienne cherche l'*archè*.",
            "Parménide, selon Sachot : des forces contraires, égales, produisent par mixte les êtres singuliers ; le daimôn et Éros les médient.",
            "Cette lecture est une interprétation ; l'analogie avec la physique moderne n'est qu'une analogie ; le daimôn n'est pas le Dieu créateur.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "natura",
      titre: "Nature naturante et nature naturée",
      blocs: [
        {
          b: "def",
          titre: "nature naturante, nature naturée",
          t: [
            "La **nature naturante** (*natura naturans*) est la nature comme principe producteur : ce qui produit. La **nature naturée** (*natura naturata*) est la nature comme ensemble des choses produites.",
            "Spinoza en fait une pièce maîtresse (*Éthique*, I, proposition 29, scolie), dont « Nécessaire, possible, cause et Dieu comme Être nécessaire » donne la lecture.",
          ],
        },
        {
          b: "p",
          t: "La distinction vient de la scolastique latine, où elle sert à lire Averroès, puis passe par Giordano Bruno avant Spinoza. Un auteur contemporain y ajoute une troisième catégorie, la **nature naturante naturée** : les êtres singuliers, à la fois *actants* (ils produisent) et *actés* (ils sont produits), à mi-chemin entre la transcendance divine et les choses inertes. Il définit la nature comme tout ce qui varie dans l'environnement humain sans cause humaine, et refuse deux dogmes : l'autogénération (confondre engendrement et simple transformation) et le créationnisme, pour chercher une position conciliante.",
        },
        {
          b: "piege",
          titre: "Deus sive Natura",
          t: "Spinoza identifie Dieu et la Nature (*Deus sive Natura*) : c'est un panthéisme, ou un monisme (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »). La théologie islamique soutient l'inverse : le monde est créé (ḥādith) par un Créateur absolument distinct, *tanzīh* (la transcendance) écartant toute assimilation du Créateur et de la créature. Retiens la confrontation de ces deux conceptions : la première fait de la nature un tout autosuffisant, la seconde la rend dépendante.",
        },
        {
          b: "h",
          t: "Ce qui dépasse la nature",
        },
        {
          b: "p",
          t: "Dire ce qu'est la nature oblige à dire ce qui la dépasse, ou paraît la dépasser. Trois mots sont proches et distincts.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Surnaturel", t: "Ce qui est au-dessus de l'ordre de la nature : Dieu lui-même, la grâce, dans la théologie chrétienne." },
            { titre: "Préternaturel", t: "Ce qui sort du cours habituel de la nature sans dépasser le pouvoir des créatures. La théologie scolastique parle ainsi des dons préternaturels d'Adam. L'auteur du vocabulaire de métascience l'emploie pour toute activité censée déroger aux lois naturelles." },
            { titre: "Transnaturel", t: "Terme que la source attribue à Maurice Blondel, préféré à « surnaturel » : la relation du naturel aux niveaux qui le conditionnent, sans rapport spatio-temporel." },
          ],
        },
        {
          b: "rem",
          titre: "Et le miracle ?",
          t: "Le miracle est le cas d'école. La théologie islamique l'appelle muʿjiza ; sa définition et son rôle de preuve de la prophétie sont traités dans « Témoignage, miracle et preuves de la prophétie en islam ». Sa place dans la causalité (selon l'ashʿarisme, Dieu crée directement tout événement, habituel ou non ; les falāsifa raisonnent autrement) est discutée dans « Causalité naturelle et divine, occasionnalisme ».",
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "cosmos",
      titre: "Univers, cosmos, monde",
      blocs: [
        {
          b: "p",
          t: "Les mots qui désignent le « tout » ne sont pas interchangeables. Un auteur contemporain de métascience propose de les distinguer ; on garde son découpage, en corrigeant ses étymologies.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Univers (*universum*)", t: "L'ensemble de tout ce qui est donné en existence, pris dans sa totalité. Intelligible, mais non mesurable entièrement. L'« Univers des univers » désigne l'unité qui intégrerait tous les univers possibles." },
            { titre: "Cosmos (*kosmos*)", t: "L'ordre, lieu des réalisations acquises, qui suit le chaos." },
            { titre: "Monde (*mundus*)", t: "L'habitat des êtres, œuvre de leur activité d'acteurs ; il se dit au pluriel (les mondes selon les communautés d'êtres)." },
            { titre: "Chaos", t: "Le désordre originel. Chez Hésiode (*Théogonie*, v. 116), le Chaos est le béant primordial, la béance d'où tout naît." },
          ],
        },
        {
          b: "p",
          t: "L'image proposée est celle d'un théâtre : le théâtre des acteurs contient la scène (l'Univers), le chapiteau (le cosmos) et, au-delà, le chaos.",
        },
        {
          b: "piege",
          titre: "Les étymologies à corriger",
          t: "*Kosmos* ne signifie pas « ce qui tourne ensemble ». Le mot veut d'abord dire « ordre, bon arrangement », puis « parure » (d'où *cosmétique*), puis le monde considéré comme ordonné (l'emploi est attribué à Pythagore par la tradition). Le latin *mundus* traduit *kosmos* et signifie « propre, paré », non « habitat ». Quant à l'étymologie sanscrite que l'on propose parfois, elle n'est pas établie.",
        },
        {
          b: "p",
          t: "Ce vocabulaire annonce les chapitres de cosmologie : la condamnation de 1277 et l'univers infini dans « Du cosmos médiéval à Newton et Leibniz » ; le commencement du monde dans « Création du monde : ḥudūth et qidam ». Le sens d'« ordre » rejoint l'ordre dont parle la théodicée.",
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "progres",
      titre: "Progrès et histoire",
      blocs: [
        {
          b: "p",
          t: "La nature a une histoire, et l'humanité aussi. Mais l'histoire humaine a-t-elle un sens, une direction, une logique ? La réponse conditionne la place de l'être humain dans la nature.",
        },
        {
          b: "h",
          t: "Le progrès comme apprentissage",
        },
        {
          b: "p",
          t: "Panis, dans *La démonstration dialectique*, défend l'idée d'une logique de l'histoire sans lois nécessaires, en s'appuyant sur Kant (*Idée d'une histoire universelle au point de vue cosmopolitique*, 1784), Vittorio Hösle et Habermas. Le raisonnement se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le progrès est un processus d'apprentissage.",
            "Les individus et les communautés ont une capacité d'apprentissage.",
            "Donc la réalité sociale est animée par un processus d'apprentissage, qui dégage une « logique » ou un « fil directeur ».",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : il existe une logique de l'histoire, pas des lois nécessaires. Le processus n'est pas déterministe : il peut être interrompu ou inversé. Habermas distingue ainsi le *développement réel* (ce qui s'est passé, avec ses accidents) du *développement logique* (l'enchaînement des acquis), et affirme l'irréversibilité des successions structurales, non des processus. Exemple scolaire : un élève peut redoubler ou régresser, mais la séquence sixième, cinquième, quatrième reste la norme et décrit un processus cognitif naturel.",
        },
        {
          b: "p",
          t: "L'objection principale est la **contingence pure** de l'histoire : Cornelius Castoriadis (*L'institution imaginaire de la société*, 1975) soutient que Marx aurait pu surgir avant Homère, Yalta avant Charlemagne. Jean-Marc Ferry l'a critiquée. Réponse de Panis : cette thèse est difficile à tenir dès lors que les êtres humains apprennent, car apprendre, c'est retenir et ne pas repartir de zéro.",
        },
        {
          b: "def",
          titre: "progrès fort, progrès faible",
          t: [
            "Les conceptions **fortes** du progrès calquent les stades de la société sur ceux de l'individu, ou les disent identiques d'une société à l'autre : le matérialisme historique (dans la version de Staline, 1938), la théorie de l'évolution morale de Kohlberg, le structuralisme génétique de Piaget appliqué à l'histoire par Habermas.",
            "Le concept **faible** de progrès ne détermine pas le contenu des stades. Il privilégie tout au plus, au niveau pragmatique, les sociétés qui rendent possible l'apprentissage : il hiérarchise sans prescrire de contenu ni d'enchaînement.",
          ],
        },
        {
          b: "h",
          t: "Regarder vers l'avant pour comprendre le passé",
        },
        {
          b: "p",
          t: "Une autre idée d'histoire nous vient d'Hervé Barreau, dans *Épistémologie et phénoménologie de la vie* : l'archéologie, qui remonte vers l'origine, mène à la téléologie. La question posée au passé est aussi une « question en avant ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout geste créateur vise un programme complet.",
            "Une œuvre n'en réalise qu'une partie : les *Éléments* d'Euclide, par exemple, ont été précédés d'autres *Éléments* que le sien a fait oublier.",
            "Le passé était en marche vers un avenir.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : sans regarder vers l'avenir du passé, on ne comprend pas le passé. La finalité dont il s'agit est ici *intentionnelle* (celle du créateur) ; elle se distingue de la **finalité naturelle**, celle du vivant, que la dernière section de ce chapitre et « Finalité, ordre du monde et théodicée » reprennent.",
        },
        {
          b: "retenir",
          t: [
            "Le progrès comme apprentissage donne une logique de l'histoire, non des lois nécessaires.",
            "La contingence pure s'accorde mal avec le fait que les humains apprennent.",
            "Progrès fort : stades déterminés ; progrès faible : on hiérarchise les sociétés selon leur capacité d'apprentissage, sans prescrire de contenu.",
            "La compréhension du passé suppose de le lire comme tendu vers l'avenir (finalité intentionnelle).",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "physique",
      titre: "Physique contemporaine et questions philosophiques",
      blocs: [
        {
          b: "p",
          t: "La physique du XXe siècle n'a pas seulement fourni de nouvelles lois : elle a bouleversé des notions que la philosophie traitait en concepts premiers (matière, espace, temps, cause). Une grande part de la philosophie de la nature d'aujourd'hui consiste à interpréter ces résultats.",
        },
        {
          b: "h",
          t: "La matière",
        },
        {
          b: "p",
          t: "En physique classique, la matière est ce qui se conserve : c'est le sens de la formule attribuée à Lavoisier, « rien ne se perd, rien ne se crée » (conservation de la masse). Dans le **modèle standard**, qui allie physique quantique et relativité, la particule n'est plus un petit point matériel, mais un **quantum de champ**, une excitation d'un champ quantique. Avec la relativité, la masse et l'énergie se convertissent (E = mc²) : c'est la masse-énergie qui se conserve, non la masse seule. Dire que l'énergie « n'est qu'un être mathématique particulier » est une affirmation philosophique, non un résultat de la physique. La question de ce qu'est la matière relève de « Substance, accident, matière et forme ».",
        },
        {
          b: "h",
          t: "Deux images de la physique : classique et quantique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Physique classique", t: "Variables précises, état complet du système, déterminisme et prédictibilité, mesure neutre qui ne perturbe pas, description dans l'espace et le temps (formes a priori de la sensibilité chez Kant), observateur extérieur, nature partagée entre objectif et subjectif, objets qui ont leurs propriétés propres, observations indépendantes du contexte, bivalence universelle." },
            { titre: "Physique quantique", t: "Indétermination des variables conjuguées (Heisenberg, 1927), état décrit par un vecteur, probabilités intrinsèques, mesure qui modifie l'état (réduction du paquet d'ondes), absence de représentation spatio-temporelle simple, frontière mobile entre objet et instrument, contextualité (Kochen et Specker, 1967), non-localité (Bell, 1964), objets définis par le dispositif plutôt que par des propriétés préalables." },
          ],
        },
        {
          b: "piege",
          titre: "Ce qui est un théorème et ce qui est une interprétation",
          t: [
            "L'équation de Schrödinger est **déterministe** : l'état évolue de façon unique. L'indéterminisme n'apparaît que dans la mesure, et seulement dans certaines interprétations (Copenhague).",
            "Dire que le principe de bivalence est « invalidé » parce que la particule est à la fois onde et corpuscule est une extrapolation philosophique, non un théorème. D'autres interprétations (Bohm, Everett) maintiennent la bivalence.",
          ],
        },
        {
          b: "def",
          titre: "problème de la mesure",
          t: "Le **problème de la mesure** tient à ce que l'évolution unitaire (équation de Schrödinger) prévoit des superpositions, alors qu'une mesure donne un résultat unique. Quatre grandes réponses : Copenhague (réduction du paquet d'ondes au moment de la mesure) ; les variables cachées (Bohm, 1952) ; Everett (1957), où toutes les issues se réalisent dans des « mondes » multiples ; les modèles de collapse objectif (GRW, 1986).",
        },
        {
          b: "p",
          t: "Les interprétations rivales (Bohm, Everett, Copenhague, QBisme), l'attitude instrumentaliste (« tais-toi et calcule ») et la discussion entre Einstein et Bohr, à laquelle l'article d'Einstein, Podolsky et Rosen (1935) a donné son tour le plus vif, sont étudiées dans « Crise scientifique, formation philosophique et enseignement des sciences » et « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». Retiens que la question de la mesure est fondamentalement philosophique.",
        },
        {
          b: "h",
          t: "Espace, temps, Mach et Einstein",
        },
        {
          b: "p",
          t: "Newton fonde sa mécanique (*Principia*, 1687, scolie des définitions) sur un espace et un temps **absolus**. Leibniz, dans sa correspondance avec Clarke (1715-1716), soutient que l'espace n'est que l'ordre des coexistences. Ce débat a un prolongement contemporain.",
        },
        {
          b: "p",
          t: "Le **substantivalisme** (l'espace, ou l'espace-temps, est une entité en soi : Newton) et le **relationnisme** (il dépend de la matière et des événements : Leibniz) sont exposés dans « Du cosmos médiéval à Newton et Leibniz ». Les découvertes de la physique modifient les termes du débat sans l'éteindre.",
        },
        {
          b: "p",
          t: "Ernst Mach, dans *La mécanique* (1883), soutient que l'inertie d'un corps est déterminée par la distribution de la matière dans l'univers ; Einstein, qui nomme cette idée « principe de Mach » (1918), s'en sert comme guide pour construire la relativité générale, puis juge qu'elle n'est pas pleinement réalisée dans sa théorie. C'est un cas où une conviction philosophique oriente une théorie : le physicien fait de la philosophie sans le savoir (voir « Crise scientifique, formation philosophique et enseignement des sciences »).",
        },
        {
          b: "histoire",
          titre: "Newton, la gravité et « hypotheses non fingo »",
          t: "Dans le scolie général des *Principia* (édition de 1713), Newton refuse de proposer une hypothèse sur la *cause* de la gravité (voir « Histoire des sciences de la Terre et méthodes de la linguistique »). Leibniz y voit une qualité occulte, une action à distance sans explication. Enseigner la gravitation comme une propriété intrinsèque de la matière, sans cette histoire, présente la science comme un système rigide de vérités absolues. Einstein la reformule comme courbure de l'espace-temps. Un modèle dépasse le cadre du précédent : celui de Newton dépasse le cadre aristotélicien, celui d'Einstein (relativité restreinte 1905, générale 1915) dépasse l'absolu newtonien.",
        },
        {
          b: "h",
          t: "Le temps : flèche et voyage",
        },
        {
          b: "p",
          t: "Il faut distinguer le **temps physique**, réversible dans la plupart des lois fondamentales, et la **flèche thermodynamique** du temps, irréversible, que fonde l'accroissement de l'entropie. La relativité générale admet même des solutions avec des **courbes temporelles fermées** (Gödel, 1949) : un parcours qui reviendrait à son point de départ dans le temps. Pour la flèche du temps, voir Huw Price, *Time's Arrow and Archimedes' Point* (1996). Le voyage dans le temps pose des problèmes logiques : David Lewis (« The Paradoxes of Time Travel », 1976) soutient qu'il est logiquement possible, mais qu'un voyageur ne peut modifier le passé : il ne peut tuer son grand-père, bien qu'il en ait les moyens ordinaires, car ce serait un fait impossible (« pouvoir » est relatif à un ensemble de faits). Pour la logique du temps, voir la logique « Logiques temporelles » ; pour le temps selon Rāzī, le chapitre « Le compte platonicien du temps chez Rāzī ».",
        },
        {
          b: "h",
          t: "L'argument des deux échelles",
        },
        {
          b: "p",
          t: "Le médecin Jean Hamburger a tiré de la physique contemporaine un argument qui touche directement l'apologétique et le sens de la vie. Il ne faut pas le confondre avec l'argument du même auteur sur la greffe et l'avalanche, examiné dans « Expérimentation, réductionnisme, systèmes et métascience ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Notre raisonnement commun ne vaut qu'aux échelles d'espace et de temps de la perception.",
            "Il est inadapté à l'infiniment grand et à l'infiniment petit.",
            "L'« infini » est lui-même un anthropomorphisme.",
          ],
        },
        {
          b: "p",
          t: "Hamburger en conclut qu'on n'a peut-être plus le droit de s'interroger sur le commencement ou la création du monde (à notre échelle, tout semble avoir un commencement), ni de chercher le sens du monde et de la vie.",
        },
        {
          b: "rem",
          titre: "Réponse : un non sequitur",
          t: "Que la physique révèle des mondes contre-intuitifs ne montre pas que le principe de causalité, ni la question de l'origine, soient illégitimes. L'exploration cosmologique relance au contraire la question (le commencement de l'univers). Les principes logiques, comme la non-contradiction, ne sont pas ceux de la perception : la théorie quantique elle-même les exige pour être formulée. Et si notre raisonnement ne valait qu'à notre échelle, l'argument de Hamburger, qui est un raisonnement, ne vaudrait pas non plus à l'échelle cosmique où il prétend conclure. Voir « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "retenir",
          t: [
            "Matière : de ce qui se conserve (masse) à un quantum de champ dont la masse-énergie se conserve.",
            "L'équation de Schrödinger est déterministe ; le problème de la mesure a quatre grandes réponses (Copenhague, Bohm, Everett, GRW).",
            "Substantivalisme (Newton) et relationnisme (Leibniz) divisent encore la philosophie de l'espace-temps ; le principe de Mach est né de ce débat.",
            "La flèche du temps vient de l'entropie, non des lois fondamentales ; la relativité admet des courbes temporelles fermées.",
            "L'argument des deux échelles ne montre pas que la question de l'origine soit illégitime.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "information",
      titre: "Information, chaos, émergence",
      blocs: [
        {
          b: "h",
          t: "Entropie, information, négentropie",
        },
        {
          b: "def",
          titre: "entropie, négentropie",
          t: [
            "L'**entropie** mesure le désordre d'un système isolé, qui tend vers l'entropie maximale ; la **négentropie** est son contraire apparent, le degré d'organisation (définitions et mise en garde sur les deux entropies : « Expérimentation, réductionnisme, systèmes et métascience »).",
            "Le physicien Léon Brillouin (*Science and Information Theory*, 1956) rattache l'information à la négentropie : plus un système est organisé, plus il « contient » d'information (voir « Neurosciences cognitives et alternatives au cognitivisme »).",
          ],
        },
        {
          b: "p",
          t: "Norbert Wiener (*Cybernétique*, 1948) en tire une idée du vivant, que « Neurosciences cognitives et alternatives au cognitivisme » développe : les organismes vivants sont des messages, des formes provisoires qui résistent au chaos grâce au **métabolisme**, le flux de matière et d'énergie qui les traverse, et à l'**homéostasie**, le maintien de leur équilibre interne.",
        },
        {
          b: "rem",
          t: "L'équation « information = négentropie » reste débattue : la formule de Shannon (1948) et celle de Boltzmann sont analogues, non identiques ; la question de savoir ce qu'est la vie, ou l'information, est ouverte (on ne peut pas dire qu'elle soit « établie » par la biologie ou la théorie de l'information). Le physicien définit l'information comme une quantité ; le philosophe se demande ce qu'elle signifie, ce qui rejoint « Intentionnalité, croyance et contenu mental ».",
        },
        {
          b: "h",
          t: "Chaos, non-linéarité, émergence",
        },
        {
          b: "def",
          titre: "chaos déterministe",
          t: "Un système est **non linéaire** quand l'effet n'est pas proportionnel à la cause. Il est **chaotique** quand il est déterministe et pourtant imprévisible à long terme, parce qu'une différence minime au départ produit un écart énorme (sensibilité aux conditions initiales, mise en évidence par Lorenz en 1963) ; voir « Expérimentation, réductionnisme, systèmes et métascience ».",
        },
        {
          b: "piege",
          titre: "Deux chaos",
          t: "Le chaos des physiciens (déterministe, sensible aux conditions initiales) n'est pas le Chaos d'Hésiode, béance originelle (voir « Univers, cosmos, monde »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Émergence", t: "Propriétés d'un tout qui ne sont pas prévisibles à partir de celles de ses parties." },
            { titre: "Auto-organisation", t: "Formation spontanée d'ordre, sans plan imposé de l'extérieur." },
            { titre: "Autopoïèse", t: "Terme de Maturana et Varela (1972) : un système vivant produit lui-même ses propres composants et se maintient comme unité." },
          ],
        },
        {
          b: "p",
          t: "La notion d'émergence a un ancêtre : le **principe de continuité** de Leibniz (« la nature ne fait jamais de sauts », *Nouveaux essais*, préface), qui veut que l'on passe toujours du petit au grand par des degrés intermédiaires. Appliqué à l'esprit, il fait venir les perceptions remarquables de perceptions trop petites pour être remarquées ; voir « Leibniz : perception, conscience et petites perceptions ». Son sens physique (un mouvement ne naît pas du repos sans degrés) est repris dans « Lexique de la nature, du continu et de l'infini ».",
        },
        {
          b: "h",
          t: "À quel niveau la pensée émerge-t-elle ?",
        },
        {
          b: "p",
          t: "Daniel Andler pose la question du **niveau d'émergence** de la pensée : neuronal, glial, subcellulaire, mésoscopique, quantique ? Pour que le niveau quantique compte, il faudrait que les effets quantiques survivent à l'environnement chaud et humide du cerveau ; l'objection de la **décohérence**, qui les fait disparaître, est examinée dans « Neurosciences cognitives et alternatives au cognitivisme ».",
        },
        {
          b: "p",
          t: "Reste le principe de l'argument : en l'absence de critère indépendant qui dise à quel niveau la conscience apparaît, choisir, par exemple, le niveau « neuronal synchronisé » n'est qu'une convention. La conscience elle-même relève de « Conscience, qualia et phénoménologie ».",
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "retour",
      titre: "Le retour de la philosophie de la Nature",
      blocs: [
        {
          b: "p",
          t: "Hervé Barreau, dans *Épistémologie et phénoménologie de la vie*, juge sévèrement la philosophie de la Nature (avec majuscule) telle qu'on l'a pratiquée : au XIXe siècle, puis relancée au XXe par la relativité, la théorie quantique et un néo-darwinisme peu exigeant. Ces tentatives sont nombreuses, vite dépassées par le progrès scientifique, et ne valent surtout que par la notoriété de leurs auteurs ; elle n'a pas acquis le statut d'une discipline autonome à côté de l'épistémologie.",
        },
        {
          b: "rem",
          titre: "Une mise en garde à retenir",
          t: [
            "Toute philosophie de la Nature adossée à une théorie scientifique du moment vieillit avec elle. La leçon vaut pour les rapprochements entre science et pensée religieuse : celui qui lie une thèse théologique à un résultat provisoire se condamne à la réviser avec lui.",
            "La réponse consiste à distinguer, comme ce chapitre l'a fait, les *questions* durables (lieu, temps, cause, fin, origine), qui survivent aux théories, des *réponses* scientifiques provisoires.",
          ],
        },
        {
          b: "h",
          t: "Hans Jonas : la vie comme phénomène",
        },
        {
          b: "p",
          t: "Pourtant Barreau voit ce « retour » s'accomplir. Hans Jonas (1903-1993), formé auprès de Husserl et de Heidegger, a travaillé après la guerre à partir de ses études sur la gnose antique, d'abord dans la ligne de l'existentialisme heideggérien. Il y renonce pour une **biologie philosophique** : *The Phenomenon of Life: Toward a Philosophical Biology* (1966 ; trad. fr. D. Lories, *Le phénomène de la vie, vers une biologie philosophique*, De Boeck, 2001). La phénoménologie de la vie y devient une philosophie de la Nature. Son *Principe responsabilité* (*Das Prinzip Verantwortung*, 1979) fonde une éthique sur une métaphysique de la vie : l'être vivant est une fin en soi, ce qui donne à l'humanité le devoir de préserver la vie à venir. Cette exigence d'une métaphysique nouvelle de la vie, qui fonde l'éthique, est un exemple moderne d'éthique fondée sur la finalité du vivant ; comparer avec la question du fondement du bien dans « Métaéthique, valeurs et faits ».",
        },
        {
          b: "h",
          t: "Husserl : tout être est l'être d'une visée",
        },
        {
          b: "p",
          t: "Barreau lit le dernier Husserl comme préparant cette démarche. Le raisonnement se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout être est l'être d'une visée, intentionnelle en un sens plus volontaire que l'intentionnalité phénoménologique première.",
            "La finalité est inscrite dès l'origine dans le processus historique qui porte l'être à l'existence.",
            "Sans ce processus, l'être n'aurait pas d'essence.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la finalité est première, y compris en phénoménologie. Husserl ne l'a pas thématisée en métaphysique ; Jonas l'a réalisée pour la nature, sans passer par l'épistémologie de la biologie. L'intentionnalité est la propriété qu'ont les états mentaux d'être dirigés vers un objet (Brentano, Husserl) : voir « Intentionnalité, croyance et contenu mental ».",
        },
        {
          b: "piege",
          titre: "Finalité intentionnelle et finalité naturelle",
          t: "La visée d'un sujet (celle du créateur, celle de l'esprit) n'est pas la fonction biologique d'un organe. L'argument de Barreau est **phénoménologique** : il décrit ce qui apparaît, non ce qui prouverait un ordonnateur. L'argument du dessein, qui fait de l'ordre et de la finalité de la nature l'indice d'un ordonnateur, est un autre argument, d'ordre théologique ; il est discuté dans « Finalité, ordre du monde et théodicée ».",
        },
        {
          b: "h",
          t: "Le prix à payer",
        },
        {
          b: "p",
          t: "La conclusion de Barreau a trois temps. D'abord, nature et culture ont pour thème commun la finalité. Ensuite, l'ordre de la découverte (en phénoménologie, la finalité apparaît d'abord dans la conduite humaine, donc la culture avant la nature) est l'**inverse** de l'ordre de l'être (en métaphysique, la nature précède la culture). Enfin, la vie est première et fixe la conduite : il faut sauver la vie dans toutes ses manifestations, surtout les plus hautes, celles de la culture. Le prix de ce parcours est la **résurrection** de la philosophie de la Nature, appelée à jouer le rôle des métaphysiques d'autrefois.",
        },
        {
          b: "retenir",
          t: [
            "Une philosophie de la Nature adossée à une théorie du moment vieillit avec elle ; seules les questions durables résistent.",
            "Jonas (1966, 1979) fait de la phénoménologie de la vie une philosophie de la Nature et fonde une éthique sur la vie comme fin en soi.",
            "Chez Husserl comme chez Jonas, la finalité est première ; ordre de la découverte et ordre de l'être sont inverses.",
            "L'argument de Barreau est phénoménologique, non théologique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["objet"],
      type: "qcm",
      question: "Qu'est-ce qui distingue le plus nettement la philosophie de la nature d'une science de la nature ?",
      options: [
        o("Elle examine les concepts et les présupposés (lieu, temps, cause, fin) plutôt que de mesurer et de prédire", "C'est la définition retenue : elle ne rivalise pas avec la science, elle en questionne les concepts de base.", true),
        o("Elle remplace les expériences par des raisonnements", "Elle ne remplace pas l'expérience, elle porte sur ce que l'expérience suppose."),
        o("Elle étudie seulement l'histoire des sciences", "L'histoire n'en est qu'un volet."),
        o("Elle traite uniquement de ce qui est surnaturel", "Son objet est la nature, et ce qui la dépasse n'en est qu'une frontière."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["presocratiques"],
      type: "vraifaux",
      affirmation: "Thalès, Anaximandre et Anaximène cherchent un principe (archè) unique des choses.",
      juste: true,
      pourquoi: "Pour Thalès c'est l'eau, pour Anaximandre l'apeiron (l'illimité), pour Anaximène l'air.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["natura"],
      type: "qcm",
      question: "Que désigne la « nature naturante » (natura naturans) ?",
      options: [
        o("La nature comme principe producteur", "C'est la définition : ce qui produit.", true),
        o("L'ensemble des choses produites", "C'est la nature naturée."),
        o("Les lois de la physique seulement", "Le terme est plus large : il désigne un principe producteur."),
        o("L'espace vide", "Aucun rapport avec cette distinction."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["cosmos"],
      type: "qcm",
      question: "Quel est le premier sens du grec kosmos ?",
      options: [
        o("Ordre, bon arrangement", "C'est le premier sens, d'où « parure » (cosmétique), puis monde ordonné.", true),
        o("Ce qui tourne ensemble", "Étymologie fautive."),
        o("Habitat des hommes", "C'est plutôt ce que l'auteur du vocabulaire met sous « monde »."),
        o("Désordre originel", "C'est le chaos."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["physique"],
      type: "nombre",
      question: "Combien d'interactions fondamentales la physique actuelle distingue-t-elle (gravitation, électromagnétisme, interaction forte, interaction faible) ?",
      reponse: 4,
      pourquoi: "Gravitation, électromagnétisme, interaction nucléaire forte et interaction nucléaire faible : quatre.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["information"],
      type: "qcm",
      question: "En thermodynamique statistique, que mesure l'entropie ?",
      options: [
        o("Le désordre d'un système", "C'est la définition retenue ; la négentropie mesure l'organisation.", true),
        o("L'énergie totale d'un système", "L'énergie est une autre grandeur."),
        o("La vitesse des particules", "L'entropie n'est pas une vitesse."),
        o("Le nombre de particules", "Ce n'est pas ce qu'elle mesure."),
      ],
    },
    {
      id: "e7",
      niveau: 2,
      notions: ["presocratiques"],
      type: "qcm",
      question: "De quel verbe grec vient phusis, « nature » ?",
      options: [
        o("phuein, « croître, pousser »", "La nature est d'abord le processus de naissance, croissance, déclin.", true),
        o("phainesthai, « apparaître »", "C'est la racine de « phénomène », non de phusis."),
        o("legein, « dire »", "C'est la racine de logos."),
        o("kosmein, « ordonner »", "C'est la racine de kosmos."),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["parmenide"],
      type: "qcm",
      question: "Dans la lecture de Sachot, pourquoi les deux forces contraires doivent-elles être égales ?",
      options: [
        o("Si l'une l'emportait, l'autre disparaîtrait et la génération cesserait", "C'est l'argument de l'équilibre : le monde ne dure que si les deux forces se maintiennent.", true),
        o("Parce que Parménide ne connaît que deux éléments", "Le raisonnement ne repose pas sur un compte d'éléments."),
        o("Parce que la divinité l'a décidé par caprice", "Le daimôn répartit rationnellement et ne décide pas par caprice."),
        o("Parce que le monde est infini", "Au contraire, le monde est sphérique."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["natura"],
      type: "vraifaux",
      affirmation: "La formule Deus sive Natura de Spinoza est compatible avec la transcendance (tanzīh) du Créateur dans la théologie islamique.",
      juste: false,
      pourquoi: "Elle identifie Dieu et la Nature (panthéisme ou monisme) ; la théologie islamique pose au contraire un Créateur distinct du monde créé (ḥādith).",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["surnaturel"],
      type: "qcm",
      question: "Que désigne le « préternaturel » dans la théologie scolastique ?",
      options: [
        o("Ce qui sort du cours habituel de la nature sans dépasser le pouvoir des créatures", "Par exemple les dons préternaturels d'Adam.", true),
        o("Ce qui est au-dessus de toute nature, comme Dieu", "C'est le surnaturel."),
        o("Ce qui est purement imaginaire", "Il n'est question ni d'imaginaire ni d'irréel."),
        o("Ce qui précède la création de la nature", "Ce n'est pas un ordre temporel."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["cosmos"],
      type: "vraifaux",
      affirmation: "Chez Hésiode, le Chaos est un désordre bruyant et violent.",
      juste: false,
      pourquoi: "Chez Hésiode (Théogonie, v. 116), le Chaos est le béant originel, la béance, non une bataille ni un tumulte.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["progres"],
      type: "qcm",
      question: "Que fait le concept « faible » de progrès ?",
      options: [
        o("Il hiérarchise les sociétés selon leur capacité d'apprentissage sans prescrire de contenu ni d'enchaînement de stades", "C'est la distinction entre progrès fort et progrès faible.", true),
        o("Il prescrit les stades que toute société doit traverser", "C'est la conception forte (matérialisme historique de Staline, Kohlberg, Piaget appliqué à l'histoire)."),
        o("Il nie toute idée de progrès", "Il maintient une hiérarchie, mais minimale."),
        o("Il identifie progrès et croissance économique", "Le critère est l'apprentissage."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["physique"],
      type: "vraifaux",
      affirmation: "L'équation fondamentale de la mécanique quantique (Schrödinger) est indéterministe.",
      juste: false,
      pourquoi: "L'équation de Schrödinger est déterministe ; l'indéterminisme vient de la mesure, dans l'interprétation de Copenhague.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["information"],
      type: "nombre",
      question: "Combien d'années séparent le livre de Brillouin sur la théorie de l'information (1956) de l'article de Maturana et Varela sur l'autopoïèse (1972) ?",
      reponse: 16,
      pourquoi: "1972 − 1956 = 16.",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["parmenide", "natura"],
      type: "vraifaux",
      affirmation: "Le daimôn de Parménide est le Dieu créateur personnel du monothéisme.",
      juste: false,
      pourquoi: "C'est une puissance rationnelle et impersonnelle qui répartit et gouverne ; elle ne crée pas à partir de rien. Les assimiler est un contresens.",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["progres"],
      type: "qcm",
      question: "Quelle est la réponse de Panis à l'objection de Castoriadis (contingence pure de l'histoire) ?",
      options: [
        o("La contingence pure est difficile à tenir si les êtres humains apprennent", "Apprendre suppose de retenir, donc de ne pas repartir de zéro.", true),
        o("L'histoire est entièrement déterminée", "Panis rejette le déterminisme : le processus peut être interrompu ou inversé."),
        o("Marx était nécessaire avant Homère", "C'est l'inverse de ce qu'il soutient."),
        o("L'histoire n'a aucun sens", "C'est la thèse de l'objection."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["finalite-histoire"],
      type: "qcm",
      question: "Dans l'argument de Barreau, que montre l'exemple des Éléments d'Euclide ?",
      options: [
        o("Qu'une œuvre ne réalise qu'une partie d'un programme complet, donc qu'on comprend le passé en regardant vers l'avant", "Les Éléments furent précédés d'autres Éléments : la visée dépassait l'œuvre réalisée.", true),
        o("Qu'Euclide a tout inventé seul", "Au contraire, d'autres Éléments le précédaient."),
        o("Que la géométrie n'a pas d'histoire", "Le raisonnement porte sur l'histoire."),
        o("Que la finalité est toujours naturelle", "Il s'agit ici d'une finalité intentionnelle, celle du créateur."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["espace-temps", "physique"],
      type: "qcm",
      question: "Que dit le principe de Mach ?",
      options: [
        o("L'inertie d'un corps est déterminée par la distribution de la matière dans l'univers", "Mach (1883) ; nommé « principe de Mach » par Einstein en 1918.", true),
        o("La vitesse de la lumière est constante", "C'est un postulat de la relativité restreinte."),
        o("L'espace est un récipient absolu", "C'est la position de Newton."),
        o("L'énergie se conserve", "C'est un autre principe."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["espace-temps"],
      type: "qcm",
      question: "Qui défend le substantivalisme et qui le relationnisme de l'espace ?",
      options: [
        o("Newton le substantivalisme, Leibniz le relationnisme", "Newton fait de l'espace une entité absolue ; Leibniz le tient pour l'ordre des coexistences.", true),
        o("Leibniz le substantivalisme, Newton le relationnisme", "C'est l'inverse."),
        o("Newton les deux", "Il est substantivaliste."),
        o("Aucun des deux", "Le débat Leibniz-Clarke (1715-1716) les oppose précisément."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["echelles"],
      type: "qcm",
      question: "Quel défaut a l'argument des deux échelles de Hamburger ?",
      options: [
        o("Un non sequitur : que la physique révèle des mondes contre-intuitifs ne rend pas la question de l'origine illégitime", "De plus, l'argument est lui-même un raisonnement et se saperait s'il ne valait qu'à l'échelle humaine.", true),
        o("Ses prémisses sont toutes fausses", "La première est discutable, mais la faille est dans le passage à la conclusion."),
        o("Il n'a aucune conclusion", "Il conclut qu'on n'a peut-être plus le droit de s'interroger sur la création."),
        o("Il prouve la création du monde", "Il aboutit à l'inverse."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["emergence"],
      type: "qcm",
      question: "Qu'est-ce que l'autopoïèse (Maturana et Varela, 1972) ?",
      options: [
        o("Un système qui produit lui-même ses composants et se maintient comme unité", "C'est la définition donnée du vivant.", true),
        o("Un système qui tend vers l'entropie maximale", "C'est le contraire de l'organisation vivante."),
        o("Une propriété des seuls ordinateurs", "Elle caractérise d'abord le vivant."),
        o("Le caractère imprévisible des systèmes chaotiques", "C'est la sensibilité aux conditions initiales, autre notion."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["renouveau"],
      type: "nombre",
      question: "Combien d'années séparent The Phenomenon of Life de Jonas (1966) de son Principe responsabilité (1979) ?",
      reponse: 13,
      pourquoi: "1979 − 1966 = 13.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["physique"],
      type: "vraifaux",
      affirmation: "L'invalidation du principe de bivalence est un théorème de la mécanique quantique.",
      juste: false,
      pourquoi: "C'est une extrapolation philosophique de l'interprétation de Copenhague ; les interprétations de Bohm et d'Everett maintiennent la bivalence.",
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["physique"],
      type: "qcm",
      question: "En quoi consiste le problème de la mesure ?",
      options: [
        o("L'évolution unitaire prévoit des superpositions, alors qu'une mesure donne un résultat unique", "D'où les réponses de Copenhague, de Bohm, d'Everett et des modèles de collapse objectif.", true),
        o("La difficulté de fabriquer des instruments précis", "C'est un problème technique, non philosophique."),
        o("L'impossibilité de mesurer la vitesse de la lumière", "Elle se mesure fort bien."),
        o("Le fait que la mécanique quantique soit probabiliste en pratique", "Ce n'est pas le noyau du problème."),
      ],
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["information"],
      type: "vraifaux",
      affirmation: "L'équation « information = négentropie » est un résultat acquis de la physique.",
      juste: false,
      pourquoi: "Brillouin l'a défendue, mais elle reste débattue : les formules de Shannon et de Boltzmann sont analogues, non identiques.",
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["renouveau", "finalite-histoire"],
      type: "qcm",
      question: "Que veut dire Barreau en parlant de l'inversion de l'ordre de la découverte et de l'ordre de l'être ?",
      options: [
        o("En phénoménologie la finalité apparaît d'abord dans la culture ; en métaphysique la nature précède la culture", "Les deux ordres sont inverses.", true),
        o("La phénoménologie et la métaphysique suivent le même ordre", "Il soutient précisément le contraire."),
        o("La nature n'a aucune finalité", "Il pense qu'elle en a une, thème commun de la nature et de la culture."),
        o("La culture est antérieure à la vie", "La vie est première, et fixe la conduite."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["progres"],
      type: "qcm",
      question: "Quelle conclusion tire l'argument du progrès comme apprentissage ?",
      options: [
        o("Il existe une logique de l'histoire, sans lois nécessaires : le processus peut être interrompu ou inversé", "C'est la conclusion : « fil directeur », non déterminisme.", true),
        o("L'histoire obéit à des lois nécessaires", "C'est la conception forte, que cet argument ne soutient pas."),
        o("Tout progrès est irréversible", "Habermas affirme l'irréversibilité des successions structurales, non des processus."),
        o("Il n'y a aucun progrès", "C'est la thèse de la contingence pure."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["echelles"],
      type: "vraifaux",
      affirmation: "Que la physique quantique heurte le sens commun suffit à montrer que la question du commencement du monde n'a plus de sens.",
      juste: false,
      pourquoi: "C'est le non sequitur de l'argument des deux échelles : la théorie quantique exige elle-même la non-contradiction, et la cosmologie relance la question de l'origine.",
    },
    {
      id: "e29",
      niveau: 5,
      notions: ["espace-temps"],
      type: "qcm",
      question: "Que soutient David Lewis (1976) sur le voyageur dans le temps qui voudrait tuer son grand-père ?",
      options: [
        o("Il en a les moyens ordinaires mais ne peut pas le faire : « pouvoir » est relatif à un ensemble de faits, et le passé est fixé", "Tuer le grand-père serait un fait incompatible avec les faits déjà établis ; le voyage dans le temps reste logiquement possible.", true),
        o("Le voyage dans le temps est logiquement impossible", "Lewis soutient au contraire qu'il est possible."),
        o("Il peut modifier le passé", "Le passé n'est pas modifiable ; le voyageur agit de façon compatible avec lui."),
        o("Il le tue et le paradoxe disparaît", "Ce serait une contradiction."),
      ],
    },
    {
      id: "e30",
      niveau: 5,
      notions: ["emergence"],
      type: "qcm",
      question: "Pourquoi dire que « le niveau neuronal synchronisé » est une convention comme niveau d'émergence de la pensée ?",
      options: [
        o("Faute de critère indépendant pour dire à quel niveau la conscience apparaît", "Neuronal, glial, subcellulaire, mésoscopique ou quantique : rien ne tranche entre eux.", true),
        o("Parce que les neurones n'existent pas", "Ils existent ; c'est le choix du niveau qui est en cause."),
        o("Parce que la décohérence interdit toute explication", "Elle ne fait que rendre les effets quantiques inobservables dans un environnement."),
        o("Parce que la pensée est immatérielle", "L'argument ne le suppose pas."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["surnaturel", "natura"],
      type: "qcm",
      question: "Comment l'ashʿarisme comprend-il le miracle, face à la notion de préternaturel comme dérogation aux lois de la nature ?",
      options: [
        o("Dieu crée directement tout événement ; le miracle est une rupture de l'habitude (khāriq li-l-ʿāda), non la violation de lois efficientes", "Pour l'ashʿarisme les « lois » ne sont que l'habitude que Dieu suit.", true),
        o("Le miracle viole des lois causales qui s'imposent à Dieu", "Rien ne s'impose à Dieu dans cette théologie."),
        o("Le miracle n'existe pas", "La muʿjiza est admise comme preuve de la prophétie."),
        o("Le miracle est une œuvre des causes secondaires seules", "L'ashʿarisme refuse aux causes secondaires une efficacité propre."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["objet", "renouveau"],
      type: "qcm",
      question: "Barreau reproche aux philosophies de la Nature du XXe siècle d'être adossées à une théorie du moment. Que peut-on répondre ?",
      options: [
        o("Distinguer les questions durables (lieu, temps, cause, fin, origine) des réponses scientifiques provisoires", "Les questions survivent aux théories ; seules les réponses vieillissent.", true),
        o("Rattacher chaque thèse au dernier résultat scientifique pour qu'elle soit solide", "C'est exactement ce qui fait vieillir une philosophie de la Nature."),
        o("Renoncer à toute philosophie de la nature", "Ce n'est pas la conclusion de Barreau, pour qui elle renaît avec Jonas."),
        o("Nier que la science évolue", "La science évolue ; c'est la source du problème."),
      ],
    },
  ],
};
