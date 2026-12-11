import type { Chapitre } from "../types";

export const cinqArts: Chapitre = {
  id: "cinq-arts",
  titre: "Les cinq arts",
  resume:
    "La matière des syllogismes selon qu'elle vise la certitude, la dispute, la persuasion, l'émotion ou la tromperie : burhān, jadal, khaṭāba, shiʿr et safsaṭa, avec les six sortes de prémisses certaines et la conclusion des manuels.",
  notions: [
    { id: "matiere-forme", nom: "Forme et matière (mādda) du syllogisme" },
    { id: "cinq-arts", nom: "Les cinq arts (ṣināʿāt) et leur but" },
    { id: "yaqiniyyat", nom: "Les six prémisses certaines (yaqīniyyāt)" },
    { id: "burhan", nom: "Le burhān (preuve démonstrative)" },
    { id: "limmi-inni", nom: "Burhān limmī et burhān innī" },
    { id: "jadal", nom: "Le jadal (dialectique) : mashhūrāt et musallamāt" },
    { id: "khataba", nom: "La khaṭāba (rhétorique) : maqbūlāt et maẓnūnāt" },
    { id: "shir", nom: "Le shiʿr (poétique) : mukhayyalāt" },
    { id: "safsata", nom: "La safsaṭa et la mughālaṭa : wahmiyyāt, mushabbahāt, sources d'erreur" },
    { id: "menteur", nom: "Sophismes, Menteur et paradoxes" },
    { id: "khatima", nom: "La conclusion des manuels : parties de la science et ruʾūs" },
    { id: "mineure-majeure", nom: "Logique mineure (forme) et logique majeure (matière)" },
    { id: "degradation", nom: "La règle de la prémisse la moins sûre" },
    { id: "familles-variables", nom: "Prémisses évidentes et spéculatives ; le compte variable des familles certaines" },
    { id: "sens-internes", nom: "Sens externes et internes ; intuition (ḥads) et pensée (fikr)" },
    { id: "tawatur", nom: "Le tawātur : nombre de rapporteurs et objection" },
    { id: "burhan-coran", nom: "Les burhāns coraniques : la résurrection et la rétribution" },
    { id: "mashhurat", nom: "Les mashhūrāt : origines, relativité, différence avec les évidences premières" },
    { id: "musallamat-ilzam", nom: "Les musallamāt, l'ilzām et la prémisse ilzāmiyya" },
    { id: "khataba-presomption", nom: "Maqbūlāt, maẓnūnāt et conjectures prépondérantes" },
    { id: "shir-effet", nom: "Le shiʿr : qabḍ et basṭ, style, exemples" },
    { id: "noms-sophistique", nom: "Mughālaṭa, safsaṭa, mushāghaba : noms, statut, utilité accidentelle" },
    { id: "mushabbahat", nom: "Wahmiyyāt et mushabbahāt de forme et de sens" },
    { id: "erreurs-enonce", nom: "Les erreurs de l'énoncé : équivoque, figure, morphologie, pronom, composition, division" },
    { id: "erreurs-matiere", nom: "Les erreurs de signification : aspect, puissance et acte, « seul », majeure naturelle" },
    { id: "erreurs-negation", nom: "Négation, privation, ressemblance : portée et étendue d'une règle" },
    { id: "second-ordre", nom: "Prendre un concept de l'esprit pour une chose du monde" },
    { id: "mabadi-sortes", nom: "Les principes d'une science : conceptuels, assentimentaux, postulats, introductions" },
    { id: "masail-sujets", nom: "Les questions d'une science : leurs sujets et leurs prédicats ; le sujet qu'on ne démontre pas" },
    { id: "ruus-modes", nom: "Les huit têtes et leurs raisons ; les quatre modes d'enseignement" },
  ],
  sections: [
    {
      id: "matiere",
      titre: "Forme et matière",
      blocs: [
        {
          b: "p",
          t: "Au chapitre « Le syllogisme », tu as appris à juger la **forme** des syllogismes : un mode est productif ou ne l'est pas. Mais un argument peut avoir une bonne forme et mener à l'erreur. Il faut donc regarder aussi **ce dont on parle** : les prémisses elles-mêmes.",
        },
        {
          b: "def",
          titre: "forme (ṣūra) et matière (mādda)",
          t: [
            "La **forme** (ṣūra, صورة) du syllogisme est sa disposition : figure, mode, place du moyen terme.",
            "La **matière** (mādda, مادة) est la nature de ses prémisses : sont-elles certaines, probables, admises, trompeuses ?",
          ],
        },
        {
          b: "p",
          t: "Pour qu'un syllogisme **prouve** une conclusion, il faut deux choses : une forme productive, et des prémisses vraies. Si l'une manque, il n'établit rien. La logique formelle, qui occupe presque tout ce cours, ne s'occupe que de la première. Les manuels arabes ajoutent un grand chapitre sur la seconde : les **cinq arts**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Forme valide, matière vraie", t: "La conclusion est **établie**. C'est le burhān." },
            { titre: "Forme valide, matière fausse", t: "La conclusion suit, mais elle n'est pas prouvée. Elle peut être vraie ou fausse." },
            { titre: "Forme invalide", t: "Rien ne suit, quelle que soit la matière. Une conclusion vraie y serait un hasard." },
          ],
        },
        {
          b: "def",
          titre: "logique mineure et logique majeure",
          t: [
            "La tradition scolaire, surtout celle des manuels néoscolastiques, partage la logique en deux parties. La **logique mineure** (dite aussi formelle) étudie la bonne **forme** : les termes, les propositions, la conversion et la contradiction, les figures du syllogisme. La **logique majeure** (dite matérielle) étudie la **matière** : la valeur des prémisses, les catégories et les prédicables, les cinq arts, les sophismes, les topiques.",
            "Les manuels arabes ne portent pas ces noms, mais leur partage est voisin : d'un côté les chapitres sur le sens, les termes, les propositions et le syllogisme, qui règlent la forme ; de l'autre les ṣināʿāt, qui règlent la matière. Où ranger les universaux et la définition varie selon les auteurs : on les traite comme des instruments de la forme ou comme une matière déjà élaborée.",
          ],
        },
      ],
    },
    {
      id: "arts",
      titre: "Les cinq arts (ṣināʿāt)",
      blocs: [
        {
          b: "p",
          t: "On choisit les prémisses selon **ce qu'on veut obtenir de l'interlocuteur**. Les logiciens arabes, à la suite d'al-Fārābī et d'Ibn Sīnā, qui ont fait entrer dans la logique la Rhétorique et la Poétique d'Aristote, distinguent cinq buts, donc cinq « arts » (ṣināʿāt, صناعات), chacun avec sa matière propre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Burhān (برهان), démonstration", t: "But : la **certitude** (yaqīn). Matière : les prémisses certaines (yaqīniyyāt)." },
            { titre: "Jadal (جدل), dialectique", t: "But : **réduire l'adversaire au silence** (ilzām), défendre sa position, ou convaincre celui qui ne peut suivre une démonstration. Matière : les mashhūrāt (opinions répandues) et les musallamāt (thèses concédées par l'adversaire)." },
            { titre: "Khaṭāba (خطابة), rhétorique", t: "But : **persuader** (iqnāʿ). Matière : les maqbūlāt (propos reçus de sources fiables) et les maẓnūnāt (opinions probables)." },
            { titre: "Shiʿr (شعر), poétique", t: "But : **éveiller l'imagination et l'émotion** (takhyīl). Matière : les mukhayyalāt (propos imageants)." },
            { titre: "Safsaṭa (سفسطة), sophistique", t: "But : **tromper** (taghlīṭ). Matière : les wahmiyyāt (fausses évidences de l'imagination) et les mushabbahāt (propositions qui ressemblent à des vérités)." },
          ],
        },
        {
          b: "rem",
          t: "Le burhān s'adresse à l'**esprit qui veut savoir** ; le jadal, à l'adversaire ou au partenaire de discussion ; la khaṭāba, au public ; la poétique, à l'âme ; la sophistique, à la ruse. Cette liste suit l'ordre de dignité des manuels. Elle dérive de l'*Organon* d'Aristote (Seconds Analytiques, Topiques, Rhétorique, Poétique, Réfutations sophistiques), dont les écoles arabes ont fait un seul tableau. Dans l'ordre où elles lisaient l'*Organon*, les Réfutations sophistiques venaient avant la Rhétorique et la Poétique : l'ordre des manuels n'est donc pas celui des livres. Le chapitre « L'Organon, la dialectique et les sophismes » de la logique « Syllogistique » étudie ces livres.",
        },
        {
          b: "h",
          t: "Un syllogisme vaut ce que vaut sa prémisse la moins sûre",
        },
        {
          b: "p",
          t: "Les cinq arts se distinguent par la matière de leurs prémisses. Il en découle une règle que le *Mirqāt* énonce : **dès qu'une seule prémisse n'est pas démonstrative, le syllogisme n'est pas démonstratif**, même si l'autre est certaine. Si l'une est dialectique, rhétorique ou poétique, le syllogisme est dialectique, rhétorique ou poétique. Le manuel compare le syllogisme à un mélange du plus lourd et du plus léger, que le plus léger emporte : la conclusion suit la prémisse la plus faible, non plus en quantité et en qualité (voir « La règle de la prémisse la plus faible » dans le chapitre « Le syllogisme »), mais en **force de certitude**.",
        },
        {
          b: "ex",
          titre: "une route coupée",
          t: "Un seul voyageur rapporte que la route est coupée par la crue : c'est une prémisse reçue de lui (maqbūla), non certaine. « Toute route coupée par la crue est impraticable » est une évidence. Le syllogisme « cette route est coupée ; toute route coupée est impraticable ; donc cette route est impraticable » a une forme parfaite et une prémisse certaine, mais sa conclusion est seulement **persuasive** : elle vaut ce que vaut le rapport du voyageur.",
        },
      ],
    },
    {
      id: "burhan",
      titre: "Le burhān et les six prémisses certaines",
      blocs: [
        {
          b: "def",
          titre: "burhān (برهان)",
          t: "Le **burhān** est un syllogisme valide dont les prémisses sont **certaines** (yaqīniyya) : il produit donc une conclusion certaine. C'est l'art le plus noble. Ses prémisses peuvent être **évidentes** (badīhiyya) ou **spéculatives** (naẓariyya), pourvu qu'elles aient été établies avec certitude : une prémisse spéculative est certaine parce qu'elle a été démontrée auparavant, par un autre burhān. Le *Mirqāt* écarte ainsi l'opinion de ceux qui limitaient la démonstration aux seules évidences.",
        },
        {
          b: "p",
          t: "Les prémisses du burhān ne s'obtiennent pas par la simple discussion. Ibn Sīnā les range en **six familles**, que reprennent les manuels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Awwaliyyāt (أوليات), évidences premières", t: "Elles s'imposent dès que l'on comprend leurs termes. Exemples : « Le tout est plus grand que sa partie » ; « Deux choses égales à une troisième sont égales entre elles »." },
            { titre: "Mushāhadāt (مشاهدات), constats", t: "Deux sortes : les **ḥissiyyāt**, perçues par les cinq sens externes (vue, ouïe, odorat, goût, toucher : « Le soleil est lumineux », « Le feu est chaud »), et les **wijdāniyyāt**, perçues en soi par les sens internes (« J'ai faim », « J'éprouve de la joie »)." },
            { titre: "Mujarrabāt (مجربات), expériences", t: "Fruit de l'expérience répétée jusqu'à ce que l'esprit ne doute plus : « La scammonée purge la bile » (l'exemple classique des manuels) ; « L'eau éteint le feu » ; « Le fer se dilate à la chaleur »." },
            { titre: "Mutawātirāt (متواترات), informations concordantes", t: "Rapportées par tant de témoins indépendants qu'un accord pour mentir est inconcevable : l'existence d'une ville lointaine, d'un événement connu de tous. Les manuels citent aussi le fait que Muḥammad a revendiqué la prophétie et accompli des signes extraordinaires : transmis par tant de voies que leur accord sur le mensonge est inconcevable, il est pour eux un mutawātir." },
            { titre: "Ḥadsiyyāt (حدسيات), intuitions", t: "Saisies par un trait de l'esprit, à partir d'indices convergents : « La lumière de la lune vient du soleil », en voyant ses phases changer selon sa position. L'intuition (ḥads) est l'apparition d'un seul trait, sans effort, des principes qui mènent à la conclusion, ou de la conclusion aux principes ; elle diffère de la pensée (fikr), qui exige deux mouvements (voir plus bas)." },
            { titre: "Fiṭriyyāt (فطريات), évidences accompagnées de leur preuve", t: "Ce sont des propositions dont la preuve (le moyen terme) est présente à l'esprit en même temps qu'elles, au point qu'on la fait sans y penser : « Quatre est pair », car on y voit deux moitiés égales. On les appelle aussi « propositions dont les syllogismes sont avec elles » (qaḍāyā qiyāsātuhā maʿahā)." },
          ],
        },
        {
          b: "p",
          t: "Le **Sullam** d'al-Akhḍarī, composé pour les débutants, compte lui aussi six familles, mais découpe autrement : il réserve les mushāhadāt aux constats intérieurs, met à part les **maḥsūsāt** (محسوسات), les données des sens externes (« le soleil se lève »), que les autres manuels rangent dans les mushāhadāt, et ne retient pas les fiṭriyyāt.",
        },
        {
          b: "piege",
          titre: "attention aux mujarrabāt",
          t: "Une expérience ne donne la certitude que si elle est **répétée sans exception** et si l'esprit écarte la coïncidence (la tradition parle d'un syllogisme caché dans l'expérience : « si c'était un hasard, cela ne se répéterait pas toujours »). Quelques essais ne donnent qu'une opinion (ẓann), comme dans l'induction incomplète du chapitre précédent.",
        },
        {
          b: "p",
          t: "Les familles et leur nombre ne sont pas figés. Le *Tahdhīb* d'al-Taftāzānī n'écrit pas fiṭriyyāt en sixième place mais **naẓariyyāt**, les propositions spéculatives : d'abord inconnues, elles s'obtiennent du connu par la réflexion et se tiennent ensuite pour certaines, comme « le monde est originé », tiré de « le monde change ; tout ce qui change est originé ». Les deux listes ne s'opposent pas : les fiṭriyyāt ont leur raisonnement présent à l'esprit en même temps qu'elles, les naẓariyyāt exigent que la preuve en soit faite. Lis donc « six familles » comme un compte qui varie d'un manuel à l'autre.",
        },
        {
          b: "h",
          t: "Les sens externes et les sens internes",
        },
        {
          b: "p",
          t: "Les ḥissiyyāt viennent des cinq sens externes. Les wijdāniyyāt viennent des **sens internes** (al-ḥawāss al-bāṭina), que la psychologie des philosophes arabes compte au nombre de cinq.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Le sens commun (ḥiss mushtarak)",
              t: "Il reçoit et rassemble les formes envoyées par les sens externes.",
            },
            {
              titre: "L'imagination (khayāl)",
              t: "Le magasin des formes : elle les conserve quand l'objet est absent.",
            },
            {
              titre: "L'estimation (wahm)",
              t: "Elle saisit les significations individuelles non sensibles : l'exemple traditionnel d'Ibn Sīnā est l'hostilité du loup, que perçoit le mouton sans qu'aucun sens externe ne la lui montre.",
            },
            {
              titre: "La mémoire (ḥāfiẓa)",
              t: "Le magasin de ces significations.",
            },
            {
              titre: "La faculté composante (mutaṣarrifa)",
              t: "Elle analyse et combine formes et significations : c'est elle qui fabrique des chimères.",
            },
          ],
        },
        {
          b: "rem",
          t: "Les concepts universels ne sont pas saisis par les sens internes mais par l'intellect (ʿaql) : ils n'entrent pas dans les wijdāniyyāt. Seuls en font partie le sentiment de la faim ou de la soif et la perception de ses propres états. Cette liste éclaire aussi la safsaṭa : les wahmiyyāt, plus bas, viennent de l'estimation.",
        },
        {
          b: "h",
          t: "Intuition (ḥads) et pensée (fikr)",
        },
        {
          b: "p",
          t: "La **pensée** (fikr) fait parcourir à l'esprit deux mouvements successifs : de la question vers les principes, puis des principes vers la conclusion. L'**intuition** (ḥads) saisit d'un seul trait, sans mouvement mental, les principes qui mènent à une conclusion, ou la conclusion à partir de ses principes. Elle vient le plus souvent après un long désir de savoir et de la fatigue, sans que ce soit une condition. Les hommes diffèrent beaucoup à cet égard : certains ont des intuitions nombreuses et fortes (le *Mirqāt* pense à ceux que Dieu aide : sages, saints, prophètes), d'autres peu et faibles, d'autres aucune.",
        },
        {
          b: "h",
          t: "Le tawātur : combien de témoins, et l'objection",
        },
        {
          b: "p",
          t: "Les savants ne s'accordent pas sur le **nombre minimal** de rapporteurs qui fait un tawātur : quatre pour les uns, dix pour d'autres, quarante pour d'autres encore. Le *Mirqāt* retient qu'il n'y a pas de nombre fixe : tout dépend de la fiabilité des rapporteurs et de la nature de l'événement. La condition décisive est que le rapport **produise la certitude**, et que les rapporteurs soient indépendants.",
        },
        {
          b: "p",
          t: "Une objection circule : certains logiciens écartent le mutawātir des prémisses du burhān, car la transmission est exposée à l'erreur et à l'inexactitude de plusieurs côtés. Réponse du *Mirqāt* : lorsque les conditions sont remplies (nombre, indépendance, impossibilité d'un accord pour mentir), la transmission produit souvent la certitude, et la raison, qui reconnaît ces conditions, y a sa part. On aurait raison d'écarter une transmission **pure**, où la raison n'interviendrait pas : ce n'est pas le cas du tawātur.",
        },
        {
          b: "h",
          t: "Deux sortes de démonstration",
        },
        {
          b: "def",
          titre: "burhān limmī (برهان لمي) et burhān innī (برهان إني)",
          t: [
            "Le **burhān limmī** (de « limā ? », « pourquoi ? ») va de la **cause à l'effet** : son moyen terme est la cause de l'existence de ce qu'on prouve. Il dit **pourquoi** la chose est.",
            "Le **burhān innī** (de « inna », « que ») va de l'**effet à la cause**, ou d'un effet à un autre effet : son moyen terme prouve que la chose **est**, sans dire pourquoi. Il dit **que** la chose est.",
          ],
        },
        {
          b: "ex",
          titre: "le bois et le feu",
          t: [
            "**Limmī** : « Ce bois est touché par le feu ; tout bois touché par le feu brûle ; donc ce bois brûle. » Le contact avec le feu est la cause de la combustion.",
            "**Innī** : « Il y a de la fumée là-bas ; partout où il y a de la fumée, il y a du feu ; donc il y a du feu là-bas. » La fumée est l'effet du feu : elle le prouve, mais ne l'explique pas.",
          ],
        },
        {
          b: "p",
          t: "Le limmī est plus parfait, car il livre la **connaissance par la cause**. Mais on ne le peut pas toujours : quand la cause est cachée, on se contente de l'innī. En théologie, les preuves de l'existence de Dieu par ses œuvres sont de ce second type ; en médecine, le diagnostic à partir des symptômes aussi.",
        },
        {
          b: "ex",
          titre: "la fièvre, dans les deux sens",
          t: [
            "Les manuels prennent aussi le même couple de termes et le lisent dans les deux sens. **Limmī** : « Zayd a un trouble des humeurs ; tout homme qui a un trouble des humeurs a de la fièvre ; donc Zayd a de la fièvre. » Le trouble des humeurs est la cause de la fièvre, dans l'esprit comme dans la réalité.",
            "**Innī** : « Zayd a de la fièvre ; tout fiévreux a un trouble des humeurs ; donc Zayd a un trouble des humeurs. » La fièvre est ici le signe qui prouve la cause sans l'expliquer : dans la réalité, c'est l'inverse. L'exemple est là pour la forme du raisonnement, non pour la médecine moderne, qui ne reprend pas cette causalité.",
          ],
        },
        {
          b: "histoire",
          titre: "la médecine des humeurs",
          t: "La médecine ancienne explique la santé et le caractère par quatre humeurs : le sang, le phlegme, la bile jaune et la bile noire. On rattache à Hippocrate (Vᵉ-IVᵉ siècle avant J.-C.) son application à la médecine, et Galien (IIᵉ siècle) la complète par les qualités chaud, froid, humide et sec. Les médecins musulmans l'ont reprise et développée, notamment Ibn Sīnā dans son *Canon de la médecine*, resté manuel de référence des universités d'Europe jusqu'au XVIIᵉ siècle. C'est de cette médecine que les logiciens tirent leurs exemples de causalité.",
        },
        {
          b: "h",
          t: "Des burhāns tirés du Coran",
        },
        {
          b: "p",
          t: "Les manuels aiment illustrer le burhān par des arguments du Coran, où ils voient des prémisses rationnelles certaines. Voici deux exemples, dans les formes que leur donnent les commentateurs.",
        },
        {
          b: "ex",
          titre: "la résurrection",
          t: [
            "Le verset 36:78-79 pose la question de l'incroyant et la réponse : وَضَرَبَ لَنَا مَثَلًا وَنَسِىَ خَلْقَهُۥ قَالَ مَن يُحْىِ ٱلْعِظَٰمَ وَهِىَ رَمِيمٌ (36:78), « Il Nous propose une parabole et oublie sa propre création : “Qui redonnera vie à des ossements tombés en poussière ?” » ; قُلْ يُحْيِيهَا ٱلَّذِىٓ أَنشَأَهَآ أَوَّلَ مَرَّةٍ وَهُوَ بِكُلِّ خَلْقٍ عَلِيمٌ (36:79), « Dis : “Celui qui les a produits la première fois leur redonnera vie, et Il connaît toute création.” »",
            "Les manuels en tirent un syllogisme : celui qui peut créer à partir du néant peut recréer après la mort et l'anéantissement, car les deux actes sont équivalents ; or Allah peut créer à partir du néant ; donc Il peut recréer. La majeure repose sur l'équivalence des deux actes, la mineure sur l'évidence de la création initiale. Certains commentaires le rangent parmi les syllogismes d'exception ; sa forme est celle d'un Barbara, donc d'un iqtirānī.",
          ],
        },
        {
          b: "argument",
          premisses: [
            "∀x(Cx → Rx)",
            "Ca",
          ],
          conclusion: "Ra",
          l: "po",
          legende: "C : « peut créer à partir du néant » ; R : « peut recréer après l'anéantissement » ; a : Allah. C'est un Barbara dont la mineure est singulière.",
        },
        {
          b: "ex",
          titre: "la rétribution",
          t: [
            "أَفَنَجْعَلُ ٱلْمُسْلِمِينَ كَٱلْمُجْرِمِينَ (68:35), « Allons-Nous traiter les soumis comme les criminels ? » ; مَا لَكُمْ كَيْفَ تَحْكُمُونَ (68:36), « Qu'avez-vous, comment jugez-vous ? » Le verset 38:28 l'assortit d'une question voisine : أَمْ نَجْعَلُ ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّٰلِحَٰتِ كَٱلْمُفْسِدِينَ فِى ٱلْأَرْضِ أَمْ نَجْعَلُ ٱلْمُتَّقِينَ كَٱلْفُجَّارِ, « Ou traiterons-Nous ceux qui croient et font le bien comme les corrupteurs sur la terre, ou traiterons-Nous les pieux comme les pervers ? »",
            "Reconstruction en syllogisme d'exception : (1) s'il n'y avait pas de jour de la rétribution, cette vie traiterait de la même manière soumis et criminels, ce qui ferait du Créateur un injuste ; (2) or la justice est un attribut établi du Créateur, donc Il ne les traite pas de la même manière ; (3) donc il existe un jour de la rétribution. La majeure s'appuie sur l'expérience que, dans cette vie, le sort ne suit pas toujours les actes ; la mineure, sur l'attribut de justice.",
          ],
        },
        {
          b: "argument",
          premisses: [
            "¬r → e",
            "¬e",
          ],
          conclusion: "r",
          l: "prop",
          legende: "$r$ : il y a un jour de la rétribution ; $e$ : le Créateur traite de la même manière soumis et criminels. C'est un modus tollens : on nie le conséquent de « sans jour de rétribution, traitement égal », donc on nie l'antécédent.",
        },
        {
          b: "rem",
          t: "Ces exemples illustrent la matière du burhān, non sa forme : la forme est celle de Barbara ou du modus tollens, que le cours a étudiées. Ce qui est en jeu est la certitude des prémisses (l'équivalence des deux actes, la justice du Créateur), que les logiciens-théologiens tiennent pour rationnelle.",
        },
        {
          b: "retenir",
          t: [
            "Burhān = bonne forme + prémisses certaines.",
            "Six familles de prémisses certaines : awwaliyyāt, mushāhadāt, mujarrabāt, mutawātirāt, ḥadsiyyāt, fiṭriyyāt.",
            "Limmī : de la cause à l'effet (pourquoi). Innī : de l'effet à la cause (que).",
          ],
        },
      ],
    },
    {
      id: "autres-arts",
      titre: "Jadal, khaṭāba et shiʿr",
      blocs: [
        {
          b: "h",
          t: "Le jadal (جدل)",
        },
        {
          b: "p",
          t: "Dans la discussion, on ne dispose pas toujours de prémisses certaines. On part alors de ce que **tout le monde admet** ou de ce que **l'adversaire concède**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mashhūrāt (مشهورات), propositions répandues", t: "Admises par la plupart des gens, ou par les sages, sans preuve : « La justice est belle », « Remercier celui qui t'a rendu service est un devoir ». Elles ne sont pas pour autant toujours vraies." },
            { titre: "Musallamāt (مسلّمات), propositions concédées", t: "Admises **par l'adversaire** (ou par les deux parties) pour les besoins de la discussion. On s'en sert pour le réduire au silence : on prouve qu'il se contredit en partant de ce qu'il a concédé." },
          ],
        },
        {
          b: "p",
          t: "Le jadal n'établit pas la vérité : il montre qu'une thèse est **soutenable** ou **insoutenable** à partir de ce qu'on a accordé. Dans les sciences de la tradition (fiqh, kalām), il sert à défendre une position et à réfuter celle d'autrui.",
        },
        {
          b: "h",
          t: "Les origines des mashhūrāt, et leur relativité",
        },
        {
          b: "p",
          t: "Les propositions répandues viennent de trois sortes d'accord.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Par intérêt commun",
              t: "Les gens y trouvent leur bien : « la justice est bonne », « l'injustice est mauvaise », « il faut punir le malfaiteur ».",
            },
            {
              titre: "Par sentiment",
              t: "Une société juge d'après la compassion : le *Mirqāt* cite les gens de l'Inde, pour qui l'abattage des animaux est répréhensible.",
            },
            {
              titre: "Par tempérament et coutume",
              t: "Les caractères durs jugent bon de suivre les coutumes des méchants, les doux préfèrent le pardon : d'où la diversité des usages d'un peuple à l'autre.",
            },
          ],
        },
        {
          b: "p",
          t: "La notoriété est **relative à une communauté**. Chaque art a ses mashhūrāt, qui tiennent lieu de principes à ses seuls praticiens : pour les grammairiens, le sujet est au nominatif, le complément à l'accusatif, le second terme d'une annexion au génitif ; pour les juristes des fondements (uṣūl al-fiqh), un ordre signifie l'obligation. Elles se discutent entre spécialistes, mais ne sont pas des évidences premières.",
        },
        {
          b: "p",
          t: "Une proposition répandue **ressemble** à une évidence première (awwaliyya) et peut être prise pour elle. L'examen les distingue : l'évidence première s'impose dès qu'on conçoit ses termes, même seul ; la proposition répandue tient à l'accord des gens et se laisse mettre en doute.",
        },
        {
          b: "ex",
          titre: "le bien et le laid de l'opinion commune",
          t: "Les manuels rangent parmi les mashhūrāt éthiques : tenir pour **bon** de saluer, de nourrir l'affamé, de maintenir les liens de parenté, de dire vrai, de juger avec justice ; tenir pour **laid** de nuire à son prochain, de tuer des animaux sans raison, de calomnier, de répondre au bienfait par l'ingratitude. Remarque d'al-Damanhūrī : pris en eux-mêmes, ces jugements ne sont que des mashhūrāt, certains seulement dans la mesure où tous les reçoivent ; mais leur origine peut être la loi divine, et alors, **pour qui reconnaît cette origine**, ils deviennent des prémisses certaines.",
        },
        {
          b: "h",
          t: "Les musallamāt et l'ilzām",
        },
        {
          b: "p",
          t: "Une proposition peut être concédée de **trois façons** : par l'adversaire seul, par les deux parties, ou par les spécialistes d'une discipline. Ainsi les juristes (fuqahāʾ) admettent sans les discuter les questions établies en uṣūl al-fiqh et s'en servent comme prémisses dans leurs débats de fiqh. Le but du jadal est double : réduire l'adversaire au silence, ou convaincre celui qui est incapable de suivre une démonstration, à qui l'on parle avec des propositions qu'il admet déjà.",
        },
        {
          b: "def",
          titre: "ilzām (إلزام) et prémisse ilzāmiyya",
          t: "L'**ilzām** est l'acte de contraindre l'adversaire par ce qu'il a concédé. Une prémisse **ilzāmiyya** est admise par lui et donc contraignante pour lui, sans que celui qui l'emploie l'admette lui-même : elle diffère de la prémisse démonstrative, vraie en soi. C'est l'argument *ex concessis*.",
        },
        {
          b: "ex",
          titre: "une prémisse qu'on ne reprend pas à son compte",
          t: "Le théologien ʿAḍud al-Dīn al-Ījī (m. 756/1355) répond à un argument dont une prémisse veut que tout acte exige un facteur qui le rend prépondérant. Première réponse : cette prémisse est ilzāmiyya, concédée à l'adversaire, non reconnue par nous. Pour les ashʿarites, la préférence peut venir du seul choix : le fuyard qui, devant un lion, prend l'une de deux routes équivalentes ; l'assoiffé devant deux verres d'eau identiques (c'est le cas dit de l'âne de Buridan).",
        },
        {
          b: "rem",
          t: "Récuser une prémisse ilzāmiyya **n'invalide pas** l'argument de l'adversaire : d'autres prémisses démonstratives peuvent le soutenir. La force de l'argument d'al-Ījī ne repose pas sur cette seule prémisse.",
        },
        {
          b: "h",
          t: "La khaṭāba (خطابة)",
        },
        {
          b: "cartes",
          items: [
            { titre: "Maqbūlāt (مقبولات), propos reçus", t: "Pris de personnes que l'on tient pour fiables : un savant, un homme de bien, un médecin pour la santé. On les croit **sur la foi de leur source**." },
            { titre: "Maẓnūnāt (مظنونات), propositions probables", t: "Propositions qui paraissent plutôt vraies, sans qu'on exclue l'autre côté : « Celui qui rôde la nuit près des maisons est un voleur »." },
          ],
        },
        {
          b: "p",
          t: "On rencontre aussi la graphie khiṭāba pour le même mot. Pour l'art de persuader en général (enthymème, ēthos, pathos, logos, nouvelle rhétorique), voir le chapitre « Persuader : rhétorique et nouvelle rhétorique » de la logique « Argumentation formelle » ; pour la pratique de la controverse (jadal, ādāb al-baḥth), voir « Débattre : l'art de la controverse ».",
        },
        {
          b: "p",
          t: "Le discours (khuṭba) ne s'adresse pas à des logiciens, mais à un public : le but est de **convaincre** (iqnāʿ) et de pousser à l'action. Il se contente de la probabilité.",
        },
        {
          b: "h",
          t: "Ce que contient la khaṭāba",
        },
        {
          b: "p",
          t: "Le but de la khaṭāba est de pousser l'auditeur à ce qui lui profite, ici-bas ou dans l'au-delà. Les **maqbūlāt** viennent d'hommes que l'on tient pour fiables, tels que les saints (awliyāʾ) et les sages (ḥukamāʾ). Les propos rapportés des **prophètes** sont à part pour les logiciens-théologiens : la véracité de leur source est établie par des preuves (les miracles) et ne laisse place à aucun doute raisonnable ; un syllogisme composé de ces propos est donc un burhān à prémisses certaines, non un syllogisme rhétorique. C'est leur position ; elle suppose la prophétie acquise, ce que la logique elle-même ne prouve pas.",
        },
        {
          b: "p",
          t: "Les **maẓnūnāt** comprennent aussi les conjectures prépondérantes : des propositions de même nature que les prémisses certaines, mais qui n'ont pas atteint la conviction, faute d'avoir saisi la cause ou d'avoir réuni assez de témoins. Une intuition non vérifiée, une expérience trop peu répétée, un rapport transmis par trop peu de rapporteurs donnent une opinion probable. La certitude et la conjecture se distinguent donc par le **degré**, non par l'origine de la prémisse.",
        },
        {
          b: "ex",
          titre: "l'orgueilleux",
          t: "« Cet homme ne fréquente pas les gens ; qui ne fréquente pas les gens est orgueilleux ; donc cet homme est orgueilleux. » La majeure est seulement probable : on peut fuir le monde par timidité ou par piété.",
        },
        {
          b: "p",
          t: "La plupart des affaires humaines reposent sur des prémisses présumées : les lois d'un État, les décisions judiciaires fondées sur des indices, les théories scientifiques sur lesquelles reposent la médecine et la technique. Elles sont présumées, mais fortes, et proches de la certitude : les sciences appliquées vivent de ẓann solide.",
        },
        {
          b: "ex",
          titre: "la parabole des associés",
          t: [
            "ضَرَبَ لَكُم مَّثَلًا مِّنْ أَنفُسِكُمْ هَل لَّكُم مِّن مَّا مَلَكَتْ أَيْمَٰنُكُم مِّن شُرَكَآءَ فِى مَا رَزَقْنَٰكُمْ فَأَنتُمْ فِيهِ سَوَآءٌ تَخَافُونَهُمْ كَخِيفَتِكُمْ أَنفُسَكُمْ كَذَٰلِكَ نُفَصِّلُ ٱلْءَايَٰتِ لِقَوْمٍ يَعْقِلُونَ (30:28), « Il vous propose une parabole tirée de vous-mêmes : parmi ceux que vos mains droites possèdent, y a-t-il des associés à ce que Nous vous avons attribué, de sorte que vous y soyez égaux, et que vous les craigniez comme vous vous craignez les uns les autres ? Ainsi détaillons-Nous les signes pour des gens qui raisonnent. »",
            "Le procédé : on interroge l'auditeur sur ce qu'il admet **pour lui-même** (il refuse que ses esclaves partagent ses biens à égalité) et on en tire, par comparaison, qu'il doit refuser d'associer des créatures à Allah. L'argument ne démontre pas : il persuade en s'appuyant sur ce que l'auditeur ressent comme évident. C'est de la khaṭāba à prémisses présumées, au service de l'adoration exclusive.",
          ],
        },
        {
          b: "h",
          t: "Le shiʿr (شعر)",
        },
        {
          b: "p",
          t: "Le poète ne cherche ni la preuve ni la vraisemblance, mais l'**effet** : faire naître attrait ou dégoût, joie ou crainte. Ses prémisses sont des **mukhayyalāt** (مخيّلات), des propos qui frappent l'imagination.",
        },
        {
          b: "ex",
          titre: "une image qui attire",
          t: "Dire d'un propos qu'il est « du miel » : on ne prétend pas qu'on peut le goûter. On suscite l'attrait. Les manuels donnent aussi « le vin est un rubis liquide » ; à l'inverse, une image de bile ou de poison inspire le dégoût. Le jugement porté sur l'image n'est ni vrai ni faux au sens du burhān : sa valeur se mesure à ce qu'elle suscite.",
        },
        {
          b: "p",
          t: "Al-Fārābī et Ibn Sīnā (dans le *Shifāʾ*) ont consacré des traités à la poétique d'Aristote, qu'Ibn Rushd a commentée à son tour : pour eux, le *takhyīl* est une manière de raisonner par l'imagination, qui entre à ce titre dans la logique.",
        },
        {
          b: "h",
          t: "Comment agit le shiʿr",
        },
        {
          b: "p",
          t: "Le syllogisme poétique est composé de propositions imaginantes, **vraies ou fausses, possibles ou impossibles** : peu importe, car on n'en attend ni preuve ni vraisemblance. Leur effet est de faire se resserrer (qabḍ) ou s'épanouir (basṭ) l'âme (nafs), c'est-à-dire de la faire **fuir** ou **rechercher** une chose. « Le miel est de la bile vomie » rend le miel répugnant ; « le vin est un rubis liquide » le rend désirable. L'âme obéit à l'imagination comme elle obéirait à un jugement, et même plus vivement : on s'effraie d'une image comme d'un danger réel. Le poète ne cherche donc ni la preuve ni la vraisemblance, mais un effet sur l'âme qui prépare l'action : fuir ou désirer.",
        },
        {
          b: "p",
          t: "Pour agir, le discours doit respecter la langue, porter de belles métaphores et des comparaisons subtiles. Il n'a pas à s'appuyer sur de vrais principes premiers : les manuels jugent même préférable d'y mêler de fausses imaginations, plus frappantes que la vérité nue. Un adage ancien dit la même chose : le plus beau des vers est le plus menteur (aʿdhab al-shiʿr akdhabuhu).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un syllogisme poétique",
              t: "« Le bien-aimé est une lune ; toute lune de cette sorte déchire la robe qui la couvre (selon une croyance ancienne, la lune usait le lin) ; donc la robe du bien-aimé se déchirera. » La majeure est une imagination, non une vérité ; l'effet cherché est l'émerveillement.",
            },
            {
              titre: "Deux contradictoires réunis",
              t: "« Je cache mes besoins par la langue et je les montre par les larmes ; celui qui cache est silencieux, celui qui montre parle ; donc je suis un orateur silencieux. » Ce serait fatal dans un burhān. Ici ce n'est pas un défaut : l'image vise l'effet.",
            },
            {
              titre: "Le vin et la lune",
              t: "Un poète décrit le vin comme une pleine lune dans la coupe, entourée d'un croissant. Les poètes mystiques se servent d'images du vin pour dire un sens spirituel : le sens littéral n'est pas ce qui est visé.",
            },
          ],
        },
        {
          b: "rem",
          t: "Pour les logiciens, le **mètre** n'est pas nécessaire à la poésie, qui se définit par l'imagination (takhyīl) ; il l'embellit, et la récitation mélodieuse renforce l'effet sur l'âme. Les grammairiens et prosodistes, eux, comptent le mètre dans la définition du vers : la différence de définition est celle d'un logicien et d'un métricien.",
        },
        {
          b: "rem",
          t: "Ces trois arts sont **légitimes** quand ils servent leur but propre. L'erreur est de les confondre : prendre un discours persuasif pour une démonstration, ou une image pour une preuve.",
        },
      ],
    },
    {
      id: "sophistique",
      titre: "Safsaṭa, mughālaṭa et sources d'erreur",
      blocs: [
        {
          b: "p",
          t: "Le dernier art est celui qu'on étudie **pour s'en défendre**. La **safsaṭa** (سفسطة, sophistique) est l'art de tromper ; la **mughālaṭa** (مغالطة) est le sophisme lui-même, c'est-à-dire un raisonnement qui paraît concluant sans l'être.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Wahmiyyāt (وهميات)", t: "Propositions fausses que l'**estimation** (wahm), faculté qui juge d'après le sensible, impose avec force. Exemple : « Tout ce qui existe est quelque part dans l'espace », ou « tout existant est désignable du doigt (mushār ilayh) », qui traite le non-sensible (Dieu, l'âme, les intelligibles) comme le sensible. Elles semblent évidentes à l'imagination, parce que nous n'imaginons que des corps. Autre exemple du *Mirqāt* : « Ce qui ne peut être vu n'est pas un corps ; l'air ne peut être vu ; donc l'air n'est pas un corps. » La majeure est une wahmiyya : l'estimation juge d'après le visible." },
            { titre: "Mushabbahāt (مشبّهات)", t: "Propositions qui **ressemblent** à des propositions vraies, communes ou reçues, sans l'être. Elles trompent par l'apparence, que l'esprit prend pour une évidence première, une proposition répandue, concédée ou reçue, à cause d'un mot ou d'un sens ambigu." },
          ],
        },
        {
          b: "h",
          t: "Les noms de l'art et son statut",
        },
        {
          b: "p",
          t: "L'auteur du *Mirqāt* a longuement développé les sources d'erreur parce que les manuels de son temps se lisent sans traiter à fond des mughālaṭāt ; il a jugé utile aux savants comme aux élèves de les y inclure.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Mughālaṭa (مغالطة)",
              t: "Le sophisme : un syllogisme de fausses prémisses qui ressemblent à des prémisses reçues (mushabbahāt) ou de pures fantaisies de l'imagination (wahmiyyāt).",
            },
            {
              titre: "Safsaṭa (سفسطة)",
              t: "La sophistique, de sophia (sagesse) : une « sagesse déguisée et maquillée ». Celui qui s'oppose ainsi à un sage est un sūfisṭāʾī, un sophiste.",
            },
            {
              titre: "Mushāghaba (مشاغبة)",
              t: "La chicane : face à quelqu'un qui n'est pas sage, on parle de mushāghib (querelleur, fauteur de troubles) et de mushāghaba, querelle faite pour créer la discorde.",
            },
          ],
        },
        {
          b: "p",
          t: "Dans les deux cas, le praticien s'égare lui-même, égare les autres, et son art est trompeur. Al-Damanhūrī tient l'usage de la sophistique pour **illicite** (ḥarām) dans toutes ses formes. La pire est la mughālaṭa **extérieure** (khārijiyya) : un contradicteur de mauvaise foi, qui ne veut pas se rendre à la vérité, détourne l'attention vers autre chose pour confondre son vis-à-vis et se donner l'air d'avoir gagné.",
        },
        {
          b: "rem",
          t: "L'art est faux par intention et sans valeur en lui-même ; il n'est utile que **par accident** : celui qui le connaît sans en être dupe peut éprouver un interlocuteur, déjouer un sophiste ou lui résister. On l'étudie donc comme on garde un poison : pour se protéger et reconnaître l'attaque, non pour s'en servir, sauf nécessité (repousser un contradicteur obstiné).",
        },
        {
          b: "rem",
          t: "Les wahmiyyāt ressemblent beaucoup aux awwaliyyāt, au point que, sans le contrôle de la raison (ʿaql) et, pour le croyant, sans la correction de la révélation, on les confondrait avec elles. Les mushabbahāt imitent le vrai de deux manières : par la **forme** (le cheval peint, qu'on retrouve plus bas) et par le **sens**.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Ressemblance de sens",
              t: "L'hippocentaure, mi-homme mi-cheval : « tout hippocentaure est homme ; tout hippocentaure est cheval ; donc quelque homme est cheval. » La forme est celle de Darapti, mais la conclusion est fausse : les deux prémisses supposent un être qui n'existe pas, et le mode ne tient que si le moyen terme n'est pas vide (voir la remarque sur Darapti dans « Le syllogisme »).",
            },
          ],
        },
        {
          b: "h",
          t: "D'où vient l'erreur ?",
        },
        {
          b: "p",
          t: "Les manuels classent les causes de la mughālaṭa selon qu'elles touchent la forme ou la matière.",
        },
        {
          b: "p",
          t: "Le *Mirqāt* distingue d'abord deux causes d'erreur. La première est une simple **méprise**, un défaut de compréhension. La seconde est la **confusion du faux avec le vrai** : l'imagination s'enfonce dans le faux au point de le prendre pour évident, voire pour nécessaire. Le sophisme ci-dessus sur l'air relève de la seconde. Certains critiques ramènent toutes les causes d'erreur à une seule : **ne pas distinguer une chose de sa ressemblance** (shibh). Cette confusion touche soit les énoncés, soit les significations, comme le montre l'arbre qui suit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans la forme", t: "Une des conditions de production des figures n'est pas respectée. L'argument « Tous les poissons sont vertébrés ; tous les mammifères sont vertébrés ; donc tous les mammifères sont des poissons » a la forme d'un mode stérile." },
            { titre: "Dans la matière : l'équivoque (ishtirāk)", t: "Le même mot a deux sens, et le moyen terme n'est pas le même dans les deux prémisses. Exemple : « Ceci est une ʿayn ; toute ʿayn jaillit ; donc cet œil jaillit. » Le mot ʿayn (عين) signifie à la fois « œil » et « source »." },
            { titre: "Dans la matière : la pétition de principe (muṣādara ʿalā l-maṭlūb)", t: "On suppose, dans une prémisse, ce qu'on veut prouver, éventuellement sous d'autres mots. Le raisonnement tourne en rond : sa conclusion est déjà dans ses prémisses." },
          ],
        },
        {
          b: "p",
          t: "L'équivoque est particulièrement traîtresse : l'argument a **quatre termes** en réalité. Sa forme paraît celle de Barbara, mais le moyen terme n'est pas le même dans les deux prémisses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'accident pris pour la propriété propre", t: "« Ce passager assis dans le bateau se meut ; tout ce qui se meut ne reste pas en place ; donc ce passager ne reste pas en place. » Il se meut seulement par accident, parce que le bateau l'emporte : le mouvement n'est pas le sien." },
            { titre: "La ressemblance de forme (le cheval peint)", t: "« Ceci est un cheval (un dessin) ; tout cheval hennit ; donc ceci hennit. » Le mot « cheval » est dit d'une image et d'un animal : une homonymie dissimulée par la ressemblance." },
            { titre: "Le moyen terme non répété en entier", t: "« Zayd a des cheveux ; tout cheveu pousse ; donc Zayd pousse. » Dans la mineure, le moyen terme est « ayant des cheveux » ; dans la majeure, c'est « cheveu » : ce ne sont pas les mêmes termes." },
          ],
        },
        {
          b: "p",
          t: "Un sophisme de forme est d'une autre nature : le raisonnement n'est pas ambigu, il est simplement invalide. L'exemple classique est l'affirmation du conséquent.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          l: "prop",
          legende: "L'affirmation du conséquent, mughālaṭa classique du syllogisme conditionnel (voir le chapitre « Le syllogisme » pour son exemple et la raison de sa stérilité). Ce n'est pas valide.",
        },
        {
          b: "retenir",
          t: [
            "Safsaṭa : l'art de tromper ; mughālaṭa : le sophisme.",
            "Les wahmiyyāt sont fausses mais s'imposent à l'imagination ; les mushabbahāt ressemblent à des vérités.",
            "L'erreur vient de la forme (mode non productif) ou de la matière (équivoque, pétition de principe).",
          ],
        },
        {
          b: "h",
          t: "Le catalogue du Mirqāt",
        },
        {
          b: "p",
          t: "Voici la classification du *Mirqāt*, qui complète les cartes précédentes sans les répéter. Racine : confondre une chose avec ce qui lui ressemble. **Première branche, les énoncés** (alfāẓ), selon que la confusion est indépendante de la construction de la phrase ou liée à elle. **Seconde branche, les significations** (maʿānī), selon qu'elles viennent de la matière (les prémisses) ou de la forme (un mode stérile). Les erreurs de forme sont celles que le chapitre « Le syllogisme » a étudiées ; le reste suit.",
        },
        {
          b: "h",
          t: "Les erreurs de l'énoncé, hors de la construction de la phrase",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'équivoque lexicale : deux cas",
              t: "L'équivoque lexicale (al-mushtarak al-lafẓī) comprend l'homonymie, vue plus haut, où ʿayn veut dire aussi « soleil » (« ceci est une ʿayn ; toute ʿayn éclaire le monde ; donc cette source éclaire le monde »), et le passage du propre au figuré : la métaphore et les figures voisines relèvent de la même cause.",
            },
            {
              titre: "Le sens figuré",
              t: "« Zayd est un lion ; tout lion a des griffes ; donc Zayd a des griffes. » Le moyen terme « lion » désigne Zayd au figuré (il est vaillant), le fauve au propre : il y a quatre termes. Le syllogisme paraît un Barbara, il n'en est pas un.",
            },
            {
              titre: "L'ambiguïté morphologique",
              t: "La forme du mot ne distingue pas deux analyses. L'arabe mukhtār, écrit sans voyelles, peut être le participe actif (celui qui choisit, mukhtir) ou passif (le choisi, mukhtār) ; « ghulām Zayd », sans marque de cas, peut se lire comme une annexion (le serviteur de Zayd) ou autrement. Les logiciens l'appellent parfois amphibologie. En français, « la belle porte le voile » en est l'équivalent (nom ou verbe).",
            },
          ],
        },
        {
          b: "h",
          t: "Les erreurs de l'énoncé, liées à la construction de la phrase",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La référence d'un pronom",
              t: "« Tout ce que le sage sait, il le met en pratique » est vrai si « il » renvoie au sage, faux s'il renvoie à quelqu'un d'autre. Le moyen terme change sans que le mot change.",
            },
            {
              titre: "La composition",
              t: "« Zayd est médecin » et « Zayd est habile » peuvent être vrais séparément (Zayd est habile en calcul) ; « Zayd est un médecin habile » dit une chose de plus (habile comme médecin) et peut être faux. La faute consiste à passer de deux prédicats vrais pris à part à leur conjonction attribuée comme un seul.",
            },
            {
              titre: "La division",
              t: "Une boisson peut être « aigre-douce » comme un tout (le sikanjabīn des médecins, mélange de vinaigre et de miel), sans que la dire « douce » ou la dire « aigre » à part soit vrai. C'est la faute inverse de la composition : passer d'un prédicat vrai du composé aux prédicats pris à part.",
            },
          ],
        },
        {
          b: "rem",
          t: "Le chapitre « Les sophismes : les reconnaître, y répondre » de la logique « Argumentation formelle » présente les treize sophismes d'Aristote et la composition et la division au sens moderne : ici, on ne garde que le regard des manuels de manṭiq.",
        },
        {
          b: "h",
          t: "Les erreurs de la signification : la matière",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'aspect oublié (ḥaythiyya)",
              t: "« Toute chose blanche a la blancheur dans sa quiddité ; Zayd est blanc ; donc la blancheur est dans la quiddité de Zayd. » La majeure n'est vraie que sous l'aspect « en tant que blanc » (la blancheur fait partie du concept « blanc ») ; la conclusion la prend sous l'aspect « en tant qu'homme », où elle est accidentelle. Ne pas distinguer l'aspect sous lequel un jugement est vrai produit l'erreur ; les modernes diraient : une erreur de catégorie.",
            },
            {
              titre: "La clause « en tant que »",
              t: "Une clause d'aspect gardée dans une prémisse ne suit pas dans l'autre. « Aucun animal, en tant qu'animal, n'est rationnel (la rationalité n'est pas contenue dans l'animalité comme telle) ; tout homme est animal ; donc nul homme n'est rationnel. » Si l'on garde la clause dans la majeure seule, le moyen terme n'est plus le même ; si on la supprime, la majeure devient fausse.",
            },
            {
              titre: "Puissance et acte",
              t: "« Celui qui se tait parle (il peut parler) ; celui qui parle n'est pas silencieux (il ne l'est pas en acte) ; donc celui qui se tait n'est pas silencieux. » La conclusion est contradictoire : le moyen « parle » est entendu en puissance dans une prémisse, en acte dans l'autre.",
            },
            {
              titre: "Le « seul » mal rattaché",
              t: "« Seul l'homme rit » signifie : tout être qui rit est un homme. Avec « tout ce qui rit est animal », on conclut légitimement « quelque animal est homme » (un Darapti). L'erreur est de lire « seul l'homme est animal », en attachant « seul » au sujet de la conclusion : on s'est trompé sur la prédication.",
            },
            {
              titre: "La majeure naturelle prise pour universelle",
              t: "« Tout homme est animal ; animal est un genre ; donc tout homme est un genre. » La majeure « animal est un genre » est une proposition naturelle (ṭabīʿiyya, voir le chapitre « Les propositions ») : elle juge de la nature « animal » en général, non de chacun de ses individus. Le prédicat « genre » ne passe pas aux membres du moyen terme.",
            },
          ],
        },
        {
          b: "h",
          t: "Négations, privation et ressemblance",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La portée de la négation",
              t: "On ne peut permuter la négation et la copule, ni la négation et la modalité, sans changer le sens. « Zayd n'est pas debout » (négation de la proposition) diffère de « Zayd est non-debout » (affirmation d'un prédicat négatif, qui suppose Zayd existant). De même, « nécessairement, cela n'est pas » diffère de « il n'est pas nécessaire que cela soit » (voir le chapitre « Les propositions modales »), et « cela exige de ne pas être » de « cela n'exige pas d'être ».",
            },
            {
              titre: "Les négations multiples",
              t: "Un nombre pair de négations donne une affirmative, un nombre impair une négative : « il est faux qu'il soit faux que p » équivaut à p, trois négations à une seule. L'effet ne dépend que de la parité.",
            },
            {
              titre: "La privation prise pour le contradictoire",
              t: "L'immobilité est l'absence de mouvement chez ce qui devrait se mouvoir ; la cécité, l'absence de vue chez ce qui devrait voir. Si l'on traite la privation comme un contradictoire (« tout ce qui ne se meut pas est immobile »), on conclut qu'un nombre est immobile ou qu'un mur est aveugle. Un nombre ne se meut pas sans être immobile ; un mur ne voit pas sans être aveugle : la privation suppose un sujet apte à avoir ce qu'il n'a pas (voir « Qu'est-ce que se contredire ? » dans le chapitre « La contradiction »).",
            },
            {
              titre: "« Le semblable du semblable est semblable »",
              t: "« L'homme est semblable au palmier-dattier (par la taille) ; le palmier-dattier est semblable à la pierre (par le manque d'âme animale) ; donc l'homme est semblable à la pierre. » La ressemblance n'est pas transitive : les deux ressemblances portent sur des aspects différents.",
            },
          ],
        },
        {
          b: "formule",
          f: "¬¬¬p ↔ ¬p",
          l: "prop",
          legende: "Trois négations valent une seule : la parité des négations décide.",
        },
        {
          b: "h",
          t: "Prendre un concept de l'esprit pour une chose du monde",
        },
        {
          b: "p",
          t: "Une famille d'erreurs consiste à traiter une abstraction mentale (un prédicat de second ordre, ʿaqliyya) comme une réalité extérieure (fī l-khārij).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "L'universel",
              t: "Dire « l'homme est un universel » est vrai en tant que l'homme est conçu par l'esprit ; on se trompe en concluant que Zayd, homme concret, est universel. L'universalité (comme la généricité) est un jugement porté sur des concepts, non sur des individus extérieurs.",
            },
            {
              titre: "L'origination",
              t: "« L'origination est originée ; tout originé a une origination ; donc l'origination a une origination » : régression absurde, qui traite l'origination (prédicat conçu par l'esprit) comme une chose extérieure. Les modernes parlent de réification.",
            },
            {
              titre: "« L'impossible existe »",
              t: "Argument sophistique : si une chose est impossible à l'extérieur, son impossibilité est réalisée à l'extérieur ; donc l'impossible existe à l'extérieur. Réponse : l'impossibilité est un jugement de l'esprit sur le concept de l'objet (un cercle carré) ; elle n'entraîne pas l'existence extérieure de l'objet auquel elle s'applique. La faute est de transporter l'existence du prédicat (mental) au sujet.",
            },
          ],
        },
        {
          b: "ex",
          titre: "l'argument de l'existence mentale",
          t: "Les théoriciens de l'existence mentale (wujūd dhihnī) retournent cette confusion contre leurs adversaires. Si la chose avait dans l'esprit la même existence que dans le monde, disent-ils, l'esprit brûlerait en pensant au feu, se déchirerait en pensant à une montagne, deviendrait blanc ou noir en pensant à ces couleurs. Réponse du *Mirqāt* : on confond ce qui accompagne la chose par accident (la brûlure, le poids, la couleur : effets de son existence extérieure) avec ce qui la constitue. L'existence dans l'esprit est une existence d'ombre (zillī), une représentation qui ne porte pas ces effets.",
        },
        {
          b: "h",
          t: "Quand une règle est mal étendue",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La cause partielle prise pour la cause entière",
              t: "Selon l'exemple du *Mirqāt*, soixante-dix hommes portent ensemble une lourde pierre sur soixante-dix farsakh (plusieurs centaines de kilomètres), et l'on croit que chacun, ayant porté une part, l'a portée sur un seul farsakh. Les facteurs d'un effet ne le produisent pas séparément comme ils le produisent ensemble : un tout ne se réduit pas à une part répétée.",
            },
            {
              titre: "La priorité entre quiddités différentes",
              t: "Le raisonnement « ce qui revient à A revient aussi à B si A et B partagent un genre » est faux quand l'attribut relève de la différence, non du genre. « L'homme n'est pas plus apte à la parole raisonnée que l'oiseau, car tous deux sont des animaux » attribue à l'animalité, genre commun, ce qui dépend de la différence spécifique, la rationalité.",
            },
          ],
        },
        {
          b: "h",
          t: "Le Menteur et les paradoxes",
        },
        {
          b: "p",
          t: "Le plus célèbre sophisme est celui du **Menteur** : « Cette phrase est fausse ». Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie. Les auteurs arabes l'ont discuté, dans la logique comme dans le kalām. Le détail des solutions arabes et occidentales est étudié dans la logique « Paradoxes et vérité », aux chapitres « Le Menteur et ses variantes » et « Les solutions arabes et médiévales ».",
        },
        {
          b: "p",
          t: "Le paradoxe de la **connaissance du nouveau** (paradoxe du Ménon) pose une autre question : comment chercher ce qu'on ignore totalement ? Il touche à la définition (taʿrīf) et à la preuve (ḥujja), puisque toute recherche part d'un savoir. Il est traité dans la logique « Paradoxes et vérité », chapitre « Paradoxes de la connaissance ».",
        },
      ],
    },
    {
      id: "khatima",
      titre: "La conclusion des manuels",
      blocs: [
        {
          b: "p",
          t: "Les manuels de manṭiq se terminent en général par une **khātima** (خاتمة, conclusion) consacrée à la science en général. Elle explique comment une science est construite et ce qu'on doit savoir avant de s'y engager.",
        },
        {
          b: "def",
          titre: "les trois parties de toute science",
          t: [
            "Le **mawḍūʿ** (موضوع) : le sujet, ce dont la science étudie les propriétés essentielles (ʿawāriḍ dhātiyya, ce qui lui revient par lui-même et non par accident). Pour le manṭiq, c'est la connaissance, en tant qu'elle mène à une connaissance nouvelle (par la définition ou par la preuve). Les exemples du *Mirqāt* : en médecine, le corps humain ; en grammaire, le mot et le discours ; en géométrie, les grandeurs continues ; en logique, la connaissance sous ses deux formes, conception et jugement.",
            "Les **mabādiʾ** (مبادئ) : les principes, notions et propositions de départ qu'on tient pour acquises (voir leurs deux sortes plus bas).",
            "Les **masāʾil** (مسائل) : les questions, c'est-à-dire les propositions qu'on prouve dans la science.",
          ],
        },
        {
          b: "piege",
          titre: "on n'examine pas son propre sujet",
          t: "Une science ne s'interroge pas, dans son propre domaine, sur l'existence de son sujet ni sur sa nature (māhiyya) : cela relève d'une autre science, la philosophie première. Le médecin suppose l'existence du corps humain et ne cherche pas s'il est un corps animé ou un animal rationnel ; le grammairien suppose les mots et ne cherche pas leur nature. Cette règle rejoint le principe aristotélicien, dans les *Seconds Analytiques*, qu'aucune science ne démontre l'existence de son propre genre-sujet.",
        },
        {
          b: "rem",
          t: "L'exception apparente est la science naturelle. Son sujet est le corps absolu ; or elle traite aussi de la matière première (haylūlā, hylè) et de la forme, qui sont des constituants du corps et non ses accidents. Les commentateurs l'excusent en disant que ce sont des digressions (mabāḥith istiṭrādiyya) : la physique emprunte à la philosophie première des notions dont elle a besoin. La matière est ce qui peut recevoir une forme déterminée.",
        },
        {
          b: "h",
          t: "Les principes : conceptuels et assentimentaux",
        },
        {
          b: "p",
          t: "Les **principes** d'une science sont de deux sortes. Les principes **conceptuels** (taṣawwuriyya) sont les définitions de son sujet, de ses parties et de ses propriétés. Les principes **assentimentaux** (taṣdīqiyya) sont les propositions claires par elles-mêmes ou admises sur lesquelles reposent ses jugements : on ne les démontre pas dans la science, on les reçoit. Les assentimentaux eux-mêmes se divisent.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les évidents",
              t: "Les « connaissances communes » (ʿulūm mutaʿārafa), comme « le tout est plus grand que la partie ».",
            },
            {
              titre: "Les principes posés (uṣūl mawḍūʿa)",
              t: "Des propositions spéculatives seulement concédées, qu'on accepte **sans résistance** : elles sont proches des hypothèses d'Aristote.",
            },
            {
              titre: "Les postulats (muṣādarāt)",
              t: "Des propositions concédées **avec résistance** : on les demande à celui à qui on les présente. Elles sont proches des postulats d'Aristote.",
            },
          ],
        },
        {
          b: "piege",
          titre: "deux muṣādara",
          t: "La muṣādara (demande de principe, postulat) d'une science n'est pas la muṣādara ʿalā l-maṭlūb, la **pétition de principe**, qui est un sophisme (voir plus haut).",
        },
        {
          b: "p",
          t: "Dans l'usage des manuels, « principes » a deux sens voisins : ce par quoi on commence, avant de parvenir au but de la science ; et le sens ci-dessus (conceptions et assentiments qu'elle suppose). On appelle **introductions** (muqaddimāt) ce qu'il est requis, ou fortement souhaitable, de savoir avant de commencer : définir le sujet, éclaircir le but et l'objet de la science. Ne les confonds pas avec les prémisses (muqaddimāt) d'un syllogisme.",
        },
        {
          b: "h",
          t: "Les questions : leurs sujets et leurs prédicats",
        },
        {
          b: "p",
          t: "Les **questions** (masāʾil) sont les propositions recherchées et démontrées à l'intérieur de la science. Le sujet d'une question est de **quatre sortes** : le sujet même de la science, une espèce de ce sujet, un accident essentiel de ce sujet, ou un composé de ces derniers. Un accident est dit **essentiel** quand il revient au sujet à cause de lui-même, comme la déclinaison au nom. Les exemples viennent de la grammaire arabe.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Le sujet de la science",
              t: "« Tout mot est nom, verbe ou particule. »",
            },
            {
              titre: "Une espèce de ce sujet",
              t: "« Tout nom est décliné ou indéclinable. »",
            },
            {
              titre: "Un accident essentiel",
              t: "« Ce qui rend un nom indéclinable est sa ressemblance avec la particule. »",
            },
            {
              titre: "Un composé",
              t: "« Tout nom décliné l'est par les voyelles ou par les lettres. »",
            },
          ],
        },
        {
          b: "p",
          t: "Les **prédicats** des questions sont des éléments extérieurs à l'essence du sujet, mais liés à lui à cause de ce qu'il est : des propriétés qui découlent de l'essence sans y figurer. « Tout triangle a des angles dont la somme vaut deux droits » : la propriété n'est pas dans la définition du triangle, mais en découle.",
        },
        {
          b: "p",
          t: "Avant d'étudier une science, on doit aussi connaître ses **huit têtes de chapitres** (ruʾūs, رؤوس) :",
        },
        {
          b: "liste",
          items: [
            "Le **but** (gharaḍ) fixe la fin dernière, pour que le chercheur ne marche pas sans but et que la recherche ne soit pas vaine.",
            "L'**utilité** (manfaʿa), que tous désirent par nature, allège la peine d'acquérir : on sait pourquoi on supporte l'effort.",
            "Le **titre** (tasmiya) donne une vue d'ensemble de ce que la science explique.",
            "L'**auteur** (muʾallif) rassure le cœur de l'étudiant.",
            "**De quelle science** il s'agit (min ayy ʿilm) oriente vers ce qui convient : logique, droit, théologie…",
            "Le **rang** (martaba) dit quelle science précède et laquelle suit.",
            "L'**organisation** (tabwīb, ou qisma) est le plan en chapitres de la science et du livre : on cherche dans chacun ce qui lui convient.",
            "Les **modes d'enseignement** (anḥāʾ al-taʿlīm), décrits ci-dessous.",
          ],
        },
        {
          b: "p",
          t: "La huitième tête comprend **quatre modes d'enseignement**. Le lecteur doit chercher lesquels un livre emploie, un seul ou plusieurs.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La division (taqsīm)",
              t: "Elle descend du genre vers ses espèces : découper un tout en espèces.",
            },
            {
              titre: "L'analyse (taḥlīl)",
              t: "Elle fait le chemin inverse : remonter des espèces aux genres, ou du composé à ses éléments.",
            },
            {
              titre: "La définition (taḥdīd)",
              t: "Elle fait connaître les notions par genre et différence, en donnant la limite de la chose.",
            },
            {
              titre: "La démonstration (burhān)",
              t: "Elle conduit à la vérité d'une proposition et l'applique.",
            },
          ],
        },
        {
          b: "p",
          t: "Un livre de logique les emploie tous : la division, dans la classification des propositions ; la définition, pour les termes ; la démonstration, pour établir les règles, comme les conversions par l'absurde.",
        },
        {
          b: "p",
          t: "Pour le manṭiq lui-même, la réponse traditionnelle est que c'est une **science-outil** (ālī) : elle ne cherche pas un objet propre dans le monde, elle protège l'esprit de l'erreur quand il cherche dans les autres sciences. D'où son rang : elle précède les autres, même si elle n'en est pas la plus noble.",
        },
        {
          b: "rem",
          t: "Les « dix principes » (mabādiʾ ʿashara) d'une science, que résument des vers bien connus des étudiants, ont été présentés au chapitre d'histoire du manṭiq. Les huit têtes de chapitre en sont une présentation voisine : elles ne s'opposent pas à elles.",
        },
        {
          b: "retenir",
          t: [
            "Les cinq arts : burhān (certitude), jadal (silence de l'adversaire), khaṭāba (persuasion), shiʿr (émotion), safsaṭa (tromperie).",
            "Un syllogisme valide ne prouve que si ses prémisses sont certaines.",
            "Toute science a un mawḍūʿ, des mabādiʾ et des masāʾil.",
            "Un syllogisme vaut ce que vaut sa prémisse la moins sûre : une seule prémisse non démonstrative rend tout le syllogisme non démonstratif.",
            "Les mughālaṭāt viennent de la ressemblance : confondre une chose avec ce qui lui ressemble, dans les mots ou dans les sens.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "c1",
      niveau: 1,
      notions: ["cinq-arts"],
      type: "nombre",
      question: "Combien d'arts (ṣināʿāt) les logiciens distinguent-ils selon la matière des syllogismes ?",
      reponse: 5,
      pourquoi: "Burhān, jadal, khaṭāba, shiʿr, safsaṭa.",
    },
    {
      id: "c2",
      niveau: 1,
      notions: ["burhan", "cinq-arts"],
      type: "qcm",
      question: "Quel art vise la certitude (yaqīn) ?",
      options: [
        { t: "Le burhān.", juste: true, pourquoi: "Il combine une forme valide et des prémisses certaines." },
        { t: "Le jadal.", pourquoi: "Il vise à réduire l'adversaire au silence." },
        { t: "La khaṭāba.", pourquoi: "Elle vise à persuader." },
        { t: "Le shiʿr.", pourquoi: "Il vise à émouvoir." },
      ],
    },
    {
      id: "c3",
      niveau: 1,
      notions: ["matiere-forme"],
      type: "vraifaux",
      affirmation: "Un syllogisme de forme valide peut avoir des prémisses fausses.",
      juste: true,
      pourquoi: "La validité ne dépend que de la forme. Si les prémisses sont fausses, la conclusion suit, mais elle n'est pas prouvée.",
    },
    {
      id: "c4",
      niveau: 1,
      notions: ["yaqiniyyat"],
      type: "qcm",
      question: "« Le tout est plus grand que sa partie » appartient à quelle famille de prémisses certaines ?",
      options: [
        { t: "Les awwaliyyāt (évidences premières).", juste: true, pourquoi: "Elle s'impose dès que l'on comprend ses termes." },
        { t: "Les mujarrabāt (expériences).", pourquoi: "Elle ne repose pas sur des essais." },
        { t: "Les mutawātirāt (informations concordantes).", pourquoi: "Elle ne dépend pas de témoins." },
        { t: "Les wahmiyyāt.", pourquoi: "Elles sont fausses : celle-ci est vraie." },
      ],
    },
    {
      id: "m1",
      niveau: 1,
      notions: [
        "mineure-majeure",
      ],
      type: "qcm",
      question: "Dans la répartition scolaire de la logique, laquelle de ces études relève de la logique majeure (matérielle) ?",
      options: [
        {
          t: "Les cinq arts et les sophismes.",
          juste: true,
          pourquoi: "Elle porte sur la matière des prémisses et sur les erreurs qu'elle entraîne : c'est le domaine de la logique majeure.",
        },
        {
          t: "Les figures et les modes du syllogisme.",
          pourquoi: "Elle règle la forme du raisonnement : c'est la logique mineure.",
        },
        {
          t: "La conversion des propositions.",
          pourquoi: "Elle est une opération sur la forme des propositions : logique mineure.",
        },
        {
          t: "La contradiction de deux propositions.",
          pourquoi: "Elle compare des formes de propositions : logique mineure.",
        },
      ],
    },
    {
      id: "c5",
      niveau: 2,
      notions: ["jadal"],
      type: "qcm",
      question: "Que sont les musallamāt ?",
      options: [
        { t: "Des propositions concédées par l'adversaire, dont on se sert contre lui.", juste: true, pourquoi: "C'est la matière propre du jadal." },
        { t: "Des propositions imposées par les sens.", pourquoi: "Ce sont les mushāhadāt." },
        { t: "Des propos poétiques.", pourquoi: "Ce sont les mukhayyalāt." },
        { t: "Des propositions fausses.", pourquoi: "Elles ne sont pas nécessairement fausses." },
      ],
    },
    {
      id: "c6",
      niveau: 2,
      notions: ["khataba"],
      type: "qcm",
      question: "Que sont les maqbūlāt dans la khaṭāba ?",
      options: [
        { t: "Des propos qu'on croit sur la foi d'une source fiable.", juste: true, pourquoi: "On les reçoit à cause de ceux qui les disent." },
        { t: "Des constats des sens.", pourquoi: "Ce sont les mushāhadāt." },
        { t: "Des syllogismes mal formés.", pourquoi: "On parle ici de la matière, non de la forme." },
        { t: "Des images poétiques.", pourquoi: "Ce sont les mukhayyalāt." },
      ],
    },
    {
      id: "c7",
      niveau: 2,
      notions: ["shir"],
      type: "qcm",
      question: "Quel est le but du shiʿr ?",
      options: [
        { t: "Éveiller l'imagination et l'émotion (takhyīl).", juste: true, pourquoi: "Il agit sur l'âme, non sur le jugement." },
        { t: "Démontrer.", pourquoi: "C'est le but du burhān." },
        { t: "Persuader de l'utilité d'une action.", pourquoi: "C'est la khaṭāba." },
        { t: "Tromper.", pourquoi: "C'est la safsaṭa." },
      ],
    },
    {
      id: "c8",
      niveau: 2,
      notions: ["yaqiniyyat"],
      type: "vraifaux",
      affirmation: "Les mutawātirāt sont certaines parce qu'un grand nombre de témoins indépendants ne peut pas s'être accordé pour mentir.",
      juste: true,
      pourquoi: "C'est l'argument de la concordance : l'esprit n'a plus de doute sur l'existence d'une ville lointaine ou d'un événement connu de tous.",
    },
    {
      id: "c9",
      niveau: 2,
      notions: ["matiere-forme"],
      type: "syllogisme",
      syllogisme: {
        majeure: { type: "A", sujet: "poisson", predicat: "mammifère" },
        mineure: { type: "A", sujet: "dauphin", predicat: "poisson" },
        conclusion: { type: "A", sujet: "dauphin", predicat: "mammifère" },
      },
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
      consigne: "Les deux prémisses sont fausses, la conclusion est vraie. La forme est-elle valide ?",
    },
    {
      id: "c10",
      niveau: 2,
      notions: ["limmi-inni"],
      type: "qcm",
      question: "« Ce bois est touché par le feu ; tout bois touché par le feu brûle ; donc ce bois brûle » : de quelle sorte de burhān s'agit-il ?",
      options: [
        { t: "Limmī, car le moyen terme est la cause de la combustion.", juste: true, pourquoi: "Le contact avec le feu explique la combustion : on va de la cause à l'effet." },
        { t: "Innī, car il part des effets.", pourquoi: "Ici, on part de la cause." },
        { t: "Ni l'un ni l'autre, car il n'est pas un syllogisme.", pourquoi: "C'est un Barbara." },
        { t: "Un jadal.", pourquoi: "Les prémisses ne sont pas seulement concédées." },
      ],
    },
    {
      id: "c11",
      niveau: 2,
      notions: ["khatima"],
      type: "qcm",
      question: "Quelles sont les trois parties de toute science selon les manuels ?",
      options: [
        { t: "Le mawḍūʿ, les mabādiʾ, les masāʾil.", juste: true, pourquoi: "Le sujet, les principes et les questions démontrées." },
        { t: "Le gharaḍ, la manfaʿa, la tasmiya.", pourquoi: "Ce sont des têtes de chapitre (ruʾūs)." },
        { t: "Le jins, la faṣl, le ʿaraḍ.", pourquoi: "Ce sont des universaux." },
        { t: "La ṣughrā, la kubrā, la natīja.", pourquoi: "Ce sont des parties du syllogisme." },
      ],
    },
    {
      id: "m2",
      niveau: 2,
      notions: [
        "mineure-majeure",
        "matiere-forme",
      ],
      type: "vraifaux",
      affirmation: "Les manuels arabes ne portent pas les noms de logique mineure et de logique majeure, mais ils séparent déjà l'étude de la forme du raisonnement de l'étude de la matière des prémisses.",
      juste: true,
      pourquoi: "Les chapitres sur les termes, les propositions et le syllogisme règlent la forme ; les ṣināʿāt règlent la matière. Seuls les noms viennent de la tradition scolaire occidentale.",
    },
    {
      id: "m5",
      niveau: 2,
      notions: [
        "familles-variables",
      ],
      type: "qcm",
      question: "Quelle famille de prémisses le Tahdhīb d'al-Taftāzānī compte-t-il parmi celles du burhān, à la place des fiṭriyyāt ?",
      options: [
        {
          t: "Les naẓariyyāt, propositions spéculatives établies par réflexion.",
          juste: true,
          pourquoi: "Elles sont d'abord inconnues, puis obtenues du connu et tenues pour certaines : exemple « le monde est originé ».",
        },
        {
          t: "Les wahmiyyāt.",
          pourquoi: "Ce sont des propositions fausses de l'estimation : elles ne sont pas certaines.",
        },
        {
          t: "Les mashhūrāt.",
          pourquoi: "Elles relèvent du jadal, non du burhān.",
        },
        {
          t: "Les mukhayyalāt.",
          pourquoi: "Elles relèvent du shiʿr.",
        },
      ],
    },
    {
      id: "m7",
      niveau: 2,
      notions: [
        "sens-internes",
      ],
      type: "qcm",
      question: "Quel sens interne saisit les significations individuelles non sensibles, comme l'hostilité du loup perçue par le mouton ?",
      options: [
        {
          t: "L'estimation (wahm).",
          juste: true,
          pourquoi: "C'est sa fonction propre, selon l'exemple traditionnel d'Ibn Sīnā.",
        },
        {
          t: "Le sens commun (ḥiss mushtarak).",
          pourquoi: "Il reçoit et rassemble les formes envoyées par les sens externes.",
        },
        {
          t: "La mémoire (ḥāfiẓa).",
          pourquoi: "Elle conserve ces significations, elle ne les saisit pas.",
        },
        {
          t: "L'imagination (khayāl).",
          pourquoi: "Elle conserve les formes, non les significations.",
        },
      ],
    },
    {
      id: "m10",
      niveau: 2,
      notions: [
        "tawatur",
      ],
      type: "vraifaux",
      affirmation: "Selon le Mirqāt, un rapport n'est mutawātir qu'à partir de quarante rapporteurs.",
      juste: false,
      pourquoi: "Les avis varient (quatre, dix, quarante) ; le Mirqāt retient qu'il n'y a pas de nombre fixe : tout dépend de la fiabilité des rapporteurs et de l'événement. La condition décisive est que le rapport produise la certitude.",
    },
    {
      id: "m15",
      niveau: 2,
      notions: [
        "mashhurat",
      ],
      type: "qcm",
      question: "Qu'est-ce qui distingue une proposition répandue (mashhūra) d'une évidence première (awwaliyya) ?",
      options: [
        {
          t: "La première tient à l'accord des gens et se laisse mettre en doute ; la seconde s'impose dès qu'on conçoit ses termes, même seul.",
          juste: true,
          pourquoi: "C'est le critère d'examen donné par le Mirqāt : les deux se ressemblent, l'examen les sépare.",
        },
        {
          t: "La première est toujours fausse.",
          pourquoi: "Elle n'est pas toujours vraie, mais n'est pas toujours fausse.",
        },
        {
          t: "La seconde dépend d'une autorité.",
          pourquoi: "Au contraire : l'évidence première ne dépend d'aucune autorité.",
        },
        {
          t: "Elles sont identiques.",
          pourquoi: "Elles se ressemblent beaucoup, mais ne sont pas identiques.",
        },
      ],
    },
    {
      id: "m19",
      niveau: 2,
      notions: [
        "musallamat-ilzam",
      ],
      type: "nombre",
      question: "De combien de façons une proposition peut-elle être concédée (musallama) : par l'adversaire seul, par les deux parties, ou par les spécialistes d'une discipline ?",
      reponse: 3,
      pourquoi: "Les trois façons sont citées : adversaire seul, deux parties, spécialistes (comme les juristes admettant les questions d'uṣūl al-fiqh).",
    },
    {
      id: "m22",
      niveau: 2,
      notions: [
        "khataba-presomption",
      ],
      type: "qcm",
      question: "Dans « cet homme ne fréquente pas les gens ; qui ne fréquente pas les gens est orgueilleux ; donc il est orgueilleux », la majeure est :",
      options: [
        {
          t: "Une prémisse présumée (maẓnūna) : probable sans être certaine.",
          juste: true,
          pourquoi: "On peut fuir le monde par timidité ou par piété : la majeure n'est que probable.",
        },
        {
          t: "Une awwaliyya.",
          pourquoi: "Elle ne s'impose pas par la seule conception de ses termes.",
        },
        {
          t: "Une mujarraba.",
          pourquoi: "Aucun essai répété sans exception ne la fonde.",
        },
        {
          t: "Une mutawātira.",
          pourquoi: "Aucun témoignage concordant ne la fonde.",
        },
      ],
    },
    {
      id: "m26",
      niveau: 2,
      notions: [
        "shir-effet",
      ],
      type: "vraifaux",
      affirmation: "Le qabḍ et le basṭ désignent le resserrement et l'épanouissement de l'âme que produit une imagination.",
      juste: true,
      pourquoi: "Une image fait fuir (qabḍ : le miel comme bile vomie) ou rechercher (basṭ : le vin comme rubis liquide) : c'est l'effet visé par le syllogisme poétique.",
    },
    {
      id: "m29",
      niveau: 2,
      notions: [
        "noms-sophistique",
      ],
      type: "qcm",
      question: "Comment appelle-t-on celui qui pratique la sophistique face à un sage ?",
      options: [
        {
          t: "Un sūfisṭāʾī, un sophiste.",
          juste: true,
          pourquoi: "Le mot vient du grec sophia, « sagesse » déguisée.",
        },
        {
          t: "Un mushāghib, un querelleur.",
          pourquoi: "On le nomme ainsi face à quelqu'un qui n'est pas sage.",
        },
        {
          t: "Un ḥakīm, un sage.",
          pourquoi: "Il n'est que l'imitateur d'une sagesse.",
        },
        {
          t: "Un muḥaqqiq, un vérificateur.",
          pourquoi: "Ce titre désigne le savant qui prouve.",
        },
      ],
    },
    {
      id: "m31",
      niveau: 2,
      notions: [
        "mushabbahat",
      ],
      type: "qcm",
      question: "Laquelle de ces propositions est une wahmiyya ?",
      options: [
        {
          t: "« Tout existant est désignable du doigt. »",
          juste: true,
          pourquoi: "Elle traite le non-sensible comme le sensible : l'estimation l'impose, mais elle est fausse.",
        },
        {
          t: "« Le tout est plus grand que sa partie. »",
          pourquoi: "C'est une awwaliyya, vraie.",
        },
        {
          t: "« Le feu est chaud. »",
          pourquoi: "C'est un constat des sens (ḥissiyya), vrai.",
        },
        {
          t: "« Le vin est un rubis liquide. »",
          pourquoi: "C'est une mukhayyala, une image poétique.",
        },
      ],
    },
    {
      id: "m34",
      niveau: 2,
      notions: [
        "erreurs-enonce",
      ],
      type: "qcm",
      question: "« Zayd est un lion ; tout lion a des griffes ; donc Zayd a des griffes. » Où est l'erreur ?",
      options: [
        {
          t: "Le moyen terme « lion » est pris au figuré dans la mineure et au propre dans la majeure : quatre termes.",
          juste: true,
          pourquoi: "C'est l'équivoque lexicale du propre et du figuré.",
        },
        {
          t: "La conclusion est négative.",
          pourquoi: "Elle est affirmative.",
        },
        {
          t: "La majeure est particulière.",
          pourquoi: "Elle est universelle.",
        },
        {
          t: "Il n'y a pas d'erreur.",
          pourquoi: "La forme ressemble à Barbara, mais le moyen terme change de sens.",
        },
      ],
    },
    {
      id: "m42",
      niveau: 2,
      notions: [
        "erreurs-negation",
      ],
      type: "qcm",
      question: "Que vaut « il est faux qu'il soit faux qu'il soit faux qu'il soit faux que p » (quatre négations) ?",
      options: [
        {
          t: "p, car un nombre pair de négations donne une affirmative.",
          juste: true,
          pourquoi: "Deux négations s'annulent ; quatre aussi.",
        },
        {
          t: "Non-p, car il y a des négations.",
          pourquoi: "Seul un nombre impair de négations donne une négative.",
        },
        {
          t: "Ni p ni non-p.",
          pourquoi: "La phrase équivaut à p.",
        },
        {
          t: "Cela dépend de p.",
          pourquoi: "L'effet ne dépend que de la parité.",
        },
      ],
    },
    {
      id: "m43",
      niveau: 2,
      notions: [
        "erreurs-negation",
      ],
      type: "equivalence",
      a: "¬¬¬p",
      b: "¬p",
      l: "prop",
      consigne: "Trois négations équivalent-elles à une seule ?",
    },
    {
      id: "m50",
      niveau: 2,
      notions: [
        "mabadi-sortes",
      ],
      type: "qcm",
      question: "Que sont les principes conceptuels (taṣawwuriyya) d'une science ?",
      options: [
        {
          t: "Les définitions de son sujet, de ses parties et de ses propriétés.",
          juste: true,
          pourquoi: "Ils fournissent les concepts dont la science se sert.",
        },
        {
          t: "Les propositions qu'elle démontre.",
          pourquoi: "Ce sont les masāʾil.",
        },
        {
          t: "Les huit têtes de chapitre.",
          pourquoi: "Ce sont des repères pour l'étudiant, non des principes.",
        },
        {
          t: "Ses prémisses dialectiques.",
          pourquoi: "Aucun rapport.",
        },
      ],
    },
    {
      id: "m58",
      niveau: 2,
      notions: [
        "ruus-modes",
      ],
      type: "qcm",
      question: "Laquelle des huit têtes de chapitre dit quelle science précède et laquelle suit ?",
      options: [
        {
          t: "Le rang (martaba).",
          juste: true,
          pourquoi: "Il situe la science parmi les autres.",
        },
        {
          t: "L'utilité (manfaʿa).",
          pourquoi: "Elle allège la peine d'étudier.",
        },
        {
          t: "Le titre (tasmiya).",
          pourquoi: "Il donne une vue d'ensemble de ce que la science explique.",
        },
        {
          t: "L'auteur (muʾallif).",
          pourquoi: "Il rassure le cœur de l'étudiant.",
        },
      ],
    },
    {
      id: "c12",
      niveau: 3,
      notions: ["safsata"],
      type: "qcm",
      question: "Quelle différence entre wahmiyyāt et mushabbahāt ?",
      options: [
        { t: "Les wahmiyyāt s'imposent à l'imagination bien qu'elles soient fausses ; les mushabbahāt ressemblent à des vérités sans en être.", juste: true, pourquoi: "L'origine de l'erreur diffère : l'estimation (wahm) d'un côté, l'apparence de l'autre." },
        { t: "Les wahmiyyāt sont vraies, les mushabbahāt fausses.", pourquoi: "Les deux sont fausses." },
        { t: "Les wahmiyyāt relèvent de la forme, les mushabbahāt de la matière.", pourquoi: "Les deux relèvent de la matière." },
        { t: "Il n'y en a aucune.", pourquoi: "Les manuels les distinguent." },
      ],
    },
    {
      id: "c13",
      niveau: 3,
      notions: ["jadal", "burhan"],
      type: "vraifaux",
      affirmation: "Un syllogisme dont les prémisses sont seulement concédées par l'adversaire est un burhān.",
      juste: false,
      pourquoi: "Il relève du jadal : il peut réduire l'adversaire au silence, mais ses prémisses ne sont pas certaines. Le burhān exige des yaqīniyyāt.",
    },
    {
      id: "c14",
      niveau: 3,
      notions: ["safsata"],
      type: "qcm",
      question: "« Ceci est une ʿayn ; toute ʿayn jaillit ; donc cet œil jaillit. » Où est l'erreur ?",
      options: [
        { t: "Le mot ʿayn change de sens : œil dans la mineure, source dans la majeure.", juste: true, pourquoi: "C'est l'équivoque (ishtirāk) : le moyen terme n'est pas le même dans les deux prémisses." },
        { t: "La figure est mal choisie.", pourquoi: "La disposition ressemble à celle de la première figure." },
        { t: "La conclusion est négative.", pourquoi: "Elle est affirmative." },
        { t: "Il n'y a pas d'erreur.", pourquoi: "Il y a quatre termes en réalité." },
      ],
    },
    {
      id: "c15",
      niveau: 3,
      notions: ["matiere-forme", "safsata"],
      type: "syllogisme",
      syllogisme: {
        majeure: { type: "A", sujet: "dauphin", predicat: "mammifère" },
        mineure: { type: "A", sujet: "dauphin", predicat: "marin" },
        conclusion: { type: "A", sujet: "marin", predicat: "mammifère" },
      },
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "regle"],
      consigne: "Prémisses vraies. La conclusion « Tout marin est mammifère » est fausse (le thon est marin) : la forme est donc en cause. Quelle règle viole-t-elle ?",
    },
    {
      id: "c16",
      niveau: 3,
      notions: ["yaqiniyyat"],
      type: "qcm",
      question: "« L'eau éteint le feu » est connue par des essais répétés sans exception. Quelle famille ?",
      options: [
        { t: "Les mujarrabāt.", juste: true, pourquoi: "C'est le fruit de l'expérience répétée." },
        { t: "Les awwaliyyāt.", pourquoi: "Elle ne s'impose pas par la seule compréhension de ses termes." },
        { t: "Les wijdāniyyāt.", pourquoi: "Elle ne porte pas sur un état intérieur." },
        { t: "Les mutawātirāt.", pourquoi: "Elle ne dépend pas du témoignage de nombreux rapporteurs." },
      ],
    },
    {
      id: "c17",
      niveau: 3,
      notions: ["khatima"],
      type: "qcm",
      question: "Parmi ces éléments, lequel est une des huit têtes de chapitre (ruʾūs) ?",
      options: [
        { t: "Le gharaḍ (le but de la science).", juste: true, pourquoi: "C'est la première tête de chapitre." },
        { t: "La ṣughrā.", pourquoi: "C'est une prémisse du syllogisme." },
        { t: "Le burhān.", pourquoi: "C'est un art." },
        { t: "La mughālaṭa.", pourquoi: "C'est le sophisme." },
      ],
    },
    {
      id: "c18",
      niveau: 3,
      notions: ["limmi-inni", "burhan"],
      type: "vraifaux",
      affirmation: "« Il y a de la fumée là-bas ; partout où il y a de la fumée, il y a du feu ; donc il y a du feu là-bas » est un burhān innī.",
      juste: true,
      pourquoi: "La fumée est l'effet du feu : elle prouve qu'il y a du feu, mais ne dit pas pourquoi il y en a.",
    },
    {
      id: "m3",
      niveau: 3,
      notions: [
        "degradation",
      ],
      type: "qcm",
      question: "Un syllogisme a une forme parfaite. Sa majeure est une évidence première ; sa mineure est un fait rapporté par un seul informateur (maqbūl). De quel art relève-t-il ?",
      options: [
        {
          t: "De la khaṭāba : sa conclusion est seulement persuasive.",
          juste: true,
          pourquoi: "Il suit sa prémisse la moins sûre : un propos reçu d'un seul informateur n'est pas certain.",
        },
        {
          t: "Du burhān, puisque la majeure est certaine.",
          pourquoi: "Une seule prémisse certaine ne suffit pas : toutes doivent l'être.",
        },
        {
          t: "Du shiʿr, car il y a un récit.",
          pourquoi: "La poétique repose sur des propos imageants, non sur un rapport d'informateur.",
        },
        {
          t: "De la safsaṭa, car la forme est trop parfaite.",
          pourquoi: "Aucune erreur n'est ici cachée : la prémisse est seulement non démonstrative.",
        },
      ],
    },
    {
      id: "m6",
      niveau: 3,
      notions: [
        "familles-variables",
        "burhan",
      ],
      type: "vraifaux",
      affirmation: "Selon le Mirqāt, le burhān ne peut être composé que d'évidences premières.",
      juste: false,
      pourquoi: "Le Mirqāt écarte cette opinion : les prémisses d'un burhān peuvent être évidentes ou spéculatives, pourvu qu'une démonstration antérieure les ait établies avec certitude.",
    },
    {
      id: "m8",
      niveau: 3,
      notions: [
        "sens-internes",
      ],
      type: "vraifaux",
      affirmation: "Les concepts universels sont saisis par les sens internes et comptent donc parmi les wijdāniyyāt.",
      juste: false,
      pourquoi: "Les universaux sont saisis par l'intellect (ʿaql), non par les sens internes. Seuls la faim, la soif ou la perception de ses propres états sont des wijdāniyyāt.",
    },
    {
      id: "m9",
      niveau: 3,
      notions: [
        "sens-internes",
      ],
      type: "qcm",
      question: "Qu'est-ce qui distingue l'intuition (ḥads) de la pensée (fikr) ?",
      options: [
        {
          t: "La pensée parcourt deux mouvements successifs ; l'intuition saisit d'un seul trait.",
          juste: true,
          pourquoi: "Pensée : de la question aux principes, puis des principes à la conclusion. Intuition : apparition soudaine, sans mouvement mental.",
        },
        {
          t: "L'intuition est toujours fausse et la pensée toujours vraie.",
          pourquoi: "Ni l'une ni l'autre n'est vraie ou fausse par nature.",
        },
        {
          t: "L'intuition vient toujours après un grand effort.",
          pourquoi: "Elle vient le plus souvent après un désir ardent et de la fatigue, mais ce n'est pas une condition.",
        },
        {
          t: "Il n'y a aucune différence.",
          pourquoi: "Le Mirqāt les distingue précisément par le nombre de mouvements.",
        },
      ],
    },
    {
      id: "m12",
      niveau: 3,
      notions: [
        "burhan-coran",
      ],
      type: "qcm",
      question: "L'argument de la résurrection (« celui qui peut créer à partir du néant peut recréer ; or Allah peut créer à partir du néant ; donc Il peut recréer ») a quelle forme ?",
      options: [
        {
          t: "Un Barbara : deux prémisses universelle et singulière affirmatives, un syllogisme catégorique (iqtirānī).",
          juste: true,
          pourquoi: "La majeure est universelle affirmative, la mineure affirmative sur un terme singulier, la conclusion affirmative : première figure.",
        },
        {
          t: "Un modus tollens.",
          pourquoi: "Il n'y a ni conditionnelle ni négation d'un conséquent.",
        },
        {
          t: "Un syllogisme de la deuxième figure.",
          pourquoi: "Le moyen terme est sujet dans la majeure et prédicat dans la mineure : c'est la première figure.",
        },
        {
          t: "Un syllogisme sans valeur logique.",
          pourquoi: "Sa forme est valide ; la discussion porte sur la certitude de ses prémisses.",
        },
      ],
    },
    {
      id: "m13",
      niveau: 3,
      notions: [
        "burhan-coran",
      ],
      type: "vraifaux",
      affirmation: "Dans la reconstruction des commentateurs, l'argument de la rétribution tiré de 68:35-36 est un modus tollens.",
      juste: true,
      pourquoi: "« S'il n'y avait pas de jour de rétribution, le Créateur traiterait de la même manière soumis et criminels ; or Il ne le fait pas (Sa justice est établie) ; donc il y a un jour de rétribution » : on nie le conséquent, donc l'antécédent.",
    },
    {
      id: "m16",
      niveau: 3,
      notions: [
        "mashhurat",
      ],
      type: "qcm",
      question: "Pour le Mirqāt, les gens de l'Inde tiennent l'abattage des animaux pour répréhensible. D'où vient cette proposition répandue ?",
      options: [
        {
          t: "D'un accord par sentiment, la compassion.",
          juste: true,
          pourquoi: "Le Mirqāt la donne comme exemple de l'accord par sentiment.",
        },
        {
          t: "D'un accord par intérêt commun.",
          pourquoi: "L'exemple de l'intérêt commun est « la justice est bonne ».",
        },
        {
          t: "D'une démonstration.",
          pourquoi: "Une mashhūra ne se démontre pas : elle repose sur l'accord.",
        },
        {
          t: "D'une expérience répétée.",
          pourquoi: "Ce serait une mujarraba, famille certaine.",
        },
      ],
    },
    {
      id: "m17",
      niveau: 3,
      notions: [
        "mashhurat",
      ],
      type: "vraifaux",
      affirmation: "Une proposition mashhūra est vraie et admise dans toutes les sociétés.",
      juste: false,
      pourquoi: "La notoriété est relative à une communauté : tempéraments et coutumes diffèrent d'un peuple à l'autre, et chaque art a ses propres mashhūrāt.",
    },
    {
      id: "m23",
      niveau: 3,
      notions: [
        "khataba-presomption",
      ],
      type: "vraifaux",
      affirmation: "Pour les logiciens-théologiens du Mirqāt, un syllogisme composé de propos rapportés des prophètes est un syllogisme rhétorique ordinaire.",
      juste: false,
      pourquoi: "Ils le tiennent pour un burhān à prémisses certaines, car la véracité de la source est établie par des preuves (les miracles). C'est leur position : elle suppose la prophétie acquise.",
    },
    {
      id: "m25",
      niveau: 3,
      notions: [
        "khataba-presomption",
        "khataba",
      ],
      type: "qcm",
      question: "Dans la parabole des associés (30:28), quel est le procédé ?",
      options: [
        {
          t: "On interroge l'auditeur sur ce qu'il admet pour lui-même et on en tire, par comparaison, ce qu'il doit refuser pour Allah.",
          juste: true,
          pourquoi: "L'argument persuade en s'appuyant sur ce que l'auditeur ressent comme évident, sans démontrer.",
        },
        {
          t: "On démontre l'unicité d'Allah par un burhān limmī.",
          pourquoi: "La parabole persuade, elle ne démontre pas.",
        },
        {
          t: "On cite une autorité de savant.",
          pourquoi: "Le procédé est une comparaison, non un appel à l'autorité.",
        },
        {
          t: "On produit des images pour émouvoir.",
          pourquoi: "Ce serait du shiʿr ; ici on s'appuie sur une comparaison.",
        },
      ],
    },
    {
      id: "m27",
      niveau: 3,
      notions: [
        "shir-effet",
      ],
      type: "qcm",
      question: "Pourquoi une contradiction (« je suis un orateur silencieux ») n'est-elle pas un défaut dans un syllogisme poétique ?",
      options: [
        {
          t: "Parce qu'on n'attend du shiʿr ni preuve ni vraisemblance, mais un effet sur l'âme.",
          juste: true,
          pourquoi: "Ce qui serait fatal dans un burhān est sans conséquence quand l'image atteint son but.",
        },
        {
          t: "Parce que la contradiction est vraie.",
          pourquoi: "Le shiʿr ne cherche pas la vérité.",
        },
        {
          t: "Parce que le poète ne raisonne jamais.",
          pourquoi: "Il peut raisonner, sur des prémisses imageantes.",
        },
        {
          t: "Parce que le mètre corrige la faute.",
          pourquoi: "Le mètre n'est pas nécessaire à la poésie selon les logiciens.",
        },
      ],
    },
    {
      id: "m28",
      niveau: 3,
      notions: [
        "shir-effet",
      ],
      type: "vraifaux",
      affirmation: "Pour les logiciens, le mètre est nécessaire à la poésie.",
      juste: false,
      pourquoi: "La poésie se définit par l'imagination (takhyīl) ; le mètre l'embellit seulement. Ce sont les prosodistes qui comptent le mètre dans la définition du vers.",
    },
    {
      id: "m35",
      niveau: 3,
      notions: [
        "erreurs-enonce",
      ],
      type: "qcm",
      question: "« Zayd est médecin » et « Zayd est habile » sont vrais ; on conclut « Zayd est un médecin habile », ce qui est faux (il est habile en calcul). Quelle faute ?",
      options: [
        {
          t: "La composition : on réunit en un seul prédicat ce qui était vrai à part.",
          juste: true,
          pourquoi: "« Habile comme médecin » dit plus que la conjonction des deux prédicats pris séparément.",
        },
        {
          t: "La division : on sépare un prédicat vrai du composé.",
          pourquoi: "C'est la faute inverse.",
        },
        {
          t: "L'équivoque du mot « médecin ».",
          pourquoi: "Le mot garde le même sens.",
        },
        {
          t: "La pétition de principe.",
          pourquoi: "La conclusion n'est pas supposée dans les prémisses.",
        },
      ],
    },
    {
      id: "m36",
      niveau: 3,
      notions: [
        "erreurs-enonce",
      ],
      type: "qcm",
      question: "Le mot arabe mukhtār, écrit sans voyelles, peut être lu « celui qui choisit » ou « le choisi ». De quelle ambiguïté s'agit-il ?",
      options: [
        {
          t: "Une ambiguïté morphologique : la forme du mot ne distingue pas deux analyses.",
          juste: true,
          pourquoi: "Elle naît du manque de voyelles ou de marques de cas ; on parle aussi d'amphibologie.",
        },
        {
          t: "Une ambiguïté de référence d'un pronom.",
          pourquoi: "Aucun pronom n'est en jeu.",
        },
        {
          t: "Une composition.",
          pourquoi: "Aucune réunion de prédicats n'est en jeu.",
        },
        {
          t: "Une pétition de principe.",
          pourquoi: "Aucune prémisse n'est supposée.",
        },
      ],
    },
    {
      id: "m40",
      niveau: 3,
      notions: [
        "erreurs-matiere",
      ],
      type: "qcm",
      question: "« Tout homme est animal ; animal est un genre ; donc tout homme est un genre. » Pourquoi est-ce faux ?",
      options: [
        {
          t: "« Animal est un genre » est une proposition naturelle : elle juge la nature « animal » en général, non chacun de ses individus.",
          juste: true,
          pourquoi: "Le prédicat « genre » ne passe pas aux membres du moyen terme.",
        },
        {
          t: "Parce que « homme » n'est pas animal.",
          pourquoi: "Les prémisses sont vraies : l'erreur est ailleurs.",
        },
        {
          t: "Parce que la conclusion est négative.",
          pourquoi: "Elle est affirmative.",
        },
        {
          t: "Parce que la majeure est équivoque.",
          pourquoi: "Le mot « animal » garde le même sens ; c'est le type de proposition qui change.",
        },
      ],
    },
    {
      id: "m44",
      niveau: 3,
      notions: [
        "erreurs-negation",
      ],
      type: "vraifaux",
      affirmation: "« Nécessairement, cela n'est pas » et « il n'est pas nécessaire que cela soit » disent la même chose.",
      juste: false,
      pourquoi: "La première dit que l'inexistence est nécessaire ; la seconde dit seulement que l'existence n'est pas nécessaire : cela peut être contingent. On ne permute pas la négation et la modalité.",
    },
    {
      id: "m47",
      niveau: 3,
      notions: [
        "second-ordre",
      ],
      type: "qcm",
      question: "« L'homme est un universel » est vrai de l'homme conçu par l'esprit. Quelle erreur commet-on en concluant que Zayd est un universel ?",
      options: [
        {
          t: "On prend un jugement porté sur un concept pour une propriété d'un individu extérieur.",
          juste: true,
          pourquoi: "L'universalité est un prédicat de second ordre : elle ne passe pas aux individus.",
        },
        {
          t: "On confond deux sens du mot « homme ».",
          pourquoi: "Le mot garde le même sens ; c'est le niveau du prédicat qui change.",
        },
        {
          t: "On utilise une modale.",
          pourquoi: "Aucune modalité n'est en jeu.",
        },
        {
          t: "On affirme le conséquent.",
          pourquoi: "Aucune conditionnelle n'est en jeu.",
        },
      ],
    },
    {
      id: "m53",
      niveau: 3,
      notions: [
        "mabadi-sortes",
      ],
      type: "vraifaux",
      affirmation: "Les introductions (muqaddimāt) d'une science sont les prémisses de ses syllogismes.",
      juste: false,
      pourquoi: "Ce sont ce qu'il faut savoir avant de commencer (définir le sujet, éclaircir le but). Ne pas confondre avec les prémisses (muqaddimāt) d'un syllogisme.",
    },
    {
      id: "m54",
      niveau: 3,
      notions: [
        "masail-sujets",
      ],
      type: "nombre",
      question: "De combien de sortes est le sujet d'une question (masʾala) d'une science : le sujet de la science, une espèce de ce sujet, un accident essentiel, un composé ?",
      reponse: 4,
      pourquoi: "Les quatre sortes sont : le sujet lui-même, une espèce du sujet, un accident essentiel du sujet, un composé.",
    },
    {
      id: "m59",
      niveau: 3,
      notions: [
        "ruus-modes",
      ],
      type: "qcm",
      question: "Parmi les quatre modes d'enseignement (anḥāʾ al-taʿlīm), lequel remonte des espèces aux genres, ou du composé à ses éléments ?",
      options: [
        {
          t: "L'analyse (taḥlīl).",
          juste: true,
          pourquoi: "Elle fait le chemin inverse de la division.",
        },
        {
          t: "La division (taqsīm).",
          pourquoi: "Elle descend du genre vers ses espèces.",
        },
        {
          t: "La définition (taḥdīd).",
          pourquoi: "Elle donne la limite d'une chose par genre et différence.",
        },
        {
          t: "La démonstration (burhān).",
          pourquoi: "Elle conduit à la vérité d'une proposition.",
        },
      ],
    },
    {
      id: "m60",
      niveau: 3,
      notions: [
        "ruus-modes",
      ],
      type: "nombre",
      question: "Combien de modes d'enseignement (anḥāʾ al-taʿlīm) comptent les manuels ?",
      reponse: 4,
      pourquoi: "La division, l'analyse, la définition et la démonstration.",
    },
    {
      id: "c19",
      niveau: 4,
      notions: ["menteur", "safsata"],
      type: "qcm",
      question: "Que dit le Menteur : « Cette phrase est fausse » ?",
      options: [
        { t: "Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie.", juste: true, pourquoi: "C'est le cercle qui rend la phrase paradoxale." },
        { t: "Elle est vraie et fausse à la fois sans problème.", pourquoi: "C'est justement ce qu'on trouve inacceptable." },
        { t: "Elle est simplement fausse.", pourquoi: "Si elle était fausse, ce qu'elle dit serait vrai." },
        { t: "Elle n'a aucun sujet.", pourquoi: "Elle parle d'elle-même." },
      ],
    },
    {
      id: "c20",
      niveau: 4,
      notions: ["burhan", "matiere-forme"],
      type: "vraifaux",
      affirmation: "Si les deux prémisses sont certaines, la conclusion est certaine, quelle que soit la forme du syllogisme.",
      juste: false,
      pourquoi: "Il faut aussi une forme productive. De prémisses certaines mais mal disposées, rien ne suit, ou le raisonnement est un sophisme de forme.",
    },
    {
      id: "c21",
      niveau: 4,
      notions: ["matiere-forme", "safsata"],
      type: "syllogisme",
      syllogisme: {
        majeure: { type: "I", sujet: "mammifère", predicat: "aquatique" },
        mineure: { type: "I", sujet: "mammifère", predicat: "volant" },
        conclusion: { type: "I", sujet: "volant", predicat: "aquatique" },
      },
      pointDeVue: "booleen",
      demande: ["validite", "regle"],
      consigne: "Deux prémisses particulières vraies (le dauphin, la chauve-souris). Le syllogisme est-il valide ? Quelle règle viole-t-il ?",
    },
    {
      id: "c22",
      niveau: 4,
      notions: ["yaqiniyyat"],
      type: "nombre",
      question: "Combien de familles de prémisses certaines (yaqīniyyāt) la tradition d'Ibn Sīnā distingue-t-elle ?",
      reponse: 6,
      pourquoi: "Awwaliyyāt, mushāhadāt, mujarrabāt, mutawātirāt, ḥadsiyyāt, fiṭriyyāt.",
    },
    {
      id: "c23",
      niveau: 4,
      notions: ["menteur"],
      type: "vraifaux",
      affirmation: "Le Menteur est un cas d'auto-référence : la phrase parle de sa propre vérité.",
      juste: true,
      pourquoi: "La phrase forme un cercle en portant un jugement sur sa propre vérité : c'est ce qu'on appelle l'auto-référence.",
    },
    {
      id: "c24",
      niveau: 4,
      notions: ["khataba", "jadal"],
      type: "qcm",
      question: "Quelle est la différence de but entre la khaṭāba et le jadal ?",
      options: [
        { t: "La khaṭāba persuade un public (iqnāʿ) ; le jadal réduit l'adversaire au silence (ilzām).", juste: true, pourquoi: "Ce sont leurs buts propres." },
        { t: "La khaṭāba démontre, le jadal persuade.", pourquoi: "Démontrer est le but du burhān." },
        { t: "Les deux visent la certitude.", pourquoi: "Seul le burhān la vise." },
        { t: "Il n'y a aucune différence.", pourquoi: "Matière et but diffèrent." },
      ],
    },
    {
      id: "m4",
      niveau: 4,
      notions: [
        "degradation",
      ],
      type: "vraifaux",
      affirmation: "Si une seule prémisse d'un syllogisme est dialectique et que l'autre est certaine, le syllogisme reste démonstratif.",
      juste: false,
      pourquoi: "Le syllogisme suit sa prémisse la moins sûre : dès qu'une prémisse n'est pas démonstrative, il n'est plus démonstratif, comme un mélange du plus lourd et du plus léger que le plus léger emporte.",
    },
    {
      id: "m11",
      niveau: 4,
      notions: [
        "tawatur",
        "burhan",
      ],
      type: "qcm",
      question: "Des logiciens écartent le mutawātir des prémisses du burhān, car la transmission est exposée à l'erreur. Comment le Mirqāt répond-il ?",
      options: [
        {
          t: "Quand ses conditions sont remplies, la transmission donne souvent la certitude, et la raison y a sa part ; seule une transmission pure serait écartée.",
          juste: true,
          pourquoi: "L'objection ne vaut pas contre le tawātur : nombre, indépendance et impossibilité d'un accord pour mentir sont reconnus par la raison.",
        },
        {
          t: "Le tawātur est seulement probable, donc il relève de la khaṭāba.",
          pourquoi: "Ce serait lui donner raison, alors que le Mirqāt maintient sa place dans le burhān.",
        },
        {
          t: "La transmission n'est jamais exposée à l'erreur.",
          pourquoi: "Le Mirqāt ne le dit pas : il distingue la transmission pure et celle où la raison intervient.",
        },
        {
          t: "Il faut au moins dix rapporteurs, et l'objection tombe.",
          pourquoi: "Le Mirqāt ne fixe aucun nombre.",
        },
      ],
    },
    {
      id: "m14",
      niveau: 4,
      notions: [
        "burhan-coran",
      ],
      type: "validite",
      premisses: [
        "¬r → e",
        "¬e",
      ],
      conclusion: "r",
      consigne: "Voici la forme de l'argument de la rétribution : r est « il y a un jour de rétribution », e est « le Créateur traite de la même manière soumis et criminels ». La forme est-elle valide ?",
      l: "prop",
    },
    {
      id: "m18",
      niveau: 4,
      notions: [
        "mashhurat",
      ],
      type: "qcm",
      question: "« Le sujet est au nominatif, le complément à l'accusatif » : de quelle sorte de proposition s'agit-il pour les grammairiens ?",
      options: [
        {
          t: "D'une mashhūra propre à leur art, qui leur tient lieu de principe.",
          juste: true,
          pourquoi: "Elle se discute entre spécialistes ; ce n'est pas une évidence première.",
        },
        {
          t: "D'une awwaliyya.",
          pourquoi: "Elle ne s'impose pas par la seule conception de ses termes.",
        },
        {
          t: "D'une wahmiyya.",
          pourquoi: "Elle n'est pas une fausseté imposée par l'estimation.",
        },
        {
          t: "D'une mukhayyala.",
          pourquoi: "Elle ne vise pas un effet sur l'âme.",
        },
      ],
    },
    {
      id: "m20",
      niveau: 4,
      notions: [
        "musallamat-ilzam",
      ],
      type: "qcm",
      question: "Qu'est-ce qu'une prémisse ilzāmiyya ?",
      options: [
        {
          t: "Une prémisse admise par l'adversaire, donc contraignante pour lui, sans que celui qui l'emploie l'admette lui-même.",
          juste: true,
          pourquoi: "Elle diffère de la prémisse démonstrative, vraie en soi : c'est l'argument ex concessis.",
        },
        {
          t: "Une prémisse démonstrative vraie en soi.",
          pourquoi: "C'est l'inverse : l'ilzāmiyya n'est pas jugée vraie en soi.",
        },
        {
          t: "Une prémisse poétique.",
          pourquoi: "Elle ne vise pas un effet sur l'âme.",
        },
        {
          t: "Une prémisse fausse qui ressemble à une vraie.",
          pourquoi: "Ce serait une mushabbaha.",
        },
      ],
    },
    {
      id: "m24",
      niveau: 4,
      notions: [
        "khataba-presomption",
      ],
      type: "qcm",
      question: "Qu'est-ce qui distingue une conjecture prépondérante d'une prémisse certaine de même nature (intuition, expérience, transmission) ?",
      options: [
        {
          t: "Le degré : elle n'a pas atteint la conviction (cause non saisie, expérience trop peu répétée, trop peu de témoins).",
          juste: true,
          pourquoi: "La certitude et la conjecture se distinguent par le degré, non par l'origine.",
        },
        {
          t: "L'origine : elle ne vient jamais des sens.",
          pourquoi: "L'origine peut être la même.",
        },
        {
          t: "Elle est toujours fausse.",
          pourquoi: "Elle donne une opinion probable, souvent juste.",
        },
        {
          t: "Elle appartient à la poétique.",
          pourquoi: "Elle appartient aux maẓnūnāt de la khaṭāba.",
        },
      ],
    },
    {
      id: "m30",
      niveau: 4,
      notions: [
        "noms-sophistique",
      ],
      type: "vraifaux",
      affirmation: "Pour les manuels, la sophistique s'étudie pour s'en servir contre n'importe quel adversaire.",
      juste: false,
      pourquoi: "Elle s'étudie comme un poison, pour se protéger et reconnaître l'attaque ; son usage est tenu pour illicite, sauf nécessité.",
    },
    {
      id: "m32",
      niveau: 4,
      notions: [
        "mushabbahat",
      ],
      type: "validite",
      premisses: [
        "∀x(Hx → Ox)",
        "∀x(Hx → Cx)",
      ],
      conclusion: "∃x(Ox ∧ Cx)",
      consigne: "H : hippocentaure ; O : homme ; C : cheval. « Tout hippocentaure est homme ; tout hippocentaure est cheval ; donc quelque homme est cheval. » Cet argument est-il valide en logique moderne ? Cherche une structure où H n'a aucun élément.",
      l: "po",
    },
    {
      id: "m33",
      niveau: 4,
      notions: [
        "mushabbahat",
      ],
      type: "qcm",
      question: "« Tout hippocentaure est homme ; tout hippocentaure est cheval ; donc quelque homme est cheval. » Quelle est la mughālaṭa ?",
      options: [
        {
          t: "Les prémisses supposent un être qui n'existe pas : la forme de Darapti ne tient que si le moyen terme n'est pas vide.",
          juste: true,
          pourquoi: "La conclusion affirme qu'il existe un homme-cheval ; elle ne suit pas de prémisses sur un terme vide.",
        },
        {
          t: "Le moyen terme est équivoque.",
          pourquoi: "Le terme « hippocentaure » a le même sens dans les deux prémisses.",
        },
        {
          t: "La forme est celle d'un mode stérile de la deuxième figure.",
          pourquoi: "C'est la troisième figure, productive si le moyen terme n'est pas vide.",
        },
        {
          t: "Il s'agit d'une pétition de principe.",
          pourquoi: "La conclusion n'est pas reprise dans les prémisses.",
        },
      ],
    },
    {
      id: "m37",
      niveau: 4,
      notions: [
        "erreurs-enonce",
      ],
      type: "qcm",
      question: "Une boisson est « aigre-douce » comme un tout ; on en déduit qu'elle est « douce », et qu'elle est « aigre ». Quelle faute ?",
      options: [
        {
          t: "La division : on passe d'un prédicat vrai du composé aux prédicats pris à part.",
          juste: true,
          pourquoi: "Aigre-douce n'implique ni douce ni aigre : c'est l'inverse de la composition.",
        },
        {
          t: "La composition.",
          pourquoi: "On irait alors des prédicats séparés au prédicat réuni.",
        },
        {
          t: "L'équivoque du mot « boisson ».",
          pourquoi: "Le mot garde le même sens.",
        },
        {
          t: "Aucune faute : l'inférence est valide.",
          pourquoi: "Un tout peut avoir une propriété que ses parties n'ont pas.",
        },
      ],
    },
    {
      id: "m38",
      niveau: 4,
      notions: [
        "erreurs-matiere",
      ],
      type: "qcm",
      question: "« Celui qui se tait parle (il peut parler) ; celui qui parle n'est pas silencieux ; donc celui qui se tait n'est pas silencieux. » Quelle est la source de l'erreur ?",
      options: [
        {
          t: "Le moyen terme « parle » est pris en puissance dans une prémisse et en acte dans l'autre.",
          juste: true,
          pourquoi: "La capacité de parler et l'acte de parler sont deux sens différents du même mot.",
        },
        {
          t: "La figure est stérile.",
          pourquoi: "La forme est celle d'un Barbara : l'erreur est dans la matière.",
        },
        {
          t: "La conclusion est particulière.",
          pourquoi: "Elle est universelle.",
        },
        {
          t: "Il y a pétition de principe.",
          pourquoi: "La conclusion n'est pas reprise dans les prémisses.",
        },
      ],
    },
    {
      id: "m39",
      niveau: 4,
      notions: [
        "erreurs-matiere",
      ],
      type: "qcm",
      question: "« Seul l'homme rit ; tout ce qui rit est animal ; donc seul l'homme est animal. » Que s'est-il passé ?",
      options: [
        {
          t: "« Seul » est rattaché au sujet de la conclusion, alors que dans la prémisse il portait sur le fait de rire : on conclut légitimement « quelque animal est homme ».",
          juste: true,
          pourquoi: "Les deux prémisses disent « tout rieur est homme » et « tout rieur est animal » ; la conclusion « seul l'homme est animal » est fausse.",
        },
        {
          t: "Le syllogisme est valide, mais la conclusion est fausse.",
          pourquoi: "Un syllogisme valide à prémisses vraies a une conclusion vraie.",
        },
        {
          t: "La mineure est négative.",
          pourquoi: "Elle est affirmative.",
        },
        {
          t: "Le moyen terme est équivoque.",
          pourquoi: "Le mot « rit » garde le même sens ; c'est la portée de « seul » qui change.",
        },
      ],
    },
    {
      id: "m45",
      niveau: 4,
      notions: [
        "erreurs-negation",
      ],
      type: "qcm",
      question: "Un mur ne voit pas. En conclut-on qu'il est aveugle ?",
      options: [
        {
          t: "Non : la cécité est une privation, qui suppose un sujet apte à voir.",
          juste: true,
          pourquoi: "Traiter la privation comme un contradictoire conduit à dire qu'un nombre est immobile ou qu'un mur est aveugle.",
        },
        {
          t: "Oui : ne pas voir, c'est être aveugle.",
          pourquoi: "C'est précisément la confusion de la privation avec le contradictoire.",
        },
        {
          t: "Oui, car aveugle et non-voyant sont équivalents.",
          pourquoi: "Ils ne le sont que pour un sujet apte à voir.",
        },
        {
          t: "On ne peut pas le dire.",
          pourquoi: "On peut le dire : le mur n'est pas aveugle, il n'est pas apte à voir.",
        },
      ],
    },
    {
      id: "m46",
      niveau: 4,
      notions: [
        "erreurs-negation",
      ],
      type: "vraifaux",
      affirmation: "La ressemblance est transitive : si l'homme ressemble au palmier-dattier et le palmier-dattier à la pierre, l'homme ressemble à la pierre sous le même aspect.",
      juste: false,
      pourquoi: "Les deux ressemblances portent sur des aspects différents (la taille, le manque d'âme animale) : la ressemblance n'est pas transitive.",
    },
    {
      id: "m51",
      niveau: 4,
      notions: [
        "mabadi-sortes",
      ],
      type: "qcm",
      question: "Un principe spéculatif seulement concédé, qu'on accepte avec résistance, s'appelle :",
      options: [
        {
          t: "Une muṣādara (postulat).",
          juste: true,
          pourquoi: "On la demande à celui à qui on la présente, qui résiste.",
        },
        {
          t: "Un principe posé (aṣl mawḍūʿ).",
          pourquoi: "On l'accepte sans résistance.",
        },
        {
          t: "Une connaissance commune (ʿilm mutaʿārif).",
          pourquoi: "C'est un évident, comme « le tout est plus grand que la partie ».",
        },
        {
          t: "Un burhān limmī.",
          pourquoi: "C'est une démonstration, non un principe.",
        },
      ],
    },
    {
      id: "m52",
      niveau: 4,
      notions: [
        "mabadi-sortes",
        "safsata",
      ],
      type: "vraifaux",
      affirmation: "La muṣādara que certaines sciences demandent à l'étudiant (postulat) est la même chose que la muṣādara ʿalā l-maṭlūb, la pétition de principe sophistique.",
      juste: false,
      pourquoi: "Même mot, deux notions : le postulat est un principe admis comme point de départ d'une science ; la pétition de principe est un sophisme qui suppose ce qu'on veut prouver.",
    },
    {
      id: "m55",
      niveau: 4,
      notions: [
        "masail-sujets",
      ],
      type: "qcm",
      question: "En grammaire, « tout nom est décliné ou indéclinable » est une question dont le sujet est :",
      options: [
        {
          t: "Une espèce du sujet de la science (le mot).",
          juste: true,
          pourquoi: "Le nom est une espèce du mot, sujet de la grammaire.",
        },
        {
          t: "Le sujet même de la science.",
          pourquoi: "Le sujet est le mot en général.",
        },
        {
          t: "Un accident essentiel.",
          pourquoi: "La déclinaison est un accident essentiel, mais ici le sujet est « nom ».",
        },
        {
          t: "Un composé.",
          pourquoi: "Le sujet n'est pas un composé.",
        },
      ],
    },
    {
      id: "m56",
      niveau: 4,
      notions: [
        "masail-sujets",
      ],
      type: "vraifaux",
      affirmation: "Le médecin démontre, en médecine, que le corps humain existe.",
      juste: false,
      pourquoi: "Une science ne s'interroge pas sur l'existence de son sujet : le médecin la suppose, et cette question relève de la philosophie première.",
    },
    {
      id: "m61",
      niveau: 4,
      notions: [
        "ruus-modes",
      ],
      type: "vraifaux",
      affirmation: "Selon le Tahdhīb, la cinquième tête de chapitre est « de quelle science il s'agit » (min ayy ʿilm).",
      juste: true,
      pourquoi: "Elle oriente vers ce qui convient : logique, droit, théologie. On la rend parfois par « branche ».",
    },
    {
      id: "c25",
      niveau: 5,
      notions: ["safsata"],
      type: "qcm",
      question: "« Ce passager assis dans le bateau se meut ; tout ce qui se meut ne reste pas en place ; donc ce passager ne reste pas en place. » Quelle est la mughālaṭa ?",
      options: [
        { t: "On prend un mouvement accidentel (emporté par le bateau) pour une propriété propre du passager.", juste: true, pourquoi: "Le mot « se meut » n'a pas le même sens dans les deux prémisses : l'erreur est dans la matière." },
        { t: "La figure du syllogisme est stérile.", pourquoi: "La disposition est celle de la première figure : l'erreur n'est pas dans la forme." },
        { t: "Les deux prémisses sont particulières.", pourquoi: "La majeure est universelle." },
        { t: "C'est une pétition de principe.", pourquoi: "La conclusion n'est pas reprise dans les prémisses." },
      ],
    },
    {
      id: "c25b",
      niveau: 5,
      notions: ["safsata", "matiere-forme"],
      type: "vraifaux",
      affirmation: "Le « cheval peint » (« Ceci est un cheval ; tout cheval hennit ; donc ceci hennit », dit d'un dessin) est un sophisme de forme.",
      juste: false,
      pourquoi: "La forme est celle de Barbara : elle est valide si les termes sont identiques. L'erreur est dans la matière : « cheval » désigne une image dans la mineure et un animal dans la majeure.",
    },
    {
      id: "c26",
      niveau: 5,
      notions: ["shir", "cinq-arts"],
      type: "qcm",
      question: "Pourquoi ne juge-t-on pas un vers comme une démonstration ?",
      options: [
        { t: "Parce que son but est l'effet sur l'âme, non l'établissement d'une vérité.", juste: true, pourquoi: "Ses prémisses sont des mukhayyalāt, non des yaqīniyyāt." },
        { t: "Parce que le vers est toujours faux.", pourquoi: "On ne le juge pas selon ce critère." },
        { t: "Parce que le vers n'a pas de syllogisme.", pourquoi: "Ce n'est pas la raison : on peut y reconnaître un schéma de raisonnement." },
        { t: "Parce que la poésie est interdite par la logique.", pourquoi: "Les manuels reconnaissent sa légitimité." },
      ],
    },
    {
      id: "c27",
      niveau: 5,
      notions: ["burhan", "matiere-forme"],
      type: "validite",
      premisses: ["∀x(Fx → Gx)", "∀x(Gx → Hx)", "Fa"],
      conclusion: "Ha",
      consigne: "Forme d'un burhān à deux étapes : si les prémisses sont certaines, la conclusion l'est-elle ? Vérifie d'abord que la forme est valide.",
    },
    {
      id: "c28",
      niveau: 5,
      notions: ["menteur"],
      type: "qcm",
      question: "Que pose le paradoxe du Ménon à propos de la recherche du savoir ?",
      options: [
        { t: "Comment chercher ce qu'on ne connaît pas du tout, et comment le reconnaître si on le trouve ?", juste: true, pourquoi: "C'est la difficulté de toute recherche, liée à la définition et à la preuve." },
        { t: "Qu'il est impossible de définir quoi que ce soit.", pourquoi: "Ce n'est pas la question posée." },
        { t: "Que tout syllogisme est faux.", pourquoi: "Le paradoxe ne porte pas sur le syllogisme lui-même." },
        { t: "Que la phrase « Je mens » est vraie.", pourquoi: "C'est le Menteur." },
      ],
    },
    {
      id: "c29",
      niveau: 5,
      notions: ["limmi-inni"],
      type: "qcm",
      question: "« Ce fer est chaud ; tout fer chaud se dilate ; donc ce fer se dilate », et « Ce fer s'est dilaté ; tout fer dilaté a été chauffé ; donc ce fer a été chauffé ». Lequel de ces deux raisonnements est un limmī ?",
      options: [
        { t: "Le premier : la chaleur est la cause de la dilatation.", juste: true, pourquoi: "On va de la cause à l'effet." },
        { t: "Le second : la dilatation est la cause de la chaleur.", pourquoi: "C'est l'inverse : la dilatation est l'effet, le raisonnement est innī." },
        { t: "Les deux.", pourquoi: "Un seul va de la cause à l'effet." },
        { t: "Aucun des deux.", pourquoi: "Le premier est limmī." },
      ],
    },
    {
      id: "c30",
      niveau: 5,
      notions: ["khatima"],
      type: "vraifaux",
      affirmation: "Selon les manuels, le manṭiq est une science-outil (ālī) qui protège l'esprit de l'erreur dans les autres sciences.",
      juste: true,
      pourquoi: "Il n'a pas d'objet propre dans le monde : il règle la manière de définir et de prouver dans les autres savoirs.",
    },
    {
      id: "m21",
      niveau: 5,
      notions: [
        "musallamat-ilzam",
      ],
      type: "vraifaux",
      affirmation: "Il suffit de récuser la prémisse ilzāmiyya d'un argument pour le réfuter.",
      juste: false,
      pourquoi: "La récuser n'invalide pas l'argument : d'autres prémisses démonstratives peuvent le soutenir. Chez al-Ījī, la force de l'argument ne repose pas sur cette seule prémisse.",
    },
    {
      id: "m41",
      niveau: 5,
      notions: [
        "erreurs-matiere",
      ],
      type: "qcm",
      question: "« Toute chose blanche a la blancheur dans sa quiddité ; Zayd est blanc ; donc la blancheur est dans la quiddité de Zayd. » Quelle faute ?",
      options: [
        {
          t: "On oublie l'aspect (ḥaythiyya) : la majeure n'est vraie qu'« en tant que blanc » ; en tant qu'homme, la blancheur est accidentelle.",
          juste: true,
          pourquoi: "Ne pas distinguer l'aspect sous lequel un jugement est vrai produit l'erreur.",
        },
        {
          t: "Le syllogisme est de la deuxième figure.",
          pourquoi: "La disposition est celle de la première figure.",
        },
        {
          t: "La mineure est particulière.",
          pourquoi: "Elle est singulière.",
        },
        {
          t: "Il n'y a pas d'erreur : Zayd est blanc.",
          pourquoi: "La conclusion fait passer à Zayd, en tant qu'homme, ce qui n'est vrai qu'en tant que blanc.",
        },
      ],
    },
    {
      id: "m48",
      niveau: 5,
      notions: [
        "second-ordre",
      ],
      type: "qcm",
      question: "Le sophisme « si une chose est impossible à l'extérieur, son impossibilité existe à l'extérieur ; donc l'impossible existe à l'extérieur » se résout comment ?",
      options: [
        {
          t: "L'impossibilité est un jugement de l'esprit sur le concept de l'objet ; elle n'entraîne pas l'existence extérieure de l'objet.",
          juste: true,
          pourquoi: "La faute est de transporter l'existence du prédicat (mental) au sujet.",
        },
        {
          t: "Il faut nier que l'impossibilité existe en quelque manière.",
          pourquoi: "Elle existe comme jugement mental ; ce n'est pas la question.",
        },
        {
          t: "Il faut admettre que le cercle carré existe.",
          pourquoi: "C'est précisément la conclusion absurde.",
        },
        {
          t: "Il n'y a rien à résoudre : l'argument est valide.",
          pourquoi: "La forme semble valide ; la faute est une confusion de niveaux.",
        },
      ],
    },
    {
      id: "m49",
      niveau: 5,
      notions: [
        "second-ordre",
      ],
      type: "vraifaux",
      affirmation: "Selon le Mirqāt, à ceux qui disent que l'esprit brûlerait en pensant au feu si la chose avait dans l'esprit la même existence qu'à l'extérieur, on répond que l'existence mentale est une existence d'ombre (zillī), qui ne porte pas les effets de l'existence extérieure.",
      juste: true,
      pourquoi: "On confond ce qui accompagne la chose par accident (brûlure, poids, couleur, effets de son existence extérieure) avec ce qui la constitue.",
    },
    {
      id: "m57",
      niveau: 5,
      notions: [
        "masail-sujets",
      ],
      type: "qcm",
      question: "Comment les commentateurs excusent-ils que la science naturelle traite de la matière première et de la forme, alors qu'une science ne traite pas de la nature de son sujet ?",
      options: [
        {
          t: "Ce sont des digressions utiles : la physique emprunte à la philosophie première des notions dont elle a besoin.",
          juste: true,
          pourquoi: "Matière et forme sont des constituants du corps ; on les excuse comme mabāḥith istiṭrādiyya.",
        },
        {
          t: "Parce que la physique n'est pas une science.",
          pourquoi: "Les commentateurs ne le disent pas.",
        },
        {
          t: "Parce que la matière n'existe pas.",
          pourquoi: "Le problème n'est pas l'existence de la matière.",
        },
        {
          t: "Parce que la règle ne vaut que pour la logique.",
          pourquoi: "La règle vaut pour toute science.",
        },
      ],
    },
  ],
};
