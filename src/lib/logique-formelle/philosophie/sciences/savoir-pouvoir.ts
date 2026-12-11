import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const savoirPouvoir: Chapitre = {
  id: "savoir-pouvoir",
  titre: "Savoir et pouvoir : marchandisation, idéologie, discours",
  resume:
    "Qui produit le savoir sur la société, pour qui, et à quel prix ? L'économie politique des sciences sociales de Claude Ake (valeur d'usage et valeur d'échange, demande de l'État et des classes, distorsion, développement), la critique idéologique en relations internationales (Braillard, le Club de Rome) et l'idéologie selon Habermas, Foucault et le couple savoir-pouvoir, l'institutionnalisation de la sociologie en France (Burke, Clark), la sociologie coloniale de l'islam et L'orientalisme de Said avec ses objections, les crises d'autorité, enfin la technoscience selon Milton Santos. Avec, tout au long, les deux grandes objections : l'origine d'un savoir ne décide pas de sa vérité, et une thèse qui réduit tout savoir au pouvoir s'applique à elle-même.",
  notions: [
    { id: "usage-echange", nom: "Valeur d'usage et valeur d'échange, marchandisation du savoir, produit intermédiaire (Ake)" },
    { id: "demande-offre", nom: "Demande effective et besoin social, dépendance de l'offre, aliénation et intérêt corporatif du chercheur" },
    { id: "etat-classes", nom: "L'État et les classes comme demandeurs de savoir ; caractère de classe, distorsion nécessaire et solidarité mécanique" },
    { id: "genese", nom: "Genèse et validité : l'argument génétique et le sophisme génétique appliqués aux sciences sociales" },
    { id: "ideologie", nom: "Idéologie : sens du mot, naturalisation, fonctions patente et latente, science et technique comme idéologie (Habermas)" },
    { id: "developpement", nom: "Ethnocentrisme, théories de la modernisation, théories de l'ordre et du changement" },
    { id: "reflexivite", nom: "Réflexivité et sociologie de la connaissance ; le marxisme comme négation ; évaluation de la thèse d'Ake" },
    { id: "braillard", nom: "Critique idéologique en relations internationales : théories de résolution de problèmes, analyse systémique, interdépendance, Club de Rome" },
    { id: "foucault", nom: "Foucault : pouvoir-savoir, discours, archéologie et généalogie, régime de vérité" },
    { id: "relativisme", nom: "Contingence, relativisme et autoréfutation des thèses « tout savoir est pouvoir »" },
    { id: "institutionnalisation", nom: "Institutionnalisation d'une discipline : histoire des idées contre sociologie de la connaissance, modèle de Clark, Burke et Karady" },
    { id: "coloniale", nom: "Sociologie coloniale de l'islam : Bureaux arabes, stéréotypes, École d'Alger" },
    { id: "said", nom: "L'orientalisme comme discours (Said) : essentialisme, hypostase, savoir et domination" },
    { id: "objections-said", nom: "Objections à Said : généralisation, orientalisme négocié, critiques antérieures, discours et réalité" },
    { id: "crises", nom: "Crises d'autorité : crise réelle et querelle, controverse Mead-Freeman, première crise de l'orientalisme français" },
    { id: "technoscience", nom: "Technoscience, méthode et méthodologie, fragmentation et insularité des sciences sociales (Santos)" },
    { id: "praxis", nom: "Théorie et praxis : succès pratique et vérité, affirmation du conséquent" },
  ],
  sections: [
    {
      id: "marchandise",
      titre: "La marchandisation des sciences sociales (Ake)",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents ont demandé si les sciences sociales sont des sciences, quelles méthodes elles suivent et quelles valeurs elles engagent. Celui-ci retourne la question : qui commande ce savoir, qui le finance, qui l'utilise, et qu'est-ce que cela change à son contenu ? C'est le terrain de l'**économie politique des sciences sociales** : étudier la production du savoir social comme on étudie celle de n'importe quel bien, avec ses producteurs, ses acheteurs, ses institutions et ses intérêts. Le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » en a posé le cadre général (la science comme fait social, les critiques sociologiques, la distinction entre genèse et validité) ; on y entre ici par des cas précis.",
        },
        {
          b: "p",
          t: "Le point de départ est l'éditorial du numéro 102 (1984) de la *Revue internationale des sciences sociales* (Unesco), consacré à l'épistémologie des sciences sociales. Il annonce, à côté de l'article de Gellner, quatre études : celle de Claude Ake sur la marchandisation, celle d'Edmund Burke III sur l'institutionnalisation de la sociologie française, celle de Philippe Braillard sur les relations internationales et celle de Milton Santos sur la géographie. Ce sont elles qui structurent le chapitre ; on y ajoute les outils philosophiques qui permettent de les juger (Habermas, Foucault, Said) et leurs objections.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ake : une économie politique", t: "Le savoir social est une marchandise ; sa production dépend de la demande solvable de l'État et des classes dominantes. Question : cela le rend-il idéologique ?" },
            { titre: "Braillard : une critique idéologique", t: "Les concepts d'une discipline (système, interdépendance) véhiculent des choix de valeur que la discipline ne voit pas. Question : comment les mettre au jour sans se croire neutre ?" },
            { titre: "Foucault, Said : le discours", t: "Un savoir n'est pas seulement une représentation, c'est une pratique qui exerce un pouvoir et produit son objet. Question : où est la limite entre ce que la thèse a de fort et ce qui la ruine ?" },
            { titre: "Burke, Santos : le contexte", t: "L'histoire d'une discipline (sociologie, orientalisme, géographie) s'explique par des luttes de pouvoir et par la technoscience. Question : jusqu'où le contexte explique-t-il le contenu ?" },
          ],
        },
        {
          b: "histoire",
          titre: "Claude Ake (1939-1996)",
          t: "Politologue nigérian, théoricien du sous-développement et de la démocratie en Afrique. On retient de lui *Social Science as Imperialism* (1979, sur la théorie du développement politique) et *A Political Economy of Africa* (1981). L'article étudié ici, « Les sciences sociales comme marchandise », a paru dans le numéro 102 (1984) de la *Revue internationale des sciences sociales*, traduit de l'anglais. Sa position est celle d'un auteur de tradition marxiste : on la présente comme **sa thèse**, avec ses prémisses, et non comme un fait établi.",
        },
        { b: "h", t: "Valeur d'usage et valeur d'échange" },
        {
          b: "def",
          titre: "valeur d'usage et valeur d'échange",
          t: [
            "La **valeur d'usage** d'un bien est son utilité : ce qu'il permet de faire (se nourrir, se loger, comprendre). La **valeur d'échange** est ce qu'on en obtient sur un marché : son prix, ou la quantité d'autres biens qu'il permet d'acquérir. Marx (*Le Capital*, livre I, chapitre 1, 1867) en fait la distinction de départ de l'analyse de la marchandise ; Aristote en notait déjà l'idée en distinguant, à propos d'une chaussure, l'usage propre (la porter) et l'usage par l'échange (*Politique*, livre I).",
            "Une **marchandise** est un bien produit pour être échangé. Quand un savoir est produit pour être vendu, ou pour être acheté par un commanditaire, il devient une marchandise : son sort dépend alors de ce que le marché est prêt à payer, non de son seul intérêt pour la compréhension.",
          ],
        },
        {
          b: "ex",
          titre: "Le même rapport, deux valeurs",
          t: "Une étude sur les causes de l'exode rural a une grande valeur d'usage pour les habitants des campagnes, qui y verraient clair sur leur situation ; si personne de solvable ne la commande, elle a une faible valeur d'échange et risque de ne jamais être faite. Une étude sur la meilleure façon de segmenter une clientèle a une valeur d'échange élevée, parce qu'une entreprise la paie, quelle que soit sa contribution à la connaissance de la société.",
        },
        {
          b: "p",
          t: "La thèse d'Ake est que les sciences sociales, soumises aux lois du marché, sont dominées par la valeur d'échange plutôt que par la valeur d'usage. Elle se reconstruit en un argument en quatre temps, que l'on évaluera plus loin.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Sous le capitalisme industriel, la science est devenue une marchandise : elle se produit pour répondre à une demande effective.",
            "La demande effective de sciences sociales vient surtout de l'État et des classes dominantes.",
            "L'offre (les chercheurs, les institutions) dépend de ces demandeurs, qui la financent et lui fournissent ses moyens.",
            "Donc la production de savoir social sert surtout la domination, et sa valeur scientifique en pâtit : la recherche porte sur des questions qui n'ont guère de valeur de connaissance, et ses acquis deviennent des instruments de domination plutôt que d'élucidation.",
          ],
        },
        { b: "h", t: "La science comme force productive" },
        {
          b: "p",
          t: "Ake commence par l'histoire économique. Marx (*Le Capital*, livre I) distingue deux phases. Dans la **période manufacturière**, la force de travail humaine révolutionne la production et l'outil reste l'instrument principal. Dans l'**industrie moderne**, la machine remplace l'outil et la mécanisation devient l'élément révolutionnaire, car la science commence à dominer la production. Marx note que l'industrie moderne ne tient jamais pour définitif son mode de production : elle bouleverse sans cesse la base technique, les fonctions des travailleurs et la division du travail, alors que les modes de production antérieurs avaient une base conservatrice.",
        },
        {
          b: "p",
          t: "La concurrence entre capitaux fait des machines le pivot de la production, donc de la science un moyen d'améliorer la base technique : c'est ce qu'Ake appelle, avec Marx, un « appétit de science insatiable ». Le capital, public et privé, devient le principal consommateur de science et en influence la production. C'est la cause économique de la croissance de la science appliquée et de la recherche-développement. L'idée d'une science qui ne se donne jamais de solution ni de limite définitives et cherche toujours à se dépasser rejoint le caractère cumulatif que Gellner prête à la science moderne (voir le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société », section « Trois phases de l'humanité et science moderne »). Ake en tire la conséquence sociale que Gellner laisse de côté : le moteur de cette croissance est un intérêt de capital.",
        },
        { b: "h", t: "Le mécanisme de la marchandisation" },
        {
          b: "def",
          titre: "marchandisation du savoir",
          t: [
            "Processus par lequel la production d'un savoir répond à une demande effective et en vient à en dépendre : les conditions et la nature du produit se définissent par l'interaction de l'offre et de la demande. Dans ce cadre, le savoir a une valeur à mesure que quelqu'un est prêt à payer pour lui.",
            "Ake y distingue deux cas. La science peut être un **produit intermédiaire**, nécessaire pour produire d'autres biens (l'ingénieur, le chimiste) ; ou elle répond à la demande de consommateurs et devient directement objet d'échange. Elle est alors produite comme n'importe quel autre bien, au niveau des laboratoires, où les chercheurs fabriquent des valeurs d'échange comme des ouvriers dans une fabrique de chaussures ; au niveau des grandes sociétés, la tendance est à **internaliser** la consommation, à monopoliser certains aspects du savoir, à l'accumuler et à le thésauriser (secret, brevets, services de recherche privés).",
          ],
        },
        {
          b: "def",
          titre: "recherche fondamentale et recherche appliquée",
          t: "La **recherche fondamentale** interroge les postulats d'une pratique ou d'une théorie, sans commande précise ; la **recherche appliquée** répond à une commande : un problème d'action à résoudre. Selon Ake, les commanditaires préfèrent les recherches qui confortent leurs options et dont les résultats règlent à court terme leurs problèmes d'action ; il y a très peu de recherche fondamentale qui mette en cause les postulats de la pratique actuelle. La marchandisation menace donc d'abord la recherche fondamentale critique.",
        },
        {
          b: "rem",
          titre: "Un savoir utile peut ne pas être une marchandise",
          t: "Le mot « utilité » est ambigu. La valeur d'usage d'un savoir pour la société (comprendre ses mécanismes) n'est pas son utilité pour un commanditaire (régler son problème de gestion). La tradition islamique connaît une distinction voisine, sans en avoir le cadre économique : elle oppose la science profitable (*ʿilm nāfiʿ*) à la science qui ne profite pas, et rapporte une invocation du Prophète demandant à Dieu de le préserver d'une science qui ne profite pas (Muslim, n° 2722). La notion de profit y est celle du bénéfice moral et religieux, non celle du prix ; mais le contraste entre un savoir mesuré à son bien et un savoir mesuré à sa vente est de même nature.",
        },
        {
          b: "retenir",
          t: [
            "Valeur d'usage : l'utilité d'un savoir pour la compréhension et l'action ; valeur d'échange : ce qu'un marché en paie.",
            "Thèse d'Ake : sous le capitalisme industriel, la science devient marchandise ; pour les sciences sociales, la demande vient de l'État et des classes dominantes ; la valeur scientifique et la valeur sociale du produit en souffrent.",
            "La marchandisation menace d'abord la recherche fondamentale et critique, au profit de la recherche appliquée à court terme.",
            "C'est une thèse d'auteur (de tradition marxiste) : ses prémisses se discutent ; la suite du chapitre les examine.",
          ],
        },
      ],
    },
    {
      id: "etat-classes",
      titre: "L'État, les classes et la demande de savoir",
      blocs: [
        {
          b: "h",
          t: "Des sciences sociales nées avec le capitalisme ?",
        },
        {
          b: "p",
          t: "Pourquoi les sciences sociales sont-elles particulièrement exposées ? Ake répond par une thèse sur leur genèse. Pour constituer un prolétariat, dit-il, il a fallu arracher les masses aux rapports précapitalistes, les exproprier, les dissuader de mendier ou de voler, les persuader d'offrir leur travail comme marchandise. Il fallait aussi trouver au nouveau mode de production des représentations idéologiques adéquates. Les sciences sociales se seraient développées au rythme du capitalisme industriel et auraient contribué à le rationaliser.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le capitalisme industriel a exigé des comportements nouveaux (le travail salarié, la discipline d'usine).",
            "Il fallait des représentations de ces comportements qui les rendent intelligibles et acceptables.",
            "Donc les sciences sociales ont été produites, en partie, pour rationaliser le capitalisme.",
          ],
        },
        {
          b: "p",
          t: "C'est une thèse marxiste : on la discute comme telle. On peut lui opposer qu'une part des sciences sociales a d'autres racines (l'histoire des idées morales et politiques, la statistique des États, la réforme sociale, l'érudition) et que la conclusion, « en partie », est plus faible que ne le fait croire le ton du texte. La section sur Burke montre qu'une explication par les seuls grands intérêts économiques est elle aussi insuffisante : la sociologie française s'est imposée par un jeu de forces intellectuelles, institutionnelles et politiques plus précis.",
        },
        { b: "h", t: "Le cas de l'économie politique" },
        {
          b: "p",
          t: "L'économie politique est pour Ake l'exemple type : discipline qui permet de comprendre et de rationaliser le capitalisme, elle a d'abord paru objective et universelle, puis son caractère idéologique est devenu de plus en plus visible. Il reprend à l'historien soviétique Isaac Roubine (Rubin, *Essais sur la théorie de la valeur de Marx*, 1928, et *Histoire de la pensée économique*, 1929) l'idée d'une « phase vulgaire », à partir du milieu du XIXe siècle. Marx appelait **économie vulgaire** celle qui s'en tient à l'apparence des phénomènes, tels qu'ils se présentent à l'agent économique, sans découvrir leurs relations internes, par opposition à l'économie classique (Smith, Ricardo) qui a cherché ces relations. L'école marginaliste (Jevons, Menger, Walras, vers 1870) aurait affiné la technique en posant des questions de plus en plus étroites, peu utiles à l'intelligence, par opposition à la manipulation, du système social.",
        },
        {
          b: "piege",
          titre: "Un jugement d'auteur, pas un constat",
          t: "Ce jugement sur le marginalisme est celui d'un marxiste. Les marginalistes soutenaient au contraire fonder l'analyse sur des relations objectives (l'utilité marginale, l'équilibre) et rompre avec la théorie de la valeur-travail, que beaucoup d'économistes ont jugée inutile ou fausse. Ake ne démontre pas que la théorie est fausse : il soutient qu'elle est étroite et fonctionnelle. Ce sont deux affirmations distinctes, dont seule la seconde relève de son argument (voir plus bas la section sur l'évaluation).",
        },
        { b: "h", t: "L'État, corrélat politique du capitalisme" },
        {
          b: "p",
          t: "Ake tient l'État moderne pour un produit du capitalisme industriel, son « corrélat politique » : une forme de domination de classe médiatisée par l'échange de marchandises. Il en résulte des mécanismes institutionnels différenciés, séparés de la classe dirigeante, qui apparaissent comme une force objective « à côté de la société ». Cette thèse n'est qu'esquissée dans l'article ; on la rattache à une tradition qui va de Pachoukanis (*La théorie générale du droit et le marxisme*, 1924, l'État et le droit comme forme corrélative de la marchandise) à Gramsci (l'hégémonie, dans les *Cahiers de prison*, écrits entre 1929 et 1935). On ne la résume ici que comme position d'auteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Entretenir l'accumulation", t: "L'État consomme de la science pour entretenir les conditions de l'accumulation du capital (infrastructures, formation, statistiques, prévisions)." },
            { titre: "Arbitrer", t: "Il doit résoudre les contradictions entre fractions du capital privé, et entre celui-ci et la richesse sociale : il lui faut un savoir de l'économie et de la société pour arbitrer." },
            { titre: "Rivaliser avec le privé", t: "Il est en concurrence avec les capitaux privés, qu'il doit surpasser en équipement et en information pour garder son rôle." },
            { titre: "Rivaliser avec les autres États", t: "La mondialisation du capitalisme, les rivalités entre États-nations, les impérialismes et les luttes coloniales poussent chaque État à mobiliser un savoir de la société, des populations et des territoires." },
          ],
        },
        {
          b: "p",
          t: "Quatre moteurs de la demande étatique de science, donc : accumulation, arbitrage, rivalité avec le privé, rivalité entre États.",
        },
        { b: "h", t: "Pourquoi les sciences sociales sont un cas particulier" },
        {
          b: "p",
          t: "Leur objet est l'humain et le social : elles concernent le maintien ou la subversion de l'ordre établi. Les gouvernements ne peuvent pas courir le risque d'une production sans contrainte. Ils en maîtrisent donc les conditions, soit par des unités internes à l'appareil d'État, soit par des institutions théoriquement extérieures mais tributaires de l'exécutif (facultés, instituts universitaires). La production n'est pas destinée à la consommation de ceux qui produisent, mais à celle de l'État et des classes dominantes. Ake y voit une forme originale qui rappelle les corporations d'Ancien Régime et leur système de commandes, où producteur et consommateur ne sont pas indépendants.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'État doit contrôler le savoir qui touche à l'ordre social.",
            "Il finance et héberge la recherche sociale (universités, instituts, crédits).",
            "Donc la production de savoir social est dépendante de lui.",
          ],
        },
        {
          b: "p",
          t: "On peut ajouter un enseignement de gouvernance : qui définit le problème, et qui juge le résultat ? Selon Ake, les objets de recherche sont souvent définis par des fonctionnaires et des chefs d'entreprise qui veulent des réponses nettes à des questions limitées, et l'évaluation et la poursuite des travaux dépendent de praticiens pour qui l'avenir de la science est secondaire. Quand le juge est un praticien et non un pair, le critère de réussite devient l'utilité immédiate et non la valeur de connaissance. C'est l'inverse du contrôle intersubjectif par les pairs que les chapitres précédents ont présenté comme critère de scientificité (voir « Individualisme et holisme, explication et compréhension, valeurs », section sur Braillard et la théorie explicative).",
        },
        { b: "h", t: "L'argument de la solidarité mécanique" },
        {
          b: "p",
          t: "Ake appuie sa thèse sur Durkheim (*De la division du travail social*, 1893). Dans les sociétés simples, où règne la **solidarité mécanique** (une société de ressemblance, à forte conscience collective), personne n'éprouve le besoin de sciences sociales : chacun connaît sa place et ses devoirs, la connaissance des rapports sociaux est répandue et intériorisée par la socialisation, les rôles sont diffus et il n'y a pas d'appareil administratif spécialisé. Quand la **solidarité organique** (une société de différenciation et d'interdépendance) prend le relais, que l'individualisme et la différence des intérêts fragmentent la société en groupes qui luttent pour l'hégémonie, les rapports sociaux deviennent plus aléatoires et la connaissance partagée s'éloigne des réalités. C'est alors qu'apparaissent les problèmes de coordination, d'intégration, de préservation du système et de maintien de l'ordre : justement ceux des sciences sociales, et ceux d'une classe particulière, celle qui doit commander.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dans une société simple, la connaissance du social est partagée et intériorisée.",
            "Dans une société différenciée et conflictuelle, elle ne l'est plus.",
            "Les sciences sociales traitent de coordination et d'ordre, qui préoccupent d'abord ceux qui commandent.",
            "Donc leur objet est, à l'origine, celui d'une classe.",
          ],
        },
        {
          b: "rem",
          titre: "Un contre-exemple possible",
          t: "L'argument prédit que les savoirs de la société naissent avec la différenciation sociale. Ibn Khaldūn (1332-1406), avec sa science de la société (*ʿilm al-ʿumrān*), écrit dans un monde de dynasties qui s'effondrent et de groupes rivaux : on peut y lire une confirmation (un savoir né de l'instabilité et du besoin de gouverner) comme un démenti (une science sociale née bien avant le capitalisme et sans lien avec la marchandise). Pour sa présentation, voir « Individualisme et holisme, explication et compréhension, valeurs », section « Déterminisme, liberté et rationalité ». Cela montre que la thèse d'Ake demande à être précisée : de quel savoir de la société, et sous quelle forme institutionnelle, parle-t-elle ?",
        },
        { b: "h", t: "Distorsion accidentelle ou nécessaire ?" },
        {
          b: "p",
          t: "La coupure entre production de connaissances et besoins sociaux est liée, dit Ake, à l'attache de classe des intérêts qui financent. Il en tire une thèse plus forte encore : la distorsion n'est pas contingente, elle est **objectivement nécessaire**, inhérente à la nature et à l'origine des sciences sociales, qui sont des sciences des relations humaines nées de la différenciation des classes et du besoin de la classe dominante de maîtriser, pour les exploiter, les comportements et les rapports humains. Les sciences sociales d'aujourd'hui sont ainsi liées historiquement au capitalisme industriel et en portent les préoccupations : leurs objets, leurs questions et leurs commanditaires portent la marque de cette époque.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Explication par l'usage", t: "Une classe s'est approprié un système de sciences objectives et le met au service d'intérêts étroits. La science est neutre en elle-même ; son usage est de classe. Ake écarte cette lecture." },
            { titre: "Explication par les conditions de production", t: "La marchandisation et la dépendance des producteurs envers un groupe de consommateurs fortement monopoliste faussent le produit. Ake y voit un facteur de renforcement, mais non la cause unique." },
            { titre: "Explication par la nature et la genèse", t: "Le caractère de classe est constitutif : il tient à ce qu'ont été les sciences sociales dès l'origine. C'est la thèse que retient Ake." },
          ],
        },
        {
          b: "p",
          t: "Plusieurs lectures sont donc en concurrence (celle de l'usage, celle des conditions, celle de la genèse) ; la section « Que faire ? Réflexivité, marxisme et évaluation de la thèse d'Ake » reprend la question de savoir laquelle l'état des connaissances permet de défendre.",
        },
        {
          b: "piege",
          titre: "L'argument génétique : ce qu'il explique, ce qu'il ne prouve pas",
          t: "Montrer que les sciences sociales sont nées avec le capitalisme n'établit pas que leurs résultats sont faux. C'est le **sophisme génétique** (ou faute de genèse) : conclure de l'origine d'une idée à sa fausseté ou à sa valeur ; il est traité dans le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section « Critiques sociologiques, relativisme et science ») et dans la logique « Argumentation formelle » (chapitre « Les sophismes : les reconnaître, y répondre »). L'origine sociale d'un savoir peut en revanche expliquer **quelles questions ne sont jamais posées** et quels angles morts il garde. La thèse d'Ake n'a de force que sous cette forme prudente : qu'une science soit née d'un besoin de maîtrise rend légitime de demander ce qu'elle ne regarde pas, non de rejeter ce qu'elle établit.",
        },
        {
          b: "retenir",
          t: [
            "Pour Ake, l'État moderne consomme du savoir social pour quatre raisons : entretenir l'accumulation, arbitrer, rivaliser avec le privé et avec les autres États.",
            "Il contrôle la production de ce savoir par des unités internes ou des institutions dépendantes ; l'objet de la production est consommé par l'État et les classes dominantes.",
            "Thèse de la distorsion nécessaire : le caractère de classe est constitutif, non accidentel ; l'explication par la genèse est plus forte que l'explication par l'usage ou par les seules conditions de production.",
            "Les sciences sociales naissent, dit l'argument de la solidarité mécanique, quand le savoir partagé du social se dissout ; leur objet est d'abord celui de ceux qui commandent.",
            "L'argument génétique explique des angles morts ; il ne prouve pas la fausseté.",
          ],
        },
      ],
    },
    {
      id: "distorsion",
      titre: "Distorsion de l'offre et de la demande : les effets sur la production du savoir",
      blocs: [
        {
          b: "p",
          t: "Reste à voir comment, concrètement, cette dépendance déforme la science. Ake décrit des mécanismes précis, côté demande, côté offre, et au niveau du chercheur.",
        },
        { b: "h", t: "Côté demande : demande effective et besoin social" },
        {
          b: "def",
          titre: "demande effective",
          t: "Demande **solvable** : celle qui s'appuie sur des moyens de paiement (budgets, crédits, subventions) et que le marché peut donc satisfaire. À distinguer du **besoin social**, qui peut être pressant sans avoir les moyens de se faire entendre.",
        },
        {
          b: "p",
          t: "Première difficulté : la production se coupe des besoins sociaux. La nature du produit se définit par l'interaction de l'offre et de la demande ; or la demande effective est limitée (à la société, à l'État, à son appareil) et mal ciblée. La nécessité de connaître les moyens de maintenir l'ordre n'est pas évidente pour qui est absorbé par la survie quotidienne ; la demande effective est l'apanage d'intérêts étroits mais puissants qui gouvernent l'État et les sociétés. Les groupes dominants exigent un type de savoir social qui reproduise la domination qu'ils exercent sur le reste de la société.",
        },
        { b: "h", t: "Côté offre : des producteurs sans autonomie" },
        {
          b: "p",
          t: "Deuxième difficulté : les producteurs n'ont pas d'autonomie. L'État et les sociétés fournissent le cadre, les bibliothèques, les laboratoires, les subventions ; la situation de classe des chercheurs importants est identique à celle des intérêts puissants. Cette élite est un des mécanismes du contrôle : la production est déterminée par des intérêts très étroits, d'où une coupure, sinon un antagonisme, entre ce savoir et les besoins sociaux.",
        },
        {
          b: "p",
          t: "Cette dépendance touche à la formation même du chercheur. La **spécialisation fonctionnelle** et la professionnalisation de la production scientifique exigent une formation longue, fastidieuse, coûteuse, et un recyclage permanent. Le chercheur est rarement indépendant : il lui faut un emploi dans une institution qui le rémunère et lui donne accès aux bibliothèques, aux laboratoires, aux crédits. Son talent est coupé des conditions objectives de son épanouissement ; son produit devient un moyen d'échange ; l'activité est moins l'expression libre de sa créativité ou la quête désintéressée de la vérité que l'exécution d'une routine.",
        },
        {
          b: "def",
          titre: "aliénation (du chercheur)",
          t: "Au sens marxiste, séparation du producteur et des moyens de sa production : il vend sa force de travail parce qu'il n'a pas accès, hors de l'institution, aux moyens de la mettre en œuvre. Appliquée au chercheur, elle désigne cette coupure entre son talent et les conditions de son exercice. Ne pas confondre avec l'**exploitation** (appropriation de la plus-value du travail), distinction qui sert plus loin.",
        },
        { b: "h", t: "L'intérêt personnel du chercheur" },
        {
          b: "p",
          t: "Ake ajoute un effet pervers. Pour maximiser ses « commodités » et son statut, le chercheur échange ses compétences ; il cherche à éviter qu'elles se dévaluent, donc à faire obstacle au progrès scientifique : dénigrer des axes de recherche neufs, dissimuler les insuffisances de techniques, procédures et théories pour qu'on ait toujours besoin de ses services. Certains chercheurs s'opposent même aux idées nouvelles et fécondes qui menacent de dévaloriser leurs propres compétences.",
        },
        {
          b: "p",
          t: "On en tire une thèse centrale : le développement scientifique est limité moins par la complexité de l'objet que par les conditions de production et de consommation du savoir. Le raisonnement est le suivant : une nouvelle théorie peut rendre obsolètes des compétences acquises ; ceux qui les détiennent ont intérêt à la rejeter ; la résistance au changement est donc en partie sociale et économique. On le rapproche de la résistance de la science normale aux anomalies dans la théorie des paradigmes de Kuhn (voir le chapitre « Paradigmes, incommensurabilité et choix des théories », section « Kuhn : science normale, crise, révolution ») : mais Kuhn y voit un mécanisme cognitif et collectif de la science (le paradigme oriente la recherche), tandis qu'Ake invoque un mécanisme **économique** (l'intérêt de carrière). Les deux ne s'excluent pas.",
        },
        { b: "h", t: "Orthodoxie, rationalisation, compréhension" },
        {
          b: "p",
          t: "Ake en déduit que les spécialistes deviennent des **producteurs** : ils travaillent là où la demande effective et le rendement sont maximaux, collaborent à l'usage de la science comme instrument de **rationalisation** (justifier ce qui existe) et non de **compréhension** (expliquer). Leur compétence n'a de valeur marchande que si la société, donc les groupes dominants, la reconnaît ; ils restent donc dans l'**orthodoxie** régie par les valeurs de ces groupes.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "Une chaîne d'implications, de forme valide (le syllogisme hypothétique, voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle) : $p$ : la valeur marchande d'une compétence est reconnue ; $q$ : les groupes dominants la reconnaissent ; $r$ : elle relève de l'orthodoxie. La forme est valide ; la vérité des prémisses reste à discuter, et c'est là que porte la critique.",
        },
        {
          b: "p",
          t: "Plus largement, Ake soutient que même dans les pays développés les sciences sociales ne sont pas plus heureuses : leur essor est entravé par le souci de préserver et de rationaliser l'ordre établi. En postulant que cet ordre est tel qu'il devrait être, elles s'interdisent des questions scientifiques intéressantes et se confinent aux problèmes banals et aux perfectionnements techniques. Un financement abondant n'est donc pas, par lui-même, un progrès de la connaissance : il peut orienter vers des questions qui ne font pas avancer la théorie. Il faut distinguer **financement** et **progrès de la connaissance**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'ordre établi est postulé « normal ».",
            "Les questions qui le mettent en cause ne sont donc pas posées.",
            "Il reste les problèmes mineurs et la mise au point des techniques.",
            "Donc il y a stagnation théorique.",
          ],
        },
        { b: "h", t: "L'idéologie, naturalisation et inversion" },
        {
          b: "p",
          t: "Produits d'intérêts étroits en conflit avec le reste de la société, les sciences sociales sont, selon Ake, des **représentations idéologiques** plus que des instruments de compréhension scientifique. Ses exemples en économie politique illustrent des procédés précis.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Confondre cause et effet : naturaliser", t: "Présenter comme traits de la nature humaine des modes d'être qui sont des produits historiques du capitalisme (l'individualisme avide, par exemple). On **naturalise** une catégorie en la présentant comme naturelle alors qu'elle est historique." },
            { titre: "Faire passer l'échange inégal pour un échange d'équivalents", t: "Présenter le marché du travail comme un échange entre égaux, alors que les parties n'ont pas le même pouvoir de négociation." },
            { titre: "Taire la part du travail dans la valeur", t: "Minimiser ou passer sous silence la contribution de la force de travail à la valeur (la théorie de la valeur-travail, que Ake adopte, est controversée)." },
            { titre: "Prendre l'intérêt personnel pour le support de l'intérêt général", t: "Faire de la poursuite de l'intérêt personnel le moyen d'optimiser l'intérêt général : c'est la « main invisible » d'Adam Smith, dans *La richesse des nations* (1776), que vise Ake." },
          ],
        },
        {
          b: "piege",
          titre: "Ce que la thèse n'affirme pas",
          t: "Le divorce entre production de savoir et besoins sociaux n'est pas absolu : les sciences sociales répondent à certains besoins, surtout ceux du petit groupe dominant qui contrôle la production ; ces besoins sont coupés de ceux de la majorité et vont parfois à leur opposé. La thèse n'est pas que les sciences sociales ne servent à rien : elle est qu'elles servent d'abord quelqu'un. Se contenter de la caricature (« tout est mensonge ») la rend facile à réfuter.",
        },
        {
          b: "retenir",
          t: [
            "Demande effective (solvable) et besoin social ne coïncident pas ; l'offre dépend de la demande qui finance.",
            "Le chercheur, séparé des moyens de sa production, a un intérêt de carrière qui peut le faire résister aux idées nouvelles.",
            "Pour Ake, l'obstacle principal au progrès est social et économique (les conditions de production et de consommation du savoir), non la complexité de l'objet.",
            "Orthodoxie et rationalisation : une compétence a de la valeur si les dominants la reconnaissent ; naturaliser une catégorie historique est un procédé idéologique typique.",
            "Financement abondant et progrès de la connaissance sont deux choses.",
          ],
        },
      ],
    },
    {
      id: "developpement",
      titre: "Le développement et le tiers-monde : un savoir au service de l'ordre",
      blocs: [
        {
          b: "p",
          t: "Ake illustre sa thèse par un cas qu'il connaît de l'intérieur : l'étude du développement et des pays du Sud (on disait alors « tiers-monde »). Les faits qu'il rapporte sont à présenter comme **sa thèse d'auteur africain** ; on les rapporte sans les garantir un à un.",
        },
        { b: "h", t: "Le cas de l'Afrique postcoloniale" },
        {
          b: "p",
          t: "Selon Ake, des puissances étrangères pèsent sur le caractère et l'enseignement des sciences sociales en Afrique par l'intermédiaire des grandes fondations, de l'envoi de professeurs, de bourses données aux étudiants brillants, du financement de manuels. Avec les survivances du modèle éducatif colonial, des sciences sociales occidentales « orthodoxes » (fondées sur les grands classiques) ont été implantées ; elles défendent les valeurs de l'ordre et du capitalisme, précisément ce dont l'Afrique n'avait pas besoin. C'est un cas d'étude du lien entre institutions de financement et orientation théorique.",
        },
        { b: "h", t: "L'argument de l'inadéquation" },
        {
          b: "p",
          t: "Ake construit un argument d'incohérence entre les valeurs de référence et l'objet. Ceux qui diffusaient le savoir de l'ordre qualifiaient les pays indépendants de « sous-développés » (misère, dépendance, ignorance, maladie, retard technologique, entrave à la liberté, instabilité) et disaient qu'ils devaient en sortir. Si l'on admet ce postulat, il est absurde d'étudier ces sociétés avec des sciences sociales axées sur le maintien de l'ordre ; il serait plus logique de recourir à celles qui ont des affinités avec la révolution, c'est-à-dire avec le changement global.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La société sous-développée doit être transformée de fond en comble (c'est le postulat même du discours sur le développement).",
            "Les sciences sociales orthodoxes sont conçues pour maintenir l'ordre.",
            "Un instrument conçu pour maintenir l'ordre ne convient pas à une transformation globale.",
            "Donc ces sciences sont inadaptées à leur objet.",
          ],
        },
        {
          b: "p",
          t: "C'est une critique d'adéquation entre un instrument et un but, qui repose sur les deux dernières prémisses, discutables. La deuxième est large : une partie de la sociologie, de l'économie et de la science politique étudie le changement, pas seulement l'équilibre. La troisième dépend de ce qu'on entend par « conçu pour » : un outil descriptif peut servir à des fins qu'il n'avait pas à l'origine. Ake y répond en partie par ce qui suit : pour séduire par l'apparence de la pertinence, ces sciences adoptent l'optique du développement (un continuum des sociétés, le sous-développement étant évalué à l'aune de la possibilité de progresser sur la voie du développement), mais leur appareil conceptuel, adapté à l'ordre (équilibre, intégration), est inadapté au changement global ; les outils ne cadrent pas avec le but.",
        },
        {
          b: "rem",
          titre: "Théories de l'ordre et théories du changement",
          t: "Cette distinction recoupe celle de la sixième dimension de Nowak, harmonie contre conflit (voir « Individualisme et holisme, explication et compréhension, valeurs », section « Déterminisme, liberté et rationalité »). Les théories de l'ordre (équilibre, intégration, fonction) décrivent comment un système se maintient ; les théories du changement (conflit, contradiction, transformation) décrivent comment il se défait ou se transforme. Chacune éclaire un aspect et en laisse d'autres dans l'ombre : la question d'Ake est de savoir laquelle convient quand la tâche annoncée est de changer toute la société.",
        },
        { b: "h", t: "L'ethnocentrisme et la théorie de la modernisation" },
        {
          b: "def",
          titre: "ethnocentrisme",
          t: "Disposition à prendre sa propre société comme étalon de toutes les autres : juger les sociétés différentes selon les critères de la sienne, ou les décrire comme des étapes en retard sur son propre modèle.",
        },
        {
          b: "p",
          t: "Selon Ake, du fait des intérêts des financeurs, le problème central du développement a été ramené, dans le courant principal de la recherche, à une seule question : comment les pays en développement pourraient-ils ressembler davantage à l'Occident et, en pratique, comment les modeler ? On a calqué le développement des pays du Sud sur l'image des pays industrialisés, en le banalisant comme un simple type de changement, sans se demander si ce changement est souhaitable, possible, voire nécessaire, et sans chercher la singularité de ces sociétés ni leurs lois propres. C'est la critique de la **théorie de la modernisation**, courant dominant des années 1950-1960 : Walt W. Rostow (*Les étapes de la croissance économique*, 1960, avec son sous-titre « un manifeste non communiste ») y décrit une suite d'étapes que traverserait toute société, Talcott Parsons une évolution vers des sociétés différenciées de type occidental.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La recherche sur le développement a pris le modèle occidental comme norme.",
            "Elle a donc traité le développement comme un changement parmi d'autres, sans interroger sa désirabilité, sa possibilité ou sa nécessité.",
            "Elle n'a pas étudié les lois propres de ces sociétés.",
            "Donc elle a peu fait progresser la compréhension scientifique du développement.",
          ],
        },
        {
          b: "p",
          t: "La critique n'est pas isolée. La théorie de la dépendance (André Gunder Frank, *Capitalism and Underdevelopment in Latin America*, 1967 ; Fernando Henrique Cardoso et Enzo Faletto) soutient que le sous-développement résulte de l'intégration inégale des pays pauvres dans l'économie mondiale et non d'un simple retard ; plus tard, les auteurs du « post-développement » (Arturo Escobar, *Encountering Development*, 1995) contestent l'idée même de développement comme discours. On retrouve plus loin cette notion de discours avec Foucault et Said.",
        },
        {
          b: "rem",
          titre: "Ne pas assimiler le nouveau à l'ancien",
          t: "Milton Santos, à propos du présent, cite Lucien Goldmann qui rappelle l'avertissement de Marx : les créations historiques nouvelles sont souvent perçues comme la contrepartie de formes anciennes auxquelles elles ressemblent. C'est un principe de méthode : ne pas assimiler une réalité nouvelle à une ancienne par analogie superficielle. Il fait écho à la critique d'Ake, qui reproche d'assimiler le développement des pays du Sud à l'image des pays développés.",
        },
        {
          b: "retenir",
          t: [
            "Ethnocentrisme : prendre sa société comme étalon ; la théorie de la modernisation y est exposée (Rostow, Parsons), la théorie de la dépendance en propose une critique.",
            "Argument d'Ake : si la société doit être transformée de fond en comble, des sciences conçues pour maintenir l'ordre sont inadaptées ; la thèse suppose que les sciences orthodoxes sont de pures théories de l'ordre.",
            "Théories de l'ordre (équilibre, intégration) et théories du changement (conflit, transformation) éclairent des aspects différents.",
          ],
        },
      ],
    },
    {
      id: "bilan-ake",
      titre: "Que faire ? Réflexivité, marxisme et évaluation de la thèse d'Ake",
      blocs: [
        {
          b: "h",
          t: "La conclusion d'Ake : étudier la pratique des sciences sociales",
        },
        {
          b: "p",
          t: "La marchandisation est peut-être aujourd'hui, écrit Ake, le principal obstacle au progrès des sciences sociales. Son remède est un programme de **réflexivité** : intensifier l'étude critique de la pratique des sciences sociales (conditions de production, marchandisation, conséquences) et examiner la question de l'objectivité. La science sociale doit faire l'étude sociologique de sa propre pratique : c'est une application de la **sociologie de la connaissance**, étude des liens entre les formes de savoir et leurs conditions sociales (Mannheim, *Idéologie et utopie*, 1929, en est la première grande formulation ; voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance »).",
        },
        {
          b: "p",
          t: "Ake distingue trois explications possibles des défauts constatés, et reconnaît que l'état de la question ne permet pas de trancher entre elles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "H1 : des particularités historiques", t: "Les défauts viennent de telle ou telle configuration historique de producteurs ou de consommateurs de savoir (tel pays, telle époque, tel bailleur)." },
            { titre: "H2 : les conditions de production", t: "Ils viennent des conditions générales de production du savoir : marchandisation, dépendance de l'offre envers la demande, aliénation du chercheur." },
            { titre: "H3 : l'origine même de ces sciences", t: "Ils viennent de ce que ces sciences sont nées d'un besoin de domination et d'exploitation : c'est la thèse de la distorsion nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Le choix est capital pour l'action : si H1, il suffit de changer de commanditaire ; si H2, il faut changer les conditions de la recherche ; si H3, c'est le projet même de ces sciences qu'il faut reconstruire.",
        },
        { b: "h", t: "Fonctions patentes et latentes" },
        {
          b: "p",
          t: "Ake invoque les contradictions de la pratique actuelle comme base objective d'une conscience critique : les **fonctions patentes** (affichées : connaître) contre les **fonctions latentes** (réelles : légitimer, manipuler). La distinction vient du fonctionnalisme de Robert K. Merton (*Social Theory and Social Structure*, 1949) et est présentée dans le chapitre « Individualisme et holisme, explication et compréhension, valeurs » (section « Déterminisme, liberté et rationalité »). Selon Ake, la fonction latente des sciences sociales orthodoxes est idéologique : justifier l'ordre et manipuler au profit des dominants ; elle contraste avec leur inutilité pour la compréhension de la vie sociale. Et la conscience critique ne surgit pas du néant : elle repose sur des conditions objectives et sur les contradictions de la vie matérielle (thèse matérialiste).",
        },
        { b: "h", t: "Le marxisme n'est pas une réponse concluante" },
        {
          b: "p",
          t: "On attendrait d'un auteur marxiste qu'il présente le marxisme comme la solution. Ake est plus prudent : le marxisme est né des contradictions des sciences sociales orthodoxes, dont il est la négation ; il forme donc avec elles une **unité dialectique** (produit et antithèse). Rien ne prouve qu'il soit une science sociale au-delà de cette négation.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le marxisme est né de la critique des sciences sociales orthodoxes.",
            "Ce qui se définit par la négation d'autre chose en dépend (thèse et antithèse forment une unité).",
            "Donc on ne peut affirmer qu'il constitue une science sociale autonome au-delà de cette négation.",
          ],
        },
        {
          b: "p",
          t: "Il est si centré sur la négation qu'il ne formule pas ce qui se passe au-delà : il eût contredit son essence en ne laissant pas l'avenir à la dialectique de l'histoire. Une théorie critique définie contre un adversaire ne peut décrire l'état de choses après la disparition de celui-ci. La dialectique dont il s'agit est celle de Hegel et de Marx (la contradiction qui meut l'histoire), à distinguer de la dialectique ancienne, art de discuter par questions et réponses, présentée dans la logique « La logique arabe classique (manṭiq) » et dans la logique « Syllogistique » (« L'Organon, la dialectique et les sophismes »). Le reproche rejoint celui que Popper adresse au marxisme dans *Conjectures et réfutations* (1963) : une théorie dont les prédictions initiales ont été démenties a été sauvée par des ajustements qui la protègent du test (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        { b: "h", t: "Les sociétés socialistes et l'État" },
        {
          b: "p",
          t: "Les sociétés socialistes de l'époque ne lèvent pas le doute, selon Ake : les problèmes de marchandisation s'y retrouvent, inhérents à la nature de l'État et à une marchandisation commune aux deux types de société ; le travailleur y est aussi coupé des moyens de son épanouissement. Il y voit de l'**aliénation sans exploitation** au sens de la plus-value ; or les effets néfastes de la marchandisation du savoir tiennent à l'aliénation et à l'État, non à la plus-value.",
        },
        {
          b: "p",
          t: "Il en tire une thèse politique, qu'il faut présenter comme la sienne : l'État n'est jamais vraiment celui de tous, il exprime l'hégémonie d'un groupe, donc ne peut jamais être démocratique dans les faits ; les nécessités de la domination imposent la hiérarchie, qui coupe les gouvernants des gouvernés. Le marxisme au pouvoir ne représente donc plus fidèlement le point de vue du peuple, et l'on ne peut en tirer une science sociale « du peuple » en extrapolant depuis le marxisme d'opposition. L'argument est contestable : il généralise à tous les États, y compris ceux dont les institutions organisent la contestation, et suppose que toute hiérarchie est domination.",
        },
        { b: "h", t: "Ce que la thèse établit, ce qu'elle n'établit pas" },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'elle établit (ou rend plausible)", t: "Que le financement et la commande orientent les questions posées ; que l'évaluation par des praticiens favorise l'utilité immédiate ; que des chercheurs ont un intérêt de carrière à protéger leurs compétences ; que des catégories historiques ont été présentées comme naturelles. Ces points sont vérifiables, cas par cas." },
            { titre: "Ce qu'elle n'établit pas", t: "Que les résultats sont faux parce que leur origine est sociale (sophisme génétique, voir le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ») ; que la qualité d'une science se lit dans la vertu politique de sa société (la critique sociale de Kuhn y est discutée : une société injuste peut produire de bonne science) ; que la distorsion est nécessaire plutôt que contingente (H3 reste une hypothèse)." },
            { titre: "Ce qu'elle suppose", t: "Un critère de la bonne science distinct de la demande : « valeur scientifique », « compréhension », « élucidation ». Si tout savoir se réduisait à son utilité pour un pouvoir, la critique d'Ake n'aurait pas de point d'appui ; elle présuppose donc ce que les thèses relativistes contestent (voir la section sur Foucault)." },
            { titre: "Son auto-application", t: "Ake est lui-même un chercheur, financé, dans une revue de l'Unesco. Il en tire la réflexivité plutôt que le silence : son propos se soumet aux mêmes questions (qui le finance, qui le lit) ; il ne les rend pas irrecevables." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Programme d'Ake : une sociologie critique de la pratique des sciences sociales (réflexivité), qui départage trois hypothèses (particularités historiques, conditions de production, origine même) sans pouvoir trancher.",
            "Fonction patente (affichée) et fonction latente (réelle) : la fonction latente des sciences orthodoxes est idéologique.",
            "Le marxisme défini par sa négation de l'orthodoxie reste lié à elle : Ake n'y voit pas une réponse définitive.",
            "La thèse est solide sur les mécanismes vérifiables (commande, carrière, naturalisation) ; elle est fragile sur la distorsion nécessaire et sur toute conclusion de fausseté.",
          ],
        },
      ],
    },
    {
      id: "ideologie",
      titre: "Idéologie et critique idéologique : Habermas, Braillard, le Club de Rome",
      blocs: [
        { b: "h", t: "Le mot « idéologie »" },
        {
          b: "p",
          t: "Le mot a une histoire embrouillée. Antoine Destutt de Tracy l'invente vers 1800 (*Éléments d'idéologie*, 1801-1815) pour désigner la science des idées, de leur origine et de leurs lois ; Napoléon en fait un terme de mépris à l'adresse des « idéologues » abstraits. Marx et Engels (*L'idéologie allemande*, rédigée en 1845-1846 et publiée en 1932) y voient une conscience renversée, qui présente comme les produits de la pensée ce qui est le produit de rapports matériels, comme dans une chambre noire où l'image est inversée. Karl Mannheim (*Idéologie et utopie*, 1929) distingue la **conception particulière** de l'idéologie (les idées de l'adversaire sont des déguisements de ses intérêts) et la **conception totale** (toute la vision du monde d'un groupe est conditionnée par sa position sociale) ; il cherche à échapper au relativisme par un « relationnisme » qui compare les perspectives. Gramsci y ajoute l'**hégémonie** : une classe domine en faisant partager ses valeurs, sans se borner à la contrainte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Idéologie comme fausse conscience", t: "Un ensemble d'idées qui masque la réalité sociale et sert les intérêts d'un groupe (sens critique, de Marx). Elle présuppose qu'on puisse distinguer vrai et faux." },
            { titre: "Idéologie comme système d'idées", t: "Une vision du monde d'un groupe, sans jugement de fausseté (sens descriptif, courant en science politique)." },
            { titre: "Idéologie comme discours de légitimation", t: "Le discours par lequel un pouvoir se justifie et obtient l'adhésion (sens de Gramsci, d'Habermas)." },
            { titre: "Idéologie comme naturalisation", t: "Le procédé qui présente comme naturel ce qui est historique (sens utilisé par Ake et par Barthes dans les *Mythologies*, 1957)." },
          ],
        },
        {
          b: "piege",
          titre: "Le même mot, quatre usages",
          t: "Accuser une thèse d'être « idéologique » peut signifier qu'elle est fausse, qu'elle est partielle, qu'elle sert un intérêt, ou qu'elle est naturalisée. Ces accusations sont de natures différentes : seule la première est un argument contre sa vérité ; les trois autres appellent une analyse de ses effets et ne la réfutent pas (voir le sophisme génétique). Quand on lit « idéologie » chez Ake, Braillard ou Santos, il faut se demander lequel de ces sens est en jeu.",
        },
        { b: "h", t: "Habermas : la science et la technique comme idéologie" },
        {
          b: "p",
          t: "Le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » a présenté la thèse de Jürgen Habermas (*Connaissance et intérêt*, 1968) selon laquelle toute connaissance est guidée par un intérêt : technique (maîtrise de la nature, sciences empirico-analytiques), pratique (entente, sciences historico-herméneutiques), émancipatoire (libération, sciences critiques). On n'y revient que pour montrer comment cette thèse éclaire l'idéologie.",
        },
        {
          b: "p",
          t: "Dans *La technique et la science comme « idéologie »* (1968, traduit en 1973), Habermas reprend l'analyse de la rationalisation chez Max Weber et la critique de Herbert Marcuse (*L'homme unidimensionnel*, 1964). Dans le capitalisme avancé, soutient-il, l'État intervient sans cesse dans l'économie ; il ne peut plus se légitimer par l'idéologie bourgeoise de l'échange équitable. Il se légitime autrement : en présentant les décisions politiques comme des problèmes techniques, à résoudre par des experts. La science et la technique prennent alors la fonction de légitimation que remplissaient les anciennes idéologies, avec ce trait redoutable : elles sont moins visibles comme idéologie, puisqu'elles paraissent n'être que savoir. Cette **conscience technocratique** dépolitise : elle remplace la discussion sur les fins par le calcul des moyens.",
        },
        {
          b: "rem",
          titre: "Critique idéologique et psychanalyse",
          t: "Pour Habermas, la critique de l'idéologie a un modèle dans la psychanalyse : un savoir qui libère en faisant prendre conscience de ce qui déforme la communication, comme l'analyse libère le patient de ses résistances. Hans-Georg Gadamer lui a opposé (débat de 1967-1971) que la compréhension se fait toujours dans une tradition, qu'on ne peut juger de l'extérieur : à quoi Habermas répond que la tradition peut être elle-même déformée par la domination. Habermas a nuancé la portée de ses « intérêts de connaissance » dans une postface de 1973, avant de déplacer l'argument vers l'agir communicationnel (voir « La prétention à la validité et à l'universalité »).",
        },
        { b: "h", t: "Braillard : la critique idéologique en relations internationales" },
        {
          b: "p",
          t: "Le Genevois Philippe Braillard (« Les sciences sociales et l'étude des relations internationales », dans le numéro 102, 1984) prolonge ces idées en relations internationales. Le chapitre « Individualisme et holisme, explication et compréhension, valeurs » (section sur la théorie explicative et la taxinomie) a exposé son analyse du statut scientifique de la discipline et des modèles de Graham Allison ; on s'en tient ici à sa **critique idéologique**.",
        },
        {
          b: "def",
          titre: "critique idéologique et théories de résolution de problèmes",
          t: [
            "La **critique idéologique** est l'examen des présupposés, des intérêts et des valeurs qui orientent un travail. Selon Braillard, le chercheur doit critiquer constamment sa démarche et sa situation par rapport à son objet, en reconnaissant leur nature relative et partielle ; sinon les sciences sociales ne sont que des techniques de résolution de problèmes et justifient l'ordre établi sous couvert d'une approche libre de valeurs.",
            "Robert Cox (« Social Forces, States and World Orders », 1981) appelle **théories de résolution de problèmes** (*problem-solving theories*) celles qui acceptent l'ordre donné (rapports de pouvoir, institutions) comme cadre et cherchent à en régler les difficultés ; il les oppose aux **théories critiques**, qui se demandent comment cet ordre est advenu et comment il peut changer. Cox en tire la formule célèbre : une théorie est toujours pour quelqu'un et pour quelque chose.",
          ],
        },
        {
          b: "p",
          t: "Deux exemples illustrent la méthode.",
        },
        {
          b: "p",
          t: "**L'analyse systémique.** Elle emprunte aux sciences exactes un langage (système, structure, fonction, équilibre, homéostasie, morphostase, morphogenèse, feedback) pour s'assurer statut et reconnaissance. Braillard y relève un caractère profondément normatif, qui valorise le statu quo : est « normal » l'harmonie par maintien des structures, est « déviant » ce qui éloigne de l'équilibre. John Burton oppose ainsi des comportements systémiques (processus intégratifs) à des comportements non systémiques (processus désintégrateurs, fondés sur la différenciation de la puissance). L'argument se réduit à deux prémisses (les concepts de système, appliqués au social, sont normatifs ; ils font passer la stabilité pour la norme) et une conclusion : un conservatisme caché. Précision de l'auteur : cette tendance conservatrice n'est pas inhérente au concept de système. Le défaut est la confusion entre **description et prescription**, que la distinction des faits et des valeurs permet de repérer (voir « Métaéthique, valeurs et faits »).",
        },
        {
          b: "p",
          t: "**L'interdépendance.** Le concept contient un choix idéologique implicite. Présenté comme symétrique, il masque la dimension conflictuelle et la stratification entre pays. Braillard cite le rapport de la Commission indépendante présidée par Willy Brandt (*Nord-Sud : un programme de survie*, 1980), qui proclame l'intérêt commun du Nord et du Sud et soutient une restructuration de l'économie mondiale qui, dit-il, renforce en fait la dépendance du tiers-monde. Il rappelle l'échec des négociations sur le nouvel ordre économique international (revendiqué par l'Assemblée générale des Nations unies en 1974).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'interdépendance entre les pays est asymétrique.",
            "La présenter comme symétrique cache le conflit d'intérêts.",
            "L'échec des négociations sur un nouvel ordre économique international en témoigne.",
            "Donc le discours de l'interdépendance est idéologique.",
          ],
        },
        {
          b: "p",
          t: "La distinction en jeu est celle du **concept descriptif** (qui se borne à caractériser) et du **concept chargé de valeur** (qui qualifie en même temps qu'il décrit). « Interdépendance » paraît descriptif ; il est aussi une manière de dire que les pays sont dans le même bateau.",
        },
        { b: "h", t: "Le piège d'une science « sans idéologie »" },
        {
          b: "piege",
          titre: "La critique idéologique n'est pas une technique",
          t: "Braillard avertit : réduite à une grille mécanique, la critique idéologique ramène au positivisme (la science sociale doit imiter celle de la nature, libre de valeurs) en donnant l'illusion d'une démarche épurée de toute idéologie ; certains chercheurs invoquent une science libre de toute idéologie pour cacher leur engagement. Se croire « sans idéologie » est l'idéologie la plus efficace. Appliquer mécaniquement une grille ne garantit donc pas la neutralité du résultat.",
        },
        {
          b: "ex",
          titre: "La fin des idéologies",
          t: "Ake y voit le travers d'un courant tout entier. Daniel Bell (1919-2011), dans *La fin de l'idéologie* (1960), soutient que les grandes idéologies politiques se sont épuisées dans les sociétés industrielles avancées, remplacées par des débats techniques. Pour Ake, c'est l'exemple d'un courant qui amalgame empirisme et science (tout savoir vient de l'observation), confond accumulation de résultats empiriques, mathématisation cumulative de problèmes mineurs et progrès de la science, et déclare finie l'idéologie au moment où il parle le plus fort au nom de l'ordre. Dire que le débat est devenu technique est un choix sur ce qu'on peut discuter.",
        },
        { b: "h", t: "Le Club de Rome" },
        {
          b: "histoire",
          titre: "Le Club de Rome et ses rapports",
          t: "Fondé en 1968 par l'industriel italien Aurelio Peccei, le Club de Rome réunit une centaine de personnalités (chefs d'entreprise, universitaires) qui cherchent à éclairer les problèmes du monde et à proposer des orientations nouvelles. Il se déclare sans préjugé idéologique ou politique. Il valide ses vues par des rapports qui usent de mathématiques et d'ordinateur : le rapport Meadows (Donella et Dennis Meadows, Jørgen Randers, William Behrens, *The Limits to Growth*, 1972, traduit en français sous le titre *Halte à la croissance ?*) et le rapport de Mihajlo Mesarovic et Eduard Pestel (*Stratégie pour demain*, 1974).",
        },
        {
          b: "p",
          t: "Braillard (*L'imposture du Club de Rome*, 1982) y voit un **discours mythique**, qui introduit subrepticement des choix politiques présentés comme conséquences indiscutables d'une analyse scientifique. Défenseur de la survie de l'espèce, le Club viserait par une idéologie technocratique une société mondiale planifiée, guidée par des gestionnaires dont le modèle serait l'entreprise multinationale. On y retrouve l'analyse d'Habermas : des choix de fins déguisés en problèmes techniques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le Club prétend remplacer le mythe de la croissance par une vision scientifique.",
            "Ses conclusions impliquent des choix politiques (qui renoncera à quoi, qui planifie).",
            "Ces choix sont présentés comme découlant des faits.",
            "Donc l'usage de la science est idéologique, ce que Braillard appelle l'imposture : une technocratie.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument montre, et ce qu'il laisse intact",
          t: "La forme du reproche est un passage illégitime du constat au devoir-être. Mais il ne dit rien de la vérité du modèle : que les rapports du Club aient eu une fonction politique n'établit pas que leurs calculs soient faux (même sophisme génétique). Les modèles ont été discutés pour eux-mêmes : leurs hypothèses sur les ressources, la technique et les prix, leur agrégation mondiale ont été critiquées par des économistes ; l'équipe latino-américaine de la fondation Bariloche (Amílcar Herrera et ses collègues, *Catastrophe ou nouvelle société ?*, 1976) leur a opposé que le problème central est la répartition, non les limites physiques. C'est précisément le type de débat que la critique idéologique doit ouvrir plutôt que clore.",
        },
        {
          b: "retenir",
          t: [
            "Idéologie : au moins quatre sens (fausse conscience, système d'idées, discours de légitimation, naturalisation) ; seul le premier prétend réfuter.",
            "Habermas : dans le capitalisme avancé, la science et la technique remplissent la fonction de légitimation des anciennes idéologies (conscience technocratique).",
            "Braillard (avec Cox) : les théories de résolution de problèmes acceptent l'ordre donné ; l'analyse systémique et le concept d'interdépendance véhiculent des choix de valeur.",
            "Se croire sans idéologie est le piège principal ; la critique idéologique n'est pas une technique qui garantit la neutralité.",
            "Le Club de Rome : discours mythique selon Braillard ; mais l'usage politique d'un modèle ne dit rien de sa validité.",
          ],
        },
      ],
    },
    {
      id: "foucault",
      titre: "Foucault : le savoir et le pouvoir",
      blocs: [
        {
          b: "p",
          t: "Quand on dit que « les problèmes jugés prioritaires dépendent du pouvoir dominant », on emploie l'idée d'un lien entre savoir et pouvoir que Michel Foucault (1926-1984) a systématisée. La thèse fait l'objet d'une section à part parce qu'elle va plus loin que celle d'Ake : le pouvoir ne fait pas que commander des recherches, il **constitue** des savoirs, des objets et des sujets.",
        },
        {
          b: "histoire",
          titre: "Les étapes de l'œuvre",
          t: "*Les mots et les choses* (1966) : l'épistémè, ensemble des présupposés qui conditionnent à une époque ce qui peut être connu (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » et « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »). *L'archéologie du savoir* (1969) : la méthode, qui décrit les règles de formation des énoncés. *L'ordre du discours* (leçon au Collège de France, 1970, publiée en 1971) et « Nietzsche, la généalogie, l'histoire » (1971) : le passage à la généalogie. *Surveiller et punir* (1975) : la prison, la discipline et le pouvoir. *La volonté de savoir* (1976, premier volume de l'*Histoire de la sexualité*) : le biopouvoir et la sexualité comme dispositif de savoir-pouvoir.",
        },
        { b: "h", t: "La thèse : pouvoir-savoir" },
        {
          b: "def",
          titre: "pouvoir-savoir (Foucault)",
          t: [
            "Pour Foucault, savoir et pouvoir s'impliquent : il n'y a pas de relation de pouvoir sans la constitution corrélative d'un champ de savoir, ni de savoir qui ne suppose et ne constitue en même temps des relations de pouvoir (*Surveiller et punir*, 1975). Le pouvoir n'est pas d'abord répressif : il est **productif**. Il produit du réel, des domaines d'objets, des rituels de vérité ; l'individu et la connaissance qu'on peut en prendre en sont des produits.",
            "Le pouvoir n'est pas non plus une chose qu'on possède ni une institution unique : c'est un ensemble de rapports de force **diffus**, qui s'exercent en tous points et auxquels répond toujours de la résistance (« Là où il y a pouvoir, il y a résistance », *La volonté de savoir*).",
          ],
        },
        {
          b: "ex",
          titre: "L'examen et le panoptique",
          t: "Dans *Surveiller et punir*, Foucault analyse l'**examen** (à l'école, à l'hôpital, à l'armée) : il combine une surveillance, une mesure, un classement, qui font de chaque individu un cas décrit, comparé, noté. Ce sont des techniques de pouvoir qui produisent du savoir (les sciences de l'homme : psychologie, pédagogie, criminologie) et un savoir qui rend le pouvoir plus efficace. Le **panoptique** de Jeremy Bentham (1791), prison où un gardien peut voir sans être vu, en est la figure : le détenu, se sachant observable, intériorise la surveillance.",
        },
        {
          b: "def",
          titre: "discours, archéologie, généalogie, régime de vérité",
          t: [
            "Un **discours** est un ensemble d'énoncés réglés, qui appartiennent à une même formation et définissent ce qu'on peut dire d'un objet, à quelles conditions et par qui ; le discours ne fait pas que décrire des choses, il forme les objets dont il parle.",
            "L'**archéologie** décrit ces règles de formation à une époque donnée ; la **généalogie**, emprunt à Nietzsche, retrace comment un savoir se forme à partir de tactiques et de stratégies de pouvoir, de luttes et de contingences, sans origine pure ni finalité cachée.",
            "Un **régime de vérité** est l'ensemble des règles qui décident, dans une société, ce qui est accepté comme vrai : les types de discours, les instances qui les valident, les techniques de vérification, le statut de ceux qui les disent (« Vérité et pouvoir », entretien de 1977).",
          ],
        },
        { b: "h", t: "La généalogie contre l'histoire des idées et contre l'idéologie" },
        {
          b: "p",
          t: "Dans l'entretien « Questions à Michel Foucault sur la géographie » avec Yves Lacoste (revue *Hérodote*, 1976, repris dans *Dits et écrits*, tome II), Foucault dit que la généalogie du savoir doit être conduite à partir des **tactiques et stratégies de pouvoir**, non à partir de types de conscience ou de formes d'idéologie. Les discours se forment sous l'effet de ces tactiques ; la question de la vérité scientifique se pose à travers cette généalogie.",
        },
        {
          b: "p",
          t: "Cette position se distingue de la critique idéologique de la section précédente. Foucault juge la notion d'idéologie peu utilisable pour trois raisons qu'il donne ailleurs : elle suppose toujours un partage entre le vrai et le faux, que sa généalogie veut précisément historiciser ; elle renvoie à un sujet (qui s'illusionne) alors que le pouvoir produit les sujets ; elle place l'idéologie en position seconde, par rapport à une infrastructure économique qui serait l'instance déterminante. Ake et Braillard demandent quels intérêts un savoir sert et quelle vérité il masque ; Foucault demande par quelles pratiques un énoncé est devenu susceptible d'être vrai ou faux.",
        },
        {
          b: "p",
          t: "Pour la géographie, la thèse est que la problématique de la discipline est subordonnée à la force politique dominante : les questions jugées prioritaires (les cartes militaires, l'aménagement du territoire, la division en régions) dépendent du pouvoir. La section « Technoscience, théorie et praxis : la crise des sciences sociales selon Santos » et le chapitre « Épistémologie de la géographie et du concept d'espace » reprennent le cas.",
        },
        { b: "h", t: "Foucault et Bourdieu : la contingence des savoirs" },
        {
          b: "p",
          t: "On rapproche Foucault de Pierre Bourdieu (1930-2002, sociologie des champs et du pouvoir symbolique) autour d'une idée : la science ne naît pas de la naïveté d'un moment de perception critique ; elle naît d'une conjoncture sociale et intellectuelle donnée. Toute connaissance est donc contingente, d'où les questions de sociologie de la connaissance. Pour Bourdieu, le champ scientifique est un lieu de rapports de force (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le constructivisme) ; il a étudié aussi la sociologie coloniale (« Les conditions sociales de la production sociologique : sociologie coloniale et décolonisation de la sociologie », 1976).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un savoir naît dans un contexte social et intellectuel précis.",
            "Un autre contexte aurait produit un autre savoir.",
            "Donc toute connaissance est contingente.",
          ],
        },
        {
          b: "piege",
          titre: "Contingent n'est pas arbitraire",
          t: "De la contingence de l'origine d'une connaissance, on ne peut conclure ni à sa fausseté ni au relativisme (sophisme génétique). Une découverte peut être née d'un contexte politique particulier et être vraie ; la mécanique newtonienne est contingente (d'autres siècles auraient eu d'autres problèmes), et n'est pas arbitraire (elle prédit les éclipses). Contingence, en histoire des sciences, signifie que le chemin aurait pu être autre, non que le résultat vaut n'importe quoi. L'origine d'une théorie n'établit pas sa vérité et ne la réfute pas.",
        },
        { b: "h", t: "La liberté du chercheur : le discours est-il une cage ?" },
        {
          b: "p",
          t: "Si les discours déterminent ce qu'on peut penser, les chercheurs sont-ils prisonniers de leurs discours ? Les discours, au sens de Said, sont-ils des cages qui emprisonnent irrémédiablement l'esprit de leurs praticiens ? Comment distinguer le lien entre institutionnalisation, retombées des discours et changement ? Edmund Burke y répond par une relation de **va-et-vient** : le discours est façonné par le contexte, mais agit en retour sur lui ; il n'est pas une fatalité. Foucault le dit à sa manière : le pouvoir suscite la résistance, et l'on peut faire de l'analyse des discours un outil de liberté. On voit à la section sur Said que des orientalistes ont produit des contre-discours, et que les peuples étudiés ont repris et retourné les savoirs qui les décrivaient.",
        },
        { b: "h", t: "Objections sérieuses : relativisme et autoréfutation" },
        {
          b: "p",
          t: "Burke conclut que les discours sont puissamment déterminés par des facteurs conjoncturels, souvent de façon imprévue ; ce qui explique l'autorité des courants dominants et leur poids politique. Il ajoute que toute connaissance est « au service du pouvoir et de son exercice ». C'est l'occasion de distinguer deux thèses, de force très inégale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse faible : le savoir est conditionné", t: "Tout savoir naît dans des conditions sociales et institutionnelles, qui orientent les questions et les moyens ; l'analyse de ces conditions éclaire ce qui est dit et tu. Elle est compatible avec la vérité des énoncés." },
            { titre: "Thèse forte : le savoir n'est que pouvoir", t: "Aucun énoncé n'est vrai : « vrai » ne désigne que l'effet d'une position de force. Si l'on prend la formule à la lettre, elle s'applique à elle-même." },
          ],
        },
        {
          b: "p",
          t: "La thèse forte est exposée à l'**autoréfutation**. Soit $p$ : « aucun énoncé n'est vrai ; tout énoncé n'est que l'effet d'un pouvoir ». Si $p$ est vraie, alors il y a au moins un énoncé vrai (elle-même) ; or elle dit qu'il n'y en a aucun. La supposer vraie la contredit ; elle est donc fausse, par réduction à l'absurde (voir « Scepticisme, doute et relativisme » pour les arguments d'autoréfutation contre le relativisme, et « L'incommensurabilité : thèse, versions, autoréfutations » dans « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "argument",
          premisses: ["p → q", "p → ¬q"],
          conclusion: "¬p",
          legende: "$p$ : la thèse « aucun énoncé n'est vrai » est vraie ; $q$ : il existe un énoncé vrai. Première prémisse : la thèse est elle-même un énoncé, donc si elle est vraie, il en existe un de vrai. Seconde : si elle est vraie, elle dit qu'il n'y en a aucun. La conclusion suit : $¬p$. Le raisonnement est valide ; il est de même forme que celui qui ruine les relativismes absolus.",
        },
        {
          b: "p",
          t: "La thèse faible, elle, ne s'autoréfute pas : que « le savoir soit conditionné » soit lui aussi un savoir conditionné ne le rend pas faux (toujours le sophisme génétique). Mais elle perd alors son tranchant : elle ne permet plus de **dénoncer** un savoir en particulier, car tous sont logés à la même enseigne. Ce qui sépare la bonne de la mauvaise science est un autre critère que l'origine (la discussion publique, la confrontation aux faits, la capacité à se corriger : voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société », section sur les normes de la science).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chomsky (1971)", t: "Dans le débat télévisé de 1971 avec Foucault, Noam Chomsky soutient qu'on ne peut lutter contre une injustice sans une idée de la justice qui ne soit pas elle-même le produit d'un rapport de pouvoir. Foucault répond que les notions de justice ont été inventées dans des luttes et en servent." },
            { titre: "Habermas, Fraser, Taylor", t: "Jürgen Habermas (*Le discours philosophique de la modernité*, 1985) reproche à Foucault un « cryptonormativisme » : il critique le pouvoir sans dire au nom de quelle norme, et ne peut dire pourquoi résister est mieux que se soumettre. Nancy Fraser (1981, 1985) et Charles Taylor (1984) formulent des objections voisines : la critique a besoin d'un concept de liberté ou de bien que la généalogie ne fournit pas." },
            { titre: "Généralisation excessive", t: "Burke (pour ses propres conclusions) est invité à ne pas passer de quelques cas bien étudiés (l'orientalisme, la sociologie coloniale) à « toute connaissance ». Une induction à partir de cas bien choisis ne fonde pas une loi universelle." },
          ],
        },
        {
          b: "rem",
          titre: "La réponse de Foucault",
          t: "Foucault n'a jamais soutenu que les énoncés scientifiques sont faux parce qu'ils sont liés à un pouvoir. Il a décrit les conditions qui permettent à un énoncé d'entrer dans le jeu du vrai et du faux (ce qu'il appelle les « jeux de vérité »), et il a revendiqué, dans « Qu'est-ce que les Lumières ? » (1984), une critique comme « attitude-limite » : chercher, dans ce qu'on nous donne pour nécessaire, la part de contingence qui permettrait de penser autrement. On peut juger que cette réponse est suffisante pour l'archéologie et plus fragile pour la généalogie ; c'est le point de la dispute.",
        },
        {
          b: "ex",
          titre: "Une doctrine imposée par le pouvoir : la miḥna",
          t: "L'histoire de l'islam offre un cas où le lien entre savoir et pouvoir est explicite. De 833 environ à 848, sous les califes abbassides al-Maʾmūn, al-Muʿtaṣim et al-Wāthiq, la miḥna (l'épreuve, l'inquisition) impose à des juges et à des savants la doctrine de la création du Coran (*khalq al-Qurʾān*), défendue par des théologiens muʿtazilites proches du pouvoir comme le grand juge Aḥmad ibn Abī Duʾād ; Aḥmad ibn Ḥanbal y résiste et est emprisonné. Le calife al-Mutawakkil la lève vers 848 et la balance penche du côté de ses adversaires. L'épisode montre qu'un pouvoir peut imposer une doctrine ; il ne dit rien de sa vérité (raisonner de l'imposition à la fausseté serait un sophisme génétique), et les raisons théologiques des muʿtazilites (sauvegarder l'unicité de Dieu) se jugent sur le fond. Mais il justifie qu'on regarde, avec Foucault, comment les institutions de savoir religieux entrent dans le jeu du pouvoir. On trouve la même vigilance dans la tradition : al-Ghazālī (m. 1111), dans l'*Iḥyāʾ ʿulūm al-dīn*, au livre de la science, distingue les savants de l'au-delà des « savants du monde » (*ʿulamāʾ al-dunyā*, ou *ʿulamāʾ al-sūʾ*) qui se servent du savoir pour les honneurs et la proximité des princes.",
        },
        {
          b: "retenir",
          t: [
            "Foucault : savoir et pouvoir s'impliquent ; le pouvoir est productif, diffus, et suscite la résistance ; le discours forme ses objets.",
            "Archéologie (règles de formation des énoncés), généalogie (savoir à partir de tactiques et de stratégies de pouvoir), régime de vérité ; la généalogie se distingue de la critique idéologique.",
            "Contingent n'est pas arbitraire : l'origine historique d'un savoir n'établit ni sa vérité ni sa fausseté.",
            "La thèse forte (« aucun énoncé n'est vrai ») s'autoréfute ; la thèse faible (« tout savoir est conditionné ») ne s'autoréfute pas, mais ne permet plus de dénoncer un savoir en particulier.",
            "Objections sérieuses : cryptonormativisme (Habermas), nécessité d'une norme de justice (Chomsky), généralisation hâtive.",
          ],
        },
      ],
    },
    {
      id: "institutionnalisation",
      titre: "L'institutionnalisation de la sociologie en France (Burke, Clark)",
      blocs: [
        {
          b: "p",
          t: "Comment une discipline naît-elle, s'impose-t-elle et décline-t-elle ? C'est la question de la sociologie de la connaissance appliquée à une science. Edmund Burke III, historien du Maghreb (Université de Californie, Santa Cruz), l'étudie dans l'article « L'institutionnalisation de la sociologie en France : sa portée sociale et politique » (numéro 102, 1984). Il part d'une époque de remise en question des frontières disciplinaires et des paradigmes, qui révèle les présupposés de la pensée sociale. Son étude comprend trois volets : l'institutionnalisation de la sociologie durkheimienne (1880-1925), la sociologie coloniale de l'islam comme discours de domination (voir la section suivante), et le rôle de la controverse et des crises d'autorité (section « Crises d'autorité et changement de paradigme »).",
        },
        { b: "h", t: "Histoire des idées ou sociologie de la connaissance ?" },
        {
          b: "cartes",
          items: [
            { titre: "L'histoire des idées", t: "Elle étudie les origines intellectuelles d'une discipline et l'influence de chaque génération. Modèles : Raymond Aron (*Les étapes de la pensée sociologique*, 1967) et Talcott Parsons (*The Structure of Social Action*, 1937). Risque : une généalogie militante, qui valorise sa propre filiation et discrédite celle des adversaires, et présente le succès comme inévitable." },
            { titre: "La sociologie de la connaissance", t: "Elle étudie l'émergence d'une discipline comme une lutte entre groupes et factions cherchant un avantage intellectuel et politique, sur plusieurs fronts, dans la contingence. Représentants : Terry N. Clark, Steven Lukes, Victor Karady, Philippe Besnard." },
          ],
        },
        {
          b: "p",
          t: "Cette distinction recoupe celle de l'histoire **interne** et de l'histoire **externe** des sciences (voir « Progrès, vérisimilitude et démonstration dialectique », section sur histoire interne, histoire externe, découverte et démonstration). Burke ajoute, à propos de références théoriques, Clifford Geertz (« Blurred genres », 1980, sur le brouillage des frontières entre disciplines) et le *Foucault* des *Mots et les choses* ; les *Règles de la méthode sociologique* (1895) de Durkheim restent le classique qui a défini le champ de la sociologie française jusqu'à la Seconde Guerre mondiale.",
        },
        {
          b: "p",
          t: "Burke défend une thèse méthodologique : l'institutionnalisation d'une discipline ne s'explique pas, contrairement à une théorie en vogue, par la seule action d'idées fortes, de personnalités dominantes et de moyens financiers. Ces trois facteurs sont nécessaires, non suffisants.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Des disciplines pourvues de bonnes idées, de personnalités de talent et de moyens ont échoué (les rivaux de Durkheim en sont la preuve).",
            "Le contexte politique et intellectuel intervient dans le succès ou l'échec.",
            "Donc une explication complète doit inclure ce contexte.",
          ],
        },
        { b: "h", t: "Le contexte : la philosophie universitaire française" },
        {
          b: "p",
          t: "Au XIXe siècle, la philosophie est la discipline maîtresse de l'université française (études, titres, baccalauréat, agrégation). Elle entre en crise à la fin du siècle, sous l'attrait du **spiritualisme**, courant d'inspiration de Victor Cousin, qu'on retrouve chez Bergson, et cette crise donne carrière à de nouvelles disciplines. Positivisme, kantisme et rationalisme créent les conditions d'une réorganisation de l'enseignement de la philosophie : l'entreprise de Durkheim peut être lue comme une tentative de résoudre la crise de la philosophie universitaire en changeant son programme et en remplaçant un personnel spiritualiste par des professeurs scientistes et positivistes. Émile Durkheim (1858-1917), fondateur de la sociologie universitaire française, est ici l'homme d'une stratégie institutionnelle autant que d'une théorie. Le **scientisme** désigne la confiance dans la science comme seule voie vers le savoir.",
        },
        { b: "h", t: "Quatre écoles, une seule gagnante" },
        {
          b: "p",
          t: "Selon Terry N. Clark (*Prophets and Patrons*, 1973), il y avait à la fin du XIXe siècle en France quatre écoles de sociologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les disciples de Le Play", t: "Frédéric Le Play (1806-1882), monographies de familles ouvrières (*Les ouvriers européens*, 1855) ; orientation catholique et sociale." },
            { titre: "La statistique sociale", t: "Jacques Bertillon et Émile Levasseur : démographie et statistique descriptive." },
            { titre: "Worms et Tarde", t: "René Worms, fondateur de la *Revue internationale de sociologie* (1893) et de l'Institut international de sociologie ; Gabriel Tarde (1843-1904), théorie de l'imitation (*Les lois de l'imitation*, 1890)." },
            { titre: "Les durkheimiens", t: "Autour de Durkheim, à partir de 1895 (*Les règles de la méthode sociologique*) puis de la revue *L'Année sociologique* (1898)." },
          ],
        },
        {
          b: "p",
          t: "Seule la dernière s'est implantée à l'université. Pourquoi ? Le **modèle de Clark** pose trois éléments nécessaires au développement d'un nouveau domaine : de bonnes idées, des individus de talent, un appui institutionnel adéquat. Les durkheimiens ont réussi parce qu'ils étaient recrutés dans les milieux universitaires les plus prestigieux, mieux organisés, qu'ils ont imposé leur définition du champ (le **fait social**, chose extérieure aux individus et qui les contraint) et qu'ils ont bénéficié du patronage de Louis Liard, haut responsable de l'enseignement supérieur puis vice-recteur de l'académie de Paris. Durkheim a, de plus, fixé la frontière de son champ par des controverses publiques (avec Tarde, avec Georges Sorel) qui ont précisé les limites et attiré l'attention : la controverse joue un rôle dans la délimitation d'un champ disciplinaire.",
        },
        {
          b: "def",
          titre: "stratégie de légitimation disciplinaire",
          t: "Ensemble de moyens par lesquels un groupe fait reconnaître une discipline comme légitime : définir un objet propre (le fait social), fonder des revues et des enseignements, obtenir des postes et des titres, se situer dans les débats publics, trouver des protecteurs. C'est l'objet du modèle de Clark, et ce qu'on gagne ou perd en la matière n'est pas lié à la vérité des théories.",
        },
        { b: "h", t: "Critiques du modèle : Burke et Karady" },
        {
          b: "p",
          t: "Burke critique le modèle de Clark : il met l'accent sur les stratégies, non sur les idées ; il ne peut expliquer l'accueil des idées durkheimiennes ni les conditions sociologiques de leur institutionnalisation ; il ignore le contexte intellectuel et politique, d'où des conclusions vagues, sinon erronées. Un modèle structurel qui ne regarde ni le contenu des idées ni le contexte est incomplet ; il ne peut dire pourquoi **ces** idées-là ont été reçues.",
        },
        {
          b: "p",
          t: "Victor Karady distingue le **prestige intellectuel** (l'autorité des idées) du **prestige institutionnel** (les postes, les titres, les débouchés, l'autonomie). L'école de Durkheim, forte du premier, était institutionnellement faible : elle n'avait pas d'autonomie vis-à-vis de la philosophie, pas de débouchés pour ses diplômés, était enseignée en faculté des lettres plutôt qu'en droit (où d'autres sciences sociales s'étaient affirmées), tout en profitant du statut des lettres classiques. Succès partiel, donc.",
        },
        { b: "h", t: "Fonction politique et ordre social" },
        {
          b: "p",
          t: "La sociologie durkheimienne a aussi une fonction politique : aider à forger une idéologie pour la Troisième République en péril. Le problème social tient à l'affaiblissement de l'esprit de collectivité ; la sociologie restaure l'unité organique de la société et montre à l'individu qu'il n'est pas un empire dans un empire mais l'organe d'un organisme (Durkheim, cours de Bordeaux, 1887-1888). L'argument est **organiciste** : l'individu isolé est peu de chose ; la société est un organisme dont il est l'organe ; il doit donc accomplir consciencieusement sa fonction. Il rejoint les notions de solidarité organique (*De la division du travail social*, 1893) et d'**anomie**, absence ou effondrement des normes.",
        },
        {
          b: "p",
          t: "Sa position politique est au centre du spectre : républicanisme, anticléricalisme, convictions dreyfusardes (pendant l'affaire Dreyfus, 1894-1906), rejet des thèses marxistes. Le catholicisme de Le Play et l'internationalisme de Worms ont affaibli leurs écoles. Hors de France, la sociologie joue un rôle plus modeste dans la réforme libérale : la naissance des disciplines est liée à la « question sociale », à l'émergence d'un prolétariat militant ; les travaux de Tönnies, de Max Weber, de Maine, de Comte, de Durkheim, de Redfield et de Parsons sont des réactions à l'**anomie** de la révolution industrielle et des dialogues avec le fantôme de Marx. Leur hypothèse de base est que les relations sociales sont un facteur causal indépendant du contexte politique ou économique, ce qui s'oppose au déterminisme économique marxiste.",
        },
        {
          b: "ex",
          titre: "La sociologie occidentale, théorie de l'ordre ?",
          t: "On retrouve ici le contraste d'Ake : la sociologie classique est une théorie de l'ordre social répondant au désordre de l'industrialisation. Mais c'est une lecture, qu'on ne peut généraliser sans nuance : Weber, Simmel ou Marx lui-même sont des théoriciens du conflit et du changement. La conclusion de Burke est plus modeste : l'autorité des courants dominants s'explique par leur ajustement à un contexte, non par une unique fonction.",
        },
        {
          b: "retenir",
          t: [
            "Burke : l'institutionnalisation d'une discipline ne s'explique pas par les seules idées, individus et moyens ; le contexte politique et intellectuel compte.",
            "Histoire des idées (Aron, Parsons) contre sociologie de la connaissance (Clark, Lukes, Karady, Besnard).",
            "Clark : trois éléments nécessaires (idées, individus de talent, appui institutionnel) ; Karady : prestige intellectuel contre prestige institutionnel.",
            "La sociologie durkheimienne répondait à la crise de la philosophie universitaire et aux besoins idéologiques de la Troisième République (organicisme, solidarité).",
          ],
        },
      ],
    },
    {
      id: "islam-said",
      titre: "Sociologie coloniale de l'islam, orientalisme et Said",
      blocs: [
        { b: "h", t: "La sociologie coloniale : une division du travail intellectuel" },
        {
          b: "p",
          t: "Burke note qu'en France l'étude des sociétés coloniales a été exclue du domaine de la sociologie universitaire, laissée à des amateurs, à des fonctionnaires coloniaux et à des ethnologues. Durkheim et Mauss s'y intéressaient peu ; les durkheimiens, hostiles à l'observation directe, préféraient les sources écrites. Il en résulte une division du travail de fait : la sociologie des sociétés modernes à l'université, la sociologie coloniale ailleurs. Elle se distingue de l'anthropologie de langue anglaise, plus tournée vers le terrain (Malinowski).",
        },
        {
          b: "p",
          t: "La **sociologie de l'islam** est l'une des branches les plus importantes de la sociologie coloniale française ; selon Burke, son intérêt tient à son impact politique plus qu'à sa valeur intellectuelle : c'est un discours « pétri d'idéologie mais intellectuellement peu consistant », imbriqué dans la politique métropolitaine. On parlera d'**islamologie coloniale** : un objet d'étude critique, à distinguer de l'étude savante contemporaine de l'islam, qui s'est largement développée contre cet héritage.",
        },
        {
          b: "histoire",
          titre: "De l'expédition d'Égypte à la guerre d'Algérie",
          t: "La tradition française d'étude empirique des sociétés musulmanes naît avec l'expédition de Bonaparte en Égypte (1798) et la Commission des sciences et des arts, dont l'œuvre est la monumentale *Description de l'Égypte* (publiée de 1809 à 1829). Elle se poursuit en Algérie (prise d'Alger en 1830, conquête jusqu'à la fin des années 1870) puis au Maroc (vers 1900-1930), chaque phase étant liée à la politique coloniale. Elle s'effondre en 1954, avec le début de la guerre d'Algérie, dont elle fut incapable d'expliquer les causes. Burke la voit passer d'un projet d'apporter les fruits de la Révolution à l'apologie de l'empire, aux stéréotypes racistes et au folklore.",
        },
        {
          b: "p",
          t: "En Algérie, Burke distingue trois courants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les Bureaux arabes", t: "Administration militaire des affaires indigènes, créée en 1844. Ses officiers, que Jacques Berque appelait des « Robinsons galonnés », décrivent les structures tribales, la « topographie morale » (mœurs et territoire), la culture matérielle. Ils ont protégé les populations contre les colons, sans cesser de servir l'administration." },
            { titre: "Les amateurs et explorateurs civils", t: "Liés aux intérêts des colons : faible contribution intellectuelle, mais rôle politique fondamental." },
            { titre: "Les universitaires", t: "Troisième composante, apparue après 1871 avec l'École supérieure des lettres d'Alger." },
          ],
        },
        {
          b: "p",
          t: "Après l'insurrection kabyle de 1871, l'opposition croissante entre colons et Bureaux arabes politise l'ethnographie. Les musulmans n'étant plus une menace, il y avait peu de raisons de les étudier sérieusement ; entre 1871 et 1919 se cristallisent des **stéréotypes** (généralisations figées appliquées à tout un groupe) en une image raciste de la société algérienne, fondement d'une politique systématique. Le « mythe kabyle » (l'opposition supposée entre Kabyles « assimilables » et Arabes), étudié par Charles-Robert Ageron, en est l'exemple. L'argument : le savoir colonial dépend des intérêts du pouvoir en place ; sans menace, plus d'intérêt scientifique ; les stéréotypes remplacent l'enquête.",
        },
        {
          b: "p",
          t: "Émile Masqueray (1843-1894), normalien, premier directeur de l'École supérieure des lettres d'Alger, publie *Formation des cités chez les populations sédentaires de l'Algérie* (1886), dont la thèse attaque Fustel de Coulanges (*La cité antique*, 1864) ; Burke en fait un « Durkheim de la sociologie de l'islam » manqué, qui n'a pu se libérer de la politisation de la sociologie coloniale et n'a pas été suivi. L'École d'Alger, autour de René Basset (1855-1924) et d'Edmond Doutté (1867-1926, *Magie et religion dans l'Afrique du Nord*, 1909), privilégie le folklore, la religion populaire et la dialectologie, dans un discours politisé par le chauvinisme qui précède la crise marocaine de 1905. La sociologie de l'islam avait adopté un discours façonné par la présence coloniale.",
        },
        { b: "h", t: "Qu'est-ce que l'orientalisme ?" },
        {
          b: "def",
          titre: "orientalisme, philologie, essentialisme, hypostase",
          t: [
            "L'**orientalisme** est l'étude occidentale des langues, des textes et des civilisations d'Orient ; c'est une tradition fondée sur la **philologie** (étude des textes par leur langue et leur histoire) et l'étude de textes classiques. Les orientalistes se prétendaient faire autorité grâce à leur connaissance des langues ; la civilisation islamique serait définie par des traits essentiels que seul l'orientaliste percevrait.",
            "L'**essentialisme** consiste à attribuer à un groupe des traits fixes et intemporels. **Hypostasier**, c'est traiter une abstraction comme une entité unique et réelle : dire « l'islam est… » comme d'un sujet agissant. D'une phrase en « l'islam est par essence X » on généralise sur des millions de personnes, de siècles et de lieux : on ignore leur diversité et leur histoire.",
          ],
        },
        {
          b: "ex",
          titre: "Renan et al-Afghānī (1883)",
          t: "Dans sa conférence de la Sorbonne « L'islamisme et la science » (1883), Ernest Renan soutient que l'islam est par nature hostile à la science et à la philosophie. Jamāl al-Dīn al-Afghānī (1838-1897) lui répond dans le *Journal des débats* : la même accusation a été faite à d'autres religions, l'histoire du monde musulman est plus diverse que cela, et le recul de la science y a des causes politiques et sociales. L'échange illustre l'hypostase (« l'islam » comme sujet doté d'une essence) et l'existence, dès le XIXe siècle, d'un contre-discours musulman.",
        },
        { b: "h", t: "La thèse de Said" },
        {
          b: "p",
          t: "Edward Said (1935-2003), Palestinien devenu professeur de littérature comparée à l'université Columbia, publie *L'orientalisme. L'Orient créé par l'Occident* (1978, traduit en 1980). Il examine entre autres Silvestre de Sacy (1758-1838), Ernest Renan (1823-1892), Edward William Lane (1801-1876), Louis Massignon (1883-1962) et H. A. R. Gibb (1895-1971). Burke retient de lui que l'orientalisme est un **discours** au sens de Foucault (ensemble d'énoncés réglés produisant un savoir et du pouvoir), façonné par son contexte. Said s'appuie aussi sur Gramsci (l'hégémonie culturelle).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'orientalisme réduit l'Orient à quelques textes jugés suffisants pour le connaître.",
            "Il décrit l'Orient comme essentiellement différent de l'Occident, statique, passif.",
            "Ces représentations ont servi la domination coloniale : ce qui peut être connu peut être dominé.",
            "Donc l'orientalisme est un instrument de pouvoir ; il crée non seulement des connaissances mais la réalité même qu'il prétend décrire.",
          ],
        },
        {
          b: "p",
          t: "Said invite à prêter attention aux figures de style, à la rhétorique, aux procédés de narration et au public visé : l'orientalisme est un discours de pouvoir qui, par des mesures intellectuelles calculées, a affirmé la domination de l'Occident sur les peuples orientaux. Un énoncé comme « l'Oriental est incapable d'autonomie » est un énoncé politique avant d'être un énoncé descriptif.",
        },
        { b: "h", t: "Objections : ce qu'il faut discuter" },
        {
          b: "p",
          t: "La thèse de Said a reçu un accueil immense et des critiques précises, dont certaines viennent de ceux qui partagent sa cause. Les exposer loyalement permet de voir ce qui reste debout.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Généralisation excessive", t: "Said traite l'orientalisme comme un bloc. Des orientalistes ont été critiques de l'ordre colonial ou admiratifs : Ignaz Goldziher (1850-1921), hongrois, qui a étudié à al-Azhar en 1873-1874 et traité l'islam avec une sympathie notable ; l'orientalisme allemand, dans un pays sans empire au Proche-Orient, est à peine traité (objection de Robert Irwin, *For Lust of Knowing*, 2006)." },
            { titre: "Savoir exact et fonction idéologique", t: "Comment distinguer ce qu'un orientaliste établit correctement (une édition critique, un catalogue de manuscrits) de ce que son discours véhicule ? Said tend à rabattre l'un sur l'autre. Bernard Lewis (« The Question of Orientalism », 1982) lui reproche de ne pas distinguer la science de ses abus." },
            { titre: "Que veut dire « crée la réalité » ?", t: "Au sens faible, les représentations influencent les pratiques ; au sens fort, il n'y aurait pas de réalité orientale indépendante des discours. Seule la lecture faible est défendable ; la lecture forte retombe dans l'autoréfutation de la section sur Foucault." },
            { titre: "Un produit négocié, non une simple imposition", t: "Selon Bernard S. Cohn (travaux alors inédits, cités par Burke), un dictionnaire sanscrit-anglais est le fruit d'une collaboration d'orientalistes britanniques et de lettrés indiens, qui discutaient le choix des mots et leurs sens : il correspond aux intérêts des informateurs autant qu'aux desseins impérialistes. L'orientalisme est un produit négocié, qui porte les germes de sa propre destruction." },
            { titre: "Les orientophiles et les contre-discours", t: "Burke cite David Kopf (*British Orientalism and the Bengal Renaissance*, 1969) : des orientophiles ont légitimé le contre-discours nationaliste, tels Rammohan Roy et sir William Jones (fondateur de l'Asiatic Society du Bengale, 1784) pour l'Inde ; Léon Cahun, Wilfrid Blunt, Arthur de Gobineau pour la Turquie, l'Égypte et l'Iran, et une contre-version nationaliste de l'histoire algérienne." },
            { titre: "Des critiques antérieures", t: "La critique de l'orientalisme est antérieure à Said : Anouar Abdel-Malek (« L'orientalisme en crise », *Diogène*, 1963) ; Abdallah Laroui (*La crise des intellectuels arabes*, 1974). Said a à son tour été critiqué pour l'usage de « discours » (James Clifford, *History and Theory*, 1980), pour le mélange de Foucault et d'un humanisme que celui-ci récusait (Aijaz Ahmad, *In Theory*, 1992) et pour une inversion symétrique, l'« orientalisme à l'envers » (Sadik Jalal al-Azm, 1981)." },
          ],
        },
        {
          b: "p",
          t: "Burke juge que la lecture de Said **réifie** plus qu'elle n'explique : elle fait de l'orientalisme une chose uniforme, alors qu'il est le résultat d'un jeu d'acteurs aux intérêts divers. Elle laisse aussi mal voir le **textualisme** partagé par les orientalistes et les gardiens des écritures (ceux qui, de chaque côté, réduisent une civilisation à ses textes). Said a répondu à certaines objections dans « Orientalism Reconsidered » (1985) et dans la postface de 1995 : il y précise qu'il ne nie pas la valeur de travaux savants et qu'il ne défend pas une « authenticité orientale » opposée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'orientalisme ne faisait que décrire fidèlement l'Orient, il ne contiendrait pas de stéréotypes figés.",
            "Or l'histoire de la sociologie coloniale de l'islam en offre (le mythe kabyle, l'image raciste de l'Algérie entre 1871 et 1919).",
            "Donc l'orientalisme ne se borne pas à décrire fidèlement.",
            "Mais cela n'établit pas que **tous** les orientalistes soient des propagandistes, ni qu'aucun de leurs résultats soit vrai.",
          ],
        },
        { b: "h", t: "Ce que le débat apporte à la théologie et à l'apologétique musulmanes" },
        {
          b: "p",
          t: "Pour un lecteur musulman, la thèse de Said est à la fois une aide et un piège. Une aide : elle donne des outils pour repérer, dans la littérature sur l'islam, l'essentialisme (« l'islam est violent », « l'islam est immuable »), l'hypostase et l'usage politique de la science. Un piège : en faire une règle de rejet automatique, au motif que l'auteur est un orientaliste ou un colonial, c'est commettre le sophisme génétique. Les débats sur l'authenticité des hadiths (Goldziher, *Études muhammadiennes*, 1889-1890 ; Joseph Schacht, *Origins of Muhammadan Jurisprudence*, 1950) ne se règlent pas en rappelant les circonstances où ces auteurs ont écrit, mais en examinant leurs arguments sur les chaînes de transmission, les sources et les datations. Des savants musulmans (comme Muḥammad Muṣṭafā al-Aʿẓamī, *Studies in Early Hadith Literature*, 1968, et *On Schacht's Origins*, 1985) ont répondu à ces thèses sur ce terrain : c'est ainsi qu'on les réfute ou qu'on les confirme.",
        },
        {
          b: "p",
          t: "Le critère qui se dégage est double. On regarde d'abord **l'argument** (les sources, les inférences, la possibilité de les contrôler) ; on regarde ensuite **ce que la position d'où il est tenu rend invisible** (les questions qui ne sont pas posées). Appliqué aux orientalistes, ce critère évite deux erreurs symétriques : le rejet par origine et l'adhésion naïve à l'autorité du philologue. Il vaut aussi pour les discours musulmans sur l'Occident, que certains ont appelés occidentalisme (Ian Buruma et Avishai Margalit, *Occidentalism*, 2004) : l'essentialisme n'est pas réservé à l'un des côtés.",
        },
        {
          b: "retenir",
          t: [
            "La sociologie coloniale de l'islam (Bureaux arabes, amateurs, universitaires, École d'Alger) est un savoir façonné par la présence coloniale ; après 1871, les stéréotypes remplacent l'enquête.",
            "Orientalisme : étude occidentale de l'Orient, fondée sur la philologie ; essentialisme et hypostase en sont les écueils.",
            "Said (1978) : l'orientalisme est un discours de pouvoir qui produit l'objet qu'il décrit. Objections : généralisation, difficulté à séparer savoir et idéologie, ambiguïté de « crée la réalité », produit négocié, critiques antérieures (Abdel-Malek 1963, Laroui 1974).",
            "Pour la tradition islamique, le débat invite à juger les thèses des orientalistes sur leurs arguments et leurs sources, sans les rejeter par leur origine ni les accepter par déférence.",
          ],
        },
      ],
    },
    {
      id: "crises",
      titre: "Crises d'autorité et changement de paradigme",
      blocs: [
        {
          b: "p",
          t: "Burke pose un principe de **contextualité** des discours : tout discours résulte d'un contexte intellectuel et politique, et l'islamologie coloniale en est la preuve. Les discours sont, ajoute-t-il, au centre de luttes d'autorité. Ces luttes sont normales.",
        },
        {
          b: "def",
          titre: "crise d'autorité",
          t: "Moment où l'autorité d'une discipline ou de ses énoncés est contestée. Selon Burke, les crises d'autorité font partie du développement des disciplines et créent l'environnement dans lequel les idées nouvelles sont imposées ou combattues. La lutte pour un paradigme est un épisode obligé ; la compétition pour les domaines épistémologiques et pour les objets est indissociable du progrès. On y rapproche la **science normale** et les **révolutions scientifiques** de Kuhn (voir « Paradigmes, incommensurabilité et choix des théories », section « Kuhn : science normale, crise, révolution »). Le problème est de savoir comment l'autorité des énoncés scientifiques est créée, imposée et institutionnalisée.",
        },
        { b: "h", t: "Une vraie crise, ou une querelle ?" },
        {
          b: "p",
          t: "Les disciplines ne renforcent leur paradigme qu'en se défaisant des éléments qui compromettent leur crédit. Reste à distinguer une **crise véritable**, qui transforme durablement une discipline, des heurts quotidiens, ou **querelles d'école**. Burke illustre la question par deux cas négatifs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mead contre Freeman", t: "Margaret Mead (*Coming of Age in Samoa*, 1928) soutenait, dans la lignée de Franz Boas (1858-1942, fondateur de l'anthropologie culturelle américaine), que le comportement est largement le produit de la culture (*nurture*) et non de la nature. Derek Freeman (*Margaret Mead and Samoa*, 1983) attaque la validité de son travail de terrain et ce « déterminisme culturel », au profit d'un déterminisme biologique proche de la sociobiologie d'Edward O. Wilson (*Sociobiology*, 1975). Selon Burke, la controverse ne transforme pas la discipline : positions marginales, pas d'opposition institutionnelle organisée, débat déjà tranché pour les anthropologues américains, lignes de défense connues. Les jugements ultérieurs sur la valeur des deux positions restent partagés." },
            { titre: "La première crise de l'orientalisme français (1890-1914)", t: "Liée à la crise de l'enseignement supérieur : nouvelles institutions, revues, légitimation scientifique, nouvelles méthodes. Le paradigme orientaliste abandonne stéréotypes et essentialisme et s'ouvre à l'historicité et à la diversité des peuples musulmans, qui deviennent sujets et objets d'étude." },
          ],
        },
        {
          b: "p",
          t: "L'organe de ce mouvement est la *Revue du monde musulman* (1906-1926), publication « ni orientaliste, ni colonialiste », animée par Alfred Le Chatelier (titulaire de la chaire de sociologie et sociographie musulmanes au Collège de France). Elle s'ouvre aux courants de l'époque, refuse d'hypostasier l'islam et les musulmans, aime le dialogue, et bat en brèche la doctrine qui voyait dans l'islam une « essence intemporelle ». Ici, la distinction entre sujet d'étude et objet d'étude compte : les musulmans y sont les sujets de leur propre discours.",
        },
        {
          b: "p",
          t: "Pourquoi cette crise n'a-t-elle pas donné de discipline moderne ? Burke avance cinq raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un contexte colonial incertain au Maroc (1890-1904) favorisait des idées incompatibles avec les stéréotypes.",
            "Une ouverture entre libéraux européens et musulmans (espoir de régimes constitutionnels, de gouvernements représentatifs, de primauté du droit) s'était dessinée.",
            "La Première Guerre mondiale sape cette ouverture, et le vieux paradigme revient.",
            "La discipline était trop politisée.",
            "L'École d'Alger et Le Chatelier occupaient une position marginale.",
          ],
        },
        {
          b: "p",
          t: "L'argument est : la transformation du paradigme dépendait d'une conjoncture politique précise ; celle-ci a disparu ; donc la crise n'a pas produit de discipline moderne. La leçon générale est que le mécanisme de création, d'imposition et d'institutionnalisation de l'autorité des discours dépend d'un jeu de forces intellectuelles et politiques et de la place accordée à la contestation. C'est une manière de répondre à la question de la liberté posée plus haut : un changement de discours est possible, mais il demande des conditions.",
        },
        {
          b: "retenir",
          t: [
            "Une crise d'autorité fait partie de la vie d'une discipline ; elle n'est pas un accident extérieur.",
            "Une querelle d'école (Mead-Freeman) ne transforme pas une discipline ; une crise véritable (première crise de l'orientalisme) touche son paradigme et ses institutions.",
            "La *Revue du monde musulman* (1906) a refusé d'hypostasier l'islam ; elle a échoué à fonder une discipline à cause de la conjoncture, de la politisation et de la guerre.",
          ],
        },
      ],
    },
    {
      id: "santos",
      titre: "Technoscience, théorie et praxis : la crise des sciences sociales selon Santos",
      blocs: [
        {
          b: "histoire",
          titre: "Milton Santos (1926-2001)",
          t: "Géographe brésilien. Son article du numéro 102 (1984), « La géographie à la fin du XXe siècle : les nouveaux rôles d'une discipline menacée », part de la géographie pour diagnostiquer une crise des sciences sociales. La partie proprement géographique (l'espace, le territoire, les paradigmes) est traitée dans « Épistémologie de la géographie et du concept d'espace » ; on ne retient ici que l'argument général sur la science, la technique et le pouvoir.",
        },
        { b: "h", t: "La période technico-scientifique" },
        {
          b: "p",
          t: "Définir le présent est difficile : toute périodisation de la période en cours est incertaine, puisqu'on est au milieu d'une révolution inachevée. Lucien Goldmann y voyait un troisième type de capitalisme, d'organisation (société de masse). Santos parle de période **technico-scientifique**, où la science et la technique sont au cœur de la production (« capitalisme technologique » chez Lucien Karpik, 1972 ; « société technologique » chez Henri Lefebvre, 1974).",
        },
        {
          b: "p",
          t: "Le développement a-t-il toujours dépendu du progrès scientifique ? Ellul, Aron, Tsuru, Bettelheim, Jalée sont cités dans ce débat ; Ernest Mandel parle d'une troisième révolution technologique ; Robert Heilbroner demande : « Les machines font-elles l'histoire ? » Deux positions s'opposent : le **déterminisme technologique** (la technique conduit l'histoire) et l'« illusion technologique ». Santos se range du côté de ceux qui dénoncent l'illusion, sans nier le rôle fondamental des progrès scientifiques et techniques.",
        },
        {
          b: "p",
          t: "La relation entre science et technique est devenue une véritable **interdépendance** : selon Radovan Richta (1970), « la science précède la technique », bien que sa réalisation lui soit de plus en plus subordonnée. La technologie issue de ce processus est utilisée à l'échelle mondiale, le plus souvent sans rapport avec les ressources naturelles et humaines locales : devenue **exogène** pour une grande partie de l'humanité (Amílcar Herrera, 1977), elle cause de graves distorsions. La science a désormais un rôle productif direct (Thibault, 1967). La notion de technoscience est présentée dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » (section sur Hottois).",
        },
        { b: "h", t: "Science cooptée : méthodologie contre méthode" },
        {
          b: "def",
          titre: "méthode, méthodologie, instrumentalisation",
          t: [
            "La **méthode** est la démarche de connaissance orientée vers la vérité et le sens ; la **méthodologie** est l'ensemble des procédés techniques. Quand la science est cooptée par une technologie dont les objectifs sont économiques plutôt que sociaux, elle devient tributaire des intérêts de la production et des producteurs hégémoniques, et renonce à servir la société. C'est un savoir **instrumentalisé**, où la méthodologie remplace la méthode : les procédés prennent la place de la démarche de connaissance et de ses finalités.",
            "Un savoir compromis par des intérêts et institutionnalisé en fonction de connaissances strictement délimitées finit par se **fragmenter** : le résultat n'est pas l'**autonomie** désirable des disciplines (chacune a sa méthode et son objet mais communique) mais leur **séparation** (chacune ignore les autres). L'homme de science est dépouillé du contenu téléologique de son travail, c'est-à-dire de sa finalité (comprendre et servir), et travaille selon une optique purement pragmatique pour satisfaire ceux qui commandent les recherches ou dirigent les institutions d'enseignement.",
          ],
        },
        {
          b: "p",
          t: "On y rattache l'**insularité** : une science sociale monodisciplinaire, désintéressée des relations globales entre les vecteurs de la société, négligeant les études mondiales globalisantes, serait l'une des plus fortes causes de la crise des sciences sociales. Elle se met parfois, sans jugement critique, au service du marketing, des relations humaines, de l'**ingénierie sociale** (usage des sciences sociales pour piloter les comportements) et de la production d'idéologies sur commande (Michael Useem, 1976). Elle s'intéresse à un échantillonnage tendancieux des contradictions (État et firmes transnationales, croissance et appauvrissement, Est et Ouest, développement et sous-développement), qui occulte les causes réelles et les résultats prévisibles des enchaînements. Excès de spécialisation et perte de l'ambition d'universalité sont deux aspects d'un même problème. Le diagnostic rejoint la marchandisation d'Ake (voir la première section).",
        },
        { b: "h", t: "Théorie, praxis et vérité : un argument contre le relativisme pragmatique" },
        {
          b: "p",
          t: "Quand le travail scientifique répond à des objectifs utilitaires imposés par les commanditaires, il y a divorce entre théorie et **praxis** (Alvin Gouldner, *The Dialectic of Ideology and Technology*, 1976). D'où la possibilité d'un succès pratique de théories fausses (Mario Bunge, 1966) ; d'où le jugement de Jerome Ravetz sur une **perversion** de la science. L'argument de Santos, reconstruit, est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'efficacité pratique est le critère que les commanditaires imposent à la recherche.",
            "Une théorie fausse peut réussir en pratique (l'astrologie, la médecine humorale ont eu des succès apparents).",
            "Donc le succès pratique n'est pas un signe de vérité : l'utilité ne peut remplacer la vérité comme critère de la science.",
          ],
        },
        {
          b: "p",
          t: "Cet argument est dirigé contre une version **pragmatique** du relativisme : la vérité d'un énoncé serait ce qui sert ceux qui paient ou ce qui réussit pour eux. Si c'était le cas, la distinction que Santos et Ake tiennent pour essentielle, entre une science qui comprend et une science qui rationalise, s'effondrerait. Or la critique de la « perversion » de la science n'a de sens que si la science a une norme propre, distincte de la demande : la vérité. Les auteurs critiques du savoir et du pouvoir ne sont donc pas des relativistes : ils présupposent, pour critiquer, ce que le relativisme absolu nie. Le chapitre « Scepticisme, doute et relativisme » examine les arguments généraux ; le chapitre « Faillibilisme et histoire des réfutations » montre qu'on peut juger de la qualité d'une théorie sans prétendre à la certitude.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Cette forme est **invalide** : l'affirmation du conséquent (voir « Arguments valides et sophismes formels »). $p$ : la théorie est vraie ; $q$ : elle réussit en pratique. De « si elle est vraie, elle réussit » et « elle réussit », on ne peut conclure qu'elle est vraie : une théorie fausse peut réussir, comme le soutient Bunge. C'est précisément l'erreur de qui prend le succès pour une preuve.",
        },
        { b: "h", t: "Les possibilités ouvertes : science autonome et futur choisi" },
        {
          b: "p",
          t: "Santos ne s'en tient pas au sombre diagnostic. La même évolution qui pervertit la science en contient le remède : la science devient force productive directe, le savoir de l'homme gagne en importance dans la production, et se produit une redécouverte du monde. Il s'agit de mettre ces ressources au service de l'humanité, tâche de longue haleine qui suppose une **science autonome** (au sens de Robert Wuthnow, cité par Bergesen, 1980), définie par ses finalités propres de connaissance et de service social.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sciences exactes redécouvrent la nature et l'homme : elles pointent vers le règne du possible.",
            "La réalisation de ces possibles relève de conditions économiques, culturelles et politiques ; le futur n'est pas unique, il doit être choisi.",
            "Donc les sciences sociales deviennent les sciences de base d'une construction volontaire de l'histoire.",
            "Il faut élargir leur base philosophique jusqu'à admettre que les préoccupations téléologiques ne font pas obstacle à la fidèle transcription des phénomènes.",
          ],
        },
        {
          b: "p",
          t: "Les nouvelles réalités demandent de nouveaux contenus, de nouvelles méthodes, de nouvelles catégories : toutes les combinaisons de possibles ne conviennent pas à tout pays ou région, et il faut historiciser et géographiser les possibilités. La dernière prémisse est la plus discutable : que les finalités ne gênent pas l'objectivité est précisément ce que les partisans de la neutralité contestent. On y répond par la distinction entre rapport aux valeurs (le choix du problème) et jugement de valeur (le verdict sur les faits), étudiée dans « Individualisme et holisme, explication et compréhension, valeurs », section « Valeurs, neutralité et engagement » : une science peut être orientée par des fins sans que ses résultats cessent d'être soumis au contrôle d'autrui.",
        },
        { b: "h", t: "La géographie : une discipline menacée" },
        {
          b: "p",
          t: "Pour Santos, la géographie illustre le diagnostic. Développée en partie sous le signe de l'utilitarisme et fondée sur l'économie néoclassique, donc a-spatiale, elle était appelée à se nier elle-même ; ses faiblesses (objet mal défini, pauvreté théorique et épistémologique) expliquent le rôle qu'elle a joué dans la réorganisation inégalitaire de l'espace et de la société. Elle est aussi menacée parce que le territoire intéresse urbanistes, planificateurs, économistes, sociologues, ethnologues, politologues, historiens, démographes : « notre objet sera mieux étudié par d'autres », se plaignait V. D. Dennison (1981). Le risque est celui de l'éclatement, que d'autres appellent « dépècement » (Max Sorre, 1957), anarchie, ou licence : on passe du **pluralisme** (diversité maîtrisée) à la **licence** (absence de règles communes). Pour Santos, la discipline est menacée plus par elle-même que par les disciplines voisines.",
        },
        {
          b: "retenir",
          t: [
            "Santos : science cooptée par une technologie à objectifs économiques ; la méthodologie remplace la méthode ; fragmentation (séparation plutôt qu'autonomie) et insularité des sciences sociales.",
            "Le succès pratique n'est pas un signe de vérité (affirmation du conséquent) : l'argument écarte le relativisme pragmatique et suppose que la science a sa propre norme.",
            "Santos refuse le déterminisme technologique, tout en reconnaissant le rôle des progrès scientifiques et techniques.",
            "Remède : une science autonome, orientée par ses fins propres ; les sciences sociales, sciences de base d'un futur choisi parmi des possibles.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["usage-echange"], type: "vraifaux",
      affirmation: "Un savoir produit pour être vendu est jugé d'abord sur sa valeur d'usage.",
      juste: false,
      pourquoi: "Faux : un savoir produit pour être vendu est jugé sur sa valeur d'échange, c'est-à-dire sur ce que le marché en paie. Sa valeur d'usage (son utilité pour comprendre) peut être élevée ou faible sans que cela change son prix.",
    },
    {
      id: "e2", niveau: 1, notions: ["usage-echange"], type: "qcm",
      question: "Que désigne la valeur d'échange d'un bien, au sens de Marx repris par Ake ?",
      options: [
        o("Ce qu'un marché en paie, ou la quantité d'autres biens qu'il permet d'obtenir", "Oui : c'est la définition de la valeur d'échange, qu'on oppose à la valeur d'usage.", true),
        o("Son utilité pour celui qui s'en sert", "C'est la valeur d'usage, non la valeur d'échange.", false),
        o("Sa vérité", "La vérité n'est pas une valeur au sens de cette distinction économique.", false),
        o("Le temps nécessaire à la lire ou à la comprendre", "Cela n'a rien à voir avec la distinction entre usage et échange.", false),
      ],
    },
    {
      id: "e3", niveau: 1, notions: ["genese"], type: "vraifaux",
      affirmation: "Montrer que les sciences sociales sont nées avec le capitalisme prouve que leurs résultats sont faux.",
      juste: false,
      pourquoi: "Faux : c'est un sophisme génétique. L'origine sociale d'un savoir peut expliquer des angles morts et des questions jamais posées, mais elle ne décide pas de la vérité de ses résultats.",
    },
    {
      id: "e4", niveau: 1, notions: ["developpement"], type: "qcm",
      question: "Qu'est-ce que l'ethnocentrisme ?",
      options: [
        o("Prendre sa propre société comme étalon pour juger toutes les autres", "Oui : c'est le défaut qu'Ake reproche à l'étude du développement, calquée sur l'image des pays industrialisés.", true),
        o("Refuser de comparer les sociétés entre elles", "Au contraire : l'ethnocentrisme compare, mais avec un seul étalon.", false),
        o("Étudier uniquement les sociétés du Sud", "L'ethnocentrisme ne concerne pas le choix des terrains mais l'étalon des jugements.", false),
        o("Utiliser trop de mathématiques en sciences sociales", "Ce n'est pas le reproche d'Ake ; sa critique porte sur le modèle et non sur la formalisation.", false),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["said"], type: "nombre",
      question: "En quelle année paraît *Orientalism* d'Edward Said ?",
      reponse: 1978,
      pourquoi: "L'ouvrage paraît en 1978 (traduction française chez Seuil en 1980).",
    },
    {
      id: "e6", niveau: 1, notions: ["crises"], type: "vraifaux",
      affirmation: "Selon Burke, une crise d'autorité est un accident extérieur à la vie d'une discipline.",
      juste: false,
      pourquoi: "Faux : pour Burke, les crises d'autorité font partie du développement des disciplines ; elles créent l'environnement dans lequel les idées nouvelles sont imposées ou combattues.",
    },
    {
      id: "e7", niveau: 2, notions: ["demande-offre", "reflexivite"], type: "qcm",
      question: "Pour Ake, qu'est-ce qui limite surtout le développement des sciences sociales ?",
      options: [
        o("Les conditions de production et de consommation du savoir", "Oui : la marchandisation, la dépendance de l'offre envers la demande et l'intérêt de carrière sont, selon lui, le principal obstacle.", true),
        o("La complexité de leur objet", "C'est ce qu'Ake écarte : l'obstacle est moins la complexité de l'objet que les conditions sociales de production.", false),
        o("L'absence de méthode statistique", "Ake ne met pas en cause la technique statistique.", false),
        o("Le refus de comparer les sociétés", "Ce n'est pas son diagnostic.", false),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["etat-classes"], type: "qcm",
      question: "Lequel de ces motifs ne figure pas parmi ceux qu'Ake attribue à l'État comme consommateur de science ?",
      options: [
        o("Satisfaire la curiosité désintéressée des citoyens", "Oui : ce n'est pas un des quatre moteurs d'Ake (accumulation, arbitrage, rivalité avec le privé, rivalité entre États).", true),
        o("Entretenir les conditions de l'accumulation du capital", "C'est le premier motif d'Ake.", false),
        o("Arbitrer entre fractions du capital privé", "C'est le deuxième motif.", false),
        o("Rivaliser avec les autres États-nations", "C'est le quatrième motif, lié à l'impérialisme et aux luttes coloniales.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["ideologie"], type: "vraifaux",
      affirmation: "Naturaliser une catégorie, c'est présenter comme naturel un trait qui est historique.",
      juste: true,
      pourquoi: "Vrai : c'est le procédé idéologique que dénonce Ake (par exemple présenter l'individualisme avide comme une donnée de nature humaine alors qu'il est un produit historique du capitalisme).",
    },
    {
      id: "e10", niveau: 2, notions: ["braillard"], type: "qcm",
      question: "Qu'appelle-t-on, avec Robert Cox, une théorie de résolution de problèmes ?",
      options: [
        o("Une théorie qui accepte l'ordre donné comme cadre et cherche à en régler les difficultés", "Oui : elle s'oppose à la théorie critique, qui demande comment cet ordre est advenu et peut changer.", true),
        o("Une théorie qui refuse toute application pratique", "Au contraire : elle vise la solution de problèmes pratiques.", false),
        o("Une théorie purement mathématique", "La notion ne dépend pas du formalisme.", false),
        o("Une théorie qui rejette l'idée de système", "Elle peut très bien s'en servir ; Braillard critique l'usage normatif de cette idée.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["foucault"], type: "qcm",
      question: "Pour Foucault, le pouvoir est d'abord...",
      options: [
        o("Productif : il produit des savoirs, des objets, des individus", "Oui : le pouvoir n'est pas seulement répressif ; il produit du réel et des rituels de vérité.", true),
        o("Une chose qu'une classe possède et qu'elle utilise contre les autres", "C'est une conception qu'il refuse : le pouvoir est un ensemble de rapports de force diffus.", false),
        o("Exclusivement répressif", "Il rejette précisément cette conception.", false),
        o("Une illusion produite par l'idéologie", "Il se méfie de la notion d'idéologie ; le pouvoir est pour lui bien réel.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["institutionnalisation"], type: "nombre",
      question: "Combien d'éléments le modèle de Terry Clark juge-t-il nécessaires au développement d'un nouveau domaine (idées, individus de talent, appui institutionnel) ?",
      reponse: 3,
      pourquoi: "Trois : de bonnes idées, des individus de talent, un appui institutionnel adéquat. Burke estime ces trois éléments nécessaires mais non suffisants.",
    },
    {
      id: "e13", niveau: 2, notions: ["coloniale"], type: "qcm",
      question: "Selon Burke, quel courant de la sociologie coloniale de l'Algérie a protégé les populations musulmanes face aux colons ?",
      options: [
        o("Les Bureaux arabes", "Oui : administration militaire des affaires indigènes (1844), qui décrivait les structures tribales et s'est souvent opposée aux colons.", true),
        o("Les amateurs et explorateurs civils", "Ils étaient liés aux intérêts des colons.", false),
        o("Les durkheimiens de l'université", "Ils ne s'intéressaient guère à la sociologie coloniale et préféraient les sources écrites.", false),
        o("La *Revue internationale de sociologie*", "Cette revue n'est pas un courant de la sociologie coloniale algérienne.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["said"], type: "vraifaux",
      affirmation: "Pour Said, l'orientalisme décrit simplement l'Orient tel qu'il est.",
      juste: false,
      pourquoi: "Faux : pour Said, l'orientalisme est un discours de pouvoir qui construit l'objet qu'il prétend décrire ; il le représente comme essentiellement différent, statique et passif, au service de la domination.",
    },
    {
      id: "e15", niveau: 2, notions: ["developpement"], type: "vraifaux",
      affirmation: "La théorie de la modernisation (Rostow, Parsons) décrit le développement comme un chemin que les sociétés du Sud devraient suivre vers le modèle occidental.",
      juste: true,
      pourquoi: "Vrai : c'est le courant dominant des années 1950-1960 que critique Ake pour son ethnocentrisme ; la théorie de la dépendance en propose une critique.",
    },
    {
      id: "e16", niveau: 3, notions: ["crises"], type: "qcm",
      question: "Pourquoi la première crise de l'orientalisme français (1890-1914) n'a-t-elle pas donné une discipline moderne, selon Burke ?",
      options: [
        o("Elle dépendait d'une conjoncture politique précise qui a disparu, et la discipline était trop politisée, avec des acteurs marginaux", "Oui : c'est son argument (incertitude marocaine, ouverture entre libéraux, Première Guerre mondiale, marginalité de l'École d'Alger).", true),
        o("Les orientalistes n'avaient aucune idée neuve", "Ils en avaient (historicité, diversité des peuples musulmans) ; ce sont les conditions qui ont manqué.", false),
        o("Personne ne s'y intéressait", "Une revue comme la *Revue du monde musulman* en est un contre-exemple.", false),
        o("La crise s'est transformée en une révolution paradigmatique durable", "C'est le contraire de ce que dit Burke.", false),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["praxis"], type: "formaliser",
      phrase: "Si une théorie est vraie, alors elle réussit en pratique.",
      dictionnaire: { p: "la théorie est vraie", q: "la théorie réussit en pratique" },
      attendue: "p → q",
    },
    {
      id: "e18", niveau: 3, notions: ["praxis"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "Si une théorie est vraie, elle réussit en pratique (p : elle est vraie ; q : elle réussit). Or elle réussit. Peut-on conclure qu'elle est vraie ? Si l'argument n'est pas valide, donne un contre-exemple.",
    },
    {
      id: "e19", niveau: 3, notions: ["demande-offre"], type: "validite",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      consigne: "p : la compétence d'un chercheur a une valeur marchande ; q : les groupes dominants la reconnaissent ; r : elle relève de l'orthodoxie. L'argument d'Ake est-il valide ? (On ne demande pas si les prémisses sont vraies.)",
    },
    {
      id: "e20", niveau: 3, notions: ["relativisme", "foucault"], type: "validite",
      premisses: ["p → q", "p → ¬q"],
      conclusion: "¬p",
      consigne: "p : la thèse « aucun énoncé n'est vrai » est vraie ; q : il existe un énoncé vrai. Si p, alors il existe un énoncé vrai (la thèse elle-même) ; si p, alors il n'en existe aucun. Peut-on conclure que p est fausse ?",
    },
    {
      id: "e21", niveau: 3, notions: ["genese"], type: "validite",
      premisses: ["p"],
      conclusion: "q",
      consigne: "p : la théorie est née dans un contexte colonial ; q : la théorie est fausse. Peut-on conclure q de p ? Si l'argument n'est pas valide, donne un contre-exemple.",
    },
    {
      id: "e22", niveau: 3, notions: ["technoscience"], type: "qcm",
      question: "Que signifie, chez Santos, « la méthodologie remplace la méthode » ?",
      options: [
        o("Les procédés techniques prennent la place de la démarche de connaissance et de ses finalités", "Oui : c'est le trait d'un savoir instrumentalisé, coopté par une technologie aux objectifs économiques.", true),
        o("La science abandonne toute règle", "Au contraire : elle est saturée de procédés, mais sans finalité de compréhension.", false),
        o("On remplace l'expérience par le calcul", "Ce n'est pas le sens de la distinction.", false),
        o("La méthode devient plus rigoureuse", "Santos y voit un appauvrissement, non un progrès.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["foucault"], type: "qcm",
      question: "Dans *Surveiller et punir* (1975), que soutient Foucault à propos du pouvoir et du savoir ?",
      options: [
        o("Qu'il n'y a pas de relation de pouvoir sans constitution corrélative d'un champ de savoir, et inversement", "Oui : c'est la formule du couple « pouvoir-savoir », qui décrit une implication mutuelle, non une identité.", true),
        o("Que le savoir est neutre et n'a aucun rapport avec le pouvoir", "C'est la thèse que Foucault conteste.", false),
        o("Que le pouvoir n'est qu'une répression qui interdit de savoir", "Foucault insiste au contraire sur le caractère productif du pouvoir.", false),
        o("Que tout énoncé est faux parce qu'il est l'effet d'un pouvoir", "Ce serait confondre origine et vérité ; c'est la thèse forte que l'on n'attribue pas à Foucault sans réserve.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["objections-said"], type: "vraifaux",
      affirmation: "Les critiques de l'orientalisme sont toutes postérieures à *L'orientalisme* de Said.",
      juste: false,
      pourquoi: "Faux : Anouar Abdel-Malek (« L'orientalisme en crise », 1963) et Abdallah Laroui (*La crise des intellectuels arabes*, 1974) l'ont précédé ; Said a lui-même été critiqué ensuite (Clifford, Lewis, Ahmad, al-Azm).",
    },
    {
      id: "e25", niveau: 3, notions: ["braillard", "ideologie"], type: "qcm",
      question: "Pourquoi Braillard juge-t-il idéologique le concept d'interdépendance ?",
      options: [
        o("Il présente comme symétrique une relation asymétrique et masque ainsi le conflit d'intérêts", "Oui : il proclame un intérêt commun, alors que la stratification et la dépendance demeurent (rapport Brandt, échec du nouvel ordre économique international).", true),
        o("Parce qu'il est faux que les pays échangent entre eux", "Braillard ne nie pas les échanges ; il critique la manière de les présenter.", false),
        o("Parce que le mot vient de l'économie", "L'origine disciplinaire du mot n'est pas son argument.", false),
        o("Parce qu'il est trop mathématique", "Ce n'est pas le reproche.", false),
      ],
    },
    {
      id: "e26", niveau: 4, notions: ["reflexivite"], type: "qcm",
      question: "Pourquoi Ake ne voit-il pas dans le marxisme une réponse définitive au problème des sciences sociales ?",
      options: [
        o("Parce que, défini par sa négation de l'orthodoxie, il reste lié à elle et ne dit pas ce qui se passe au-delà", "Oui : produit et antithèse des sciences orthodoxes, il forme avec elles une unité dialectique.", true),
        o("Parce qu'il a été réfuté par l'expérience", "Ce n'est pas l'argument d'Ake.", false),
        o("Parce que les sociétés socialistes ont supprimé toute aliénation", "Ake dit le contraire : il y retrouve des problèmes de marchandisation et d'aliénation.", false),
        o("Parce que le marxisme n'étudie pas la société", "Il l'étudie ; la question porte sur son autonomie scientifique.", false),
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["etat-classes"], type: "vraifaux",
      affirmation: "Selon Ake, le caractère de classe des sciences sociales est un simple accident, dû à l'appropriation par une classe d'un système de sciences objectives.",
      juste: false,
      pourquoi: "Faux : Ake écarte l'explication par l'usage et retient la nature et la genèse : le caractère de classe est constitutif, né de la différenciation des classes et du besoin de maîtriser les rapports humains. Les conditions de production (marchandisation) le renforcent sans en être la seule cause.",
    },
    {
      id: "e28", niveau: 4, notions: ["said", "objections-said"], type: "qcm",
      question: "Quel fait contredit le plus directement l'idée d'un orientalisme pur instrument d'autorité imposé de l'extérieur ?",
      options: [
        o("La collaboration de lettrés indiens à un dictionnaire sanscrit-anglais et l'usage des travaux orientalistes par les nationalistes", "Oui : l'orientalisme est un produit négocié, qui porte les germes de sa propre destruction (Cohn, Kopf, selon Burke).", true),
        o("La publication de la *Description de l'Égypte*", "Elle est liée à l'expédition de 1798 et va plutôt dans le sens de Said.", false),
        o("L'existence des Bureaux arabes", "Elle illustre un savoir administratif colonial, non un démenti.", false),
        o("Le fait que Renan était philologue", "La philologie est justement ce que Said analyse.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["relativisme"], type: "qcm",
      question: "Parmi ces formulations, laquelle s'autoréfute ?",
      options: [
        o("« Aucun énoncé n'est vrai : tout énoncé n'est que l'effet d'un pouvoir »", "Oui : elle est elle-même un énoncé ; la supposer vraie, c'est admettre qu'il y a un énoncé vrai, ce qu'elle nie.", true),
        o("« Tout savoir naît dans des conditions sociales qui orientent les questions posées »", "Thèse faible : conditionné ne veut pas dire faux, elle ne se contredit pas.", false),
        o("« Certains savoirs ont servi la domination coloniale »", "Énoncé historique limité, sans autoréférence.", false),
        o("« Le financement oriente le choix des sujets de recherche »", "Thèse empirique, vérifiable cas par cas.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["technoscience"], type: "formaliser",
      phrase: "La méthodologie ne remplace la méthode que si le savoir est instrumentalisé.",
      dictionnaire: { p: "la méthodologie remplace la méthode", q: "le savoir est instrumentalisé" },
      attendue: "p → q",
    },
    {
      id: "e31", niveau: 4, notions: ["said", "coloniale"], type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "p : l'orientalisme se borne à décrire fidèlement l'Orient ; q : il ne contient pas de stéréotypes figés. Si p, alors q. Or la sociologie coloniale de l'islam contient des stéréotypes figés (non q). L'argument est-il valide ?",
    },
    {
      id: "e32", niveau: 4, notions: ["praxis"], type: "validite",
      premisses: ["p → q", "¬p"],
      conclusion: "¬q",
      consigne: "p : la théorie est vraie ; q : elle réussit en pratique. Si elle est vraie, elle réussit ; elle n'est pas vraie ; donc elle ne réussit pas. L'argument est-il valide ? Si non, donne un contre-exemple (c'est le cas de l'astrologie ou de la médecine humorale).",
    },
    {
      id: "e33", niveau: 4, notions: ["institutionnalisation"], type: "qcm",
      question: "Que veut dire Victor Karady en jugeant l'école de Durkheim institutionnellement faible malgré son autorité intellectuelle ?",
      options: [
        o("Qu'elle avait du prestige d'idées mais peu de postes, d'autonomie envers la philosophie et de débouchés pour ses diplômés", "Oui : prestige intellectuel et prestige institutionnel sont deux choses.", true),
        o("Qu'elle n'avait aucune idée neuve", "C'est le contraire : elle avait une grande autorité intellectuelle.", false),
        o("Qu'elle avait manqué de soutien politique", "Elle avait au contraire des protecteurs ; la faiblesse est institutionnelle, non politique.", false),
        o("Qu'elle avait été interdite à l'université", "Elle était enseignée en faculté des lettres.", false),
      ],
    },
    {
      id: "e34", niveau: 5, notions: ["relativisme", "praxis"], type: "qcm",
      question: "Quelle prémisse de l'argument de Santos permet d'écarter l'idée que l'utilité pour les commanditaires décide de la vérité d'une théorie ?",
      options: [
        o("Une théorie fausse peut réussir en pratique", "Oui : le succès n'est donc pas un signe de vérité ; l'utilité ne peut remplacer la vérité comme critère (Bunge, 1966).", true),
        o("Les commanditaires paient toujours pour des théories vraies", "Si c'était vrai, l'utilité serait un bon indice ; l'argument tient précisément à ce qu'il n'en est rien.", false),
        o("Les théories vraies sont toujours inutiles", "Rien de tel n'est soutenu.", false),
        o("La science n'a aucun critère propre", "C'est la thèse relativiste que l'argument vise à écarter.", false),
      ],
    },
    {
      id: "e35", niveau: 5, notions: ["foucault", "relativisme"], type: "qcm",
      question: "Quel est le sens de l'objection d'Habermas au « cryptonormativisme » de Foucault ?",
      options: [
        o("Foucault critique le pouvoir sans dire au nom de quelle norme, et ne peut dire pourquoi résister vaut mieux que se soumettre", "Oui : la critique suppose des normes (liberté, justice) que la généalogie ne fournit pas ; Chomsky, Fraser, Taylor font des objections voisines.", true),
        o("Foucault prétend que tout énoncé est faux", "Il n'a jamais soutenu cela ; l'objection porte sur les normes de sa critique, non sur la vérité des énoncés.", false),
        o("Foucault ignore l'histoire des institutions", "C'est inexact : ses travaux sont historiques et empiriques.", false),
        o("Foucault défend une morale cachée mais contraire aux droits de l'homme", "L'objection ne dit pas cela ; elle dit que la norme implicite n'est pas justifiée.", false),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["objections-said", "genese"], type: "qcm",
      question: "Un lecteur affirme : « Goldziher était un orientaliste européen, donc sa thèse sur les hadiths est fausse. » Quelle est la meilleure réponse ?",
      options: [
        o("C'est un sophisme génétique : on évalue la thèse sur ses arguments, ses sources et ses datations, tout en pouvant se demander ce que sa position rendait invisible", "Oui : la discussion sérieuse (par exemple celle d'al-Aʿẓamī sur les sources) porte sur les arguments, non sur l'origine de l'auteur.", true),
        o("L'origine de l'auteur décide de la vérité de sa thèse", "C'est l'erreur à éviter.", false),
        o("Il faut accepter la thèse, puisque les orientalistes sont des philologues", "C'est la déférence à l'autorité, l'erreur symétrique.", false),
        o("Il est impossible d'évaluer une thèse sans connaître l'auteur", "On peut et on doit l'évaluer sur ses arguments, même si le contexte éclaire les questions posées.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["technoscience"], type: "qcm",
      question: "Quelle est la position de Santos sur le rapport entre technique et histoire ?",
      options: [
        o("Il refuse le déterminisme technologique, tout en reconnaissant le rôle fondamental des progrès scientifiques et techniques", "Oui : il se range du côté de ceux qui parlent d'« illusion technologique ».", true),
        o("Il soutient que la technique conduit l'histoire", "C'est le déterminisme technologique qu'il refuse.", false),
        o("Il nie que la science ait un rôle productif", "Il affirme au contraire que la science a un rôle productif direct.", false),
        o("Il estime que la science est indépendante de la technique", "Il parle d'interdépendance : la science précède la technique mais sa réalisation lui est subordonnée.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["reflexivite", "relativisme"], type: "vraifaux",
      affirmation: "Si tout savoir est situé historiquement et socialement, on peut en conclure que la thèse « tout savoir est situé » ne peut pas être vraie.",
      juste: false,
      pourquoi: "Faux : être situé n'est pas être faux (sophisme génétique). Seule la thèse forte (« aucun énoncé n'est vrai ») s'autoréfute ; la thèse « tout savoir est conditionné » s'applique à elle-même sans contradiction, mais perd sa force pour dénoncer un savoir en particulier.",
    },
  ],
};
