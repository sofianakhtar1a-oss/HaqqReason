import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const theologieUnicite: Chapitre = {
  id: "theologie-unicite",
  titre: "Identité et théologie : unicité, attributs, Trinité",
  resume:
    "La logique de l'identité appliquée aux grandes questions de la théologie. La simplicité divine (Avicenne, les muʿtazilites, Thomas d'Aquin) et l'objection de Plantinga (1980) ; les ashʿarites : des attributs réels, « ni Lui ni autre que Lui », l'objection de la multiplicité des éternels et sa réponse ; le problème logique de la Trinité (Cartwright, Tuggy) et sa formalisation ; les réponses chrétiennes sous leur forme la plus forte (trinitarisme social, trinitarisme latin, identité relative, constitution, mystérianisme) et leurs objections ; les critiques islamiques (4:171, 5:73 ; al-Bāqillānī, ʿAbd al-Jabbār, al-Qarāfī, Ibn Taymiyya) et l'analogie des hypostases et des attributs (Yaḥyā ibn ʿAdī, Abū Rāʾiṭa) ; l'incarnation (Chalcédoine), les propriétés incompatibles, Morris (1986) et l'argument de 5:75 ; le *tawḥīd* : unicité et simplicité ; bilan.",
  notions: [
    { id: "simplicite", nom: "La simplicité divine et l'objection de Plantinga" },
    { id: "asharites", nom: "Les ashʿarites : attributs réels et multiplicité des éternels" },
    { id: "probleme-trinite", nom: "Le problème logique de la Trinité" },
    { id: "reponses-chretiennes", nom: "Les réponses chrétiennes et leurs objections" },
    { id: "critiques-islamiques", nom: "Les critiques islamiques et l'analogie des attributs" },
    { id: "incarnation", nom: "L'incarnation et les propriétés incompatibles" },
    { id: "tawhid", nom: "Le tawḥīd : unicité et simplicité ; bilan" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "simplicite",
      titre: "La simplicité divine",
      blocs: [
        {
          b: "p",
          t: "Dieu est savant, puissant, vivant, voulant. Sa science est-elle **identique** à Son essence, ou s'y **ajoute**-t-elle ? Et Sa science est-elle identique à Sa puissance ? Ces questions sont des questions d'identité au sens strict, et la logique de l'identité y a un mot à dire. Les positions des écoles sur les attributs (falāsifa, muʿtazilites, Abū Hāshim et les états, ashʿarites) sont présentées dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (section « Les attributs divins et les limites de la connaissance ») ; on en examine ici la structure logique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avicenne : l'Être nécessaire", t: "L'Être nécessaire par soi n'a pas de quiddité distincte de Son existence : Il **est** Son existence. Il n'a ni parties, ni genre, ni différence. Ses attributs ne s'ajoutent pas à Son essence : ils sont soit **négatifs** (Il n'est pas corps, pas multiple), soit **relatifs** (Il est cause, principe), soit identiques à l'essence même considérée sous un rapport (Il se connaît, et cette connaissance est Son essence)." },
            { titre: "Les muʿtazilites : savant par Son essence", t: "Pour préserver l'unicité, les muʿtazilites refusent que des attributs éternels s'ajoutent à l'essence. Abū l-Hudhayl (m. vers 227/841) dit que Dieu est savant par une science qui **est** Son essence ; Abū ʿAlī al-Jubbāʾī, qu'Il est savant par Son essence, sans science distincte. Abū Hāshim (m. 321/933) introduit les **états** (*aḥwāl*) : « être savant » est un état de l'essence, ni existant ni inexistant." },
            { titre: "Thomas d'Aquin (*Somme théologique*, I, q. 3)", t: "Dieu n'est pas un corps, n'est pas composé de matière et de forme, **est** Son essence, et Son essence **est** Son existence ; Il n'est dans aucun genre et n'a pas d'accidents. Il est donc absolument simple : en Lui, la sagesse, la bonté, la puissance sont une seule et même réalité, que nous concevons sous des notions distinctes." },
          ],
        },
        {
          b: "h",
          t: "L'objection de Plantinga",
        },
        {
          b: "p",
          t: "Alvin Plantinga (*Does God Have a Nature?*, 1980) objecte que la simplicité, prise au pied de la lettre, conduit à deux absurdités, par la logique de l'identité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si Dieu est identique à Sa science (g = k) et identique à Sa puissance (g = p), alors Sa science est identique à Sa puissance (k = p) : science et puissance seraient une seule propriété, ce qui semble faux (on peut connaître sans pouvoir).",
            "Si Dieu est identique à une propriété, Dieu **est** une propriété : un objet abstrait, qui ne connaît rien, ne veut rien et ne crée rien. Or Dieu est une personne.",
          ],
        },
        {
          b: "argument",
          premisses: ["g = k", "g = p"],
          conclusion: "k = p",
          legende: "g : Dieu, k : la science de Dieu, p : la puissance de Dieu. La simplicité, lue comme une suite d'identités, entraîne l'identité de toutes les propriétés divines.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La réponse par les modes de présentation", t: "Les défenseurs de la simplicité (Eleonore Stump et Norman Kretzmann, « Absolute Simplicity », 1985) répondent que « la science de Dieu » et « la puissance de Dieu » sont deux **descriptions** d'une seule réalité, comme « l'étoile du soir » et « l'étoile du matin » désignent Vénus (voir « Identité, nécessité et référence : de Frege à Kripke »). Que leurs **sens** diffèrent n'empêche pas qu'elles aient la **même référence**. Ce qui diffère est notre manière de concevoir, non la chose." },
            { titre: "La réponse par le fondement de vérité", t: "D'autres (Jeffrey Brower, 2008) proposent de comprendre la simplicité ainsi : ce qui rend vrai « Dieu est savant » et « Dieu est puissant » est une seule et même chose, Dieu Lui-même, et non deux propriétés distinctes qu'Il aurait. On évite ainsi de dire que Dieu est une propriété." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Simplicité : Avicenne (Dieu est Son existence ; attributs négatifs, relatifs, ou l'essence même), muʿtazilites (savant par Son essence ; les états d'Abū Hāshim), Thomas (*Somme*, I, q. 3).",
            "Plantinga (1980) : si Dieu = science et Dieu = puissance, alors science = puissance ; et Dieu serait une propriété.",
            "Réponses : deux descriptions d'une même réalité (Stump et Kretzmann) ; un seul fondement de vérité (Brower).",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "asharites",
      titre: "Les ashʿarites : des attributs réels",
      blocs: [
        {
          b: "p",
          t: "Les ashʿarites refusent la simplicité au sens strict : les attributs de Dieu (science, puissance, volonté, vie, ouïe, vue, parole) sont des **réalités** éternelles, qui subsistent dans Son essence. Ils ne sont pas l'essence (ce sont des réalités distinctes), et ils ne sont pas « autres » qu'elle : la formule « ni Lui ni autre que Lui » (*lā huwa wa-lā ghayruhu*). Elle repose sur la définition technique de l'altérité par la **séparabilité**, et n'est pas une violation du tiers exclu : ce point est établi dans « Le même et l'autre dans le kalām et la falsafa ».",
        },
        {
          b: "h",
          t: "L'objection de la multiplicité des éternels",
        },
        {
          b: "p",
          t: "Les muʿtazilites objectent : si les attributs sont des réalités éternelles distinctes de l'essence, il y a **plusieurs éternels** (*taʿaddud al-qudamāʾ*). Or les chrétiens sont blâmés pour avoir posé trois éternels ; les ashʿarites en posent huit (l'essence et sept attributs). Ils feraient donc pire que ceux qu'ils critiquent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La réponse : des attributs, non des essences", t: "Ce que l'unicité interdit, répondent les ashʿarites, c'est la pluralité d'**essences** éternelles qui subsistent par elles-mêmes, c'est-à-dire de dieux. Les attributs ne subsistent pas par eux-mêmes : ils subsistent dans l'essence unique. L'éternité n'est pas ce qui fait la divinité ; la divinité est l'indépendance absolue, que seule l'essence possède." },
            { titre: "Pourquoi les chrétiens sont blâmés", t: "Les théologiens ashʿarites ajoutent que l'erreur chrétienne n'est pas d'avoir affirmé des attributs, mais d'avoir fait des hypostases des **personnes** distinctes, dont l'une, le Verbe, s'est unie à un homme : ce qui suppose qu'elle se soit **séparée** de l'essence du Père, ou qu'elle subsiste par soi. Au sens de la séparabilité, ce serait alors une chose **autre**, donc un second dieu." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Ashʿarites : des attributs réels, éternels, subsistant dans l'essence ; ni Lui ni autre que Lui (altérité = séparabilité).",
            "Objection muʿtazilite : plusieurs éternels, pire que la Trinité.",
            "Réponse : l'unicité interdit plusieurs essences subsistant par soi, non des attributs subsistant dans une essence ; l'erreur chrétienne est d'avoir fait des hypostases des personnes séparables.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "probleme-trinite",
      titre: "Le problème logique de la Trinité",
      blocs: [
        {
          b: "p",
          t: "La doctrine chrétienne de la Trinité, telle qu'elle est formulée par les conciles de Nicée (325) et de Constantinople (381) et par le Symbole dit d'Athanase, affirme un seul Dieu en trois personnes (hypostases), le Père, le Fils et le Saint-Esprit, de même substance (*homoousios*). Le vocabulaire de la substance et des hypostases est présenté dans « Substance, accident, matière et forme » (domaine « Métaphysique »). Richard Cartwright (« On the Logical Problem of the Trinity », 1987) a donné au problème logique sa forme classique ; Dale Tuggy en a fait l'un des objets centraux de la philosophie analytique de la religion.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le Père est Dieu.",
            "Le Fils est Dieu.",
            "Le Saint-Esprit est Dieu.",
            "Le Père n'est pas le Fils.",
            "Le Père n'est pas le Saint-Esprit.",
            "Le Fils n'est pas le Saint-Esprit.",
            "Il y a exactement un Dieu.",
          ],
        },
        {
          b: "p",
          t: "Si le « est » des énoncés 1 à 3 est l'**identité** (le Père = Dieu), alors, par symétrie et transitivité, le Père = le Fils, ce qui contredit l'énoncé 4. Si le « est » est une **prédication** (le Père est un dieu, comme Socrate est un homme), alors il y a au moins trois choses qui sont des dieux, distinctes entre elles (4 à 6), ce qui contredit l'énoncé 7.",
        },
        {
          b: "argument",
          premisses: ["Df", "Ds", "∃x(Dx ∧ ∀y(Dy → y = x))"],
          conclusion: "f = s",
          legende: "D : « est Dieu » (prédicat) ; f : le Père ; s : le Fils. Si le Père et le Fils sont Dieu, et s'il y a exactement un Dieu, alors le Père est le Fils, contre l'énoncé 4. Les sept énoncés, pris au sens ordinaire de la logique du premier ordre avec identité, sont incompatibles.",
        },
        {
          b: "rem",
          titre: "Ce que la formalisation montre et ne montre pas",
          t: "La formalisation montre que les sept énoncés ne peuvent pas être vrais ensemble **si** les mots y ont leur sens ordinaire (« est » d'identité ou de prédication, « un » au sens du dénombrement). Elle ne montre pas que la doctrine est fausse : elle oblige ceux qui la défendent à dire en quel sens non ordinaire ils prennent ces mots. C'est ce que font les réponses de la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Sept énoncés : trois « est Dieu », trois « n'est pas », « un seul Dieu » (Cartwright, 1987).",
            "« Est » d'identité : le Père = le Fils, contre 4. « Est » de prédication : trois dieux, contre 7.",
            "La logique ne réfute pas la doctrine ; elle oblige à préciser le sens non ordinaire des mots.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "reponses-chretiennes",
      titre: "Les réponses chrétiennes et leurs objections",
      blocs: [
        {
          b: "p",
          t: "Les philosophes chrétiens ont proposé plusieurs solutions. On les présente sous leur forme la plus forte, avec les objections qu'on leur fait, y compris entre chrétiens.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le trinitarisme social", t: "Richard Swinburne (*The Christian God*, 1994), Alvin Plantinga (« Social Trinity and Tritheism », 1989), J. P. Moreland et William Lane Craig (2003) : il y a trois personnes divines, trois centres de conscience et de volonté, unis par l'amour, la dépendance (le Fils et l'Esprit procèdent du Père) et l'impossibilité d'agir séparément. « Un seul Dieu » désigne alors la Trinité tout entière, une seule communauté ou un seul être divin. Moreland et Craig comparent Dieu à un être unique doté de trois ensembles de facultés personnelles. **Objection** : c'est un trithéisme déguisé, trois dieux unis par l'accord ; et si « Dieu » désigne le tout, le Père, qui n'en est qu'une partie, n'est plus pleinement Dieu, contre l'énoncé 1." },
            { titre: "Le trinitarisme latin", t: "Augustin (*De la Trinité*) part de l'unité de Dieu et compare les personnes à la mémoire, l'intelligence et la volonté d'un même esprit. Thomas d'Aquin fait des personnes des **relations subsistantes** (*Somme théologique*, I, q. 29, a. 4). Brian Leftow (« A Latin Trinity », 2004) propose une image : une danseuse qui, par un voyage dans le temps, apparaît trois fois dans la même ligne de danseuses ; une seule danseuse, trois « vies » simultanées. Dieu vit de même trois vies personnelles à la fois. **Objection** : c'est un modalisme, l'hérésie selon laquelle les personnes ne seraient que des manières d'être d'un même Dieu, et non trois personnes réellement distinctes." },
            { titre: "L'identité relative", t: "Peter Geach et Peter van Inwagen (« And Yet They Are Not Three Gods But One God », 1988) s'appuient sur la thèse que l'identité est toujours relative à un sortal (voir « Identité relative, identité floue et critères d'identité ») : le Père est **le même Dieu** que le Fils, mais n'est pas **la même personne** ; il n'y a pas d'identité absolue qui permette de passer de l'un à l'autre. Les sept énoncés deviennent compatibles. **Objection** : la thèse de l'identité relative est contestée en elle-même ; et l'on ne sait plus ce que veut dire « un seul Dieu » si l'on ne peut pas compter les êtres divins au sens ordinaire." },
            { titre: "La constitution", t: "Jeffrey Brower et Michael Rea (« Material Constitution and the Trinity », 2005) appliquent le modèle de la statue et du bloc de marbre (voir « Changer et durer : persistance, navire de Thésée et constitution ») : deux choses peuvent être **numériquement le même** objet matériel sans être **identiques**, quand elles partagent la même matière. Les trois personnes partagent l'unique essence divine, comme la statue et le bloc partagent le marbre : on les compte comme un seul Dieu. **Objection** : la coïncidence d'objets est elle-même un problème ; et l'analogie fait de l'essence divine une sorte de matière commune aux personnes." },
            { titre: "Le mystérianisme", t: "James Anderson (*Paradox in Christian Theology*, 2007) et d'autres soutiennent que la doctrine n'est qu'**apparemment** contradictoire : nos concepts ne suffisent pas à la comprendre, mais nous avons des raisons, tirées de la révélation, de la tenir pour vraie. **Objection** : comment distinguer une contradiction apparente d'une contradiction réelle ? Et que croit-on, exactement, quand on croit des énoncés qu'on ne peut pas rendre cohérents ?" },
          ],
        },
        {
          b: "retenir",
          t: [
            "Trinitarisme social (Swinburne, Plantinga, Moreland et Craig) : trois centres de conscience unis ; objection : trithéisme, ou le Père seulement partie de Dieu.",
            "Trinitarisme latin (Augustin, Thomas, Leftow) : un seul Dieu, des relations subsistantes, trois vies ; objection : modalisme.",
            "Identité relative (Geach, van Inwagen 1988), constitution (Brower et Rea 2005), mystérianisme (Anderson) ; chacun avec ses objections.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "critiques-islamiques",
      titre: "Les critiques islamiques et l'analogie des attributs",
      blocs: [
        {
          b: "p",
          t: "Le Coran s'adresse directement aux chrétiens sur ce point.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coran 4:171", t: "يَٰٓأَهْلَ ٱلْكِتَٰبِ لَا تَغْلُوا۟ فِى دِينِكُمْ وَلَا تَقُولُوا۟ عَلَى ٱللَّهِ إِلَّا ٱلْحَقَّ إِنَّمَا ٱلْمَسِيحُ عِيسَى ٱبْنُ مَرْيَمَ رَسُولُ ٱللَّهِ وَكَلِمَتُهُۥٓ أَلْقَىٰهَآ إِلَىٰ مَرْيَمَ وَرُوحٌ مِّنْهُ فَـَٔامِنُوا۟ بِٱللَّهِ وَرُسُلِهِۦ وَلَا تَقُولُوا۟ ثَلَٰثَةٌ ٱنتَهُوا۟ خَيْرًا لَّكُمْ إِنَّمَا ٱللَّهُ إِلَٰهٌ وَٰحِدٌ سُبْحَٰنَهُۥٓ أَن يَكُونَ لَهُۥ وَلَدٌ لَّهُۥ مَا فِى ٱلسَّمَٰوَٰتِ وَمَا فِى ٱلْأَرْضِ وَكَفَىٰ بِٱللَّهِ وَكِيلًا (Coran 4:171). Traduction : « Ô gens du Livre, n'exagérez pas dans votre religion, et ne dites sur Dieu que la vérité. Le Messie, Jésus fils de Marie, n'est que le messager de Dieu, Sa parole qu'Il a lancée à Marie, et un esprit venant de Lui. Croyez donc en Dieu et en Ses messagers, et ne dites pas « Trois ». Cessez, ce sera meilleur pour vous. Dieu n'est qu'un Dieu unique ; gloire à Lui ! Comment aurait-Il un enfant ? À Lui ce qui est dans les cieux et sur la terre, et Dieu suffit comme garant. »" },
            { titre: "Coran 5:73", t: "لَّقَدْ كَفَرَ ٱلَّذِينَ قَالُوٓا۟ إِنَّ ٱللَّهَ ثَالِثُ ثَلَٰثَةٍ وَمَا مِنْ إِلَٰهٍ إِلَّآ إِلَٰهٌ وَٰحِدٌ (Coran 5:73, début). Traduction : « Sont certes mécréants ceux qui disent : “Dieu est le troisième de trois.” Il n'y a de divinité qu'une divinité unique. »" },
            { titre: "La sourate 112", t: "« Dis : Il est Dieu, Unique ; Dieu, l'Absolu (*al-Ṣamad*) ; Il n'a pas engendré et n'a pas été engendré ; et nul n'est égal à Lui » (Coran 112:1-4, dont le texte arabe est donné dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »)." },
          ],
        },
        {
          b: "p",
          t: "Le verset 4:171 donne à Jésus les titres de « parole de Dieu » et d'« esprit venant de Lui », tout en niant sa divinité. Les exégètes l'expliquent : Jésus est appelé « parole » parce qu'il fut créé par la parole de Dieu (« Sois ! ») sans père, non parce qu'il serait la parole éternelle de Dieu ; « esprit venant de Lui » au sens où toute âme est créée par Dieu, avec une mention d'honneur.",
        },
        {
          b: "h",
          t: "L'analogie des hypostases et des attributs",
        },
        {
          b: "p",
          t: "Les théologiens chrétiens de langue arabe, qui vivaient parmi les musulmans, ont cherché à rendre la Trinité intelligible dans les termes du kalām. Abū Rāʾiṭa al-Takrītī (IXe siècle) et Yaḥyā ibn ʿAdī (m. 363/974) ont rapproché les trois hypostases d'**attributs** de Dieu : l'existence, la vie et la parole (ou la science), ou encore l'intellect, l'intelligent et l'intelligé. Puisque les musulmans affirment eux-mêmes que Dieu est vivant et parlant par des attributs éternels qui ne sont ni Lui ni autres que Lui, pourquoi refuseraient-ils de dire la même chose des hypostases ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pourquoi trois ?", t: "Al-Bāqillānī (m. 403/1013, *al-Tamhīd*) répond : si les hypostases sont des attributs, pourquoi seulement trois ? Dieu est aussi puissant, voulant, entendant, voyant ; le nombre trois devient arbitraire. Et si l'on choisit trois attributs parce que les autres s'y ramènent, on pourrait tout aussi bien les ramener à un seul." },
            { titre: "Un attribut ne s'incarne pas", t: "Un attribut ne subsiste pas par lui-même, n'est pas une personne, n'est ni adoré ni prié, et ne se **sépare** pas de son sujet. Or la doctrine chrétienne dit que le Verbe s'est uni à un homme, a été prié, adoré, et que le Fils a envoyé l'Esprit. Une science qui quitterait le savant pour s'unir à un corps ne serait plus sa science. L'analogie échoue donc précisément là où la doctrine se distingue : l'incarnation." },
            { titre: "ʿAbd al-Jabbār, al-Qarāfī, Ibn Taymiyya", t: "Le muʿtazilite ʿAbd al-Jabbār (m. 415/1025, dans *al-Mughnī* et dans la *Confirmation des preuves de la prophétie*) examine les formules chrétiennes et montre leurs incohérences internes ; al-Qarāfī (m. 684/1285, *al-Ajwiba al-fākhira*) répond aux questions des chrétiens ; Ibn Taymiyya (m. 728/1328, *al-Jawāb al-ṣaḥīḥ li-man baddala dīn al-Masīḥ*) répond longuement à une lettre chrétienne venue de Chypre, en distinguant ce que disent les Évangiles et ce qu'en ont fait les conciles." },
          ],
        },
        {
          b: "p",
          t: "Les chrétiens répliquent que les hypostases ne sont pas des attributs au sens musulman : l'analogie de Yaḥyā ibn ʿAdī voulait seulement montrer qu'une pluralité en Dieu n'est pas absurde ; les personnes ne sont pas des qualités, mais des relations subsistantes. La réplique musulmane est alors que, si les personnes ne sont pas des attributs, l'analogie tombe, et l'on revient au problème logique des sept énoncés.",
        },
        {
          b: "retenir",
          t: [
            "4:171 : « ne dites pas Trois » ; Jésus, parole de Dieu (créé par « Sois ! ») et esprit venant de Lui, non divin. 5:73 : « troisième de trois ». 112 : un, sans engendrement.",
            "Analogie chrétienne (Abū Rāʾiṭa, Yaḥyā ibn ʿAdī) : les hypostases comme des attributs.",
            "Réponses : pourquoi trois (al-Bāqillānī) ; un attribut ne s'incarne pas, ne se sépare pas, n'est pas adoré.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "incarnation",
      titre: "L'incarnation et les propriétés incompatibles",
      blocs: [
        {
          b: "p",
          t: "Le concile de Chalcédoine (451) affirme que le Christ est **une seule personne** en **deux natures**, divine et humaine, « sans confusion, sans changement, sans division, sans séparation ». Le « est » de « Jésus est Dieu » est alors un « est » d'**identité** entre personnes : Jésus est (identique à) Dieu le Fils. La loi de Leibniz s'applique : tout ce qui est vrai de Jésus est vrai de Dieu le Fils.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les propriétés incompatibles", t: "Jésus est né, a eu faim, a souffert, est mort ; Dieu est éternel, sans besoin, impassible, immortel. Jésus a dit ignorer l'Heure (Marc 13,32) ; Dieu sait tout. Si Jésus est Dieu le Fils, la même personne serait mortelle et immortelle, ignorante et omnisciente : une contradiction." },
            { titre: "La stratégie « en tant que »", t: "La réponse classique : Jésus est mortel **en tant qu'homme** et immortel **en tant que Dieu**. Mais que modifie le « en tant que » ? S'il modifie le **prédicat** (« mortel-selon-l'humanité »), la même personne a les deux propriétés, et il faut dire que Dieu le Fils est mort selon l'humanité. S'il modifie le **sujet** (« Jésus-en-tant-qu'homme »), il y a deux sujets, ce qui est la position de Nestorius, condamnée par les chrétiens eux-mêmes." },
            { titre: "Morris : pleinement humain, non simplement humain", t: "Thomas Morris (*The Logic of God Incarnate*, 1986) distingue être **pleinement** humain (avoir toutes les propriétés essentielles à l'humanité) et être **simplement** humain (n'avoir que ces propriétés-là). La mortalité, l'ignorance, la faillibilité seraient des propriétés communes des hommes, non essentielles : Jésus peut être pleinement humain sans les avoir au sens strict. Il ajoute la théorie des **deux esprits** : un esprit divin, qui contient l'esprit humain et y a accès, sans que l'inverse soit vrai." },
          ],
        },
        {
          b: "h",
          t: "L'argument de 5:75",
        },
        {
          b: "p",
          t: "مَّا ٱلْمَسِيحُ ٱبْنُ مَرْيَمَ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ ٱلرُّسُلُ وَأُمُّهُۥ صِدِّيقَةٌ كَانَا يَأْكُلَانِ ٱلطَّعَامَ ٱنظُرْ كَيْفَ نُبَيِّنُ لَهُمُ ٱلْءَايَٰتِ ثُمَّ ٱنظُرْ أَنَّىٰ يُؤْفَكُونَ (Coran 5:75). Traduction : « Le Messie, fils de Marie, n'était qu'un messager ; des messagers sont passés avant lui. Sa mère était une véridique. Tous deux mangeaient de la nourriture. Vois comme Nous leur exposons les signes, puis vois comme ils s'en détournent ! »",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Celui qui mange a besoin de nourriture, donc dépend d'autre chose que lui. (prémisse)",
            "Ce qui dépend d'autre chose que lui n'est pas Dieu, qui est indépendant de tout (*al-Ṣamad*). (prémisse)",
            "Le Messie mangeait de la nourriture. (prémisse, admise de tous)",
            "Donc le Messie n'est pas Dieu. (conclusion)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La réponse chrétienne", t: "Manger appartient à la nature **humaine** du Christ, non à sa nature divine : c'est en tant qu'homme qu'il mangeait. La prémisse 3 ne vaut que de l'humanité." },
            { titre: "La réplique musulmane", t: "Ce qui mange est une **personne**, non une nature : c'est Jésus lui-même qui avait faim. Si Jésus est Dieu le Fils, alors Dieu le Fils avait faim, donc dépendait. On retrouve le dilemme du « en tant que » : ou bien la personne divine dépend, ou bien il y a deux sujets. L'argument coranique, sous sa forme simple, touche le point logique exact de la doctrine." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Chalcédoine (451) : une personne, deux natures ; « Jésus est Dieu » est un « est » d'identité, soumis à la loi de Leibniz.",
            "Propriétés incompatibles (mortel et immortel) ; « en tant que » modifie le prédicat (Dieu a souffert) ou le sujet (deux sujets : Nestorius).",
            "Morris (1986) : pleinement, non simplement humain ; deux esprits. 5:75 : celui qui mange dépend, donc n'est pas Dieu ; ce qui mange est une personne.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "tawhid",
      titre: "Le tawḥīd : unicité et simplicité ; bilan",
      blocs: [
        {
          b: "p",
          t: "Le *tawḥīd*, l'affirmation de l'unicité de Dieu, a deux aspects, que la logique de l'identité aide à distinguer.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'unicité : pas de second", t: "Il n'y a qu'un seul Dieu : pour tout x, si x est Dieu, x est identique à Dieu. C'est une thèse de **dénombrement**, qui s'écrit avec l'identité ($∃x(Dx ∧ ∀y(Dy → y = x))$, voir « L'identité et le dénombrement », logique « Logique des prédicats »). Elle exclut tout associé (*sharīk*) et tout égal." },
            { titre: "La simplicité : pas de parties", t: "Dieu n'est pas composé : ni de parties matérielles, ni de genre et de différence, ni d'essence et d'existence (pour les philosophes). C'est une thèse sur la **structure** interne de l'être unique, non sur leur nombre. Les théologiens l'admettent à des degrés divers : les muʿtazilites et les philosophes la poussent jusqu'à refuser des attributs distincts ; les ashʿarites l'entendent comme le refus de toute composition par parties séparables." },
            { titre: "Aḥad et wāḥid", t: "Le Coran emploie *wāḥid* (« un ») et *aḥad* (« Unique », 112:1). Plusieurs savants les distinguent : *wāḥid* dirait l'unicité de nombre (pas de second), *aḥad* l'unicité qui n'admet ni division ni composition (pas de parties). La question de l'unité et de l'unicité en métaphysique est traitée dans la section « Unité, unicité, holisme » du chapitre « Identité, individuation, universaux, parties et touts »." },
          ],
        },
        {
          b: "h",
          t: "Bilan",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la logique de l'identité établit", t: "Elle ne démontre ni n'infirme l'existence de Dieu ; elle oblige chaque doctrine à dire en quel sens elle prend « est », « même », « autre », « un ». Les doctrines qui maintiennent des énoncés ordinaires incompatibles doivent en changer le sens, et ce changement a un prix." },
            { titre: "Les attributs dans l'islam", t: "Les débats internes (simplicité des muʿtazilites, attributs réels des ashʿarites) sont des débats sur la **structure** de l'unique : aucun ne met en cause l'unicité de nombre. La définition de l'altérité par la séparabilité permet aux ashʿarites d'affirmer des attributs réels sans composition, et sans poser un second dieu." },
            { titre: "La Trinité et l'incarnation", t: "Elles touchent l'unicité de **nombre** (trois personnes qui sont chacune Dieu) et la loi de Leibniz (un sujet mortel et immortel). Les solutions chrétiennes les plus fortes modifient soit le sens de « est » (prédication), soit celui de « même » (identité relative, constitution), soit renoncent à la cohérence comprise (mystérianisme). Les critiques islamiques classiques visent précisément ces points." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La philosophie analytique de la religion a donné aux objections des théologiens musulmans classiques une forme rigoureuse : le problème logique de la Trinité formulé par Cartwright retrouve, en logique du premier ordre, l'objection coranique (« ne dites pas Trois », « Dieu n'est qu'un Dieu unique ») et celle d'al-Bāqillānī. Inversement, le débat oblige le théologien musulman à préciser sa propre doctrine des attributs, pour montrer qu'elle n'est pas exposée à la même objection : c'est le rôle de la distinction entre unicité de nombre et simplicité, et de la définition de l'altérité par la séparabilité.",
        },
        {
          b: "retenir",
          t: [
            "*Tawḥīd* : unicité de nombre (pas de second) et simplicité (pas de parties) ; *wāḥid* et *aḥad* selon plusieurs savants.",
            "Les débats islamiques sur les attributs portent sur la structure de l'unique, non sur le nombre.",
            "La Trinité et l'incarnation touchent le nombre et la loi de Leibniz ; la logique oblige à préciser le sens de « est », « même », « un ».",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["simplicite"], type: "qcm", question: "Que veut dire la simplicité divine ?",
      options: [
        o("Dieu n'est composé d'aucune partie : ni matière et forme, ni essence et existence ; Ses attributs ne s'ajoutent pas à Son essence", "Thèse d'Avicenne, des muʿtazilites et de Thomas d'Aquin.", true),
        o("Dieu est facile à comprendre", "Ce n'est pas le sens technique."),
        o("Il n'y a qu'un seul Dieu", "C'est l'unicité de nombre."),
        o("Dieu n'a aucun attribut", "Les attributs sont identiques à l'essence, non inexistants."),
      ] },
    { id: "e02", niveau: 1, notions: ["asharites"], type: "qcm", question: "Comment les ashʿarites décrivent-ils le rapport des attributs divins à l'essence ?",
      options: [
        o("Ni Lui ni autre que Lui : des réalités éternelles, distinctes de l'essence et inséparables d'elle", "« Autre » signifie « séparable ».", true),
        o("Identiques à l'essence", "C'est plutôt la position des muʿtazilites et des philosophes."),
        o("Autres que l'essence, et séparables", "Ce serait poser d'autres dieux."),
        o("Inexistants", "Ils les tiennent pour réels."),
      ] },
    { id: "e03", niveau: 1, notions: ["probleme-trinite"], type: "nombre", question: "Combien d'énoncés comporte la formulation classique du problème logique de la Trinité (Cartwright) ?", reponse: 7,
      pourquoi: "Trois « est Dieu », trois « n'est pas » entre les personnes, et « il y a exactement un Dieu »." },
    { id: "e04", niveau: 1, notions: ["critiques-islamiques"], type: "qcm", question: "Que dit Coran 4:171 aux gens du Livre ?",
      options: [
        o("De ne pas dire « Trois » : Dieu n'est qu'un Dieu unique, et le Messie est Son messager", "Il le nomme aussi « parole de Dieu » et « esprit venant de Lui ».", true),
        o("Que Jésus est Dieu", "Le verset le nie."),
        o("Que Jésus n'a pas existé", "Le verset parle de lui comme messager."),
        o("D'adorer Marie", "Ce n'est pas le contenu."),
      ] },
    { id: "e05", niveau: 1, notions: ["incarnation"], type: "qcm", question: "Qu'affirme le concile de Chalcédoine (451) ?",
      options: [
        o("Le Christ est une seule personne en deux natures, divine et humaine, sans confusion ni séparation", "Le « est » de « Jésus est Dieu » est alors un « est » d'identité entre personnes.", true),
        o("Le Christ est deux personnes", "C'est la position attribuée à Nestorius."),
        o("Le Christ n'a qu'une nature", "Ce serait le monophysisme."),
        o("Le Christ n'est qu'un homme", "Ce n'est pas la position du concile."),
      ] },
    { id: "e06", niveau: 1, notions: ["tawhid"], type: "qcm", question: "Quels sont les deux aspects du *tawḥīd* distingués dans ce chapitre ?",
      options: [
        o("L'unicité de nombre (pas de second) et la simplicité (pas de parties)", "Une thèse de dénombrement et une thèse sur la structure.", true),
        o("La prière et le jeûne", "Ce sont des actes de culte."),
        o("La foi et les œuvres", "Ce n'est pas la distinction."),
        o("La création et la résurrection", "Ce n'est pas la distinction."),
      ] },
    { id: "e07", niveau: 1, notions: ["critiques-islamiques"], type: "vraifaux", affirmation: "Coran 4:171 appelle Jésus « parole de Dieu » ; les exégètes l'expliquent par sa création par la parole « Sois ! », non par une parole éternelle incarnée.", juste: true,
      pourquoi: "Jésus fut créé sans père, par l'ordre divin ; le titre est un honneur, non une affirmation de divinité, que le même verset nie." },
    { id: "e08", niveau: 1, notions: ["incarnation"], type: "qcm", question: "Quel est l'argument de Coran 5:75 ?",
      options: [
        o("Le Messie et sa mère mangeaient de la nourriture : celui qui mange dépend, donc n'est pas Dieu", "Un argument par la dépendance.", true),
        o("Le Messie n'a jamais mangé", "Le verset dit le contraire."),
        o("La nourriture est sacrée", "Ce n'est pas le propos."),
        o("Marie était divine", "Le verset dit qu'elle était une véridique."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["simplicite"], type: "qcm", question: "Quelle est la première objection de Plantinga (1980) à la simplicité ?",
      options: [
        o("Si Dieu est identique à Sa science et à Sa puissance, alors Sa science est identique à Sa puissance", "Par symétrie et transitivité de l'identité.", true),
        o("Dieu n'a pas de nature", "C'est la question du titre, non l'objection."),
        o("Dieu est composé", "C'est la thèse contraire à la simplicité."),
        o("Dieu n'existe pas", "Plantinga est croyant."),
      ] },
    { id: "e10", niveau: 2, notions: ["simplicite"], type: "qcm", question: "Quelle est la seconde objection de Plantinga ?",
      options: [
        o("Si Dieu est identique à une propriété, Il est une propriété, un objet abstrait qui ne connaît ni ne crée", "Or Dieu est une personne.", true),
        o("Dieu serait un corps", "Ce n'est pas l'objection."),
        o("Dieu aurait deux natures", "C'est un autre sujet."),
        o("Dieu serait multiple", "Ce n'est pas l'objection."),
      ] },
    { id: "e11", niveau: 2, notions: ["simplicite"], type: "qcm", question: "Que soutient Abū Hāshim sur les attributs ?",
      options: [
        o("Ce sont des états (*aḥwāl*) de l'essence, ni existants ni inexistants", "Rāzī attaque cette théorie.", true),
        o("Ce sont des personnes", "Ce n'est pas sa thèse."),
        o("Ce sont des réalités subsistant par elles-mêmes", "Ce serait poser plusieurs dieux."),
        o("Ce sont des noms vides", "Ce n'est pas sa thèse."),
      ] },
    { id: "e12", niveau: 2, notions: ["asharites"], type: "qcm", question: "Quelle objection les muʿtazilites font-ils aux ashʿarites ?",
      options: [
        o("Poser des attributs éternels distincts revient à poser plusieurs éternels, pire que les trois des chrétiens", "C'est l'objection de la multiplicité des éternels.", true),
        o("Nier les attributs", "C'est plutôt ce qu'on reproche aux muʿtazilites."),
        o("Nier l'unicité de nombre", "Les ashʿarites l'affirment."),
        o("Affirmer la Trinité", "Ils la rejettent."),
      ] },
    { id: "e13", niveau: 2, notions: ["asharites"], type: "qcm", question: "Que répondent les ashʿarites à l'objection de la multiplicité des éternels ?",
      options: [
        o("L'unicité interdit plusieurs essences subsistant par soi (des dieux), non des attributs subsistant dans une essence unique", "L'éternité n'est pas ce qui fait la divinité.", true),
        o("Ils nient l'éternité des attributs", "Ils l'affirment."),
        o("Ils admettent huit dieux", "Ils le nient."),
        o("Ils renoncent aux attributs", "Ils les maintiennent."),
      ] },
    { id: "e14", niveau: 2, notions: ["probleme-trinite"], type: "qcm", question: "Si le « est » de « le Père est Dieu » est un « est » de prédication, quel énoncé est menacé ?",
      options: [
        o("« Il y a exactement un Dieu » : il y aurait trois choses distinctes qui sont des dieux", "Avec le « est » d'identité, c'est « le Père n'est pas le Fils » qui est menacé.", true),
        o("« Le Père n'est pas le Fils »", "C'est le cas avec le « est » d'identité."),
        o("« Le Père est Dieu »", "C'est une prémisse."),
        o("Aucun", "Il y a une incompatibilité."),
      ] },
    { id: "e15", niveau: 2, notions: ["reponses-chretiennes"], type: "qcm", question: "Quelle objection fait-on au trinitarisme social ?",
      options: [
        o("C'est un trithéisme déguisé ; et si « Dieu » désigne le tout, le Père n'en est qu'une partie et n'est plus pleinement Dieu", "Il menace l'énoncé 1 ou l'énoncé 7.", true),
        o("C'est un modalisme", "C'est l'objection au trinitarisme latin."),
        o("Il nie la divinité du Père", "Pas directement ; c'est une conséquence qu'on lui objecte."),
        o("Il est mystérianiste", "Ce n'est pas l'objection principale."),
      ] },
    { id: "e16", niveau: 2, notions: ["critiques-islamiques"], type: "qcm", question: "Comment Yaḥyā ibn ʿAdī et Abū Rāʾiṭa cherchent-ils à rendre la Trinité intelligible aux musulmans ?",
      options: [
        o("En rapprochant les hypostases d'attributs divins (existence, vie, parole ; ou intellect, intelligent, intelligé)", "Puisque les musulmans affirment des attributs éternels.", true),
        o("En niant la Trinité", "Ils la défendent."),
        o("En citant la sourate 112", "Ce n'est pas leur méthode."),
        o("En affirmant trois dieux", "Ils le nient."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["simplicite"], type: "qcm", question: "Comment Stump et Kretzmann (1985) répondent-ils à la première objection de Plantinga ?",
      options: [
        o("« La science de Dieu » et « la puissance de Dieu » sont deux descriptions d'une même réalité, comme l'étoile du soir et l'étoile du matin", "Des sens différents, une même référence.", true),
        o("En niant la simplicité", "Ils la défendent."),
        o("En niant que Dieu sache", "Ce n'est pas leur réponse."),
        o("En niant la transitivité de l'identité", "Ils la conservent."),
      ] },
    { id: "e18", niveau: 3, notions: ["asharites", "critiques-islamiques"], type: "qcm", question: "Selon les ashʿarites, où est l'erreur chrétienne, si ce n'est pas d'affirmer des attributs ?",
      options: [
        o("Avoir fait des hypostases des personnes distinctes, dont l'une s'est unie à un homme, ce qui suppose qu'elle soit séparable de l'essence, donc autre", "Au sens de la séparabilité, ce serait un second dieu.", true),
        o("Avoir affirmé que Dieu est savant", "Les ashʿarites l'affirment aussi."),
        o("Avoir prié", "Ce n'est pas l'erreur visée."),
        o("Avoir affirmé l'unicité", "Ce n'est pas une erreur pour eux."),
      ] },
    { id: "e19", niveau: 3, notions: ["reponses-chretiennes"], type: "qcm", question: "Quelle est l'image de Leftow (2004) pour le trinitarisme latin ?",
      options: [
        o("Une danseuse qui, par un voyage dans le temps, apparaît trois fois dans la même ligne : une seule danseuse, trois vies simultanées", "Dieu vivrait trois vies personnelles à la fois.", true),
        o("Un chien à trois têtes", "C'est plutôt l'image de Moreland et Craig."),
        o("Une statue et son bloc de marbre", "C'est le modèle de Brower et Rea."),
        o("Trois amis unis par l'amour", "C'est une image du trinitarisme social."),
      ] },
    { id: "e20", niveau: 3, notions: ["reponses-chretiennes"], type: "qcm", question: "Comment l'identité relative (Geach, van Inwagen) rend-elle les sept énoncés compatibles ?",
      options: [
        o("Le Père est le même Dieu que le Fils, mais n'est pas la même personne ; sans identité absolue, on ne peut pas tirer la contradiction", "Elle dépend de la thèse contestée de l'identité relative.", true),
        o("En niant que le Père soit Dieu", "Elle maintient les sept énoncés."),
        o("En affirmant trois dieux", "Elle maintient l'unicité."),
        o("En renonçant à la logique", "Elle propose une autre logique de l'identité."),
      ] },
    { id: "e21", niveau: 3, notions: ["critiques-islamiques"], type: "qcm", question: "Quelle objection al-Bāqillānī fait-il à l'analogie des hypostases et des attributs ?",
      options: [
        o("Pourquoi seulement trois ? Dieu est aussi puissant, voulant, entendant, voyant : le nombre trois devient arbitraire", "Et si on les ramène à trois, on pourrait les ramener à un.", true),
        o("Que les attributs n'existent pas", "Il est ashʿarite et les affirme."),
        o("Que Dieu n'a pas de parole", "Il l'affirme."),
        o("Que les chrétiens ne connaissent pas l'arabe", "Ce n'est pas l'objection."),
      ] },
    { id: "e22", niveau: 3, notions: ["critiques-islamiques"], type: "qcm", question: "Pourquoi l'analogie échoue-t-elle à propos de l'incarnation ?",
      options: [
        o("Un attribut ne se sépare pas de son sujet et ne s'unit pas à un corps : une science qui quitterait le savant ne serait plus sa science", "Or la doctrine dit que le Verbe s'est uni à un homme.", true),
        o("Parce que l'incarnation n'a pas d'attribut", "Ce n'est pas l'argument."),
        o("Parce que les attributs sont des corps", "Ils ne le sont pas."),
        o("Parce que l'incarnation est un attribut", "Ce n'est pas l'argument."),
      ] },
    { id: "e23", niveau: 3, notions: ["incarnation"], type: "qcm", question: "Quel est le dilemme de la stratégie « en tant que » ?",
      options: [
        o("Si elle modifie le prédicat, la même personne a les deux propriétés (Dieu a souffert) ; si elle modifie le sujet, il y a deux sujets (Nestorius)", "Les deux branches posent problème.", true),
        o("Elle ne veut rien dire", "Elle a un sens, qu'il faut préciser."),
        o("Elle nie l'humanité du Christ", "Elle la maintient."),
        o("Elle prouve la Trinité", "Elle ne porte pas sur la Trinité."),
      ] },
    { id: "e24", niveau: 3, notions: ["incarnation"], type: "qcm", question: "Quelle distinction Morris (1986) propose-t-il ?",
      options: [
        o("Être pleinement humain (avoir les propriétés essentielles de l'humanité) n'est pas être simplement humain (n'avoir que celles-là)", "La mortalité serait une propriété commune, non essentielle.", true),
        o("Entre deux personnes", "Il maintient une seule personne."),
        o("Entre corps et âme", "Ce n'est pas sa distinction."),
        o("Entre Père et Fils", "Ce n'est pas sa distinction."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["simplicite"], type: "validite", premisses: ["g = k", "g = p"], conclusion: "k = p",
      explication: "Valide : par symétrie, k = g ; par transitivité avec g = p, k = p. C'est la première objection de Plantinga : la simplicité, lue comme une suite d'identités, rend toutes les propriétés divines identiques entre elles." },
    { id: "e26", niveau: 4, notions: ["probleme-trinite"], type: "validite", premisses: ["Df", "Ds", "∃x(Dx ∧ ∀y(Dy → y = x))"], conclusion: "f = s",
      explication: "Valide. D : « est Dieu » ; f : le Père ; s : le Fils. S'il y a exactement un Dieu et que le Père et le Fils le sont, alors le Père est le Fils, ce qui contredit l'énoncé 4. Les énoncés 1, 2 et 7 entraînent la négation de 4." },
    { id: "e27", niveau: 4, notions: ["tawhid"], type: "formaliser", phrase: "Il y a exactement un Dieu.", dictionnaire: { D: "x est Dieu" }, attendue: "∃x(Dx ∧ ∀y(Dy → y = x))",
      explication: "L'unicité de nombre s'écrit avec l'identité : il existe un Dieu, et tout ce qui est Dieu est identique à lui." },
    { id: "e28", niveau: 4, notions: ["incarnation"], type: "validite", premisses: ["∀x(Ax → Bx)", "∀x(Bx → ¬Dx)", "Am"], conclusion: "¬Dm",
      explication: "Valide. A : « mange de la nourriture » ; B : « dépend d'autre chose que soi » ; D : « est Dieu » ; m : le Messie. C'est la forme de l'argument de 5:75. Le chrétien ne conteste pas la validité, mais la troisième prémisse prise de la personne même (il dirait : il mangeait en tant qu'homme)." },
    { id: "e29", niveau: 4, notions: ["incarnation"], type: "validite", premisses: ["j = d", "Mj"], conclusion: "Md",
      explication: "Valide par la loi de Leibniz. j : Jésus ; d : Dieu le Fils ; M : « est mortel ». Si Jésus est (identique à) Dieu le Fils et que Jésus est mortel, Dieu le Fils est mortel. C'est pourquoi la doctrine a besoin d'une stratégie comme le « en tant que »." },
    { id: "e30", niveau: 4, notions: ["reponses-chretiennes"], type: "qcm", question: "Pourquoi le modèle de la constitution (Brower et Rea, 2005) se heurte-t-il à une difficulté connue ?",
      options: [
        o("Parce qu'il repose sur la coïncidence de choses distinctes au même lieu (la statue et le bloc), elle-même problématique, et fait de l'essence divine une sorte de matière commune", "Voir le chapitre sur la constitution.", true),
        o("Parce qu'il nie la Trinité", "Il la défend."),
        o("Parce qu'il est un trinitarisme social", "C'est un autre modèle."),
        o("Parce qu'il identifie les personnes entre elles", "Il les distingue."),
      ] },
    { id: "e31", niveau: 4, notions: ["reponses-chretiennes"], type: "qcm", question: "Quelle objection fait-on au mystérianisme ?",
      options: [
        o("On ne sait plus distinguer une contradiction apparente d'une contradiction réelle, ni ce que l'on croit exactement", "Il renonce à la cohérence comprise.", true),
        o("Il est trop clair", "C'est l'inverse."),
        o("Il est un trithéisme", "Ce n'est pas l'objection propre."),
        o("Il nie la révélation", "Il s'appuie sur elle."),
      ] },
    { id: "e32", niveau: 4, notions: ["critiques-islamiques", "reponses-chretiennes"], type: "qcm", question: "Les chrétiens répliquent que les hypostases ne sont pas des attributs au sens musulman. Quelle est la réplique musulmane ?",
      options: [
        o("Si les personnes ne sont pas des attributs, l'analogie tombe, et l'on revient au problème logique des sept énoncés", "L'analogie ne peut pas servir et être abandonnée à la fois.", true),
        o("Que les attributs sont des personnes", "Ce n'est pas la réplique."),
        o("Que la Trinité est vraie", "Ce n'est pas une réplique musulmane."),
        o("Qu'il n'y a pas d'attributs", "Les ashʿarites en affirment."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["simplicite", "asharites"], type: "qcm", question: "Pourquoi les ashʿarites ne sont-ils pas exposés à l'objection de Plantinga contre la simplicité ?",
      options: [
        o("Parce qu'ils ne disent pas que les attributs sont identiques à l'essence : science et puissance sont des réalités distinctes, inséparables de l'essence", "L'argument par transitivité ne trouve pas ses prémisses.", true),
        o("Parce qu'ils nient les attributs", "Ils les affirment."),
        o("Parce qu'ils nient la transitivité", "Ils ne la nient pas."),
        o("Parce qu'ils sont trinitaires", "Ils ne le sont pas."),
      ] },
    { id: "e34", niveau: 5, notions: ["probleme-trinite", "tawhid"], type: "qcm", question: "Pourquoi les débats internes à l'islam sur les attributs ne posent-ils pas le même problème logique que la Trinité ?",
      options: [
        o("Parce qu'ils portent sur la structure de l'être unique (simplicité), non sur l'unicité de nombre : aucun attribut n'est dit être Dieu", "Il n'y a pas d'équivalent de « le Fils est Dieu ».", true),
        o("Parce qu'il n'y a pas de débat sur les attributs en islam", "Il y en a de nombreux."),
        o("Parce que l'islam nie la logique", "Il l'emploie."),
        o("Parce que les attributs sont trois", "Ils ne sont pas trois, et ne sont pas dits être Dieu."),
      ] },
    { id: "e35", niveau: 5, notions: ["reponses-chretiennes", "probleme-trinite"], type: "qcm", question: "Les réponses chrétiennes modifient chacune le sens d'un mot des sept énoncés. Lesquelles modifient « même » ?",
      options: [
        o("L'identité relative et la constitution", "Le trinitarisme social modifie plutôt « est » (prédication) et « un » ; le mystérianisme renonce à la cohérence comprise.", true),
        o("Le trinitarisme social et le mystérianisme", "Ils ne portent pas d'abord sur « même »."),
        o("Le trinitarisme latin seul", "Il porte sur la distinction des personnes, non sur « même »."),
        o("Aucune", "Deux d'entre elles le font."),
      ] },
    { id: "e36", niveau: 5, notions: ["incarnation", "critiques-islamiques"], type: "qcm", question: "Pourquoi la réplique musulmane dit-elle que « ce qui mange est une personne, non une nature » ?",
      options: [
        o("Parce que les actions et les besoins s'attribuent à des sujets (des personnes) ; si la personne qui avait faim est Dieu le Fils, alors Dieu le Fils dépendait", "Le dilemme du « en tant que » revient.", true),
        o("Parce que les natures n'existent pas", "Ce n'est pas l'argument."),
        o("Parce que Jésus n'a pas mangé", "Le Coran dit qu'il mangeait."),
        o("Parce que manger n'est pas une action", "C'est une action d'un sujet."),
      ] },
    { id: "e37", niveau: 5, notions: ["tawhid"], type: "qcm", question: "Selon plusieurs savants, quelle est la différence entre *wāḥid* et *aḥad* ?",
      options: [
        o("*Wāḥid* dirait l'unicité de nombre (pas de second), *aḥad* l'unicité qui n'admet ni division ni composition (pas de parties)", "Les deux aspects du *tawḥīd*.", true),
        o("Ce sont deux noms de prophètes", "Ce sont des noms d'unité."),
        o("*Aḥad* veut dire « trois »", "Il veut dire « Unique »."),
        o("Aucune différence selon tous", "Plusieurs savants les distinguent."),
      ] },
    { id: "e38", niveau: 5, notions: ["simplicite", "tawhid"], type: "qcm", question: "En quoi l'analyse d'al-Ghazālī (quatre noms pour une seule réalité, *qalb*, *rūḥ*, *nafs*, *ʿaql*) ressemble-t-elle à la réponse de Stump et Kretzmann ?",
      options: [
        o("Dans les deux cas, plusieurs noms aux modes de présentation différents désignent une seule réalité", "Une identité au sens de Frege.", true),
        o("Les deux parlent de la Trinité", "Ce n'est pas le point commun."),
        o("Les deux nient l'âme", "Ce n'est pas le point commun."),
        o("Aucune ressemblance", "La structure est la même."),
      ] },
    { id: "e39", niveau: 5, notions: ["probleme-trinite", "critiques-islamiques"], type: "qcm", question: "Que la philosophie analytique apporte-t-elle aux objections classiques des théologiens musulmans ?",
      options: [
        o("Une forme rigoureuse : la formalisation de Cartwright retrouve l'objection coranique et celle d'al-Bāqillānī en logique du premier ordre", "Et elle oblige le musulman à préciser sa doctrine des attributs.", true),
        o("Elle les réfute", "Elle les rend plutôt rigoureuses."),
        o("Elle prouve la Trinité", "Elle ne la prouve pas."),
        o("Rien", "Elle leur donne une forme précise."),
      ] },
    { id: "e40", niveau: 5, notions: ["tawhid", "asharites"], type: "qcm", question: "Quel est le rôle de la définition de l'altérité par la séparabilité dans le bilan ?",
      options: [
        o("Elle permet d'affirmer des attributs réels sans composition par parties séparables et sans poser un second dieu", "Et elle explique pourquoi une hypostase incarnée serait « autre ».", true),
        o("Elle permet d'affirmer la Trinité", "Elle sert au contraire à la critiquer."),
        o("Elle nie les attributs", "Elle les affirme."),
        o("Elle n'a aucun rôle", "Son rôle est central."),
      ] },
  ],
};
