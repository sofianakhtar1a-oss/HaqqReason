import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const espaceClassique: Chapitre = {
  id: "espace-classique",
  titre: "Du cosmos médiéval à Newton et Leibniz",
  resume:
    "Cosmographies médiévales et voyage, moteur immobile et condamnation de 1277, impetus de Buridan, révolution astronomique (Ptolémée, Copernic, Tycho, Kepler, Galilée), univers infini (Cues, Bruno, Kepler), étendue cartésienne sans vide, espace absolu de Newton, espace relationnel de Leibniz et correspondance avec Clarke, Hume et Kant.",
  notions: [
    { id: "cosmos", nom: "Le cosmos aristotélicien : éléments, lieux naturels, monde sublunaire et éther" },
    { id: "geographie", nom: "Géographie sacrée : carte en T, centre, verticalité, valeur du voyage" },
    { id: "moteur", nom: "Le moteur immobile et la place de Dieu (Aristote, Averroès, Thomas d'Aquin)" },
    { id: "condamnation", nom: "La condamnation de 1277 et la toute-puissance divine" },
    { id: "impetus", nom: "Ockham, Buridan, Albert de Saxe : le mouvement et la Terre mesurés" },
    { id: "astronomie", nom: "Modèles astronomiques : deux sphères, épicycle, équant, Copernic, Tycho" },
    { id: "revolution", nom: "Tycho, Kepler, Galilée, Newton : les étapes de la révolution astronomique" },
    { id: "infini", nom: "L'univers infini : Nicolas de Cues, Bruno, Kepler, Galilée" },
    { id: "etendue", nom: "Descartes : étendue, espace et lieu, pas de vide, mouvement par contact" },
    { id: "lois", nom: "Dieu, lois de la nature et vérités éternelles (Descartes, Spinoza, Leibniz, ʿāda)" },
    { id: "newton", nom: "Newton : espace et temps absolus, critique de Descartes, mesure" },
    { id: "leibniz", nom: "Leibniz : l'espace comme ordre ; raison suffisante et indiscernables" },
    { id: "clarke", nom: "La correspondance Leibniz-Clarke : sensorium, horloge, mouvement absolu" },
    { id: "hume-kant", nom: "Hume et Kant : l'espace dans l'esprit" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "cosmos-medieval",
      titre: "La Terre, le ciel et le voyage au Moyen Âge",
      blocs: [
        {
          b: "p",
          t: "Pour un lecteur d'aujourd'hui, l'espace est un vaste contenant vide, partout semblable à lui-même, où les choses se placent comme on pose des objets sur une table. Cette idée est le résultat d'une longue histoire, que ce chapitre suit de l'Antiquité tardive aux Lumières. Pour un lettré du Moyen Âge, il n'en va pas ainsi : l'espace est **ordonné**. Il y a un haut et un bas qui ne sont pas des directions arbitraires, un centre qui vaut plus ou moins que la périphérie, des lieux où chaque chose « se sent chez elle ». Le chapitre précédent du domaine (« L'espace : une problématique, de la Grèce à Lucrèce ») a laissé Aristote devant la question du lieu et du vide ; nous reprenons ici avec le monde qu'il a légué.",
        },
        { b: "h", t: "Le cosmos aristotélicien et ptoléméen" },
        {
          b: "def",
          titre: "cosmos aristotélo-ptoléméen",
          t: [
            "Aristote (*Du ciel*, vers 350 avant notre ère) décrit un monde **clos, fini et hiérarchisé**. Au centre, immobile, la Terre ; autour d'elle, des sphères concentriques emportent la Lune, le Soleil, les planètes, puis les étoiles. Au-delà de la dernière sphère, il n'y a ni lieu, ni vide, ni temps : *rien*.",
            "Deux régions s'opposent. Le monde **sublunaire** (sous la sphère de la Lune) est celui du changement, de la naissance et de la corruption, formé des quatre éléments. Le monde **supralunaire** est fait d'**éther**, un cinquième élément, matière parfaite, ni lourde ni légère, incorruptible, dont le mouvement naturel est circulaire. Ptolémée (*Almageste*, vers 150) fournit à ce cadre physique l'outillage mathématique qui calcule les positions des astres ; on parle pour cela de système aristotélo-ptoléméen. Les procédés de calcul sont exposés plus bas, dans la section sur la révolution astronomique.",
          ],
        },
        {
          b: "def",
          titre: "lieu naturel",
          t: "Chaque élément a un **lieu naturel** vers lequel il tend quand on l'en écarte : la terre vers le centre du monde, l'eau juste au-dessus, puis l'air, puis le feu vers la périphérie sublunaire. La **pesanteur** n'est donc pas, à ce stade, une force qui attire : c'est la tendance d'un corps lourd à rejoindre son lieu naturel. Elle fournit même un argument de la rotondité : tout retombant vers le centre, la Terre forme une masse arrondie autour de lui. Un manuscrit médiéval conservé à Rennes, copié et enluminé par Thomas de Maubeuge et étudié par Sophie Cassagnes-Brouquet (2003), l'illustre : Terre ronde dans un univers limité, la chute des corps en étant, d'après l'interprétation proposée, la preuve.",
        },
        {
          b: "p",
          t: "Cette physique repose sur une chimie qualitative que le Moyen Âge reçoit d'Aristote. Chaque élément est un couple de **qualités** : une qualité propre et une qualité qu'il partage avec un autre élément.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Terre", t: "Froide et sèche. Elle partage le froid avec l'eau." },
            { titre: "Eau", t: "Froide et humide. Elle partage l'humide avec l'air." },
            { titre: "Air", t: "Chaud et humide. Il partage le chaud avec le feu." },
            { titre: "Feu", t: "Chaud et sec. Il partage le sec avec la terre ; en changeant une seule qualité, un élément se transforme en un voisin." },
          ],
        },
        {
          b: "histoire",
          titre: "Honorius d'Autun : une cosmographie théologique",
          t: "Au début du XIIe siècle, Honorius d'Autun donne dans son *Imago mundi* une image du monde qui reprend ces éléments et qualités, découpe la Terre en cinq zones (deux froides aux extrémités, une brûlante à l'équateur, deux tempérées) et place Jérusalem au centre des terres habitées, à défaut du centre du monde. La suite des zones se trouve déjà chez les auteurs antiques ; la nouveauté est de les lire en théologien. Jean-Marc Besse (2003) rappelle qu'il est anachronique d'y voir de la géographie : ces discours sur la Terre sont d'abord des discours sur l'ordre sacré du monde. Les mesures que la tradition prête à Honorius (circonférence en stades) ne sont pas à retenir sans vérification.",
        },
        { b: "h", t: "La Terre ronde : un savoir des lettrés" },
        {
          b: "p",
          t: "Il circule l'idée que le Moyen Âge aurait cru la Terre plate. C'est une légende tenace, de formation tardive. Ératosthène (IIIe siècle avant notre ère) avait mesuré la circonférence terrestre en comparant l'ombre d'un même bâton à Syène et à Alexandrie ; Aristote tirait la rondeur de la forme de l'ombre de la Terre sur la Lune lors des éclipses et du changement des étoiles visibles selon la latitude ; Ptolémée la tenait pour acquise. Au Moyen Âge, Bède le Vénérable (VIIIe siècle), Sacrobosco dans son *De sphaera* (vers 1230, manuel de l'université pendant des siècles) et Thomas d'Aquin l'admettent. Ce qui se discute, ce sont d'autres questions : l'existence d'une terre habitée de l'autre côté (les antipodes), et la part de l'eau.",
        },
        {
          b: "piege",
          titre: "« Au Moyen Âge, on croyait la Terre plate »",
          t: "C'est faux pour les lettrés. Quand une image médiévale montre la Terre comme un disque ou une carte à plat, elle ne donne pas une thèse de physique : elle ordonne les lieux selon leur valeur sacrée. Une carte à plat peut très bien représenter une Terre dont on sait qu'elle est ronde, comme nos planisphères. L'orbe que tiennent les souverains (sphère surmontée d'une croix) dit la domination du monde, non un résultat de cosmographie. La légende de la Terre plate est surtout une invention des polémiques des XVIIIe et XIXe siècles.",
        },
        {
          b: "p",
          t: "Une remarque d'épistémologie, à ce propos. Une mesure faite en un seul lieu ne donne pas la forme de la Terre ; il faut **comparer deux lieux** (Syène et Alexandrie). La connaissance de l'espace terrestre est ainsi **relationnelle** et partielle par construction : le vrai y dépend d'une comparaison entre des positions. Cela gêne une philosophie qui voudrait un vrai indépendant du lieu où l'on se trouve. Mais attention à ne pas conclure d'un « oubli » de la rotondité jusqu'à Magellan (premier tour du monde, 1519-1522, achevé après sa mort) : l'oubli n'a pas eu lieu chez les savants, et le voyage de Magellan a surtout démontré qu'on pouvait faire le tour et rendu cette mesure possible.",
        },
        { b: "h", t: "Un espace hiérarchisé : centre, périphérie, verticale" },
        {
          b: "p",
          t: "Dans l'image médiévale du monde, l'espace n'est pas homogène. Il a un **centre sacré** : Jérusalem dans le monde chrétien, avec à l'arrière-plan Rome, centre du pouvoir de l'Église ; la Kaʿba, vers laquelle toute prière musulmane s'oriente (la *qibla*), dans le monde de l'islam, centre rituel plutôt que centre cartographique de la Terre. Autour du centre, la valeur sacrée décroît avec l'éloignement. Pour la manière dont la tradition savante de l'islam a pensé la direction de la prière à propos du lieu, voir le chapitre « Le lieu selon Rāzī : les théories et leur défense » (section sur les admonitions).",
        },
        {
          b: "cartes",
          items: [
            { titre: "La carte en T", t: "Une mappa mundi (le type dit « T dans l'O ») figure la Terre habitée comme un cercle partagé par un T. L'Orient est en haut, et l'Asie occupe toute la moitié supérieure ; le montant vertical du T est la Méditerranée, la barre est faite du Don (ou Tanaïs) à gauche et du Nil à droite ; Europe et Afrique se partagent le bas. Jérusalem est au centre. La tradition vient d'Isidore de Séville (*Étymologies*) ; la grande carte de Hereford (vers 1300) la suit." },
            { titre: "Le Paradis terrestre", t: "Il est placé en Asie, en haut de la carte, derrière une enceinte de feu ou de murailles, d'où sortent quatre fleuves que la tradition identifie au Nil, à l'Euphrate, au Tigre et au Gange." },
            { titre: "Le firmament et le ciel des cieux", t: "Au-delà des planètes, les textes savants chiffrent jusqu'aux distances du firmament ; plus haut est le séjour des anges. Sous la Terre est l'enfer, doté lui aussi de ses fleuves (Styx, Achéron, Phlégéton), empruntés à la mythologie grecque. Étienne Gilson tient cette vision pour la plus institutionnelle, non la plus scientifique ni la plus philosophique de l'époque." },
          ],
        },
        {
          b: "p",
          t: "L'axe **vertical** devient lui aussi hiérarchique : le ciel pour les élus, l'enfer pour les damnés. La chose n'allait pas de soi. Chez Homère, les morts rejoignent un séjour souterrain commun, l'Hadès ; la tradition ultérieure y distingue les Champs-Élysées et le Tartare, mais sans l'axe qui oppose, comme dans le christianisme, un haut où l'on monte et un bas où l'on tombe.",
        },
        {
          b: "rem",
          titre: "Comparer avec l'espace de la révélation en islam",
          t: [
            "L'islam a lui aussi un espace sacré à étages, mais ses sources sont autres. Le Coran parle de sept cieux, d'un barzakh (intervalle entre la mort et la résurrection : sourate 23, verset 100), de degrés du Jardin et de profondeurs du Feu. Il ne donne pas de géométrie des cieux :",
          ],
        },
        {
          b: "p",
          t: "ٱلَّذِى خَلَقَ سَبْعَ سَمَٰوَٰتٍ طِبَاقًا مَّا تَرَىٰ فِى خَلْقِ ٱلرَّحْمَٰنِ مِن تَفَٰوُتٍ فَٱرْجِعِ ٱلْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ",
        },
        {
          b: "p",
          t: "« Celui qui a créé sept cieux superposés. Tu ne vois, dans la création du Tout-Miséricordieux, aucune disproportion. Ramène donc ton regard : y vois-tu une faille ? » (Coran 67:3)",
        },
        {
          b: "p",
          t: "Le verset affirme la multiplicité et l'ordre des cieux et invite à regarder. Associer ces sept cieux aux sept astres mobiles de la cosmologie ptoléméenne est un travail d'exégètes et de philosophes (falāsifa), non un énoncé du texte. De même, le Coran décrit les fleuves du Paradis sans les identifier à des fleuves terrestres :",
        },
        {
          b: "p",
          t: "مَّثَلُ ٱلْجَنَّةِ ٱلَّتِى وُعِدَ ٱلْمُتَّقُونَ فِيهَآ أَنْهَٰرٌ مِّن مَّآءٍ غَيْرِ ءَاسِنٍ وَأَنْهَٰرٌ مِّن لَّبَنٍ لَّمْ يَتَغَيَّرْ طَعْمُهُۥ وَأَنْهَٰرٌ مِّنْ خَمْرٍ لَّذَّةٍ لِّلشَّٰرِبِينَ وَأَنْهَٰرٌ مِّنْ عَسَلٍ مُّصَفًّى وَلَهُمْ فِيهَا مِن كُلِّ ٱلثَّمَرَٰتِ وَمَغْفِرَةٌ مِّن رَّبِّهِمْ كَمَنْ هُوَ خَٰلِدٌ فِى ٱلنَّارِ وَسُقُوا۟ مَآءً حَمِيمًا فَقَطَّعَ أَمْعَآءَهُمْ",
        },
        {
          b: "p",
          t: "« Image du Jardin promis aux pieux : il y a là des rivières d'une eau qui ne s'altère pas, des rivières d'un lait dont le goût ne change pas, des rivières d'un vin délicieux pour ceux qui en boivent, et des rivières d'un miel purifié ; ils y auront aussi des fruits de toute espèce et un pardon de leur Seigneur. — Ceux-là sont-ils comme celui qui demeure éternellement dans le Feu et à qui l'on donne à boire une eau bouillante qui lui déchire les entrailles ? » (Coran 47:15)",
        },
        {
          b: "p",
          t: "Ce qui est comparable entre les deux espaces tient donc à la structure (haut, bas, degrés, symétrie entre récompense et châtiment), non au détail du décor. Le parallèle avec le Paradis terrestre des cartes chrétiennes se heurte à une différence de nature : le Coran n'a pas de carte, et un hadith rapporté par Muslim, qui rattache le Nil et l'Euphrate aux fleuves du Jardin, est un enseignement sur l'origine bénie de ces eaux, non une cartographie.",
        },
        { b: "h", t: "Le voyage : la valeur de l'itinéraire" },
        {
          b: "p",
          t: "Si l'espace médiéval est un espace à centre, la valeur du **déplacement** y est-elle nécessairement négative ? Une thèse historique soutient que non : le Moyen Âge réévalue le mouvement. Le **pèlerinage** mène au salut ; la **Quête** (littérature du Graal) fait de la route une épreuve et une élévation ; le voyage peut être un **apprentissage** (Michaud-Fréjaville, 1996) ou un simple **plaisir** (Deluz, 1987) ; la périphérie cesse d'être nécessairement inférieure au centre, et parcourir le monde peut améliorer l'être plutôt que le corrompre. Le voyage de Léon de Rozmital, noble bohémien qui parcourt l'Europe au milieu du XVe siècle, en offre un exemple. L'espace devient ainsi un **réceptacle d'itinéraires spirituels** : l'immobilité du centre perd de sa primauté.",
        },
        {
          b: "p",
          t: "La même valorisation du voyage est très présente dans le monde de l'islam : le pèlerinage à La Mecque (*ḥajj*) combine le centre (la Kaʿba, vers laquelle on tourne) et la route (le départ, l'itinéraire, le retour) ; la *riḥla*, voyage de recherche du savoir, produit des œuvres comme celle d'Ibn Jubayr (XIIe siècle) ou d'Ibn Baṭṭūṭa (XIVe siècle). Les contacts entre islam et chrétienté ne sont pas que des conflits : des savants juifs et chrétiens ont joué le rôle d'intermédiaires, et la circulation des textes (commentaires arabes d'Aristote et de Platon, traduits en latin à Tolède au XIIe siècle) a été bien plus aisée que celle des hommes, que les routes rendaient dangereuses.",
        },
        {
          b: "piege",
          titre: "Ne pas surcharger la thèse",
          t: "Cette réévaluation du mouvement est une thèse d'historien, plausible mais interprétative : elle ne dit pas que l'espace médiéval a cessé d'avoir un centre. Elle dit que, pour des voyageurs, le centre n'est plus l'unique source de valeur. Ne la présente pas comme un fait établi par les textes de philosophie naturelle, qui ne la mentionnent pas.",
        },
        {
          b: "retenir",
          t: [
            "L'espace médiéval est ordonné : centre sacré, verticale hiérarchique, lieux naturels des éléments, monde sublunaire et monde de l'éther.",
            "Les lettrés savent la Terre ronde ; la carte en T exprime une hiérarchie sacrée, non une mesure.",
            "La physique des éléments (qualités chaud/froid, sec/humide) et la pesanteur comme retour au lieu naturel sont aristotéliciennes.",
            "Le voyage (pèlerinage, Quête, riḥla) devient une valeur qui relativise la primauté du centre.",
            "La rotondité de la Terre se connaît en comparant deux lieux : le savoir de l'espace est relationnel.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "mouvement-1277",
      titre: "1277 et la critique du mouvement",
      blocs: [
        {
          b: "p",
          t: "Dans le monde d'Aristote, tout mouvement a une cause, et c'est cette idée qui conduit à Dieu. Sa mise en cause, au XIIIe et au XIVe siècle, ouvre la voie d'une science du mouvement. Le chemin passe par un événement : la condamnation de 1277.",
        },
        { b: "h", t: "Le moteur immobile" },
        {
          b: "p",
          t: "Aristote distingue trois situations (*Physique*, VII-VIII). Un corps peut être **mû par autre chose** (la boule de billard poussée par une autre) ; il peut **se mouvoir lui-même**, au sens où une de ses parties meut l'autre (un animal qui marche) ; ou être **cause du mouvement sans être mû** : c'est le cas du moteur des sphères célestes. Les premiers moteurs sont immobiles et sont des **actes purs**, sans puissance non réalisée. Ils meuvent comme un objet de désir : les sphères tendent vers eux et, en tournant, imitent leur perfection (*Métaphysique*, Λ, 7). Le mouvement circulaire est le plus parfait, car il n'a ni commencement ni fin.",
        },
        {
          b: "argument",
          premisses: ["p", "p → (q ∨ r)", "¬q"],
          conclusion: "r",
          legende: "L'argument du moteur immobile (*Physique*, VIII). $p$ : « il y a du mouvement » ; $q$ : « la série des moteurs mus remonte sans fin » ; $r$ : « il existe un premier moteur non mû ». Il y a du mouvement ; s'il y en a, la série des moteurs remonte sans fin ou s'arrête à un premier non mû ; elle ne peut pas remonter sans fin ; donc elle s'arrête. La forme est valide (syllogisme disjonctif). La prémisse discutée est $¬q$ : pourquoi une série infinie de moteurs mus serait-elle impossible ? Aristote y répond par la nature d'une série où chaque terme n'agit qu'en vertu du précédent.",
        },
        {
          b: "p",
          t: "Averroès (Ibn Rushd, 1126-1198) tient Aristote pour la vérité suprême et le commente ; il fait de la logique non l'art de bien penser, mais ce qui rend le monde sensible intelligible. Thomas d'Aquin (1225-1274), dans la « première voie » (*Somme de théologie*, Ia, q. 2, a. 3), reprend l'argument du mouvement : une série de moteurs **essentiellement ordonnés**, où chacun ne meut qu'en tant que mû par le précédent, ne peut pas remonter à l'infini ; il faut un premier moteur, que tous appellent Dieu. Thomas distingue ce cas de la série d'événements successifs, qu'il juge non démontrable comme finie par la raison seule (voir à ce sujet le chapitre « Création du monde : ḥudūth et qidam »). Pour la régression infinie et la causalité, voir aussi le chapitre de métaphysique « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "piege",
          titre: "Trois confusions à éviter",
          t: [
            "**Aristote lui-même** est l'auteur de la preuve de Dieu par le mouvement ; il est inexact de dire que l'islam médiéval l'aurait employée « pour la première fois depuis Aristote ». Al-Kindī, al-Fārābī et Ibn Sīnā l'utilisent ; le kalām, lui, privilégie la preuve par la nouveauté du monde (*ḥudūth*).",
            "Le **moteur immobile** n'est pas un créateur : chez Aristote, il meut comme cause finale, sans créer le monde à partir de rien ; Averroès suit Aristote sur l'éternité du monde, ce qui est une des raisons de la critique de Ghazālī.",
            "Il n'est pas établi qu'Averroès aurait fait de l'espace un « attribut de l'acte pur ». Il suit Aristote sur le lieu (surface du contenant) et ne fait pas de l'étendue un attribut divin ; cette thèse est une extrapolation, que les théologiens jugeaient eux-mêmes dangereuse (risque de panthéisme).",
          ],
        },
        { b: "h", t: "Dieu dans l'espace ?" },
        {
          b: "p",
          t: "Faire de l'étendue un attribut de Dieu expose à un dilemme, que les théologiens de toutes les traditions ont rencontré.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Dieu dans l'espace, ou étendu", t: "Le risque est le corporéalisme (Dieu aurait un corps, des parties, une direction) ou le panthéisme (le monde est Dieu). Tous les courants sunnites le rejettent au nom de la transcendance (*tanzīh*) : Dieu n'est ni un corps, ni dans un lieu." },
            { titre: "(b) Dieu hors de tout lieu", t: "Le risque est de le rendre inaccessible aux sens et à la connaissance. La réponse classique : on le connaît par ses signes (*āyāt*) et non par une présence spatiale." },
          ],
        },
        {
          b: "p",
          t: "Les débats du kalām portent précisément sur le lieu (*makān*) et la direction (*jiha*) : les ashʿarites nient (*nafy al-jiha*) que Dieu soit dans une direction ; les ḥanbalites traditionnistes affirment les textes sur son établissement sur le Trône sans en demander le mode (*bi-lā kayf*). Fakhr al-Dīn al-Rāzī a consacré à cette question un ouvrage entier, *Asās al-taqdīs* (« Le fondement de la transcendance »). Un verset l'exprime :",
        },
        {
          b: "p",
          t: "وَلِلَّهِ ٱلْمَشْرِقُ وَٱلْمَغْرِبُ فَأَيْنَمَا تُوَلُّوا۟ فَثَمَّ وَجْهُ ٱللَّهِ إِنَّ ٱللَّهَ وَٰسِعٌ عَلِيمٌ",
        },
        {
          b: "p",
          t: "« À Allah l'Orient et l'Occident : où que vous vous tourniez, là est la Face d'Allah. Allah est immense et omniscient. » (Coran 2:115)",
        },
        {
          b: "p",
          t: "Le verset invite à ne pas enfermer Dieu dans une direction, y compris celle de la prière. On verra plus loin deux versions modernes du dilemme : l'espace comme « sensorium » de Dieu chez Newton, que Leibniz juge corporéalisant, et l'espace comme attribut de la substance chez Spinoza.",
        },
        { b: "h", t: "1277 : la condamnation" },
        {
          b: "histoire",
          titre: "7 mars 1277",
          t: "Le 7 mars 1277, Étienne Tempier, évêque de Paris, condamne 219 propositions enseignées à l'université. L'enquête avait été demandée par le pape Jean XXI. Les thèses visées touchent l'éternité du monde, la nécessité naturelle, l'unicité de l'intellect, et plus généralement tout ce qui paraît limiter la toute-puissance de Dieu : par exemple, que Dieu ne pourrait pas créer plusieurs mondes, ni déplacer le monde en ligne droite (il laisserait un vide derrière lui). La cible première est la faculté des arts de Paris (l'averroïsme latin, avec des maîtres comme Siger de Brabant). Thomas d'Aquin n'est pas formellement condamné, mais certaines de ses thèses sont atteintes. Il est canonisé en 1323, et la condamnation est levée à son égard par l'évêque de Paris en 1325.",
        },
        {
          b: "p",
          t: "Quel est l'effet de cette condamnation sur l'étude de la nature ? Deux lectures s'affrontent. Pour la première (celle de Pierre Duhem, au début du XXe siècle), en affirmant la liberté et la toute-puissance de Dieu, elle aurait rendu pensables ce qu'Aristote jugeait impossible : plusieurs mondes, un vide, un mouvement en ligne droite : c'est un acte de naissance de la science moderne. Cette thèse est contestée par des historiens (Edward Grant, John Murdoch) : les mêmes questions se posaient avant 1277, et les possibilités hypothétiques que les maîtres envisagent n'étaient pas pour eux des hypothèses de physique. Une lecture plus modeste retient que la condamnation incite à **séparer l'étude de la nature de celle de Dieu** : la nature peut être étudiée dans ses aspects techniques, sans enjeu métaphysique immédiat. Elle y gagne en liberté, elle y perd en fondement.",
        },
        {
          b: "rem",
          titre: "Un débat commun aux théologiens",
          t: "L'enjeu est le même que dans le kalām : comment dire à la fois que le monde obéit à des règles et que Dieu n'est limité par rien ? Ghazālī (*Tahāfut al-falāsifa*, vers 1095) et Averroès (*Tahāfut al-tahāfut*, vers 1180) en sont les protagonistes dans le monde de l'islam. Voir le chapitre « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "Ockham : le mouvement n'est pas une chose" },
        {
          b: "p",
          t: "Guillaume d'Ockham (vers 1285-1347), nominaliste, soutient que seules existent les choses singulières. En physique, il soutient que le mouvement n'est **pas une chose distincte (*res*) du mobile** : dire qu'un corps se meut, c'est dire qu'il occupe successivement des lieux différents, sans qu'il faille ajouter une entité « mouvement » qui s'ajoute au mobile. Du coup, la distinction scolastique entre le mû et le moteur perd de son intérêt. Quand la main lance une pierre, la main est cause au départ ; une fois la pierre partie, il ne faut pas chercher un moteur qui continue de pousser. Cette lecture a été vue comme la préfiguration de l'inertie, mais il faut être prudent : Ockham ne formule pas le principe d'inertie de Galilée et de Newton ; il affirme que le mouvement n'est que la position successive du corps, et l'économie de ses explications (le « rasoir » qu'on lui attribue) l'amène à supprimer les entités qu'il juge superflues.",
        },
        { b: "h", t: "Buridan : la théorie de l'impetus" },
        {
          b: "def",
          titre: "impetus",
          t: [
            "Jean Buridan (vers 1300 - après 1358), maître à l'université de Paris et deux fois recteur, soutient dans ses *Questions sur la Physique* que le lanceur imprime au projectile une qualité, l'**impetus** (« élan »), qui persiste jusqu'à ce que la résistance de l'air et la pesanteur l'épuisent. Elle croît avec la **vitesse** donnée et avec la **quantité de matière** du mobile.",
            "Exemple de Buridan : un morceau de bois et un morceau de fer de même volume, lancés à la même vitesse. Le fer va plus loin, car il a reçu plus d'impetus : il a plus de matière. Le mouvement est ainsi décrit pour la première fois comme une quantité **propre au mobile**, proportionnelle à l'intensité du lanceur et à la matière du mobile.",
          ],
        },
        {
          b: "piege",
          titre: "L'impetus n'est ni l'inertie ni la quantité de mouvement",
          t: "L'impetus ressemble à la quantité de mouvement *p = m·v* (masse fois vitesse), mais il n'est pas le même concept. Pour Buridan, c'est une **cause** qui entretient le mouvement et qui s'épuise ; pour Galilée et Newton, un mouvement uniforme n'a pas besoin de cause pour persister (principe d'inertie), seules ses variations en ont. Buridan est un contemporain d'Ockham et un maître parisien, non son « suiveur ». L'idée de l'impetus a une longue préhistoire : Jean Philopon (VIe siècle) parle d'une force communiquée au projectile ; Ibn Sīnā d'une inclination (*mayl*) reçue du lanceur ; Abū l-Barakāt al-Baghdādī (XIIe siècle) la développe. Que ces idées soient passées de l'arabe au latin est discuté ; Buridan les connaissait par ses sources latines.",
        },
        {
          b: "rem",
          titre: "Dieu et les sphères",
          t: "Buridan va jusqu'à suggérer que Dieu a pu, à la création, imprimer aux sphères célestes un impetus qui se conserve faute de résistance : le ciel n'aurait plus besoin d'intelligences motrices. C'est une explication naturelle qui laisse à Dieu le seul rôle d'origine, non un Dieu qui comblerait par intervention les lacunes de la physique. Voir plus bas la section sur Newton, et le piège du « dieu bouche-trou ».",
        },
        { b: "h", t: "Albert de Saxe : deux centres" },
        {
          b: "p",
          t: "Albert de Saxe (vers 1320-1390), maître à Paris au milieu du XIVe siècle, étudie l'**équilibre de la Terre**. La Terre n'est pas homogène : une partie émerge, une partie est couverte d'eau ; elle n'est donc pas exactement sphérique. Il faut distinguer deux points : le **centre de grandeur** (le centre géométrique du volume) et le **centre de gravité** (le point vers lequel tendent les corps lourds). Ils ne coïncident pas ; la Terre tend à les faire coïncider, d'où son équilibre et le mouvement lent qui fait émerger des terres. Pour cette émergence, les maîtres invoquent des causes comme la chaleur du Soleil et le déplacement de matière par l'érosion : l'idée d'un équilibre des masses de la croûte terrestre annonce, de loin, celle d'isostasie.",
        },
        {
          b: "histoire",
          titre: "Oresme et la mesure du mouvement",
          t: "Nicolas Oresme (vers 1320-1382), évêque de Lisieux (et non de Bayeux), représente dans son *Traité des configurations des qualités et des mouvements* (vers 1350) la vitesse par une figure géométrique : l'aire sous la courbe donne l'espace parcouru. Il démontre ainsi la règle, formulée auparavant par les « calculateurs » d'Oxford (Merton College) : un mouvement uniformément accéléré parcourt la même distance qu'un mouvement uniforme dont la vitesse est la moyenne des vitesses. La vitesse se comprend dès lors comme un rapport de la distance au temps. Ni Ockham, ni Buridan, ni Albert de Saxe, ni Oresme n'ont fondé la physique mathématique : ils ont donné des **moyens de mesurer le mouvement**. Ce faisant, ils naturalisent l'espace : ce n'est plus le lieu où la perfection se manifeste ou se perd, mais le milieu où le temps mesure le mouvement, avec les techniques de la géométrie.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : tout mû est mû par autre chose ; la série ne peut remonter sans fin ; il y a un moteur immobile (acte pur, cause finale).",
            "Le dilemme : Dieu dans l'espace (corporéalisme, panthéisme) ou hors de tout lieu (inconnaissable ?) ; la tradition sunnite répond par le *tanzīh*.",
            "1277 : 219 propositions condamnées par Tempier ; la lecture de Duhem (naissance de la science moderne) est contestée.",
            "Ockham : le mouvement n'est pas une chose à part ; Buridan : l'impetus ; Albert de Saxe : centre de grandeur et centre de gravité ; Oresme : la vitesse comme rapport.",
            "Impetus ≠ inertie : l'impetus est une cause qui s'épuise.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "revolution-astronomique",
      titre: "La révolution astronomique",
      blocs: [
        {
          b: "p",
          t: "Peu de questions d'espace ont eu des conséquences aussi visibles que celle-ci : la Terre est-elle au centre, et immobile ? L'histoire est souvent racontée comme celle d'un choc entre la science et la religion. Elle est plus intéressante lue de près, comme un problème de **modèles** : comment sauver (calculer) les apparences, et que faire quand deux modèles les sauvent aussi bien ?",
        },
        { b: "h", t: "La partie facile : le modèle des deux sphères" },
        {
          b: "def",
          titre: "modèle des deux sphères",
          t: "La Terre, sphérique, immobile, est au centre. Autour d'elle tourne la **sphère des étoiles**, en un jour, autour d'un axe. Le Soleil se déplace sur l'**écliptique**, un grand cercle solidaire de la sphère des étoiles, qu'il parcourt en un an. Ce modèle explique la rotation diurne des étoiles et la hauteur variable du Soleil au long de l'année, donc les saisons. C'est la « partie facile » de l'astronomie ancienne.",
        },
        { b: "h", t: "Les difficultés et les artifices" },
        {
          b: "p",
          t: "Le modèle des deux sphères échoue devant trois faits. La vitesse du Soleil sur l'écliptique n'est pas constante (les saisons n'ont pas la même durée). Les planètes (surtout Mars) ont un **mouvement rétrograde** : elles avancent, s'arrêtent, reculent, puis repartent. Mercure et Vénus ne s'éloignent jamais beaucoup du Soleil (environ 28° et 47° au plus). L'astronomie ptoléméenne les traite avec des artifices géométriques, tous à base de cercles, la figure parfaite :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Déférent et épicycle", t: "Le **déférent** est un grand cercle ; l'**épicycle** est un petit cercle dont le centre parcourt le déférent. La planète tourne sur l'épicycle : vue de la Terre, elle avance puis recule, ce qui rend compte de la rétrogradation." },
            { titre: "Excentrique", t: "Un déférent dont le centre n'est pas la Terre : la planète est tantôt plus proche, tantôt plus éloignée, ce qui fait varier sa vitesse apparente." },
            { titre: "Équant", t: "Point (distinct du centre) par rapport auquel la **vitesse angulaire** est uniforme. Il sauve les vitesses observées au prix d'un mouvement qui n'est plus uniforme par rapport au centre du cercle, ce qui heurte l'idéal du mouvement circulaire uniforme." },
          ],
        },
        {
          b: "histoire",
          titre: "La critique de l'équant dans l'astronomie de l'islam",
          t: "L'équant a été critiqué très tôt par les astronomes de l'islam. Ibn al-Haytham (vers 1025) en fait une des cibles de ses *Doutes sur Ptolémée* (*al-Shukūk ʿalā Baṭlamyūs*). À l'observatoire de Marāgha, fondé en 1259 et dirigé par Naṣīr al-Dīn al-Ṭūsī (mort en 1274), puis à Damas avec Ibn al-Shāṭir (mort vers 1375), on construit des modèles qui se passent de l'équant en composant deux mouvements circulaires uniformes (le « couple de Ṭūsī »). Les modèles que Copernic utilise pour la Lune et pour Mercure sont mathématiquement équivalents à ceux d'Ibn al-Shāṭir et de Ṭūsī ; par quelle voie ils lui sont parvenus reste débattu. À Samarcande, ʿAlī Qūshjī (mort en 1474) soutient que la rotation de la Terre ne peut pas être exclue par la seule philosophie naturelle. Rāzī, pour sa part, discute au XIIe siècle l'existence d'un espace et de mondes au-delà du cosmos : voir le chapitre « Le lieu selon Rāzī : l'attaque de la théorie de la surface » (section « Le hors-cosmos »).",
        },
        { b: "h", t: "Copernic" },
        {
          b: "def",
          titre: "système de Copernic",
          t: [
            "Nicolas Copernic (1473-1543) publie à Nuremberg, l'année de sa mort, le *De revolutionibus orbium coelestium* (1543, le titre s'écrit bien ainsi, « orbium »). Le **Soleil**, près du centre du monde, est entouré par la **sphère fixe des étoiles**, très éloignée ; les planètes tournent en cercles autour de lui ; la Lune seule tourne autour de la Terre. La Terre est une planète : elle tourne sur elle-même en un jour et parcourt son orbite en un an.",
            "Le modèle résout **qualitativement** la rétrogradation de Mars (c'est un effet de perspective : la Terre, plus rapide, dépasse Mars) et la proximité de Mercure et Vénus (leurs orbites sont à l'intérieur de celle de la Terre). Il fixe l'ordre et les distances relatives des planètes, que les modèles ptoléméens laissaient arbitraires.",
          ],
        },
        {
          b: "p",
          t: "Il est important de dire ce que Copernic **ne** fait **pas**. Il conserve épicycles et excentriques pour la précision quantitative (ce n'est pas plus simple en nombre de cercles). Le centre de ses orbites est près du Soleil, non exactement au Soleil. Aucune observation ne tranche encore : on ne voit ni les phases de Vénus (qui exigeraient la lunette) ni la **parallaxe** des étoiles (leur déplacement apparent dû au mouvement de la Terre ; elle ne sera mesurée qu'en 1838, par Bessel). Et il faut faire tourner la Terre, ce qui soulève des objections de physique (pourquoi ne sent-on pas le mouvement ? pourquoi les corps qui tombent ne sont-ils pas laissés en arrière ?) auxquelles Galilée répondra par la relativité du mouvement.",
        },
        {
          b: "p",
          t: "La préface anonyme de l'ouvrage, ajoutée par Osiander, présente le système comme une simple hypothèse de calcul. Copernic, lui, le tient pour vrai. C'est la question du **réalisme et de l'instrumentalisme** en astronomie : voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». L'idée de la Terre en mouvement avait déjà été défendue par Aristarque de Samos (IIIe siècle avant notre ère).",
        },
        {
          b: "rem",
          titre: "Un déclassement ? Pas vraiment",
          t: "On dit souvent que Copernic a « chassé l'homme du centre ». Dans la cosmologie médiévale, le centre est pourtant la position la plus basse : le lieu des éléments les plus lourds et, dans l'image de Dante, celui de l'enfer. Faire de la Terre une planète a pu, au contraire, l'élever au rang des astres, argument que Galilée utilisera. Ce qui change, c'est qu'une meilleure connaissance de l'espace s'obtient en renonçant à l'idée d'une position centrale privilégiée : le lieu que décrit la science et le lieu que revendique une autorité ne coïncident plus.",
        },
        { b: "h", t: "Tycho Brahé : un système intermédiaire" },
        {
          b: "def",
          titre: "système de Tycho Brahé",
          t: "Tycho Brahé (1546-1601) propose en 1588 un système **géo-héliocentrique** : la Terre est immobile au centre, la Lune et le Soleil tournent autour d'elle, mais les cinq autres planètes tournent autour du Soleil. Il conserve l'absence de parallaxe stellaire et l'immobilité de la Terre, et il rend compte des phases de Vénus que Galilée observera (1610) sans que la Terre bouge. Dans la lecture de Kuhn, c'est un exemple de théorie « intermédiaire » dans une révolution scientifique (voir le chapitre « Paradigmes, incommensurabilité et choix des théories »). Il faut le lire pour ce qu'il est : une tentative de concilier l'observation avec les raisons de physique qui s'opposaient au mouvement de la Terre, non un « compromis » qui aurait résolu à lui seul les contradictions du XVIe siècle.",
        },
        { b: "h", t: "Cinq étapes" },
        {
          b: "cartes",
          items: [
            { titre: "Copernic, 1543", t: "Le Soleil au centre du monde ; la Terre devient une planète." },
            { titre: "Tycho Brahé", t: "La nova de 1572 et la comète de 1577 se produisent au-delà de la Lune : le ciel change, et les sphères ne peuvent être solides (les comètes les traverseraient). Il dresse des observations d'une précision inédite." },
            { titre: "Kepler", t: "Avec les données de Tycho, il établit que les orbites sont des **ellipses** et énonce ses lois (les deux premières dans l'*Astronomia nova*, 1609 ; la troisième dans l'*Harmonices mundi*, 1619)." },
            { titre: "Galilée", t: "La lunette (1609-1610) montre des montagnes sur la Lune, des satellites autour de Jupiter, les phases de Vénus, une multitude d'étoiles invisibles à l'œil nu (*Sidereus nuncius*, 1610) : un instrument, et un argument de persuasion. Son *Dialogue sur les deux grands systèmes du monde* (1632) mène au procès de 1633." },
            { titre: "Newton, 1687", t: "Les *Principia* démontrent que les lois de Kepler résultent d'une force de gravitation en raison inverse du carré de la distance. La date « vers 1700 » est inexacte : c'est 1687." },
          ],
        },
        {
          b: "p",
          t: "En 1616, la Congrégation de l'Index suspend le *De revolutionibus* jusqu'à correction. L'enjeu théologique n'était pas seulement la lettre de passages bibliques : c'était la question de savoir à qui revient le dernier mot quand une doctrine physique paraît s'opposer à un texte, question qui concerne aussi la tradition de l'islam (interprétation allégorique, *taʾwīl*).",
        },
        {
          b: "rem",
          titre: "Le Coran et les modèles du ciel",
          t: [
            "Le Coran invite à observer le ciel sans imposer de modèle astronomique :",
          ],
        },
        {
          b: "p",
          t: "وَهُوَ ٱلَّذِى خَلَقَ ٱلَّيْلَ وَٱلنَّهَارَ وَٱلشَّمْسَ وَٱلْقَمَرَ كُلٌّ فِى فَلَكٍ يَسْبَحُونَ",
        },
        {
          b: "p",
          t: "« C'est Lui qui a créé la nuit et le jour, le soleil et la lune ; chacun voguant dans une orbite. » (Coran 21:33)",
        },
        {
          b: "p",
          t: "Le texte affirme l'ordre et la course de chaque astre ; il ne tranche pas entre Ptolémée, Copernic et Tycho. Les exégètes ont lu ce verset avec la cosmologie de leur époque ; il serait aussi faux de faire dire au Coran « le Soleil tourne autour de la Terre » que « la Terre tourne autour du Soleil ». Tirer une apologétique de ce genre de rapprochement (ce qu'on appelle le concordisme) expose à voir la thèse tomber avec le modèle scientifique de l'époque.",
        },
        {
          b: "retenir",
          t: [
            "Deux sphères : la Terre immobile, la sphère des étoiles en rotation diurne, le Soleil sur l'écliptique. Épicycle, excentrique, équant : des artifices pour la rétrogradation et la variation de vitesse.",
            "L'équant est critiqué dès Ibn al-Haytham ; les modèles de Marāgha et d'Ibn al-Shāṭir préfigurent ceux de Copernic.",
            "Copernic (1543) : Soleil central, Terre planète ; il garde épicycles et excentriques, et aucune observation ne le départage encore.",
            "Tycho : système géo-héliocentrique (1588), ciel changeant ; Kepler : ellipses (1609, 1619) ; Galilée : lunette (1610) ; Newton : Principia (1687).",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "univers-infini",
      titre: "L'univers infini",
      blocs: [
        {
          b: "p",
          t: "Le cosmos d'Aristote est fini et clos. En un siècle et demi, du milieu du XVe au début du XVIIe siècle, des auteurs argumentent que le monde n'a pas de limites. L'historien Alexandre Koyré (*Du monde clos à l'univers infini*, 1957) a décrit ce passage comme l'éclatement du cosmos hiérarchisé et la **géométrisation** de l'espace, désormais homogène. Ce n'est pas la simple conséquence d'observations : les arguments sont d'abord des raisonnements.",
        },
        {
          b: "def",
          titre: "infini privatif, indéfini, infini actuel",
          t: "Il faut distinguer. L'**infini actuel** est celui d'un être complet qui n'a aucune limite : pour la tradition monothéiste, Dieu seul. L'**infini potentiel** est celui d'un processus qu'on peut poursuivre sans fin (ajouter un nombre à un nombre). L'**infini privatif** de Nicolas de Cues (ou l'« indéfini » de Descartes) est celui d'un monde dont on ne peut assigner de limites, sans qu'il soit l'infini de Dieu. Aristote n'admettait qu'un infini potentiel (*Physique*, III).",
        },
        { b: "h", t: "Nicolas de Cues : ni centre ni circonférence" },
        {
          b: "p",
          t: "Nicolas de Cues (1401-1464), cardinal, écrit *La docte ignorance* en 1440. Il n'établit pas que le monde est infini ; il établit qu'il n'a aucune raison d'être fini. La démonstration est logique, non astronomique (Koyré). Elle repose sur un fait admis en géométrie ancienne : **centre et circonférence vont de pair**. Un centre est le point immobile autour duquel le reste se meut dans les limites d'une circonférence ; si un monde avait une circonférence, il aurait un centre, et il serait limité par quelque chose d'autre, donc il y aurait au-delà autre chose, de l'espace, ce qui est absurde.",
        },
        {
          b: "argument",
          premisses: ["p → r", "¬r", "q ↔ p"],
          conclusion: "¬p ∧ ¬q",
          legende: "L'argument de Nicolas de Cues. $p$ : « le monde a une circonférence » ; $q$ : « le monde a un centre » ; $r$ : « le monde est limité par quelque chose d'autre (de l'espace extérieur) ». Une circonférence est une limite, donc suppose un extérieur ; un extérieur à tout est absurde ; centre et circonférence vont de pair. Conclusion : ni circonférence, ni centre déterminés.",
        },
        {
          b: "p",
          t: "Les conséquences sont qualitatives. Sans centre, **pas de hiérarchie des lieux** : la Terre n'est ni le centre, ni un lieu plus « vil » que les cieux ; comme elle n'est pas le centre, elle n'est pas privée de mouvement. Mais prudence : Cues ne dit pas que le monde est infini au sens où Dieu l'est. Il dit qu'on ne peut le concevoir comme fini, faute de termes qui l'enferment : Dieu seul est infini en acte. La prémisse « centre et circonférence vont de pair » n'est plus nécessaire aujourd'hui : un espace infini peut être sans centre, et un univers fini peut être sans bord (la surface d'une sphère n'a ni bord ni centre en elle-même).",
        },
        { b: "h", t: "Bruno : l'esprit et l'infini" },
        {
          b: "p",
          t: "Giordano Bruno (1548-1600), dans *De l'infini, de l'univers et des mondes* (1584), soutient que l'univers est infini et qu'il contient une infinité de mondes. Son argument le plus célèbre est un argument de **l'esprit** : l'esprit peut toujours ajouter de l'espace à l'espace, et cette puissance ne peut pas être vaine, donc l'espace est réellement sans limites. Il en fait un acte de libération : le monde borné est l'« empire étroit » dont la science délivre. Un second argument est théologique : un Dieu infiniment puissant et bon ne peut pas produire un effet fini ; l'infinité du monde est la mesure de la grandeur de sa cause.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q", "q → r"],
          conclusion: "r",
          legende: "L'argument de Bruno sur l'espace. $p$ : « l'esprit peut toujours ajouter de l'espace à l'espace » ; $q$ : « cette puissance n'est pas vaine » ; $r$ : « l'espace est réellement sans limites ». La forme est valide ; c'est la dernière prémisse qui porte tout le poids, en passant de ce que l'esprit peut concevoir à ce qui existe.",
        },
        {
          b: "p",
          t: "On a remarqué que cette structure est celle de l'argument d'Anselme de Cantorbéry (*Proslogion*, XIe siècle) : passer de ce qui est concevable à ce qui existe. La critique est la même : ce qui est vrai de la pensée n'est pas forcément vrai de la chose pensée (voir le chapitre de la logique « Les arguments modaux », où l'argument ontologique est discuté). Bruno est ici « réaliste » au sens des universaux : la vérité n'est pas dans les sens mais dans la raison ; sa démarche est inattaquable dans son contexte, mais elle n'est pas une démarche scientifique. Elle est cependant rationaliste : l'univers physique doit se modeler sur la rationalité, donc il est mesurable, même infini.",
        },
        {
          b: "p",
          t: "Le deuxième apport de Bruno concerne le **centre**. Nous voyons de la Terre des pôles (zénith et nadir) et un horizon, et cela nous fait croire que nous sommes au centre. Mais depuis la Lune, ou depuis n'importe quel lieu, l'impression serait la même ; la Terre n'est centrale que par rapport à son espace environnant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout observateur voit son horizon et ses pôles comme un centre.",
            "Cette impression est la même depuis n'importe quel lieu.",
            "Donc elle n'indique aucun centre réel.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la notion de centre est une illusion de point de vue : c'est la relativité des positions, et l'esprit du principe dit copernicien (aucun lieu n'est privilégié). L'espace de Bruno est une « quantité physique continue à trois dimensions constantes », partout semblable à lui-même. Il y a là un début de rapprochement entre la **technique de représentation** (la perspective, qui construit un point de vue) et la réalité de l'espace représenté ; voir le chapitre « L'espace dans les arts ».",
        },
        {
          b: "histoire",
          titre: "Bruno, 1600",
          t: "Bruno est brûlé à Rome, au Campo de' Fiori, le 17 février 1600 (et non en 1610). Arrêté à Venise en 1592, il fut jugé pendant huit ans par l'Inquisition romaine. Les motifs sont multiples : opinions sur la Trinité, la divinité du Christ, l'âme, la magie, et la pluralité des mondes. La cosmologie n'est qu'un aspect d'un procès théologique ; on ne peut pas faire de lui un « martyr de la science » sans simplification.",
        },
        { b: "h", t: "Kepler : un monde fini" },
        {
          b: "p",
          t: "Kepler (1571-1630) soutient à l'inverse que le monde est **fini**, et il le fait par des arguments d'astronome. Dans le *De stella nova* (1606), il remarque que les étoiles ne sont pas réparties de façon homogène : elles se groupent, laissant entre elles des vides relatifs. Depuis une étoile d'Orion, regardant vers le Soleil, on verrait peu d'étoiles : le Soleil serait dans une « cavité » du monde. Il conclut que le monde est fini vers l'intérieur, donc aussi vers l'extérieur. Il refuse ensuite l'infini : si les étoiles étaient à des distances infinies, leurs diamètres réels devraient être gigantesques pour qu'on les voie. Et il écrit que ce qu'on ne voit pas n'intéresse pas l'astronomie : l'infini n'est pas mesurable, donc pas objet de science ; « le reste appartient à la métaphysique ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "L'argument de Kepler. $p$ : « l'univers est infini » ; $q$ : « les étoiles ont des diamètres réels gigantesques ». Si l'univers était infini, les étoiles auraient des diamètres énormes ; or les mesures de l'époque ne donnent pas cela ; donc l'univers n'est pas infini. La forme est valide (modus tollens) ; la prémisse $¬q$ est fausse, car les diamètres apparents des étoiles étaient des illusions d'optique (aberrations de l'œil et de la lunette).",
        },
        {
          b: "p",
          t: "L'argument de Kepler est **valide mais non solide** : la forme est correcte, une prémisse s'appuie sur une erreur d'observation. Les distances stellaires sont immenses, et leurs diamètres apparents sans valeur. Kepler a aussi proposé un argument sur le ciel noir de la nuit (*Dissertatio cum Nuncio Sidereo*, 1610) : dans un univers infini et peuplé d'étoiles, le ciel serait éblouissant. C'est un précurseur du **paradoxe d'Olbers** (formulé par Heinrich Olbers en 1823, avec des précurseurs comme Chéseaux en 1744). Sa solution est moderne : l'univers a un âge fini (la lumière de très lointaines étoiles ne nous est pas encore parvenue), et il est en expansion.",
        },
        {
          b: "piege",
          titre: "Kepler n'est pas un anti-réaliste",
          t: "Certains manuels rangent Kepler avec Ockham parmi les anti-réalistes au sens des universaux. L'étiquette est celle d'un commentateur, non celle de l'histoire : Kepler est surtout un réaliste scientifique (ses lois des orbites sont vraies et physiques) et un platonicien (il cherche les harmonies géométriques du monde). Ce qui est établi : il exige que l'astronomie s'appuie sur des observations (*Astronomia nova*, 1609 ; *Epitome*, 1618-1621 ; *De stella nova*, 1606).",
        },
        { b: "h", t: "Galilée : la prudence" },
        {
          b: "p",
          t: "Après le supplice de Bruno et avant le procès de Galilée (1633), la prudence conseille d'éviter le sujet de l'espace infini. Galilée n'en parle pas dans ses ouvrages ; dans une lettre privée à Fortunio Liceti en 1640 (il meurt en 1642), il écrit que la question de savoir si le monde est fini ou infini lui paraît hors de portée de l'intellect humain, lui-même fini. La formule « si le monde était fini, on le comprendrait » prêtée à Galilée dans certains exposés n'est pas vérifiée : on retiendra seulement que la question lui semble excéder notre compréhension. Le paradoxe de l'infini que Galilée expose dans les *Discours* (1638) est repris dans le chapitre « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie",
          t: "Le monde peut-il être infini sans que Dieu cesse d'être seul infini ? C'est la distinction de Cues. Pour la tradition islamique, l'infini actuel de Dieu (sans limite ni partie) s'accorde avec un monde fini ; Rāzī étudie, de son côté, l'hypothèse d'un espace et de mondes au-delà du cosmos aristotélicien (voir le chapitre « Le lieu selon Rāzī : l'attaque de la théorie de la surface »). Dans les deux traditions, le point commun est que l'étendue du monde est une affaire de raison et de science, non une donnée de la révélation.",
        },
        {
          b: "retenir",
          t: [
            "Cues (1440) : centre et circonférence vont de pair ; le monde ne peut être conçu comme fini ; pas de hiérarchie des lieux ; l'infini actuel est réservé à Dieu.",
            "Bruno (1584) : l'espace est infini parce que l'esprit peut toujours l'étendre ; l'argument a la structure de celui d'Anselme ; le centre est une illusion de point de vue.",
            "Kepler : monde fini (cavité des étoiles, diamètres, infini non mesurable) ; argument valide mais non solide ; précurseur d'Olbers.",
            "Galilée : prudence, l'infini excède l'intellect fini. Bruno est brûlé en 1600, non en 1610.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "descartes-etendue",
      titre: "Descartes : étendue sans vide",
      blocs: [
        {
          b: "p",
          t: "Au XVIIe siècle, l'espace devient un objet de calcul : l'optique, la géométrie, la mécanique le traitent avec des équations. La question philosophique est alors de savoir à quelle condition cette science vaut pour le réel, et ce que devient Dieu dans un monde où tout s'explique par le mouvement. Descartes (1596-1650), Spinoza (1632-1677), Newton (1642-1727) et Leibniz (1646-1716) répondent par quatre conceptions de l'espace.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes", t: "L'espace est de la matière étendue : étendue et corps ne diffèrent que par la pensée. Pas de vide." },
            { titre: "Spinoza", t: "L'étendue est un attribut de l'unique substance (Dieu, ou la Nature)." },
            { titre: "Newton", t: "L'espace est un réceptacle absolu, infini, immobile, qui existe sans les corps." },
            { titre: "Leibniz", t: "L'espace est l'ordre des coexistences possibles : sans choses, pas d'espace." },
          ],
        },
        {
          b: "p",
          t: "Ces quatre auteurs ne sont pas tous physiciens : Spinoza, opticien-artisan, ne l'est pas ; Newton, qui dirigea la Monnaie, et Leibniz, inventeur de machines à calculer, n'ont pas non plus « dédaigné la technique ». Ce qui les rapproche est la nécessité de **réconcilier Dieu et l'espace sans limiter Dieu** : si l'espace est ce dans quoi la cause première s'exerce, sa nature doit permettre l'exercice des attributs divins sans les borner. Le reste de ce chapitre suit les quatre réponses.",
        },
        { b: "h", t: "Étendue et corps" },
        {
          b: "p",
          t: "Dans les *Principes de la philosophie* (1644, en latin ; traduction française en 1647), Descartes définit l'espace par l'**étendue**. Il procède par une expérience de pensée. On peut imaginer un corps (une pierre) et lui ôter, un à un, tout ce qui n'est pas indispensable : la dureté, la couleur, la pesanteur, la chaleur. Ce qui reste, c'est l'étendue en longueur, largeur et profondeur. Si l'on retire ensuite le corps lui-même du lieu qu'il occupait, on pense encore une étendue de même grandeur et de même figure. Descartes en conclut (II, 10-13) que l'étendue qui constitue la nature du corps constitue aussi celle de l'espace : ils ne diffèrent que **par notre manière de les penser** (distinction de raison).",
        },
        {
          b: "def",
          titre: "espace et lieu chez Descartes",
          t: "L'**espace** (ou lieu *intérieur*) est la grandeur et la figure de ce qu'un corps occupe. Le **lieu** (extérieur) est la situation de ce corps par rapport aux corps voisins. Ce lieu change quand les voisins changent ; l'espace, pris comme étendue, ne change pas avec le corps particulier qui l'occupe.",
        },
        {
          b: "p",
          t: "Reconstruction de l'argument :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'on retire d'un lieu le corps qui l'occupe, on pense encore une étendue de même grandeur et de même figure.",
            "Cette étendue est donc pensée indépendamment du corps particulier.",
            "Mais une étendue ne subsiste pas seule : le « rien » n'a aucune propriété, donc aucune extension (II, 16).",
            "Donc l'étendue de l'espace est celle d'une substance corporelle : espace et corps ont la même nature, et ne diffèrent que par la pensée.",
          ],
        },
        {
          b: "rem",
          titre: "La méthode du doute et le rasoir",
          t: "On rapproche parfois cette élimination de tout ce qui peut être mis en doute de l'économie d'Ockham. Le rapprochement est libre : Descartes applique à la matière la méthode du doute des *Méditations*, qui garde ce qui résiste, non une règle d'économie d'entités. Pour l'exemple parallèle de la cire dans la deuxième *Méditation*, voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie ». Pour le statut ontologique de l'étendue (substance ou accident ?), voir « Substance, accident, matière et forme ».",
        },
        { b: "h", t: "Pas de vide" },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "L'argument de Descartes contre le vide (*Principes*, II, 16-17). $p$ : « il y a un vide (un espace sans corps) » ; $q$ : « il y a une étendue qui n'est étendue d'aucune substance corporelle ». Le vide serait une étendue sans corps ; or toute étendue est étendue d'une substance, donc le vide est impossible.",
        },
        {
          b: "p",
          t: "Le monde est donc un **plein**. Cet argument fait de l'étendue une propriété qui exige un **support** ; il identifie le vide au non-être (le rien n'a pas d'extension) et l'espace à une substance. L'objection est double : on peut penser l'étendue sans la matière (c'est ce que fera Newton), et l'expérience vient démentir la physique cartésienne (le vide de Torricelli, 1643 ; l'expérience du Puy-de-Dôme, 1648, de Pascal ; les hémisphères de Magdebourg, de Guericke). La physique moderne répond d'une autre façon : l'espace peut être vide de matière et pourtant porteur de propriétés (champs, énergie du vide). Le « vide » quantique n'est pas le néant de Descartes. Sur Aristote et Lucrèce à propos du vide, voir « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        {
          b: "p",
          t: "Descartes soutient aussi que le monde est **indéfini**, non infini : « infini » est réservé à Dieu (*Principes*, I, 26-27), et l'étendue du monde n'a pas de limites que nous puissions assigner. Henry More, dans sa correspondance avec lui (1648-1649), objecte que ce refus de dire « infini » est verbal. Pour le débat sur l'infini, voir plus haut la section sur l'univers infini.",
        },
        { b: "h", t: "Divisibilité à l'infini" },
        {
          b: "p",
          t: "Descartes (II, 20) soutient qu'il n'y a pas d'atomes insécables, et l'argument est théologique : même si l'on supposait que Dieu a fait une particule si petite qu'aucune créature ne puisse la diviser, il ne pourrait pas lui retirer son propre pouvoir de la diviser. Aucun corps n'est donc indivisible *en soi*.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est tout-puissant.",
            "Un corps indivisible limiterait le pouvoir de Dieu de le diviser.",
            "Donc tout corps est divisible : la division n'a pas de terme.",
          ],
        },
        {
          b: "p",
          t: "On dit parfois que la matière cartésienne est un « assemblage d'objets infiniment petits » : c'est inexact. Descartes dit qu'elle est **indéfiniment divisible**, non qu'elle est composée d'infinitésimaux actuels. La question de l'atomisme est un des grands débats du kalām : les ashʿarites soutiennent qu'il existe une partie indivisible (*al-juzʾ allādhī lā yatajazzaʾ*), et le muʿtazilite al-Naẓẓām soutient la divisibilité indéfinie, ce qui le rapproche de Descartes ; voir le chapitre « Atomes et divisibilité sans fin » (logique « Méréologie ») et, pour l'ontologie du kalām, « Identité, individuation, universaux, parties et touts » (métaphysique).",
        },
        { b: "h", t: "Le mouvement dans le plein" },
        {
          b: "def",
          titre: "mouvement selon Descartes",
          t: "« Le transport d'une partie de la matière, ou d'un corps, du voisinage de ceux qui le touchent immédiatement, et que l'on considère comme en repos, dans le voisinage de quelques autres » (*Principes*, II, 25, résumé). Le mouvement est donc un **transport relatif**, d'un voisinage à un autre.",
        },
        {
          b: "p",
          t: "Dans un plein, un corps ne peut se déplacer qu'en chassant celui qui est devant lui, qui en chasse un autre, de proche en proche, jusqu'à ce que le dernier occupe la place laissée par le premier. Tout mouvement est donc un **mouvement en boucle** (un tourbillon, ou une file de dominos qui se referme). Cette conception **exclut l'action à distance** au profit de la transmission par contacts. Elle est exactement le contraire de ce que fera Newton, et les cartésiens opposeront le tourbillon à l'attraction. Il est faux de dire, comme on l'entend parfois, qu'elle rend possible l'action d'une masse sur une autre à distance.",
        },
        { b: "h", t: "Dieu, vérités éternelles et lois de la nature" },
        {
          b: "p",
          t: "Si le monde est régi par des lois, comment sauvegarder la toute-puissance de Dieu ? Un Dieu lié par les lois de la physique serait-il limité ? On peut présenter le problème comme un dilemme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est tout-puissant.",
            "Le monde obéit à des lois physiques.",
            "Donc ou bien les lois sont voulues par Dieu (il se les impose librement), ou bien elles le limitent de l'extérieur.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Volontarisme (Descartes)", t: "Dans les lettres à Mersenne du printemps 1630, Descartes soutient que Dieu a créé librement même les vérités éternelles (mathématiques comprises) : elles dépendent de sa volonté. Les lois de la nature (*Principes*, II, 36-37) découlent de l'immutabilité de Dieu, qui conserve la même quantité de mouvement dans le monde." },
            { titre: "Nécessité (Spinoza)", t: "Les lois découlent de la nature divine avec la même nécessité que les propriétés d'un triangle découlent de sa définition (*Éthique*, I, 29 et 33). Le dilemme disparaît : les lois ne limitent pas Dieu, puisqu'elles ne sont pas extérieures à lui." },
            { titre: "Harmonie préétablie (Leibniz)", t: "Dieu choisit, parmi une infinité de mondes possibles, le meilleur ; les lois de la nature sont contingentes (elles n'étaient pas nécessaires) mais Dieu est lié par sa propre sagesse, non par une contrainte extérieure." },
            { titre: "Accoutumance (ʿāda) des ashʿarites", t: "L'enchaînement des causes et des effets est une habitude que Dieu fait régner (*ʿāda*) ; il peut la suspendre. Voir le chapitre « Causalité naturelle et divine, occasionnalisme »." },
          ],
        },
        {
          b: "p",
          t: "Pour les ashʿarites, la thèse de Descartes est proche : l'ordre du monde dépend de la volonté divine, non d'une nécessité qui s'imposerait à Dieu. Il faut pourtant ne pas aller trop vite : Descartes garde des lois stables (conservation du mouvement) et une physique mécaniste, alors que l'occasionnalisme ashʿarite ne reconnaît aucune efficacité propre aux créatures (voir « Dieu, pouvoir et volonté chez al-Ījī »).",
        },
        {
          b: "histoire",
          titre: "Les condamnations de Descartes",
          t: "Descartes quitte la France en 1628 pour les Provinces-Unies, où il vivra l'essentiel de sa vie adulte. Sa philosophie y suscite des querelles : celle d'Utrecht (autour de Voetius, à partir de 1641-1642) et celle de Leyde (1647). Ses œuvres sont mises à l'Index en 1663, et plusieurs universités et autorités calvinistes limitent ou interdisent l'enseignement cartésien dans les décennies suivantes. Le reproche revient d'une faculté à l'autre : le doute méthodique ouvrirait la voie à celui des Écritures et de Dieu. Sa mécanique laisse en réalité à Dieu un espace libre pour une volonté sans limite, et c'est ce qu'il revendique.",
        },
        { b: "h", t: "Spinoza : l'étendue, attribut de Dieu" },
        {
          b: "p",
          t: "Spinoza commente Descartes dans les *Principes de la philosophie de Descartes* (1663) et en reprend l'essentiel sur l'espace et le vide, mais s'en écarte radicalement dans l'*Éthique* (publiée en 1677, après sa mort). Descartes avait posé deux substances, la pensée et l'étendue ; Spinoza n'en admet qu'**une**, Dieu ou la Nature, dont l'étendue et la pensée sont deux attributs (*Éthique*, I, 14-15 et II, 1-2). Le vide est impossible (I, 15, scolie). Comme Dieu est étendu, au sens où l'étendue est l'un de ses attributs, l'objection de corporéalité tombe : il s'agit d'une étendue infinie et indivisible, non de corps. Dieu n'est pas un esprit séparé qui agit sur la matière : il est **immanent**, ce qui valut à Spinoza l'accusation d'athéisme.",
        },
        {
          b: "p",
          t: "Pour la physique, cela change le statut du repos. Chez Descartes, le mouvement est donné à la matière de l'extérieur (Dieu) et un corps immobile est un corps au repos, sans force. Chez Spinoza, le mouvement et le repos sont des **modes éternels** de l'étendue, non des états accordés après coup ; chaque chose s'efforce de persévérer dans son être (*conatus*, III, 6). Certains lecteurs résument en disant que le repos spinoziste est l'équilibre de deux forces contraires ; la formule est celle des commentateurs, non celle du texte, qui parle de proportions de mouvement et de repos. Ce qu'il faut retenir pour l'espace : chez Spinoza, **pas de séparation entre l'ordre des idées et l'ordre des choses** (II, 7), donc pas de séparation entre esprit et étendue.",
        },
        {
          b: "rem",
          titre: "Lectures",
          t: "Sur le contexte intellectuel du XVIIe siècle et le radicalisme spinoziste : Jonathan Israel, *Les Lumières radicales* (traduction française, 2005), et Yves Citton, *L'Envers de la liberté* (2006).",
        },
        {
          b: "retenir",
          t: [
            "Descartes : l'espace est l'étendue, de même nature que le corps ; il n'y a pas de vide ; la matière est indéfiniment divisible ; le monde est indéfini, non infini.",
            "Le mouvement est un transport relatif de voisinage en voisinage ; dans le plein, il se fait par contacts et en boucle, sans action à distance.",
            "Dieu crée librement les vérités éternelles (1630) ; Spinoza supprime le dilemme par la nécessité, Leibniz par le meilleur des mondes, les ashʿarites par la ʿāda.",
            "Spinoza : l'étendue est un attribut de la substance unique, le mouvement et le repos en sont des modes éternels.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "newton-espace-absolu",
      titre: "Newton : espace absolu",
      blocs: [
        {
          b: "p",
          t: "Isaac Newton (1642-1727) a eu une influence philosophique considérable alors qu'il se défendait d'être philosophe. Il fonde la mécanique dans les *Philosophiae naturalis principia mathematica* (1687) sur un cadre : un espace et un temps **absolus**. Ce cadre a été considéré, pendant plus de deux siècles, comme celui de la physique.",
        },
        { b: "h", t: "Absolu et relatif" },
        {
          b: "def",
          titre: "espace absolu, espace relatif",
          t: [
            "Dans le scolie qui suit les définitions des *Principia*, Newton distingue l'espace **absolu**, qui reste « sans relation à rien d'extérieur », toujours semblable et immobile, et les espaces **relatifs**, mesures mobiles de ce premier espace, que nous repérons par rapport à des corps. Il fait de même pour le temps (absolu, « vrai et mathématique », qui s'écoule uniformément ; relatif, mesuré par le mouvement des astres, de l'horloge), pour le lieu et pour le mouvement.",
            "Le **mouvement absolu** est le changement de lieu absolu ; le **mouvement relatif** est le changement de lieu relatif. La question est : peut-on distinguer le vrai mouvement du mouvement apparent ?",
          ],
        },
        {
          b: "p",
          t: "Newton répond oui, par les **effets** du mouvement. Dans l'expérience du **seau** : un seau rempli d'eau est suspendu à une corde que l'on torsade, puis lâché. Au début, le seau tourne, l'eau reste plate (mouvement relatif entre eau et seau, sans concavité). Ensuite, l'eau est entraînée et tourne avec le seau : elle devient creuse, alors que l'eau et le seau sont au repos l'un par rapport à l'autre. Si le mouvement relatif au seau expliquait la concavité, elle serait maximale au début et nulle à la fin ; c'est l'inverse. La concavité est donc l'effet d'un mouvement **absolu** de rotation, relatif à l'espace absolu. Même idée avec deux globes reliés par une corde et tournant autour de leur centre commun : la tension de la corde révèle la rotation vraie.",
        },
        {
          b: "rem",
          titre: "Ce que l'argument établit, et ce qu'il laisse ouvert",
          t: "Le seau et les globes montrent qu'il existe des effets dynamiques (la concavité, la tension) qui ne se réduisent pas au mouvement relatif entre le corps et ses voisins immédiats. Ils ne montrent pas que ces effets viennent du mouvement par rapport à un espace absolu : on peut supposer que c'est par rapport à l'ensemble des étoiles (idée de Mach, 1883 ; voir le chapitre « La philosophie de la nature : questions, histoire, courants »), ou à un espace-temps muni d'une structure inertielle. Par ailleurs, la mécanique de Newton elle-même ne détecte pas une vitesse **uniforme** absolue (corollaire V : les mouvements relatifs sont les mêmes qu'on soit en repos ou en translation uniforme). L'espace absolu de Newton contient donc plus de structure que la physique ne peut en observer : c'est le point que Leibniz exploitera.",
        },
        { b: "h", t: "Newton contre Descartes" },
        {
          b: "p",
          t: "Dans un texte resté inédit de son vivant, *De gravitatione et aequipondio fluidorum* (rédigé vers 1670 ; publié en 1962 par A. R. Hall et M. B. Hall), Newton répond à l'argument cartésien de l'élimination par le doute : si l'on retire tout ce qui peut être mis en doute, il ne reste pas l'étendue seule.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Descartes réduit le corps à l'étendue, en écartant tout ce qui est douteux.",
            "Mais ôter aussi la puissance par laquelle les corps agissent sur d'autres corps et sur les perceptions supprimerait le corps.",
            "Donc l'étendue seule ne suffit pas à définir le corps.",
          ],
        },
        {
          b: "p",
          t: "Les corps ont des **facultés propres** (la gravité en est une), distinctes de l'étendue, qui appartiennent à tous les corps. L'étendue est un réceptacle **passif** : éternelle, infinie, incréée, immobile, incapable de provoquer un changement de mouvement dans les corps ou dans les pensées, et divisible en parties contiguës. Elle a « un mode d'exister qui lui est propre » : ni substance, ni accident. **Conséquence** : l'espace peut être vide (« il existe des espaces vides dans la nature »), parcouru par des corps et par des puissances. Newton ajoute que l'étendue est liée à l'être même : tout ce qui existe est quelque part, et Dieu est partout.",
        },
        {
          b: "piege",
          titre: "Newton n'est pas relationniste",
          t: "On entend dire que Newton, par la gravitation sans support matériel, aurait abandonné la conception mécaniste de l'espace pour une conception fondée sur les relations de mouvements, que Leibniz aurait développée. C'est inexact. Newton défend un espace **absolu**, indépendant des corps ; ce que Leibniz développera est précisément la thèse contraire. Ce que Newton abandonne, c'est le mécanisme cartésien (explication par contact) au profit d'une force à distance dont il ne cherche pas la cause : « je ne feins pas d'hypothèses » (*Scolie général*, 1713 ; voir « La philosophie de la nature : questions, histoire, courants »). Dans sa lettre à Bentley (1692-1693), il juge « absurde » qu'un corps agisse sur un autre à distance sans intermédiaire : il n'attribue pas la gravité à une propriété essentielle de la matière.",
        },
        { b: "h", t: "Ligne, mouvement et fluxions" },
        {
          b: "p",
          t: "L'espace newtonien est aussi un outil mathématique. Dans la tradition d'Euclide, une ligne est une succession de points et un mouvement une suite de positions. Newton pense l'inverse : une ligne est le **trajet** d'un point en mouvement, et les quantités mathématiques sont engendrées par un mouvement continu. Sa méthode des **fluxions** (vers 1665-1671) calcule la vitesse d'une grandeur qui varie et, de la vitesse, l'espace parcouru. Dans les *Principia*, il préfère à la considération d'infiniment petits actuels la méthode des « premières et dernières raisons », proche des limites. Le calcul infinitésimal est inventé indépendamment par Leibniz, qui publie le sien en 1684, d'où la querelle de priorité. Pour la philosophie de l'espace, l'essentiel est qu'un mouvement, une ligne, une trajectoire sont **réels sans être matériels** : le tracé matériel d'une figure n'est que la représentation corporelle de ce qui était déjà dans l'espace.",
        },
        { b: "h", t: "Dieu, la nature et l'explication" },
        {
          b: "p",
          t: "Pour Newton, Dieu est omniprésent : il « dure toujours et est présent partout », et par son existence il constitue la durée et l'espace (*Scolie général*). Dans l'*Optique* (1704), il va jusqu'à dire que l'espace est comme le *sensorium* de Dieu, l'organe par lequel il perçoit les choses : une image que Leibniz relèvera. Mais Newton refuse l'explication par un recours direct et soudain à Dieu (*ex machina*), là où une cause naturelle est disponible. Un Dieu rationnel et tout-puissant n'a pas besoin d'être magicien ; tant que la physique fonctionne, on cherche des causes physiques. Il utilise aussi un principe d'économie : ne pas multiplier les causes sans nécessité (*Principia*, règle I).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est tout-puissant et rationnel.",
            "Un Dieu rationnel n'a pas besoin d'interventions arbitraires.",
            "Donc on doit préférer les explications naturelles tant que la physique fonctionne : la physique ne doit pas invoquer Dieu pour combler ses lacunes.",
          ],
        },
        {
          b: "piege",
          titre: "Newton, lui, invoque Dieu pour corriger les orbites",
          t: "La conclusion « ne pas invoquer Dieu » est celle des newtoniens postérieurs, non celle de Newton. Il pensait que les perturbations mutuelles des planètes et des comètes risquaient de dérégler le système solaire et que Dieu devait le réformer (*Optique*, Question 31 ; *Scolie général*). C'est le point que Leibniz lui reproche dans sa correspondance avec Clarke : un Dieu qui doit remonter sa montre. Le problème est connu sous le nom de **Dieu bouche-trou** (*God of the gaps*) : faire de Dieu l'explication de ce que la science n'explique pas encore. Pour la théologie, l'écueil est le même : si la lacune se comble, le Dieu de la lacune disparaît. Les théologiens du kalām ont fondé la preuve de Dieu non sur des lacunes, mais sur la contingence et la nouveauté du monde ; voir « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "p",
          t: "L'intérêt de Newton pour l'alchimie et la chronologie biblique, très présent dans ses manuscrits, n'en fait pas un partisan de la magie : il y cherche des principes actifs dans la matière et des preuves de l'ordre providentiel.",
        },
        { b: "h", t: "L'espace comme étalon, et le temps absolu" },
        {
          b: "p",
          t: "Si tout mouvement mesurable est relatif, comment comparer les mouvements ? Une réponse consiste à adopter, **par convention**, un référentiel (et une unité) : l'immobilité relative qui permet de comparer n'est pas un lieu, mais un **étalon**. L'espace newtonien joue alors le rôle d'un cadre de mesure sans pouvoir d'action : un espace qui rend les mesures possibles, exactes, comparables, mais qui n'altère rien. C'est le cadre conceptuel de la science classique, et de la géographie classique, qui dresse ses cartes comme si l'espace permettait de mesurer des mouvements absolus. Prudence : le choix d'un référentiel est une convention commode, mais il n'est pas **arbitraire quant aux lois**. Les lois de Newton ne valent que dans les référentiels inertiels (ceux qui sont en translation uniforme les uns par rapport aux autres). On rapproche cette idée du **conventionnalisme** de Poincaré (le choix d'une géométrie est une convention) ; voir le chapitre « Épistémologie de la géographie et du concept d'espace ».",
        },
        {
          b: "p",
          t: "Newton pose aussi un **temps absolu**. Sa mise en cause viendra de la théorie de l'évolution (qui historicise la nature), de la psychologie de la mémoire et de l'inconscient, puis, de façon décisive, de la relativité d'Einstein (1905 pour la relativité restreinte, qui rend la simultanéité relative au référentiel ; voir « Espace et temps de Hegel à Deleuze »). L'idée d'un temps et d'un espace absolus, éternels, avait déjà été soutenue dans le monde de l'islam par Abū Bakr al-Rāzī (mort vers 925), qui comptait l'espace absolu et le temps absolu parmi les cinq principes éternels ; voir « Le lieu selon Rāzī : les théories et leur défense » et « Le compte platonicien du temps chez Rāzī ».",
        },
        {
          b: "rem",
          titre: "Une thèse d'interprétation, au conditionnel",
          t: "Selon une lecture, Newton serait le premier à penser distinctement l'espace comme concept et la gravité comme moteur du mouvement : la physique s'occuperait désormais du mouvement dans l'espace, la philosophie de l'espace sans mouvement, ce qui aurait ôté à la philosophie l'étude du mouvement, comme la définition de l'être chez Aristote (prédicat de la substance) avait fait perdre à la réflexion sur l'être de sa transcendance. Cette lecture est ingénieuse et reste discutable : Newton lui-même se voyait philosophe naturel, et les débats sur l'espace et le temps n'ont pas quitté la philosophie (voir la correspondance avec Clarke).",
        },
        {
          b: "retenir",
          t: [
            "Espace et temps absolus (*Principia*, 1687) : indépendants des corps ; mouvement vrai et mouvement apparent ; le seau révèle une rotation absolue par ses effets.",
            "*De gravitatione* contre Descartes : le corps a des facultés qui ne sont pas l'étendue ; l'espace peut être vide ; il est passif, réceptacle.",
            "Newton n'est pas relationniste ; il refuse l'action à distance sans cause mais s'en tient aux lois (« je ne feins pas d'hypothèses »).",
            "Il invoque l'intervention divine pour corriger les orbites : c'est le point qui oppose Leibniz et Clarke.",
            "L'espace newtonien sert d'étalon de mesure ; le référentiel n'est pas arbitraire quant aux lois.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "leibniz-clarke",
      titre: "Leibniz : espace relationnel et correspondance avec Clarke",
      blocs: [
        {
          b: "p",
          t: "Gottfried Wilhelm Leibniz (1646-1716) est à la fois diplomate, juriste, mathématicien (il invente le calcul différentiel et intégral, publié en 1684) et philosophe. Pour lui, l'ordre et la perfection sont du domaine du possible. Sa philosophie de l'espace se lit dans une querelle célèbre : la **correspondance avec Samuel Clarke** (1715-1716), le disciple et porte-parole de Newton. L'échange commence quand Leibniz se plaint, dans une lettre à Caroline, princesse de Galles (novembre 1715), du déclin de la religion naturelle en Angleterre, dont il rend en partie responsables les thèses de Newton. Clarke répond ; chacun écrit cinq fois ; Leibniz meurt en novembre 1716, peu après la cinquième réponse de Clarke. L'ensemble est publié par Clarke en 1717.",
        },
        { b: "h", t: "Deux appuis : la perfection divine et le calcul de l'infini" },
        {
          b: "p",
          t: "La philosophie de Leibniz s'appuie sur deux piliers. D'une part, une thèse sur Dieu : Dieu est parfait, il pense parfaitement, donc il a créé le **meilleur des mondes possibles**, qui est unique. Tout, dans ce monde, doit être parfaitement conçu dans son entendement : la **notion complète** de chaque individu enferme tous ses prédicats et tous ses événements (*Discours de métaphysique*, § 8 et 13). D'autre part, une pratique mathématique : le calcul infinitésimal, qui saisit une grandeur par une somme de différences de plus en plus petites, et la **loi de continuité**. De là l'ambition d'une philosophie où le monde se calcule.",
        },
        {
          b: "def",
          titre: "déterminisme (au sens de Leibniz) et fatalisme",
          t: [
            "Le **déterminisme** est la thèse selon laquelle l'état présent du monde et les lois fixent entièrement son état à tout autre moment. On distingue le déterminisme **physique** (par les lois de la nature) du déterminisme **logique ou théologique** (tout est contenu dans la notion complète ou le décret divin). Le **fatalisme**, lui, soutient que le résultat arrive quoi qu'on fasse.",
            "Leibniz accepte la détermination par la notion complète, mais refuse le fatalisme : une action libre est « certaine mais non nécessaire », car sa négation n'implique pas contradiction (voir « Des mégariques à Kripke » dans la logique modale ; pour la nécessité hypothétique et le meilleur des mondes, « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
          ],
        },
        {
          b: "p",
          t: "Un monde de **compossibles** : toutes les substances d'un monde sont ajustées les unes aux autres ; deux possibles peuvent chacun être cohérents sans pouvoir coexister (ils sont incompossibles). Dans cette perspective, l'espace est ce qui exprime la **compatibilité des coexistences**. Sur les monades, voir le chapitre de la philosophie de l'esprit « Leibniz : perception, conscience et petites perceptions ».",
        },
        { b: "h", t: "L'espace comme ordre des coexistences" },
        {
          b: "def",
          titre: "relationnisme",
          t: [
            "Pour Leibniz, l'espace n'est ni une substance ni un récipient : c'est l'**ordre des coexistences possibles** entre les choses ; le temps est l'**ordre des successions** (troisième écrit, § 4 ; cinquième écrit, § 47). Sans choses, il n'y a pas d'espace. On obtient la notion d'espace en considérant plusieurs choses qui existent ensemble et en faisant abstraction de leur nature : ce qui reste est leur manière d'être situées les unes par rapport aux autres. L'espace est donc quelque chose d'**idéal**.",
            "Cette position s'appelle le **relationnisme**. Elle s'oppose au **substantivalisme** (Newton, Clarke), pour qui l'espace est une entité en soi, et à la thèse de Kant, pour qui l'espace est une forme a priori de la sensibilité.",
          ],
        },
        {
          b: "p",
          t: "Leibniz appuie la thèse de deux arguments.",
        },
        {
          b: "def",
          titre: "principe de raison suffisante, principe des indiscernables",
          t: [
            "Le **principe de raison suffisante** : rien n'arrive, aucune vérité n'est vraie, sans qu'il y ait une raison pour laquelle il en est ainsi et pas autrement.",
            "Le **principe des indiscernables** (ou identité des indiscernables) : deux choses qui ne diffèrent par aucune propriété, y compris leurs relations, ne sont pas deux, mais une seule et même chose.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "L'argument de Leibniz (deuxième et troisième écrits). $p$ : « l'espace est un être absolu, existant sans les choses » ; $q$ : « deux états du monde ne différant que par la position absolue de l'ensemble (translation, rotation) seraient deux possibilités distinctes » ; $r$ : « Dieu n'aurait aucune raison de choisir l'une plutôt que l'autre ». Si l'espace était absolu, ces états seraient distincts ; Dieu n'aurait alors aucune raison de choisir ; or Dieu a toujours une raison : donc l'espace n'est pas absolu.",
        },
        {
          b: "p",
          t: "L'exemple de Leibniz : supposons que Dieu ait placé l'univers un kilomètre plus à l'est, ou l'ait tourné d'un demi-tour, en gardant toutes les relations entre les corps. Pour l'espace absolu, ce sont deux mondes différents. Pour Leibniz, rien ne les distingue : ce serait **le même monde**, décrit deux fois. L'argument est le même pour le temps : un monde créé un an plus tôt, avec toutes les successions inchangées, ne serait pas un autre monde. La conclusion est que la position absolue n'est pas une propriété réelle.",
        },
        {
          b: "p",
          t: "Il faut ajouter deux remarques. Le mathématicien Leibniz pense la position en termes de **situation** (*situs*) : dès 1679, il projette une géométrie qui traite les situations (*analysis situs*), relations de lieu qu'on peut comparer sans coordonnées. Dans un repérage par coordonnées, le lieu d'un point se définit comme un **écart à une origine** conventionnelle : la distance est relationnelle. Ensuite, Yvon Belaval a lu l'espace leibnizien comme l'« intérieur de l'esprit de Dieu », plan de toutes les compossibilités : immobile, infini, inétendu. Cette lecture est celle de Belaval, non un texte de Leibniz ; elle s'appuie sur une idée authentique, celle de Dieu comme « région des vérités éternelles » (*Monadologie*, § 43), mais Leibniz parle d'espace des phénomènes, non de l'esprit de Dieu.",
        },
        { b: "h", t: "Clarke répond" },
        {
          b: "cartes",
          items: [
            { titre: "La volonté de Dieu", t: "Clarke soutient que la volonté divine peut choisir entre deux possibilités équivalentes sans raison antécédente : c'est justement le signe de sa liberté. Dire que Dieu n'a pas de raison de placer le monde ici plutôt que là ne prouve rien contre l'espace absolu." },
            { titre: "L'espace, propriété de la présence divine", t: "L'espace est infini, éternel, immuable, conséquence de l'existence d'un être infini. L'ôter, ce serait ôter l'immensité de Dieu." },
            { titre: "Le mouvement absolu est observable", t: "On reconnaît le mouvement vrai à ses effets (force centrifuge, concavité du seau), non à de simples changements de relation entre corps. Un espace purement relationnel ne rendrait pas compte de la différence entre mouvement absolu et mouvement relatif." },
          ],
        },
        {
          b: "p",
          t: "La réplique de Leibniz porte sur chaque point. Il tient le principe de raison suffisante pour premier : un choix sans raison serait une pure indifférence, impossible chez un Dieu sage (il refuse l'âne de Buridan et l'équilibre d'indifférence). Il refuse qu'on fasse de l'espace une propriété de Dieu, car ce serait faire de Dieu un être situé et composé de parties. Il admet qu'il y ait des effets dynamiques, mais soutient que les forces sont réelles **dans les corps** (la « force vive »), de sorte que la distinction entre mouvement vrai et apparent n'exige pas de position absolue. C'est le noyau d'un débat que la physique n'a pas clos : la **mécanique néo-newtonienne** (où l'accélération est absolue sans que la vitesse le soit), l'idée de Mach (l'inertie vient de la distribution de la matière) et la relativité générale (l'espace-temps est une entité dynamique, qui peut courber) redistribuent les rôles sans donner raison à l'un seul des deux camps. Voir « La philosophie de la nature : questions, histoire, courants » et « Espace et temps de Hegel à Deleuze ».",
        },
        { b: "h", t: "Le sensorium et l'horloge" },
        {
          b: "p",
          t: "Le premier écrit de Leibniz s'en prend à deux idées de Newton. D'abord, l'espace comme « sensorium » de Dieu : si Dieu perçoit les choses dans l'espace comme dans un organe, il a besoin d'un organe, donc d'un corps ; l'espace serait comme son corps. Clarke répond que Newton parle par comparaison, non au sens propre : Dieu perçoit les choses parce qu'il est présent à elles, non parce qu'il aurait un organe. Ensuite, Leibniz reproche à Newton de soutenir que Dieu doit, de temps en temps, remonter sa montre, c'est-à-dire corriger les dérèglements du système du monde. Un ouvrier qui doit retoucher son œuvre est inférieur à celui qui la fait parfaite du premier coup. Clarke répond que la conservation et le gouvernement continus du monde par Dieu ne sont pas un défaut : une nature qui irait toute seule rendrait Dieu inutile et conduirait au matérialisme.",
        },
        {
          b: "rem",
          titre: "Ce que cette querelle apporte à la théologie islamique",
          t: "Chacun accuse l'autre d'ouvrir la voie à l'impiété. Pour Leibniz, un Dieu qui répare est un Dieu qui s'est trompé. Pour Clarke, une nature autonome fait de Dieu un roi fainéant. Les ashʿarites iraient plus loin que Clarke : toute efficacité naturelle est refusée aux créatures, et Dieu crée à chaque instant les événements, de sorte que la question de l'horloge qui tourne seule ne se pose pas (voir « Causalité naturelle et divine, occasionnalisme »). Le débat montre ce que valent les deux écueils symétriques : un Dieu réduit à une origine lointaine, et un Dieu tellement présent que la nature n'a plus d'ordre propre.",
        },
        { b: "h", t: "Contenant, substance, relation" },
        {
          b: "cartes",
          items: [
            { titre: "Contenant", t: "L'espace est ce qui contient les choses : Aristote (le lieu comme limite du contenant), Newton (un contenant absolu, indépendant de son contenu)." },
            { titre: "Substance", t: "L'espace est de l'étoffe de l'être : Spinoza (l'étendue est un attribut de la substance unique)." },
            { titre: "Relation", t: "L'espace est un ordre entre les choses : Leibniz. Jacques Lévy et Michel Lussault (2003) le lisent comme non matériel et relationnel : ni contenant ni substance, ni ancré à une étendue préalable, ni dépendant de règles générales." },
          ],
        },
        {
          b: "p",
          t: "Une objection a été faite à cet espace relationnel : il suppose une **logique numérique**. Quelles réalités y entrent ? Un objet irrationnel, une pulsion, un objet d'art ? La réponse de Leibniz serait que les relations sont celles des phénomènes bien fondés, et que l'ordre d'espace s'applique à tout ce qui coexiste, quelle que soit sa nature ; l'espace est « idéal », et seules les monades sont réelles. La question reste discutée, et c'est ce que reprendront les philosophies contemporaines de l'espace.",
        },
        {
          b: "retenir",
          t: [
            "Leibniz : l'espace est l'ordre des coexistences possibles, le temps l'ordre des successions ; sans choses, pas d'espace.",
            "Contre l'espace absolu : principe de raison suffisante (Dieu n'aurait aucune raison de placer le monde ici) et principe des indiscernables.",
            "Clarke répond par la liberté divine, l'espace comme conséquence de l'immensité de Dieu et l'observabilité du mouvement absolu.",
            "Sensorium et horloge : le Dieu qui perçoit par un organe et qui remonte sa montre est ce que Leibniz refuse.",
            "Leibniz n'est pas fataliste : une vérité contingente est certaine, non nécessaire.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "hume-kant",
      titre: "Hume et Kant : l'espace dans l'esprit",
      blocs: [
        {
          b: "p",
          t: "Au XVIIIe siècle, la discussion se déplace : au lieu de demander ce qu'est l'espace en soi (substance, ordre, étendue), on demande **d'où vient l'idée d'espace**. Les deux principales réponses sont celle de l'empirisme (Hume) et celle de Kant, qui prend position entre Newton et Leibniz.",
        },
        { b: "h", t: "Hume : l'espace composé de minima" },
        {
          b: "p",
          t: "David Hume (1711-1776) applique à l'espace le principe de la copie : toute idée vient d'une impression. Les seules impressions qui peuvent fournir l'idée d'espace sont celles de la **vue** et du **toucher** : des points colorés disposés d'une certaine façon, et des points tangibles. Aucune impression interne (passion, émotion) n'est le modèle de l'idée d'espace. Il n'y a pas d'idée d'un espace absolument vide : l'idée de « vide » naît d'une distance entre des objets visibles ou tangibles (deux lumières séparées par l'obscurité), non d'une étendue sans rien. Hume distingue enfin l'ensemble **coexistant** des idées d'espace (un ordre de points visibles et tangibles) de l'ensemble **successif** du temps (des instants indivisibles qui ne coexistent pas ; *Traité*, I, 2, 3). Deleuze a lu dans cette thèse l'unité du problème de l'esprit et de celui de l'espace (*Empirisme et subjectivité*, 1953).",
        },
        {
          b: "p",
          t: "Plus surprenant : dans le *Traité de la nature humaine* (1739-1740), Hume soutient que l'espace est composé de **points indivisibles**. L'argument est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'esprit fini ne peut contenir une infinité de parties : sa capacité est finie.",
            "Donc l'idée d'un espace ne contient qu'un nombre fini de parties.",
            "Chaque partie est une idée simple, indivisible, d'une étendue minimale (un *minimum sensible*, qu'on ne peut diviser sans l'anéantir).",
            "Donc l'espace (et le temps) sont composés de parties indivisibles : des points sensibles, des instants.",
          ],
        },
        {
          b: "p",
          t: "L'argument central est donc la finitude de l'esprit, non la difficulté de diviser sans produire de fragment. L'objection principale est qu'il confond l'**idée** de l'espace avec l'**espace** : de ce qu'une idée n'a qu'un nombre fini de parties, on ne peut conclure que la chose en a aussi. Les mathématiques (continu, dénombrabilité, théorie de la mesure) offrent des réponses, et Kant refuse de faire dépendre la géométrie des minima de l'imagination. Pour la divisibilité sans fin et les atomes, voir « Atomes et divisibilité sans fin » (logique « Méréologie »).",
        },
        {
          b: "rem",
          titre: "La gravitation de l'esprit",
          t: "Hume se réclame de Newton. Dans le *Traité* (I, 1, 4), il fait de l'association des idées une sorte d'**attraction** dans le monde mental, aussi féconde que la gravitation dans le monde physique. Sa théorie de la causalité comme habitude (la conjonction constante, non la connexion nécessaire) relève du chapitre « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "Kant : l'espace, forme de la sensibilité" },
        {
          b: "p",
          t: "Emmanuel Kant (1724-1804) donne dans l'*Esthétique transcendantale* de la *Critique de la raison pure* (1781, 2e édition 1787) une troisième voie. L'espace n'est ni une substance (Newton) ni un ordre dérivé des choses (Leibniz) : c'est une **forme a priori de la sensibilité**, la structure dans laquelle nous recevons les choses.",
        },
        {
          b: "def",
          titre: "intuition, concept, a priori, transcendantal",
          t: [
            "Une **intuition** est une représentation immédiate et singulière ; un **concept** est une représentation générale et médiate (par des caractères communs).",
            "**A priori** : indépendant de l'expérience. **Transcendantal** : qui concerne les **conditions a priori de possibilité** de la connaissance. Ce n'est ni « transcendant » (qui dépasse l'expérience), ni « partagé par tous ».",
          ],
        },
        {
          b: "p",
          t: "L'**exposition métaphysique** de l'espace donne quatre arguments :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'espace n'est pas un concept empirique : la représentation d'espace est présupposée pour rapporter les sensations à quelque chose d'extérieur.",
            "C'est une représentation nécessaire a priori : on ne peut pas se représenter qu'il n'y ait pas d'espace, bien qu'on puisse penser un espace sans objets.",
            "L'espace est unique ; les espaces sont des parties de l'unique espace : c'est une intuition, non un concept.",
            "Il est donné comme une grandeur infinie.",
          ],
        },
        {
          b: "p",
          t: "L'**exposition transcendantale** est un argument à partir de la géométrie.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "p"],
          conclusion: "r",
          legende: "L'argument de l'exposition transcendantale. $p$ : « la géométrie est synthétique a priori (apodictique) » ; $q$ : « la représentation de l'espace est une intuition pure » ; $r$ : « l'espace est la forme a priori de l'intuition externe ». Prémisses : si la géométrie est synthétique a priori, l'espace est une intuition pure (un simple concept ne donnerait pas de propositions qui le dépassent, et l'expérience ne donne pas de nécessité) ; si l'espace est une intuition pure, elle précède les objets et n'est possible que comme forme du sens externe (propriété formelle du sujet d'être affecté) ; la géométrie est synthétique a priori. Conclusion : l'espace est la forme a priori de l'intuition externe.",
        },
        {
          b: "p",
          t: "L'argument a une prémisse cachée : la géométrie dont parle Kant est la géométrie d'Euclide, et sa nécessité est établie. C'est là que se logent les objections historiques. Les **géométries non euclidiennes** (Lobatchevski, 1829 ; Bolyai, 1832 ; Riemann, 1854, publié en 1868) montrent que la géométrie euclidienne n'est pas nécessaire ; la **relativité générale** (1915) décrit un espace-temps courbe, confirmé par l'éclipse de 1919 ; Poincaré (*La science et l'hypothèse*, 1902) soutient que le choix d'une géométrie est une convention (voir « Épistémologie de la géographie et du concept d'espace ») ; Helmholtz (1868) soutient qu'on peut imaginer une expérience dans un espace non euclidien. Pour la cohérence relative des géométries non euclidiennes (Beltrami, 1868), voir le chapitre « Théories et modèles » de la logique « Logique des prédicats ». Les kantiens répondent que l'a priori ne contient que la forme **topologique** de l'espace, ou que l'espace perceptif reste euclidien pour nous.",
        },
        {
          b: "piege",
          titre: "« Transcendantal » ne veut pas dire « commun à tous »",
          t: "On lit que l'espace est « transcendantal » parce que tout le monde voit pareil. Ce n'est pas la pensée de Kant : l'universalité vient de la **nécessité**, non d'un accord de fait. Les sujets ont tous la même forme de la sensibilité parce que celle-ci est la condition de toute expérience, non parce qu'on constaterait que chacun voit la même chose.",
        },
        { b: "h", t: "Les mains droite et gauche" },
        {
          b: "p",
          t: "Kant avait aussi une raison propre de refuser le relationnisme : l'argument des **objets incongruents**. Dans un essai de 1768, *Du premier fondement de la différence des régions dans l'espace*, puis dans les *Prolégomènes* (1783, § 13), il remarque que la main droite et la main gauche (ou le gant) ont exactement les mêmes propriétés internes (mêmes grandeurs, mêmes proportions, mêmes angles) et ne sont pourtant pas superposables : on ne peut mettre l'un à la place de l'autre. La différence ne tient donc pas aux relations entre leurs parties. Elle suppose un rapport à l'espace dans son ensemble, que ne rend pas un ordre de relations entre les choses : contre Leibniz, l'espace ne se réduit pas aux relations entre choses.",
        },
        {
          b: "p",
          t: "L'argument a un statut changeant chez Kant lui-même : en 1768 il sert à défendre un espace absolu à la manière de Newton ; dans les *Prolégomènes*, il sert à montrer que l'espace est la forme de notre intuition, non une propriété des choses en soi. Les relationnistes répondent que la différence entre les deux mains tient à une structure d'ensemble (une orientation) qu'on peut comprendre en termes de relations plus riches, et discutent le cas d'un univers qui ne contiendrait qu'une main. On en a parfois conclu que l'espace est en partie « intérieur au sujet » ; Kant dit à peu près cela, en un sens précis : l'espace est la forme de notre sensibilité, non une propriété des choses en soi.",
        },
        {
          b: "p",
          t: "Pour la première antinomie de Kant, qui oppose la thèse et l'antithèse sur les limites du monde dans l'espace et dans le temps, voir le chapitre « Création du monde : ḥudūth et qidam » (section « Kant : la première antinomie »). Pour l'évolution de l'espace après Kant (Hegel, Schelling, Bergson, relativité), le chapitre suivant est « Espace et temps de Hegel à Deleuze ».",
        },
        {
          b: "retenir",
          t: [
            "Hume : l'idée d'espace vient de la vue et du toucher ; il n'y a pas d'idée d'un espace entièrement vide ; l'espace est fait de points indivisibles, parce que l'esprit est fini.",
            "Kant : l'espace est une intuition pure, forme a priori du sens externe ; l'argument part de la géométrie.",
            "Prémisse cachée de Kant : la géométrie euclidienne est nécessaire ; les géométries non euclidiennes et la relativité générale la mettent en cause.",
            "Objets incongruents : deux mains ont les mêmes relations internes sans être superposables ; la différence n'est pas relationnelle.",
            "« Transcendantal » désigne ce qui concerne les conditions a priori de la connaissance.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["cosmos"],
      type: "qcm",
      question: "Dans la cosmologie d'Aristote, de quoi sont faites les sphères célestes ?",
      options: [
        o("De l'éther, un cinquième élément parfait, incorruptible et de mouvement circulaire", "C'est la matière du monde supralunaire : ni lourde ni légère, elle n'est pas soumise à la naissance et à la corruption.", true),
        o("Des quatre éléments mêlés, comme les corps sublunaires", "Les quatre éléments (terre, eau, air, feu) forment le monde sublunaire, soumis au changement."),
        o("De feu pur", "Le feu est un des quatre éléments et son lieu naturel est sous la sphère de la Lune."),
        o("D'atomes en mouvement dans le vide", "C'est l'atomisme d'Épicure et de Lucrèce, qu'Aristote rejette."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["geographie"],
      type: "vraifaux",
      affirmation: "Les lettrés du Moyen Âge occidental croyaient que la Terre était plate.",
      juste: false,
      pourquoi: "La rotondité était connue depuis Aristote et Ératosthène, et admise au Moyen Âge par Bède, Sacrobosco ou Thomas d'Aquin. Les cartes en T ordonnent des lieux sacrés ; elles ne disent pas que la Terre est un disque.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["astronomie"],
      type: "qcm",
      question: "Quel ouvrage, publié en 1543, place le Soleil près du centre du monde et fait de la Terre une planète ?",
      options: [
        o("Le *De revolutionibus orbium coelestium* de Copernic", "Copernic y propose un système où les planètes, Terre comprise, tournent autour du Soleil.", true),
        o("L'*Almageste* de Ptolémée", "Il date d'environ 150 et défend un système où la Terre est immobile au centre."),
        o("Le *Sidereus nuncius* de Galilée", "Il date de 1610 et rapporte les premières observations à la lunette."),
        o("Les *Principia* de Newton", "Ils paraissent en 1687 et traitent de la gravitation."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["etendue"],
      type: "vraifaux",
      affirmation: "Pour Descartes, un espace entièrement vide de corps est possible.",
      juste: false,
      pourquoi: "Descartes identifie l'étendue à la matière : une étendue sans corps serait une étendue sans sujet, donc impossible. Le monde est un plein.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["infini"],
      type: "qcm",
      question: "Pourquoi Nicolas de Cues ne peut-il concevoir le monde comme fini ?",
      options: [
        o("Un monde fini aurait une limite, donc un extérieur, et il y aurait de l'espace en dehors du monde, ce qui est absurde", "C'est son argument, de nature logique : centre et circonférence vont de pair et une limite suppose quelque chose au-delà.", true),
        o("Parce qu'il a mesuré la distance des étoiles", "Son raisonnement n'est pas astronomique : il est fondé sur la logique de la limite."),
        o("Parce que l'Église l'exigeait", "Au contraire, ces idées étaient aventureuses dans une société dominée par l'Église."),
        o("Parce qu'il admet l'existence du vide à l'intérieur du monde", "Le vide n'est pas son argument."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["condamnation"],
      type: "nombre",
      question: "En quelle année Étienne Tempier, évêque de Paris, a-t-il condamné 219 propositions enseignées à l'université ?",
      reponse: 1277,
      pourquoi: "C'est le 7 mars 1277. Les propositions visaient surtout l'averroïsme latin de la faculté des arts.",
    },
    // ───────────── niveau 2
    {
      id: "e07",
      niveau: 2,
      notions: ["cosmos"],
      type: "qcm",
      question: "Quelles qualités Aristote attribue-t-il au feu ?",
      options: [
        o("Chaud et sec", "Le feu est chaud et sec ; il partage le sec avec la terre et le chaud avec l'air.", true),
        o("Froid et sec", "C'est la terre."),
        o("Froid et humide", "C'est l'eau."),
        o("Chaud et humide", "C'est l'air."),
      ],
    },
    {
      id: "e08",
      niveau: 2,
      notions: ["geographie"],
      type: "qcm",
      question: "Sur une carte médiévale en T (mappa mundi chrétienne), quel lieu occupe le centre de la Terre habitée ?",
      options: [
        o("Jérusalem", "Elle est placée au centre ; l'Orient est en haut, avec le Paradis terrestre.", true),
        o("Rome", "Rome est un centre de pouvoir, non le centre de ces cartes."),
        o("La Mecque", "Dans le monde de l'islam, la Kaʿba est le point vers lequel on prie, non le centre des cartes chrétiennes."),
        o("Alexandrie", "Elle n'est pas le centre des cartes médiévales, bien que ce soit le lieu d'Ératosthène."),
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["impetus"],
      type: "qcm",
      question: "Un morceau de bois et un morceau de fer de même volume et de même forme sont lancés à la même vitesse. Pourquoi, selon Buridan, le fer va-t-il plus loin ?",
      options: [
        o("Il a plus de matière, donc il reçoit plus d'impetus", "L'impetus croît avec la vitesse donnée et avec la quantité de matière ; à vitesse égale, le fer en reçoit davantage.", true),
        o("Parce que le fer est plus proche de son lieu naturel", "Le lieu naturel explique la chute, non la portée d'un projectile."),
        o("Parce que l'air le pousse par-derrière", "Cette explication est celle d'Aristote, que Buridan rejette."),
        o("Parce que le moteur immobile le meut", "Le moteur immobile concerne les sphères célestes."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["moteur"],
      type: "qcm",
      question: "Comment le moteur immobile d'Aristote meut-il les sphères célestes ?",
      options: [
        o("Comme objet de désir, c'est-à-dire comme cause finale", "Les sphères tendent vers sa perfection et l'imitent en tournant.", true),
        o("En les poussant par contact", "Un moteur immobile ne touche rien : il n'est pas lui-même mû."),
        o("En les créant à partir de rien", "Chez Aristote, le monde est éternel ; le moteur immobile ne crée pas."),
        o("En leur imprimant un impetus", "L'impetus est une notion de Buridan, bien postérieure."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["astronomie"],
      type: "qcm",
      question: "Quel artifice géométrique du système de Ptolémée rend compte du mouvement rétrograde de Mars ?",
      options: [
        o("L'épicycle : un petit cercle dont le centre parcourt le déférent", "Mars tourne sur l'épicycle : vue de la Terre, elle avance, s'arrête, recule, repart.", true),
        o("L'écliptique", "C'est le cercle apparent du Soleil sur la sphère des étoiles."),
        o("La parallaxe", "C'est le déplacement apparent des étoiles dû au mouvement de la Terre."),
        o("L'impetus", "C'est une théorie du mouvement des projectiles."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["revolution"],
      type: "vraifaux",
      affirmation: "La nova de 1572 étudiée par Tycho Brahé a montré que le ciel au-delà de la Lune est immuable.",
      juste: false,
      pourquoi: "C'est l'inverse : cette étoile nouvelle, située au-delà de la Lune, montre que le ciel change, contre la doctrine de l'éther incorruptible. Les comètes montrent aussi que les sphères ne sont pas solides.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["lois"],
      type: "qcm",
      question: "Quel mot les ashʿarites emploient-ils pour l'enchaînement habituel des causes et des effets, que Dieu peut suspendre ?",
      options: [
        o("ʿāda (accoutumance)", "L'ordre du monde est une habitude que Dieu fait régner, sans nécessité naturelle.", true),
        o("kasb (acquisition)", "C'est la thèse sur l'acte humain, qui est acquis par l'homme et créé par Dieu."),
        o("ḥudūth (nouveauté)", "C'est le commencement du monde dans le temps."),
        o("tanzīh (transcendance)", "C'est la thèse selon laquelle Dieu est exempt de toute ressemblance et de tout lieu."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["leibniz"],
      type: "qcm",
      question: "Que soutient une conception relationnelle de l'espace, comme celle de Leibniz ?",
      options: [
        o("Que l'espace est l'ordre des relations entre les choses : sans choses, pas d'espace", "C'est la thèse de Leibniz : ordre des coexistences possibles.", true),
        o("Que l'espace est un contenant vide existant sans les choses", "C'est la thèse de Newton (substantivalisme)."),
        o("Que l'espace est une forme a priori de la sensibilité", "C'est la thèse de Kant."),
        o("Que l'espace est un attribut de la substance unique", "C'est la thèse de Spinoza."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["hume-kant"],
      type: "qcm",
      question: "Chez Kant, que signifie « transcendantal » ?",
      options: [
        o("Qui concerne les conditions a priori de possibilité de la connaissance", "L'espace est dit transcendantal comme condition a priori de l'expérience.", true),
        o("Qui dépasse toute expérience possible", "C'est le sens de « transcendant »."),
        o("Qui est partagé par tous les sujets", "L'universalité vient de la nécessité, non d'un accord de fait."),
        o("Qui vient de l'expérience", "C'est le sens d'« empirique »."),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["newton"],
      type: "vraifaux",
      affirmation: "Newton soutient que l'espace n'est que l'ordre des relations entre les corps.",
      juste: false,
      pourquoi: "C'est la thèse de Leibniz. Newton défend un espace absolu, indépendant des corps.",
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["revolution"],
      type: "nombre",
      question: "En quelle année Newton publie-t-il les *Principia*, qui justifient les lois de Kepler par la gravitation ?",
      reponse: 1687,
      pourquoi: "Les *Principia* paraissent en 1687 ; la date « vers 1700 » n'est qu'approximative.",
    },
    // ───────────── niveau 3
    {
      id: "e18",
      niveau: 3,
      notions: ["moteur"],
      type: "validite",
      consigne: "L'argument du moteur immobile. p : « il y a du mouvement » ; q : « la série des moteurs mus remonte sans fin » ; r : « il existe un premier moteur non mû ».",
      premisses: ["p", "p → (q ∨ r)", "¬q"],
      conclusion: "r",
      explication: "Valide : p donne q ∨ r, puis ¬q élimine q (syllogisme disjonctif). Le point discuté est la prémisse ¬q, qu'Aristote justifie par la nature d'une série de moteurs essentiellement ordonnés.",
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["moteur"],
      type: "validite",
      consigne: "Avec les mêmes lettres (p : il y a du mouvement ; q : la série remonte sans fin ; r : il existe un premier moteur non mû), un lecteur raisonne : il y a du mouvement ; s'il y en a, la série remonte sans fin ou s'arrête à un premier moteur ; il existe un premier moteur ; donc la série ne remonte pas sans fin.",
      premisses: ["p", "p → (q ∨ r)", "r"],
      conclusion: "¬q",
      explication: "Non valide : le « ou » du langage est inclusif, et q et r peuvent être vraies ensemble. Le raisonnement affirme un des termes de la disjonction pour nier l'autre. Il faudrait ajouter que q et r s'excluent.",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["etendue"],
      type: "validite",
      consigne: "p : « il y a un vide (un espace sans corps) » ; q : « il y a une étendue qui n'est étendue d'aucun corps ». Un lecteur raisonne : si le vide existait, il y aurait de l'étendue sans corps ; or il n'y a pas de vide ; donc il n'y a pas d'étendue sans corps.",
      premisses: ["p → q", "¬p"],
      conclusion: "¬q",
      explication: "Non valide : c'est la négation de l'antécédent. Avec p fausse et q vraie, les prémisses sont vraies et la conclusion fausse. Descartes raisonne à l'inverse : il part de ¬q (toute étendue est étendue d'un corps) pour conclure ¬p.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["infini"],
      type: "validite",
      consigne: "L'argument de Nicolas de Cues. p : « le monde a une circonférence » ; q : « le monde a un centre » ; r : « le monde est limité par quelque chose d'autre ».",
      premisses: ["p → r", "¬r", "q ↔ p"],
      conclusion: "¬p ∧ ¬q",
      explication: "Valide : de p → r et ¬r on tire ¬p (modus tollens) ; de q ↔ p et ¬p on tire ¬q. La prémisse q ↔ p (centre et circonférence vont de pair) est celle que la géométrie moderne conteste.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["leibniz"],
      type: "formaliser",
      phrase: "Si l'espace est un être absolu, alors Dieu n'a aucune raison de placer le monde ici plutôt que là.",
      dictionnaire: { p: "l'espace est un être absolu", q: "Dieu a une raison de placer le monde ici plutôt que là" },
      attendue: "p → ¬q",
      explication: "« N'a aucune raison » se traduit par la négation de q ; le « si… alors » par l'implication.",
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["condamnation"],
      type: "vraifaux",
      affirmation: "En 1277, Thomas d'Aquin est formellement condamné par l'évêque de Paris.",
      juste: false,
      pourquoi: "La condamnation vise d'abord des maîtres de la faculté des arts (l'averroïsme latin). Certaines thèses thomistes sont atteintes, mais Thomas n'est pas nommé ; il est canonisé en 1323 et la condamnation est levée à son égard en 1325.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["newton"],
      type: "qcm",
      question: "Dans l'expérience du seau de Newton, l'eau tourne avec le seau et sa surface est creuse. Que conclut Newton ?",
      options: [
        o("La concavité est l'effet d'une rotation absolue, puisque l'eau et le seau sont alors au repos l'un par rapport à l'autre", "Si le mouvement relatif au seau expliquait la concavité, elle serait maximale au début et nulle à la fin : c'est l'inverse.", true),
        o("La concavité vient du mouvement relatif de l'eau par rapport au seau", "À la fin, il n'y a plus de mouvement relatif entre l'eau et le seau, et la concavité est maximale."),
        o("La rotation n'a aucun effet observable", "La concavité est justement l'effet observable de la rotation."),
        o("L'espace est un ordre de relations entre les corps", "C'est la thèse de Leibniz, que Newton combat."),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["lois"],
      type: "qcm",
      question: "Dans ses lettres à Mersenne de 1630, de quoi les vérités éternelles dépendent-elles, selon Descartes ?",
      options: [
        o("De la libre volonté de Dieu, qui les a créées", "C'est le volontarisme de Descartes : Dieu n'est lié par aucune vérité qui lui serait extérieure.", true),
        o("D'une nécessité qui s'impose à Dieu lui-même", "C'est plutôt la position de Spinoza, pour qui les lois découlent de la nature divine."),
        o("De la structure de l'esprit humain", "Ce serait une thèse de type kantien."),
        o("De l'habitude de l'esprit", "C'est la thèse de Hume sur la causalité."),
      ],
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["hume-kant"],
      type: "formaliser",
      phrase: "Si la géométrie est synthétique a priori, alors la représentation de l'espace est une intuition pure.",
      dictionnaire: { p: "la géométrie est synthétique a priori", q: "la représentation de l'espace est une intuition pure" },
      attendue: "p → q",
      explication: "C'est l'implication de l'exposition transcendantale : la prémisse est la nature de la géométrie, la conclusion la nature de la représentation de l'espace.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["infini"],
      type: "nombre",
      question: "En quelle année Giordano Bruno a-t-il été brûlé à Rome ?",
      reponse: 1600,
      pourquoi: "Le 17 février 1600, au Campo de' Fiori. La date de 1610 est erronée.",
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["astronomie"],
      type: "qcm",
      question: "Quelle observation faite à la lunette par Galilée en 1610 réfute le modèle de Ptolémée sans départager Copernic et Tycho Brahé ?",
      options: [
        o("Les phases de Vénus, qui montrent que Vénus tourne autour du Soleil", "Dans le modèle de Ptolémée, Vénus est toujours entre la Terre et le Soleil et ne montre que des croissants ; ses phases complètes sont compatibles avec Copernic et avec Tycho.", true),
        o("La parallaxe des étoiles fixes", "Elle n'a pas été observée avant 1838, et elle favoriserait Copernic."),
        o("Les montagnes de la Lune", "Elles contredisent la perfection du ciel, mais ne portent pas sur le centre des mouvements."),
        o("Les ellipses des planètes", "Elles viennent de Kepler (1609) et non de la lunette de Galilée."),
      ],
    },
    // ───────────── niveau 4
    {
      id: "e29",
      niveau: 4,
      notions: ["leibniz"],
      type: "validite",
      consigne: "L'argument de Leibniz contre l'espace absolu. p : « l'espace est un être absolu » ; q : « deux états du monde ne différant que par la position absolue de l'ensemble seraient deux possibilités distinctes » ; r : « Dieu n'aurait aucune raison de choisir l'une plutôt que l'autre ».",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      explication: "Valide : de p → q et q → r on tire p → r ; avec ¬r, on obtient ¬p (modus tollens). Clarke conteste la prémisse ¬r : une volonté libre peut choisir sans raison antécédente.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["etendue"],
      type: "qcm",
      question: "Pourquoi la physique de Descartes exclut-elle l'action à distance ?",
      options: [
        o("Dans un plein, un corps ne se meut qu'en chassant ceux qui le touchent : tout se transmet de proche en proche", "Le mouvement est un transport d'un voisinage à un autre, en boucle ; il n'y a pas de vide à franchir.", true),
        o("Parce que Descartes admet le vide mais refuse la gravité", "Descartes refuse le vide."),
        o("Parce que Dieu agit directement sur chaque corps", "Ce serait l'occasionnalisme, non la physique de contact de Descartes."),
        o("Parce que les atomes se heurtent dans le vide", "C'est l'atomisme antique, que Descartes rejette."),
      ],
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["infini"],
      type: "qcm",
      question: "Pourquoi l'argument de Kepler sur les diamètres des étoiles n'établit-il pas que l'univers est fini ?",
      options: [
        o("La forme est valide, mais une prémisse repose sur des diamètres apparents qui étaient des illusions d'optique", "Si l'univers était infini, les étoiles auraient des diamètres énormes ; or les diamètres mesurés étaient des artefacts de l'œil et de la lunette.", true),
        o("Parce que Kepler raisonne de façon invalide (affirmation du conséquent)", "La forme est celle du modus tollens, valide."),
        o("Parce que Kepler a établi l'infini de l'univers", "Il soutenait au contraire un monde fini."),
        o("Parce que l'argument ne parle pas des étoiles", "Il porte précisément sur la taille des étoiles."),
      ],
    },
    {
      id: "e32",
      niveau: 4,
      notions: ["impetus"],
      type: "vraifaux",
      affirmation: "L'impetus de Buridan est le principe d'inertie de Galilée et de Newton.",
      juste: false,
      pourquoi: "L'impetus est une cause, une qualité que le lanceur communique au projectile et qui s'épuise sous l'effet de la résistance et de la pesanteur. Le principe d'inertie dit qu'un mouvement uniforme n'a besoin d'aucune cause pour persister.",
    },
    {
      id: "e33",
      niveau: 4,
      notions: ["clarke"],
      type: "qcm",
      question: "Comment Clarke répond-il à l'argument de la raison suffisante contre l'espace absolu ?",
      options: [
        o("Une volonté libre peut choisir entre deux possibilités équivalentes sans raison antécédente : c'est un signe de la liberté divine", "Pour Clarke, exiger une raison pour chaque choix revient à nier la liberté de Dieu.", true),
        o("Il admet qu'il n'y a pas d'espace sans les choses", "C'est la thèse de Leibniz."),
        o("Il soutient que l'espace est une forme de la sensibilité humaine", "C'est la thèse de Kant, postérieure."),
        o("Il nie que Dieu soit présent dans l'espace", "Au contraire, il fait de l'espace une conséquence de l'immensité divine."),
      ],
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["hume-kant"],
      type: "qcm",
      question: "Quelle thèse Hume défend-il sur l'espace dans le *Traité de la nature humaine* ?",
      options: [
        o("Il est composé de parties indivisibles, parce que l'esprit fini ne peut contenir une infinité de parties", "C'est son argument des minima sensibles ; l'objection principale est qu'il confond l'idée de l'espace et l'espace.", true),
        o("Il est divisible à l'infini", "C'est la thèse que Hume refuse."),
        o("Il est la substance unique infinie", "C'est la thèse de Spinoza."),
        o("Il est une forme a priori de la sensibilité", "C'est la thèse de Kant ; Hume tient l'idée d'espace pour dérivée d'impressions de la vue et du toucher."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["newton"],
      type: "vraifaux",
      affirmation: "Choisir un référentiel pour mesurer des mouvements est une convention commode, mais pas arbitraire quant aux lois.",
      juste: true,
      pourquoi: "On peut convenir d'un étalon, mais les lois de Newton ne valent que dans les référentiels inertiels, qui sont en translation uniforme les uns par rapport aux autres : le choix n'est donc pas libre.",
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["infini"],
      type: "qcm",
      question: "Pourquoi l'argument de Bruno sur l'infinité de l'espace rappelle-t-il celui d'Anselme sur l'existence de Dieu ?",
      options: [
        o("Tous deux passent de ce que la pensée peut concevoir à ce qui existe réellement", "L'esprit peut toujours ajouter de l'espace à l'espace, donc l'espace est sans limites : la critique est la même, ce qui est vrai de la pensée n'est pas forcément vrai de la chose pensée.", true),
        o("Tous deux reposent sur l'observation à la lunette", "Ni l'un ni l'autre ne repose sur une observation."),
        o("Tous deux concluent à l'existence d'un vide", "Aucun des deux ne parle du vide."),
        o("Tous deux sont des preuves par l'absurde du mouvement", "Ce sont des arguments sur la puissance de l'esprit, non sur le mouvement."),
      ],
    },
    // ───────────── niveau 5
    {
      id: "e37",
      niveau: 5,
      notions: ["clarke"],
      type: "qcm",
      question: "Pourquoi l'expérience du seau n'établit-elle pas, à elle seule, l'existence d'un espace absolu au sens de Newton ?",
      options: [
        o("Elle montre des effets dynamiques de la rotation, mais ils pourraient venir d'un mouvement par rapport aux étoiles lointaines ou d'une structure d'espace-temps, sans espace absolu", "Mach propose la première explication, la relativité générale une structure dynamique : la thèse substantiviste n'est pas la seule explication des effets.", true),
        o("Parce que la concavité n'existe pas", "Elle est observée."),
        o("Parce que Leibniz l'a réfutée expérimentalement", "Leibniz ne l'a pas réfutée expérimentalement ; il l'a discutée."),
        o("Parce que l'eau tourne plus vite que le seau", "À la fin, l'eau et le seau tournent ensemble."),
      ],
    },
    {
      id: "e38",
      niveau: 5,
      notions: ["hume-kant"],
      type: "qcm",
      question: "Quelle propriété des mains droite et gauche Kant utilise-t-il contre le relationnisme de Leibniz ?",
      options: [
        o("Elles ont les mêmes propriétés internes mais ne sont pas superposables : l'incongruence", "La différence ne tient pas aux relations entre leurs parties, mais à leur rapport à l'espace dans son ensemble.", true),
        o("Elles sont symétriques, donc toujours identiques", "Elles sont symétriques, mais non superposables : elles diffèrent."),
        o("Elles n'ont aucune propriété commune", "Elles ont les mêmes grandeurs, proportions et angles."),
        o("Elles occupent le même lieu", "Elles ne peuvent pas occuper le même lieu, et ne sont pas superposables."),
      ],
    },
    {
      id: "e39",
      niveau: 5,
      notions: ["hume-kant"],
      type: "qcm",
      question: "Quelle prémisse cachée de l'exposition transcendantale de l'espace les géométries non euclidiennes mettent-elles en cause ?",
      options: [
        o("La géométrie, supposée euclidienne, est nécessaire et décrit l'espace", "Si d'autres géométries sont cohérentes, la nécessité de la géométrie d'Euclide ne va plus de soi, et la relativité générale décrit un espace courbe.", true),
        o("La sensibilité reçoit des impressions", "Les géométries non euclidiennes ne mettent pas cela en cause."),
        o("L'espace est infini", "L'infinité est un autre argument, non la prémisse visée."),
        o("L'espace est unique", "Les géométries non euclidiennes ne disent rien là-dessus."),
      ],
    },
  ],
};
