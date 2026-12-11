import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lexiqueContinuInfini: Chapitre = {
  id: "lexique-continu-infini",
  titre: "Lexique de la nature, du continu et de l'infini",
  resume:
    "Le vocabulaire de la philosophie de la nature et ses deux grandes questions. Le continu et le discret (discret, dense, complet ; Aristote, Leibniz, Dedekind, Cantor, Brouwer), l'atome et la divisibilité (jawhar fard, Naẓẓām, Kant, la mesure), l'infini en acte et en puissance (catégorématique et syncatégorématique, Cantor, Hilbert, arithmétique de l'infini), puis les termes d'un lexique d'auteur : cocréation et archétypes, complétude, extemporanéité, stratification, notions de Teilhard, énergie, anthropocentrisme, vocabulaire du vivant.",
  notions: [
    { id: "vocabulaire", nom: "Lire un lexique d'auteur : mot savant, mot détourné, néologisme" },
    { id: "sens-continu", nom: "Les sens de « continu » : continuum, continuité d'une fonction, principe de continuité de Leibniz" },
    { id: "dense-complet", nom: "Discret, dense, complet : ℕ, ℚ, ℝ ; Dedekind et Cantor" },
    { id: "composition", nom: "De quoi le continu est-il fait ? Aristote, kalām, Weyl et Brouwer ; le continuum du lexique" },
    { id: "atome", nom: "Atome, jawhar fard, monade, omicron et stockions" },
    { id: "divisibilite", nom: "Divisibilité sans fin : dilemme de Zénon, antinomie de Kant, mesure, grain et montagne" },
    { id: "infini-sens", nom: "Infini en acte et en puissance ; infini catégorématique et syncatégorématique" },
    { id: "infini-positions", nom: "Positions sur l'infini actuel : Gauss, Leibniz, Cantor, Hilbert, Brouwer" },
    { id: "arithmetique-infini", nom: "L'arithmétique de l'infini : élément absorbant, cardinaux, droite étendue, ordinaux" },
    { id: "arguments-lexique", nom: "Évaluer des arguments du lexique : Cauchy, complémentaire du fini, séries ordonnées" },
    { id: "cocreation", nom: "Cocréation, archétypes et métamorphie ; surnature et transnaturel" },
    { id: "conservation", nom: "Complétude, conservation et « rien ne vient de rien »" },
    { id: "monismes", nom: "Monisme mystique, dyarchie et causes secondes" },
    { id: "extemporaneite", nom: "Extemporanéité, délai nul, éternité et parousie" },
    { id: "strates", nom: "Stratification : substrat, superstrat, omicron et omégon ; la « récurrence » des strates" },
    { id: "teilhard", nom: "Teilhard : complexité-conscience, centration, matière et matrice" },
    { id: "termes", nom: "Autres termes : énergie, effort, anthropocentrisme, vivant, forme, interpénétration" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "lire-lexique",
      titre: "Les mots de la nature : lire un lexique d'auteur",
      blocs: [
        {
          b: "p",
          t: "Les chapitres précédents du domaine traitent les grands problèmes de la nature (lieu, temps, création, causalité, finalité, liberté) avec leurs auteurs et leurs arguments. Celui-ci fait autre chose : il rassemble le **vocabulaire** dont ces débats se servent. Une grande partie vient du lexique de Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004, joint à *Pour une métascience*), appelé ici « le lexique ». Parmi ses entrées se détachent deux questions que la philosophie de la nature rencontre depuis ses origines : le **continu et le discret** (le monde est-il fait de grains, ou d'une étoffe sans couture ?) et l'**infini** (peut-il exister autrement que comme une suite qu'on n'achève pas ?). Le chapitre les traite à fond, avec leurs auteurs grecs, arabes et modernes ; il parcourt ensuite les autres termes du lexique, du plus technique au plus spéculatif.",
        },
        { b: "h", t: "Trois sortes de mots" },
        {
          b: "cartes",
          items: [
            { titre: "Le mot savant à sens établi", t: "Scissiparité, intussusception, parousie, épigenèse, énantiomorphe : ces mots ont un sens fixé par une discipline (biologie, théologie, chimie). Le lexique les reprend parfois tels quels, parfois en déplaçant le sens. Il faut alors dire les deux." },
            { titre: "Le mot détourné", t: "Substrat, holomorphisme, extemporanéité, tropicité : le mot existe ailleurs, mais l'auteur lui donne un emploi propre. Le détournement n'est pas une faute, à condition d'être signalé. Un mot de la linguistique (substrat, adstrat) ou des mathématiques (holomorphe) ne dit pas ce que dit le lexique." },
            { titre: "Le néologisme", t: "Ultrasistence, stockions, hylotropie, péritemporalité, métaphyte : mots forgés sur des racines grecques ou latines, définis par l'auteur seul. On ne peut ni les confirmer ni les infirmer par l'usage : on peut seulement juger si la définition est claire et ce qu'elle permet de penser." },
          ],
        },
        {
          b: "def",
          titre: "lexique d'auteur",
          t: "Un **lexique d'auteur** n'est pas un dictionnaire : il fixe les mots d'*une* pensée, avec ses thèses. Une entrée mêle donc une définition (qui peut se vérifier : « scissiparité » existe en biologie) et une doctrine (qui se discute : « la scissiparité de l'Un »). Le lecteur doit toujours savoir laquelle des deux il lit.",
        },
        { b: "h", t: "Le test en trois questions" },
        {
          b: "liste",
          num: true,
          items: [
            "Le mot a-t-il un sens établi ailleurs ? Si oui, quel est-il, et en quoi l'emploi de l'auteur s'en écarte-t-il ?",
            "L'entrée définit-elle un mot, ou affirme-t-elle déjà quelque chose du monde ? (« La complétude est l'épuisement des potentialités » définit ; « la somme du réalisé et du potentiel est constante » affirme.)",
            "La thèse portée par l'entrée est-elle démontrée dans le lexique, simplement posée, ou empruntée à un auteur qu'il faut alors aller lire ?",
          ],
        },
        {
          b: "piege",
          titre: "Prêter à la tradition le sens de l'auteur",
          t: "Le lexique écrit parfois, à propos d'un terme, ce que « dit Teilhard » ou ce qu'« on entend depuis l'Antiquité » en le rapportant à son propre sens. Quand tu cites ces mots, reviens aux œuvres : un « holomorphisme » n'est pas une fonction holomorphe, un « adstrat » n'est pas un adstrat de linguiste. Les mêmes précautions valent pour les autres domaines : voir « Expérimentation, réductionnisme, systèmes et métascience » (domaine « Philosophie des sciences »), qui lit d'autres entrées du même lexique, et « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique »).",
        },
        { b: "h", t: "Où trouver quoi" },
        {
          b: "cartes",
          items: [
            { titre: "Cantor, cardinaux, hypothèse du continu", t: "Définitions et preuves : chapitre « Rappels de théorie des ensembles » (logique « Métathéorie »). Ici : leur portée philosophique." },
            { titre: "Atomes et gunk", t: "La logique de la partie : chapitre « Atomes et divisibilité sans fin » (logique « Méréologie »). Ici : le vocabulaire et les positions des philosophes de la nature." },
            { titre: "Paradoxes de l'infini", t: "Russell, Cantor, Burali-Forti : chapitre « Les paradoxes des ensembles » (logique « Paradoxes et vérité »). Zénon et Aristote : « L'espace : une problématique, de la Grèce à Lucrèce »." },
            { titre: "Régression et série passée", t: "L'impossibilité de la régression infinie et l'hôtel de Hilbert : « Nécessaire, possible, cause et Dieu comme Être nécessaire » ; la série infinie des événements passés : « Création du monde : ḥudūth et qidam »." },
            { titre: "Temps et lieu", t: "Durée, aevum, éternité : « Le compte platonicien du temps chez Rāzī » ; impénétrabilité : « Le lieu selon Rāzī : les théories et leur défense »." },
            { titre: "Leibniz et l'esprit", t: "Petites perceptions et monades : « Leibniz : perception, conscience et petites perceptions » (domaine « Philosophie de l'esprit »)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le lexique mêle des mots savants, des mots détournés et des néologismes : distingue-les avant de juger.",
            "Une entrée définit ou affirme ; ne discute pas une définition comme une thèse, ni l'inverse.",
            "Les deux grandes questions du chapitre sont le continu et l'infini ; les autres entrées s'y rattachent plus ou moins.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "continu",
      titre: "Continu et discret",
      blocs: [
        {
          b: "p",
          t: "Une règle graduée est faite de traits séparés ; la droite que le géomètre trace sans lever le crayon n'a pas de trous. Le temps passe d'un seul tenant, mais l'horloge le compte par battements. Toute la philosophie de la nature rencontre cette double donnée : on **compte** des choses séparées (le discret) et on **mesure** des grandeurs qui coulent (le continu). Le difficile est de dire laquelle est première, et si l'une se fabrique avec l'autre.",
        },
        { b: "h", t: "Quatre sens du mot « continu »" },
        {
          b: "cartes",
          items: [
            { titre: "Le continuum", t: "La droite, l'espace, le temps pris comme un tout sans lacune. C'est le sens du lexique et de la philosophie de la nature ancienne. Son modèle mathématique moderne est la droite réelle." },
            { titre: "La continuité d'une fonction ou d'un mouvement", t: "Une grandeur qui varie sans saut. Cauchy (*Cours d'analyse*, 1821) la définit par des quantités infiniment petites ; Weierstrass la formule ensuite par des inégalités ε-δ, sans infinitésimaux. C'est une propriété d'une fonction, non d'une substance." },
            { titre: "Le principe de continuité", t: "Maxime de Leibniz : les cas voisins ont des conséquences voisines, et la nature ne fait pas de sauts. C'est un principe de méthode et de physique, étudié plus bas." },
            { titre: "Le continuel", t: "Ce qui dure sans interruption. L'adjectif savant **diénectique** (du grec *diênekês*, « continu, sans coupure ») dit les deux, et le lexique l'emploie pour opposer le continu au discret." },
          ],
        },
        { b: "h", t: "Discret, dense, complet" },
        {
          b: "def",
          titre: "discret, dense, complet",
          t: [
            "Un ensemble ordonné est **discret** quand ses éléments sont isolés les uns des autres : chacun a un voisin immédiat. C'est le cas des entiers naturels ℕ, et de ℤ.",
            "Il est **dense** quand, entre deux éléments distincts, il y en a toujours un troisième. C'est le cas des rationnels ℚ et des réels ℝ.",
            "Il est **complet** (ou continu au sens de Dedekind) quand toute partie non vide et majorée y a une borne supérieure. C'est le cas de ℝ, non de ℚ.",
          ],
        },
        {
          b: "ex",
          titre: "les trous de ℚ",
          t: "Prends l'ensemble des rationnels dont le carré est inférieur à 2. Il n'est pas vide (0 en fait partie), il est majoré (par 2), et pourtant il n'a pas de plus petit majorant rationnel : celui-ci devrait être √2. Autre expression du même fait : la fonction qui à *x* associe *x²* − 2 vaut −2 en 0 et 2 en 2, mais ne s'annule en aucun rationnel. Dans ℚ, le théorème des valeurs intermédiaires est faux ; dans ℝ, il est vrai. Les rationnels sont donc partout denses et pourtant troués.",
        },
        {
          b: "thm",
          nom: "√2 n'est pas rationnel",
          t: "Il n'existe aucun rationnel dont le carré soit égal à 2.",
          preuve: [
            "Supposons *a*/*b* ≠ 0 irréductible avec *a*² = 2*b*². Alors *a*² est pair, donc *a* est pair (le carré d'un impair est impair) : *a* = 2*c*.",
            "On obtient 4*c*² = 2*b*², donc *b*² = 2*c*², et *b* est pair à son tour. Les deux nombres *a* et *b* sont pairs : la fraction n'était pas irréductible. Contradiction.",
          ],
        },
        {
          b: "piege",
          titre: "Dense n'est pas continu",
          t: "Le lexique écrit que les rationnels sont « intercalés » entre les entiers et parle à leur propos de « continuité incommensurable ». C'est mêler deux choses. Les rationnels sont **denses** ; l'**incommensurable** (la diagonale du carré, qui n'a pas de commune mesure avec son côté, découverte attribuée aux pythagoriciens) est justement ce qui leur manque. Seuls les réels, qui comblent ces trous, forment un continu mathématique.",
        },
        {
          b: "histoire",
          titre: "Dedekind, Cantor et l'hypothèse du continu",
          t: [
            "En 1872, Richard Dedekind (*Stetigkeit und irrationale Zahlen*) définit les réels par des coupures dans les rationnels, et Georg Cantor par des suites convergentes : deux constructions du continu à partir du discret.",
            "En 1874, Cantor prouve que les réels ne sont pas dénombrables ; en 1878, il se demande s'il existe un infini intermédiaire entre ℵ₀ et le cardinal du continu 2^ℵ₀ : c'est l'**hypothèse du continu**. Gödel (1938) montre qu'elle est cohérente avec les axiomes de ZFC, Cohen (1963) qu'elle n'en découle pas. Les preuves sont dans « Rappels de théorie des ensembles » (logique « Métathéorie »).",
          ],
        },
        { b: "h", t: "Le continu avant les ensembles : Aristote" },
        {
          b: "p",
          t: "Pour la physique ancienne, le continu est une **notion première**, qu'on analyse sans la fabriquer. Aristote (*Physique*, V, 3) distingue trois rapports entre choses placées à la suite. Elles sont **successives** quand rien du même genre ne s'interpose entre elles ; **contiguës** quand, de plus, leurs limites se touchent ; **continues** quand les limites par lesquelles elles se touchent ne font plus qu'une. Dans un continu, les parties se joignent donc en une limite commune, non par un contact entre deux choses distinctes.",
        },
        {
          b: "p",
          t: "Il en tire (*Physique*, VI, 1) qu'**un continu n'est pas composé d'indivisibles**. Des points sans parties ne peuvent ni se toucher sans se confondre (ils n'ont pas de bord par où se joindre), ni se tenir à la suite sans qu'un reste de continu s'interpose : une ligne ne se construit pas en alignant des points. Les points sont des **limites** : ils existent dans la ligne comme extrémités ou comme divisions, et seulement en puissance tant qu'on ne divise pas. Le temps (les instants), le mouvement (les arrêts) et la grandeur se comprennent de même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Des points", t: "Le segment est un ensemble de points. Chaque point est de longueur nulle, et la longueur du segment ne se calcule pas en additionnant celles des points : Lebesgue (1902) la définit par une **mesure**, additive pour une infinité dénombrable de parties seulement. C'est la réponse moderne à « des riens ne font pas une grandeur »." },
            { titre: "Des indivisibles étendus", t: "Les atomistes (Démocrite, Épicure) et le kalām : la grandeur est faite de parties minimales. Le temps l'est d'instants insécables (*ānāt* chez les mutakallimūn) ; voir la section suivante." },
            { titre: "Rien de dernier", t: "Aristote : divisible sans fin en puissance, sans parties ultimes en acte. Les parties n'existent qu'à mesure qu'on divise." },
            { titre: "Un continu premier", t: "Weyl (*Das Kontinuum*, 1918) puis Brouwer refusent de faire du continu une collection de points déjà donnés. Chez Brouwer il se construit comme un milieu de suites en devenir, où l'on démontre que toute fonction définie sur un intervalle entier est continue (voir « Prouver, c'est construire », logique « Logique intuitionniste »). Bergson (la durée) en est un cousin philosophique : voir « Espace et temps de Hegel à Deleuze »." },
          ],
        },
        { b: "h", t: "Leibniz : le labyrinthe et le principe de continuité" },
        {
          b: "p",
          t: "Leibniz place le continu au cœur de ses difficultés : « il y a deux labyrinthes fameux où notre raison s'égare », l'un sur le libre et le nécessaire, **l'autre sur la continuité et les indivisibles** (*Théodicée*, 1710, préface). Ses deux issues, que nous retrouverons, sont les infinitésimaux traités comme des fictions bien fondées et les monades, unités sans étendue dont les phénomènes étendus sont les expressions.",
        },
        {
          b: "def",
          titre: "principe de continuité",
          t: "La **loi de continuité** de Leibniz (lettre à Bayle, 1687 ; préface des *Nouveaux essais*, rédigés en 1703-1705) dit que la nature ne fait pas de sauts : on passe toujours du petit au grand par les degrés intermédiaires, et un mouvement ne naît pas immédiatement du repos ni ne s'y réduit autrement que par un mouvement plus petit. Dans la formule de Leibniz, quand les données d'un problème se rapprochent, ses solutions se rapprochent. Le repos est le cas limite du mouvement, l'égalité celui de l'inégalité, la parabole celui d'une ellipse dont un foyer s'éloigne sans fin.",
        },
        {
          b: "p",
          t: "Leibniz s'en sert d'abord en physique, contre les lois du choc de Descartes : celles-ci font passer brutalement d'un résultat à un autre quand une vitesse varie à peine. Il l'étend à l'esprit : les perceptions remarquables naissent de perceptions trop petites pour être remarquées (voir « Leibniz : perception, conscience et petites perceptions »). La mise en garde qui s'impose est celle du cas limite : le repos n'est pas un « mouvement faible », mais ce vers quoi le mouvement tend quand sa vitesse s'annule ; de même, la lecture des petites perceptions comme des états de conscience diminués (Russell, Rescher) est une interprétation, non une conséquence du principe.",
        },
        {
          b: "rem",
          titre: "Natura non facit saltus",
          t: "La formule latine *natura non facit saltus* (« la nature ne fait pas de sauts ») est devenue la devise du principe. On la trouve chez Linné (1751), puis chez Darwin ; Leibniz écrit plutôt *nihil fit per saltum*. La physique du XXe siècle l'a mise en difficulté : Planck (1900) introduit des quanta d'énergie, Bohr (1913) des niveaux d'énergie discrets pour l'atome. Mais l'état d'un système quantique évolue de façon continue entre deux mesures, selon l'équation de Schrödinger : discret et continu cohabitent, sans que l'un absorbe l'autre.",
        },
        { b: "h", t: "Le continuum du lexique" },
        {
          b: "p",
          t: "Pour le lexique, un **continuum** est un milieu continu. Il en reconnaît plusieurs : le continuum de la matière et de l'espace, celui de l'esprit et du temps, le mixte spatio-temporel et mental, le « continuum d'infinité et d'absoluité » (dit **diénectique**) opposé au continuum des individuations relatives, qui sont discontinues, bornées et variables. Il associe à ces continuums des méthodes (inductives) et des logiques non classiques, sans en donner de construction : on ne peut donc discuter que sa thèse centrale. Elle affirme que **tout discontinu individué suppose un continu complémentaire**, de nature holistique, à qui il emprunte l'existence ; le bornable (ce qui peut recevoir une limite, comme les individus finis) et l'imbornable (ce qui n'en reçoit pas) seraient ainsi nécessairement complémentaires.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le monde comprend des individus discrets, séparés et bornés.",
            "Une pluralité d'individus discrets suppose quelque chose qui les porte et les relie, sans être lui-même un individu de plus.",
            "Ce quelque chose est un continu, non composé d'individus.",
            "Donc tout ensemble de discontinus suppose un continu complémentaire.",
          ],
        },
        {
          b: "p",
          t: "Le pas décisif est la deuxième prémisse, que le lexique pose sans l'établir. On peut lui opposer l'atomisme (des atomes dans le vide : le vide n'est pas un continu qui les « porte », c'est l'absence de tout) et le fait mathématique qu'un ensemble discret comme ℕ se définit sans aucune référence aux réels. On peut aussi la soutenir : pour Aristote, les points sont des limites d'un continu qui leur est antérieur ; en théorie quantique des champs, les particules sont des excitations discrètes d'un champ défini en tout point de l'espace. Aucun de ces rapprochements ne démontre la thèse, qui reste une position métaphysique. Du côté de la théologie, elle rejoint l'idée qu'une pluralité de créatures suppose un fondement unique qui n'est pas l'une d'elles : voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "piege",
          titre: "« Complémentaire » n'est pas la complémentarité de Bohr",
          t: "La complémentarité de Bohr (1927) dit que l'onde et le corpuscule sont deux descriptions incompatibles mais également nécessaires d'un même objet. Le « complémentaire » du lexique est une autre chose : un fondement continu pour des individus discrets. Ne transporte pas l'autorité de l'une sur l'autre.",
        },
        {
          b: "retenir",
          t: [
            "Discret : éléments isolés (ℕ) ; dense : toujours un élément entre deux (ℚ) ; complet : pas de trou (ℝ). Dense n'est pas continu.",
            "Aristote : le continu n'est pas fait de points ; les points sont ses limites, existant en puissance. L'ensembliste moderne fait au contraire de la droite un ensemble de points, et définit la longueur par une mesure.",
            "Leibniz : la loi de continuité est une maxime de méthode ; elle vaut pour les cas limites, non pour la nature ultime de la perception ni du réel.",
            "La thèse du lexique (« tout discontinu suppose un continu complémentaire ») est une position métaphysique, non un théorème.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "atome",
      titre: "L'atome et la divisibilité",
      blocs: [
        {
          b: "p",
          t: "Jusqu'où peut-on diviser ? Trois réponses se disputent la question. La première dit qu'on s'arrête : il existe des parties qui n'ont plus de parties (**atomes**). La seconde, qu'on ne s'arrête jamais : tout morceau se coupe encore. La troisième, qu'on ne s'arrête pas *en acte* mais qu'il n'y a pas non plus d'infinité de parties toutes données : on divise autant qu'on veut, et les parties ne sont que potentielles. Ce chapitre ne refait ni la logique de la partie (voir « Atomes et divisibilité sans fin », logique « Méréologie ») ni les arguments d'atomisme de Rāzī (voir « Création du monde : ḥudūth et qidam ») : il donne les mots et les positions de la philosophie de la nature.",
        },
        { b: "h", t: "Les mots de l'atome" },
        {
          b: "cartes",
          items: [
            { titre: "Atome (grec *atomos*)", t: "« Non coupé », donc insécable. Le mot vient de la physique de Leucippe et de Démocrite (Ve siècle av. J.-C.), pour qui le réel est fait d'atomes qui se meuvent dans le vide." },
            { titre: "Jawhar fard et juzʾ lā yatajazzaʾ", t: "Les mutakallimūn nomment l'atome *jawhar fard* (« substance individuelle ») ou *juzʾ lā yatajazzaʾ* (« partie qui ne se divise pas »). C'est un corps minimal qui n'a pas de parties, sur lequel viennent les accidents (couleur, mouvement, repos)." },
            { titre: "Omicron (lexique)", t: "Ultime degré de division *réalisée* : l'unité la plus petite que l'on atteigne effectivement. Le mot est la lettre grecque *omicron* (« petit o »), par opposition à *omega* (« grand o ») qui sert à l'autre extrémité (voir plus bas, « omégon »)." },
            { titre: "Stockions, stockiotique (lexique)", t: "L'étude des parties les plus élémentaires, qui forment la première strate substantivée du microcosme. Le mot s'appuie sur le grec *stoikheion* (« élément »), qui donne aussi les *Éléments* d'Euclide (*Stoikheia*) ; Empédocle appelait « racines » ses quatre éléments, et Platon discute dans le *Timée* (48b) si ces corps méritent le nom d'éléments." },
            { titre: "Monade", t: "Mot grec *monas* (« unité »). Chez Leibniz (*Monadologie*, 1714, § 1), une substance simple, sans parties. Une monade n'est pas un atome de matière : elle n'a ni étendue ni figure." },
          ],
        },
        { b: "h", t: "Les grandes positions" },
        {
          b: "cartes",
          items: [
            { titre: "Démocrite, Épicure", t: "Le réel est fait d'atomes et de vide. Épicure (341-270 av. J.-C.) ajoute que l'atome a lui-même des **parties minimales** qu'on ne peut concevoir séparées (de petits indivisibles de pensée) et dont le nombre est fini ; voir « L'espace : une problématique, de la Grèce à Lucrèce »." },
            { titre: "Aristote", t: "Rien d'indivisible dans la grandeur (*Physique*, VI, 1 ; *De la génération et de la corruption*, I, 2). Le continu se divise sans terme, mais seulement en puissance." },
            { titre: "Les ashʿarites", t: "Les corps sont faits d'atomes, le temps d'instants indivisibles, le mouvement d'une suite d'états de repos. Maïmonide (*Guide des égarés*, I, 73) rapporte douze prémisses des mutakallimūn, dont les trois premières posent l'atome, le vide et le temps fait d'instants. Rāzī a successivement défendu l'hylémorphisme, suspendu son jugement, puis adopté l'atomisme (voir « Création du monde : ḥudūth et qidam »)." },
            { titre: "Al-Naẓẓām (IXe siècle)", t: "Muʿtazilite, il refuse l'atome et soutient la divisibilité sans terme. Pour éviter qu'un mobile ait à traverser une infinité de points, il admet la **ṭafra** (le « saut ») : un corps peut passer d'un lieu à un autre sans parcourir tous les intermédiaires." },
            { titre: "Descartes", t: "Pas d'atomes : même si Dieu en avait fait, il garderait le pouvoir de les diviser (voir « Du cosmos médiéval à Newton et Leibniz »)." },
            { titre: "Leibniz", t: "Ni atomes de matière (la matière est divisée en acte à l'infini, chaque partie étant un monde de créatures), ni points : mais des monades, unités sans étendue, qui fondent la matière phénoménale. Le continu est « idéal », non fait de parties dernières." },
          ],
        },
        { b: "h", t: "Le dilemme : parties sans taille, parties avec taille" },
        {
          b: "p",
          t: "Un argument ancien, attribué à Zénon d'Élée (Ve siècle av. J.-C.), vise l'atome comme la divisibilité sans fin. Si les parties ultimes n'ont **aucune taille**, leur réunion n'en a pas non plus : on ne fait pas une grandeur avec des riens. Si elles ont une taille, elles sont **divisibles** (une chose étendue a un côté gauche et un côté droit), donc ne sont pas ultimes. Les paradoxes du mouvement de Zénon (dichotomie, Achille, flèche) sont décrits dans « L'espace : une problématique, de la Grèce à Lucrèce » ; on s'en tient ici au dilemme et à ses sorties.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Admettre l'atome étendu mais physiquement insécable", t: "C'est la voie d'Épicure : l'atome est dur, mais sa grandeur se pense en parties minimales." },
            { titre: "Dire que le continu est premier", t: "Aristote : la première branche du dilemme est fausse, car le continu n'est pas fait de parties sans taille ; ses parties sont potentielles." },
            { titre: "Changer de notion de grandeur", t: "Lebesgue (1902) : l'étendue d'un ensemble de points n'est pas la somme des étendues de ses points, car la mesure n'est additive que pour une infinité dénombrable de morceaux disjoints. Un segment a une infinité non dénombrable de points, chacun de mesure nulle ; sa longueur n'est pas leur somme." },
            { titre: "Fournir un saut", t: "Naẓẓām : le mobile n'a pas à franchir tous les points." },
          ],
        },
        {
          b: "p",
          t: "Kant en fait une **antinomie** (*Critique de la raison pure*, 1781, deuxième antinomie). Thèse : toute substance composée est faite de parties simples. Antithèse : aucune chose composée n'est faite de parties simples. Chacune se démontre en supposant le contraire. Sa solution : dans le monde des apparences, le regressus de la division n'est ni fini ni infini *donné* : il est indéfini, une règle qu'on poursuit autant qu'on veut. Les deux thèses sont fausses si l'on prend les phénomènes pour des choses en soi ; Kant laisse ouverte la question du simple en soi.",
        },
        { b: "h", t: "Le grain de moutarde et la montagne" },
        {
          b: "p",
          t: "Les défenseurs de l'atome opposent à la divisibilité sans fin un argument de comparaison (on l'examine ici pour sa structure, sans l'attacher à un auteur précis). Si tout corps avait une infinité de parties, un grain de moutarde en aurait autant que la montagne, et il serait aussi grand qu'elle ; or il est plus petit. Donc la divisibilité est finie. L'argument suppose que **le nombre de parties détermine la grandeur**, ce qui est vrai pour des collections finies et faux pour des infinies : Galilée (1638) avait déjà remarqué que l'infinité des carrés égale celle des entiers, et pour Cantor un segment de un centimètre a autant de points que la droite entière (le cardinal du continu). Les parties égales en nombre ne sont pas égales en grandeur ; c'est pourquoi la physique et la géométrie mesurent des longueurs, et ne comptent pas des points.",
        },
        { b: "h", t: "Ce que la physique fait de l'atome des philosophes" },
        {
          b: "p",
          t: "Les « atomes » de la chimie (Dalton, 1808) ne sont pas ceux des philosophes : on y a trouvé un noyau, des électrons, puis des quarks. Le modèle standard tient aujourd'hui les quarks et les leptons pour des particules élémentaires, sans structure observée, mais elles ne sont pas des morceaux de matière tranchée : ce sont des excitations de champs. On ne peut donc pas dire que la physique a « trouvé » l'atome de Démocrite. L'idée que l'espace lui-même serait discret (à l'échelle de la longueur de Planck, de l'ordre de 10⁻³⁵ m) est une hypothèse des théories de gravité quantique : elle n'est pas démontrée.",
        },
        {
          b: "p",
          t: "Le lexique donne un nom relatif à ce déplacement : l'**omicron** est l'ultime degré de division *réalisée*, c'est-à-dire atteinte, non l'ultime possible. Ce terme varie donc avec l'état de la science (atome, puis noyau, puis quark) tant qu'on n'établit pas qu'un niveau est dernier. L'**omégon**, à l'autre bout, est la strate la plus haute effectivement réalisée (voir « Stratification »). Leibniz marque à nouveau la frontière : la **monade** est « une substance simple, sans parties » (*Monadologie*, § 1), mais elle n'est pas un grain de matière.",
        },
        {
          b: "retenir",
          t: [
            "Atome (*atomos*, *jawhar fard*) : partie sans parties ; omicron (lexique) : ultime division réalisée ; monade (Leibniz) : substance simple sans étendue, non un grain de matière.",
            "Aristote : divisible en puissance, sans parties ultimes ; ashʿarites : atomes ; Naẓẓām : divisibilité sans terme et ṭafra ; Leibniz : monades et continu idéal ; Kant : antinomie de la division.",
            "Dilemme de Zénon : parties sans taille ne composent rien, parties avec taille se divisent. Lebesgue répond par la mesure.",
            "L'argument du grain et de la montagne confond le nombre de parties et la grandeur : il est faux pour l'infini.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "infini",
      titre: "L'infini : acte, puissance, arithmétique et arguments",
      blocs: [
        {
          b: "p",
          t: "La distinction entre indéfini et infini en acte, l'hôtel de Hilbert et le refus de la régression infinie sont étudiés dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » ; celui de la série infinie des événements passés dans « Création du monde : ḥudūth et qidam ». Cette section n'y revient pas. Elle apporte ce qui manque : le sens des mots (catégorématique, syncatégorématique, transfini), les positions des modernes, l'arithmétique de l'infini que pose le lexique, et l'examen de trois de ses arguments.",
        },
        { b: "h", t: "Les mots de l'infini" },
        {
          b: "cartes",
          items: [
            { titre: "*Apeiron*, infini", t: "Le grec *apeiron* (« sans limite », de *peras*, « limite ») est négatif : il dit ce dont on n'est pas venu à bout. Aristote (*Physique*, III, 6, 207a) l'entend ainsi : l'infini n'est pas ce hors de quoi il n'y a rien, mais ce hors de quoi il y a toujours quelque chose. Pour les Grecs, il est donc plutôt un défaut d'achèvement qu'une perfection." },
            { titre: "Infini positif", t: "Avec le néoplatonisme et la théologie, l'infini change de signe : l'Un de Plotin (*Ennéades*, VI, 9) n'a ni limite ni forme ; Grégoire de Nysse (IVe siècle) dit Dieu infini ; Duns Scot (vers 1266-1308) parle d'un infini **intensif**, la perfection sans mesure. On retrouve cette idée dans la distinction d'al-Ījī entre quantité (*kam*) et qualité (*kayf*), voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Indéfini", t: "Descartes (*Principes*, I, 26-27) réserve « infini » à Dieu et appelle « indéfini » ce dont on ne voit pas la limite, comme l'étendue du monde. C'est le sens de l'infini en puissance." },
            { titre: "Transfini et Absolu", t: "Cantor appelle **transfini** l'infini mathématique actuel, que l'on peut dépasser (ℵ₀, ℵ₁, … ; les ordinaux ω, ω + 1, …). Il réserve l'**Absolu**, qui n'est plus dépassable, à Dieu et distingue, dans ses écrits de 1887-1888, trois lieux de l'infini : en Dieu, dans la nature créée, dans la pensée mathématique." },
          ],
        },
        { b: "h", t: "Catégorématique et syncatégorématique" },
        {
          b: "p",
          t: "La logique médiévale distingue les mots qui signifient par eux-mêmes (*categoremata* : « homme », « blanc ») de ceux qui n'ont de sens que dans une phrase (*syncategoremata*, du grec *sun*, « avec » : « tout », « aucun », « sauf »). Elle en déduit deux emplois du mot « infini ». Dans le premier, **syncatégorématique**, « infini » est comme « tout » : il se dissout dans un énoncé sur des quantités finies (« pour toute quantité finie, il y en a une plus grande »). Dans le second, **catégorématique**, il désigne un objet (« il y a une quantité plus grande que toutes les quantités finies »).",
        },
        {
          b: "formule",
          f: "∀x∃y(x < y)",
          l: "po",
          legende: "Pour tout nombre il en existe un plus grand : c'est l'infini en puissance (syncatégorématique). La formule est vraie dans les entiers ; elle ne désigne aucun nombre infini.",
        },
        {
          b: "formule",
          f: "∃y∀x(x ≤ y)",
          l: "po",
          legende: "Il existe un plus grand élément, qui dépasse ou égale tous les autres : c'est la forme d'un infini catégorématique achevant la série. Elle est fausse dans les entiers ; on la rend vraie en leur ajoutant un élément ω, plus grand que tous les entiers (c'est la construction de Cantor).",
        },
        {
          b: "p",
          t: "La différence est celle de l'ordre des quantificateurs : un « toujours plus » ne fait pas un « plus que tout ». Elle explique la position de Leibniz. Il soutient qu'il y a, dans la nature, une infinité *actuelle* de choses (la matière est divisée en acte sans fin), mais refuse qu'il existe un **nombre infini** ou une quantité infinie prise pour un tout véritable (*Nouveaux essais*, II, 17) : « infini » est syncatégorématique. Les infinitésimaux sont, dit-il (lettre à Varignon, 1702), des fictions utiles, qu'on peut remplacer par des quantités aussi petites qu'on veut. Cantor, lui, tient l'infini pour catégorématique : l'ensemble des entiers existe, avec son cardinal.",
        },
        { b: "h", t: "Les positions des modernes" },
        {
          b: "cartes",
          items: [
            { titre: "Gauss (1831)", t: "Dans une lettre à Schumacher, il proteste contre l'emploi d'une quantité infinie comme d'un tout achevé : l'infini n'est qu'une façon de parler, pour des limites dont certaines quantités s'approchent indéfiniment." },
            { titre: "Cantor (1874-1897)", t: "L'infini actuel est un objet mathématique légitime, doté d'une arithmétique et d'une hiérarchie. Il rencontre l'hostilité de Kronecker, de Poincaré (*Dernières pensées*, 1913 : il n'existe pas d'infini actuel) et de théologiens, que Cantor réfute en distinguant le transfini de l'Absolu." },
            { titre: "Hilbert (1925)", t: "Dans « Sur l'infini », il juge que l'infini actuel n'est ni dans la réalité physique ni dans la pensée finitaire : c'est un élément **idéal**, comme les points à l'infini de la géométrie projective, légitime tant que la théorie qui l'emploie est cohérente. Le programme de le garantir par des preuves finitaires bute sur le second théorème de Gödel (1931). Il déclare que personne ne nous chassera du paradis créé par Cantor." },
            { titre: "Weyl, Brouwer", t: "Le seul infini est potentiel, constructif : une suite qu'on prolonge. Le tiers exclu n'est pas valable sans réserve pour les ensembles infinis (voir « Prouver, c'est construire », logique « Logique intuitionniste »)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'apologète peut retenir",
          t: "Que les mathématiques admettent l'infini actuel prouve la **cohérence** d'une théorie des ensembles, non l'existence d'une quantité infinie dans le monde physique : la physique ne sait pas si l'espace est infini en étendue, et l'infini d'une propriété n'est pas celui d'une collection. Pour Rāzī et le kalām, l'impossibilité vise des séries *réelles* d'êtres ou d'événements (voir « Création du monde : ḥudūth et qidam »), non la théorie d'ensembles ; et ceux qui invoquent Cantor contre le kalām doivent montrer que de telles collections existent dans le monde, non seulement dans le discours. À l'inverse, celui qui prétend qu'un infini actuel est contradictoire doit écarter Dedekind (un ensemble infini est équipotent à une partie propre), ce qui n'a rien d'absurde en soi.",
        },
        { b: "h", t: "Zénon et la somme infinie" },
        {
          b: "ex",
          titre: "Achille et la tortue, avec des nombres",
          t: "Achille court à 10 m/s, la tortue à 5 m/s, et elle a 50 m d'avance. Achille met 5 s pour atteindre le point de départ de la tortue, qui a avancé de 25 m ; il met 2,5 s pour parcourir ces 25 m, pendant que la tortue avance de 12,5 m ; puis 1,25 s, et ainsi de suite. La durée totale est la somme infinie 5 + 2,5 + 1,25 + … = 5 / (1 − 1/2) = 10 s. On retrouve cette valeur par un calcul direct : l'écart de 50 m diminue de 5 m/s, donc il s'annule en 10 s.",
        },
        {
          b: "p",
          t: "Cette somme est celle d'une suite de termes qui décroissent, dont les sommes partielles (5, 7,5, 8,75, …) s'approchent de 10 sans le dépasser : c'est une limite au sens de Cauchy et de Weierstrass, définie sans aucune infinité achevée d'étapes. Elle règle le problème mathématique (Achille rattrape la tortue en 10 s) et laisse entière la question physique : un mobile peut-il accomplir une infinité de tâches successives (une **supertâche**) ? James Thomson (1954) imagine une lampe qu'on allume et éteint à des intervalles de 1/2 min, 1/4 min, … : à la fin de la minute, est-elle allumée ou éteinte ? Les consignes ne le disent pas, et Benacerraf (1962) en tire que rien de logique ne fixe l'état final. Les paradoxes de Zénon sont décrits dans « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        { b: "h", t: "L'arithmétique de l'infini" },
        {
          b: "p",
          t: "Le lexique pose un « axiome du zéro et de l'élément in extenso » : le zéro est neutre pour l'addition (*x* ± 0 = *x*) et l'infini, ou « élément in extenso », reste inchangé quoi qu'on lui ajoute ou lui retire de fini (∞ ± *x* = ∞). Il faut dire dans quelles structures cela est vrai, et ce que cela interdit.",
        },
        {
          b: "def",
          titre: "élément neutre, élément absorbant",
          t: [
            "Un élément *e* est **neutre** pour l'addition quand *x* + *e* = *x* pour tout *x* : c'est 0 pour les nombres.",
            "Un élément *a* est **absorbant** quand *x* + *a* = *a* pour tout *x* : l'infini se comporte ainsi dans plusieurs structures, mais 0 ne le fait jamais.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Cardinaux (Cantor)", t: "ℵ₀ + *n* = ℵ₀ et ℵ₀ − *n* = ℵ₀ pour tout entier *n*, ℵ₀ + ℵ₀ = ℵ₀, ℵ₀ × ℵ₀ = ℵ₀, mais 2^ℵ₀ > ℵ₀. La différence de deux infinis n'a pas de valeur unique : ℵ₀ − ℵ₀ vaut 0 si l'on enlève tous les entiers, 5 si on n'en laisse que cinq, ℵ₀ si l'on enlève les pairs. On dit qu'elle est **indéterminée**." },
            { titre: "Droite réelle étendue", t: "On ajoute ±∞ aux réels. Alors *x* + ∞ = ∞ pour tout *x* différent de −∞, et ∞ − ∞ est indéfini. Le produit 0 × ∞ est indéterminé en analyse, et posé égal à 0 par convention en théorie de la mesure. Le symbole ∞ est de John Wallis (1655)." },
            { titre: "Ordinaux (Cantor)", t: "1 + ω = ω, mais ω + 1 est strictement plus grand que ω : l'addition y est **non commutative**. Ajouter un élément avant une série infinie ne la change pas ; en ajouter un après, si." },
          ],
        },
        {
          b: "thm",
          nom: "Pas d'élément absorbant dans un groupe",
          t: "Dans un groupe (*G*, +), un élément absorbant n'existe que si le groupe est réduit à son neutre : l'infini ne peut pas être un élément d'un groupe additif.",
          preuve: [
            "Soit *a* absorbant : *x* + *a* = *a* pour tout *x*, donc en particulier 0 + *a* = *a*.",
            "Alors *x* + *a* = 0 + *a*. Dans un groupe, on peut simplifier à droite en ajoutant −*a* : on obtient *x* = 0, pour tout *x*. Le groupe est trivial.",
          ],
        },
        {
          b: "p",
          t: "Cela ne contredit pas le lexique : l'axiome vaut dans un monoïde ou dans la droite étendue, non dans un groupe. Il explique pourquoi ∞ − ∞ n'est pas 0 : l'infini n'a pas d'opposé. Il explique aussi une propriété de l'ensemble ℕ, dite de Dedekind : on peut lui retirer un nombre fini d'éléments sans changer son cardinal. Ce que le lexique appelle « complétude nécessaire *in extenso* » (ce qui reste inchangé quoi qu'on y ajoute ou retire de partiel) est la propriété des cardinaux infinis, non celle de l'Absolu de Cantor, qui n'est même pas un cardinal.",
        },
        {
          b: "piege",
          titre: "∞ n'est pas un grand nombre",
          t: "Aucun entier n'est infini, et l'infini n'est pas le plus grand des entiers (il n'y en a pas). Cantor distingue plusieurs infinis, dont le plus petit est ℵ₀. Le symbole ∞ de l'analyse désigne seulement qu'une grandeur dépasse toute borne.",
        },
        { b: "h", t: "Évaluer trois arguments du lexique" },
        {
          b: "p",
          t: "**L'argument de Cauchy.** Le lexique avance que le nombre infini est « inactualisable », qu'il appartient donc à un autre continuum que celui du monde fini, ce qui réfuterait le monisme matérialiste, et le rapporte à Cauchy (1832). Aucun texte connu de Cauchy ne conclut cela, et Cauchy était hostile à l'infini actuel ; si le résultat lui est attribué, il faut l'attribuer à l'auteur. Reconstruisons l'argument.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "$p$ : « le monisme matérialiste est vrai (il n'y a que le monde matériel fini) » ; $q$ : « il existe un infini ». La forme est un modus tollens, valide. Mais la première prémisse suppose que le monde matériel est fini, ce qui n'est pas établi (on ignore si l'espace est fini), et la seconde confond un infini pensé avec un infini existant.",
        },
        {
          b: "p",
          t: "Deux prémisses manquent donc : le monde matériel est fini ; l'infini actuel existe. De plus, si le nombre infini est « inactualisable », comme le veut Aristote, il n'existe pas en acte, et on n'a pas besoin d'un autre continuum pour le loger. Le saut de « inactualisable » à « existant dans un autre continuum » est un non-sequitur. Quant à l'infini actuel mathématique, il est étudié par Cantor (1874-1897), et sa portée est discutée plus haut.",
        },
        {
          b: "p",
          t: "**Le complémentaire du fini.** Le lexique dit : si l'on forme l'ensemble de tout le bornable, son complémentaire contient le transfini, qui serait le « produit mixte de l'infini réel au fini moins le fini ». Un complémentaire n'a de sens que dans un univers fixé : par rapport à ℕ, le complémentaire des nombres finis est vide. Sans univers, la collection de « tout » est paradoxale : la collection de tous les ensembles finis est une classe propre, car pour tout objet *x* l'ensemble {*x*} est fini. Voir « Les paradoxes des ensembles » (logique « Paradoxes et vérité »). Quant au « transfini », il désigne chez Cantor les infinis dépassables, non un reste obtenu en soustrayant du fini.",
        },
        {
          b: "p",
          t: "**Les séries essentiellement ordonnées.** Le lexique reprend la distinction classique : une série est **essentiellement ordonnée** quand chaque terme tient son rang d'une relation de dépendance ontologique (la main qui tient le bâton qui tient la pierre) et **accidentellement ordonnée** quand l'ordre est seulement chronologique (les pères et les fils successifs). Rāzī, comme les falāsifa, tient pour impossibles les séries infinies de la première sorte ; la définition et les raisons sont dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », et l'application aux parties d'un corps dans « Atomes et divisibilité sans fin » (logique « Méréologie »).",
        },
        {
          b: "retenir",
          t: [
            "Infini syncatégorématique : « toujours plus » (∀∃) ; catégorématique : un objet plus grand que tous les finis (∃∀). Leibniz est syncatégorématique, Cantor catégorématique.",
            "Gauss et Brouwer refusent l'infini achevé ; Cantor l'admet ; Hilbert en fait un élément idéal, garanti par la cohérence.",
            "La somme infinie des étapes d'Achille converge ; la question physique d'une supertâche reste ouverte.",
            "∞ est absorbant, jamais neutre, et ne vit pas dans un groupe additif : ℵ₀ + *n* = ℵ₀, 1 + ω = ω ≠ ω + 1.",
            "L'argument « de Cauchy » est un modus tollens valide aux prémisses non établies ; le « complémentaire du fini » suppose un univers fixé.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "cocreation",
      titre: "Cocréation, archétypes, complétude et énergie",
      blocs: [
        {
          b: "p",
          t: "Le lexique propose, pour penser le rapport de Dieu au monde, un modèle d'inspiration platonicienne qu'il appelle **cocréation**. Il doit être présenté pour ce qu'il est, une thèse de l'auteur : il distingue une création divine « subabsolue », qui constitue les **archétypes** et **potentialise** l'Univers, et une réalisation seconde, où les êtres **coréalisent** ce qui a été potentialisé selon des lois naturelles. Cette section expose ce modèle avec ses précédents, ses difficultés et sa place par rapport à la théologie islamique.",
        },
        {
          b: "def",
          titre: "archétype, ectype",
          t: [
            "Un **archétype** (grec *arkhetupos*, « modèle primitif ») est le modèle d'après lequel une chose est faite ; un **ectype** (*ektupos*, « copie, empreinte ») est la chose faite d'après lui.",
            "Chez Platon (*Timée*, 28a-29a), le démiurge façonne le monde en regardant un modèle éternel : le monde sensible est une image (*eikôn*) de ce modèle. Le lexique reprend ce vocabulaire : le monde copie est l'ectype, ses modèles sont les archétypes.",
          ],
        },
        { b: "h", t: "Un modèle à deux étages" },
        {
          b: "p",
          t: "Dans le lexique, les « niveaux cocréatifs » sont la structure suivante : (1) l'acte absolu de Dieu, qui donne l'existence ; (2) une création **subabsolue**, qui consiste à constituer les archétypes et à rendre l'Univers *potentiellement* tout ce qu'il sera ; (3) la **réalisation** de ces potentialités dans le temps, par les êtres eux-mêmes, selon leurs lois. La thèse n'est pas neuve : elle prolonge toute la tradition qui place les modèles des choses dans l'intelligence divine.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "Le *Timée* place les modèles hors du démiurge. Le démiurge ne crée pas à partir de rien : il ordonne une matière déjà là." },
            { titre: "Philon d'Alexandrie (vers 20 av. J.-C.-vers 50)", t: "Dans *De opificio mundi*, il place les Idées dans le Logos de Dieu, un « monde intelligible » qui précède le monde sensible, comme le plan de l'architecte précède la ville." },
            { titre: "Plotin (205-270)", t: "Les formes ne sont pas hors de l'Intellect (*Ennéades*, V, 5) : le modèle est dans la pensée qui engendre les choses." },
            { titre: "Augustin et Thomas d'Aquin", t: "Les Idées sont dans l'intelligence divine (Augustin, *De diversis quaestionibus octoginta tribus*, q. 46 ; Thomas d'Aquin, *Somme de théologie*, I, q. 15). Elles sont à la fois la science de Dieu et le modèle des créatures." },
          ],
        },
        {
          b: "ex",
          titre: "l'auteur et la pièce",
          t: "Le lexique éclaire sa thèse par une image : la **créativité archétypale** est celle de l'*auteur* d'une pièce, qui en invente le sujet et les rôles ; la pièce, jouée sur le « théâtre de l'Univers », est la réalisation par les acteurs. Cette image a une longue histoire. Épictète (*Manuel*, 17) compare chaque homme à un acteur à qui l'auteur a assigné un rôle, court ou long ; Calderón la développe dans *Le Grand Théâtre du monde* (vers 1635). Elle a une limite que la théologie souligne : l'auteur de théâtre travaille avec des acteurs qu'il n'a pas faits, alors que Dieu fait aussi les acteurs, leurs capacités et leur existence.",
        },
        { b: "h", t: "Les mots arabes de la création" },
        {
          b: "p",
          t: "Le lexique veut qu'on distingue **créer** (donner l'être à partir de rien) et **façonner** (organiser ce qui est déjà). Le vocabulaire arabe fournit de quoi dire cette distinction, sans qu'elle soit partout tracée de la même façon. *Badīʿ* (« l'Initiateur », 2:117) et *ibdāʿ* : chez Avicenne, donner l'être à une chose sans matière préexistante, sans temps ni instrument. *Khalq* : le verbe ordinaire du Coran pour « créer » (par exemple 39:62). *Ṣunʿ* : l'œuvre, l'art de faire, qui suppose un matériau.",
        },
        {
          b: "p",
          t: "ٱللَّهُ خَٰلِقُ كُلِّ شَىْءٍ وَهُوَ عَلَىٰ كُلِّ شَىْءٍ وَكِيلٌ (39:62) : « Dieu est le Créateur de toute chose, et Il est le garant de toute chose. »",
        },
        {
          b: "p",
          t: "La question est de savoir ce que peuvent signifier les mots « coréaliser » et « cocréer » pour des créatures. Trois réponses sont possibles. Pour l'**occasionnalisme ashʿarite**, les créatures ne produisent rien : Dieu crée tout, y compris les actes dits humains, que l'homme « acquiert » (*kasb*) ; voir « Causalité naturelle et divine, occasionnalisme » et « Al-Ījī : kasb, motif et responsabilité ». Pour les **falāsifa**, les causes secondes ont une efficacité réelle, mais elles tiennent tout de la cause première (voir « Création du monde : ḥudūth et qidam »). Pour les **muʿtazilites**, l'homme est l'auteur de ses actes (voir « Contrainte et choix : positions et débats ottomans »). Le lexique se rapproche de la deuxième réponse (il défend l'existence de « moyens stochastiques réels »), mais son mot de **cocréation** est étranger au vocabulaire de la tradition : celle-ci réserve *khalq*, au sens plein, à Dieu seul, et n'emploierait « coréaliser » que pour des causes secondes qui n'ont rien d'indépendant.",
        },
        { b: "h", t: "La métamorphie : de la copie vers le modèle" },
        {
          b: "def",
          titre: "métamorphie, transformation métamorphique",
          t: "Le lexique appelle **transformation métamorphique** l'évolution du monde-copie (**ectypal**) vers sa **coïncidence archétypale** : à chaque moment, le contenu de l'Univers serait la meilleure réalisation actualisée dans la direction d'une finalisation qui épuise peu à peu les potentialités de perfectionnement, tout en gardant toujours une frange de potentialités à la périphérie.",
        },
        {
          b: "p",
          t: "Trois remarques évitent de l'assimiler trop vite à des doctrines connues. Chez Platon, le monde du *Timée* est déjà le meilleur possible dès qu'il est fait ; il ne tend pas vers son modèle au fil du temps, c'est un schéma plus tardif (néoplatonisme, Teilhard). En théologie islamique, la perfection est celle des individus (voir « Rāzī perfectionniste : vertu, perfection et prophétie ») et le monde finit à l'Heure (voir plus bas la section sur la parousie), sans être couronné par l'accomplissement de son propre développement. Enfin, la « meilleure réalisation à chaque moment » est une thèse locale, sans rapport avec le « meilleur des mondes possibles » de Leibniz, qui est global : voir « Finalité, ordre du monde et théodicée » et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        { b: "h", t: "Surnature et transnaturel" },
        {
          b: "p",
          t: "Le lexique appelle **surnature naturante** ce qui n'est ni créé ni engendré, hors de tout temps conditionnant, existant de toute éternité, et **transnaturel** l'**interface** entre nature et surnature : la relation du naturel au transcendant, qui joue le rôle d'une « surnature-naturante ». Il préfère « transnaturel » à « surnaturel » en suivant Maurice Blondel (*L'Action*, 1893 ; *Lettre sur les exigences de la pensée contemporaine en matière d'apologétique*, 1896), parce que le préfixe *sur-* évoque une superposition dans l'espace et dans le temps. Le sens courant de « transnaturel » est rappelé dans « La philosophie de la nature : questions, histoire, courants » (section « Nature naturante et nature naturée »). Ce que la théologie islamique en retient est la distinction entre l'Être nécessaire, sans commencement (*wājib al-wujūd*, *qadīm*), et les êtres contingents ; voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ». Attention : la « surnature naturante » n'est pas la *natura naturans* de Spinoza (la nature comme productrice, identifiée à Dieu), puisque le lexique la place hors de la nature et l'en distingue.",
        },
        { b: "h", t: "Complétude, déplétion, réplétion : ce que le principe conserve" },
        {
          b: "def",
          titre: "complétude, déplétion, réplétion",
          t: [
            "La **complétude** est le caractère de ce qui est complet, soit par épuisement des potentialités de réalisation, soit par constitution originelle.",
            "La **déplétion** est l'acte de désemplir, c'est-à-dire de réaliser en diminuant un contenu ; la **réplétion** est l'acte inverse, qui comble un manque.",
          ],
        },
        {
          b: "p",
          t: "Le lexique pose ensuite un principe : puisque **rien n'émerge de rien**, la **quotité** formée du réalisé et du potentialisé est invariable. La complétude ne concerne pas la **génération** (l'apparition d'une existence) mais la **transformation** : le monde ne ferait que faire passer le potentiel à l'acte, et aucune des deux masses ne croît.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un principe très ancien", t: "« Rien ne naît de rien » : Parménide, Empédocle, Lucrèce (*De rerum natura*, I, 150 : rien ne naît du néant par un acte divin). Aristote le comprend comme un principe de puissance et d'acte : ce qui devient est déjà en puissance." },
            { titre: "L'analogie physique", t: "Le premier principe de la thermodynamique (Mayer, Joule, Helmholtz, années 1840) pose la conservation de l'énergie d'un système isolé. Le lexique en tire une analogie, non une application : le « potentialisé » n'est pas mesurable, et la conservation de la physique ne porte pas sur lui. Dans un univers en expansion, l'énergie totale n'est d'ailleurs pas définie de façon canonique." },
            { titre: "L'objection du commencement", t: "Si le monde a commencé, quelque chose vient de rien. L'auteur évite la difficulté en séparant la **génération** (qui est de l'Absolu, et que le principe ne couvre pas) de la **transformation**. Le principe n'interdit donc pas la création *ex nihilo*, il en détourne : voir « Création du monde : ḥudūth et qidam »." },
          ],
        },
        {
          b: "rem",
          titre: "Compatibilité avec le kalām",
          t: "Les mutakallimūn soutiennent que le monde a commencé après n'avoir pas été (*ḥudūth*) ; un principe de conservation ne leur fait difficulté que s'il prétend couvrir l'origine. Il est compatible avec leur position tant qu'il s'applique, comme chez l'auteur, à la transformation et non à la génération.",
        },
        { b: "h", t: "Monisme mystique et dyarchie" },
        {
          b: "p",
          t: "Le **monisme mystique** est la thèse que tout vient de la seule volonté divine : pas de hasard, une nature créée « de toutes pièces ». Le lexique le rejette comme son symétrique, le **monisme matérialiste** (tout se réduit à la matière). L'auteur défend un entre-deux : des moyens stochastiques (de hasard) réels. Le monisme mystique rappelle l'occasionnalisme et la thèse de l'**unicité des actes** (*tawḥīd al-afʿāl*) : tous les actes sont de Dieu. Le débat sur l'existence de causes secondes y est conduit dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "p",
          t: "Le mot **dyarchique** (du grec *di-arkhê*, « double commandement ») qualifie le gouvernement de quelque chose ou de quelqu'un quand il n'est jamais unilatéral : il a une face visible et une face cachée, car il relève aussi d'un agent réel mais caché aux sens. La dyarchie est un terme d'histoire politique (la dyarchie du Prince et du Sénat à Rome, selon l'analyse de Mommsen ; les provinces indiennes de 1919 à 1935). Le lexique l'illustre par la formule « toute chose a deux anses », qu'on lit chez Épictète (*Manuel*, 43), mais qui a chez lui un sens pratique : on doit prendre chaque événement par l'anse qui permet de le porter, sans lui prêter un double gouvernement. La paire du visible et du caché a sa forme islamique : le *ghayb* (l'invisible) et la *shahāda* (le visible), que le Coran réunit en plusieurs endroits (par exemple 6:73).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Monisme matérialiste", t: "Tout est matière ; le hasard et les lois suffisent." },
            { titre: "Monisme mystique", t: "Tout est de Dieu seul ; les causes secondes sont des occasions, sans efficacité propre." },
            { titre: "Dyarchie", t: "Tout gouvernement a une face visible et une face cachée ; les causes naturelles sont réelles et ne sont pas tout." },
          ],
        },
        { b: "h", t: "Énergie, force, effort : la dynamogénie" },
        {
          b: "p",
          t: "Le lexique parle de **dynamogénie** (ou dynamogenèse) pour la naissance de l'instance qui réalise les potentialités du cosmos, à partir d'une **énergie primordiale ternaire**. Il y distingue trois énergies, dont les réversibilités diffèrent : l'énergie **physique** (réversible avec les constitutions matérielles, selon les lois de l'entropie), l'énergie **psychique** (liée aux mentalités, qui sont mortelles) et l'énergie **spirituelle** (liée aux esprits). Il distingue de même la **force** (domaine physique), l'**effort** (cause de modification de l'état de repos psychique) et la **lutte** (domaine spirituel), et pose que, sans effort, aucune qualification, et que, sans lutte, aucune vertu. Ce modèle est une thèse de l'auteur, non une physique : aucune des trois énergies psychique ou spirituelle n'a d'unité ni de mesure.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Force", t: "Grandeur vectorielle, en newtons : *F* = *m* × *a* (masse fois accélération). Une force de 10 N communique à un corps de 1 kg une accélération de 10 m/s²." },
            { titre: "Travail", t: "*W* = *F* × *d* quand la force est dans le sens du déplacement, en joules : une force de 10 N sur 5 m produit 50 J." },
            { titre: "Énergie", t: "La capacité d'un système à fournir du travail, aussi en joules. Elle n'est ni la force ni la puissance (joules par seconde, ou watts)." },
            { titre: "*Energeia*", t: "Chez Aristote, l'acte, l'être en activité (*Métaphysique*, Θ), opposé à la puissance. Ce n'est pas l'énergie de la physique, qui apparaît avec la *vis viva* de Leibniz (1686), puis la conservation du XIXe siècle." },
          ],
        },
        {
          b: "p",
          t: "Le lien avec la morale est classique : pour Aristote, la vertu s'acquiert par l'habitude, donc par des actes répétés qui coûtent d'abord (*Éthique à Nicomaque*, II, 1). La tradition islamique en parle comme de la **mujāhada** (lutte contre l'âme), que le Coran suggère :",
        },
        {
          b: "p",
          t: "وَٱلَّذِينَ جَٰهَدُوا۟ فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا وَإِنَّ ٱللَّهَ لَمَعَ ٱلْمُحْسِنِينَ (29:69) : « Ceux qui luttent pour Nous, Nous les guiderons sur Nos chemins ; et Dieu est avec ceux qui font le bien. »",
        },
        {
          b: "p",
          t: "La perfection de l'âme par l'effort est étudiée dans « Rāzī perfectionniste : vertu, perfection et prophétie » ; le lexique la généralise à une énergétique cosmique, ce qui est une extension, non un résultat.",
        },
        {
          b: "p",
          t: "Deux autres termes complètent le groupe. Le **pré-énergétique** désigne le stade antérieur à l'énergie, avant la dynamique de la réalisation cosmique ; l'auteur exige corrélativement un stade **post-énergétique**, final. Le mot **adynamie** désigne en médecine une faiblesse extrême ; chez l'auteur, c'est le caractère d'un milieu « intégré ou unicitaire » privé de tout rapport entre forces, efforts et luttes, soit par constitution originelle (dans le subabsolu), soit comme terme de la dynamique réalisatrice. On voit le trait commun : un état sans conflit de forces, avant et après la dynamique.",
        },
        {
          b: "retenir",
          t: [
            "Cocréation : modèle platonisant à deux étages (archétypes puis réalisation par les êtres) ; thèse de l'auteur, sans précédent exact dans le kalām qui réserve *khalq* à Dieu.",
            "Métamorphie : le monde copie tend vers son modèle ; thèse néoplatonicienne et teilhardienne plus que platonicienne.",
            "Complétude : la somme du réalisé et du potentialisé est conservée ; le principe ne couvre pas la génération, donc n'interdit pas la création *ex nihilo*.",
            "Force, travail, énergie sont trois grandeurs physiques distinctes ; l'énergie psychique et spirituelle du lexique n'a ni unité ni mesure.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "temps",
      titre: "Extemporanéité et durées",
      blocs: [
        {
          b: "p",
          t: "Quand quelqu'un veut quelque chose, combien de temps s'écoule entre le vouloir et la chose faite ? Le lexique en tire une classification des manières d'exister selon le **délai** entre le voulu et le réalisé. Pour nous, il n'est jamais nul : la réalisation passe par des moyens limités. Pour l'existence absolue, il serait nul. Les questions de la nature du temps, de sa mesure et de l'éternité sont traitées dans les chapitres sur Rāzī (« L'existence du temps selon Rāzī : sceptiques et évidence », « Le compte platonicien du temps chez Rāzī ») ; on ne retient ici que le vocabulaire du lexique et sa discussion.",
        },
        {
          b: "def",
          titre: "extemporané, extemporanéité",
          t: [
            "Dans l'usage courant, l'adjectif **extemporané** (latin *ex tempore*, « sur le moment ») qualifie ce qui est fait sans préparation : un discours improvisé, une réponse spontanée. L'*extemporanéité* est l'état de ce qui est ainsi improvisé.",
            "Le lexique en retient l'idée d'**absence de délai**, mais change l'objet : l'extemporané est ce qui arrive sans délai entre le voulu et le réalisé. Il distingue deux choses. La décision de la pensée apparaît instantanée, alors que l'examen des possibles qui la précède dure toujours. Une réalisation sans délai réalisateur suppose, dit-il, un agent occulte d'une puissance telle que l'effet est « magique, quasi miraculeux ».",
          ],
        },
        {
          b: "p",
          t: "Le lexique ajoute une remarque de vocabulaire : l'**instantiation** a le sens d'un rapport non à l'*instant* mais à l'*instance* (à ce qui se présente, à l'occurrence). On ne confondra donc pas ces deux mots, même si le lexique les rapproche.",
        },
        { b: "h", t: "Les régimes du temps dans le lexique" },
        {
          b: "cartes",
          items: [
            { titre: "Ubiquitaire éternité", t: "Le temps de l'existence absolue : le délai entre le voulu et le réalisé y est nul, ce que le lexique appelle omniprésence ou omnipotentialité. Il l'attribue à l'**ultrasistence**, le statut d'existence inconditionné et premier (néologisme forgé sur *ultra* et *sistere*)." },
            { titre: "Temps transtemporel (plérôme)", t: "Un temps sans origine ni fin, mixte d'intemporel et de temporel, qui serait celui de l'univers post-finalitaire. Pour le mot « plérôme », voir « Identité, individuation, universaux, parties et touts »." },
            { titre: "Extemporanéité", t: "Au sens que le lexique en donne ailleurs : le temps de l'ubiquité *limitée* d'être (sans origine, avec fin), de durée nulle entre le voulu et le réalisé, qui nie l'éternité ubiquitaire sans en être la privation ; elle répond à l'« ubiquité de n'être pas » (une existence-non-existante)." },
            { titre: "Éphémérité", t: "Les états d'être non persistants." },
            { titre: "Péritemporalité", t: "Le temps nul en devenir, spécifique du chaos : sans passé ni avenir, d'entropie théoriquement infinie, source du contenu à transformer." },
          ],
        },
        {
          b: "piege",
          titre: "Une cosmologie spéculative",
          t: "Ces définitions sont elliptiques et ne s'appuient sur aucune donnée empirique : on les juge comme un vocabulaire cohérent d'une doctrine, non comme une description du temps physique. Un exemple suffit : « entropie théoriquement infinie » n'a pas de sens pour un système physique à nombre fini d'états, dont l'entropie maximale est finie (*k* ln *W*, où *W* est le nombre d'états accessibles). Le « chaos » de la cosmogonie (grec *khaos*, l'état d'avant l'ordre) n'est pas non plus le chaos déterministe de la physique (sensibilité aux conditions initiales) ; voir « La philosophie de la nature : questions, histoire, courants » (section « Univers, cosmos, monde »).",
        },
        { b: "h", t: "Un délai nul : cause et effet simultanés" },
        {
          b: "p",
          t: "Que l'effet suive sans délai n'est pas une absurdité. Kant soutient (*Critique de la raison pure*, deuxième analogie de l'expérience) que la cause précède l'effet *dans l'ordre* du temps mais que l'intervalle peut s'évanouir : la boule de plomb posée sur un coussin le creuse, et la boule et le creux existent en même temps. Avicenne va plus loin pour la cause *complète* : lorsque toutes les conditions de la cause sont réunies, l'effet ne peut tarder ; voir « Création du monde : ḥudūth et qidam », où l'on voit comment cette thèse conduit à l'éternité du monde.",
        },
        {
          b: "p",
          t: "On ne confondra pas un délai nul et l'**éternité** au sens de Boèce (*Consolation de la philosophie*, V, 6), qui est la possession tout entière et simultanée d'une vie sans fin. Un délai nul se mesure encore sur une échelle de temps : il y a avant et après, dont l'intervalle est nul. L'éternité boécienne est hors de la succession ; voir « Le compte platonicien du temps chez Rāzī » (section sur la sempiternité, l'*aevum* et l'éternité). Le lexique évite cet amalgame en séparant l'ubiquitaire éternité du temps transtemporel.",
        },
        { b: "h", t: "« Sois ! et il est »" },
        {
          b: "p",
          t: "Le lexique compare le délai nul au mode d'action divine que le Coran exprime ainsi :",
        },
        {
          b: "p",
          t: "« Son ordre, quand Il veut une chose, consiste seulement à lui dire : “Sois !”, et elle est. » (Coran 36:82 ; texte arabe dans « Actes de langage, implicature et communication »). Un verset voisin dit la même chose de la création des cieux et de la terre (2:117).",
        },
        {
          b: "p",
          t: "Le *fa* de *fa-yakūn* (« et elle est ») marque en arabe l'enchaînement immédiat. Les commentateurs divergent sur la nature de l'ordre : certains y voient un ordre véritable, d'autres une image de la promptitude avec laquelle la volonté divine produit son effet. Dans les deux cas, le texte n'enseigne pas un temps zéro mesuré sur une horloge, mais l'efficacité immédiate de la volonté ; voir « Dieu, pouvoir et volonté chez al-Ījī » pour la volonté, le pouvoir et la parole divine.",
        },
        { b: "h", t: "La parousie" },
        {
          b: "def",
          titre: "parousie",
          t: [
            "Le mot grec **parousia** signifie « présence » et, par extension, « arrivée », en particulier l'arrivée solennelle d'un souverain. Chez Platon, la *parousia* du Beau dans les choses belles est ce qui les rend belles (*Phédon*, 100d).",
            "En théologie chrétienne, c'est le retour du Christ à la fin des temps (Mt 24 ; 1 Th 4, 15). Dans le lexique, c'est la fin du temps de la réalisation : les potentialités sont épuisées, et la présence de l'Ultime vient parachever l'expérience de l'existence dans les plans du divin Père.",
          ],
        },
        {
          b: "p",
          t: "En islam, l'idée la plus proche est celle de la **descente de ʿĪsā** (Jésus) avant l'Heure. Elle est annoncée par un hadith rapporté dans les deux Ṣaḥīḥ (al-Bukhārī et Muslim) : il descendra parmi les croyants comme juge équitable. Plusieurs exégètes la rapprochent de ce verset :",
        },
        {
          b: "p",
          t: "وَإِنَّهُۥ لَعِلْمٌ لِّلسَّاعَةِ فَلَا تَمْتَرُنَّ بِهَا وَٱتَّبِعُونِ هَٰذَا صِرَٰطٌ مُّسْتَقِيمٌ (43:61) : « Il est un signe de l'Heure : n'en doutez donc pas, et suivez-Moi : voici une voie droite. » Le pronom « il » est lu, par une partie des exégètes, comme désignant ʿĪsā ; d'autres le rapportent au Coran lui-même.",
        },
        {
          b: "p",
          t: "Les deux conceptions s'opposent sur un point. Pour le lexique, la parousie est l'**aboutissement** d'un processus qui épuise ses potentialités : la fin est comprise dans le développement. Pour le Coran, l'Heure vient **soudainement** (voir 7:187), et sa date appartient à Dieu seul : elle ne couronne pas un progrès immanent. Pour la théologie islamique, l'Heure n'est donc pas une parousie au sens teilhardien.",
        },
        {
          b: "retenir",
          t: [
            "Extemporané : improvisé (sens courant) ; chez l'auteur, sans délai entre le voulu et le réalisé. Instantiation (instance) n'est pas instant.",
            "Un délai nul n'est ni impossible (Kant, Avicenne) ni l'éternité de Boèce, qui est hors de la succession.",
            "« Sois ! et il est » (36:82) dit l'efficacité immédiate de la volonté divine, non un temps mesuré.",
            "Parousie : présence, arrivée ; l'Heure du Coran vient soudainement, elle n'achève pas un progrès.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "strates",
      titre: "Stratification et notions de Teilhard",
      blocs: [
        {
          b: "p",
          t: "Penser la nature par **niveaux** est un geste ancien (les quatre éléments, la chaîne des êtres) et moderne (les niveaux d'organisation du vivant, l'émergence ; voir « La philosophie de la nature : questions, histoire, courants », section « Information, chaos, émergence »). Le lexique en fait une doctrine, la **stratification**, avec son vocabulaire et ses arguments, puis l'étend à une vision d'ensemble qu'il rattache à Teilhard de Chardin. Cette section distingue ce qui vient de la tradition et ce qui est propre à l'auteur.",
        },
        { b: "h", t: "Substrat, superstrat, adstrat" },
        {
          b: "cartes",
          items: [
            { titre: "Chez les linguistes", t: "Le **substrat** est la langue d'un peuple soumis qui laisse des traces dans celle du vainqueur (le gaulois pour le français) ; le **superstrat** est la langue de conquérants qui s'efface en laissant des traces (le francique) ; l'**adstrat** est l'influence entre langues voisines sans domination. Voir « Dialectes, familles de langues et étymologie (linguistique) » (domaine « Philosophie du langage »)." },
            { titre: "Dans le lexique", t: "Tout ce qui est réalisé repose sur un **substrat**, distribué en strates ; chaque strate a un substrat orienté vers l'infiniment diminuable et un **superstrat** orienté vers l'infiniment agrandissable ; l'**adstrat** réunit des éléments qui tendent vers une identité superstratique. C'est une **transposition** des mots de la linguistique, sans lien avec eux." },
          ],
        },
        {
          b: "def",
          titre: "stratification systémique, omicron, omégon",
          t: [
            "La **stratification systémique** est l'idée que le réel s'ordonne en niveaux, chacun reposant sur le précédent et organisé d'une manière nouvelle.",
            "L'**omicron** est la limite inférieure : l'ultime degré de division réalisée (voir « L'atome et la divisibilité »). L'**omégon**, la limite supérieure, est la strate de systémation la plus haute effectivement réalisée, ce qui est intégrable (mouvement complémentaire de la désintégration).",
          ],
        },
        {
          b: "p",
          t: "Dans la pratique, les strates que le lexique évoque sont celles des sciences : particules, atomes, molécules, cellules, organes, organismes, superorganismes (le mot s'applique à la colonie d'insectes sociaux traitée comme un individu, comme chez William Morton Wheeler, qui compare dès 1911 la fourmilière à un organisme). Nicolai Hartmann (*Der Aufbau der realen Welt*, 1940) avait proposé, parmi les modèles de référence, quatre strates : la matière, la vie, l'âme et l'esprit. Chaque strate dépend de la précédente comme de sa condition, mais apporte un *novum*, des catégories qui ne se déduisent pas de celles du dessous (loi de la nouveauté) ; les catégories inférieures reparaissent dans les supérieures (loi de récurrence). Le « principe de récurrence des acquisitions » du lexique (les propriétés acquises à une strate se retrouvent aux strates supérieures) lui ressemble sans qu'on puisse dire qu'il en vienne.",
        },
        { b: "h", t: "La « systémique récursive »" },
        {
          b: "p",
          t: "Le lexique présente une « démonstration par récurrence » de l'existence de superstrats. L'argument se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque strate (particules, atomes, molécules, cellules, organes, organismes, superorganismes) repose sur des strates substratives.",
            "La strate humaine contient encore des potentialités et des événements qu'on ne peut expliquer depuis le seul substrat.",
            "Donc elle n'est pas la dernière : il existe des superstrats.",
            "La suite des strates tend vers une ultime réalité qui coïncide avec l'Univers dans son unicité.",
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "$p$ : « la strate humaine a des potentialités que le substrat n'explique pas » ; $q$ : « elle n'est pas la dernière » ; $r$ : « il existe des superstrats ». L'enchaînement est valide (deux modus ponens) ; les prémisses ne sont pas établies, comme on le voit ci-dessous.",
        },
        {
          b: "p",
          t: "Deux défauts, au moins, rendent ce raisonnement non contraignant. Le premier est qu'il ne s'agit pas d'une **récurrence** au sens mathématique. Une preuve par récurrence établit *P*(0) (cas de base) puis, pour tout *n*, *P*(*n*) ⟹ *P*(*n* + 1) (hérédité), et conclut que *P* vaut pour tout *n*. Ici, on n'a ni cas de base ni passage d'une strate à la suivante : on a une inférence unique, de « cette strate a des potentialités » à « il y a une strate supérieure ». Le second est que le saut de la deuxième à la troisième étape dépend d'une prémisse non démontrée, que le substrat n'explique pas le niveau supérieur. C'est précisément ce qu'un réductionniste conteste (voir « Expérimentation, réductionnisme, systèmes et métascience ») et qu'un émergentiste admet sans que cela implique qu'il y ait un niveau *au-dessus* de l'homme. Quant à la quatrième étape, qu'une suite de strates tende vers une réalité qui coïncide avec l'Univers, elle ne se tire pas des précédentes : une série de niveaux peut s'arrêter, ou monter sans fin, sans jamais atteindre un tout.",
        },
        { b: "h", t: "Teilhard de Chardin" },
        {
          b: "p",
          t: "Pierre Teilhard de Chardin (1881-1955), jésuite et paléontologue, a écrit *Le Phénomène humain* entre 1938 et 1940 (publié en 1955), et laissé une œuvre que l'Église a longtemps regardée avec réserve (un *monitum* du Saint-Office en 1962 met en garde contre certaines de ses thèses). Quelques idées commandent son vocabulaire : le « dedans » et le « dehors » des choses ; deux énergies, **tangentielle** (qui lie les éléments de même complexité) et **radiale** (qui tire vers plus de complexité et de centration) ; la **noosphère**, couche pensante de la Terre (notion élaborée dans l'entourage de Vladimir Vernadsky et d'Édouard Le Roy) ; le **point oméga**, où la conscience convergerait.",
        },
        {
          b: "def",
          titre: "loi de complexité-conscience",
          t: "La **loi de complexité-conscience** de Teilhard énonce qu'à mesure qu'un être devient plus complexe, il devient plus **centré**, donc plus conscient. La complexité dont il parle est **centrée** : un tas de sable est un ensemble complexe de grains, mais sans centre. La **centrogenèse** est la formation progressive de centres, c'est-à-dire d'unités plus intégrées. Le lexique en tire les termes de **centro-complexité** (complexité centrée) et de **centrologie** (étude des centres).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le centre de Teilhard", t: "Il est un résultat : il se forme par complexification, s'ouvre aux autres par l'énergie tangentielle, et progresse vers plus de conscience." },
            { titre: "La monade de Leibniz", t: "Elle est « simple » et sans parties, « sans fenêtres » (*Monadologie*, 1714, § 7) : rien n'y entre ni n'en sort ; elle commence par création (§ 6) et exprime l'univers par son seul développement interne ; voir « Leibniz : perception, conscience et petites perceptions »." },
            { titre: "Ce que oppose le lexique", t: "Centrologie contre monadologie : des centres qui s'unissent, contre des unités fermées et préétablies en harmonie. C'est choisir la convergence de Teilhard contre l'harmonie de Leibniz." },
          ],
        },
        {
          b: "p",
          t: "La loi est-elle une loi de la science ? On peut observer des corrélations (les systèmes nerveux plus complexes vont avec des comportements plus riches), mais « conscience » n'est ni mesurée ni définie de façon indépendante : la loi tient d'un postulat sur le « dedans » de tout ce qui existe, une forme prudente de panpsychisme. Elle est de plus protégée contre les contre-exemples par le mot « centré » : on peut toujours écarter une complexité sans conscience en disant qu'elle n'est pas assez centrée. Reste que la **direction** de l'évolution vers plus de conscience n'est pas un résultat de la biologie : voir « Finalité, ordre du monde et théodicée » (section sur l'évolution et le finalisme).",
        },
        { b: "h", t: "La matière et sa matrice" },
        {
          b: "p",
          t: "Pour Teilhard, matière et esprit ne sont pas deux mondes : la matière est le « dehors » d'un processus dont le « dedans » est la conscience. Le lexique lit cette position à sa façon : la matière pure (la *hylé*) est la **potentialité indéfinie d'individuation depuis l'Un**, et la réalité matérielle est le **substrat** de la réalisation, la **matrice** des réalités psychiques, elles-mêmes substrat des réalités spirituelles. C'est la *materia matrix* : le latin *materia* se rattache à *mater*, « mère », et *matrix* désignait la femelle reproductrice, puis la matrice. La réalisation matérielle est donc la phase *nécessairement antérieure* à la spiritualisation, et toute réalisation sous-tend des progressions soumises à la récurrence des acquisitions.",
        },
        {
          b: "p",
          t: "L'enjeu est un partage de thèses. Le **réductionnisme scientifique** dit que seule la physique est réelle ; la **métaphysique** que le lexique défend dit que la matière est un aspect de la réalité en transformation métamorphique. On ne peut trancher en faveur de l'une par l'autre : voir « Expérimentation, réductionnisme, systèmes et métascience ». Une précaution de source : le lexique cite parfois le *Livre d'Urantia* (texte spiritualiste américain publié en 1955, sans aucune autorité philosophique ni scientifique) ; on ne le prend pas pour source.",
        },
        {
          b: "retenir",
          t: [
            "Substrat, superstrat, adstrat sont d'abord des mots de linguistique ; le lexique les transpose à des strates de réalité.",
            "La « récurrence » des strates n'est pas une induction : ni cas de base, ni hérédité ; le saut vers un superstrat suppose que le substrat n'explique pas l'homme.",
            "Teilhard : complexité centrée, plus conscience ; centrogenèse, noosphère, point oméga. La direction de l'évolution n'est pas un résultat de la science.",
            "Centrologie contre monadologie : centres qui s'unissent contre monades fermées.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "autres",
      titre: "Autres termes : l'homme, le vivant, la forme, l'interpénétration",
      blocs: [
        {
          b: "p",
          t: "Cette dernière section parcourt les termes qu'aucune des questions précédentes n'a absorbés. Ils sont de poids très divers : un concept d'éthique (l'anthropocentrisme), des mots de biologie détournés (scissiparité, épigenèse, intussusception), un terme de géométrie (énantiomorphe). Pour chacun, on donne le sens établi, puis celui du lexique.",
        },
        { b: "h", t: "La place de l'homme" },
        {
          b: "cartes",
          items: [
            { titre: "Anthropocentrisme", t: "L'homme est le centre et la fin du monde : toutes choses sont faites pour lui. Spinoza y voit une illusion (voir « Finalité, ordre du monde et théodicée »). Freud (1917) range sous le nom de blessures narcissiques les coups portés à cette illusion par Copernic, Darwin et la psychanalyse." },
            { titre: "Désanthropocentrisme", t: "La position inverse, que défend l'auteur : l'homme fait partie du cosmos, il ne le domine pas. C'est aussi le programme de l'écologie profonde (Arne Næss, 1973), qui refuse de tenir les valeurs de la nature pour dérivées de l'intérêt humain." },
            { titre: "Anthropomorphisme", t: "Attribuer à Dieu ou aux choses des traits humains. En théologie musulmane, c'est le **tashbīh** (assimilation), que le **tanzīh** (transcendance) écarte : voir « Dieu, pouvoir et volonté chez al-Ījī »." },
          ],
        },
        {
          b: "p",
          t: "Le Coran se tient entre les deux. Il honore l'homme (17:70), en fait un vicaire sur terre (*khalīfa*, 2:30) et lui soumet ce que contiennent les cieux et la terre (45:13) ; mais il refuse de faire de l'homme la mesure de la création :",
        },
        {
          b: "p",
          t: "لَخَلْقُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ أَكْبَرُ مِنْ خَلْقِ ٱلنَّاسِ وَلَٰكِنَّ أَكْثَرَ ٱلنَّاسِ لَا يَعْلَمُونَ (40:57) : « La création des cieux et de la terre est certes plus grande que la création des hommes, mais la plupart des gens ne savent pas. »",
        },
        {
          b: "p",
          t: "La position de l'islam n'est donc ni l'anthropocentrisme strict (le monde n'est pas fait pour l'homme seul : il manifeste l'œuvre divine) ni le désanthropocentrisme qui nierait tout statut particulier de l'homme. C'est une charge : le vicariat est une responsabilité, non une domination.",
        },
        { b: "h", t: "Naissance, croissance, génération" },
        {
          b: "cartes",
          items: [
            { titre: "Épigenèse et épigénétique", t: "L'**épigenèse** (Harvey, 1651 ; Wolff, 1759) est la théorie de l'embryogenèse comme formation progressive des organes, opposée à la **préformation** (le germe contiendrait l'organisme en miniature). L'**épigénétique** (Waddington, 1942) étudie les mécanismes qui règlent l'expression des gènes sans changer la séquence d'ADN. Ce sont deux sens différents." },
            { titre: "Le sens du lexique", t: "L'épigenèse est l'image d'un individu qui naît de l'esprit préexistant à l'état de germe, la « matrice » du monde étant comparée au liquide amniotique, et quatre vecteurs (naissance, croissance, sclérose, mort) rythmant son parcours. L'auteur y ajoute que le développement embryonnaire récapitule la lignée : c'est la thèse de Haeckel (1866, l'ontogenèse récapitule la phylogenèse), abandonnée dans sa forme forte depuis les objections de von Baer." },
            { titre: "Métempsychose", t: "La migration des âmes d'un corps à un autre, doctrine pythagoricienne, d'Empédocle et de Platon (*Phédon*). L'islam la rejette sous le nom de **tanāsukh** ; voir « Âme, corps et dualisme »." },
            { titre: "Holomorphisme, épigénie", t: "L'**holomorphisme** du lexique est la morphologie achevée et invariative, qui succède aux formes transitoires quand toutes les potentialités de perfectionnement sont épuisées ; l'**épigénie** désigne la formation successive. En mathématiques, une fonction **holomorphe** est une fonction d'une variable complexe dérivable en tout point d'un ouvert : le mot est ici un néologisme sans rapport." },
            { titre: "Métaphyte", t: "Ce qui transcende le fait de croître et de progresser. Il faut comparer avec l'étymologie de *physis* (de *phuein*, « croître » ; voir « La philosophie de la nature : questions, histoire, courants »). En botanique, *Metaphyta* a désigné les plantes pluricellulaires : un autre emploi du même élément grec." },
            { titre: "Scissiparité (fissiparité)", t: "En biologie, reproduction asexuée par division de l'organisme (bactéries, protozoaires). Le lexique l'étend : chaque individuation propage son essence par génération, en restituant la substance de son moyen de transformation, et la potentialité d'individuation vient d'une **séparation primordiale** entre l'Un (existence absolue) et l'Infinité (contenu sans attribution)." },
          ],
        },
        {
          b: "piege",
          titre: "La scissiparité de l'Un et le tawḥīd",
          t: "Si l'individuation est une « scission » de l'Un, on risque de faire de Dieu un être divisible et de lui prêter des parties : c'est ce que le tanzīh récuse. Le Coran écarte toute génération en Dieu :",
        },
        {
          b: "p",
          t: "« Il n'a pas engendré, et n'a pas été engendré. » (Coran 112:3 ; texte arabe dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »)",
        },
        {
          b: "p",
          t: "Le lexique, qui parle de l'Un « existence absolue » distincte du monde, ne peut recevoir ce mot « scission » que comme une image ; pris à la lettre, il contredirait l'unicité divine.",
        },
        { b: "h", t: "La matière vivante et ce qui ne passe pas" },
        {
          b: "cartes",
          items: [
            { titre: "Hylozoïsme", t: "Doctrine selon laquelle toute matière est vivante (Thalès, les stoïciens ; le mot est de Ralph Cudworth, 1678). Le lexique appelle **hylozoïque** ce qui est contrôlé par la vie, qui se surajoute aux énergies physiques, et propose un univers organiquement relié à l'Être suprême par le continuum spirituel. Cette vision est proche du panpsychisme ou du panenthéisme (voir la section « Immanence et transcendance » de « Nécessaire, possible, cause et Dieu comme Être nécessaire »), et appelle une réserve du point de vue du tawḥīd si elle suppose que Dieu est le « corps » du monde." },
            { titre: "Hylotropie", t: "Organisation fonctionnelle des substrats fondée sur le principe de substantialisation. Néologisme, formé sans doute de *hylê* (matière) et de *tropê* (orientation)." },
            { titre: "Immarcescible", t: "Du latin *immarcescibilis* : qui ne peut se flétrir ; ce qui n'est pas soumis au cycle des générations et des corruptions. Pour Aristote (*De la génération et de la corruption*), le monde sublunaire génère et se corrompt, le monde supralunaire est incorruptible ; les falāsifa arabes disent *kawn* et *fasād*. Le kalām refuse l'incorruptible : voir « Création du monde : ḥudūth et qidam »." },
            { titre: "Symphyse, symphysaire", t: "Du grec *sumphusis*, « croissance ensemble » : cohésion de l'unité (le lexique) ; en anatomie, articulation fixe comme la symphyse pubienne." },
          ],
        },
        {
          b: "p",
          t: "Pour le kalām, seul Dieu est immarcescible. Le Coran en dit :",
        },
        {
          b: "p",
          t: "وَلَا تَدْعُ مَعَ ٱللَّهِ إِلَٰهًا ءَاخَرَ لَآ إِلَٰهَ إِلَّا هُوَ كُلُّ شَىْءٍ هَالِكٌ إِلَّا وَجْهَهُۥ لَهُ ٱلْحُكْمُ وَإِلَيْهِ تُرْجَعُونَ (28:88) : « N'invoque pas avec Dieu un autre dieu : il n'y a de dieu que Lui. Toute chose périt, hormis Sa Face. À Lui le jugement, et c'est à Lui que vous serez ramenés. »",
        },
        { b: "h", t: "Tropisme, trophotropisme, orientation" },
        {
          b: "p",
          t: "En biologie, un **tropisme** est l'orientation d'un organisme sous l'effet d'un stimulus : phototropisme (vers la lumière), géotropisme (vers le sol). Le lexique nomme **tropicité** l'aspect des activités de dépense selon les directions prises, et **trophotropisme** l'orientation de la volonté et des sentiments autour de ce qui est le plus attractif (satellisation du moindre sur le plus important), principe d'une évolution « vectorialisée » à la base de la hiérarchisation progressive. En physiologie, l'adjectif *trophotrope* a déjà un sens (l'état de repos et de restauration du système nerveux autonome, selon W. R. Hess) : ce n'est pas celui-là.",
        },
        { b: "h", t: "L'interpénétration : antitypie et intussusception" },
        {
          b: "def",
          titre: "antitypie, intussusception",
          t: [
            "L'**antitypie** (grec *antitupia*, « résistance ») est l'impénétrabilité de la matière : deux corps ne peuvent occuper en même temps le même lieu. Les stoïciens et les épicuriens employaient déjà le mot.",
            "L'**intussusception** est, en biologie, la croissance par intégration de matière à l'intérieur d'un organisme (par opposition à l'apposition, qui ajoute en surface). Le lexique en fait l'interpénétration de deux existants non confondables dans un même existat, principe complémentaire de l'antitypie, et l'utilise comme critère de l'intégration (voir « Inconscient, soi, affects et identité personnelle »).",
          ],
        },
        {
          b: "p",
          t: "Le débat sur l'interpénétration est ancien. Rāzī défend, dans la tradition arabe, que deux étendues ne peuvent coïncider (*tadākhul* des corps), sous peine d'absurdités : voir « Le lieu selon Rāzī : les théories et leur défense » et « Le lieu selon Rāzī : l'attaque de la théorie de la surface ». La physique donne un cas intermédiaire : les fermions (électrons, protons, neutrons) obéissent au principe d'exclusion de Pauli (1925) et ne peuvent occuper le même état, alors que les bosons (photons) peuvent. L'antitypie vaut donc pour la matière ordinaire, non pour tout ce que la physique connaît.",
        },
        { b: "h", t: "Énantiomorphe, unaire, ultimaton" },
        {
          b: "cartes",
          items: [
            { titre: "Énantiomorphe", t: "Se dit de deux objets images l'un de l'autre dans un miroir, non superposables : la main gauche et la main droite, un gant et son pendant. Elles ont les mêmes longueurs et les mêmes angles, et ne sont pas congruentes par déplacement. L'argument de Kant sur ces objets est discuté dans « Du cosmos médiéval à Newton et Leibniz ». En chimie, les molécules chirales sont énantiomorphes : la carvone, selon sa forme, sent la menthe verte ou le carvi." },
            { titre: "Unaire", t: "Du latin *unus* : de la nature de l'un. En logique, un symbole ou un prédicat unaire est à une place (*Fx*)." },
            { titre: "Ultrasistence", t: "Statut d'existence inconditionné et premier, source de tous les autres statuts (néologisme du lexique ; voir « Extemporanéité et durées »)." },
            { titre: "Ultimaton", t: "Mot du *Livre d'Urantia* pour la plus petite particule physique réelle ; il n'a aucun statut scientifique. La physique connaît quarks et leptons, particules élémentaires du modèle standard." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Anthropocentrisme : l'homme au centre ; le Coran honore l'homme et refuse d'en faire la mesure du monde (40:57).",
            "Épigenèse (Harvey, Wolff) n'est pas épigénétique (Waddington) ; la récapitulation de Haeckel est abandonnée.",
            "La scissiparité de l'Un ne peut se prendre qu'en image devant le tawḥīd (112:3) ; l'immarcescible n'est que Dieu pour le kalām (28:88).",
            "Antitypie : impénétrabilité de la matière ordinaire ; intussusception : croissance par intégration interne ; les bosons peuvent partager un état.",
            "Énantiomorphes : images miroir non superposables, aux mêmes mesures.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["extemporaneite", "vocabulaire"], type: "qcm", question: "Quel est le sens usuel de l'adjectif « extemporané » ?",
      options: [
        o("Improvisé, fait sur le moment sans préparation", "Du latin *ex tempore* (« sur le moment ») : un discours extemporané est un discours improvisé. Le lexique en garde l'idée d'absence de délai.", true),
        o("Éternel, hors du temps", "Ce serait « intemporel » ou « éternel ». Le mot vient de *tempus* (le temps), mais dit l'absence de préparation, non l'absence de temps."),
        o("Qui dure très longtemps", "C'est le contraire : l'extemporané est fait à l'instant, sans délai."),
        o("Qui arrive au mauvais moment", "Ce serait « intempestif » (*intempestivus*)."),
      ] },
    { id: "e02", niveau: 1, notions: ["dense-complet"], type: "vraifaux", affirmation: "L'ensemble ℚ des nombres rationnels est dense et complet.", juste: false,
      pourquoi: "ℚ est dense (entre deux rationnels distincts il y en a un troisième) mais non complet : l'ensemble des rationnels de carré inférieur à 2 est majoré sans avoir de borne supérieure rationnelle, puisque √2 est irrationnel. Seul ℝ est complet." },
    { id: "e03", niveau: 1, notions: ["dense-complet"], type: "qcm", question: "Qui définit en 1872 les nombres réels par des coupures dans l'ensemble des rationnels ?",
      options: [
        o("Richard Dedekind (*Stetigkeit und irrationale Zahlen*)", "Une coupure partage ℚ en deux classes ; elle définit un réel. Le texte de 1872 fonde le continu sur le discret.", true),
        o("Aristote", "Il définit le continu par le fait que les limites des parties ne font qu'un (*Physique*, V, 3) : sans coupures."),
        o("Zénon d'Élée", "Il pose des difficultés sur le mouvement et la division ; il ne construit pas les réels."),
        o("Leibniz", "Il énonce la loi de continuité et parle de fictions infinitésimales ; il ne construit pas les réels."),
      ] },
    { id: "e04", niveau: 1, notions: ["atome"], type: "qcm", question: "Qu'est-ce qu'une monade selon Leibniz (*Monadologie*, 1714, § 1) ?",
      options: [
        o("Une substance simple, sans parties", "Elle est sans étendue ni figure : ce n'est pas un grain de matière.", true),
        o("Un atome matériel indivisible, étendu et dur", "C'est l'atome de Démocrite ou d'Épicure ; Leibniz le refuse, puisque tout corps étendu est divisible."),
        o("Un point géométrique", "Les points sont des abstractions ; la monade est une substance réelle, qui perçoit."),
        o("Le tout de l'Univers", "L'Univers est composé de monades ; il n'est pas lui-même une monade."),
      ] },
    { id: "e05", niveau: 1, notions: ["composition"], type: "vraifaux", affirmation: "Pour Aristote, une ligne est un assemblage de points mis bout à bout.", juste: false,
      pourquoi: "Aristote nie qu'un continu soit composé d'indivisibles (*Physique*, VI, 1). Les points sont des limites, qui n'existent dans la ligne qu'en puissance : des points sans parties ne peuvent se toucher sans se confondre, ni composer une longueur." },
    { id: "e06", niveau: 1, notions: ["termes", "vocabulaire"], type: "qcm", question: "Que désigne le mot « scissiparité » en biologie ?",
      options: [
        o("Un mode de reproduction asexuée par division de l'organisme en deux", "C'est le cas des bactéries et de nombreux protozoaires. Le lexique étend le mot au-delà de cet emploi.", true),
        o("La formation du germe par la rencontre de deux gamètes", "C'est la fécondation (reproduction sexuée)."),
        o("L'union de deux organismes en un seul", "C'est plutôt la symbiose ou la fusion."),
        o("La croissance d'un organe par l'ajout de matière extérieure", "C'est l'apposition, par opposition à l'intussusception."),
      ] },
    { id: "e07", niveau: 1, notions: ["teilhard"], type: "vraifaux", affirmation: "Selon la loi de complexité-conscience de Teilhard, plus un être est complexe (et centré), plus il est conscient.", juste: true,
      pourquoi: "C'est l'énoncé de la loi, qui porte sur une complexité *centrée* (un tas de sable n'est pas centré). Elle exprime une thèse de Teilhard, non un résultat reconnu de la science." },
    { id: "e08", niveau: 1, notions: ["arguments-lexique"], type: "qcm", question: "Laquelle de ces séries infinies est essentiellement ordonnée ?",
      options: [
        o("Une suite de mains, chacune tenant la suivante pour que le tout reste en l'air", "Chaque main dépend de la précédente ici et maintenant : si la série n'a pas de premier terme, rien ne porte la chaîne.", true),
        o("La suite des ancêtres d'un homme", "L'ordre est temporel : chaque ancêtre a existé sans que le suivant le soutienne. Série accidentelle."),
        o("La suite des jours", "Même cas : l'ordre est chronologique, aucun jour ne dépend ontologiquement du suivant."),
        o("La suite des nombres pairs", "Il n'y a aucune dépendance ontologique : c'est une suite mathématique."),
      ] },
    { id: "e09", niveau: 1, notions: ["infini-sens"], type: "vraifaux", affirmation: "Dans l'emploi syncatégorématique, le mot « infini » ne désigne aucun objet : il résume un énoncé sur des quantités finies, du type « pour tout nombre, il en existe un plus grand ».", juste: true,
      pourquoi: "C'est la définition de la logique médiévale et de Leibniz. L'emploi catégorématique, lui, désigne un objet (une quantité plus grande que toutes les quantités finies), comme chez Cantor." },
    // ── niveau 2
    { id: "e10", niveau: 2, notions: ["composition", "sens-continu"], type: "qcm", question: "Quand, selon Aristote (*Physique*, V, 3), deux choses sont-elles continues ?",
      options: [
        o("Quand les limites par lesquelles elles se touchent ne font plus qu'une", "Il distingue ainsi le continu du contigu (limites qui se touchent) et du successif (rien du même genre entre elles).", true),
        o("Quand elles sont à la suite, sans rien du même genre entre elles", "C'est la définition du successif, plus faible."),
        o("Quand leurs limites se touchent sans se confondre", "C'est le contigu : deux limites distinctes en contact."),
        o("Quand elles sont composées d'un même nombre de points", "Aristote refuse de composer un continu avec des points."),
      ] },
    { id: "e11", niveau: 2, notions: ["sens-continu"], type: "qcm", question: "Que dit le principe de continuité de Leibniz ?",
      options: [
        o("La nature ne fait pas de sauts : on passe toujours du petit au grand par des degrés intermédiaires", "Le repos est le cas limite du mouvement, comme l'égalité de l'inégalité ; le principe sert aussi de maxime contre les lois du choc de Descartes.", true),
        o("Le monde est fait de points sans dimension, alignés en séries continues", "C'est une position ensembliste moderne ; Leibniz parle de monades et d'un continu idéal."),
        o("Le repos est un mouvement faible, et les petites perceptions sont des consciences faibles", "C'est la confusion du cas limite et du cas faible ; le repos est la limite du mouvement, non un mouvement affaibli."),
        o("Deux cas voisins peuvent avoir des conséquences très différentes", "C'est précisément ce que nie le principe : quand les cas se rapprochent, les conséquences se rapprochent."),
      ] },
    { id: "e12", niveau: 2, notions: ["infini-sens", "divisibilite"], type: "nombre", question: "Achille court à 10 m/s, la tortue à 5 m/s, et elle a 50 m d'avance. Au bout de combien de secondes Achille la rejoint-il ?", reponse: 10,
      pourquoi: "L'écart de 50 m diminue de 10 − 5 = 5 m/s : il s'annule en 50 / 5 = 10 s. La somme de Zénon donne la même valeur : 5 + 2,5 + 1,25 + … = 5 / (1 − 1/2) = 10 s." },
    { id: "e13", niveau: 2, notions: ["arithmetique-infini"], type: "qcm", question: "Que vaut ℵ₀ + 5, où ℵ₀ est le cardinal de l'ensemble des entiers naturels ?",
      options: [
        o("ℵ₀", "Ajouter un nombre fini d'éléments à un ensemble dénombrable ne change pas son cardinal : ℵ₀ + 5 = ℵ₀ (de même, ℵ₀ − 5 = ℵ₀).", true),
        o("ℵ₀ + 5, un cardinal plus grand que ℵ₀", "L'addition cardinale ne se comporte pas comme celle des entiers : on ne dépasse pas ℵ₀ en lui ajoutant du fini."),
        o("5", "Le fini ne peut absorber un infini : c'est l'inverse qui se produit."),
        o("ℵ₁", "ℵ₁ est le cardinal suivant ; on ne l'atteint pas par une addition finie à ℵ₀."),
      ] },
    { id: "e14", niveau: 2, notions: ["termes"], type: "qcm", question: "Que désigne l'épigenèse au sens classique (Harvey, Wolff) ?",
      options: [
        o("La théorie selon laquelle l'embryon se forme progressivement, par néoformation, et non à partir d'un organisme miniature préformé", "Elle s'oppose à la préformation. Il faut la distinguer de l'épigénétique (Waddington, 1942).", true),
        o("L'étude des mécanismes qui règlent l'expression des gènes sans changer l'ADN", "C'est l'épigénétique, notion du XXe siècle."),
        o("La thèse que l'ontogenèse récapitule la phylogenèse", "C'est la loi biogénétique de Haeckel (1866), abandonnée dans sa forme forte."),
        o("La reproduction d'un organisme par division", "C'est la scissiparité."),
      ] },
    { id: "e15", niveau: 2, notions: ["termes"], type: "vraifaux", affirmation: "L'hylozoïsme est la doctrine selon laquelle toute matière est vivante.", juste: true,
      pourquoi: "Thalès et les stoïciens y sont rattachés ; le mot est de Ralph Cudworth (1678). Le lexique parle plutôt de substances « hylozoïques », contrôlées par la vie qui se surajoute aux énergies physiques." },
    { id: "e16", niveau: 2, notions: ["termes"], type: "qcm", question: "Comment appelle-t-on, en théologie musulmane, l'assimilation de Dieu aux créatures (anthropomorphisme) ?",
      options: [
        o("Le tashbīh", "C'est l'assimilation, que le tanzīh (transcendance) écarte.", true),
        o("Le tanzīh", "C'est la thèse opposée : Dieu est exempt de toute ressemblance."),
        o("Le taʿṭīl", "Il désigne le dépouillement de Dieu de ses attributs : un excès inverse."),
        o("Le tawḥīd", "C'est l'affirmation de l'unicité de Dieu."),
      ] },
    { id: "e17", niveau: 2, notions: ["extemporaneite"], type: "qcm", question: "Comment Boèce (*Consolation de la philosophie*, V, 6) définit-il l'éternité ?",
      options: [
        o("La possession tout entière, simultanée et parfaite d'une vie sans fin", "L'éternité est hors de la succession ; elle diffère d'un temps sans fin, comme d'un délai nul.", true),
        o("Un temps qui n'a ni commencement ni fin", "C'est la sempiternité (un temps infini), non l'éternité au sens de Boèce."),
        o("Un instant unique répété sans fin", "L'éternité de Boèce n'est pas une répétition d'instants."),
        o("Une durée plus longue que toute durée connue", "Ce n'est pas une durée plus longue : c'est un autre mode d'existence, sans succession."),
      ] },
    { id: "e18", niveau: 2, notions: ["atome", "divisibilite"], type: "qcm", question: "Quelle solution le muʿtazilite al-Naẓẓām propose-t-il pour qu'un mobile n'ait pas à traverser une infinité de points ?",
      options: [
        o("La ṭafra (saut) : le mobile peut passer d'un lieu à un autre sans parcourir tous les intermédiaires", "Il refuse l'atome et admet la divisibilité sans terme ; le saut évite la traversée de tous les points.", true),
        o("L'atome insécable, qui rend la division finie", "C'est la solution des ashʿarites : Naẓẓām refuse l'atome."),
        o("Le temps composé d'instants indivisibles", "C'est une thèse des ashʿarites rapportée par Maïmonide."),
        o("Le vide entre les atomes", "Le vide est une prémisse de l'atomisme, que Naẓẓām ne retient pas."),
      ] },
    { id: "e19", niveau: 2, notions: ["termes", "conservation"], type: "nombre", question: "Quel est, en joules, le travail d'une force constante de 10 N qui déplace un corps de 5 m dans le sens de la force ?", reponse: 50,
      pourquoi: "W = F × d = 10 × 5 = 50 J. Ne confonds pas la force (en newtons), le travail et l'énergie (en joules), et la puissance (en watts)." },
    // ── niveau 3
    { id: "e20", niveau: 3, notions: ["arithmetique-infini"], type: "vraifaux", affirmation: "Dans un groupe additif, il peut exister un élément ∞ tel que x + ∞ = ∞ pour tout x.", juste: false,
      pourquoi: "Si x + ∞ = ∞ = 0 + ∞, on peut simplifier à droite en ajoutant −∞ : x = 0 pour tout x. Le groupe est alors réduit à son neutre. ∞ est absorbant dans les cardinaux ou la droite étendue, qui n'ont pas de soustraction totale." },
    { id: "e21", niveau: 3, notions: ["arguments-lexique", "infini-positions"], type: "validite", premisses: ["p → ¬q", "q"], conclusion: "¬p",
      consigne: "p : le monisme matérialiste est vrai ; q : il existe un infini. Si le monisme matérialiste est vrai, aucun infini n'existe ; or un infini existe ; donc le monisme matérialiste est faux. L'argument est-il valide ?",
      explication: "Valide : c'est un modus tollens. Reste à savoir si les prémisses sont vraies : la première suppose que le monde matériel est fini, la seconde confond un infini pensé et un infini existant." },
    { id: "e22", niveau: 3, notions: ["arguments-lexique"], type: "validite", premisses: ["p → ¬q", "¬p"], conclusion: "q",
      consigne: "Même sens des lettres. Si le monisme matérialiste est vrai, aucun infini n'existe ; or il est faux ; donc un infini existe. Valide ?",
      explication: "Invalide : c'est la négation de l'antécédent. Que le monisme matérialiste soit faux n'établit pas qu'un infini existe ; il peut y avoir d'autres raisons pour lesquelles aucun infini n'existe." },
    { id: "e23", niveau: 3, notions: ["arguments-lexique"], type: "formaliser", phrase: "Le monisme matérialiste n'est vrai que s'il n'existe aucun infini actuel.",
      dictionnaire: { p: "le monisme matérialiste est vrai", q: "il existe un infini actuel" }, attendue: "p → ¬q",
      explication: "« A seulement si B » se traduit A → B. Ici l'antécédent est p, et le conséquent est la négation de q." },
    { id: "e24", niveau: 3, notions: ["dense-complet"], type: "qcm", question: "Pourquoi la fonction x² − 2 montre-t-elle que ℚ n'est pas complet ?",
      options: [
        o("Elle est négative en 0, positive en 2, mais ne s'annule en aucun rationnel, alors que le théorème des valeurs intermédiaires l'exigerait dans un ensemble complet", "Le zéro serait √2, qui n'est pas rationnel : il y a un trou dans ℚ.", true),
        o("Parce qu'elle n'est pas continue", "C'est une fonction polynôme, continue sur ℝ : l'obstacle vient de ℚ, non de la fonction."),
        o("Parce qu'il n'y a aucun rationnel entre 0 et 2", "Il y en a une infinité : ℚ est dense."),
        o("Parce que ℚ est fini", "ℚ est infini (dénombrable) ; la complétude n'a rien à voir avec la finitude."),
      ] },
    { id: "e25", niveau: 3, notions: ["divisibilite", "infini-positions"], type: "qcm", question: "Contre la divisibilité sans fin, on dit : si tout corps avait une infinité de parties, un grain de moutarde en aurait autant que la montagne, donc serait aussi grand. Quelle est la faille ?",
      options: [
        o("Elle suppose que le nombre de parties détermine la grandeur, ce qui est faux pour l'infini : un centimètre et la droite entière ont autant de points", "Pour les ensembles infinis, même nombre ne veut pas dire même grandeur ; Galilée l'avait remarqué pour les carrés, Cantor pour les points de la droite. La longueur se mesure, elle ne se compte pas.", true),
        o("Un grain de moutarde n'a pas de parties", "Il en a, même pour l'atomiste : l'atome est la plus petite, mais le grain en compte beaucoup."),
        o("L'argument est correct parce que l'infini est un très grand nombre", "L'infini n'est pas un très grand nombre : ℵ₀ + n = ℵ₀."),
        o("Elle prouve en fait la divisibilité sans fin", "Elle prétend l'écarter ; elle ne prouve aucune des deux thèses."),
      ] },
    { id: "e26", niveau: 3, notions: ["infini-positions"], type: "qcm", question: "Quelle est la position de Hilbert (« Sur l'infini », 1925) sur l'infini actuel ?",
      options: [
        o("Il est un élément idéal, légitime tant que la théorie qui l'emploie est cohérente", "Comme les points à l'infini de la géométrie projective : on ne l'identifie pas dans la réalité, on le garantit par la cohérence.", true),
        o("Il est une illusion qu'il faut bannir des mathématiques", "C'est plutôt la position de Gauss et de Brouwer."),
        o("Il existe dans le monde physique tel que le décrit Cantor", "Hilbert pense l'inverse : il n'est ni dans la physique ni dans la pensée finitaire."),
        o("Il est démontrable par la méthode finitaire", "Le programme de Hilbert voulait garantir la cohérence par des moyens finitaires ; le second théorème de Gödel (1931) le limite."),
      ] },
    { id: "e27", niveau: 3, notions: ["arithmetique-infini"], type: "vraifaux", affirmation: "Pour les ordinaux transfinis, 1 + ω = ω + 1.", juste: false,
      pourquoi: "1 + ω = ω (ajouter un élément avant une suite infinie ne change pas son type d'ordre), alors que ω + 1 est strictement plus grand que ω. L'addition ordinale n'est pas commutative." },
    { id: "e28", niveau: 3, notions: ["strates", "atome"], type: "qcm", question: "Que désignent l'omicron et l'omégon dans le lexique ?",
      options: [
        o("L'ultime degré de division réalisée, et la strate de systémation la plus haute effectivement réalisée", "Ce sont les deux limites de la stratification : l'omicron est la division la plus fine atteinte, l'omégon le niveau d'intégration le plus élevé atteint.", true),
        o("Deux espèces d'atomes, l'une très petite et l'autre très grande", "Ce ne sont pas des atomes mais des bornes d'une échelle de niveaux."),
        o("Le début et la fin du temps", "Les mots sont des lettres grecques (petit o, grand o), appliquées ici à l'échelle des strates, non au temps."),
        o("Deux nombres cardinaux infinis", "Les cardinaux de Cantor s'écrivent par la lettre aleph."),
      ] },
    { id: "e29", niveau: 3, notions: ["extemporaneite"], type: "vraifaux", affirmation: "L'entropie d'un système isolé à nombre fini d'états possibles a une valeur maximale finie.", juste: true,
      pourquoi: "Elle vaut au plus k ln W, où W est le nombre d'états accessibles. L'expression « entropie théoriquement infinie » du lexique n'a donc pas de sens pour un tel système." },
    { id: "e30", niveau: 3, notions: ["conservation"], type: "qcm", question: "Pourquoi le principe de complétude du lexique (« rien n'émerge de rien », la somme du réalisé et du potentialisé est constante) n'interdit-il pas la création *ex nihilo* ?",
      options: [
        o("Parce qu'il ne porte que sur la transformation, la génération (l'apparition d'existence) relevant de l'Absolu", "L'auteur distingue génération et transformation : le principe s'applique à la seconde, non à l'origine.", true),
        o("Parce que Dieu crée toujours à partir d'une matière préexistante", "C'est la position du *Timée* ; le lexique ne la prend pas pour justifier le principe."),
        o("Parce que la somme du réalisé et du potentialisé peut augmenter", "Le principe dit le contraire : elle est invariable."),
        o("Parce que c'est une loi physique démontrée", "C'est un principe métaphysique, analogue à la conservation de l'énergie, sans être cette loi."),
      ] },
    { id: "e31", niveau: 3, notions: ["monismes"], type: "qcm", question: "Quelle thèse de la théologie islamique ressemble au « monisme mystique » (tout vient de la seule volonté divine, pas de hasard) ?",
      options: [
        o("L'unicité des actes (tawḥīd al-afʿāl) et l'occasionnalisme ashʿarite", "Toute efficacité est de Dieu, les causes secondes ne sont que des occasions.", true),
        o("L'hylémorphisme des falāsifa", "C'est une théorie de la composition des corps (matière et forme), pas de la causalité."),
        o("La divisibilité sans fin de Naẓẓām", "Elle concerne les grandeurs, non la causalité."),
        o("L'éternité du monde (qidam)", "C'est une thèse sur le commencement du monde, non sur l'efficacité des causes."),
      ] },
    { id: "e32", niveau: 3, notions: ["strates", "arguments-lexique"], type: "validite", premisses: ["p", "p → q", "q → r"], conclusion: "r",
      consigne: "p : la strate humaine a des potentialités que le substrat n'explique pas ; q : elle n'est pas la dernière ; r : il existe des superstrats. L'argument de la « systémique récursive », réduit à ces trois prémisses, est-il valide ?",
      explication: "Valide : deux modus ponens successifs. Mais valide ne veut pas dire solide : rien n'établit p → q, et ce n'est pas une récurrence mathématique (ni cas de base ni hérédité)." },
    // ── niveau 4
    { id: "e33", niveau: 4, notions: ["divisibilite"], type: "qcm", question: "Que conclut Kant de la deuxième antinomie de la raison pure (la division de la matière) ?",
      options: [
        o("Les deux thèses (parties simples, divisibilité sans parties simples) sont fausses si l'on prend les phénomènes pour des choses en soi : la division est indéfinie, non donnée", "Dans les antinomies dites mathématiques, thèse et antithèse reposent sur une présupposition fausse (que le monde est une totalité donnée en soi).", true),
        o("La thèse est démontrée et l'antithèse réfutée", "Kant démontre les deux par l'absurde, chacune supposant le contraire."),
        o("L'antithèse est vraie : il n'y a aucun simple, nulle part", "Il laisse ouverte la question du simple en soi."),
        o("Les deux sont vraies, chacune dans son domaine", "C'est la solution des antinomies dites dynamiques (troisième et quatrième), non de la deuxième."),
      ] },
    { id: "e34", niveau: 4, notions: ["strates", "arguments-lexique"], type: "qcm", question: "Pourquoi la « démonstration par récurrence » de la stratification n'est-elle pas rigoureuse ?",
      options: [
        o("Elle n'établit ni un cas de base ni le passage d'une strate à la suivante : c'est une inférence unique, non une récurrence", "Une récurrence conclut ∀n P(n) à partir de P(0) et de P(n) → P(n + 1). Ici, aucun de ces deux ingrédients.", true),
        o("Parce que la récurrence ne s'applique qu'aux nombres", "L'induction structurelle s'applique à toute structure bien fondée (formules, preuves)."),
        o("Parce que les strates sont en nombre infini", "Le lexique n'affirme pas cela ; le défaut est dans le raisonnement."),
        o("Parce que la conclusion est une prémisse déguisée", "Le défaut principal est ailleurs : l'absence de base et d'hérédité."),
      ] },
    { id: "e35", niveau: 4, notions: ["composition"], type: "qcm", question: "Quelle objection vise la prémisse centrale de la thèse du lexique « tout discontinu individué suppose un continu complémentaire » ?",
      options: [
        o("Un ensemble discret comme ℕ se définit sans référence à aucun continu, et l'atomisme pose des atomes dans un vide qui ne les « porte » pas", "La prémisse selon laquelle des individus discrets requièrent un fond continu n'est pas établie ; on peut en proposer d'autres modèles.", true),
        o("Les réels ne sont pas dénombrables, donc il n'y a pas de continu", "Le fait que ℝ soit non dénombrable est un théorème de Cantor, qui ne dit rien contre l'existence d'un continu."),
        o("Aristote soutient que le continu n'existe pas", "Aristote tient au contraire le continu pour premier."),
        o("La thèse contredit le théorème de Cantor-Bernstein", "Ce théorème (entre deux injections, une bijection) est sans rapport."),
      ] },
    { id: "e36", niveau: 4, notions: ["teilhard", "atome"], type: "qcm", question: "Qu'oppose le lexique en parlant de « centrologie contre monadologie » ?",
      options: [
        o("Des centres qui se forment par complexification et s'unissent (Teilhard), contre des monades fermées et créées d'un coup (Leibniz)", "La monade est « sans fenêtres » (*Monadologie*, § 7) ; le centre teilhardien s'ouvre aux autres par l'énergie tangentielle.", true),
        o("Des atomes insécables contre des points sans dimension", "Ce n'est ni la position de Teilhard ni celle de Leibniz."),
        o("Le déterminisme contre le hasard", "L'opposition ne concerne pas la causalité."),
        o("Deux théories du temps", "Il s'agit de deux manières de penser l'unité des êtres, non du temps."),
      ] },
    // ── niveau 5
    { id: "e37", niveau: 5, notions: ["arguments-lexique", "infini-positions"], type: "qcm", question: "Le lexique avance que le complémentaire de « tout le fini » contient le transfini. Quelle est la difficulté principale ?",
      options: [
        o("Un complémentaire n'a de sens que dans un univers fixé ; sans lui, la collection de tout le fini est une classe propre, et le « transfini » de Cantor désigne autre chose", "Pour tout x, {x} est fini : les ensembles finis forment une classe propre (voir « Les paradoxes des ensembles »). Le transfini est un infini dépassable.", true),
        o("Le fini n'a pas de complémentaire dans ℕ", "Le complémentaire des entiers finis dans ℕ est vide : c'est un cas où l'univers est fixé, et la notion est bien définie."),
        o("Le transfini est un nombre fini très grand", "Au contraire, le transfini est infini, pas un fini très grand."),
        o("Cantor interdit toute notion de complémentaire", "Aucune telle interdiction : le complémentaire par rapport à un ensemble donné est une notion usuelle."),
      ] },
    { id: "e38", niveau: 5, notions: ["cocreation", "monismes"], type: "qcm", question: "Pourquoi le mot « cocréation » est-il délicat du point de vue de la théologie islamique ?",
      options: [
        o("Parce que *khalq*, créer au sens plein, est réservé à Dieu seul : on ne peut parler que de causes secondes, d'occasions ou de kasb", "Le Coran dit que Dieu est le Créateur de toute chose (39:62). Les falāsifa admettent des causes secondes, les ashʿarites seulement l'acquisition (kasb).", true),
        o("Parce que le Coran nie qu'il y ait des causes naturelles", "Il y a des causes naturelles dans les discussions des falāsifa ; même les ashʿarites parlent de « coutume divine », non d'absence de lois."),
        o("Parce qu'elle suppose un monde incréé", "Elle suppose au contraire une création divine initiale (niveau subabsolu)."),
        o("Parce que Platon l'a réfutée", "Platon est l'inspirateur de cette image."),
      ] },
    { id: "e39", niveau: 5, notions: ["cocreation"], type: "qcm", question: "Que dit le *Timée* du rapport entre le monde et son modèle éternel, et en quoi la « métamorphie » du lexique s'en écarte-t-elle ?",
      options: [
        o("Le monde est déjà une image aussi bonne que possible de son modèle ; il ne tend pas vers lui au fil du temps, alors que la métamorphie fait converger l'ectype vers l'archétype", "L'idée d'une convergence progressive est plus tardive (néoplatonisme, Teilhard).", true),
        o("Le monde est identique à son modèle dès sa fabrication", "Le monde sensible est une image (*eikôn*), non l'original : il lui reste inférieur."),
        o("Le monde converge peu à peu vers son modèle, comme dans la métamorphie", "C'est précisément ce que Platon ne dit pas dans le *Timée*."),
        o("Le *Timée* nie l'existence d'un modèle", "Le démiurge regarde un modèle éternel (28a-29a)."),
      ] },
    { id: "e40", niveau: 5, notions: ["extemporaneite"], type: "qcm", question: "Qu'est-ce qui oppose la parousie du lexique à l'Heure telle que la décrit le Coran ?",
      options: [
        o("La parousie du lexique couronne un processus qui épuise ses potentialités ; l'Heure vient soudainement, sa date appartient à Dieu seul, et elle ne couronne pas un progrès immanent", "Le Coran dit qu'elle ne viendra que subitement (7:187) ; il n'y voit pas l'aboutissement d'un développement du monde.", true),
        o("Les deux sont identiques", "Le point commun est une fin des temps ; mais le lexique la rattache à un accomplissement progressif, ce que le Coran ne dit pas."),
        o("L'Heure est un temps zéro entre le voulu et le réalisé", "C'est la notion de délai nul du lexique (extemporanéité), qui ne décrit pas l'Heure."),
        o("La parousie n'a aucun sens en dehors de la théologie chrétienne", "Le mot grec *parousia* (« présence, arrivée ») a un sens philosophique, chez Platon (*Phédon*, 100d)."),
      ] },
  ],
};
