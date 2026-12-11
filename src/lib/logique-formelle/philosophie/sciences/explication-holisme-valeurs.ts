import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const explicationHolismeValeurs: Chapitre = {
  id: "explication-holisme-valeurs",
  titre: "Individualisme et holisme, explication et compréhension, valeurs",
  resume:
    "Les choix de fond qui orientent les sciences sociales : la cartographie de leurs méthodes (métasociologie, huit dimensions de Nowak, six dilemmes de Sztompka), expliquer et comprendre (Erklären et Verstehen, nomothétique et idiographique, explication par lois et par raisons), les huit arguments de Gellner pour la spécificité des sciences humaines, l'individualisme et le holisme méthodologiques, le réductionnisme et l'émergence, le déterminisme et la liberté, la rationalité, l'harmonie et le conflit, puis les présupposés empiriques, normatifs et analytiques de la recherche, le rôle de la philosophie, les modèles ontologiques et les ontologies moyennes, la théorie explicative et la taxinomie (Braillard), enfin les valeurs dans la science : neutralité axiologique, engagement, valeurs primaires et secondaires.",
  notions: [
    { id: "axes", nom: "Métasociologie, théorie et perspective, les huit dimensions de Nowak, les dilemmes de Sztompka" },
    { id: "verstehen", nom: "Erklären et Verstehen : expliquer par les causes, comprendre par les significations" },
    { id: "nomo-idio", nom: "Nomothétique et idiographique (Windelband, Rickert, Weber)" },
    { id: "raisons", nom: "Explication par lois (Hempel) et explication par raisons (Dray, Davidson, Collingwood)" },
    { id: "gellner", nom: "Les huit arguments de Gellner pour la spécificité des sciences humaines, et sa réponse" },
    { id: "holisme", nom: "Holisme et individualisme méthodologique" },
    { id: "reduction", nom: "Réductionnisme, émergence et fausse alternative" },
    { id: "determinisme", nom: "Déterminisme, régularités statistiques, liberté et prédiction" },
    { id: "rationalite", nom: "Rationalité et irrationalité, nature humaine, harmonie et conflit, fonctions manifeste et latente" },
    { id: "presupposes", nom: "Les trois sortes de présupposés de la recherche et la validité d'une méthode" },
    { id: "heuristique", nom: "Le rôle heuristique de la philosophie : science normale, révolution, confirmation indirecte" },
    { id: "modeles", nom: "Visions, modèles ontologiques, propositions elliptiques, ontologies moyennes" },
    { id: "theorie", nom: "Théorie explicative, taxinomie, monocausalisme, conjoncture historique, ethnocentrisme" },
    { id: "valeurs", nom: "Valeurs, neutralité axiologique, engagement, valeurs primaires et secondaires" },
  ],
  sections: [
    {
      id: "cartographie",
      titre: "Cartographier les choix de méthode : métasociologie et dimensions",
      blocs: [
        {
          b: "p",
          t: "Un sociologue qui construit un questionnaire, un historien qui reconstitue les raisons d'un acteur, un économiste qui modélise un marché ne font pas seulement des gestes de métier. Chacun suppose, sans toujours le dire, que la société est faite de telle manière (des individus, des groupes, des structures), qu'on peut la connaître de telle manière (en observant, en comprenant, en mesurant) et que certaines valeurs orientent ou non la recherche. Aucune méthode (enquête par questionnaire, observation participante, étude de documents) n'est philosophiquement neutre : chacune suppose une certaine idée de ce qu'est la réalité sociale et de la manière de la connaître, et c'est la thèse de Nowak. Ce chapitre examine ces choix de fond. Il s'appuie surtout sur le numéro de la *Revue internationale des sciences sociales* (Unesco, vol. XXXVI, n° 4, 1984) consacré à l'épistémologie des sciences sociales : les articles d'Ernest Gellner, de Stefan Nowak, d'Emérita Quito et de Philippe Braillard y fournissent le fil, que complètent des auteurs plus anciens (Dilthey, Weber, Popper, Hempel, Merton…).",
        },
        {
          b: "def",
          titre: "métasociologie",
          t: [
            "La **métasociologie** est la branche de la sociologie qui analyse les présupposés et les jugements de valeur qui sous-tendent les théories et les méthodes de la discipline. Le terme est lancé par Paul Furfey (*The Scope and Method of Sociology*, 1953) ; une source du numéro cité écrit « Furley », forme fautive.",
            "Elle sert de carte de la discipline : elle laisse intacte la distinction entre les présupposés fondamentaux (sur ce qui existe, sur la connaissance, sur les valeurs) et les considérations proprement sociologiques, mais elle montre comment les premiers infléchissent les secondes.",
          ],
        },
        {
          b: "def",
          titre: "méthode de travail (trois sens)",
          t: "Nowak distingue trois niveaux dans ce qu'on appelle une **méthode de travail**. (1) Les manières standardisées de **poser des questions** sur la réalité sociale. (2) Les manières standardisées d'**y répondre** : la structure logique des propositions-réponses et les méthodes de justification, déductives et inductives. (3) Les manières standardisées d'**organiser** des séries de propositions en tableaux descriptifs ou théoriques plus larges et cohérents. À ces trois niveaux, des choix théoriques (qui relèvent de l'ontologie) et des choix méthodologiques (qui relèvent de l'épistémologie) infléchissent le contenu même de la sociologie.",
        },
        {
          b: "def",
          titre: "ontologie, gnoséologie, axiologie",
          t: [
            "Les « visions » de la réalité sociale mobilisent les trois branches de la philosophie traditionnelle. L'**ontologie** est la théorie de ce qui existe : elle fournit les concepts et les images qui guident la formulation des problèmes (la société est-elle un organisme, un marché, un conflit ?). La **gnoséologie** est la théorie de la connaissance, terme usuel de la tradition continentale européenne : appliquée au monde social, elle rejoint la méthodologie. L'**axiologie** est la théorie des valeurs : elle fournit les présupposés normatifs qui donnent à un état de choses une valeur positive ou négative.",
            "Chaque approche des sciences sociales contient les trois, le plus souvent de façon implicite. Pour le domaine de la connaissance en général, voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » (Théorie de la connaissance).",
          ],
        },
        {
          b: "def",
          titre: "théorie, perspective, orientation",
          t: "Jonathan Turner constate qu'une grande part de la « théorie sociologique » est un assemblage décousu de présupposés implicites, de concepts mal définis et de propositions vagues : la verbalisation d'une « image de la société » plutôt qu'un ensemble rigoureux de propositions. Il faut donc distinguer la **théorie** (propositions définies, liées logiquement, testables) de la **perspective** ou **orientation** (cadre général pour examiner certains aspects de la réalité). Les perspectives sont nombreuses, s'entremêlent, et l'une d'elles peut devenir un jour une théorie scientifique.",
        },
        {
          b: "p",
          t: "Plutôt que d'analyser toutes les approches théoriques une à une, Nowak retient des **dimensions** : des axes de questions formulées en termes généraux, tirés de la philosophie des sciences sociales, chacun offrant des positions polaires entre lesquelles les écoles se situent. Chaque attitude peut d'ailleurs se comprendre de plusieurs manières. Voici ses huit dimensions ; chacune est traitée à la section indiquée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Comprendre ou observer", t: "Faut-il comprendre ce que pensent et sentent les acteurs, ou s'en tenir à l'observation de ce qui se voit ? (section « Expliquer et comprendre »)" },
            { titre: "2. Holisme ou individualisme", t: "Les groupes existent-ils réellement, ou seulement les individus ? (section « Holisme, individualisme, réductionnisme et émergence »)" },
            { titre: "3. Réductionnisme ou émergentisme", t: "Les lois sur les agrégats humains se ramènent-elles à celles des niveaux inférieurs, ou chaque niveau a-t-il ses régularités propres ? (même section)" },
            { titre: "4. Déterminisme ou indéterminisme", t: "La causalité universelle vaut-elle pour le social, ou l'homme est-il libre ? (section « Déterminisme, liberté et rationalité »)" },
            { titre: "5. Individus indépendants ou système", t: "La société est-elle un conglomérat d'individus ou un ensemble d'éléments interdépendants ? (section sur le holisme)" },
            { titre: "6. Harmonie ou conflit", t: "Un système social tend-il à l'équilibre, ou le conflit le caractérise-t-il partout ? (section « Déterminisme, liberté et rationalité »)" },
            { titre: "7. Nature humaine réactive ou créative", t: "L'homme répond-il à des récompenses et des punitions, ou crée-t-il et s'épanouit-il ? (même section)" },
            { titre: "8. Rationnel ou irrationnel", t: "Les acteurs poursuivent-ils des fins par des moyens, ou rationalisent-ils des mobiles qui leur échappent ? (même section)" },
          ],
        },
        {
          b: "rem",
          titre: "Les valeurs : une neuvième question",
          t: "Nowak évoque aussi le débat sur l'objectivité et la neutralité, vif à la fin des années 1960. Ce débat est traité à part, dans la dernière section du chapitre.",
        },
        { b: "h", t: "Les six dilemmes de Sztompka" },
        {
          b: "p",
          t: "Piotr Sztompka (*Sociological Dilemmas*, 1979) classe les grandes oppositions de fond de la sociologie en six couples : **naturalisme** et antinaturalisme ; **réductionnisme** et antiréductionnisme ; cognitivisme et activisme ; **neutralisme** et axiologisme ; passivisme et autonomisme ; **collectivisme** et individualisme. Le naturalisme soutient que la sociologie suit les méthodes des sciences de la nature ; le neutralisme, que la recherche doit être sans jugement de valeur, l'axiologisme qu'elle doit les assumer. Les deux couples restants portent sur la conception de l'agent et de son autonomie face à la structure. Ces dilemmes recoupent les dimensions de Nowak (compréhension, holisme, réductionnisme, neutralité) : deux cartographies d'un même terrain.",
        },
        {
          b: "liste",
          items: [
            "Nowak, *Understanding and Prediction* (1976) : la méthodologie des théories sociales et comportementales.",
            "Brodbeck (dir.), *Readings in the Philosophy of the Social Sciences* (1968) ; son article « Methodological individualism: definition and reduction » et celui de Coleman, « Properties of collectivities », sont des discussions excellentes du couple holisme et individualisme.",
            "Nagel, *The Structure of Science* (1961), chapitre XI : la réduction des théories.",
            "Martindale, *The Nature and Types of Sociological Theory* (1960) ; Turner, *The Structure of Sociological Theory* ; Snizek, Fuhrman et Miller (dir.), *Contemporary Issues in Theory and Research* (1979).",
            "Hindess, *Philosophy and Methodology in the Social Sciences* (1977) : la thèse sceptique discutée dans la section sur les présupposés.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une méthode de travail se joue à trois niveaux : poser les questions, y répondre, assembler les réponses.",
            "La métasociologie met au jour les présupposés ontologiques, gnoséologiques et axiologiques d'une approche.",
            "Une théorie est testable ; une perspective est un cadre. Nowak ordonne les écoles selon huit dimensions, Sztompka selon six dilemmes.",
          ],
        },
      ],
    },
    {
      id: "expliquer-comprendre",
      titre: "Expliquer et comprendre",
      blocs: [
        {
          b: "p",
          t: "Pourquoi cette foule s'est-elle rassemblée ? Pourquoi les prix ont-ils monté ? Pourquoi un officier a-t-il désobéi ? Deux types de réponses s'offrent. L'une relie l'événement à des lois et à des conditions : c'est **expliquer**. L'autre rend l'action intelligible à partir du sens qu'elle avait pour celui qui l'a accomplie : c'est **comprendre**. Toute une tradition fait de cette opposition la ligne de partage entre sciences de la nature et sciences de l'esprit.",
        },
        {
          b: "def",
          titre: "Erklären et Verstehen",
          t: [
            "**Erklären** (expliquer) désigne l'explication causale : on subsume des faits sous des lois générales et l'on remonte à des causes. **Verstehen** (comprendre) désigne la saisie du sens : on reconstitue les pensées, les intentions, les significations des acteurs. L'opposition est posée par l'historien Johann Gustav Droysen (*Grundriss der Historik*, 1858) et reprise par le philosophe Wilhelm Dilthey (1833-1911) : la nature s'explique, la vie psychique et historique se comprend (*Idées pour une psychologie descriptive et analytique*, 1894 ; *Introduction aux sciences de l'esprit*, 1883).",
            "Le mot *Verstehen* n'est pas une méthode précise mais un programme. Il s'enracine dans l'**herméneutique**, l'art d'interpréter les textes et les expressions de la vie (Schleiermacher, Dilthey), que prolongera Gadamer (*Vérité et méthode*, 1960).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pôle compréhensif", t: "L'homme pense et sent ; ses pensées et sentiments sur le monde, sur la société, sur lui-même sont des composantes essentielles de la réalité sociale. Sans les comprendre correctement, l'étude est vaine. Représentants : Dilthey, Weber, Znaniecki (*coefficient humaniste*, *The Method of Sociology*, 1934)." },
            { titre: "Pôle observationniste", t: "L'étude de la société, comme celle de la nature, ne peut s'appuyer que sur l'observation de la réalité. Représentants : les béhavioristes (Skinner) et la sociologie positiviste d'origine (Dodd, Lundberg), pour qui le *Verstehen* relève d'un mysticisme préscientifique." },
          ],
        },
        {
          b: "piege",
          titre: "Comprendre n'est pas deviner",
          t: "On réduit parfois le *Verstehen* à l'empathie ou à l'intuition. Max Weber, qui en fait l'ouvrage de la sociologie, y met deux garde-fous. Comprendre, c'est interpréter l'action par son sens, **et** expliquer causalement son déroulement et ses effets : l'interprétation doit être vérifiée par l'analyse causale (comparaison, cas contrastés). Il distingue la compréhension directe (saisir l'émotion d'un visage) de la compréhension par les motifs (saisir pourquoi quelqu'un abat du bois ou trace un plan). Le sociologue Theodore Abel (« The operation called Verstehen », 1948) a rappelé que le *Verstehen* fournit au mieux des hypothèses, qui ne valent qu'une fois contrôlées.",
        },
        {
          b: "histoire",
          titre: "Weber : sociologie compréhensive",
          t: "Pour Max Weber (1864-1920), la sociologie est la science qui veut comprendre par interprétation l'activité sociale, celle que l'acteur lie à un sens visé, et par là expliquer causalement son cours (*Économie et société*, publiée après sa mort, 1921-1922). Il y emploie des **types idéaux**, constructions conceptuelles volontairement épurées (le bureaucrate, l'entrepreneur capitaliste) qui servent de mesure aux cas réels. Il exige une double adéquation : *adéquation de sens* (l'interprétation est cohérente comme enchaînement de motifs) et *adéquation causale* (elle correspond à ce qui se passe effectivement, avec une fréquence qu'on peut établir).",
        },
        {
          b: "def",
          titre: "idéaltype (type idéal), empathie, béhaviorisme",
          t: [
            "L'**idéaltype** de Weber (« L'objectivité de la connaissance dans les sciences et la politique sociales », 1904) est un tableau de pensée obtenu en accentuant unilatéralement certains traits d'une multitude de phénomènes isolés ; on ne le rencontre nulle part tel quel dans la réalité, et il ne vaut ni comme description ni comme modèle à imiter : il sert d'étalon pour mesurer l'écart des cas réels.",
            "L'**empathie** est le fait de se mettre à la place d'autrui, de ressentir ce qu'il ressent ; ce n'est qu'un moyen possible du *Verstehen*, qui exige en outre l'interprétation du sens visé et la vérification causale. Le **béhaviorisme** (Watson, Skinner) n'étudie que les conduites observables et rejette le recours aux états mentaux internes : c'est le pôle opposé au *Verstehen* dans la dimension observationniste.",
          ],
        },
        { b: "h", t: "Expliquer par des lois : le modèle de Hempel" },
        {
          b: "def",
          titre: "explication nomologico-déductive",
          t: [
            "Dans l'article « The Function of General Laws in History » (1942), puis avec Paul Oppenheim (« Studies in the Logic of Explanation », 1948), Carl Hempel décrit l'**explication nomologico-déductive** : expliquer un événement, c'est le **déduire** de lois générales et de conditions initiales. Les lois et les conditions forment l'*explanans* ; l'événement à expliquer est l'*explanandum*.",
            "Hempel y ajoute la thèse de la **symétrie** entre explication et prédiction : le même schéma, utilisé avant l'événement, le prédit. Cette thèse est discutée.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "Le squelette logique d'une explication déductive : $p → q$ figure la loi, $p$ la condition initiale, $q$ l'événement à expliquer. Une vraie loi est une généralisation universelle (voir le chapitre « Les quantificateurs » de la logique « Logique des prédicats ») ; la forme propositionnelle est ici une simplification qui montre la validité (voir « Arguments valides et sophismes formels », « Logique propositionnelle »).",
        },
        {
          b: "ex",
          t: "Loi supposée : plus un groupe est intégré, moins le taux de suicide y est élevé (c'est, grossièrement, l'idée de Durkheim, *Le suicide*, 1897). Condition : tel groupe est faiblement intégré. Conclusion : le taux de suicide y est élevé. L'explication est correcte seulement si la « loi » est assez solide.",
        },
        {
          b: "p",
          t: "Le modèle se heurte en sciences sociales à une difficulté que Nowak met en avant : la causalité suppose des régularités **générales** (sans exception) et **universelles** (sans limite de lieu ni de temps), alors que les régularités sociales sont le plus souvent statistiques et historiquement bornées. Hempel a proposé un modèle **inductif-statistique** pour ce cas : la loi donne une probabilité élevée, non une certitude, et la conclusion n'est pas déduite mais rendue très probable. Le problème du déterminisme est repris dans la section « Déterminisme, liberté et rationalité ».",
        },
        { b: "h", t: "Expliquer par des raisons" },
        {
          b: "p",
          t: "Les partisans du *Verstehen* proposent un autre modèle : expliquer une action, c'est montrer qu'elle était *raisonnable* du point de vue de l'agent. William Dray (*Laws and Explanation in History*, 1957) soutient qu'en histoire on explique par la reconstruction du raisonnement de l'acteur (« dans ces circonstances, voilà ce qu'il y avait à faire »), sans loi générale. Hempel répond (« Rational action », 1961) que cette reconstruction cache des lois sur la conduite des agents rationnels. Peter Winch (*The Idea of a Social Science*, 1958) va plus loin : les relations sociales sont des relations entre idées et suivent des règles, de sorte que la causalité est à écarter ; il s'agit seulement de comprendre une règle de l'intérieur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Raisons contre causes", t: "Des auteurs wittgensteiniens (Anscombe, *Intention*, 1957 ; Melden, *Free Action*, 1961) tiennent que la raison d'agir n'est pas la cause de l'action : le lien est logique, celui d'une justification, non celui d'un événement avec un autre." },
            { titre: "Raisons comme causes", t: "Donald Davidson (« Actions, Reasons, and Causes », 1963) soutient que la raison d'un agent (un désir et une croyance associés) est aussi la cause de son action : sans cela, on ne distinguerait pas une action faite *pour* telle raison d'une action simplement conforme à elle." },
            { titre: "Explication téléologique", t: "Georg Henrik von Wright (*Explanation and Understanding*, 1971) distingue l'explication causale et l'explication par les buts, qui ont chacune leur logique ; l'intervention de l'agent est au cœur de la seconde." },
            { titre: "Revivre la pensée d'autrui", t: "Pour R. G. Collingwood (*The Idea of History*, 1946), comprendre un acte historique, c'est le revivre : repenser la pensée de l'acteur. La philosophie de l'esprit en tire une **théorie de la simulation**, voir « Intentionnalité, croyance et contenu mental » (Philosophie de l'esprit)." },
          ],
        },
        {
          b: "p",
          t: "Nowak rattache ces deux voies aux deux pôles de la huitième dimension (rationnel et irrationnel) : des acteurs finalisés, dont on comprend les raisons, conduisent à des explications idiographiques ; des acteurs mus par des mobiles inconscients appellent plutôt des lois générales. Les deux types de conduite sont décrits dans la section « Déterminisme, liberté et rationalité ».",
        },
        { b: "h", t: "Nomothétique et idiographique" },
        {
          b: "def",
          titre: "nomothétique et idiographique",
          t: [
            "Wilhelm Windelband, dans son discours de rectorat de Strasbourg (*Histoire et science de la nature*, 1894), oppose deux manières de connaître. Une science **nomothétique** (du grec *nomos*, loi) cherche des lois générales ; une science **idiographique** (du grec *idios*, propre) décrit des faits singuliers. La physique est le modèle de la première, l'histoire de la seconde.",
            "Heinrich Rickert (*Science de la culture et science de la nature*, 1899) fait de cette opposition une différence de **méthode** (généralisante et individualisante) plutôt que d'objet, et lui ajoute le rapport aux valeurs : l'historien retient ce qui a de l'importance culturelle (voir la dernière section).",
          ],
        },
        {
          b: "piege",
          titre: "Ce n'est pas une distinction d'objets",
          t: "Un même événement (une éruption, une révolution) peut être traité de façon nomothétique (un cas parmi d'autres, sous une loi) ou idiographique (ce cas-ci, dans sa singularité). La distinction ne sépare donc pas des domaines du réel. Elle n'oppose pas non plus l'objectif au subjectif : une description idiographique peut être parfaitement exacte. Weber le dit à sa façon : la sociologie construit des types et cherche des règles générales du déroulement de l'activité sociale ; l'histoire analyse causalement des actions, des structures et des personnalités singulières qui ont une importance culturelle.",
        },
        {
          b: "p",
          t: "Gellner et Braillard posent la même question à leur manière : y a-t-il une différence essentielle entre les sciences sociales (nomothétiques ou idiographiques) et les sciences exactes ? La première des huit objections de Gellner, étudiée ensuite, prétend qu'oui : l'individuel est justement ce qui nous intéresse en histoire.",
        },
        { b: "h", t: "Le tournant intentionnaliste" },
        {
          b: "p",
          t: "Dans les dernières décennies du xxe siècle, plusieurs disciplines ont pris un tournant « mentaliste » ou **intentionnaliste** : elles font entrer croyances, désirs et intentions dans leurs explications. Pascal Engel en dresse la carte : sémantique et pragmatique linguistiques ; théorie des probabilités (Ramsey, dans un texte de 1926 publié après sa mort, puis De Finetti dans les années 1930 : la probabilité est un degré de croyance mesuré par des paris cohérents ; d'où le bayésianisme, voir « Induction, abduction, confirmation et probabilité ») ; économie (théorie de la décision et des jeux, où les agents ont des croyances, des utilités, des intentions) ; logique (psychologie du raisonnement : modèles mentaux de Johnson-Laird, 1983 ; tâche de sélection de Wason) ; philosophie des sciences (Giere, Thagard).",
        },
        {
          b: "ex",
          t: "L'économie fournit un bon exemple de ce changement d'attitude : Gilles-Gaston Granger (*Méthodologie économique*) voulait bannir de l'économie tout concept psychologique, alors que Robert Nadeau (« Economics and intentionality », 1994) s'en sert. On est passé d'une économie sans psychologie à une économie intentionnelle, ce qui rapproche les sciences sociales du pôle compréhensif.",
        },
        {
          b: "retenir",
          t: [
            "*Erklären* (expliquer par des lois et des causes) et *Verstehen* (comprendre par les significations) ne s'opposent pas chez Weber : il exige les deux.",
            "Le modèle de Hempel déduit l'événement de lois et de conditions ; il bute sur le caractère statistique et borné des régularités sociales.",
            "Expliquer par des raisons : Dray et Winch contre Hempel ; Davidson fait des raisons des causes.",
            "Nomothétique (lois) et idiographique (cas singulier) désignent des méthodes plus que des objets.",
          ],
        },
      ],
    },
    {
      id: "huit-arguments",
      titre: "Les huit arguments de Gellner pour la spécificité des sciences humaines",
      blocs: [
        {
          b: "p",
          t: "Ernest Gellner (1925-1995, anthropologue et philosophe) pose dans « Le statut scientifique des sciences sociales » (1984) une question de fond : existe-t-il un argument qui démontre que l'étude de l'homme ne saurait être une science, ou ne l'être qu'en un sens radicalement différent ? Il en recense huit et les examine. Sa définition même de la « science » par ses conditions sociales est traitée dans le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » ; on s'en tient ici aux huit objections.",
        },
        { b: "h", t: "Naturalisme et antinaturalisme" },
        {
          b: "def",
          titre: "naturalisme, antinaturalisme",
          t: [
            "Le **naturalisme** (en sciences sociales) soutient l'unité de méthode entre sciences de la nature et sciences de la société. L'**antinaturalisme** défend un dualisme de méthode : l'homme et la culture se distinguent radicalement de la nature, et l'étude de l'homme demande une autre approche.",
            "Gellner note que la thèse naturaliste est presque devenue une définition du « **positivisme** », mot désormais péjoratif. À l'origine, le positivisme voulait interdire la transcendance (Comte) ; l'antipositiviste moderne cherche l'humain et le culturel. On passe pour « positiviste » dès qu'on soumet une théorie chérie à l'épreuve des faits. Le jugement de valeur attaché à « science » n'est donc pas toujours positif : deux familles s'opposent, ceux qui disent aux sociologues comment devenir de vrais scientifiques, et ceux qui soutiennent que l'étude de l'homme ne peut l'être, ou en un autre sens.",
          ],
        },
        { b: "h", t: "Les huit arguments" },
        {
          b: "cartes",
          items: [
            { titre: "1. Idiographique", t: "Les phénomènes humains, sociaux ou historiques sont intrinsèquement individuels, ou ce sont leurs aspects individuels et idiosyncrasiques qui nous intéressent. Voir plus haut l'opposition de Windelband et de Rickert." },
            { titre: "2. Holiste", t: "La société est une unité : chaque chose y est ce qu'elle est par ses relations avec tout le reste (principe des relations internes). L'enquête empirique, qui ne traite que des faits isolés, défigure la totalité. Examiné dans la section « Holisme, individualisme, réductionnisme et émergence »." },
            { titre: "3. Complexité", t: "La complexité des facteurs interdit le contrôle expérimental et la formulation de lois. Gellner ne lui accorde qu'une valeur de renfort pour les deux premiers." },
            { titre: "4. De la signification", t: "Les actions et institutions se définissent par ce qu'elles signifient pour les acteurs, non par des traits matériels communs. Étudié ci-dessous." },
            { titre: "5. Construction sociale de la réalité", t: "Le réel social est produit par les significations que les acteurs lui donnent (Berger et Luckmann, *La construction sociale de la réalité*, 1966), dans une lignée qui vient de Husserl et d'Alfred Schutz plutôt que de Wittgenstein. L'observation du social n'est pas un spectacle mais une situation, et le chercheur participe de la construction." },
            { titre: "6. Construction individuelle de la réalité", t: "L'ethnométhodologie de Harold Garfinkel (*Studies in Ethnomethodology*, 1967) étudie les méthodes par lesquelles les acteurs rendent leur monde descriptible (son *accountability*). Notre capacité de description étant individuelle, la seule compréhension accessible serait la description. Gellner juge le courant peu clair et à l'abri de la critique : il est à la construction sociale ce que Fichte est à Hegel (l'ego projette son univers, non le monde collectif), un mélange d'idéalisme et de méthode idiographique." },
            { titre: "7. L'effet Pirandello", t: "La distinction entre acteurs et spectateurs s'abolit, comme dans *Six personnages en quête d'auteur* (1921) : l'enquête n'est pas un spectacle mais une situation. Le choix des idées, des problèmes, des interprétations engage, d'où l'impossibilité d'une « objectivité scientifique » impartiale. Examiné dans la dernière section." },
            { titre: "8. Statut cognitif spécial", t: "La nature de l'objet justifierait des règles de preuve à part. Cas de la psychanalyse : l'inconscient se dérobe, ce qui autoriserait des procédures d'exception, un « magistrat instructeur » libéré des restrictions habituelles." },
          ],
        },
        { b: "h", t: "L'argument de la signification" },
        {
          b: "p",
          t: "C'est le plus riche philosophiquement. Il vient de Peter Winch (*The Idea of a Social Science*, 1958) et de Louch (*Explanation and Human Action*, 1966). Les significations proviennent de la « réserve sémantique » d'une culture ; une généralisation causale dont un maillon serait une classe d'actions est donc sans validité, et les comparaisons entre sociétés sont absurdes faute de mesure commune. La reconstruction de l'argument (prémisse cachée sur les catégories naturelles) et la réfutation de Gellner (l'argument interdit seulement d'identifier les événements par leurs significations, non de supposer un déterminisme sous-jacent ; comparaison du spectateur de film) sont exposées dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        {
          b: "p",
          t: "Les autres réponses viennent de Robin Horton (« Professor Winch on safari »), de Percy Cohen (1968) et de Gellner (« The new idealism », 1973). Si la réfutation de Gellner est juste, les connexions significatives qui donnent sens à l'histoire seraient un épiphénomène : nous ne savons pas que notre vie est ainsi, et l'argument de la signification ne prouve pas qu'elle ne l'est pas.",
        },
        {
          b: "rem",
          titre: "Herméneutique et néo-idéalisme",
          t: "Gellner voit dans l'herméneutique un retour de l'idéalisme : ce que Hegel disait de l'Esprit (*Geist*), on le dit aujourd'hui de la « signification » ou de la « culture ». L'idéalisme se porte bien, mais sous un autre nom.",
        },
        { b: "h", t: "Les deux derniers arguments" },
        {
          b: "p",
          t: "L'**effet Pirandello** (argument 7) lui paraît le plus fort en apparence : si le chercheur est engagé dans ce qu'il étudie, et si le choix de ses problèmes n'est dicté ni seulement par la logique ni de façon impartiale, l'objectivité serait une prétention trompeuse. Il est mélangé aux autres ; la réponse se trouve dans la distinction entre choix des problèmes et verdict, développée à la fin du chapitre. L'argument 8, sur la psychanalyse, soulève la question de la réfutabilité (Popper, *Conjectures et réfutations*, 1963) : voir « Réfutabilité, démarcation et critique de la falsification ». Gellner insinue que de telles méthodes protègent peut-être la réputation du chasseur d'inconscient, qui ne sera jamais convaincu d'erreur.",
        },
        {
          b: "p",
          t: "Sa conclusion d'ensemble tient en deux temps :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucun des huit arguments ne démontre l'impossibilité d'une science du social. (A)",
            "On ne s'accorde pas, d'autre part, sur la raison pour laquelle la science fonctionne là où elle fonctionne : le problème de la nature de la science reste ouvert. (B)",
            "Donc on ne peut pas exclure a priori les sciences sociales : il faut voir si elles possèdent les traits que diverses théories jugent essentiels à la science. (conclusion)",
          ],
        },
        {
          b: "retenir",
          t: [
            "Huit arguments pour la spécificité : idiographique, holiste, complexité, signification, construction sociale, construction individuelle, effet Pirandello, statut cognitif spécial.",
            "Gellner n'en tient aucun pour une démonstration d'impossibilité. L'argument de la signification établit au plus qu'on ne peut identifier les événements par leurs significations, non qu'ils ne soient pas déterminés.",
            "Le naturalisme est presque devenu une définition du positivisme, mot péjoratif ; le débat est autant de vocabulaire que de fond.",
          ],
        },
      ],
    },
    {
      id: "holisme-individualisme",
      titre: "Holisme, individualisme, réductionnisme et émergence",
      blocs: [
        {
          b: "p",
          t: "Faut-il, pour expliquer un phénomène social (une révolution, un krach, un taux de suicide), le ramener à ce que pensent et font des individus ? Ou bien le tout social a-t-il ses propriétés et ses lois, que l'analyse des parties manque ? Cette querelle traverse les sciences sociales depuis le xixe siècle. Elle porte d'abord sur la **nature** de la société (existe-t-elle autrement que comme somme d'individus ?), ensuite sur la **forme** des explications (doivent-elles passer par les individus ?).",
        },
        {
          b: "def",
          titre: "individualisme et holisme méthodologiques",
          t: [
            "L'**individualisme méthodologique** soutient que toute explication d'un phénomène social doit se ramener aux buts, aux croyances et aux actions des individus ; on n'y recourt à des entités collectives (l'État, la classe) que par commodité de langage. Le terme est dû à Joseph Schumpeter (1908), et Max Weber en donne la formule classique : il faut traiter les collectivités comme des résultats et des modes d'organisation d'actions individuelles.",
            "Le **holisme méthodologique** (ou collectivisme) soutient que certains faits sociaux ne s'expliquent que par d'autres faits sociaux, ou par la structure du tout. Nowak rappelle les noms métaphysiques de cette opposition : les holistes sont parfois dits « réalistes » (les groupes existent réellement), les individualistes « nominalistes » (seuls les individus, ou leurs propriétés, existent).",
          ],
        },
        {
          b: "piege",
          titre: "Trois sens à ne pas mêler",
          t: "On confond souvent : (1) une thèse **ontologique** (les groupes existent-ils ?), (2) une thèse **méthodologique** (les explications doivent-elles passer par les individus ?), (3) une position **politique** (l'« individualisme » comme idéal de liberté individuelle). Un défenseur de l'individualisme méthodologique peut être socialiste, un holiste peut être libéral. Le « holisme » dont parlent ici les sciences sociales est aussi différent du holisme de Duhem et de Quine sur la confirmation des hypothèses (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        { b: "h", t: "Le holisme : Durkheim, la totalité, les relations internes" },
        {
          b: "p",
          t: "Émile Durkheim (*Les règles de la méthode sociologique*, 1895) pose que les **faits sociaux** doivent être traités « comme des choses » : ils sont extérieurs aux individus et s'imposent à eux. Le taux de suicide d'un pays est un fait social : il n'est la propriété d'aucun individu, et il s'explique par d'autres faits sociaux (l'intégration des groupes), non par la psychologie des suicidés. Maurice Mandelbaum (« Societal facts », 1955) en tire un argument conceptuel : certaines propriétés des individus ne se décrivent qu'en termes sociaux (être caissier, être électeur), de sorte que la société reste incluse dans la description de chaque individu.",
        },
        {
          b: "p",
          t: "Gellner présente le holisme (son deuxième argument) sous une forme plus métaphysique : la société est une unité, régie par le **principe des relations internes** (chaque chose est ce qu'elle est par ses relations avec tous les autres éléments du système). L'enquête empirique, qui ne traite par hypothèse que des faits isolés, défigure la totalité, et elle peut même servir l'ordre établi en dissimulant la réalité sociale (Adorno et d'autres, *De Vienne à Francfort*, titre français de *The Positivist Dispute in German Sociology*, 1976). Gellner relève que la grande invention de la métaphysique traditionnelle fut la réalité des objets abstraits ; l'idée holiste en est la version moderne, une « socio-métaphysique ». Il note une variante idéologique : seule une élite détenant un accès privilégié au vrai (Adorno, Habermas) percevrait la totalité.",
        },
        { b: "h", t: "L'individualisme : Weber, Popper, Boudon, Coleman" },
        {
          b: "p",
          t: "Karl Popper (*La société ouverte et ses ennemis*, 1945 ; *Misère de l'historicisme*, 1957) est le père de l'individualisme méthodologique tel que le discutent les philosophes des sciences. Il y ajoute une nuance importante : il rejette le **psychologisme** (réduire le social à la psychologie des individus) et recommande de partir de la **situation** de l'acteur : institutions, traditions, ressources, informations. L'explication individualiste est donc une « logique de la situation ». Popper défend, d'autre part, l'existence d'un « troisième monde » d'objets objectifs (*La connaissance objective*, 1972), ce qui montre que son individualisme n'est pas un nominalisme radical.",
        },
        {
          b: "p",
          t: "Raymond Boudon (*Effets pervers et ordre social*, 1977 ; *La logique du social*, 1979) en a fait le cœur de sa sociologie : des actions individuelles raisonnables peuvent produire, par agrégation, des résultats que personne n'a voulus. James Coleman (*Foundations of Social Theory*, 1990) en donne un schéma en trois temps, la « baignoire » de la sociologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Du macro au micro", t: "Les situations sociales (institutions, normes) orientent les croyances et les désirs des individus. Exemple de Coleman : la doctrine protestante modifie les valeurs des fidèles." },
            { titre: "2. Du micro au micro", t: "Les individus agissent à partir de leurs croyances et de leurs désirs : c'est le niveau de l'explication par les raisons de l'agent." },
            { titre: "3. Du micro au macro", t: "Les actions individuelles s'agrègent en résultat collectif, qui peut n'avoir été voulu par personne. Exemple de Thomas Schelling (*Micromotives and Macrobehavior*, 1978) : des habitants qui préfèrent seulement n'être pas trop minoritaires dans leur quartier produisent, de proche en proche, une ségrégation forte que nul ne cherchait." },
          ],
        },
        {
          b: "p",
          t: "Cet exemple montre qu'individualisme méthodologique ne signifie pas ignorer le collectif : l'agrégation est un phénomène de niveau collectif, que l'explication individualiste doit rendre intelligible. Steven Lukes (« Methodological individualism reconsidered », 1968) objecte que les descriptions d'individus emploient souvent des prédicats sociaux (« électeur », « propriétaire »), donc que l'élimination du social est impossible. Les individualistes répondent qu'on n'a pas besoin de nier les structures, seulement de les expliquer par les actions qui les font vivre.",
        },
        { b: "h", t: "Individus indépendants ou système" },
        {
          b: "p",
          t: "La cinquième dimension de Nowak reprend la question sous l'angle de la méthode empirique. Le « béhaviorisme pluraliste » de Don Martindale voit dans la société un conglomérat d'individus, dont on explique chacun par ses caractéristiques contextuelles (âge, revenu, milieu) : c'est la logique de l'**analyse de données d'enquête**. L'approche **systémique** voit des éléments interdépendants, qu'il faut replacer dans leur contexte. Nowak en tire un argument : la recherche par enquête correspond plutôt à la philosophie pluraliste, parce que le questionnaire traite les répondants comme des unités statistiquement indépendantes ; sa pertinence se juge donc sur cette hypothèse. Sur cette base, il y a des cas où la vision systémique convient mieux (réseaux de relations, contraintes de structure). La statistique a depuis développé des modèles **multiniveaux** qui réintroduisent le contexte, ce qui nuance la rigueur de l'opposition.",
        },
        { b: "h", t: "Les valeurs et l'action : la thèse de Quito" },
        {
          b: "p",
          t: "Emérita Quito, dans son article sur la valeur comme facteur de l'action sociale, soutient une thèse d'individualisme méthodologique par les valeurs. Selon elle, l'individu ne renonce jamais vraiment à ses valeurs en entrant dans une institution ; l'action collective est une juxtaposition d'actions individuelles ; l'institution est comme l'image agrandie de l'homme ; seule la **foule** dissout la personnalité et avec elle les valeurs individuelles. On peut présenter son raisonnement ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'action d'un groupe est la somme d'actions individuelles. (prémisse 1)",
            "L'individu garde son échelle de valeurs, sauf dans la foule. (prémisse 2)",
            "Donc l'explication du social se ramène à celle des individus : thèse d'individualisme méthodologique. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Elle ajoute un argument par la liberté : l'homme apporte avec lui son sens et son échelle de valeurs en société ; la société se compose d'individus dotés de libre arbitre, ou de « liberté d'indifférence » (le pouvoir de choisir sans raison déterminante, notion scolastique que Descartes traite dans la *Quatrième méditation* comme le plus bas degré de la liberté) ; il n'y a pas de « réaction de la société en tant que telle ». Elle cite Marx (*L'idéologie allemande*) : l'existence d'êtres humains vivants est la première condition de toute histoire humaine, et décrit la socialisation comme transmission de la culture accumulée (« enculturation », terme de Takdir Alisjahbana).",
        },
        {
          b: "p",
          t: "Objections. L'institution a des règles et des rôles qui contraignent, ce que les holistes soulignent : Marx lui-même dit, dans les *Thèses sur Feuerbach* (1845), que l'essence humaine est l'ensemble des rapports sociaux. L'idée que la foule dissout la personnalité vient de Gustave Le Bon (*Psychologie des foules*, 1895) ; la psychologie sociale contemporaine (Stephen Reicher, à propos d'émeutes) a montré que les foules suivent des normes et ne perdent pas toute identité. Quito donne enfin une typologie des groupes selon leur but, qui précise la place des valeurs dans chaque cas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "But éphémère", t: "Une queue, l'attente d'un transport : l'identité de but est brève, et l'individu garde entièrement son échelle de valeurs." },
            { titre: "Objectif difficile", t: "Un groupe révolutionnaire : il se constitue spontanément, à partir d'une volonté profondément ancrée, moins consciente, avec un but commun unique." },
            { titre: "Intérêt mutuel", t: "Institutions, clubs, partis, associations, syndicats : la motivation relève de l'intérêt ou du profit personnel, le but est permanent. Leur utilité sociale est incontestée, car aucune société ne subsiste sans la stabilité qu'offrent les institutions. L'État est une institution que les citoyens jugent souhaitable pour sa protection et ses avantages. La source n'en tire pas de conséquence, mais l'idée rappelle le contractualisme." },
          ],
        },
        { b: "h", t: "Réductionnisme et émergence" },
        {
          b: "def",
          titre: "réductionnisme, émergentisme",
          t: [
            "La troisième dimension de Nowak demande si les généralisations et les lois sur les agrégats humains s'expliquent par les lois d'**unités de niveau inférieur**, notamment les lois psychologiques du comportement (**réductionnisme** : la sociologie se ramène à la psychologie), ou si, à chaque niveau d'analyse, émergent des régularités et des propriétés irréductibles (**émergentisme** : un système a des propriétés qu'on ne peut pas dériver de ses composants).",
            "Pour la notion d'émergence faible et forte, qui vient de la philosophie de l'esprit, voir le chapitre « Âme, corps et dualisme » (Philosophie de l'esprit). Pour la réduction des théories (Nagel, 1961 : dériver les lois d'une théorie de celles d'une autre à l'aide de lois-ponts), voir aussi « Expérimentation, réductionnisme, systèmes et métascience », qui traite la biologie et les neurosciences.",
          ],
        },
        {
          b: "ex",
          t: "Jerry Fodor (« Special sciences », 1974) a donné un argument célèbre contre la réduction de la sociologie ou de l'économie : l'échange monétaire est réalisable de multiples façons (pièces, billets, chèques, écritures), sans trait physique commun. Une loi économique sur la monnaie ne se laisse donc pas traduire en loi physique, bien que chaque échange soit un événement physique. La **réalisabilité multiple** donne ainsi un appui à l'autonomie des niveaux.",
        },
        { b: "h", t: "Une fausse alternative ?" },
        {
          b: "p",
          t: "Nowak refuse de trancher entre réductionnisme et holisme en général. Il soutient que cette alternative peut être fausse : dans certains secteurs de la réalité, il y a de nombreuses interconnexions entre les lois de niveaux différents ; ailleurs, aucune relation réductive. La science contemporaine compte autant de connexions permettant la réduction que de ruptures qui l'empêchent, et peut-être en va-t-il de même pour la causalité, comme l'indiquerait la physique, où il oppose une relativité à la géométrie strictement déterministe et une théorie quantique essentiellement indéterministe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La réduction réussit dans certains secteurs de la science et échoue dans d'autres. (prémisse 1)",
            "La physique repose sur deux théories fondamentales, l'une déterministe, l'autre indéterministe. (prémisse 2, simplifiée)",
            "Donc on ne peut trancher a priori ni entre déterminisme et indéterminisme, ni entre réductionnisme et holisme : la réponse se joue secteur par secteur. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "La physique n'est pas si simple",
          t: "La phrase de Nowak est une simplification. La relativité générale est déterministe dans son formalisme classique, mais elle connaît des situations délicates (singularités, problème de la définition même du déterminisme en géométrie dynamique). La mécanique quantique a une évolution déterministe (l'équation de Schrödinger) et une règle de mesure probabiliste ; son interprétation reste débattue (Bohm lui rend le déterminisme, Everett supprime le hasard de la mesure). L'argument vaut comme illustration d'une prudence, pas comme leçon de physique.",
        },
        {
          b: "retenir",
          t: [
            "L'individualisme méthodologique (Weber, Popper, Boudon, Coleman) explique les phénomènes sociaux par les actions des individus et leur agrégation ; le holisme (Durkheim, Mandelbaum) soutient que le tout a ses faits propres.",
            "Popper inclut la situation sociale dans l'explication individualiste : il rejette le psychologisme.",
            "L'argument de la réalisabilité multiple soutient l'autonomie des niveaux ; Nowak tient l'alternative réductionnisme et holisme pour peut-être fausse en général.",
            "La thèse de Quito (l'individu garde ses valeurs sauf dans la foule) est un individualisme par les valeurs, que contredisent les rôles et les contraintes des institutions.",
          ],
        },
      ],
    },
    {
      id: "determinisme-rationalite",
      titre: "Déterminisme, liberté et rationalité",
      blocs: [
        { b: "h", t: "Déterminisme et indéterminisme" },
        {
          b: "p",
          t: "La quatrième dimension de Nowak oppose la causalité universelle à la liberté humaine. L'opposition de principe est ancienne ; l'objection pratique est propre aux sciences sociales : la causalité suppose des régularités **générales** (sans exception) et **universelles** (sans limite de lieu ni de temps), alors que les régularités sociales sont **statistiques** et « historiques », bornées dans l'espace et le temps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La causalité suppose des régularités générales et universelles. (prémisse 1)",
            "Les régularités sociales sont statistiques et bornées dans le temps et l'espace. (prémisse 2)",
            "Donc le modèle déterministe universel ne s'applique pas sans réserve au social. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Ce que l'argument ne conclut pas",
          t: "L'argument ne démontre pas que l'homme soit libre, ni que les sciences sociales soient impossibles : il dit seulement qu'un certain modèle de la causalité, celui des lois sans exception, ne s'y applique pas tel quel. Une régularité statistique peut s'expliquer par notre ignorance de causes déterministes, par l'agrégation de nombreux cas, ou par un hasard réel ; ces explications sont toutes compatibles avec la science. Il faut distinguer **déterminisme** (une thèse sur le monde), **prédictibilité** (une capacité de calcul) et **liberté** (une capacité d'agir selon ses raisons, qui peut s'accorder avec le déterminisme dans les doctrines dites compatibilistes, comme celle de Hume).",
        },
        {
          b: "histoire",
          titre: "Quetelet : la physique sociale",
          t: "Adolphe Quetelet (*Sur l'homme et le développement de ses facultés, ou Essai de physique sociale*, 1835) frappe ses contemporains en montrant la stabilité année après année de nombres de crimes, de mariages, de suicides. L'idée d'un « homme moyen » et de lois statistiques de la société relance le conflit entre déterminisme et libre arbitre : si les nombres sont stables, la volonté de chacun compte-t-elle ? Laplace avait donné, en 1814, l'image d'une intelligence qui, connaissant toutes les forces et positions, prédirait tout (*Essai philosophique sur les probabilités*). La réponse moderne est que la stabilité du tout n'implique pas la contrainte des parties.",
        },
        {
          b: "p",
          t: "Emérita Quito soutient la thèse opposée sous la forme d'une impossibilité : les théoriciens des sciences sociales ne viendront jamais à bout du problème des valeurs à cause de la **liberté**. Aucun procédé humain ne permet de prédire un acte futur et libre ; l'individu peut renier toute son échelle de valeurs, voire son sens primaire des valeurs ; les valeurs sont des repères, non les seuls moteurs de l'action sociale.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute prédiction suppose des régularités. (prémisse 1)",
            "L'acte libre peut rompre avec toute régularité passée. (prémisse 2)",
            "Donc une prédiction complète des actions humaines est impossible. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Cet argument établit au plus l'impossibilité de **prédire chaque individu**. Il n'exclut pas des régularités statistiques : les sciences sociales prédisent des agrégats (un taux de natalité, une participation électorale), non les actes particuliers, et c'est là que Nowak situe la difficulté du déterminisme. Il laisse aussi ouverte la question de savoir si la liberté est compatible avec la causalité.",
        },
        {
          b: "p",
          t: "**Éclairage islamique.** Le débat a une longue histoire en théologie, et les positions s'y distinguent avec précision. Les jabriyya (Jahm b. Ṣafwān) nient tout pouvoir réel de l'homme sur ses actes (*jabr*, contrainte). Les muʿtazilites, avec ʿAbd al-Jabbār, soutiennent que l'homme crée ses propres actes, ce qui fonde la responsabilité et la justice divine (voir le chapitre « Dieu, obligation et mensonge divin », Morale et métaéthique). Les ashʿarites posent que Dieu crée l'acte et que l'homme l'*acquiert* (*kasb*), position qu'ils veulent à mi-chemin ; les māturīdites accordent à l'homme un choix (*ikhtiyār*) réel. Fakhr al-Dīn al-Rāzī défend, par l'argument du motif déterminant (*dāʿī*), que l'acte se produit nécessairement dès que le pouvoir et le motif sont réunis ; voir « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit) et « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action » (Morale et métaéthique).",
        },
        {
          b: "p",
          t: "Le Coran énonce aussi un lien causal à valeur sociale entre l'état intérieur d'un peuple et son sort : « ذَٰلِكَ بِأَنَّ ٱللَّهَ لَمْ يَكُ مُغَيِّرًا نِّعْمَةً أَنْعَمَهَا عَلَىٰ قَوْمٍ حَتَّىٰ يُغَيِّرُوا۟ مَا بِأَنفُسِهِمْ وَأَنَّ ٱللَّهَ سَمِيعٌ عَلِيمٌ » (Coran 8:53). Traduction : « Il en est ainsi parce qu'Allah ne change pas une grâce qu'Il a accordée à un peuple, tant que ceux-ci ne changent pas ce qui est en eux-mêmes ; et Allah est Audient et Connaissant. » La sourate 13, verset 11, formule une idée voisine. Ces versets ont servi de fondement à des lectures où les sociétés obéissent à des régularités (*sunan*) tout en restant responsables de leurs choix, ce qui n'est ni du fatalisme ni de l'indétermination pure.",
        },
        {
          b: "histoire",
          titre: "Ibn Khaldūn et la science de la société",
          t: "Ibn Khaldūn (1332-1406), dans la *Muqaddima* (1377), fonde ce qu'il appelle la science du devenir social (*ʿilm al-ʿumrān*) : il cherche les causes de la naissance, de la force puis du déclin des dynasties, qu'il rattache à la cohésion du groupe (*ʿaṣabiyya*), au mode de vie (nomadisme et sédentarité), à l'économie. Il explique des phénomènes collectifs par des facteurs collectifs, ce qui rapproche son projet du holisme durkheimien, tout en traitant la société comme objet de régularités, non de volontés isolées.",
        },
        { b: "h", t: "Rationalité, irrationalité et nature humaine" },
        {
          b: "p",
          t: "La huitième dimension de Nowak oppose deux images de l'acteur. D'un côté, des acteurs **finalisés**, qui poursuivent des fins par des moyens, avec des mobiles conscients (de Weber à Parsons, et dans la théorie mathématique de la décision). De l'autre, une tradition qui, avec Freud et Pareto, voit des rationalisations ou des « dérivations » d'actions qui ne sont pas rationnelles. Vilfredo Pareto (*Traité de sociologie générale*, 1916) distingue les actions **logiques** (moyens adaptés aux fins) et **non logiques**, qui dominent selon lui, et dont les justifications (*dérivations*) masquent des sentiments constants (les *résidus*). La divergence est aussi méthodologique : explications nomothético-déductives, par lois générales, pour les unes ; explications idiographiques par la compréhension, pour les autres (voir « Expliquer et comprendre »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Action rationnelle en finalité", t: "Les moyens sont choisis en vue d'une fin, en tenant compte des conséquences prévisibles (Weber : *Zweckrational*)." },
            { titre: "Action rationnelle en valeur", t: "L'acteur obéit à une valeur qu'il juge impérative (l'honneur, la foi), indépendamment du succès (Weber : *Wertrational*)." },
            { titre: "Action affective", t: "Elle est dictée par une émotion actuelle : colère, vengeance, passion." },
            { titre: "Action traditionnelle", t: "Elle suit une habitude longtemps pratiquée, presque automatique." },
          ],
        },
        {
          b: "p",
          t: "Les quatre types d'action de Weber (*Économie et société*) ne décrivent pas des actions réelles mais des types idéaux, qu'une même conduite mélange. L'hypothèse de rationalité est aussi à nuancer : Herbert Simon parle de **rationalité limitée** (*Models of Man*, 1957), et Christopher Cherniak (*Minimal Rationality*, 1986) soutient qu'on ne peut exiger d'un agent fini la clôture logique complète de ses croyances ; on retrouve ce problème, en logique, dans « Les principes du savoir » (Logique épistémique) sous le nom d'omniscience logique.",
        },
        {
          b: "p",
          t: "La septième dimension oppose deux anthropologies sous-jacentes aux méthodes. La nature humaine **réactive** (B. F. Skinner, *Science and Human Behavior*, 1953 ; les béhavioristes radicaux) voit en l'homme un être qui répond à des récompenses et à des punitions, comme les rats d'un labyrinthe. La nature **créative** (les psychologues humanistes, Maslow, Rogers) voit en lui un être d'épanouissement personnel, de potentiel créateur. Des théories de l'échange, comme celle de George Homans (*Social Behavior*, 1961), occupent une position intermédiaire en ajoutant aux récompenses des règles de justice distributive. Le choix entre ces images oriente les méthodes : l'expérimentation en laboratoire va avec la première, l'entretien et l'observation participante avec la seconde.",
        },
        { b: "h", t: "Harmonie, conflit et fonctions" },
        {
          b: "p",
          t: "La sixième dimension oppose deux familles de théories. Les théories de l'**harmonie** (Spencer, Durkheim, Malinowski, Parsons) expliquent par les relations internes qui assurent le fonctionnement harmonieux et l'équilibre homéostatique du système : c'est le **fonctionnalisme**. Les théories du **conflit** (Marx, Simmel, Coser, Dahrendorf, les néomarxistes) soutiennent que conflit et dysfonctionnement caractérisent tout système, aux niveaux macro et micro.",
        },
        {
          b: "def",
          titre: "fonctions manifeste et latente",
          t: "Robert Merton (*Social Theory and Social Structure*, 1949) distingue deux sortes de conséquences d'une pratique. Une fonction **manifeste** est une conséquence voulue et reconnue ; une fonction **latente** est une conséquence ni voulue ni reconnue. Ces notions permettent de poser une catégorie de questions fonctionnalistes (« à quoi sert cette pratique, au-delà de ce qu'on dit ? »), mais elles ne disent pas comment passer à un plan de recherche concret.",
        },
        {
          b: "ex",
          t: "Une association organise chaque année une tombola pour financer un voyage. Fonction manifeste : réunir des fonds. Fonction latente : renforcer les liens entre les membres, ce que personne ne visait mais qui contribue à la durée de l'association. Si la tombola cesse de rapporter, on peut continuer à la faire pour cette seconde raison.",
        },
        {
          b: "rem",
          t: "Nowak souligne que la méthodologie marxiste est un cas différent : elle pose des questions marxistes avec des concepts spéciaux fondés sur une vision marxiste de la réalité. Ni l'harmonie ni le conflit ne sont vrais a priori ; le choix dépend du secteur étudié (voir la section sur les modèles ontologiques). Les dangers de l'explication par la fonction sont étudiés dans « Théorie explicative et taxinomie : l'exemple des relations internationales ».",
        },
      ],
    },
    {
      id: "presupposes-modeles",
      titre: "Présupposés philosophiques, visions et ontologies moyennes",
      blocs: [
        {
          b: "p",
          t: "Si toute recherche suppose des choix de fond, la méthodologie des sciences sociales est-elle autre chose que de la philosophie déguisée ? Cette section présente d'abord la thèse sceptique, puis la réponse de Nowak, qui distingue trois sortes de présupposés, puis le rôle (limité mais réel) de la philosophie dans la création scientifique.",
        },
        { b: "h", t: "La thèse de Hindess et la réponse de Nowak" },
        {
          b: "p",
          t: "Barry Hindess (*Philosophy and Methodology in the Social Sciences*, 1977) soutient que l'épistémologie, la méthodologie et la philosophie des sciences n'ont aucune base rationnelle et cohérente, que les problèmes qu'elles posent sont de faux problèmes, et qu'il ne saurait exister de méthodologie prescriptive rationnelle ou cohérente. Son raisonnement se reconstruit en cinq points.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La méthodologie prescrit des procédures pour produire ou contrôler les propositions, et les justifie par un argument philosophique.",
            "Ces procédures définissent ce qu'est une science.",
            "La connaissance scientifique n'est valide que si elle se conforme aux procédures.",
            "Donc la méthodologie ne peut pas être validée par la connaissance scientifique elle-même.",
            "La méthodologie est un produit de la philosophie, et la science une concrétisation de la méthodologie. Conclusion : ou bien le raisonnement est circulaire et tautologique, ou bien il repose sur un dogmatisme philosophique.",
          ],
        },
        {
          b: "p",
          t: "Nowak répond que tel n'est pas le cas, car la recherche repose sur **trois sortes de prémisses**, et non sur la seule philosophie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Présupposés empiriques", t: "Toute question présuppose des propositions admises comme valides sur l'objet. L'étude de la réduction de la dissonance cognitive (Festinger, *A Theory of Cognitive Dissonance*, 1957) suppose que la dissonance existe. S'ils sont explicites, c'est mieux ; s'ils sont erronés, la recherche les récusera." },
            { titre: "Présupposés normatifs", t: "Le choix d'une méthode repose aussi sur des jugements de valeur : ce qui vaut la peine d'être connu, à quel prix, avec quels risques pour les personnes étudiées. Voir la dernière section." },
            { titre: "Présupposés analytiques", t: "Le raisonnement lui-même repose sur les lois de la logique formelle et des mathématiques, qu'on ne soumet pas à l'expérience." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute étude empirique commence par des questions. (prémisse 1)",
            "Toute question présuppose des propositions admises comme valides sur l'objet. (prémisse 2)",
            "Le choix d'une méthode repose sur des propositions empiriques et sur des jugements de valeur. (prémisse 3)",
            "Le raisonnement repose sur les lois de la logique formelle et des mathématiques. (prémisse 4)",
            "Donc l'ensemble des présupposés de la recherche n'est pas philosophique au sens dogmatique : la méthodologie ne se réduit pas à des diktats philosophiques. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "Les méthodes reposent sur des savoirs préalables",
          t: "Un cyclotron, un microscope électronique, une chambre de Wilson ne sont utilisables en physique que grâce à des propositions établies par d'autres sciences. En sciences sociales, le phénomène de projection décrit par Freud fonde les tests projectifs (on lit la personnalité dans ce que la personne voit dans une tache) ; la corrélation entre revenu et niveau de vie fonde les indicateurs indirects de revenu (marque de voiture, consommation apparente). Une méthode est justifiée par des connaissances empiriques préalables qui rendent légitime son emploi pour un but cognitif donné.",
        },
        { b: "h", t: "La validité d'une méthode comme argument" },
        {
          b: "p",
          t: "Nowak donne un schéma formel de la validité d'une méthode. Soit *M* une méthode qui produit des résultats *Re*, censés être suffisamment proches des caractéristiques du monde réel *Rm*, et *PM* les présupposés sous lesquels elle les produit. Alors : si les présupposés sont exacts, et que la méthode est appliquée, les résultats sont exacts ; en notation, (*PM* ∧ *M*) → (*Re* ≈ *Rm*), le signe ≈ se lisant « suffisamment proche de ». Le symbole ≈ est perdu à l'extraction dans la source, qui le note par un trait ondulé. Avec $p$ pour *PM*, $q$ pour *M*, $r$ pour *Re* ≈ *Rm* :",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "p", "q"],
          conclusion: "r",
          legende: "Le modus ponens sur le schéma : des présupposés exacts et une méthode appliquée donnent des résultats fiables.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "¬r"],
          conclusion: "¬p ∨ ¬q",
          legende: "Le modus tollens : si les résultats ne correspondent pas au réel, alors un présupposé est faux ou la méthode a été mal appliquée. On ne peut pas en conclure $¬p$ seul.",
        },
        {
          b: "piege",
          titre: "Nier la conjonction, ce n'est pas nier un de ses membres",
          t: "Quand des résultats sont décevants, la tentation est de blâmer les présupposés théoriques (« la théorie est fausse ») ou, à l'inverse, l'exécution (« on a mal fait l'enquête »). La logique dit seulement que **l'un des deux** est en défaut, sans dire lequel. C'est la structure du problème de Duhem et de Quine, traité dans « Réfutabilité, démarcation et critique de la falsification ». Voir aussi « Arguments valides et sophismes formels » pour le modus tollens.",
        },
        { b: "h", t: "Une hiérarchie de présupposés" },
        {
          b: "p",
          t: "Les présupposés se hiérarchisent : les plus généraux, philosophiques, encadrent les plus spécifiques, empiriques ; la vérification empirique des seconds suppose les premiers. Les méthodes indirectes d'évaluation du mental (questionnaire, entretien clinique, test projectif, test d'intelligence) supposent, avec Dilthey, que l'individu pense et qu'on peut atteindre de façon indirecte mais fiable ce que contient son esprit, ainsi que d'autres hypothèses (la communication linguistique est possible ; l'individu est dans des conditions où il se sent libre de révéler ce qu'il pense). Elles reposent donc, en dernière instance, sur des hypothèses plus générales : on peut comprendre ce qui se passe dans l'esprit des gens.",
        },
        {
          b: "p",
          t: "Les méthodes d'évaluation causale (comparaison transculturelle, analyse des pistes causales ou *path analysis*, analyse multivariée) supposent que des phénomènes peuvent être liés par des rapports de causalité ; leur choix dépend de connaissances empiriques sur les variables (quantitatives ou qualitatives), la causation (univoque ou avec rétroaction, c'est-à-dire en interdépendance mutuelle), l'indépendance des « erreurs » ou leur dépendance statistique, la formation des groupes de contrôle (au hasard ou en grappes naturelles). Elles s'inscrivent dans une doctrine plus large de déterminisme social.",
        },
        {
          b: "ex",
          titre: "Pourquoi répartir au hasard",
          t: "On compare deux groupes d'élèves, l'un reçoit un nouvel enseignement, l'autre non. Si les élèves sont choisis par leurs enseignants, les meilleurs pourraient aller au premier groupe, et l'écart de réussite ne serait pas dû à l'enseignement. La **répartition aléatoire** neutralise les variables qu'on n'a pas contrôlées, en les répartissant pareillement dans les deux groupes. Avant d'inférer une cause d'une corrélation, vérifier aussi le sens de la causation (y a-t-il une boucle de rétroaction ?) et l'indépendance des résidus ; sinon on commet le sophisme *cum hoc ergo propter hoc* (voir « Les sophismes : les reconnaître, y répondre », Argumentation formelle).",
        },
        {
          b: "p",
          t: "Certains présupposés ne sont que partiellement vérifiables. On ne peut pas vérifier que l'individu pense réellement ; le rejeter exigerait une philosophie du social différente et complexe. Des révisions fondamentales (une « révolution scientifique ») sont possibles mais rares. En science normale, des éléments provisoires et philosophiques se transforment lentement en science positive. Trois destins attendent une conjecture philosophique : elle est **confirmée** (elle devient science), **réfutée**, ou **laissée indécidée** (elle reste de la philosophie).",
        },
        { b: "h", t: "Le rôle de la philosophie : science normale et révolution" },
        {
          b: "p",
          t: "Les trois sortes de prémisses montrent un développement cumulatif des sciences, mais pas que la philosophie y contribue. Ce raisonnement vaut pour la « science normale » de Kuhn (voir « Paradigmes, incommensurabilité et choix des théories »), où les questions s'appuient sur des présupposés empiriques déjà vérifiés dans le paradigme. Pour une question d'une nouveauté telle qu'elle pourrait constituer une révolution, aucun corpus de connaissances contrôlées ne fournit de présupposés ; il faut alors des conjectures hardies sur la nature de la réalité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour les questions radicalement nouvelles, aucun corpus de connaissances contrôlées ne fournit de présupposés. (prémisse 1)",
            "Il faut donc hasarder des conjectures sur la nature de la réalité. (de 1)",
            "L'histoire de la pensée montre que la philosophie a fourni de telles conjectures. (prémisse 2)",
            "Donc la philosophie joue un rôle heuristique dans la recherche. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Nowak donne trois exemples : la société comme organisme (idée très ancienne, dont l'anthropologie scientifique attendra Malinowski et Radcliffe-Brown pour tirer des hypothèses vérifiables) ; le *Verstehen* de Dilthey, d'abord philosophique, puis employé en sciences sociales ; Marx, dont la dialectique hégélienne est devenue le matérialisme dialectique, qui a guidé des hypothèses vérifiables sur la structure de classes et les conflits. Il avance aussi une thèse historique : pendant vingt-cinq siècles, la philosophie a joué le rôle d'éclaireur de la science, source de conjectures spéculatives, vérifiées (devenues théories scientifiques) ou réfutées par les recherches qu'elles ont stimulées, et presque toutes les disciplines sont nées de la spéculation philosophique. Cette généralisation historique est discutable (certaines sciences viennent de métiers) ; voir « Science et philosophie : querelle, autonomisation, apports ».",
        },
        {
          b: "def",
          titre: "confirmation indirecte",
          t: "Quand une théorie issue de présupposés philosophiques réussit, ceux-ci sont **indirectement et partiellement confirmés**, par induction seulement, pour les secteurs de la réalité où elle opère, à condition qu'il y ait un lien logique avec les questions visées. C'est la corroboration (Popper) ou la confirmation (Hempel, Carnap) transmise du bas vers le haut : le succès d'une théorie n'établit pas définitivement ses présupposés (voir « Induction, abduction, confirmation et probabilité »).",
        },
        {
          b: "p",
          t: "Pour les hypothèses philosophiques, Nowak invoque le **principe d'économie** (le rasoir d'Ockham) : ne postuler que le nécessaire (entités nouvelles, types d'interrelations, changement ou stabilité) et formuler les hypothèses ontologiques au minimum, du type « il existe ou peut exister de telles entités, liées de telle sorte, changeantes ou stables ». Si la recherche donne alors des réponses sensées, elle confirme, ou du moins n'infirme pas, leur validité empirique.",
        },
        { b: "h", t: "Les visions : de l'image au concept" },
        {
          b: "p",
          t: "D'où viennent les questions radicalement nouvelles ? Nowak parle de **pensée préthéorique** : l'esprit préfère l'imagination et la visualisation à la précision verbale et logique. Cela donne des images, des « visions », des métaphores spatiales (positions « supérieures » et « inférieures » dans la structure sociale, systèmes en cases et en flèches). Une hypothèse neurophysiologique voudrait que cette phase créatrice sollicite l'hémisphère droit et la phase logique le gauche ; elle est trop schématique et ne doit pas s'enseigner comme un fait.",
        },
        {
          b: "piege",
          titre: "Prendre la métaphore pour la réalité",
          t: "Les cases et les flèches sont utiles, mais les relations sociales ne fonctionnent pas comme les circuits d'un téléviseur. L'image est une source de questions, non une description. Il faut aussi distinguer, dans une image détaillée, les éléments **logiquement nécessaires** pour amorcer une question nouvelle et les ornements qui précisent les premiers ou répondent à un besoin psychologique (une Gestalt).",
        },
        {
          b: "def",
          titre: "modèle ontologique, cadre de référence",
          t: "Les « visions » sont le plus souvent **structurales** : elles montrent les éléments du tout visualisé. Elles se traduisent en concepts, qui forment un système classificatoire ou **cadre de référence** donnant leur signification théorique aux phénomènes. La chaîne est : vision (image floue), concepts (verbalisation de la structure), cadre de référence classificatoire, théories propositionnelles. Les modèles ontologiques sont ces visions, source de questions et d'hypothèses.",
        },
        {
          b: "def",
          titre: "proposition elliptique",
          t: "Les propositions des visions sont rarement générales ; ce sont souvent des **propositions elliptiques** : des énoncés dont les quantificateurs et les conditions de validité sont sous-entendus, ce qui exagère leur généralité (« les ouvriers votent à gauche »). Pour être contrôlées, elles doivent être complétées (dans quelle mesure, où, à quelles conditions) et prendre la forme « X est parfois en relation avec Y » ou « X peut être en relation avec Y ». Ces énoncés de forme existentielle ou modale suffisent à formuler des problèmes et des hypothèses vérifiables. Voir « Les quantificateurs » (Logique des prédicats) pour *tous* et *quelques*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Modèles à contenu", t: "Ils sont liés à des aspects essentiels précis : l'existence de classes sociales, d'esprits humains." },
            { titre: "Modèles formels", t: "Sans contenu propre : la typologie des relations statistiques et le modèle de processus causal multivarié (Lazarsfeld), le fonctionnalisme formel d'Ernest Nagel, les analyses de dynamique de processus, la cybernétique, la théorie générale des systèmes. Un modèle formel s'applique à toute science dont les objets satisfont ses hypothèses, mais ne devient empirique que si l'on prouve son applicabilité." },
          ],
        },
        {
          b: "rem",
          t: "Nowak met en garde contre certains modélisateurs mathématiques ou cybernétiques qui revendiquent l'étiquette « empirique » alors qu'ils construisent des univers seulement logiquement ou mathématiquement possibles. La distinction entre les deux sortes de modèles est analytique : en pratique, elles se présentent ensemble ; même la vision la plus simple pose un ensemble plus ou moins lâche de variables, une « grappe ».",
        },
        { b: "h", t: "Philosophie générale et science particulière" },
        {
          b: "p",
          t: "Les présupposés empiriques et philosophiques méritent-ils le nom de philosophiques ? Hindess, citant Winch, répond par une distinction : le savant explore la nature, les causes et les effets d'objets et de processus réels **particuliers** ; le philosophe s'occupe de la réalité **en tant que telle** (l'ontologie traite des traits les plus généraux du réel). Nowak accepte la distinction mais soutient que les modèles ontologiques des sciences sociales sont des compléments au savoir partiel de l'humanité, ajoutés par l'intuition et l'imagination. Ils offrent un tableau partiel de la réalité sociale, vue d'une perspective particulière.",
        },
        { b: "h", t: "Les ontologies moyennes et la complémentarité" },
        {
          b: "def",
          titre: "ontologie moyenne",
          t: [
            "Par analogie avec les **théories de moyenne portée** de Merton (limitées à un domaine précis, entre l'hypothèse de travail ponctuelle et la grande théorie globale), Nowak appelle **ontologies moyennes** des modèles philosophiques partiels, perspectivistes et complémentaires des phénomènes sociaux : le même principe de modestie appliqué aux présupposés sur ce qui existe.",
            "Elles s'opposent à la prétention à la validité universelle. La psychanalyse devient toute la psychologie pour les fidèles de Freud, d'où le danger du « révisionnisme » ; pour les ethnométhodologues, l'analyse multivariée des questionnaires est une pseudo-science, et réciproquement.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les perspectives sociologiques prétendent parfois à une vérité totale. (prémisse 1)",
            "Chaque modèle est partiel par construction. (prémisse 2)",
            "Donc on doit remplacer l'exclusivité des écoles par leur complémentarité. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "La construction d'un modèle par le chercheur se fait ainsi : (1) il suppose, par bon sens, l'existence de certains objets et caractéristiques, en y ajoutant les présupposés de recherches antérieures ; (2) il restructure conceptuellement les phénomènes avec de nouveaux concepts ; (3) il énumère les variables pertinentes (les cases) ; (4) il trace des flèches ; (5) il laisse pour plus tard les valeurs des variables et l'existence et la force des relations. Le modèle définit une stratégie de recherche sans être une théorie universelle. Il s'adapte à la société étudiée : conflit ou harmonie sont plus féconds selon les sociétés ; les comportements s'expliquent par conditionnement ou par réflexion morale ; la société est conglomérat d'individus ou système cohérent selon la situation. Aucun modèle n'est vrai a priori.",
        },
        {
          b: "p",
          t: "La conclusion de Nowak est un pluralisme raisonné. Deux présupposés « opposés » ne sont pas pour autant empiriquement contradictoires dès lors qu'ils ne sont pas logiquement contradictoires. Seule la connaissance empirique, ou des conjectures ontologiques intuitives, peut décider, cas par cas ou pour une classe de cas, si les deux, l'un ou aucun fournit des suppositions valides et fécondes ; ce sont les études ultérieures qui montreront dans quelle mesure plusieurs « options ontologiques » jugées exclusives se révèlent valides. L'option philosophique n'a donc pas à précéder la recherche : elle s'éprouve par elle.",
        },
        {
          b: "rem",
          titre: "Problème de la recherche et rapport de recherche",
          t: "En sciences sociales, la formulation définitive du problème n'intervient souvent qu'après la collecte et l'analyse des données. Il faut donc distinguer le problème de recherche formulé au départ du problème tel qu'il est présenté dans le rapport final, qui est plutôt le problème *du rapport*. Nowak renvoie, pour la validité de l'induction, à son propre travail sur ses hypothèses logiques et empiriques.",
        },
        {
          b: "retenir",
          t: [
            "Nowak répond à Hindess : la recherche s'appuie sur trois sortes de présupposés (empiriques, normatifs, analytiques), pas sur la seule philosophie.",
            "Le schéma (PM ∧ M) → (Re ≈ Rm) est un modus ponens ; sa contraposée dit qu'un échec met en cause un présupposé ou l'application, sans désigner lequel.",
            "La philosophie est heuristique pour les questions radicalement nouvelles ; la réussite d'une théorie ne la confirme qu'indirectement et partiellement.",
            "Les modèles ontologiques sont partiels : on remplace l'exclusivité des écoles par la complémentarité des ontologies moyennes, et la recherche décide.",
          ],
        },
      ],
    },
    {
      id: "theorie-explicative",
      titre: "Théorie explicative et taxinomie : l'exemple des relations internationales",
      blocs: [
        {
          b: "p",
          t: "Philippe Braillard (« Les sciences sociales et l'étude des relations internationales », 1984) applique ces questions à une discipline qui a cherché pendant trois décennies un statut scientifique : les relations internationales. Son analyse en tire des leçons pour toute théorie sociale. Il commence par dépasser un faux débat : celui qui oppose les approches classiques (intuition, analyse qualitative) aux approches « scientifiques » (quantification, formalisation). Ce n'est ni la quantification ni la formalisation qui donnent un caractère scientifique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "C1. Un objet délimité", t: "L'objet de recherche est précisément circonscrit." },
            { titre: "C2. Rupture avec le sens commun", t: "Les notions courantes sont remplacées par des concepts construits (la **rupture épistémologique** de Bachelard)." },
            { titre: "C3. Contrôle intersubjectif", t: "Les résultats sont soumis à la critique des pairs ; cette **intersubjectivité** remplace le recours généralisé à des procédures rigides." },
          ],
        },
        {
          b: "p",
          t: "Les outils quantitatifs et formels n'interviennent qu'après qu'un objet a été délimité, une problématique posée, un cadre conceptuel et des hypothèses adoptés (voir Knorr et Rosenau, dir., *Contending Approaches to International Politics*, 1969, pour la controverse). Cette idée est reprise du point de vue de la scientificité en général dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        { b: "h", t: "La théorie explicative nomothétique : une impasse ?" },
        {
          b: "def",
          titre: "positivisme épistémologique, théorie explicative",
          t: "Le **positivisme épistémologique** est ici l'idée d'une unité de la méthode scientifique, où les sciences sociales sont moulées sur les sciences de la nature. Les sciences nomothétiques ont ainsi visé une **théorie explicative** abstraite, générale et intemporelle : un modèle sélectionnant des variables et établissant des relations précises entre elles, qu'on teste contre le passé, contre le présent ou par la prévision, en remplaçant l'histoire par un laboratoire. Exemples cités : les corrélations sur les conflits armés, dans la ligne du projet *Correlates of War* de J. David Singer et Melvin Small, et les modèles de décision de Snyder, Bruck et Sapin (1962) et de Rosenau (1971).",
        },
        {
          b: "p",
          t: "Le bilan, selon Braillard, est que l'on est loin du but : le projet d'une théorie générale et intemporelle, indifférente au locuteur, au lieu et au moment du discours, est dans une impasse. Un modèle explicatif exige la sélection de variables significatives et l'établissement de relations précises entre elles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Modéliser, c'est sélectionner les facteurs significatifs et fixer leurs relations. (prémisse 1)",
            "La plupart des travaux listent seulement des variables. (prémisse 2)",
            "Donc la plupart des « modèles » sont de simples taxinomies ou cadres conceptuels, non des théories explicatives. (conclusion)",
          ],
        },
        {
          b: "def",
          titre: "taxinomie",
          t: "Une **taxinomie** est un classement ou un inventaire (de variables, de types) sans sélection ni relations précises. Elle est utile pour décrire, mais elle n'explique pas. Un **modèle explicatif** dit quelles variables comptent et comment elles agissent les unes sur les autres.",
        },
        {
          b: "ex",
          titre: "Allison et la crise de Cuba",
          t: "Graham Allison (*Essence of Decision*, 1971) lit la crise des missiles de Cuba (1962) par trois modèles de prise de décision : l'acteur rationnel, le processus organisationnel, la politique bureaucratique. Chaque modèle fait ressortir des variables propres, mais l'ouvrage n'établit pas de relations précises entre elles et ne dit pas comment intégrer les trois lectures. Braillard y voit une contribution descriptive et taxinomique, non une théorie explicative. Le reproche porte sur l'absence de règle d'articulation, non sur la valeur éclairante de chaque lecture.",
        },
        { b: "h", t: "Trois obstacles à une théorie intemporelle" },
        {
          b: "cartes",
          items: [
            { titre: "Le monocausalisme", t: "Le **réductionnisme** comme issue (expliquer par un facteur unique) a montré son incapacité devant la multidimensionnalité et les causes multiples. Exemple : Gaston Bouthoul réduit le conflit à la démographie (*L'infanticide différé*, 1970). Si un phénomène a plusieurs causes, un facteur unique ne suffit pas." },
            { titre: "L'historicité", t: "On ne choisit et n'ordonne les variables que dans la lecture d'une **conjoncture historique** donnée : la généralité tient aux variables potentielles, mais l'explication tient au cas. Deux comparaisons sont illégitimes : celle de la guerre froide et du Vietnam avec les conflits des xviiie et xixe siècles, et celle de la polarité (nombre de pôles de puissance) du système contemporain avec celle du xixe siècle, sans considérer la stratification et l'homogénéité idéologique et culturelle, qui changent le fonctionnement du système." },
            { titre: "La diversité culturelle", t: "Généraliser à partir d'une seule société (souvent les États-Unis) nie la diversité. La théorie doit être transculturelle, transsociétale, transnationale, et la diversité culturelle doit être au cœur du projet au même titre que la dynamique historique. Des auteurs (Roy Preiswerk, Bahgat Korany pour la politique étrangère) ont dénoncé cet **ethnocentrisme théorique**." },
          ],
        },
        {
          b: "p",
          t: "Reste le désir de généraliser : Braillard évoque d'autres sphères de généralisation, les **lois tendancielles** d'évolution (une direction de changement plutôt qu'une régularité sans exception) et les structures explicatives communes à des phénomènes différents (Boudon et Bourricaud). Il avertit du **danger téléologique**, qui consiste à expliquer et à justifier une évolution par son terme, comme le fait parfois le fonctionnalisme. Expliquer une institution par la fonction qu'elle remplit n'est donc pas toujours valide : on confond la conséquence d'une chose avec la raison de son existence, et l'on peut ainsi justifier l'état présent par son aboutissement. Gould et Lewontin (« The spandrels of San Marco and the Panglossian paradigm », 1979) donnent un avertissement analogue en biologie : tout trait n'est pas une adaptation, certains traits sont des sous-produits, comme les pendentifs d'une cathédrale, formés par l'architecture sans avoir été conçus pour leur décor.",
        },
        {
          b: "p",
          t: "Conclusion de Braillard : la diversité culturelle et la dynamique historique doivent être au cœur du projet théorique, pour répondre à la fois aux exigences d'une démarche nomothétique et à la contribution des sciences sociales à l'étude des relations internationales. Une théorie à la fois **générale** et **ouverte à l'histoire et aux cultures** est l'objectif réaliste. Les rapports entre savoir social et pouvoir (orientalisme, idéologie) sont traités dans « Savoir et pouvoir : marchandisation, idéologie, discours ».",
        },
        {
          b: "retenir",
          t: [
            "Pour Braillard, le caractère scientifique tient à un objet délimité, à la rupture avec le sens commun et au contrôle intersubjectif, non à la seule quantification.",
            "Un modèle explicatif sélectionne des variables et fixe leurs relations ; une liste de variables est une taxinomie.",
            "Trois obstacles : le monocausalisme, l'oubli de la conjoncture historique, l'ethnocentrisme théorique.",
            "Expliquer par la fonction ou par l'aboutissement d'une évolution expose au danger téléologique.",
          ],
        },
      ],
    },
    {
      id: "valeurs",
      titre: "Valeurs, neutralité et engagement",
      blocs: [
        {
          b: "p",
          t: "Les valeurs entrent dans la science de plusieurs façons, qu'il faut distinguer avant de se demander si la neutralité est possible. Le chercheur **choisit** ses objets ; il **décrit** ses données avec des concepts parfois chargés ; il **conclut**, et on lui demande parfois de recommander. Enfin, les valeurs sont elles-mêmes **objet d'étude** : comment les observer ? Le rapport du fait et de la valeur en morale (la loi de Hume, la question ouverte de Moore) est traité dans « Métaéthique, valeurs et faits » (Morale et métaéthique) ; on étudie ici les valeurs dans la science.",
        },
        { b: "h", t: "Weber : neutralité axiologique et rapport aux valeurs" },
        {
          b: "def",
          titre: "neutralité axiologique (Wertfreiheit)",
          t: [
            "Max Weber (« L'objectivité de la connaissance dans les sciences et la politique sociales », 1904 ; « Le sens de la neutralité axiologique dans les sciences sociologiques et économiques », 1917) demande de **séparer le jugement de fait du jugement de valeur**. La science peut établir les faits, indiquer les moyens adaptés à une fin, mesurer les conséquences d'un choix, mettre à jour la cohérence interne des fins ; elle ne peut pas décider entre des valeurs ultimes (le « polythéisme des valeurs »).",
            "Cette neutralité ne dit pas que les valeurs soient arbitraires, ni que le chercheur n'ait pas de convictions : elle exige qu'il ne présente pas ses convictions comme des résultats de la science. Le comportement du savant à l'égard de la vocation scientifique est étudié dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (éthique et normes de la science).",
          ],
        },
        {
          b: "def",
          titre: "rapport aux valeurs (Wertbeziehung)",
          t: "Pour Heinrich Rickert et Weber, le **rapport aux valeurs** est le critère par lequel le chercheur sélectionne, dans la masse infinie des faits, ceux qui méritent d'être étudiés. Il est inévitable (on n'étudie que ce qui importe à quelqu'un) et distinct du **jugement de valeur** (dire qu'une chose est bonne ou mauvaise).",
        },
        {
          b: "ex",
          t: "Choisir d'étudier la bureaucratie parce que son essor marque l'époque est un **rapport aux valeurs** : le thème importe. Conclure ensuite que « la bureaucratie est un mal » est un **jugement de valeur**, que l'enquête, par elle-même, n'établit pas. C'est la distinction qui répond à l'effet Pirandello de Gellner : l'engagement du chercheur dans le choix des problèmes ne rend pas partial son verdict sur les faits, pourvu que ce verdict reste soumis au contrôle d'autrui. Elle recoupe la distinction entre contexte de découverte et contexte de justification (Hans Reichenbach, 1938).",
        },
        { b: "h", t: "Contre la neutralité : Myrdal, l'engagement, les intérêts de connaissance" },
        {
          b: "p",
          t: "Gunnar Myrdal (*An American Dilemma*, 1944 ; *Objectivity in Social Research*, 1969) soutient que les partis pris des scientifiques sont si enracinés qu'ils s'insinuent à tous les stades de la recherche, et que ces biais sont **inévitables** : il faut les neutraliser en explicitant les valeurs plutôt qu'en les nier. Certains pensent alors que la sociologie doit être **engagée** : nul ne peut abstraire ses valeurs, et il vaut mieux affirmer d'emblée ses préférences dans la formulation des problèmes, la conduite de la recherche et les conclusions. Alvin Gouldner (*The Coming Crisis of Western Sociology*, 1970) et Howard Becker (« Whose side are we on? », 1967) ont défendu ce point de vue ; la théorie critique de Francfort aussi, dans la **querelle du positivisme** (*Positivismusstreit*, ouverte au congrès de Tübingen en 1961 entre Popper et Adorno, prolongée par Habermas) : Jürgen Habermas (*Connaissance et intérêt*, 1968) lie chaque forme de savoir à un intérêt de connaissance.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Neutralisme (Weber)", t: "Distinguer faits et valeurs ; ne pas mêler la politique à l'enseignement scientifique ; expliciter ses valeurs sans les imposer." },
            { titre: "Axiologisme (Myrdal, Gouldner)", t: "Les valeurs sont inévitables ; mieux vaut les assumer et les déclarer que prétendre à la neutralité." },
            { titre: "Position critique (Habermas)", t: "Chaque science a un intérêt directeur ; la sociologie critique vise l'émancipation." },
          ],
        },
        { b: "h", t: "Les valeurs dans les sciences de la nature" },
        {
          b: "p",
          t: "Emérita Quito soutient que les sciences physiques n'échappent pas non plus aux jugements de valeur : le physicien choisit ses données et leur importance selon un système de valeurs ; tout objectif, toute motivation implique une valeur. On peut la formuler ainsi : (1) toute motivation implique une valeur ; (2) le choix des données à retenir dépend de leur importance, donc de valeurs ; donc aucune science n'est exempte de jugements de valeur. Cette thèse confond parfois rapport aux valeurs et jugement de valeur, mais elle trouve un appui plus précis dans l'argument du **risque inductif**.",
        },
        {
          b: "def",
          titre: "risque inductif",
          t: "Richard Rudner (« The scientist qua scientist makes value judgments », 1953) soutient qu'accepter ou rejeter une hypothèse suppose de décider si les preuves sont **suffisantes**, et que ce seuil dépend de la gravité de l'erreur possible : on exigera plus de preuves pour déclarer un médicament sûr que pour affirmer une hypothèse sans conséquence. Le scientifique porte donc des jugements de valeur en tant que scientifique. Richard Jeffrey (1956) répond que le chercheur peut se borner à donner des probabilités sans accepter ni rejeter. Heather Douglas (*Science, Policy, and the Value-Free Ideal*, 2009) a repris l'argument sous le nom de risque inductif. Distinguer les valeurs **épistémiques** (précision, cohérence, simplicité, fécondité : celles de Kuhn, voir « Paradigmes, incommensurabilité et choix des théories ») des valeurs **non épistémiques** (morales, sociales, politiques) permet de cerner le débat : la science peut-elle, ou doit-elle, écarter les secondes ?",
        },
        { b: "h", t: "Valeurs primaires et valeurs secondaires (Quito)" },
        {
          b: "p",
          t: "Quito pose que la valeur est omniprésente dans les actes conscients et délibérés de l'homme, qu'elle est insaisissable et difficile à définir (on hésite entre l'éthique, « ce qui devrait être », et une simple appréciation du plaisir), et qu'on doit la traiter comme une donnée scientifique, puisque les sciences ne peuvent pas plus l'ignorer que la physique l'énergie. Elle distingue deux niveaux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valeurs primaires (profondes)", t: "Un sens profond du bien et du mal, de « ce qui devrait être », qui se dégage dès l'apparition de la conscience et se fixe pendant l'enfance (jusque vers douze ans selon elle) par les récompenses et les punitions reçues de ses parents, de ses maîtres ou de leurs substituts. L'être humain n'a pas de liberté pour former cette échelle ; c'est une sorte de surmoi freudien, en partie inconscient, que nulle intervention morale ne remplace plus tard." },
            { titre: "Valeurs secondaires (superficielles)", t: "L'échelle consciente des plaisirs, avantages, préférences, qui se construit dans le cadre du système primaire, entre le meilleur et le pire. Elle est relative, modifiable par l'expérience, la société, l'éducation et les moyens d'information, indissociable de la liberté, et se stabilise à la vieillesse, lorsque les deux niveaux coïncident." },
          ],
        },
        {
          b: "p",
          t: "Quito en tire trois principes : (a) les valeurs de l'individu se retrouvent dans celles de sa société ; (b) les valeurs secondaires sont indissociables de la liberté humaine ; (c) elles sont constamment modifiées, parfois radicalement, au cours de la vie. Voici l'argument qui conclut sa première partie (« Philosophie des valeurs »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La science étudie ce qu'elle peut mesurer. (prémisse 1)",
            "Les valeurs primaires ne sont pas mesurables : aucun étalon scientifique ne permet de mesurer leur profondeur et leur étendue. (prémisse 2)",
            "Pourtant, les valeurs primaires déterminent buts et motivations, et les spécialistes des sciences sociales veulent les étudier pour déterminer le comportement. (prémisse 3)",
            "Donc l'étude scientifique du comportement achoppe sur ses fondements axiologiques. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Ce que cette théorie a de fragile",
          t: "La théorie des deux niveaux est une thèse de Quito, non un résultat établi. Plusieurs points sont discutables : la fixation à douze ans, la faiblesse de la liberté dans la formation du sens moral, l'idée que le conditionnement par récompenses et punitions suffit à produire un sens du bien et du mal. La première prémisse de l'argument est aussi contestable : la science n'étudie pas seulement ce qu'elle mesure, et l'on a développé des indicateurs indirects des valeurs (échelles d'attitudes, enquêtes mondiales sur les valeurs, entretiens). Nowak lui-même reconnaît que des méthodes indirectes peuvent donner accès au contenu de l'esprit, sous réserve d'hypothèses vérifiables. L'argument montre une difficulté, non une impossibilité.",
        },
        {
          b: "p",
          t: "La théorie islamique des valeurs aborde la question à partir d'autres termes : *ḥusn* et *qubḥ* (le beau, le bon, et leurs contraires), l'obligation, le rôle de la raison. Voir les chapitres « Ḥusn et qubḥ : définitions et trois sens » et « Al-Ījī : la raison ne fonde pas la valeur » (Morale et métaéthique). On y retrouve, sous une autre forme, la question de savoir si la valeur est connaissable par la raison ou seulement posée par la révélation.",
        },
        {
          b: "retenir",
          t: [
            "Weber sépare jugement de fait et jugement de valeur (neutralité axiologique) mais admet le rapport aux valeurs dans le choix des objets : on ne peut opposer sans nuance neutralité et engagement.",
            "Pour Myrdal, les biais sont inévitables : il faut expliciter les valeurs ; pour les tenants de l'engagement, mieux vaut les assumer.",
            "Rudner : accepter une hypothèse suppose un seuil de preuve qui dépend de la gravité de l'erreur, donc de valeurs (risque inductif).",
            "Quito distingue valeurs primaires, profondes, non quantifiables, et valeurs secondaires, conscientes et relatives ; sa théorie est une thèse, non un résultat établi.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["verstehen"], type: "qcm",
      question: "Parmi ces auteurs, lesquels associe-t-on au *Verstehen* (comprendre) ?",
      options: [
        o("Dilthey et Weber", "Oui : Dilthey fait de la compréhension la méthode des sciences de l'esprit, Weber de la sociologie compréhensive.", true),
        o("Skinner et Lundberg", "Ce sont des représentants du pôle observationniste, pour qui le *Verstehen* est un mysticisme préscientifique.", false),
        o("Hempel et Oppenheim", "Ils sont les auteurs du modèle nomologico-déductif de l'*explication*, non du *Verstehen*.", false),
        o("Windelband et Quetelet", "Windelband distingue nomothétique et idiographique, Quetelet fonde la physique sociale statistique : ni l'un ni l'autre n'est l'auteur du *Verstehen*.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["verstehen"], type: "vraifaux",
      affirmation: "Pour les partisans du *Verstehen* (Dilthey, Weber), on peut expliquer l'action humaine sans tenir compte de ce qu'elle signifie pour l'acteur.",
      juste: false,
      pourquoi: "Faux : le *Verstehen* consiste justement à comprendre le sens que les acteurs donnent à leurs actions. Ce sont les béhavioristes (Skinner) qui rejettent cette voie.",
    },
    {
      id: "e3", niveau: 1, notions: ["holisme"], type: "qcm",
      question: "Selon l'individualisme méthodologique, expliquer un phénomène social, c'est :",
      options: [
        o("Le ramener aux buts et aux croyances des individus", "Oui : on n'invoque des entités collectives que par commodité de langage (Weber, Popper).", true),
        o("Le rattacher à une loi de l'histoire", "C'est le projet de l'historicisme, que Popper combat dans *Misère de l'historicisme*.", false),
        o("Le décrire comme un tout irréductible à ses parties", "C'est la position holiste, opposée à l'individualisme méthodologique.", false),
        o("En mesurer la fréquence", "Mesurer une fréquence est une description statistique, qui ne dit pas comment on explique.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["nomo-idio"], type: "qcm",
      question: "Quel couple d'adjectifs oppose la recherche de lois générales et la description de faits singuliers ?",
      options: [
        o("Nomothétique et idiographique", "Oui : c'est la distinction de Windelband (1894), reprise par Rickert.", true),
        o("Analytique et synthétique", "Cette distinction (Kant) porte sur les jugements, selon que le prédicat est contenu ou non dans le sujet.", false),
        o("Holiste et individualiste", "Ce couple porte sur le rapport du tout et des parties, non sur la généralité des énoncés.", false),
        o("Manifeste et latent", "Ce couple (Merton) distingue deux sortes de fonctions d'une pratique.", false),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["nomo-idio"], type: "vraifaux",
      affirmation: "Au sens de Windelband, l'histoire est une science typiquement nomothétique.",
      juste: false,
      pourquoi: "Faux : l'histoire décrit des faits singuliers, elle est idiographique. C'est la physique qui est le modèle de la science nomothétique.",
    },
    {
      id: "e6", niveau: 1, notions: ["gellner"], type: "nombre",
      question: "Combien d'arguments en faveur de la spécificité des sciences humaines Gellner examine-t-il ?",
      reponse: 8,
      pourquoi: "Huit : idiographique, holiste, complexité, signification, construction sociale, construction individuelle, effet Pirandello, statut cognitif spécial.",
    },
    {
      id: "e7", niveau: 1, notions: ["axes"], type: "nombre",
      question: "Combien de dilemmes de fond Sztompka distingue-t-il dans la sociologie (naturalisme et antinaturalisme, etc.) ?",
      reponse: 6,
      pourquoi: "Six couples : naturalisme, réductionnisme, cognitivisme, neutralisme, passivisme, collectivisme, chacun avec son opposé.",
    },
    {
      id: "e8", niveau: 2, notions: ["raisons"], type: "qcm",
      question: "Dans le modèle nomologico-déductif de Hempel, que déduit-on ?",
      options: [
        o("L'événement à expliquer, à partir de lois générales et de conditions initiales", "Oui : l'*explanandum* est déduit de l'*explanans* (lois plus conditions).", true),
        o("Les lois générales, à partir de l'événement observé", "Ce serait une induction, non une déduction ; le modèle va des lois à l'événement.", false),
        o("Le sens subjectif de l'action, à partir du contexte", "C'est le projet de la compréhension (Verstehen), non du modèle de Hempel.", false),
        o("Les valeurs de l'acteur, à partir de son milieu", "Le modèle ne traite pas des valeurs ; il porte sur la forme logique de l'explication.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["verstehen"], type: "vraifaux",
      affirmation: "Weber oppose le *Verstehen* à l'explication causale : pour lui, on ne peut choisir que l'un des deux.",
      juste: false,
      pourquoi: "Faux : la sociologie de Weber veut comprendre l'activité sociale par interprétation et expliquer causalement son déroulement. L'interprétation doit satisfaire une adéquation de sens et une adéquation causale.",
    },
    {
      id: "e10", niveau: 2, notions: ["axes"], type: "qcm",
      question: "Qu'est-ce que la métasociologie ?",
      options: [
        o("La branche de la sociologie qui analyse les présupposés et les jugements de valeur sous-jacents aux théories et aux méthodes", "Oui : le terme est lancé par Paul Furfey (1953).", true),
        o("Une sociologie qui s'applique aux sociétés d'autres planètes", "Aucun rapport : le préfixe *méta* désigne ici un discours sur la discipline.", false),
        o("La théorie mathématique des réseaux sociaux", "Les réseaux relèvent de la sociologie formelle, non de l'examen des présupposés.", false),
        o("La méthode qui consiste à n'étudier que les groupes de grande taille", "Aucun lien : il s'agit d'une réflexion sur les fondements de la discipline.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["presupposes"], type: "qcm",
      question: "Quelles sont, selon Nowak, les trois sortes de prémisses d'une recherche ?",
      options: [
        o("Empiriques, normatives et analytiques", "Oui : propositions admises sur l'objet, jugements de valeur, lois de la logique et des mathématiques.", true),
        o("Ontologiques, théologiques et politiques", "Ce n'est pas la liste de Nowak ; l'ontologie est déjà incluse dans les présupposés empiriques et philosophiques.", false),
        o("Inductives, déductives et abductives", "Ce sont des types d'inférence, non des sortes de prémisses d'une recherche.", false),
        o("Nomothétiques, idiographiques et statistiques", "Ce sont des types d'énoncés ou de méthodes.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["presupposes"], type: "vraifaux",
      affirmation: "Selon Nowak, le choix d'une méthode repose uniquement sur des propositions empiriques.",
      juste: false,
      pourquoi: "Faux : il repose aussi sur des jugements de valeur (présupposés normatifs), et le raisonnement suppose les lois de la logique (présupposés analytiques).",
    },
    {
      id: "e13", niveau: 2, notions: ["rationalite"], type: "qcm",
      question: "Une association organise une tombola pour financer un voyage ; elle renforce aussi, sans que personne l'ait cherché, les liens entre les membres. Au sens de Merton, ce renforcement est :",
      options: [
        o("Une fonction latente", "Oui : c'est une conséquence ni voulue ni reconnue.", true),
        o("Une fonction manifeste", "Une fonction manifeste est voulue et reconnue ; ici, c'est le financement du voyage.", false),
        o("Une dysfonction", "Une dysfonction nuit au système ; ici, l'effet est favorable.", false),
        o("Une action traditionnelle", "Cela relève de la typologie de Weber, non de celle de Merton.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["modeles"], type: "qcm",
      question: "Laquelle de ces propositions est typiquement « elliptique » au sens de Nowak ?",
      options: [
        o("« Les ouvriers votent à gauche. »", "Oui : la généralité est exagérée et les conditions (où, quand, dans quelle mesure) sont sous-entendues.", true),
        o("« Certains ouvriers votent à gauche. »", "Cette forme existentielle est explicitement limitée ; elle est testable.", false),
        o("« En France, en 1981, 60 % des ouvriers ayant voté ont voté à gauche. »", "Les conditions de lieu, de date et de mesure sont indiquées : ce n'est pas elliptique.", false),
        o("« Si un ouvrier vote à gauche, alors il vote. »", "C'est une trivialité logique, non une généralité abusive.", false),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["theorie"], type: "vraifaux",
      affirmation: "Un inventaire de variables, sans sélection ni relations précises entre elles, est une taxinomie plutôt qu'un modèle explicatif.",
      juste: true,
      pourquoi: "Vrai : un modèle explicatif sélectionne les variables significatives et établit leurs relations ; une simple liste classe sans expliquer.",
    },
    {
      id: "e16", niveau: 2, notions: ["reduction"], type: "qcm",
      question: "Qu'est-ce que l'émergentisme en sciences sociales ?",
      options: [
        o("La thèse que chaque niveau d'analyse a des régularités et des propriétés qu'on ne peut dériver du niveau inférieur", "Oui : le système a des propriétés irréductibles à celles de ses composants.", true),
        o("La thèse que la sociologie se ramène à la psychologie", "C'est le réductionnisme, l'inverse de l'émergentisme.", false),
        o("La thèse que seuls les individus existent", "C'est le nominalisme ou l'individualisme ontologique, qui est une autre question.", false),
        o("La thèse que les valeurs ne peuvent pas être étudiées", "Aucun rapport : l'émergence porte sur le rapport des niveaux.", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["determinisme"], type: "vraifaux",
      affirmation: "La stabilité statistique d'un taux social (par exemple le nombre annuel de mariages) prouve que les individus n'agissent pas librement.",
      juste: false,
      pourquoi: "Faux : une régularité statistique peut résulter de l'agrégation de nombreux choix individuels sans que ceux-ci soient contraints un à un. La stabilité du tout n'implique pas la contrainte des parties.",
    },
    {
      id: "e18", niveau: 3, notions: ["presupposes"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"],
      conclusion: "¬p ∨ ¬q",
      consigne: "Si les présupposés sont exacts (p) et la méthode bien appliquée (q), alors les résultats sont fiables (r). Or les résultats ne sont pas fiables. Cet argument est-il valide ?",
    },
    {
      id: "e19", niveau: 3, notions: ["presupposes"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"],
      conclusion: "¬p",
      consigne: "Mêmes prémisses : peut-on conclure que les présupposés sont faux ? Si l'argument n'est pas valide, donne un contre-exemple.",
    },
    {
      id: "e20", niveau: 3, notions: ["presupposes"], type: "formaliser",
      phrase: "Si les présupposés de la méthode sont exacts et si la méthode est bien appliquée, alors les résultats sont fiables.",
      dictionnaire: { p: "les présupposés de la méthode sont exacts", q: "la méthode est bien appliquée", r: "les résultats sont fiables" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e21", niveau: 3, notions: ["gellner"], type: "qcm",
      question: "Quelle est la réfutation propre de Gellner à l'argument de la signification ?",
      options: [
        o("Il établit seulement l'impossibilité d'identifier les événements par leurs significations, non l'absence de déterminisme", "Oui : comme le spectateur d'un film sait que la suite est déterminée par les bobines, nous pourrions être déterminés sans pouvoir le lire dans les significations.", true),
        o("Il montre que les significations ne jouent aucun rôle dans l'action", "Gellner ne nie pas le rôle des significations ; il nie qu'on puisse en tirer une impossibilité de la science.", false),
        o("Il prouve que toutes les cultures partagent les mêmes significations", "L'argument de la signification insiste sur la variété des cultures ; Gellner n'affirme pas leur identité.", false),
        o("Il établit que la causalité est une illusion", "Gellner ne soutient rien de tel ; il remarque seulement que l'argument ne prouve pas l'indétermination.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["holisme"], type: "qcm",
      question: "Dans le schéma de Coleman, quel lien explique qu'une action individuelle produise un résultat collectif que personne n'a voulu ?",
      options: [
        o("Du micro au macro : l'agrégation des actions", "Oui : l'exemple de Schelling (ségrégation d'habitants qui préfèrent seulement n'être pas trop minoritaires) illustre ce lien.", true),
        o("Du macro au micro : l'influence des normes sur les croyances", "Ce lien explique comment le contexte oriente les individus, non comment les actions s'agrègent.", false),
        o("Du micro au micro : de la croyance à l'action", "Ce lien décrit la décision de l'individu, non l'effet collectif.", false),
        o("Aucun : le schéma ne traite que de l'ordre social stable", "Au contraire, il sert surtout à expliquer des effets collectifs non intentionnels.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["holisme"], type: "vraifaux",
      affirmation: "Pour Popper, l'individualisme méthodologique revient à expliquer le social par la seule psychologie des individus.",
      juste: false,
      pourquoi: "Faux : Popper rejette le psychologisme et part de la situation de l'acteur (institutions, traditions, ressources). L'explication individualiste est une logique de la situation.",
    },
    {
      id: "e24", niveau: 3, notions: ["presupposes", "modeles"], type: "qcm",
      question: "Pourquoi répartir au hasard les sujets entre un groupe expérimental et un groupe de contrôle ?",
      options: [
        o("Pour neutraliser l'effet des variables non contrôlées, en les répartissant pareillement dans les deux groupes", "Oui : sinon l'écart observé pourrait tenir à une différence préalable entre les groupes.", true),
        o("Pour que les sujets sachent à quel groupe ils appartiennent", "Ce n'est pas le but ; on cherche plutôt à éviter les biais.", false),
        o("Pour garantir que l'effet observé est toujours causal", "Le hasard réduit les biais de sélection mais ne garantit pas à lui seul l'interprétation causale.", false),
        o("Pour remplacer l'hypothèse par une observation pure", "Aucune observation n'est pure ; le hasard sert le contrôle de l'hypothèse.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["determinisme"], type: "vraifaux",
      affirmation: "L'argument de Nowak sur le déterminisme conclut que l'homme est libre.",
      juste: false,
      pourquoi: "Faux : il conclut seulement que le modèle déterministe universel (régularités sans exception ni limite de lieu ou de temps) ne s'applique pas sans réserve au social, dont les régularités sont statistiques et bornées.",
    },
    {
      id: "e26", niveau: 3, notions: ["theorie"], type: "vraifaux",
      affirmation: "Selon Braillard, Allison établit des relations précises entre toutes les variables de ses trois modèles de la crise de Cuba.",
      juste: false,
      pourquoi: "Faux : Braillard lui reproche de ne pas préciser les relations entre variables et de ne pas dire comment intégrer les trois lectures ; c'est pour lui une contribution descriptive et taxinomique.",
    },
    {
      id: "e27", niveau: 3, notions: ["rationalite"], type: "qcm",
      question: "Un croyant refuse de renier sa foi malgré les risques, sans calcul des conséquences. Selon la typologie de Weber, son action est surtout :",
      options: [
        o("Rationnelle en valeur", "Oui : il obéit à une valeur qu'il juge impérative, indépendamment du succès.", true),
        o("Rationnelle en finalité", "Elle suppose un calcul des moyens et des conséquences en vue d'une fin, ce qui est ici absent.", false),
        o("Affective", "L'action affective est dictée par une émotion actuelle, non par une valeur assumée.", false),
        o("Traditionnelle", "Elle suit une habitude ; ici, la décision engage une conviction.", false),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["raisons"], type: "qcm",
      question: "Que soutient Davidson dans « Actions, Reasons, and Causes » (1963) ?",
      options: [
        o("Les raisons d'un agent (désir et croyance) sont aussi des causes de son action", "Oui : sans lien causal, on ne distinguerait pas agir *pour* une raison et agir en conformité avec elle.", true),
        o("Les raisons n'ont aucun rapport avec la causalité", "C'est la thèse que Davidson combat (Anscombe, Melden).", false),
        o("Toute explication d'action doit citer une loi psychologique stricte", "Davidson parle de causalité sans lois psychologiques strictes ; la thèse est plus fine.", false),
        o("On ne peut jamais expliquer une action", "Il maintient au contraire qu'on explique l'action par ses raisons.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["presupposes"], type: "qcm",
      question: "Selon Hindess, la méthodologie des sciences sociales est :",
      options: [
        o("Circulaire ou dogmatique, faute de validation par la connaissance scientifique elle-même", "Oui : Nowak lui répond par la distinction de trois sortes de prémisses.", true),
        o("Toujours validée par l'expérience", "C'est l'inverse de sa thèse : il nie qu'elle puisse l'être.", false),
        o("Réductible à la logique formelle", "Hindess ne soutient pas cela ; il parle de justifications philosophiques.", false),
        o("Une branche de la théorie des valeurs", "Aucun rapport avec sa thèse sur le statut des procédures.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["reduction"], type: "vraifaux",
      affirmation: "La phrase de Nowak selon laquelle la relativité est strictement déterministe et la théorie quantique essentiellement indéterministe est une simplification.",
      juste: true,
      pourquoi: "Vrai : la relativité générale pose des questions délicates de déterminisme, et la mécanique quantique a une évolution déterministe avec une règle de mesure probabiliste, selon l'interprétation retenue. La phrase illustre une prudence plus qu'un fait de physique.",
    },
    {
      id: "e31", niveau: 4, notions: ["valeurs"], type: "qcm",
      question: "Un chercheur étudie la bureaucratie parce que ce thème est central à son époque, puis conclut que « la bureaucratie est un mal ». Ces deux gestes sont, pour Weber :",
      options: [
        o("Un rapport aux valeurs (le choix du thème) et un jugement de valeur (la conclusion)", "Oui : le premier est inévitable et légitime, le second dépasse ce que l'enquête établit par elle-même.", true),
        o("Deux jugements de valeur, également illégitimes", "Le choix du thème est un rapport aux valeurs, que Weber admet.", false),
        o("Deux rapports aux valeurs, également légitimes", "La conclusion est un jugement de valeur, que la science ne peut pas fonder seule.", false),
        o("Deux énoncés de fait", "« Un mal » est une appréciation, non un fait.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["valeurs"], type: "vraifaux",
      affirmation: "Pour Rudner, accepter une hypothèse suppose de décider d'un seuil de preuve qui dépend de la gravité de l'erreur, donc d'un jugement de valeur.",
      juste: true,
      pourquoi: "Vrai : c'est l'argument du risque inductif (1953). Jeffrey (1956) a répondu qu'on peut s'en tenir à des probabilités, sans accepter ni rejeter.",
    },
    {
      id: "e33", niveau: 4, notions: ["valeurs"], type: "qcm",
      question: "Quelle objection vise la prémisse « la science n'étudie que ce qu'elle mesure » dans l'argument de Quito sur les valeurs primaires ?",
      options: [
        o("La science dispose d'indicateurs indirects et de méthodes qualitatives pour étudier des objets non directement mesurables", "Oui : échelles d'attitudes, enquêtes sur les valeurs, entretiens ; l'argument montre une difficulté, non une impossibilité.", true),
        o("Les valeurs sont toujours quantifiables avec précision", "C'est trop fort ; l'objection est plus modeste.", false),
        o("Les valeurs n'existent pas", "Ce serait contraire à la thèse de Quito comme à l'objection ; l'enjeu est de savoir comment les étudier.", false),
        o("La science n'étudie jamais le comportement humain", "L'argument porte sur les valeurs, non sur l'exclusion de tout comportement.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["heuristique"], type: "qcm",
      question: "Quelle conséquence Nowak tire-t-il de la réussite d'une théorie issue de présupposés philosophiques ?",
      options: [
        o("Ces présupposés sont confirmés indirectement et partiellement, par induction, pour les secteurs où la théorie opère", "Oui : le succès ne les établit pas définitivement.", true),
        o("Ils sont définitivement démontrés", "Une théorie réussie ne démontre pas ses présupposés ; l'induction ne donne pas de certitude.", false),
        o("Ils deviennent faux", "Rien ne permet cette inférence : le succès d'une théorie va en général dans le sens contraire.", false),
        o("Ils cessent d'être philosophiques et deviennent des conventions", "Aucune convention n'est en jeu : il s'agit de confirmation partielle.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["theorie"], type: "qcm",
      question: "Pourquoi Braillard juge-t-il illégitime de comparer des systèmes internationaux selon la seule polarité ?",
      options: [
        o("Parce que d'autres traits structurels (stratification, homogénéité idéologique et culturelle) changent le fonctionnement du système", "Oui : la comparaison suppose de neutraliser ces traits, ce qu'on ne fait pas.", true),
        o("Parce que la polarité est impossible à mesurer", "Le grief ne porte pas sur la mesure, mais sur l'oubli d'autres traits.", false),
        o("Parce que les systèmes du xixe siècle ne comptaient qu'un pôle", "Le point n'est pas le nombre de pôles du xixe siècle, mais l'isolement d'un seul trait.", false),
        o("Parce que les comparaisons historiques sont toujours interdites", "Braillard n'interdit pas la comparaison, il demande qu'elle tienne compte de la conjoncture.", false),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["theorie"], type: "vraifaux",
      affirmation: "Expliquer une institution par la fonction qu'elle remplit est toujours valide.",
      juste: false,
      pourquoi: "Faux : une telle explication court le risque téléologique, qui consiste à justifier un état présent par son aboutissement ou à confondre une conséquence avec la raison d'être d'un phénomène (voir aussi la critique de l'adaptationnisme par Gould et Lewontin).",
    },
    {
      id: "e37", niveau: 5, notions: ["gellner"], type: "vraifaux",
      affirmation: "Gellner conclut que les huit arguments démontrent l'impossibilité d'une science du social.",
      juste: false,
      pourquoi: "Faux : il juge qu'aucun n'est une démonstration d'impossibilité. Et comme on ne s'accorde pas sur la raison pour laquelle la science fonctionne, on ne peut exclure a priori les sciences sociales.",
    },
    {
      id: "e38", niveau: 5, notions: ["modeles", "heuristique"], type: "qcm",
      question: "Quelle conclusion Nowak tire-t-il de la coexistence de modèles ontologiques opposés (individus indépendants ou système, harmonie ou conflit) ?",
      options: [
        o("Deux présupposés opposés ne sont pas empiriquement contradictoires s'ils ne sont pas logiquement contradictoires ; seule la recherche dira dans quelle mesure chacun est valide", "Oui : c'est son pluralisme raisonné, qui fait de l'option philosophique une hypothèse qu'on éprouve par la recherche.", true),
        o("Un seul de ces modèles est vrai a priori, il faut le choisir avant toute recherche", "C'est précisément ce que Nowak refuse : aucun modèle n'est vrai a priori.", false),
        o("Les modèles ontologiques sont des contradictions logiques qu'on doit éliminer", "Il soutient qu'ils ne sont pas logiquement contradictoires.", false),
        o("La recherche empirique ne peut pas départager des modèles philosophiques", "Au contraire : les études ultérieures montreront dans quelle mesure ils sont valides.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["rationalite", "determinisme"], type: "qcm",
      question: "À propos de la liberté et des sciences sociales, quelle thèse est la plus fidèle à l'objection faite à l'argument de Quito ?",
      options: [
        o("L'impossibilité de prédire chaque acte libre n'exclut pas des régularités statistiques ni la prédiction d'agrégats", "Oui : les sciences sociales prédisent des taux et des tendances, non des actes individuels.", true),
        o("L'acte libre est parfaitement prévisible si l'on connaît les valeurs de l'agent", "L'argument de Quito nie justement une telle prévisibilité complète ; l'objection ne la rétablit pas.", false),
        o("La liberté est incompatible avec toute régularité sociale", "C'est trop fort : la stabilité statistique peut coexister avec la liberté des agents.", false),
        o("Il n'y a pas de différence entre prédire un individu et prédire une population", "La différence est décisive : on peut prédire une fréquence sans prédire chaque cas.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["valeurs", "gellner"], type: "qcm",
      question: "Comment la distinction entre rapport aux valeurs et jugement de valeur répond-elle à l'effet Pirandello de Gellner (le chercheur engagé ne peut être impartial) ?",
      options: [
        o("L'engagement dans le choix des problèmes n'entraîne pas la partialité du verdict sur les faits, si celui-ci reste soumis au contrôle d'autrui", "Oui : le choix des problèmes relève du rapport aux valeurs, la justification des résultats du contrôle intersubjectif.", true),
        o("Elle montre que le chercheur n'a aucune valeur", "Au contraire, elle admet que le chercheur a des valeurs et qu'elles guident le choix des objets.", false),
        o("Elle prouve que l'objectivité est impossible", "Elle soutient une objectivité limitée aux faits, compatible avec l'engagement dans le choix des thèmes.", false),
        o("Elle interdit au chercheur d'exprimer son opinion politique en dehors de la science", "Weber demande seulement de ne pas la présenter comme un résultat scientifique.", false),
      ],
    },
  ],
};
