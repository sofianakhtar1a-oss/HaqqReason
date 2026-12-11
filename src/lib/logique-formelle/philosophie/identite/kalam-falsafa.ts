import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const kalamFalsafa: Chapitre = {
  id: "kalam-falsafa",
  titre: "Le même et l'autre dans le kalām et la falsafa",
  resume:
    "Les théories de l'identité et de l'altérité chez les théologiens (mutakallimūn) et les philosophes (falāsifa) de l'islam : le vocabulaire (huwiyya, ʿayn, dhāt, « lui-lui »), la définition ashʿarite de l'altérité par la séparabilité et celle des muʿtazilites, et pourquoi « ni lui ni autre que lui » n'est pas une contradiction ; semblables, différents et contraires, et l'impossibilité que deux semblables se rencontrent ; la recréation continue et le renouvellement des semblables (jusqu'à Ibn ʿArabī) ; la persistance (baqāʾ) et l'anéantissement ; le grand débat sur le retour du non-existant lui-même (iʿādat al-maʿdūm), avec les arguments d'Avicenne et les réponses des théologiens ; l'âme séparée et son individualité ; le mouvement substantiel de Mullā Ṣadrā ; ce que ces théories apportent à la théologie.",
  notions: [
    { id: "vocabulaire", nom: "Le vocabulaire : huwiyya, ʿayn, dhāt, « lui-lui »" },
    { id: "alterite", nom: "L'altérité (ghayr) : définitions ashʿarite et muʿtazilite" },
    { id: "ni-lui", nom: "« Ni lui ni autre que lui » et le tiers exclu" },
    { id: "semblables", nom: "Semblables, différents, contraires" },
    { id: "renouvellement", nom: "Recréation continue et renouvellement des semblables" },
    { id: "baqa", nom: "La persistance (baqāʾ) et l'anéantissement" },
    { id: "iada", nom: "Le retour du non-existant lui-même (iʿādat al-maʿdūm)" },
    { id: "ame", nom: "L'âme séparée et son individualité (Avicenne)" },
    { id: "sadra", nom: "Mullā Ṣadrā : mouvement substantiel et unité de continuité" },
    { id: "apport", nom: "Ce que ces théories apportent à la théologie" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "vocabulaire",
      titre: "Le vocabulaire de l'identité en arabe",
      blocs: [
        {
          b: "p",
          t: "Les théologiens (*mutakallimūn*) et les philosophes de tradition grecque (*falāsifa*) ont discuté de l'identité avec un vocabulaire précis, présenté dans le chapitre « Qu'est-ce que l'identité ? Notions, distinctions et histoire ». On en rappelle l'essentiel avant d'entrer dans les théories.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Huwiyya", t: "Formé sur le pronom *huwa* (« lui »), le mot désigne, chez Avicenne et ses successeurs, ce par quoi une chose est **elle**, son existence individuelle concrète. On l'oppose à la *māhiyya* (la quiddité : ce qu'est la chose, réponse à « qu'est-ce que c'est ? ») : deux hommes ont la même quiddité, chacun a sa *huwiyya*." },
            { titre: "« Lui-lui »", t: "Pour l'identité au sens strict, la langue des philosophes emploie aussi l'expression *huwa huwa*, « il est lui » (al-Fārābī en traite dans son *Livre des lettres*) : dire de deux désignations qu'elles sont « lui-lui », c'est dire qu'elles nomment une seule chose." },
            { titre: "ʿAyn et dhāt", t: "*Bi-ʿaynihi* : « lui-même, en personne », c'est-à-dire numériquement le même ; *dhāt* : l'essence, le soi d'une chose. La question de savoir si les attributs de Dieu sont sa *dhāt* ou s'y ajoutent est traitée dans « Identité et théologie : unicité, attributs, Trinité »." },
            { titre: "Taʿayyun et tashakhkhuṣ", t: "L'individuation : ce qui fait qu'une nature commune devient *cet* individu. Avicenne et Rāzī en ont proposé des théories, exposées dans le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique » (section « Individuation et haeccéité »)." },
          ],
        },
        {
          b: "rem",
          titre: "Un principe qu'Avicenne et Rāzī emploient",
          t: "Avant Leibniz, Avicenne et Rāzī emploient l'idée que, sans aucune distinction (*imtiyāz*), il n'y a pas d'altérité (*taghāyur*) : deux choses qui ne se distinguent par rien ne sont pas deux. Ce principe, rappelé dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats », est le cousin de l'identité des indiscernables (voir « La logique de l'identité : loi de Leibniz et indiscernables »). On le retrouvera dans les arguments d'Avicenne contre le retour du non-existant.",
        },
        {
          b: "retenir",
          t: [
            "*Huwiyya* : ce par quoi une chose est elle, son existence individuelle ; *māhiyya* : ce qu'elle est.",
            "*Huwa huwa* : l'identité stricte ; *bi-ʿaynihi* : numériquement le même ; *dhāt* : l'essence.",
            "Sans distinction, pas d'altérité : un principe d'Avicenne et de Rāzī.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "alterite",
      titre: "Qu'est-ce qu'être « autre » ?",
      blocs: [
        {
          b: "p",
          t: "Dire que deux choses sont « autres » (*ghayrān*) semble aussi simple que dire qu'elles sont deux. Les théologiens ont pourtant donné deux définitions différentes, et la différence a eu de grandes conséquences.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La définition ashʿarite : la séparabilité", t: "Deux choses sont **autres** (*ghayrān*) quand il est possible que l'une existe sans l'autre : séparées par l'existence (l'une sans l'autre), par le lieu (l'une ici, l'autre ailleurs) ou par le temps (l'une avant, l'autre après). Être autre, c'est pouvoir être séparé." },
            { titre: "La définition de la plupart des muʿtazilites : la dualité", t: "Deux choses quelconques sont autres l'une que l'autre : il suffit qu'elles soient **deux**. Toute pluralité est altérité. Il n'y a donc que deux cas : identique ou autre." },
          ],
        },
        {
          b: "p",
          t: "Avec la définition ashʿarite, deux choses peuvent être distinctes sans être « autres » au sens technique : il suffit qu'elles soient **inséparables**, qu'aucune ne puisse exister sans l'autre. C'est ce qui permet aux ashʿarites de dire des attributs de Dieu (sa science, sa puissance, sa volonté) qu'ils ne sont **ni lui ni autre que lui** (*lā huwa wa-lā ghayruhu*) : ils ne sont pas l'essence divine (ce sont des réalités qu'on peut distinguer), mais ils n'en sont pas séparables (ils sont éternels et subsistent en elle).",
        },
        {
          b: "def",
          titre: "ghayr (au sens ashʿarite)",
          t: "Deux choses sont **autres** (*ghayrān*) au sens technique ashʿarite si et seulement si il est possible que l'une existe sans l'autre (dans l'existence, le lieu ou le temps). Être distinct n'entraîne donc pas être autre : deux réalités inséparables sont distinctes sans être « autres ».",
        },
        {
          b: "retenir",
          t: [
            "Ashʿarites : autres = séparables (existence, lieu ou temps). Muʿtazilites : autres = deux.",
            "D'où la formule ashʿarite sur les attributs divins : ni Lui ni autre que Lui.",
          ],
        },
      ],
    },
    // ───────────────────────────— 3
    {
      id: "ni-lui",
      titre: "« Ni lui ni autre que lui » : une contradiction ?",
      blocs: [
        {
          b: "p",
          t: "Les muʿtazilites et les falāsifa objectent que la formule viole le **tiers exclu** : une chose est identique à une autre, ou elle ne l'est pas ; dire qu'elle n'est ni identique ni autre, c'est nier les deux branches d'une alternative complète.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour tout x et tout y, ou bien x = y, ou bien x ≠ y. (tiers exclu)",
            "« Autre » veut dire « non identique ». (définition muʿtazilite)",
            "Donc tout attribut est soit identique à l'essence, soit autre qu'elle. (de 1 et 2)",
            "Donc « ni lui ni autre que lui » est contradictoire. (conclusion de l'objection)",
          ],
        },
        {
          b: "p",
          t: "La réponse ashʿarite porte sur la **prémisse 2**. Dans leur langue technique, « autre » ne veut pas dire « non identique », mais « séparable ». Le tiers exclu dit : identique ou non identique. Les ashʿarites l'acceptent : l'attribut n'est pas identique à l'essence. Ils nient seulement qu'il soit **séparable** d'elle. « Ni identique ni séparable » n'est pas contradictoire : c'est la description de deux réalités distinctes et inséparables, comme la science de Dieu et son essence.",
        },
        {
          b: "ex",
          titre: "Une analogie pour comprendre",
          t: "La surface d'une table et la table : la surface n'est pas la table (la table a une épaisseur, la surface non) ; mais la surface ne peut pas exister sans la table, ni la table sans surface. Au sens ashʿarite, elles ne sont pas « autres ». L'analogie est imparfaite (la table est créée, divisible, et ses aspects ne sont pas des attributs éternels), mais elle montre que « distinct sans être séparable » est une notion cohérente.",
        },
        {
          b: "piege",
          titre: "Un désaccord de vocabulaire n'est pas seulement verbal",
          t: "On pourrait croire que la querelle est purement verbale : il suffirait de s'entendre sur le mot « autre ». Elle ne l'est pas : la question de fond est de savoir s'il existe des réalités distinctes qui ne peuvent exister séparément, et si les attributs divins en sont. Les muʿtazilites le nient (les attributs sont l'essence même, considérée sous divers rapports), les ashʿarites l'affirment. Le débat, et l'objection muʿtazilite de la « multiplicité des éternels », est exposé dans « Identité et théologie : unicité, attributs, Trinité ».",
        },
        {
          b: "retenir",
          t: [
            "Objection : « ni lui ni autre que lui » viole le tiers exclu.",
            "Réponse : « autre » signifie « séparable » ; non identique et non séparable n'est pas contradictoire.",
            "La question de fond : y a-t-il des réalités distinctes et inséparables ?",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "semblables",
      titre: "Semblables, différents, contraires",
      blocs: [
        {
          b: "p",
          t: "Les manuels de kalām classent les paires de choses existantes en trois catégories, qui précisent l'identité qualitative (voir « Qu'est-ce que l'identité ? Notions, distinctions et histoire »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les semblables (mithlān)", t: "On en trouve deux définitions dans les manuels : deux existants dont chacun a tous les attributs essentiels (*ṣifāt al-nafs*) de l'autre ; ou deux choses dont chacune peut **tenir la place** de l'autre en tout ce qui leur est propre (*yasuddu masaddahu*). Deux noirceurs, deux atomes. Deux semblables sont **deux** : c'est l'identité qualitative, non l'identité numérique." },
            { titre: "Les différents (khilāfān)", t: "Deux existants qui ne sont pas semblables : aucun ne peut tenir la place de l'autre. Une noirceur et un mouvement, une couleur et un savoir. Toute paire d'existants est soit semblable, soit différente : la division est complète." },
            { titre: "Les contraires (ḍiddān)", t: "Une espèce de différents : deux choses qui ne peuvent pas se trouver ensemble dans un même sujet au même moment, comme le noir et le blanc, le mouvement et le repos. Tous les contraires sont différents, mais tous les différents ne sont pas contraires (la couleur et le savoir peuvent coexister dans un même corps vivant)." },
          ],
        },
        {
          b: "h",
          t: "Deux semblables ne se rencontrent pas",
        },
        {
          b: "p",
          t: "Une thèse souvent défendue par les mutakallimūn est que **deux semblables ne peuvent pas se trouver ensemble** dans un même sujet au même moment (*imtināʿ ijtimāʿ al-mithlayn*) : il ne peut pas y avoir, dans un même atome, deux noirceurs à la fois. La raison qu'on en donne est proche du principe d'Avicenne et de Rāzī : deux noirceurs dans le même sujet, au même moment, ne se distingueraient par rien ; or ce qui ne se distingue par rien n'est pas deux.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Deux accidents semblables ont les mêmes attributs essentiels. (définition des semblables)",
            "S'ils sont dans le même sujet au même moment, ils ont aussi le même sujet et le même temps. (hypothèse)",
            "Ils ne se distinguent alors par rien. (de 1 et 2)",
            "Ce qui ne se distingue par rien n'est pas deux. (principe : sans distinction, pas d'altérité)",
            "Donc deux semblables ne peuvent pas se trouver dans le même sujet au même moment. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Une identité des indiscernables locale",
          t: "L'argument n'affirme pas qu'il n'existe nulle part deux choses semblables (les atomes sont tous semblables pour les mutakallimūn) : il affirme que deux semblables doivent se distinguer **au moins** par le sujet, le lieu ou le temps. C'est la position que Kant oppose à Leibniz : la différence de lieu suffit à faire deux choses (voir « La logique de l'identité : loi de Leibniz et indiscernables »).",
        },
        {
          b: "retenir",
          t: [
            "Semblables : mêmes attributs essentiels, chacun peut tenir la place de l'autre ; ils sont deux.",
            "Différents : pas semblables. Contraires : différents qui s'excluent dans un même sujet.",
            "Deux semblables ne se rencontrent pas dans un même sujet au même moment : ils ne se distingueraient par rien.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "renouvellement",
      titre: "Recréation continue et renouvellement des semblables",
      blocs: [
        {
          b: "p",
          t: "Selon la thèse ashʿarite, l'accident ne dure pas deux instants : Dieu crée à chaque instant les accidents des corps. La doctrine, et le dilemme par lequel al-Ashʿarī la démontre, sont exposés dans le chapitre « Substance, accident, matière et forme » (section « Éphémérité des accidents (kalām) ») ; on en tire ici les conséquences pour l'identité.",
        },
        {
          b: "p",
          t: "Si la blancheur de ce mur, aujourd'hui, est un accident créé à l'instant, elle n'est pas **la même** que la blancheur d'hier : elle en est un **semblable**. Ce que nous appelons la permanence d'une qualité est une suite d'accidents semblables, que rien ne sépare à nos yeux. L'image classique est celle d'une flamme de lampe, ou de l'eau d'un fleuve : la forme paraît demeurer, la matière se renouvelle. On parle de **renouvellement des semblables** (*tajaddud al-amthāl*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui demeure", t: "Pour la plupart des ashʿarites, les **atomes** (*jawāhir*) qui composent les corps persistent, alors que leurs accidents (couleurs, mouvements, vie, savoir) sont recréés. L'identité d'un corps à travers le temps tient alors à la persistance de ses atomes, porteurs de qualités sans cesse renouvelées." },
            { titre: "Ce qui se renouvelle", t: "Les qualités, les mouvements, et même la vie et le savoir d'un homme, qui sont des accidents. Que mon savoir d'aujourd'hui soit « le même » que celui d'hier veut dire : un savoir semblable, portant sur le même objet, créé en moi à chaque instant." },
          ],
        },
        {
          b: "ex",
          titre: "Ibn ʿArabī : tout se renouvelle",
          t: [
            "Le mystique et métaphysicien andalou Ibn ʿArabī (mort en 638/1240) étend le renouvellement aux substances elles-mêmes : le monde entier est recréé « à chaque souffle » (*tajdīd al-khalq maʿa al-anfās*). Dans les *Fuṣūṣ al-ḥikam*, il reproche aux ashʿarites d'avoir limité le renouvellement aux accidents, et aux sophistes qui disent que tout s'écoule de n'avoir pas vu la réalité une qui se manifeste à travers ce flux.",
            "Il s'appuie sur une lecture du verset : أَفَعَيِينَا بِٱلْخَلْقِ ٱلْأَوَّلِ بَلْ هُمْ فِى لَبْسٍ مِّنْ خَلْقٍ جَدِيدٍ (Coran 50:15). Traduction : « Sommes-Nous donc fatigué par la première création ? Mais ils sont dans la confusion au sujet d'une création nouvelle. » La lecture la plus répandue chez les exégètes rapporte la « création nouvelle » à la **résurrection** ; Ibn ʿArabī y lit aussi la recréation incessante du monde. Il faut distinguer le sens obvie du verset et l'usage qu'en fait une doctrine.",
          ],
        },
        {
          b: "p",
          t: "On cite aussi, dans ce contexte, le verset : يَسْـَٔلُهُۥ مَن فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ كُلَّ يَوْمٍ هُوَ فِى شَأْنٍ (Coran 55:29). Traduction : « Ceux qui sont dans les cieux et sur la terre L'implorent. Chaque jour, Il est à une œuvre. » Le verset dit l'activité incessante de Dieu dans sa création ; les doctrines de la recréation continue y trouvent un appui, sans que le verset impose une théorie physique particulière.",
        },
        {
          b: "retenir",
          t: [
            "Accidents recréés à chaque instant : la qualité d'aujourd'hui est un semblable de celle d'hier (renouvellement des semblables).",
            "Pour la plupart des ashʿarites, les atomes persistent et portent l'identité des corps.",
            "Ibn ʿArabī : tout est recréé à chaque souffle (50:15 lu aussi en ce sens ; lecture courante : la résurrection).",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "baqa",
      titre: "La persistance (baqāʾ) et l'anéantissement",
      blocs: [
        {
          b: "p",
          t: "Si les atomes persistent, qu'est-ce que persister ? Les théologiens se sont demandé si la **persistance** (*baqāʾ*) est un attribut qui s'ajoute à la chose, ou simplement le fait qu'elle continue d'exister.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La persistance comme attribut", t: "Selon une position attribuée à al-Ashʿarī, une chose persiste **par** une persistance, attribut (ou accident) que Dieu crée en elle. La chose qui persiste n'est pas la même que la chose qui commence d'exister : elle a en plus cet attribut." },
            { titre: "La persistance comme existence continuée", t: "Pour d'autres théologiens, la persistance n'est pas un attribut de plus : c'est l'existence même de la chose à un second instant. Si elle était un attribut, elle devrait elle-même persister, et l'on irait à l'infini. La discussion, et la position d'al-Ījī, sont rappelées dans le chapitre « Substance, accident, matière et forme »." },
          ],
        },
        {
          b: "p",
          t: "La question a une conséquence pour l'**anéantissement** : comment Dieu fait-il cesser d'exister un atome qui persiste ? Les réponses ont varié. Pour certains muʿtazilites, Dieu crée un accident d'**anéantissement** (*fanāʾ*), qui n'est dans aucun sujet et qui anéantit d'un coup les substances. Pour des ashʿarites, il suffit que Dieu cesse de créer en elle la persistance (ou les accidents sans lesquels elle ne peut exister) : la substance disparaît alors d'elle-même. Dans les deux cas, l'existence d'une créature à chaque instant dépend d'un acte divin.",
        },
        {
          b: "rem",
          titre: "Persistance et identité",
          t: "Cette discussion donne une réponse à la question « qu'est-ce qui fait que cet atome est le même qu'hier ? » : sa **persistance**, c'est-à-dire le fait qu'il n'a pas été anéanti ni remplacé, mais continué dans l'existence par Dieu. La différence entre un atome qui persiste et un atome anéanti puis remplacé par un semblable est réelle, même si aucune observation ne la révèle. C'est cette différence qui devient décisive dans le débat sur le retour du non-existant.",
        },
        {
          b: "retenir",
          t: [
            "Persistance : attribut ajouté (position attribuée à al-Ashʿarī) ou existence continuée (d'autres, contre la régression).",
            "Anéantissement : un accident de *fanāʾ* (certains muʿtazilites) ou la cessation de l'acte qui maintient la chose (des ashʿarites).",
            "Persister n'est pas être remplacé par un semblable, même si rien ne le montre aux sens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "iada",
      titre: "Le retour du non-existant lui-même (iʿādat al-maʿdūm bi-ʿaynihi)",
      blocs: [
        {
          b: "p",
          t: "Une chose a cessé d'exister. Dieu peut-il la faire revenir **elle-même** (*bi-ʿaynihi*), et non seulement créer une chose semblable ? La question, technique en apparence, est au cœur de la croyance en la résurrection : si celui qui est ressuscité n'est qu'un semblable de celui qui est mort, est-ce bien lui qui est récompensé ou puni ? Elle a opposé les falāsifa et la plupart des théologiens.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La position muʿtazilite : le non-existant est une chose", t: "Beaucoup de muʿtazilites soutiennent que le non-existant est une **chose** (*al-maʿdūm shayʾ*) : une essence déterminée, qui est « établie » (*thābit*) avant d'exister et après avoir existé. Le retour est alors simple : la même essence reçoit à nouveau l'existence." },
            { titre: "La position de la plupart des ashʿarites", t: "Le non-existant n'est rien : il n'y a pas d'essence établie dans le non-être. Pourtant, la plupart d'entre eux affirment que Dieu peut faire revenir la chose elle-même : sa puissance s'étend à tout ce qui est possible, et le retour de la même chose est possible, puisqu'elle a déjà existé." },
            { titre: "La position d'Avicenne : impossible", t: "Dans la *Métaphysique* (*Ilāhiyyāt*) du *Shifāʾ* (traité I, chapitre 5), Avicenne soutient que le retour du non-existant lui-même est impossible. Il compte la thèse contraire parmi celles qui viennent d'une confusion sur ce qu'est l'identité." },
          ],
        },
        {
          b: "h",
          t: "Les arguments d'Avicenne",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**L'argument du semblable.** Si Dieu pouvait faire revenir une chose anéantie, il pourrait aussi créer, au même moment, une chose exactement semblable à elle à partir de rien. Rien ne distinguerait alors « celle qui revient » de « la nouvelle » : elles auraient la même essence et les mêmes qualités. Or sans distinction, pas d'altérité ; il n'y aurait donc aucun fait qui fasse de l'une la chose d'origine et de l'autre une nouvelle. Le retour « de la chose elle-même » ne désigne rien.",
            "**L'argument du temps.** Parmi ce qui individue une chose créée, il y a le moment où elle existe. Si la chose revenait elle-même, avec tout ce qui l'individue, elle reviendrait avec son moment d'origine : elle existerait à nouveau au premier temps, ce qui n'est pas un « retour » mais la même existence. Si elle revient à un autre moment, ce n'est plus la même chose individuée.",
            "**L'argument de la rupture.** Entre l'anéantissement et le retour, rien ne demeure : ni matière, ni qualité, ni essence établie (le non-existant n'est rien). Aucun porteur ne relie donc la chose d'avant et celle d'après ; ce qui revient est nécessairement nouveau.",
          ],
        },
        {
          b: "h",
          t: "Les réponses des théologiens",
        },
        {
          b: "p",
          t: "Rāzī, puis des théologiens comme al-Taftāzānī (*Sharḥ al-Maqāṣid*) et al-Ījī (*al-Mawāqif*), examinent longuement ces arguments et jugent qu'ils ne sont pas probants. On peut regrouper leurs réponses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contre l'argument du semblable", t: "L'impossibilité de **distinguer** la chose revenue et la chose nouvelle, pour nous, ne montre pas qu'il n'y ait aucune différence entre elles. Ce qui fait l'identité n'est pas ce que nous pouvons constater : Dieu sait ce qu'il fait revenir et ce qu'il crée de nouveau. C'est la distinction entre la question épistémique et la question ontologique." },
            { titre: "Contre l'argument du temps", t: "Le moment n'entre pas dans ce qui individue une chose : la même chose existe à des moments différents (c'est ce qu'on appelle persister). Si le temps individuait, aucune chose ne persisterait d'un instant à l'autre, ce qui est absurde." },
            { titre: "Contre l'argument de la rupture", t: "Les muʿtazilites répondent qu'une essence établie demeure dans le non-être ; les ashʿarites, que l'identité n'a pas besoin d'un porteur continu, mais de la connaissance et de la volonté divines, qui visent cette chose-ci et non une autre." },
          ],
        },
        {
          b: "rem",
          titre: "Une autre voie : il n'est pas nécessaire que tout revienne du néant",
          t: "Des penseurs, dont al-Ghazālī dans l'*Incohérence des philosophes*, font valoir que la résurrection n'exige pas le retour d'une chose entièrement anéantie : si l'âme ne périt pas à la mort, elle est le porteur de l'identité, et il suffit que Dieu la rende à un corps. Le débat sur la résurrection, ses options et l'objection du « semblable » sont exposés dans le chapitre « Mort, résurrection et identité : le même ou un semblable ? ».",
        },
        {
          b: "retenir",
          t: [
            "Muʿtazilites : le non-existant est une chose (une essence établie) ; le retour est simple.",
            "Avicenne (*Shifāʾ*, Métaphysique I, 5) : impossible ; arguments du semblable, du temps, de la rupture.",
            "Rāzī, al-Taftāzānī, al-Ījī : arguments non probants ; l'indistinction pour nous n'est pas l'absence de différence ; le temps n'individue pas.",
            "Al-Ghazālī : la résurrection n'exige pas le retour du néant si l'âme demeure.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "ame",
      titre: "L'âme séparée et son individualité",
      blocs: [
        {
          b: "p",
          t: "Pour Avicenne, l'âme humaine est une substance immatérielle qui ne périt pas avec le corps. Une difficulté d'identité se présente alors : avant la mort, les âmes sont distinguées par les corps auxquels elles sont liées ; après la mort, privées de corps, qu'est-ce qui distingue l'âme de Zayd de celle de ʿAmr ? Elles ont la même quiddité (l'âme humaine) ; sans matière, elles ne se distinguent pas par le lieu.",
        },
        {
          b: "p",
          t: "Avicenne répond que chaque âme garde, après la séparation, l'individualité qu'elle a acquise au cours de sa vie : les dispositions (*hayʾāt*) qu'elle a contractées par son union avec **tel** corps, ses connaissances, ses habitudes, la conscience qu'elle a d'elle-même. Elle est individuée à la naissance par sa relation à un corps particulier, et cette individuation demeure quand le corps disparaît. C'est pourquoi les âmes séparées restent **plusieurs**, et chacune reste **elle-même**.",
        },
        {
          b: "rem",
          titre: "L'homme volant et la conscience de soi",
          t: "Avicenne appuie aussi l'existence et l'unité de l'âme sur une expérience de pensée célèbre : un homme créé d'un coup, suspendu dans l'air, sans voir ni toucher ses membres, saurait encore qu'il existe. L'argument, et ce qu'on en a discuté, est exposé dans le chapitre « Âme, corps et dualisme » du domaine « Philosophie de l'esprit » ; la place de la conscience de soi dans l'identité du soi est traitée dans « Le soi : récit, reconnaissance et non-soi ».",
        },
        {
          b: "retenir",
          t: [
            "Difficulté : qu'est-ce qui distingue les âmes séparées, de même quiddité et sans matière ?",
            "Avicenne : l'individualité acquise par l'union à tel corps (dispositions, connaissances, conscience de soi) demeure après la mort.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "sadra",
      titre: "Mullā Ṣadrā : le mouvement substantiel",
      blocs: [
        {
          b: "p",
          t: "Ṣadr al-Dīn al-Shīrāzī, dit Mullā Ṣadrā (mort en 1050/1640), propose une solution nouvelle au problème du changement. Pour Aristote et Avicenne, le mouvement affecte les accidents (la qualité, la quantité, le lieu, la position), la substance demeurant. Mullā Ṣadrā soutient qu'il y a un mouvement dans la **substance elle-même** (*al-ḥaraka al-jawhariyya*) : les choses corporelles sont en devenir continu jusque dans leur être.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'unité de continuité", t: "Comment une chose en devenir continu reste-t-elle la même ? Mullā Ṣadrā répond par l'**unité de continuité** (*al-waḥda al-ittiṣāliyya*) : comme une ligne reste une seule ligne bien qu'elle ait d'innombrables points, un être en mouvement substantiel reste un seul être, étendu dans son devenir. Son identité n'est pas celle d'un noyau immobile, mais celle d'un flux unifié." },
            { titre: "Une chose est ce qu'elle est par sa forme", t: "Mullā Ṣadrā reprend le principe que la réalité d'une chose tient à sa **forme**, non à sa matière. Un homme reste le même malgré le renouvellement de son corps parce que sa forme, son âme, demeure. Il s'en sert pour soutenir que le corps de la résurrection est le même corps : ce qui fait l'identité du corps, c'est l'âme qui le forme." },
            { titre: "Corporelle par sa venue, spirituelle par sa permanence", t: "L'âme humaine, selon sa formule, est « corporelle par sa venue à l'être, spirituelle par sa permanence » (*jismāniyyat al-ḥudūth, rūḥāniyyat al-baqāʾ*) : elle naît comme une forme du corps et, par son mouvement substantiel, se perfectionne jusqu'à pouvoir subsister sans lui." },
          ],
        },
        {
          b: "p",
          t: "La doctrine de Mullā Ṣadrā rejoint, par un tout autre chemin, une idée qu'on a vue chez Locke et van Inwagen pour les vivants (voir « Changer et durer : persistance, navire de Thésée et constitution ») : l'identité d'un être qui change n'est pas celle d'une matière, mais celle d'une forme ou d'un processus. Elle s'oppose à l'atomisme du kalām, où ce qui persiste, ce sont les atomes.",
        },
        {
          b: "retenir",
          t: [
            "Mouvement substantiel : la substance elle-même est en devenir.",
            "Unité de continuité : un flux unifié, comme une ligne une malgré ses points.",
            "Une chose est ce qu'elle est par sa forme ; l'âme, corporelle par sa venue, spirituelle par sa permanence.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "apport",
      titre: "Ce que ces théories apportent à la théologie",
      blocs: [
        {
          b: "p",
          t: "Les discussions de ce chapitre ne sont pas des curiosités d'école. Elles servent trois thèses centrales de la théologie islamique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La dépendance du monde", t: "Si les accidents ne durent pas et si la persistance même des atomes dépend d'un acte divin, le monde ne subsiste pas par lui-même un seul instant : il dépend de Dieu à chaque instant, non seulement pour son commencement. La recréation continue est une manière forte d'affirmer la seigneurie (*rubūbiyya*) de Dieu sur tout ce qui existe." },
            { titre: "La possibilité de la résurrection", t: "La discussion sur le retour du non-existant établit, contre Avicenne, que rien n'empêche logiquement Dieu de faire revenir une chose elle-même ; et la théorie de l'âme séparée fournit un porteur de l'identité. Les deux voies se complètent dans le débat exposé au chapitre « Mort, résurrection et identité : le même ou un semblable ? »." },
            { titre: "L'unicité divine", t: "La définition de l'altérité par la séparabilité permet de penser des attributs divins réels sans faire de Dieu un composé ni poser d'autres dieux à côté de lui. La même rigueur sur le « même » et l'« autre » sert dans la critique des doctrines qui posent plusieurs personnes en Dieu (voir « Identité et théologie : unicité, attributs, Trinité »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Recréation continue : dépendance du monde à chaque instant.",
            "Retour du non-existant et âme séparée : la résurrection est possible et la même personne revient.",
            "Altérité par la séparabilité : des attributs réels sans composition ni multiplicité de dieux.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["vocabulaire"], type: "qcm", question: "À quoi s'oppose la *huwiyya* (ce par quoi une chose est elle) chez Avicenne ?",
      options: [
        o("À la *māhiyya*, la quiddité : ce qu'est la chose", "Deux hommes ont la même quiddité ; chacun a sa *huwiyya*.", true),
        o("Au *ghayr*, l'autre", "*Ghayr* désigne l'altérité, non la quiddité."),
        o("Au *ḍidd*, le contraire", "Le contraire n'est pas le correspondant de la *huwiyya*."),
        o("Au *baqāʾ*, la persistance", "La persistance est une autre notion."),
      ] },
    { id: "e02", niveau: 1, notions: ["alterite"], type: "qcm", question: "Selon la définition ashʿarite, deux choses sont « autres » (*ghayrān*) quand :",
      options: [
        o("l'une peut exister sans l'autre (dans l'existence, le lieu ou le temps)", "Être autre, c'est pouvoir être séparé.", true),
        o("elles sont deux, quelles qu'elles soient", "C'est la définition de la plupart des muʿtazilites."),
        o("elles sont contraires", "Les contraires sont une espèce de différents."),
        o("elles ont des noms différents", "Les noms ne font pas l'altérité."),
      ] },
    { id: "e03", niveau: 1, notions: ["semblables"], type: "qcm", question: "Deux noirceurs sont, selon les manuels de kalām :",
      options: [
        o("deux semblables (*mithlān*)", "Elles ont les mêmes attributs essentiels ; elles sont deux.", true),
        o("deux contraires", "Le noir et le blanc sont contraires, non deux noirceurs."),
        o("deux différents", "Elles ne sont pas différentes : chacune peut tenir la place de l'autre."),
        o("une seule chose", "Elles sont deux, si elles sont dans deux sujets."),
      ] },
    { id: "e04", niveau: 1, notions: ["renouvellement"], type: "vraifaux", affirmation: "Selon le renouvellement des semblables, la blancheur d'un mur aujourd'hui est un accident semblable à celle d'hier, non le même accident.", juste: true,
      pourquoi: "L'accident ne dure pas deux instants : ce qui paraît demeurer est une suite d'accidents semblables." },
    { id: "e05", niveau: 1, notions: ["iada"], type: "qcm", question: "Que signifie *iʿādat al-maʿdūm bi-ʿaynihi* ?",
      options: [
        o("Le retour du non-existant lui-même : faire revenir la chose même qui a cessé d'exister", "Et non seulement créer une chose semblable.", true),
        o("La création à partir de rien", "C'est la création première, non le retour."),
        o("La persistance des atomes", "C'est le *baqāʾ*."),
        o("L'anéantissement du monde", "C'est le *fanāʾ*."),
      ] },
    { id: "e06", niveau: 1, notions: ["sadra"], type: "qcm", question: "Qu'appelle-t-on « mouvement substantiel » chez Mullā Ṣadrā ?",
      options: [
        o("Un devenir qui affecte la substance elle-même, non seulement ses accidents", "Les choses corporelles sont en devenir jusque dans leur être.", true),
        o("Le déplacement d'un corps dans l'espace", "C'est le mouvement local, qui affecte le lieu."),
        o("La recréation des accidents à chaque instant", "C'est la doctrine ashʿarite."),
        o("Le retour du non-existant", "C'est une autre question."),
      ] },
    { id: "e07", niveau: 1, notions: ["semblables"], type: "vraifaux", affirmation: "Tous les différents sont des contraires.", juste: false,
      pourquoi: "Les contraires sont une espèce de différents : ceux qui s'excluent dans un même sujet. La couleur et le savoir sont différents sans être contraires." },
    { id: "e08", niveau: 1, notions: ["ame"], type: "qcm", question: "Selon Avicenne, l'âme humaine après la mort :",
      options: [
        o("subsiste et garde son individualité", "Elle est une substance immatérielle qui ne périt pas avec le corps.", true),
        o("périt avec le corps", "Avicenne soutient le contraire."),
        o("se fond dans une âme universelle", "Il refuse que les âmes perdent leur individualité."),
        o("revient dans un autre corps aussitôt", "Avicenne rejette la transmigration."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["alterite", "ni-lui"], type: "qcm", question: "Pourquoi les ashʿarites peuvent-ils dire des attributs divins qu'ils ne sont « ni Lui ni autre que Lui » ?",
      options: [
        o("Parce qu'ils sont distincts de l'essence sans pouvoir en être séparés, et qu'être « autre » signifie être séparable", "Non identiques, non séparables : pas « autres » au sens technique.", true),
        o("Parce qu'ils nient le tiers exclu", "Ils l'acceptent : identique ou non identique."),
        o("Parce que les attributs n'existent pas", "Ils les tiennent pour réels."),
        o("Parce que les attributs sont identiques à l'essence", "Ce serait plutôt la position muʿtazilite."),
      ] },
    { id: "e10", niveau: 2, notions: ["ni-lui"], type: "qcm", question: "Sur quelle prémisse porte la réponse ashʿarite à l'objection du tiers exclu ?",
      options: [
        o("Sur l'équivalence entre « autre » et « non identique »", "Dans leur langue, « autre » signifie « séparable ».", true),
        o("Sur le tiers exclu lui-même", "Ils ne le rejettent pas."),
        o("Sur l'existence de Dieu", "Elle n'est pas en cause."),
        o("Sur la transitivité de l'identité", "Elle n'est pas en cause."),
      ] },
    { id: "e11", niveau: 2, notions: ["semblables"], type: "qcm", question: "Quelle définition des semblables trouve-t-on dans les manuels de kalām ?",
      options: [
        o("Deux choses dont chacune peut tenir la place de l'autre en tout ce qui leur est propre", "Autre formulation : chacune a tous les attributs essentiels de l'autre.", true),
        o("Deux choses qui ne peuvent coexister dans un même sujet", "C'est la définition des contraires."),
        o("Une seule chose sous deux noms", "C'est l'identité numérique."),
        o("Deux choses séparables", "C'est la définition ashʿarite de l'altérité."),
      ] },
    { id: "e12", niveau: 2, notions: ["renouvellement"], type: "qcm", question: "Pour la plupart des ashʿarites, qu'est-ce qui persiste dans un corps à travers le temps ?",
      options: [
        o("Les atomes (*jawāhir*), porteurs d'accidents sans cesse renouvelés", "L'identité du corps tient à la persistance de ses atomes.", true),
        o("Les accidents", "Ils ne durent pas deux instants."),
        o("La forme, comme chez Mullā Ṣadrā", "C'est une doctrine plus tardive et différente."),
        o("Rien", "Les atomes persistent, pour la plupart d'entre eux."),
      ] },
    { id: "e13", niveau: 2, notions: ["renouvellement"], type: "qcm", question: "Que reproche Ibn ʿArabī aux ashʿarites ?",
      options: [
        o("D'avoir limité le renouvellement aux accidents, alors que tout le monde créé est recréé à chaque souffle", "Il étend le renouvellement aux substances.", true),
        o("D'avoir admis la recréation continue", "Il l'étend au contraire."),
        o("D'avoir nié l'existence des atomes", "Les ashʿarites admettaient les atomes."),
        o("D'avoir défendu le retour du non-existant", "Ce n'est pas l'objet de cette critique."),
      ] },
    { id: "e14", niveau: 2, notions: ["baqa"], type: "qcm", question: "Quelle objection fait-on à l'idée que la persistance (*baqāʾ*) est un attribut ajouté à la chose ?",
      options: [
        o("Cet attribut devrait lui-même persister, et l'on irait à l'infini", "D'où la thèse que la persistance est l'existence même continuée.", true),
        o("Les choses ne persistent jamais", "Les atomes persistent, selon la plupart."),
        o("Dieu ne peut pas créer d'attributs", "Les théologiens ne le soutiennent pas."),
        o("La persistance est un contraire de l'existence", "Ce n'est pas l'objection."),
      ] },
    { id: "e15", niveau: 2, notions: ["iada"], type: "vraifaux", affirmation: "Pour beaucoup de muʿtazilites, le non-existant est une « chose » (une essence établie), ce qui rend le retour de la même chose facile à concevoir.", juste: true,
      pourquoi: "La même essence établie reçoit à nouveau l'existence ; les ashʿarites, pour qui le non-existant n'est rien, doivent expliquer autrement le retour." },
    { id: "e16", niveau: 2, notions: ["sadra"], type: "qcm", question: "Par quelle image Mullā Ṣadrā fait-il comprendre l'unité d'un être en mouvement substantiel ?",
      options: [
        o("Une ligne, qui reste une seule ligne bien qu'elle ait d'innombrables points", "C'est l'unité de continuité.", true),
        o("Une flamme qui s'éteint", "L'image ne montre pas l'unité dans le devenir."),
        o("Un tas de sable", "Un tas n'a pas l'unité d'un continu."),
        o("Une statue d'argile", "Ce n'est pas son image."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["semblables"], type: "qcm", question: "Pourquoi, selon de nombreux mutakallimūn, deux noirceurs ne peuvent-elles pas se trouver dans le même atome au même moment ?",
      options: [
        o("Parce qu'elles ne se distingueraient par rien (ni essence, ni sujet, ni temps), et que sans distinction il n'y a pas deux choses", "C'est le principe : sans distinction, pas d'altérité.", true),
        o("Parce que le noir et le noir sont contraires", "Ils sont semblables, non contraires."),
        o("Parce que les atomes n'ont pas de couleur", "Les atomes portent des accidents, dont la couleur."),
        o("Parce que Dieu ne crée qu'une couleur à la fois dans le monde", "Ce n'est pas l'argument."),
      ] },
    { id: "e18", niveau: 3, notions: ["semblables", "vocabulaire"], type: "qcm", question: "La thèse que deux semblables doivent se distinguer au moins par le sujet, le lieu ou le temps se rapproche de :",
      options: [
        o("La position de Kant contre Leibniz : la différence de lieu suffit à faire deux choses", "Elle n'exige pas une différence de qualités, seulement de sujet ou de lieu.", true),
        o("L'identité des indiscernables de Leibniz dans sa version forte", "La version forte exige une différence de qualités intrinsèques."),
        o("L'identité relative de Geach", "Elle n'a pas de rapport direct."),
        o("Le principe de raison suffisante", "Ce n'est pas l'argument employé."),
      ] },
    { id: "e19", niveau: 3, notions: ["renouvellement"], type: "qcm", question: "Comment la lecture la plus répandue chez les exégètes comprend-elle la « création nouvelle » de Coran 50:15 ?",
      options: [
        o("Comme la résurrection", "Ibn ʿArabī y lit aussi la recréation incessante du monde, mais c'est un usage doctrinal.", true),
        o("Comme la recréation des accidents à chaque instant", "C'est une lecture doctrinale, non la plus répandue."),
        o("Comme la création des anges", "Ce n'est pas le sens retenu."),
        o("Comme la création de la Terre", "Le verset oppose la première création et une création nouvelle."),
      ] },
    { id: "e20", niveau: 3, notions: ["baqa"], type: "qcm", question: "Selon certains muʿtazilites, comment Dieu anéantit-il les substances ?",
      options: [
        o("En créant un accident d'anéantissement (*fanāʾ*), qui n'est dans aucun sujet", "C'est leur réponse à la question de l'anéantissement de ce qui persiste.", true),
        o("En cessant de créer la persistance en elles", "C'est une réponse ashʿarite."),
        o("En les déplaçant hors du monde", "Ce n'est pas la thèse."),
        o("En les rendant semblables à d'autres", "Ce n'est pas l'anéantissement."),
      ] },
    { id: "e21", niveau: 3, notions: ["iada"], type: "qcm", question: "Quel est l'« argument du semblable » d'Avicenne contre le retour du non-existant ?",
      options: [
        o("Si Dieu peut faire revenir la chose, il peut aussi créer au même moment un semblable ; rien ne distinguerait alors l'une de l'autre, donc rien ne ferait de l'une la chose d'origine", "Le retour « de la chose elle-même » ne désignerait rien.", true),
        o("Le moment fait partie de ce qui individue une chose", "C'est l'argument du temps."),
        o("Rien ne demeure entre l'anéantissement et le retour", "C'est l'argument de la rupture."),
        o("Dieu n'a pas le pouvoir de créer", "Avicenne ne le soutient pas."),
      ] },
    { id: "e22", niveau: 3, notions: ["iada"], type: "qcm", question: "Comment les théologiens répondent-ils à l'argument du semblable ?",
      options: [
        o("Ne pas pouvoir distinguer, pour nous, la chose revenue et la nouvelle ne montre pas qu'il n'y ait aucune différence : Dieu sait ce qu'il fait revenir", "C'est la distinction entre la question épistémique et la question ontologique.", true),
        o("En niant que Dieu puisse créer un semblable", "Ils ne limitent pas ainsi la puissance divine."),
        o("En admettant que la chose revenue n'est qu'un semblable", "Ce serait accepter la conclusion d'Avicenne."),
        o("En niant la résurrection", "Ils la défendent."),
      ] },
    { id: "e23", niveau: 3, notions: ["iada"], type: "qcm", question: "Que répond-on à l'argument du temps d'Avicenne ?",
      options: [
        o("Le moment n'individue pas une chose : sinon aucune chose ne persisterait d'un instant à l'autre", "Persister, c'est être la même chose à des moments différents.", true),
        o("Le temps n'existe pas", "La réponse ne nie pas le temps."),
        o("La chose revient à son moment d'origine", "Ce serait accepter l'absurdité que l'argument dénonce."),
        o("Dieu crée un nouveau temps pour elle", "Ce n'est pas la réponse classique."),
      ] },
    { id: "e24", niveau: 3, notions: ["ame"], type: "qcm", question: "Qu'est-ce qui distingue, selon Avicenne, les âmes séparées les unes des autres ?",
      options: [
        o("L'individualité qu'elles ont acquise par leur union à tel corps : dispositions, connaissances, conscience de soi", "Elle demeure après la disparition du corps.", true),
        o("Leur lieu", "Sans matière, elles ne se distinguent pas par le lieu."),
        o("Leur quiddité", "Elles ont la même quiddité, l'âme humaine."),
        o("Rien : elles se confondent", "Avicenne refuse cette conclusion."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["ni-lui"], type: "formaliser", phrase: "L'attribut n'est pas identique à l'essence.", dictionnaire: { a: "l'attribut", e: "l'essence" }, attendue: "a ≠ e",
      explication: "C'est la première moitié de la formule ashʿarite. La seconde (« il n'est pas autre qu'elle ») ne se formalise pas par une négation d'identité : « autre » y signifie « séparable », une notion modale." },
    { id: "e26", niveau: 4, notions: ["ni-lui"], type: "qcm", question: "Pourquoi la querelle sur « ni Lui ni autre que Lui » n'est-elle pas purement verbale ?",
      options: [
        o("Parce que la question de fond est de savoir s'il existe des réalités distinctes et inséparables, et si les attributs divins en sont", "Les muʿtazilites le nient, les ashʿarites l'affirment.", true),
        o("Parce que les deux écoles parlent des langues différentes", "Elles parlent la même langue, avec des définitions techniques différentes."),
        o("Parce que les ashʿarites nient le tiers exclu", "Ils ne le nient pas."),
        o("Parce que les muʿtazilites nient l'existence de Dieu", "Ils ne la nient pas."),
      ] },
    { id: "e27", niveau: 4, notions: ["baqa", "iada"], type: "qcm", question: "Quelle différence y a-t-il entre un atome qui persiste et un atome anéanti puis remplacé par un semblable ?",
      options: [
        o("Une différence réelle (l'un est le même, l'autre non), même si aucune observation ne la révèle", "C'est cette différence qui devient décisive dans le débat sur le retour du non-existant.", true),
        o("Aucune", "Les théologiens tiennent la différence pour réelle."),
        o("Le premier est plus lourd", "Rien ne le distingue aux sens."),
        o("Le second est d'une autre espèce", "Il est semblable."),
      ] },
    { id: "e28", niveau: 4, notions: ["iada"], type: "qcm", question: "Pourquoi la question du retour du non-existant est-elle importante pour la croyance en la résurrection ?",
      options: [
        o("Parce que si le ressuscité n'était qu'un semblable du défunt, il ne serait pas celui qui est récompensé ou puni pour ses actes", "La rétribution suppose l'identité numérique.", true),
        o("Parce que les morts ne sont pas anéantis", "C'est précisément l'une des options, non la raison de l'importance."),
        o("Parce que la résurrection est une nouvelle création sans rapport avec la vie", "Elle doit concerner la même personne."),
        o("Parce que les falāsifa niaient la création", "La question porte sur l'identité du ressuscité."),
      ] },
    { id: "e29", niveau: 4, notions: ["sadra", "ame"], type: "qcm", question: "Que veut dire la formule de Mullā Ṣadrā : l'âme est « corporelle par sa venue à l'être, spirituelle par sa permanence » ?",
      options: [
        o("L'âme naît comme une forme du corps et, par son devenir, se perfectionne jusqu'à pouvoir subsister sans lui", "C'est l'application du mouvement substantiel à l'âme.", true),
        o("L'âme est un corps", "Elle naît liée au corps, mais devient spirituelle."),
        o("L'âme existe avant le corps", "Elle naît avec lui, selon cette formule."),
        o("L'âme périt avec le corps", "Elle subsiste."),
      ] },
    { id: "e30", niveau: 4, notions: ["sadra"], type: "qcm", question: "Comment Mullā Ṣadrā soutient-il que le corps de la résurrection est le même corps ?",
      options: [
        o("Une chose est ce qu'elle est par sa forme, non par sa matière ; la forme du corps humain est l'âme, qui demeure", "La matière peut changer sans que le corps cesse d'être le même.", true),
        o("En affirmant que les mêmes atomes sont rassemblés", "C'est une autre réponse, de type atomiste."),
        o("En niant la résurrection corporelle", "Il l'affirme."),
        o("En niant que le corps change pendant la vie", "Il admet le changement."),
      ] },
    { id: "e31", niveau: 4, notions: ["alterite"], type: "vraifaux", affirmation: "Pour la plupart des muʿtazilites, deux réalités distinctes mais inséparables sont « autres » l'une que l'autre.", juste: true,
      pourquoi: "Pour eux, il suffit d'être deux pour être autres : la séparabilité n'entre pas dans la définition. C'est pourquoi la formule ashʿarite leur paraît incohérente." },
    { id: "e32", niveau: 4, notions: ["renouvellement", "apport"], type: "qcm", question: "Quelle thèse théologique la recréation continue des accidents permet-elle d'affirmer avec force ?",
      options: [
        o("La dépendance du monde envers Dieu à chaque instant, non seulement pour son commencement", "Le monde ne subsiste pas par lui-même un seul instant.", true),
        o("L'éternité du monde", "Elle sert au contraire une théologie de la création."),
        o("L'indépendance des causes naturelles", "Elle la conteste."),
        o("L'inutilité de la prière", "Ce n'est en rien une conséquence."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["semblables"], type: "validite", premisses: ["Sa", "Sb", "a ≠ b"], conclusion: "∃x∃y(Sx ∧ Sy ∧ x ≠ y)",
      explication: "Valide : deux semblables (S : « est une noirceur ») sont deux, donc il y a au moins deux noirceurs. Les semblables relèvent de l'identité qualitative, avec une différence numérique." },
    { id: "e34", niveau: 5, notions: ["ni-lui"], type: "validite", premisses: ["a ≠ e"], conclusion: "¬(a = e)",
      explication: "Valide : « non identique » est la négation de l'identité. La formule ashʿarite accepte cette prémisse ; ce qu'elle nie (« autre », au sens de « séparable »), c'est une notion modale qui ne se ramène pas à $≠$." },
    { id: "e35", niveau: 5, notions: ["iada"], type: "qcm", question: "L'argument du semblable repose sur un principe déjà rencontré. Lequel ?",
      options: [
        o("Sans distinction, pas d'altérité : ce qui ne se distingue par rien n'est pas deux", "C'est un principe d'Avicenne et de Rāzī, cousin de l'identité des indiscernables.", true),
        o("La transitivité de l'identité", "Elle n'est pas la prémisse décisive."),
        o("La définition ashʿarite de l'altérité", "Avicenne n'y recourt pas."),
        o("Le mouvement substantiel", "C'est une doctrine postérieure."),
      ] },
    { id: "e36", niveau: 5, notions: ["iada", "baqa"], type: "qcm", question: "Les ashʿarites, pour qui le non-existant n'est rien, sur quoi fondent-ils l'identité d'une chose que Dieu fait revenir ?",
      options: [
        o("Sur la connaissance et la volonté divines, qui visent cette chose-ci et non une autre", "L'identité n'exige pas, selon eux, un porteur continu dans le non-être.", true),
        o("Sur une essence établie dans le non-être", "C'est la réponse muʿtazilite."),
        o("Sur la persistance des accidents", "Les accidents ne persistent pas."),
        o("Sur le lieu où la chose réapparaît", "Le lieu n'est pas le fondement invoqué."),
      ] },
    { id: "e37", niveau: 5, notions: ["iada", "ame"], type: "qcm", question: "Pourquoi al-Ghazālī peut-il défendre la résurrection sans trancher le débat sur le retour du non-existant ?",
      options: [
        o("Parce que si l'âme ne périt pas à la mort, elle porte l'identité, et il suffit que Dieu la rende à un corps", "La résurrection n'exige pas alors qu'une chose entièrement anéantie revienne.", true),
        o("Parce qu'il nie la résurrection", "Il la défend contre les falāsifa."),
        o("Parce qu'il accepte les arguments d'Avicenne", "Il n'a pas besoin de les accepter ni de les réfuter pour cette voie."),
        o("Parce qu'il soutient que le corps est éternel", "Ce n'est pas sa thèse."),
      ] },
    { id: "e38", niveau: 5, notions: ["sadra", "renouvellement"], type: "qcm", question: "Qu'est-ce qui oppose Mullā Ṣadrā à l'atomisme du kalām sur la persistance ?",
      options: [
        o("Pour lui, ce qui fait l'identité d'un être qui change est l'unité continue de son devenir et sa forme ; pour le kalām, ce sont les atomes qui persistent", "Deux réponses au problème du changement.", true),
        o("Il nie le changement", "Il le met au contraire jusque dans la substance."),
        o("Il soutient que les accidents durent toujours", "Ce n'est pas le point d'opposition principal."),
        o("Il nie l'existence de Dieu", "Il est un philosophe musulman."),
      ] },
    { id: "e39", niveau: 5, notions: ["vocabulaire", "iada"], type: "qcm", question: "Dans l'expression *iʿādat al-maʿdūm bi-ʿaynihi*, quel mot dit que c'est la chose numériquement la même qui revient ?",
      options: [
        o("*Bi-ʿaynihi*, « lui-même »", "*ʿAyn* désigne la chose même, par opposition au semblable (*mithl*).", true),
        o("*Iʿāda*, « retour »", "Le mot dit le retour, non l'identité."),
        o("*Maʿdūm*, « non-existant »", "Il dit ce qui a cessé d'exister."),
        o("Aucun : l'expression est ambiguë", "*Bi-ʿaynihi* lève l'ambiguïté."),
      ] },
    { id: "e40", niveau: 5, notions: ["apport", "alterite"], type: "qcm", question: "Comment la définition ashʿarite de l'altérité sert-elle la doctrine de l'unicité divine ?",
      options: [
        o("Elle permet d'affirmer des attributs divins réels sans faire de Dieu un composé ni poser d'autres êtres éternels séparés à côté de lui", "Les attributs sont distincts mais inséparables de l'essence.", true),
        o("Elle permet de nier les attributs", "Elle sert au contraire à les affirmer."),
        o("Elle fait des attributs d'autres dieux", "C'est l'objection muʿtazilite qu'elle veut écarter."),
        o("Elle n'a aucun rapport avec l'unicité", "Elle est au cœur de la question des attributs."),
      ] },
  ],
};
