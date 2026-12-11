import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const soiRecitReconnaissance: Chapitre = {
  id: "soi-recit-reconnaissance",
  titre: "Le soi : récit, reconnaissance et non-soi",
  resume:
    "De la question « est-ce le même ? » à la question « qui suis-je ? ». Ricœur (*Soi-même comme un autre*, 1990) : la mêmeté et l'ipséité, le caractère et la parole tenue, l'identité narrative (*Temps et récit*) ; MacIntyre, Schechtman et Taylor ; la critique de Galen Strawson (« Against Narrativity », 2004) ; le soi minimal et la conscience de soi pré-réflexive (Zahavi, Gallagher, Shoemaker) ; le non-soi bouddhique (les cinq agrégats, le char de Nāgasena, la flamme) ; les théories contemporaines du non-soi (Metzinger, Dennett) et leurs objections ; la reconnaissance (Hegel, Honneth) ; le soi dans la pensée islamique (*nafs*, *rūḥ*, *qalb*, *ʿaql* chez al-Ghazālī, les états de l'âme, l'examen de soi, la formule « qui se connaît connaît son Seigneur » et son statut).",
  notions: [
    { id: "deux-questions", nom: "Persistance et caractérisation : la question du soi" },
    { id: "ipseite", nom: "Ricœur : mêmeté, ipséité, caractère et parole tenue" },
    { id: "narrative", nom: "L'identité narrative (Ricœur, MacIntyre, Schechtman, Taylor)" },
    { id: "strawson", nom: "La critique de la narrativité (Galen Strawson)" },
    { id: "minimal", nom: "Le soi minimal et la conscience de soi pré-réflexive" },
    { id: "bouddhisme", nom: "Le non-soi bouddhique" },
    { id: "non-soi", nom: "Le non-soi contemporain (Metzinger, Dennett) et ses objections" },
    { id: "reconnaissance", nom: "La reconnaissance (Hegel, Honneth)" },
    { id: "islam", nom: "Le soi dans la pensée islamique" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "deux-questions",
      titre: "De « est-ce le même ? » à « qui suis-je ? »",
      blocs: [
        {
          b: "p",
          t: "Les deux chapitres précédents demandaient à quelles conditions une personne reste **la même** : c'est la question de la persistance. On parle aussi d'identité en un autre sens, quand on dit de quelqu'un qu'il « cherche son identité » ou qu'il a « perdu son identité » : il ne doute pas d'être la même personne qu'hier, il se demande **qui** il est, ce qui compte pour lui, à quoi il tient. C'est la question de la **caractérisation**, que Marya Schechtman (*The Constitution of Selves*, 1996) distingue nettement de la première.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La personne", t: "Ce dont on demande si elle persiste : un être qui pense, se souvient, agit, répond de ses actes. Les critères de sa persistance sont étudiés dans « L'identité personnelle : mémoire, corps, cerveau, animal »." },
            { titre: "Le soi", t: "Ce qu'on désigne en disant « je », « moi », et ce qu'on cherche quand on demande « qui suis-je ? » : un point de vue, un ensemble de valeurs et d'engagements, une histoire. Ce chapitre étudie trois façons de le comprendre : par le récit, par l'expérience vécue, par la reconnaissance d'autrui, et la thèse qu'il n'existe pas." },
          ],
        },
        {
          b: "p",
          t: "La connaissance de soi (le *cogito*, l'introspection, l'autorité de la première personne, la maxime de Delphes) est étudiée dans la section « Le soi et sa connaissance » du chapitre « Inconscient, soi, affects et identité personnelle » (domaine « Philosophie de l'esprit ») ; on n'y revient que par renvoi.",
        },
        {
          b: "retenir",
          t: [
            "Deux questions : la persistance (« est-ce le même ? ») et la caractérisation (« qui suis-je ? ») ; Schechtman (1996) les distingue.",
            "Le soi : ce que désigne « je », un point de vue, des valeurs, une histoire.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "ipseite",
      titre: "Ricœur : la mêmeté et l'ipséité",
      blocs: [
        {
          b: "p",
          t: "Paul Ricœur (1913-2005) fait, dans *Soi-même comme un autre* (1990, cinquième et sixième études), la distinction la plus utile pour penser le soi. Le latin a deux mots pour « même » : *idem* (le même, l'identique) et *ipse* (soi-même, en personne). La **mêmeté** (*idem*) est l'identité comme permanence d'une chose dans le temps ; ses composantes (identité numérique, ressemblance, continuité, permanence) sont présentées dans « Qu'est-ce que l'identité ? Notions, distinctions et histoire ». L'**ipséité** (*ipse*) est l'identité comme **maintien de soi**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le caractère : là où idem et ipse se recouvrent", t: "Le **caractère** est l'ensemble des dispositions durables (habitudes, identifications acquises à des valeurs, à des héros, à des causes) auxquelles on reconnaît une personne. Il est à la fois une permanence (*idem*) et quelque chose de mien, que j'ai fait mien (*ipse*). Ricœur dit que, dans le caractère, l'ipséité se laisse recouvrir par la mêmeté." },
            { titre: "La parole tenue : l'ipséité seule", t: "La **promesse** tenue montre l'ipséité sans l'appui de la mêmeté. Je peux avoir changé de désirs, d'opinions, d'inclinations ; si je tiens ma parole, je me maintiens. « Je maintiendrai, même si je change » : c'est un défi au temps, non une permanence. L'ipséité est ainsi liée à la responsabilité et à la fidélité, et à autrui, qui compte sur moi." },
          ],
        },
        {
          b: "p",
          t: "Le titre du livre dit le programme. « **Soi** » : un pronom réfléchi, qui dit le sujet en tant qu'il se désigne lui-même (je me souviens, je m'engage), et non un « moi » posé d'emblée comme fondement, à la manière de Descartes. « **Même** » : l'ipséité, non la mêmeté. « **Comme un autre** » : l'altérité appartient au soi de l'intérieur, et pas seulement par comparaison ; Ricœur en distingue trois formes : le **corps propre** (je ne me suis pas donné mon corps), **autrui** (le soi se constitue avec les autres, et l'estime de soi va avec la sollicitude pour autrui) et la **conscience morale** (une voix qui m'appelle et que je ne produis pas).",
        },
        {
          b: "ex",
          titre: "Lire la différence sur un exemple",
          t: "Une femme a promis à sa mère mourante de s'occuper de son jeune frère. Vingt ans plus tard, elle a changé de métier, de pays, d'opinions, de goûts ; ses amis d'enfance ne la reconnaîtraient pas. Elle continue de veiller sur son frère. Au sens de la mêmeté, elle a beaucoup changé ; au sens de l'ipséité, elle est restée elle-même. Inversement, quelqu'un peut garder exactement les mêmes habitudes et trahir toutes ses promesses.",
        },
        {
          b: "rem",
          titre: "Un même mot, d'autres sens",
          t: "Certains lexiques contemporains de métaphysique emploient « ipséité » et « mêmeté » dans un sens propre (l'ipséité comme ce qui fait qu'un être est soi, manifesté tel qu'il est et non selon ses apparences) : le piège est signalé dans « Qu'est-ce que l'identité ? Notions, distinctions et histoire ». Un de ces lexiques forge aussi le mot **iddité** (ou *ceité*) pour ce qui, en chacun, reste soi-même à travers ses changements : le corps se renouvelle presque entièrement en quelques années, et pourtant je reste « le même » moi. C'est, sous un autre nom, le substrat d'Aristote ou le soi des modernes. Hume y répondrait que nous n'avons aucune impression d'un moi qui demeure ; l'iddité serait alors une construction, non une donnée. L'ipséité de Ricœur, elle, ne prétend pas à une substance : seulement à un maintien de soi qui s'observe dans les actes.",
        },
        {
          b: "retenir",
          t: [
            "Mêmeté (*idem*) : permanence ; ipséité (*ipse*) : maintien de soi.",
            "Le caractère : idem et ipse se recouvrent. La parole tenue : l'ipséité sans l'appui de la mêmeté.",
            "« Soi-même comme un autre » : l'altérité au cœur du soi (le corps propre, autrui, la conscience).",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "narrative",
      titre: "L'identité narrative",
      blocs: [
        {
          b: "p",
          t: "Comment l'ipséité, qui n'est pas une permanence, se rapporte-t-elle à la mêmeté ? Ricœur répond, dès la conclusion de *Temps et récit* (tome III, 1985), par l'**identité narrative** : répondre à la question « qui ? », c'est raconter l'histoire d'une vie. Le récit fait tenir ensemble ce qui change et ce qui demeure.",
        },
        {
          b: "def",
          titre: "identité narrative (Ricœur)",
          t: "L'**identité narrative** est l'identité qu'un sujet acquiert en se comprenant à travers une histoire. Comme une **intrigue** rassemble des événements divers en une seule histoire (Ricœur parle de « concordance discordante » : l'intrigue intègre les accidents et les revers dans un tout qui a un sens), le récit de soi intègre les changements d'une vie dans l'unité d'un personnage. Le personnage d'une histoire tient son identité de l'intrigue même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un récit toujours révisable", t: "On peut raconter autrement sa propre vie : une même suite d'événements peut recevoir plusieurs intrigues. L'identité narrative n'est donc pas fixe ; elle est sans cesse refaite, et l'on peut se mentir à soi-même par un récit complaisant." },
            { titre: "Les cas limites", t: "Les littératures modernes offrent des personnages dont l'identité se dissout (*L'Homme sans qualités* de Musil). Ricœur y voit des cas où la mêmeté perd tout appui, et où l'ipséité apparaît nue : la question « qui suis-je ? » reste posée même quand il n'y a plus de caractère stable pour y répondre." },
            { titre: "Le récit et la promesse", t: "Le récit ne suffit pas : on peut se raconter de façon séduisante sans tenir sa parole. Ricœur articule donc l'identité narrative à l'éthique : celui qui se raconte est aussi celui qui répond de ses actes devant autrui." },
          ],
        },
        {
          b: "h",
          t: "MacIntyre, Schechtman, Taylor",
        },
        {
          b: "cartes",
          items: [
            { titre: "MacIntyre (*After Virtue*, 1981, chapitre 15)", t: "Alasdair MacIntyre soutient que l'unité d'une vie humaine est celle d'un **récit** : une quête, orientée vers un bien. On ne peut savoir ce qu'on doit faire que si l'on sait de quelle histoire, ou de quelles histoires, on fait partie. L'identité personnelle est celle du personnage d'un récit qui va de la naissance à la mort, et ce récit s'inscrit dans une **tradition** (voir « Identités collectives : groupes, nations, cultures, religions »)." },
            { titre: "Schechtman (*The Constitution of Selves*, 1996)", t: "Marya Schechtman défend la vue de l'**auto-constitution narrative** : une personne se constitue en formant un récit autobiographique et en agissant à partir de lui. Ce récit doit respecter deux contraintes : une contrainte de **réalité** (il doit s'accorder aux faits) et une contrainte d'**articulation** (on doit pouvoir, au besoin, le formuler)." },
            { titre: "Taylor (*Sources of the Self*, 1989)", t: "Charles Taylor soutient que savoir qui je suis, c'est savoir **où je me tiens** : mon identité est définie par les engagements et les identifications qui me donnent un horizon, à partir duquel je juge de ce qui est bien ou valable. Ce cadre se transmet dans des « réseaux d'interlocution » (on devient soi parmi d'autres), et nous comprenons notre vie comme une histoire orientée vers le bien." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Identité narrative (Ricœur, *Temps et récit*, 1985) : se comprendre par une histoire ; l'intrigue intègre les changements (concordance discordante).",
            "MacIntyre (1981) : l'unité d'une vie est celle d'un récit-quête, inscrit dans une tradition.",
            "Schechtman (1996) : l'auto-constitution narrative, sous contraintes de réalité et d'articulation. Taylor (1989) : savoir où je me tiens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "strawson",
      titre: "Contre la narrativité : Galen Strawson",
      blocs: [
        {
          b: "p",
          t: "Galen Strawson (« Against Narrativity », *Ratio*, 2004) attaque ce qu'il considère comme un lieu commun de la philosophie et de la psychologie contemporaines. Il distingue deux thèses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La thèse psychologique", t: "Une thèse **descriptive** : les êtres humains vivent et éprouvent leur vie comme un récit ou une histoire. Strawson la juge fausse pour beaucoup de gens." },
            { titre: "La thèse éthique", t: "Une thèse **normative** : se comprendre comme un récit est nécessaire à une bonne vie, ou à une vie pleinement humaine. Strawson la juge fausse aussi, et dangereuse : elle pousse à la fabulation, à la révision complaisante de son passé." },
          ],
        },
        {
          b: "p",
          t: "Strawson distingue deux tempéraments. Les **diachroniques** se sentent naturellement présents dans leur passé et leur avenir : celui qui était là il y a vingt ans, c'était « moi ». Les **épisodiques**, dont il dit faire partie, ne sentent pas que le soi qu'ils sont maintenant était là dans le passé lointain : ils savent que c'est le même être humain, mais ne s'y vivent pas. Il soutient que les épisodiques peuvent vivre des vies parfaitement bonnes, riches en amitié et en responsabilité, sans aucun récit de soi, et cite des écrivains qu'il juge épisodiques.",
        },
        {
          b: "p",
          t: "Les défenseurs de la narrativité répondent qu'il faut distinguer un récit explicite (raconter sa vie) d'une compréhension implicite (agir à partir de projets, tenir ses promesses, se reconnaître responsable de son passé). Même l'épisodique répond de ses actes passés et fait des projets : il a donc, au moins en ce sens faible, une identité narrative. Le débat porte alors sur le degré, et sur la question de savoir si l'unité narrative est une **norme** de la vie bonne.",
        },
        {
          b: "retenir",
          t: [
            "Strawson (2004) : la thèse psychologique (nous vivons notre vie comme un récit) et la thèse éthique (il le faut) sont fausses.",
            "Diachroniques et épisodiques : on peut vivre bien sans récit de soi.",
            "Réponse : la narrativité faible (projets, promesses, responsabilité) se trouve même chez l'épisodique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "minimal",
      titre: "Le soi minimal",
      blocs: [
        {
          b: "p",
          t: "Avant tout récit, il semble y avoir un soi plus élémentaire : le fait même que mes expériences se donnent **à moi**. Quand j'ai mal, je n'ai pas à chercher à qui appartient la douleur. La phénoménologie (Husserl, Sartre) parle d'une conscience de soi **pré-réflexive** : non pas une pensée qui me prend pour objet, mais la façon dont toute expérience est vécue en première personne (la conscience non positionnelle de soi chez Sartre est présentée dans « Conscience, qualia et phénoménologie »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Zahavi : le soi minimal", t: "Dan Zahavi (*Subjectivity and Selfhood*, 2005) défend que le soi, au sens minimal, est la **mienneté** (*for-me-ness*) de l'expérience : la manière dont chaque expérience se donne comme mienne. Ce soi n'est ni une chose derrière l'expérience ni une construction narrative ; il est une dimension de l'expérience elle-même." },
            { titre: "Gallagher : minimal et narratif", t: "Shaun Gallagher (« Philosophical conceptions of the self », 2000) distingue le **soi minimal** (le sentiment d'être celui qui a l'expérience, ou sens de la propriété, et celui qui agit, ou sens de l'agentivité) et le **soi narratif**, étendu dans le temps, fait de souvenirs et de projets. Des pathologies les dissocient : dans certaines schizophrénies, le patient a des pensées qu'il ne sent pas comme siennes." },
            { titre: "Shoemaker : l'immunité à l'erreur d'identification", t: "Sydney Shoemaker (« Self-Reference and Self-Awareness », 1968), à la suite de Wittgenstein (*Le Cahier bleu*), remarque que, dans « j'ai mal », je peux me tromper sur la douleur, mais non sur **qui** a mal : je ne peux pas reconnaître la douleur tout en me trompant sur la personne qui l'éprouve. Cette **immunité à l'erreur par méprise sur la personne** montre que la conscience de soi n'est pas l'identification d'un objet parmi d'autres." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Soi minimal (Zahavi 2005) : la mienneté de l'expérience, conscience de soi pré-réflexive.",
            "Gallagher (2000) : soi minimal (propriété, agentivité) et soi narratif ; des pathologies les dissocient.",
            "Shoemaker (1968) : dans « j'ai mal », pas d'erreur possible sur qui a mal.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "bouddhisme",
      titre: "Le non-soi bouddhique",
      blocs: [
        {
          b: "p",
          t: "La thèse la plus radicale sur le soi est qu'il n'existe pas. Elle a sa forme la plus ancienne et la plus élaborée dans le bouddhisme : la doctrine du **non-soi** (pali *anattā*, sanskrit *anātman*), l'une des trois marques de l'existence avec l'impermanence (*anicca*) et l'insatisfaction ou souffrance (*dukkha*).",
        },
        {
          b: "def",
          titre: "les cinq agrégats (khandha)",
          t: [
            "Selon les textes anciens, ce qu'on appelle une personne se compose de **cinq agrégats** (pali *khandha*, sanskrit *skandha*) : la forme matérielle (*rūpa*, le corps) ; la sensation (*vedanā*, agréable, désagréable ou neutre) ; la perception (*saññā*, la reconnaissance des objets) ; les formations mentales (*saṅkhāra*, volitions et dispositions) ; la conscience (*viññāṇa*).",
            "Dans le *Discours sur la marque du non-soi* (*Anattalakkhaṇa Sutta*), le Bouddha examine chacun d'eux : il est impermanent ; ce qui est impermanent est insatisfaisant ; de ce qui est impermanent et insatisfaisant, il ne convient pas de dire « ceci est à moi, ceci je le suis, ceci est mon soi ». Il n'y a pas, en dehors des agrégats, un soi qui les possède.",
          ],
        },
        {
          b: "ex",
          titre: "Le char de Nāgasena",
          t: "Dans les *Questions de Milinda* (*Milindapañha*), le roi grec Ménandre (Milinda) interroge le moine Nāgasena, qui dit que son nom ne désigne aucune personne réelle. Nāgasena demande au roi, venu en char, ce qu'est le char : le timon ? l'essieu ? les roues ? la caisse ? Rien de cela. Toutes ces parties ensemble ? Non plus. Quelque chose d'autre que ces parties ? Non. « Char » est donc une **désignation** qui dépend de ses parties, un nom commode, non le nom d'une chose de plus. De même, « Nāgasena » est une désignation qui dépend des cinq agrégats.",
        },
        {
          b: "ex",
          titre: "La flamme de la lampe",
          t: "Le roi demande : celui qui renaît est-il le même que celui qui est mort, ou un autre ? Nāgasena répond : ni le même ni un autre. Une lampe brûle toute la nuit : la flamme de la première veille est-elle celle de la dernière ? Non. Est-ce une autre ? Non plus : c'est en dépendance de la même lampe que la lumière a brûlé toute la nuit. De même, le lait devient caillé, puis beurre, puis beurre clarifié, sans qu'on puisse dire que c'est la même chose ni une autre. La continuité d'une **série** causale (*santāna*) remplace l'identité d'un soi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deux vérités", t: "Les écoles bouddhiques distinguent une vérité **conventionnelle** (où l'on dit « je », « Nāgasena », « le char ») et une vérité **ultime** (où il n'y a que des éléments qui naissent et disparaissent en dépendance les uns des autres). « Ni le même ni un autre » ne nie donc pas le tiers exclu : il refuse d'appliquer « même » et « autre » à une chose qui n'existe que conventionnellement." },
            { titre: "Les personnalistes et Vasubandhu", t: "Une école ancienne, les *pudgalavādin* (« ceux qui affirment la personne »), soutenait qu'il existe une personne ni identique aux agrégats ni distincte d'eux, pour rendre compte de la mémoire, de la responsabilité et de la renaissance. Vasubandhu (IVe-Ve siècle), dans le commentaire de son *Abhidharmakośa* (chapitre 9), la réfute au nom du non-soi." },
          ],
        },
        {
          b: "h",
          t: "Les objections",
        },
        {
          b: "liste",
          items: [
            "**Qui est libéré ?** Si personne n'existe, qui atteint la libération, qui fait l'effort, à qui profite l'enseignement ? Les bouddhistes répondent que la série causale suffit pour parler conventionnellement d'effort et de résultat.",
            "**La responsabilité.** Si celui qui renaît n'est ni le même ni un autre, est-il juste qu'il porte les fruits des actes passés ? La réponse invoque la continuité causale ; ses critiques jugent qu'elle ne suffit pas à fonder un mérite personnel.",
            "**La mémoire.** Comment un souvenir peut-il être le mien s'il n'y a pas de moi ? C'était l'objection des personnalistes.",
            "**L'expérience.** Le soi minimal de la phénoménologie (section précédente) semble un donné : chaque expérience est vécue comme mienne. Certains bouddhologues (Mark Siderits, *Personal Identity and Buddhist Philosophy*, 2003) défendent une lecture réductionniste proche de Parfit ; d'autres lisent le non-soi comme la négation d'un soi permanent et indépendant, non de toute subjectivité.",
          ],
        },
        {
          b: "retenir",
          t: [
            "*Anattā* : pas de soi en dehors des cinq agrégats (forme, sensation, perception, formations, conscience) ; chacun est impermanent, donc « pas mon soi ».",
            "Le char de Nāgasena : un nom qui dépend des parties. La flamme : ni la même ni une autre ; une série causale.",
            "Vérité conventionnelle et vérité ultime ; les personnalistes réfutés par Vasubandhu ; objections : libération, responsabilité, mémoire, expérience.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "non-soi",
      titre: "Le non-soi contemporain et ses objections",
      blocs: [
        {
          b: "p",
          t: "La thèse du non-soi a des formes modernes. Hume ne trouvait qu'un faisceau de perceptions (voir « L'identité personnelle : mémoire, corps, cerveau, animal ») ; Parfit pensait que sa conception rejoignait celle du Bouddha (voir « Parfit : fission, téléportation et ce qui compte »). Deux auteurs contemporains vont plus loin.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Metzinger : le modèle de soi", t: "Thomas Metzinger (*Being No One*, 2003 ; *The Ego Tunnel*, 2009) soutient que personne n'a jamais été ni n'a eu un soi. Le cerveau construit un **modèle de soi** phénoménal, une représentation de l'organisme comme un tout ; ce modèle est **transparent** : nous ne le voyons pas comme un modèle, nous voyons à travers lui, et nous le prenons pour une chose réelle. Le soi est ce contenu, non une entité." },
            { titre: "Dennett : un centre de gravité narratif", t: "Daniel Dennett (« The Self as a Center of Narrative Gravity », 1992) compare le soi au **centre de gravité** d'un objet : un point abstrait très utile pour prédire le comportement de l'objet, mais qui n'est pas une partie de l'objet (aucun atome n'est le centre de gravité). Le soi est le centre de gravité des récits que le cerveau produit à son propre sujet : une fiction théorique utile." },
          ],
        },
        {
          b: "h",
          t: "Les objections",
        },
        {
          b: "cartes",
          items: [
            { titre: "Qui a l'illusion ?", t: "Si le soi est une illusion, il faut quelqu'un qui en soit la victime. Une illusion est une manière dont les choses apparaissent à quelqu'un. Dire que le soi est une illusion semble donc le supposer. Metzinger répond que le modèle peut apparaître sans que quelqu'un, au-delà du système qui le produit, le contemple ; ses critiques jugent que l'apparence en première personne reste inexpliquée." },
            { titre: "Le soi minimal", t: "Zahavi objecte que ces théories réfutent un soi substantiel et immuable, que la phénoménologie n'affirme pas ; elles laissent intacte la mienneté de l'expérience, qui est un fait, non une théorie." },
            { titre: "Le prix pratique", t: "Sans soi, que deviennent l'amour (qui aime-t-on ?), la promesse, la responsabilité ? Dennett répond qu'un centre de gravité est réel au sens où il compte pour les prédictions et les pratiques, même s'il n'est pas une chose. Ses critiques jugent qu'un « personnage de fiction utile » ne peut pas être puni ni pardonné." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Metzinger (2003) : un modèle de soi transparent ; personne n'a jamais eu de soi.",
            "Dennett (1992) : le soi comme centre de gravité narratif, abstraction utile.",
            "Objections : une illusion suppose quelqu'un qui l'a ; le soi minimal n'est pas réfuté ; la pratique (amour, promesse, responsabilité) suppose un soi.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "reconnaissance",
      titre: "La reconnaissance",
      blocs: [
        {
          b: "p",
          t: "Une troisième tradition soutient que le soi ne se constitue ni dans un récit solitaire ni dans l'expérience intérieure seule, mais dans la **relation à autrui** : on devient soi en étant reconnu.",
        },
        {
          b: "h",
          t: "Hegel : la conscience de soi et la lutte",
        },
        {
          b: "p",
          t: "Dans la *Phénoménologie de l'esprit* (1807, chapitre IV), Hegel soutient que la conscience de soi n'atteint sa certitude que dans **une autre conscience de soi** : je ne suis sûr d'être un sujet libre que si un autre sujet libre me reconnaît comme tel. Chacun veut être reconnu sans reconnaître ; d'où une **lutte** à mort pour la reconnaissance. Celui qui préfère la vie à la liberté se soumet : il devient l'esclave ; celui qui a risqué sa vie devient le maître.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'impasse du maître", t: "Le maître est reconnu, mais par un esclave, qu'il ne reconnaît pas comme un égal : sa reconnaissance n'a donc pas la valeur qu'il cherchait. Il dépend de l'esclave, qui travaille pour lui." },
            { titre: "Le chemin de l'esclave", t: "L'esclave, par la peur de la mort et par le **travail**, qui transforme les choses, se forme lui-même et prend conscience de soi dans ce qu'il produit. La reconnaissance véritable ne peut être que **réciproque**. La lecture d'Alexandre Kojève (cours de 1933-1939), qui a fait de ce passage le cœur de Hegel en France, est évoquée dans « Espace et temps de Hegel à Deleuze » (domaine « Philosophie de la nature »)." },
          ],
        },
        {
          b: "h",
          t: "Honneth : trois formes de reconnaissance",
        },
        {
          b: "p",
          t: "Axel Honneth (*La Lutte pour la reconnaissance*, 1992) reprend Hegel avec la psychologie sociale de George Herbert Mead. Il distingue trois formes de reconnaissance, dont chacune donne au sujet un rapport positif à lui-même, et trois formes de mépris qui le blessent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'amour", t: "Dans les relations proches (parents, amis, amants), on est reconnu comme un être de besoins. Il en naît la **confiance en soi**. Le mépris correspondant : la violence faite au corps." },
            { titre: "Le droit", t: "Dans la communauté juridique, on est reconnu comme une personne responsable, égale aux autres. Il en naît le **respect de soi**. Le mépris correspondant : la privation de droits, l'exclusion." },
            { titre: "La solidarité", t: "Dans une communauté de valeurs, on est reconnu pour ses qualités et sa contribution particulières. Il en naît l'**estime de soi**. Le mépris correspondant : le dénigrement d'une manière de vivre." },
          ],
        },
        {
          b: "p",
          t: "La reconnaissance a une dimension politique : des groupes réclament que leur identité soit reconnue. Charles Taylor (« La politique de la reconnaissance », 1992) en a fait le centre d'un débat sur le multiculturalisme, exposé dans « Identités collectives : groupes, nations, cultures, religions ».",
        },
        {
          b: "retenir",
          t: [
            "Hegel (1807) : la conscience de soi exige la reconnaissance d'une autre ; lutte, maître et esclave ; seule une reconnaissance réciproque satisfait.",
            "Honneth (1992) : amour (confiance en soi), droit (respect de soi), solidarité (estime de soi) ; trois mépris correspondants.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "islam",
      titre: "Le soi dans la pensée islamique",
      blocs: [
        {
          b: "p",
          t: "La tradition islamique a un vocabulaire riche pour le soi, et une conception où il est à la fois **donné** (créé, avec une nature première) et **à former** (purifié, examiné, conduit). On en présente ici ce qui touche l'identité du soi ; la théorie de l'âme (Rāzī, Avicenne) est exposée dans « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "h",
          t: "Quatre noms pour une seule réalité : al-Ghazālī",
        },
        {
          b: "p",
          t: "Dans le livre « Les merveilles du cœur » (*ʿAjāʾib al-qalb*) de l'*Iḥyāʾ ʿulūm al-dīn*, al-Ghazālī (m. 505/1111) explique quatre mots : *qalb* (cœur), *rūḥ* (esprit), *nafs* (âme) et *ʿaql* (intellect). Chacun a un sens premier, propre et distinct ; et tous ont un **second sens**, commun, où ils désignent une seule et même réalité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Qalb", t: "Au premier sens, le morceau de chair en forme de pomme de pin, dans la poitrine, à gauche. Au second, une réalité subtile, d'ordre divin et spirituel (*laṭīfa rabbāniyya rūḥāniyya*), attachée à ce cœur de chair : c'est elle qui est la réalité de l'homme, qui perçoit et qui connaît, à qui s'adresse le commandement, qui est blâmée et rétribuée." },
            { titre: "Rūḥ", t: "Au premier sens, un corps subtil, né de la cavité du cœur, qui se répand dans les veines et porte la vie, comme la lumière d'une lampe se répand dans une maison. Au second, la même réalité subtile." },
            { titre: "Nafs", t: "Au premier sens, ce qui réunit en l'homme la colère et l'appétit : la *nafs* qu'il faut combattre. Au second, la réalité de l'homme, son soi, qui prend divers états selon qu'elle obéit ou résiste." },
            { titre: "ʿAql", t: "Au premier sens, la connaissance des réalités des choses. Au second, ce qui connaît : la même réalité subtile." },
          ],
        },
        {
          b: "rem",
          titre: "Plusieurs noms, une seule chose",
          t: "La leçon d'al-Ghazālī est un cas d'identité au sens de Frege : quatre noms, chacun avec son mode de présentation (le cœur comme siège de la connaissance, l'esprit comme principe de vie, l'âme comme sujet des passions, l'intellect comme ce qui comprend), désignent une seule réalité (voir « Identité, nécessité et référence : de Frege à Kripke »). On ne confond pas les sens premiers, qui sont distincts, avec le second sens, où les noms sont coréférentiels.",
        },
        {
          b: "h",
          t: "Les états de l'âme et l'examen de soi",
        },
        {
          b: "p",
          t: "Le Coran nomme des états de la *nafs* : l'âme qui pousse au mal (*al-nafs al-ammāra bi-l-sūʾ*, Coran 12:53), l'âme qui se blâme (*al-nafs al-lawwāma*, Coran 75:2), l'âme apaisée (*al-nafs al-muṭmaʾinna*, Coran 89:27) ; et il fait dépendre le salut de la purification de l'âme : « Par l'âme et Celui qui l'a harmonieusement façonnée, et lui a inspiré son libertinage et sa piété ! A réussi, celui qui la purifie ; et a perdu, celui qui la corrompt » (Coran 91:7-10). Le texte arabe de ces versets est donné dans « Âme et volonté dans la tradition islamique ». Le soi est ici une **même âme** qui passe par des états : son identité n'est pas mise en doute, mais elle est l'objet d'un travail.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'examen de soi (muḥāsaba)", t: "Une parole attribuée au calife ʿUmar demande de se juger soi-même avant d'être jugé. Al-Ghazālī consacre un livre de l'*Iḥyāʾ* à la vigilance et à l'examen de soi (*al-murāqaba wa-l-muḥāsaba*) : faire chaque soir le compte de ses actes. On y retrouve l'ipséité de Ricœur (se maintenir, répondre de soi) dans un cadre où le juge ultime est Dieu." },
            { titre: "L'oubli de soi", t: "« Ne soyez pas comme ceux qui ont oublié Dieu : Il leur a fait oublier leurs propres personnes » (Coran 59:19, texte arabe dans la section « Le soi et sa connaissance » du chapitre « Inconscient, soi, affects et identité personnelle »). Le soi se perd quand il perd son rapport à Dieu : l'identité du soi est relationnelle, comme chez les penseurs de la reconnaissance, mais la relation première est avec le Créateur." },
            { titre: "« Qui se connaît connaît son Seigneur »", t: "Cette formule est très souvent citée comme une parole du Prophète ; plusieurs savants du ḥadīth ne la tiennent pas pour établie comme telle. On la cite donc comme une sentence des maîtres du soufisme et de la sagesse, non comme un ḥadīth. Rāzī s'en sert dans un argument sceptique (présenté dans la section « Le soi et sa connaissance »)." },
            { titre: "Le référent du « je »", t: "Avicenne (l'homme volant) et Rāzī dans ses dernières œuvres soutiennent que ce que « je » désigne est l'âme, non le corps, dont je peux ignorer les parties tout en sachant que j'existe (voir les sections « Avicenne et l'homme volant » et « Rāzī : la réalité de l'homme » du chapitre « Âme et volonté dans la tradition islamique »). C'est une thèse sur le soi minimal : la présence à soi ne passe pas par la perception du corps." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Face au non-soi (bouddhique ou contemporain), la tradition islamique affirme un soi réel, créé et responsable : la *nafs* qui sera rétribuée de ce qu'elle a fait. Les objections faites au non-soi (qui a l'illusion ? qui est responsable ? qui est libéré ?) sont aussi celles que les théologiens musulmans auraient faites ; elles montrent que la pratique morale et religieuse suppose un sujet qui demeure.",
            "Face à l'identité narrative, elle reconnaît la part de construction (le soi se forme, se raconte, se purifie) sans faire du récit le **fondement** de l'identité : on n'est pas ce qu'on se raconte, on est une âme créée, qui répond de ses actes, et dont l'histoire est connue de Dieu mieux que d'elle-même. Elle reconnaît aussi, avec Hegel et Honneth, que le soi se forme dans la relation ; mais la relation qui le constitue d'abord est celle de la créature à son Créateur.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Al-Ghazālī : *qalb*, *rūḥ*, *nafs*, *ʿaql* ont chacun un sens propre, et un second sens commun : la réalité subtile qui est l'homme même.",
            "États de l'âme (12:53, 75:2, 89:27) et purification (91:7-10) : une même âme, objet d'un travail ; l'examen de soi (*muḥāsaba*).",
            "« Qui se connaît connaît son Seigneur » : sentence, non ḥadīth établi. Le « je » désigne l'âme (Avicenne, Rāzī).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["deux-questions"], type: "qcm", question: "Quelle question le présent chapitre pose-t-il, à la différence des chapitres sur les critères d'identité personnelle ?",
      options: [
        o("« Qui suis-je ? » : la question de la caractérisation du soi", "Les critères répondent à « est-ce la même personne ? ».", true),
        o("« Est-ce la même personne qu'hier ? »", "C'est la question de la persistance."),
        o("« Combien y a-t-il de personnes dans la pièce ? »", "Ce n'est pas la question du chapitre."),
        o("« Le monde extérieur existe-t-il ? »", "C'est une question de théorie de la connaissance."),
      ] },
    { id: "e02", niveau: 1, notions: ["ipseite"], type: "qcm", question: "Chez Ricœur, qu'est-ce que l'ipséité ?",
      options: [
        o("L'identité comme maintien de soi, dont la parole tenue est le modèle", "*Ipse* : soi-même, en personne.", true),
        o("L'identité comme permanence d'une chose dans le temps", "C'est la mêmeté (*idem*)."),
        o("La ressemblance parfaite entre deux choses", "C'est l'identité qualitative."),
        o("L'absence de soi", "C'est la thèse du non-soi."),
      ] },
    { id: "e03", niveau: 1, notions: ["bouddhisme"], type: "nombre", question: "Combien d'agrégats (khandha) composent, selon les textes bouddhiques anciens, ce qu'on appelle une personne ?", reponse: 5,
      pourquoi: "La forme matérielle, la sensation, la perception, les formations mentales et la conscience." },
    { id: "e04", niveau: 1, notions: ["narrative"], type: "qcm", question: "Qu'est-ce que l'identité narrative ?",
      options: [
        o("L'identité qu'un sujet acquiert en se comprenant à travers l'histoire de sa vie", "Le récit intègre les changements dans l'unité d'un personnage.", true),
        o("L'identité d'un roman avec un autre", "Il s'agit de l'identité d'une personne."),
        o("L'identité numérique d'un corps", "C'est la mêmeté."),
        o("Le fait d'avoir écrit son autobiographie", "Il ne faut pas l'avoir écrite."),
      ] },
    { id: "e05", niveau: 1, notions: ["reconnaissance"], type: "qcm", question: "Selon Hegel (1807), où la conscience de soi trouve-t-elle sa certitude ?",
      options: [
        o("Dans une autre conscience de soi qui la reconnaît", "D'où la lutte pour la reconnaissance.", true),
        o("Dans l'introspection solitaire", "Hegel soutient le contraire."),
        o("Dans la perception du corps", "Ce n'est pas sa thèse."),
        o("Dans la possession des choses", "Le désir des choses ne suffit pas."),
      ] },
    { id: "e06", niveau: 1, notions: ["islam"], type: "qcm", question: "Selon al-Ghazālī, que désignent *qalb*, *rūḥ*, *nafs* et *ʿaql* dans leur second sens ?",
      options: [
        o("Une seule et même réalité subtile, qui est la réalité de l'homme", "Chaque mot a aussi un sens premier distinct.", true),
        o("Quatre organes distincts", "C'est plutôt le sens premier de certains d'entre eux."),
        o("Quatre âmes dans un même homme", "Il n'y a qu'une réalité."),
        o("Quatre degrés de la connaissance", "Ce n'est pas son analyse."),
      ] },
    { id: "e07", niveau: 1, notions: ["non-soi"], type: "vraifaux", affirmation: "Pour Dennett (1992), le soi est comme le centre de gravité d'un objet : une abstraction utile, qui n'est pas une partie de l'objet.", juste: true,
      pourquoi: "Aucun atome n'est le centre de gravité ; de même, aucune partie du cerveau n'est le soi. C'est un « centre de gravité narratif »." },
    { id: "e08", niveau: 1, notions: ["minimal"], type: "qcm", question: "Qu'est-ce que le soi minimal selon Zahavi ?",
      options: [
        o("La mienneté de l'expérience : chaque expérience se donne comme mienne", "Ni chose derrière l'expérience, ni construction narrative.", true),
        o("Le récit de sa vie", "C'est le soi narratif."),
        o("Le corps", "Ce n'est pas sa thèse."),
        o("Une illusion", "C'est la thèse de Metzinger."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["ipseite"], type: "qcm", question: "Pourquoi le caractère est-il, pour Ricœur, le lieu où mêmeté et ipséité se recouvrent ?",
      options: [
        o("Parce qu'il est un ensemble de dispositions durables (permanence) que j'ai faites miennes (soi)", "L'ipséité s'y laisse recouvrir par la mêmeté.", true),
        o("Parce qu'il ne change jamais", "Il peut changer ; il est durable."),
        o("Parce qu'il est inné", "Il comprend des identifications acquises."),
        o("Parce qu'il est une promesse", "La promesse est l'ipséité sans la mêmeté."),
      ] },
    { id: "e10", niveau: 2, notions: ["ipseite"], type: "qcm", question: "Quelles sont, chez Ricœur, les trois formes de l'altérité au cœur du soi ?",
      options: [
        o("Le corps propre, autrui et la conscience morale", "« Comme un autre » : l'altérité appartient au soi de l'intérieur.", true),
        o("Le père, la mère et l'enfant", "Ce n'est pas sa division."),
        o("Le ça, le moi et le surmoi", "C'est la seconde topique de Freud."),
        o("Le passé, le présent et l'avenir", "Ce n'est pas sa division."),
      ] },
    { id: "e11", niveau: 2, notions: ["narrative"], type: "qcm", question: "Selon MacIntyre (*After Virtue*, 1981), qu'est-ce qui fait l'unité d'une vie humaine ?",
      options: [
        o("L'unité d'un récit, d'une quête orientée vers un bien, inscrite dans une tradition", "On sait ce qu'on doit faire si l'on sait de quelle histoire on fait partie.", true),
        o("La continuité du corps", "Ce n'est pas sa thèse."),
        o("La mémoire de tous ses actes", "Ce n'est pas sa thèse."),
        o("La reconnaissance par l'État", "Ce n'est pas sa thèse."),
      ] },
    { id: "e12", niveau: 2, notions: ["narrative"], type: "qcm", question: "Quelles contraintes Schechtman impose-t-elle au récit qui constitue le soi ?",
      options: [
        o("Une contrainte de réalité (s'accorder aux faits) et une contrainte d'articulation (pouvoir le formuler)", "Sinon, n'importe quelle fable ferait un soi.", true),
        o("Il doit être écrit et publié", "Il n'a pas à être écrit."),
        o("Il doit être approuvé par autrui", "Ce n'est pas l'une de ses deux contraintes."),
        o("Il doit commencer à la naissance", "Ce n'est pas une de ses contraintes."),
      ] },
    { id: "e13", niveau: 2, notions: ["strawson"], type: "qcm", question: "Comment Galen Strawson se décrit-il lui-même ?",
      options: [
        o("Comme un épisodique : il ne sent pas que le soi qu'il est maintenant était là dans le passé lointain", "Il soutient qu'on peut vivre bien ainsi.", true),
        o("Comme un diachronique", "Il se dit épisodique."),
        o("Comme un bouddhiste", "Ce n'est pas ainsi qu'il se décrit."),
        o("Comme un narrativiste", "Il critique la narrativité."),
      ] },
    { id: "e14", niveau: 2, notions: ["bouddhisme"], type: "qcm", question: "Que montre le char de Nāgasena ?",
      options: [
        o("Que « char » est une désignation qui dépend de ses parties, non le nom d'une chose de plus ; de même pour « Nāgasena »", "Ni une partie, ni toutes ensemble, ni autre chose.", true),
        o("Qu'un char est identique à ses roues", "Nāgasena le nie."),
        o("Que le char n'existe pas du tout, même conventionnellement", "Il existe comme désignation conventionnelle."),
        o("Que le roi n'est pas venu en char", "Il est venu en char."),
      ] },
    { id: "e15", niveau: 2, notions: ["reconnaissance"], type: "qcm", question: "Selon Honneth, quel rapport à soi naît de la reconnaissance juridique (le droit) ?",
      options: [
        o("Le respect de soi", "On est reconnu comme une personne responsable, égale aux autres.", true),
        o("La confiance en soi", "Elle naît de l'amour."),
        o("L'estime de soi", "Elle naît de la solidarité."),
        o("L'oubli de soi", "Ce n'est pas l'une des trois formes."),
      ] },
    { id: "e16", niveau: 2, notions: ["islam"], type: "vraifaux", affirmation: "La formule « qui se connaît connaît son Seigneur » est un ḥadīth établi selon les savants du ḥadīth.", juste: false,
      pourquoi: "Plusieurs savants du ḥadīth ne la tiennent pas pour établie comme parole du Prophète ; on la cite comme sentence des maîtres du soufisme et de la sagesse." },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["ipseite"], type: "qcm", question: "Une femme a changé de métier, de pays, d'opinions, mais tient depuis vingt ans la promesse faite à sa mère. Comment le décrire avec Ricœur ?",
      options: [
        o("Faible mêmeté, forte ipséité : elle s'est maintenue sans permanence", "La parole tenue est l'ipséité sans l'appui de la mêmeté.", true),
        o("Forte mêmeté, faible ipséité", "C'est l'inverse."),
        o("Elle n'est plus la même personne", "La question de la persistance n'est pas en cause."),
        o("Elle illustre le non-soi", "Elle illustre le maintien de soi."),
      ] },
    { id: "e18", niveau: 3, notions: ["narrative"], type: "qcm", question: "Que veut dire Ricœur par « concordance discordante » ?",
      options: [
        o("L'intrigue intègre les accidents et les revers dans un tout qui a un sens", "Le récit de soi fait de même avec les changements d'une vie.", true),
        o("Le récit doit éviter tout événement imprévu", "Il intègre au contraire l'imprévu."),
        o("Deux récits contradictoires d'une même vie", "Ce n'est pas le sens de l'expression."),
        o("L'accord entre deux personnes", "Ce n'est pas le sens."),
      ] },
    { id: "e19", niveau: 3, notions: ["strawson"], type: "qcm", question: "Comment les défenseurs de la narrativité répondent-ils à Strawson ?",
      options: [
        o("En distinguant le récit explicite d'une narrativité faible (projets, promesses, responsabilité du passé), qu'on trouve même chez l'épisodique", "Le débat porte alors sur le degré et la norme.", true),
        o("En niant que des épisodiques existent", "Ce n'est pas leur réponse principale."),
        o("En reconnaissant que le soi n'existe pas", "Ce n'est pas leur position."),
        o("En exigeant que chacun écrive son autobiographie", "Ce n'est pas leur réponse."),
      ] },
    { id: "e20", niveau: 3, notions: ["minimal"], type: "qcm", question: "Que veut dire l'immunité à l'erreur par méprise sur la personne (Shoemaker, 1968) ?",
      options: [
        o("Dans « j'ai mal », je peux me tromper sur la douleur, mais non sur qui a mal", "La conscience de soi n'est pas l'identification d'un objet parmi d'autres.", true),
        o("On ne peut jamais se tromper sur soi-même", "On peut se tromper sur bien des choses à son sujet."),
        o("La douleur est toujours réelle", "Ce n'est pas la thèse."),
        o("Les autres ne peuvent pas savoir que j'ai mal", "Ce n'est pas la thèse."),
      ] },
    { id: "e21", niveau: 3, notions: ["bouddhisme"], type: "qcm", question: "Que répond Nāgasena à la question : celui qui renaît est-il le même ou un autre ?",
      options: [
        o("Ni le même ni un autre, comme la flamme d'une lampe qui brûle toute la nuit", "La continuité d'une série causale remplace l'identité d'un soi.", true),
        o("Le même, car l'âme passe d'un corps à l'autre", "Il nie qu'il y ait un soi qui passe."),
        o("Un autre, sans aucun lien", "Il maintient une continuité causale."),
        o("Il refuse de répondre", "Il répond par l'image de la flamme."),
      ] },
    { id: "e22", niveau: 3, notions: ["non-soi"], type: "qcm", question: "Que signifie, chez Metzinger, que le modèle de soi est « transparent » ?",
      options: [
        o("Nous ne le voyons pas comme un modèle : nous voyons à travers lui, et le prenons pour une chose réelle", "D'où l'illusion d'avoir un soi.", true),
        o("Il est visible au microscope", "Ce n'est pas le sens."),
        o("Il est honnête", "Le mot a un sens technique."),
        o("Il n'a aucun contenu", "Il a un contenu : l'organisme comme un tout."),
      ] },
    { id: "e23", niveau: 3, notions: ["reconnaissance"], type: "qcm", question: "Pourquoi la position du maître est-elle une impasse chez Hegel ?",
      options: [
        o("Parce qu'il est reconnu par un esclave qu'il ne reconnaît pas comme égal : cette reconnaissance n'a pas la valeur qu'il cherchait", "Seule une reconnaissance réciproque satisfait.", true),
        o("Parce qu'il travaille trop", "C'est l'esclave qui travaille."),
        o("Parce qu'il a peur de la mort", "C'est l'esclave qui a préféré la vie."),
        o("Parce qu'il n'est pas reconnu du tout", "Il est reconnu, mais par un inférieur."),
      ] },
    { id: "e24", niveau: 3, notions: ["islam"], type: "qcm", question: "Que montrent les états de l'âme nommés par le Coran (qui pousse au mal, qui se blâme, apaisée) pour l'identité du soi ?",
      options: [
        o("Une même âme passe par des états : son identité n'est pas mise en doute, mais elle est l'objet d'un travail", "D'où la purification (91:7-10) et l'examen de soi.", true),
        o("Qu'il y a trois âmes en chaque homme", "Il s'agit d'états d'une même âme."),
        o("Que l'âme n'existe pas", "Ils supposent une âme."),
        o("Que le soi est une fiction narrative", "Ce n'est pas la conception coranique."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["bouddhisme"], type: "formaliser", phrase: "Le char n'est ni le timon ni l'essieu.", dictionnaire: { c: "le char", t: "le timon", e: "l'essieu" }, attendue: "c ≠ t ∧ c ≠ e",
      explication: "C'est le début de l'enquête de Nāgasena : le char n'est identique à aucune de ses parties." },
    { id: "e26", niveau: 4, notions: ["bouddhisme"], type: "validite", premisses: ["∀x(Ix → x ≠ s)", "Ia"], conclusion: "a ≠ s",
      explication: "Valide. Avec I : « est impermanent », s : le soi, a : la forme matérielle. C'est le raisonnement du *Discours sur la marque du non-soi* : ce qui est impermanent n'est pas le soi ; la forme est impermanente ; donc la forme n'est pas le soi. Il se répète pour chaque agrégat." },
    { id: "e27", niveau: 4, notions: ["islam", "ipseite"], type: "validite", premisses: ["q = r", "r = n", "n = c"], conclusion: "q = c",
      explication: "Valide par transitivité. Si, au second sens d'al-Ghazālī, le cœur (q) est l'esprit (r), l'esprit est l'âme (n) et l'âme est l'intellect (c), alors le cœur est l'intellect : quatre noms, une seule réalité." },
    { id: "e28", niveau: 4, notions: ["islam"], type: "qcm", question: "En quoi l'analyse d'al-Ghazālī ressemble-t-elle à l'exemple de Frege (l'étoile du soir et l'étoile du matin) ?",
      options: [
        o("Plusieurs noms, avec des modes de présentation différents, désignent une seule réalité", "Les noms sont coréférentiels au second sens.", true),
        o("Les quatre mots ont le même sens", "Leurs sens premiers sont distincts."),
        o("Il s'agit de quatre planètes", "L'analogie porte sur la structure, non sur l'objet."),
        o("Il n'y a aucune ressemblance", "La structure est la même : un référent, plusieurs présentations."),
      ] },
    { id: "e29", niveau: 4, notions: ["bouddhisme"], type: "qcm", question: "Pourquoi « ni le même ni un autre » ne viole-t-il pas, pour les bouddhistes, le tiers exclu ?",
      options: [
        o("Parce que « même » et « autre » ne s'appliquent pas, au niveau ultime, à une chose qui n'existe que conventionnellement", "La distinction des deux vérités évite la contradiction.", true),
        o("Parce qu'ils rejettent toute logique", "Ils ont au contraire une logique élaborée."),
        o("Parce que la flamme est à la fois la même et une autre", "Ce serait une contradiction."),
        o("Parce que le tiers exclu ne vaut que pour les nombres", "Ce n'est pas la réponse."),
      ] },
    { id: "e30", niveau: 4, notions: ["non-soi", "minimal"], type: "qcm", question: "Quelle est l'objection « qui a l'illusion ? » à la thèse que le soi est une illusion ?",
      options: [
        o("Une illusion est une manière dont les choses apparaissent à quelqu'un ; dire que le soi est une illusion semble supposer un sujet à qui elle apparaît", "Metzinger répond que le modèle peut apparaître sans un contemplateur distinct du système.", true),
        o("Les illusions n'existent pas", "Ce n'est pas l'objection."),
        o("Le soi est toujours vu clairement", "Ce n'est pas l'objection."),
        o("L'illusion prouve l'âme immatérielle", "L'objection ne va pas jusque-là."),
      ] },
    { id: "e31", niveau: 4, notions: ["reconnaissance"], type: "qcm", question: "Quelle forme de mépris correspond, chez Honneth, à la solidarité ?",
      options: [
        o("Le dénigrement d'une manière de vivre", "Il atteint l'estime de soi.", true),
        o("La violence faite au corps", "Elle correspond à l'amour."),
        o("La privation de droits", "Elle correspond au droit."),
        o("L'oubli", "Ce n'est pas une des trois formes."),
      ] },
    { id: "e32", niveau: 4, notions: ["minimal"], type: "qcm", question: "Quelles pathologies dissocient, selon Gallagher, le soi minimal ?",
      options: [
        o("Certaines schizophrénies, où le patient a des pensées qu'il ne sent pas comme siennes", "Le sens de la propriété ou de l'agentivité y est atteint.", true),
        o("La myopie", "Elle ne touche pas le soi."),
        o("La fracture d'un membre", "Elle ne touche pas le soi minimal."),
        o("L'insomnie passagère", "Ce n'est pas l'exemple."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["bouddhisme", "non-soi"], type: "qcm", question: "Quelle ressemblance y a-t-il entre la flamme de Nāgasena et la théorie de Parfit ?",
      options: [
        o("Dans les deux cas, une continuité causale (la série, la relation R) remplace l'identité d'un soi, et la question « le même ou un autre ? » perd son importance", "Parfit a lui-même noté ce rapprochement.", true),
        o("Les deux affirment une âme permanente", "Ils la nient."),
        o("Les deux nient toute continuité", "Ils affirment une continuité causale."),
        o("Les deux parlent de téléportation", "Nāgasena n'en parle pas."),
      ] },
    { id: "e34", niveau: 5, notions: ["bouddhisme"], type: "qcm", question: "Pourquoi les personnalistes (pudgalavādin) affirmaient-ils une personne ni identique aux agrégats ni distincte d'eux ?",
      options: [
        o("Pour rendre compte de la mémoire, de la responsabilité et de la renaissance", "Vasubandhu les a réfutés au nom du non-soi.", true),
        o("Pour nier la renaissance", "Ils voulaient l'expliquer."),
        o("Pour prouver que les agrégats n'existent pas", "Ils les admettaient."),
        o("Pour défendre le dualisme cartésien", "Le contexte est bouddhique ancien."),
      ] },
    { id: "e35", niveau: 5, notions: ["narrative", "islam"], type: "qcm", question: "Quelle différence y a-t-il entre l'identité narrative et la conception islamique du soi ?",
      options: [
        o("La tradition islamique admet que le soi se forme et se raconte, mais ne fait pas du récit le fondement de l'identité : on est une âme créée, dont l'histoire est connue de Dieu", "On n'est pas ce qu'on se raconte.", true),
        o("La tradition islamique nie tout récit de soi", "Elle connaît l'examen de soi et le récit."),
        o("Il n'y a aucune différence", "Le fondement de l'identité diffère."),
        o("La tradition islamique nie l'âme", "Elle l'affirme."),
      ] },
    { id: "e36", niveau: 5, notions: ["ipseite", "islam"], type: "qcm", question: "Quel lien peut-on faire entre l'ipséité de Ricœur et l'examen de soi (*muḥāsaba*) ?",
      options: [
        o("Dans les deux cas, le soi se maintient en répondant de ses actes ; dans l'examen de soi, le juge ultime est Dieu", "Se juger soi-même avant d'être jugé.", true),
        o("Les deux nient la responsabilité", "Ils l'affirment."),
        o("Les deux sont des formes de mêmeté", "Ils relèvent de l'ipséité."),
        o("Aucun lien", "Le maintien de soi par la responsabilité est commun."),
      ] },
    { id: "e37", niveau: 5, notions: ["non-soi", "reconnaissance"], type: "qcm", question: "Quelle objection pratique fait-on à la thèse du soi comme « personnage de fiction utile » (Dennett) ?",
      options: [
        o("Un personnage de fiction ne peut être ni puni ni pardonné, ni aimé pour lui-même : la pratique suppose un soi réel", "Dennett répond qu'un centre de gravité est réel au sens pratique.", true),
        o("Un personnage de fiction est toujours méchant", "Ce n'est pas l'objection."),
        o("Les centres de gravité n'existent pas en physique", "Ils sont utiles en physique."),
        o("La fiction est interdite", "Ce n'est pas l'objection."),
      ] },
    { id: "e38", niveau: 5, notions: ["minimal", "islam"], type: "qcm", question: "Pourquoi la thèse d'Avicenne et de Rāzī sur le référent du « je » touche-t-elle au soi minimal ?",
      options: [
        o("Parce qu'elle soutient que la présence à soi ne passe pas par la perception du corps : je sais que j'existe sans percevoir mes membres", "C'est l'enjeu de l'homme volant.", true),
        o("Parce qu'elle fait du soi un récit", "Elle ne parle pas de récit."),
        o("Parce qu'elle nie le soi", "Elle l'affirme."),
        o("Parce qu'elle identifie le soi au cerveau", "Elle l'identifie à l'âme."),
      ] },
    { id: "e39", niveau: 5, notions: ["deux-questions", "strawson"], type: "qcm", question: "Un épisodique au sens de Strawson est-il, pour autant, une autre personne que celle qu'il était il y a vingt ans ?",
      options: [
        o("Non : il sait que c'est le même être humain ; il ne se vit pas dans ce passé, ce qui relève de la caractérisation, non de la persistance", "Les deux questions sont distinctes.", true),
        o("Oui, puisqu'il ne s'y reconnaît pas", "Confondre les deux questions."),
        o("On ne peut pas le savoir", "Strawson dit lui-même que c'est le même être humain."),
        o("Oui, selon Strawson", "Strawson ne le soutient pas."),
      ] },
    { id: "e40", niveau: 5, notions: ["reconnaissance", "islam"], type: "qcm", question: "Quel point commun et quelle différence y a-t-il entre la conception islamique du soi et les théories de la reconnaissance ?",
      options: [
        o("Le soi se forme dans la relation ; mais la relation qui le constitue d'abord est celle de la créature à son Créateur", "D'où l'oubli de soi lié à l'oubli de Dieu (59:19).", true),
        o("Les deux nient toute relation", "Les deux insistent sur la relation."),
        o("Les deux placent l'État au centre", "Ce n'est le cas ni de l'une ni de l'autre."),
        o("Aucun point commun", "La dimension relationnelle est commune."),
      ] },
  ],
};
