import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const lieuRaziArguments: Chapitre = {
  id: "lieu-razi-arguments",
  titre: "Le lieu selon Rāzī : l'attaque de la théorie de la surface",
  resume:
    "Arguments de Rāzī contre la définition aristotélicienne (repos et mouvement relatifs ou absolus, pierre précieuse, Ibn al-Haytham, hors-cosmos), résumé analytique des faṣl 1 à 4, impénétrabilité, étendue et vide.",
  notions: [
    { id: "structure", nom: "Structure du faṣl 4 : admonitions, cinq arguments, un seul positif" },
    { id: "repos", nom: "L'oiseau, la pierre et la juxtaposition (musāmata)" },
    { id: "absolu", nom: "Mouvement relatif et absolu ; propriété intrinsèque et relation extrinsèque" },
    { id: "experiences", nom: "Expériences de pensée : boîte, sac de Rayy au Khorasan, gouttes de pluie" },
    { id: "tasse", nom: "L'extension dans la tasse : trois raisons de la distinguer du corps" },
    { id: "geometrie", nom: "Surface et volume : la cire, le cube, la boule" },
    { id: "haytham", nom: "Ibn al-Haytham : le lieu comme dimensions imaginées" },
    { id: "cosmos", nom: "Le hors-cosmos : localisation sans surface enveloppante" },
    { id: "intuition", nom: "Intellect et estimation (wahm) : le rôle de l'intuition" },
    { id: "fasl", nom: "Faṣl 1 à 3 : classification, existence, preuves contre l'extension" },
    { id: "impenetrabilite", nom: "Impénétrabilité (antitypie) et interpénétration" },
    { id: "vide", nom: "Étendue, vide et plénum" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "structure",
      titre: "Structure de l'argumentation",
      blocs: [
        {
          b: "p",
          t: "Une théorie du lieu se juge de deux façons : en voyant ce qu'elle explique, et en voyant ce que ses rivales n'expliquent pas. Le chapitre « Le lieu selon Rāzī : les théories et leur défense » a posé les théories (la surface d'Aristote et d'Avicenne, l'extension autosubsistante de Rāzī) et la défense de la seconde contre l'objection de l'interpénétration. Ce chapitre-ci passe à **l'attaque** : dans le quatrième et dernier faṣl de son étude du lieu (*al-Maṭālib al-ʿāliya*, vol. 5, p. 143-153), Fakhr al-Dīn al-Rāzī cherche à montrer que la définition du lieu comme surface du corps contenant mène à des absurdités. L'analyse suit l'article de Peter Adamson, « Fakhr al-Dīn al-Rāzī sur le lieu » (*Arabic Sciences and Philosophy* 27, 2017), dont l'annexe résume les quatre premiers faṣl.",
        },
        {
          b: "h",
          t: "Deux temps : rappeler, puis argumenter",
        },
        {
          b: "p",
          t: "Le faṣl 4 s'ouvre par six **admonitions** (*tanbīhāt*, §4.1), de simples rappels que l'on a étudiés dans le chapitre précédent. Il se poursuit par **cinq arguments complets** (§4.2). Ces derniers sont presque tous des critiques de la théorie rivale ; un seul est positif.",
        },
        {
          b: "def",
          titre: "argument négatif, argument positif",
          t: [
            "Un **argument positif** établit directement la thèse défendue : ici, que l'extension spatiale existe à part du corps qu'elle reçoit.",
            "Un **argument négatif** (ou réfutation par les conséquences) montre que la thèse adverse entraîne une absurdité ou une conséquence que l'adversaire refuse : on suppose la théorie de la surface vraie, on en tire une proposition inacceptable, et l'on conclut que la théorie est fausse (voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle pour le modus tollens qui sert de squelette).",
          ],
        },
        {
          b: "p",
          t: "Cette préférence pour la réfutation est la méthode d'Aristote et d'Avicenne eux-mêmes : on gagne une théorie en éliminant ses rivales. Mais ici l'adversaire est le maître de la tradition, et Rāzī retourne contre lui ses propres exemples. Le chapitre suit l'ordre de la discussion : le mouvement et le repos, les expériences de pensée, la géométrie, le hors-cosmos, puis les résumés analytiques et les notions voisines (impénétrabilité, étendue, vide).",
        },
        {
          b: "rem",
          titre: "Une numérotation à corriger",
          t: "L'annexe de l'article numérote deux fois l'étape 4.2.3.2 (c'est le chapeau 4.2.3.1 qui manque) ; dans le corps de l'article, l'argument de la tasse (Maṭālib 149-150) est désigné tantôt comme « troisième », tantôt par le numéro 4.2.3. L'ordre réel est celui de l'annexe : 4.2.1 repos et mouvement, 4.2.2 la tasse, 4.2.3 surface et volume, 4.2.4 le corps isolé, 4.2.5 le cosmos. Ce chapitre s'y tient.",
        },
        {
          b: "retenir",
          t: [
            "Le faṣl 4 des Maṭālib : six admonitions, puis cinq arguments, dont un seul (la tasse) est positif.",
            "La méthode est celle de l'élimination du rival, appliquée à la théorie de la surface.",
            "Rāzī utilise contre Avicenne des exemples d'Avicenne lui-même.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "mouvement",
      titre: "Mouvement et repos : relatif ou absolu",
      blocs: [
        {
          b: "p",
          t: "Rāzī commence, comme souvent, par l'argument qui a les conséquences les plus étendues (Maṭālib 146-147, §4.2.1). Il soutient que, si le lieu était la surface contenante, **ce qui est au repos serait en mouvement** et **ce qui est en mouvement serait au repos**.",
        },
        {
          b: "def",
          titre: "mouvement local",
          t: "Dans la tradition aristotélicienne, le mouvement local d'un corps consiste à **quitter un lieu pour un autre**. Le critère (ii) d'Avicenne (voir le chapitre précédent) le dit : le lieu est ce dont la chose se sépare par le mouvement. Tout l'argument vit de cette définition.",
        },
        {
          b: "h",
          t: "Le premier cas : l'oiseau et la pierre",
        },
        {
          b: "p",
          t: "L'exemple vient d'Avicenne, qui l'expose dans le *Shifāʾ* (Physique, II, 6, §4) au nom des critiques de la théorie d'Aristote (on le trouve aussi chez Abū l-Barakāt al-Baghdādī, *al-Muʿtabar*, vol. 2, p. 43). Un oiseau plane, immobile, dans un air qui s'écoule autour de lui ; une pierre repose, immobile, dans un cours d'eau. Leur lieu est la surface contenante, c'est-à-dire la couche d'air ou d'eau qui les touche. Cette couche change sans cesse. Donc leur lieu change.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "s", "¬(r ∧ s)"],
          conclusion: "¬p",
          legende: "p : le lieu est la surface contenante ; q : le lieu de l'oiseau change ; r : l'oiseau se meut (changer de lieu, c'est se mouvoir) ; s : l'oiseau est au repos ; la dernière prémisse dit que rien n'est à la fois en mouvement et au repos. Valide ; la prémisse que l'adversaire contestera est « s » (ou sa lecture).",
        },
        {
          b: "h",
          t: "La réponse d'Avicenne : des repères fixes",
        },
        {
          b: "p",
          t: "Avicenne suggère plus tard (*Shifāʾ*, Physique, II, 9, §10) de comprendre le repos autrement : une chose est au repos lorsque sa **relation à certains points fixes** (*umūr thābita*) ne change pas. C'est la **juxtaposition** (*musāmata*), le fait de rester en regard de quelque chose. Rāzī retient cette suggestion comme la réponse principale de l'aristotélicien, et la discute.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un repère proche", t: "L'oiseau est au repos par rapport à un arbre voisin : sa position relative ne change pas, même si l'air coule." },
            { titre: "Le repère immobile de l'aristotélicien", t: "Dans l'esprit d'Aristote, on prend la plus proche surface contenante qui, elle, ne bouge pas : la rivière tout entière, non l'eau qui coule, pour le bateau (Physique IV, 4, 212a). Pour l'oiseau, ce serait en dernier ressort la sphère céleste la plus basse, lieu ultime immobile." },
            { titre: "Une nuance sur Avicenne", t: "Avicenne ne soutient pas vraiment une théorie relativiste : il tient repos et mouvement pour des accidents qui appartiennent intrinsèquement au corps. C'est Rāzī qui tire de sa suggestion une théorie relationnelle, pour mieux l'attaquer ; Adamson le signale." },
          ],
        },
        {
          b: "h",
          t: "L'objection de Rāzī : le repos n'est pas la juxtaposition",
        },
        {
          b: "p",
          t: "Imagine une pierre précieuse dans une boîte que l'on porte dans la rue. Elle reste au repos par rapport à la boîte, et pourtant elle est, en réalité, en mouvement (§4.2.1.1). Être juxtaposé à quelque chose de fixe ne suffit donc pas à être au repos. Rāzī ajoute quatre points (§4.2.1.1.1-4), dont deux sont des exemples et deux des arguments conceptuels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Exemple 1 : la chute", t: "Deux objets identiques lâchés d'une même hauteur restent juxtaposés tout le temps de leur chute. Ils sont donc au repos l'un par rapport à l'autre, alors qu'ils tombent. Les deux gouttes de pluie qui tombent côte à côte, citées par Adamson, illustrent le même cas." },
            { titre: "Exemple 2 : les sphères célestes", t: "Deux sphères célestes en rotation, l'une contre l'autre, restent juxtaposées tout en tournant." },
            { titre: "Argument 3 : priorité du repos", t: "Le repos appartient au corps en lui-même ; la juxtaposition est une relation extrinsèque qui en dépend. Ce qui est premier ne peut pas être défini par ce qui est second : repos et juxtaposition ne sont pas la même chose (Maṭālib 147-148, §4.2.1.1.3)." },
            { titre: "Argument 4 : indépendance conceptuelle", t: "On peut concevoir une chose comme étant au repos en soi, par l'emplacement (*ḥayyiz*) où elle se trouve, sans penser à rien d'autre. On ne peut pas concevoir la juxtaposition sans penser à autre chose. Donc ce sont deux notions distinctes (§4.2.1.1.4)." },
          ],
        },
        {
          b: "argument",
          premisses: ["p", "¬q", "r → (p → q)"],
          conclusion: "¬r",
          legende: "p : on peut concevoir le repos sans rien penser d'autre ; q : on peut concevoir la juxtaposition sans rien penser d'autre ; r : le repos est la juxtaposition. La troisième prémisse est le principe d'indiscernabilité des identiques appliqué à la conception. Valide ; le principe est contestable (voir le chapitre précédent, « test de l'indépendance conceptuelle »).",
        },
        {
          b: "p",
          t: "L'adversaire a encore une ressource : nier ce que Rāzī tient pour évident. Mais Rāzī répond (*ad* 4.2.1.1) qu'il serait **obstiné** de nier que l'oiseau et la pierre soient bel et bien au repos dans la situation décrite. La charge du paradoxe retombe sur l'aristotélicien.",
        },
        {
          b: "h",
          t: "Mouvement absolu, mouvement relatif",
        },
        {
          b: "def",
          titre: "mouvement relatif, mouvement absolu",
          t: [
            "Selon la conception **relative**, on ne peut dire d'une chose qu'elle se meut ou qu'elle repose que **par rapport à d'autres corps** : le mouvement est un changement de relation.",
            "Selon la conception **absolue**, une chose se meut si elle **change de région d'espace**, quels que soient les autres corps. Le mouvement est alors une propriété de la chose, non une relation.",
          ],
        },
        {
          b: "def",
          titre: "propriété intrinsèque, relation extrinsèque",
          t: "Une **propriété intrinsèque** (*fī dhātihi*) appartient à une chose en elle-même ; une **relation extrinsèque** (*nisba ilā l-ghayr*, « rapport à autre chose ») suppose un autre terme. Rāzī range le mouvement et le repos du côté intrinsèque, la juxtaposition du côté extrinsèque : la relation est postérieure à la propriété, on ne peut donc pas définir la seconde par la première.",
        },
        {
          b: "p",
          t: "La conséquence est radicale. Si le mouvement est absolu, **une pierre seule dans un espace infini peut se mouvoir** : il n'y a pas d'autre corps par rapport auquel elle bougerait, mais elle change de région. Adamson comprend que, pour Rāzī, les régions de l'espace sont localisées de façon primitive (rien d'autre qu'elles ne les individualise), et que les corps bougent ou non *par rapport à elles* ; les régions elles-mêmes ne quittent jamais leur emplacement.",
        },
        {
          b: "ex",
          titre: "La sphère qui tourne",
          t: "Une sphère qui tourne sur elle-même ne change pas de région dans son ensemble, et pourtant elle se meut. Rāzī ne traite pas le cas ; la réponse probable est que ses parties, elles, changent de région comme il convient. L'objection montre que la conception absolue doit être appliquée aux parties autant qu'au tout.",
        },
        {
          b: "histoire",
          titre: "Un écho de Newton, Leibniz et Clarke",
          t: "L'opposition entre un mouvement défini par rapport à un espace (absolu) et un mouvement défini par rapport à d'autres corps (relatif) est celle qui oppose Newton, défenseur de l'espace absolu, à Leibniz, pour qui l'espace n'est que l'ordre des coexistences, dans la correspondance Leibniz-Clarke (1715-1716). Rāzī ne connaît évidemment pas ce débat, et sa position ne se confond pas avec celle de Newton : il parle de régions de lieu et non de référentiels inertiels. Mais la structure de l'alternative est la même ; voir le chapitre « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "piege",
          t: "Ne conclus pas que Rāzī nie que le mouvement puisse se décrire en termes de relations : il nie que la relation le **définisse**. Autre piège : l'argument ne prouve pas que le lieu est l'espace ; il prouve que l'*une* des définitions du lieu, celle qui le réduit à la surface contenante et qui suppose un mouvement défini par quitter-un-lieu, a des conséquences inacceptables si l'on garde les intuitions ordinaires sur le repos.",
        },
        {
          b: "retenir",
          t: [
            "Si le lieu est la surface contenante, l'oiseau et la pierre, au repos dans un fluide qui coule, changeraient de lieu : donc se mouvraient.",
            "La réponse d'Avicenne (repos = relation stable à des repères fixes) fait du mouvement une relation ; Rāzī lui oppose des cas où la juxtaposition et le repos se séparent, et le test de l'indépendance conceptuelle.",
            "Rāzī défend un mouvement absolu : changer de région d'espace. Une pierre seule dans un espace infini peut se mouvoir.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "experiences",
      titre: "Expériences de pensée (pierre, sac, tasse)",
      blocs: [
        {
          b: "p",
          t: "Rāzī argumente par des scènes que chacun peut imaginer. Cette section présente la seconde moitié du premier argument (la pierre dans le sac) puis l'argument positif de la tasse. Une **expérience de pensée** est un cas imaginé dont on juge intuitivement le résultat, pour en tirer une conclusion théorique ; sa force dépend de l'accord sur l'intuition.",
        },
        {
          b: "h",
          t: "Le sac de Rayy au Khorasan (§4.2.1.2)",
        },
        {
          b: "p",
          t: "On vient de voir que, selon la théorie de la surface, ce qui est au repos peut changer de lieu. Rāzī retourne l'exemple : ce qui se meut peut garder le même lieu. Prends une pierre précieuse que l'on met dans un sac, et porte le sac de **Rayy** (ville proche de l'actuelle Téhéran, patrie de Rāzī) au **Khorasan** (vaste région du nord-est de l'Iran actuel). La surface intérieure du sac est le lieu de la pierre, et elle reste en contact avec elle pendant tout le voyage. La pierre garde donc le même lieu : selon la théorie de la surface, **elle est au repos**, et pourtant elle a voyagé de Rayy au Khorasan.",
        },
        {
          b: "liste",
          items: [
            "**Réponse simple d'Avicenne.** La pierre reste bien au même endroit, à savoir dans le sac ; la question de savoir si le sac se meut est une question distincte.",
            "**Réponse aristotélicienne par la surface immobile.** Le mauvais point de référence a été choisi : il faut prendre la plus proche surface contenante *immobile*, comme pour le bateau sur la rivière. Mais appliquée à la pierre du sac, cette réponse mène à dire que son lieu est, en fin de compte, la sphère céleste la plus basse : c'est loin de préserver nos intuitions d'avant la philosophie.",
            "**Objection technique (*ad* 4.2.1.2).** Strictement, la pierre ne se meut pas *par elle-même* (*bi-dhāt*) mais seulement *par supposition* (*bi-l-farḍ*), par le fait que le sac se meut. Rāzī rétorque qu'il serait obstiné de soutenir qu'une chose puisse aller de Rayy au Khorasan sans se mouvoir en elle-même.",
          ],
        },
        {
          b: "rem",
          titre: "Qui répond quoi ?",
          t: "Un résumé de l'article attribue à Rāzī lui-même la distinction « par soi » et « par supposition ». Dans l'annexe d'Adamson, c'est l'objection qu'il prête à l'adversaire, suivie de la réponse de Rāzī (« il serait obstiné… »). On suit ici la lecture de l'annexe, qui est la seule cohérente avec la phrase finale.",
        },
        {
          b: "p",
          t: "Dans la boîte, dans le sac, dans l'air : le schéma est toujours le même. On choisit un cas où **la surface contenante** et **l'état de repos** se séparent, et l'on montre que la définition du lieu par la surface donne la mauvaise réponse. Le sac est le miroir de l'oiseau : le premier cas montre un repos qui change de lieu, le second un mouvement qui garde son lieu.",
        },
        {
          b: "h",
          t: "La tasse : un argument positif (§4.2.2)",
        },
        {
          b: "p",
          t: "Le deuxième argument (Maṭālib 149-150) est le seul qui cherche à prouver quelque chose : l'extension **à l'intérieur d'une tasse** doit être distincte de l'extension du corps qu'elle contient. Il va donc au-delà de ce que le faṣl 3 prétendait (que les deux extensions *peuvent* être distinctes) : il affirme qu'elles le **sont**. Rāzī donne trois raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "4.2.2.1 : le vide est possible", t: "Rāzī affirme que le vide existe ou du moins est possible, comme il le montrera plus loin dans les Maṭālib. Alors il y a de l'extension dans la tasse sans aucun corps : l'extension spatiale peut donc exister sans l'extension corporelle." },
            { titre: "4.2.2.2 : le plénum est à prouver", t: "Même si le vide était impossible, il faut le prouver. Il est donc évident qu'il y a de l'extension dans la tasse, mais non qu'il y a une extension *corporelle* dans la tasse. Ce qui est évident et ce qui ne l'est pas ne sont pas la même chose." },
            { titre: "4.2.2.3 : le même individu, des corps qui changent", t: "L'extension dans la tasse reste un seul et même individu (*shakhṣ*) quand l'air est remplacé par l'eau. Les corps changent ; elle demeure. Elle est donc autre chose qu'eux (la même raison figure dans le Mulakhkhaṣ, fol. 91v)." },
          ],
        },
        {
          b: "p",
          t: "Adamson juge ces raisons modestes. La troisième ne pèse guère : la théorie d'Aristote a été conçue en partie pour rendre compte du remplacement (la surface de la tasse demeure, les occupants changent). La deuxième est une variante des arguments de style « homme volant » d'Avicenne, où l'on conçoit quelque chose sans le reste (l'âme sans le corps) pour en conclure une distinction ; pour sa critique (concevoir n'est pas être), voir le chapitre précédent. La première est l'ancrage nouveau : c'est la première fois dans cette discussion que Rāzī affirme que le vide existe, en renvoyant à la suite des Maṭālib (voir la dernière section).",
        },
        {
          b: "retenir",
          t: [
            "Dans le sac, la pierre « reste au même lieu » tout en voyageant : la surface contenante ne dit pas le mouvement.",
            "L'argument de la tasse est le seul positif du faṣl 4 : trois raisons (vide possible, plénum à prouver, permanence de l'individu spatial).",
            "Aucune des trois n'est décisive à elle seule ; la plus nouvelle est la première (le vide).",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "haytham",
      titre: "Ibn al-Haytham et la géométrie du lieu",
      blocs: [
        {
          b: "p",
          t: "Le troisième argument (Maṭālib 150-151, §4.2.3) quitte la physique du mouvement pour la **géométrie**. Dans la théorie de la surface, la « grandeur » du lieu d'un corps est celle de la surface qui l'entoure ; dans la théorie de l'extension, c'est le volume d'espace occupé. Or surface et volume ne varient pas ensemble. Rāzī en tire quatre cas où le lieu-surface se comporte de façon absurde.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) La même cire, deux formes", t: "Une masse de cire de même volume prend la forme d'une boule, puis d'un cube. Son volume ne change pas ; la surface qui l'entoure, si. Le lieu-surface grandit alors que la chose est restée la même." },
            { titre: "(b) Le corps découpé", t: "On découpe un corps en parties : la somme des volumes demeure, la surface totale des parties est plus grande que celle du tout. Le lieu croît, la chose non." },
            { titre: "(c) L'outre qui se vide", t: "Le lieu supposé de l'eau d'une outre est l'intérieur de la peau. Quand l'eau sort en partie, l'eau diminue, la peau reste. Le corps rétrécit, le lieu non." },
            { titre: "(d) Le cube creusé", t: "On creuse un trou peu profond dans chaque face d'un cube : son volume diminue, sa surface augmente. Le corps rétrécit pendant que le lieu croît." },
          ],
        },
        {
          b: "p",
          t: "Dans le lieu-espace de Rāzī, rien de tel : le volume d'espace est égal au volume de ce qui l'occupe, et le lieu varie donc avec lui comme on s'y attend.",
        },
        {
          b: "h",
          t: "Calculer les surfaces",
        },
        {
          b: "p",
          t: "Pour un volume V donné, un cube a pour surface S = 6·V^(2/3) ; une boule, S = (36π·V²)^(1/3).",
        },
        {
          b: "ex",
          titre: "Cube et boule de volume 8",
          t: "Le cube a pour arête 2 (2³ = 8) et pour surface 6 × 2² = 24. La boule de même volume a pour surface (36π × 64)^(1/3), soit environ 19,34. Même quantité de cire, deux surfaces, donc deux « lieux » aristotéliciens de grandeurs différentes. (Une source de lecture donne 19,4 ; la valeur correcte est 19,34, à 0,01 près.)",
        },
        {
          b: "ex",
          titre: "Le cube creusé, en chiffres",
          t: "Prends un cube d'arête 10 : volume 1000, surface 600. Creuse dans chacune des six faces un trou carré de côté 2 et de profondeur 1. Chaque trou retire 4 unités de volume et 4 de surface à la face, puis ajoute un fond de 4 et quatre parois de 2 × 1 = 8. Volume : 1000 − 24 = 976. Surface : 600 + 6 × 8 = 648. Le volume baisse, la surface monte : c'est le cas (d).",
        },
        {
          b: "thm",
          nom: "Inégalité isopérimétrique (dans l'espace)",
          t: "Parmi tous les solides de volume V donné, la **boule** est celui dont la surface est la plus petite : pour tout solide, S³ ≥ 36π·V², avec égalité seulement pour la boule.",
          preuve: "La preuve complète relève de la géométrie (inégalité de Brunn-Minkowski). Vérification dans un cas : pour le cube, S³ = 216·V², soit un nombre supérieur à 36π·V² ≈ 113·V² ; le cube est donc plus « étalé » que la boule, comme il se doit.",
        },
        {
          b: "argument",
          premisses: ["p → r", "¬r"],
          conclusion: "¬p",
          legende: "p : le lieu est la surface contenante ; r : le lieu peut croître alors que la chose placée reste la même (cas a et b), ou croître pendant qu'elle rétrécit (cas d). La seconde prémisse est l'intuition que le lieu d'une chose ne varie pas ainsi : c'est elle que l'adversaire peut nier. Modus tollens.",
        },
        {
          b: "p",
          t: "Adamson suppose qu'Avicenne répondrait en acceptant les chiffres et en **niant l'intuition** que la grandeur du lieu doive varier avec le volume de la chose. Rāzī ne peut donc pas contraindre l'aristotélicien. Mais ce résultat peut lui suffire : il cherche à montrer, par une suite d'exemples, que le compte aristotélicien est **moins intuitif** que le compte platonicien.",
        },
        {
          b: "h",
          t: "Ibn al-Haytham, source des exemples",
        },
        {
          b: "histoire",
          titre: "Ibn al-Haytham (Alhazen, vers 965 - vers 1040)",
          t: "Mathématicien et physicien né à Bassora, actif ensuite au Caire, Ibn al-Haytham est surtout connu pour son optique. Il a aussi écrit un bref traité *Sur le lieu*, édité et traduit par Roshdi Rashed (*Les mathématiques infinitésimales du IXe au XIe siècle*, vol. IV, Londres, 2002, p. 666-685). Il y critique la théorie d'Aristote par des arguments géométriques, dont celui du cube et de la sphère de même volume mais de surfaces différentes. Le *Mulakhkhaṣ* de Rāzī le cite par son nom pour ces expériences : on sait donc que Rāzī le connaissait.",
        },
        {
          b: "p",
          t: "Ibn al-Haytham définit le lieu comme un **vide imaginé** : des dimensions (*abʿād*) pensées comme existant par elles-mêmes, abstraites de toute matière. Cette association du lieu à la dimension et au vide annonce Rāzī. Ce qui ne l'annonce pas, c'est l'insistance sur **l'imagination** (*takhayyul*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chez Ibn al-Haytham : un lieu imaginé", t: "Les dimensions qu'occupe le corps n'existent pas séparément de la matière avant d'être remplies ; on peut néanmoins les imaginer comme subsistant à part, abstraites de la matière (Rashed, p. 677). Le lieu n'existe, à part, que dans l'esprit ; Rashed le dit « ontologiquement neutre » : il sert au raisonnement mathématique, non à la physique." },
            { titre: "Chez Rāzī : un lieu réel", t: "Le lieu est un principe qui subsiste par lui-même, indépendant à la fois de l'esprit et du corps. Pour lui, l'espace n'est ni une construction mathématique ni une fiction commode." },
          ],
        },
        {
          b: "rem",
          t: "Cette différence a une conséquence critique. Avicenne admet que l'*estimation* (*wahm*) peut nous faire croire à une extension qui subsisterait seule quand on retire un corps par la pensée ; il en conclut que l'estimation est trompeuse, non que l'espace existe. Ibn al-Haytham, qui fonde expressément son espace sur l'imagination, serait particulièrement exposé à cette réponse. Voir la section sur le hors-cosmos.",
        },
        {
          b: "retenir",
          t: [
            "Dans la théorie de la surface, la grandeur du lieu varie avec la surface du corps, non avec son volume : cire, découpage, outre, cube creusé.",
            "Pour un volume donné, la boule a la surface minimale (S³ ≥ 36πV²) ; un cube de volume 8 a pour surface 24, une boule de même volume environ 19,34.",
            "Ibn al-Haytham (v. 965-v. 1040) fournit les exemples géométriques, mais fait du lieu une chose imaginée ; Rāzī en fait un principe réel.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "cosmos",
      titre: "Le hors-cosmos",
      blocs: [
        {
          b: "p",
          t: "Les deux derniers arguments (Maṭālib 151-153, §4.2.4-5) portent sur les corps qui n'ont rien autour d'eux. Dans la théorie de la surface, un lieu est une surface qui enveloppe ; que devient un corps sans enveloppe ? Rāzī veut montrer qu'on lui attribue pourtant une localisation.",
        },
        {
          b: "h",
          t: "Le corps seul (§4.2.4)",
        },
        {
          b: "p",
          t: "Nous pouvons concevoir un corps sans nul corps qui l'entoure. Et lorsque nous le faisons, nous le pensons inévitablement comme **ayant une présence spatiale** (*ḥuṣūl*) : il est « ici » ou « là ». Donc la localisation n'est pas la même chose que d'avoir une surface environnante. En confirmation (§4.2.4.1), nous concevons aussi le mouvement et le repos sans aucune surface environnante : le test de l'indépendance conceptuelle s'applique donc à la localisation autant qu'au repos (voir la section sur le mouvement).",
        },
        {
          b: "h",
          t: "Le cosmos lui-même (§4.2.5)",
        },
        {
          b: "p",
          t: "Aristote nie que l'univers soit en un lieu : il est entouré de rien, ni corps ni vide (Physique IV, 5). Son disciple Théophraste avait déjà noté l'implication gênante : l'univers n'aurait pas de lieu (Simplicius, *In Phys.* 604.9). Rāzī en fait un argument.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "p : le cosmos est un corps fini ; q : le cosmos a une localisation, même sans corps ni vide autour de lui. La seconde prémisse généralise « tout corps fini a une localisation ». Modus ponens : l'adversaire doit nier la généralisation, ce qui, pour Rāzī, revient à nier une évidence.",
        },
        {
          b: "h",
          t: "Trois expériences de pensée (§4.2.5.1-3)",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'axe prolongé", t: "Prolonge à l'infini l'axe du cosmos : la partie qui part du pôle nord est évidemment distincte de celle qui part du pôle sud. Elles sont donc dans des lieux différents, au-delà du cosmos." },
            { titre: "2. L'homme sur la sphère extérieure", t: "Un homme se tient sur la surface de la sphère la plus externe : il distingue ce qui est devant lui de ce qui est derrière lui. Ces directions existent même s'il n'y a rien." },
            { titre: "3. Le point en rotation", t: "Un point de la sphère la plus externe passe d'une localisation à une autre pendant que les cieux tournent. Ce troisième exemple est le seul qui repose sur le mouvement." },
          ],
        },
        {
          b: "histoire",
          titre: "Archytas, Philopon, Abū Bakr al-Rāzī",
          t: "Ces scénarios en rappellent d'autres. Archytas de Tarente (IVe siècle avant J.-C.) tendait, dit-on, le bras ou un bâton hors de la limite du cosmos pour montrer qu'il est entouré de vide (Simplicius, *In Phys.* 467.26-32) ; Fakhr al-Dīn ne reprend pas ce bras, mais Abū Bakr al-Rāzī l'avait utilisé (*Rasāʾil falsafiyya*, p. 133-134). L'argument de la suppression, où l'on retire un corps par la pensée pour voir si l'espace demeure, circulait en arabe depuis longtemps : on le trouve déjà chez Jean Philopon (VIe siècle, *In Phys.* 574-575 ; voir Sedley, « La conception de l'espace de Philoponus »).",
        },
        {
          b: "h",
          t: "Le Muḥaṣṣal : mutakallimūn et philosophes",
        },
        {
          b: "p",
          t: "Le même problème apparaît dans le *Muḥaṣṣal afkār al-mutaqaddimīn wa-l-mutaʾakhkhirīn* (éd. Atay, Le Caire, 1991, p. 311-312). Rāzī y oppose deux camps. Les **mutakallimūn**, partisans du vide, admettent des « lieux » hors du cosmos, mais seulement **posés** (*taqdīriyya*), c'est-à-dire sans existence hors de l'esprit. Les **philosophes** (*ḥukamāʾ*) nient toute différence de directions hors du monde et jugent que la supposer relève de l'estimation (*wahm*), non de l'intellect. Rāzī répond au premier camp par un dilemme.",
        },
        {
          b: "argument",
          premisses: ["(p ∧ ¬q) → s", "(p ∧ q) → r", "¬s", "p"],
          conclusion: "r",
          legende: "p : les localisations hors du cosmos ne sont que posées par l'esprit ; q : ce qui est ainsi posé correspond à quelque chose d'extérieur ; r : ces localisations existent réellement (fī nafs al-amr, « dans la réalité même ») ; s : le jugement qui les pose est faux. La prémisse ¬s est l'évidence que le côté du pôle nord n'est pas celui du pôle sud. Valide.",
        },
        {
          b: "rem",
          titre: "Nafs al-amr",
          t: "Le texte emploie l'expression *fī nafs al-amr* (littéralement « dans la chose même », « en réalité ») pour dire qu'une chose est vraie ou existante indépendamment de la pensée. Voir les chapitres de la logique consacrés à la vérité des énoncés (« Ce qui rend vrai »).",
        },
        {
          b: "h",
          t: "Intellect ou estimation : le rôle de l'intuition",
        },
        {
          b: "p",
          t: "Rāzī prévoit l'objection (Maṭālib 153, *ad* 4.2.5) : ces expériences sollicitent l'**estimation et l'imagination** (*al-wahm wa-l-khayāl*), dont les verdicts sont notoirement peu fiables. Cette réponse est authentiquement avicennienne : Avicenne admet que l'estimation fait croire à une extension autosuffisante quand on imagine un corps retiré sans remplaçant, mais voit là un défaut de l'estimation, non la preuve d'un espace : on confond *laisser de côté* et *éliminer réellement* (*Shifāʾ*, Physique, II, 9, §10). Rāzī répond par trois remarques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "(*ad* 4.2.5.1) Ce jugement est aussi convaincant que n'importe quel principe immédiatement évident, et nous avons besoin de tels principes pour argumenter.",
            "(*ad* 4.2.5.2) Mettre en doute les évidences, c'est ruiner la distinction même entre intellect et estimation. Si l'on dit que certains jugements immédiats sont de l'intellect, donc vrais, et d'autres de l'estimation, donc faux, on ne saura plus ni les distinguer, ni savoir lequel est lequel, ni savoir que l'intellect dit vrai.",
            "(*ad* 4.2.5.3) Si c'est établi par argument, alors les prémisses immédiates reposent sur des preuves, et inversement : on tourne en cercle.",
          ],
        },
        {
          b: "p",
          t: "Cela ressemble à ce que dirait un aristotélicien : la connaissance démonstrative exige des prémisses premières. La différence est que Rāzī range parmi elles des jugements qui sont, dans le vocabulaire aristotélicien, « premiers pour nous », ceux qui nous frappent d'emblée comme vrais. L'aristotélicien pourrait au mieux y voir des *endoxa*, opinions largement partagées, comme les critères d'Avicenne sur le lieu ; au pire, des produits du wahm. Pour Rāzī, ils offrent la seule base d'un compte adéquat, ou la meilleure que la raison humaine possède. Voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » de la théorie de la connaissance.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie",
          t: "La question « Dieu est-il hors du monde ? » est voisine, mais elle ne se confond pas avec celle des lieux hors du cosmos. Si l'on admet qu'il y a des régions d'extension au-delà des cieux, ce sont des **créatures** (Rāzī, dans le Tafsīr, place Dieu avant l'espace, le vide et toute localisation ; voir le chapitre précédent) : Dieu n'est pas « dans » ces régions comme un corps dans un lieu. Le Coran résume la transcendance ainsi : فَاطِرُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا وَمِنَ ٱلْأَنْعَٰمِ أَزْوَٰجًا يَذْرَؤُكُمْ فِيهِ لَيْسَ كَمِثْلِهِۦ شَىْءٌ وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ. « Créateur des cieux et de la terre. Il a fait pour vous, de vous-mêmes, des épouses, et des bestiaux des couples ; par ce moyen Il vous multiplie. Rien n'est semblable à Lui, et Il est l'Audient, le Voyant. » (Coran 42:11) Un lieu au-delà du monde ne fait donc pas de Dieu un être situé : l'extension, réelle ou posée, appartient au créé.",
        },
        {
          b: "retenir",
          t: [
            "Un corps seul, sans rien autour de lui, est pensé comme « ici » ou « là » : la localisation n'est pas la surface enveloppante.",
            "Le cosmos fini a donc une localisation, même s'il n'est entouré de rien ; trois expériences l'appuient, dont une seule repose sur la rotation.",
            "Rāzī répond à l'accusation de wahm en refusant de séparer les évidences en bonnes et mauvaises sans critère : sinon, cercle.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "fasl123",
      titre: "Résumé des faṣl 1 à 3",
      blocs: [
        {
          b: "p",
          t: "L'annexe d'Adamson résume les quatre premiers *fuṣūl* du lieu dans la huitième *maqāla* du cinquième volume des Maṭālib (p. 109-154 de l'édition imprimée). Le chapitre précédent a exposé en détail la classification, l'existence du lieu, les admonitions et le début de la défense contre l'interpénétration. On ne rappelle ici, pour chaque faṣl, que la carte et ce que le chapitre précédent n'a pas dit.",
        },
        {
          b: "h",
          t: "Faṣl 1 (p. 111-114) : les vues sur le lieu",
        },
        {
          b: "p",
          t: "1.1 donne les critères communs, 1.2 la question de Platon (forme et matière), 1.3 la classification des théories : voir le chapitre précédent. L'annexe y ajoute un **raffinement** de la famille A2.",
        },
        {
          b: "def",
          titre: "A2a et A2b",
          t: [
            "**A2a** : l'extension autosubsistante peut **persister sans corps** ; le vide est alors possible.",
            "**A2b** : l'extension autosubsistante **ne peut pas persister sans corps** : elle existe, mais seulement là où il y a un corps.",
          ],
        },
        {
          b: "p",
          t: "La carte des théories devient ainsi : A1 (l'espace n'est rien), A2a, A2b, B (la surface). Rāzī adopte A2a : son argument de la tasse suppose le vide possible.",
        },
        {
          b: "h",
          t: "Faṣl 2 (p. 115-119) : réfuter ceux qui disent que l'espace est un néant",
        },
        {
          b: "p",
          t: "Rāzī rassemble six arguments (§2.1) en faveur de l'existence de l'espace, puis la réponse des mutakallimūn (§2.2) et celle des philosophes (§2.3). Le chapitre précédent a traité le sixième argument et le dilemme du kalām ; les cinq premiers sont rapides.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Divisibilité.** L'extension de l'espace peut se diviser en deux, trois, etc. ; seul un existant peut se diviser, non un pur néant (2.1.1). Forme : si le lieu était rien, il ne se diviserait pas ; il se divise ; donc il n'est pas rien (modus tollens).",
            "**Désignation sensible.** On peut indiquer l'espace du doigt, « d'ici à là » ; on ne désigne pas un néant (2.1.2). Ce vers quoi on peut faire un geste est *mushār ilayhi*.",
            "**Déplacement.** Un corps occupe un espace et le quitte pour un autre ; quitter un néant pour un néant n'est pas un mouvement, or il y a mouvement (2.1.3).",
            "**Analogie grammaticale.** On dit « une surface d'ici à là » comme on dit « un espace d'ici à là » ; nul ne nie la surface, donc nul ne devrait nier l'espace (2.1.4).",
            "**Argument ad hominem.** Les mutakallimūn admettent que seul un existant est compté comme autre qu'un autre ; or les espaces se comptent (certains adjacents, d'autres non) : donc ils existent (2.1.5).",
            "**Haut et bas.** Haut et bas contrastent, et des attributs ne s'appliquent qu'à des existants ; deux néants ne se distinguent pas (2.1.6, repris d'Avicenne : voir le chapitre précédent).",
          ],
        },
        {
          b: "p",
          t: "La réponse des mutakallimūn (2.2) est le dilemme que le chapitre précédent a rapporté : s'il existait, le vide serait indépendant (*bi-l-istiqlāl*), donc une substance, d'où une régression ; ou dépendant (*bi-l-tabaʿiyya*), donc un accident, d'où un cercle. Celle des philosophes (2.3) a deux volets : le lieu est un **récipient** (*ẓarf*) pour le corps, donc ne peut être néant ; et le mouvement va d'un lieu à un autre, donc les lieux existent et sont distincts.",
        },
        {
          b: "h",
          t: "Faṣl 3 (p. 121-142) : cinq preuves d'Aristote et de ses disciples",
        },
        {
          b: "p",
          t: "Le faṣl 3 expose cinq preuves contre une extension autosubsistante, chacune suivie de la réponse de Rāzī (introduite par *ad*). Le chapitre précédent a traité la première (3.1.1 à 3.1.3 et 3.1.5 en partie : nombre et mesure, densité, indiscernables). Voici la carte complète.",
        },
        {
          b: "cartes",
          items: [
            { titre: "3.1 L'interpénétration", t: "Deux extensions superposées s'additionneraient (3.1.1) ; ce sont les dimensions, non la matière, qui interdisent aux corps de se pénétrer (3.1.2) ; deux extensions indiscernables seraient une (3.1.3) ; tout tiendrait dans une graine de moutarde (3.1.4) ; on ne pourrait compter les hommes (3.1.5)." },
            { titre: "3.2 L'extension et la matière", t: "L'extension inhère ou non dans la matière. Si oui, elle est identique au corps (le corps est « l'extension inhérente à la matière »). Si non, l'extension en général n'a pas besoin de matière, donc celle des corps non plus, ce qui est faux." },
            { titre: "3.3 L'extension et le mouvement", t: "L'extension est réceptive au mouvement ou non. Réceptive : elle va d'un lieu à un autre, d'où une extension de second ordre, et régression. Non réceptive : l'extension d'un corps ne pourrait bouger, absurde." },
            { titre: "3.4 Les parties de l'extension", t: "Divise une extension en deux : les parties sont équivalentes en quiddité (*māhiyya*) ou non. Équivalentes : tout ce qui est vrai de l'une l'est de l'autre, donc la partie haute serait la basse, elles échangeraient leurs places, et les parties de l'extension auraient à être à leur place : régression. Non équivalentes : prends une partie simple et divise-la ; l'argument revient." },
            { titre: "3.5 La finitude", t: "L'espace est fini ou infini. Infini : impossible (démontré plus loin). Fini : il a une limite, qui est une forme. Ce qui produit la forme est la nature de l'extension, une caractéristique inhérente, son sujet, ou autre chose ; par élimination, c'est la matière. Or l'espace n'a pas de matière." },
          ],
        },
        {
          b: "h",
          t: "La graine de moutarde et les mille hommes (3.1.4-5)",
        },
        {
          b: "p",
          t: "Si deux extensions peuvent coïncider, alors n'importe quelle extension peut en contenir n'importe quelle autre : le monde entier tiendrait dans l'espace d'une graine de moutarde (Maṭālib, aussi Mulakhkhaṣ fol. 89v et 91v). Rāzī donne trois réponses.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Possibilité réelle ou abstraction mentale ?** Si le cas est tenu pour réellement possible, il faut le prouver ; si l'on parle d'une pure abstraction, le cas de la graine est évidemment impossible, tandis que le nôtre (une extension qui en reçoit une autre) n'est pas évidemment impossible.",
            "**Le même argument vaut contre les lignes et les surfaces.** L'aristotélicien admet que des surfaces coïncident au contact ; il ne peut donc s'en servir pour exclure la coïncidence en général.",
            "**La raréfaction et la condensation** (*takhalkhul*, *takāthuf*). Tous admettent qu'un corps peut se raréfier ou se condenser : on pourrait raréfier la graine à la taille du cosmos, ou condenser le cosmos à celle de la graine. La grandeur d'un corps n'est donc pas liée à l'extension qu'il occupe, ce que la physique reconnaît.",
          ],
        },
        {
          b: "piege",
          titre: "Quelle réponse concède sans nuire ?",
          t: "La troisième est la plus habile : elle concède que le cas de la graine paraît absurde, mais montre que l'aristotélicien accepte déjà des variations de grandeur sans variation de matière. Les deux premières contestent l'argument ; la troisième le rend inoffensif.",
        },
        {
          b: "p",
          t: "L'argument 3.1.5 est une variante sceptique : si deux extensions sont présentes alors qu'une seule est perceptible, comment exclure qu'un homme perceptible soit mille hommes ? Rāzī renvoie aux réponses de 3.1.4 (Mulakhkhaṣ fol. 91r). La question de compter ce qui coïncide est reprise dans le chapitre « L'identité et le dénombrement » de la logique des prédicats.",
        },
        {
          b: "h",
          t: "Les réponses de Rāzī à 3.2, 3.3, 3.4 et 3.5",
        },
        {
          b: "p",
          t: "Elles ont une même racine : l'adversaire **suppose** que ce qui vaut de l'extension corporelle vaut de l'extension de l'espace. Rāzī conteste l'hypothèse.",
        },
        {
          b: "liste",
          items: [
            "*Ad* 3.2 : rien n'oblige à identifier l'extension spatiale et l'extension corporelle (reprise de la réponse à 3.1.3).",
            "*Ad* 3.3 : l'espace est **immobile** ; et si l'extension était dans un sujet (*maḥall*), ce sujet devrait lui-même occuper un espace avant d'avoir l'extension, ou n'en occuper aucun et ne pourrait recevoir de mouvement : la difficulté pèse sur l'extension du corps, non sur l'espace.",
            "*Ad* 3.4 : le même argument s'appliquerait à la sphère céleste, dont on pourrait diviser les parties qui auraient besoin de lieux : il faudrait un vide hors du cosmos. L'aristotélicien ne peut donc l'employer.",
            "*Ad* 3.5 : la matière n'est pas plus apte que l'extension à déterminer une forme ; la nature de l'extension peut déjà conférer les propriétés spécifiques qui conviennent à une certaine forme.",
          ],
        },
        {
          b: "p",
          t: "Le *Mulakhkhaṣ* (fol. 90v, note 61 de l'article) ajoute un argument contre l'extension autosubsistante, en forme de dilemme.",
        },
        {
          b: "argument",
          premisses: ["p → (q ∨ r)", "q → s", "r → t", "¬s", "¬t"],
          conclusion: "¬p",
          legende: "p : il existe une extension autosubsistante ; q : elle est mobile ; r : elle est immobile ; s : régression à l'infini (une extension mobile aurait un lieu, et ainsi de suite) ; t : elle ne rend pas compte du mouvement des corps étendus. Valide ; Rāzī conteste l'équivalence entre extension spatiale et extension corporelle sur laquelle repose t.",
        },
        {
          b: "retenir",
          t: [
            "Faṣl 1 : critères, Platon, classification ; l'annexe distingue A2a (l'extension peut subsister sans corps) et A2b (non).",
            "Faṣl 2 : six preuves de l'existence de l'espace (divisibilité, désignation, déplacement, analogie, dénombrement, haut et bas), puis les réponses des mutakallimūn et des philosophes.",
            "Faṣl 3 : cinq preuves contre l'extension autosubsistante ; Rāzī répond que l'adversaire confond extension de l'espace et extension du corps, et retourne chaque argument contre le cosmos aristotélicien.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "fasl4",
      titre: "Résumé du faṣl 4",
      blocs: [
        {
          b: "p",
          t: "Le faṣl 4 (Maṭālib 143-152 ; l'annexe porte « lieu en tant qu'extension ») est la partie offensive. Cette carte renvoie, pour chaque étape, à la section où elle a été traitée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "4.1 Six admonitions (143-146)", t: "Colline, Kaaba et qibla, « ici » connu et corps non connu, corps isolé, espace de la cruche, échange des places. Traitées dans le chapitre précédent, section « Les admonitions (colline, qibla) »." },
            { titre: "4.2.1 Repos et mouvement (146-149)", t: "4.2.1.1 : ce qui est au repos serait en mouvement (oiseau, pierre) ; objection de la juxtaposition et quatre points (4.2.1.1.1-4). 4.2.1.2 : ce qui se meut serait au repos (sac de Rayy au Khorasan). Sections « Mouvement et repos » et « Expériences de pensée »." },
            { titre: "4.2.2 La tasse (149-150)", t: "Trois raisons de distinguer extension spatiale et extension corporelle : vide possible, plénum à prouver, individu permanent. Section « Expériences de pensée »." },
            { titre: "4.2.3 Surface et volume (150-151)", t: "Le lieu-surface croît sans que le corps change, le corps rétrécit sans que le lieu change, ou rétrécit pendant que le lieu croît. Section « Ibn al-Haytham et la géométrie du lieu »." },
            { titre: "4.2.4 Le corps isolé (151-152)", t: "On conçoit un corps seul comme ayant une présence spatiale (*ḥuṣūl*) ; 4.2.4.1 : mouvement et repos se conçoivent sans surfaces environnantes. Section « Le hors-cosmos »." },
            { titre: "4.2.5 Le cosmos (152-153)", t: "Les corps finis ont une localisation sans surface environnante ; trois exemples (4.2.5.1-3) ; réponses à l'accusation de wahm (*ad* 4.2.5.1-3). Section « Le hors-cosmos »." },
          ],
        },
        {
          b: "h",
          t: "Le fil conducteur : des intuitions largement partagées",
        },
        {
          b: "p",
          t: "Tous les arguments du faṣl 4 font appel à des jugements que Rāzī tient pour immédiats : que l'oiseau est au repos, que la localisation d'une montagne détruite demeure, que le nord et le sud se distinguent au-delà du monde. Au début du faṣl, Rāzī a voulu montrer que l'existence de l'espace est évidente et ne demande aucun argument ; il a néanmoins proposé des arguments, surtout pour affaiblir le compte aristotélicien. Ils ne posent pas la question en répétant l'évidence de l'espace : ils en appellent à d'autres évidences.",
        },
        {
          b: "p",
          t: "Adamson juge que l'ensemble constitue une étape importante dans l'histoire de la physique : la destruction de la théorie aristotélicienne de la surface, à partir de ses propres exemples, par un auteur du kalām qui défend en même temps l'existence créée de l'espace. Il note aussi que, face aux exemples de Rāzī, un aristotélicien peut toujours **refuser l'intuition** : l'enjeu final est donc le statut de l'évidence (voir la section sur le hors-cosmos).",
        },
        {
          b: "retenir",
          t: [
            "Le faṣl 4 comprend 4.1 (six admonitions) et 4.2 (cinq arguments dont quatre négatifs).",
            "Les arguments sont indépendants ; chacun peut être refusé, mais l'accumulation rend la théorie de la surface coûteuse en intuitions.",
            "Le seul argument positif (la tasse) est aussi le plus faible, selon Adamson ; sa seule nouveauté est l'affirmation du vide.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "etendue-vide",
      titre: "Étendue, impénétrabilité, vide",
      blocs: [
        {
          b: "p",
          t: "Trois notions traversent les arguments précédents. Les définir une fois, avec leur histoire, évite d'y revenir.",
        },
        {
          b: "h",
          t: "L'étendue",
        },
        {
          b: "def",
          titre: "étendue",
          t: "L'**étendue** est le caractère de ce qui occupe une portion d'espace, avec des dimensions (longueur, largeur, profondeur) et des parties extérieures les unes aux autres. En arabe, *buʿd* (dimension) ou *imtidād* ; chez Rāzī, c'est l'extension tridimensionnelle.",
        },
        {
          b: "p",
          t: "Le chapitre repose sur une distinction : l'**extension corporelle** (celle d'un corps) et l'**extension spatiale** (celle de l'espace qu'il occupe). Rāzī les tient pour deux, dont la seconde est réelle et autosubsistante. Descartes, au contraire, les identifie : l'étendue est l'essence même de la matière, et un espace sans corps est une contradiction (*Principes*, II, 4 et 16). L'étendue cartésienne n'est donc pas l'espace de Rāzī, ni l'espace newtonien ou l'espace relationnel de Leibniz : voir le chapitre « Du cosmos médiéval à Newton et Leibniz ».",
        },
        {
          b: "h",
          t: "Un point, un instant, une infinité de points",
        },
        {
          b: "p",
          t: "Un point n'a pas d'étendue, pas plus qu'un instant n'a de durée. On en conclut parfois qu'ajouter des points ne donne jamais d'étendue. Cela est exact pour un nombre **dénombrable** de points (un nombre fini, ou autant que d'entiers), mais faux pour un **continuum** : un segment est fait de points, dont chacun est de longueur nulle, et il a pourtant une longueur positive. Dans la théorie de la mesure (Lebesgue), l'additivité vaut pour les réunions dénombrables, non pour les réunions de continuum de points ; c'est ce qui sépare le segment de n'importe quelle suite de points.",
        },
        {
          b: "piege",
          t: "Ne dis pas qu'un segment contient « des points qui ont une longueur » : chaque point est de longueur nulle. C'est la réunion non dénombrable qui a une longueur. Zénon d'Élée avait vu la difficulté sous forme de dilemme : des parties sans taille ne composent rien, des parties qui ont une taille composent un tout infini.",
        },
        {
          b: "h",
          t: "L'impénétrabilité (antitypie)",
        },
        {
          b: "def",
          titre: "impénétrabilité, antitypie",
          t: [
            "L'**impénétrabilité** est la propriété par laquelle deux corps ne peuvent occuper en même temps le même lieu. Le mot grec est **antitypie** (*antitypia*, « résistance »).",
            "Il faut distinguer l'impénétrabilité (la propriété), la **résistance** (son effet : on ne traverse pas un mur) et la **densité** (*kathāfa*), cause que Rāzī lui donne.",
          ],
        },
        {
          b: "p",
          t: "Le critère (iii) d'Avicenne (un lieu n'accueille qu'un occupant) est une forme de l'impénétrabilité, et c'est de là que viennent les objections 3.1 : pour Avicenne, l'impénétrabilité tient à la **dimension** même, si bien que deux extensions ne peuvent coïncider. Rāzī la rattache à la **densité** de certains corps, non à l'extension : les corps subtils se mêlent (voir le chapitre précédent). Il sépare ainsi l'étendue, qui peut coïncider avec une autre, de l'antitypie, qui n'appartient qu'à la matière dense.",
        },
        {
          b: "histoire",
          titre: "De Newton à la physique quantique",
          t: "Newton range l'impénétrabilité parmi les qualités qui appartiennent à tous les corps (*Principia*, règle III). Dans la physique du XXe siècle, ce qui empêche la matière ordinaire de se traverser n'est plus la dimension, mais le principe d'exclusion de Pauli (1925) pour les fermions. On ne peut pas dire que Rāzī l'ait annoncé, mais il a bien dissocié l'impénétrabilité de l'extension.",
        },
        {
          b: "h",
          t: "Le vide",
        },
        {
          b: "cartes",
          items: [
            { titre: "Viduité", t: "L'état d'un domaine de réalité qui est privé de quelque chose : au moins un domaine, au plus tous. Sens le plus large et le plus abstrait." },
            { titre: "Vacuum", t: "Un volume presque vide de matière : un vide relatif, mesurable (pression résiduelle d'un récipient pompé)." },
            { titre: "Vacuité", t: "L'opposé de la plénitude *in extenso* : le caractère de ce qui n'est pas plein dans l'étendue. Ne pas confondre avec la *śūnyatā* bouddhique, que l'on traduit aussi « vacuité » : elle dit l'absence de nature propre des phénomènes, non un espace sans corps." },
            { titre: "Khalāʾ, farāgh", t: "Le vide du vocabulaire arabe : un espace qu'aucun corps n'occupe. C'est la notion qui compte ici." },
          ],
        },
        {
          b: "p",
          t: "Aristote rejette le vide (Physique IV, 6-9) : dans un vide, un mouvement n'aurait ni résistance ni raison d'aller ici plutôt que là, et sa vitesse serait infinie. La formule « la nature a horreur du vide » est une sentence scolastique, non d'Aristote. Les atomistes (Démocrite, Épicure) l'admettent comme condition du mouvement des atomes ; Torricelli produit en 1643 un espace presque vide au-dessus du mercure d'un tube renversé. Sur la place du vide chez Aristote et les atomistes, voir le chapitre « L'espace : une problématique, de la Grèce à Lucrèce ».",
        },
        {
          b: "p",
          t: "Chez Rāzī, il faut distinguer trois questions. (1) *Le lieu est-il espace ?* C'est l'objet de ce chapitre. (2) *Cet espace peut-il rester sans corps ?* Oui (A2a), selon le faṣl 4 (4.2.2.1), qui renvoie à la suite des Maṭālib pour la preuve, hors du cadre de l'étude d'Adamson. (3) *Qui doit prouver ?* Même si l'on tient le vide pour impossible, l'impossibilité doit être démontrée (4.2.2.2) : ni le plénum ni le vide ne sont évidents. Les mutakallimūn, partisans du vide, sont ici alliés de Rāzī sur la question (2) mais adversaires sur la question de l'existence réelle de l'espace.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie",
          t: "Pour l'apologétique musulmane, ce débat règle un point de méthode : on peut défendre un espace réel, voire un vide possible, sans nier la création. L'espace est lui-même créé, et rien n'est autosubsistant en un sens qui le rendrait indépendant de Dieu (voir le chapitre précédent). La question « où était le monde avant d'être créé ? » n'a alors pas de sens spatial : il n'y a pas de lieu avant la création du lieu.",
        },
        {
          b: "retenir",
          t: [
            "Étendue : pour Rāzī, l'extension spatiale est réelle et distincte de l'extension corporelle ; pour Descartes, elles se confondent.",
            "Une infinité dénombrable de points n'a pas d'étendue ; un continuum de points (un segment) en a une.",
            "L'impénétrabilité (antitypie) est distincte de l'étendue : Rāzī l'attribue à la densité, non à la dimension.",
            "Le vide (*khalāʾ*) est un espace sans corps ; Aristote le rejette, les atomistes et Rāzī l'admettent, mais pour des raisons différentes.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e1",
      niveau: 1,
      notions: ["structure"],
      type: "qcm",
      question: "Combien d'arguments complets le faṣl 4 des Maṭālib contient-il après les admonitions (§4.2) ?",
      options: [
        o("Trois", "Il y en a cinq : repos et mouvement, tasse, surface et volume, corps isolé, cosmos.", false),
        o("Cinq", "C'est l'annexe d'Adamson : 4.2.1 à 4.2.5.", true),
        o("Six", "Six est le nombre des admonitions (§4.1), non des arguments.", false),
        o("Sept", "Aucune partie du faṣl 4 n'en compte autant.", false),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["structure"],
      type: "vraifaux",
      affirmation: "Les cinq arguments du §4.2 critiquent tous la théorie de la surface sans rien établir directement.",
      juste: false,
      pourquoi: "L'argument de la tasse (§4.2.2) est positif : il vise à établir que l'extension spatiale est distincte de l'extension du corps contenu. Les quatre autres sont des critiques.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["repos"],
      type: "qcm",
      question: "Quels exemples Avicenne propose-t-il, au nom des critiques d'Aristote, d'une chose au repos dont le lieu change ?",
      options: [
        o("Un oiseau planant dans l'air qui coule et une pierre immobile dans l'eau courante", "C'est le texte du Shifāʾ, Physique II, 6 : leur surface contenante change alors qu'ils sont au repos.", true),
        o("Un bateau qui descend la rivière et un nageur", "Le bateau est l'exemple d'Aristote (Physique IV, 4), qu'il utilise pour répondre au problème, non pour l'illustrer.", false),
        o("Une pierre dans un sac qui voyage", "C'est l'exemple de Rāzī, pour le cas inverse : ce qui se meut serait au repos.", false),
        o("Une sphère qui tourne sur elle-même", "Cas que Rāzī ne traite pas ; il illustre la limite de la conception absolue.", false),
      ],
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["absolu"],
      type: "vraifaux",
      affirmation: "Selon Rāzī, une pierre unique dans un espace infini peut être en mouvement.",
      juste: true,
      pourquoi: "Son mouvement est absolu : il consiste à changer de région d'espace, sans qu'aucun autre corps ne serve de repère.",
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["experiences"],
      type: "qcm",
      question: "Dans l'exemple du sac, que dit la théorie de la surface de la pierre précieuse portée de Rayy au Khorasan ?",
      options: [
        o("Qu'elle reste au même lieu (l'intérieur du sac), donc qu'elle est au repos", "Selon cette théorie, le lieu est la surface intérieure du sac, qui reste en contact avec la pierre tout le voyage.", true),
        o("Qu'elle change de lieu à chaque instant", "Cela vaut pour l'oiseau dans l'air, non pour la pierre dans le sac.", false),
        o("Qu'elle n'a aucun lieu", "La surface intérieure du sac est précisément son lieu.", false),
        o("Qu'elle est la sphère céleste la plus basse", "C'est ce que l'aristotélicien devrait dire s'il applique la surface immobile la plus proche, non ce que la théorie dit d'emblée.", false),
      ],
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["tasse"],
      type: "vraifaux",
      affirmation: "Dans l'argument 4.2.2.3, l'extension dans la tasse reste un même individu pendant que les corps (air, eau) se succèdent.",
      juste: true,
      pourquoi: "C'est la permanence de l'individu spatial (shakhṣ) qui montre, selon Rāzī, qu'il est distinct des corps qui s'y succèdent.",
    },
    {
      id: "e7",
      niveau: 1,
      notions: ["haytham"],
      type: "qcm",
      question: "Comment Ibn al-Haytham définit-il le lieu dans son traité Sur le lieu ?",
      options: [
        o("Comme un vide imaginé, des dimensions imaginées sans matière", "C'est l'association du lieu avec la dimension et le vide, mais dans l'imagination.", true),
        o("Comme la surface intérieure du corps contenant", "C'est la théorie d'Aristote que son traité critique.", false),
        o("Comme une substance autosubsistante créée par Dieu", "C'est la position de Rāzī, non celle d'Ibn al-Haytham.", false),
        o("Comme le nombre du mouvement", "C'est la définition aristotélicienne du temps.", false),
      ],
    },
    {
      id: "e8",
      niveau: 1,
      notions: ["cosmos"],
      type: "qcm",
      question: "Que conclut Rāzī de l'argument 4.2.5 au sujet du cosmos ?",
      options: [
        o("Qu'il a une localisation, bien qu'aucun corps ni vide ne l'entoure", "Tout corps fini a une localisation sans surface enveloppante ; le cosmos est un corps fini.", true),
        o("Qu'il n'a pas de lieu, comme chez Aristote", "C'est la thèse que Rāzī combat.", false),
        o("Qu'il est infini", "L'argument porte sur un corps fini.", false),
        o("Qu'il est entouré d'un vide dont l'existence est démontrée", "Il ne démontre pas un vide autour du cosmos ; il montre qu'on y distingue des directions.", false),
      ],
    },
    {
      id: "e9",
      niveau: 1,
      notions: ["fasl"],
      type: "qcm",
      question: "Que signifie A2a dans la classification de l'annexe ?",
      options: [
        o("Une extension autosubsistante qui peut persister sans corps", "Le vide est alors possible : c'est la position de Rāzī.", true),
        o("Une extension qui ne peut exister qu'avec un corps", "C'est A2b.", false),
        o("L'espace pur, qui n'existe pas", "C'est A1.", false),
        o("La surface intérieure du contenant", "C'est la famille B.", false),
      ],
    },
    {
      id: "e10",
      niveau: 1,
      notions: ["impenetrabilite"],
      type: "qcm",
      question: "Que désigne le mot grec antitypie, appliqué aux corps ?",
      options: [
        o("La résistance qui empêche deux corps d'occuper le même lieu : l'impénétrabilité", "C'est la propriété par laquelle deux corps ne peuvent occuper en même temps le même lieu.", true),
        o("L'absence de matière", "Cela désignerait plutôt la vacuité.", false),
        o("La divisibilité à l'infini", "Elle n'a pas de rapport avec la résistance des corps.", false),
        o("La rotation des sphères célestes", "Rien dans le mot ne le dit.", false),
      ],
    },
    {
      id: "e11",
      niveau: 1,
      notions: ["vide"],
      type: "vraifaux",
      affirmation: "Aristote admet l'existence d'un vide parfait dans la nature.",
      juste: false,
      pourquoi: "Aristote rejette le vide (Physique IV, 6-9) ; ce sont les atomistes, Démocrite et Épicure, qui l'admettent.",
    },
    // ── niveau 2
    {
      id: "e12",
      niveau: 2,
      notions: ["repos"],
      type: "qcm",
      question: "Quelle réponse Avicenne suggère-t-il (Shifāʾ, Physique II, 9, §10) pour sauver le repos de l'oiseau ?",
      options: [
        o("Le repos est la stabilité de la relation à certains points fixes (umūr thābita)", "C'est la juxtaposition : l'oiseau est au repos par rapport à un arbre ou à la plus basse sphère céleste.", true),
        o("L'oiseau n'a pas de lieu", "Avicenne maintient que tout corps a un lieu.", false),
        o("L'air qui coule est le lieu de l'oiseau", "C'est précisément ce qui fait de lui une chose en mouvement, le problème posé.", false),
        o("L'oiseau est en mouvement, et c'est tout", "Avicenne ne nie pas le repos de l'oiseau.", false),
      ],
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["absolu"],
      type: "qcm",
      question: "Quel couple appartient à la thèse de Rāzī sur le mouvement ?",
      options: [
        o("Repos et mouvement : propriétés intrinsèques ; juxtaposition : relation extrinsèque", "La relation (nisba ilā l-ghayr) est postérieure à la propriété intrinsèque.", true),
        o("Repos et mouvement : relations ; juxtaposition : propriété", "C'est la lecture relativiste qu'il combat.", false),
        o("Repos et mouvement : relations extrinsèques ; lieu : propriété intrinsèque", "Le lieu n'est pas présenté comme propriété du mouvement.", false),
        o("Tous trois sont des relations extrinsèques", "Rāzī dit l'inverse pour le repos et le mouvement.", false),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["experiences", "repos"],
      type: "vraifaux",
      affirmation: "Deux gouttes de pluie qui tombent côte à côte sont au repos l'une par rapport à l'autre, et pourtant en mouvement : cela montre que le repos n'est pas la juxtaposition.",
      juste: true,
      pourquoi: "Elles restent juxtaposées et se meuvent : juxtaposition et repos se séparent, donc ne sont pas la même chose.",
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["geometrie"],
      type: "qcm",
      question: "Que montre le cas de la cire (boule puis cube, même volume) contre la théorie de la surface ?",
      options: [
        o("Que le lieu-surface change alors que la chose placée est inchangée", "La surface du cube est plus grande que celle de la boule de même volume.", true),
        o("Que le volume d'une chose dépend de sa forme", "Le volume reste le même ; c'est la surface qui varie.", false),
        o("Que la cire est un corps sans lieu", "Rien de tel n'est dit.", false),
        o("Que le lieu-espace varie avec la forme", "Le lieu-espace varie avec le volume, qui ne change pas ici.", false),
      ],
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["tasse", "vide"],
      type: "qcm",
      question: "Que veut dire l'argument 4.2.2.2 (« même si le vide est impossible… ») ?",
      options: [
        o("Même si le vide est impossible, cela doit être prouvé ; donc il est évident qu'il y a de l'extension dans la tasse, non qu'il y a de l'extension corporelle", "Le plénum n'est pas évident : l'extension spatiale et l'extension corporelle diffèrent par leur statut épistémique.", true),
        o("Le vide est impossible, donc l'extension dans la tasse est corporelle", "C'est la thèse de l'adversaire.", false),
        o("Le vide est impossible parce que l'extension est évidente", "L'argument ne dit pas cela.", false),
        o("La tasse est toujours pleine d'air", "Ce serait nier la possibilité du vide sans la prouver.", false),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["impenetrabilite"],
      type: "vraifaux",
      affirmation: "Un fantôme qui traverserait un mur violerait l'antitypie, c'est-à-dire l'impénétrabilité de la matière.",
      juste: true,
      pourquoi: "L'impénétrabilité est précisément la propriété par laquelle deux corps ne peuvent occuper en même temps le même lieu.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["fasl"],
      type: "qcm",
      question: "Quelle preuve de l'existence de l'espace (§2.1.1) repose sur la divisibilité ?",
      options: [
        o("Seul un existant peut se diviser ; l'espace se divise en deux, trois, etc. ; donc il existe", "L'espace a des moitiés gauche et droite : un pur néant ne se divise pas.", true),
        o("Seul un néant peut se diviser", "C'est l'inverse.", false),
        o("L'espace ne se divise pas, donc il est indivisible et existe", "L'argument dit que l'espace se divise.", false),
        o("La divisibilité prouve que l'espace est fini", "La finitude relève de 3.5, non de 2.1.1.", false),
      ],
    },
    // ── niveau 3
    {
      id: "e19",
      niveau: 3,
      notions: ["repos", "structure"],
      type: "validite",
      premisses: ["p → q", "q → r", "s", "¬(r ∧ s)"],
      conclusion: "¬p",
      consigne: "p : le lieu est la surface contenante ; q : le lieu de l'oiseau change ; r : l'oiseau se meut ; s : l'oiseau est au repos. L'argument du §4.2.1.1 est-il valide ?",
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["absolu"],
      type: "qcm",
      question: "Quelle phrase décrit la conception absolue du mouvement défendue par Rāzī ?",
      options: [
        o("Une chose se meut si elle change de région d'espace, indépendamment des autres corps", "C'est la formule d'Adamson.", true),
        o("Une chose se meut si elle change de relation avec d'autres corps", "C'est la conception relative.", false),
        o("Une chose se meut si elle change de surface contenante", "C'est la conséquence de la définition d'Aristote que Rāzī critique.", false),
        o("Une chose ne peut se mouvoir que s'il y a plusieurs corps", "La pierre seule dans l'espace infini le contredit.", false),
      ],
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["geometrie"],
      type: "nombre",
      question: "Quelle est la surface d'un cube de volume 8 ?",
      reponse: 24,
      pourquoi: "L'arête vaut 2, la surface 6 × 2² = 24. Une boule de même volume a une surface plus petite, environ 19,34.",
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["cosmos"],
      type: "qcm",
      question: "Lequel des trois exemples du §4.2.5 repose sur la rotation des cieux ?",
      options: [
        o("Le point de la sphère la plus externe qui passe d'une localisation à une autre (4.2.5.3)", "C'est le seul qui s'appuie sur le mouvement.", true),
        o("L'axe du cosmos prolongé à l'infini (4.2.5.1)", "Il ne repose que sur la distinction nord-sud.", false),
        o("L'homme sur la sphère extérieure (4.2.5.2)", "Il distingue devant et derrière, sans mouvement.", false),
        o("Aucun des trois", "Le troisième suppose bien la rotation.", false),
      ],
    },
    {
      id: "e23",
      niveau: 3,
      notions: ["cosmos"],
      type: "validite",
      premisses: ["(p ∧ ¬q) → s", "(p ∧ q) → r", "¬s", "p"],
      conclusion: "r",
      consigne: "p : les localisations hors du cosmos sont seulement posées ; q : ce qui est posé correspond à une réalité extérieure ; r : elles existent réellement ; s : le jugement qui les pose est faux. L'argument du Muḥaṣṣal est-il valide ?",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["fasl"],
      type: "qcm",
      question: "Quelle réponse de Rāzī à l'argument de la graine de moutarde (3.1.4) concède l'étrangeté du cas sans nuire à sa thèse ?",
      options: [
        o("La raréfaction et la condensation : un corps peut changer de grandeur ; on pourrait raréfier la graine à la taille du cosmos", "Elle montre que l'aristotélicien admet déjà des variations de grandeur sans variation de matière.", true),
        o("L'impossibilité du cas parce que la graine est trop petite", "Ce serait nier l'hypothèse, non y répondre.", false),
        o("L'argument de la densité des corps", "Il appartient à 3.1.2, non à 3.1.4.", false),
        o("L'identité des indiscernables", "Elle appartient à 3.1.3.", false),
      ],
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["tasse", "structure"],
      type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "p : l'extension dans la tasse est celle du corps ; q : elle change quand le corps change. Un lecteur raisonne : « si p alors q, et q, donc p ». Ce raisonnement est-il valide ? (Il affirme le conséquent.)",
    },
    // ── niveau 4
    {
      id: "e26",
      niveau: 4,
      notions: ["geometrie"],
      type: "nombre",
      question: "Un cube d'arête 10 est creusé, dans chacune de ses six faces, d'un trou carré de côté 2 et de profondeur 1. Quelle est sa surface totale ?",
      reponse: 648,
      pourquoi: "Chaque trou retire 4 de surface et ajoute un fond de 4 et quatre parois de 2 × 1 = 8 : +8 par face. 600 + 6 × 8 = 648. Le volume, lui, passe de 1000 à 976 : volume plus petit, surface plus grande.",
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["haytham"],
      type: "qcm",
      question: "Quelle est la différence essentielle entre Ibn al-Haytham et Rāzī sur le statut du lieu-espace ?",
      options: [
        o("Pour le premier, le lieu n'existe que dans l'esprit (imaginé) ; pour le second, c'est un principe réel autosubsistant", "Rashed dit le lieu d'Ibn al-Haytham « ontologiquement neutre » ; pour Rāzī, il existe indépendamment de l'esprit.", true),
        o("Le premier défend la surface d'Aristote, le second l'espace", "Ibn al-Haytham critique la surface d'Aristote.", false),
        o("Le premier nie toute dimension du lieu", "Il définit le lieu comme dimensions imaginées.", false),
        o("Il n'y a aucune différence", "Cette différence est la plus importante entre eux.", false),
      ],
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["intuition"],
      type: "qcm",
      question: "Quelle est la ligne de défense de Rāzī (Maṭālib 153-154) contre l'accusation que ses expériences relèvent du wahm ?",
      options: [
        o("Séparer les évidences en intellect et wahm sans critère mène à ne plus pouvoir les distinguer, ou à un cercle", "Si ce critère est immédiat, il empêcherait la conviction des faux ; s'il est prouvé, les prémisses immédiates dépendraient de preuves.", true),
        o("Le wahm est toujours vrai", "Rāzī ne dit pas cela.", false),
        o("Les expériences de pensée ne sont pas des jugements", "Elles en sont : elles reposent sur des jugements immédiats.", false),
        o("Avicenne lui-même a accepté ces expériences", "Avicenne y voyait des illusions de l'estimation.", false),
      ],
    },
    {
      id: "e29",
      niveau: 4,
      notions: ["fasl"],
      type: "vraifaux",
      affirmation: "Contre l'argument 3.3 (l'extension est mobile ou non), Rāzī répond que l'espace est immobile et que ce qui est vrai de l'extension corporelle n'est pas vrai de l'extension spatiale.",
      juste: true,
      pourquoi: "Il conteste l'hypothèse selon laquelle les deux extensions sont de même nature, déjà mise en cause à propos de 3.1.3.",
    },
    {
      id: "e30",
      niveau: 4,
      notions: ["geometrie", "haytham"],
      type: "vraifaux",
      affirmation: "Un aristotélicien comme Avicenne pourrait répondre aux cas géométriques de Rāzī en niant que la grandeur du lieu doive varier avec le volume de la chose.",
      juste: true,
      pourquoi: "C'est la réponse que suppose Adamson : accepter les chiffres et refuser l'intuition. Rāzī n'obtient donc qu'une théorie plus contre-intuitive pour l'adversaire, non une réfutation.",
    },
    {
      id: "e31",
      niveau: 4,
      notions: ["impenetrabilite", "vide"],
      type: "qcm",
      question: "À quoi Rāzī attribue-t-il l'impossibilité pour deux corps de se pénétrer ?",
      options: [
        o("À leur densité (kathāfa), non à leur extension", "Les corps subtils se mêlent ; l'extension seule ne résiste pas.", true),
        o("À leur extension elle-même", "C'est la thèse d'Avicenne.", false),
        o("À la présence du vide", "Le vide est possible chez Rāzī, mais il n'explique pas l'impénétrabilité.", false),
        o("À leur forme", "Rāzī ne dit pas cela.", false),
      ],
    },
    // ── niveau 5
    {
      id: "e32",
      niveau: 5,
      notions: ["experiences"],
      type: "qcm",
      question: "Pourquoi la réponse par « la plus proche surface contenante immobile » est-elle jugée forcée dans le cas du sac ?",
      options: [
        o("Elle conduit à dire que le lieu de la pierre est la sphère céleste la plus basse, ce qui heurte nos intuitions", "Les surfaces du sac, de la voiture, de la rue sont toutes en mouvement relatif ; la première surface immobile est celle de la plus basse sphère.", true),
        o("Elle supprime le lieu de la pierre", "Elle lui en donne un, mais très lointain.", false),
        o("Elle suppose que le sac est immobile", "Le sac est en mouvement dans l'exemple.", false),
        o("Elle rend le voyage impossible", "Elle ne rend rien impossible, elle rend le lieu contre-intuitif.", false),
      ],
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["tasse", "intuition"],
      type: "validite",
      premisses: ["p", "¬q", "r → (p → q)"],
      conclusion: "¬r",
      consigne: "p : l'extension dans la tasse est évidente ; q : l'extension corporelle dans la tasse est évidente ; r : les deux sont identiques. Le raisonnement est-il valide ? (La troisième prémisse est le point faible : elle applique la loi de Leibniz à des propriétés épistémiques.)",
    },
    {
      id: "e34",
      niveau: 5,
      notions: ["absolu", "experiences"],
      type: "qcm",
      question: "Pourquoi la conception absolue du mouvement doit-elle traiter les parties d'une sphère qui tourne sur elle-même ?",
      options: [
        o("Parce que la sphère change de région partie par partie, même si l'ensemble ne change pas de région", "Adamson suppose que cette réponse serait celle de Rāzī, qui ne traite pas le cas.", true),
        o("Parce que la sphère ne se meut pas", "Elle se meut, par ses parties.", false),
        o("Parce que Rāzī nie la rotation des cieux", "Au contraire, 4.2.5.3 l'emploie.", false),
        o("Parce que le mouvement relatif est vrai dans ce cas", "Le cas ne conduit pas à adopter la conception relative.", false),
      ],
    },
  ],
};
