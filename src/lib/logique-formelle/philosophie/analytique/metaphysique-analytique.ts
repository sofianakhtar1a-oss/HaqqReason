import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

/** Une structure au sens du réalisme structural : un domaine et des relations (l'exemple de la famille, d'après Nef). */
const famille = {
  domaine: ["Paul", "Marie", "Léa"],
  predicats: { Parent: [["Paul", "Léa"], ["Marie", "Léa"]], Conjoint: [["Paul", "Marie"], ["Marie", "Paul"]] },
};

export const metaphysiqueAnalytique: Chapitre = {
  id: "metaphysique-analytique",
  titre: "La métaphysique analytique : renaissance, méthodes et critiques",
  resume:
    "La renaissance de la métaphysique ; Lewis, Armstrong, Fine ; la métaontologie (Carnap, Quine et leurs héritiers) ; la fondation et l'essence ; la métaphysique naturalisée et ses critiques (Ladyman et Ross) ; le réalisme structural ; l'ontologie appliquée ; l'émergence.",
  notions: [
    { id: "renaissance", nom: "La renaissance : de l'élimination à « qu'y a-t-il ? », métaphysique et ontologie, ontologie formelle" },
    { id: "lewis", nom: "Lewis : survenance humienne, propriétés naturelles, lois et causalité" },
    { id: "armstrong", nom: "Armstrong : universaux a posteriori, principe d'instanciation, lois de nécessitation" },
    { id: "carre", nom: "Le carré ontologique de Lowe : quatre catégories, relations formelles, fond et forme" },
    { id: "substrat-faisceau", nom: "Le particulier : substrat nu, faisceau, suppôt, McTaggart" },
    { id: "universaux", nom: "Universaux transcendants et immanents, réalisme modéré, argument de Ramsey" },
    { id: "relations", nom: "Les relations : réductions réfutées par Russell, couples de Kuratowski, éliminativisme de Lowe, Bradley" },
    { id: "essence-dependance", nom: "Essence et dépendance : Fine, dépendance rigide et générique, essences relationnelles" },
    { id: "fondation", nom: "La fondation : propriétés, ordre du réel, monisme de priorité, scepticismes" },
    { id: "metaontologie", nom: "La métaontologie : néo-quiniens (van Inwagen, Sider), néo-carnapiens (Hirsch, Thomasson), sceptiques" },
    { id: "naturalisee", nom: "La métaphysique naturalisée (Ladyman et Ross) et ses critiques" },
    { id: "structural", nom: "Le réalisme structural : épistémique, ontique, objection de Newman, structures ontologiques" },
    { id: "appliquee", nom: "L'ontologie appliquée (BFO, DOLCE, OBO) et les objets ordinaires" },
    { id: "emergence", nom: "L'émergence : faible et forte, synchronique et diachronique, et la fondation" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "renaissance",
      titre: "Renaissance : de l'élimination à la question « qu'y a-t-il ? »",
      blocs: [
        {
          b: "p",
          t: "En 1932, Carnap déclarait les énoncés de la métaphysique dépourvus de sens, et comparait le métaphysicien à un musicien sans talent musical : il exprime une attitude envers la vie, mais dans le mauvais médium (voir le chapitre « Le Cercle de Vienne et l'empirisme logique » de ce domaine, et « Positivisme logique et critique de la métaphysique » dans « Sens, référence, vérité et signification »). Cinquante ans plus tard, la métaphysique est l'un des champs les plus actifs de la philosophie analytique. Ce chapitre raconte comment, présente ses grands systèmes et ses méthodes, puis les critiques qu'on lui adresse.",
        },
        {
          b: "histoire",
          titre: "Une renaissance, ou une continuité ?",
          t: [
            "On raconte souvent l'histoire en trois temps : l'élimination (Vienne, 1929-1936), le purgatoire (Oxford et Quine), la renaissance (Kripke, Lewis, Armstrong, à partir de 1970). Le récit a sa part de vérité. P. F. Strawson (*Les individus*, 1959) défend encore une métaphysique seulement « descriptive » ; W. V. O. Quine (« On What There Is », 1948) pose la question de l'ontologie dans les termes de la logique (voir le chapitre « Quine : les deux dogmes, le holisme et le naturalisme ») ; le chapitre « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique » montre comment la sémantique a rouvert les questions d'essence et de réalisme.",
            "Kevin Mulligan (« Métaphysique et ontologie », dans le *Précis de philosophie analytique* dirigé par Pascal Engel, 2000) corrige pourtant le récit : la métaphysique n'a jamais quitté la tradition. Frege distingue trois règnes (le physique, le psychique, et un troisième règne de pensées objectives) ; Russell, Moore et Ramsey discutent des universaux, des relations et des valeurs ; Carnap lui-même, dans *La construction logique du monde* (1928), construit un monde. Simon Blackburn note de même que l'analyse est née moins contre la métaphysique que contre ses formes indisciplinées : Moore et Russell voulaient savoir ce qu'il y a vraiment, et croyaient avoir enfin trouvé la bonne méthode.",
          ],
        },
        {
          b: "rem",
          titre: "la métaphysique est-elle inévitable ?",
          t: "Hume, qu'on range parmi ses ennemis, écrit au début de l'*Enquête sur l'entendement humain* (section I) qu'il faut cultiver la vraie métaphysique pour détruire la fausse. Jean Grondin (*Du sens des choses. L'idée de la métaphysique*, 2013) en fait une thèse : toute critique de la métaphysique en présuppose une autre, et le nominalisme ou le matérialisme sont eux-mêmes des métaphysiques. La renaissance analytique pourrait n'être que la reconnaissance de ce fait.",
        },
        { b: "h", t: "« Qu'y a-t-il ? » « Tout. »" },
        {
          b: "p",
          t: "Quine ouvre « On What There Is » par une question et une réponse : qu'y a-t-il ? Tout. La réponse est vraie et ne dit rien ; tout le travail consiste à savoir ce que contient ce « tout ». E. J. Lowe fait remarquer que Quine lit « tout » comme « toutes les choses » : la réalité ne serait faite que d'objets particuliers, et une seule catégorie suffirait (position qu'on dit nominaliste, ou extensionnaliste). Pour Lowe, tout n'est pas une chose : il y a aussi des sortes, des propriétés et des manières d'être. La question devient : sous quelles **catégories** tombe ce qui est ?",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les catégories ultimes",
              t: "On demande quelles sont les grandes sortes d'entités (objets, propriétés, relations, événements, faits) et comment elles se rapportent les unes aux autres. C'est l'**ontologie** au sens de la théorie des catégories, depuis les *Catégories* d'Aristote. Lowe en est le représentant le plus net (section 3).",
            },
            {
              titre: "La réalité ultime",
              t: "On demande ce qui est fondamental, ce dont tout le reste dépend : des atomes, l'Absolu (Bradley), la Nature (Spinoza), l'Esprit (Hegel), la matière, la réalité décrite par la physique. C'est la question du **fondement**, que la métaphysique récente reprend sous le nom de fondation (section 6).",
            },
          ],
        },
        {
          b: "def",
          titre: "métaphysique et ontologie",
          t: [
            "Les deux mots sont souvent pris l'un pour l'autre. Mulligan les distingue. Les questions **ontologiques** sont les plus générales : qu'est-ce qu'exister, qu'est-ce qu'une substance, un tout, une relation, une propriété, un état, une cause, la dépendance, l'identité, un type ? Les questions **métaphysiques** portent sur le monde tel qu'il est : y a-t-il des personnes libres, un Dieu ? le monde dépend-il de l'esprit ou du langage ? le mental survient-il sur le physique ? le futur est-il réel ?",
            "Les secondes présupposent les premières : on ne demande pas si le mental dépend du physique sans savoir ce qu'est la dépendance. Pour Mulligan, l'ontologie n'est ni de la logique ni de la théorie de la connaissance, mais ni l'une ni l'autre ne s'en passe. La distinction recoupe celle de la métaphysique générale et de la métaphysique spéciale, présentée dans le chapitre « Introduction à la métaphysique et son histoire » du domaine « Métaphysique ».",
          ],
        },
        {
          b: "ex",
          titre: "descriptive ou révisionnaire : Sam et son chat",
          t: [
            "Strawson oppose la métaphysique **descriptive**, qui décrit la structure de notre manière de penser le monde, et la métaphysique **révisionnaire**, qui veut la corriger (voir la section « Méthode et vocabulaire » de l'« Introduction à la métaphysique et son histoire », et, pour le projet de Strawson, la section « Strawson : la logique du langage ordinaire et la métaphysique descriptive » du chapitre « La philosophie du langage ordinaire : le second Wittgenstein, Ryle, Austin, Strawson, Grice »). Mulligan en donne un exemple.",
            "Le sens commun voit des **substances** : Sam, son chat, la table, qui commencent, durent et finissent, et qui sont tout entiers présents à chaque instant. Sam n'est pas son histoire : l'histoire a des parties temporelles, Sam n'en a pas. Une ontologie révisionnaire, celle de Lewis, fait de Sam un **ver spatio-temporel** à quatre dimensions, dont les parties temporelles se succèdent ; le changement n'est plus qu'une différence entre parties. La première est descriptive, la seconde se dit plus économe et plus fidèle à la physique. Le débat entre endurantisme et perdurantisme est exposé dans le chapitre « Changer et durer : persistance, navire de Thésée et constitution » du domaine « Philosophie de l'identité ».",
          ],
        },
        { b: "h", t: "Peut-on connaître les catégories de l'être ?" },
        {
          b: "p",
          t: "Le **conceptualisme** donne la priorité aux catégories de la pensée sur celles de l'être. Dans sa version **modérée**, les catégories logiques reflètent les catégories ontologiques, et l'étude des premières aide à découvrir les secondes : une priorité seulement heuristique. Dans sa version **exagérée**, les catégories ontologiques se réduisent aux catégories logiques ; c'est la leçon qu'on tire de Kant, pour qui les catégories sont celles de l'entendement. Un mémoire consacré à Lowe (Adrien Du Moulinet d'Hardemare, *Structure de la réalité et réalité de la structure*, 2011) reconstruit deux réponses de Lowe au conceptualisme exagéré.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les concepts aussi sont des réalités",
              t: "Le conceptualiste admet que les concepts, les mots et ceux qui les emploient existent, et ont une identité qui ne dépend pas de notre manière de les concevoir. Les concepts forment donc une catégorie d'êtres. S'il sait ce qu'est cette catégorie, pourquoi ne pourrait-il pas en connaître d'autres ? Il a déjà concédé le sens de l'expression « catégorie ontologique ».",
            },
            {
              titre: "Le réel a déjà atteint la pensée",
              t: "Le conceptualiste part de nous et demande comment la pensée atteindrait le réel. Le réaliste renverse la question : le réel cause en partie nos pensées, par nos perceptions. Russell (*L'analyse de la matière*, 1927) soutenait que nous connaissons ainsi le monde physique, indirectement, dans sa structure (« à un isomorphisme près » : voir la section 8). Le sens commun, défendu par Moore, place la charge de la preuve sur qui le conteste.",
            },
          ],
        },
        {
          b: "rem",
          titre: "le présupposé réaliste",
          t: [
            "Le même auteur, dans un premier mémoire consacré à Lowe (*Ontologie et émergence*, 2009-2010), énonce quatre « principes de travail réalistes », qu'il appelle le **présupposé réaliste** et juge intuitifs à première vue. (1) Le monde existe indépendamment de notre façon de le concevoir. (2) Nous pouvons le connaître objectivement : « nous pouvons », non « nous connaissons », car il ne s'agit pas de prétendre à une vue infaillible. (3) Cette connaissance se prête à l'analyse logique. (4) La science y a un statut particulier.",
            "La plupart des métaphysiciens analytiques travaillent sous ces principes, mais ce sont des présupposés, non des thèses démontrées. L'antiréalisme de Dummett et le réalisme interne de Putnam contestent le premier ou la manière de le comprendre (voir « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique », section « Putnam : du réalisme métaphysique au réalisme interne », et « Analytique et continentale : un clivage et ses passages », section « Dummett : une source commune, Frege et Husserl ») ; la métaphysique naturalisée durcit le quatrième (section 8).",
          ],
        },
        {
          b: "def",
          titre: "ontologie formelle",
          t: [
            "L'expression vient de Husserl. Nino Cocchiarella (*Formal Ontology and Conceptual Realism*, 2007) appelle **ontologie formelle** la science déductive qu'on obtient quand on formule les formes logico-grammaticales de manière à représenter les catégories de l'être et leurs lois.",
            "Mulligan la compare à la logique et à la sémantique formelles : l'ontologie formelle est à l'ontologie ce qu'elles sont à la théorie de la signification. Ses outils sont la théorie des ensembles, la méréologie (voir la logique « Méréologie »), la topologie et la méréotopologie, les espaces de qualités. Il en tire une maxime : l'ontologie ne peut être fondamentale que si elle est aussi formelle.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'existence est-elle un prédicat ?", t: "Kant, Frege, Russell, Meinong et la logique libre : voir le chapitre « L'existence est-elle un prédicat ? » de la logique « Logique libre ». Frédéric Nef (*Qu'est-ce que la métaphysique ?*, 2004) montre que Kant annonce Frege dès 1763 : au lieu de dire « des hexagones réguliers existent », il faudrait dire qu'à certains objets (les alvéoles, le cristal de roche) conviennent les attributs du concept d'hexagone." },
            { titre: "Le néant", t: "L'anexistence et les deux néants (relatif et absolu) sont dans le chapitre « L'être, l'existence et l'essence » du domaine « Métaphysique », section « Le néant et l'anexistence »." },
            { titre: "Parties, touts, agrégats, divisibilité", t: "La question de savoir quand des choses composent quelque chose, les agrégats et les touts intégraux, la divisibilité sans fin et le gunk sont dans la logique « Méréologie » (« Sommes et fusions », « Atomes et divisibilité sans fin ») ; le continu et l'infini, de Cantor aux théologiens, dans le chapitre « Lexique de la nature, du continu et de l'infini » du domaine « Philosophie de la nature »." },
            { titre: "Hypostases et entités abstraites", t: "Prendre une abstraction pour un être, c'est l'**hypostasier** (voir « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance ») : c'est le reproche que les nominalistes adressent aux partisans des universaux et des objets abstraits, et la question que reprend la section 4." },
            { titre: "Coïncidence et constitution", t: "La statue et l'argile, deux choses au même lieu : voir « Changer et durer : persistance, navire de Thésée et constitution » (domaine « Philosophie de l'identité »)." },
            { titre: "Haeccéité et individuation", t: "Ce qui fait qu'un individu est cet individu : voir « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique ») et, pour l'haeccéitisme des mondes possibles, « Identité, nécessité et référence : de Frege à Kripke »." },
            { titre: "Nécessité, mondes possibles, compossibilité", t: "Les sortes de nécessité sont dans « Nécessaire, possible, contingent » ; la nature des mondes possibles (réalisme modal de Lewis, mondes abstraits, manières d'être) dans la section « Les contreparties de Lewis, et ce que sont les mondes » de « La logique modale du premier ordre », tous deux de la logique « Logique modale » ; ce qui rend vraies les vérités modales dans « Les vérités difficiles » (logique « Vérifacteurs : ce qui rend vrai »)." },
            { titre: "Causalité", t: "Régularité, contrefactuels, pouvoirs, nécessitation : voir « Causalité naturelle et divine, occasionnalisme » (domaine « Philosophie de la nature »), section sur le débat contemporain. Le problème de la sélection des causes (pourquoi dire de l'allumette, et non de l'oxygène, qu'elle a causé l'incendie ?) y est posé avec les conditions INUS de Mackie." },
            { titre: "Le temps", t: "McTaggart (« The Unreality of Time », 1908) oppose la série A (passé, présent, futur) et la série B (avant, après) et conclut que le temps n'est pas réel ; de là viennent la théorie A, qui tient au passage du temps (le **présentisme** d'Arthur Prior : seul le présent existe), et la théorie B, qui le nie (l'**éternalisme**, et la thèse de Hugh Mellor selon laquelle « e est passé » est rendu vrai par le seul fait que e précède le moment où on le dit). Voir « Le temps en logique » (logique « Logiques temporelles », section « McTaggart : le temps existe-t-il ? »), « Les vérités difficiles » (logique « Vérifacteurs : ce qui rend vrai », section « Le passé et le futur ») et « Espace et temps de Hegel à Deleuze » (domaine « Philosophie de la nature », section « Le temps du physicien : présentisme, bloc et commencement »)." },
            { titre: "Processus", t: "Alfred North Whitehead (*Procès et réalité*, 1929) fait des processus, les « occasions actuelles », les entités premières ; Johanna Seibt a renouvelé cette métaphysique du processus. Le vocabulaire (concrescence, cogrédience) est présenté dans « Identité, individuation, universaux, parties et touts »." },
            { titre: "Substance, aséité, essence", t: "Substance et accident, matière et forme : domaine « Métaphysique », chapitre « Substance, accident, matière et forme » ; exister par soi et par un autre : « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « Aséité et abaléité : exister par soi, exister par un autre » ; essence et quiddité : « L'être, l'existence et l'essence ». La version analytique de l'essence et de la dépendance est en section 6." },
          ],
        },
        {
          b: "piege",
          titre: "un mauvais usage des ensembles",
          t: "On lit parfois : « la nature est un ensemble d'êtres finis, donc elle a un complémentaire, qui est infini ». L'argument ne vaut rien. En théorie des ensembles, le complémentaire est toujours relatif à un ensemble de référence ; et il n'y a pas d'ensemble de tous les ensembles, donc pas de complémentaire absolu (voir « Les paradoxes des ensembles » dans la logique « Paradoxes et vérité », et la discussion de cet argument dans « Composition, coïncidence, et Rāzī » de la logique « Méréologie »). Les outils formels servent la métaphysique à condition d'en respecter le sens.",
        },
        {
          b: "retenir",
          t: [
            "Récit courant : élimination, purgatoire, renaissance ; Mulligan : la métaphysique n'a jamais quitté la tradition analytique.",
            "« Qu'y a-t-il ? Tout » : la question devient celle des catégories (ontologie) ou celle du fondamental (fondation).",
            "Ontologie (questions générales : existence, relation, dépendance) et métaphysique (questions sur le monde actuel) ; descriptive (Sam et son chat) et révisionnaire (le ver spatio-temporel).",
            "Contre le conceptualisme exagéré : les concepts sont des réalités, et le réel cause nos pensées. Ontologie formelle : les outils logiques au service des catégories.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "lewis-armstrong",
      titre: "Deux systèmes : Lewis et Armstrong",
      blocs: [
        {
          b: "p",
          t: "Deux œuvres ont dominé la métaphysique analytique de 1970 à 2000. Toutes deux sont physicalistes et réalistes ; elles s'opposent sur presque tout le reste. David Lewis enseigne à Princeton, David Armstrong à Sydney, et leurs échanges, souvent en Australie, forment une conversation de trente ans.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "David Lewis (1941-2001)",
              t: "Œuvres : *Convention* (1969), *Les contrefactuels* (*Counterfactuals*, 1973), « Nouveau travail pour une théorie des universaux » (1983), *De la pluralité des mondes* (*On the Plurality of Worlds*, 1986 ; traduction 2007), *Parties de classes* (*Parts of Classes*, 1991), *Philosophical Papers* (1983, 1986). Thèse centrale : tout ce qu'il y a survient sur une mosaïque de qualités locales, et les mondes possibles sont aussi réels que le nôtre.",
            },
            {
              titre: "David Armstrong (1926-2014)",
              t: "Œuvres : *Une théorie matérialiste de l'esprit* (1968), *Universaux et réalisme scientifique* (*Universals and Scientific Realism*, 2 vol., 1978), *Qu'est-ce qu'une loi de la nature ?* (1983), *Les universaux* (*Universals: An Opinionated Introduction*, 1989 ; traduction 2010), *Une théorie combinatoire de la possibilité* (1989), *Un monde d'états de choses* (1997), *Vérité et vérifacteurs* (2004). Thèse centrale : il y a des universaux, que la science découvre, et le monde est fait d'états de choses.",
            },
          ],
        },
        { b: "h", t: "Lewis : la mosaïque humienne" },
        {
          b: "def",
          titre: "survenance humienne",
          t: [
            "La **survenance humienne** (Lewis, introduction des *Philosophical Papers*, vol. II, 1986) est la thèse que tout ce qu'il y a dans le monde est une immense mosaïque de faits locaux particuliers : des qualités naturelles en des points de l'espace-temps, reliées seulement par des relations spatio-temporelles. Tout le reste, les lois, les chances, la causalité, les contrefactuels, les esprits, **survient** sur cette mosaïque : deux mondes qui ont la même mosaïque ne diffèrent en rien.",
            "L'esprit en est humien : il n'y a pas de connexion nécessaire entre des existences distinctes. Le chapitre « Introduction à la métaphysique et son histoire » range cette thèse parmi les conceptions intrinsèques et catégoriques des propriétés ; on la développe ici.",
          ],
        },
        {
          b: "rem",
          titre: "et la physique quantique ?",
          t: "Deux particules intriquées ont un état d'ensemble qui ne se ramène pas aux états de chacune : la mosaïque locale ne suffit pas à le fixer. Tim Maudlin (*The Metaphysics Within Physics*, 2007) en fait une objection décisive. Lewis avait prévenu : il défendait la survenance humienne contre les objections philosophiques, non contre la physique ; si la physique la réfute, il faudra la réviser.",
        },
        {
          b: "def",
          titre: "propriétés naturelles",
          t: [
            "Dans « New Work for a Theory of Universals » (1983), Lewis distingue les propriétés **abondantes** et les propriétés **rares**. Toute classe de choses définit une propriété abondante, même « être un chat ou une cuillère ». Les propriétés **naturelles** sont rares : ce sont celles qui fondent la ressemblance objective et les pouvoirs causaux, celles qui découpent la nature à ses articulations. Les plus naturelles sont celles de la physique fondamentale (la masse, la charge).",
            "Lewis prend la naturalité comme primitive ; Armstrong l'explique par les universaux (section suivante), d'autres par les tropes.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Dupliquer", t: "Deux choses sont des duplicata si elles ont les mêmes propriétés parfaitement naturelles. Les propriétés intrinsèques sont celles que deux duplicata partagent toujours." },
            { titre: "Formuler les lois", t: "Les lois sont les axiomes du meilleur système, celui qui équilibre le mieux simplicité et force ; la simplicité n'a de sens que pour un système écrit dans un vocabulaire naturel." },
            { titre: "Fixer le sens", t: "Le sens d'un mot est, toutes choses égales, l'interprétation la plus naturelle compatible avec l'usage : c'est la réponse de Lewis au paradoxe de Kripke et à l'argument des modèles de Putnam (voir « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »)." },
            { titre: "Dire le physicalisme", t: "Le physicalisme dit que tout survient sur la distribution des propriétés naturelles de la physique ; sans propriétés naturelles, la thèse serait vide." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Lois", t: "La théorie du meilleur système (Mill, Ramsey, Lewis) est présentée avec ses rivales dans « Les vérités difficiles » (logique « Vérifacteurs : ce qui rend vrai »), section « Les vérités générales et les lois ». Lewis y range aussi les **chances** objectives, et leur lien avec la croyance rationnelle : son « principe principal » (1980) demande que, si l'on sait que la chance d'un événement est p, on lui accorde un degré de croyance p (voir « Induction, abduction, confirmation et probabilité », domaine « Philosophie des sciences », section « Probabilité fréquentiste et probabilité épistémique »)." },
            { titre: "Causalité", t: "Lewis (« Causation », 1973) analyse la cause par la dépendance contrefactuelle : sans la cause, pas d'effet (voir « Causalité naturelle et divine, occasionnalisme »). Le cas de la **préemption** la met en difficulté : Suzy et Billy lancent chacun une pierre vers une bouteille ; celle de Suzy arrive la première et brise la bouteille. Sans le jet de Suzy, la bouteille aurait été brisée quand même, par Billy : il n'y a pas de dépendance, et pourtant Suzy est la cause. Lewis a révisé sa théorie (« Causation as Influence », 2000). Reste à savoir ce que relie la causalité : des événements, comme le veulent Davidson et Lewis, ou des faits (Jonathan Bennett, *Events and Their Names*, 1988 ; Hugh Mellor, *The Facts of Causation*, 1995) ; la réponse compte pour la causalité mentale." },
            { titre: "Modalité", t: "Le **réalisme modal** : les mondes possibles sont des mondes concrets, aussi réels que le nôtre, sans lien causal avec lui. Ils existent au même sens que le nôtre ; « actuel » est un mot indexical, comme « ici » : le monde actuel est seulement celui où nous sommes. Lewis reconnaît qu'il ne peut réfuter le « regard incrédule » qu'on lui oppose ; il soutient que les bénéfices théoriques valent le coût. La nature des mondes possibles et les contreparties sont présentées dans la section « Les contreparties de Lewis, et ce que sont les mondes » du chapitre « La logique modale du premier ordre » (logique « Logique modale »)." },
            { titre: "Parties et persistance", t: "Toute pluralité compose un tout, et la composition est « innocente » parce que le tout n'est rien de plus que ses parties (voir la logique « Méréologie ») ; les choses durent en ayant des parties temporelles, ce qui règle le problème des propriétés intrinsèques temporaires (voir « Changer et durer : persistance, navire de Thésée et constitution »)." },
          ],
        },
        {
          b: "rem",
          titre: "la méthode de Lewis",
          t: "Lewis tient que les théories philosophiques ne sont presque jamais réfutées : on les compare par leurs coûts et leurs bénéfices, et l'on accepte celle dont le prix paraît juste, en tenant compte du sens commun comme d'une donnée parmi d'autres. Le réalisme modal coûte une ontologie énorme ; il rapporte une analyse unifiée de la modalité, des contrefactuels, des propriétés et du contenu. Cette méthode de bilan est devenue la manière ordinaire d'argumenter en métaphysique (voir la section « L'équilibre réfléchi et la pesée des théories » du chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée »).",
        },
        {
          b: "ex",
          titre: "la méthode à l'œuvre : les paradoxes du voyage dans le temps (1976)",
          t: [
            "On croit souvent le voyage dans le passé contradictoire : si Tim remonte le temps pour tuer son grand-père, encore jeune, avant la naissance de son père, Tim n'existera pas, et ne pourra donc pas faire le voyage. Lewis (« The Paradoxes of Time Travel », 1976) ne répond ni par une loi de la physique ni par une intuition, mais par des distinctions.",
            "1. Deux temps. Le **temps personnel** du voyageur (sa montre, ses souvenirs, son vieillissement) diffère du **temps externe** du monde : quelques minutes de la vie de Tim le mènent des dizaines d'années en arrière. Le voyage dans le temps est exactement cet écart.",
            "2. On ne change pas le passé. Tim peut *agir* dans le passé, et ses actes font partie de ce qui s'est passé ; mais le passé n'a qu'une seule histoire, qui contient déjà ce que fait Tim. Il ne peut pas faire qu'une chose arrivée ne le soit pas.",
            "3. « Pouvoir » est relatif à un ensemble de faits. Relativement à ses armes, à son adresse, à l'occasion, Tim **peut** tuer son grand-père ; relativement à un ensemble plus large, qui contient le fait que le grand-père a vécu jusqu'à la vieillesse, il **ne peut pas**. Les deux phrases sont vraies, chacune dans son contexte : il n'y a pas de contradiction, seulement une équivoque sur « pouvoir ».",
            "4. Conclusion. Tim échouera, pour une raison ordinaire (il glisse, il manque sa cible, il change d'avis). Que tous ses essais échouent est une coïncidence étrange, non une impossibilité. Le voyage dans le temps est logiquement possible ; les boucles causales qu'il permet sont curieuses, mais non contradictoires.",
            "On reconnaît la méthode : une analyse conceptuelle (de « pouvoir »), une distinction (deux temps), un bilan des coûts (des coïncidences, des boucles) plutôt qu'une réfutation. Le versant physique du problème (les courbes temporelles fermées) est évoqué dans « Science et philosophie : querelle, autonomisation, apports » (domaine « Philosophie des sciences », section « Cas de biologie et d'autres sciences (tableaux T1-T3) »).",
          ],
        },
        { b: "h", t: "Armstrong : des universaux pour la science" },
        {
          b: "def",
          titre: "réalisme a posteriori des universaux",
          t: [
            "Armstrong part de l'argument de l'**un sur plusieurs** : beaucoup de choses distinctes ont la même nature (la même charge, la même masse) ; un universel présent en chacune l'explique. Mais il refuse de déduire les universaux du langage : il n'y a pas un universel pour chaque prédicat (ni « être un jeu », ni « être un chat ou une cuillère »), ni d'universel disjonctif ou négatif. Quels universaux existent, c'est à la science totale de le dire : son réalisme est **a posteriori**.",
            "Ses universaux sont **immanents** : ils n'existent que dans leurs instances. C'est le **principe d'instanciation** : tout universel est instancié par quelque particulier, à quelque moment du temps. Pas de forme platonicienne de la licorne.",
          ],
        },
        {
          b: "p",
          t: "Armstrong accuse le nominaliste à la manière de Quine, qui tient que « a est rouge » n'appelle aucune explication de plus, de pratiquer un **nominalisme de l'autruche** : il ferait mine de ne pas voir le problème de l'un et du multiple. Michael Devitt (1980) lui renvoie l'accusation sous le nom de « réalisme du mirage » : l'universel n'explique rien que la prédication n'explique déjà. Les arguments classiques de la querelle des universaux sont dans « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique ») ; les états de choses d'Armstrong (particulier et universel liés, particuliers « minces » et « épais », états de totalité) dans « Qui sont les vérifacteurs ? » (logique « Vérifacteurs : ce qui rend vrai »).",
        },
        {
          b: "def",
          titre: "les lois comme nécessitation",
          t: "Pour Armstrong (*What Is a Law of Nature?*, 1983), comme pour Fred Dretske et Michael Tooley (1977), une loi n'est pas une régularité : c'est une relation de second ordre entre universaux, la **nécessitation**, qu'on note N(F, G). Que la propriété d'être chauffé nécessite celle de se dilater rend vrai que tout métal chauffé se dilate, et l'explique ; une régularité accidentelle (toutes les pièces de ma poche sont en euros) n'a pas cette relation derrière elle.",
        },
        {
          b: "argument",
          premisses: ["N(chauffe, dilate)", "I(a, chauffe)", "∀u∀v(N(u, v) → ∀x(I(x, u) → I(x, v)))"],
          conclusion: "I(a, dilate)",
          legende: "Les universaux sont nommés par des constantes ; I se lit « instancie ». Avec la troisième prémisse, qui dit que la nécessitation entraîne la régularité, l'argument est valide. Sans elle, il ne l'est pas : rien dans le seul nom N n'oblige l'objet $a$ à instancier dilate. C'est le **problème de l'inférence** (van Fraassen, 1989) : il faut postuler le lien entre la loi et la régularité, ce que la théorie devait expliquer.",
        },
        {
          b: "p",
          t: "Lewis (1983) a résumé l'objection par une plaisanterie : appeler une relation « nécessitation » ne la fait pas nécessiter, pas plus qu'on n'acquiert des biceps puissants en s'appelant Armstrong (*arm strong*, « bras fort »). Armstrong répond que l'inférence est garantie par la nature de N, saisie dans des cas singuliers de causalité ; ses critiques jugent la réponse obscure.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Universaux", t: "Armstrong : il y a des universaux, en petit nombre, découverts par la science. Lewis : il y a des classes, et une distinction primitive entre classes naturelles et non naturelles ; les universaux d'Armstrong sont une manière possible de la fonder." },
            { titre: "Lois", t: "Armstrong : nécessitation entre universaux. Lewis : axiomes du meilleur système, rien de plus que la mosaïque." },
            { titre: "Modalité", t: "Armstrong : les possibles sont des recombinaisons d'éléments actuels, des fictions utiles (voir « Les vérités difficiles »). Lewis : des mondes concrets." },
            { titre: "Vérifacteurs", t: "Armstrong : toute vérité a un vérifacteur (maximalisme). Lewis : seulement que la vérité survient sur l'être (voir « Les principes des vérifacteurs »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Lewis : survenance humienne (une mosaïque de qualités locales, pas de connexion nécessaire) ; propriétés naturelles rares contre propriétés abondantes ; lois du meilleur système ; causalité contrefactuelle (problème de la préemption) ; réalisme modal ; méthode des coûts et bénéfices.",
            "Armstrong : réalisme a posteriori et immanent des universaux, principe d'instanciation ; nominalisme de l'autruche ; lois comme nécessitation N(F, G), avec le problème de l'inférence.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "categories",
      titre: "Les catégories : le carré ontologique de Lowe",
      blocs: [
        {
          b: "cartes",
          items: [
            {
              titre: "E. J. Lowe (1950-2014)",
              t: "Britannique, professeur à Durham. Œuvres : *Sortes d'êtres* (*Kinds of Being*, 1989), *La possibilité de la métaphysique* (*The Possibility of Metaphysics*, 1998), *Panorama de la métaphysique* (*A Survey of Metaphysics*, 2002), *L'ontologie à quatre catégories* (*The Four-Category Ontology*, 2006), *Plus de sortes d'êtres* (*More Kinds of Being*, 2009). Thèse centrale : la métaphysique est la science du possible et de l'essence ; elle précède les sciences, qui ne se comprennent qu'une fois leurs catégories comprises. Il est endurantiste, et défend un dualisme non cartésien de la personne.",
            },
          ],
        },
        {
          b: "def",
          titre: "le carré ontologique",
          t: [
            "Lowe croise deux distinctions : **universel** et **particulier** ; **substantiel** et **non substantiel** (ce qui caractérise une substance). Il obtient quatre catégories fondamentales.",
            "Les **sortes** (en anglais *kinds*) sont des universaux substantiels : l'homme, le cheval, l'or. Les **propriétés** (ou attributs) sont des universaux non substantiels : penser, avoir telle masse. Les **objets** sont des particuliers substantiels : Socrate, ce verre d'eau. Les **modes** sont des particuliers non substantiels, des manières d'être d'un objet : le camus du nez de Socrate, cette rougeur-ci. La tradition les appelle accidents individuels ; Husserl, moments ; Cook Wilson, qualités particulières ; Geach, formes individuelles ; Williams, tropes. Lowe préfère « mode », pour marquer qu'un mode dépend de l'objet dont il est la manière d'être.",
            "Le centre de gravité du carré est la catégorie des **objets** : toutes les autres s'y rapportent, sans s'y réduire.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Instanciation", t: "Un objet instancie une sorte (Socrate instancie la sorte homme) ; un mode instancie une propriété (le camus de ce nez instancie la propriété d'être camus)." },
            { titre: "Caractérisation", t: "Une propriété caractérise une sorte (penser caractérise l'homme) ; un mode caractérise un objet (ce camus caractérise le nez de Socrate)." },
            { titre: "Exemplification", t: "Un objet exemplifie une propriété (Socrate exemplifie penser). Elle relie deux coins opposés du carré, et se fait de deux manières : par la sorte, ou par le mode (voir ci-dessous)." },
          ],
        },
        {
          b: "ex",
          titre: "un verre d'eau",
          t: "Ce verre d'eau est un objet. Il instancie une sorte chimique (l'eau), qui est caractérisée par des propriétés : la cohésion, une certaine tension entre ses molécules. Il est caractérisé, maintenant, par des modes : cette température-ci, cette pression-ci, cette manière de réfracter la lumière. Chacun de ces modes instancie une propriété universelle (avoir telle température), qu'un autre verre pourrait exemplifier.",
        },
        {
          b: "rem",
          titre: "traduire kind",
          t: "Le mot anglais *kind* se rend par « sorte » ou, avec précaution, par « espèce ». Il couvre le genre et l'espèce, et n'impose pas d'arbre de classification. Il ne faut pas le confondre avec l'**espèce biologique**, qui se définit après coup, à partir d'une population (le critère d'interfécondité ; le dauphin de Chine *Lipotes vexillifer* est une population, et elle peut s'éteindre) : la sorte, elle, détermine l'être et l'identité de ses membres. Confondre les deux a discrédité l'essentialisme auprès de ceux qui savent que les espèces vivantes évoluent (voir, sur les espèces, « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »). Certains auteurs français traduisent *kind* par « condition » et *mode* par « phénomène » : ce sont des choix personnels, non l'usage reçu.",
        },
        {
          b: "rem",
          titre: "ce que la logique du premier ordre écrase",
          t: [
            "La logique de Frege n'a que deux sortes de symboles pour parler des choses : des **termes** ($socrate$, $x$), qui désignent des particuliers, et des **prédicats** ($P$ dans $P(socrate)$), qui leur attribuent quelque chose. La seule distinction est celle du sujet et du prédicat.",
            "Lowe y voit deux distinctions de la métaphysique traditionnelle confondues en une : celle de la substance et de ce qui la caractérise, et celle du particulier et de l'universel. Les sortes (universaux substantiels) et les modes (particuliers non substantiels) n'ont pas de place propre : « Socrate est un homme » et « Socrate est pâle » s'écrivent de la même manière, $H(socrate)$ et $P(socrate)$. Si l'on traite la sorte homme comme une propriété parmi d'autres, la substance n'est plus qu'un porteur de propriétés, un « particulier nu » : c'est l'origine du problème du substrat (section suivante). D'où la logique **sortale** que Lowe défend depuis *Kinds of Being* (1989), qui distingue les termes de sortes des prédicats.",
          ],
        },
        { b: "h", t: "Dispositions et lois dans le carré" },
        {
          b: "p",
          t: "Le carré donne à Lowe une analyse des **dispositions**. « Dobbin mange de l'herbe » peut vouloir dire que Dobbin, un cheval, est un mangeur d'herbe, même quand il dort : c'est une prédication **dispositionnelle**, et elle est vraie parce que Dobbin instancie une sorte (le cheval) que caractérise la propriété de manger de l'herbe. « Dobbin est en train de manger de l'herbe » est une prédication **occurrente** : elle est vraie parce que Dobbin est caractérisé par un mode qui instancie cette propriété. L'exemplification passe dans le premier cas par la sorte, dans le second par le mode.",
        },
        {
          b: "p",
          t: "Les **lois de la nature** s'expriment alors par des prédications dispositionnelles à sujet de sorte : « le cheval mange de l'herbe », « l'eau bout à 100 °C sous la pression normale ». On peut répondre ainsi au reproche de la « vertu dormitive » (Molière, *Le Malade imaginaire*) : dire que l'opium fait dormir parce qu'il a une vertu dormitive n'explique rien ; mais dire qu'il fait dormir parce que la sorte opiacée est caractérisée par cette propriété, c'est citer une loi, découverte a posteriori. Pour les dispositions comme vérifacteurs, voir « Les vérités difficiles » (section sur les contrefactuelles et les dispositions).",
        },
        {
          b: "rem",
          titre: "le retour des dispositions",
          t: "L'empirisme logique se méfiait des dispositions : « ce vase est fragile » n'est ni analytique ni vérifiable tant qu'on ne le casse pas. Après la critique de Quine, elles sont redevenues respectables (C. B. Martin, Stephen Mumford, *Dispositions*, 1998). Goodman (*Faits, fictions et prédictions*, 1954) notait déjà que la frontière entre prédicats dispositionnels et catégoriques est floue : « rouge » (paraître rouge sous telle lumière) ou « dur » (résister à la rayure) sont aussi des dispositions. Et un argument tiré de la physique, celui des **dispositions sans fondement**, va plus loin : une particule fondamentale n'a ni parties ni propriétés de niveau inférieur ; ses propriétés (charge, masse) sont des pouvoirs ; il y a donc des dispositions qui ne reposent sur aucune base catégorique. Mumford en tire un « monisme des propriétés » : une même propriété, que l'on dit dispositionnelle ou catégorique selon la manière de la concevoir.",
        },
        { b: "h", t: "Aristote, déjà" },
        {
          b: "p",
          t: "Lowe voit son carré esquissé au début des *Catégories* d'Aristote (1a20-1b9). Aristote y distingue ce qui se **dit d'un sujet** (comme le genre se dit de l'espèce) et ce qui est **dans un sujet** (comme une couleur est dans un corps). Les deux critères donnent quatre cases : ce qui se dit d'un sujet sans être dans un sujet (l'homme) ; ce qui est dans un sujet sans se dire d'un sujet (cette science grammaticale-ci, ce blanc-ci) ; ce qui est dans un sujet et se dit d'un sujet (la science, qui est dans l'âme et se dit de la grammaire) ; ce qui n'est ni l'un ni l'autre (cet homme-ci, ce cheval-ci). On y retrouve les sortes, les modes, les propriétés et les objets. Les substances premières et secondes sont présentées dans le chapitre « Substance, accident, matière et forme » du domaine « Métaphysique ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tropes seuls", t: "Donald Williams (1953) et Keith Campbell (*Abstract Particulars*, 1990) ne gardent que les modes, qu'ils appellent tropes ; objets et propriétés sont des constructions à partir d'eux (voir « Moments et tropes » dans « Qui sont les vérifacteurs ? »)." },
            { titre: "Réisme", t: "Le dernier Brentano et Tadeusz Kotarbiński ne gardent que les choses : il n'y a que des objets concrets. Mulligan propose d'appeler **concrétisme** ce que l'on nomme d'ordinaire nominalisme, et d'y distinguer deux traditions : le réisme et le « tropisme »." },
            { titre: "Faisceaux d'universaux", t: "Russell (*An Inquiry into Meaning and Truth*, 1940) ne garde que des qualités universelles, dont les choses sont des faisceaux (section 4)." },
            { titre: "Objets et universaux", t: "Armstrong garde des particuliers et des universaux, liés en états de choses ; il n'a pas de modes." },
            { titre: "Quatre catégories", t: "Lowe, et avant lui la tradition aristotélicienne ; Michael Loux en donne une présentation voisine (*Metaphysics*, 1998)." },
            { titre: "Six catégories", t: "Brian Ellis (*Scientific Essentialism*, 2001) distingue substances, propriétés et relations, événements et processus, chacun universel ou particulier." },
          ],
        },
        {
          b: "p",
          t: "Le carré sert ainsi de carte : la plupart des ontologies contemporaines s'obtiennent en refusant une ou plusieurs de ses catégories. Le mémoire de Du Moulinet d'Hardemare en tire que les désaccords naissent du refus de deux distinctions (universel et particulier, substance et non-substance), et non d'une seule, comme le laisse croire la querelle du réalisme et du nominalisme.",
        },
        {
          b: "rem",
          titre: "ontologies généreuses et ontologies austères",
          t: "Mulligan voit dans cette carte la dialectique propre à la métaphysique analytique : une alternance entre des ontologies **généreuses**, baroques, qui multiplient les catégories, et des ontologies **austères**, romanes, qui les réduisent. Le camp austère affirme deux choses : ma liste de catégories est plus courte, et avec elle je fais tout ce que vous faites. La seconde affirmation est toujours celle qu'on discute. Le principe de parcimonie qui l'inspire est étudié au chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée ».",
        },
        { b: "h", t: "Fond et forme : la régression de Bradley" },
        {
          b: "p",
          t: "Lowe sépare le **contenu** de l'ontologie, les catégories et leurs membres, de sa **forme**, les relations entre catégories : instanciation, caractérisation, exemplification, identité, constitution, composition, dépendance. Les catégories sont les briques ; les relations formelles, le mortier qui en fait un monde. Ce qui est contenu est une entité ; ce qui est forme n'en est pas une et n'ajoute rien à l'être. L'idée fait écho au « repas gratuit » d'Armstrong, pour qui ce qui survient n'est pas une addition d'être (voir « Mathématiques, logique et relations internes » dans « Les vérités difficiles »).",
        },
        {
          b: "p",
          t: "Elle sert à bloquer la régression de Bradley. Si l'exemplification qui unit Socrate à la propriété de penser était une entité de plus, il faudrait une exemplification de second ordre pour l'unir à eux, puis une troisième, sans fin : la prédication la plus simple demanderait une infinité d'entités. Cette régression, et ce qui la rend vicieuse, sont exposés dans le chapitre « Qui sont les vérifacteurs ? » de la logique « Vérifacteurs : ce qui rend vrai » (section « États de choses et faits ») ; sa forme d'origine, chez Bradley, est discutée à la section 5. Lowe refuse d'en faire une entité : l'exemplification est une relation **formelle**, non une propriété ; « Socrate exemplifie la propriété de penser » dit la même chose que « Socrate pense », et la distinction n'est que conceptuelle. Michael Loux parle d'un **lien** non relationnel ; Armstrong, d'un « lien fondamental » qui arrête la régression au premier pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Univocité", t: "« Exister » a un seul sens, que rend le quantificateur existentiel : c'est la position de Quine et de Peter van Inwagen, et celle de Lowe par défaut. On compte de la même façon des nombres, des personnages de roman et des chaises." },
            { titre: "Modes d'être", t: "Les entités temporelles persistent ou ont lieu, les entités idéales subsistent, les objets fictifs ont un être à eux (Husserl, Meinong, Ingarden ; Kris McDaniel, *The Fragmentation of Being*, 2017). Mulligan objecte, avec Bolzano et Frege, que le quantificateur est neutre à l'égard des modes d'être : on peut dire qu'il y a des nombres sans dire comment ils sont." },
            { titre: "Existence et réalité", t: "John McTaggart (*The Nature of Existence*, 1921) distingue ce qui existe et ce qui est réel : Socrate, sa sagesse particulière et sa supériorité sur Néron existent ; la sagesse en général, la relation de supériorité et la proposition « Socrate est sage » sont réelles sans exister." },
            { titre: "Analogie", t: "« Être » se dit en plusieurs sens rapportés à un sens premier, comme « sain » se dit de l'air, du teint et du vivant (Aristote). Le débat médiéval de l'univocité et de l'analogie est présenté dans « Introduction à la métaphysique et son histoire »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Carré de Lowe : sortes (universels substantiels), propriétés (universels non substantiels), objets (particuliers substantiels), modes (particuliers non substantiels).",
            "Relations formelles : instanciation, caractérisation, exemplification ; prédication dispositionnelle (par la sorte) et occurrente (par le mode) ; les lois comme prédications dispositionnelles de sortes.",
            "Aristote, *Catégories* : dit d'un sujet, dans un sujet. Les ontologies rivales sont des sélections du carré (tropes, réisme, faisceaux, Armstrong, Ellis).",
            "Fond et forme : les relations formelles ne sont pas des entités, ce qui arrête la régression de l'exemplification.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "particulier-universel",
      titre: "Le particulier et l'universel : substrat, faisceau, immanence",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce qui fait d'une pomme une chose, avec sa couleur, sa forme, son goût ? Frédéric Nef (« Métaphysique et science : structuralisme scientifique et pluralité des structures ontologiques ») distingue deux grandes manières de répondre. Ou bien il y a un **porteur** des propriétés, distinct d'elles : c'est la théorie du **substrat**. Ou bien la chose n'est que ses propriétés réunies : c'est la théorie du **faisceau**. Chacune doit résoudre deux problèmes. Celui de la **colle** : qu'est-ce qui tient ensemble les qualités d'une chose, et les empêche de passer à une autre ? Celui de la **diversité** : pourquoi deux choses ne sont-elles jamais parfaitement semblables ?",
        },
        {
          b: "def",
          titre: "substrat, particulier nu, particulier mince et épais",
          t: [
            "Le **substrat** est ce qui reste d'une chose quand on lui ôte, en pensée, toutes ses propriétés. Aristote fait l'expérience (*Métaphysique* Z 3, 1029a) : retirez la longueur, la largeur, la profondeur, il ne reste qu'un sujet sans détermination ; mais il conclut ensuite que ce sujet, la matière, ne peut être la substance première. Gustav Bergmann (*Realism*, 1967) défend des **particuliers nus**, qui n'ont par eux-mêmes aucune propriété et servent à individuer.",
            "Armstrong distingue le particulier **mince**, pris abstraction faite de ses propriétés, et le particulier **épais**, le même avec toutes ses propriétés ; mais il rejette fermement les particuliers nus : tout particulier a au moins une propriété non relationnelle. Lowe rejette aussi le substrat nu.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "On ne peut pas le connaître", t: "Locke (*Essai*, II, 23) disait de la substance qu'elle est un « je ne sais quoi » qui soutient les qualités. On ne perçoit que des qualités ; le substrat est inconnaissable. Réponse : on le connaît indirectement, par ce qu'il porte." },
            { titre: "Il a au moins une propriété", t: "Un substrat sans propriété aurait la propriété de n'en avoir aucune : contradiction ? Ted Sider (« Bare Particulars », 2006) répond qu'il manque seulement de propriétés **rares**, naturelles ; « n'avoir aucune propriété naturelle » n'est qu'une propriété abondante (section 2)." },
            { titre: "Deux substrats sont indiscernables", t: "Ôtez à deux choses toutes leurs propriétés : les deux substrats ne diffèrent en rien. Faut-il dire qu'il n'y en a qu'un ? Le partisan du substrat rejette l'identité des indiscernables : deux substrats sont deux, voilà tout (voir « La logique de l'identité : loi de Leibniz et indiscernables »)." },
            { titre: "Il ne fait rien", t: "Un substrat sans propriété n'a aucun pouvoir causal : il ne commence ni ne finit, et ne sert à rien. Réponse : il agit par ses propriétés. Le mémoire de Du Moulinet d'Hardemare conclut qu'aucune objection n'est décisive seule, mais que la notion est peu attrayante." },
          ],
        },
        {
          b: "def",
          titre: "théorie du faisceau",
          t: "Selon la **théorie du faisceau**, une chose n'est rien de plus que ses propriétés réunies par une relation de **coprésence** (on dit aussi comprésence). Les propriétés sont soit des **universaux** (Russell, *An Inquiry into Meaning and Truth*, 1940 : « ceci est rouge » a la forme « la rougeur est ici », et une chose est un faisceau de qualités coprésentes), soit des **tropes**, des propriétés particulières (G. F. Stout, 1921 ; Williams ; Campbell). Hume, pour qui l'esprit est un faisceau de perceptions, en est le précurseur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les indiscernables", t: "Un faisceau d'universaux est fixé par ses universaux : deux choses qui auraient toutes les mêmes qualités seraient le même faisceau, donc la même chose. La théorie implique l'identité des indiscernables, que les sphères de Black menacent (voir « La logique de l'identité : loi de Leibniz et indiscernables »). Les tropes échappent à l'objection : deux tropes semblables restent deux." },
            { titre: "Le changement", t: "Si la pomme n'est que ses qualités, la pomme qui rougit perd une qualité et en gagne une autre : elle devient un autre faisceau, donc une autre chose. Le théoricien du faisceau doit recourir aux parties temporelles (voir « Changer et durer : persistance, navire de Thésée et constitution »)." },
            { titre: "Le sujet perdu", t: "« La pomme est rouge » semble dire qu'une chose a une propriété. Si la pomme n'est qu'un faisceau, la phrase dit qu'un faisceau contient un élément : Loux objecte que la théorie se prive de ce qu'il faut pour rendre compte de l'attribution." },
            { titre: "La colle", t: "La coprésence est-elle une relation ? Si oui, il faut la relier aux qualités, et la régression de Bradley menace ; si non, qu'est-ce qui fait l'unité du faisceau ? D. W. Mertz juge la coprésence trop faible pour lier des tropes en un objet." },
          ],
        },
        {
          b: "rem",
          titre: "McTaggart : une substance qui n'est rien hors de ses qualités",
          t: "John McTaggart (*The Nature of Existence*, 1921) définit la **substance** comme ce qui existe et a des qualités sans être soi-même une qualité. On lui objecte qu'un groupe de qualités pourrait exister sans substance ; il répond que, sans substance commune, rien ne ferait de ces qualités un groupe. Il ajoute que la substance n'est rien en dehors de ses qualités sans se réduire à leur somme, comme un triangle n'existe pas sans ses côtés et n'est pourtant pas ses côtés : substance et qualités dépendent l'une de l'autre. Et « Dupont est heureux » est pour lui un fait **primitif** : l'analyser en une relation entre Dupont et le bonheur ferait entrer dans la régression de Bradley. Nef lit dans cette position un défi que la métaphysique des tropes doit relever.",
        },
        {
          b: "p",
          t: "Nef fait le bilan. Les structures à **tropes** résolvent bien le problème de la diversité (deux tropes sont toujours deux) mais formulent seulement celui de la colle. Les structures à **substrat et universaux** résolvent celui de la colle (le substrat porte) mais pas celui de la diversité. D'où des solutions mixtes : substrats avec tropes, faisceaux avec universaux. Lowe, lui, garde un **suppôt** sans le dépouiller : ôtez à un objet ses modes, il reste un objet qui instancie une sorte, donc qui a une nature. Le substrat ne paraît creux que si l'on confond la sorte avec une propriété.",
        },
        { b: "h", t: "Les universaux : où sont-ils ?" },
        {
          b: "p",
          t: "Le débat analytique hérite de la querelle médiévale des universaux, où s'opposaient réalistes, conceptualistes et nominalistes comme Ockham, pour qui seuls existent des individus, l'universel n'étant qu'un signe (un terme mental) qui vaut pour plusieurs (voir « Introduction à la métaphysique et son histoire », domaine « Métaphysique », section « Moyen Âge latin et argument d'Anselme »). Il en reprend les positions avec de nouveaux outils.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Transcendants", t: "Les universaux existent hors de l'espace et du temps, avant les choses, et peuvent n'être instanciés par rien : c'est la conception platonicienne (Mulligan : une propriété peut n'être possédée par rien)." },
            { titre: "Immanents au sens fort (Armstrong)", t: "Un universel est **tout entier** présent dans chacune de ses instances, en plusieurs lieux à la fois. On objecte qu'une même chose ne peut être séparée d'elle-même dans l'espace ; Armstrong répond que cette répugnance est un préjugé né des particuliers." },
            { titre: "Immanents au sens faible (Lowe)", t: "Les universaux ne sont pas dans l'espace et le temps ; ils y sont seulement instanciés par des particuliers qui y sont. Ils n'ont pas de propriétés spatio-temporelles essentielles." },
            { titre: "Conceptualisme et concrétisme", t: "Les propriétés sont des concepts (le conceptualisme) ; ou bien il n'y a que des particuliers, choses ou tropes, et des ressemblances entre eux (le concrétisme, ou nominalisme). L'argument de Russell contre le nominalisme de la ressemblance est dans « Identité, individuation, universaux, parties et touts »." },
          ],
        },
        {
          b: "p",
          t: "Le **principe d'instanciation** départage platoniciens et aristotéliciens : tout universel est instancié, au passé, au présent ou au futur (Armstrong). Lowe le dit d'une image : Dieu lui-même n'aurait pu créer la sorte cheval sans créer quelque cheval. Mulligan rappelle qu'il faut alors distinguer plusieurs relations : une substance **exemplifie** une propriété (Sam exemplifie la tristesse), et **tombe sous** un concept (le concept « triste ») ; le conceptualiste, qui ramène les propriétés aux concepts, ne garde que la seconde. Un trope, lui, **instancie** un type (le chant de Marie instancie le type chanter), comme une occurrence instancie un type (voir, pour le type et l'occurrence, « Qu'est-ce que l'identité ? Notions, distinctions et histoire » du domaine « Philosophie de l'identité »).",
        },
        {
          b: "rem",
          titre: "l'argument de Boèce : la contagion",
          t: "Le mémoire de Du Moulinet d'Hardemare reprend, d'après Paul Spade, un argument tiré de Boèce contre les universaux immanents. Des particuliers sont distincts s'ils ont des actes d'existence distincts. Un universel qui constitue l'identité de plusieurs particuliers partage leurs actes d'existence ; il en a donc plusieurs, et il n'est pas un, puisque l'unité et l'être vont ensemble. La pluralité des instances « contamine » l'universel, ou l'universel contamine ses instances. La question de Porphyre et la réponse de Boèce sont présentées dans « Identité, individuation, universaux, parties et touts ».",
        },
        { b: "h", t: "Le réalisme modéré : Scot, Armstrong, Mertz" },
        {
          b: "p",
          t: "Duns Scot donne à la **nature commune** une unité moindre que l'unité numérique, et la distingue de l'haeccéité qui l'individue par une **distinction formelle**, plus faible que la distinction réelle et plus forte que la distinction de raison (voir « Identité, individuation, universaux, parties et touts »). Des analytiques ont repris l'idée sans toujours citer Scot. Armstrong voit dans la particularité et l'universalité deux aspects inséparables d'une même chose, liés plus étroitement que par une relation, et juge la vue scotiste la plus satisfaisante tout en la trouvant profondément déroutante. D. W. Mertz (*Moderate Realism and Its Logic*, 1996) fait de toute propriété ou relation une **instance** particulière, qui comporte un contenu répétable (l'intension, ce qu'elle a de commun avec d'autres instances) et un lien qui ne se répète pas (le fait qu'elle relie *ces* termes-ci) : un réalisme modéré.",
        },
        {
          b: "rem",
          titre: "l'objection de Ramsey et la réponse de Mulligan",
          t: [
            "Frank Ramsey (« Universals », 1925) conteste qu'il y ait une opposition fondamentale entre sujet et prédicat : « Socrate est sage » et « la sagesse est une caractéristique de Socrate » expriment la même proposition, l'une avec Socrate pour sujet, l'autre avec la sagesse. Aucune classification fondamentale des choses (substances contre qualités) ne peut donc reposer sur cette distinction grammaticale.",
            "Mulligan répond que les deux phrases ne disent pas la même chose : la première implique qu'il y a quelque chose qui est identique à Socrate et qui est sage, la seconde non. Et une forme logique ne livre pas une forme ontologique : la logique d'une phrase ne dit pas, à elle seule, comment est fait ce qui la rend vraie (Mulligan, Simons et Smith, 1984).",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(Sage(x) ↔ Caracterise(sagesse, x))", "Sage(socrate)"],
          conclusion: "Caracterise(sagesse, socrate)",
          legende: "Avec un principe de traduction, on passe de « Socrate est sage » à « la sagesse caractérise Socrate », et inversement : la logique ne départage pas les deux formes. C'est le point de Ramsey. Mais la validité de ce passage ne tranche pas la question ontologique : la sagesse est-elle une entité au même titre que Socrate ?",
        },
        {
          b: "retenir",
          t: [
            "Deux structures : substrat (un porteur distinct des propriétés) et faisceau (la chose n'est que ses propriétés coprésentes, universaux ou tropes). Deux problèmes : la colle et la diversité.",
            "Objections au substrat nu : inconnaissable (Locke), propriété de n'en avoir aucune (réponse par les propriétés abondantes, Sider), indiscernabilité, inertie. Objections au faisceau : indiscernables, changement, sujet perdu, colle.",
            "Universaux transcendants, immanents forts (Armstrong) ou faibles (Lowe) ; principe d'instanciation ; exemplifier et instancier.",
            "Réalisme modéré (Scot, Armstrong, Mertz) ; objection de Ramsey et réponse de Mulligan : la forme logique ne livre pas la forme ontologique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "relations",
      titre: "Les relations : catégorie mineure ou catégorie ultime ?",
      blocs: [
        {
          b: "p",
          t: "Aristote tenait les relations pour les moindres des êtres (*Métaphysique* N 1). La tradition les a souvent réduites aux propriétés de leurs termes ou à une opération de l'esprit qui compare : les positions d'Avicenne, des ashʿarites, d'Ockham et de Leibniz sont présentées dans « Substance, accident, matière et forme », section « Relation ». Bradley jugeait toute relation inintelligible ; Moore et Russell lui ont opposé, vers 1900, la réalité des relations externes (voir, dans ce domaine, la section « Moore : la révolte contre l'idéalisme » du chapitre « Les fondateurs : Frege, Moore et Russell », et « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies » du domaine « Théorie de la connaissance »). Mulligan voit dans la découverte que les propriétés sont des cas de relations, en même temps que naissait la logique des relations (Russell, Couturat), une percée de l'ontologie analytique.",
        },
        {
          b: "piege",
          titre: "deux « corrélationnismes »",
          t: "Le chapitre « Substance, accident, matière et forme » présente le corrélationnisme d'Amor Ruibal, qui donne la primauté aux relations sur les substances. Le même mot désigne, chez Quentin Meillassoux (*Après la finitude*, 2006), tout autre chose : la thèse, qu'il combat, selon laquelle nous n'avons accès qu'à la corrélation de la pensée et de l'être. Ne mêle pas les deux.",
        },
        { b: "h", t: "Trois réductions, et pourquoi elles échouent (Russell, 1903)" },
        {
          b: "p",
          t: "Le chapitre « Les fondateurs : Frege, Moore et Russell » (section « Russell : relations, descriptions, constructions ») montre, sur une version simplifiée, que « plus grand que » ne se décompose pas en deux propriétés. On détaille ici les trois réductions que Russell examine au chapitre XXVI des *Principes des mathématiques*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un adjectif relatif", t: "« L est plus grand que M » attribuerait à L la propriété « plus-grand-que-M ». Russell (*The Principles of Mathematics*, 1903, § 214) répond que cet adjectif est complexe : il contient M et la relation elle-même. C'est une manière encombrante de décrire la relation, qui la présuppose." },
            { titre: "Des fondements", t: "L est plus grand que M parce que L mesure 10 mètres et M 5 : deux propriétés monadiques suffiraient. Mais il faut encore que 10 soit plus grand que 5 : la relation d'ordre revient entre les grandeurs, et la réduction tourne en rond." },
            { titre: "Le tout", t: "L'analyse **moniste** attribue une propriété au tout formé de L et M : « L et M ont des grandeurs différentes ». Mais le tout « L et M » est le même que le tout « M et L » : la propriété ne distingue plus « L est plus grand que M » de « M est plus grand que L ». Les relations asymétriques deviennent symétriques (§ 215)." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀x∀y(Gxy ↔ Dxy)", "∀x∀y(Dxy → Dyx)", "Gab"],
          conclusion: "Gba",
          legende: "$G$ : « x est plus grand que y » ; $D$ : « x et y ont des grandeurs différentes », une propriété du tout, donc symétrique. Si $G$ se définissait par $D$, de « L est plus grand que M » ($Gab$) on tirerait « M est plus grand que L » ($Gba$). L'argument est valide : c'est la réduction moniste qui est fausse. Russell en conclut que les relations asymétriques sont irréductibles.",
        },
        { b: "h", t: "Une relation est-elle un ensemble de couples ?" },
        {
          b: "def",
          titre: "les couples de Wiener et de Kuratowski",
          t: [
            "En théorie des ensembles, une relation est l'ensemble des couples ordonnés qu'elle relie ; « plus grand que » sur trois objets est un ensemble de couples (a, b). Reste à définir le couple, qui a un ordre, avec des ensembles, qui n'en ont pas.",
            "Norbert Wiener (1914) pose : (a, b) = {{{a}, ∅}, {{b}}}. Kazimierz Kuratowski (1921) donne la définition devenue standard : (a, b) = {{a}, {a, b}}. Alors (b, a) = {{b}, {a, b}} est un autre ensemble, si a ≠ b : l'ordre est obtenu sans ordre. La définition de Hausdorff (1914), {{a, 1}, {b, 2}}, en est une troisième.",
          ],
        },
        {
          b: "p",
          t: "A-t-on réduit les relations à des ensembles ? Russell (*My Philosophical Development*, 1959) jugeait le procédé techniquement correct, mais propre à détourner l'attention de l'essentiel. Herbert Hochberg (1981) précise : la définition remplace une notion ordinale (être le premier élément du couple) par une notion cardinale (appartenir à un singleton et à une paire) ; elle réduit un ordre à un autre, non la notion d'ordre. Et elle suppose la relation d'appartenance ∈, qui reste une relation. D'où le mot de David Wiggins : on **représente** les relations par des ensembles, on ne les réduit pas. Que plusieurs définitions également bonnes existent le confirme : aucune n'est *la* nature du couple. Quine y voyait, lui, le modèle de l'explication philosophique (voir l'exemple « la paire ordonnée, paradigme de Quine » dans le chapitre « Les méthodes : analyse, explication, intuitions, expériences de pensée »).",
        },
        {
          b: "piege",
          titre: "deux erreurs à éviter",
          t: "Quand a = b, le couple (a, a) = {{a}, {a, a}} se réduit à {{a}} : les définitions par appartenance à un singleton ou à une paire doivent traiter ce cas à part. Et l'appartenance n'est pas transitive : a ∈ {a} et {a} ∈ {{a}}, mais en général a ∉ {{a}}. C'est la relation de **partie** qui est transitive (voir la logique « Méréologie ») ; des textes qui parlent d'« élément » pour « partie » s'y trompent.",
        },
        { b: "h", t: "Lowe : il n'y a (probablement) pas de relations" },
        {
          b: "p",
          t: "Lowe a défendu une thèse radicale, publiée après sa mort (« There Are (Probably) No Relations », 2016) : il y a des vérités relationnelles, mais peut-être pas de vérifacteurs relationnels. Les prédicats formels (« est identique à », « instancie ») sont vrais en vertu des essences des termes. « A est aussi grand que B » est rendue vraie par deux modes de hauteur, sans relation de plus : c'est une relation interne, un « repas gratuit » (voir « Mathématiques, logique et relations internes » dans « Les vérités difficiles »). « Pierre aime Marie » est rendue vraie par un mode d'amour de Pierre, dont Marie est l'objet intentionnel. « Le sel se dissout dans l'eau » relève de pouvoirs et de leurs manifestations. Seules les vérités spatiales et temporelles semblent exiger des relations, et certaines ontologies de l'espace-temps les évitent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'ordre revient", t: "Comme dans la réduction par les fondements, deux modes de hauteur ne disent pas lequel est le plus grand sans qu'un ordre s'ajoute. Si cet ordre est réel, l'objection tombe ; s'il n'est que conceptuel, c'est encore une relation, dans un esprit qui compare." },
            { titre: "Pas de hauteur absolue", t: "Le mémoire de Du Moulinet d'Hardemare objecte qu'une hauteur est déjà une comparaison avec un étalon (le mètre) : les propriétés monadiques abrégeraient des relations. C'est sa thèse : toute propriété serait un cas particulier de relation." },
            { titre: "Les relations « de Cambridge »", t: "Paul grandit et devient aussi grand que Pierre, sans que Pierre change : la relation naît sans changement réel chez Pierre (le changement « de Cambridge » de Geach, présenté dans « Substance, accident, matière et forme »). L'auteur répond qu'une relation est réelle si elle implique un changement réel chez au moins un de ses termes." },
            { titre: "L'adicité variable", t: "« Marie tue Sam », « Marie tue Sam avec un couteau » : combien de places a « tuer » ? Mulligan voit dans les propriétés des cas limites de relations à adicité variable ; Davidson et Parsons traitent le problème par les événements (voir « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »)." },
          ],
        },
        { b: "h", t: "La régression de Bradley, dans sa forme d'origine" },
        {
          b: "p",
          t: "Bradley (*Appearance and Reality*, 1893, chapitre III) raisonne ainsi : si une relation n'est rien pour ses termes, elle ne les relie pas ; si elle est quelque chose, il faut une nouvelle relation pour la relier à eux, et ainsi sans fin. On peut le reconstruire : le fait R(a, b) a trois constituants, R, a et b ; pour qu'ils fassent un fait, il faut un fait R'(R, a) et un fait R''(R, b), et ainsi de suite. La régression elle-même, ce qui la rend vicieuse et les réponses classiques (la relation est relative par elle-même ; l'instanciation est un lien non relationnel) sont présentées dans « Qui sont les vérifacteurs ? » (logique « Vérifacteurs : ce qui rend vrai », section « États de choses et faits ») et dans « Substance, accident, matière et forme » (domaine « Métaphysique », section « Relation ») ; on ne retient ici que la réponse qui passe par l'asymétrie des relations.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si la relation R, dans le fait R(a, b), n'était qu'un constituant parmi d'autres, le fait serait l'ensemble {R, a, b}.",
            "Or {R, a, b} = {R, b, a}, puisqu'un ensemble n'a pas d'ordre.",
            "Donc R(a, b) serait le même fait que R(b, a).",
            "Mais il y a des relations asymétriques (aimer, causer, précéder) : R(a, b) peut être un fait sans que R(b, a) en soit un. Donc la relation, dans le fait, n'est pas un simple constituant : elle **relie**, et c'est un fait premier.",
          ],
        },
        {
          b: "p",
          t: "Ce raisonnement est celui du mémoire de Du Moulinet d'Hardemare, qui en conclut que la régression « prouve trop » : elle traite la relation reliante comme un objet de plus. Mertz disait déjà que l'unité d'un fait relationnel ne peut venir d'une relation extérieure si elle ne vient pas de la relation elle-même. Une relation, de soi, relie : la question « comment relie-t-elle ? » n'a pas de réponse plus profonde. On voit poindre la thèse inverse de celle de Lowe : si les relations sont irréductibles, ne pourraient-elles pas être tout ce qu'il y a ? C'est le réalisme structural (section 8).",
        },
        {
          b: "retenir",
          t: [
            "Russell (1903) réfute trois réductions des relations : l'adjectif relatif (circulaire), les fondements (l'ordre revient), le tout (les relations asymétriques deviendraient symétriques).",
            "Les couples de Wiener (1914) et de Kuratowski (1921) représentent les relations par des ensembles sans les réduire : la définition change d'ordre et présuppose ∈ (Russell, Hochberg, Wiggins).",
            "Lowe (2016) : des vérités relationnelles sans vérifacteurs relationnels (essences, modes, pouvoirs) ; objections : l'ordre revient, pas de grandeur absolue, relations de Cambridge.",
            "Bradley : si la relation est un constituant, régression ; réponse : traitée comme constituant, elle rendrait symétriques les relations asymétriques ; une relation, de soi, relie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "fondation",
      titre: "Essence, dépendance et fondation : le tournant néo-aristotélicien",
      blocs: [
        {
          b: "cartes",
          items: [
            {
              titre: "Kit Fine (né en 1946)",
              t: "Britannique, professeur à New York. Œuvres : *Raisonner avec des objets arbitraires* (*Reasoning with Arbitrary Objects*, 1985), « Essence et modalité » (« Essence and Modality », 1994), « Dépendance ontologique » (1995), « La question du réalisme » (2001), « La question de l'ontologie » (2009), « Guide de la fondation » (« Guide to Ground », 2012). Thèse centrale : l'essence est plus fondamentale que la nécessité, et la métaphysique doit dire ce qui est réel et ce qui fonde quoi, non seulement ce qui existe.",
            },
          ],
        },
        {
          b: "def",
          titre: "essence (Fine)",
          t: [
            "L'**essence** d'une chose est ce qu'elle est : sa définition réelle. Il est nécessaire que Socrate, s'il existe, appartienne à l'ensemble {Socrate} ; il n'est pourtant pas dans la nature de Socrate d'appartenir à un ensemble, alors qu'il est dans la nature de {Socrate} de contenir Socrate. L'exemple, et la leçon qu'on en tire pour les vérifacteurs, sont dans « Les vérités difficiles » (section sur les vérités modales).",
            "Fine renverse l'ordre habituel : ce n'est pas l'essence qui se définit par la nécessité (« ce qu'une chose ne pourrait pas ne pas avoir »), c'est la nécessité qui vient des essences : est nécessaire ce qui est vrai en vertu de la nature des choses.",
          ],
        },
        {
          b: "def",
          titre: "dépendance existentielle, rigide et générique",
          t: [
            "Une chose x **dépend rigidement** de y si, nécessairement, x n'existe que si y existe : le camus du nez de Socrate disparaît avec Socrate ; si Sam est le fils de Hans, Sam ne pourrait exister sans Hans (c'est la nécessité de l'origine de Kripke).",
            "x **dépend génériquement** des F si, nécessairement, x n'existe que s'il existe quelque F, peu importe lequel : un acte de voir ne peut avoir lieu sans quelque chose de vu ; la sorte chien n'existe que s'il y a des chiens. Peter Simons (*Parts*, 1987) et Lowe (1998) ont étudié ces notions ; pour Mulligan, la dépendance existentielle est la forme fondamentale de la nécessité *de re*.",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(Vision(x) → ∃y Voit(x, y))", "∃x Vision(x)"],
          conclusion: "∃x∃y Voit(x, y)",
          legende: "La dépendance générique, dite au premier ordre sans opérateur modal : toute vision a un objet vu ($∀x$ porte sur les visions) ; s'il y a une vision, il y a quelque chose de vu. La formule ne dit pas *quel* objet : c'est ce qui distingue la dépendance générique de la dépendance rigide envers un individu nommé.",
        },
        {
          b: "p",
          t: "Fine (« Ontological Dependence », 1995) définit la dépendance par l'essence : x dépend de y si y entre dans l'essence de x. {Socrate} dépend de Socrate, et non l'inverse, bien que chacun n'existe nécessairement que si l'autre existe : la définition modale ne voit pas cette asymétrie, la définition par l'essence la voit. Mulligan relève ce débat sur la **priorité de l'essence** : pour Fine, Christopher Peacocke ou David Wiggins, l'essence est une notion non modale qui précède et fonde la dépendance existentielle.",
        },
        {
          b: "rem",
          titre: "essences relationnelles et unité des nécessités (Mulligan)",
          t: [
            "Une essence est-elle toujours monadique, comme être un homme ? Les nombres semblent être ce qu'ils sont par leurs relations : être le successeur de 2, c'est une place dans une progression (Paul Benacerraf, « What Numbers Could Not Be », 1965). Les couleurs et les émotions sont des places dans un espace de qualités (Peter Gärdenfors, 2000) ; les objets sociaux et les états mentaux se définissent par leurs relations. Mulligan soutient que ces relations constitutives sont presque toutes internes, et que les essences relationnelles s'expliquent donc par la dépendance existentielle.",
            "Il pose aussi la question de l'**unité des nécessités** : la nécessité logique, la nécessité « phénoménologique » (pas de couleur sans étendue) et la nécessité des lois de la nature sont-elles d'une seule sorte ? Kneale, Husserl et Armstrong l'ont pensé. La différence entre ce qu'on connaît a priori et a posteriori viendrait alors des choses : des essences transparentes, faites de relations internes, pour la logique ; des essences opaques pour la physique.",
          ],
        },
        { b: "h", t: "La fondation" },
        {
          b: "p",
          t: "La notion de **fondation**, qu'on appelle aussi fondement (en anglais *ground*), est définie dans « Vérifacteurs et fondement » (chapitre « Débats et critiques » de la logique « Vérifacteurs : ce qui rend vrai ») : une relation d'explication métaphysique, « en vertu de », qu'on tient pour asymétrique, irréflexive et transitive, et qu'il faut distinguer de la survenance et de la nécessitation. On y voit aussi Fine la traiter comme un connecteur de phrases, et Schaffer comme une relation entre entités. On ajoute ici ce qui en fait le pivot de la métaphysique récente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Plus fine que la nécessité", t: "« Socrate existe » et « {Socrate} existe » sont nécessairement équivalentes ; pourtant la première fonde la seconde, non l'inverse. La fondation est **hyperintensionnelle** : elle distingue des vérités nécessairement équivalentes." },
            { titre: "Une logique", t: "Si p est vrai, le fait que p fonde le fait que p ou q ; les faits que p et que q fondent ensemble le fait que p et q. La fondation est **factive** (seul le vrai fonde le vrai) et l'on distingue la fondation **totale** de la fondation **partielle**." },
            { titre: "Le fondamental", t: "Ce qui n'est fondé dans rien est **fondamental**. Faut-il que toute chaîne de fondation aboutisse à du fondamental (le fondationnalisme métaphysique) ? Ou peut-on descendre sans fin, comme dans un monde de « gunk » sans atomes (voir « Atomes et divisibilité sans fin » dans la logique « Méréologie ») ?" },
            { titre: "Plat, trié, ordonné (Schaffer)", t: "Jonathan Schaffer (« On What Grounds What », 2009) oppose trois images. Le monde **plat** de Quine : une liste de ce qui existe. Le monde **trié** : des catégories. Le monde **ordonné** d'Aristote : une hiérarchie de ce qui fonde quoi. Il prône la troisième, avec une ontologie permissive : les nombres et les tables existent, la question est de savoir ce qui est premier." },
            { titre: "Le monisme de priorité", t: "Schaffer (« Monism: The Priority of the Whole », 2010) soutient que le seul objet fondamental est le cosmos entier, dont les parties dérivent. Il invoque l'intrication quantique, qui fait d'un système un tout dont l'état ne se ramène pas à celui des parties (voir la carte « Monisme de priorité (Schaffer 2010) » dans « Sommes et fusions »)." },
            { titre: "Fondation et aséité", t: "Être non fondé, exister par soi : la notion rejoint l'**aséité** de la théologie, qui dit de Dieu qu'il existe par soi et que tout le reste existe par un autre (voir la section « Aséité et abaléité : exister par soi, exister par un autre » dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »). La métaphysique de la fondation donne à cette vieille distinction un vocabulaire précis, sans trancher la question théologique." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas de travail pour la fondation (Wilson)", t: "Jessica Wilson (« No Work for a Theory of Grounding », 2014) soutient qu'une relation générale de fondation n'explique rien : ce qui travaille, ce sont des relations précises (l'identité, la partie et le tout, le déterminable et le déterminé, la réalisation). La « Fondation » avec une majuscule ne s'ajoute à elles que comme une étiquette." },
            { titre: "Une notion obscure", t: "Chris Daly (2012) doute qu'on puisse comprendre une explication non causale et non conceptuelle ; Thomas Hofweber (2009) se méfie d'une métaphysique « ésotérique » qui pose des questions que seuls ses praticiens comprennent." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Fine : l'essence (définition réelle) précède la nécessité ; {Socrate} contient Socrate par essence, Socrate n'appartient à {Socrate} que par nécessité.",
            "Dépendance existentielle rigide (envers un individu) et générique (envers quelque F) ; Fine la définit par l'essence, ce qui en rend l'asymétrie.",
            "Fondation : hyperintensionnelle, factive, totale ou partielle ; fondamental et fondationnalisme ; monde plat, trié, ordonné (Schaffer) ; monisme de priorité ; aséité.",
            "Scepticismes : Wilson (seules les relations précises travaillent), Daly, Hofweber.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "metaontologie",
      titre: "La métaontologie : Carnap, Quine et leurs héritiers",
      blocs: [
        {
          b: "p",
          t: "La **métaontologie** demande ce que l'on fait quand on demande ce qui existe : les questions d'existence ont-elles un sens, et lequel ? Le débat fondateur oppose Carnap et Quine, et il est développé dans le chapitre « Quine : les deux dogmes, le holisme et le naturalisme » de ce domaine (section « Le débat avec Carnap : cadres linguistiques, questions internes et externes »). En deux phrases : pour Carnap (« Empiricism, Semantics, and Ontology », 1950), les questions d'existence sont **internes** à un cadre linguistique, où elles se règlent trivialement (« y a-t-il un nombre premier plus grand que 100 ? »), ou **externes**, et alors ce sont des choix pratiques de cadre, sans vérité ni fausseté ; pour Quine (1951), la distinction ne tient pas plus que celle de l'analytique et du synthétique, et l'ontologie est continue avec la science. On suit ici leurs héritiers.",
        },
        {
          b: "p",
          t: "Le débat renaît au début des années 2000 (recueil *Metametaphysics*, dirigé par David Chalmers, David Manley et Ryan Wasserman, 2009) autour d'un cas d'école : la **question spéciale de la composition** de van Inwagen. Quand des choses en composent-elles une autre ? Toujours (universalisme), jamais (nihilisme), quand elles forment un vivant (organicisme) ? Ces positions sont exposées dans « Sommes et fusions » (section « Quand des choses composent-elles quelque chose ? ») de la logique « Méréologie ». La question métaontologique est autre : ce désaccord est-il un vrai désaccord ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Van Inwagen : la méta-ontologie de Quine", t: "Peter van Inwagen (« Meta-Ontology », 1998) dégage cinq thèses de Quine : l'être n'est pas une activité ; être, c'est exister ; « exister » a un seul sens ; ce sens est celui du quantificateur existentiel ; on règle les questions d'ontologie en mettant nos meilleures théories en forme logique et en regardant sur quoi portent leurs quantificateurs, au besoin après paraphrase." },
            { titre: "Sider : le réalisme ontologique", t: "Ted Sider (« Ontological Realism », 2009 ; *Writing the Book of the World*, 2011) étend la naturalité de Lewis au vocabulaire logique : il y a un sens du quantificateur qui découpe le réel à ses articulations, et les questions d'ontologie, posées dans ce sens, sont substantielles. Sider tient la **structure** pour une notion primitive, qu'il éclaire par ses rôles sans la définir." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Hirsch : la variance du quantificateur", t: "Eli Hirsch (*Quantifier Variance and Realism*, 2011) soutient qu'il y a plusieurs sens également bons de « il y a », comme le pensait Putnam avec sa relativité conceptuelle (voir « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »). Le nihiliste et l'universaliste disent chacun vrai dans leur langue ; leur dispute est **verbale**. Un principe de charité le confirme : il faut interpréter chacun comme disant vrai de ce qu'il voit." },
            { titre: "Thomasson : l'ontologie facile", t: "Amie Thomasson (*Ordinary Objects*, 2007 ; *Ontology Made Easy*, 2015) répond aux questions d'existence par des inférences triviales : de « il y a des particules disposées en table », et des conditions d'application du mot « table », on tire « il y a une table ». Les questions d'existence sont faciles, ou mal posées ; ce qui reste à faire relève de l'analyse conceptuelle." },
            { titre: "Chalmers et Yablo", t: "David Chalmers (« Ontological Anti-Realism », 2009 ; « Verbal Disputes », 2011) propose un test des disputes verbales : remplacer le mot litigieux par des termes neufs et voir si le désaccord survit. Stephen Yablo (« Does Ontology Rest on a Mistake? », 1998) soutient que beaucoup de nos énoncés d'existence sont figurés, et que l'ontologie cherche une précision qu'ils n'ont pas." },
          ],
        },
        {
          b: "argument",
          premisses: ["∃x∃y(Particule(x) ∧ Particule(y) ∧ x ≠ y ∧ EnTable(x, y))", "∀x∀y(EnTable(x, y) → ∃z Table(z))"],
          conclusion: "∃z Table(z)",
          legende: "L'inférence facile de Thomasson, simplifiée à deux particules : la seconde prémisse énonce une condition d'application du mot « table ». L'argument est valide ; le nihiliste doit donc rejeter cette prémisse. Pour Thomasson, il se trompe sur le sens de « table » ; pour Hirsch, il emploie un autre sens de « il y a » ; pour Sider, la vraie question est celle du quantificateur qui découpe le réel.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Bennett : l'épistémicisme", t: "Karen Bennett (« Composition, Colocation, and Metaontology », 2009) accorde que ces débats sont substantiels, mais doute qu'on puisse les trancher : chaque camp minimise ses entités en multipliant ses difficultés, et les avantages se compensent. La bonne attitude serait la suspension du jugement." },
            { titre: "Fine : la réalité plutôt que l'existence", t: "Kit Fine (« The Question of Ontology », 2009) juge triviales les questions d'existence prises au sens du quantificateur (il y a bien des nombres, puisque 2 est un nombre premier). La vraie question ontologique porte sur ce qui est **réel**, ce qui fait partie du monde tel qu'il est en lui-même ; c'est une question de fondation (section 6)." },
          ],
        },
        {
          b: "piege",
          titre: "« verbal » ne veut pas dire « dénué de sens »",
          t: "Dire avec Hirsch qu'une dispute est verbale, ce n'est pas dire, comme Carnap en 1932, que ses énoncés sont dépourvus de sens. Chacun dit quelque chose de vrai ou de faux ; ils ne se contredisent pas parce qu'ils ne parlent pas la même langue. Et l'objection de Sider à Hirsch porte précisément là : pour que les deux sens de « il y a » soient « également bons », il faut qu'aucun ne découpe mieux le réel, ce qui est une thèse métaphysique de plus.",
        },
        {
          b: "retenir",
          t: [
            "Carnap : questions internes (triviales) et externes (choix pratiques) ; Quine : pas de frontière, l'ontologie continue la science (développé au chapitre « Quine : les deux dogmes, le holisme et le naturalisme »).",
            "Néo-quiniens : van Inwagen (cinq thèses, univocité de l'existence, le quantificateur), Sider (un quantificateur qui découpe le réel, la structure primitive).",
            "Néo-carnapiens : Hirsch (variance du quantificateur, disputes verbales), Thomasson (ontologie facile par conditions d'application), Chalmers (test des disputes verbales), Yablo (énoncés figurés).",
            "Ni l'un ni l'autre : Bennett (épistémicisme), Fine (la réalité et la fondation plutôt que l'existence).",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "naturalisee-structurale",
      titre: "Métaphysique naturalisée et réalisme structural",
      blocs: [
        {
          b: "p",
          t: "James Ladyman et Don Ross, avec David Spurrett et John Collier (*Every Thing Must Go: Metaphysics Naturalized*, 2007), ouvrent leur livre par un réquisitoire. La métaphysique analytique contemporaine serait une **néo-scolastique** : elle s'appuie sur des intuitions, produits d'un apprentissage culturel que les profanes ne partagent pas ; elle **domestique** la science en la ramenant à une image du sens commun, faite de petites choses dures qui se heurtent ; elle n'a rien obtenu de comparable aux mathématiques ou aux sciences. Ils demandent de l'abandonner, et de faire une métaphysique entièrement réglée par la science.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le principe de clôture naturaliste", t: "Une thèse métaphysique n'est recevable que si elle sert à unifier au moins deux hypothèses scientifiques, dont l'une au moins tirée de la physique fondamentale. La métaphysique devient l'unification des sciences." },
            { titre: "La primauté de la physique", t: "Une hypothèse des sciences spéciales qui contredit la physique fondamentale doit être rejetée ; l'inverse n'est pas vrai. La physique a un droit de veto, non un monopole." },
            { titre: "Le réalisme de la forêt tropicale", t: "Pour autant, tout n'est pas physique au sens étroit : il existe autant de structures réelles que les sciences en découvrent à différentes échelles, des « motifs réels » au sens de Dennett (« Real Patterns », 1991), aussi foisonnants qu'une forêt tropicale. Et au fond, il n'y a pas de choses : il n'y a que de la structure (d'où le titre, « toute chose doit disparaître »)." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Le principe s'applique-t-il à lui-même ?", t: "Le principe de clôture n'est pas une hypothèse scientifique et n'unifie aucune théorie : c'est une norme philosophique, a priori. Le naturalisme radical repose donc sur une thèse qu'il interdit en principe." },
            { titre: "La science a besoin de catégories", t: "Pour Lowe, la métaphysique est la science du possible : on ne comprend une théorie scientifique qu'après avoir compris les catégories qu'elle emploie (objet, propriété, événement, loi). Il propose même, comme exercice, de concevoir le champ quantique universel comme une substance unique, l'espace-temps, dont les champs particuliers seraient des modes, à la manière de Spinoza : l'interprétation de la physique demande des outils métaphysiques." },
            { titre: "La boîte à outils", t: "Steven French et Kerry McKenzie (« Rethinking Outside the Toolbox », 2015) défendent la métaphysique analytique pour sa valeur **heuristique** : elle fournit des outils à la philosophie de la physique, parfois sans les avoir conçus pour elle. Les théories de l'identité personnelle de Parfit ont ainsi servi à interpréter la mécanique quantique d'Everett ; l'émergence et la fondamentalité servent aux théories de la gravité quantique où l'espace-temps n'est pas fondamental." },
            { titre: "Une métaphysique autonome", t: "Baptiste Le Bihan et Adrien Barton (2021) étendent cette défense : l'ontologie appliquée (section 9) emploie des principes de métaphysique analytique sans lien avec la physique actuelle. Ils comparent la métaphysique aux mathématiques, dont des parties sans application (la géométrie de Riemann, la théorie des nombres) ont servi plus tard (la relativité générale, la cryptographie) : une métaphysique entièrement contrainte par la science tarirait la réserve d'idées. Sur l'efficacité inattendue des mathématiques (Wigner), voir la section « Les conditions de l'objectivité » du chapitre « Modèles, technologie, sciences de l'ingénieur et objectivité » (domaine « Philosophie des sciences »)." },
          ],
        },
        {
          b: "rem",
          titre: "deux types de métaphysique désintéressée",
          t: "French et McKenzie distinguent une métaphysique de type I, qui ne s'intéresse pas à la science et n'a pas à le faire, et une métaphysique de type II, qui ne s'y intéresse pas alors qu'elle le devrait. Le Bihan et Barton font remarquer que la seconde définition est déjà chargée d'une norme. Ils la corrigent : une métaphysique n'est en défaut que si elle ignore la science **et** prétend décrire la réalité telle qu'elle est.",
        },
        { b: "h", t: "Le réalisme structural" },
        {
          b: "p",
          t: "Le réalisme scientifique a deux arguments ennemis. L'argument du **miracle** (Putnam, 1975) : le succès prédictif de la science serait un miracle si ses théories ne décrivaient rien du réel (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »). L'**induction pessimiste** (Larry Laudan, 1981) : la plupart des théories passées, qui réussissaient, se sont révélées fausses ; les nôtres le seront sans doute (voir « Faillibilisme et histoire des réfutations »). John Worrall (« Structural Realism: The Best of Both Worlds? », 1989) propose de garder le meilleur des deux : ce qui survit aux révolutions, c'est la **structure** mathématique des théories, non leur ontologie.",
        },
        {
          b: "ex",
          titre: "de Fresnel à Maxwell",
          t: "Augustin Fresnel décrit la lumière comme une vibration d'un milieu élastique, l'éther. Maxwell la décrit comme une oscillation du champ électromagnétique ; l'éther disparaît. Fresnel s'est donc trompé sur la **nature** de la lumière. Pourtant ses équations (celles de la réflexion et de la réfraction) sont conservées telles quelles dans la théorie de Maxwell : il avait saisi la **structure**. Pour Worrall, c'est elle que nos théories nous font connaître. L'idée remonte à Poincaré (*La science et l'hypothèse*, 1902), pour qui la science atteint les rapports entre les choses, non les choses mêmes (voir « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »).",
        },
        {
          b: "p",
          t: "Le réalisme structural est l'un des **réalismes sélectifs** nés de l'induction pessimiste : au lieu de croire tout ce que dit une théorie qui réussit, on ne croit que la part qui fait son succès. Les deux autres choisissent autrement cette part.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'explicationnisme", t: "Philip Kitcher (*The Advancement of Science*, 1993) et Stathis Psillos (*Scientific Realism : How Science Tracks Truth*, 1999) distinguent dans une théorie les postulats qui **travaillent**, ceux dont dépendent ses prédictions réussies, et les parties **oisives**. Seuls les premiers méritent la croyance ; l'éther de Fresnel, disent-ils, était oisif. Objection : on ne repère souvent les parties oisives qu'après coup, une fois la théorie remplacée." },
            { titre: "Le réalisme des entités", t: "Ian Hacking (*Representing and Intervening*, 1983) et Nancy Cartwright (*How the Laws of Physics Lie*, 1983) croient aux entités inobservables que nous **manipulons** avec succès, sans croire nécessairement aux théories qui les décrivent : si l'on peut projeter des électrons sur un objet pour en changer la charge, les électrons sont réels. Objection : une manipulation réussie ne garantit pas que l'entité nommée en soit la cause, puisqu'une autre entité, ou une propriété encore inconnue, pourrait produire le même effet ; et décrire ce qu'on manipule suppose déjà une théorie." },
            { titre: "Le réalisme structural", t: "Ni les postulats ni les entités, mais la structure : les relations que décrivent les équations, conservées d'une théorie à la suivante (Worrall). Ses formes et ses difficultés font la suite de cette section." },
          ],
        },
        {
          b: "piege",
          titre: "deux structuralismes",
          t: "Le réalisme structural (Russell, Worrall, Ladyman, Mertz) est une thèse sur ce que la science fait connaître du monde, ou sur ce que le monde est ; le structuralisme de Saussure, de Lévi-Strauss ou de Foucault est une méthode des sciences humaines. La distinction est faite dans « Analytique et continentale : un clivage et ses passages » (section « L'herméneutique et la métaphysique : fin ou renaissance ? ») ; pour Saussure, voir « Le langage et le signe » du domaine « Philosophie du langage ».",
        },
        {
          b: "def",
          titre: "structure",
          t: "Une **structure** est un domaine d'éléments muni de relations définies sur lui. C'est exactement ce que la logique appelle une structure du premier ordre (voir le chapitre « Structures et vérité » de la logique « Logique des prédicats »). Deux structures sont **isomorphes** si une correspondance terme à terme entre leurs domaines préserve toutes les relations. Dire que nous connaissons le monde « à un isomorphisme près », c'est dire que nous connaissons sa structure, non la nature de ses éléments.",
        },
        {
          b: "evaluateur-po",
          structure: famille,
          formules: ["∀x∀y(Conjoint(x, y) → Conjoint(y, x))", "∃z∃x∃y(x ≠ y ∧ Parent(x, z) ∧ Parent(y, z))", "∃x∀y¬Parent(x, y)"],
          legende: "L'exemple de la famille, que Nef emprunte à l'anthropologie : trois éléments, deux relations (être parent de, être conjoint de). La relation Conjoint est symétrique ; un élément a deux parents ; un élément n'est parent de personne. Toute famille de même forme, avec d'autres personnes, rendrait vraies les mêmes phrases : la structure ne dit rien de la nature des éléments.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réalisme structural épistémique", t: "Nous ne connaissons que la structure ; la nature des choses qui la portent nous reste cachée (Worrall, Elie Zahar ; auparavant Russell, 1927, et Grover Maxwell, 1970, qui la formulaient avec la phrase de Ramsey d'une théorie). Lewis lui-même (« Ramseyan Humility », publié en 2009) admet que nous ignorons quelles propriétés fondamentales occupent les rôles que décrit la physique : une humilité qui rejoint ce réalisme." },
            { titre: "Réalisme structural ontique", t: "Il n'y a rien d'autre que la structure : les objets ne sont que des places dans des relations (James Ladyman, « What Is Structural Realism? », 1998 ; Steven French, *The Structure of the World*, 2014). La physique quantique y pousse : elle ne dit pas si les particules sont des individus (voir « Le test des particules quantiques » dans « La logique de l'identité : loi de Leibniz et indiscernables ») ; plutôt que de parier, on renonce aux individus." },
            { titre: "Réalisme structural modéré", t: "Objets et relations sont sur le même pied : ni les uns sans les autres, ni les autres sans les uns (Michael Esfeld et Vincent Lam, 2008)." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection de Newman (1928)", t: "Max Newman objecte à Russell que la connaissance d'une structure seule est presque vide : n'importe quel ensemble assez grand peut être muni de n'importe quelle structure abstraite. Savoir que le monde a telle structure, c'est seulement savoir combien il a d'éléments. Le réaliste structural doit dire en quoi sa structure est plus qu'une forme vide." },
            { titre: "Des relations sans termes ?", t: "Une relation relie quelque chose : comment n'y aurait-il que des relations ? Réponse du structuraliste : les termes d'une relation peuvent être eux-mêmes des relations, ou des structures ; on ne nie pas les termes, on nie qu'ils soient nécessairement des substances. Le mémoire de Du Moulinet d'Hardemare dénonce la caricature qui fait dire au structuralisme qu'il y a des relations sans termes." },
            { titre: "Qu'est-ce qu'une structure ?", t: "Nef relève que la notion est rarement définie ; Sider la prend comme primitive, et l'éclaire par l'image de Platon : découper la réalité à ses articulations." },
          ],
        },
        {
          b: "rem",
          titre: "une thèse personnelle : n'exister que comme structure",
          t: "Le mémoire de Du Moulinet d'Hardemare pousse le structuralisme jusqu'au bout. Il soutient qu'il n'existe qu'une catégorie, celle des relations particulières, et que les termes d'une relation peuvent toujours s'analyser à leur tour en relations ; une relation particulière comporterait, sur le modèle de Mertz, une dimension qui fixe son identité et une dimension qui fait son pouvoir de relier. Il en tire une définition : exister, pour une structure, ce serait manifester une identité propre en reliant des éléments dans une certaine dynamique. Il remarque lui-même qu'analyser « Roméo » en une relation cachée (« le fils de Lord et Lady Montague ») revient à une théorie descriptive des noms propres, celle que Kripke a critiquée (voir « Davidson, Kripke, Putnam : vérité, référence et retour de la métaphysique »). C'est la thèse d'un auteur, présentée comme exemple de système structuraliste, non une position établie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Microstructures", t: "Ce qui constitue les choses. Une structure à tropes, ⟨T, C⟩ : des tropes et la relation de coprésence. Une structure à substrat, ⟨⟨S, A⟩, J⟩ : des substances, des accidents et la relation d'inhérence." },
            { titre: "Macrostructures", t: "Ce qui ordonne le monde : le temps, ⟨T, <⟩, des instants et l'antériorité ; la causalité, ⟨E, C⟩, des événements et la causation ; la modalité, ⟨M, R⟩, des mondes et l'accessibilité (Kripke), ou ⟨⟨M, I⟩, C⟩, des mondes, des individus et la relation de contrepartie (Lewis)." },
            { titre: "Structures profondes", t: "Ce qui est ultime : ⟨⟨P, Q⟩, K⟩, des points de l'espace-temps, des qualités et l'instanciation (c'est la survenance humienne de Lewis) ; ⟨⟨S, T⟩, ⊏⟩, des simples, des touts et la relation de partie." },
          ],
        },
        {
          b: "p",
          t: "Cette typologie est celle de Frédéric Nef (« Métaphysique et science : structuralisme scientifique et pluralité des structures ontologiques »). Nef y défend un **réalisme métaphysique structural** distinct de celui des philosophes des sciences : les structures ontologiques ne se confondent ni avec les structures mathématiques des théories physiques, ni avec les structures sémantiques. Un modèle de logique (une structure avec une interprétation) dit quand une phrase est vraie ; il ne dresse pas l'inventaire de ce qui existe et ne dit pas ce qui fonde quoi : c'est la tâche de l'ontologie. Il admet une **pluralité** de structures, qu'on choisit, comme les lois, par un équilibre de simplicité et de puissance explicative.",
        },
        {
          b: "retenir",
          t: [
            "Ladyman et Ross (2007) : contre la métaphysique néo-scolastique ; principe de clôture naturaliste, primauté de la physique, réalisme de la forêt tropicale.",
            "Critiques : le principe ne s'applique pas à lui-même ; la science a besoin de catégories (Lowe) ; valeur heuristique (French et McKenzie) ; autonomie comparable à celle des mathématiques (Le Bihan et Barton).",
            "Réalisme structural : contre l'induction pessimiste, la structure survit (Fresnel et Maxwell, Worrall) ; épistémique, ontique, modéré ; objections de Newman (structure presque vide) et des relations sans termes.",
            "Nef : une pluralité de structures ontologiques (micro, macro, profondes), distinctes des structures mathématiques et des modèles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "appliquee-emergence",
      titre: "Ontologie appliquée, objets ordinaires et émergence",
      blocs: [
        {
          b: "p",
          t: "Olivier Massin et Anne Meylan, dans l'introduction d'*Aristote chez les Helvètes. Douze essais de métaphysique helvétique*, défendent une métaphysique « à petits pas ». Qu'est-ce qu'une vache, une montagne, une fondue, un trou dans l'emmental, l'argent, une banque, une confédération ? Ces questions modestes suffisent à s'étonner, et l'on y progresse comme dans toute recherche. Il n'est pas nécessaire de savoir d'abord ce qu'est la métaphysique : le joueur de tennis qui pense à son coude rate son revers, et le biologiste ne se demande pas chaque matin ce qu'est la biologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les trous", t: "David et Stephanie Lewis (« Holes », 1970) mettent en scène deux personnages, dont l'un nie l'existence des trous. Roberto Casati et Achille Varzi (*Holes and Other Superficialities*, 1994) les tiennent pour des particuliers immatériels qui **dépendent** de leur hôte : pas de trou sans quelque chose de troué." },
            { titre: "Les frontières", t: "Barry Smith et Achille Varzi (2000) distinguent les frontières **de fait**, qui suivent une discontinuité réelle (la surface d'une pomme), et les frontières **par décret**, que nous traçons (la frontière d'un pays, le Röstigraben entre Suisse romande et alémanique). La méréotopologie, qui ajoute à la méréologie la notion de contact, les formalise." },
            { titre: "Les objets sociaux", t: "John Searle (*La construction de la réalité sociale*, 1995) : un billet de banque est un morceau de papier qui compte comme monnaie dans un certain contexte, par une acceptation collective. Voir « Identités collectives : groupes, nations, cultures, religions » du domaine « Philosophie de l'identité »." },
            { titre: "Artefacts et fictions", t: "Amie Thomasson (*Fiction and Metaphysics*, 1999) fait des personnages de roman des **artefacts abstraits** : créés par un auteur, ils dépendent de lui et des œuvres qui les conservent. Pour l'identité des œuvres et des textes, voir « L'identité des types : mots, textes, œuvres »." },
          ],
        },
        { b: "h", t: "L'ontologie appliquée" },
        {
          b: "p",
          t: "En informatique, une **ontologie** est une spécification formelle d'un vocabulaire partagé, avec ses concepts, ses relations et ses axiomes : la définition de Gruber (1993), les grandes ontologies biomédicales et leur logique sont présentées dans le chapitre « La famille des logiques de description » (section « Les ontologies ») de la logique « Logiques de description ». Ce qu'on ajoute ici, c'est le pont avec la métaphysique : les ontologies dites **de haut niveau** reprennent les catégories des philosophes, pour que des bases de données conçues séparément puissent échanger leurs informations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "BFO (Basic Formal Ontology)", t: "Conçue par Barry Smith et ses collègues (Arp, Smith et Spear, *Building Ontologies with Basic Formal Ontology*, 2015). Elle sépare les **continuants**, tout entiers présents à chaque instant, et les **occurrents**, qui ont des parties temporelles (un processus, une vie). Les continuants sont **indépendants** (une feuille) ou **dépendants** (le vert de la feuille, la fragilité d'une brindille). Les termes « continuant » et « occurrent » viennent du logicien W. E. Johnson (*Logic*, 1921-1924) ; la distinction recoupe celle de l'endurance et de la perdurance. Son inspiration est néo-aristotélicienne." },
            { titre: "DOLCE", t: "*Descriptive Ontology for Linguistic and Cognitive Engineering* (Aldo Gangemi, Nicola Guarino et leurs collègues, 2002) se veut **descriptive** au sens de Strawson : elle rend explicites les catégories du sens commun et du langage, et reconnaît sa dette envers Strawson, Searle, Simons, Casati et Varzi, Fine." },
            { titre: "L'OBO Foundry", t: "Initiative lancée en 2007 (Smith et ses collègues, *Nature Biotechnology*) : des ontologies biomédicales interopérables, fondées sur des principes métaphysiques communs. Le *Foundational Model of Anatomy* (Rosse et Mejino, 2003) y dit, par exemple, que le cœur est un organe et que la valve mitrale est partie du cœur, la relation de partie étant transitive." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(ValveMitrale(x) → ∃y(Coeur(y) ∧ PartieDe(x, y)))", "∀x(Coeur(x) → Organe(x))"],
          conclusion: "∀x(ValveMitrale(x) → ∃y(Organe(y) ∧ PartieDe(x, y)))",
          legende: "Deux axiomes d'une ontologie d'anatomie : toute valve mitrale est partie d'un cœur, et tout cœur est un organe. Le raisonneur en tire que toute valve mitrale est partie d'un organe. Une base de données qui n'enregistre que la première information peut ainsi répondre à une question posée avec le vocabulaire de la seconde.",
        },
        {
          b: "p",
          t: "Le Bihan et Barton tirent de ces exemples deux arguments pour la métaphysique analytique. D'abord, ces ontologies emploient des principes métaphysiques sans lien avec la physique actuelle (des objets qui persistent, des qualités qui inhèrent à leur porteur, des processus) et s'en portent bien. Ensuite, les fonder sur la physique fondamentale serait trop difficile et contre-productif : les raisonneurs automatiques deviennent lents quand une ontologie est trop riche, et les médecins doivent pouvoir s'y retrouver. Nicola Guarino et Mark Musen notaient qu'il est remarquable qu'une activité vieille de plus de deux millénaires soit devenue centrale pour l'informatique.",
        },
        { b: "h", t: "L'émergence" },
        {
          b: "p",
          t: "Le vocabulaire de l'émergence (faible et forte), ses sources (Mill, Alexander, Lloyd Morgan, Broad) et l'objection de Kim sont exposés dans le chapitre « Âme, corps et dualisme » (section « Émergence et stratification ») du domaine « Philosophie de l'esprit » ; l'argument d'exclusion de Kim dans « Identité, fonctionnalisme et causalité mentale ». On élargit ici la question hors de l'esprit, et l'on la relie à la fondation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Plus, c'est différent » (Anderson, 1972)", t: "Le physicien Philip Anderson soutient que la réduction n'implique pas la construction : savoir que tout obéit aux lois des particules ne permet pas de reconstruire les propriétés des grands systèmes. À chaque échelle apparaissent des lois et des concepts nouveaux (la brisure de symétrie, la supraconductivité), et la chimie n'est pas de la physique appliquée." },
            { titre: "Synchronique et diachronique", t: "L'émergence **synchronique** relie, au même moment, les propriétés d'un tout à celles de ses parties (la liquidité de l'eau). L'émergence **diachronique** concerne l'apparition, dans le temps, de nouveautés (la vie, la conscience) au cours de l'évolution." },
            { titre: "Émergence et fondation", t: "Si une propriété émergente est fondée dans ses bases, elle n'est émergente qu'au sens faible. Elizabeth Barnes (« Emergence and Fundamentality », 2012) propose de dire qu'une entité émergente est **fondamentale et pourtant dépendante** : elle n'est fondée dans rien, mais ne peut exister sans ses bases. Timothy O'Connor et Hong Yu Wong (2005) et Jessica Wilson (*Metaphysical Emergence*, 2021) définissent l'émergence par les pouvoirs : l'émergence forte apporte des pouvoirs causaux nouveaux ; la faible n'a qu'une partie des pouvoirs de sa base." },
            { titre: "Une émergence triviale ?", t: "Le mémoire de Du Moulinet d'Hardemare, qui ne reconnaît que des relations particulières, juge que ce qui émerge, ce sont ces relations mêmes, non des propriétés de niveau supérieur : les niveaux de réalité deviennent une manière de modéliser l'hétérogénéité du monde. C'est la thèse d'un auteur, non une conclusion admise." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Métaphysique « à petits pas » : trous (dépendants de leur hôte), frontières de fait et par décret, objets sociaux (Searle), personnages comme artefacts abstraits (Thomasson).",
            "Ontologie appliquée : BFO (continuants et occurrents, dépendants et indépendants), DOLCE (descriptive), OBO Foundry ; la métaphysique analytique y montre sa valeur heuristique.",
            "Émergence : Anderson (plus, c'est différent), synchronique et diachronique ; fondamentale et dépendante (Barnes), pouvoirs nouveaux (O'Connor et Wong, Wilson).",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "m01",
      niveau: 1,
      notions: ["renaissance"],
      type: "vraifaux",
      affirmation: "Selon Kevin Mulligan, la métaphysique n'a jamais quitté la tradition analytique : Frege, Russell, Moore et Ramsey en faisaient déjà.",
      juste: true,
      pourquoi: "Mulligan corrige le récit de l'élimination suivie d'une renaissance : les trois règnes de Frege, les universaux et les relations de Russell, Moore et Ramsey, et même la construction du monde de Carnap relèvent de la métaphysique.",
    },
    {
      id: "m02",
      niveau: 1,
      notions: ["carre"],
      type: "qcm",
      question: "Dans le carré ontologique de Lowe, qu'est-ce qu'un mode ?",
      options: [
        o("Un particulier non substantiel : une manière d'être d'un objet, comme le camus de ce nez-ci.", "Le mode croise la particularité (il est propre à un objet) et la non-substantialité (il caractérise une substance).", true),
        o("Un universel substantiel, comme l'homme ou l'or.", "C'est une sorte (en anglais *kind*)."),
        o("Un universel non substantiel, comme penser.", "C'est une propriété."),
        o("Un particulier substantiel, comme Socrate.", "C'est un objet."),
      ],
    },
    {
      id: "m03",
      niveau: 1,
      notions: ["lewis"],
      type: "qcm",
      question: "Que soutient la survenance humienne de Lewis ?",
      options: [
        o("Que tout ce qu'il y a survient sur une mosaïque de qualités locales en des points de l'espace-temps, reliées par des relations spatio-temporelles.", "Lois, chances, causalité et esprits ne s'ajoutent pas à cette mosaïque : deux mondes de même mosaïque ne diffèrent en rien.", true),
        o("Que les lois de la nature sont des relations de nécessitation entre universaux.", "C'est la thèse d'Armstrong, que Lewis rejette."),
        o("Que le cosmos entier est le seul objet fondamental.", "C'est le monisme de priorité de Schaffer."),
        o("Que l'esprit est une substance distincte du corps.", "Lewis est physicaliste ; la thèse ne parle pas de substance mentale."),
      ],
    },
    {
      id: "m04",
      niveau: 1,
      notions: ["armstrong"],
      type: "vraifaux",
      affirmation: "Armstrong admet des universaux que rien n'instancie, comme une forme platonicienne de la licorne.",
      juste: false,
      pourquoi: "Son principe d'instanciation l'exclut : tout universel est instancié par quelque particulier, au passé, au présent ou au futur. Ses universaux sont immanents.",
    },
    {
      id: "m05",
      niveau: 1,
      notions: ["substrat-faisceau"],
      type: "qcm",
      question: "Selon la théorie du faisceau, qu'est-ce qu'une pomme ?",
      options: [
        o("Ses propriétés (universaux ou tropes) réunies par une relation de coprésence, sans porteur distinct.", "C'est la thèse du faisceau, chez Russell (universaux) ou Stout et Campbell (tropes).", true),
        o("Un substrat nu qui porte des propriétés.", "C'est la théorie rivale, celle du substrat."),
        o("Une idée dans l'esprit de celui qui la perçoit.", "C'est une thèse idéaliste, non la théorie du faisceau."),
        o("Une partie temporelle d'un ver spatio-temporel.", "Le perdurantisme peut aider le théoricien du faisceau à rendre compte du changement, mais ce n'est pas sa définition de la chose."),
      ],
    },
    {
      id: "m06",
      niveau: 1,
      notions: ["appliquee"],
      type: "qcm",
      question: "Dans l'ontologie appliquée BFO, une vie humaine est…",
      options: [
        o("un occurrent : elle a des parties temporelles qui se succèdent.", "BFO range les processus parmi les occurrents ; la personne qui vit est, elle, un continuant.", true),
        o("un continuant indépendant, comme une feuille.", "Un continuant est tout entier présent à chaque instant ; une vie se déroule."),
        o("un continuant dépendant, comme le vert de la feuille.", "Les qualités et les dispositions sont des continuants dépendants ; une vie est un processus."),
        o("un universel qui ne s'instancie jamais.", "Une vie est un particulier, et BFO ne pose pas d'universel non instancié."),
      ],
    },
    {
      id: "m07",
      niveau: 1,
      notions: ["emergence"],
      type: "vraifaux",
      affirmation: "Une propriété faiblement émergente peut se déduire, en principe, des propriétés des parties et de leurs lois.",
      juste: true,
      pourquoi: "C'est la définition de l'émergence faible : la déduction peut être difficile ou demander une simulation, mais elle est possible en principe. L'émergence forte, elle, l'exclut.",
    },
    {
      id: "m08",
      niveau: 1,
      notions: ["metaontologie"],
      type: "qcm",
      question: "Pour Carnap (1950), que vaut la question « y a-t-il des nombres ? » posée hors de tout cadre linguistique ?",
      options: [
        o("C'est une question externe : un choix pratique de cadre, ni vrai ni faux.", "Seules les questions internes à un cadre ont une réponse, et elle y est triviale.", true),
        o("C'est une question scientifique, que la physique tranchera.", "C'est plutôt la manière de voir de Quine : l'ontologie continue la science."),
        o("C'est une question ouverte, que l'intuition métaphysique doit trancher.", "Carnap refuse précisément ce genre de métaphysique."),
        o("La réponse est trivialement oui.", "Elle est triviale seulement à l'intérieur du cadre des nombres ; hors de tout cadre, la question n'a pas de réponse théorique."),
      ],
    },
    // ── niveau 2
    {
      id: "m09",
      niveau: 2,
      notions: ["renaissance"],
      type: "qcm",
      question: "Laquelle de ces questions est ontologique au sens de Mulligan, et non métaphysique ?",
      options: [
        o("Qu'est-ce qu'une relation ?", "C'est une question générale sur une catégorie, que présupposent les questions sur le monde actuel.", true),
        o("Le futur est-il réel ?", "C'est une question métaphysique : elle porte sur ce qu'est le monde actuel."),
        o("Y a-t-il des personnes libres ?", "C'est une question métaphysique, qui suppose qu'on sache ce qu'est une personne et une cause."),
        o("Le mental survient-il sur le physique ?", "C'est une question métaphysique, qui présuppose la notion ontologique de survenance."),
      ],
    },
    {
      id: "m10",
      niveau: 2,
      notions: ["renaissance"],
      type: "qcm",
      question: "Faire de Sam un ver spatio-temporel à quatre dimensions, dont les parties temporelles se succèdent, c'est faire de la métaphysique…",
      options: [
        o("révisionnaire : on corrige l'image du sens commun, pour qui Sam est tout entier présent à chaque instant.", "C'est l'exemple de Mulligan pour la distinction de Strawson.", true),
        o("descriptive : on décrit notre manière ordinaire de penser.", "Le sens commun voit des substances qui durent sans parties temporelles."),
        o("appliquée : on construit une base de données.", "L'ontologie appliquée existe, mais ce n'est pas ce que fait cette thèse."),
        o("conceptualiste : on réduit l'être à la pensée.", "Le ver spatio-temporel est une thèse sur le monde, non sur nos concepts."),
      ],
    },
    {
      id: "m11",
      niveau: 2,
      notions: ["carre"],
      type: "qcm",
      question: "Dans le carré de Lowe, quelle relation formelle relie Socrate à la sorte homme ?",
      options: [
        o("L'instanciation.", "Un objet instancie une sorte, comme un mode instancie une propriété.", true),
        o("La caractérisation.", "Elle relie une propriété à une sorte, ou un mode à un objet."),
        o("L'exemplification.", "Elle relie un objet à une propriété, non à une sorte."),
        o("La composition.", "Socrate n'est pas une partie de la sorte homme."),
      ],
    },
    {
      id: "m12",
      niveau: 2,
      notions: ["lewis"],
      type: "qcm",
      question: "Laquelle de ces propriétés est abondante sans être naturelle, au sens de Lewis ?",
      options: [
        o("Être un chat ou une cuillère.", "Toute classe définit une propriété abondante ; celle-ci ne fonde aucune ressemblance objective ni aucun pouvoir causal.", true),
        o("Avoir telle charge électrique.", "C'est une propriété de la physique fondamentale, parfaitement naturelle."),
        o("Avoir telle masse.", "C'est aussi une propriété parfaitement naturelle."),
        o("Être un électron.", "C'est une sorte de la physique ; on la compte parmi les plus naturelles."),
      ],
    },
    {
      id: "m13",
      niveau: 2,
      notions: ["armstrong"],
      type: "formaliser",
      phrase: "Tout universel est instancié par quelque chose (principe d'instanciation d'Armstrong).",
      dictionnaire: { Universel: "x est un universel", Instancie: "x instancie y" },
      attendue: "∀x(Universel(x) → ∃y Instancie(y, x))",
      explication: "Pour tout universel $x$, il existe un $y$ qui l'instancie. L'ordre des arguments compte : c'est le particulier qui instancie l'universel.",
    },
    {
      id: "m14",
      niveau: 2,
      notions: ["substrat-faisceau"],
      type: "qcm",
      question: "Quelle objection Locke inspire-t-il contre le substrat ?",
      options: [
        o("On ne perçoit que des qualités : le substrat qui les soutient est un « je ne sais quoi », inconnaissable.", "Réponse du partisan : on le connaît indirectement, par ce qu'il porte.", true),
        o("Deux substrats seraient toujours identiques.", "C'est l'objection de l'indiscernabilité, autre que celle de Locke."),
        o("Le substrat aurait trop de propriétés.", "On lui reproche plutôt de n'en avoir aucune."),
        o("Le substrat est un universel.", "Le substrat est un particulier."),
      ],
    },
    {
      id: "m15",
      niveau: 2,
      notions: ["universaux"],
      type: "qcm",
      question: "Comment Armstrong conçoit-il la présence d'un universel dans ses instances ?",
      options: [
        o("L'universel est tout entier présent dans chacune de ses instances, en plusieurs lieux à la fois : c'est l'immanence forte.", "D'où l'objection de la multilocalisation, qu'Armstrong juge fondée sur un préjugé hérité des particuliers.", true),
        o("L'universel existe hors de l'espace et du temps, même sans instance.", "C'est la conception transcendante, platonicienne, qu'il rejette."),
        o("L'universel n'est pas dans l'espace, mais seulement instancié par des choses qui y sont.", "C'est l'immanence faible de Lowe."),
        o("L'universel n'est qu'un concept de notre esprit.", "C'est le conceptualisme, qu'Armstrong rejette."),
      ],
    },
    {
      id: "m16",
      niveau: 2,
      notions: ["relations"],
      type: "validite",
      premisses: ["∀x∀y(Gxy ↔ Dxy)", "∀x∀y(Dxy → Dyx)", "Gab"],
      conclusion: "Gba",
      consigne: "G : « x est plus grand que y » ; D : « x et y ont des grandeurs différentes » (une propriété du tout, donc symétrique). Si G se définissait par D, peut-on tirer « M est plus grand que L » de « L est plus grand que M » ?",
      explication: "Oui, l'argument est valide : la réduction moniste rendrait symétrique une relation asymétrique. C'est l'objection de Russell (1903) ; elle montre que la réduction est fausse.",
    },
    {
      id: "m17",
      niveau: 2,
      notions: ["essence-dependance"],
      type: "qcm",
      question: "« Un acte de voir ne peut avoir lieu sans quelque chose de vu. » Quelle dépendance cette phrase exprime-t-elle ?",
      options: [
        o("Une dépendance existentielle générique : il faut quelque chose de vu, peu importe quoi.", "La dépendance générique porte sur l'existence d'un F quelconque, non d'un individu déterminé.", true),
        o("Une dépendance existentielle rigide envers un objet précis.", "La phrase ne nomme aucun objet précis : n'importe quel objet vu convient."),
        o("Une relation de partie à tout.", "L'objet vu n'est pas une partie de l'acte de voir."),
        o("Une relation de fondation entre des vérités nécessairement équivalentes.", "La phrase exprime une condition d'existence, non une explication métaphysique entre vérités."),
      ],
    },
    {
      id: "m18",
      niveau: 2,
      notions: ["fondation"],
      type: "vraifaux",
      affirmation: "La fondation est hyperintensionnelle : deux vérités nécessairement équivalentes peuvent ne pas avoir les mêmes fondements.",
      juste: true,
      pourquoi: "« Socrate existe » et « {Socrate} existe » sont nécessairement équivalentes ; pourtant la première fonde la seconde, et non l'inverse.",
    },
    {
      id: "m19",
      niveau: 2,
      notions: ["metaontologie"],
      type: "qcm",
      question: "Que pense Eli Hirsch du débat entre le nihiliste (il n'y a pas de tables) et l'universaliste (toute somme de choses compose une chose) ?",
      options: [
        o("Que c'est une dispute verbale : « il y a » a plusieurs sens également bons, et chacun dit vrai dans sa langue.", "C'est la variance du quantificateur, inspirée de la relativité conceptuelle de Putnam.", true),
        o("Que l'universaliste a raison parce que la composition est innocente.", "C'est la thèse de Lewis, non le diagnostic de Hirsch."),
        o("Que la question est substantielle, et que la physique la tranchera.", "Hirsch nie qu'il y ait là un désaccord de fait."),
        o("Que les énoncés des deux camps sont dénués de sens.", "Pour Hirsch, chacun dit quelque chose de vrai ; une dispute verbale n'est pas un non-sens."),
      ],
    },
    {
      id: "m20",
      niveau: 2,
      notions: ["naturalisee"],
      type: "qcm",
      question: "Que demande le principe de clôture naturaliste de Ladyman et Ross ?",
      options: [
        o("Qu'une thèse métaphysique ne soit recevable que si elle sert à unifier au moins deux hypothèses scientifiques, dont l'une tirée de la physique fondamentale.", "La métaphysique devient l'unification des sciences.", true),
        o("Que la métaphysique s'appuie d'abord sur nos intuitions.", "C'est ce que Ladyman et Ross reprochent à la métaphysique néo-scolastique."),
        o("Que toute science se réduise à la physique.", "Ils admettent des motifs réels à toutes les échelles (réalisme de la forêt tropicale)."),
        o("Que la métaphysique reste indépendante des sciences.", "C'est ce que défendent leurs critiques, non eux."),
      ],
    },
    {
      id: "m21",
      niveau: 2,
      notions: ["structural"],
      type: "qcm",
      question: "Que montre, selon Worrall, le passage de la théorie de la lumière de Fresnel à celle de Maxwell ?",
      options: [
        o("Que l'ontologie a changé (l'éther a disparu) mais que la structure mathématique (les équations de Fresnel) a été conservée.", "C'est l'argument du réalisme structural contre l'induction pessimiste : la structure survit aux révolutions.", true),
        o("Que Fresnel avait raison sur la nature de la lumière.", "Il s'est trompé sur la nature : l'éther n'existe pas."),
        o("Que les théories scientifiques ne disent rien du monde.", "Worrall défend au contraire un réalisme, portant sur la structure."),
        o("Que Maxwell a abandonné les équations de Fresnel.", "Elles sont conservées telles quelles : c'est tout le point."),
      ],
    },
    {
      id: "m22",
      niveau: 2,
      notions: ["appliquee"],
      type: "formaliser",
      phrase: "Toute valve mitrale est partie d'un cœur.",
      dictionnaire: { ValveMitrale: "x est une valve mitrale", Coeur: "x est un cœur", PartieDe: "x est une partie de y" },
      attendue: "∀x(ValveMitrale(x) → ∃y(Coeur(y) ∧ PartieDe(x, y)))",
      explication: "C'est un axiome typique d'une ontologie d'anatomie : pour toute valve mitrale, il existe un cœur dont elle est partie. Le quantificateur existentiel est dans la portée de l'universel : chaque valve a son cœur.",
    },
    // ── niveau 3
    {
      id: "m23",
      niveau: 3,
      notions: ["lewis"],
      type: "qcm",
      question: "Suzy et Billy lancent une pierre vers une bouteille ; celle de Suzy arrive la première et la brise. Pourquoi le cas gêne-t-il l'analyse contrefactuelle de la cause de Lewis (1973) ?",
      options: [
        o("Sans le jet de Suzy, la bouteille aurait quand même été brisée par Billy : il n'y a pas de dépendance contrefactuelle, alors que Suzy est la cause.", "C'est le problème de la préemption, qui a conduit Lewis à réviser sa théorie (2000).", true),
        o("Parce que Billy est la vraie cause.", "La pierre de Billy n'a pas touché la bouteille : il n'est pas la cause."),
        o("Parce que la bouteille n'est pas un événement.", "Le bris de la bouteille est un événement ; le problème est ailleurs."),
        o("Parce que deux pierres ne peuvent être lancées en même temps.", "Rien ne l'interdit ; le cas est parfaitement possible."),
      ],
    },
    {
      id: "m24",
      niveau: 3,
      notions: ["armstrong"],
      type: "validite",
      premisses: ["N(chauffe, dilate)", "I(a, chauffe)"],
      conclusion: "I(a, dilate)",
      consigne: "N(chauffe, dilate) : « l'universel être chauffé nécessite l'universel se dilater » ; I(a, chauffe) : « a instancie être chauffé ». Sans autre prémisse, l'argument est-il valide ?",
      explication: "Non : rien dans la seule relation N n'oblige $a$ à instancier dilate. Il faut postuler que la nécessitation entraîne la régularité. C'est le problème de l'inférence (van Fraassen), et la raison de la plaisanterie de Lewis : appeler N « nécessitation » ne la fait pas nécessiter.",
    },
    {
      id: "m25",
      niveau: 3,
      notions: ["carre"],
      type: "qcm",
      question: "Pour Lowe, qu'est-ce qui rend vraie « Dobbin mange de l'herbe », dite d'un cheval qui dort ?",
      options: [
        o("Dobbin instancie une sorte, le cheval, que caractérise la propriété de manger de l'herbe : c'est une prédication dispositionnelle.", "L'exemplification passe par la sorte ; « Dobbin est en train de manger de l'herbe » passerait par un mode.", true),
        o("Un mode de manger qui caractérise Dobbin en ce moment.", "Ce serait la prédication occurrente, fausse pendant que Dobbin dort."),
        o("Un fait de totalité.", "Les faits de totalité d'Armstrong servent aux vérités négatives et générales."),
        o("Rien : la phrase est fausse quand Dobbin dort.", "Prise comme dispositionnelle, elle reste vraie : Dobbin est un mangeur d'herbe."),
      ],
    },
    {
      id: "m26",
      niveau: 3,
      notions: ["carre"],
      type: "qcm",
      question: "Dans les *Catégories* d'Aristote, quel exemple est à la fois dit d'un sujet et dans un sujet ?",
      options: [
        o("La science, qui est dans l'âme et se dit de la grammaire.", "C'est l'exemple d'Aristote ; il correspond aux propriétés du carré de Lowe.", true),
        o("L'homme.", "Il se dit d'un sujet (Socrate) mais n'est pas dans un sujet : c'est une sorte, une substance seconde."),
        o("Cet homme-ci.", "Il n'est ni dit d'un sujet ni dans un sujet : c'est une substance première, un objet."),
        o("Ce blanc-ci.", "Il est dans un sujet mais ne se dit d'aucun : c'est un mode."),
      ],
    },
    {
      id: "m27",
      niveau: 3,
      notions: ["substrat-faisceau"],
      type: "qcm",
      question: "Un substrat nu aurait au moins la propriété de n'avoir aucune propriété. Comment Sider répond-il ?",
      options: [
        o("Le substrat manque seulement de propriétés rares, naturelles ; « n'avoir aucune propriété naturelle » n'est qu'une propriété abondante.", "La distinction de Lewis entre propriétés abondantes et rares désamorce la contradiction.", true),
        o("Il admet que la notion est contradictoire et l'abandonne.", "Sider défend au contraire la cohérence des particuliers nus."),
        o("Il soutient que les substrats sont des universaux.", "Ce sont des particuliers."),
        o("Il nie que les propriétés existent.", "Sa réponse suppose au contraire une théorie des propriétés."),
      ],
    },
    {
      id: "m28",
      niveau: 3,
      notions: ["substrat-faisceau"],
      type: "contremodele",
      vraies: ["a ≠ b", "∀z(A(a, z) ↔ A(b, z))"],
      fausses: [],
      tailleMax: 3,
      consigne: "A(x, z) se lit « x a l'attribut z ». Construis une structure où a et b sont distincts et ont exactement les mêmes attributs.",
      explication: "La logique le permet : deux éléments distincts peuvent avoir les mêmes attributs. La théorie du faisceau d'universaux l'interdit (une chose n'est que ses attributs) ; le partisan du substrat l'accepte, en rejetant l'identité des indiscernables.",
    },
    {
      id: "m29",
      niveau: 3,
      notions: ["universaux"],
      type: "validite",
      premisses: ["∀x(Sage(x) ↔ Caracterise(sagesse, x))", "Sage(socrate)"],
      conclusion: "Caracterise(sagesse, socrate)",
      consigne: "Avec le principe de traduction en première prémisse, peut-on passer de « Socrate est sage » à « la sagesse caractérise Socrate » ?",
      explication: "Oui : la logique ne départage pas les deux formes, c'est le point de Ramsey. Mais la validité de ce passage ne dit pas si la sagesse est une entité comme Socrate : la forme logique ne livre pas la forme ontologique (Mulligan).",
    },
    {
      id: "m30",
      niveau: 3,
      notions: ["relations"],
      type: "qcm",
      question: "Avec la définition de Kuratowski, (a, b) = {{a}, {a, b}}. Que vaut (b, a), et pourquoi l'ordre est-il préservé ?",
      options: [
        o("{{b}, {a, b}}, qui diffère de {{a}, {a, b}} si a ≠ b : le singleton indique le premier élément.", "On obtient l'ordre à partir d'ensembles sans ordre ; Hochberg note qu'on remplace ainsi un ordre ordinal par une notion cardinale (singleton, paire).", true),
        o("{{a}, {a, b}}, comme (a, b).", "Les deux couples seraient alors identiques, et la définition ne servirait à rien."),
        o("{b, a}, une paire sans ordre.", "Une paire sans ordre ne distingue pas (a, b) de (b, a)."),
        o("Le couple n'est pas un ensemble.", "La définition en fait justement un ensemble."),
      ],
    },
    {
      id: "m31",
      niveau: 3,
      notions: ["relations"],
      type: "qcm",
      question: "« L est plus grand que M parce que L mesure 10 mètres et M en mesure 5. » Pourquoi Russell juge-t-il que cette réduction par les fondements échoue ?",
      options: [
        o("Parce qu'il faut encore que 10 soit plus grand que 5 : la relation d'ordre revient entre les grandeurs.", "La réduction déplace la relation sans l'éliminer.", true),
        o("Parce que L ne mesure pas 10 mètres.", "L'objection ne porte pas sur les mesures, mais sur la forme de l'analyse."),
        o("Parce que les grandeurs n'existent pas.", "Russell ne nie pas les grandeurs."),
        o("Parce que la relation devient symétrique.", "C'est l'objection à la réduction moniste, non à celle-ci."),
      ],
    },
    {
      id: "m32",
      niveau: 3,
      notions: ["essence-dependance"],
      type: "qcm",
      question: "Pourquoi, selon Fine, {Socrate} dépend-il de Socrate et non l'inverse, alors que chacun n'existe nécessairement que si l'autre existe ?",
      options: [
        o("Parce que Socrate entre dans l'essence de {Socrate}, mais que {Socrate} n'entre pas dans l'essence de Socrate.", "La dépendance définie par l'essence voit l'asymétrie que la définition modale ne voit pas.", true),
        o("Parce que Socrate est mort.", "La question n'a rien à voir avec la mort de Socrate."),
        o("Parce qu'un ensemble est toujours plus grand que ses éléments.", "{Socrate} n'a qu'un élément ; la taille n'est pas en cause."),
        o("Parce que la nécessité est toujours asymétrique.", "Ici, la nécessité est symétrique : c'est pourquoi elle ne suffit pas."),
      ],
    },
    {
      id: "m33",
      niveau: 3,
      notions: ["fondation"],
      type: "qcm",
      question: "Qu'appelle Schaffer (2009) un monde « ordonné », par opposition aux mondes « plat » et « trié » ?",
      options: [
        o("Un monde structuré par la fondation : une hiérarchie de ce qui fonde quoi, avec des entités fondamentales.", "C'est l'image néo-aristotélicienne qu'il défend, avec une ontologie permissive sur l'existence.", true),
        o("Une simple liste de ce qui existe.", "C'est le monde plat de Quine."),
        o("Une répartition des entités en catégories.", "C'est le monde trié."),
        o("Un monde rangé selon l'ordre du temps.", "L'ordre dont parle Schaffer est celui de la priorité métaphysique, non du temps."),
      ],
    },
    {
      id: "m34",
      niveau: 3,
      notions: ["metaontologie"],
      type: "validite",
      premisses: ["∃x∃y(Particule(x) ∧ Particule(y) ∧ x ≠ y ∧ EnTable(x, y))", "∀x∀y(EnTable(x, y) → ∃z Table(z))"],
      conclusion: "∃z Table(z)",
      consigne: "S'il y a deux particules disposées en table, et si une condition d'application du mot « table » dit que des choses disposées en table font qu'il y a une table, y a-t-il une table ?",
      explication: "L'argument est valide : c'est l'inférence facile de Thomasson. Le nihiliste doit donc nier la seconde prémisse : il se trompe sur le sens de « table » selon Thomasson, il parle une autre langue selon Hirsch.",
    },
    {
      id: "m35",
      niveau: 3,
      notions: ["metaontologie"],
      type: "contremodele",
      vraies: ["¬∃x Table(x)", "∃x∃y(Particule(x) ∧ Particule(y) ∧ x ≠ y ∧ EnTable(x, y))"],
      fausses: [],
      consigne: "Construis une structure où il n'y a aucune table, mais deux particules distinctes disposées en table : c'est le monde que décrit le nihiliste.",
      explication: "Une telle structure existe : la description du nihiliste est cohérente. Elle n'est incompatible avec l'existence de tables que si l'on ajoute la condition d'application de Thomasson ; le débat porte donc sur cette prémisse, non sur la logique.",
    },
    {
      id: "m36",
      niveau: 3,
      notions: ["structural"],
      type: "modele",
      structure: famille,
      formule: "∀x∀y(Conjoint(x, y) → Conjoint(y, x))",
      consigne: "Dans la structure de la famille (Paul, Marie, Léa), la relation « être conjoint de » est-elle symétrique ?",
      explication: "Oui : Paul est conjoint de Marie et Marie de Paul. Toute autre famille de même forme rendrait la phrase vraie aussi : une propriété de structure ne dit rien de la nature des éléments.",
    },
    {
      id: "m37",
      niveau: 3,
      notions: ["naturalisee"],
      type: "qcm",
      question: "Quelle objection retourne contre lui-même le principe de clôture naturaliste de Ladyman et Ross ?",
      options: [
        o("Ce principe n'est pas une hypothèse scientifique et n'unifie aucune théorie : c'est une norme philosophique a priori, qu'il devrait lui-même exclure.", "Le naturalisme radical repose sur une thèse qu'il interdit en principe.", true),
        o("Ce principe contredit la physique fondamentale.", "Il s'appuie au contraire sur elle."),
        o("Ce principe oblige à croire aux substances.", "Ladyman et Ross concluent au contraire qu'il n'y a pas de choses, seulement de la structure."),
        o("Ce principe rend impossible toute science spéciale.", "Le réalisme de la forêt tropicale admet des structures à toutes les échelles."),
      ],
    },
    // ── niveau 4
    {
      id: "m38",
      niveau: 4,
      notions: ["lewis"],
      type: "qcm",
      question: "Comment Lewis traite-t-il le « regard incrédule » qu'on oppose à son réalisme modal ?",
      options: [
        o("Il reconnaît ne pas pouvoir le réfuter, mais soutient que les bénéfices théoriques (une analyse unifiée de la modalité, des contrefactuels, des propriétés et du contenu) valent le coût.", "C'est sa méthode : les théories philosophiques se comparent par leurs coûts et leurs bénéfices.", true),
        o("Il démontre que les mondes possibles existent par un argument a priori décisif.", "Lewis ne prétend pas à une démonstration décisive."),
        o("Il abandonne le réalisme modal pour des mondes abstraits.", "Il le maintient jusqu'au bout."),
        o("Il répond que les mondes possibles sont des fictions.", "C'est le fictionalisme modal, que Lewis ne défend pas."),
      ],
    },
    {
      id: "m39",
      niveau: 4,
      notions: ["armstrong"],
      type: "qcm",
      question: "Qu'Armstrong reproche-t-il au « nominalisme de l'autruche » ?",
      options: [
        o("De tenir que « a est rouge » n'appelle aucune explication de plus, et de faire ainsi mine de ne pas voir le problème de l'un et du multiple.", "Devitt lui retourne le reproche : l'universel n'expliquerait rien que la prédication n'explique déjà (« réalisme du mirage »).", true),
        o("D'admettre trop d'universaux.", "Le nominaliste n'en admet aucun."),
        o("De nier l'existence des particuliers.", "Le nominaliste admet au contraire les particuliers."),
        o("De confondre les lois et les régularités.", "C'est un autre débat, qui l'oppose à Lewis."),
      ],
    },
    {
      id: "m40",
      niveau: 4,
      notions: ["universaux"],
      type: "qcm",
      question: "Ramsey soutient que « Socrate est sage » et « la sagesse est une caractéristique de Socrate » expriment la même proposition. Que répond Mulligan ?",
      options: [
        o("Que la première implique qu'il y a quelque chose d'identique à Socrate et sage, et non la seconde ; et qu'une forme logique ne livre pas une forme ontologique.", "La logique d'une phrase ne dit pas, à elle seule, comment est fait ce qui la rend vraie.", true),
        o("Que Ramsey a raison et qu'il faut abandonner la distinction de la substance et de la qualité.", "Mulligan conteste précisément cette conclusion."),
        o("Que la sagesse n'existe pas.", "Ce n'est pas la réponse de Mulligan."),
        o("Que Socrate est une qualité.", "Rien dans la réponse ne fait de Socrate une qualité."),
      ],
    },
    {
      id: "m41",
      niveau: 4,
      notions: ["relations"],
      type: "qcm",
      question: "Selon Lowe (« There Are (Probably) No Relations », 2016), quelles vérités semblent seules exiger des vérifacteurs relationnels ?",
      options: [
        o("Les vérités spatiales et temporelles, que certaines ontologies de l'espace-temps parviennent pourtant à traiter autrement.", "Pour le reste, essences, modes et pouvoirs suffiraient.", true),
        o("Les vérités d'identité, comme « a est identique à a ».", "Ce sont des prédicats formels, vrais en vertu des essences."),
        o("Les comparaisons, comme « A est aussi grand que B ».", "Deux modes de hauteur suffisent, selon Lowe : c'est une relation interne."),
        o("Les vérités d'amour, comme « Pierre aime Marie ».", "Un mode d'amour de Pierre, dont Marie est l'objet intentionnel, suffirait."),
      ],
    },
    {
      id: "m42",
      niveau: 4,
      notions: ["relations"],
      type: "validite",
      premisses: ["∀x∀y(Gxy ↔ Dxy)", "∀x∀y(Dxy → Dyx)", "∀x∀y(Gxy → ¬Gyx)"],
      conclusion: "¬∃x∃y Gxy",
      consigne: "Si « plus grand que » (G) se définissait par la relation symétrique « avoir des grandeurs différentes » (D) tout en restant asymétrique, que s'ensuivrait-il ?",
      explication: "L'argument est valide : rien ne serait plus grand que rien. Une relation à la fois symétrique et asymétrique est vide. Puisque certaines choses sont plus grandes que d'autres, la réduction moniste est fausse.",
    },
    {
      id: "m43",
      niveau: 4,
      notions: ["essence-dependance"],
      type: "qcm",
      question: "Pourquoi les nombres sont-ils un bon candidat à l'essence relationnelle (Benacerraf, 1965) ?",
      options: [
        o("Parce qu'un nombre semble n'être que sa place dans une progression : être 3, c'est être le successeur de 2 et le prédécesseur de 4.", "Mulligan ajoute que ces relations constitutives sont internes, et que l'essence relationnelle s'explique par la dépendance existentielle.", true),
        o("Parce que les nombres sont des objets physiques.", "Rien dans l'argument ne le suppose."),
        o("Parce que les nombres n'ont aucune relation entre eux.", "C'est l'inverse : ils semblent n'être que des relations."),
        o("Parce que chaque nombre a une essence monadique cachée.", "C'est ce que l'argument met en doute."),
      ],
    },
    {
      id: "m44",
      niveau: 4,
      notions: ["fondation"],
      type: "qcm",
      question: "Que reproche Jessica Wilson (2014) à la théorie de la fondation ?",
      options: [
        o("Qu'une relation générale de fondation n'explique rien : ce qui travaille, ce sont des relations précises (identité, partie et tout, déterminable et déterminé, réalisation).", "La « Fondation » générale ne s'y ajouterait que comme une étiquette.", true),
        o("Qu'elle est trop proche de la physique.", "Ce n'est pas son objection."),
        o("Qu'elle nie l'existence des tables.", "La fondation est compatible avec une ontologie permissive."),
        o("Qu'elle confond la fondation et la causalité.", "Wilson ne fait pas ce reproche ; elle conteste l'utilité d'une notion générale."),
      ],
    },
    {
      id: "m45",
      niveau: 4,
      notions: ["structural"],
      type: "contremodele",
      vraies: ["∀x¬Rxx", "∀x∀y∀z(Rxy ∧ Ryz → Rxz)", "∃x∃y∃z(Rxy ∧ Ryz)"],
      fausses: [],
      tailleMax: 3,
      consigne: "L'objection de Newman (1928) : n'importe quel ensemble assez grand peut recevoir n'importe quelle structure. Prends trois éléments quelconques et munis-les d'une relation R irréflexive, transitive, avec une chaîne de deux pas.",
      explication: "On y parvient avec n'importe quels trois éléments : il suffit de les ranger dans un ordre. Savoir seulement que le monde a cette structure abstraite, c'est presque seulement savoir qu'il a au moins trois éléments. Le réaliste structural doit dire en quoi sa structure est plus qu'une forme vide.",
    },
    {
      id: "m46",
      niveau: 4,
      notions: ["naturalisee"],
      type: "qcm",
      question: "Quelle comparaison Le Bihan et Barton font-ils pour défendre une métaphysique analytique autonome ?",
      options: [
        o("Avec les mathématiques, dont des parties sans application (la géométrie de Riemann, la théorie des nombres) ont servi plus tard (la relativité générale, la cryptographie).", "Une métaphysique entièrement contrainte par la science tarirait la réserve d'idées dont l'ontologie appliquée et la philosophie de la physique profitent.", true),
        o("Avec la littérature, qui n'a pas besoin d'être vraie.", "Ils défendent une valeur heuristique et descriptive, non fictionnelle."),
        o("Avec la théologie, qui repose sur la révélation.", "La comparaison qu'ils font est avec les mathématiques."),
        o("Avec l'astrologie, abandonnée par la science.", "Ce serait un argument contre la métaphysique, non pour elle."),
      ],
    },
    {
      id: "m47",
      niveau: 4,
      notions: ["appliquee"],
      type: "validite",
      premisses: ["∀x(ValveMitrale(x) → ∃y(Coeur(y) ∧ PartieDe(x, y)))", "∀x(Coeur(x) → Organe(x))"],
      conclusion: "∀x(ValveMitrale(x) → ∃y(Organe(y) ∧ PartieDe(x, y)))",
      consigne: "Un raisonneur peut-il conclure, de ces deux axiomes d'anatomie, que toute valve mitrale est partie d'un organe ?",
      explication: "Oui : le cœur dont la valve est partie est un organe. C'est le genre d'inférence qui permet à des bases de données de répondre à des questions posées dans un vocabulaire qu'elles n'emploient pas.",
    },
    {
      id: "m48",
      niveau: 4,
      notions: ["emergence"],
      type: "qcm",
      question: "Comment Elizabeth Barnes (2012) caractérise-t-elle une entité émergente, à l'aide de la fondation ?",
      options: [
        o("Comme fondamentale (elle n'est fondée dans rien) et pourtant dépendante (elle ne peut exister sans ses bases).", "Elle sépare ainsi deux notions qu'on confond souvent : ne pas être fondé, et ne dépendre de rien.", true),
        o("Comme entièrement fondée dans ses parties.", "Ce serait une émergence faible, au mieux."),
        o("Comme indépendante de tout le reste.", "Une entité émergente dépend de ses bases."),
        o("Comme une illusion de notre connaissance.", "Barnes défend une émergence réelle, non épistémique."),
      ],
    },
    // ── niveau 5
    {
      id: "m49",
      niveau: 5,
      notions: ["structural"],
      type: "qcm",
      question: "En quoi la physique quantique motive-t-elle le réalisme structural ontique de Ladyman et French ?",
      options: [
        o("Elle ne tranche pas si les particules sont des individus ; plutôt que de parier sur l'une des deux options, on renonce aux individus et l'on tient la structure pour seule réelle.", "C'est l'argument de la sous-détermination métaphysique : les objets ne sont que des places dans des relations.", true),
        o("Elle prouve que les particules sont des substances.", "C'est précisément ce qu'elle ne prouve pas."),
        o("Elle montre que les équations n'ont aucun rapport avec le monde.", "Le réalisme structural soutient l'inverse."),
        o("Elle réfute l'objection de Newman.", "L'objection de Newman reste un problème pour toutes les formes de réalisme structural."),
      ],
    },
    {
      id: "m50",
      niveau: 5,
      notions: ["metaontologie"],
      type: "qcm",
      question: "Que répond Sider à la thèse de Hirsch selon laquelle plusieurs sens de « il y a » sont également bons ?",
      options: [
        o("Que, pour qu'ils soient également bons, il faudrait qu'aucun ne découpe mieux le réel ; or il y a un sens du quantificateur qui découpe le réel à ses articulations, et c'est en lui que la question est substantielle.", "Le désaccord porte alors sur la structure du monde, une thèse métaphysique que la variance du quantificateur ne peut éviter.", true),
        o("Que le quantificateur n'a aucun sens.", "Sider soutient au contraire qu'il en a un privilégié."),
        o("Que toutes les questions d'existence sont faciles.", "C'est la position de Thomasson, non celle de Sider."),
        o("Que la question spéciale de la composition est verbale.", "C'est la thèse de Hirsch, que Sider combat."),
      ],
    },
    {
      id: "m51",
      niveau: 5,
      notions: ["renaissance"],
      type: "qcm",
      question: "Laquelle de ces réponses de Lowe s'adresse au conceptualisme exagéré, qui réduit les catégories de l'être à celles de la pensée ?",
      options: [
        o("Les concepts sont eux-mêmes des réalités, qui ont une identité indépendante de notre manière de les concevoir : le conceptualiste concède déjà le sens de « catégorie ontologique ».", "C'est la première des deux réponses de Lowe ; l'autre renverse la question : le réel cause en partie nos pensées.", true),
        o("Les catégories ontologiques sont arbitraires.", "Ce serait donner raison au conceptualiste."),
        o("La logique n'a aucun rapport avec l'ontologie.", "Lowe admet au contraire un rapport, celui d'une priorité heuristique et d'un reflet."),
        o("Seule la physique peut connaître les catégories.", "Lowe tient la métaphysique pour antérieure aux sciences."),
      ],
    },
    {
      id: "m52",
      niveau: 5,
      notions: ["emergence"],
      type: "qcm",
      question: "Que soutient le physicien Philip Anderson dans « More Is Different » (1972) ?",
      options: [
        o("Que la réduction n'implique pas la construction : savoir que tout obéit aux lois des particules ne permet pas de reconstruire les propriétés des grands systèmes, où apparaissent des lois et des concepts nouveaux.", "C'est un argument pour une émergence au moins faible dans la nature, hors de la question de l'esprit.", true),
        o("Que la chimie est de la physique appliquée.", "Anderson soutient l'inverse."),
        o("Que les lois des particules sont fausses.", "Il les tient pour vraies ; il conteste seulement qu'on puisse, à partir d'elles, reconstruire tout le reste."),
        o("Que l'esprit est une substance immatérielle.", "L'article porte sur la physique de la matière, non sur l'esprit."),
      ],
    },
    {
      id: "m53",
      niveau: 5,
      notions: ["appliquee"],
      type: "qcm",
      question: "Pourquoi, selon Le Bihan et Barton, l'ontologie appliquée plaide-t-elle pour la métaphysique analytique contre Ladyman et Ross ?",
      options: [
        o("Parce que ses ontologies (BFO, DOLCE) emploient avec succès des principes métaphysiques sans lien avec la physique actuelle, et qu'il serait trop coûteux de les fonder sur la physique fondamentale.", "Les raisonneurs ralentissent quand une ontologie est trop riche, et les utilisateurs doivent pouvoir s'y retrouver.", true),
        o("Parce qu'elle démontre que la physique fondamentale est fausse.", "Elle ne dit rien de tel ; elle s'en passe pour ses usages."),
        o("Parce qu'elle n'emploie aucune catégorie.", "Elle emploie précisément les catégories des philosophes."),
        o("Parce qu'elle est plus ancienne que la métaphysique.", "C'est l'inverse : l'ontologie appliquée est récente."),
      ],
    },
    {
      id: "m54",
      niveau: 5,
      notions: ["fondation"],
      type: "qcm",
      question: "Sur quel argument physique Schaffer appuie-t-il son monisme de priorité (2010) ?",
      options: [
        o("L'intrication quantique : un système intriqué est un tout dont l'état ne se ramène pas à ceux de ses parties.", "Si le tout n'est pas fondé dans ses parties, il est naturel de tenir le cosmos entier pour fondamental.", true),
        o("La relativité de la simultanéité.", "Ce n'est pas l'argument principal de Schaffer."),
        o("L'existence des atomes.", "Des atomes seraient plutôt un argument pour la priorité des parties."),
        o("La conservation de l'énergie.", "Elle ne joue pas ce rôle dans l'argument."),
      ],
    },
    {
      id: "m55",
      niveau: 5,
      notions: ["substrat-faisceau"],
      type: "qcm",
      question: "McTaggart dit qu'un triangle n'existe pas sans ses côtés et n'est pourtant pas ses côtés. Que veut-il montrer au sujet de la substance ?",
      options: [
        o("Que la substance n'est rien en dehors de ses qualités sans se réduire à leur somme : substance et qualités dépendent l'une de l'autre.", "C'est une voie entre le substrat nu et le faisceau, que Nef présente comme un défi pour la métaphysique des tropes.", true),
        o("Que la substance est un substrat nu, sans qualité.", "McTaggart refuse qu'elle soit quelque chose en dehors de ses qualités."),
        o("Que la substance n'est qu'un faisceau de qualités.", "Il refuse aussi de la réduire à leur somme."),
        o("Que les triangles sont des substances.", "Le triangle n'est qu'une analogie."),
      ],
    },
    {
      id: "m56",
      niveau: 2,
      notions: ["lewis"],
      type: "vraifaux",
      affirmation: "Selon Lewis (« The Paradoxes of Time Travel », 1976), un voyageur dans le temps peut changer le passé.",
      juste: false,
      pourquoi: "Il peut agir dans le passé, et ses actes font partie de ce qui s'est passé ; mais le passé n'a qu'une histoire, qui contient déjà ces actes. Agir sur le passé n'est pas le changer.",
    },
    {
      id: "m57",
      niveau: 3,
      notions: ["lewis"],
      type: "qcm",
      question: "Tim remonte le temps pour tuer son grand-père. Comment Lewis dissout-il l'apparente contradiction entre « Tim peut le tuer » et « Tim ne peut pas le tuer » ?",
      options: [
        o("« Pouvoir » est relatif à un ensemble de faits : relativement à ses armes et à son adresse, Tim peut ; relativement à un ensemble qui contient la survie du grand-père, il ne peut pas. Les deux phrases sont vraies dans leur contexte.", "C'est une analyse conceptuelle de « pouvoir » : la contradiction n'était qu'une équivoque. Tim échouera pour une raison ordinaire.", true),
        o("Par une loi physique qui interdit le voyage dans le passé.", "Lewis ne s'appuie sur aucune loi physique : il montre que le voyage est logiquement possible."),
        o("En supposant que Tim arrive dans un autre univers, parallèle au nôtre.", "Lewis refuse cette échappatoire : Tim arrive dans notre propre passé, qui ne change pas."),
        o("En admettant qu'une contradiction peut être vraie.", "Lewis ne renonce pas à la non-contradiction ; il montre qu'il n'y en a pas."),
      ],
    },
    {
      id: "m58",
      niveau: 3,
      notions: ["structural"],
      type: "qcm",
      question: "Que choisissent de croire les trois réalismes sélectifs, face à l'induction pessimiste ?",
      options: [
        o("L'explicationnisme, les postulats qui travaillent aux prédictions réussies ; le réalisme des entités, les entités qu'on manipule ; le réalisme structural, la structure mathématique conservée.", "Chacun garde la part de la théorie qu'il juge responsable de son succès (Kitcher et Psillos ; Hacking et Cartwright ; Worrall).", true),
        o("Tous les trois croient tout ce que dit une théorie qui réussit.", "C'est le réalisme sans sélection, que l'induction pessimiste rend difficile à tenir."),
        o("Tous les trois renoncent à croire aux inobservables.", "C'est la position de l'empirisme constructif, non celle des réalismes sélectifs."),
        o("Le réalisme des entités croit aux théories, non aux entités.", "C'est l'inverse : il croit aux entités qu'on manipule, sans croire nécessairement aux théories qui les décrivent."),
      ],
    },
    {
      id: "m59",
      niveau: 4,
      notions: ["structural"],
      type: "qcm",
      question: "Quelle objection fait-on au réalisme des entités de Hacking (« si l'on peut les projeter, ils sont réels ») ?",
      options: [
        o("Une manipulation réussie ne garantit pas que l'entité nommée en soit la cause : une autre entité, ou une propriété inconnue, pourrait produire le même effet ; et décrire ce qu'on manipule suppose déjà une théorie.", "L'objection reprend le problème de l'inférence causale ambiguë : le succès de l'action sous-détermine sa cause.", true),
        o("Que les électrons ne peuvent pas être manipulés.", "Les expériences invoquées par Hacking les manipulent bel et bien ; l'objection porte sur ce que prouve cette manipulation."),
        o("Qu'il croit trop aux théories.", "Il en fait au contraire l'économie, et c'est ce qu'on discute."),
        o("Qu'il nie l'existence des objets observables.", "Il n'a aucune raison de les nier."),
      ],
    },
    {
      id: "m60",
      niveau: 4,
      notions: ["carre"],
      type: "qcm",
      question: "Que reproche Lowe à la logique des prédicats de Frege, du point de vue de l'ontologie ?",
      options: [
        o("De confondre deux distinctions (substance et caractéristique ; particulier et universel) en une seule, celle du terme et du prédicat : les sortes et les modes n'y ont pas de place propre.", "« Socrate est un homme » et « Socrate est pâle » s'y écrivent de la même façon ; d'où sa logique sortale, et le diagnostic du substrat nu.", true),
        o("D'être incohérente.", "Lowe ne conteste pas sa cohérence, mais sa pauvreté ontologique."),
        o("D'avoir trop de catégories de symboles.", "C'est l'inverse : elle en a trop peu pour les quatre catégories du carré."),
        o("De ne pas savoir exprimer les relations.", "Elle exprime les relations par des prédicats à plusieurs places ; le reproche porte sur les sortes et les modes."),
      ],
    },
    {
      id: "m61",
      niveau: 2,
      notions: ["renaissance"],
      type: "qcm",
      question: "Qu'oppose McTaggart (1908) sous les noms de série A et de série B ?",
      options: [
        o("Le passé, le présent et le futur (série A) ; l'avant et l'après (série B).", "De là viennent la théorie A (présentisme de Prior) et la théorie B (éternalisme, Mellor).", true),
        o("Les instants et les intervalles.", "C'est une autre question de la logique du temps."),
        o("Le temps physique et le temps vécu.", "La distinction de McTaggart ne porte pas sur le vécu."),
        o("Le temps linéaire et le temps ramifié.", "C'est le débat d'Ockham et de Peirce sur les futurs contingents."),
      ],
    },
    {
      id: "m62",
      niveau: 2,
      notions: ["renaissance"],
      type: "qcm",
      question: "Dans le « présupposé réaliste » qu'énonce un mémoire consacré à Lowe, pourquoi le deuxième principe dit-il « nous pouvons connaître le monde objectivement », et non « nous le connaissons » ?",
      options: [
        o("Pour affirmer une possibilité de connaître, sans prétendre à une vue infaillible ni achevée du monde.", "Le réalisme de travail n'exige pas qu'on connaisse déjà tout, ni qu'on ne se trompe jamais ; il exige que l'erreur soit corrigible.", true),
        o("Pour dire que le monde dépend de notre connaissance.", "C'est l'inverse : le premier principe pose un monde indépendant de notre façon de le concevoir."),
        o("Parce que la science n'a aucun statut particulier.", "Le quatrième principe lui donne au contraire un statut particulier."),
        o("Parce que la connaissance du monde échappe à toute analyse logique.", "Le troisième principe dit qu'elle se prête à l'analyse logique."),
      ],
    },
    {
      id: "m63",
      niveau: 3,
      notions: ["renaissance"],
      type: "vraifaux",
      affirmation: "Les quatre principes du « présupposé réaliste » sont des théorèmes que la métaphysique analytique a démontrés.",
      juste: false,
      pourquoi: "Ce sont des présupposés de travail, jugés intuitifs à première vue. L'antiréalisme de Dummett et le réalisme interne de Putnam les contestent ou les comprennent autrement ; le débat reste ouvert.",
    },
  ],
};
