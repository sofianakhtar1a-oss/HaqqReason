import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lingDialectesFamilles: Chapitre = {
  id: "ling-dialectes-familles",
  titre: "Dialectes, familles de langues et étymologie (linguistique)",
  resume:
    "Les langues dans l'espace et dans le temps selon Dauzat (1912), corrigé par un siècle de recherche : segmentation et dialectes, continuum et isoglosses, substrat, dialectologie et atlas, familles de langues et reconstruction de l'indo-européen, mort et assimilation des langues, datation des changements, étymologie, noms de personnes et de lieux.",
  notions: [
    { id: "segmentation", nom: "Segmentation géographique et sociale ; ses conditions (rupture du lien, isolement, unité politique insuffisante)" },
    { id: "continuum", nom: "Continuum dialectal, isoglosses et faisceaux ; loi de Gaston Paris" },
    { id: "dialecte-langue", nom: "Dialecte, patois et langue : critères linguistiques et critères sociaux" },
    { id: "peuplement", nom: "Frontières dialectales, peuplement et migrations" },
    { id: "ethnie", nom: "L'argument « ethnique » en phonétique et ses objections" },
    { id: "substrat", nom: "Substrat, superstrat, adstrat : l'influence d'une langue sur une autre" },
    { id: "dialectologie", nom: "Naissance de la dialectologie : enquête de terrain, atlas, enquêteur" },
    { id: "geoling", nom: "Géographie linguistique de Gilliéron : lutte et répartition des mots" },
    { id: "famille", nom: "Famille de langues : filiation attestée ou reconstruite, arbre et ondes" },
    { id: "reconstruction", nom: "Reconstruire l'indo-européen : méthode, monde reconstitué, berceau, limites" },
    { id: "autres-familles", nom: "Autres familles, classification corrigée, monogenèse et limites de la comparaison" },
    { id: "mort", nom: "Mort et remplacement des langues : causes et facteurs" },
    { id: "assimilation", nom: "Assimilation imparfaite d'une langue : interférence, simplification, régularisation" },
    { id: "chronologie", nom: "Chronologie relative et absolue des changements de langue" },
    { id: "etymologie", nom: "L'étymologie : définition, méthode, limites" },
    { id: "savant-populaire", nom: "Mots populaires, mots savants, emprunts déguisés, étymologie populaire" },
    { id: "onomastique", nom: "Onomastique : noms de personnes et noms de lieux" },
  ],
  sections: [
    /* ───────────────────────────── 1. Dialectes et frontières ───────────────────────────── */
    {
      id: "dialectes",
      titre: "Dialectes et frontières",
      blocs: [
        {
          b: "p",
          t: "Dauzat appelle **histoire externe** de la langue ce qui lui arrive dans l'espace et dans la société (voir « Linguistique : naissance et courants (Dauzat) », section « Objet et méthode »). Ce chapitre en reprend les grands thèmes : comment une langue se fragmente, comment on classe et on date ses parlers, comment elles meurent, comment on remonte à l'histoire d'un mot. Les forces générales de scission et d'unification sont décrites dans « La langue, fait social et historique (linguistique) », section « Forces d'unification et de divergence » ; on ne les redit pas ici. On y regarde les **résultats** : des dialectes, des frontières, des familles.",
        },
        {
          b: "def",
          titre: "segmentation (géographique et sociale)",
          t: "Dauzat pose une loi : toute langue parlée par un grand nombre d'individus sur un vaste territoire tend à se **segmenter**. La segmentation est **géographique** quand elle produit des **dialectes** (variétés régionales), et **sociale** quand elle produit des langues spéciales (parlers de métier, de milieu, argots : voir « Analogie, formation des mots et emprunts (linguistique) », section « Langues spéciales et argots »). Les deux se superposent : un même locuteur parle un dialecte de sa région et le parler de son métier.",
        },
        { b: "h", t: "Ce qui déclenche la segmentation" },
        {
          b: "p",
          t: "La condition première est la **rupture ou le relâchement du lien social**. Dauzat la lit dans l'histoire du latin : tant que l'Empire romain tient ensemble ses provinces, la langue reste commune ; quand il se disloque, chaque région évolue seule, comme le pouvoir politique se morcelle à l'époque féodale. La même loi vaut aujourd'hui, sous nos yeux, pour les grandes langues exportées sur des continents.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Anglais", t: "Britannique, américain, australien, indien : les vocabulaires, les prononciations et même l'orthographe divergent (Noah Webster impose en 1828, dans son *American Dictionary*, des graphies comme *color* ou *center*). L'intercompréhension reste grande pour l'instant, soutenue par l'écrit et les médias." },
            { titre: "Espagnol et portugais", t: "Dauzat cite l'espagnol d'Amérique du Sud, étudié par Rodolfo Lenz à propos du Chili. Les traits qui séparent l'Amérique de l'Espagne (comme le *seseo*, qui confond *s* et *z*) sont anciens ; le portugais du Brésil s'éloigne de celui du Portugal par la prononciation et certaines tournures." },
            { titre: "Arabe", t: "Une langue écrite commune, l'arabe littéral (*fuṣḥā*), et des parlers maghrébins, égyptiens, levantins, du Golfe, dont l'intercompréhension est limitée. Voir « La langue, fait social et historique (linguistique) » pour la diglossie : on ne la redit pas." },
            { titre: "Français", t: "Les français de Belgique, de Suisse (*septante*, *nonante*), du Québec, d'Afrique : l'unité écrite est forte, mais les mots, les accents et certaines constructions s'écartent de plus en plus." },
          ],
        },
        {
          b: "piege",
          titre: "L'unité politique ne fait pas l'unité linguistique",
          t: "Dauzat remarque que la France mérovingienne puis carolingienne, pourtant unie politiquement, n'a pas conservé l'unité de sa langue, et qu'une fois les divergences installées elles s'accentuent même quand l'unité politique revient : les patois de France se sont **différenciés** du XVe au XIXe siècle sous une monarchie de plus en plus centralisée. Il faut donc distinguer **unification politique** et **unification linguistique**. La seconde exige l'école, l'écrit et un modèle admiré (voir « La langue, fait social et historique (linguistique) »). L'écriture chinoise offre un cas parallèle : une même écriture, fixée très tôt, recouvre des parlers qui divergent au point de ne plus se comprendre.",
        },
        {
          b: "rem",
          titre: "Montagne, isolement, climat et « race »",
          t: "La variété dialectale est plus grande en montagne qu'en plaine : l'isolement réduit les relations, donc la pression d'unité. Le Caucase et la Nouvelle-Guinée, où l'on compte des centaines de langues sur des territoires restreints, en donnent la version extrême. La linguiste Johanna Nichols (*Linguistic Diversity in Space and Time*, 1992) a opposé ces **zones résiduelles**, où les langues se conservent et se multiplient, aux **zones d'expansion** comme la steppe eurasienne, où peu de familles s'étendent loin. Dauzat revient ainsi à un facteur **social** (les contacts), et il note que l'influence du climat et de la race n'est pas élucidée. Elle ne l'est toujours pas : aucune corrélation établie ne les relie à la structure d'une langue (voir la section « Substrat »).",
        },
        { b: "h", t: "Il n'y a pas de dialectes : le continuum" },
        {
          b: "def",
          titre: "dialecte (au sens traditionnel)",
          t: "Dans la conception qu'on enseignait avant la dialectologie, chaque ancienne province, chaque duché ou diocèse avait **son dialecte**, qu'on décrivait d'après le parler de son chef-lieu. La diversité des idiomes était censée calquer les divisions politiques, administratives ou financières : un dialecte bourguignon, un dialecte normand, un dialecte picard, chacun avec ses limites.",
        },
        {
          b: "p",
          t: "Dauzat montre que cette image ne résiste pas à l'enquête. Il en reconstruit l'objection ainsi, d'après les dialectologues de la fin du XIXe siècle.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les parlers d'une même origine se distinguent surtout par leurs sons. (prémisse 1)",
            "Chaque trait phonétique a sa propre **aire** : il occupe une région et pas une autre. (prémisse 2)",
            "Les lignes qui délimitent ces aires se croisent et se chevauchent, sans jamais coïncider toutes. (prémisse 3, établie par la carte)",
            "Donc il n'existe aucune limite unique entre deux groupes de parlers, et le « dialecte » comme bloc aux frontières nettes est une construction de l'esprit. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "La frontière introuvable entre langue d'oïl et langue d'oc",
          t: "Charles de Tourtoulon et Octavien Bringuier furent chargés dans les années 1870 de tracer la limite entre le domaine d'oïl et celui d'oc. Ils partent de l'embouchure de la Gironde avec plusieurs critères, dont deux fameux : le latin *ca-* initial, devenu *cha-* en français (*chat*) mais resté *ca-* en occitan (*cat*), et le *a* accentué libre, devenu *e* en français (*pré*) mais conservé en occitan (*prat*). Les deux lignes ne coïncident pas. Les parlers picards et normands gardent le *c* dur (le *quien* picard pour *chien*), alors que le *a* devient bien *e* chez eux : ils sont d'oïl pour l'un des critères et « d'oc » pour l'autre. Les enquêteurs réduisent leurs critères à deux, puis à un seul, et la ligne se perd au nord du Puy-de-Dôme, selon Dauzat.",
        },
        {
          b: "def",
          titre: "isoglosse et faisceau d'isoglosses",
          t: [
            "Une **isoglosse** est la ligne qui, sur une carte, borne l'aire d'un **trait linguistique** : une prononciation, un mot, une forme grammaticale. Le mot, forgé à la fin du XIXe siècle sur le modèle d'*isotherme* (ligne d'égale température), signifie « de même langue » (grec *isos*, « égal », *glôssa*, « langue »).",
            "Un **faisceau d'isoglosses** est un ensemble de lignes qui se suivent de près. C'est là qu'on parle de frontière dialectale : plus le faisceau est serré, plus la limite est nette.",
          ],
        },
        {
          b: "ex",
          titre: "Un faisceau célèbre : l'éventail rhénan",
          t: "En Allemagne, la ligne de Benrath sépare le bas-allemand du haut-allemand par le traitement de la consonne dans *maken* (bas) et *machen* (haut), « faire ». D'autres lignes, celles de *ik* et *ich*, de *dorp* et *dorf*, de *dat* et *das*, partent de la même zone et s'écartent vers le sud en éventail : c'est l'**éventail rhénan**. La frontière est donc nette au nord, et se disperse en traits distincts vers le sud. Une frontière dialectale est ainsi **une affaire de degré**.",
        },
        {
          b: "piege",
          titre: "Langue ou dialecte ? Le critère n'est pas seulement linguistique",
          t: [
            "On dit souvent que deux parlers sont des dialectes d'une même langue si leurs locuteurs se comprennent. Le critère est utile, mais insuffisant : l'intercompréhension est une affaire de degré (elle peut être à sens unique), et elle varie avec l'habitude de l'écoute. Le suédois, le danois et le norvégien se comprennent largement, et ce sont trois langues ; les parlers chinois (mandarin, cantonais) ne se comprennent pas, et on les appelle souvent dialectes d'une même langue.",
            "Le sociolinguiste Heinz Kloss a distingué (1967) la **langue par la distance** (*Abstandsprache* : elle diffère assez des autres pour être une langue en soi) et la **langue par l'élaboration** (*Ausbausprache* : on l'a dotée d'une norme écrite, d'une école, d'une littérature, de textes administratifs). C'est la deuxième qui fait souvent la différence, comme le dit la formule popularisée par Max Weinreich (1945) : une langue est un dialecte qui a une armée et une flotte. L'arabe en est un cas typique : les parlers arabes divergent beaucoup, mais ils sont rattachés à l'arabe littéral par la religion, l'écrit et l'identité, si bien qu'on les nomme « dialectes ».",
          ],
        },
        { b: "h", t: "Où les frontières sont nettes : le peuplement" },
        {
          b: "p",
          t: "Si les limites sont en général graduelles, **quelques-unes sont nettes** : elles traduisent alors un fait de peuplement, c'est-à-dire des populations qui se sont installées, déplacées ou affrontées. Dauzat en tire une idée forte : la carte d'un dialecte est un **document d'histoire** qu'on lit comme un témoignage de migration. Il écarte au passage les limites que l'on croyait naturelles ou politiques : aucune frontière aux Alpes, aucune à la Loire ou à la Seine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La Gironde", t: "Le gascon, au sud, et le saintongeais, au nord, se séparent à l'embouchure de la Gironde. Dauzat y voit la limite d'une poussée du nord, arrêtée là. On pense à César, qui, au début de la *Guerre des Gaules*, fait passer la Garonne entre les Gaulois et les Aquitains, qui « diffèrent par la langue, les institutions et les lois »." },
            { titre: "Les Pyrénées centrales", t: "Dauzat y voit une limite nette entre le gascon et l'aragonais. Elle est moins absolue qu'il ne le dit : le Val d'Aran, de l'autre côté de la chaîne, parle l'aranais, une variété de gascon, aujourd'hui langue officielle en Catalogne." },
            { titre: "Les îles de Ré et d'Oléron", t: "D'après Gilliéron, l'île de Ré parle un patois proche du vendéen, l'île d'Oléron un parler proche de celui de la région de Marennes. Deux îles voisines, deux peuplements : le parler est un indice de l'origine des colons." },
            { titre: "La Corse", t: "Elle se rattache au toscan méridional et au sarde, non au provençal ni au génois, sauf à Bonifacio, où l'on parle un parler ligure : la carte des parlers raconte une histoire de peuplement, non de proximité géographique." },
            { titre: "L'Espagne de la Reconquête", t: "Les parlers de la péninsule se rangent en trois ensembles : le portugais et le galicien à l'ouest, le castillan et l'andalou au centre et au sud, le catalan et le valencien à l'est. Dauzat y lit les trois grandes poussées de la Reconquête vers le sud." },
          ],
        },
        {
          b: "rem",
          titre: "Une frontière linguistique n'est pas toujours une frontière de peuplement",
          t: "Il faut se garder d'une lecture trop simple. Plusieurs faisceaux du Rhin suivent d'anciennes frontières territoriales, comme l'a montré l'école de Bonn (Aubin, Frings et Müller, 1926) : une frontière politique durable, même ancienne, finit par figer des isoglosses. Les migrations séparent des groupes ; les États, les diocèses et les marchés **rapprochent ou isolent** les parlers. Dauzat dit seulement que la correspondance avec les frontières officielles est rare, non qu'elle soit nulle.",
        },
        {
          b: "retenir",
          t: [
            "Toute langue largement répandue se segmente : géographiquement (dialectes) et socialement (langues spéciales). La cause première est le relâchement du lien social.",
            "L'unité politique ne suffit pas à l'unité linguistique ; l'isolement (montagne) multiplie les parlers.",
            "Les isoglosses de traits différents ne coïncident pas : entre deux parlers voisins il y a un **continuum**, et la frontière dialectale est une affaire de faisceau serré ou lâche.",
            "« Langue » et « dialecte » se distinguent par la distance linguistique, mais aussi par l'élaboration, la norme et l'identité.",
            "Les frontières nettes sont des documents de peuplement ; elles peuvent aussi résulter d'anciennes limites politiques.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 2. Substrat ───────────────────────────── */
    {
      id: "substrat",
      titre: "Substrat",
      blocs: [
        {
          b: "p",
          t: "Pourquoi les mêmes changements de sons frappent-ils parfois, au même moment, de vastes régions que ne relie aucun pouvoir ni aucun échange ? Dauzat rapporte la réponse « ethnique » de son temps, la juge séduisante et difficile à prouver, puis en garde seulement la version recevable, celle du **substrat**. Pour la façon dont il faut lire le mot « race » chez lui, voir « Linguistique : naissance et courants (Dauzat) » (carte « Race et langue », section « Bilan de 1912 », et encadré « Langue et « race » : une idée écartée », section « Psychologie et sociologie »).",
        },
        { b: "h", t: "L'argument ethnique, reconstruit" },
        {
          b: "liste",
          num: true,
          items: [
            "La phonétique expérimentale montre que les évolutions des sons dépendent de la structure et du fonctionnement des organes de la parole. (prémisse 1)",
            "Un même changement survient simultanément sur un vaste territoire, sans que rien d'économique ou de politique relie ses habitants. (prémisse 2)",
            "Il faut donc une cause physiologique commune à tous les individus de l'aire. (de 1 et 2)",
            "Une telle communauté physiologique est une communauté de « race ». (conclusion de Dauzat)",
          ],
        },
        {
          b: "p",
          t: "C'est une **inférence à la meilleure explication** : la simultanéité demande une cause commune, et la cause la plus évidente à l'époque est biologique. Elle est fausse, par ses deux premières prémisses autant que par sa conclusion.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Contre la prémisse 1", t: "Les organes de la parole sont les mêmes chez tous les humains. La prononciation est **apprise** : l'enfant adopté tout petit dans un autre pays parle sans accent la langue de son entourage (voir « La langue, fait social et historique (linguistique) », section « Forces d'unification et de divergence »). Les contraintes articulatoires et acoustiques sont **universelles** : elles expliquent que des changements du même type surviennent dans le monde entier, sans le moindre lien ethnique." },
            { titre: "Contre la prémisse 2", t: "La simultanéité n'a rien de mystérieux : l'**imitation** et le prestige diffusent un changement de proche en proche, parfois très vite, par les relations et l'école. Une région sans lien politique ni commercial garde presque toujours des échanges entre voisins, suffisants pour propager une mode de prononciation." },
            { titre: "Contre la conclusion", t: "Le mot « race » recouvre deux choses que Dauzat confond : un groupe biologique, et un groupe social qui parle la même langue. Seul le second est ici pertinent, et il n'est pas héréditaire. Une étude de Dediu et Ladd (2007) a proposé une corrélation statistique entre certains gènes et la présence de tons dans les langues ; elle est très discutée, et, même vraie, elle ne décrirait qu'un biais minuscule, non la cause d'un changement précis." },
          ],
        },
        { b: "h", t: "Trois formes d'influence des populations" },
        {
          b: "p",
          t: "Dauzat distingue trois manières dont une population peut marquer le parler d'une région. La première et la deuxième sont des faits historiques. La troisième est sa version « biologique » ; on peut la reformuler sans biologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Deux populations sur un même territoire", t: "C'est l'**adstrat** (de *ad*, « à côté »). Les Francs et d'autres Germains s'installent en Gaule entre le Ve et le IXe siècle, et ils donnent au gallo-roman le *h* « aspiré » qui empêche la liaison et l'élision : *honte*, *haïr*, *haie* viennent de mots germaniques." },
            { titre: "2. Une population change de langue", t: "C'est le **substrat** : un peuple abandonne sa langue pour celle d'un autre, et l'altère selon ses habitudes. Les Gaulois qui apprennent le latin le prononcent « à la gauloise », selon la théorie d'Ascoli (1881)." },
            { titre: "3. Des « prédispositions organiques »", t: "Dauzat suppose que l'organisme d'une population la rend apte à tel changement durable. Sous cette forme, l'idée est abandonnée. Il en reste une version non biologique : la **base d'articulation**, c'est-à-dire l'ensemble des habitudes articulatoires que chaque communauté apprend et transmet. Elle s'**apprend**, et c'est ce qu'on a observé chez les locuteurs qui changent de langue." },
          ],
        },
        {
          b: "def",
          titre: "substrat, superstrat, adstrat",
          t: [
            "Le **substrat** est la langue d'une population qui l'abandonne pour celle d'un autre groupe ; elle laisse des traces dans la langue qui la remplace. L'idée est d'Ascoli (1881), qui la tire de l'étude des parlers italiens et gallo-romans.",
            "Le **superstrat** est la langue de conquérants ou d'immigrants qui, au contraire, abandonnent la leur pour celle de la population locale, tout en la marquant (le francique en gallo-roman, le gotique en espagnol).",
            "L'**adstrat** est l'influence de langues voisines qui coexistent. Les deux derniers termes sont plus récents (XXe siècle).",
          ],
        },
        { b: "h", t: "Ascoli : le latin à la gauloise" },
        {
          b: "p",
          t: "Graziadio Ascoli (1829-1907) cherche à établir la théorie du substrat sur un cas précis, que Dauzat résume : le **[u] latin est devenu [y]** (le son du français *u*) dans tous les pays de l'Empire romain habités par les Celtes (France, Belgique, Suisse romande, nord-ouest de l'Italie, où le lombard dit *lüna* pour « lune »), et seulement dans ces pays. Le même passage se retrouve chez des peuples celtes actuels, d'après Dauzat (Écosse, pays de Galles), et chez d'anciens Celtes germanisés. L'argument est une **corrélation géographique** : le changement coïncide avec l'aire celtique.",
        },
        {
          b: "p",
          t: "Reste l'objection du Roussillon et de la Catalogne, où l'on a pourtant une très ancienne présence latine, mais où [u] se maintient. Ascoli la lève avec l'historien Camille Jullian (*Histoire de la Gaule*) : les Celtes n'ont pas dépassé le Têt, et la limite des deux prononciations (*ou* ou *u*) coïncide avec cette frontière.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection du délai", t: "Le changement de [u] en [y] se produit en Gaule beaucoup plus tard que la substitution du latin au gaulois. Comment une habitude gauloise aurait-elle attendu plusieurs siècles pour agir ? Dauzat y répond par l'idée de « prédisposition » : on a vu qu'elle est abandonnée." },
            { titre: "L'objection de la répétition", t: "Le même passage de [u] à [y] a eu lieu ailleurs, sans Celtes : en grec attique, très tôt dans l'Antiquité. Un changement qui se répète indépendamment peut se reproduire en Gaule sans cause extérieure." },
            { titre: "L'objection de la preuve", t: "Une coïncidence de cartes n'est pas une cause. Il faut un **mécanisme** plausible, et la langue du substrat doit elle-même présenter le trait. Pour le gaulois, la documentation est mince." },
          ],
        },
        {
          b: "rem",
          titre: "Ce qu'en pense la linguistique du contact",
          t: "Sarah Thomason et Terrence Kaufman (*Language Contact, Creolization, and Genetic Linguistics*, 1988) distinguent l'**emprunt** (des mots entrent d'abord, puis des structures) et l'**interférence due au changement de langue** (*shift-induced interference*) : un groupe qui apprend une nouvelle langue la prononce et la construit avec ses habitudes, et ces traits se retrouvent dans la langue des générations suivantes, d'abord dans les sons et la syntaxe, très peu dans le vocabulaire. Cela donne au substrat un mécanisme précis, qui n'a plus rien de biologique. L'effet reste difficile à **prouver** dans un cas particulier, quand on ne sait presque rien de la langue d'origine.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Coïncidence géographique : le trait étudié couvre l'aire de la population en cause, et à peu près elle seule.",
            "Coïncidence chronologique : le changement a lieu pendant ou peu après le changement de langue, non des siècles après.",
            "Mécanisme : on comprend comment des locuteurs de la première langue ont pu introduire ce trait.",
            "Trait présent dans la langue du substrat, ou attesté chez des populations apparentées.",
            "Absence d'explication interne simple : le trait n'est pas un changement banal, qui se produit n'importe où.",
          ],
        },
        {
          b: "p",
          t: "Cette liste de critères n'est pas de Dauzat, qui propose seulement la coïncidence géographique et chronologique ; elle résume la discussion ultérieure. La logique d'un tel raisonnement (une concordance, un contraste, une explication simple écartée) rappelle les méthodes de concordance et de différence de Mill : voir « Histoire des sciences de la Terre et méthodes de la linguistique » (domaine « Philosophie des sciences »).",
        },
        { b: "h", t: "Un cas jugé sûr, un cas fragile" },
        {
          b: "ex",
          titre: "Convenae et Comminges",
          t: "Dauzat donne comme assuré, d'après Antoine Thomas, le passage du nom des *Convenae* (latin *Convenicum*) au nom moderne de **Comminges** : des Ibères ne sachant pas prononcer un *v* auraient altéré le nom. La démonstration est faible. La disparition d'un *v* entre voyelles est banale en latin vulgaire et ailleurs (*pavonem* a donné *paon*), et le gascon lui-même confond *b* et *v*. On retient l'exemple comme une **hypothèse**, non comme un cas qui prouve.",
        },
        {
          b: "rem",
          titre: "Un latin plus conservateur dans les provinces",
          t: "Dauzat rapporte l'idée, qu'il rattache à l'école (et à F. G. Mohl), que le latin de la Gaule serait plus pur, plus conservateur, que celui de l'Italie : les provinciaux l'ont appris à l'école et dans les villes, d'où des archaïsmes. Elle est à lire avec la section « Chronologie » : la périphérie d'un domaine linguistique conserve souvent plus de traits anciens que son centre, qui innove.",
        },
        {
          b: "p",
          t: "Dauzat range encore parmi les phénomènes qu'on a voulu attribuer à l'ethnie la **mutation consonantique** des langues germaniques (*Lautverschiebung*) : voir « Sons, lois phonétiques et écriture (linguistique) », section « Lautverschiebung : la loi de Grimm », qui en donne les lois et traite les cycles de Dauzat ; on n'y revient pas. Des hypothèses de substrat ont été avancées pour la première mutation ; aucune n'est établie.",
        },
        {
          b: "retenir",
          t: [
            "L'argument ethnique en phonétique est faux : la prononciation est apprise, la simultanéité s'explique par l'imitation, et le mot « race » confond groupe biologique et groupe linguistique.",
            "Trois cas d'influence : coexistence (adstrat), changement de langue (substrat, superstrat), « prédisposition » (version biologique abandonnée, version articulatoire conservée).",
            "Le cas d'Ascoli (u latin devenu [y] chez les Celtes) montre la force et les limites d'une corrélation géographique : délai, répétition ailleurs, absence de langue d'origine bien connue.",
            "Un substrat se **justifie** par la coïncidence des aires et des dates, par un mécanisme plausible et par l'absence d'explication interne simple.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 3. Dialectologie ───────────────────────────── */
    {
      id: "dialectologie",
      titre: "Dialectologie",
      blocs: [
        {
          b: "p",
          t: "Dauzat ouvre son bilan de la linguistique par deux **lacunes** de l'ancienne science. Les premiers comparatistes travaillaient sur des **textes** de langues littéraires, et connaissaient les dialectes de seconde main, sans contact avec le langage vivant ; leurs notions de phonétique physiologique et physique restaient rudimentaires. L'ancienne grammaire méprisait les parlers populaires, et la linguistique les avait longtemps négligés par aversion. Le remède à la première lacune est la **dialectologie**, l'enquête de terrain ; le remède à la seconde est la **phonétique expérimentale** (voir « Sons, lois phonétiques et écriture (linguistique) », section « Phonétique expérimentale »).",
        },
        {
          b: "histoire",
          titre: "Les débuts de la dialectologie scientifique",
          t: [
            "Vers 1870, des linguistes quittent la bibliothèque pour le terrain. Graziadio Ascoli publie ses *Saggi ladini* (1873) ; Jules Cornu, en Suisse et en France, travaille sur les parlers vivants ; Georg Wenker lance en 1876 le premier grand atlas, celui de l'allemand (*Sprachatlas des Deutschen Reichs*), en envoyant à des dizaines de milliers d'instituteurs quarante phrases à traduire dans leur parler.",
            "En France, Gaston Paris (1839-1903), d'après Dauzat, fait créer à l'École pratique des hautes études un enseignement consacré aux patois (1881), puis, à la fin des années 1890, un laboratoire de phonétique expérimentale au Collège de France, qui revient à Rousselot. Le romaniste Antoine Thomas (1857-1935) renouvelle l'étymologie en alliant la philologie et la connaissance des patois : *Essais de philologie française* (1897), *Mélanges d'étymologie française* (1902), *Nouveaux essais de philologie française* (1904).",
          ],
        },
        { b: "h", t: "Qu'est-ce qu'un dialecte ? Ascoli, Meyer, Gaston Paris" },
        {
          b: "p",
          t: "La fin du XIXe siècle se divise sur la définition du dialecte. Ascoli crée en 1873 le groupe **ladin** (parlers romans des Alpes orientales), puis, à la fin des années 1870, le groupe **franco-provençal** : les parlers ni d'oïl ni d'oc de la région alpine (Lyonnais, Forez, Dauphiné, Savoie, Suisse romande, Val d'Aoste, une partie de la Franche-Comté), qui ont le vocalisme proche du provençal et le consonantisme proche du français. Ascoli en fait un « **type idiomatique** » : un ensemble reconnaissable par sa personnalité historique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Objection de Paul Meyer (1840-1917) : on ne peut pas constituer un dialecte par un ensemble de traits dont aucun n'a la même limite que les autres.",
            "Réponse d'Ascoli : un dialecte est un **type** attesté par son indépendance historique, et les frontières doivent être déterminées avec rigueur.",
            "Loi de Gaston Paris : dans une masse linguistique d'une même origine, il n'y a pas de dialectes, seulement des **traits** qui se combinent diversement ; le parler de chaque lieu partage des traits avec chacun de ses voisins et en diffère par d'autres.",
          ],
        },
        {
          b: "thm",
          nom: "Loi de Gaston Paris (1888)",
          t: "Dans une masse linguistique de même origine, il n'y a pas de dialectes : il n'y a que des traits linguistiques qui entrent dans des combinaisons diverses. Chaque parler est un point d'un continuum, qui ressemble à ses voisins par certains traits et s'en distingue par d'autres.",
          preuve: "Elle s'appuie sur l'enquête : la carte de chaque trait donne une aire, et les aires se recoupent sans se superposer (argument de la section « Dialectes et frontières »). Elle fut énoncée dans la conférence « Les parlers de France » (1888) ; Hugo Schuchardt l'avait entrevue.",
        },
        {
          b: "rem",
          titre: "Le verdict de l'histoire et son nuancement",
          t: "Meyer et Gaston Paris l'emportent : une définition par un faisceau de traits sans limites communes est impossible, et la classification en dialectes est **conventionnelle**. Dauzat note que le franco-provençal n'est plus qu'une désignation géographique commode. Les spécialistes d'aujourd'hui maintiennent pourtant ce groupe (on dit aussi *arpitan*), car il cumule des traits propres, mais ils le définissent comme un **ensemble de traits** et non comme un bloc. On parle ici d'un **nominalisme de la catégorie** : les ensembles que nomment « dialecte » ou « langue » sont des commodités de classement, non des espèces naturelles aux frontières dessinées.",
        },
        { b: "h", t: "Les atlas linguistiques" },
        {
          b: "p",
          t: "Après la nouvelle méthode viennent les monographies, les glossaires locaux, puis les **atlas linguistiques** de la France, de l'Allemagne, de l'Italie (celui de Karl Jaberg et Jakob Jud, 1928-1940, est un modèle). La phonétique comme la sémantique y trouvent leurs matériaux : aucune question de linguistique générale ne peut plus ignorer les documents dialectologiques. Dauzat y voit un avantage de la discipline : il reste toujours des terres vierges, ce qui forme l'esprit critique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le projet", t: "L'**Atlas linguistique de la France** (1902-1910) est dû à Jules Gilliéron (1854-1926) et à Edmond Edmont : une carte par notion, pour environ 640 localités (Dauzat dit 638 communes)." },
            { titre: "Le questionnaire", t: "Un questionnaire de près de deux mille mots et phrases usuels (la source de Dauzat dit une centaine : c'est une erreur manifeste). Il est le même partout, pour que les réponses soient comparables." },
            { titre: "L'enquêteur", t: "Edmont n'est pas linguiste. Gilliéron l'a choisi pour son oreille et sa neutralité : sans théorie, il joue le rôle d'un « phonographe enregistreur ». Il note, d'août 1897 à 1901, quatre ans et demi d'enquête de terrain, avec l'alphabet phonétique mis au point par Rousselot et Gilliéron." },
            { titre: "Les limites", t: "Un seul informateur par point, le plus souvent âgé, rural, peu mobile ; un enquêteur qui traduit du français, ce qui influence les réponses ; Dauzat juge l'enquête directe supérieure au questionnaire écrit employé en Suisse romande. Ces défauts de l'observateur passif pèsent moins ici que dans une étude locale : l'Atlas visait une vue d'ensemble de la France, non l'étude approfondie d'une région. La méthode doit s'adapter au but de l'enquête." },
          ],
        },
        { b: "h", t: "L'enquêteur sans théorie : l'objection phonétique" },
        {
          b: "p",
          t: "Dauzat rapporte deux objections au choix d'un enquêteur non linguiste, l'une phonétique, l'autre sémantique. La première se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un même son varie d'une réalisation à l'autre selon l'intonation, le débit et l'élocution. (prémisse 1)",
            "Un enquêteur sans théorie note chaque réalisation comme un son distinct. (prémisse 2)",
            "Donc il **sur-différencie** et fausse la description. (conclusion)",
          ],
        },
        {
          b: "ex",
          titre: "Bateau, chapeau, manteau",
          t: "La voyelle finale de ces mots est la même, mais elle est tantôt plus longue et fermée, tantôt plus brève et moyenne, selon l'intonation et l'élocution. Le philologue, qui sait que le suffixe est le même, la note d'**un seul signe**. Sa connaissance de la parenté d'origine lui permet de regrouper, ce que l'oreille seule ne fait pas. C'est l'intuition de la distinction entre **phonème** et variantes (voir « Sons, lois phonétiques et écriture (linguistique) », section « Observer et noter les sons »), que Troubetzkoy formulera en 1939. L'objection sémantique (on interroge par traduction, donc on obtient des mots de questionnaire plus que des mots de la vie) vise la méthode des questionnaires en général.",
        },
        { b: "h", t: "La géographie linguistique de Gilliéron" },
        {
          b: "p",
          t: "Dauzat distingue deux orientations de la dialectologie. **Jules Gilliéron** s'intéresse aux évolutions de forme et de sens des mots, aux analogies, à la vie actuelle des mots, à leur **lutte** et à leur répartition. **L'abbé Jean-Pierre Rousselot** (1846-1924), fondateur de la phonétique expérimentale, voit dans les patois un moyen d'approfondir la phonétique. L'atlas fournit, pour les sons, une interprétation aisée ; pour les mots et les sens, une interprétation difficile, d'où la **géographie linguistique** : reconstituer l'évolution et la lutte des mots qui représentent une même idée. Ce que Dauzat annonce comme un rapprochement avec la psychologie et la sociologie du langage est détaillé dans « Linguistique : naissance et courants (Dauzat) », section « Psychologie et sociologie ».",
        },
        {
          b: "ex",
          titre: "L'abeille (Gilliéron, 1918)",
          t: [
            "Dans sa *Généalogie des mots qui ont désigné l'abeille* (1918), Gilliéron lit sa carte comme une histoire. Le latin *apis* ne se conserve que dans l'extrême sud et dans le nord. Ailleurs, des dérivés le remplacent : *avette*, *abeille*. *Abeille*, d'origine méridionale, gagne Paris et le français littéraire au XVIIe siècle. Dans certaines régions, l'**analogie** fait substituer *mouche* ou *guêpe* à *abeille* (d'autres insectes qui piquent) ; ailleurs, par **synecdoque** (le tout pour la partie), le nom de l'essaim remplace celui de l'abeille.",
            "La carte rend visibles une concurrence entre mots, une substitution de proche en proche, une collision à éviter (voir « Le mot, l'idée et le changement de sens (linguistique) », section « Collisions homonymiques et lexicologie ») et des déplacements de sens. Les ouvrages cités par Dauzat sont les *Études de géographie linguistique* de Gilliéron et Roques (1912), la *Pathologie et thérapeutique verbales* (1915-1921) et *L'aire Clavellus* (1912).",
          ],
        },
        {
          b: "rem",
          titre: "Chaque mot a son histoire",
          t: "On attribue à Gilliéron la formule : *chaque mot a son histoire*. Elle oppose son approche à celle des néo-grammairiens, pour qui les lois de sons ne souffrent pas d'exception (voir « Linguistique : naissance et courants (Dauzat) », section « Les néo-grammairiens »). Les deux approches ne s'excluent pas : les lois expliquent les sons, la géographie explique les mots, que les locuteurs peuvent choisir, éviter, emprunter, déformer. Le mouvement allemand « Wörter und Sachen » (mots et choses) rejoint cette idée : suivre un mot, c'est suivre la chose qu'il désigne.",
        },
        { b: "h", t: "Trois leçons de la dialectologie" },
        {
          b: "cartes",
          items: [
            { titre: "1. L'autonomie de la linguistique", t: "Longtemps « esclave de la grammaire », puis « aux ordres de la philologie », la linguistique est une science à part, qui a sa méthode et son objet." },
            { titre: "2. La masse des parlers", t: "Les textes et les langues littéraires ne sont que peu de chose en regard de la masse des parlers qui n'ont jamais été écrits." },
            { titre: "3. La primauté du parlé", t: "L'écriture est une notation imparfaite de la parole : il faut s'en défier, même quand elle a le prestige de l'antiquité. La parole vivante est l'objet de la science (voir « Sons, lois phonétiques et écriture (linguistique) », section « Écriture et orthographe »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La dialectologie naît vers 1870 de l'enquête directe : Ascoli, Cornu, Wenker, puis Gilliéron et Edmont (Atlas linguistique de la France, 1902-1910).",
            "Meyer et Gaston Paris l'emportent contre Ascoli : il n'y a pas de dialectes aux limites nettes, seulement des traits qui se combinent. Le groupe franco-provençal subsiste comme ensemble de traits.",
            "L'enquêteur sans théorie note chaque variante ; le linguiste regroupe selon la parenté (intuition du phonème).",
            "La géographie linguistique de Gilliéron suit la lutte et la répartition des mots ; l'abeille en est le cas d'école.",
            "La dialectologie apprend que la linguistique est autonome, que le parlé prime et que l'écriture déforme.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 4. Familles de langues ───────────────────────────── */
    {
      id: "familles",
      titre: "Familles de langues",
      blocs: [
        {
          b: "p",
          t: "Deux langues sont **apparentées** quand elles descendent d'une même langue antérieure. L'argument qui permet de l'établir (le principe de la singularité du signe, la nécessité de correspondances régulières, l'inférence à la meilleure explication) est exposé dans « La langue, fait social et historique (linguistique) », section « Diversité des langues » ; son histoire (Jones, Bopp, Rask, Grimm) dans « Linguistique : naissance et courants (Dauzat) », section « Grammaire comparée (Bopp, Grimm, Diez) ». On y ajoute ici les familles elles-mêmes, la méthode de reconstruction, et ce que la reconstruction apprend d'un monde disparu.",
        },
        { b: "h", t: "Une famille dont l'ancêtre est connu : les langues romanes" },
        {
          b: "p",
          t: "Dauzat part du cas le plus clair : les langues romanes (portugais, espagnol, provençal, français, rhéto-roman, italien, roumain) dérivent du latin. On y ajoute le galicien, le catalan, le sarde, et le dalmate, aujourd'hui éteint. L'ancêtre est **attesté** : on possède des textes latins, et la filiation est contrôlable. C'est un laboratoire pour la méthode comparative : on peut comparer le latin que l'on reconstruit à partir des langues filles avec le latin qu'on possède.",
        },
        {
          b: "ex",
          titre: "Cheval : ce que la reconstruction donne",
          t: "Le français *cheval*, l'italien *cavallo*, l'espagnol *caballo*, le roumain *cal*, le sarde *cabaddu* remontent tous à *caballus*, mot familier du latin parlé (« cheval de travail », « rosse »). Le latin classique dit *equus*, qui ne survit presque pas (seule la jument, *equa*, subsiste dans l'espagnol *yegua*). La reconstruction retrouve donc le **latin vulgaire**, non le latin des écrivains : elle donne la langue **parlée**, qui n'est pas celle des textes.",
        },
        {
          b: "p",
          t: "Dauzat observe de plus l'affinité plus étroite des idiomes germaniques entre eux, et les groupes celtique, grec et slave. Ces langues sont-elles de même famille ? Dauzat répond par la méthode.",
        },
        { b: "h", t: "Une famille dont l'ancêtre n'est pas attesté : l'indo-européen" },
        {
          b: "p",
          t: "La famille indo-européenne est, dit Dauzat, une synthèse « au second degré » de huit groupes : celtique, germanique, latin, grec, albanais, letto-slave, arménien, indo-iranien. L'ancêtre, qu'on note **indo-européen commun**, n'est attesté nulle part : on le **reconstitue** avec une rigueur que Dauzat compare à celle de la géométrie, comme un triangle dont on connaîtrait un côté et deux angles.",
        },
        {
          b: "rem",
          titre: "Rigueur géométrique ? Une inférence à la meilleure explication",
          t: "La comparaison est séduisante et exagérée. La géométrie déduit ; la reconstruction **infère** : étant données les formes des langues filles et les correspondances régulières de sons, quelle langue ancêtre les explique le mieux ? C'est une abduction très contrainte, mais sa conclusion n'a pas la certitude d'une démonstration : on dira plutôt une probabilité très forte, pour les grands traits, bien plus faible pour les détails. La reconstruction notée par un astérisque (∗dyēus) est une **hypothèse sur ce qu'était la langue**, que le reste des données peut corroborer ou démentir (voir « Histoire des sciences de la Terre et méthodes de la linguistique », domaine « Philosophie des sciences », pour l'abduction et la confirmation).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Celtique", t: "Irlandais, gaélique d'Écosse, gallois, breton, manxois, cornique ; le gaulois est éteint." },
            { titre: "Germanique", t: "Anglais, allemand, néerlandais, langues scandinaves ; le gotique est éteint." },
            { titre: "Italique", t: "Le latin et ses descendants romans, avec l'osque et l'ombrien, éteints." },
            { titre: "Hellénique et albanais", t: "Le grec (de l'Antiquité à aujourd'hui) et l'albanais, qui forme à lui seul son groupe." },
            { titre: "Balto-slave", t: "Lituanien et letton (baltes), russe, polonais, tchèque, bulgare, serbo-croate (slaves). Dauzat dit « letto-slave »." },
            { titre: "Arménien", t: "Une branche à part, attestée depuis le Ve siècle de notre ère." },
            { titre: "Indo-iranien", t: "Sanskrit, hindi-ourdou, bengali (indo-aryen) ; persan, kurde, pachto, ossète (iranien). Beaucoup de langues du monde musulman sont donc indo-européennes." },
            { titre: "Anatolien et tokharien", t: "Absents de la liste de 1912. Le tokharien, parlé dans le bassin du Tarim, fut identifié en 1908 ; le hittite (anatolien), que Bedřich Hrozný déchiffre à partir de 1915, a bouleversé la reconstruction." },
          ],
        },
        {
          b: "histoire",
          titre: "Le hittite et les laryngales : une prédiction confirmée",
          t: "En 1879, Ferdinand de Saussure, dans son *Mémoire sur le système primitif des voyelles dans les langues indo-européennes*, postule des phonèmes disparus (les « coefficients sonantiques », aujourd'hui les **laryngales**) pour expliquer des alternances de voyelles. Quand le hittite fut déchiffré, Jerzy Kuryłowicz montra en 1927 qu'il conservait un son noté *ḫ* là où Saussure l'avait prédit. Une reconstruction qui **prédit** des faits inconnus, ensuite découverts, a plus de poids qu'une simple description. Elle plaide pour un certain réalisme.",
        },
        {
          b: "rem",
          titre: "Réalisme ou instrumentalisme sur l'indo-européen ?",
          t: "Antoine Meillet (*Introduction à l'étude comparative des langues indo-européennes*, 1903) précise que l'indo-européen reconstruit n'est qu'un **système de correspondances** : il résume ce que les langues filles ont en commun, sans prétendre restituer une langue réellement parlée à un moment donné ni un peuple unique. C'est une position proche de l'**instrumentalisme**. D'autres comparatistes tiennent la langue reconstruite pour une langue réelle, dont on peut dater les mots et situer les locuteurs. La prédiction des laryngales est un argument du second camp ; la dispersion régionale et temporelle des données, un argument du premier.",
        },
        { b: "h", t: "Reconstituer le monde indo-européen" },
        {
          b: "p",
          t: "La reconstruction du vocabulaire permet de reconstituer, par l'**inférence du mot à la chose**, le monde de ceux qui parlaient la langue. C'est la **paléontologie linguistique** (voir « La langue, fait social et historique (linguistique) », section « Fait social », qui en donne la définition et l'exemple du seigle des Landes). Dauzat en fait une application célèbre.",
        },
        {
          b: "def",
          titre: "règle de la majorité",
          t: "Si une racine se retrouve, avec un sens voisin, dans la majorité des branches de la famille, qui ont évolué séparément, alors elle appartenait à la langue mère, et la chose qu'elle désignait était connue de la population. Réserve de Dauzat : un radical présent dans deux ou trois branches seulement n'est pas toujours probant, car deux branches restées voisines (le celtique et le germanique) ont pu se l'emprunter.",
        },
        {
          b: "rem",
          titre: "Datation et vocabulaire : deux corrections",
          t: "Dauzat place l'unité indo-européenne « plus de mille ans avant l'ère chrétienne », ce qui est beaucoup trop bas : les spécialistes la situent aujourd'hui entre 4500 et 2500 avant notre ère environ. Il appelle les locuteurs « Aryens » ; le mot, détourné au XXe siècle par des idéologies racistes, est abandonné pour désigner l'ensemble : il ne qualifie que les Indo-Iraniens. « Indo-européens » désigne les **locuteurs de la langue**, non une race (voir « Linguistique : naissance et courants (Dauzat) », carte « Race et langue »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Famille et société", t: "Les termes de parenté du côté du mari (beau-père, belle-fille, beau-frère, belle-sœur) sont communs à toutes les branches ; ceux du côté de la femme divergent. Dauzat en déduit une famille « patriarcale ». Émile Benveniste (*Le Vocabulaire des institutions indo-européennes*, 1969) va dans le même sens : la femme entrait dans la famille de son mari (patrilocalité). Il faut distinguer la résidence (chez le mari), la filiation (par le père) et l'autorité (du père) : le vocabulaire soutient bien l'autorité du maître de maison, mais l'absence d'un mot ne prouve pas l'absence du lien." },
            { titre: "Habitat", t: "Pas de mot commun pour « ville », mais des mots pour la maison (latin *domus*, grec *domos*, sanskrit *dama*), le village (latin *vicus*, sanskrit *viś*, gotique *weihs*), le chef de maison et le chef de village. Un monde de villages, non de cités." },
            { titre: "Économie et animaux", t: "Des noms communs pour le bœuf, le cheval, la chèvre, le mouton, le porc, le chien ; pour le cerf, le loup, l'aigle. Le nom du poisson diverge : pas de pêche, selon Dauzat. Il conclut à un monde d'élevage et de chasse, plus que de culture. Les comparatistes d'aujourd'hui y ajoutent des mots communs pour le labour et le grain, ce qui montre une agriculture réelle à côté de l'élevage." },
            { titre: "Techniques", t: "Dauzat note que les noms d'objets **fabriqués** varient d'une branche à l'autre : ces noms circulent avec l'objet et prouvent peu. Pour la roue, le mot varie, mais un type d'essieu est commun (latin *axis*, grec *axôn*, sanskrit *akṣa*). C'est un argument de datation : la roue date d'environ 3500 avant notre ère, ce qui interdit de remonter beaucoup plus haut si ces mots sont hérités (David Anthony, *The Horse, the Wheel, and Language*, 2007)." },
          ],
        },
        {
          b: "h",
          t: "Le berceau : le nord de l'Europe ou la steppe ?",
        },
        {
          b: "p",
          t: "Les noms d'arbres reconstruits (bouleau, chêne, hêtre, saule) sont des arbres du **nord** : aucune espèce méridionale. Dauzat en tire l'hypothèse d'un berceau dans le nord de l'Europe, non en Iran, comme on le disait avant. C'est l'**argument de la flore**.",
        },
        {
          b: "piege",
          titre: "L'argument du hêtre",
          t: "La faiblesse de l'argument est qu'un mot **change de sens** en changeant de lieu : le grec *phêgos* désigne un chêne, non un hêtre. Un nom d'arbre commun ne désigne donc pas forcément le même arbre. Il faut ajouter que l'hypothèse nord-européenne servit les nationalismes de l'époque. Elle est abandonnée. La théorie qui l'emporte, dite des **Kourganes**, due à Marija Gimbutas (à partir des années 1950), place le berceau dans les **steppes pontiques**, au nord de la mer Noire ; les données génétiques anciennes (2015) la soutiennent. L'hypothèse **anatolienne** de Colin Renfrew (*Archaeology and Language*, 1987) et des modèles hybrides gardent des défenseurs.",
        },
        { b: "h", t: "Un nom de dieu, le ciel lumineux et la fiṭra" },
        {
          b: "p",
          t: "Dauzat avance : aucun nom de dieu n'est commun à toutes les branches, donc les mythologies sont postérieures à l'unité ; mais le mot *dieu* (latin *deus*) signifiait « le brillant », c'est-à-dire que le ciel lumineux était divinisé, et une notion de la divinité existait donc déjà. Il faut corriger le premier point : le nom du dieu du ciel, **∗dyēus** (sanskrit *Dyaus*, grec *Zeus*, latin *Iuppiter* pour *Iou-pater*, « Dieu père », germanique *Týr*), est bien commun à plusieurs branches ; le mot *dieu* lui-même dérive de la racine de « briller », qui donne aussi le latin *dies*, « jour ».",
        },
        {
          b: "p",
          t: "Qu'apporte ce fait à la théologie ? Il faut séparer ce que la linguistique établit de ce qu'elle n'établit pas. Elle établit qu'une **divinité du ciel lumineux**, souvent appelée « père », était honorée par les locuteurs. Elle n'établit pas ce qu'ils croyaient de cette divinité : un nom ne dit rien sur la doctrine qu'il porte. Les anthropologues du XIXe siècle ont lu ces faits comme une religion de la nature (Max Müller), ou comme une évolution de l'animisme vers le polythéisme (Edward Tylor, 1871) ; le missionnaire et ethnologue Wilhelm Schmidt (*Der Ursprung der Gottesidee*, 1912-1955) y voyait au contraire un **monothéisme primitif** (*Urmonotheismus*), thèse que des anthropologues comme Evans-Pritchard ont critiquée.",
        },
        {
          b: "p",
          t: "La tradition islamique pose la question avec ses propres termes. Le Coran ordonne de tourner son visage vers la religion droite : « فَأَقِمْ وَجْهَكَ لِلدِّينِ حَنِيفًا فِطْرَتَ ٱللَّهِ ٱلَّتِى فَطَرَ ٱلنَّاسَ عَلَيْهَا لَا تَبْدِيلَ لِخَلْقِ ٱللَّهِ ذَٰلِكَ ٱلدِّينُ ٱلْقَيِّمُ وَلَٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَعْلَمُونَ » (Coran 30:30). Traduction : « Dresse ta face vers la religion en croyant sincère, selon la nature (*fiṭra*) d'Allah sur laquelle Il a créé les hommes. Il n'y a pas de changement à la création d'Allah. Voilà la religion droite, mais la plupart des gens ne savent pas. » Un hadith rapporté par al-Bukhārī et Muslim dit que tout enfant naît sur la *fiṭra* et que ce sont ses parents qui en font un juif, un chrétien ou un mazdéen.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte, et ce qu'il n'apporte pas",
          t: "La notion de *fiṭra* soutient que la connaissance de l'unicité divine est **naturelle** à l'être humain et que le polythéisme est une déviation ultérieure. Les faits linguistiques ne la prouvent pas : le nom d'un dieu du ciel ne dit pas s'il était seul ou entouré d'autres. Ils ne la réfutent pas non plus : ils montrent que la notion de divin, et sa liaison avec le ciel lumineux, est très ancienne chez ces peuples, ce qui s'accorde avec l'idée d'une disposition naturelle à reconnaître le divin. Un lecteur honnête retient donc seulement ceci : la comparaison des mots donne un **terminus** pour une idée, non son contenu, et la thèse de la *fiṭra* se défend sur d'autres terrains (voir « Le langage et le signe », section « Origine et fonctions du langage » pour l'autre grand verset du débat, 2:31).",
        },
        { b: "h", t: "Les nombres : décimal, concret, déclinable" },
        {
          b: "p",
          t: "Le système de numération indo-européen est **décimal** : on reconstruit des noms pour 1 à 10, pour les dizaines et pour « cent ». Il n'y a pas de mot originel pour « mille » : latin *mille*, grec *khilioi*, sanskrit *sahasra* ne sont pas apparentés. « Mille » est une innovation tardive, faite séparément dans les branches.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Deux, trois, quatre", t: "Latin *duo*, *tres*, *quattuor* ; grec *duo*, *treis*, *tettares* ; sanskrit *dva*, *trayaḥ*, *catvāraḥ* ; anglais *two*, *three*, *four*." },
            { titre: "Cinq, six, sept", t: "Latin *quinque*, *sex*, *septem* ; grec *pente*, *hex*, *hepta* ; sanskrit *pañca*, *ṣaṭ*, *sapta* ; anglais *five*, *six*, *seven*." },
            { titre: "Huit, neuf, dix, cent", t: "Latin *octo*, *novem*, *decem*, *centum* ; grec *okto*, *ennea*, *deka*, *hekaton* ; sanskrit *aṣṭa*, *nava*, *daśa*, *śatam* ; anglais *eight*, *nine*, *ten*, *hundred*." },
          ],
        },
        {
          b: "p",
          t: "Les **quatre premiers** noms de nombre se **déclinaient** : ils s'accordaient en genre et en cas avec le nom, comme des adjectifs. Dauzat en tire, avec Lucien Lévy-Bruhl (*Les Fonctions mentales dans les sociétés inférieures*, 1910), une thèse : la numération primitive repose sur des **objets concrets**, d'où le groupement par cinq puis par dix (les doigts de la main). Le vocabulaire de Lévy-Bruhl (« sociétés inférieures », « mentalité prélogique ») est abandonné, et il y a renoncé lui-même plus tard. La thèse de fond reste discutée : les langues du monde qui ont peu de mots de nombre sont étudiées pour savoir si le calcul exact en dépend. Des travaux sur des peuples amazoniens (Pica et ses collègues, 2004, chez les Mundurukú ; Gordon, 2004, chez les Pirahã) montrent que l'**estimation approximative** n'a pas besoin de mots, mais que le calcul **exact** de grandes quantités en demande. Que le nombre vienne du concret ou de l'abstrait est une question plus large, qui dépasse la linguistique.",
        },
        { b: "h", t: "Autres familles, familles voisines : le sémitique et l'arabe" },
        {
          b: "p",
          t: "Dauzat cite d'autres familles reconstituées : le sémitique (hébreu, arabe, syriaque, assyrien, éthiopien), le bantou, le finno-ougrien, le malais. Il faut en corriger le vocabulaire. Le **bantou** est un sous-groupe de la famille **Niger-Congo**. Le « malais » appartient à la famille **austronésienne**. Le **finno-ougrien** est une branche de la famille **ouralienne** (avec le samoyède) : la parenté du hongrois et du lapon fut démontrée dès 1770 par János Sajnovics. Le **turc** n'est pas finno-ougrien (Dauzat le range à tort avec le hongrois) : il appartient à la famille **turcique**, et l'hypothèse d'une famille « altaïque » qui le relierait au mongol est rejetée par la plupart des spécialistes. Le **basque** est un **isolat** : Dauzat y voit le « résidu de l'ancien ibère », rattachement qui n'est pas démontré ; le basque est apparenté à l'aquitain ancien, attesté dans des inscriptions de l'Antiquité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Langues sémitiques", t: "Akkadien (assyrien et babylonien), ougaritique, phénicien, hébreu, araméen et syriaque, arabe, langues sud-arabiques, langues éthiopiennes (guèze, amharique, tigrigna). Le sémitique est lui-même une branche de la famille **afro-asiatique**, qui comprend aussi l'égyptien ancien, le berbère, le couchitique et le tchadique." },
            { titre: "Racines trilitères", t: "Un mot se forme sur une racine de trois consonnes à laquelle s'ajoutent des voyelles : *k-t-b* donne l'arabe *kataba*, « il a écrit », *kitāb*, *maktab*, *kātib* ; l'hébreu *katav*. *S-l-m* donne l'arabe *salām* et *islām*, l'hébreu *shalom*, l'araméen *shlāmā*, l'akkadien *salīmu*, « paix »." },
            { titre: "Le rang de l'arabe", t: "L'arabe n'est pas la mère de l'hébreu ou de l'araméen : ce sont des langues sœurs. Il garde l'essentiel de l'inventaire de consonnes du sémitique commun, que beaucoup d'autres ont réduit, et un système de trois cas : c'est un témoin précieux pour la reconstruction. Dans la classification la plus courante, il se range avec les langues sémitiques du nord-ouest (hébreu, araméen) dans le sémitique central. Ibn Ḥazm (m. 456/1064), dans son *Iḥkām*, observait déjà en substance que l'arabe, l'hébreu et le syriaque sont trois états d'une même langue différenciés par les lieux." },
            { titre: "Les langues du monde musulman", t: "L'arabe est sémitique ; le persan, le kurde, le pachto et l'ourdou sont indo-européens ; le turc est turcique ; le malais et l'indonésien sont austronésiens ; le haoussa est afro-asiatique (tchadique) ; le swahili est bantou. L'islam n'a pas lié une religion à une famille de langues." },
          ],
        },
        { b: "h", t: "L'arbre et les ondes" },
        {
          b: "p",
          t: "Les migrations séparent des groupes jusque-là homogènes : l'indo-européen se scinde en groupes qui forment, plus tard, des frontières nettes quand ils reprennent contact. On a représenté cette scission de deux manières, déjà mentionnées dans « La langue, fait social et historique (linguistique) » (l'arbre) et dans « Linguistique : naissance et courants (Dauzat) » (les ondes). On précise ici ce qu'elles prédisent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'arbre de Schleicher (1853, 1861)", t: "Une langue mère se divise en deux, puis chaque branche en deux : le modèle prédit que deux langues sœurs partagent des **innovations** que les autres n'ont pas. Il explique bien les séparations nettes." },
            { titre: "Les ondes de Schmidt (1872)", t: "Une innovation naît en un point et se propage comme une onde, sans respecter les frontières de branches : le modèle prédit des traits communs à des langues **voisines** qui ne sont pas sœurs." },
            { titre: "Les faits qui plaident pour les ondes", t: "Des désinences de datif, d'instrumental ou d'ablatif pluriel à consonne *-bh-* (sanskrit *-bhiḥ*, grec *-phi*, latin *-bus*) s'opposent à des désinences à *-m-* (germanique, lituanien, slave). Le préfixe de passé (augment) en *e-* s'observe en grec, en arménien et en indo-iranien. Ces zones de traits partagés recoupent l'arbre." },
            { titre: "La synthèse actuelle", t: "L'arbre vaut pour les grandes séparations, les ondes pour les contacts entre voisins. Les modèles actuels combinent les deux (arbres avec contacts, réseaux)." },
          ],
        },
        { b: "h", t: "Monogenèse ou polygenèse : jusqu'où remonter ?" },
        {
          b: "p",
          t: "Dauzat remarque que la question de l'unité ou de la pluralité des types linguistiques rejoint celle de l'unité des races humaines, qui est hors de la compétence du linguiste. L'unité originelle lui paraît probable pour les Sémites et pour les peuples de langue indo-européenne ; mais l'ensemble des langues ne peut être regroupé : les matériaux sont insuffisants. Il faut remplacer « races » par « populations », et séparer deux questions.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'humanité descend-elle d'un seul groupe, ou de plusieurs ? (question d'anthropologie biologique)",
            "Les langues du monde descendent-elles d'une langue unique ? (question de linguistique historique)",
            "Même si la réponse à la première est positive, la seconde reste ouverte : un groupe unique a pu avoir une langue qui n'a pas laissé de traces, et des langues ont pu naître plusieurs fois.",
          ],
        },
        {
          b: "p",
          t: "La méthode comparative perd son pouvoir de preuve au-delà de quelques millénaires (6 000 à 10 000 ans, selon les estimations) : après tant de temps, les correspondances régulières s'effacent et les ressemblances ne se distinguent plus du hasard. Des chercheurs ont proposé des macrofamilles (le « nostratique » d'Illič-Svityč, des regroupements de Greenberg par comparaison massive de mots), mais ces thèses sont très contestées. La monogenèse du langage reste une **question ouverte**, que la comparaison ne tranche ni dans un sens ni dans l'autre.",
        },
        {
          b: "p",
          t: "Le Coran affirme l'unité de l'origine humaine : « يَٰٓأَيُّهَا ٱلنَّاسُ ٱتَّقُوا۟ رَبَّكُمُ ٱلَّذِى خَلَقَكُم مِّن نَّفْسٍ وَٰحِدَةٍ وَخَلَقَ مِنْهَا زَوْجَهَا وَبَثَّ مِنْهُمَا رِجَالًا كَثِيرًا وَنِسَآءً وَٱتَّقُوا۟ ٱللَّهَ ٱلَّذِى تَسَآءَلُونَ بِهِۦ وَٱلْأَرْحَامَ إِنَّ ٱللَّهَ كَانَ عَلَيْكُمْ رَقِيبًا » (Coran 4:1). Traduction : « Ô hommes ! Craignez votre Seigneur qui vous a créés d'une seule personne, et a créé d'elle son épouse, et a fait naître d'eux beaucoup d'hommes et de femmes. Craignez Allah, au nom duquel vous vous interpellez, et craignez de rompre les liens de parenté. Allah vous observe. »",
        },
        {
          b: "rem",
          titre: "Ne pas tirer du verset plus qu'il ne dit",
          t: "Le verset fonde l'**unité de l'humanité** (même origine, mêmes devoirs de parenté). Il ne dit rien de la parenté des langues, et ne demande pas qu'on cherche une langue originelle unique. L'apprentissage des noms par Adam (2:31) est une autre question, traitée dans « Le langage et le signe » ; la diversité des langues comme signe est en 30:22, traitée dans « La langue, fait social et historique (linguistique) », avec le récit de Babel. La linguistique, de son côté, peut parfaitement établir des familles tout en restant muette sur la première langue. Ni l'un ni l'autre discours n'empiète sur l'autre.",
        },
        {
          b: "retenir",
          t: [
            "On compare deux cas : les langues romanes (ancêtre attesté, contrôlable) et l'indo-européen (ancêtre reconstruit, par inférence très contrainte, non par déduction).",
            "La règle de la majorité fonde la reconstruction du vocabulaire ; elle donne un monde d'éleveurs organisés en villages, un système décimal et un dieu du ciel. Les dates (4500-2500 avant notre ère) et le berceau (steppes pontiques) ont été corrigés depuis 1912.",
            "La liste de 1912 est à corriger : turc turcique, bantou dans le Niger-Congo, « malais » austronésien, finno-ougrien dans l'ouralien, basque isolat, hittite et tokharien à ajouter.",
            "L'arbre et les ondes décrivent deux aspects de la différenciation ; les deux sont nécessaires.",
            "La monogenèse du langage est une question ouverte ; l'unité de l'humanité (Coran 4:1) est une autre question.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 5. Mort des langues ───────────────────────────── */
    {
      id: "mort",
      titre: "Mort des langues",
      blocs: [
        {
          b: "p",
          t: "La segmentation fait naître des parlers ; la **mort** en fait disparaître. Dauzat y voit la contrepartie de la segmentation : aucune langue ne naît proprement, elle dérive toujours d'une langue antérieure, et l'histoire enregistre la mort d'innombrables langues. C'est le **principe de filiation continue**. Il se nuance : les créoles reprennent le vocabulaire de leur langue dominante, mais leur grammaire est neuve en partie, et la langue des signes du Nicaragua (voir « La langue, fait social et historique (linguistique) ») est née en une génération. Quant à l'**origine du langage** lui-même, la filiation continue ne s'y applique pas, puisqu'il n'y a pas de « langue antérieure » : voir « Le langage et le signe », section « Origine et fonctions du langage ».",
        },
        {
          b: "def",
          titre: "mort d'une langue",
          t: [
            "Une langue est **morte** quand plus personne ne l'apprend comme langue maternelle. On distingue trois cas. L'**extinction** : le dernier locuteur disparaît sans que la langue ait été remplacée par une descendante (le dalmate, dont le dernier locuteur, Tuone Udaina, meurt en 1898). Le **remplacement** : une population adopte la langue d'une autre et abandonne la sienne (le gaulois remplacé par le latin). La **transformation** : la langue change tant qu'on la nomme autrement (le latin devenu roman), si bien que la « mort » est alors une métaphore.",
            "Une langue morte peut survivre comme langue savante ou liturgique (latin, sanskrit, copte, guèze), et elle peut être **ressuscitée** : l'hébreu moderne, relancé par Eliezer Ben-Yehuda (1858-1922) puis devenu langue maternelle de millions de personnes, est le cas le plus complet ; le manxois et le cornique ont fait l'objet de renaissances partielles.",
          ],
        },
        {
          b: "p",
          t: "Aujourd'hui, la moitié environ des langues du monde pourrait disparaître avant la fin du siècle, selon les estimations de Michael Krauss (1992), qui varient entre la moitié et les neuf dixièmes d'après les critères. Le rythme est discuté ; la cause l'est moins : ce sont rarement les locuteurs qui meurent, c'est la **transmission** aux enfants qui s'interrompt.",
        },
        { b: "h", t: "Des exemples, à corriger" },
        {
          b: "p",
          t: "Dauzat cite des langues mortes et des langues refoulées. Voici ses exemples, avec ce que l'on en sait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Langues pré-indo-européennes d'Europe", t: "Il reste le basque. L'étrusque, éteint vers le début de notre ère, n'a pas de descendance et n'est que partiellement compris : il appartient avec d'autres à une petite famille, non indo-européenne. Le ligure, le vénète, le messapien, le phrygien ont été absorbés par le grec et le latin." },
            { titre: "Gotique", t: "Le gotique de Crimée a subsisté jusqu'au XVIIIe siècle, selon des témoignages (Dauzat dit « il y a deux siècles ») ; le gotique de Wulfila, du IVe siècle, est une langue de texte." },
            { titre: "Vieux-prussien, polabe, sorabe", t: "Le vieux-prussien (balte) s'est éteint vers 1700 ; le polabe (slave, sur l'Elbe), au XVIIIe siècle. Dauzat range le sorabe parmi les langues mortes : c'est une erreur, le haut-sorabe et le bas-sorabe se parlent encore en Lusace, menacés." },
            { titre: "Osque, sabellique, dialectes grecs", t: "Absorbés par le latin ou par le grec commun, selon un mécanisme que Dauzat appelle l'assimilation et qu'on étudie plus bas." },
            { titre: "Celtique", t: "Dauzat parle d'un celte « refoulé » ; la famille celtique n'est pas morte : le breton, le gallois, l'irlandais et le gaélique d'Écosse sont vivants, avec des effectifs très inégaux. Le gaulois, lui, est éteint à l'Antiquité tardive." },
            { titre: "Copte et ancien égyptien", t: "Le copte est la dernière étape de l'égyptien ancien. Parlé en Égypte jusqu'à une date mal fixée (il recule à partir du Moyen Âge au profit de l'arabe), il reste la langue liturgique des chrétiens d'Égypte." },
            { titre: "Berbère", t: "Dauzat voit dans le kabyle le « dernier résidu » : c'est faux. Le berbère (amazigh) est une famille afro-asiatique vivante, parlée par des millions de personnes (kabyle, rifain, chleuh, touareg)." },
          ],
        },
        {
          b: "rem",
          titre: "L'arabe a-t-il remplacé les langues de la région ?",
          t: [
            "Dauzat compare à des conquêtes l'expansion de l'arabe. L'arabe a remplacé l'araméen en Syrie et en Mésopotamie (il subsiste dans quelques villages et chez des chrétiens d'Orient), le copte comme langue parlée en Égypte, le punique et en grande partie les langues romanes de l'Afrique du Nord ; en Andalousie, le roman local (mozarabe) a été absorbé avant de disparaître à son tour. Mais il n'a pas tout remplacé : le persan a survécu et s'est renouvelé, en écriture arabe ; le berbère, le kurde, plus tard le turc, ont subsisté.",
            "Le lien entre islam et arabe est donc **faible** : l'arabe s'est répandu surtout par l'administration, l'école, les migrations, les mariages et le prestige de la civilisation, sur plusieurs siècles, non par une imposition de la religion. Des peuples entiers sont devenus musulmans en gardant leur langue (voir « La langue, fait social et historique (linguistique) », section « Langue et nationalité »). Les musulmans n'étaient pas tenus d'apprendre l'arabe pour la vie quotidienne, mais pour la prière et la lecture du Coran.",
          ],
        },
        { b: "h", t: "Pourquoi une langue en remplace une autre" },
        {
          b: "p",
          t: "La **conquête** ne suffit pas : les Barbares n'ont pas germanisé la Gaule, les Romains n'ont pas latinisé la Grèce. Il faut la **supériorité sociale** de la civilisation du vainqueur ; si elle s'ajoute au prestige de la conquête, l'assimilation est presque certaine (Gaule et Espagne latinisées). Dauzat en dégage des facteurs, que l'on peut ranger.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le prestige de la civilisation", t: "Une langue qui porte une culture admirée, une administration, une école attire. Les Romains adoptent le grec comme langue de culture ; ils n'imposent pas le latin à la Grèce." },
            { titre: "2. Le nombre des colons", t: "Si les immigrants sont nombreux, la langue s'installe : Dauzat cite la Dacie latinisée, contre l'Angleterre où le latin n'a pas pris. La romanisation de la Dacie fut courte (106-271 environ), et l'origine exacte du roumain, au nord ou au sud du Danube, fait débat ; l'exemple est donc à manier avec prudence." },
            { titre: "3. L'homogénéité linguistique des occupants", t: "Les Francs, les Burgondes et les Wisigoths parlaient des dialectes germaniques différents ; face à eux, un latin unique. La diversité des conquérants favorise la langue des conquis." },
            { titre: "4. La proximité des langues", t: "Plus la langue nouvelle ressemble à l'ancienne, plus elle s'apprend facilement. Dauzat avance que le gaulois était proche du latin : l'hypothèse d'une relation étroite entre l'italique et le celtique reste discutée." },
          ],
        },
        {
          b: "rem",
          titre: "Le critère moderne : la transmission",
          t: "Joshua Fishman (*Reversing Language Shift*, 1991) met la **transmission entre les générations** au centre : une langue est en danger quand les parents ne la parlent plus aux enfants, quelles que soient les lois qui la protègent. Les facteurs de Dauzat (prestige, nombre, homogénéité, proximité) agissent par là : ils font qu'un parent choisit, ou non, de parler sa langue à son enfant. Les attitudes comptent autant : un groupe qui juge sa langue honteuse l'abandonne plus vite.",
        },
        { b: "h", t: "La Gaule plurilingue avant César" },
        {
          b: "histoire",
          titre: "Révision de la « Gaule celtique »",
          t: "Camille Jullian, dans son *Histoire de la Gaule* (1907 et suivantes), révise l'image d'une Gaule uniformément celtique. Les Celtes sont eux-mêmes des conquérants récents ; au sud de la Garonne, on parle l'**aquitain** (ancêtre ou proche parent du basque) ; dans le Midi, il y a des colonies grecques (Marseille, fondée par des Phocéens vers 600 avant notre ère) ; dans les Alpes, le ligure ; sur la rive gauche du Rhin, des dialectes germaniques. Les dialectes celtiques sont déjà différenciés (Belges, Gaulois). César le dit au début de la *Guerre des Gaules* : les Belges, les Aquitains et ceux qu'on appelle Celtes diffèrent entre eux « par la langue, les institutions et les lois ». C'est la fiche d'une **Gaule plurilingue** avant la conquête romaine.",
        },
        { b: "h", t: "Le cas du bulgare et la correction de Meillet" },
        {
          b: "rem",
          titre: "Le bulgare, slave « altéré » par une langue turque ?",
          t: "Le bulgare est le plus altéré des langues slaves (perte des cas, article postposé). Dauzat, avec Meillet, rapporte son altération à l'origine « tatare » de la population qui l'a adopté : une langue s'apprend d'autant plus facilement qu'elle ressemble à la précédente. Il faut corriger. Les premiers Bulgares étaient **turcophones**, d'après l'opinion dominante, et se slavisent entre le VIIe et le IXe siècle. Mais les caractères que l'on cite (article postposé, perte des déclinaisons) se retrouvent en roumain, en albanais et en macédonien : ils s'expliquent plutôt par la **ligue linguistique balkanique** (*Sprachbund*, terme de Troubetzkoy, 1928 ; Kristian Sandfeld, *Linguistique balkanique*, 1930), c'est-à-dire par des influences réciproques entre langues voisines de familles différentes, ou par un substrat balkanique. L'explication par la langue turque est abandonnée.",
        },
        { b: "h", t: "Les frontières se déplacent" },
        {
          b: "p",
          t: "Les frontières linguistiques ne sont pas fixes : elles suivent la **valeur sociale des langues** et la **force d'expansion des populations**. Dauzat distingue deux forces, qui se composent ou s'opposent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La force démographique", t: "Une poussée germanique vers le sud-ouest depuis le Moyen Âge a déplacé la limite entre germanique et roman. Le nombre de locuteurs, leur natalité, leurs migrations décident." },
            { titre: "La force du prestige", t: "Le français l'emporte sur le breton parce qu'il est la langue de l'école, de l'administration et de la promotion sociale : le prestige travaille contre le nombre." },
            { titre: "L'équilibre", t: "La frontière entre le français et le flamand en Belgique est remarquablement stable depuis le haut Moyen Âge : les deux forces s'y compensent." },
            { titre: "Le recul", t: "Le romanche a reculé devant l'allemand dans les Grisons ; le breton recule devant le français. Une langue minoritaire peut aussi, plus rarement, regagner du terrain (renaissances)." },
          ],
        },
        { b: "h", t: "L'assimilation imparfaite" },
        {
          b: "p",
          t: "L'assimilation d'une langue nouvelle **n'est jamais parfaite** : des changements de vocabulaire et de grammaire sont inévitables, et la mémoire de la langue abandonnée y laisse des traces. C'est la thèse du substrat (voir la section « Substrat »), que Dauzat rattache à Ascoli, Mohl, Meyer-Lübke, Schuchardt, Bartoli et aux néo-linguistes. Il ajoute que les changements analogiques sont d'autant plus nombreux que les langues sont apparentées.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Meillet constate que beaucoup de langues indo-européennes, parlées par d'autres peuples que leurs premiers locuteurs, ont changé de la même manière : accent d'intensité à la place de l'accent musical et de la quantité ; finales altérées ; conjugaison fondue ; flexions éliminées ; ordre des mots à valeur grammaticale (sujet avant le verbe) ; pronoms placés devant le verbe (je donne devient *j'don'* à l'oral).",
            "Le lituanien, au contraire, est archaïque, parce qu'il compte peu d'éléments étrangers.",
            "Il en conclut que le changement de langue d'une population **accélère la simplification** de la langue.",
          ],
        },
        {
          b: "piege",
          titre: "Une hypothèse très débattue",
          t: "La thèse de Meillet est une **hypothèse**. Les finales s'usent partout, sans aucun substrat, par simple érosion phonétique ; une fois les terminaisons du verbe disparues, le pronom sujet devient nécessaire, d'où *je donne* : la cause est **interne**. L'islandais, isolé, est archaïque sans que son histoire ait connu d'assimilation. Reste l'idée juste qu'un grand nombre d'adultes qui apprennent une langue sont des apprenants imparfaits.",
        },
        {
          b: "p",
          t: "Dauzat ajoute une corrélation voisine : l'extension d'une langue en **banalise** les formes. Les langues les plus singulières sont celles de petits groupes ; la migration élimine les particularités locales et fait la régularité grammaticale (il cite le gotique, langue d'un peuple migrateur, proche du germanique-type). Peter Trudgill (*Sociolinguistic Typology*, 2011) a donné à cette intuition un cadre : les langues de petites communautés étroites et isolées gardent des complexités (irrégularités, formes rares) que les langues largement apprises par des adultes étrangers perdent. L'exemple du gotique est mal choisi : sa morphologie conservatrice tient surtout à l'ancienneté de son attestation (IVe siècle).",
        },
        { b: "h", t: "Du dialecte au patois : métropole et plurilinguisme étagé" },
        {
          b: "p",
          t: "Une **métropole** influence et refoule les dialectes apparentés de sa région. Dauzat prend l'Italie : Turin, Milan, Venise ont chacune leur zone d'influence (le piémontais, le lombard, le vénitien) ; puis le toscan, devenu langue nationale, se **superpose** à eux (voir « La langue, fait social et historique (linguistique) », section « Langue et nationalité », pour la formation de l'italien). Dans la vallée d'Aoste, quatre idiomes coexistent selon les usages sociaux : le patois local (franco-provençal), le piémontais, l'italien et le français.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le patois", t: "Parler familier, du foyer et du village : c'est la langue de la première enfance." },
            { titre: "Le piémontais", t: "Parler régional plus large, de la ville et du commerce de la plaine voisine." },
            { titre: "L'italien", t: "Langue nationale, de l'école, de l'administration et de l'écrit." },
            { titre: "Le français", t: "Langue de culture et de l'histoire de la vallée, aujourd'hui co-officielle dans la région autonome." },
          ],
        },
        {
          b: "p",
          t: "Joshua Fishman a étendu en 1967 le concept de **diglossie** de Ferguson (voir « La langue, fait social et historique (linguistique) », section « Forces d'unification et de divergence ») à toute situation où plusieurs langues se répartissent des fonctions, avec ou sans bilinguisme. La situation de la vallée d'Aoste en est une illustration : chaque variété a ses domaines.",
        },
        {
          b: "def",
          titre: "dialecte et patois",
          t: [
            "Pour le linguiste, la différence entre un dialecte et un patois est **faible** ; pour le sociologue, elle est **énorme**. Le **dialecte** est une variété d'une langue, avec sa région. Le **patois** (Dauzat) est un dialecte **déchu** : sans littérature ni usage officiel, « intoxiqué » par la langue nationale, voire « paralysé » (Gilliéron), et dévalorisé socialement. La distinction est donc **sociale**, non linguistique : le mot *patois* est aujourd'hui jugé péjoratif, et on lui préfère *parler*, *dialecte* ou *langue régionale*.",
            "Le cycle suit des étapes : bilinguisme, puis apprentissage de la langue nationale aux enfants, **transmission interrompue**, mort. La langue nationale recrée l'unité, jusqu'à une nouvelle segmentation. Le sort d'un patois n'est pas fatal : le provençal, avec Frédéric Mistral (*Mirèio*, 1859 ; prix Nobel de littérature en 1904) et le Félibrige (1854), a produit une littérature, un dictionnaire et une revendication culturelle qui l'ont fait sortir de l'état de patois.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Aucune langue ne naît ex nihilo ; elle meurt par extinction, par remplacement ou par transformation. Elle peut survivre en savante et parfois renaître.",
            "La conquête ne suffit pas à remplacer une langue : il faut le prestige de la civilisation, le nombre, l'homogénéité des occupants et la proximité des langues. Le critère moderne est la transmission aux enfants.",
            "La Gaule d'avant César est plurilingue. Les exemples de Dauzat sont à corriger (sorabe, berbère, celtique, bulgare).",
            "L'assimilation imparfaite laisse des traces (substrat) ; la thèse de la simplification est débattue ; les langues de petits groupes sont plus irrégulières.",
            "Le patois est un dialecte socialement déchu ; la distinction est sociale, non linguistique.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 6. Chronologie ───────────────────────────── */
    {
      id: "chronologie",
      titre: "Chronologie",
      blocs: [
        {
          b: "p",
          t: "Dater un changement de langue pose un problème particulier : pour la prononciation, on n'a pas d'enregistrement avant le XIXe siècle, et l'écriture ne la note qu'imparfaitement. On dispose seulement d'**indices**, que Dauzat classe.",
        },
        {
          b: "def",
          titre: "chronologie relative et chronologie absolue",
          t: [
            "La **chronologie relative** dit qu'un changement est **antérieur** ou **postérieur** à un autre (la palatalisation du *c* devant *a* précède la chute des voyelles finales). La **chronologie absolue** le **date** (au plus tard vers telle année, au plus tôt vers telle autre).",
            "Un indice fournit en général un *terminus post quem* (le changement n'a pas eu lieu avant) ou un *terminus ante quem* (il a eu lieu avant). La date vraie se trouve entre les deux.",
          ],
        },
        { b: "h", t: "Le latin vulgaire et la chronologie de la romanisation" },
        {
          b: "p",
          t: "Gustav Gröber pose que la base de la chronologie des langues romanes est la **date de la colonisation romaine de chaque province** : plus une province est romanisée tôt, plus son latin garde des formes anciennes. F. G. Mohl (*Introduction à la chronologie du latin vulgaire*) précise que les Gaulois ont appris le latin des **grands centres** (Narbonne, Aix, Lyon), non celui de Rome ; la langue provinciale se renouvelle lentement et garde un **noyau d'archaïsmes**, d'autant plus accentués que la province est plus anciennement colonisée et plus isolée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une langue transplantée dans une colonie ou dans un exil se détache du centre et conserve des formes qu'il abandonne. (observation)",
            "Le français du Canada garde des traits des parlers français du XVIIe siècle ; le judéo-espagnol, parlé dans l'Empire ottoman par les Juifs chassés d'Espagne en 1492, garde l'espagnol du XVe siècle. (cas observables)",
            "Le latin provincial, transplanté dans les provinces de l'Empire, doit se comporter de la même manière. (conclusion par analogie)",
          ],
        },
        {
          b: "piege",
          titre: "Deux corrections et une limite",
          t: "Dauzat parle du « français de Jacques Cartier » ; ce sont les **colons du XVIIe siècle**, venus surtout de l'Ouest, qui ont fondé le français du Canada (Cartier ne fait que des voyages, entre 1534 et 1542). Il date l'expulsion des Juifs d'Espagne du XVIe siècle à un endroit ; le fait est de **1492**, soit le XVe siècle. Enfin, une langue transplantée **conserve** et **innove** : le judéo-espagnol garde par exemple *fijo* (« fils »), forme où le *f* latin s'est maintenu, mais il emprunte aussi beaucoup au turc et au français. Une analogie ne tient que si l'on vérifie, cas par cas, ce qui s'est conservé.",
        },
        {
          b: "rem",
          titre: "Les normes de Bartoli",
          t: "Matteo Bartoli (*Introduzione alla neolinguistica*, 1925) a formulé des « normes aréales » : une aire isolée ou **latérale** (périphérique) conserve plus souvent la forme ancienne qu'une aire centrale, qui innove. Le sarde garde ainsi le *k* devant *e* et *i* (*kentu*, « cent ») que le français, l'italien et l'espagnol ont palatalisé. C'est le même principe, appliqué à l'espace.",
        },
        { b: "h", t: "Dater par le vocabulaire et la grammaire" },
        {
          b: "p",
          t: "Les phénomènes **sémantiques et grammaticaux** sont plus faciles à dater que la prononciation, parce que les textes les montrent. Deux documents le prouvent, selon Dauzat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les gloses de Reichenau (VIIIe siècle)", t: "Un glossaire qui explique les mots latins difficiles de la Bible par des mots de la langue vulgaire de la Gaule. On y apprend que l'idée de « maçon » n'est plus exprimée par le latin *caementarius*, mais par un mot roman voisin de notre *maçon* (la lecture de Dauzat est ici illisible). Dauzat note aussi que les mots populaires y sont habillés de terminaisons latines." },
            { titre: "Les Serments de Strasbourg (842)", t: "Le plus ancien texte français. Le complément du nom ne s'y exprime plus par le génitif latin, mais par le **cas régime** : *pro Deo amur*, « pour l'amour de Dieu »." },
          ],
        },
        {
          b: "p",
          t: "Dauzat en tire une série d'états du complément du nom, qui montre une évolution ordonnée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le **génitif** latin précède le nom : *Martis dies*, « jour de Mars » (devenu *mardi*).",
            "Le **cas régime** précède le nom, sans préposition : *pro Deo amur* (Serments, 842).",
            "Le **cas régime suit** le nom, sans préposition : *Hôtel-Dieu*, *Fête-Dieu*.",
            "La **préposition** *de* apparaît : *l'amour de Dieu*.",
          ],
        },
        { b: "h", t: "Dater par un alphabet étranger" },
        {
          b: "p",
          t: "Pour la chronologie **absolue**, on compare deux langues étrangères l'une à l'autre. Les scribes sans tradition notent chaque son au plus près : un alphabet étranger est donc un **témoin**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le *y* latin", t: "À la fin de la République, le latin emprunte à l'alphabet grec une lettre spéciale, le *y*, pour écrire l'*upsilon* des mots grecs. C'est la preuve que sa propre lettre *u* ne notait plus (ou pas encore) le son [y], et que *i* ne s'en approchait pas non plus." },
            { titre: "Le *c* devant *e* et *i*", t: "Les chartes de Ravenne et les inscriptions latines transcrites en grec, selon Dauzat, permettent de dater la **palatalisation** du *c* devant *e* et *i* (le passage de [k] à [ty], puis à [tʃ]), car la lettre grecque employée n'a pas varié, alors que le son latin changeait. Cicéron s'écrit en grec avec un *kappa*, signe qu'il se disait *Kikéro*." },
            { titre: "L'alphabet slave", t: "L'alphabet adapté du grec au slave dans la mission de Cyrille (Constantin) et Méthode (Grande-Moravie, 863) date une langue : le vieux slave. Dauzat parle d'« alphabet russe » ; correction : le premier alphabet est le **glagolitique**, dû à Cyrille, et le **cyrillique**, dérivé de l'écriture grecque, est postérieur ; la langue qu'ils datent est le vieux slave, parlé près de Thessalonique, non le russe." },
            { titre: "Le gotique de Wulfila", t: "L'évêque Wulfila (IVe siècle) adapte des lettres grecques, latines et runiques à sa langue : le gotique est ainsi un témoin daté." },
            { titre: "La signature d'Anne de Russie", t: "Anne de Kiev, épouse du roi Henri Ier, signe une charte au XIe siècle en lettres cyrilliques une phrase en roman (*Ana reina*). Antoine Thomas y lit, d'après la lettre qui note le *e* de *reina*, que cette voyelle avait déjà le son d'un *e* muet." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que ces témoignages permettent, et leurs limites",
          t: "Un scribe étranger note ce qu'il entend ; mais il note avec son système, et ses graphies héritées d'une tradition peuvent retarder sur le son. Un témoin unique ne suffit pas : on recoupe plusieurs témoins indépendants. On évite aussi l'argument du silence (« le changement n'a pas eu lieu, puisque rien n'en parle ») : le silence des textes peut venir de l'écriture, qui change moins vite que la langue. Les listes de fautes à éviter, comme l'*Appendix Probi* (entre le IIIe et le VIIIe siècle selon les datations), offrent le cas inverse : un grammairien corrige ce qu'on dit, et l'on y lit la prononciation vulgaire.",
        },
        {
          b: "retenir",
          t: [
            "La chronologie est relative (avant, après) ou absolue (une date) ; un indice donne un terminus post ou ante quem.",
            "Une langue transplantée garde des archaïsmes, mais elle innove aussi ; l'argument par analogie se vérifie au cas par cas. Le Canada français vient des colons du XVIIe siècle, l'expulsion des Juifs d'Espagne date de 1492.",
            "Les faits de grammaire et de vocabulaire se datent par les textes (Reichenau, Serments) ; la prononciation, par les transcriptions en alphabet étranger.",
            "Cyrille et Méthode ont créé le glagolitique, non le russe ; le cyrillique est un peu plus tard.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 7. Étymologie ───────────────────────────── */
    {
      id: "etymologie",
      titre: "Étymologie",
      blocs: [
        {
          b: "p",
          t: "Dauzat consacre un chapitre à la recherche étymologique : sa place dans la science et son but ; les mots populaires et traditionnels (recherche des antécédents) ; les formations savantes et les emprunts ; la part de la phonétique et de la sémantique ; la coexistence d'un mot dans des langues apparentées et ses formes divergentes ; enfin l'onomastique, traitée dans la section suivante.",
        },
        {
          b: "def",
          titre: "étymologie",
          t: [
            "L'**étymologie** est la recherche de l'**origine** et de la **filiation** d'un mot donné. Son objet est **particulier**, alors que l'étude des lois (phonétiques, analogiques) est **générale**.",
            "Dauzat la compare à un problème de mathématiques : la loi est le **théorème**, démontré en général, qui décompose le mot en éléments simples ; l'étymologie est le **problème**, qui recompose l'histoire d'un mot en s'appuyant sur plusieurs théorèmes (comme un problème s'appuie sur l'arithmétique, la géométrie et l'algèbre).",
          ],
        },
        {
          b: "rem",
          titre: "Le mot et l'idée de « vrai sens »",
          t: "Le mot vient du grec *etumos*, « vrai » : on y a longtemps cherché le vrai sens des mots. C'est la question du *Cratyle* de Platon (voir « Le langage et le signe », section « Le signe : nature et convention (Cratyle, Aristote, Hume) »). En arabe, la tradition de l'*ishtiqāq* (dérivation) étudie la parenté des mots par leur racine ; Ibn Jinnī (m. 392/1002) distingue en particulier une dérivation « plus petite » (*aṣghar*, mêmes consonnes dans le même ordre) et une dérivation « plus grande » (*akbar*, mêmes consonnes permutées). La linguistique historique a changé le critère : elle ne cherche plus un sens vrai, elle retrace une **histoire**.",
        },
        {
          b: "piege",
          titre: "L'étymologie ne donne pas le sens actuel",
          t: "Savoir d'où vient un mot ne dit pas ce qu'il veut dire aujourd'hui (voir « Définir, nommer, employer les mots »). L'anglais *nice* vient du latin *nescius*, « ignorant » ; *sinistre* du latin *sinister*, « gauche ». Conclure du sens d'origine au sens présent est la **faute d'étymologisme**.",
        },
        { b: "h", t: "Une part d'imagination, et une limite" },
        {
          b: "p",
          t: "La recherche étymologique n'est pas l'application passive de lois : une part est laissée à l'**imagination linguistique**, au flair. Une étymologie est une hypothèse, que quatre contrôles mettent à l'épreuve.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Contrôle **phonétique** : le passage de la forme d'origine à la forme actuelle suit-il les lois connues, ou invoque-t-on des exceptions ?",
            "Contrôle **sémantique** : le changement de sens est-il plausible, et a-t-il des parallèles ?",
            "Contrôle **historique** : les formes intermédiaires sont-elles attestées, avec leurs dates ?",
            "Contrôle **géographique** : où le mot est-il attesté, et la répartition s'accorde-t-elle avec l'hypothèse ?",
          ],
        },
        {
          b: "p",
          t: "L'étymologie rencontre aussi une **limite**. Le romaniste s'arrête au latin vulgaire, le latiniste prend le relais, l'indo-européaniste s'arrête à une racine reconstruite : aucun ne peut atteindre **l'origine première des mots**. Antoine Thomas dit que le mot n'est pas une entité indépendante du temps et de l'espace, et que l'étymologie est une tranchée creusée dans l'humanité, aussi loin qu'on trouve des hommes qui ont parlé. La régression est **indéfinie** : elle ne rejoint jamais les premiers locuteurs. Elle ne répond donc pas à la question de l'**origine du langage** ni à celle de l'institution des mots (*waḍʿ*, imposition divine ou convention : voir « Le langage et le signe », section « Origine et fonctions du langage »), qui relèvent d'autres arguments.",
        },
        { b: "h", t: "La méthode pour un mot d'une seule langue" },
        {
          b: "liste",
          num: true,
          items: [
            "Rassembler les formes **chronologiques** du mot jusqu'à la plus ancienne dont la filiation est sûre.",
            "Examiner les **formations allogènes** : mots savants, emprunts.",
            "Pour chaque mot, décider s'il est **populaire** (transmis oralement, donc soumis à toutes les lois), **savant** (repris au latin écrit, qui échappe aux lois déjà passées) ou **emprunté**.",
            "Rapprocher le résultat des langues apparentées, où le mot coexiste souvent.",
          ],
        },
        {
          b: "p",
          t: "La difficulté croît avec l'**ancienneté** de l'emprunt : plus il est ancien, plus il a eu le temps de se déguiser. L'italien est plus difficile à trier que le français, parce qu'il est plus proche du latin : un mot savant s'y distingue moins d'un mot populaire. Les mots savants, importés en grand nombre par le clergé vers le IXe siècle, n'ont plus subi les changements antérieurs ; on dispose donc d'un **test** (voir « Analogie, formation des mots et emprunts (linguistique) », section « Mots savants, calques et assimilation » pour les doublets).",
        },
        {
          b: "ex",
          titre: "Le test du *c* devant *a*",
          t: "Le *c* latin devant *a* est devenu *ch* en français populaire : *cantare* donne *chanter*, *caballus* *cheval*, *catus* *chat*. Un mot français qui garde un *c* dur devant *a* est donc postérieur à ce changement : **savant** ou **emprunté**. C'est le cas de *camp* (à côté du populaire *champ*), de *candeur*, de *cap* (à côté de *chef*, du même latin *caput*).",
        },
        {
          b: "ex",
          titre: "Regula : un cas d'école que Dauzat donne pour avéré",
          t: "Selon Dauzat, vers le IIIe siècle, *regula* était devenu *regla* en latin vulgaire, forme qui a abouti à *reille* en ancien français ; le maître d'école réintroduit *regula*, qui, entrant dans la langue après la contraction des finales, suit une autre évolution et aboutit à *ruile* ; *règle* est un mot savant, d'une couche plus récente. Il y ajoute l'analogie avec *tuile* (*tegula*), que le même raisonnement rattache à une première couche de mots savants. Dauzat lui-même dit que peu d'exemples sont avérés. Retiens la **forme du raisonnement** (une même source, plusieurs issues selon la voie, orale ou scolaire), non le détail.",
        },
        { b: "h", t: "Les emprunts déguisés" },
        {
          b: "p",
          t: "Un emprunt peut se **déguiser** en mot de la langue : on doit savoir reconnaître l'emprunt sous l'altération. Le déguisement le plus courant est l'**étymologie populaire**, qui rapproche un mot inconnu d'un mot connu, en le déformant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Choucroute", t: "Du mot alsacien *sûrkrût* (allemand *Sauerkraut*, « chou aigre »). Dauzat parle du moyen haut-allemand ; la forme alsacienne est la bonne source. L'étymologie populaire y a mis *chou* et *croûte*. La source de Dauzat dit *sverkrût* par une lecture erronée." },
            { titre: "Noms d'étoffes", t: "Antoine Thomas a retrouvé la filiation de noms italiens d'étoffes, dont Dauzat cite *celone*, *ceserina* et *mostavoliere*, devenus des noms français que l'on rapproche de noms de villes. Nous ne reprenons pas les détails, que nous ne pouvons pas vérifier ; le principe est sûr." },
            { titre: "Des langues germaniques au latin", t: "Les langues germaniques ont emprunté très tôt au latin vulgaire : *castrum* donne l'anglais *-chester* (*Manchester*), *scribere* l'allemand *schreiben*, *Caesar* l'allemand *Kaiser*. Ces mots sont si assimilés qu'on ne songe plus à leur origine." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'étymologie recompose l'histoire d'un mot (le problème) à l'aide des lois (les théorèmes) ; elle contrôle ses hypothèses par la phonétique, la sémantique, les textes et la géographie.",
            "Elle ne donne pas le sens actuel (faute d'étymologisme) et ne remonte pas à l'origine du langage.",
            "Un mot est populaire, savant ou emprunté ; les lois déjà passées servent de test.",
            "Les emprunts se déguisent, surtout par l'étymologie populaire.",
          ],
        },
      ],
    },
    /* ───────────────────────────── 8. Noms propres et noms de lieux ───────────────────────────── */
    {
      id: "noms",
      titre: "Noms propres et noms de lieux",
      blocs: [
        {
          b: "def",
          titre: "onomastique",
          t: [
            "L'**onomastique** est l'étude des **noms propres** : l'**anthroponymie** (prénoms, noms de famille, sobriquets) et la **toponymie** (noms de lieux). Dauzat y consacre la fin de son chapitre ; il en deviendra le grand spécialiste français (*Les Noms de personnes*, 1925 ; *Les Noms de lieux*, 1926 ; *La Toponymie française*, 1939).",
          ],
        },
        { b: "h", t: "Les noms de famille" },
        {
          b: "p",
          t: "Beaucoup de noms de famille sont d'anciens **sobriquets** : ils disent ce qu'on remarquait d'un ancêtre, et peuvent renseigner sur la psychologie et le genre de vie de ceux qui les ont portés. Lorédan Larchey en a dressé un dictionnaire. Le surnom devient héréditaire à partir du Moyen Âge central ; la méthode consiste à relever les formes anciennes dans les **chartes** et les **cartulaires** (recueils d'actes), puis à les compter pour savoir où et quand un nom était répandu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Nom de baptême", t: "*Martin*, *Étienne*, *Perrin* : un prénom devenu nom." },
            { titre: "Nom de métier", t: "*Lefèvre* (latin *faber*, « artisan du métal »), *Meunier*, *Boulanger*." },
            { titre: "Nom d'origine", t: "*Dupont*, *Dubois*, *Lenormand* : l'endroit ou le pays d'où l'on vient." },
            { titre: "Sobriquet", t: "*Legrand*, *Petit*, *Leroux*, *Lebrun* : un trait physique ou de caractère." },
          ],
        },
        {
          b: "piege",
          titre: "Un sobriquet ne décrit pas son porteur actuel",
          t: "Le sobriquet dit comment **les autres** voyaient l'ancêtre, non ce qu'il était, et encore moins ce que sont ses descendants. Un Legrand peut être petit. Ce qu'on tire d'un nom sert à décrire une société, non une personne.",
        },
        { b: "h", t: "Les noms de lieux" },
        {
          b: "p",
          t: "La toponymie a pour premier maître en France Auguste Longnon (1844-1911), et se fait dans d'autres pays (Allemagne, Italie). Comme l'étymologie, elle remonte aux **formes anciennes**, et non au nom actuel, qui peut être trompeur.",
        },
        {
          b: "ex",
          titre: "Nonette : la forme officielle et la forme populaire",
          t: "Le nom officiel d'un lieu est souvent calqué sur le **latin des scribes**. Pour Nonette (Puy-de-Dôme), le cartulaire de Sauxillanges donne au XIe siècle la forme savante *Nonate*, alors que la langue vulgaire disait *Nonede* ; le français, survenant un peu plus tard, a fait un **croisement hybride** des deux et établi *Nonete*, aujourd'hui *Nonette*. L'évolution populaire, avec une dissimilation, a abouti à une forme locale toute différente que Dauzat note *Lenràe*. La forme officielle n'est donc pas l'aboutissement de la prononciation populaire.",
        },
        {
          b: "p",
          t: "Dauzat donne trois raisons à l'**intérêt** des noms de lieux. Ils gardent des **traces des langues anciennes** : Gaston Paris, dans un discours de 1888, y voit ce qu'il y a de plus touchant. Il faut **cataloguer les lieux-dits**, avant qu'ils ne s'effacent. Enfin, ce sont des **points fixes** de repère phonétique : peu exposés à l'analogie, car leur sens est peu transparent, ils conservent des états anciens de la prononciation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Strate gauloise", t: "*-dunum*, « forteresse » : Verdun, Lyon (de *Lugdunum*). *-magus*, « marché » : Rouen (*Rotomagus*). Les noms de fleuves sont plus anciens encore : Seine (*Sequana*), Loire (*Liger*), Rhône (*Rhodanus*)." },
            { titre: "Strate gallo-romaine", t: "Le suffixe *-acum* donne *-ac*, *-é*, *-y* : Cognac, Savigny. *Villa* donne *-ville*." },
            { titre: "Strate germanique", t: "Le francique laisse des noms en *-heim* ou en *-ing(s)* dans le Nord et l'Est." },
            { titre: "Strate scandinave", t: "En Normandie, *Yvetot* (*tot*, « ferme »), *Bricquebec* (*bec*, « ruisseau »), *Honfleur* (*fleur*, « cours d'eau »)." },
          ],
        },
        {
          b: "ex",
          titre: "Le Mans : quand une erreur de coupe refait le nom",
          t: "Le nom du peuple des *Cenomanni* (*Cenomannos*) a donné l'ancien *Celmans*. L'initiale *ce(l)* a été prise pour le **démonstratif**, puis, par fausse perception et analogie, remplacée par l'article *le* : *Le Mans*. Dauzat en fait le contre-exemple de l'idée que les noms de lieux échappent à l'analogie : ils y échappent peu quand leur sens est transparent à demi.",
        },
        { b: "h", t: "Étymologie d'un nom propre et référence" },
        {
          b: "p",
          t: "Dauzat ne pose pas la question philosophique, mais elle se lit entre ses lignes : l'**étymologie d'un nom propre ne détermine pas sa référence**. Le Pont-Neuf, dont la construction commence en 1578, est aujourd'hui le plus ancien pont conservé de Paris : son nom a perdu son sens sans perdre sa référence. C'est la thèse, depuis John Stuart Mill (*Système de logique*, 1843), que le nom propre a une dénotation mais pas de **connotation** ; Kripke (*Naming and Necessity*, 1972-1980) en fait un argument contre les théories descriptives. Le traitement philosophique est dans « Sens, référence, vérité et signification » ; on n'y revient pas, sauf pour l'exemple des noms de Cicéron et de Rothschild déjà traités dans « Le mot, l'idée et le changement de sens (linguistique) ».",
        },
        {
          b: "rem",
          titre: "Les noms de prophètes et le nom d'Allah",
          t: "Les exégètes classiques observent que la plupart des noms de prophètes dans le Coran (Ibrāhīm, Ismāʿīl, Isḥāq, Yaʿqūb) ne sont pas arabes à l'origine : ils sont venus de l'hébreu ou de l'araméen. Leur étymologie éclaire leur histoire, non leur référence : tout lecteur du Coran sait de qui il est question. De même, les grammairiens et les théologiens ont discuté pour savoir si *Allāh* est dérivé de *ilāh* (« divinité »), avec élision de la voyelle, ou s'il est un nom propre non dérivé ; plusieurs positions existent. Le débat porte sur la **formation du mot**, non sur l'existence ou l'unicité de celui qu'il désigne, que l'étymologie ne peut ni établir ni réfuter.",
        },
        {
          b: "retenir",
          t: [
            "L'onomastique étudie les noms de personnes (souvent d'anciens sobriquets, repérés dans chartes et cartulaires) et les noms de lieux (qui gardent des strates de langues disparues).",
            "On part toujours des formes anciennes : la forme officielle est parfois un calque savant (Nonette) ou le résultat d'une fausse coupe (Le Mans).",
            "Les noms de lieux servent de points fixes pour la phonétique et de témoins de langues éteintes.",
            "L'étymologie d'un nom propre ne détermine pas sa référence.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["segmentation"], type: "qcm",
      question: "Quelles sont les deux segmentations d'une langue que distingue Dauzat ?",
      options: [
        o("Géographique (dialectes) et sociale (langues spéciales)", "C'est sa distinction : l'étendue d'une langue produit des variétés régionales et des variétés de milieu.", true),
        o("Écrite et orale", "Elle est réelle, mais n'est pas celle de Dauzat dans ce passage.", false),
        o("Savante et populaire", "Cette opposition vaut pour les mots, non pour la segmentation d'une langue.", false),
        o("Ancienne et moderne", "C'est une distinction de chronologie, non de segmentation.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["segmentation"], type: "vraifaux",
      affirmation: "Une unité politique durable suffit à maintenir l'unité linguistique d'un pays.",
      juste: false,
      pourquoi: "La France mérovingienne et carolingienne, puis la monarchie centralisée, n'ont pas empêché les parlers de diverger. Il faut en plus l'école, l'écrit et un modèle admiré.",
    },
    {
      id: "e3", niveau: 1, notions: ["continuum"], type: "qcm",
      question: "Qu'est-ce qu'une isoglosse ?",
      options: [
        o("La ligne qui borne sur une carte l'aire d'un trait linguistique", "C'est la définition : on la trace pour un mot, un son ou une forme.", true),
        o("Une frontière politique entre deux langues", "Une isoglosse n'a rien d'une frontière d'État ; elle peut la croiser.", false),
        o("Une loi de sons sans exception", "Une loi phonétique est autre chose qu'une ligne sur une carte.", false),
        o("Un dialecte sans littérature", "C'est le patois, notion sociale, qui n'a pas de rapport avec l'isoglosse.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["autres-familles"], type: "vraifaux",
      affirmation: "Le turc appartient à la famille finno-ougrienne, comme le hongrois.",
      juste: false,
      pourquoi: "Le hongrois est ouralien (finno-ougrien) ; le turc est turcique. Dauzat se trompe en les rapprochant.",
    },
    {
      id: "e5", niveau: 1, notions: ["substrat"], type: "qcm",
      question: "Qu'appelle-t-on substrat ?",
      options: [
        o("La langue d'un peuple qui l'abandonne pour une autre et laisse des traces dans celle-ci", "C'est l'idée d'Ascoli (1881) : les Gaulois laissent des traces dans leur latin.", true),
        o("La langue de conquérants qui ne s'impose pas", "C'est plutôt le superstrat.", false),
        o("Un mot savant repris au latin", "C'est un mot savant, notion de l'étymologie.", false),
        o("Un trait phonétique propre à une race", "Le substrat n'a rien de biologique : c'est un fait d'apprentissage d'une langue.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["reconstruction"], type: "nombre",
      question: "Sur quelle base le système de numération indo-européen est-il construit ?",
      reponse: 10,
      pourquoi: "Il est décimal : noms de 1 à 10, dizaines, cent. Il n'y a pas de mot originel pour mille.",
    },
    {
      id: "e7", niveau: 1, notions: ["etymologie"], type: "qcm",
      question: "Que cherche l'étymologie, selon Dauzat ?",
      options: [
        o("L'origine et la filiation d'un mot donné", "C'est sa définition : un objet particulier, au contraire des lois.", true),
        o("Le sens vrai et définitif des mots", "L'idée de vrai sens est ancienne ; la linguistique cherche une histoire.", false),
        o("Les lois générales des changements de sons", "C'est l'objet des lois phonétiques, non de l'étymologie.", false),
        o("L'origine du langage humain", "L'étymologie ne peut pas l'atteindre : sa régression est indéfinie.", false),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["onomastique"], type: "vraifaux",
      affirmation: "Le nom *Pont-Neuf* garde sa référence bien que le pont soit aujourd'hui le plus ancien de Paris.",
      juste: true,
      pourquoi: "Le sens d'origine (« neuf ») a disparu, la référence demeure : l'étymologie d'un nom propre ne détermine pas son usage.",
    },
    {
      id: "e9", niveau: 1, notions: ["dialecte-langue"], type: "vraifaux",
      affirmation: "Pour le sociologue, la différence entre dialecte et patois est faible ; pour le linguiste, elle est énorme.",
      juste: false,
      pourquoi: "C'est l'inverse : le linguiste voit une faible différence, le sociologue une énorme, car le patois est un dialecte socialement déchu.",
    },
    {
      id: "e10", niveau: 2, notions: ["dialectologie"], type: "qcm",
      question: "Qui fonda la géographie linguistique, et qui la phonétique expérimentale ?",
      options: [
        o("Gilliéron la géographie linguistique ; Rousselot la phonétique expérimentale", "Ce sont les deux orientations de la dialectologie selon Dauzat.", true),
        o("Rousselot la géographie linguistique ; Gilliéron la phonétique expérimentale", "Les rôles sont inversés.", false),
        o("Ascoli les deux", "Ascoli est le fondateur de la théorie du substrat et du groupe franco-provençal.", false),
        o("Meillet les deux", "Meillet est un comparatiste et un sociologue du langage.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["continuum", "dialecte-langue"], type: "qcm",
      question: "Quelle thèse Gaston Paris défend-il sur les dialectes d'une masse linguistique d'une même origine ?",
      options: [
        o("Il n'y a pas de dialectes, seulement des traits qui se combinent diversement", "C'est sa loi : chaque parler partage des traits avec ses voisins.", true),
        o("Chaque province a son dialecte aux limites précises", "C'est la conception traditionnelle, qu'il rejette.", false),
        o("Il n'y a qu'un seul dialecte par langue", "Il ne dit rien de tel.", false),
        o("Les dialectes viennent des races", "Il ne tient pas cette thèse.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["dialectologie"], type: "qcm",
      question: "Pourquoi note-t-on d'un seul signe la voyelle finale de *chapeau* et de *manteau* ?",
      options: [
        o("Parce que c'est la même voyelle, que seules l'intonation et l'élocution font varier", "Le philologue connaît la parenté du suffixe et regroupe les variantes.", true),
        o("Parce que l'enquêteur n'entend pas la différence", "Il l'entend ; c'est la théorie qui décide de la regrouper.", false),
        o("Parce que ce sont des mots populaires", "Le caractère populaire est sans rapport.", false),
        o("Parce qu'elles sont écrites pareil", "L'écriture ne règle pas la notation phonétique.", false),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["geoling"], type: "vraifaux",
      affirmation: "Selon Gilliéron, le mot *abeille*, d'origine méridionale, est arrivé à Paris et dans le français littéraire au XVIIe siècle.",
      juste: true,
      pourquoi: "C'est la lecture de sa carte : le mot du sud gagne le nord au XVIIe siècle.",
    },
    {
      id: "e14", niveau: 2, notions: ["mort"], type: "qcm",
      question: "Lequel de ces énoncés sur les « langues mortes » de Dauzat est exact ?",
      options: [
        o("Le sorabe n'est pas éteint : le haut-sorabe et le bas-sorabe se parlent encore en Lusace", "C'est une correction : elles sont menacées, non mortes.", true),
        o("Le kabyle est le dernier résidu du berbère", "Le berbère est une famille vivante, parlée par des millions de personnes.", false),
        o("La famille celtique est morte", "Le breton, le gallois, l'irlandais sont vivants.", false),
        o("Le copte est une langue sans lien avec l'égyptien", "Le copte est la dernière étape de l'égyptien ancien.", false),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["reconstruction"], type: "nombre",
      question: "Combien de noms de nombre, parmi les premiers, se déclinaient en indo-européen ?",
      reponse: 4,
      pourquoi: "Les quatre premiers s'accordaient en genre et en cas avec le nom, comme des adjectifs.",
    },
    {
      id: "e16", niveau: 2, notions: ["reconstruction", "famille"], type: "qcm",
      question: "Quelle règle fonde la reconstruction d'un mot de la langue mère ?",
      options: [
        o("Le mot se retrouve avec un sens voisin dans la majorité des branches qui ont évolué séparément", "C'est la règle de la majorité, avec la réserve des branches voisines.", true),
        o("Le mot existe dans une seule langue ancienne", "Un seul témoin ne prouve pas l'héritage : il peut être une innovation.", false),
        o("Le mot est le plus court de tous", "La brièveté n'est pas un critère.", false),
        o("Le mot désigne un objet fabriqué", "Les objets fabriqués circulent avec leur nom, ce qui prouve peu.", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["substrat", "ethnie"], type: "qcm",
      question: "Parmi ces critères, lequel est nécessaire pour attribuer un changement de sons à un substrat ?",
      options: [
        o("La coïncidence des aires et des dates avec le changement de langue", "C'est le critère de base : le trait doit couvrir l'aire concernée, au bon moment.", true),
        o("L'existence d'une différence anatomique entre les populations", "Aucune différence anatomique n'est établie.", false),
        o("Le prestige de la langue du substrat", "La langue du substrat est celle qui disparaît.", false),
        o("L'absence de tout texte écrit", "Ce n'est pas une condition.", false),
      ],
    },
    {
      id: "e18", niveau: 2, notions: ["peuplement"], type: "vraifaux",
      affirmation: "Dauzat voit dans la limite du gascon et du saintongeais, à la Gironde, la trace d'une poussée de peuplement arrêtée.",
      juste: true,
      pourquoi: "Les frontières nettes sont pour lui des documents de peuplement, comme les îles de Ré et d'Oléron ou la Corse.",
    },
    {
      id: "e19", niveau: 2, notions: ["etymologie"], type: "qcm",
      question: "Dans la comparaison de Dauzat, que sont la loi et l'étymologie ?",
      options: [
        o("La loi est le théorème ; l'étymologie est le problème résolu à l'aide des théorèmes", "La loi est générale et démontrée ; l'étymologie est particulière.", true),
        o("La loi est le problème ; l'étymologie est le théorème", "C'est l'inverse.", false),
        o("Toutes deux sont des théorèmes", "L'étymologie recompose l'histoire d'un mot : c'est un problème.", false),
        o("Toutes deux sont des problèmes", "La loi est établie une fois pour toutes.", false),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["mort"], type: "qcm",
      question: "Dauzat écrit que les Romains n'ont pas latinisé la Grèce. Quel facteur de remplacement cela illustre-t-il ?",
      options: [
        o("Le prestige de la civilisation : le grec, langue de culture, ne cède pas", "La conquête sans supériorité sociale ne remplace pas la langue.", true),
        o("Le nombre de colons", "Il ne s'agit pas de colonisation massive.", false),
        o("L'homogénéité linguistique des occupants", "Ce facteur concerne la diversité des conquérants.", false),
        o("La proximité des langues", "Le latin et le grec ne sont pas proches au point de se confondre.", false),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["autres-familles"], type: "qcm",
      question: "Que sait-on du basque ?",
      options: [
        o("C'est un isolat, apparenté à l'aquitain ancien ; son rattachement à l'ibère n'est pas démontré", "C'est la correction à la thèse de Dauzat du « résidu de l'ancien ibère ».", true),
        o("Il est indo-européen, branche italique", "Il n'est pas indo-européen.", false),
        o("Il est ouralien, comme le hongrois", "Aucun lien démontré.", false),
        o("Il est sémitique", "Aucun lien avec l'arabe ou l'hébreu.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["savant-populaire", "etymologie"], type: "vraifaux",
      affirmation: "Un mot français qui garde un *c* dur devant *a* est de formation populaire.",
      juste: false,
      pourquoi: "Le *c* devant *a* est devenu *ch* dans les mots populaires (*chanter*). Un *c* dur (*camp*, *candeur*) signale un mot savant ou emprunté.",
    },
    {
      id: "e23", niveau: 3, notions: ["savant-populaire"], type: "qcm",
      question: "D'où vient *choucroute* ?",
      options: [
        o("De l'alsacien *sûrkrût*, « chou aigre », refait par étymologie populaire sur *chou* et *croûte*", "C'est un emprunt déguisé.", true),
        o("Du latin *caulis* par la voie populaire seule", "L'élément *chou* n'est qu'un rapprochement : le mot vient de l'alsacien.", false),
        o("D'un nom de ville", "Aucun nom de ville n'est en jeu.", false),
        o("Du latin *crusta* seulement", "Le second élément est aussi un rapprochement populaire.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["assimilation", "mort"], type: "qcm",
      question: "Comment corrige-t-on aujourd'hui l'explication du bulgare comme slave altéré par une langue « tatare » ?",
      options: [
        o("Les premiers Bulgares étaient turcophones, mais les traits cités s'expliquent surtout par la ligue linguistique balkanique", "Article postposé et perte des cas se retrouvent en roumain, albanais, macédonien.", true),
        o("Il n'y a eu aucun peuple turcophone chez les Bulgares", "Les premiers Bulgares étaient turcophones.", false),
        o("Le bulgare est une langue non indo-européenne", "C'est une langue slave, donc indo-européenne.", false),
        o("Le bulgare est resté identique au slave commun", "Il est au contraire très changé.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["onomastique"], type: "qcm",
      question: "Que montrent les noms comme Lyon (*Lugdunum*) ou Verdun ?",
      options: [
        o("Des traces de la langue gauloise dans la toponymie", "*-dunum* est un mot gaulois de « forteresse ».", true),
        o("Des traces de la langue des Francs", "Le francique laisse d'autres suffixes, comme *-heim*.", false),
        o("Une invention de scribes modernes", "Ce sont des noms très anciens.", false),
        o("Des noms de métiers", "Ce sont des noms de lieux.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["chronologie"], type: "vraifaux",
      affirmation: "Le français du Canada descend de l'idiome des voyages de Jacques Cartier.",
      juste: false,
      pourquoi: "Il vient des colons du XVIIe siècle ; Cartier ne fit que des voyages (1534-1542).",
    },
    {
      id: "e27", niveau: 3, notions: ["chronologie"], type: "qcm",
      question: "Qu'a créé la mission de Cyrille et Méthode ?",
      options: [
        o("Le glagolitique, d'abord, pour le vieux slave ; le cyrillique est postérieur", "Dauzat parle d'« alphabet russe » : c'est une simplification.", true),
        o("L'alphabet russe actuel, tel quel", "Le cyrillique est un peu plus tardif et ne fut pas adapté pour le russe d'abord.", false),
        o("L'alphabet gotique", "Il est de Wulfila, au IVe siècle.", false),
        o("L'alphabet latin", "Il est bien plus ancien.", false),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["reconstruction"], type: "qcm",
      question: "Que peut-on déduire de l'accord des termes de parenté du côté du mari et de leur absence du côté de la femme ?",
      options: [
        o("Que la femme entrait dans la famille de son mari (patrilocalité), sans prouver l'absence de tout lien avec sa famille", "Le vocabulaire soutient la patrilocalité ; l'absence d'un mot ne prouve pas l'absence du lien.", true),
        o("Que les Indo-Européens étaient matriarcaux", "C'est l'inverse.", false),
        o("Qu'ils ne se mariaient pas", "Le vocabulaire du mariage existe.", false),
        o("Rien du tout", "Les termes communs sont un indice réel.", false),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["famille"], type: "qcm",
      question: "Quel fait plaide pour le modèle des ondes plutôt que pour celui de l'arbre ?",
      options: [
        o("Des traits partagés par des langues voisines qui ne sont pas sœurs (désinences en *-bh-* ou en *-m-*)", "Ces zones recoupent l'arbre.", true),
        o("Des langues très éloignées partageant tous leurs mots", "Ce n'est pas observé.", false),
        o("L'existence de langues mortes", "Elle n'oppose pas les deux modèles.", false),
        o("L'invention de l'imprimerie", "Sans rapport.", false),
      ],
    },
    {
      id: "e41", niveau: 3, notions: ["peuplement"], type: "qcm",
      question: "Que lit Dauzat dans la répartition du portugais, du castillan et du catalan en Espagne ?",
      options: [
        o("Les trois grandes poussées de la Reconquête vers le sud", "La parenté dialectale sert d'indice de migration et de peuplement.", true),
        o("Les frontières des provinces romaines", "Ce n'est pas son explication.", false),
        o("Une différence de race entre les habitants", "Le vocabulaire racial est écarté.", false),
        o("Le hasard seul", "Il y voit une histoire de peuplement.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["substrat", "ethnie"], type: "qcm",
      question: "Quelle objection frappe l'argument d'Ascoli (u latin devenu [y] chez les Celtes) ?",
      options: [
        o("Le même changement se produit ailleurs sans Celtes, et le délai avec le changement de langue est de plusieurs siècles", "Corrélation n'est pas cause.", true),
        o("Il est absurde de parler de Celtes", "Les Celtes sont attestés.", false),
        o("Le latin n'a jamais eu de [u]", "Il en avait un.", false),
        o("Les Celtes n'ont jamais habité la Gaule", "Ils l'ont habitée.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["ethnie"], type: "qcm",
      question: "Quelle est la faiblesse principale de l'argument ethnique de la simultanéité ?",
      options: [
        o("La simultanéité s'explique par l'imitation et la prononciation est apprise, non héréditaire", "Les deux premières prémisses sont donc fausses ou insuffisantes.", true),
        o("Il utilise des mots trop savants", "Ce n'est pas une objection logique.", false),
        o("Il est trop favorable aux Celtes", "Le biais n'est pas en cause.", false),
        o("Il n'a aucune conclusion", "Il en a une, la communauté de race.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["autres-familles"], type: "qcm",
      question: "Quel est le rapport de l'arabe avec l'hébreu et l'araméen ?",
      options: [
        o("Ce sont des langues sœurs, issues du sémitique commun", "L'arabe n'est pas la mère des autres.", true),
        o("L'arabe est la langue mère de l'hébreu", "La comparaison ne le montre pas.", false),
        o("L'hébreu est la langue mère de l'arabe", "Non plus.", false),
        o("Ils appartiennent à des familles différentes", "Tous trois sont sémitiques.", false),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["reconstruction"], type: "vraifaux",
      affirmation: "L'existence d'un dieu du ciel *dyēus* reconstruit prouve que les Indo-Européens étaient monothéistes.",
      juste: false,
      pourquoi: "Un nom ne dit rien de la doctrine ni du nombre de dieux ; la linguistique donne un terminus pour une idée, non son contenu.",
    },
    {
      id: "e34", niveau: 4, notions: ["geoling", "dialectologie"], type: "qcm",
      question: "Que signifie la formule « chaque mot a son histoire » ?",
      options: [
        o("Les mots ont des destins individuels, que la géographie linguistique retrace, à côté des lois de sons", "Elle complète les lois plus qu'elle ne les nie.", true),
        o("Les lois phonétiques sont fausses", "Gilliéron ne dit pas cela.", false),
        o("Il n'y a qu'un mot par idée", "C'est faux : les mots sont en concurrence.", false),
        o("Aucun mot n'a d'étymologie", "L'étymologie retrace justement cette histoire.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["chronologie"], type: "qcm",
      question: "Dans quel ordre se placent les états du complément du nom (Dauzat) ?",
      options: [
        o("*Martis dies*, *pro Deo amur*, *Hôtel-Dieu*, *l'amour de Dieu*", "Génitif avant le nom, cas régime avant, cas régime après, préposition.", true),
        o("*l'amour de Dieu*, *Hôtel-Dieu*, *pro Deo amur*, *Martis dies*", "C'est l'ordre inverse.", false),
        o("*pro Deo amur*, *Martis dies*, *l'amour de Dieu*, *Hôtel-Dieu*", "Le génitif latin est le plus ancien.", false),
        o("*Hôtel-Dieu*, *Martis dies*, *pro Deo amur*, *l'amour de Dieu*", "L'ordre n'est pas bon.", false),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["etymologie", "onomastique"], type: "qcm",
      question: "Pourquoi l'étymologie d'un nom propre ne détermine-t-elle pas sa référence ?",
      options: [
        o("Le nom garde sa référence quand son sens d'origine disparaît (Pont-Neuf)", "Le nom propre dénote sans connoter, depuis Mill.", true),
        o("Parce que les noms propres n'ont pas d'histoire", "Ils en ont.", false),
        o("Parce que l'étymologie est toujours fausse", "Elle peut être juste.", false),
        o("Parce que les noms sont tous arbitraires", "Le caractère arbitraire ne suffit pas à répondre.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["famille", "reconstruction"], type: "qcm",
      question: "Pour Meillet, que représente l'indo-européen reconstruit, et quel fait plaide pourtant pour un certain réalisme ?",
      options: [
        o("Un système de correspondances ; la prédiction des laryngales confirmée par le hittite", "Une reconstruction qui prédit des faits ensuite découverts a plus de poids.", true),
        o("Une langue réellement parlée en un lieu précis ; rien ne plaide pour un autre point de vue", "C'est le contraire de la position de Meillet.", false),
        o("Un mythe sans valeur ; la prédiction est un hasard", "La prédiction réussie n'est pas un hasard.", false),
        o("Le latin ; le hittite le confirme", "L'indo-européen n'est pas le latin.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["assimilation"], type: "qcm",
      question: "Quelle objection frappe la thèse de Meillet selon laquelle un changement de langue accélère la simplification ?",
      options: [
        o("Les finales s'usent partout par érosion interne, et l'islandais, isolé, est archaïque sans assimilation", "La cause peut être interne ; la thèse reste une hypothèse.", true),
        o("Aucune langue ne se simplifie jamais", "Beaucoup se simplifient.", false),
        o("Les adultes apprennent parfaitement les langues", "Ce n'est pas le cas.", false),
        o("Le lituanien est une langue récente", "Il est archaïque.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["continuum", "dialecte-langue"], type: "qcm",
      question: "Quel est le verdict sur le débat Ascoli et Meyer à propos du dialecte ?",
      options: [
        o("Meyer l'emporte : on ne définit pas un dialecte par des traits aux limites différentes ; la catégorie est conventionnelle", "Le franco-provençal subsiste comme ensemble de traits.", true),
        o("Ascoli l'emporte : tout dialecte a des frontières rigoureuses", "Les cartes montrent le contraire.", false),
        o("Personne : le débat est resté sans suite", "Il est tranché dans le sens de Meyer et Gaston Paris.", false),
        o("Meyer et Ascoli défendaient la même thèse", "Ils s'opposaient.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["dialecte-langue", "segmentation"], type: "vraifaux",
      affirmation: "L'intercompréhension suffit à décider si deux parlers sont deux langues ou deux dialectes d'une même langue.",
      juste: false,
      pourquoi: "Elle est une affaire de degré, et l'élaboration (norme écrite, école), l'identité et la politique pèsent autant : le suédois et le danois se comprennent largement, et ce sont deux langues.",
    },
  ],
};
