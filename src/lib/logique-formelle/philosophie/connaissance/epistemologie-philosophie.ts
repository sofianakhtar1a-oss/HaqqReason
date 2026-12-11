import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const epistemologiePhilosophie: Chapitre = {
  id: "epistemologie-philosophie",
  titre: "Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies",
  resume:
    "Étudie la place de l'épistémologie dans la philosophie (Russell, Poincaré, Perelman), le rôle de l'exemple et de la rhétorique transcendantale, le doublet empirico-transcendantal, la multiplicité des philosophies et l'idée de « philosopher par hypothèses ».",
  notions: [
    { id: "place", nom: "Place de l'épistémologie dans la philosophie ; Perelman ; distinction des ordres" },
    { id: "russell", nom: "Russell : relations externes, deux certitudes, critères du choix philosophique" },
    { id: "poincare", nom: "Russell et Poincaré : deux niveaux d'intervention ; général et universel" },
    { id: "kant", nom: "Kant : usages de la raison, antinomies, amphibologie" },
    { id: "exemple", nom: "L'exemple : béquille du jugement, preuve en épistémologie et non en philosophie" },
    { id: "rheto", nom: "Rhétorique transcendantale, exemple et métaphore" },
    { id: "doublet", nom: "Doublet empirico-transcendantal (Foucault, Kant)" },
    { id: "multi", nom: "Multiplicité des philosophies : fait ou problème ; comparer des philosophies" },
    { id: "suffisance", nom: "Décision philosophique et principe de philosophie suffisante (Laruelle)" },
    { id: "relat", nom: "Relativisme, historicisme, nihilisme ; Rorty et Poincaré" },
    { id: "hypo", nom: "Philosopher par hypothèses ; régions d'application ; an-hypothétique (Platon)" },
  ],
  sections: [
    {
      id: "epistemologie-theorie",
      titre: "Épistémologie et théorie de la connaissance",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre pose une question de position : *où se tient l'épistémologie par rapport à la philosophie ?* Est-elle un chapitre de la philosophie (la théorie de la connaissance), une discipline qui s'est détachée d'elle (la réflexion sur les sciences), ou un lieu d'entre-deux, qui a besoin des deux et qu'aucune ne possède ? Il suit surtout une lecture d'épistémologue, celle d'Anne-Françoise Schmid (auteure d'*Une philosophie de savant. Henri Poincaré et la logique mathématique*, Maspero, 1978, et de *L'Âge de l'épistémologie*), qui confronte Russell, Poincaré et Kant. Le mot lui-même, ses deux sens (anglais et français) et son histoire sont présentés dans le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » et dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » (domaine « Philosophie des sciences ») : on ne les refait pas ici.",
        },
        {
          b: "p",
          t: "Cette lecture ne prétend pas être *la* description de l'épistémologie : c'est une thèse, qu'on présente avec ses arguments et qu'on discute. On y reviendra à la fin sous la forme d'un programme (philosopher par hypothèses).",
        },
        { b: "h", t: "Russell : donner une place à l'épistémologie" },
        {
          b: "def",
          titre: "théorie de la connaissance chez Russell",
          t: "Avec Bertrand Russell (1872-1970), l'épistémologie prend la figure d'une **théorie de la connaissance** au sens anglo-saxon : l'étude de la nature, des sources et des limites de ce que nous savons. La philosophie lui fait explicitement une place, et se présente comme un cadre aussi neutre que possible pour rendre compte de la science et de la vie ordinaire, sans les juger de l'extérieur. Cette lecture rapporte que Russell avait lui-même relevé le décalage entre ce sens et l'usage français du mot, dans une remarque sur le *Vocabulaire technique et critique de la philosophie* d'André Lalande.",
        },
        {
          b: "p",
          t: "Dans son *History of Western Philosophy* (1945), Russell décrit d'ailleurs la philosophie comme un « no man's land » entre la théologie et la science : elle partage avec la science l'appel à la raison, et avec la théologie les questions sur lesquelles la science ne peut pas encore se prononcer. L'image est utile : elle dit que la philosophie ne possède pas de territoire à elle, et que l'épistémologie sera, de ce fait, un lieu de frontière.",
        },
        { b: "h", t: "Perelman : la philosophie est elle aussi objet d'argumentation" },
        {
          b: "histoire",
          titre: "Chaïm Perelman (1912-1984)",
          t: "Le logicien et philosophe belge Chaïm Perelman a appliqué son projet d'une théorie de l'argumentation d'abord à la philosophie même : *Rhétorique et philosophie. Pour une théorie de l'argumentation en philosophie* (PUF, 1952), avant le *Traité de l'argumentation. La nouvelle rhétorique*, écrit avec Lucie Olbrechts-Tyteca (PUF, 1958, deux volumes). Sa thèse : l'argumentation philosophique ne relève pas de la démonstration, mais du **raisonnable** ; elle s'adresse à un auditoire et ne contraint pas comme une preuve formelle. Le Traité et l'auditoire universel sont présentés dans le chapitre « Persuader : rhétorique et nouvelle rhétorique » de la logique « Argumentation formelle ».",
        },
        {
          b: "p",
          t: "Pour notre sujet, retiens seulement ceci : si la philosophie argumente plutôt qu'elle ne démontre, alors une théorie de la connaissance qui voudrait la juger devra elle-même se placer dans l'argumentation. C'est le premier signe que l'épistémologie ne peut pas se mettre simplement au-dessus de la philosophie.",
        },
        { b: "h", t: "L'épistémologie n'a pas de sens toute seule" },
        {
          b: "p",
          t: "La thèse de Schmid est que l'épistémologie « vit de recouvrements et de frontières » entre des domaines différents (science, philosophie, technique). Prise isolément, comme une instance autonome qui jugerait les sciences, elle perd son sens. Et, depuis Kant, ces recouvrements produisent des **illusions constitutives** : la tentation de croire à un tribunal neutre de la connaissance en est une.",
        },
        {
          b: "rem",
          titre: "Une transposition de la dialectique transcendantale",
          t: "Chez Kant, la **dialectique transcendantale** étudie l'illusion naturelle de la raison, qui prend ses propres exigences d'unité pour des connaissances de choses (voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »). La thèse transpose le schéma : l'illusion d'une épistémologie autonome est à l'épistémologie ce que l'illusion d'une connaissance du monde-tout est à la raison pure. Il s'agit d'une analogie, qui éclaire sans démontrer.",
        },
        {
          b: "p",
          t: "On peut alors comprendre l'épistémologie à la façon de Kant, comme une **critique**, c'est-à-dire un travail de délimitation. Seulement, les connaissances qu'elle étudie ne sont plus rapportées psychologiquement à des facultés ; elles sont rapportées à des **ordres** distincts (la science, la philosophie, la technique), postulés comme des ordres « transcendantaux-objectifs ». Chaque connaissance est assignée à son ordre d'origine. L'avantage annoncé : tenir compte de la multiplicité des phénomènes scientifiques, et réduire les illusions qui accompagnent les conceptions trop simplement holistes de la technologie. La distinction des ordres est développée dans « Modèles, technologie, sciences de l'ingénieur et objectivité » et dans « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie » (domaine « Philosophie des sciences »).",
        },
        {
          b: "retenir",
          t: [
            "Russell donne à l'épistémologie la figure d'une théorie de la connaissance, à l'intérieur d'une philosophie qui se veut cadre neutre pour la science.",
            "Perelman : l'argumentation philosophique relève du raisonnable, non de la démonstration (*Rhétorique et philosophie*, 1952 ; *Traité de l'argumentation*, 1958).",
            "Selon Schmid, l'épistémologie n'a pas de sens autonome : elle vit de frontières, et chaque connaissance doit être rapportée à son ordre (science, philosophie, technique).",
          ],
        },
      ],
    },
    {
      id: "russell-poincare",
      titre: "Russell, Poincaré : deux niveaux d'intervention",
      blocs: [
        {
          b: "p",
          t: "Russell et Poincaré (1854-1912) sont contemporains, se sont opposés (sur la géométrie, la définition, la récurrence et le logicisme) et sont tous deux des figures de l'épistémologie. Mais ils n'interviennent pas au même niveau. Les polémiques de détail sont traitées dans « Modèles, technologie, sciences de l'ingénieur et objectivité » ; la discussion de Poincaré sur la récurrence, le jugement synthétique a priori et les logicistes l'est déjà dans « Les sources du savoir : perception, raison, a priori et innéité ». Ici, on compare les deux manières de faire de l'épistémologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Russell : un cadre logique pour la science", t: "La philosophie fournit, par la logique mathématique (dès 1900 environ), le moyen de fonder et de clarifier le discours scientifique. La science et la vie quotidienne sont des domaines autonomes, que la philosophie n'a pas à corriger : elle en rend compte." },
            { titre: "Poincaré : une philosophie de savant", t: "L'épistémologie se fait à l'intérieur de la science, à partir de ce que le savant fait : hypothèses, conventions commodes, rôle de l'intuition, classification des sciences (*La Science et l'hypothèse*, 1902 ; *La Valeur de la science*, 1905 ; *Science et méthode*, 1908). C'est une philosophie des sciences, au sens français." },
          ],
        },
        {
          b: "p",
          t: "Russell se situe ainsi entre les deux traditions : par son vocabulaire il est du côté de la théorie de la connaissance, par son projet (fonder le discours scientifique) du côté de la philosophie des sciences. La tradition française d'épistémologie (Poincaré, Duhem) est, elle, plus nettement philosophie des sciences.",
        },
        { b: "h", t: "Russell : les relations externes" },
        {
          b: "def",
          titre: "principe des relations externes",
          t: "Défendu par G. E. Moore puis par Russell au tournant des années 1900, le principe des **relations externes** affirme que les relations entre des choses ne dépendent pas de leur nature intrinsèque : un terme reste ce qu'il est quelles que soient les relations où il entre. Il s'oppose à la thèse des **relations internes** de l'idéalisme de Bradley (*Appearance and Reality*, 1893), pour qui toute relation modifie ses termes, si bien que tout est lié à tout et que le tout est premier. Sur la régression de Bradley, voir le chapitre « Substance, accident, matière et forme ».",
        },
        {
          b: "p",
          t: "La conséquence épistémologique est importante : si les relations sont externes, les faits sont indépendants de l'expérience que nous en avons, et l'on peut connaître un fait sans connaître le tout. La science et la vie quotidienne n'ont donc pas besoin d'une philosophie qui les fonde en les rapportant à l'Absolu.",
        },
        { b: "h", t: "Deux certitudes que le doute n'atteint pas" },
        {
          b: "p",
          t: "Selon la lecture de Schmid, le doute philosophique de Russell, qui lui fera changer d'avis maintes fois, n'atteint jamais deux certitudes « a-philosophiques » : *on peut déduire correctement*, et *le monde extérieur existe*. Elles répondent à ses deux grands problèmes : comment est-il possible de penser vrai (la logique, la théorie des types) et de décrire le monde extérieur (la théorie des descriptions, la connaissance par accointance et par description : voir « Sens, référence, vérité et signification »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il y a des raisonnements corrects, et un monde extérieur que nos énoncés décrivent (les deux certitudes).",
            "Une philosophie qui ne distinguerait pas le vrai du faux, ou qui ôterait aux faits de la science et de la vie leur diversité, déformerait ces faits.",
            "Or le doute philosophique n'atteint pas les deux certitudes : une philosophie qui les contredit se met en contradiction avec ce qui ne peut être mis en doute.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "Une philosophie qui ne distingue pas le vrai du faux ou qui ne respecte pas la diversité des faits est mauvaise ou erronée." + " (" + "Le critère de Russell, reconstruit d'après la lecture de Schmid (raisonnement en phrases, non formalisé)." + ")",
        },
        {
          b: "rem",
          titre: "Une philosophie qui se vide de ses objets",
          t: "La lecture avance une conséquence provocante : à force de vouloir tenir compte des faits sans les déformer, la philosophie de Russell se vide de ses objets et se réduit à l'ensemble des règles qui permettent de distinguer le vrai du faux. Son ontologie elle-même se ramène à la distinction des **termes** (qui portent la charge ontologique) et des **relations** (qui les unissent). C'est une interprétation : Russell n'a jamais écrit que la philosophie n'a pas d'objet, et son œuvre comporte des développements métaphysiques que cette formule laisse de côté.",
        },
        {
          b: "p",
          t: "Dans ce cadre, Russell refuse aussi le **pragmatisme** (*Philosophical Essays*, 1910, sur James et Dewey) : si le vrai est ce qui sert nos buts, il devient un produit de notre volonté ; or la vérité s'impose indépendamment de nos désirs. Il y voit une faute aussi grave que celle des idéalistes. Pour l'opposition correspondance / utilité dans la théorie de la vérité, voir « Sens, référence, vérité et signification ».",
        },
        { b: "h", t: "Général et universel" },
        {
          b: "def",
          titre: "croyance générale, croyance universelle",
          t: "Les croyances de la vie quotidienne sont **générales** : vraies de la plupart des cas observés (« le pain nourrit »). Celles de la science visent l'**universel** : vraies de tous les cas possibles, et sans dépendre des faits particuliers qui ont pu en donner l'occasion. Selon Schmid, Poincaré comme Russell font cette remarque.",
        },
        {
          b: "p",
          t: "Cette différence interdit de traiter une loi comme une simple généralisation d'observations, et pose le problème de l'induction : voir « Induction, abduction, confirmation et probabilité » (domaine « Philosophie des sciences »).",
        },
        {
          b: "retenir",
          t: [
            "Russell : cadre logique et neutre pour la science ; relations externes ; deux certitudes (déduire correctement, le monde extérieur existe).",
            "Poincaré : épistémologie de savant, à l'intérieur de la science ; Russell se tient entre théorie de la connaissance et philosophie des sciences.",
            "Une croyance générale vaut pour la plupart des cas ; une croyance scientifique prétend à l'universel.",
          ],
        },
      ],
    },
    {
      id: "kant-antinomies",
      titre: "Kant, raison et antinomies",
      blocs: [
        {
          b: "p",
          t: "Kant (1724-1804) fournit le cadre où se pose notre question : la science et la philosophie font-elles le même usage de la raison ? Sa réponse est négative, et la différence d'usage explique que la raison, quand elle sort de l'expérience, se contredise elle-même. Les grandes lignes de la *Critique de la raison pure* sont dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » ; on étudie ici deux points que ce chapitre-là laisse à celui-ci.",
        },
        { b: "h", t: "Deux usages de la raison" },
        {
          b: "def",
          titre: "usage intuitif et usage discursif de la raison",
          t: "Dans la « Discipline de la raison pure dans l'usage dogmatique » (*Critique de la raison pure*, Méthodologie transcendantale, A 713 / B 741), Kant oppose la connaissance philosophique, connaissance rationnelle **par concepts** (usage **discursif**), et la connaissance mathématique, connaissance rationnelle **par construction des concepts** (usage **intuitif**) : le mathématicien construit son concept dans l'intuition pure.",
        },
        {
          b: "ex",
          titre: "Le triangle",
          t: "Donne à un philosophe le concept d'un triangle : il aura beau l'analyser (trois côtés, trois angles), il n'en tirera pas que la somme des angles vaut deux droits. Le géomètre, lui, construit le triangle, prolonge un côté, mène une parallèle, et voit le résultat dans la figure (A 716 / B 744). C'est cette différence qui fait que la philosophie ne peut pas imiter la méthode des mathématiques.",
        },
        {
          b: "rem",
          titre: "Les phénomènes « rabattus » sur l'expérience",
          t: "Selon Schmid, chez Poincaré, les phénomènes ne sont pas opposés à des choses en soi ; ils sont « rabattus » sur la notion d'expérience, et n'ont d'idéalité que dans la mesure où elle est travaillée par les disciplines qui concourent à la physique expérimentale. Les problèmes kantiens (qu'est-ce qu'un phénomène ? quelles sont les conditions de l'expérience ?) se retrouvent donc transcrits dans un texte de savant, sans le vocabulaire de Kant.",
        },
        { b: "h", t: "Les antinomies de la raison pure" },
        {
          b: "p",
          t: "Dans la « Dialectique transcendantale » (livre II, chap. 2), Kant montre que la raison, quand elle applique ses idées à l'ensemble du monde, s'enferme dans quatre **antinomies** : quatre couples de thèses contraires, chacune apparemment démontrée. Le vocabulaire est donné dans « Vocabulaire sémantique et sémiotique » ; la première antinomie (commencement du monde) est étudiée dans « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Grandeur du monde", t: "Le monde a un commencement dans le temps et une limite dans l'espace (thèse) ; il n'en a aucun (antithèse). Antinomie dite *mathématique*." },
            { titre: "2. Composition", t: "Toute substance composée est faite de parties simples (thèse) ; aucune ne l'est (antithèse). Antinomie *mathématique*." },
            { titre: "3. Causalité", t: "Il y a une causalité par liberté (thèse) ; tout se fait selon les lois de la nature (antithèse). Antinomie *dynamique*." },
            { titre: "4. Être nécessaire", t: "Il appartient au monde un être absolument nécessaire (thèse) ; il n'y en a aucun (antithèse). Antinomie *dynamique*." },
          ],
        },
        {
          b: "h",
          t: "La deuxième antinomie : l'atome et le composé",
        },
        {
          b: "p",
          t: "C'est à cette antinomie (thèse et antithèse, A 434-435 / B 462-463) que se rattache la lecture de Schmid : ni un simple absolu ni une composition infinie ne peuvent jamais être donnés dans l'expérience. Les deux preuves sont des raisonnements par l'absurde :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Supposons qu'une substance composée ne soit pas faite de parties simples.",
            "Supprimons en pensée toute composition : il ne reste rien, ni composé, ni simple.",
            "Donc il n'y aurait plus de substance, ce qui est absurde, la composition n'étant qu'une relation contingente entre substances.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "Toute substance composée est faite de parties simples (thèse)." + " (" + "Preuve de la thèse, en substance." + ")",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Supposons qu'une substance composée soit faite de parties simples.",
            "Tout composé occupe un espace, et l'espace n'est pas fait de points simples, mais d'espaces.",
            "Une partie simple qui occupe un espace contiendrait donc des parties extérieures les unes aux autres : elle serait composée, contre l'hypothèse.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "Aucune chose composée n'est faite de parties simples (antithèse)." + " (" + "Preuve de l'antithèse, en substance." + ")",
        },
        {
          b: "p",
          t: "Pour Kant, les deux antinomies mathématiques se dissolvent ainsi : thèse et antithèse sont **fausses toutes les deux**, parce qu'elles prennent le monde (ou le composé) pour une chose en soi, donnée tout entière, alors qu'il n'est que phénomène. La régression de la division n'est ni finie ni infinie : elle est **indéfinie**, et on ne peut en dire plus que ce que l'expérience atteint. Les antinomies dynamiques, elles, peuvent être vraies toutes les deux, la thèse pour la chose en soi et l'antithèse pour les phénomènes. La distinction du phénomène et de la chose en soi est donc la clef.",
        },
        {
          b: "piege",
          titre: "Deux solutions, Kant et Poincaré",
          t: "Selon Schmid, chez Poincaré, la solution des antinomies ne se trouve pas dans l'analyse de ce que peuvent la raison et l'entendement, ni dans la distinction du phénomène et de la chose en soi, mais dans la façon de faire jouer entre elles les disciplines scientifiques. Face à l'antinomie de l'atome et du composé, il la contourne : les deux options deviennent des hypothèses mathématiques indifférentes, qu'on choisit pour leur commodité sans qu'elles décident de la nature ultime de la matière (c'est la position de *La Science et l'hypothèse*, 1902 ; Poincaré reconnaîtra plus tard une base physique à l'atomisme : voir « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »). La première réponse est transcendantale, la seconde est de savant ; Schmid les rapproche sans les identifier.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le même problème traverse le kalām. Les ashʿarites soutiennent l'atomisme (*al-juzʾ alladhī lā yatajazzaʾ*, la partie qui ne se divise pas), les falāsifa la divisibilité indéfinie du corps, et Fakhr al-Dīn al-Rāzī discute les arguments des deux camps (voir « Identité, individuation, universaux, parties et touts » ; le détail de cette opposition et ce que la physique moderne en dit sont dans « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »). L'antinomie kantienne ne tranche pas entre eux, mais elle avertit les deux côtés : une raison pure qui prouve sans peine la thèse et l'antithèse montre que l'argument, pris seul, ne suffit pas (sur la certitude et le scepticisme chez Rāzī, voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). Un théologien qui accepte la méthode de Kant garde donc une question ouverte : la divisibilité n'est-elle qu'une règle de l'expérience ?",
        },
        {
          b: "retenir",
          t: [
            "Kant : usage discursif de la raison (par concepts : philosophie) et usage intuitif (par construction dans l'intuition : mathématiques), Critique de la raison pure, A 713 / B 741.",
            "Quatre antinomies : deux mathématiques (thèse et antithèse fausses), deux dynamiques (compatibles).",
            "Kant résout par la distinction phénomène/chose en soi ; Poincaré renvoie les antinomies au jeu entre disciplines scientifiques.",
          ],
        },
      ],
    },
    {
      id: "exemple-rhetorique",
      titre: "Exemple, métaphore et rhétorique transcendantale",
      blocs: [
        {
          b: "p",
          t: "Pourquoi un chapitre d'épistémologie s'occupe-t-il de l'exemple ? Parce que l'exemple est ce par quoi un énoncé général reçoit un contenu, et que la place qu'on lui donne dit beaucoup de la philosophie qu'on pratique. La métaphore, l'exemple et la déconstruction sont étudiés pour eux-mêmes dans le chapitre « Métaphore, exemple et rhétorique de la philosophie » du domaine « Philosophie du langage » : on n'y revient pas, on y prend seulement ce dont l'épistémologie a besoin.",
        },
        { b: "h", t: "Kant : les exemples, béquilles du jugement" },
        {
          b: "p",
          t: "Kant écrit que le jugement est un talent particulier, qui ne s'enseigne pas mais ne peut qu'être exercé (*Critique de la raison pure*, A 133 / B 172). Des règles ne suffisent pas à bien juger : il faudrait des règles pour appliquer les règles. Les **exemples** sont alors les « béquilles » du jugement (A 134 / B 173 ; l'allemand dit *Gängelwagen*, le chariot à roulettes des petits enfants, que d'autres traductions rendent par « roulettes » ou « lisières »). Ils sont indispensables à qui manque de ce talent naturel, mais Kant avertit qu'ils nuisent à l'exercice du jugement quand on en abuse.",
        },
        {
          b: "histoire",
          titre: "Kant et la philosophie populaire",
          t: "Kant ne méprise pas les exemples : il les utilise abondamment, y compris dans une lutte pour la publicité de la raison, face à la « philosophie populaire » de son temps. Les travaux de Günther Buck (« *Lernen und Erfahrung. Zum Begriff der didaktischen Induktion* », 1967 ; « *Kants Lehre vom Exempel* », *Archiv für Begriffsgeschichte*, 1967) étudient ce statut.",
        },
        {
          b: "p",
          t: "Schmid retient de ces textes une thèse sur les exemples historiques en épistémologie : ils donnent consistance à la discipline face au divers scientifique, et même une sorte d'unité. Ils ne sont donc pas de simples béquilles ni des « roulettes pour enfant » : ils sont *constitutifs*.",
        },
        { b: "h", t: "L'exemple prouve en épistémologie, non en philosophie" },
        {
          b: "liste",
          num: true,
          items: [
            "En épistémologie, une théorie sur la science se met à l'épreuve sur des cas (une théorie, une découverte, une révolution).",
            "En philosophie, les thèses engagent des conditions de possibilité, qui ne se lisent pas dans un cas.",
            "Un cas isolé n'établit donc pas une thèse philosophique, alors qu'il peut tester une thèse épistémologique.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "L'exemple fait preuve (à titre de cas de test) en épistémologie, et seulement illustration en philosophie." + " (" + "La thèse de Schmid sur l'exemple, d'après la remarque de Kant. Raisonnement en phrases." + ")",
        },
        {
          b: "piege",
          titre: "Un contre-exemple réfute-t-il une thèse philosophique ?",
          t: "Il faut distinguer. Si la thèse est une généralisation (« tout savoir est une croyance vraie justifiée »), un contre-exemple bien construit la met en difficulté : c'est son usage logique. Si la thèse est une condition de possibilité (« sans telle forme a priori, aucune expérience »), un cas particulier ne la réfute pas, il faut montrer que la condition n'est pas requise. Les positions d'une philosophie, ajoute Schmid, ne dépendent pas exclusivement des exemples qu'elle examine ; même l'empirisme moderne le plus strict admettrait que la philosophie n'est pas une *tabula rasa* (l'image de la « table rase », ou de la feuille blanche chez Locke, *Essai sur l'entendement humain*, 1689-1690 ; voir la mise en garde du chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'exemple fait passer d'un raisonnement scientifique à un argument philosophique (il est le signe « d'autre chose »).",
            "Ce passage rend la thèse philosophique « attestée » par la science.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "L'objectivité du discours philosophique, chez Poincaré, tient à la fonction de l'exemple." + " (" + "La thèse de Schmid sur le rôle de l'exemple chez Poincaré (raisonnement en phrases)." + ")",
        },
        {
          b: "p",
          t: "Schmid en note aussitôt la limite : croire à une fonction « naturelle » de l'exemple replacerait la philosophie du côté des mots et la science du côté des choses, ce qui est trop simple. L'exemple n'est pas un pont neutre entre deux domaines déjà séparés.",
        },
        { b: "h", t: "Rhétorique transcendantale" },
        {
          b: "def",
          titre: "rhétorique transcendantale",
          t: "Expression de Schmid : l'étude de la manière dont une philosophie s'**individue** comme texte, par ses exemples, ses métaphores et son style, et théorise ainsi implicitement son rapport au réel, donc à l'altérité et à l'objectivité. Il ne s'agit pas d'une description rhétorique des textes de philosophes, telle qu'on en a faite pour Platon, Descartes ou Russell, mais des conditions rhétoriques qui rendent une philosophie possible. Elle s'appuie sur des études comme celle de Jean-Luc Galay (*Philosophie et invention textuelle. Essai sur la poétique d'un texte kantien*, Klincksieck, 1977), qui montre que philosophie et épistémologie « s'élaborent aussi comme textes ».",
        },
        {
          b: "p",
          t: "Cette notion permet de poser autrement le problème de l'objectivité en philosophie : elle ne peut plus être séparée de la façon de traiter l'altérité, c'est-à-dire le rapport d'une philosophie aux autres. La rhétorique transcendantale décrit ces conditions indirectement, par des concepts qui tiennent compte de ce rapport (la philosophie comme « structure invariante des identités et des différences possibles »). Schmid reconnaît qu'elle relève plutôt d'une démarche continentale ; mais sans cette notion, on traiterait la multiplicité des philosophies comme une donnée simplement empirique.",
        },
        { b: "h", t: "Anglo-saxons et Français devant l'exemple" },
        {
          b: "cartes",
          items: [
            { titre: "Côté analytique", t: "L'exemple est un instrument précis : une sorte de réduction qui permet de saisir l'étendue d'une notion et de repérer ses limites. On traite positivement chaque contraire (réalisme et idéalisme, théorie et expérience), en les comparant." },
            { titre: "Côté « philosophies de la différence »", t: "On montre que l'exemple n'existe pas à proprement parler (Derrida), qu'il fonctionne comme symbole d'un autre ordre. Les contraires sont l'effet empirique d'une synthèse ; vouloir les traiter isolément paraît unilatéral, voire illusoire. L'épistémologie est déjà philosophique." },
          ],
        },
        {
          b: "piege",
          titre: "Une opposition schématique",
          t: "Cette carte généralise : elle ne sépare qu'imparfaitement les philosophes analytiques des continentaux, et plusieurs auteurs franchissent la ligne. Elle sert de repère, non de classement de personnes.",
        },
        {
          b: "p",
          t: "Heidegger et Derrida décrivent un **retournement** entre l'exemple et la métaphore : ce qu'on prenait pour un simple exemple se révèle fonder, et ce qu'on prenait pour métaphore se révèle structurer le concept. Schmid y voit un geste constitutif de toute philosophie et non une doctrine particulière qui opposerait deux écoles. Il protège la philosophie contre ses deux dérives (empiriste, qui ne croit qu'aux cas, et spéculative, qui s'en passe) : on y reviendra à la fin.",
        },
        {
          b: "retenir",
          t: [
            "Kant : le jugement s'exerce et ne s'enseigne pas ; les exemples sont ses béquilles (A 134 / B 173), utiles mais à ne pas surcharger.",
            "Selon Schmid, l'exemple est constitutif de l'épistémologie ; il prouve comme cas de test en épistémologie, non en philosophie.",
            "La rhétorique transcendantale étudie comment une philosophie s'individue comme texte et pense par là son rapport à l'altérité et à l'objectivité.",
          ],
        },
      ],
    },
    {
      id: "doublet",
      titre: "Le doublet empirico-transcendantal",
      blocs: [
        {
          b: "p",
          t: "La distinction de l'**empirique** et du **transcendantal** est un des moyens par lesquels une philosophie se donne le droit de parler de l'expérience sans s'y réduire. Elle sert aussi à décrire les rapports de l'épistémologie à la science (la théorie et l'expérience). On la précise d'abord.",
        },
        {
          b: "cartes",
          items: [
            { titre: "A priori / a posteriori", t: "Indépendant de l'expérience / dépendant d'elle (voir « Les sources du savoir : perception, raison, a priori et innéité »)." },
            { titre: "Empirique", t: "Ce qui relève de l'expérience, ce qui se donne a posteriori." },
            { titre: "Transcendantal (Kant)", t: "Ce qui concerne non les objets mais notre manière de les connaître, en tant qu'elle est possible a priori : les conditions de possibilité de la connaissance (*Critique de la raison pure*, A 11 / B 25)." },
            { titre: "Transcendant", t: "Ce qui dépasse toute expérience possible. À ne pas confondre avec le transcendantal." },
          ],
        },
        {
          b: "piege",
          titre: "Transcendantal n'est pas transcendant",
          t: "Pour Kant, Dieu ou la chose en soi sont des objets *transcendants* (au-delà de l'expérience, inconnaissables) ; les formes de la sensibilité ou les catégories sont *transcendantales* (conditions de l'expérience). Le premier terme parle d'un au-delà, le second d'un fondement. Les confondre rend la lecture de Kant et de Foucault incompréhensible.",
        },
        { b: "h", t: "Foucault et le doublet" },
        {
          b: "def",
          titre: "doublet empirico-transcendantal",
          t: "Dans *Les Mots et les Choses* (1966), Michel Foucault appelle **doublet empirico-transcendantal** la figure de l'« homme » dans les sciences humaines modernes : il est à la fois un objet empirique de savoirs (on étudie son corps, son travail, son langage) et la condition transcendantale de tout savoir (c'est lui qui connaît). Foucault y voit une instabilité propre à l'âge moderne, que la fin du livre envisage de voir un jour s'effacer. Pour cette annonce, voir « Inconscient, soi, affects et identité personnelle ».",
        },
        {
          b: "p",
          t: "Schmid généralise le doublet au-delà de cette forme historique restreinte : il serait le **style** même de la pensée philosophique. Le mot « empirique » nomme alors la *fonction* remplie par tout ce qui est expérience a posteriori, donc ce qui est donné en général à une philosophie. Le « transcendantal » (au sens kantien généralisé) est la condition de possibilité réelle pour que l'a priori soit rapporté à l'empirique, c'est-à-dire la synthèse de l'immanence et de la transcendance. Elle y fait correspondre l'opposition classique, mais selon elle dogmatique, entre **théorie** et **expérience** à propos des sciences.",
        },
        { b: "h", t: "Le dédoublement de l'empirique" },
        {
          b: "p",
          t: "Deux conséquences. Le concept d'empirique se dédouble : (a) ce qui est donné préalablement à une philosophie (le quotidien, la tradition philosophique, l'état des sciences) et avec quoi elle se forme malgré elle ; (b) le corrélat de son transcendantal, ce qu'elle appelle « l'expérience possible ». Et, on ne peut déterminer le transcendantal sans le faire apparaître sous une forme empirique : ce que Schmid rapproche de l'« auto-affection du transcendantal » dans les lectures nietzschéennes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un transcendantal doit se manifester pour être déterminé.",
            "Il ne se manifeste que sous une forme empirique.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "La frontière entre l'empirique et le transcendantal est mouvante : le transcendantal d'une philosophie peut toujours apparaître comme empirique du point de vue d'une autre." + " (" + "Thèse spéculative de l'auteure, non démontrée." + ")",
        },
        {
          b: "rem",
          titre: "Discussion",
          t: "L'argument est suggestif, mais sa première prémisse est contestable : un kantien répondrait que les conditions de possibilité ne se *manifestent* pas comme des phénomènes, elles se découvrent par réflexion sur l'expérience ; et la thèse de la mobilité de la frontière rapproche le transcendantal d'une hypothèse historique, ce que Kant refusait. On la lit donc comme un programme, non comme un théorème.",
        },
        { b: "h", t: "Amphibologie et traitement des contraires" },
        {
          b: "def",
          titre: "amphibologie",
          t: "Une **amphibologie** est une ambiguïté d'expression due à la construction de la phrase ou à un double sens : Aristote la range, dans les *Réfutations sophistiques*, parmi les sophismes de langage (voir « Les sophismes : les reconnaître, y répondre » et « L'Organon, la dialectique et les sophismes »). Chez Kant, l'**amphibolie des concepts de la réflexion** (*Critique de la raison pure*, A 260 / B 316) est une confusion plus grave : prendre l'usage empirique d'un concept pour son usage transcendantal. Kant la reproche à Leibniz, qui a « intellectualisé » les phénomènes ; il distingue quatre couples de concepts de la réflexion (identité et diversité, accord et opposition, intérieur et extérieur, matière et forme). La critique est reprise dans « Leibniz : perception, conscience et petites perceptions ».",
        },
        {
          b: "ex",
          titre: "Une amphibologie de construction",
          t: "« Le gardien a vu le voleur dans le jardin avec sa lanterne » : est-ce le gardien ou le voleur qui a la lanterne ? La phrase est ambiguë par la construction, et un contexte suffit à décider. L'amphibolie kantienne n'est pas de ce genre : aucun contexte ne la lève, il faut déterminer à quel niveau (empirique ou transcendantal) on emploie le concept.",
        },
        {
          b: "p",
          t: "Pour l'empirique et le transcendantal, comment traiter les couples de contraires et leurs mélanges ? Schmid distingue quatre cas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Contraires séparés", t: "Chacun est tenu pour rigoureusement distinct de l'autre. Alors ils changent de sens : le transcendantal devient rigoureusement immanent, sans rapport direct à la transcendance, et l'empirique est donné dans et comme la transcendance." },
            { titre: "2. Contraires identifiés par médiation", t: "On les identifie synthétiquement (la dialectique de Hegel). Elle fait renaître les hiérarchies et la prédominance d'un terme sur l'autre." },
            { titre: "3. L'un réduit à l'autre", t: "L'empirique est réduit au transcendantal, ou l'inverse : un contraire n'est plus que le symétrique de l'autre." },
            { titre: "4. Identité transcendantale", t: "On pose une identité valide pour tous les contenus, mais rigoureusement indépendante d'eux : l'hypothèse retenue par Schmid, qu'on retrouvera plus bas." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Transcendantal (conditions a priori de la connaissance) ≠ transcendant (au-delà de l'expérience).",
            "Foucault : l'homme est un doublet empirico-transcendantal (objet de savoir et condition du savoir) ; Schmid généralise le doublet à toute philosophie.",
            "L'amphibologie est un sophisme de langage chez Aristote ; chez Kant, l'amphibolie des concepts de la réflexion est la confusion de l'usage empirique et de l'usage transcendantal d'un concept.",
          ],
        },
      ],
    },
    {
      id: "multiplicite",
      titre: "Multiplicité des philosophies : fait, problème, comparaison",
      blocs: [
        {
          b: "p",
          t: "Il y a plusieurs philosophies, et elles se contredisent. Cette banalité devient un problème dès qu'on la prend au sérieux : si la philosophie est une connaissance, comment peut-elle exister au pluriel ? La lecture de Schmid en fait le fil de sa réflexion : *comment la multiplicité des philosophies est-elle possible ?*, et, avant cela, *peut-on comparer des philosophies ?*",
        },
        { b: "h", t: "Un fait chez Russell" },
        {
          b: "p",
          t: "Chez Russell, la pluralité des philosophies est un **fait**, comme la différence entre les faits de la science et ceux de la vie quotidienne : il y a des philosophies, et certaines sont meilleures que d'autres, selon les critères vus plus haut (distinguer le vrai du faux, respecter la diversité des faits). C'est l'opposé du relativisme. Les philosophies sont abstraites (leurs objets sont généraux), mais leur multiplicité est factuelle.",
        },
        {
          b: "rem",
          titre: "Ne pas choisir entre empirisme, réalisme et rationalisme",
          t: "Pour Schmid, on n'a pas à choisir entre les positions classiques : l'empirisme (la connaissance vient de l'expérience), le rationalisme (elle vient de la raison), le réalisme (le monde existe indépendamment de l'esprit) sont toutes valables à leur façon, comme ingrédients. Voir « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » pour leur exposé.",
        },
        { b: "h", t: "L'« objet » d'une philosophie" },
        {
          b: "p",
          t: "La philosophie n'a d'« objet » qu'en un sens très particulier : un objet général, qui n'est pas un objet ordinaire, et qui joue le rôle d'une **empiricité régulatrice**, c'est-à-dire ce à quoi la philosophie rapporte son discours pour qu'il reste sensé. Chaque philosophie rend compte de ses objets en les faisant entrer dans une échelle de valeurs et en les affectant de sa propre méthode.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Kant", t: "La physique (la science de son temps, dont il cherche les conditions de possibilité)." },
            { titre: "Husserl", t: "Le monde, au sens du monde de la vie." },
            { titre: "Sartre", t: "La liberté." },
            { titre: "Foucault", t: "Le pouvoir." },
            { titre: "Deleuze", t: "Le désir." },
            { titre: "Derrida", t: "Le texte." },
            { titre: "Russell", t: "La distinction du vrai et du faux." },
            { titre: "Austin, Ryle, Searle", t: "Le langage ordinaire." },
          ],
        },
        {
          b: "p",
          t: "La liste est une manière de comparer ; elle n'est pas neutre, car chaque formulation (« le pouvoir », « le texte ») suppose déjà une philosophie.",
        },
        { b: "h", t: "Comparer des philosophies : Descartes et Leibniz" },
        {
          b: "ex",
          titre: "Les critères de vérité",
          t: "Pour Descartes, le critère de la vérité est l'**évidence**, la perception claire et distincte (*Discours de la méthode*, 1637, deuxième partie ; *Méditations métaphysiques*, 1641, troisième méditation). Leibniz critique cette règle dans les « Méditations sur la connaissance, la vérité et les idées » (1684) : sans marque pour reconnaître l'évidence, elle ne tient pas lieu de critère, et il faut ramener les vérités à des identités par l'analyse ; plus tard, il distingue les vérités de raison (principe de contradiction) et les vérités de fait (principe de raison suffisante, *Monadologie*, 1714). Comparer revient ici à chercher un point de départ commun (la question « qu'est-ce qui distingue le vrai du faux ? »), sans lequel les deux réponses ne se rencontrent pas.",
        },
        {
          b: "p",
          t: "La question « peut-on comparer des philosophies ? » est elle-même un problème philosophique : tout critère de comparaison appartient déjà à une philosophie. Schmid en fait un point de départ, y voyant la fascination qu'exerce la comparabilité des philosophies, avec une croyance à une forme d'objectivité (au sens de consistance) en philosophie.",
        },
        { b: "h", t: "Deux postures : la différence et l'identité" },
        {
          b: "cartes",
          items: [
            { titre: "Posture 1 (anglo-saxonne, analytique)", t: "Les différences sont d'abord empiriques : il y a des philosophies différentes. L'identité fonctionne implicitement comme une condition transcendantale. L'exemple sert à repérer les limites d'une notion. La multiplicité est un *fait*." },
            { titre: "Posture 2 (« philosophies de la différence »)", t: "Les différences sont d'abord transcendantales ; les identités sont des effets du jeu des différences. L'exemple vaut comme symbole d'un autre ordre. La multiplicité est un *problème* : dans quelle mesure, selon quel critère distingue-t-on deux philosophies ?" },
          ],
        },
        {
          b: "piege",
          titre: "Une opposition de méthode, non une description",
          t: "L'opposition sépare mal les philosophes réels. Schmid la présente comme un outil, et avertit qu'elle n'est pas une description empirique. Elle note même que des analytiques (comme Putnam, qui parle des continentaux non sans sympathie) et des continentaux dialoguent : voir H. Putnam, « Philosophie analytique et philosophie continentale » (entretien avec J. Proust) ; H. Staten, *Wittgenstein and Derrida* (1984) ; J. Llewelyn, *Derrida, on the threshold of sense* (1986).",
        },
        {
          b: "p",
          t: "Il reste, dit-elle, une différence peu réductible : le rapport à la philosophie elle-même, à la dimension transcendantale et métaphysique. Deleuze, qui a toujours donné une grande valeur à l'actif et à l'affirmatif, s'est livré dans *Qu'est-ce que la philosophie ?* (avec Guattari, 1991) à des critiques négatives de certains analytiques, et des analytiques éprouvent une antipathie réciproque.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La philosophie crée des concepts (Deleuze et Guattari).",
            "La logique réduit le concept à la proposition, qui est le « fonctif » de la science.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** " + "Les logiciens confondent le concept philosophique avec une fonction scientifique." + " (" + "L'argument de Deleuze et Guattari, rapporté (raisonnement en phrases)." + ")",
        },
        {
          b: "rem",
          titre: "La réplique analytique",
          t: "Un analytique répondrait que la clarté propositionnelle est la condition d'une discussion rationnelle, sans laquelle on ne sait plus ce qui est affirmé ni ce qui le réfute. Le désaccord porte donc sur ce qu'une philosophie doit être, plus que sur un point précis : c'est une façon de plus d'illustrer la multiplicité.",
        },
        {
          b: "retenir",
          t: [
            "Pour Russell, la pluralité des philosophies est un fait, et certaines valent mieux que d'autres.",
            "Une philosophie rapporte son discours à un « objet » général (empiricité régulatrice) qui varie d'un auteur à l'autre.",
            "Deux postures : multiplicité comme fait empirique (analytiques) ou comme problème transcendantal (philosophies de la différence) ; l'opposition est un outil, non une description.",
          ],
        },
      ],
    },
    {
      id: "relativisme-suffisance",
      titre: "Entre relativisme et suffisance : Rorty, Laruelle",
      blocs: [
        {
          b: "p",
          t: "Prendre la multiplicité des philosophies pour thème mène ordinairement à une forme de relativisme. L'enjeu est de penser cette multiplicité sans méconnaître l'objectivité des philosophies, c'est-à-dire sans nier une partie de la multiplicité, ni tomber dans le relativisme, l'historicisme ou le nihilisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Relativisme", t: "La vérité (ou la valeur) dépend d'un point de vue, d'une culture, d'un cadre. Ses arguments et sa réfutation par l'autoréférence sont étudiés dans « Scepticisme, doute et relativisme » ; la forme logique de l'autoréférence est dans « Le Menteur et ses variantes » (logique « Paradoxes et vérité »)." },
            { titre: "Historicisme", t: "Les idées ne valent que dans leur époque et ne peuvent être jugées que par elle." },
            { titre: "Nihilisme", t: "Rien n'a de valeur ni de vérité. À ne pas confondre avec le scepticisme : le sceptique suspend son jugement, il ne nie pas toute vérité." },
          ],
        },
        { b: "h", t: "Rorty : la littéralisation des métaphores" },
        {
          b: "histoire",
          titre: "Richard Rorty (1931-2007)",
          t: "Dans *Contingency, Irony, and Solidarity* (Cambridge University Press, 1989 ; *Contingence, ironie et solidarité*, trad. P.-E. Dauzat, Armand Colin, 1993), Rorty soutient que le progrès intellectuel est la « littéralisation » de métaphores qui réussissent, et que le monde ne fournit aucun critère de choix entre des métaphores ou des langages concurrents : on ne peut comparer que des langages entre eux, jamais un langage avec un « fait » situé au-delà de tout langage. Le *tournant linguistique* est présenté dans « Le langage et le signe ».",
        },
        {
          b: "p",
          t: "Selon Schmid, la distinction des ordres interdit une histoire de la philosophie où le progrès se confond avec la littéralisation des métaphores choisies : il y a des ordres de validité (science, philosophie) qu'une telle histoire ramène à un seul. Pour les « postmodernes », la multiplicité mène à un pragmatisme relativiste s'ils sont anglo-saxons, à un nihilisme et à une dissolution de la vérité s'ils sont continentaux.",
        },
        {
          b: "p",
          t: "Cette critique rejoint l'objection classique au relativisme (« tout est relatif » s'applique à elle-même) et celle de Russell au pragmatisme (le vrai comme produit de la volonté). Pour le croyant qui défend la vérité d'une révélation, le relativisme est un adversaire fréquent : si aucun critère n'est supérieur, l'argumentation sur la vérité devient inutile. Mais, par équité, la position de Rorty n'est pas un simple « tout se vaut » : il distingue les justifications au sein d'une communauté et refuse l'arbitraire.",
        },
        { b: "h", t: "Rorty et Poincaré : un parallèle prudent" },
        {
          b: "p",
          t: "Poincaré avait presque les mêmes mots pour dire que le monde ne fournit aucun critère pour choisir entre plusieurs géométries, et se battait en cela contre le Russell de 1897, qui gardait un ancrage partiellement empirique pour l'espace euclidien (voir « Modèles, technologie, sciences de l'ingénieur et objectivité »). Dans les deux cas, on nie un fait extra-linguistique ou extra-théorique qui trancherait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conventionnalisme (Poincaré)", t: "Le choix d'une convention est libre, mais guidé par la commodité, l'expérience et l'esprit : il y a des raisons de préférer l'une des géométries." },
            { titre: "Relativisme généralisé (Rorty, tel qu'on le lit ici)", t: "Aucun critère extérieur au langage ; on ne peut comparer que des langages entre eux." },
          ],
        },
        {
          b: "piege",
          titre: "Poincaré n'est pas un pur conventionnaliste",
          t: "Il croit à l'esprit (ses intuitions, comme celle de la récurrence) et à l'expérience (qui guide le choix) : ne mets donc pas Poincaré et Rorty sur le même plan.",
        },
        { b: "h", t: "Laruelle : décision et suffisance philosophiques" },
        {
          b: "def",
          titre: "décision philosophique",
          t: "Pour François Laruelle (1937-2024, fondateur de la « non-philosophie » ; *Les Philosophies de la différence*, PUF, 1986 ; *Principes de la non-philosophie*, PUF, 1996), toute philosophie se constitue par un geste, la **décision philosophique** : elle divise le réel, pose un rapport entre des contraires (être et pensée, sensible et intelligible), et se prétend capable de penser le réel et ses autres. Le thème de la distinction et de l'unité des contraires est l'enjeu des philosophies continentales « de la différence ».",
        },
        {
          b: "def",
          titre: "principe de philosophie suffisante",
          t: "Le **principe de philosophie suffisante** est la croyance de toute philosophie qu'elle se suffit à elle-même, qu'elle peut penser le réel et les autres philosophies, et qu'elle détient la raison contre elles. Schmid demande de renoncer à ce principe, et de ne garder que le **primat de la multiplicité** des philosophies sur chacune.",
        },
        {
          b: "p",
          t: "Cela ne signifie pas de n'avoir aucune thèse : cela change leur statut. Une philosophie peut livrer quelque chose d'objectif sans avoir à vouloir cette objectivité comme étant le réel par excellence. L'objectivité et la prétention à la vérité exclusive sont distinguées. Le jeu entre l'exemple et la métaphore, qui protégeait la philosophie de ses dérives empiriste et spéculative, devient moins nécessaire : on peut donner sens à un style philosophique sans exiger de lui la réalité exclusive.",
        },
        {
          b: "rem",
          titre: "Quelle différence avec la prétention à la validité ?",
          t: "Chaque philosophie qui avance une thèse prétend à sa validité : voir « La prétention à la validité et à l'universalité ». Renoncer à la suffisance ne revient pas à renoncer à cette prétention, mais à la croire seule possible et à défaire ses concurrentes d'avance. C'est une position proche du faillibilisme (« Finitude cognitive et faillibilisme »).",
        },
        {
          b: "retenir",
          t: [
            "Relativisme, historicisme, nihilisme : trois façons de céder devant la multiplicité ; la source écarte les trois.",
            "Rorty : pas de critère au-delà des langages ; Poincaré : pas de critère empirique entre géométries, mais il n'est pas un pur conventionnaliste.",
            "Laruelle : décision philosophique, principe de philosophie suffisante ; Schmid propose d'y renoncer au profit du primat de la multiplicité.",
          ],
        },
      ],
    },
    {
      id: "hypotheses",
      titre: "Philosopher par hypothèses",
      blocs: [
        {
          b: "p",
          t: "Le programme tient en une formule : le **philosophe appliqué**, ou *philosopher par hypothèses*. C'est la pensée qui s'exerce comme multiplicité de philosophies, traitant les principes philosophiques comme des hypothèses privées de leur primauté.",
        },
        { b: "h", t: "Les hypothèses sur la multiplicité" },
        {
          b: "cartes",
          items: [
            { titre: "Hypothèse générale", t: "Les philosophies sont irréductiblement multiples ; cette multiplicité est première par rapport à toute unité de « la philosophie »." },
            { titre: "Hypothèse a", t: "Dès qu'il y a une philosophie, même solitaire, il y a un dehors : celles qu'elle critique, hérite ou ignore (Descartes suppose les scolastiques, Kant suppose Hume et Leibniz-Wolff)." },
            { titre: "Hypothèse b", t: "Une philosophie en régime de suffisance n'est pas faite pour être appliquée immédiatement à l'empirique : toute application directe donne le dogmatisme, la violence, des procédures d'exclusion." },
            { titre: "Hypothèse c", t: "Seule une multiplicité de droit peut être appliquée, par des couches « régionales » ou « génériques » (épistémologie, éthique, esthétique, technologie, politologie, rhétorique) qui font office de conditions locales d'application." },
          ],
        },
        {
          b: "piege",
          titre: "Une unité cachée ?",
          t: "L'hypothèse générale semble faire de la multiplicité un principe unique, donc une unité déguisée, et une philosophie parmi d'autres. Schmid répond qu'elle n'est pas philosophique au sens où elle ne défend pas le primat d'une philosophie sur une autre. L'objection reste sérieuse : tout énoncé de primat est une thèse, et l'on peut se demander si l'on échappe vraiment à la suffisance.",
        },
        {
          b: "ex",
          titre: "L'éthique comme région d'application",
          t: "Aucune doctrine philosophique ne s'applique directement à la médecine ou au droit : on passe par une éthique, une région qui retient certains éléments de plusieurs philosophies et en laisse d'autres. L'application directe d'un système philosophique à une société (une doctrine politique tirée d'un système) tend, selon l'hypothèse b, à l'exclusion et à la violence.",
        },
        { b: "h", t: "Le contemporain" },
        {
          b: "p",
          t: "Tant qu'une philosophie se pose comme suffisante, elle ne peut tenir compte du « contemporain » que sous la forme négative d'un mauvais empirique. Avec le primat de la multiplicité, le **contemporain** devient ce qui coexiste dans la multiplicité, non le dernier maillon d'une chaîne chronologique ; un schème connu peut reprendre sens sans qu'il s'agisse d'un « retour » (un néo-, un post-). Un philosophe du XVIIe siècle peut ainsi être notre contemporain.",
        },
        {
          b: "piege",
          titre: "Ne pas faire de la « détresse » un thème",
          t: "L'impression qu'on vit une « époque » où il devient difficile de philosopher, ou que tel auteur nous empêche de penser, est refusée par Schmid comme thème : elle fonctionnerait comme une nouvelle illusion transcendantale. (Elle discute ce point à propos de « Barbarie et détresse », de Gérard Granel.) Elle note aussi que tout thème ne s'intègre pas aisément à une syntaxe philosophique : certains y font résistance.",
        },
        { b: "h", t: "Hypothèse et an-hypothétique" },
        {
          b: "def",
          titre: "an-hypothétique (anhypotheton)",
          t: "Dans la *République* (VI, 510b-511b), Platon distingue deux démarches. Le mathématicien part d'hypothèses qu'il tient pour des principes et dont il ne rend pas compte. Le dialecticien prend les hypothèses pour ce qu'elles sont (des points d'appui, des élans) et remonte jusqu'à un principe qui n'est plus hypothèse : l'**an-hypothétique**, terme de la dialectique. Plus loin, la dialectique « supprime les hypothèses » pour atteindre ce principe (VII, 533c-d). La méthode dialectique est exposée dans « La démonstration dialectique et la rationalité ».",
        },
        {
          b: "p",
          t: "Schmid s'écarte de Platon sur un point précis : si l'on cesse de mêler les hypothèses philosophiques à l'an-hypothétique, on peut faire à l'hypothèse une place pleine. L'hypothèse n'est alors plus la marque d'un manque de certitude, mais la certitude même : si l'on prend pour simples hypothèses tels ou tels principes philosophiques, déchus de leur « principialité », on fera voir des aspects du réel niés, cachés ou dévalorisés. Une identité vide de contenu philosophique est assez riche pour être explicitée d'une infinité de façons philosophiques (c'est l'identité transcendantale de plus haut).",
        },
        {
          b: "p",
          t: "Résumons la méthode : (1) conserver tous les couples de contraires hérités ; (2) ne pas les hiérarchiser, sans faire d'un contraire le simple symétrique de l'autre ni de l'empirique le négatif du transcendantal ; (3) admettre une certaine positivité des ingrédients d'une philosophie, jusque dans ses transcendantaux et ses synthèses ; (4) admettre une connaissance et une technique philosophiques spécifiques (Gilles-Gaston Granger, *Pour la connaissance philosophique*, Odile Jacob, 1988). La position se veut compatible à la fois avec Russell (qui respecte les faits) et avec les philosophies de la différence.",
        },
        {
          b: "rem",
          titre: "Évaluation",
          t: "Le programme est cohérent avec la finitude de nos connaissances et avec Perelman (philosophie régressive, principes révisables), et il évite l'arrogance de la suffisance. Reste une question de fond, que le texte ne règle pas : si tous les principes sont des hypothèses, quel critère retenir pour les départager ? Russell en proposait deux (le vrai et le faux, la diversité des faits) ; on peut aussi chercher du côté de l'acceptabilité rationnelle (« L'acceptabilité rationnelle : vraisemblance et critère de préférence »).",
        },
        {
          b: "retenir",
          t: [
            "Philosopher par hypothèses : traiter les principes comme des hypothèses déchues de leur principialité.",
            "Hypothèses : primat de la multiplicité ; toute philosophie a un dehors ; l'application directe d'une philosophie suffisante est dogmatique ; seules des régions (épistémologie, éthique, esthétique, technologie, politologie, rhétorique) s'appliquent.",
            "Chez Platon, la dialectique remonte à l'an-hypothétique ; Schmid fait au contraire de l'hypothèse la certitude même.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["place"], type: "vraifaux",
      affirmation: "Le *Traité de l'argumentation* de Perelman (1958) est antérieur à *Rhétorique et philosophie* (1952).",
      juste: false,
      pourquoi: "*Rhétorique et philosophie* date de 1952 : Perelman a d'abord appliqué sa théorie à la philosophie, puis écrit le *Traité* (1958) avec Lucie Olbrechts-Tyteca.",
    },
    {
      id: "e2", niveau: 1, notions: ["russell"], type: "vraifaux",
      affirmation: "Pour Russell, toute relation est interne à ses termes.",
      juste: false,
      pourquoi: "C'est la thèse de Bradley et de l'idéalisme. Russell, avec Moore, soutient que les relations sont externes : un terme reste ce qu'il est quelles que soient ses relations.",
    },
    {
      id: "e3", niveau: 1, notions: ["place", "russell"], type: "qcm",
      question: "Que signifie « epistemology » dans la tradition anglo-saxonne, et donc chez Russell ?",
      options: [
        o("La théorie de la connaissance : nature, sources et limites du savoir", "C'est le sens anglais, par opposition au sens français plus restreint.", true),
        o("L'étude critique des méthodes des sciences seulement", "C'est le sens français usuel (philosophie des sciences)."),
        o("L'art d'interpréter les textes", "C'est l'herméneutique."),
        o("La logique mathématique", "Russell s'en sert pour fonder la science, mais le mot ne la désigne pas."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["kant"], type: "qcm",
      question: "Quel usage de la raison est propre aux mathématiques selon Kant ?",
      options: [
        o("La construction des concepts dans l'intuition pure", "C'est l'usage intuitif (Critique de la raison pure, A 713 / B 741).", true),
        o("L'analyse de concepts seulement", "C'est l'usage discursif, propre à la philosophie."),
        o("Le témoignage d'autrui", "Ce n'est pas un usage de la raison pure chez Kant."),
        o("La généralisation d'observations", "C'est une démarche empirique, non l'usage mathématique de la raison."),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["doublet"], type: "vraifaux",
      affirmation: "Chez Kant, « transcendantal » et « transcendant » sont deux mots pour la même chose.",
      juste: false,
      pourquoi: "Le transcendantal désigne les conditions a priori de la connaissance ; le transcendant ce qui dépasse toute expérience possible.",
    },
    {
      id: "e6", niveau: 2, notions: ["kant"], type: "nombre",
      question: "Combien d'antinomies de la raison pure Kant distingue-t-il ?",
      reponse: 4,
      pourquoi: "Quatre : grandeur du monde, composition, causalité, être nécessaire. Les deux premières sont dites mathématiques, les deux dernières dynamiques.",
    },
    {
      id: "e7", niveau: 2, notions: ["exemple"], type: "qcm",
      question: "Comment Kant qualifie-t-il les exemples dans la faculté de juger ?",
      options: [
        o("Des béquilles (ou lisières) du jugement", "Ils aident ceux dont le jugement est lent, mais leur excès nuit à son exercice (A 134 / B 173).", true),
        o("Des preuves suffisantes des principes", "Un exemple illustre, il ne prouve pas un principe a priori."),
        o("Des schèmes de l'imagination", "Le schème est distinct de l'exemple."),
        o("Des intuitions pures", "Seuls l'espace et le temps le sont."),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["poincare", "russell"], type: "vraifaux",
      affirmation: "Poincaré et Russell font tous deux de l'épistémologie, mais à des niveaux différents : l'un de l'intérieur de la science, l'autre par un cadre logique.",
      juste: true,
      pourquoi: "Poincaré pratique une philosophie de savant (hypothèses, conventions) ; Russell propose un cadre logique pour fonder le discours scientifique.",
    },
    {
      id: "e9", niveau: 2, notions: ["poincare"], type: "qcm",
      question: "Quelle est la différence entre une croyance générale et une croyance universelle ?",
      options: [
        o("La première vaut pour la plupart des cas observés, la seconde pour tous les cas possibles", "La science vise l'universel (une loi) sans dépendre des cas qui l'ont suscitée.", true),
        o("La première est fausse, la seconde vraie", "La généralité n'implique pas la fausseté."),
        o("La première est scientifique, la seconde quotidienne", "C'est l'inverse."),
        o("Il n'y a aucune différence", "Elles diffèrent par leur portée."),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["russell"], type: "qcm",
      question: "Pourquoi Russell rejette-t-il le pragmatisme ?",
      options: [
        o("Il fait du vrai le produit de notre volonté, alors que la vérité s'impose indépendamment de nos désirs", "C'est l'objection rapportée par la lecture étudiée ; elle vise James et Dewey.", true),
        o("Il refuse que la vérité ait la moindre utilité", "Russell n'affirme pas cela."),
        o("Il le juge trop favorable à la logique", "Le pragmatisme n'est pas accusé de logicisme."),
        o("Il le confond avec l'idéalisme hégélien", "Il rapproche les deux dans le rejet, mais ne les confond pas."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["doublet"], type: "qcm",
      question: "Qui parle du « doublet empirico-transcendantal » dans *Les Mots et les Choses* (1966) ?",
      options: [
        o("Michel Foucault, à propos de l'homme dans les sciences humaines", "L'homme y est à la fois objet de savoir et condition de tout savoir.", true),
        o("Emmanuel Kant, à propos de l'espace", "Kant distingue l'empirique et le transcendantal, sans parler de doublet."),
        o("Bertrand Russell, à propos des termes et des relations", "Ce n'est pas son vocabulaire."),
        o("Jacques Derrida, à propos du texte", "Le terme vient de Foucault."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["multi"], type: "vraifaux",
      affirmation: "Pour Russell, toutes les philosophies se valent.",
      juste: false,
      pourquoi: "Pour lui, il y a des philosophies et certaines sont meilleures que d'autres : celles qui distinguent le vrai du faux et respectent la diversité des faits. C'est le contraire du relativisme.",
    },
    {
      id: "e13", niveau: 3, notions: ["kant"], type: "qcm",
      question: "Comment Kant résout-il les antinomies mathématiques (la première et la deuxième) ?",
      options: [
        o("Thèse et antithèse sont fausses toutes les deux, parce que le monde n'est pas une chose en soi donnée tout entière", "Le régressus est indéfini, ni fini ni infini : c'est la distinction phénomène/chose en soi.", true),
        o("La thèse est vraie, l'antithèse fausse", "Kant n'accorde pas ce privilège à la thèse."),
        o("Les deux sont vraies, l'une pour les phénomènes, l'autre pour la chose en soi", "C'est la solution des antinomies dynamiques."),
        o("Il les rejette comme des paralogismes de la psychologie", "Les paralogismes concernent l'âme, non le monde."),
      ],
    },
    {
      id: "e14", niveau: 3, notions: ["kant", "poincare"], type: "vraifaux",
      affirmation: "Selon la lecture de Schmid étudiée ici, la solution des antinomies passe chez Poincaré, comme chez Kant, par la distinction du phénomène et de la chose en soi.",
      juste: false,
      pourquoi: "Chez Poincaré, la solution passe par le jeu entre disciplines scientifiques, et par la transformation des deux options en hypothèses indifférentes ; la distinction est kantienne.",
    },
    {
      id: "e15", niveau: 3, notions: ["exemple"], type: "qcm",
      question: "Selon la thèse étudiée, que fait l'exemple en philosophie par opposition à l'épistémologie ?",
      options: [
        o("Il illustre, mais ne prouve pas à lui seul : les thèses philosophiques engagent des conditions de possibilité", "En épistémologie, il peut servir de cas de test.", true),
        o("Il prouve toujours la thèse", "C'est ce que cette thèse conteste pour la philosophie."),
        o("Il est interdit", "Kant en use largement."),
        o("Il est le seul critère de vérité", "Aucune des positions n'en fait l'unique critère."),
      ],
    },
    {
      id: "e16", niveau: 3, notions: ["rheto"], type: "vraifaux",
      affirmation: "La rhétorique transcendantale consiste à décrire le style des textes de philosophes, comme on l'a fait pour Platon ou Descartes.",
      juste: false,
      pourquoi: "Elle étudie les conditions par lesquelles une philosophie s'individue comme texte et théorise son rapport au réel, à l'altérité et à l'objectivité ; ce n'est pas une description de style.",
    },
    {
      id: "e17", niveau: 3, notions: ["rheto", "exemple"], type: "qcm",
      question: "Quelle opposition schématique la lecture étudiée fait-elle à propos de l'exemple ?",
      options: [
        o("Pour les analytiques, l'exemple est une réduction précise ; pour les philosophies de la différence, il n'existe pas à proprement parler", "C'est une opposition de repère, qui sépare mal les auteurs réels.", true),
        o("Les analytiques refusent tout exemple", "Ils en font au contraire un usage important."),
        o("Les continentaux n'utilisent que des exemples historiques", "Ce n'est pas ce qui est dit."),
        o("Les deux traditions pensent l'exemple de la même façon", "Il y a bien contraste."),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["doublet"], type: "qcm",
      question: "Que désigne l'« amphibolie des concepts de la réflexion » chez Kant ?",
      options: [
        o("La confusion de l'usage empirique et de l'usage transcendantal d'un concept", "Kant la reproche à Leibniz.", true),
        o("Une phrase ambiguë par sa construction", "C'est l'amphibologie du sophisme de langage chez Aristote."),
        o("L'antinomie de la causalité", "Elle appartient à la dialectique, pas à l'amphibolie."),
        o("Un jugement analytique a posteriori", "Kant tient les jugements analytiques pour a priori : l'expression n'a pas de sens chez lui."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["doublet"], type: "nombre",
      question: "Combien de couples de concepts de la réflexion Kant distingue-t-il dans l'Amphibolie ?",
      reponse: 4,
      pourquoi: "Identité et diversité, accord et opposition, intérieur et extérieur, matière et forme.",
    },
    {
      id: "e20", niveau: 3, notions: ["multi"], type: "qcm",
      question: "Quel est « l'objet » général que la lecture étudiée attribue à Foucault ?",
      options: [
        o("Le pouvoir", "Chaque philosophie rapporte son discours à un objet général (empiricité régulatrice).", true),
        o("Le désir", "C'est celui de Deleuze."),
        o("Le texte", "C'est celui de Derrida."),
        o("La liberté", "C'est celui de Sartre."),
      ],
    },
    {
      id: "e21", niveau: 4, notions: ["multi"], type: "vraifaux",
      affirmation: "Selon la lecture étudiée, la multiplicité des philosophies est d'abord un fait empirique pour les analytiques, et d'abord un problème pour les philosophies de la différence.",
      juste: true,
      pourquoi: "C'est la distinction des deux postures, présentée comme un outil et non comme une description des auteurs.",
    },
    {
      id: "e22", niveau: 4, notions: ["suffisance"], type: "qcm",
      question: "Que désigne le « principe de philosophie suffisante » (Laruelle) ?",
      options: [
        o("La croyance d'une philosophie qu'elle se suffit, pense le réel et ses autres, et a raison contre elles", "Schmid demande d'y renoncer au profit du primat de la multiplicité.", true),
        o("L'idée qu'une philosophie suffit pour fonder les sciences", "Ce n'est pas la définition."),
        o("La thèse que la logique suffit à la philosophie", "Elle n'a pas cet objet."),
        o("L'idée que la multiplicité des philosophies est une illusion", "C'est le contraire de la thèse de Schmid."),
      ],
    },
    {
      id: "e23", niveau: 4, notions: ["suffisance", "multi"], type: "vraifaux",
      affirmation: "Renoncer à la suffisance, c'est renoncer à toute prétention à la validité.",
      juste: false,
      pourquoi: "On peut avancer une thèse et prétendre à sa validité sans la croire seule possible ni défaire ses concurrentes d'avance : une philosophie livre de l'objectivité sans prétendre être le réel par excellence.",
    },
    {
      id: "e24", niveau: 4, notions: ["relat"], type: "qcm",
      question: "Pourquoi Poincaré n'est-il pas un pur conventionnaliste, à la différence du relativisme généralisé ?",
      options: [
        o("Il croit à l'esprit et à l'expérience, qui guident le choix des conventions", "Le choix est libre mais non arbitraire : la commodité et l'expérience orientent.", true),
        o("Il pense que les conventions sont vraies de la chose en soi", "Il ne soutient pas cela."),
        o("Il réfute toute convention en géométrie", "Il tient au contraire que la géométrie est conventionnelle."),
        o("Il refuse l'expérience", "L'expérience joue un rôle de guide."),
      ],
    },
    {
      id: "e25", niveau: 4, notions: ["relat"], type: "vraifaux",
      affirmation: "Le nihilisme et le scepticisme sont une seule et même position.",
      juste: false,
      pourquoi: "Le sceptique suspend son jugement ou doute ; le nihiliste nie toute valeur ou vérité. Les confondre est une approximation.",
    },
    {
      id: "e26", niveau: 4, notions: ["relat"], type: "qcm",
      question: "Que soutient Rorty (*Contingence, ironie et solidarité*, 1989) ?",
      options: [
        o("Le monde ne fournit aucun critère de choix entre langages ou métaphores alternatifs ; on ne compare que des langages entre eux", "Le progrès est la littéralisation de métaphores qui réussissent.", true),
        o("Il existe un langage unique qui reflète le monde", "C'est la thèse que Rorty combat."),
        o("La vérité est le produit des lois de la nature", "Ce n'est pas sa position."),
        o("Toute métaphore est fausse", "Il les tient pour des outils."),
      ],
    },
    {
      id: "e27", niveau: 5, notions: ["hypo"], type: "qcm",
      question: "Comment la *République* (VI) distingue-t-elle la démarche des mathématiciens de celle du dialecticien ?",
      options: [
        o("Les premiers tiennent leurs hypothèses pour des principes ; le second les prend pour des hypothèses et remonte vers l'an-hypothétique", "L'an-hypothétique est un principe qui n'est plus hypothèse (510b-511b).", true),
        o("Les premiers remontent aux principes, le second reste aux hypothèses", "C'est l'inverse."),
        o("Les deux tirent leurs principes de l'expérience sensible", "Ni l'un ni l'autre ne tire ses principes de la sensation : le mathématicien part d'hypothèses, le dialecticien remonte au-delà."),
        o("Les deux refusent toute hypothèse", "Les deux en usent."),
      ],
    },
    {
      id: "e28", niveau: 5, notions: ["hypo"], type: "vraifaux",
      affirmation: "Selon Schmid, la philosophie peut faire une place pleine à l'hypothèse quand on cesse de la mêler à l'an-hypothétique, et l'hypothèse devient alors la certitude même.",
      juste: true,
      pourquoi: "Elle s'écarte ainsi de Platon : les principes philosophiques déchus de leur principialité font voir des aspects du réel niés ou cachés.",
    },
    {
      id: "e29", niveau: 5, notions: ["hypo"], type: "nombre",
      question: "Combien de « régions » d'application le cours cite-t-il en exemple (épistémologie, éthique, esthétique, technologie, politologie, rhétorique) ?",
      reponse: 6,
      pourquoi: "Six : épistémologie, éthique, esthétique, technologie, politologie, rhétorique.",
    },
    {
      id: "e30", niveau: 5, notions: ["hypo"], type: "qcm",
      question: "Quelle objection sérieuse peut-on faire à l'hypothèse générale du primat de la multiplicité ?",
      options: [
        o("Elle semble faire de la multiplicité un principe unique, donc une unité cachée", "Schmid répond qu'elle ne défend pas une philosophie contre les autres.", true),
        o("Elle suppose que la logique est fausse", "Rien de tel n'est dit."),
        o("Elle interdit toute comparaison", "Elle les rend au contraire problématiques mais possibles."),
        o("Elle réfute Kant", "Elle ne vise pas Kant."),
      ],
    },
    {
      id: "e31", niveau: 5, notions: ["doublet", "multi"], type: "vraifaux",
      affirmation: "Pour Schmid, le transcendantal d'une philosophie ne se détermine que sous une forme empirique, si bien qu'il peut toujours apparaître comme empirique du point de vue d'une autre philosophie.",
      juste: true,
      pourquoi: "C'est son argument de la mobilité de la frontière, présenté comme thèse spéculative et discutable (un kantien contesterait la première prémisse).",
    },
    {
      id: "e32", niveau: 5, notions: ["kant", "exemple"], type: "qcm",
      question: "Dans l'exemple kantien du triangle, que fait le géomètre que le philosophe ne peut pas faire ?",
      options: [
        o("Construire le concept dans l'intuition et lire dans la figure la somme des angles", "C'est l'usage intuitif de la raison (A 716 / B 744).", true),
        o("Mesurer l'angle avec un instrument", "Ce serait un usage empirique, non constructif a priori."),
        o("Donner un exemple de triangle", "Le philosophe aussi peut donner un exemple : la différence est ailleurs, dans la construction."),
        o("Définir le triangle", "Le philosophe peut définir : il ne peut pas en tirer la somme des angles par analyse."),
      ],
    },
  ],
};
