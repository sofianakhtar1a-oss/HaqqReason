import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const institutionsSciencesSociales: Chapitre = {
  id: "institutions-sciences-sociales",
  titre: "Institutions de recherche et enseignement des sciences sociales : Inde et anthropologie",
  resume:
    "Ce qu'un fait institutionnel apprend sur la connaissance, à travers deux cas du numéro de 1984 de la Revue internationale des sciences sociales : la naissance des instituts indiens de recherche sur le développement (héritage colonial et dépendance intellectuelle, économie « reine » et biais du mesurable, instituts techniques, centres et organes de coordination, administrateurs et gestionnaires, interdisciplinarité intégrative ou juxtaposée, financement, souveraineté des données et autonomie, expertise, recherche-action et appropriation critique) et l'enseignement de l'anthropologie en Europe (nom et champs, origine coloniale et question de la genèse et de la validité, massification, crise de l'objet, transmission du terrain, modes, théoricisme), avec un détour par les institutions du savoir en terre d'islam (waqf, madrasa, ijāza, al-Bīrūnī) et par l'islamisation du savoir.",
  notions: [
    { id: "cadre", nom: "Étudier une science par ses institutions : conditions d'existence, orientation, validité ; grille de questions ; bilan descriptif et mesure" },
    { id: "colonial", nom: "Héritage colonial, dépendance intellectuelle, recherche endogène, communauté scientifique locale et groupe de référence" },
    { id: "hierarchie", nom: "Hiérarchie des disciplines : économie « reine », économisme et biais du mesurable" },
    { id: "carte", nom: "Phases et typologie des institutions indiennes : universités, centres, organes de coordination" },
    { id: "technique", nom: "Formation technique et sciences humaines (IIT), fuite des cerveaux et croissance sans débouchés" },
    { id: "pedagogie", nom: "Former des administrateurs et des gestionnaires : principes ou cas, emprunt de modèles, argument d'indice" },
    { id: "interdisciplinarite", nom: "Pluridisciplinarité et interdisciplinarité intégrative, recherche par problèmes, coûts et obstacles" },
    { id: "autonomie", nom: "Financement, souveraineté des données et autonomie des instituts face au pouvoir" },
    { id: "expertise", nom: "Expertise et recherche, engagement, querelles de paradigmes et valeurs" },
    { id: "recherche-action", nom: "Recherche-action, mouvements de base, antyodaya et appropriation critique d'une doctrine" },
    { id: "nom-anthropologie", nom: "Les noms et les champs de l'anthropologie, évolutionnisme, présent ethnographique" },
    { id: "colonisation", nom: "Anthropologie et colonisation : orientation par le contexte politique, genèse et validité, anthropologie chez soi" },
    { id: "crise", nom: "Crise de l'anthropologie : massification, savoir et savoir-faire, définition par l'objet ou la méthode" },
    { id: "transmission", nom: "Transmettre l'anthropologie : terrain, maîtres et écoles, modes, théoricisme" },
    { id: "tradition-islamique", nom: "Institutions du savoir en terre d'islam, al-Bīrūnī et islamisation du savoir" },
  ],
  sections: [
    {
      id: "cadre",
      titre: "Étudier une science par ses institutions",
      blocs: [
        {
          b: "p",
          t: "Une théorie ne tombe pas du ciel. Elle est écrite par quelqu'un qui a été formé quelque part, payé par quelqu'un, lu par un cercle de pairs, publié dans une revue qui a une ligne. Ce chapitre prend cette banalité au sérieux, en étudiant deux cas décrits dans le même numéro de la *Revue internationale des sciences sociales* de l'Unesco (n° 102, 1984, consacré à l'épistémologie des sciences sociales) : la naissance, en Inde, de dizaines d'instituts de recherche sur le développement, et l'enseignement de l'anthropologie dans cinq pays d'Europe occidentale. Le but n'est pas de faire l'histoire de ces instituts pour elle-même, mais de voir ce qu'un fait institutionnel apprend sur la connaissance : quels objets une société se donne à étudier, quelles disciplines elle juge dignes de crédit, ce que devient un savoir quand il change de pays, de financeur ou de public.",
        },
        {
          b: "histoire",
          titre: "Les deux articles et leur contexte",
          t: [
            "T. V. Sathyamurthy, de l'Institut Christian Michelsen (Bergen), signe « La recherche sur le développement et les sciences sociales en Inde » : un panorama d'une cinquantaine d'instituts créés pour la plupart après 1960, avec leurs fondateurs, leurs financeurs et leurs querelles. Il écrit en observateur engagé : il juge, argumente, et le dit.",
            "Jacques Lombard (Lille) rédige une synthèse sur « L'enseignement de l'anthropologie » à partir de cinq rapports nationaux présentés au colloque A-208 du XIe Congrès international des sciences anthropologiques et ethnologiques (Québec, août 1983) : Belgique (Albert Doutreloux, Louvain), France (Lombard), Pays-Bas (A. Koster, Amsterdam), Royaume-Uni (J. S. Eades, Kent) et République fédérale d'Allemagne (Fritz Valjavec, Tübingen). Le IIe Congrès mondial d'anthropologie (Copenhague, 1938) avait déjà souligné l'intérêt d'étudier les conditions de cet enseignement ; plus de quarante ans après, constate Lombard, le vœu était resté lettre morte.",
            "L'éditorial du numéro les range tous deux sous une même idée : les sciences sociales ne sont pas seulement des théories, ce sont des institutions (universités, revues, enseignements) dont l'histoire et la sociologie éclairent le statut. Les autres articles du numéro sont traités dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (Gellner), « Individualisme et holisme, explication et compréhension, valeurs » (Nowak, Quito), « Savoir et pouvoir : marchandisation, idéologie, discours » (Ake, Burke, Braillard, Santos) et « Épistémologie de la géographie et du concept d'espace » (Benko, sur la science régionale).",
          ],
        },
        { b: "h", t: "Trois choses qu'un fait institutionnel peut apprendre" },
        {
          b: "p",
          t: "Un fait institutionnel (un institut fondé, une chaire supprimée, un financement refusé) n'a pas la même portée selon la question qu'on lui pose. Trois niveaux se distinguent, du plus solide au plus fragile.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les conditions d'existence", t: "Pourquoi tel savoir existe-t-il ici et pas là ? L'économie du développement occupe l'Inde des années 1950 parce que l'État planifie et qu'il a besoin de chiffres ; l'ethnologie des sociétés lointaines fleurit là où il y a des colonies. C'est le niveau le plus sûr : une cause institutionnelle se vérifie par les archives, les budgets, les dates." },
            { titre: "L'orientation", t: "Quels problèmes, quels concepts, quelles méthodes un savoir privilégie-t-il, et qu'oublie-t-il ? Un institut financé pour conseiller un ministère n'étudie pas les mêmes choses qu'un centre financé par une fondation. L'orientation est plausible mais se démontre cas par cas : l'institution rend certaines questions faciles et d'autres coûteuses, elle ne les dicte pas." },
            { titre: "La validité", t: "Les résultats sont-ils vrais ? Les faits institutionnels ne le disent presque jamais. Un savoir issu d'un contexte colonial peut être exact ; un savoir issu d'un contexte irréprochable peut être faux. Confondre ce niveau avec les deux précédents est le sophisme génétique, étudié dans « Savoir et pouvoir : marchandisation, idéologie, discours »." },
          ],
        },
        {
          b: "def",
          titre: "histoire externe et histoire interne d'une discipline",
          t: "L'histoire **interne** retrace les idées, les arguments, les preuves ; l'histoire **externe** retrace les institutions, les financements, les carrières, les contextes politiques. La distinction, exposée dans « Progrès, vérisimilitude et démonstration dialectique », est le fil de ce chapitre : on y fait de l'histoire externe, pour se demander ce que celle-ci permet de dire sur la connaissance. L'institutionnalisation d'une discipline particulière (la sociologie française de Durkheim) est étudiée dans « Savoir et pouvoir : marchandisation, idéologie, discours » ; on y passe ici à deux autres terrains.",
        },
        {
          b: "p",
          t: "Sathyamurthy annonce lui-même sa méthode : replacer la floraison des instituts dans l'évolution des idées sur la recherche en sciences sociales et sur ses priorités, au sein de l'histoire intellectuelle de l'Inde indépendante. Il combine donc une histoire des idées (que pense-t-on du développement, de la science, de l'Occident ?) et une histoire institutionnelle (qui fonde quoi, avec quel argent ?). L'une sans l'autre ne suffit pas : des idées sans institutions restent des vœux ; des institutions sans idées s'enlisent.",
        },
        {
          b: "piege",
          titre: "Un bilan institutionnel n'est pas une mesure",
          t: "Dire qu'un pays a créé des dizaines d'instituts, financé des centaines de chercheurs, publié des milliers de pages, c'est décrire des moyens. Cela ne dit pas si les questions qu'on se posait ont été résolues. Sathyamurthy conclut que les spécialistes de sciences sociales ont obtenu en Inde des résultats importants, mais son évaluation d'ensemble repose sur la description qu'il vient de faire, et non sur une mesure : il faut distinguer le **bilan descriptif** (ce qui existe) de l'**évaluation mesurée** (ce qui a été atteint, par rapport à quel objectif, avec quel critère).",
        },
        { b: "h", t: "Une grille de questions" },
        {
          b: "p",
          t: "Les deux articles se laissent lire avec une même grille, que tu peux appliquer à n'importe quelle institution de savoir (y compris celles de la tradition islamique, voir la dernière section).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Qui finance ?", t: "L'État, une fondation, un pays étranger, les étudiants, une dotation propre ? Le financeur n'achète pas les conclusions, mais il rend certains sujets possibles et certaines données accessibles (section « Chercher et conseiller : financement, autonomie et valeurs »)." },
            { titre: "Qui forme ?", t: "Dans quel pays, dans quelles théories, avec quels manuels ? La formation transmet des cadres de pensée en même temps que des techniques (sections sur l'héritage colonial et sur l'enseignement de l'anthropologie)." },
            { titre: "Qui évalue ?", t: "Des pairs, des fonctionnaires, des clients ? Un chercheur sans communauté de pairs locale n'est jugé que par ceux d'ailleurs ou par ceux qui l'emploient (section « L'Inde indépendante : héritage colonial, économie reine et formation technique (1947-1960) », sous-section sur la communauté scientifique locale)." },
            { titre: "Qui emploie, qui lit ?", t: "Les débouchés commandent les vocations : on s'inscrit là où il y a du travail, la discipline décline quand il n'y en a plus (section sur la crise de l'anthropologie)." },
            { titre: "Que compte-t-on ?", t: "Ce qui se mesure s'étudie d'abord ; la discipline qui chiffre gagne en prestige (section sur l'économie « reine »)." },
            { titre: "Où est la frontière ?", t: "Une discipline se définit par son objet, sa méthode ou son institut : chaque choix a des conséquences sur ce qu'elle peut devenir (sections sur l'interdisciplinarité et sur l'identité de l'anthropologie)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Un fait institutionnel renseigne sur les conditions d'existence d'un savoir et sur son orientation ; il ne renseigne presque jamais sur sa validité.",
            "L'histoire d'une science est une histoire des idées et une histoire des institutions : les deux se complètent.",
            "Un bilan institutionnel décrit des moyens ; il ne mesure pas des résultats.",
            "Six questions suffisent pour interroger une institution : qui finance, qui forme, qui évalue, qui emploie, que compte-t-on, où est la frontière.",
          ],
        },
      ],
    },
    {
      id: "inde-heritage",
      titre: "L'Inde indépendante : héritage colonial, économie reine et formation technique (1947-1960)",
      blocs: [
        { b: "h", t: "Un avantage de départ qui ne suffit pas" },
        {
          b: "p",
          t: "À l'indépendance (1947), aucun autre pays en développement (peut-être sauf Sri Lanka) ne disposait d'une telle réserve de personnel qualifié en sciences sociales. On s'attendrait à un essor immédiat. Or, note Sathyamurthy, le développement des instituts est « incroyablement lent et partiel » pendant une quinzaine d'années ; l'essor ne vient qu'après 1960, et surtout après 1970. Le fait est instructif : **l'existence de moyens ne suffit pas à produire une science sociale créative**. Les raisons que l'auteur avance sont idéologiques et institutionnelles : elles tiennent à ce que les chercheurs pensent de leur tâche et au cadre où ils travaillent, non à un manque de talents.",
        },
        { b: "h", t: "Un climat favorable à une recherche endogène" },
        {
          b: "p",
          t: "Le contexte psychologique semble pourtant propice. Le mouvement nationaliste a mis en avant le **swadeshi** (« de notre pays »), né de la protestation contre la partition du Bengale en 1905 : boycott des produits étrangers, promotion de la production nationale, puis, sous Gandhi, autosuffisance et non-coopération. Il a aussi mis l'homme de la rue, le paysan, au centre de la réflexion sur le développement.",
        },
        {
          b: "def",
          titre: "recherche endogène",
          t: "Recherche qui part des problèmes, des traditions intellectuelles et des ressources propres d'une société, au lieu de transplanter telle quelle une problématique née ailleurs. Elle s'oppose à l'**imitation mécanique** de pays dits développés. Le mot est ambigu : il peut désigner l'origine d'une idée (« née chez nous ») ou la méthode de sa mise à l'épreuve (« testée sur notre réalité ») ; seule la seconde est une exigence scientifique, la première est une revendication d'autonomie.",
        },
        { b: "h", t: "La dualité des intellectuels et l'argument de la dépendance" },
        {
          b: "p",
          t: "Le climat nationaliste se heurte à un fait de formation. Les intellectuels indiens ont été formés dans des institutions occidentales, imprégnés d'idées, de valeurs, de théories, de modèles et de techniques occidentaux. Beaucoup adhèrent au nationalisme gandhien, qui refusait le système de valeurs colonial ; mais en pratique ils orientent le développement vers un modèle analogue à celui des pays industrialisés, capitalistes ou socialistes. Sathyamurthy y voit une **dissociation entre préférences psychologiques et formation intellectuelle** : on adhère à une cause avec ses convictions et on la sert avec les concepts qu'on a appris.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les outils conceptuels (théories, modèles, techniques) viennent de l'étranger.",
            "Les présupposés de ces outils les accompagnent.",
            "Si les outils viennent de l'étranger et que leurs présupposés les accompagnent, les choix de développement reproduisent le modèle étranger.",
            "Donc même les opposants au colonialisme reproduisent, dans leurs choix, des conceptions du monde héritées de la colonisation.",
          ],
        },
        {
          b: "argument",
          premisses: ["p ∧ q", "(p ∧ q) → r"],
          conclusion: "r",
          legende: "p : les outils conceptuels viennent de l'étranger ; q : leurs présupposés les accompagnent ; r : les choix de développement reproduisent le modèle étranger. La forme est un modus ponens trivial : toute la discussion porte sur la vérité de la deuxième prémisse.",
        },
        {
          b: "p",
          t: "L'argument est donc valide, et sa force dépend de la deuxième prémisse, qui est empirique : un outil conceptuel transporte-t-il vraiment ses présupposés ? C'est une version de la thèse de la charge théorique de l'observation (voir « Faillibilisme et histoire des réfutations ») appliquée aux outils d'un pays à l'autre. Elle est plausible pour des notions riches (la « modernisation », le « sous-développement » comme retard sur un modèle), moins pour des techniques (une enquête par sondage, un calcul de revenu national), dont l'usage peut se détacher de l'idéologie d'origine. Le statisticien Prasanta Chandra Mahalanobis a ainsi mis au point, à partir des années 1930, de grandes enquêtes par sondage adaptées à l'agriculture indienne : un outil emprunté, transformé, testé sur le terrain.",
        },
        {
          b: "p",
          t: "L'objection de l'emprunt va plus loin : des institutions calquées sur des modèles étrangers, soutenues par l'aide extérieure et surveillées par leurs homologues étrangers, ne pourront jamais, aussi bien adaptées soient-elles, approcher la réalité indienne ; il faudrait une science entièrement indigène. Elle suppose que la réalité indienne soit **irréductiblement spécifique** et que seul un cadre né en son sein puisse la saisir. La réponse naturelle (qui n'est pas dans l'article) consiste à tester l'adéquation d'un cadre importé plutôt que de la décréter impossible : un modèle étranger peut échouer, mais il peut aussi réussir, et l'on ne le sait qu'en l'essayant. À l'inverse, exiger que tout cadre soit d'abord endogène fait de l'origine un critère de vérité, ce que la critique génétique interdit dans les deux sens.",
        },
        {
          b: "rem",
          t: "L'économie politique de cette dépendance (comment les fondations, les bourses et les manuels des pays riches pèsent sur les sciences sociales du Sud) est analysée par Ake dans « Savoir et pouvoir : marchandisation, idéologie, discours », avec la théorie de la dépendance. Ici, le point est plus étroit : une génération de chercheurs formés au loin, qui n'a pas d'autre langue conceptuelle que celle de ses maîtres.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rejet", t: "Refuser la structure de valeurs coloniale : revenir à des formulations inspirées de la tradition autochtone, élaborer une pensée du développement à partir de Gandhi." },
            { titre: "Assimilation", t: "Adopter les cadres occidentaux comme les plus performants, au prix éventuel d'un modèle de développement importé. L'article note que les deux tendances coexistent depuis le mouvement nationaliste jusqu'à l'après-indépendance, parfois chez la même personne." },
          ],
        },
        {
          b: "p",
          t: "Dans les années 1960, une nouvelle génération remet en question ces conceptions héritées et propose **trois réponses indigènes** : un retour à des formulations inspirées de la tradition autochtone (le traditionalisme), des formes de marxisme adaptées au sous-développement et à la dépendance, et une reformulation de l'idéologie gandhienne. Chacune pose la même question de méthode : comment éprouver un cadre qui se réclame de son origine ? (voir la section « Chercher autrement : recherche-action, endogène, gandhisme »).",
        },
        { b: "h", t: "Une communauté scientifique locale ?" },
        {
          b: "def",
          titre: "groupe de référence",
          t: "Le **groupe de référence** d'un chercheur est l'ensemble des pairs dont il adopte les critères de qualité et dont il attend la reconnaissance. Il peut coïncider avec la **communauté scientifique** (le groupe de spécialistes qui partagent normes, méthodes et problèmes, au sens de Kuhn et de Merton, voir « Paradigmes, incommensurabilité et choix des théories » et « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »), mais pas nécessairement : on peut vivre à Delhi et se juger à Chicago.",
        },
        {
          b: "p",
          t: "Sathyamurthy décrit, hors de l'économie, des sciences sociales jugées « antédiluviennes » ou sous-développées, peu prestigieuses. Les spécialistes revenus de l'étranger n'ont pas de filiation intellectuelle ni de sentiment d'appartenir à une communauté scientifique locale. Deux groupes se font face : ceux qui ont été formés en Inde, jugés insuffisamment formés selon les normes internationales, et ceux qui ont été formés à l'étranger et ne reconnaissent comme pairs que des écoles étrangères. Dans les deux cas, la **critique mutuelle**, que Merton nomme le « scepticisme organisé » et qui est l'un des moteurs de la science, manque de lieu : celui qui est évalué n'est pas lu par celui qui le juge, ou n'est pas jugé par celui qui le lit.",
        },
        {
          b: "p",
          t: "Il y a une autre lecture, plus favorable, que l'article esquisse : la première génération d'économistes, formés en Inde et en Grande-Bretagne, présente une **homogénéité idéologique** et se trouve en accord avec la politique du gouvernement Nehru (économie mixte, « modèle socialiste de société », non-alignement, solidarité avec les pays pauvres). Les générations suivantes sont plus hétéroclites, par leurs disciplines comme par leur formation politique et idéologique. Une communauté partageant les mêmes valeurs critique peu ; une communauté divisée critique davantage, mais risque de transformer ses désaccords en querelles de camps (voir « Chercher et conseiller : financement, autonomie et valeurs »).",
        },
        {
          b: "def",
          titre: "économie mixte et non-alignement",
          t: "L'**économie mixte** est un régime où coexistent un secteur public et un secteur privé. Le **non-alignement** est la politique d'États qui refusent de s'aligner sur l'un des deux blocs de la guerre froide : le mouvement s'organise après la conférence de Bandung (1955) et le sommet de Belgrade (1961). Ces choix de la politique de Nehru donnent la toile de fond idéologique de la première génération de chercheurs.",
        },
        { b: "h", t: "La première phase : l'économie, reine des sciences sociales" },
        {
          b: "p",
          t: "Entre 1947 et 1960, la recherche en sciences sociales est surtout universitaire, et c'est l'économie qui domine : départements d'économie et d'histoire de Bombay, de Calcutta et de Madras, dont l'École d'économie de Bombay (C. N. Vakil) et le département d'économie de Madras (John Mathai, P. J. Thomas). Il s'agit d'une économie plutôt traditionnelle (finances publiques, impôts, budget, revenu national) que du développement. Avant même l'indépendance, des études empiriques sur l'agriculture (Jathar et Beri) et sur l'industrialisation avaient nourri en partie le **Plan de Bombay** (1944), programme de développement rédigé par des industriels et des technocrates. La sociologie, l'ethnologie et la science politique sont faibles, avec des exceptions locales (ethnologie à Calcutta et à Lucknow, sociologie à Bombay et à Pune) ; l'interdisciplinarité est absente. Les économistes de l'agriculture sont souvent étrangers ou issus de l'histoire économique (Daniel Thorner, Irfan Habib), signe qu'une interdisciplinarité de fait comblait les lacunes institutionnelles.",
        },
        {
          b: "p",
          t: "Pour les dirigeants (Nehru, Rajagopalachari, Krishnamachari, Krishna Menon, dit l'article ; Asoka Mehta, Minoo Masani, Kunzru comptent parmi les voix discordantes), l'économie est la « reine des sciences sociales » : elle sert la planification, la statistique, l'économétrie, l'industrialisation. Sathyamurthy y reproche une **importance démesurée** donnée à l'économie, au détriment de l'interdisciplinarité et de l'équilibre du développement (ville et campagne, agriculture et industrie).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les décideurs privilégient la discipline qu'ils jugent la plus scientifique et la plus utile.",
            "Ils négligent les autres disciplines.",
            "Donc le développement est conçu comme essentiellement économique.",
          ],
        },
        {
          b: "def",
          titre: "économisme et hiérarchie des disciplines",
          t: "L'**économisme** est la tendance à réduire le social à l'économique, ou à n'accorder de dignité de connaissance qu'à ce qui s'exprime en termes économiques. Il s'accompagne d'une **hiérarchie des disciplines**, où les unes sont honorées et financées, les autres tolérées. Auguste Comte avait classé les sciences en une hiérarchie qui couronnait la sociologie ; ici, par une ironie de l'histoire, c'est l'économie qui prend la couronne. Une hiérarchie de ce genre ne se fonde pas seulement sur la valeur cognitive des disciplines : elle reflète leur utilité pour le pouvoir, leur aptitude à chiffrer, le prestige du mot « science » attaché aux mathématiques (sur le prestige social de l'étiquette « scientifique », voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »).",
        },
        {
          b: "p",
          t: "L'État finance alors de nouvelles écoles supérieures, qui deviennent des modèles : l'École d'économie de Delhi (V. K. R. V. Rao, K. N. Raj), l'Institut de la croissance économique, l'Institut statistique indien (créé en 1931 à Calcutta, installé aussi à Delhi, autour de Mahalanobis et de C. R. Rao) et le Conseil national de la recherche économique appliquée (P. S. Lokanathan). Mahalanobis (1893-1972) est à la fois un statisticien de rang mondial et l'architecte, avec son équipe, du modèle d'industrialisation lourde qui inspire le deuxième plan quinquennal (1956-1961) : le savoir y devient directement un instrument de gouvernement.",
        },
        {
          b: "p",
          t: "Les chercheurs formés dans ces institutions créent des départements d'économie dans de nouvelles universités (Jadavpur, Pune, Baroda, Saugor…) et y enseignent la rigueur quantitative et l'organisation méticuleuse des expériences. Cette « usine » d'économistes et de statisticiens alimente la planification, l'enseignement, mais aussi l'ONU et les pays avancés : c'est la **fuite des cerveaux**, l'émigration de diplômés formés aux frais du pays d'origine. La recherche universitaire se concentre sur les aspects économiques du développement ; la sociologie naît au début des années 1960 ; seule l'histoire économique et sociale a accumulé un corpus à jour. Le déséquilibre entre disciplines est donc un fait institutionnel avant d'être un choix de méthode.",
        },
        { b: "h", t: "Former des techniciens, enseigner les humanités : les IIT" },
        {
          b: "p",
          t: "Dès la seconde moitié des années 1950, les universités indiennes rencontrent des difficultés : dépendance à l'égard des gouvernements des États, afflux d'étudiants et baisse de qualité, question non résolue de la langue d'enseignement (la langue de chaque État). La demande de formation technique est contournée par la création des **Indian Institutes of Technology** (le premier, à Kharagpur, en 1951 ; puis Bombay-Powai, Madras, Kanpur, Delhi), sur des modèles américain, ouest-allemand et soviétique, avec un recrutement par concours national. Leur particularité est d'accorder une place aux sciences humaines et aux aspects socio-économiques de la modernisation : départements de haut niveau, recherches sur les répercussions sociales du développement technique.",
        },
        {
          b: "p",
          t: "L'idée sous-jacente est qu'une formation technique est plus fructueuse quand elle intègre les humanités : l'ingénieur qui n'a jamais réfléchi à ce que sa technique fait à la société est mal armé pour la concevoir. C'est aussi la thèse de la formation philosophique des scientifiques, étudiée dans « Crise scientifique, formation philosophique et enseignement des sciences ». L'article la présente comme un trait remarquable de la formule indienne, sans prétendre la démontrer : on doit la lire comme une hypothèse institutionnelle dont les effets restent à mesurer.",
        },
        {
          b: "p",
          t: "Les inconvénients sont relevés avec la même netteté : lutte des départements pour les crédits, appareil bureaucratique lourdement hiérarchisé, rancœurs et frustration. Surtout, la qualité et le nombre des diplômés dépassent la capacité du gouvernement et des entreprises à les employer, et les meilleurs émigrent vers l'Europe occidentale et l'Amérique du Nord. Sathyamurthy résume : une réussite qualitative, mais une perte financière et une perte de cadres qualifiés.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'État a formé, à grands frais, des diplômés de haut niveau.",
            "L'économie nationale ne peut les absorber.",
            "Donc ils émigrent, et la réussite pédagogique se solde par un coût net pour le pays.",
          ],
        },
        {
          b: "p",
          t: "La conclusion est plausible, non démonstrative : elle suppose que l'émigration soit définitive et que le pays n'en retire rien (transferts d'argent, réseaux, retours), ce qu'on a depuis discuté. En revanche, la question que l'auteur pose en note est de pure épistémologie de la politique scientifique : l'expansion a-t-elle été trop rapide pour l'infrastructure ? est-elle excessive par rapport au rythme du développement technique ? Un système peut croître plus vite que ses débouchés, d'où gaspillage de compétences, hiérarchie, bureaucratie et risque de sclérose prématurée. Constat de 1960 : on ne peut plus compter sur les seules universités pour promouvoir de façon fiable la recherche et l'enseignement supérieur en sciences sociales et en développement. Les centres spécialisés sont la réponse, dont traite la section suivante.",
        },
        {
          b: "retenir",
          t: [
            "Avoir des moyens ne suffit pas à produire une science créative : les obstacles sont idéologiques et institutionnels.",
            "L'argument de la dépendance intellectuelle est valide ; toute sa force repose sur une prémisse empirique (les outils portent leurs présupposés), plausible pour les notions riches, moins pour les techniques.",
            "L'origine d'un cadre (endogène ou importé) n'est pas un critère de vérité : on teste l'adéquation, on ne la décrète pas.",
            "Sans communauté de pairs locale, la critique manque de lieu : le groupe de référence peut être à l'étranger.",
            "Une hiérarchie des disciplines (l'économie « reine ») reflète l'utilité pour le pouvoir et le prestige du chiffre autant que la valeur cognitive.",
            "Former beaucoup d'experts sans débouchés se solde par la fuite des cerveaux : un bilan pédagogique brillant peut cacher un bilan national négatif.",
          ],
        },
      ],
    },
    {
      id: "centres",
      titre: "Des universités aux centres : le développement global et la carte des institutions (1960-1983)",
      blocs: [
        { b: "h", t: "Du développement économique au développement global" },
        {
          b: "p",
          t: "La conception du développement change dans les années 1960, et avec elle ce qu'on juge digne d'être étudié. Sathyamurthy distingue deux étapes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Première conception : croissance planifiée", t: "Le développement est une affaire économique : industrialisation rapide, production planifiée par l'État selon le modèle capitaliste moderne. Les sciences utiles sont l'économie, la statistique, la planification." },
            { titre: "Seconde conception : changement global", t: "Le développement économique n'est qu'un aspect du développement, indissolublement lié au social, au politique et au culturel. Comme le secteur rural dominera longtemps l'économie indienne, on étudie la production agricole, la réforme agraire, la sociologie et la politique rurales, l'agro-industrie." },
          ],
        },
        {
          b: "p",
          t: "L'idée que le développement est un phénomène global est un acquis commun de plusieurs textes du numéro (Braillard, Ake : voir « Savoir et pouvoir : marchandisation, idéologie, discours »). Philosophiquement, elle change la définition de l'objet, donc le découpage des disciplines : si le développement n'est plus un objet économique, aucune discipline seule n'en a la charge. La conséquence institutionnelle est immédiate. À la fin des années 1950, on réclame une étude réellement interdisciplinaire ; l'expansion du secteur public et la création de centres par les États fournissent le cadre. Mais, pendant la deuxième phase (1960-1970), qui voit le troisième plan quinquennal exiger de l'information dans des domaines plus vastes que l'économie étroite, les spécialistes de sciences sociales restent **réticents à intégrer l'économie** dans une science sociale vraiment interdisciplinaire : ce sont d'abord des chercheurs étrangers à l'économie qui défendent l'interdisciplinarité. Les disciplines défendent leur terrain (voir « Épistémologie du droit et interdisciplinarité », où Braillard parle, à propos des relations internationales, d'un discours incantatoire sur l'interdisciplinarité).",
        },
        { b: "h", t: "Qui fait de la recherche, et de quel genre ?" },
        {
          b: "p",
          t: "La prolifération des instituts (une cinquantaine) met en scène plusieurs acteurs : universités, gouvernement central, gouvernements des États, organes semi-autonomes comme l'**ICSSR** (Indian Council of Social Science Research) et l'**UGC** (University Grants Commission). Les formes de recherche sont tout aussi diverses : interdisciplinaire, pluridisciplinaire, disciplinaire, orientée vers la politique générale, de compilation de données, de commande, spéculative ou prospective. Sathyamurthy déplore que les chercheurs soient peu informés des travaux des autres, d'où des doubles emplois : une communauté scientifique morcelée gaspille ses efforts, faute de circulation de l'information.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Académies et instituts d'administration", t: "Formation des cadres de l'État : administration publique, formation des fonctionnaires (voir la section sur les administrateurs et gestionnaires)." },
            { titre: "Instituts de gestion", t: "Formation de gestionnaires aux méthodes modernes (enseignement par principes ou par cas, voir la même section)." },
            { titre: "Centres d'études du développement et de recherche en sciences sociales", t: "Les premiers centres (milieu des années 1960 au niveau national, début des années 1970 au niveau des États), d'abord économiques puis interdisciplinaires (on les nomme aussi *Centres for Development Studies* ou *Centres for Social Science Research*)." },
            { titre: "Centres de nouveaux « modèles de développement »", t: "Recherche-action, instituts gandhiens, mouvements de base : voir la section « Chercher autrement : recherche-action, endogène, gandhisme ». Les institutions très spécialisées (syndicalisme, productivité, pollution, antyodaya) restent hors de la typologie." },
          ],
        },
        { b: "h", t: "Un centre pionnier et trois types d'institutions" },
        {
          b: "p",
          t: "Le **Centre for the Study of Developing Societies** (CSDS, Delhi, 1963), dirigé par le politologue Rajni Kothari (1928-2015), est le premier centre d'étude intégrée du développement, financé alors par des fonds étrangers non encore suspects. Il mène des recherches sur la participation politique, la psychologie de la politique, la psychiatrie, la sociologie rurale, la psychologie culturelle, les attitudes politiques, les relations entre communautés, le développement urbain, la prise de décision démocratique et la construction nationale. Son approche est d'abord **behavioriste**, puis tempérée, et il collecte des données empiriques sur la politique des États et des districts.",
        },
        {
          b: "def",
          titre: "behaviorisme en science politique",
          t: "Dans la science politique américaine des années 1950-1960, le **behaviorisme** (ou comportementalisme) étudie les comportements observables (votes, attitudes, participation), avec des méthodes quantitatives, plutôt que les institutions formelles (constitutions, partis, administration) ou les doctrines. Il est lié à l'ambition de rendre la science politique aussi « scientifique » que les sciences de la nature ; c'est un usage du mot différent du behaviorisme de Skinner en psychologie, qu'on trouvera dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (ultra-empirisme) et dans « Individualisme et holisme, explication et compréhension, valeurs » (nature humaine réactive). Il est, avec le fonctionnalisme (expliquer les institutions par leur fonction pour le tout social) et le positivisme, l'une des écoles que critiquent certains chercheurs indiens : l'article note qu'une forte proportion d'étudiants indiens aux États-Unis avait une orientation de gauche, ou en revenait avec moins de sympathie pour le fonctionnalisme, le positivisme, le behaviorisme et le « jonglage statistique ».",
        },
        {
          b: "p",
          t: "L'article repère trois types d'institutions de recherche supérieure créées dans les années 1960 (en plus du CSDS et de quelques petits centres universitaires à Delhi, au Rajasthan, à Bombay) :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un institut d'État pour l'action", t: "Le National Institute of Community Development (NICD, Hyderabad, fondé en 1958), créé par le gouvernement central, qui donne une égale importance à l'administration publique, au développement communautaire, à l'économie et à la sociologie, et produit des travaux utiles aux ministères (alimentation et agriculture, développement rural, santé et planification familiale, planification). Son cas pose la question de la propriété des données (section « Chercher et conseiller : financement, autonomie et valeurs »)." },
            { titre: "Une université nationale d'excellence", t: "La Jawaharlal Nehru University (New Delhi), voulue par Nehru, pour la recherche « pure » mais en rapport avec les problèmes de la société indienne : centres d'études politiques, économiques, historiques, sociales et zonales de l'École d'études internationales. Elle n'a pas de départements de premier cycle (sauf en langues étrangères), contrairement à Bénarès, Aligarh, Santiniketan, Jamia Millia ; les autorités lui reprochent de ne pas avoir répondu aux espoirs de ses fondateurs ; elle est aussi un foyer de politique étudiante." },
            { titre: "Un institut d'études avancées", t: "L'Indian Institute of Advanced Study (IIAS), commencé en 1965 un an après la mort de Nehru dans l'ancien palais du vice-roi à Shimla : un noyau de chercheurs permanents en histoire et en sciences sociales, qui attire des universitaires. Richement doté, il met l'accent sur les humanités plus que sur l'économie (archéologie, linguistique, philosophie). Voir la section « Chercher et conseiller : financement, autonomie et valeurs »." },
          ],
        },
        {
          b: "def",
          titre: "recherche pure et recherche appliquée",
          t: "La **recherche pure** (ou fondamentale) vise la connaissance pour elle-même, sans application immédiate ; la **recherche appliquée** vise un problème pratique défini par un demandeur. Les institutions décrites ici montrent que la frontière est mouvante : la JNU se veut « pure » mais liée à la société indienne ; le NICD est utile aux ministères mais produit aussi des données de base. Sathyamurthy distingue par ailleurs les sciences sociales comme recherche fondamentale et comme **instrument de politique** (*policy science*), tournant qui domine la phase postérieure à 1970 : plus de croissance et de diversification que d'innovation conceptuelle (voir « Savoir et pouvoir : marchandisation, idéologie, discours » sur la demande de savoir).",
        },
        { b: "h", t: "L'État organisateur : l'ICSSR et les États fédérés" },
        {
          b: "p",
          t: "L'ICSSR, créé à la fin des années 1960 (son premier animateur est J. P. Naik), est l'organe central de la politique scientifique : il évalue les projets, finance et contrôle les centres, et recense les travaux discipline par discipline (rapports de conjoncture, bibliographies, séminaires). Ce modèle, la recherche subventionnée sur projets avec bilan périodique de l'état de chaque discipline, institutionnalise une fonction que les communautés savantes remplissent ailleurs elles-mêmes : l'évaluation par les pairs. La critique la plus souvent relevée est la lourdeur bureaucratique.",
        },
        {
          b: "p",
          t: "Au niveau des États, le **A. N. Sinha Institute of Social Studies** (Patna, 1964), d'abord économique, puis tourné vers la sociologie politique et les populations tribales du Bihar, est le premier centre créé sur l'initiative d'un gouvernement d'État (il porte le nom d'Anugraha Narayan Sinha, homme politique du Bihar) ; le Gobind Ballabh Pant Social Science Institute (Allahabad, 1980) le suit dix-sept ans plus tard. L'idée qui les porte, à la fin des années 1960, est double : (1) la recherche sur le développement doit se faire dans des centres répartis entre capitales d'États et autres villes, et pas seulement dans la capitale fédérale ; (2) étendre ces recherches au-delà de l'économie prépare un système vraiment interdisciplinaire. Une troisième idée s'y ajoute, politique : un réseau de centres répartis dans des régions diverses pourrait avoir une influence **unificatrice** dans un pays divisé par la langue, la culture et le développement inégal, et la multiplication de centres poursuivant les mêmes buts était lue par les universitaires expérimentés comme un signe de volonté d'unité nationale face au régionalisme. L'article note que cette idée n'a jamais acquis assez de force, mais que l'impulsion a été puissante, avec un financement à parité de l'ICSSR et de l'État.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le pays est divisé par la langue, la culture et le développement inégal.",
            "Des centres régionaux travaillant sur les mêmes problèmes créent des habitudes et des références communes.",
            "Donc ils ont un effet unificateur.",
          ],
        },
        {
          b: "p",
          t: "C'est un exemple net de **choix d'organisation de la science qui répond à une préoccupation politique** : l'argument ne porte pas sur la vérité des résultats mais sur leur fonction sociale. Il relève de la sociologie de la connaissance, non de l'épistémologie au sens strict, mais éclaire un point d'épistémologie : une science nationale est aussi un projet de société.",
        },
        { b: "h", t: "Les centres modèles : Pune, Trivandrum, Bangalore, Madras" },
        {
          b: "p",
          t: "Les instituts pionniers sont le Gokhale Institute of Politics and Economics (Pune ; D. R. Gadgil, puis V. M. Dandekar) et le précurseur de l'Institut d'études sociales de Surat (I. P. Desai). Gadgil devient vice-président de la Commission de planification : les personnes circulent entre recherche et gouvernement, ce qui renforce l'influence des centres et leur dépendance. Trois centres, créés au début des années 1970, servent ensuite de modèles à de nombreux centres fondés à partir du milieu de la décennie : le **Centre for Development Studies** de Trivandrum (K. N. Raj), l'**Institute for Social and Economic Change** de Bangalore (V. K. R. V. Rao, ancien ministre) et le **Madras Institute of Development Studies** (Malcolm Adiseshiah, ancien sous-directeur à l'Unesco). Ils font de la recherche appliquée et fondamentale, d'abord économique, rendue interdisciplinaire par l'accueil de sociologues, d'anthropologues, de politologues et d'historiens de l'économie ; l'ISEC l'est dès l'origine et est le plus grand.",
        },
        {
          b: "p",
          t: "Ils pratiquent trois modes de **formation à la recherche** : un cursus complet (M. Phil. puis Ph. D.) à Trivandrum, des ateliers courts de méthode, de théorie et d'interdisciplinaire pour les enseignants d'université à Madras, l'accueil de chercheurs confirmés (dont des Scandinaves) sur des projets de leur choix à Bangalore. Leur méthode est de partir du **problème**, non de la discipline : étudier d'abord les problèmes nationaux (planification, mobilisation des ressources, énergie, industrialisation, développement rural, agriculture), puis les problèmes locaux (États, districts, villages) ; collecter et stocker les données brutes, faire des études à la demande des gouvernements, élaborer leurs propres programmes en reliant région et pays, en comparant les régions, en couvrant tous les aspects du problème et non un seul défini par une discipline. Le MIDS réunit sur le Tamil Nadu une banque de données par un bulletin mensuel ; le CDS et l'ISEC documentent le Kerala et le Karnataka. Le séminaire de l'ISEC sur les relations entre le centre et les États (août 1983) cherche à documenter une question qui produisait « plus de chaleur que de lumière » : un des rôles de la science sociale dans une controverse publique est de refroidir par les faits.",
        },
        { b: "h", t: "Le biais du mesurable" },
        {
          b: "p",
          t: "Pourquoi les premiers centres étaient-ils économiques ? Sathyamurthy répond qu'ils privilégiaient les **facteurs mesurables**, donc les études économiques chiffrées menées par des disciplines voisines (histoire économique, démographie, planification, statistique économique). La situation change quand on comprend que l'économie doit s'appuyer sur une connaissance sociologique, puis politique, de la société complexe qu'elle étudie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui se mesure s'étudie d'abord.",
            "L'explication économique d'un phénomène de développement dépend de facteurs sociaux et politiques qu'on ne chiffre pas.",
            "Donc la recherche économique doit s'appuyer sur la sociologie, puis sur la science politique.",
          ],
        },
        {
          b: "p",
          t: "Le **biais du mesurable** est une illusion d'optique de la science : on cherche sous le lampadaire parce que c'est là qu'on voit, non parce que la clé y est. Il faut en distinguer deux idées vraies : le mesurable est plus facile à contrôler, ce qui est une vertu méthodologique ; mais la facilité de contrôle ne fait pas la pertinence de l'objet. Le biais est durable, et la question du critère de l'objet scientifique (le mesurable ?) revient dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        {
          b: "retenir",
          t: [
            "Changer la définition du développement (d'économique à global) change le découpage des disciplines et les institutions.",
            "La recherche par projets, évaluée par un organe central (ICSSR), remplace une évaluation par les pairs que la communauté ne sait pas encore faire.",
            "Un centre peut être pensé aussi comme un acte d'unité politique : l'organisation d'une science répond à des préoccupations extra-scientifiques.",
            "Les centres modèles partent du problème, non de la discipline, et collectent des données avant de commenter.",
            "Le biais du mesurable explique l'avance de l'économie ; l'explication économique se heurte pourtant à des facteurs qui ne se chiffrent pas.",
          ],
        },
      ],
    },
    {
      id: "former-cadres",
      titre: "Former des administrateurs, des gestionnaires et des agronomes",
      blocs: [
        {
          b: "p",
          t: "Une partie des institutions décrites par Sathyamurthy ne produit pas du savoir sur la société mais des personnes capables d'agir sur elle : administrateurs, gestionnaires, agronomes. Elles montrent ce qu'une société attend d'un savoir quand elle l'enseigne, et à quelles conditions un modèle de formation se transplante.",
        },
        { b: "h", t: "Rompre avec le modèle colonial : l'administration publique" },
        {
          b: "p",
          t: "À l'indépendance, il n'y a presque pas d'académies d'administration. On crée l'**Indian Institute of Public Administration** (IIPA, Delhi), autonome et financé par l'État central, qui reconnaît l'administration publique comme **discipline universitaire** liée au développement et publie l'*Indian Journal of Public Administration*. Cette reconnaissance suit un schéma familier à l'histoire de l'institutionnalisation d'une discipline : un institut, une revue, un cursus, un public.",
        },
        {
          b: "p",
          t: "Plus profondément, la formation des recrues de l'Indian Administrative Service (IAS) est remise en cause sous Gobind Ballabh Pant (alors ministre de l'Intérieur), puis sous Lal Bahadur Shastri : elle ne se distinguait pas de celle de l'Indian Civil Service colonial. On crée à Mussoorie la National Academy of Administration (devenue Lal Bahadur Shastri National Academy) pour la formation initiale commune, tandis que la police (IPS) a un centre séparé à Hyderabad. D'après l'article (note 16), la formation donnée à Metcalfe House, jusqu'au milieu des années 1950, transformait les stagiaires en « petits sahibs ». L'enjeu est la différence entre **maintenir l'ordre** et **développer** : un savoir de gestion de l'ordre établi et un savoir de transformation n'enseignent pas les mêmes raisonnements, les mêmes statistiques, les mêmes réflexes. L'*Administrative Staff College of India* (ASCI, Hyderabad) forme des cadres de direction par des cours brefs et intensifs, avec experts et consultants, et son prestige est comparé à celui d'une école militaire ; des institutions d'États forment les cadres locaux, en théorie et en pratique, à partir de recueils de cas réunis par des spécialistes.",
        },
        { b: "h", t: "Enseigner par principes ou par cas ?" },
        {
          b: "p",
          t: "Les Indian Institutes of Management (IIM) mettent en lumière une question de pédagogie qui est aussi une question de théorie de la connaissance. L'IIM d'Ahmedabad est lié à la Harvard Business School, l'IIM de Calcutta à la Sloan School du MIT ; l'article oppose deux modèles pédagogiques de la gestion.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Enseignement par principes généraux", t: "Des théoriciens exposent des principes, que l'étudiant applique ensuite. Démarche **déductive** : du général au particulier. Risque : des principes sans prise sur le concret, ou calqués sur une réalité étrangère." },
            { titre: "Méthode des cas", t: "L'étudiant analyse des situations réelles et en dégage, par comparaison, des savoir-faire et des régularités. Démarche **inductive** et casuistique : du particulier au général. Risque : l'accumulation de cas sans théorie, et le choix de cas biaisé." },
          ],
        },
        {
          b: "p",
          t: "Le contraste recoupe une idée centrale de Kuhn : on apprend une science moins par des règles que par des **exemples** résolus (voir « Paradigmes, incommensurabilité et choix des théories »). Une pédagogie par les cas est donc plus proche de la manière dont les praticiens apprennent vraiment ; une pédagogie par principes est plus proche de la manière dont ils justifient ce qu'ils font. Aucune des deux n'est la science elle-même.",
        },
        {
          b: "piege",
          titre: "Une attribution douteuse",
          t: "L'article attribue la pédagogie des principes à Ahmedabad (« calqué sur Harvard ») et celle des cas à Calcutta (« modèle MIT »). Or la Harvard Business School est précisément le berceau de la méthode des cas ; on ne peut donc pas retenir telle quelle cette répartition. Ce qui compte pour l'épistémologie est la distinction des deux pédagogies, non leur attribution à tel institut.",
        },
        {
          b: "p",
          t: "L'IIM de Calcutta illustre un autre point : atteint par le radicalisme politique du Bengale-Occidental (soulèvement de Naxalbari, fin des années 1960), il voit son activité universitaire déterminée par les positions politiques des enseignants, pour le choix des thèmes comme pour celui des méthodes ; la méthode des cas est détournée de son usage initial. C'est un cas où les objets et les méthodes d'une science sont fixés par l'engagement, ce qui renvoie à la discussion de la neutralité et des valeurs dans « Individualisme et holisme, explication et compréhension, valeurs ». L'IIM de Bangalore (1973), dirigé par un ingénieur-économiste, N. S. Ramaswami, est critiqué pour sa personnalisation excessive et son dirigisme ; il travaille sur la sociologie du droit, le développement urbain et rural, la production agricole, la gestion financière. Les IIM, malgré leur goût pour les sciences appliquées, sont des établissements de caractère universitaire, ce qui les distingue des établissements de formation administrative comme l'ASCI : la **recherche universitaire** se distingue de la **formation professionnelle** par sa liberté de problème et de méthode.",
        },
        { b: "h", t: "De la répartition des moyens à la finalité : un argument d'indice" },
        {
          b: "p",
          t: "Sathyamurthy tire d'un fait de répartition une conclusion sur la nature de l'État indien : d'énormes ressources vont à la formation de gestionnaires, qui contrôlent une main-d'œuvre beaucoup plus nombreuse.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "D'énormes ressources vont à la formation de gestionnaires.",
            "Les gestionnaires contrôlent la main-d'œuvre, beaucoup plus nombreuse.",
            "Donc l'État indien, malgré son discours de « modèle socialiste de société », repose sur un système de classes.",
          ],
        },
        {
          b: "p",
          t: "C'est un **argument d'indice** : il infère une finalité (l'orientation de classe d'une institution) de la manière dont elle emploie ses moyens. Il est plausible, mais non démonstratif. Il suppose que la répartition révèle la finalité plutôt qu'une contrainte (on forme des gestionnaires parce qu'il en manque, non pour dominer), et ignore l'objection que ces cours rendent la gestion plus rationnelle, ce qui peut aussi profiter à ceux qui sont gérés. Pour trancher, il faudrait comparer avec d'autres hypothèses (les effets sur les salaires, la mobilité sociale, la productivité). Ce genre de raisonnement revient à la fin de l'article, pour l'évaluation d'ensemble (voir « Chercher autrement : recherche-action, endogène, gandhisme »).",
        },
        { b: "h", t: "Les universités agronomiques : origine sociale et objets de recherche" },
        {
          b: "p",
          t: "La recherche et l'enseignement agricoles reçoivent, après la période coloniale, une priorité nouvelle : on crée vingt-deux universités agronomiques. Deux influences s'y exercent : des expériences réussies, privées et publiques, et l'Indian Council of Agricultural Research, dirigé par M. S. Randhawa (haut fonctionnaire de l'ancien Indian Civil Service, favorable aux gros cultivateurs) puis par M. S. Swaminathan (généticien du riz, qui devient directeur de l'International Rice Research Institute).",
        },
        {
          b: "p",
          t: "Sathyamurthy observe que le recrutement des étudiants reflète la **structure de classe rurale** : ils viennent de familles de paysans aisés. Les effectifs y sont pourtant plus divers que ceux des IIT, qu'il décrit comme une « méritocratie urbaine » ; d'où une conscience plus vive des problèmes de la paysannerie pauvre, qui se lit dans les sujets de recherche (des sympathisants naxalites se trouvent même dans les universités agronomiques du Pendjab). Comme les IIT, ces universités abusent de la hiérarchie et de la bureaucratie (« féodalisme académique ») ; l'exode des diplômés vers l'étranger y est en revanche négligeable. Un rapport critique paru en 1983 dans l'*Economic and Political Weekly* (« Agricultural research : Decline of agro-economic research centres ») évalue de même la recherche en économie agricole, ce qui rappelle qu'un système bien doté peut décliner.",
        },
        {
          b: "p",
          t: "L'intérêt philosophique tient à une hypothèse de sociologie de la connaissance : **l'origine sociale des chercheurs oriente le choix de leurs objets**. L'exemple est fragile (on ne dispose que d'une impression de l'auteur) mais il donne une méthode : comparer deux institutions qui recrutent différemment et regarder si leurs thèmes divergent. La conclusion à ne pas en tirer est que l'origine détermine les résultats ; la sociologie de la connaissance classique (Mannheim) admet des intellectuels dont la position sociale ne détermine pas le point de vue, et l'exercice critique permet de corriger les partis pris (voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »).",
        },
        {
          b: "retenir",
          t: [
            "Former des administrateurs est une affaire d'épistémologie : un savoir de maintien de l'ordre et un savoir de développement n'enseignent pas la même chose.",
            "Enseigner par principes et par cas correspondent à deux démarches (déductive et inductive) ; Kuhn rappelle qu'on apprend d'abord par exemples.",
            "L'engagement politique des enseignants peut déterminer les objets et les méthodes d'un institut : la neutralité n'est pas acquise.",
            "Un argument d'indice (de la répartition des moyens à la finalité) est plausible mais non démonstratif : il faut écarter les explications concurrentes.",
            "L'origine sociale des étudiants peut orienter le choix des sujets de recherche, sans déterminer les résultats.",
          ],
        },
      ],
    },
    {
      id: "interdisciplinarite",
      titre: "L'interdisciplinarité à l'épreuve des instituts",
      blocs: [
        {
          b: "p",
          t: "Tous les instituts indiens cités se réclament de l'interdisciplinarité, et presque tous la pratiquent mal ou à moitié. Leurs cas servent donc de laboratoire à une question que la théorie énonce avec élégance et que l'organisation de la recherche rend difficile. La théorie générale de l'interdisciplinarité (paradigmes, fragmentation des savoirs, curricula) est traitée dans « Épistémologie du droit et interdisciplinarité », et son lien avec la cohérence externe des théories dans « Faillibilisme et histoire des réfutations » ; on regarde ici ce que les institutions en font.",
        },
        { b: "h", t: "Trois mots, deux conceptions" },
        {
          b: "def",
          titre: "disciplinaire, pluridisciplinaire, interdisciplinaire",
          t: [
            "Une recherche est **disciplinaire** quand elle reste dans une discipline, avec ses concepts et ses méthodes. Elle est **pluridisciplinaire** (ou multidisciplinaire) quand plusieurs disciplines s'appliquent à un même objet sans que leurs cadres se rencontrent : on juxtapose, chacune fait son rapport. Elle est **interdisciplinaire** quand il y a échange : les disciplines se prêtent des concepts, ajustent leurs questions les unes aux autres, produisent un résultat que nulle d'elles n'aurait obtenu seule.",
            "Le vocabulaire flotte d'un auteur à l'autre ; on retiendra la différence de fond entre **juxtaposer** et **intégrer**.",
          ],
        },
        {
          b: "p",
          t: "Sathyamurthy (et la note 22 de son article) en tire une distinction d'organisation. Il y a deux manières de comprendre l'interdisciplinarité dans un institut : réunir plusieurs disciplines pour **étudier ensemble une série de problèmes**, ou héberger plusieurs disciplines dans un même institut, chacune faisant son travail. Seule la première est de l'interdisciplinarité intégrative ; la seconde est un voisinage. Un centre qui réunit sous un même toit des économistes, des sociologues et des politologues n'est donc pas, par cela seul, un centre interdisciplinaire : le toit n'est pas une méthode.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Orientation par les disciplines", t: "Les anciens instituts accentuent les disciplines théoriques ; le département est l'unité, la carrière suit la discipline, les revues sont celles de la discipline. Avantage : la rigueur et la comparabilité. Risque : l'objet est coupé selon la discipline." },
            { titre: "Orientation par les problèmes", t: "Les nouveaux instituts partent des problèmes concrets et des politiques. Avantage : l'objet n'est pas mutilé. Risque : la méthode devient flottante, l'équipe sans langue commune et le résultat sans contrôle disciplinaire." },
          ],
        },
        { b: "h", t: "Des cas : cinq instituts, cinq pratiques" },
        {
          b: "cartes",
          items: [
            { titre: "Calcutta : l'histoire comme science sociale", t: "Le Centre for Studies in Social Sciences (CSSS) est fondé par des historiens économistes (directeur Barun De) persuadés que l'histoire est une science sociale qui permet de comprendre scientifiquement les origines des problèmes actuels du développement. Amiya Kumar Bagchi, économiste, incarne l'union d'une excellente connaissance de sa discipline et d'une compréhension intuitive des préoccupations d'autres sciences sociales ; il écrit aussi l'histoire d'une institution, la State Bank of India." },
            { titre: "Surat : une sociologie engagée", t: "Le Centre for Social Studies (CSS), fondé autour d'I. P. Desai, sociologue formé à Pune auprès de G. S. Ghurye et d'Iravati Karve, sympathisant des pauvres et des opprimés, stimule des recherches sur les ouvriers agricoles, les migrants, les ouvriers urbains, les femmes, les populations tribales, les minorités. Plus tard dirigé par Ghanshyam Shah, sociologue de terrain (Gujarat, Bihar), il élargit ses disciplines : anthropologie, science politique, pédagogie, économie, études sur les femmes." },
            { titre: "Lucknow : une équipe sur un problème", t: "Le Giri Institute of Development Studies (GIDS, 1973, national en 1977), dirigé par T. S. Papola, réunit une équipe interdisciplinaire sur les problèmes agraires de l'Uttar Pradesh." },
            { titre: "Jaipur : des disciplines sur des problèmes", t: "L'Institute of Development Studies (IDSJ), fondé par le politologue S. P. Varma au début des années 1980 et financé à parts égales par l'État du Rajasthan et l'ICSSR, s'inspire d'instituts occidentaux (le projet vient d'un professeur canadien d'origine indienne). C'est le deuxième institut fondé sur la science politique, après le CSDS. Il travaille sur l'environnement, l'énergie, l'administration. La proposition initiale visait des problèmes « transcendant le domaine des sciences sociales »." },
            { titre: "Allahabad : fin d'un impérialisme", t: "Le Gobind Ballabh Pant Social Science Institute (1980), dirigé par le politologue Amba Datt Pant, naît à une époque où la domination de l'économie sur les autres sciences sociales n'est plus acceptée comme un dogme ou une vérité universelle." },
          ],
        },
        {
          b: "p",
          t: "Le cas de Calcutta mérite attention parce qu'il fait de l'histoire une science sociale et non un récit. L'argument : (1) les problèmes de développement ont des origines historiques ; (2) la connaissance de ces origines éclaire leur nature ; donc l'histoire doit être l'un des piliers de l'étude du développement. C'est une défense de l'**explication génétique** en sciences sociales, au sens de l'explication d'un état par sa genèse, qui s'oppose à l'explication par les seules variables présentes. Elle se heurte à la distinction entre explication nomothétique et idiographique, étudiée dans « Individualisme et holisme, explication et compréhension, valeurs » : l'histoire fournit des cas singuliers, et la question reste de savoir comment on en tire du général.",
        },
        { b: "h", t: "Pourquoi c'est si difficile" },
        {
          b: "p",
          t: "L'article donne plusieurs raisons à la prééminence persistante de l'économie dans des instituts qui se voulaient interdisciplinaires. L'une est la **modestie intellectuelle** des fondateurs : ils ne veulent pas faire en amateurs d'autres sciences sociales, et cherchent le maximum de rigueur théorique et méthodologique dans une science sociale « relativement concrète ». On peut en tirer un argument : (1) l'amateurisme dans une autre discipline est un risque ; (2) la rigueur exige la maîtrise d'un cadre ; donc la rigueur disciplinaire peut légitimement passer avant l'extension à d'autres disciplines, et l'équilibre ne se rétablit que lentement. C'est une vraie difficulté : l'interdisciplinarité ne s'improvise pas, elle suppose des disciplines solidement maîtrisées avant d'être croisées, ce que montre l'exemple de Bagchi.",
        },
        {
          b: "p",
          t: "Deux difficultés pratiques s'y ajoutent (note 17). D'abord la vulnérabilité des centres aux fluctuations politiques de leurs États, même si l'ICSSR assume la moitié des frais de fonctionnement. Ensuite, le fossé des générations et l'isolement des disciplines, qui affaiblissent la collaboration : la hiérarchie sociale se reflète au travail, les anciens et les jeunes se jugent mutuellement, les disciplines s'ignorent. L'interdisciplinarité est un problème d'organisation autant que d'idées.",
        },
        {
          b: "piege",
          titre: "Croire qu'un institut interdisciplinaire produit de l'interdisciplinarité",
          t: "Réunir des disciplines dans un même bâtiment ne garantit ni langage commun, ni problèmes partagés, ni critique réciproque. Pour savoir si un centre est interdisciplinaire, regarde ce qui est produit : un rapport unique où chaque discipline a modifié ses questions, ou autant de chapitres que de départements.",
        },
        { b: "h", t: "L'heure du bilan : consolider plutôt que fonder" },
        {
          b: "p",
          t: "Sathyamurthy estime que l'époque d'expansion touche à sa fin : il faut consolider. Il évoque des ajustements possibles : passer d'une approche universitaire rigide à une approche souple orientée vers l'action ; collecter moins de données et résoudre davantage de problèmes ; mettre l'accent sur la formulation de théories plutôt que sur l'empirisme pur (ou l'inverse) ; réajuster les stratégies interdisciplinaires. Le dilemme théorie et empirie est présenté comme un choix de **dosage** et non comme une opposition ; il rejoint le débat sur le rôle de l'observation et de l'hypothèse (voir « Induction, abduction, confirmation et probabilité » et « Réfutabilité, démarcation et critique de la falsification »).",
        },
        {
          b: "retenir",
          t: [
            "Plusieurs disciplines dans un même lieu ne font pas une recherche interdisciplinaire : il faut des problèmes communs et des cadres conjugués.",
            "Une recherche orientée par les problèmes évite de couper l'objet, mais perd le contrôle de la discipline.",
            "Une interdisciplinarité sérieuse demande d'abord des disciplines maîtrisées : la modestie du fondateur n'est pas toujours un défaut.",
            "Les obstacles sont aussi organisationnels : dépendance politique, fossé des générations, cloisonnement.",
            "L'histoire, comme science sociale, défend une explication par la genèse ; elle se heurte à la question du général et du singulier.",
          ],
        },
      ],
    },
    {
      id: "financement-autonomie",
      titre: "Chercher et conseiller : financement, autonomie et valeurs",
      blocs: [
        {
          b: "p",
          t: "Qui paie les chercheurs, à qui appartiennent leurs données, de qui dépendent-ils, qu'ont-ils le droit de dire à ceux qui les consultent ? Ces questions d'organisation sont des questions d'épistémologie, parce qu'elles décident de ce qui peut être connu et de la confiance qu'on peut accorder à ce qui est dit. Les instituts indiens en fournissent un échantillon précis. La critique générale (la marchandisation, la demande de l'État et des classes) est faite dans « Savoir et pouvoir : marchandisation, idéologie, discours » ; on étudie ici des cas.",
        },
        { b: "h", t: "L'argent venu d'ailleurs" },
        {
          b: "p",
          t: "Le CSDS a démarré avec un financement étranger, à une époque où il n'était pas suspect. Puis des réticences de milieux indiens, nourries de scandales, ont stimulé indirectement la création d'institutions autochtones. L'article note que très peu d'instituts indiens de sciences sociales ont débuté avec des ressources étrangères (le Centre of South Asian Studies de l'Université du Rajasthan en est un exemple) ; que l'ICSSR reçoit un financement étranger mais rend des comptes au gouvernement ; et que, depuis près de vingt ans, aucun établissement n'est autorisé à recevoir une aide étrangère directe. Parmi les scandales qui expliquent cette méfiance, l'article (note 4) cite le projet Camelot et des révélations sur la CIA.",
        },
        {
          b: "histoire",
          titre: "Le projet Camelot",
          t: [
            "Le projet Camelot est un programme de recherche en sciences sociales financé par l'armée américaine, lancé en 1964 pour étudier les conditions de l'insurrection et du changement politique dans des pays du Tiers-Monde (le Chili était l'un des terrains envisagés). Révélé au Chili en 1965, il est annulé la même année par Washington, après une controverse sur l'usage militaire d'une enquête présentée comme scientifique.",
            "La source mentionne 1967 et la CIA, mêlant deux affaires : Camelot est un projet de l'armée (1964-1965) ; des révélations de 1967 portent sur l'argent passé par la CIA à des organisations et fondations privées. L'épisode est devenu un cas d'école d'éthique de la recherche : l'instrumentalisation de la science sociale par un service d'État, et la perte de confiance qui s'ensuit pour tous les chercheurs étrangers.",
          ],
        },
        {
          b: "p",
          t: "Que faut-il en conclure ? Pas que tout financement étranger fausse les résultats : ce serait un sophisme génétique. On distingue trois mécanismes par lesquels un financeur agit, de plus en plus difficiles à contrôler.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'agenda", t: "Le financeur rend certains sujets faciles (fonds, personnel, données) et d'autres coûteux. C'est le mécanisme le plus courant, le plus légitime et le plus difficile à voir, parce qu'on ne voit pas les questions qui n'ont pas été posées." },
            { titre: "L'accès", t: "Un financeur ou un État ouvre ou ferme le terrain, les archives, les enquêtés. Le chercheur dépend de lui pour obtenir des données qu'il n'aurait pas autrement." },
            { titre: "La conclusion", t: "Le financeur exige ou suggère un résultat. C'est le plus grave et le moins fréquent ; c'est aussi celui qu'une communauté scientifique sait le mieux traquer (déclaration des intérêts, évaluation par les pairs)." },
          ],
        },
        {
          b: "p",
          t: "L'article relève une autre distinction : la méfiance à l'égard de l'hémisphère Nord se nuance selon que l'aide va directement aux bénéficiaires ou qu'elle passe par les gouvernements. La première limite l'influence de l'État bénéficiaire, mais elle peut renforcer celle du donateur. Il n'existe pas de forme de financement sans effet : l'enjeu est de rendre ces effets visibles et réversibles.",
        },
        { b: "h", t: "À qui appartiennent les données ?" },
        {
          b: "p",
          t: "Le NICD de Hyderabad (voir « Des universités aux centres : le développement global et la carte des institutions (1960-1983) ») a recueilli des données dans toute l'Inde rurale. Le ministre C. Subramaniam a conclu un accord controversé, selon lequel les données seraient transmises gratuitement à l'Université du Michigan pour stockage et utilisation. Les spécialistes indiens ont critiqué cette remise et se sont montrés méfiants envers les universités américaines. Le cas soulève une question éthique et politique : une donnée recueillie par des chercheurs d'un pays, avec des fonds publics et sur des habitants, peut-elle être remise gratuitement à une université étrangère ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pour le partage", t: "La science est communautaire (un des idéaux de Merton : voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ») : des données archivées dans un lieu bien équipé et accessibles à tous rendent d'autres recherches possibles. Les garder par prestige national appauvrit la connaissance." },
            { titre: "Pour la souveraineté", t: "Un pays est le premier concerné par les données qui le décrivent. Les remettre sans contrepartie à un pays plus riche crée une asymétrie : celui-ci pourra les analyser, les publier et conseiller sur elles, avant les chercheurs nationaux, mieux équipés pour le faire." },
            { titre: "Une solution", t: "Un partage encadré : droits d'usage équilibrés, réciprocité, consentement des enquêtés, accès garanti aux chercheurs du pays, copropriété des données. On sépare ainsi l'idéal de circulation du savoir du transfert de contrôle." },
          ],
        },
        { b: "h", t: "Résister au pouvoir : l'autonomie des instituts" },
        {
          b: "p",
          t: "L'IIAS de Shimla bénéficie d'un patronage direct du gouvernement central. En 1977, le Premier ministre Morarji Desai voulut, d'après l'article, le fermer, puis le transformer en groupe de réflexion (*think tank*) autonome ; il est sauvé par le retour d'Indira Gandhi au pouvoir en 1980. Ses directeurs successifs (N. R. Ray, historien de l'art ; S. C. Dube, anthropologue ; B. B. Lal, archéologue) lui donnent une orientation moins économique que culturelle. Le GIDS de Lucknow, patronné à l'origine par des membres du Congrès, est menacé, après l'état d'urgence (1975-1977), par le gouvernement Janata, qui le soupçonne d'être un lieu du Congrès ; il survit grâce à un directeur sans lien partisan et au soutien de hauts fonctionnaires.",
        },
        {
          b: "p",
          t: "Les deux cas montrent qu'un institut de recherche peut être menacé par un changement de gouvernement, et que l'**indépendance** se défend par la crédibilité : un directeur sans attache partisane, des données dont la fiabilité est vérifiable par d'autres, des alliés dans l'appareil d'État. Les centres eux-mêmes affirment des valeurs communes : l'autonomie et la liberté intellectuelle (ne pas se compromettre ni avec l'État ni avec l'université locale), le dévouement, la jalousie de leur temps de recherche. On peut les rapprocher de la liste de Merton (universalisme, communalisme, désintéressement, scepticisme organisé) ; le rapprochement est de nous, non de l'article.",
        },
        { b: "h", t: "L'expert et le chercheur" },
        {
          b: "p",
          t: "L'apparition d'une technocratie indigène est présentée comme un indicateur de changement social ; son aptitude à résoudre la pauvreté et le sous-développement est contestée par une intelligentsia de plus en plus radicale. La controverse porte sur la neutralité de l'expertise : l'expert sert-il le développement ou un groupe ? Les chercheurs des centres, eux, sont très demandés comme conseillers, consultants et membres de commissions gouvernementales, hors de proportion avec le temps dont ils disposent : la **tension entre expertise et recherche** est vive, parce que l'expertise est un travail de réponse à une commande, la recherche un travail de formulation d'une question. La controverse sur les liens entre la recherche en sciences sociales et les orientations du gouvernement a d'ailleurs donné lieu à des articles de fond (Myron Weiner, « Social science research and public policy in India », *Economic and Political Weekly*, 1979).",
        },
        {
          b: "p",
          t: "La consultation internationale (commandes de la CESAP, de l'OIT, de l'OMS, de la FAO ; pas de la Banque mondiale ni du FMI) est vue comme un travail secondaire. On n'y juge pas socialement utile d'employer des compétences rares, et les chercheurs qui s'y livrent trop perdent le respect de leurs collègues. Il y a là une **norme professionnelle** : l'utilité sociale du savoir prime sur la consultation lucrative. Il faut en voir la limite : une norme de communauté n'est pas une preuve ; on peut défendre l'idée inverse, que l'expertise internationale nourrit la recherche en la confrontant à d'autres terrains. Sur la responsabilité éthique du savant (Weber), voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        { b: "h", t: "Le champ clos : quand la méthode devient un camp" },
        {
          b: "p",
          t: "Sathyamurthy craint que les instituts ne deviennent un « champ clos » : un lieu d'affrontement de méthodes, de techniques, de théories, de modèles et de valeurs opposés. On y voit des « nationalistes » contre des « pro-américains », des « marxistes » contre des « fonctionnalistes » ou des « behavioristes » ; les divergences académiques se traduisent en clivages idéologiques. Il y a peu de conflits ouverts, grâce à la tradition indienne de tolérance et à une sympathie générale pour ce qui est libéral ou de gauche.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les choix de méthodes et de théories sont liés à des valeurs et à des visions du monde.",
            "Donc les divergences de méthode tendent à devenir des conflits idéologiques.",
          ],
        },
        {
          b: "p",
          t: "Ce lien n'est pas nécessaire : un marxiste et un fonctionnaliste peuvent s'accorder sur un fait, et un nationaliste utiliser une méthode importée. Il est fréquent quand l'objet est discuté (le développement, l'État) et quand l'institut est une ressource rare (postes, crédits) : les querelles de paradigmes sont alors aussi des luttes de pouvoir. C'est l'une des thèses de « Savoir et pouvoir : marchandisation, idéologie, discours » (Braillard, Burke) ; la différence entre une querelle de paradigmes et une querelle de valeurs est discutée dans « Paradigmes, incommensurabilité et choix des théories ». La leçon institutionnelle est que le pluralisme doit être organisé : c'est la tolérance qui, dans l'Inde de l'article, a évité les affrontements.",
        },
        {
          b: "retenir",
          t: [
            "Un financeur agit sur l'agenda, sur l'accès, et rarement sur la conclusion ; aucun financement n'est sans effet, l'enjeu est de le rendre visible.",
            "Le projet Camelot (armée américaine, 1964-1965) est le cas d'école de l'instrumentalisation de la science sociale.",
            "La propriété des données oppose l'idéal de circulation du savoir à la souveraineté ; un partage encadré les concilie.",
            "L'indépendance d'un institut se défend par la crédibilité : directeur sans attache partisane, données vérifiables, alliés dans l'appareil.",
            "Expertise et recherche sont en tension : répondre à une commande n'est pas formuler une question.",
            "Les querelles de méthode deviennent facilement des querelles de camp quand l'objet est discuté et que les ressources sont rares.",
          ],
        },
      ],
    },
    {
      id: "chercher-autrement",
      titre: "Chercher autrement : recherche-action, endogène, gandhisme",
      blocs: [
        {
          b: "p",
          t: "Dans les dernières pages de son article, Sathyamurthy décrit un courant qui ne veut plus seulement étudier le développement mais en changer les voies. Il s'agit d'un défi lancé à la science sociale de l'intérieur : peut-on connaître une société en s'associant à ceux qui la changent ?",
        },
        { b: "h", t: "Le point de départ : la critique de la modernisation" },
        {
          b: "liste",
          num: true,
          items: [
            "Le renforcement du pouvoir de l'État depuis vingt ans est directement lié à la politique de modernisation (industrie plutôt qu'agriculture, mécanisation, grandes innovations techniques plutôt qu'artisanat et petites industries).",
            "La participation démocratique suppose un régime décentralisé.",
            "Donc on recherche d'autres voies de développement, à base indigène.",
          ],
        },
        {
          b: "p",
          t: "La demande de transformations structurelles (participation, décentralisation) a d'abord été portée par les partis de gauche, puis par des organisations populaires à partir de causes précises : le mouvement **Chipko** (contre le déboisement), des ouvriers agricoles sous un système de castes dur, un mouvement de santé des femmes dans le Maharashtra rural, des populations tribales, des habitants des taudis urbains. Ces mouvements deviennent objets de la science sociale du développement, et partenaires.",
        },
        {
          b: "def",
          titre: "antyodaya",
          t: "Mot forgé sur des racines indiennes (« élévation du dernier ») : une doctrine du développement qui part des plus pauvres et récuse deux modèles de modernisation, le capitaliste et le socialiste. Il est en vogue sous le gouvernement Janata (1977-1979). C'est une tentative de fonder la connaissance du développement sur des catégories **endogènes**, c'est-à-dire sur le point de vue de ceux à qui il est destiné.",
        },
        { b: "h", t: "Le Lokayan : une recherche-action" },
        {
          b: "p",
          t: "Le projet **Lokayan** (« mouvements du peuple », en sanskrit) est conduit à partir de 1980 par le CSDS sous la direction de Rajni Kothari, avec D. L. Sheth. Il mêle action et recherche à l'interface de la connaissance sociale et des institutions sociales : il identifie des groupes d'action et des micro-mouvements, puis les réunit en dialogue avec des intellectuels, des journalistes, des fonctionnaires. Son but déclaré est de changer « les paradigmes existants de la connaissance sociale et leurs utilisations ».",
        },
        {
          b: "def",
          titre: "recherche-action participative",
          t: "Démarche où le chercheur ne se contente pas d'observer : il participe à la mise en relation des acteurs, à la formulation des problèmes et à l'action. L'expression « recherche-action » vient de la psychologie sociale de Kurt Lewin (« Action research and minority problems », 1946). Elle prétend produire un savoir **utile** et **partagé**, à la fois fait avec ses sujets et pour eux. Elle s'oppose à la conception d'une science où le chercheur est un observateur extérieur ; le problème de la réactivité de l'objet à l'observation est discuté dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        {
          b: "def",
          titre: "padayatra",
          t: "Mot hindi pour une marche à pied à travers le pays, pratiquée pour rechercher la vérité sociale ou politique, rassembler des faits, rencontrer les gens (Gandhi, Vinoba Bhave avec le mouvement Bhoodan, Chandra Shekhar en 1983). La source assimile le Lokayan à un padayatra de la recherche : une **enquête de terrain par déplacement**, qui prend le savoir à sa source.",
        },
        {
          b: "p",
          t: "L'objection est formulée dans l'article même : la méthode accorde trop d'importance aux faiseurs d'opinion et à ceux qui détiennent le pouvoir local, au détriment de la démocratie véritable ; c'est « le même vin dans des outres neuves ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le Lokayan s'adresse aux leaders d'opinion locaux.",
            "Ceux-ci sont ou servent le pouvoir local.",
            "Donc la démarche ne produit pas un véritable changement de paradigme.",
          ],
        },
        {
          b: "p",
          t: "L'objection soulève le problème de l'**échantillon** de la recherche participative : celui qui parle au nom de la base est rarement la base. À cette difficulté de représentativité s'ajoute une précaution que D. L. Sheth formule (« Grass-roots stirrings and the future of politics », *Alternatives*, 1983) : les déceptions vécues depuis vingt ans par les pays pauvres ne mènent pas nécessairement à la démocratie ; elles peuvent engendrer des mouvements rétrogrades (retour à des périodes sombres) ou chauvins de type fasciste, et les deux types de mouvements coexistent. Le réveil populaire n'est donc pas par nature progressiste. Une science sociale qui prendrait la base pour source de vérité commettrait l'erreur symétrique de celle qu'elle dénonce : prendre l'origine pour critère.",
        },
        { b: "h", t: "Les instituts gandhiens" },
        {
          b: "p",
          t: "D'autres instituts élaborent la pensée de Gandhi sur le développement rural : la Gandhi Peace Foundation (Delhi), le Gandhigram Rural Institute, le Gandhian Institute of Studies de Varanasi (GISV), inspirés du mouvement Bhoodan de Vinoba Bhave (don de terres aux paysans sans terre, à partir de 1951). Le GISV formule la distinction qu'on a vue plus haut entre deux tendances contradictoires de l'expérience indienne (en politique, en sociologie, en économie, en science) : l'une fondée sur le refus conscient de la structure de valeurs coloniale, l'autre sur son assimilation voulue.",
        },
        {
          b: "p",
          t: "Ce qui est remarquable est son attitude à l'égard de Gandhi lui-même : le GISV soumet les doctrines de Gandhi à une **critique générale**, en connaissance d'autres théories d'origine occidentale ou autre, au lieu de les présenter comme une panacée. Il propose un usage critique et intuitif des méthodes et des paradigmes de Gandhi. C'est une troisième attitude, entre le rejet et l'assimilation : l'**appropriation critique**. Elle formule une exigence générale : toute doctrine, avant d'être employée comme cadre scientifique, subit une critique interne (est-elle cohérente ?) et externe (est-elle compatible avec ce qu'on sait par ailleurs ? voir « Faillibilisme et histoire des réfutations »). Que la doctrine soit endogène ne dispense pas de cette épreuve.",
        },
        { b: "h", t: "Conclusions : un idéal à deux faces, un pari" },
        {
          b: "p",
          t: "Sathyamurthy conclut que les spécialistes de sciences sociales ont obtenu des résultats importants, qualitatifs et quantitatifs, grâce à deux ingrédients : le dévouement à des objectifs socio-politiques et la rigueur intellectuelle (analyse, recherche des faits, collecte de données, théories générales). L'idéal est donc à deux faces : l'**engagement social** et la **rigueur de la preuve**. L'un sans l'autre dégénère, en militantisme ou en scolastique. La discussion de leur compatibilité (neutralité ou engagement) est menée dans « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        {
          b: "p",
          t: "L'article termine par un pari. Le système politique traverse une crise de confiance ; les chercheurs, formés dans un climat stable, ont du mal à prendre conscience des exigences d'un système en changement ; une avant-garde peut expérimenter divers scénarios à vingt-cinq ans. Pour que l'investissement ne soit pas perdu, il suffirait qu'environ **20 %** des chercheurs soient conscients de ces problèmes (chiffre approximatif, donné comme ordre de grandeur et non comme résultat mesuré).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les chercheurs devraient anticiper les changements.",
            "Une minorité éclairée suffit à rentabiliser l'investissement.",
            "Donc l'investissement n'est pas perdu.",
          ],
        },
        {
          b: "p",
          t: "L'argument est un **argument d'indice** : il passe de ce qui est faisable à ce qui est suffisant, sans fournir de preuve que 20 % suffisent. Il est plausible, réfutable, et la meilleure manière de le tester serait de comparer des cas où une minorité attentive a, ou n'a pas, modifié l'orientation d'une institution. C'est un bon exemple d'une conclusion de politique scientifique qui se présente comme un constat.",
        },
        {
          b: "retenir",
          t: [
            "La critique de la modernisation conduit à chercher des voies de développement à base indigène (antyodaya, Lokayan).",
            "La recherche-action fait du chercheur un participant ; sa difficulté est la représentativité des interlocuteurs et la réactivité de l'objet.",
            "Un mouvement de base n'est pas par nature progressiste (Sheth) : l'origine populaire n'est pas un critère de vérité.",
            "Entre rejeter et assimiler un cadre hérité, l'appropriation critique soumet toute doctrine, même endogène, à la critique interne et externe.",
            "L'idéal est double : engagement social et rigueur de la preuve ; les conclusions de l'article sont des paris plausibles, non des preuves.",
          ],
        },
      ],
    },
    {
      id: "anthropologie-naissance",
      titre: "L'anthropologie : un nom, des champs, une naissance coloniale",
      blocs: [
        {
          b: "p",
          t: "Jacques Lombard commence par une thèse : insérer une discipline dans un système de formation est l'un des meilleurs garants de son développement et de son audience, et pourtant la réflexion sur les méthodes d'enseignement (techniques de recherche, connaissances générales) figure rarement à l'affiche des rencontres scientifiques. On peut en tirer un argument : (1) une discipline se perpétue par sa transmission ; (2) la transmission dépend de la pédagogie ; donc la pédagogie d'une discipline est un objet d'épistémologie, que les congrès ignorent. C'est le fil des trois sections qui suivent : comment l'anthropologie s'appelle et s'organise, d'où elle vient, comment elle se transmet et ce qui la menace. Le chapitre « Crise scientifique, formation philosophique et enseignement des sciences » traite de l'enseignement des sciences en général ; on s'en tient ici à une discipline.",
        },
        { b: "h", t: "Un nom, plusieurs sciences" },
        {
          b: "p",
          t: "Le premier problème de l'enseignement est de savoir de quoi on parle. Le vocabulaire varie selon les pays, et chaque mot porte un programme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Anthropologie sociale (Royaume-Uni)", t: "L'étude des institutions et des relations sociales de sociétés peu ou pas mécanisées, par un terrain prolongé. Elle a longtemps formé un ensemble avec l'archéologie et l'anthropologie physique." },
            { titre: "Anthropologie culturelle (États-Unis)", t: "L'étude de la culture comme ensemble de façons de penser et de faire apprises. Elle s'enseigne traditionnellement avec l'archéologie, l'anthropologie physique et la linguistique, dans une conception en « quatre champs » issue de Franz Boas." },
            { titre: "Ethnologie (France, Allemagne)", t: "Mot ancien, qui désigne l'étude comparée des peuples. Les pays anglo-saxons l'ont abandonné, parce qu'il était lié à l'évolutionnisme et à l'histoire conjecturale ; en France, « anthropologie » devient synonyme d'ethnologie, bien qu'il ait désigné d'abord l'étude des races et des caractères physiques. Claude Lévi-Strauss lui garde son sens large : l'étude générale de l'homme dans l'espace et dans le temps." },
            { titre: "Völkerkunde et Volkskunde (Allemagne)", t: "La première étudie les peuples non européens ; la seconde, le folklore et les traditions locales d'Europe. À côté, la *Sozial- und Kulturanthropologie* est le nom importé des mondes anglophones." },
          ],
        },
        {
          b: "def",
          titre: "évolutionnisme (en ethnologie)",
          t: "Doctrine du XIXe siècle (Edward Tylor, *Primitive Culture*, 1871 ; Lewis Morgan, *Ancient Society*, 1877) selon laquelle les sociétés parcourent des stades, de la sauvagerie à la civilisation, et les peuples dits primitifs de l'époque illustrent les premiers stades de l'humanité. Elle reconstitue des étapes sans documents : d'où le reproche d'**histoire conjecturale** que lui adresse le XXe siècle, qui lui préfère l'enquête de terrain.",
        },
        {
          b: "p",
          t: "Un nom est donc un choix théorique. Parler d'« anthropologie » plutôt que d'« ethnologie », c'est prendre parti sur l'objet (l'homme ou les peuples), sur la méthode (la comparaison générale ou le terrain particulier) et sur l'histoire de la discipline (rupture avec l'évolutionnisme ou continuité).",
        },
        { b: "h", t: "L'éclatement du champ « au sens large »" },
        {
          b: "p",
          t: "Au début du XXe siècle, l'anthropologue anglais est aussi archéologue et anthropologue physique : l'Université de Cambridge a une faculté d'archéologie et d'anthropologie, celle d'Oxford un département d'ethnologie et de préhistoire. Après les années 1960, la discipline se rapproche de la sociologie. En France, jusqu'en 1968, le Musée de l'homme enseigne ensemble l'anthropologie sociale et culturelle, la linguistique, la préhistoire et l'anthropologie physique ; ensuite l'ethnologie devient un enseignement auxiliaire de la sociologie. Un champ qui rassemblait quatre domaines s'est donc réduit, au profit d'un voisinage avec la sociologie.",
        },
        {
          b: "p",
          t: "La place institutionnelle commande les voisinages intellectuels, donc les emprunts : aux Pays-Bas, l'anthropologie est intégrée aux facultés de sciences sociales, associée à une sociologie non occidentale ; en Belgique, rattachée tantôt à la sociologie, tantôt à la psychologie ; en France, des instituts spécialisés (Institut des langues et civilisations orientales, École des hautes études en sciences sociales) ont leur part ; en République fédérale d'Allemagne, l'ethnologie est un enseignement à part qui prend ses distances avec l'archéologie, la préhistoire, la sociologie et les sciences empiriques de la culture (*Empirische Kulturwissenschaften*), seule la linguistique y étant intégrée, ce qui isole l'anthropologue.",
        },
        { b: "h", t: "« La fille de la colonisation »" },
        {
          b: "p",
          t: "Lombard avance une thèse forte : en Europe occidentale, l'anthropologie a été « la fille de la colonisation », ce qui a déterminé la nature et le contenu des enseignements. L'argument se déploie en comparaisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'étude des sociétés lointaines a prospéré dans les pays qui avaient des colonies : France, Royaume-Uni, Portugal, Espagne, Belgique, Pays-Bas, Allemagne, Italie.",
            "En Europe centrale (Pologne, Hongrie), la recherche s'est portée sur les coutumes régionales et le folklore, pour revaloriser les cultures locales.",
            "Aux États-Unis, en Australie, en Afrique du Sud, l'étude des peuples autochtones a un autre contexte politique (peuples vaincus ou dominés sur le territoire même).",
            "Donc l'orientation d'une science reflète le contexte politique où elle se développe.",
          ],
        },
        {
          b: "p",
          t: "L'article précise : certains pays occupent une situation intermédiaire, avec l'étude de communautés « exotiques » pour constituer une nation plurale ; et la France, par son projet d'unité culturelle une et indivisible, a détourné l'attention des folklores régionaux vers l'outre-mer et l'Afrique. Il soutient aussi que l'anthropologie a commencé plus tôt dans les territoires britanniques que français : l'**administration indirecte** (théorisée par Lord Lugard à propos du Nigeria) gouvernait par l'intermédiaire des chefs et des coutumes locales, et devait donc les connaître ; la politique **assimilationniste** française rendait moins urgente l'étude des organisations sociales. La thèse reste une généralisation (la France a connu l'ethnographie d'administrateurs comme Maurice Delafosse, la mission Dakar-Djibouti conduite par Marcel Griaule en 1931-1933 et l'Institut d'ethnologie de l'Université de Paris, fondé en 1925), mais elle montre le mécanisme : le besoin d'information du pouvoir finance et oriente la connaissance.",
        },
        {
          b: "p",
          t: "La fin de la colonisation inverse les orientations. L'accès au terrain étranger devient plus problématique ; l'intérêt pour les coutumes régionales renaît, en France avec des travaux ethnologiques sur la France dès les années 1960 (par exemple l'enquête pluridisciplinaire de Plozévet, en Bretagne) et avec la décentralisation, au Royaume-Uni où les premières générations travaillaient en Afrique, en Océanie, en Inde, et où la discipline étudie aussi les îles Britanniques. C'est l'**anthropologie chez soi** (*anthropology at home*) : le savoir se retourne sur la société qui l'a produit.",
        },
        { b: "h", t: "Que vaut une science née de la colonisation ?" },
        {
          b: "p",
          t: "L'objection implicite est évidente : l'origine coloniale invalide-t-elle les résultats ? La question de la genèse et de la validité est étudiée à fond dans « Savoir et pouvoir : marchandisation, idéologie, discours » (le sophisme génétique, la sociologie coloniale de l'islam, la thèse de Said) ; on la précise ici sur trois niveaux, en reprenant la distinction posée au début du chapitre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les conditions d'existence", t: "Que l'anthropologie se soit développée là où il y avait des colonies est un fait bien établi, qui se vérifie par la géographie des chaires, des musées et des financements. C'est le niveau le plus solide de la thèse de Lombard." },
            { titre: "L'orientation", t: "Que la situation coloniale ait orienté les objets (sociétés peu mécanisées, étudiées une à une), le style (monographie d'une « ethnie »), les silences (la domination coloniale elle-même comme objet) est la thèse de Talal Asad et de ses collaborateurs (*Anthropology and the Colonial Encounter*, 1973), et celle de Johannes Fabian (*Time and the Other*, 1983), qui montre que le « présent ethnographique » (décrire une société comme figée dans un temps unique) place les peuples étudiés hors du temps de l'observateur. Elle est étayée, discutée, et des anthropologues ont répondu que leurs travaux critiquaient souvent l'administration." },
            { titre: "La validité", t: "Une monographie exacte reste exacte, quel que soit son financeur ; une monographie fausse n'est pas excusée par la bonne cause. Les ethnographies se jugent par leurs preuves : cohérence, recoupement, répétition par d'autres enquêteurs. Reste que l'orientation peut produire des erreurs systématiques, qu'on ne voit que si l'on change de point de vue : la validité se contrôle donc aussi par la pluralité des regards." },
          ],
        },
        {
          b: "rem",
          titre: "Pour la tradition islamique",
          t: "La même grille s'applique à l'étude occidentale de l'islam : l'origine coloniale d'une enquête n'en décide pas la validité, mais elle justifie la vigilance sur les silences et les stéréotypes (voir « Savoir et pouvoir : marchandisation, idéologie, discours »). Et la tradition islamique elle-même offre des exemples d'enquêtes sur les autres peuples dont on peut se demander ce qu'elles doivent à leur contexte (voir la dernière section du chapitre).",
        },
        {
          b: "retenir",
          t: [
            "Le nom d'une discipline porte un programme : objet, méthode, histoire. Anthropologie sociale, culturelle, ethnologie ne désignent pas la même chose.",
            "La place institutionnelle d'une discipline (rattachée à la sociologie, à l'archéologie, à la psychologie) décide de ses emprunts.",
            "L'anthropologie occidentale s'est développée là où il y avait des colonies ; l'orientation de ses objets reflète le contexte politique.",
            "Le fait colonial établit des conditions d'existence solides, une orientation plausible, mais ne dit rien de la validité de chaque résultat.",
            "La fin de la colonisation renvoie la discipline vers sa propre société (anthropologie chez soi).",
          ],
        },
      ],
    },
    {
      id: "anthropologie-crise",
      titre: "Enseigner l'anthropologie : essor, crise de l'objet et dilemmes d'identité",
      blocs: [
        { b: "h", t: "Un succès qui cache une crise" },
        {
          b: "p",
          t: "Lombard parle d'une **double crise** : celle de l'anthropologie et celle des universités. Après les années 1960, la discipline connaît un succès croissant, qui cache la profondeur de la crise.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Royaume-Uni", t: "Six universités avaient des départements d'anthropologie avant la guerre ; plus de trente aujourd'hui. Départements autonomes (niveau postgraduate) ou associés à la sociologie. Première année pluridisciplinaire à Kent (sociologie, droit, économie, sciences politiques), deuxième année de spécialités anthropologiques, troisième année de spécialisation par aire culturelle ou par développement. Les droits de scolarité augmentent." },
            { titre: "France", t: "Jusqu'en 1968, l'ethnologie est un certificat de licence après deux ans, pour étudiants avancés ; après 1968, licences et maîtrises d'ethnologie dans quelques universités (huit sur dix-sept avec une formation d'anthropologie), filière spécifique à partir de la troisième année. L'anthropologie est vraiment abordée en licence, spécialisée au DEA (cinquième année). Le CNRS a crû jusqu'en 1976." },
            { titre: "Pays-Bas", t: "Six des huit universités importantes donnent une formation complète en anthropologie, pour environ 2 000 étudiants ; cursus de cinq ans, avec une quatrième et une cinquième année de formation à la recherche, puis le doctorat. À l'Université libre d'Amsterdam, l'anthropologie s'enseigne avec la sociologie du Tiers-Monde." },
            { titre: "Belgique", t: "Deux foyers : l'Université libre de Bruxelles et Louvain (en néerlandais), avec un rattachement variable à la sociologie ou à la psychologie." },
            { titre: "République fédérale d'Allemagne", t: "Une quinzaine d'universités, quatre ou cinq ans, matière obligatoire du cursus. Le nombre d'étudiants a été multiplié par quatre de 1974 à 1983 : 8 300 inscrits, dont plus de 4 000 en ethnologie matière principale. L'enseignement tient à la personnalité des universitaires ; il n'est ni homogène ni spécialisé, la planification de la formation est absente (Valjavec)." },
          ],
        },
        {
          b: "p",
          t: "Dans le même temps, le recrutement d'enseignants et de chercheurs est quasiment arrêté, la croissance universitaire cesse et des retraites anticipées se multiplient. En RFA, en 1983, le rapport enseignants-étudiants en ethnologie est de 1 pour 85, contre 1 pour 47 en moyenne pour toutes les disciplines : un étudiant d'ethnologie y dispose donc d'un enseignant pour près de deux fois plus d'étudiants que la moyenne. Un système qui grossit sans que ses moyens grossissent fabrique des diplômés pour lesquels il n'y a pas d'emploi : le même mécanisme que les instituts indiens de technologie (voir « L'Inde indépendante : héritage colonial, économie reine et formation technique (1947-1960) »).",
        },
        { b: "h", t: "Culture ou savoir-faire ? La demande sociale de savoir" },
        {
          b: "p",
          t: "Lombard pose que l'anthropologie est devenue une discipline d'**enrichissement culturel complémentaire**, qui a perdu sa spécificité et sa vocation de professionnalisation : elle apporte plus de « culture » et d'« idées » que de « techniques » et de « savoir-faire ». On opposait déjà des enseignements spécialisés et techniques, à fins professionnelles, à des enseignements généraux « culturels », sans débouchés. La conséquence est une distinction entre **savoir** (la culture générale) et **savoir-faire** (la technique), que la crise économique renforce : les étudiants se dirigent vers ce qui s'emploie.",
        },
        {
          b: "p",
          t: "Doutreloux (Louvain) y ajoute une thèse sur les motifs. La demande d'anthropologie vient autant d'étudiants de psychologie, de droit, de lettres, d'architecture que de sciences sociales ; elle s'expliquerait moins par un désir de connaissance précise que par un désir confus de prendre ses distances à l'égard de sa propre société et de trouver un enrichissement culturel, un humanisme, dans des cultures lointaines et moins anonymes. Après 1965-1970, l'intérêt pour l'« autre » est lié aux grands débats d'idées et au succès du structuralisme de Lévi-Strauss, dont les textes sont employés dans les lycées. Aujourd'hui, la crise économique pousse vers les savoir-faire : la statistique et l'informatique sélectionnent les étudiants, qui choisissent l'économie plutôt que la sociologie, et la sociologie plutôt que l'anthropologie. Le public est de plus en plus féminin : 75 % des étudiants entrant en première année de sociologie à Lille I (enquête d'octobre 1983) sont des étudiantes, et un public féminin croissant s'inscrit en ethnologie en RFA ; le diplôme est vu comme un « passeport culturel ».",
        },
        {
          b: "piege",
          titre: "Confondre la demande sociale et la valeur cognitive",
          t: "Qu'une discipline soit populaire ne dit pas qu'elle connaisse mieux ; qu'elle soit délaissée ne dit pas qu'elle connaisse moins. Mais une discipline vit de ses étudiants, de ses postes et de ses débouchés. L'anthropologie montre que la **demande sociale** (des motivations non cognitives : fuite, humanisme, mode) soutient ou affaiblit des savoirs sans rapport avec leur valeur. Le chapitre « Savoir et pouvoir : marchandisation, idéologie, discours » en analyse la logique économique.",
        },
        {
          b: "p",
          t: "L'essor de la recherche pour le développement a donné à l'anthropologie un second souffle, mais les sciences de la nature (sciences de la Terre, biologie marine) ont mobilisé plus de chercheurs, et l'économie et la démographie ont été privilégiées par rapport à l'anthropologie et à la sociologie : la **hiérarchie des disciplines** déjà vue en Inde se retrouve dans les financements européens.",
        },
        { b: "h", t: "La crise de l'objet : définir une science par son objet ou par sa méthode ?" },
        {
          b: "p",
          t: "Plus profond que la crise des postes, Lombard décrit une **crise de l'objet même** de l'anthropologie : les sociétés dites traditionnelles disparaissent. La spécificité se déplace de l'objet vers la méthode et les techniques (moins dominées que la sociologie par le quantitatif), les limites de la discipline sont floues, les praticiens trop nombreux pour des débouchés rares.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Définir par l'objet", t: "Une discipline s'identifie par ce qu'elle étudie : les faits sociaux (Durkheim), les sociétés sans écriture. Avantage : un domaine net. Risque : elle meurt avec son objet, ou prétend le défendre contre sa transformation." },
            { titre: "Définir par la méthode", t: "Une discipline s'identifie par sa manière d'étudier : le terrain prolongé, la comparaison, le « regard éloigné » (c'est le titre d'un livre de Lévi-Strauss, 1983), la « description épaisse » (Clifford Geertz, *The Interpretation of Cultures*, 1973). Avantage : elle survit à la disparition d'un objet. Risque : elle se dilue dans les disciplines voisines, qui empruntent ses techniques." },
          ],
        },
        {
          b: "p",
          t: "L'ancienne controverse sur la distinction des sciences par leur objet ou leur méthode (Windelband, Rickert, nomothétique et idiographique) est étudiée dans « Individualisme et holisme, explication et compréhension, valeurs », celle des critères de scientificité de Durkheim dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ». Le cas de l'anthropologie en offre une version vécue : quand son objet traditionnel recule, l'identité de la discipline doit se rebâtir.",
        },
        {
          b: "def",
          titre: "observation participante",
          t: "Méthode où le chercheur partage la vie du groupe étudié, pendant un temps prolongé, en apprend la langue et recueille les pratiques de l'intérieur, tout en les notant. Elle est popularisée par Bronisław Malinowski (*Argonauts of the Western Pacific*, 1922), à la suite de ses séjours aux îles Trobriand. Elle donne un accès au sens vécu qu'aucun questionnaire n'atteint ; elle soulève la question de la **réactivité** (le chercheur modifie ce qu'il observe) et de l'identification (le chercheur devient trop proche de son groupe). C'est la technique spécifique que l'anthropologie a apportée aux autres sciences, avec l'analyse des groupes de petite dimension.",
        },
        {
          b: "p",
          t: "Lombard observe que l'anthropologie a ensuite dû se reconvertir dans l'étude des sociétés complexes, où ces techniques sont parfois moins appropriées (on n'observe pas une administration comme un village). Elle a cependant toujours fait valoir, dans les débats interdisciplinaires, la réalité et la complexité de toute situation socioculturelle. Doutreloux va plus loin : l'anthropologue devient un « omnipraticien en sciences humaines » et l'anthropologie « l'art de l'interdisciplinarité », sa vocation étant moins de répondre à une théorie que de prendre en considération, devant un phénomène concret, les différents **niveaux ou ordres de réalité** qui le constituent. C'est faire de l'anthropologie une discipline de la complexité, voisine de l'idée de réalité stratifiée discutée dans « Individualisme et holisme, explication et compréhension, valeurs ».",
        },
        { b: "h", t: "Le dilemme de l'avenir : spécificité ou dissolution" },
        {
          b: "p",
          t: "J. S. Eades (Kent) expose, pour le Royaume-Uni, le choix que la situation impose. À court terme, répondre à la demande d'une minorité d'étudiants et conserver l'ensemble de la formation. À long terme, deux stratégies.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Orientation historique", t: "Elle se rattache aux cultures en voie de disparition et à l'analyse du matériel accumulé. Elle intéresserait peu d'étudiants et n'a pas de base institutionnelle solide. Elle conserve la spécificité de la discipline." },
            { titre: "Orientation contemporaine", t: "Elle s'associe aux problèmes du monde actuel (développement, migrations, changement social) et entraîne l'**éclatement** de la discipline par la recherche interdisciplinaire. Elle y gagne des débouchés, elle y perd son identité." },
          ],
        },
        {
          b: "p",
          t: "Pour Lombard, l'anthropologie doit s'adapter, même en perdant une part de sa « substance initiale ». Le dilemme est général : une discipline qui s'adapte à la demande risque de se dissoudre ; une discipline qui garde sa spécificité risque de s'éteindre. Il est analogue à celui des instituts indiens placés entre rigueur disciplinaire et interdisciplinarité (voir « L'interdisciplinarité à l'épreuve des instituts »).",
        },
        {
          b: "retenir",
          t: [
            "Le succès apparent de l'anthropologie après 1960 (massification, nombre de départements) masque une crise de recrutement et de débouchés.",
            "Distinguer savoir (culture) et savoir-faire (technique) : une discipline dite culturelle séduit sans professionnaliser.",
            "La demande sociale (fuite de sa propre société, humanisme, mode) soutient ou affaiblit une discipline sans rapport avec sa valeur cognitive.",
            "Définir une science par son objet l'expose à disparaître avec lui ; la définir par sa méthode l'expose à se dissoudre.",
            "L'observation participante est la technique propre de l'anthropologie ; sa difficulté est la réactivité de l'observé et la proximité de l'observateur.",
            "À long terme, entre fidélité historique et ouverture contemporaine, la discipline risque l'éclatement.",
          ],
        },
      ],
    },
    {
      id: "anthropologie-transmission",
      titre: "Transmettre un métier : terrain, maîtres, modes et théoricisme",
      blocs: [
        { b: "h", t: "Enseigner le terrain" },
        {
          b: "p",
          t: "Les rapports nationaux décrivent une formation en deux temps. Le premier est un enseignement général, « culturel » : histoire de la discipline, grands auteurs, grandes aires. Le second, dans la formation poussée, est la transmission de l'expérience du **terrain**, jadis élément essentiel de la formation, puis la spécialité (parenté, économie, rituel, politique). Le terrain pose un problème particulier d'enseignement : il relève d'un **savoir-faire** plus que d'un savoir. Savoir se lier à une communauté, apprendre sa langue, choisir qui interroger, tenir ses notes, distinguer ce qui se dit de ce qui se fait : rien de cela ne tient dans un manuel.",
        },
        {
          b: "p",
          t: "Michael Polanyi a appelé **connaissance tacite** (*The Tacit Dimension*, 1966) cette part du savoir qu'on possède sans pouvoir la dire entièrement, et qui se transmet par l'imitation d'un maître plus que par des règles. Elle rejoint l'idée de Kuhn (voir « Paradigmes, incommensurabilité et choix des théories ») que la science s'apprend par des exemples. L'enseignement de l'anthropologie en est une démonstration en acte : la discipline dépend, pour se reproduire, d'un compagnonnage dont les universités de masse ont de plus en plus de mal à offrir les conditions.",
        },
        { b: "h", t: "Des maîtres, des aires, des écoles" },
        {
          b: "cartes",
          items: [
            { titre: "Royaume-Uni : des écoles liées à des maîtres", t: "Des écoles fortement associées à des professeurs-leaders et à leurs terrains : Edward Evans-Pritchard à Oxford, Meyer Fortes et Edmund Leach à Cambridge, Max Gluckman à Manchester. Un courant se reconnaît à un maître, un terrain, une problématique." },
            { titre: "Pays-Bas : la spécialisation par aires", t: "Leiden pour l'Afrique noire et l'Indonésie, Amsterdam pour l'Europe, la Méditerranée, l'Asie du Sud-Est et la linguistique, Utrecht pour l'Amérique latine, Nimègue pour le Pacifique et l'anthropologie économique." },
            { titre: "France et RFA : des enseignements plus interchangeables", t: "Des enseignements moins différenciés d'un lieu à l'autre, spécialisés par la personnalité des professeurs. En France, l'enseignement général est donné dans les universités, et l'enseignement de la pratique de recherche est concentré à Paris, dans des établissements spécialisés." },
          ],
        },
        {
          b: "p",
          t: "Le cas de l'anthropologie montre comment une **école** se fabrique : un maître, des disciples qui retournent sur le même terrain, un vocabulaire commun. Le risque est la chapelle, où l'on cite les siens et ignore les autres ; l'avantage, la cumulativité : des enquêtes comparables sur des aires voisines permettent de tester des hypothèses. L'article note aussi que l'interdisciplinarité du projet pédagogique se développe (sauf en RFA) : des enseignants de disciplines différentes donnent des cours (Royaume-Uni), l'anthropologie se mêle aux sciences sociales (Pays-Bas), et en France la tradition durkheimienne et maussienne fonde l'association avec la sociologie, justifiée aussi par la faiblesse des débouchés propres de l'anthropologie.",
        },
        { b: "h", t: "Les livres et les modes" },
        {
          b: "p",
          t: "La littérature disponible détermine l'enseignement. En France, des traductions et des éditions de poche de Malinowski, d'Evans-Pritchard et d'anthropologues américains vulgarisent leurs thèses ; l'enseignement de spécialité n'atteindra le plus grand nombre qu'avec l'édition bon marché rassemblant des articles. Une théorie devient une référence commune quand elle est **accessible**, traduite, et peu coûteuse : l'histoire du matériel pédagogique est une partie de l'histoire de la discipline.",
        },
        {
          b: "p",
          t: "Les modes, ensuite, rythment les terrains. En France : vogue africaine (1950-1965), puis Indiens d'Amérique du Sud, puis exaltation des terroirs français vers 1970. Au Royaume-Uni (J. S. Eades) : dans les années 1960, études monographiques d'une ethnie rurale d'un pays colonisé, dans un « présent ethnographique » ; vers 1970, approche dynamique (Gluckman) et influence marxiste, étude du changement social, des sociétés complexes, des migrations de travail ; dans les années 1980, anthropologie associée au développement et à l'interdisciplinarité (économie, histoire, science politique). En RFA et en Autriche, l'influence prolongée du diffusionnisme a étouffé d'autres tendances ; on lui doit aussi l'ethnosociologie de Richard Thurnwald et de Wilhelm Mühlmann.",
        },
        {
          b: "def",
          titre: "diffusionnisme",
          t: "École d'anthropologie qui explique les ressemblances entre cultures par la **diffusion** d'éléments à partir de foyers de création, plutôt que par l'évolution parallèle de stades ou l'invention indépendante. Sa version germanophone, la *Kulturkreislehre* (théorie des cercles culturels, Fritz Graebner, Wilhelm Schmidt), range les cultures en cercles reconstitués par la distribution des traits ; la *Kulturmorphologie* (Leo Frobenius) et l'école ethnohistorique (*ethnohistorische Schule*) en sont proches. Opposé à l'évolutionnisme, il partage avec lui l'ambition de reconstituer l'histoire de peuples sans documents.",
        },
        {
          b: "p",
          t: "Qu'une mode règle le choix des terrains est un fait de sociologie de la connaissance. Philosophiquement, il oblige à se demander si la succession des modes est un **progrès** (chaque génération corrige la précédente, la discipline accumule) ou un **mouvement sans direction** (chaque génération déplace l'attention). La discussion générale est dans « Progrès, vérisimilitude et démonstration dialectique ». On voit ici qu'une partie de ces changements dépend de facteurs externes (la décolonisation, la crise économique, la recherche de développement), non de réfutations.",
        },
        { b: "h", t: "Le piège du théoricisme" },
        {
          b: "p",
          t: "Les rapports signalent un excès de théorie détachée de l'expérience de terrain, en RFA, en Belgique et en France. L'étudiant, selon Doutreloux, a du mal à percevoir « le donné concret dans sa réalité banale, diversifiée et même disparate », alors qu'il est « bourré de concepts et de théories ». L'école marxiste française théorise les formations précapitalistes et le « mode de production asiatique » (on pense aux travaux de Maurice Godelier et de Claude Meillassoux) ; et l'on observe un retour de l'ethnographie descriptive avec l'ethnologie locale.",
        },
        {
          b: "def",
          titre: "théoricisme",
          t: "Travers qui consiste à appliquer des grilles de lecture, des concepts et des théories à des données qu'on n'a pas rencontrées ou qu'on ne regarde plus : la théorie remplace l'observation au lieu de la guider. Il s'oppose à l'**empirisme naïf** (accumuler des descriptions sans question) et à la bonne pratique, où concept et terrain se corrigent mutuellement.",
        },
        {
          b: "p",
          t: "Le piège est d'autant plus tentant que toute observation est chargée de théorie (voir « Faillibilisme et histoire des réfutations ») : il serait faux d'opposer des faits purs à des théories. La différence est celle du **contrôle** : une théorie est saine quand elle peut être contredite par ce qu'on trouve sur le terrain, et malsaine quand on la maintient en ne regardant que ce qui la confirme. Une formation qui donne beaucoup de concepts et de grilles ne garantit donc pas la perception du concret ; elle peut même la gêner.",
        },
        {
          b: "retenir",
          t: [
            "Le terrain est un savoir-faire : il se transmet par compagnonnage, ce que les universités de masse favorisent mal.",
            "Une école d'anthropologie se reconnaît à un maître, un terrain et une problématique ; sa force est la cumulativité, son risque la chapelle.",
            "La disponibilité des livres (traductions, éditions de poche) détermine ce qui s'enseigne.",
            "Les modes de terrain dépendent de facteurs externes (décolonisation, crise, développement) autant que de débats internes.",
            "Le théoricisme remplace l'observation par la grille ; la bonne pratique est celle où la théorie peut être contredite par le terrain.",
          ],
        },
      ],
    },
    {
      id: "tradition-islamique",
      titre: "Institutions du savoir en terre d'islam, et l'islamisation du savoir",
      blocs: [
        {
          b: "p",
          t: "La grille de questions du début du chapitre (qui finance, qui forme, qui évalue, qui emploie) s'applique à toute tradition savante. La tradition islamique a bâti, bien avant les instituts indiens et les départements d'anthropologie, des institutions de transmission que les épistémologues du savoir ne peuvent ignorer, et elle a connu ses propres enquêtes sur d'autres peuples et ses propres débats sur la dépendance intellectuelle. Cette section n'est pas une apologie : elle regarde ce que ces faits apprennent sur la connaissance, et ce qu'ils obligent à examiner honnêtement.",
        },
        { b: "h", t: "Qui finance, qui forme, qui certifie : waqf, madrasa, ijāza" },
        {
          b: "cartes",
          items: [
            { titre: "Le waqf : un financement affecté", t: "Le **waqf** (pluriel *awqāf*) est une dotation pieuse : un bien dont l'usufruit est affecté de façon durable à une fin pieuse (mosquée, école, bibliothèque, hôpital) et ne peut plus être vendu ni hérité. Il a permis de rémunérer des maîtres et de soutenir des étudiants en dehors de la trésorerie du prince, ce qui est une garantie d'autonomie. Mais les fondateurs étaient souvent des princes, des vizirs ou des notables, et les biens pouvaient être détournés : l'autonomie était réelle, jamais acquise." },
            { titre: "La madrasa : un collège de droit", t: "La **madrasa** est un collège où l'on enseigne les sciences religieuses, au premier chef le droit (*fiqh*). Les madrasas Niẓāmiyya, fondées par le vizir seldjoukide Niẓām al-Mulk à partir des années 1060, en sont le grand exemple ; à Bagdad, al-Ghazālī y enseigne à partir de 1091. Une lecture courante y voit aussi un outil des pouvoirs : former des juristes sûrs et soutenir une doctrine (ici le sunnisme shāfiʿite et ashʿarite) face à des courants rivaux. C'est la même question que celle des instituts indiens : qui finance oriente, sans pour autant décider de la valeur de ce qui s'enseigne." },
            { titre: "L'ijāza : une certification par chaîne", t: "L'**ijāza** est l'autorisation donnée par un maître à un élève de transmettre un texte ou d'enseigner. Elle atteste la personne et sa place dans une chaîne de transmission (*isnād*), non l'appartenance à une corporation : selon George Makdisi (*The Rise of Colleges*, 1981), la licence d'enseigner et de donner des consultations juridiques est délivrée personnellement par un maître, alors que le grade des universités chrétiennes est conféré par un corps. C'est un modèle d'évaluation par les pairs sans organe central, à rapprocher des remarques sur l'ICSSR." },
          ],
        },
        {
          b: "p",
          t: "La pédagogie y est aussi une question d'épistémologie. Le droit s'enseigne par cas (*masāʾil*, « questions ») et par la disputation (*munāẓara*) : c'est, mille ans avant les écoles de gestion, un enseignement par les cas, avec ses vertus (le savoir naît de l'exemple discuté) et ses limites (le risque de la casuistique sans principes). Ibn Khaldūn (1332-1406), dans la *Muqaddima* (1377), consacre des pages à la manière d'enseigner : il critique la multiplication des abrégés qui fatiguent l'étudiant, recommande un enseignement par reprises successives, du simple au détaillé, déconseille la dureté envers les élèves et vante les voyages (*riḥla*) pour rencontrer des maîtres. La thèse de Lombard, qu'une discipline se perpétue par sa pédagogie, est déjà la sienne. Sa science de la société (*ʿilm al-ʿumrān*) est traitée dans « Individualisme et holisme, explication et compréhension, valeurs » et dans « Savoir et pouvoir : marchandisation, idéologie, discours ».",
        },
        { b: "h", t: "Al-Bīrūnī et l'enquête sur l'Inde" },
        {
          b: "p",
          t: "Un cas où la tradition islamique rencontre directement le sujet du chapitre : le *Taḥqīq mā li-l-Hind* (« la vérification de ce que dit l'Inde »), achevé vers 1030 par al-Bīrūnī (973-après 1048), astronome et savant qui a vécu à la cour de Maḥmūd de Ghazna, dont les campagnes ouvrirent le nord-ouest de l'Inde. L'ouvrage décrit les sciences, les religions, les mœurs et les calendriers de l'Inde, d'après les textes sanskrits que l'auteur a lus après avoir appris la langue.",
        },
        {
          b: "p",
          t: "Al-Bīrūnī énonce lui-même des principes de méthode que l'on retrouve chez les anthropologues : exposer les doctrines des Indiens telles que les présentent leurs livres, sans polémique, en les comparant à des idées grecques ou musulmanes ; avouer les obstacles (la langue, la distance des usages, la méfiance des savants indiens, que les raids de Maḥmūd avaient dispersés et rendus hostiles aux musulmans). Beaucoup en font un précurseur de l'anthropologie comparative ; l'étiquette est discutée, parce qu'elle projette sur un savant du XIe siècle les catégories d'une discipline du XXe, mais elle souligne la parenté des problèmes.",
        },
        {
          b: "p",
          t: "Pour notre chapitre, le cas est un contrepoint. L'œuvre naît, comme l'ethnologie coloniale, dans un contexte de conquête ; et pourtant on la juge sur des critères internes : les sources sont-elles lues dans leur langue, les exposés sont-ils fidèles, les comparaisons mesurées ? L'origine éclaire les conditions de l'enquête (qui a pu écrire, et sous quelle protection) sans trancher la valeur du résultat. C'est la leçon de la distinction entre genèse et validité, appliquée à un savant musulman.",
        },
        { b: "h", t: "Les textes sur la diversité des peuples" },
        {
          b: "p",
          t: "Deux versets sont souvent invoqués par les musulmans à propos de la connaissance des autres sociétés. Ils ne fondent pas à eux seuls une science, et ils ne la condamnent pas : ils posent que la diversité des peuples est voulue et que la connaissance mutuelle est un but.",
        },
        {
          b: "liste",
          items: [
            "Coran 49:13 : « Ô hommes ! Nous vous avons créés d'un mâle et d'une femelle, et Nous avons fait de vous des peuples et des tribus, afin que vous vous connaissiez les uns les autres. Le plus noble d'entre vous auprès de Dieu est le plus pieux. Dieu est Omniscient et Parfaitement Informé. » (Le texte arabe de ce verset est donné dans le chapitre « La langue, fait social et historique (linguistique) ».)",
            "Coran 30:22 : « Parmi Ses signes : la création des cieux et de la terre, et la diversité de vos langues et de vos couleurs. Il y a en cela des signes pour ceux qui savent. » (Arabe : même chapitre « La langue, fait social et historique (linguistique) ».)",
          ],
        },
        {
          b: "p",
          t: "Dans la première, *taʿāruf* (se connaître les uns les autres) est donné comme finalité de la diversité, et la seconde partie du verset ôte à la généalogie tout titre de supériorité (le critère est la *taqwā*). Dans la seconde, la diversité des langues et des couleurs est un signe pour « ceux qui savent » (*li-l-ʿālimīn*). Les exégètes détaillent le sens de chaque mot ; ce qu'on retient ici est limité : le texte rend légitime, et même louable, l'étude des peuples, mais il n'enseigne pas une méthode, qui doit se juger sur ses preuves.",
        },
        { b: "h", t: "L'islamisation du savoir : un cas de recherche endogène" },
        {
          b: "p",
          t: "Dans les années 1970 et 1980, des penseurs musulmans formulent, pour les sciences humaines, une version du problème de Sathyamurthy. La première Conférence mondiale sur l'éducation musulmane (La Mecque, 1977) appelle à repenser les disciplines enseignées ; Syed Muhammad Naquib al-Attas (*Islam and Secularism*, 1978) soutient que le savoir moderne est porteur d'une vision séculière du monde qu'il faut identifier et écarter ; Ismāʿīl al-Fārūqī (1921-1986) publie *Islamization of Knowledge: General Principles and Workplan* (1982), éditée par l'Institut international de la pensée islamique (IIIT, fondé en 1981), un plan d'action en plusieurs étapes : maîtriser les disciplines modernes, maîtriser l'héritage islamique, puis les mettre en rapport et refondre les disciplines dans un cadre islamique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sciences humaines modernes sont nées dans un contexte (sécularisme, naturalisme) dont elles portent les présupposés.",
            "Une société musulmane qui les adopte sans examen en reproduit les présupposés.",
            "Donc il faut les réexaminer et les refondre à partir de catégories issues de la révélation et de l'héritage islamique.",
          ],
        },
        {
          b: "p",
          t: "On reconnaît la structure de l'argument de la dépendance intellectuelle : la deuxième prémisse est empirique, et la conclusion n'en suit que si la première est établie pour chaque notion en cause. C'est un projet respectable quand il est une exigence d'**explicitation** : dire quels présupposés une discipline suppose, et lesquels sont essentiels ou facultatifs. Il devient fragile quand il confond l'origine d'un énoncé avec sa valeur, ou quand il remplace la mise à l'épreuve par un label.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que le projet fait bien (voir ses défenseurs)", t: "Il rappelle que le choix des problèmes engage des valeurs (le « rapport aux valeurs » de Weber, voir « Individualisme et holisme, explication et compréhension, valeurs ») : une société musulmane peut légitimement privilégier des questions que les sciences d'ailleurs négligent. Il invite à former des chercheurs maîtrisant à la fois les disciplines modernes et l'héritage savant." },
            { titre: "L'objection de Fazlur Rahman", t: "Fazlur Rahman (1919-1988), dans « Islamization of Knowledge: A Response » (1988), soutient que la connaissance n'est ni islamique ni anti-islamique : elle est bonne ou mauvaise, et le danger est de substituer des étiquettes à la production de savoir. Ce qui manque, dit-il en substance, est une pensée musulmane créatrice et rigoureuse, dans les disciplines mêmes ; elle ne se décrète pas par un programme." },
            { titre: "Un garde-fou dans la tradition", t: "Al-Ghazālī, dans *al-Munqidh min al-ḍalāl* (vers 1108), met en garde contre le défenseur de la religion qui nie des démonstrations établies (en mathématiques et en astronomie par exemple) : il nuit plus à la religion que ses ennemis, parce qu'il la fait dépendre de l'ignorance. Le critère de la preuve ne dépend pas de la provenance." },
          ],
        },
        { b: "h", t: "Ce que le débat apporte à la théologie et à l'apologétique musulmanes" },
        {
          b: "cartes",
          items: [
            { titre: "Un critère commun de discussion", t: "La tradition connaît l'éthique de la controverse (*ādāb al-baḥth wa-l-munāẓara*) : on juge les arguments, non les personnes. Appliquer ce critère aux travaux de non-musulmans, comme aux siens, protège contre le sophisme génétique, qui serait aussi dangereux pour la défense de l'islam que pour ses adversaires." },
            { titre: "Des institutions critiques", t: "Les sciences du hadith ont institué un contrôle du témoignage : la critique des transmetteurs (*jarḥ wa-taʿdīl*), la vérification des chaînes (voir « Témoignage, miracle et preuves de la prophétie en islam »). C'est une forme d'organisation du scepticisme, au sens de Merton, qui montre que la tradition sait que la fiabilité d'un savoir dépend de l'institution qui le transmet." },
            { titre: "Une exigence de réciprocité", t: "Si l'on admet que l'origine coloniale d'une enquête fait légitimement soupçonner ses silences, on doit admettre que l'origine confessionnelle ou apologétique d'une enquête musulmane appelle la même vigilance. Une apologétique qui exigerait des autres un contrôle qu'elle refuse pour elle-même perdrait sa crédibilité." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le waqf, la madrasa et l'ijāza sont des institutions de financement, de formation et de certification du savoir : on y applique la même grille qu'aux instituts indiens.",
            "L'enquête d'al-Bīrūnī sur l'Inde, née d'un contexte de conquête, se juge par ses sources, sa langue et sa fidélité, non par ses circonstances.",
            "L'islamisation du savoir est une version de l'argument de la dépendance ; sa force est l'explicitation des présupposés, sa faiblesse la confusion de l'origine et de la valeur.",
            "Les sciences du hadith sont un cas d'institution de contrôle du témoignage ; la tradition se prête donc elle-même à la grille critique du chapitre.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["cadre"], type: "qcm",
      question: "Que ne peut-on presque jamais conclure d'un fait institutionnel (un institut fondé, un financement obtenu) ?",
      options: [
        o("Que les résultats d'une science sont vrais ou faux", "Le fait institutionnel renseigne sur les conditions d'existence et l'orientation d'un savoir, pas sur sa validité : l'origine d'une théorie ne dit pas si elle est vraie.", true),
        o("Pourquoi un savoir existe dans un pays et pas dans un autre", "C'est justement ce qu'un fait institutionnel éclaire le mieux : budgets, dates et archives permettent de le vérifier.", false),
        o("Quels sujets une institution rend faciles à étudier", "L'orientation est le deuxième niveau : l'institution rend certaines questions faciles et d'autres coûteuses, ce que l'on peut établir cas par cas.", false),
        o("Qui forme les chercheurs d'une discipline", "C'est une donnée institutionnelle directement observable (cursus, diplômes, écoles).", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["colonial"], type: "vraifaux",
      affirmation: "Un chercheur qui adhère au nationalisme n'est pas influencé par les cadres conceptuels coloniaux.",
      juste: false,
      pourquoi: "Faux : sa formation lui transmet des concepts et des modèles venus d'ailleurs. Sathyamurthy y voit une dissociation entre préférences psychologiques et formation intellectuelle.",
    },
    {
      id: "e3", niveau: 1, notions: ["colonial"], type: "qcm",
      question: "Que veut dire « recherche endogène » ?",
      options: [
        o("Une recherche qui part des problèmes et des ressources intellectuelles de la société étudiée", "C'est la définition retenue : elle s'oppose à l'imitation mécanique de problématiques nées ailleurs.", true),
        o("Une recherche financée uniquement par l'État", "Le financement n'entre pas dans la définition : une recherche endogène peut être financée de bien des façons.", false),
        o("Une recherche qui refuse toute théorie venue de l'étranger", "L'endogène n'exclut pas l'emprunt : on peut importer une théorie et l'adapter ; ce qui compte est l'adéquation à la réalité étudiée.", false),
        o("Une recherche faite par des chercheurs nés dans le pays", "La nationalité du chercheur n'est pas le critère : un chercheur du pays peut reproduire un cadre étranger.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["carte"], type: "nombre",
      question: "Combien de sortes d'institutions de recherche sur le développement la typologie de Sathyamurthy distingue-t-elle (administration, gestion, centres d'études du développement, nouveaux modèles) ?",
      reponse: 4,
      pourquoi: "Les quatre cases sont : académies et instituts d'administration, instituts de gestion, premiers centres d'études du développement et de recherche en sciences sociales, centres consacrés à de nouveaux modèles de développement.",
    },
    {
      id: "e5", niveau: 1, notions: ["technique"], type: "vraifaux",
      affirmation: "Les Indian Institutes of Technology enseignent exclusivement les sciences de l'ingénieur.",
      juste: false,
      pourquoi: "Faux : ils accordent une place aux sciences humaines et aux aspects socio-économiques de la modernisation, avec des départements de haut niveau et des recherches sur les répercussions sociales du développement technique.",
    },
    {
      id: "e6", niveau: 1, notions: ["hierarchie"], type: "qcm",
      question: "Que reproche Sathyamurthy à la première phase (1947-1960) de la recherche indienne ?",
      options: [
        o("Une importance démesurée de l'économie, au détriment de l'interdisciplinarité et de l'équilibre du développement", "C'est le reproche central : l'économie, « reine des sciences sociales » pour les dirigeants, éclipse les autres disciplines.", true),
        o("L'absence totale de recherche empirique", "Il existait des études empiriques (par exemple sur l'agriculture) et des travaux sur l'industrialisation qui ont nourri le Plan de Bombay.", false),
        o("Une trop grande place de la sociologie", "La sociologie était, au contraire, faible et naissante.", false),
        o("L'interdiction de la recherche étrangère", "L'article ne dit rien de tel pour cette phase.", false),
      ],
    },
    {
      id: "e7", niveau: 1, notions: ["interdisciplinarite"], type: "vraifaux",
      affirmation: "Un centre de recherche qui réunit plusieurs disciplines sous un même toit pratique, par là même, l'interdisciplinarité.",
      juste: false,
      pourquoi: "Faux : réunir des disciplines pour étudier ensemble des problèmes est de l'interdisciplinarité intégrative ; héberger des disciplines qui travaillent chacune pour soi est seulement un voisinage.",
    },
    {
      id: "e8", niveau: 1, notions: ["nom-anthropologie"], type: "qcm",
      question: "Pourquoi les pays anglo-saxons ont-ils abandonné le mot « ethnologie » ?",
      options: [
        o("Parce qu'il était lié à l'évolutionnisme et à l'histoire conjecturale", "C'est la raison donnée : l'ethnologie ancienne reconstituait des stades sans documents, ce que le travail de terrain a discrédité.", true),
        o("Parce qu'il désignait uniquement l'étude des langues", "Le mot ne désigne pas la linguistique.", false),
        o("Parce que les colonies avaient disparu", "L'abandon du mot est lié à un changement de méthode, non à la fin de la colonisation.", false),
        o("Parce qu'il était réservé à l'anthropologie physique", "L'anthropologie physique est une autre branche ; elle n'explique pas l'abandon du mot.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["autonomie"], type: "qcm",
      question: "Parmi les trois mécanismes par lesquels un financeur agit (agenda, accès, conclusion), lequel est le plus courant et le plus difficile à voir ?",
      options: [
        o("L'agenda : rendre certains sujets faciles et d'autres coûteux", "C'est le plus répandu : on ne voit pas les questions qui n'ont pas été posées.", true),
        o("La conclusion : imposer un résultat", "Plus grave mais moins fréquent, et la communauté scientifique sait mieux le traquer.", false),
        o("L'accès : ouvrir ou fermer le terrain", "Il existe, mais il se voit plus facilement : un refus d'accès est un événement.", false),
        o("Aucun : un financeur n'a aucune action sur la recherche", "Aucun financement n'est sans effet ; l'enjeu est de le rendre visible.", false),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["autonomie"], type: "qcm",
      question: "Quelle question soulève la remise gratuite à l'Université du Michigan des données recueillies par le NICD ?",
      options: [
        o("La propriété et le contrôle des données nationales par un pays tiers", "C'est la question de la souveraineté sur les données scientifiques, opposée à l'idéal de circulation du savoir.", true),
        o("La qualité du papier utilisé pour l'archivage", "Sans rapport avec l'affaire.", false),
        o("L'interdiction de toute enquête rurale", "Le problème n'est pas l'enquête, mais le sort de ses données.", false),
        o("Le droit des étudiants à voyager", "L'affaire ne porte pas sur la mobilité des étudiants.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["autonomie"], type: "vraifaux",
      affirmation: "Le projet Camelot est un programme financé par la CIA et révélé en 1967.",
      juste: false,
      pourquoi: "Faux : Camelot est un projet de l'armée américaine, lancé en 1964, révélé au Chili puis annulé en 1965. Les révélations de 1967 concernent des fonds passés par la CIA à des organisations privées : deux affaires distinctes.",
    },
    {
      id: "e12", niveau: 2, notions: ["expertise"], type: "qcm",
      question: "Pourquoi les divergences de méthode deviennent-elles facilement des conflits idéologiques dans les instituts ?",
      options: [
        o("Parce que les choix de méthodes et de théories sont liés à des valeurs et à des visions du monde", "C'est l'argument de l'article : « nationalistes » contre « pro-américains », « marxistes » contre « fonctionnalistes ».", true),
        o("Parce que les méthodes sont toutes équivalentes", "Elles ne le sont pas ; le conflit vient du lien avec des visions du monde, non de leur équivalence.", false),
        o("Parce que les instituts n'ont aucun financement", "Les instituts décrits sont au contraire financés, et c'est aussi un enjeu de rivalité.", false),
        o("Parce que les chercheurs refusent de discuter", "L'article note plutôt une tradition de tolérance qui limite les conflits ouverts.", false),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["recherche-action"], type: "qcm",
      question: "Quelle objection l'article adresse-t-il au projet Lokayan ?",
      options: [
        o("Il accorde trop d'importance aux faiseurs d'opinion et aux détenteurs du pouvoir local", "C'est l'objection : le projet, censé donner la parole à la base, s'adresse à des relais qui sont ou servent le pouvoir local.", true),
        o("Il refuse tout contact avec les mouvements de base", "Au contraire, il les cherche et les relie.", false),
        o("Il utilise exclusivement des méthodes quantitatives", "Le Lokayan est une démarche de dialogue et d'enquête de terrain.", false),
        o("Il est financé par l'État central sans limite", "Ce n'est pas l'objection formulée.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["crise"], type: "nombre",
      question: "En RFA, en 1983, il y a un enseignant pour 85 étudiants en ethnologie, contre un pour 47 en moyenne toutes disciplines. De combien d'étudiants par enseignant l'ethnologie dépasse-t-elle la moyenne ?",
      reponse: 38,
      pourquoi: "85 − 47 = 38 étudiants de plus par enseignant. Le rapport est d'environ 1,8 fois la moyenne.",
    },
    {
      id: "e15", niveau: 2, notions: ["transmission"], type: "qcm",
      question: "Pourquoi l'enseignement du terrain relève-t-il d'un savoir-faire plus que d'un savoir ?",
      options: [
        o("Parce qu'il se transmet par imitation d'un maître et par pratique, sans pouvoir se dire entièrement en règles", "C'est l'idée de connaissance tacite de Polanyi, proche de l'apprentissage par exemples chez Kuhn.", true),
        o("Parce qu'il n'a aucune valeur scientifique", "Le terrain est au cœur de la méthode anthropologique ; sa nature pratique n'enlève rien à sa valeur.", false),
        o("Parce qu'il se résume à un manuel", "C'est précisément ce qu'il ne fait pas.", false),
        o("Parce qu'il n'existe que dans les pays sans colonies", "Sans rapport : le terrain est pratiqué partout où l'on fait de l'anthropologie.", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["colonisation"], type: "qcm",
      question: "Selon l'article, pourquoi l'anthropologie a-t-elle commencé plus tôt dans les territoires britanniques que français ?",
      options: [
        o("Parce que l'administration indirecte exigeait de connaître les coutumes locales, alors que l'assimilation française rendait cette étude moins urgente", "C'est la thèse : l'information sur les coutumes est un besoin de gouvernement quand on gouverne par les chefs locaux.", true),
        o("Parce que les Britanniques avaient moins de colonies", "L'inverse : les deux puissances en avaient beaucoup, et la différence tient au mode de gouvernement.", false),
        o("Parce que les universités françaises refusaient l'anthropologie", "L'article ne dit rien de tel : il s'agit de la politique coloniale, non du refus universitaire.", false),
        o("Parce que les colonies françaises n'avaient pas de coutumes", "Affirmation absurde : toutes les sociétés ont des coutumes ; la question est de savoir si le pouvoir en a besoin.", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["tradition-islamique"], type: "qcm",
      question: "Qu'est-ce qu'un waqf ?",
      options: [
        o("Une dotation pieuse, bien affecté de façon durable à une fin pieuse, qui ne peut plus être vendu ni hérité", "C'est la définition ; le waqf finançait mosquées, écoles, bibliothèques et soutenait maîtres et étudiants.", true),
        o("Un diplôme délivré par un collège", "Le diplôme personnel est l'ijāza, non le waqf.", false),
        o("Une méthode de disputation", "La disputation s'appelle munāẓara.", false),
        o("Un voyage pour rencontrer un maître", "Ce voyage s'appelle riḥla.", false),
      ],
    },
    {
      id: "e18", niveau: 2, notions: ["carte"], type: "qcm",
      question: "Quel centre, fondé en 1963 sous la direction de Rajni Kothari, est présenté comme le premier centre d'étude intégrée du développement ?",
      options: [
        o("Le CSDS (Centre for the Study of Developing Societies)", "Il étudiait la participation politique, la sociologie rurale, la psychologie culturelle, etc., d'abord avec une approche behavioriste.", true),
        o("L'IIAS de Shimla", "L'IIAS est un institut d'études avancées commencé en 1965.", false),
        o("La JNU", "La JNU est une université nationale d'excellence.", false),
        o("L'ICSSR", "L'ICSSR est un organe de coordination et de financement, pas un centre de recherche de ce type.", false),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["autonomie"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "p : un institut reçoit un financement étranger ; q : ses sujets de recherche sont orientés. On sait que si p alors q, et l'on constate q. Peut-on conclure p ? Si l'argument n'est pas valide, donne un contre-exemple.",
    },
    {
      id: "e20", niveau: 3, notions: ["pedagogie"], type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "p : une formation reproduit le modèle colonial ; q : elle fabrique des « petits sahibs ». Si p alors q, et l'on constate que la formation ne fabrique pas de « petits sahibs ». Peut-on conclure que ce n'est pas le modèle colonial ?",
    },
    {
      id: "e21", niveau: 3, notions: ["interdisciplinarite"], type: "formaliser",
      phrase: "Un centre n'est interdisciplinaire que si ses disciplines étudient ensemble un problème commun.",
      dictionnaire: { p: "le centre est interdisciplinaire", q: "ses disciplines étudient ensemble un problème commun" },
      attendue: "p → q",
    },
    {
      id: "e22", niveau: 3, notions: ["crise"], type: "formaliser",
      phrase: "Si une discipline se définit par son objet et que cet objet disparaît, alors elle disparaît.",
      dictionnaire: { p: "la discipline se définit par son objet", q: "l'objet disparaît", r: "la discipline disparaît" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e23", niveau: 3, notions: ["hierarchie"], type: "qcm",
      question: "Pourquoi les premiers centres d'études du développement étaient-ils surtout économiques, selon Sathyamurthy ?",
      options: [
        o("Ils privilégiaient les facteurs mesurables, donc les études économiques chiffrées", "C'est le biais du mesurable : ce qui se mesure s'étudie d'abord, même si l'explication dépend de facteurs sociaux et politiques non chiffrés.", true),
        o("Parce que les chercheurs refusaient la sociologie par principe", "Le texte parle d'une modestie intellectuelle, non d'un refus de principe.", false),
        o("Parce que l'économie est démontrée supérieure aux autres sciences", "Il ne le soutient pas : il critique justement l'économisme.", false),
        o("Parce qu'il n'existait pas de statisticiens", "Au contraire : l'Inde avait une école statistique de rang mondial.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["technique"], type: "qcm",
      question: "Pourquoi, selon l'article, la réussite des IIT a-t-elle coûté cher à l'Inde ?",
      options: [
        o("Les diplômés, ne trouvant pas d'emplois adaptés, émigraient vers l'Europe occidentale et l'Amérique du Nord", "C'est le coût net : une réussite qualitative accompagnée d'une perte financière et d'une perte de cadres qualifiés.", true),
        o("Les diplômés étaient trop peu nombreux", "Le problème est inverse : leur nombre dépasse la capacité d'emploi.", false),
        o("Les IIT enseignaient uniquement les humanités", "Les IIT sont des écoles techniques qui accordent aussi une place aux humanités.", false),
        o("Les diplômés refusaient tous de travailler", "L'article ne dit rien de tel.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["pedagogie"], type: "qcm",
      question: "Pourquoi ne retient-on pas telle quelle l'attribution de l'article, qui donne la pédagogie des principes à l'IIM d'Ahmedabad (« calqué sur Harvard ») et celle des cas à Calcutta ?",
      options: [
        o("Parce que la Harvard Business School est précisément le berceau de la méthode des cas", "La répartition proposée est donc douteuse ; ce qui compte est la distinction des deux pédagogies, non leur attribution.", true),
        o("Parce que la méthode des cas n'existe pas", "Elle existe : l'étudiant analyse des situations réelles pour en dégager des régularités.", false),
        o("Parce que les IIM n'ont jamais eu de lien avec des écoles étrangères", "Les liens avec Harvard et le MIT sont attestés ; c'est l'attribution des méthodes qui pose problème.", false),
        o("Parce que l'enseignement par principes est inductif", "L'enseignement par principes est plutôt déductif ; l'induction est du côté des cas.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["colonisation"], type: "vraifaux",
      affirmation: "L'ethnologie française a précédé l'ethnologie britannique dans les colonies parce que la France pratiquait l'administration indirecte.",
      juste: false,
      pourquoi: "Faux : c'est l'inverse. L'article associe l'administration indirecte (qui gouverne par les coutumes locales et doit les connaître) au Royaume-Uni, et la politique assimilationniste à la France, qui rendait l'étude des organisations sociales moins urgente.",
    },
    {
      id: "e27", niveau: 3, notions: ["nom-anthropologie"], type: "qcm",
      question: "Qu'appelle-t-on le « présent ethnographique » ?",
      options: [
        o("La description d'une société comme si elle était figée dans un temps unique", "Les monographies des années 1960 décrivaient une ethnie rurale dans un présent sans histoire ; Fabian y voit un déni de co-temporalité.", true),
        o("Le moment où l'enquêteur arrive sur le terrain", "Ce n'est pas le sens du terme.", false),
        o("Un cadeau offert aux enquêtés", "Le mot ne désigne pas un don.", false),
        o("La méthode qui consiste à interroger des témoins vivants uniquement", "Le terme concerne le temps de la description, non le choix des témoins.", false),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["tradition-islamique"], type: "qcm",
      question: "Que certifie l'ijāza ?",
      options: [
        o("L'autorisation donnée par un maître à un élève de transmettre un texte ou d'enseigner, dans une chaîne de transmission", "C'est une certification personnelle, qui place l'élève dans une chaîne (isnād), à la différence d'un grade conféré par un corps.", true),
        o("L'appartenance à une corporation universitaire", "C'est ce que Makdisi oppose à l'ijāza : le grade des universités chrétiennes est conféré par un corps.", false),
        o("La propriété d'un bien affecté à une fin pieuse", "C'est le waqf.", false),
        o("La traduction d'un texte sanskrit", "Aucun rapport.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["pedagogie", "cadre"], type: "qcm",
      question: "Sathyamurthy infère de l'ampleur des ressources consacrées à la formation de gestionnaires que l'État indien repose sur un système de classes. Quel est le statut de cet argument ?",
      options: [
        o("Un argument d'indice : plausible, mais non démonstratif, car il suppose que la répartition des moyens révèle la finalité plutôt qu'une contrainte", "On pourrait aussi bien expliquer cette répartition par une pénurie de gestionnaires ; il faut écarter les explications concurrentes.", true),
        o("Une démonstration déductive rigoureuse", "Les prémisses portent sur des faits de répartition ; la conclusion sur une finalité : le passage n'est pas déductif.", false),
        o("Un sophisme génétique", "Le sophisme génétique conclut de l'origine à la fausseté ; ici on infère une finalité d'un emploi des moyens.", false),
        o("Une simple tautologie", "L'énoncé n'est pas vrai par la forme seule : il avance une thèse empirique.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["colonial"], type: "qcm",
      question: "L'argument de la dépendance intellectuelle est valide si l'on admet ses prémisses. Où réside donc sa faiblesse éventuelle ?",
      options: [
        o("Dans la prémisse empirique selon laquelle les outils conceptuels portent leurs présupposés, plausible pour les notions riches, moins pour les techniques", "La validité formelle n'est pas en cause ; c'est la vérité de la deuxième prémisse qu'il faut établir notion par notion.", true),
        o("Dans le fait qu'il utilise un modus ponens", "Le modus ponens est une forme valide.", false),
        o("Dans le fait que l'Inde ait été colonisée", "Le fait historique n'est pas contesté ; il est le contexte de l'argument.", false),
        o("Dans l'absence de toute conclusion", "L'argument a une conclusion : les choix de développement reproduisent le modèle étranger.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["recherche-action"], type: "vraifaux",
      affirmation: "D'après D. L. Sheth, les mouvements de base sont par nature progressistes.",
      juste: false,
      pourquoi: "Faux : Sheth avertit que les déceptions vécues par les pays pauvres peuvent engendrer des mouvements rétrogrades ou chauvins de type fasciste, qui coexistent avec les mouvements démocratiques. L'origine populaire n'est pas un critère de vérité ni de progrès.",
    },
    {
      id: "e32", niveau: 4, notions: ["autonomie", "expertise"], type: "qcm",
      question: "Que montre le cas du GIDS de Lucknow, menacé après l'état d'urgence par le gouvernement Janata mais finalement sauvé ?",
      options: [
        o("Que l'indépendance d'un institut se défend par la crédibilité : un directeur sans attache partisane et des alliés dans l'appareil d'État", "Le GIDS survit grâce à un directeur sans lien partisan et au soutien de hauts fonctionnaires.", true),
        o("Qu'un institut de recherche ne peut jamais être menacé", "Le cas montre l'inverse : un changement de gouvernement peut menacer un institut.", false),
        o("Que la recherche doit être financée par des fonds étrangers", "Le cas ne soutient pas cela.", false),
        o("Qu'il faut supprimer tout lien avec les fonctionnaires", "Le soutien de hauts fonctionnaires est justement ce qui le sauve.", false),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["interdisciplinarite"], type: "qcm",
      question: "Que veut dire, dans l'article, la « modestie intellectuelle » des fondateurs de centres pour expliquer la prééminence persistante de l'économie ?",
      options: [
        o("Ils ne veulent pas faire en amateurs d'autres sciences sociales et préfèrent la rigueur dans une science sociale relativement concrète", "L'interdisciplinarité suppose des disciplines maîtrisées : l'amateurisme est un risque.", true),
        o("Ils pensent que l'économie est supérieure par essence", "Ce serait l'économisme, que l'article critique.", false),
        o("Ils ignorent l'existence d'autres sciences sociales", "Ils les connaissent ; ils refusent de les pratiquer superficiellement.", false),
        o("Ils manquent de financement pour recruter des sociologues", "L'argument avancé n'est pas financier.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["crise"], type: "qcm",
      question: "Quel risque court une discipline qu'on définit uniquement par sa méthode (et non par son objet) quand son objet traditionnel disparaît ?",
      options: [
        o("Se diluer dans les disciplines voisines, qui empruntent ses techniques", "La méthode survit à l'objet, mais cesse d'être spécifique si d'autres l'adoptent.", true),
        o("Disparaître nécessairement avec l'objet", "C'est le risque de la définition par l'objet, non par la méthode.", false),
        o("Devenir une discipline quantitative", "Rien n'y conduit en soi.", false),
        o("Perdre tout lien avec le terrain", "Si la méthode est le terrain, elle le garde.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["transmission"], type: "qcm",
      question: "Pourquoi une formation riche en concepts et en grilles de lecture ne garantit-elle pas que l'étudiant perçoive le concret ?",
      options: [
        o("Parce que, sans contrôle par le terrain, la théorie remplace l'observation au lieu de la guider (théoricisme)", "Une théorie est saine quand le terrain peut la contredire ; sinon elle ne retient que ce qui la confirme.", true),
        o("Parce que les faits sont indépendants de toute théorie", "L'observation est chargée de théorie ; le problème n'est pas l'existence de la théorie, mais son absence de contrôle.", false),
        o("Parce que les concepts sont toujours faux", "Ils peuvent être justes ; c'est leur usage sans contrôle qui pose problème.", false),
        o("Parce que le terrain n'a aucune valeur scientifique", "Le terrain est la source du contrôle.", false),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["tradition-islamique"], type: "qcm",
      question: "Que montre le cas d'al-Bīrūnī et de son enquête sur l'Inde (vers 1030) pour la distinction entre genèse et validité ?",
      options: [
        o("Que l'œuvre, née dans un contexte de conquête, se juge sur ses sources, sa langue et sa fidélité plutôt que sur ses circonstances", "L'origine éclaire les conditions de l'enquête sans trancher la valeur du résultat.", true),
        o("Que toute enquête née d'une conquête est fausse", "Ce serait le sophisme génétique.", false),
        o("Que le contexte n'a aucune importance pour comprendre l'œuvre", "Le contexte éclaire les obstacles et la protection dont l'auteur bénéficie ; il ne dit rien de la vérité.", false),
        o("Que l'enquête est la première anthropologie au sens moderne", "L'étiquette est discutée parce qu'elle projette les catégories d'une discipline moderne sur un savant du XIe siècle.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["colonisation"], type: "qcm",
      question: "On soutient que l'anthropologie occidentale s'est développée surtout dans des pays qui avaient des colonies. À quel niveau (conditions d'existence, orientation, validité) cette affirmation se situe-t-elle, et quel est son degré de solidité ?",
      options: [
        o("Les conditions d'existence : c'est un fait vérifiable par la géographie des chaires, des musées et des financements", "C'est le niveau le plus solide ; il ne dit rien de la validité des résultats.", true),
        o("La validité : elle prouve que les résultats sont faux", "Passer de l'origine à la fausseté est le sophisme génétique.", false),
        o("L'orientation : elle prouve que chaque monographie est biaisée", "L'orientation est plausible et se démontre cas par cas ; elle ne prouve pas que chaque monographie soit biaisée.", false),
        o("Aucun : elle n'a pas de portée épistémologique", "Elle en a : elle montre comment le besoin d'information d'un pouvoir finance et oriente un savoir.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["cadre"], type: "vraifaux",
      affirmation: "Un pays qui a créé une cinquantaine d'instituts de recherche en sciences sociales prouve par là que ses sciences sociales ont réussi.",
      juste: false,
      pourquoi: "Faux : un bilan institutionnel décrit des moyens ; il ne mesure pas des résultats. Pour évaluer la réussite, il faut un objectif, un critère et une comparaison. L'article lui-même conclut sur un bilan descriptif plus que sur une mesure.",
    },
    {
      id: "e39", niveau: 5, notions: ["autonomie"], type: "qcm",
      question: "Face à la remise de données nationales à une université étrangère, quelle solution concilie l'idéal de circulation du savoir et la souveraineté ?",
      options: [
        o("Un partage encadré : droits d'usage équilibrés, réciprocité, consentement des enquêtés, accès garanti aux chercheurs du pays", "On sépare le partage du savoir du transfert de contrôle.", true),
        o("L'interdiction absolue de toute collaboration étrangère", "Elle supprime les bénéfices du partage et enferme la recherche.", false),
        o("La remise gratuite et sans condition", "Elle crée l'asymétrie que dénoncent les spécialistes indiens.", false),
        o("La destruction des données après analyse", "Elle supprime la possibilité de contrôler les résultats par d'autres chercheurs.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["tradition-islamique", "colonial"], type: "qcm",
      question: "Une apologétique musulmane rejette une étude d'un orientaliste au seul motif qu'il écrivait dans un contexte colonial, mais accepte sans examen une étude musulmane de même nature. Quelle erreur commet-elle, au regard du chapitre ?",
      options: [
        o("Le sophisme génétique, appliqué selon deux poids deux mesures : elle refuse la réciprocité du contrôle", "Le critère juste est l'examen des arguments (sources, inférences, vérifiabilité), pour l'un comme pour l'autre ; l'origine justifie la vigilance, pas le rejet.", true),
        o("Aucune : l'origine coloniale suffit à invalider un travail", "L'origine éclaire l'orientation, mais ne décide pas de la valeur d'un travail.", false),
        o("Une erreur de forme du modus ponens", "Le problème n'est pas la forme logique de l'argument mais le critère employé.", false),
        o("Une contradiction avec le Coran", "Le chapitre ne pose pas la question en ces termes : il compare des critères d'évaluation.", false),
      ],
    },
  ],
};
