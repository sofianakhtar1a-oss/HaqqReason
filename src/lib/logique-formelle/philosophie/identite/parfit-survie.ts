import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const parfitSurvie: Chapitre = {
  id: "parfit-survie",
  titre: "Parfit : fission, téléportation et ce qui compte",
  resume:
    "La théorie la plus influente depuis Locke : Derek Parfit (« Personal Identity », 1971 ; *Reasons and Persons*, 1984, troisième partie). Le téléporteur et le cas de la ligne secondaire ; les spectres physique, psychologique et combiné ; la fission (Wiggins 1967, Parfit) et la fusion ; le réductionnisme, la relation R (connexion et continuité psychologiques, avec la bonne sorte de cause) et les « questions vides » ; l'argument selon lequel l'identité n'est pas ce qui compte, et ses conséquences pour la prudence, la responsabilité et l'attitude devant la mort ; le plus proche continuateur de Nozick (1981) et le principe « seulement x et y » ; Lewis (1976) : deux personnes depuis le début ; les cerveaux divisés (Sperry, Gazzaniga, Nagel 1971) ; les objections (non-réductionnisme de Butler, Chisholm et Swinburne ; Johnston ; le souci de soi ; le vague ; l'externalisme ; la subjectivité) ; Parfit, le bouddhisme et la survie après la mort.",
  notions: [
    { id: "teleporteur", nom: "Le téléporteur et la ligne secondaire" },
    { id: "spectres", nom: "Les spectres" },
    { id: "fission", nom: "La fission et la fusion" },
    { id: "reductionnisme", nom: "Le réductionnisme et la relation R" },
    { id: "ce-qui-compte", nom: "« L'identité n'est pas ce qui compte »" },
    { id: "nozick", nom: "Nozick : le plus proche continuateur" },
    { id: "lewis", nom: "Lewis : deux personnes depuis le début" },
    { id: "cerveau-divise", nom: "Les cerveaux divisés" },
    { id: "objections", nom: "Les objections à Parfit" },
    { id: "theologie", nom: "Parfit, le bouddhisme et la vie future" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "teleporteur",
      titre: "Le téléporteur et le cas de la ligne secondaire",
      blocs: [
        {
          b: "p",
          t: "Derek Parfit (1942-2017), philosophe d'Oxford, a donné la position la plus influente sur l'identité personnelle depuis Locke : d'abord dans « Personal Identity » (*Philosophical Review*, 1971), puis dans la troisième partie de *Reasons and Persons* (1984). Pascal Engel lui consacre un chapitre de son *Introduction à la philosophie de l'esprit*, où il présente sa conception **réductionniste**. Parfit raisonne presque entièrement par des cas imaginaires, construits avec soin ; on commence par les deux plus célèbres.",
        },
        {
          b: "ex",
          titre: "Le téléporteur",
          t: "On te scanne sur Terre ; le scanner enregistre l'état exact de chacune de tes cellules et détruit ton corps ; l'information est envoyée sur Mars, où une machine fabrique, à partir d'une matière nouvelle, un corps exactement semblable au tien. L'homme qui s'éveille sur Mars a ton caractère, tes souvenirs (il se rappelle être entré dans la cabine), tes projets. As-tu voyagé, ou es-tu mort, remplacé par une **réplique** ? Parfit répond que ce qui importe est préservé : c'est à peu près aussi bon qu'un voyage ordinaire.",
        },
        {
          b: "ex",
          titre: "Le cas de la ligne secondaire (*branch-line case*)",
          t: "Le scanner a été amélioré : il ne détruit plus ton corps. Mais tu apprends qu'il a abîmé ton cœur : ton corps sur Terre mourra dans quelques jours. Ta réplique sur Mars, en bonne santé, te parle par visiophone et promet de prendre soin de tes proches. Ici, presque tout le monde pense : « je vais mourir, et un autre continuera ». Parfit remarque que les deux cas ne diffèrent que par la **durée** pendant laquelle le corps d'origine survit (quelques secondes ou quelques jours). Il en conclut que la différence ressentie vient de la croyance que l'identité est ce qui importe, croyance qu'il va contester.",
        },
        {
          b: "retenir",
          t: [
            "Parfit : « Personal Identity » (1971) et *Reasons and Persons* (1984, troisième partie).",
            "Téléporteur : destruction sur Terre, réplique sur Mars ; selon Parfit, ce qui importe est préservé.",
            "Ligne secondaire : l'original survit quelques jours ; on croit mourir, alors que la seule différence est cette durée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "spectres",
      titre: "Les spectres",
      blocs: [
        {
          b: "p",
          t: "Parfit imagine trois séries de cas, rangés du plus ordinaire au plus étrange, qu'il appelle des **spectres**. Chacun commence par un cas où je survis sans aucun doute et finit par un cas où il n'y a plus que quelqu'un d'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le spectre physique", t: "Des chirurgiens remplacent un pourcentage de plus en plus grand de mes cellules par des cellules exactement semblables : 1 %, 10 %, 50 %, jusqu'à 100 %. Ma psychologie reste la même. Au début, je survis ; à la fin, c'est une réplique faite de matière nouvelle." },
            { titre: "Le spectre psychologique", t: "On modifie mon cerveau pour changer de plus en plus mes souvenirs, mon caractère, mes désirs, jusqu'à les rendre semblables à ceux d'une autre personne (Parfit prend l'actrice Greta Garbo). Mes cellules restent les mêmes. Au bout du spectre, mon corps porte la psychologie de quelqu'un d'autre." },
            { titre: "Le spectre combiné", t: "On change à la fois la matière et la psychologie. À une extrémité, je reste moi ; à l'autre, il y a une réplique de Greta Garbo, sans aucune continuité ni physique ni psychologique avec moi." },
          ],
        },
        {
          b: "p",
          t: "La question est : à quel point du spectre cesserais-je d'exister ? Il semble absurde de placer une frontière nette (entre 49 % et 50 % de cellules remplacées, par exemple) : pourquoi un remplacement de plus ferait-il de moi un autre ? Mais si l'identité est une affaire du tout ou rien, il faut bien qu'il y ait une telle frontière. C'est la forme personnelle du **sorite** (le paradoxe du tas). Parfit en conclut que, dans les cas du milieu, la question « est-ce encore moi ? » n'a pas de réponse déterminée.",
        },
        {
          b: "retenir",
          t: [
            "Trois spectres : physique (les cellules), psychologique (vers Greta Garbo), combiné (les deux).",
            "Aucune frontière nette ne semble possible : c'est un sorite.",
            "Conclusion de Parfit : dans les cas intermédiaires, la question de l'identité est indéterminée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "fission",
      titre: "La fission et la fusion",
      blocs: [
        {
          b: "p",
          t: "Le cas qui décide de tout est la **fission**. David Wiggins l'a proposé (*Identity and Spatio-Temporal Continuity*, 1967) ; Parfit en a fait le centre de son argument, sous le titre « ma division ». On sait qu'un être humain peut survivre avec un seul hémisphère cérébral, quand l'autre a été détruit. Imaginons que chacun de mes hémisphères soit transplanté dans un corps différent (ceux de mes deux frères, dont le cerveau a été détruit), et que chacun suffise à porter toute ma psychologie.",
        },
        {
          b: "ex",
          titre: "Ma division",
          t: "Deux personnes se réveillent, l'une à gauche, l'autre à droite. Chacune se souvient de ma vie, a mon caractère, mes projets ; chacune est, avec moi, exactement dans la relation où je suis avec moi-même hier. Qu'est-il advenu de moi ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Je survis comme l'une des deux", t: "Mais laquelle ? Tout est symétrique : rien ne permet de dire que c'est la personne de gauche plutôt que celle de droite. Choisir serait arbitraire." },
            { titre: "Je survis comme les deux", t: "Mais l'identité est transitive : si je suis celle de gauche et que je suis celle de droite, alors celle de gauche est celle de droite. Or ce sont deux personnes, qui vont vivre des vies différentes. Il faudrait dire que je suis une seule personne en deux corps, ce qui est difficilement intelligible." },
            { titre: "Je ne survis dans aucune des deux", t: "C'est la réponse que Parfit juge la moins arbitraire, si l'on tient à la question de l'identité. Mais elle a quelque chose d'étrange : si un seul hémisphère avait été transplanté, j'aurais survécu ; comment un **double** succès pourrait-il être un échec ?" },
          ],
        },
        {
          b: "p",
          t: "La transitivité de l'identité oblige à écarter la deuxième réponse : on ne peut pas être identique à deux choses distinctes. C'est pourquoi les partisans du critère psychologique ajoutent une clause de **non-ramification** : P2 est la même que P1 si P2 est psychologiquement continue avec P1, avec la bonne cause, et **s'il n'existe pas d'autre personne** qui soit aussi continue avec P1. La preuve logique que l'identité est une relation « un-un » est faite dans « La logique de l'identité : loi de Leibniz et indiscernables ».",
        },
        {
          b: "argument",
          premisses: ["a = b", "a = c"],
          conclusion: "b = c",
          legende: "Si j'étais (a) à la fois la personne de gauche (b) et celle de droite (c), elles seraient identiques entre elles. Or elles sont deux : il faut donc nier au moins une prémisse.",
        },
        {
          b: "rem",
          titre: "La fusion",
          t: "Parfit imagine aussi le cas inverse : deux personnes **fusionnent** en une seule, qui hérite de certains souvenirs, traits et intentions de chacune, et doit trancher entre leurs désirs contraires. La question « qui est la personne qui en résulte ? » n'a pas de réponse satisfaisante non plus, et la relation psychologique avec chacune des deux est seulement partielle. La fusion montre, comme les spectres, que les relations psychologiques ont des degrés.",
        },
        {
          b: "retenir",
          t: [
            "Fission (Wiggins 1967, Parfit) : deux hémisphères, deux corps, deux personnes qui ont chacune toute ma psychologie.",
            "Trois réponses : l'une (arbitraire), les deux (contre la transitivité), aucune (étrange : double succès, échec ?).",
            "D'où la clause de non-ramification du critère psychologique. La fusion montre les degrés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "reductionnisme",
      titre: "Le réductionnisme et la relation R",
      blocs: [
        {
          b: "def",
          titre: "réductionnisme et fait supplémentaire",
          t: [
            "Pour le **réductionnisme**, l'existence d'une personne consiste simplement dans l'existence d'un cerveau et d'un corps, et dans la suite d'événements physiques et mentaux reliés entre eux ; l'identité d'une personne à travers le temps consiste dans des continuités physiques et psychologiques, et en rien de plus. On pourrait décrire toute la réalité de façon **impersonnelle**, sans dire qui est qui.",
            "Pour le **non-réductionnisme**, l'identité exige un **fait supplémentaire** (*further fact*) : une âme, un ego cartésien, un sujet qui n'est pas réductible à ces événements, et dont l'existence est tout ou rien.",
          ],
        },
        {
          b: "def",
          titre: "relation R",
          t: [
            "Parfit appelle **connexion psychologique** l'existence de liens psychologiques **directs** : un souvenir d'une expérience, une intention réalisée plus tard, une croyance, un désir ou un trait de caractère qui se maintiennent. Il appelle **continuité psychologique** l'existence de **chaînes** de connexions qui se chevauchent.",
            "La **relation R** est la connexion et la continuité psychologiques, avec **la bonne sorte de cause**. La connexion admet des **degrés** : forte d'un jour à l'autre, faible à trente ans de distance ; la continuité, elle, est transitive.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui constitue l'identité personnelle, ce sont les relations de connexion et de continuité psychologiques (et physiques), sans fait supplémentaire. (réductionnisme)",
            "Ces relations admettent des degrés, et elles peuvent se diviser. (prémisse)",
            "Or l'identité, au sens strict, est une relation du tout ou rien, et un-un. (prémisse)",
            "Donc, dans les cas où la relation R est partielle ou se divise, la question « est-ce la même personne ? » n'a pas de réponse déterminée : c'est une question **vide**. (de 1 à 3)",
          ],
        },
        {
          b: "def",
          titre: "question vide",
          t: "Une **question vide** est une question dont la réponse n'ajoute rien à ce qu'on sait déjà. Quand on connaît tous les faits (quelles cellules ont été remplacées, quels souvenirs subsistent), savoir si « c'est encore moi » n'est pas une découverte de plus : c'est une décision sur l'usage d'un mot, comme décider si un club dissous puis refondé est « le même club ». Parfit retrouve ainsi l'idée de Hume que ces questions sont plutôt grammaticales.",
        },
        {
          b: "rem",
          titre: "Une reconstruction fautive, à corriger",
          t: "On rencontre parfois ce raisonnement avec une conclusion intermédiaire : « donc il n'y a pas de fait supplémentaire ». Cette étape n'est pas déduite des degrés : c'est le **résultat** de l'argument de Parfit à partir des cas de fission. Les degrés montrent seulement que, si l'identité **consistait** en R, elle serait elle aussi une question de degrés ; l'argument décisif est la fission.",
        },
        {
          b: "rem",
          titre: "La bonne sorte de cause",
          t: "Parfit se demande quelle cause doit relier mes états passés et mes états futurs. La conception **étroite** exige la cause normale (le même cerveau) ; la conception **large** accepte toute cause **fiable** ; la plus large accepte n'importe quelle cause. Parfit penche pour la conception large, ce qui rend le téléporteur acceptable. L'idée est voisine de celle des théories **fiabilistes** de la connaissance (Dretske, Goldman), selon lesquelles une croyance vraie n'est une connaissance que si elle est produite par un processus fiable (voir « Savoir, croyance, vérité : définir la connaissance », domaine « Philosophie de la connaissance »). Engel signale que la notion de fiabilité traverse ainsi des domaines distincts : ici, c'est la fiabilité du lien causal entre les états passés et présents qui compte, non l'identité d'une substance.",
        },
        {
          b: "retenir",
          t: [
            "Réductionnisme : l'identité consiste en continuités, rien de plus ; non-réductionnisme : un fait supplémentaire (âme, ego).",
            "Relation R : connexion (liens directs, en degrés) et continuité (chaînes) psychologiques, avec la bonne cause.",
            "Questions vides : quand on sait tout, « est-ce moi ? » n'ajoute rien. L'argument décisif contre le fait supplémentaire est la fission.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "ce-qui-compte",
      titre: "« L'identité n'est pas ce qui compte »",
      blocs: [
        {
          b: "p",
          t: "La thèse la plus célèbre de Parfit n'est pas une thèse sur l'identité, mais sur sa **valeur**. Nous croyons naturellement que notre survie, c'est-à-dire l'existence future de quelqu'un qui sera **nous**, est ce qui nous importe le plus. Parfit soutient que c'est une erreur.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans la fission, je ne suis identique à aucune des deux personnes qui en résultent. (conclusion de la section précédente)",
            "Pourtant, ma relation avec chacune contient tout ce qui se trouve dans la survie ordinaire : la relation R, pleinement. (description du cas)",
            "Si un seul hémisphère avait survécu, j'aurais survécu, et c'eût été presque aussi bon que la vie ordinaire. (prémisse)",
            "Un double succès ne peut pas être pire qu'un simple succès. (prémisse)",
            "Donc la fission est presque aussi bonne que la survie ordinaire, alors qu'elle ne contient pas l'identité. (de 1 à 4)",
            "Donc ce qui compte dans la survie n'est pas l'identité, mais la relation R. (conclusion)",
          ],
        },
        {
          b: "h",
          t: "Les conséquences",
        },
        {
          b: "cartes",
          items: [
            { titre: "La prudence", t: "Si ce qui compte est la connexion psychologique, et si elle diminue avec le temps, il peut être rationnel de se soucier un peu moins de son avenir lointain que de son avenir proche. Inversement, l'imprudence (sacrifier le moi futur) ressemble davantage à un tort fait à autrui." },
            { titre: "La responsabilité et la punition", t: "Si le criminel d'il y a quarante ans n'est plus que faiblement connecté au vieillard d'aujourd'hui, il peut sembler moins juste de punir celui-ci pour les actes de celui-là. Parfit en tire une raison de penser que le mérite diminue avec la connexion." },
            { titre: "Les engagements", t: "Une promesse faite par un moi passé lie-t-elle encore un moi très différent ? Parfit rapporte le cas d'un jeune homme qui, idéaliste, demande à sa femme de ne pas le laisser trahir plus tard ses idéaux, s'il change : à qui la promesse est-elle due ?" },
            { titre: "La mort", t: "Parfit raconte que, tant qu'il croyait au fait supplémentaire, sa vie lui semblait un tunnel de verre au bout duquel il y avait l'obscurité. Une fois devenu réductionniste, les parois du tunnel ont disparu : sa mort ne rompt que certaines relations entre ses expériences présentes et des expériences futures ; il se soucie moins du reste de sa propre vie, et davantage de la vie des autres." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Argument : la fission ne contient pas l'identité, mais elle est presque aussi bonne que la survie ; donc l'identité n'est pas ce qui compte, R l'est.",
            "Conséquences : prudence moins privilégiée, mérite qui diminue avec la connexion, engagements fragiles, mort moins redoutable.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "nozick",
      titre: "Nozick : le plus proche continuateur",
      blocs: [
        {
          b: "p",
          t: "Robert Nozick (*Philosophical Explanations*, 1981) propose une autre façon de traiter la fission sans renoncer à l'identité. Une chose à un moment est la même qu'une chose plus tard si celle-ci est son **plus proche continuateur** : elle lui est assez proche (par la matière, la forme, la psychologie, selon la sorte de chose), et plus proche que toute autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans les cas ordinaires", t: "Je suis le plus proche continuateur de moi d'hier : il n'y a pas de rival." },
            { titre: "Dans la fission", t: "Si les deux continuateurs sont également proches, aucun n'est **le** plus proche : je ne suis identique à aucun. Si l'un est plus proche (par exemple parce qu'il garde l'hémisphère dominant), c'est lui qui est moi." },
            { titre: "Dans la ligne secondaire", t: "Tant que l'original survit sur Terre, il est le plus proche continuateur de lui-même ; la réplique sur Mars n'est pas lui. Quand l'original est détruit aussitôt (téléporteur), la réplique peut devenir le plus proche continuateur." },
          ],
        },
        {
          b: "h",
          t: "L'objection du principe « seulement x et y »",
        },
        {
          b: "p",
          t: "On reproche à Nozick de violer un principe qu'on attribue à Wiggins et que Harold Noonan a discuté : la question de savoir si x est identique à y ne doit dépendre **que** de x, de y et des relations entre eux, non de l'existence d'une troisième chose. Or, selon Nozick, que la personne sur Mars soit moi dépend de ce qui arrive à quelqu'un d'autre (si l'original survit ou non). Imagine que, dans la fission, l'un des deux hémisphères échoue à la transplantation, à ton insu : selon Nozick, tu serais alors la personne de gauche, sans que rien n'ait changé entre toi et elle. Pour beaucoup, cette dépendance extérieure est inacceptable pour une relation aussi intime que l'identité. Nozick répond que notre concept d'identité fonctionne bien ainsi pour d'autres choses (une université qui se scinde, un club, un navire).",
        },
        {
          b: "retenir",
          t: [
            "Nozick (1981) : y est x si y est son plus proche continuateur, assez proche et plus proche que tout autre.",
            "Fission égale : aucun n'est moi ; fission inégale : le plus proche est moi.",
            "Objection : l'identité ne doit dépendre que de x, de y et de leurs relations (principe « seulement x et y »).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "lewis",
      titre: "Lewis : deux personnes depuis le début",
      blocs: [
        {
          b: "p",
          t: "David Lewis (« Survival and Identity », 1976) veut garder à la fois l'idée de sens commun que l'identité est ce qui compte et l'analyse de Parfit selon laquelle R est ce qui compte. Il y parvient grâce au **quadridimensionnalisme** : une personne est un objet étendu dans le temps, fait de **stades** (ou parties temporelles), et deux stades appartiennent à la même personne s'ils sont reliés par R (voir « Changer et durer : persistance, navire de Thésée et constitution » pour la théorie des parties temporelles).",
        },
        {
          b: "ex",
          titre: "La fission selon Lewis",
          t: "Dans la fission, il y a **deux personnes depuis le début** : la personne qui finira à gauche et celle qui finira à droite. Avant l'opération, elles **partagent** leurs stades, comme deux routes qui empruntent le même tronçon avant de bifurquer. Le stade qui entre dans la salle d'opération est un stade de deux personnes. Chacune survit, et chacune est identique à son futur continuateur : l'identité et R coïncident, rien ne se perd.",
        },
        {
          b: "p",
          t: "Il reste une bizarrerie : avant l'opération, quand on compte les personnes dans la salle, faut-il dire « une » ou « deux » ? Lewis répond qu'on peut compter de deux façons : par **identité** (deux personnes) ou par **stades partagés** (un seul stade, qu'on compte comme une personne pour les besoins ordinaires). Parfit objecte qu'une personne qui va se diviser ne peut pas se soucier de **son** avenir comme d'un seul : la pensée « je vais vivre à gauche » est pensée par deux personnes à la fois. Lewis admet que, pour ces personnes, l'usage ordinaire de « je » devient ambigu.",
        },
        {
          b: "retenir",
          t: [
            "Lewis (1976) : une personne est faite de stades reliés par R ; dans la fission, deux personnes partagent leurs stades depuis le début.",
            "Identité et R coïncident ; on compte les personnes par identité ou par stades partagés.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "cerveau-divise",
      titre: "Les cerveaux divisés",
      blocs: [
        {
          b: "p",
          t: "La fission est imaginaire ; mais un cas réel s'en approche et a beaucoup compté dans la réflexion de Parfit : celui des patients dont on a séparé les deux hémisphères cérébraux.",
        },
        {
          b: "def",
          titre: "commissurotomie",
          t: "La **commissurotomie** (ou section du corps calleux) est une opération qui sépare les deux hémisphères cérébraux, pratiquée à partir des années 1960 pour traiter des épilepsies sévères (travaux de Roger Sperry, prix Nobel de médecine en 1981, et de Michael Gazzaniga, *The Bisected Brain*, 1970). Dans la vie ordinaire, les patients semblent normaux. Dans des tests où l'on présente une information à un seul hémisphère, ils montrent des comportements en apparence indépendants : la main gauche (commandée par l'hémisphère droit) dessine ce que la bouche (commandée, chez la plupart, par l'hémisphère gauche) ne sait pas nommer.",
        },
        {
          b: "p",
          t: "Thomas Nagel (« Brain Bisection and the Unity of Consciousness », *Synthese*, 1971, repris dans *Questions mortelles*, 1979) en tire un argument sur l'unité de l'esprit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans les tests, le patient semble avoir **deux flux de conscience** (deux séries d'expériences indépendantes). (prémisse)",
            "Dans la vie ordinaire, son comportement intégré et son récit semblent n'en montrer qu'**un**. (prémisse)",
            "Aucune des deux descriptions (« un esprit », « deux esprits ») ne convient sans réserve. (de 1 et 2)",
            "Donc notre concept d'**unité de la conscience** ne s'applique pas clairement à ce cas : il n'y a pas de bonne réponse à la question « combien d'esprits ? ». (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que montrent ces cas, avec prudence",
          t: [
            "Parfit s'appuie sur ces cas : si l'on peut avoir deux flux de conscience dans une seule tête, l'unité du sujet n'est pas un fait simple et indivisible. Mais les données demandent de la prudence : les effets n'apparaissent que dans des conditions de laboratoire, ils varient selon les patients, et l'interprétation (deux sujets, ou un sujet dont certaines informations ne circulent plus) reste discutée par les neurologues eux-mêmes.",
            "Pour une anthropologie qui affirme l'**unité de l'âme** (voir « Âme, corps et dualisme » et « Âme et volonté dans la tradition islamique », où Rāzī et Avicenne font de l'unité de la conscience de soi un argument pour une réalité distincte du corps), les cerveaux divisés sont un défi. Trois réponses sont possibles : le patient reste un seul sujet, et ce qui est divisé est l'**accès** à certaines informations ; l'unité est une affaire de degrés (Parfit) ; l'unité de l'âme est une thèse sur ce qui **fonde** l'expérience, non sur la façon dont elle se manifeste dans un cerveau lésé. Nagel lui-même n'en conclut pas qu'il y a deux âmes, mais que notre concept d'unité est mal adapté à ces cas.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Commissurotomie (Sperry, Gazzaniga 1970) : deux hémisphères séparés, comportements en apparence indépendants dans les tests.",
            "Nagel (1971) : ni « un esprit » ni « deux esprits » ne convient ; notre concept d'unité ne s'applique pas clairement.",
            "Prudence : conditions de laboratoire, variations, interprétations discutées ; trois réponses pour les partisans de l'unité de l'âme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "objections",
      titre: "Les objections à Parfit",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Le non-réductionnisme (Butler, Chisholm, Swinburne)", t: "Joseph Butler disait déjà que les personnes persistent au sens strict et philosophique, alors que les choses ordinaires ne persistent qu'au sens large et populaire. Roderick Chisholm (*Person and Object*, 1976) reprend la distinction. Richard Swinburne (dans *Personal Identity*, avec Shoemaker, 1984) soutient que l'identité personnelle est un fait ultime, porté par une âme immatérielle : dans la fission, il y a un fait (peut-être inconnaissable) qui dit laquelle des deux personnes est moi, ou si aucune ne l'est. Les critères psychologiques et corporels sont des **signes**, non la chose même." },
            { titre: "Johnston : la réduction ne dévalue pas", t: "Mark Johnston (« Reasons and Reductionism », 1992) conteste le passage du réductionnisme à la thèse que l'identité ne compte pas. Que l'eau ne soit « rien de plus » que de l'H₂O ne rend pas l'eau moins précieuse ; de même, que mon identité consiste en continuités ne montre pas qu'elle compte moins. Nos soucis ordinaires n'ont pas besoin d'un fondement métaphysique plus profond pour être raisonnables." },
            { titre: "Le souci de soi (Williams)", t: "Même si la relation R est ce qui importe, mon avenir m'inquiète d'une manière que celui d'autrui ne provoque pas : la peur de la torture dans « The Self and the Future » le montre. Parfit répond que cette asymétrie est en partie une illusion que sa thèse atténue, et qu'il est bon de se sentir moins séparé des autres." },
            { titre: "Le vague et le sorite (Unger, Evans)", t: "Peter Unger (« Why There Are No People », 1979) tire du sorite des spectres qu'il n'y a pas de personnes au sens ordinaire. Gareth Evans (1978) soutient qu'il ne peut pas y avoir d'identité **vague**, ce qui gêne la thèse d'une identité indéterminée dans les cas du milieu. L'argument d'Evans et ses réponses sont exposés dans « Identité relative, identité floue et critères d'identité » ; les traitements du sorite dans « Le vague et les degrés » (logique « Logique floue »)." },
            { titre: "L'externalisme (McGinn, White)", t: "Colin McGinn (*Mental Content*, 1989) remarque qu'on ne peut pas construire de « Terre jumelle » pour l'identité d'une personne : transportée dans un milieu très différent, une personne aurait un esprit très différent mais resterait la même personne. L'identité d'une personne ne dépend donc pas de ses contenus mentaux comme le contenu de ses pensées dépend de son milieu. Stephen White (1989) soutient au contraire que des déterminants externes pèsent sur les propriétés de la personne. Engel juge que McGinn s'appuie trop sur une conception substantialiste de la personne." },
            { titre: "La subjectivité (Nagel)", t: "Thomas Nagel (*Le point de vue de nulle part*, 1986) soupçonne que la description impersonnelle de Parfit laisse échapper le fait d'**être** quelqu'un : la question « est-ce que ce sera moi ? » se pose à la première personne et ne paraît pas vide à celui qui la pose." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Non-réductionnisme (Butler, Chisholm 1976, Swinburne 1984) : l'identité est un fait ultime ; les critères en sont des signes.",
            "Johnston (1992) : une réduction ne dévalue pas ce qu'elle réduit.",
            "Autres objections : le souci de soi (Williams), le vague (Unger, Evans), l'externalisme (McGinn, White), la subjectivité (Nagel).",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "theologie",
      titre: "Parfit, le bouddhisme et la vie future",
      blocs: [
        {
          b: "p",
          t: "Parfit a remarqué lui-même que sa conception rejoint celle du Bouddha : dans un appendice de *Reasons and Persons*, il cite des textes bouddhiques selon lesquels il n'y a pas de soi au-delà des éléments qui se succèdent. La doctrine du non-soi (*anattā*), le char de Nāgasena et leurs critiques sont présentés dans « Le soi : récit, reconnaissance et non-soi ».",
        },
        {
          b: "p",
          t: "Le téléporteur donne une forme moderne à une question ancienne : une **réplique** est-elle la même personne ? Elle se pose avec force pour la résurrection : si Dieu recrée un être exactement semblable à un défunt, est-ce le défunt qui revit, ou un autre qui lui ressemble ? Parfit, conséquent, dirait que la question est vide et que ce qui compte (la relation R) serait préservé. Le débat théologique et philosophique sur ce point (le même ou un semblable, le retour du non-existant, le modèle de van Inwagen, celui de Zimmerman) est l'objet de « Mort, résurrection et identité : le même ou un semblable ? ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Pour une tradition qui affirme une âme (*nafs*, *rūḥ*) réelle et une rétribution personnelle, la thèse de Parfit est une objection directe : si l'identité se réduit à des continuités, l'âme est un fait supplémentaire dont rien ne témoigne dans nos critères, et la rétribution perd l'appui de l'identité.",
            "Le Coran fait de la personne elle-même ce qui est en jeu au Jugement : يَوْمَ تَأْتِى كُلُّ نَفْسٍ تُجَٰدِلُ عَن نَّفْسِهَا وَتُوَفَّىٰ كُلُّ نَفْسٍ مَّا عَمِلَتْ وَهُمْ لَا يُظْلَمُونَ (Coran 16:111). Traduction : « Le jour où chaque âme viendra plaider pour elle-même, et où chaque âme sera pleinement rétribuée de ce qu'elle aura fait, sans subir d'injustice. » Le verset suppose que celle qui est rétribuée est celle qui a agi : ce n'est pas un continuateur plus ou moins connecté. De même, « nul ne portera le fardeau d'autrui » (Coran 6:164, dont le texte arabe est donné dans « Al-Ījī : kasb, motif et responsabilité » (domaine « Philosophie de la nature »)) exclut que la responsabilité passe d'une personne à une autre.",
            "Les ressources d'une réponse existent. Les dualistes (Swinburne) soutiennent que nos critères sont des **signes** de l'identité, non sa nature ; la fission est un cas imaginaire, et rien n'oblige à admettre qu'une âme se divise avec un cerveau. Johnston montre que, même pour un réductionniste, il ne suit pas que l'identité compte peu. Il reste que la discussion oblige à préciser ce qu'on affirme : l'âme est-elle un **critère** de l'identité (ce par quoi on la reconnaît) ou son **fondement** (ce en quoi elle consiste) ? La tradition islamique, qui ne prétend pas que l'âme se voie, l'affirme comme fondement ; elle s'appuie, pour la résurrection, sur la science et la puissance de Dieu plutôt que sur une analyse du concept d'identité.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Parfit rapproche sa conception du non-soi bouddhique.",
            "Le téléporteur pose la question de la réplique, centrale pour la résurrection (chapitre « Mort, résurrection et identité »).",
            "Coran 16:111 et 6:164 : la rétribution porte sur la personne même ; l'âme est affirmée comme fondement, non comme critère observable.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["teleporteur"], type: "qcm", question: "Dans le cas du téléporteur, que devient le corps d'origine ?",
      options: [
        o("Il est détruit par le scanner, et une réplique exacte est fabriquée sur Mars", "D'où la question : as-tu voyagé, ou es-tu mort ?", true),
        o("Il est envoyé sur Mars à grande vitesse", "Seule l'information voyage."),
        o("Il continue à vivre sur Terre plusieurs années", "Dans la ligne secondaire, il vit quelques jours seulement."),
        o("Il est divisé en deux", "C'est le cas de la fission."),
      ] },
    { id: "e02", niveau: 1, notions: ["reductionnisme"], type: "qcm", question: "Que soutient le réductionnisme de Parfit ?",
      options: [
        o("L'identité d'une personne consiste en continuités physiques et psychologiques, et en rien de plus", "Il n'y a pas de fait supplémentaire.", true),
        o("L'identité est un fait ultime porté par une âme", "C'est le non-réductionnisme."),
        o("Les personnes sont des animaux", "C'est l'animalisme."),
        o("L'identité est conventionnelle et sans aucun fondement", "Elle consiste en continuités réelles."),
      ] },
    { id: "e03", niveau: 1, notions: ["spectres"], type: "nombre", question: "Combien de spectres Parfit décrit-il (physique, etc.) ?", reponse: 3,
      pourquoi: "Le spectre physique (les cellules), le spectre psychologique (vers la psychologie de Greta Garbo) et le spectre combiné." },
    { id: "e04", niveau: 1, notions: ["fission"], type: "qcm", question: "Qui a proposé le premier le cas de la fission par transplantation des deux hémisphères ?",
      options: [
        o("David Wiggins (1967)", "Parfit en a fait le centre de son argument.", true),
        o("John Locke (1694)", "Locke a le prince et le savetier, et le petit doigt."),
        o("Thomas Reid (1785)", "Reid a l'officier courageux."),
        o("Robert Nozick (1981)", "Nozick répond au cas de la fission."),
      ] },
    { id: "e05", niveau: 1, notions: ["ce-qui-compte"], type: "qcm", question: "Selon Parfit, qu'est-ce qui compte dans la survie ?",
      options: [
        o("La relation R (connexion et continuité psychologiques, avec la bonne cause)", "Et non l'identité.", true),
        o("L'identité numérique", "C'est la thèse qu'il conteste."),
        o("Le même corps", "Ce n'est pas sa thèse."),
        o("La même âme", "Il nie le fait supplémentaire."),
      ] },
    { id: "e06", niveau: 1, notions: ["nozick"], type: "qcm", question: "Comment s'appelle la théorie de Nozick (1981) ?",
      options: [
        o("La théorie du plus proche continuateur", "y est x s'il est assez proche et plus proche que tout autre.", true),
        o("La théorie des stades", "C'est la position de Lewis."),
        o("La théorie du faisceau", "C'est Hume."),
        o("L'animalisme", "C'est Olson."),
      ] },
    { id: "e07", niveau: 1, notions: ["cerveau-divise"], type: "vraifaux", affirmation: "La commissurotomie sépare les deux hémisphères cérébraux ; elle a été pratiquée pour traiter des épilepsies sévères.", juste: true,
      pourquoi: "Travaux de Sperry et de Gazzaniga ; les patients semblent normaux dans la vie ordinaire." },
    { id: "e08", niveau: 1, notions: ["theologie"], type: "qcm", question: "De quelle doctrine Parfit rapproche-t-il lui-même sa conception ?",
      options: [
        o("Du non-soi bouddhique", "Il cite des textes bouddhiques dans un appendice de *Reasons and Persons*.", true),
        o("Du dualisme cartésien", "Il le rejette."),
        o("De l'atomisme du kalām", "Ce n'est pas le rapprochement qu'il fait."),
        o("De l'animalisme", "Ce n'est pas sa position."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["teleporteur"], type: "qcm", question: "Qu'est-ce qui distingue le cas de la ligne secondaire du téléporteur ordinaire ?",
      options: [
        o("Le corps d'origine n'est pas détruit tout de suite : il survit quelques jours, et peut parler à la réplique", "Parfit note que seule cette durée diffère.", true),
        o("La réplique est imparfaite", "Elle est exacte."),
        o("La réplique est faite sur Terre", "Elle est faite sur Mars."),
        o("Il n'y a pas de réplique", "Il y en a une."),
      ] },
    { id: "e10", niveau: 2, notions: ["spectres"], type: "qcm", question: "Quelle difficulté les spectres de Parfit font-ils apparaître ?",
      options: [
        o("Il semble absurde de placer une frontière nette où je cesserais d'exister, alors qu'une identité du tout ou rien l'exigerait", "C'est la forme personnelle du sorite.", true),
        o("La médecine ne peut pas remplacer des cellules", "Les cas sont imaginaires ; la difficulté est conceptuelle."),
        o("Greta Garbo n'a jamais existé", "Elle a existé ; elle sert d'exemple."),
        o("La transitivité de l'identité est fausse", "Les spectres posent un problème de vague, non de transitivité."),
      ] },
    { id: "e11", niveau: 2, notions: ["fission"], type: "qcm", question: "Pourquoi ne peut-on pas dire, dans la fission, que je suis identique aux deux personnes ?",
      options: [
        o("Parce que, par transitivité et symétrie, elles seraient identiques entre elles, alors qu'elles sont deux", "L'identité est une relation un-un.", true),
        o("Parce que l'une des deux a moins de souvenirs", "Le cas suppose une symétrie parfaite."),
        o("Parce que les hémisphères ne peuvent pas être transplantés", "Le cas est imaginaire ; l'argument est logique."),
        o("Parce que je n'ai jamais existé", "Ce n'est pas la raison."),
      ] },
    { id: "e12", niveau: 2, notions: ["reductionnisme"], type: "qcm", question: "Qu'est-ce que la connexion psychologique, chez Parfit ?",
      options: [
        o("L'existence de liens psychologiques directs : un souvenir, une intention réalisée, un trait maintenu", "La continuité, elle, est faite de chaînes de connexions.", true),
        o("L'existence de chaînes de liens qui se chevauchent", "C'est la continuité."),
        o("La possession du même cerveau", "C'est un critère physique."),
        o("Le fait d'avoir une âme", "Parfit rejette ce fait supplémentaire."),
      ] },
    { id: "e13", niveau: 2, notions: ["reductionnisme"], type: "qcm", question: "Qu'est-ce qu'une « question vide » selon Parfit ?",
      options: [
        o("Une question dont la réponse n'ajoute rien à ce qu'on sait déjà quand on connaît tous les faits", "Comme décider si un club refondé est « le même club ».", true),
        o("Une question sans aucun sens grammatical", "Elle est bien formée."),
        o("Une question à laquelle Dieu seul peut répondre", "Ce n'est pas la notion de Parfit."),
        o("Une question dont la réponse est toujours « non »", "Elle n'a pas de réponse déterminée."),
      ] },
    { id: "e14", niveau: 2, notions: ["lewis"], type: "nombre", question: "Selon Lewis (1976), combien de personnes se trouvent dans la salle d'opération avant une fission, si l'on compte par identité ?", reponse: 2,
      pourquoi: "Deux personnes partagent leurs stades avant la division, comme deux routes qui empruntent le même tronçon. Si l'on compte par stades partagés, on en compte une." },
    { id: "e15", niveau: 2, notions: ["cerveau-divise"], type: "qcm", question: "Que conclut Nagel (1971) des cas de cerveaux divisés ?",
      options: [
        o("Ni « un esprit » ni « deux esprits » ne convient sans réserve : notre concept d'unité de la conscience ne s'applique pas clairement", "Il n'en conclut pas qu'il y a deux âmes.", true),
        o("Qu'il y a deux âmes dans chaque patient", "Nagel ne le soutient pas."),
        o("Que les patients sont inconscients", "Ce n'est pas sa conclusion."),
        o("Que l'âme n'existe pas", "Il ne tire pas cette conclusion."),
      ] },
    { id: "e16", niveau: 2, notions: ["objections"], type: "qcm", question: "Selon Swinburne, que se passe-t-il dans la fission ?",
      options: [
        o("Il y a un fait, peut-être inconnaissable, qui dit laquelle des deux personnes est moi, ou si aucune ne l'est", "L'identité est un fait ultime, porté par une âme.", true),
        o("La question est vide", "C'est la thèse de Parfit."),
        o("Il y avait deux personnes depuis le début", "C'est Lewis."),
        o("Le plus proche continuateur est moi", "C'est Nozick."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["fission", "ce-qui-compte"], type: "qcm", question: "Pourquoi la réponse « je ne survis dans aucune des deux » paraît-elle étrange ?",
      options: [
        o("Parce que si un seul hémisphère avait été transplanté, j'aurais survécu : un double succès serait un échec", "C'est le ressort de l'argument de Parfit.", true),
        o("Parce que les deux personnes n'ont pas de souvenirs", "Elles ont tous mes souvenirs."),
        o("Parce qu'elle viole la transitivité", "C'est la réponse « les deux » qui la viole."),
        o("Parce qu'elle suppose une âme", "Elle ne la suppose pas."),
      ] },
    { id: "e18", niveau: 3, notions: ["fission"], type: "qcm", question: "À quoi sert la clause de non-ramification dans le critère psychologique ?",
      options: [
        o("À exclure l'identité quand deux personnes sont également continues avec la personne d'origine", "Elle évite qu'on soit identique à deux personnes distinctes.", true),
        o("À exiger le même cerveau", "Elle ne porte pas sur le cerveau."),
        o("À exclure les souvenirs faux", "C'est le rôle de la « bonne cause »."),
        o("À permettre la fusion", "Elle ne porte pas sur la fusion."),
      ] },
    { id: "e19", niveau: 3, notions: ["reductionnisme"], type: "qcm", question: "Quelle conception de la « bonne cause » rend le téléporteur acceptable pour Parfit ?",
      options: [
        o("La conception large : toute cause fiable suffit, non seulement le même cerveau", "Elle rapproche la question des théories fiabilistes de la connaissance.", true),
        o("La conception étroite : seule la cause normale (le même cerveau) compte", "Elle rendrait le téléporteur mortel."),
        o("Aucune cause n'est requise", "C'est la conception la plus large, plus faible encore."),
        o("La cause divine seule", "Parfit ne fait pas intervenir Dieu."),
      ] },
    { id: "e20", niveau: 3, notions: ["reductionnisme"], type: "vraifaux", affirmation: "Le fait que la connexion psychologique admette des degrés suffit, à lui seul, à prouver qu'il n'y a pas de fait supplémentaire.", juste: false,
      pourquoi: "Les degrés montrent seulement que si l'identité consistait en R, elle aurait des degrés. L'argument décisif de Parfit contre le fait supplémentaire est la fission." },
    { id: "e21", niveau: 3, notions: ["ce-qui-compte"], type: "qcm", question: "Quelle conséquence Parfit tire-t-il pour la punition ?",
      options: [
        o("Si la connexion psychologique entre le criminel d'autrefois et la personne d'aujourd'hui est faible, le mérite de la peine diminue", "Le mérite suit la connexion.", true),
        o("Toute punition est injuste", "Il ne va pas jusque-là."),
        o("La punition doit être plus forte avec le temps", "C'est l'inverse."),
        o("La punition ne dépend pas de l'identité", "Elle dépend, pour lui, de la connexion."),
      ] },
    { id: "e22", niveau: 3, notions: ["nozick"], type: "qcm", question: "Que dit le principe « seulement x et y » ?",
      options: [
        o("Que x soit identique à y ne doit dépendre que de x, de y et de leurs relations, non de l'existence d'une troisième chose", "La théorie de Nozick le viole.", true),
        o("Qu'il n'existe que deux choses", "Ce n'est pas le principe."),
        o("Que toute identité est entre deux noms", "Ce n'est pas son contenu."),
        o("Que x et y sont toujours distincts", "Ce n'est pas le principe."),
      ] },
    { id: "e23", niveau: 3, notions: ["lewis"], type: "qcm", question: "Comment Lewis concilie-t-il le sens commun (l'identité compte) et Parfit (R compte) ?",
      options: [
        o("En montrant que, si les personnes sont faites de stades reliés par R, l'identité et R coïncident même dans la fission", "Deux personnes partagent leurs stades avant la division.", true),
        o("En niant la fission", "Il la prend en compte."),
        o("En adoptant le plus proche continuateur", "C'est Nozick."),
        o("En affirmant une âme", "Il ne fait pas appel à l'âme."),
      ] },
    { id: "e24", niveau: 3, notions: ["objections"], type: "qcm", question: "Quelle est l'objection de Johnston (1992) à Parfit ?",
      options: [
        o("Qu'une identité consiste en continuités ne montre pas qu'elle compte moins : une réduction ne dévalue pas ce qu'elle réduit", "L'eau n'est pas moins précieuse parce qu'elle est H₂O.", true),
        o("Que l'âme existe", "Ce n'est pas son argument."),
        o("Que la fission est impossible", "Ce n'est pas son objection."),
        o("Que la mémoire est le seul critère", "Ce n'est pas sa thèse."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["fission"], type: "validite", premisses: ["a = b", "a = c"], conclusion: "b = c",
      explication: "Valide : par symétrie, b = a ; par transitivité avec a = c, b = c. Avec a : moi avant la fission, b et c : les deux personnes qui en résultent, la conclusion est fausse (elles sont deux) ; il faut donc nier au moins une prémisse." },
    { id: "e26", niveau: 4, notions: ["fission"], type: "validite", premisses: ["b ≠ c"], conclusion: "¬(a = b ∧ a = c)",
      explication: "Valide : si a = b et a = c, alors b = c, ce qui contredit la prémisse. C'est la preuve que je ne peux pas être identique aux deux personnes issues de la fission." },
    { id: "e27", niveau: 4, notions: ["fission", "nozick"], type: "formaliser", phrase: "Je ne suis identique ni à la personne de gauche ni à la personne de droite.", dictionnaire: { a: "moi avant la fission", g: "la personne de gauche", d: "la personne de droite" }, attendue: "a ≠ g ∧ a ≠ d",
      explication: "C'est la réponse de Parfit (et de Nozick dans la fission égale) : je ne suis aucune des deux." },
    { id: "e28", niveau: 4, notions: ["nozick"], type: "qcm", question: "Dans la fission, l'un des hémisphères échoue à la transplantation, à ton insu. Que dit Nozick, et pourquoi est-ce gênant ?",
      options: [
        o("Tu es alors la personne qui reste, alors que rien n'a changé entre toi et elle : ton identité dépend d'un événement extérieur", "C'est la violation du principe « seulement x et y ».", true),
        o("Tu ne survis pas, car il y a eu une fission", "Il n'y a plus de rival : le continuateur restant est le plus proche."),
        o("Tu deviens deux personnes", "Il n'y a qu'un continuateur."),
        o("Rien n'est gênant", "Beaucoup jugent cette dépendance extérieure inacceptable."),
      ] },
    { id: "e29", niveau: 4, notions: ["ce-qui-compte"], type: "qcm", question: "Dans l'argument « l'identité n'est pas ce qui compte », quelle prémisse un défenseur du sens commun peut-il le plus naturellement contester ?",
      options: [
        o("Que la fission soit presque aussi bonne que la survie ordinaire, puisqu'il n'y survit pas", "Il peut juger que la fission est une forme de mort, comme le pensent beaucoup dans la ligne secondaire.", true),
        o("Que l'identité soit transitive", "C'est une vérité logique."),
        o("Qu'un seul hémisphère suffise", "C'est une hypothèse du cas."),
        o("Que les deux personnes aient mes souvenirs", "C'est une hypothèse du cas."),
      ] },
    { id: "e30", niveau: 4, notions: ["cerveau-divise"], type: "qcm", question: "Pourquoi faut-il de la prudence dans l'usage philosophique des cerveaux divisés ?",
      options: [
        o("Les effets n'apparaissent qu'en laboratoire, varient selon les patients, et leur interprétation (deux sujets ou un accès divisé) est discutée", "Le cas réel ne tranche pas à lui seul.", true),
        o("Parce que ces cas n'existent pas", "Ils existent."),
        o("Parce que Sperry s'est rétracté", "Ce n'est pas la raison."),
        o("Parce qu'ils prouvent le dualisme", "Ils ne prouvent rien de tel."),
      ] },
    { id: "e31", niveau: 4, notions: ["objections"], type: "qcm", question: "Quelle est l'idée de McGinn (1989) sur l'identité personnelle et l'externalisme ?",
      options: [
        o("On ne peut pas construire de « Terre jumelle » pour la personne : transportée ailleurs, elle aurait un autre esprit mais resterait la même personne", "Engel juge qu'il s'appuie trop sur une conception substantialiste.", true),
        o("L'identité dépend entièrement du milieu", "C'est plutôt la direction de White."),
        o("La personne est son cerveau", "Ce n'est pas son argument ici."),
        o("La fission est impossible", "Ce n'est pas son propos."),
      ] },
    { id: "e32", niveau: 4, notions: ["theologie"], type: "qcm", question: "Pourquoi Coran 16:111 s'oppose-t-il à la thèse que l'identité n'est pas ce qui compte ?",
      options: [
        o("Parce qu'il fait de chaque âme elle-même ce qui plaide et ce qui est rétribuée pour ce qu'elle a fait : la rétribution porte sur la personne même", "Non sur un continuateur plus ou moins connecté.", true),
        o("Parce qu'il nie l'existence de l'âme", "Il l'affirme."),
        o("Parce qu'il parle de la fission", "Il ne parle pas de fission."),
        o("Parce qu'il affirme le réductionnisme", "Il va dans le sens contraire."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["reductionnisme", "spectres"], type: "qcm", question: "Quel lien y a-t-il entre la thèse des « questions vides » de Parfit et la position de Hume ?",
      options: [
        o("Tous deux jugent que les questions subtiles d'identité personnelle sont plutôt verbales (grammaticales) que factuelles", "Quand on connaît tous les faits, la réponse n'ajoute rien.", true),
        o("Tous deux affirment un moi simple", "Hume le nie, Parfit aussi."),
        o("Tous deux défendent le critère corporel", "Ce n'est pas le cas."),
        o("Aucun lien", "Parfit reprend en substance l'idée de Hume."),
      ] },
    { id: "e34", niveau: 5, notions: ["lewis", "fission"], type: "qcm", question: "Quelle difficulté reste-t-il à la solution de Lewis ?",
      options: [
        o("Avant la division, la pensée « je vais vivre à gauche » est pensée par deux personnes à la fois : l'usage de « je » devient ambigu", "Lewis l'admet.", true),
        o("Elle viole la transitivité", "Elle la respecte."),
        o("Elle exige une âme", "Elle n'en fait pas usage."),
        o("Elle nie l'existence des stades", "Elle les suppose."),
      ] },
    { id: "e35", niveau: 5, notions: ["objections", "ce-qui-compte"], type: "qcm", question: "Qu'est-ce qui distingue l'objection de Johnston de celle de Swinburne ?",
      options: [
        o("Johnston accepte qu'on puisse être réductionniste et nie seulement qu'il s'ensuive que l'identité compte peu ; Swinburne rejette le réductionnisme lui-même", "L'une porte sur la valeur, l'autre sur la nature de l'identité.", true),
        o("Johnston affirme l'âme, Swinburne la nie", "C'est l'inverse pour Swinburne, et Johnston ne fonde pas son objection sur l'âme."),
        o("Ils disent la même chose", "Leurs objections portent sur des prémisses différentes."),
        o("Johnston accepte la fission, Swinburne la nie", "Ce n'est pas la différence."),
      ] },
    { id: "e36", niveau: 5, notions: ["nozick", "teleporteur"], type: "qcm", question: "Selon la théorie du plus proche continuateur, la réplique sur Mars est-elle toi dans le téléporteur ordinaire et dans la ligne secondaire ?",
      options: [
        o("Elle peut l'être dans le téléporteur (pas de rival), mais pas dans la ligne secondaire tant que l'original survit", "L'original est son propre plus proche continuateur.", true),
        o("Elle l'est dans les deux cas", "Dans la ligne secondaire, l'original est plus proche."),
        o("Elle ne l'est dans aucun cas", "Sans rival, elle peut être le plus proche continuateur."),
        o("Elle l'est seulement dans la ligne secondaire", "C'est l'inverse."),
      ] },
    { id: "e37", niveau: 5, notions: ["cerveau-divise", "theologie"], type: "qcm", question: "Quelle réponse un partisan de l'unité de l'âme peut-il faire aux cerveaux divisés ?",
      options: [
        o("Le patient reste un seul sujet ; ce qui est divisé est l'accès à certaines informations, non le sujet", "Ou encore : l'unité de l'âme porte sur ce qui fonde l'expérience, non sur sa manifestation dans un cerveau lésé.", true),
        o("Il doit admettre deux âmes", "Ce n'est pas une conséquence nécessaire."),
        o("Il doit nier les faits observés", "Il peut les interpréter autrement."),
        o("Il doit adopter le réductionnisme", "Il a d'autres réponses."),
      ] },
    { id: "e38", niveau: 5, notions: ["theologie", "reductionnisme"], type: "qcm", question: "La discussion oblige à préciser le statut de l'âme dans l'identité. Quelle est la distinction en jeu ?",
      options: [
        o("Entre l'âme comme critère (ce par quoi on reconnaît l'identité) et l'âme comme fondement (ce en quoi elle consiste)", "La tradition islamique l'affirme comme fondement, sans prétendre qu'on la voie.", true),
        o("Entre l'âme et l'esprit", "C'est une autre distinction."),
        o("Entre l'âme animale et l'âme végétale", "Ce n'est pas la distinction en jeu."),
        o("Entre l'âme et le corps", "C'est le dualisme lui-même, non la distinction précisée."),
      ] },
    { id: "e39", niveau: 5, notions: ["theologie"], type: "qcm", question: "Pourquoi le principe « nul ne portera le fardeau d'autrui » (Coran 6:164) pose-t-il une difficulté à une théorie où la responsabilité suit la relation R ?",
      options: [
        o("Parce que, dans la fission, la relation R relie une personne à deux autres : la responsabilité passerait à deux personnes distinctes", "Le verset exclut que la responsabilité passe d'une personne à une autre.", true),
        o("Parce que le verset parle des animaux", "Il parle des personnes."),
        o("Parce que la relation R n'existe pas", "Ce n'est pas l'argument."),
        o("Parce que le verset affirme la fission", "Il n'en parle pas."),
      ] },
    { id: "e40", niveau: 5, notions: ["spectres", "objections"], type: "qcm", question: "Quel lien y a-t-il entre les spectres de Parfit et l'argument d'Evans (1978) ?",
      options: [
        o("Les spectres suggèrent une identité indéterminée dans les cas du milieu ; Evans soutient qu'il ne peut pas y avoir d'identité vague", "D'où l'importance de la réponse à Evans pour la position de Parfit.", true),
        o("Evans défend les spectres", "Son argument va contre l'identité vague."),
        o("Aucun lien", "Le cas du milieu pose directement la question d'Evans."),
        o("Evans prouve que la fission est impossible", "Ce n'est pas son argument."),
      ] },
  ],
};
