import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const tempsPlatonicienRazi: Chapitre = {
  id: "temps-platonicien-razi",
  titre: "Le compte platonicien du temps chez Rāzī",
  resume:
    "Qu'est-ce que le temps ? Le parcours de Fakhr al-Dīn al-Rāzī, de l'aporie à la thèse platonicienne : les six théories de la quiddité du temps, la critique du temps comme mesure du mouvement, la durée immuable (mudda, dahr) qui subsiste par elle-même, le maintenant fluide qui produit le temps, le vocabulaire zamān, dahr, sarmad, azal, la différence entre la durée et Dieu (unicité du Nécessaire) et la création du temps.",
  notions: [
    { id: "parcours", nom: "Rāzī et ses œuvres : l'aporie des Mabāḥith et du Mulakhkhaṣ, l'adoption dans les Maṭālib, la création dans le Tafsīr" },
    { id: "theories", nom: "Les six théories de la quiddité du temps et la division substance, accident, mouvement" },
    { id: "relation", nom: "L'avant et l'après comme simples considérations (iʿtibār) : le repli du Mulakhkhaṣ" },
    { id: "persistance", nom: "La critique d'Abū l-Barakāt : la persistance de chaque chose et les temps simultanés" },
    { id: "elimination", nom: "Les temps simultanés, la régression et l'argument par élimination contre le temps accident du mouvement" },
    { id: "etalon", nom: "La réponse d'Avicenne (un mouvement-étalon) et la réplique de Rāzī (grandeur et mesure)" },
    { id: "priorite", nom: "La priorité du temps sur le mouvement : la maison sombre, thèse faible et thèse forte" },
    { id: "platon", nom: "La durée substance autosubsistante : Platon, Galien, temps absolu et temps mesuré, durée et temps" },
    { id: "flux", nom: "L'objection du flux, le dilemme du Mulakhkhaṣ, le changement relationnel" },
    { id: "vocabulaire", nom: "Zamān, dahr, sarmad, azal, mudda ; sempiternité, aevum, éternité" },
    { id: "relations-avicenne", nom: "Dahr, zamān et sarmad comme relations chez Avicenne et le dilemme de Rāzī" },
    { id: "maintenant", nom: "Le maintenant : diviseur ou réel, fluide et autosubsistant ; le modèle final" },
    { id: "dieu", nom: "Durée et Dieu : l'unicité du Nécessaire, les deux groupes, le syllogisme de Rāzī" },
    { id: "creation", nom: "La création du temps : durée contingente en soi, nécessaire par un autre ; Coran 1:2" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "contexte",
      titre: "Contexte et œuvres",
      blocs: [
        {
          b: "p",
          t: "Les deux chapitres précédents de ce cours demandaient si le temps existe et comment on le sait. Celui-ci pose la question suivante, qu'Aristote et Avicenne posent après la première : **qu'est-ce que le temps ?** Fakhr al-Dīn al-Rāzī y répond, au fil de sa carrière, par un revirement remarquable : il commence par ne pas savoir, il se replie sur une thèse minimale, puis il adopte, dans ses œuvres tardives, la thèse qu'il attribue à Platon : le temps est une durée qui subsiste par elle-même, antérieure aux choses qui changent. Ce chapitre suit l'étude d'Adamson et Lammer sur cette évolution.",
        },
        {
          b: "histoire",
          titre: "Les ashʿarites devant la philosophie d'Avicenne",
          t: [
            "Avicenne (Ibn Sīnā, 980-1037) a donné à la philosophie en arabe son système le plus influent. Les théologiens ashʿarites lui ont répondu de deux manières. Ils ont d'abord réfuté ses thèses théologiques, que le *Tahāfut al-falāsifa* d'al-Ghazālī (1058-1111) a rendues célèbres : un Dieu lié nécessairement au monde, donc un monde éternel ; une connaissance divine seulement universelle des êtres particuliers ; l'impossibilité des miracles. Leur critique est prolongée par le maître d'al-Ghazālī, al-Juwaynī (1028-1085), et par al-Shahrastānī (vers 1086-1153), auteur de la *Muṣāraʿat al-falāsifa* (« Lutte avec le philosophe »).",
            "Ils ont ensuite discuté la physique d'Avicenne pour elle-même, et ils ont accepté sa logique, à la suite d'al-Ghazālī. Fakhr al-Dīn al-Rāzī (1149-1210), né à Rayy et mort à Hérat, est le grand représentant de cette double attitude : on l'a appelé le plus grand ashʿarite avicennisant. Sa discussion du temps relève de la seconde manière : il ne réfute pas Avicenne au nom du dogme, il examine ses arguments un à un.",
          ],
        },
        {
          b: "p",
          t: "Le temps est pourtant une question qui touche la théologie. Si le temps existe indépendamment du monde, que devient la création ? Si une durée sans commencement précède le monde, que devient l'unicité de Dieu, seul éternel ? Ces deux questions, laissées de côté par la seule physique, structurent la seconde moitié du chapitre (sections « Durée et Dieu » et « Création du temps »). L'éternité ou le commencement du monde sont traités dans « Création du monde : ḥudūth et qidam » ; on n'y revient ici que par le temps.",
        },
        { b: "h", t: "Les œuvres de Rāzī utilisées" },
        {
          b: "cartes",
          items: [
            { titre: "al-Mabāḥith al-mashriqiyya", t: "« Les Recherches orientales » : somme systématique de philosophie, œuvre de jeunesse. Elle compile beaucoup de matériaux d'Avicenne." },
            { titre: "al-Mulakhkhaṣ fī l-ḥikma", t: "« Le Résumé en philosophie » : autre somme précoce, qui rejette toutes les théories du temps qu'elle passe en revue." },
            { titre: "Sharḥ al-Ishārāt wa-l-tanbīhāt et Sharḥ ʿUyūn al-ḥikma", t: "Les commentaires des *Indications et Admonitions* et des *Sources de la sagesse* d'Avicenne. Ils sont de la même période que les Maṭālib et en reproduisent parfois des passages mot pour mot." },
            { titre: "al-Maṭālib al-ʿāliya min al-ʿilm al-ilāhī", t: "« Les Hautes Recherches de science divine » : œuvre mûre, où Rāzī adopte la thèse platonicienne sur le temps." },
            { titre: "al-Tafsīr al-kabīr (Mafātīḥ al-ghayb)", t: "Le Grand Commentaire du Coran : Rāzī y dit que Dieu est le Seigneur et le créateur du lieu et du temps." },
          ],
        },
        {
          b: "rem",
          titre: "L'ordre de composition est discuté",
          t: "Zarkān et Griffel placent le commentaire des *Sources de la sagesse* avant les Maṭālib, Shihadeh et Altaş après ; Rāzī renvoie lui-même d'une œuvre à l'autre pour des discussions parallèles. On ne peut donc pas lire ses livres comme une suite parfaitement datée. Mais la différence entre les deux sommes précoces et les œuvres tardives est assez nette pour porter l'histoire racontée ici.",
        },
        { b: "h", t: "Trois étapes" },
        {
          b: "p",
          t: "Il serait faux de dire que Rāzī est passé d'Aristote à Platon, comme on change de camp. La thèse de lecture des auteurs est plus fine : il a toujours vu les défauts de la définition du temps comme mesure du mouvement, et toujours penché pour l'idée qu'il attribue à Platon ; ses premières œuvres ne la soutiennent pas, parce qu'elle souffre d'objections que ses œuvres tardives parviennent à surmonter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'aporie (Mabāḥith)", t: "Rāzī prévient qu'il n'a pas encore atteint la vérité sur le temps : le lecteur ne doit attendre qu'un examen exhaustif des opinions. Il reprend, pour l'essentiel, la division d'Avicenne." },
            { titre: "2. Le repli (Mulakhkhaṣ)", t: "Rāzī rejette toutes les options et se replie sur une conclusion prudente : le temps n'est rien de plus que l'avant, l'après et le simultané des choses qui adviennent, relations posées par la considération de l'esprit." },
            { titre: "3. L'adoption et la création (Maṭālib, Tafsīr)", t: "Le temps est une durée substantielle, immuable en elle-même, contingente en soi et créée par Dieu, qui sert de cadre aux choses changeantes. Le maintenant fluide la complète." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le chapitre porte sur la quiddité (māhiyya) du temps : ce qu'il est, non s'il existe.",
            "Rāzī, théologien ashʿarite, discute la physique d'Avicenne pour elle-même ; il passe de l'aporie (Mabāḥith) au repli relationnel (Mulakhkhaṣ), puis à la thèse platonicienne (Maṭālib) et à la création du temps (Tafsīr).",
            "Dates à retenir : Avicenne 980-1037 ; al-Ghazālī 1058-1111 ; Rāzī 1149-1210.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "theories",
      titre: "Théories de la quiddité du temps",
      blocs: [
        {
          b: "p",
          t: "Avant de choisir, Rāzī dresse la carte des réponses possibles. La carte des Maṭālib compte six théories. Pour les lire, trois étiquettes suffisent : **platonicien** (le temps est indépendant des choses qui changent, c'est une substance), **aristotélicien-avicennien** (le temps est lié au mouvement, en particulier à celui de la sphère extrême) et la thèse intermédiaire de la **simple stipulation**, qui fait du temps un repère posé par convention.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Aristote, Fārābī, Avicenne", t: "Le temps est la grandeur (miqdār) du mouvement de la plus grande sphère. Il survient à ce mouvement privilégié." },
            { titre: "(b) Abū l-Barakāt al-Baghdādī", t: "Le temps est la grandeur de l'extension (imtidād) de l'existence, c'est-à-dire de la persistance de chaque chose. Il survient à chaque chose qui dure." },
            { titre: "(c) Le mouvement lui-même", t: "Le temps est le mouvement de la grande sphère, et non sa grandeur." },
            { titre: "(d) Al-Jubbāʾī", t: "Le temps n'est qu'une pure stipulation (mujarrad al-tawqīt) : un moment posé pour coordonner deux événements. Voir « L'existence du temps selon Rāzī : les preuves et leur critique »." },
            { titre: "(e) Le maintenant en mouvement", t: "Le maintenant (al-ān) engendre le temps en s'écoulant, comme un point engendre une ligne. Voir la section « Le maintenant »." },
            { titre: "(f) La substance éternelle", t: "Le temps est une substance éternelle, nécessaire d'existence selon ses tenants, indépendante de la sphère et du mouvement, que la sphère se contente de mesurer. C'est la thèse que Rāzī retiendra." },
          ],
        },
        {
          b: "p",
          t: "Les théories (a) et (c) donnent un statut privilégié à la sphère extérieure ; (b) fait dépendre le temps de la persistance de chaque chose ; (d) le réduit à une convention ; (e) le tire du flux du maintenant ; (f) en fait un être subsistant. C'est le degré et la forme de **dépendance** du temps qui distinguent les six candidates : dépendance d'un mouvement privilégié, de chaque durée, de rien du tout, ou de nous seuls.",
        },
        { b: "h", t: "Aristote, Alexandre et la sphère" },
        {
          b: "def",
          titre: "le temps selon Aristote : nombre du mouvement",
          t: [
            "Dans la *Physique* (IV, 11), Aristote définit le temps comme le **nombre** (*arithmos*) du mouvement selon l'avant et l'après. Les traductions arabes rendent souvent le mot par *miqdār*, qui signifie plutôt « grandeur » que « mesure » : le choix du mot a des conséquences (voir plus bas la distinction entre grandeur et mesure).",
            "Plus loin (IV, 14, 223b18-23), Aristote remarque que seul le mouvement circulaire régulier, la locomotion de la sphère, est uniforme : il est donc avant tout la mesure des autres mouvements, car son nombre est le mieux connu. Il ajoute que, pour cette raison, on tient le temps pour le mouvement de la sphère, parce que les autres mouvements sont mesurés par celui-là, et le temps par ce mouvement.",
          ],
        },
        {
          b: "p",
          t: "Le texte oscille donc entre deux lectures, qu'Aristote lui-même présente prudemment (le temps *semble* être le mouvement de la sphère) : le temps est le mouvement de la sphère, ou il en est la grandeur. Les théories (c) et (a) de Rāzī sont ces deux façons de comprendre ce passage. Sa classification est donc fondée, même si le résumé usuel d'Aristote (« nombre du mouvement » sans plus) ne la laisse pas attendre.",
        },
        {
          b: "histoire",
          titre: "Alexandre d'Aphrodise et la plus petite unité",
          t: [
            "Alexandre d'Aphrodise (actif vers 200) a écrit un traité *Sur le temps*, perdu en grec et conservé en arabe et en latin médiéval (édition arabe de ʿAbd al-Raḥmān Badawī ; traduction anglaise de Robert Sharples, *Phronesis* 27, 1982). Il commence par rejeter l'identification du temps aux mouvements de la sphère, que son commentaire perdu de la *Physique* attribuait à Platon, d'après Simplicius.",
            "Quand il expose sa propre vue, il définit le temps comme le nombre du mouvement de la sphère, parce qu'aucun mouvement n'est plus rapide. Son raisonnement : on mesure toujours par plus petit que ce qu'on mesure, une pluralité par l'unité ; le mouvement le plus rapide donne donc la plus petite unité de temps, et la meilleure mesure des autres mouvements. Alexandre connaît aussi l'objection des temps multiples : il y a plusieurs sphères, mais pas plusieurs temps simultanés. La théorie de la sphère extrême, abordée sous l'angle de la théorie rivale dans « L'existence du temps selon Rāzī : sceptiques et évidence », trouve ici sa source.",
          ],
        },
        { b: "h", t: "La division de départ" },
        {
          b: "p",
          t: "Les Mabāḥith et le Mulakhkhaṣ ordonnent les théories par une **division dichotomique** (*taqsīm*), à la manière de la logique arabe : on découpe l'ensemble des possibilités, on les examine l'une après l'autre. Le temps est, selon eux :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "une substance incorporelle ;",
            "une substance corporelle (le corps de la sphère céleste, à l'opposé de son mouvement) ;",
            "un accident qui est le mouvement lui-même ;",
            "un accident autre que le mouvement.",
          ],
        },
        {
          b: "p",
          t: "La division est exhaustive : substance ou accident ; si substance, incorporelle ou corporelle ; si accident, mouvement ou autre chose. La théorie (c) tombe dans la troisième branche, la théorie (a) dans la quatrième. Les théories (b) et (d) n'y entreraient que si on les rangeait dans la quatrième, ce que Rāzī ne fait pas ; la théorie (f) n'y figure pas comme option sur l'essence dans les premiers livres. Les Maṭālib, eux, omettent la deuxième branche (le temps comme corps de la sphère).",
        },
        {
          b: "p",
          t: "Dans les Mabāḥith, Rāzī subdivise la quatrième branche : (iv-1) le temps est la grandeur du mouvement, thèse du « Maître » (Avicenne) ; (iv-2) le temps est ce dont une partie est avant et une autre après, ce qui permet de dire d'une chose qu'elle est avant, après ou simultanée à une autre. La seconde vient aussi d'Avicenne, sans être attribuée. Rāzī ne dit pas s'il y voit deux aspects compatibles, comme Avicenne, ou deux conceptions rivales. La seconde fait du temps ce qui rend vrais les énoncés d'antériorité, de postériorité et de simultanéité ; c'est le thème de la « méthode de la précédence » étudiée dans « L'existence du temps selon Rāzī : les preuves et leur critique », et il rejoint, du côté de la logique, la série B de McTaggart (voir « Le temps en logique »).",
        },
        { b: "h", t: "De l'aporie au repli" },
        {
          b: "p",
          t: "Dans les Mabāḥith, Rāzī écarte les trois premières branches et déclare, à propos de la quatrième, qu'elle est « la vérité » ; mais cette approbation n'est qu'une citation proche d'Avicenne, que la compilation des matériaux d'Avicenne a laissée telle quelle, et elle contredit son avertissement : il ne connaît pas encore la vérité sur le temps. Le Mulakhkhaṣ va plus loin. Il attribue la quatrième branche à « Aristote et certains contemporains », non à Avicenne, et la rejette comme les autres : il rejette directement (iv-1), tandis qu'il exprime des doutes sur (iv-2) dès sa discussion de l'existence du temps. Le commentaire des *Indications* contient déjà la même critique : Rāzī y reproche à Avicenne la manière dont il tire l'existence du temps de la nécessité d'expliquer l'avant et l'après des choses qui adviennent, et il dit avoir de « fortes réserves » (*ishkālāt qawiyya*) contre la thèse que le temps soit un accident du mouvement, renvoyant au Mulakhkhaṣ.",
        },
        {
          b: "def",
          titre: "iʿtibār, considération de l'esprit",
          t: "Un être **iʿtibārī** n'existe que par la considération (*iʿtibār*) qu'en fait l'esprit : c'est un être de raison, qui n'est pas posé dans les choses mêmes. L'avant et l'après, selon la conclusion du Mulakhkhaṣ, sont de tels êtres.",
        },
        {
          b: "p",
          t: "Voici la conclusion du Mulakhkhaṣ, que Rāzī donne comme le simple résumé de ce qu'il pense du temps : il n'y a peut-être, dit-il, rien de plus à dire que ceci : le temps n'a pas d'autre sens que l'occurrence de certaines choses qui adviennent avec d'autres, avant elles ou après elles. L'antériorité et la postériorité sont des « considérations ». Aucun des quatre candidats n'ayant résisté, Rāzī se retire sur la position minimale : le temps, quoi qu'il soit, est vécu dans l'esprit comme la source de l'avant et de l'après des choses temporelles.",
        },
        {
          b: "rem",
          titre: "Un relationnisme proche de la série B",
          t: "La thèse est une forme de **relationnisme** : le temps se réduit aux relations d'avant, d'après et de simultanéité entre événements, sans « maintenant » privilégié. Elle est voisine de la série B de McTaggart, sans lui être identique : Rāzī ajoute que ces relations sont des êtres de raison, ce que la théorie de la série B ne dit pas par elle-même. Pour la série B, voir le chapitre « Le temps en logique » (logique « Logiques temporelles »).",
        },
        {
          b: "p",
          t: "Les Maṭālib, enfin, passent en revue les mêmes options et approuvent (f), qu'ils combinent avec le maintenant fluide de (e) pour expliquer que nous éprouvions le temps comme un écoulement. Toute la suite du chapitre en détaille les étapes.",
        },
        {
          b: "retenir",
          t: [
            "Six théories : (a) grandeur du mouvement de la sphère, (b) grandeur de la persistance (Abū l-Barakāt), (c) mouvement de la sphère, (d) stipulation (al-Jubbāʾī), (e) maintenant fluide, (f) substance éternelle.",
            "Aristote (*Physique*, IV, 11 et 14) oscille entre « le temps est le nombre du mouvement » et « le temps est le mouvement de la sphère » ; Alexandre d'Aphrodise choisit la sphère parce qu'elle est la plus rapide.",
            "Division des Mabāḥith et du Mulakhkhaṣ : substance incorporelle, substance corporelle, accident qui est le mouvement, accident autre ; Rāzī les rejette tour à tour dans le Mulakhkhaṣ et conclut que l'avant et l'après sont des considérations.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "critique",
      titre: "Critique de la mesure du mouvement",
      blocs: [
        {
          b: "p",
          t: "Les Maṭālib donnent quinze arguments contre la thèse aristotélicienne ; le Mulakhkhaṣ en donne huit, tous repris dans la liste des Maṭālib (volume V, p. 52-67). La source n'en analyse que quelques-uns : l'analyse complète est dans les Maṭālib. Voici les principaux, dans l'ordre où ils se construisent. Les plus forts portent sur une même difficulté : si le temps *survient* à du mouvement, il survient à chaque mouvement, et il y a alors plusieurs temps à la fois.",
        },
        { b: "h", t: "Contre Abū l-Barakāt : la persistance de chaque chose" },
        {
          b: "p",
          t: "L'argument contre (b) est expédié en quelques lignes (*Maṭālib*, V, p. 75), parce que Rāzī a déjà posé ce qu'il tient pour une objection dévastatrice contre toute théorie qui fait dépendre le temps d'un phénomène à instances multiples. Pour Abū l-Barakāt, le temps est la grandeur de l'**extension** (imtidād) de l'existence d'une chose, c'est-à-dire de sa **persistance** (baqāʾ, istimrār, dawām).",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "L'argument de la persistance. $p$ : « le temps est la grandeur de la persistance de chaque chose » ; $q$ : « il y a plusieurs temps simultanés et distincts ». Rāzī établit $p → q$ par trois prémisses : la persistance de chaque chose lui appartient en propre et n'est pas celle d'une autre ; chaque heure contient la persistance de multiples choses ; donc chaque heure contient autant de temps que de choses qui y persistent. Puis il pose que $q$ est absurde. C'est un modus tollens.",
        },
        {
          b: "ex",
          titre: "« Vous et moi »",
          t: "Si nous existons tous deux en ce moment, il y aurait un temps qui mesure la durée de votre existence et un autre qui mesure la durée de la mienne. Ces deux temps seraient différents, et pourtant simultanés : absurde. Le temps ne se laisse donc pas définir comme la mesure de la persistance individuelle des choses.",
        },
        {
          b: "histoire",
          titre: "La durée comme extension, une idée ancienne",
          t: "L'idée n'est pas neuve. Alexandre d'Aphrodise parle du temps comme d'une durée (*mudda*) ; Yaḥyā b. ʿAdī (mort en 974) traduit la durée par *imtidād* ; Avicenne dit que le temps indique la taille temporelle d'un mouvement, de son premier à son dernier moment ; Abū l-Barakāt en fait sa thèse. Rāzī retourne contre la tradition aristotélicienne arabe une notion qui en vient.",
        },
        { b: "h", t: "La régression des temps simultanés" },
        {
          b: "p",
          t: "Rāzī ajoute à l'absurdité des temps simultanés une raison de plus : elle mène à une **régression à l'infini**. Si deux temps t1 et t2 sont simultanés, parce qu'ils reposent sur deux mouvements ou deux existants simultanés, il faut un troisième temps t3 qui les englobe (*muḥīṭ*) et rende compte de leur simultanéité ; puis un quatrième t4 pour les trois, et ainsi de suite.",
        },
        {
          b: "p",
          t: "Les théories aristotéliciennes ont le même problème que celle d'Abū l-Barakāt, car deux mouvements distincts peuvent coexister : y aurait-il un temps de la sphère et un temps de la marche d'un homme ? On y échappe en choisissant une seule entité ou un seul événement comme base du temps : c'est le pas que font (a) et (c), qui lient le temps au seul mouvement de la sphère extrême. Rāzī répondra que tout mouvement, comme tel, exige le temps, de sorte que le privilège donné à la sphère ne tient pas (voir plus bas).",
        },
        { b: "h", t: "Le premier argument contre Aristote : l'élimination" },
        {
          b: "p",
          t: "Le premier des quinze arguments (*Maṭālib*, V, p. 52-57) part de ceci : un mouvement n'existe pas tout entier à la fois, il est le passage d'un état à un autre, et il exige donc du temps. Reste à savoir comment le temps dépend de lui. Trois possibilités : (1) il y a un temps pour chaque mouvement particulier ; (2) il y a un même temps pour tous les mouvements ; (3) aucun temps ne vient du mouvement.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q ∨ r", "¬p", "¬q"],
          conclusion: "r",
          legende: "Le syllogisme disjonctif de Rāzī. $p$ : « un temps pour chaque mouvement » ; $q$ : « un même temps pour tous les mouvements, comme accident de ceux-ci » ; $r$ : « le temps ne dépend pas du mouvement ». $¬p$ : plusieurs temps simultanés sont absurdes. $¬q$ : un accident ne peut appartenir à plusieurs sujets à la fois. La forme est valide ; la force de l'argument tient à l'exhaustivité de la disjonction, qui est supposée.",
        },
        {
          b: "rem",
          titre: "Un second argument contre l'accident unique",
          t: "Si le temps survenait à plusieurs mouvements à la fois, supposons qu'un des mouvements n'existe plus et qu'un autre existe encore : le temps n'existerait ni n'existerait pas, tout en étant un. La situation est contradictoire. Cet argument, présenté en note par les auteurs, appuie le rejet de (2).",
        },
        {
          b: "p",
          t: "Il faut distinguer deux forces dans la prémisse de départ. Dans sa **version faible**, le mouvement *exige qu'on pose* le temps : on ne peut pas penser un mouvement sans penser du temps. Dans sa **version forte**, le temps est **métaphysiquement antérieur** au mouvement : celui-ci dépend de celui-là pour réaliser son essence. L'argument d'élimination n'a besoin que de la version faible ; la version forte sera la thèse finale de Rāzī (« le mouvement, pour réaliser son essence, dépend du temps », *Maṭālib*, V, p. 45).",
        },
        { b: "h", t: "La réponse d'Avicenne : un seul mouvement-étalon" },
        {
          b: "p",
          t: "La branche (2) est exactement la voie d'Avicenne (*Shifāʾ*, *Physique*, II, 13, § 2-3). Pour lui, le temps ne dépend pas des mouvements qui commencent et finissent, mais d'un **seul mouvement éternel**, celui de la sphère. Les autres mouvements reçoivent leur durée en étant comparés aux parties de ce mouvement, qui produit le temps par son mouvement même. L'analogie d'Avicenne : la grandeur qui existe dans un corps mesure ce corps et ce qui lui est juxtaposé.",
        },
        {
          b: "p",
          t: "Rāzī résume la thèse en la trouvant inutilement longue (*Maṭālib*, V, p. 55) : pourquoi Avicenne ne dit-il pas simplement que le temps est la grandeur d'un mouvement déterminé, celui de la sphère, et que les autres mouvements sont mesurés par la médiation de celui-ci ? La thèse revient bien à poser un seul mouvement-étalon, et Rāzī la juge cohérente.",
        },
        {
          b: "ex",
          titre: "l'étalon du mètre",
          t: "Les longueurs se définissent par comparaison à un prototype unique. Le prototype international du mètre, barre de platine iridié conservée à Sèvres, a défini le mètre à partir de 1889 ; une radiation du krypton 86 l'a remplacé en 1960 ; depuis 1983, le mètre est défini par la vitesse de la lumière. Dans l'analogie d'Avicenne, la sphère céleste serait l'étalon du temps. Rāzī emploie une image plus simple, un morceau de bois (*Sharḥ ʿUyūn al-ḥikma*, II, 8). L'analogie est proposée par les auteurs ; elle éclaire la position d'Avicenne sans lui être attribuée.",
        },
        { b: "h", t: "La réplique : tout mouvement exige du temps" },
        {
          b: "def",
          titre: "miqdār : grandeur et mesure",
          t: [
            "**Miqdār** (pluriel *maqādīr*) signifie chez Avicenne une **grandeur**, ce qui peut être mesuré, dans la catégorie de la quantité (*kamm*) : un corps a un volume de trois mètres cubes, un voyage dure deux jours. Il ne faut pas le traduire seulement par « mesure ».",
            "La **mesure**, elle, est l'unité par laquelle on mesure (le mètre, l'heure). Distinguer les deux est nécessaire pour suivre le débat : quand Rāzī dit que le temps ne peut pas être la miqdār de chaque mouvement, il parle de la grandeur propre à chaque mouvement ; la mesure d'étalon est un autre propos.",
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le besoin de temps tient à la nature de tout mouvement, passage d'un état à un autre",
            "Ce besoin est présent en tout mouvement",
            "Conclusion : Le temps appartient à tous les mouvements, non à un seul.",
          ],
        },
        {
          b: "p",
          t: "L'objection de Rāzī à Avicenne. L'analogie : tout corps étendu demande une longueur, quel que soit l'étalon choisi. Le mouvement de la sphère ne peut donc pas être seul à avoir un temps.",
        },
        {
          b: "p",
          t: "Avicenne peut répondre par la causalité cosmique : sans le mouvement de la sphère, aucun autre mouvement n'existerait ; la sphère produit donc les autres temps en produisant les autres mouvements. Rāzī a une réponse possible, que les auteurs construisent à partir de l'analogie du prototype : le prototype ne produit pas la longueur, il fixe l'unité. La longueur du bâton existe réellement comme accident du bâton ; la démarcation en mètres n'existe que dans l'esprit. De même, le temps qu'exige un voyage n'est pas produit par le mouvement céleste, qui ne fait que faciliter la mesure.",
        },
        {
          b: "p",
          t: "Rāzī ne s'en tient pas là et change d'argument. Son second argument se construit par une chaîne d'identifications, puis une appartenance propre :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le temps est la grandeur d'un mouvement, il est la grandeur de l'extension de ce mouvement.",
            "L'extension d'un mouvement est sa persistance (baqāʾ, istimrār, dawām).",
            "La persistance d'une chose lui appartient, et à rien d'autre.",
            "La grandeur d'une persistance lui appartient comme l'une de ses qualités (kayfiyyāt).",
            "Donc le temps appartient à chaque mouvement, et non à un autre.",
          ],
        },
        {
          b: "p",
          t: "L'argument est fort parce qu'il s'appuie sur des engagements que l'adversaire accepte : un attribut appartient à son sujet. Même si la sphère cause les autres mouvements, la persistance de chacun lui est propre. On retombe alors sur la conclusion déjà établie contre Abū l-Barakāt : si le temps est une grandeur propre à chaque persistance, il y a autant de temps que de choses, donc de multiples temps simultanés. Les prémisses 3 et 4 sont des thèses sur l'appartenance des accidents ; elles portent la force de l'argument.",
        },
        {
          b: "p",
          t: "Reste l'échappatoire de l'adversaire : le temps ne serait pas la grandeur de la persistance de chaque mouvement, mais **ce qui est nécessaire** à cette mesure. Rāzī répond par un dilemme :",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "Le dilemme de l'échappatoire. $p$ : « le temps est la mesure de la persistance » ; $q$ : « le temps est seulement la condition de la mesure » ; $r$ : « plusieurs temps simultanés (absurde) » ; $s$ : « le temps est identifié à Dieu (absurde) ». Dans le premier cas on retombe sur les temps simultanés ; dans le second, on abandonne la définition, et ce qui est nécessaire à l'occurrence de mouvements contingents est ce qui les rend nécessaires, c'est-à-dire, chez Avicenne, le Nécessaire par soi : Dieu. Le temps serait alors Dieu.",
        },
        {
          b: "p",
          t: "Le bilan est net : une définition qui fait survenir le temps au mouvement fait qu'il survient à chaque mouvement. L'issue est d'**inverser la dépendance** : ce n'est pas le temps qui dépend du mouvement, c'est le mouvement qui dépend du temps (*Maṭālib*, V, p. 45).",
        },
        { b: "h", t: "La priorité du temps sur le mouvement : la maison sombre" },
        {
          b: "p",
          t: "Le Mulakhkhaṣ ajoute à l'argument métaphysique un argument épistémique : l'expérience de pensée de la maison sombre. La thèse adverse est que nous avons conscience du temps parce que nous avons conscience du mouvement ; le dormeur, qui n'a conscience ni de l'un ni de l'autre, en serait la preuve. L'expérience elle-même, d'origine probablement d'Abū Bakr al-Rāzī, est exposée dans « L'existence du temps selon Rāzī : sceptiques et évidence » ; voici ce que Rāzī en tire pour la quiddité.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le sommeil bloque la conscience du mouvement et celle du temps ensemble : il ne prouve rien sur leur dépendance.",
            "À l'inverse, la personne assise dans une maison sombre, sans conscience du mouvement, est consciente du temps.",
            "Supposons que tous les mouvements cessent : la cessation est posée comme venant après leur existence, et cette postériorité est temporelle.",
            "L'esprit ne peut donc s'empêcher de concevoir le temps, même en supposant l'absence de tout mouvement.",
            "Donc la conscience du mouvement présuppose celle du temps, et non l'inverse.",
          ],
        },
        {
          b: "p",
          t: "La thèse générale que cette expérience soutient, répétée dans le Mulakhkhaṣ, les Maṭālib et le commentaire des *Sources de la sagesse*, est la **priorité épistémique** du temps sur le mouvement : toute conscience du mouvement présuppose une conscience du temps. Elle appuie la priorité ontologique de la version forte. Une nuance toutefois : l'expérience montre que le temps est *conçu* indépendamment du mouvement ; elle ne prouve pas à elle seule qu'il existe hors de l'esprit.",
        },
        {
          b: "retenir",
          t: [
            "Contre Abū l-Barakāt : si le temps mesurait la persistance de chaque chose, il y aurait autant de temps que de choses ; or des temps simultanés distincts sont absurdes, et mènent à une régression (un temps englobant, puis un autre).",
            "Contre Aristote : élimination (un temps par mouvement, un temps pour tous, aucun) ; Avicenne répond par un mouvement-étalon unique ; Rāzī réplique que tout mouvement exige du temps et que la persistance de chacun lui est propre.",
            "L'issue : inverser la dépendance. Thèse faible (le mouvement exige qu'on pose le temps), thèse forte (le temps est antérieur au mouvement) ; la maison sombre soutient la priorité épistémique.",
            "Miqdār veut dire grandeur, non seulement mesure : ne pas confondre ce qui se mesure avec l'unité qui sert à mesurer.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "duree",
      titre: "La durée autosubsistante (Timée)",
      blocs: [
        {
          b: "p",
          t: "Dans les Maṭālib, Rāzī déclare que la théorie (f) est « le plus convaincant » de ce qui a été dit sur la quiddité du temps et sa réalité (V, p. 76-77). Le temps est « une substance subsistant par elle-même et indépendante par elle-même » (*jawhar qāʾim bi-nafsihi wa-mustaqill bi-dhātihi*). Il donne un nom à la théorie : c'est l'œuvre de « l'Imām Platon », et il préfère « le Platon divin » à « l'Aristote logicien ». Il tient aussi Platon pour plus convaincant sur le lieu (voir « Le lieu selon Rāzī : les théories et leur défense »). Il confirme cette préférence tardive dans le commentaire des *Sources de la sagesse*, où il reprend la même tripartition que dans les Maṭālib.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Faire dépendre le temps d'un phénomène à instances multiples est absurde (temps simultanés multiples)",
            "Le mouvement présuppose le temps",
            "Le temps ne peut être l'accident d'un sujet, sinon il y aurait un temps par sujet",
            "Conclusion : Le temps est une substance indépendante.",
          ],
        },
        {
          b: "p",
          t: "Le raisonnement qui mène à (f). Il s'oppose à Avicenne, pour qui le temps n'est pas « quelque chose subsistant en soi » : « s'il n'y a ni mouvement ni changement, il n'y a pas de temps » (*Shifāʾ*, *Physique*, II, 11, § 6).",
        },
        {
          b: "def",
          titre: "la durée selon (f)",
          t: "Selon les tenants de (f), la durée est un être indépendant, ni produit ni affecté par le mouvement. La sphère n'en est que l'horloge, comme l'horloge à eau (*finjāna*) mesure les parties du jour et de la nuit sans produire la durée qu'elle partage. Le mouvement n'agit que sur la **mesure** (*taqdīr*) et la **délimitation** (*taḥdīd*) de la durée ; il le fait par le mouvement céleste, le plus rapide et le moins variable. Le même être est appelé *zamān* quand des mouvements se produisent en lui, *dahr* quand il est considéré sans mouvement.",
        },
        {
          b: "p",
          t: "C'est la thèse finale des Maṭālib (V, p. 103-107) : le mouvement de la sphère **mesure** la durée, il ne la **produit** pas. Rāzī garde une concession à l'aristotélisme : le mouvement le plus rapide et le plus régulier est le meilleur étalon. Un bref rappel sur Abū Bakr al-Rāzī, déjà étudié dans « L'existence du temps selon Rāzī : sceptiques et évidence » : il tient le temps absolu pour évident et pour substance. Fakhr al-Dīn dissocie ces deux affirmations : il ne soutient pas l'évidence épistémique, qu'il présente comme une série de considérations, mais il accepte l'autosubsistance.",
        },
        { b: "h", t: "Pourquoi Platon ?" },
        {
          b: "p",
          t: "Le rapprochement n'est pas évident. Dans le *Timée* (37d-e), le Démiurge crée le temps, « image mobile de l'éternité », en ordonnant le monde ; avant les cieux, il n'y avait ni jours, ni nuits, ni mois, ni années. Peu après (38c), les corps célestes sont formés « afin que le temps soit engendré ». Mais le dialogue montre aussi, avant la mise en ordre du monde, une masse visible qui se meut sans ordre (30a) : une lecture non scandaleuse y voit une extension temporelle qui précède le temps ordonné par les cieux, ce qui rend plausible la lecture de Rāzī.",
        },
        {
          b: "histoire",
          titre: "La réception arabe du Timée",
          t: "La source arabe est la paraphrase du *Timée* par Galien, seule version connue du dialogue en arabe. Nombre de sources arabes attribuent à Galien lui-même l'autosubsistance et l'évidence du temps ; Abū Bakr al-Rāzī (mort vers 925) comprend ainsi que le temps absolu est antérieur au cosmos et que les mouvements célestes ne font que le mesurer ou le révéler, idée qu'on trouve chez Plotin (*Ennéades*, III, 7, 12). Fakhr al-Dīn cite l'autorité de Platon par cette tradition. Voir Adamson, « Galien et al-Rāzī sur le temps » (2012).",
        },
        {
          b: "def",
          titre: "temps absolu et temps mesuré",
          t: "Le **temps absolu** est la continuité indéfinie, indépendante du mouvement ; le **temps mesuré** est l'ensemble des segments (années, jours, heures) que découpent les révolutions célestes. Le *Timée* dit que ce dernier est engendré par les cieux. La distinction est celle d'Abū Bakr ; elle permet à Rāzī de concéder à Platon le rôle des cieux sans renoncer à la durée.",
        },
        {
          b: "def",
          titre: "durée (mudda) et temps (zamān)",
          t: [
            "Chez Rāzī, la **durée** (*mudda*), ou *dahr*, est le temps considéré en lui-même, immuable. Le **temps** (*zamān*) est la durée en tant qu'elle est liée à des changements. Le mot *zamān* est donc ambigu : il désigne tantôt la durée indépendante et immuable, tantôt la considération des états du changement et des choses qui changent (voir Tamer, *Zeit und Gott*).",
            "Convention de ce chapitre : « durée » pour la substance, « temps » pour son rapport aux changements.",
          ],
        },
        { b: "h", t: "L'objection du flux" },
        {
          b: "p",
          t: "Si le temps est la durée immuable, comment s'écoule-t-il ? Le temps est « quelque chose qui coule, constamment renouvelé » (*shayʾ sayyāl mutajaddid al-wujūd*) ; une substance autosubsistante nécessaire serait stable. Le Mulakhkhaṣ juge pour cette raison la thèse platonicienne réfutée :",
        },
        {
          b: "argument",
          premisses: ["p → r", "¬r", "¬p → s"],
          conclusion: "s",
          legende: "Le dilemme du Mulakhkhaṣ. $p$ : « le temps ne s'écoule pas » ; $r$ : « tous les jours sont identiques (aujourd'hui serait le jour du Déluge ; passé, présent et futur ne feraient qu'un) » ; $s$ : « le temps n'est pas un existant nécessaire ». Si le temps ne s'écoule pas, tous les jours sont identiques, ce qui est faux ; donc il s'écoule, et ce qui s'écoule n'est pas nécessaire.",
        },
        { b: "h", t: "La réponse des Maṭālib : changement relationnel" },
        {
          b: "p",
          t: "La réponse (V, p. 76) distingue deux sortes de changement. La durée est une substance éternelle et durable ; les choses qui adviennent successivement entretiennent avec elle une association (*muqārana*). Le flux et le changement affectent les **relations** (*nisab*) de cette substance aux choses, et non la substance elle-même. Rāzī fait la même analogie avec Dieu : pour le Nécessaire par soi, le changement de ses relations aux créatures n'implique aucun changement de son essence ni de ses attributs véritables.",
        },
        {
          b: "ex",
          titre: "la colonne et les promeneurs",
          t: "Une colonne reste immuable ; des promeneurs passent devant elle. Elle est tantôt à leur gauche, tantôt à leur droite, de plus en plus loin : ses relations changent, pas elle. C'est ce que les philosophes contemporains appellent un **changement de Cambridge** : une chose change au sens où une description relationnelle cesse de lui convenir, sans qu'aucune de ses propriétés intrinsèques change. L'image est celle des auteurs, non de Rāzī.",
        },
        {
          b: "p",
          t: "Pourquoi cette relation extrinsèque s'impose-t-elle à nous ? Parce que nous ne vivons la durée que comme temps, à travers les changements du monde. Notre intuition du temps est celle du temps changeant.",
        },
        {
          b: "rem",
          titre: "Une objection et sa réponse",
          t: "Si la relation au changement est extrinsèque, la durée n'est pas contingente par son existence : la relation est un additif postérieur. Les auteurs suggèrent de répondre que la durée a **par nature** l'aptitude à recevoir des relations avec des changements (les positions d'avant et d'après où passe le maintenant) ; Dieu n'a pas même cette aptitude. L'image : un récipient n'a pas pour être de contenir tel contenu, mais d'être apte à contenir un contenu. Cette analogie est celle des auteurs, non de Rāzī. La durée ressemble ainsi à Dieu en ce qu'elle ne change pas, et s'en distingue par son aptitude à être associée au changement.",
        },
        {
          b: "retenir",
          t: [
            "Rāzī adopte la théorie (f) : le temps est une substance qui subsiste par elle-même, que le mouvement de la sphère mesure sans la produire. Raisons : les temps simultanés multiples, la priorité du temps sur le mouvement, l'impossibilité de faire du temps un accident.",
            "Son autorité est Platon (*Timée*, 37d-e, 38c), lu par la paraphrase de Galien, dont Abū Bakr al-Rāzī avait déjà tiré une durée absolue.",
            "L'objection du flux est levée en distinguant le changement intrinsèque (que la durée n'a pas) du changement relationnel (qu'elle a, à cause des choses qui passent en elle).",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "vocabulaire",
      titre: "Zamān, dahr, sarmad, azal",
      blocs: [
        {
          b: "p",
          t: "Le vocabulaire arabe de la durée est précis, et sa précision a des conséquences théologiques. Les mots suivants appartiennent à la discussion de Rāzī.",
        },
        {
          b: "cartes",
          items: [
            { titre: "zamān", t: "Le temps, la durée liée à des changements. Au sens strict d'Avicenne : le rapport du changeant au changeant." },
            { titre: "dahr", t: "L'éternité ou la perpétuité, aussi « durée infinie » ou « destin ». Au sens d'Avicenne : le rapport du stable au changeant." },
            { titre: "sarmad", t: "L'éternité sans fin ni changement. Au sens d'Avicenne : le rapport du stable au stable." },
            { titre: "mudda, dawām", t: "Mudda : la durée. Dawām : la persistance, la continuité dans l'être." },
          ],
        },
        {
          b: "rem",
          titre: "Azal et abad",
          t: "L'éternité tournée vers le passé (azal) et vers l'avenir (abad) est définie dans « Création du monde : ḥudūth et qidam ». Les quatre mots sont distincts du système à trois rapports étudié ci-dessous : azal et abad disent le sens de l'éternité, zamān, dahr et sarmad un type de rapport. Un schéma qui répartirait les quatre mots entre « avec ou sans origine, avec ou sans fin » est fragile et n'est pas retenu ici : la terminologie des philosophes persans (Mīr Dāmād, Mullā Ṣadrā) repose sur le type de rapport.",
        },
        { b: "h", t: "Trois rapports (Avicenne)" },
        {
          b: "p",
          t: "Dans les Maṭālib (V, p. 89 ; voir p. 63 et p. 79-80), Rāzī rapporte une thèse qu'il dit avicennienne (*Shifāʾ*, *Physique*, II, 13, § 7 ; *Najāt* ; *ʿUyūn al-ḥikma*). Ces trois mots sont des **rapports**, selon la considération qu'on fait des états des choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "zamān : changeant à changeant", t: "La considération des états des choses qui changent avec ce qui change. Le monde, par rapport au monde." },
            { titre: "dahr : stable à changeant", t: "La considération du stable avec ce qui change : la relation de Dieu, des intelligences, avec le monde changeant." },
            { titre: "sarmad : stable à stable", t: "La considération du stable avec le stable : Dieu par rapport à Lui-même. L'éternité absolue." },
          ],
        },
        {
          b: "p",
          t: "Rāzī note que ces énoncés sont donnés sans preuve chez Avicenne. Abū l-Barakāt connaît la distinction mais pense qu'il n'y a qu'une seule durée. Pour l'apologétique, la tripartition a un intérêt : elle permet de dire que Dieu n'est pas dans le zamān sans nier qu'Il précède le monde, puisque son rapport au monde est du niveau du dahr. Mīr Dāmād (mort en 1631) en tirera le ḥudūth dahrī, déjà situé dans « Création du monde : ḥudūth et qidam », entre le ḥudūth zamānī des mutakallimūn et l'éternité du monde selon Aristote.",
        },
        { b: "h", t: "Le dilemme de Rāzī" },
        {
          b: "p",
          t: "Rāzī demande à Avicenne : dahr, zamān et sarmad sont-ils de **purs rapports**, ou quelque chose d'autre sur quoi les rapports se superposent ? Si ce sont de purs rapports, le temps devient la relation entre choses changeantes et non la grandeur du mouvement céleste : Avicenne aurait donné, sans le vouloir, une autre quiddité du temps. Sinon, il faut établir le statut métaphysique de la durée. Rāzī prend la seconde branche.",
        },
        {
          b: "p",
          t: "Sa conclusion (V, p. 91 ; *Sharḥ ʿUyūn al-ḥikma*, II, 8) est que le dahr est immuable en soi, mais **exige** (*iqtiḍāʾ*) une relation extrinsèque avec ce qui change ; c'est donc la thèse de Platon : une substance autosubsistante. C'est une victoire dialectique : par sa réinterprétation, Rāzī montre qu'Avicenne admet implicitement ce qu'il combat.",
        },
        { b: "h", t: "Sempiternité, aevum, éternité en français" },
        {
          b: "p",
          t: "Pour penser ces durées en français, trois mots anciens aident. L'**éternité**, au sens de Boèce (*Consolation de la philosophie*, V, 6), est la possession totale, simultanée et parfaite d'une vie sans terme : pas de succession. La **sempiternité** désigne ce qui dure toujours, sans commencement ni fin, avec succession. Thomas d'Aquin (*Somme théologique*, I, q. 10, a. 5) ajoute l'**aevum**, mesure de l'être des substances spirituelles comme les anges, intermédiaire entre le temps et l'éternité. Ces catégories ne recouvrent pas exactement le sarmad ou le dahr, mais elles marquent la même question : la durée de ce qui ne change pas est-elle succession ?",
        },
        {
          b: "retenir",
          t: [
            "zamān : changeant à changeant ; dahr : stable à changeant ; sarmad : stable à stable (Avicenne, rapportés par Rāzī sans preuve).",
            "Rāzī demande si ces mots désignent de purs rapports ; il répond que non : le dahr est une durée immuable qui exige des relations extrinsèques.",
            "Éternité (Boèce) : possession simultanée ; sempiternité : durée sans fin avec succession ; aevum (Thomas) : mesure des anges.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "maintenant",
      titre: "Le maintenant",
      blocs: [
        {
          b: "p",
          t: "La théorie (e) explique ce que (f) laisse difficile : pourquoi le temps nous paraît-il couler ? La réponse des Maṭālib associe la durée immuable au **maintenant** (*ān*) en mouvement.",
        },
        {
          b: "def",
          titre: "maintenant connecteur et maintenant diviseur",
          t: "Un point qui se déplace trace une ligne et en relie les parties ; s'il s'arrête, il y a rupture. De même, le maintenant qui s'écoule produit le temps et le relie : c'est le **maintenant connecteur** (*al-ān al-wāṣil*). Posé sur un temps déjà continu, il le divise : c'est le **maintenant diviseur** (*al-ān al-fāṣil*). Aristote distingue déjà les deux rôles (*Physique*, IV, 11).",
        },
        {
          b: "p",
          t: "Chez Aristote, le maintenant est tantôt un, tantôt autre : même substrat, autre être (219b10-15) ; il lie et divise (220a1-4). Pour le maintenant comme limite entre passé et futur et son traitement logique, voir « Le temps en logique ». Dans l'histoire, Jean Philopon (VIᵉ siècle) a cherché l'harmonie entre Platon et Aristote : il s'appuie sur l'interprétation d'Alexandre, d'après laquelle le temps résulte du maintenant fluide, de sorte que le maintenant est à la fois toujours le même et toujours différent. C'est le point de rencontre du temps platonicien (image mobile de l'éternité) et du temps aristotélicien.",
        },
        { b: "h", t: "Deux maintenants chez Rāzī" },
        {
          b: "cartes",
          items: [
            { titre: "Le maintenant diviseur", t: "Postérieur à l'existence du temps. Conséquence de sa continuité (tout continu est divisible), il sert à délimiter une période (de midi à minuit) ou à poser un moment de rencontre (le soleil au zénith). La division est potentielle : on ne coupe pas réellement le temps." },
            { titre: "Le maintenant réel", t: "Premier, antérieur à l'existence du temps, qui le produit en s'écoulant. Il n'est pas potentiel mais réel. Rāzī suit ici Avicenne (*Najāt*) et Aristote (*Physique*, IV, 11, 219a10-13)." },
          ],
        },
        { b: "h", t: "Le maintenant fluide autosubsistant" },
        {
          b: "p",
          t: "Dans les Maṭālib (V, p. 87 et suivantes), Rāzī pousse plus loin : le maintenant qui produit le temps est lui-même une substance autosubsistante. Dans les Mabāḥith (II, 1, 5, 63), le maintenant fluide s'appliquait déjà à l'existence concrète du temps, sans lien avec l'essence. Rāzī y voit maintenant un « retour à l'enseignement de Platon, non d'Aristote ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le maintenant n'est ni un corps ni un accident d'un corps (on ne le voit pas).",
            "Il produit le temps par son flux.",
            "Donc il subsiste par lui-même : c'est la thèse platonicienne.",
          ],
        },
        { b: "h", t: "Le modèle final" },
        {
          b: "def",
          titre: "durée, maintenant et temps",
          t: "La **durée immuable** est l'arène (*mawrid*, « lieu d'accueil ») du changement et du flux du maintenant ; elle est la condition du changement. Le **maintenant** est une substance fluide. Le **temps** est le produit de leur rencontre : la succession continue d'avant et d'après qu'on éprouve quand le maintenant coule dans la durée. Les choses changeantes sont dites « avant » ou « après » selon les positions du maintenant où elles se produisent : leur avant et leur après sont empruntés à la durée par la médiation du maintenant.",
        },
        {
          b: "retenir",
          t: [
            "Maintenant connecteur : produit et relie le temps ; maintenant diviseur : délimite, de manière potentielle seulement.",
            "Le maintenant fluide, substance autosubsistante, coule dans la durée immuable ; le temps est leur rencontre.",
            "Rāzī combine ainsi (f) et (e) : la durée donne le cadre, le maintenant l'écoulement.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "dieu",
      titre: "Durée et Dieu",
      blocs: [
        {
          b: "p",
          t: "Une durée autosubsistante et sans commencement connu risque d'égaler Dieu. C'est le point où la question physique devient une question de tawḥīd : l'unicité du Nécessaire d'existence (wājib al-wujūd, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ») interdit qu'il y en ait deux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Groupe A", t: "La durée reste contingente en soi, car le Nécessaire d'existence par soi n'est qu'un. Rāzī retient ce groupe." },
            { titre: "Groupe B", t: "La durée est une substance nécessaire, donc divine. Quatre arguments, dont deux exposés dans la source : B1 (« le Dieu de ce monde ») et B2 (les cinq éternels de Muḥammad b. Zakariyyā)." },
          ],
        },
        { b: "h", t: "Les arguments du groupe B" },
        {
          b: "argument",
          premisses: ["p", "p → q", "q → s"],
          conclusion: "s",
          legende: "L'argument B1. $p$ : « tout existant existe en un moment » ; $q$ : « tout existant dépend de la durée » ; $s$ : « la durée est Dieu, le Dieu de ce monde ». La troisième prémisse suppose que ce dont tout dépend est Dieu. Rāzī la réfute : elle est équivoque. Dépendre d'un cadre (une condition) n'est pas dépendre d'une cause.",
        },
        {
          b: "p",
          t: "Dans la variante B2, la durée est un existant nécessaire distinct de Dieu et inférieur à Lui : c'est la doctrine des cinq éternels de Muḥammad b. Zakariyyā al-Rāzī (le Créateur, l'âme universelle, la matière première, l'espace absolu, le temps absolu), exposée dans « L'existence du temps selon Rāzī : sceptiques et évidence ». Un argument du groupe B repose sur l'absurdité de l'abolition du temps :",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → ¬p"],
          conclusion: "¬p",
          legende: "L'abolition supposée. $p$ : « le temps est supposé ne pas exister » ; $q$ : « il y a du temps (l'après de son existence) ». Toute chose qui cesse d'exister le fait après avoir existé, et « après » est temporel : supposer la fin du temps, c'est supposer du temps. Les partisans du groupe B ajoutent que ce dont la négation est contradictoire est nécessaire par soi, donc que le temps l'est. Rāzī rapporte l'argument comme celui de certains partisans de la thèse platonicienne et le rejette pour la durée dans les Maṭālib.",
        },
        { b: "h", t: "Le « dahr » dans la tradition" },
        {
          b: "p",
          t: "Le mot dahr appartient aussi au vocabulaire religieux. Les mécréants, rapporte le Coran, disent que seul le dahr les fait périr (45:24, voir « Création du monde : ḥudūth et qidam »). Un hadith qudsī répond à cette parole :",
        },
        {
          b: "p",
          t: "يُؤْذِينِي ابْنُ آدَمَ، يَسُبُّ الدَّهْرَ وَأَنَا الدَّهْرُ، بِيَدِي الْأَمْرُ، أُقَلِّبُ اللَّيْلَ وَالنَّهَارَ (al-Bukhārī, 4826 ; Muslim, 2246) : « Le fils d'Adam Me fait du tort en injuriant le dahr, alors que Je suis le dahr : le commandement est dans Ma main, Je fais se succéder la nuit et le jour. »",
        },
        {
          b: "rem",
          titre: "Dieu est-Il le dahr ?",
          t: "Le sens est discuté. Le dahr est ici le destin, ou le cours des événements, dont Dieu est le maître, ainsi que le montre la fin du hadith : c'est Lui qui fait succéder la nuit et le jour. Les mutakallimūn n'y voient pas une identité entre Dieu et le temps. Le texte interdit d'accuser le temps des malheurs, comme les matérialistes, car c'est Dieu qui dispose du cours des choses. Le hadith n'est donc pas un argument pour le groupe B.",
        },
        { b: "h", t: "La position de Rāzī : la durée n'est pas nécessaire" },
        {
          b: "p",
          t: "Rāzī rejette la nécessité de la durée pour préserver l'unité de Dieu, et il concède la ressemblance : l'altération et le changement ne surviennent pas à la durée elle-même, comme ils ne surviennent pas à Dieu, mais à des relations extrinsèques (*Maṭālib*, V, p. 81).",
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "Le raisonnement de Rāzī. $p$ : « la durée est le Nécessaire par soi » ; $q$ : « la durée est le lieu de changements (les antériorités et postériorités s'y succèdent) ». Le Nécessaire par soi est nécessaire sous tous les aspects ; cela exclut qu'il soit le lieu de changements et d'altérations. Donc la durée n'est pas le Nécessaire par soi : elle est possible par soi. Sous forme de syllogisme catégorique : aucun Nécessaire par soi n'est lieu de changement ; toute durée est lieu de changement ; donc aucune durée n'est Nécessaire par soi (Cesare).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dieu", t: "Nécessaire d'existence sous tous les aspects. Aucun changement, aucune association (*muqārana*) avec des choses changeantes, aucune potentialité. Sanctifié au-dessus des altérations." },
            { titre: "La durée", t: "Contingente en soi, nécessaire par un autre. Lieu du changement : les antériorités et postériorités s'y succèdent. Elle a l'aptitude à être associée aux choses changeantes." },
          ],
        },
        {
          b: "p",
          t: "La précision de Rāzī laisse ouverte la possibilité que Dieu agisse sans nécessité, c'est-à-dire qu'Il crée librement l'univers : c'est la thèse ashʿarite contre le nécessitarisme d'Avicenne. Pour l'analyse de la thèse du Nécessaire par soi, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire », qui rappelle que la durée de Rāzī est contingente en soi et nécessaire par un autre ; l'étude des preuves d'unicité est dans « Dieu, pouvoir et volonté chez al-Ījī ». Toby Mayer a étudié la critique par Rāzī de l'argument d'Avicenne pour l'unité de Dieu (2003).",
        },
        {
          b: "retenir",
          t: [
            "Deux groupes de partisans de la subsistance du temps : durée contingente en soi (A, Rāzī) ou durée nécessaire (B).",
            "L'argument B1 passe de « tout dépend de la durée comme cadre » à « tout dépend de la durée comme cause » : équivoque.",
            "Pour Rāzī, le Nécessaire par soi est nécessaire sous tous les aspects ; la durée, lieu de changements, ne l'est pas. Elle est possible par soi.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "creation",
      titre: "Création du temps",
      blocs: [
        {
          b: "p",
          t: "Reste le dernier pas : si la durée est contingente en soi, elle dépend causalement de Dieu. Dieu l'a créée pour fournir un cadre aux choses qu'Il va créer ; elle est le lieu des altérations (*Maṭālib*, V, p. 77 et 81). On doit distinguer deux choses : l'**indépendance par rapport au mouvement**, que Rāzī affirme, et la **dépendance par rapport à Dieu**, qu'il maintient.",
        },
        {
          b: "p",
          t: "Sur le temps créé ou éternel, les Maṭālib exposent trois points de vue alternatifs (V, p. 99-101). Le point de vue platonicien ressemble à ceci :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La durée est stable en elle-même, sans mouvement ni altération associés.",
            "Nos intellects ne conçoivent la persistance que comme succession d'états changeants ou dans un moment déterminé, donc finie.",
            "En réalité, la substance de la durée est sans altération : l'altération n'est que dans des états extrinsèques à sa quiddité et dans les relations accidentelles dues à son association avec les choses changeantes.",
            "Donc l'éternité de la durée n'entraîne pas l'éternité du mouvement.",
          ],
        },
        {
          b: "rem",
          titre: "Une limite de l'imagination",
          t: "Ce qui est infini ne peut être conceptualisé : nous ne comprenons toute persistance que dans un moment déterminé. Le mode (*kayfiyya*) de la persistance pure échappe à notre concept, et notre intuition du temps est celle du temps changeant. Cette remarque épistémologique explique pourquoi la durée immuable semble contradictoire.",
        },
        {
          b: "p",
          t: "Les Maṭālib ne vont pourtant pas jusqu'à dire que la durée est créée ; la source ne dit pas si Rāzī la tient pour éternelle ou créée au sens strict dans cette œuvre. Il l'affirme dans le Tafsīr. Il y commente la première sourate :",
        },
        {
          b: "p",
          t: "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ (1:2) : « Louange à Dieu, Seigneur des mondes. »",
        },
        {
          b: "p",
          t: "Dans le *Mafātīḥ al-ghayb* (I, p. 187), l'appellation « Seigneur des mondes » indique l'exaltation de Dieu au-dessus de l'espace (le vide étendu) et du temps (la durée en raison de laquelle surviennent l'antériorité et la postériorité) : « Il est le Seigneur des lieux et du temps, leur Créateur et leur Initiateur », et l'existence du créateur est nécessairement antérieure à celle du créé. Voici le raisonnement :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Rabb désigne le Maître qui élève et dirige tout ce qui existe.",
            "Le lieu et le temps font partie des mondes.",
            "Donc Dieu est le Seigneur et le Créateur du lieu et du temps.",
            "L'existence du créateur précède celle du créé.",
            "Donc Dieu existe avant le lieu et le temps.",
          ],
        },
        {
          b: "p",
          t: "Cela ne revient pas à rejeter la durée platonicienne : Rāzī la corrige. Elle reste une substance autosubsistante, mais contingente en soi, nécessaire par un autre, créée par Dieu. Autre verset cité dans le même esprit, sur les noms divins :",
        },
        {
          b: "p",
          t: "هُوَ ٱلْأَوَّلُ وَٱلْءَاخِرُ وَٱلظَّٰهِرُ وَٱلْبَاطِنُ وَهُوَ بِكُلِّ شَىْءٍ عَلِيمٌ (57:3) : « Il est le Premier et le Dernier, l'Apparent et le Caché, et Il connaît toute chose. »",
        },
        {
          b: "rem",
          titre: "Un rapprochement du cours",
          t: "Ni Adamson et Lammer ni Rāzī ne tirent ce verset dans les passages étudiés. Il est donné ici comme repère : l'antériorité de Dieu sur toute chose, y compris sur la durée, est d'ordre causal et d'ordre d'existence, non d'un temps antérieur.",
        },
        { b: "h", t: "Bilan : le temps ne dépend pas du mouvement" },
        {
          b: "liste",
          num: true,
          items: [
            "La durée est une substance autosubsistante, antérieure aux choses qui changent",
            "Le changement emprunte l'avant et l'après à la durée, par la médiation du maintenant",
            "La durée elle-même ne change pas : ses relations aux choses changeantes sont des accidents extrinsèques",
            "Conclusion : Le temps ne dépend pas du mouvement, ni de celui de la sphère ni de tout autre.",
          ],
        },
        {
          b: "p",
          t: "La conclusion de Rāzī : Aristote et Avicenne ont tort de faire dépendre le temps du mouvement. La durée est « contingente en elle-même et nécessaire par un autre » : c'est l'œuvre de Dieu.",
        },
        {
          b: "retenir",
          t: [
            "La durée est contingente en soi, nécessaire par un autre : indépendante du mouvement, dépendante de Dieu.",
            "Les Maṭālib ne disent pas expressément que la durée est créée ; le Tafsīr affirme que Dieu est le Seigneur et le Créateur du lieu et du temps.",
            "L'éternité de la durée n'entraîne pas celle du mouvement.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "lectures",
      titre: "Lectures",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Sources anciennes", t: "Aristote, *Physique*, IV, 10-14 ; Platon, *Timée* ; Alexandre d'Aphrodise, *Sur le temps* (trad. Sharples, *Phronesis*, 1982) ; Yaḥyā b. ʿAdī, *Maqāla fī l-mawjūdāt*." },
            { titre: "Avicenne et ses lecteurs", t: "Avicenne, *Shifāʾ* (*Physique*), traduction de Jon McGinnis (2009) ; *ʿUyūn al-ḥikma* ; al-Shahrastānī, *Muṣāraʿat al-falāsifa*, éd. et trad. Madelung et Mayer (2001)." },
            { titre: "Rāzī", t: "*Mabāḥith*, *Mulakhkhaṣ*, *Maṭālib*, *Sharḥ al-Ishārāt*, *Sharḥ ʿUyūn al-ḥikma*, *Tafsīr*." },
          ],
        },
        {
          b: "liste",
          items: [
            "Adamson, « Galien et al-Rāzī sur le temps », 2012 ; « L'existence du temps dans les Maṭālib al-ʿāliya », 2018.",
            "Coope, *Time for Aristotle* (2005) ; Davidson, *Proofs for Eternity, Creation and the Existence of God* (1987) ; Lammer, *The Elements of Avicenna's Physics* (2018) ; Tamer, *Zeit und Gott* (2008).",
            "Mayer, « Avicenna against the beginning of time » (2007) ; McGinnis, article sur Philopon et le temps de Platon et d'Aristote (*KronoScope*, 2003).",
            "Rahman (1980) et Rizvi (2006) sur le ḥudūth dahrī de Mīr Dāmād ; Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī* (2006) ; Street, « Arabic logic » (2004).",
          ],
        },
        {
          b: "p",
          t: "Pour la création du monde, voir aussi « Création du monde : ḥudūth et qidam » ; pour la logique arabe, « La logique arabe classique (manṭiq) ».",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e01", niveau: 1, notions: ["parcours"], type: "qcm",
      question: "Dans quelle œuvre Rāzī adopte-t-il la thèse platonicienne du temps ?",
      options: [
        o("Les Maṭālib al-ʿāliya", "Œuvre mûre : Rāzī y approuve la théorie (f), la substance éternelle.", true),
        o("Les Mabāḥith al-mashriqiyya", "Œuvre de jeunesse : il y reste dans l'aporie et dit ne pas connaître encore la vérité sur le temps."),
        o("Le Mulakhkhaṣ", "Il y rejette toutes les options et se replie sur l'avant et l'après comme considérations."),
        o("La Consolation de la philosophie", "C'est une œuvre de Boèce, sans rapport avec Rāzī."),
      ],
    },
    {
      id: "e02", niveau: 1, notions: ["parcours"], type: "vraifaux",
      affirmation: "Rāzī est passé d'Aristote à Platon comme on change de camp : il a d'abord défendu la définition du temps comme mesure du mouvement.",
      juste: false,
      pourquoi: "Il a toujours vu les défauts de la définition aristotélicienne et penché vers l'idée qu'il attribue à Platon ; ses premières œuvres ne la soutiennent pas parce qu'elle souffre d'objections que ses œuvres tardives surmontent.",
    },
    {
      id: "e03", niveau: 1, notions: ["theories"], type: "nombre",
      question: "Combien de théories de la quiddité du temps la liste des Maṭālib compte-t-elle ?",
      reponse: 6,
      pourquoi: "Les théories (a) à (f) : grandeur du mouvement de la sphère, grandeur de la persistance, mouvement de la sphère, stipulation, maintenant fluide, substance éternelle.",
    },
    {
      id: "e04", niveau: 1, notions: ["theories"], type: "qcm",
      question: "À qui est liée la théorie de la « simple stipulation » (mujarrad al-tawqīt) ?",
      options: [
        o("Al-Jubbāʾī", "Il fait du temps un moment posé pour coordonner deux événements.", true),
        o("Abū l-Barakāt", "Sa théorie est celle de la grandeur de l'extension de l'existence."),
        o("Alexandre d'Aphrodise", "Il fait du temps le nombre du mouvement de la sphère."),
        o("Platon", "Rāzī lui attribue la substance autosubsistante."),
      ],
    },
    {
      id: "e05", niveau: 2, notions: ["theories"], type: "qcm",
      question: "Quelle différence y a-t-il entre les théories (a) et (c) ?",
      options: [
        o("Pour (a) le temps est la grandeur du mouvement de la sphère ; pour (c), il est ce mouvement lui-même", "Ce sont deux lectures du passage d'Aristote (Physique, IV, 14) : la grandeur du mouvement, ou le mouvement.", true),
        o("(a) est platonicienne, (c) est aristotélicienne", "Les deux sont aristotéliciennes ; la théorie platonicienne est (f)."),
        o("(a) porte sur le temps, (c) sur le lieu", "Les deux portent sur la quiddité du temps."),
        o("(c) fait du temps une convention", "C'est la théorie (d)."),
      ],
    },
    {
      id: "e06", niveau: 2, notions: ["theories", "relation"], type: "qcm",
      question: "Dans la division des Mabāḥith, où tombe la théorie (c), « le temps est le mouvement de la sphère » ?",
      options: [
        o("Accident qui est le mouvement", "La division : substance incorporelle, substance corporelle, accident qui est le mouvement, accident autre que le mouvement. (c) est la troisième branche.", true),
        o("Substance incorporelle", "La substance incorporelle serait la théorie platonicienne, absente des premiers livres comme option sur l'essence."),
        o("Accident autre que le mouvement", "C'est la place de (a), la grandeur du mouvement."),
        o("Substance corporelle", "Cette branche, le corps de la sphère, est omise par les Maṭālib et n'est pas le mouvement."),
      ],
    },
    {
      id: "e07", niveau: 2, notions: ["relation"], type: "vraifaux",
      affirmation: "Dans la conclusion du Mulakhkhaṣ, Rāzī se replie sur l'idée que le temps se réduit à l'avant, l'après et le simultané des choses qui adviennent, relations qui sont des êtres de raison.",
      juste: true,
      pourquoi: "C'est le repli relationnel : l'antériorité et la postériorité sont des considérations (umūr iʿtibāriyya) de l'esprit.",
    },
    {
      id: "e08", niveau: 2, notions: ["relation"], type: "qcm",
      question: "Que veut dire qu'un être est « iʿtibārī » ?",
      options: [
        o("Il n'existe que par la considération de l'esprit : c'est un être de raison", "L'avant et l'après du Mulakhkhaṣ sont de tels êtres.", true),
        o("Il est une substance éternelle", "C'est la théorie (f), non un être de raison."),
        o("Il est le mouvement de la sphère", "C'est la théorie (c)."),
        o("Il est nécessaire par soi", "L'être de raison n'est pas posé dans les choses."),
      ],
    },
    {
      id: "e09", niveau: 2, notions: ["persistance"], type: "vraifaux",
      affirmation: "Selon Rāzī, si le temps était la mesure de l'existence de chaque chose, deux personnes vivant à la même heure auraient deux temps différents.",
      juste: true,
      pourquoi: "Chaque personne a sa persistance propre ; la grandeur de chacune serait un temps, et ces temps seraient distincts tout en étant simultanés, ce qui est absurde.",
    },
    {
      id: "e10", niveau: 2, notions: ["persistance"], type: "qcm",
      question: "L'argument des temps simultanés ruine d'abord laquelle de ces théories ?",
      options: [
        o("Celle d'Abū l-Barakāt", "Elle fait dépendre le temps de la persistance de chaque chose.", true),
        o("La théorie platonicienne", "Rāzī la retient : un temps unique, indépendant des choses."),
        o("La simple stipulation", "Elle n'est pas visée par cet argument."),
        o("Le maintenant fluide", "Rāzī le combine avec la substance éternelle."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["persistance", "elimination"], type: "formaliser",
      phrase: "Si le temps est la grandeur de la persistance de chaque chose, alors il y a plusieurs temps simultanés.",
      dictionnaire: { p: "le temps est la grandeur de la persistance de chaque chose", q: "il y a plusieurs temps simultanés" },
      attendue: "p → q",
    },
    {
      id: "e12", niveau: 3, notions: ["elimination"], type: "validite",
      premisses: ["p ∨ q ∨ r", "¬p", "¬q"],
      conclusion: "r",
      consigne: "Le syllogisme disjonctif de Rāzī (un temps par mouvement, un temps pour tous, aucun) est-il valide ?",
    },
    {
      id: "e13", niveau: 3, notions: ["relation", "platon"], type: "validite",
      premisses: ["p → ¬q", "¬q"],
      conclusion: "p",
      consigne: "p : « le temps est une substance autosubsistante » ; q : « le temps est un accident du mouvement ». Le temps n'est pas un accident du mouvement : peut-on conclure qu'il est une substance autosubsistante ?",
      explication: "Non : le Mulakhkhaṣ, par exemple, nie les deux et fait de l'avant et de l'après des considérations de l'esprit.",
    },
    {
      id: "e14", niveau: 3, notions: ["elimination", "etalon"], type: "qcm",
      question: "Laquelle des trois branches de l'argument d'élimination correspond à la voie d'Avicenne ?",
      options: [
        o("Un même temps pour tous les mouvements", "Avicenne le fait dépendre d'un seul mouvement éternel, celui de la sphère ; Rāzī répond par l'accident.", true),
        o("Un temps pour chaque mouvement particulier", "Cette branche mène aux temps simultanés multiples."),
        o("Aucun temps pour aucun mouvement", "C'est la conclusion de Rāzī, non la voie d'Avicenne."),
        o("Le temps comme convention", "Cette théorie n'est pas une branche de l'argument."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["etalon"], type: "vraifaux",
      affirmation: "Miqdār signifie seulement « unité de mesure », comme le mètre.",
      juste: false,
      pourquoi: "Miqdār désigne une grandeur, ce qui est mesurable (la durée d'un voyage, le volume d'un corps), dans la catégorie de la quantité ; la mesure est l'unité qui sert à mesurer.",
    },
    {
      id: "e16", niveau: 3, notions: ["etalon"], type: "qcm",
      question: "Comment Rāzī (selon les auteurs) peut-il répondre à l'analogie du mètre étalon ?",
      options: [
        o("Le prototype ne produit pas la longueur, il fixe l'unité ; de même la sphère ne produit pas le temps", "La longueur du bâton existe comme accident du bâton ; la démarcation en mètres n'existe qu'à l'esprit.", true),
        o("Il n'existe aucun étalon de longueur", "Rāzī admet les étalons ; il discute ce qu'ils produisent."),
        o("Le mètre a été défini par la vitesse de la lumière en 1889", "Faux : le prototype de Sèvres date de 1889 ; la définition par la vitesse de la lumière, de 1983."),
        o("La sphère est le seul mouvement qui a un temps", "C'est la thèse d'Avicenne, que Rāzī conteste."),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["etalon"], type: "qcm",
      question: "Pourquoi, selon Rāzī, le temps ne peut-il appartenir au seul mouvement de la sphère ?",
      options: [
        o("Parce que le besoin de temps tient à la nature de tout mouvement, passage d'un état à un autre", "Ce besoin est présent en tout mouvement : le temps appartient à tous.", true),
        o("Parce que la sphère n'existe pas", "Rāzī ne nie pas l'existence de la sphère."),
        o("Parce que la sphère est lente", "Au contraire : elle est le mouvement le plus rapide et le plus régulier."),
        o("Parce que le temps est une convention", "C'est la théorie (d), que Rāzī n'adopte pas."),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["priorite"], type: "vraifaux",
      affirmation: "L'expérience de la maison sombre prouve à elle seule que le temps existe hors de l'esprit.",
      juste: false,
      pourquoi: "Elle montre que le temps est conçu sans le mouvement (priorité épistémique) ; elle ne prouve pas à elle seule son existence hors de l'esprit.",
    },
    {
      id: "e19", niveau: 3, notions: ["priorite"], type: "qcm",
      question: "Laquelle de ces formules exprime la thèse FAIBLE de Rāzī sur le rapport du mouvement et du temps ?",
      options: [
        o("Le mouvement exige qu'on pose le temps", "Elle suffit à l'argument d'élimination.", true),
        o("Le temps est métaphysiquement antérieur au mouvement", "C'est la thèse forte, qui sera sa thèse finale."),
        o("Le temps est une grandeur du mouvement", "C'est la thèse aristotélicienne."),
        o("Le mouvement produit le temps", "C'est la thèse que Rāzī renverse."),
      ],
    },
    {
      id: "e20", niveau: 2, notions: ["platon"], type: "qcm",
      question: "Quelle version du Timée les penseurs arabes connaissaient-ils ?",
      options: [
        o("La paraphrase de Galien", "C'est la seule version du dialogue connue en arabe ; Galien y est aussi cité pour l'autosubsistance du temps.", true),
        o("La traduction de Plotin", "Plotin n'a pas traduit le Timée."),
        o("Le commentaire d'Averroès", "Averroès n'a pas fourni de version du Timée."),
        o("Une traduction de Philopon", "Philopon n'est pas la source arabe du dialogue."),
      ],
    },
    {
      id: "e21", niveau: 2, notions: ["platon"], type: "vraifaux",
      affirmation: "Dans la thèse finale des Maṭālib, le mouvement de la sphère produit la durée.",
      juste: false,
      pourquoi: "Il la mesure et la délimite, comme les horloges à eau les parties du jour ; il ne la produit pas.",
    },
    {
      id: "e22", niveau: 3, notions: ["flux"], type: "qcm",
      question: "Comment Rāzī répond-il à l'objection selon laquelle une substance nécessaire ne peut pas couler ?",
      options: [
        o("Le flux affecte les relations de la durée aux choses, non la durée elle-même", "Changement relationnel et non intrinsèque : la durée reste immuable.", true),
        o("Il admet que la durée change", "Il maintient son immutabilité intrinsèque."),
        o("Il nie que le temps coule", "Il nie seulement que la substance change."),
        o("Il renvoie à Aristote", "C'est une réponse platonicienne."),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["flux"], type: "validite",
      premisses: ["p → r", "¬r", "¬p → s"],
      conclusion: "s",
      consigne: "Dilemme du Mulakhkhaṣ. p : « le temps ne s'écoule pas » ; r : « tous les jours sont identiques » ; s : « le temps n'est pas un existant nécessaire ». L'argument est-il valide ?",
    },
    {
      id: "e24", niveau: 2, notions: ["vocabulaire", "relations-avicenne"], type: "qcm",
      question: "Le rapport d'une chose stable à une chose qui change est, selon Avicenne et Rāzī :",
      options: [
        o("Le dahr", "Stable à changeant.", true),
        o("Le zamān", "Changeant à changeant."),
        o("Le sarmad", "Stable à stable."),
        o("L'azal", "Il dit le sens de l'éternité vers le passé, non un type de rapport."),
      ],
    },
    {
      id: "e25", niveau: 2, notions: ["vocabulaire"], type: "qcm",
      question: "Quel terme désigne Dieu par rapport à Lui-même ?",
      options: [
        o("Le sarmad", "Stable à stable : l'éternité absolue.", true),
        o("Le zamān", "Le monde par rapport au monde."),
        o("Le dahr", "La relation de Dieu au monde changeant."),
        o("Le dawām", "La persistance, non un rapport de ce type."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["vocabulaire"], type: "qcm",
      question: "Quelle définition Boèce donne-t-il de l'éternité ?",
      options: [
        o("La possession totale, simultanée et parfaite d'une vie sans terme", "Éternité sans succession (Consolation de la philosophie, V, 6).", true),
        o("Une durée sans fin faite de répétitions", "C'est la sempiternité."),
        o("La mesure de l'être des anges", "C'est l'aevum de Thomas d'Aquin."),
        o("La grandeur du mouvement de la sphère", "C'est la théorie (a) de la quiddité du temps."),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["relations-avicenne"], type: "qcm",
      question: "Quelle conclusion Rāzī tire-t-il de la tripartition d'Avicenne ?",
      options: [
        o("Le dahr est immuable en soi mais exige une relation extrinsèque avec ce qui change : c'est la thèse de Platon", "Il montre qu'Avicenne admet implicitement la substance autosubsistante.", true),
        o("Il n'y a aucune durée", "Il tient la durée pour réelle."),
        o("Le temps est la relation de choses changeantes seulement", "C'est la première branche de son dilemme, qu'il écarte."),
        o("Dieu est dans le zamān", "Il le nie."),
      ],
    },
    {
      id: "e28", niveau: 4, notions: ["relations-avicenne"], type: "vraifaux",
      affirmation: "Si dahr, zamān et sarmad étaient de purs rapports, Avicenne aurait donné, sans le vouloir, une autre quiddité du temps que celle de la grandeur du mouvement céleste.",
      juste: true,
      pourquoi: "Le temps deviendrait la relation entre choses changeantes ; c'est la première branche du dilemme de Rāzī.",
    },
    {
      id: "e29", niveau: 2, notions: ["maintenant"], type: "qcm",
      question: "Que fait le maintenant connecteur (al-ān al-wāṣil) ?",
      options: [
        o("Il produit le temps par son flux et en relie les parties", "Comme un point qui trace une ligne.", true),
        o("Il coupe réellement le temps en deux", "C'est le rôle supposé du diviseur, qui ne coupe que potentiellement."),
        o("Il mesure la sphère", "Ce n'est pas son rôle."),
        o("Il est un accident du corps", "Rāzī le tient pour autosubsistant."),
      ],
    },
    {
      id: "e30", niveau: 3, notions: ["maintenant"], type: "vraifaux",
      affirmation: "Le maintenant diviseur coupe réellement le temps en parties séparées.",
      juste: false,
      pourquoi: "La division est potentielle : tout continu est divisible, mais on ne le coupe pas réellement.",
    },
    {
      id: "e31", niveau: 4, notions: ["maintenant", "platon"], type: "qcm",
      question: "Dans le modèle final de Rāzī, qu'est-ce que le temps ?",
      options: [
        o("Le produit de la rencontre du maintenant fluide et de la durée immuable", "La succession continue d'avant et d'après qu'on éprouve quand le maintenant coule dans la durée.", true),
        o("La durée immuable seule", "La durée est le cadre, non le temps au sens du changement."),
        o("Le maintenant seul", "Il est le principe fluide du temps."),
        o("Le mouvement de la sphère", "C'est la théorie (c), rejetée."),
      ],
    },
    {
      id: "e32", niveau: 3, notions: ["dieu"], type: "qcm",
      question: "Quelle position Rāzī retient-il sur le statut modal de la durée ?",
      options: [
        o("Elle est contingente en soi, car le Nécessaire par soi est unique", "Il retient le groupe A, pour préserver le tawḥīd.", true),
        o("Elle est le Nécessaire par soi", "C'est la thèse du groupe B, qu'il rejette."),
        o("Elle est Dieu", "C'est l'argument B1, qu'il réfute."),
        o("Elle est une convention", "C'est la théorie (d)."),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["dieu"], type: "qcm",
      question: "Où l'argument B1 (« la durée est le Dieu de ce monde ») échoue-t-il selon Rāzī ?",
      options: [
        o("Dans la troisième prémisse : dépendre d'un cadre n'est pas dépendre d'une cause", "La prémisse « ce dont tout dépend est Dieu » est équivoque.", true),
        o("Dans la première prémisse : un existant n'existe pas en un moment", "Rāzī ne la conteste pas."),
        o("Dans la forme : l'argument est invalide", "La forme est valide ; c'est la prémisse qui est équivoque."),
        o("Il échoue parce que le temps n'existe pas", "Rāzī admet l'existence du temps."),
      ],
    },
    {
      id: "e34", niveau: 3, notions: ["dieu"], type: "validite",
      premisses: ["p → ¬q", "q"],
      conclusion: "¬p",
      consigne: "p : « la durée est le Nécessaire par soi » ; q : « la durée est le lieu de changements ». Le raisonnement de Rāzī est-il valide ?",
    },
    {
      id: "e35", niveau: 4, notions: ["dieu"], type: "validite",
      premisses: ["p", "p → q", "q → s"],
      conclusion: "s",
      consigne: "L'argument B1 (« tout existe en un moment, donc tout dépend de la durée, donc la durée est Dieu ») est-il valide sous cette forme ? Valide ne veut pas dire solide : la faute de Rāzī est dans une prémisse.",
    },
    {
      id: "e36", niveau: 4, notions: ["creation"], type: "qcm",
      question: "Que tire Rāzī de l'expression « Seigneur des mondes » (Coran 1:2) dans le Tafsīr ?",
      options: [
        o("Dieu est le Seigneur et le Créateur du lieu et du temps ; Il existe avant eux", "Le lieu et le temps font partie des mondes, et le créateur précède le créé.", true),
        o("Le temps est éternel", "Le Tafsīr affirme au contraire que Dieu est Créateur du temps."),
        o("Dieu est dans le temps", "Il exalte Dieu au-dessus du lieu et du temps."),
        o("Le lieu n'existe pas", "Il le range parmi les mondes créés."),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["creation", "dieu"], type: "qcm",
      question: "Qu'est-ce qui sépare la durée de Dieu, alors que ni l'une ni l'autre ne change intrinsèquement ?",
      options: [
        o("La durée a l'aptitude à être associée aux choses changeantes et est lieu de changements ; Dieu n'a pas même cette aptitude", "Elle est donc contingente en soi et nécessaire par un autre.", true),
        o("La durée change intrinsèquement", "Rāzī maintient son immutabilité intrinsèque."),
        o("Dieu est dans le temps", "Il est exalté au-dessus du temps."),
        o("La durée est plus parfaite que Dieu", "Elle dépend de Lui."),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["creation"], type: "vraifaux",
      affirmation: "Dans les Maṭālib, Rāzī affirme clairement que la durée est créée.",
      juste: false,
      pourquoi: "Les Maṭālib ne vont pas jusqu'à le dire expressément ; c'est dans le Tafsīr qu'il affirme que Dieu est Créateur du temps.",
    },
    {
      id: "e39", niveau: 4, notions: ["etalon", "dieu"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
      consigne: "Le dilemme de l'échappatoire (la mesure de la persistance, ou la condition de la mesure) est-il valide ?",
    },
    {
      id: "e40", niveau: 5, notions: ["dieu", "creation"], type: "formaliser",
      phrase: "Si la durée est le Nécessaire par soi, alors elle n'est pas le lieu de changements.",
      dictionnaire: { p: "la durée est le Nécessaire par soi", q: "la durée est le lieu de changements" },
      attendue: "p → ¬q",
    },
  ].sort((a, b) => a.niveau - b.niveau) as Chapitre["exercices"],
};
