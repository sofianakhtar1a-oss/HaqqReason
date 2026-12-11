import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const ameVolonteIslam: Chapitre = {
  id: "ame-volonte-islam",
  titre: "Âme et volonté dans la tradition islamique",
  resume:
    "Ce qu'est l'homme selon Rāzī (physicalisme du kalām, puis âme rationnelle comme « je »), les essences et les facultés de l'âme, la psychologie avicennienne de la prophétie et son rejet par Rāzī, l'homme volant d'Avicenne, puis la volonté comme faculté : irāda, pouvoir (qudra) et incapacité (ʿajz), motif (dāʿī), choix et détermination, chez ʿAbd al-Jabbār, Rāzī, al-Ījī et Ibn Kemāl.",
  notions: [
    { id: "vocabulaire", nom: "Vocabulaire de l'âme : nafs, rūḥ, ʿaql, qalb, jism ; les états de la nafs dans le Coran" },
    { id: "physicalisme", nom: "Le physicalisme du kalām classique : l'homme comme corps ou noyau de parties essentielles (ajzāʾ aṣliyya)" },
    { id: "dualisme", nom: "Le dualisme de Rāzī : l'âme rationnelle comme « je », ses arguments et ses étapes" },
    { id: "lien", nom: "Le lien de l'âme et du corps : instrument (āla), exil (ghurba), contrôle (tadbīr), composition de l'homme" },
    { id: "essences", nom: "La diversité des âmes : trois théories (Abū Bakr al-Rāzī, Ibn Sīnā, Fakhr al-Dīn)" },
    { id: "facultes", nom: "Les facultés de l'âme : division avicennienne, thèse de l'unité de l'âme chez Rāzī, shahwa et ghaḍab" },
    { id: "prophetie", nom: "La psychologie de la prophétie chez Ibn Sīnā : imagination, intuition (ḥads), Intellect actif" },
    { id: "revelation", nom: "Le rejet de Rāzī : parole de Dieu reçue par Gabriel, trois hypothèses, émanation prophétique" },
    { id: "homme-volant", nom: "L'homme volant d'Avicenne, ses lectures et ses usages (Rāzī, Abū Bakr al-Rāzī)" },
    { id: "volonte", nom: "La volonté (irāda) : définition, distinctions avec désir, souhait, croyance, savoir ; volonté divine et volonté humaine" },
    { id: "action", nom: "Les conditions de l'action : pouvoir et savoir (ʿAbd al-Jabbār), volonté et savoir (al-Ījī)" },
    { id: "motif", nom: "Le motif (dāʿī) : théorie, objections (doigt, dormeur), facteurs internes et externes" },
    { id: "pouvoir", nom: "Le pouvoir humain (qudra) et l'incapacité (ʿajz) : définitions, débats (Ashʿarī, Bishr, Rāzī)" },
    { id: "choix", nom: "Choix et détermination : Ibn Kemāl, la double lecture, ce que la psychologie apporte au débat" },
    { id: "lexique", nom: "Vocabulaire moderne du vouloir (Alphonse) et triade vouloir-savoir-pouvoir" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "razi-realite-homme",
      titre: "Rāzī : la réalité de l'homme",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qu'un être humain : un corps, un corps animé, une âme qui se sert d'un corps ? La tradition islamique de langue arabe a répondu de plusieurs façons, et l'un de ses plus grands penseurs, Fakhr al-Dīn al-Rāzī (vers 1149-1210), a changé de position, ou du moins de formulation, au fil de son œuvre. Il juge la question de la **réalité de l'homme** (*ḥaqīqat al-insān*) extrêmement difficile, et il s'étonne qu'une chose aussi proche de nous soit à ce point obscure (*al-Maṭālib al-ʿāliya*, vol. 1).",
        },
        {
          b: "p",
          t: "Ce chapitre suit une ligne : l'âme et ses facultés (sections 1 et 2), la prophétie comme cas limite de la psychologie (3), l'expérience de pensée de l'homme volant (4), puis la **volonté** comme faculté de cette âme, avec son pouvoir et son motif (5 à 7). Trois frontières. Le dualisme comme thèse générale (Platon, Descartes), l'hylémorphisme et la survie sont exposés dans le chapitre « Âme, corps et dualisme » : on n'y revient pas. La liberté et la contrainte (*jabr*, *ikhtiyār*, *kasb*) ont leurs chapitres dans le domaine « Philosophie de la nature » : « Contrainte et choix : positions et débats ottomans », « La théorie de l'action humaine de Rāzī » et « Al-Ījī : kasb, motif et responsabilité ». Les théories morales de Rāzī sont dans le domaine « Morale et métaéthique », en particulier « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action ».",
        },
        {
          b: "piege",
          titre: "Deux Rāzī",
          t: "Abū Bakr Muḥammad b. Zakariyyā al-Rāzī (Rhazès, vers 865-925), médecin et philosophe, et Fakhr al-Dīn al-Rāzī (vers 1149-1210), théologien ashʿarite et commentateur du Coran, sont deux personnes distinctes, séparées de plus de deux siècles. Ce chapitre parle surtout du second, et cite le premier comme l'un de ses interlocuteurs. Quand « Rāzī » est écrit seul, il s'agit de Fakhr al-Dīn.",
        },
        { b: "h", t: "Les mots de l'âme" },
        {
          b: "cartes",
          items: [
            { titre: "*Nafs*", t: "Le mot le plus large : le soi, la personne (« toute âme goûtera la mort », Coran 3:185), et, dans la psychologie savante, l'âme comme principe de la vie et de la pensée. Les moralistes y voient aussi le siège des penchants. Le même mot sert à dire « moi-même » (*nafsī*)." },
            { titre: "*Rūḥ*", t: "Le souffle, l'esprit. Dans le Coran, c'est ce que Dieu insuffle dans l'homme façonné et aussi l'Esprit fidèle qui descend sur le Prophète. Les théologiens se sont demandé si le *rūḥ* est le même que la *nafs* ; la question est ouverte et divise les écoles (voir plus bas)." },
            { titre: "*ʿAql*", t: "L'intellect, la raison. Chez Rāzī, c'est le nom de l'âme considérée en elle-même, la *nafs* étant son nom en rapport avec le corps (*Mabāḥith* II)." },
            { titre: "*Qalb*", t: "Le cœur : à la fois l'organe et le lieu de la compréhension, des intentions et des motifs. Quand les textes disent qu'un motif « naît dans le cœur », ils parlent de l'âme qui agit, non du muscle." },
            { titre: "*Jism* et *badan*", t: "Le corps. *Jism* est le terme du kalām (un composé d'atomes ou de parties) ; *badan* désigne le corps vivant d'une personne." },
          ],
        },
        {
          b: "p",
          t: "Le Coran ne définit pas la *nafs* ; il décrit ses états, et la tradition en a tiré une typologie. Le verset 12:53 donne la *nafs* qui incite au mal (*ammāra bi-l-sūʾ*), la sourate 75 la *nafs* qui se blâme (*lawwāma*), la sourate 89 la *nafs* apaisée (*muṭmaʾinna*) :",
        },
        {
          b: "rem",
          titre: "Trois états de la nafs",
          t: [
            "« وَمَآ أُبَرِّئُ نَفْسِىٓ إِنَّ ٱلنَّفْسَ لَأَمَّارَةٌۢ بِٱلسُّوٓءِ إِلَّا مَا رَحِمَ رَبِّىٓ إِنَّ رَبِّى غَفُورٌ رَّحِيمٌ » (Coran 12:53). Traduction : « Je ne prétends pas disculper mon âme : l'âme incite certes au mal, sauf celle que mon Seigneur a prise en miséricorde. Mon Seigneur est pardonnant et miséricordieux. »",
            "« وَلَآ أُقْسِمُ بِٱلنَّفْسِ ٱللَّوَّامَةِ » (Coran 75:2). Traduction : « Et je jure par l'âme qui se blâme. »",
            "« يَٰٓأَيَّتُهَا ٱلنَّفْسُ ٱلْمُطْمَئِنَّةُ ٱرْجِعِىٓ إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً » (Coran 89:27-28). Traduction : « Ô âme apaisée ! Retourne vers ton Seigneur, satisfaite et agréée. »",
            "Les trois états ne sont pas trois âmes : les auteurs les lisent comme trois degrés d'une même réalité, selon qu'elle cède à ses penchants, s'en repent ou s'est stabilisée. Le verset 91:7-10 la montre à la fois façonnée par Dieu et responsable de son sort : « وَنَفْسٍ وَمَا سَوَّىٰهَا فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَىٰهَا قَدْ أَفْلَحَ مَن زَكَّىٰهَا وَقَدْ خَابَ مَن دَسَّىٰهَا » (Coran 91:7-10). Traduction : « Et par l'âme et par Celui qui l'a harmonieusement façonnée, et lui a inspiré son dérèglement et sa piété ! A réussi celui qui la purifie ; a échoué celui qui l'étouffe. »",
          ],
        },
        {
          b: "rem",
          titre: "Le rūḥ insufflé",
          t: [
            "« فَإِذَا سَوَّيْتُهُۥ وَنَفَخْتُ فِيهِ مِن رُّوحِى فَقَعُوا۟ لَهُۥ سَٰجِدِينَ » (Coran 15:29). Traduction : « Quand je l'aurai façonné et que j'aurai insufflé en lui de mon esprit, tombez alors prosternés devant lui. »",
            "Le verset distingue deux temps : le façonnement du corps, puis l'insufflation du *rūḥ*. Les partisans de l'âme séparée y lisent un appui, les physicalistes du kalām un langage figuré qui n'établit pas une substance distincte. Le verset 17:85 et la question « *rūḥ* ou *nafs* » sont déjà traités dans « Âme, corps et dualisme » ; ici, on suit ce que Rāzī en fait.",
          ],
        },
        { b: "h", t: "Première position : l'homme est ce corps" },
        {
          b: "def",
          titre: "parties essentielles (ajzāʾ aṣliyya)",
          t: [
            "Dans le kalām classique, la **réalité de l'homme** est physique : tout le corps change, car on mange, on grandit, on perd des cellules ou des chairs, mais il y a dans le corps des **parties essentielles** (*ajzāʾ aṣliyya*) qui ne cessent pas d'exister et que rien ne remplace. Ce noyau constant est ce que « homme » désigne ; le reste est surajouté et renouvelable.",
            "Rāzī expose cette thèse comme sienne dans plusieurs œuvres : dans *al-Ishāra* (parties essentielles), et dans *Nihāyat al-ʿuqūl*, où la réalité de l'homme n'est rien d'autre que ce corps, cette structure (*hādhihi l-bunya, hādhā l-badan*). On la retrouve dans *Uṣūl al-dīn* et dans *al-Maḥṣūl*.",
          ],
        },
        {
          b: "p",
          t: "La thèse répond à une question d'identité : qu'est-ce qui reste le même quand le corps se renouvelle, puisqu'on dit qu'un homme est le même à vingt et à soixante ans ? Elle s'accorde avec la théologie de la résurrection, où c'est « le même » homme qui est rendu à la vie. Elle a pour elle la simplicité (aucune substance invisible à supposer), contre elle une difficulté : comment les parties essentielles, matérielles, portent-elles la pensée et la conscience de soi ? Cette difficulté, déjà celle des physicalismes modernes, est discutée dans « Identité, fonctionnalisme et causalité mentale ». L'expérience de pensée de l'homme volant (section 4) sera l'un des arguments du camp adverse.",
        },
        { b: "h", t: "Le tournant dualiste" },
        {
          b: "p",
          t: "Sous l'influence des philosophes (*falāsifa*) et des soufis, Rāzī abandonne le physicalisme du kalām classique : l'homme possède une **âme non physique**. Dans ce nouveau cadre, le plaisir intellectuel, la perfection morale et théorique, et un au-delà spirituel (en plus de l'au-delà corporel) deviennent des fins viables. Le point d'arrivée est net : **en essence, l'homme est uniquement son âme rationnelle**, qui est la référence véritable du mot « je » ; le corps lui est accidentel (*Kitāb al-nafs*). En elle-même, cette âme est un intellect (*ʿaql*) ; on l'appelle *nafs* en rapport avec le corps. Le corps est le lieu où s'exercent les aspects non rationnels de l'homme.",
        },
        {
          b: "p",
          t: "Rāzī ne prétend pas innover contre la tradition. Il cite volontiers des savants sunnites antérieurs, pour montrer que cette doctrine n'est ni hétérodoxe ni irrationnelle. Voici qui, selon lui, soutient l'âme séparée (*mujarrad*) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les philosophes (*falāsifa*) et la plupart des soufis", t: "L'âme est une substance spirituelle qui anime le corps et s'en sert comme d'un outil." },
            { titre: "Des sunnites", t: "Al-Ghazālī (mort en 1111), al-Rāghib al-Iṣfahānī (début du XIe siècle) et al-Ḥalīmī (mort en 1012)." },
            { titre: "Des muʿtazilites", t: "Muʿammar b. ʿAbbād (mort vers 830) et, selon Rāzī, Abū Zayd al-Dabūsī (mort en 1039)." },
            { titre: "Des chiites", t: "Al-Nawbakhtī (début du Xe siècle), Muḥammad b. al-Nuʿmān, c'est-à-dire al-Mufīd (mort en 1022), et les akhbārīs." },
            { titre: "Des karrāmites", t: "Abū l-Haysam, un auteur de cette école." },
            { titre: "Les chrétiens et les partisans de la réincarnation", t: "Rāzī les range aussi parmi les défenseurs d'une âme séparée du corps, et pour les seconds d'une âme qui passe d'un corps à un autre." },
          ],
        },
        {
          b: "rem",
          titre: "Le parcours de Rāzī : une chronologie à prendre avec réserve",
          t: [
            "Les œuvres de Rāzī sont difficiles à dater, et les études ne s'accordent pas sur l'ordre exact. On retient ces étapes, d'après les études sur Rāzī. (0) Dans plusieurs écrits (voir plus haut), il expose le physicalisme du kalām comme sa propre thèse. (1) Il soutient l'âme séparée mais juge faibles les preuves d'Ibn Sīnā (*Mabāḥith* II, et son commentaire des *Ishārāt*). (2) Dans d'autres écrits (*Maʿālim*, *Arbaʿīn*), il tient l'âme pour ni le corps ni une substance séparée, mais « une substance corporelle subtile et lumineuse existant dans ce corps » : thèse de Naẓẓām, de certains ashʿarites dont al-Juwaynī, qu'il attribue aussi à Thābit b. Qurra. (3) À partir du *Tafsīr*, il revient à l'âme séparée. (4) Dans les *Maṭālib*, la discussion la plus approfondie : il réfute les preuves d'Ibn Sīnā, de Miskawayh (mort en 1030) et d'Abū l-Barakāt al-Baghdādī, propose une version modifiée d'un argument d'Ibn Sīnā, et réfute le physicalisme (voir aussi sa *Risāla fī l-nafs*).",
            "Retiens deux choses. Le dualisme de Rāzī est tardif et argumenté, non hérité sans examen. Et sa position intermédiaire (une substance corporelle subtile) montre que « corps » et « âme » ne sont pas pour lui deux blocs : il y a des degrés de subtilité dans la matière même, ce que la distinction moderne « matière/esprit » masque.",
          ],
        },
        { b: "h", t: "Un argument tiré d'un hadith" },
        {
          b: "p",
          t: "Dans la *Risāla fī l-nafs*, Rāzī commente la parole rapportée « celui qui connaît son âme (*nafs*) connaît son Seigneur » (*man ʿarafa nafsahu faqad ʿarafa rabbahu*). Plusieurs savants du ḥadīth jugent cette parole non établie comme hadith du Prophète : elle circule surtout dans la littérature soufie et philosophique, et il vaut mieux la présenter comme une sentence célèbre dont l'authenticité est contestée. Rāzī l'emploie comme point de départ d'un raisonnement, non comme une preuve de texte :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si la *nafs* dont parle cette sentence était le corps physique, quiconque connaît son corps connaîtrait pleinement son Seigneur.",
            "Or ce n'est pas le cas : chacun voit et connaît son propre corps, sans pour autant connaître pleinement son Seigneur.",
            "Donc la *nafs* dont il s'agit n'est pas le corps.",
          ],
        },
        {
          b: "p",
          t: "Rāzī attribue cette lecture à la plupart des savants et des théologiens, et il lui oppose celle des philosophes et des soufis : l'âme n'est ni le corps ni une chose physique, mais une substance spirituelle qui « émane » sur ce corps, l'anime et s'en sert comme d'un instrument pour acquérir les sciences. Perfectionnée, elle est prête à revenir en présence de Dieu. La forme logique est un *modus tollens*. Sa faiblesse tient à la prémisse 1, qui suppose qu'on tienne « connaître son corps » pour une connaissance de ce que l'âme est, ce qu'un physicaliste refusera ; et à l'authenticité de la sentence. L'argument vaut donc surtout comme une cohérence interprétative : si l'on tient la sentence pour un enseignement, elle s'accorde mieux avec la thèse de l'âme qu'avec celle du corps.",
        },
        { b: "h", t: "À quoi sert le corps ? L'âme et son instrument" },
        {
          b: "p",
          t: "Pourquoi une âme rationnelle serait-elle liée à un corps ? Rāzī répond par la finalité : l'âme **utilise le corps comme instrument** (*āla*) pour acquérir la connaissance et atteindre la perfection. Quand elle a acquis cette perfection, elle la garde après la mort, quitte son état d'**exil** (*ghurba*) et retourne à son **royaume originel** (*waṭan aṣlī*). Une âme déjà perfectionnée dans ce monde peut continuer à croître dans l'au-delà (*Ḥikmat al-mawt*, *Risāla fī l-nafs*).",
        },
        {
          b: "ex",
          titre: "Un outil et son ouvrier",
          t: "Un tailleur a besoin de ses ciseaux pour tailler, mais il n'est pas ses ciseaux ; si les ciseaux se cassent, il reste tailleur, et il s'en fournit d'autres. Pour Rāzī, l'âme est au corps ce que l'ouvrier est à son outil : elle en a besoin tant qu'elle apprend, elle ne s'y réduit pas. Le prix à payer est connu : comment l'outil et l'ouvrier agissent-ils l'un sur l'autre ? C'est le problème de l'interaction (voir « Âme, corps et dualisme », sections 2 et 3).",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La question n'est pas seulement de métaphysique. Si l'homme est une âme qui survit, la rétribution dans l'état intermédiaire (*barzakh*) et la perfection spirituelle de l'au-delà trouvent un sujet qui subsiste ; si l'homme est son corps, la résurrection est la remise en vie de ce même corps, et l'identité de l'homme à travers elle devient l'enjeu. Les deux thèses ont leurs défenseurs parmi les théologiens sunnites, et Rāzī lui-même les a successivement tenues : c'est une raison de ne pas faire du dualisme ou du physicalisme un critère d'orthodoxie.",
        },
        {
          b: "retenir",
          t: [
            "Pour Rāzī, la « réalité de l'homme » est d'abord le noyau des parties essentielles du corps (physicalisme du kalām), puis, dans ses œuvres tardives, l'âme rationnelle, référence du « je », dont le corps est l'instrument.",
            "*ʿAql* est le nom de l'âme en elle-même, *nafs* son nom en rapport avec le corps.",
            "Rāzī cite de nombreux savants sunnites, chiites, muʿtazilites et autres pour montrer que l'âme séparée n'est ni hétérodoxe ni irrationnelle.",
            "L'argument de la sentence « celui qui connaît son âme… » est un *modus tollens*, mais l'authenticité de la sentence est contestée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "essences-facultes",
      titre: "Essences et facultés de l'âme",
      blocs: [
        { b: "h", t: "Les âmes humaines sont-elles toutes de même essence ?" },
        {
          b: "p",
          t: "Si l'homme est une âme, une question de diversité se pose : un criminel et un saint, un génie et un simple d'esprit, ont-ils la même sorte d'âme, inégalement servie par leur corps et leur milieu, ou des âmes différentes en elles-mêmes ? Trois réponses sont en présence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Abū Bakr al-Rāzī, à la suite de Platon", t: "Les âmes des hommes et des animaux sont les mêmes ; ce sont leurs natures physiques qui diffèrent. La diversité est celle des corps." },
            { titre: "Ibn Sīnā, à la suite d'Aristote", t: "Les âmes animales sont physiques ; les âmes humaines sont toutes de même essence, non physique. Leurs différences éthiques tiennent aux dispositions du corps, c'est-à-dire aux humeurs (*Najāt* ; *Shifāʾ*, Physique)." },
            { titre: "Fakhr al-Dīn al-Rāzī, à la suite d'Abū l-Barakāt al-Baghdādī et des « spécialistes des talismans »", t: "Les âmes humaines varient dans leur **essence** même. La diversité est dans l'âme avant d'être dans le corps." },
          ],
        },
        {
          b: "p",
          t: "Rāzī avance pour sa thèse des arguments qu'il dit « inductifs » (*Maṭālib* vol. 7) : si l'on observe des personnes, on trouve que leurs capacités de perception et leurs traits de caractère sont largement indépendants de leurs conditions corporelles. L'argument est de nature empirique, donc révisable : on peut répondre qu'un corps et une histoire communs cachent des différences que l'observation ne mesure pas, ou, à l'inverse, qu'une différence de caractère peut tenir à des causes corporelles fines.",
        },
        {
          b: "p",
          t: "Dans ses œuvres ultérieures, Rāzī va plus loin, apparemment sous l'influence d'Abū l-Barakāt et de ces spécialistes : les âmes des planètes en mouvement (et peut-être celles des étoiles fixes) sont les causes ou sources des âmes humaines, contre les philosophes pour qui le producteur des âmes humaines est l'Intellect actif. Chaque âme planétaire (*rūḥ kawkabī*) a une essence distincte, qui détermine l'essence des âmes humaines qui en proviennent. Une âme planétaire peut être noble, vertueuse, ou vile, malveillante et stupide ; ces traits se retrouvent dans les âmes humaines correspondantes, dans leur essence et dans les effets qu'elles reçoivent au cours de la vie.",
        },
        {
          b: "ex",
          titre: "Deux inconnus qui se plaisent, ou se détestent d'emblée",
          t: "Cette théorie explique, selon Rāzī, l'**affinité ou l'hostilité spontanée** entre deux étrangers : deux personnes qui se rencontrent sans rien savoir l'une de l'autre se sentent parfois proches ou répugnantes parce que leurs âmes procèdent d'essences voisines ou opposées. Rāzī tient l'hypothèse pour plausible et l'estime vérifiée par l'expérience des spécialistes des talismans. Le lecteur d'aujourd'hui y verra une explication qui n'est pas éprouvée : l'impression de sympathie immédiate s'explique aussi par le physique, la voix, la ressemblance avec des proches, le contexte. La discussion est surtout utile pour voir ce que Rāzī cherche : une cause de la diversité des caractères qui ne soit ni le corps seul ni le hasard.",
        },
        { b: "h", t: "Les facultés de l'âme" },
        {
          b: "p",
          t: "Rāzī reprend la division des facultés d'Ibn Sīnā (*Shifāʾ*, Physique ; *Mabāḥith* II ; *Kitāb al-nafs*). Les trois niveaux d'Aristote (végétatif, sensitif, rationnel) y sont déjà ; voir « Âme, corps et dualisme », section 1.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Facultés végétatives", t: "Nutrition, croissance, reproduction." },
            { titre: "Facultés animales motrices", t: "L'**appétit** (*shahwa*), qui porte vers ce qui plaît ; l'**irascible** (*ghaḍab*), qui repousse ce qui nuit." },
            { titre: "Facultés animales perceptives", t: "Les cinq sens externes, et les facultés internes de perception (on y met d'ordinaire le sens commun, l'imagination, l'estimative, la mémoire)." },
            { titre: "Facultés rationnelles", t: "L'**intellect théorique** (connaître le vrai) et l'**intellect pratique** (diriger l'action) : par eux l'âme gouverne le corps." },
          ],
        },
        {
          b: "p",
          t: "L'écart de Rāzī avec Ibn Sīnā est notable. Pour Ibn Sīnā, les facultés animales, perceptives et motrices, s'exercent par des organes du corps : elles sont corporelles. Pour Rāzī, elles ne sont **ni corporelles ni physiques** : ce sont de purs **attributs de l'âme rationnelle elle-même**. Seules les facultés végétatives sont physiques (*Mabāḥith* II, *Kitāb al-nafs*, avec l'appui d'Abū l-Barakāt). C'est la thèse de l'**unité de l'âme** : l'âme n'est pas un empilement de principes, c'est une seule substance dont voir, désirer, s'irriter et comprendre sont des manières d'être. Elle a des conséquences profondes sur sa théorie de la connaissance, et sur l'éthique : les dispositions que prennent nos penchants s'imposent à l'âme tout entière, parce que ces facultés sont des attributs d'une seule substance.",
        },
        {
          b: "rem",
          titre: "Tension à signaler",
          t: "Rāzī dit à la fois que le corps est l'instrument de l'âme et le siège de ses aspects non rationnels, et que les facultés animales sont des attributs de l'âme et non du corps. On peut le concilier : le corps est l'instrument (pour l'exercice des sens, par exemple, il faut des yeux), mais la faculté de voir appartient à l'âme qui s'en sert. Les arguments de Rāzī pour cette thèse ne sont pas détaillés ici ; on s'en tient à sa portée.",
        },
        {
          b: "p",
          t: "À quoi servent ces facultés ? À la perfection de l'âme (acquérir la connaissance en percevant des particuliers, puis en abstrayant des conceptions), et au **bien-être du corps** : reconnaître ce qui est bénéfique et ce qui est nuisible, rechercher l'un et éviter l'autre, pour que le corps reste en état de remplir sa fonction d'instrument. D'où le mécanisme de la motivation, tel que Rāzī le décrit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme a **conscience** (*shuʿūr*) de ce qui lui convient (*mulāʾim*) ou lui est contraire (*munāfī*).",
            "Pour les perfections du corps et de la vie sociale, la conscience de l'agréable déclenche l'**appétit** (*shahwa*), qui cherche, et celle du désagréable l'**irascible** (*ghaḍab*), qui repousse.",
            "Pour la perfection de la connaissance, s'y ajoute le **désir ardent** (*shawq*) de progresser.",
          ],
        },
        {
          b: "p",
          t: "Il ne faut pas confondre cette théorie des penchants avec la volonté, qui sera analysée à la section 5 : l'appétit et l'irascible sont des tendances, la volonté (*irāda*) décide entre faire et ne pas faire.",
        },
        {
          b: "rem",
          titre: "Plaisir et douleur : des réalités évidentes",
          t: "Pour Rāzī, le plaisir et la douleur sont des réalités (*ḥaqīqī*, *thubūtī*) et font partie des connaissances les plus immédiates. Leurs essences sont simples : on ne peut les définir par autre chose, pas même, comme le fait Ibn Sīnā, par la perception de ce qui convient ou de ce qui ne convient pas. Pour Rāzī, définir le plaisir par la perception de ce qui convient revient à expliquer l'évident par du moins évident. L'étude de cette thèse est faite dans le chapitre « Rāzī : plaisir, douleur et pessimisme » (domaine « Morale et métaéthique »).",
        },
        {
          b: "retenir",
          t: [
            "Trois théories de la diversité des âmes : mêmes âmes, corps différents (Abū Bakr al-Rāzī) ; même essence d'âme humaine, tempéraments différents (Ibn Sīnā) ; essences d'âme différentes (Fakhr al-Dīn).",
            "Rāzī suit Ibn Sīnā pour la division des facultés (végétatives, animales, rationnelles), mais fait des facultés animales de purs attributs de l'âme rationnelle : seules les végétatives sont physiques.",
            "La *shahwa* et le *ghaḍab* sont des facultés motrices du désir et du rejet ; le *shawq* s'ajoute pour la perfection de la connaissance.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "prophetie-ame",
      titre: "Prophétie : l'âme du prophète et la révélation",
      blocs: [
        {
          b: "p",
          t: "La prophétie est le cas où la psychologie rencontre la révélation : comment un être humain reçoit-il une parole venue de Dieu ? Deux familles de réponses s'opposent, et Rāzī prend parti. Une précaution : la première réponse, celle d'Ibn Sīnā, est une **thèse philosophique** (*falsafī*) à comprendre, et non la croyance de la théologie sunnite ; elle est exposée ici dans ses propres termes. La preuve de la prophétie et la valeur de la vertu prophétique sont traitées dans « Rāzī perfectionniste : vertu, perfection et prophétie » (domaine « Morale et métaéthique »).",
        },
        { b: "h", t: "La psychologie de la prophétie chez Ibn Sīnā" },
        {
          b: "def",
          titre: "prophète selon Ibn Sīnā",
          t: [
            "Pour Ibn Sīnā (*Aḥwāl al-nafs* ; *Ithbāt al-nubuwwāt*), le **prophète** est un être humain dont les facultés psychologiques sont portées à une actualisation supérieure, sur deux plans : une **imagination parfaite et intense**, qui reçoit des formes intelligibles venues des âmes célestes et les présente en images ; un **intellect parfait** qui, par son contact avec l'Intellect actif, parvient à des conclusions de manière intuitive, sans syllogisme (c'est le *ḥads*, la saisie immédiate du moyen terme).",
            "On y ajoute souvent une troisième propriété : un pouvoir de l'âme sur la matière, qui rend compte des miracles.",
          ],
        },
        {
          b: "p",
          t: "Dans ce schéma, la **révélation** (*waḥy*) est l'**émanation** de causes supérieures vers les facultés du prophète. Le **message** (*risāla*) résulte de ce contact. L'ange que le prophète voit est une image formée par son imagination à partir de ce qu'elle reçoit. Ibn Sīnā ajoute que la prophétie est nécessaire à l'ordre de la cité, parce que les hommes ont besoin d'une loi qu'ils croient d'origine divine (*Shifāʾ*, Métaphysique, X).",
        },
        {
          b: "p",
          t: "Pour juger équitablement cette théorie, il faut voir ce qu'elle veut : un **mécanisme naturel** de la prophétie, qui n'en fait pas une invention d'un imposteur, mais l'accomplissement le plus haut d'une capacité humaine. Elle est cohérente avec la thèse que l'intellect humain accède aux vérités par l'union avec l'Intellect actif. Ce qu'elle laisse en suspens, c'est ce que la tradition sunnite estime essentiel : que la forme et le contenu de la parole viennent de Dieu et non de l'activité du prophète.",
        },
        { b: "h", t: "Rāzī : un rejet total" },
        {
          b: "p",
          t: "Rāzī rejette l'explication psychologique d'Ibn Sīnā (*Maṭālib* vol. 8 et vol. 7). La révélation ne résulte pas des facultés psychologiques du prophète : elle vient de l'**écoute directe de la parole de Dieu**, ou de sa réception par l'intermédiaire de **Gabriel** (Jibrīl). Contrairement à Ibn Sīnā pour qui les images viennent en partie de l'imagination et du jugement du prophète, **la forme et le contenu de l'Écriture sont totalement divins**. Gabriel reçoit le Coran sous la forme exacte où il le transmet (*Tafsīr*).",
        },
        {
          b: "rem",
          titre: "Les textes de cette discussion",
          t: [
            "« نَزَلَ بِهِ ٱلرُّوحُ ٱلْأَمِينُ عَلَىٰ قَلْبِكَ لِتَكُونَ مِنَ ٱلْمُنذِرِينَ » (Coran 26:193-194). Traduction : « L'Esprit fidèle est descendu avec lui, sur ton cœur, afin que tu sois parmi les avertisseurs. »",
            "« قُلْ مَن كَانَ عَدُوًّا لِّجِبْرِيلَ فَإِنَّهُۥ نَزَّلَهُۥ عَلَىٰ قَلْبِكَ بِإِذْنِ ٱللَّهِ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ وَهُدًى وَبُشْرَىٰ لِلْمُؤْمِنِينَ » (Coran 2:97). Traduction : « Dis : Quiconque est ennemi de Gabriel, c'est lui qui l'a fait descendre sur ton cœur, avec la permission de Dieu, confirmant ce qui l'a précédé, guidance et bonne nouvelle pour les croyants. »",
            "« وَمَا كَانَ لِبَشَرٍ أَن يُكَلِّمَهُ ٱللَّهُ إِلَّا وَحْيًا أَوْ مِن وَرَآئِ حِجَابٍ أَوْ يُرْسِلَ رَسُولًا فَيُوحِىَ بِإِذْنِهِۦ مَا يَشَآءُ إِنَّهُۥ عَلِىٌّ حَكِيمٌ » (Coran 42:51). Traduction : « Il n'appartient à aucun humain que Dieu lui parle, sinon par inspiration, ou de derrière un voile, ou en envoyant un messager qui inspire, avec Sa permission, ce qu'Il veut. Il est élevé et sage. »",
            "Le verset 42:51 distingue trois modes de la parole divine adressée à un humain. Les deux autres versets disent que l'Esprit fidèle a fait descendre le Coran « sur ton cœur » : c'est le point de départ du problème que Rāzī traite, la manière dont Gabriel reçoit ce qu'il transmet.",
          ],
        },
        {
          b: "p",
          t: "La difficulté est celle du kalām ashʿarite : la parole de Dieu est, selon cette école, un **sens éternel** (*kalām nafsī*, la parole intérieure) qui n'est ni lettres ni sons, tandis que les mots récités sont créés ; les arguments et les objections de cette thèse sont exposés dans « Langage, pensée, cognition et traduction » (domaine « Philosophie du langage »). Comment alors Gabriel a-t-il pu l'« entendre » dans le ciel et la faire descendre ? Rāzī propose, dans le *Tafsīr*, **trois hypothèses** :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu aurait créé pour Gabriel une oreille capable d'entendre Sa parole et une capacité de l'exprimer.",
            "Dieu aurait inscrit sur la Table préservée une écriture dans la composition exacte du Coran, que Gabriel aurait lue et mémorisée.",
            "Dieu aurait créé des sons distincts dans cette composition, reçus par Gabriel, et créé en lui la connaissance nécessaire qu'ils expriment le sens de cette parole éternelle.",
          ],
        },
        {
          b: "p",
          t: "Seule l'hypothèse 2 suppose que Gabriel lit un texte écrit ; les deux autres passent par l'audition. Aucune n'attribue la forme du Coran à l'imagination du prophète. L'enjeu apologétique est clair : Rāzī défend contre la psychologie avicennienne l'idée que le Coran est parole de Dieu dans sa lettre, tout en reconnaissant que la façon dont cette parole éternelle devient audible reste à expliquer.",
        },
        { b: "h", t: "Une autre conception : l'émanation de l'âme du prophète" },
        {
          b: "p",
          t: "Ailleurs, Rāzī développe une conception où l'âme du prophète joue un rôle sur les âmes imparfaites (*Tafsīr* ; *Maṭālib*). L'âme de Muḥammad était puissante, lumineuse, pure et radieuse ; quand il prie pour des gens, les effets de son pouvoir spirituel **émanent** (*fāḍa*) sur leurs âmes, qui seront illuminées, purifiées, transformées de l'obscurité à la lumière et de la corporéité à la spiritualité. Les commentateurs y voient l'écho d'une vieille vue gnostique ; on la retrouve chez les Ikhwān al-Ṣafāʾ (*Rasāʾil*, Xe siècle), pour qui des âmes parvenues à la perfection, séparées de leur corps, soutiennent (*taʾyīd*) les âmes imparfaites encore attachées à la matière pour qu'elles se complètent.",
        },
        {
          b: "piege",
          titre: "Émanation du prophète et émanation d'Ibn Sīnā : deux choses",
          t: "Le mot « émanation » (*fayḍ*) a ici deux emplois. Chez Ibn Sīnā, l'émanation va des causes supérieures vers le prophète et explique la révélation. Dans la conception rapportée ici, elle va du prophète vers des âmes imparfaites et explique son action de perfectionnement. La source distingue encore de cette conception l'effet du prophète par l'**enseignement**, qui est une autre voie. Ne les confonds pas.",
        },
        {
          b: "retenir",
          t: [
            "Ibn Sīnā explique la prophétie par une imagination parfaite et un intellect intuitif en contact avec l'Intellect actif ; la révélation est une émanation, et l'ange vu est une image produite par l'imagination du prophète.",
            "Rāzī rejette toute cette explication : la forme et le contenu du Coran sont divins ; Gabriel le reçoit tel qu'il le transmet.",
            "Pour la manière dont Gabriel reçoit une parole qui n'est ni lettres ni sons, Rāzī propose trois hypothèses : une oreille créée, une écriture sur la Table préservée, des sons créés avec la connaissance de leur sens.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "homme-volant",
      titre: "Avicenne et l'homme volant",
      blocs: [
        {
          b: "p",
          t: "L'**homme volant** est la plus célèbre expérience de pensée de la philosophie de langue arabe. Ibn Sīnā la présente dans le *Shifāʾ* (*De l'âme*, I, 1) et dans les *Ishārāt wa-l-tanbīhāt* (*Remarques et rappels*). Elle a une longue postérité : Rāzī s'en sert, la discute et la modifie ; la littérature récente (Marmura, 1986 ; Black, 2008 ; Hasse, 2000 ; Kaukua, 2015) en débat la nature et la portée.",
        },
        {
          b: "def",
          titre: "homme volant",
          t: "L'**homme volant** est un être imaginé créé adulte et parfait d'un seul coup, suspendu dans le vide, les yeux voilés, les membres écartés de sorte qu'ils ne se touchent pas, sans aucune perception de son corps ni du monde. Ibn Sīnā soutient qu'il affirmerait pourtant son existence, sans affirmer l'existence d'aucune partie de son corps. Il en conclut que **le soi** (*dhāt*) est distinct du corps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme volant affirme l'existence de son soi.",
            "Il n'affirme l'existence d'aucune partie de son corps.",
            "Ce dont il affirme l'existence n'est donc pas ce dont il n'affirme pas l'existence.",
            "Donc son soi n'est pas son corps.",
          ],
        },
        {
          b: "p",
          t: "Qu'est-ce que cette expérience prouve ? C'est la question disputée. Marmura souligne que le texte se présente comme un *rappel* (*tanbīh*), destiné à éveiller en nous la conscience de soi que nous avons toujours, plutôt que comme une démonstration formelle. Selon Kaukua et d'autres, le point central est la **conscience de soi** : elle ne passe pas par un raisonnement, elle est présente avant toute perception du corps. L'expérience montre alors moins que le soi est distinct du corps (conclusion métaphysique) que la conscience de soi ne dépend pas de la conscience du corps (thèse sur l'accès au soi).",
        },
        {
          b: "rem",
          titre: "Homme volant et cogito",
          t: "Descartes (*Méditations*, II) part comme Ibn Sīnā de ce qui résiste au doute ou à la privation de perception. Mais le cogito est un raisonnement (« je pense, donc je suis ») dont on tire ensuite « une chose qui pense » ; l'homme volant est une expérience où l'existence du soi se saisit sans raisonnement. Les objections sont voisines : du fait que je puisse **concevoir** mon soi sans mon corps on ne passe pas sans difficulté à leur distinction **réelle**. Voir « Âme, corps et dualisme », section 2 (Arnauld, le concevable et le possible).",
        },
        { b: "h", t: "L'usage de Rāzī : le test d'indépendance conceptuelle" },
        {
          b: "p",
          t: "Dans son étude du lieu, Rāzī emploie un argument du même type : si l'on peut saisir quelque chose sans saisir une autre chose, ce sont deux choses distinctes (*indépendance conceptuelle*). Un critique répondra : être conceptuellement indépendants ne signifie pas être réellement distincts. Je puis penser à l'eau sans penser à la formule H₂O ; l'eau et H₂O ne sont pourtant pas deux substances.",
        },
        {
          b: "p",
          t: "Rāzī a deux réponses possibles. La première est **ad hominem** : Avicenne emploie notoirement le même test dans l'homme volant. Il demande de supposer quelqu'un qui a un accès cognitif à lui-même mais non à son corps, et en déduit une distinction réelle du soi et du corps. Que l'on y voie une erreur d'Avicenne est très discuté ; mais l'homme volant encourage au moins l'usage du test, ce qui peut expliquer son emploi dans la philosophie post-avicennienne. La seconde réponse rappelle le contexte : on explore ce que livre la **connaissance nécessaire et immédiate** (*badīhī*). Dans un tel contexte, l'indépendance conceptuelle sert à séparer ce qui est immédiatement intuitif de ce qui ne l'est pas. Les expériences de pensée attirent notre attention sur ce que nous saisissons déjà : quand nous « voyons » qu'il y a quelque chose comme le lieu, ce que nous saisissons est l'espace (idée d'Abū l-Barakāt).",
        },
        { b: "h", t: "L'homme assis d'Abū Bakr al-Rāzī" },
        {
          b: "p",
          t: "Une expérience voisine est attribuée à Abū Bakr al-Rāzī (voir « Deux Rāzī », section 1) dans sa défense d'un **temps absolu** : un homme dans une maison, sans rien pour percevoir un mouvement, prendrait quand même conscience que du temps passe. La privation de sens n'empêche pas la conscience du temps, comme elle n'empêche pas, chez Ibn Sīnā, celle de soi. L'étude du temps selon Rāzī est faite dans « L'existence du temps selon Rāzī : sceptiques et évidence » (domaine « Philosophie de la nature »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Homme volant (Ibn Sīnā)", t: "Suspendu en plein air, les membres écartés et sans contact ; privation presque totale. Ce que l'expérience isole : la conscience de soi sans le corps." },
            { titre: "Homme assis (Abū Bakr al-Rāzī)", t: "Dans une maison, assis sur le sol : il peut encore toucher, donc la privation est moins radicale. Cela suffit à son but, car le toucher ne donne pas accès au mouvement, en particulier céleste. Ce que l'expérience isole : la conscience du temps sans le mouvement." },
          ],
        },
        { b: "h", t: "Un composé sans unité ? Une objection de Rāzī" },
        {
          b: "p",
          t: "Rāzī tire une autre conséquence de l'âme d'Ibn Sīnā dans le *Mulakhkhaṣ* (I) : si l'âme rationnelle est une substance incorporelle qui n'**inhère** pas dans le corps, l'homme est-il un vrai tout, composé d'âme et de corps ? On rappelle que, pour Ibn Sīnā, l'homme est un composé d'âme rationnelle et de corps animal. L'argument, reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un vrai tout composé exige que ses parties soient liées par l'inhérence.",
            "Pour Ibn Sīnā, l'âme rationnelle est incorporelle et n'inhère pas dans le corps.",
            "Elle ne lui est reliée que par le **contrôle** (*tadbīr*).",
            "Donc la quiddité « humain » n'a pas la véritable unité d'un composé.",
          ],
        },
        {
          b: "p",
          t: "À l'adversaire qui dirait que le contrôle suffit à unir, Rāzī oppose une **réduction à l'absurde** : si contrôler une chose suffisait à faire de soi la différence spécifique de cette chose, Dieu, qui contrôle le monde, serait la différence du « monde », ce qui est absurde. Un avicennien répondrait que l'âme n'est pas seulement le gouverneur du corps : elle en est aussi la perfection (*kamāl*), selon la définition d'Aristote que reprend le *Shifāʾ*, et que ce lien est plus qu'un contrôle. L'enjeu apologétique est la distinction du Créateur et du créé. La théorie des touts et des parties où s'inscrit l'argument est dans « Composition, coïncidence, et Rāzī » (logique « Méréologie ») et « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique »).",
        },
        {
          b: "retenir",
          t: [
            "L'homme volant isole le soi sans perception du corps : il montre que la conscience de soi ne dépend pas de la conscience du corps ; qu'il prouve aussi une distinction réelle est discuté.",
            "Rāzī répond à l'objection de l'indépendance conceptuelle par un argument ad hominem (Ibn Sīnā emploie le même test) et par le contexte de la connaissance immédiate.",
            "L'homme assis d'Abū Bakr al-Rāzī isole la conscience du temps ; il a le toucher, ce qui rend la privation moins radicale que celle de l'homme volant.",
            "L'objection du composé : si l'âme n'inhère pas et n'est liée que par le contrôle, l'homme n'est pas un vrai tout.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "volonte-motif",
      titre: "Volonté et motif",
      blocs: [
        {
          b: "p",
          t: "Après l'âme et ses facultés, voici la volonté, vue comme une **faculté de l'âme** : qu'est-ce que vouloir, que faut-il pour agir, d'où viennent les motifs ? La question de savoir si cette volonté est libre ou déterminée n'est pas traitée ici (voir la section 7 et les chapitres du domaine « Philosophie de la nature »).",
        },
        { b: "h", t: "Qu'est-ce qu'une action ? ʿAbd al-Jabbār" },
        {
          b: "def",
          titre: "action (*fiʿl*) selon ʿAbd al-Jabbār",
          t: [
            "Pour le théologien muʿtazilite ʿAbd al-Jabbār (mort en 1025), une chose n'est une **action** attribuable à un agent que si elle existe par un agent qui (a) a le **pouvoir** (*qudra*) de la produire et (b) **sait** qu'il la produit par ce pouvoir (*al-Mughnī*, vol. 6). Ces deux conditions sont essentielles : pouvoir et savoir.",
            "Un mouvement qui manque de l'une des deux conditions n'a aucune propriété réelle en dehors de son existence : il n'est pas à proprement parler une action, et ne porte ni valeur (*ḥusn*) ni disvaleur (*qubḥ*). Les mouvements d'un **dormeur** ou d'une personne **contrainte** en sont l'exemple.",
          ],
        },
        {
          b: "p",
          t: "La définition fait de la responsabilité une question de psychologie : on ne juge pas un mouvement, on juge un agent qui pouvait et savait. Qui renverse un verre en dormant n'a rien fait de louable ni de blâmable : c'est ce que dit la définition. Elle oriente aussi le débat sur la valeur éthique, que traite « Les muʿtazilites : aspects et valeur objective » (domaine « Morale et métaéthique »). Al-Ījī en tire, de son côté, que nier la liberté de choix suffit à ruiner la thèse muʿtazilite de valeurs rationnelles.",
        },
        { b: "h", t: "Vouloir n'est pas désirer : la volonté selon al-Ījī" },
        {
          b: "def",
          titre: "volonté (*irāda*) selon al-Ījī",
          t: [
            "La **volonté** est, pour les ashʿarites, un **attribut qui spécifie l'existence d'un côté de l'objet du pouvoir** (*al-Mawāqif*, p. 148) : quand on peut aussi bien faire que ne pas faire une chose, la volonté est ce qui fait pencher vers l'un des deux côtés. Exemple : se lever ou ne pas se lever. Al-Juwaynī la définit comme un attribut réel apte à l'accomplissement et à l'omission dans les actes volontaires du serviteur.",
            "Volonté et pouvoir sont deux attributs indispensables à toute action, divine ou humaine. Leur nature diffère : éternelle chez Dieu, contingente chez l'homme.",
          ],
        },
        {
          b: "p",
          t: "Al-Ījī soutient que la volonté humaine n'est ni une croyance, ni une inclination, ni un désir, ni un savoir : c'est un **attribut distinct**. Il reconnaît pourtant des liens fréquents entre eux. La technique est celle du contre-exemple : pour montrer que deux choses diffèrent, il suffit d'un cas où l'une est présente sans l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Désir (*shahwa*)", t: "Tendance de l'âme vers ce qui plaît (définition d'al-Jurjānī, commentateur d'al-Ījī : elle n'est pas limitée aux plaisirs du corps). Argument d'al-Ījī : on peut vouloir boire un médicament amer sans le désirer." },
            { titre: "Inclination (*mayl*)", t: "Penchant sans effet : le désir et l'inclination sont des tendances, la volonté est ce qui fait que l'un des côtés est."  },
            { titre: "Croyance (*iʿtiqād*)", t: "Tenir quelque chose pour vrai n'est pas choisir de le faire." },
            { titre: "Savoir (*ʿilm*)", t: "Savoir ce qu'on peut faire n'est pas vouloir le faire (voir plus bas)." },
            { titre: "Souhait (*tamannī*)", t: "On peut souhaiter l'impossible ou le passé ; on ne peut vouloir que ce qui peut advenir : l'objet de la volonté doit pouvoir exister avec elle." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si la volonté était identique au désir, tout cas de volonté serait un cas de désir.",
            "Or on peut vouloir boire un médicament amer sans le désirer.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la volonté n'est pas identique au désir. C'est un raisonnement par contre-exemple : l'identité entraînerait que toute volonté soit un désir, et un seul cas de volonté sans désir la réfute. Objection possible : en buvant le médicament, on désire la guérison. Mais c'est un autre objet : on désire guérir, on veut boire le remède, et l'on n'a aucun désir de son amertume ; le désir de la fin ne fait pas de la volonté du moyen un désir.",
        },
        {
          b: "rem",
          titre: "Volonté divine et volonté humaine",
          t: "Les ashʿarites tiennent que ce que Dieu veut existe : la volonté divine est **efficace** et entraîne l'existence de son objet (*Mawāqif*, p. 148). La volonté du serviteur est contingente : elle peut être contrariée. Désir et inclination sont des tendances sans effet. Sur la nature de la volonté contingente, ashʿarites et muʿtazilites s'accordent : c'est un attribut existentiel, un accident (*maʿnā*, « sens ») qui subsiste dans un être vivant. Ibn Fūrak rapporte qu'al-Ashʿarī la disait un accident qui ne peut exister par lui-même mais exige un vivant pour subsister. ʿAbd al-Jabbār la prouve par la même méthode que les principaux accidents (mouvement, repos, assemblage, séparation). La volonté divine est traitée dans « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature »).",
        },
        {
          b: "p",
          t: "Pour le vocabulaire de l'intention (*qaṣd*, *niyya*), voir « Intentionnalité, croyance et contenu mental », section « Intention et action ». Le mot *qaṣd* est celui qu'emploie Rāzī (voir plus bas). Les trois mots à bien séparer sont donc : la **volonté** (*irāda*, faculté qui choisit un côté), le **désir** (*shahwa*, tendance) et le **souhait** (*tamannī*, attitude qui peut viser l'impossible).",
        },
        { b: "h", t: "Savoir et vouloir" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute quantité d'un acte est une parmi des possibles.",
            "Qu'elle soit telle vient de l'intention, c'est-à-dire du choix.",
            "Le choix exige la connaissance de ce qui est choisi.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : Produire l'acte avec tous ses détails exige d'en connaître les détails. L'argument d'al-Ījī, tel que le commente al-Jurjānī (qui le tient pour évident) : l'action volontaire suppose le savoir.",
        },
        {
          b: "p",
          t: "Le savoir est donc une troisième condition de l'action : l'agent volontaire doit être capable (pouvoir), savant (savoir) et voulant (volonté). Mais le savoir ne suffit pas. Dans le débat sur la valeur (*ḥusn* et *qubḥ*), al-Ījī répond à un adversaire qui tient que connaître le mauvais (*qubḥ*) et être enclin à l'éviter suffisent à l'éviter : il **nie l'implication** : ni connaître le *qubḥ* ni être enclin à l'éviter n'entraîne qu'on s'en abstienne. La vérité s'impose d'abord à l'esprit, mais cela ne veut pas dire qu'on la choisit ; il distingue le **jugement potentiel** (une propension à juger) du **jugement actuel**. Cela rappelle la question que les modernes posent comme celle de la faiblesse de la volonté : on peut savoir ce qui est bon et ne pas le faire, parce que le savoir ne remplace pas la volonté.",
        },
        { b: "h", t: "Le motif (dāʿī)" },
        {
          b: "def",
          titre: "motif (*dāʿī*)",
          t: [
            "Le **motif** (*dāʿī*, pluriel *dawāʿī*) est ce qui appelle l'agent à agir : l'idée d'un bénéfice à rechercher ou d'un dommage à éviter, qui naît dans le cœur à partir de ses états cognitifs. Pour Rāzī, l'acte ne se produit que si l'agent l'a visé (*qaṣada*) et que son motif est présent ; il se produit quand son motif se produit, avec le pouvoir.",
            "Deux frontières. Le motif comme cas particulier du facteur qui fait pencher un possible (*murajjiḥ*) est exposé dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »). La version éthique de Rāzī (motif, dissuasion, calcul des motifs) est dans « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » (domaine « Morale et métaéthique »). Ici on ne garde que la psychologie du motif : objections et facteurs.",
          ],
        },
        {
          b: "p",
          t: "La thèse appelle des objections tirées de cas où il semble qu'on agisse sans motif. Rāzī les examine :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection : le doigt qui bouge", t: "On bouge un doigt en réfléchissant, sans raison. Réponse : l'acte n'a lieu que si l'agent l'a voulu ; il a un **léger bénéfice**, souvent inconscient (ne pas s'ennuyer de l'immobilité, ou rester dans une habitude dont l'interruption gêne)." },
            { titre: "Objection : le dormeur", t: "Un dormeur se retourne ou parle sans motif. Réponse : il peut avoir des **imaginations** (rêves, douleurs dues à une position trop longue) qui le motivent." },
          ],
        },
        {
          b: "p",
          t: "Pour que ces réponses tiennent, Rāzī accepte la distinction d'Ibn Sīnā entre **avoir une imagination** et **avoir conscience de cette imagination** (et s'en souvenir). Un motif peut donc être inconscient, ou conscient puis oublié. Il s'appuie sur Ibn al-Malāḥimī, qui réfute de la même façon l'argument de ʿAbd al-Jabbār selon lequel l'homme pourrait agir sans motif, et sur Ibn Sīnā. Le point mérite d'être noté pour la philosophie de l'esprit : c'est une **théorie de la motivation inconsciente** élaborée environ sept siècles avant Freud (voir « Inconscient, soi, affects et identité personnelle »), au service d'une thèse déterministe. Le prix est connu : une thèse qui explique toute action par un motif sans le prouver court le risque de devenir irréfutable.",
        },
        {
          b: "rem",
          titre: "D'où viennent les motifs ? Six facteurs",
          t: [
            "Pour Rāzī, les motifs ne sont pas posés par l'agent : ils découlent de ses états cognitifs, que déterminent des facteurs **internes** et **externes**. Les six facteurs qui déterminent son caractère sont : (a) les variations dans l'essence des âmes humaines (section 2) ; (b) les variations du tempérament, c'est-à-dire des humeurs ; (c) les variations physiognomoniques (la constitution et l'apparence du corps). Externes : (d) l'accoutumance ; (e) l'espoir de certains bénéfices ou la crainte de dommages liés à l'adhésion à certaines croyances ; (f) la formation théorique.",
            "Ces six facteurs déterminent le caractère. Les circonstances accidentelles (*ittifāqāt*) que perçoivent les sens agissent comme facteur plus direct dans la production de motifs. Et l'agent n'a **aucun contrôle** sur ces facteurs. C'est là que le débat psychologique rejoint le débat sur la contrainte (voir la section 7).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Pour ʿAbd al-Jabbār, il n'y a action que si l'agent a le pouvoir et sait ce qu'il fait ; les mouvements du dormeur ou du contraint ne sont pas des actions.",
            "Pour al-Ījī, la volonté est un attribut distinct : ni désir, ni inclination, ni croyance, ni savoir, ni souhait ; elle choisit entre faire et ne pas faire.",
            "La volonté divine est efficace ; la volonté humaine peut être contrariée.",
            "Le savoir ne suffit pas à agir : connaître le mal n'entraîne pas de s'en abstenir.",
            "Pour Rāzī, tout acte a un motif, parfois minime et inconscient ; l'agent ne maîtrise pas les six facteurs qui le forment.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "pouvoir-incapacite",
      titre: "Pouvoir et incapacité",
      blocs: [
        {
          b: "p",
          t: "Dans les débats anciens sur la liberté, ce n'est pas la volonté mais le **pouvoir** (*qudra*) qui était au centre. Avant de demander si l'homme est libre, il faut dire ce qu'est la capacité d'agir : une propriété du corps, un attribut distinct, une cause de l'acte ? L'étude de ses effets (est-il efficace ?) appartient au domaine « Philosophie de la nature », dans « Al-Ījī : kasb, motif et responsabilité » ; on étudie ici le pouvoir comme faculté.",
        },
        {
          b: "def",
          titre: "pouvoir (*qudra*)",
          t: [
            "Pour les ashʿarites, trois mots désignent le pouvoir : *qudra*, *quwwa* et *istiṭāʿa*, le dernier se traduisant plutôt par « capacité » (Ibn Fūrak). Pour al-Ījī, le **pouvoir** est, en général, un **attribut qui produit un effet selon la volonté**. Cette définition exclut le savoir, qui ne produit pas d'effet, et le « pouvoir de la nature » (celui du feu qui brûle) dont l'effet ne dépend pas d'une volonté.",
            "Pour le **pouvoir humain**, al-Ījī le définit comme un **attribut existentiel** avec lequel agir au lieu d'omettre, et omettre au lieu d'agir, peuvent advenir. Al-Jurjānī précise : un accident que Dieu crée dans le vivant et par lequel celui-ci réalise ses actes volontaires. Le « par lequel » exprime un **attachement** à l'acte, non une production.",
          ],
        },
        {
          b: "rem",
          titre: "Le pouvoir dans le Coran",
          t: [
            "Coran 2:286 (le texte arabe est donné dans le chapitre « Les paradoxes déontiques » de la logique « Logique déontique »). Traduction : « Dieu n'impose à aucune âme que ce qu'elle peut porter : à elle ce qu'elle a acquis, contre elle ce qu'elle a acquis. Seigneur, ne nous reprends pas si nous oublions ou nous trompons. Seigneur, ne nous charge pas d'un fardeau comme celui dont Tu as chargé ceux d'avant nous. Seigneur, ne nous impose pas ce que nous ne pouvons supporter. Efface nos fautes, pardonne-nous, fais-nous miséricorde : Tu es notre Maître, donne-nous la victoire sur les mécréants. »",
            "Le verset mesure l'obligation à la capacité de l'âme (*wusʿ*). Il donne un enjeu à toute théorie du pouvoir : savoir ce que « pouvoir » veut dire revient à savoir ce que Dieu peut exiger. Cette conséquence est étudiée dans « Obligation et pouvoir ; rétribution » (domaine « Morale et métaéthique »). Les mots *kasabat* et *iktasabat* (acquérir) du verset sont ceux autour desquels s'est construite la théorie du *kasb*.",
          ],
        },
        { b: "h", t: "Un attribut distinct, ou la santé du corps ?" },
        {
          b: "p",
          t: "Le pouvoir est-il un attribut qui s'ajoute au corps sain, ou n'est-il que la santé du corps ? Bishr b. al-Muʿtamir (muʿtazilite de Bagdad, mort vers 825) soutient que le pouvoir contingent est un **attribut privatif** : simplement l'absence de défauts dans la constitution du corps. Une définition par l'absence n'ajoute aucune réalité propre. Al-Ashʿarī, au contraire, y voit un **sens** (*maʿnā*), un accident distinct.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On distingue l'homme valide de l'infirme (*muʿāq*) en disant que le premier peut agir et pas le second.",
            "Cette différence vient d'un attribut présent chez l'un et absent chez l'autre.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : Le pouvoir est un attribut (un accident) distinct de la solidité des organes. L'argument d'al-Ashʿarī, rapporté dans les *Maʿālim* de Rāzī.",
        },
        {
          b: "p",
          t: "Rāzī répond (*Maʿālim*, p. 104) que la différence évidente entre le valide et l'infirme tient à la **solidité des organes et à l'équilibre des humeurs**, sans attribut supplémentaire. Selon al-Jurjānī, Rāzī suit donc Bishr : si la référence du pouvoir humain est la santé des membres, la chose est intelligible ; si c'était autre chose, elle serait contestable. Les études notent cependant que Rāzī reconnaît ailleurs le pouvoir humain comme un accident : sa position exacte est plus nuancée. Al-Ījī reste fidèle à al-Ashʿarī.",
        },
        {
          b: "p",
          t: "Al-Ījī sait que la charge de la preuve pèse sur lui, puisqu'il pose une réalité de plus. Il invoque la **conscience immédiate** (*wijdān*) : on perçoit directement la différence entre un mouvement volontaire, comme escalader, et un mouvement subi, comme tomber d'un endroit élevé (exemple d'al-Jurjānī). Cette différence est nécessaire, donc quelque chose s'ajoute dans le premier cas. Un critique remarquera que cet exemple établit bien une différence entre le pouvoir et son absence, mais non qu'il s'agisse d'un accident distinct de la santé du corps : un défenseur de Bishr peut dire que la santé du corps *est* cette différence.",
        },
        { b: "h", t: "Caractères du pouvoir humain" },
        {
          b: "p",
          t: "Dès qu'on admet que le pouvoir est un accident existentiel, on doit lui accorder les caractères des accidents. Al-Ījī suit al-Ashʿarī sur trois points :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il est **éphémère** : les accidents ne durent pas, ils sont recréés sans cesse.",
            "Il **coexiste avec l'acte** : il est créé en même temps que lui et n'existe ni avant ni après. Les muʿtazilites tiennent au contraire que le pouvoir peut précéder l'acte.",
            "Il ne s'attache qu'à **un seul objet** à la fois, que les deux objets soient opposés, identiques ou différents ; il ne peut donc s'attacher en même temps à « faire » et à « ne pas faire ».",
          ],
        },
        {
          b: "rem",
          titre: "Pourquoi tout cela importe",
          t: "Le point 2 a des conséquences sur la responsabilité : si le pouvoir n'existe qu'avec l'acte, la notion d'un pouvoir *avant* l'acte, sur laquelle les muʿtazilites fondent l'obligation, change de sens. Ces conséquences sont examinées dans « Obligation et pouvoir ; rétribution ». Retiens la structure de l'argument : on part d'une définition (accident existentiel), on en tire des propriétés (éphémérité), on les applique au pouvoir.",
        },
        { b: "h", t: "L'incapacité (ʿajz)" },
        {
          b: "p",
          t: "Le contraire du pouvoir est l'**incapacité** (*ʿajz*). Pour al-Ījī, c'est un accident existentiel et non la simple absence de pouvoir ; il s'oppose en cela à Abū Hāshim al-Jubbāʾī (mort en 933), qui y voit un état privatif, alors que la plupart des muʿtazilites et tous les ashʿarites s'accordent sur sa réalité. Son argument tient à la conscience : on distingue nécessairement l'**infirme** (*zamin*) de celui qu'on **empêche** d'agir. Cette différence ne tient qu'à un attribut existentiel chez l'infirme : le *ʿajz*. Les mêmes règles que pour le pouvoir s'appliquent à lui (éphémère, coexistant avec l'incapacité qu'il vise, un seul objet).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ashʿarī, al-Ījī", t: "Le pouvoir est un accident existentiel distinct du corps sain, éphémère et coexistant avec l'acte. L'incapacité (*ʿajz*) est un accident existentiel contraire." },
            { titre: "Bishr b. al-Muʿtamir", t: "Le pouvoir est un attribut privatif : l'absence de défauts dans la constitution du corps." },
            { titre: "Rāzī (*Maʿālim*)", t: "La différence entre le valide et l'infirme vient de la solidité des organes et de l'équilibre des humeurs, sans attribut supplémentaire." },
            { titre: "Abū Hāshim al-Jubbāʾī", t: "L'incapacité est privative (absence de pouvoir), non un accident." },
          ],
        },
        {
          b: "retenir",
          t: [
            "*Qudra*, *quwwa* et *istiṭāʿa* sont, pour les ashʿarites, trois mots pour une même capacité.",
            "Le pouvoir humain est, pour al-Ījī, un accident créé par Dieu dans le vivant ; il accompagne l'acte sans le produire.",
            "La querelle : attribut distinct (al-Ashʿarī, al-Ījī) ou santé du corps (Bishr, Rāzī dans les *Maʿālim*).",
            "L'incapacité est un accident existentiel contraire du pouvoir, non sa simple absence (contre Abū Hāshim).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "choix-determination",
      titre: "Choix et détermination",
      blocs: [
        {
          b: "p",
          t: "Quand on a un agent capable, savant, voulant et un motif, l'acte est-il nécessaire ? Les chapitres du domaine « Philosophie de la nature » exposent les positions (jabrites, muʿtazilites, ashʿarites, māturīdites) ; cette section ne garde que ce qui touche à la **psychologie** de la décision : la volonté comme faculté, le motif comme sa cause.",
        },
        {
          b: "def",
          titre: "choix, contrainte, délégation",
          t: [
            "Le **choix** (*ikhtiyār*) est la faculté de préférer l'un des côtés possibles d'un acte. La **contrainte** (*jabr*) est la thèse que l'homme n'a pas ce choix : ses actes lui sont imposés. La **délégation** (*tafwīḍ*) est la thèse inverse selon laquelle Dieu a laissé les actes à l'homme. Le **kasb** (« acquisition ») est la théorie ashʿarite d'un chemin entre les deux : Dieu crée l'acte, le serviteur l'acquiert.",
            "La maxime souvent citée, « ni contrainte ni délégation, mais quelque chose entre les deux » (*amr bayna l-amrayn*), cherche ce chemin.",
          ],
        },
        { b: "h", t: "Ibn Kemāl : choix sans contrainte ?" },
        {
          b: "histoire",
          titre: "Ibn Kemāl Pasha (1468-1534)",
          t: "Shams al-Dīn Aḥmad, dit Ibn Kemāl (Kemālpaşazāde), est un grand juriste et théologien ottoman, cheikh al-islam sous Soliman le Magnifique. Dans son traité sur la contrainte et le décret, il examine comment la science et le décret de Dieu se concilient avec le choix de l'homme. Son contemporain Ṭāshköprīzāde (1495-1561) a écrit un traité indépendant sur le même sujet. Son traité est présenté, avec les autres traités ottomans, dans « Contrainte et choix : positions et débats ottomans ».",
        },
        {
          b: "p",
          t: "Sa thèse est que la science et le décret de Dieu ne font pas sortir un acte possible du domaine de la possibilité, ni du domaine du pouvoir. Si l'un des deux côtés de l'acte reste possible et à la portée du serviteur, celui-ci n'est pas contraint dans les actes qu'il acquiert. La conséquence morale : on ne peut excuser un péché commis volontairement en disant qu'il était écrit dès la pré-éternité. Il entend ainsi la maxime « ni contrainte ni délégation » : le serviteur choisit, et Dieu crée d'ordinaire l'acte après que le serviteur a orienté son choix (le détail est dans « Contrainte et choix : positions et débats ottomans »).",
        },
        {
          b: "p",
          t: "Vient alors une précision sur le fondement du choix, qui met la psychologie au premier plan : la base du choix du serviteur est une **impulsion motivante** (*dāʿiya*) qui émerge dans le cœur ; or de telles motivations dépendent de la volonté et de la détermination de Dieu, **sans rôle indépendant** du serviteur ni d'une autre créature. L'argument se reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le choix du serviteur découle d'un motif (*dāʿī*) né dans son cœur.",
            "Ce motif est créé par Dieu, sans rôle indépendant de l'homme.",
            "Donc le choix est, en dernière analyse, déterminé par Dieu, sans rôle autonome de l'homme.",
          ],
        },
        {
          b: "rem",
          titre: "Une tension à signaler : deux lectures",
          t: [
            "Cette précision semble contredire la thèse affichée d'un choix véritable. Deux lectures sont possibles. La première, que souligne l'étude qui sert de source à ce chapitre, y voit une **contrainte intermédiaire** : malgré la rhétorique, l'homme n'a aucun rôle autonome, et l'on retrouve la position que l'auteur prétend rejeter. La seconde lit Ibn Kemāl comme un **compatibiliste** : être libre, c'est agir à partir de son propre motif, sans force extérieure qui contraigne ; il n'est pas exigé que l'agent soit l'auteur ultime du motif.",
            "Ce qui sépare les deux lectures est une exigence : la liberté demande-t-elle que l'agent soit l'**origine dernière** de ses motifs ? Rāzī répond que oui et conclut à la contrainte : puisque les motifs ne peuvent régresser à l'infini, ils proviennent de motifs que Dieu crée. Ibn Kemāl refuse que cette exigence soit nécessaire. Le lecteur pèsera les deux lectures sur le texte.",
          ],
        },
        {
          b: "p",
          t: "Le vocabulaire est celui du kalām ; l'exigence est celle que discute la métaphysique contemporaine de la liberté sous le nom de responsabilité ultime. Sur Rāzī (déterminisme psychologique, regroupement des motifs, création des actes) et sur la littérature ottomane, voir « La théorie de l'action humaine de Rāzī » et « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Repères modernes : vouloir, savoir, pouvoir" },
        {
          b: "p",
          t: "La triade de la tradition kalām (*qudra*, *ʿilm*, *irāda*) a un écho moderne dans le *Vocabulaire de métaphysique moderne* de Jean Alphonse (2004), où l'agent se définit par **vouloir • savoir • pouvoir**. Ce qui suit est le vocabulaire d'un auteur, à lire comme tel, non un usage commun de la philosophie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Esprit, mental, corps", t: "Trois pôles de l'agir : l'**esprit**, sensible à des valeurs, prépare le choix de ce qu'on **préfère** (*preferendum*) ; le **mental**, sensible à des concepts, **qualifie** (*referendum*) ; le **corps**, sensible à des percepts, **détermine** (*determinum*). Le *determinum* est l'investissement du pouvoir agir dans la suite : déterminants, modalités déterminatrices, déterminés. Les trois termes se répondent : *preferendum* pour le vouloir, *referendum* pour le savoir qualificatif, *determinum* pour le pouvoir agir." },
            { titre: "Dictamen", t: "Du latin *dictare*, dicter : l'impulsion **endogène** à l'origine d'un pouvoir exogène, par opposition aux réactions provoquées par le milieu. Chez Thomas d'Aquin, le *dictamen rationis* est le jugement de la raison qui prescrit ; le sens de la source est plus étroit." },
            { titre: "Volonté, tension des intentions", t: "Thèse de l'auteur : la volonté est la tension des intentions dans le projet de se mouvoir ; les valeurs d'action sont cause et non effet de la volonté ; la psyché agit sur l'extensif (l'étendue) mais est soumise à l'intensif (la durée). À comparer avec Bergson (*Essai sur les données immédiates de la conscience*, 1889), pour qui la durée s'oppose à l'étendue. Thèse d'auteur, sans validation empirique." },
            { titre: "Motifène, motilité, motion", t: "*Motifène* : mot de l'auteur pour l'unité minimale de la motivation. *Motilité* : faculté de se mouvoir. *Motion* : action de mettre en mouvement. Le suffixe *-phène* vient du grec *phainein*, « apparaître » (comme dans « acouphène ») ; l'auteur évoque aussi une dérivation de *motivus* et de *fenus* (l'intérêt de l'argent), que rien n'appuie." },
          ],
        },
        {
          b: "rem",
          titre: "Corrections de la source",
          t: "La source cite Gerard Manley Hopkins (1844-1889) pour sa « pression psychique » : les termes de ce poète sont *inscape* (la forme singulière intérieure d'une chose) et *instress* (la force qui la fait voir), et non « intress ». Pour la distinction entre intention (visée d'un acte), intentionnalité (propriété d'un état mental d'être à propos de quelque chose) et intension (le sens, par opposition à l'extension), voir « Intentionnalité, croyance et contenu mental ». La doctrine de l'effet double (Thomas d'Aquin, *Somme de théologie*, II-II, q. 64, a. 7) est traitée dans « Déontologie et conséquentialisme ».",
        },
        {
          b: "retenir",
          t: [
            "Ibn Kemāl nie que la science et le décret de Dieu contraignent l'homme, mais fait dépendre le choix d'un motif créé par Dieu : la tension est réelle.",
            "Deux lectures : contrainte intermédiaire, ou compatibilisme ; elles se séparent sur l'exigence d'être l'origine ultime de ses motifs.",
            "La tradition kalām pose trois conditions de l'action (pouvoir, savoir, volonté) ; Alphonse les retrouve dans « vouloir • savoir • pouvoir ».",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Dans le verset 12:53 (« je ne prétends pas disculper mon âme… »), quelle qualité est attribuée à la *nafs* ?",
      options: [
        o("Elle incite au mal (*ammāra bi-l-sūʾ*), sauf celle que le Seigneur a prise en miséricorde.", "C'est le sens du verset : Yūsuf déclare que la *nafs* incite au mal, sauf miséricorde divine.", true),
        o("Elle se blâme elle-même (*lawwāma*).", "Cette qualité vient de la sourate 75 (verset 2), non de 12:53."),
        o("Elle est apaisée (*muṭmaʾinna*).", "Cette qualité vient de la sourate 89 (versets 27-28)."),
        o("Elle est identique au corps (*jism*).", "Le verset ne dit rien de ce genre : il décrit un état moral, non une identité."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["physicalisme"],
      type: "vraifaux",
      affirmation: "Dans le kalām classique, que Rāzī a d'abord suivi, la réalité de l'homme est purement physique : un noyau de parties essentielles du corps.",
      juste: true,
      pourquoi: "C'est la première position de Rāzī (physicalisme du kalām) : l'homme n'est rien d'autre que ce corps, ou le noyau de ses parties essentielles. Il l'abandonnera ensuite pour l'âme rationnelle séparée.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["homme-volant"],
      type: "qcm",
      question: "Qui est l'auteur de l'expérience de pensée de l'homme volant ?",
      options: [
        o("Ibn Sīnā (Avicenne).", "Il l'expose dans le *Shifāʾ* (*De l'âme*, I, 1) et dans les *Ishārāt*.", true),
        o("Fakhr al-Dīn al-Rāzī.", "Il la reprend et la discute, mais ne l'invente pas."),
        o("ʿAbd al-Jabbār.", "Théologien muʿtazilite qui analyse l'action, non l'auteur de cette expérience."),
        o("Al-Ījī.", "Théologien ashʿarite du XIVe siècle, postérieur de plusieurs siècles."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["essences"],
      type: "vraifaux",
      affirmation: "Abū Bakr al-Rāzī et Fakhr al-Dīn al-Rāzī désignent une même personne.",
      juste: false,
      pourquoi: "Abū Bakr al-Rāzī (Rhazès, vers 865-925) est un médecin et philosophe ; Fakhr al-Dīn al-Rāzī (vers 1149-1210) est un théologien ashʿarite. Plus de deux siècles les séparent.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["facultes"],
      type: "nombre",
      question: "Combien de grands niveaux de facultés compte la division d'Ibn Sīnā reprise par Rāzī (végétatives, animales, …) ?",
      reponse: 3,
      pourquoi: "Trois : les facultés végétatives, les facultés animales (motrices et perceptives) et les facultés rationnelles (intellect théorique et pratique).",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["action"],
      type: "qcm",
      question: "Selon ʿAbd al-Jabbār, quelles deux conditions un mouvement doit-il remplir pour être une action de l'agent ?",
      options: [
        o("Que l'agent ait le pouvoir de le produire et sache qu'il le produit par ce pouvoir.", "Ce sont les deux conditions essentielles : pouvoir et savoir.", true),
        o("Que l'agent le désire et en tire du plaisir.", "Le désir et le plaisir ne sont pas ses conditions ; un acte pénible peut être une action."),
        o("Qu'il soit ordonné par Dieu et récompensé.", "L'ordre divin et la récompense ne définissent pas ce qu'est une action."),
        o("Qu'il soit répété et habituel.", "L'habitude n'est pas une condition ; un acte unique est une action."),
      ],
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["volonte"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, la volonté est identique au désir.",
      juste: false,
      pourquoi: "Al-Ījī soutient que la volonté est un attribut distinct : ni désir, ni inclination, ni croyance, ni savoir. Il le montre par exemple avec le médicament amer qu'on veut boire sans le désirer.",
    },
    {
      id: "e08",
      niveau: 1,
      notions: ["motif"],
      type: "nombre",
      question: "Combien de facteurs (trois internes et trois externes) déterminent, selon Rāzī, le caractère de l'agent ?",
      reponse: 6,
      pourquoi: "Trois internes (essence des âmes, tempérament, physiognomonie) et trois externes (accoutumance, espoir ou crainte liés aux croyances, formation théorique), soit six.",
    },
    // ── niveau 2
    {
      id: "e09",
      niveau: 2,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Que dit le verset 15:29 sur le *rūḥ* ?",
      options: [
        o("Que Dieu insuffle de son esprit dans l'homme après l'avoir façonné.", "Le verset distingue deux temps : le façonnement, puis l'insufflation.", true),
        o("Que le *rūḥ* est identique à la *nafs*.", "Le verset ne les identifie pas ; la question est discutée par les commentateurs."),
        o("Que le *rūḥ* est la partie du corps qui meurt en premier.", "Le verset ne parle pas de la mort."),
        o("Que le *rūḥ* est créé par les anges.", "Le verset attribue l'insufflation à Dieu."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["dualisme"],
      type: "qcm",
      question: "Dans la thèse dualiste de Rāzī, comment s'appellent l'âme en elle-même et l'âme en rapport avec le corps ?",
      options: [
        o("*ʿAql* en elle-même, *nafs* en rapport avec le corps.", "C'est la formulation de Rāzī (*Mabāḥith* II) : l'âme est un intellect en soi, et se nomme *nafs* par son rapport au corps.", true),
        o("*Nafs* en elle-même, *ʿaql* en rapport avec le corps.", "C'est l'inverse de ce que dit Rāzī."),
        o("*Rūḥ* en elle-même, *jism* en rapport avec le corps.", "*Jism* est le nom du corps, non de l'âme."),
        o("*Qalb* en elle-même, *badan* en rapport avec le corps.", "*Qalb* est le cœur, et *badan* le corps vivant."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["physicalisme"],
      type: "qcm",
      question: "Que sont les « parties essentielles » (*ajzāʾ aṣliyya*) dans le physicalisme du kalām ?",
      options: [
        o("Des parties du corps qui ne cessent pas d'exister et que rien ne remplace, et qui constituent la réalité de l'homme.", "C'est la thèse : le corps se renouvelle, mais ce noyau demeure, et il est « l'homme ».", true),
        o("Des organes qui peuvent être remplacés sans conséquence.", "C'est l'inverse : le renouvelable est précisément ce qui n'est pas essentiel."),
        o("Des substances spirituelles qui habitent le corps.", "Il s'agit d'une thèse physicaliste : ces parties sont corporelles."),
        o("Les cinq sens externes.", "Les sens sont des facultés, non des parties essentielles."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["revelation", "prophetie"],
      type: "vraifaux",
      affirmation: "Rāzī accepte l'explication d'Ibn Sīnā selon laquelle l'image de l'ange est produite par l'imagination du prophète.",
      juste: false,
      pourquoi: "Rāzī rejette entièrement l'explication psychologique d'Ibn Sīnā : la forme et le contenu de l'Écriture sont totalement divins, Gabriel les reçoit tels qu'il les transmet.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["revelation"],
      type: "nombre",
      question: "Combien d'hypothèses Rāzī propose-t-il pour expliquer comment Gabriel a reçu la parole de Dieu, qui n'est ni lettres ni sons ?",
      reponse: 3,
      pourquoi: "Trois : une oreille créée pour entendre cette parole, une écriture sur la Table préservée, des sons créés avec la connaissance nécessaire qu'ils expriment son sens.",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["essences"],
      type: "qcm",
      question: "Quelle est la thèse de Fakhr al-Dīn al-Rāzī sur les âmes humaines ?",
      options: [
        o("Elles varient dans leur essence même.", "Il suit Abū l-Barakāt et les spécialistes des talismans : la diversité est dans l'âme avant d'être dans le corps.", true),
        o("Elles sont toutes de même essence, la diversité venant des humeurs.", "C'est la thèse d'Ibn Sīnā."),
        o("Elles sont identiques à celles des animaux et ne diffèrent que par les corps.", "C'est la thèse d'Abū Bakr al-Rāzī, à la suite de Platon."),
        o("Elles n'existent pas : l'homme est un corps.", "C'est le physicalisme du kalām, que Rāzī a abandonné."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["pouvoir"],
      type: "qcm",
      question: "Quels sont les trois mots que les ashʿarites tiennent pour équivalents dans la désignation du pouvoir ?",
      options: [
        o("*Qudra*, *quwwa* et *istiṭāʿa*.", "Selon Ibn Fūrak, ces trois mots désignent la même capacité.", true),
        o("*Irāda*, *shahwa* et *mayl*.", "Ce sont des termes de la volonté et du désir, que l'on doit distinguer."),
        o("*Nafs*, *rūḥ* et *ʿaql*.", "Ce sont des termes de l'âme, non du pouvoir."),
        o("*ʿAjz*, *zamin* et *muʿāq*.", "Ce sont des termes de l'incapacité et de l'infirmité."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["pouvoir"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, l'incapacité (*ʿajz*) est la simple absence de pouvoir.",
      juste: false,
      pourquoi: "Al-Ījī la tient pour un accident existentiel, contraire du pouvoir, contre Abū Hāshim al-Jubbāʾī qui la tient pour privative.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["facultes"],
      type: "qcm",
      question: "Quelles facultés animales motrices la division d'Ibn Sīnā nomme-t-elle ?",
      options: [
        o("L'appétit (*shahwa*) et l'irascible (*ghaḍab*).", "Le premier porte vers ce qui plaît, le second repousse ce qui nuit.", true),
        o("L'intellect théorique et l'intellect pratique.", "Ce sont des facultés rationnelles."),
        o("Les cinq sens externes.", "Ce sont des facultés perceptives."),
        o("La nutrition et la croissance.", "Ce sont des facultés végétatives."),
      ],
    },
    // ── niveau 3
    {
      id: "e18",
      niveau: 3,
      notions: ["facultes"],
      type: "qcm",
      question: "En quoi Rāzī s'écarte-t-il d'Ibn Sīnā sur les facultés animales ?",
      options: [
        o("Il les tient pour de purs attributs de l'âme rationnelle, non pour des facultés corporelles.", "Seules les facultés végétatives sont physiques : c'est la thèse de l'unité de l'âme.", true),
        o("Il nie qu'il existe des facultés animales.", "Il les admet, mais change leur statut."),
        o("Il les tient pour corporelles, alors qu'Ibn Sīnā les tient pour spirituelles.", "C'est l'inverse : Ibn Sīnā les tient pour corporelles."),
        o("Il n'admet que des facultés végétatives.", "Il admet aussi les facultés animales et rationnelles."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["prophetie"],
      type: "qcm",
      question: "Quels sont les deux traits du prophète dans la psychologie de la prophétie d'Ibn Sīnā ?",
      options: [
        o("Une imagination parfaite, qui présente en images des formes intelligibles, et un intellect parfait qui atteint par intuition les conclusions.", "L'imagination reçoit des formes des âmes célestes ; l'intellect, par contact avec l'Intellect actif, atteint ses conclusions sans syllogisme (*ḥads*).", true),
        o("Une mémoire infaillible et une éloquence exceptionnelle.", "Ces traits ne sont pas ceux de la théorie."),
        o("Une ascèse extrême et un isolement du monde.", "Ces moyens sont de l'ordre de la pratique, non de la théorie psychologique."),
        o("Un corps de nature différente et une âme sans corps.", "La théorie ne postule pas une nature corporelle différente."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["dualisme"],
      type: "qcm",
      question: "Dans l'argument de Rāzī tiré de la sentence « celui qui connaît son âme connaît son Seigneur », quelle est la forme du raisonnement, et quelle réserve faut-il faire ?",
      options: [
        o("Un *modus tollens* (si *nafs* = corps, tous connaîtraient Dieu ; or non ; donc *nafs* ≠ corps), dont l'autorité dépend d'une sentence à l'authenticité contestée.", "La forme est correcte, et plusieurs savants du ḥadīth jugent la sentence non établie.", true),
        o("Un *modus ponens* tiré d'un hadith authentique du Prophète.", "La forme n'est pas un *modus ponens*, et l'authenticité est contestée."),
        o("Une preuve par l'absurde de l'existence de Dieu.", "L'argument porte sur la nature de la *nafs*, non sur l'existence de Dieu."),
        o("Une induction à partir de l'observation des animaux.", "Il n'y a aucune observation des animaux dans cet argument."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["motif"],
      type: "qcm",
      question: "Que répond Rāzī à l'objection du doigt qu'on bouge en réfléchissant, sans raison ?",
      options: [
        o("Que l'acte ne se produit que si l'agent l'a voulu, et qu'il a un léger bénéfice, souvent inconscient.", "Par exemple, éviter l'ennui de l'immobilité ou rompre une habitude gênante.", true),
        o("Qu'un acte sans motif est parfaitement possible.", "Rāzī soutient le contraire : tout acte a un motif."),
        o("Que ce mouvement est une contrainte du corps.", "Il le tient pour un acte intentionnel, non pour un mouvement contraint."),
        o("Qu'il s'agit d'un miracle.", "Aucun recours au miracle dans sa réponse."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["volonte"],
      type: "vraifaux",
      affirmation: "Pour les ashʿarites, la volonté divine est efficace (ce que Dieu veut existe), tandis que la volonté du serviteur est contingente et peut être contrariée.",
      juste: true,
      pourquoi: "C'est le consensus ashʿarite rapporté par al-Ījī (*Mawāqif*, p. 148) : la volonté divine entraîne l'existence de son objet, la volonté humaine peut être contrariée.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["pouvoir"],
      type: "qcm",
      question: "Que soutient Bishr b. al-Muʿtamir sur le pouvoir contingent ?",
      options: [
        o("Que c'est un attribut privatif : l'absence de défauts dans la constitution du corps.", "Une définition par l'absence : le pouvoir n'ajoute aucune réalité propre.", true),
        o("Que c'est un accident créé par Dieu avec l'acte.", "C'est la thèse d'al-Ashʿarī et d'al-Ījī."),
        o("Que c'est une substance indépendante du corps.", "Bishr ne soutient pas cela."),
        o("Que le pouvoir n'existe pas.", "Il admet le pouvoir, mais le tient pour la santé du corps."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["action"],
      type: "qcm",
      question: "Pourquoi, selon ʿAbd al-Jabbār, les mouvements d'un dormeur ne sont-ils pas des actions portant valeur ou disvaleur ?",
      options: [
        o("Parce qu'ils manquent d'au moins une des deux conditions de l'action (pouvoir, savoir).", "Un mouvement privé de l'une des deux conditions n'a aucune propriété réelle en dehors de son existence.", true),
        o("Parce que Dieu les interdit.", "Ce n'est pas le fondement de la thèse."),
        o("Parce qu'ils sont trop brefs.", "La brièveté n'entre pas en jeu."),
        o("Parce que le dormeur n'a pas de corps.", "Le dormeur a un corps ; c'est l'agentivité qui manque."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["lien"],
      type: "vraifaux",
      affirmation: "Selon Rāzī, l'âme se sert du corps comme d'un instrument pour acquérir la connaissance et se perfectionner, puis retourne à son royaume originel.",
      juste: true,
      pourquoi: "C'est la finalité du lien âme-corps : le corps est l'instrument (*āla*), l'état dans le corps est un exil (*ghurba*), le retour est celui vers le *waṭan aṣlī*.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["revelation"],
      type: "qcm",
      question: "Laquelle des trois hypothèses de Rāzī suppose que Gabriel lit un texte écrit ?",
      options: [
        o("La deuxième : une écriture inscrite sur la Table préservée.", "Dieu y aurait inscrit le Coran dans sa composition exacte, que Gabriel aurait lue et mémorisée.", true),
        o("La première : une oreille créée.", "Elle passe par l'audition, non par la lecture."),
        o("La troisième : des sons distincts créés.", "Elle passe aussi par l'audition."),
        o("Aucune.", "La deuxième le suppose."),
      ],
    },
    // ── niveau 4
    {
      id: "e27",
      niveau: 4,
      notions: ["homme-volant"],
      type: "qcm",
      question: "Quelle étape de l'argument de l'homme volant est la plus contestée ?",
      options: [
        o("Passer de « il affirme son soi sans affirmer son corps » à « son soi n'est pas son corps » : ce qu'on connaît ou conçoit séparément est-il réellement distinct ?", "C'est le pas du conceptuel au réel : on peut penser à l'eau sans penser à H₂O, et pourtant eau et H₂O ne sont pas deux choses.", true),
        o("Supposer qu'un homme puisse exister.", "La supposition d'un être imaginé n'est pas ce qui est en jeu."),
        o("Affirmer qu'il a des yeux.", "Ses yeux sont voilés ; ce n'est pas le point."),
        o("Admettre qu'un corps peut tomber.", "La chute n'intervient pas dans l'argument."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["homme-volant"],
      type: "qcm",
      question: "Quelle différence y a-t-il entre l'homme volant d'Ibn Sīnā et l'homme dans la maison d'Abū Bakr al-Rāzī ?",
      options: [
        o("Le second a encore le toucher du sol ; la privation est moins radicale, et il illustre la conscience du temps sans mouvement.", "Cela suffit à son but : le toucher ne donne pas accès au mouvement, en particulier céleste.", true),
        o("Le premier illustre le temps, le second le soi.", "C'est l'inverse : l'homme volant illustre le soi, l'homme assis le temps."),
        o("Les deux sont identiques.", "Leurs configurations et leurs fins diffèrent."),
        o("Le second n'a aucune perception.", "Il garde le toucher."),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["homme-volant"],
      type: "qcm",
      question: "Quelle est la réponse « ad hominem » que Rāzī peut faire à qui conteste le test de l'indépendance conceptuelle ?",
      options: [
        o("Qu'Ibn Sīnā emploie notoirement le même test dans l'homme volant.", "L'adversaire avicennien ne peut récuser un procédé qu'il emploie lui-même.", true),
        o("Que l'objection est contraire à un hadith.", "Aucun hadith n'est invoqué."),
        o("Que l'objecteur ignore l'arabe.", "Argument sans rapport avec la question."),
        o("Que l'indépendance conceptuelle est toujours une preuve démonstrative.", "Rāzī ne soutient pas cela."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["lien"],
      type: "qcm",
      question: "Dans l'objection de Rāzī au composé d'âme et de corps, quelle conséquence absurde tire-t-il de l'idée que le contrôle (*tadbīr*) suffit à faire de l'âme la différence du corps ?",
      options: [
        o("Que Dieu, qui contrôle le monde, serait la différence du « monde ».", "Réduction à l'absurde : le contrôle ne peut suffire à faire d'une chose la différence d'une autre.", true),
        o("Que l'âme serait immortelle.", "Ce n'est pas la conséquence tirée."),
        o("Que le corps n'existerait pas.", "Rien de tel n'est dit."),
        o("Que l'homme serait un ange.", "Rien de tel n'est dit."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["action", "volonte"],
      type: "qcm",
      question: "Dans le débat sur le *ḥusn* et le *qubḥ*, que nie al-Ījī à l'adversaire qui tient que connaître le *qubḥ* et être enclin à l'éviter suffisent à l'éviter ?",
      options: [
        o("L'implication : ni connaître le *qubḥ* ni être enclin à l'éviter n'entraîne l'abstention.", "Il distingue le jugement potentiel (propension) du jugement actuel.", true),
        o("Que le *qubḥ* existe.", "Il ne nie pas son existence."),
        o("Que l'esprit puisse connaître quoi que ce soit.", "Il admet la connaissance."),
        o("Que l'on soit enclin à quoi que ce soit.", "Il admet les inclinations."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["choix"],
      type: "qcm",
      question: "Pourquoi la précision d'Ibn Kemāl sur la *dāʿiya* (impulsion motivante) crée-t-elle une tension avec sa thèse d'un choix véritable ?",
      options: [
        o("Parce que, si la motivation est créée par Dieu sans rôle indépendant du serviteur, le choix semble en dernière analyse déterminé par Dieu.", "Deux lectures sont possibles : contrainte intermédiaire, ou compatibilisme.", true),
        o("Parce qu'elle nie l'existence du cœur.", "Elle ne le nie pas."),
        o("Parce qu'elle remplace la volonté par le désir.", "Elle ne fait pas cette substitution."),
        o("Parce qu'elle affirme la délégation totale des actes à l'homme.", "Ibn Kemāl rejette la délégation."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["motif", "choix"],
      type: "vraifaux",
      affirmation: "Pour Rāzī, l'agent contrôle les six facteurs qui forment son caractère.",
      juste: false,
      pourquoi: "Rāzī soutient le contraire : l'agent n'a aucun contrôle sur ces facteurs, ce qui nourrit sa thèse que les motifs s'imposent à lui.",
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["volonte"],
      type: "qcm",
      question: "Quelle est la forme logique de l'argument d'al-Ījī sur le médicament amer (on peut vouloir le boire sans le désirer) ?",
      options: [
        o("Un contre-exemple : l'identité de la volonté et du désir entraînerait leur coexistence dans tous les cas ; un cas de volonté sans désir la réfute.", "Un seul cas où l'une est présente sans l'autre suffit à les distinguer.", true),
        o("Une induction à partir de nombreux cas de volonté sans désir.", "Un seul cas suffit ; il ne s'agit pas d'une induction."),
        o("Une preuve par l'autorité d'al-Ashʿarī.", "Le raisonnement n'invoque pas d'autorité."),
        o("Un cercle logique.", "Il n'y a pas de cercle : la conclusion n'est pas supposée par les prémisses."),
      ],
    },
    // ── niveau 5
    {
      id: "e35",
      niveau: 5,
      notions: ["essences"],
      type: "qcm",
      plusieurs: true,
      question: "Quelles affirmations sont justes sur les trois théories de la diversité des âmes ?",
      options: [
        o("Pour Abū Bakr al-Rāzī, humains et animaux ont des âmes identiques, que différencient leurs natures physiques.", "C'est la thèse reçue de Platon et d'autres anciens.", true),
        o("Pour Ibn Sīnā, les âmes humaines ont la même essence non physique, et leurs différences éthiques tiennent aux humeurs du corps.", "Il suit Aristote : les âmes animales sont physiques, les humaines toutes de même essence.", true),
        o("Pour Fakhr al-Dīn, les âmes humaines varient en essence, et les âmes planétaires en sont les sources.", "C'est sa thèse ultérieure, sous l'influence d'Abū l-Barakāt et des spécialistes des talismans.", true),
        o("Pour Ibn Sīnā, les âmes humaines proviennent des âmes planétaires.", "Pour les philosophes, le producteur des âmes humaines est l'Intellect actif ; Rāzī rejette cette notion."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["pouvoir"],
      type: "qcm",
      question: "L'exemple d'al-Jurjānī (escalader volontairement / tomber) est invoqué pour établir que le pouvoir est un accident distinct. Que montre-t-il exactement ?",
      options: [
        o("Une différence nécessaire entre mouvement volontaire et mouvement subi, mais non que cette différence soit un accident distinct de la santé du corps.", "Un défenseur de Bishr peut dire que la santé du corps *est* cette différence : l'exemple n'est pas démonstratif.", true),
        o("Que le pouvoir est un accident démontrable de façon décisive.", "L'exemple ne démontre pas cela."),
        o("Que la santé du corps n'existe pas.", "Il ne dit rien de tel."),
        o("Que l'incapacité est un état privatif.", "L'exemple ne porte pas sur l'incapacité."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["lexique"],
      type: "qcm",
      question: "Dans le vocabulaire de Jean Alphonse, à quel élément de la triade vouloir-savoir-pouvoir correspond le *determinum* ?",
      options: [
        o("Au pouvoir : le *determinum* est l'investissement du pouvoir agir (le corps qui détermine).", "Le *preferendum* correspond au vouloir et le *referendum* au savoir qualificatif.", true),
        o("Au vouloir.", "C'est le *preferendum*."),
        o("Au savoir.", "C'est le *referendum*."),
        o("À aucun des trois.", "Les trois termes forment une triade."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["lexique"],
      type: "qcm",
      question: "Quelle correction convient aux termes de la source d'Alphonse ?",
      options: [
        o("Hopkins parle d'*inscape* et d'*instress*, non d'« intress » ; et *dictamen rationis* chez Thomas d'Aquin est le jugement de la raison.", "Ces deux corrections rétablissent les termes exacts.", true),
        o("Hopkins est un philosophe médiéval arabe.", "C'est un poète anglais (1844-1889)."),
        o("« Motifène » est un terme classique de la scolastique.", "C'est un néologisme de l'auteur, pour l'unité minimale de la motivation."),
        o("*Dictamen* désigne une réaction provoquée par le milieu.", "C'est l'inverse : une impulsion endogène."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["choix"],
      type: "qcm",
      question: "Qu'est-ce qui sépare la lecture « contrainte intermédiaire » de la lecture « compatibiliste » d'Ibn Kemāl ?",
      options: [
        o("La question de savoir si la liberté exige que l'agent soit l'origine dernière de ses motifs.", "Rāzī dit oui et conclut à la contrainte ; la lecture compatibiliste dit que ce n'est pas exigé.", true),
        o("La question de savoir si Dieu existe.", "Les deux lectures supposent Son existence."),
        o("La question de savoir si les motifs existent.", "Les deux lectures admettent les motifs."),
        o("La question de savoir si le Coran est parole de Dieu.", "Ce n'est pas en jeu ici."),
      ],
    },
  ],
};
