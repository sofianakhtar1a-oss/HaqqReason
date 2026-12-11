import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingHistoire: Chapitre = {
  id: "ling-histoire",
  titre: "Linguistique : naissance et courants (Dauzat)",
  resume:
    "La linguistique vue par Albert Dauzat en 1912 : son objet et sa méthode, de la grammaire comparée aux néo-grammairiens, les résistances (Bréal, Whitney), la psychologie et la sociologie du langage, et ce que la science a corrigé depuis.",
  notions: [
    { id: "projet", nom: "Dauzat, son projet de 1912, les quatre points de vue sur le langage" },
    { id: "methode", nom: "Objet et méthode : transmission, évolution insensible, inconscience, sciences connexes" },
    { id: "comparee", nom: "Grammaire comparée et philologie romane (Schlegel, Bopp, Grimm, Diez)" },
    { id: "phases", nom: "Les trois phases et l'évolution cyclique des langues" },
    { id: "origine", nom: "L'origine du langage au XIXe siècle : révélation, instinct, phénoménisme" },
    { id: "neogram", nom: "Les néo-grammairiens : constance des lois phonétiques et analogie" },
    { id: "ecoles", nom: "Résistances : Sayce, Whitney, Jespersen, Bréal ; perfectibilité ou neutralité" },
    { id: "psycho", nom: "Psychologie du langage : Whitney, Darmesteter, Wundt, Marbe et Thumb" },
    { id: "socio", nom: "Sociologie du langage : Durkheim, Meillet, imitation et causes sociales" },
    { id: "neoling", nom: "Les néo-linguistes : ondes, emprunt, Schuchardt" },
    { id: "bilan", nom: "Le bilan de 1912 et ce que la linguistique a corrigé depuis" },
  ],
  sections: [
    {
      id: "projet",
      titre: "Dauzat et son projet",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre ouvre la série des sept chapitres de linguistique du domaine. Il s'appuie sur un livre précis, écrit à un moment précis : *La Philosophie du langage*, d'Albert Dauzat, publié chez Flammarion en 1912 dans la collection « Bibliothèque de philosophie scientifique ». Dauzat (1877-1955) y propose à un public cultivé, non spécialiste, une synthèse de ce que la science du langage savait alors. Il deviendra plus tard l'un des grands dialectologues et spécialistes des noms de famille et de lieux en France.",
        },
        {
          b: "p",
          t: "Lis donc ce chapitre comme un **document d'époque** : tu y vois la linguistique telle qu'un bon connaisseur la présentait en 1912, avec ses certitudes et ses angles morts. Chaque fois que la science a depuis corrigé une thèse, le chapitre le dit. Une règle vaut pour tout le reste : quand Dauzat, comme beaucoup de ses contemporains, parle de « race » ou d'hérédité à propos des langues, nous écartons ce vocabulaire. Une langue ne se transmet pas par le sang : un enfant parle la langue des gens qui l'élèvent, quelle que soit son ascendance.",
        },
        {
          b: "histoire",
          titre: "Quarante ans de progrès",
          t: "Dauzat part d'un repère : *La Vie du langage* de William Dwight Whitney (1827-1894), publiée aux États-Unis en 1875 sous le titre *The Life and Growth of Language* et traduite en français en 1877, était la première grande synthèse accessible de la science du langage. Trente-sept ans plus tard, la linguistique a, dit-il, changé de méthodes et de champ, et acquis une rigueur qui l'approche des sciences de la nature. Une chose reste hors d'atteinte : l'origine du langage, faute de documents (voir la section « Origine du langage »).",
        },
        { b: "h", t: "Le langage a deux faces" },
        {
          b: "def",
          titre: "parole, ou langage (au sens de Dauzat)",
          t: [
            "Pour Dauzat, le langage se présente sous **deux aspects** : les **sons** (la forme des mots, ce qu'on entend) et les **sens** (le contenu, l'idée exprimée). La parole est un ensemble de signes sonores servant à exprimer la pensée et à la transmettre d'un humain à un autre.",
            "C'est une définition de travail, utile pour classer les recherches. Elle n'est pas une théorie du signe.",
          ],
        },
        {
          b: "piege",
          titre: "Ne lis pas Saussure dans Dauzat",
          t: "Les deux « faces » de Dauzat font penser au signifiant et au signifié, mais le *Cours de linguistique générale* de Saussure n'est publié qu'en 1916, quatre ans après le livre de Dauzat. Chez Dauzat, la distinction sons/sens sert à répartir les disciplines ; elle ne dit rien de l'arbitraire du signe ni de la valeur dans un système. Pour la théorie du signe, voir le chapitre « Le langage et le signe » de ce domaine.",
        },
        { b: "h", t: "Quatre points de vue, quatre disciplines" },
        {
          b: "cartes",
          items: [
            { titre: "Des sons articulés", t: "Le langage comme production et perception de sons : c'est le terrain de la **phonétique**. Avec la sémantique, c'est la seule branche que Dauzat juge « définitivement constituée » en 1912." },
            { titre: "Un instrument de la pensée", t: "Le langage exprime des idées : c'est le terrain de la **sémantique**, l'étude des sens et de leurs changements." },
            { titre: "Un fait social", t: "Une langue appartient à un groupe, vit par lui et change avec lui : c'est le terrain de la **sociologie du langage**, discipline encore jeune." },
            { titre: "Un objet d'écriture", t: "Le langage est aussi fixé par des signes écrits, qui réagissent sur la prononciation et sur l'usage." },
          ],
        },
        {
          b: "rem",
          titre: "« Sémantique » : un mot, plusieurs sens",
          t: "Chez Dauzat, la **sémantique** est celle que Michel Bréal a baptisée et développée (voir la section « Résistances ») : l'étude des sens, de leurs changements et des rapports grammaticaux, vue sous l'angle de l'histoire et de la psychologie. Elle ne coïncide pas avec la sémantique logique de Tarski ou de Montague, qui construit des théories de la vérité et de la référence : pour celle-là, voir le chapitre « Sens, référence, vérité et signification ».",
        },
        {
          b: "rem",
          titre: "Science et décision",
          t: "Dauzat souligne que la linguistique est une science **purement spéculative**, c'est-à-dire théorique, mais qu'elle touche des questions pratiques : langue internationale, réforme de l'orthographe, enseignement de la grammaire et des langues. Son rôle n'est pas de trancher ces débats, mais d'en établir les données. C'est la distinction entre décrire les faits et prescrire une norme : voir le chapitre « Grammaire, logique et norme (linguistique) ».",
        },
        {
          b: "def",
          titre: "postulat d'uniformité",
          t: [
            "Les milieux et les faits diffèrent d'une langue à l'autre, dit Dauzat, mais **les principes et les lois d'évolution sont les mêmes partout** : il utilise donc surtout le français comme réservoir d'exemples et croit pouvoir généraliser. Les mêmes causes produisent les mêmes effets, comme pour le corps ou l'intelligence.",
            "C'est un **postulat**, non un résultat : il rend la généralisation possible, il n'est pas démontré. La linguistique historique l'a gardé sous la forme du *principe d'uniformité* (les processus que nous observons aujourd'hui valent pour le passé), que Labov et d'autres ont mis au centre de la sociolinguistique historique ; elle a en revanche appris que les structures des langues sont bien plus variées qu'un seul exemple européen ne le laisse deviner.",
          ],
        },
        { b: "h", t: "Le plan de l'ouvrage : histoire interne, histoire externe" },
        {
          b: "p",
          t: "Dauzat annonce que le caractère le plus saillant du langage est la **diversité infinie des langues**, qui résulte de l'évolution. Il distingue deux façons d'écrire cette histoire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Histoire interne", t: "Ce qui arrive aux éléments d'une langue : changements de sons, changements analogiques, emprunts, formations savantes." },
            { titre: "Histoire externe", t: "Ce qui arrive aux langues entre elles et dans la société : dialectes, langues spéciales, lutte des idiomes, langues nationales et littéraires." },
          ],
        },
        {
          b: "rem",
          titre: "Expliquer la diversité des langues",
          t: "Pour Dauzat, la diversité des langues s'explique scientifiquement par l'**évolution divergente** : une même langue, parlée par des groupes séparés, change différemment selon les milieux et les époques, et finit par donner des langues distinctes. La linguistique décrit ainsi un mécanisme ; elle ne se prononce pas sur le sens que les traditions religieuses donnent à cette diversité. Le récit de Babel (Genèse 11) y lit une division imposée aux hommes, le Coran (30:22) un signe de Dieu : voir le chapitre « Le langage et le signe ».",
        },
        {
          b: "p",
          t: "Sa méthode, longtemps « latente », est devenue en quelques décennies cohérente et précise, quoique encore discutable sur plusieurs points : le reste du chapitre raconte comment.",
        },
      ],
    },
    {
      id: "methode",
      titre: "Objet et méthode",
      blocs: [
        { b: "h", t: "Un objet qui s'apprend et qui change" },
        {
          b: "def",
          titre: "transmission du langage",
          t: [
            "Le langage passe **oralement** d'une génération à l'autre, surtout par l'enfant au sein de sa famille ; l'école, le livre et la lecture n'y jouent, d'après Dauzat, qu'un rôle très faible. Il vaut mieux dire qu'une langue **ne se transmet pas comme un objet : elle s'apprend à nouveau à chaque génération**.",
            "Victor Henry (1850-1907) distinguait le langage *transmis*, appris de la bouche de la mère, spontané, et le langage *appris* à l'école, plus conscient. Dans les deux cas, c'est une acquisition. Pour le débat moderne sur l'acquisition (Chomsky, Pinker), voir les chapitres « Langage, pensée, cognition et traduction » et « Le langage et le signe ».",
          ],
        },
        {
          b: "def",
          titre: "évolution insensible",
          t: "Chaque enfant reproduit **imparfaitement** la langue de ses parents ; chaque individu n'apporte qu'une part infime au changement. D'une génération à l'autre, les différences sont invisibles. Mais elles s'accumulent, et en quelques siècles elles transforment une langue : le latin parlé est devenu les langues romanes.",
        },
        {
          b: "ex",
          titre: "Du latin aux langues romanes",
          t: "Personne, à aucun moment, n'a « décidé » que *caballus* deviendrait *cheval*. Chaque génération a prononcé presque comme la précédente ; mille ans plus tard, le mot ne ressemble plus à son ancêtre. L'évolution est une dérive sans auteur.",
        },
        { b: "h", t: "L'argument de l'inconscience" },
        {
          b: "p",
          t: "Dauzat reprend une thèse centrale de l'école des néo-grammairiens (voir plus bas) : les changements de prononciation et les analogies sont **inconscients**. Il la fonde sur une asymétrie d'attention.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Quand on parle ou qu'on écoute, l'attention va au sens, non à la forme des mots. (prémisse 1)",
            "Les petits changements de forme et de prononciation passent donc inaperçus. (de 1)",
            "Inaperçus, ils ne sont ni corrigés ni empêchés : ils s'accumulent. (de 2)",
            "Donc les changements de forme jouent un rôle prépondérant dans l'évolution des langues, sans que personne les ait voulus. (conclusion)",
          ],
        },
        {
          b: "rem",
          titre: "Ce que la science a nuancé",
          t: "Inconscient ne veut pas dire sans cause ni sans direction. La sociolinguistique de William Labov (à partir des années 1960) a montré que nombre de changements naissent « par le bas », sous le seuil de la conscience des locuteurs, ce qui confirme Dauzat sur un point ; mais d'autres changements sont remarqués, imités ou combattus (prestige d'une prononciation, correction scolaire). Dauzat l'accorde lui-même pour les langues modernes : l'école, le livre et l'écriture réagissent sur l'usage et limitent le domaine de l'inconscient.",
        },
        { b: "h", t: "Une science qui a besoin des autres" },
        {
          b: "cartes",
          items: [
            { titre: "Acoustique (physique)", t: "Analyse des sons de la parole." },
            { titre: "Anatomie et physiologie", t: "Les organes de la parole et leur fonctionnement." },
            { titre: "Psychologie", t: "Images auditives et motrices, association des idées." },
            { titre: "Sociologie", t: "Le langage comme institution d'un groupe." },
            { titre: "Géographie et histoire", t: "Rapport des langues aux événements et à la configuration du sol." },
          ],
        },
        { b: "h", t: "Trois aspects de la science" },
        {
          b: "def",
          titre: "statique, cinématique, dynamique",
          t: [
            "Au début de son livre IV, Dauzat emprunte à la mécanique trois aspects de l'étude des langues. La **statique** décrit un état de langue et classe ses éléments (sons selon la hauteur, la durée, l'intensité, le timbre ; formes, flexions, classes de mots, syntaxe descriptive). La **cinématique** décrit les mouvements, c'est-à-dire les évolutions. La **dynamique** cherche leurs lois et leurs causes (changements de sons, analogies, syntaxe historique).",
            "Cette répartition annonce, sans l'égaler, la distinction que Saussure fera entre **synchronie** et **diachronie** : voir le chapitre « Le langage et le signe ».",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Phonétique", t: "La science des sons de la parole, point de départ physique et physiologique. C'est la branche la plus avancée : ses lois sont rigoureuses et approchent la vérité." },
            { titre: "Sémantique", t: "La science des rapports entre les sons et les concepts, donc du sens. Plus lente à se constituer, à cause de la complexité de la pensée." },
          ],
        },
        {
          b: "def",
          titre: "méthodes de Meyer-Lübke",
          t: "Le romaniste Wilhelm Meyer-Lübke (1861-1936) distingue trois méthodes que Dauzat cite : la méthode **systématique** (classer), la méthode **biologique** (l'histoire des sons, des formes, des mots) et la méthode **paléontologique** (rechercher de quelle langue une autre dérive et quelles influences elle a subies).",
        },
        { b: "h", t: "Qu'est-ce qu'un fait linguistique ?" },
        {
          b: "rem",
          titre: "Des « possibilités permanentes »",
          t: "John Stuart Mill avait défini la matière comme une « possibilité permanente de sensation » (*An Examination of Sir William Hamilton's Philosophy*, 1865). Dauzat applique la formule aux faits de langage : ils ne sont pas des objets qu'on tient en main, mais des **dispositions répétables**, qui reviennent dans des conditions données, existent à l'état virtuel et sont liées à des êtres déterminés (les locuteurs). Ils varient insensiblement d'un village à l'autre, brusquement à la frontière d'un pays roman et d'un pays germanique.",
        },
        { b: "h", t: "Classer : étapes et pièges" },
        {
          b: "p",
          t: "Pour classer les parlers, Dauzat distingue quatre étapes : l'**individu**, l'**agglomération** qui parle de la même façon, la **famille linguistique**, puis le **groupe de familles apparentées** (l'indo-européen rassemble ainsi le grec, le latin, le celtique, le germanique, le slave, l'arménien, le sanskrit…). Quand une famille coïncide avec un groupe, comme le basque, il n'y a que trois étapes. Le détail des familles est l'objet du chapitre « Dialectes, familles de langues et étymologie (linguistique) ».",
        },
        {
          b: "piege",
          titre: "La ressemblance de surface",
          t: "Whitney reprochait aux classifications d'autrefois de regrouper d'après une ressemblance superficielle, comme si on classait ensemble les feuilles vertes, le papier vert, les ailes d'insectes vertes et les minéraux verts. Le critère retenu doit refléter une diversité **essentielle** de la chose classée, et non un accident. C'est exactement l'exigence de la définition par le genre et la différence : voir le chapitre « Les cinq universaux » (de la logique « La logique arabe classique (manṭiq) »).",
        },
        {
          b: "rem",
          titre: "Philosophes et linguistes",
          t: "Les philosophes reprochent aux linguistes de ne pas être assez venus chez eux ; Dauzat répond que l'ignorance est réciproque, et que les philosophes ont ignoré les linguistes aussi longtemps que les linguistes les ont ignorés. Les « antinomies » dont parle Victor Henry (voir la section « Résistances ») lui paraissent résolubles par un travail commun. Ce chapitre et son domaine tentent ce travail.",
        },
      ],
    },
    {
      id: "comparee",
      titre: "Grammaire comparée (Bopp, Grimm, Diez)",
      blocs: [
        {
          b: "p",
          t: "Pour Dauzat, la linguistique naît de la **grammaire**, et s'en détache au cours du XIXe siècle. Sa première grande étape est la comparaison des langues, qui donne à la science son premier objet propre : ce qui est apparenté, et comment.",
        },
        {
          b: "histoire",
          titre: "De l'Inde à l'Europe",
          t: [
            "L'attention se porte sur le **groupe indo-européen** quand des savants découvrent les ressemblances entre le sanskrit, le grec, le latin et les langues germaniques. William Jones, juge en Inde, les évoque dans un discours de 1786 ; Henry Colebrooke travaille sur les textes sanskrits ; Friedrich Schlegel (1772-1829) publie en 1808 *Ueber die Sprache und Weisheit der Indier* (« Sur la langue et la sagesse des Indiens »).",
            "Puis la méthode se fixe. Les noms qui comptent chez Dauzat sont ceux de Franz Bopp et de Jacob Grimm pour le domaine indo-européen et germanique, et de Friedrich Diez pour le domaine roman.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Franz Bopp (1791-1867)", t: "Fondateur de la grammaire comparée des langues indo-européennes ; sa *Grammaire comparée* paraît à partir de 1833 et le consacre. Il compare les formes grammaticales (flexions) pour établir la parenté." },
            { titre: "Jacob Grimm (1785-1863)", t: "Fonde la linguistique germanique. Son nom reste attaché à la « loi de Grimm » sur le passage des consonnes (voir le chapitre « Sons, lois phonétiques et écriture (linguistique) »)." },
            { titre: "Friedrich Diez (1794-1876)", t: "Fonde la linguistique des langues romanes avec sa *Grammatik der romanischen Sprachen* (1836-1844). François Raynouard est son précurseur, encore incertain." },
            { titre: "Vulgarisateurs", t: "Auguste Brachet (*Grammaire historique de la langue française*, 1869) et, parmi les érudits français, Paulin Paris : ils communiquent ces notions au grand public." },
          ],
        },
        {
          b: "rem",
          titre: "Une date de la source corrigée",
          t: "Dauzat donne 1854 pour la *Grammaire des langues romanes* de Diez ; ce chiffre ne correspond pas à la première édition, qui paraît de 1836 à 1844. Cette date est celle que nous retenons.",
        },
        {
          b: "p",
          t: "Le passage de la grammaire **comparée** à la grammaire **historique** s'achève quand l'idée d'**évolution**, que Darwin (*L'Origine des espèces*, 1859) a mise en pleine lumière, s'applique aux langues. August Schleicher (1821-1868), l'un des chefs de file allemands, la reprend explicitement dans une lettre ouverte sur la théorie de Darwin et la science du langage (1863) ; Whitney, plus tard, y trouvera une analogie utile (voir la section « Psychologie et sociologie »).",
        },
        { b: "h", t: "Des synthèses trop pressées" },
        {
          b: "p",
          t: "Devenue ambitieuse, la jeune science veut fixer les lois générales des évolutions avant d'avoir étudié les détails. Dauzat parle de **synthèses prématurées** : Max Müller (1823-1900) explique les changements par l'altération phonétique et la contraction progressive des mots ; Sayce, par la loi du moindre effort, empruntée à la mécanique, et par une origine individuelle des changements, ensuite propagés par imitation.",
        },
        {
          b: "def",
          titre: "théorie des trois phases",
          t: [
            "Selon la **théorie des trois phases**, toutes les langues auraient traversé le même parcours : une phase **agglutinante** (des éléments accessoires sont accolés à la racine), une phase **flexionnelle** (les éléments se soudent et les formes varient : *amo, amas, amat*), enfin un état **analytique** (le sens passe par des mots-outils et l'ordre des mots : *je vais l'aimer*). Elle prolonge des classifications de Humboldt et de Bopp et s'est surtout diffusée par Schleicher.",
            "Le tableau paraissait séduisant : les langues anciennes seraient « flexionnelles », les modernes « analytiques », et l'on imaginait ainsi un progrès vers plus de commodité.",
          ],
        },
        {
          b: "def",
          titre: "évolution cyclique",
          t: [
            "La science a transformé la théorie en **évolution cyclique** (ou « cycloïde ») : les langues ne s'arrêtent à aucun état, elles passent sans cesse de l'analytique à l'agglutinatif, puis au flexionnel, avant que l'usure reconstitue de l'analytique. L'histoire linguistique est un perpétuel recommencement. L'indo-européen n'est plus un point de départ, mais l'aboutissement d'une multitude d'évolutions antérieures, et l'on a dû renoncer à la théorie des « radicaux primaires » au-delà desquels il n'y aurait plus rien (idée qu'on trouve notamment chez Victor Henry).",
            "Dauzat y voit le français actuel refaire des flexions : des mots accessoires (*je, tu, il*) se soudent au verbe comme des préfixes (*j'donne*). Certains linguistes ont repris cette idée pour le français parlé, où les pronoms sujets se comportent presque comme des préfixes de conjugaison.",
          ],
        },
        {
          b: "histoire",
          titre: "La grammaticalisation",
          t: "Le cycle décrit par Dauzat a reçu un nom : Antoine Meillet (1866-1936) parle en 1912, dans un article sur « l'évolution des formes grammaticales », de **grammaticalisation**, le processus par lequel un mot plein devient un élément grammatical. L'idée a été développée plus tard par Paul Hopper et Elizabeth Traugott. Exemple : le futur français *chanterai* vient du latin populaire *cantare habeo* (« j'ai à chanter »), où *habeo* est devenu une simple terminaison.",
        },
        { b: "h", t: "La linguistique rompt avec la grammaire" },
        {
          b: "def",
          titre: "descriptivisme scientifique",
          t: [
            "En même temps, la linguistique renonce à tout but **didactique** : elle n'est plus faite pour enseigner à bien parler, mais pour observer et expliquer. C'est l'attitude du savant devant la nature, que Gaston Paris (1839-1903) résume ainsi dans son discours sur la poésie du Moyen Âge : étudier comme les sciences naturelles, « non à juger ni à prouver », mais à connaître et à comprendre.",
            "On distingue donc la **description** (ce que les gens disent) de la **norme** (ce qu'il faudrait dire). C'est la distinction entre fait et valeur, que la philosophie morale reprend (voir le domaine « Morale et métaéthique ») ; son application au langage est l'objet du chapitre « Grammaire, logique et norme (linguistique) ».",
          ],
        },
        { b: "h", t: "Une division du travail" },
        {
          b: "p",
          t: "Le XIXe siècle se spécialise. Dauzat cite Georg Curtius pour le grec, Wilhelm Corssen pour le latin, puis des spécialistes de l'arménien, du perse ancien, du vieux slave, du celtique, des langues modernes, des patois ; d'autres s'occupent des familles finno-ougrienne, chinoise ou bantoue. Personne ne peut plus embrasser l'ensemble, mais cette division du travail permet un défrichement méthodique. (Dauzat range aussi Theodor Benfey, indianiste, parmi les spécialistes d'une famille précise ; ce rattachement est douteux et n'est pas repris ici.)",
        },
        {
          b: "histoire",
          titre: "Mesurer le chemin parcouru",
          t: [
            "Dauzat compare les ouvrages de fondation et leurs héritiers. Du côté indo-européen : la *Grammaire comparée* de Bopp (à partir de 1833), puis le *Grundriss der vergleichenden Grammatik der indogermanischen Sprachen* (1886-1900) de Karl Brugmann (1849-1919) et Berthold Delbrück (1842-1922) en plusieurs volumes, puis l'*Introduction à l'étude comparative des langues indo-européennes* de Meillet (1903). Du côté roman : la grammaire de Diez, puis celle de Meyer-Lübke (à partir de 1890).",
            "Il y voit une grammaire historique devenue **synthèse** : elle réunit l'histoire politique, sociale et littéraire, et l'étude des sons, des formes, du vocabulaire et de la syntaxe. L'exemple français est l'*Histoire de la langue française des origines à nos jours* de Ferdinand Brunot (1860-1938), dont le premier tome paraît en 1905.",
          ],
        },
        {
          b: "retenir",
          t: [
            "La grammaire comparée établit la parenté des langues par la comparaison des formes (Bopp, Grimm, Diez).",
            "Elle devient historique quand l'idée d'évolution s'y applique.",
            "Les synthèses trop rapides (trois phases, racines primitives) sont abandonnées pour l'évolution cyclique.",
            "La linguistique cesse d'être normative : elle décrit et explique.",
          ],
        },
      ],
    },
    {
      id: "origine",
      titre: "Origine du langage",
      blocs: [
        {
          b: "p",
          t: "Vers le milieu du XIXe siècle, la science discute avec passion de l'**origine du langage**. Les grandes familles de réponses (don divin, convention, cri et onomatopée, disposition innée, pression sociale), et la discussion de la tradition islamique entre *tawqīf* (le mot est appris par révélation) et *iṣṭilāḥ* (le mot est posé par convention), sont déjà exposées dans le chapitre « Le langage et le signe ». Cette section présente ce que Dauzat y ajoute : un débat de savants de son siècle, et le jugement qu'il porte sur lui.",
        },
        { b: "h", t: "Bonald : le langage a été donné" },
        {
          b: "def",
          titre: "thèse de la révélation du langage (Bonald)",
          t: "Louis de Bonald (1754-1840), dans sa *Législation primitive* (1802), soutient que le langage a été **donné** à l'homme par Dieu. Dauzat range cette position parmi celles des « philosophes théologiens » qu'il écarte au nom de la science. Voici l'argument, reconstruit en ses étapes.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Penser exige déjà un langage (« l'homme pense sa parole avant de parler sa pensée », formule qu'on attribue à Bonald). (prémisse 1)",
            "Inventer un langage exige de penser. (prémisse 2)",
            "Donc l'homme, qui ne pense pas sans langage et ne peut avoir de langage sans penser, n'a pas pu inventer le langage. (de 1 et 2)",
            "Il n'y a que deux origines possibles : l'invention par l'homme, ou le don. (prémisse 3, souvent restée implicite)",
            "Donc le langage a été donné. (conclusion)",
          ],
        },
        {
          b: "piege",
          titre: "Le dilemme caché",
          t: "L'argument est solide jusqu'à l'étape 3. La conclusion, elle, repose sur une prémisse que Bonald ne démontre pas : il n'y a pas de troisième voie. Or on peut penser que pensée et langage ont émergé **ensemble et progressivement**, chacun soutenant l'autre, ce qui dissout la circularité apparente. C'est un cas de faux dilemme : voir le chapitre « Les sophismes : les reconnaître, y répondre » (de la logique « Argumentation formelle »). La première prémisse est aussi discutable : on pense sans mots (images, gestes), et le chapitre « Langage, pensée, cognition et traduction » traite de ce rapport.",
        },
        {
          b: "rem",
          titre: "Un écho dans la tradition islamique",
          t: "Les juristes-théologiens (uṣūliyyūn) qui défendent la convention (*iṣṭilāḥ*) ont eu à répondre à une objection du même type : pour s'entendre sur des mots, il faut déjà pouvoir communiquer, donc posséder un langage. Les partisans de la convention répondent que l'accord initial a pu passer par le geste et le fait de montrer, qui n'exigent pas de mots. Ceux du *tawqīf* y voient au contraire un indice que le langage a d'abord été enseigné. Le débat est donc à la fois linguistique, logique (circularité, régression) et exégétique (voir le verset 2:31 discuté dans le chapitre « Le langage et le signe »). Il ne se ramène pas à un affrontement entre foi et science.",
        },
        { b: "h", t: "Müller et Renan : l'instinct" },
        {
          b: "p",
          t: "Max Müller et Ernest Renan (*De l'origine du langage*, 1848) refusent la révélation et invoquent un **instinct primitif** : à l'aube de l'humanité, chaque objet ou chaque idée aurait suggéré le même mot à tous les membres du groupe, puis cet instinct se serait atrophié faute d'usage. L'idée s'appuie sur la racine (Müller y voyait des « types phonétiques » : on a surnommé sa théorie, par moquerie, « ding-dong »), sur l'onomatopée, sur l'harmonie imitative et sur le langage enfantin.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La racine *flu*", t: "Elle exprimerait l'idée de couler, d'abord comme imitation du bruit du fleuve." },
            { titre: "La syllabe *ma*", t: "On la trouve dans « mère » : sanskrit *mātar*, grec dorien *mātēr*, latin *mater*, italien *mamma*. Elle serait le cri spontané du nouveau-né qui appelle sa mère. Roman Jakobson (1960) a repris la question sur un plan différent : les mots enfantins *mama* et *papa* s'expliquent par l'ordre d'apparition des sons chez l'enfant." },
          ],
        },
        {
          b: "def",
          titre: "explication par « vertu dormitive »",
          t: [
            "Dauzat juge la thèse de l'instinct sans valeur scientifique : l'**instinct** est un postulat qui n'explique rien, pas plus pour l'origine du langage que pour la formation des flexions (Sayce parlait d'un « inflexional instinct »). C'est, dit-il, le raisonnement de la médecine scolastique pour qui « l'opium fait dormir parce qu'il a une vertu dormitive ».",
            "Une explication est **circulaire** quand elle invoque une faculté dont le seul contenu est l'effet à expliquer. La formule vient de Molière (*Le Malade imaginaire*, 1673, où un candidat médecin répond en latin que l'opium endort *quia est in eo virtus dormitiva*). Voir, pour la pétition de principe, le chapitre « Les sophismes : les reconnaître, y répondre » (de la logique « Argumentation formelle »).",
          ],
        },
        {
          b: "ex",
          titre: "Circulaire ou informative ?",
          t: "« Le langage existe parce que l'homme a l'instinct de parler » est circulaire : l'instinct n'est connu que par le fait de parler. « Le langage a été sélectionné parce qu'il sert à argumenter et à gagner du prestige » est une hypothèse qui prédit autre chose que le fait même (des coûts, des comportements, des traces) et peut être mise à l'épreuve : elle peut être fausse, mais elle n'est pas vide.",
        },
        { b: "h", t: "Le tournant phénoméniste" },
        {
          b: "p",
          t: "Vers 1870, les linguistes se méfient de plus en plus des spéculations et des hypothèses trop vastes. On s'aperçoit que chercher l'origine du langage a fait perdre beaucoup de temps autour d'un problème qui n'est pas du domaine de la science positive. La linguistique, renonçant à empiéter sur la philosophie et à chercher les causes premières, devient rigoureusement **phénoméniste** : elle s'en tient aux faits observables. C'est dans ce climat que la Société de linguistique de Paris écarte la question en 1866 (voir « Le langage et le signe »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucun document ne remonte au-delà de l'écriture, donc de quelques millénaires. (prémisse 1)",
            "La reconstruction comparative n'atteint que des idiomes hypothétiques, qui ne sont pas des langues attestées. (prémisse 2)",
            "Ce qui est hors d'atteinte des documents et de la comparaison n'est pas du domaine d'une science positive. (prémisse 3)",
            "Donc l'origine du langage est hors science. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat ajoute que même l'indo-européen reconstruit est hypothétique, et qu'il n'est pas une langue primitive : il suppose lui-même de longues évolutions antérieures (voir la section précédente).",
        },
        {
          b: "rem",
          titre: "Ce que la science a repris",
          t: "La prémisse 3 est une décision de méthode, non une vérité. La paléoanthropologie, la génétique, l'éthologie et les sciences cognitives ont rouvert la question : l'article de Marc Hauser, Noam Chomsky et W. Tecumseh Fitch (*Science*, 2002) distingue ce qui, dans la faculté de langage, est partagé avec d'autres espèces et ce qui est propre à l'homme. Dauzat avait donc raison de dire que la réponse ne vient pas des documents écrits ; il avait tort de croire que cela fermait la question.",
        },
        {
          b: "retenir",
          t: [
            "Bonald : le langage est un don, car il faut penser pour inventer et parler pour penser. Reste à justifier qu'il n'y ait pas de troisième origine.",
            "Müller et Renan : un instinct primitif. Dauzat y voit une explication circulaire (la « vertu dormitive »).",
            "Après 1870 : la linguistique, phénoméniste, renonce à l'origine ; les sciences cognitives et la paléoanthropologie l'ont depuis rouverte.",
          ],
        },
      ],
    },
    {
      id: "neogrammairiens",
      titre: "Les néo-grammairiens",
      blocs: [
        {
          b: "histoire",
          titre: "Leipzig, 1870-1880",
          t: [
            "Les **néo-grammairiens** (en allemand *Junggrammatiker*, d'abord un sobriquet moqueur) sont de jeunes linguistes allemands, groupés autour de l'université de Leipzig : August Leskien (1840-1916), Hermann Osthoff (1847-1909), Karl Brugmann (1849-1919), Hermann Paul (1846-1921), puis Berthold Delbrück (1842-1922). Leur manifeste est la préface de 1878 qu'Osthoff et Brugmann donnent aux *Morphologische Untersuchungen*.",
            "Pour Dauzat, ils ont **dégagé la méthode** de la linguistique, qui l'apparente aux sciences expérimentales ; les philosophes l'ignorent presque. Leurs théories collent surtout aux sons : ils furent avant tout des phonéticiens. Dauzat les juge triomphants, en Allemagne comme en France, dès la fin du siècle. Le chef de file théoricien est Hermann Paul, avec ses *Prinzipien der Sprachgeschichte* (1880), un traité de principes de l'histoire des langues.",
          ],
        },
        { b: "h", t: "Deux piliers" },
        {
          b: "def",
          titre: "constance des lois phonétiques",
          t: [
            "Pour les néo-grammairiens, une **loi phonétique** n'a pas d'exception : dans un même parler, à une même époque et dans les mêmes conditions, un même son évolue de la même façon dans tous les mots. Le changement de son a une cause **physiologique** (Paul y voit un déplacement du « sens musculaire », c'est-à-dire de la sensation motrice de l'articulation), il agit mécaniquement et **sans que les locuteurs le veuillent**.",
            "Le second pilier est l'**analogie** : les formes se corrigent les unes sur les autres par association d'idées, c'est-à-dire par un processus **psychologique**. Elle est, pour eux, le facteur primordial des changements de formes et de sens.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Loi phonétique", t: "Cause physiologique, régularité, inconscience. Elle explique les changements de sons." },
            { titre: "Analogie", t: "Cause psychologique : l'association des idées rapproche des formes. Elle explique les écarts à la régularité et les changements de formes." },
          ],
        },
        {
          b: "p",
          t: "Le système est cohérent : la phonétique obéit à des lois aveugles, l'analogie à des tendances de l'esprit, et ce que les lois ne prévoient pas s'explique par l'une de ces causes. L'analogie est étudiée dans le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        { b: "h", t: "Que faire d'une exception ?" },
        {
          b: "p",
          t: "Dire qu'une loi n'a pas d'exception n'empêche pas de rencontrer des mots qui paraissent la violer. Dauzat énumère les **trois cas** où l'exception n'est qu'apparente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Une loi secondaire", t: "La loi a été mal formulée : une condition (un voisinage de sons, une place de l'accent) n'avait pas été repérée. Exemple célèbre : en 1875, Karl Verner a expliqué des exceptions à la loi de Grimm par la place de l'accent indo-européen (voir le chapitre « Sons, lois phonétiques et écriture (linguistique) »)." },
            { titre: "2. Une action analogique", t: "L'analogie a refait une forme que la loi avait modifiée. Exemple latin : *honōs* est devenu *honor* sous l'influence des cas obliques (*honōris*), où le *s* entre voyelles était déjà devenu *r*." },
            { titre: "3. Un mot savant ou emprunté", t: "Le mot est entré dans la langue après l'époque où la loi jouait : elle n'a pu s'y appliquer. Exemple : *festival*, *régal*, qui font *festivals*, *régals*, alors que le pluriel populaire de *cheval* est *chevaux*." },
          ],
        },
        {
          b: "ex",
          titre: "Cheval, chevaux",
          t: "En ancien français, un *l* devant une consonne se vocalise en *u* : le pluriel *chevals* devient *chevaus*, écrit *chevaux* (le *x* note ici le groupe *-us* ; *-aux* est un résultat régulier). Le singulier *cheval* garde son *l* parce qu'il n'est pas devant une consonne. Les mots savants ou empruntés tardivement (*festival*, *régal*) n'ont pas subi la vocalisation, et gardent *-als*. L'exception n'est qu'apparente : elle est expliquée par la date d'entrée du mot dans la langue.",
        },
        {
          b: "piege",
          titre: "« Sans exception » ne veut pas dire « dans tous les mots »",
          t: "La constance affirme que, **dans les mêmes conditions**, le même son subit le même sort. Elle ne dit pas que tout mot présentant le son change, ni que le changement s'observe dans toutes les langues ou à toute époque. Quand un mot échappe à la loi, les néo-grammairiens ne concluent pas que la loi est fausse : ils cherchent l'une des trois explications.",
        },
        {
          b: "rem",
          titre: "Une loi qui ne peut pas être réfutée ?",
          t: "L'objection est classique : si chaque contre-exemple est expliqué par une loi secondaire, une analogie ou un emprunt, comment la loi pourrait-elle jamais être réfutée ? La réponse des néo-grammairiens est que ces échappatoires **ne sont pas gratuites** : on doit pouvoir *trouver* la loi secondaire, *montrer* l'analogie, *dater* l'emprunt. Une exception qu'on ne parvient à expliquer d'aucune de ces trois façons garde toute sa force contre la loi. La question générale de la protection d'une théorie par des hypothèses auxiliaires est traitée dans le chapitre « Réfutabilité, démarcation et critique de la falsification » (du domaine « Philosophie des sciences »).",
        },
        { b: "h", t: "L'exemple de Gaston Paris" },
        {
          b: "p",
          t: "Dauzat rapporte la démonstration de Gaston Paris : tous les mots français dont la syllabe accentuée vient d'un *ō* latin en syllabe libre (ouverte) aboutissent à *eu* (écrit parfois *eur* ou *eux*), sans exception, une fois écartées les lois secondaires et l'analogie.",
        },
        {
          b: "ex",
          titre: "Du latin *ō* au français *eu*",
          t: "*flōrem* donne *fleur*, *dolōrem* donne *douleur*, *hōram* donne *heure*, *amorōsum* donne *amoureux*. L'évolution passe par un stade diphtongué (l'ancien français a eu *flour* avant *fleur*). *nōmen* donne pourtant *nom*, avec *o* : c'est une **loi secondaire**, la consonne nasale suivante bloquant l'évolution, et non une exception à la loi.",
        },
        {
          b: "retenir",
          t: [
            "Constance : mêmes conditions, même évolution du son ; cause physiologique, processus inconscient.",
            "Analogie : cause psychologique, qui refait les formes.",
            "Une exception se résout par une loi secondaire, une analogie ou un emprunt.",
            "Ces échappatoires ne valent que si on peut les établir sur des faits.",
          ],
        },
      ],
    },
    {
      id: "ecoles",
      titre: "Objections et écoles",
      blocs: [
        {
          b: "p",
          t: "L'inconscience de toutes les transformations n'a pas été admise d'emblée. Les philosophes ont peu protesté, mais plusieurs écoles de linguistes ont proposé d'autres explications. Dauzat en distingue trois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'école italienne", t: "Graziadio Ascoli (1829-1907) : classification des groupes de parlers ; il suppose que des langues antérieures laissent des traces dans celles qui les remplacent. Dauzat parle de « critères ethniques » ; nous retenons seulement l'idée d'un **substrat linguistique**, c'est-à-dire de la langue d'un peuple qui laisse des traces dans celle qui la remplace, sans lien avec l'hérédité biologique (voir « Dialectes, familles de langues et étymologie (linguistique) »)." },
            { titre: "L'école anglaise", t: "Archibald Sayce, Henry Sweet, Otto Jespersen : l'origine individuelle des changements, propagés par imitation ; l'idée de progrès des langues." },
            { titre: "L'école de Bréal", t: "Michel Bréal, en France : la perfectibilité, la volonté dans les changements de sens, des « tendances » plutôt que des lois aveugles." },
          ],
        },
        { b: "h", t: "Sayce et les lois de Grimm" },
        {
          b: "p",
          t: "Dauzat cite Archibald Sayce (1845-1933, *Principes de philologie comparée*) pour expliquer comment la régularité des lois de Grimm pourrait naître sans loi aveugle. Le raisonnement se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un accident rend dominante, dans une branche de la famille indo-européenne, une prononciation particulière d'une lettre. (prémisse 1)",
            "Elle s'établit d'abord dans les mots les plus fréquents, par imitation. (prémisse 2)",
            "Elle s'étend peu à peu à tout le vocabulaire, par facilité ou par goût populaire. (prémisse 3)",
            "Donc l'uniformité remarquable de la permutation des sons s'explique sans loi inconsciente. (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Dauzat objecte que la conclusion contraste avec les prémisses : une extension graduelle devrait laisser des irrégularités, non produire une uniformité. Il reproche aussi à Sayce de confondre la **lettre** et le **son**, ce qui trahit selon lui la répugnance des Anglais d'alors pour la phonétique. L'objection est juste sur ce dernier point. Mais l'idée d'une propagation **graduelle, mot par mot** n'était pas absurde : elle a été reprise comme **diffusion lexicale** par William Wang (1969), et la sociolinguistique de Labov a montré que beaucoup de changements avancent en effet par étapes, dans des mots et des groupes sociaux différents.",
        },
        { b: "h", t: "Whitney, Sweet, Jespersen" },
        {
          b: "p",
          t: "Whitney (avant les néo-grammairiens) fait des évolutions phonétiques l'effet d'un principe d'**économie**, d'une loi de **commodité**, et déclare qu'une société « qui eût pu en choisir d'autres » a « voulu choisir ceux-là ». Dauzat note que ces pages ont vieilli : on y confond une volonté collective avec des causes physiologiques. (Il renvoie à la loi du moindre effort, étudiée dans le chapitre « Sons, lois phonétiques et écriture (linguistique) ».)",
        },
        {
          b: "p",
          t: "Henry Sweet (*A History of English Sounds*, *The Practical Study of Languages*) et Otto Jespersen (1860-1943, *Progress in Language*, 1894) ont mis au point les théories de Sayce et de Whitney : origine individuelle des évolutions, idée de **progrès** (les langues évolueraient vers plus de simplicité et de clarté, c'est-à-dire vers l'état analytique). Dauzat remarque que cette idée de progrès est commune aux Anglais et à l'ancienne école française.",
        },
        { b: "h", t: "Michel Bréal, chef de la résistance française" },
        {
          b: "def",
          titre: "école de Bréal",
          t: [
            "Michel Bréal (1832-1915), professeur au Collège de France, concède aux néo-grammairiens la phonétique et se retire dans la **sémantique**, dont il invente le nom (*Essai de sémantique*, 1897 ; la source indique 1896, ce qui est inexact). Auparavant, il avait publié un *Essai sur la formation des mots nouveaux* (1877).",
            "Il défend la **perfectibilité** des langues et le rôle d'une **volonté** obscure dans les changements de sens : les locuteurs, sans projet clair, tendent à un « mieux ». Aux lois aveugles, il substitue des **tendances**, comme la répartition des sens entre mots voisins ou la spécialisation d'un sens général. La différence avec l'inconscience des néo-grammairiens est, dit Dauzat, de degré plus que de nature.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Perfectibilité (Bréal, Jespersen)", t: "Les langues s'améliorent par des efforts à demi rationnels vers le mieux ; les écrivains y ont un rôle important. Cette position dérive de l'ancienne grammaire." },
            { titre: "Neutralité (néo-grammairiens)", t: "Les changements ne sont ni un perfectionnement ni une décadence. Cette idée a été retenue par la linguistique du XXe siècle : aucune langue n'est plus parfaite ou plus primitive qu'une autre." },
          ],
        },
        {
          b: "piege",
          titre: "Progrès ou simple changement ?",
          t: "Dire d'un état de langue qu'il est « plus clair » ou « plus simple » suppose une mesure qu'il faut fournir. Le passage du flexionnel à l'analytique simplifie une partie du système (moins de désinences) et en complique une autre (ordre des mots, mots-outils). Aucune langue décrite ne manque de moyens d'exprimer les besoins de ses locuteurs ; voilà pourquoi la linguistique parle aujourd'hui de changement, non de progrès.",
        },
        {
          b: "histoire",
          titre: "Des antinomies à la philosophie du langage",
          t: "Dauzat range parmi les ouvrages français de « philosophie du langage » les *Antinomies linguistiques* de Victor Henry (1896), qui pose des oppositions apparemment irréductibles de la science du langage (par exemple entre ce que les locuteurs veulent dire et ce que la langue fait de leurs paroles), l'*Essai de sémantique* de Bréal (1897) et l'*Étude sur les changements phonétiques* de Paul Passy (1890). Il y ajoute, en Allemagne et en Italie, Paul, Wundt et Meyer-Lübke (*Einführung in das Studium der romanischen Sprachwissenschaft*, 1901), et l'ouvrage de Garlanda, *La filosofia delle parole* (1910).",
        },
      ],
    },
    {
      id: "psycho-socio",
      titre: "Psychologie et sociologie",
      blocs: [
        {
          b: "p",
          t: "Le troisième chapitre du livre de Dauzat (psychologues, orientation sociologique) suit quatre fils : la psychologie du langage, de Whitney à Wundt ; la vie du langage et la vie des mots ; les idées linguistiques des sociologues, avec le rôle de l'imitation ; la réaction contre les néo-grammairiens, enfin, qui ramène aux synthèses et aux lois générales. Il annonce ainsi la philosophie du langage.",
        },
        { b: "h", t: "La psychologie du langage" },
        {
          b: "p",
          t: "La sémantique est, dit Dauzat, une branche lente à se constituer. Ses premiers bons travaux sont anglo-américains : Whitney, dans *La Vie du langage* (1875) et *Language and the Study of Language* (1867), donne très peu de place à la phonétique et fait du langage une **institution humaine**, dont l'étude doit se garder de tout fondement exclusivement physiologique. Il défend la psychologie dans la linguistique sans la subordonner à elle : le langage est « l'appareil de la pensée ».",
        },
        {
          b: "def",
          titre: "le langage comme objet naturel (Whitney)",
          t: [
            "Whitney soutient qu'une agglomération de sons formant un mot est une entité aussi **objective** qu'un fossile ou un polype : on peut la déposer sur le papier comme une plante dans un herbier. L'idée d'**évolution** (Darwin) rapproche ainsi la linguistique de la biologie.",
            "Les philologues rigoureux y voient une métaphore abusive : une langue n'est pas un organisme. Dauzat répond qu'il y a plus que des métaphores, car les sciences de la vie et la linguistique entretiennent des rapports nécessaires ; il note cependant l'abus de rapprochements.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Arsène Darmesteter (1846-1888)", t: "*La Vie des mots étudiée dans leurs significations* (1887) : première analyse de la vie lexicale du français, avec la filiation des sens et la valeur exacte de la métaphore et de la métonymie. Il est aussi phonéticien : on lui doit une loi sur la chute des voyelles non accentuées placées entre deux syllabes fortes, illustrée par *dormitōrium* devenu *dortoir*. (La source parle de « loi du proparoxyton » : le terme est inexact, car il désigne autre chose.)" },
            { titre: "Michel Bréal", t: "Voir la section précédente : l'*Essai de sémantique* cherche les « lois intellectuelles du langage » (analogie, polysémie, restriction et extension de sens)." },
            { titre: "Wilhelm Wundt (1832-1920)", t: "*Völkerpsychologie* (« psychologie des peuples »), volume *Die Sprache* (1900). Il reproche aux néo-grammairiens une réaction exagérée contre la psychologie. Delbrück le critique ; les sociologues l'accueillent (compte rendu de *L'Année sociologique*, 1905)." },
            { titre: "Karl Marbe et Albert Thumb", t: "*Experimentelle Untersuchungen über die psychologischen Grundlagen der sprachlichen Analogiebildung* (1901) : première étude expérimentale de l'analogie. En Italie, Benedetto Croce (*Estetica*, 1902) fait du langage une expression, dans une perspective idéaliste." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute évolution phonétique a une cause physiologique (organes de la parole). (prémisse 1)",
            "Elle ne se réalise pourtant que par des opérations mentales : perception, mémoire, association. (prémisse 2)",
            "Donc la phonétique ne peut pas ignorer la psychologie. (conclusion de Wundt)",
          ],
        },
        {
          b: "p",
          t: "Les néo-grammairiens répondent que la psychologie du langage est vague et difficilement vérifiable. Dauzat, qui garde l'édifice néo-grammairien, retient surtout l'argument de Wundt pour les évolutions de sens.",
        },
        { b: "h", t: "La sociologie du langage" },
        {
          b: "p",
          t: "Les sociologues entrent plus récemment dans le champ : ils revendiquent la linguistique comme un de leurs domaines, imposent leurs méthodes, rompent avec les néo-grammairiens (Durkheim, Meillet, Mauss et le cercle de *L'Année sociologique*). Dauzat les juge parfois peu informés des faits.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La parole est une fonction directe des organes vocaux. (prémisse 1)",
            "Or la prononciation varie d'un groupe à l'autre et d'une époque à l'autre, alors que les organes restent les mêmes. (prémisse 2)",
            "Donc la physiologie ne suffit pas à expliquer le changement : il faut une cause sociale (imitation, mode, usage). (conclusion)",
          ],
        },
        {
          b: "p",
          t: "Les sociologues ajoutent qu'expliquer les changements de prononciation par la physiologie reviendrait à expliquer les variations du costume par celles du corps humain. Dauzat répond que les évolutions phonétiques et sémantiques sont **irréductibles à l'imitation** : la constance des lois phonétiques ne s'explique pas par l'imitation.",
        },
        {
          b: "def",
          titre: "origine et propagation d'un changement",
          t: "Paul de Reul distingue deux phases : l'**origine**, qui peut être individuelle, et la **propagation**, qui est sociale (le langage est un phénomène imitatif au premier chef), et qu'on formule ensuite en « loi phonétique ». Cette distinction est restée centrale : l'innovation vient d'un locuteur ; sa généralisation dépend des relations sociales.",
        },
        {
          b: "ex",
          titre: "Qui imite qui ?",
          t: "Dauzat observe que le facteur premier de l'imitation est l'**âge** : l'enfant imite sa mère pour la prononciation, les formes et les sens ; l'adulte n'imite que rarement. Entre idiomes voisins, l'emprunt se limite à des mots ; le contact de deux langues sur un même territoire augmente les échanges de vocabulaire, mais non ceux de phonétique et de morphologie. Il se demande aussi si l'on peut parler d'imitation à propos de phénomènes inconscients.",
        },
        {
          b: "p",
          t: "Il retourne contre les sociologues le reproche qu'ils adressent aux néo-grammairiens (procéder *a priori*, se mettre des œillères pour que les faits paraissent simples) : postuler que l'imitation explique tout est aussi un parti pris, et la minutie de Gaston Paris vaut mieux que les formules générales. Quant à Bourciez, qui disait que les sociologues ne font que changer d'étiquette (luttes de langues, pénétration, sectionnement : des questions déjà historiques), Dauzat lui répond avec Pascal : « la disposition des matières est nouvelle » (*Pensées*). Un nouvel ordre des questions est déjà un apport.",
        },
        {
          b: "def",
          titre: "causes sociales (Meillet)",
          t: [
            "Antoine Meillet défend que, depuis 1870, la linguistique a voulu suivre le développement « naturel » de la langue, et que seul Bréal a protesté ; les innovations spontanées expliquent la transmission, non la formation des **langues communes**, qui est le produit de situations sociales (conquêtes, administration). La linguistique doit chercher les causes sociales des faits de langue et mettre en rapport la structure sociale et la structure linguistique.",
            "Dans *L'état actuel des études de linguistique générale* (leçon d'ouverture au Collège de France, 1906), il en tire une thèse sur les lois : elles sont des **possibilités**, non des nécessités. Elles décrivent des conditions constantes (anatomie des organes, fonctionnement psychique), mais ne permettent de prévoir aucune évolution tant qu'on ne connaît pas l'élément variable : la **structure de la société**. Quand elle change, la langue change.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'anatomie des organes de la parole et le fonctionnement psychique sont des constantes. (prémisse 1)",
            "Or le langage varie. (prémisse 2)",
            "Donc la cause de la variation est ailleurs que dans ces constantes : dans la structure sociale. (de 1 et 2)",
            "Les lois linguistiques ne prédisent rien tant que cet élément variable n'est pas connu. (conclusion)",
          ],
        },
        {
          b: "histoire",
          titre: "Humboldt, précurseur",
          t: "Dauzat voit dans Wilhelm von Humboldt (1767-1835) le précurseur de génie de ce rapprochement, près d'un siècle plus tôt. Dans son livre posthume *Über die Verschiedenheit des menschlichen Sprachbaues* (« Sur la diversité de structure des langues humaines », 1836), Humboldt présente la langue comme une **activité** (*energeia*) et non comme une œuvre achevée (*ergon*), et lie chaque langue à une vision du monde (*Weltansicht*). Pour la suite de ce débat sur le rapport entre langue et pensée, voir le chapitre « Langage, pensée, cognition et traduction ».",
        },
        {
          b: "piege",
          titre: "Langue et « race » : une idée écartée",
          t: "Pour concilier les causes physiologique, psychique et sociale, Dauzat suppose que les organes de la parole varient selon la « race » et le milieu, comme si le palais d'un Allemand différait de celui d'un Français. Nous ne retenons pas cette idée. Les différences anatomiques entre groupes humains n'expliquent pas les différences de prononciation : tout enfant, quelle que soit son ascendance, apprend la langue de son entourage et en acquiert l'accent. Dauzat lui-même écrit qu'une langue ne se transmet pas, mais s'apprend (voir « Objet et méthode »). Retiens la thèse de synthèse sans le vocabulaire racial : les **sons** relèvent d'une cause physiologique et articulatoire, les **sens** d'une cause psychique, et les deux sont conditionnés par des **causes sociales** plus lointaines.",
        },
        {
          b: "rem",
          titre: "L'argot, mauvais exemple de l'anachronisme",
          t: "Les linguistes (Marcel Schwob, Lazare Sainéan) tenaient l'argot des malfaiteurs pour un langage artificiel, un code cryptologique créé pour tromper. Les sociologues (Alfredo Niceforo, Arnold Van Gennep) y voient une langue spéciale normale, née d'un milieu. Dauzat leur donne raison, et ajoute un piège de méthode : l'**anachronisme**, qui consiste à projeter le présent sur le passé. Schwob expliquait l'argot du XVe siècle par des procédés d'aujourd'hui, comme les anagrammes du *louchébem* (l'argot des bouchers, où *boucher* devient *louchébem*), alors que des évolutions anciennes et normales ne s'expliquent pas par des phénomènes modernes très spéciaux. Les langues spéciales sont étudiées dans le chapitre « Analogie, formation des mots et emprunts (linguistique) ».",
        },
        {
          b: "rem",
          titre: "L'école et le livre réagissent sur l'usage",
          t: "Dans les langues contemporaines, l'école, le livre et la volonté de « bien parler » limitent le domaine de l'inconscient : c'est le **choc en retour de l'écriture**. La norme scolaire agit sur l'usage. Voir « Sons, lois phonétiques et écriture (linguistique) » et « Grammaire, logique et norme (linguistique) ».",
        },
        { b: "h", t: "Les néo-linguistes : une réaction au rigorisme" },
        {
          b: "p",
          t: "Vers 1900, le langage paraît à beaucoup plus souple que ne le disent les formules des néo-grammairiens : des accidents leur échappent, comme le langage des enfants, ou les formules de politesse qui devancent les évolutions phonétiques normales. D'où une réaction contre le **rigorisme**, au nom de tendances individualistes opposées à la « force aveugle » des lois universelles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Matteo Bartoli, Giulio Bertoni, Karl Vossler", t: "Les **néo-linguistes** : toute innovation naît de l'imitation du langage d'un autre individu ou d'un autre moment. Ils réduisent les évolutions spontanées, accordent une grande part à l'emprunt, et reprochent aux néo-grammairiens d'avoir obtenu la régularité phonétique « au prix du dérèglement analogique » (Antoine Thomas)." },
            { titre: "La théorie des ondes", t: "Un changement part d'un centre et se propage comme une onde (Johannes Schmidt, 1872), d'où des aires qui se chevauchent. Meillet soutient plutôt la simultanéité du changement sur un territoire ; Meyer-Lübke lie un changement étendu à une unité sociale et politique. Dauzat juge la question indécidée." },
            { titre: "Hugo Schuchardt (1842-1927)", t: "Opposant des néo-grammairiens (*Über die Lautgesetze*, 1885) : une loi phonique varie selon la manière dont les mots sont perçus socialement. Dauzat y associe aussi le nom de Jespersen." },
            { titre: "Dialectes", t: "Dauzat adopte une position moyenne : ni les frontières rigoureuses d'Ascoli, ni la tapisserie uniformément dégradée de Gaston Paris. Il existe quelques limites nettes (la Gironde, les Pyrénées centrales) et des groupes naturels sans frontières précises. Il se range plus près de G. Paris. Voir le chapitre « Dialectes, familles de langues et étymologie (linguistique) »." },
          ],
        },
        {
          b: "p",
          t: "Dauzat conclut que le nouvel esprit « **ajoute sans rien détruire** » et que l'édifice néo-grammairien subsiste. La linguistique sociale, selon Meillet, est la science de demain : elle rend au langage son caractère de fait social et jette un pont entre la science du langage et les sciences de la vie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phonétique", t: "Pont avec la physique et la physiologie." },
            { titre: "Sémantique", t: "Pont avec la psychologie." },
            { titre: "Linguistique sociale", t: "Pont avec la sociologie." },
          ],
        },
      ],
    },
    {
      id: "bilan",
      titre: "Bilan de 1912",
      blocs: [
        {
          b: "p",
          t: "Dans sa conclusion, Dauzat dresse le bilan de la science du langage en 1912. Tout n'est pas connu : beaucoup de groupes de langues le sont mal, et il y a des lacunes irrémédiables pour des idiomes anciens et pour des dialectes actuels qui n'ont pas été inventoriés. Mais la **grammaire historique et comparée** des langues indo-européennes et des groupes dérivés est constituée avec sûreté, et la synthèse est presque achevée pour les familles sémitique et indo-européenne.",
        },
        { b: "h", t: "Ce que tout le monde admet (selon Dauzat)" },
        {
          b: "liste",
          num: true,
          items: [
            "L'évolution des langues est nécessaire et générale.",
            "Les idiomes se segmentent en langues spéciales et en dialectes ; la contrepartie en est l'apparition de langues nationales, qui refoulent les patois.",
            "Les transformations des sons sont régulières et inconscientes.",
            "Les formes et les fonctions sont dominées par l'analogie.",
            "La formation des mots et les changements de sens sont des faits reconnus de l'évolution.",
            "Les emprunts étrangers et les créations savantes sont des facteurs reconnus de l'évolution.",
            "Les méthodes d'observation et d'interprétation sont indiscutées, et perfectionnées par les néo-grammairiens.",
          ],
        },
        { b: "h", t: "Ce qui reste discuté" },
        {
          b: "cartes",
          items: [
            { titre: "L'inconscience de l'analogie", t: "Elle n'est pas universellement admise." },
            { titre: "Les lois de sens", t: "La constance des lois phonétiques est peu contestée, mais la possibilité de lois sémantiques au sens rigoureux est mise en doute." },
            { titre: "Les causes premières", t: "On n'a pas éclairci les causes premières des évolutions phoniques et analogiques, ni leurs divergences selon les milieux." },
            { titre: "Le rigorisme", t: "Les tendances individualistes s'opposent à la « force aveugle » des lois universelles ; la sociologie entre dans la discussion." },
          ],
        },
        {
          b: "p",
          t: "Meillet ajoute que la recherche des **lois générales** doit être l'un des buts principaux de la linguistique. Dauzat y voit le retour aux synthèses, après la longue période d'analyses : c'est le moment de la philosophie du langage.",
        },
        { b: "h", t: "Ce que la linguistique a corrigé ou ajouté depuis" },
        {
          b: "cartes",
          items: [
            { titre: "Le système", t: "En 1916, le *Cours* de Saussure fait de la langue un système de valeurs et sépare synchronie et diachronie ; la linguistique descriptive prend le pas sur l'histoire (voir « Le langage et le signe »)." },
            { titre: "La structure et la syntaxe", t: "Après Saussure, l'école de Prague (Jakobson, Troubetzkoy) fonde la phonologie ; Chomsky (*Syntactic Structures*, 1957) fait de la syntaxe le centre de la théorie (voir « Langage, pensée, cognition et traduction »)." },
            { titre: "La variation sociale", t: "La sociolinguistique de Labov mesure sur des corpus ce que Meillet affirmait : la structure sociale pèse sur les changements. Elle montre aussi qu'un même locuteur varie." },
            { titre: "Race et langue", t: "Le lien supposé entre ascendance biologique et langue est abandonné : la langue est apprise, non héritée." },
            { titre: "L'origine", t: "La question de l'origine, jugée hors science en 1870, est de nouveau étudiée (voir la section « Origine du langage »)." },
          ],
        },
        {
          b: "rem",
          titre: "Bibliographie de l'époque : ouvrages de référence",
          t: "Dauzat cite comme synthèses de son temps les *Prinzipien der Sprachgeschichte* de Hermann Paul (1880, traité de principes de l'histoire des langues), la *Völkerpsychologie* de Wundt (*Die Sprache*), l'*Einführung* de Meyer-Lübke (1901) et *La filosofia delle parole* de Garlanda (1910). Il y voit une confrontation des méthodes d'induction avec les phénomènes phonétiques.",
        },
        { b: "h", t: "La suite du parcours" },
        {
          b: "p",
          t: "Les six chapitres suivants reprennent chacun un thème de l'ouvrage de Dauzat, que celui-ci n'a fait qu'annoncer ici.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le mot et le sens", t: "Le chapitre « Le mot, l'idée et le changement de sens (linguistique) » : polysémie, homonymie, synonymie, causes du changement de sens." },
            { titre: "La langue et la société", t: "Le chapitre « La langue, fait social et historique (linguistique) » : langue et nation, langues internationales, évolution et volonté." },
            { titre: "Les sons et l'écriture", t: "Le chapitre « Sons, lois phonétiques et écriture (linguistique) » : production des sons, lois, orthographe." },
            { titre: "L'analogie et les emprunts", t: "Le chapitre « Analogie, formation des mots et emprunts (linguistique) » : formation des mots, emprunts, argots." },
            { titre: "Dialectes, familles et étymologie", t: "Le chapitre « Dialectes, familles de langues et étymologie (linguistique) » : géographie linguistique, familles, noms de lieux." },
            { titre: "Grammaire, logique et norme", t: "Le chapitre « Grammaire, logique et norme (linguistique) » : critique de la grammaire générale, loi et règle, pédagogie." },
          ],
        },
        {
          b: "retenir",
          t: [
            "En 1912, la linguistique est devenue une science historique et comparative, dont la méthode est fixée par les néo-grammairiens.",
            "Elle explique les changements de sons par des lois régulières, et les formes par l'analogie.",
            "La psychologie (Wundt) et la sociologie (Meillet) y ont ajouté des causes ; Dauzat juge que cela « ajoute sans rien détruire ».",
            "Les résistances de Bréal et des néo-linguistes ont obligé à nuancer le rigorisme, non à le rejeter.",
            "Le vocabulaire racial et l'idée d'hérédité des langues sont abandonnés ; l'origine du langage est de nouveau une question scientifique.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["projet"],
      type: "qcm",
      question: "En quelle année paraît *La Philosophie du langage* d'Albert Dauzat ?",
      options: [
        o("1912", "C'est la date de publication chez Flammarion, dans la « Bibliothèque de philosophie scientifique ».", true),
        o("1875", "C'est la date de *La Vie du langage* de Whitney, le point de départ de Dauzat."),
        o("1916", "C'est la date du *Cours de linguistique générale* de Saussure, publié quatre ans après le livre de Dauzat."),
        o("1957", "C'est la date des *Syntactic Structures* de Chomsky, bien postérieure."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["projet", "bilan"],
      type: "vraifaux",
      affirmation: "En 1912, Dauzat juge que la linguistique est devenue une science à méthode propre, mais que l'origine du langage reste hors d'atteinte faute de documents.",
      juste: true,
      pourquoi: "C'est l'idée directrice de son introduction : la science a gagné en rigueur depuis Whitney (1875), alors que l'origine du langage reste inconnaissable.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["methode"],
      type: "vraifaux",
      affirmation: "Selon Dauzat, une langue se transmet d'une génération à l'autre comme un objet reçu tel quel.",
      juste: false,
      pourquoi: "Une langue s'apprend à nouveau à chaque génération, par imitation de l'entourage, et chaque enfant la reproduit imparfaitement. C'est ce qui explique l'évolution insensible.",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["comparee"],
      type: "qcm",
      question: "Qui fonde la linguistique des langues romanes avec sa *Grammatik der romanischen Sprachen* (1836-1844) ?",
      options: [
        o("Friedrich Diez", "Il est le fondateur de la philologie romane ; Raynouard n'était que son précurseur incertain.", true),
        o("Franz Bopp", "Il fonde la grammaire comparée indo-européenne, pas la linguistique romane."),
        o("Jacob Grimm", "Il fonde la linguistique germanique."),
        o("Michel Bréal", "Il est surtout le fondateur de la sémantique."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["neogram"],
      type: "vraifaux",
      affirmation: "Selon les néo-grammairiens, quand un mot fait exception à une loi phonétique, c'est que la loi est fausse.",
      juste: false,
      pourquoi: "L'exception n'est qu'apparente : elle vient d'une loi secondaire non repérée, d'une action analogique ou d'un emprunt (mot savant ou étranger) hors du champ de la loi.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["origine"],
      type: "qcm",
      question: "Que soutenait Louis de Bonald, dans sa *Législation primitive* (1802), sur l'origine du langage ?",
      options: [
        o("Qu'il a été donné à l'homme par Dieu", "C'est la thèse de la révélation du langage, que Dauzat écarte au nom de la science.", true),
        o("Qu'il vient d'un instinct primitif qui s'est atrophié", "C'est la thèse de Müller et de Renan, que Bonald ne défend pas."),
        o("Qu'il résulte d'un contrat entre les hommes", "C'est la thèse conventionnelle, que Bonald refuse précisément."),
        o("Qu'il est inconnaissable, donc hors science", "C'est la position phénoméniste des linguistes après 1870."),
      ],
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["projet"],
      type: "nombre",
      question: "Combien de points de vue sur le langage Dauzat distingue-t-il (sons, pensée, société, écriture) ?",
      reponse: 4,
      pourquoi: "Quatre : le langage comme ensemble de sons articulés (phonétique), instrument de la pensée (sémantique), fait social (sociologie du langage) et objet d'écriture.",
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["projet", "methode"],
      type: "qcm",
      question: "Quelle est l'explication proprement linguistique de la diversité des langues, selon Dauzat ?",
      options: [
        o("L'évolution divergente du langage selon les milieux et les époques", "Une langue qui se transmet imparfaitement change, et des groupes séparés changent différemment.", true),
        o("Un châtiment divin, comme dans le récit de Babel", "C'est une lecture religieuse qui donne un sens à la diversité ; elle n'est pas une explication linguistique du mécanisme."),
        o("Des inventions arbitraires, langue par langue", "Les langues ne sont pas inventées : elles s'apprennent et changent insensiblement."),
        o("L'hérédité biologique des peuples", "Une langue ne se transmet pas par le sang : l'enfant apprend celle de son entourage."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["methode"],
      type: "qcm",
      question: "Pourquoi, selon Dauzat, les changements de prononciation échappent-ils à la conscience des locuteurs ?",
      options: [
        o("Parce que l'attention va au sens des mots, non à leur forme", "Locuteur et auditeur pensent à ce qui est dit ; les petites variations de forme passent inaperçues et s'accumulent.", true),
        o("Parce que les locuteurs sont trop peu instruits pour les remarquer", "L'argument ne dépend pas du degré d'instruction mais de la place de l'attention."),
        o("Parce que l'écriture les masque toujours", "L'écriture réagit au contraire sur la prononciation dans les langues modernes."),
        o("Parce qu'ils sont imposés par une autorité", "Ils ne sont voulus par personne."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["phases"],
      type: "qcm",
      question: "Dans quel ordre la théorie des trois phases (telle que la résume Dauzat) range-t-elle les états d'une langue ?",
      options: [
        o("Agglutinant, flexionnel, analytique", "C'est l'ordre de la théorie : éléments accolés, puis soudés, puis remplacés par des mots-outils.", true),
        o("Analytique, flexionnel, agglutinant", "C'est l'inverse de la théorie des trois phases."),
        o("Flexionnel, agglutinant, analytique", "La phase flexionnelle suit l'agglutination."),
        o("Analytique, agglutinant, flexionnel", "C'est le début du cycle que décrit l'évolution cyclique, non l'ordre des trois phases."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["phases", "comparee"],
      type: "vraifaux",
      affirmation: "Selon l'évolution cyclique, une langue qui atteint l'état analytique y reste indéfiniment.",
      juste: false,
      pourquoi: "Les langues ne s'arrêtent à aucun état : l'analytique se soude peu à peu en agglutinatif, puis en flexionnel, que l'usure ramène à l'analytique. C'est un perpétuel recommencement.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["ecoles"],
      type: "qcm",
      question: "Quel mot Michel Bréal a-t-il donné à l'étude des changements de sens (*Essai de sémantique*, 1897) ?",
      options: [
        o("Sémantique", "Bréal en est l'inventeur et le premier grand praticien.", true),
        o("Phonétique", "Elle étudie les sons ; Bréal la laisse aux néo-grammairiens."),
        o("Étymologie", "Le mot est bien plus ancien."),
        o("Grammaire comparée", "C'est le nom de la discipline de Bopp."),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["psycho"],
      type: "qcm",
      question: "Quelle est la thèse de Wilhelm Wundt, rapportée par Dauzat, sur la phonétique ?",
      options: [
        o("Les évolutions phonétiques ont une cause physiologique mais se réalisent par des opérations mentales, donc la psychologie compte", "C'est l'argument de la *Völkerpsychologie* contre l'exclusion de la psychologie.", true),
        o("La phonétique n'a aucun rapport avec la psychologie", "C'est la position que Wundt critique chez les néo-grammairiens."),
        o("Les changements de sons sont tous voulus", "Aucune de ces thèses n'est celle de Wundt."),
        o("L'origine du langage est révélée", "C'est la thèse de Bonald."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["socio"],
      type: "qcm",
      question: "Selon Meillet, quel élément explique que les langues varient alors que les organes et le psychisme sont constants ?",
      options: [
        o("La structure de la société", "C'est l'élément variable : quand elle change, la langue change.", true),
        o("L'anatomie des organes de la parole", "C'est précisément une constante."),
        o("L'hérédité biologique d'un peuple", "Cette idée n'explique rien : tout enfant apprend la langue de son entourage."),
        o("La volonté de chaque locuteur", "Meillet cherche des causes sociales, non des volontés individuelles."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["origine"],
      type: "qcm",
      question: "Pourquoi Dauzat compare-t-il la théorie de l'instinct à la « vertu dormitive » de l'opium ?",
      options: [
        o("Parce que l'instinct est un mot qui nomme l'effet à expliquer sans l'expliquer", "Dire que l'homme parle parce qu'il a l'instinct de parler est circulaire.", true),
        o("Parce que l'instinct est un médicament", "La formule vient de Molière et sert de comparaison logique."),
        o("Parce que l'instinct ne produit aucun effet", "Le défaut n'est pas l'absence d'effet, mais l'absence d'explication."),
        o("Parce que l'instinct est une théorie récente", "Elle date du milieu du XIXe siècle."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["bilan", "projet"],
      type: "vraifaux",
      affirmation: "Le *Cours de linguistique générale* de Saussure est antérieur au livre de Dauzat.",
      juste: false,
      pourquoi: "Le *Cours* paraît en 1916, après le livre de Dauzat (1912). Les deux faces « sons » et « sens » de Dauzat ne sont donc pas une application de Saussure.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["neogram"],
      type: "nombre",
      question: "Combien de cas distingue-t-on pour expliquer une exception apparente à une loi phonétique (loi secondaire, analogie, emprunt savant ou étranger) ?",
      reponse: 3,
      pourquoi: "Trois : une loi secondaire non repérée, une action analogique, un mot savant ou emprunté tardivement.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["projet", "ecoles"],
      type: "nombre",
      question: "Combien d'années séparent *La Vie du langage* de Whitney (1875) du livre de Dauzat (1912) ?",
      reponse: 37,
      pourquoi: "1912 − 1875 = 37. Dauzat parle d'environ quarante ans de transformation de la science.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["neogram"],
      type: "qcm",
      question: "Pourquoi le pluriel de *festival* est-il *festivals* alors que celui de *cheval* est *chevaux* ?",
      options: [
        o("*Festival* est un mot entré dans la langue après l'époque où la vocalisation du *l* jouait", "Cas d'un mot savant ou emprunté : la loi n'a pas pu s'y appliquer.", true),
        o("Parce que la loi phonétique a une exception", "Pour les néo-grammairiens, l'exception n'est qu'apparente."),
        o("Parce que les Français aiment les exceptions", "Ce n'est pas une explication."),
        o("Parce que *festival* est un mot trop rare pour changer", "La fréquence peut jouer, mais le motif ici est la date d'entrée du mot."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["neogram"],
      type: "qcm",
      question: "Le latin *nōmen* donne *nom* (avec un *o*), alors que *flōrem* donne *fleur* (avec *eu*). Comment s'en sortent les néo-grammairiens ?",
      options: [
        o("Par une loi secondaire : la consonne nasale suivante bloque l'évolution", "La loi est précisée par une condition ; ce n'est pas une exception, mais un cas où les conditions diffèrent.", true),
        o("En admettant que la loi est fausse", "Ils maintiennent la constance en cherchant la condition manquante."),
        o("En invoquant la volonté des locuteurs", "Ils excluent la volonté des changements phonétiques."),
        o("En niant que *nom* vienne de *nōmen*", "L'étymologie de *nom* est sûre."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["origine"],
      type: "qcm",
      question: "Quelle prémisse implicite l'argument de Bonald utilise-t-il pour passer de « l'homme n'a pas pu inventer le langage » à « le langage a été donné » ?",
      options: [
        o("Il n'y a que deux origines possibles : l'invention ou le don", "C'est la prémisse du dilemme ; elle exclut une émergence progressive, où pensée et langage progressent ensemble.", true),
        o("Tous les peuples parlent la même langue", "La diversité des langues est un fait que Bonald admet."),
        o("La pensée est toujours antérieure au langage", "C'est l'inverse de sa première prémisse."),
        o("Les enfants n'apprennent pas à parler", "Ce serait faux, et ce n'est pas utilisé."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["ecoles"],
      type: "qcm",
      question: "Dauzat reproche à Sayce de confondre la lettre et le son. Que peut-on dire aujourd'hui de l'idée de Sayce, une propagation graduelle de mot en mot ?",
      options: [
        o("Le reproche est fondé, mais l'idée a été reprise sous le nom de diffusion lexicale (Wang, 1969)", "Beaucoup de changements avancent par étapes lexicales, comme la sociolinguistique l'a montré.", true),
        o("Elle est entièrement réfutée par la sociolinguistique", "Au contraire, la diffusion lexicale s'appuie sur des faits."),
        o("Elle démontre que les lois phonétiques sont fausses", "Elle nuance leur régularité sans la nier partout."),
        o("Elle est identique à la théorie de l'instinct", "Sayce parle d'imitation et d'un accident initial, pas d'un instinct."),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["socio"],
      type: "qcm",
      question: "Que conclut l'argument des sociologues sur la physiologie et la prononciation (« expliquer les variations du costume par le corps ») ?",
      options: [
        o("La physiologie ne suffit pas à expliquer le changement : il faut une cause sociale", "Les organes sont les mêmes d'un groupe et d'une époque à l'autre, alors que la prononciation varie.", true),
        o("La physiologie explique tout", "C'est la thèse des néo-grammairiens que l'argument vise."),
        o("L'imitation n'existe pas", "Les sociologues invoquent au contraire l'imitation."),
        o("Les sons ne changent jamais", "Les sons changent : c'est le point de départ."),
      ],
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["psycho"],
      type: "qcm",
      question: "Qu'ont étudié Karl Marbe et Albert Thumb en 1901 ?",
      options: [
        o("L'analogie linguistique, par la psychologie expérimentale", "Leur ouvrage donne la première étude expérimentale de la formation analogique.", true),
        o("L'origine du langage, par les documents écrits", "Leur étude est expérimentale et porte sur l'analogie."),
        o("Les dialectes de la Gironde", "Cette question appartient à la dialectologie."),
        o("Le vocabulaire de l'argot", "Il s'agit de psychologie expérimentale."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["bilan", "socio"],
      type: "qcm",
      question: "Laquelle de ces thèses du début du XXe siècle la linguistique a-t-elle abandonnée ?",
      options: [
        o("Que la langue d'un enfant dépende de l'ascendance biologique de ses parents", "Un enfant apprend la langue de son entourage, quelle que soit son ascendance.", true),
        o("Que les langues évoluent insensiblement par imperfection de la transmission", "Cette idée est restée au cœur de la linguistique historique."),
        o("Que le changement de sons soit régulier dans des conditions données", "La régularité est maintenue, avec des nuances (diffusion lexicale, variation)."),
        o("Que la langue soit un fait social", "C'est une idée centrale de la linguistique moderne."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["comparee"],
      type: "vraifaux",
      affirmation: "La *Grammaire comparée* de Bopp est un ouvrage fondateur de la comparaison des formes des langues indo-européennes, publiée à partir de 1833.",
      juste: true,
      pourquoi: "Bopp (1791-1867) compare les flexions du sanskrit, du grec, du latin et des langues germaniques et fonde ainsi la grammaire comparée.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["neoling"],
      type: "qcm",
      question: "Que soutiennent les néo-linguistes italiens (Bartoli, Bertoni) et Vossler ?",
      options: [
        o("Toute innovation naît de l'imitation du langage d'un autre individu ou d'un autre moment, et l'emprunt joue un grand rôle", "Ils réduisent les évolutions spontanées et reprochent aux néo-grammairiens leur régularité obtenue au prix de l'analogie.", true),
        o("Les lois phonétiques n'ont jamais d'exception", "C'est la thèse des néo-grammairiens, qu'ils critiquent."),
        o("La linguistique ne doit étudier que les sons", "Ils sont plutôt attentifs au contact des langues."),
        o("Toutes les langues viennent de l'indo-européen", "Ce n'est pas leur thèse."),
      ],
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["projet", "methode"],
      type: "vraifaux",
      affirmation: "Le principe d'uniformité de Dauzat (mêmes lois d'évolution dans toutes les langues) est un résultat démontré en 1912.",
      juste: false,
      pourquoi: "C'est un postulat : il rend la généralisation possible à partir du français, sans être démontré. La linguistique l'a gardé sous une forme prudente, tout en découvrant une grande diversité de structures.",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["origine", "ecoles"],
      type: "vraifaux",
      affirmation: "Si penser exige un langage et inventer un langage exige de penser, on peut conclure que le langage a été donné.",
      juste: false,
      pourquoi: "Les deux prémisses montrent seulement que l'homme n'a pas pu inventer le langage d'un coup. Pour conclure à un don, il faut ajouter qu'il n'y a pas d'autre origine possible, ce qui exclut sans preuve une émergence graduelle.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["phases"],
      type: "qcm",
      question: "Lequel de ces faits illustre la grammaticalisation (Meillet, 1912) ?",
      options: [
        o("Le futur *chanterai*, venu du latin populaire *cantare habeo*, où *habeo* est devenu une terminaison", "Un mot plein devient un élément grammatical soudé au verbe.", true),
        o("Le mot *louchébem*, formé par permutation de syllabes à partir de *boucher*", "C'est un procédé d'argot, non une grammaticalisation."),
        o("Le pluriel *festivals*, qui échappe à la vocalisation de *l*", "C'est une exception apparente expliquée par un emprunt."),
        o("Le changement de *dolōrem* en *douleur*", "C'est un changement phonétique."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["neoling"],
      type: "qcm",
      question: "Quelle idée oppose la théorie des ondes (Schmidt, néo-linguistes) à la thèse de Meillet sur la propagation d'un changement phonétique ?",
      options: [
        o("Un changement part d'un centre et se propage, contre un changement simultané sur un territoire", "La question est jugée indécidée par Dauzat.", true),
        o("Le changement est causé par l'écriture, contre sa cause orale", "Ce n'est pas l'objet de la discussion."),
        o("Les langues sont immuables, contre leur variation", "Les deux thèses admettent le changement."),
        o("Le changement est sans cause, contre un changement causé", "Elles discutent de sa propagation."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["ecoles", "psycho"],
      type: "qcm",
      question: "Qui défend la perfectibilité des langues et qui leur oppose la neutralité (ni progrès ni décadence) ?",
      options: [
        o("Bréal et Jespersen défendent la perfectibilité ; les néo-grammairiens la neutralité", "Deux philosophies de l'histoire des langues : la volonté vers le mieux contre la dérive sans progrès.", true),
        o("Les néo-grammairiens défendent la perfectibilité ; Bréal la neutralité", "C'est l'inverse."),
        o("Meillet et Schleicher défendent tous deux la neutralité", "Schleicher pensait les langues en croissance puis en déclin."),
        o("Aucun linguiste ne prend position", "La question est au cœur du débat de 1900."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["socio", "bilan"],
      type: "nombre",
      question: "Combien d'années séparent la leçon de Meillet *L'état actuel des études de linguistique générale* (1906) du *Cours* de Saussure (1916) ?",
      reponse: 10,
      pourquoi: "1916 − 1906 = 10.",
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["socio", "neoling"],
      type: "qcm",
      question: "Dauzat reproche aux néo-grammairiens de procéder *a priori* ; que répond-il aux sociologues qui leur font ce reproche ?",
      options: [
        o("Que le reproche se retourne contre ceux qui postulent que l'imitation explique tout", "C'est l'argument de symétrie : on ne peut pas reprocher un parti pris en en introduisant un autre.", true),
        o("Que les sociologues ont toujours raison", "Il les juge au contraire parfois peu informés des faits."),
        o("Que les néo-grammairiens n'ont jamais postulé quoi que ce soit", "Il admet qu'ils simplifient, mais note la minutie de Gaston Paris."),
        o("Que l'imitation n'existe pas", "Il admet l'imitation, surtout chez l'enfant."),
      ],
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["neogram", "origine"],
      type: "qcm",
      question: "L'objection : « Une loi dont les exceptions sont toutes expliquées par une loi secondaire, une analogie ou un emprunt est irréfutable. » Quelle réponse est la meilleure ?",
      options: [
        o("Ces explications doivent être établies par des faits (une condition trouvée, une analogie montrée, une date d'emprunt) ; une exception inexpliquée reste un contre-exemple", "Les échappatoires ne sont pas gratuites : sans preuve, l'exception pèse contre la loi.", true),
        o("Une loi scientifique n'a jamais besoin d'être testée", "Ce serait renoncer à la science."),
        o("Toute exception est réfutée par définition", "Ce serait ne rien expliquer."),
        o("La linguistique n'est pas une science", "L'objection porte sur la méthode, pas sur le statut de la discipline."),
      ],
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["methode", "psycho"],
      type: "qcm",
      question: "Quelle nuance la sociolinguistique de Labov apporte-t-elle à la thèse de Dauzat selon laquelle les changements sont inconscients ?",
      options: [
        o("Beaucoup de changements naissent sous le seuil de la conscience, mais d'autres sont remarqués, imités ou combattus par les locuteurs", "Cela confirme la thèse sur un point et la limite sur un autre, comme le disait déjà Dauzat à propos de l'école et du livre.", true),
        o("Aucun changement n'est inconscient", "Labov montre le contraire pour une large part."),
        o("Tous les changements sont décidés par des académies", "Aucun fait ne soutient cela."),
        o("Les locuteurs ne changent jamais leur prononciation", "Ils changent sans cesse, parfois sans le savoir."),
      ],
    },
    {
      id: "e37",
      niveau: 5,
      notions: ["origine", "bilan"],
      type: "qcm",
      question: "L'argument phénoméniste conclut que l'origine du langage est hors science. Qu'est-ce qui rend sa troisième prémisse discutable (« ce qui n'est pas accessible par les documents et la comparaison est hors science positive ») ?",
      options: [
        o("C'est une décision de méthode, que d'autres sciences (paléoanthropologie, génétique, sciences cognitives) ont remise en cause", "Elle dépend de ce qu'on admet comme preuve ; l'article de Hauser, Chomsky et Fitch (2002) en est un exemple.", true),
        o("Elle est contradictoire avec les deux premières", "Elle est cohérente avec elles ; c'est sa vérité qui est en cause."),
        o("Elle est prouvée par la linguistique comparée", "La comparaison n'atteint que des idiomes hypothétiques."),
        o("Elle est dite par Bonald", "Bonald défend la révélation, non le phénoménisme."),
      ],
    },
  ],
};
