import type { Chapitre } from "../types";
import type { Categorique, PointDeVue, Syllogisme, TypeCat } from "../types-termes";

const c = (type: TypeCat, sujet: string, predicat: string): Categorique => ({ type, sujet, predicat });
const sy = (majeure: Categorique, mineure: Categorique, conclusion: Categorique): Syllogisme => ({ majeure, mineure, conclusion });
const trad: PointDeVue = "traditionnel";
const bool: PointDeVue = "booleen";

/** Examen par espèces (Topiques II, 2) : Felapton. Le sujet « cadeau », l'espèce « cadeau empoisonné ». */
const ESPECES: Syllogisme = sy(c("E", "cadeau empoisonné", "bienfaisant"), c("A", "cadeau empoisonné", "cadeau"), c("O", "cadeau", "bienfaisant"));
/** Le lieu du genre (IV, 1) : Felapton encore. « La science est-elle le genre de la justice ? » */
const GENRE: Syllogisme = sy(c("E", "justice commutative", "science"), c("A", "justice commutative", "justice"), c("O", "justice", "science"));
/** Le lieu de la définition (II, 2) : Camestres. L'injustice se définit comme une nuisance volontaire. */
const DEFINITION: Syllogisme = sy(c("A", "injustice", "nuisance volontaire"), c("E", "action envers Dieu", "nuisance volontaire"), c("E", "action envers Dieu", "injustice"));
/** Le lieu du contraire de l'attribut (II, 7) : Celarent. */
const CONTRAIRE: Syllogisme = sy(c("E", "vice", "vertu"), c("A", "patience", "vice"), c("E", "patience", "vertu"));
/** Le prosyllogisme du lieu « le contraire suit le contraire » : Celarent. */
const PROSYLLOGISME: Syllogisme = sy(c("E", "vertu", "vice"), c("A", "courage", "vertu"), c("E", "courage", "vice"));
/** L'argument principal du même lieu, une fois la règle des contraires obtenue : Barbara. */
const SUIT: Syllogisme = sy(c("A", "contraire du courage", "vice"), c("A", "lâcheté", "contraire du courage"), c("A", "lâcheté", "vice"));
/** La forme brute, à deux prémisses négatives, que la source donnait : invalide. */
const DEUX_NEGATIVES: Syllogisme = sy(c("E", "courage", "vice"), c("E", "lâcheté", "courage"), c("A", "lâcheté", "vice"));
/** Le lieu du plus et du moins, rendu valide : Celarent. */
const PLUS_MOINS: Syllogisme = sy(c("E", "inférieur aux dieux", "omniscient"), c("A", "homme", "inférieur aux dieux"), c("E", "homme", "omniscient"));
/** Le lieu du propre (V, 4) : Felapton. */
const PROPRE: Syllogisme = sy(c("E", "géomètre", "infaillible"), c("A", "géomètre", "savant"), c("O", "savant", "infaillible"));
/** Une fausse maxime (II, 4) : de l'attribut particulier du genre à l'espèce. Invalide. */
const AILES: Syllogisme = sy(c("I", "animal", "ailé"), c("A", "homme", "animal"), c("I", "homme", "ailé"));
/** La maxime « ce qui se dit universellement du genre se dit de l'espèce » : Barbara. */
const MAXIME: Syllogisme = sy(c("A", "vertu", "acquise par l'exercice"), c("A", "courage", "vertu"), c("A", "courage", "acquise par l'exercice"));

export const lieux: Chapitre = {
  id: "lieux",
  titre: "Les lieux des Topiques",
  resume: "Ce qu'est un lieu (topos) : un critère d'inférence fondé sur des affinités et des répugnances d'attribution ; maxime, différence et précepte ; lieux communs et lieux propres ; l'ordonnance des livres II à VII ; les grands lieux et le mode qu'ils mettent en œuvre ; attaquer et défendre une thèse ; la postérité des lieux.",
  notions: [
    { id: "definition-lieu", nom: "Le lieu comme critère d'inférence : affinité et répugnance d'attribution" },
    { id: "noms-lieu", nom: "Topos, stoicheion, eidos ; pourquoi « lieu »" },
    { id: "lieu-dictum", nom: "Le lieu et le dictum de omni et de nullo ; le syllogisme dialectique" },
    { id: "maxime-precepte", nom: "Maxime, différence, précepte : les formes d'un lieu" },
    { id: "commun-propre", nom: "Lieux communs et lieux propres (espèces) ; la contraction" },
    { id: "ordonnance", nom: "L'ordonnance des livres II à VII ; lieux destructifs et constructifs ; intrinsèques et extrinsèques" },
    { id: "reciprocite", nom: "Les modalités d'attribution et le critère de réciprocité" },
    { id: "examen-especes", nom: "Le lieu de l'examen par espèces et de l'objection (Felapton)" },
    { id: "lieu-definition", nom: "Les lieux de la définition (Camestres)" },
    { id: "lieu-contraires", nom: "Les lieux des contraires : le contraire de l'attribut, le contraire suit le contraire" },
    { id: "plus-moins", nom: "Le lieu du plus et du moins" },
    { id: "lieu-semblable", nom: "Les lieux du semblable, des cas et des coordonnés ; le raisonnement par supposition" },
    { id: "genre-propre", nom: "Les lieux du genre et du propre" },
    { id: "usage-lieux", nom: "Se servir des lieux pour attaquer ou défendre une thèse" },
    { id: "posterite", nom: "La postérité des lieux : Cicéron, Boèce, les médiévaux, Perelman" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Ce qu'est un lieu",
      blocs: [
        {
          b: "p",
          t: "Le titre grec des *Topiques* vient de *topos*, « lieu ». On s'attendrait à trouver en tête du traité ce qu'est un lieu : on ne l'y trouve pas. Aristote ne définit nulle part le lieu, pas plus qu'il ne définit l'*endoxon*, l'attaque (*epicheirèma*) ou l'instrument ; il s'en sert comme d'un outil que ses auditeurs connaissent. Bocheński, De Pater et Brunschwig l'ont noté, et c'est pourquoi toute étude des lieux commence par une reconstruction. Ce chapitre suit surtout celle d'Y. Pelletier, en la confrontant à ses prédécesseurs. Les notions qu'un lieu suppose (opinion admise, problème, instruments) sont présentées au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » ; les règles du jeu où l'on s'en sert, au chapitre « Le jeu dialectique : questionneur et répondant ».",
        },
        {
          b: "def",
          titre: "lieu (topos) : la définition par la fonction",
          t: [
            "Aristote ne caractérise le lieu que par son service, comme il le fait des instruments (voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments ») : les lieux sont ce qui permet de monter, contre n'importe quel problème, une attaque abondante, et le livre VII (chap. 5) les déclare énumérés de façon pratiquement suffisante. Dans la *Rhétorique* (II, 26), il donne l'unique formule qui s'en approche : l'**élément**, ou **lieu**, est ce en quoi viennent tomber beaucoup d'enthymèmes, c'est-à-dire un cadre général où se rangent beaucoup de raisonnements particuliers.",
            "C'est une définition par la fonction, comme on dirait d'une clé qu'elle sert à ouvrir, sans rien dire de sa forme ni de son métal. Les sections suivantes disent ce que le lieu est : un critère d'inférence, fondé sur des affinités et des répugnances entre notions.",
          ],
        },
        {
          b: "rem",
          titre: "le lieu n'est pas l'instrument",
          t: "L'acte du dialecticien comprend deux gestes qu'on confond souvent. Le premier recueille et classe les opinions admises, en jugeant par une sorte d'intuition que telle opinion est bien recevable : c'est l'affaire de l'**instrument**. Le second choisit, parmi les opinions ainsi réunies, celles qui porteront contre la thèse examinée : c'est l'affaire du **lieu**. Aristote ne l'explique pas en ces termes, et ses commentateurs hésitent : Thionville fait de l'instrument un lieu rudimentaire, Le Blond y voit un moyen d'investigation plus général, De Pater avoue ne pas apercevoir le lien entre les deux. La distinction est celle de Pelletier ; elle s'accorde avec les définitions par la fonction.",
        },
        { b: "h", t: "Ce qu'on a dit du lieu après Aristote" },
        {
          b: "cartes",
          items: [
            { titre: "Théophraste", t: "Le disciple d'Aristote décrit le lieu comme un principe, ou élément, qu'on garde présent à l'esprit pour trouver ses prémisses sur chaque question. Le texte nous vient par Alexandre d'Aphrodise, commentateur des *Topiques*." },
            { titre: "Cicéron, Quintilien, Boèce", t: "Le lieu est le **siège de l'argument** (*sedes argumenti*) : l'endroit où l'on va le chercher, comme on cherche le gibier là où il vit." },
            { titre: "Les scolastiques", t: "Alexandre, Albert le Grand, Pacius, Maurus, Jean de Saint-Thomas, Toletus, Fonseca paraphrasent Aristote, reprennent Cicéron pour la définition et Boèce pour la division en maximes et en différences, et ne gardent presque rien de la théorie aristotélicienne de l'instrument." },
            { titre: "Les modernes : une région", t: "« Siège d'un argument » (Cooper), « régions hantées par les arguments » (Ross), source d'arguments (McBurney), zones où les idées se groupent par espèces (Brake)." },
            { titre: "Les modernes : une rubrique, une machine", t: "Perelman y voit les rubriques sous lesquelles on classe les arguments ; Brunschwig, une machine à produire des prémisses à partir d'une conclusion donnée, ce qui décrit bien la fonction." },
            { titre: "Le reproche de Pelletier", t: "Toutes ces images sont statiques. Un lieu n'est pas un tiroir où l'on range des arguments : c'est ce qui permet de choisir parmi les opinions admises celle qui portera." },
          ],
        },
        {
          b: "p",
          t: "Trois commentateurs ont rattaché la théorie des lieux à la vie réelle de l'esprit : Thionville, Grimaldi et De Pater. Leurs lacunes tiennent à trois points que ce chapitre reprend : le rapport du lieu à l'instrument (ci-dessus), la nature de l'espèce et la différence entre lieu propre et lieu commun (voir plus bas).",
        },
        { b: "h", t: "Un nom, plusieurs mots grecs" },
        {
          b: "cartes",
          items: [
            { titre: "topos", t: "Le lieu, l'endroit où l'on trouve. Un lieu **commun** (*koinos topos*) est celui qui communique à plusieurs problèmes." },
            { titre: "stoicheion", t: "L'élément ; le mot dit aussi la lettre de l'alphabet et l'élément d'une preuve. Aristote l'emploie indifféremment avec *topos* : c'est, dit-il, la même chose qu'il nomme élément et lieu (*Rhétorique* II, 26)." },
            { titre: "eidos", t: "L'espèce. Dans les *Topiques* et la *Rhétorique*, c'est le nom du lieu propre, c'est-à-dire du lieu resserré sur un genre de problèmes." },
          ],
        },
        {
          b: "p",
          t: "Aristote donne deux sens à « élément » (*Métaphysique* Δ, 3) : ce qui est premier dans une chose, et, par extension, ce qui est un, petit, simple et utile à plusieurs. Le lieu est un élément dans le second sens : petit, un, le même dans une infinité de problèmes. Il l'est aussi, d'une certaine façon, dans le premier : il est le fondement dernier de l'argument, car, une fois reconnue telle propriété des contraires ou de la définition, il ne reste qu'à préciser quels contraires, quelle définition. Mais le lieu n'est ni l'un des termes ni l'une des propositions de l'argument : il lui reste extérieur. Il y a une tension apparente : la *Physique* (IV, 1) dit que le lieu naturel n'est pas un élément. Elle se lève si l'on voit dans l'emploi du mot une analogie, non une identité d'essence.",
        },
        { b: "h", t: "Pourquoi « lieu » ?" },
        {
          b: "liste",
          num: true,
          items: [
            "**Le lieu naturel où l'on trouve** : le gibier, le métal, la plante ont leur habitat ; les arguments aussi (Cicéron, Quintilien, Boèce ; Cope, au XIXᵉ siècle).",
            "**Le lieu de la mémoire** : en mnémotechnique, quelques lieux confiés à la mémoire suffisent à rappeler les choses ; de même, des lieux peu nombreux nous font trouver et retrouver les arguments (*Topiques* VIII, 14, 163b22-24 ; De Pater).",
            "**Le lieu physique d'Aristote** : selon Pelletier, le lieu mnémonique prolonge historiquement le lieu naturel de la *Physique*, et le lieu d'argument prolonge le lieu mnémonique. La parenté avec le lieu physique est réelle, non métaphorique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Limite première (*Physique* IV, 4)", t: "Le lieu physique est la limite immobile première de ce qui contient. Le lieu dialectique circonscrit de près l'argument qui s'y loge ; Théophraste le dit déterminé quant à sa compréhension." },
            { titre: "Immobile", t: "Il est une règle fixe : « les contraires s'attribuent aux contraires », « définition et défini ont mêmes sujets et mêmes attributs »." },
            { titre: "Extérieur et séparable", t: "Il n'est ni un terme ni une proposition de l'argument, et il n'est pas donné dans la discussion : on s'en sert sans le dire." },
            { titre: "Indépendant", t: "Beaucoup d'arguments viennent s'y loger tour à tour : il est indéterminé quant aux cas singuliers qu'il contient." },
          ],
        },
        {
          b: "rem",
          titre: "lieux mobiles, arguments apparents",
          t: "D'après Pelletier, Aristote note que certains lieux sont « mobiles » (*Topiques* II, 5 ; *Rhétorique* II, 23) : leur validité varie avec la matière, et ils exposent à des arguments seulement apparents. Le dialecticien préfère les lieux immobiles. Le lieu physique a de plus une puissance : chaque corps va vers son lieu propre et s'y conserve (*Physique* IV, 5). Le lieu d'argument en a une comparable : la raison, déplacée par un problème, est attirée vers ce qui en infère la solution, parce que c'est là qu'elle juge avec rigueur.",
        },
      ],
    },
    {
      id: "critere",
      titre: "Le lieu, critère d'inférence",
      blocs: [
        {
          b: "p",
          t: "Un problème a deux contradictoires : « c'est » et « ce n'est pas ». Le dialecticien en retient une comme position initiale ; **attaquer, c'est conclure l'autre**. L'acte décisif est le choix du point d'attaque, comme celui d'un général qui cherche, devant une citadelle, l'endroit où elle cédera. Un bon argument dialectique est d'abord un bon choix de prémisses.",
        },
        {
          b: "def",
          titre: "lieu : critère d'inférence",
          t: "Un **lieu** est le critère par lequel le dialecticien juge que certaines prémisses, tirées de ce qu'on admet au sujet des termes du problème, entraînent la contradictoire de la thèse. Parmi toutes les opinions admises sur ces termes, il désigne celles dont le choc sera le plus rude. En une phrase : c'est une relation entre une opinion admise et un énoncé en question, qui rend l'une incompatible avec l'autre.",
        },
        {
          b: "def",
          titre: "affinité et répugnance d'attribution",
          t: [
            "Une **affinité d'attribution** est une compatibilité entre deux notions : l'une se dit volontiers de ce dont l'autre se dit, ou se connaît par les mêmes attributs. Une **répugnance** est une incompatibilité. Les unes et les autres découlent de la relation logique qu'on a admise entre les notions : tenir A pour la définition de B, pour son genre, son contraire, sa cause ou son semblable, c'est s'engager sur ce qui peut et ne peut pas leur être attribué.",
            "Un lieu est cette conséquence mise au service d'une attaque. Comme le dialecticien attaque, il cherche surtout des répugnances.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Définition et défini", t: "Ils se disent des mêmes sujets et se connaissent par les mêmes attributs. Si la philosophie est définie comme la recherche de la vérité, tout ce qu'on dit de la recherche de la vérité se dit de la philosophie." },
            { titre: "Contraires", t: "Ils ne se disent pas du même sujet en même temps, et leurs attributs sont contraires. Si l'on admet que la haine entraîne la trahison, on attend la fidélité chez celui qui aime." },
            { titre: "Genre et espèce", t: "Ce qui se dit universellement du genre se dit de chaque espèce ; ce qui manque à une espèce manque au genre pris universellement." },
            { titre: "Plus et moins", t: "Ce qui manque à celui qui devrait le plus en disposer manque a fortiori à celui qui devrait en disposer moins." },
            { titre: "Cause et effet", t: "Ils vont ensemble : l'un n'existe ni ne varie sans l'autre. Si l'on peut séparer les deux, ou faire varier l'un sans que l'autre varie, ce n'était pas une cause et son effet." },
          ],
        },
        {
          b: "p",
          t: "Platon avait déjà vu la chose du côté des genres. Dans le *Sophiste* (253b-c), l'Étranger demande s'il ne faut pas une science pour dire quels genres s'accordent entre eux et lesquels s'excluent, comme il faut savoir quelles lettres s'assemblent en mots : c'est, dit-il, l'œuvre de la dialectique. La possibilité même du jugement suppose que certains concepts s'associent et que d'autres s'excluent. Aristote en tire un outil pour la discussion.",
        },
        { b: "h", t: "Un savoir qu'on possède avant de le connaître" },
        {
          b: "p",
          t: "Le lieu dialectique est un donné naturel, d'un usage facile et rudimentaire. Quiconque discute en use, mieux ou moins bien : les lieux ne sont pas des secrets d'initiés. C'est ce qui rend possible un art (l'argument de *Rhétorique* I, 1 est donné au chapitre « La dialectique d'Aristote : endoxe, problème, instruments », section « Puissance, art, exercice »). On argumente bien avant de connaître les lieux, comme on parle bien avant d'étudier la grammaire.",
        },
        {
          b: "p",
          t: "Cette pratique repose sur une expérience préscientifique. Chacun sent qu'une même notion peut servir à se représenter plusieurs choses (c'est l'universalité), et qu'elle dit tantôt l'essence d'une chose, tantôt un caractère seulement accidentel. En pressentant dans « animal », « intelligent », « bipède » et « apte à rire » des manières différentes de se représenter l'homme, on distingue confusément genre, différence, accident et propre. Cette réflexion confuse suffit à choisir les bonnes opinions admises ; la logique la rendra distincte. La **capacité dialectique** est l'aptitude à discerner sans peine, dans un problème, l'inférence que commandent les relations admises entre ses termes et d'autres termes : définition et défini, contraire et contraire, cause et effet. Son critère est l'expérience commune des sympathies et des antipathies constantes entre sortes de concepts.",
        },
        {
          b: "p",
          t: "Ces lieux ne relèvent d'aucune science particulière : ils sont communs à toutes, donc accessibles au profane. C'est ce qui permet au dialecticien de discuter n'importe quel sujet sans compétence propre. Ils bénéficient en outre d'une reconnaissance intersubjective : celui qui est de bonne foi ne peut les contester sans se discréditer. Aristote cite ainsi (*Topiques* III, 2) que, si une classe est absolument meilleure qu'une autre, le meilleur de la première est meilleur que le meilleur de la seconde. Parmi les lieux communs aux disciplines, Panis relève l'être, le même, le contraire, le passage du genre à l'espèce, l'addition ; il y voit le moyen, pour la dialectique, de justifier une position en invalidant celles de ses rivales (voir le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de l'argumentation formelle).",
        },
        {
          b: "def",
          titre: "les deux fonctions du lieu",
          t: "Le lieu a une fonction de **preuve** : il fonde la validité de l'argument, parce qu'il dit pourquoi telles prémisses entraînent telle conclusion. Il a une fonction de **recherche** : il donne le signalement des prémisses à repérer parmi les opinions admises. La seconde dépend de la première : on cherche dans telle direction parce que, de là, une inférence est assurée. De Pater le résume : le lieu est une formule de recherche et de preuve à la fois.",
        },
      ],
    },
    {
      id: "dictum",
      titre: "Le lieu, le syllogisme et le dictum de omni et de nullo",
      blocs: [
        {
          b: "p",
          t: "Reste une difficulté de principe. Un lieu fonde une inférence, mais les prémisses d'un argument dialectique sont seulement admises : on n'en voit ni la vérité ni, par définition, le rapport évident entre leurs termes. Or il n'y a pas de syllogisme sans saisie assurée du rapport que le **dictum de omni et de nullo** exprime (voir le chapitre « Le syllogisme catégorique » : ce qui se dit de tout ou de nul d'un sujet se dit ou se nie de tout ce qui tombe sous lui). Comment inférer valablement à partir de prémisses seulement admises ?",
        },
        {
          b: "p",
          t: "Aristote ne demande pas une théorie fine du syllogisme à qui pratique la dialectique : il juge suffisant d'en donner, au début des *Topiques* (I, 1), une présentation sommaire. L'analyse formelle poussée appartient aux *Premiers Analytiques*, utiles à qui vise la science.",
        },
        {
          b: "h",
          t: "Le syllogisme dialectique est-il celui des Premiers Analytiques ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse de la différence", t: "De Pater (qui lui applique le schéma d'argument de Toulmin : voir le chapitre « La structure d'un argument » de l'argumentation formelle) et Brunschwig soutiennent que le raisonnement des *Topiques* n'a pas la structure à trois termes des *Premiers Analytiques* : on chercherait en vain, dans les *Topiques*, trois termes combinés deux à deux. De Pater ajoute que le mot « syllogisme » y a plusieurs sens." },
            { titre: "Thèse de l'unité", t: "Pelletier, avec Grimaldi et Berti, soutient que le syllogisme est le même en science, en dialectique et en rhétorique ; seule la matière change. Grimaldi s'appuie sur la définition de *Premiers Analytiques* I, 1, commune aux trois usages ; l'unité est discutée (Braun, Evans)." },
            { titre: "Les arguments de l'unité", t: "(1) Les *Premiers Analytiques* ne décrivent pas un syllogisme « analytique » opposé au dialectique : ils traitent du syllogisme comme tel, quelle que soit la matière, vraie, admise ou seulement apparente. (2) Aristote renvoie sans nuance d'un traité à l'autre : *Premiers Analytiques* I, 30 renvoie aux *Topiques* pour le choix des propositions, et dit que la voie est la même pour tous ; la *Rhétorique*, plus tardive, cite les deux. (3) Le moyen terme n'est pas absent des *Topiques* : il s'y présente sous forme de relation logique." },
          ],
        },
        {
          b: "p",
          t: "La démonstration n'est qu'une espèce de raisonnement (voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments »). Quand Aristote parle de se procurer des syllogismes en abondance, il note que certaines prémisses associent des sujets et des attributs selon l'opinion admise, d'autres selon la vérité, mais que la méthode est la même. Ce qui distingue le syllogisme dialectique, c'est donc sa matière, et c'est aussi sa forme d'inférence. Il y a là une double définition : les raisonnements dialectiques et rhétoriques sont ceux à propos desquels nous fournissons des lieux (*Rhétorique* I, 2).",
        },
        {
          b: "def",
          titre: "d'où vient la force d'un argument dialectique",
          t: [
            "Tout énoncé, qu'il soit vrai, admis ou apparent, relie son sujet à son attribut sous une certaine relation : l'attribut est la définition du sujet, ou sa cause, ou son contraire, ou un plus par rapport à lui. Sans savoir si l'énoncé est vrai, l'esprit sait quelle relation il suppose, et cette relation entraîne des conséquences universelles : si A est la définition de B, tout B est A.",
            "C'est cette évidence logique, et non l'évidence des choses, qui joue le rôle de moyen terme effectif. L'endoxalité déplace ainsi le point d'appui de la rigueur formelle : faute de voir le rapport réel des termes, on s'appuie sur la modalité de l'attribution, qui est immédiatement connaissable. Le lieu est la perception, puis la description, de cette inférence. **Reconnaître un lieu, c'est reconnaître une situation logique où l'application du dictum est assurée** : un moyen terme y lie ou y sépare les deux extrêmes.",
          ],
        },
        {
          b: "ex",
          titre: "des exemples de relations qui fondent la force d'un énoncé",
          t: [
            "« L'homme est animal raisonnable » : relation de définition. Si on l'admet, tout homme est animal raisonnable, et tout animal raisonnable est homme.",
            "« Cette réponse est intelligente » : relation de cause, la réponse étant l'effet d'une intelligence.",
            "« Le mal n'est pas un bien » : relation de contraires.",
            "« Les hommes ne sont pas des dieux » : relation de plus à moins (les dieux sont supérieurs aux hommes).",
          ],
        },
        {
          b: "p",
          t: "L'exemple « tout animal raisonnable est apte à rire ; tout homme est animal raisonnable ; donc tout homme est apte à rire », donné au chapitre « La dialectique d'Aristote : endoxe, problème, instruments », montre la même chose : la matière peut être identique, ce qui diffère est le fondement de l'accord. Chez Aristote, savoir ce qu'est une chose, c'est savoir pourquoi (*Seconds Analytiques* II, 2) : c'est pourquoi la définition peut être le moyen terme d'une démonstration, alors que le lieu de la définition n'en suppose que la relation.",
        },
        {
          b: "rem",
          titre: "un acte complexe et des photographies jaunies",
          t: "Brunschwig décrit le syllogisme comme un acte complexe : on y affirme à la fois que l'inférence est valide et que les prémisses sont vraies. Le lieu est l'affirmation de validité propre aux arguments non démonstratifs. Pelletier compare le dialecticien à celui qui date une personne d'après des photographies jaunies : il conclut vraiment à propos de la personne, mais en s'appuyant sur ce qu'il sait de la fidélité des photographies, non sur la personne elle-même. De même, l'argument dialectique valide conclut sur les choses à partir de représentations de la raison : d'où sa force (la validité de la forme) et sa faiblesse (un appui incertain pour conclure sur le réel).",
        },
        {
          b: "histoire",
          titre: "être de raison et être de nature",
          t: "Les notions de genre, d'espèce, de propre, de définition sont des êtres de raison, que le chapitre « La dialectique d'Aristote : endoxe, problème, instruments » explique avec Thomas d'Aquin : c'est pourquoi la dialectique s'étend à tout, et pourquoi le lieu, relation entre êtres de raison, est extrinsèque à la chose et ne donne qu'une conclusion probable. La tradition arabe a une théorie voisine : les *maʿqūlāt thāniya*, les intelligibles seconds, sont l'objet de la logique.",
        },
        { b: "h", t: "Le test d'un lieu : l'universalité" },
        {
          b: "p",
          t: "La relation logique que décrit un lieu doit entraîner une conséquence **universelle**. C'est le test d'un bon lieu. Aristote rejette, au livre II (chap. 4), la prétendue maxime selon laquelle ce qui appartient au genre appartient à l'espèce : elle n'est vraie que de ce qui appartient universellement au genre, non de ce qui lui appartient en partie. De ce que certains animaux ont des ailes, on ne peut conclure que l'homme, espèce d'animal, en ait.",
        },
        {
          b: "syllogisme",
          syllogisme: AILES,
          titre: "un lieu faux : du particulier du genre à l'espèce",
          legende: "Quelque animal est ailé ; tout homme est animal ; donc quelque homme est ailé. Les prémisses sont vraies, la conclusion est fausse. Le moyen « animal » n'est distribué dans aucune prémisse (particulière dans la majeure, prédicat d'une affirmative dans la mineure) : c'est le sophisme du moyen non distribué. Avec une majeure universelle (tout animal est vivant), l'inférence serait celle de Barbara.",
        },
        {
          b: "piege",
          titre: "le dictum n'explique pas tout argument : une thèse d'école",
          t: [
            "Selon une école de lecture (Pelletier, Grimaldi, Berti), tout argument, démonstratif, dialectique ou rhétorique, participe d'une façon ou d'une autre du dictum de omni et de nullo : plus la matière s'y prête, plus l'argument est ferme, et même le plus faible doit y participer sans quoi il n'emporterait aucune adhésion. Ce qui fait la fermeté d'un syllogisme est évident et ne prête pas à fausseté : il se résout dans le dictum, lui-même appuyé sur le principe de non-contradiction.",
            "C'est une **thèse d'école**, non un théorème. Le dictum justifie directement les modes parfaits de la première figure ; les autres modes catégoriques s'y ramènent par la réduction (voir le chapitre « La réduction à la première figure »). Mais l'induction, le raisonnement par supposition et la réduction à l'impossible obéissent à d'autres schémas (*Premiers Analytiques* II, 23-27). Elle ne dit donc rien de la validité des lieux qui ne sont pas des syllogismes catégoriques, dont le chapitre « L'Organon, la dialectique et les sophismes » rappelle déjà qu'ils sont nombreux.",
          ],
        },
        {
          b: "p",
          t: "Il reste une idée féconde : les lieux suggèrent des formes d'argument en les réservant à certaines matières (contraires, plus et moins, définition…), et leur rigueur se montre en les ramenant, quand la matière le permet, à un mode évident de la première figure (Barbara, Celarent). C'est l'analogue de la réduction des figures 2 et 3 à la première, mais fondée sur la matière et non sur la seule forme. Les fiches de la section « Les grands lieux » indiquent, pour chacun, le mode qu'il met en œuvre quand il en a un.",
        },
      ],
    },
    {
      id: "formes",
      titre: "Maxime, différence, précepte : comment on énonce un lieu",
      blocs: [
        {
          b: "p",
          t: "Un lieu est un fait logique ; on peut l'énoncer de plusieurs façons. Il faut distinguer ce que fait spontanément le dialecticien (choisir ses points d'attaque) et la mise en formules qu'en donnent Aristote, puis Cicéron et Boèce. Ceux qui n'étudient que les formulations croient que chaque auteur invente son système, et que l'art des lieux change au gré des écoles. Pelletier soutient qu'ils décrivent tous une même réalité naturelle ; Eleonore Stump défend au contraire que la discipline a changé entre Aristote et Boèce, avec une méthode plus ordonnée chez Boèce. On confond souvent le lieu et sa formule, comme on appellerait « homme » l'image d'un homme.",
        },
        {
          b: "ex",
          titre: "on use d'un lieu sans en connaître la formule",
          t: [
            "« Si toi, l'expert, tu ne le sais pas, moi non plus. » Cet argument de bon sens applique le lieu du plus et du moins : si l'attribut manque à ce à quoi il appartiendrait le plus vraisemblablement, il manque à ce à quoi il appartiendrait moins (*Topiques* II, 10).",
            "Quand la validité même du lieu est en cause, on le fait d'abord admettre. Dans le *Protagoras* (332a-e), Socrate commence par obtenir qu'à un contraire ne s'oppose qu'un seul contraire, avant d'argumenter sur la sagesse et la tempérance : toutes deux sont contraires à la folie, donc elles sont identiques.",
          ],
        },
        {
          b: "argument",
          premisses: ["∀x∀y∀z((C(x, y) ∧ C(z, y)) → x = z)", "C(a, c)", "C(b, c)"],
          conclusion: "a = b",
          legende: "Avec C(x, y) pour « x est contraire de y », a pour la sagesse, b pour la tempérance, c pour la folie. La première prémisse est la maxime que Socrate se fait accorder ; sans elle, les deux autres ne donnent rien. L'argument se lit en logique du premier ordre, non comme un syllogisme catégorique.",
        },
        { b: "h", t: "La maxime" },
        {
          b: "def",
          titre: "maxime (maxima propositio)",
          t: "La **maxime** est la formulation la plus dépouillée d'un lieu : un énoncé général qui dit, selon une relation logique, quel statut échoit à l'un des corrélatifs par rapport à l'autre. Boèce, reprenant Cicéron pour qui le lieu est le siège de l'argument, appelle d'abord « lieu » la **proposition maxime** : une proposition connue d'elle-même, sans antérieur qui la démontre, dont toute proposition qui en dépend tire sa force. On la dit « maxime » ou « proposition » à cause de la primauté, de la puissance et de l'universalité des relations qu'elle formule. Aristote ne donne pas ces maximes de façon systématique : il les écrit de-ci de-là (*Topiques* II, 4 et 7 ; *Rhétorique* II, 23).",
        },
        {
          b: "p",
          t: "Voici les maximes de la relation du genre à l'espèce que Pelletier dresse. Elles sont douze chez lui ; on en retient neuf, chacune contrôlée par un diagramme (trois des douze redoublent d'autres ou demandent des précisions). Les quatre dernières lignes de la liste supposent que la division du genre en espèces soit exhaustive ; celles qui s'appuient sur l'existence d'une espèce supposent qu'elle ne soit pas vide.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui se dit universellement du genre se dit de l'espèce (Barbara).",
            "Ce qui se dit du genre en partie se dit d'au moins une de ses espèces (division exhaustive).",
            "Le genre se dit de tout ce dont l'espèce se dit (Barbara).",
            "Si le genre se dit d'un sujet, au moins l'une de ses espèces se dit du même sujet (division exhaustive).",
            "Ce qui se dit d'une espèce se dit au moins en partie du genre (Darapti ; l'espèce n'est pas vide).",
            "Ce qui se dit de toutes les espèces se dit universellement du genre (division exhaustive).",
            "Ce qui répugne au genre répugne à l'espèce (Celarent).",
            "Ce qui répugne à une espèce ne se dit pas universellement du genre (Felapton ; l'espèce n'est pas vide).",
            "Ce qui répugne à toutes les espèces répugne au genre (division exhaustive).",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: MAXIME,
          titre: "la première maxime en acte : Barbara",
          legende: "Toute vertu s'acquiert par l'exercice ; le courage est une vertu ; donc le courage s'acquiert par l'exercice. La maxime commande de choisir ces deux prémisses ; elle n'est pas elle-même l'une d'elles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Maximes des contraires (1)", t: "Les contraires ne s'attribuent pas en même temps au même sujet : ce dont le contraire appartient au sujet n'appartient pas à ce sujet." },
            { titre: "Maximes des contraires (2)", t: "Un attribut ne convient pas à un sujet incapable de recevoir son contraire." },
            { titre: "Maximes des contraires (3)", t: "Le contraire de l'attribut convient au contraire du sujet, quand la suite est assurée (lieu « le contraire suit le contraire »)." },
            { titre: "Maximes des contraires (4)", t: "Un même sujet est susceptible de contraires, mais non à la fois." },
            { titre: "Maximes de la définition", t: "Ce qui se dit de la définition se dit du défini, et inversement ; la définition se dit des sujets du défini, et le défini des sujets de la définition. Ces quatre maximes tiennent parce que définition et défini se réciproquent." },
          ],
        },
        {
          b: "piege",
          titre: "ne pas confondre le lieu et une prémisse",
          t: "Un lieu ne dit pas une vérité sur la matière traitée : il décrit la forme de l'argument. Thionville, Gardeil, et De Pater parfois, le prennent pour une prémisse (« propositions exprimant les vérités probables les plus universelles »). Mais une maxime met en relation trois termes et décrit la structure de l'argument ; elle n'est pas plus une prémisse que le principe de non-contradiction, qui est présupposé par tout argument sans en faire partie. La maxime « ce qui appartient universellement au genre appartient à l'espèce » commande de choisir deux prémisses, ici « le courage est une vertu » et « la vertu s'acquiert par l'exercice » ; elle n'est ni l'une ni l'autre. Au sens strict, le lieu est une affinité ou une répugnance d'attribution entre concepts ; la maxime n'en est que la représentation, comme le concept « espèce » n'est pas l'homme réel.",
        },
        {
          b: "rem",
          titre: "le double sens du mot « proposition »",
          t: "Boèce admet que la maxime entre tantôt matériellement dans les syllogismes, tantôt leur donne seulement leur fermeté. Pelletier explique cette hésitation par un double sens du mot « proposition » : tantôt la formule d'une relation logique, tantôt un énoncé posé dans l'argument sur la matière discutée. Boèce confond ce que Aristote distingue : le lieu, et son énoncé.",
        },
        { b: "h", t: "La différence" },
        {
          b: "def",
          titre: "différence de maxime (differentia maximarum)",
          t: "La multitude des maximes se ramène à un petit nombre de **différences** : chacune est la relation logique d'où procède tout un groupe de maximes (contraires, définition, genre, tout et partie, plus et moins, semblable). Boèce, pour qui le lieu est en un premier sens la maxime, appelle en un second sens « lieu » la différence, c'est-à-dire le titre sous lequel on range les maximes ; on peut aussi appeler « lieu » ou « élément » la différence elle-même, puisqu'elle contient les lieux qui en dérivent. Réduire à peu de différences les rend mémorisables : plus un lieu est universel, moins il y en a.",
        },
        {
          b: "piege",
          titre: "des différences sans maximes",
          t: "Cicéron ne présente que les différences, sans les maximes (voir la dernière section). C'est maniable, mais la différence seule ne sert à rien : ce qui permet d'argumenter, c'est l'affinité d'attribution qu'elle recouvre, non l'étiquette (« contraires », « définition »). L'apprenti doit alors retrouver lui-même le mécanisme de chaque lieu. Cette réduction a conduit à croire en deux méthodes distinctes, celle du rhéteur (Cicéron) et celle du dialecticien (Aristote) ; Maurus, Toletus et Fonseca notent que le lieu semble compris différemment chez les deux.",
        },
        { b: "h", t: "Le précepte" },
        {
          b: "def",
          titre: "précepte",
          t: "Le **précepte** est le lieu sous forme de règle d'emploi, à l'impératif ou à l'infinitif : « regarder à quoi… », « examiner si… », « on doit… ». Aristote veut rendre capable de reconnaître la matière et la forme des attaques possibles, non dresser un catalogue : chaque lieu s'incarne donc dans un précepte qui marque l'usage et les limites de l'affinité d'attribution. Il mentionne ou non la différence et la maxime.",
        },
        {
          b: "p",
          t: "Stump écrit qu'un lieu est d'abord une stratégie ; De Pater y voit d'abord une loi d'inférence. Ce débat est factice : précepte et maxime sont deux formulations d'un même lieu. Selon l'ordre de la genèse d'un argument, le lieu est une règle (quelles données choisir) ; selon son fondement, une loi logique. Théophraste opposait déjà le précepte au lieu, et faisait du précepte le principe du lieu comme le lieu est celui de l'attaque ; Pelletier juge qu'il renverse l'ordre, puisqu'il faut avoir conscience de la maxime pour écrire le précepte. Le précepte se rapporte au lieu comme la règle morale à la connaissance du bien, ou les principes d'ingénierie aux lois physiques.",
        },
        { b: "h", t: "Le lieu complet" },
        {
          b: "cartes",
          items: [
            { titre: "1. La différence", t: "La famille du lieu, c'est-à-dire la relation logique d'où il procède." },
            { titre: "2. Le précepte", t: "Ce qu'il faut faire : les vérifications à opérer sur les opinions admises." },
            { titre: "3. La maxime", t: "Pourquoi cela vaut : la loi logique qui justifie l'inférence." },
            { titre: "4. L'exemple", t: "Un problème où le lieu s'applique, avec ses prémisses." },
            { titre: "5. L'utilité et les limites", t: "Les circonstances de son emploi : détruit-il, établit-il ? À quelles conditions ?" },
          ],
        },
        {
          b: "p",
          t: "Aristote en omet souvent quelques-uns. Sans le précepte, on sait que l'argument vient d'un lieu, mais pas comment le trouver ; sans la maxime, on ne voit pas pourquoi il est valide.",
        },
        {
          b: "ex",
          titre: "un lieu complet : le sujet est-il susceptible du contraire ? (Topiques II, 7)",
          t: [
            "**Différence** : à partir du contraire de l'attribut.",
            "**Précepte** : si l'on pose un attribut qui a un contraire, examiner si le sujet est susceptible du contraire.",
            "**Maxime** : un attribut ne peut convenir à un sujet auquel répugne absolument son contraire.",
            "**Exemples d'Aristote** : (a) « la haine suit la colère » : la colère est dans l'irascible ; si la haine y était, son contraire, l'amour, y serait aussi ; or l'amour est dans le concupiscible ; donc la haine ne s'ensuit pas. (b) « le concupiscible ignore » : s'il était susceptible d'ignorance, il le serait du contraire, le savoir ; or on n'admet pas qu'il soit susceptible de savoir ; donc il n'ignore pas. Un exemple actuel : « cette table est savante ? » Le contraire de savant est ignorant ; une table ne peut pas être ignorante ; elle n'est donc pas savante.",
            "**Utilité et limites** : le lieu détruit ; il montre qu'un attribut ne peut appartenir au sujet. Il n'établit rien : montrer que le sujet est susceptible du contraire établit seulement que l'attribut peut lui appartenir.",
          ],
        },
        {
          b: "ex",
          titre: "un lieu qui paraît n'être qu'un conseil : le nom plus connu (Topiques II, 4)",
          t: "Un lieu qui semble relever de la rhétorique est pourtant un vrai lieu. Le conseil est de demander les prémisses sous le nom le plus connu : le même comportement est « précis » ou « pointilleux », « curieux » ou « indiscret », selon le mot choisi, et le répondeur accorde plus volontiers ce qui se présente sous un nom familier et favorable. De Pater n'y voit qu'un conseil pratique ; Pelletier y retrouve les cinq éléments : la différence (le nom plus connu), le précepte (formuler la demande en des termes où son caractère admis ressort), la maxime (ce qui s'attribue sous des mots plus manifestes s'attribue aussi sous des mots moins manifestes : reconstruction de Pelletier, non texte d'Aristote), un exemple (attaquer « le savant n'est ni pointilleux ni indiscret » par : tout curieux est indiscret, tout savant est curieux, donc tout savant est indiscret), l'utilité (pour établir comme pour détruire).",
        },
        { b: "h", t: "Les quatre sens du mot « lieu » chez Pacius" },
        {
          b: "p",
          t: "Pacius (1605), qui commente Aristote, distingue quatre emplois. Pelletier ajoute que manque le sens principal : le lieu comme critère naturel de sélection, affinité entre corrélatifs logiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Axiome général sans limite de genre", t: "Utilisable dans toute discussion : « ce dont le contraire se dit en plusieurs sens est homonyme »." },
            { titre: "2. Axiome général réservé à un genre de discussion", t: "Genre, définition, propre, accident : on l'appelle proprement une **espèce**. « Le genre ne s'attribue pas paronymement à l'espèce » : un paronyme est un nom dérivé d'un autre, comme « courageux » de « courage » ; la couleur est le genre de la blancheur, on dit « la blancheur est une couleur », non « est colorée »." },
            { titre: "3. Les notes distinctives des axiomes", t: "Ce sont les différences des maximes : celles qui sortent des contraires, ou des coordonnés (« ce dont le coordonné se dit en plusieurs sens est homonyme »)." },
            { titre: "4. Tout précepte menant à l'abondance de propositions", t: "« On doit voir si le contraire se dit en plusieurs sens »." },
          ],
        },
      ],
    },
    {
      id: "communs-propres",
      titre: "Lieux communs et lieux propres",
      blocs: [
        {
          b: "p",
          t: "Aristote distingue dans la *Rhétorique* (I, 2) les **lieux communs**, valables pour tout sujet, et les **espèces** (*eidè*), propositions propres à un genre de sujets (le chapitre « Persuader : rhétorique et nouvelle rhétorique » de l'argumentation formelle en donne les trois lieux communs de base). Les commentateurs ont forgé l'expression « lieu propre » pour l'espèce ; Aristote n'écrit pas « lieu propre », mais il précise le mot « lieu » en y ajoutant l'attribut visé (lieux concernant la vertu, éléments concernant le bien et l'utile). On évite de confondre le lieu commun (une relation logique valable pour tout) avec les « espèces communes », attributs communs aux trois genres oratoires (*Rhétorique* II, 18).",
        },
        {
          b: "def",
          titre: "lieu commun, lieu propre (espèce)",
          t: [
            "Un **lieu commun** (*koinos topos*) est une relation logique valable pour n'importe quelle matière : définition, genre, contraire, semblable, plus et moins.",
            "Un **lieu propre**, ou **espèce** (*eidos*), est un lieu commun **contracté** à une matière déterminée : il garde la même exigence logique, mais limite son usage à un genre de problèmes. Il ne change pas de nature : c'est toujours une affinité d'attribution qui aide à choisir les opinions admises. Il est, à l'égard des arguments, ce que l'espèce est à l'égard des individus : la forme logique commune à tous les arguments qui ne diffèrent que par le sujet mis en question.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La relation logique", t: "Définition, genre, semblable, contraire : des « genres encore plus communs » de lieux." },
            { titre: "Le lieu commun", t: "La maxime sur cette relation, valable pour tout attribut." },
            { titre: "Le lieu propre ou espèce", t: "La même maxime contractée à un attribut : le bon, le juste, le beau, le genre, le propre." },
            { titre: "L'argument particulier", t: "Une espèce du lieu propre appliquée à un sujet donné." },
          ],
        },
        {
          b: "ex",
          titre: "la contraction du lieu commun : du lieu de l'attribution au lieu du genre",
          t: [
            "Lieu commun : un attribut absent d'un cas rangé sous le sujet n'appartient pas au sujet pris universellement.",
            "Contracté sur le genre : si un attribut est faux de l'une des espèces du sujet, il n'est pas le genre du sujet, car le genre se dit de tout ce qui relève de l'espèce. C'est le même principe, mais dit dans les termes du problème, donc plus rapide à employer et utilisable pour ce seul problème. Aristote le dit lui-même : au livre IV, on procède « comme à propos de l'accident », c'est-à-dire par le lieu commun du livre II ; l'unité des livres II à VII en ressort.",
          ],
        },
        { b: "h", t: "Pourquoi des lieux propres ?" },
        {
          b: "p",
          t: "Théoriquement, le dialecticien discute de tout ; en pratique, ses problèmes se ressemblent. Dans les questions morales, on se demande presque toujours si une chose est bonne ou mauvaise, ou laquelle de deux choses est préférable ; c'est ce qui permet de raffiner les lieux communs en lieux propres autour du bon, du préférable, de l'utile, du juste, du beau. Une méthode générale ne traite à part que les attributs de haute fréquence : le beau (pour le critique d'art), le juste (pour le législateur). Quintilien le dit à sa façon : la nature des choses ne souffre pas qu'on suive une à une ses espèces, sous peine de dire trop et de ne pas tout dire.",
        },
        {
          b: "p",
          t: "Dans la pratique, les lieux propres sont plus utiles que les lieux communs : Aristote observe que la plupart des enthymèmes se tirent d'espèces particulières, un petit nombre seulement des lieux communs (*Rhétorique* I, 2). Un dialecticien expérimenté, comme un orateur doué, puise surtout dans des lieux déjà contractés pour les matières qu'il traite souvent, et revient au lieu commun quand un problème imprévu le surprend. Conséquence : le logicien doit aussi formuler et classer les lieux propres les plus utiles. Et quand ces lieux sont de mieux en mieux choisis, jusqu'à devenir des principes propres au sujet, on n'est plus en dialectique ni en rhétorique mais dans la science de la matière traitée (*Rhétorique* I, 2) : tant que la matière est reçue comme opinion et qu'on y applique des lieux communs, on reste dialecticien.",
        },
        {
          b: "def",
          titre: "l'espèce vue comme une majeure presque complète",
          t: "Une espèce comme « ce qui est juste est bon » intègre au lieu commun le terme majeur (l'attribut de la conclusion, ici « bon ») et un moyen terme déterminé (ici « juste »). Il ne manque que le terme mineur : le sujet débattu, que l'enquête fournit. Elle donne donc la structure de l'argument et l'une de ses prémisses ; Aristote n'ira pas plus loin, parce qu'aucun art ne traite du particulier et parce que des sophistes avaient tenté d'enseigner des discours tout faits (*Réfutations sophistiques* 34).",
        },
        {
          b: "piege",
          titre: "l'espèce n'est pas une prémisse",
          t: "Cope et Solmsen voient dans l'espèce une simple prémisse à découvrir, parce qu'Aristote nomme parfois les espèces *protaseis* (propositions) ou *doxai* (opinions : *Rhétorique* II, 1 ; II, 18). Mais le mot « proposition » y est analogique : il désigne l'énoncé qui dit comment choisir les prémisses, non la prémisse elle-même. « La justice est bonne » ne résume pas l'espèce « ce qui est juste est bon » : l'espèce est la structure à trois termes.",
        },
        {
          b: "rem",
          titre: "le débat sur l'espèce",
          t: "Grimaldi tient l'espèce pour essentiellement différente du lieu commun : les *topoi* seraient des modes d'inférence, et les *eidè* leur fourniraient la matière. Pour De Pater, l'espèce est une formule d'inférence composée de constantes extra-logiques, et un lieu propre peut figurer dans un argument sans lieu commun ; il distingue le lieu en général, le lieu commun (constantes logiques) et le lieu propre (constantes extra-logiques). Gardeil et Grimaldi se demandent si l'espèce est une opinion admise ou une prémisse. Pelletier répond que ces lectures ne voient dans l'espèce que l'aspect matériel, plus apparent : le lieu est toujours une relation logique, donc le lieu général ne se distingue pas du lieu commun ; ce que De Pater appelle lieu commun, c'est en réalité un lieu propre.",
        },
        { b: "h", t: "Des lieux propres contractés : des exemples" },
        {
          b: "liste",
          items: [
            "**Du propre** : un attribut qui manque à une espèce du sujet n'est pas son propre (*Topiques* V, 4). « Ne jamais se laisser tromper par un raisonnement » ne peut pas être le propre du savant, puisque le géomètre, qui est un savant, est trompé par de fausses figures. (Une source écrit « ce qui ne convient à aucun inférieur » : il suffit qu'il manque à un seul inférieur.)",
            "**Du bon, du préférable, de l'utile, du juste** : ce dont une espèce n'est pas un bien n'est pas universellement un bien ; de même pour le préférable, l'utile, le juste. « Le plaisir est-il préférable ? » Pas toujours, puisque le plaisir sensible ne l'est parfois pas. Ces maximes ne figurent pas telles quelles chez Aristote ; Pelletier les déduit de la méthode.",
            "**Du contraire, pour le genre** : si le sujet reçoit ou peut recevoir le contraire du genre proposé, ce n'est pas son genre (*Topiques* IV, 3). Le vrai est-il le genre de l'opinion admise ? Le contraire du vrai est le faux ; une opinion admise peut être fausse ; donc le vrai n'est pas son genre.",
            "**Du contraire, pour les contraires** : si le genre a un contraire, le contraire du sujet doit se trouver dans le contraire du genre (IV, 3). L'inclination naturelle au bien a-t-elle la vertu pour genre ? Son contraire est l'inclination naturelle au mal ; or celle-ci n'est pas un vice, car le vice n'est pas naturel ; donc non.",
            "**Du contraire, pour le propre** : ce dont le contraire appartient ou peut appartenir au sujet n'est pas son propre ; le mauvais n'est pas bon, ni le nuisible utile. Ces évidences ne sont pas énoncées par Aristote : elles sont trop manifestes pour figurer dans une méthode, comme une science omet ses axiomes les plus connus (*Seconds Analytiques* I, 10).",
            "**Du contraire du propre** : si le contraire de l'attribut n'est pas le propre du contraire du sujet, l'attribut n'est pas le propre du sujet (*Topiques* V, 6). L'injustice est contraire de la justice, le pire du meilleur ; « le meilleur » n'est pas le propre de la justice ; donc « le pire » n'est pas non plus le propre de l'injustice.",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: PROPRE,
          titre: "le lieu du propre : Felapton",
          legende: "Aucun géomètre n'est infaillible ; tout géomètre est savant ; donc quelque savant n'est pas infaillible. La thèse « l'infaillibilité est le propre du savant » est détruite : un propre doit convenir à tout le sujet. Le mode est celui de l'examen par espèces, qu'on retrouve plus bas.",
        },
        { b: "h", t: "Les lieux propres du genre, du propre et de la définition" },
        {
          b: "p",
          t: "Les attributs rationnels (genre, définition, propre) sont essentiellement **relatifs** : un genre est toujours genre de quelque espèce, une définition toujours définition de quelque défini. On a donc deux questions distinctes : est-ce là un genre (une définition) tout court ? Est-ce **le** genre (**la** définition) de tel sujet ? Les lieux les plus simples ne traitent que la première, les plus utiles la seconde. Aristote ajoute à l'examen de la définition un cinquième sous-problème : sa valeur intrinsèque, sa clarté et sa concision (*Topiques* VI, 1).",
        },
        {
          b: "p",
          t: "Les lieux rationnels simples, qui ne concernent que la nature d'une modalité d'attribution, sont peu nombreux et peu utiles : les modalités sont purement formelles, on n'en peut dire que la définition et les rapports mutuels, et la tradition en a puisé l'essentiel dans l'*Isagogè* de Porphyre. Les lieux rationnels utiles concluent qu'une chose est (ou n'est pas) le genre, le propre ou la définition **d'une autre** ; leur maxime présuppose les propriétés des modalités sans les nommer. Ainsi, « voir si la définition de ce qui est proposé comme genre s'attribue aussi à ce qui est proposé comme espèce » suppose, sans le dire, que le genre s'étend à toutes ses espèces.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Espèce réelle", t: "Le lieu propre à un attribut déterminé (le beau, le bon) donne le moyen terme lui-même : « sont beaux les actes justes » ; cet acte est beau parce que juste." },
            { titre: "Espèce rationnelle", t: "Le lieu propre à un problème de modalité (genre, propre, définition) ne donne que le **type** de moyen terme à chercher. « Si l'espèce se vérifie de quelque chose dont le genre ne se vérifie pas, ce n'est pas le genre » (*Topiques* IV, 1) : on cherche un sujet auquel l'espèce s'attribue et le genre proposé non (par exemple le non-être, si l'on propose l'être pour genre de l'objet d'opinion)." },
          ],
        },
        {
          b: "ex",
          titre: "l'habitus est-il le genre du vice ?",
          t: "Il faut un sujet que le vice représente de façon admise, mais qui ne puisse pas être un habitus : la colère. On admet généralement que la colère est un vice, mais il est inadmissible qu'elle soit un habitus, car c'est un mouvement passager. Donc l'habitus n'est pas le genre du vice. (Exemple de Pelletier.)",
        },
        {
          b: "rem",
          titre: "les livres IV à VII ne sont pas des lieux communs",
          t: "Une lecture courante (De Pater, Grimaldi) oppose les lieux communs des livres IV à VII aux lieux propres du livre III. Pelletier répond : chacun de ces lieux ne sert qu'à conclure **une seule** modalité d'attribution, et il intègre des données propres à elle ; ce sont donc eux aussi des lieux propres, d'un usage plus complexe, parce qu'il faut des données sur l'attribut **et** sur le sujet. Les lieux vraiment communs sont ceux du livre II. Le critère de division tient à la nature de l'attribut : tant que l'attribut est indéterminé (simple attribution), on n'a que des lieux communs ; quand il est déterminé (définition, propre, genre), on peut donner des lieux propres.",
        },
        { b: "h", t: "Les espèces morales : le livre III" },
        {
          b: "p",
          t: "Le livre III contient les espèces morales. Le problème pratique du bien et du meilleur bien est le plus fréquent, et c'est de la simple attribution (« le bien s'attribue-t-il au sujet ? ») dont l'attribut est le bien et dont le but est de décider d'agir. Le contenu du livre : chapitres 1 à 3, laquelle de deux ou plusieurs choses est préférable ou meilleure ; chapitre 4, qu'une chose est à désirer ou à éviter ; chapitre 5, le plus et le moins ; chapitre 6, le problème posé particulièrement et non universellement. Les lieux du préférable cherchent à montrer une supériorité : dès qu'une ou plusieurs sont montrées, l'esprit accorde plus volontiers que ce qui l'emporte est plus désirable (III, 1). Ces lieux sont propres à double titre : à la matière (le bien, le désirable) et à la relation (le plus).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Du plus au simple (III, 4)", t: "On ôte la supériorité : si ce qui est plus honorable est plus désirable, ce qui est honorable est désirable. De même pour l'utile." },
            { titre: "Du simple au plus (III, 1)", t: "On remplace « bon » par un terme abstrait : « ce qui est bon par nature est plus désirable que ce qui ne l'est pas » donne le lieu du plus et du moins : « ce qui est tel par nature est plus tel que ce qui ne l'est pas »." },
            { titre: "Un lieu à double tranchant", t: "Réfuter qu'une chose soit préférable, c'est montrer l'autre préférable ou aussi désirable : pour détruire un préférable, il suffit de montrer l'égalité." },
            { titre: "Le particulier (III, 6)", t: "Seuls les problèmes d'accident peuvent être posés particulièrement ; tous les lieux universels servent pour le particulier. Les lieux sont d'ailleurs placés après les espèces morales pour cette raison." },
          ],
        },
        {
          b: "rem",
          titre: "trois lectures du livre III",
          t: "Pour De Pater, le livre III est une propédeutique aux lieux communs, et tout le traité serait ordonné à la recherche de la définition. Hambruch y voit un élément étranger. Pelletier y voit un guide de problèmes moraux, et lui oppose trois arguments : la place et la proportion du texte, le fait que les lieux du plus et du moins sont propres à cette relation, et l'intérêt propre des espèces morales. Aristote veut pouvoir argumenter sur tout problème, naturel, moral ou logique.",
        },
      ],
    },
    {
      id: "ordonnance",
      titre: "L'ordonnance des livres II à VII",
      blocs: [
        {
          b: "p",
          t: "Les livres II à VII rassemblent plus de trois cents lieux. Brunschwig y voit une mosaïque d'éléments juxtaposés, taillés sur le même patron, un fichier interminable ; Thionville, une extrême confusion avec des répétitions ; Maier, l'ordre chronologique de la découverte. Pelletier défend au contraire un ordre rationnel, que saint Albert avait déjà aperçu, et que l'on reconstitue en deux temps : d'abord la carte des **modalités d'attribution** que les lieux visent (les prédicables), ensuite les principes qui rangent les lieux à l'intérieur de chaque groupe.",
        },
        { b: "h", t: "Les modalités d'attribution et le critère de réciprocité" },
        {
          b: "p",
          t: "La classification des quatre prédicables, avec son critère de réciprocité, est présentée au chapitre « L'Organon, la dialectique et les sophismes » ; la preuve qu'elle est exhaustive, la double acception du mot « accident » et le débat entre lecture exclusive et lecture inclusive sont au chapitre « La dialectique d'Aristote : endoxe, problème, instruments ». On ne garde ici que ce que cela commande pour les lieux. Précision de Brunschwig sur la réciprocité : il s'agit d'une substitution entre deux prédicats d'un même être concret, non d'une interversion du sujet et du prédicat d'une même proposition. La simple attribution précède chaque modalité et en est présupposée : c'est pourquoi les lieux de l'accident (livre II) sont communs à tout (*Topiques* VII, 5). Enfin, certains lieux du propre servent contre une définition, parce que tous deux se réciproquent avec le sujet ; ce n'est pas qu'une définition serait d'abord un propre, un genre et un accident (lecture inclusive, que Pelletier rejette).",
        },
        { b: "h", t: "La carte des livres" },
        {
          b: "cartes",
          items: [
            { titre: "Livre I", t: "Les chapitres 1 à 3 définissent la méthode et ses utilités ; 4 à 9 tracent le domaine rationnel (propositions, problèmes, prédicables, catégories) ; 10 à 12 y ajoutent l'éclairage dialectique ; 13 à 18 donnent les instruments." },
            { titre: "Livre II : les lieux communs", t: "Les « lieux de l'accident », c'est-à-dire de la simple attribution : lieux communs à toute discussion. Le titre est trompeur : seul le premier lieu est propre à l'accident." },
            { titre: "Livre III : les espèces morales", t: "Quelle chose est préférable, à désirer, à éviter ; le plus et le moins ; les problèmes particuliers." },
            { titre: "Livre IV : le genre", t: "Lieux pour poser ou réfuter qu'un attribut est le genre d'un sujet." },
            { titre: "Livre V : le propre", t: "D'abord les lieux pour voir si le propre a été bien rendu (V, 2 et 3), ensuite ceux qui vérifient qu'il s'agit strictement d'un propre (V, 4 à 9)." },
            { titre: "Livres VI et VII : la définition", t: "D'abord si la définition a été bien rendue (VI, 1 à 3), ensuite si elle est strictement une définition (VI, 4 à VII, 4). Les lieux destructifs d'abord (VI, 1 à VII, 2), les constructifs ensuite (VII, 3 à 5)." },
          ],
        },
        {
          b: "p",
          t: "Cette ordonnance est dynamique : l'énumération des espèces rationnelles culmine dans la topique de la définition, car les lieux du genre et du propre sont des éléments de ceux de la définition (IV, 1). Tous les autres lieux servent à établir ou détruire une définition. La recherche progresse par raffinements successifs (accident, genre, propre, définition), d'où l'importance des livres IV à VII : toute investigation vise à concevoir les choses telles qu'elles sont, et c'est en tenant des définitions recevables qu'on est le plus près de l'intuition des principes. Quelques mots sur le dernier jugement de De Pater : les *Topiques* ne sont pas le fruit d'un travail d'étudiant ; la dialectique est prise au sérieux par Aristote, comme instrument de la construction du syllogisme analytique et de la recherche des principes.",
        },
        {
          b: "p",
          t: "Aristote classe les lieux selon la conclusion visée (les quatre modalités) ; les prémisses de ces lieux font intervenir des relations plus précises, restées implicites : le nom, l'homonymie, l'antécédent et le conséquent, les opposés, les semblables, les cas (*ptôseis*) et les coordonnés (*sustoicha*). Un groupe de lieux porte sur l'accident (livre II : attribuer, ou non, un attribut à un sujet). Attaquer un accident comporte deux niveaux : (1) montrer que l'attribut n'appartient pas **comme accident**, ce que fait le premier lieu du livre II (regarder si ce qui appartient selon une autre modalité a été rendu comme accident) ; (2) montrer qu'il n'appartient pas du tout (lieux communs du livre II, puis espèces du livre III).",
        },
        { b: "h", t: "Trois critères d'ordre" },
        {
          b: "liste",
          num: true,
          items: [
            "**Par le problème** : la conclusion visée, c'est-à-dire la contradictoire de la position initiale (le demandeur conclut toujours l'opposé de la position). C'est le critère premier.",
            "**Par le lieu** : la relation logique mise en jeu (définition, genre, contraire, semblable, plus et moins).",
            "**Par l'utilité** : la concision, au détriment de la précision spéculative ; le mode de rédaction est explicite, un cas après l'autre (*kath' hekaston*).",
          ],
        },
        {
          b: "p",
          t: "Il faut donc **trois ordres** : l'ordre des opinions admises (que règle l'instrument), l'ordre des espèces, l'ordre des lieux. Sans eux on les parcourt au hasard : un répertoire désordonné est inutilisable. Le dialecticien, comme l'orateur, n'a aucun domaine propre ; il lui faut donc le cadre le plus large, celui des types de problèmes et des modalités d'attribution. C'est la « géographie rationnelle » des douze premiers chapitres du livre I, qui ramène l'infinité des problèmes à un nombre limité de types. Une méthode doit en effet englober le singulier dans l'universel : le singulier est infini, il ne prête pas à science (*Rhétorique* I, 2) ; la médecine étudie le sain pour tel type de patient, non pour Socrate ou Callias. Aubenque dit en ce sens que la dialectique est « topique » : non un savoir particulier, mais la définition d'un espace général de l'argumentation.",
        },
        { b: "h", t: "Détruire et établir" },
        {
          b: "def",
          titre: "lieu destructif, lieu constructif",
          t: "Un lieu **destructif** sert à conclure la négation (réfuter), un lieu **constructif** l'affirmation (établir). La distinction ne touche pas la structure du lieu mais son usage. La plupart des lieux communs servent aux deux, et sont énoncés sous forme destructive avec l'indication de leur usage constructif possible (Brunschwig). Aristote énonce d'abord les destructifs parce que les dialecticiens ont davantage à détruire : on introduit les positions plutôt sous forme affirmative que négative (*Topiques* II, 1).",
        },
        {
          b: "p",
          t: "Il est en effet plus facile de détruire que de confirmer : le chapitre « La dialectique d'Aristote : endoxe, problème, instruments » (section « Réfuter et réduire : le travail du dialecticien ») en donne la preuve pour la thèse universelle affirmative, pour la définition (facile à détruire, difficile à établir) et pour l'accident (l'inverse : *Topiques* VII, 5). La logique des modes en donne une mesure : parmi les quinze modes valides du point de vue booléen, un seul conclut en A (Barbara), alors que six concluent en O (Ferio, Baroco, Festino, Ferison, Bocardo, Fresison), ce qu'Aristote remarque dans les *Premiers Analytiques*. Conclure une universelle affirmative est donc la plus difficile des conclusions.",
        },
        {
          b: "retenir",
          titre: "ce que l'économie de la preuve commande pour l'ordre des lieux",
          t: [
            "On énonce d'abord les lieux destructifs, parce qu'on détruit plus souvent qu'on n'établit ; on réserve les lieux constructifs à l'établissement, qui demande plus de prémisses.",
            "Dans les espèces morales, réfuter qu'une chose soit préférable revient à montrer l'autre préférable ou aussi désirable : l'égalité suffit.",
          ],
        },
        { b: "h", t: "Intrinsèque avant extrinsèque" },
        {
          b: "p",
          t: "Un second principe d'ordre, que Stump a dégagé, règle les lieux à l'intérieur de chaque groupe : on va des lieux fondés sur ce qui est le plus proche de l'essence des termes (définition, genre, espèces) aux plus faciles (contraires, semblables). Les lieux tirés de notions **intrinsèques** (genre, définition) précèdent ceux des notions **extrinsèques** (semblable, contraire), avec des lieux **intermédiaires** entre les deux. Ce principe explique les ressemblances entre lieux de livres différents, que Thionville reprochait à tort. Il a une double conséquence : les arguments les plus solides viennent des lieux intrinsèques (définition, cause) ; les plus faciles, des lieux extrinsèques (contraire, semblable). Aristote note d'ailleurs que les lieux les plus utiles viennent des contraires, du plus et du moins, du semblable, des coordonnés, des cas (*Topiques* VII, 4) : c'est le compromis entre la force et la facilité.",
        },
        {
          b: "p",
          t: "Une confusion verbale guette. Un « lieu de la définition » peut être un lieu **tiré de** la relation défini-définition (un lieu commun, exprimé par les prépositions grecques *ek* (ou *ex*), *apo* ou un génitif), ou un lieu **en vue de** conclure une définition (un lieu propre, exprimé par *pros*, *peri*…). Le français ne distingue pas ces deux emplois : il faut préciser ce qu'on veut dire.",
        },
        {
          b: "ex",
          titre: "deux emplois du même lieu : la science est-elle le genre de la justice ?",
          t: [
            "Embûche de la sélection : le moyen terme suggéré par un lieu peut entretenir la relation soit avec le terme mineur (par exemple une espèce du sujet), soit avec le terme majeur (une espèce de l'attribut). Pour un problème de modalité, intervient en plus la propriété de la modalité en cause.",
            "(1) Moyen terme espèce du sujet : la justice commutative n'est pas une science ; donc la science n'est pas le genre de la justice (*Topiques* IV, 1). (2) Moyen terme genre du sujet : la justice est une vertu morale (IV, 2). Or n'est pas genre ce dont l'espèce a un autre genre non subordonné au premier ; la science et la vertu ne sont pas subordonnées l'une à l'autre ; donc la science n'est pas le genre de la justice. Deux lieux, un même problème.",
          ],
        },
        {
          b: "p",
          t: "Aristote double ce principe par un autre : un lieu du plus et du moins se formule de la manière la plus universelle possible (*Topiques* III, 5). On peut généraliser un lieu moral en changeant peu l'expression (« ce qui est tel par nature est plus tel que ce qui ne l'est pas »). Pelletier rejette l'interprétation de De Pater, qui voit là une généralisation par vidage du contenu extra-logique (passage du lieu propre au lieu commun) : il s'agit de former des lieux propres à la modalité « supériorité d'une chose sur une autre ». La même altération de l'expression donne des lieux concluant l'égalité ou la similitude (II, 10 ; III, 6 ; III, 10) : chez Aristote, ces relations sont souvent proposées avec le plus et le moins.",
        },
        {
          b: "p",
          t: "Les modalités ne sont pas les seules façons d'attribuer : d'autres notions moins universelles peuvent faire problème. La différence constitutive se ramène au problème du genre, la différence spécifique et l'identité à celui de la définition (I, 4 et 5). Quand le répondeur refuse un lieu qui suppose la cause, le contraire, le semblable ou l'antérieur, cette relation devient elle-même le problème. Pour la cause, Pelletier formule d'après la méthode deux lieux de réfutation : (a) séparabilité d'existence (si l'un peut être sans l'autre, ce n'est pas cause et effet) ; (b) covariation (si l'un varie sans que l'autre varie, de même). Le même travail est possible pour les contraires, les antérieurs, les semblables.",
        },
      ],
    },
    {
      id: "grands-lieux",
      titre: "Les grands lieux, fiche par fiche",
      blocs: [
        {
          b: "p",
          t: "Chaque fiche donne, quand elle existe, la différence, le précepte, la maxime, un exemple, les limites, et le **mode syllogistique** que le lieu met en œuvre. Les modes sont ceux du chapitre « Les règles et les noms des modes ». Rappel : Felapton et les autres modes dits affaiblis ne sont valides que si l'on suppose les termes non vides (point de vue traditionnel) ; ici, l'espèce examinée doit exister.",
        },
        { b: "h", t: "L'examen par espèces (Topiques II, 2)" },
        {
          b: "cartes",
          items: [
            { titre: "Différence", t: "À partir des espèces du sujet : l'attribution simple." },
            { titre: "Précepte", t: "Regarder ce dont l'attribut a été dit appartenir à tous ou à aucun ; examiner **par espèces**, non par individus (on gagne en détermination et on réduit le nombre d'étapes), en commençant par les premières espèces puis en descendant jusqu'aux indivisibles. Si l'on découvre un cas où l'attribut ne convient pas, le problème est gagné." },
            { titre: "Maxime", t: "Ce qui ne s'attribue pas à une espèce ne s'attribue pas universellement à son genre. Fondement : tout attribut du prédicat se dit aussi du sujet inférieur (*Catégories* 3) ; si un attribut appartient à un sujet, il appartient à tous ses inférieurs essentiels. Théophraste décrit un tel lieu comme déterminé quant à sa compréhension, indéterminé quant aux cas singuliers." },
            { titre: "Exemple d'Aristote", t: "Thèse : « une même science porte sur les opposés ». On examine les espèces d'opposés (relatifs, contraires, privation et possession, contradictoires, avec au besoin des subdivisions : le juste et l'injuste, le double et la moitié, la cécité et la vue, l'être et le non-être). Il suffit d'un cas où ce n'est pas la même science pour détruire la thèse. Pour montrer qu'un attribut n'appartient à aucun, on procède de même." },
            { titre: "Mode et limites", t: "Attaque : Felapton (troisième figure, EAO). Pour établir une universelle, parcourir les espèces est une induction (*epagôgè*) qui reste dans le langage : elle va de l'espèce au genre (sur les deux sens du mot, voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments »)." },
          ],
        },
        {
          b: "syllogisme",
          syllogisme: ESPECES,
          titre: "l'attaque par espèce : Felapton",
          legende: "Thèse : « tout cadeau est bienfaisant ». Attaque : aucun cadeau empoisonné n'est bienfaisant ; tout cadeau empoisonné est un cadeau ; donc quelque cadeau n'est pas bienfaisant. La mineure est analytique (une espèce est rangée sous son genre) ; la majeure est l'opinion admise. Felapton n'est valide qu'en supposant qu'il existe des cadeaux empoisonnés, ce que le dialecticien prend soin de faire accorder. Exemple d'un problème choisi : « le bien est-il le genre du plaisir ? » Pour l'attaquer, on cherche un plaisir qui ne soit pas un bien (le plaisir de la débauche) ; on observe que le plaisir est par ailleurs un bien en un sens : la question portait sur la modalité (genre ou non).",
        },
        {
          b: "venn",
          syllogisme: ESPECES,
          pointDeVue: bool,
          titre: "pourquoi il faut faire accorder que l'espèce existe",
          legende: "Au point de vue booléen, sans hypothèse d'existence, la conclusion de Felapton ne se lit pas sur le diagramme : il faut qu'une région soit habitée. Le dialecticien obtient donc d'abord l'existence d'une espèce qui échappe à la thèse.",
        },
        {
          b: "p",
          t: "Le **lieu de l'objection** (*Topiques* II, 2) est « presque le même », dit Aristote : au lieu de parcourir les espèces, on va tout de suite à l'exception. Précepte : objecter au problème en s'en faisant une proposition, car l'objection sera une attaque contre la position. Même maxime (ce qui répugne à une espèce ne se dit pas universellement du genre), même mode (Felapton, ou un syllogisme sur un cas singulier). Limites : il ne permet que de nier, et seulement s'il existe un contre-exemple. Exemple détaillé au chapitre « Le jeu dialectique : questionneur et répondant » (objecter à « tout plaisir est un bien »). Pacius y voit un précepte sans maxime ; pour Pelletier, la maxime est celle de l'examen par espèces. (L'objection comme acte du jeu, avec ses formes et ses règles, relève du chapitre « Le jeu dialectique : questionneur et répondant ».)",
        },
        { b: "h", t: "Les lieux de la définition (Topiques II, 2)" },
        {
          b: "cartes",
          items: [
            { titre: "Différence", t: "À partir de la relation défini-définition." },
            { titre: "Précepte", t: "Produire des définitions de l'attribut et du sujet, puis chercher si l'une d'elles est inapplicable." },
            { titre: "Maxime", t: "Ce qui répugne à la définition répugne au défini. La relation définition-défini implique une attribution universelle (si « animal raisonnable » définit l'homme, tout homme est animal raisonnable), d'où l'application directe du dictum." },
            { titre: "Exemple d'Aristote", t: "Thèse : « il est possible de commettre une injustice envers Dieu ». Qu'est-ce que commettre une injustice ? C'est nuire volontairement. Or on ne peut nuire volontairement à Dieu. Donc on ne peut commettre d'injustice envers lui." },
            { titre: "Mode et limites", t: "Camestres (deuxième figure, AEE). Il se ramène à Celarent par la conversion de la mineure et de la conclusion. Le lieu détruit ; pour établir une définition, il faut montrer que tous ses éléments conviennent (voir « Détruire et établir »)." },
          ],
        },
        {
          b: "syllogisme",
          syllogisme: DEFINITION,
          titre: "le lieu de la définition : Camestres",
          legende: "Toute injustice est une nuisance volontaire (c'est la définition) ; aucune action envers Dieu n'est une nuisance volontaire ; donc aucune action envers Dieu n'est une injustice. Sans le précepte, on sait que l'argument vient de la définition, mais pas comment le trouver ; sans la maxime, on ne voit pas pourquoi il est valide.",
        },
        { b: "h", t: "Le contraire de l'attribut (Topiques II, 7)" },
        {
          b: "cartes",
          items: [
            { titre: "Différence", t: "À partir du contraire de l'attribut." },
            { titre: "Précepte", t: "S'il existe un contraire de l'attribut, regarder s'il appartient à cela même à quoi l'attribut a été dit appartenir. Remarque : dans le livre II, « accident » signifie simplement « attribut » ; ce lieu est un lieu commun de la simple attribution." },
            { titre: "Maxime", t: "Les contraires ne peuvent appartenir en même temps au même sujet (*Catégories* 11)." },
            { titre: "Exemple de Pelletier", t: "Thèse : « la patience est une vertu » (patience au sens de passivité devant le mal). La vertu a pour contraire le vice. Si l'on obtient que la patience est une forme de lâcheté, donc un vice, la position tombe." },
            { titre: "Mode et limites", t: "Celarent (première figure, EAE). Le lieu n'est pas l'une des prémisses de l'attaque : c'est l'agencement des termes grâce auquel ces prémisses infèrent le propos." },
          ],
        },
        {
          b: "syllogisme",
          syllogisme: CONTRAIRE,
          titre: "le contraire de l'attribut : Celarent",
          legende: "Aucun vice n'est une vertu ; toute patience (au sens dit) est un vice ; donc aucune patience n'est une vertu. La prémisse « aucun vice n'est une vertu » exprime la répugnance entre contraires ; la mineure est la concession qu'on obtient du répondeur.",
        },
        { b: "h", t: "Le contraire suit le contraire (Topiques II, 8)" },
        {
          b: "cartes",
          items: [
            { titre: "Précepte", t: "Examiner si le contraire s'attache au contraire, pour détruire comme pour établir, en obtenant par induction (plusieurs cas) les propositions utiles." },
            { titre: "Maxime", t: "Si un terme suit un autre, le contraire du premier suit le contraire du second, quand la suite est assurée : le courage est suivi de la vertu et de l'être désirable ; la lâcheté du vice et de l'être à éviter." },
            { titre: "Mise en acte", t: "Si l'interlocuteur accorde que la lâcheté est un vice mais nie que le courage est une vertu, il se contredit. Pour établir comme pour détruire : on obtient que le contraire accompagne le contraire, puis on conclut." },
            { titre: "Maxime propre au genre et au propre", t: "Le contraire d'un attribut convient au contraire du sujet : pour un genre (IV, 3), pour un propre (V, 6)." },
          ],
        },
        {
          b: "p",
          t: "Avec deux couples de contraires (courage et lâcheté, vertu et vice), on a quatre termes : il faut un **prosyllogisme** pour les ramener à trois. D'abord, une inférence valide de la première figure établit un fait préalable.",
        },
        {
          b: "syllogisme",
          syllogisme: PROSYLLOGISME,
          titre: "le prosyllogisme : Celarent",
          legende: "Aucune vertu n'est un vice ; tout courage est une vertu ; donc aucun courage n'est un vice.",
        },
        {
          b: "syllogisme",
          syllogisme: SUIT,
          titre: "l'argument principal, une fois la règle des contraires obtenue : Barbara",
          legende: "Tout contraire du courage est un vice ; toute lâcheté est un contraire du courage ; donc toute lâcheté est un vice. La majeure n'est pas une prémisse que le répondeur concède seule : elle est l'instance de la maxime des contraires, qu'on se fait accorder par induction.",
        },
        {
          b: "piege",
          titre: "une forme à deux prémisses négatives : invalide",
          t: "Pelletier présente cet argument sous la forme « aucun courage n'est un vice ; aucune lâcheté n'est un courage ; donc toute lâcheté est un vice », deux prémisses négatives et une conclusion affirmative, et dit que les *Topiques* complètent matériellement les *Analytiques*. C'est une erreur : selon la lecture standard (Łukasiewicz, Corcoran, Smiley), aucun syllogisme valide d'Aristote n'a deux prémisses négatives (*Premiers Analytiques* I, 4, 26a9-11) ; la forme EE-A est invalide. Contre-modèle : aucun chat n'est un poisson ; aucun chien n'est un chat ; donc tout chien est un poisson : prémisses vraies, conclusion fausse. La version de Pelletier ne tient que si l'on ajoute des prémisses sur la contrariété (« tout contraire du courage est vice »), ce qu'il fait en note : c'est alors Barbara, comme ci-dessus, et non l'argument d'origine.",
        },
        {
          b: "syllogisme",
          syllogisme: DEUX_NEGATIVES,
          titre: "la forme brute : EEA, sans nom",
          legende: "Deux prémisses négatives : aucune conclusion n'en suit. L'argument ne devient valide qu'en ajoutant une prémisse affirmative sur le contraire.",
        },
        {
          b: "rem",
          titre: "chaîne conditionnelle et syllogisme catégorique",
          t: "Le lieu lui-même s'énonce comme une règle sur des relations : « si le courage suit la vertu, alors la lâcheté suit le vice ». Ce « si… alors » porte sur des inclusions entre classes ; c'est une règle de passage qu'on se fait accorder, non un syllogisme catégorique. On l'enchaîne avec un syllogisme catégorique (Barbara) pour obtenir la conclusion. Une chaîne conditionnelle n'est pas un syllogisme catégorique ; elle relève plutôt des raisonnements hypothétiques (voir « La logique des stoïciens »).",
        },
        { b: "h", t: "Le plus et le moins (Topiques II, 10 ; III, 5)" },
        {
          b: "cartes",
          items: [
            { titre: "Précepte", t: "Si l'attribut manque à ce à quoi il appartiendrait le plus vraisemblablement, conclure qu'il manque à ce à quoi il appartiendrait moins." },
            { titre: "Maxime", t: "Ce qui manque à celui qui devrait le plus en disposer manque a fortiori à celui qui devrait en disposer moins." },
            { titre: "Exemple d'Aristote", t: "« Si pas même les dieux ne savent tout, encore moins les hommes » (*Rhétorique* II, 23)." },
            { titre: "Mode", t: "Celarent (EAE), si l'on introduit la prémisse qui oppose le mineur au moyen comme un moins à un plus." },
          ],
        },
        {
          b: "syllogisme",
          syllogisme: PLUS_MOINS,
          titre: "le plus et le moins, rendu valide : Celarent",
          legende: "Aucun être inférieur aux dieux n'est omniscient ; tout homme est inférieur aux dieux ; donc aucun homme n'est omniscient. La majeure est ici obtenue par le lieu lui-même, à partir de « aucun dieu n'est omniscient » ; c'est elle qui porte la force a fortiori.",
        },
        {
          b: "piege",
          titre: "deux prémisses négatives, encore",
          t: "La forme apparente du lieu est « aucun dieu ne sait tout ; aucun homme n'est un dieu ; donc aucun homme ne sait tout » : deux prémisses négatives, donc invalide. Pelletier la présente comme « le dictum retrouve son compte » ; en réalité, c'est une réécriture avec une prémisse supplémentaire, qui oppose l'homme au dieu comme un moins à un plus. Le lieu du plus et du moins n'est pas un syllogisme catégorique tel quel ; ce qui reste catégorique, c'est l'argument de la première figure qu'on en tire.",
        },
        { b: "h", t: "Les semblables, les cas et les coordonnés (Topiques II, 9 ; I, 18)" },
        {
          b: "p",
          t: "Les **cas** (*ptôseis*) sont les formes dérivées d'un même mot : « juste », « justement », « justice » ; les **coordonnés** (*sustoicha*) sont les termes qui se correspondent ainsi. Le lieu : si une forme dérivée convient, les autres conviennent aussi (si ce qui est fait justement est agréable, la justice est agréable). Cicéron appellera ces termes *coniugata*. Aristote range ces lieux parmi les plus utiles (*Topiques* VII, 4). Ce n'est pas un syllogisme catégorique : c'est une règle de correspondance entre formes dérivées, qu'il faut faire admettre comme prémisse.",
        },
        {
          b: "def",
          titre: "le raisonnement par supposition",
          t: [
            "Quand la matière ne se prête pas à une forme rigoureuse, on argumente par une **forme seulement admise**, qui plaît naturellement à la raison : du semblable au semblable, en posant que les semblables ont les mêmes attributs. Cette forme se demande comme une matière : le répondeur doit l'accorder, soit directement, soit par des prémisses intermédiaires.",
            "Le **raisonnement par supposition** (*ex hypotheseôs*) procède ainsi : on se fait concéder que, comme il en va d'un cas semblable, ainsi en va-t-il du cas visé ; on établit le résultat sur le cas semblable le plus facile à discuter ; on en conclut, en vertu de la supposition accordée, le cas visé. Aristote y voit une utilité du quatrième instrument dialectique, l'examen du semblable (*Topiques* I, 18). Exemple type : le contraire d'un contraire. La prémisse « un contraire n'a qu'un contraire » est une proposition dialectique qu'on a dû faire accorder avant de l'utiliser, comme l'illustre le *Protagoras* cité plus haut.",
          ],
        },
        { b: "h", t: "Les lieux de l'homonymie (Topiques I, 15)" },
        {
          b: "p",
          t: "La distinction des sens sert aussi à poser ou réfuter le propre et la définition (*Topiques* II, 3 ; IV, 3 ; V, 2 ; VI, 2). Une seconde façon de trouver l'homonymie consiste à traiter la question comme un problème, avec des lieux propres. Exemple : ce qui a plusieurs contraires de natures différentes se dit de plusieurs façons ; c'est le cas de « aigu » (exemple d'Aristote, donné au chapitre « La dialectique d'Aristote : endoxe, problème, instruments »). Ces lieux sont des affinités d'extension entre corrélatifs de relations logiques (contraires, privation, genre, définition). Aristote les range dans le second instrument, parce que ce problème est préparatoire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avec les contraires", t: "Ce dont le contraire se dit en plusieurs sens est homonyme." },
            { titre: "Avec les coordonnés", t: "Ce dont le coordonné se dit en plusieurs sens est homonyme." },
            { titre: "Avec la définition", t: "Si la définition de l'un des sens ne convient pas à l'autre, le terme est homonyme." },
          ],
        },
        { b: "h", t: "Le genre, le propre, la cause" },
        {
          b: "p",
          t: "Les lieux du genre (IV) et du propre (V) sont étudiés plus haut, comme lieux propres contractés. Le mode est celui de l'examen par espèces (Felapton) pour « un attribut absent d'une espèce » ; Celarent pour les contraires. Deux lieux de la cause (formulés par Pelletier d'après la méthode) : séparabilité et covariation. Plus loin, le livre III apporte les lieux du préférable (voir le livre III ci-dessus).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Examen par espèces ou objection", t: "Felapton : EAO, troisième figure. Point de vue traditionnel (une espèce existe)." },
            { titre: "Lieu de la définition", t: "Camestres : AEE, deuxième figure." },
            { titre: "Contraire de l'attribut", t: "Celarent : EAE, première figure." },
            { titre: "Le contraire suit le contraire", t: "Un prosyllogisme Celarent, puis Barbara (AAA) ; la règle des contraires elle-même est hors syllogisme catégorique." },
            { titre: "Plus et moins", t: "Celarent, une fois la majeure obtenue par le lieu ; le lieu seul n'est pas un syllogisme." },
            { titre: "Semblable, cas, coordonnés", t: "Règle de correspondance qu'on fait admettre ; raisonnement par supposition (modus ponens) ; pas de mode catégorique." },
            { titre: "Maximes du genre et de l'espèce", t: "Barbara (1, 3), Celarent (7), Darapti (5), Felapton (8) ; les autres demandent une division exhaustive." },
          ],
        },
      ],
    },
    {
      id: "usage",
      titre: "Se servir des lieux pour attaquer ou défendre une thèse",
      blocs: [
        {
          b: "p",
          t: "Le parcours logique du dialecticien tient en cinq étapes : un besoin de point d'appui (l'opinion admise) ; la faillibilité de toute position, donc l'attaque ; le choix de l'opinion fatale à la thèse (le lieu) ; le recueil de ces opinions (l'instrument) ; le cadre, enfin, que donne le genre du problème.",
        },
        { b: "h", t: "Attaquer" },
        {
          b: "liste",
          num: true,
          items: [
            "**Fixer le problème et la position initiale.** Attaquer, c'est conclure la contradictoire de la position. Si la position est universelle affirmative, viser une particulière négative : c'est le plus facile.",
            "**Reconnaître le genre du problème.** Simple attribution : on dispose seulement des lieux communs du livre II. Problème de modalité (définition, propre, genre) : on dispose des lieux propres des livres IV à VII. Problème moral (le bon, le préférable) : les espèces du livre III.",
            "**Choisir le lieu.** Un lieu intrinsèque (définition, genre, espèce) donne un argument plus solide ; un lieu extrinsèque (contraire, semblable) est plus facile à trouver et à faire accorder. Le compromis est affaire d'expérience.",
            "**Chercher le moyen terme.** Le lieu indique la relation à exploiter, non le terme : un moyen terme peut être une espèce du sujet (lieu des espèces) ou le genre du sujet, ou une espèce de l'attribut. L'argument n'est complet que quand le mineur est trouvé.",
            "**Vérifier le mode.** Écrire l'argument sous sa forme syllogistique : si elle est invalide, il manque une prémisse (voir les deux cas des contraires). Puis préparer les demandes : l'ordre des questions, les concessions, l'objection possible, relèvent du chapitre « Le jeu dialectique : questionneur et répondant ».",
          ],
        },
        {
          b: "p",
          t: "L'économie de la preuve (« Détruire et établir », plus haut) guide le choix : on détruit plus aisément qu'on n'établit, sauf pour l'accident. Quand on veut établir plutôt que détruire, il faut des lieux constructifs : la plupart des lieux communs servent aux deux, mais l'établissement demande plus de prémisses.",
        },
        {
          b: "ex",
          titre: "choisir son lieu : la thèse « toute ruse est un vice »",
          t: "Position à détruire : « toute ruse est un vice ». Lieu des espèces : chercher une espèce de ruse qui n'est pas un vice, celle du stratège qui épargne la vie de ses soldats ; c'est Felapton, à condition de faire accorder que cette espèce existe. Lieu du contraire de l'attribut : le contraire du vice est la vertu ; si l'on fait accorder que quelque ruse est une vertu (la prudence rusée), on conclut en Ferio que quelque ruse n'est pas un vice. Lieu de la définition : définir le vice, puis chercher si la définition convient à toute ruse. Le premier est le plus direct ici, le dernier le plus exigeant.",
        },
        { b: "h", t: "Précautions de l'attaquant : l'homonymie" },
        {
          b: "p",
          t: "Les précautions à prendre avant d'attaquer une définition quand le défini peut être homonyme (faire accorder qu'il est univoque, ou équivoque selon le cas, et signaler l'homonymie manifeste avant d'attaquer) sont au chapitre « Le jeu dialectique : questionneur et répondant » (section « Le demandeur : demander, ordonner, dissimuler »).",
        },
        { b: "h", t: "Défendre" },
        {
          b: "p",
          t: "Défendre une thèse, c'est d'abord l'examiner **avec les lieux de l'adversaire**. On connaît les lieux par l'exercice : parcourir sa thèse selon chaque lieu (espèces, contraires, définition, plus et moins, semblables) révèle d'où partira l'attaque. Il n'y a pas, dans les *Topiques*, de liste de lieux réservée à la défense ; la défense consiste à pouvoir prévoir et à faire en sorte que la thèse résiste à l'examen. On peut alors :",
        },
        {
          b: "liste",
          items: [
            "**Choisir ses modalités.** Défendre une thèse d'accident ou de simple attribution particulière est plus facile que défendre une définition ; prudence, donc, avant de soutenir qu'un énoncé est la définition, le propre ou le genre.",
            "**Distinguer les sens** avant de répondre : une homonymie non signalée fait réfuter le répondeur, non la thèse.",
            "**Faire expliciter la relation.** Si le demandeur use d'un lieu, c'est qu'il s'appuie sur une affinité ou une répugnance admise : demander laquelle, et si elle est assurée (un lieu mobile peut tromper).",
            "**Tester l'universalité.** Un lieu qui prend un attribut particulier du genre pour universel (II, 4) est un lieu faux : le signaler.",
            "**Repérer le moyen terme.** La plupart des attaques se réduisent à un syllogisme dont une prémisse est douteuse : c'est elle qu'il faut contester.",
          ],
        },
        {
          b: "rem",
          titre: "un lieu est une stratégie, mais aussi une loi",
          t: "Dans la pratique, le lieu se manifeste comme un précepte (« examiner si… ») ; dans sa justification, comme une maxime. Savoir attaquer, c'est suivre le précepte ; savoir pourquoi cela marche, c'est connaître la maxime. Il faut les deux.",
        },
      ],
    },
    {
      id: "posterite",
      titre: "Après Aristote : Cicéron, Boèce, les médiévaux, Perelman",
      blocs: [
        {
          b: "histoire",
          titre: "Cicéron : les différences sans les maximes",
          t: [
            "Cicéron écrit en 44 avant notre ère les *Topica*, pour son ami le juriste Trebatius. Il ne donne que les « différences », sans les maximes. Sa liste est plus maniable que celle d'Aristote : la définition, la division, l'étymologie (*notatio*, le sens d'un mot d'après son origine), les coordonnés (*coniugata*, mots de même famille), le genre, l'espèce, la ressemblance, la différence, les contraires, les rapports (*adiuncta*, ce qui accompagne la chose), les conséquents, les antécédents, les répugnances (ce qui est incompatible), les causes, les effets, la comparaison (avec le plus grand, le plus petit, l'égal).",
            "Boèce (VIᵉ siècle) commente Cicéron et hiérarchise ses divisions dans le *De topicis differentiis* ; Thémistios l'avait fait avant lui, puis Fonseca et Toletus après lui. La distinction de la maxime et de la différence de maxime, présentée plus haut, n'est pas d'Aristote : elle vient de Boèce, et c'est elle que reprend toute la scolastique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Abélard (XIIᵉ siècle)", t: "Le lieu donne à la conséquence sa force d'inférence (*vis inferentiae*), à partir de la relation au terme inféré." },
            { titre: "Thomas d'Aquin (XIIIᵉ siècle)", t: "Le lieu est la relation de l'inférant à l'inféré (*habitudo inferentis ad illatum*) qui fonde la vérité de l'argument dialectique (*De fallaciis*)." },
            { titre: "Pierre d'Espagne (XIIIᵉ siècle)", t: "Dans ses *Summulae logicales*, un traité « des lieux » ; le lieu donne sa fermeté à l'argument." },
          ],
        },
        {
          b: "p",
          t: "Plusieurs historiens (Stump, Green-Pedersen) montrent que la théorie médiévale des **conséquences** (chez Abélard, Pierre d'Espagne, Ockham) est née en partie de la théorie des lieux : une maxime est une règle d'inférence que la logique des conséquences généralisera. On peut lire ce chemin comme le passage de la topique à la logique formelle des propositions. Stump a traduit et commenté le *De topicis differentiis* (1978) ; Green-Pedersen a écrit une histoire de *La tradition des Topiques au Moyen Âge* (1984) ; Stump a replacé la dialectique dans le développement de la logique médiévale (1989).",
        },
        {
          b: "p",
          t: "Dans la rhétorique contemporaine, Perelman et Olbrechts-Tyteca reprennent le mot « lieux » pour des prémisses très générales sur le préférable (quantité, qualité, ordre…), sur lesquelles repose l'accord avec l'auditoire : voir le chapitre « Persuader : rhétorique et nouvelle rhétorique » de l'argumentation formelle. Le modèle de Toulmin (garant, loi de passage) et les schémas d'arguments de Walton, avec leurs questions critiques, prolongent le projet des lieux : voir les chapitres « La structure d'un argument » et « Les schémas d'argumentation, un par un ».",
        },
        {
          b: "retenir",
          titre: "à retenir",
          t: [
            "Aristote ne définit pas le lieu : il le décrit par sa fonction (faire abonder en raisonnements) et l'appelle aussi élément (*stoicheion*). Un lieu est un critère d'inférence : une affinité ou une répugnance d'attribution tirée de la relation logique qu'on a admise entre des notions.",
            "Le lieu incarne le dictum de omni et de nullo dans une matière admise ; c'est une thèse d'école qu'il en soit ainsi de tout argument. Beaucoup de lieux ne sont pas des syllogismes catégoriques ; ceux qui le sont mettent en œuvre Felapton, Camestres, Celarent, Barbara.",
            "Un lieu se dit en maxime (pourquoi cela vaut), en différence (à quelle famille il appartient) et en précepte (que faire) ; un lieu n'est pas une prémisse.",
            "Le lieu propre, ou espèce, est un lieu commun contracté sur un genre de problèmes. Les livres IV à VII donnent des lieux propres à chaque modalité d'attribution : genre, propre, définition.",
            "Les lieux se rangent par la conclusion visée, par la relation, par la visée utilitaire ; destructifs avant constructifs ; intrinsèques avant extrinsèques. Détruire est plus facile qu'établir pour l'universelle et la définition ; l'inverse pour l'accident.",
            "Les deux erreurs à éviter dans l'argumentation par les contraires et le plus et le moins : les formes à deux prémisses négatives sont invalides ; il faut une prémisse de plus.",
            "Cicéron transmet des différences sans maximes ; Boèce distingue la maxime et la différence ; la tradition médiévale en tire une théorie des conséquences.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "lx01", niveau: 1, notions: ["noms-lieu"], type: "qcm",
      question: "Quel autre mot Aristote emploie-t-il indifféremment pour « lieu » (topos) ?",
      options: [
        { t: "Élément (stoicheion)", juste: true, pourquoi: "Aristote le dit en toutes lettres : ce qu'il appelle élément est la même chose que le lieu." },
        { t: "Syllogisme", pourquoi: "Le syllogisme est un discours qui conclut ; le lieu est ce qui permet de le trouver." },
        { t: "Définition", pourquoi: "La définition est l'un des quatre prédicables, non un synonyme de lieu." },
        { t: "Sophisme", pourquoi: "Un sophisme est un raisonnement apparent ; le lieu n'est pas un défaut de raisonnement." },
      ],
    },
    {
      id: "lx02", niveau: 1, notions: ["definition-lieu", "noms-lieu"], type: "vraifaux",
      affirmation: "Aristote donne, au début des *Topiques*, une définition du lieu en genre et différence.",
      juste: false,
      pourquoi: "Il ne le définit que par sa fonction : le lieu sert à trouver des raisonnements en abondance. Les définitions du lieu en genre et différence viennent des commentateurs.",
    },
    {
      id: "lx03", niveau: 1, notions: ["posterite"], type: "qcm",
      question: "Comment Cicéron, dans les *Topica*, nomme-t-il les lieux ?",
      options: [
        { t: "Des sièges d'arguments", juste: true, pourquoi: "Le lieu est l'endroit où l'on va chercher l'argument, comme on cherche le gibier là où il vit." },
        { t: "Des prémisses universelles", pourquoi: "C'est plutôt l'usage de Perelman pour des prémisses très générales sur le préférable." },
        { t: "Des modes du syllogisme", pourquoi: "Les modes sont les formes de syllogisme, indépendantes de la matière." },
        { t: "Des figures du discours", pourquoi: "Les figures relèvent de l'élocution, non de l'invention des arguments." },
      ],
    },
    {
      id: "lx05", niveau: 1, notions: ["ordonnance"], type: "vraifaux",
      affirmation: "Les lieux du genre sont rassemblés dans le livre V des *Topiques*.",
      juste: false,
      pourquoi: "Le livre IV porte sur le genre ; le livre V sur le propre ; les livres VI et VII sur la définition.",
    },
    {
      id: "lx06", niveau: 2, notions: ["maxime-precepte"], type: "qcm",
      question: "« Examiner si le sujet est susceptible du contraire de l'attribut » est, dans la théorie du lieu complet, un :",
      options: [
        { t: "Précepte", juste: true, pourquoi: "Un précepte dit quoi faire : examiner si… ; il s'oppose à la maxime, qui dit pourquoi cela vaut." },
        { t: "Maxime", pourquoi: "La maxime est la règle générale qui fonde l'inférence, par exemple : les contraires ne peuvent appartenir ensemble au même sujet." },
        { t: "Conclusion", pourquoi: "La conclusion est l'énoncé qu'on obtient à la fin de l'argument." },
        { t: "Sophisme", pourquoi: "Un précepte n'est pas un raisonnement, et il n'a donc ni validité ni défaut à ce titre." },
      ],
    },
    {
      id: "lx07", niveau: 2, notions: ["examen-especes"], type: "syllogisme",
      syllogisme: ESPECES, pointDeVue: trad, demande: ["figure", "mode", "validite"],
    },
    {
      id: "lx08", niveau: 2, notions: ["lieu-contraires"], type: "syllogisme",
      syllogisme: CONTRAIRE, pointDeVue: bool, demande: ["mode", "nom"],
    },
    {
      id: "lx09", niveau: 2, notions: ["commun-propre"], type: "qcm",
      question: "Qu'est-ce qui distingue un lieu propre (espèce) d'un lieu commun ?",
      options: [
        { t: "Il est contracté à un genre de problèmes, à une matière", juste: true, pourquoi: "Le lieu propre est un lieu commun appliqué à une seule matière ; il perd de son extension et gagne en précision." },
        { t: "Il ne repose sur aucune maxime", pourquoi: "Tout lieu s'appuie sur une maxime ; le lieu propre aussi." },
        { t: "Il ne sert qu'à établir, jamais à détruire", pourquoi: "La distinction ne concerne pas l'usage : destructif ou constructif." },
        { t: "Il est toujours un syllogisme de première figure", pourquoi: "Les lieux propres mettent en œuvre divers modes, ou aucun mode catégorique." },
      ],
    },
    {
      id: "lx10", niveau: 2, notions: ["lieu-definition"], type: "qcm",
      question: "Pour réfuter « il est possible de commettre une injustice envers Dieu », on définit l'injustice comme une nuisance volontaire, puis on remarque qu'on ne peut nuire volontairement à Dieu. Quel lieu est employé ?",
      options: [
        { t: "Le lieu de la définition : ce qui répugne à la définition répugne au défini", juste: true, pourquoi: "L'attribut (injustice) a été défini, et l'on montre que la définition ne convient pas au sujet." },
        { t: "Le lieu du plus et du moins", pourquoi: "Aucune comparaison de degrés n'intervient." },
        { t: "Le lieu des cas et des coordonnés", pourquoi: "On ne passe pas d'une forme dérivée d'un mot à une autre." },
        { t: "L'examen par espèces", pourquoi: "On ne parcourt pas d'espèces du sujet : on utilise une définition." },
      ],
    },
    {
      id: "lx11", niveau: 2, notions: ["lieu-definition"], type: "syllogisme",
      syllogisme: DEFINITION, pointDeVue: bool, demande: ["figure", "nom"],
    },
    {
      id: "lx12", niveau: 2, notions: ["ordonnance", "usage-lieux"], type: "vraifaux",
      affirmation: "Une définition est plus facile à établir qu'à détruire.",
      juste: false,
      pourquoi: "C'est l'inverse : un seul défaut suffit à détruire une définition, alors qu'on ne l'établit qu'en montrant que tous ses éléments conviennent et qu'elle se réciproque avec le défini.",
    },
    {
      id: "lx13", niveau: 2, notions: ["ordonnance", "reciprocite"], type: "vraifaux",
      affirmation: "Un accident est plus facile à établir qu'à détruire.",
      juste: true,
      pourquoi: "Pour l'établir, il suffit de montrer qu'il appartient ; pour le détruire, il faut montrer qu'il n'appartient à rien de ce qui est sous le sujet.",
    },
    {
      id: "lx14", niveau: 2, notions: ["plus-moins"], type: "qcm",
      question: "« Si même le champion du monde ne parvient pas à traverser la Manche à la nage en une heure, un débutant n'y parviendra pas non plus. » Quel lieu cet argument emploie-t-il ?",
      options: [
        { t: "Le plus et le moins", juste: true, pourquoi: "Ce qui manque à celui qui devrait le plus en disposer manque a fortiori à celui qui en dispose moins." },
        { t: "Le contraire suit le contraire", pourquoi: "Aucun couple de contraires n'est en jeu." },
        { t: "L'examen par espèces", pourquoi: "On ne descend pas à des espèces d'un genre." },
        { t: "La définition", pourquoi: "Aucun terme n'est défini." },
      ],
    },
    {
      id: "lx15", niveau: 3, notions: ["lieu-dictum"], type: "vraifaux",
      affirmation: "Le dictum de omni et de nullo suffit à justifier tout argument, de sorte que tout argument est un lieu.",
      juste: false,
      pourquoi: "Étendre le dictum à tout argument est une thèse d'école, non d'Aristote. Beaucoup de lieux reposent sur des relations (contraires, semblables, cas) qui ne sont pas des syllogismes catégoriques.",
    },
    {
      id: "lx16", niveau: 3, notions: ["ordonnance", "usage-lieux"], type: "nombre",
      question: "Parmi les quinze modes valides du point de vue booléen, combien concluent par une proposition A, c'est-à-dire par une universelle affirmative ?",
      reponse: 1,
      pourquoi: "Seul Barbara conclut en A. C'est pourquoi on établit une universelle affirmative plus difficilement qu'on ne la détruit : six modes concluent en O.",
    },
    {
      id: "lx17", niveau: 3, notions: ["lieu-contraires"], type: "syllogisme",
      syllogisme: DEUX_NEGATIVES, pointDeVue: bool, demande: ["validite", "regle"],
    },
    {
      id: "lx18", niveau: 3, notions: ["examen-especes", "lieu-dictum"], type: "syllogisme",
      syllogisme: ESPECES, pointDeVue: bool, demande: ["validite"],
    },
    {
      id: "lx19", niveau: 3, notions: ["lieu-contraires"], type: "qcm",
      question: "Pourquoi l'argument « aucun courage n'est un vice ; aucune lâcheté n'est un courage ; donc toute lâcheté est un vice » est-il à corriger ?",
      options: [
        { t: "Il a deux prémisses négatives : on n'en peut rien conclure ; il faut une prémisse affirmative sur le contraire", juste: true, pourquoi: "Avec « tout contraire du courage est un vice » et « toute lâcheté est un contraire du courage », on obtient Barbara." },
        { t: "Il est valide, mais sa conclusion est fausse", pourquoi: "Un argument valide ne mène pas du vrai au faux, et la forme EEA n'est pas valide." },
        { t: "Il est correct en deuxième figure", pourquoi: "Aucune figure ne rend valides deux prémisses négatives." },
        { t: "Il est valide seulement au point de vue traditionnel", pourquoi: "L'import existentiel ne change rien à la règle des deux prémisses négatives." },
      ],
    },
    {
      id: "lx20", niveau: 3, notions: ["genre-propre"], type: "qcm",
      question: "Pour réfuter que la science soit le genre de la justice, on observe que la justice commutative n'est pas une science. Quel moyen terme sert ici ?",
      options: [
        { t: "Une espèce du sujet : la justice commutative", juste: true, pourquoi: "Si une espèce du sujet n'est pas une science, la science n'est pas universellement le genre du sujet." },
        { t: "Un genre de l'attribut", pourquoi: "L'argument ne remonte pas au genre de la science." },
        { t: "Un contraire de la justice", pourquoi: "On ne passe pas par l'injustice." },
        { t: "Une forme dérivée du mot « justice »", pourquoi: "Ce serait le lieu des cas et des coordonnés." },
      ],
    },
    {
      id: "lx21", niveau: 3, notions: ["reciprocite", "genre-propre"], type: "qcm",
      question: "Pourquoi certains lieux du propre servent-ils aussi contre une définition ?",
      options: [
        { t: "Parce que le propre et la définition se réciproquent tous deux avec le sujet", juste: true, pourquoi: "Ce qu'on vérifie d'un attribut réciproque, on peut le vérifier de l'autre." },
        { t: "Parce que la définition est un accident", pourquoi: "La définition dit l'essence ; l'accident est extérieur." },
        { t: "Parce que le propre est un genre", pourquoi: "Le propre n'est pas un genre ; il ne dit pas l'essence." },
        { t: "Parce que les quatre modalités s'incluent", pourquoi: "Pelletier rejette la lecture inclusive : les modalités s'excluent." },
      ],
    },
    {
      id: "lx22", niveau: 3, notions: ["genre-propre", "examen-especes"], type: "syllogisme",
      syllogisme: GENRE, pointDeVue: trad, demande: ["figure", "mode"],
    },
    {
      id: "lx23", niveau: 3, notions: ["maxime-precepte", "posterite"], type: "vraifaux",
      affirmation: "La distinction entre maxime et différence de maxime se trouve telle quelle chez Aristote.",
      juste: false,
      pourquoi: "Elle vient de Boèce, qui l'a transmise à la scolastique. Aristote parle de lieux et d'éléments sans cette distinction.",
    },
    {
      id: "lx24", niveau: 3, notions: ["posterite"], type: "qcm",
      question: "Que sont les « lieux » chez Perelman et Olbrechts-Tyteca ?",
      options: [
        { t: "Des prémisses très générales sur le préférable, qui fondent l'accord avec l'auditoire", juste: true, pourquoi: "Par exemple : le durable vaut mieux que l'éphémère." },
        { t: "Les noms des modes du syllogisme", pourquoi: "Ces noms viennent de la tradition scolastique." },
        { t: "Les quatre prédicables", pourquoi: "Ce sont des notions de la logique des termes." },
        { t: "Les figures de style de l'orateur", pourquoi: "Les lieux relèvent de l'invention de l'argument, non du style." },
      ],
    },
    {
      id: "lx25", niveau: 3, notions: ["lieu-dictum", "definition-lieu"], type: "qcm",
      question: "Pourquoi un lieu n'est-il pas une prémisse de l'argument ?",
      options: [
        { t: "Il est le critère qui rend l'inférence possible entre les prémisses, non l'une d'elles", juste: true, pourquoi: "Le lieu indique l'affinité ou la répugnance qui justifie le passage ; les prémisses sont les propositions obtenues du répondeur." },
        { t: "Parce qu'il n'est jamais énoncé", pourquoi: "On peut énoncer le lieu sous forme de maxime ; il reste un critère, non une prémisse." },
        { t: "Parce qu'il est toujours faux", pourquoi: "Un lieu est une règle admise, qui peut être vraie." },
        { t: "Parce qu'il remplace la conclusion", pourquoi: "La conclusion reste distincte du lieu." },
      ],
    },
    {
      id: "lx26", niveau: 4, notions: ["lieu-semblable", "lieu-contraires"], type: "formaliser",
      phrase: "Un contraire n'a qu'un seul contraire.",
      dictionnaire: { C: "x est un contraire de y" },
      attendue: "∀x∀y∀z((C(x, y) ∧ C(z, y)) → x = z)",
    },
    {
      id: "lx27", niveau: 4, notions: ["lieu-semblable"], type: "validite", l: "po",
      premisses: ["∀x∀y∀z((C(x, y) ∧ C(z, y)) → x = z)", "C(a, c)", "C(b, c)"],
      conclusion: "a = b",
      explication: "C'est le ressort du *Protagoras* : si l'on a fait accorder qu'un contraire n'a qu'un contraire, deux contraires d'un même terme sont identiques.",
    },
    {
      id: "lx28", niveau: 4, notions: ["lieu-semblable"], type: "validite", l: "po",
      premisses: ["C(a, c)", "C(b, c)"],
      conclusion: "a = b",
      explication: "Sans la règle « un contraire n'a qu'un contraire », rien n'oblige a et b à être identiques : la règle est la prémisse dialectique à faire accorder d'abord.",
    },
    {
      id: "lx29", niveau: 4, notions: ["maxime-precepte", "commun-propre"], type: "syllogisme",
      syllogisme: AILES, pointDeVue: bool, demande: ["validite", "regle"],
    },
    {
      id: "lx30", niveau: 4, notions: ["ordonnance"], type: "qcm",
      question: "Pourquoi Aristote énonce-t-il d'abord les lieux destructifs ?",
      options: [
        { t: "Parce que les dialecticiens ont plus souvent à détruire, les positions étant d'ordinaire affirmatives", juste: true, pourquoi: "Détruire une universelle affirmative demande une particulière négative, la plus facile à conclure ; Aristote l'indique à propos du livre II." },
        { t: "Parce que les lieux constructifs n'existent pas", pourquoi: "Ils existent : VII, 3 à 5." },
        { t: "Parce que détruire est interdit au répondeur", pourquoi: "C'est le demandeur qui attaque ; rien n'interdit de détruire." },
        { t: "Parce que les lieux destructifs sont intrinsèques", pourquoi: "La distinction destructif ou constructif est indépendante de l'opposition intrinsèque ou extrinsèque." },
      ],
    },
    {
      id: "lx31", niveau: 4, notions: ["ordonnance"], type: "qcm",
      question: "Dans le principe d'ordre dégagé par Stump, quels lieux viennent d'abord ?",
      options: [
        { t: "Les lieux tirés de notions intrinsèques : genre, définition, espèce", juste: true, pourquoi: "Ils sont proches de l'essence ; les lieux extrinsèques (contraire, semblable) suivent, plus faciles mais moins solides." },
        { t: "Les lieux tirés des contraires", pourquoi: "Ils sont extrinsèques et viennent après." },
        { t: "Les lieux du semblable", pourquoi: "Ils sont extrinsèques." },
        { t: "Les lieux des cas et des coordonnés", pourquoi: "Ils viennent aussi après les intrinsèques." },
      ],
    },
    {
      id: "lx32", niveau: 4, notions: ["usage-lieux", "examen-especes"], type: "qcm",
      question: "Vous devez réfuter « tout plaisir est un bien ». Quel lieu et quel mode sont les plus directs ?",
      options: [
        { t: "L'examen par espèces ou l'objection : chercher une espèce de plaisir qui n'est pas un bien (Felapton)", juste: true, pourquoi: "Un seul contre-exemple suffit à détruire une universelle ; il faut faire accorder que l'espèce existe." },
        { t: "Le lieu constructif de la définition : définir le plaisir (Barbara)", pourquoi: "Barbara est le mode qui conclut une universelle affirmative : il établit, il ne réfute pas." },
        { t: "Le lieu des cas : examiner « plaisamment » et « plaisir »", pourquoi: "Ce lieu demande une forme dérivée à comparer ; il n'offre pas de contre-exemple." },
        { t: "Aucun : un plaisir ne peut pas être réfuté", pourquoi: "Rien n'empêche l'attaque, dont le dialecticien fait son métier." },
      ],
    },
    {
      id: "lx33", niveau: 4, notions: ["usage-lieux", "examen-especes"], type: "qcm",
      question: "Dans « le bien est-il le genre du plaisir ? », quelle attaque suit l'examen par espèces ?",
      options: [
        { t: "Chercher une espèce de plaisir qui ne soit pas un bien, comme le plaisir né de la débauche", juste: true, pourquoi: "Si une espèce du sujet n'est pas un bien, le bien n'est pas universellement le genre du plaisir." },
        { t: "Montrer que tout bien est un plaisir", pourquoi: "Ce serait une conversion de l'universelle affirmative, qui n'est pas permise." },
        { t: "Montrer que le plaisir est un bien", pourquoi: "Cela conforterait la thèse." },
        { t: "Comparer le plaisir et la douleur sans autre moyen terme", pourquoi: "La comparaison ne produit pas d'espèce du plaisir qui échappe au bien." },
      ],
    },
    {
      id: "lx35", niveau: 5, notions: ["plus-moins", "lieu-contraires"], type: "qcm",
      question: "Pour que « aucun dieu n'est omniscient ; aucun homme n'est un dieu ; donc aucun homme n'est omniscient » devienne un syllogisme valide, que faut-il faire ?",
      options: [
        { t: "Poser que l'homme est inférieur aux dieux et qu'aucun être inférieur aux dieux n'est omniscient (Celarent)", juste: true, pourquoi: "On réintroduit la relation du moins au plus ; la forme EAE de la première figure est valide." },
        { t: "Rien : la forme est déjà valide", pourquoi: "Deux prémisses négatives ne donnent aucune conclusion." },
        { t: "Remplacer la conclusion par une particulière", pourquoi: "Deux prémisses négatives ne concluent rien, quelle que soit la conclusion." },
        { t: "Passer en troisième figure", pourquoi: "Changer de figure ne répare pas deux prémisses négatives." },
      ],
    },
    {
      id: "lx36", niveau: 5, notions: ["lieu-dictum", "definition-lieu"], type: "qcm",
      question: "Que soutient Pelletier sur l'identité du syllogisme dialectique et du syllogisme des *Premiers Analytiques* ?",
      options: [
        { t: "Qu'il s'agit du même syllogisme, appliqué à des matières différentes", juste: true, pourquoi: "Avec Grimaldi et Berti, il s'oppose à De Pater et à Brunschwig, pour qui les *Topiques* n'ont pas la structure à trois termes." },
        { t: "Qu'ils n'ont rien de commun", pourquoi: "C'est la thèse de la différence." },
        { t: "Que le syllogisme dialectique est toujours catégorique", pourquoi: "Beaucoup de lieux ne le sont pas." },
        { t: "Que seul le syllogisme dialectique est valide", pourquoi: "Rien de tel n'est soutenu." },
      ],
    },
    {
      id: "lx37", niveau: 5, notions: ["posterite", "maxime-precepte"], type: "qcm",
      question: "Que doit la théorie médiévale des conséquences à celle des lieux, selon Stump et Green-Pedersen ?",
      options: [
        { t: "Une part de son origine : une maxime est une règle d'inférence que la logique des conséquences généralise", juste: true, pourquoi: "On passe de la topique à la logique des propositions chez Abélard, Pierre d'Espagne, Ockham." },
        { t: "Rien du tout", pourquoi: "Les historiens montrent le contraire." },
        { t: "Ses modes syllogistiques", pourquoi: "Les modes viennent des *Premiers Analytiques*." },
        { t: "Sa division en dix catégories", pourquoi: "Cette division vient des *Catégories*." },
      ],
    },
    {
      id: "lx38", niveau: 5, notions: ["lieu-semblable"], type: "qcm",
      question: "Qu'est-ce que le raisonnement par supposition ?",
      options: [
        { t: "On se fait concéder qu'il en va du cas visé comme d'un cas semblable plus facile à discuter, puis on conclut", juste: true, pourquoi: "La conclusion s'appuie sur la supposition accordée, non sur un syllogisme catégorique." },
        { t: "Un syllogisme de première figure à prémisses supposées fausses", pourquoi: "La supposition porte sur la similitude des cas, non sur la fausseté des prémisses." },
        { t: "Une induction par énumération des espèces", pourquoi: "C'est l'examen par espèces." },
        { t: "Une définition par le genre et la différence", pourquoi: "Aucune définition n'est cherchée." },
      ],
    },
    {
      id: "lx39", niveau: 5, notions: ["examen-especes", "genre-propre"], type: "vraifaux",
      affirmation: "La maxime « ce qui répugne à l'espèce répugne au genre » est correcte.",
      juste: false,
      pourquoi: "Elle est fausse : aucun cheval n'est un homme, donc « homme » répugne à l'espèce « cheval », et pourtant « homme » ne répugne pas au genre « animal », puisque tout homme est un animal. La bonne maxime est « ce qui répugne à une espèce ne se dit pas universellement du genre ».",
    },
    {
      id: "lx40", niveau: 5, notions: ["reciprocite", "ordonnance"], type: "qcm",
      question: "Pourquoi les lieux communs de la simple attribution ouvrent-ils les livres II à VII ?",
      options: [
        { t: "Parce que la simple attribution précède chaque modalité (propre, genre, définition, accident) et en est présupposée", juste: true, pourquoi: "On ne peut attribuer sous une modalité sans attribuer d'abord ; les lieux communs servent donc à toutes les modalités." },
        { t: "Parce que l'accident est la modalité la plus importante", pourquoi: "Le mot « accident » a deux sens : la simple attribution ne s'identifie pas à la modalité accident." },
        { t: "Parce qu'ils sont tous destructifs", pourquoi: "La plupart servent aux deux usages." },
        { t: "Parce qu'ils sont propres au livre II", pourquoi: "Ce sont des lieux communs, par définition." },
      ],
    },
    {
      id: "lx41",
      niveau: 5,
      notions: ["definition-lieu"],
      type: "qcm",
      question: "Pour Pelletier, quelle est la différence entre un instrument et un lieu ?",
      options: [
        { t: "L'instrument recueille et classe les endoxes ; le lieu est le critère qui choisit, parmi eux, ceux qui attaquent le mieux une thèse.", juste: true, pourquoi: "Aristote ne les définit que par leur fonction (faire abonder) ; le partage est une thèse d'interprète." },
        { t: "L'instrument est une prémisse ; le lieu, une conclusion.", pourquoi: "Ni l'un ni l'autre n'est un énoncé du raisonnement." },
        { t: "L'instrument sert en science ; le lieu, en rhétorique.", pourquoi: "Les deux servent en dialectique ; le lieu sert aussi en rhétorique." },
      ],
    },
  ],
};
