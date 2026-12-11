import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const introductionHistoire: Chapitre = {
  id: "introduction-histoire",
  titre: "Introduction à la métaphysique et son histoire",
  resume:
    "La métaphysique comme science de l'être : définition, méthode, vocabulaire, catégories et prédicables ; puis ses grands moments, de Parménide et Héraclite à Derrida, par Aristote, le néoplatonisme, la falsafa et le kalām, le Moyen Âge latin, les modernes et la critique de la discipline.",
  notions: [
    { id: "definition", nom: "Définition de la métaphysique : être en tant qu'être, philosophie première, ontologie" },
    { id: "methode", nom: "Méthode, critères d'admission des entités, métaphysique descriptive et révisionnaire" },
    { id: "vocabulaire", nom: "Vocabulaire : acroamatique, méthexie, métaxie, empyrée, propriétés" },
    { id: "categories", nom: "Catégories d'Aristote et de Kant ; prédicaments et prédicables" },
    { id: "changement", nom: "Le problème du changement : Héraclite, Parménide, contraires et contradictoires" },
    { id: "eleates", nom: "L'argument éléate et ses réponses : Parménide, Zénon, atomistes, Aristote" },
    { id: "aristote", nom: "Aristote : œuvres, être en plusieurs sens, quatre causes, acte et puissance, premier moteur" },
    { id: "neoplatonisme", nom: "Plotin, Proclus, Damascius : l'Un, les hypostases, la procession, les hénades" },
    { id: "negative", nom: "Théologie négative et triple voie ; tanzīh et attributs" },
    { id: "falsafa", nom: "Falsafa et kalām : Avicenne, Ghazālī, Averroès, Rāzī, al-Ījī" },
    { id: "scolastique", nom: "Thomas d'Aquin, Ockham, la querelle des universaux" },
    { id: "anselme", nom: "L'argument d'Anselme, ses objections et ses reprises" },
    { id: "descartes-spinoza", nom: "Descartes et Spinoza : dualisme, monisme, immanence, parallélisme" },
    { id: "leibniz", nom: "Leibniz : raison suffisante, meilleur des mondes, monades, force" },
    { id: "critique", nom: "La critique de la métaphysique : Hume, Kant, le Cercle de Vienne, la renaissance analytique" },
    { id: "hegel", nom: "Hegel : contradiction, dialectique, savoir absolu" },
    { id: "deleuze-derrida", nom: "Deleuze et Derrida : différence, pli, présence, différance" },
  ],
  sections: [
    {
      id: "definition",
      titre: "Qu'est-ce que la métaphysique ?",
      blocs: [
        {
          b: "p",
          t: "Une table, un nombre, une pensée, Dieu : ces choses n'ont rien de commun, sinon qu'elles *sont*. Les sciences découpent le réel en régions (les corps, les vivants, les sociétés) et étudient chacune la sienne. La métaphysique pose une question qu'aucune région ne peut poser pour elle-même : qu'est-ce que *être*, qu'est-ce qui existe en général, et quels principes rendent raison de tout ce qui existe ? Ce chapitre ouvre le domaine « Métaphysique » : il présente la discipline, sa méthode et son vocabulaire, puis suit ses grands moments.",
        },
        {
          b: "def",
          titre: "métaphysique",
          t: [
            "La **métaphysique** est la discipline qui étudie ce qu'est la réalité en tant que telle : ce qui existe, ce que c'est qu'exister, quelles sortes de choses il y a, quelles sont leurs structures les plus générales (substance, propriété, relation, temps, cause, nécessité) et quels sont les premiers principes dont tout dépend.",
            "Elle n'enquête pas sur un type particulier d'objets : elle interroge les notions que toutes les autres disciplines emploient sans les examiner.",
          ],
        },
        { b: "h", t: "Un mot, deux noms, un programme" },
        {
          b: "histoire",
          titre: "D'où vient le mot",
          t: [
            "Aristote n'emploie pas le mot « métaphysique ». Il parle de **philosophie première** (*prōtē philosophia*), de **sagesse** (*sophia*), de science « recherchée », et, quand il considère l'étude du divin, de science **théologique** (*Métaphysique* E, 1). Le titre grec *ta meta ta physika*, « ce qui vient après la physique », a été attaché à ses quatorze livres de ce nom. La tradition en fait l'œuvre d'Andronicos de Rhodes, qui édita le corpus d'Aristote au Iᵉʳ siècle avant notre ère : ces livres venaient après ceux de la *Physique* dans son classement.",
            "L'explication n'est pas démontrée, et le titre a vite pris un second sens : « au-delà de la nature ». Les falāsifa disent *mā baʿd al-ṭabīʿa* (« ce qui est après la nature ») ou *ilāhiyyāt* (« la science du divin »). Le mot **ontologie** est beaucoup plus tardif : il apparaît au début du XVIIᵉ siècle (Lorhard, Goclenius) et se répand avec Christian Wolff (*Philosophia prima sive ontologia*, 1729).",
          ],
        },
        {
          b: "p",
          t: "La définition la plus influente reste celle d'Aristote : dans la *Métaphysique* (Γ, 1), il annonce une science qui étudie **l'être en tant qu'être** (*to on hē on*) et les attributs qui lui appartiennent par soi. Les sciences particulières découpent une part de l'être (le nombre, le mouvement, le vivant) et en étudient les propriétés ; la science première s'occupe de l'être sans autre qualification. Cette formule est le point de départ de toute l'histoire qui suit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métaphysique générale (ontologie)", t: "L'être en tant qu'être : existence, essence, substance, propriété, identité, universaux, parties et touts. C'est l'objet des chapitres suivants du domaine." },
            { titre: "Métaphysique spéciale", t: "Chez Wolff, trois régions : la cosmologie (le monde), la psychologie rationnelle (l'âme), la théologie rationnelle (Dieu). Kant en reprend le plan pour en critiquer les prétentions." },
            { titre: "Théologie naturelle", t: "Ce que la raison seule peut dire de Dieu : son existence, ses attributs. Le kalām et la falsafa, comme la scolastique latine, y consacrent une part de leur métaphysique." },
          ],
        },
        { b: "h", t: "Les grandes questions" },
        {
          b: "cartes",
          items: [
            { titre: "Qu'est-ce qui existe ?", t: "Choses, propriétés, nombres, événements, esprits, Dieu : la liste de ce qu'on admet est l'enjeu des débats d'ontologie. Voir le chapitre « L'être, l'existence et l'essence »." },
            { titre: "Qu'est-ce qu'une chose ?", t: "Substance, accident, matière, forme : ce qui fait qu'une chose est une chose et non un tas. Voir « Substance, accident, matière et forme »." },
            { titre: "Qu'est-ce qui reste, qu'est-ce qui change ?", t: "Identité à travers le temps, individuation, universaux, parties et touts. Voir « Identité, individuation, universaux, parties et touts »." },
            { titre: "Pourquoi y a-t-il quelque chose ?", t: "Nécessaire et possible, cause, régression, Être nécessaire. Voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Quelle est la nature du temps, de l'espace, du monde ?", t: "Ces questions touchent la métaphysique et la physique. Elles sont traitées dans le domaine « Philosophie de la nature »." },
          ],
        },
        { b: "h", t: "Ce que la science apporte à la métaphysique, et inversement" },
        {
          b: "p",
          t: "Une idée métaphysique précède souvent une théorie scientifique. L'atomisme de Leucippe, de Démocrite et d'Épicure, qui explique tout par des corpuscules et du vide, est resté une thèse purement spéculative pendant vingt siècles, avant que la chimie de Dalton (1808) ne lui donne un contenu mesurable. L'idée d'une loi de la nature, celle d'un espace et d'un temps comme cadres du réel, ont la même histoire : elles ont d'abord été pensées par des philosophes.",
        },
        {
          b: "piege",
          titre: "Précurseur n'est pas fondement",
          t: "Qu'une idée métaphysique ait préparé une découverte ne prouve pas qu'elle était vraie, et ne fait pas de la métaphysique une science de plus. L'atomisme antique n'avait aucun argument expérimental ; la physique atomique moderne ne dépend d'aucun de ses arguments. L'inverse est vrai aussi : une théorie scientifique réussie ne tranche pas à elle seule les questions d'interprétation (que *sont* les particules, l'espace, le temps ?).",
        },
        {
          b: "rem",
          titre: "Quoi, comment, pourquoi",
          t: [
            "On résume parfois la division du travail ainsi : les sciences répondent au *quoi* et au *comment* ; le *pourquoi* ultime relève de la métaphysique et de la théologie. Rapprochée des quatre causes d'Aristote (voir plus bas), la formule revient à dire que les sciences cherchent surtout des causes matérielles, formelles et efficientes, et que la cause finale (ce en vue de quoi) déborde leur méthode.",
            "Pour la théologie islamique, ce « pourquoi » est une question de sens et de responsabilité : l'être humain est établi comme *khalīfa* sur la terre (Coran 2:30) et soumis au *taklīf*, l'obligation. Il y répond en agissant, non en cocréant : la création appartient à Dieu seul. Ce schéma est une simplification commode, non une doctrine : la frontière entre le « comment » et le « pourquoi » est elle-même discutée.",
          ],
        },
        {
          b: "p",
          t: "Cette discipline a toujours eu ses adversaires. Hume voulait jeter au feu les livres de métaphysique qui ne contiennent ni raisonnement abstrait sur la quantité ni raisonnement expérimental ; Kant lui a opposé des antinomies de la raison ; le Cercle de Vienne l'a jugée dénuée de sens. Ces critiques sont étudiées en fin de chapitre : elles font partie de l'histoire de la métaphysique, non de son dehors.",
        },
        {
          b: "retenir",
          t: [
            "La métaphysique étudie l'être en général et ses premiers principes ; Aristote la nomme philosophie première, science de l'être en tant qu'être, et aussi théologie.",
            "Le titre « Métaphysique » vient du classement des livres d'Aristote après la *Physique* (tradition d'Andronicos de Rhodes) ; « ontologie » date du début du XVIIᵉ siècle.",
            "On distingue la métaphysique générale (ontologie) et la métaphysique spéciale (monde, âme, Dieu).",
            "Précurseur d'une science n'est pas fondement d'une science : l'atomisme antique a préparé la chimie, il ne l'a pas démontrée.",
          ],
        },
      ],
    },
    {
      id: "methode",
      titre: "Méthode et vocabulaire",
      blocs: [
        { b: "h", t: "Comment procède-t-on ?" },
        {
          b: "p",
          t: "La métaphysique n'a pas de laboratoire. Elle travaille avec les outils de toute philosophie, appliqués aux notions les plus générales. Chaque outil a son usage et son danger.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'analyse des concepts", t: "Distinguer les sens d'un mot (être, exister, essence), chercher une définition par genre et différence (voir « La définition » dans la logique arabe classique). Danger : prendre une distinction de mots pour une distinction de choses." },
            { titre: "L'argument", t: "Déduire une thèse de prémisses plus sûres, ou réfuter une thèse en y trouvant une contradiction (réduction à l'absurde). Danger : une prémisse qui paraît évidente n'est pas pour autant vraie." },
            { titre: "L'expérience de pensée", t: "Imaginer un cas (le fleuve, le bateau de Thésée, le néant) pour tester une notion. Danger : l'intuition varie d'une personne et d'une culture à l'autre." },
            { titre: "L'inférence à la meilleure explication", t: "Choisir la thèse qui rend le mieux compte d'un ensemble de faits (le changement, la causalité, la nécessité). Danger : le critère de « meilleur » est lui-même discuté." },
            { titre: "La parcimonie", t: "Ne pas admettre plus d'entités qu'il n'en faut (rasoir d'Ockham). Danger : décider de ce qui est « nécessaire » dépend de la théorie qu'on veut sauver." },
          ],
        },
        {
          b: "def",
          titre: "métaphysique descriptive et métaphysique révisionnaire",
          t: [
            "Dans *Individuals* (1959 ; *Les Individus*, trad. Shalom et Drong, Seuil, 1973), P. F. Strawson oppose deux ambitions. La **métaphysique descriptive** se contente de décrire la structure de notre manière de penser le monde (des objets particuliers dans l'espace et le temps, des personnes) sans prétendre la corriger. La **métaphysique révisionnaire** cherche à la remplacer par une meilleure.",
            "Strawson range Aristote et Kant plutôt du côté descriptif, Descartes, Leibniz et Berkeley du côté révisionnaire. La répartition est celle de Strawson ; elle est contestée, mais l'opposition éclaire bien deux manières de faire de la métaphysique.",
          ],
        },
        {
          b: "rem",
          titre: "Une autre typologie, plus grossière",
          t: "On rencontre aussi une typologie par l'accent : certaines philosophies insistent sur la distinction des contraires et sur leur mise à plat la plus objective possible, d'autres sur leur synthèse et l'intuition, d'autres sur l'altérité. Un tel classement est trop général pour être pris isolément ; la distinction de Strawson est plus précise parce qu'elle porte sur ce que la théorie *fait* de notre schème conceptuel.",
        },
        { b: "h", t: "Que peut-on admettre dans une ontologie ?" },
        {
          b: "p",
          t: "Toute théorie admet des entités et en exclut d'autres. Quels critères permettent d'admettre ou d'exclure ? Quine (« On What There Is », 1948) propose un critère de langage : une théorie s'engage à l'existence de ce que ses variables liées doivent parcourir pour que ses énoncés soient vrais. Sa formule : être, c'est être la valeur d'une variable, ce que la notation $∃x$ met en évidence. Un empiriste exige en plus une expérience possible ; un rationaliste comme Leibniz n'admet que ce qui a une raison suffisante et exclut le brut et l'inexplicable.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère de Quine", t: "On est engagé à l'existence de ce que la meilleure théorie dit exister. Si tu acceptes une théorie qui quantifie sur des nombres, tu admets des nombres." },
            { titre: "Critère empiriste", t: "N'admettre que ce qui peut être connu par l'expérience. Il écarte l'âme immatérielle, les substances et l'Absolu, ce qui explique l'hostilité de Hume à la métaphysique classique." },
            { titre: "Critère rationaliste", t: "N'admettre que ce qui est intelligible : tout ce qui existe a une raison (principe de raison suffisante). Le hasard brut est exclu." },
            { titre: "Critère de parcimonie", t: "À théories égales, préférer celle qui admet le moins d'entités. Il départage ; il ne démontre pas." },
          ],
        },
        { b: "h", t: "Deux manières de répondre à « qu'est-ce que X ? »" },
        {
          b: "p",
          t: "Une distinction de méthode revient dans tout le chapitre. On peut définir un objet par ses **attributs essentiels** (ce sans quoi il ne serait pas ce qu'il est : l'homme est un animal raisonnable), ou le saisir par son **contexte** : sa genèse, son usage, les raisons pour lesquelles on en parle (une enquête généalogique ou pragmatique, à la manière de Nietzsche, de Foucault ou du second Wittgenstein). La première voie est celle de la définition aristotélicienne et du *ḥadd* du manṭiq ; la seconde ne cherche pas l'essence, mais le fonctionnement et l'histoire. Les deux ne s'excluent pas, mais une enquête qui se demande pourquoi une notion existe et à quoi elle sert ne dit pas encore ce qu'elle est.",
        },
        {
          b: "ex",
          titre: "Qu'est-ce que l'argent ?",
          t: "Approche par l'essence : l'argent est un moyen d'échange, une unité de compte et une réserve de valeur ; on cherche ce qui le distingue d'un simple objet. Approche par le contexte : l'argent est né, selon les époques, de dettes, de tributs ou de troc ; on étudie comment il circule et ce qu'on en fait. La première question est « qu'est-ce que c'est ? », la seconde « comment, et pourquoi, en est-on venu à l'employer ? ».",
        },
        { b: "h", t: "Propriétés : une carte des positions" },
        {
          b: "p",
          t: "Pour illustrer comment les positions métaphysiques se croisent, prenons la nature des propriétés. Deux questions indépendantes se posent. La propriété d'une chose est-elle **intrinsèque** (elle l'a par elle-même, comme sa forme) ou **relationnelle** (elle tient à la place qu'elle occupe dans un ensemble de relations, comme être le plus grand de la pièce) ? Est-elle **catégorique** (purement qualitative : sa nature ne dit rien de ce qu'elle produit) ou **causale** (par nature, elle produit certains effets : la fragilité, la charge) ? Les deux axes donnent quatre combinaisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Intrinsèque et catégorique", t: "Les propriétés sont des qualités locales, sans lien de nature avec ce qu'elles produisent. C'est le cadre où David Lewis défend la « survenance humienne » : le monde est une mosaïque de faits locaux particuliers, et les lois en découlent." },
            { titre: "Intrinsèque et causale", t: "Une propriété a par elle-même un pouvoir d'agir. Le pouvoir serait le trait essentiel de la propriété, non un ajout extérieur." },
            { titre: "Relationnelle et catégorique", t: "Ce que nous connaissons d'une chose est sa place dans une structure ; sa nature qualitative propre peut nous échapper." },
            { titre: "Relationnelle et causale", t: "Les propriétés sont des nœuds de relations causales ; l'holisme est plus fort : on ne peut pas isoler une propriété du réseau qui la définit." },
          ],
        },
        {
          b: "p",
          t: "On y ajoute une autre opposition : la propriété est-elle un **universel** (le même rouge présent en plusieurs choses) ou un **mode**, un cas particulier propre à une chose, appelé aussi trope ? Le cadre de quatre cases est présenté par la source à partir de Lewis ; il sert ici d'illustration des croisements possibles, non de classification admise de tous. Les défenseurs d'une conception causale des propriétés (Shoemaker, Bird) discutent la question de savoir si leurs pouvoirs sont intrinsèques ou relationnels. Pour les universaux, voir « Identité, individuation, universaux, parties et touts ».",
        },
        { b: "h", t: "Quelques mots de l'ancienne métaphysique" },
        {
          b: "cartes",
          items: [
            { titre: "Méthexie (*methexis*)", t: "La participation : une chose sensible est belle ou juste en participant à la Forme de la beauté ou du juste (Platon, *Phédon* 100c-d ; *Parménide* 130e-133a). Aristote critique cette notion (*Métaphysique* A, 9), et l'argument du « troisième homme » (*Parménide* 132a-b) en montre une difficulté. Proclus la précise : le participé, l'imparticipé (la source qui ne se mêle à rien) et le participant. La formule de la source consultée sur une « participation des hénades entre elles » est douteuse : les hénades sont participées par les êtres." },
            { titre: "Métaxie (*metaxy*)", t: "L'« entre-deux ». Dans le *Banquet* (202a-203a), Éros est un démon intermédiaire entre mortel et immortel, entre sagesse et ignorance ; le philosophe, ni sage ni ignorant, lui ressemble. Voegelin (*Order and History*) en fait le mot clé de l'expérience humaine. Les néoplatoniciens en tirent une hiérarchie d'êtres intermédiaires." },
            { titre: "Empyrée", t: "Du grec *empyrion*, « fait de feu » : la région la plus haute du ciel, d'un feu pur, dans la cosmologie ancienne (stoïciens) puis médiévale (Dante en fait le séjour des bienheureux). Les termes *catachorèse* et *anachorèse* qu'on rencontre dans certains vocabulaires sont propres à leur auteur ; l'anachorète est d'abord un moine retiré du monde." },
            { titre: "Ouranos, le ciel", t: "Dans la *Théogonie* d'Hésiode (vers 126-132), Ouranos est le Ciel, fils et époux de Gaïa, père des Titans. Platon (*Cratyle* 396b-c) en tire l'étymologie « regarder vers le haut », peu sûre. « Le ciel des cieux » est une expression biblique (1 Rois 8:27 ; Psaume 148:4). Dans le Coran, sept cieux (67:3), et la lumière des cieux et de la terre (24:35). Une lecture qui fait d'Ouranos un des « principes premiers de la déité inengendrée » n'a pas de source." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Outils : analyse des concepts, argument, expérience de pensée, meilleure explication, parcimonie ; chacun a son danger.",
            "Strawson : métaphysique descriptive (décrire notre schème conceptuel) contre révisionnaire (le remplacer).",
            "Critères d'admission d'une entité : engagement ontologique de Quine, expérience, raison suffisante, parcimonie.",
            "Définir par l'essence ou comprendre par le contexte : deux questions différentes.",
            "Propriétés : intrinsèques ou relationnelles, catégoriques ou causales, universelles ou modes.",
          ],
        },
      ],
    },
    {
      id: "categories",
      titre: "Catégories et prédicables",
      blocs: [
        {
          b: "p",
          t: "Une **catégorie** est un genre suprême : une classe si générale qu'aucune autre ne la contient. Dresser la liste des catégories, c'est dire de quelles sortes de choses ou de quelles manières d'être le monde est fait. Deux listes dominent l'histoire.",
        },
        {
          b: "def",
          titre: "catégorie (prédicament)",
          t: "Le mot grec *katēgoria* signifie « attribution » ; les Latins le rendent par *praedicamentum*, d'où **prédicament**. Chez Aristote, les prédicaments sont les dix genres les plus généraux de ce qui se dit, c'est-à-dire de ce que signifient les termes pris isolément (*Catégories*, 4).",
        },
        {
          b: "p",
          t: "Les dix prédicaments sont : la substance (*ousia*), la quantité, la qualité, la relation, le lieu, le temps, la position, l'avoir (l'état), l'action et la passion. Chacun est illustré, avec ses équivalents arabes (*maqūlāt*), dans « Les dix catégories » du chapitre « Les cinq universaux » (logique du manṭiq), qu'on ne recopie pas ici.",
        },
        {
          b: "p",
          t: "Aristote ne justifie pas la liste par un principe : il l'obtient en demandant à quelle question répond un terme (qu'est-ce que c'est ? combien ? de quelle sorte ? où ? quand ?). Les commentateurs antiques et arabes se sont demandé si les catégories classent des mots, des concepts ou des choses ; Porphyre et la tradition du manṭiq y voient des termes qui signifient des choses, ce qui en fait un pont entre la logique et la métaphysique. Avicenne, dans la partie de la *Guérison* (*Shifāʾ*) consacrée à la métaphysique, traite la substance et les accidents au deuxième traité.",
        },
        {
          b: "def",
          titre: "les douze catégories de Kant",
          t: [
            "Kant (*Critique de la raison pure*, 1781) reproche à Aristote d'avoir ramassé ses catégories sans principe, comme une rhapsodie. Il tire les siennes de la table des jugements. Ce ne sont pas des genres de choses mais des **concepts purs de l'entendement**, par lesquels nous pensons tout objet de l'expérience. Il y en a douze, en quatre titres de trois.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Quantité", t: "Unité, pluralité, totalité." },
            { titre: "Qualité", t: "Réalité, négation, limitation." },
            { titre: "Relation", t: "Inhérence et subsistance (substance et accident) ; causalité et dépendance (cause et effet) ; communauté (action réciproque)." },
            { titre: "Modalité", t: "Possibilité-impossibilité ; existence-inexistence ; nécessité-contingence." },
          ],
        },
        {
          b: "rem",
          titre: "Catégories d'Aristote et de Kant",
          t: "Les deux listes se recouvrent en partie (substance, quantité, relation, qualité), mais elles ne répondent pas à la même question. Pour Aristote, les catégories sont des manières d'être ; pour Kant, des formes de la pensée, qui structurent l'expérience mais ne disent rien des choses en soi. La modalité kantienne (possible, existant, nécessaire) deviendra, dans le domaine, l'objet du chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        { b: "h", t: "Prédicaments et prédicables" },
        {
          b: "def",
          titre: "prédicables",
          t: [
            "Les **prédicables** sont les manières dont un prédicat peut se rapporter à son sujet : genre, espèce, différence, propre, accident (Porphyre, *Isagogè*). Les prédicaments classent *ce qui* est dit ; les prédicables classent *comment* il est dit. « Homme » est dans la catégorie de la substance ; « animal » en est le genre et « raisonnable » la différence.",
            "Leur développement logique (l'échelle des genres, de l'espèce infime au genre suprême, et les cinq universaux) est dans « Les cinq universaux » ; l'Organon est présenté dans « L'Organon, la dialectique et les sophismes » (syllogistique).",
          ],
        },
        {
          b: "piege",
          titre: "Port-Royal n'a pas trois catégories",
          t: "Certains vocabulaires attribuent à Port-Royal trois catégories irréductibles (volence, *mens*, *materia*). Elles n'apparaissent pas dans la *Logique* d'Arnauld et Nicole (1662), qui traite des idées, des jugements, des raisonnements et de la méthode. Ces termes sont ceux de l'auteur du vocabulaire, non ceux de Port-Royal. Ne les attribue pas aux « Messieurs ».",
        },
        {
          b: "piege",
          titre: "Prédicant n'est pas prédicable",
          t: "Un *prédicant* est un pasteur protestant, de *prédication* : l'homonymie avec « prédicable » n'a aucun lien.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : dix catégories (substance, quantité, qualité, relation, lieu, temps, position, avoir, action, passion) ; prédicament = catégorie (latin *praedicamentum*).",
            "Porphyre : cinq prédicables (genre, espèce, différence, propre, accident) ; les catégories classent *ce qui* est dit, les prédicables *comment* c'est dit.",
            "Kant : douze catégories en quatre titres, concepts purs de l'entendement et non genres de choses.",
            "Genre suprême, genre subalterne, espèce infime : l'échelle de Porphyre.",
          ],
        },
      ],
    },
    {
      id: "presocratiques",
      titre: "Parménide et Héraclite",
      blocs: [
        {
          b: "p",
          t: "Avant que le mot existe, le problème est posé : comment concilier ce qui demeure et ce qui change ? Si tout demeure, le monde que nous voyons, plein de naissances et de morts, est une illusion ; si tout change, il n'y a rien à connaître, puisque connaître suppose un objet stable. Les premiers penseurs grecs ont tenté les deux issues.",
        },
        {
          b: "histoire",
          titre: "Les premiers principes",
          t: [
            "Les penseurs de Milet cherchent un élément premier d'où tout vient et par transformation duquel tout change : l'eau pour Thalès (v. 625-547 av. J.-C.), l'illimité (*apeiron*) pour Anaximandre, l'air pour Anaximène, qui explique les choses par raréfaction et condensation. Pythagore (v. 570-495) lie le monde aux nombres et enseigne la transmigration des âmes.",
            "Héraclite d'Éphèse (v. 540-480) n'est pas milésien et choisit le feu, mais ce qui compte est sa thèse : le réel est devenir. Une source que l'on rencontre confond Anaximène et Héraclite en attribuant le feu au premier : l'air est le principe d'Anaximène, le feu celui d'Héraclite.",
          ],
        },
        { b: "h", t: "Héraclite : l'impermanence et l'unité des contraires" },
        {
          b: "p",
          t: "Héraclite est le penseur du devenir. Ses fragments disent que les choses passent, que l'opposé naît de l'opposé, que la guerre est « père de tout » (fragment B53) et que le chemin qui monte et celui qui descend sont un seul et même chemin (B60). Le fragment le plus connu parle du fleuve : on ne se baigne pas deux fois dans le même fleuve (B91, voir aussi B12 et B49a).",
        },
        {
          b: "def",
          titre: "héraclitéisme",
          t: "L'**héraclitéisme** est la thèse de l'impermanence universelle : tout varie sans cesse, et rien ne demeure identique à soi. Platon (*Cratyle*, 402a) prête à Héraclite la formule que tout passe et que rien ne demeure ; il en tire, avec le *Théétète*, que le monde sensible n'est pas objet de science, puisqu'on ne peut connaître que ce qui demeure.",
        },
        {
          b: "piege",
          titre: "« Tout s'écoule » : une citation douteuse",
          t: "La formule « *panta rhei* » n'est pas un fragment authentique : elle résume, plus qu'elle ne cite, la thèse qu'on lui prête, et c'est Platon qui la répand. Les éditeurs divergent sur l'authenticité de plusieurs fragments du fleuve : Diels et Marcovich rejettent certaines formulations que Pradeau admet. Cite donc avec prudence, en indiquant que la tradition les transmet par des tiers.",
        },
        {
          b: "ex",
          titre: "Le fleuve et le bateau de Thésée",
          t: [
            "*Le fleuve.* Il change à chaque instant (l'eau qui le compose n'est jamais la même), et pourtant on dit que c'est « le même fleuve ». Changement et identité semblent aller ensemble. La question est celle de l'**identité à travers le changement** : qu'est-ce qui reste, quand tout varie ?",
            "*Le bateau de Thésée* (Plutarque, *Vie de Thésée*, 22-23). On remplace une à une toutes les planches du navire ; on se demande si c'est encore le même bateau. Cette expérience de pensée n'est pas d'Héraclite, mais elle est le même problème que le fleuve. Voir « Identité, individuation, universaux, parties et touts ».",
          ],
        },
        { b: "h", t: "Parménide : l'être et la pensée" },
        {
          b: "p",
          t: "Parménide d'Élée (né entre 540 et 515 av. J.-C. selon les sources antiques ; la date est approximative) a écrit un poème en hexamètres, *Sur la nature*, dont il reste des fragments. Après un prologue où un char conduit le poète à travers les portes des chemins de la Nuit et du Jour jusqu'à une déesse, celle-ci expose deux voies : la **voie de la vérité** (l'être est, le non-être n'est pas) et la **voie de l'opinion**, celle des mortels qui mêlent l'être et le non-être.",
        },
        {
          b: "def",
          titre: "les attributs de l'être (fragment B8)",
          t: "La déesse dit de l'être qu'il est inengendré (il ne naît pas), impérissable, d'un seul tenant, immobile et achevé. Si l'être naissait, il viendrait du non-être, qui n'est rien ; il ne peut donc pas commencer. Pour la même raison, il ne peut pas finir.",
        },
        {
          b: "argument",
          premisses: ["p → q", "r → ¬q", "s → r"],
          conclusion: "s → ¬q",
          l: "prop",
          legende: "Forme du raisonnement de Parménide sur la naissance : $p$, on ne peut penser que ce qui est ; $q$, le non-être est impensable (le contraire) ; $s$, une chose naît. L'enchaînement est ici simplifié à une chaîne d'implications : la conséquence se lit pas à pas.",
        },
        {
          b: "histoire",
          titre: "L'argument éléate, en trois temps",
          t: [
            "Voici une reconstruction de l'argument, qu'on attribue à Parménide et à son disciple Zénon d'Élée (v. 490-430). Les Éléates en tirent que le mouvement n'existe pas.",
            "(1) On ne peut penser que ce qui est : le non-être est impensable, donc il n'est pas. (2) Rien ne peut naître : une chose qui commencerait serait venue du non-être, qui n'est rien. L'être est donc sans commencement ni fin. (3) Le vide, qui serait « rien », n'existe pas ; tout lieu est plein ; deux corps ne peuvent occuper la même place ; donc aucun corps ne peut se déplacer. Conclusion : l'être est éternel et immobile.",
            "Zénon défend Parménide en montrant que la thèse adverse (la pluralité, le mouvement) mène à des absurdités : Achille et la tortue, la dichotomie, la flèche (rapportés par Aristote, *Physique* VI, 9). Le mobile, dit un des arguments, ne se meut ni dans le lieu où il est ni dans celui où il n'est pas.",
          ],
        },
        {
          b: "h",
          t: "Les réponses à l'argument",
        },
        {
          b: "cartes",
          items: [
            { titre: "Empédocle et Anaxagore", t: "Le mouvement n'exige pas de vide : les corps se déplacent par remplacement circulaire (*antipéristase*), chacun poussant l'autre dans la place laissée libre. Ils nient donc la deuxième moitié de (3)." },
            { titre: "Les atomistes (Leucippe, Démocrite)", t: "Ils admettent le vide : le non-être, disent-ils, « est » autant que l'être. Ce vide rend possible le mouvement des atomes. Ils nient que le vide soit impensable ou inexistant." },
            { titre: "Aristote", t: "L'argument confond deux sens de « ne pas être » : ne pas être *du tout* et ne pas être *encore* quelque chose. Le changement ne vient pas du non-être absolu, mais d'un sujet qui a la puissance de devenir ce qu'il n'est pas encore (voir la section sur Aristote)." },
          ],
        },
        {
          b: "rem",
          titre: "Parménide et la création à partir de rien",
          t: [
            "L'argument éléate est la source antique du principe *ex nihilo nihil fit* : rien ne vient de rien. Pris absolument, il semble exclure la création à partir du néant que professe la théologie islamique (*khalq min ʿadam*, ou création « après n'avoir pas été »).",
            "Pour juger si l'objection porte, on regarde sa portée : Parménide parle de ce qui *naît* du non-être, comme si le non-être était un matériau d'où la chose se tirerait. La théologie de la création n'affirme pas cela : Dieu ne tire pas le monde d'un néant-matière, il le fait être. Le débat se poursuit dans « Création du monde : ḥudūth et qidam » (Philosophie de la nature), qui expose les preuves de l'origine temporelle du monde.",
          ],
        },
        { b: "h", t: "Comment lire Parménide ?" },
        {
          b: "p",
          t: "La tradition (Platon, Aristote) fait de Parménide le fondateur de l'ontologie, le premier à penser l'être en lui-même, et un penseur de l'**identité de l'être et de la pensée** (fragment B3 : « c'est la même chose que penser et être », traduction discutée). On en a tiré un idéalisme parménidien. Une lecture récente, celle de Sachot, y voit au contraire un fondateur de l'épistémologie : le poème met en garde contre la confusion entre concept et réel. Les deux lectures s'appuient sur les mêmes fragments, et le débat n'est pas clos.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture traditionnelle", t: "L'être est un, immobile et identique à la pensée. Tout le reste (devenir, pluralité) est apparence." },
            { titre: "Lecture épistémologique (Sachot)", t: "Le poème distingue deux niveaux : celui des principes permanents (les « contraires » : Jour et Nuit, les formes) et celui des êtres singuliers, qui naissent et passent. Confondre les deux, c'est prendre un concept pour une chose." },
          ],
        },
        {
          b: "p",
          t: "Dans cette lecture, l'image du prologue prend un sens. Le **linteau** et le **seuil** des portes sont fixes : ce sont les contraires permanents, la Nuit et le Jour. Les **battants**, mobiles, figurent les réalités singulières et contingentes. Les **clés**, tenues par la déesse Justice (Dikè), manifestent que la distinction entre fixe et mobile exige une règle que les mortels, « bicéphales », n'ont pas. Le verrou serait l'incapacité de ses contemporains à distinguer le fixe du mobile faute d'outils conceptuels. C'est une interprétation, qu'on ne confond pas avec le texte.",
        },
        {
          b: "def",
          titre: "forme (morphè) chez Parménide, selon Sachot",
          t: [
            "La **forme** (*morphè*) désigne ici la saisie des contraires sans prendre position sur leur nature : une classe de réalités qui partagent un caractère, saisie à un niveau non contingent. On parle de « deux » formes non par leur nombre réel, indéfini, mais pour la contrariété qui les définit. À côté, la **force** (*dunamis*) désigne ce qui agit, comme les lois de la physique.",
            "Ne la confonds ni avec la **forme platonicienne** (*eidos*, modèle séparé) ni avec la **forme aristotélicienne** (principe d'une chose, opposé à la matière : voir « Substance, accident, matière et forme »).",
          ],
        },
        { b: "h", t: "Contraires et contradictoires" },
        {
          b: "p",
          t: "Parménide distingue les **contraires** (Jour et Nuit, qui coexistent dans le monde des mortels par un mélange sans se détruire) de la contradiction : « est » et « n'est pas » s'excluent absolument. Cette différence est classique en logique : « tout S est P » et « aucun S n'est P » sont contraires (elles ne peuvent être vraies ensemble, mais peuvent être fausses ensemble), alors que « tout S est P » et « quelque S n'est pas P » sont contradictoires (l'une est vraie quand l'autre est fausse). Voir « Le carré logique et l'hexagone ».",
        },
        {
          b: "piege",
          titre: "Héraclite et la contradiction",
          t: "Héraclite parle de l'unité des contraires, non d'une contradiction vraie au sens strict. Sa cible et celle de Parménide ne coïncident pas : Parménide s'en prend à ceux qui mêlent l'être et le non-être ; le poème s'attaque à une manière de parler du devenir. Que la dialectique de Hegel ait voulu faire de la contradiction un moteur du réel est une autre histoire (voir plus bas), et que des logiciens modernes aient défendu des contradictions vraies en est une troisième (voir « Le dialethéisme »).",
        },
        { b: "h", t: "Un dilemme sur les formes contraires" },
        {
          b: "p",
          t: "On peut reconstruire, à partir du texte de Parménide, le dilemme suivant. Ou bien les formes contraires (Nuit et Lumière) disparaissent quand elles se succèdent : elles ne sont plus les mêmes en réapparaissant, et elles changent alors comme les êtres singuliers. Ou bien elles sont permanentes : on ne peut plus dire qu'elles disparaissent et réapparaissent. On ne peut donc pas à la fois leur attribuer la permanence et la succession.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → ¬s"],
          conclusion: "r ∨ ¬s",
          l: "prop",
          legende: "Dilemme constructif. $p$ : les formes disparaissent en se succédant ; $q$ : elles sont permanentes ; $r$ : elles sont contingentes comme les singuliers ; $s$ : elles se succèdent (disparaissent et réapparaissent). La forme est valide : une disjonction, deux implications, et une disjonction de leurs conséquents.",
        },
        {
          b: "histoire",
          titre: "Deux camps devant le mouvement",
          t: "Dans l'Antiquité, la question du mouvement engage la manière de penser l'être. Les uns (Parménide, Zénon) veulent prouver l'immobilité de l'être pour garantir son incorruptibilité : si l'être change, il peut se corrompre, et le savoir qu'on en a s'effondre. Les autres (Héraclite, puis Aristote) construisent une idée du mouvement qui préserve ce qu'on veut sauver de l'être tout en admettant le changement. On rattache parfois à ces deux options deux visions de l'ordre civil, stable ou changeant ; c'est une analogie, non une preuve. La partie du débat sur l'espace (le lieu, le vide) est traitée dans « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        {
          b: "retenir",
          t: [
            "Problème de départ : articuler le permanent et le changeant. Héraclite choisit le devenir (feu, fleuve, unité des contraires), Parménide l'être inengendré, immobile, éternel.",
            "L'argument éléate : on ne peut penser le non-être, donc rien ne naît ; le vide n'existe pas, donc rien ne se meut. Réponses : le plein et l'antipéristase, le vide des atomistes, la puissance d'Aristote.",
            "Parménide peut se lire comme père de l'ontologie et de l'idéalisme (lecture traditionnelle) ou comme penseur de la distinction entre concept et réel (Sachot).",
            "Contraires et contradictoires ne se confondent pas ; le dilemme sur les formes contraires est une forme valide (dilemme constructif).",
          ],
        },
      ],
    },
    {
      id: "aristote",
      titre: "Aristote et la tradition péripatéticienne",
      blocs: [
        {
          b: "p",
          t: "Aristote (384-322 av. J.-C.), élève de Platon puis maître du Lycée à Athènes, fonde la métaphysique comme discipline. Ses écrits les plus utiles à cette histoire se rangent en cinq cartes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métaphysique", t: "Quatorze livres : philosophie première, être en tant qu'être, substance, acte et puissance, premier moteur (livre Λ). Recueil composé après sa mort." },
            { titre: "Organon", t: "Les écrits logiques : *Catégories*, *De l'interprétation*, *Premiers* et *Seconds Analytiques*, *Topiques*, *Réfutations sophistiques*. Voir « L'Organon, la dialectique et les sophismes »." },
            { titre: "De l'âme", t: "L'âme comme forme d'un corps naturel qui a la vie en puissance : un hylémorphisme, qui refuse la séparation platonicienne de l'âme et du corps (voir « Âme, corps et dualisme » en philosophie de l'esprit)." },
            { titre: "Traité du ciel (*De caelo*)", t: "Cosmologie : le monde est un ensemble fini, sphérique, dont les corps célestes sont d'une matière incorruptible ; discussion de l'éternité du monde." },
            { titre: "De la génération et de la corruption", t: "Le changement substantiel (naissance et mort d'une substance) distingué de l'altération (changement de qualité)." },
          ],
        },
        { b: "h", t: "L'être se dit en plusieurs sens" },
        {
          b: "p",
          t: "Aristote ne répond pas à la question « qu'est-ce que l'être ? » par une définition unique. Il observe que l'être se dit en plusieurs sens (*Métaphysique* Γ, 2) : substance, quantité, qualité, et ainsi de suite, selon les catégories. Ces sens ne sont ni identiques (ce serait une espèce unique) ni sans rapport (ce serait un simple hasard de langage) : ils se rapportent tous à un sens premier, la **substance**, comme « sain » se dit d'un régime, d'un teint, d'un médecin par rapport à la santé. C'est l'**homonymie focale** (*pros hen*). L'être en tant qu'être est donc d'abord l'être de la substance ; les autres catégories n'existent que comme manières d'être d'une substance (voir « Substance, accident, matière et forme »).",
        },
        { b: "h", t: "Quatre causes, acte et puissance" },
        {
          b: "p",
          t: "Pour répondre à « pourquoi cette chose est-elle ? », Aristote distingue quatre sortes de causes (*Physique* II, 3 ; *Métaphysique* A, 3).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cause matérielle", t: "Ce dont la chose est faite : le bronze d'une statue." },
            { titre: "Cause formelle", t: "Ce que la chose est, sa forme : la figure de la statue." },
            { titre: "Cause efficiente", t: "Ce qui produit le changement : le sculpteur." },
            { titre: "Cause finale", t: "Ce en vue de quoi la chose est faite : l'hommage rendu, la beauté." },
          ],
        },
        {
          b: "p",
          t: "Pour penser le changement sans cesser d'avoir un être stable, Aristote distingue ce qu'une chose est *en acte* et ce qu'elle est *en puissance* : l'enfant est un adulte en puissance ; le bronze est une statue en puissance. Le changement est le passage de la puissance à l'acte. C'est sa réponse à Parménide : ce qui naît ne vient pas du non-être pur, mais de ce qui peut devenir et qui n'est pas encore (*Physique* I, 7-8). Voir « Substance, accident, matière et forme » pour le détail de l'acte, de la puissance et de l'entéléchie.",
        },
        { b: "h", t: "Le premier moteur" },
        {
          b: "p",
          t: "Dans le livre Λ de la *Métaphysique*, Aristote soutient qu'il doit exister un premier moteur lui-même immobile, acte pur, qui meut le ciel « comme l'aimé meut l'amant » : par attrait, comme cause finale, et non par un choc. Sa vie est la pensée qui se pense elle-même. Ce Dieu d'Aristote n'est ni créateur ni providence au sens des religions du Livre : il n'a pas fait le monde, qu'Aristote croit éternel, et il ne le connaît pas comme tel. Les falāsifa, puis la scolastique, auront à concilier ce premier moteur avec le Dieu de la révélation.",
        },
        { b: "h", t: "Critique de Platon" },
        {
          b: "p",
          t: "Aristote refuse que les Formes existent séparées des choses (*Métaphysique* A, 9 ; M, 4-5). Il leur reproche de doubler le monde sans l'expliquer : les Formes ne causent ni le changement ni la naissance, et la participation (méthexie) n'est qu'une métaphore. L'argument du « troisième homme » : si l'homme particulier est homme par participation à la Forme de l'homme, il faut une troisième réalité, commune à lui et à la Forme, et ainsi de suite. Pour Aristote, l'universel n'existe que dans les choses singulières, et les substances premières sont les individus.",
        },
        {
          b: "histoire",
          titre: "Acroamatiques et exotériques : l'anecdote du matin et du soir",
          t: [
            "La tradition (Aulu-Gelle, *Nuits attiques*, XX, 5) distingue deux sortes d'écrits ou d'enseignements d'Aristote : les **acroamatiques**, destinés aux auditeurs de l'école et d'un contenu plus technique, et les **exotériques**, accessibles à un public plus large (rhétorique, dialectique, sujets publics). Selon l'anecdote, Aristote réservait le matin aux disciples avancés et le soir au public. L'anecdote est tardive, et il ne faut pas la prendre pour une règle de la tradition.",
            "Le terme a eu une seconde vie. Certains vocabulaires en font une partition des domaines du réel : le « tangible », prouvé par les sens, et l'« acroamatique », prouvé par la raison pure (catégories, entendement). Cette extension est propre à ces vocabulaires.",
          ],
        },
        { b: "h", t: "Après Aristote" },
        {
          b: "p",
          t: "Théophraste d'Érèse (v. 371-287), successeur d'Aristote à la tête du Lycée, est l'auteur d'une courte *Métaphysique* qui discute des difficultés de la philosophie première, et de la règle du *peiorem* (la conclusion suit la moins bonne prémisse) en logique modale : voir « La syllogistique modale ». Alexandre d'Aphrodise (vers 200) et Thémistius (IVᵉ siècle) commentent l'œuvre ; en Orient, elle est traduite en syriaque puis en arabe. C'est par ces traductions que la métaphysique d'Aristote devient, à Bagdad, le point de départ de la falsafa.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : philosophie première, science de l'être en tant qu'être ; l'être se dit en plusieurs sens, tous rapportés à la substance (homonymie focale).",
            "Quatre causes : matérielle, formelle, efficiente, finale. Acte et puissance rendent compte du changement, sans faire naître l'être du non-être pur.",
            "Le premier moteur est acte pur et cause finale, non créateur ; la falsafa et la scolastique devront le concilier avec la révélation.",
            "Aristote critique les Formes séparées de Platon (troisième homme) ; il écrit sur la logique, l'âme, le ciel, la génération.",
          ],
        },
      ],
    },
    {
      id: "neoplatonisme",
      titre: "Néoplatonisme, émanation et théologie négative",
      blocs: [
        {
          b: "p",
          t: "Le néoplatonisme est la dernière grande création de la philosophie grecque. Il combine Platon, Aristote et des éléments pythagoriciens en un système de principes ordonnés, de l'Un le plus simple à la matière. Par ses traductions et ses résumés arabes, il a profondément marqué la falsafa, la mystique, et la théologie latine.",
        },
        { b: "h", t: "Plotin : l'Un, l'Intellect, l'Âme" },
        {
          b: "p",
          t: "Plotin (205-270), né en Égypte, enseigne à Rome à partir de 244. Son élève Porphyre édite ses traités vers 301 en six groupes de neuf : les **Ennéades** (*ennea*, « neuf »), soit 54 traités. Il s'agit de six ennéades, et non de neuf livres comme on l'écrit parfois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'Un (*to hen*)", t: "Le principe de tout. Il est au-delà de l'être et de la pensée : on ne peut rien lui attribuer sans le diviser (*Ennéades* V, 3 ; VI, 9). Il est la source, non un étant parmi d'autres." },
            { titre: "L'Intellect (*nous*)", t: "Le premier produit de l'Un : une pensée qui contient toutes les Formes intelligibles, à la fois une et multiple. Il est le mode d'être de l'éternité (*aiōn*)." },
            { titre: "L'Âme (*psychè*)", t: "Produit de l'Intellect, elle gouverne le monde sensible. Elle est à la fois tournée vers le haut (l'Intellect) et vers le bas (les corps)." },
          ],
        },
        {
          b: "def",
          titre: "procession et conversion",
          t: [
            "Chaque réalité inférieure **procède** (*proodos*) de la précédente, comme la lumière rayonne d'un foyer sans que le foyer s'épuise, puis elle se **convertit** (*epistrophè*) vers sa source pour s'accomplir. Le mot « **émanation** », devenu usuel, est plus tardif ; Plotin parle de procession, de rayonnement, de débordement.",
            "Il ne s'agit pas d'un acte voulu dans le temps, comme une création délibérée : la procession est éternelle et nécessaire. C'est un des points où les théologiens (kalām, scolastique) contestent la doctrine. Voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
          ],
        },
        {
          b: "rem",
          titre: "La région de dissemblance",
          t: "Plotin (*Ennéades* I, 8) reprend du *Politique* de Platon (273d) la « région de dissemblance » : plus un être s'éloigne de l'Un, plus il en diffère, jusqu'à la matière, qui n'est plus rien d'autre que privation. Augustin en fera la *regio dissimilitudinis* des *Confessions*, où l'âme déchue s'est éloignée de Dieu. L'idée d'un miroir entre la concrétion en substance et la dissémination des essences depuis l'Un est une glose de l'auteur d'un vocabulaire, non un énoncé de Plotin.",
        },
        { b: "h", t: "Proclus et les hénades" },
        {
          b: "p",
          t: "Proclus (412-485), chef de l'école d'Athènes, systématise le néoplatonisme. Ses *Éléments de théologie* sont un exposé *more geometrico* : 211 propositions, chacune démontrée, dont les propositions 113 à 165 portent sur les dieux. Sa *Théologie platonicienne* applique ce schéma aux dialogues de Platon.",
        },
        {
          b: "def",
          titre: "hénade",
          t: [
            "Une **hénade** (du grec *henas, henados*, « unité », de *hen*, « un ») est chez Proclus une unité divine qui subsiste immédiatement après l'Un et par laquelle les êtres participent aux dieux : chaque hénade est une unité transcendante dont procèdent des ordres de l'être. On en rapproche le terme **hénologie**, doctrine de l'Un comme principe de la multiplicité.",
            "L'étymologie qu'on trouve parfois (*hen*, « d'un an », et *-ade*, « fils de ») est fausse.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'Un", t: "Principe absolument simple, au-delà de tout." },
            { titre: "Les hénades", t: "Unités divines, participées par les êtres, qui font le pont entre l'Un et l'être." },
            { titre: "Les dieux intelligibles, intelligibles-intellectifs, intellectifs", t: "Trois ordres de dieux où se déploient l'être, la vie et l'intellect." },
            { titre: "Les dieux hypercosmiques et encosmiques", t: "Ceux qui gouvernent le monde de l'extérieur, puis de l'intérieur." },
            { titre: "Âmes universelles, anges, démons, héros", t: "Les êtres intermédiaires, jusqu'aux âmes particulières. L'échelle est un exemple de ces « chaînes » d'intermédiaires que les néoplatoniciens appellent chaîne d'or." },
          ],
        },
        { b: "h", t: "Les éons et le Plérôme" },
        {
          b: "p",
          t: "Le mot grec *aiōn* (« éon ») signifie durée, éternité. Chez les gnostiques valentiniens (Valentin, IIᵉ siècle), les **éons** sont des êtres divins émanés du **Plérôme** (la « plénitude » divine) : Irénée de Lyon en donne un tableau détaillé dans *Contre les hérésies*. Chez Plotin, l'*aiōn* n'est pas une hypostase : c'est le mode d'être de l'Intellect, son éternité (*Ennéades* III, 7, « De l'éternité et du temps »). Il ne faut donc pas assimiler éons et hypostases néoplatoniciennes, malgré la ressemblance de vocabulaire. Les formules qui parlent de « sub-êtres ex-sistentialisés depuis le subabsolu » appartiennent à un lexique privé et ne se rattachent à aucune de ces traditions.",
        },
        {
          b: "histoire",
          titre: "Jamblique, Damascius et la fin de l'école d'Athènes",
          t: [
            "Jamblique (v. 245-325), disciple de Porphyre, auteur de la *Vie pythagoricienne* (récit légendaire de la vie de Pythagore, utile pour l'école pythagoricienne) et des *Mystères d'Égypte* (une défense de la théurgie). Il multiplie les degrés entre l'Un et le monde.",
            "Damascius (v. 458 - après 538), dernier scholarque de l'école d'Athènes, auteur de *Des premiers principes* (*Aporiai et lyseis*), place au-dessus de l'Un un principe **ineffable** (*arrhèton*) dont on ne peut même pas dire qu'il est un. L'école d'Athènes est fermée sur ordre de Justinien en 529.",
          ],
        },
        { b: "h", t: "La théologie négative" },
        {
          b: "def",
          titre: "théologie négative (apophase)",
          t: [
            "La **théologie négative** parle de l'absolu en niant ce qu'il n'est pas : c'est la *via negativa*, l'**apophase**. Elle part de l'idée que les mots de notre expérience ne s'appliquent pas à ce qui les dépasse. Chez Plotin, on ne peut dire de l'Un ni qu'il est ni qu'il pense ; chez Damascius, on ne peut même pas dire qu'il est un. Son contraire est la **voie affirmative** (cataphase, *via affirmationis*), qui attribue à Dieu des perfections (savant, puissant, vivant) ; on dit *apophatique* la théologie qui suit la première voie, *cataphatique* celle qui suit la seconde.",
            "Les noms qu'on rencontre : Denys l'Aréopagite (ou Pseudo-Denys, v. 500), auteur de la *Théologie mystique* et des *Noms divins*, qui fonde la triple voie ; Maître Eckhart (v. 1260-1328), qui distingue Dieu et la déité (*Gottheit*) ; Maïmonide (1138-1204), qui soutient dans le *Guide des égarés* (I, 58) que les seuls attributs justes de Dieu sont négatifs.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Via causalitatis (voie de causalité)", t: "On affirme de Dieu ce qui est perfection dans les créatures, parce qu'il en est la cause : « Dieu est bon, car il est source de toute bonté »." },
            { titre: "Via negationis (voie de négation)", t: "On nie de Dieu tout ce qui implique limite ou imperfection : il n'est ni corporel, ni changeant." },
            { titre: "Via eminentiae (voie d'éminence)", t: "On affirme que la perfection est en Dieu d'une manière qui surpasse infiniment la nôtre : bonté sans mesure." },
          ],
        },
        {
          b: "rem",
          titre: "Dire Dieu : analogie, univocité, équivocité",
          t: "Quand je dis « Dieu est bon » et « Socrate est bon », le mot a-t-il le même sens ? Trois réponses. **Univocité** (Duns Scot) : le même sens, au moins pour un concept minimal d'être. **Équivocité** : un sens totalement différent, ce qui menace de rendre le discours sur Dieu vide. **Analogie** (Thomas d'Aquin, *Somme théologique* I, q. 13, a. 5) : un sens en partie le même, en partie différent, comme « sain » dit d'un régime et d'un animal. Maïmonide va plus loin : l'attribut positif est un abus de langage ; « Dieu est bon » signifie « Dieu n'est pas mauvais » ou « Dieu est cause de bien ». La triple voie de Denys (cause, négation, éminence) est une réponse intermédiaire.",
        },
        {
          b: "p",
          t: "Cette discussion rencontre le *tanzīh* islamique, l'affirmation de la transcendance de Dieu au-dessus de toute ressemblance avec ses créatures. Elle ne se confond pas avec la théologie négative des néoplatoniciens, car l'islam tient ensemble le *tanzīh* et la réalité des noms révélés (*al-asmāʾ al-ḥusnā*) et des attributs (*ṣifāt*). Les muʿtazilites, qui identifient les attributs à l'essence, et les falāsifa, pour qui ils sont négatifs ou relationnels, ont été accusés par d'autres d'un « dépouillement » (*taʿṭīl*) de Dieu ; les ashʿarites et les māturīdites affirment des attributs réels, qui ne sont ni identiques à l'essence ni autres qu'elle selon une formule classique (*lā huwa wa-lā ghayruhu*). Ces positions sont exposées dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "histoire",
          titre: "Nāṣir-i Khusraw et l'hénologie négative",
          t: "Nāṣir-i Khusraw (né en 1004, mort après 1070), poète et philosophe ismaélien persan (*Khwān al-ikhwān*, *Jāmiʿ al-ḥikmatayn*), représente une théologie négative poussée très loin : même « être » ne s'applique pas à Dieu au sens ordinaire. L'expression « hénologie négative » est celle de l'auteur d'un vocabulaire, non un terme classique. Les sunnites ont reproché à cette théologie ismaélienne son dépouillement des attributs (*taʿṭīl*) ; le reproche est polémique, mais il montre l'enjeu.",
        },
        {
          b: "retenir",
          t: [
            "Plotin : trois hypostases (l'Un, l'Intellect, l'Âme), procession et conversion ; les *Ennéades* sont six groupes de neuf traités, édités par Porphyre vers 301.",
            "Proclus : hénades, unités divines après l'Un ; Damascius : un ineffable au-delà de l'Un ; Jamblique : multiplication des degrés.",
            "Éons (gnostiques) ne sont pas les hypostases de Plotin ; l'*aiōn* plotinien est l'éternité de l'Intellect.",
            "Théologie négative : négation, éminence, causalité ; analogie (Thomas), univocité (Scot) et attributs négatifs (Maïmonide).",
            "En islam, le *tanzīh* coexiste avec les noms et attributs révélés ; il ne se réduit pas à l'apophase néoplatonicienne.",
          ],
        },
      ],
    },
    {
      id: "falsafa-kalam",
      titre: "La falsafa et le kalām",
      blocs: [
        {
          b: "p",
          t: "Entre le VIIIᵉ et le Xᵉ siècle, les textes grecs sont traduits à Bagdad. Deux traditions se constituent et se parlent : la **falsafa**, philosophie d'inspiration aristotélicienne et néoplatonicienne, et le **kalām**, théologie dialectique qui défend la foi par la raison. Leur histoire commune est une succession de dialogues et de polémiques, non un simple conflit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Kindī (v. 801-873)", t: "Premier philosophe de langue arabe : *Sur la philosophie première*. Il défend le commencement du monde dans le temps." },
            { titre: "Al-Fārābī (v. 872-950)", t: "Son traité sur les buts de la *Métaphysique* d'Aristote est le guide qui permet de la lire ; il articule logique, métaphysique et politique." },
            { titre: "Avicenne (Ibn Sīnā, 980-1037)", t: "*Kitāb al-Shifāʾ* (*Le Livre de la guérison*, rédigé vers 1020-1027) et ses *Ishārāt* : la distinction essence/existence, le nécessaire par soi (*wājib al-wujūd*) et le possible par soi (*mumkin al-wujūd*), la « preuve des véridiques » (*burhān al-ṣiddīqīn*)." },
            { titre: "Al-Ghazālī (1058-1111)", t: "*Tahāfut al-falāsifa* (*L'Incohérence des philosophes*, vers 1095) : il réfute vingt thèses, dont trois qu'il juge contraires à la foi (éternité du monde, ignorance de Dieu des particuliers, résurrection corporelle niée)." },
            { titre: "Averroès (Ibn Rushd, 1126-1198)", t: "*Tahāfut al-tahāfut* (réponse à Ghazālī), *Faṣl al-maqāl* (l'accord de la loi religieuse et de la sagesse), grands commentaires d'Aristote." },
            { titre: "Fakhr al-Dīn al-Rāzī (1149-1210)", t: "Théologien et philosophe ashʿarite. Il commente Avicenne et en critique les preuves, et fait entrer dans le kalām le vocabulaire de la falsafa." },
            { titre: "Al-Ījī (v. 1281-1355)", t: "*Al-Mawāqif fī ʿilm al-kalām* : la somme du kalām tardif, qui incorpore la métaphysique avicennienne à la dogmatique ashʿarite." },
          ],
        },
        { b: "h", t: "Avicenne" },
        {
          b: "p",
          t: "La partie du *Shifāʾ* consacrée à la métaphysique (*Ilāhiyyāt*) est le texte qui a le plus marqué la suite. Avicenne y fait de l'existence quelque chose qui s'ajoute à l'essence dans tout ce qui n'est pas nécessaire par soi : une chose peut être pensée sans que l'on sache qu'elle existe. Il en tire la division de l'être en **nécessaire** et **possible** : le possible par soi n'existe que par une cause, la série des causes ne peut aller à l'infini, il y a donc un être nécessaire par soi. Sa preuve est dite des « véridiques » (*ṣiddīqūn*) parce qu'elle part de l'existence même, non des créatures ou du mouvement. Le deuxième traité (*maqāla*) traite de la substance, des accidents, des catégories.",
        },
        {
          b: "histoire",
          titre: "L'anecdote d'Avicenne et d'al-Fārābī",
          t: "Dans son autobiographie, Avicenne raconte qu'il avait lu la *Métaphysique* d'Aristote quarante fois sans la comprendre, jusqu'à ce qu'un livre d'al-Fārābī sur ses buts lui en donne la clé. Le récit est de la main d'Avicenne (rapporté par son disciple al-Juzjānī) ; il montre le rôle d'al-Fārābī.",
        },
        { b: "h", t: "Averroès" },
        {
          b: "p",
          t: "Abū l-Walīd Muḥammad ibn Aḥmad ibn Rushd naît à Cordoue en 1126 et meurt à Marrakech en 1198. Médecin et juge (*qāḍī*), il est le « Commentateur » (*Commentator*) d'Aristote pour les Latins. Il tient Aristote pour la plus haute expression de l'intelligence humaine. Il refuse l'existence séparée des Idées platoniciennes et conteste que l'existence soit un accident ajouté à l'essence, comme le veut Avicenne : l'être est ce qu'est la substance. Dans le *Tahāfut al-tahāfut*, il défend les philosophes contre Ghazālī.",
        },
        {
          b: "rem",
          titre: "Averroès et la logique",
          t: "Une lecture de seconde main fait de la logique chez Averroès un « attribut du sensible » qui le rend intelligible, et du Dieu d'Averroès un créateur à la fois « logique ». C'est une interprétation libre : chez lui, la logique reste l'instrument de la démonstration (*organon*), comme chez Aristote ; elle n'est pas un attribut des choses. Voir « Le manṭiq : histoire et place » pour la place de la logique dans la tradition arabe.",
        },
        { b: "h", t: "Falsafa et kalām : les points de désaccord" },
        {
          b: "cartes",
          items: [
            { titre: "Le monde : éternel ou créé ?", t: "Pour Avicenne, le monde est coéternel à Dieu mais dépend de lui par essence (priorité ontologique, non temporelle). Les mutakallimūn soutiennent que le monde a commencé : il est créé après n'avoir pas été (*ḥudūth*). Ghazālī y voit une thèse d'incroyance. Voir « Création du monde : ḥudūth et qidam »." },
            { titre: "Dieu agit-il librement ?", t: "Pour Avicenne, Dieu produit le monde par nécessité de sa nature (flux, *fayḍ*). Les ashʿarites, les māturīdites et les muʿtazilites soutiennent que Dieu agit par volonté libre." },
            { titre: "La causalité", t: "Les falāsifa admettent des causes naturelles nécessaires ; les ashʿarites tiennent que Dieu crée directement l'effet à l'occasion de la cause, selon une habitude (*ʿāda*). Voir « Causalité naturelle et divine, occasionnalisme »." },
            { titre: "Les attributs", t: "Les falāsifa tiennent les attributs pour négatifs ou relationnels ; les ashʿarites pour réels ; les muʿtazilites pour identiques à l'essence. Voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
          ],
        },
        {
          b: "p",
          t: "Après Ghazālī et surtout Rāzī, le kalām change de forme : le « kalām tardif » reprend l'ordre et le lexique de la métaphysique avicennienne (existence et quiddité, nécessaire et possible) tout en rejetant ses conclusions sur le monde et sur Dieu. La *Mawāqif* d'al-Ījī, comme les commentaires de Jurjānī, en sont le résultat. L'apport du kalām à la métaphysique générale est d'avoir une ontologie propre (atomes, accidents, ḥudūth), étudiée dans « Substance, accident, matière et forme » et « Identité, individuation, universaux, parties et touts ».",
        },
        {
          b: "retenir",
          t: [
            "Falsafa : Kindī, Fārābī, Avicenne (essence/existence, nécessaire et possible, preuve des véridiques), Averroès (retour à Aristote).",
            "Kalām : Ghazālī critique les falāsifa (*Tahāfut*), Averroès lui répond ; Rāzī et Ījī fondent le kalām tardif, qui intègre le vocabulaire d'Avicenne.",
            "Quatre points de désaccord : éternité ou création du monde, liberté divine, causalité, attributs.",
            "Chaque position s'expose dans ses propres termes ; les chapitres suivants du domaine les développent.",
          ],
        },
      ],
    },
    {
      id: "moyen-age",
      titre: "Moyen Âge latin et argument d'Anselme",
      blocs: [
        {
          b: "p",
          t: "À partir du XIIᵉ siècle, les traductions latines de l'arabe (Avicenne, Averroès) et du grec font entrer la métaphysique d'Aristote dans les universités. La scolastique la met au service de la théologie chrétienne ; la querelle des universaux et les preuves de l'existence de Dieu en sont les deux grands débats.",
        },
        { b: "h", t: "Anselme et l'argument du Proslogion" },
        {
          b: "p",
          t: "Anselme de Cantorbéry (1033-1109), dans le *Proslogion* (1077-1078), cherche un argument unique qui prouve l'existence de Dieu. Il part d'une définition : Dieu est ce dont on ne peut rien concevoir de plus grand. Même l'insensé du psaume (« il n'y a pas de Dieu ») comprend cette formule : Dieu existe donc au moins dans son intelligence.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est ce dont rien de plus grand ne peut être pensé. (définition)",
            "Cet être existe au moins dans l'intelligence. (même l'insensé comprend la définition)",
            "Exister aussi dans la réalité est plus grand que n'exister que dans l'intelligence. (prémisse d'évaluation)",
            "Si cet être n'existait que dans l'intelligence, on pourrait penser un être plus grand (qui existe aussi en réalité). Contradiction avec (1).",
            "Donc Dieu existe dans la réalité.",
          ],
        },
        {
          b: "argument",
          premisses: ["¬p → q", "¬q"],
          conclusion: "p",
          l: "prop",
          legende: "La structure par l'absurde. $p$ : Dieu existe dans la réalité ; $q$ : on peut concevoir un être plus grand que Dieu. Si Dieu n'existait pas, on pourrait concevoir plus grand ; or, par définition, on ne le peut pas ; donc Dieu existe. La forme est valide (modus tollens) ; la difficulté est dans les prémisses.",
        },
        {
          b: "p",
          t: "Gaunilon, moine de Marmoutiers, répond au nom de l'insensé (*Livre en faveur de l'insensé*) : on pourrait prouver de même l'existence d'une île parfaite, ce qui est absurde. Anselme répond que son argument ne vaut que pour l'être qui, par définition, ne peut être pensé comme inexistant. Thomas d'Aquin (*Somme théologique* I, q. 2, a. 1) y objecte que la proposition « Dieu existe » n'est pas évidente pour nous, car nous ne connaissons pas l'essence de Dieu. Descartes reprend l'argument dans la cinquième *Méditation* (1641) ; Kant le juge impossible : l'être n'est pas un prédicat réel (*Critique de la raison pure*, 1781). L'analyse logique de ces objections est dans « L'existence est-elle un prédicat ? » (logique libre), et ses versions modernes dans « Les arguments modaux » (logique modale).",
        },
        {
          b: "rem",
          titre: "Et dans la tradition islamique ?",
          t: "On rapproche parfois la preuve des véridiques d'Avicenne de l'argument d'Anselme, parce que toutes deux évitent le détour par les créatures. Le rapprochement est discuté : Avicenne part de l'existence et analyse ce qu'elle exige, Anselme part de la définition de Dieu. La question de savoir ce que le reproche « passer du concevable à l'existant » vaut contre l'une et l'autre divise les historiens.",
        },
        { b: "h", t: "Thomas d'Aquin : la première voie et la distinction réelle" },
        {
          b: "p",
          t: "Thomas d'Aquin (1225-1274) donne cinq voies vers Dieu (*Somme théologique* I, q. 2, a. 3). La première part du mouvement.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il y a du mouvement (du changement) dans le monde sensible.",
            "Tout ce qui est mû est mû par autre chose.",
            "La série des moteurs ne peut pas aller à l'infini : sans premier moteur, il n'y aurait pas de moteur du tout.",
            "Donc il y a un premier moteur non mû : « tous l'appellent Dieu ».",
          ],
        },
        {
          b: "piege",
          titre: "La régression de Thomas n'est pas celle qu'on croit",
          t: "Thomas ne dit pas que la régression va « à l'infini » : il montre qu'elle ne peut pas être infinie. Il s'agit d'une série **par essence** (hiérarchique : la main meut le bâton qui meut la pierre, ici et maintenant), non d'une succession dans le temps. Pour la succession temporelle, Thomas pense que la raison seule ne peut décider si le monde a commencé (*Somme théologique* I, q. 46, a. 2) : c'est une vérité de foi. La première voie ne prouve donc pas que le monde a commencé dans le temps, contrairement à la preuve du *ḥudūth* en kalām.",
        },
        {
          b: "p",
          t: "Dans *De l'être et l'essence* (*De ente et essentia*, v. 1252-1256), Thomas définit l'étant, l'essence, la substance, l'accident, et soutient que dans les créatures l'essence diffère réellement de l'existence : aucune n'a en elle-même la raison de son être. En Dieu seul, l'essence est identique à l'existence (*ipsum esse subsistens*, l'être même subsistant). La troisième voie suit la distinction avicennienne du possible et du nécessaire. On peut comparer ces deux arguments à l'argument de la contingence d'Avicenne (*wājib* et *mumkin*), et à celui du kalām (ḥudūth) ; ils ont une structure commune, mais des prémisses distinctes.",
        },
        {
          b: "rem",
          titre: "« Existence pure » : des rapprochements d'auteur",
          t: "Un vocabulaire met sous la même notion d'« existence pure » (sans substance ni substrat) Hayyim Vital, Averroès, Thomas, Eckhart et Spinoza. Ces rapprochements sont de l'auteur. Ce qui est sûr : chez Thomas, l'essence est identique à l'existence en Dieu seul ; chez Avicenne, la distinction est réelle dans les êtres possibles ; chez Eckhart, Dieu est *esse* ; Hayyim Vital (1543-1620) transmet la kabbale d'Isaac Louria, par l'*Arbre de vie*. Sur l'aséité et le statut de l'existence, voir « L'être, l'existence et l'essence ».",
        },
        { b: "h", t: "Ockham et la querelle des universaux" },
        {
          b: "def",
          titre: "nominalisme (terminisme)",
          t: [
            "Le **nominalisme** soutient que seuls existent les individus ; les universaux (« homme », « blancheur ») sont des termes, des signes dans l'esprit ou le langage. Guillaume d'Ockham (v. 1285-1347, *Summa logicae*, v. 1323) en est la figure centrale : un discours est un enchaînement de termes, et la logique des mots ne reproduit pas la structure des choses ; il n'y a rien d'universel dans le réel ; la science porte sur le singulier. On parle aussi de **terminisme** ou de **conceptualisme**, selon que l'accent porte sur le terme ou sur le concept.",
            "Le **rasoir d'Ockham** (ne pas multiplier les êtres sans nécessité) est une règle de parcimonie qu'on lui attribue ; sa formulation la plus connue est tardive, mais l'esprit est le sien : il refuse de poser des entités distinctes là où des termes suffisent.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Réalisme (Platon)", t: "Les universaux existent à part des choses (*ante rem*) : les Formes." },
            { titre: "Réalisme modéré (Aristote, Thomas)", t: "Les universaux existent dans les choses (*in rebus*) et dans l'esprit qui les abstrait." },
            { titre: "Conceptualisme", t: "L'universel est un concept, formé dans l'esprit à partir de ressemblances." },
            { titre: "Nominalisme (Roscelin, Ockham)", t: "L'universel est un nom ou un signe, rien n'existe en dehors des individus (*post rem*)." },
          ],
        },
        {
          b: "p",
          t: "Pour la lecture de la querelle (De Libera, *La Querelle des universaux*, 1996 ; Alféri, *Guillaume d'Ockham, le singulier*, 1989), voir « Identité, individuation, universaux, parties et touts » et « Les cinq universaux ».",
        },
        {
          b: "retenir",
          t: [
            "Anselme : Dieu est ce dont rien de plus grand ne se pense ; s'il n'existait que dans l'intelligence, on penserait plus grand. Objections : Gaunilon (l'île parfaite), Thomas (non évident pour nous), Kant (l'être n'est pas un prédicat).",
            "Thomas : première voie par le mouvement, régression par essence, non temporelle ; distinction réelle entre essence et existence dans les créatures, identité en Dieu.",
            "Ockham : nominalisme, rasoir de parcimonie ; seuls existent les individus.",
            "La thèse d'une « existence pure » commune à plusieurs auteurs est un rapprochement de commentateur.",
          ],
        },
      ],
    },
    {
      id: "modernes",
      titre: "Descartes, Spinoza, Leibniz",
      blocs: [
        {
          b: "p",
          t: "Au XVIIᵉ siècle, la nouvelle science (Galilée, Newton) dissout l'aristotélisme. La métaphysique se refonde : à partir du doute chez Descartes, d'une substance unique chez Spinoza, d'une pluralité de monades chez Leibniz. Chaque système répond à la question de la place de l'esprit, de Dieu et du corps dans un monde de mouvements mesurables.",
        },
        { b: "h", t: "Descartes : deux substances" },
        {
          b: "p",
          t: "René Descartes (1596-1650) fonde sa métaphysique sur le doute méthodique : il élimine tout ce qui peut être mis en doute pour trouver une vérité indubitable (le *cogito*, *Méditations*, 1641). Il en tire la distinction de deux substances : la **pensée** (*res cogitans*) et l'**étendue** (*res extensa*). Dieu, substance infinie, fait exister les deux, conserve le monde et est la cause première du mouvement (*Principes de la philosophie*, 1644, II). Il définit la nature du corps par l'étendue : en retirant par la pensée un corps d'un lieu, on conserve l'étendue qu'il occupait ; corps et espace ne diffèrent que par notre manière de les penser (*Principes* II, 10 et 13). Pour l'espace, voir « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "rem",
          titre: "Le doute et le rasoir",
          t: "On a rapproché le doute méthodique de l'économie d'Ockham : dans les deux cas, on élimine ce qui n'est pas strictement nécessaire. Le rapprochement est libre ; le doute de Descartes vise la certitude, non la parcimonie.",
        },
        { b: "h", t: "Spinoza : une seule substance" },
        {
          b: "histoire",
          titre: "Spinoza (1632-1677)",
          t: [
            "Baruch de Spinoza naît à Amsterdam dans une famille juive séfarade d'origine portugaise. Le 27 juillet 1656, la communauté prononce contre lui le *hérem* (excommunication), pour des « opinions abominables ». C'est le conseil de la communauté (les *parnassim*) qui en décide, non un « grand rabbin ». Il vit de la taille de verres optiques, à La Haye.",
            "Sa première œuvre publiée est l'exposé géométrique des *Principes de la philosophie* de Descartes (1663), suivi des *Pensées métaphysiques* : un commentaire sans critique de la physique cartésienne. Le *Traité théologico-politique* (1670, anonyme) soumet les Écritures à une critique historique. L'*Éthique* paraît après sa mort, en 1677, dans les *Opera posthuma* ; les États de Hollande les interdisent en 1678 et l'Index romain les condamne en 1679.",
          ],
        },
        {
          b: "def",
          titre: "monisme et immanence",
          t: [
            "Descartes est **dualiste** (deux substances). Spinoza est **moniste** : il n'y a qu'une substance, **Dieu ou la Nature** (*Deus sive Natura*), dotée d'une infinité d'attributs, dont nous ne connaissons que deux : la pensée et l'étendue (*Éthique*, I et II). Ce n'est pas un matérialisme : la substance de Spinoza n'est pas « la matière », l'étendue n'en étant qu'un attribut parmi d'autres.",
            "Dieu est **cause immanente** et non transitive de toutes choses (*Éthique* I, 18) : il n'est pas hors du monde comme un artisan, mais il en est le fond. Spinoza refuse pour lui toute volonté de fin, tout choix libre au sens de l'indifférence.",
          ],
        },
        {
          b: "def",
          titre: "parallélisme",
          t: "Pour Spinoza, « l'ordre et la connexion des idées sont les mêmes que l'ordre et la connexion des choses » (*Éthique* II, 7). À chaque mode de l'étendue correspond un mode de la pensée, car ce sont deux expressions de la même substance : c'est le **parallélisme** (ou identité) de la pensée et de l'étendue. Ne confonds pas avec l'**interaction** cartésienne (l'âme agit sur le corps), l'**occasionnalisme** de Malebranche (Dieu seul agit, à l'occasion de l'un et de l'autre) et l'**harmonie préétablie** de Leibniz (deux séries synchronisées par Dieu dès l'origine).",
        },
        {
          b: "p",
          t: "Dans ses écrits de jeunesse, Spinoza écrit que Dieu est partout par sa puissance (il conserve tout) sans être étendu ni corporel : l'ubiquité divine ne suppose ni espace ni corps. On y a lu une réponse à l'accusation de panthéisme. Mais cette thèse est de jeunesse : dans l'*Éthique*, l'étendue est un attribut de Dieu (II, 2), et Dieu n'est corporel qu'en ce sens, non comme un corps fini divisible (I, 15, scolie). Le mot « panthéisme » est postérieur à Spinoza (Toland, 1705, et avant lui Raphson).",
        },
        {
          b: "rem",
          titre: "Spinoza, tawḥīd et waḥdat al-wujūd",
          t: "Pour la théologie islamique classique, le système de Spinoza heurte plusieurs piliers : la distinction entre Dieu et le monde (*tanzīh*), la création libre, la volonté et la providence. Il est donc une position à examiner, non à rapprocher. La thèse de l'**unicité de l'être** (*waḥdat al-wujūd*), attribuée à Ibn ʿArabī (1165-1240) et à son école, est différente : formulée en termes d'être (*wujūd*), elle maintient la transcendance et la révélation ; les juristes et théologiens sunnites la discutent, certains la combattent. On ne confond donc pas les deux. Voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » (Immanence et transcendance).",
        },
        {
          b: "p",
          t: "Les critiques de Spinoza ont visé la négation de la révélation, des anges, des démons, de l'immortalité de l'âme au sens commun. L'accusation d'athéisme revient à son époque, des calvinistes aux catholiques, des luthériens aux anglicans.",
        },
        { b: "h", t: "Leibniz : un monde de monades" },
        {
          b: "histoire",
          titre: "Leibniz (1646-1716)",
          t: "Gottfried Wilhelm Leibniz naît à Leipzig, fait un doctorat de droit à Altdorf (1667), sert comme diplomate l'électeur de Mayence puis les ducs de Hanovre. À Paris (1672-1676), Huygens le forme aux mathématiques ; il passe à Londres en 1673 et en 1676, puis rencontre Spinoza à La Haye. Il invente le calcul infinitésimal en même temps que Newton ; la querelle de priorité l'oppose à ses partisans. Il lui est arrivé de voir en 1676 des écrits de Newton, mais l'indépendance de sa découverte est aujourd'hui généralement admise. Il fonde en 1700 la Société des sciences de Berlin, dont il est le premier président, et projette des académies à Vienne et à Saint-Pétersbourg.",
        },
        {
          b: "p",
          t: "Sa philosophie repose sur deux principes. Le **principe de contradiction** gouverne les vérités de raison, nécessaires. Le **principe de raison suffisante** gouverne les vérités de fait, contingentes : rien n'est sans raison. Pour Leibniz, la notion complète de chaque individu contient tous ses prédicats : c'est la thèse que le prédicat est contenu dans le sujet. Elle suppose une pensée divine qui a pour chaque objet un seul concept parfait. Ne confonds pas avec l'« univocité de l'être » (Duns Scot, puis Spinoza et Deleuze), qui désigne l'idée que « être » se dit en un seul sens de tout ce qui est.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le calcul", t: "Leibniz rêve d'une langue et d'un calcul universels (la caractéristique) où l'on trancherait un différend en calculant. Voir « Port-Royal, Leibniz et Boole »." },
            { titre: "Un calcul n'est pas une chose", t: "Une série de nombres n'engendre pas de matière : il faut un second pilier, la perfection de Dieu, pour passer de l'ordre calculable des possibles à l'existence de ce qui est." },
            { titre: "Les monades", t: "Substances simples, sans fenêtres (définition dans « Substance et hypostase », chapitre « Substance, accident, matière et forme »), dont chacune exprime tout l'univers de son point de vue : « notre âme exprime Dieu et l'univers », chaque monade est un miroir. L'harmonie préétablie en est la conséquence : les monades ne communiquent pas, mais sont synchronisées par Dieu." },
          ],
        },
        { b: "h", t: "Le meilleur des mondes possibles" },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est parfait : sa sagesse, sa puissance et sa bonté sont maximales.",
            "Un être parfait choisit ce qui est le meilleur.",
            "Parmi les mondes possibles, il y en a un qui est le meilleur.",
            "Donc Dieu a créé le meilleur des mondes possibles (*Essais de théodicée*, 1710).",
          ],
        },
        {
          b: "p",
          t: "Objections classiques. (a) Il n'est pas évident qu'un ensemble de mondes possibles ait un maximum : dans une suite infinie croissante, il n'y a pas de « meilleur » (Kant, Adams, Rowe ; Voltaire, par l'ironie, dans *Candide*, 1759). (b) Le mal : la théodicée répond que le mal est un moindre mal dans un tout optimal. (c) La liberté divine : Dieu serait nécessité de choisir le meilleur.",
        },
        {
          b: "piege",
          titre: "Leibniz n'est pas un fataliste",
          t: "Une lecture courante dit que, selon Leibniz, « il n'y a pas d'alternative » et que tout est déterminé absolument. C'est inexact. Les autres mondes sont possibles en eux-mêmes : leur concept ne se contredit pas. Seul le choix du meilleur est certain, par la sagesse divine : la nécessité est **morale** ou hypothétique, non métaphysique. Sans cette distinction, Leibniz ne serait plus qu'un Spinoza. Voir « Des mégariques à Kripke » (logique modale) pour la place de Leibniz dans l'histoire des mondes possibles, et « Leibniz : perception, conscience et petites perceptions » pour sa philosophie de l'esprit.",
        },
        {
          b: "p",
          t: "Sur la force, Leibniz s'oppose aux cartésiens (*Brevis demonstratio*, 1686) : la grandeur qui se conserve est la **force vive** (de l'ordre de la masse fois le carré de la vitesse), non la quantité de mouvement (masse fois vitesse) ; la force est une activité propre à la substance, non l'effet d'un choc. Pour l'espace, il soutient avec Clarke (correspondance, 1715-1716) que l'espace est un ordre de relations entre les choses, contre l'espace absolu de Newton (*Principia*, 1687) : un espace plus conceptuel, qu'on dit parfois idéaliste. Kant en fera une forme de l'intuition. L'ensemble est repris dans « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "rem",
          titre: "Que peut-on admettre ?",
          t: "Le rationalisme de Leibniz répond à la question de l'admissibilité des entités (voir plus haut) : est admis ce qui peut avoir une raison ; est exclu ce qui serait un fait brut, irrationnel. On a demandé ce qui, parmi les réalités ainsi admises, peut créer des relations spatiales : la réponse leibnizienne est que les relations spatiales expriment des rapports entre monades, non des êtres supplémentaires.",
        },
        {
          b: "retenir",
          t: [
            "Descartes : deux substances (pensée, étendue), Dieu cause première et conservateur ; l'espace n'est pas distinct du corps.",
            "Spinoza : une substance, Dieu ou la Nature, aux attributs infinis (pensée, étendue connues) ; cause immanente ; parallélisme (*Éthique* II, 7) ; ce n'est pas un matérialisme.",
            "Leibniz : vérités de raison et de fait, notion complète, monades, harmonie préétablie, meilleur des mondes : nécessité morale, non métaphysique.",
            "Pour l'islam, Spinoza s'oppose au tanzīh et à la création libre ; il ne se confond pas avec *waḥdat al-wujūd*.",
          ],
        },
      ],
    },
    {
      id: "critique",
      titre: "Hume, Hegel, Deleuze, Derrida",
      blocs: [
        {
          b: "p",
          t: "Après les grands systèmes, la métaphysique est interrogée de l'intérieur : peut-on connaître ce qu'elle prétend connaître ? Cette section suit la critique (Hume, Kant, le positivisme) puis trois manières de la reprendre : la dialectique de Hegel, la philosophie de la différence de Deleuze, la déconstruction de la présence de Derrida.",
        },
        { b: "h", t: "Hume et Kant" },
        {
          b: "p",
          t: "David Hume (1711-1776) distingue les **relations d'idées** (mathématiques, certaines par la seule pensée) et les **questions de fait** (connues par l'expérience). Il conclut, au dernier chapitre de l'*Enquête sur l'entendement humain* (1748), que les livres qui ne contiennent ni raisonnement abstrait sur la quantité ni raisonnement expérimental sur des faits sont à jeter au feu. Sa critique de la causalité (aucune connexion nécessaire n'est observée entre cause et effet : seule l'habitude nous fait attendre le second après le premier) frappe les preuves cosmologiques ; celle de la substance et du moi, qu'il réduit à un faisceau de perceptions, frappe la métaphysique des substances. On compare son analyse à l'occasionnalisme des ashʿarites : voir « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "p",
          t: "Kant (1724-1804) dit que Hume l'a réveillé de son « sommeil dogmatique ». Dans la *Critique de la raison pure* (1781), il montre que la raison, en cherchant l'inconditionné, produit des **antinomies** : des paires de thèses contraires également démontrables. La première oppose la thèse « le monde a un commencement dans le temps et une limite dans l'espace » à l'antithèse qu'il est infini ; la quatrième, l'existence ou non d'un être nécessaire. Il en conclut que la métaphysique spéciale (âme, monde, Dieu) excède les limites de la connaissance. Il laisse subsister une métaphysique comme étude des conditions de l'expérience. Voir « Création du monde : ḥudūth et qidam » pour la première antinomie, et « L'existence est-elle un prédicat ? » pour l'argument ontologique.",
        },
        {
          b: "histoire",
          titre: "Du Cercle de Vienne à la renaissance analytique",
          t: "Le Cercle de Vienne (Schlick, Carnap, Neurath) soutient que seuls les énoncés vérifiables ou analytiques ont un sens ; Carnap publie en 1932 « Le dépassement de la métaphysique par l'analyse logique du langage ». Mais la critique de Quine (1951) contre la distinction analytique-synthétique, la sémantique des mondes possibles et la thèse de Kripke sur le nécessaire a posteriori (*Naming and Necessity*, 1972) ouvrent un retour : la métaphysique analytique de Lewis (*On the Plurality of Worlds*, 1986), d'Armstrong et de Strawson. La discipline est aujourd'hui active, avec ses propres critères d'admission (voir plus haut).",
        },
        { b: "h", t: "Hegel : la contradiction comme moteur" },
        {
          b: "p",
          t: "Georg Wilhelm Friedrich Hegel (1770-1831) soutient en 1801 à Iéna sa dissertation d'habilitation *De orbitis planetarum* (non à Heidelberg, où il n'enseigne qu'en 1816-1818, avant Berlin). La *Phénoménologie de l'esprit* paraît en 1807 ; son dernier chapitre est le **savoir absolu**. La *Science de la logique* (1812-1816) commence par l'être, le néant et le devenir et fait de la logique une métaphysique renouvelée. Le vrai, dit la préface, est le tout.",
        },
        {
          b: "p",
          t: "Dans la *Phénoménologie*, le chapitre sur la perception (II) montre une chose à la fois une et multiple : un grain de sel est un « un » (unité) et un « aussi » (blanc, cubique, sapide, et ainsi de suite, des propriétés indépendantes). L'exemple est du sel, non de l'œuf que certains cours y mettent. La conscience oscille entre les deux, comprend que la contradiction est dans la chose même, et se saisit enfin comme l'activité qui fait cette oscillation.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La chose perçue est un sujet unique.",
            "Elle possède des qualités multiples et indépendantes.",
            "Donc elle est à la fois une et multiple.",
            "La conscience, pour éviter la contradiction, oscille : la chose est une, puis multiple.",
            "Elle apprend que la contradiction est dans la chose même.",
            "Elle se saisit alors comme l'activité qui fait cette oscillation (réflexion en soi).",
          ],
        },
        {
          b: "piege",
          titre: "« Thèse, antithèse, synthèse » n'est pas de Hegel",
          t: "La triade « thèse, antithèse, synthèse » est attribuée à Hegel par une longue tradition, mais elle n'est pas sa formule : on la trouve chez Fichte et chez Chalybäus. Hegel parle de moments de l'universel, du particulier et du singulier, et de **dépassement** (*Aufhebung*), qui à la fois supprime et conserve. Que Hegel soit un partisan de contradictions vraies est discuté : Priest l'affirme de certains passages. Voir « Le dialethéisme ».",
        },
        { b: "h", t: "Deleuze : la différence en elle-même" },
        {
          b: "p",
          t: "Gilles Deleuze (1925-1995) s'inscrit dans la lignée de Spinoza et de Scot (univocité de l'être). Dans *Différence et répétition* (1968), il renverse la priorité de l'identité sur la différence : la différence n'est pas le divers (ce qui est donné), mais ce par quoi le divers est donné comme divers ; elle est une puissance de différenciation, non un rapport entre identités déjà données. La répétition est une synthèse du temps (mémoire), et change quelque chose au sujet, non à l'objet. L'idée n'est pas la copie du monde : Deleuze refuse la représentation. Objection : sans identité préalable, comment parler de répétition ?",
        },
        {
          b: "p",
          t: "Dans *Le Pli* (1988), Deleuze lit Leibniz. Le pli est double (motif et force) ; il n'a pas de moteur extérieur : les plis de l'âme (l'expression) correspondent aux plis de la matière (l'événement). La force chez Leibniz, activité inhérente à la substance, y trouve son rôle. L'événement est plus que la somme des âmes et des corps qui le font : c'est un « potentiel » qui les déborde ; chez Leibniz, c'est un prédicat contenu dans la notion complète du sujet. L'auteur du cours dont ces notes sont issues y ajoute que, après 1988, Deleuze substitue à l'opposition de l'espace lisse et de l'espace strié l'espace plissé, d'une valeur ontologique (voir « Espace et temps de Hegel à Deleuze »).",
        },
        {
          b: "argument",
          premisses: ["¬p", "q", "q → r"],
          conclusion: "r",
          l: "prop",
          legende: "L'objection : $p$, il existe une cause première extérieure ; $q$, il existe un mécanisme autonome qui fait être et fait sens ; $r$, ce mécanisme joue le rôle d'une cause première immanente. Deleuze refuse $p$ et affirme $q$ ; l'objection ajoute $q → r$.",
        },
        {
          b: "p",
          t: "Deux objections visent le pli. (1) Invoquer une machine abstraite ne dispense pas d'expliquer comment elle opère : quel mécanisme de plissement et de stratification ? (2) Un pli autonome n'est-il pas un autre nom de la cause première ? Réponse possible : la cause est immanente et sans transcendance, comme chez Spinoza. Pour la théologie, la question rejoint celle de l'argument de la contingence (voir « Les arguments modaux » et « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
        },
        { b: "h", t: "Derrida : la métaphysique de la présence" },
        {
          b: "p",
          t: "Jacques Derrida (1930-2004) lit la tradition occidentale (de Platon à Husserl) comme une **métaphysique de la présence** : elle pense l'être comme ce qui est présent, ici et maintenant, et le sens comme la présence du sens dans le mot (*De la grammatologie*, 1967 ; *La Voix et le phénomène*, 1967). Critiquer cette métaphysique met en cause toute idéologie du lieu (garant d'existence) et de la durée (garant de permanence).",
        },
        {
          b: "def",
          titre: "différance",
          t: [
            "La **différance** (avec un a, forgée par Derrida) est le mouvement par lequel un élément ne signifie et ne se constitue que par sa différence avec ce qui n'est pas lui : autres éléments, passé, avenir. Ce mouvement produit un intervalle (l'**espacement**) et un décalage temporel (la **temporisation**). Chaque élément « présent » garde la marque du passé et se laisse creuser par le rapport à l'avenir : le présent n'est donc pas simple. Les marques, les **traces**, les **rétentions** (conserver le passé immédiat) et les **protensions** (anticiper l'immédiat à venir, termes de Husserl, *Leçons sur la conscience intime du temps*, 1905) forment une synthèse « originaire » non simple, donc non originaire : l'**archi-écriture** ou **archi-trace**.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "La métaphysique occidentale pense l'être comme présence (présent à soi, présent ici et maintenant).",
            "La signification est pensée comme présence du sens dans le mot.",
            "Or tout signe renvoie à d'autres signes et à l'absence de ce qu'il désigne.",
            "Donc la présence pure est impossible, et le sens naît d'écarts.",
          ],
        },
        {
          b: "p",
          t: "Objection fréquente : (4) ne suit pas de (3) sans une théorie du signe. Réponse de Derrida : ce n'est pas une démonstration, c'est un travail de lecture. Sur le langage (signe, actes de langage, itérabilité), voir « Actes de langage, implicature et communication » et « Métaphore, exemple et rhétorique de la philosophie » dans le domaine « Philosophie du langage ».",
        },
        {
          b: "retenir",
          t: [
            "Hume : fourche des relations d'idées et des faits ; causalité par habitude ; jeter au feu les livres sans l'un ni l'autre. Kant : antinomies, limites de la raison.",
            "Le Cercle de Vienne rejette la métaphysique ; Quine et Kripke, puis Lewis et Armstrong, la relancent.",
            "Hegel : la contradiction est dans la chose ; savoir absolu ; la triade thèse-antithèse-synthèse n'est pas de lui.",
            "Deleuze : la différence précède l'identité ; le pli est son propre moteur. Derrida : la présence est impossible, la différance en tient lieu.",
          ],
        },
      ],
    },
    {
      id: "references",
      titre: "Auteurs de référence",
      blocs: [
        {
          b: "p",
          t: "Cette dernière section rassemble, par ordre chronologique, les textes à lire pour chaque grand moment. Elle ne répète pas les doctrines exposées plus haut : elle dit où les trouver.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "*Métaphysique*, *Organon*, *De l'âme*, *Traité du ciel*, *De la génération et de la corruption*." },
            { titre: "Théophraste", t: "*Métaphysique* (courte), et, en logique, la règle du *peiorem* (voir « La syllogistique modale »)." },
            { titre: "Plotin", t: "*Ennéades* (édition de Porphyre) ; Émile Bréhier en a donné une édition et un livre, *La Philosophie de Plotin* (1928)." },
            { titre: "Proclus, Damascius, Pseudo-Denys, Eckhart", t: "Proclus, *Éléments de théologie* et *Théologie platonicienne* ; Damascius, *Des premiers principes* ; Pseudo-Denys, *Théologie mystique* et *Noms divins* ; Eckhart, traités et sermons." },
            { titre: "Jamblique", t: "*Vie pythagoricienne* ; *Les Mystères d'Égypte*." },
            { titre: "Avicenne", t: "*Livre de la guérison* (*Shifāʾ*), partie *Ilāhiyyāt* : essence et existence, nécessaire et possible, preuve des véridiques." },
            { titre: "Thomas d'Aquin", t: "*De l'être et l'essence* (*De ente et essentia*), v. 1252-1256 ; *Somme théologique*, I, q. 2 (les cinq voies)." },
            { titre: "Bruno", t: "Giordano Bruno (1548-1600) : *Œuvres* ; l'infinité des mondes (voir le domaine « Philosophie de la nature »)." },
            { titre: "Descartes, Spinoza, Leibniz", t: "Descartes, *Méditations* (1641) et *Principes de la philosophie* (1644) ; Spinoza, *Éthique* (1677) et *Œuvres complètes* ; Leibniz, *Discours de métaphysique* (1686), *Nouveaux essais sur l'entendement humain* (rédigés 1703-1705, publiés en 1765), *Monadologie* (1714)." },
            { titre: "Wolff", t: "Christian Wolff (1679-1754), *Philosophia prima sive ontologia* (1729) : l'ontologie comme discipline." },
            { titre: "Soloviev, Teilhard", t: "Vladimir Soloviev, *Leçons sur la divino-humanité* (1877-1881), la sophiologie russe ; Teilhard de Chardin, *Le Phénomène humain* (écrit entre 1938 et 1940, publié en 1955) : noosphère, point oméga." },
            { titre: "Whitehead", t: "*Le Concept de nature* (1920), *Religion in the Making* (1926), *Procès et réalité* (*Process and Reality*, 1929), *Aventures d'idées* (1933)." },
            { titre: "Sartre", t: "*L'Être et le néant* (1943) : être-en-soi et être-pour-soi, le néant, la liberté. La formule « l'existence précède l'essence » est de la conférence *L'existentialisme est un humanisme* (1945). Voir « L'être, l'existence et l'essence »." },
          ],
        },
        {
          b: "rem",
          titre: "Les apports des deux dernières lignes",
          t: "Soloviev, Teilhard et Whitehead représentent trois manières récentes de penser le devenir et le divin : la divino-humanité, l'évolution de la conscience, la philosophie du processus (le réel est fait d'événements, non de substances). Elles sont citées pour situer des lectures, non pour les discuter ici.",
        },
        {
          b: "retenir",
          t: [
            "Pour chaque période, un texte à lire : Aristote (*Métaphysique*), Plotin (*Ennéades*), Avicenne (*Ilāhiyyāt*), Thomas (*De ente et essentia*), Descartes (*Méditations*), Spinoza (*Éthique*), Leibniz (*Monadologie*), Whitehead (*Procès et réalité*), Sartre (*L'Être et le néant*).",
            "Les chapitres suivants du domaine développent chacune des questions ouvertes ici : l'être, la substance, l'identité, le nécessaire.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["definition"],
      type: "qcm",
      question: "D'où vient le titre « Métaphysique » donné au traité d'Aristote ?",
      options: [
        o("Du classement de ses livres « après la Physique » (tradition d'Andronicos de Rhodes)", "C'est l'explication traditionnelle : *ta meta ta physika*, « ce qui vient après la physique ».", true),
        o("D'un mot qu'Aristote emploie lui-même pour sa science", "Aristote parle de philosophie première, de sagesse, de science théologique, non de « métaphysique »."),
        o("D'une invention de Kant au XVIIIᵉ siècle", "Le mot est bien antérieur ; Kant le critique, il ne l'invente pas."),
        o("D'un traité de Platon", "Le titre qualifie des écrits d'Aristote."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["definition", "aristote"],
      type: "vraifaux",
      affirmation: "Pour Aristote, la science de l'être en tant qu'être s'appelle aussi philosophie première.",
      juste: true,
      pourquoi: "Dans la *Métaphysique* (Γ, 1 et E, 1), Aristote appelle cette science philosophie première, sagesse, et, quand elle traite du divin, théologique.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["categories"],
      type: "nombre",
      question: "Combien de catégories (prédicaments) Aristote distingue-t-il dans les *Catégories* ?",
      reponse: 10,
      pourquoi: "Substance, quantité, qualité, relation, lieu, temps, position, avoir, action, passion : dix.",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["changement"],
      type: "qcm",
      question: "Quel penseur grec la tradition associe-t-elle à la formule « on ne se baigne pas deux fois dans le même fleuve » ?",
      options: [
        o("Parménide", "Parménide soutient que l'être ne change pas ; il est donc l'adversaire de cette formule."),
        o("Héraclite", "C'est son thème du devenir universel (fragment B91).", true),
        o("Zénon", "Zénon défend Parménide contre le mouvement, il n'est pas l'auteur de ce thème."),
        o("Thalès", "Thalès propose l'eau comme principe, non le devenir du fleuve."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["eleates"],
      type: "vraifaux",
      affirmation: "Selon Parménide, l'être est inengendré, impérissable et immobile.",
      juste: true,
      pourquoi: "Ce sont les attributs de l'être dans le fragment B8 : s'il naissait, il viendrait du non-être, qui n'est rien.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["neoplatonisme"],
      type: "qcm",
      question: "Quelles sont les trois hypostases de Plotin ?",
      options: [
        o("L'Un, l'Intellect, l'Âme", "C'est le schéma des *Ennéades*.", true),
        o("Le corps, l'âme, l'esprit", "C'est une division de l'homme, non les hypostases de Plotin."),
        o("L'être, l'essence, l'existence", "Ce sont des notions de métaphysique générale, non les degrés plotiniens."),
        o("Les éons, le Plérôme, la matière", "C'est un vocabulaire gnostique (Valentin), non plotinien."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["scolastique"],
      type: "vraifaux",
      affirmation: "Par la première voie, Thomas d'Aquin prouve que le monde a commencé dans le temps.",
      juste: false,
      pourquoi: "La première voie établit un premier moteur par une régression par essence (hiérarchique). Thomas pense que la raison seule ne peut décider si le monde a commencé (*Somme théologique* I, q. 46, a. 2) : c'est une vérité de foi.",
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["anselme"],
      type: "qcm",
      question: "Qui est l'auteur du *Proslogion* ?",
      options: [
        o("Anselme de Cantorbéry", "C'est lui qui y expose l'argument de Dieu comme ce dont rien de plus grand ne se pense.", true),
        o("Thomas d'Aquin", "Thomas écrit la *Somme théologique*, où il discute l'argument d'Anselme."),
        o("Gaunilon", "Gaunilon est l'auteur de la réponse au nom de l'insensé."),
        o("Descartes", "Descartes reprend l'argument sous une autre forme dans la cinquième *Méditation*."),
      ],
    },
    {
      id: "e9",
      niveau: 1,
      notions: ["descartes-spinoza"],
      type: "vraifaux",
      affirmation: "Pour Spinoza, la pensée et l'étendue sont deux substances distinctes.",
      juste: false,
      pourquoi: "C'est la thèse de Descartes. Spinoza n'admet qu'une substance, Dieu ou la Nature, dont la pensée et l'étendue sont deux attributs (parmi une infinité).",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["methode"],
      type: "qcm",
      question: "Selon Strawson, quelle métaphysique cherche à remplacer notre schème conceptuel par un meilleur ?",
      options: [
        o("La métaphysique révisionnaire", "C'est sa définition : elle propose de corriger notre manière de penser (Descartes, Leibniz, Berkeley selon Strawson).", true),
        o("La métaphysique descriptive", "Elle décrit la structure de notre pensée sans la corriger."),
        o("La métaphysique spéciale", "C'est une division de Wolff (monde, âme, Dieu), non une distinction de Strawson."),
        o("Le critère de Quine", "Il porte sur l'engagement ontologique d'une théorie, non sur l'ambition de réviser le schème."),
      ],
    },
    {
      id: "e39",
      niveau: 2,
      notions: ["methode"],
      type: "qcm",
      question: "Selon le critère d'engagement ontologique de Quine, à quoi une théorie s'engage-t-elle ?",
      options: [
        o("À ce que ses variables liées doivent parcourir pour que ses énoncés soient vrais", "C'est la formule : être, c'est être la valeur d'une variable.", true),
        o("À tout ce qu'on peut imaginer", "Imaginer n'engage pas l'existence."),
        o("À ce qu'on peut seulement toucher", "Ce serait un critère empiriste, non celui de Quine."),
        o("À rien, une théorie ne dit rien de l'existence", "Quine soutient l'inverse : la théorie dit ce qu'elle suppose exister."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["anselme"],
      type: "qcm",
      question: "Qui oppose à Anselme l'exemple d'une île parfaite ?",
      options: [
        o("Kant", "Kant utilise l'exemple des cent thalers pour montrer que l'être n'est pas un prédicat réel."),
        o("Gaunilon", "Moine de Marmoutiers, il répond au nom de l'insensé : on pourrait ainsi prouver l'existence d'une île parfaite.", true),
        o("Descartes", "Descartes reprend l'argument, il ne le parodie pas."),
        o("Thomas d'Aquin", "Thomas objecte que l'existence de Dieu n'est pas évidente pour nous."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["scolastique"],
      type: "qcm",
      question: "Quelle position sur les universaux défend Ockham ?",
      options: [
        o("Le réalisme platonicien", "Ce réalisme place les Formes à part des choses ; Ockham le rejette."),
        o("Le réalisme modéré de Thomas", "Pour Thomas, l'universel existe dans les choses ; Ockham le refuse."),
        o("Le nominalisme (terminisme)", "Seuls existent les individus ; les universaux sont des termes ou des concepts dans l'esprit ou le langage.", true),
        o("L'idéalisme absolu", "C'est une position moderne, étrangère à ce débat."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["categories"],
      type: "qcm",
      question: "Lequel de ces termes n'est pas l'un des cinq prédicables de Porphyre ?",
      options: [
        o("Genre", "C'est le premier prédicable."),
        o("Différence", "C'est le troisième prédicable."),
        o("Substance", "La substance est une catégorie (un prédicament), non un prédicable.", true),
        o("Propre", "C'est le quatrième prédicable."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Que désignent, au sens classique, les écrits acroamatiques d'Aristote ?",
      options: [
        o("Ceux qui sont destinés aux auditeurs de l'école, d'un contenu plus technique", "C'est le sens de la tradition d'Aulu-Gelle, par opposition aux exotériques, accessibles à un public plus large.", true),
        o("Ses dialogues publics", "Ce sont des écrits exotériques."),
        o("Ses lettres", "Le terme n'a rien à voir avec une correspondance."),
        o("Ses poèmes", "Le terme ne désigne pas un genre littéraire."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["neoplatonisme"],
      type: "vraifaux",
      affirmation: "Les *Ennéades* de Plotin sont neuf livres, édités par Porphyre.",
      juste: false,
      pourquoi: "Ce sont six groupes (ennéades) de neuf traités, soit 54 traités, édités par Porphyre vers 301. « Ennéade » signifie « groupe de neuf ».",
    },
    {
      id: "e40",
      niveau: 2,
      notions: ["vocabulaire"],
      type: "qcm",
      question: "Que désigne la méthexie chez Platon ?",
      options: [
        o("La participation des choses sensibles aux Formes", "C'est le sens du terme (*Phédon*, *Parménide*), critiqué par Aristote.", true),
        o("L'état intermédiaire d'Éros entre mortel et immortel", "C'est la métaxie (*Banquet*), non la méthexie."),
        o("La région la plus haute du ciel", "C'est l'empyrée."),
        o("Les écrits destinés aux seuls disciples", "Ce sont les écrits acroamatiques d'Aristote."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["leibniz"],
      type: "qcm",
      question: "Pour Leibniz, la force est…",
      options: [
        o("l'effet d'un choc", "C'est la thèse cartésienne d'un mouvement transmis ; Leibniz la refuse."),
        o("une activité inhérente à la substance", "La force vive est propre à la substance, non reçue de l'extérieur.", true),
        o("une pure illusion", "Leibniz y voit au contraire une réalité de la substance."),
        o("identique à la quantité de mouvement", "Il distingue la force vive (masse fois carré de la vitesse) de la quantité de mouvement (masse fois vitesse)."),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["falsafa"],
      type: "qcm",
      question: "Quel texte d'Averroès répond au *Tahāfut al-falāsifa* de Ghazālī ?",
      options: [
        o("*Faṣl al-maqāl*", "Ce traité traite de l'accord entre la loi religieuse et la sagesse."),
        o("*Tahāfut al-tahāfut*", "C'est la réponse directe, titre-miroir de celui de Ghazālī.", true),
        o("*Al-Mawāqif*", "C'est une somme de kalām d'al-Ījī."),
        o("*Al-Shifāʾ*", "C'est l'œuvre d'Avicenne."),
      ],
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["deleuze-derrida"],
      type: "qcm",
      question: "Pour Deleuze (*Différence et répétition*), la différence est…",
      options: [
        o("un rapport entre identités déjà données", "C'est la conception que Deleuze renverse."),
        o("ce par quoi le divers est donné comme divers", "C'est sa thèse : la différence est une puissance de différenciation, non un rapport entre identités.", true),
        o("une pure illusion", "Deleuze n'en fait pas une illusion."),
        o("une copie du monde", "Il refuse la représentation : l'idée n'est pas copie du monde."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["changement"],
      type: "validite",
      l: "prop",
      premisses: ["p ∨ q", "p → r", "q → ¬s"],
      conclusion: "r ∨ ¬s",
      consigne: "Les formes contraires disparaissent en se succédant (p) ou sont permanentes (q) ; si p, elles sont contingentes (r) ; si q, elles ne se succèdent pas (non s). Le dilemme est-il valide ?",
      explication: "C'est un dilemme constructif : une disjonction et deux implications donnent la disjonction de leurs conséquents.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["eleates"],
      type: "formaliser",
      l: "prop",
      phrase: "Si une chose naissait, elle naîtrait du non-être, et pourtant rien ne naît du non-être.",
      dictionnaire: { p: "une chose naît", q: "elle naît du non-être" },
      attendue: "(p → q) ∧ ¬q",
      explication: "Deux membres reliés par « et pourtant » : l'implication « si p alors q » et la négation de q.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["anselme"],
      type: "validite",
      l: "prop",
      premisses: ["¬p → q", "¬q"],
      conclusion: "p",
      consigne: "p : Dieu existe dans la réalité ; q : on peut concevoir un être plus grand que Dieu. L'argument d'Anselme, ainsi mis en forme, est-il valide ?",
      explication: "Si Dieu n'existait pas, on pourrait concevoir plus grand ; or, par définition, on ne le peut pas : la conclusion suit (modus tollens). La forme est valide ; ce sont les prémisses (la définition, l'existence comme perfection) qu'on discute.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["anselme", "critique"],
      type: "qcm",
      question: "Quelle est l'objection de Kant à l'argument ontologique ?",
      options: [
        o("L'existence n'est pas un prédicat réel qui s'ajouterait au concept d'une chose", "Cent thalers réels ne contiennent pas un thaler de plus que cent thalers possibles : le concept reste le même.", true),
        o("L'argument est une parodie qui prouverait l'existence d'une île parfaite", "C'est l'objection de Gaunilon, antérieure de sept siècles."),
        o("Dieu ne peut pas être défini", "Kant ne conteste pas qu'on puisse en former le concept."),
        o("Il faudrait prouver que Dieu est possible", "C'est la condition que Leibniz ajoute à l'argument de Descartes."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["scolastique", "falsafa"],
      type: "qcm",
      question: "Pour Thomas d'Aquin (*De l'être et l'essence*), où l'essence est-elle identique à l'existence ?",
      options: [
        o("Dans toutes les créatures", "Dans les créatures, l'essence diffère réellement de l'existence : aucune n'a en soi la raison de son être."),
        o("En Dieu seul", "Dieu est l'être même subsistant (*ipsum esse subsistens*).", true),
        o("Dans les anges seulement", "Les anges sont aussi des créatures, composées d'essence et d'existence."),
        o("Nulle part", "Thomas fait de Dieu une exception."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["descartes-spinoza", "leibniz"],
      type: "qcm",
      question: "Quelle doctrine du rapport de l'âme et du corps est celle de Spinoza ?",
      options: [
        o("L'interaction", "C'est celle de Descartes (l'âme agit sur le corps, par la glande pinéale)."),
        o("L'harmonie préétablie", "C'est celle de Leibniz (deux séries synchronisées par Dieu)."),
        o("Le parallélisme (identité) de la pensée et de l'étendue", "Chaque mode de l'étendue correspond à un mode de la pensée, car les deux expriment la même substance (*Éthique* II, 7).", true),
        o("L'occasionnalisme", "C'est celle de Malebranche : Dieu seul agit, à l'occasion de l'âme et du corps."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["leibniz"],
      type: "vraifaux",
      affirmation: "Pour Leibniz, les autres mondes que le nôtre sont métaphysiquement impossibles.",
      juste: false,
      pourquoi: "Leibniz soutient que les autres mondes sont possibles en eux-mêmes (leur concept n'est pas contradictoire). Seul le choix du meilleur est certain par la sagesse divine : nécessité morale ou hypothétique, non métaphysique.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["negative"],
      type: "qcm",
      question: "Selon Maïmonide (*Guide des égarés*, I, 58), que signifie « Dieu est bon » ?",
      options: [
        o("Dieu est bon au même sens que Socrate", "C'est l'univocité (Duns Scot), non Maïmonide."),
        o("Dieu n'est pas mauvais, ou est cause du bien", "Les seuls attributs justes de Dieu sont négatifs ou causals ; l'attribut positif est un abus de langage.", true),
        o("Dieu possède la bonté comme un accident", "Cela diviserait Dieu en essence et accident, ce que Maïmonide refuse."),
        o("La phrase est un pur non-sens", "Maïmonide admet l'attribut négatif ou causal, et le rend légitime."),
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["hegel"],
      type: "vraifaux",
      affirmation: "La triade « thèse, antithèse, synthèse » est la formule centrale de Hegel.",
      juste: false,
      pourquoi: "Elle est attribuée à Hegel par la tradition mais n'est pas sa formule (on la trouve chez Fichte et Chalybäus). Hegel parle de moments et de dépassement (*Aufhebung*).",
    },
    {
      id: "e41",
      niveau: 3,
      notions: ["hegel"],
      type: "qcm",
      question: "Dans le chapitre de la *Phénoménologie* sur la perception, quel exemple Hegel donne-t-il d'une chose à la fois « une » et « aussi » multiple ?",
      options: [
        o("Le sel (blanc, cubique, sapide)", "C'est l'exemple de Hegel.", true),
        o("L'œuf", "L'œuf est l'exemple d'un cours qui commente Hegel, non de Hegel."),
        o("Le fleuve", "C'est un thème d'Héraclite."),
        o("Le bateau de Thésée", "C'est une expérience de pensée rapportée par Plutarque."),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["deleuze-derrida"],
      type: "qcm",
      question: "Pourquoi le présent n'est-il pas simple chez Derrida ?",
      options: [
        o("Parce qu'il est constitué par ses rapports au passé et au futur, sans lesquels il n'aurait pas de sens", "Chaque élément présent garde la marque du passé et se laisse creuser par l'avenir : c'est la différance.", true),
        o("Parce qu'il n'existe aucun temps", "Derrida ne nie pas le temps, il en montre la structure."),
        o("Parce qu'il est une illusion de la conscience seule", "Le présent n'est pas seulement une illusion subjective : c'est sa constitution qui est complexe."),
        o("Parce que les mots n'ont pas de sens", "Le sens naît d'écarts, il n'est pas supprimé."),
      ],
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["neoplatonisme"],
      type: "vraifaux",
      affirmation: "Chez Proclus, les hénades sont des unités divines qui subsistent immédiatement après l'Un.",
      juste: true,
      pourquoi: "Les hénades (*Éléments de théologie*, propositions 113 à 165) sont les principes de participation des êtres aux dieux ; elles viennent après l'Un et avant les ordres de dieux. Leur nom vient de *henas, henados*, « unité ».",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["negative", "scolastique"],
      type: "qcm",
      question: "Pour Thomas d'Aquin, dans quel sens dit-on de Dieu et de l'homme qu'ils sont « bons » ?",
      options: [
        o("En un sens strictement identique (univocité)", "C'est la position attribuée à Duns Scot (pour un concept minimal d'être)."),
        o("En un sens totalement différent (équivocité)", "Thomas la refuse : elle rendrait le discours sur Dieu vide."),
        o("En un sens en partie le même, en partie différent (analogie)", "Thomas défend l'analogie (*Somme théologique* I, q. 13, a. 5).", true),
        o("En aucun sens", "Thomas n'est pas un partisan du silence absolu."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["falsafa"],
      type: "qcm",
      question: "Quelle position attribue-t-on correctement à Avicenne sur l'origine du monde ?",
      options: [
        o("Le monde a commencé dans le temps après le néant", "C'est la position des mutakallimūn (*ḥudūth*)."),
        o("Le monde est coéternel à Dieu mais dépend de lui par essence, d'une priorité ontologique", "Dieu produit le monde par nécessité de sa nature, sans priorité temporelle.", true),
        o("Le monde est indépendant de Dieu", "Avicenne tient que tout possible dépend d'un être nécessaire."),
        o("Le monde est une illusion", "Cette thèse n'est pas celle d'Avicenne."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["leibniz"],
      type: "qcm",
      question: "Quelle est une objection classique à l'argument du « meilleur des mondes possibles » ?",
      options: [
        o("Il n'est pas sûr qu'une série de mondes possibles ait un maximum", "Dans une suite infinie croissante, il n'y a pas de « meilleur » : la prémisse (3) est contestée.", true),
        o("Dieu n'est pas parfait", "Cette objection nie la prémisse initiale, ce qui n'est pas ce que visent les objections classiques."),
        o("Les nombres sont uniques", "Cela n'a pas de rapport avec l'argument."),
        o("Le monde est éternel", "C'est un autre débat (kalām et falsafa)."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["descartes-spinoza"],
      type: "qcm",
      question: "Laquelle de ces affirmations sur Spinoza est correcte ?",
      options: [
        o("Il est matérialiste : la substance unique est la matière", "La substance de Spinoza a une infinité d'attributs ; l'étendue n'en est qu'un."),
        o("Sa substance unique a une infinité d'attributs, dont nous connaissons la pensée et l'étendue", "C'est la thèse de l'*Éthique* (I, II).", true),
        o("Il est dualiste comme Descartes", "Il est moniste."),
        o("Il soutient la même chose que *waḥdat al-wujūd*", "Ibn ʿArabī maintient la transcendance et la révélation ; les deux doctrines ne se confondent pas."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["eleates"],
      type: "qcm",
      question: "Sur quel point les atomistes répondent-ils à l'argument éléate contre le mouvement ?",
      options: [
        o("Ils nient que le vide n'existe pas : le vide est, et rend le mouvement possible", "Le non-être, disent-ils, « est » autant que l'être ; l'argument (3) est donc rejeté.", true),
        o("Ils admettent que rien ne naît du non-être, mais nient la pensée", "Ils n'attaquent pas la pensée, mais la thèse du plein."),
        o("Ils soutiennent que le mouvement est une illusion", "C'est la thèse des Éléates."),
        o("Ils défendent le remplacement circulaire", "C'est la réponse d'Empédocle et d'Anaxagore."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["critique"],
      type: "qcm",
      question: "Que reste-t-il d'une métaphysique qui ne contient ni raisonnement abstrait sur la quantité ni raisonnement expérimental, selon Hume ?",
      options: [
        o("Rien : ces livres ne contiennent que sophismes et illusions, et sont à jeter au feu", "C'est la conclusion du dernier chapitre de l'*Enquête* (1748).", true),
        o("Une science plus haute que toutes les autres", "Hume soutient l'inverse."),
        o("Une démonstration de l'existence de Dieu", "Il ne reconnaît pas de telles démonstrations dans ces livres."),
        o("Une théorie des catégories", "C'est la voie de Kant, non de Hume."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["deleuze-derrida"],
      type: "qcm",
      question: "Dans l'argument de Derrida contre la métaphysique de la présence, quelle étape est la plus contestée ?",
      options: [
        o("Le passage de « tout signe renvoie à d'autres signes » à « la présence pure est impossible »", "Sans théorie du signe, la conclusion ne suit pas ; Derrida répond que c'est un travail de lecture plus qu'une démonstration.", true),
        o("La définition de l'être comme présence", "C'est le point de départ, que Derrida attribue à la tradition."),
        o("La notion de rétention chez Husserl", "C'est une référence, non une étape de l'argument."),
        o("La date de *De la grammatologie*", "Ce n'est pas une étape de l'argument."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["aristote", "eleates"],
      type: "qcm",
      question: "Comment Aristote répond-il à l'argument de Parménide selon lequel rien ne naît du non-être ?",
      options: [
        o("En distinguant le non-être absolu et ce qui n'est pas encore, mais peut être (la puissance)", "Le changement vient d'un sujet qui a la puissance de devenir ce qu'il n'est pas encore (*Physique* I, 7-8).", true),
        o("En admettant que l'être naît du néant", "C'est ce que Parménide refuse, et ce qu'Aristote ne soutient pas non plus."),
        o("En niant l'existence du changement", "C'est la thèse de Parménide."),
        o("En faisant du devenir une illusion", "Aristote admet la réalité du changement."),
      ],
    },
  ],
};
