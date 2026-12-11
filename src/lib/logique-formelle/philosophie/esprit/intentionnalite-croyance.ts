import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const intentionnaliteCroyance: Chapitre = {
  id: "intentionnalite-croyance",
  titre: "Intentionnalité, croyance et contenu mental",
  resume:
    "Ce que veut dire « porter sur quelque chose » (Brentano, Husserl, Anscombe), la psychologie populaire et la théorie de l'esprit, la nature de la croyance, l'interprétationnisme de Davidson et de Dennett, le contenu comme information (Dretske) et l'externalisme, les croyances animales, les images mentales, la pensée sans les mots, l'intention et l'action.",
  notions: [
    { id: "intentionnalite", nom: "Intentionnalité : objet intentionnel, Brentano, Husserl, Anscombe, thèse d'irréductibilité" },
    { id: "representation", nom: "Représentation mentale : véhicule, contenu, attitude ; condition de généralité (Evans)" },
    { id: "psychologie-populaire", nom: "Psychologie populaire, théorie de l'esprit, théorie-théorie et simulation, niveaux personnel et sub-personnel" },
    { id: "croyance", nom: "Croyance : attitude propositionnelle, dispositionnalisme, holisme et cercle intentionnel" },
    { id: "interpretation", nom: "Interprétationnisme : postures de Dennett, principe de charité, indétermination des contenus" },
    { id: "realisme", nom: "Réalisme modéré : motifs réels (Dennett), objection de Haugeland, position d'Engel" },
    { id: "information", nom: "Contenu et information : Dretske, fausse représentation, téléosémantique, digital et analogique" },
    { id: "individualisme", nom: "Individualisme et externalisme : contenu étroit et large, solipsisme méthodologique" },
    { id: "animaux", nom: "Croyances animales : Malcolm, Davidson, Stich, Searle" },
    { id: "images", nom: "Images mentales : analogiques (Kosslyn, Shepard) contre propositionnelles (Pylyshyn)" },
    { id: "pensee-langage", nom: "Pensée et parole intérieure : Egger, Laplane, Vygotski ; mentalité dite primitive" },
    { id: "action", nom: "Intention et action : Anscombe, raisons et causes, causalité de l'agent, niyya" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "intentionnalite",
      titre: "Intentionnalité et représentation",
      blocs: [
        {
          b: "p",
          t: "Le chapitre d'introduction a posé les questions du domaine ; les chapitres sur l'âme et sur les théories physicalistes ont traité du rapport de l'esprit au corps. Ici, on s'intéresse à un trait plus discret et peut-être plus déroutant : les états d'esprit **portent sur** quelque chose. Tu crains un orage, tu désires un thé, tu crois que Paris est une grande ville : à chaque fois, ton état est tourné vers autre chose que lui-même. Une pierre est lourde, chaude ou tombée, mais elle n'est « à propos » de rien. C'est ce mystère de l'à-propos, puis ses conséquences sur la croyance, sur l'interprétation d'autrui, sur le contenu, sur les animaux, les images, la pensée sans mots et l'action, que le chapitre déroule.",
        },
        {
          b: "def",
          titre: "intentionnalité",
          t: [
            "L'**intentionnalité** est la propriété qu'ont les états mentaux d'être dirigés vers quelque chose, de porter sur un objet, de **viser** un état de choses : croire que Paris est belle, craindre un fantôme, désirer une licorne. L'objet visé s'appelle l'**objet intentionnel** ; ce qu'on pense de lui, le **contenu**.",
            "Le mot vient de Franz Brentano (*Psychologie du point de vue empirique*, 1874), qui en fit la marque du mental : tout phénomène psychique, et lui seul, contient en lui-même un objet de façon intentionnelle (Brentano parle d'« inexistence intentionnelle », c'est-à-dire d'existence *dans* l'esprit). Fisette et Poirier (*Philosophie de l'esprit : état des lieux*, 2000) en font l'un des trois grands problèmes du domaine, avec la rationalité et la conscience.",
          ],
        },
        {
          b: "piege",
          titre: "Intentionnalité n'est pas intention",
          t: "En français, le piège est lexical. L'**intention** d'agir (j'ai l'intention de partir demain) est un état parmi d'autres, étudié à la dernière section. L'**intentionnalité**, elle, est un trait de *tous* les états mentaux (croire, craindre, voir, désirer), y compris de ceux qui n'ont rien d'une intention : ma crainte du fantôme n'est l'intention de rien. Un état est intentionnel quand il est « à propos de » quelque chose, non quand il est voulu.",
        },
        {
          b: "histoire",
          titre: "D'Avicenne à Brentano",
          t: "Brentano reprend un vocabulaire scolastique : les médiévaux parlent de l'*esse intentionale* de la forme connue, par opposition à son *esse naturale* dans la chose. On admet généralement que le latin *intentio* rend, dans les traductions d'Avicenne (Ibn Sīnā), le terme arabe *maʿnā* (ce qui est visé, le sens, la « notion » saisie par l'âme). La tradition de langue arabe a donc compté parmi les voies par lesquelles la notion est arrivée à Brentano. La logique du manṭiq distingue de son côté la simple conception d'un contenu (*taṣawwur*) de l'assentiment qu'on lui donne (*taṣdīq*) : on y reviendra à propos de la croyance.",
        },
        { b: "h", t: "Trois marques de l'intentionnalité" },
        {
          b: "cartes",
          items: [
            { titre: "Objet inexistant", t: "On peut craindre un fantôme, chercher la fontaine de jouvence, désirer une licorne, sans que rien de tel existe. Un état intentionnel peut porter sur ce qui n'est pas ; ce n'est pas le cas d'une relation physique (on ne peut pas frapper un fantôme qui n'existe pas)." },
            { titre: "Aspect", t: "On vise un objet *sous un certain aspect*. Œdipe veut épouser Jocaste ; il ne veut pas épouser sa mère, alors que Jocaste est sa mère. Le même objet, visé autrement, fait un autre état." },
            { titre: "Contenu évaluable", t: "Un état intentionnel peut être vrai ou faux (croyance), satisfait ou non (désir), accompli ou non (intention). Cette dimension normative sépare le mental d'un simple effet physique." },
          ],
        },
        {
          b: "rem",
          titre: "Contextes opaques",
          t: "La deuxième marque a une traduction logique : dans une phrase comme « Œdipe croit que Jocaste est belle », on ne peut pas remplacer « Jocaste » par « la mère d'Œdipe » sans risque pour la vérité. Ces contextes sont dits **opaques** ; ils sont traités avec leur logique au chapitre « Paradoxes du savoir » (logique épistémique) et, pour les modalités, au chapitre « La logique modale du premier ordre » (logique modale). Le présent chapitre n'y revient pas : il étudie ce que les états d'esprit sont, non la logique de leur description.",
        },
        { b: "h", t: "Voir : transparence et intensionnalité (Anscombe)" },
        {
          b: "p",
          t: "G. E. M. Anscombe (« The Intentionality of Sensation », 1965) montre que même la perception a ce caractère. Les verbes de perception se comportent tantôt comme des verbes transparents, tantôt comme des verbes d'attitude.",
        },
        {
          b: "ex",
          titre: "La fille du proviseur",
          t: [
            "**Emploi transparent.** Lucas voit Marie partir ; Marie est la fille du proviseur ; donc Lucas voit la fille du proviseur partir. L'inférence passe : on substitue des termes qui désignent la même personne.",
            "**Emploi intensionnel.** Lucas voit la fille du proviseur *en minijupe* ; la minijupe est en fait un short ; il ne s'ensuit pas que Lucas voie la fille du proviseur en short. Ici le verbe décrit la manière dont la chose lui apparaît, et la substitution échoue. Le verbe « sembler » (« elle me semble F ») est toujours de ce type.",
            "Leçon : le contenu d'une sensation, la façon dont quelque chose apparaît à quelqu'un, est intensionnel ; la sensation a donc une forme d'intentionnalité, ce que Brentano soutenait déjà.",
          ],
        },
        { b: "h", t: "Husserl : noèse et noème" },
        {
          b: "def",
          titre: "noèse et noème",
          t: [
            "Chez Husserl (*Idées directrices pour une phénoménologie pure*, vol. I, 1913), la **noèse** est l'acte de penser (percevoir, juger, imaginer), et le **noème** le contenu visé dans cet acte, tel qu'il est visé. Les deux sont corrélatifs : pas de noèse sans noème, pas de noème sans noèse. Le **noétique** désigne le champ de la pensée, au sens des actes.",
            "Les interprètes discutent de la nature du noème : pour Dagfinn Føllesdal (1969), il ressemble au sens fregéen ; pour d'autres, il est l'objet tel qu'il apparaît. Pour ce cours, retiens l'idée centrale : l'acte et son contenu visé sont inséparables.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Penser, c'est toujours penser à quelque chose (thèse de la corrélation).",
            "Même penser « rien » est penser à quelque chose : l'idée de rien est déjà un contenu, donc un noème.",
            "Donc il n'y a pas de pensée sans objet visé.",
          ],
        },
        {
          b: "p",
          t: "**Objection** : ne peut-on penser sans contenu précis, dans une sorte de vide intentionnel (un moment d'absence, d'angoisse sans objet) ? **Réponse** de la tradition brentanienne : un tel état n'est pas dépourvu d'objet, il en a un indéterminé ; et si l'état n'a vraiment aucun contenu, il n'est pas un état *intentionnel* (certaines sensations de fond, comme un mal de dos, semblent dans ce cas, ce qui limite la thèse de Brentano).",
        },
        {
          b: "ex",
          titre: "Objets inexistants : Meinong et le kalām",
          t: "Comment viser ce qui n'existe pas ? Alexius Meinong (1904) répond que l'objet inexistant a pourtant un être de « donné » ; Russell lui oppose sa théorie des descriptions. Le kalām a connu un débat proche : les muʿtazilites de Baṣra soutenaient que le non-existant (*maʿdūm*) est une « chose » (*shayʾ*), parce qu'on peut le connaître, le viser et en parler, ce que les ashʿarites refusent pour sauvegarder le fait que seul ce qui existe est une chose. Les falāsifa, eux, parlent d'une **existence mentale** (*wujūd dhihnī*) des formes pensées. Aucune de ces réponses n'est neutre sur la métaphysique de Dieu et de la création ; elles sont reprises dans les domaines « Métaphysique » et « Philosophie de la nature ».",
        },
        {
          b: "thm",
          nom: "Thèse de Brentano-Chisholm",
          t: "Brentano affirmait que l'intentionnalité marque tous les phénomènes mentaux et eux seuls. Roderick Chisholm (*Perceiving*, 1957) en tire une thèse de **langage** : les phrases qui décrivent des états intentionnels ne se laissent pas traduire dans un vocabulaire purement physique, ni même dans le vocabulaire du comportement. Si c'est vrai, l'intentionnel est **irréductible** au non-intentionnel. Cette thèse est le point de départ de toute discussion sur la naturalisation (voir le chapitre « Identité, fonctionnalisme et causalité mentale »).",
        },
        { b: "h", t: "La représentation mentale" },
        {
          b: "def",
          titre: "représentation mentale",
          t: [
            "Une **représentation mentale** est un état ou une structure interne qui tient lieu d'une chose du monde et en porte le contenu : image, concept, proposition. Le **représentationalisme** est la thèse, d'origine cartésienne, que l'esprit connaît le monde en se le représentant ; il a pour cible, depuis, la critique du « théâtre intérieur » (voir « Âme, corps et dualisme »).",
            "Trois éléments se distinguent dans toute représentation : un **véhicule** (ce qui porte le contenu : un état du cerveau, un mot, un dessin), un **contenu** (ce qui est représenté, sous un aspect), une **attitude** (la façon dont le sujet se rapporte à ce contenu : croire, craindre, supposer).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Véhicule", t: "Le support : un schéma neuronal, une phrase du mentalais (voir « Cognitivisme, calcul et langage de la pensée »), une image. Deux véhicules différents peuvent avoir le même contenu." },
            { titre: "Contenu", t: "Ce qui est représenté et peut être vrai ou faux. « Il pleut » et « Il pleut » dans deux têtes : même contenu." },
            { titre: "Attitude", t: "Croire que p, désirer que p, craindre que p : même contenu, attitudes distinctes. C'est le couple que le manṭiq range sous *taṣawwur* (concevoir le contenu) et *taṣdīq* (assentir à lui) ; voir « Concept et jugement » (logique arabe classique)." },
          ],
        },
        {
          b: "p",
          t: "**La question centrale** : comment une structure physique peut-elle avoir un contenu, c'est-à-dire porter sur quelque chose et pouvoir être vraie ou fausse ? C'est le problème de la **naturalisation de l'intentionnalité**. Les réponses qu'on étudiera sont l'interprétationnisme (section 4), la théorie informationnelle et la téléosémantique (section 5), et le langage de la pensée (autre chapitre).",
        },
        {
          b: "def",
          titre: "condition de généralité (Evans)",
          t: "Gareth Evans (*The Varieties of Reference*, 1982) pose que penser « a est F » suppose la capacité de penser a et F **séparément** : si tu peux penser que Lucie est ingénieure, tu dois pouvoir penser que Lucie est violoniste, et que Hugo est ingénieur. La pensée est ainsi **structurée** : composée de concepts qu'on recombine. Cette condition vaut pour les concepts et pour les contenus de croyance ; elle est un argument contre l'idée qu'une pensée serait une simple réaction globale à une situation.",
        },
        {
          b: "retenir",
          t: [
            "L'intentionnalité est la propriété qu'ont les états mentaux de porter sur un objet, réel ou non ; elle ne se confond pas avec l'intention d'agir.",
            "Ses marques : objet possiblement inexistant, aspect (opacité), contenu évaluable.",
            "Husserl : l'acte (noèse) et son contenu visé (noème) sont corrélatifs ; Anscombe : même voir peut être intensionnel.",
            "Thèse de Brentano-Chisholm : l'intentionnel est irréductible au non-intentionnel.",
            "Une représentation distingue véhicule, contenu et attitude ; la condition de généralité de Evans exige une pensée structurée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "psychologie-populaire",
      titre: "La psychologie populaire",
      blocs: [
        {
          b: "p",
          t: "Chaque jour, tu expliques et tu prédis ce que font les gens : *elle a pris le chemin le plus long parce qu'elle voulait éviter les travaux et croyait la rue barrée*. Tu n'as pas besoin pour cela de neurologie. Ce savoir spontané est le point de départ de toute philosophie de l'esprit, car c'est lui qu'on cherche à justifier, à corriger ou à éliminer.",
        },
        {
          b: "def",
          titre: "psychologie populaire (psychologie du sens commun)",
          t: [
            "La **psychologie populaire** (en anglais *folk psychology*) est le schème conceptuel quotidien par lequel nous décrivons, expliquons et prédisons le comportement d'autrui et le nôtre en l'attribuant à des **croyances** et à des **désirs**.",
            "La **thèse croyance-désir** en est le schéma de base : on explique une action en indiquant ce que l'agent *voulait* et ce qu'il *croyait* qui pouvait l'y conduire. Fisette et Poirier voient en elle la délimitation même du champ de la philosophie de l'esprit contemporaine.",
          ],
        },
        {
          b: "ex",
          titre: "Le parapluie",
          t: "« Léa a ouvert son parapluie parce qu'elle croyait qu'il allait pleuvoir et qu'elle ne voulait pas être mouillée. » Croyance : *il va pleuvoir*. Désir : *rester sèche*. Une troisième croyance, discrète, est supposée : *ouvrir le parapluie protège de la pluie*. Exercice mental : donne l'explication croyance-désir de ton dernier détour en chemin, et identifie la croyance et le désir.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "p", "q"],
          conclusion: "r",
          legende: "p : Léa croit qu'il va pleuvoir ; q : Léa veut rester sèche ; r : Léa ouvre son parapluie. La première prémisse est une généralisation « toutes choses égales par ailleurs ».",
        },
        {
          b: "piege",
          titre: "Une loi qui admet des exceptions",
          t: "La généralisation « qui croit qu'il va pleuvoir et veut rester sec ouvre son parapluie » n'est vraie que **toutes choses égales par ailleurs** : si Léa n'a pas de parapluie, si elle croit qu'il vaut mieux courir, si un autre désir plus fort l'emporte, l'effet manque. Les lois de la psychologie populaire sont des lois **cp** (*ceteris paribus*). On ne s'en étonne pas : la question est de savoir si une telle souplesse les disqualifie comme lois (position éliminativiste, voir « Identité, fonctionnalisme et causalité mentale ») ou si elle est la forme normale d'une science spéciale.",
        },
        { b: "h", t: "Théorie ou savoir-faire ?" },
        {
          b: "cartes",
          items: [
            { titre: "Une théorie", t: "Sellars (« Empiricism and the Philosophy of Mind », 1956, mythe de Jones) et Lewis (1972) : les termes mentaux sont des termes théoriques, introduits pour expliquer le comportement. Conséquence : la théorie est révisable, et peut être fausse (Churchland)." },
            { titre: "Un savoir-faire normatif", t: "Wittgenstein, Ryle, souvent Dennett : attribuer des états est une pratique d'interprétation, gouvernée par des normes de rationalité, non une explication causale concurrente de la science. Conséquence : elle ne peut être « réfutée » comme une théorie." },
          ],
        },
        {
          b: "p",
          t: "Engel (*Introduction à la philosophie de l'esprit*, ch. 2 et 3) se demande donc : donne-t-elle de vraies explications causales, ou des pseudo-explications qu'une science remplacera ? et sur quelles procédures attribue-t-on des états mentaux à autrui ? La section suivante répond avec la psychologie du développement.",
        },
        { b: "h", t: "La théorie de l'esprit" },
        {
          b: "def",
          titre: "théorie de l'esprit",
          t: "La **théorie de l'esprit** (*theory of mind*) est la capacité d'attribuer à autrui des états mentaux distincts des siens. L'expression vient de David Premack et Guy Woodruff (« Does the chimpanzee have a theory of mind? », 1978) ; elle est développée chez l'enfant par Alan Leslie (1987) et Josef Perner (*Understanding the Representational Mind*, 1991).",
        },
        {
          b: "ex",
          titre: "Le test de la fausse croyance",
          t: [
            "Maxi range son chocolat dans un placard bleu et sort. Pendant son absence, sa mère le déplace dans un placard vert. Maxi revient : où va-t-il chercher ? Un adulte répond : *dans le bleu*, parce que Maxi **croit** que le chocolat y est, même si c'est faux. Les enfants d'environ quatre ans réussissent ; les plus jeunes répondent *dans le vert*, comme s'ils ne distinguaient pas ce que Maxi croit de ce qui est.",
            "Le test a été conçu par Wimmer et Perner (1983) sur une suggestion venue de la discussion de l'article de Premack et Woodruff, notamment de Dennett (« Beliefs about Beliefs », *Behavioral and Brain Sciences*, 1978), qui y proposa de faire prédire à l'enfant la conduite d'un personnage dont la croyance est fausse. Baron-Cohen, Leslie et Frith (1985) l'ont appliqué à des enfants autistes (test dit de Sally et Anne), dont beaucoup échouent à un âge où les autres réussissent.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Théorie-théorie", t: "Pour attribuer des états mentaux, l'enfant (puis l'adulte) applique une théorie du fonctionnement de l'esprit, acquise par l'expérience ou innée (Leslie, Perner, Gopnik)." },
            { titre: "Simulation", t: "On se met à la place d'autrui, en utilisant sa propre psychologie comme modèle : Gordon, Heal, Goldman. L'idée a un ancêtre en histoire : Collingwood parle de « revivre » la pensée des acteurs du passé." },
          ],
        },
        {
          b: "rem",
          titre: "Qui utilise sa propre psychologie comme modèle d'autrui ?",
          t: "C'est la simulation. La théorie-théorie suppose au contraire qu'on applique une doctrine générale, comme un physicien. Des modèles mixtes existent. Certains auteurs invoquent les neurones miroirs en faveur de la simulation ; l'interprétation de ces résultats reste discutée.",
        },
        {
          b: "rem",
          titre: "Lectures sur l'esprit de l'enfant",
          t: "Pour la psychologie du développement, la bibliographie d'Engel cite : J. W. Astington, P. L. Harris et D. R. Olson (dir.), *Developing Theories of Mind* (1988) ; A. Leslie (1987 ; 1988) ; J. Perner, *Understanding the Representational Mind* (1991) ; P. L. Harris sur la compréhension enfantine des émotions.",
        },
        { b: "h", t: "Niveau personnel et niveau sub-personnel" },
        {
          b: "def",
          titre: "personnel / sub-personnel",
          t: "Daniel Dennett (*Content and Consciousness*, 1969) distingue deux niveaux d'explication. Au **niveau personnel**, on attribue à la *personne* des croyances, des désirs, des intentions : c'est le niveau de la psychologie populaire. Au **niveau sub-personnel**, on décrit des mécanismes de traitement (neurones, calculs) qui ne sont ni des croyances ni des désirs de la personne. Dans *The Intentional Stance* (1987), la théorie des systèmes intentionnels est présentée comme une théorie de la **compétence** (ce que le système doit être capable de faire), la psychologie cognitive sub-personnelle comme une théorie de la **performance** (comment il s'y prend) ; ce partage réinterprète les niveaux de Marr, présentés au chapitre « Cognitivisme, calcul et langage de la pensée ».",
        },
        {
          b: "piege",
          t: "Dire que ton cerveau « croit » ou « calcule » mélange les niveaux : la personne croit ; ses aires visuelles traitent de l'information. Confondre les deux est l'erreur que Bennett et Hacker ont nommée « sophisme méréologique » (*Philosophical Foundations of Neuroscience*, 2003).",
        },
        {
          b: "retenir",
          t: [
            "La psychologie populaire explique l'action par croyances et désirs ; ses lois sont des lois *ceteris paribus*.",
            "Question ouverte : théorie révisable ou savoir-faire normatif.",
            "La théorie de l'esprit (Premack et Woodruff, 1978) se teste par la fausse croyance, vers quatre ans ; deux modèles : théorie-théorie et simulation.",
            "Niveau personnel (la personne a des croyances) et niveau sub-personnel (mécanismes) : ne pas les confondre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "croyance",
      titre: "La croyance",
      blocs: [
        {
          b: "p",
          t: "La croyance est l'état d'esprit **paradigmatique** : c'est celui dont on part pour comprendre les autres. Elle est aussi le plus familier : tu crois qu'il pleut, que ton ami est sincère, que 7 est premier. Ce que le domaine « Théorie de la connaissance » étudie, c'est la croyance **vraie et justifiée** (voir le chapitre « Savoir, croyance, vérité : définir la connaissance ») ; ici, on la prend comme un état de l'esprit parmi d'autres, et l'on demande ce qu'elle est.",
        },
        {
          b: "def",
          titre: "attitude propositionnelle",
          t: "Une **attitude propositionnelle** est un état mental qui relie un sujet à un contenu exprimé par une proposition (« que p ») : croire que p, désirer que p, craindre que p, espérer que p, savoir que p. La croyance est celle de ces attitudes par laquelle on **tient pour vrai** son contenu.",
        },
        {
          b: "def",
          titre: "croyance",
          t: [
            "Croire que p, c'est, dans le sens courant, tenir p pour vrai. Trois traits la caractérisent. Elle **vise la vérité** : une croyance est correcte si son contenu est vrai, et l'on ne peut pas décider de croire ce qu'on tient pour faux (Williams, « Deciding to Believe », 1970). Elle admet des **degrés** : on croit plus ou moins fermement (Ramsey, 1926, a fondé là-dessus la théorie des degrés de croyance). Elle peut être **latente** : tu crois que Paris est en France même quand tu n'y penses pas.",
            "Dans les langues de la tradition islamique, le français « croyance » recouvre des mots distincts : *iʿtiqād* (conviction), *ẓann* (opinion probable), *yaqīn* (certitude), *īmān* et *taṣdīq* (assentiment, foi). Leur hiérarchie relève de la théorie de la connaissance (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »).",
          ],
        },
        {
          b: "ex",
          titre: "Croyance et désir : la direction d'ajustement",
          t: "Anscombe (*Intention*, 1957, § 32) compare un homme qui fait ses courses avec une liste et un détective qui note ce que l'homme achète. Si la liste et les achats ne concordent pas, c'est le **détective** qui a fait une erreur et corrige son relevé, alors que, pour l'acheteur, c'est l'**achat** qui est fautif. La croyance doit s'ajuster au monde (de l'esprit vers le monde) ; le désir demande que le monde s'ajuste à lui. La notion est reprise par Searle au chapitre « Actes de langage, implicature et communication » ; ici, elle fournit la différence de nature entre croire et désirer.",
        },
        {
          b: "rem",
          titre: "Croire et affirmer",
          t: "On ne peut guère dire sans bizarrerie « il pleut, mais je ne le crois pas » : c'est le paradoxe de Moore, traité avec la logique de la croyance aux chapitres « La croyance » et « Paradoxes du savoir » (logique épistémique). Le fait qu'on ne puisse pas l'asserter montre que croire est lié à l'assertion sincère.",
        },
        { b: "h", t: "Que sont les croyances ? Quatre réponses" },
        {
          b: "cartes",
          items: [
            { titre: "Représentationnelle", t: "Croire que p, c'est être en relation avec une représentation mentale de p, dont l'effet causal dépend de sa forme (Fodor). Voir « Cognitivisme, calcul et langage de la pensée »." },
            { titre: "Dispositionnelle", t: "Croire que p, c'est être disposé à agir, à dire, à inférer comme si p (Ryle, Braithwaite, Price)." },
            { titre: "Interprétative", t: "Croire que p, c'est être un système dont la meilleure interprétation lui attribue la croyance que p (Davidson, Dennett) : section 4." },
            { titre: "Éliminativiste", t: "Il n'y a pas de croyances au sens commun ; le terme sera supprimé par une science plus avancée (Churchland) : voir « Identité, fonctionnalisme et causalité mentale »." },
          ],
        },
        { b: "h", t: "Le dispositionnalisme" },
        {
          b: "def",
          titre: "dispositionnalisme",
          t: [
            "Le **dispositionnalisme** (ou théorie dispositionnelle de la croyance) identifie la croyance à un faisceau de **dispositions** : croire que la glace est fine, c'est être disposé à ne pas s'y aventurer, à avertir les autres, à s'étonner si quelqu'un y court, à dire que « la glace est fine ». Défenseurs : Braithwaite (« The Nature of Believing », 1932-1933), Ryle (*The Concept of Mind*, 1949), H. H. Price (*Belief*, 1969). La version simple dit : croire que p, c'est être disposé à agir comme si p. Des versions plus complexes existent (Engel en propose une en 1983).",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Objection de dépendance.** Une disposition à agir dépend d'autres états : on n'agit comme si la glace était fine que si l'on *désire* la traverser. Une croyance sans désir n'a aucun effet, et un désir sans croyance non plus ; la définition de la croyance renvoie donc au désir.",
            "**Objection d'inertie.** Beaucoup de croyances (que la guerre de Cent Ans a duré plus de cent ans, qu'il existe des nombres premiers au-delà de mille) n'ont aucun effet sur ma conduite.",
            "**Objection de latence.** On distingue le jugement actuel (*occurrent*) de la croyance durable ; le dispositionnalisme rend bien le second, mal le premier.",
          ],
        },
        { b: "h", t: "Le cercle intentionnel et le holisme" },
        {
          b: "p",
          t: "Chisholm (années 1950, en particulier *Perceiving*, 1957) a fait de la dépendance mutuelle de la croyance et du désir un trait de l'intentionnel : on ne peut définir un état mental sans en citer d'autres, la croyance par le désir, le désir par la croyance, et l'on ne sort pas du **cercle intentionnel**. Davidson (« Mental Events », 1970) en a tiré le **holisme du mental**, défini au chapitre « Qu'est-ce que la philosophie de l'esprit ? » : on n'attribue pas une croyance isolément. Le cercle est l'un des signes de l'irréductibilité de l'intentionnel (section 1) : il interdit de définir la croyance en termes de comportement seul, puisque le comportement dépend de désirs eux-mêmes intentionnels.",
        },
        {
          b: "rem",
          titre: "Un holisme peut-il garder l'analytique et le synthétique ?",
          t: "Engel signale une difficulté pour tout holisme (note de son chapitre 2). Pour éviter qu'un seul changement de croyance ne bouleverse tout le réseau, on voudrait un principe de séparation entre les croyances qui comptent localement et celles qui engagent l'ensemble ; or soutenir qu'aucun principe de ce genre n'existe est postuler ce qui est en question (pétition de principe). Et dès qu'on distingue des croyances « centrales » et d'autres « tacites » ou périphériques, on réintroduit la distinction analytique/synthétique que tout holisme rejette (Quine) : certaines croyances fixeraient le sens, d'autres seulement l'information. Engel traite le cas des constantes logiques (¬, ∧, ∨, →) : leur sens est-il fixé par leurs règles d'inférence (analytique) ou par leur rôle dans la théorie tout entière (holisme) ? Fodor et Lepore (*Holism: A Shopper's Guide*, 1992) soutiennent de leur côté que le holisme rend impossible le partage de croyances. La question reste ouverte.",
        },
        {
          b: "retenir",
          t: [
            "Une attitude propositionnelle relie un sujet à un contenu ; croire, c'est tenir pour vrai, avec une direction d'ajustement de l'esprit vers le monde.",
            "Dispositionnalisme : croire, c'est être disposé à agir, dire, inférer ; l'objection majeure est la dépendance à l'égard des désirs.",
            "Le cercle intentionnel (Chisholm) et le holisme (Davidson) montrent qu'on ne définit pas la croyance isolément.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "interpretationnisme",
      titre: "Interprétationnisme et posture intentionnelle",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qui fait qu'il est **vrai** que Marie croit qu'il pleut ? Une réponse cherche une chose dans sa tête (une phrase du mentalais, un état neuronal). L'**interprétationnisme** en propose une autre : c'est vrai en vertu de la meilleure interprétation de Marie.",
        },
        {
          b: "def",
          titre: "interprétationnisme",
          t: [
            "L'**interprétationnisme** (Davidson, Dennett) tient trois thèses. (1) Un **monisme ontologique** : les événements mentaux sont identiques à des événements physiques (identité d'occurrences). (2) Pas de **réduction de types** : les propriétés mentales ne se réduisent pas aux propriétés physiques (anomalisme, voir « Identité, fonctionnalisme et causalité mentale »). (3) Les **contenus** ne sont pas lisibles dans le cerveau : ils sont **attribués** par un interprète qui suit des contraintes de rationalité, dont le principe de charité.",
            "Ces états mentaux sont réels, mais leur contenu dépend du point de vue d'un interprète. Il n'y a pas, dans le cerveau, de « texte » à déchiffrer, ce qui est dirigé contre le langage de la pensée.",
          ],
        },
        {
          b: "histoire",
          titre: "Trois jalons",
          t: "Quine (*Word and Object*, 1960) pose que la traduction radicale d'une langue inconnue est **indéterminée** (voir le domaine « Philosophie du langage », chapitre « Langage, pensée, cognition et traduction »). Davidson (« Radical Interpretation », 1973) en fait une méthode pour attribuer croyances et significations conjointement. Dennett (« Intentional Systems », 1971 ; *The Intentional Stance*, 1987) généralise : attribuer des croyances et des désirs est une stratégie de prédiction applicable à tout système.",
        },
        { b: "h", t: "Les trois postures de Dennett" },
        {
          b: "cartes",
          items: [
            { titre: "Posture physique", t: "On prédit par la constitution et les lois de la physique : si je lâche cette pierre, elle tombera. Elle marche toujours, mais devient impraticable pour un système complexe." },
            { titre: "Posture fonctionnelle (du plan, *design*)", t: "On prédit par ce pour quoi le système est conçu : le réveil sonnera à l'heure réglée. Elle suppose une fonction, due à la conception ou à l'évolution." },
            { titre: "Posture intentionnelle", t: "On traite le système comme un agent rationnel doté de croyances et de désirs, et l'on prédit ce qu'un tel agent ferait : l'ordinateur d'échecs « veut » prendre la dame et « croit » que tu vas jouer le cavalier." },
          ],
        },
        {
          b: "def",
          titre: "posture intentionnelle (système intentionnel)",
          t: "Adopter la **posture intentionnelle** envers un système, c'est lui attribuer, d'après sa place dans le monde et sa fonction, les croyances qu'il *devrait* avoir et les désirs qu'il *devrait* avoir, puis prédire qu'il agira pour satisfaire ses désirs au vu de ses croyances. Un système dont le comportement se prédit bien ainsi est un **système intentionnel**. Un thermostat peut en être un (McCarthy l'avait dit des machines en 1979) ; Dennett admet qu'il y en a de degrés : le thermostat n'a que des croyances très pauvres.",
        },
        {
          b: "piege",
          titre: "« Fiction commode » ?",
          t: "On résume parfois Dennett par : les croyances n'existent pas, ce sont des façons de parler. Ce n'est pas sa thèse : les états sont réels, les régularités qu'il repère aussi ; ce qui dépend de l'interprète, c'est le **contenu fin** qu'on leur attribue. Dennett lui-même se dit parfois « réaliste modéré ». L'étiquette d'instrumentalisme reste contestée.",
        },
        { b: "h", t: "Le principe de charité" },
        {
          b: "def",
          titre: "principe de charité",
          t: "Le **principe de charité** (Quine ; Davidson ; Grandy, 1973, parle de principe d'*humanité*) prescrit d'interpréter autrui en lui prêtant **le plus de rationalité possible**, c'est-à-dire des croyances en grande partie vraies et cohérentes. Pour Davidson, il est **constitutif** : sans cette hypothèse de fond, on n'aurait aucun moyen d'identifier ni le désaccord ni l'erreur d'autrui. La charité est en outre **normative** : la rationalité qu'on prête à l'autre est celle que nous mesurons à nos propres normes.",
        },
        {
          b: "p",
          t: "Limites. La charité n'est pas la crédulité : on cherche à rendre l'autre intelligible, non à l'approuver en tout. Une erreur est bien attribuable, quand on peut l'expliquer (un défaut d'information, une illusion). La charité maximale (« il a raison en tout ») est un absurde ; Davidson parle de rendre autrui le plus intelligible possible.",
        },
        {
          b: "rem",
          titre: "Apologétique : la rationalité des croyants",
          t: "Le principe de charité a une portée directe pour le dialogue religieux : interpréter un croyant (ou un incroyant) comme irrationnel d'emblée est une faute de méthode, et pas seulement une impolitesse. Il commande d'abord de chercher les raisons que l'autre peut avoir. Il ne dit rien de la vérité de ses croyances : il règle l'**interprétation**, non la preuve. Le débat sur la mentalité des peuples dits « primitifs » (section 8) en est l'illustration classique.",
        },
        { b: "h", t: "L'indétermination des contenus" },
        {
          b: "p",
          t: "Dans la conclusion de son manuel, Engel construit un argument contre la naturalisation des contenus, qui s'appuie sur ces idées.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un contenu de croyance est attribué par interprétation.",
            "Plusieurs interprétations également adéquates à tout le comportement sont possibles : que Marie croie que la *citrouille*, la *courge* ou le *potiron* a grossi, que Paul croie que le *carrosse*, la *diligence* ou le *pousse-pousse* va partir, peut être indifférent pour tout ce qu'elle ou il fera.",
            "Aucune loi ne relie un contenu intentionnel fin à un état physique distinct.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : les contenus fins ne sont pas naturalisables. On peut donc être **antiréaliste** quant à leur détermination précise, tout en restant **réaliste** quant à l'état de croyance lui-même : Cendrillon croit bien quelque chose de la citrouille (qu'elle ne se changera pas en carrosse), même si la description exacte de ce contenu est ouverte.",
        },
        {
          b: "p",
          t: "Pour retrouver la prémisse manquante : si l'on avait une loi psychophysique stricte entre contenus et états, l'argument tomberait. C'est précisément ce que l'anomalisme de Davidson exclut. Réponses possibles : la téléosémantique (section 5) affirme que la fonction biologique fixe le contenu ; Davidson répond que l'indétermination est **inoffensive**, comme le choix d'une échelle de température : on mesure la même chose avec d'autres nombres.",
        },
        { b: "h", t: "Réalisme et motifs réels" },
        {
          b: "def",
          titre: "motif réel (*real pattern*)",
          t: "Dennett (« Real Patterns », *Journal of Philosophy*, 1991) soutient que les croyances sont des **motifs réels** : des régularités objectives, qui sont là pour qui sait les repérer, mais qui ne se voient qu'à un certain niveau de description. Des Martiens laplaciens, qui prédiraient tout par la physique, manqueraient pourtant ce que nous voyons en parlant de croyances : ils n'expliqueraient pas pourquoi des mouvements physiquement très différents sont des façons de « retirer de l'argent ». Le motif est réel, sans être réductible à un état physique unique.",
        },
        {
          b: "p",
          t: "**Objection de Haugeland** (« Pattern and Being », 1993) : sont-ils objectifs, ou relatifs à l'interprète ? Dennett y a répondu dans le même recueil (*Dennett and His Critics*). Peter Smith (« Modest Reductions and the Unity of Science », 1992) discute de son côté ce qu'est une réduction « modeste ». Le débat est ouvert : un motif est-il réel parce qu'il est **prédictivement utile**, ou parce qu'il est dans la nature des choses, indépendamment des interprètes ?",
        },
        {
          b: "rem",
          titre: "La position d'Engel",
          t: "Engel conclut sa conclusion par une position moyenne : **réalisme** à l'égard des « trames », les états de croyance, et **antiréalisme** à l'égard des contenus fins. L'indétermination et le holisme des contenus font désespérer les éliminativistes de la psychologie populaire, mais réjouissent ceux qui tiennent à la **créativité** de l'esprit : les contenus sont productifs et créatifs, tandis que les états qui les portent se répètent d'un cas à l'autre. Les contenus **surviennent** (voir « Identité, fonctionnalisme et causalité mentale ») sur des états répétitifs, sans leur être identiques. Engel avoue sa sympathie pour l'interprétationnisme, tout en précisant qu'il n'a pas plus de chances d'être correct que les autres positions, ni moins : il subit les mêmes tensions que les rivales.",
        },
        {
          b: "rem",
          titre: "Apologétique : liberté et agent",
          t: "L'interprétationnisme place l'agent au centre : attribuer des raisons à quelqu'un, c'est le traiter comme responsable de ce qu'il fait, ce qui s'accorde avec l'idée musulmane de l'être doté d'intellect (*ʿaql*) et assigné à la responsabilité (*taklīf*). Mais il n'en démontre ni la liberté ni l'immatérialité de l'âme : ce sont d'autres chapitres (« Âme, corps et dualisme » ; « Âme et volonté dans la tradition islamique »).",
        },
        {
          b: "retenir",
          t: [
            "Interprétationnisme : états réels, contenus attribués par un interprète qui suit des contraintes de rationalité (charité).",
            "Trois postures de Dennett : physique, fonctionnelle, intentionnelle.",
            "Charité : prêter à l'autre le plus de rationalité possible ; elle règle l'interprétation, non la preuve.",
            "Indétermination des contenus fins ; réalisme des états, antiréalisme des contenus fins (Engel).",
            "Motifs réels (Dennett, 1991) ; objection de Haugeland : objectifs ou relatifs à l'interprète ?",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "contenu-information",
      titre: "Contenu, information et individualisme",
      blocs: [
        {
          b: "p",
          t: "Une alternative à l'interprétationnisme veut que le contenu soit un fait **naturel**, mesurable. La plus influente de ces théories repose sur l'information.",
        },
        { b: "h", t: "La théorie informationnelle de Dretske" },
        {
          b: "def",
          titre: "théorie informationnelle du contenu",
          t: [
            "Fred Dretske (*Knowledge and the Flow of Information*, 1981) soutient qu'un état **porte l'information que p** s'il covarie de façon fiable avec p : la fumée indique le feu, les cernes d'un tronc indiquent son âge, le thermomètre la température. Plus exactement : le signal r porte l'information que s est F quand, étant donné r (et ce que l'on sait déjà), la probabilité que s soit F est égale à 1. Cette « signification naturelle » (au sens de Grice, 1957) ne suppose aucun esprit.",
            "Le **contenu mental** est alors, selon Dretske, l'information que l'état a pour **fonction** d'indiquer : le contenu de la croyance « un renard approche » est l'information qu'elle est chargée de porter, fixée par l'apprentissage ou l'évolution (*Explaining Behavior*, 1988).",
          ],
        },
        {
          b: "p",
          t: "**Le problème de la fausse représentation** (*misrepresentation*). Si un état porte l'information que p seulement quand p est le cas, comment peut-il porter un contenu *faux* ? Or une croyance fausse est une croyance : un thermomètre déréglé reste un thermomètre, même quand il indique mal. Dretske répond par la **fonction** : un état est le représentant de F parce qu'il a été sélectionné (par l'évolution ou l'apprentissage) pour indiquer F ; il peut donc le faire mal, quand les conditions s'écartent des conditions normales.",
        },
        {
          b: "liste",
          items: [
            "**Problème de la disjonction** (Fodor, *Psychosemantics*, 1987). Si des vaches et, dans la pénombre, des chevaux causent le même état, son contenu est-il « vache », « cheval », ou « vache ou cheval » ? Dans ce dernier cas, aucune erreur n'est possible. Fodor propose une dépendance asymétrique : les chevaux ne causent l'état que parce que les vaches le causent, non l'inverse.",
            "**L'Homme-marais** (Davidson, 1987) : un double d'un homme, apparu par hasard, sans histoire, aurait-il des croyances ? Les théories fondées sur l'histoire (téléosémantique de Millikan, 1984) répondent non, ce qui paraît étrange.",
          ],
        },
        {
          b: "def",
          titre: "information analogique et information digitale",
          t: "Dretske distingue l'information **analogique** (continue, qui porte plus d'information que celle qu'on en extrait : une photographie, une image visuelle) de l'information **digitale** (discrète, encodée dans un jugement : « c'est un chat »). Pour lui, la **perception** est analogique et la **pensée** (le contenu conceptuel) digitale ; la différence est de degré, non de nature. La digitalisation est le passage de l'une à l'autre : on « encode » en concept ce que la perception porte. Cette construction a été discutée (notamment par Woodfield, 1986).",
        },
        {
          b: "piege",
          titre: "Deux sens d'« analogique »",
          t: "Chez Dretske, l'information analogique est une propriété de la **quantité d'information**. En psychologie des images (section 7), « analogique » désigne un **format** de représentation (spatial, continu). Ne confonds pas les deux : une image peut porter de l'information digitale, et un énoncé de l'information analogique. David Lewis (« Analog and Digital », *Noûs*, 1971) avait déjà distingué la représentation d'une grandeur par une grandeur physique (analogique) de sa représentation par des chiffres (digitale) ; Nelson Goodman (*Langages de l'art*, 1968) caractérise de son côté l'analogique par la densité du système de symboles.",
        },
        { b: "h", t: "Contenu étroit, contenu large" },
        {
          b: "p",
          t: "Deux sujets au même état interne ont-ils nécessairement la même croyance ? Putnam a répondu non, avec la Terre jumelle (« The Meaning of ‹ Meaning › », 1975) : voir le chapitre « Sens, référence, vérité et signification » (domaine « Philosophie du langage »). Ce qui compte ici est la leçon pour le **contenu mental** : si le contenu dépend de l'environnement, il n'est pas dans la tête.",
        },
        {
          b: "def",
          titre: "contenu étroit et contenu large ; externalisme",
          t: [
            "Un contenu est **étroit** s'il dépend seulement de l'individu (son état interne), **large** s'il dépend aussi de son environnement. L'**externalisme du contenu** soutient que le contenu d'une pensée est large : il dépend de l'environnement physique (Putnam, 1975) ou **social** (Burge, « Individualism and the Mental », 1979).",
            "Burge imagine un patient qui croit avoir de l'arthrite à la cuisse : le mot « arthrite » désigne en fait une maladie des articulations, et sa croyance est erronée parce que sa communauté linguistique en fixe le sens. Dans une communauté où « arthrite » s'appliquerait aussi à la cuisse, le même patient, dans le même état interne, aurait une autre croyance. Davidson défend lui aussi un externalisme, d'un type distinct de celui de Burge (la détermination des contenus par la causalité de l'environnement partagé). Voir McGinn, *Mental Content* (1989).",
          ],
        },
        {
          b: "def",
          titre: "solipsisme méthodologique (Fodor)",
          t: "Dans « Methodological Solipsism Considered as a Research Strategy in Cognitive Psychology » (1980), Fodor soutient que la psychologie cognitive doit individuer les états mentaux par leur **forme syntaxique** (leurs symboles concrets) et non par leur contenu sémantique, c'est-à-dire par leur référence aux choses du monde : elle ne considère que ce qui se passe « sous la peau » du sujet. **Objection** : deux états de même forme syntaxique peuvent avoir des contenus différents (Terre jumelle) ; le solipsisme méthodologique laisse alors de côté ce qui explique le comportement en termes de contenu.",
        },
        {
          b: "piege",
          titre: "Deux sens d'« individualisme »",
          t: "Le mot recouvre deux thèses. Au sens de Fodor (que Burge combat), l'**individualisme** dit que les états mentaux sont individués indépendamment de l'environnement ; il s'oppose à l'externalisme. Au sens que d'autres auteurs lui donnent (Morton, Bogdan), il dit seulement que la psychologie populaire attribue ses états à des **individus**, non à des groupes. Précise toujours de quel individualisme tu parles.",
        },
        {
          b: "rem",
          titre: "Ce que l'externalisme change pour la connaissance de soi",
          t: "Si le contenu de mes pensées dépend de mon environnement, puis-je savoir ce que je pense sans enquêter sur lui ? La question est reprise au chapitre « Inconscient, soi, affects et identité personnelle ».",
        },
        {
          b: "retenir",
          t: [
            "Dretske : un état porte l'information que p s'il covarie fiablement avec p ; le contenu mental est l'information que l'état a pour fonction d'indiquer.",
            "Problèmes : fausse représentation, disjonction (Fodor), Homme-marais (Davidson).",
            "Perception analogique, pensée digitale (Dretske) : ne pas confondre avec l'analogique des images.",
            "Contenu étroit ou large ; externalisme physique (Putnam) ou social (Burge) ; solipsisme méthodologique (Fodor) ; deux sens d'« individualisme ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "animaux",
      titre: "Croyances animales",
      blocs: [
        {
          b: "p",
          t: "Ton chien aboie au pied d'un arbre où le chat s'est réfugié. Dis-tu qu'il **croit** que le chat est là ? La question paraît simple et résiste : elle met à l'épreuve la psychologie populaire (peut-on l'étendre hors de l'homme ?), le lien entre pensée et langage, et une frontière que la tradition religieuse tient pour importante, celle qui sépare l'homme de l'animal.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Oui, sans réserve", t: "Searle (*Intentionality*, 1983) : un chien croit que son maître est à la porte, désire sa nourriture ; ces états sont aussi réels que les nôtres, et l'on n'a pas besoin de langage pour les avoir. Dennett : la posture intentionnelle s'applique aux animaux, par degrés." },
            { titre: "Non : pas de pensée sans langage", t: "Malcolm (« Thoughtless Brutes », 1972) : l'animal a des comportements, des perceptions, mais ne pense pas au sens strict ; penser, c'est pouvoir distinguer sa pensée de ce qui la manifeste, ce que seul le langage permet." },
            { titre: "Non : pas de croyance sans concept de croyance", t: "Davidson (« Rational Animals », 1982) : avoir une croyance suppose de comprendre qu'on peut se tromper, donc de posséder le concept de croyance, qui s'acquiert dans l'échange avec d'autres locuteurs. Sans langage, pas de croyance." },
            { titre: "Peut-être, mais le contenu est indéterminé", t: "Stich (« Do Animals Have Beliefs? », 1979) : attribuer au chien la croyance que le chat est dans *ce chêne* lui prête des concepts qu'il n'a pas ; les contenus précis ne se laissent pas fixer. Le problème rejoint l'indétermination (section 4)." },
          ],
        },
        {
          b: "ex",
          titre: "Le chien et le chat dans le chêne (Malcolm)",
          t: "Le chat s'est enfui dans la maison voisine, mais le chien, qui ne l'a pas vu, continue d'aboyer au pied du chêne. On dit qu'il croit que le chat est dans le chêne. Mais croit-il que c'est un *chêne* plutôt qu'un hêtre ? que le chat est *dans l'arbre* plutôt que sur une branche ? Malcolm en conclut qu'on exagère en lui attribuant une pensée ; Searle répond que l'attribution reste correcte, même si le contenu fin est approximatif. La même scène est lue par les uns comme une preuve d'ignorance de l'animal, par les autres comme un cas d'indétermination du contenu, non d'absence de croyance.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "p : l'animal a des croyances ; q : il possède le concept de croyance ; r : il a un langage. Reconstruction (sommaire) de l'argument de Davidson : croire suppose le concept de croyance, qui suppose le langage ; or l'animal n'a pas de langage.",
        },
        {
          b: "p",
          t: "Les éthologues ont réagi. Les recherches sur le comportement des corbeaux et des geais, sur la mémoire d'épisodes (Clayton et Dickinson, 1998) ou sur l'anticipation de la fausse croyance d'autrui chez les grands singes (Krupenye et alii, 2016 ; la synthèse de Call et Tomasello, 2008, est prudente) font penser que certains animaux ont des états proches de croyances. Mais l'interprétation de ces expériences est débattue : elles ne tranchent pas la question philosophique de savoir si l'on peut parler de croyances sans concept de croyance. Dans un cadre évolutionniste (Darwin, *La Descendance de l'homme*, 1871, insiste sur la **continuité** mentale), poser une rupture nette entre l'homme et l'animal est inconfortable ; c'est l'une des difficultés de la thèse de Davidson, et l'un des aspects du caractère fuyant de la croyance, que l'on attribue sans savoir à partir de quand.",
        },
        {
          b: "histoire",
          titre: "Descartes, Montaigne, Hume",
          t: "Descartes (*Discours de la méthode*, V ; lettre au marquis de Newcastle, 1646) refuse la pensée aux animaux faute de langage véritable. Montaigne (*Apologie de Raymond Sebond*) leur reconnaît une intelligence. Hume (*Traité de la nature humaine*, I, III, 16) leur attribue une raison expérimentale, analogue à la nôtre. La question est donc classique ; la nouveauté est de la poser dans les termes de l'intentionnalité.",
        },
        {
          b: "h",
          t: "Ce que la tradition islamique en dit",
        },
        {
          b: "p",
          t: "Pour les falāsifa, l'animal a des facultés internes de perception et de conservation, mais non l'intellect (*ʿaql*). Ibn Sīnā (*Kitāb al-Nafs*, dans le *Shifāʾ*) donne l'exemple fameux : la brebis fuit le loup, non à cause de sa couleur ou de sa forme, mais parce qu'elle saisit son **hostilité**, une « notion » (*maʿnā*) non sensible, que perçoit la faculté **estimative** (*wahm*). L'animal « sait » donc quelque chose qui n'est pas sensible, sans accéder aux concepts universels. La définition classique de l'homme comme « animal rationnel » (*ḥayawān nāṭiq*) joue sur le mot *nāṭiq*, qui signifie à la fois « doué de raison » et « parlant » : c'est, avant Davidson, le lien entre raison et langage. La responsabilité (*taklīf*) suppose l'intellect, ce qui explique que les animaux n'y soient pas soumis (voir « Âme et volonté dans la tradition islamique »).",
        },
        {
          b: "p",
          t: "Le Coran, de son côté, ne dit pas que les animaux sont stupides. Dans le récit de Salomon (Sulaymān), qui a reçu l'intelligence du langage des oiseaux (27:16), une fourmi avertit les siennes :",
        },
        {
          b: "p",
          t: "حَتَّىٰٓ إِذَآ أَتَوْا۟ عَلَىٰ وَادِ ٱلنَّمْلِ قَالَتْ نَمْلَةٌ يَٰٓأَيُّهَا ٱلنَّمْلُ ٱدْخُلُوا۟ مَسَٰكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَٰنُ وَجُنُودُهُۥ وَهُمْ لَا يَشْعُرُونَ",
        },
        {
          b: "p",
          t: "« Puis, lorsqu'ils arrivèrent à la vallée des fourmis, une fourmi dit : Ô fourmis, entrez dans vos demeures, de peur que Salomon et ses armées ne vous écrasent sans s'en apercevoir. » (Coran, 27:18). Les exégètes se partagent : certains y voient un langage au sens propre, un miracle de Sulaymān ; d'autres un « langage d'état » (*lisān al-ḥāl*), la manifestation d'une conduite. Ce texte n'enlève pas à l'homme sa responsabilité propre, il en montre seulement la différence de nature avec celle qu'on prête aux animaux. L'apologiste évitera de s'en servir pour prouver quoi que ce soit en psychologie animale : la question est empirique et conceptuelle.",
        },
        {
          b: "retenir",
          t: [
            "Positions : oui (Searle, Dennett), non pour le langage (Malcolm), non pour le concept de croyance (Davidson), contenu indéterminé (Stich).",
            "Les éthologues font reculer la frontière, sans dissiper le problème conceptuel : qu'est-ce qui compte comme une croyance ?",
            "La tradition islamique reconnaît à l'animal une perception de notions (*wahm*), mais non l'intellect (*ʿaql*) dont dépend la responsabilité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "images",
      titre: "Images mentales",
      blocs: [
        {
          b: "p",
          t: "Combien de fenêtres compte ta chambre ? Pour répondre, la plupart des gens disent *se représenter* la pièce, et la parcourir en pensée. L'expérience est banale ; son interprétation est l'une des controverses les plus nettes de la psychologie cognitive et de la philosophie de l'esprit.",
        },
        {
          b: "def",
          titre: "image mentale",
          t: "Une **image mentale** est une représentation interne qui ressemble, d'une manière ou d'une autre, à une perception sans stimulus : on « voit » une scène ou on « entend » un air sans qu'ils soient là. Le débat porte sur sa **nature** : est-elle une représentation d'un genre propre, ou un effet secondaire d'autres représentations ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse analogique (Kosslyn, Shepard)", t: "Les images sont des représentations d'un genre spécial (*sui generis*) : spatiales, qui conservent les relations métriques de ce qu'elles représentent. Les propriétés de l'image jouent un rôle causal propre." },
            { titre: "Thèse propositionnelle (Pylyshyn, Anderson)", t: "Les images sont des **épiphénomènes** de représentations plus fondamentales, de forme propositionnelle (comme des phrases du mentalais). Ce n'est pas l'image qui produit les résultats, mais la description sous-jacente." },
            { titre: "Positions intermédiaires et critiques", t: "Block, Dennett et d'autres discutent les deux. Dennett (1969) et Ryle (1949) soupçonnent l'« illusion » de croire qu'on regarde une image intérieure : se représenter n'est pas voir une image." },
          ],
        },
        {
          b: "ex",
          titre: "La rotation mentale (Shepard et Metzler, 1971)",
          t: [
            "On montre deux figures faites de cubes ; le sujet doit dire si elles représentent le même objet, l'une tournée dans l'espace. Le temps de réponse **augmente à peu près linéairement** avec l'angle de rotation entre les deux. Interprétation analogique : le sujet fait tourner mentalement l'image, comme il ferait tourner un objet, à vitesse à peu près constante.",
            "Autres expériences : Kosslyn, Ball et Reiser (1978) font mémoriser une carte d'île, puis demandent de parcourir mentalement la distance entre deux points : le temps augmente avec la distance réelle. Kosslyn, *Image and Mind* (1980), en fait la base de sa théorie.",
          ],
        },
        {
          b: "p",
          t: "**Objection de Pylyshyn** (1973, 1984) : ces résultats ne montrent pas que l'image *est* analogique. Les sujets savent que, dans le monde, tourner un objet ou parcourir une distance prend du temps, et leur **savoir tacite** de ces faits explique les temps de réponse. Les « propriétés de l'image » sont une conséquence de ce que le sujet croit, non un trait fixe du format de représentation. Preuve par l'absurde : on obtiendrait des résultats différents en changeant les attentes des sujets, ce que l'hypothèse analogique d'un format fixe ne prévoit pas. Kosslyn répond avec des données de neuro-imagerie (activation de régions de la vision), que Pylyshyn juge elles-mêmes interprétables autrement.",
        },
        {
          b: "piege",
          titre: "« Épiphénomène » ne veut pas dire « inexistant »",
          t: "Dire que l'image est épiphénoménale (Pylyshyn), c'est dire qu'elle n'est pas la cause du résultat : le travail explicatif est fait par la représentation propositionnelle sous-jacente. L'expérience vécue de l'image est reconnue ; on lui nie un **rôle causal propre**. Quand on affirme « pour Pylyshyn, l'image joue un rôle causal propre », on dit donc l'inverse de sa thèse.",
        },
        {
          b: "rem",
          titre: "Sartre, Galton et l'aphantasie",
          t: "Sartre (*L'Imaginaire*, 1940) critique l'« illusion d'immanence » : l'image n'est pas une chose dans la conscience mais un acte qui vise l'objet absent. Francis Galton (« Statistics of Mental Imagery », 1880) avait déjà montré, en demandant à des savants de décrire leur table de petit-déjeuner, de fortes **différences individuelles** : certains « voient » à peine. Adam Zeman et ses collègues (2015) ont appelé **aphantasie** l'absence d'imagerie visuelle volontaire ; de tels sujets réussissent souvent des tâches qu'on croyait liées aux images. Ce fait a été mis en avant par ceux qui doutent que l'image soit nécessaire à la cognition.",
        },
        {
          b: "histoire",
          titre: "L'art de la mémoire",
          t: "La **méthode des lieux** utilise des images mentales : pour retenir une suite d'éléments, on les associe à des images placées dans des lieux familiers qu'on parcourt en pensée. La tradition la rapporte à Simonide de Céos (racontée par Cicéron, *De l'orateur*, II) ; elle a traversé le Moyen Âge et la Renaissance jusqu'à Giordano Bruno. Frances Yates (*The Art of Memory*, 1966, trad. fr. *L'art de la mémoire*) en a fait l'histoire. Sur la mémoire et son apprentissage, voir le chapitre « Attention, mémoire, apprentissage et états de conscience ».",
        },
        {
          b: "rem",
          titre: "Imagination et falāsifa",
          t: "Ibn Sīnā distingue la faculté qui **conserve** les formes sensibles (*khayāl*, aussi nommée *muṣawwira*) de celle qui retient les notions non sensibles (*wahm*), et d'une faculté **imaginative** qui recompose (*mutakhayyila* ou *mufakkira*). C'est un premier classement des fonctions que le débat moderne appelle « images » et « propositions ». Le débat de Pylyshyn et de Kosslyn n'a donc pas de réponse dans les textes anciens, mais il rappelle la question de leur statut.",
        },
        {
          b: "rem",
          titre: "Lectures",
          t: "Références du débat : Kosslyn, *Image and Mind* (1980) ; Block (dir.), *Imagery* (recueil, début des années 1980) ; Denis, *Les images mentales* (publié à la fin des années 1970) et *Image et cognition* (1989) ; Fodor (1975) ; Shepard et Cooper (1982) ; Pylyshyn, *Computation and Cognition* (1984) ; Goldman (1986). Kahneman et Tversky (dir.), *Judgment under Uncertainty* (1982), cité dans la même bibliographie pour les **biais de raisonnement**, relève de la psychologie de la pensée et non des images.",
        },
        {
          b: "retenir",
          t: [
            "Thèse analogique (Kosslyn, Shepard) : l'image est une représentation spatiale spécifique, au rôle causal propre.",
            "Thèse propositionnelle (Pylyshyn, Anderson) : les effets d'image viennent de représentations propositionnelles et de savoir tacite ; l'image est un épiphénomène.",
            "Expériences : rotation mentale (1971), balayage d'une carte (1978) ; différences individuelles (Galton ; aphantasie).",
            "La méthode des lieux est un usage mnémonique des images.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "pensee-parole",
      titre: "Pensée, parole intérieure et mentalité",
      blocs: [
        {
          b: "p",
          t: "Penses-tu avec des mots ? Quand tu réfléchis, tu t'entends souvent parler « dans ta tête ». Faut-il en conclure que penser, c'est parler ? La question relie ce chapitre à celui qu'on a consacré au langage et à la pensée dans le domaine « Philosophie du langage » (chapitre « Langage, pensée, cognition et traduction », qui traite aussi de la relativité linguistique de Sapir-Whorf) ; on s'en tient ici à la **parole intérieure** et à ses rivales.",
        },
        {
          b: "def",
          titre: "parole intérieure",
          t: "La **parole intérieure** (ou *endophasie*) est le fait de se parler à soi-même sans émettre de sons. Victor Egger (*La parole intérieure*, 1881) en fait la forme ordinaire de la pensée : on pense, en général, en se parlant. Elle a une version théologique dans le kalām, avec le « discours de l'âme » (*kalām nafsī*), étudié dans le domaine « Philosophie du langage ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On pense en se parlant à soi-même.",
            "Les mots fixent les idées en signes précis et objectifs, et permettent l'analyse ; ils simplifient en substituant des formules aux images.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** (Egger) : le langage contribue à former la pensée et lui est, en pratique, inséparable. **Objections** : (a) la pensée sans mots (images, mathématiques, expériences d'artistes : une musique, un geste de peintre) ; (b) la thèse de Fodor, selon qui l'on pense dans un langage de la pensée, qui n'est pas une langue naturelle (voir « Cognitivisme, calcul et langage de la pensée ») ; (c) la thèse de Vygotski (*Pensée et langage*, 1934), qui renverse l'ordre : la parole intérieure de l'adulte vient de la parole à voix haute de l'enfant, intériorisée ; elle est donc un **produit** du développement, non l'essence de la pensée.",
        },
        {
          b: "piege",
          titre: "Parole intérieure et langage privé",
          t: "Ne confonds pas la **parole intérieure**, qui emploie les mots d'une langue publique, avec le **langage privé** de Wittgenstein (voir « Qu'est-ce que la philosophie de l'esprit ? »), dont les termes se rapporteraient à des sensations que seul le sujet connaîtrait. Le premier existe ; le second, selon l'argument de Wittgenstein, est impossible.",
        },
        { b: "h", t: "Laplane : la pensée d'outre-mots" },
        {
          b: "p",
          t: "Le neurologue Dominique Laplane (*La pensée d'outre-mots*, 1997) tire de la clinique de l'aphasie un argument contre l'identification de la pensée et du langage.",
        },
        {
          b: "argument",
          premisses: ["p", "¬q"],
          conclusion: "¬(p → q)",
          legende: "p : le patient raisonne (calcule, joue aux échecs) ; q : il a conservé le langage. L'argument conclut que « raisonner suppose le langage » est faux. Les prémisses sont celles de Laplane : des patients aphasiques raisonnent, sans langage.",
        },
        {
          b: "p",
          t: "**Réponses possibles.** (1) Le langage a pu être nécessaire pour **acquérir** la pensée, non pour l'exercer : le patient a eu un langage avant sa lésion (réponse génétique, à la Vygotski). (2) Rares sont les aphasies totales : une parole intérieure résiduelle peut subsister, et l'on peut contester qu'elle soit absente. (3) Les études modernes confirment pourtant que des patients gravement aphasiques calculent (Varley, Klessinger, Romanowski et Siegal, 2005) : l'argument garde de la force contre la thèse forte « pas de pensée sans langage ». Elles ne montrent pas que toute pensée soit possible sans langage, ni que la parole intérieure soit négligeable.",
        },
        {
          b: "rem",
          titre: "Ce que cela ne démontre pas",
          t: "L'argument de Laplane est ciblé : il contredit l'identité de la pensée et du langage, non l'idée que le langage **aide** à penser, ni celle qu'il façonne certaines pensées (Sapir-Whorf). Il laisse aussi ouverte la thèse de Davidson sur la croyance (section 6), qui porte non sur le raisonnement mais sur le concept de croyance.",
        },
        { b: "h", t: "La mentalité dite « primitive » (Lévy-Bruhl)" },
        {
          b: "p",
          t: "Dans le même mouvement, la question se pose de savoir si **tous les hommes pensent de la même façon**. Lucien Lévy-Bruhl (*Les fonctions mentales dans les sociétés inférieures*, 1910 ; *La mentalité primitive*, 1922) avait soutenu que la mentalité des sociétés dites « primitives » était **prélogique** : peu différenciée (idées, images, sentiments et émotions mêlés), dominée par la **loi de participation**, une liaison mystique entre êtres et choses (un homme est à la fois lui-même et son totem), et peu soumise au principe de contradiction. Elle contient la notion d'une influence ou d'une puissance occulte.",
        },
        {
          b: "rem",
          titre: "Une thèse abandonnée",
          t: "Cette thèse est aujourd'hui abandonnée, et son auteur y a renoncé : dans ses *Carnets* (écrits en 1938-1939, publiés à titre posthume en 1949), Lévy-Bruhl reconnaît que la participation se trouve **aussi chez l'Européen** et que la mentalité « primitive » n'est pas dépourvue de logique. Le terme « primitif » lui-même est dépassé : Franz Boas (*L'esprit de l'homme primitif*, 1911) et Claude Lévi-Strauss (*La Pensée sauvage*, 1962) montrent que la pensée dite sauvage est aussi **logique** que la nôtre, appliquée à d'autres objets. Les « liaisons entre représentations distinctes de la causalité » que Lévy-Bruhl appelle participation sont des liaisons qui, chez tout homme, coexistent avec le souci de non-contradiction.",
        },
        {
          b: "ex",
          titre: "Les Azande et la charité",
          t: "Evans-Pritchard (*Sorcellerie, oracles et magie chez les Azande*, 1937) décrit des croyances qu'un Européen jugerait irrationnelles. Peter Winch (« Understanding a Primitive Society », 1964) en tire que l'on doit les comprendre dans leur contexte d'usage, non les juger d'après nos critères ; d'autres lui répondent que la charité (section 4) suppose un fonds commun de rationalité, dont le principe de non-contradiction est la pièce maîtresse. Ce principe est justifié, quant à lui, dans le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » (domaine « Théorie de la connaissance »). Engel rattache ce débat à la question du caractère **normatif** de la rationalité (1989).",
        },
        {
          b: "rem",
          titre: "Un point d'honneur pour l'apologétique",
          t: "La thèse de Lévy-Bruhl a servi à disqualifier les croyances religieuses des autres. Son abandon rappelle une règle de méthode : on n'établit pas la vérité d'une religion en dénigrant la rationalité de ses adversaires, ni on ne réfute une religion en traitant ses fidèles de prélogiques. Il reste à discuter les croyances sur leurs raisons.",
        },
        {
          b: "retenir",
          t: [
            "Egger : on pense en se parlant ; objections : pensée sans mots, mentalais, Vygotski (la parole intérieure est un produit du développement).",
            "Laplane : des aphasiques raisonnent, donc pensée et langage ne s'identifient pas ; l'argument est ciblé et n'exclut ni l'acquisition par le langage ni le rôle d'aide.",
            "La thèse de la mentalité prélogique de Lévy-Bruhl est abandonnée, par son auteur même (Carnets) ; toute pensée a sa logique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "intention-action",
      titre: "Intention et action",
      blocs: [
        {
          b: "p",
          t: "Dernier terrain de ce chapitre : l'action. Lever le bras est un fait physique ; mais lever le bras **pour voter** est un acte intentionnel, expliqué par ce que tu veux et crois. L'intention fait le lien entre l'intentionnalité et ce qu'on fait.",
        },
        {
          b: "def",
          titre: "intention (Anscombe)",
          t: [
            "G. E. M. Anscombe (*Intention*, 1957) distingue trois emplois : l'**intention pour l'avenir** (je compte partir demain), l'**action intentionnelle** (je pars) et l'**intention avec laquelle** on agit (je pars *pour voir ma sœur*). Une action est intentionnelle sous une description : celle à laquelle s'applique la question « Pourquoi ? », qui demande des raisons. Cette connaissance de ce qu'on fait n'est pas fondée sur l'observation.",
            "Une même action peut être intentionnelle sous une description (j'actionne l'interrupteur) et non intentionnelle sous une autre (j'alerte le voleur qui rôdait).",
          ],
        },
        {
          b: "p",
          t: "Davidson (« Actions, Reasons, and Causes », 1963) soutient que les **raisons** (une attitude favorable et une croyance) sont aussi des **causes** de l'action ; le débat avec Melden et les wittgensteiniens est exposé au chapitre « Identité, fonctionnalisme et causalité mentale ». Michael Bratman (*Intention, Plans, and Practical Reason*, 1987) soutient que l'intention n'est pas réductible à une croyance et à un désir : elle engage, elle structure des plans. Searle (*Intentionality*, 1983) distingue l'intention **préalable** et l'intention **en action**.",
        },
        {
          b: "h",
          t: "Événement ou processus ?",
        },
        {
          b: "p",
          t: "Dans la théorie causale de l'action, une action est-elle un **événement** (le mouvement du bras, causé par un état mental) ou un **processus** (le fait que l'état mental cause le mouvement) ? Davidson répond par le premier terme ; Goldman (*A Theory of Human Action*, 1970) et Dretske (*Explaining Behavior*, 1988) par le second. L'enjeu : si le comportement est le processus par lequel un état intentionnel cause un mouvement, le contenu de l'état explique *pourquoi* ce mouvement s'est produit en ce sens, ce qui répond au problème de la causalité sémantique évoqué au chapitre d'introduction.",
        },
        {
          b: "def",
          titre: "agent et causalité de l'agent",
          t: "L'**agent** est le producteur de l'action, animé ou non (on parle d'agents chimiques ou pathogènes). On distingue la **cause-événement** (un événement en cause un autre) et la **cause-agent** : l'agent lui-même, en tant que substance, cause son action, sans que cette causalité se réduise à celle d'événements antérieurs (thèse de Reid, reprise par Chisholm, « Human Freedom and the Self », 1964). Cette thèse est au cœur des débats sur la liberté.",
        },
        {
          b: "histoire",
          titre: "L'intention en islam : la niyya",
          t: "La tradition islamique donne à l'intention (*niyya*) une place centrale en droit et en spiritualité, avec le hadith de l'intention (al-Bukhārī, n° 1 ; Muslim, n° 1907), cité en arabe et commenté au chapitre « Actes de langage, implicature et communication ». La *niyya* est donc l'intention d'agir, non l'intentionnalité de Brentano ; elle rejoint néanmoins l'analyse d'Anscombe : une même action vaut différemment selon la description sous laquelle on l'a voulue. Pour la théorie du pouvoir (*qudra*) et de l'acquisition (*kasb*), voir « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "h",
          t: "Un vocabulaire d'auteur : actant, réaction, action, proaction",
        },
        {
          b: "p",
          t: "Deux vocabulaires du corpus (Jean Alphonse, *Vocabulaire de métaphysique moderne*, 2004, et le vocabulaire de *Pour une métascience*) proposent un modèle d'ensemble de l'action : il s'agit d'une construction d'auteur, que le cours rapporte sans l'endosser.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Trois domaines, trois agents", t: "Agent **physique** (réactif : il subit, c'est la propriété dans l'acte), agent **psychique** (actif : la qualification dans l'acte), agent **spirituel** (proactif : la vertu dans l'acte). L'ensemble est dit **actantiel**." },
            { titre: "Réaction, action, proaction", t: "Trois principes de la détermination de l'acte dans le temps : la **réaction** (domaine physique), l'**action** (psychique), la **proaction** (spirituel) : viser une perfection future à travers l'imperfection présente. La *proaction* est propre à l'esprit, au sens spirituel." },
            { titre: "Compétences modales", t: "Vouloir-faire, savoir-faire, pouvoir-faire : termes de la sémiotique narrative de Greimas (qui y ajoute le devoir-faire), non les modalités aléthiques de la logique modale (nécessaire/possible). À chaque agent son rôle contractuel." },
            { titre: "Pathos et ethos", t: "Le *pathos* est ce qu'on endure sans le vouloir ; l'*ithos* (graphie de l'auteur ; on écrit d'ordinaire *ethos*, le caractère habituel) en est présenté comme le contraire. L'*activation* est un terme que l'auteur rapproche de Teilhard de Chardin (*Le Phénomène humain*, écrit en 1938-1940, publié en 1955) ; ce rapprochement est celui de l'auteur, que le cours ne reprend pas à son compte." },
          ],
        },
        {
          b: "rem",
          titre: "Comparer avec les causes d'Aristote",
          t: "La proaction ressemble à la **cause finale** d'Aristote : on agit en vue d'une fin non encore réalisée. La réaction, elle, rappelle la cause efficiente (voir « Causalité naturelle et divine, occasionnalisme »). Le modèle est un cadre de classement, non un argument ; le distinguer de l'analyse d'Anscombe, qui part de la question « Pourquoi ? ».",
        },
        {
          b: "rem",
          titre: "Aides et ajusteurs",
          t: "Le même vocabulaire parle d'agents d'aide (adjuvant, adjuteur, adjuvat) et d'un « Ajusteur de pensée » habitant l'homme. Cette dernière notion vient du *Livre d'Urantia* (1955), texte spirituel que les académies ne reconnaissent pas : elle est ici un exemple de **croyance** à comparer au *daimon* de Socrate, au paraclet ou à l'ange gardien, non une autorité philosophique. Le même vocabulaire parle encore de **syntonie**, l'accord de l'ambiance psychique avec l'entourage (« être sur la même longueur d'onde »), et d'opposition entre l'**endocosme** (monde intérieur) et l'**exocosme** (monde extérieur), le premier étant, selon l'auteur, le domaine que néglige la science.",
        },
        {
          b: "retenir",
          t: [
            "Anscombe : une action est intentionnelle sous une description ; la question « Pourquoi ? » demande des raisons.",
            "Davidson : les raisons causent l'action ; Bratman : l'intention structure des plans ; Searle : intention préalable et en action.",
            "Événement (Davidson) ou processus (Goldman, Dretske) ; cause-événement ou cause-agent (Reid, Chisholm).",
            "La niyya (hadith d'al-Bukhārī n° 1) est l'intention d'agir ; elle n'est pas l'intentionnalité de Brentano.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["intentionnalite"], type: "qcm",
      question: "Laquelle de ces propriétés manifeste l'intentionnalité ?",
      options: [
        o("Je pense à Marrakech", "Penser à quelque chose, c'est être dirigé vers un objet : c'est la marque de l'intentionnel.", true),
        o("Une pierre est lourde", "Le poids est une propriété physique, qui ne porte sur rien."),
        o("J'ai mal au dos", "Une douleur de fond n'est « à propos » de rien de précis : elle est même un cas limite pour la thèse de Brentano."),
        o("La lumière est rapide", "C'est un fait physique, sans contenu ni objet visé."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["intentionnalite", "action"], type: "vraifaux",
      affirmation: "L'intentionnalité d'un état mental est la même chose que l'intention d'agir.",
      juste: false,
      pourquoi: "L'intentionnalité est la propriété d'être à propos de quelque chose, et tous les états mentaux (craindre, croire, voir) l'ont ; l'intention d'agir est un état particulier parmi eux.",
    },
    {
      id: "e3", niveau: 1, notions: ["intentionnalite"], type: "nombre",
      question: "En quelle année Brentano publie-t-il la *Psychologie du point de vue empirique*, où il fait de l'intentionnalité la marque du mental ?",
      reponse: 1874,
      pourquoi: "L'ouvrage paraît en 1874.",
    },
    {
      id: "e4", niveau: 1, notions: ["interpretation"], type: "vraifaux",
      affirmation: "Pour Dennett, la posture intentionnelle peut s'appliquer à un thermostat, à un très faible degré.",
      juste: true,
      pourquoi: "Un système intentionnel est un système dont le comportement se prédit bien en lui attribuant des croyances et des désirs ; il y en a de degrés, et le thermostat n'a que des croyances très pauvres.",
    },
    {
      id: "e5", niveau: 1, notions: ["images"], type: "qcm",
      question: "Pour Kosslyn et Shepard, que sont les images mentales ?",
      options: [
        o("Des représentations spatiales d'un genre propre, analogiques", "C'est la thèse analogique : l'image conserve les relations métriques de ce qu'elle représente.", true),
        o("Des phrases du mentalais déguisées", "C'est la thèse propositionnelle de Pylyshyn."),
        o("Des illusions sans rôle dans la pensée", "Kosslyn leur donne au contraire un rôle explicatif."),
        o("Des perceptions réelles d'objets absents", "Une image n'est pas une perception ; elle en imite certains traits."),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["images"], type: "vraifaux",
      affirmation: "Pour Pylyshyn, l'image mentale joue un rôle causal propre.",
      juste: false,
      pourquoi: "Pour Pylyshyn, elle est un épiphénomène : l'explication passe par des représentations propositionnelles et un savoir tacite.",
    },
    {
      id: "e7", niveau: 2, notions: ["intentionnalite"], type: "qcm",
      question: "Dans quelle inférence le verbe « voir » se comporte-t-il de façon intensionnelle (la substitution échoue) ?",
      options: [
        o("Lucas voit la fille du proviseur en minijupe ; la minijupe est un short ; donc Lucas voit la fille du proviseur en short", "Le verbe décrit la manière dont la chose apparaît ; la substitution est ici invalide (Anscombe).", true),
        o("Lucas voit Marie partir ; Marie est la fille du proviseur ; donc Lucas voit la fille du proviseur partir", "L'emploi est transparent : on substitue deux termes qui désignent la même personne."),
        o("Marie part ; Marie est la fille du proviseur ; donc la fille du proviseur part", "Aucun verbe d'attitude : la substitution est valide."),
        o("Paris est en France ; la capitale est Paris ; donc la capitale est en France", "Aucun verbe d'attitude non plus ; l'inférence est valide."),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["representation"], type: "qcm",
      question: "Que partagent la croyance que p et la crainte que p ?",
      options: [
        o("Le contenu : ce qui est représenté", "Les deux attitudes ont le même contenu ; elles diffèrent par l'attitude.", true),
        o("L'attitude du sujet", "Ce sont des attitudes différentes (tenir pour vrai, redouter)."),
        o("Le véhicule neuronal, nécessairement", "On ne le sait pas, et rien n'impose qu'il soit le même."),
        o("Le degré de certitude", "La crainte n'a pas de degré de certitude comme la croyance."),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["representation"], type: "qcm",
      question: "Que dit la condition de généralité d'Evans ?",
      options: [
        o("Penser que a est F suppose de pouvoir penser a et F séparément, donc d'autres combinaisons", "La pensée est structurée : si tu penses que Lucie est ingénieure, tu peux penser que Hugo l'est aussi.", true),
        o("Toute pensée porte sur un objet existant", "Ce n'est pas la thèse ; on peut penser à des objets inexistants."),
        o("Deux personnes ne peuvent avoir la même pensée", "Au contraire, la généralité vise une capacité commune."),
        o("Toute croyance est vraie", "Elle ne concerne pas la vérité des croyances."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["psychologie-populaire"], type: "qcm",
      question: "Quel modèle de la théorie de l'esprit suppose qu'on se sert de sa propre psychologie comme modèle d'autrui ?",
      options: [
        o("La simulation", "On se met à la place d'autrui, avec sa propre machinerie mentale (Gordon, Heal, Goldman).", true),
        o("La théorie-théorie", "Elle suppose qu'on applique une théorie du fonctionnement de l'esprit."),
        o("L'éliminativisme", "C'est une thèse sur la valeur de la psychologie populaire, non un modèle d'attribution."),
        o("Le béhaviorisme logique", "Il traduit les états mentaux en dispositions, sans modèle d'attribution."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["psychologie-populaire"], type: "vraifaux",
      affirmation: "Dans le test de la fausse croyance, un enfant de quatre ans qui comprend la situation répond que Maxi cherchera son chocolat dans le placard où il se trouve réellement.",
      juste: false,
      pourquoi: "Il répond que Maxi cherchera là où il croit qu'il se trouve (l'ancien placard) : c'est la preuve qu'il distingue ce que Maxi croit de ce qui est. Les plus jeunes se trompent en disant le placard réel.",
    },
    {
      id: "e12", niveau: 2, notions: ["croyance"], type: "qcm",
      question: "Dans l'exemple d'Anscombe de la liste de courses, quel état doit s'ajuster au monde ?",
      options: [
        o("La croyance (le relevé du détective)", "Si le relevé et les achats ne concordent pas, c'est le relevé qui est faux : la croyance s'ajuste au monde.", true),
        o("Le désir (la liste du client)", "Pour la liste, c'est l'achat qui doit s'ajuster à elle, non l'inverse."),
        o("Les deux de la même façon", "Les directions d'ajustement sont opposées."),
        o("Aucun des deux", "Chacun a sa direction d'ajustement."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["animaux"], type: "qcm",
      question: "Qui soutient qu'il n'y a pas de croyance sans concept de croyance, donc sans langage ?",
      options: [
        o("Davidson (« Rational Animals », 1982)", "Croire suppose de comprendre qu'on peut se tromper, ce qui exige le concept de croyance.", true),
        o("Searle", "Il attribue des croyances au chien sans langage."),
        o("Dennett", "Il applique la posture intentionnelle aux animaux, par degrés."),
        o("Stich", "Il met en cause la détermination des contenus, non le lien avec le langage."),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["animaux"], type: "vraifaux",
      affirmation: "Selon Ibn Sīnā, la brebis fuit le loup parce qu'elle perçoit son hostilité, une notion non sensible, par la faculté estimative (wahm).",
      juste: true,
      pourquoi: "C'est l'exemple fameux du *Kitāb al-Nafs* : l'animal saisit un *maʿnā* qui n'est pas un objet des sens, sans accéder pour autant aux concepts universels, propres à l'intellect.",
    },
    {
      id: "e15", niveau: 2, notions: ["interpretation"], type: "qcm",
      question: "Prédire qu'un ordinateur d'échecs va prendre la dame parce qu'il « veut » gagner et « croit » que tu es distrait, relève de quelle posture ?",
      options: [
        o("La posture intentionnelle", "On lui attribue des croyances et des désirs rationnels pour le prédire.", true),
        o("La posture physique", "Elle prédirait par la constitution et les lois physiques du circuit."),
        o("La posture fonctionnelle", "Elle prédirait par la conception du programme, sans attribuer de croyances."),
        o("La posture éliminativiste", "Ce n'en est pas une des trois de Dennett."),
      ],
    },
    {
      id: "e16", niveau: 3, notions: ["croyance", "psychologie-populaire"], type: "formaliser",
      phrase: "Si Léa croit qu'il va pleuvoir et veut rester sèche, alors elle ouvre son parapluie.",
      dictionnaire: { p: "Léa croit qu'il va pleuvoir", q: "Léa veut rester sèche", r: "Léa ouvre son parapluie" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e17", niveau: 3, notions: ["croyance", "psychologie-populaire"], type: "formaliser",
      phrase: "Léa n'ouvre son parapluie que si elle croit qu'il va pleuvoir.",
      dictionnaire: { p: "Léa croit qu'il va pleuvoir", r: "Léa ouvre son parapluie" },
      attendue: "r → p",
    },
    {
      id: "e18", niveau: 3, notions: ["croyance"], type: "qcm",
      question: "Quelle objection majeure vise le dispositionnalisme (croire = être disposé à agir comme si) ?",
      options: [
        o("Une disposition à agir dépend aussi de désirs, eux-mêmes intentionnels : la définition tourne en cercle", "On n'agit comme si la glace était fine que si l'on désire la traverser.", true),
        o("Les dispositions n'existent pas", "L'objection est plus fine : elles existent, mais ne suffisent pas à définir la croyance seule."),
        o("La croyance est toujours consciente", "Le dispositionnalisme admet au contraire des croyances latentes."),
        o("Le comportement est invisible", "Il est observable ; c'est la définition qui pose problème."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["croyance", "intentionnalite"], type: "vraifaux",
      affirmation: "Selon le cercle intentionnel de Chisholm, on peut définir la croyance sans mentionner aucun autre état mental.",
      juste: false,
      pourquoi: "Chisholm soutient au contraire que toute définition d'un état intentionnel renvoie à d'autres états (la croyance au désir, le désir à la croyance) : c'est un signe de l'irréductibilité de l'intentionnel.",
    },
    {
      id: "e20", niveau: 3, notions: ["interpretation"], type: "qcm",
      question: "Que prescrit le principe de charité ?",
      options: [
        o("Interpréter autrui en lui prêtant le plus de rationalité possible, croyances en grande partie vraies et cohérentes", "C'est la condition pour pouvoir identifier son accord et son désaccord (Quine, Davidson).", true),
        o("Approuver toutes les croyances d'autrui", "La charité n'est pas la crédulité : on cherche à rendre l'autre intelligible."),
        o("Ne jamais attribuer d'erreur", "Une erreur explicable reste attribuable."),
        o("Se fier à ses propres croyances comme seules vraies", "Le principe vise l'interprétation d'autrui, non l'autorité de soi."),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["interpretation"], type: "vraifaux",
      affirmation: "Le principe de charité établit que les croyances d'un interlocuteur sont vraies.",
      juste: false,
      pourquoi: "Il règle l'interprétation, non la preuve : il dit comment comprendre autrui, non que ce qu'il croit est vrai.",
    },
    {
      id: "e22", niveau: 3, notions: ["information"], type: "qcm",
      question: "Selon Dretske, qu'est-ce qui fixe le contenu d'une croyance ?",
      options: [
        o("L'information que l'état a pour fonction d'indiquer, fixée par l'apprentissage ou l'évolution", "C'est la théorie informationnelle, complétée par la fonction.", true),
        o("La forme syntaxique d'une phrase du mentalais", "C'est la position de Fodor."),
        o("La meilleure interprétation par un observateur", "C'est l'interprétationnisme de Davidson et Dennett."),
        o("Les critères publics de l'usage", "C'est la voie wittgensteinienne."),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["information"], type: "qcm",
      question: "Pourquoi la fausse représentation (misrepresentation) est-elle un problème pour la théorie informationnelle ?",
      options: [
        o("Si un état ne porte que l'information qui est le cas, comment peut-il porter un contenu faux ?", "Une croyance fausse reste une croyance : il faut expliquer l'erreur, d'où le recours à la fonction.", true),
        o("Parce que l'information est toujours fausse", "Elle est vraie par définition ; c'est ce qui fait la difficulté."),
        o("Parce que les animaux ne se trompent jamais", "Ils se trompent comme nous."),
        o("Parce que l'information est subjective", "La théorie la veut objective."),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["information"], type: "vraifaux",
      affirmation: "Pour Dretske, une photographie porte de l'information analogique et le jugement « c'est un chat » de l'information digitale.",
      juste: true,
      pourquoi: "L'information analogique est continue et porte plus d'information qu'on n'en extrait ; l'information digitale est discrète, encodée dans un jugement. La perception est analogique, la pensée digitale (différence de degré).",
    },
    {
      id: "e25", niveau: 3, notions: ["individualisme"], type: "qcm",
      question: "Que montre le cas de l'arthrite de Burge (1979) ?",
      options: [
        o("Que le contenu d'une croyance peut dépendre de la communauté linguistique, non du seul état interne", "Dans une autre communauté, le même état interne donnerait une autre croyance : externalisme social.", true),
        o("Que le contenu dépend du seul état du cerveau", "C'est la thèse individualiste, que Burge combat."),
        o("Que les médecins ont toujours raison", "Le cas porte sur le contenu, non sur l'autorité."),
        o("Que l'arthrite n'existe pas", "Le cas suppose au contraire une maladie des articulations."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["individualisme"], type: "vraifaux",
      affirmation: "Le solipsisme méthodologique de Fodor demande à la psychologie cognitive d'individuer les états mentaux par leur forme syntaxique plutôt que par leur référence au monde.",
      juste: true,
      pourquoi: "La psychologie ne considère que ce qui se passe sous la peau du sujet ; l'objection de la Terre jumelle est que deux états de même forme peuvent avoir des contenus différents.",
    },
    {
      id: "e27", niveau: 3, notions: ["pensee-langage"], type: "qcm",
      question: "Que conclut Laplane de l'existence de patients aphasiques qui raisonnent ?",
      options: [
        o("Que la pensée n'est pas identique au langage, et que le langage n'est pas condition nécessaire du raisonnement", "C'est la thèse de *La pensée d'outre-mots* (1997).", true),
        o("Que le langage n'a aucun rôle dans la pensée", "Son argument est ciblé : il n'exclut pas que le langage aide à penser."),
        o("Que les aphasiques n'ont pas de pensée", "C'est l'inverse de ce qu'il observe."),
        o("Que le mentalais n'existe pas", "Son argument ne vise pas Fodor ; il le rejoint plutôt sur ce point."),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["pensee-langage"], type: "vraifaux",
      affirmation: "Lévy-Bruhl a maintenu jusqu'à sa mort la thèse d'une mentalité « prélogique » radicalement différente de la nôtre.",
      juste: false,
      pourquoi: "Dans ses *Carnets*, il y a renoncé : la participation se trouve aussi chez les Européens, et la pensée dite primitive n'est pas privée de logique.",
    },
    {
      id: "e29", niveau: 4, notions: ["animaux", "croyance"], type: "validite",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      consigne: "p : l'animal a des croyances ; q : il a le concept de croyance ; r : il a un langage. Cet enchaînement, qui résume l'argument de Davidson, est-il valide ?",
    },
    {
      id: "e30", niveau: 4, notions: ["animaux", "psychologie-populaire"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "p : la souris croit qu'un chat approche ; q : la souris fuit. Si elle croit qu'un chat approche, elle fuit ; or elle fuit : peut-on en conclure qu'elle croit qu'un chat approche ?",
    },
    {
      id: "e31", niveau: 4, notions: ["pensee-langage"], type: "validite",
      premisses: ["p", "¬q"],
      conclusion: "¬(p → q)",
      consigne: "p : le patient raisonne ; q : il a conservé le langage. L'argument de Laplane, ramené à sa forme : des patients raisonnent sans langage ; donc « raisonner suppose le langage » est faux. Est-il valide ?",
    },
    {
      id: "e32", niveau: 4, notions: ["interpretation", "realisme"], type: "qcm",
      question: "Dans l'argument d'indétermination, (1) un contenu est attribué par interprétation ; (2) plusieurs interprétations également adéquates sont possibles ; (…) ; donc les contenus fins ne sont pas naturalisables. Quelle prémisse manque ?",
      options: [
        o("Aucune loi ne relie un contenu intentionnel fin à un état physique distinct", "Sans loi psychophysique, rien ne permet de choisir une interprétation par l'état du cerveau.", true),
        o("Tous les contenus sont vrais", "Rien de tel n'est nécessaire à l'argument."),
        o("Les animaux n'ont pas de croyances", "C'est une autre question."),
        o("La conscience est immatérielle", "L'argument est indépendant du dualisme."),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["images"], type: "qcm",
      question: "Quelle est l'objection de Pylyshyn aux expériences de rotation mentale ?",
      options: [
        o("Les temps de réponse reflètent le savoir tacite des sujets sur le temps que prennent rotations et déplacements, non un format analogique", "Une autre attente donnerait d'autres résultats, ce qu'un format fixe ne prévoit pas.", true),
        o("Les sujets mentent", "Pylyshyn ne conteste pas la sincérité des sujets."),
        o("La rotation n'existe pas", "Il conteste l'interprétation, non le fait expérimental."),
        o("Les images sont des perceptions", "C'est une autre thèse."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["realisme"], type: "qcm",
      question: "Quelle question soulève l'objection de Haugeland aux motifs réels de Dennett ?",
      options: [
        o("Les motifs sont-ils objectifs, ou relatifs à l'interprète ?", "C'est le débat : prédictivement utiles pour un interprète, ou réels indépendamment de lui.", true),
        o("Les motifs existent-ils dans le temps ?", "Ce n'est pas la question posée."),
        o("Les croyances sont-elles des atomes ?", "Rien de tel n'est en jeu."),
        o("Faut-il éliminer la psychologie populaire ?", "C'est l'enjeu de l'éliminativisme, non l'objection de Haugeland."),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["action"], type: "qcm",
      question: "Lucas actionne l'interrupteur pour éclairer la pièce ; ce faisant, il alerte un voleur caché. Selon Anscombe, que peut-on dire ?",
      options: [
        o("L'action est intentionnelle sous la description « actionner l'interrupteur », non sous « alerter le voleur »", "Une action est intentionnelle sous une description : celle à laquelle s'applique la question « Pourquoi ? ».", true),
        o("Elle est intentionnelle sous toutes ses descriptions", "Il ignorait la présence du voleur."),
        o("Elle n'est intentionnelle sous aucune description", "Il a bien voulu éclairer la pièce."),
        o("Elle n'est intentionnelle que sous « alerter le voleur »", "Il ne le savait pas."),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["action"], type: "qcm",
      question: "Qui défend que le comportement est le processus par lequel un état interne cause un mouvement, plutôt que l'événement qu'est ce mouvement ?",
      options: [
        o("Dretske (1988) et Goldman (1970)", "Pour eux, le comportement est un processus : l'état causant le mouvement.", true),
        o("Davidson (1963)", "Pour Davidson, l'action est un événement causé par des raisons."),
        o("Ryle", "Il écarte plutôt la causalité mentale comme événement caché."),
        o("Brentano", "Il traite de l'intentionnalité, non de la causalité de l'action."),
      ],
    },
    {
      id: "e37", niveau: 4, notions: ["action", "intentionnalite"], type: "vraifaux",
      affirmation: "La niyya du hadith « les actes ne valent que par les intentions » est l'intentionnalité au sens de Brentano.",
      juste: false,
      pourquoi: "La niyya est l'intention d'agir, un état particulier ; l'intentionnalité est le trait de tous les états mentaux d'être dirigés vers un objet. Les deux notions se recoupent sans se confondre.",
    },
    {
      id: "e38", niveau: 5, notions: ["individualisme"], type: "qcm",
      question: "Lequel de ces énoncés distingue correctement les deux sens d'« individualisme » ?",
      options: [
        o("Au sens de Fodor, les états mentaux sont individués sans l'environnement ; au sens d'autres auteurs, la psychologie populaire attribue ses états à des individus et non à des groupes", "Les deux thèses sont distinctes, et il faut dire de laquelle on parle.", true),
        o("Burge défend l'individualisme au sens de Fodor", "Burge le combat : c'est un externalisme social."),
        o("Les deux sens sont équivalents", "Ils portent sur des questions différentes."),
        o("L'individualisme au sens de Fodor affirme que le contenu dépend de l'environnement", "C'est l'inverse : c'est l'externalisme."),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["realisme", "interpretation"], type: "qcm",
      question: "Quelle est la « position moyenne » défendue par Engel à la fin de son manuel ?",
      options: [
        o("Réalisme à l'égard des états de croyance et antiréalisme à l'égard de leurs contenus fins", "Les contenus sont indéterminés, mais l'état est réel ; la créativité des contenus survient sur des états répétitifs.", true),
        o("Antiréalisme à l'égard de tout état mental", "Ce serait un éliminativisme, qu'Engel écarte."),
        o("Réalisme complet à l'égard des contenus fins", "L'indétermination s'y oppose."),
        o("Réductionnisme des croyances aux états du cerveau", "Engel admet la survenance, non la réduction."),
      ],
    },
  ],
};
