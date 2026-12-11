import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const raziTheorieAction: Chapitre = {
  id: "razi-theorie-action",
  titre: "La théorie de l'action humaine de Rāzī",
  resume:
    "Du kasb du jeune Rāzī, ashʿarite de stricte observance (atomes, accidents, pouvoir simultané à l'acte), à la théorie tardive : le pouvoir joint au motif forme une cause complète qui nécessite l'acte, la volonté décisive naît d'une représentation finale, le libre choix indéterministe est réfuté par un dilemme et par la régression des volontés, l'homme est « contraint sous l'apparence d'un agent volontaire ». Puis la volonté divine niée dans les Maṭālib, la prédestination par le motif et par la science, la création des actes et l'abandon du kasb, la méthode de la croyance en bloc (ijmāl), le déterminisme psychologique du caractère, et les lectures qu'on en a faites.",
  notions: [
    { id: "atomes", nom: "Atomisme du kalām : le pouvoir comme accident éphémère créé par Dieu dans les organes" },
    { id: "simultaneite", nom: "Pouvoir et acte : précédence (muʿtazilites) ou simultanéité (ashʿarites)" },
    { id: "kasb-jeune", nom: "Le kasb du jeune Rāzī, le lien (taʿalluq) du pouvoir à l'acte, et son abandon" },
    { id: "quatre-theories", nom: "Les quatre théories de l'action humaine selon le Rāzī tardif" },
    { id: "cause-complete", nom: "Pouvoir plus motif : la cause complète qui nécessite l'acte" },
    { id: "potentialite", nom: "Aptitude, pouvoir actif et potentialité : relecture des formules ashʿarites, réponse à Ibn Sīnā" },
    { id: "volonte-decisive", nom: "Volonté décisive, cause finale et revirement de Rāzī sur le motif" },
    { id: "dilemme", nom: "Le dilemme contre le libre choix muʿtazilite et l'objection de l'hésitation" },
    { id: "regression", nom: "La régression des volontés et l'origine des motifs" },
    { id: "causes-naturelles", nom: "Agent volontaire et cause naturelle : continuité, conscience, sens d'ikhtiyār" },
    { id: "observable", nom: "L'analogie du monde observable à l'inobservable : l'objection du monde éternel et les deux réponses" },
    { id: "volonte-divine", nom: "La volonté divine niée dans les Maṭālib ; la critique d'Ibn Taymiyya ; l'incohérence reprochée à Abū l-Ḥusayn" },
    { id: "predestination", nom: "Deux preuves de la prédestination, formules de contrainte, jabriyya et déterminisme" },
    { id: "connaissance", nom: "Le déterminisme étendu à la connaissance et le « mystère » du Tafsīr" },
    { id: "creation-actes", nom: "Création des actes : positions sur le kasb, harmonisation de Rāzī, question ouverte" },
    { id: "ijmal", nom: "La méthode scripturaire : croire en bloc (ijmāl), l'argument de la grandeur, lectures de Rāzī" },
    { id: "psychologique", nom: "Déterminisme psychologique du caractère : nature complète, saʿīd et shaqī" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "pouvoir-acquisition",
      titre: "Pouvoir et acquisition chez le jeune Rāzī",
      blocs: [
        {
          b: "p",
          t: "Rāzī n'a pas eu une théorie de l'action, mais deux. La première est celle d'un ashʿarite de stricte observance, qui défend la doctrine de l'acquisition (*kasb*) ; la seconde, celle de ses œuvres tardives, renverse presque chacune de ses pièces. Le chapitre suit ce parcours, d'après l'étude d'Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Leyde, Brill, 2006). Il se borne à ce qui est propre à Rāzī : la vie, les œuvres et leurs phases, le motif, le calcul des motifs et leurs conséquences éthiques sont dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » (Morale et métaéthique) ; les trois grandes positions sur la contrainte et le choix, dans « Contrainte et choix : positions et débats ottomans » ; la volonté comme faculté de l'âme, dans « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit).",
        },
        { b: "h", t: "La physique du kalām : atomes et accidents" },
        {
          b: "def",
          titre: "atome (*jawhar*) et accident (*ʿaraḍ*)",
          t: [
            "Dans la physique du kalām, tout ce qui est créé est un **atome** (*jawhar*, ce qui subsiste par soi) ou un **accident** (*ʿaraḍ*, ce qui existe dans un atome). Les corps sont des assemblages d'atomes ; les couleurs, le mouvement, la vie, la science sont des accidents.",
            "Les ashʿarites ajoutent que le temps est discret et qu'un accident ne dure que **un instant**, la plus petite unité de temps : il n'y a de durée apparente que parce que Dieu recrée l'accident à chaque instant.",
          ],
        },
        {
          b: "p",
          t: "L'accident, l'atome et le temps atomique sont étudiés dans « Substance, accident, matière et forme » (Métaphysique) et dans « Création du monde : ḥudūth et qidam » ; on n'en retient ici que l'application au pouvoir de l'homme. Dans l'ashʿarisme ancien de Rāzī, le **pouvoir** (*qudra*, aussi *istiṭāʿa*) est un accident, qui subsiste dans les atomes du corps de l'agent. Comme tout accident, il dure un instant. Et c'est Dieu qui crée directement, au même moment, le pouvoir et l'acte dans les organes de l'homme.",
        },
        {
          b: "ex",
          titre: "Lever le bras",
          t: "Je lève le bras. Pour le jeune Rāzī, un seul agent opère : Dieu crée, dans les atomes de mon bras, un mouvement, et au même instant un accident de pouvoir lié à ce mouvement. À l'instant suivant, tout est recréé, ou rien. Mon pouvoir n'a pas produit le mouvement : il l'accompagne.",
        },
        {
          b: "p",
          t: "Al-Ījī reprend ces thèses sur le pouvoir (accident, éphémère, un seul objet) : voir « Âme et volonté dans la tradition islamique », section « Pouvoir et incapacité ». Ce qui est propre à Rāzī, ce sont ses arguments et le destin qu'il leur réserve.",
        },
        { b: "h", t: "Le pouvoir précède-t-il l'acte ?" },
        {
          b: "p",
          t: "Imagine un atome immobile à l'instant *t₁*, mobile à *t₂*, instant qui suit immédiatement *t₁*. Le pouvoir qui le déplace existe-t-il à *t₁* ou à *t₂* ? La question paraît technique ; elle décide de tout, car si le pouvoir précède l'acte, c'est de lui que l'acte semble venir, et si le pouvoir coïncide avec l'acte, il n'en est que le compagnon.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les muʿtazilites (presque tous)", t: "Le pouvoir existe à *t₁* : l'effet suit sa cause immédiatement, à l'instant d'après. L'homme produit donc ses actes. La précédence est la condition de la production." },
            { titre: "Les ashʿarites (dont le jeune Rāzī)", t: "Pouvoir et acte sont simultanés (*al-istiṭāʿa maʿa l-fiʿl*). Si le pouvoir n'existait qu'à *t₁* et n'existait plus à *t₂*, il n'y aurait plus de cause au moment de l'effet, ce qui est inconcevable." },
          ],
        },
        {
          b: "p",
          t: "Voici l'argument ashʿarite, dans la forme que lui donne Rāzī. Les lettres désignent des énoncés.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → ¬q", "r → q", "r"],
          conclusion: "¬p",
          legende: "$p$ : « le pouvoir précède l'acte (il existe à *t₁*) » ; $q$ : « le pouvoir existe encore à l'instant de l'acte » ; $r$ : « l'acte a lieu ». Première prémisse : le pouvoir est un accident, il ne dure qu'un instant ; s'il existe avant l'acte, il n'existe plus à l'instant de l'acte. Deuxième : un effet n'existe que si sa cause existe à l'instant où il existe. Troisième : l'acte a lieu. Conclusion : le pouvoir ne précède pas l'acte.",
        },
        {
          b: "p",
          t: "Le *Muḥaṣṣal* ajoute un renfort, sur l'objet du pouvoir (*maqdūr*). Si le pouvoir précédait l'acte, il existerait pendant que l'acte n'existe pas encore ; or ce sur quoi il porterait alors serait une inexistence qui se prolonge, et une inexistence qui se prolonge ne peut pas être objet de pouvoir. L'argument vaut ce que vaut sa deuxième prémisse : l'idée qu'une cause doit exister à l'instant de son effet, que le muʿtazilite refuse puisque pour lui un effet peut suivre sa cause d'un instant.",
        },
        { b: "h", t: "Un pouvoir pour un seul acte ?" },
        {
          b: "p",
          t: "Les ashʿarites tirent une autre conséquence de l'éphémérité de l'accident. Dans les ouvrages de la jeunesse, un pouvoir particulier ne se rapporte qu'à **un seul** objet de pouvoir (*maqdūr*) : le pouvoir de mouvoir mon bras n'existe que dans mon bras, au moment du mouvement, et ne concerne que ce mouvement, non son omission ni un autre acte. Les muʿtazilites tiennent au contraire que le pouvoir se rapporte aux **opposés** ; la plupart ajoutent qu'il se rapporte, en des temps successifs, à une infinité d'objets.",
        },
        {
          b: "p",
          t: "Leur objection est célèbre : une telle conception ne laisse aucune place au libre choix. Elle se reconstruit en trois pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Choisir, c'est pouvoir faire A et pouvoir ne pas faire A.",
            "Si le pouvoir ne se rapporte qu'à un seul objet, l'agent a le pouvoir de A, ou celui de ne pas faire A, jamais les deux.",
            "Donc l'agent ne choisit pas : ce qu'il fera est fixé par le pouvoir qu'il a reçu.",
          ],
        },
        {
          b: "p",
          t: "Cette objection pèsera sur toute l'évolution de Rāzī : sa théorie tardive la fait sienne en partie, mais en la déplaçant (section « Pouvoir et motif : la cause complète »).",
        },
        { b: "h", t: "L'intention ne prouve pas la causalité" },
        {
          b: "p",
          t: "Pour établir que l'homme est cause de ses actes, les muʿtazilites avancent une preuve par l'**intention** (*qaṣd*) et le **motif** (*dāʿī*) : l'acte suit l'intention et le motif de l'agent, donc l'agent le cause. Le jeune Rāzī la rejette, à la suite d'al-Shahrastānī (*Nihāyat al-iqdām*, m. 1153), avec deux réfutations.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Beaucoup d'actes ont lieu contre l'intention ou sans elle : celui du dormeur, celui de l'inconscient. Donc l'acte ne suit pas toujours l'intention, et l'inférence ne tient pas.",
            "Si Dieu crée les actes humains, l'argument impliquerait que Dieu soit contraint de créer l'acte selon le motif de l'homme, ce qui est absurde.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement muʿtazilite part d'une succession (l'acte vient après le motif) pour conclure à une causalité ; c'est la faiblesse que Rāzī vise. Il est piquant de noter que la première réfutation, celle du dormeur, sera plus tard retournée : le Rāzī de la maturité soutient que le dormeur agit parce qu'il a des imaginations qui le motivent (voir « Âme et volonté dans la tradition islamique », section « Volonté et motif »). Le motif, rejeté ici, deviendra le pivot de sa théorie.",
        },
        { b: "h", t: "Le kasb du jeune Rāzī" },
        {
          b: "def",
          titre: "lien (*taʿalluq*) et acquisition (*kasb*)",
          t: [
            "Le **lien** (*taʿalluq*) est le rapport qui rattache un attribut à son objet : le pouvoir est « lié » à l'acte qu'il concerne, sans le produire.",
            "L'**acquisition** (*kasb*, *iktisāb*) est, chez le jeune Rāzī, le nom du rapport par lequel l'homme est dit s'approprier l'acte qui se produit dans ses membres en vertu du pouvoir qui s'y lie. Les variantes de la doctrine sont comparées plus loin (section « Création des actes »).",
          ],
        },
        {
          b: "p",
          t: "Voici comment il en présente la nécessité. Les deux premières prémisses nient à l'homme toute efficacité ; la troisième affirme malgré tout sa responsabilité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Seul le pouvoir pré-éternel de Dieu fait exister les substances et les accidents.",
            "Le pouvoir humain, temporel (*ḥādith*), n'a aucun effet.",
            "L'homme est pourtant tenu pour responsable de ses actes.",
            "On dit donc qu'il « acquiert » l'acte qui se produit dans ses membres en vertu du pouvoir qui s'y lie.",
          ],
        },
        {
          b: "rem",
          titre: "Une conclusion qui n'en est pas une",
          t: "La quatrième ligne ne se déduit pas des trois premières : elle les accorde par un mot. C'est moins une conclusion qu'un programme, celui de donner un contenu à ce mot. L'objection récurrente, venue des muʿtazilites et d'autres, est précisément que le terme n'a pas de référent réel : si le pouvoir n'a aucun effet, qu'ajoute l'acquisition à la contrainte pure ? Rāzī finira par l'accepter, comme on le verra.",
        },
        {
          b: "retenir",
          t: [
            "Jeune Rāzī : le pouvoir est un accident éphémère, créé par Dieu avec l'acte dans les organes ; il est simultané à l'acte et ne se rapporte qu'à un seul objet.",
            "Argument de la simultanéité : un accident ne dure pas ; s'il précédait l'acte, il ne serait plus là quand l'acte a lieu, alors qu'une cause doit exister avec son effet.",
            "La preuve muʿtazilite par l'intention conclut d'une succession à une causalité ; Rāzī la refuse (dormeur, Dieu créateur).",
            "Le *kasb* nomme l'accord de trois thèses : seul Dieu crée, le pouvoir humain n'a aucun effet, l'homme est responsable.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "quatre-theories",
      titre: "Deux questions et quatre théories",
      blocs: [
        {
          b: "p",
          t: "La théorie tardive de Rāzī se déploie dans les *Arbaʿīn*, les *Maʿālim*, le *Tafsīr*, surtout dans le livre III des *Maṭālib al-ʿāliya* et dans le traité *Kitāb al-Jabr wa-l-qadar*. Avant de l'exposer, il faut séparer deux problèmes que le kalām ancien mêlait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le problème cosmologique", t: "D'où vient l'acte humain ? Du pouvoir de l'homme ou du pouvoir de Dieu ? C'est la question de la « création des actes » (*khalq al-afʿāl*), celle du kalām classique." },
            { titre: "Le problème psychologique", t: "Comment l'homme choisit-il, et qu'est-ce qui le motive ? L'agent est-il contraint (*mujbar*) ou libre de choisir (*mukhtār*) ? C'est ce problème, plus que l'autre, qui intéresse l'éthique." },
          ],
        },
        { b: "h", t: "Les quatre théories" },
        {
          b: "p",
          t: "Le Rāzī tardif range les opinions sur l'action humaine en quatre familles. Le classement se lit à deux questions : le pouvoir de l'homme a-t-il un effet ? et, quand le pouvoir et le motif sont réunis, l'acte est-il nécessaire ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Dieu seul est effecteur (*muʾaththir*)", t: "Al-Ashʿarī et la plupart des ashʿarites, dont al-Bāqillānī et Ibn Fūrak (m. 1015). Le pouvoir de l'homme n'a aucun effet. Nuance pour al-Bāqillānī : l'acte est créé par Dieu, mais la qualité d'obéissance ou de désobéissance dépend du pouvoir de l'agent." },
            { titre: "2. Pouvoir divin et pouvoir humain combinés", t: "Abū Isḥāq al-Isfarāʾinī : le pouvoir humain ne produit pas l'acte à lui seul, mais il « assiste » (*muʿīn*) le pouvoir divin. L'effet a deux sources, dont une seule suffit, l'autre l'aide." },
            { titre: "3. L'acte naît nécessairement du pouvoir et du motif réunis", t: "La majorité des falāsifa, Abū l-Ḥusayn al-Baṣrī et, selon le *Tafsīr*, al-Juwaynī (dans la *ʿAqīda niẓāmiyya*). La combinaison est-elle une cause suffisante, ou seulement une condition ? Pour les falāsifa, une condition : elle produit une préparation (*istiʿdād*) qui permet à l'Intellect agent de faire émerger l'acte. Autre version : Dieu, agent volontaire, crée directement le pouvoir, le motif et l'acte. Rāzī retient cette dernière version, tout en cherchant une synthèse." },
            { titre: "4. Autonomie et choix", t: "La plupart des muʿtazilites : l'homme est autonome (*istiqlāl*) et choisit (*ikhtiyār*), ce que l'on sait par réflexion ou par inférence. Selon Abū l-Ḥusayn et Ibn al-Malāḥimī (m. 1141), on le sait même immédiatement (*ḍarūrī*) : nous savons que nous produisons nos actes." },
          ],
        },
        {
          b: "p",
          t: "Pour la préparation et le Donneur de formes, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « La préparation et le Donneur de formes ». L'accord de Rāzī avec les falāsifa est partiel : il garde leur nécessité et refuse leur intermédiaire.",
        },
        {
          b: "piege",
          titre: "Abū l-Ḥusayn dans deux camps",
          t: "Abū l-Ḥusayn figure dans la troisième famille (« l'acte dépend du motif ») et dans la quatrième (nous savons immédiatement que nous produisons nos actes). C'est exactement le reproche de Rāzī : si l'acte dépend du motif au sens fort, cela équivaut à un déterminisme extrême (*ghuluww fī l-jabr*), non à un qadarisme ; Abū l-Ḥusayn ne peut donc tenir les deux. Rāzī lit ici son adversaire avec une rigueur que celui-ci aurait peut-être refusée : la prudence que l'on doit à ce récit polémique est discutée dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », section « Le calcul des motifs ».",
        },
        {
          b: "retenir",
          t: [
            "Deux problèmes : la source de l'acte (cosmologique) et le mécanisme du choix (psychologique).",
            "Quatre théories : Dieu seul effecteur ; pouvoir humain qui assiste ; acte nécessaire de pouvoir plus motif ; autonomie et choix.",
            "La théorie tardive de Rāzī appartient à la troisième, dans sa version où Dieu crée pouvoir, motif et acte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "pouvoir-motif",
      titre: "Pouvoir et motif : la cause complète",
      blocs: [
        { b: "h", t: "La thèse centrale" },
        {
          b: "p",
          t: "Dans sa théorie tardive, l'acte est produit quand le pouvoir de l'homme et un motif se combinent, et cette combinaison agit comme une cause naturelle : elle nécessite son effet. On peut en donner cette suite de pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le pouvoir seul est une potentialité passive : il rend l'acte possible sans le produire.",
            "Le motif est le facteur déclencheur.",
            "Le pouvoir et le motif réunis forment la **cause complète** (*muʾaththir tāmm*).",
            "L'effet suit donc nécessairement, au même instant.",
          ],
        },
        {
          b: "p",
          t: "Pour la notion de cause totale, de condition et d'empêchement, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « Cause totale, condition, empêchement » ; pour le motif et ses degrés, « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action ». On voit ici l'effet de cette importation : la psychologie de la décision est traitée comme une causalité de nature, avec ses conditions réunies et son effet infaillible.",
        },
        {
          b: "piege",
          titre: "Nécessiter l'acte, ce n'est pas le faire sans le pouvoir",
          t: "Rāzī ne dit pas que le motif suffit : une idée de bénéfice ne meut personne qui n'a pas la force de bouger. La théorie est une conjonction : $(p ∧ q) → r$ avec $p$ le pouvoir, $q$ le motif prépondérant et $r$ l'acte. Conclure de $p$ seul à $r$ est une erreur de forme, que l'exercice de ce chapitre te fait chercher.",
        },
        { b: "h", t: "Deux sens du mot « pouvoir »" },
        {
          b: "p",
          t: "Le pouvoir a changé de nature en passant du jeune au Rāzī tardif. Le premier y voyait un accident éphémère ; le second le définit, dans les *Maʿālim*, comme **l'aptitude des organes et l'équilibre des humeurs** (la définition est discutée dans « Âme et volonté dans la tradition islamique », section « Pouvoir et incapacité »). Cette aptitude peut durer avant, pendant et après l'acte. Elle n'est cause qu'en se combinant avec un motif.",
        },
        {
          b: "def",
          titre: "aptitude et pouvoir actif",
          t: [
            "L'**aptitude** (au sens du pouvoir comme santé des organes) est ce par quoi l'agent peut faire ou ne pas faire : elle est la même quel que soit l'acte qu'il fera, et on la connaît immédiatement.",
            "Le **pouvoir actif** est l'aptitude jointe au motif décisif : il ne vaut que pour l'acte que le motif désigne, et c'est lui seul qui produit.",
          ],
        },
        {
          b: "p",
          t: "Cette distinction permet à Rāzī de lire autrement deux formules ashʿarites célèbres. Il ne les rejette pas : il en change le contenu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Le pouvoir ne se rapporte qu'à un acte »", t: "Faux si « pouvoir » veut dire aptitude : elle se rapporte aussi bien à l'exécution qu'à l'omission, on le sait immédiatement. Vrai si « pouvoir » veut dire pouvoir actif : joint au motif décisif, il ne se rapporte plus qu'à un seul acte." },
            { titre: "« Le pouvoir est simultané à l'acte »", t: "Faux si « pouvoir » veut dire aptitude : elle précède l'acte. Vrai si « pouvoir » veut dire la combinaison de l'aptitude et du motif : elle coïncide avec l'acte, puisqu'elle en est la cause complète." },
          ],
        },
        {
          b: "p",
          t: "On en tire une lecture inattendue du vieux litige. Les muʿtazilites disent vrai de l'aptitude (elle précède l'acte, elle se rapporte aux opposés) ; les ashʿarites disent vrai du pouvoir actif ; chaque camp n'erre que par ce qu'il refuse à l'autre. Mais le prix est lourd : on garde les mots d'al-Ashʿarī et l'on change radicalement la doctrine, ce que souligne l'étude de Shihadeh.",
        },
        { b: "h", t: "Réponse à Ibn Sīnā : « celui qui est assis »" },
        {
          b: "p",
          t: "Ibn Sīnā (dans le *Shifāʾ*, *Ilāhiyyāt*, et ailleurs) critique ceux qui disent que le pouvoir est simultané à l'acte. Il faudrait en conclure que celui qui est assis est incapable de se lever tant qu'il ne se lève pas. Il attribue cette thèse à des anciens, dont les mégariques qu'Aristote réfute (*Métaphysique*, Θ, 3), et à ses contemporains ashʿarites ; Ibn Rushd reprend le reproche. Pour la querelle avec les mégariques, voir « Substance, accident, matière et forme ».",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "r", "q → ¬r"],
          conclusion: "¬p",
          legende: "L'objection d'Ibn Sīnā. $p$ : « le pouvoir est simultané à l'acte » ; $q$ : « l'homme assis, tant qu'il ne se lève pas, n'a pas le pouvoir de se lever » ; $r$ : « l'homme assis a le pouvoir de se lever » (ce que chacun tient pour évident). Si le pouvoir est simultané à l'acte, l'homme assis n'a pas le pouvoir de se lever ; or il l'a ; donc le pouvoir n'est pas simultané à l'acte.",
        },
        {
          b: "p",
          t: "La réponse de Rāzī est de distinguer. La **potentialité** (*quwwa*) est « le principe du changement », et elle coexiste avec le changement. Le pouvoir n'est qu'un des constituants de la potentialité, et celui-là précède l'acte. L'homme assis a l'aptitude, qui précède l'acte ; il n'a pas encore le pouvoir actif, qui ne naît qu'avec le motif et coïncide avec l'acte. L'argument d'Ibn Sīnā glisse de l'un à l'autre : « pouvoir » n'a pas le même sens dans ses deux prémisses (dans la deuxième il s'agit de l'aptitude, dans la première du pouvoir actif). Rāzī demande donc d'interpréter avec bienveillance les ashʿarites plutôt que de les moquer. Shihadeh remarque qu'il ne propose pas une simple interprétation, mais une autre théorie.",
        },
        {
          b: "retenir",
          t: [
            "Pouvoir et motif réunis forment une cause complète : l'effet suit nécessairement, au même instant. Le pouvoir seul est une potentialité passive.",
            "Le pouvoir tardif de Rāzī est l'aptitude des organes et l'équilibre des humeurs ; il peut durer avant, pendant et après l'acte.",
            "Deux sens de « pouvoir » : l'aptitude (précède, vaut pour les opposés) et le pouvoir actif (coïncide, vaut pour un seul acte). Les formules ashʿarites sont vraies du second.",
            "Contre Ibn Sīnā, Rāzī distingue la potentialité, principe du changement qui l'accompagne, du pouvoir, un de ses constituants, qui le précède.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "volonte-decisive",
      titre: "La volonté décisive et la cause finale",
      blocs: [
        {
          b: "p",
          t: "Dans la combinaison « pouvoir plus motif », qu'est-ce au juste qui fait la différence ? Rāzī répond : c'est la volonté, comprise non comme un décret de l'agent mais comme une **inclination décisive** (*mayl jāzim*, *irāda jāzima*) qui a nécessairement son effet. La définition du motif, de la dissuasion, de l'aversion et l'exemple de la visite à l'ami sont dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », section « Motif, but et dissuasion » ; on ne les reprend pas. Il reste à dire d'où vient cette inclination, et pourquoi elle passe pour la cause complète.",
        },
        { b: "h", t: "D'où naît l'inclination : la cause finale" },
        {
          b: "p",
          t: "Cette volonté provient d'une **cause finale** : l'intention, le but que l'agent se représente. Rāzī cite et approuve Ibn Sīnā : la cause finale est la cause efficiente de la causalité de la cause efficiente. L'agent ne devient cause de son acte que lorsque le but agit sur lui.",
        },
        {
          b: "ex",
          titre: "L'animal qui peut aller à droite ou à gauche",
          t: "Un animal est capable de se déplacer à droite comme à gauche. Tant que rien ne l'incline, il n'est agent qu'en puissance : il a le pouvoir, non l'acte. Dès qu'il se représente un bénéfice dans l'un des deux mouvements, cette représentation est la cause efficace qui le fait passer à l'acte. Ce n'est pas le bénéfice lui-même qui le meut (le but n'existe pas encore) mais la représentation qu'il s'en fait.",
        },
        {
          b: "p",
          t: "La chaîne est donc la suivante : un but est représenté ; cette représentation fait naître une inclination décisive ; l'inclination, jointe au pouvoir, produit l'acte. Les quatre causes d'Aristote sont présentées dans « Introduction à la métaphysique et son histoire » ; la finalité en général, dans « Finalité, ordre du monde et théodicée ». On retient que, pour Rāzī, la finalité n'est pas un supplément du mécanisme : elle en est le premier ressort.",
        },
        { b: "h", t: "Un revirement sur le motif" },
        {
          b: "histoire",
          titre: "Du rejet à la centralité",
          t: "C'est l'un des exemples les plus nets de l'évolution de Rāzī. Le jeune ashʿarite nie que le motif joue un rôle (voir la section « Pouvoir et acquisition chez le jeune Rāzī »). Le Rāzī tardif lui consacre une longue section des *Maṭālib*, livre III (3, 7-73). Shihadeh y voit l'influence des muʿtazilites de Bassora et de la falsafa : le motif est leur notion, retournée en arme contre le libre choix qu'ils en tiraient.",
        },
        {
          b: "p",
          t: "Ce retournement est cohérent : le motif, que les muʿtazilites tenaient pour ce qui éclaire le choix libre, devient chez Rāzī ce qui le rend nécessaire. Le même matériau conceptuel sert deux conclusions opposées, selon la prémisse qu'on y ajoute : « le motif rend l'acte seulement plus probable » ou « le motif suffit avec le pouvoir ».",
        },
        {
          b: "retenir",
          t: [
            "La volonté décisive est l'inclination qui naît de la représentation d'un but ; elle a nécessairement son effet.",
            "Avec Ibn Sīnā : la cause finale est la cause efficiente de la causalité de la cause efficiente. C'est la représentation du but, non le but, qui meut.",
            "Le jeune Rāzī rejetait le rôle du motif ; le Rāzī tardif en fait le pivot (*Maṭālib*, III, 7-73).",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "libre-choix",
      titre: "L'argument contre le libre choix",
      blocs: [
        {
          b: "p",
          t: "Le libre choix que Rāzī attaque est celui des muʿtazilites : l'agent, avec le même pouvoir et les mêmes motifs, peut faire ou ne pas faire, et c'est lui qui décide. La réfutation tient en un dilemme (*Maṭālib*, III, 28 ; *Jabr*, 13-14). Il porte sur une seule question : la combinaison du pouvoir et du motif nécessite-t-elle l'acte, oui ou non ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si oui, l'acte est nécessaire. Or la chaîne des motifs ne peut remonter à l'infini : elle aboutit à des motifs que Dieu crée. L'acte est donc déterminé : c'est le *jabr*.",
            "Si non, répétons la même situation, identique en tout, un très grand nombre de fois. Le choix suivrait tantôt un côté, tantôt l'autre, sans que rien ne les distingue : il se ferait donc par pur hasard et sans raison. Ce n'est pas la liberté, c'est une autre manière de nier que l'acte soit l'œuvre de l'agent.",
            "Dans les deux cas, le libre choix indéterministe n'existe pas.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬p → r", "q → ¬s", "r → ¬s"],
          conclusion: "¬s",
          legende: "Le dilemme de Rāzī. $p$ : « le pouvoir et le motif réunis nécessitent l'acte » ; $q$ : « l'acte est déterminé, par des motifs que Dieu crée (jabr) » ; $r$ : « l'acte se fait par pur hasard, sans raison » ; $s$ : « il existe un libre choix indéterministe, qui n'est ni nécessité ni hasard ». Les deux premières prémisses épuisent les cas ($p$ ou non-$p$) ; les deux dernières disent que ni le déterminisme ni le hasard ne sont ce libre choix.",
        },
        {
          b: "p",
          t: "L'argument est valide : si l'on accorde ses prémisses, la conclusion suit. Shihadeh y reconnaît un argument *ad hominem* contre les muʿtazilites. Le chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire » (section « Le même principe prouve Dieu et menace la liberté ») expose la version du *Mulakhkhaṣ*, où le dilemme porte sur une cause qui rendrait l'acte seulement « plus probable » (*awlā*) ; ici la seconde branche n'est plus l'indifférence mais le hasard. Le rapport entre hasard et liberté est discuté dans « Contrainte et choix : positions et débats ottomans », section « Le hasard n'est pas la liberté ».",
        },
        {
          b: "rem",
          titre: "Où un défenseur du libre choix résiste",
          t: "La seconde branche suppose que, hors de la nécessité, il ne reste que le hasard. Un libertarien réplique que l'agent peut être lui-même cause de son choix, sans que ce choix soit nécessité par ce qui précède ni arbitraire : c'est la thèse de la causalité de l'agent, défendue plus tard par Thomas Reid puis par Roderick Chisholm (« Human Freedom and the Self », 1964). Rāzī connaît l'idée sous une autre forme, celle d'un pouvoir qui se rapporte aux opposés, et la rejette. Le désaccord porte alors sur ce qu'il faut entendre par « cause » quand l'agent est une personne. Ces réponses sont modernes ; elles servent à situer l'argument, non à le trancher.",
        },
        { b: "h", t: "L'hésitation (*taraddud*) : l'objection muʿtazilite" },
        {
          b: "p",
          t: "Les muʿtazilites objectent que l'obligation (*taklīf*) n'a de sens que pour un agent qui hésite entre plusieurs motifs ; elle serait impossible pour un agent motivé de façon contraignante. Reconstruction : si l'agent est tenu d'agir, il hésite ; or celui qui est contraint par son motif n'hésite pas ; donc celui qui est contraint n'est pas tenu.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "r → ¬q"],
          conclusion: "r → ¬p",
          legende: "L'objection de l'hésitation. $p$ : « l'agent est tenu d'agir (*taklīf*) » ; $q$ : « l'agent hésite entre plusieurs motifs » ; $r$ : « l'agent est motivé de façon contraignante ». Conclusion : un agent motivé de façon contraignante n'est pas tenu.",
        },
        {
          b: "p",
          t: "Rāzī conteste la seconde prémisse. L'hésitation vient de la **complexité** et de la **mobilité** des motifs : nos convictions sont momentanées, « rapides à disparaître et à changer ». Une cause naturelle, comme le chauffage d'une pièce, garde la même action tant que ses conditions ne changent pas ; un acte volontaire n'est pas ainsi, parce que la combinaison du pouvoir et du motif de gauche, puis celle du pouvoir et du motif de droite, produisent des effets successifs différents. L'agent est donc nécessité à chaque instant, mais jamais à la même chose longtemps.",
        },
        {
          b: "ex",
          titre: "Peser deux propositions de travail",
          t: "Tu hésites entre deux emplois. Le matin, le salaire l'emporte et tu inclines vers le premier ; à midi, un souvenir de ton futur collègue fait pencher vers le second ; le soir, la distance rétablit le premier. À chaque instant, ta volonté est déterminée par le motif qui prévaut alors. Pourtant tu hésites, parce que ces motifs naissent, grandissent et s'effacent. L'hésitation n'est pas l'absence de détermination : c'est la succession de déterminations.",
        },
        {
          b: "p",
          t: "Le terme *dhū badawāt* désigne celui à qui il apparaît (*badā*) tantôt qu'un acte est avantageux, tantôt qu'un autre l'est ; les considérations de bénéfice et de dommage sont innombrables, et plus l'esprit les évalue, plus la perplexité grandit. Rāzī y voit le portrait ordinaire de l'agent humain. La réponse sauve l'hésitation, mais pas l'exigence muʿtazilite : l'agent qui hésite n'a pas pour autant le pouvoir de décider autrement, à un instant donné, que son motif prépondérant ne le fait. La question de l'obligation envers un tel agent est étudiée dans « Obligation et pouvoir ; rétribution » (Morale et métaéthique).",
        },
        {
          b: "retenir",
          t: [
            "Le dilemme : ou bien pouvoir et motif réunis nécessitent l'acte (jabr), ou bien le choix se fait sans raison (hasard) ; dans les deux cas, pas de libre choix indéterministe.",
            "La seconde branche suppose qu'il n'y a rien entre nécessité et hasard : c'est là que les libertariens résistent.",
            "L'objection de l'hésitation suppose que la contrainte exclut l'hésitation. Rāzī répond que les motifs sont mobiles : nécessité à chaque instant, variation d'un instant à l'autre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "regression-volontes",
      titre: "La régression des volontés",
      blocs: [
        {
          b: "p",
          t: "Le deuxième grand argument porte sur l'origine de la volonté. Il est plus court que le dilemme et plus difficile à écarter. Il est exposé dans les *Manāqib al-Shāfiʿī* (122) et repris dans le *Jabr*.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme n'agit que s'il veut agir.",
            "Cette volonté ne peut pas elle-même être voulue par une autre volonté, sans quoi on irait à l'infini.",
            "Il existe donc une volonté nécessaire qui apparaît dans le cœur sans volonté préalable.",
            "Quand cette volonté décisive apparaît, l'acte est nécessaire.",
            "Donc ni la volonté ni l'acte ne sont l'œuvre de la personne : tout vient de Dieu. L'homme est contraint sous l'apparence (*ṣūra*) d'un agent volontaire (*mujbar fī ṣūrat mukhtār*).",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q", "¬p → r", "r → ¬s"],
          conclusion: "¬s",
          legende: "La régression des volontés. $p$ : « toute volition de l'agent est précédée d'une autre volition qu'il a voulue » ; $q$ : « la suite des volitions remonte à l'infini » ; $r$ : « une volition apparaît sans avoir été voulue par l'agent » ; $s$ : « l'agent est l'auteur ultime de son acte ». Quatrième pas de la liste : une volition décisive qui n'a pas été voulue suffit à produire l'acte (c'est la dernière prémisse). La régression étant impossible ($¬q$), la première prémisse force à nier $p$ ; non-$p$ donne $r$ ; $r$ interdit à l'agent d'être l'auteur ultime.",
        },
        {
          b: "rem",
          titre: "Un argument de responsabilité ultime",
          t: "La structure est celle de ce que la philosophie contemporaine appelle l'argument de la responsabilité ultime : pour être responsable de ce qu'on fait, il faudrait l'être de la manière dont on est, donc de ses motifs, donc des choix qui ont formé ces motifs, et ainsi de suite. Galen Strawson l'a présenté sous le nom d'« argument de base » (« The Impossibility of Moral Responsibility », 1994). La différence est dans la conclusion : Strawson en tire que la responsabilité ultime est impossible ; Rāzī en tire que la source dernière est Dieu. La tension entre ce point et la responsabilité est étudiée dans « Contrainte et choix : positions et débats ottomans », où Ibn Kemāl refuse que l'agent doive être l'origine dernière de ses motifs.",
        },
        { b: "h", t: "D'où viennent les motifs ?" },
        {
          b: "p",
          t: "Rāzī distingue deux sortes de motifs, selon que l'agent les suscite ou les reçoit. L'agent suscite lui-même certains motifs : quand il cherche à en changer ou à en éliminer un, il le sait par introspection, et cette vérité est évidente. Mais cette suscitation suppose un motif qui la détermine, lequel suppose un autre, et il faut s'arrêter : le premier motif n'a pas été suscité par l'agent. Dieu le crée **immédiatement** (*ibtidāʾan*) dans le cœur. Ceux-là mêmes qui poussent à changer d'autres motifs viennent de cette source, sans quoi la régression reviendrait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les motifs que l'agent « fait advenir » (*biʾiqāʿ al-ʿabd*)", t: "Dérivés : ils résultent d'un effort de l'agent pour modifier un motif qu'il a déjà. L'introspection le prouve. Mais cet effort a lui-même un motif." },
            { titre: "Les motifs que Dieu crée d'emblée (*ibtidāʾan*)", t: "Premiers : ils arrêtent la régression. Ce sont eux qui font naître la volonté décisive, sans volonté préalable." },
          ],
        },
        {
          b: "p",
          t: "Dans les *Arbaʿīn*, Rāzī dit que les inclinations viennent de Dieu ou d'une **cause céleste** (*sabab samāwī*). Le choix d'un assoiffé entre deux coupes identiques, que les ashʿarites tardifs invoquent pour la volonté sans motif, repose pour lui sur de telles causes : il n'y a pas de choix sans cause, il y a une cause qu'on ne perçoit pas. Dans les *Maṭālib* (VII, 329-331), le démon rappelle à l'esprit les plaisirs d'une désobéissance, l'ange le bonheur d'une obéissance, et ce qui l'emporte dépend de la disposition psychologique de l'agent. Pour les deux coupes d'al-Ījī, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « L'indifférence » ; pour les six facteurs qui forment le caractère, « Âme et volonté dans la tradition islamique », section « Volonté et motif ».",
        },
        {
          b: "piege",
          titre: "« Contraint » ne veut pas dire « agissant malgré soi »",
          t: "Dans la formule *mujbar fī ṣūrat mukhtār*, le mot *ṣūra* signifie « forme », « apparence ». Rāzī ne nie pas que l'homme agisse selon sa volonté, ni qu'il éprouve ce qu'on éprouve en choisissant ; il nie que cette volonté soit sienne en dernière origine. L'homme est donc contraint quant à sa volonté, non quant à son acte (voir « Contrainte et choix : positions et débats ottomans », section « La contrainte intermédiaire »).",
        },
        {
          b: "retenir",
          t: [
            "La régression des volontés : toute volonté devrait être voulue ; on ne peut remonter à l'infini ; il y a donc une volonté première qui n'est pas voulue, et sa venue rend l'acte nécessaire.",
            "Deux sortes de motifs : dérivés (suscités par l'agent) et premiers (créés par Dieu, éventuellement par une cause céleste), qui arrêtent la régression.",
            "L'argument est une version, théologique dans sa conclusion, de l'argument de la responsabilité ultime.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "agent-cause-naturelle",
      titre: "Agent volontaire et cause naturelle",
      blocs: [
        {
          b: "p",
          t: "Le modèle de Rāzī a un air de mécanique : des conditions réunies, un effet infaillible. Les muʿtazilites objectent qu'il réduit les motifs à de simples causes naturelles, comme si l'homme était un feu qui brûle. Rāzī répond en distinguant l'agent volontaire de la cause naturelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Continuité et uniformité", t: "Les causes naturelles sont continues et uniformes : la même chaleur produit le même effet. Les motifs sont mobiles ; leurs effets ne sont ni uniformes ni prévisibles." },
            { titre: "Conscience et connaissance", t: "Les causes naturelles n'ont ni conscience ni connaissance de leurs effets. L'agent volontaire en a, et la connaissance d'un acte futur peut faire partie de sa cause." },
          ],
        },
        {
          b: "ex",
          titre: "Le feu et le cuisinier",
          t: "Le feu ne sait pas qu'il va brûler le bois. Le cuisinier sait qu'il va sortir du pain du four, et cette connaissance fait partie de ce qui le pousse à allumer le feu à l'heure dite. Les deux obéissent à une nécessité ; l'un l'ignore, l'autre la comprend et s'en sert.",
        },
        { b: "h", t: "*Ikhtiyār* : trouver bon" },
        {
          b: "p",
          t: "Rāzī tire de ces différences une remarque de vocabulaire. L'acte est *ikhtiyārī* et l'agent *mukhtār* parce que l'acte ne se produit que lorsque l'agent le conçoit comme bon (*khayr*) : la racine arabe *kh-y-r*, d'où vient *ikhtiyār*, est aussi celle du bien et du meilleur. L'accent passe du « choix » (au sens d'un pouvoir de faire autrement) à l'idée de « trouver bon ». Être libre, c'est alors agir sur ce que l'on trouve bon, non pouvoir ne pas le trouver tel.",
        },
        {
          b: "p",
          t: "Ibn Sīnā (*Taʿlīqāt*) distingue de la même façon causes naturelles et causes volontaires, et admet que les actes humains ne sont pas volontaires en réalité. Rāzī garde la distinction et en refuse l'aveu : il maintient que l'acte est volontaire dans son mécanisme et contraint dans son origine. Le trait rapproche sa position de ce que les modernes appellent le compatibilisme, qui définit la liberté comme l'action selon son désir ; mais Rāzī reste en deçà, puisqu'il ne dit pas que cela suffit à la responsabilité (voir « Contrainte et choix : positions et débats ottomans », section « Trois familles de positions »).",
        },
        {
          b: "retenir",
          t: [
            "Les motifs ne sont pas des causes naturelles ordinaires : mobiles, non uniformes, et connus de l'agent.",
            "La connaissance d'un acte futur peut faire partie de sa cause : c'est ce qui distingue l'agent volontaire.",
            "*Ikhtiyār* : de *khayr*, le bien. L'agent est *mukhtār* parce qu'il trouve bon ce qu'il fait.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "monde-observable",
      titre: "Du monde observable à Dieu : l'objection du monde éternel",
      blocs: [
        {
          b: "p",
          t: "La théorie de l'action humaine a une conséquence sur Dieu. Rāzī la formule lui-même, et il juge cette objection, venue des muʿtazilites, la plus forte qu'on lui ait faite sur la question.",
        },
        {
          b: "def",
          titre: "monde observable (*shāhid*, *shahāda*) et inobservable (*ghāʾib*)",
          t: [
            "Le **monde observable** (*shahāda*) est celui des corps et des choses corporelles, perçus par la vue. Le **monde inobservable** (*ghayb*) est ce qui échappe à la perception : Dieu, les anges, l'au-delà.",
            "L'**analogie du monde inobservable avec le monde observable** (*qiyās al-ghāʾib ʿalā l-shāhid*) est la méthode par laquelle le kalām prête à Dieu ce qu'il observe chez l'homme. Elle est présentée, avec ses limites, dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « L'analogie purifiée ».",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → (q ∨ s)", "q → r", "s → t", "¬t"],
          conclusion: "r",
          legende: "L'objection muʿtazilite. $p$ : « ce qui vaut pour l'action humaine vaut pour l'action divine » (l'analogie), et l'action humaine suit nécessairement de pouvoir plus motif ; $q$ : « tout ce qu'exige l'agence de Dieu existe de toute éternité » ; $s$ : « une partie de cela est apparue à un moment donné » ; $r$ : « le monde est éternel » ; $t$ : « il y a une régression infinie de causes ». Si l'analogie vaut, ou tout ce qu'exige l'agence divine est éternel, et alors le monde l'est ; ou une partie est apparue, ce qui exige une autre cause, et ainsi de suite à l'infini. La régression étant exclue, le monde est éternel.",
        },
        {
          b: "p",
          t: "La conclusion de l'objection est la suivante : le déterminisme que Rāzī applique à l'homme s'applique aussi à Dieu ; donc le monde est éternel, et Dieu en est une cause nécessitante (*ʿilla mūjiba*), non un agent volontaire. C'est la thèse des falāsifa, que Rāzī combat dans « Création du monde : ḥudūth et qidam », où l'on voit que les deux camps partagent la thèse qu'une cause complète nécessitante a un effet nécessaire.",
        },
        { b: "h", t: "Les deux réponses de Rāzī" },
        {
          b: "cartes",
          items: [
            { titre: "Première réponse : nier le déterminisme, c'est nier le Créateur", t: "La preuve de l'existence de Dieu repose sur la contingence du monde et sur le besoin d'un prépondérant (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « Rāzī : le prépondérant au fondement de la preuve »). Rejeter le principe qui nécessite l'acte revient à rejeter ce qui prouve Dieu. Rāzī reconnaît lui-même l'insuffisance de cette réponse, et promet une élucidation dans le *Jabr*." },
            { titre: "Seconde réponse : la volonté humaine n'est pas la volonté divine", t: "La volonté humaine est temporelle (*ḥādith*), donc elle a besoin d'un producteur (*muḥdith*). La volonté divine est pré-éternelle et sans cause. Ce qui est vrai de l'une ne vaut donc pas de l'autre." },
          ],
        },
        {
          b: "p",
          t: "Shihadeh juge cette seconde réponse insuffisante, et la raison se voit : les muʿtazilites peuvent répondre qu'une volonté divine pré-éternelle et non causée exigerait une création pré-éternelle, car rien ne retiendrait l'effet. Le dilemme revient donc au point de départ. La première réponse est en réalité un argument *tu quoque* : l'objecteur ne peut rejeter le principe sans perdre la preuve de Dieu qu'il admet. Elle ne dit pas pourquoi le principe, appliqué à l'homme, ne s'applique pas à Dieu.",
        },
        {
          b: "retenir",
          t: [
            "L'objection : si l'action humaine est pouvoir plus motif, nécessitant, l'action divine l'est aussi ; alors le monde est éternel et Dieu cause nécessitante.",
            "Réponse 1 : rejeter le déterminisme, c'est ruiner la preuve du Créateur par la contingence. Réponse 2 : la volonté humaine est temporelle, la divine pré-éternelle. Rāzī juge la première insuffisante ; la seconde ne ferme pas la difficulté.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "volonte-divine",
      titre: "Dieu a-t-il une volonté ? Le revirement des Maṭālib",
      blocs: [
        { b: "h", t: "De l'attribut réel à son abandon" },
        {
          b: "p",
          t: "Jusqu'aux *Maṭālib*, Rāzī affirme que la volonté (*irāda*) est un attribut réel de l'essence divine, distinct de la science et du pouvoir. C'est la doctrine sunnite commune, qu'il tient dans l'*Ishāra*, la *Nihāya*, le *Muḥaṣṣal*, le *Khamsūn*, les *Arbaʿīn* et les *Maʿālim* : la volonté consiste à la fois dans la capacité de choisir librement l'une de deux options possibles et dans les choix réels. Il rejette alors l'opinion de certains muʿtazilites, les Bagdadiens et Abū l-Ḥusayn al-Baṣrī, pour qui « volonté divine » ne désigne que les motifs de Dieu, inclus dans sa science. Dans les *Maṭālib*, il ne la compte plus parmi les attributs positifs. La volonté de Dieu selon al-Ījī est étudiée dans « Dieu, pouvoir et volonté chez al-Ījī ».",
        },
        {
          b: "p",
          t: "L'argument du revirement (*Maṭālib*, III, 178) découle de ce qui précède : si la volonté est l'inclination décisive que font naître les motifs, elle est ce qu'on observe chez les êtres animés, et rien d'autre.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chez les êtres animés (le monde observable), la volonté est l'inclination (*mayl*) qui découle naturellement des motifs ; elle est décisive et exclut le libre choix.",
            "Notre connaissance de la volonté divine ne peut venir que de l'analogie de l'inobservable avec l'observable.",
            "Tout ce que nous savons de la volonté et de l'aversion (*karāhiya*) est l'inclination de la nature (*ṭabʿ*) vers un bénéfice et son aversion pour un dommage.",
            "Cela est inconcevable en Dieu.",
            "Donc il est inconcevable de poser en Dieu la volonté et l'aversion.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["s → t", "t → r", "¬r"],
          conclusion: "¬s",
          legende: "$s$ : « on pose en Dieu une volonté » ; $t$ : « on la conçoit par analogie avec la volonté observée, inclination de la nature » ; $r$ : « cette inclination de la nature est concevable en Dieu ». Une volonté posée en Dieu ne se connaît que par analogie ; la seule volonté connue est l'inclination naturelle ; elle est inconcevable en Dieu ; on ne peut donc poser en Dieu de volonté.",
        },
        {
          b: "p",
          t: "Une conséquence en découle, que Rāzī tire pour sa propre théorie. Dieu n'est pas motivé de façon contraignante, donc il n'est pas une cause nécessitante, **parce qu'il n'a pas de volonté** ; et ses actes ne sont pas motivés (la question est reprise dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »). Cela répond à l'objection du monde éternel : le déterminisme qui s'applique à l'agent dont la volonté naît des motifs ne s'applique pas à un agent sans volonté de ce type.",
        },
        {
          b: "rem",
          titre: "Un agent volontaire sans volonté ?",
          t: "Shihadeh remarque que Rāzī ne localise plus le choix divin dans aucun autre attribut, tout en affirmant toujours que Dieu est un agent volontaire. Le problème est réel : la définition de la volonté qui sert à l'écarter est la même qui sert à définir l'agent volontaire chez l'homme. On pourrait y lire un rapprochement avec Ibn Sīnā, pour qui la volonté de Dieu se confond avec sa science du bien (voir « Création du monde : ḥudūth et qidam ») ; c'est une lecture possible, que les textes cités n'imposent pas.",
        },
        { b: "h", t: "L'incohérence reprochée à Abū l-Ḥusayn" },
        {
          b: "p",
          t: "Rāzī reproche à Abū l-Ḥusayn al-Baṣrī de parler de deux façons selon son interlocuteur. Quand il discute avec les falāsifa (« pourquoi Dieu a-t-il choisi un moment précis pour créer le monde ? »), il dit que l'action ne dépend pas du motif. Quand il s'adresse à ses compagnons muʿtazilites, il dit que l'action dépend du motif et que la prépondérance sans prépondérant est impossible. La forme logique est celle d'un conflit entre deux usages d'un même principe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Devant les muʿtazilites partisans du libre choix : tout acte exige un prépondérant, sans lequel il y aurait prépondérance sans prépondérant.",
            "Devant les falāsifa : le moment précis de la création n'a pas besoin d'autre prépondérant que l'action même, car aucun moment ne se distingue d'un autre.",
            "Si le prépondérant de (1) est un motif nécessitant, (2) le nie pour l'acte créateur.",
            "Donc les deux discours se contredisent, à moins de distinguer le cas de Dieu du cas de l'homme.",
          ],
        },
        {
          b: "p",
          t: "C'est le même problème que celui de l'argument du monde éternel, vu de l'autre côté : on voit pourquoi Rāzī a intérêt à distinguer la volonté divine de la volonté humaine, ce qu'il fait par sa seconde réponse. La distinction entre prépondérance sans motif et sans prépondérant est faite par al-Ījī dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ». Ibn Taymiyya retourne l'accusation : Rāzī et les siens affirment, avec les muʿtazilites, qu'un objet de pouvoir ne prévaut que par un prépondérateur complet ; avec les falāsifa, ils suivent la voie muʿtazilite et jahmite et disent qu'il peut prévaloir sans prépondérateur (*Majmūʿ*, 13, 128).",
        },
        { b: "h", t: "La réaction d'Ibn Taymiyya" },
        {
          b: "histoire",
          titre: "Ibn Taymiyya (1263-1328) contre Rāzī",
          t: "Ibn Taymiyya (*Majmūʿ al-fatāwā*, 13, 128 ; *Minhāj al-sunna*, 1, 111) écrit que Rāzī, incapable de répondre à l'argument des falāsifa avec les principes de ses compagnons, qu'il appelle « jahmites et muʿtazilites », s'est enfui de leur côté. Il consacre à Rāzī un ouvrage de réfutation. Ce grief, « être passé du côté des falāsifa », fera date : on le retrouvera dans la réception.",
        },
        {
          b: "retenir",
          t: [
            "Jusqu'aux *Maṭālib*, la volonté est un attribut réel de Dieu, capacité de choisir l'une de deux options et choix réels. Dans les *Maṭālib*, elle n'est plus un attribut positif.",
            "L'argument : la volonté connue est l'inclination de la nature vers un bénéfice, inconcevable en Dieu ; donc pas de volonté ni d'aversion en Dieu.",
            "Conséquence : Dieu n'est pas cause nécessitante, parce qu'il n'est pas motivé de façon contraignante, et ses actes ne sont pas motivés. Reste le problème d'un agent volontaire sans volonté.",
            "Abū l-Ḥusayn est accusé de tenir deux discours incompatibles ; Ibn Taymiyya retourne l'accusation contre Rāzī.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "predestination",
      titre: "Prédestination, contrainte et déterminisme",
      blocs: [
        { b: "h", t: "Deux arguments majeurs" },
        {
          b: "p",
          t: "Rāzī tient deux arguments pour ses plus forts en faveur de la prédestination. Le premier est la prépondérance par le motif, exposé plus haut. Le second est classique : Dieu connaît de toute éternité tous les événements, donc ils sont déterminés. Un muʿtazilite lucide, dit-il, y reconnaîtrait les adversaires les plus redoutables de sa doctrine.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu sait de toute éternité que tel homme fera tel acte.",
            "La science de Dieu ne peut être fausse.",
            "Donc cet homme fera nécessairement cet acte.",
          ],
        },
        {
          b: "p",
          t: "Le pas de 2 à 3 est le point faible classique : il faut distinguer la nécessité de la conséquence (si Dieu sait, alors l'acte aura lieu) de la nécessité du conséquent (l'acte est nécessaire en lui-même). La discussion est faite dans « Contrainte et choix : positions et débats ottomans », section « L'objection : la prescience ». Dans le *Kitāb al-Jabr*, les deux arguments reçoivent un vaste appui scripturaire (Coran, hadith, déclarations de compagnons). Rāzī reconnaît que les preuves scripturaires sont moins concluantes que les rationnelles ; devant des versets contradictoires, il rappelle que la parole de Dieu comprend sens propre (*ḥaqīqa*) et métaphore (*majāz*) et qu'il faut chercher la vérité par l'interprétation (*taʾwīl*).",
        },
        { b: "h", t: "Les formules de la contrainte" },
        {
          b: "cartes",
          items: [
            { titre: "*Muḍṭarr fī ṣūrat mukhtār*", t: "« Acculé sous l'apparence d'un agent qui choisit », variante de *mujbar fī ṣūrat mukhtār* (section « La régression des volontés »). Deux racines coexistent : *jabr* (contrainte) et *iḍṭirār* (mise dans la nécessité)." },
            { titre: "*Muḍṭarr fī ikhtiyārihi*", t: "« Acculé dans son choix » : la nécessité porte sur le choix lui-même." },
            { titre: "*Majbūr ʿalā l-irāda*", t: "« Contraint dans sa volonté »." },
            { titre: "*Al-qawl bi-l-jabr lāzim*", t: "« Affirmer le jabr est inévitable »." },
            { titre: "*Mā fī l-wujūd illā l-jabr*", t: "« Il n'y a dans l'existence que de la contrainte ». La formule est analysée dans « Contrainte et choix : positions et débats ottomans »." },
          ],
        },
        {
          b: "p",
          t: "Une formule voisine se lit chez al-Ghazālī (*Iḥyāʾ*, 4, 6) : l'homme est contraint dans le choix qu'il a. La contrainte portant sur le choix n'est donc pas une invention de Rāzī.",
        },
        { b: "h", t: "Rāzī est-il jabrī ?" },
        {
          b: "p",
          t: "*Jabriyya* (ou *mujbira*) est d'abord un terme polémique, appliqué à Jahm b. Ṣafwān, à al-Najjār, à Dirār b. ʿAmr, puis à tout adversaire du libre choix. Rāzī l'emploie lui-même ainsi dans l'*Iʿtiqādāt*. Il distingue plusieurs « déterminismes » et soutient ne pas être déterministe au sens propre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Si jabr veut dire production nécessaire de l'acte par le motif", t: "Si l'on entend par *jabr* la production nécessaire de l'acte par l'occurrence du motif, en l'absence de facteurs dissuasifs, « c'est notre position » (*Nihāya*, fol. 227a)." },
            { titre: "Le jabr proprement dit", t: "Il nie que l'homme agisse conformément à sa volonté. Rāzī refuse ce sens : dans les *Manāqib*, il maintient que l'homme agit selon sa volonté, volonté déterminée en dernier ressort." },
          ],
        },
        {
          b: "p",
          t: "Le critère de séparation est donc la relation de l'acte à la volonté, non celle de la volonté à son origine. Pour Rāzī, l'acte suit la volonté ; la volonté, elle, est nécessitée. Cela fait de lui, selon ses propres mots, un déterministe qui n'est pas *jabrī*, et selon ses adversaires un *jabrī* qui se refuse le nom.",
        },
        { b: "h", t: "Le déterminisme étendu à la connaissance" },
        {
          b: "p",
          t: "Le *Kitāb al-Jabr* applique la même logique à la connaissance : l'homme n'a aucun pouvoir sur le contenu de ses connaissances, y compris la foi et l'incrédulité. Première preuve.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute connaissance acquise (*muktasab*) dépend d'une connaissance évidente (*badīhī*), reçue sans choix.",
            "À un instant donné, tout ce qui est nécessaire pour passer de la connaissance évidente à l'acquise existe, ou non.",
            "S'il existe, la connaissance acquise apparaît aussitôt, sans choix.",
            "S'il manque quelque chose, ce n'est ni la connaissance évidente (déjà posée), ni l'acquise, ni la volonté humaine (qui dépend de la connaissance) : ce ne peut être que la volonté divine.",
            "Donc ni l'évidente ni les portions d'acquise ne sont produites par la volonté humaine ; la foi et l'incrédulité sont créées par Dieu.",
          ],
        },
        {
          b: "p",
          t: "La seconde preuve réemploie l'argument de l'inconnu absolu, exposé dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » pour les concepts. Concevoir une essence, c'est ou bien en avoir déjà conscience (donc l'avoir déjà conçue), ou bien non, et alors l'esprit, indifférent, ne peut la rechercher (c'est la difficulté du *Ménon* : voir « Les sources du savoir : perception, raison, a priori et innéité », section sur la réminiscence). Même pour une conscience partielle, l'argument se répète sur la partie inconnue. Tout concept vient donc de la perception, de concepts évidents (plaisir, douleur) ou d'une construction à partir d'eux, aucun n'étant acquis par choix. Un assentiment (*taṣdīq*) suppose deux concepts, sujet et prédicat ; leur présence suffit à le produire (assentiment évident, comme « un est la moitié de deux ») ou non (assentiment discursif, comme « le monde est temporel »). Dans le second cas, si tout ce qu'il faut pour que l'évident engendre le discursif est présent, celui-ci suit nécessairement ; sinon il manque quelque chose qu'on ne peut identifier qu'à Dieu : on retombe sur la première preuve. Trois autres preuves sont citées sans détail (*Jabr*, 105-108).",
        },
        { b: "h", t: "Le « mystère » du Tafsīr" },
        {
          b: "p",
          t: "Dans le *Tafsīr* (2, 52-53), Rāzī avoue que la question est un nœud. Prouver Dieu oblige à défendre le jabr ; prouver la prophétie oblige à défendre la capacité de l'homme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui sert à prouver Dieu", t: "Le principe premier de l'intellect : si l'existence et la non-existence sont à égalité pour une chose, aucune ne l'emporte sans prépondérant. Tout possible a besoin d'un prépondérant, d'où le jabr." },
            { titre: "Ce qui sert à prouver la prophétie", t: "L'envoi des prophètes, les commandements et la rétribution n'ont de sens que si l'homme est responsable, donc doué de pouvoir. S'y ajoute l'évidence immédiate d'une différence entre mouvement volontaire et mouvement contraint, la bonté de l'éloge, la malignité du blâme, de l'ordre et de l'interdit." },
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "q", "p → ¬q"],
          conclusion: "⊥",
          legende: "$p$ : « tout possible a besoin d'un prépondérant qui le nécessite » (preuve de Dieu) ; $q$ : « l'homme est responsable de ses actes » (preuve de la prophétie, des commandements, de la rétribution) ; la troisième prémisse : le premier principe conduit au jabr, donc à la négation du second. Les trois ensemble sont contradictoires.",
        },
        {
          b: "p",
          t: "Ces deux séries de connaissances immédiates entrent aussi en conflit avec la proclamation de la grandeur de Dieu, de son pouvoir et de sa sagesse, avec la transcendance (*tanzīh*) et les preuves scripturaires. Rāzī conclut que la question est « difficile et obscure » et se trouve dans le champ de la contradiction (*ḥayyiz al-taʿāruḍ*). Dans le *Mulakhkhaṣ* (fol. 1a), il laisse le problème « captif dans la sphère de la contradiction » : c'est une suspension du jugement, et dans le *Tafsīr* tardif, il envisage ainsi une position sceptique sur le destin et le choix. Ce scepticisme modéré est présenté dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ». Il ne faut pas confondre cette suspension théorique avec celle de l'agent qui hésite entre deux actes d'égale valeur, étudiée dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action ».",
        },
        { b: "h", t: "Un corollaire : obliger à l'impossible" },
        {
          b: "p",
          t: "Si le pouvoir n'est pas ce qui permet d'agir autrement, l'obligation n'a plus à se mesurer à lui. Rāzī défend la doctrine du *taklīf mā lā yuṭāq* : il est concevable que Dieu oblige à ce qui dépasse la capacité (*Maḥṣūl*, I/2, 378-380 ; *Arbaʿīn*, 237 ; *Maṭālib*, III, 305-315). Son exemple est celui d'Abū Lahab. La sourate qui porte son nom annonce sa ruine :",
        },
        {
          b: "p",
          t: "« تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ » (Coran 111:1). Traduction : « Que périssent les deux mains d'Abū Lahab, et qu'il périsse ! » « مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ » (111:2). Traduction : « Ses biens ne lui ont servi à rien, ni ce qu'il a acquis. » « سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ » (111:3). Traduction : « Il brûlera dans un feu flamboyant. » Les commentateurs y lisent l'annonce qu'il ne croira pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu commande à tous de croire, Abū Lahab compris.",
            "Dieu annonce qu'Abū Lahab ne croira pas.",
            "Croire ce que Dieu annonce, c'est croire qu'on ne croira pas.",
            "Croire qu'on ne croira pas contredit la foi demandée : l'ordre est donc impossible à exécuter.",
            "Donc Dieu oblige à l'impossible ; l'obligation n'est liée ni à la capacité ni à un but bienfaisant.",
          ],
        },
        {
          b: "p",
          t: "L'argument est un parent de celui de la prescience, appliqué à l'obligation. Rāzī est d'accord ici avec al-Ashʿarī (*Ibāna*) et al-Juwaynī (*Irshād* ; selon al-Iṣfahānī, le *Shāmil* tient l'obligation de l'impossible pour rationnellement concevable). Le traitement complet de la doctrine, de ses degrés et des objections est dans « Obligation et pouvoir ; rétribution » (Morale et métaéthique) ; on ne le reprend pas.",
        },
        {
          b: "retenir",
          t: [
            "Les deux preuves de la prédestination : le motif (prépondérance) et la science pré-éternelle de Dieu, qui reçoivent un appui scripturaire interprété (*taʾwīl*).",
            "Formules : acculé ou contraint sous l'apparence d'un agent qui choisit, dans son choix, dans sa volonté. Rāzī n'est pas *jabrī* au sens strict : l'acte suit la volonté, mais la volonté est nécessitée.",
            "La connaissance n'échappe pas au déterminisme : tout ce qu'il faut pour passer de l'évident à l'acquis vient de Dieu.",
            "Le « mystère » : preuve de Dieu et preuve de la prophétie s'opposent ; Rāzī laisse la question dans la sphère de la contradiction.",
            "Corollaire : obliger à l'impossible est concevable (cas d'Abū Lahab).",
          ],
        },
      ],
    },
    // ───────────────────────────── 11
    {
      id: "creation-actes",
      titre: "La création des actes et l'abandon du kasb",
      blocs: [
        {
          b: "p",
          t: "Les ashʿarites classiques jugent que la causalité naturelle (les propriétés inhérentes aux corps, y compris humains) est contraire à l'omnipotence divine. Ils posent un ordre habituel (*ʿāda*) que Dieu maintient (voir « Causalité naturelle et divine, occasionnalisme »). Pour éviter un déterminisme sans nuance et pour affirmer l'obligation religieuse, ils bâtissent la doctrine de l'acquisition. Elle prend des formes différentes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ashʿarī", t: "Dieu crée l'acte et le choix par lequel l'agent « acquiert » l'acte et sa qualité d'obéissance ou de désobéissance." },
            { titre: "Al-Bāqillānī", t: "Le pouvoir de l'agent lui-même produit ces qualités : l'acquisition est cela." },
            { titre: "Al-Juwaynī (œuvre tardive, *ʿAqīda niẓāmiyya*)", t: "L'acte est produit par le pouvoir de l'agent, que Dieu fournit. Il rejette *kasb* comme un simple mot, du jargon sans référence. Al-Shahrastānī le lui reproche : c'est admettre une forme de causalité naturelle, ce qui diminue l'omnipotence." },
            { titre: "Rāzī", t: "Au début, il rejette al-Juwaynī et aussi al-Bāqillānī, dont il juge la position muʿtazilite puisqu'elle admet l'efficacité du pouvoir créé. Puis il abandonne le *kasb* lui-même : un mot sans référent (*ism bilā musammā*)." },
          ],
        },
        { b: "h", t: "Ce que « kasb » veut dire dans le Coran" },
        {
          b: "p",
          t: "Dans le *Tafsīr* (5, 208), Rāzī commente le verset 2:202 et donne au mot un sens ordinaire :",
        },
        {
          b: "p",
          t: "« أُو۟لَٰٓئِكَ لَهُمْ نَصِيبٌ مِّمَّا كَسَبُوا۟ وَٱللَّهُ سَرِيعُ ٱلْحِسَابِ » (Coran 2:202). Traduction : « À ceux-là une part de ce qu'ils ont acquis ; et Dieu est prompt à demander compte. »",
        },
        {
          b: "p",
          t: "L'« acquisition » est ce que l'homme atteint par son acte (son *kasb*, son *muktasab*), ou la condition qui implique la réalisation d'un bénéfice ou la prévention d'un dommage ; on parle des profits comme de « l'acquisition de tel », car le mot ne renvoie qu'au profit. Le sens technique, intermédiaire entre jabr et autonomie humaine, n'apparaît que dans les vieux livres de kalām. Le mot passe donc de la métaphysique à l'économie : il dit les conséquences de l'acte pour l'agent, non un lien secret entre lui et l'acte.",
        },
        { b: "h", t: "L'harmonisation de Rāzī" },
        {
          b: "p",
          t: "La théorie tardive promet de dissoudre la contradiction entre la preuve rationnelle (tout vient de Dieu) et la preuve coranique (l'acte est attribué à l'agent).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La combinaison pouvoir plus motif produit (*muʾaththir*) l'acte.",
            "Dieu est le créateur de cette combinaison.",
            "La combinaison implique (*mustalzim*) la survenue de l'acte : l'attribution des actes aux agents est donc réelle.",
            "La combinaison nécessite l'acte : tout est donc par décret et détermination de Dieu.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p → r", "p"],
          conclusion: "q ∧ r",
          legende: "$p$ : « la combinaison de pouvoir et de motif implique l'acte » ; $q$ : « l'attribution des actes aux agents est réelle » ; $r$ : « tout est par décret et détermination de Dieu ». La contradiction disparaît, mais seulement pour qui accepte $p$ : sans elle, $q$ et $r$ ne sont plus conciliées.",
        },
        {
          b: "p",
          t: "Les muʿtazilites invoquent des versets pour dire que l'homme produit ses actes, et que le mot *kasb* est une « pure falsification ». Rāzī répond en présentant sa théorie comme supérieure à celle des ashʿarites : ce n'est plus un mot, c'est une relation causale réelle.",
        },
        {
          b: "rem",
          titre: "Question ouverte : décret sans création ?",
          t: "L'ashʿarisme classique affirme à la fois le *qaḍāʾ* (détermination absolue par Dieu) et le *khalq* (création directe de chaque être). Dans le *Jabr* tardif, Rāzī semble faire de la combinaison pouvoir plus motif la cause de l'acte, ce qui entame l'occasionnalisme. Confirme-t-il seulement le décret et non plus la création directe ? S'écarte-t-il de la négation ashʿarite de la causalité naturelle ? Shihadeh laisse la question ouverte. Elle est reprise dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "retenir",
          t: [
            "Positions sur le kasb : al-Ashʿarī (choix créé, acquisition de la qualité), al-Bāqillānī (pouvoir qui produit la qualité), al-Juwaynī (pouvoir fourni par Dieu, kasb rejeté), Rāzī (kasb abandonné : mot sans référent).",
            "Dans le Coran, kasb désigne le profit tiré de l'acte (Tafsīr, 2:202).",
            "Harmonisation : le pouvoir joint au motif produit l'acte, Dieu crée cette combinaison, d'où attribution réelle et décret. Elle ne vaut que pour qui admet que la combinaison implique l'acte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 12
    {
      id: "croire-en-bloc",
      titre: "Croire en bloc : la méthode devant les textes",
      blocs: [
        {
          b: "p",
          t: "Reste le texte révélé. Rāzī y lit deux affirmations qu'il ne cherche pas à fondre. Il appelle cette méthode *ʿalā sabīl al-ijmāl*, « en bloc », « de façon sommaire ».",
        },
        {
          b: "def",
          titre: "ijmāl",
          t: "**Ijmāl** : croire en bloc une affirmation, sans exiger qu'on en explique le détail ni qu'on la concilie avec une autre affirmation tenue elle aussi. Opposé : *tafṣīl*, l'examen détaillé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier registre", t: "Plusieurs versets disent que l'homme est agent, connaisseur, producteur, créateur et impactant. Le message prophétique enseigne qu'il peut agir ou s'abstenir, faire le bien et le mal, au maximum, car un pur déterminisme serait abandonné." },
            { titre: "Second registre", t: "Tous les autres versets disent que le bien et le mal viennent de Dieu ; rien n'échappe au décret, à la volonté, au jugement et à la détermination de Dieu, pas même un atome. Mais Dieu ne veut ni ne commet ni faute, ni futilité, ni vanité." },
          ],
        },
        {
          b: "p",
          t: "Le Coran n'explique pas comment réconcilier les deux : il a rendu obligatoire la croyance générale aux deux. Le prophète leur interdit de s'engager dans ces subtilités, dont la plupart des natures sont éloignées. L'exemple type est le couple des versets 4:78 et 4:79 (« Dis : tout vient de Dieu » ; le mal qui t'atteint vient de toi-même), cités dans « Contrainte et choix : positions et débats ottomans », section « Deux séries de textes ». Pour Rāzī, il faut les croire ensemble sans en demander la synthèse. Pour les gens ordinaires (*ʿawāmm*), la croyance est absolue en la grandeur de Dieu, en pouvoir et en sagesse ; ce que dit le texte est correct ; et un appel universel (*daʿwa ʿāmma*) n'est efficace que par cette méthode. Le motif pastoral est discuté dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », section « La vérité métaphysique d'abord, mais pas pour tous », et la méthode du Qurʾān dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        { b: "h", t: "L'argument de la grandeur" },
        {
          b: "p",
          t: "Pourquoi garder les deux affirmations plutôt que d'en choisir une ? Rāzī répond (*Maṭālib*, VIII, 118-119) par un dilemme sur les attributs de Dieu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'on dit que les actes mauvais sont l'œuvre des hommes et sont créés par Dieu, on proclame sa grandeur en pouvoir, mais non en sagesse.",
            "Si l'on dit qu'ils ne viennent pas de Dieu, on la proclame en sagesse, mais non en pouvoir.",
            "Le Coran proclame sa grandeur en pouvoir et en sagesse.",
            "Donc la voie prophétique retient les deux affirmations sans les réduire l'une à l'autre.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → ¬r", "¬p → ¬q", "q", "r"],
          conclusion: "⊥",
          legende: "$p$ : « les actes mauvais sont créés par Dieu » ; $q$ : « Dieu est grand en pouvoir » ; $r$ : « Dieu est grand en sagesse ». Les deux explications (première et deuxième prémisses) sacrifient chacune un attribut ; si l'on maintient les deux attributs (troisième et quatrième), les quatre énoncés sont contradictoires. Rāzī n'en tire pas qu'il faut abandonner un attribut, mais qu'aucune des deux explications n'est à poser comme explication.",
        },
        {
          b: "rem",
          titre: "Deux étages",
          t: "On notera que Rāzī a deux discours : au niveau rationnel, une théorie qui prétend réconcilier (la combinaison pouvoir plus motif, section précédente) ; au niveau de l'enseignement, un refus d'expliquer. La vérité de la théorie reste, selon lui, l'objet des savants ; la foi du plus grand nombre repose sur la proclamation. Ce partage ne trahit pas son propos, mais il montre que l'« harmonisation » n'a pas été jugée suffisante pour tous.",
        },
        {
          b: "retenir",
          t: [
            "*Ijmāl* : croire en bloc que l'homme agit et que tout vient de Dieu, sans exiger de synthèse ; pour les gens ordinaires, c'est la seule voie efficace.",
            "Argument de la grandeur : tout attribuer à Dieu sauve le pouvoir et compromet la sagesse ; l'attribuer à l'homme fait l'inverse ; le Coran garde les deux.",
          ],
        },
      ],
    },
    // ───────────────────────────── 13
    {
      id: "determinisme-psychologique",
      titre: "Le déterminisme psychologique du caractère",
      blocs: [
        {
          b: "p",
          t: "Il faut distinguer deux déterminismes chez Rāzī. Le déterminisme **métaphysique** de l'action dit que l'acte est créé par Dieu (jabr, kasb), ou nécessité par le motif et le pouvoir. Le déterminisme **psychologique** dit que les traits de l'âme, une fois donnés, ne changent pas. Le premier est l'objet des sections précédentes ; le second porte sur le caractère.",
        },
        { b: "h", t: "L'essence de l'âme et la nature complète" },
        {
          b: "p",
          t: "Les âmes humaines, pour le Rāzī tardif, ne diffèrent pas seulement par le corps : leurs essences varient, et les âmes des planètes en sont les sources (voir « Âme et volonté dans la tradition islamique », section « Essences et facultés de l'âme », qu'on ne reprend pas). Il faut y ajouter une notion d'origine talismanique, la **nature complète** (*ṭibāʿ tāmm*) : chaque âme planétaire possède un ensemble de qualités à la perfection, qu'elle manifeste imparfaitement dans les âmes humaines qu'elle produit. Elle agit comme un père pour ses enfants : elle les aide durant la vie, influence leur caractère et leurs actes.",
        },
        {
          b: "piege",
          titre: "Une doctrine historique, à ne pas confondre avec une vérité établie",
          t: "L'étude rapporte cette théorie d'après *al-Sirr al-maktūm*, ouvrage attribué à Rāzī dont la paternité est discutée, et d'après le *Ghāyat al-ḥakīm*, que l'on connaît en latin sous le nom de *Picatrix*. Suhrawardī (m. 1191), dans les *Hayākil al-nūr*, tient pour sa part pour un archétype unique de l'humanité. Rāzī présente l'hypothèse avec prudence. Aucune observation ne la corrobore, et il ne faut pas la présenter comme vraie : c'est un épisode de l'histoire des idées, utile pour voir ce qu'il cherche, une cause de la diversité des caractères qui ne soit ni le corps seul ni le hasard.",
        },
        { b: "h", t: "Discipline des actes, immutabilité de la nature" },
        {
          b: "p",
          t: "Rāzī compare les différences entre âmes humaines à celles qui séparent les espèces animales : ânes, chevaux, loups, agneaux (*Maṭālib*, VII, 147-148). Beaucoup de personnes ont des essences psychologiques mauvaises par nature. Elles peuvent modifier leur comportement, non leur nature. Un homme naturellement vil, soumis à la discipline la plus stricte, ne s'écarte pas de sa nature malveillante, mais il peut s'abstenir de ses actes ; s'il s'abandonne à sa nature, il y retourne. Le tempérament (chaud ou froid, humide ou sec) peut changer ; ce qui accompagne la nature innée ne change pas (*Nafs*, 86 ; *Jabr*, 36 ; *Kamāliyya*).",
        },
        {
          b: "p",
          t: "La thèse est précise : la discipline gouverne les **actes**, pas l'**essence**. Elle s'accorde avec la théorie générale, puisque les motifs découlent de l'état cognitif, qui découle du caractère, qui découle de l'essence : la régression s'arrête à une nature donnée.",
        },
        { b: "h", t: "Le bienheureux et le malheureux" },
        {
          b: "p",
          t: "Dans le *Tafsīr* (14, 144) et les *Maṭālib* (I, 55-57), Rāzī tire la conséquence : puisque les traits essentiels ne peuvent être éliminés ni modifiés, celui qui est heureux (*saʿīd*) ne devient pas malheureux (*shaqī*), et inversement. Ce déterminisme radical ne vaut cependant que pour les **extrémités** de l'échelle d'excellence psychologique : certains sont condamnés par leur bassesse, d'autres bénis par leur excellence. Pour les degrés intermédiaires, la perfection peut être améliorée dans la mesure que permet l'essence de chaque âme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les extrémités", t: "Âmes d'une bassesse ou d'une excellence telles que la nature décide du destin : rien n'y change." },
            { titre: "Les degrés intermédiaires", t: "Une marge de perfectionnement existe, bornée par l'essence de l'âme. La liberté humaine est donc un espace borné, non un pouvoir de se refaire." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Deux déterminismes : métaphysique (l'acte) et psychologique (le caractère).",
            "La discipline change les actes, non la nature ; le tempérament se modifie, l'essence non.",
            "Le déterminisme est radical aux extrémités (heureux, malheureux), borné au milieu.",
            "La nature complète est une doctrine talismanique, historique, à exposer sans la tenir pour vraie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 14
    {
      id: "lectures",
      titre: "Lire Rāzī : réception et questions ouvertes",
      blocs: [
        {
          b: "p",
          t: "Les ashʿarites ultérieurs se sont demandé si Rāzī est resté ashʿarite ou s'il a rejoint les falāsifa sur l'action humaine. Muḥammad ʿAbduh (m. 1905) conclut, dans une glose, que sa position réunit celle d'al-Ashʿarī et celle des falāsifa, et qu'elle est celle des chercheurs critiques (*muḥaqqiq*). Shihadeh en retient surtout que Rāzī garde les formules doctrinales ashʿarites sans beaucoup de contenu théorique. Le grief d'Ibn Taymiyya a été vu plus haut.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la théorie de Rāzī réussit", t: "Elle précise ce qu'exige la preuve de Dieu par la contingence (un prépondérant nécessitant) et en tire honnêtement le coût : le déterminisme. Elle distingue l'acte volontaire de l'effet naturel, et ne prétend pas que l'homme agisse malgré sa volonté." },
            { titre: "Ses difficultés", t: "L'usage inégal du principe de prépondérance (appliqué à l'homme, non à Dieu) ; l'objection du monde éternel, que ses réponses ne ferment pas ; l'agent volontaire sans volonté ; la seconde branche du dilemme, qui suppose qu'hors du déterminisme il n'y a que le hasard ; l'irréfutabilité d'une thèse qui explique tout acte par un motif, au besoin inconscient." },
            { titre: "Ce que le débat apporte à la théologie islamique", t: "Il montre que la responsabilité, la prophétie, la justice et la toute-puissance ne se concilient pas sans coût ; que les alternatives (autonomie muʿtazilite, volonté ouverte aux opposés des māturīdites, kasb ashʿarite) sont des paris aussi coûteux ; et que Rāzī lui-même a refusé de trancher pour la foi commune." },
          ],
        },
        {
          b: "p",
          t: "Pour les sources à lire, voir la section « Sources, éditions et bibliographie » de « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » ; l'étude suivie ici est celle de Shihadeh (2006), complétée pour la cosmologie de l'acte par le chapitre « Al-Ījī : kasb, motif et responsabilité ».",
        },
        {
          b: "retenir",
          t: [
            "Rāzī a changé presque toutes les pièces de sa théorie : pouvoir, motif, kasb, volonté divine.",
            "On l'a lu comme ashʿarite, comme falsafī, ou comme synthèse (ʿAbduh).",
            "Sa théorie met à nu le coût de chaque position : c'est son apport le plus durable.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01", niveau: 1, notions: ["atomes"], type: "qcm",
      question: "Pour le jeune Rāzī, qu'est-ce que le pouvoir (*qudra*) de l'homme ?",
      options: [
        o("Un accident éphémère, qui subsiste dans les atomes du corps et que Dieu crée avec l'acte.", "C'est la thèse ashʿarite ancienne : tout créé est atome ou accident, et l'accident ne dure qu'un instant.", true),
        o("L'aptitude des organes et l'équilibre des humeurs.", "C'est la définition du Rāzī tardif (Maʿālim), non celle du jeune Rāzī."),
        o("Une substance indépendante de Dieu.", "Rien de créé n'est indépendant de Dieu, et le pouvoir est un accident, non une substance."),
        o("Un attribut éternel de l'agent.", "Le pouvoir humain est temporel (ḥādith), non éternel."),
      ],
    },
    {
      id: "e02", niveau: 1, notions: ["atomes"], type: "vraifaux",
      affirmation: "Dans la physique du kalām que suit le jeune Rāzī, un accident peut durer plusieurs instants successifs.",
      juste: false,
      pourquoi: "Un accident ne dure qu'un seul instant, la plus petite unité de temps ; la durée apparente vient de ce que Dieu le recrée sans cesse.",
    },
    {
      id: "e03", niveau: 1, notions: ["simultaneite"], type: "qcm",
      question: "Qui soutient que le pouvoir précède l'acte, de sorte que l'effet suit immédiatement sa cause ?",
      options: [
        o("Les muʿtazilites (presque tous).", "Pour eux le pouvoir existe avant l'acte, ce qui fonde que l'homme produit ses actes.", true),
        o("Les ashʿarites, dont le jeune Rāzī.", "Ils tiennent que pouvoir et acte sont simultanés."),
        o("Seuls les falāsifa.", "Les falāsifa ont une autre thèse (préparation et Intellect agent) ; la querelle de la simultanéité oppose muʿtazilites et ashʿarites."),
        o("Personne : la question n'a jamais été posée.", "Elle est au centre du débat sur la causalité de l'action."),
      ],
    },
    {
      id: "e04", niveau: 1, notions: ["quatre-theories"], type: "qcm",
      question: "« Seul Dieu produit l'acte humain ; le pouvoir de l'homme n'a aucun effet. » À quelle famille appartient cette thèse ?",
      options: [
        o("Les ashʿarites classiques (al-Ashʿarī).", "Première des quatre théories : Dieu seul est effecteur.", true),
        o("Les muʿtazilites.", "Ils posent l'autonomie et le choix de l'homme."),
        o("Les falāsifa.", "Pour eux, l'acte naît nécessairement du pouvoir et du motif réunis."),
        o("Al-Isfarāʾinī.", "Il admet une coopération : le pouvoir humain assiste le pouvoir divin."),
      ],
    },
    {
      id: "e05", niveau: 1, notions: ["cause-complete"], type: "vraifaux",
      affirmation: "Pour le Rāzī tardif, le pouvoir seul suffit à produire l'acte.",
      juste: false,
      pourquoi: "Le pouvoir seul est une potentialité passive ; il n'agit que combiné à un motif prépondérant, et c'est cette combinaison qui est la cause complète.",
    },
    {
      id: "e06", niveau: 1, notions: ["quatre-theories"], type: "nombre",
      question: "Combien de théories de l'action humaine le Rāzī tardif distingue-t-il ?",
      reponse: 4,
      pourquoi: "Dieu seul effecteur ; pouvoir divin et humain combinés ; acte nécessaire de pouvoir plus motif ; autonomie et choix.",
    },
    {
      id: "e07", niveau: 1, notions: ["volonte-decisive"], type: "vraifaux",
      affirmation: "Le jeune Rāzī nie que le motif joue un rôle ; le Rāzī tardif en fait le pivot de sa théorie.",
      juste: true,
      pourquoi: "C'est le revirement le plus net : le rejet dans les premières œuvres, puis la longue section des Maṭālib, livre III.",
    },
    {
      id: "e08", niveau: 2, notions: ["simultaneite"], type: "validite",
      premisses: ["p → ¬q", "r → q", "r"],
      conclusion: "¬p",
      consigne: "p : le pouvoir précède l'acte ; q : le pouvoir existe encore à l'instant de l'acte ; r : l'acte a lieu. L'argument ashʿarite est-il valide ?",
      explication: "De r et r → q on tire q ; de p → ¬q et q on tire ¬p (modus tollens). L'argument est valide ; sa force dépend de la deuxième prémisse.",
    },
    {
      id: "e09", niveau: 2, notions: ["kasb-jeune"], type: "qcm",
      question: "Quelle est l'objection récurrente contre le *kasb* du jeune Rāzī ?",
      options: [
        o("Le terme n'a pas de référent réel : il nomme l'accord de trois thèses sans rien ajouter.", "Si le pouvoir humain n'a aucun effet, l'acquisition n'ajoute rien à la contrainte pure.", true),
        o("Il attribue à l'homme la création de l'acte.", "C'est l'inverse : le kasb refuse toute efficacité au pouvoir humain."),
        o("Il nie la responsabilité de l'homme.", "Il vise au contraire à la fonder."),
        o("Il suppose un pouvoir pré-éternel de l'homme.", "Seul le pouvoir de Dieu est pré-éternel."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["kasb-jeune"], type: "qcm",
      question: "Que désigne le mot *kasb* dans le commentaire de Rāzī sur Coran 2:202 ?",
      options: [
        o("Ce que l'homme atteint par son acte : son profit.", "Rāzī le lit comme une conséquence de l'acte pour l'agent.", true),
        o("Un lien métaphysique entre le pouvoir humain et l'acte divin.", "Ce sens technique n'apparaît que dans les vieux livres de kalām."),
        o("La création de l'acte par l'homme.", "Le mot ne dit rien de la création."),
        o("L'ordre habituel (ʿāda) de Dieu.", "L'ʿāda est la régularité maintenue par Dieu, autre notion."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["potentialite"], type: "vraifaux",
      affirmation: "Si « pouvoir » désigne l'aptitude des organes, il se rapporte aussi bien à l'exécution qu'à l'omission de l'acte.",
      juste: true,
      pourquoi: "L'aptitude est la même quel que soit l'acte ; seul le pouvoir actif, joint au motif décisif, ne se rapporte qu'à un seul acte.",
    },
    {
      id: "e12", niveau: 2, notions: ["atomes"], type: "qcm",
      question: "Laquelle de ces thèses ne peut pas être attribuée au Rāzī tardif ?",
      options: [
        o("Le pouvoir est un accident qui ne dure qu'un instant.", "C'est la thèse du jeune Rāzī ashʿarite.", true),
        o("Le pouvoir est l'aptitude des organes et l'équilibre des humeurs.", "C'est sa définition dans les Maʿālim."),
        o("Pouvoir et motif nécessitent l'acte.", "C'est sa thèse centrale."),
        o("L'homme est contraint sous l'apparence d'un agent volontaire.", "C'est sa formule du déterminisme."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["dilemme"], type: "qcm",
      question: "Dans le dilemme de Rāzī, que devient le choix si pouvoir et motif réunis ne nécessitent pas l'acte ?",
      options: [
        o("Il se fait par pur hasard, sans raison : ce n'est pas davantage l'œuvre de l'agent.", "Répétée à l'identique, la situation donnerait tantôt un côté, tantôt l'autre sans rien qui les distingue.", true),
        o("Il devient parfaitement libre.", "Rāzī refuse d'identifier absence de nécessité et liberté."),
        o("Il est créé par l'homme seul.", "Cela ne répond pas à la difficulté : d'où vient la différence ?"),
        o("Il est nécessité par la science divine.", "C'est le second argument de la prédestination, non la seconde branche du dilemme."),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["connaissance"], type: "qcm",
      question: "Dans le « mystère » du Tafsīr, quelle prémisse sert à prouver Dieu, et laquelle à prouver la prophétie ?",
      options: [
        o("Dieu : tout possible a besoin d'un prépondérant (donc jabr) ; prophétie : commandements et rétribution n'ont de sens que si l'homme est responsable.", "Les deux preuves reposent sur des principes qui se contredisent.", true),
        o("Dieu : l'homme est responsable ; prophétie : tout possible a besoin d'un prépondérant.", "C'est l'inverse."),
        o("Les deux reposent sur la responsabilité humaine.", "Alors il n'y aurait pas de conflit."),
        o("Les deux reposent sur le principe de prépondérance.", "Alors non plus."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["causes-naturelles"], type: "qcm",
      question: "Pourquoi Rāzī dit-il que l'agent est *mukhtār* ?",
      options: [
        o("Parce que l'acte ne se produit que lorsque l'agent le conçoit comme bon (*khayr*) : la racine est celle du bien.", "L'accent passe de « pouvoir faire autrement » à « trouver bon ».", true),
        o("Parce qu'il peut indifféremment faire ou ne pas faire.", "C'est ce que nie Rāzī."),
        o("Parce que Dieu lui laisse le choix.", "Selon Rāzī, Dieu crée aussi les motifs."),
        o("Parce que l'agent est une cause naturelle.", "Rāzī distingue au contraire l'agent volontaire de la cause naturelle."),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["quatre-theories"], type: "qcm",
      question: "Quelle théorie dit que le pouvoir humain « assiste » (*muʿīn*) le pouvoir divin sans produire l'acte seul ?",
      options: [
        o("Celle d'Abū Isḥāq al-Isfarāʾinī.", "Deuxième famille : combinaison de pouvoirs.", true),
        o("Celle d'al-Ashʿarī.", "Il refuse tout effet au pouvoir humain."),
        o("Celle d'Abū l-Ḥusayn al-Baṣrī.", "Il est rangé avec ceux pour qui l'acte naît du pouvoir et du motif."),
        o("Celle d'Ibn al-Malāḥimī.", "Il défend l'autonomie et le choix."),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["dilemme"], type: "validite",
      premisses: ["p → q", "¬p → r", "q → ¬s", "r → ¬s"],
      conclusion: "¬s",
      consigne: "p : pouvoir et motif nécessitent l'acte ; q : l'acte est déterminé (jabr) ; r : l'acte est dû au hasard ; s : il existe un libre choix indéterministe. Le dilemme est-il valide ?",
      explication: "Si p, alors q, donc ¬s ; si ¬p, alors r, donc ¬s. Dans les deux cas ¬s : argument valide. Sa force dépend des prémisses, surtout de ¬p → r.",
    },
    {
      id: "e18", niveau: 3, notions: ["dilemme"], type: "validite",
      premisses: ["p → q", "r → ¬q"],
      conclusion: "r → ¬p",
      consigne: "p : l'agent est tenu d'agir ; q : il hésite entre plusieurs motifs ; r : il est motivé de façon contraignante. L'objection de l'hésitation est-elle valide ?",
      explication: "Si r, alors ¬q ; or p → q, donc ¬p. Valide ; Rāzī n'en conteste pas la forme mais la seconde prémisse (les motifs mobiles permettent l'hésitation).",
    },
    {
      id: "e19", niveau: 3, notions: ["regression"], type: "validite",
      premisses: ["p → q", "¬q", "¬p → r", "r → ¬s"],
      conclusion: "¬s",
      consigne: "p : toute volition est voulue par une volition antérieure ; q : régression infinie ; r : une volition apparaît sans avoir été voulue ; s : l'agent est l'auteur ultime de son acte.",
      explication: "Par modus tollens ¬q donne ¬p ; ¬p donne r ; r donne ¬s. Valide.",
    },
    {
      id: "e20", niveau: 3, notions: ["cause-complete"], type: "validite",
      premisses: ["(p ∧ q) → r", "p"],
      conclusion: "r",
      consigne: "p : l'agent a le pouvoir ; q : un motif prépondérant est présent ; r : l'acte a lieu. Conclure de la présence du pouvoir à l'acte est-il valide ?",
      explication: "Non : p vrai, q faux, r faux rend les prémisses vraies et la conclusion fausse. Le pouvoir seul ne suffit pas ; il faut le motif.",
    },
    {
      id: "e21", niveau: 3, notions: ["potentialite"], type: "validite",
      premisses: ["p → q", "r", "q → ¬r"],
      conclusion: "¬p",
      consigne: "p : le pouvoir est simultané à l'acte ; q : l'homme assis n'a pas le pouvoir de se lever ; r : il l'a. L'objection d'Ibn Sīnā est-elle valide ?",
      explication: "Valide (modus tollens). Rāzī lui reproche d'employer « pouvoir » en deux sens : aptitude dans une prémisse, pouvoir actif dans l'autre.",
    },
    {
      id: "e22", niveau: 3, notions: ["volonte-divine"], type: "validite",
      premisses: ["s → t", "t → r", "¬r"],
      conclusion: "¬s",
      consigne: "s : on pose en Dieu une volonté ; t : on la conçoit par analogie avec l'inclination naturelle ; r : cette inclination est concevable en Dieu. L'argument des Maṭālib est-il valide ?",
      explication: "Enchaînement s → t → r, puis ¬r donne ¬s. Valide ; les prémisses substantielles sont t → r et ¬r.",
    },
    {
      id: "e23", niveau: 3, notions: ["observable"], type: "validite",
      premisses: ["p", "p → (q ∨ s)", "q → r", "s → t", "¬t"],
      conclusion: "r",
      consigne: "L'objection muʿtazilite du monde éternel : p l'analogie vaut ; q tout ce qu'exige l'agence divine est éternel ; s une partie est apparue ; r le monde est éternel ; t régression infinie.",
      explication: "De p on tire q ∨ s ; ¬t écarte s ; reste q, donc r. Valide.",
    },
    {
      id: "e24", niveau: 3, notions: ["volonte-decisive"], type: "qcm",
      question: "Que veut dire, avec Ibn Sīnā, que la cause finale est la cause efficiente de la causalité de la cause efficiente ?",
      options: [
        o("L'agent ne passe de la puissance à l'acte que lorsqu'il se représente un bénéfice : cette représentation est ce qui le meut.", "L'animal capable d'aller à droite ou à gauche n'agit qu'une fois le but représenté.", true),
        o("Le bénéfice existant déjà agit sur l'agent.", "Le but n'existe pas encore : c'est sa représentation qui agit."),
        o("L'agent choisit son but sans cause.", "Rāzī affirme l'inverse."),
        o("La cause efficiente produit la cause finale.", "L'ordre est renversé."),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["regression"], type: "qcm",
      question: "Pourquoi les motifs que l'agent suscite lui-même ne suffisent-ils pas à fonder sa liberté selon Rāzī ?",
      options: [
        o("Parce que cette suscitation suppose elle-même un motif, et qu'il faut s'arrêter à un motif que Dieu crée d'emblée.", "Sans cela, la régression des motifs serait infinie.", true),
        o("Parce que l'introspection ne les révèle pas.", "Rāzī dit que l'introspection les révèle avec évidence."),
        o("Parce qu'ils sont toujours inconscients.", "Il distingue précisément ceux que l'agent sait susciter."),
        o("Parce que Dieu les interdit.", "Il s'agit d'un argument logique, non d'une interdiction."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["causes-naturelles"], type: "qcm",
      question: "Quelle différence Rāzī invoque-t-il entre agent volontaire et cause naturelle, outre la mobilité des motifs ?",
      options: [
        o("L'agent volontaire connaît son effet, et la connaissance de l'acte futur peut faire partie de sa cause.", "Une cause naturelle ignore ce qu'elle produit.", true),
        o("L'agent volontaire n'est pas nécessité.", "Rāzī soutient qu'il l'est."),
        o("La cause naturelle choisit entre contraires.", "C'est le contraire."),
        o("L'agent volontaire n'a pas de cause.", "Il a un motif, donc une cause."),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["predestination"], type: "vraifaux",
      affirmation: "Pour Rāzī, l'homme agit sans que sa volonté soit déterminée, mais conformément à elle : il n'est donc pas contraint.",
      juste: false,
      pourquoi: "L'homme agit bien selon sa volonté, ce qui le distingue du jabr strict ; mais cette volonté est elle-même nécessairement produite par des motifs que Dieu crée : il est « contraint sous l'apparence d'un agent volontaire ».",
    },
    {
      id: "e28", niveau: 4, notions: ["observable"], type: "qcm",
      question: "Pourquoi la seconde réponse de Rāzī à l'objection du monde éternel est-elle jugée insuffisante ?",
      options: [
        o("Les muʿtazilites répondent qu'une volonté pré-éternelle non causée exigerait une création pré-éternelle.", "Rien ne retiendrait l'effet : le dilemme revient.", true),
        o("Elle nie que la volonté humaine soit temporelle.", "Elle l'affirme au contraire."),
        o("Elle suppose que Dieu a une cause.", "Elle pose la volonté divine sans cause."),
        o("Elle est la même que la première.", "La première invoque le coût pour la preuve du Créateur."),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["volonte-divine"], type: "qcm",
      question: "Quel grief Ibn Taymiyya adresse-t-il à Rāzī à propos des falāsifa ?",
      options: [
        o("Incapable de leur répondre avec les principes de ses compagnons, il serait passé de leur côté.", "C'est le grief du « passage aux falāsifa ».", true),
        o("D'avoir nié l'existence de Dieu.", "Ce n'est pas son grief."),
        o("D'avoir défendu le kasb.", "Rāzī l'a abandonné."),
        o("D'avoir soutenu l'autonomie humaine.", "Il lui reproche plutôt de suivre une voie muʿtazilite et jahmite."),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["predestination"], type: "qcm",
      question: "Comment Rāzī se situe-t-il par rapport au *jabr* ?",
      options: [
        o("Si jabr veut dire production nécessaire de l'acte par le motif, c'est sa position ; si c'est nier que l'homme agisse selon sa volonté, il refuse.", "Il distingue plusieurs déterminismes.", true),
        o("Il le rejette toujours en entier.", "Il en accepte le premier sens."),
        o("Il l'accepte toujours en entier.", "Il refuse le second sens."),
        o("Il n'en parle jamais.", "Il en parle dans l'Iʿtiqādāt et les Manāqib."),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["ijmal"], type: "validite",
      premisses: ["p → ¬r", "¬p → ¬q", "q", "r"],
      conclusion: "⊥",
      consigne: "p : les actes mauvais sont créés par Dieu ; q : Dieu est grand en pouvoir ; r : il est grand en sagesse. Les quatre énoncés sont-ils contradictoires (conclusion ⊥) ?",
      explication: "q avec ¬p → ¬q donne p ; p avec p → ¬r donne ¬r, contre r. L'ensemble est contradictoire : aucune des deux explications ne maintient les deux attributs.",
    },
    {
      id: "e32", niveau: 4, notions: ["connaissance"], type: "validite",
      premisses: ["p", "q", "p → ¬q"],
      conclusion: "⊥",
      consigne: "p : tout possible a besoin d'un prépondérant nécessitant ; q : l'homme est responsable ; p → ¬q : le premier exclut le second. Le « mystère » du Tafsīr est-il une contradiction ?",
      explication: "De p et p → ¬q on tire ¬q, contre q. L'ensemble est contradictoire, d'où la suspension de Rāzī.",
    },
    {
      id: "e33", niveau: 4, notions: ["creation-actes"], type: "qcm",
      question: "Pour qui l'harmonisation de Rāzī entre preuve rationnelle et preuve coranique fait-elle disparaître la contradiction ?",
      options: [
        o("Seulement pour qui soutient que la combinaison pouvoir plus motif implique l'acte.", "Sans cette thèse, attribution réelle des actes et décret divin restent opposés.", true),
        o("Pour tout le monde.", "Elle dépend d'une thèse que beaucoup refusent."),
        o("Pour les seuls muʿtazilites.", "Ils refusent la nécessité de l'acte."),
        o("Pour qui nie le décret.", "Elle affirme le décret."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["ijmal"], type: "qcm",
      question: "Pourquoi, selon Rāzī, faut-il pour la foule des croyants la méthode de l'*ijmāl* ?",
      options: [
        o("Un appel universel n'est efficace que par cette méthode : croire en bloc la grandeur de Dieu en pouvoir et en sagesse.", "Le texte est correct et l'enquête sur le conflit apparent est déconseillée.", true),
        o("Parce que la foule est incapable de croire.", "Il ne le dit pas."),
        o("Parce que le texte est faux.", "Il dit que le texte est correct."),
        o("Parce que les savants s'y refusent.", "Il parle d'un niveau de discours, non d'un refus."),
      ],
    },
    {
      id: "e35", niveau: 5, notions: ["psychologique"], type: "qcm",
      question: "Que peut la discipline, selon Rāzī, sur un homme à la nature vile ?",
      options: [
        o("Le faire s'abstenir de ses actes sans changer sa nature ; s'il s'abandonne, il y revient.", "La discipline gouverne les actes, non l'essence.", true),
        o("Transformer son essence.", "Rāzī la tient pour immuable."),
        o("Rien du tout, même sur les actes.", "Il admet l'abstention."),
        o("Changer son tempérament et donc son essence.", "Le tempérament change, non l'essence."),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["creation-actes"], type: "qcm",
      question: "Quelle question ouverte la théorie tardive de Rāzī pose-t-elle à l'ashʿarisme ?",
      options: [
        o("Confirme-t-il seulement le décret (qaḍāʾ), non plus la création directe (khalq) de chaque acte ?", "Faire de pouvoir plus motif la cause de l'acte entame l'occasionnalisme.", true),
        o("A-t-il nié l'existence de Dieu ?", "Non."),
        o("A-t-il adopté la théorie des états (aḥwāl) ?", "Sujet étranger à ce chapitre."),
        o("A-t-il défendu le kasb jusqu'au bout ?", "Il l'a abandonné."),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["psychologique"], type: "vraifaux",
      affirmation: "Le déterminisme radical du bienheureux et du malheureux vaut, selon Rāzī, pour toutes les âmes, sans degré intermédiaire.",
      juste: false,
      pourquoi: "Il ne vaut que pour les extrémités de l'échelle d'excellence psychologique ; aux degrés intermédiaires, la perfection peut être améliorée dans la mesure que permet l'essence de l'âme.",
    },
    {
      id: "e38", niveau: 5, notions: ["volonte-divine"], type: "qcm",
      question: "Quelle incohérence Rāzī reproche-t-il à Abū l-Ḥusayn al-Baṣrī ?",
      options: [
        o("Face aux falāsifa, il dit que l'action ne dépend pas du motif ; face aux muʿtazilites, qu'elle en dépend.", "Deux discours selon l'interlocuteur : le principe de prépondérance est employé et nié.", true),
        o("Il nie toute causalité.", "Il admet la causalité du motif."),
        o("Il défend le kasb et le rejette.", "Ce n'est pas le reproche."),
        o("Il enseigne que Dieu n'a pas de volonté.", "C'est une thèse de Rāzī lui-même dans les Maṭālib."),
      ],
    },
  ],
};
