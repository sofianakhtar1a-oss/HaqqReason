import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const sagesseVertus: Chapitre = {
  id: "sagesse-vertus",
  titre: "Bonheur, sagesse et vertus",
  resume:
    "Éthique antique (Socrate, Aristote, Épicure, stoïciens), vertus cardinales, vie bonne contre vie morale, sagesse et sainteté, visée éthique de Ricœur, souci d'autrui.",
  notions: [
    { id: "eudemonisme", nom: "Eudémonisme : le bonheur comme accomplissement (eudaimonia)" },
    { id: "callicles", nom: "Socrate contre Calliclès : l'agréable et le bien, vie ordonnée et vie déréglée" },
    { id: "vertu-aristote", nom: "Aristote : la vertu, disposition acquise par l'habitude, et le juste milieu" },
    { id: "phronesis", nom: "Phronèsis, sophia, akrasia et enkrateia" },
    { id: "vertus-contemporaine", nom: "L'éthique des vertus contemporaine et ses objections" },
    { id: "epicure", nom: "Épicure : plaisir, désirs, ataraxie et vertus" },
    { id: "stoicisme", nom: "Les stoïciens : ce qui dépend de nous, indifférents, apatheia ; Pyrrhon" },
    { id: "sagesse", nom: "La sagesse : sophia, ḥikma, art de vivre, éducation et instruction" },
    { id: "vertus-cardinales", nom: "Les sept vertus : cardinales et théologales" },
    { id: "scheler", nom: "Valeurs et hiérarchie de Scheler ; énoncés axiologiques et déontiques" },
    { id: "juste", nom: "Hommes et saints : le juste existe-t-il ? Soupçon, syndérèse, supererogation, perfection et amissibilité" },
    { id: "vie-bonne-morale", nom: "Vie bonne et vie morale ; sagesse et dignité (Kant)" },
    { id: "ricoeur", nom: "Ricœur : estime de soi, sollicitude, justice" },
    { id: "autrui", nom: "L'autre : amitié, attention, fraternité, altruisme" },
  ],
  sections: [
    {
      id: "socrate-callicles",
      titre: "Socrate contre Calliclès : vie ordonnée et vie déréglée",
      blocs: [
        {
          b: "p",
          t: "Le premier chapitre du domaine a posé la question de Platon, « comment faut-il vivre ? » (voir le chapitre « Qu'est-ce que la philosophie morale ? »). Les Anciens y répondent par une enquête sur le **bonheur** : quelle est la fin dernière de la vie humaine, et quelles dispositions de l'âme y conduisent ? Ce chapitre suit leurs réponses, de Socrate aux stoïciens, puis ce qu'en retiennent les modernes et les contemporains, jusqu'à la question de l'autre.",
        },
        {
          b: "def",
          titre: "eudémonisme et eudaimonia",
          t: [
            "L'**eudémonisme** est la famille de théories morales qui prennent pour fin de l'existence le bonheur, au sens d'**eudaimonia** (εὐδαιμονία) : étymologiquement, l'état de celui qui a un bon *daimōn*, un bon génie ; en pratique, une vie réussie, accomplie, qui « va bien ». Le mot ne désigne pas un état d'humeur passager.",
            "Les éthiques antiques sont presque toutes eudémonistes. Elles diffèrent sur ce en quoi consiste l'*eudaimonia* (la vertu seule, le plaisir stable, l'activité de la raison) et sur le rôle des vertus : constituants du bonheur, ou moyens d'y parvenir.",
          ],
        },
        {
          b: "piege",
          titre: "Eudaimonia n'est pas « se sentir heureux »",
          t: "Traduire par « bonheur » fait entendre un sentiment. Aristote parle d'une activité de toute une vie (*Éthique à Nicomaque*, I, 7 et 9) : on ne dirait pas d'un enfant, ni d'un homme heureux deux jours puis ruiné, qu'il a atteint l'*eudaimonia*. D'où les traductions « épanouissement », « vie florissante ». Un plaisir peut être éprouvé sans qu'on ait bien vécu.",
        },
        {
          b: "p",
          t: "Le plus ancien grand affrontement sur ce point oppose, dans le *Gorgias* de Platon, Socrate à Calliclès. Calliclès est un ambitieux athénien, dont l'histoire ne sait rien par ailleurs ; après Gorgias le rhéteur et son disciple Polos, il défend la thèse la plus radicale : le bonheur est la jouissance sans frein de qui en a la force.",
        },
        { b: "h", t: "La thèse de Calliclès : la nature contre la loi" },
        {
          b: "p",
          t: "Calliclès oppose la **nature** (*physis*) à la **loi** (*nomos*). Selon lui (*Gorgias*, 482c-486d), les lois sont faites par la multitude des faibles pour brider les forts ; la nature, elle, montre que le meilleur doit avoir plus que les autres. Vivre bien (491e-492c), c'est laisser ses désirs grandir le plus possible et avoir, par le courage et l'intelligence, de quoi les satisfaire. La tempérance et la justice sont des conventions de gens sans force, la vertu est la jouissance. C'est la thèse que Thrasymaque annonce dans la *République* (I) et que Glaucon reprend avec l'anneau de Gygès (voir le chapitre « Qu'est-ce que la philosophie morale ? »).",
        },
        {
          b: "p",
          t: "Calliclès tient donc **deux thèses** que Socrate sépare : (1) le bien est l'agréable (hédonisme) ; (2) le fort a le droit d'avoir plus (volonté de puissance avant la lettre). La réfutation vise surtout la première, puis l'ordre de l'âme.",
        },
        { b: "h", t: "Les trois réponses de Socrate" },
        {
          b: "cartes",
          items: [
            { titre: "1. Les jarres percées (492d-494b)", t: "Socrate oppose deux hommes : l'un a des jarres pleines (il est mesuré, il se suffit, il ne désire plus rien), l'autre des jarres percées qu'il doit remplir sans cesse. Calliclès choisit la seconde vie : le plaisir est dans le remplissage, il faut donc désirer toujours. Socrate la pousse jusqu'à une vie de pluvier, qui mange et évacue sans arrêt : un désir insatiable est un mal sans fin, non un bien." },
            { titre: "2. Le plaisir n'est pas le bien (495c-499b)", t: "Le lâche et le brave se réjouissent tous deux, parfois le lâche davantage : l'agréable ne mesure donc pas la valeur. Pressé, Calliclès concède qu'il y a des plaisirs meilleurs et des plaisirs pires : ce qui les distingue n'est pas le plaisir mais le bien. On fait l'agréable en vue du bien, non l'inverse." },
            { titre: "3. L'ordre de l'âme (503d-508a)", t: "Une chose est bonne par l'ordre (*kosmos*, *taxis*) propre à sa nature, comme un navire ou un corps bien disposés. L'âme bien ordonnée est tempérante et juste, donc heureuse ; l'âme déréglée est malheureuse. Socrate ajoute que l'égalité géométrique gouverne le ciel et la terre, et que Calliclès, négligeant la géométrie, se trompe sur la mesure." },
          ],
        },
        {
          b: "p",
          t: "Reconstruisons l'argument d'ensemble, que le dialogue développe en plusieurs endroits.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le bien se réduisait à l'agréable, tout plaisir serait bon et toute douleur mauvaise.",
            "Or le lâche et le courageux éprouvent du plaisir, et il y a des plaisirs honteux ; Calliclès lui-même admet des plaisirs meilleurs et pires.",
            "Donc le bien n'est pas l'agréable : on choisit l'agréable en vue du bien, non le bien en vue de l'agréable (distinction de l'art qui vise le bien, comme la médecine, et de la routine qui flatte, comme la pâtisserie, 464b-466a et 500a-501c).",
            "Une âme est bonne par l'ordre qu'elle a : l'âme ordonnée est tempérante et juste.",
            "Celui qui est tempérant et juste vit bien, donc est heureux ; l'injuste est malheureux.",
            "Commettre l'injustice est un plus grand mal que la subir, et l'injuste qui échappe à la peine est plus malheureux que celui qui la paie, car la peine guérit l'âme comme le médecin le corps (476a-479e).",
          ],
        },
        {
          b: "p",
          t: "**Conclusion** : la vie déréglée est à fuir, parce que l'accomplissement de l'âme demande tempérance et justice, et non parce que la société l'exige. Le chapitre « Qu'est-ce que la philosophie morale ? » a déjà évoqué le même défi sous la forme de l'anneau de Gygès ; la *République* (IV et IX) y répond plus longuement par la structure de l'âme.",
        },
        {
          b: "rem",
          titre: "La peine comme remède",
          t: "La sixième prémisse porte une idée d'allure paradoxale : il faut être puni quand on a fait le mal. Pour Socrate, la peine n'est ni une vengeance ni seulement une dissuasion : elle est un traitement qui ôte à l'âme son injustice, pire maladie. Cette conception médicinale du châtiment a été souvent reprise ; l'idée que la sanction et le repentir purifient se retrouve dans la tradition islamique, dont le chapitre « Obligation et pouvoir ; rétribution » étudie la théorie de la rétribution.",
        },
        { b: "h", t: "Objection : Calliclès a-t-il vraiment été réfuté ?" },
        {
          b: "p",
          t: "Il faut donner à Calliclès sa meilleure défense. Premièrement, l'argument de Socrate avance par des concessions arrachées à son interlocuteur : un lecteur qui n'a pas fait ces concessions n'est pas contraint. Deuxièmement, la prémisse 4 (le bien d'une chose est son ordre) est précisément ce qu'un partisan de la nature contre la loi refuse : pourquoi l'ordre serait-il le bien de l'âme ? Troisièmement, à partir de 505c, Calliclès cesse de répondre et Socrate poursuit seul : le dialogue ne montre pas que le fort a changé d'avis. Enfin, l'image du tonneau n'est qu'une image : elle suggère que le désir illimité ne peut pas être satisfait, elle ne le démontre pas.",
        },
        {
          b: "p",
          t: "Socrate dispose de réponses plus solides ailleurs : dans la *République* (IX), il compare les plaisirs des trois parties de l'âme et soutient que le juge compétent, qui a l'expérience des trois vies, préfère la vie philosophique ; il montre aussi que la domination sans règle rend le tyran esclave de ses désirs. Nietzsche, qui admirait Calliclès contre Socrate, y a vu au contraire une décadence : voir « Qu'est-ce que la philosophie morale ? », section sur les immoralistes.",
        },
        {
          b: "histoire",
          titre: "Platon, Socrate et le Gorgias",
          t: "Socrate (469-399 av. J.-C.) n'a rien écrit ; nous le connaissons par Platon (v. 428-348) et Xénophon. Le *Gorgias* est un dialogue de Platon, de la période dite de transition, où le Socrate historique et la pensée de Platon se rejoignent encore. Le débat porte sur la rhétorique, mais s'élargit vite à la question du bonheur.",
        },
        { b: "h", t: "Le bon, le beau et l'agréable (Kant)" },
        {
          b: "p",
          t: "Si le bien n'est pas l'agréable, que sont-ils l'un pour l'autre ? Kant distingue trois sortes de satisfaction (*Critique de la faculté de juger*, 1790, § 3 à 5). Un auteur, Chamfort, a proposé une morale minimale du plaisir : « Jouis et fais jouir, sans faire de mal ni à toi ni à personne, voilà, je crois, toute la morale » (*Maximes et pensées*). Quelle part de la morale ce programme couvre-t-il ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'agréable", t: "Ce qui fait plaisir aux sens ; la satisfaction est liée à un intérêt, à un besoin. Elle vaut pour les animaux comme pour l'homme (le chat aime le lait)." },
            { titre: "Le beau", t: "Ce qui plaît simplement dans le jugement qui le contemple, sans intérêt ni concept : satisfaction désintéressée et libre. Elle vaut pour l'homme, être à la fois animal et raisonnable." },
            { titre: "Le bon", t: "Ce qu'on estime et approuve par un concept : il a une valeur objective, et vaut pour tout être raisonnable. Le bon peut être utile (bon pour quelque chose) ou bon en soi (bon par lui-même)." },
          ],
        },
        {
          b: "p",
          t: "Cette grille éclaire l'affrontement avec Calliclès : celui-ci confond la première satisfaction avec la troisième. La maxime de Chamfort, elle, s'attache à la première en la bornant par une règle de non-nuisance, dont John Stuart Mill fera un principe politique (*De la liberté*, 1859) : elle dit ce qu'on n'a pas le droit de faire, non ce qu'on doit être ni ce qui rend une vie bonne.",
        },
        {
          b: "retenir",
          t: [
            "L'eudémonisme prend pour fin l'*eudaimonia*, vie accomplie et non simple sentiment.",
            "Calliclès : la nature donne au fort le droit de jouir sans frein ; la tempérance est une convention de faibles.",
            "Socrate : l'agréable n'est pas le bien (le lâche se réjouit aussi), on fait l'agréable en vue du bien ; l'âme est heureuse par son ordre, tempérance et justice.",
            "Il vaut mieux subir l'injustice que la commettre ; la peine guérit l'âme.",
            "Kant : l'agréable, le beau, le bon sont trois satisfactions distinctes ; seul le bon vaut pour tout être raisonnable.",
          ],
        },
      ],
    },
    {
      id: "aristote",
      titre: "Aristote : vertu, habitude, phronèsis",
      blocs: [
        {
          b: "p",
          t: "Aristote (384-322 av. J.-C.) donne à l'eudémonisme sa forme classique dans l'*Éthique à Nicomaque* (désormais *EN*), recueil de cours édité sous le nom de son fils Nicomaque. Le but de l'ouvrage est pratique : on n'étudie pas la vertu pour savoir ce qu'elle est, mais pour devenir vertueux (*EN*, II, 2).",
        },
        { b: "h", t: "Le bonheur, fin complète" },
        {
          b: "def",
          titre: "fin complète et suffisante",
          t: "Aristote appelle **fin complète** (*teleion*) ce qu'on recherche toujours pour lui-même et jamais en vue d'autre chose ; il appelle **suffisant** (*autarkes*) ce qui, pris à part, rend la vie souhaitable et ne manque de rien (*EN*, I, 7). Le bonheur (*eudaimonia*) est la seule chose qui remplisse les deux conditions : l'honneur, le plaisir, l'intelligence sont choisis pour eux-mêmes, mais aussi en vue du bonheur ; on ne choisit pas le bonheur en vue d'autre chose.",
        },
        {
          b: "p",
          t: "Reste à dire en quoi il consiste. Aristote recourt à un argument dit « de la fonction » (*ergon*), reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le bien d'un être qui a une fonction propre (le flûtiste, le sculpteur, l'œil) consiste à bien accomplir cette fonction.",
            "La fonction propre de l'homme n'est ni la nutrition ni la sensation, qu'il partage avec les plantes et les animaux : c'est l'activité de l'âme selon la raison, ou non sans la raison.",
            "Bien accomplir une fonction, c'est l'accomplir selon la vertu qui lui est propre.",
            "Donc le bien de l'homme est une activité de l'âme conforme à la vertu, et, s'il y a plusieurs vertus, à la meilleure et à la plus achevée, dans une vie complète (*EN*, I, 7, 1098a16-18).",
          ],
        },
        {
          b: "rem",
          t: "L'argument est discuté : la prémisse 1 passe de la fonction (ce pour quoi un instrument est fait) à l'accomplissement d'un être qui n'a pas été fait pour quelque chose ; la prémisse 2 suppose que la raison seule distingue l'homme. Il faut lui joindre la thèse que le bonheur exige aussi des biens extérieurs, amis, santé, un peu de fortune (*EN*, I, 8), que les stoïciens refuseront.",
        },
        { b: "h", t: "La vertu : une disposition acquise par l'habitude" },
        {
          b: "def",
          titre: "vertu (aretē)",
          t: [
            "La **vertu** (*aretē*, « excellence ») est ce qui fait qu'une chose remplit bien sa fonction. Aristote distingue les vertus **intellectuelles** (sagesse, intelligence, phronèsis), qui naissent et croissent par l'enseignement, avec l'expérience et le temps, et les vertus **morales** (ou « du caractère », *êthikai*), qui sont le fruit de l'habitude : leur nom même vient de *éthos* (*EN*, II, 1).",
            "Sa définition de la vertu morale (*EN*, II, 6, 1106b36 sq.) : une **disposition** (*hexis*) acquise et stable, **concernant le choix** (*prohairesis*), consistant en un **milieu relatif à nous**, déterminé par la raison, telle que la déterminerait l'homme prudent.",
          ],
        },
        {
          b: "p",
          t: "Les vertus morales ne naissent donc ni *par* nature ni *contre* nature : nous avons la capacité de les recevoir et nous les achevons par l'habitude (*EN*, II, 1, 1103a14-b2). On devient juste en faisant des actes justes, tempérant en faisant des actes tempérants, comme on devient constructeur en construisant. Le législateur forme les citoyens en leur faisant prendre de bonnes habitudes : c'est la différence entre une bonne et une mauvaise cité.",
        },
        {
          b: "piege",
          titre: "Faire ce que fait le juste n'est pas être juste",
          t: "Aristote prévient l'objection du cercle (pour être juste, il faut avoir fait des actes justes ; pour faire des actes justes, il faut déjà être juste). Il répond qu'il y a deux manières de faire un acte juste : par hasard ou sous la direction d'autrui d'abord ; puis en le sachant, en le choisissant pour lui-même, d'une disposition ferme et inébranlable (*EN*, II, 4, 1105a28-33). C'est la seconde qui fait la vertu.",
        },
        {
          b: "rem",
          titre: "Habitude et mœurs de la cité",
          t: "Le premier chapitre du domaine a posé le rôle de l'habitude comme charnière entre la moralité individuelle et les mœurs de la société (voir « Qu'est-ce que la philosophie morale ? », section sur éthique et morale). Le cours d'Amet, citant Jaffro, en tire que la vertu est moins l'origine des normes que leur inscription chez l'individu : elle fait de la coutume du groupe un caractère personnel. La morale se réduit-elle à la coutume ? Descartes et Socrate (qui, dans le *Criton*, refuse de s'évader et accepte sa condamnation) conseillent d'obéir aux lois ; Montaigne objecte que les opinions d'un peuple ou d'un prince forment une « mer flottante » ; Rousseau répond que nulle part on ne tient pour un crime de garder sa foi, d'être clément ou généreux (*Émile*, IV) : un noyau de normes est partout le même. La thèse « la morale est coutume » est donc discutable ; la thèse « toute morale vit par des coutumes qui l'enseignent » est bien plus solide.",
        },
        { b: "h", t: "Le juste milieu" },
        {
          b: "def",
          titre: "juste milieu (mesotēs)",
          t: "Le **juste milieu** est, pour chaque passion ou action où l'on peut avoir trop ou trop peu, la mesure qu'établit la raison de l'homme prudent. Il n'est pas arithmétique mais **relatif à nous** : si dix mines de nourriture sont beaucoup et deux peu, l'entraîneur n'en prescrira pas six à chacun, car la ration d'un lutteur comme Milon n'est pas celle d'un débutant (*EN*, II, 6, 1106a36-b7).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Courage", t: "Entre la lâcheté (trop de crainte, trop peu d'audace) et la témérité (trop d'audace). Le courageux n'est pas sans peur : il craint ce qu'il faut, quand il faut, pour la fin qu'il faut (*EN*, III, 6-9)." },
            { titre: "Tempérance", t: "Entre l'intempérance (excès de plaisirs du toucher) et l'insensibilité, que les gens rencontrent rarement (*EN*, III, 10-12)." },
            { titre: "Libéralité", t: "Entre l'avarice et la prodigalité, relativement à l'argent donné et pris (*EN*, IV, 1)." },
            { titre: "Douceur", t: "Entre l'irascibilité et l'apathie devant l'offense (*EN*, IV, 5)." },
            { titre: "Véracité", t: "Entre la vantardise et l'ironie qui rabaisse ce qu'on est (*EN*, IV, 7)." },
          ],
        },
        {
          b: "piege",
          titre: "Le milieu n'est pas la médiocrité, et il n'y en a pas pour tout",
          t: "Selon l'essence et la définition, la vertu est un milieu ; selon l'excellence et le bien, elle est un sommet (*EN*, II, 6, 1107a6-8) : on n'est pas « moyennement » courageux. Et certaines actions et passions sont mauvaises en elles-mêmes, sans excès ni défaut possibles : l'adultère, le vol, le meurtre, la malveillance, l'impudence, l'envie (II, 6, 1107a8-17). On ne cherche pas un juste milieu du meurtre.",
        },
        {
          b: "p",
          t: "L'idée de mesure a un écho coranique. La communauté musulmane y est décrite comme une *umma wasaṭ*, une communauté du milieu (Coran 2:143), et le verset sur ceux qui ne sont ni prodigues ni avares donne une règle de conduite précise.",
        },
        {
          b: "def",
          titre: "ni prodigues ni avares",
          t: "وَٱلَّذِينَ إِذَآ أَنفَقُوا۟ لَمْ يُسْرِفُوا۟ وَلَمْ يَقْتُرُوا۟ وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا — « Ceux qui, lorsqu'ils dépensent, ne sont ni prodigues ni avares, mais se tiennent entre les deux » (Coran 25:67).",
        },
        {
          b: "histoire",
          titre: "Miskawayh et le milieu des vertus",
          t: "Le penseur persan Miskawayh (mort en 1030), dans le *Tahdhīb al-akhlāq* (« Le perfectionnement des caractères »), reprend la théorie aristotélicienne du milieu entre deux vices et la grande division platonicienne de l'âme : chaque vertu est un milieu entre un excès et un défaut. Al-Ghazālī (mort en 1111) transmet une doctrine voisine de l'équilibre (*iʿtidāl*) des facultés de l'âme dans l'*Iḥyāʾ ʿulūm al-dīn*. Pour la vertu comme perfection de l'âme et le rapport de la perfection à la prophétie chez Fakhr al-Dīn al-Rāzī, voir le chapitre « Rāzī perfectionniste : vertu, perfection et prophétie ».",
        },
        { b: "h", t: "Phronèsis et sophia" },
        {
          b: "def",
          titre: "phronèsis",
          t: "La **phronèsis** (« prudence », « sagesse pratique ») est la disposition vraie, accompagnée de raison, qui porte sur l'action dans les choses bonnes et mauvaises pour l'homme (*EN*, VI, 5, 1140b4-6). Elle délibère bien sur ce qui conduit à une fin bonne. Le **phronimos** (l'homme prudent) est la mesure du juste milieu : le bien est ce qu'il choisirait.",
        },
        {
          b: "def",
          titre: "sophia",
          t: "La **sophia** (« sagesse ») est, pour Aristote, la sagesse théorique : la plus exacte des sciences, mêlant intelligence des principes (*noûs*) et science de ce qui est le plus noble (*EN*, VI, 6-7). Elle porte sur l'éternel et le nécessaire, non sur ce qui peut être autrement. La phronèsis porte sur l'action, qui est contingente.",
        },
        {
          b: "p",
          t: "Le livre VI ajoute une thèse capitale, **l'unité de la vertu et de la prudence** (*EN*, VI, 13, 1144b30-1145a2) : on ne peut être pleinement vertueux sans phronèsis, ni prudent sans la vertu morale. La vertu morale donne la fin droite ; la phronèsis trouve les moyens. Aristote se démarque ainsi de Socrate, pour qui les vertus sont des formes de savoir (*phronēseis*).",
        },
        {
          b: "piege",
          titre: "Prudence et habileté",
          t: "Aristote distingue la phronèsis de la **habileté** (*deinotēs*), capacité de trouver les moyens d'une fin quelconque : l'habile qui sert une mauvaise fin est rusé, non prudent (*EN*, VI, 12, 1144a23-b1). On traduit *phronèsis* par « prudence » ou par « sagesse pratique » ; en français courant, « prudent » évoque la précaution, ce qu'elle n'est pas d'abord : la prudence aristotélicienne est l'art du bon discernement dans l'action.",
        },
        { b: "h", t: "Faiblesse de la volonté et maîtrise de soi" },
        {
          b: "p",
          t: "Socrate niait qu'on puisse agir contre son meilleur jugement : « nul ne fait le mal volontairement », parce que le mal est ignorance du bien (*Protagoras*, 352b-358d ; *Ménon*, 77b-78b). Si l'on sait ce qui est le meilleur, on le fait ; celui qui semble céder à la passion se trompe sur le calcul des plaisirs. Aristote (*EN*, VII) refuse ce paradoxe, qui contredit l'expérience.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'intempérant (akolastos)", t: "Il choisit le mal de propos délibéré, convaincu que sa conduite est bonne : il n'a pas de regret. C'est le plus mauvais, et le plus difficile à guérir." },
            { titre: "L'incontinent (akratēs)", t: "Il sait en général qu'il ne faut pas, mais la passion l'emporte au moment d'agir ; il agit contre ce qu'il a choisi, puis regrette. Faiblesse de la volonté, ou *akrasia*." },
            { titre: "Le continent (enkratēs)", t: "Il a de mauvais désirs mais les domine et suit sa raison : maîtrise de soi, ou *enkrateia*. On dit d'un tel homme qu'il est « encratique »." },
            { titre: "Le tempérant (sōphrōn)", t: "Ses désirs eux-mêmes sont en accord avec la raison : il n'a pas à lutter. C'est la vertu pleine." },
          ],
        },
        {
          b: "p",
          t: "Aristote explique l'akrasia par le fait que l'incontinent possède le savoir en un sens seulement, comme l'homme ivre récite des vers sans les comprendre : il le possède en puissance mais ne l'exerce pas en acte au moment où la passion lui fait voir la prémisse particulière autrement (*EN*, VII, 3). Donald Davidson (« Comment la faiblesse de la volonté est-elle possible ? », 1970) a relancé le débat : est-il rationnel d'agir à l'encontre de son meilleur jugement ? La réponse socratique reste une position vivante, mais elle fait de l'ignorance la seule cause du mal : une thèse que les théologiens musulmans, qui connaissent la passion (*hawā*) qui détourne de ce qu'on sait, ne reprennent pas telle quelle.",
        },
        { b: "h", t: "L'éthique des vertus aujourd'hui" },
        {
          b: "p",
          t: "La thèse que la vie morale n'est pas nécessairement un amoindrissement de la vie, mais une forme d'excellence où elle s'accomplit sur un mode propre, est celle de l'éthique des vertus ; le cours de Cournarie la place au point de départ de ses développements. Elle a été remise à l'honneur par Elizabeth Anscombe (« La philosophie morale moderne », 1958), qui juge les notions de devoir et d'obligation héritées d'une morale de la loi divine, devenues vides sans législateur, et propose de revenir à la psychologie des vertus. Après elle : Philippa Foot (*Virtues and Vices*, 1978), Alasdair MacIntyre (*After Virtue*, 1981, trad. *Après la vertu*), Rosalind Hursthouse (*On Virtue Ethics*, 1999), Michael Slote, Martha Nussbaum.",
        },
        {
          b: "def",
          titre: "éthique des vertus",
          t: [
            "L'**éthique des vertus** (ou « vertuisme », dans le cours d'Amet) répond à la question « quel genre de personne dois-je être ? » : au centre, le caractère, les dispositions, y compris affectives, et le jugement sur les situations singulières, plutôt que des principes généraux d'action. Techniquement, elle demande : quel caractère est-il bon de posséder ?",
            "Pour être une théorie *indépendante* des deux autres familles (voir « Déontologie et conséquentialisme »), elle doit soutenir que la vertu est le but ultime de la morale, et non seulement un moyen d'agir justement (la vertu comme disposition à suivre les règles) ou de produire du bien (la vertu comme instrument des conséquences). C'est la condition que pose Ruwen Ogien (*L'éthique aujourd'hui*, Folio, 2007, p. 62-63).",
          ],
        },
        {
          b: "p",
          t: "Hursthouse donne à la théorie une forme précise : une action est juste si elle est ce que ferait, dans cette situation, une personne vertueuse agissant en accord avec son caractère. Elle ajoute que la liste des vertus et des vices (honnêteté, charité, justice ; mensonge, cruauté, lâcheté) fournit des règles aussi utiles que les préceptes.",
        },
        { b: "h", t: "Trois objections à l'éthique des vertus" },
        {
          b: "cartes",
          items: [
            { titre: "L'objection de l'action", t: "« Fais ce que ferait l'homme vertueux » ne guide pas celui qui ne l'est pas, et paraît circulaire. Réponse : on ne peut pas toujours dire quoi faire par une règle, mais le vertueux est un modèle qu'on imite, et la liste des vertus oriente (Hursthouse)." },
            { titre: "L'objection des situations critiques", t: "Entre principes absolus et orientations générales, le cours d'Amet juge l'éthique des vertus moins armée que le conséquentialisme pour trancher les cas extrêmes (conserver sa vie ou sauver un ami ; droits de l'homme ou Realpolitik). Réponse : les conséquentialistes eux-mêmes doivent juger ce qui compte, et la phronèsis est l'art de ce jugement ; mais les critiques voient dans cette réponse un renvoi à l'intuition du sage." },
            { titre: "L'objection situationniste", t: "Des expériences de psychologie sociale (Milgram, 1961-1963 ; Darley et Batson, 1973, où des séminaristes pressés dépassent un blessé) suggèrent que la conduite dépend plus des circonstances que de traits stables ; John Doris (*Lack of Character*, 2002) et Gilbert Harman concluent que les vertus, au sens d'Aristote, sont rares. Réponse : si la vertu est rare, c'est que, comme le dit Aristote, il est difficile d'être bon ; les traits locaux et les situations jouent, mais l'éducation du caractère reste le but." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le bonheur est une fin complète et suffisante ; selon l'argument de la fonction, il consiste en une activité de l'âme selon la vertu, dans une vie complète.",
            "La vertu morale est une disposition acquise par l'habitude, un milieu relatif à nous déterminé par la raison ; certaines actions n'ont pas de milieu.",
            "La phronèsis (sagesse pratique) se distingue de la sophia (théorique) et de l'habileté ; il n'y a pas de vertu complète sans elle.",
            "Socrate nie l'akrasia ; Aristote distingue l'intempérant, l'incontinent, le continent et le tempérant.",
            "L'éthique des vertus contemporaine (Anscombe, Foot, MacIntyre, Hursthouse) met la vertu au centre, et affronte trois objections : le guidage de l'action, les cas extrêmes et le poids des circonstances.",
          ],
        },
      ],
    },
    {
      id: "epicure-stoiciens",
      titre: "Épicure et les stoïciens : ataraxie et sagesse",
      blocs: [
        {
          b: "p",
          t: "Après Aristote, la cité grecque cesse d'être le cadre de la vie : le monde d'Alexandre (mort en 323 av. J.-C.), puis de ses successeurs, ouvre des existences plus incertaines. Les philosophies hellénistiques répondent par une **thérapeutique de l'âme** : la philosophie est un art de vivre qui soigne l'angoisse, la crainte des dieux et de la mort, la dépendance envers la fortune. Trois écoles se partagent la scène : le Jardin d'Épicure, le Portique des stoïciens, et le scepticisme de Pyrrhon.",
        },
        { b: "h", t: "Épicure : le plaisir comme absence de trouble" },
        {
          b: "p",
          t: "Épicure (341-270 av. J.-C.) fonde son école à Athènes vers 306, dans un jardin. Ses textes conservés sont trois lettres, transmises par Diogène Laërce (livre X) et dont la *Lettre à Ménécée* traite de la morale, les *Maximes capitales* et des *Sentences vaticanes*. Sa thèse centrale : le plaisir est le commencement et la fin de la vie heureuse (*Lettre à Ménécée*, 128). Mais il en donne une définition inattendue.",
        },
        {
          b: "def",
          titre: "aponie et ataraxie",
          t: "L'**aponie** (*aponia*) est l'absence de douleur du corps ; l'**ataraxie** (*ataraxia*) est l'absence de trouble de l'âme. La fin de la vie bienheureuse est « la santé du corps et l'ataraxie de l'âme » (*Lettre à Ménécée*, 128). Le plaisir à son comble est la suppression de toute douleur (*Maximes capitales*, III) : quand on n'a plus de douleur, on n'a plus besoin de plaisir qui y supplée.",
        },
        {
          b: "rem",
          titre: "Plaisir stable et plaisir en mouvement",
          t: "Épicure distingue le plaisir **catastématique** (stable, état d'équilibre : absence de douleur et de trouble) du plaisir **cinétique** (en mouvement : la joie, la gaieté, le remplissage du besoin) (Diogène Laërce, X, 136). Il s'oppose aux cyrénaïques d'Aristippe, qui ne reconnaissaient que le plaisir en mouvement et présent. Une thèse voisine du plaisir comme suppression de la douleur est discutée chez les falāsifa, notamment dans la critique du médecin Abū Bakr al-Rāzī par Fakhr al-Dīn al-Rāzī : voir le chapitre « Rāzī : plaisir, douleur et pessimisme ».",
        },
        {
          b: "p",
          t: "Tout plaisir est un bien, parce qu'il est conforme à notre nature ; mais tous les plaisirs ne sont pas à choisir : certains entraînent des peines plus grandes. On les évalue par un **calcul** raisonné des avantages et des inconvénients (*Lettre à Ménécée*, 129-130). Les désirs eux-mêmes se classent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Naturels et nécessaires", t: "Boire, manger, se vêtir, avoir un abri : nécessaires à la vie, à la santé du corps ou à l'ataraxie. Faciles à satisfaire." },
            { titre: "Naturels et non nécessaires", t: "Le raffinement des mets, la variété des plaisirs : ils varient le plaisir sans le grandir. À limiter." },
            { titre: "Ni naturels ni nécessaires (« vains »)", t: "La gloire, les couronnes, les honneurs, la richesse sans fin. Fruits d'opinions creuses, ils n'ont pas de terme : source de trouble. À rejeter." },
          ],
        },
        {
          b: "p",
          t: "D'où le **contentement de peu**, non l'ascétisme : l'autarcie est un grand bien, non pour se contenter toujours de peu, mais pour savoir se satisfaire de peu quand on n'a pas le beaucoup (*Lettre à Ménécée*, 130). Épicure cite aussi le « quadruple remède » : ne pas craindre les dieux, ne pas redouter la mort, se dire que le bien est facile à atteindre et le mal facile à supporter. Sur la mort : elle n'est rien pour nous, car tant que nous sommes elle n'est pas, et quand elle est, nous ne sommes plus (*Lettre à Ménécée*, 125).",
        },
        {
          b: "p",
          t: "Quant aux vertus, voici l'argument d'Épicure (*Lettre à Ménécée*, 132).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Il n'y a pas de vie agréable sans prudence, honnêteté et justice.",
            "Ces vertus ne s'obtiennent pas sans plaisir : elles naissent du plaisir et mènent à une vie heureuse (la prudence calcule, la justice garantit la paix, l'honnêteté épargne les craintes).",
            "Donc les vertus et la vie heureuse sont inséparables.",
          ],
        },
        {
          b: "p",
          t: "La **prudence** (*phronèsis*) est pour lui le principe et le plus grand bien, plus précieuse que la philosophie même : de la prudence naissent toutes les autres vertus. Et de ce qui concourt au bonheur de la vie entière, le plus grand bien est l'acquisition de l'**amitié** (*Maximes capitales*, XXVII).",
        },
        {
          b: "piege",
          titre: "L'épicurisme n'est pas la débauche",
          t: "Épicure a prévenu le contresens : quand il dit que le plaisir est la fin, il ne parle ni des plaisirs des débauchés ni de ceux de la jouissance, mais de ne pas souffrir dans le corps et de ne pas être troublé dans l'âme (*Lettre à Ménécée*, 131). Il refuse lui-même l'ascétisme comme la débauche. « Pour Épicure, plaisir égale jouissances sensuelles » est faux.",
        },
        {
          b: "p",
          t: "**Objections.** (1) Les vertus ne sont ici que des moyens du plaisir : Cicéron (*De finibus*, I-II) et Kant (la vertu doit être voulue pour elle-même) jugent que c'est la perdre. (2) Le **paradoxe de l'hédonisme** (Henry Sidgwick, *Les méthodes de l'éthique*, 1874) : qui vise directement le plaisir le manque souvent ; Épicure en tient compte en cherchant la tranquillité, non l'intensité. (3) La vie du sage paraît pauvre : Calliclès dirait « vivre comme une pierre ». (4) La mort est un mal parce qu'elle nous prive de biens (Thomas Nagel, « La mort », 1970) : l'argument d'Épicure confond le fait qu'elle ne soit pas éprouvée avec le fait qu'elle ne soit pas un mal.",
        },
        { b: "h", t: "Les stoïciens : vivre selon la nature, selon la raison" },
        {
          b: "p",
          t: "Le stoïcisme, fondé à Athènes vers 300 av. J.-C. par Zénon de Kition (v. 334-262), sous le Portique peint (*Stoa poikilē*), compte trois périodes : ancien (Zénon, Cléanthe, Chrysippe, v. 280-206), moyen (Panétius, Posidonius), impérial (Sénèque, v. 4 av. J.-C.-65 ; Épictète, né vers 50 ; Marc Aurèle, 121-180). Sa morale est liée à sa physique (un cosmos rationnel, régi par le *logos* ou la Providence) et à sa logique : les stoïciens ont aussi une logique des propositions, dont les « cinq indémontrables » sont étudiés au chapitre « La logique des stoïciens » (logique « Syllogistique »).",
        },
        {
          b: "def",
          titre: "vivre en accord avec la nature",
          t: "La fin, pour les stoïciens, est de **vivre en accord avec la nature**, entendue comme la raison qui gouverne le monde et que l'homme porte en lui. Seule la **vertu** est un bien ; seule la mauvaise disposition (le vice) est un mal. Tout le reste (santé, richesse, réputation, mais aussi maladie, pauvreté, mort) est **indifférent** (*adiaphoron*).",
        },
        {
          b: "p",
          t: "Les indifférents ne sont pourtant pas tous égaux : la santé est « préférable » (*proēgmenon*), la maladie « à rejeter » (*apoproēgmenon*) ; ce sont des matières sur lesquelles s'exerce la vertu, non des composantes du bonheur. Le **sage** y choisit selon la raison ce qui convient (*kathēkon*, le « devoir convenable »), sans y mettre son bonheur. Le bonheur ne dépend pas de ce qui arrive, mais de la manière dont on en juge.",
        },
        {
          b: "p",
          t: "Épictète (*Manuel*, § 1) en donne la formule : certaines choses dépendent de nous (nos opinions, nos impulsions, nos désirs, nos aversions, en un mot tout ce qui est nos œuvres), d'autres non (le corps, la fortune, la réputation, les charges). Seules les premières sont libres, sans entrave et à nous ; les confondre, c'est se faire esclave. L'argument est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le bonheur doit résider dans un bien que nul ne peut nous ravir.",
            "Ce qui ne dépend pas de nous (le corps, la richesse, l'estime d'autrui) peut nous être ravi.",
            "Seul ce qui dépend de nous (nos jugements, nos désirs, nos actes) ne peut l'être sans notre assentiment.",
            "Donc le bonheur réside dans un bon usage des représentations, c'est-à-dire dans la vertu.",
          ],
        },
        {
          b: "p",
          t: "La **passion** (*pathos*) est, pour Chrysippe, un jugement erroné : on tient pour un bien ou un mal ce qui est indifférent. Il y en a quatre genres : le désir et la crainte (devant un bien ou un mal à venir), le plaisir et le chagrin (devant un bien ou un mal présent). Le sage est **impassible** (*apatheia*), non insensible : il ressent les bons mouvements de l'âme (*eupatheiai* : la joie, la volonté, la précaution), non les passions. L'*apatheia* est donc l'absence de passions, quand l'*ataraxia* épicurienne est l'absence de trouble : deux mots voisins, deux doctrines.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sénèque (Lettres à Lucilius)", t: "La sagesse est le bien parfait de l'esprit humain ; la philosophie est l'amour de la sagesse et l'effort vers elle (lettre 89). Il n'y a pas de philosophie sans zèle pour la vertu : la philosophie est étude de la vertu." },
            { titre: "Épictète (Manuel, Entretiens)", t: "La faculté de choix (*prohairesis*) est la seule chose qui soit nôtre. Esclave affranchi, il en fait le lieu de la liberté : le maître peut enchaîner la jambe, non le jugement." },
            { titre: "Marc Aurèle (Pensées)", t: "Recevoir ce qui arrive comme une prescription du médecin (V, 8) ; aimer ce qui arrive (VII, 57) ; vivre chaque jour comme le dernier, sans trouble, sans indolence, sans dissimulation (VII, 69)." },
          ],
        },
        {
          b: "rem",
          titre: "Amor fati : Nietzsche ou Marc Aurèle ?",
          t: "La formule *amor fati* (« amour du destin ») est de Nietzsche (*Le gai savoir*, 1882, § 276). Mais le conseil d'aimer ce qui arrive est déjà stoïcien : le cours de S.-G. Amet reconnaît chez Marc Aurèle un *amor fati* avant la lettre. Une différence demeure : le destin stoïcien est la Providence de la raison, celui de Nietzsche l'affirmation sans consolation d'un monde sans fin.",
        },
        {
          b: "piege",
          titre: "Le stoïcien n'est pas un ascète",
          t: "Le cours d'Amet parle de « quête d'austérité ». C'est une simplification : les stoïciens ne prônent ni la pauvreté ni la mortification ; ils tiennent santé et richesse pour préférables, et l'austérité du sage tient à son indifférence intérieure, non à un renoncement. Le contentement de peu d'Épicure n'est pas non plus une ascèse. Les stoïciens se distinguent des cyniques, comme Diogène de Sinope, dont la vie dépouillée voulait provoquer la cité.",
        },
        {
          b: "p",
          t: "**Objections.** Aristote refuserait de dire le bonheur indépendant des biens extérieurs (*EN*, I, 8-10). L'impassibilité semble inhumaine, la liste de ce qui « dépend de nous » trop mince (une maladie mentale, la torture). L'amour du destin convient mal à la révolte devant l'injustice. Nietzsche, enfin, reproche aux stoïciens de vouloir imposer à la nature leur morale en croyant la suivre (*Par-delà bien et mal*, § 9).",
        },
        {
          b: "histoire",
          titre: "Le néostoïcisme",
          t: "À la fin du XVIe siècle, la philosophie de l'émancipation à l'égard du pathos (de la passion et de l'affliction) renaît : c'est le **néostoïcisme**, représenté par le Flamand Juste Lipse (*De la constance*, 1584) et le Français Guillaume du Vair (*La philosophie morale des stoïques*, vers 1585), dans des temps de guerres de religion. Il fournit à Descartes (la troisième maxime de la morale par provision : vaincre ses désirs plutôt que l'ordre du monde) et à une longue littérature classique leur idée du caractère ferme.",
        },
        { b: "h", t: "Pyrrhon : l'ataraxie par la suspension du jugement" },
        {
          b: "def",
          titre: "adiaphorie, ataraxie, apathie, épochè",
          t: [
            "Le mot **adiaphoria** (« indifférence ») a deux sens à ne pas confondre. Chez les stoïciens, les *adiaphora* sont les choses indifférentes à la vertu (voir plus haut). Chez Pyrrhon d'Élis (IVe-IIIe siècle av. J.-C.), fondateur du scepticisme grec, les choses elles-mêmes sont indifférentes, indécidables, sans mesure : on n'y peut rien affirmer.",
            "De là la **suspension du jugement** (*épochè*) et l'**ataraxie** qui la suit comme l'ombre suit le corps (Sextus Empiricus, *Hypotyposes pyrrhoniennes*, I, 29). L'**apatheia** est stoïcienne ; l'**ataraxie** est commune aux épicuriens et aux pyrrhoniens.",
          ],
        },
        {
          b: "p",
          t: "Suspendre le jugement permet d'agir sans être commandé par les événements : le sceptique suit les apparences (coutumes, besoins) sans prétendre en connaître l'être (*Hypotyposes*, I, 23-24). Le vocabulaire de l'adiaphorie, repris par l'auteur étudié au chapitre « Qu'est-ce que la philosophie morale ? » (section « Lexique éthique de l'auteur »), n'est donc pas univoque. Sur les arguments sceptiques eux-mêmes : « Scepticisme, doute et relativisme » (domaine « Théorie de la connaissance »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épicure", t: "Moyen : calcul des plaisirs et des désirs, amitié, suppression des craintes. But : aponie et ataraxie. Les vertus sont les conditions du plaisir stable." },
            { titre: "Stoïciens", t: "Moyen : discerner ce qui dépend de nous, juger droitement. But : la vertu, l'*apatheia*. Les vertus sont le seul bien." },
            { titre: "Pyrrhon", t: "Moyen : suspendre le jugement devant ce qui est indécidable. But : l'ataraxie. Les vertus n'ont pas de statut doctrinal : le sceptique suit les apparences." },
          ],
        },
        { b: "h", t: "L'acceptation et le destin : un point de contact avec l'islam" },
        {
          b: "p",
          t: "Marc Aurèle demande d'accepter ce qui arrive. Le Coran dit une chose voisine, avec une autre fondation : le décret est dans un Livre, écrit par un Dieu personnel, et la finalité de ce rappel est de régler les deux excès, l'affliction et l'exultation.",
        },
        {
          b: "def",
          titre: "ne pas s'affliger ni exulter",
          t: "لِّكَيْلَا تَأْسَوْا۟ عَلَىٰ مَا فَاتَكُمْ وَلَا تَفْرَحُوا۟ بِمَآ ءَاتَىٰكُمْ وَٱللَّهُ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ — « …afin que vous ne vous chagriniez pas de ce qui vous a échappé et que vous n'exultiez pas de ce qu'Il vous a donné. Dieu n'aime aucun présomptueux, plein de vanité » (Coran 57:23).",
        },
        {
          b: "p",
          t: "La différence tient à l'être du destin et à la place de l'émotion. La tradition musulmane n'exige pas l'*apatheia* : le hadith rapporté par al-Bukhārī et Muslim dit que le Prophète, à la mort de son fils Ibrāhīm, pleura et déclara que l'œil verse des larmes et que le cœur s'afflige, sans qu'on dise autre chose que ce qui plaît au Seigneur. La patience (*ṣabr*), la confiance en Dieu (*tawakkul*) et l'agrément du décret (*riḍā*) sont des vertus de réponse à un Dieu qui agit ; elles n'excluent pas l'effort ni la prière, alors que le sage stoïcien accorde son vouloir à un ordre impersonnel.",
        },
        { b: "h", t: "La sagesse : mot, produit, éducation" },
        {
          b: "p",
          t: "Qu'est-ce que la sagesse, que toutes ces écoles disent chercher ? Aristote la divise en sophia (théorique) et phronèsis (pratique), voir plus haut. Les stoïciens la définissent comme la science des choses divines et humaines (Sénèque, lettre 89, 5). Les falāsifa, qui traduisent *sophia* par *ḥikma*, reprennent la division d'Aristote : une sagesse théorique (*ḥikma naẓariyya*) et une sagesse pratique (*ḥikma ʿamaliyya*), de sorte que *ḥikma* désigne souvent la philosophie tout entière. Le Coran emploie le mot dans un autre sens, lié à la révélation : il associe souvent « le Livre et la sagesse » (par exemple 2:151).",
        },
        {
          b: "def",
          titre: "la sagesse comme don",
          t: "يُؤْتِى ٱلْحِكْمَةَ مَن يَشَآءُ وَمَن يُؤْتَ ٱلْحِكْمَةَ فَقَدْ أُوتِىَ خَيْرًا كَثِيرًا وَمَا يَذَّكَّرُ إِلَّآ أُو۟لُوا۟ ٱلْأَلْبَٰبِ — « Il donne la sagesse à qui Il veut ; et celui à qui la sagesse est donnée a reçu un bien immense. Seuls s'en souviennent les gens doués d'intelligence » (Coran 2:269).",
        },
        {
          b: "p",
          t: "Pour Jean Alphonse (*Pour une métascience* ; *Vocabulaire de métaphysique moderne*, 2004), dont le chapitre « Qu'est-ce que la philosophie morale ? » a présenté le lexique éthique, la **sophia** est l'action qualifiée qui relie la nature naturée à l'entendement valoriel d'une nature naturante, de sorte que la conduite se personnalise dans les coordonnées du bien, du vrai et du beau ; il la dit une hypostase féminine, la Sophia, fille de l'Esprit. Il oppose cette sagesse à la religion, qui serait grâce sans l'œuvre, et à l'agnosticisme, qui laisserait la pièce advenir d'elle-même. Deux corrections s'imposent. (a) L'**agnosticisme** (Thomas Huxley, 1869) est la suspension du jugement sur l'existence de Dieu ; ce n'est pas la thèse que l'ordre vient de lui-même, qui est celle du matérialisme ou de l'athéisme. (b) Opposer la religion (la grâce sans l'œuvre) à la sagesse (la participation libre) caractérise le christianisme luthérien (*sola gratia*), non la religion en général : en islam, la foi (*īmān*) est liée aux œuvres (*ʿamal*).",
        },
        {
          b: "p",
          t: "L'auteur propose aussi deux thèses sur la sagesse. D'abord, selon sa définition des **acousmates** (du grec *akousma*, « la chose entendue »), la sagesse n'a pas de réalité en soi : elle est le produit du sage, et c'est cette production qui est tangible, comme les propriétés d'un corps. Ensuite, les traces de sagesse mémorisées au fil des cultures réduisent le doute dans la conduite de soi, comme les logiques dans l'économie du savoir, avec un rôle plus restreint puisque le libre choix demeure souverain et que chaque choix est corrigé par l'essai et l'erreur.",
        },
        {
          b: "histoire",
          titre: "Les acousmates pythagoriciens",
          t: "Selon Jamblique (*Vie pythagoricienne*), l'école de Pythagore (VIe siècle av. J.-C.) comptait deux degrés : les **acousmatiques**, disciples externes qui écoutaient des préceptes brefs et oraux, les *akousmata*, sans en recevoir les raisons ; les **mathématiciens** (*mathēmatikoi*), initiés, qui en recevaient la démonstration. Les acousmates sont donc des maximes de conduite transmises par l'oreille, d'où le sens de l'auteur : un trésor de sagesse mémorisé, qu'on suit avant de le comprendre.",
        },
        {
          b: "p",
          t: "Reste le rapport de la sagesse à l'enseignement. La vertu s'enseigne-t-elle ? C'est la question du *Ménon* (70a), où Socrate conclut qu'elle ne s'enseigne pas comme un savoir, qu'elle ne vient pas non plus de la nature, et qu'elle semble une opinion vraie donnée par une faveur divine (98b-100b). L'autre paradoxe du *Ménon*, celui de la recherche de l'inconnu, est étudié au chapitre « Paradoxes de la connaissance » (logique « Paradoxes et vérité »). Pour l'auteur étudié, la sagesse reste **facultative** (c'est une éducation) alors que l'instruction, qui donne les qualifications sociales, est obligatoire : chacun peut passer à l'école de la vie sans en retirer la sagesse. Les Anciens y voient un art de vivre. Pierre Hadot (*Exercices spirituels et philosophie antique*, 1981 ; *La philosophie comme manière de vivre*, 2001) a montré que la philosophie antique était d'abord un exercice, une pratique de transformation de soi, et non un système à enseigner.",
        },
        { b: "h", t: "Faire avec ce qu'on a et viser le meilleur" },
        {
          b: "p",
          t: "Descartes, dans sa lettre à la reine Christine de Suède du 20 novembre 1647, définit le souverain bien : la résolution ferme et constante d'exécuter tout ce que l'on juge le meilleur, et d'employer toutes les forces de son esprit à bien le connaître ; de là le contentement. Cette résolution fait toutes les vertus. Elle prolonge la morale par provision (voir le chapitre « Qu'est-ce que la philosophie morale ? ») : agir sans attendre la science, en visant le meilleur qu'on puisse juger. Le cours d'Amet rapproche cette ligne du conseil de Marc Aurèle.",
        },
        {
          b: "retenir",
          t: [
            "Épicure : fin = aponie et ataraxie ; trois classes de désirs ; le plaisir stable, non la débauche ; vertus et vie heureuse inséparables ; la prudence est première, l'amitié est le plus grand bien.",
            "Stoïciens : vivre selon la nature ; seule la vertu est un bien ; ce qui dépend de nous (Épictète) ; les passions sont des jugements faux ; le sage est impassible, non sans sentiment.",
            "Pyrrhon : l'ataraxie suit la suspension du jugement ; l'adiaphorie sceptique n'est pas l'indifférence stoïcienne.",
            "Sagesse : théorique et pratique chez Aristote, *ḥikma* chez les falāsifa et dans le Coran ; art de vivre selon Hadot ; facultative, à la différence de l'instruction.",
            "Doctrine et maxime : tempérance et mesure (Socrate), habitude (Aristote), paix de l'âme (Épicure), ce qui dépend de nous (stoïciens), dignité avant prudence (Kant).",
          ],
        },
      ],
    },
    {
      id: "sept-vertus",
      titre: "Les sept vertus, valeurs et hiérarchie de Scheler",
      blocs: [
        { b: "h", t: "Les quatre vertus cardinales" },
        {
          b: "p",
          t: "La tradition occidentale range les vertus selon une liste de sept : quatre **cardinales** (du latin *cardo*, « gond » : celles sur lesquelles pivotent les autres) et trois **théologales**. La liste des quatre vient de Platon (*République*, IV, 427e-444e), qui les tire de la cité et de l'âme : la sagesse, le courage, la tempérance, la justice. Aristote n'a pas cette liste, mais il traite chacune de ces vertus (*EN*, III-V). Le *Livre de la Sagesse* (8, 7) la reprend, Cicéron la rend par *prudentia*, *iustitia*, *fortitudo*, *temperantia* (*Des devoirs*, I), saint Ambroise (IVe siècle) la nomme « cardinale », puis Thomas d'Aquin la systématise (*Somme de théologie*, I-II, q. 61).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prudence (sagesse pratique)", t: "Discerner le bien et le moyen d'y parvenir : la *phronèsis* d'Aristote. Elle règle toutes les autres, parce qu'il faut savoir ce qui est à faire. Attributs de l'iconographie médiévale : le miroir et le serpent (« soyez prudents comme les serpents », Mt 10, 16)." },
            { titre: "Justice", t: "Rendre à chacun son dû (*suum cuique tribuere*, Ulpien, Cicéron). Attributs : la balance (parfois le glaive). Voir plus bas sa place dans la visée de Ricœur." },
            { titre: "Courage (force d'âme)", t: "Surmonter les difficultés, tenir ferme devant le danger et la peur. Chez Platon, c'est la vertu de la partie ardente de l'âme (*thumos*), qui obéit à la raison." },
            { titre: "Tempérance", t: "Limiter, par la volonté éclairée, les désirs et les instincts, surtout ceux du toucher. Attribut : deux récipients, où l'on mêle l'eau au vin." },
          ],
        },
        {
          b: "piege",
          titre: "Tempérance et continence ne sont pas synonymes",
          t: "Le cours d'Amet range la « continence » sous la tempérance. Aristote les distingue : le continent (*enkratēs*) a de mauvais désirs qu'il domine, le tempérant n'en a plus ou s'en défait (voir la section sur Aristote). La continence est une demi-vertu, selon lui ; la tempérance est la vertu accomplie.",
        },
        {
          b: "p",
          t: "Dans la tradition islamique, la même quadripartition se retrouve chez Miskawayh : la sagesse (*ḥikma*), le courage (*shajāʿa*), la tempérance ou chasteté (*ʿiffa*), la justice (*ʿadāla*), sous la forme d'un milieu entre excès et défaut (voir plus haut).",
        },
        { b: "h", t: "Les trois vertus théologales" },
        {
          b: "p",
          t: "Les trois vertus **théologales** sont la foi, l'espérance et la charité, nommées par saint Paul : « Maintenant ces trois choses demeurent, la foi, l'espérance, la charité ; mais la plus grande est la charité » (1 Corinthiens 13, 13). La *charité* traduit *agapē* : l'amour de Dieu et du prochain pour Dieu. Elles sont dites théologales parce qu'elles ont Dieu pour objet et, selon Thomas d'Aquin (*Somme*, I-II, q. 62), qu'elles sont infuses par la grâce, non acquises par l'habitude comme les vertus morales. Aristote ne les connaît pas : elles opposent à l'éthique grecque une éthique de l'amour reçu.",
        },
        {
          b: "rem",
          t: "L'islam a des vertus propres sans la même liste : la foi (*īmān*), l'espérance en la miséricorde (*rajāʾ*) et la crainte (*khawf*), l'amour de Dieu (*maḥabba*) ; le chapitre « Rāzī perfectionniste : vertu, perfection et prophétie » traite l'amour et le désir de Dieu chez Rāzī. Les vertus qui s'enseignent ne sont pas distinguées par la liste, mais par leur place dans un chemin de perfection de l'âme.",
        },
        {
          b: "p",
          t: "À côté des sept vertus, le moyen âge a une liste de sept péchés capitaux, issue des huit pensées mauvaises (*logismoi*) d'Évagre le Pontique (IVe siècle) et de Cassien, dont l'acédie : voir le lexique du chapitre « Qu'est-ce que la philosophie morale ? ».",
        },
        { b: "h", t: "Valeurs et vertus : deux types d'énoncés" },
        {
          b: "def",
          titre: "énoncés axiologiques et déontiques",
          t: [
            "Un énoncé **axiologique** est un énoncé de valeur : « X est bon », « X est précieux », « X est plus beau que Y ». Un énoncé **déontique** dit une obligation ou une interdiction : « il faut faire X », « il est interdit de faire X ».",
            "Les **vertus** sont des qualités de personnes dont on dit qu'elles sont admirables (*aretē*, excellence). Le courage est une vertu parce qu'il est une excellence ; ce n'est pas d'abord un devoir.",
          ],
        },
        {
          b: "p",
          t: "La logique déontique traite les énoncés déontiques (voir les chapitres « Obligation, permission, interdiction » et « Les cinq qualifications », logique « Logique déontique »), non les énoncés axiologiques ; il existe des logiques des préférences et du bien (von Wright, *The Logic of Preference*, 1963). Le cours d'Amet pose trois questions sur les valeurs : sont-elles subjectives ou objectives ? sont-elles des critères (des normes) ou des idéaux ? comment les hiérarchiser ? Les deux premières sont traitées au chapitre « Métaéthique, valeurs et faits ». La dernière est celle de Max Scheler.",
        },
        { b: "h", t: "La hiérarchie des valeurs de Scheler" },
        {
          b: "p",
          t: "Max Scheler (1874-1928), dans *Le formalisme en éthique et l'éthique matérielle des valeurs* (1913-1916), s'oppose à Kant : l'éthique ne peut pas être purement formelle (une loi du devoir qui ne dit rien des biens à réaliser) ; elle repose sur des valeurs, saisies par une intuition émotionnelle, avant toute loi. Ces valeurs forment une **hiérarchie** à quatre niveaux, du plus bas au plus haut.",
        },
        {
          b: "cartes",
          items: [
            { titre: "4. Les valeurs du saint (et du profane)", t: "Les plus hautes : elles apparaissent dans des objets absolus, et sont vécues dans l'amour. La personne qui les réalise est le saint." },
            { titre: "3. Les valeurs spirituelles", t: "Le beau et le laid, le juste et l'injuste, la connaissance de la vérité pour elle-même." },
            { titre: "2. Les valeurs vitales", t: "Le noble et le vulgaire, le bien-être, la prospérité, la santé et la force." },
            { titre: "1. Les valeurs sensibles", t: "L'agréable et le désagréable : plaisir et douleur des sens." },
          ],
        },
        {
          b: "p",
          t: "Scheler donne cinq critères de hauteur : une valeur est plus haute si elle est plus durable, moins divisible quand on la partage, moins fondée sur une autre, plus profonde dans la satisfaction qu'elle donne, et moins relative à un être particulier. Les **valeurs morales** (bon, mauvais) ne s'ajoutent pas à cette échelle : elles apparaissent sur le dos de l'acte qui réalise la valeur la plus haute, et ne peuvent pas être visées directement (qui veut être vertueux devient pharisien).",
        },
        {
          b: "p",
          t: "Le cours d'Amet présente des conflits où la hiérarchie doit trancher : la sûreté de l'État contre les intérêts privés ; les droits de l'homme contre la *Realpolitik* ; conserver sa vie ou sauver un ami. La réponse de Scheler est de préférer la valeur la plus haute : la vie (valeur vitale) cède à l'amitié (valeur spirituelle). Mais deux objections demeurent.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Nicolai Hartmann (*Éthique*, 1926) montre que les valeurs plus hautes sont moins *fortes* : les valeurs basses sont les conditions des autres (il faut vivre pour penser). Une hiérarchie des valeurs n'est donc pas une hiérarchie de priorités.",
            "Max Weber (*Le savant et le politique*, 1919) parle d'un « polythéisme des valeurs » : aucune science ne tranche entre elles (voir « Déontologie et conséquentialisme », section sur la conviction et la responsabilité).",
          ],
        },
        {
          b: "rem",
          t: "L'auteur du cours conclut que l'éthique des vertus (le « vertuisme ») est moins bien armée que le conséquentialisme pour trancher les situations critiques. Observation prudente : la hiérarchie de Scheler donne un ordre, mais pas une mesure (combien de prospérité pour une vérité ?) ; la phronèsis aristotélicienne cherche ce jugement dans le cas, non dans une table.",
        },
        {
          b: "retenir",
          t: [
            "Quatre vertus cardinales (prudence, justice, courage, tempérance), de Platon à Thomas d'Aquin, via Cicéron et Ambroise ; trois théologales (foi, espérance, charité), infuses.",
            "La tempérance n'est pas la continence ; la prudence règle les autres vertus.",
            "Énoncé axiologique (valeur) et énoncé déontique (obligation) ne se confondent pas.",
            "Scheler : quatre niveaux (sensible, vital, spirituel, saint) ; objections de Hartmann (hauteur et force) et de Weber (polythéisme des valeurs).",
          ],
        },
      ],
    },
    {
      id: "hommes-saints",
      titre: "Hommes et saints : le juste existe-t-il ?",
      blocs: [
        {
          b: "p",
          t: "Si la vertu est une excellence du caractère, des gens la possèdent-ils vraiment ? « Il n'y a pas de juste, pas même un seul » : la phrase de saint Paul (Épître aux Romains 3, 10) reprend le Psaume 14 (13), et sa thèse est que tous, Juifs et païens, sont sous le péché (Romains 3, 9 et 23) : la justification vient donc de la foi, non des œuvres. La question demeure pour un philosophe, hors de toute foi : y a-t-il des hommes vraiment vertueux, et comment le saurait-on ?",
        },
        { b: "h", t: "Le soupçon : Kant et La Rochefoucauld" },
        {
          b: "p",
          t: "Kant (*Fondements de la métaphysique des mœurs*, 1785, 2e section) soutient qu'on ne peut jamais être sûr, par l'expérience, qu'un acte a été accompli par pur devoir : derrière les motifs avoués se cache peut-être l'amour de soi, que la conscience ne peut démasquer. Il va jusqu'à se demander s'il existe vraiment, quelque part dans le monde, une vertu véritable. Dans *La religion dans les limites de la simple raison* (1793), il va plus loin : l'homme a un penchant au mal, le « mal radical ».",
        },
        {
          b: "p",
          t: "Le moraliste François de La Rochefoucauld (1613-1680) a poussé le soupçon dans ses *Maximes* (1665). L'épigraphe de la deuxième édition (1666) en résume l'esprit : « Nos vertus ne sont le plus souvent que des vices déguisés ». La vanité et l'amour-propre y expliquent l'élan vertueux : « La vertu n'irait pas si loin si la vanité ne lui tenait compagnie. » Il faut distinguer son propos de celui du moralisateur (voir le chapitre « Qu'est-ce que la philosophie morale ? ») : il observe, il ne prêche pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque action procède d'un motif ; tout motif est, en dernière analyse, l'intérêt de l'agent (égoïsme psychologique).",
            "Une action intéressée n'est pas vertueuse.",
            "Donc aucune action n'est vertueuse : les vertus ne sont que des vices déguisés.",
          ],
        },
        {
          b: "p",
          t: "**Réponses.** (a) La prémisse 1 est discutable : Joseph Butler (*Quinze sermons*, 1726) fait remarquer que le plaisir qu'on retire d'aider autrui suppose qu'on désire d'abord l'aider ; le désir d'un bien pour autrui n'est donc pas l'amour de soi. (b) La prémisse 2 confond le motif et la valeur : même si un acte a des motifs mélangés, il peut être bon ; c'est la distinction kantienne entre agir par devoir et agir conformément au devoir. (c) La conclusion exige trop : si la vertu supposait l'absence de tout motif, y compris le plaisir de bien faire, aucun acte ne serait vertueux et le mot ne s'opposerait plus à rien ; or nous distinguons le bienfaiteur du flatteur. Pour l'argument voisin de l'anneau de Gygès, voir « Qu'est-ce que la philosophie morale ? ».",
        },
        {
          b: "p",
          t: "Émile Durkheim (1858-1917) donne au soupçon une forme sociologique : chaque société, chaque espèce morale dépend des conditions où elle vit ; la vertu n'est pas une essence mais le produit d'un milieu. Il en tire non que la vertu n'existe pas mais qu'elle ne se comprend pas hors de la société qui la requiert.",
        },
        { b: "h", t: "Conscience et syndérèse" },
        {
          b: "def",
          titre: "syndérèse",
          t: "La **syndérèse** (*synderesis*) est, dans la scolastique, l'*habitus* naturel des premiers principes de la raison pratique : « il faut faire le bien et éviter le mal ». Le mot vient d'un passage de saint Jérôme sur Ézéchiel (« l'étincelle de la conscience »), repris par Pierre Lombard ; Thomas d'Aquin (*Somme de théologie*, I, q. 79, a. 12-13) en fait l'habitude des principes, distincte de la **conscience** (*conscientia*), qui est l'acte d'appliquer ces principes à un cas.",
        },
        {
          b: "piege",
          titre: "La syndérèse n'est pas la contrition",
          t: "La définition de l'auteur du lexique y voit un retour sur soi entraînant souvent la contrition. C'est à nuancer : la syndérèse fonde la conscience morale, dont le remords est un effet possible ; la contrition est la douleur du péché commis, un autre concept.",
        },
        {
          b: "p",
          t: "La tradition islamique connaît une idée parallèle : la nature primordiale (*fiṭra*) et l'inspiration à l'âme de sa perversité et de sa piété.",
        },
        {
          b: "def",
          titre: "l'âme inspirée",
          t: "وَنَفْسٍ وَمَا سَوَّىٰهَا فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَىٰهَا — « Par l'âme et Celui qui l'a façonnée, et qui lui a inspiré sa perversité et sa piété » (Coran 91:7-8).",
        },
        {
          b: "p",
          t: "Cette « inspiration » de l'âme est invoquée par ceux qui défendent une connaissance morale native ; son rôle dans la querelle sur la raison et la valeur est discuté aux chapitres « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » (domaine « Théorie de la connaissance ») et « Al-Ījī : la raison ne fonde pas la valeur ». Le hadith qui dit : « Consulte ton cœur » (rapporté par Aḥmad et al-Dārimī) a une portée voisine.",
        },
        { b: "h", t: "Saints et héros : au-delà du devoir" },
        {
          b: "def",
          titre: "supererogation",
          t: "Une action est **supererogatoire** quand elle va au-delà du devoir : louable à faire, non blâmable à omettre. James Urmson (« Saints et héros », 1958) soutient que la division en actions obligatoires, permises et interdites laisse de côté le saint et le héros, dont les actes (se jeter sur une grenade, soigner les pestiférés) ne sont pas dus, mais excellents.",
        },
        {
          b: "p",
          t: "La tradition chrétienne y répond par les **conseils** évangéliques (pauvreté, chasteté, obéissance) distincts des commandements. La tradition juridique islamique a, elle, une échelle de qualifications : obligatoire, recommandé, permis, déconseillé, interdit (voir « Les cinq qualifications » dans la logique déontique) ; le recommandé (*mandūb*) est le lieu de ce qui est louable sans être dû. Le « saint » (*walī*, ami de Dieu) y est celui que le Coran dit sans crainte ni tristesse (10:62), mais il n'est pas préservé du péché : seuls les prophètes le sont, par la ʿiṣma. Un hadith rapporté par al-Tirmidhī et Ibn Mājah rappelle que tous les fils d'Adam fautent et que les meilleurs d'entre eux sont ceux qui se repentent.",
        },
        {
          b: "p",
          t: "Susan Wolf (« Les saints moraux », 1982) objecte que la perfection morale ne serait pas une vie à souhaiter : un saint totalement dévoué n'aurait ni humour, ni goût, ni projets propres. La vie bonne ne se réduit pas à la vie morale : on y reviendra.",
        },
        { b: "h", t: "Chemins du courage" },
        {
          b: "p",
          t: "Comment devenir courageux, ou plus généralement vertueux ? Le cours d'Amet rapporte la voie qu'enseigne la tradition chrétienne (dont des conseils attribués à Thomas d'Aquin) : aller du plus facile au plus difficile, méditer, être aimable, imiter les saints. Elle reprend à Aristote l'habitude et l'imitation du modèle. Le « courage d'être » est le titre d'un ouvrage de Paul Tillich (*Le courage d'être*, 1952) : le courage de s'affirmer malgré l'angoisse du non-être ; le cours le cite à propos du théologien protestant Roger Mehl, qui l'emploie, mais la formule vient de Tillich. Et, comme le dit Sartre, la mauvaise foi (*L'être et le néant*, 1943) peut se glisser jusque dans la bonne foi : la sincérité peut devenir un rôle ; on ne la dissipe que par une lucidité qui s'avise de sa présence.",
        },
        { b: "h", t: "Vocabulaire de la perfection" },
        {
          b: "p",
          t: "Parler de saints et de justes suppose qu'on puisse devenir meilleur, et qu'on puisse le rester. Les mots suivants, que le lexique de Jean Alphonse emploie souvent, aident à poser les questions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Perfectibilité", t: "La faculté de se perfectionner : Rousseau (*Discours sur l'origine de l'inégalité*, 1755) en fait ce qui distingue l'homme de l'animal, que l'instinct borne." },
            { titre: "Imperfectibilité", t: "Le caractère de ce qui ne peut être amélioré, soit qu'il n'ait aucune perfection (une « aperfection » dans le vocabulaire de l'auteur), soit qu'il soit parfait d'origine, soit qu'il soit parfait parce que toutes ses potentialités sont épuisées. À ne pas confondre avec la perfectibilité de Rousseau." },
            { titre: "Amboperfection", t: "Néologisme de l'auteur : statut de complétude qui surdétermine les deux sens du perfectible, entre perfectionnements et imperfectionnements. Il n'a pas d'usage hors de ce lexique ; ce chapitre ne s'en sert pas." },
            { titre: "Amissible et inamissible", t: "Est amissible ce qui peut se perdre, inamissible ce qui ne le peut pas. La vertu est-elle amissible ? Chrysippe disait qu'on peut la perdre par l'ivresse ou la mélancolie, Cléanthe que non (Diogène Laërce, VII, 127). Aristote la tient pour une disposition stable, mais que l'inaction ou les mauvaises habitudes ruinent. Pour la théologie chrétienne, la grâce est ce qui peut se perdre par le péché ; en islam, la foi croît et décroît selon les œuvres, de l'avis de nombreux savants." },
          ],
        },
        {
          b: "retenir",
          t: [
            "« Pas de juste, pas même un seul » : thèse de Paul (tous sous le péché) ; le philosophe se demande s'il y a de vraies vertus.",
            "Kant : jamais de certitude d'avoir agi par pur devoir ; La Rochefoucauld : les vertus sont souvent des vices déguisés ; réponses : la distinction du motif et de la valeur, et la critique de l'égoïsme psychologique.",
            "Syndérèse : l'habitus des premiers principes de la raison pratique (Thomas d'Aquin), non la contrition ; parallèle coranique avec l'inspiration de l'âme (91:7-8).",
            "Supererogation (Urmson) : saints et héros dépassent le devoir ; Wolf : le saint moral n'est pas toute la vie bonne.",
            "Perfectibilité (Rousseau) et amissibilité : on peut devenir meilleur, et la vertu peut se perdre ou non selon les écoles.",
          ],
        },
      ],
    },
    {
      id: "vie-bonne-morale",
      titre: "Vie bonne et vie morale",
      blocs: [
        {
          b: "p",
          t: "Bien vivre et bien agir sont-ils une seule et même chose ? Quand ils s'opposent, lequel doit l'emporter ? Les Anciens répondaient presque tous que les deux se rejoignent. Les modernes ont plus souvent séparé la vie bonne (ce qui me rend heureux, ce qui accomplit mes projets) et la vie morale (ce que je dois à autrui). Le cours d'Amet distingue cinq positions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La vie morale définit la vie bonne (Platon, Kant)", t: "Une vie n'est bonne que si elle est morale. Kant : rien n'est bon sans restriction, sinon une bonne volonté (*Fondements*, 1re section) ; le bonheur n'a de valeur que mérité. Nuance sur Platon : pour lui la justice est elle-même le bien de l'âme ; il n'y a pas subordination de la vie bonne à la morale, mais identité (*République*, IV et IX)." },
            { titre: "2. La vie bonne définit la vie morale (Aristote)", t: "On demande d'abord ce qu'est une vie accomplie, puis on définit les vertus comme ce qui y conduit ou la constitue. La vie morale est une partie ou un moyen de la vie bonne." },
            { titre: "3. La vie bonne a la priorité (Nietzsche)", t: "La valeur d'une morale se juge à ce qu'elle fait de la vie : ascendante ou déclinante (*Généalogie de la morale*, 1887). Une morale qui amoindrit la vie est à rejeter ; voir la « moraline » dans « Qu'est-ce que la philosophie morale ? »." },
            { titre: "4. La vie morale a la priorité (Nagel)", t: "Dans la présentation du cours, l'impartialité s'impose à qui veut agir moralement. Nuance : chez Thomas Nagel (*Questions mortelles*, 1979 ; *Le point de vue de nulle part*, 1986), la morale incarne le point de vue impersonnel, qui rencontre sa limite dans le point de vue personnel : les deux tensions persistent sans arbitre." },
            { titre: "5. Ni l'une ni l'autre (Hume)", t: "Ni la vie bonne ni la vie morale ne s'imposent à la raison : celle-ci est « l'esclave des passions » (*Traité*, II, 3, 3). Les vertus sont les qualités utiles ou agréables à soi ou aux autres (*Enquête sur les principes de la morale*, 1751, IX) : le partage entre bien vivre et bien agir n'a pas de sens séparé." },
          ],
        },
        {
          b: "p",
          t: "Deux auteurs contemporains prolongent cette discussion. Bernard Williams (« Personnes, caractère et moralité », 1976 ; *L'éthique et les limites de la philosophie*, 1985) soutient que la morale, au sens d'un système d'obligations impartial, est une « institution particulière » qui prend trop de place : un homme qui sauve sa femme plutôt qu'un inconnu, dans un naufrage, n'a pas à se justifier par la pensée que cela est moralement permis ; cette pensée serait « une pensée de trop ». Susan Wolf (voir la section précédente) montre que la perfection morale n'est pas tout l'idéal.",
        },
        {
          b: "p",
          t: "Le rapport des deux est aussi un enjeu apologétique. Si la vie bonne n'est que ce que chacun désire, la morale n'a pas de sol ; si elle se réduit à la morale, le bonheur perd sa place. La réponse de la plupart des traditions religieuses, dont l'islam, est de faire coïncider les deux dans l'au-delà : l'ordre de la vie bonne ne se réalise pleinement qu'à la fin. Sur la querelle de ce qui rend bon (la raison ou le commandement), voir « Ḥusn et qubḥ : définitions et trois sens ».",
        },
        { b: "h", t: "Eudémonisme, hédonisme, utilitarisme, déontologie" },
        {
          b: "p",
          t: "Sam Harris (*The Moral Landscape*, 2010) et Michael Shermer (*The Science of Good and Evil*, 2004) reprennent, dit-on, une hypothèse aristotélicienne : l'objet de la morale est l'épanouissement des êtres conscients. Leur thèse sera discutée dans « Métaéthique, valeurs et faits ». Pour la situer, quatre mots à ne pas confondre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Eudémonisme", t: "Le bien est l'épanouissement (*eudaimonia*) de la personne ; les vertus y concourent." },
            { titre: "Hédonisme", t: "Le bien est le plaisir (et l'absence de douleur) : Aristippe, Épicure, Bentham." },
            { titre: "Utilitarisme", t: "Le bien est le plus grand bonheur du plus grand nombre : calcul des conséquences pour tous." },
            { titre: "Déontologie", t: "Le juste (le devoir) prime le bien : certaines actions sont dues ou interdites quelles que soient les conséquences." },
          ],
        },
        {
          b: "piege",
          titre: "Harris et Shermer ne sont pas eudémonistes au sens strict",
          t: "Le bien-être des êtres conscients qu'ils retiennent, comptabilisé pour tous, est proche de l'utilitarisme ; l'*eudaimonia* aristotélicienne est l'accomplissement d'une vie humaine par la vertu. L'étiquette « aristotélicienne » est donc large.",
        },
        { b: "h", t: "Sagesse et vertu : la dignité d'être heureux" },
        {
          b: "p",
          t: "Cournarie et Amet insistent sur une distinction : la sagesse (art d'être heureux, prudence) et la vertu (disposition morale) ne se confondent pas. Kant (*Critique de la raison pratique*, 1788) : la morale n'est pas à proprement parler la doctrine qui nous enseigne comment nous rendre heureux, mais comment nous devons nous rendre dignes du bonheur. Alain en tire un mot : la morale n'est que le sentiment de la dignité. L'argument est simple.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le vertueux peut devoir sacrifier son bonheur, sa santé, jusqu'à sa vie.",
            "Le sage cherche la tranquillité et le bien-être, que le sacrifice compromet.",
            "Donc, en morale, la dignité l'emporte sur la prudence : ce que je dois ne se règle pas sur ce qui me rend heureux.",
          ],
        },
        {
          b: "p",
          t: "Le cours évoque, pour caractériser le sage, des figures aussi différentes que Pascal (qui note la difficulté de se tenir au temps présent) et Rousseau (rester à sa place dans l'ordre des choses). La thèse de fond demeure : une vie sage et une vie vertueuse peuvent diverger. Pour Kant, le **souverain bien** est la réunion de la vertu et d'un bonheur proportionné, que seule la foi en un Dieu juste rend pensable (le « postulat » de Dieu et de l'immortalité, que le chapitre « Métaéthique, valeurs et faits » replace dans le débat sur la morale et la religion).",
        },
        {
          b: "ex",
          titre: "Une agression dans le métro",
          t: "Dans une rame, un homme en agresse un autre, qui crie. Que prescrivent respectivement la prudence, la vertu de courage et le devoir ? La prudence conseille de ne pas s'interposer : on risque sa vie. Le courage, tel que l'entend Aristote, n'est ni lâcheté ni témérité : il ne conseille pas de se jeter sans arme sur un groupe armé, mais d'agir selon ce qu'un homme prudent jugerait juste (appeler, alerter, s'interposer si le risque est mesuré). Le devoir de porter secours est, en droit français, borné par le risque : l'assistance à personne en danger n'est exigée que si l'on peut intervenir sans risque pour soi ni pour les tiers (Code pénal, art. 223-6). Le « vertueux imprudent » que décrit le cours est donc moins Aristote que le saint ou le héros de la section précédente.",
        },
        {
          b: "p",
          t: "Reste que la vertu peut exiger plus : voir plus haut la supererogation, et, dans « Déontologie et conséquentialisme », les devoirs parfaits et imparfaits de Kant.",
        },
        { b: "h", t: "La morale dans le quotidien imparfait (Éric Weil)" },
        {
          b: "p",
          t: "Éric Weil (*Philosophie morale*, Vrin, 1961, p. 85-86) renverse l'idée qu'une grande théorie est nécessaire. La vie morale ordinaire est plus simple que les discussions des philosophes : personne n'a besoin d'un traité pour savoir qu'il ne faut pas tuer ni voler. Les vrais problèmes sont des conflits concrets : lequel de deux malheureux secourir ? à qui doit-on fidélité, à sa famille ou à sa communauté ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La plupart des questions morales ne portent pas sur le principe mais sur des conflits de devoirs concrets.",
            "La morale se réalise dans un monde historique donné, plus ou moins proche de l'universalité.",
            "Donc elle a pour devoir de chercher la justice ici et maintenant, et sa grandeur tient à ce qu'elle ne vaut que pour des êtres finis, besogneux et passionnés.",
          ],
        },
        {
          b: "p",
          t: "Weil en tire : « celui qui se contente de vouloir le bien sans faire le nécessaire est le pire ennemi de la morale ». C'est la leçon contre la belle âme (voir « Qu'est-ce que la philosophie morale ? »). Les conflits d'obligations sont étudiés aux chapitres « Déontologie et conséquentialisme » (conflits de devoirs et dilemmes) et « Les paradoxes déontiques » (logique « Logique déontique »).",
        },
        {
          b: "retenir",
          t: [
            "Cinq positions sur le rapport vie bonne / vie morale : Platon et Kant, Aristote, Nietzsche, Nagel, Hume ; chacune demande des nuances.",
            "Eudémonisme, hédonisme, utilitarisme et déontologie sont quatre familles distinctes.",
            "Kant : la morale enseigne à se rendre digne du bonheur ; la sagesse et la vertu peuvent diverger, et le courage se règle par la phronèsis.",
            "Éric Weil : la morale ordinaire est faite de conflits concrets dans un monde imparfait.",
          ],
        },
      ],
    },
    {
      id: "ricoeur",
      titre: "Ricœur : estime de soi, sollicitude, justice",
      blocs: [
        {
          b: "p",
          t: "Le premier chapitre a situé Paul Ricœur (1913-2005) dans la discussion sur éthique et morale. Voici le détail de sa **visée éthique**, première des trois étapes de sa « petite éthique » (*Soi-même comme un autre*, 1990, 7e étude), qu'il définit ainsi : la visée de la vie bonne, avec et pour autrui, dans des institutions justes. Trois moments, par une extension progressive du *soi* à l'autre proche, puis à chacun.",
        },
        { b: "h", t: "Estime de soi" },
        {
          b: "def",
          titre: "estime de soi",
          t: "L'**estime de soi** est, chez Ricœur, le moment réflexif de la visée éthique : la capacité reconnue d'agir pour des raisons (motivation) et d'être l'auteur de ses actes (responsabilité, imputation). Elle porte sur le *pouvoir d'être à l'initiative* de son action. Elle n'est pas l'égoïsme : on s'estime comme un agent capable (de parler, d'agir, de raconter, de s'imputer ses actes), non comme tel individu préférable à d'autres.",
        },
        {
          b: "p",
          t: "Le point de départ est aristotélicien : l'action est l'objet d'un jugement sur ce que l'on a voulu. Seuls les actes **volontaires** appellent l'éloge ou le blâme ; les involontaires appellent l'indulgence ou la pitié (*EN*, III, 1, 1109b30-34). Pour qu'on puisse estimer quelqu'un, il faut donc qu'il soit l'auteur de son acte : sans cette imputabilité, il n'y a ni mérite ni faute. L'estime de soi est le sentiment du même pouvoir en première personne.",
        },
        {
          b: "piege",
          titre: "Soi et moi, estime et respect",
          t: "Ricœur distingue l'**idem** (l'identité de ce qui reste le même) de l'**ipse** (l'identité de qui se tient promesse à soi-même). Le *soi* de la visée éthique est l'*ipse*. Il distingue aussi l'**estime de soi** (versant éthique, optatif : puissé-je bien vivre) du **respect de soi** (versant moral, impératif, kantien, de la personne comme fin).",
        },
        { b: "h", t: "Sollicitude" },
        {
          b: "def",
          titre: "sollicitude",
          t: "La **sollicitude** est le souci de l'autre comme d'un autre soi : soin, attention, bienveillance spontanée. Elle étend la visée éthique du *je* au *tu*. Son régime est la **réciprocité**, que les Anciens appellent amitié.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans l'égalité : l'amitié", t: "Elle échange des estimes. C'est l'amitié des Anciens, d'Aristote (*EN*, VIII-IX) à Épicure : voir la dernière section de ce chapitre." },
            { titre: "Dans l'inégalité : maître et élève", t: "Le souci du maître est compensé par la reconnaissance de l'élève : l'inégalité du savoir est corrigée par la gratitude." },
            { titre: "Dans la souffrance : la compassion", t: "Le soulagement de celui qui souffre est compensé par la gratitude de celui qui est soulagé. L'asymétrie est la plus grande ; la sollicitude y devient un « souffrir avec »." },
          ],
        },
        {
          b: "p",
          t: "Emmanuel Lévinas (*Totalité et infini*, 1961) renverse cet ordre : c'est le visage d'autrui qui interrompt et limite l'expansion du moi, et la morale commence par l'autre, sans réciprocité préalable. Ricœur reconnaît la force de l'objection et en tient compte : l'autre n'est pas seulement un autre moi, il est aussi l'occasion d'un appel (« tu ne tueras pas »). L'éthique de la sollicitude est reprise sous le nom d'éthique du *care*, étudiée au chapitre « Justice, droits, responsabilité et éthique appliquée ».",
        },
        { b: "h", t: "Justice" },
        {
          b: "def",
          titre: "justice (suum cuique tribuere)",
          t: "La **justice** est le troisième moment : la disposition à *rendre à chacun le sien* (*suum cuique tribuere*, formule d'Ulpien, juriste romain, puis de Cicéron), non à donner le même à tous. Elle étend le souci d'autrui du *tu* au *chacun* : le tiers, qu'on ne rencontre pas, et que médiatisent des **institutions**.",
        },
        {
          b: "p",
          t: "Chez Aristote (*EN*, V), la justice particulière est une égalité proportionnelle : la justice **distributive** répartit les honneurs et les biens selon le mérite, par une proportion géométrique ; la justice **corrective** rétablit l'égalité arithmétique après un tort. Ricœur y ajoute un principe : la justice commence souvent par la **plainte**. Le sens de l'injuste précède et éclaire celui du juste, car la justice manque plus souvent que l'injustice ne règne (*Soi-même comme un autre*, 9e étude, p. 231). Le jugement de Salomon (1 Rois 3, 16-28) s'ouvre par la plainte de deux femmes qui disent « l'enfant est à moi » ; le roi y répond par un jugement en situation, preuve que la justice doit trancher entre prétentions.",
        },
        {
          b: "p",
          t: "Pourquoi la justice appartient-elle à la visée éthique plutôt qu'à la seule morale ? L'argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une vie bonne est une vie avec et pour autrui.",
            "La vie avec autrui est organisée par des institutions (lois, usages, répartition des charges).",
            "Des institutions injustes ruinent les conditions de la reconnaissance et des capacités.",
            "Donc on ne peut pas bien vivre dans des institutions injustes.",
          ],
        },
        {
          b: "p",
          t: "**Objections.** (1) Épictète, esclave, était intérieurement libre : le stoïcien répond que la vie bonne ne dépend pas des institutions. Ricœur répond que la liberté intérieure ne suffit pas, puisque l'« avec autrui » est un bien. (2) Theodor Adorno écrit, dans *Minima Moralia* (1951, § 18), qu'il n'y a pas de vie juste dans la fausse : la formule radicalise la prémisse 3. (3) Trop d'optimisme sur le consensus : les institutions justes de l'un sont injustes pour l'autre ; ce sera le débat du chapitre « Justice, droits, responsabilité et éthique appliquée » (Rawls, voile d'ignorance).",
        },
        {
          b: "rem",
          t: "L'articulation de la visée éthique avec la norme morale (l'impératif, l'épreuve du mal) et avec la sagesse pratique (le retour à l'éthique devant le conflit) est exposée dans « Qu'est-ce que la philosophie morale ? », section sur l'éthique et la morale ; elle n'est pas répétée ici.",
        },
        {
          b: "retenir",
          t: [
            "La visée éthique de Ricœur : estime de soi, sollicitude, justice, avec et pour autrui, dans des institutions justes.",
            "Estime de soi : pouvoir d'agir et d'être l'auteur de ses actes ; seul le volontaire est digne d'éloge ou de blâme (Aristote) ; l'*ipse* n'est pas l'égoïsme.",
            "Sollicitude : réciprocité dans l'amitié, gratitude dans la relation maître-élève, compassion dans la souffrance ; Lévinas la renverse.",
            "Justice : rendre à chacun le sien, par une égalité proportionnelle ; elle commence par le sens de l'injuste.",
          ],
        },
      ],
    },
    {
      id: "autrui",
      titre: "L'autre : amitié, attention, fraternité",
      blocs: [
        {
          b: "p",
          t: "Qu'est-ce que la vie bonne doit à autrui ? Le dernier volet du cours d'Amet rassemble quatre maximes sur les relations avec les autres. Elles prolongent la sollicitude de Ricœur par des figures de la tradition : l'amitié, l'amour qui vainc la haine, la fraternité, l'attention.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote", t: "L'amitié est une vertu, ou s'accompagne de vertu (*EN*, VIII, 1)." },
            { titre: "Spinoza", t: "La haine doit être vaincue par l'amour et la générosité (*Éthique*, IV, 46)." },
            { titre: "Voltaire", t: "« Puissent tous les hommes se souvenir qu'ils sont frères ! » (*Traité sur la tolérance*, 1763, « Prière à Dieu »)." },
            { titre: "Jankélévitch", t: "La tolérance est une solution passable : faute de pouvoir s'aimer, on se supporte." },
          ],
        },
        { b: "h", t: "L'amitié chez les Anciens" },
        {
          b: "p",
          t: "Aristote distingue trois amitiés selon ce qui les fonde : l'**utilité**, le **plaisir** et la **vertu** (*EN*, VIII, 3). Seule la dernière, entre gens de bien semblables, est complète : chacun aime l'autre pour lui-même, et elle dure autant que leur caractère. L'ami est « un autre soi-même » (IX, 4 et 9), et l'homme heureux a besoin d'amis, car l'activité vertueuse se vit mieux en partageant (IX, 9). Sur Épicure, pour qui l'amitié est le plus grand bien que procure la sagesse, voir plus haut. Montaigne en donne la forme extrême, parlant de La Boétie : « Parce que c'était lui, parce que c'était moi » (*Essais*, I, 28).",
        },
        {
          b: "def",
          titre: "aimer pour son frère ce qu'on aime pour soi",
          t: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ — « Aucun de vous ne croit vraiment tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même » (al-Bukhārī, 13 ; Muslim, 45).",
        },
        {
          b: "p",
          t: "Le hadith fait de cette générosité réciproque une condition de la foi accomplie. Elle ressemble à la règle d'or, étudiée au chapitre « Déontologie et conséquentialisme ».",
        },
        { b: "h", t: "Spinoza : la haine vaincue par l'amour" },
        {
          b: "p",
          t: "Spinoza (*Éthique*, IV, 46) : celui qui vit sous la conduite de la raison s'efforce de compenser par l'amour, ou par la générosité, la haine, la colère, le mépris que l'autre a pour lui. La **générosité** (*generositas*) est, pour lui (III, 59, scolie), le désir par lequel chacun s'efforce, sous la conduite de la seule raison, d'aider les autres hommes et de se les unir par l'amitié. La raison commande de rendre l'autre meilleur, car, pour qui est conduit par la raison, rien n'est plus utile à l'homme que l'homme (IV, 35, corollaire).",
        },
        {
          b: "def",
          titre: "moralité (pietas) chez Spinoza",
          t: "« J'appelle moralité le désir de faire du bien qui tire son origine de ce que nous vivons sous la conduite de la raison » (*Éthique*, IV, 37, scolie 1). Le mot latin est *pietas*, que la traduction d'Appuhn rend par « moralité » : il s'agit du désir de bien faire qui naît de la raison, non de la passion.",
        },
        {
          b: "p",
          t: "Spinoza distingue ainsi un bien-faire rationnel d'un bien-faire passionnel : la pitié est, selon lui, un mal chez l'homme qui vit sous la conduite de la raison (IV, 50), car elle est une tristesse. Cette éthique s'oppose à la morale du devoir (voir « Qu'est-ce que la philosophie morale ? », section sur Spinoza et Deleuze).",
        },
        { b: "h", t: "Altruisme et religion de l'Humanité (Comte)" },
        {
          b: "p",
          t: "Auguste Comte (1798-1857) forge le mot **altruisme** : vivre pour autrui est, pour lui, le principe de la morale positive. Il en tire une « religion de l'Humanité » (*Système de politique positive*, 1851-1854 ; *Catéchisme positiviste*, 1852) dont l'objet est le **Grand-Être**, ensemble des êtres humains passés, présents et futurs qui concourent au perfectionnement de l'espèce. Sa formule : « L'amour pour principe, l'ordre pour base et le progrès pour but ». Les trois ordres de la vie (affection, spéculation, action) sont au service du Grand-Être.",
        },
        {
          b: "piege",
          titre: "Comte n'est pas le positivisme logique",
          t: "Le positivisme de Comte (XIXe siècle) est une philosophie de l'histoire et de la société. Il ne doit pas être confondu avec le positivisme logique du Cercle de Vienne (XXe siècle), traité dans le domaine « Philosophie des sciences ».",
        },
        {
          b: "p",
          t: "L'altruisme comme principe moral appelle une objection : on ne peut vivre pour autrui sans être d'abord un soi qui vit. Le débat entre égoïsme et altruisme est étudié, dans la perspective ashʿarite et muʿtazilite, au chapitre « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » (altruisme et sympathie).",
        },
        { b: "h", t: "Fraternité et tolérance" },
        {
          b: "p",
          t: "La **fraternité** est l'un des trois termes de la devise républicaine (1848). Voltaire, à la fin de son *Traité sur la tolérance* (1763), prie Dieu de faire que les hommes se souviennent qu'ils sont frères : les différences d'usages, de langues, de religions ne justifient pas la haine. Jankélévitch propose un minimum : la **tolérance**, solution passable, faute de mieux, en attendant que les hommes puissent s'aimer. Il s'agit d'un constat de sagesse : on commence par ne pas se nuire.",
        },
        {
          b: "p",
          t: "Le Coran fonde la fraternité sur deux plans. Entre croyants : « Les croyants ne sont que des frères : réconciliez vos deux frères » (49:10). Entre tous les hommes, il rappelle l'origine commune et la diversité des peuples, voulue pour qu'ils se connaissent, et il fait de la piété, non de la naissance, le critère d'excellence.",
        },
        {
          b: "def",
          titre: "afin que vous vous connaissiez",
          t: "يَٰٓأَيُّهَا ٱلنَّاسُ إِنَّا خَلَقْنَٰكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَٰكُمْ شُعُوبًا وَقَبَآئِلَ لِتَعَارَفُوٓا۟ إِنَّ أَكْرَمَكُمْ عِندَ ٱللَّهِ أَتْقَىٰكُمْ إِنَّ ٱللَّهَ عَلِيمٌ خَبِيرٌ — « Ô hommes ! Nous vous avons créés d'un mâle et d'une femelle, et Nous avons fait de vous des peuples et des tribus afin que vous vous connaissiez les uns les autres. Le plus noble d'entre vous auprès de Dieu est le plus pieux » (Coran 49:13).",
        },
        {
          b: "p",
          t: "Chez Kant, l'humanité est une fin en soi : sa dignité limite l'usage qu'on peut faire d'autrui (voir « Déontologie et conséquentialisme »). Chez Karl Jaspers (*Essais philosophiques*), le salut est personnel, mais il ne s'obtient pas seul : l'homme a besoin de l'homme, son compagnon de route. Le monde ne sera sauvé que si chacun réalise le salut en soi ; Jaspers reprend une formule qu'il attribue à Nietzsche, « la vérité commence à deux ». Ces deux formules illustrent, plus qu'elles ne démontrent, que le souci d'autrui n'est pas un moyen de se sauver, mais ne se dissocie pas du salut.",
        },
        { b: "h", t: "L'attention (Simone Weil)" },
        {
          b: "p",
          t: "Simone Weil (1909-1943), dans *Attente de Dieu* (1950), fait de l'**attention** la forme la plus pure de la générosité. La capacité de prêter attention à un malheureux est très rare et très difficile ; la plénitude de l'amour du prochain consiste à pouvoir lui demander : « Quel est ton tourment ? ». Il s'agit de reconnaître le malheureux comme un homme semblable à nous, et non comme un exemplaire d'une catégorie sociale, frappé par le malheur d'une marque propre. Elle s'oppose à la bienfaisance abstraite, qui donne sans regarder.",
        },
        {
          b: "p",
          t: "Cette attention annonce l'éthique du *care*. Elle suppose aussi un souci de soi : le cours rappelle, par une note d'Alain (*Propos sur le bonheur*, 1928), que ce que nous pouvons faire pour ceux qui nous aiment, c'est encore d'être heureux. Le bonheur n'est pas un luxe égoïste, mais une manière de ne pas charger les autres. Ricœur lie de même l'estime de soi et la sollicitude : voir la section précédente.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : trois amitiés (utilité, plaisir, vertu), l'ami est un autre soi-même ; Épicure : l'amitié est le plus grand bien ; le hadith d'al-Bukhārī : aimer pour son frère ce qu'on aime pour soi.",
            "Spinoza : la moralité (pietas) est le désir de bien faire né de la raison ; la haine se vainc par l'amour.",
            "Comte forge l'altruisme et la religion de l'Humanité ; Voltaire et Jankélévitch : fraternité et tolérance ; le Coran : fraternité des croyants et connaissance mutuelle des peuples.",
            "Simone Weil : l'attention au malheureux, demander « quel est ton tourment ? » ; l'amitié, l'attention et la tolérance forment le bas de l'échelle d'une éthique du souci d'autrui.",
          ],
        },
      ],
    },
  ],
  exercices: [
    qcm("e01", 1, ["eudemonisme"], "Que désigne l'eudaimonia chez Aristote ?", [
      o("Une vie accomplie : l'activité de l'âme conforme à la vertu, dans une vie complète.", "C'est la fin complète et suffisante (EN, I, 7).", true),
      o("Le plaisir éprouvé à un moment précis.", "L'eudaimonia n'est pas un état d'humeur passager : on n'est pas heureux en un jour."),
      o("La tranquillité obtenue en suspendant son jugement.", "C'est l'ataraxie de Pyrrhon, non le bonheur aristotélicien."),
      o("L'obéissance au devoir sans égard à la félicité.", "Cette idée est kantienne ; Aristote définit le bonheur par l'activité vertueuse."),
    ]),
    vf("e02", 1, ["eudemonisme"], "L'eudémonisme est la thèse que la fin dernière de la vie est le plaisir immédiat.", false, "L'eudémonisme prend pour fin l'eudaimonia, vie accomplie. Seuls certains eudémonistes (Épicure) la définissent par le plaisir, et d'une manière toute différente du plaisir immédiat."),
    vf("e03", 1, ["callicles"], "Pour Calliclès, vivre bien, c'est laisser ses désirs grandir et pouvoir les satisfaire.", true, "C'est la thèse du Gorgias (491e-492c) : la tempérance est une convention des faibles."),
    nb("e04", 1, ["vertus-cardinales"], "Combien de vertus cardinales la tradition platonicienne et chrétienne compte-t-elle ?", 4, "Prudence, justice, courage, tempérance."),
    vf("e05", 1, ["epicure"], "Pour Épicure, le plaisir qui est la fin consiste d'abord dans les jouissances des sens, goûtées sans retenue.", false, "Il prévient lui-même le contresens : il s'agit de l'absence de douleur du corps et de trouble de l'âme (Lettre à Ménécée, 131)."),
    qcm("e06", 1, ["vertu-aristote"], "Où se situe le courage selon Aristote ?", [
      o("Entre la lâcheté et la témérité.", "Le courageux craint ce qu'il faut, quand il faut (EN, III, 6-9).", true),
      o("Dans l'absence de toute peur.", "Qui ne craint rien est téméraire, non courageux."),
      o("Dans l'excès d'audace.", "Cet excès est la témérité, un vice."),
      o("Dans l'obéissance à la loi seule.", "La vertu est une disposition du caractère, non la simple obéissance."),
    ]),
    nb("e07", 1, ["scheler"], "Combien de niveaux compte la hiérarchie des valeurs de Scheler présentée dans le chapitre ?", 4, "Sensibles, vitales, spirituelles et valeurs du saint."),
    qcm("e08", 2, ["stoicisme"], "Selon Épictète (Manuel, § 1), laquelle de ces choses dépend de nous ?", [
      o("Nos jugements, nos désirs, nos actions.", "Ce sont nos propres œuvres ; elles seules sont libres.", true),
      o("Notre fortune.", "Elle ne dépend pas de nous."),
      o("Notre réputation.", "Elle dépend du jugement d'autrui."),
      o("Notre corps et sa santé.", "Le corps, exposé à la maladie, ne dépend pas de nous."),
    ]),
    qcm("e09", 2, ["callicles"], "À quoi sert, dans le Gorgias, l'image des jarres percées ?", [
      o("À montrer qu'une vie de désirs insatiables ne s'accomplit jamais.", "Remplir sans cesse des jarres percées figure un mal sans fin.", true),
      o("À prouver que la justice est une convention.", "C'est la thèse de Calliclès, non l'effet de l'image."),
      o("À démontrer qu'il faut s'abstenir de tout plaisir.", "Socrate ne condamne pas tout plaisir : il subordonne l'agréable au bien."),
      o("À fonder le droit du plus fort.", "L'image s'oppose à cette thèse."),
    ]),
    vf("e10", 2, ["phronesis", "sagesse"], "Pour Aristote, la phronèsis désigne la sagesse théorique.", false, "La sagesse théorique est la sophia ; la phronèsis est la sagesse pratique, portant sur l'action (EN, VI)."),
    qcm("e11", 2, ["vertus-cardinales"], "Laquelle de ces vertus est cardinale ?", [
      o("La prudence.", "Elle est l'une des quatre cardinales.", true),
      o("La foi.", "Elle est théologale (1 Co 13, 13)."),
      o("L'espérance.", "Elle est théologale."),
      o("La charité.", "Elle est théologale."),
    ]),
    nb("e12", 2, ["epicure"], "Combien de classes de désirs Épicure distingue-t-il ?", 3, "Naturels et nécessaires, naturels et non nécessaires, ni naturels ni nécessaires (vains)."),
    vf("e13", 2, ["ricoeur"], "Chez Ricœur, l'estime de soi est une forme d'égoïsme.", false, "Elle est la capacité d'agir pour des raisons et d'être l'auteur de ses actes ; on s'estime comme agent, non comme tel individu."),
    qcm("e14", 2, ["autrui"], "Qui dit que l'amitié est une vertu ou s'accompagne de vertu ?", [
      o("Aristote.", "EN, VIII, 1.", true),
      o("Voltaire.", "Il parle de fraternité et de tolérance."),
      o("Comte.", "Il forge l'altruisme."),
      o("Descartes.", "Il définit le souverain bien comme résolution ferme."),
    ]),
    vf("e15", 2, ["juste"], "La syndérèse est le nom que la scolastique donne à la contrition.", false, "C'est l'habitus des premiers principes de la raison pratique (Thomas d'Aquin), qui fonde la conscience ; la contrition est une autre notion."),
    nb("e16", 2, ["autrui"], "Combien de sortes d'amitié Aristote distingue-t-il ?", 3, "L'utilité, le plaisir, la vertu (EN, VIII, 3)."),
    qcm("e17", 3, ["vertu-aristote"], "Pourquoi le milieu aristotélicien est-il « relatif à nous » ?", [
      o("Parce qu'il varie selon la personne et la situation, comme la ration de l'athlète Milon.", "EN, II, 6 : le milieu n'est pas le milieu arithmétique.", true),
      o("Parce que chacun choisit le milieu qui lui plaît.", "Le milieu est déterminé par la raison de l'homme prudent, non par le goût."),
      o("Parce qu'il est la moyenne des conduites d'un peuple.", "Il n'est pas statistique."),
      o("Parce qu'il n'existe que pour certains peuples.", "Aucun texte ne le dit ; il est relatif à la personne et à la situation."),
    ]),
    qcm("e18", 3, ["phronesis"], "Quelle est la différence entre le continent (enkratēs) et le tempérant ?", [
      o("Le continent a de mauvais désirs qu'il domine, le tempérant n'en a plus ou les a en accord avec la raison.", "EN, VII : la continence est une demi-vertu.", true),
      o("Le continent cède à la passion, le tempérant la domine.", "C'est l'incontinent qui cède."),
      o("Le continent est sans désirs.", "C'est le tempérant qui est en accord avec la raison."),
      o("Il n'y a aucune différence.", "La différence est décisive pour Aristote."),
    ]),
    qcm("e19", 3, ["scheler"], "Dans quel ordre croissant Scheler range-t-il les valeurs ?", [
      o("Sensibles, vitales, spirituelles, du saint.", "Du plus bas au plus haut.", true),
      o("Du saint, spirituelles, vitales, sensibles.", "C'est l'ordre inverse (décroissant)."),
      o("Vitales, sensibles, du saint, spirituelles.", "Cet ordre ne correspond à aucune hiérarchie de Scheler."),
      o("Spirituelles, sensibles, du saint, vitales.", "Les valeurs sensibles sont les plus basses."),
    ]),
    vf("e20", 3, ["stoicisme"], "Pour les stoïciens, la santé et la richesse sont des indifférents que l'on peut préférer, non des biens.", true, "Seule la vertu est un bien ; les indifférents sont préférables ou à rejeter."),
    qcm("e21", 3, ["epicure"], "Quel rôle les vertus ont-elles chez Épicure ?", [
      o("Elles sont inséparables de la vie heureuse, qu'elles rendent possible en permettant un plaisir stable.", "Lettre à Ménécée, 132.", true),
      o("Elles sont le seul bien, indépendamment du plaisir.", "C'est la thèse stoïcienne."),
      o("Elles sont des conventions de faibles.", "C'est la thèse de Calliclès."),
      o("Elles sont inutiles au sage.", "Épicure fait de la prudence le principe de toutes les vertus."),
    ]),
    qcm("e22", 3, ["juste"], "Pourquoi Kant juge-t-il qu'on ne peut jamais être sûr d'avoir agi par pur devoir ?", [
      o("Parce qu'un motif caché, l'amour de soi, peut se dissimuler derrière le devoir sans que la conscience le démasque.", "Fondements, 2e section.", true),
      o("Parce que le devoir n'existe pas.", "Kant affirme le devoir ; il doute seulement qu'on puisse en avoir la certitude."),
      o("Parce qu'il refuse la distinction entre devoir et inclination.", "Il l'établit au contraire."),
      o("Parce que les actes n'ont pas de conséquences.", "Les conséquences ne sont pas en cause."),
    ]),
    vf("e23", 3, ["vie-bonne-morale"], "Pour Aristote, la vie morale se définit à partir de la vie bonne.", true, "On demande d'abord ce qu'est une vie accomplie ; la vertu en est la condition ou le constituant."),
    qcm("e24", 3, ["callicles", "vie-bonne-morale"], "Selon Kant (Critique de la faculté de juger, § 5), pour qui vaut le « bon » ?", [
      o("Pour tout être raisonnable.", "Le bon a une valeur objective.", true),
      o("Pour tout animal.", "C'est l'agréable."),
      o("Pour l'homme seul, comme être animal et raisonnable.", "C'est le beau."),
      o("Pour le seul individu qui l'éprouve.", "Cela ne vaut pour aucune des trois satisfactions."),
    ]),
    qcm("e25", 3, ["juste"], "Que signifie qu'une vertu est amissible ?", [
      o("Qu'elle peut se perdre.", "Amissible vient de amittere, perdre ; inamissible : qui ne peut être perdu.", true),
      o("Qu'elle est innée.", "Cela n'a aucun rapport avec la perte."),
      o("Qu'elle est parfaite d'origine.", "C'est l'idée de perfection originelle, non d'amissibilité."),
      o("Qu'elle ne s'acquiert que par la grâce.", "Cette idée est théologique et ne définit pas le mot."),
    ]),
    qcm("e26", 4, ["callicles"], "Quelle objection fait la plus grande difficulté à l'argument de Socrate contre Calliclès ?", [
      o("La prémisse que le bien est l'ordre n'est pas partagée par Calliclès, et plusieurs concessions sont arrachées à l'interlocuteur.", "L'argument n'est contraignant que pour qui admet ses prémisses.", true),
      o("Socrate ne connaît pas la justice.", "Le texte ne le dit pas."),
      o("Calliclès a réfuté Socrate à la fin du dialogue.", "À partir de 505c, Socrate poursuit seul."),
      o("Il n'y a pas d'argument dans le Gorgias.", "Il y en a plusieurs."),
    ]),
    qcm("e27", 4, ["vertus-contemporaine"], "À quelle condition l'éthique des vertus est-elle une théorie indépendante, selon Ogien ?", [
      o("Si la vertu est le but ultime de la morale, non seulement un moyen d'agir juste ou de produire du bien.", "L'Éthique aujourd'hui, p. 62-63.", true),
      o("Si elle rejette toute règle générale.", "Ce rejet ne suffit pas à faire d'elle une théorie indépendante."),
      o("Si elle se limite à Aristote.", "Elle compte aussi Anscombe, Foot, MacIntyre et d'autres."),
      o("Si elle remplace le bonheur par le plaisir.", "Cela n'a pas de rapport avec la condition."),
    ]),
    qcm("e28", 4, ["sagesse"], "Quelle correction apporte le chapitre à la définition de l'agnosticisme par l'auteur du lexique ?", [
      o("L'agnosticisme (Huxley, 1869) suspend le jugement sur Dieu ; il ne dit pas que le monde advient de lui-même.", "Cette dernière thèse est celle du matérialisme ou de l'athéisme.", true),
      o("L'agnosticisme est la foi en Dieu.", "C'est faux."),
      o("L'agnosticisme est l'athéisme militant.", "L'athéisme nie Dieu ; l'agnosticisme suspend."),
      o("L'agnosticisme date de l'Antiquité.", "Le mot est de Huxley, en 1869."),
    ]),
    qcm("e29", 4, ["stoicisme"], "À qui doit-on l'expression amor fati ?", [
      o("À Nietzsche, bien que Marc Aurèle conseille déjà d'aimer ce qui arrive.", "Le gai savoir, § 276.", true),
      o("À Marc Aurèle.", "Il donne le conseil, pas l'expression latine."),
      o("À Épictète.", "Il distingue ce qui dépend de nous."),
      o("À Sénèque.", "Il est stoïcien mais l'expression n'est pas de lui."),
    ]),
    qcm("e30", 4, ["phronesis", "vertu-aristote"], "Pourquoi Aristote distingue-t-il la phronèsis de l'habileté (deinotēs) ?", [
      o("L'habile trouve les moyens d'une fin quelconque ; le prudent vise une fin bonne.", "EN, VI, 12.", true),
      o("Parce que l'habile est vertueux.", "Il peut servir une mauvaise fin."),
      o("Parce que la prudence est la sagesse théorique.", "Ce rôle est celui de la sophia."),
      o("Parce que la prudence ne délibère pas.", "Elle est l'art de bien délibérer."),
    ]),
    vf("e31", 4, ["vertus-contemporaine"], "L'objection situationniste soutient que la conduite dépend davantage des circonstances que de traits de caractère stables.", true, "Elle s'appuie sur des expériences (Milgram, Darley et Batson)."),
    qcm("e32", 4, ["ricoeur"], "Que signifie « suum cuique tribuere » dans la visée de la justice chez Ricœur ?", [
      o("Rendre à chacun le sien, selon sa part et sa différence, non le même à tous.", "Justice proportionnelle (Aristote, EN, V).", true),
      o("Donner à tous la même chose.", "Ce serait l'égalité arithmétique, non la justice proportionnelle."),
      o("Obéir aux lois quelles qu'elles soient.", "Ce n'est pas le sens de la formule."),
      o("Se récompenser soi-même.", "Elle porte sur les autres."),
    ]),
    nb("e33", 4, ["vertus-contemporaine"], "En quelle année Elizabeth Anscombe publie-t-elle « La philosophie morale moderne » ?", 1958, "L'article marque le retour de l'éthique des vertus."),
    qcm("e34", 5, ["vie-bonne-morale"], "Quelle correction faut-il apporter à l'attribution à Platon de la thèse que la vie morale définit la vie bonne ?", [
      o("Pour Platon, la justice est elle-même le bien de l'âme : il y a identité, non subordination.", "République, IV et IX.", true),
      o("Platon soutient l'opposé de Kant.", "Cela n'est pas exact."),
      o("Platon ne parle pas de justice.", "Il lui consacre la République."),
      o("Platon est hédoniste.", "Il s'oppose au plaisir comme mesure du bien dans le Gorgias."),
    ]),
    qcm("e35", 5, ["scheler"], "Quelle objection Hartmann adresse-t-il à une hiérarchie stricte des valeurs ?", [
      o("Les valeurs plus hautes sont moins fortes : les valeurs basses conditionnent les autres.", "Éthique, 1926.", true),
      o("Les valeurs plus basses sont les plus hautes.", "Il ne dit pas cela."),
      o("Il n'y a pas de valeurs.", "Il est réaliste sur les valeurs."),
      o("Les valeurs sont toutes égales.", "Il admet une hauteur, mais la distingue de la force."),
    ]),
    qcm("e36", 5, ["autrui"], "Quelle est, selon Simone Weil, la plénitude de l'amour du prochain ?", [
      o("Pouvoir lui demander : « Quel est ton tourment ? ».", "Attente de Dieu : l'attention au malheureux.", true),
      o("Lui faire un don généreux.", "La bienfaisance abstraite donne sans regarder."),
      o("Le tolérer sans lui parler.", "C'est la tolérance de Jankélévitch."),
      o("Le convertir à sa foi.", "Ce n'est pas la thèse de Weil."),
    ]),
    qcm("e37", 5, ["ricoeur"], "Quelle prémisse du raisonnement « on ne peut vivre bien dans des institutions injustes » Adorno radicalise-t-il ?", [
      o("Celle que des institutions injustes ruinent les conditions de la vie bonne.", "Minima Moralia, § 18 : il n'y a pas de vie juste dans la fausse.", true),
      o("Celle que la vie bonne est avec autrui.", "Elle n'est pas son objet."),
      o("Celle que tout désir est un bien.", "Elle ne figure pas dans l'argument."),
      o("Celle que l'estime de soi est un égoïsme.", "Ricœur dit le contraire."),
    ]),
    vf("e38", 5, ["juste"], "Selon Urmson, saints et héros accomplissent des actes qui vont au-delà du devoir, louables à faire sans être blâmables à omettre.", true, "C'est la supererogation (« Saints et héros », 1958)."),
    vf("e39", 5, ["phronesis"], "Pour Aristote, on peut avoir la vertu morale accomplie sans phronèsis.", false, "Il n'y a pas de vertu morale pleine sans phronèsis, ni de phronèsis sans vertu morale (EN, VI, 13)."),
    qcm("e40", 5, ["sagesse"], "Que répond Socrate à la question « la vertu s'enseigne-t-elle ? » dans le Ménon ?", [
      o("Qu'elle ne s'enseigne pas comme un savoir, et qu'elle semble une opinion vraie venue d'une faveur divine.", "Ménon, 98b-100b.", true),
      o("Qu'elle s'enseigne comme la géométrie.", "Il montre que les maîtres de vertu manquent."),
      o("Qu'elle est innée et infaillible.", "Il ne la dit pas innée."),
      o("Qu'elle est le produit des lois seules.", "Cela n'est pas sa conclusion."),
    ]),
  ],
};
