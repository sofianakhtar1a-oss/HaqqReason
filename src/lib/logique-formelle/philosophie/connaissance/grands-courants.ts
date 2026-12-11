import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const grandsCourants: Chapitre = {
  id: "grands-courants",
  titre: "Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie",
  resume:
    "Les grandes réponses à la question « d'où viennent les structures de la connaissance ? » : doxa et savoir chez les Grecs, rationalisme et innéisme, empirisme de Bacon à Hume et à Deleuze, révolution critique de Kant, savoir absolu de Hegel, constructivisme de Vico et de Piaget, épistémologie naturalisée de Quine, phénoménologie et monde de la vie, pragmatisme et injustices épistémiques.",
  notions: [
    { id: "structures", nom: "Sujet, objet et origine des structures de la connaissance (idéalisme, empirisme, constructivisme, structuralisme, platonisme)" },
    { id: "grecs", nom: "Doxa universelle, éléates et milésiens, Platon, Aristote" },
    { id: "scolastique", nom: "Thomas d'Aquin (réalisme modéré) et Ockham (connaissance intuitive)" },
    { id: "rationalisme", nom: "Rationalisme : Descartes (méthode, cire, véracité divine) et Leibniz" },
    { id: "innéisme", nom: "Innéisme : Ménon, marbre veiné de Leibniz, table rase de Locke" },
    { id: "empirisme", nom: "Empirisme : Bacon, Locke, Hume, sensualisme, sens commun de Reid, Deleuze" },
    { id: "kant", nom: "Kant : révolution copernicienne, a priori et synthétique, limites de la raison" },
    { id: "anthropo", nom: "Anthropomorphisme de la connaissance et kantisme naturalisé" },
    { id: "hegel", nom: "Hegel : savoir absolu et critique de la limite kantienne" },
    { id: "constructivisme", nom: "Constructivisme : Vico, Piaget, constructivisme radical et trivial" },
    { id: "quine", nom: "Épistémologie naturalisée de Quine et ses objections" },
    { id: "phenomenologie", nom: "Phénoménologie : épochè, monde de la vie, genèse passive, phénoménologie de la vie" },
    { id: "pragmatisme", nom: "Pragmatisme, pluralisme épistémique et injustice épistémique" },
  ],
  sections: [
    {
      id: "structures",
      titre: "Les structures de la connaissance : sujet, objet, origine",
      blocs: [
        {
          b: "p",
          t: "Connaître, c'est mettre en rapport un **sujet** qui connaît et un **objet** qu'il connaît. Mais une connaissance n'est pas un amas de sensations : elle est organisée par des **structures** (des formes, des catégories, des relations, des lois). D'où viennent-elles ? De l'esprit qui connaît, de la chose connue, des deux à la fois, de leur rapport, ou d'ailleurs encore ? Selon la réponse, on obtient les grands courants que ce chapitre parcourt. Les mots du lexique (phénomène, noumène, objectivité, entendement, catégories) sont définis au chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » ; on ne les redéfinit pas ici.",
        },
        {
          b: "def",
          titre: "objet",
          t: "Du latin *obiectum*, « ce qui est jeté devant » : ce qui se tient hors de nous, en face de nous. L'idée d'**objet** suppose un vis-à-vis. La philosophie classique de la science (Descartes) la prolonge par un dualisme : la pensée est d'une nature entièrement distincte de la chose étendue ; c'est ce qui permet de connaître l'objet sans en être une partie. Conséquence souvent tirée : le sujet qui constitue la science de la nature ne peut pas, sans autre examen, être traité comme un objet parmi d'autres, ce qui pose le problème des sciences de l'homme.",
        },
        {
          b: "h",
          t: "Une carte selon le lieu des structures",
        },
        {
          b: "p",
          t: "Jean-Michel Besnier (*Les théories de la connaissance*, PUF, « Que sais-je ? », 2005) propose de classer les théories par la réponse à une question : *d'où viennent les structures que le sujet doit solliciter pour décrire l'objet ?*",
        },
        {
          b: "cartes",
          items: [
            { titre: "Idéalisme : dans le sujet", t: "Les structures de l'expérience appartiennent au sujet connaissant. L'objet n'est connu que tel que le sujet le structure (forme kantienne de l'idéalisme)." },
            { titre: "Empirisme : dans l'objet", t: "Les structures sont dans les choses et s'impriment, par l'expérience, dans l'esprit, qui les reçoit et les enregistre." },
            { titre: "Constructivisme : dans le sujet et l'objet", t: "Les structures naissent de l'interaction entre les deux : le sujet les construit en agissant sur l'objet, qui lui résiste." },
            { titre: "Structuralisme : dans la relation", t: "Les structures n'appartiennent à aucun des deux termes pris à part, mais à la relation qui les unit : un système de différences, le plus souvent inconscient." },
            { titre: "Platonisme : ni dans l'un ni dans l'autre", t: "Les structures siègent dans un monde des Idées, qui n'est ni l'esprit ni la chose sensible ; connaître, c'est y accéder." },
          ],
        },
        {
          b: "piege",
          titre: "Deux critères qui se croisent",
          t: "Cette carte classe selon le **lieu des structures**. Les étiquettes « rationalisme » et « empirisme » classent plutôt selon la **source du savoir** (la raison, l'expérience). Les deux critères ne se superposent pas : le rationalisme cartésien admet des idées innées dans l'esprit (donc des structures côté sujet), mais le platonisme est rationaliste sans loger les structures dans l'esprit. Quant au mot « idéalisme », il a ici le sens de Kant, non celui de Berkeley (qui nie la matière). Le **réalisme** du sens commun, qui tient les choses pour connaissables telles qu'elles sont, se rattache à la colonne de l'objet (voir plus bas Reid).",
        },
        {
          b: "h",
          t: "Le structuralisme : un sujet sans fondement ?",
        },
        {
          b: "p",
          t: "Le structuralisme met en cause la « philosophie du sujet » : ce que nous disons et faisons, de façon consciente et dans le temps, ne serait qu'un effet de surface d'une **structure inconsciente** qui l'organise (en anthropologie, Claude Lévi-Strauss, *Anthropologie structurale*, 1958). Le sujet ne serait donc plus le fondement de la connaissance, mais un lieu où des structures se réalisent. Michel Foucault en tire, dans *Les Mots et les Choses* (1966), l'idée que la figure de l'homme comme sujet connaissant est une invention récente de notre savoir. Les textes de Lévi-Strauss sur la distinction de la structure et de la forme, et sur la construction d'un modèle de la réalité empirique, prolongent cette thèse ; l'extrait dont on dispose s'interrompt avant de les développer, on n'en retient donc que le principe.",
        },
        {
          b: "retenir",
          t: [
            "Une théorie de la connaissance se reconnaît à sa réponse sur **le lieu des structures** : sujet, objet, les deux, leur relation, un monde d'Idées.",
            "Ne confonds pas la carte par le lieu des structures et la distinction rationalisme/empirisme par la source du savoir.",
            "Le structuralisme conteste que le sujet soit le fondement : la structure précède la conscience.",
          ],
        },
      ],
    },
    {
      id: "grecs",
      titre: "Les Grecs : doxa universelle, éléates et milésiens",
      blocs: [
        {
          b: "p",
          t: "Dès l'origine, la pensée grecque rencontre deux difficultés. Comment un savoir stable est-il possible dans un monde qui change ? Et que vaut ce que les hommes pensent, quand ils ne peuvent pas en rendre raison ? La distinction de la doxa (opinion) et de l'epistèmè (savoir établi) est présentée au chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » ; voici les positions qui s'y affrontent.",
        },
        {
          b: "h",
          t: "Xénophane : sur tout, une opinion",
        },
        {
          b: "p",
          t: "Xénophane de Colophon (vers 570 - vers 475 avant J.-C.) est un poète et penseur itinérant. Un fragment célèbre (B 34 dans le recueil de Diels et Kranz) affirme qu'aucun homme n'a vu ni ne verra la vérité certaine sur les dieux et sur tout ce dont il parle : même s'il lui arrivait de dire exactement ce qui est, il ne le saurait pas, car l'**opinion** est établie sur toutes choses. C'est la thèse d'une **doxa universelle** : tout ce que l'on pense et dit est de l'ordre de l'opinion, y compris la meilleure théorie. Xénophane ne conclut pas que toutes les opinions se valent : un autre fragment (B 18) dit que les dieux n'ont pas tout révélé d'emblée aux mortels, mais qu'en cherchant, ils trouvent avec le temps le meilleur. La recherche est donc possible et progressive, la certitude ne l'est pas.",
        },
        {
          b: "p",
          t: "Xénophane critique aussi l'anthropomorphisme de la religion d'Homère et d'Hésiode : les hommes prêtent aux dieux leurs traits, leurs vêtements, leur voix, et des chevaux ou des bœufs, s'ils savaient dessiner, leur donneraient des corps de chevaux ou de bœufs. On le tient parfois pour le fondateur de l'école d'Élée ; les sources anciennes divergent (Aristote le range parmi les premiers « unitaires », Platon évoque une lignée éléatique qui commencerait avec lui), et Parménide, son cadet d'environ cinquante ans, en est le grand nom.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le refus de faire des dieux des hommes agrandis rejoint le principe du **tanzīh** (la transcendance de Dieu au-dessus de toute ressemblance), que la théologie islamique appuie sur le verset لَيْسَ كَمِثْلِهِۦ شَىْءٌ وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ (42:11), « Rien n'est semblable à Lui, et Il est Celui qui entend et qui voit ». Sur le statut de l'opinion, le Coran dit des polythéistes : وَمَا لَهُم بِهِۦ مِنْ عِلْمٍ إِن يَتَّبِعُونَ إِلَّا ٱلظَّنَّ وَإِنَّ ٱلظَّنَّ لَا يُغْنِى مِنَ ٱلْحَقِّ شَيْـًٔا (53:28), « Ils n'ont de cela aucune connaissance : ils ne suivent que la conjecture, et la conjecture ne tient lieu en rien de la vérité. » Attention à ne pas assimiler sans nuance la *doxa* grecque et le *ẓann* : les juristes distinguent la conjecture sans fondement, condamnée en matière de croyance, et la présomption forte (*ẓann ghālib*), qui suffit pour agir en droit. Le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » examine ces degrés.",
        },
        {
          b: "h",
          t: "Le risque du relativisme : la réponse de Parménide",
        },
        {
          b: "p",
          t: "Si tout est opinion, plus rien n'est certain, pas même cette affirmation, et aucune connaissance objective ne semble possible : on glisse vers le **relativisme**. Parménide d'Élée, au début du Ve siècle avant J.-C., répond que la connaissance vraie est possible **à condition de respecter strictement des règles de pensée** (l'être est, il est identique à lui-même, il ne peut pas à la fois être et ne pas être). Dans son Poème, la déesse oppose la **voie de la vérité** (*alètheia*), que la raison seule parcourt, à la **voie des opinions des mortels** (*doxa*), faite de nommer et de croire ce que les sens suggèrent ; elle prescrit de juger par le raisonnement l'épreuve (*elenchos*) qu'elle propose, non de se fier à l'œil et à l'oreille (fragment B 7). Pour la lecture épistémologique de Maurice Sachot, qui fait de ces règles la première épistémologie, voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » du domaine « Philosophie des sciences ».",
        },
        {
          b: "p",
          t: "La réponse repose sur une distinction entre **règles** et **théories** : toute théorie est une doxa révisable, mais les règles de la pensée vraie ne le sont pas. Elle doit encore affronter l'objection d'autoréfutation, que voici.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si tout énoncé n'est qu'une opinion, alors l'énoncé « tout est opinion » n'est lui-même qu'une opinion.",
            "Si cette thèse n'est qu'une opinion, elle n'établit rien.",
            "Donc, si tout est opinion, la thèse du relativisme n'établit rien : elle ne peut pas fonder le relativisme.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "Avec $p$ : « tout énoncé n'est qu'une opinion » ; $q$ : « la thèse $p$ n'est elle-même qu'une opinion » ; $r$ : « la thèse $p$ n'établit rien ». C'est un syllogisme hypothétique, valide.",
        },
        {
          b: "rem",
          t: "Le relativiste peut répondre qu'il ne prétend pas *établir* sa thèse, mais seulement la proposer comme une opinion parmi d'autres ; la discussion revient alors sur le statut de cette réponse (voir le chapitre « Scepticisme, doute et relativisme »). Parménide échappe à l'objection en distinguant les règles, qui échappent à l'opinion, et les théories, qui y restent soumises. Cette distinction demande de justifier les règles elles-mêmes, ce que le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » aborde à propos du principe de non-contradiction.",
        },
        {
          b: "h",
          t: "Éléates, milésiens, Héraclite : savoir et changement",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « tout change tout le temps » ; $q$ : « il existe un savoir qui dure ». Si tout change sans cesse, aucun savoir ne dure ; or il en existe un ; donc tout ne change pas sans cesse. C'est un *modus tollens*, valide ; les éléates l'emploient, les adversaires renversent la preuve (*modus ponens* : $p$, donc $¬q$).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les éléates (Parménide, Zénon, Mélissos)", t: "La raison contre les sens : l'être est immuable, le mouvement et la pluralité sont des illusions de l'opinion. Le savoir est stable, parce que son objet l'est ; il est fondé sur la seule logique." },
            { titre: "Les physiciens de Milet (Thalès, Anaximandre, Anaximène)", t: "Ils s'appuient sur l'observation et le mouvement de la nature pour chercher un principe unique (l'eau, l'illimité, l'air). Mais si le monde est un perpétuel devenir, le savoir qu'on en tire ne dure pas." },
            { titre: "Héraclite d'Éphèse (vers 500 avant J.-C.)", t: "Il n'est pas milésien, malgré un rapprochement fréquent : il tient que tout s'écoule et que les contraires s'opposent et s'unissent. On lui prête la formule qu'on ne se baigne pas deux fois dans le même fleuve. Il accepte que le monde sensible change sans cesse et fait du logos, la loi qui le règle, l'objet du savoir." },
            { titre: "Protagoras d'Abdère (Ve siècle)", t: "Sa formule « l'homme est la mesure de toutes choses » (rapportée par Platon, *Théétète*, 152a) fait dépendre le savoir de l'homme. Certains y voient, rétrospectivement, un lointain ancêtre du constructivisme (voir la section sur le constructivisme) ; Platon la retourne contre lui dans le *Théétète* (170-171), voir l'introduction." },
          ],
        },
        {
          b: "histoire",
          titre: "Une thèse sur la naissance de la rationalité",
          t: "Jean-Pierre Vernant (*Les origines de la pensée grecque*, 1962) rattache la naissance de la pensée rationnelle des Grecs à celle de la cité : l'espace politique de la cité, public, symétrique, où chacun parle à égalité, aurait fourni un modèle à l'espace du monde conçu par les physiciens de Milet (par exemple l'Univers d'Anaximandre, organisé autour d'un centre, sans privilège d'aucune région). C'est une thèse historique, qui explique le milieu où la question du savoir devient possible ; elle ne dit pas quelle théorie du savoir est vraie.",
        },
        {
          b: "h",
          t: "Platon : le sensible n'est pas le vrai",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La vérité est éternelle et immuable.",
            "Le monde sensible change sans cesse.",
            "Donc le monde sensible ne mène pas à la vérité : seule l'intellection des Idées y conduit.",
          ],
        },
        {
          b: "p",
          t: "Platon (428/427-348/347 avant J.-C.) est l'**idéaliste** au sens ancien : les sens atteignent des images et des reflets des Idées, jamais la vérité ; l'espace et le mouvement relèvent de l'apparence. Il garde pourtant une place à la connaissance du sensible. Dans le *Timée* (29b-d), il pose que le discours est de même nature que son objet : stable et ferme sur ce qui est stable et intelligible, seulement « vraisemblable » (*eikôs muthos*, un récit vraisemblable) sur ce qui n'est qu'image et devenir. Le monde sensible n'est donc pas hors de portée, mais son savoir n'a pas la certitude de la mathématique ou de la dialectique. Augustin (354-430), pour sa part, prolonge ce platonisme dans un cadre chrétien : le maître intérieur, la vérité, illumine l'intelligence (*De magistro*, 389).",
        },
        {
          b: "h",
          t: "Aristote : un empirisme partiel",
        },
        {
          b: "p",
          t: "Aristote (384-322 avant J.-C.) refuse le monde des Idées séparé. La connaissance part de la sensation et de l'expérience ; elle s'élève par l'**induction** (*epagôgè*) aux principes universels, que l'intellect (*nous*) saisit (*Seconds Analytiques*, II, 19). Il ne cherche pas à démontrer ce qui est évident : prouver que la nature existe serait, dit-il, « ridicule » (*Physique*, II, 1, 193a), puisque le mouvement et le changement s'observent. En matière de recherche, il part des **phénomènes** (ce qui apparaît) et des **endoxa** (les opinions admises par tous, par la plupart ou par les sages : *Topiques*, I, 1), expose les difficultés (*aporiai*) et retient ce qui résiste à la discussion (*Éthique à Nicomaque*, VII, 1). Il décrit l'intellect en puissance comme une tablette sur laquelle rien n'est écrit (*De l'âme*, III, 4), image reprise plus tard dans la querelle de l'innéité. Son empirisme est partiel : il n'exclut ni la raison ni les principes premiers ; il tient que la science (*epistèmè*) démontre à partir de principes nécessaires.",
        },
        {
          b: "rem",
          titre: "À transmettre : le premier moteur",
          t: "Dans la *Physique* (VIII), la proposition selon laquelle tout ce qui est mû est mû par autre chose fonde l'argument du premier moteur. Sa discussion appartient à la philosophie de la nature (voir le chapitre « Causalité naturelle et divine, occasionnalisme »), et non à la théorie de la connaissance.",
        },
        {
          b: "h",
          t: "Thomas d'Aquin et Ockham : l'intellect et le singulier",
        },
        {
          b: "p",
          t: "Thomas d'Aquin (1224/1225-1274) hérite d'Aristote, en passant par les commentateurs arabes (Avicenne, Averroès), dont il retient l'idée d'un intellect qui abstrait des images sensibles ce qui est intelligible. Son **réalisme modéré** tient que l'intellect saisit la **nature** (la quiddité) des choses mêmes, et non une simple image mentale. Pour lui, l'espèce intelligible n'est pas ce que l'on connaît, mais ce *par quoi* on connaît (*id quo*) : sinon on ne penserait que l'« intention » abstraite de la pierre, non la pierre (*Somme théologique*, I, q. 85, a. 2). L'observation de la nature invite ainsi à penser : le sensible garde sa dignité de point de départ de la connaissance. La discussion des universaux (réalisme, conceptualisme, nominalisme) est menée au chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique ».",
        },
        {
          b: "def",
          titre: "connaissance intuitive et connaissance abstractive (Ockham)",
          t: [
            "Guillaume d'Ockham (vers 1285-1347) distingue deux sortes de connaissance d'une chose singulière. La **connaissance intuitive** saisit directement qu'une chose existe quand elle existe (et qu'elle n'existe pas quand elle n'existe pas). La **connaissance abstractive** fait abstraction de l'existence : elle porte sur ce que la chose est, sans dire si elle est.",
            "Seule la première fonde, selon lui, notre assurance que les choses réelles correspondent à nos idées. Elle rapproche la connaissance de l'**expérience** ; par généralisation, on atteint des principes universels. L'évidence est alors un attribut de la connaissance distinct de la science, de l'intellection et de la sagesse, qui portent sur des rapports nécessaires.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Xénophane : sur tout il y a de l'opinion ; Parménide sauve la connaissance par des règles de pensée, au prix de la distinction règles/théories.",
            "Éléates (savoir stable, raison contre les sens) et partisans du devenir (savoir précaire) posent les termes du débat ; Héraclite est d'Éphèse, non de Milet.",
            "Platon sépare l'intelligible du sensible ; Aristote part du sensible et monte aux principes par l'induction ; Thomas défend un réalisme modéré ; Ockham fait de l'intuition de l'existence le sol de l'expérience.",
          ],
        },
      ],
    },
    {
      id: "rationalisme",
      titre: "Rationalisme (Descartes, Leibniz)",
      blocs: [
        {
          b: "p",
          t: "Le **rationalisme** est la famille des théories qui font de la raison la source, ou la source principale, de la connaissance valide. On le tient pour moderne avec Descartes, mais il a des ancêtres : Parménide et Platon. Martin Riopel rappelle que rattacher Euclide, Pythagore ou Platon à ce courant se fait après coup, le courant n'étant pas défini à leur époque.",
        },
        {
          b: "def",
          titre: "rationalisme",
          t: [
            "Thèse selon laquelle toute connaissance valide provient exclusivement ou essentiellement de l'usage de la raison. Le savoir y dépend de règles établies par la raison, d'abord celles des mathématiques, éventuellement appuyées par des vérifications expérimentales.",
            "On dit de Descartes qu'il est le père du rationalisme **moderne** (*Discours de la méthode*, 1637 ; *Principes de la philosophie*, 1644) ; la classification des sciences qu'il suppose est celle du XVIIe siècle. Le mécanisme de production du savoir y est la **déduction**, qui va de l'abstrait au concret.",
          ],
        },
        {
          b: "h",
          t: "Descartes : la méthode",
        },
        {
          b: "p",
          t: "René Descartes (1596-1650) applique à la philosophie la rigueur des mathématiques, dont il renouvelle la pratique avec la géométrie analytique (*La Géométrie*, 1637, publiée avec le *Discours*). Le *Discours de la méthode* propose quatre règles : n'admettre pour vrai que ce qui est évident (règle d'**évidence**) ; diviser les difficultés en parties simples (**analyse**) ; conduire ses pensées par ordre, du plus simple au plus composé (**ordre**) ; faire des dénombrements si complets qu'on soit sûr de ne rien omettre (**dénombrement**). Les *Règles pour la direction de l'esprit* (rédigées vers 1628, publiées en 1701) disent que le savoir naît de deux actes seulement : l'**intuition**, vue immédiate d'une chose évidente, et la **déduction**, enchaînement d'évidences.",
        },
        {
          b: "p",
          t: "Où l'expérience trouve-t-elle sa place ? Elle n'est pas la source des vérités premières. Mais, dans la sixième partie du *Discours*, Descartes écrit que, quand on descend vers les conséquences particulières, la déduction ouvre souvent plusieurs explications possibles : les expériences servent alors à décider laquelle est la bonne. L'expérience vérifie, trie et départage ; elle ne produit pas le principe. Elle devient superflue quand l'évidence suffit : l'ensemble des raisonnements possibles contient celui des expériences possibles, et la raison seule sépare les expériences réellement possibles de celles qui ne le sont qu'en imagination.",
        },
        {
          b: "piege",
          titre: "Où placer Kant ?",
          t: "Certains manuels rangent Kant parmi les rationalistes. C'est discutable : Kant dépasse le clivage en unissant forme (la raison) et matière (l'expérience), et soutient que les pensées sans contenu sont vides, les intuitions sans concepts aveugles. On parle plutôt de **criticisme**. Seul le platonisme (croyance en une harmonie de la nature qui se reflète dans l'esprit) est une variante de rationalisme sans conteste. Voir la section sur Kant.",
        },
        {
          b: "h",
          t: "La cire : connaître par l'entendement seul",
        },
        {
          b: "p",
          t: "Dans la *Deuxième méditation* (*Méditations métaphysiques*, 1641), Descartes prend un morceau de cire d'abeille : on l'approche du feu, et toutes ses qualités sensibles (goût, odeur, couleur, figure, dureté, son) changent. Pourtant je juge que c'est la **même** cire.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les qualités sensibles de la cire varient entièrement quand elle fond.",
            "Pourtant l'identité de la cire demeure : c'est la même cire.",
            "Donc cette identité n'est saisie ni par les sens, ni par l'imagination (qui ne pourrait parcourir la variété infinie des figures que la cire peut prendre).",
            "Elle est donc saisie par l'entendement seul, par une « inspection de l'esprit ».",
          ],
        },
        {
          b: "p",
          t: "L'argument illustre que le sujet connaît l'objet autrement que par ce qu'il sent. L'objection **empiriste** est que l'identité jugée n'est qu'une habitude : nous associons les états successifs que nous avons observés, et le jugement d'identité résume cette expérience (voir Hume, plus bas). Descartes répondrait que ce qui est jugé, c'est un sujet permanent de variations possibles, dont aucune expérience finie ne peut épuiser la liste.",
        },
        {
          b: "h",
          t: "La véracité divine et le cercle cartésien",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce que je conçois clairement et distinctement est vrai, pourvu que Dieu, créateur de ma raison, ne me trompe pas.",
            "Dieu, parfait, ne trompe pas : la tromperie est une imperfection (*Méditations*, IV).",
            "Donc l'usage correct de la raison, attaché aux idées claires et distinctes, conduit à la vérité.",
          ],
        },
        {
          b: "p",
          t: "Antoine Arnauld a formulé l'objection du **cercle** (*Quatrièmes objections*, 1641) : je ne suis sûr de ce que je conçois clairement qu'après avoir prouvé que Dieu existe et ne trompe pas ; mais je prouve que Dieu existe en m'appuyant sur ce que je conçois clairement. La véracité de Dieu garantit la raison qui prouve Dieu. Descartes répond (dans ses *Réponses*) qu'il ne doute pas des évidences *pendant qu'il les voit* ; le doute ne revient que lorsqu'il ne fait plus que se souvenir d'avoir vu, et c'est à ce souvenir que Dieu vient donner garantie. Les commentateurs discutent encore la force de cette réponse.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La question de savoir si l'on peut garantir la fiabilité de nos facultés (le *ʿaql*, l'intellect, et le *ḥiss*, la perception) en s'appuyant sur Dieu, alors même que la preuve de Dieu les utilise, se retrouve en terre d'islam. Al-Ghazālī (m. 1111), dans *al-Munqidh min al-ḍalāl*, raconte une crise de doute qui frappe d'abord les données des sens, puis celles de la raison, et dont il dit avoir guéri non par un argument mais par une lumière (*nūr*) que Dieu jeta dans son cœur. Le contraste avec Descartes est net : Ghazālī ne prétend pas rendre la raison sûre par une démonstration. Pour la hiérarchie des connaissances et la réponse de Rāzī, voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "h",
          t: "Leibniz : des vérités de raison, un « je pense » qui ne suffit pas",
        },
        {
          b: "p",
          t: "Gottfried Wilhelm Leibniz (1646-1716) partage la confiance rationaliste, mais il corrige Descartes. Dans les *Méditations sur la connaissance, la vérité et les idées* (1684), il observe que le critère de la clarté et de la distinction ne suffit pas : on croit voir clairement ce qu'on ne voit que confusément ; il faut des définitions dont on puisse prouver que l'idée est possible. Il distingue les **vérités de raison**, nécessaires, dont le contraire implique contradiction (leur principe est la non-contradiction), et les **vérités de fait**, contingentes, qui reposent sur le principe de raison suffisante (*Monadologie*, 1714, §§ 31-37). Le « je pense » appartient pour lui aux vérités de fait premières, immédiatement connues par expérience interne : l'évidence qu'il donne n'est pas à elle seule le critère de toute vérité ; il faut les vérités de raison. Leibniz admet aussi des pensées dont nous n'avons pas conscience (les « petites perceptions », voir le chapitre « Leibniz : perception, conscience et petites perceptions » du domaine « Philosophie de l'esprit »).",
        },
        {
          b: "p",
          t: "Chez Descartes, selon la lecture que certains font de lui, la pensée et le monde ne sont réunis qu'après coup par un garant divin. Leibniz y répond par l'**harmonie préétablie** : le monde est tel que les représentations des substances s'accordent sans qu'aucune n'agisse sur l'autre, parce que Dieu les a créées accordées. Kant rejettera l'une et l'autre solution : voir plus bas.",
        },
        {
          b: "h",
          t: "L'innéisme : le Ménon, puis Leibniz contre Locke",
        },
        {
          b: "p",
          t: "Le détail des arguments sur l'innéité est repris au chapitre « Les sources du savoir : perception, raison, a priori et innéité ». On ne retient ici que les deux textes qui ont structuré la querelle entre rationalisme et empirisme.",
        },
        {
          b: "p",
          t: "Dans le *Ménon* (82b-85b), Socrate interroge un jeune esclave qui n'a jamais étudié la géométrie : comment doubler l'aire d'un carré ? Après deux essais faux, l'esclave comprend qu'il faut construire le nouveau carré sur la **diagonale** du premier. Le dialogue, qui a pour but de faire comprendre ce qu'est la réminiscence, donne l'argument suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Socrate, par de seules questions, amène l'esclave à trouver la solution.",
            "Il ne lui a rien enseigné : l'esclave n'avait aucune éducation mathématique.",
            "Prémisse cachée : on ne peut trouver que ce qu'on savait déjà, si l'on n'a ni expérience antérieure ni suggestion extérieure.",
            "Donc l'esclave possédait déjà ce savoir, qu'il retrouvait (réminiscence).",
          ],
        },
        {
          b: "p",
          t: "Objection classique : les questions de Socrate sont **guidantes** : elles contiennent déjà une partie de la réponse (« le double de quatre, est-ce huit ? »), et Socrate dessine des figures. Aristote donne une autre réponse à la question de l'origine des principes : ils ne sont ni innés ni dérivés d'un savoir antérieur, ils s'obtiennent par l'induction à partir de la sensation (*Seconds Analytiques*, II, 19). La source de ce passage se trompe en parlant du « théorème de Pythagore appliqué à la diagonale » : il s'agit du doublement du carré.",
        },
        {
          b: "p",
          t: "Dans les *Nouveaux essais sur l'entendement humain* (rédigés vers 1703-1705, publiés en 1765), Leibniz répond chapitre par chapitre à l'*Essai* de Locke. Il rejette l'image d'un esprit **table rase** : l'esprit est comme un **bloc de marbre veiné**, dont les veines dessinent d'avance la figure d'Hercule ; il faut du travail pour dégager cette figure, mais elle n'est pas pure indétermination. Les idées et les vérités nous sont innées comme **dispositions, inclinations, virtualités** et non comme actes. Exemple : l'idée de substance est innée, parce que l'esprit est naturellement disposé à rapporter des propriétés à des sujets. À la formule scolastique qu'il n'est rien dans l'intellect qui n'ait d'abord été dans les sens, il ajoute : *nisi ipse intellectus* (sauf l'intellect lui-même).",
        },
        {
          b: "retenir",
          t: [
            "Le rationalisme fait de la raison, de la déduction et des principes évidents la source du savoir ; l'expérience vérifie, départage, mais ne produit pas les principes.",
            "Descartes : méthode en quatre règles, cire (l'identité est saisie par l'entendement seul), véracité divine (que le cercle d'Arnauld menace).",
            "Leibniz : vérités de raison et de fait ; l'évidence du « je pense » ne suffit pas ; innéisme des dispositions (bloc de marbre veiné) contre la table rase.",
            "Le *Ménon* est un argument pour l'innéité qui suppose une prémisse cachée et que l'objection des questions guidantes affaiblit.",
          ],
        },
      ],
    },
    {
      id: "empirisme",
      titre: "Empirisme (Bacon, Locke, Hume)",
      blocs: [
        {
          b: "def",
          titre: "empirisme",
          t: [
            "Thèse selon laquelle toute connaissance provient essentiellement de l'**expérience**. En science, les connaissances progressent par accumulation d'observations dont on extrait, par le raisonnement inductif, des lois : on va du concret vers l'abstrait. L'**expérimentation** est la manipulation méthodique de l'expérience, et des données en nombre suffisant fournissent une base consensuelle à la communauté scientifique.",
            "Une précision : l'observation est elle-même un acte cognitif (une perception) ; changer sa compréhension du monde peut changer ce qu'on observe, au moins à l'état d'apparence. C'est la thèse de la **charge théorique de l'observation** (Norwood Russell Hanson, *Patterns of Discovery*, 1958 ; Thomas Kuhn, *La structure des révolutions scientifiques*, 1962), examinée dans le domaine « Philosophie des sciences ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Francis Bacon (1561-1626)", t: "*Novum Organum* (1620) : la science naît de l'observation ordonnée, non de la pure spéculation. Les « idoles » (de la tribu, de la caverne, du forum, du théâtre) sont les illusions de l'esprit qu'il faut écarter. Les rationalistes sont des araignées qui tissent de leur propre substance, les empiriques des fourmis qui amassent ; la méthode vraie est celle de l'abeille." },
            { titre: "John Locke (1632-1704)", t: "*Essai sur l'entendement humain* (1689) : pas d'idées innées ; toutes nos idées viennent de la **sensation** et de la **réflexion** (l'esprit qui s'observe lui-même). L'esprit est d'abord comme un papier blanc. Il distingue qualités premières (étendue, mouvement) et secondes (couleur, goût)." },
            { titre: "George Berkeley (1685-1753)", t: "*Traité des principes de la connaissance humaine* (1710) : être, c'est être perçu (*esse est percipi*). Il tire de l'empirisme un immatérialisme, ce qui montre que l'étiquette « empirisme » ne dit pas tout sur le réalisme ou l'idéalisme." },
            { titre: "David Hume (1711-1776)", t: "*Traité de la nature humaine* (1739-1740), *Enquête sur l'entendement humain* (1748) : voir plus bas." },
          ],
        },
        {
          b: "rem",
          titre: "Les ancêtres supposés",
          t: "Riopel relit après coup Anaximène de Milet (VIe siècle avant J.-C.) comme un ancêtre de l'empirisme, parce qu'il cherche un principe observable (l'air). La source donne pour Anaximène les dates d'Anaximandre (vers 610-546 avant J.-C.) ; Anaximène est un peu plus jeune (vers 586-526). Le rapprochement est rétrospectif, comme pour le rationalisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Source du savoir", t: "Rationalisme : la raison. Empirisme : l'expérience." },
            { titre: "Raisonnement", t: "Rationalisme : déduction, de l'abstrait au concret. Empirisme : induction, du concret à l'abstrait." },
            { titre: "Rôle de l'expérience", t: "Rationalisme : elle vérifie ou départage ce qui est déduit. Empirisme : elle est la source et le juge." },
            { titre: "Formule type", t: "Rationalisme : « la raison seule suffit à connaître l'essentiel ». Empirisme : « il n'est rien dans l'intellect qui ne vienne des sens »." },
          ],
        },
        {
          b: "h",
          t: "Trois variantes",
        },
        {
          b: "liste",
          items: [
            "**Sensualisme** : toutes les connaissances viennent des sensations (Étienne Bonnot de Condillac, *Traité des sensations*, 1754 : l'image de la statue qui s'éveille sens après sens).",
            "**Instrumentalisme** : une théorie est un outil d'action et de prévision, qui n'apprend rien de la réalité elle-même (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » du domaine « Philosophie des sciences »).",
            "**Matérialisme** (au sens de la source) : ce qui n'est pas expérience matérielle directe n'existe pas. Attention : le matérialisme au sens d'une thèse sur l'être (tout est matière) n'est pas une variante de l'empirisme ; la définition mêle les deux sens.",
          ],
        },
        {
          b: "h",
          t: "Hume : tout part d'impressions",
        },
        {
          b: "p",
          t: "David Hume (1711-1776), écossais, est d'abord connu comme philosophe (*Traité de la nature humaine*, 1739-1740 ; *Enquête sur l'entendement humain*, 1748 ; *Dialogues sur la religion naturelle*, posthume, 1779) et comme historien (*Histoire d'Angleterre*, 1754-1762) ; ses *Essais* contiennent des textes politiques, mais ce n'est pas l'essentiel de son œuvre. Kant dit que l'avertissement de Hume l'a tiré de son « sommeil dogmatique » (*Prolégomènes*, 1783).",
        },
        {
          b: "def",
          titre: "impressions et idées (Hume)",
          t: "Les perceptions de l'esprit sont de deux sortes. Les **impressions** (sensations, passions, émotions) sont vives et premières. Les **idées** en sont des copies plus pâles : la pensée et l'imagination reprennent, combinent et affaiblissent ce que les impressions ont donné. Une idée sans impression correspondante est suspecte : on ne peut en rendre compte.",
        },
        {
          b: "p",
          t: "Hume ajoute qu'une idée simple prise isolément n'est ni vraie ni fausse : la vérité et la fausseté appartiennent aux relations, aux jugements. Il distingue les **relations d'idées** (les mathématiques : vraies par la seule pensée, leur contraire est contradictoire) et les **questions de fait** (le soleil se lèvera demain : leur contraire reste concevable, elles reposent sur l'expérience et la causalité, *Enquête*, IV). Pour l'esprit, l'association des idées obéit à trois principes : la **ressemblance**, la **contiguïté** dans le temps ou l'espace, et la **causalité** (*Traité*, I, 1, 4). Hume les compare à une sorte d'attraction, comme la gravitation dans le monde physique, sans les rapporter à des « esprits animaux », notion de la physiologie cartésienne.",
        },
        {
          b: "p",
          t: "Deux conséquences, étudiées ailleurs. Le lien causal n'est pas perçu : on ne voit qu'une succession constante, que l'habitude transforme en attente (voir le chapitre « Induction, abduction, confirmation et probabilité » du domaine « Philosophie des sciences » pour le problème de l'induction, et « Causalité naturelle et divine, occasionnalisme » pour la causalité). Et le moi n'est pas observé : quand Hume se cherche, il ne trouve que des perceptions particulières ; l'esprit est un « faisceau de perceptions » (*Traité*, I, 4, 6).",
        },
        {
          b: "h",
          t: "Deleuze lecteur de Hume : constituer le sujet",
        },
        {
          b: "p",
          t: "Gilles Deleuze (1925-1995) donne de Hume une lecture influente (*Empirisme et subjectivité. Essai sur la nature humaine selon Hume*, 1953). Pour lui, l'**empirisme** est la doctrine selon laquelle toute connaissance vient de l'expérience, mais surtout celle de la **primauté du donné** : l'esprit n'est pas un sujet qui se donne le monde, il est **assujetti** aux principes de la nature humaine (association, habitude) qui le constituent à partir du donné. La rationalité n'est pas une propriété des idées ni du monde, mais du mécanisme psychique qui relie les idées ; on ne cherche pas pourquoi l'ordre des idées s'accorde avec l'ordre du monde. La philosophie est une théorie des synthèses opérées à partir du donné.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critique transcendantale (Kant)", t: "Plan d'analyse méthodiquement réduit, qui vise une certitude d'essence. La question est : *comment le donné se donne-t-il à un sujet ?* Le sujet est premier ; sa logique est constructive, sur un modèle mathématique." },
            { titre: "Critique empirique (Hume)", t: "Point de vue immanent, description fondée sur des hypothèses déterminables, sur un modèle physique. La question est : *comment le sujet se constitue-t-il dans le donné ?* Le sujet est un produit, un « faisceau de perceptions »." },
          ],
        },
        {
          b: "rem",
          t: "Deleuze reconnaît à Hume le mérite d'avoir dégagé le problème empirique sans le mêler au transcendantal ni au psychologique. Le plan d'analyse (le niveau de référence de l'enquête) est ici décisif : on ne répond pas de la même manière selon qu'on part d'un sujet donné ou qu'on explique la naissance du sujet. Le chapitre « Espace et temps de Hegel à Deleuze » du domaine « Philosophie de la nature » reprend Deleuze sous un autre angle.",
        },
        {
          b: "h",
          t: "Reid, Russell : le réalisme du sens commun",
        },
        {
          b: "p",
          t: "Thomas Reid (1710-1796), philosophe écossais du **sens commun**, répond à Hume. Dans l'*Enquête sur l'esprit humain d'après les principes du sens commun* (1764) et les *Essais sur les facultés intellectuelles de l'homme* (1785), il soutient que la « théorie des idées » partagée de Descartes à Hume (nous ne percevons que des idées, jamais les choses) mène au scepticisme ; il lui oppose un **réalisme perceptif** : nous percevons directement les choses, et certaines croyances (l'existence du monde extérieur, la causalité) sont des principes premiers de la nature humaine, que seul un philosophe prétend démontrer. Bertrand Russell (1872-1970) défend, dans *Problèmes de philosophie* (1912), un réalisme d'une autre facture : il tient l'existence d'objets indépendants de nous pour la meilleure hypothèse, et distingue la connaissance par accointance (*acquaintance* : directe, des données des sens) et la connaissance par description. Le recours au sens commun est repris, au XXe siècle, par G. E. Moore ; voir le chapitre « Scepticisme, doute et relativisme ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le Coran présente l'homme à la naissance comme dépourvu de savoir actuel et doté d'instruments pour connaître : وَٱللَّهُ أَخْرَجَكُم مِّنۢ بُطُونِ أُمَّهَٰتِكُمْ لَا تَعْلَمُونَ شَيْـًٔا وَجَعَلَ لَكُمُ ٱلسَّمْعَ وَٱلْأَبْصَٰرَ وَٱلْأَفْـِٔدَةَ (16:78), « Allah vous a fait sortir du ventre de vos mères, ne sachant rien, et Il vous a donné l'ouïe, les yeux et les cœurs. » Un autre verset engage la responsabilité de celui qui juge : وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِۦ عِلْمٌ إِنَّ ٱلسَّمْعَ وَٱلْبَصَرَ وَٱلْفُؤَادَ كُلُّ أُو۟لَٰٓئِكَ كَانَ عَنْهُ مَسْـُٔولًا (17:36), « Ne poursuis pas ce dont tu n'as pas connaissance : l'ouïe, la vue et le cœur, de tout cela il sera demandé compte. » Ces versets ne tranchent pas la querelle : l'absence de savoir actuel à la naissance est compatible avec des dispositions naturelles (la tradition parle de *fiṭra*, voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »), et le *fuʾād* est entendu par les commentateurs comme le cœur ou l'intellect. La tradition aristotélicienne arabe (Avicenne, Averroès) reprend, pour l'intellect en puissance, l'image de la tablette vierge. Le point commun de ces textes est de lier la connaissance à des facultés dont on répond.",
        },
        {
          b: "retenir",
          t: [
            "L'empirisme fait de l'expérience la source du savoir : Bacon (observation ordonnée), Locke (sensation et réflexion), Berkeley, Hume (impressions et idées).",
            "Chez Hume, les principes d'association sont la ressemblance, la contiguïté et la causalité (pas la non-contradiction) ; le moi n'est qu'un faisceau de perceptions.",
            "Deleuze oppose la critique transcendantale (le donné est donné à un sujet) à la critique empirique (le sujet se constitue dans le donné).",
            "Reid et Russell défendent un réalisme : on perçoit les choses, non seulement des idées.",
          ],
        },
      ],
    },
    {
      id: "kant",
      titre: "Kant et la révolution critique",
      blocs: [
        {
          b: "p",
          t: "Emmanuel Kant (1724-1804) fait de la question « à quelles conditions la connaissance est-elle possible ? » le centre de la philosophie. Sa *Critique de la raison pure* (1781, remaniée en 1787) cherche à établir ce que la raison peut et ne peut pas connaître. Il se situe entre le **dogmatisme rationaliste** (Leibniz, Wolff), qui croit pouvoir connaître les choses par la seule raison, et le **scepticisme empiriste** (Hume), qui ne voit dans la connaissance que des habitudes. Ne le range donc pas à côté de Descartes dans une même opposition à l'empirisme : Descartes est un rationaliste ; ce que Kant lui reproche, comme à Leibniz, c'est de laisser sans explication l'accord de la pensée et du monde étendu. Le lexique de ce vocabulaire (phénomène, noumène, catégories, entendement, aperception, jugement) est donné au chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance ».",
        },
        {
          b: "h",
          t: "Penser par soi-même : la minorité",
        },
        {
          b: "def",
          titre: "les Lumières (Kant, 1784)",
          t: "Dans « Qu'est-ce que les Lumières ? » (1784), Kant définit les **Lumières** comme la sortie de l'homme de sa **minorité**, dont il est lui-même responsable. La minorité est l'incapacité de se servir de son entendement sans la direction d'autrui ; elle est volontaire quand elle tient non à un manque d'entendement mais à un manque de résolution et de courage. La devise est *sapere aude* (« aie le courage de te servir de ton propre entendement »), formule empruntée à Horace. La « minorité » n'est donc ni l'âge ni un statut politique : c'est un état de la pensée.",
        },
        {
          b: "h",
          t: "La révolution copernicienne",
        },
        {
          b: "p",
          t: "Dans la préface de la seconde édition de la *Critique* (1787), Kant compare sa méthode à celle de Copernic. On admettait que la connaissance doit **se régler sur les objets** ; Kant propose d'essayer l'inverse : ce sont les objets, en tant que **phénomènes**, qui se règlent sur les formes de notre sensibilité et de notre entendement. Avant lui, penser était censé relier un esprit et un monde étendu, soit par un garant divin (Descartes), soit par une harmonie préétablie (Leibniz), soit par l'empreinte du monde sur l'esprit (les empiristes).",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « la connaissance se règle sur les objets » ; $q$ : « nous avons des connaissances a priori des objets (en mathématiques, dans les principes de la physique) ». Si la connaissance se réglait sur les objets, nous ne pourrions rien en savoir avant de les rencontrer ; or nous en savons quelque chose d'avance ; donc la connaissance ne se règle pas sur les objets. C'est un *modus tollens*, valide. L'hypothèse inverse explique, elle, comment un savoir *a priori* est possible.",
        },
        {
          b: "h",
          t: "A priori, a posteriori, analytique, synthétique",
        },
        {
          b: "def",
          titre: "connaissance a priori et a posteriori",
          t: "Une connaissance est **a priori** si elle est indépendante de toute expérience, **a posteriori** si elle est tirée de l'expérience. Les arguments et distinctions de fond (critique de la distinction, notion de nécessité) sont repris dans le chapitre « Les sources du savoir : perception, raison, a priori et innéité ».",
        },
        {
          b: "piege",
          titre: "Un a priori n'est pas un « avant » dans le temps",
          t: "Le mot suggère une antériorité chronologique, comme si l'on possédait ces connaissances avant toute expérience. Ce n'est pas le sens de Kant : l'a priori est une **condition de possibilité**, non un moment. Toute connaissance commence avec l'expérience, dit Kant, sans que toute en dérive (*Critique*, introduction). Une connaissance a priori est d'abord reconnue par sa **nécessité** et son **universalité** strictes.",
        },
        {
          b: "p",
          t: "Kant croise cette distinction avec une seconde, qui porte sur la forme du jugement : un jugement est **analytique** quand le prédicat est déjà contenu dans le concept du sujet (« les célibataires ne sont pas mariés ») : il explique sans étendre la connaissance ; il est **synthétique** quand le prédicat s'ajoute au sujet : il l'étend.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Analytique a priori", t: "« Tout corps est étendu. » Vrai par le sens des mots ; sans apport d'expérience." },
            { titre: "Synthétique a posteriori", t: "« Il pleut aujourd'hui à Laval. » Il ajoute une information qu'on tire de l'expérience." },
            { titre: "Synthétique a priori", t: "« 7 + 5 = 12 » ; « tout événement a une cause ». Ils étendent la connaissance, sans qu'aucune expérience ne les établisse : c'est l'objet même de la *Critique*." },
            { titre: "Analytique a posteriori", t: "La case vide : un jugement dont le prédicat serait déjà dans le concept du sujet n'a pas besoin de l'expérience pour être établi." },
          ],
        },
        {
          b: "ex",
          titre: "Pourquoi « 7 + 5 = 12 » est synthétique",
          t: "Le concept de « 7 + 5 » contient seulement l'idée de la réunion de deux nombres en un seul ; il ne contient pas le nombre 12. Pour arriver à 12, il faut sortir du concept et recourir à l'intuition (les doigts de la main, des points). Le jugement étend donc la connaissance (il est synthétique) et il est nécessaire et universel (il est a priori). Cette thèse est contestée : voir les critiques de la distinction analytique/synthétique dans le chapitre cité plus haut.",
        },
        {
          b: "h",
          t: "Les trois étages de la Critique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Esthétique transcendantale", t: "La science des formes **a priori de la sensibilité** : l'espace et le temps. Ils ne sont pas des choses ni des concepts tirés de l'expérience, mais les formes sous lesquelles un objet peut nous être donné. De là l'idée que la géométrie d'Euclide exprime notre manière de percevoir." },
            { titre: "Analytique transcendantale", t: "La science des concepts purs de l'**entendement** (les catégories, comme la causalité et la substance) et de leur usage légitime. Les catégories sans intuitions sont vides ; les intuitions sans concepts sont aveugles. Un jugement de connaissance exige les deux." },
            { titre: "Dialectique transcendantale", t: "L'étude des **illusions** de la raison quand elle s'applique à ce qui dépasse toute expérience : l'âme, le monde comme tout, Dieu. Elle produit des paralogismes et des antinomies." },
          ],
        },
        {
          b: "p",
          t: "Sur les antinomies, voir le chapitre « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies ». Pour la place de l'espace euclidien dans la géométrie après les géométries non euclidiennes, voir le chapitre d'introduction.",
        },
        {
          b: "h",
          t: "L'architectonique : la connaissance est un système",
        },
        {
          b: "p",
          t: "Pour Kant, les connaissances ne forment pas un agrégat (une « rhapsodie ») mais un **système** : la raison exige l'unité d'un tout dans lequel l'idée du tout précède et détermine la place de chaque partie (*Critique*, « Architectonique de la raison pure »). C'est une dimension que le rationalisme et l'empirisme négligent : la connaissance n'est pas une somme d'informations, mais un ordre rationnel. Le contraste avec Leibniz est net : Leibniz déduit du monde l'harmonie qu'y a mise un Dieu parfait ; Kant construit une rationalité systématique, où la raison pose ses conditions de connaissance au lieu de les trouver dans les choses.",
        },
        {
          b: "piege",
          titre: "Kant n'est pas indéterministe",
          t: "On lit parfois que Kant « ne croit pas que le monde soit déterminé ». C'est faux pour le monde des phénomènes, soumis au principe de causalité (la deuxième analogie de l'expérience). La liberté est pensée comme un postulat de la raison pratique et un possible du monde intelligible (c'est le sujet de la troisième antinomie).",
        },
        {
          b: "h",
          t: "La métaphysique est-elle une science ?",
        },
        {
          b: "p",
          t: "Sylvain Panis (*La démonstration dialectique*) propose de juger une position d'autant plus sérieuse qu'elle a été confrontée de façon exhaustive et rigoureuse à ses rivales. L'objection kantienne se présente ainsi : Kant a montré que la métaphysique dogmatique (Dieu, l'âme, la liberté) n'est pas une science, ni même une connaissance, bien que beaucoup de positions y aient été analysées et confrontées. La confrontation ne serait donc pas un critère de scientificité. Le critère de Panis est discuté dans le chapitre « Réfutabilité, démarcation et critique de la falsification » du domaine « Philosophie des sciences ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « confronter beaucoup de positions rivales suffit à faire d'une discipline une science » ; $q$ : « la métaphysique dogmatique est une science ». Valide (*modus tollens*) : si la prémisse $¬q$ (Kant) est vraie, $p$ est fausse. La discussion porte sur ce que Kant a réellement établi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réponse 1 : un concept de science trop exigeant", t: "Pour Kant, une science propre est un **système** de connaissances ordonné par des principes, aux conclusions d'une certitude apodictique (*Premiers principes métaphysiques de la science de la nature*, 1786), qui suit la « voie sûre d'une science » (préface de 1787), sans tâtonnement ni controverse. Ce concept est irréaliste en situation de finitude : il déprécierait aussi la physique actuelle, où les théories se disputent. Kant ne rejette pas la métaphysique parce que son objet n'est pas empirique (comme le fait Popper) : il admet des sciences non empiriques (mathématiques, logique)." },
            { titre: "Réponse 2 : c'est l'absence de critère, non de confrontation", t: "Kant écarte les théories métaphysiques parce qu'elles n'établissent aucune conclusion meilleure que leurs rivales : plusieurs positions contradictoires coexistent. L'indécidabilité vient de l'objet suprasensible, qui outrepasse toute expérience et ne reconnaît plus de pierre de touche empirique (préface de 1781)." },
            { titre: "Un résultat, non un échec", t: "Kant parvient à ce résultat par une confrontation rigoureuse des positions de la métaphysique dogmatique (la dialectique transcendantale) : la confrontation correcte n'est donc pas stérile, contrairement au « champ de bataille de conflits sans fin » que la métaphysique avait été. Le résultat est négatif (scepticisme à l'égard de la métaphysique dogmatique), mais c'en est un." },
          ],
        },
        {
          b: "p",
          t: "Ce résultat a deux versants positifs. (a) Dans la **raison théorique**, une métaphysique « critique » dégage les conditions a priori de l'expérience. (b) Dans la **raison pratique**, on peut *penser* Dieu, la liberté et l'immortalité sans prétendre les *connaître*, en s'appuyant sur la croyance : Kant écrit qu'il lui a fallu mettre de côté le savoir pour faire place à la croyance (préface de 1787). De là la *Métaphysique des mœurs*. La métaphysique pourrait alors devenir science au sens d'un système apodictique, sur le modèle de Wolff : principes bien établis, concepts clairs, preuves rigoureuses, pas de sauts. Panis y voit une confirmation de son critère : l'argumentation de Kant est d'autant plus prise au sérieux qu'elle se fonde sur une confrontation exhaustive.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Kant vise les preuves de l'existence de Dieu que la raison prétend établir : la dialectique transcendantale en examine trois (ontologique, cosmologique, physico-théologique). La première antinomie, qui prétend démontrer aussi bien que le monde a un commencement que l'inverse, touche l'argument du *ḥudūth* en théologie islamique (voir le chapitre « Création du monde : ḥudūth et qidam » du domaine « Philosophie de la nature »). Les théologiens répondent notamment que le raisonnement kantien suppose l'idéalisme transcendantal, que l'on peut refuser ; le débat reste ouvert. Un rapprochement est souvent fait avec al-Ghazālī, qui, dans *Tahāfut al-falāsifa* (fin du XIe siècle), soutient que les philosophes échouent, en métaphysique, à respecter les normes de la démonstration qu'ils proclament, mais cet auteur garde la révélation comme source, et non une croyance rationnelle : le rapprochement est à manier avec prudence.",
        },
        {
          b: "h",
          t: "S'orienter dans la pensée",
        },
        {
          b: "p",
          t: "Dans « Que signifie s'orienter dans la pensée ? » (1786), écrit dans la querelle du panthéisme entre Mendelssohn et Jacobi (le spinozisme supposé de Lessing), Kant prend l'image géographique : s'orienter, c'est retrouver les autres points à partir d'un seul, l'orient, ce qui exige le sentiment subjectif de la différence entre droite et gauche.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "S'orienter dans l'espace exige un principe subjectif de différenciation (droite et gauche).",
            "Par analogie, s'orienter dans la pensée, au-delà des limites de l'expérience, exige un principe subjectif : le **besoin de la raison**.",
            "Ce besoin autorise à admettre ce qu'on ne peut pas savoir (l'existence de Dieu comme objet d'une foi rationnelle, *Vernunftglaube*).",
            "Sans cette orientation, la raison tombe dans l'enthousiasme (*Schwärmerei*) ou dans l'incrédulité.",
          ],
        },
        {
          b: "p",
          t: "Objection : Kant aurait inventé l'a priori pour justifier un besoin subjectif de logique. Réponse : ce besoin n'est pas arbitraire, il est universel chez les êtres raisonnables, et il n'est pas la raison pour laquelle Kant défend l'a priori, qui s'établit par les arguments de la *Critique*. Reste un enthymème à expliciter : de « je ne puis savoir si Dieu existe » et « ma raison a besoin de l'admettre », on ne tire « je puis l'admettre » qu'en ajoutant qu'un besoin de la raison peut légitimer une hypothèse non démontrable.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Pour Kant, l'existence de Dieu n'est ni prouvée ni donnée par une révélation : elle est l'objet d'une foi rationnelle fondée sur la raison pratique. La théologie ashʿarite soutient une position différente : l'existence de Dieu est démontrable par le raisonnement (*naẓar*), qu'elle déclare obligatoire (voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). La discussion kantienne des limites de la raison est donc, pour le théologien, une objection à examiner, non un point de départ commun.",
        },
        {
          b: "h",
          t: "Le kantisme naturalisé et l'anthropomorphisme de la connaissance",
        },
        {
          b: "p",
          t: "Plusieurs scientifiques ont repris l'intuition kantienne en la plaçant dans la biologie. Konrad Lorenz, dans « La doctrine kantienne de l'a priori à la lumière de la biologie actuelle » (1941), soutient que les formes a priori sont a posteriori pour l'espèce : elles se sont constituées au cours de l'évolution. Le biologiste Antoine Danchin affirme qu'il n'existe pas de propriété mathématique qui ne soit conçue par un cerveau humain, et voit dans les jugements synthétiques a priori le reflet de notre constitution cérébrale et de contraintes précises.",
        },
        {
          b: "p",
          t: "Objection : si l'a priori est un produit contingent de l'évolution, il perd la **nécessité** qui le définissait chez Kant : les mathématiques sembleraient contingentes. On retrouve ici le vieux débat entre platonisme, naturalisme et formalisme sur la nature des mathématiques. Un kantien répond que la nécessité transcendantale se juge du point de vue de l'expérience possible, non de la biologie du connaisseur.",
        },
        {
          b: "def",
          titre: "anthropomorphisme de la connaissance",
          t: "Est **anthropomorphique** toute représentation dont la forme (catégories spatiales et temporelles, concept d'infini) dépend de la constitution humaine et non de l'objet. Jean Hamburger (1909-1992) range même le concept d'infini dans cette catégorie, faute de correspondant observable.",
        },
        {
          b: "p",
          t: "Dans la préface de *La philosophie des sciences aujourd'hui*, Jean Hamburger défend l'idée que la connaissance objective pure est impossible : l'homme voit le monde à travers les lunettes de son esprit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "De Hume à Kant et aux épistémologues contemporains, l'opinion est quasi unanime que le sujet connaissant structure ce qu'il connaît.",
            "Kant : l'espace euclidien est une forme de notre intuition (*Critique de la raison pure*, 1781).",
            "Nietzsche, dans « Vérité et mensonge au sens extra-moral » (1873, publié en 1896, recueilli dans *Le Livre du philosophe*) : définir le mammifère, puis dire d'un chameau « voici un mammifère », produit une vérité de valeur limitée, anthropomorphique de part en part.",
            "Donc toute connaissance est relative à l'homme.",
          ],
        },
        {
          b: "p",
          t: "Dans la même ligne, Hamburger soutient que la « réalité » n'est qu'une synthèse humaine approximative : selon le regard, l'objet apparaît sous des formes distinctes qui ne coïncident pas, et les raisons s'accumulent pour y voir un fait de nature (non une ignorance passagère) ; l'espoir d'apercevoir l'objet en soi, indépendamment de notre approche, serait donc vain. Il rapproche cela des anciens textes philosophiques (idéalisme, Kant), mais le scientifique en fait selon lui un événement vécu.",
        },
        {
          b: "piege",
          titre: "Formulé par l'homme, donc faux ?",
          t: "La conclusion confond deux choses : une connaissance **formulée par l'homme** (avec des concepts humains) n'est pas forcément **fausse**. La relativité à l'homme n'empêche pas qu'une connaissance soit vraie de la réalité : il faut distinguer la vérité d'un énoncé et le chemin par lequel on y accède (voir, dans le chapitre d'introduction, « L'origine d'un énoncé ne décide pas de sa vérité »). La thèse de Hamburger sur la « réalité » est aussi discutée : le réalisme scientifique conteste qu'on puisse conclure de la pluralité des approches à l'inaccessibilité du réel.",
        },
        {
          b: "rem",
          t: "Jean Leray, citant Hamburger (*La Raison et la Passion*), note que l'on atteint des paliers de connaissance admirables et efficaces, mais que les interrogations se multiplient, et que nul n'atteint le point d'arrivée idéal où tout serait éclairci : d'où un juste orgueil, une nécessaire modestie et la nostalgie des rêves d'antan. Cette modestie rejoint la thèse de la finitude (voir le chapitre « Finitude cognitive et faillibilisme »).",
        },
        {
          b: "retenir",
          t: [
            "Kant retourne la question : la connaissance a priori n'est possible que si les objets, comme phénomènes, se règlent sur les formes de notre sensibilité et de notre entendement.",
            "A priori ne veut pas dire « avant dans le temps » mais « indépendant de l'expérience » (nécessaire et universel) ; « 7 + 5 = 12 » est synthétique a priori.",
            "La métaphysique dogmatique est exclue de la science par l'absence de critère décisif sur l'objet suprasensible, non par le défaut de confrontation ; Kant laisse un usage pratique (foi rationnelle).",
            "Le kantisme naturalisé (Lorenz, Danchin, Hamburger) pose le problème de la nécessité de l'a priori ; « formulé par l'homme » ne veut pas dire « faux ».",
          ],
        },
      ],
    },
    {
      id: "hegel",
      titre: "Hegel et le savoir absolu",
      blocs: [
        {
          b: "p",
          t: "Georg Wilhelm Friedrich Hegel (1770-1831) hérite de Kant et refuse sa limite. Dans la *Phénoménologie de l'esprit* (1807), il décrit la conscience qui s'éprouve elle-même et se corrige en passant d'une figure à l'autre, jusqu'au **savoir absolu**, où la différence entre le savoir et son objet est dépassée.",
        },
        {
          b: "def",
          titre: "savoir absolu",
          t: [
            "Dernière figure de la *Phénoménologie de l'esprit* : le moment où l'esprit sait que son objet est son propre concept et que lui-même s'est produit à travers les figures précédentes. Le **savoir absolu** est un savoir **philosophique** (non l'omniscience ni un savoir de tous les faits) : il comprend le mouvement par lequel le vrai se produit.",
            "Pour Hegel, « le vrai est le tout » (préface de 1807) : la vérité n'est pas un résultat posé d'emblée, mais un **processus** qui se produit dans le temps, avec ses étapes. Elle ne s'obtient pas par illumination.",
          ],
        },
        {
          b: "p",
          t: "Cette conception s'oppose à une **révélation immédiate** et à l'**intuition** de l'absolu, que Hegel reproche à son ami Schelling : saisir l'absolu d'un coup, sans médiation, serait « la nuit où toutes les vaches sont noires », car on y efface toutes les différences. Il faut parcourir le chemin.",
        },
        {
          b: "h",
          t: "Contre la limite kantienne",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Kant pose une limite à la connaissance : la chose en soi, qu'on ne peut connaître.",
            "Mais savoir qu'une limite est une limite, c'est déjà l'avoir dépassée en pensée (*Encyclopédie des sciences philosophiques*, § 60).",
            "Donc la limite est incohérente : elle suppose qu'on sache ce qui est au-delà pour dire qu'on ne le sait pas.",
            "L'esprit doit donc se déployer sans extériorité absolue.",
          ],
        },
        {
          b: "p",
          t: "Hegel ajoute une objection de méthode : dans l'introduction de la *Phénoménologie* et dans l'*Encyclopédie* (§ 10), il compare le projet kantien d'examiner la faculté de connaître *avant* de connaître à celui qui ne voudrait pas se mettre à l'eau avant de savoir nager. La conscience peut se tester elle-même : elle compare son savoir et son objet, tous deux « à elle » ; quand ils ne s'accordent pas, c'est le savoir qui change, et l'objet avec lui. Ce mouvement, qu'elle exerce sur elle-même, s'appelle l'**expérience**.",
        },
        {
          b: "p",
          t: "Un kantien répond à Hegel qu'on peut *penser* un au-delà sans le *connaître* : Kant précise lui-même, dans la préface de 1787, que l'on peut penser des objets qu'on ne peut connaître. Penser la limite n'est donc pas la franchir. Le débat est ancien ; il porte sur le statut de cette pensée de l'inconnaissable.",
        },
        {
          b: "piege",
          titre: "Thèse, antithèse, synthèse n'est pas de Hegel",
          t: "La triade « thèse, antithèse, synthèse » est généralement attribuée à Hegel. Il ne s'en sert presque jamais pour décrire sa méthode : elle vient de Fichte et fut popularisée au XIXe siècle par Heinrich Chalybäus. Le mouvement hégélien est celui de la négation déterminée et de son dépassement (*Aufhebung*). Sa méthode est discutée au chapitre « La démonstration dialectique et la rationalité ».",
        },
        {
          b: "p",
          t: "Objections courantes : le système achevé s'accorde mal avec la thèse de la **finitude** (voir le chapitre « Finitude cognitive et faillibilisme ») ; Kierkegaard (*Post-scriptum aux Miettes philosophiques*, 1846) soutient que le système est impossible pour un être qui existe. Les défenseurs de Hegel répondent que le savoir absolu est rétrospectif : il comprend ce qui est advenu, sans prétendre prévoir.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "On oppose parfois Hegel à la position islamique de la révélation comme vérité donnée (*waḥy*). L'opposition est moins simple qu'il n'y paraît. Hegel critique le savoir immédiat de Schelling et de Jacobi, non la révélation comme telle : il reconnaît dans la « religion révélée » un moment de l'esprit, dont la philosophie donne le concept. Dans la perspective islamique, le *waḥy* est transmis aux prophètes par Dieu, en dehors de la production humaine du savoir ; la raison y a un rôle : examiner la véracité de celui qui l'apporte et comprendre ce qui est transmis (voir le chapitre « Témoignage, miracle et preuves de la prophétie en islam »). La question de savoir si la vérité se produit dans l'histoire ou est donnée par Dieu oppose ainsi deux conceptions de l'origine, non deux doctrines symétriques du savoir.",
        },
        {
          b: "retenir",
          t: [
            "Le savoir absolu n'est pas l'omniscience : c'est le savoir philosophique où l'opposition du savoir et de son objet est dépassée.",
            "Hegel objecte à Kant que connaître une limite, c'est déjà être au-delà ; Kant répond que penser n'est pas connaître.",
            "La triade thèse-antithèse-synthèse n'est pas la formule de Hegel.",
          ],
        },
      ],
    },
    {
      id: "constructivisme",
      titre: "Constructivisme (Piaget, Vico, radical et trivial)",
      blocs: [
        {
          b: "p",
          t: "Le mot « constructivisme » désigne des choses très différentes. Le constructivisme **mathématique** (n'accepter comme preuve que ce qu'on construit en un nombre fini d'étapes) relève de la logique : voir le chapitre « Prouver, c'est construire » de la logique intuitionniste. Le constructivisme **social** (les faits sont produits par des pratiques sociales) et la typologie générale des trois constructivismes sont présentés au chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » du domaine « Philosophie des sciences ». On s'occupe ici de la thèse sur la **connaissance** elle-même, et de ses deux versions, psychologique et pédagogique.",
        },
        {
          b: "def",
          titre: "constructivisme (théorie de la connaissance)",
          t: [
            "Les représentations, les connaissances et les catégories sont des **produits de l'entendement humain**, construits par le sujet en interaction avec les objets. Le constructivisme se rapproche de l'instrumentalisme et du pragmatisme, rapprochement dont les contours restent flous.",
            "En **psychologie**, le développement intellectuel est une construction permanente, par stades, à travers l'interaction du sujet et des objets (Piaget). En **pédagogie**, les apprenants reconstruisent leurs connaissances à partir de situations-obstacles choisies par l'enseignant. Dans les deux cas, ne le confonds pas avec le constructivisme mathématique : même mot, autre sens.",
          ],
        },
        {
          b: "h",
          t: "Vico : le vrai et le fait",
        },
        {
          b: "histoire",
          titre: "Giambattista Vico",
          t: "Giambattista Vico (1668-1744), dans *De antiquissima Italorum sapientia* (1710), formule le principe *verum et factum convertuntur* : le vrai et le fait sont convertibles. On ne connaît véritablement que ce qu'on a produit : Dieu connaît le monde parce qu'il l'a fait ; l'homme connaît les mathématiques parce qu'il en construit les objets. Dans la *Science nouvelle* (1725, remaniée en 1744), Vico étend le principe à l'histoire humaine, que les hommes ont faite, et qui est donc connaissable par eux, à la différence de la nature.",
        },
        {
          b: "p",
          t: "Le principe a été repris dans les débats sur l'intelligence artificielle : comprendre l'esprit, ce serait le construire. Objection : on peut **fabriquer sans comprendre**. Un réseau de neurones entraîné produit des résultats que ses concepteurs ne savent pas expliquer. La convertibilité ne vaut donc que si « faire » signifie maîtriser ce que l'on fait. Elle diffère aussi de l'idée de vérifacteur, où la vérité dépend de ce qui existe : voir le chapitre « Ce qui rend vrai » de la logique des vérifacteurs. Chez Vico, c'est la production qui fonde la vérité ; chez le partisan du vérifacteur, c'est l'être.",
        },
        {
          b: "h",
          t: "Piaget : l'épistémologie génétique",
        },
        {
          b: "p",
          t: "Jean Piaget (1896-1980), psychologue et épistémologue suisse, fonde l'**épistémologie génétique** : étudier comment l'enfant construit ses connaissances pour répondre à des questions d'épistémologie (*Introduction à l'épistémologie génétique*, 1950). Sa thèse refuse à la fois l'empirisme (la connaissance ne copie pas simplement les objets) et l'apriorisme (les structures ne sont pas toutes données d'avance) : elles sont **construites**, par une adaptation où le sujet **assimile** les objets à ses schèmes et **accommode** ses schèmes aux objets, vers un équilibre de plus en plus stable (*l'équilibration*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sensori-moteur (jusqu'à environ 2 ans)", t: "L'enfant connaît par ses actions et ses perceptions. Cette période comporte six sous-stades." },
            { titre: "Préopératoire (environ 2 à 7 ans)", t: "L'enfant manie des représentations, mais sans opérations réversibles." },
            { titre: "Opératoire concret (environ 7 à 11 ans)", t: "Il raisonne sur des objets manipulables (conservation, classement)." },
            { titre: "Opératoire formel (dès 11-12 ans)", t: "Il raisonne sur des hypothèses abstraites : c'est le **quatrième** stade." },
          ],
        },
        {
          b: "piege",
          titre: "Un « sixième stade » ?",
          t: "Une source place l'opération sur hypothèses abstraites au « sixième stade ». C'est une confusion : Piaget distingue **quatre** grandes périodes, et c'est la période sensori-motrice qui compte six sous-stades. Les âges donnés sont des repères, non des seuils.",
        },
        {
          b: "p",
          t: "Avec Rolando Garcia (*Psychogenèse et histoire des sciences*, 1983), Piaget soutient que les mêmes mécanismes de construction se retrouvent dans l'histoire des sciences et dans le développement de l'enfant : un **fait** est toujours le résultat d'une composition entre ce que fournissent les objets et ce que construit le sujet. Cette idée met en cause la possibilité d'obtenir toujours des relations purement objectives. Thomas Kuhn dit avoir été marqué par la lecture de Piaget. En 1975, à Royaumont, Piaget a débattu de l'innéité avec Noam Chomsky, qui défendait des structures du langage largement innées (voir le chapitre « Langage, pensée, cognition et traduction » du domaine « Philosophie du langage »).",
        },
        {
          b: "h",
          t: "Constructivisme trivial et constructivisme radical",
        },
        {
          b: "def",
          titre: "constructivisme trivial et constructivisme radical",
          t: [
            "Le **constructivisme trivial** soutient que le savoir ne se transmet pas passivement : il est construit activement par le sujet. Presque tout le monde, aujourd'hui, l'admet : voilà pourquoi l'adjectif.",
            "Le **constructivisme radical** (Ernst von Glasersfeld, 1917-2010 ; Larochelle et Désautels, *Autour de l'idée de science*, 1992) y ajoute que la **cognition est une fonction adaptative** : elle organise l'expérience du sujet et ne découvre pas une réalité ontologique. Un savoir n'est pas vrai parce qu'il reproduit le réel, mais **viable** parce qu'il convient, c'est-à-dire qu'il réussit dans l'expérience.",
          ],
        },
        {
          b: "p",
          t: "L'image qu'on emploie est celle de la **clé et de la serrure** : le savoir convient à la réalité comme une clé à une serrure. La convenance (l'adéquation fonctionnelle) s'applique à la clé : je puis la décrire sans décrire la serrure. Le savoir ne **reproduit** pas la réalité, il lui est seulement **adapté**. Les constructivistes ne nient pas une réalité ultime, ils soutiennent qu'on ne peut pas la connaître.",
        },
        {
          b: "p",
          t: "Deux objections. D'abord, **plusieurs clés** peuvent ouvrir une même serrure : le succès ne désigne pas une seule théorie (sous-détermination). Ensuite, une clé qui ouvre n'est **pas n'importe laquelle** : la serrure contraint. Les constructivistes concèdent le second point : la réalité se manifeste comme résistance, qui élimine les constructions inviables. Reste que cette résistance, par hypothèse, ne nous apprend pas ce qu'est le réel, ce que le réaliste juge insuffisant.",
        },
        {
          b: "p",
          t: "Dans le même esprit, on propose de viser non des connaissances « vraies », mais des connaissances **fiables, faisables, possibles**, non plus démontrées mais **argumentées**, donc constructibles et reproductibles : le chercheur ne connaît pas de « choses en soi ». Objection à présenter : si l'on renonce à la vérité comme correspondance, comment juger entre deux théories fiables ? Le constructiviste répond par la viabilité et la discussion, ce qui rejoint l'acceptabilité rationnelle (voir le chapitre « L'acceptabilité rationnelle : vraisemblance et critère de préférence ») ; le défenseur de la correspondance répond que cette norme est insuffisante (voir « Savoir, croyance, vérité : définir la connaissance » et, dans la logique, « Le vrai et le réel dans la tradition islamique »).",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le théologien qui affirme des connaissances **certaines** (*yaqīn*) sur le monde et sur Dieu s'appuie sur la correspondance : la proposition est vraie quand elle s'accorde à ce qu'il en est (*muṭābaqa*). Le constructivisme radical lui oppose que le savoir est seulement viable. La réponse suppose de distinguer la viabilité, qui définit la réussite d'un savoir, et la vérité, qui définit son rapport au réel : les deux notions ne coïncident pas, et c'est la seconde qu'engage le *yaqīn*. Cette discussion ne dispense pas d'examiner les arguments des constructivistes ; elle montre que l'enjeu est la notion de vérité, non la rigueur du raisonnement.",
        },
        {
          b: "retenir",
          t: [
            "Constructivisme : les structures de la connaissance sont construites par le sujet en interaction avec les objets ; à ne pas confondre avec le constructivisme mathématique.",
            "Vico : le vrai et le fait sont convertibles ; Piaget : épistémologie génétique, quatre grands stades, assimilation et accommodation.",
            "Trivial : le savoir est construit activement. Radical : la cognition est adaptative et ne découvre pas le réel ; un savoir est viable, non vrai par reproduction.",
          ],
        },
      ],
    },
    {
      id: "quine",
      titre: "Épistémologie naturalisée de Quine",
      blocs: [
        {
          b: "p",
          t: "La naturalisation de l'épistémologie est présentée dans le domaine « Philosophie des sciences » (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » pour le contexte : Cercle de Vienne, Carnap, objection de normativité). On la considère ici comme une **thèse sur la connaissance** : que reste-t-il d'une théorie de la connaissance quand on renonce à un fondement ?",
        },
        {
          b: "def",
          titre: "épistémologie naturalisée",
          t: [
            "Thèse de Willard Van Orman Quine (1908-2000), « Epistemology Naturalized » (1969, recueilli dans *Relativité de l'ontologie et autres essais*) : l'étude de la connaissance devient un **chapitre de la psychologie empirique** (donc des sciences naturelles) : on explique comment, à partir de stimulations de ses récepteurs sensoriels, un sujet construit une théorie du monde, au lieu de chercher un fondement a priori.",
            "Elle abandonne le « rêve cartésien » d'une fondation de la certitude scientifique plus solide que la méthode scientifique elle-même.",
          ],
        },
        {
          b: "p",
          t: "On dit parfois que Quine est l'héritier du positivisme logique et de la philosophie analytique. L'expression est à nuancer : Quine a rompu avec le positivisme logique en critiquant ses dogmes (« Deux dogmes de l'empirisme », 1951) ; il en **prolonge l'empirisme** en refusant l'idée d'une philosophie qui s'isolerait des explications scientifiques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chercher un fondement certain à la science (le rêve cartésien) a échoué : comme le montre Hume, aucune généralisation n'est certaine.",
            "La tentative de reconstruire la science à partir de données sensorielles et de logique (Carnap, *La construction logique du monde*, 1928) a échoué : les énoncés scientifiques ne se traduisent pas un à un en énoncés d'observation.",
            "Les énoncés n'ont pas de conséquences empiriques propres : ils les ont en bloc (holisme de Duhem et Quine).",
            "Donc l'épistémologie ne peut être une instance normative extérieure à la science ; le plus raisonnable est d'étudier la science comme un phénomène naturel.",
            "La circularité qui en résulte n'est pas vicieuse : l'épistémologie est contenue dans la science naturelle (un chapitre de la psychologie), et la science naturelle est contenue dans l'épistémologie (elle est le sujet qu'on étudie).",
          ],
        },
        {
          b: "h",
          t: "Où se loge l'objection",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perte de la norme (Kim, Putnam)", t: "Jaegwon Kim (« What Is Naturalized Epistemology ? », 1988) soutient qu'une épistémologie sans norme de justification n'est plus de l'épistémologie ; l'objection et la réponse « technologique » de Quine sont exposées dans le chapitre cité plus haut. Hilary Putnam (« Why Reason Can't Be Naturalized », 1982) la prolonge : on ne naturalise pas la raison, car pour évaluer les théories il faut déjà des normes." },
            { titre: "Un naturalisme réformé (Goldman)", t: "Alvin Goldman (« What Is Justified Belief ? », 1979) garde la norme : une croyance est justifiée si elle est produite par un processus fiable, et la psychologie peut dire quels processus le sont. La naturalisation devient une aide à l'évaluation, non une disparition." },
            { titre: "Dépendance sémantique (Barreau)", t: "Hervé Barreau remarque que la psycholinguistique dont Quine emprunte les outils s'appuie sur le sens que les locuteurs donnent à leur langage. En science, ces locuteurs sont les experts de chaque discipline : l'épistémologie devient prisonnière des disciplines qu'elle devait surveiller (erreurs, abus de langage, transgressions de frontière)." },
          ],
        },
        {
          b: "h",
          t: "La généralisation de Panis : réduire la validité à la description",
        },
        {
          b: "p",
          t: "Sylvain Panis généralise l'argument : toute **prétention à la validité** (la vérité, mais aussi la justesse normative et la sincérité) pourrait être calquée sur les sciences empiriques. Elle serait réduite à la description fondée sur les stimulations des récepteurs : l'épistémologie découvrirait comment la science se développe et s'apprend en réalité ; la morale décrirait les comportements moraux au lieu de les fonder. Il propose quatre objections (la prétention à la validité est étudiée au chapitre « La prétention à la validité et à l'universalité »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le choix est partial** : rien ne justifie de prendre les seules sciences empiriques pour étalon. Les mathématiques, la logique formelle, la pragmatique formelle produisent aussi un savoir faillible mais convaincant.",
            "**La preuve réflexive fonde plus solidement que l'observation** : réfuter une thèse par ses propres présupposés fonde les propositions de façon relativement solide, y compris sur le monde effectif. Le principe de non-contradiction étant aujourd'hui irréfutable, on peut penser que le monde effectif lui est soumis (Vittorio Hösle ; Bernard d'Espagnat, *Traité de physique et de philosophie*, 2002). Si l'on devait choisir une seule procédure, ce serait celle-là (voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »).",
            "**Décrire présuppose des concepts normatifs.** Observer les procédés d'acquisition des connaissances suppose de savoir distinguer connaissances et opinions fausses ; se référer à ce que dit la communauté scientifique suppose de distinguer science et pseudo-science ; observer les comportements moraux suppose de distinguer le moral de l'amoral. Une validité réduite à la description limiterait la qualité des descriptions elles-mêmes.",
            "**La réduction ne résout pas le conflit avec la finitude** : « Cette table est verte » prétend autant à l'acceptation universelle que « Il ne faut pas mentir ». Toute proposition, descriptive ou normative, prétend à l'acceptation par tout être rationnel, en tout lieu et en tout temps ; la restreindre à la description ne diminue pas la prétention.",
          ],
        },
        {
          b: "rem",
          t: "La distinction entre scientifiques et pseudo-scientifiques est elle-même difficile à tracer ; Panis préfère une définition purement conventionnelle de « science », dans la ligne de Popper, qui présente son critère de démarcation comme une proposition de convention (*Logique de la découverte scientifique*). Il retient pourtant l'idée de s'inspirer de l'adaptation réussie des sciences empiriques à la finitude, à condition de tenir compte de tous leurs aspects et de ne pas réduire l'argumentation à la solution qu'elles proposent.",
        },
        {
          b: "retenir",
          t: [
            "Quine : renoncer au rêve cartésien et faire de l'épistémologie un chapitre de la psychologie ; la circularité est assumée (contenance réciproque).",
            "Objection principale : la perte de la norme (Kim, Putnam) ; Goldman garde la norme par la fiabilité ; Barreau y voit une dépendance envers les experts des disciplines.",
            "Panis : la description présuppose des normes, les sciences empiriques ne sont pas le seul étalon, la preuve réflexive fonde mieux, et la validité reste universelle même pour l'énoncé descriptif.",
          ],
        },
      ],
    },
    {
      id: "phenomenologie",
      titre: "Phénoménologie et monde de la vie",
      blocs: [
        {
          b: "p",
          t: "Edmund Husserl (1859-1938), venu des mathématiques, fonde la **phénoménologie** : une description rigoureuse de la façon dont les choses apparaissent à la conscience, qui entend retourner « aux choses mêmes ». Le domaine « Philosophie de l'esprit » (chapitre « Conscience, qualia et phénoménologie ») traite de la conscience ; le domaine « Philosophie des sciences » reprend l'appel de Husserl à une refondation des sciences (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »). On suit ici les thèmes qui touchent à la théorie de la connaissance, d'après l'exposé de Hervé Barreau.",
        },
        {
          b: "h",
          t: "Du psychologisme à la réduction",
        },
        {
          b: "p",
          t: "Dans les *Recherches logiques* (1900-1901), Husserl dénonce le **psychologisme** : la thèse qui réduit les lois de la logique à des lois psychologiques, c'est-à-dire à des régularités de la pensée telle qu'elle se déroule. Les lois logiques sont idéales, universelles et valent indépendamment de la façon dont nous pensons. Dans les *Idées directrices pour une phénoménologie* (1913), il introduit la **réduction** ou *épochè* transcendantale. Les *Méditations cartésiennes* (conférences données à Paris en 1929, publiées en français en 1931) décrivent un « nouveau cartésianisme » : un ego transcendantal qui s'ouvre à l'intersubjectivité.",
        },
        {
          b: "def",
          titre: "épochè",
          t: "La mise entre parenthèses de la **thèse naturelle** (la croyance spontanée que le monde existe indépendamment de nous), pour décrire les choses telles qu'elles se donnent. Husserl ne nie pas l'existence du monde et n'en doute pas, à la différence du doute cartésien : il **suspend** sa position, en s'abstenant de la faire intervenir, ce qui rapproche le geste, par la forme, du doute sceptique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réduction chez les positivistes", t: "Ramener un énoncé ou un concept à des énoncés plus élémentaires (observationnels), ou une science à une autre (le physicalisme réduit les sciences à la physique)." },
            { titre: "Réduction chez Husserl", t: "Mettre entre parenthèses la croyance naturelle à l'existence du monde, pour retourner aux phénomènes tels qu'ils se donnent." },
          ],
        },
        {
          b: "piege",
          titre: "Un mot, deux sens opposés",
          t: "« Réduire » veut dire, chez les positivistes, **ramener à plus simple** et, chez Husserl, **suspendre une croyance**. Dans un cas on cherche à éliminer ce qui n'est pas élémentaire ; dans l'autre on conserve tout, sous une autre attitude. La confusion des deux produit des contresens sur la phénoménologie.",
        },
        {
          b: "h",
          t: "Sous le jugement : l'expérience prédicative",
        },
        {
          b: "p",
          t: "Dans *Logique formelle et logique transcendantale* (1929), Husserl cherche, « au-dessous du jugement », l'ordre de l'expérience et l'origine de l'ordre prédicatif. *Expérience et jugement. Recherches sur la généalogie de la logique* (1939, publié après sa mort par Ludwig Landgrebe) développe cette généalogie : avant tout acte de juger se forment des sens par **genèse passive** (associations, synthèses qui s'accomplissent sans acte actif du sujet). La *doxa*, la croyance du monde, est antérieure à l'*epistèmè*, au savoir qui juge et démontre ; elle apparaît comme une croyance originaire (*Urdoxa*). Un monde primordial fait corps avec la vie. Paul Ricœur a présenté cette enquête dans *À l'école de la phénoménologie* (1986).",
        },
        {
          b: "p",
          t: "Pour la théorie de la connaissance, la thèse a un enjeu précis : la logique et la science supposent une expérience préalable, et la question de l'origine des concepts logiques ne peut se traiter sans cette couche prédicative. On retrouve la distinction entre doxa et epistèmè présentée au chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance », avec un renversement : la doxa n'est plus seulement ce qui est à dépasser, c'est aussi le sol de ce qui dépasse.",
        },
        {
          b: "h",
          t: "Le monde de la vie",
        },
        {
          b: "def",
          titre: "monde de la vie (Lebenswelt)",
          t: [
            "Le monde de l'expérience **prescientifique** quotidienne, toujours déjà donné, sur lequel reposent la science et ses idéalisations (Husserl, *La crise des sciences européennes et la phénoménologie transcendantale*, 1936).",
            "Selon Husserl, la science galiléenne de la nature, qui mathématise le monde, est comme un **vêtement d'idées** jeté sur le monde de la vie : on le prend à tort pour l'être vrai. Le retour au monde de la vie ne rejette pas la science, il en rappelle le sol.",
          ],
        },
        {
          b: "p",
          t: "Barreau ajoute que ni Galilée, ni Descartes, ni Hume, ni Kant n'ont exploré ce monde, et que l'explorer exige une réduction phénoménologique de la science galiléenne de la nature. Il s'agit de décrire le monde dans lequel les sciences prennent leur sens, non de les corriger : c'est une tâche **d'origine**, non de preuve.",
        },
        {
          b: "h",
          t: "Vers une phénoménologie de la vie",
        },
        {
          b: "p",
          t: "Barreau choisit de prolonger la phénoménologie en deux directions. La première ne peut se réclamer de Husserl : Michel Henry (1922-2002, *L'essence de la manifestation*, 1963 ; *C'est moi la vérité*, 1996) et Maurice Merleau-Ponty (1908-1961, *Phénoménologie de la perception*, 1945) en sont des continuateurs.",
        },
        {
          b: "def",
          titre: "vécu et vivant",
          t: "Le **vécu** (*Erlebnis*) est ce dont on a l'expérience consciente, les qualités éprouvées. Le **vivant** est le processus vital (organisme, métabolisme, régulation) qui rend possible tout vécu. Thèse de Barreau : les racines de nos connaissances sont dans le vivant, non seulement dans le vécu.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le vécu livre des qualités, non la manière dont ces qualités nous touchent et nous instruisent.",
            "Cette manière tient à notre condition de vivants.",
            "Donc la source des connaissances est la vie elle-même (humaine, animale, végétale).",
          ],
        },
        {
          b: "p",
          t: "La seconde direction est une phénoménologie de la **culture**. Husserl reprend la définition traditionnelle de l'homme comme « animal rationnel » (*zôon logikon*, en arabe *ḥayawān nāṭiq*, voir le chapitre « La définition » de la logique arabe classique pour la définition par genre et différence). Les réalisations de la culture, selon Barreau, s'orientent selon des dimensions constantes, mais tendent au progrès, ce qui rapproche la démarche de l'anthropologie culturelle. Il distingue cinq tâches de l'homme dans la culture :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Technique", t: "Se nourrir, se vêtir, se loger, communiquer." },
            { titre: "Science et philosophie", t: "Déterminer sa place dans l'Univers." },
            { titre: "Art", t: "Rendre cette place sensible." },
            { titre: "Morale et politique", t: "Établir la concorde entre proches, la confiance entre semblables." },
            { titre: "Religion", t: "La délivrance et le salut de la part immortelle de l'esprit (Bouddha) ; la réponse à l'appel du Très-Haut (Abraham, Moïse, Jésus selon Barreau)." },
          ],
        },
        {
          b: "p",
          t: "Barreau note que Hegel est le dernier à avoir tenté de dominer toutes ces dimensions à la fois.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le texte de Barreau ne cite pas le Prophète Muḥammad parmi ceux qui répondent à l'appel du Très-Haut. Dans la tradition islamique, la religion est la réponse de l'homme à une parole que Dieu adresse par les prophètes : Muḥammad est, pour les musulmans, le dernier d'entre eux, et le Coran la parole révélée. Cette précision complète la liste de l'auteur sans modifier sa thèse, qui porte sur la place de la religion dans la culture, non sur la vérité des religions.",
        },
        {
          b: "p",
          t: "Barreau ajoute un critère de compréhension : quiconque ne comprend pas ce qui est à la fois **historique et intemporel** dans un fait de culture ne le comprend pas du tout. Les **conditions d'existence** extérieures (économiques, techniques) sont indispensables à l'existence d'une œuvre, mais non nécessaires à son essence ; la compréhension profonde vise l'**essence**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Comprendre profondément un fait de culture, c'est en saisir l'essence.",
            "L'essence d'une œuvre de culture est à la fois historique et intemporelle.",
            "Donc les conditionnements extérieurs ne suffisent pas à l'expliquer : ils expliquent qu'elle ait existé, non ce qu'elle est.",
          ],
        },
        {
          b: "p",
          t: "Objection : un sociologue répondra que l'essence elle-même est socialement construite (voir la critique sociologique de la science dans le domaine « Philosophie des sciences »). La question de l'essence relève aussi de la métaphysique (chapitre « L'être, l'existence et l'essence »). Barreau conclut que le monde de la culture s'enracine dans le monde de la vie, et que l'attention au monde de la vie ne peut ignorer l'histoire : elle doit passer par les faits historiques, même si elle s'en instruit sans s'y réduire.",
        },
        {
          b: "retenir",
          t: [
            "Husserl : critique du psychologisme (1900-1901), épochè (1913), ego transcendantal et intersubjectivité (1929-1931).",
            "Deux sens de « réduction » : ramener à plus simple (positivistes) ; suspendre la thèse naturelle (Husserl).",
            "Sous le jugement, une genèse passive ; le monde de la vie est le sol prescientifique de la science, que Galilée a recouvert d'un vêtement d'idées.",
            "Barreau cherche les racines de la connaissance dans le vivant plutôt que dans le seul vécu, et enracine la culture dans le monde de la vie.",
          ],
        },
      ],
    },
    {
      id: "pragmatisme",
      titre: "Pragmatisme et injustices épistémiques",
      blocs: [
        {
          b: "p",
          t: "Le **pragmatisme** est un courant américain né à la fin du XIXe siècle autour de Charles Sanders Peirce (1839-1914), William James (1842-1910) et John Dewey (1859-1952). Pour lui, la connaissance s'élabore dans une **relation permanente entre la pensée et l'expérience** : tout savoir doit passer par l'expérience pour être justifié, et la pensée n'est pas séparée de l'existence : réalité et pensée font partie d'un même processus (Durkheim, qui discute le pragmatisme dans son cours de 1913-1914, *Pragmatisme et sociologie*, en retient cette idée tout en en discutant les limites). La conscience pragmatiste n'est pas un esprit séparé du corps : la rationalité et la faculté de juger sont aussi le produit d'affects, de sensibilité et d'émotivité.",
        },
        {
          b: "def",
          titre: "maxime pragmatique",
          t: "Dans « Comment rendre nos idées claires » (1878), Peirce propose de mesurer le sens d'une idée à ses **conséquences pratiques concevables**. La maxime est étudiée dans le chapitre « Définir, nommer, employer les mots » du domaine « Philosophie du langage ». On retient ici l'idée qui en découle pour la connaissance : le sens d'une notion n'est pas donné d'un coup ; il se nuance au fil de ses applications et de ses controverses (Benoît Frydman). Exemple : le sens de « droit à l'éducation » évolue avec les cas où on l'applique et avec les débats qu'ils suscitent.",
        },
        {
          b: "rem",
          titre: "À transmettre : le faillibilisme",
          t: "Peirce est aussi l'inventeur du **faillibilisme** : toute connaissance, même la mieux établie, est révisable, et on peut avoir des raisons de croire sans certitude absolue. La notion est définie et discutée au chapitre « Finitude cognitive et faillibilisme », où elle s'oppose à l'infaillibilisme (le savoir exige la certitude) et au scepticisme (on ne sait rien).",
        },
        {
          b: "h",
          t: "Dewey : la valuation et la critique de la rationalité instrumentale",
        },
        {
          b: "p",
          t: "John Dewey fait de la connaissance une **enquête** (*Logique : théorie de l'enquête*, 1938) : on part d'une situation problématique, on forme des hypothèses, on les met à l'épreuve dans l'expérience. Sa **théorie de la valuation** (1939) étend la démarche aux jugements de valeur : ils se forment dans l'expérience par enquête, ni arbitraires ni purement objectifs. Cette thèse rejoint la critique pragmatiste de la dichotomie fait/valeur, qui est discutée dans le domaine « Morale et métaéthique » (voir le chapitre « Métaéthique, valeurs et faits »).",
        },
        {
          b: "p",
          t: "Les pragmatistes critiquent aussi l'usage **technicien, instrumental et sans affect** de la rationalité moderne, dite « occidentale », « masculine », « blanche » par ses critiques, et les injustices épistémiques et sociales qu'il aurait produites. Ces thèmes viennent des épistémologies du point de vue situé (Sandra Harding, *Whose Science ? Whose Knowledge ?*, 1991 ; Donna Haraway, « Situated Knowledges », 1988). Dans cette perspective, la pensée est un **acte** et non seulement un langage : faire usage de sa raison ne consiste pas à appliquer des instruments logiques à des jeux de langage, mais à exercer discernement et prudence (*phronèsis*, la sagesse pratique d'Aristote).",
        },
        {
          b: "piege",
          titre: "La logique n'est pas pour autant un instrument de domination",
          t: "Opposer « instruments logiques » et « faculté de discernement » ne conduit pas à tenir la logique pour un outil de domination. La raison pratique suppose plus que des règles d'inférence, mais un jugement valide reste soumis aux règles logiques : le discernement s'exerce *avec* elles, non contre elles. Ce que la critique vise, c'est l'idée que ces règles suffiraient à épuiser la raison.",
        },
        {
          b: "rem",
          titre: "La « thèse de la thèse »",
          t: "Un travail de recherche peut admettre une **hypothèse directrice**, non démontrée par la recherche mais qui la stimule : ici, l'idée que le pragmatisme de Dewey éclaire un changement de paradigme dans la compréhension critique et pluraliste des droits humains. On la définit comme une hypothèse de travail non testée, à distinguer d'une conclusion.",
        },
        {
          b: "h",
          t: "Pluralisme épistémique",
        },
        {
          b: "def",
          titre: "pluralisme épistémique",
          t: "Reconnaissance de plusieurs points de vue légitimes sur un objet, sans admettre que tous se valent. Il se distingue de deux voisins : le **relativisme** (toutes les positions se valent) et le **dogmatisme** (une seule position est admise). Dans le pluralisme, plusieurs positions sont admises et certaines sont préférables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dogmatisme", t: "Une seule position est admise ; les autres sont exclues." },
            { titre: "Relativisme", t: "Toutes les positions se valent ; aucune ne peut être préférée." },
            { titre: "Pluralisme", t: "Plusieurs positions sont légitimes ; on peut les comparer et en préférer certaines (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence »)." },
          ],
        },
        {
          b: "p",
          t: "L'idée est employée pour dépasser l'opposition entre universalisme et relativisme et pour critiquer les **régimes de vérité** que l'enseignement institue. Un exemple est la reconnaissance de plusieurs points de vue sur les droits humains sans renoncer à la préférence pour certaines postures. L'argument contre le relativisme en éducation (Forquin), et le rapport entre éthique et épistémologie, relèvent du chapitre « Scepticisme, doute et relativisme ».",
        },
        {
          b: "h",
          t: "L'injustice épistémique",
        },
        {
          b: "def",
          titre: "injustice épistémique",
          t: "Notion de Miranda Fricker (*Epistemic Injustice*, 2007) : un tort fait à quelqu'un **en tant que connaissant**. Elle en distingue deux formes. L'**injustice testimoniale** : le témoignage d'une personne est dévalorisé par un préjugé sur son identité (sa parole reçoit moins de crédit qu'elle ne le mérite). L'**injustice herméneutique** : une personne manque des concepts collectifs pour dire son expérience, parce que les ressources interprétatives partagées sont faussées par des rapports de pouvoir.",
        },
        {
          b: "ex",
          titre: "Une expérience sans nom",
          t: "Un exemple de Fricker : une employée subit des avances insistantes de la part d'un collègue, à une époque où l'expression « harcèlement sexuel » n'existe pas encore. Elle ne dispose pas des mots pour comprendre ni dire ce qui lui arrive, et ses interlocuteurs ne disposent pas des mots pour l'entendre. Le manque de concept est une **injustice** parce qu'il n'est pas neutre : il désavantage un groupe.",
        },
        {
          b: "rem",
          t: "L'idée n'est qu'évoquée dans les textes d'éducation qui la citent : elle y sert à dire que le discours des droits de l'homme ne parvient pas à rendre compte de certaines victimes. Pour la façon dont la tradition islamique juge un rapporteur (sa probité, *ʿadāla*, et sa mémoire, *ḍabṭ*), voir le chapitre « Témoignage, miracle et preuves de la prophétie en islam ».",
        },
        {
          b: "h",
          t: "La philosophie pour enfants : une communauté de recherche",
        },
        {
          b: "def",
          titre: "philosophie pour enfants et adolescents",
          t: "Pratique de la réflexion sur l'expérience humaine visant l'exploration de concepts et de questions universels, au sein d'une discussion collaborative qui mobilise des habiletés de pensée (J. Hawken, 2020). Elle est théorisée par Matthew Lipman (1922-2010) dans les années 1970, avec l'Institute for the Advancement of Philosophy for Children (université de Montclair, États-Unis) et son roman *Harry Stottlemeier's Discovery*.",
        },
        {
          b: "p",
          t: "Son modèle de la **communauté de recherche** prolonge la conception pragmatiste de la connaissance : la vérité s'approche collectivement, par une enquête partagée (Peirce), non par l'autorité de l'enseignant. L'enfant fait l'expérience de sa propre capacité à raisonner de façon collaborative : justifier, distinguer, chercher des critères. Le lien avec l'enseignement du raisonnement est direct : le chapitre « Construire un argument » de la logique de l'argumentation traite des mêmes habiletés.",
        },
        {
          b: "retenir",
          t: [
            "Pragmatisme : la connaissance est une enquête où pensée et expérience sont liées ; le sens d'une idée se mesure à ses conséquences (maxime de Peirce) et se nuance au fil de ses applications.",
            "Dewey : théorie de la valuation ; critique de la rationalité purement instrumentale, au profit du discernement ; la logique reste une norme du jugement.",
            "Pluralisme épistémique : plusieurs positions légitimes, certaines préférables, ce qui le distingue du relativisme et du dogmatisme.",
            "Injustice épistémique (Fricker) : testimoniale et herméneutique ; la philosophie pour enfants (Lipman) applique l'enquête collective.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["structures"],
      type: "qcm",
      question: "Dans la carte de Jean-Michel Besnier, où l'idéalisme situe-t-il les structures de l'expérience ?",
      options: [
        o("Dans le sujet", "L'idéalisme (au sens kantien) tient que les structures appartiennent au sujet connaissant : l'objet n'est connu que tel que le sujet le structure.", true),
        o("Dans l'objet", "C'est la position de l'empirisme : les structures sont dans les choses et s'impriment dans l'esprit."),
        o("Dans la relation entre le sujet et l'objet", "C'est la position du structuralisme."),
        o("Dans un monde d'Idées, ni dans le sujet ni dans l'objet", "C'est la position du platonisme."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["empirisme"],
      type: "vraifaux",
      affirmation: "La formule « il n'est rien dans l'intellect qui ne vienne des sens » résume la position rationaliste.",
      juste: false,
      pourquoi: "Elle résume l'empirisme : toute connaissance vient de l'expérience. Le rationaliste Leibniz la corrige d'ailleurs en ajoutant : sauf l'intellect lui-même.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["rationalisme"],
      type: "qcm",
      question: "Quel ouvrage de Descartes, publié en 1637, expose sa méthode en quatre règles ?",
      options: [
        o("Le *Discours de la méthode*", "Il énonce les règles d'évidence, d'analyse, d'ordre et de dénombrement.", true),
        o("Les *Méditations métaphysiques*", "Elles datent de 1641 et traitent du doute, du cogito, de Dieu et de la matière."),
        o("Les *Principes de la philosophie*", "Ils datent de 1644 et donnent une vision d'ensemble de sa philosophie."),
        o("Les *Règles pour la direction de l'esprit*", "Rédigées vers 1628, elles ne furent publiées qu'en 1701."),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["kant"],
      type: "vraifaux",
      affirmation: "Pour Kant, une connaissance a priori est une connaissance acquise avant toute expérience, dans le temps.",
      juste: false,
      pourquoi: "L'a priori kantien n'est pas une antériorité chronologique : c'est une connaissance indépendante de l'expérience, nécessaire et universelle. Toute connaissance commence avec l'expérience sans en dériver tout entière.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["grecs"],
      type: "qcm",
      question: "Que soutient Xénophane de Colophon dans le fragment B 34 ?",
      options: [
        o("Nul homme ne sait avec certitude : sur toutes choses, il n'y a que de l'opinion", "C'est la thèse de la doxa universelle, que Xénophane combine avec l'idée qu'en cherchant, on trouve peu à peu le meilleur.", true),
        o("Seule la raison atteint la vérité, que les sens ne donnent pas", "C'est la position de Parménide, le grand nom de l'école éléate."),
        o("Tout est eau", "C'est le principe de Thalès de Milet."),
        o("On ne se baigne pas deux fois dans le même fleuve", "C'est une formule prêtée à Héraclite d'Éphèse."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["constructivisme"],
      type: "nombre",
      question: "Combien de grandes périodes (stades) du développement intellectuel Piaget distingue-t-il ?",
      reponse: 4,
      pourquoi: "Quatre : sensori-moteur, préopératoire, opératoire concret, opératoire formel. L'opératoire formel est donc le quatrième ; c'est la période sensori-motrice qui compte six sous-stades.",
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["phenomenologie"],
      type: "qcm",
      question: "Chez Husserl, « réduire » (épochè) signifie :",
      options: [
        o("Mettre entre parenthèses la croyance naturelle à l'existence du monde", "L'épochè suspend la thèse naturelle pour décrire les phénomènes tels qu'ils se donnent.", true),
        o("Traduire un énoncé en termes physiques", "C'est le sens positiviste de la réduction (physicalisme)."),
        o("Démontrer une proposition à partir d'axiomes", "Ce n'est pas une démonstration, mais un changement d'attitude."),
        o("Nier l'existence du monde extérieur", "Husserl ne nie pas le monde : il suspend sa position."),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["pragmatisme"],
      type: "qcm",
      question: "Selon la maxime pragmatique de Peirce (1878), le sens d'une idée se mesure :",
      options: [
        o("À ses conséquences pratiques concevables", "La maxime lie le sens d'un concept aux effets qu'on peut en concevoir dans l'action et l'expérience.", true),
        o("À son ancienneté dans la tradition", "Peirce ne fait pas appel à l'autorité du passé."),
        o("À son origine dans une sensation", "C'est une thèse empiriste sur l'origine, non la maxime pragmatique."),
        o("À son accord avec l'opinion de la majorité", "La maxime ne repose pas sur un vote."),
      ],
    },
    {
      id: "e9",
      niveau: 1,
      notions: ["quine"],
      type: "vraifaux",
      affirmation: "Pour Quine, l'épistémologie naturalisée fait de l'étude de la connaissance un chapitre de la psychologie empirique.",
      juste: true,
      pourquoi: "Dans « Epistemology Naturalized » (1969), Quine abandonne l'espoir d'un fondement a priori et propose d'étudier comment, à partir de stimulations sensorielles, un sujet construit sa théorie du monde.",
    },
    {
      id: "e10",
      niveau: 1,
      notions: ["empirisme"],
      type: "qcm",
      question: "Lequel de ces principes n'est pas un principe d'association des idées chez Hume ?",
      options: [
        o("La non-contradiction", "C'est un principe logique, non un principe d'association ; il gouverne les relations d'idées, non leur association psychologique.", true),
        o("La ressemblance", "C'est un principe d'association : une idée en rappelle une semblable."),
        o("La contiguïté dans le temps ou l'espace", "C'est un principe d'association."),
        o("La causalité", "C'est le troisième principe d'association."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["structures"],
      type: "qcm",
      question: "Où le platonisme situe-t-il les structures de la connaissance ?",
      options: [
        o("Dans un monde d'Idées, ni dans le sujet ni dans l'objet sensible", "Connaître, c'est accéder aux Idées, qui ne sont ni l'esprit ni la chose sensible.", true),
        o("Dans le sujet", "C'est la position de l'idéalisme."),
        o("Dans l'objet", "C'est la position de l'empirisme."),
        o("Dans l'interaction du sujet et de l'objet", "C'est la position du constructivisme."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["grecs"],
      type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      consigne: "Avec p : « tout énoncé n'est qu'une opinion » ; q : « la thèse p n'est elle-même qu'une opinion » ; r : « la thèse p n'établit rien ». L'argument conclut : si tout est opinion, la thèse du relativisme n'établit rien. Est-il valide ?",
      explication: "C'est un syllogisme hypothétique : de p → q et q → r, on tire p → r. L'argument sert à montrer l'autoréfutation de la thèse « tout est opinion ».",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["innéisme"],
      type: "qcm",
      question: "Quel problème Socrate fait-il résoudre à l'esclave dans le *Ménon* (82b-85b) ?",
      options: [
        o("Doubler l'aire d'un carré", "L'esclave découvre qu'il faut construire le nouveau carré sur la diagonale du carré initial.", true),
        o("Démontrer le théorème de Pythagore en général", "Le dialogue ne démontre pas le théorème en toute généralité ; il traite du doublement du carré."),
        o("Trisecter un angle", "Ce problème n'est pas abordé dans le *Ménon*."),
        o("Calculer l'aire d'un cercle", "Il n'est pas question du cercle dans cette scène."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["rationalisme"],
      type: "qcm",
      question: "Dans la *Deuxième méditation*, qu'est-ce qui, selon Descartes, saisit l'identité du morceau de cire qui fond ?",
      options: [
        o("L'entendement seul, par une inspection de l'esprit", "Les qualités sensibles ont toutes changé ; l'identité de la cire n'est donc saisie ni par les sens ni par l'imagination.", true),
        o("La vue", "La vue enregistre des qualités qui varient entièrement."),
        o("L'imagination", "Elle ne peut parcourir la variété infinie des figures que la cire peut prendre."),
        o("Le toucher", "Il enregistre la dureté, qui change aussi."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["kant"],
      type: "qcm",
      question: "Pour Kant, le jugement « 7 + 5 = 12 » est :",
      options: [
        o("Synthétique a priori", "Il étend la connaissance (12 n'est pas contenu dans le concept de « 7 + 5 ») et il est nécessaire et universel.", true),
        o("Analytique a priori", "Il serait analytique si le prédicat était déjà contenu dans le concept du sujet, ce qui n'est pas le cas."),
        o("Synthétique a posteriori", "Il ne dépend d'aucune expérience particulière."),
        o("Analytique a posteriori", "Cette catégorie est vide chez Kant."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["hegel"],
      type: "vraifaux",
      affirmation: "Le savoir absolu de Hegel est l'omniscience : la connaissance de tous les faits.",
      juste: false,
      pourquoi: "Le savoir absolu est un savoir philosophique : il comprend le mouvement par lequel le vrai se produit, et dépasse l'opposition entre le savoir et son objet. Ce n'est pas un inventaire de faits.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["constructivisme"],
      type: "qcm",
      question: "Dans l'analogie de la clé et de la serrure du constructivisme radical, que représente la serrure ?",
      options: [
        o("La réalité", "Le savoir est la clé : il convient à la réalité sans la reproduire.", true),
        o("Le savoir", "Le savoir est la clé."),
        o("Le sujet connaissant", "Le sujet est celui qui construit la clé, non la serrure."),
        o("L'enseignant", "L'analogie ne concerne pas l'enseignement."),
      ],
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["anthropo"],
      type: "vraifaux",
      affirmation: "Une connaissance formulée avec des concepts humains est, par là même, nécessairement fausse.",
      juste: false,
      pourquoi: "Confondre « formulée par l'homme » et « fausse » est une erreur : la relativité à l'homme n'empêche pas qu'une connaissance soit vraie de la réalité. Il faut distinguer la vérité d'un énoncé et le chemin qui y mène.",
    },
    {
      id: "e19",
      niveau: 2,
      notions: ["pragmatisme"],
      type: "qcm",
      question: "Qu'est-ce que l'injustice herméneutique selon Miranda Fricker ?",
      options: [
        o("Le manque de concepts collectifs pour dire une expérience, à cause de rapports de pouvoir", "Les ressources interprétatives partagées sont faussées : la personne ne peut ni comprendre ni dire ce qui lui arrive.", true),
        o("Le témoignage d'une personne dévalorisé par un préjugé sur son identité", "C'est l'injustice testimoniale."),
        o("La falsification volontaire d'un document", "Ce n'est pas une injustice épistémique."),
        o("L'interdiction d'enseigner une discipline", "Cette censure n'est pas la notion de Fricker."),
      ],
    },
    {
      id: "e20",
      niveau: 2,
      notions: ["scolastique"],
      type: "qcm",
      question: "Pour Thomas d'Aquin, l'espèce intelligible est :",
      options: [
        o("Ce par quoi l'intellect connaît la chose, non ce qu'il connaît", "L'intellect connaît la nature (la quiddité) de la chose même ; l'espèce est le moyen (*id quo*) de cette connaissance.", true),
        o("L'objet que l'intellect connaît en premier", "Alors on ne connaîtrait que des représentations, non les choses : c'est ce que Thomas veut éviter."),
        o("Une illusion produite par les sens", "Elle est le produit de l'abstraction de l'intellect agent à partir des images sensibles."),
        o("Un synonyme de « sensation »", "L'espèce intelligible est abstraite des images sensibles ; elle ne se confond pas avec elles."),
      ],
    },
    {
      id: "e21",
      niveau: 2,
      notions: ["grecs"],
      type: "vraifaux",
      affirmation: "Héraclite appartient à l'école de Milet.",
      juste: false,
      pourquoi: "Héraclite est d'Éphèse. On le rapproche souvent des physiciens de Milet parce qu'il accepte, comme eux, un monde en devenir ; mais il n'est pas milésien.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["rationalisme"],
      type: "qcm",
      question: "En quoi consiste le « cercle cartésien » formulé par Arnauld ?",
      options: [
        o("La véracité de Dieu garantit la raison, qui sert elle-même à prouver Dieu", "Je ne suis sûr de ce que je conçois clairement qu'après avoir prouvé que Dieu existe et ne trompe pas ; mais je le prouve en m'appuyant sur ce que je conçois clairement.", true),
        o("Le doute porte sur le doute lui-même", "Ce n'est pas la difficulté formulée par Arnauld."),
        o("Le cogito suppose le monde extérieur, qu'il doit prouver", "Le cogito est établi indépendamment du monde extérieur."),
        o("La méthode cartésienne tourne en rond entre l'analyse et le dénombrement", "Les règles de la méthode ne sont pas visées par le cercle."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["innéisme"],
      type: "qcm",
      question: "Quand Leibniz compare l'esprit à un bloc de marbre veiné, que veut-il dire contre Locke ?",
      options: [
        o("Les idées et les vérités sont innées comme dispositions et virtualités, que le travail dégage", "Les veines dessinent d'avance la figure ; il faut du travail et de l'expérience pour la dégager, mais l'esprit n'est pas une table rase.", true),
        o("Les idées sont toutes présentes à la conscience dès la naissance", "Leibniz parle de virtualités, non d'actes présents."),
        o("L'esprit est vide et reçoit tout de l'expérience", "C'est la thèse de Locke, que Leibniz rejette."),
        o("Les idées sont imprimées par les sens sur la matière", "C'est une image empiriste, opposée à celle du marbre veiné."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["empirisme"],
      type: "qcm",
      question: "Selon Deleuze, la critique empirique (Hume) pose la question :",
      options: [
        o("Comment le sujet se constitue-t-il dans le donné ?", "Pour l'empirisme, le sujet est un produit du donné : un faisceau de perceptions que les principes de la nature humaine organisent.", true),
        o("Comment le donné est-il donné à un sujet ?", "C'est la question de la critique transcendantale (Kant), où le sujet est premier."),
        o("Comment prouver l'existence de Dieu ?", "Ce n'est pas la question posée par Deleuze à propos de Hume."),
        o("Comment réduire les mathématiques à la logique ?", "C'est le projet logiciste, sans rapport avec ce débat."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["kant"],
      type: "validite",
      premisses: ["p → ¬q", "q"],
      conclusion: "¬p",
      consigne: "Avec p : « la connaissance se règle sur les objets » ; q : « nous avons des connaissances a priori des objets ». Kant raisonne ainsi pour justifier sa révolution copernicienne. L'argument est-il valide ?",
      explication: "C'est un modus tollens : si p entraîne ¬q et que q est vrai, alors p est faux. Si la connaissance se réglait sur les objets, aucun savoir a priori ne serait possible.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["hegel"],
      type: "qcm",
      question: "À Hegel, pour qui connaître une limite c'est déjà l'avoir dépassée, un kantien peut répondre que :",
      options: [
        o("On peut penser un au-delà de la connaissance sans le connaître", "Kant précise lui-même qu'on peut penser des objets qu'on ne peut connaître : penser la limite n'est pas la franchir.", true),
        o("La limite n'existe pas", "Ce serait donner raison à Hegel."),
        o("La chose en soi est connue par l'intuition immédiate", "Kant refuse toute intuition intellectuelle de la chose en soi."),
        o("Hegel n'a pas lu la *Critique de la raison pure*", "Ce n'est pas un argument."),
      ],
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["constructivisme"],
      type: "qcm",
      question: "Qu'ajoute le constructivisme radical au constructivisme trivial ?",
      options: [
        o("La cognition est une fonction adaptative, qui organise l'expérience au lieu de découvrir une réalité ontologique", "Le constructivisme trivial dit seulement que le savoir est construit activement ; le radical nie qu'il reproduise le réel : il est viable, non vrai par copie.", true),
        o("Le savoir se transmet passivement", "C'est ce que nie le constructivisme trivial."),
        o("Il n'existe aucune réalité", "Les constructivistes ne nient pas une réalité ultime, ils la disent inconnaissable."),
        o("Les mathématiques ne reposent que sur des preuves constructives", "C'est le constructivisme mathématique, autre sens du mot."),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["quine"],
      type: "qcm",
      question: "Quelle est l'objection principale de Jaegwon Kim à l'épistémologie naturalisée ?",
      options: [
        o("Elle abandonne la normativité : décrire ce qu'on croit n'est pas dire ce qu'on devrait croire", "Une épistémologie sans norme de justification n'est plus de l'épistémologie.", true),
        o("Elle suppose que la science est faillible", "Quine admet que la science est faillible, c'est même sa prémisse."),
        o("Elle rejette l'expérience", "Au contraire : elle s'appuie sur la psychologie empirique."),
        o("Elle réintroduit les idées innées", "Ce n'est pas le reproche de Kim."),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["phenomenologie"],
      type: "qcm",
      question: "Que désigne le « monde de la vie » (*Lebenswelt*) chez Husserl ?",
      options: [
        o("Le monde de l'expérience prescientifique quotidienne, sol de la science", "La science galiléenne, qui mathématise la nature, est un vêtement d'idées jeté sur ce monde ; le retour au monde de la vie rappelle le sol de la science sans la rejeter.", true),
        o("Le monde des Idées éternelles", "C'est le monde du platonisme, non du monde de la vie husserlien."),
        o("L'ensemble des organismes vivants", "Le mot « vie » désigne ici l'expérience quotidienne, non la biologie."),
        o("Le monde tel qu'il est indépendamment de toute conscience", "Le monde de la vie est le monde tel qu'il est vécu."),
      ],
    },
    {
      id: "e30",
      niveau: 3,
      notions: ["scolastique"],
      type: "vraifaux",
      affirmation: "Pour Ockham, la connaissance intuitive est la saisie directe de l'existence d'une chose singulière.",
      juste: true,
      pourquoi: "La connaissance intuitive dit qu'une chose est quand elle est ; la connaissance abstractive fait abstraction de l'existence. Seule la première garantit que les choses réelles correspondent à nos idées.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["kant"],
      type: "validite",
      premisses: ["p", "q"],
      conclusion: "r",
      consigne: "Avec p : « je ne puis savoir si Dieu existe » ; q : « ma raison a besoin de l'admettre » ; r : « je puis l'admettre ». L'argument est-il valide tel quel ?",
      explication: "Non : il manque une prémisse (un besoin de la raison peut légitimer une hypothèse non démontrable). Sans elle, p et q peuvent être vraies et r fausse.",
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["kant"],
      type: "validite",
      premisses: ["p", "q", "p ∧ q → r"],
      conclusion: "r",
      consigne: "On ajoute à l'argument précédent la prémisse « si je ne puis savoir si Dieu existe et que ma raison a besoin de l'admettre, alors je puis l'admettre ». L'argument est-il maintenant valide ?",
      explication: "Oui : c'est un modus ponens sur la conjonction de p et de q. La validité ne dit pas que la prémisse ajoutée est vraie : c'est elle que le débat porte.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["quine"],
      type: "qcm",
      question: "Selon l'objection de Panis, pourquoi réduire les prétentions à la validité à la description est-il contradictoire ?",
      options: [
        o("Décrire les procédés de connaissance suppose déjà de distinguer connaissances et opinions fausses", "La description présuppose des concepts normatifs : distinguer connaissance et opinion fausse, science et pseudo-science, comportement moral et immoral.", true),
        o("Les sciences empiriques ne décrivent rien", "Elles décrivent ; l'objection porte sur la réduction de toutes les prétentions à la description."),
        o("La description est toujours fausse", "L'objection ne vise pas la vérité des descriptions."),
        o("Seule la logique peut décrire", "Ce n'est pas la thèse de Panis."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["anthropo"],
      type: "qcm",
      question: "Quelle objection majeure vise un kantisme naturalisé qui voit dans l'a priori un produit de l'évolution ?",
      options: [
        o("L'a priori perd la nécessité qui le définissait chez Kant", "S'il est un produit contingent de l'évolution, les mathématiques paraissent contingentes ; un kantien répond que la nécessité transcendantale se juge du point de vue de l'expérience possible.", true),
        o("Il rend la science impossible", "L'objection ne porte pas sur la possibilité de la science."),
        o("Il suppose que l'espace est absolu", "Ce n'est pas la difficulté évoquée."),
        o("Il confond le phénomène et la chose en soi", "Ce n'est pas l'objection posée au kantisme naturalisé."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["hegel"],
      type: "qcm",
      question: "À propos de la triade « thèse, antithèse, synthèse » :",
      options: [
        o("Elle est généralement attribuée à Hegel, qui ne s'en sert presque pas ; elle vient de Fichte et fut popularisée par Chalybäus", "Le mouvement hégélien est celui de la négation déterminée et de son dépassement (*Aufhebung*).", true),
        o("Elle est la formule centrale de la *Phénoménologie de l'esprit*", "Hegel n'emploie presque jamais cette triade pour décrire sa méthode."),
        o("Elle vient d'Aristote", "Elle ne figure pas chez Aristote."),
        o("Elle est une invention de Marx", "Marx reprend la dialectique de Hegel ; il n'invente pas cette triade."),
      ],
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["constructivisme"],
      type: "qcm",
      question: "Quelle objection oppose-t-on au principe de Vico (*verum et factum convertuntur*) appliqué à l'intelligence artificielle ?",
      options: [
        o("On peut fabriquer sans comprendre", "Un réseau de neurones entraîné produit des résultats que ses concepteurs ne savent pas expliquer : faire n'est pas toujours maîtriser.", true),
        o("L'intelligence artificielle ne peut rien fabriquer", "Elle fabrique, c'est l'objection : fabriquer n'entraîne pas connaître."),
        o("Le principe ne vaut que pour les mathématiques", "Vico l'étend à l'histoire humaine."),
        o("Vico n'a jamais écrit ce principe", "Il le formule dans *De antiquissima Italorum sapientia* (1710)."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["kant"],
      type: "qcm",
      question: "Selon la seconde réponse à l'objection kantienne contre le critère de Panis, pourquoi Kant exclut-il les théories de la métaphysique dogmatique de la science ?",
      options: [
        o("Parce qu'aucune d'elles n'établit de conclusion meilleure que ses rivales : l'objet suprasensible n'offre aucune pierre de touche empirique", "Ce n'est pas le défaut de confrontation, mais l'indécidabilité qui exclut ces théories ; la confrontation rigoureuse de Kant est précisément ce qui a produit ce résultat.", true),
        o("Parce qu'elles n'ont jamais été confrontées à leurs rivales", "Beaucoup de positions y ont été analysées et confrontées : l'objection kantienne le suppose."),
        o("Parce qu'elles ne portent pas sur des objets empiriques", "Kant admet des sciences non empiriques (mathématiques, logique) ; il ne rejette pas la métaphysique pour cette raison."),
        o("Parce que la science, pour Kant, se réduit à la physique", "Kant admet plusieurs sciences, dont les mathématiques."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["phenomenologie"],
      type: "qcm",
      question: "Dans l'argument de Barreau sur le vécu et le vivant, quelle prémisse relie la limite du vécu à la conclusion que les racines de la connaissance sont dans le vivant ?",
      options: [
        o("La manière dont les qualités vécues nous touchent et nous instruisent tient à notre condition de vivants", "Le vécu livre des qualités mais non cette manière ; si celle-ci tient à la vie, la source des connaissances est la vie elle-même.", true),
        o("Le vécu est trompeur", "L'argument ne dit pas que le vécu trompe, mais qu'il ne suffit pas."),
        o("Husserl a lui-même demandé de renoncer au vécu", "Barreau dit au contraire que cette direction ne peut se réclamer de Husserl."),
        o("Seule la biologie a le droit de parler de connaissance", "Ce n'est pas une prémisse de l'argument."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["quine"],
      type: "qcm",
      question: "Pourquoi Quine soutient-il que la circularité de l'épistémologie naturalisée n'est pas vicieuse ?",
      options: [
        o("Parce qu'il ne cherche plus de fondement antérieur à la science : l'épistémologie est contenue dans la science, et la science en est le sujet d'étude", "Dans la contenance réciproque, aucune philosophie première n'est supposée : on étudie la science avec les moyens de la science.", true),
        o("Parce que tout cercle est valide en logique", "Un cercle dans une démonstration est vicieux si l'on prétend démontrer ce qu'on suppose ; c'est ce que Quine renonce à faire."),
        o("Parce que la psychologie est infaillible", "Quine tient la science pour faillible."),
        o("Parce que la norme est supprimée", "Quine la conserve sous forme technologique ; la perte de la norme est l'objection de ses adversaires."),
      ],
    },
  ],
};
