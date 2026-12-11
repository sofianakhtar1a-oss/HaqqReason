import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const espaceProblematiqueAntiquite: Chapitre = {
  id: "espace-problematique-antiquite",
  titre: "L'espace : une problématique, de la Grèce à Lucrèce",
  resume:
    "Début du cours d'épistémologie de l'espace : sens du mot, définitions, échelles, espace mythique et politique des Grecs, lieu, infini et vide chez Aristote, atomisme, clinamen et espace infini chez Lucrèce.",
  notions: [
    { id: "sens", nom: "Les sens d'« espace » ; la substance étendue (Descartes, Deleuze, Lacan)" },
    { id: "definition", nom: "Définition de travail, Bourdieu, spatialisme, l'espace comme problématique" },
    { id: "echelles", nom: "Échelles contextuelle et référentielle ; fait, apparence, science" },
    { id: "paradigmes", nom: "La pierre sur la pente ; milieux stables et mobiles (Feyerabend)" },
    { id: "fils", nom: "Les trois fils : pouvoir, rationalité, mouvement ; isotrope, absolu, relationnel" },
    { id: "grecs", nom: "L'espace qualitatif des Grecs : centre, omphalos, Scythes, Terre sphérique" },
    { id: "eleates", nom: "Éléates, vide et mouvement ; la khôra de Platon" },
    { id: "mouvement", nom: "Aristote : le mouvement, ses espèces, l'ordre de la Physique" },
    { id: "infini", nom: "Aristote : infini en acte et infini en puissance" },
    { id: "lieu-vide", nom: "Aristote : lieux naturels, rejet du vide, couplage du temps et de l'espace" },
    { id: "atomisme", nom: "Atomistes, Épicure, stoïciens : vide, infini, cosmos" },
    { id: "lucrece-vide", nom: "Lucrèce : le vide, l'espace infini, l'argument du javelot" },
    { id: "clinamen", nom: "Le clinamen, le hasard et l'anti-finalisme" },
    { id: "methode", nom: "La méthode de Lucrèce : observation illustrative, exemples, causes" },
    { id: "nature-societe", nom: "Nature, société et espace : trois ordres, contenant, vitesse" },
    { id: "calcul", nom: "L'espace calculé et le déterminisme" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "sens",
      titre: "Les sens d'« espace »",
      blocs: [
        {
          b: "p",
          t: "Dis le mot « espace » et regarde à quoi tu penses. À l'espace vert au coin de la rue ? À l'espace entre deux mots d'une ligne ? À l'espace interstellaire, ou à l'espace où tu aimerais qu'on te laisse tranquille ? Le mot est le même, et la chose change chaque fois. Ce chapitre ouvre un cours consacré à cette question : qu'a-t-on voulu dire, de siècle en siècle, quand on a parlé de l'espace ? Il commence là où la question se pose pour la première fois en Europe, chez les Grecs, et s'arrête à Lucrèce, au Ier siècle avant J.-C.",
        },
        {
          b: "p",
          t: "Le français « espace » vient du latin *spatium* : une étendue, un intervalle, aussi une durée. Les Grecs n'avaient pas un mot, mais plusieurs, qui ne se recouvrent pas : *topos* (le lieu où se trouve une chose), *chôra* (la place, le pays, la région), *kenon* (le vide) et *diastèma* (l'intervalle, l'extension entre deux limites). Une grande part de l'histoire qui suit est celle de leurs rapports.",
        },
        {
          b: "h",
          t: "Quatre sens, un fil historique",
        },
        {
          b: "p",
          t: "Le cours dont ce chapitre suit le début (celui d'un géographe, H. Regnauld, en master d'épistémologie) circule entre quatre sens principaux. Ce n'est pas une classification que les philosophes auraient établie : c'est un repère de lecteur, que lui-même dit « un peu historique, un peu flou ». Il aide pourtant à ne pas confondre des usages.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'espace comme habitat", t: "Le milieu où l'on vit, qu'on occupe, qu'on aménage, qu'on se dispute : un territoire, un biotope, un « espace public ». C'est l'espace du géographe et de l'urbaniste." },
            { titre: "L'espace comme calcul", t: "Ce qui se mesure : longueurs, surfaces, distances, coordonnées, trajets. C'est l'espace de l'arpenteur, du navigateur, du physicien." },
            { titre: "L'espace comme représentation", t: "Ce que l'on se figure et ce que l'on dessine : la carte, le plan, la perspective du peintre, les mythes. Une représentation peut être exacte sans être unique." },
            { titre: "L'espace comme forme", t: "Le cadre que l'esprit apporte à ce qu'il perçoit. Pour Kant (*Critique de la raison pure*, 1781), l'espace est la forme *a priori* de l'intuition externe : nous ne percevons rien que dans l'espace, et ce cadre précède toute expérience." },
          ],
        },
        {
          b: "h",
          t: "Pourquoi le sens change : être et mesure",
        },
        {
          b: "p",
          t: "L'auteur du cours avance une thèse d'histoire des idées : les sens successifs du mot viennent de ce que les philosophes ont dû penser la physique du monde pour donner une assise matérielle à leur métaphysique. Deux discours dialoguent donc. Une **théorie de l'être** dit qui est dans l'espace et qui n'y est pas (les Idées de Platon n'y sont pas ; les corps y sont ; l'âme cartésienne, selon Descartes, n'a pas d'étendue). Une **théorie de la science** mesure l'étendue. Quand l'une avance, l'autre doit répondre, et le sens du mot bouge.",
        },
        {
          b: "rem",
          titre: "Un corollaire discutable",
          t: "Le cours ajoute que, « de Platon à Hegel », l'être est presque confondu avec le beau, de sorte que l'art, qui sert aux philosophes d'illustration de l'être, a quelque chose à dire de l'espace. C'est une thèse d'auteur, non un consensus : on la retrouve discutée dans les chapitres « L'espace dans les arts » et « Esthétique et théories de l'art ».",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "La question « qui est dans l'espace ? » est exactement celle de la **transcendance** divine : si Dieu n'est dans aucun lieu, l'espace est une créature, et la physique du lieu n'est pas neutre pour la théologie. Les chapitres « Le lieu selon Rāzī : les théories et leur défense » et « Création du monde : ḥudūth et qidam » montrent comment Rāzī en tire que Dieu est Créateur du lieu et du temps.",
        },
        {
          b: "h",
          t: "L'espace moderne naît d'un dualisme : la substance étendue",
        },
        {
          b: "p",
          t: "Au XVIIe siècle, l'espace prend un visage qu'il n'avait pas chez les Grecs : celui d'une **substance étendue** (*res extensa*), opposée à la substance pensante (*res cogitans*). Le chapitre « Âme, corps et dualisme » du domaine « Philosophie de l'esprit » expose cette distinction cartésienne et le problème de l'union de l'âme et du corps. Retiens seulement ici ce que deux auteurs du XXe siècle en tirent pour l'espace.",
        },
        {
          b: "p",
          t: "Gilles Deleuze, dans un cours oral de 1978 (transcrit sur le site WebDeleuze), dit que, dans la philosophie classique, « l'autre de la pensée, c'est avant tout l'espace ». On peut reconstruire sa thèse ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La pensée est l'attribut d'une substance pensante.",
            "Cette substance pensante est inétendue.",
            "Pourtant elle est finie, c'est-à-dire unie à un corps, qui est une substance étendue.",
            "Donc l'étendue borne et limite la pensée : l'espace est ce qui s'oppose à elle.",
            "D'où le problème de l'union de l'âme et du corps, que Deleuze dit « empoisonner » toute la philosophie classique.",
          ],
        },
        {
          b: "p",
          t: "Jacques Lacan (*Séminaire XX, Encore*, donné en 1972-1973 et publié en 1975) fait une remarque voisine, avec ironie : la fameuse substance étendue, complément de l'autre, est devenue l'espace moderne, « substance de pur espace comme on dit de pur esprit », dont on ne se débarrasse pas aisément. Pour lui, cette notion n'a rien de prometteur. Les deux textes rappellent que l'espace des modernes n'est pas un simple décor : il est né d'un partage entre ce qui pense et ce qui s'étend.",
        },
        {
          b: "piege",
          titre: "Ce n'est pas la seule lecture",
          t: "Chez Kant, l'espace n'est plus une substance étendue extérieure à la pensée : il est une **forme** que le sujet apporte. La thèse de Deleuze vaut pour le dualisme cartésien, non pour toute la philosophie classique. Quant à Descartes lui-même, l'étendue y est l'essence des corps, non un espace vide : voir le chapitre « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "rem",
          titre: "Écrire l'histoire de l'espace, c'est déjà choisir",
          t: "Raconter les conceptions de l'espace dans l'ordre chronologique, comme on le fait ici, revient à les ranger sur l'axe du temps. Le cours remarque que Kant, puis Bergson, ont au contraire subordonné l'espace au temps (voir « Espace et temps de Hegel à Deleuze »). La forme de l'exposé n'est donc pas neutre : elle prend déjà parti sur ce qui vient en premier.",
        },
        {
          b: "retenir",
          t: [
            "Quatre sens guident le cours : habitat, calcul, représentation, forme. C'est un repère de lecteur, non une classification canonique.",
            "Le sens du mot change quand la théorie de l'être et la théorie de la science se répondent.",
            "L'espace moderne naît du dualisme : substance étendue contre substance pensante (Deleuze, Lacan) ; Kant en fait une forme du sujet.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "definitions",
      titre: "Définitions et échelles",
      blocs: [
        {
          b: "p",
          t: "Le cours commence par refuser de définir l'espace : il veut le laisser ouvert à tout ce que d'autres pensées y trouveront d'imprévisible. Il finit pourtant par proposer ce qu'il appelle un « signalement », une définition de travail, partielle mais suffisante pour réfléchir. Voici ses pièces.",
        },
        {
          b: "def",
          titre: "espace (définition de travail)",
          t: [
            "L'**espace** est ce qui permet à la **distance** de jouer un rôle, comme acteur ou comme « forçage », dans les relations sociales, par l'intermédiaire de pensées et d'objets (y compris artistiques), non par « essence » ou par « nature ».",
            "Cette définition ne suppose pas de dimension physique : l'espace peut être un fondement conceptuel ou une représentation culturelle. Elle n'est pas celle du physicien (un ensemble de points ou de positions) : elle est celle d'un géographe, pour qui la distance importe parce que des gens la vivent, la traversent et la payent.",
          ],
        },
        {
          b: "def",
          titre: "naturalisation des distances sociales (Bourdieu)",
          t: [
            "Pierre Bourdieu (« Effets de lieu », dans *La Misère du monde*, 1993) soutient qu'il n'y a pas d'espace, dans une société hiérarchisée, qui n'exprime les distances sociales sous une forme plus ou moins déformée et surtout masquée par l'effet de **naturalisation** : l'inscription durable des réalités sociales dans le monde naturel leur donne l'air d'être de nature.",
            "Il distingue l'espace **social** (la structure des positions), l'espace **physique** (les lieux, les distances mesurables) et l'espace physique **approprié** (l'espace social devenu visible, par exemple un quartier huppé).",
          ],
        },
        {
          b: "ex",
          titre: "Le quartier loin de tout",
          t: "Dans une ville, les habitants d'un quartier sont à quarante minutes de l'hôpital et de l'université. On dit : « c'est loin, c'est comme ça ». La distance paraît un fait de géographie. Bourdieu t'invite à voir qu'elle résulte de décisions (où l'on a bâti des logements bon marché, où l'on a tracé les lignes de transport) : une inégalité sociale a pris la forme d'une distance qui paraît naturelle.",
        },
        {
          b: "h",
          t: "Le reproche de spatialisme et la réponse",
        },
        {
          b: "p",
          t: "Certains géographes jugent même cette définition de Bourdieu « trop » spatiale. Ils emploient contre elle le mot **spatialisme** : l'espace n'aurait pas de propriétés telles qu'il pût influencer le comportement ou l'évolution de ce que l'on étudie. Dire que le social s'« inscrit » dans l'espace, c'est, croient-ils, le traiter en cadre, en contenant, et rétablir par la bande un **déterminisme spatial**. Une théorie dont les résultats dépendraient des particularités d'un lieu perdrait en portée : elle se réduirait à un inventaire de cas.",
        },
        {
          b: "p",
          t: "Séchet et ses coauteurs (2008) répondent à partir d'un constat : le monde connaît des ségrégations socio-spatiales. L'espace n'est donc pas qu'un décor : il est à la fois **produit** des interactions sociales (il est construit par des rapports de force, des représentations, des héritages) et **médium** du social (les rapports sociaux se construisent en lui, avec lui, dans des lieux qui portent des héritages et des marques culturelles). Il est aussi un enjeu, dans les luttes d'appropriation.",
        },
        {
          b: "def",
          titre: "l'espace comme problématique",
          t: "Une **problématique** est une question de travail, non une réponse. Ici : *existe-t-il quelque chose qui soit à la fois produit et médium du social, et qui convoque la distance, sous ses deux échelles (contextuelle et référentielle), comme instance explicative ?* Tout le cours consiste à mettre cette question à l'épreuve des textes.",
        },
        {
          b: "h",
          t: "Deux échelles de la distance",
        },
        {
          b: "p",
          t: "Pour dire « à quelle distance », le géographe Jacques Lévy distingue deux manières, qu'il ne faut pas confondre avec l'échelle d'une carte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Échelle contextuelle", t: "Elle situe un lieu par rapport aux autres selon des métriques mesurables, par exemple des distances-temps. Exemple : « Je suis à quarante minutes de la gare. » Deux personnes d'accord sur la métrique s'accordent sur le résultat." },
            { titre: "Échelle référentielle", t: "Elle convoque une comparaison culturelle entre ce qu'on perçoit en divers lieux. Exemple : « Ce quartier, à deux stations de chez moi, m'est étranger comme un autre pays » ; ou, à l'inverse, trois heures d'avion sans le moindre exotisme. Elle varie avec celui qui juge." },
          ],
        },
        {
          b: "p",
          t: "On peut voir pourquoi cette double échelle compte : une même distance peut être petite en mètres et grande en étrangeté. L'espace du géographe est donc à la fois métrique et vécu.",
        },
        {
          b: "h",
          t: "Un même objet, trois sortes de questions : le niveau de la mer",
        },
        {
          b: "p",
          t: "Où est la mer ? La question a l'air simple. Elle se laisse pourtant poser à trois niveaux, et le cours en fait un modèle pour toute question d'espace.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le fait", t: "*Où est la mer ?* Question empirique : où est l'eau, où commence la plage, où passe la ligne de rivage à marée haute ou basse." },
            { titre: "L'apparence", t: "*Comment la voit-on ?* Question phénoménale : à l'horizon, la mer et le ciel semblent se rejoindre, et cet horizon n'est pas le niveau de la mer." },
            { titre: "La science", t: "*Où est le niveau zéro ?* Question de convention de mesure : on prend un niveau moyen de la mer en un lieu et pour une période (en France, celui d'un marégraphe de Marseille sert de référence aux altitudes), et ce choix est en partie arbitraire." },
          ],
        },
        {
          b: "p",
          t: "Ces trois questions n'ont pas la même réponse ni la même sorte de réponse : la première se constate, la deuxième se décrit, la troisième se décide. L'œuvre d'art qui sert de point de départ au cours est analysée dans le chapitre « L'espace dans les arts ».",
        },
        {
          b: "h",
          t: "Une pierre sur une pente : deux réponses",
        },
        {
          b: "p",
          t: "Le cours s'ouvre sur un exemple de physique élémentaire. Comment une pierre tient-elle ou tombe-t-elle sur une pente ? La **première réponse**, exacte et calculable, est celle d'un modèle de stabilité.",
        },
        {
          b: "def",
          titre: "équilibre d'un bloc sur une pente",
          t: [
            "Un bloc de poids *P* est posé sur un plan incliné d'un angle *α*. Il est immobile si deux forces opposées se compensent : la composante du poids parallèle à la pente, qui tend à le faire descendre et vaut *P* sin *α*, et une force de retenue égale et de sens contraire.",
            "On peut mesurer cette force en attachant le bloc à un ressort et en faisant varier l'inclinaison : plus la pente est forte, plus la force de retenue doit être grande.",
          ],
        },
        {
          b: "ex",
          titre: "Un bloc de 12 kg",
          t: "Pour un bloc de 12 kg sur une pente de 30°, la force de retenue est de 12 × sin 30° = 12 × 0,5 = 6 kilogrammes-force, soit environ 59 newtons (le kilogramme-force est une unité ancienne : 1 kgf vaut environ 9,81 N).",
        },
        {
          b: "p",
          t: "Dans la pratique, cette force de retenue est fournie par le **frottement**, donc par la rugosité du sol et de la surface du bloc : c'est une relation entre deux formes, ce que l'on appelle en géographie la géomorphologie. Un fort frottement permet de tenir sur une forte pente. Si *μ* désigne le coefficient de frottement statique, le bloc reste en place tant que tan *α* ≤ *μ* : la composante du poids (*P* sin *α*) ne doit pas dépasser le frottement maximal (*μ P* cos *α*).",
        },
        {
          b: "p",
          t: "La **seconde réponse** change d'échelle : la pente est sur la Terre, dans un contexte qui n'est pas seulement matériel mais aussi conceptuel. La question devient : *comment pensons-nous que la pierre tombe ?* C'est la porte d'entrée de l'épistémologie.",
        },
        {
          b: "h",
          t: "Milieux stables, milieux mobiles : l'analyse de Feyerabend",
        },
        {
          b: "p",
          t: "Paul Feyerabend (*Contre la méthode*, 1975, traduit en 1979) prend l'exemple d'une pierre qui tombe pour interroger le paradigme dominant. Le cours en retient deux manières de lire un même fait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier cadre : un environnement stable", t: "Les objets compacts se meuvent dans un milieu de grande étendue supposé immobile et homogène, c'est-à-dire un espace où une propriété vaut partout. L'interprétation spontanée est que **tout mouvement est opérant** : chaque changement observé a un sens dans un schéma de cause et de conséquence, et le trajet entre le point de départ et le point d'arrivée est entièrement déterminé par une loi. Exemple : une baisse de pression provoque une condensation, donc la pluie : « il y a des nuages, il va pleuvoir ». Dans ce cadre, la chute verticale d'une pierre prouve que la Terre est immobile." },
            { titre: "Second cadre : un environnement mobile", t: "Le milieu où l'on observe est inclus dans un autre, supposé immobile (le bateau sur la mer, la voiture sur la route). Seul le mouvement **relatif** est opérant. Dans ce cadre, la chute verticale de la pierre prouve seulement l'absence de mouvement relatif entre le point de départ et la Terre." },
          ],
        },
        {
          b: "p",
          t: "La subtilité tient à ceci : si une loi prédit bien le trajet de A vers B, c'est qu'entre A et B il n'y a pas de mouvement relatif, et en ce sens le premier cadre est vrai. Mais il existe quantité de mouvements entre un A et un B qui ne sont pas fixes l'un par rapport à l'autre (pense aux marées, qui font intervenir la mer, le continent, la Terre et la Lune, ou à un mouvement accéléré). Comment penser alors un trajet, et une loi ? La chute d'une pierre prédit une absence de mouvement relatif ; elle ne dit **rien** du mouvement absolu. Galilée tire de là, dans le *Dialogue sur les deux grands systèmes du monde* (1632), l'exemple fameux du navire : sous le pont, rien ne permet de savoir s'il est à l'ancre ou en mer.",
        },
        {
          b: "rem",
          titre: "Où retrouver le reste",
          t: "L'argument de la tour, qui est l'envers du même raisonnement (une pierre lâchée du haut d'une tour tombe à son pied), est analysé comme exemple d'excès d'hypothèses dans « Induction, abduction, confirmation et probabilité » ; le changement de paradigme (Kuhn) est étudié dans « Paradigmes, incommensurabilité et choix des théories », du domaine « Philosophie des sciences ». Le problème du mouvement absolu et du référentiel revient avec Newton et Leibniz, dans « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "retenir",
          t: [
            "L'espace du cours : ce qui fait jouer à la distance un rôle dans le social, par des pensées et des objets, non par essence (définition de travail).",
            "Bourdieu : l'espace inscrit durablement les distances sociales et les naturalise ; spatialisme : le soupçon de déterminisme spatial.",
            "Deux échelles : contextuelle (mesurable) et référentielle (culturelle).",
            "Même objet, trois questions : fait, apparence, science (convention).",
            "Une pierre qui tombe prouve l'absence de mouvement relatif, non le repos absolu.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "neutre",
      titre: "L'espace n'est jamais neutre",
      blocs: [
        {
          b: "p",
          t: "Si l'espace était un simple décor, on pourrait en parler sans prendre parti. Le cours soutient le contraire, par trois thèses qu'il appelle les trois fils conducteurs de son parcours. Elles sont énoncées ici une fois pour toutes ; les sections suivantes les mettent à l'épreuve chez les Grecs et chez Lucrèce.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fil 1 : l'espace et le pouvoir", t: "Aucune conception de l'espace n'est purement savante : elle repose, en partie au moins, sur une idéologie du pouvoir, parce que tout pouvoir aspire à dominer l'étendue et à contrôler ce sur quoi il s'exerce, un territoire. Une approche de l'espace ne peut donc pas se prétendre politiquement neutre." },
            { titre: "Fil 2 : l'espace et la rationalité d'une époque", t: "Une conception de l'espace est liée au mode de raisonnement qui fait autorité en un lieu et à un moment. Les Éléates bâtissent une ontologie remarquable sur une manière de raisonner que Lucrèce, qui accepte le vide, n'a pas du tout." },
            { titre: "Fil 3 : l'espace et le mouvement", t: "L'espace est-il le même dans toutes les directions ? Est-il un contenant dans lequel le mouvement se déploie, ou se déduit-il du mouvement ? C'est ici qu'on rencontrera, plus tard, la dispute entre Newton et Leibniz." },
          ],
        },
        {
          b: "h",
          t: "Le fil du mouvement : trois mots à définir",
        },
        {
          b: "def",
          titre: "isotrope",
          t: [
            "Un espace est **isotrope** quand ses propriétés sont les mêmes dans toutes les directions autour d'un point : aucune direction n'y est privilégiée.",
            "Ne le confonds pas avec **homogène** : un espace homogène a les mêmes propriétés en tous ses lieux. Un espace peut être l'un sans l'autre (un plan avec un champ de pesanteur est homogène, mais pas isotrope : le « bas » y est une direction particulière).",
          ],
        },
        {
          b: "def",
          titre: "espace absolu et espace relationnel",
          t: [
            "La conception **absolue** (celle du contenant) tient l'espace pour une réalité qui existe indépendamment des corps : un réceptacle vide qui les contient et dans lequel le mouvement s'effectue.",
            "La conception **relationnelle** déduit l'espace du mouvement et des rapports entre les corps : sans corps ni événements, pas d'espace ; il est l'ordre de leurs positions relatives.",
          ],
        },
        {
          b: "p",
          t: "Ces deux conceptions s'affrontent surtout à l'âge classique, entre Newton et Leibniz : voir le chapitre « Du cosmos médiéval à Newton et Leibniz ». Les Grecs en offrent déjà des esquisses. Retiens que la question est de savoir si le mouvement a lieu *dans* l'espace ou si l'espace n'est que la manière dont le mouvement se range.",
        },
        {
          b: "piege",
          titre: "Deux inférences que le cours tire un peu vite",
          t: "Le cours va d'une thèse sur la structure de l'espace à des conséquences sur la vérité et sur le pouvoir. Si l'espace se déduit du mouvement, écrit-il, la vérité, et donc le politique, varie dans l'espace, et la connaissance de la totalité du monde devient nécessaire à toute vérité ou tout pouvoir, même local. Cette inférence n'est pas démontrée. Dire que l'espace est relationnel est une thèse sur ce qu'est l'espace ; elle n'oblige pas à dire que ce qui est vrai à Paris l'est moins à Athènes. Leibniz était relationniste et défendait des vérités universelles.",
        },
        {
          b: "piege",
          titre: "Ne pas confondre origine et valeur",
          t: "Montrer qu'une conception de l'espace est née de rapports de pouvoir (fil 1) ne montre pas qu'elle est fausse. La sphéricité de la Terre est vraie, quoi qu'ait pu dire le pouvoir politique de son temps. Le fil 1 invite à enquêter sur les conditions d'une idée, non à la réfuter par son origine : c'est le sophisme dit génétique.",
        },
        {
          b: "retenir",
          t: [
            "Trois fils : l'espace et le pouvoir, l'espace et le mode de rationalité, l'espace et le mouvement.",
            "Isotrope : mêmes propriétés dans toutes les directions ; homogène : mêmes propriétés en tous lieux.",
            "Absolu (contenant) contre relationnel (déduit des corps et des mouvements) : le débat de Newton et de Leibniz.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "grecs",
      titre: "Espace mythique et politique des Grecs",
      blocs: [
        {
          b: "p",
          t: "Imagine un Athénien du Ve siècle avant J.-C. à qui l'on demande où se trouve le centre du monde. Il peut répondre de deux manières. Il montrera sa cité, ou Delphes. Puis, si tu l'interroges sur la forme de la Terre, il t'expliquera, s'il a lu les savants, qu'elle est ronde, donc qu'elle n'a pas de centre sur sa surface. Il ne se sent pas contredit. Cette coexistence est le point de départ de la section.",
        },
        {
          b: "h",
          t: "Un espace qualitatif, emboîté et vertical",
        },
        {
          b: "def",
          titre: "espace qualitatif",
          t: "Un espace **qualitatif** est un espace dont les lieux n'ont pas la même valeur : il est hiérarchisé à partir d'un centre, non mesuré comme un ensemble de points équivalents. Les lieux y diffèrent par leur dignité, leur sacralité, leur étrangeté. C'est l'opposé d'un espace homogène et isotrope.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Centre et périphérie", t: "Les Grecs tiennent leur cité pour le centre du monde et le lieu du savoir et du raffinement. Autour d'elle, d'autres Grecs, qui occupent un espace moins valorisé ; autour de la Grèce, les barbares, plus bas encore dans l'ordre de la dignité. L'espace est un emboîtement de qualités décroissantes du centre vers le bord." },
            { titre: "Verticalité", t: "Sous la terre, le royaume des morts ; au-dessus, le ciel parcouru par les dieux. Chez Hésiode (*Théogonie*), le Tartare est aussi loin sous la terre que le ciel au-dessus d'elle : une enclume d'airain tombant du ciel mettrait neuf jours à atteindre la terre, et neuf autres à gagner le Tartare." },
            { titre: "Le gradient d'Hérodote", t: "Selon Orrieux et Schmitt-Pantel (*Histoire grecque*, 1995), Hérodote classe les peuples selon une échelle qui fait coïncider le degré d'éloignement du monde grec avec le degré d'étrangeté ; la norme est celle des Grecs. Aux confins, il rapporte par ouï-dire des hommes à un seul œil (les Arimaspes) ou des fourmis qui déterrent de l'or." },
          ],
        },
        {
          b: "p",
          t: "Cette échelle de dignité est un cas de ce que l'on appelle **ethnocentrisme** : prendre sa propre manière de vivre pour mesure de toutes les autres. Remarque que l'espace joue ici un rôle explicatif : c'est la distance au centre qui sert à classer, et elle ne se mesure pas seulement en stades, mais en degrés d'étrangeté, ce qui est l'échelle référentielle de la section précédente.",
        },
        {
          b: "h",
          t: "Le centre, Delphes, l'agora",
        },
        {
          b: "histoire",
          titre: "Les deux aigles et l'omphalos",
          t: "Une tradition rapportée par Strabon d'après Pindare raconte que Zeus lâcha deux aigles aux deux extrémités du monde, l'un à l'est, l'autre à l'ouest. Ils se rejoignirent à Delphes. Le lieu de leur rencontre devint l'*omphalos*, le « nombril » du monde : une pierre sacrée du sanctuaire d'Apollon, là où la Pythie rendait ses oracles. Un omphalos antique, copie de l'original, est conservé au musée de Delphes. Le centre n'est donc pas un point géométrique : c'est un lieu sacré, et politique, puisque les cités interrogeaient l'oracle avant de fonder une colonie.",
        },
        {
          b: "p",
          t: "Le centre n'est pas seulement religieux. Dans la cité, c'est souvent au centre, sur l'agora, que se prennent les décisions, après assemblée et débat. L'historien Jean-Pierre Vernant (*Les Origines de la pensée grecque*, 1962 ; *Mythe et pensée chez les Grecs*, 1965) en tire une thèse célèbre : la géométrie du centre accompagne la pratique politique de la discussion publique. Quand les citoyens se placent « au milieu » (*es meson*) pour parler, le pouvoir cesse d'appartenir à un seul et se distribue à égalité autour d'un point commun.",
        },
        {
          b: "ex",
          titre: "La Terre d'Anaximandre",
          t: "Anaximandre de Milet (VIe siècle avant J.-C.) fournit, d'après Aristote (*Du ciel*, II, 13), une preuve de cette union de la géométrie et de l'égalité. La Terre reste immobile au centre du monde parce qu'elle est à égale distance de tout : n'ayant aucune raison d'aller plutôt d'un côté que de l'autre, elle ne bouge pas. C'est un raisonnement de **symétrie** : un espace sans direction privilégiée (isotrope) explique l'immobilité par l'absence de raison de bouger.",
        },
        {
          b: "rem",
          titre: "Une thèse discutée",
          t: "Le lien que Vernant établit entre l'espace géométrique des premiers philosophes et l'organisation égalitaire de la cité est devenu classique, et il est discuté par des historiens de la pensée grecque, qui y voient une analogie suggestive plus qu'une démonstration. Le cours la reprend sans l'examiner. Retiens-la comme hypothèse féconde : conception de l'espace et réflexion abstraite ont, dès cette époque, des liens compliqués.",
        },
        {
          b: "h",
          t: "Deux savoirs sans contradiction vécue",
        },
        {
          b: "p",
          t: "Pendant que la cité se prend pour le centre du monde, des observations convainquent savants et mathématiciens que la Terre est ronde. Aristote (*Du ciel*, II, 14) en donne des preuves : l'ombre de la Terre sur la Lune lors d'une éclipse est toujours circulaire, et les étoiles visibles changent quand on se déplace vers le sud ou le nord (voir aussi « Faillibilisme et histoire des réfutations », qui traite ces arguments et le cas de Pythéas de Marseille). Ératosthène (IIIe siècle avant J.-C.) va plus loin et **mesure** la Terre : à midi, au solstice d'été, le Soleil est à la verticale à Syène, mais à Alexandrie une tige verticale projette une ombre dont l'angle est d'environ un cinquantième de cercle ; connaissant la distance entre les deux villes, il en déduit la circonférence terrestre.",
        },
        {
          b: "p",
          t: "Or une sphère n'a pas de centre sur sa surface : son centre est à l'intérieur, à égale distance de tous les points de la surface, et aucun de ces points n'est privilégié. Le « nombril du monde » est donc un centre **idéologique** (religieux et politique), non un centre **géométrique**. Les Grecs n'y voient pas de contradiction logique : ils tiennent ensemble deux versions du même concept parce qu'elles relèvent de registres distincts. L'une est un contenu référé au pouvoir ; l'autre, un contenu accessible à la mesure. L'espace est à la fois hiérarchisé à partir d'un centre et mesuré comme une sphère.",
        },
        {
          b: "rem",
          titre: "Mesurer, c'est comparer des lieux",
          t: "Le cours souligne un trait philosophique de ces mesures. Ni Ératosthène ni Pythéas ne peuvent mesurer la Terre depuis un seul lieu : il leur faut des relevés en des lieux différents (Syène et Alexandrie ; Marseille et le nord). Autrement dit, chaque lieu ne livre qu'une vérité partielle, et la vérité en matière d'espace se construit par la comparaison entre lieux. Cela dérange une philosophie qui veut un vrai indépendant du lieu. Pythéas, lui, n'est connu que par des citations tardives (Strabon, Pline) : plusieurs auteurs antiques l'ont traité de menteur.",
        },
        {
          b: "h",
          t: "Les Scythes et les repères : un espace sans lieux",
        },
        {
          b: "p",
          t: "L'écrivain Jacques Lacarrière, commentant Hérodote, relève un contraste qui intéresse l'espace *vécu*. Les Scythes, barbares périphériques par excellence, sont nomades : ils se déplacent dans la steppe, un horizon plat où les repères manquent. Hérodote (livre IV) note qu'ils n'ont ni villes ni forteresses et qu'ils transportent leur maison sur des chariots. Lorsque le roi perse Darius les poursuit, ils reculent devant lui et refusent la bataille, en disant qu'ils n'ont ni ville ni champ cultivé à défendre. Les Grecs, sédentaires, vivent au contraire dans un espace **structuré** par des repères : monuments, montagnes, champs, routes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Espace structuré par des lieux", t: "Un espace où des repères fixes organisent les déplacements : monuments, routes, bornes. Les Grecs y voient la marque de la civilisation." },
            { titre: "Espace étendu sans repères", t: "Un espace où l'on se déplace sans lieux fixes pour s'orienter : la steppe. Les Grecs y voient la marque de la barbarie." },
          ],
        },
        {
          b: "p",
          t: "Le cours annonce ici la distinction que Gilles Deleuze et Félix Guattari feront dans *Mille plateaux* (1980) entre l'espace **strié**, quadrillé et mesuré, et l'espace **lisse**, ouvert et nomade. Fais attention à la filiation : le cours dit que Deleuze reprend « littéralement » des termes de Hegel, ce qui n'est pas exact. Les mots *lisse* et *strié* viennent du compositeur Pierre Boulez, qui parlait d'un temps et d'un espace sonores lisses ou striés (*Penser la musique aujourd'hui*, 1963) ; Deleuze et Guattari le disent eux-mêmes. La question est traitée dans « Espace et temps de Hegel à Deleuze ». Quant à l'équation « espace structuré = civilisation », elle exprime le point de vue grec, non une vérité : une steppe est aussi un espace pensé et habité.",
        },
        {
          b: "retenir",
          t: [
            "L'espace des Grecs est qualitatif : emboîté (centre, périphérie), vertical (Hadès, terre, ciel), classé par étrangeté croissante (Hérodote).",
            "Le centre est sacré (Delphes, omphalos) et politique (l'agora) ; la géométrie du centre accompagne la discussion publique (Vernant, hypothèse).",
            "Une Terre sphérique n'a aucun centre sur sa surface : le centre idéologique et la sphère mesurée coexistent sans contradiction vécue.",
            "Mesurer l'espace suppose de comparer des lieux (Ératosthène, Pythéas).",
            "Espace structuré (Grecs) et espace sans repères (Scythes) annoncent le lisse et le strié de Deleuze et Guattari, empruntés à Boulez.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "eleates",
      titre: "Mouvement, être et vide : les éléates, les atomistes, Platon",
      blocs: [
        {
          b: "p",
          t: "Pourquoi le mouvement inquiète-t-il les philosophes ? Parce que l'espace est ce *dans quoi* il se fait. Si tout change tout le temps, comment bâtir un savoir qui dure, une vérité qu'aucun changement ne corrompe ? Cette difficulté, posée dès le Ve siècle avant J.-C., fait de l'espace un enjeu **métaphysique** : toute entreprise philosophique ou religieuse qui parle de vérité doit fixer le statut du mouvement et dire s'il peut altérer l'être. L'espace est le lieu où l'identité risque de s'altérer et où les sens pourraient faire douter de l'absolu.",
        },
        {
          b: "h",
          t: "Deux familles : le flux et l'être immobile",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les philosophes du changement", t: "Les premiers penseurs de la nature, à Milet (Thalès, Anaximandre, Anaximène) puis Héraclite d'Éphèse, voient le monde comme une dynamique où les êtres se transforment, par condensation, raréfaction, opposition. À Héraclite on attribue la formule : on ne descend pas deux fois dans le même fleuve. Pour eux, rien n'est fixe. (Leurs principes diffèrent : l'eau chez Thalès, l'*apeiron*, l'illimité, chez Anaximandre, l'air chez Anaximène, le feu chez Héraclite ; le chapitre « La philosophie de la nature : questions, histoire, courants » détaille la *physis*.)" },
            { titre: "Les éléates", t: "Parménide d'Élée (né vers 515 avant J.-C. selon la tradition), son disciple Zénon, Mélissos de Samos : l'être est, sans naissance ni fin, et immobile. Leurs arguments sont purement logiques et ne s'appuient pas sur ce que les sens enseignent, qu'ils jugent trompeur." },
          ],
        },
        {
          b: "p",
          t: "L'argument des éléates contre le mouvement passe par l'espace. Parménide pose qu'on ne peut penser ni dire ce qui n'est pas ; Mélissos en tire qu'il n'y a pas de vide, car le vide serait un rien. Or, sans vide, il n'y a nulle part où aller : tout lieu est déjà plein, et deux choses ne peuvent occuper la même place. Le mouvement est donc impossible. Zénon ajoute, par ses paradoxes, que le mouvement est incohérent même s'il y avait de la place.",
        },
        {
          b: "argument",
          premisses: ["q → p", "¬p"],
          conclusion: "¬q",
          legende: "p : il y a du vide ; q : il y a du mouvement. Le mouvement exige du vide ; or il n'y a pas de vide ; donc il n'y a pas de mouvement.",
        },
        {
          b: "p",
          t: "La forme est valide (c'est un *modus tollens*). Toute la discussion porte donc sur les prémisses. On peut en rejeter trois, et chacune de ces issues est une école :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rejeter « il y a du mouvement »", t: "C'est la voie des éléates : le mouvement est une apparence, l'être est immobile. Elle garantit une vérité éternelle, mais elle contredit l'observation." },
            { titre: "Rejeter « il n'y a pas de vide »", t: "C'est la voie des atomistes, Leucippe et Démocrite (Ve siècle) : le vide existe, comme le plein, et le mouvement des atomes en dépend. Aristote rapporte (*Métaphysique*, A, 4) qu'ils tiennent le plein et le vide pour les principes, le vide étant ce qui n'est pas, mais existant non moins que ce qui est." },
            { titre: "Rejeter « le mouvement exige du vide »", t: "C'est la voie d'Aristote : le mouvement n'a pas besoin de vide, parce que les corps se remplacent les uns les autres (antipéristase). Il le dit dans la *Physique*, IV, 6-9." },
          ],
        },
        {
          b: "p",
          t: "Zénon, de son côté, vise l'idée que l'espace est divisible à l'infini. Dans le paradoxe dit de la **dichotomie**, pour franchir une distance il faut d'abord en parcourir la moitié, puis la moitié du reste, et ainsi de suite : une infinité d'étapes, donc jamais d'arrivée. Dans le paradoxe de la **flèche**, à chaque instant la flèche occupe un espace égal à elle-même et est donc en repos ; une somme de repos ne fait pas un mouvement. Aristote répondra que l'espace et le temps sont divisibles seulement *en puissance* : on peut diviser toujours, mais on n'a pas, tout fait, une infinité de parties parcourues (*Physique*, VI, 2 et 9 ; voir plus bas la distinction entre infini en acte et en puissance). Les paradoxes de Zénon sur le lieu même (le lieu serait dans un lieu, et ainsi de suite) sont discutés dans « Le lieu selon Rāzī : les théories et leur défense ».",
        },
        {
          b: "h",
          t: "Platon : la khôra, une troisième nature",
        },
        {
          b: "p",
          t: "Platon (428-348 environ avant J.-C.) choisit de maintenir à tout prix une vérité éternelle et immuable : les Idées. Il ne tient pas les sens pour faux, mais pour incapables de mener à la vérité ; ils ne saisissent que des images. Cela ne le dispense pas de penser l'espace. Dans le *Timée*, il distingue trois « genres » : les Formes intelligibles, toujours identiques ; leurs images sensibles, qui naissent et périssent ; et un troisième genre, la **khôra**.",
        },
        {
          b: "def",
          titre: "khôra (Platon, *Timée*)",
          t: [
            "La **khôra** est, dans le *Timée* (48e-52d), le « réceptacle » (*hupodochè*) et comme la nourrice du devenir : ce qui accueille les images des Formes et leur donne un lieu où paraître. Elle n'a aucune qualité propre, comme la base inodore dont on se sert pour fabriquer des parfums ou l'or qu'on modèle en figures successives : si elle avait une forme à elle, elle ne pourrait recevoir toutes les autres.",
            "Elle est éternelle et se saisit « sans sensation, par une sorte de raisonnement bâtard », dit Platon : ni pur intelligible, ni pur sensible.",
          ],
        },
        {
          b: "rem",
          titre: "Platon ne dit pas que le sensible est connu avec certitude",
          t: "Le cours prête à Platon l'idée qu'on peut acquérir une connaissance « solide et véritable » du monde sensible en transposant les raisonnements de l'intelligible. C'est inexact. Dans le même *Timée* (29b-d), Platon dit que le discours sur le monde sensible, image d'un modèle, ne peut être que « vraisemblable » : un récit probable, non une science certaine. Le sensible reste du côté de l'opinion.",
        },
        {
          b: "p",
          t: "Aristote reprochera à Platon de confondre dans la *khôra* le lieu, la matière et l'extension (*Physique*, IV, 2) ; Rāzī relira la *khôra* comme une extension autosubsistante. Cette réception est étudiée dans « Le lieu selon Rāzī : les théories et leur défense » ; retiens ici seulement que le *Timée* est la première théorie d'un espace comme réceptacle distinct des corps.",
        },
        {
          b: "retenir",
          t: [
            "Le mouvement menace l'identité de l'être : l'espace, où il s'effectue, devient un enjeu métaphysique.",
            "Argument des éléates : le mouvement exige du vide ; il n'y a pas de vide ; donc pas de mouvement. Valide ; trois réponses : nier le mouvement (éléates), nier l'impossibilité du vide (atomistes), nier que le mouvement exige du vide (Aristote).",
            "Platon : la *khôra* est un réceptacle sans qualité, troisième genre entre l'intelligible et le sensible ; le discours sur le sensible n'est que vraisemblable.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "aristote",
      titre: "Aristote : mouvement, lieu, infini, vide",
      blocs: [
        {
          b: "p",
          t: "Aristote (384-322 avant J.-C.) refuse le choix de Platon : une science de la nature doit parler de ce qui bouge, sans le renvoyer à l'illusion. Pour lui, la nature (*physis*) est un « principe de mouvement et de changement » (*Physique*, II, 1 ; III, 1). Le monde sensible ne se comprend donc ni par la philosophie première ni par les mathématiques : il demande une science propre, la physique, qui étudie des êtres composés de matière et de forme et possédant en eux-mêmes un principe de mouvement. L'espace n'y est pas un objet premier. Il vient *après* le mouvement, dont il est une condition.",
        },
        {
          b: "h",
          t: "L'ordre de la *Physique*",
        },
        {
          b: "p",
          t: "Dans l'introduction du livre III, Aristote annonce son plan : définir le mouvement ; remarquer qu'il appartient au continu, lequel ouvre à la question de l'infini ; puis examiner ce que le mouvement suppose, à savoir le lieu, le vide et le temps. Les livres III et IV suivent cet ordre. Une grande part de l'argumentation répond aux éléates, qui avaient nié le mouvement : l'espace et le vide y sont traités pour réfuter leur argument (voir la section précédente). Mais la *Physique* n'est pas pour autant une science expérimentale : elle procède par analyse des concepts et des opinions reçues.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Définir le mouvement (*Physique*, III, 1-3).",
            "Examiner l'infini, que le continu fait surgir (III, 4-8).",
            "Établir qu'il y a un lieu, et le définir (IV, 1-5).",
            "Examiner si le vide existe (IV, 6-9).",
            "Définir le temps (IV, 10-14).",
          ],
        },
        {
          b: "h",
          t: "Le mouvement : une définition difficile",
        },
        {
          b: "def",
          titre: "mouvement selon Aristote",
          t: [
            "Le **mouvement** (*kinèsis*) est « l'entéléchie de l'étant en puissance, en tant que tel » (*Physique*, III, 1, 201a10) : l'actualisation de ce qui est en puissance, *tant qu'il est encore en puissance*.",
            "Exemple d'Aristote : le matériau de construction, en puissance de devenir maison, est en mouvement tant qu'on bâtit ; quand la maison est faite, le mouvement s'arrête et il y a un état.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi une définition si tortueuse ? Elle doit éviter deux écueils. Le premier est de confondre le mouvement avec sa **cause** : la floraison n'est pas la cause de la fleur, elle est le changement lui-même. Le second est d'en faire un être idéal subsistant par soi, une sorte d'Idée platonicienne du changement. Le mouvement n'est ni pur possible ni pur accompli : il est le passage. Aristote reconnaît lui-même, au même endroit, que sa définition est difficile à cerner.",
        },
        {
          b: "p",
          t: "Il faut aussi distinguer l'**état** du **passage**. Être malade, être guéri sont des états accomplis. Passer de la maladie à la santé est un mouvement : un passage d'un état à un autre, sans projet ni volonté (le feu qui brûle ne « veut » rien). On identifie pourtant un mouvement par ses termes : aller de la santé à la maladie n'est pas le même mouvement que l'inverse (*Physique*, V, 5).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Changement de substance", t: "Génération et corruption : le feu qui devient fumée. Aristote le tient pour un changement, mais non pour un mouvement au sens strict : il va du non-être à l'être, et ce qui n'est pas ne se meut pas (*Physique*, V, 1)." },
            { titre: "Changement de qualité (altération)", t: "Le malade qui guérit : le sujet demeure, la qualité change." },
            { titre: "Changement de quantité (croissance, décroissance)", t: "Le petit âne qui devient grand." },
            { titre: "Changement de lieu (translation)", t: "Un corps déplacé de A vers B : c'est le mouvement local (*phora*), celui qui fait de l'espace une question." },
          ],
        },
        {
          b: "rem",
          titre: "Une liste souvent simplifiée",
          t: "On répète volontiers qu'Aristote distingue quatre sortes de mouvement. À la lettre, il distingue quatre sortes de **changement** (*metabolè*) : de substance, de qualité, de quantité, de lieu. Il réserve le mot *kinèsis* aux trois derniers (*Physique*, V, 1-2). Le changement de substance est un autre cas.",
        },
        {
          b: "h",
          t: "Le lieu : un renvoi, puis ce qui n'est dit nulle part ailleurs",
        },
        {
          b: "p",
          t: "La définition du lieu comme la première limite immobile du corps qui enveloppe (*Physique*, IV, 4), l'exemple du vase et de la rivière, les objections qu'elle a rencontrées et la défense de la théorie de la surface par les falāsifa sont exposés dans les chapitres « Le lieu selon Rāzī : les théories et leur défense » et « Le lieu selon Rāzī : l'attaque de la théorie de la surface ». On n'y revient pas. Voici ce qu'ajoute la lecture d'ensemble de la *Physique*.",
        },
        {
          b: "p",
          t: "Aristote ouvre son étude du lieu (IV, 1) par des difficultés. L'une est celle-ci : le lieu paraît avoir trois dimensions, longueur, largeur et profondeur, par lesquelles tout corps est limité. Mais il ne peut être un corps, car deux corps se trouveraient alors au même endroit. Cette phrase, que l'on cite parfois comme la définition d'Aristote, ouvre en réalité une **aporie** (une difficulté) qu'il traitera en disant que le lieu n'est ni la matière, ni la forme, ni une extension distincte, mais la **limite** du contenant.",
        },
        {
          b: "def",
          titre: "lieu propre et lieu commun",
          t: "Le lieu **propre** est la limite immédiate du corps contenant, celle qui touche ce dont elle est le lieu. Le lieu **commun** est celui où se trouvent plusieurs corps à la fois : tu es dans la ville, dans le pays, dans le ciel, mais ton lieu propre, au sens strict, est la limite intérieure du milieu qui t'enveloppe immédiatement (*Physique*, IV, 2, 209a31-b1).",
        },
        {
          b: "def",
          titre: "lieu naturel",
          t: "Chez Aristote, chaque corps simple a un **lieu naturel** vers lequel il tend, si rien ne l'en empêche : la terre vers le bas, c'est-à-dire vers le centre du monde ; le feu vers le haut, vers la périphérie ; l'eau et l'air entre les deux (*Du ciel*, IV ; *Physique*, IV, 1). L'espace du cosmos aristotélicien n'est donc **pas isotrope** : haut et bas y sont des directions privilégiées, inscrites dans le monde et non choisies par le regard.",
        },
        {
          b: "p",
          t: "Le cosmos est fini et sphérique, avec la Terre en son centre. Au-delà de la sphère extrême, il n'y a rien : ni corps, ni lieu, ni vide, ni temps (*Du ciel*, I, 9, 279a11-18). La question « qu'y a-t-il au-delà ? » n'a donc pas de réponse spatiale : elle suppose un lieu que le cosmos n'a pas. On retrouvera cette question, avec les réponses des penseurs musulmans, dans « Le lieu selon Rāzī : l'attaque de la théorie de la surface » (section sur le hors-cosmos).",
        },
        {
          b: "h",
          t: "L'infini : en acte ou en puissance",
        },
        {
          b: "p",
          t: "Aristote ouvre l'enquête sur l'infini (*Physique*, III, 4) en rassemblant les raisons qui poussent à croire qu'il existe. Il en énumère cinq : le temps, qui paraît sans fin ; la division des grandeurs, que les mathématiciens poursuivent sans terme ; le fait que la génération et la corruption ne s'épuisent pas ; le fait que ce qui est limité l'est toujours par autre chose, donc qu'il n'y a pas de dernière limite ; enfin, la pensée, qui ne s'arrête pas au bout des nombres ni des grandeurs, ni de ce qui est hors du ciel. Anaxagore et Démocrite, dit-il, y voyaient une infinité de principes.",
        },
        {
          b: "def",
          titre: "infini selon Aristote",
          t: [
            "L'**infini** est, selon Aristote, le contraire de ce qu'on dit d'ordinaire : ce n'est pas ce en dehors de quoi il n'y a rien, mais ce en dehors de quoi il y a toujours quelque chose (*Physique*, III, 6, 206b33-207a1). Ce qui n'a rien en dehors de soi est le *tout* achevé, non l'infini.",
            "Il distingue l'infini **en acte** (une totalité infinie qui existerait tout entière à la fois) et l'infini **en puissance** (une suite qu'on peut toujours poursuivre sans l'achever).",
          ],
        },
        {
          b: "p",
          t: "Aristote **nie l'infini en acte** : il n'y a pas de corps infini. Ses raisons sont multiples. Un corps est défini par sa surface, donc limité ; un corps infini n'aurait pas de lieu naturel (le centre et la périphérie d'un monde infini n'existent pas) ; s'il était homogène, il resterait immobile ou se mouvrait sans fin (*Physique*, III, 5 ; *Du ciel*, I, 5-7). Il **admet l'infini en puissance**, mais à des titres divers : la division d'une grandeur peut se poursuivre sans terme ; le nombre peut croître sans terme ; le temps se succède sans fin. En revanche une grandeur ne peut croître sans terme, car le cosmos est fini.",
        },
        {
          b: "p",
          t: "Cet infini en puissance n'est pas un infini « caché » qui deviendrait un jour réel. Il existe à la manière d'un jour ou d'une série de jeux : une chose succède à une autre sans que l'ensemble soit jamais achevé (*Physique*, III, 6, 206a). C'est l'inachèvement qui le définit.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "La distinction a pesé lourd en dehors de la physique. Jean Philopon (VIe siècle), puis al-Kindī et les mutakallimūn, retournent contre Aristote lui-même son refus de l'infini en acte pour soutenir que le monde a un commencement : un passé sans commencement serait une infinité d'événements accomplis. L'argument est discuté dans « Création du monde : ḥudūth et qidam ». La distinction entre indéfini (infini en puissance) et infini en acte est reprise dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », et le vocabulaire du continu et de l'infini dans « Lexique de la nature, du continu et de l'infini ». Attention à ne pas confondre : Aristote refuse l'infini actuel *dans les grandeurs et les corps* ; pour la durée, il tient le monde pour éternel avec un temps infini seulement en puissance.",
        },
        {
          b: "h",
          t: "Le vide : un argument, deux conclusions possibles",
        },
        {
          b: "p",
          t: "Les partisans du vide, rapporte Aristote (*Physique*, IV, 6), invoquent le mouvement (il faut de la place pour que les corps cèdent), la condensation et la raréfaction, la croissance, la différence de poids entre deux corps de même volume. Aristote répond dans les chapitres 7 à 9. Il définit d'abord le vide comme le conçoivent ses partisans, un lieu où il n'y a aucun corps. Puis il en montre l'absurdité par plusieurs voies.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas de direction privilégiée", t: "Dans un vide, il n'y aurait ni haut ni bas, ni centre ni périphérie : aucun corps n'aurait de raison d'aller plus d'un côté que de l'autre. Un corps resterait en repos ou irait sans fin, ce qui contredit l'existence des mouvements naturels." },
            { titre: "Pas de proportion de vitesse", t: "La vitesse d'un corps est proportionnelle à sa force motrice et inversement proportionnelle à la résistance du milieu. Le vide n'oppose aucune résistance : la vitesse serait infinie, ou égale pour tous les corps, lourds et légers, ce qu'Aristote tient pour absurde." },
            { titre: "Pas besoin du vide pour le mouvement", t: "Le mouvement peut se faire par remplacement : le corps qui avance chasse l'air devant lui, qui vient prendre la place laissée derrière, par un mouvement en cercle (*antipéristase*). Aristote l'invoque aussi pour expliquer pourquoi un projectile continue sa course après avoir quitté la main." },
          ],
        },
        {
          b: "p",
          t: "La deuxième voie est un raisonnement conditionnel dont tu peux reconstruire la forme. Aristote affirme : si le vide existait, tous les corps y tomberaient à la même vitesse ; or c'est absurde ; donc le vide n'existe pas.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "p : il y a du vide ; q : dans le vide, les corps lourds et légers tombent à même vitesse. Aristote tient q pour absurde.",
        },
        {
          b: "p",
          t: "L'argument est valide (*modus tollens*). Mais l'absurdité de q n'est pas évidente : elle dépend de la dynamique d'Aristote. En 1638, Galilée (*Discours concernant deux sciences nouvelles*, première journée) soutient que, sans la résistance du milieu, les corps tombent ensemble. Cette conséquence a été confirmée en 1971 sur la Lune, quand l'astronaute David Scott (Apollo 15) lâcha en même temps un marteau et une plume : ils touchèrent le sol ensemble. L'argument d'Aristote est donc valide, et sa prémisse « q est absurde » est fausse en physique moderne. Épicure tirera l'autre conclusion de la même conditionnelle (section suivante).",
        },
        {
          b: "rem",
          titre: "« La nature a horreur du vide »",
          t: "La formule est une sentence scolastique, non d'Aristote. Il refuse le vide séparé, pas par une sorte de répugnance de la nature, mais par les arguments ci-dessus.",
        },
        {
          b: "h",
          t: "Le temps, jumeau de l'espace",
        },
        {
          b: "p",
          t: "Aristote définit le temps comme le **nombre du mouvement selon l'avant et l'après** (*Physique*, IV, 11, 219b1-2) : voir « Le lieu selon Rāzī : les théories et leur défense » pour cette définition et sa discussion par Rāzī. Ce qui compte ici est le couplage de l'espace et du temps. Ils sont liés parce que changer dans le temps ressemble à se déplacer dans l'espace : le mouvement se décrit par un avant, un maintenant et un après, comme un trajet par des lieux successifs. Ils sont liés plus profondément parce que, continus l'un comme l'autre (*Physique*, VI, 1-2), ils se mesurent de la même manière : par la répétition d'unités semblables, instants ou longueurs, qu'on additionne.",
        },
        {
          b: "rem",
          titre: "Une interprétation, non un fait",
        t: "Le cours en conclut que temps et espace sont des objets élaborés pour la cohérence de la théorie, non des substances saisies par l'expérience. C'est une lecture de l'auteur. Aristote, lui, tient le temps pour une propriété réelle du mouvement, que l'âme compte ; savoir si le temps existerait sans une âme qui compte est une question qu'il laisse ouverte (*Physique*, IV, 14). La conclusion « construits » dépasse donc ce qu'il dit.",
        },
        {
          b: "h",
          t: "Une autorité de vingt siècles, un espace double",
        },
        {
          b: "p",
          t: "La physique d'Aristote domine la science médiévale, puis moderne, jusqu'à Galilée et Newton (XVIIe siècle), et elle inspire encore, sous des formes atténuées, certains géographes du XXe siècle. En parallèle, jusqu'à la Renaissance, une autre représentation de l'espace persiste : celle du centre et de la périphérie, héritée de l'espace qualitatif des Grecs.",
        },
        {
          b: "p",
          t: "Cette seconde représentation fait du monde sensible l'image d'un archétype divin. Plus on s'éloigne du centre (Jérusalem, sur de nombreuses cartes médiévales du monde), plus les êtres sont bas en dignité et étranges. Les marges accueillent les merveilles : races monstrueuses de Pline l'Ancien ou d'Isidore de Séville, licornes, dragons, cyclopes, amazones. Les récits de saint Brendan ou de Marco Polo en portent la trace, et Jean-Pierre Sánchez a montré (1996) que ces mythes ont nourri la motivation des explorateurs espagnols et portugais en Amérique. Les deux espaces, l'un physique et vérifiable, l'autre idéologique et religieux, coexistent donc ; ce double régime se poursuit au Moyen Âge, étudié dans « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "retenir",
          t: [
            "Pour Aristote, l'espace est secondaire par rapport au mouvement : le plan de la *Physique* va du mouvement à l'infini, au lieu, au vide et au temps.",
            "Le mouvement est l'actualisation de l'étant en puissance en tant que tel ; il n'y a que trois sortes de mouvements au sens strict (lieu, qualité, quantité), et un changement de substance.",
            "Son espace n'est pas isotrope : lieux naturels, cosmos fini et sphérique, rien au-delà.",
            "Infini : ce en dehors de quoi il y a toujours quelque chose ; en acte, il n'existe pas ; en puissance, il existe comme un processus inachevé.",
            "Le vide est rejeté : pas de direction privilégiée, pas de proportion de vitesse ; le mouvement se fait par remplacement. L'argument est valide, sa prémisse dépend de la physique d'Aristote.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "atomisme",
      titre: "Épicure, stoïciens, Lucrèce",
      blocs: [
        {
          b: "p",
          t: "Après Aristote, la discussion se poursuit dans les écoles hellénistiques. Deux d'entre elles prennent parti sur l'infini et le vide, en sens inverse l'une de l'autre : Épicure et ses disciples, les stoïciens. Leurs idées, relève l'historien Clarence Glacken (*Traces on the Rhodian Shore*, 1967 ; trad. fr. *Histoire de la pensée géographique : l'Antiquité*, 2000), ont influencé la pensée géographique antique. On suit ici l'enjeu spatial de chaque doctrine, puis on s'arrête chez Lucrèce, qui en donne la version poétique la plus complète.",
        },
        {
          b: "h",
          t: "Épicure : l'univers, c'est des corps et du vide, infinis",
        },
        {
          b: "p",
          t: "Épicure (341-270 avant J.-C.) reprend l'atomisme de Leucippe et de Démocrite (voir plus haut). Sa *Lettre à Hérodote*, transmise par Diogène Laërce (livre X), résume sa physique. L'univers est fait de corps et de vide. On sait que les corps existent parce que la sensation l'atteste ; on sait que le vide existe parce que, sans lui, les corps n'auraient ni place où se trouver ni espace où se mouvoir.",
        },
        {
          b: "def",
          titre: "vide, lieu, étendue chez les épicuriens",
          t: "Sextus Empiricus (*Contre les physiciens*) rapporte que les épicuriens distinguaient trois mots pour un même fond. Le **vide** (*kenon*) est ce qui est privé de corps ; le **lieu** (*topos*) est un vide occupé par un corps ; l'**étendue** (*chôra*) est ce à travers quoi les corps se meuvent. Épicure parle aussi de « nature intangible » (*anaphès phusis*). Ces trois noms désignent la même réalité, selon qu'elle est vide, occupée ou traversée.",
        },
        {
          b: "p",
          t: "L'univers d'Épicure est **infini à la fois par la quantité de corps et par l'étendue du vide**. Épicure le prouve en deux temps (*Lettre à Hérodote*, 41-42). Ce qui est limité a une extrémité, qu'on voit se détacher sur autre chose ; or l'univers n'a rien à côté de lui pour le limiter, donc il n'a pas de limite, donc il est infini. Ensuite, si le vide était infini et les corps en nombre fini, les corps se disperseraient sans rien pour les retenir ; si le vide était fini et les corps infinis, ceux-ci n'auraient pas de place. Il faut donc que les deux soient infinis.",
        },
        {
          b: "h",
          t: "Les stoïciens : un cosmos fini dans un vide infini",
        },
        {
          b: "p",
          t: "Les stoïciens (Zénon de Kition, Chrysippe) tiennent le contraire sur un point. Leur cosmos est **fini**, sphérique, unique, et plongé dans un **vide infini**, extérieur à lui (Diogène Laërce, VII, 140-143). À l'intérieur du cosmos, point de vide : la matière est un continu, parcouru et tenu ensemble par le *pneuma*, un souffle qui relie toutes ses parties. Le vide extérieur sert d'espace d'expansion : à la fin de chaque cycle, le monde se consume dans un feu qui l'étend, puis se reconstitue. Le lieu, le vide et le temps sont, pour eux, des « incorporels » (voir « Âme, corps et dualisme »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "Cosmos fini, plein, sans rien au-delà : pas de vide, pas de lieu hors du cosmos." },
            { titre: "Les stoïciens", t: "Cosmos fini et plein, dans un vide infini extérieur : un seul monde, un vide hors du monde." },
            { titre: "Épicure", t: "Univers infini, d'atomes en nombre infini et de vide infini : une infinité de mondes possibles." },
          ],
        },
        {
          b: "h",
          t: "Lucrèce et le *De rerum natura*",
        },
        {
          b: "p",
          t: "Lucrèce (vers 98-55 avant J.-C., dates incertaines) est un poète latin épicurien. Son poème didactique *De rerum natura* (« De la nature des choses », en français *De la nature*), dédié à Memmius, expose en six livres la physique d'Épicure : les atomes et le vide (I), leurs mouvements (II), l'âme (III), la sensation (IV), l'origine du monde (V), enfin les phénomènes naturels, tonnerre, volcans, crues du Nil (VI). Le cours utilise la traduction d'H. Clouard (Garnier-Flammarion, 1964). Michel Serres a consacré à ce texte un livre, *La Naissance de la physique dans le texte de Lucrèce* (1977), qui y lit une physique des fluides et des turbulences.",
        },
        {
          b: "p",
          t: "La méthode est celle d'une conception physique du monde fondée sur des idées philosophiquement justes et compatibles avec les faits observés. On ne peut pas dire que Lucrèce invente la méthode expérimentale : chez lui, le parti pris philosophique est premier, et l'observation sert de **preuve par illustration**. Mais il a le souci de vérifier qu'une idée vraie l'est aussi en pratique, ce qui préfigure un certain empirisme (Serres). Il le doit à Épicure : pour les réalités invisibles, on raisonne à partir du visible, qui en est le signe (*Lettre à Hérodote*, 38-39), et pour les phénomènes du ciel, on admet plusieurs explications possibles (*Lettre à Pythoclès*). Les notions premières d'Épicure sont exposées dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance ».",
        },
        {
          b: "h",
          t: "Il y a du vide : un argument, trois preuves",
        },
        {
          b: "p",
          t: "Lucrèce écrit que tout n'est pas matière, car il y a du vide dans la nature. L'espace est ce que nous appelons vide : sans lui, les corps n'auraient ni place ni moyen de se mouvoir. Il n'en donne pas de définition, au sens où Aristote définit le lieu : il suffit de constater qu'il y a des corps qui se déplacent, visibles ou invisibles, et qu'ils ne le peuvent qu'à condition d'avoir de la place. L'espace est alors l'**étendue commune** aux deux : ce qui reste quand on met de côté ce qui l'occupe, et ce qui fait que du plein peut alterner avec du libre. Chez lui, ce n'est pas un concept défini, c'est une disponibilité.",
        },
        {
          b: "argument",
          premisses: ["¬p → ¬q", "q"],
          conclusion: "p",
          legende: "p : il y a du vide ; q : il y a du mouvement. Sans vide, pas de mouvement ; or il y a du mouvement ; donc il y a du vide.",
        },
        {
          b: "p",
          t: "Compare avec l'argument des éléates (section précédente) : c'est la **même** conditionnelle (« sans vide, pas de mouvement » et « s'il y a du mouvement, il y a du vide » sont équivalentes), avec le raisonnement dans l'autre sens. Là où les éléates posaient « pas de vide » et concluaient « pas de mouvement », Lucrèce pose « il y a du mouvement » et conclut « il y a du vide ». C'est ce que le cours appelle deux modes de rationalité, le second fil. Il ne s'agit pas de logique différente, mais de ce qu'on est prêt à tenir pour plus sûr, la raison seule ou l'observation du mouvement.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le mouvement", t: "Sans espace libre, rien ne pourrait bouger : la matière serait partout, compacte et immobile (*De rerum natura*, I, vers 335-345)." },
            { titre: "La porosité", t: "L'eau suinte à travers la pierre des cavernes, les aliments se répandent dans les corps vivants, le son traverse les murs, le froid pénètre les os : tout cela suppose des pores, donc du vide dans les corps (I, vers 346-357)." },
            { titre: "Le poids", t: "À volume égal, un flocon de laine est plus léger qu'un morceau de plomb : il contient plus de vide (I, vers 358-369)." },
          ],
        },
        {
          b: "piege",
          titre: "Le vent ne prouve pas le vide",
          t: "On lit parfois que Lucrèce établit le vide par l'exemple du vent. C'est inexact. Le vent invisible, qui agite les récoltes, fait partie de la preuve qu'il existe des **corps invisibles** (I, vers 271-297) : on ne le voit pas, on le constate à ses effets. Cet exemple soutient l'existence d'atomes imperceptibles ; le vide est établi par les trois preuves ci-dessus.",
        },
        {
          b: "p",
          t: "Aristote avait répondu par avance à la première preuve (le mouvement peut se faire par remplacement circulaire) et expliqué la compression sans vide (l'éponge qu'on presse rend l'eau qu'elle contenait). Lucrèce réplique (I, vers 370-397) que le remplacement ne peut commencer nulle part : pour que le premier corps cède, il faut déjà un espace libre où aller. La dispute devient une question de principe : qui doit prouver, celui qui pose le vide ou celui qui le nie ? Rāzī l'abordera dans « Le lieu selon Rāzī : les théories et leur défense ».",
        },
        {
          b: "h",
          t: "L'espace est infini : l'argument du javelot",
        },
        {
          b: "p",
          t: "Pour que les atomes se meuvent sans fin, rappelle Lucrèce, il faut qu'il n'y ait dans l'univers entier ni fond ni lieu où ils puissent s'arrêter, puisque l'espace est sans limite ni mesure, infini en tous sens. Le livre I (vers 968-983) en donne une preuve célèbre, que l'on peut résumer ainsi. Suppose que l'univers ait un bord. Lance un javelot vers ce bord. Ou bien il le traverse, ou bien il est arrêté.",
        },
        {
          b: "argument",
          premisses: ["p → (q ∨ r)", "q → ¬p", "r → ¬p"],
          conclusion: "¬p",
          legende: "p : l'univers a une limite ; q : le javelot lancé vers la limite la traverse ; r : il est arrêté. S'il la traverse, il y a de l'espace au-delà ; s'il est arrêté, il y a quelque chose au-delà : dans les deux cas ce n'était pas une limite.",
        },
        {
          b: "p",
          t: "La preuve a une longue histoire. Le pythagoricien Archytas de Tarente (IVe siècle avant J.-C.) tendait, dit-on, le bras ou un bâton hors du cosmos pour montrer qu'il est entouré d'espace (voir « Le lieu selon Rāzī : l'attaque de la théorie de la surface », où les penseurs arabes reprennent ce scénario). Lucrèce le fait avec un javelot. Aristote avait d'avance refusé la prémisse : au-delà du ciel il n'y a ni lieu ni vide (*Du ciel*, I, 9). Plus tard, la géométrie a levé l'objection d'une autre façon : un espace peut être **fini sans avoir de bord**, comme la surface d'une sphère (modèle de Riemann, 1854 ; univers fermé d'Einstein, 1917). L'argument suppose que le bord, s'il existe, est un bord *dans* un espace plus grand ; il ne vaut que pour une conception euclidienne du cadre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'argument du fond", t: "Si l'espace était fini, toute la matière, sous l'effet du poids, se serait amassée au fond, et rien ne se passerait plus (I, vers 984-1007). Le mouvement observé suppose un espace où il n'y a pas de fond." },
            { titre: "Contre le centre", t: "Lucrèce attaque la doctrine selon laquelle toutes choses tendraient vers le centre du monde et s'y maintiendraient (I, vers 1052-1082). C'est la cible : l'idée stoïcienne (et aristotélicienne) d'un monde qui a un centre. Dans un espace infini, il n'y a pas de centre." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "Pour la théologie, le sujet est délicat : un espace infini et éternel, existant indépendamment de Dieu, paraît limiter Sa souveraineté. Les mutakallimūn et Rāzī en ont discuté : voir « Le lieu selon Rāzī : l'attaque de la théorie de la surface » et « Création du monde : ḥudūth et qidam ». Retiens que l'infinité de l'espace ne se confond pas avec celle d'une série d'événements passés : la seconde est visée par l'argument de l'impossibilité d'un infini en acte, la première soulève la question du statut d'un espace créé.",
        },
        {
          b: "h",
          t: "Le clinamen : une déviation pour sauver le monde",
        },
        {
          b: "p",
          t: "Chez Épicure, les atomes tombent dans le vide, vers le « bas », avec la même vitesse, quel que soit leur poids (*Lettre à Hérodote*, 61 ; Lucrèce, II, vers 225-239). Il accepte donc ce qu'Aristote jugeait absurde : sans résistance du milieu, plus rien ne distingue la vitesse d'un corps lourd et d'un corps léger.",
        },
        {
          b: "argument",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "p : il y a du vide ; q : dans le vide, tous les corps tombent à même vitesse. Même conditionnelle que chez Aristote : lui nie q et conclut ¬p, Épicure admet p et conclut q.",
        },
        {
          b: "p",
          t: "Mais alors, quelque chose manque : si tous les atomes tombent en ligne droite à la même vitesse, ils ne se rencontrent jamais, et rien ne se forme. Le **clinamen** résout la difficulté.",
        },
        {
          b: "def",
          titre: "clinamen",
          t: [
            "Le **clinamen** (en grec, *parenklisis*) est la déviation infime, spontanée, que Lucrèce (II, vers 216-293), après Épicure, attribue aux atomes dans leur chute verticale, « en un temps et un lieu incertains ». Elle est minimale (il est exclu que les atomes tombent en biais, ce que l'observation démentirait).",
            "Sa fonction : rendre possibles les rencontres des atomes, donc la formation des corps et des mondes, et rompre l'enchaînement fatal des causes, ce que Lucrèce appelle les « pactes du destin » (*fati foedera*). Il est ainsi, à ses yeux, la source de la liberté des vivants, contre la nécessité qu'enseignait Démocrite.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "¬q → ¬r", "r"],
          conclusion: "¬p",
          legende: "p : tous les atomes tombent droit et à même vitesse ; q : ils se rencontrent ; r : des corps composés se forment. Or des corps se forment ; donc les atomes ne tombent pas tous droit à même vitesse : il faut une déviation.",
        },
        {
          b: "p",
          t: "L'argument est valide, mais il garde une faille : il conclut seulement que les atomes ne tombent pas *tous* droit à même vitesse. Démocrite l'évitait en les faisant se heurter par des tourbillons et des vitesses inégales. Épicure veut une cause qui ne soit ni la nécessité ni un dessein, et il retient la déviation. Cicéron (*De fato*, 22-23) l'a attaquée : une déviation sans cause serait un miracle de la physique. Serres en propose une lecture : le clinamen serait l'angle minimal de naissance d'une turbulence, un tourbillon à son origine. Garde-toi d'y voir une anticipation de l'indéterminisme quantique : le rapprochement est une analogie, non une preuve.",
        },
        {
          b: "h",
          t: "Sans but : l'anti-finalisme",
        },
        {
          b: "p",
          t: "Le clinamen entraîne une conséquence que le cours souligne : la nature fonctionne de façon imprévisible, sans but. Les atomes ne se sont pas arrangés « avec dessein », mais en essayant toutes sortes de combinaisons (V, vers 419-431). Lucrèce nie aussi que nos organes aient été faits pour leur usage : nous n'avons pas d'yeux pour voir ; c'est parce que nous avons des yeux que nous voyons (IV, vers 823-857). Au livre V (vers 837-877), il imagine que des êtres mal formés ont disparu faute de pouvoir vivre ou se reproduire : une sorte de tri par la survie, qu'il ne faut pas confondre avec la théorie de Darwin.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "L'absence de finalité chez Lucrèce s'oppose directement au *dalīl al-ʿināya*, l'argument de la providence : l'ordre du monde manifesterait un dessein bienveillant. Ibn Rushd (Averroès) en fera l'une des deux voies de la preuve de l'existence de Dieu, avec l'argument de l'invention (*ikhtirāʿ*). La thèse du hasard est à confronter à la thèse du dessein dans « Finalité, ordre du monde et théodicée ». Le clinamen, de son côté, rejoint la question de la liberté et du *qadar*, traitée dans « La théorie de l'action humaine de Rāzī ».",
        },
        {
          b: "h",
          t: "Lucrèce à l'œuvre : le vent, l'eau, le Nil",
        },
        {
          b: "p",
          t: "Le poème applique ces principes à des phénomènes précis, que le cours relève comme exemples de **causalité mécanique**. Au livre VI, Lucrèce explique pourquoi la mer ne déborde pas, bien que tous les fleuves s'y jettent : les nuages enlèvent de l'eau aux plaines marines, que les vents poussent et que la pluie répand sur les terres. Le cours y voit l'ébauche d'un **bilan de l'eau** : de l'eau prise ici et répandue là, sous l'action du vent, moteur invisible.",
        },
        {
          b: "p",
          t: "Plus loin (VI, vers 712-737), il s'interroge sur la crue annuelle du Nil, et propose plusieurs explications possibles, à la manière épicurienne : les vents étésiens qui soufflent à contre-courant, les pluies et les neiges fondues d'Éthiopie, et une explication par le sable, que le cours retient. Les vagues, poussées par la mer, accumulent du sable à l'embouchure ; ce banc forme une digue, le courant sort moins librement, la pente diminue, et l'élan faiblit. L'auteur du cours y voit peut-être le plus ancien texte de géomorphologie littorale ; l'affirmation est à prendre avec réserve, puisque Hérodote (II, 5) disait déjà que l'Égypte est une alluvion du fleuve.",
        },
        {
          b: "p",
          t: "Le texte donne de l'espace une idée originale : il est la **possibilité de rencontres contingentes**, ici celle du courant et du banc de sable. Il perd en dignité philosophique, parce qu'il n'est pas un concept rigoureux, mais gagne en cohérence géographique : il relie, dans le texte, la force du courant et la pente du lit.",
        },
        {
          b: "h",
          t: "Lucrèce et Aristote : acte, puissance, causes",
        },
        {
          b: "p",
          t: "Le passage du Nil se laisse analyser avec les causes d'Aristote (définies dans « Causalité naturelle et divine, occasionnalisme »). Le sable est la cause **matérielle**, la digue ou le banc la cause **formelle**, les vagues, les vents et le courant la cause **efficiente**. Il manque la cause **finale** : le texte ne dit pas que la nature cherche à barrer l'embouchure du Nil. Le cours parle de causes « substancielle, formelle, motrice » ; l'usage standard est matérielle, formelle, efficiente. Trois causes sur quatre : l'anti-finalisme de Lucrèce est réel, et sa démarche, sur le plan de la méthode, reste proche d'Aristote.",
        },
        {
          b: "p",
          t: "En revanche, Lucrèce n'emploie pas l'outillage d'Aristote sur l'être : point de distinction entre acte et puissance. Là où Aristote définit le lieu par la limite du contenant et le mouvement par le passage de la puissance à l'acte, Lucrèce **constate** l'usure et la croissance : l'anneau s'amincit à force d'être porté, la goutte creuse la pierre (I, vers 311-318). Le cours en tire une idée forte : l'espace est ce qui se déduit des actions dans le temps, puisque les effets d'une croissance dépassent ce qu'elle touche. Prends l'exemple du cours (une graine devient un arbre dont les racines peuvent fendre un mur) : sa puissance dépasse largement son lieu au sens d'Aristote, la limite qui l'enveloppe, et se manifeste partout où ses conséquences mécaniques se voient.",
        },
        {
          b: "retenir",
          t: [
            "Épicure : univers infini de corps et de vide (le vide, le lieu et l'étendue sont trois aspects d'une même nature) ; stoïciens : cosmos fini dans un vide infini.",
            "Lucrèce prouve le vide par le mouvement, la porosité, le poids ; le vent prouve les corps invisibles, non le vide.",
            "Son argument du javelot : un univers limité aurait un bord ; le javelot le traverse ou s'arrête ; dans les deux cas il y a quelque chose au-delà ; donc l'espace est infini. Valide sous l'hypothèse d'un espace euclidien ; la géométrie a depuis conçu un espace fini sans bord.",
            "Le clinamen rend possibles les rencontres d'atomes et rompt la nécessité ; il s'accompagne d'un anti-finalisme réel.",
            "L'observation sert chez Lucrèce d'illustration, non d'expérience ; le Nil montre trois causes d'Aristote sur quatre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "nature-societe",
      titre: "Espace, nature et société",
      blocs: [
        {
          b: "p",
          t: "Les Grecs et Lucrèce parlaient de la nature en parlant de l'espace. Le géographe d'aujourd'hui se heurte à la même difficulté : la nature est-elle ce qui se trouve *dehors*, indépendamment de nous, ou ce que nous en disons ? Le cours, dans sa dernière partie, tranche d'une manière précise, qu'on peut examiner avec sang-froid. Cette section reprend ses pages de conclusion, puis la thèse générale du cours et la suite du parcours.",
        },
        {
          b: "h",
          t: "Deux positions sur la nature",
        },
        {
          b: "cartes",
          items: [
            { titre: "La nature comme représentation", t: "Une idéologie actuelle de l'environnement tient la nature pour l'idée qu'une société se fait de faits comme le lever du soleil, la couleur de la mer ou la température de l'air. Les sciences de la nature seraient alors les sciences d'une représentation sociale, et l'espace la construction qui lui donne son étendue et sa visibilité. Le changement climatique d'origine humaine lui donne des fondements sérieux." },
            { titre: "L'extériorité de la nature", t: "L'auteur du cours juge cette position très idéaliste. Il admet qu'une part du réel fonctionne indépendamment des sociétés, et il distingue trois ordres de données (voir ci-dessous). Il pose, par principe méthodologique et politique, que la nature est extérieure à la société et que ses représentations sont de pures constructions socio-culturelles, qui ne disent rien du monde et révèlent seulement des rapports de forces internes." },
          ],
        },
        {
          b: "h",
          t: "Trois ordres de données",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le biophysique", t: "Des phénomènes qui fonctionnent indépendamment des sociétés : un tsunami, une éruption, la floraison de printemps déclenchée par la durée du jour (photopériodisme), la transmission du paludisme. Ils existent hors de nous. L'auteur refuse aussi de les idéaliser : la nature « naturelle » produit des tsunamis et ignore les vaccins." },
            { titre: "Le mixte", t: "Des phénomènes qui sont le produit d'interactions entre des forçages naturels et des contrôles humains : le climat actuel, et la plupart des lieux de la surface des terres émergées, très peu étant absolument naturels." },
            { titre: "La représentation", t: "Les jugements de valeur sur la nature : on tient l'edelweiss d'une aire protégée ou l'albatros qui nourrit son petit pour bons ; la tempête ou l'avalanche pour mauvaises. Ces représentations changent (on regarde moins bien un oiseau quand on apprend qu'il pille les nids des autres) et elles touchent à l'identité : qu'est-ce qui est local, qu'est-ce qui est étranger ? Exemple du cours : des ibis africains échappés d'un zoo, devenus nombreux en Bretagne Sud, à la fois signe d'attractivité et espèce invasive." },
          ],
        },
        {
          b: "piege",
          titre: "L'appel à la nature",
          t: "La distinction sert aussi à déjouer un sophisme courant : *c'est naturel, donc c'est bon*. Le tsunami, la maladie, la famine sont naturels et ne sont pas bons ; à l'inverse un vaccin n'a rien de naturel. L'**appel à la nature** passe d'un fait (c'est naturel) à une valeur (c'est bien) sans justification. Ne le confonds pas avec le « sophisme naturaliste » de G. E. Moore, qui consiste à définir le bien par une propriété naturelle.",
        },
        {
          b: "h",
          t: "L'espace comme contenant : un usage de géographe",
        },
        {
          b: "p",
          t: "La notion d'espace comme contenant, qui évoque l'espace absolu des classiques, a ici un sens plus modeste. Elle vient sans doute des récits d'exploration, où l'espace est ce dans quoi on se déplace, et de l'usage ordinaire (l'espace dont on dispose dans un logement). Beaucoup de géographes s'en méfient, par crainte du déterminisme. L'auteur partage la crainte mais garde la notion, parce qu'elle introduit la limite, le gradient, la différenciation spatiale.",
        },
        {
          b: "def",
          titre: "déterminisme géographique",
          t: "Le **déterminisme géographique** (ou déterminisme du milieu) est la thèse que le milieu physique, climat, relief, sol, détermine les sociétés qui y vivent : Montesquieu en esquisse la thèse dans *De l'esprit des lois* (1748, livres XIV à XVII) à propos des climats ; Friedrich Ratzel (*Anthropogéographie*, 1882) lui donne une forme géographique. Le **possibilisme** de Vidal de La Blache, que Lucien Febvre a nommé ainsi, lui répond que le milieu offre des possibilités entre lesquelles les sociétés choisissent.",
        },
        {
          b: "def",
          titre: "couche limite, gradient, flux, bilan",
          t: [
            "Une **couche limite** est une zone de transition entre deux milieux, où se produisent les échanges de matière et d'énergie. Le littoral est la plus simple : un espace liquide d'un côté, une surface terrestre de l'autre, une atmosphère au-dessus, et des interfaces entre les trois.",
            "Un **gradient** est la variation progressive d'une grandeur (température, salinité) selon l'espace ; un **flux** est la quantité de matière ou d'énergie qui traverse une surface par unité de temps ; un **bilan** compare ce qui entre et ce qui sort.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement de l'auteur est le suivant. Le climat est global et se pense à l'échelle du monde, mais il diffère entre la zone intertropicale et les régions polaires : la planète n'est pas homogène à toutes les échelles. On y découpe donc des sous-espaces, des régions naturelles, séparés par des limites.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une couche limite se définit par les deux milieux qu'elle sépare et relie.",
            "On ne peut donc penser une interface sans penser ce qui l'entoure : au moins deux espaces, chacun contenant des matières et des énergies mesurables.",
            "C'est la condition pour penser l'échange, le bilan, les flux.",
            "Donc l'espace conçu comme contenant (divisible en contenants plus petits) a une valeur descriptive, à condition de le débarrasser de son déterminisme et de le recentrer sur l'échange.",
          ],
        },
        {
          b: "p",
          t: "Il ajoute : si l'on tient ces régions pour des découpages biophysiques et si l'on admet que la nature est extérieure à la société, tout déterminisme est inconcevable. Cette dernière inférence est fragile. Que la nature soit extérieure à la société n'exclut nullement qu'elle l'influence : au contraire, ce qui est extérieur peut conditionner ce qui l'entoure, comme le climat conditionne les cultures. Le pas qui mène à « donc pas de déterminisme » n'est pas justifié ; ce que l'auteur peut défendre, c'est qu'un contenant pensé comme lieu d'échange est moins exposé à ce reproche qu'un contenant pensé comme cause.",
        },
        {
          b: "h",
          t: "Voyage, vitesse et espace construit",
        },
        {
          b: "p",
          t: "L'espace est aussi un construit socio-culturel, par les images que nous en avons (la perspective des tableaux, les concepts de la géographie) et par nos manières de le parcourir. Le cours en donne un exemple : au XVIIIe siècle, James Cook mettait plus de six mois pour atteindre la Nouvelle-Zélande (davantage encore lors de sa première expédition : il y arrive en octobre 1769, plus d'un an après son départ de Plymouth), au péril de sa vie et de celle de son équipage ; aujourd'hui on y va en quelques dizaines d'heures, sans rien risquer. La distance n'a pas changé ; ce qu'elle exige, si.",
        },
        {
          b: "p",
          t: "Le débat porte sur le rapport entre l'espace et la vitesse. Une critique de la vitesse, inspirée par des auteurs comme Hartmut Rosa (*Accélération*, 2005 ; trad. fr. 2010), voit dans l'accélération un trait du monde actuel qui fait disparaître les valeurs de la lenteur : l'écoute, le rythme naturel, le contact entre les populations que le tourisme de masse, rapide et enclos dans des espaces séparés, empêcherait. Rosa distingue trois formes d'accélération : technique (transports, communications), du changement social (les institutions, les savoirs, les métiers changent plus vite) et du rythme de vie (on fait plus de choses dans le même temps). Cette critique vise aussi des idéologies de la vitesse, comme le futurisme italien, dont des figures ont été proches du fascisme.",
        },
        {
          b: "p",
          t: "L'auteur du cours souscrit à une critique du stress et de la rentabilité qu'un système libéral impose. Il refuse en revanche que la vitesse mène à la catastrophe : elle donne une liberté de mouvement, et le temps gagné peut être employé à sa guise. Il y voit même un avantage pour penser l'espace comme une collection de lieux dignes, mais non tous également intéressants. Mais il avoue la contrepartie : cette vue est subjective, et elle peut fabriquer de l'exclusion sous le déguisement de la différence subjective. Il en tire qu'il faut parfois définir son identité hors de tout lieu et de toute appartenance. C'est une position d'auteur, discutable, que le chapitre n'adopte pas.",
        },
        {
          b: "h",
          t: "Le calcul, l'espace et le déterminisme",
        },
        {
          b: "p",
          t: "Le cours annonce une idée générale qui traversera ses chapitres suivants. L'espace calculé, celui de la perspective et de la géométrie, donne des représentations exactes qui n'ont d'autre limite que celle du calcul. Comme le calcul paraît sans limite, on est tenté de croire qu'une représentation mathématique du réel peut tout décrire et tout expliquer : d'où un déterminisme absolu, de nature numérique.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "p : tout est mesurable ; q : tout est calculable à l'avance ; r : tout est déterminé. Prémisses : si tout est mesurable alors tout est calculable à l'avance ; si tout est calculable à l'avance alors tout est déterminé ; or tout est mesurable (hypothèse).",
        },
        {
          b: "p",
          t: "La forme est valide : la discussion porte sur les prémisses. Le cours annonce que les calculs de navigation (longitudes, remontée au vent) en montreront les limites. On peut dès maintenant en nommer deux. D'abord, mesurer n'est pas prévoir : avec une mesure finie et imprécise, de petites erreurs peuvent s'amplifier au point d'interdire toute prévision à long terme (Poincaré, problème des trois corps, 1890 ; Lorenz, 1963). Ensuite, passer du « calculable » au « déterminé » suppose un monde régi par des lois, ce qu'un monde de hasard pourrait mettre en défaut.",
        },
        {
          b: "histoire",
          titre: "Laplace et Leibniz",
          t: "Pierre-Simon de Laplace formule en 1814, dans l'*Essai philosophique sur les probabilités*, le déterminisme intégral : une intelligence qui connaîtrait, à un instant, toutes les forces et toutes les positions pourrait prévoir l'avenir comme elle voit le passé (on parle depuis du « démon de Laplace »). Leibniz (1646-1716) professait, avant lui, une détermination universelle par la raison suffisante, mais en refusant d'en faire une nécessité absolue : voir « Finalité, ordre du monde et théodicée ».",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "Le déterminisme universel pose à la théologie la question de la liberté et de la responsabilité, qui est celle du *qadar* et de l'acquisition (*kasb*) : voir « La théorie de l'action humaine de Rāzī », « Al-Ījī : kasb, motif et responsabilité » et « Contrainte et choix : positions et débats ottomans ». La question physique (tout est-il calculable ?) et la question théologique (Dieu détermine-t-Il tout ?) ne se recouvrent pas, mais la première éclaire la seconde : un déterminisme de la nature n'est pas par lui-même une doctrine de la prédestination.",
        },
        {
          b: "h",
          t: "La suite du parcours",
        },
        {
          b: "p",
          t: "Ce chapitre s'arrête à Lucrèce. Les auteurs et thèmes que le cours annonce pour la suite sont traités dans les chapitres suivants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Du cosmos médiéval à Newton et Leibniz »", t: "Le thomisme et la condamnation de 1277, Léonard de Vinci, l'univers infini, Descartes, Spinoza, Newton (espace absolu), Leibniz (espace relationnel)." },
            { titre: "« Espace et temps de Hegel à Deleuze »", t: "Hegel, Humboldt, Darwin et Wallace, Bergson, puis Deleuze (lisse et strié, rhizome), Derrida (errance, différance), Lyotard (espace postmoderne), Gargani, Sloterdijk, Widder." },
            { titre: "« Espace, sens et différence : Lyotard, Deleuze, Derrida, Lacan, Foucault »", t: "L'espace comme corps, désir, pli, agencement et différance chez les philosophes de la postmodernité." },
            { titre: "« L'espace dans les arts »", t: "Duchamp, Beuys, Smithson et les arts plastiques contemporains, qui répondent à ces questions par des œuvres." },
          ],
        },
        {
          b: "p",
          t: "Le plan du cours annonce aussi Hume et Kant : pour la forme *a priori* de l'espace chez Kant, voir le chapitre « Les sources du savoir : perception, raison, a priori et innéité », du domaine « Philosophie de la connaissance ».",
        },
        {
          b: "h",
          t: "Pour aller plus loin",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'espace, histoire générale et épistémologie", t: "Max Jammer, *Concepts of Space* (1re éd. 1954 avec une préface d'Einstein ; 3e éd. 1993 ; trad. fr. *Concepts d'espace*, Vrin, 2008) ; John Pickles, *A History of Spaces* (2004) ; Mike Crang et Nigel Thrift (dir.), *Thinking Space* (2000) ; Robert Inkpen, *Science, Philosophy and Physical Geography* (2005) ; Paul Feyerabend, *Contre la méthode* (1975) ; Bernard Williams, *Truth and Truthfulness* (2002) ; Gilbert Hottois, *Philosophie des sciences, philosophie des techniques* ; Deleuze et Guattari, *Mille plateaux* (1980) ; et les géographes Jacques Lévy, Michel Lussault, Augustin Berque, avec Besse (*L'Espace de l'âge classique*) et Wollan sur Heidegger." },
            { titre: "L'Antiquité", t: "Aristote, *Physique*, trad. P. Pellegrin (Flammarion, 2000) ; Lucrèce, *De la nature* ; *Penseurs grecs avant Socrate* (Garnier-Flammarion) ; Carlo Rovelli, *Anaximandre de Milet* (2009) ; Tony Lévy, *Figures de l'infini* (1987) ; Monique Canto-Sperber (dir.), *Philosophie grecque* (1998). Déjà cités plus haut : Vernant, Serres, Glacken, Orrieux et Schmitt-Pantel." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois ordres de données : le biophysique (indépendant des sociétés), le mixte (le climat), la représentation (jugements de valeur sur la nature) ; l'appel à la nature est un sophisme.",
            "Le contenant du géographe introduit limite, gradient, échange ; il doit être débarrassé du déterminisme. « Nature extérieure donc pas de déterminisme » n'est pas démontré.",
            "Vitesse et espace : trois formes d'accélération (Rosa) ; la critique de la vitesse et sa défense sont deux positions.",
            "Le déterminisme calculatoire : argument valide, mais mesurer n'est pas prévoir.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ─────────────── niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["sens"],
      type: "qcm",
      question: "Dans quel énoncé le mot « espace » prend-il le sens de *forme*, au sens du cours ?",
      options: [
        o("« Il cherche un espace vert dans son quartier. »", "C'est le sens d'habitat : un milieu qu'on occupe et qu'on aménage."),
        o("« La salle fait quarante mètres carrés. »", "C'est le sens de calcul : une étendue mesurée."),
        o("« Cette carte figure la côte et ses îles. »", "C'est le sens de représentation : une image de l'espace."),
        o("« Pour Kant, nous ne percevons rien que dans l'espace, cadre antérieur à toute expérience. »", "C'est le sens de forme : le cadre *a priori* de l'intuition externe.", true),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["definition"],
      type: "qcm",
      question: "Selon Bourdieu, que fait l'espace physique d'une société hiérarchisée ?",
      options: [
        o("Il inscrit durablement les distances sociales, sous une forme déformée que la naturalisation rend moins visible.", "C'est la thèse : l'inscription durable des réalités sociales dans le monde naturel leur donne l'air d'être de nature.", true),
        o("Il reste neutre : la hiérarchie n'existe que dans les esprits.", "Bourdieu soutient l'inverse : l'espace exprime les distances sociales."),
        o("Il abolit les distances sociales en rapprochant les groupes.", "Aucun texte de Bourdieu ne dit cela : l'espace traduit les écarts."),
        o("Il reflète exactement la hiérarchie sociale, sans la déformer ni la masquer.", "Il l'exprime sous une forme *plus ou moins déformée et surtout masquée* par la naturalisation."),
      ],
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["grecs"],
      type: "vraifaux",
      affirmation: "Sur une Terre sphérique, la surface possède un point central.",
      juste: false,
      pourquoi: "Le centre d'une sphère est à l'intérieur, à égale distance de tous les points de la surface ; aucun point de la surface n'est privilégié. Le « nombril du monde » des Grecs est un centre idéologique (religieux, politique), non géométrique.",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["infini"],
      type: "vraifaux",
      affirmation: "Pour Aristote, l'infini existe en puissance (une suite qu'on peut toujours poursuivre), mais pas en acte (une totalité infinie achevée).",
      juste: true,
      pourquoi: "C'est la distinction centrale de *Physique* III : division et addition sans terme, jamais une infinité accomplie.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["atomisme"],
      type: "qcm",
      question: "Quels sont, pour Leucippe et Démocrite, les deux principes des choses ?",
      options: [
        o("La forme et la matière", "C'est le couple d'Aristote, non celui des atomistes."),
        o("Les atomes et le vide", "Pour eux, le plein (les atomes) et le vide existent l'un comme l'autre ; le vide rend le mouvement possible.", true),
        o("Le fini et l'infini", "Les pythagoriciens opposent la limite et l'illimité ; ce n'est pas le couple atomiste."),
        o("Le feu et l'eau", "Ce sont des principes de philosophes de la nature plus anciens, non des atomistes."),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["nature-societe"],
      type: "qcm",
      question: "Dans le classement du cours, à quel ordre de données appartient « la valeur donnée à l'edelweiss d'une aire protégée » ?",
      options: [
        o("À un phénomène biophysique indépendant des sociétés", "La plante existe sans nous ; la *valeur* qu'on lui prête, non."),
        o("À un phénomène mixte, fruit de forçages naturels et humains", "Le climat est mixte ; une valeur est un jugement, pas un phénomène physique."),
        o("À une représentation culturelle", "C'est un jugement de valeur sur un phénomène naturel, variable selon les sociétés et les époques.", true),
        o("À une loi de la nature", "Une valeur esthétique ou morale n'est pas une loi physique."),
      ],
    },
    // ─────────────── niveau 2
    {
      id: "e7",
      niveau: 2,
      notions: ["sens"],
      type: "qcm",
      question: "Selon Deleuze (cours de 1978), pourquoi l'espace est-il, dans la philosophie classique, « l'autre de la pensée » ?",
      options: [
        o("Parce que la substance pensante est inétendue alors que le corps auquel elle est unie est étendu : l'étendue limite la pensée finie.", "C'est l'argument : la pensée est l'attribut d'une substance inétendue, mais finie, c'est-à-dire unie à un corps étendu.", true),
        o("Parce que la pensée est une propriété de la matière étendue.", "C'est une thèse matérialiste : elle n'oppose pas la pensée à l'espace."),
        o("Parce que l'espace n'est qu'une illusion de l'imagination.", "Il n'est pas question d'illusion : l'espace est la substance étendue, pôle opposé de la pensée."),
        o("Parce que Dieu seul est dans l'espace.", "Au contraire, l'argument porte sur le corps, non sur Dieu."),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["echelles"],
      type: "qcm",
      question: "« Ce quartier, à dix minutes de chez moi, m'est aussi étranger qu'un autre pays. » De quelle échelle relève surtout cette phrase ?",
      options: [
        o("Contextuelle", "Les dix minutes sont une distance-temps, mais ce n'est pas ce que la phrase affirme : elle ne situe pas le quartier par une métrique."),
        o("Référentielle", "Elle compare culturellement ce que je perçois en deux lieux : l'étrangeté ressentie, non la distance mesurée.", true),
        o("Ni l'une ni l'autre : l'échelle ne concerne que les cartes", "Il s'agit de deux manières de dire la distance, non de l'échelle cartographique."),
        o("Les deux, à égalité", "La phrase tire son sens de l'étrangeté ; la durée n'est qu'un détail."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["paradigmes"],
      type: "nombre",
      question: "Un bloc de 12 kg reste en équilibre sur une pente de 30°. Quelle force de retenue (en kilogrammes-force) le frottement doit-il exercer ?",
      reponse: 6,
      pourquoi: "La composante du poids parallèle à la pente est P sin α = 12 × sin 30° = 12 × 0,5 = 6 kilogrammes-force.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["fils"],
      type: "qcm",
      question: "Que signifie « isotrope » à propos de l'espace ?",
      options: [
        o("Qui a les mêmes propriétés dans toutes les directions", "Aucune direction n'y est privilégiée.", true),
        o("Qui a les mêmes propriétés en tous les lieux", "C'est l'homogénéité ; elle ne se confond pas avec l'isotropie."),
        o("Qui n'a aucune limite", "C'est l'infinité, une autre propriété."),
        o("Qui ne contient aucune matière", "C'est le vide, sans rapport avec la définition."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["eleates"],
      type: "validite",
      consigne: "Lettres : p = « il y a du vide », q = « il y a du mouvement ». Argument des éléates : le mouvement exige du vide ; or il n'y a pas de vide ; donc il n'y a pas de mouvement.",
      premisses: ["q → p", "¬p"],
      conclusion: "¬q",
      explication: "L'argument est valide (*modus tollens*) : la discussion porte donc sur les prémisses, qu'Aristote, les atomistes et les éléates ne gardent pas ensemble.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["mouvement"],
      type: "nombre",
      question: "Aristote distingue quatre changements (substance, qualité, quantité, lieu). Combien sont des mouvements (*kinèseis*) au sens strict ?",
      reponse: 3,
      pourquoi: "Seuls les changements de qualité, de quantité et de lieu sont des mouvements au sens strict ; le changement de substance (génération et corruption) en est exclu (*Physique*, V, 1-2).",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["lucrece-vide"],
      type: "formaliser",
      phrase: "S'il n'y avait pas de vide, il n'y aurait pas de mouvement.",
      dictionnaire: { p: "Il y a du vide", q: "Il y a du mouvement" },
      attendue: "¬p → ¬q",
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["clinamen"],
      type: "qcm",
      question: "Quelle est la fonction du clinamen chez Épicure et Lucrèce ?",
      options: [
        o("Provoquer une légère déviation des atomes qui rend possibles leurs rencontres, donc la formation des corps, et rompre la nécessité", "Sans déviation, les atomes tomberaient en parallèle sans jamais se rencontrer ; le clinamen est aussi la source de la liberté.", true),
        o("Prouver que le vide est impossible", "Le clinamen suppose le vide : les atomes y tombent."),
        o("Fixer le lieu naturel de chaque atome", "La doctrine des lieux naturels est d'Aristote, non d'Épicure."),
        o("Mesurer la vitesse de chute des atomes lourds", "Tous les atomes tombent à même vitesse dans le vide ; le clinamen ne mesure rien."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["calcul"],
      type: "validite",
      consigne: "Lettres : p = « tout est mesurable », q = « tout est calculable à l'avance », r = « tout est déterminé ». On ne juge pas ici la vérité des prémisses, seulement la forme.",
      premisses: ["p → q", "q → r", "p"],
      conclusion: "r",
      explication: "La forme est valide (deux *modus ponens* enchaînés). Si l'on conteste la conclusion, c'est une prémisse qu'il faut attaquer, par exemple « mesurable ⇒ calculable à l'avance ».",
    },
    // ─────────────── niveau 3
    {
      id: "e16",
      niveau: 3,
      notions: ["definition"],
      type: "qcm",
      question: "Que reproche-t-on au « spatialisme » en géographie ?",
      options: [
        o("De faire croire que l'espace agirait de lui-même sur les sociétés, c'est-à-dire de réintroduire un déterminisme spatial", "Le spatialisme prête à l'espace des propriétés qui influenceraient ce qu'on étudie.", true),
        o("De nier que l'espace existe", "Le reproche vise l'excès inverse : trop de pouvoir donné à l'espace."),
        o("De refuser les cartes", "Il n'a aucun rapport avec l'usage des cartes."),
        o("De mesurer les distances en temps plutôt qu'en kilomètres", "Les distances-temps sont une métrique contextuelle ordinaire."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["echelles"],
      type: "qcm",
      question: "Pour le niveau de la mer, la question « où placer le zéro des altitudes ? » relève de quelle sorte de question ?",
      options: [
        o("Du fait (où est la mer ?)", "Constater où est l'eau est empirique ; fixer un zéro ne l'est pas."),
        o("De l'apparence (comment la voit-on ?)", "L'apparence concerne ce qu'on perçoit, par exemple l'horizon."),
        o("De la science : une convention de mesure", "On choisit un niveau moyen en un lieu et pour une période : c'est une décision de mesure, en partie arbitraire.", true),
        o("D'aucune : le zéro est une donnée naturelle", "Il n'y a pas de zéro naturel du niveau de la mer ; le niveau varie avec les marées et les années."),
      ],
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["paradigmes"],
      type: "qcm",
      question: "Une pierre lâchée du haut du mât d'un navire en marche tombe au pied du mât. Que montre cette chute, selon l'analyse de Feyerabend ?",
      options: [
        o("Qu'il n'y a pas de mouvement relatif entre le point de départ et le point d'arrivée : rien n'est dit du mouvement absolu du navire", "La chute prédit l'absence de mouvement relatif ; elle ne tranche pas entre repos et mouvement uniforme.", true),
        o("Que le navire est immobile", "Elle est aussi observée sur un navire en marche."),
        o("Que la pierre ne tombe pas en ligne droite", "Dans le référentiel du navire, elle tombe en ligne droite."),
        o("Que le mouvement absolu se mesure par la chute", "C'est ce que la chute ne peut pas établir."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["grecs"],
      type: "qcm",
      question: "Pourquoi les Grecs peuvent-ils tenir leur cité pour centre du monde et la Terre pour sphérique sans y voir de contradiction ?",
      options: [
        o("Les deux affirmations relèvent de registres distincts : l'une est idéologique et politique, l'autre scientifique et mesurable", "Un centre idéologique n'est pas un centre géométrique ; chacun répond à une autre fonction.", true),
        o("Parce qu'ils ignoraient que la Terre est sphérique", "Dès avant Aristote, la sphéricité est soutenue par des arguments d'observation."),
        o("Parce que Delphes est géométriquement au centre de la sphère terrestre", "Le centre d'une sphère est à l'intérieur, non sur sa surface."),
        o("Parce que Platon a démontré qu'il y a un centre à la surface", "Aucune démonstration de ce genre n'existe."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["eleates"],
      type: "qcm",
      question: "Dans le *Timée* de Platon, qu'est la *khôra* ?",
      options: [
        o("Une Forme intelligible, toujours identique à elle-même", "Les Formes sont le premier genre ; la *khôra* en est distincte."),
        o("Un réceptacle sans qualité propre, qui accueille les images des Formes", "Troisième genre, nourrice du devenir, semblable à la base inodore d'un parfum.", true),
        o("La limite intérieure du corps qui enveloppe", "C'est la définition d'Aristote, qui critique justement Platon."),
        o("Un corps sensible particulier, comme la terre ou le feu", "Elle n'est aucun corps : elle les reçoit."),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["mouvement"],
      type: "qcm",
      question: "Quelle est la définition aristotélicienne du mouvement ?",
      options: [
        o("L'acte de ce qui est en puissance, en tant que tel", "C'est l'entéléchie de l'étant en puissance tant qu'il est encore en puissance.", true),
        o("Le nombre du temps selon l'avant et l'après", "C'est une définition inversée : le temps est le nombre du mouvement."),
        o("Le passage d'un lieu à un autre sans cause", "Cette définition limite le mouvement au lieu, et nie qu'il ait une cause."),
        o("L'Idée du changement, subsistante par elle-même", "Aristote refuse précisément de faire du mouvement une Idée."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["lieu-vide"],
      type: "validite",
      consigne: "Lettres : p = « il y a du vide », q = « dans le vide, les corps lourds et légers tombent à même vitesse ». Aristote tient q pour absurde : si le vide existait, alors q ; or non-q ; donc il n'y a pas de vide.",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "L'argument est valide (*modus tollens*). Sa force dépend de la prémisse « non-q » : elle repose sur la dynamique d'Aristote, que Galilée et l'expérience de la Lune (1971) ont réfutée.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["lieu-vide"],
      type: "vraifaux",
      affirmation: "Le cosmos d'Aristote est isotrope : aucune direction n'y est privilégiée.",
      juste: false,
      pourquoi: "Chaque corps simple a un lieu naturel : la terre tend vers le centre, le feu vers la périphérie. Haut et bas sont des directions privilégiées ; l'espace aristotélicien n'est pas isotrope. C'est même ce que le vide, sans direction privilégiée, détruirait.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["lucrece-vide"],
      type: "validite",
      consigne: "Lettres : p = « l'univers a une limite », q = « un javelot lancé vers cette limite la traverse », r = « il est arrêté ». Si l'univers a une limite, le javelot la traverse ou est arrêté ; s'il la traverse, il y a un au-delà, donc ce n'était pas une limite ; s'il est arrêté, aussi.",
      premisses: ["p → (q ∨ r)", "q → ¬p", "r → ¬p"],
      conclusion: "¬p",
      explication: "L'argument est valide : on suppose p, on obtient q ou r, et chacune conduit à ¬p. Il reste conditionné à l'idée qu'un bord serait un bord *dans* un espace plus vaste ; un espace fini sans bord y échappe.",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["lucrece-vide"],
      type: "vraifaux",
      affirmation: "Lucrèce établit l'existence du vide par l'exemple du vent invisible.",
      juste: false,
      pourquoi: "Le vent illustre l'existence de corps invisibles (livre I). Le vide est établi par le mouvement, la porosité des corps et la différence de poids à volume égal.",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["clinamen"],
      type: "vraifaux",
      affirmation: "Pour Épicure, dans le vide, les atomes lourds tombent plus vite que les atomes légers.",
      juste: false,
      pourquoi: "Sans résistance du milieu, tous tombent à même vitesse. Épicure accepte donc ce qu'Aristote jugeait absurde ; le clinamen est précisément ce qui permet des rencontres malgré cette chute parallèle.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["methode"],
      type: "nombre",
      question: "Dans l'analyse que le cours fait du passage de Lucrèce sur l'embouchure du Nil, combien des quatre causes d'Aristote retrouve-t-on ?",
      reponse: 3,
      pourquoi: "On y trouve la cause matérielle (le sable), la cause formelle (la digue ou le banc) et la cause efficiente (vagues, vents, courant). Il manque la cause finale, ce qui correspond à l'anti-finalisme de Lucrèce.",
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["methode"],
      type: "qcm",
      question: "Quel rôle jouent les observations (vent, usure, eau, crue du Nil) dans le *De rerum natura* ?",
      options: [
        o("Elles illustrent et confirment une thèse posée d'abord ; il ne s'agit pas d'une méthode expérimentale", "Le parti pris philosophique précède l'observation, qui sert de preuve par illustration.", true),
        o("Elles sont des expériences contrôlées qui réfutent les éléates", "Lucrèce n'a pas de méthode expérimentale au sens moderne."),
        o("Elles remplacent toute théorie des atomes", "Elles sont justement mises au service de cette théorie."),
        o("Elles prouvent l'existence d'une cause finale", "Lucrèce est anti-finaliste ; l'observation y sert l'explication mécanique."),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["calcul"],
      type: "validite",
      consigne: "Mêmes lettres que précédemment : p = « tout est mesurable », q = « tout est calculable à l'avance », r = « tout est déterminé ». Peut-on conclure p à partir de p → q, q → r et r ?",
      premisses: ["p → q", "q → r", "r"],
      conclusion: "p",
      explication: "L'argument n'est pas valide (affirmation du conséquent) : tout peut être déterminé sans être mesurable ni calculable. Contre-modèle : p faux, q faux, r vrai.",
    },
    // ─────────────── niveau 4
    {
      id: "e30",
      niveau: 4,
      notions: ["fils"],
      type: "qcm",
      question: "On lit : « Si l'espace se déduit du mouvement et des relations entre corps, alors la vérité varie d'un lieu à l'autre. » Que penser de cette inférence ?",
      options: [
        o("Elle n'est pas démontrée : le relationnisme porte sur ce qu'est l'espace, non sur le statut de la vérité", "On peut défendre un espace relationnel et des vérités universelles : Leibniz l'a fait.", true),
        o("Elle est une conséquence logique immédiate", "Aucune règle de logique ne passe d'une thèse sur l'espace à une thèse sur la vérité."),
        o("Elle est démentie par Leibniz, qui était absolutiste", "Leibniz était relationniste, non absolutiste."),
        o("Elle prouve que l'espace est un contenant", "Elle suppose au contraire que l'espace se déduit du mouvement."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["eleates"],
      type: "qcm",
      question: "Trois énoncés : (A) tout mouvement exige du vide ; (B) il y a du mouvement ; (C) il n'y a pas de vide. Ils sont incompatibles. Lequel Aristote rejette-t-il ?",
      options: [
        o("(A) : le mouvement n'exige pas de vide, car les corps se remplacent les uns les autres", "Aristote garde (B) et (C), et nie (A) : c'est l'antipéristase.", true),
        o("(B) : le mouvement n'existe pas", "C'est le choix des éléates."),
        o("(C) : le vide existe", "C'est le choix des atomistes."),
        o("Aucun : ils sont compatibles", "Les trois ensemble sont contradictoires : A et B donnent le vide, C le nie."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["mouvement"],
      type: "qcm",
      question: "Lequel de ces changements n'est pas un mouvement (*kinèsis*) au sens strict chez Aristote ?",
      options: [
        o("Le feu qui se change en fumée", "C'est un changement de substance (génération et corruption), exclu des mouvements au sens strict.", true),
        o("Le malade qui guérit", "C'est un changement de qualité : une altération, donc un mouvement."),
        o("Le petit âne qui grandit", "C'est un changement de quantité : croissance, donc un mouvement."),
        o("La pierre qui tombe", "C'est un changement de lieu : le mouvement local."),
      ],
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["infini"],
      type: "qcm",
      question: "Que veut dire, chez Aristote, qu'un infini existe « en puissance » ?",
      options: [
        o("Qu'on peut toujours poursuivre la division ou l'addition sans jamais atteindre une totalité infinie achevée", "L'infini est un processus inachevé, comme un jour ou une série de jeux.", true),
        o("Qu'une totalité infinie existe déjà, cachée, et se réalisera un jour", "Ce serait un infini en acte futur, que la définition exclut."),
        o("Qu'un corps infini pourra un jour exister", "Aristote nie qu'un corps infini puisse exister."),
        o("Que l'infini est impossible à penser", "Aristote le pense : il distingue précisément deux manières."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["lieu-vide"],
      type: "validite",
      consigne: "Lettres : p = « il y a du vide », q = « tous les corps tombent à même vitesse ». On raisonne : si le vide existait, tous les corps tomberaient à même vitesse ; or, dans un tube vidé, tous les corps tombent à même vitesse ; donc le vide existe. Valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "L'argument n'est pas valide (affirmation du conséquent) : q peut être vrai sans p, par exemple si le milieu est assez ténu. Contre-modèle : p faux, q vrai.",
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["atomisme"],
      type: "qcm",
      question: "Pourquoi, d'après la *Lettre à Hérodote*, le vide d'Épicure ne peut-il être infini avec un nombre fini de corps ?",
      options: [
        o("Les corps se disperseraient dans le vide sans rien pour les retenir ni les faire se rencontrer", "Dans un vide infini, un nombre fini de corps serait emporté et dispersé : il faut des corps en nombre infini.", true),
        o("Parce que le vide serait alors un corps", "Le vide est par définition privé de corps."),
        o("Parce qu'Aristote l'a démontré", "Aristote rejette tout vide ; l'argument est interne à la doctrine épicurienne."),
        o("Parce que le vide ne peut contenir plus d'atomes que de lieux", "L'argument porte sur la dispersion, non sur un compte de lieux."),
      ],
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["nature-societe"],
      type: "qcm",
      question: "« La nature est extérieure à la société, donc aucun déterminisme n'est concevable. » Que penser de cette inférence ?",
      options: [
        o("Elle est fragile : une réalité extérieure peut influencer ce qu'elle entoure", "L'extériorité n'exclut pas l'influence ; le climat est extérieur aux sociétés et les conditionne.", true),
        o("Elle est une conséquence immédiate de la définition de l'extériorité", "Rien dans « être extérieur » n'interdit d'agir."),
        o("Elle prouve le possibilisme de Vidal de La Blache", "Le possibilisme est une autre thèse, qui affirme des choix possibles dans un milieu."),
        o("Elle est le principe du déterminisme géographique", "Au contraire, ce dernier tire une influence de l'extérieur, il ne la nie pas."),
      ],
    },
    // ─────────────── niveau 5
    {
      id: "e37",
      niveau: 5,
      notions: ["clinamen"],
      type: "qcm",
      question: "Aristote tient pour absurde que, dans un vide, un corps lourd et un corps léger tombent à même vitesse. Comment Épicure répond-il à cet argument ?",
      options: [
        o("En admettant la conséquence : dans le vide, tous les atomes vont à même vitesse, et il n'y a là rien d'absurde", "Même conditionnelle, autre conclusion : Aristote nie la conséquence et rejette le vide, Épicure admet le vide et accepte la conséquence.", true),
        o("En niant l'existence du vide", "C'est la conclusion d'Aristote, non la réponse d'Épicure."),
        o("En soutenant que les atomes lourds tombent plus vite que les légers", "Épicure affirme l'égalité des vitesses (*Lettre à Hérodote*, 61)."),
        o("En adoptant l'antipéristase d'Aristote", "L'antipéristase est la thèse d'Aristote, rejetée par les épicuriens."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["calcul"],
      type: "qcm",
      question: "L'argument « tout est mesurable ; le mesurable est calculable à l'avance ; donc tout est déterminé » a une forme valide. Où se situe son point faible ?",
      options: [
        o("Dans la prémisse « mesurable donc calculable à l'avance » : mesurer n'est pas prévoir, car de petites erreurs peuvent s'amplifier", "La mesure finie et imprécise ne suffit pas toujours à la prévision à long terme (Poincaré, Lorenz).", true),
        o("Dans sa forme, qui n'est pas valide", "Sa forme est valide : deux *modus ponens* enchaînés."),
        o("Dans le fait de parler d'espace", "L'espace n'est pas en cause ; l'argument concerne la mesure."),
        o("Dans une prémisse que Laplace aurait rejetée", "Laplace formule précisément le déterminisme intégral."),
      ],
    },
  ],
};
