import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const kalamCadre: Chapitre = {
  id: "kalam-cadre",
  titre: "L'éthique du kalām : cadre, sources et auteurs",
  resume:
    "La porte d'entrée de la série sur ḥusn et qubḥ : la thèse et le plan de la recherche, les trois écoles du kalām, al-Ījī et ses commentateurs, la lecture des historiens modernes (Fakhry, Hourani, Shihadeh, Hare), la typologie des théories éthiques, les trois domaines de la controverse, et les sources à lire.",
  notions: [
    { id: "ecoles", nom: "Les trois écoles du kalām : muʿtazilites, ashʿarites, māturīdites" },
    { id: "these", nom: "La thèse : le kalām contient une éthique théorique" },
    { id: "plan", nom: "Le plan en trois blocs : la valeur, Dieu, l'homme" },
    { id: "methode", nom: "Méthode : équité dialectique, argument et objection, du shāhid au ghāʾib" },
    { id: "iji", nom: "Al-Ījī : vie, œuvres, deux éthiques" },
    { id: "mawaqif", nom: "Les Mawāqif et leurs commentateurs" },
    { id: "fakhry-hourani", nom: "Fakhry et Hourani : la lecture classique" },
    { id: "revisions", nom: "Shihadeh, Bulut, Hare, Makdod : les révisions" },
    { id: "typologie", nom: "Typologie : théories téléologiques et déontologiques" },
    { id: "etiquettes", nom: "Les étiquettes : ʿaqlī et sharʿī, réalisme, volontarisme théiste" },
    { id: "trois-domaines", nom: "Ontologie, épistémologie et langage moral" },
    { id: "action", nom: "Éthique de l'action et théologie morale (ʿadl, ḥikma, mulk)" },
    { id: "usul", nom: "Kalām et uṣūl al-fiqh" },
    { id: "sources", nom: "Sources primaires et études modernes" },
  ],
  sections: [
    {
      id: "these-plan-methode",
      titre: "Thèse, plan et méthode",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre ouvre la série que le site consacre à l'éthique des théologiens musulmans. Il ne tranche aucune question : il dit **de quoi l'on parle, qui en parle, à partir de quels textes, et comment les chapitres suivants s'enchaînent**. Le point de départ est une thèse de doctorat récente, celle de Mohammad Makdod sur les fondations théologiques de l'éthique chez ʿAḍud al-Dīn al-Ījī (Université Ibn Haldun, Istanbul, 2022, sous la direction d'Ahmet Süruri), qui confronte les arguments d'al-Ījī à ceux des muʿtazilites.",
        },
        {
          b: "def",
          titre: "kalām, mutakallim, éthique théologique",
          t: [
            "Le **kalām** est la théologie dialectique de l'islam : une discipline qui établit et défend par l'argument rationnel les doctrines de la foi (Dieu, ses attributs, ses actes, la prophétie, la fin dernière). Celui qui la pratique est un **mutakallim** (pluriel *mutakallimūn*). Son objet propre et sa définition savante sont étudiés dans « Dieu, pouvoir et volonté chez al-Ījī » (domaine « Philosophie de la nature »).",
            "On appelle **éthique théologique** l'étude des valeurs à partir de la doctrine de Dieu et de l'action : qu'est-ce qui rend un acte bon ou mauvais, comment le sait-on, et que doit-on penser des actes de Dieu lui-même. Les mots *ḥusn* et *qubḥ* (le bien et le mal, au sens technique) sont définis dans « Ḥusn et qubḥ : définitions et trois sens » ; on ne les redéfinit pas ici.",
          ],
        },
        { b: "h", t: "La thèse défendue" },
        {
          b: "p",
          t: "Les enquêtes sur l'éthique islamique ont longtemps délaissé la théologie, qu'elles jugeaient trop dogmatique pour contenir une réflexion morale. La thèse de Makdod soutient le contraire. Son raisonnement se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La controverse sur ḥusn et qubḥ a structuré l'opposition entre ashʿarites et muʿtazilites.",
            "Elle porte sur la nature de la valeur morale, sur sa source et sur la manière de la connaître.",
            "Elle entraîne avec elle toute une série de débats sur l'action de Dieu et sur celle de l'homme : pouvoir, volonté, obligation, récompense, châtiment.",
            "Donc étudier ces arguments est indispensable à toute éthique islamique qui se fonde sur la théologie.",
          ],
        },
        {
          b: "p",
          t: "L'enjeu n'est pas seulement historique. L'auteur veut montrer que la position ashʿarite, souvent réduite à une obéissance sans raison, est un **système d'arguments cohérent** (sur la contingence, la causalité, la volonté), et que ses idées reçues méritent d'être corrigées. Le texte compte plus de treize arguments théologiques sur l'action humaine et divine, que la controverse sur le bien et le mal « contient » ou commande : c'est la raison pour laquelle la métaéthique et la théologie de l'action sont traitées ici dans un même parcours.",
        },
        {
          b: "histoire",
          titre: "Une controverse qui a donné leur visage aux deux écoles",
          t: "De tous les débats du kalām, c'est celui sur le bien et le mal qui a le plus marqué la physionomie propre des muʿtazilites et des ashʿarites. Les muʿtazilites ont lancé le débat éthique en théologie ; les ashʿarites ont été conduits à répondre par une série d'arguments qui ont fini par façonner leur propre position. Rāzī lui-même, dans une œuvre de jeunesse (*Uṣūl al-dīn*), fait de la question du jugement de bonté et de malveillance (*al-taḥsīn wa-l-taqbīḥ*) la source de la plupart des doctrines hérétiques (*bidaʿ*) : on mesure le poids qu'on lui prêtait.",
        },
        { b: "h", t: "Le plan : trois blocs" },
        {
          b: "p",
          t: "La recherche se déploie en trois grands blocs, qui sont aussi ceux de ce site. (Le résumé de la thèse annonce « trois sections » ; le corps du texte compte en réalité cinq chapitres : une introduction, trois chapitres de fond et une conclusion.)",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Bloc 1 — Le statut de la valeur",
              t: "Essence de la valeur, source, accès épistémique : la valeur est-elle dans l'acte, d'où vient-elle, la raison la connaît-elle ? On y rencontre la définition légale et les trois sens (« Ḥusn et qubḥ : définitions et trois sens »), l'argument principal d'al-Ījī (« Al-Ījī : la raison ne fonde pas la valeur ») et la théorie muʿtazilite des aspects (« Les muʿtazilites : aspects et valeur objective »).",
            },
            {
              titre: "Bloc 2 — Dieu et le bien",
              t: "Pouvoir et volonté de Dieu sur le mal, obligations de Dieu envers les hommes, grâce, mensonge divin, miracle, finalité de la création et de l'obligation (« Dieu, obligation et mensonge divin » ; « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »).",
            },
            {
              titre: "Bloc 3 — L'homme et le bien",
              t: "Volonté et pouvoir humains, acquisition (*kasb*) sous ses trois variantes, défense contre la contrainte (*jabr*), obligation de l'impossible (*taklīf mā lā yuṭāq*) à trois degrés, nécessité de la prophétie, récompense et châtiment, repentir, intercession (« Obligation et pouvoir ; rétribution » ; « Al-Ījī : kasb, motif et responsabilité »).",
            },
          ],
        },
        {
          b: "rem",
          t: "Un quatrième ensemble de chapitres suit la voie d'un autre théologien, Fakhr al-Dīn al-Rāzī, dont l'éthique a été lue comme une éthique de la fin et des conséquences : « Fakhr al-Dīn al-Rāzī : l'homme, l'œuvre, la théorie de l'action », « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa », « Rāzī contre le réalisme muʿtazilite et éthique divine », « Rāzī conventionnaliste : convention, ordre et pouvoir », « Rāzī perfectionniste : vertu, perfection et prophétie » et « Rāzī : plaisir, douleur et pessimisme ». Rāzī est l'un des maîtres dont al-Ījī hérite.",
        },
        { b: "h", t: "La méthode" },
        {
          b: "p",
          t: "Le principe de lecture est celui de l'**équité dialectique** : chaque position est exposée avec ses propres sources, non à travers la seule caricature de ses adversaires. Les muʿtazilites sont donc lus à travers les arguments d'al-Ījī contre eux, puis vérifiés dans leurs propres livres, en privilégiant l'école de Bassora, plus répandue et plus directement visée par al-Ījī ; les ashʿarites sont confrontés les uns aux autres (al-Ashʿarī, al-Bāqillānī, al-Juwaynī, al-Ghazālī, al-Rāzī) pour établir si les arguments d'al-Ījī reflètent bien l'école.",
        },
        {
          b: "p",
          t: "La méthode est qualitative et dialectique : on lit des textes de kalām imprimés et manuscrits, et l'on traite chaque thèse comme un **argument**, avec ses prémisses et sa conclusion, que l'on confronte à l'objection adverse pour en mesurer les points forts et les points faibles. C'est la manière dont ce site présente ses chapitres : les raisonnements des écoles se reconstruisent en listes de prémisses suivies d'une conclusion, et la controverse prend la forme d'un échange d'objections et de réponses (voir la logique « Argumentation formelle », chapitre « Débattre : l'art de la controverse »).",
        },
        {
          b: "def",
          titre: "shāhid et ghāʾib : du visible à l'invisible",
          t: "Les mutakallimūn étudient d'abord les actes des agents humains, qui relèvent du niveau **observable** (*al-shāhid*), plus accessible et plus facile à comprendre ; ils passent ensuite au niveau **inobservable** (*al-ghāʾib*), celui de Dieu. Le raisonnement qui transporte une conclusion de l'un à l'autre est une analogie : ce qui vaut pour l'agent observé vaudrait pour l'agent invisible.",
        },
        {
          b: "piege",
          titre: "Une analogie n'est pas une preuve",
          t: "Dire « le mensonge est mauvais chez l'homme, donc il le serait chez Dieu » suppose que ce qui rend le mensonge mauvais chez l'homme se retrouve en Dieu. Ashʿarites et muʿtazilites ne contestent pas l'analogie de la même façon, et les conséquences en sont considérables : si la valeur est un statut décrété, rien n'oblige à la transporter de l'homme à Dieu ; si elle est une propriété de l'acte, c'est presque inévitable. Elle est examinée en détail dans « Dieu, obligation et mensonge divin ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique, et ce qu'on lui objecte",
          t: "Pour la théologie ashʿarite, la controverse est le lieu où se vérifie la cohérence d'ensemble : si Dieu seul est nécessaire, si sa volonté est libre et son pouvoir universel, quel est le statut des valeurs, et que devient la responsabilité de l'homme ? Les muʿtazilites répondent par la justice et la sagesse de Dieu comme garanties du sens des commandements. Chaque camp doit répondre à des objections sérieuses : l'arbitraire apparent d'une valeur qui ne dépend que du décret, la souffrance des innocents, la justice d'un Dieu qui pourrait punir l'obéissant, d'un côté ; de l'autre, l'existence d'obligations qui limiteraient la souveraineté divine, et la difficulté de les connaître avec certitude. Les chapitres suivants les examinent l'une après l'autre.",
        },
        {
          b: "retenir",
          t: [
            "La thèse : le kalām contient une éthique théorique, dont la controverse sur ḥusn et qubḥ est le centre.",
            "Le plan : le statut de la valeur, Dieu et le bien, l'homme et le bien.",
            "La méthode : exposer chaque position avec ses propres sources, reconstruire chaque thèse en argument, confronter l'objection.",
            "Du shāhid au ghāʾib : l'étude du visible humain sert de point de départ pour parler de Dieu, avec le risque propre à toute analogie.",
          ],
        },
      ],
    },
    {
      id: "ecoles",
      titre: "Le kalām et ses trois écoles",
      blocs: [
        {
          b: "p",
          t: "Les trois écoles dont il sera question ne sont pas des sectes closes mais des **traditions de maîtres et de manuels**, qui se répondent. Il faut en connaître les grands noms avant de lire leurs arguments.",
        },
        {
          b: "histoire",
          titre: "Les débuts",
          t: "Les premiers débats du kalām portent sur le sort du grand pécheur, le décret de Dieu (*qadar*) et le pouvoir de l'homme, les attributs divins. Jahm b. Ṣafwān (m. 128/745) défend un déterminisme (*jabr*) strict ; Wāṣil b. ʿAṭāʾ (m. 131/748) et ʿAmr b. ʿUbayd (m. 144/761), à Bassora, sont tenus pour les fondateurs du mouvement muʿtazilite. C'est de ces premières querelles, auxquelles s'ajoute l'influence des juristes sur les théologiens, que naît une éthique centrée sur les actes (voir « Ontologie, épistémologie et normativité »).",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Les muʿtazilites",
              t: "École rationaliste, qui défend l'unicité et la justice de Dieu. Elle retient cinq principes : l'unicité (*tawḥīd*), la justice (*ʿadl*), la promesse et la menace (*al-waʿd wa-l-waʿīd*), la position intermédiaire du grand pécheur (*al-manzila bayna l-manzilatayn*), l'ordre du convenable et l'interdiction du blâmable. Deux branches : **Bassora** (Abū ʿAlī al-Jubbāʾī, m. 303/915 ; son fils Abū Hāshim, m. 321/933 ; ʿAbd al-Jabbār, m. 415/1025), la plus répandue et la plus visée par al-Ījī ; **Bagdad** (Abū l-Qāsim al-Kaʿbī, m. 319/931).",
            },
            {
              titre: "Les ashʿarites",
              t: "École fondée par Abū l-Ḥasan al-Ashʿarī (m. vers 324/935), qui quitte le muʿtazilisme pour défendre la doctrine des gens de la sunna avec les armes mêmes du kalām. Ses grands noms : al-Bāqillānī (m. 403/1013), al-Juwaynī (m. 478/1085), al-Ghazālī (m. 505/1111), al-Shahrastānī (m. 548/1153), al-Rāzī (m. 606/1210), puis al-Ījī, qui représente l'état final et mûr de l'école selon la thèse. Les derniers ashʿarites (*mutaʾakhkhirūn*) intègrent des thèmes de la philosophie ; al-Ījī, lui, garde ses arguments concis et peu enchevêtrés de philosophie.",
            },
            {
              titre: "Les māturīdites",
              t: "École issue d'Abū Manṣūr al-Māturīdī (m. 333/944), de Samarcande, auteur du *Kitāb al-tawḥīd*, et suivie ensuite par des maîtres comme al-Bazdawī (m. 493/1100) et Najm al-Dīn al-Nasafī (m. 537/1142), dont le credo a été commenté par al-Taftāzānī. Elle est souvent présentée comme une voie moyenne sur le sujet qui nous occupe, mais les lectures divergent (voir « Historiographie »).",
            },
          ],
        },
        {
          b: "p",
          t: "Sur le terrain qui nous occupe, la ligne de partage est tracée par le sens de la controverse : les **muʿtazilites** sont devenus, dans l'histoire intellectuelle de l'islam, les **éthiciens rationalistes**, les partisans d'un ḥusn et d'un qubḥ *rationnels* ; les **ashʿarites** ont répondu en défendant un ḥusn et un qubḥ *légaux*. Les māturīdites ne sont pas absents de la querelle, mais on les connaît moins : la thèse de référence ne leur donne qu'une place restreinte, et Rāzī lui-même, qui connaissait leur théologie, n'y prête presque aucune attention dans sa théorie éthique. Ce site le signale comme un manque de la recherche, non comme une absence de la chose.",
        },
        {
          b: "piege",
          titre: "« Muʿtazilite » n'est pas « libre penseur », « ashʿarite » n'est pas « anti-raison »",
          t: "Les muʿtazilites sont des croyants qui défendent leurs positions par la raison et le Coran ; les ashʿarites argumentent eux aussi rationnellement, et c'est précisément par un argument sur la nécessité de Dieu et la contingence du monde qu'ils concluent que la valeur dépend de la volonté divine. Ce qui sépare les écoles, c'est la réponse à deux questions précises, posées dans la section « Ontologie, épistémologie et normativité », non l'usage de l'intelligence.",
        },
        {
          b: "p",
          t: "Il existe enfin un troisième pôle, hors du kalām : les falāsifa (philosophes) et les théories de la vertu, dont l'éthique est celle du caractère plus que celle de l'acte (voir « Bonheur, sagesse et vertus » pour la tradition antique dont ils héritent). Rāzī, théologien nourri de philosophie, les rencontre sans cesse ; ils ne sont pas l'objet principal de cette série.",
        },
      ],
    },
    {
      id: "iji",
      titre: "Al-Ījī : vie, œuvres, commentateurs",
      blocs: [
        {
          b: "p",
          t: "Al-Ījī est à la fois **le fil conducteur** de la recherche et **un témoin** : la thèse le lit comme l'expression finale et mature de la doctrine ashʿarite, qu'il expose avec ses adversaires. Pour sa place de logicien et de maître du *jadal* (l'art de la discussion), voir le chapitre « Le manṭiq : histoire et place » de la logique arabe classique : on n'en reprend pas ici la notice.",
        },
        { b: "h", t: "La vie" },
        {
          b: "cartes",
          items: [
            { titre: "Nom", t: "ʿAbd al-Raḥmān b. Aḥmad, dit ʿAḍud al-Dīn (« bras de la religion »), al-Ījī, du nom d'Īj, localité du Fārs, dans la région de Shīrāz." },
            { titre: "Naissance", t: "Après 680/1281." },
            { titre: "Mort", t: "En 756/1355, dans une prison, selon les notices que cite la thèse." },
            { titre: "Profil", t: "Savant polymathe, auteur d'œuvres importantes dans plusieurs disciplines islamiques ; maître de théologiens notables." },
          ],
        },
        {
          b: "p",
          t: "Les notices biographiques anciennes sur lesquelles on s'appuie sont celles d'al-Subkī (*Ṭabaqāt al-Shāfiʿiyya al-kubrā*, qui range al-Ījī parmi les shāfiʿites), d'Ibn Qāḍī Shuhba, d'Ibn Ḥajar al-ʿAsqalānī (*al-Durar al-kāmina*), d'al-Shawkānī (*al-Badr al-ṭāliʿ*) et la notice moderne d'al-Ziriklī (*al-Aʿlām*).",
        },
        { b: "h", t: "Les élèves et continuateurs" },
        {
          b: "p",
          t: "La thèse cite quatre noms comme élèves d'al-Ījī : al-Sharīf al-Jurjānī (m. 816/1413), al-Taftāzānī (m. vers 792/1390), Shams al-Dīn al-Kirmānī (m. 786/1384) et Sayf al-Dīn al-Abharī (fin du XIVᵉ siècle).",
        },
        {
          b: "piege",
          titre: "Élèves directs, élèves indirects, contemporains",
          t: "Le lien de maître à élève n'est pas le même pour tous. Al-Kirmānī est un élève direct d'al-Ījī. Al-Jurjānī est surtout l'élève d'al-Kirmānī : il se rattache à al-Ījī par lui, et c'est son commentaire que l'on a retenu. Al-Taftāzānī est plutôt un contemporain, en relation savante avec lui, dont l'œuvre a ensuite fait concurrence à celle d'al-Jurjānī dans les madrasas. On dit donc « élèves directs ou indirects et continuateurs », avec cette réserve, plutôt que de répéter la liste sans nuance.",
        },
        { b: "h", t: "Les œuvres" },
        {
          b: "cartes",
          items: [
            { titre: "Kalām : al-Mawāqif fī ʿilm al-kalām", t: "« Les Stations dans la science du kalām » : l'ouvrage central (voir plus bas). Son abrégé de credo, *Jawāhir al-kalām*, sert de source complémentaire." },
            { titre: "Uṣūl al-fiqh : Sharḥ Mukhtaṣar al-Muntahā", t: "Un commentaire du résumé que le juriste Ibn al-Ḥājib (m. 646/1249) avait tiré de son *Muntahā*. La controverse sur ḥusn et qubḥ se discute aussi en théorie du droit : c'est la seconde source d'al-Ījī sur le sujet (voir « Ontologie, épistémologie et normativité »)." },
            { titre: "Éthique philosophique : al-Akhlāq al-ʿAḍudiyya", t: "Un traité de morale de la tradition philosophique, centré sur la vertu comme disposition, étudié par Mustakim Arıcı (articles de 2016 et 2017) et par Feryal Salem (2021)." },
            { titre: "Rhétorique, science du waḍʿ, art de la discussion, exégèse", t: "Le *waḍʿ* est l'imposition conventionnelle d'un mot à un sens ; son traité relève de la philosophie du langage. L'*ādāb al-baḥth wa-l-munāẓara*, l'art de la discussion, a été étudié par Mehmet Özturan (2017), qui en tire une analyse de la contradiction. Son exégèse coranique (*tafsīr*) a fait l'objet d'une étude de Hasan Haliloğlu (2018)." },
          ],
        },
        {
          b: "piege",
          titre: "« La science de la monnaie » : une erreur de traduction",
          t: "Le français de la thèse (traduit de l'anglais) parle d'une « science de la monnaie ». C'est une confusion due à la polysémie d'un mot : *ʿilm al-waḍʿ* est la science de l'**imposition** (*waḍʿ*) des termes à leurs sens, c'est-à-dire de l'origine conventionnelle du sens des mots, et non une science de la monnaie.",
        },
        {
          b: "rem",
          titre: "Deux éthiques d'un même auteur",
          t: "Il y a chez al-Ījī deux éthiques qu'il ne faut pas confondre : une éthique **théologique** (ḥusn et qubḥ dans les *Mawāqif*) et une éthique **philosophique, vertuiste** (les *Akhlāq*). La thèse précise que la seconde n'a pas de véritable relation avec les arguments de la première. On ne lit donc pas les *Mawāqif* à la lumière des *Akhlāq*, ni l'inverse, sans le dire.",
        },
        { b: "h", t: "Les Mawāqif et leurs commentaires" },
        {
          b: "p",
          t: "Les *Mawāqif* rassemblent, en six « stations » (*mawāqif*), la préparation de la science, les généralités sur l'existant, les accidents, les substances, les questions de théologie proprement dite (*ilāhiyyāt*) et les enseignements fondés sur la transmission (*samʿiyyāt*). L'éthique de l'action est discutée dans la partie théologique, au chapitre des actes de Dieu. Le livre présente les versions authentiques des arguments ashʿarites ; il est devenu, avec ses commentaires, le manuel de base du kalām dans les madrasas pendant des siècles. La thèse utilise l'édition de Beyrouth de 1999.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Jurjānī (m. 816/1413)", t: "*Sharḥ al-Mawāqif* : le commentaire le plus sophistiqué, imprimé, celui qu'a cité la plupart de la littérature. C'est lui que les chapitres du site invoquent le plus souvent." },
            { titre: "Al-Kirmānī (m. 786/1384)", t: "Commentaire resté manuscrit au moment de la thèse. La thèse le juge particulièrement utile pour comprendre l'éthique théologique d'al-Ījī." },
            { titre: "Sayf al-Dīn al-Abharī", t: "Commentaire lui aussi manuscrit. La thèse revendique d'ajouter les deux manuscrits à la littérature, que l'on a trop souvent ignorés au profit du seul commentaire d'al-Jurjānī." },
          ],
        },
        { b: "h", t: "La manière d'al-Ījī" },
        {
          b: "p",
          t: "Al-Ījī suit la méthode de la **quaestio** : (1) il expose l'avis de l'adversaire, (2) il le réfute, (3) il conclut sur la position retenue. Il commence par rapporter toutes les opinions de l'école, puis choisit et soutient la plus forte ; contrairement à d'autres ashʿarites tardifs, il reste concis et évite l'enchevêtrement philosophique. Il donne aux muʿtazilites un exposé assez fidèle, et leur consacre de nombreux arguments pour les réfuter.",
        },
        {
          b: "piege",
          titre: "Réfuter n'est pas toujours démontrer",
          t: "Al-Ījī avance parfois des arguments polémiques, destinés à affaiblir la position de l'adversaire plutôt qu'à la réfuter en profondeur. Le lecteur doit donc distinguer, dans chaque réponse, ce qui établit la thèse et ce qui cherche seulement à mettre l'autre en difficulté.",
        },
        {
          b: "histoire",
          titre: "Quel est l'objet du kalām ?",
          t: "Ömer Türker (2017) étudie l'identité scientifique du kalām et la question de son objet : Dieu et ses attributs, l'existant (*al-mawjūd*), ou l'existant et le non-existant. Il soutient qu'al-Ījī a voulu faire du kalām une discipline purement métaphysique, en en éliminant la physique. Cette question est reprise dans « Dieu, pouvoir et volonté chez al-Ījī » ; pour la notion d'« objet » (*mawḍūʿ*) d'une science et les dix principes d'une science, voir « Le manṭiq : histoire et place » (logique arabe classique).",
        },
        {
          b: "retenir",
          t: [
            "Al-Ījī (né après 680/1281, m. en prison en 756/1355) : juge de l'état final de l'école ashʿarite, auteur des *Mawāqif*.",
            "Ses œuvres : kalām, uṣūl al-fiqh, éthique philosophique (*Akhlāq*), rhétorique, *waḍʿ* (et non « monnaie »), art de la discussion, exégèse.",
            "Commentateurs : al-Jurjānī (imprimé), al-Kirmānī et al-Abharī (manuscrits).",
            "Sa méthode : exposer l'adversaire, le réfuter, conclure ; sans oublier ses arguments polémiques.",
          ],
        },
      ],
    },
    {
      id: "historiographie",
      titre: "Historiographie : Fakhry, Hourani, Shihadeh, Hare",
      blocs: [
        {
          b: "p",
          t: "La recherche moderne sur l'éthique du kalām est peu abondante, et plus rare encore sur la théologie d'al-Ījī elle-même. Elle compte pourtant quelques lectures qui commandent encore la façon dont on présente le sujet. Les connaître permet de ne pas reprendre leurs partis pris sans le savoir.",
        },
        { b: "h", t: "La lecture classique : Fakhry et Hourani" },
        {
          b: "cartes",
          items: [
            {
              titre: "Majid Fakhry, Ethical Theories in Islam (1991)",
              t: "Dans le chapitre sur l'« éthique théologique », il distingue deux approches. La première, le **rationalisme éthique**, est celle des muʿtazilites : proche d'une éthique déontologique, elle soutient que l'esprit découvre bien et mal sans loi religieuse, et repose sur le libre arbitre, la justice et la sagesse de Dieu ; les muʿtazilites sont pour lui les premiers vrais moralistes de l'islam. Il s'appuie sur ʿAbd al-Jabbār (*al-Mughnī*) et sur al-Shahrastānī. La seconde, le **volontarisme éthique**, regroupe les déterministes (*jabriyya*) et les ashʿarites, fondé sur le commandement divin ; il cite al-Shahrastānī, al-Bāqillānī, al-Juwaynī et en juge la théorie sévèrement (« rigide », « dramatique »).",
            },
            {
              titre: "George Hourani, Islamic Rationalism (1971) et Reason and Tradition in Islamic Ethics (1985)",
              t: "Le premier livre est consacré à l'éthique de ʿAbd al-Jabbār ; le second, à la nature ontologique de la valeur, à son objectivité ou sa subjectivité, au rôle de l'intellect. Hourani ramène les théories à deux : le **rationalisme éthique** (les muʿtazilites) et le **subjectivisme théiste** (juristes et théologiens ashʿarites). Il nomme **traditionnistes** les savants de toute discipline pour qui la révélation et la tradition prophétique sont l'unique source de la connaissance éthique, et **rationalistes** ceux qui comptent surtout sur la raison pour connaître le juste et l'obligatoire.",
            },
          ],
        },
        {
          b: "piege",
          titre: "Traditionnistes et rationalistes ne sont pas des écoles",
          t: "Chez Hourani, ces deux mots désignent une manière de connaître l'éthique, qu'on peut retrouver chez des savants de disciplines très différentes. Ils ne coïncident pas avec « ashʿarites » et « muʿtazilites » : on peut être ashʿarite et attribuer un rôle réel à la raison, comme l'ont montré les travaux plus récents.",
        },
        {
          b: "p",
          t: "Plusieurs thèses de Hourani sont discutées. Il suppose que le débat des théologiens sur la source du droit est né de celui des juristes. Il cherche l'origine des idées muʿtazilites dans le zoroastrisme, le manichéisme, le christianisme et la philosophie grecque, mais reconnaît lui-même qu'aucune de ces sources ne peut être établie par une preuve décisive. Il rapproche enfin l'éthique de ʿAbd al-Jabbār de l'**intuitionnisme britannique**, en particulier de W. D. Ross (obligations *prima facie* connues par intuition) : l'analogie est instructive, mais fragile, car pour ʿAbd al-Jabbār l'obligation est liée à la louange et au blâme de l'agent et à la justice divine, non à la seule intuition. Elle est reprise en détail dans « Les muʿtazilites : aspects et valeur objective » ; le parallèle de vocabulaire avec Ross est étudié dans « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        {
          b: "p",
          t: "Hourani compare aussi la **délibération** chez Aristote et chez ʿAbd al-Jabbār. Chez le premier, elle est de nature téléologique : on choisit les moyens d'une fin. Chez le second, elle porte sur ce qui est obligatoire et ce qui est mal, c'est-à-dire sur des concepts moraux. Enfin, un chapitre de *Reason and Tradition* est consacré à l'éthique de l'action chez al-Ghazālī : sens de ḥusn et qubḥ, mal, justice, obligations au-delà de la capacité ; Hourani y rapporte aussi un court argument d'al-Juwaynī contre les obligations de Dieu envers les hommes que soutiennent les muʿtazilites (son texte est reconstruit dans « Dieu, obligation et mensonge divin »).",
        },
        {
          b: "rem",
          titre: "Assimiler l'ashʿarisme au jabrisme",
          t: "Fakhry fait des ashʿarites les continuateurs des premiers déterministes (*jabriyya*). Ce rapprochement est contestable : le mot désigne à l'origine une autre école, celle de Jahm b. Ṣafwān, et les ashʿarites ont précisément forgé la théorie de l'acquisition (*kasb*) pour tenir une voie moyenne entre la contrainte et le pouvoir créateur de l'homme. Voir « Al-Ījī : kasb, motif et responsabilité » (domaine « Philosophie de la nature »). Fakhry rapporte par ailleurs un point d'accord solide des ashʿarites : tous les actes de Dieu sont justes, qu'Il punisse, récompense, impose une charge (*taklīf*) ou n'en impose aucune, car aucune norme extérieure ne Le lie. Les muʿtazilites objectent que cette justice, ainsi définie, ne dit plus rien : cette objection est examinée dans « Dieu, obligation et mensonge divin ».",
        },
        { b: "h", t: "Les corrections récentes" },
        {
          b: "cartes",
          items: [
            {
              titre: "Ayman Shihadeh (2006, 2021)",
              t: "Dans *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Brill, 2006), il lit l'éthique de Rāzī comme une éthique téléologique ; cette lecture est le cadre de six chapitres de la série. Dans un article de 2021 sur l'épistémologie des jugements de valeur, il montre que la division commode entre rationalistes (muʿtazilites) et anti-rationalistes (ashʿarites) est trop simple : les ashʿarites ont leur propre épistémologie morale et en ont été le côté le plus novateur, en expliquant le jugement moral par des ressorts psychologiques. Limite : l'article traite d'al-Ghazālī et d'al-Rāzī, sans al-Ījī.",
            },
            {
              titre: "Zübeyir Bulut (2015)",
              t: "Il étudie ḥusn et qubḥ chez les ashʿarites, les māturīdites et les muʿtazilites, et conclut que la controverse ne peut à elle seule fonder une théorie éthique complète, mais qu'elle peut fonder des questions éthiques précises, comme la responsabilité et l'obligation.",
            },
            {
              titre: "John E. Hare, God's Command (Oxford, 2015)",
              t: "Un chapitre étudie le commandement divin chez trois penseurs médiévaux, ʿAbd al-Jabbār, al-Ashʿarī, al-Māturīdī, selon trois thèmes : ḥusn et qubḥ, le libre arbitre, la révélation et la raison. Hare estime que pour al-Māturīdī la raison joue un rôle subordonné à la loi religieuse dans la découverte et la détermination de la valeur, et rapproche cette position de celle de ʿAbd al-Jabbār. La thèse le juge plus général et moins précis que Hourani.",
            },
            {
              titre: "Mohammad Makdod (2022)",
              t: "Contre Fakhry, Hourani et Ormsby, il soutient que la lecture qui fait dépendre les ashʿarites uniquement du commandement divin pour connaître la valeur confond les **trois sens** de ḥusn et qubḥ : la négation ashʿarite ne porte que sur le troisième (voir « Ḥusn et qubḥ : définitions et trois sens »). Il ajoute aussi à la discussion les commentaires de Kirmānī et d'Abharī.",
            },
          ],
        },
        {
          b: "piege",
          titre: "Une réserve sur le rapprochement avec ʿAbd al-Jabbār",
          t: "Dire que la position d'al-Māturīdī est « assez similaire » à celle de ʿAbd al-Jabbār est schématique. Al-Māturīdī soutient bien que la raison connaît le bien et le mal en gros ; mais pour lui la Loi précise les détails et l'obligation. On ne doit donc ni l'identifier aux muʿtazilites, ni en faire un ashʿarite : sa position est un cas intermédiaire qui reste à étudier de près.",
        },
        { b: "h", t: "Les études sur al-Ījī lui-même" },
        {
          b: "liste",
          items: [
            "Daniel Gimaret, *Théories de l'acte humain en théologie musulmane* (Vrin, 1980) : consacre une brève partie à al-Ījī et lui prête une position radicale sur l'action humaine, qui nierait la liberté de choix et l'efficacité du pouvoir de l'homme. La thèse veut tester cette affirmation (voir « Al-Ījī : kasb, motif et responsabilité »).",
            "S. H. Nasr et M. Aminrazavi, dans *An Anthology of Philosophy in Persia* (volume « Philosophical Theology in the Middle Ages and Beyond », 2010) : deux chapitres de traductions partielles des *Mawāqif* et du commentaire d'al-Jurjānī, avec de brèves introductions.",
            "Ömer Türker (2017) sur l'identité scientifique du kalām ; Mustakim Arıcı et Feryal Salem sur l'éthique philosophique ; Mehmet Özturan (2017) sur l'art de la discussion ; Hasan Haliloğlu (2018) sur l'exégèse.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Fakhry : rationalisme éthique (muʿtazilites) contre volontarisme éthique (jabrites et ashʿarites) ; Hourani : rationalisme éthique contre subjectivisme théiste.",
            "Ces lectures ont rendu service, mais elles confondent souvent les sens de ḥusn et de qubḥ, et lisent les ashʿarites à travers les seuls arguments de leurs adversaires.",
            "Shihadeh, Bulut, Hare et Makdod en nuancent chacun une partie : l'épistémologie morale ashʿarite, la portée de la controverse, le cas māturīdite, les sens du mot.",
          ],
        },
      ],
    },
    {
      id: "typologie",
      titre: "Typologie des théories éthiques du kalām",
      blocs: [
        {
          b: "p",
          t: "Pour comparer les théories du kalām entre elles et avec l'éthique contemporaine, on emploie un petit nombre de catégories. Elles viennent de la philosophie morale moderne, et ne sont pas celles des auteurs : ce sont des **outils de lecture**. Les familles de théories normatives sont présentées en détail dans « Déontologie et conséquentialisme » ; on ne rappelle ici que ce qui sert à classer le kalām.",
        },
        {
          b: "def",
          titre: "théories téléologiques et théories déontologiques",
          t: [
            "Les théories **téléologiques** définissent la valeur par rapport à des buts finaux des actions. Elles se divisent en **conséquentialistes** (la valeur se mesure à la faveur ou à l'utilité des conséquences que l'action produit) et **perfectionnistes**, ou éthiques de la vertu (le bien se définit par une notion objective de la perfection de la nature humaine).",
            "Les théories **déontologiques** tiennent certains actes pour bons, mauvais ou obligatoires indépendamment, dans une certaine mesure, de leurs conséquences. Elles se divisent, pour ce qui nous concerne, en **réalisme éthique** (ou objectivisme : la valeur est intrinsèque à l'acte, ni voulue par les agents ni réductible à des inclinations non rationnelles) et **éthique du commandement divin** (un acte est bon ou mauvais si, et parce que, Dieu l'ordonne ou l'interdit ; on dit souvent « bon » pour « commandé » et « mauvais » pour « interdit »).",
          ],
        },
        {
          b: "piege",
          titre: "Le commandement divin peut devenir téléologique",
          t: "Si une théorie du commandement divin fonde l'obligation sur des **conséquences** qui dépassent l'acte (récompense, châtiment, intérêt de l'agent), elle devient à son tour une théorie téléologique. Cette remarque est la clé de la lecture que Shihadeh propose de Rāzī : sa théorie garde le vocabulaire du commandement tout en fondant l'obligation sur la recherche de l'intérêt de l'agent (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »).",
        },
        { b: "h", t: "Les positions du kalām sur cette grille" },
        {
          b: "cartes",
          items: [
            {
              titre: "Muʿtazilites de Bagdad",
              t: "Réalisme éthique **absolutiste** (représenté par al-Kaʿbī) : la valeur d'un acte est un attribut réel de son essence, que ni les circonstances de l'agent ni les conséquences ne modifient. Mentir et tuer sont mauvais et absolument interdits.",
            },
            {
              titre: "Muʿtazilites de Bassora",
              t: "Réalisme éthique **fondé sur les aspects** (*wujūh*) : la valeur d'un acte dépend des aspects sous lesquels il est accompli. Infliger une douleur n'est mauvais que s'il n'entraîne ni un plus grand bénéfice ni l'évitement d'un plus grand mal. C'est la branche que les ashʿarites tardifs prennent pour principal adversaire.",
            },
            {
              titre: "Ashʿarites classiques (al-Ashʿarī, al-Bāqillānī, al-Juwaynī)",
              t: "Éthique du commandement divin, ou subjectivisme théiste : rien dans l'acte ne le rend bon ou mauvais ; « bon » veut dire commandé ou permis par la Loi, « mauvais » interdit.",
            },
            {
              titre: "Ashʿarites tardifs (al-Ghazālī, al-Rāzī, al-Ījī)",
              t: "Les définitions s'affinent : avec al-Ghazālī et al-Rāzī, la valeur est rattachée à des fins, des intérêts, des conséquences ; chez al-Ījī, la définition légale reste, avec une délimitation précise du litige. La question de savoir jusqu'où cette théorie reste déontologique ou devient téléologique est au cœur des chapitres sur Rāzī.",
            },
            {
              titre: "Māturīdites",
              t: "Position intermédiaire encore mal décrite : la raison connaît largement le bien et le mal, la Loi précise et oblige (voir « Historiographie »).",
            },
          ],
        },
        { b: "h", t: "Le raisonnement ashʿarite en amont de la position" },
        {
          b: "p",
          t: "Avant toute définition, les ashʿarites partent de la nécessité de Dieu. L'argument qui conduit à leur position se reconstruit ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est le seul être nécessaire ; tout ce qui est hors de Lui est contingent, changeant, ouvert à d'autres possibilités.",
            "Dieu possède, nécessairement, la volonté libre qui détermine l'existence des êtres contingents, de leurs attributs et de leurs valeurs.",
            "Les valeurs éthiques sont des attributs d'êtres ou d'actes contingents.",
            "Donc les valeurs éthiques dépendent du libre choix de Dieu.",
            "Le choix divin ne se connaît que si Dieu le fait connaître.",
            "Donc le seul accès fiable aux valeurs est la révélation, non la spéculation mentale.",
          ],
        },
        {
          b: "p",
          t: "La troisième prémisse est celle que les muʿtazilites contestent : pour eux, les valeurs ne sont pas des décrets variables mais des propriétés nécessaires des actes, que Dieu lui-même ne peut changer. Le raisonnement ashʿarite est ainsi un raisonnement de **métaphysique** avant d'être un raisonnement de morale. La version plus détaillée de cet argument de la contingence est dans « Ḥusn et qubḥ : définitions et trois sens », et sa discussion dans « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        { b: "h", t: "Un vocabulaire de désignation" },
        {
          b: "cartes",
          items: [
            { titre: "ḥusn et qubḥ rationnels (ʿaqlī)", t: "La valeur est connaissable par la raison. Étiquette des muʿtazilites. Équivalents modernes : rationalisme éthique et réalisme éthique." },
            { titre: "ḥusn et qubḥ légaux (sharʿī)", t: "La valeur est fixée et connue par la Loi. Étiquette des ashʿarites. Équivalents modernes : volontarisme théiste, subjectivisme théiste, théorie du commandement divin." },
            { titre: "Valeur intrinsèque, ou aspects", t: "Les deux familles muʿtazilites : la valeur est dans l'acte même (Bagdad), ou résulte d'aspects de l'acte (Bassora, jubbāʾites)." },
            { titre: "Traditionnistes, rationalistes (Hourani)", t: "Une classification d'après la source de la connaissance éthique, transversale aux écoles." },
          ],
        },
        {
          b: "ex",
          titre: "Classer une théorie",
          t: "« Un acte est mauvais si, et seulement si, et parce que Dieu l'interdit. » C'est une éthique du **commandement divin** : la valeur dépend de la volonté divine. Ce n'est pas du réalisme éthique, car la valeur ne serait alors pas indépendante de Dieu ; ce n'est pas du conséquentialisme, car la définition ne parle pas des conséquences.",
        },
        {
          b: "retenir",
          t: [
            "Quatre catégories : conséquentialisme, perfectionnisme, réalisme éthique, commandement divin.",
            "Muʿtazilites : réalisme éthique, absolutiste à Bagdad, par aspects à Bassora ; ashʿarites : commandement divin, avec un tournant vers les fins chez les tardifs.",
            "Le commandement divin devient téléologique s'il fonde l'obligation sur des conséquences extérieures à l'acte.",
          ],
        },
      ],
    },
    {
      id: "ontologie-epistemologie-normativite",
      titre: "Ontologie, épistémologie et normativité",
      blocs: [
        {
          b: "p",
          t: "Les mutakallimūn ont élaboré des théories sur trois plans, que la philosophie morale d'aujourd'hui distingue sous des noms précis. Les reconnaître permet de lire chaque argument en sachant à quelle question il répond.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ontologie morale", t: "Quelle est la nature de la valeur ? Les termes de valeur renvoient-ils à des attributs réels, objectifs, intrinsèques aux actes ? Question dite « ontologique »." },
            { titre: "Épistémologie morale", t: "Comment connaît-on la valeur ? Les jugements moraux peuvent-ils être établis par la raison autonome (*al-ʿaql al-mustaqill*), seule, sans la révélation ? Fondements et critères du jugement moral." },
            { titre: "Langage moral", t: "Que signifient les termes de valeur, à quoi renvoient-ils ? C'est le terrain des trois sens de ḥusn et de qubḥ (« Ḥusn et qubḥ : définitions et trois sens »)." },
          ],
        },
        {
          b: "p",
          t: "Deux questions, plus que les autres, dessinent le clivage classique entre muʿtazilites et ashʿarites : *les termes de valeur désignent-ils des attributs réels des actes ?* et *la raison autonome peut-elle établir les jugements moraux ?* Aux deux, les muʿtazilites répondent oui (avec la précision que certaines vérités éthiques ne sont accessibles qu'avec l'aide de la révélation) ; aux deux, les ashʿarites répondent non pour ce qui concerne le sens en litige. Un lecteur attentif y ajoute la question **théologique** : que suppose-t-on de Dieu ? C'est elle qui relie la morale à toute la théologie.",
        },
        {
          b: "rem",
          t: "Chez les muʿtazilites, la raison peut connaître une vérité éthique de deux manières : de façon immédiate, évidente et nécessaire (*ḍarūrī*), ou par un raisonnement (*naẓarī*). Le détail de ces deux modes et du rôle de l'intellect figure dans « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        { b: "h", t: "Une éthique de l'action plutôt que du caractère" },
        {
          b: "p",
          t: "Le kalām classique développe une **éthique de l'action**, non du caractère : ce qu'il évalue d'abord, c'est un acte, sa valeur et le mérite qu'il entraîne, plus que la vertu ou l'âme de l'agent. La thèse y voit quatre raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les débats théologiques initiaux ont porté sur des actes : péché grave, décret de Dieu, pouvoir humain.",
            "L'influence juridique : le droit qualifie des actes (voir plus bas).",
            "La place centrale de l'**action divine** dans la théologie.",
            "La conception commune que la nature humaine est essentiellement physique : dans la physique du kalām classique, les êtres créés ne sont faits que d'atomes et d'accidents.",
          ],
        },
        {
          b: "p",
          t: "De cette dernière raison suit une conséquence morale : les humains ne se distinguent pas par des attributs essentiels (âme, caractère) mais par la valeur et le mérite de leurs actes, que Dieu jugera. La physique atomiste du kalām est présentée dans « Identité, individuation, universaux, parties et touts » (domaine « Métaphysique »). L'éthique du caractère, plus proche des falāsifa, est celle de « Bonheur, sagesse et vertus ».",
        },
        { b: "h", t: "Théologie morale : justice, sagesse, royauté" },
        {
          b: "cartes",
          items: [
            { titre: "ʿAdl : la justice", t: "Peut-on dire de Dieu qu'Il est juste, et qu'est-ce que cela implique ? Pour les ashʿarites, tous les actes de Dieu sont justes. Pour les muʿtazilites, la justice de Dieu fonde des obligations envers les hommes." },
            { titre: "Ḥikma : la sagesse", t: "Les actes de Dieu ont-ils une finalité ? La question du but de la création et de l'obligation (*taklīf*) en dépend." },
            { titre: "Mulk : la royauté", t: "Dieu est maître de ce qui Lui appartient et n'a pas à rendre de comptes. Cette notion est le contrepoids ashʿarite de la sagesse et de la justice muʿtazilites." },
          ],
        },
        {
          b: "p",
          t: "Dans le kalām ashʿarite classique, la discussion métaéthique ouvre généralement la grande section sur la **justice divine**, souvent intitulée *al-taʿdīl wa-l-tajwīr* (juger les actes de justes ou d'injustes). Elle comprend trois problèmes principaux : si Dieu est tenu d'accomplir certains actes ; ce qu'on appelle « Dieu faisant souffrir des innocents », qui représente le problème du mal ; et « l'avantageux et le plus avantageux » (*al-ṣalāḥ wa-l-aṣlaḥ*) : Dieu doit-Il faire pour ses créatures le meilleur ? On les retrouve dans « Dieu, obligation et mensonge divin » et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        { b: "h", t: "Le prolongement juridique : uṣūl al-fiqh" },
        {
          b: "p",
          t: "L'éthique du kalām est complétée par l'éthique normative des **fondements du droit** (*uṣūl al-fiqh*), qui cherche à établir des principes généraux pour dériver des règles de conduite. Cette discipline comprend souvent un volet théologique d'analyse du commandement divin, sans la question de l'action divine, qui est propre au kalām. Deux problèmes y reviennent : doit-on **remercier le bienfaiteur** (*shukr al-munʿim*) avant toute Loi, et peut-on **obliger à l'impossible** (*taklīf mā lā yuṭāq*) ? Al-Ṭūfī a écrit un recueil de l'éthique du kalām sous le titre *Darʾ al-qawl al-qabīḥ bi-l-taḥsīn wa-l-taqbīḥ*.",
        },
        {
          b: "p",
          t: "Le **statut de l'acte** (*ḥukm sharʿī*) y est exprimé par cinq qualifications : obligatoire, recommandé, permis, déconseillé, interdit. Leur logique est étudiée dans « Les cinq qualifications » (logique déontique) ; ce site les rapproche du ḥasan (obligatoire, recommandé, permis) et du qabīḥ (interdit, déconseillé) de la définition légale. L'obligation de l'impossible est traitée dans « Obligation et pouvoir ; rétribution ».",
        },
        {
          b: "retenir",
          t: [
            "Trois plans : ontologie (la valeur est-elle réelle ?), épistémologie (la raison seule la connaît-elle ?), langage (que veulent dire les termes ?).",
            "Les deux premières questions dessinent la ligne muʿtazilite/ashʿarite.",
            "Éthique de l'action, non du caractère : atomes et accidents, centralité de l'action divine, influence du droit.",
            "Justice (ʿadl), sagesse (ḥikma), royauté (mulk) : les trois notions de l'éthique divine.",
          ],
        },
      ],
    },
    {
      id: "bibliographie-synthese",
      titre: "Bibliographie et synthèse",
      blocs: [
        {
          b: "p",
          t: "Cette section réunit les sources à citer et les études à lire. Les dates sont des dates de décès ; quand l'ouvrage a un titre ambigu, on précise de quelle discipline il relève.",
        },
        { b: "h", t: "Sources primaires" },
        {
          b: "cartes",
          items: [
            {
              titre: "Al-Ījī",
              t: "*al-Mawāqif fī ʿilm al-kalām* et son commentaire par al-Jurjānī ; *Sharḥ Mukhtaṣar al-Muntahā* (uṣūl al-fiqh) ; *Jawāhir al-kalām*.",
            },
            {
              titre: "Ashʿarites",
              t: "Al-Ashʿarī (m. vers 324/935), *al-Lumaʿ* ; al-Bāqillānī (m. 403/1013), *al-Inṣāf*, *al-Tamhīd* ; al-Juwaynī (m. 478/1085), *al-Irshād* (kalām) et *al-Burhān* (uṣūl al-fiqh) ; al-Ghazālī (m. 505/1111), *al-Iqtiṣād fī l-iʿtiqād*, *Tahāfut al-falāsifa*, *Iḥyāʾ ʿulūm al-dīn* ; al-Shahrastānī (m. 548/1153), *al-Milal wa-l-niḥal*, *Nihāyat al-iqdām* ; al-Rāzī (m. 606/1210), *al-Maṭālib al-ʿāliya*, *al-Tafsīr al-kabīr*, *Maʿālim uṣūl al-dīn*, *al-Arbaʿīn fī uṣūl al-dīn* ; al-Āmidī (m. 631/1233), *Abkār al-afkār* ; al-Taftāzānī (m. vers 792/1390), *Sharḥ al-Maqāṣid*.",
            },
            {
              titre: "Muʿtazilites",
              t: "ʿAbd al-Jabbār (m. 415/1025), *al-Mughnī* et *Sharḥ al-uṣūl al-khamsa* (ce dernier transmis par l'enseignement de son élève Mānkdīm Shashdīw) ; Abū l-Ḥusayn al-Baṣrī (m. 436/1044), *al-Muʿtamad fī uṣūl al-fiqh* ; Ibn al-Malāḥimī (m. 536/1141), *al-Fāʾiq* et *al-Muʿtamad fī uṣūl al-dīn*.",
            },
            {
              titre: "Māturīdites et hérésiographes",
              t: "Al-Māturīdī (m. 333/944), *Kitāb al-tawḥīd* ; ʿAbd al-Qāhir al-Baghdādī (m. 429/1037), *al-Farq bayna l-firaq*.",
            },
          ],
        },
        {
          b: "rem",
          t: "Tous ces auteurs n'ont pas le même statut dans la controverse. Le *Mughnī* est la grande somme muʿtazilite de Bassora ; *al-Muʿtamad* d'Abū l-Ḥusayn est un traité de théorie du droit d'un muʿtazilite qui a pris ses distances avec ses prédécesseurs ; *al-Burhān* d'al-Juwaynī est un livre de théorie du droit, non de kalām. Il faut donc toujours se demander si un ouvrage cité appartient au kalām ou aux uṣūl al-fiqh.",
        },
        { b: "h", t: "Études modernes" },
        {
          b: "liste",
          items: [
            "Mohammad Makdod, thèse sur les fondations théologiques de l'éthique chez ʿAḍud al-Dīn al-Ījī, comparée aux arguments des muʿtazilites (Université Ibn Haldun, Istanbul, 2022, 211 pages).",
            "Daniel Gimaret, *Théories de l'acte humain en théologie musulmane* (Vrin, 1980).",
            "George F. Hourani, *Islamic Rationalism: The Ethics of ʿAbd al-Jabbār* (Oxford, 1971) et *Reason and Tradition in Islamic Ethics* (Cambridge, 1985).",
            "Majid Fakhry, *Ethical Theories in Islam* (Brill, 1991) et *Islamic Occasionalism and Its Critique by Averroës and Aquinas* (1958 ; réédition Routledge, 2008).",
            "Ayman Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (Brill, 2006).",
            "Harry A. Wolfson, *The Philosophy of the Kalam* (Harvard University Press, 1976).",
            "Mariam al-Attar, *Islamic Ethics: Divine Command Theory in Arabo-Islamic Thought* (Routledge, 2010).",
            "Ali-Reza Bhojani, *Moral Rationalism and Sharīʿa: Independent Rationality in Modern Shīʿī Uṣūl al-Fiqh* (Routledge, 2015).",
            "Eric L. Ormsby, *Theodicy in Islamic Thought: The Dispute over al-Ghazālī's « Best of All Possible Worlds »* (Princeton, 1984).",
            "Frank Griffel, *The Formation of Post-Classical Philosophy in Islam* (Oxford, 2021).",
            "John E. Hare, *God's Command* (Oxford, 2015).",
            "W. D. Ross, *The Right and the Good* (Oxford, 1930).",
          ],
        },
        {
          b: "p",
          t: "Pour le contexte, on peut ajouter des lectures plus lointaines : Robert Kane (dir.), *The Oxford Handbook of Free Will* (2002), sur le libre arbitre ; Susan Peppers-Bates, *Nicolas Malebranche: Freedom in an Occasionalist World* (Bloomsbury, 2009), sur l'occasionalisme occidental ; Martin Pleitz, *Logic, Language, and the Liar Paradox* (Mentis, 2018), et Peter Kreeft, *Socratic Logic*, pour la logique du débat. Les titres de la source étaient des traductions françaises approximatives : on donne ici les titres originaux, et les dates corrigées (le livre de Wolfson est de 1976, chez Harvard).",
        },
        { b: "h", t: "Synthèse" },
        {
          b: "p",
          t: "La conclusion de la thèse peut se résumer ainsi : les arguments théologiques sur les jugements de valeur n'éliminent pas **tous** les jugements d'avant la Loi (les deux premiers sens du ḥusn y échappent), mais font reposer les jugements éthiques véritables sur la volonté de l'Être nécessaire et omnipotent ; les humains sont, selon la thèse, responsables non par l'efficacité de leur pouvoir mais par la liberté de leur choix. Cette conclusion est celle de l'auteur ; elle est discutée (voir l'objection de Gimaret) et justifiée en détail dans les chapitres de la série.",
        },
        {
          b: "retenir",
          t: [
            "Le kalām contient une éthique théorique, dont ḥusn et qubḥ est le noyau et dont l'action divine et humaine est le prolongement.",
            "Trois écoles, trois positions, que la typologie moderne aide à classer sans les épuiser.",
            "Al-Ījī est le témoin d'un état final de l'école ashʿarite ; son commentaire de référence est celui d'al-Jurjānī.",
            "Les lectures classiques (Fakhry, Hourani) sont à nuancer par Shihadeh, Bulut, Hare et Makdod.",
            "Un ouvrage cité doit toujours être situé : kalām ou uṣūl al-fiqh, muʿtazilite ou ashʿarite, source primaire ou étude moderne.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["plan", "these"],
      type: "nombre",
      question: "En combien de grands blocs le plan de la recherche se découpe-t-il (statut de la valeur, Dieu, homme) ?",
      reponse: 3,
      pourquoi: "Le bloc 1 traite du statut de la valeur, le bloc 2 de Dieu et du bien, le bloc 3 de l'homme et du bien.",
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["these"],
      type: "vraifaux",
      affirmation: "Selon la thèse de Makdod, la controverse sur ḥusn et qubḥ est un débat isolé, sans lien avec les autres questions de kalām.",
      juste: false,
      pourquoi: "Au contraire : elle commande une série de débats sur l'action de Dieu et de l'homme (obligation, pouvoir, volonté, récompense, châtiment), plus de treize arguments théologiques en tout.",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["ecoles", "etiquettes"],
      type: "qcm",
      question: "Quelle école soutient que les valeurs sont des propriétés réelles des actes que la raison peut découvrir sans la révélation ?",
      options: [
        o("Les muʿtazilites.", "C'est leur réalisme et leur rationalisme éthiques.", true),
        o("Les ashʿarites.", "Ils soutiennent que la valeur dépend du libre choix de Dieu et se connaît par la révélation."),
        o("Les jabrites de Jahm b. Ṣafwān.", "Ils sont connus pour leur déterminisme, non pour une doctrine de la valeur."),
        o("Les juristes en général.", "Il n'y a pas là une école unique : leur position varie."),
      ],
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["iji"],
      type: "vraifaux",
      affirmation: "Al-Ījī est né à Īj, dans la région de Shīrāz, et il est mort en prison en 756/1355.",
      juste: true,
      pourquoi: "C'est ce que rapportent les notices que cite la thèse : naissance après 680/1281, mort en prison en 756/1355.",
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["mawaqif"],
      type: "qcm",
      question: "Quel commentaire des Mawāqif est le plus sophistiqué et le plus connu, car imprimé ?",
      options: [
        o("Celui d'al-Jurjānī.", "C'est le commentaire de référence, imprimé.", true),
        o("Celui d'al-Kirmānī.", "Il est resté manuscrit au moment de la thèse."),
        o("Celui d'al-Abharī.", "Lui aussi est resté manuscrit."),
        o("Celui d'al-Rāzī.", "Al-Rāzī (m. 606/1210) est antérieur à al-Ījī et ne l'a pas commenté."),
      ],
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["ecoles"],
      type: "nombre",
      question: "Combien de principes fondamentaux (uṣūl) les muʿtazilites retiennent-ils ?",
      reponse: 5,
      pourquoi: "L'unicité, la justice, la promesse et la menace, la position intermédiaire, l'ordre du convenable et l'interdiction du blâmable.",
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["usul", "sources"],
      type: "vraifaux",
      affirmation: "*Al-Burhān* d'al-Juwaynī est un traité de théorie du droit (uṣūl al-fiqh) et non de kalām.",
      juste: true,
      pourquoi: "Al-Juwaynī a écrit *al-Irshād* pour le kalām et *al-Burhān* pour les fondements du droit.",
    },
    // Niveau 2
    {
      id: "e08",
      niveau: 2,
      notions: ["etiquettes"],
      type: "qcm",
      question: "Que veut dire « ḥusn rationnel » (ʿaqlī) ?",
      options: [
        o("La valeur est connaissable par la raison.", "C'est le sens de l'étiquette muʿtazilite.", true),
        o("La valeur est fixée par la Loi.", "C'est le ḥusn légal (sharʿī), la position ashʿarite."),
        o("La valeur est inventée par chaque société.", "C'est un conventionnalisme, que ni l'une ni l'autre école ne soutient dans ces termes."),
        o("La valeur n'existe pas.", "Aucune des deux écoles ne nie qu'il y ait une valeur."),
      ],
    },
    {
      id: "e09",
      niveau: 2,
      notions: ["methode"],
      type: "qcm",
      question: "Que désigne le couple shāhid / ghāʾib dans la méthode des mutakallimūn ?",
      options: [
        o("Le niveau observable (actes humains) et le niveau inobservable (Dieu), le premier servant de point de départ pour parler du second.", "C'est la définition même.", true),
        o("Le témoin et l'accusé dans un procès.", "Ce n'est pas le sens technique."),
        o("Le texte et son commentaire.", "Il s'agit d'un couple de niveaux d'être, non de textes."),
        o("Le visible et l'invisible dans la physique des atomes.", "La physique est un autre terrain ; ici c'est un raisonnement par analogie sur les actes."),
      ],
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["mawaqif", "iji"],
      type: "vraifaux",
      affirmation: "À l'époque de la thèse (2022), les commentaires d'al-Kirmānī et d'al-Abharī sur les Mawāqif étaient encore manuscrits.",
      juste: true,
      pourquoi: "La thèse le dit : c'est pourquoi beaucoup d'études s'en sont tenues à al-Jurjānī, et elle revendique de les ajouter.",
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["iji"],
      type: "qcm",
      question: "Que désigne le *ʿilm al-waḍʿ*, que la thèse traduit par erreur « science de la monnaie » ?",
      options: [
        o("La science de l'imposition des termes à leurs sens.", "Le *waḍʿ* est l'imposition conventionnelle d'un mot à un sens.", true),
        o("La science du poids et des mesures.", "C'est une confusion avec un autre emploi du mot dans la langue courante."),
        o("La science de la prière.", "Aucun rapport."),
        o("La science des tribunaux.", "Aucun rapport."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["typologie"],
      type: "vraifaux",
      affirmation: "Les théories déontologiques font dépendre la valeur d'un acte uniquement de ses conséquences.",
      juste: false,
      pourquoi: "C'est la définition des théories conséquentialistes. Les théories déontologiques tiennent certains actes pour bons ou mauvais indépendamment, dans une certaine mesure, de leurs conséquences.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["fakhry-hourani"],
      type: "qcm",
      question: "Quelles sont les deux approches de l'éthique théologique que Fakhry distingue ?",
      options: [
        o("Le rationalisme éthique (muʿtazilites) et le volontarisme éthique (déterministes et ashʿarites).", "C'est sa division.", true),
        o("L'éthique de la vertu et l'éthique du devoir.", "C'est une autre division, qui n'est pas la sienne dans ce chapitre."),
        o("Le réalisme et le relativisme.", "Fakhry n'emploie pas ces termes pour classer les écoles."),
        o("L'éthique juridique et l'éthique mystique.", "Il traite de l'éthique théologique, non de ces deux-là."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["usul"],
      type: "vraifaux",
      affirmation: "La source d'al-Ījī en théorie du droit sur ḥusn et qubḥ est son commentaire du *Mukhtaṣar* d'Ibn al-Ḥājib.",
      juste: true,
      pourquoi: "Le débat vit à la fois en kalām (les *Mawāqif*) et en uṣūl al-fiqh (le *Sharḥ Mukhtaṣar al-Muntahā*).",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["action"],
      type: "qcm",
      question: "Quelle notion exprime que Dieu est maître de ce qui Lui appartient, sans avoir à rendre de comptes ?",
      options: [
        o("Mulk (la royauté).", "C'est le sens de la royauté, contrepoids de la sagesse.", true),
        o("ʿAdl (la justice).", "La justice porte sur la qualification des actes divins comme justes ou injustes."),
        o("Ḥikma (la sagesse).", "La sagesse concerne la finalité des actes de Dieu."),
        o("Kasb (l'acquisition).", "L'acquisition concerne l'action humaine."),
      ],
    },
    // Niveau 3
    {
      id: "e16",
      niveau: 3,
      notions: ["revisions"],
      type: "qcm",
      question: "Que remet en question l'article de Shihadeh de 2021 ?",
      options: [
        o("La division simple entre muʿtazilites rationalistes et ashʿarites anti-rationalistes.", "Il montre que les ashʿarites ont leur propre épistémologie morale et sont même le côté le plus novateur du débat.", true),
        o("L'existence d'une controverse sur le bien et le mal.", "Il ne la nie pas."),
        o("La date de la mort d'al-Ījī.", "Ce n'est pas son objet."),
        o("La nécessité de la prophétie.", "Ce n'est pas son objet."),
      ],
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["fakhry-hourani"],
      type: "vraifaux",
      affirmation: "Chez Hourani, les « traditionnistes » sont un autre nom des ashʿarites.",
      juste: false,
      pourquoi: "Le mot désigne les savants de toute discipline pour qui la révélation et la tradition prophétique sont l'unique source de connaissance éthique : une manière de connaître, qui ne coïncide pas avec une école.",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["trois-domaines"],
      type: "qcm",
      question: "Quelles sont les deux questions qui dessinent le clivage classique entre muʿtazilites et ashʿarites ?",
      options: [
        o("Les termes de valeur désignent-ils des attributs réels des actes, et la raison autonome peut-elle établir les jugements moraux ?", "C'est la ligne de partage ontologique et épistémologique.", true),
        o("Dieu existe-t-Il, et les atomes sont-ils divisibles ?", "Ces questions sont théologiques et physiques, hors du clivage éthique visé ici."),
        o("Le Coran est-il créé, et le grand pécheur est-il croyant ?", "Ce sont d'autres grandes querelles du kalām, non celles du clivage éthique."),
        o("L'imamat est-il obligatoire, et le droit est-il révélé ?", "Autres questions du kalām et des uṣūl."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["typologie", "etiquettes"],
      type: "qcm",
      question: "« Un acte est mauvais si, et seulement si, et parce que Dieu l'interdit. » De quelle famille de théories relève cette thèse ?",
      options: [
        o("Éthique du commandement divin.", "La valeur dépend de la volonté divine : « mauvais » veut dire « interdit ».", true),
        o("Conséquentialisme.", "La définition ne parle d'aucune conséquence."),
        o("Perfectionnisme.", "Elle ne parle pas de la perfection de la nature humaine."),
        o("Réalisme éthique.", "La valeur serait alors intrinsèque à l'acte, indépendante de la volonté divine."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["action"],
      type: "vraifaux",
      affirmation: "L'attention du kalām classique à l'action plutôt qu'au caractère s'explique en partie par sa physique, où les êtres créés ne sont faits que d'atomes et d'accidents.",
      juste: true,
      pourquoi: "Si la nature humaine est essentiellement physique, les hommes se distinguent moins par des attributs essentiels (âme, caractère) que par la valeur et le mérite de leurs actes.",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["plan", "action"],
      type: "qcm",
      question: "Dans le plan en trois blocs, à quel bloc appartient la question du mensonge divin ?",
      options: [
        o("Le bloc 2, « Dieu et le bien ».", "Mensonge divin, grâce, miracle, finalité sont des questions sur l'action de Dieu.", true),
        o("Le bloc 1, « Le statut de la valeur ».", "Ce bloc traite de l'essence, de la source et de l'accès épistémique de la valeur."),
        o("Le bloc 3, « L'homme et le bien ».", "Ce bloc traite du pouvoir et du choix de l'homme, de la rétribution."),
        o("Aucun : elle n'est pas traitée.", "Elle l'est, dans « Dieu, obligation et mensonge divin »."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["ecoles"],
      type: "qcm",
      question: "Que dit la thèse de référence sur les māturīdites ?",
      options: [
        o("Elle ne leur donne qu'une place restreinte ; Rāzī, qui connaissait leur théologie, ne leur prête presque aucune attention.", "C'est une limite de la recherche signalée dans ce chapitre.", true),
        o("Elle en fait les principaux adversaires d'al-Ījī.", "Les adversaires visés sont les muʿtazilites de Bassora."),
        o("Elle les confond avec les muʿtazilites.", "Elle ne le fait pas."),
        o("Elle montre qu'ils n'ont aucune position sur ḥusn et qubḥ.", "Ils en ont une, qui reste à décrire avec précision."),
      ],
    },
    // Niveau 4
    {
      id: "e23",
      niveau: 4,
      notions: ["revisions"],
      type: "qcm",
      question: "Que faut-il retenir de l'affirmation de Hare selon laquelle la position d'al-Māturīdī est « assez similaire » à celle de ʿAbd al-Jabbār ?",
      options: [
        o("Elle est schématique : al-Māturīdī admet que la raison connaisse le bien et le mal en gros, mais la Loi précise les détails et l'obligation.", "C'est la nuance qu'il faut garder.", true),
        o("Elle est exacte et complète : les deux positions sont identiques.", "La Loi précise, chez Māturīdī, ce que la raison ne fait que dégrossir."),
        o("Elle est fausse : al-Māturīdī est ashʿarite.", "Ce serait l'autre simplification."),
        o("Elle porte sur un autre sujet que la valeur.", "Le chapitre de Hare traite précisément de ḥusn et qubḥ, de libre arbitre et de révélation."),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["fakhry-hourani", "revisions"],
      type: "vraifaux",
      affirmation: "Le rapprochement de Hourani entre ʿAbd al-Jabbār et Ross est sans réserve : pour le théologien, l'obligation ne repose que sur l'intuition.",
      juste: false,
      pourquoi: "L'analogie est fragile : chez ʿAbd al-Jabbār, l'obligation est liée à la louange et au blâme de l'agent et à la justice divine, pas seulement à l'intuition.",
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["iji"],
      type: "qcm",
      question: "Quel est le rapport entre l'éthique des Mawāqif et l'éthique des Akhlāq d'al-Ījī ?",
      options: [
        o("Deux éthiques distinctes : l'une théologique (ḥusn et qubḥ), l'autre philosophique et vertuiste, sans lien direct d'arguments.", "C'est ce que la thèse précise.", true),
        o("La seconde est le développement de la première.", "La thèse dit qu'elle n'a pas de véritable relation avec les arguments théologiques."),
        o("Les deux sont des traités de droit.", "L'une est de kalām, l'autre de philosophie morale."),
        o("La première est la traduction de la seconde.", "Aucun rapport de traduction."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["typologie", "etiquettes", "trois-domaines"],
      type: "qcm",
      question: "Dans le raisonnement ashʿarite (Dieu seul est nécessaire ; sa volonté libre détermine les êtres contingents ; les valeurs sont des attributs d'êtres ou d'actes contingents ; donc elles dépendent de son choix), quelle prémisse les muʿtazilites contestent-ils ?",
      options: [
        o("Que les valeurs soient des attributs d'êtres ou d'actes contingents.", "Pour eux, les valeurs sont des propriétés nécessaires de l'acte, non des décrets changeants.", true),
        o("Que Dieu soit un être nécessaire.", "Ils l'admettent."),
        o("Que Dieu ait une volonté libre.", "Ils l'admettent aussi, avec la précision que sa volonté suit sa justice et sa sagesse."),
        o("Que le choix divin ne se connaisse que si Dieu le révèle.", "Cette prémisse découle de la précédente ; sans elle, elle n'a plus de raison d'être."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["mawaqif", "methode"],
      type: "qcm",
      question: "Pourquoi la thèse ajoute-t-elle les commentaires d'al-Kirmānī et d'al-Abharī à celui d'al-Jurjānī ?",
      options: [
        o("Parce qu'ils sont restés manuscrits et ignorés, alors que le premier au moins est très utile pour comprendre l'éthique théologique d'al-Ījī.", "C'est l'argument de la thèse.", true),
        o("Parce que le commentaire d'al-Jurjānī est perdu.", "Il est imprimé."),
        o("Parce que ces deux commentateurs sont muʿtazilites.", "Ce sont des élèves d'al-Ījī, donc ashʿarites."),
        o("Parce que ces commentaires remplacent le texte des Mawāqif.", "Ils l'expliquent, ils ne le remplacent pas."),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["typologie"],
      type: "vraifaux",
      affirmation: "Si une théorie du commandement divin fonde l'obligation sur des conséquences qui dépassent l'acte, elle devient une théorie téléologique.",
      juste: true,
      pourquoi: "Le commandement divin est déontologique lorsque l'acte est obligatoire par le seul fait d'être commandé. Dès que l'obligation est fondée sur ses conséquences (récompense, châtiment, intérêt), la théorie devient téléologique.",
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["these", "action"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, selon la conclusion de la thèse, les humains sont responsables parce que leur pouvoir est efficace.",
      juste: false,
      pourquoi: "La conclusion dit le contraire : les humains sont responsables non par l'efficacité de leur pouvoir, mais par la liberté de leur choix.",
    },
    // Niveau 5
    {
      id: "e30",
      niveau: 5,
      notions: ["usul", "action"],
      type: "qcm",
      question: "Quelle paire de problèmes éthiques classiques apparaît dans les fondements du droit (uṣūl al-fiqh) à côté de l'analyse du commandement divin ?",
      options: [
        o("Remercier le bienfaiteur (shukr al-munʿim) et obliger à l'impossible (taklīf mā lā yuṭāq).", "Ce sont les deux thèmes que cite la source.", true),
        o("Le décret de Dieu et le grand pécheur.", "Ce sont des questions de kalām, non des problèmes d'uṣūl."),
        o("La création du Coran et les attributs de Dieu.", "Autres questions du kalām."),
        o("La justice sociale et la monnaie.", "Aucun rapport avec cette liste."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["fakhry-hourani", "ecoles"],
      type: "qcm",
      question: "Pourquoi l'assimilation de l'ashʿarisme au jabrisme par Fakhry est-elle contestable ?",
      options: [
        o("Le jabrisme désigne à l'origine une autre école (Jahm b. Ṣafwān), et les ashʿarites ont précisément forgé la théorie de l'acquisition (kasb) pour tenir une voie moyenne.", "C'est la réserve que l'on peut formuler.", true),
        o("Parce que les ashʿarites sont des muʿtazilites.", "Ils se sont, au contraire, séparés d'eux."),
        o("Parce que Fakhry n'a jamais lu les ashʿarites.", "Il en cite al-Shahrastānī, al-Bāqillānī, al-Juwaynī : la critique porte sur sa présentation, non sur une absence de lecture."),
        o("Parce que le jabrisme est une doctrine de la valeur.", "C'est une doctrine sur l'action humaine."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["methode", "plan"],
      type: "qcm",
      question: "Laquelle de ces pratiques respecte le principe d'équité dialectique ?",
      options: [
        o("Exposer les muʿtazilites à travers les arguments d'al-Ījī contre eux, puis les vérifier dans leurs propres livres.", "C'est la méthode retenue.", true),
        o("Ne lire les muʿtazilites que dans les réfutations ashʿarites.", "Ce serait les juger sur la seule caricature de leurs adversaires."),
        o("Écarter toute réponse polémique d'al-Ījī sans la lire.", "Il faut la lire en distinguant ce qui établit et ce qui affaiblit seulement."),
        o("Se borner à la position de l'école de Bagdad.", "La thèse met plutôt en avant l'école de Bassora, plus répandue et plus visée par al-Ījī."),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["sources"],
      type: "qcm",
      question: "Quel est le titre exact du livre d'Ali-Reza Bhojani (Routledge, 2015), que la source traduit à tort « Moral Relationism and Sharīʿa » ?",
      options: [
        o("*Moral Rationalism and Sharīʿa: Independent Rationality in Modern Shīʿī Uṣūl al-Fiqh*.", "Il s'agit de rationalisme moral, non de relationisme, et de la théorie du droit chiite.", true),
        o("*Moral Relativism and Sharīʿa*.", "Le mot « relativism » est aussi une erreur."),
        o("*Divine Command Theory in Arabo-Islamic Thought*.", "C'est le titre de Mariam al-Attar."),
        o("*Islamic Rationalism: The Ethics of ʿAbd al-Jabbār*.", "C'est le titre de Hourani (1971)."),
      ],
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["revisions", "fakhry-hourani"],
      type: "vraifaux",
      affirmation: "Selon Makdod, la lecture de Fakhry, Hourani et Ormsby, qui fait dépendre les ashʿarites uniquement du commandement divin pour connaître ḥusn et qubḥ, est trop absolue car elle confond les trois sens du mot.",
      juste: true,
      pourquoi: "Pour les deux premiers sens (perfection, convenance), les deux camps reconnaissent le rôle de la raison ; la négation ashʿarite ne porte que sur le troisième, celui du mérite de louange et de châtiment.",
    },
    {
      id: "e35",
      niveau: 5,
      notions: ["mawaqif", "iji"],
      type: "nombre",
      question: "Al-Ījī est mort en 756 de l'hégire et al-Jurjānī en 816. Combien d'années hégiriennes les séparent-elles ?",
      reponse: 60,
      pourquoi: "816 − 756 = 60. Al-Jurjānī, qui commente les Mawāqif, vit une génération après son maître, ce qui est compatible avec une filiation par al-Kirmānī.",
    },
    {
      id: "e36",
      niveau: 5,
      notions: ["these", "ecoles", "etiquettes"],
      type: "qcm",
      question: "Quelle formule résume le mieux la position ashʿarite sur le bien ?",
      options: [
        o("Ḥusn et qubḥ reposent sur les injonctions divines : le troisième sens est constitué par la Loi.", "C'est la thèse ashʿarite, appelée volontarisme ou subjectivisme théiste.", true),
        o("Ḥusn et qubḥ sont des propriétés nécessaires que Dieu lui-même ne peut changer.", "C'est la thèse muʿtazilite."),
        o("Ḥusn et qubḥ n'ont aucun sens.", "Aucune des deux écoles ne le soutient."),
        o("Ḥusn et qubḥ sont connus par la seule expérience sociale.", "Ce n'est la position ni d'une école ni de l'autre."),
      ],
    },
  ],
};
