import type { Chapitre } from "../types";
import type { Syllogisme } from "../types-termes";

/** Deux syllogismes de même forme et de même matière : seul le fondement de l'accord sur la mineure change. */
const rire: Syllogisme = {
  majeure: { type: "A", sujet: "animal raisonnable", predicat: "être capable de rire" },
  mineure: { type: "A", sujet: "homme", predicat: "animal raisonnable" },
  conclusion: { type: "A", sujet: "homme", predicat: "être capable de rire" },
};

/**
 * La triade inconsistante de la colère : T « toute colère est une vertu » (la position), E « aucune passion aveugle n'est une vertu »
 * (un endoxe) et I « quelque colère est une passion aveugle » (un fait admis). Deux de ces trois énoncés suffisent à nier le troisième.
 */
const refutation: Syllogisme = {
  majeure: { type: "E", sujet: "passion aveugle", predicat: "vertu" },
  mineure: { type: "I", sujet: "colère", predicat: "passion aveugle" },
  conclusion: { type: "O", sujet: "colère", predicat: "vertu" },
};
const reduction: Syllogisme = {
  majeure: { type: "A", sujet: "colère", predicat: "vertu" },
  mineure: { type: "E", sujet: "passion aveugle", predicat: "vertu" },
  conclusion: { type: "E", sujet: "passion aveugle", predicat: "colère" },
};
const troisieme: Syllogisme = {
  majeure: { type: "A", sujet: "colère", predicat: "vertu" },
  mineure: { type: "I", sujet: "colère", predicat: "passion aveugle" },
  conclusion: { type: "I", sujet: "passion aveugle", predicat: "vertu" },
};

export const dialectique: Chapitre = {
  id: "dialectique",
  titre: "La dialectique d'Aristote : endoxe, problème, instruments",
  resume:
    "Ce qu'est la dialectique pour Aristote : l'endoxe et son fondement, la proposition et le problème dialectiques, les quatre instruments et l'homonymie, la réfutation et la réduction à l'impossible ; dialectique, science, rhétorique et sophistique ; puissance, art et exercice ; l'histoire du mot.",
  notions: [
    { id: "def-dialectique", nom: "La dialectique des Topiques : son programme et les trois sortes de raisonnement" },
    { id: "raisonnement", nom: "Le raisonnement (sullogismos), le syllogisme dialectique et l'induction" },
    { id: "endoxe-fonde", nom: "L'endoxe : sens, fondement et limites" },
    { id: "endoxe-niveaux", nom: "Endoxe absolu et relatif, en acte et en puissance" },
    { id: "endoxe-voisins", nom: "Endoxe, pithanon, eikos et probable" },
    { id: "science", nom: "Dialectique et science : principes propres et principes communs" },
    { id: "etres-raison", nom: "Êtres de raison, commun et universel, contingent" },
    { id: "rhetorique", nom: "Dialectique et rhétorique" },
    { id: "sophistique", nom: "Sophistique, éristique, pseudographie et situations de dialogue" },
    { id: "puissance-art", nom: "La dialectique comme puissance et comme art ; l'atechnie" },
    { id: "exercice", nom: "L'exercice (gumnasia) et les utilités de la dialectique" },
    { id: "docens-utens", nom: "Dialectica docens et dialectica utens" },
    { id: "proposition", nom: "La proposition dialectique : une demande" },
    { id: "probleme", nom: "Le problème dialectique et la thèse" },
    { id: "genres-problemes", nom: "Problèmes naturels, moraux et rationnels" },
    { id: "predicables", nom: "Les prédicables du point de vue dialectique" },
    { id: "instruments", nom: "Les quatre instruments et leur différence avec le lieu" },
    { id: "homonymie", nom: "L'homonymie aristotélicienne" },
    { id: "refutation", nom: "La réfutation dialectique" },
    { id: "reduction", nom: "La réduction à l'impossible du point de vue dialectique" },
    { id: "histoire-mot", nom: "L'histoire du mot « dialectique »" },
  ],
  sections: [
    {
      id: "nature",
      titre: "Ce qu'est la dialectique pour Aristote",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « L'Organon, la dialectique et les sophismes » a présenté les *Topiques* en raccourci. Celui-ci reprend la **doctrine de la dialectique** pour elle-même : sur quoi elle repose (l'endoxe), ce sur quoi elle porte (le problème), ce dont elle se sert (les instruments), ce qu'elle fait (réfuter), et sa place parmi les autres savoirs. Les **lieux** ont leur chapitre, « Les lieux des Topiques » ; le **jeu** du questionneur et du répondant a le sien, « Le jeu dialectique : questionneur et répondant ». On n'y revient ici que par un renvoi.",
        },
        {
          b: "rem",
          titre: "des auteurs, pas seulement Aristote",
          t: "Ce chapitre s'appuie sur deux ouvrages de commentaire : Y. Pelletier, *La dialectique aristotélicienne*, qui lit les *Topiques* comme la description de la démarche naturelle d'une raison qui cherche, et S. Panis, *La démonstration dialectique*, qui s'interroge sur la valeur de preuve de la dialectique. Quand une idée est la thèse propre d'un auteur, et non un texte d'Aristote ou un point admis par la plupart des interprètes, le texte le dit.",
        },
        {
          b: "h",
          t: "Un programme à deux volets",
          },
        {
          b: "p",
          t: "Au début des *Topiques*, Aristote fixe à son traité un double but : trouver une **méthode** pour raisonner, à partir d'opinions admises, sur n'importe quel problème qu'on nous propose ; et savoir, quand on soutient soi-même un argument, ne rien dire qui le contredise (I, 1). Les deux volets correspondent à deux gestes : **attaquer** une position en la mettant en difficulté avec les opinions admises, et **tenir** une position sans se contredire. Ils deviendront les deux rôles du dialogue, celui qui demande et celui qui répond.",
        },
        {
          b: "p",
          t: "La méthode ne se contente pas d'un talent : Aristote veut qu'on sache de quoi les raisonnements dialectiques sont faits. Trois choses suffisent, dit-il (I, 4, 101b11-13) : savoir **à quoi** les raisonnements aboutissent (les problèmes, et les façons dont un attribut peut appartenir à un sujet), **d'où** ils partent (les prémisses admises, que les lieux aident à trouver) et **comment** s'en procurer en abondance (les instruments). C'est l'ordre du traité, et celui de ce chapitre : problème, endoxe, instruments, puis la réfutation qui en résulte.",
        },
        {
          b: "h",
          t: "Trois sortes de raisonnement, selon la matière",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le raisonnement démonstratif", t: "Il part de prémisses vraies et premières, ou de prémisses dont la connaissance dérive de telles prémisses. Il donne un savoir." },
            { titre: "Le raisonnement dialectique", t: "Il part d'endoxes, des opinions admises, et conclut à partir d'elles. Il donne une conclusion de même statut que ses prémisses : elle est elle-même admise, non établie." },
            { titre: "Le raisonnement éristique", t: "Il part de prémisses qui ont l'air admises sans l'être, ou il n'est un raisonnement qu'en apparence. C'est la contrefaçon de la dialectique, jouée pour paraître gagner." },
          ],
        },
        {
          b: "p",
          t: "Aristote ajoute une quatrième figure, qui vise la science et non l'opinion : le **paralogisme propre à une science**, qui part de principes en apparence propres à une discipline sans l'être (de fausses figures en géométrie, par exemple). Ce n'est ni de la dialectique ni de l'éristique ; on y reviendra à propos de la pseudographie. La différence entre les trois sortes de raisonnement porte donc sur la **matière** des prémisses, pas sur leur forme : c'est la thèse la plus constante des *Topiques*.",
        },
        {
          b: "rem",
          titre: "pourquoi la dialectique raisonne d'endoxes : l'argument d'Alexandre",
          t: "Alexandre d'Aphrodise, dans le préambule de son commentaire des *Topiques*, tire l'essence de la dialectique du fonctionnement même du dialogue. (1) Le dialogue se fait par demande et réponse : le demandeur interroge sur tout ce que propose le répondeur (la position initiale) et raisonne à partir de ce qui lui est concédé. (2) Or tout ce qu'on propose n'est pas vrai, puisque les opposés sont proposés au même titre : « le plaisir est un bien » comme « le plaisir n'est pas un bien », « l'âme est immortelle » comme « l'âme n'est pas immortelle ». (3) On ne peut donc se fonder sur la vérité des énoncés proposés. (4) On se sert alors d'endoxes, et l'essence de la dialectique est de raisonner d'endoxes, non de vrai ; ceux qui étendent le mot à un autre sens n'en usent pas proprement. Une précision de logique : la validité garantit seulement que des prémisses vraies donnent une conclusion vraie ; elle n'interdit pas qu'une conclusion vraie sorte de prémisses fausses. Alexandre n'affirme donc pas que le vrai ne s'obtient que du vrai : il note qu'on ne peut tabler sur la vérité de prémisses qui comprennent des contradictoires.",
        },
        {
          b: "h",
          t: "Le mot « raisonnement » et la forme dialectique",
        },
        {
          b: "def",
          titre: "raisonnement (sullogismos)",
          t: [
            "Le mot grec **sullogismos** est formé sur *sun* (« avec ») et *logizesthai* (« compter, calculer ») : il évoque l'idée de mettre ensemble pour conclure. Aristote le définit au début des *Premiers Analytiques* (I, 1) et des *Topiques* (I, 1) presque dans les mêmes termes : un discours (*logos*) dans lequel, certaines choses étant posées, quelque chose de différent des données en résulte nécessairement par le seul fait de ces données.",
            "Le mot est donc plus large que le **syllogisme catégorique** : il couvre tout raisonnement valide, quelle que soit sa forme ; le syllogisme à trois termes, aux trois figures (chapitre « Le syllogisme catégorique »), n'en est qu'une espèce. Les traducteurs hésitent : « syllogisme » dans les traductions françaises anciennes, *deduction* dans la littérature de langue anglaise, « raisonnement » chez Pelletier, qui y lit la même racine que *logos* (« raison »).",
          ],
        },
        {
          b: "piege",
          titre: "traduire sullogismos sans trahir",
          t: "Tout dépend du contexte. Dans la définition générale, « raisonnement » ou « déduction » conviennent. Dans les *Premiers Analytiques* (I, 4), on lit aussi un syllogisme « parfait » **des extrêmes**, un mot qui garde le sens d'assemblage de trois termes : on ne peut plus traduire par « raisonnement » sans perdre l'idée. Retiens la définition, pas le mot français.",
        },
        {
          b: "rem",
          titre: "la démonstration est une espèce du raisonnement",
          t: "Aristote dit en toutes lettres que toute démonstration est un raisonnement, mais que tout raisonnement n'est pas une démonstration (*Premiers Analytiques* I, 4). La structure du raisonnement est la même en science, en dialectique et en rhétorique ; ce qui change est la **matière** des prémisses.",
        },
        {
          b: "p",
          t: "On discute pourtant si le raisonnement des *Topiques* est bien celui des *Analytiques* : Brunschwig et De Pater le nient, Pelletier, Grimaldi et Berti défendent l'unité. La question de savoir comment un raisonnement peut être valide à partir de prémisses seulement admises tient à la théorie du lieu ; le débat, avec ses arguments, est exposé au chapitre « Les lieux des Topiques » (section « Le lieu, le syllogisme et le dictum de omni et de nullo »).",
        },
        {
          b: "ex",
          titre: "même forme, même matière, autre fondement",
          t: "Voici un raisonnement de forme Barbara. Dans la bouche d'un dialecticien, la mineure est accueillie comme une définition **plausible** de l'homme : la conclusion est une opinion bien fondée. Dans la bouche d'un savant qui connaît l'essence de l'homme, la même mineure est **vue** comme une définition : la conclusion est un savoir. Les énoncés sont identiques ; ce qui change, c'est ce qui fonde l'accord.",
        },
        {
          b: "syllogisme",
          syllogisme: rire,
          titre: "le même syllogisme, deux fondements",
          legende: "La mineure « tout homme est un animal raisonnable » est admise en dialectique, vue en science. Exemple proposé pour illustrer l'idée ; il n'est pas d'Aristote.",
        },
        {
          b: "h",
          t: "L'induction, l'autre manière d'argumenter",
        },
        {
          b: "def",
          titre: "induction (epagôgê)",
          t: "Aristote distingue deux espèces d'arguments dialectiques : le raisonnement et l'**induction** (*Topiques* I, 12), qu'il définit comme le passage des cas particuliers à l'universel. Son exemple : si le pilote qui sait son art est le meilleur, et de même le cocher qui sait le sien, alors, en général, celui qui sait est le meilleur dans chaque domaine. L'induction sert au demandeur à obtenir une prémisse universelle qu'on ne lui accorderait pas d'emblée.",
        },
        {
          b: "rem",
          titre: "induction et dialectique « purement formelle »",
          t: "Panis note qu'une dialectique réduite à la forme ne pourrait pas faire place à l'induction. Il distingue deux sens du mot chez Aristote : parcourir les **espèces** d'un genre pour établir un attribut du genre (on reste dans le langage), ou généraliser à partir de **cas observés** (on retourne aux faits). Le second sens suffit à montrer que la dialectique garde un rapport aux choses. La théorie générale de l'induction est traitée au chapitre « Évaluer un argument » de l'argumentation formelle.",
        },
        {
          b: "retenir",
          t: [
            "La dialectique raisonne à partir d'endoxes ; la démonstration, de vérités premières ; l'éristique, d'apparences d'endoxes.",
            "Ce qui distingue ces raisonnements est leur **matière**, non leur forme : le raisonnement est le même.",
            "Le mot grec *sullogismos* est plus large que « syllogisme catégorique ».",
            "Il y a deux manières d'argumenter : le raisonnement et l'induction.",
          ],
        },
      ],
    },
    {
      id: "endoxe",
      titre: "L'endoxe : le point de départ de la dialectique",
      blocs: [
        {
          b: "p",
          t: "Le chapitre sur l'Organon a défini l'endoxe : ce qui paraît acceptable à tous, à la plupart ou aux sages (et, parmi ceux-ci, à tous, à la plupart ou aux plus connus et aux plus estimés). On regarde ici ce que cette définition suppose, sur quoi elle repose et où elle s'arrête. Elle ne dit rien sur la vérité de l'énoncé : un endoxe peut être faux.",
        },
        {
          b: "def",
          titre: "endoxe, endoxal, adoxe",
          t: [
            "**Endoxon** (pluriel *endoxa*) vient de *dokein*, « sembler, faire l'effet de », le verbe d'où dérive aussi *doxa*, « opinion » et « réputation ». L'*endoxon* est ce qui a bonne réputation, ce qui répond à une attente partagée. On dit en français l'**endoxe** et l'adjectif **endoxal**. Le mot de sens contraire est **adoxon** (« inattendu »), ou **paradoxon** (« contraire à l'attente »).",
            "Aristote définit donc l'endoxe par un **fait** vérifiable : l'adhésion de tous, de la plupart ou des sages. La tradition latine, qui traduit par *probabile*, y met plutôt une **aptitude** : ce qui mérite d'être approuvé. Les deux angles se rejoignent, comme on va le voir.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Tous", t: "Ce que personne ne songe à contester : on a de la peine à en trouver le contraire sans se sentir ridicule." },
            { titre: "La plupart", t: "Ce que reçoit la majorité des gens, sans qu'ils puissent toujours dire pourquoi." },
            { titre: "Les sages", t: "Ce qu'admettent ceux dont tout le monde reconnaît la compétence ; Aristote privilégie les plus connus, car c'est leur réputation qui les rend crédibles." },
          ],
        },
        {
          b: "rem",
          titre: "les sages contre le grand nombre",
          t: "L'opinion d'un sage ne vaut comme endoxe que si elle ne s'oppose pas à ce que pense la plupart (*Topiques* I, 10) ; sinon, c'est un paradoxe. Quand on doit trancher entre un endoxe populaire et un endoxe savant opposés, le répondeur privilégie le premier : l'accord du grand nombre est le premier signe d'une inclination naturelle de la raison. Cela ne contredit pas la méfiance de Platon envers la foule : l'opinion de la foule **ne tranche jamais** une question (on ne vote pas pour la vérité), mais elle fournit un point de départ quand personne ne sait de science. Dès que quelqu'un sait, on l'écoute, et la dialectique n'a plus à intervenir.",
        },
        {
          b: "h",
          t: "Sur quoi repose l'endoxe ?",
        },
        {
          b: "p",
          t: "Si un accord général suffisait à rendre une idée respectable, on retomberait dans la thèse de Protagoras : ce qui paraît à chacun est vrai pour lui (Platon, *Théétète*). Aristote prend un autre chemin. Il observe que ce qui tient à la nature se produit toujours ou le plus souvent (*Physique* II, 8), et que l'accord quasi général est donc le signe d'une inclination naturelle de la raison vers le vrai. Il n'y voit pas une garantie : l'imagination, les appétits, la coutume et l'éducation peuvent tromper. Son exemple : presque tous les physiciens, sans s'être concertés, posent des contraires comme principes (*Physique* I, 5), comme poussés par la vérité elle-même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La nature ne fait rien en vain, et la raison humaine est faite pour le vrai, qu'elle atteint le plus souvent.",
            "Un accord général et constant sur un énoncé, quand personne ne peut l'établir ni le réfuter, est un signe de l'inclination naturelle de la raison.",
            "Faute d'évidence directe, on peut se fier à cette inclination à titre provisoire.",
            "Donc un endoxe est un bon point de départ pour chercher, jamais une preuve. (Reconstruction de l'argumentation de Pelletier, qui l'appuie sur *Éthique à Nicomaque* X, 2 ; c'est sa thèse d'interprète.)",
          ],
        },
        {
          b: "rem",
          titre: "le signe et la chose signifiée",
          t: "Pelletier soutient que l'adhésion n'est pas l'**essence** de l'endoxe mais son **signe naturel** : ce qui fait d'un énoncé un bon principe dialectique est que la raison s'y trouve à l'aise (et qu'il lui répugne de le contester) ; comme on ne peut observer cette aise, Aristote la définit par son effet, l'adhésion de fait. Il oppose cette lecture à celles de Brunschwig et de De Pater, pour qui l'autorité seule compte. Il ajoute que le critère est dans le sujet (ce que la raison admet d'ordinaire) mais que son **fondement** est objectif : la pression régulière de l'expérience commune, qui dépasse en durée et en ampleur celle de chaque individu. À l'appui d'une vue proche, Aristote dit dans la *Physique* et l'*Éthique* qu'un accord général indique du vrai dans l'opinion, au moins en partie. Retiens que c'est une **lecture** parmi d'autres.",
        },
        {
          b: "piege",
          titre: "un endoxe n'est pas un fait établi",
          t: "L'endoxe n'a ni la certitude de ce qu'on voit directement, ni celle de ce qu'on a démontré. Il peut être faux, et des endoxes peuvent se contredire (sages contre plupart, par exemple) : c'est même ce qui rend la discussion inévitable. Comme d'un faux tout peut suivre, une position dispose toujours d'arguments pour et contre. Un raisonnement formellement parfait à partir de prémisses seulement endoxales ne produit qu'une conclusion endoxale : la forme **préserve** la plausibilité sans l'augmenter.",
        },
        {
          b: "h",
          t: "Endoxe absolu et endoxe relatif",
        },
        {
          b: "def",
          titre: "endoxal absolu, endoxal relatif",
          t: [
            "Un énoncé est **endoxal absolument** quand il est admis de tous, de la plupart ou des sages, indépendamment de la personne qui l'examine. Il est **endoxal relativement à quelqu'un** quand cette personne en particulier l'admet. Aristote ne fait la distinction qu'au livre VIII, à propos des thèses qu'un répondeur peut soutenir : endoxales, adoxales ou ni l'une ni l'autre, dans l'un ou l'autre sens (VIII, 5).",
            "Alexandre d'Aphrodise réserve l'endoxe absolu à l'**examen** proprement dit d'un problème (dit investigatoire) et l'endoxe relatif à la **mise à l'épreuve** de l'interlocuteur (dite probatoire, *peirastikê*). Une fois l'épreuve passée, l'endoxe relatif qui s'est révélé solide peut entrer dans le patrimoine de l'endoxe absolu.",
          ],
        },
        {
          b: "ex",
          titre: "relatif à l'un, étranger à l'autre",
          t: "Quelqu'un qui n'a jamais quitté un milieu où l'on ne compte que l'argent trouvera endoxal « le bonheur, c'est la richesse ». L'énoncé est endoxal **pour lui**, non absolument : la plupart des gens et les sages ne l'admettent pas. Un répondeur qui s'en tient à ce qu'il pense maintenant, sans le confronter à l'avis commun, glisse de l'endoxe absolu à l'endoxe relatif, de moindre valeur. C'est pourquoi l'endoxe relatif est le signe le plus faible d'un accord avec la raison, et pourquoi l'investigation sincère part toujours de l'endoxe absolu.",
        },
        {
          b: "def",
          titre: "endoxe en acte, endoxe en puissance",
          t: "Pelletier distingue l'endoxe **en acte** (effectivement affirmé par tous ou par la plupart) de l'endoxe **en puissance** (que tous, la plupart ou les sages admettraient si on le leur proposait). La distinction éclaire un cas que traite Aristote : sur une question très spécialisée, où personne n'a d'idée, on s'en remet aux opinions des arts et des sciences constitués (*Topiques* I, 10, 104a), c'est-à-dire à ce que les experts admettraient. L'endoxe absolu est ainsi un fait objectif et non une préférence subjective.",
        },
        {
          b: "h",
          t: "Les élargissements de la proposition dialectique",
        },
        {
          b: "p",
          t: "La proposition dialectique est une **demande endoxale** (*Topiques* I, 10) : ce qui paraît à tous, à la plupart ou aux sages, pourvu que ce ne soit pas contraire à l'opinion de la plupart. Aristote en étend l'usage à trois sortes d'énoncés qui, sans être endoxaux, sont reçus par une sorte de parenté avec les endoxes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le semblable à un endoxe", t: "Si l'on admet que la même science connaît les contraires, on admet aussi que la même sensation les perçoit." },
            { titre: "Le contradictoire du contraire d'un endoxe", t: "Si faire du bien à ses amis est admis, faire du mal à ses amis ne l'est pas ; et faire du mal à ses ennemis est admis, parce qu'il est le contraire, appliqué au contraire du sujet." },
            { titre: "L'opinion des arts", t: "Sur une question technique, l'opinion de ceux qui pratiquent l'art ou la science est reçue : celle du médecin sur la santé, du géomètre sur les figures." },
          ],
        },
        {
          b: "h",
          t: "Endoxe, pithanon, eikos, probable",
        },
        {
          b: "p",
          t: "Plusieurs mots voisins circulent chez les auteurs, anciens et modernes. Ils ne disent pas la même chose, et les confondre fausse la lecture des *Topiques*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Endoxon", t: "Le fait d'être admis (de tous, de la plupart, des sages). C'est la notion propre à la dialectique : elle porte sur la **prémisse**." },
            { titre: "Pithanon", t: "Du verbe *peithein*, « persuader » : ce qui est capable de convaincre un auditoire. C'est le mot de la rhétorique, qui se définit comme la faculté de discerner ce qui est persuasif dans chaque cas (voir le chapitre « Persuader : rhétorique et nouvelle rhétorique »). L'effet sur l'auditeur y compte plus que l'admission générale." },
            { titre: "Eikos", t: "Le **vraisemblable** : ce qui arrive le plus souvent, ou ce qu'on sait être ainsi la plupart du temps (*Premiers Analytiques* II, 27). Le mot désigne une régularité des choses, non une adhésion des esprits." },
            { titre: "Probabile", t: "Le mot latin des traducteurs (Cicéron, Boèce) : ce qui mérite d'être approuvé. Il rend à peu près *endoxon*. Il ne s'agit pas de la **probabilité** au sens des mathématiques du XVIIe siècle (Pascal, Fermat), un nombre entre 0 et 1." },
          ],
        },
        {
          b: "piege",
          titre: "endoxe n'est ni opinion, ni vrai, ni probabilité calculée",
          t: "La *doxa*, l'« opinion », est simplement ce qui paraît : elle peut être celle d'un seul. L'*endoxon* est une opinion **qualifiée** par l'accord. Et « probable » au sens moderne mesure le degré de croyance rationnelle d'une conclusion (voir le chapitre « Évaluer un argument » de l'argumentation formelle), alors que l'endoxe est une qualité de la **prémisse**. Pelletier ajoute qu'on ne doit pas lire « probable » comme « ce qui peut devenir la conclusion d'un argument » : ici il s'agit du principe de l'argument, non de sa conclusion.",
        },
        {
          b: "p",
          t: "Enfin, **tout ce qui paraît endoxal ne l'est pas** (*Topiques* I, 1) : un énoncé peut sembler admis de tous à cause d'un ton d'autorité ou d'un vocabulaire familier, et révéler sa fausseté dès qu'on y regarde. Celui qui raisonne à partir de tels énoncés pratique l'éristique. À l'inverse, on ne pose pas en problème ce qui est manifeste (*Topiques* I, 11) : la dialectique ne manque pas de pouvoir devant l'évidence, elle n'a simplement rien à examiner.",
        },
        {
          b: "retenir",
          t: [
            "L'endoxe se définit par un fait (l'adhésion de tous, de la plupart ou des sages), non par la vérité.",
            "Il repose sur l'inclination naturelle de la raison, repérée à la constance de l'accord ; c'est un point de départ, jamais une preuve.",
            "Absolu : admis de tous, de la plupart ou des sages. Relatif : admis de tel interlocuteur. En acte : effectivement affirmé. En puissance : admis si on le proposait.",
            "Ne confonds pas endoxon (prémisse admise), pithanon (persuasif), eikos (vraisemblable) et la probabilité moderne.",
          ],
        },
      ],
    },
    {
      id: "science",
      titre: "Dialectique, science, rhétorique et sophistique",
      blocs: [
        {
          b: "p",
          t: "Aristote ne définit jamais la dialectique seule : il la situe par rapport à ses voisines, la science qu'elle prépare, la rhétorique qui en est le prolongement, la sophistique qui l'imite.",
        },
        {
          b: "h",
          t: "Dialectique et science",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les prémisses", t: "La science part de principes vrais, premiers, immédiats, plus connus que la conclusion, antérieurs à elle et causes de la conclusion (voir le chapitre « L'Organon, la dialectique et les sophismes »). La dialectique part d'endoxes." },
            { titre: "Le geste de départ", t: "Le démonstrateur **prend** ses principes : il ne demande pas, car il en voit l'évidence, et le disciple ne peut refuser ce qu'il comprend. Le dialecticien **demande** : il ne peut rien tenir pour vrai avant qu'on lui ait répondu." },
            { titre: "Le résultat", t: "La science donne un savoir nécessaire. La dialectique donne une opinion, qui garde une crainte que la contradictoire soit vraie (*cum formidine alterius*, disent les scolastiques)." },
            { titre: "Le champ", t: "Chaque science porte sur un genre déterminé et part de principes propres. La dialectique ne se limite à aucun genre : elle dit quelque chose sur tout." },
          ],
        },
        {
          b: "p",
          t: "La proposition démonstrative prend déterminément **un** membre de la contradiction, parce qu'on sait qu'il est vrai. La proposition dialectique prend l'un ou l'autre **indifféremment**, parce qu'elle part de l'endoxal et reste ouverte aux deux (*Seconds Analytiques* I, 2). La vérité d'une proposition démonstrative apparaît dès qu'on en comprend les termes ; l'endoxalité d'une proposition dialectique ne se lit pas dans l'énoncé, mais dans son rapport à une autorité extérieure, d'où une opération en plus : comparer, donc demander.",
        },
        {
          b: "rem",
          titre: "même en science, la prémisse est une demande",
          t: "Aristote dit parfois que toute prémisse est une demande d'assentiment. En science aussi, le maître propose et le disciple adhère. Mais le disciple n'a pas le choix : il ne peut refuser ce qu'il comprend ; il ne doit poser que ce qu'il pense réellement (*Topiques* VIII, 5). En dialectique, le répondeur garde un choix réel, et l'accord de départ n'est jamais acquis d'avance.",
        },
        {
          b: "p",
          t: "Dans l'enseignement, on ne montre jamais comment des conclusions **fausses** suivent rigoureusement des principes, puisque les principes sont vrais. En discussion dialectique, on le peut : on montre que de certains endoxes suivent des conséquences inacceptables, ce qui est la forme même de la critique.",
        },
        {
          b: "h",
          t: "Les êtres de raison, le commun et le contingent",
        },
        {
          b: "p",
          t: "Pourquoi le dialecticien peut-il parler de tout, sans être savant en rien ? Parce que tout ce qui peut être connu a certaines **propriétés logiques** : être un genre ou une espèce, avoir une définition, un contraire, un semblable, être le même ou autre qu'une chose. Ce sont des propriétés des choses **en tant que connues**, non des choses elles-mêmes.",
        },
        {
          b: "def",
          titre: "être de raison, être réel",
          t: "Thomas d'Aquin (*Commentaire de la Métaphysique*, IV, leçon 4) distingue l'**être réel**, qui existe dans la nature, et l'**être de raison**, relation que l'esprit découvre en connaissant (genre, espèce, même, autre, semblable). L'être de raison est le sujet de la **logique** ; l'être réel, celui de la philosophie première. Le dialecticien s'occupe de ce que tout a en commun d'être connaissable ; il peut donc discuter de tout, mais ne démontre rien sur la nature propre de ce dont il discute.",
        },
        {
          b: "def",
          titre: "commun et universel",
          t: [
            "Les principes **communs** (*koina*) du dialecticien sont les propriétés logiques que la raison attribue aux représentations de toutes choses : ce qui est le genre, le propre, la définition d'une autre chose, le contraire, le semblable. Ils ne sont les principes propres d'aucun genre déterminé. Aristote dit que le dialecticien « considère les choses communes » (*Métaphysique* Γ, 2).",
            "**Commun** ne veut pas dire **général** : un dialecticien peut discuter d'une question très pointue, en médecine par exemple, en empruntant ses conceptions à ce que disent les experts, sans voir la cause propre. Et un savant peut s'élever à des vérités très universelles en les établissant par des causes propres. Pelletier ajoute qu'il ne faut pas confondre ce sens de « commun » avec celui des principes les plus universels du métaphysicien (propriétés de l'être en tant qu'être) : les premiers privent d'évidence sur le réel, les seconds fondent l'évidence de toute science.",
          ],
        },
        {
          b: "piege",
          titre: "le dialecticien ne parle pas de tout parce qu'il ne sait rien",
          t: "Dans l'*Éthique à Nicomaque* (I, 1094b27-1095a2), Aristote dit que chacun juge bien ce qu'il connaît, et que l'homme formé (*pepaideumenos*) juge bien de tout, au sens où il sait si l'exposé d'un spécialiste est donné sur le mode approprié. Cette culture générale n'est pas la dialectique, et elle n'est pas non plus de l'ignorance. Il y a ici trois erreurs à éviter : croire que l'ignorant est meilleur juge ; confondre dialectique et culture générale ; croire que ne pas savoir de science, c'est ne rien connaître.",
        },
        {
          b: "def",
          titre: "le contingent comme objet",
          t: "L'objet le plus approprié à la dialectique est ce qui est tel mais pourrait être autrement. Aristote définit l'**opinion** (*doxa*) comme l'appréhension d'une proposition immédiate qui n'est pas nécessaire (*Seconds Analytiques* I, 33). Deux cas : la proposition est contingente en elle-même, ou bien elle est nécessaire mais reçue comme non nécessaire par celui qui en juge. Une même vérité nécessaire est objet de science pour qui en voit la nécessité, d'opinion pour qui ne la voit pas.",
        },
        {
          b: "rem",
          titre: "dialectique et philosophie première : une querelle",
          t: "Aristote écrit (*Métaphysique* Γ, 2, 1004b17-26) que la dialectique est **probatoire** (*peirastikê*) à propos de ce que la philosophie **fait connaître** (*gnôristikê*), et que la sophistique est la philosophie en apparence ; elles prennent la même figure, mais diffèrent du philosophe par la manière de la puissance. Une lecture récente (Aubenque, Berti, Lugarini) en tire que la dialectique serait la **méthode** de la philosophie première : celle-ci n'ayant aucun principe propre à démontrer, elle procéderait par aporie, jusqu'à défendre le principe de non-contradiction par une réfutation (*Métaphysique* Γ, 4). Pelletier objecte que même objet n'est pas même méthode : le métaphysicien établit les propriétés de l'être à partir de principes propres, le dialecticien met à l'épreuve les mêmes objets à partir de principes extérieurs. Les deux positions sont des thèses d'interprètes.",
        },
        {
          b: "h",
          t: "Dialectique et rhétorique",
        },
        {
          b: "p",
          t: "La rhétorique est, selon la formule d'ouverture de la *Rhétorique*, l'**antistrophe** de la dialectique, son répondant, comme dans un chœur l'antistrophe répond à la strophe (voir le chapitre « Persuader : rhétorique et nouvelle rhétorique » pour la rhétorique elle-même). Aristote la dit plus loin un « rejeton » de la dialectique et de la science des caractères. Les liens sont étroits.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'elles ont en commun", t: "Ce sont des **puissances** de fournir des raisonnements en abondance, non des sciences d'un objet déterminé (*Rhétorique* I, 2). Elles portent sur tout, partent de matières endoxales ou vraisemblables, et peuvent conclure les contraires, ce qu'aucun art particulier ne fait, puisque la médecine ne démontre pas le malade." },
            { titre: "Ce qui les sépare", t: "La rhétorique parle devant un auditoire (assemblée, tribunal, spectateurs) et décide d'un cas : Callias a-t-il commis une injustice ? La dialectique travaille sur des questions générales, en dialogue de demandes et de réponses. Leurs outils diffèrent : l'enthymème et l'exemple d'un côté, le raisonnement et l'induction de l'autre." },
            { titre: "Ce qu'elles empruntent l'une à l'autre", t: "Les lieux communs servent aux deux : l'enthymème rhétorique se définit par ce en quoi retombent plusieurs enthymèmes, et un lieu de la dialectique peut servir à l'orateur. La théorie du lieu est au chapitre « Les lieux des Topiques »." },
          ],
        },
        {
          b: "h",
          t: "Sophistique, éristique, pseudographie",
        },
        {
          b: "def",
          titre: "sophistique, éristique",
          t: [
            "La **sophistique** est une sagesse apparente : le sophiste fait commerce d'une sagesse qui n'est qu'en apparence (*Réfutations sophistiques* 1). Ses moyens sont ceux de la dialectique, mais il en imite la forme (des raisonnements apparents) et la matière (des énoncés qui n'ont que l'air d'endoxes).",
            "L'**éristique** (la chicane) vise la **victoire** apparente, comme la sophistique vise la sagesse apparente. Les moyens sont les mêmes ; ce qui distingue les deux est la fin visée, non la forme de l'argument (distinction reprise par Viano). Dans les deux cas, il est moins coûteux de faire semblant que de faire : voilà pourquoi imiter le dialecticien est plus facile et plus avantageux qu'imiter le savant d'un genre précis.",
          ],
        },
        {
          b: "def",
          titre: "pseudographie",
          t: "Le **pseudographe** (de *pseudês*, « faux », et *graphein*, « tracer ») imite le savant d'un genre déterminé : de fausses figures ou de fausses définitions de géométrie, assez proches des vraies pour tromper un auditeur mal préparé. Le chicanier est au dialecticien ce que le pseudographe est au géomètre : l'un applique à tous les sujets les principes communs pour paralogiser, l'autre imite une science précise.",
        },
        {
          b: "p",
          t: "Pelletier replace ces figures (didactique, dialectique investigatoire, probatoire, sophistique, éristique, pseudographie) dans la carte des situations de dialogue, qui croise ce que savent et ce que veulent les deux partenaires : elle est présentée au chapitre « Le jeu dialectique : questionneur et répondant » (section « La carte des situations de dialogue »). Les quatre sortes de discours de *Réfutations sophistiques* 2 sont déjà définies au chapitre « L'Organon, la dialectique et les sophismes ».",
        },
        {
          b: "rem",
          titre: "pourquoi la logique étudie-t-elle les sophismes ?",
          t: "Pelletier compare le logicien au médecin qui connaît les poisons pour les combattre, non pour les employer : Aristote étudie les procédés sophistiques pour les démasquer et les corriger, et non pour armer la raison en vue de chicaner. Dans la même lecture, il répartit les traités selon les situations de dialogue (voir plus haut) : les *Seconds Analytiques* pour l'enseignement, les *Topiques* pour l'investigation en commun, les *Réfutations sophistiques* pour démasquer les imitateurs. C'est sa grille personnelle, qui complète la répartition par usages (scientifique, dialectique, sophistique) du chapitre « L'Organon, la dialectique et les sophismes ». La liste des treize sophismes et leur solution y figurent aussi ; les sophismes modernes sont au chapitre « Les sophismes : les reconnaître, y répondre » de l'argumentation formelle.",
        },
        {
          b: "rem",
          titre: "quatre degrés, selon Lugarini",
          t: "On peut se représenter l'échelle ainsi : la science fait **connaître** la chose ; la dialectique la fait **approuver** comme conforme aux règles de la raison ; la probatoire juge non la représentation mais celui qui la défend ; la sophistique ne réalise rien de tout cela et embarrasse même celui qui sait.",
        },
        {
          b: "retenir",
          t: [
            "La dialectique diffère de la science par ses principes (communs, extérieurs aux choses) et par son résultat (une opinion).",
            "Elle peut parler de tout parce que les propriétés logiques (genre, définition, contraire…) sont des êtres de raison, que tout ce qui est connu possède.",
            "La rhétorique est son antistrophe : même puissance, autre auditoire, autres outils.",
            "La sophistique veut paraître sage ; l'éristique, paraître gagner ; la pseudographie imite le savant d'un genre. Elles ne se distinguent de la dialectique que par la fin et par la matière.",
          ],
        },
      ],
    },
    {
      id: "pratique",
      titre: "Puissance, art, exercice : la dialectique comme pratique",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce, au juste, que la dialectique : un talent, une technique, un entraînement ? Pelletier répond : les trois à la fois, et c'est une thèse qui éclaire le texte. Les trois mots désignent le même acte pris à trois moments : sa racine naturelle (puissance), sa maîtrise réfléchie (art), son accomplissement répété (exercice).",
        },
        {
          b: "h",
          t: "La puissance",
        },
        {
          b: "def",
          titre: "puissance (dunamis)",
          t: "Aristote distingue trois origines d'une puissance (*Métaphysique* Θ, 5) : elle peut être **innée** (la vue), acquise par l'**habitude** (jouer de la flûte) ou acquise par l'**apprentissage raisonné** (les arts). La dialectique relève des deux derniers types : le germe est naturel (une raison faite pour former et composer des concepts, qui réagit à un problème), mais il se développe par la répétition d'actes d'abord fortuits. La nature en donne un germe prochain, comme elle en donne un à la vertu morale ; la dialectique ne s'acquiert pas à partir de rien.",
        },
        {
          b: "p",
          t: "Aristote la désigne, avec la rhétorique, comme **puissance de fournir des raisonnements en abondance**, non comme science de ce qu'il en est (*Rhétorique* I, 2). Sa fin n'est pas de juger du vrai ou du faux, mais de faire ressortir ce que chaque côté d'une question a pour lui. Cette définition explique qu'elle puisse conclure les deux contraires.",
        },
        {
          b: "h",
          t: "L'art",
        },
        {
          b: "def",
          titre: "art (technê) et atechnie (atechnia)",
          t: [
            "L'**art** est une disposition à produire accompagnée d'une règle vraie (*Éthique à Nicomaque* VI, 4). Il porte sur ce qui peut être ou ne pas être, et dont le principe est dans l'agent. Aristote fonde l'art de la dialectique sur un argument : tous, jusqu'à un certain point, examinent un argument et le soutiennent, se défendent et accusent ; les uns au hasard, les autres par habitude. Comme les deux voies atteignent le but, on peut comprendre la **cause** de la réussite, et c'est précisément la fonction d'un art (*Rhétorique* I, 1).",
            "L'**atechnie** est la disposition inverse : produire guidé par une règle **fausse**. Elle peut réussir par hasard, mais elle imite l'art sans l'être. Le mot désigne aussi, plus largement, tout ce qui n'est pas art.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La chance", t: "On réussit une fois, sans savoir pourquoi." },
            { titre: "La coutume", t: "On réussit souvent, sans savoir pourquoi : on a pris le pli." },
            { titre: "L'art", t: "On réussit en connaissant la cause : l'intelligence est devenue guide de l'œuvre. L'œuvre peut être la même que celle de la chance ou de la coutume ; la cause diffère." },
          ],
        },
        {
          b: "piege",
          titre: "un art peut manquer son but",
          t: "L'orateur ne persuade pas toujours, le médecin ne guérit pas toujours : l'art est possédé quand on n'a omis aucun des moyens disponibles (*Topiques* I, 3). Le dialecticien peut aussi se trouver, sur un énoncé donné, dans une grande pauvreté : il n'existe pas de matière endoxale équivalente pour tous les problèmes. Ce n'est pas un défaut de l'art.",
        },
        {
          b: "rem",
          titre: "l'opinion n'est pas une vertu intellectuelle",
          t: "Aristote compte cinq dispositions par lesquelles l'âme atteint le vrai en affirmant ou en niant : l'art, la science, la prudence, la sagesse et l'intellect (*Éthique à Nicomaque* VI, 3). L'opinion n'en fait pas partie, car, même ferme, elle peut dire faux. Le résultat de l'art dialectique, qui est une opinion, reste donc en dehors de ces dispositions.",
        },
        {
          b: "h",
          t: "L'exercice",
        },
        {
          b: "def",
          titre: "exercice (gumnasia)",
          t: "Le mot grec **gumnasia** nomme d'abord l'entraînement physique (*gumnos* veut dire « nu »). Un exercice accroît l'aisance d'une faculté dans ses opérations propres : on s'exerce à courir en courant, à raisonner en raisonnant. Le latin *exercere* (« ne pas laisser en repos ») met en avant le mouvement. L'exercice est **gratuit** : il se détache de sa fin naturelle, on peut l'interrompre, le reprendre, travailler une difficulté isolée. Raisonner dialectiquement est cet exercice pour la raison : on y raisonne sans disposer de principes évidents ni viser une vérité déterminée.",
        },
        {
          b: "p",
          t: "Démontrer est aussi raisonner, et plus puissamment, mais c'est un acte rare et terminal : une seule démonstration suffit à produire la science, tandis qu'il faut de multiples attaques pour accréditer une opinion. La raison a donc besoin d'un exercice régulier pour être capable de démontrer le moment venu. La dialectique le lui offre. Pelletier ajoute que l'exercisant, à la différence du disciple, peut poser tout ce qui lui paraît vrai, alors que le disciple ne pose que ce qui est plus connu que la conclusion.",
        },
        {
          b: "p",
          t: "Les procédés d'exercice énumérés au livre VIII, chapitre 14 (revoir après coup, convertir, chercher attaques et objections, tirer plusieurs raisonnements d'un même matériau, mémoriser les lieux, pratiquer des discussions artificielles) sont au chapitre « Le jeu dialectique : questionneur et répondant » (section « L'exercice dialectique et les lectures du jeu »).",
        },
        {
          b: "piege",
          titre: "l'exercice peut dégénérer en jeu",
          t: "Platon met en garde (*République* VII, 539b) : les jeunes gens qui goûtent à la dialectique en abusent pour contredire, comme de jeunes chiots qui déchirent ceux qui les approchent. Ce qui sépare le dialecticien du chicanier est l'**intention** de s'exercer et d'éprouver, non de gagner. Pelletier va plus loin : il n'y a pas deux dialectiques, l'une sérieuse (une noble recherche du vrai) et l'autre gymnastique ; acquérir l'aptitude à raisonner et à discuter coïncide matériellement avec le progrès préscientifique vers la vérité, de sorte que l'opposition entre « noble recherche » et « gymnastique intellectuelle » (Moraux, Viano) est trompeuse : « entraînement à la dialectique » masque que la dialectique est elle-même l'entraînement. C'est sa thèse, que contestent ceux qui voient dans les *Topiques* un exercice d'école (voir le chapitre « Le jeu dialectique : questionneur et répondant »).",
        },
        {
          b: "h",
          t: "Les utilités de la dialectique",
        },
        {
          b: "p",
          t: "Aristote assigne à la méthode trois services (*Topiques* I, 2). Le chapitre sur l'Organon les a nommés ; voici ce qu'ils recouvrent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'exercice (gumnasia)", t: "S'entraîner à attaquer ce qu'on propose, avec plus d'aisance." },
            { titre: "Les entretiens (enteuxeis)", t: "Ayant dénombré les opinions du plus grand nombre, on s'en prend à elles non à partir de principes étrangers, mais des leurs. L'entretien n'est pas la simple rencontre fortuite d'un passant ignorant : c'est la situation naturelle d'une investigation authentique, où aucun interlocuteur n'a la solution scientifique." },
            { titre: "Les sciences philosophiques", t: "Examiner les deux côtés d'une difficulté (*diaporêsai*, « passer l'aporie en revue ») pour discerner plus facilement le vrai et le faux ; et traiter des **principes premiers** de chaque science, dont on ne peut rien dire à partir des principes propres, puisqu'ils sont premiers : il faut en parler à partir des endoxes." },
          ],
        },
        {
          b: "p",
          t: "Pelletier y voit **trois degrés d'un même mouvement** vers la découverte de la science : l'exercice (la forme de l'acte, détachée de la matière), les entretiens (l'acte appliqué à une matière avec des interlocuteurs), les sciences philosophiques (l'investigation du problème lui-même). La liste serait donc cohérente, et Alexandre d'Aphrodise passe de l'une à l'autre en comparant l'exercice à la gymnastique réglée du corps. Aristote, au livre VIII (5), distingue de même trois visées : l'exercice, la probation (*peira*) et l'investigation (*skepsis*), que Pelletier fait recouper les trois utilités.",
        },
        {
          b: "p",
          t: "Certains auteurs comptent une **quatrième utilité**. Panis rappelle qu'Aristote en signale d'autres dans les textes : la dialectique permet de traiter de n'importe quel sujet **sans compétence particulière** (*Topiques* VIII, 14 ; *Réfutations sophistiques* 11), attitude de Socrate qui interrogeait sans répondre parce qu'il disait ne pas savoir ; elle permet aussi de traiter les questions générales que les sciences spécialisées laissent de côté. On parle donc de « trois ou quatre » utilités, selon qu'on s'en tient au texte de I, 2 ou qu'on le complète.",
        },
        {
          b: "def",
          titre: "la dialectique demande ses principes",
          t: "Parce que son point de départ n'est pas évident, la dialectique doit **demander** ses principes : elle peut donc tout examiner et tout remettre en question, et elle reste toujours en enquête (Thomas d'Aquin : *sistitur in inquisitione*, « elle s'arrête dans l'enquête »). C'est ce qui fonde la troisième utilité : étant investigatrice, elle ouvre, dit Aristote, la voie vers les principes de toutes les méthodes (*Topiques* I, 2, 101b2-4).",
        },
        {
          b: "rem",
          titre: "la dialectique ne remplace pas l'intuition des principes",
          t: "Aristote explique (*Seconds Analytiques* II, 19) que les principes sont saisis par l'induction à partir de la perception, puis par l'intellect (*nous*), alors que les *Topiques* leur assignent la dialectique. Panis relève cette tension : deux voies vers les principes, la dialectique en pratique, le *nous* en théorie. Pelletier répond que la dialectique **prépare** l'intuition des principes et en indique d'avance l'objet sans la remplacer : l'intuition reste immédiate en elle-même, mais longuement préparée. Il rejette aussi la thèse de Ross et de Solmsen selon laquelle les *Analytiques* auraient démodé les *Topiques* : il ne suffit pas de savoir qu'on peut démontrer, il faut démontrer de fait ; tant que cela n'est pas fait pour tous les problèmes, la dialectique reste l'instrument de recherche de la raison.",
        },
        {
          b: "h",
          t: "Dialectica docens et dialectica utens",
        },
        {
          b: "def",
          titre: "dialectica docens, dialectica utens",
          t: [
            "Les scolastiques distinguent la dialectique **enseignante** (*docens*) et la dialectique **usante** (*utens*). La première est la **théorie** : la science démonstrative des relations logiques (genre, espèce, propre, accident, contraire), qui fournit pour chaque science un mode d'argumenter de façon probable. La seconde est l'**usage** de ce mode dans chaque matière, qui n'aboutit qu'à des conclusions probables.",
            "Thomas d'Aquin s'en sert pour réconcilier deux textes d'Aristote : la philosophie est une science, la dialectique n'en est pas une ; or l'une et l'autre parlent des mêmes choses communes. La dialectique **enseignante** est science (de ce qu'est une relation logique, comme les genres), la dialectique **usante** n'en est pas.",
          ],
        },
        {
          b: "rem",
          titre: "deux pôles de l'art dialectique chez Pelletier",
          t: "Pelletier retrouve la distinction dans l'art lui-même. Dans la **considération** (*theôrein*), le dialecticien décrit une matière nécessaire, la nature logique des conceptions dont toute raison se sert, et la réduit à ses causes propres : c'est une science, limitée à un genre déterminé et jugée à partir de principes propres. Dans la **production** (*poiein*), il applique ces connaissances à des problèmes particuliers et obtient des conclusions endoxales. Cela explique qu'Aristote dise tantôt que la dialectique est un art qui ne démontre pas, tantôt qu'on peut faire une science de ses lieux (voir « Les lieux des Topiques »).",
        },
        {
          b: "retenir",
          t: [
            "La dialectique est à la fois une puissance (naturelle, d'abord), un art (réfléchi, qui connaît la cause) et un exercice (l'acte répété).",
            "L'exercice est gratuit : détaché de sa fin, il entraîne la raison à attaquer, à objecter et à convertir des raisonnements.",
            "Trois utilités chez Aristote : l'exercice, les entretiens, les sciences philosophiques (dont les principes premiers) ; d'autres sont signalées ailleurs.",
            "*Docens* : la théorie des relations logiques ; *utens* : leur usage dans une matière donnée.",
          ],
        },
      ],
    },
    {
      id: "problemes",
      titre: "La proposition, le problème et la thèse",
      blocs: [
        {
          b: "p",
          t: "Les *Topiques* distinguent ce **dont** procèdent les raisonnements, les **propositions**, et ce **sur quoi** ils portent, les **problèmes** (I, 4). La même distinction revient dans les *Premiers Analytiques* (I, 1), les *Seconds Analytiques* et la *Rhétorique* (III, 13), où la *prothesis* (le propos, ce qu'on se propose d'établir) correspond au problème, et la preuve aux propositions. La proposition est le point de départ de l'argument ; le problème, son point d'arrivée.",
        },
        {
          b: "h",
          t: "La proposition dialectique est une demande",
        },
        {
          b: "def",
          titre: "proposition dialectique (protasis dialektikê)",
          t: [
            "Une **protasis** est, au sens général, une partie d'une énonciation où une chose est affirmée ou niée d'une autre. La proposition **démonstrative** prend déterminément l'une des deux parties d'une contradiction, parce qu'elle est sue vraie. La proposition **dialectique** est une **demande** (*erôtêsis*) : elle porte sur une matière endoxale et laisse ouvertes les deux parties (*Premiers Analytiques* I, 1 ; *Topiques* I, 10).",
            "Une phrase énoncée en contexte dialectique n'est donc **pas encore** une prémisse : elle le devient quand le répondeur confirme son caractère endoxal, soit directement, soit par ressemblance ou contrariété avec un énoncé déjà jugé endoxal. Albert le Grand la définit comme une demande portant sur le probable (*interrogatio de probabili*) : les énoncés évidents, comme les énoncés manifestement faux, ne font pas de propositions dialectiques.",
          ],
        },
        {
          b: "p",
          t: "Cette nature de demande tient à la matière : la dialectique est **demanderesse** parce que son principe n'est pas évident. Si l'on ne s'accorde pas sur un énoncé de départ, il n'y a rien à partir de quoi argumenter. La science, au contraire, ne doit pas demander : il ne convient pas que le disciple puisse accorder ou refuser ses principes (*Réfutations sophistiques* 11). On distingue de plus deux nécessités : la nécessité absolue de la conclusion (réservée aux prémisses nécessaires) et la nécessité de **conséquence** (la conclusion suit des prémisses). Le dialecticien transmet à la conclusion la fermeté extrinsèque des prémisses, leur endoxalité, avec le risque d'erreur qu'elles comportent.",
        },
        {
          b: "piege",
          titre: "« Qu'est-ce que la justice ? » n'est pas une demande dialectique",
          t: "Une question ouverte, qui appelle un discours ou une définition, ne demande pas d'accorder ou de refuser un énoncé déterminé. Il faut laisser le choix d'une partie de la contradiction (*De l'interprétation* 11) : « la justice est-elle une vertu ? » est une demande ; « qu'est-ce que la justice ? » n'en est pas une. Le *oui* ou le *non* doit porter sur un énoncé précis (*Topiques* VIII, 2).",
        },
        {
          b: "h",
          t: "Le problème dialectique",
        },
        {
          b: "def",
          titre: "problème dialectique (problêma)",
          t: [
            "Aristote définit le **problème dialectique** comme une considération qui tend soit à **choisir ou éviter**, soit à la **vérité et à la connaissance**, par elle-même ou comme aide pour autre chose, et sur laquelle ou bien aucune opinion ne s'impose, ou bien la plupart contredisent les sages (ou l'inverse), ou bien chaque groupe est partagé en lui-même (*Topiques* I, 11). Exemples du texte : faut-il préférer le plaisir ou non ? le monde est-il éternel ou non ?",
            "Pelletier précise : les problèmes dialectiques sont tels **par eux-mêmes** quand aucune des deux contradictoires n'est endoxale, ou quand toutes les deux le sont ; ils le sont **par participation** quand il existe des arguments persuasifs des deux côtés, ou quand il n'en existe aucun, tant le sujet est vaste (l'éternité du monde).",
          ],
        },
        {
          b: "p",
          t: "On ne pose pas en problème n'importe quoi. Celui qui se demande s'il faut honorer les dieux et aimer ses parents a besoin d'une correction, dit Aristote ; celui qui se demande si la neige est blanche, d'un regard (*Topiques* I, 11). Un énoncé que personne n'a de raison de tenir pour vrai ou faux n'est pas un problème non plus : il n'a pas de contenu à examiner. Le problème dialectique est **universel** (« le plaisir est-il à choisir ? ») ; le cas singulier (Callias est-il coupable ?) relève de la rhétorique.",
        },
        {
          b: "def",
          titre: "proposition et problème : même énoncé, deux fonctions",
          t: [
            "Aristote illustre la différence par deux tournures (*Topiques* I, 4) : « *animal terrestre bipède* est-il la définition de l'homme ? » est une proposition ; « *animal terrestre bipède* est-il **ou non** la définition de l'homme ? » est un problème. Mais la matière est la même, un énoncé qui manifeste un sujet par un attribut ; seule la **situation** diffère : point de départ ou d'arrivée.",
            "Pour Pelletier, la différence réelle est de **fonction**, non de grammaire. La **proposition** impose au répondeur de poser déterminément la contradictoire endoxale ; le **problème** lui laisse le choix de l'une ou l'autre contradictoire comme position initiale. Alexandre d'Aphrodise dit de même : la proposition est la demande d'une réponse (sur l'une des parties de la contradiction), le problème la demande d'une démonstration, d'une position à attaquer. Albert le Grand : dans la proposition, la marque interrogative porte sur le consentement ; dans le problème, sur l'inhérence de l'attribut et son mode.",
          ],
        },
        {
          b: "p",
          t: "Pour Pelletier toujours, la demande interroge la **matière** : un énoncé est demandé comme prémisse pour son endoxalité (l'une des contradictoires est admise, l'autre non), alors qu'un énoncé posé comme problème n'est que la cible de l'attaque, sans préférence. En pratique, les problèmes sont rarement vierges (l'un des membres est déjà plus endoxal), mais on les traite comme s'ils l'étaient. Ce que cela change pour le demandeur et le répondeur est au chapitre « Le jeu dialectique : questionneur et répondant ».",
        },
        {
          b: "h",
          t: "La thèse : trois sens à ne pas confondre",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans les Seconds Analytiques (I, 2)", t: "La **thèse** est un principe immédiat du raisonnement, qu'on ne peut démontrer et que n'a pas nécessairement celui qui apprend. Elle se divise en **hypothèse** (qui pose qu'une chose existe) et en **définition**. L'**axiome**, lui, est ce qu'il faut nécessairement avoir pour apprendre quoi que ce soit." },
            { titre: "Dans les Topiques, I, 11", t: "La thèse est l'opinion paradoxale d'un philosophe connu : celle d'Antisthène qu'on ne peut pas contredire, celle d'Héraclite que tout est en mouvement. Toute thèse est un problème ; tout problème n'est pas une thèse (certains portent sur des questions où l'on n'a pas d'opinion)." },
            { titre: "Dans les Topiques, livre VIII", t: "La thèse est la **position initiale** que choisit le répondeur parmi les deux contradictoires d'un problème ; la discussion consiste à la mettre à l'épreuve (voir « Le jeu dialectique : questionneur et répondant »)." },
          ],
        },
        {
          b: "ex",
          titre: "axiome ou position ?",
          t: "Thomas d'Aquin, commentant les *Seconds Analytiques*, donne comme axiomes « il est impossible que la même chose soit et ne soit pas » et « le tout est plus grand que la partie » : leurs termes (être, un, tout, partie) sont connus de tous, donc on possède l'axiome avant d'apprendre. « Tous les angles droits sont égaux » est immédiat lui aussi, mais il dépend de la définition du sujet, que tous ne connaissent pas : c'est une **position**.",
        },
        {
          b: "piege",
          titre: "« nécessairement » : une nécessité absolue",
          t: "Quand Aristote dit que l'axiome est ce que doit **nécessairement** posséder celui qui apprend, il s'agit d'une nécessité absolue : on ne peut pas ne pas l'avoir. Ce n'est pas une nécessité conditionnelle (« s'il veut apprendre, alors il doit… »). Dans les deux cas, le disciple ne peut refuser son assentiment dès qu'il comprend, et le maître n'a pas à démontrer ces énoncés. Il est notable que le démonstrateur **réclame** (*axiôma* est de la famille de « juger digne »), plutôt qu'il ne demande.",
        },
        {
          b: "rem",
          titre: "poser n'est pas savoir",
          t: "Robinson observe qu'en dialectique, poser une position est adopter délibérément une proposition en sachant qu'elle peut être fausse, à titre provisoire, « jusqu'à nouvel ordre » : ce n'est pas un savoir, c'est un essai, révocable. Pelletier reproche à Robinson de mêler ici plusieurs notions grecques voisines de position (la distinction est faite au chapitre « Le jeu dialectique : questionneur et répondant »). Au Moyen Âge, la *positio* des obligations (voir le chapitre « Dialogue et dialectique » de l'argumentation formelle) prolonge cet usage.",
        },
        {
          b: "h",
          t: "Problèmes naturels, moraux et rationnels",
        },
        {
          b: "p",
          t: "Aristote range les problèmes en trois genres, **éthiques, physiques et logiques** (*Topiques* I, 14), avec pour chacun un exemple : faut-il obéir plus à ses parents ou aux lois ? le monde est-il éternel ou non ? la science des contraires est-elle la même ou non ? Pelletier reprend la division et la précise, sous les noms de problèmes **naturels**, **moraux** et **rationnels**. Il en déduit les deux grandes sortes de problèmes d'attribution : la **simple attribution** (tel attribut convient-il à tel sujet ?) et la **modalité d'attribution** (de quelle manière : définition, genre, propre, accident ? Alexandre : « la manière de l'attribution »). C'est un reclassement d'interprète, non un texte d'Aristote.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Problèmes naturels", t: "Simple attribution, pour connaître les choses en leur nature : « le monde est-il éternel ? », « l'âme est-elle immortelle ? », « la justice est-elle une vertu ? » reviennent tous à demander si une qualité est dite du sujet. Leur infinité se ramène aux catégories, genres suprêmes des attributions (*Topiques* I, 9)." },
            { titre: "Problèmes moraux", t: "Simple attribution dont l'attribut est le bien et dont le but est de décider d'agir : « le plaisir est-il à choisir ? ». Ce sont les plus fréquents (livre III des *Topiques*, consacré au préférable). Le beau (pour le critique d'art) et le juste (pour le législateur) sont d'autres matières fréquentes." },
            { titre: "Problèmes rationnels", t: "Modalité d'attribution : « animal est-il le genre de l'homme ? », « la raison peut-elle connaître le vrai : est-ce un acte propre ? ». Ils portent sur la teneur **logique** des attributs, et aident à mieux connaître les natures, parce qu'on y tient les définitions de ce qu'on étudie." },
          ],
        },
        {
          b: "rem",
          titre: "des problèmes rationnels plus étendus",
          t: "Les problèmes rationnels vont plus loin que les quatre modalités. D'autres relations (cause, contraire, semblable, antérieur) peuvent devenir l'objet d'une discussion, quand un répondeur refuse un lieu qui les suppose : la relation est alors elle-même le problème. La différence constitutive se ramène au problème du genre (*Topiques* I, 4), et la différence spécifique, comme l'identité, à celui de la définition. L'ordre des livres des *Topiques* suit cette division : voir « Les lieux des Topiques ».",
        },
        {
          b: "p",
          t: "On peut donc combiner deux grilles : la **nature** du problème (naturel, moral, rationnel) et la **modalité** d'attribution visée (accident, genre, propre, définition). La seconde sert au dialecticien à choisir son genre d'attaque ; la première à savoir de quoi il s'agit. Aristote juge que, si l'on sait à quelles conclusions mènent les raisonnements, d'où ils partent et comment s'en pourvoir en abondance, la méthode est suffisante.",
        },
        {
          b: "h",
          t: "Les prédicables vus par la dialectique",
        },
        {
          b: "p",
          t: "Les quatre prédicables ont été présentés dans le chapitre « L'Organon, la dialectique et les sophismes », avec le critère de réciprocité. On ne retient ici que ce que la dialectique en fait.",
        },
        {
          b: "p",
          t: "La formule d'Aristote est d'abord à **trois membres** : toute proposition et tout problème manifeste soit un propre, soit un genre, soit un accident, la différence se rangeant avec le genre (*Topiques* I, 4, 101b17-25). Le propre se scinde ensuite selon que l'attribut fait connaître l'essence (c'est la **définition**) ou non (c'est le **propre**). On obtient quatre modalités. Le mot « accident » nomme donc à la fois la **simple attribution**, n'importe quel attribut, et l'une des quatre modalités, la négative : ni réciproque ni essentiel. Brunschwig dit que le prédicat accidentel est le « degré zéro » du prédicat.",
        },
        {
          b: "thm",
          nom: "complétude de la division des prédicables",
          t: "Tout attribut d'un sujet est exactement l'un de ces quatre : définition, propre, genre, accident.",
          preuve: [
            "Un attribut est ou bien **réciproque** avec le sujet (il se dit de tout ce dont le sujet se dit, et inversement), ou bien non.",
            "Réciproque, il exprime l'essence du sujet (c'est la définition) ou il ne l'exprime pas (c'est le propre).",
            "Non réciproque, il se trouve dans la définition du sujet, comme genre ou comme différence, ou il n'y est pas : c'est alors un accident. Aristote consacre un chapitre à cette preuve d'exhaustivité (*Topiques* I, 8).",
            "Il ne reste aucune autre possibilité, et les quatre cas s'excluent.",
          ],
        },
        {
          b: "piege",
          titre: "lecture exclusive, lecture inclusive",
          t: "Brunschwig distingue deux lectures de la division : exclusive (chaque proposition appartient à **un seul** prédicable) et inclusive (les prédicables sont des sous-ensembles emboîtés, où une définition serait d'abord un propre, un genre et un accident). Pelletier rejette la seconde : les lieux des autres prédicables servent contre une définition parce qu'ils visent ce qu'elle partage avec eux, la réciprocité par exemple, non parce qu'une définition serait d'abord propre, genre et accident. La simple attribution précède les modalités et ne se fait que sous l'une d'elles : toute proposition revêt l'une des quatre.",
        },
        {
          b: "rem",
          titre: "les prédicables ne sont pas réservés à la dialectique",
          t: "Les distinctions de *Topiques* I, 5-9 valent pour la proposition et le problème **en général**, pas seulement pour les propositions dialectiques. Tricot a inséré le mot « dialectique » dans la traduction de certains passages : il ne figure pas dans le grec. Ce sont des **étapes de la connaissance distincte** : l'accident est une représentation confuse, extérieure à l'essence ; le genre pénètre l'essence mais confond la chose avec d'autres ; le propre la distingue par une nature étrangère à elle ; la définition la fait connaître. Dans les *Topiques*, les **dix catégories** (I, 9) servent à ordonner les endoxes et à diviser les problèmes naturels ; le traité des *Attributions* (les *Catégories*) en fournit les éléments, au point que certains commentateurs grecs l'appelaient des « Prétopiques ».",
        },
        {
          b: "retenir",
          t: [
            "La proposition est une demande endoxale ; le problème, une question dont les deux réponses sont ouvertes. Les deux ont la même matière ; elles diffèrent par la fonction.",
            "« Thèse » a trois sens : principe indémontrable (*Seconds Analytiques*), opinion paradoxale d'un philosophe (*Topiques* I, 11), position choisie par le répondeur (*Topiques* VIII).",
            "Trois genres de problèmes : éthiques, physiques, logiques chez Aristote ; naturels, moraux, rationnels chez Pelletier.",
            "Les prédicables : formule à trois membres, quatre modalités, division exhaustive grâce à la réciprocité.",
          ],
        },
      ],
    },
    {
      id: "instruments",
      titre: "Les quatre instruments et l'homonymie",
      blocs: [
        {
          b: "p",
          t: "Aristote annonce (*Topiques* I, 13) que les **instruments** (*organa*) grâce auxquels on aura des raisonnements en abondance sont au nombre de quatre. Ne confonds pas ce mot avec l'*Organon*, qui est le nom donné après lui à l'ensemble des traités de logique : ici, un instrument est un moyen **opératoire** de produire des raisonnements. On a aussi appelé « instruments de la raison » la définition, la description et le syllogisme (Boèce ; Thomas d'Aquin), sens plus large encore.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Se procurer des propositions", t: "Recueillir et classer des endoxes, pour avoir à portée de main la matière de toute attaque." },
            { titre: "2. Distinguer les sens d'un terme", t: "Savoir en combien de façons se dit chaque chose (*posachôs*) : c'est le travail sur l'homonymie." },
            { titre: "3. Trouver les différences", t: "Saisir en quoi des choses voisines diffèrent." },
            { titre: "4. Examiner le semblable", t: "Repérer les ressemblances entre choses, même de genres éloignés." },
          ],
        },
        {
          b: "rem",
          titre: "le but : l'abondance",
          t: "Aristote ne décrit les instruments (ni les lieux) que par leur **fonction** : faire abonder en raisonnements, en attaques (*Topiques* I, 13 ; VII, 5). Il renonce à toute définition exacte : un discours sommaire, dit-il, suffit à reconnaître chaque chose. Le traité va donc vite aux règles et aux applications, ce qui lui donne l'allure d'un manuel pratique, sans prouver qu'il n'y ait pas de doctrine sous-jacente. La **découverte** des arguments (l'*heuristique*) a longtemps passé pour une affaire d'inspiration ; Aristote en fait le souci essentiel de sa méthode.",
        },
        {
          b: "h",
          t: "Le premier instrument : se procurer des propositions",
        },
        {
          b: "p",
          t: "Aristote conseille (*Topiques* I, 14) de **choisir** (*eklegein*) des propositions dans les ouvrages, de dresser des **tables** par genre, sous des titres séparés (« sur le bien », « sur l'animal »), et de noter l'opinion de chacun (celle d'Empédocle, qui compte quatre éléments, par exemple). Il range les propositions comme les problèmes en éthiques, physiques et logiques : les nombreuses propositions utiles se rassemblent ainsi par matière. L'ouvrage se mue en fichier de matière endoxale.",
        },
        {
          b: "h",
          t: "Le deuxième instrument : l'homonymie",
        },
        {
          b: "def",
          titre: "homonymie, synonymie, paronymie (Catégories 1)",
          t: [
            "Aristote parle d'abord de **choses** avant de parler de mots. Des choses sont **homonymes** quand elles portent le même nom, mais que la définition de ce qu'elles sont, correspondant à ce nom, est différente : « animal » se dit de l'homme et de son portrait peint, mais ce que c'est qu'être un animal n'est pas la même chose pour les deux. Elles sont **synonymes** quand le nom est commun et la définition identique : l'homme et le bœuf sont des animaux au même titre. Elles sont **paronymes** quand l'une tire son nom de l'autre par une variation de forme (*ptôsis*) : « grammairien » vient de « grammaire », « courageux » de « courage ».",
            "Le **mot** n'est homonyme que dérivativement, parce qu'il nomme plusieurs choses ainsi. Aristote dit qu'un terme « se dit en plusieurs sens » (*pollachôs legetai*).",
          ],
        },
        {
          b: "piege",
          titre: "l'homonymie d'Aristote n'est pas celle de la grammaire française",
          t: "En français, des homonymes sont des mots qui se prononcent ou s'écrivent pareil (sain, saint, sein). Chez Aristote, l'homonymie est un rapport entre des **choses** qui n'ont de commun que le nom, et elle s'étend aux sens liés entre eux. Elle diffère aussi de l'« équivoque », qui suggère une ambiguïté suspecte. Pour le vocabulaire des rapports entre mots et sens (univoque, analogique, homonyme), voir le chapitre « Concept et jugement » de la logique arabe classique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Homonymie de hasard", t: "Les sens n'ont aucun lien : le mot *kleis* désigne en grec à la fois la clavicule et la clé qui ferme la porte (*Éthique à Nicomaque* V, 1)." },
            { titre: "Homonymie par rapport à une unité (pros hen)", t: "Les sens se rattachent à un sens premier : « sain » se dit de ce qui conserve la santé, de ce qui la produit, de ce qui en est le signe, de ce qui la reçoit. L'être lui-même se dit en plusieurs sens, mais relativement à une unité (*Métaphysique* Γ, 2)." },
            { titre: "Homonymie par analogie", t: "Les sens se correspondent comme des rapports : le bien se dit dans chaque catégorie, sans être un genre unique, par analogie (*Éthique à Nicomaque* I, 6)." },
          ],
        },
        {
          b: "p",
          t: "Pour **trouver** les homonymes, Aristote donne des procédés (*Topiques* I, 15). Le premier : regarder les **contraires**. Si un terme a plusieurs contraires, il est homonyme. Son exemple est « aigu » : le contraire de l'aigu est le grave pour un son, et l'émoussé pour un corps ; le mot a donc deux sens. D'autres procédés regardent les **privations**, les **inflexions** (formes dérivées d'un même mot : « juste », « justement », « justice »), les **genres** des choses nommées (s'ils diffèrent sans se subordonner, le mot est homonyme) et leurs **différences**. Les lieux propres de l'homonymie sont au chapitre « Les lieux des Topiques » (section « Les grands lieux, fiche par fiche »).",
        },
        {
          b: "p",
          t: "À quoi sert de distinguer les sens (*Topiques* I, 18) ? D'abord à la **clarté** : on voit ce qu'on dit. Ensuite à éviter d'être **trompé** par un raisonnement qui joue sur le mot, et à le pratiquer soi-même quand on attaque. Enfin à raisonner sur la **chose** plutôt que sur le nom. Dans le dialogue, la clarté et la distinction sont la responsabilité du répondeur, qui ne répond pas par un seul *oui* ou *non* à une demande double (voir « Le jeu dialectique : questionneur et répondant »). L'homonymie est aussi la première source des sophismes liés à l'expression (chapitre « L'Organon, la dialectique et les sophismes »).",
        },
        {
          b: "h",
          t: "Le troisième instrument : les différences",
        },
        {
          b: "p",
          t: "Il s'agit de chercher en quoi diffèrent des choses **voisines** : la justice et le courage, par exemple (*Topiques* I, 16). La connaissance des différences sert pour les raisonnements sur le **même** et l'**autre**, et pour connaître l'essence : un attribut qui sépare une chose d'une voisine dit ce qu'elle est. Aristote conseille de ne pas chercher des différences entre des choses trop éloignées, où elles sautent aux yeux.",
        },
        {
          b: "h",
          t: "Le quatrième instrument : le semblable",
        },
        {
          b: "p",
          t: "L'examen du **semblable** (*Topiques* I, 17) regarde ce qui est identique dans des choses de genres différents, sous forme de rapport : ce que la science est à l'objet connu, la sensation l'est à l'objet sensible ; ce que le calme est à la mer, l'absence de vent l'est à l'air. Il sert à l'**induction**, aux raisonnements par hypothèse et à l'établissement des **définitions** : si l'on voit ce que des choses de genres éloignés ont de commun, on découvre le genre qui les rassemble (*Topiques* I, 18).",
        },
        {
          b: "h",
          t: "Instrument ou lieu ?",
        },
        {
          b: "p",
          t: "Pour Pelletier, l'instrument et le lieu ne sont pas deux façons de dire la même chose : l'**instrument** recueille et classe les endoxes (il alimente le fonds), le **lieu** est la règle de choix, parmi eux, de ceux qui attaquent le mieux une thèse donnée. Aristote ne définit ni l'un ni l'autre ; ce partage est une thèse d'interprète, discutée au chapitre « Les lieux des Topiques » (section « Ce qu'est un lieu »).",
        },
        {
          b: "piege",
          titre: "quatre prédicables, quatre instruments : ne mélange pas",
          t: "Les deux listes ont chacune quatre éléments, mais n'ont rien à voir : les prédicables (définition, propre, genre, accident) sont des **manières d'attribuer** ; les instruments (propositions, sens, différences, ressemblances) sont des **moyens de trouver** des raisonnements.",
        },
        {
          b: "retenir",
          t: [
            "Les quatre instruments : se procurer des propositions, distinguer les sens, trouver les différences, examiner le semblable.",
            "Chez Aristote, l'homonymie est entre des choses de même nom et de définitions différentes ; le mot ne l'est que par dérivation.",
            "Homonymie de hasard, par rapport à une unité, par analogie.",
            "Instrument : recueil d'endoxes ; lieu : critère de choix parmi eux (lecture de Pelletier).",
          ],
        },
      ],
    },
    {
      id: "refutation",
      titre: "Réfuter et réduire : le travail du dialecticien",
      blocs: [
        {
          b: "p",
          t: "Le dialecticien est d'abord quelqu'un qui **attaque**. Le mot que Pelletier retient pour l'argument dialectique, *epicheirêma*, a justement ce sens : « attaque » (*Topiques* VIII, 11). Le mot est expliqué avec le vocabulaire du jeu au chapitre « Le jeu dialectique : questionneur et répondant ». Attaquer, c'est conclure l'opposé de la position qu'on examine.",
        },
        {
          b: "def",
          titre: "réfutation dialectique (elenchos)",
          t: "La **réfutation** est un raisonnement qui conclut la **contradictoire** de ce qu'on a posé (*Premiers Analytiques* II, 20). La réfutation **dialectique** a la même forme, mais ses prémisses sont endoxales. Aristote définit presque ainsi le raisonnement dialectique : celui qui, partant d'endoxes, conclut la contradictoire d'une position (*Réfutations sophistiques* 2). Le demandeur conclut donc toujours l'**opposé** de la position (*Topiques* VIII, 5).",
        },
        {
          b: "p",
          t: "Deux verbes techniques désignent les deux mouvements : **détruire** une position (*anaskeuazein*) et la **construire** (*kataskeuazein*). Le dialecticien cherche toujours à renverser la position initiale : en concluant une négative si la position est affirmative (le cas le plus fréquent), une affirmative si elle est négative. Berti dit que « la dialectique veut essentiellement réfuter ». Le sophiste cherche d'abord à avoir l'air de réfuter (*Réfutations sophistiques* 3), preuve que la réfutation est l'instrument de prédilection du dialecticien.",
        },
        {
          b: "h",
          t: "Pourquoi il est plus facile de détruire que d'établir",
        },
        {
          b: "thm",
          nom: "asymétrie de la preuve",
          t: "Une thèse universelle affirmative est plus facile à détruire qu'à établir.",
          preuve: [
            "Pour établir « tout A est B », il faut conclure une universelle affirmative, la forme la plus exigeante : elle vaut pour **tous** les cas.",
            "Sa contradictoire est « quelque A n'est pas B », une particulière négative, qui se conclut dès qu'un seul cas la vérifie.",
            "Réfuter la thèse revient donc à établir sa contradictoire, plus facile ; établir la thèse exige l'universelle (*Topiques* VII, 5 ; voir le chapitre « Le carré logique et l'hexagone »).",
          ],
        },
        {
          b: "p",
          t: "L'asymétrie vaut pour les prédicables : **une définition est la plus facile à détruire** (il suffit d'un élément fautif) et la plus difficile à établir (il faut tous les éléments et la réciprocité) ; à l'inverse, l'**accident** est le plus facile à établir et le plus difficile à détruire (*Topiques* VII, 5). C'est ce qui explique que le dialecticien exerce surtout son art à détruire. Pelletier y voit un principe plus général : confirmer exige de vérifier toutes les composantes, infirmer n'en exige qu'une. À défaut d'évidence intérieure, on use des endoxes au maximum pour mettre l'énoncé problématique en contradiction avec ce qui paraît le plus solide. Voilà pourquoi la dialectique est « destructrice » : on connaît le mieux la solidité d'une chose en essayant de la briser (*discutere*, « secouer », a donné « discuter »).",
        },
        {
          b: "def",
          titre: "les inconvénients où l'on accule une position",
          t: "Aristote range, dans les *Réfutations sophistiques* (3), les buts que poursuit celui qui attaque, du plus fort au plus faible : la **contradiction** (la position conduit à nier ce qu'elle affirme), la **fausseté**, le **paradoxe** (une conséquence nettement opposée à un endoxe élevé), le **solécisme**, et le **verbiage** (faire répéter ou radoter l'autre). Pelletier remarque qu'en dialectique pure on ne traite pas d'énoncés manifestement faux : ce serait déjà de la démonstration. C'est donc le paradoxe qui fait le gros du travail du dialecticien.",
        },
        {
          b: "rem",
          titre: "que prouve une réfutation ?",
          t: "On objecte (Aubenque, Berti) qu'une réfutation ne mène à rien : elle ferait seulement « savoir qu'on ne sait pas ». Pelletier répond : l'autorité du commun et des sages donne une valeur **positive** à la conclusion ; une position qui résiste aux meilleures attaques est tenue pour probable, une position qui cède facilement est rejetée. Panis dit de même : en situation de finitude cognitive, « probable » ne signifie pas certain, mais ce qui **résiste aux critiques**. Les conclusions fructueuses ne sont pas définitives, mais elles sont supérieures à la conscience d'une ignorance absolue.",
        },
        {
          b: "rem",
          titre: "l'agressivité est entre énoncés, pas entre personnes",
          t: "Pour Pelletier, il y a deux sens d'agressivité : entre **personnes** (désir de prévaloir), accidentelle et signe de mauvaise disposition ; entre **énoncés** (opposition rationnelle), essentielle : la contradictoire attaque la contradictoire parce qu'adhérer à l'une exclut l'autre. Le syllogisme dialectique est une attaque parce qu'il conclut pour exclure la contradictoire. Le conflit n'est pas l'essence de la dialectique ; il découle de la matière endoxale : l'endoxe n'est pas évident, donc il faut demander ; il est faillible, donc il se heurte à d'autres, d'où la réfutation. Cette lecture s'oppose à celle de Berti, qui voit dans la réfutation l'essence de la dialectique parce qu'elle partirait de concessions d'un adversaire.",
        },
        {
          b: "h",
          t: "La réduction à l'impossible",
        },
        {
          b: "def",
          titre: "réduction à l'impossible (apagôgê)",
          t: [
            "La **réduction à l'impossible** (ou « à l'absurde ») est un raisonnement qui fait de la position examinée une prémisse, lui adjoint une prémisse très endoxale, et en tire une conséquence irrecevable : fausseté évidente, paradoxe, contradiction. Sa force est proportionnelle à celle de l'adhésion aux prémisses et à l'inacceptabilité de la conséquence. Pour la réduction employée en syllogistique (Baroco, Bocardo), voir le chapitre « La réduction à la première figure ».",
            "Aristote note que tout ce qui se conclut directement peut aussi se montrer par l'impossible, et inversement, avec les mêmes termes (*Premiers Analytiques* II, 14). La réfutation directe et la réduction sont dans le rapport d'un syllogisme direct à sa conversion : **même matière, deux stratégies**.",
          ],
        },
        {
          b: "p",
          t: "Voici la matière commune, une triade d'énoncés dont les trois ne peuvent être vrais ensemble. Position du répondeur, T : « toute colère est une vertu » (une position). Endoxe, E : « aucune passion aveugle n'est une vertu ». Fait admis, I : « quelque colère est une passion aveugle ». Deux quelconques de ces énoncés conduisent à nier le troisième, ce qui donne trois syllogismes.",
        },
        {
          b: "syllogisme",
          syllogisme: refutation,
          titre: "la réfutation : E et I donnent la contradictoire de T",
          legende: "Les deux prémisses sont des endoxes ou des faits admis ; la conclusion contredit la position. C'est la voie directe.",
        },
        {
          b: "syllogisme",
          syllogisme: reduction,
          titre: "la réduction : T et E donnent une conséquence contraire à I",
          legende: "La position est prise comme prémisse. Sa conséquence, qu'aucune passion aveugle n'est une colère, contredit I : elle est inacceptable, donc T est rejetée.",
        },
        {
          b: "syllogisme",
          syllogisme: troisieme,
          titre: "le troisième syllogisme : T et I donnent la contradictoire de E",
          legende: "Celui qui tient la position et le fait admis doit renoncer à l'endoxe E. C'est la voie que choisirait un répondeur qui tient à T plus qu'à E.",
        },
        {
          b: "p",
          t: "Le choix de la stratégie tient à la **confiance** qu'on a dans ce que le répondeur accordera. On **réfute** quand les deux prémisses sont faciles à faire concéder telles quelles. On **réduit** quand on craint qu'il refuse l'une des prémisses, mais qu'on pense qu'il n'osera pas soutenir sa contradictoire, ou qu'il ne se déjugera pas devant une conséquence manifestement inacceptable. Ce n'est pas un choix logique, mais **stratégique** : toute matière directe peut devenir indirecte et inversement.",
        },
        {
          b: "rem",
          titre: "voie directe ou voie indirecte ?",
          t: "Au livre VIII (2), Aristote recommande de préférer le raisonnement direct à la réduction quand on dialogue, car on risque que le répondeur refuse de reconnaître l'impossibilité de la conclusion ; si l'on démontre seul, le choix est indifférent. Platon, lui, préfère l'argument indirect : dans les dialogues d'aporie, la plupart des arguments nets sont de ce type (Robinson). Il n'y a pas d'opposition de fond : c'est une question de force et de stratégie. Pelletier juge d'ailleurs que la réfutation convient plus au dialecticien (principes communs, extérieurs aux choses, donc commodes à renverser) et la preuve directe au démonstrateur. Berti et Régis proposent « réfutation = dialectique, réduction = science » ; cette association est à éviter, car la même forme (réfutation, réduction) reçoit tantôt une matière nécessaire, tantôt une matière endoxale.",
        },
        {
          b: "piege",
          titre: "absurde dialectique, impossible absolu",
          t: "Panis distingue le raisonnement **par l'absurde** (la conséquence contredit les présupposés de la thèse elle-même : il n'y faut aucun savoir certain) et le raisonnement **par l'impossible** (on suppose connue l'impossibilité absolue de la conséquence : il y faut un savoir certain). Le premier est dialectique ; le second suppose une science, ce que n'a pas la dialectique pure. Le dialecticien peut ainsi faire soutenir au répondeur les paradoxes les plus extravagants qui découlent nécessairement de sa thèse (*Topiques* VIII, 4).",
        },
        {
          b: "retenir",
          t: [
            "Réfuter, c'est conclure, à partir d'endoxes, la contradictoire de la position examinée.",
            "Détruire est plus facile qu'établir : une particulière négative suffit contre une universelle.",
            "Réduire à l'impossible, c'est tirer de la position une conséquence inacceptable ; la matière est la même que celle de la réfutation.",
            "La conclusion dialectique n'est pas une preuve : une position qui résiste à de bonnes attaques est tenue pour plus probable.",
          ],
        },
      ],
    },
    {
      id: "histoire",
      titre: "L'histoire du mot et les lectures d'Aristote",
      blocs: [
        {
          b: "p",
          t: "Le mot « dialectique » a connu tant de sens qu'on risque, en le lisant, de prendre Aristote pour Hegel. Voici ses couches, dans l'ordre. Le grec *dialegesthai* signifie converser, discuter ; il est formé de *dia* (« à travers, entre ») et de *legein*, qui voulait dire d'abord « rassembler, choisir » avant de dire « dire ».",
        },
        {
          b: "histoire",
          titre: "avant Aristote : Zénon et Platon",
          t: [
            "Aux dires d'Aristote lui-même, Zénon d'Élée aurait été l'inventeur de la dialectique ; Moraux précise qu'il s'agit alors de l'espèce d'argumentation qu'elle met en œuvre, non de la forme dialoguée.",
            "Chez Platon, la dialectique n'existe que dans l'échange de questions et de réponses (*Cratyle* 390c : le dialecticien est celui qui sait interroger et répondre). Elle mène aux Idées : dans la *République* (VII), elle est le « couronnement » des sciences, la méthode qui remonte aux principes ; dans le *Sophiste* (253d) et le *Phèdre* (265d-266b), elle consiste à rassembler et à diviser par genres et par espèces. Elle n'a pas pour matière l'opinion admise : Aristote ajoute cette matière propre (*Topiques* I, 10), et un art qui décrit les voies de la découverte.",
          ],
        },
        {
          b: "histoire",
          titre: "les stoïciens",
          t: "Chez les stoïciens, la dialectique, art de bien discourir, recouvre l'essentiel de ce qu'on appelle aujourd'hui logique, notamment la logique des propositions (voir le chapitre « La logique des stoïciens », qui présente aussi les témoins, dont Diogène Laërce). Selon Viano, les techniques de la demande-réponse brève et du long discours y sont déjà interchangeables ; pour Aristote, au contraire, le dialogue par demandes et réponses est lié à la nature de la matière endoxale.",
        },
        {
          b: "histoire",
          titre: "le Moyen Âge : la dialectique devient la logique",
          t: "Dans le trivium (grammaire, dialectique, rhétorique), la « dialectique » désigne la logique tout entière : les manuels latins s'intitulent *Dialectica* (Abélard), et la même tradition produit les *Summulae logicales* de Pierre d'Espagne (XIIIe siècle) et les *Institutionum dialecticarum libri octo* de Pedro da Fonseca (1564). On ne garde de la dialectique que son aspect rigoureux ; la nuance qui reste distingue la logique, science théorique, de la dialectique, art pratique. Les traités arabes classent le **jadal** parmi les cinq arts du manṭiq (chapitre « Les cinq arts » de la logique arabe classique). Un lecteur du XVIe siècle qui cherche dans le mot l'art du débat d'Aristote risque d'y trouver la logique formelle.",
        },
        {
          b: "histoire",
          titre: "Kant : la dialectique comme logique de l'apparence",
          t: "Dans la *Critique de la raison pure* (1781), Kant appelle **dialectique** la logique de l'apparence : il en fait la critique de l'usage de l'entendement et de la raison au-delà de l'expérience (la « dialectique transcendantale »). Il rappelle que les Anciens y voyaient un art sophistique, qui donne à l'ignorance ou aux artifices l'apparence de la vérité. Dans le langage courant, « dialecticien » se dit encore de celui qui embarrasse plus qu'il ne convainc ; ce n'est pas le sens d'Aristote.",
        },
        {
          b: "histoire",
          titre: "Hegel et Marx",
          t: [
            "Chez Hegel (*Science de la logique*, 1812-1816 ; *Encyclopédie*, 1817), la dialectique est le mouvement par lequel une contradiction assumée est dépassée ; il en distingue trois moments logiques : l'abstrait ou l'entendement, le dialectique ou négativement rationnel, le spéculatif ou positivement rationnel (*Encyclopédie* § 79-82). Ce mouvement est celui de la pensée, qui se confond avec l'être.",
            "Marx dit, dans la postface de 1873 du *Capital*, qu'elle marche chez Hegel sur la tête et qu'il faut la remettre sur ses pieds : il la place dans les choses mêmes. Cette dialectique, comme celle de Hegel, s'oppose à la logique traditionnelle, fondée sur l'incompatibilité des contraires ; elle ne doit pas être confondue avec la dialectique d'Aristote, où la contradiction est un **outil de test** d'une thèse, non un moteur de l'être. Pour la question moderne de savoir s'il y a des contradictions vraies, voir le chapitre « Le dialethéisme » des logiques paraconsistantes.",
          ],
        },
        {
          b: "piege",
          titre: "« thèse, antithèse, synthèse » n'est pas de Hegel",
          t: "La triade « thèse, antithèse, synthèse » est souvent attribuée à Hegel. Il l'emploie à peine : elle vient de Fichte, et c'est Chalybäus qui l'a popularisée à propos de Hegel (1837). Hegel parle plutôt d'abstrait, de négatif et de concret.",
        },
        {
          b: "p",
          t: "Dans l'usage courant d'aujourd'hui, « dialectique » évoque une pensée jamais définitive, toujours révisable, qui accepte sa propre révision et se dépasse. C'est un sens très éloigné d'Aristote, pour qui le jugement ferme est possible et l'argumentation dialectique un moyen d'y parvenir. Les travaux modernes d'argumentation (la pragma-dialectique, les systèmes de dialogue) emploient le mot au sens d'échange réglé de raisons : voir le chapitre « Dialogue et dialectique » de l'argumentation formelle.",
        },
        {
          b: "h",
          t: "Les lectures et le rôle de la dialectique",
        },
        {
          b: "p",
          t: "On lit les *Topiques* de deux façons, qui commandent presque toutes les autres divergences : une lecture de joute (la plus répandue : Moraux, Brunschwig) et une lecture de recherche (celle de Pelletier, minoritaire). Elles sont exposées, avec leurs arguments, au chapitre « Le jeu dialectique : questionneur et répondant » (section « L'exercice dialectique et les lectures du jeu »).",
        },
        {
          b: "p",
          t: "Sur le **rôle** que la dialectique joue dans le système d'Aristote, quatre positions s'affrontent. Pour Hamelin, Aubenque (dans certains textes) et Lafrance, n'ayant que du probable à offrir, elle est vaine ou presque. Pour Lugarini, Berti et Le Blond, c'est la méthode de la philosophie : chez Platon déjà, elle devient méthode pour philosopher à partir du *Ménon* (Lugarini). Pour Brunschwig, elle instruit les dossiers de la philosophie. Pour Pelletier, elle est la manière **naturelle et permanente** dont la raison progresse. Une partie de l'exégèse du XXe siècle a daté les *Topiques* d'avant la découverte du syllogisme et les a crus dépassés (Ross : « ce sont ses propres *Analytiques* qui ont démodé ses *Topiques* ») ; depuis les années 1960, on a réhabilité la dialectique : Evans en fait le centre de la pensée mûre d'Aristote, Weil l'égale à la syllogistique, Brunschwig note son rôle réel dans les traités scientifiques. Pelletier retient d'Evans la règle de méthode qu'on ne peut aborder la chronologie qu'après avoir établi la doctrine.",
        },
        {
          b: "rem",
          titre: "le vocabulaire grec des Topiques, translittéré",
          t: "Pour lire les commentaires : *endoxon* (admis), *adoxon* et *paradoxon* (contraire à l'attente), *doxa* et *hupolêpsis* (opinion, supposition) ; *protasis* (proposition, demande), *problêma* (problème), *prothesis* (propos, but), *thesis* (thèse) ; *sullogismos* (raisonnement), *epagôgê* (induction), *epicheirêma* (attaque), *elenchos* (réfutation), *apagôgê* (réduction), *anaskeuê* et *kataskeuê* (destruction et construction d'une thèse) ; *horos* et *horismos* (définition), *genos* (genre), *idion* (propre), *sumbebêkos* (accident), *diaphora* (différence), *antikatêgoria* (réciprocité), *antikatêgoreisthai* (se réciproquer), *sungenês* (congénère, de même genre), *metechein* (participer à) ; *organon* (instrument), *topos* (lieu), *stoicheion* (élément), *eidos* (espèce) ; *gumnasia* (exercice), *enteuxis* (entretien), *peira* (épreuve), *peirastikê* (art d'éprouver), *skepsis* (examen) ; *erôtan* (demander), *erôtêma* (demande), *apokrinesthai* (répondre), *koinônos* (associé) ; *dunamis* (puissance), *technê* (art), *epistêmê* (science), *euphuia* (heureuse disposition naturelle).",
        },
        {
          b: "rem",
          titre: "pour lire plus",
          t: "Les *Topiques* se lisent dans l'édition de Ross (Oxford) et, en français, dans les traductions de Tricot et de Brunschwig. Les commentateurs anciens sont Alexandre d'Aphrodise (*In Topica*), Boèce (*De differentiis topicis*) et Albert le Grand (*In octo libros Topicorum*). Parmi les études modernes : G. E. L. Owen (éd.), *Aristotle on Dialectic. The Topics* (Oxford, 1968), P. Aubenque, « La dialectique chez Aristote » (1970), J. D. G. Evans, *Aristotle's Concept of Dialectic* (1977), R. Smith, *Aristotle. Topics Books I and VIII* (1997), N. J. Green-Pedersen, *The Tradition of the Topics in the Middle Ages* (1984), et, pour la lecture suivie dans ce chapitre, Y. Pelletier et S. Panis, cités plus haut.",
        },
        {
          b: "retenir",
          t: [
            "Chez Platon : dialectique = questions et réponses, vers les Idées. Chez Aristote : questions et réponses sur des endoxes.",
            "Chez les stoïciens et au Moyen Âge, « dialectique » désigne la logique ; chez Kant, la logique de l'apparence ; chez Hegel et Marx, un mouvement des contradictions.",
            "La triade thèse-antithèse-synthèse n'est pas de Hegel.",
            "Lecture de joute (dominante) ou lecture de recherche (Pelletier, minoritaire) : la divergence commande le reste (voir le chapitre sur le jeu dialectique).",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "d1",
      niveau: 1,
      notions: ["def-dialectique", "endoxe-fonde"],
      type: "qcm",
      question: "À partir de quoi la dialectique d'Aristote raisonne-t-elle ?",
      options: [
        { t: "D'opinions admises, les endoxes.", juste: true, pourquoi: "C'est le trait propre du raisonnement dialectique : il part de ce qui paraît acceptable à tous, à la plupart ou aux sages." },
        { t: "De principes vrais et premiers.", pourquoi: "Ce sont les prémisses de la démonstration, non de la dialectique." },
        { t: "De prémisses qui ont seulement l'air admises.", pourquoi: "C'est l'éristique, la contrefaçon de la dialectique." },
      ],
    },
    {
      id: "d2",
      niveau: 1,
      notions: ["endoxe-fonde"],
      type: "vraifaux",
      affirmation: "Ce qui est endoxal est nécessairement vrai.",
      juste: false,
      pourquoi: "L'endoxe se définit par l'adhésion de tous, de la plupart ou des sages, non par la vérité. Un endoxe peut être faux, et deux endoxes peuvent se contredire.",
    },
    {
      id: "d3",
      niveau: 1,
      notions: ["exercice", "puissance-art"],
      type: "qcm",
      question: "Quel mot grec nomme l'exercice, première utilité de la dialectique selon les Topiques ?",
      options: [
        { t: "Gumnasia.", juste: true, pourquoi: "Le mot désigne l'entraînement physique (gumnos : « nu ») et, par transposition, l'entraînement de la raison." },
        { t: "Enteuxis.", pourquoi: "C'est le mot pour l'entretien, la deuxième utilité." },
        { t: "Technê.", pourquoi: "C'est le mot pour l'art, non pour l'exercice." },
      ],
    },
    {
      id: "d4",
      niveau: 1,
      notions: ["proposition", "probleme"],
      type: "qcm",
      question: "Dans les Topiques, qu'est-ce qui distingue le plus simplement la proposition du problème ?",
      options: [
        { t: "La proposition est le point de départ du raisonnement, le problème son point d'arrivée.", juste: true, pourquoi: "Les raisonnements procèdent de propositions et portent sur des problèmes (I, 4)." },
        { t: "La proposition est toujours vraie, le problème toujours faux.", pourquoi: "Ni l'un ni l'autre n'est défini par sa vérité." },
        { t: "La proposition est démonstrative, le problème dialectique.", pourquoi: "Il y a des propositions démonstratives et des propositions dialectiques ; le problème est le point d'arrivée dans tous les cas." },
      ],
    },
    {
      id: "d5",
      niveau: 1,
      notions: ["instruments"],
      type: "nombre",
      question: "Combien Aristote compte-t-il d'instruments grâce auxquels on abonde en raisonnements (Topiques I, 13) ?",
      reponse: 4,
      pourquoi: "Les quatre : se procurer des propositions, distinguer les sens d'un terme, trouver les différences, examiner le semblable.",
    },
    {
      id: "d6",
      niveau: 1,
      notions: ["raisonnement"],
      type: "vraifaux",
      affirmation: "Le mot grec sullogismos désigne uniquement le syllogisme catégorique à trois termes.",
      juste: false,
      pourquoi: "Il désigne tout discours dans lequel, certaines choses étant posées, autre chose en résulte nécessairement. Le syllogisme catégorique n'en est qu'une espèce.",
    },
    {
      id: "d7",
      niveau: 2,
      notions: ["exercice"],
      type: "qcm",
      question: "Laquelle de ces fonctions n'est pas l'une des trois utilités de la dialectique indiquées en Topiques I, 2 ?",
      options: [
        { t: "Démontrer les principes propres d'une science.", juste: true, pourquoi: "Aristote dit au contraire que les principes premiers ne se démontrent pas à partir des principes propres : on en parle à partir des endoxes." },
        { t: "L'exercice.", pourquoi: "C'est la première utilité." },
        { t: "Les entretiens.", pourquoi: "C'est la deuxième : discuter avec les gens à partir de leurs propres opinions." },
      ],
    },
    {
      id: "d9",
      niveau: 2,
      notions: ["homonymie"],
      type: "qcm",
      question: "« Animal » se dit de l'homme et de son portrait peint. Comment Aristote nomme-t-il ce rapport entre les deux choses ?",
      options: [
        { t: "Homonymes : même nom, définition de l'essence différente.", juste: true, pourquoi: "C'est l'exemple des Catégories : l'être animal n'est pas la même chose pour l'homme et pour sa figure." },
        { t: "Synonymes : même nom, même définition.", pourquoi: "La définition n'est pas la même ; ce serait le cas de l'homme et du bœuf, tous deux animaux." },
        { t: "Paronymes : l'un tire son nom de l'autre par dérivation.", pourquoi: "« Grammairien » vient de « grammaire » ; ce n'est pas le cas ici." },
      ],
    },
    {
      id: "d10",
      niveau: 2,
      notions: ["endoxe-niveaux"],
      type: "vraifaux",
      affirmation: "Un énoncé endoxal relativement à un interlocuteur est un énoncé que tous admettent.",
      juste: false,
      pourquoi: "L'endoxe relatif est celui qu'admet tel interlocuteur déterminé ; l'endoxe absolu est celui que tous, la plupart ou les sages admettent.",
    },
    {
      id: "d11",
      niveau: 2,
      notions: ["science", "proposition"],
      type: "qcm",
      question: "Quelle différence y a-t-il entre la proposition démonstrative et la proposition dialectique ?",
      options: [
        { t: "La démonstrative prend déterminément l'un des membres de la contradiction, la dialectique est une demande ouverte aux deux.", juste: true, pourquoi: "Le démonstrateur sait quel membre est vrai ; le dialecticien doit demander l'accord, car son énoncé n'est qu'endoxal." },
        { t: "La démonstrative est une question, la dialectique une affirmation.", pourquoi: "C'est l'inverse : la dialectique est la demande." },
        { t: "Il n'y en a aucune : la forme est la même.", pourquoi: "Le raisonnement a la même forme, mais la manière d'obtenir la prémisse diffère." },
      ],
    },
    {
      id: "d13",
      niveau: 2,
      notions: ["probleme", "proposition"],
      type: "qcm",
      question: "Parmi ces demandes, laquelle exprime un problème, au sens d'Aristote (Topiques I, 4) ?",
      options: [
        { t: "« Animal terrestre bipède est-il ou non la définition de l'homme ? »", juste: true, pourquoi: "La demande laisse ouvertes les deux contradictoires : c'est la forme du problème." },
        { t: "« Animal terrestre bipède est-il la définition de l'homme ? »", pourquoi: "C'est la forme de la proposition, qui attend un accord sur un énoncé précis." },
        { t: "« Qu'est-ce que l'homme ? »", pourquoi: "Ce n'est pas une demande dialectique : elle n'offre pas le choix d'une partie de la contradiction." },
      ],
    },
    {
      id: "d14",
      niveau: 2,
      notions: ["rhetorique"],
      type: "vraifaux",
      affirmation: "Aristote appelle la rhétorique l'antistrophe de la dialectique.",
      juste: true,
      pourquoi: "C'est la première phrase de la Rhétorique : elle est le répondant de la dialectique, qui lui est liée par sa matière et par sa puissance de fournir des raisonnements.",
    },
    {
      id: "d37",
      niveau: 2,
      notions: ["puissance-art"],
      type: "qcm",
      question: "Que l'art ajoute-t-il, selon Aristote, à la chance et à la coutume dans l'œuvre dialectique ?",
      options: [
        { t: "La connaissance de la cause : l'intelligence devient guide de l'œuvre.", juste: true, pourquoi: "Chance, coutume et art peuvent produire la même œuvre ; seul l'art le fait en connaissant pourquoi (Rhétorique I, 1)." },
        { t: "Une œuvre toujours infaillible.", pourquoi: "L'art peut manquer son but : le médecin ne guérit pas toujours." },
        { t: "Une œuvre différente.", pourquoi: "L'œuvre est la même ; c'est la cause qui change." },
      ],
    },
    {
      id: "d39",
      niveau: 2,
      notions: ["def-dialectique"],
      type: "vraifaux",
      affirmation: "Selon les Topiques, la différence entre raisonnement démonstratif, dialectique et éristique tient à la forme du raisonnement.",
      juste: false,
      pourquoi: "La forme est la même ; la différence tient à la matière des prémisses : vraies et premières, endoxales, ou seulement apparemment endoxales.",
    },
    {
      id: "d40",
      niveau: 2,
      notions: ["raisonnement"],
      type: "vraifaux",
      affirmation: "Pour Aristote, toute démonstration est un raisonnement, mais tout raisonnement n'est pas une démonstration.",
      juste: true,
      pourquoi: "La démonstration est une espèce du raisonnement : même structure, mais prémisses vraies et premières (Premiers Analytiques I, 4).",
    },
    {
      id: "d48",
      niveau: 2,
      notions: ["exercice"],
      type: "vraifaux",
      affirmation: "Selon Aristote, la dialectique, étant investigatrice, ouvre la voie vers les principes de toutes les méthodes.",
      juste: true,
      pourquoi: "C'est la justification de la troisième utilité (Topiques I, 2, 101b2-4) : on ne peut rien dire des principes premiers à partir des principes propres, puisqu'ils sont premiers ; on en parle à partir des endoxes.",
    },
    {
      id: "d15",
      niveau: 3,
      notions: ["genres-problemes", "predicables"],
      type: "qcm",
      question: "Dans la classification de Pelletier, de quelle sorte de problème relève « Animal est-il le genre de l'homme ? »",
      options: [
        { t: "Un problème rationnel : il porte sur la modalité d'attribution.", juste: true, pourquoi: "On y demande de quelle manière (ici comme genre) l'attribut appartient au sujet." },
        { t: "Un problème naturel.", pourquoi: "Un problème naturel demande si un attribut convient à un sujet, sans viser la manière dont il lui convient." },
        { t: "Un problème moral.", pourquoi: "Un problème moral a pour attribut le bien et vise une décision d'agir." },
      ],
    },
    {
      id: "d16",
      niveau: 3,
      notions: ["genres-problemes"],
      type: "qcm",
      question: "« Le plaisir est-il à choisir ? » est, dans la division d'Aristote reprise par Pelletier, un problème :",
      options: [
        { t: "Moral (éthique) : il porte sur le choix et l'évitement, donc sur l'action.", juste: true, pourquoi: "Aristote donne précisément l'exemple du plaisir à choisir ou non pour un problème tendant au choix." },
        { t: "Rationnel (logique) : il s'agit de la teneur d'un attribut.", pourquoi: "On ne demande pas de quelle manière un attribut appartient à un sujet." },
        { t: "Naturel (physique) : il s'agit de connaître une nature.", pourquoi: "Le but n'est pas de connaître, mais de choisir ou d'éviter." },
      ],
    },
    {
      id: "d17",
      niveau: 3,
      notions: ["predicables"],
      type: "qcm",
      question: "« Capable de rire » se dit de tout homme et seulement des hommes, sans dire ce qu'est l'homme. Quel prédicable est-ce ?",
      options: [
        { t: "Un propre.", juste: true, pourquoi: "Il est réciproque avec le sujet (il se dit de tout ce dont « homme » se dit, et inversement) sans exprimer l'essence." },
        { t: "Une définition.", pourquoi: "La définition est réciproque aussi, mais elle exprime l'essence ; « capable de rire » ne dit pas ce qu'est l'homme." },
        { t: "Un accident.", pourquoi: "Un accident n'est pas réciproque : il pourrait appartenir ou non au sujet." },
      ],
    },
    {
      id: "d18",
      niveau: 3,
      notions: ["predicables"],
      type: "vraifaux",
      affirmation: "Dans les Topiques, Aristote compte la différence spécifique comme un cinquième prédicable distinct.",
      juste: false,
      pourquoi: "Il la range avec le genre (formule initiale à trois membres : propre, genre, accident, la définition étant un propre qui exprime l'essence). C'est Porphyre qui lui donnera une place à part dans les cinq voix.",
    },
    {
      id: "d19",
      niveau: 3,
      notions: ["endoxe-voisins"],
      type: "qcm",
      question: "Quelle est la différence entre l'endoxon et le pithanon ?",
      options: [
        { t: "L'endoxon est ce qui est admis (tous, plupart, sages) ; le pithanon, ce qui est capable de persuader un auditoire.", juste: true, pourquoi: "L'un se définit par un fait d'adhésion et sert la dialectique ; l'autre par son effet persuasif, ce qui est le terrain de la rhétorique." },
        { t: "Ce sont deux mots pour la même chose.", pourquoi: "Ils ont des angles différents : le premier porte sur la prémisse admise, le second sur l'effet sur l'auditeur." },
        { t: "L'endoxon est une démonstration, le pithanon une opinion.", pourquoi: "Ni l'un ni l'autre n'est une démonstration." },
      ],
    },
    {
      id: "d20",
      niveau: 3,
      notions: ["docens-utens"],
      type: "qcm",
      question: "Que désigne la distinction scolastique entre dialectica docens et dialectica utens ?",
      options: [
        { t: "La théorie des relations logiques d'un côté, leur usage dans une matière particulière de l'autre.", juste: true, pourquoi: "La première est une science ; la seconde ne donne que des conclusions probables, dans chaque matière." },
        { t: "La dialectique du maître et celle du disciple.", pourquoi: "Le mot docens (enseignante) ne désigne pas un rôle de personne, mais la théorie." },
        { t: "La dialectique de Platon et celle d'Aristote.", pourquoi: "C'est une distinction scolastique entre théorie et usage, non entre deux auteurs." },
      ],
    },
    {
      id: "d21",
      niveau: 3,
      notions: ["histoire-mot"],
      type: "vraifaux",
      affirmation: "La triade « thèse, antithèse, synthèse » est la formulation habituelle de Hegel pour sa dialectique.",
      juste: false,
      pourquoi: "Hegel parle plutôt d'abstrait, de négatif et de concret ; la triade vient de Fichte et fut popularisée à propos de Hegel par Chalybäus.",
    },
    {
      id: "d22",
      niveau: 3,
      notions: ["refutation"],
      type: "syllogisme",
      syllogisme: refutation,
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
      consigne: "On veut réfuter la position « toute colère est une vertu ». Voici la voie directe : aucune passion aveugle n'est une vertu ; quelque colère est une passion aveugle ; donc quelque colère n'est pas une vertu.",
    },
    {
      id: "d41",
      niveau: 3,
      notions: ["endoxe-voisins"],
      type: "vraifaux",
      affirmation: "La probabilité des mathématiciens du XVIIe siècle est ce que les traducteurs latins appelaient probabile.",
      juste: false,
      pourquoi: "Le probabile latin rend à peu près endoxon : ce qui mérite d'être approuvé. La probabilité moderne est un nombre entre 0 et 1.",
    },
    {
      id: "d42",
      niveau: 3,
      notions: ["rhetorique"],
      type: "qcm",
      question: "Qu'ont en commun la dialectique et la rhétorique selon Aristote ?",
      options: [
        { t: "Ce sont des puissances de fournir des raisonnements, non des sciences d'un objet déterminé.", juste: true, pourquoi: "Rhétorique I, 2 : elles portent sur tout et peuvent conclure les contraires." },
        { t: "Elles s'adressent toutes deux à une assemblée.", pourquoi: "Seule la rhétorique parle devant un auditoire ; la dialectique procède par demandes et réponses." },
        { t: "Elles partent toutes deux de principes premiers.", pourquoi: "Elles partent de matières endoxales ou vraisemblables." },
      ],
    },
    {
      id: "d43",
      niveau: 3,
      notions: ["sophistique"],
      type: "qcm",
      question: "Que fait le pseudographe ?",
      options: [
        { t: "Il imite le savant d'un genre déterminé, par de fausses figures ou définitions.", juste: true, pourquoi: "Il est au géomètre ce que le chicanier est au dialecticien." },
        { t: "Il applique à tous les sujets les principes communs pour paralogiser.", pourquoi: "C'est le chicanier (éristique), non le pseudographe." },
        { t: "Il enseigne la dialectique aux débutants.", pourquoi: "Ce n'est pas son rôle." },
      ],
    },
    {
      id: "d44",
      niveau: 3,
      notions: ["docens-utens"],
      type: "vraifaux",
      affirmation: "Selon Thomas d'Aquin, la dialectique docens est une science, la dialectique utens n'en est pas une.",
      juste: true,
      pourquoi: "La première est la science des relations logiques ; la seconde les applique à une matière et ne donne que des conclusions probables.",
    },
    {
      id: "d46",
      niveau: 3,
      notions: ["def-dialectique", "endoxe-fonde"],
      type: "qcm",
      question: "Dans l'argument d'Alexandre d'Aphrodise, pourquoi la dialectique raisonne-t-elle d'endoxes plutôt que de vrai ?",
      options: [
        { t: "Parce que ce qu'on propose au répondeur comprend des opposés (« l'âme est immortelle » et « l'âme n'est pas immortelle »), qui ne peuvent être tous vrais : on ne peut se fonder sur la vérité des énoncés proposés.", juste: true, pourquoi: "C'est le cœur de l'argument : le demandeur raisonne de ce qu'on lui concède, et ce qu'on propose n'est pas toujours vrai ; reste l'admis, l'endoxe." },
        { t: "Parce que les endoxes sont toujours vrais.", pourquoi: "Un endoxe peut être faux ; il se définit par l'adhésion, non par la vérité." },
        { t: "Parce qu'un raisonnement valide ne peut jamais avoir de conclusion vraie.", pourquoi: "Un raisonnement valide à prémisses vraies a une conclusion vraie ; la validité n'est pas en cause." },
        { t: "Parce que le demandeur ignore toujours la conclusion qu'il vise.", pourquoi: "Il la connaît : c'est l'opposée de la position. L'argument porte sur la matière des prémisses." },
      ],
    },
    {
      id: "d49",
      niveau: 3,
      notions: ["exercice", "science"],
      type: "qcm",
      question: "Que veut dire Thomas d'Aquin quand il écrit que la dialectique « sistitur in inquisitione » ?",
      options: [
        { t: "Qu'elle demande ses principes : elle peut tout examiner et reste toujours en enquête.", juste: true, pourquoi: "Faute d'évidence directe, elle doit demander ; elle ne sort donc jamais de l'enquête." },
        { t: "Qu'elle s'arrête dès qu'elle a démontré ses principes.", pourquoi: "Elle ne démontre pas ses principes : elle les demande." },
        { t: "Qu'elle ne s'occupe que de ce que les sciences ont établi.", pourquoi: "Au contraire, elle peut remettre en question ce qui paraît le plus assuré." },
        { t: "Qu'elle est la science des principes propres de chaque genre.", pourquoi: "Elle ne porte sur aucun genre déterminé et ne part d'aucun principe propre." },
      ],
    },
    {
      id: "d23",
      niveau: 4,
      notions: ["reduction"],
      type: "syllogisme",
      syllogisme: reduction,
      pointDeVue: "booleen",
      demande: ["figure", "mode", "validite", "nom"],
      consigne: "Voie indirecte contre la même position : on la prend pour prémisse. Toute colère est une vertu ; aucune passion aveugle n'est une vertu ; donc aucune passion aveugle n'est une colère. La conséquence contredit un fait admis : la position est réduite.",
    },
    {
      id: "d25",
      niveau: 4,
      notions: ["reduction", "refutation"],
      type: "qcm",
      question: "Quand le dialecticien a-t-il intérêt à réduire à l'impossible plutôt qu'à réfuter directement ?",
      options: [
        { t: "Quand il craint que le répondeur refuse l'une des prémisses de la réfutation, mais pense qu'il n'osera pas soutenir la contradictoire de ce qu'il en tire.", juste: true, pourquoi: "Le choix est stratégique : la même matière se prête aux deux voies, et l'on choisit celle que le répondeur laissera passer." },
        { t: "Quand il veut démontrer une vérité nécessaire.", pourquoi: "Ce n'est pas le critère : la forme (directe ou indirecte) peut recevoir une matière nécessaire ou endoxale." },
        { t: "Toujours : Aristote proscrit la voie directe.", pourquoi: "Au contraire, il recommande en dialogue de préférer le raisonnement direct à la réduction." },
      ],
    },
    {
      id: "d27",
      niveau: 4,
      notions: ["sophistique"],
      type: "qcm",
      question: "Qu'est-ce qui distingue le sophiste du chicanier (éristique) selon la lecture de Viano reprise par Pelletier ?",
      options: [
        { t: "La fin : le sophiste feint la sagesse pour la réputation et le profit ; le chicanier feint la victoire.", juste: true, pourquoi: "Les moyens sont les mêmes ; c'est un critère par la fin visée, non par la forme de l'argument." },
        { t: "La forme de l'argument : le sophiste raisonne valablement, le chicanier non.", pourquoi: "Ce n'est pas un critère de forme." },
        { t: "La matière : le sophiste part de principes propres d'un genre, le chicanier d'endoxes.", pourquoi: "C'est la distinction du pseudographe, qui imite le savant d'un genre déterminé." },
      ],
    },
    {
      id: "d28",
      niveau: 4,
      notions: ["etres-raison", "science"],
      type: "qcm",
      question: "Pourquoi, d'après Thomas d'Aquin et Pelletier, le dialecticien peut-il traiter de tout sans être savant en rien ?",
      options: [
        { t: "Parce que genre, espèce, contraire, définition… sont des êtres de raison, que tout ce qui est connu possède.", juste: true, pourquoi: "Il regarde les choses par ce qu'elles ont de commun d'être connues, sans accès à leur nature propre : d'où l'universalité, payée en certitude." },
        { t: "Parce qu'il ne sait rien et peut donc tout demander.", pourquoi: "Aristote dit que l'homme formé juge bien de tout : ce n'est pas une ignorance." },
        { t: "Parce qu'il a une science de tous les genres.", pourquoi: "La dialectique n'est la science d'aucun genre." },
      ],
    },
    {
      id: "d29",
      niveau: 4,
      notions: ["endoxe-niveaux"],
      type: "qcm",
      question: "Sur une question de médecine très spécialisée, personne n'a d'avis, mais tous les médecins diraient oui si on le leur demandait. L'énoncé est :",
      options: [
        { t: "Endoxal en puissance : les experts l'admettraient si on le leur proposait.", juste: true, pourquoi: "Aristote admet que la proposition dialectique inclut l'opinion des arts et des sciences constitués ; Pelletier nomme cela l'endoxe en puissance." },
        { t: "Endoxal en acte : tous l'affirment effectivement.", pourquoi: "Personne ne l'affirme effectivement : il n'y a pas d'adhésion de fait." },
        { t: "Non endoxal : seuls les sages sont consultés.", pourquoi: "Les opinions des experts d'un art comptent pour les questions de cet art." },
      ],
    },
    {
      id: "d30",
      niveau: 4,
      notions: ["etres-raison"],
      type: "vraifaux",
      affirmation: "Pour Aristote, l'opinion est l'appréhension d'une proposition immédiate qui n'est pas nécessaire ; une même vérité nécessaire peut être objet de science pour l'un et d'opinion pour l'autre.",
      juste: true,
      pourquoi: "Seconds Analytiques I, 33 : l'opinion porte sur le non-nécessaire ; mais une proposition nécessaire reçue comme telle est objet de science, reçue comme non nécessaire est objet d'opinion.",
    },
    {
      id: "d47",
      niveau: 4,
      notions: ["def-dialectique", "endoxe-fonde"],
      type: "vraifaux",
      affirmation: "Un raisonnement valide ne peut avoir une conclusion vraie que si toutes ses prémisses sont vraies.",
      juste: false,
      pourquoi: "La validité garantit seulement que des prémisses vraies donnent une conclusion vraie. D'un faux, du vrai peut suivre : « tout homme est un poisson ; tout poisson est mortel ; donc tout homme est mortel » est un Barbara dont les prémisses sont fausses et la conclusion vraie. L'argument d'Alexandre n'affirme pas le contraire : il note qu'on ne peut tabler sur la vérité de prémisses qui comprennent des contradictoires.",
    },
    {
      id: "d31",
      niveau: 5,
      notions: ["instruments", "homonymie"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces affirmations sur les instruments et l'homonymie sont justes ?",
      options: [
        { t: "Pour trouver des homonymes, on peut regarder si un terme a plusieurs contraires.", juste: true, pourquoi: "L'exemple d'Aristote est « aigu », qui a pour contraire le grave (son) et l'émoussé (corps)." },
        { t: "L'homonymie d'Aristote est un rapport entre des choses de même nom et de définitions différentes.", juste: true, pourquoi: "Le mot n'est homonyme que dérivativement." },
        { t: "Les quatre instruments sont les quatre prédicables.", pourquoi: "Les deux listes sont sans rapport : les prédicables sont des manières d'attribuer." },
        { t: "Pour Aristote, l'homonymie est l'ambiguïté suspecte d'un mot (l'équivoque).", pourquoi: "L'équivoque suggère un piège ; l'homonymie aristotélicienne est un rapport neutre entre des choses." },
      ],
    },
    {
      id: "d33",
      niveau: 5,
      notions: ["homonymie"],
      type: "qcm",
      question: "« Courageux » vient de « courage » par une variation de forme. Dans le vocabulaire des Catégories, ces deux termes sont :",
      options: [
        { t: "Paronymes.", juste: true, pourquoi: "Le paronyme tire son nom d'un autre par une inflexion (ptôsis)." },
        { t: "Homonymes.", pourquoi: "Les homonymes ont le même nom et des définitions différentes ; ici les noms sont différents." },
        { t: "Synonymes.", pourquoi: "Les synonymes ont le même nom et la même définition." },
      ],
    },
    {
      id: "d34",
      niveau: 5,
      notions: ["reduction", "refutation"],
      type: "nombre",
      question: "Dans la triade T (toute colère est une vertu), E (aucune passion aveugle n'est une vertu), I (quelque colère est une passion aveugle), combien de syllogismes obtient-on en prenant deux de ces énoncés pour prémisses et en concluant la négation du troisième ?",
      reponse: 3,
      pourquoi: "Il y a trois paires (E et I contre T ; T et E contre I ; T et I contre E), et chacune donne un syllogisme valide : Ferio, Camestres et Datisi.",
    },
    {
      id: "d36",
      niveau: 5,
      notions: ["histoire-mot"],
      type: "qcm",
      plusieurs: true,
      question: "Lesquelles de ces associations entre un auteur et la dialectique sont justes ?",
      options: [
        { t: "Kant : la dialectique est la logique de l'apparence.", juste: true, pourquoi: "C'est le sens de la « dialectique transcendantale », qui critique l'usage de la raison au-delà de l'expérience." },
        { t: "Moyen Âge : « dialectique » désigne souvent la logique entière.", juste: true, pourquoi: "Les manuels latins s'appellent Dialectica ; la dialectique y est l'un des arts du trivium." },
        { t: "Aristote : la contradiction est le moteur de l'être.", pourquoi: "C'est l'idée de Hegel et de Marx ; chez Aristote, la contradiction est un outil de test d'une thèse." },
        { t: "Platon : la dialectique se fait en monologue, sans questions ni réponses.", pourquoi: "Pour Platon, elle passe par la demande et la réponse." },
      ],
    },
  ],
};
