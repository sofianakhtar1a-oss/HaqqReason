import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

export const deontologieConsequentialisme: Chapitre = {
  id: "deontologie-consequentialisme",
  titre: "Déontologie et conséquentialisme",
  resume:
    "Les familles de théories normatives, Kant et l'impératif catégorique, règle d'or, Décalogue, utilitarisme, responsabilité et conviction, conflits de devoirs, double effet, devoirs prima facie de Ross.",
  notions: [
    { id: "familles", nom: "Les trois familles de théories normatives, leur vocabulaire et leurs variantes" },
    { id: "juste-bien", nom: "Éthiques du juste et éthiques du bien ; les Anciens et les Modernes" },
    { id: "impcat", nom: "Impératif hypothétique et catégorique ; agir par devoir ; la maxime" },
    { id: "formules", nom: "Les formulations de l'impératif catégorique et la procédure d'universalisation" },
    { id: "humanite", nom: "L'humanité comme fin en soi ; autonomie et règne des fins" },
    { id: "kant-soi", nom: "Devoirs envers soi, volonté sainte, postulats et religion morale" },
    { id: "regle-or", nom: "La règle d'or : formulations, traits, limites" },
    { id: "interdit", nom: "Le Décalogue, la violence et la forme de l'interdit" },
    { id: "utilitarisme", nom: "Bentham, Mill et le principe d'utilité ; les variantes de l'utilitarisme" },
    { id: "objections", nom: "Les objections classiques : chirurgien, promesse, tramway, intégrité, séparation des personnes" },
    { id: "exigence", nom: "L'exigence de l'impartialité, le spectateur impartial et la surérogation" },
    { id: "nuisance", nom: "Le principe de non-nuisance et le minimalisme moral" },
    { id: "weber", nom: "Éthique de la conviction et éthique de la responsabilité ; l'imputation des effets" },
    { id: "conflits", nom: "Conflits de devoirs, dilemmes, raisons relatives à l'agent" },
    { id: "double-effet", nom: "La doctrine du double effet" },
    { id: "ross", nom: "Les devoirs prima facie de Ross" },
    { id: "hetero", nom: "Hétérogénéité des principes, partialité, sagesse pratique et arbitrage" },
  ],
  sections: [
    {
      id: "familles",
      titre: "Les trois familles depuis Moore",
      blocs: [
        {
          b: "p",
          t: "Quand tu dis d'une action qu'elle est bonne ou mauvaise, sur quoi te fondes-tu ? Sur ce qu'elle produit, sur ce qu'elle respecte, ou sur ce qu'elle révèle de celui qui l'accomplit ? Les théories normatives, celles qui cherchent le principe général de nos jugements sur ce qu'il faut faire, se sont rangées derrière l'une de ces trois réponses. Ce chapitre expose les deux premières, avec leurs arguments, leurs objections et les réponses qu'on leur oppose ; la troisième, l'éthique des vertus, est traitée dans « Bonheur, sagesse et vertus ».",
        },
        { b: "h", t: "Un classement de commodité" },
        {
          b: "cartes",
          items: [
            { titre: "Le conséquentialisme", t: "On juge l'action à ses conséquences. Question directrice, selon Ruwen Ogien : « Quel est le meilleur état du monde ? ». Forme la plus connue : l'utilitarisme." },
            { titre: "Le déontologisme", t: "On juge l'action à sa conformité à un devoir. Question directrice : « Que dois-je faire ? ». Les conséquences ne tranchent pas. Forme la plus connue : le kantisme." },
            { titre: "L'éthique des vertus", t: "On juge d'abord la personne et ses dispositions : courage, justice, tempérance. Question directrice : comment vivre, et quel genre de personne devenir ? Aristote en est la référence." },
          ],
        },
        {
          b: "histoire",
          titre: "D'où vient cette tripartition ?",
          t: [
            "On la rattache souvent à George Edward Moore et à ses *Principia ethica* (1903). C'est une simplification. Le plan classique plus ancien est celui de Henry Sidgwick (*The Methods of Ethics*, 1874), qui compare trois « méthodes » : l'égoïsme, l'intuitionnisme (des devoirs) et l'utilitarisme. Moore, lui, défend un conséquentialisme qui n'est pas hédoniste (ce qu'il faut produire, c'est le bien, dont le plaisir n'est qu'une part) et refuse de tenir pour évidentes des règles de devoir toutes faites.",
            "Les mots sont plus récents que les idées. *Déontologie* (du grec *deon*, ce qu'il faut) est un mot de Bentham, dont le livre posthume *Deontology* (1834) désigne pourtant une science utilitariste du devoir. C. D. Broad oppose en 1930 les théories « déontologiques » aux théories « téléologiques » (*Five Types of Ethical Theory*). Elizabeth Anscombe forge « consequentialism » en 1958 (« Modern Moral Philosophy »), pour le critiquer, et ranime au passage l'éthique des vertus. Rawls reprend l'opposition téléologique et déontologique dans *Théorie de la justice* (1971), et la tripartition s'installe ensuite.",
          ],
        },
        {
          b: "piege",
          titre: "Deux sens de « déontologie »",
          t: "Dans l'usage courant, la déontologie d'un métier est le code de ses devoirs (déontologie médicale, des avocats, des journalistes). En philosophie morale, le déontologisme est une *théorie générale* de l'action morale. Un code professionnel peut être conçu dans l'une ou l'autre famille : ne confonds pas le mot de métier et le nom de la théorie.",
        },
        { b: "h", t: "Les deux définitions" },
        {
          b: "def",
          titre: "conséquentialisme",
          t: [
            "Le **conséquentialisme** est la famille de théories pour laquelle la valeur morale d'une action dépend uniquement de ses conséquences, appréciées par le bien-être des individus touchés : une action est bonne si ses conséquences sont les meilleures possibles. L'**utilitarisme** en est la forme la plus connue (voir la section qui lui est consacrée plus bas).",
            "Tout conséquentialisme n'est pas éthique : on peut concevoir un conséquentialisme esthétique, qui jugerait l'action à ce qu'elle ajoute de beauté au monde, ou épistémique, qui la jugerait à ce qu'elle ajoute de connaissance. Se pose alors le rapport entre la valeur éthique et les autres valeurs.",
          ],
        },
        {
          b: "def",
          titre: "déontologisme",
          t: [
            "Le **déontologisme** est la famille de théories pour laquelle une action est morale si c'est celle qu'on doit accomplir, c'est-à-dire celle que les êtres raisonnables doivent mutuellement accomplir. Les conséquences n'entrent pas dans l'évaluation, ou n'y entrent que subsidiairement.",
            "Exemples de règles : tenir ses promesses, ne pas mentir, même contre ses désirs ou ses intérêts, et même si le monde en devient moins bon. Le principe du devoir est inconditionnel : il ne dépend pas de ce qu'on veut obtenir.",
          ],
        },
        {
          b: "p",
          t: "Voici le même cas vu par les trois familles. Un ami te demande si tu aimes le cadeau qu'il t'a fait, et tu ne l'aimes pas. Le conséquentialiste pèse la peine de la vérité contre la joie du mensonge, et il peut conclure à un petit mensonge. Le déontologue examine d'abord si le devoir de véracité s'applique, et il peut conclure qu'on doit dire la vérité, avec tact. Le vertuiste demande ce que ferait une personne à la fois sincère et délicate.",
        },
        { b: "h", t: "Les variantes de chaque famille" },
        {
          b: "cartes",
          items: [
            { titre: "Déontologisme absolutiste", t: "Certains actes sont interdits sans aucune exception, quoi qu'il arrive. Exemple : « on ne doit jamais torturer, même pour sauver des vies »." },
            { titre: "Déontologisme modéré", t: "L'interdit vaut sauf devant une catastrophe : il existe un seuil au-delà duquel le devoir cesse d'être catégorique. Logiquement, c'est une obligation *défaisable* (voir « Les obligations conditionnelles », logique « Logique déontique »)." },
            { titre: "Moniste ou pluraliste", t: "Un seul principe de devoir (l'impératif catégorique de Kant), ou plusieurs devoirs irréductibles (les devoirs *prima facie* de Ross, plus bas)." },
            { titre: "Procédural ou non", t: "Les devoirs se déduisent d'une procédure (le test d'universalisation de Kant, ou un contrat), ou bien ils sont posés directement (des commandements, des intuitions)." },
            { titre: "Conséquentialisme effectif ou probable", t: "On juge l'action à ses conséquences réelles, ou à celles qu'on pouvait raisonnablement prévoir ou pressentir. Seconde version : on peut agir de son mieux et se tromper, sans avoir mal agi." },
          ],
        },
        {
          b: "rem",
          titre: "Le cas du droit islamique : un déontologisme modéré par la nécessité",
          t: [
            "Le droit islamique offre un exemple de seuil. Les interdits sont fermes, mais le texte coranique prévoit l'exception de la contrainte : après l'énoncé des viandes interdites, il ajoute :",
            "« فَمَنِ ٱضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَآ إِثْمَ عَلَيْهِ » — « Celui qui y est contraint, sans désir de transgresser ni excès, ne commet pas de péché » (Coran, 2:173, extrait).",
            "Les juristes en tirent la maxime que la nécessité rend licite l'interdit, mais seulement dans la mesure de la nécessité. Ce n'est pas un calcul libre de l'utilité : l'exception est elle-même fixée par la Loi. Pour le versant formel des statuts, voir « Les cinq qualifications ».",
          ],
        },
        { b: "h", t: "Les intuitions ordinaires comme matière première" },
        {
          b: "p",
          t: "Aucune de ces théories ne tombe du ciel : elles systématisent des jugements que nous portons déjà. C'est l'idée de Kant à l'ouverture des *Fondements de la métaphysique des mœurs* (1785), dont la première section passe de la connaissance morale commune à la connaissance philosophique : la philosophie n'invente pas un principe nouveau, elle met en formule ce que la raison commune pressent. La méthode d'ajustement entre principes et cas (l'équilibre réfléchi) est exposée dans « Qu'est-ce que la philosophie morale ? ».",
        },
        { b: "h", t: "Action ou personne ?" },
        {
          b: "cartes",
          items: [
            { titre: "Évaluer l'action", t: "On demande ce qu'il faut faire ou ne pas faire : on se règle sur le rapport à autrui (bien agir). Conséquentialisme et déontologisme sont d'abord des théories de l'action." },
            { titre: "Évaluer la personne", t: "On demande quel genre de personne devenir : on se règle sur le rapport à soi, sur l'amélioration de l'individu. C'est le terrain de l'éthique des vertus." },
          ],
        },
        {
          b: "p",
          t: "Certains auteurs réservent « morale » à la première approche et « éthique » à la seconde. C'est une convention parmi d'autres (voir « Qu'est-ce que la philosophie morale ? ») ; ici les deux mots sont synonymes, et l'on parle d'*éthique de l'action* et d'*éthique de la personne*.",
        },
        { b: "h", t: "Éthiques du juste et éthiques du bien" },
        {
          b: "def",
          titre: "juste et bien",
          t: [
            "Dans une **éthique du juste**, l'idéal prend la forme d'un commandement : l'action est morale si elle obéit strictement à la règle (le Décalogue en est le modèle : « tu ne tueras pas »), sans consulter le désir. Elle est injuste, donc immorale, dans le cas contraire.",
            "Dans une **éthique du bien**, l'idéal est un objectif attractif : une vie bonne qui répond à un désir réfléchi (le *telos*), dont la possession suppose l'exercice excellent de dispositions, les vertus. L'aristotélisme et l'épicurisme en relèvent.",
          ],
        },
        {
          b: "p",
          t: "Dans cette grille, le conséquentialisme est lui aussi une éthique du juste : sa règle impérative est de calculer les conséquences pour le plus grand bien du plus grand nombre. Dans ces deux formes de constructivisme moral (une règle posée par la raison), le désir n'est pas consulté, et les problèmes se posent comme des cas de conscience, le déchirement entre l'inclination et le devoir. Rawls emploie les mots autrement : une théorie est pour lui *téléologique* si elle définit le juste comme ce qui maximise le bien, *déontologique* si elle ne le fait pas, et il défend la priorité du juste sur le bien (*Théorie de la justice*, 1971). Lis donc toujours la définition que l'auteur donne à ces deux termes.",
        },
        {
          b: "piege",
          titre: "Juste et bon ne sont pas synonymes",
          t: "Le juste est ce qu'on doit faire ; le bon est ce qui est désirable. Un acte peut être juste sans être agréable (rendre un dépôt coûteux) et agréable sans être juste. Beaucoup d'erreurs viennent de ce que le français mêle les deux dans « bien ».",
        },
        { b: "h", t: "Les Anciens et les Modernes" },
        {
          b: "p",
          t: "Une formule de Ruwen Ogien (*L'éthique aujourd'hui*, 2007) résume l'histoire : les Anciens donnent la priorité au bien, les Modernes au juste. La morale antique est une éthique de la vie bonne et des vertus ; la morale moderne est une éthique de règles générales, de devoirs et d'impératifs de la raison. Cette généralisation est utile mais se nuance : Kant parle aussi du souverain bien, et Aristote consacre des pages à la justice et à la loi.",
        },
        {
          b: "p",
          t: "Charles Larmore (*Modernité et morale*, 1993) en donne une version plus précise : Platon et Aristote ne connaissent pas l'idée moderne d'*obligation inconditionnelle*, un devoir qui vaudrait quels que soient nos désirs. Chez eux, tout part du bien de l'agent et de ce qui l'accomplit. Anscombe avait avancé une idée voisine : le « devoir » moral au sens fort est un héritage de la conception de l'éthique comme *loi*, celle d'un législateur divin ; quand on abandonne le législateur, la notion perd son fondement. Elle y voit une raison de revenir aux vertus. Appliquée à l'islam, la remarque demande de la prudence : le *wājib* y est défini par la Loi, et les théologiens discutent précisément si l'obligation précède la Loi ou en découle. Elle éclaire donc pourquoi l'obligation (*wujūb*) et son fondement forment l'un des grands débats du domaine (voir « L'éthique du kalām : cadre, sources et auteurs »).",
        },
        {
          b: "retenir",
          t: [
            "Trois familles : conséquentialisme (les effets), déontologisme (le devoir), éthique des vertus (la personne). Le classement est de commodité et date d'après 1958.",
            "Le conséquentialisme et le déontologisme sont des éthiques du juste (règles), l'éthique des vertus une éthique du bien (vie bonne), dans l'usage de Cournarie ; Rawls emploie les mêmes mots autrement.",
            "Variantes : absolutiste ou modérée, moniste ou pluraliste, procédurale ou non ; effets réels ou prévisibles.",
            "Anciens : priorité du bien. Modernes : priorité du juste et de l'obligation inconditionnelle.",
          ],
        },
      ],
    },
    {
      id: "kant",
      titre: "Kant : impératif catégorique, humanité comme fin, devoir envers soi",
      blocs: [
        {
          b: "p",
          t: "Emmanuel Kant (1724-1804), qui a passé sa vie à Königsberg, a donné au déontologisme sa forme la plus rigoureuse. Ses trois ouvrages de morale sont les *Fondements de la métaphysique des mœurs* (1785), la *Critique de la raison pratique* (1788) et la *Métaphysique des mœurs* (1797, avec la *Doctrine du droit* et la *Doctrine de la vertu*). Le projet : dégager le principe suprême de la moralité, valable pour tout être raisonnable, indépendamment de ce qu'il désire.",
        },
        { b: "h", t: "Agir par devoir" },
        {
          b: "p",
          t: "Kant ouvre les *Fondements* sur l'idée qu'il n'y a rien dont on puisse dire sans restriction que c'est bon, sauf une **bonne volonté**. L'intelligence, le courage, la santé, le talent peuvent servir le mal ; même le bonheur ne vaut que s'il est mérité. Une volonté est bonne par ce qu'elle veut, non par ce qu'elle obtient : le succès ne l'accroît pas, l'échec ne la diminue pas.",
        },
        {
          b: "def",
          titre: "agir par devoir et conformément au devoir",
          t: [
            "Agir **conformément au devoir**, c'est accomplir l'action qui est requise, quel qu'en soit le motif. Agir **par devoir**, c'est l'accomplir parce que c'est le devoir, le respect de la loi étant le seul motif. Seul le second cas a une valeur morale au sens strict.",
            "Exemple de Kant : un commerçant qui ne surfait pas ses prix à un client inexpérimenté agit conformément au devoir. Mais s'il le fait par peur de perdre sa clientèle, c'est son intérêt, non la loi morale, qui le guide : son acte est légal, il n'est pas moral.",
          ],
        },
        {
          b: "rem",
          t: "Kant ne dit pas qu'un acte accompli avec plaisir soit sans valeur. Il demande si l'agent le ferait *aussi* sans inclination. Son philanthrope au cœur refroidi par le chagrin, qui aide pourtant par pur devoir, rend le motif visible : on y voit ce qu'aucune inclination ne soutient. Le but est de situer la valeur morale dans le motif, non d'ériger la froideur en vertu.",
        },
        {
          b: "def",
          titre: "maxime",
          t: "Une **maxime** est le principe subjectif de l'action, la règle que l'agent se donne : « quand je suis à court d'argent, j'emprunte en promettant de rendre, sachant que je ne rendrai pas ». Pour Kant, « moral » est un prédicat propre à la maxime, non à l'action vue du dehors ni à la personne : c'est la maxime qu'on teste.",
        },
        { b: "h", t: "Impératif hypothétique, impératif catégorique" },
        {
          b: "def",
          titre: "impératif",
          t: [
            "Un **impératif** est la représentation d'une règle comme contraignante pour une volonté qui peut s'y soustraire (un être fini, sensible). Il se dit par « tu dois ».",
            "L'impératif **hypothétique** vaut sous condition d'une fin : « si tu veux X, fais Y ». Il est de l'habileté (le moyen technique) ou de la prudence (le moyen du bonheur). L'impératif **catégorique** vaut sans condition : « fais Y », indépendamment de tout objectif (*Fondements*, deuxième section). Seul le second est un impératif de la moralité.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "« Si tu veux guérir, prends ce remède. »", t: "Hypothétique, de l'habileté. Sa validité est suspendue à la fin voulue : si tu ne veux pas guérir, il ne dit plus rien." },
            { titre: "« Si tu veux être heureux, épargne. »", t: "Hypothétique, de la prudence. Conseil pour un bonheur que chacun entend à sa manière." },
            { titre: "« Ne fais pas de fausse promesse. »", t: "Catégorique. Il vaut même si tu n'as aucun intérêt à t'y conformer, même si personne ne le saurait." },
          ],
        },
        {
          b: "p",
          t: "Un impératif hypothétique est donc un conditionnel : la norme est subordonnée à une fin. La logique distingue l'obligation conditionnelle (la condition fait partie de la norme) de l'obligation inconditionnelle qui porte sur un conditionnel (portée large et portée étroite) : voir « Les obligations conditionnelles », logique « Logique déontique ». Kant, lui, voit dans l'impératif hypothétique une exigence de cohérence : qui veut la fin veut les moyens.",
        },
        { b: "h", t: "Les formulations de l'impératif catégorique" },
        {
          b: "p",
          t: "Kant donne une formule unique, qu'il décline ensuite sous trois angles qu'il dit équivalents : la forme, la matière, la détermination complète de la volonté. Dans l'usage scolaire, on distingue trois formulations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La loi universelle (et la loi de la nature)", t: "« Agis uniquement d'après la maxime par laquelle tu peux vouloir en même temps qu'elle devienne une loi universelle. » Variante : « Agis comme si la maxime de ton action devait être érigée par ta volonté en loi universelle de la nature »." },
            { titre: "2. L'humanité comme fin en soi", t: "« Agis de telle sorte que tu traites l'humanité, aussi bien dans ta personne que dans la personne de tout autre, toujours en même temps comme une fin, jamais simplement comme un moyen. »" },
            { titre: "3. L'autonomie et le règne des fins", t: "Agis selon la maxime qui puisse en même temps se prendre elle-même pour objet comme loi universelle : sois, par ta volonté, législateur d'un règne des fins, communauté idéale d'êtres raisonnables." },
          ],
        },
        { b: "h", t: "La procédure d'universalisation" },
        {
          b: "p",
          t: "La première formulation fournit une procédure en quatre temps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Formuler la maxime de l'action : « dans telle situation, je ferai tel acte pour telle fin ».",
            "La généraliser : imaginer que tous les agents placés dans cette situation agissent de même (l'universalisation est une quantification sur les agents : *tous* ceux qui sont dans ce cas).",
            "Voir si le monde ainsi obtenu est **pensable** sans contradiction : sinon, la maxime est contradictoire dans sa conception, et le devoir de l'omettre est un devoir strict (parfait).",
            "Sinon, voir si on peut **le vouloir** sans contradiction : une volonté qui voudrait ce monde se contredirait. Alors le devoir d'agir à l'inverse est un devoir large (imparfait).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La fausse promesse (devoir envers autrui, strict)", t: "Si chacun promettait sans intention de tenir, la promesse n'aurait plus de sens et personne ne croirait plus personne : la maxime se détruit elle-même (contradiction dans la conception)." },
            { titre: "Le suicide par amour de soi (devoir envers soi, strict)", t: "Une nature dont la loi serait de détruire la vie au nom du même sentiment qui sert à la conserver se contredirait (contradiction dans la conception, selon Kant)." },
            { titre: "Laisser ses talents en friche (devoir envers soi, large)", t: "On peut penser un monde où personne ne cultive ses talents, mais on ne peut pas le vouloir, car un être raisonnable veut que ses facultés soient développées (contradiction dans la volonté)." },
            { titre: "Refuser toute aide (devoir envers autrui, large)", t: "Un monde sans entraide est pensable, mais on ne peut le vouloir : on aura besoin un jour de l'amour et de la compassion d'autrui (contradiction dans la volonté)." },
          ],
        },
        {
          b: "def",
          titre: "devoirs parfaits et imparfaits ; morale formelle et morale substantielle",
          t: [
            "Un **devoir parfait** (ou strict) n'admet aucune exception en faveur de l'inclination : ne pas faire de fausse promesse, ne pas se suicider (selon Kant). Un **devoir imparfait** (ou large) laisse une latitude sur la manière et le degré : cultiver ses talents, secourir autrui ; l'accomplir donne du mérite, le négliger révèle un manque de force morale plus qu'une transgression. Kant applique les deux catégories aux devoirs envers soi et envers autrui (*Fondements de la métaphysique des mœurs*, 2e section ; *Doctrine de la vertu*) : certains cours les rapportent surtout aux devoirs envers soi, ce qui simplifie. Le parallèle avec la logique déontique est net : obligation stricte d'un côté, recommandation de l'autre.",
            "Une **morale substantielle** donne des recommandations concrètes (le Décalogue, un code de conduite) ; une **morale formelle** donne un principe général auquel soumettre toute règle, comme l'impératif catégorique. Paul oppose de même la lettre et l'esprit : « la lettre tue, l'esprit vivifie » (2 Corinthiens 3,6), formule que la tradition chrétienne a parfois lue comme une préférence pour une morale de l'intention sur la règle littérale.",
          ],
        },
        {
          b: "ex",
          titre: "Tester la maxime d'un emprunt qu'on ne rendra pas",
          t: "Maxime : « Je ne rendrai pas l'argent emprunté quand je serai sûr de ne pas être retrouvé. » Généralisation : tout emprunteur qui se sait introuvable garde l'argent. Les prêteurs, qui connaissent cette règle, ne prêtent plus : la pratique de l'emprunt, dont la maxime dépend pour réussir, disparaît. La maxime se détruit dans sa propre généralisation : elle échoue au test, et le devoir de rendre est strict. Remarque : on n'a pas eu besoin de calculer les conséquences d'un cas particulier ; le test porte sur la forme de la règle.",
        },
        {
          b: "p",
          t: "Pourquoi un test *formel* ? Parce que Kant veut un principe qui ne dépende ni du goût, ni du contexte, ni d'un bonheur particulier : le contingent ne peut satisfaire le critère d'universalité. Le désir n'est pas écarté par mépris du bonheur, mais parce que le particulier ne peut fonder une loi pour tous. La norme morale ne dit donc pas *ce qu'il faut faire* ; elle dit à quel critère soumettre les maximes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le formalisme vide (Hegel)", t: "Le test ne produit rien : il ne rejette une maxime que si on y a déjà mis un contenu admis d'avance (l'exemple du dépôt, dans la *Phénoménologie de l'esprit*, 1807 : supprimer les dépôts ne contredit rien, tant qu'on ne tient pas la propriété pour acquise)." },
            { titre: "La description de la maxime", t: "Une maxime se décrit plus ou moins largement : « je mens » ou « je mens à un assassin pour sauver un ami » ? Selon la description, le test change de résultat. Kant demande qu'on retienne la maxime réelle de l'agent ; les kantiens modernes (Onora O'Neill, Christine Korsgaard) précisent des règles de description." },
            { titre: "Le rigorisme", t: "Si des devoirs stricts s'opposent, ou si l'obéissance a des effets atroces, le principe paraît trop rigide. Le cas du meurtrier à la porte est exposé dans « Qu'est-ce que la philosophie morale ? »." },
          ],
        },
        {
          b: "p",
          t: "Les kantiens répondent que le test a un contenu (il élimine bien des maximes), qu'il ne marche pas seul et qu'il s'accompagne des autres formulations, qui lui donnent un objet : l'humanité.",
        },
        { b: "h", t: "L'humanité comme fin en soi" },
        {
          b: "p",
          t: "La seconde formulation comble en partie le vide de la première en lui donnant un objet : la dignité de la personne. Sa version négative est : n'agis jamais en traitant l'humanité *seulement* comme un moyen. L'humanité, chez Kant, n'est pas l'espèce biologique, mais la nature raisonnable, la capacité de se donner des fins.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un impératif catégorique ne peut être fondé sur aucun désir particulier : il lui faut une fin dont la valeur ne dépende de rien d'autre.",
            "Les choses ne valent que par le désir qu'on en a : leur valeur est conditionnée, c'est un prix.",
            "Seule la nature raisonnable peut valoir absolument, car elle est source de toute valeur choisie ; chacun se représente son existence comme telle.",
            "Donc il faut agir de façon à respecter cette fin en soi, en soi-même et en autrui.",
          ],
        },
        {
          b: "def",
          titre: "dignité",
          t: "Ce qui a un **prix** peut être remplacé par un équivalent ; ce qui est au-dessus de tout prix et n'admet pas d'équivalent a une **dignité** (*Fondements*, deuxième section). Toute personne possède la dignité, quelle que soit sa valeur sociale.",
        },
        {
          b: "ex",
          titre: "Un employeur qui trompe un salarié",
          t: "Un employeur qui promet un poste inexistant pour obtenir un travail qu'il n'a pas l'intention de rémunérer traite l'employé *seulement* comme un moyen : celui-ci ne pourrait consentir au projet, car il ne le connaît pas. À l'inverse, embaucher quelqu'un, c'est l'utiliser comme moyen, mais en même temps comme fin, si le contrat est loyal et consenti. Les kantiens (O'Neill) lisent le « seulement » ainsi : on traite autrui comme un moyen *seulement* quand il ne peut pas partager la fin et consentir.",
        },
        { b: "h", t: "Autonomie et règne des fins" },
        {
          b: "def",
          titre: "autonomie",
          t: [
            "L'**autonomie** (du grec *autos*, soi, et *nomos*, loi) est la propriété de la volonté d'être à elle-même sa loi. Être libre, ce n'est pas échapper à toute loi, c'est n'obéir qu'à la loi qu'on s'est donnée comme être raisonnable. Son contraire est l'**hétéronomie** : la volonté se détermine par un objet extérieur (désir, plaisir, intérêt, autorité).",
            "Le **règne des fins** est la communauté idéale d'êtres raisonnables dont chacun est à la fois législateur et sujet, et où chacun est traité comme fin.",
          ],
        },
        {
          b: "p",
          t: "Cette doctrine a une conséquence sur la place de Dieu. Kant range parmi les principes hétéronomes une morale fondée sur la volonté de Dieu : la loi ne devient pas morale parce que Dieu la commande ; c'est parce que nous la reconnaissons pour morale que nous pouvons la tenir pour un commandement divin (*La religion dans les limites de la simple raison*, 1793). C'est une réponse kantienne à la question que soulève le dilemme d'Euthyphron (voir « Métaéthique, valeurs et faits ») ; elle contraste avec le volontarisme des ashʿarites, pour qui le bien et le mal se connaissent par la Loi, et se rapproche, sans s'y identifier, de la thèse muʿtazilite d'une connaissance rationnelle d'une part du bien (voir « Les muʿtazilites : aspects et valeur objective »). Il y a analogie sur la source de la connaissance ; le fondement et la portée restent différents.",
        },
        { b: "h", t: "Volonté sainte, souverain bien, postulats" },
        {
          b: "def",
          titre: "volonté sainte",
          t: "Une **volonté sainte** serait une volonté qui ne peut jamais entrer en conflit avec la loi morale : elle n'a pas d'inclination contraire, donc pour elle la loi n'est pas un impératif (elle ne se dit pas « tu dois »). Un être fini ne l'est jamais : la sainteté est un idéal vers lequel il progresse à l'infini (*Critique de la raison pratique*, 1788).",
        },
        {
          b: "p",
          t: "Le **souverain bien** est l'union de la vertu et du bonheur proportionné à la vertu. Or la vertu est exigible (je dois être vertueux) et le bonheur ne dépend pas de moi : la raison pratique postule les conditions qui rendent cet accord possible. Ce sont les trois **postulats de la raison pratique** : la liberté de la volonté (condition même de la loi morale), l'immortalité de l'âme (le progrès à l'infini vers la sainteté exige une durée sans fin), l'existence d'un Dieu juste (qui accorde le bonheur à la vertu).",
        },
        {
          b: "piege",
          titre: "Postulat n'est pas preuve",
          t: "Pour Kant, ces postulats ne sont pas des connaissances théoriques : ils sont des croyances rationnelles exigées par la loi morale. La morale du pur devoir ne se fonde pas sur la religion ; elle conduit à une religion morale qui la rend pensable. Il rejette les preuves théoriques de l'existence de Dieu (*Critique de la raison pure*, 1781), mais maintient l'argument moral comme postulat.",
        },
        {
          b: "histoire",
          titre: "Le ciel étoilé au-dessus de moi, la loi morale en moi",
          t: [
            "La conclusion de la *Critique de la raison pratique* (1788) dit que deux choses remplissent l'esprit d'admiration et de vénération : le ciel étoilé au-dessus de moi et la loi morale en moi. Le premier spectacle, celui d'une multitude de mondes, anéantit en quelque sorte mon importance d'animal, qui doit rendre sa matière à la planète. Le second élève ma valeur d'intelligence : il manifeste une vie indépendante de l'animalité et de tout le monde sensible, avec une destination qui s'étend à l'infini.",
            "La phrase est gravée sur la tombe de Kant à Königsberg (aujourd'hui Kaliningrad). Pour l'apologétique, elle illustre l'argument moral : la loi en nous renvoie à une fin au-delà du monde sensible. Kant lui-même n'en fait pas une preuve, mais la base d'un postulat ; et ses critiques (Schopenhauer) y voient une morale théologique déguisée.",
          ],
        },
        { b: "h", t: "Les devoirs envers soi" },
        {
          b: "p",
          t: "On croit souvent que la morale ne regarde que nos rapports aux autres. Pour Kant, la *Doctrine de la vertu* (1797) distingue les devoirs envers soi (ne pas se tuer, ne pas se dégrader, ne pas mentir, cultiver ses talents) et les devoirs envers autrui. Il y a plus : les premiers sont la condition des seconds. L'obligation naît de la loi que la raison de l'agent se donne ; je ne peux me reconnaître obligé envers d'autres que dans la mesure où je m'oblige moi-même. D'où l'application au mensonge : mentir est d'abord un manquement à soi, car c'est se traiter comme moyen et détruire en soi la dignité de l'être raisonnable, avant de tromper autrui.",
        },
        {
          b: "p",
          t: "**Objection** : si je suis à la fois celui qui oblige et celui qui est obligé, je peux me délier ; l'obligation s'évanouit. **Réponse de Kant** : il y a en moi deux « moi » : l'être raisonnable (*homo noumenon*), législateur, et l'être sensible (*homo phaenomenon*), assujetti. Le premier oblige le second, qui ne peut le délier. La difficulté a été reprise par les minimalistes contemporains, qui rejettent purement et simplement les devoirs envers soi (voir plus bas, « Le principe de non-nuisance »).",
        },
        {
          b: "retenir",
          t: [
            "Seule une bonne volonté est bonne sans restriction ; agir *par devoir* diffère d'agir *conformément au devoir*.",
            "L'impératif catégorique commande sans condition ; l'hypothétique est subordonné à une fin.",
            "Trois formulations : loi universelle, humanité comme fin, autonomie et règne des fins. Procédure : formuler la maxime, la généraliser, tester contradiction dans la conception et dans la volonté.",
            "Objections : formalisme, description de la maxime, rigorisme. Réponses : autres formulations, règles de description.",
            "Il y a des devoirs envers soi, fondés sur l'autolégislation. Postulats : liberté, immortalité, Dieu ; le postulat n'est pas une preuve.",
          ],
        },
      ],
    },
    {
      id: "regle-or",
      titre: "La règle d'or et le Décalogue",
      blocs: [
        {
          b: "p",
          t: "Avant les théories, il y a des maximes que des peuples très différents ont formulées pour dire l'essentiel de la vie en commun. Deux familles intéressent ici le philosophe : la **règle d'or**, fondée sur la réciprocité, et le **Décalogue**, ensemble de commandements. L'une est une règle d'action dont le contenu est vide, l'autre une liste d'interdits ; leur étude éclaire à la fois Kant, l'utilitarisme et la notion d'interdit.",
        },
        { b: "h", t: "La règle d'or : formulations" },
        {
          b: "def",
          titre: "règle d'or",
          t: "La **règle d'or** est une règle d'action fondée sur la réciprocité. Version **négative** : ne fais pas à autrui ce que tu ne voudrais pas qu'on te fasse. Version **positive** : fais pour les autres ce que tu voudrais qu'ils fassent pour toi. On la trouve dans de nombreuses cultures et religions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Négatives", t: "« Ce que tu détestes, ne le fais à personne » (Tobie 4,15). Le rabbi Hillel, au Ier siècle avant notre ère, la dit à un homme qui demandait toute la Torah en se tenant sur un pied : ce qui t'est odieux, ne le fais pas à ton prochain, le reste est commentaire (Talmud de Babylone, *Shabbat* 31a). Confucius : ce que tu ne désires pas pour toi-même, ne l'impose pas aux autres (*Entretiens*, XV, 24)." },
            { titre: "Positives", t: "« Tout ce que vous voudriez que les hommes fassent pour vous, faites-le pour eux » (Matthieu 7,12 ; Luc 6,31)." },
            { titre: "Dans la tradition islamique", t: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ — « Aucun de vous ne croit vraiment tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même » (al-Bukhārī, 13 ; Muslim, 45). La formule est positive, et placée au cœur de la foi : l'amour d'autrui est une condition de la foi accomplie." },
          ],
        },
        {
          b: "p",
          t: "Le Coran dénonce la violation de la réciprocité sous la forme d'un double poids : celui qui exige le plein de ce qui lui est dû et ne donne pas le plein de ce qu'il doit.",
        },
        {
          b: "def",
          titre: "les fraudeurs à la mesure",
          t: [
            "« ٱلَّذِينَ إِذَا ٱكْتَالُوا۟ عَلَى ٱلنَّاسِ يَسْتَوْفُونَ وَإِذَا كَالُوهُمْ أَو وَّزَنُوهُمْ يُخْسِرُونَ » — « Ceux qui, lorsqu'ils mesurent ce qui leur est dû par les gens, exigent la pleine mesure, et lorsqu'ils mesurent ou pèsent pour eux, donnent moins » (Coran, 83:2-3).",
            "Le verset condamne l'application de deux poids à des situations semblables : c'est le contraire de la règle d'or et la violation de l'universalisation que Kant demandera.",
          ],
        },
        { b: "h", t: "Trois traits, selon Ricœur" },
        {
          b: "p",
          t: "Paul Ricœur (« La règle d'or en question », recueilli dans *Lectures 3*, 1994) fait de la règle d'or une maxime que la philosophie morale formalise ensuite. Il en dégage trois traits.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Elle ne prescrit **aucun contenu particulier** : elle dit comment se régler (se mettre à la place de l'autre), non ce qu'il faut faire.",
            "Elle est **catégorique**, non hypothétique : elle ne dit pas « si tu veux qu'on te traite bien, traite bien les autres » (calcul de prudence), mais elle commande par elle-même.",
            "Elle repose sur la **réciprocité** et l'équivalence entre moi et autrui.",
          ],
        },
        {
          b: "p",
          t: "Dans la grille de Ricœur, elle relève de la sollicitude (le rapport à autrui, éthique), qu'elle fait passer à la norme morale : c'est une charnière entre l'éthique et la morale (voir « Qu'est-ce que la philosophie morale ? »).",
        },
        { b: "h", t: "Un test de réversibilité" },
        {
          b: "p",
          t: "Otfried Höffe en propose une version « allégée » : agis à l'égard d'autrui comme tu voudrais qu'il agisse à ton égard. Elle devient un **test de réversibilité** : échange les rôles, mets-toi à la place de la personne qui subira l'acte. Richard Hare (*Moral Thinking*, 1981) en a fait un instrument de son universalisme : une prescription morale doit rester acceptable quand je suis dans la position de chacun des intéressés.",
        },
        { b: "h", t: "Limites de la règle d'or" },
        {
          b: "cartes",
          items: [
            { titre: "L'objection de Kant", t: "Dans une note des *Fondements* (deuxième section), Kant récuse ce « trivial » principe : il ne peut servir de règle universelle, car il ne contient ni le fondement des devoirs envers soi, ni celui des devoirs de bienfaisance, ni celui des devoirs de justice. Le criminel pourrait l'invoquer contre le juge : « tu ne voudrais pas être puni, donc ne me punis pas »." },
            { titre: "L'objection de la différence des goûts", t: "Bernard Shaw : « ne fais pas à autrui ce que tu voudrais qu'on te fasse, car ses goûts peuvent être différents » (*Maximes pour révolutionnaires*, 1903). La règle suppose que mes désirs sont la mesure du bien d'autrui." },
            { titre: "L'objection de la réciprocité limitée", t: "La réciprocité proche du *do ut des* (je donne pour que tu donnes) et du talion (le même traitement pour le même acte). Elle ne dit rien à qui ne peut rendre, ni à l'ennemi." },
          ],
        },
        {
          b: "p",
          t: "Pour Kant, la règle d'or relève plutôt de la maxime que du principe moral, et sa seconde formulation y ajoute la référence à l'humanité : traiter autrui en fonction de *mon* appréciation subjective ne suffit pas. Si j'estime que l'euthanasie est pour moi un choix raisonnable, la règle d'or pourrait me faire accéder à la demande d'autrui ; la formule de l'humanité, elle, interdit de traiter l'humanité comme un moyen, quoi que je désire pour moi.",
        },
        { b: "h", t: "Au-delà de la réciprocité : talion et amour" },
        {
          b: "p",
          t: "La **loi du talion** (« œil pour œil », Exode 21,23-25) est une règle de réciprocité, mais surtout une limite : elle plafonne la vengeance à l'équivalent du tort. Le Nouveau Testament la dépasse par le commandement d'amour, jusqu'à l'ennemi (Luc 6,32-35) : aimer celui qui vous aime est sans mérite, il faut donner sans mesure. Paul résume la Loi dans l'amour du prochain (Romains 13,8-10). Ricœur y voit une logique de la **surabondance** qui corrige la logique d'équivalence : un correctif « supra-moral » qui ne remplace pas la règle d'or, mais l'ouvre sur le don.",
        },
        {
          b: "def",
          titre: "talion et pardon dans le Coran",
          t: [
            "« وَجَزَٰٓؤُا۟ سَيِّئَةٍ سَيِّئَةٌ مِّثْلُهَا فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُۥ عَلَى ٱللَّهِ إِنَّهُۥ لَا يُحِبُّ ٱلظَّٰلِمِينَ » — « La sanction d'un mal est un mal semblable ; mais celui qui pardonne et amende, son salaire est auprès d'Allah ; Il n'aime pas les injustes » (Coran, 42:40).",
            "Le verset fixe l'équivalence comme limite de la sanction, puis ouvre le pardon comme voie supérieure. La même double structure (équité, puis surabondance) se retrouve dans la règle d'or et le commandement d'amour ; cette parenté de forme ne fait pas des deux traditions une seule doctrine.",
          ],
        },
        { b: "h", t: "Le Décalogue : une éthique du juste" },
        {
          b: "p",
          t: "Le **Décalogue** (les « dix paroles », Exode 20,2-17 et Deutéronome 5,6-21) est l'exemple classique d'une éthique du juste : l'idéal y prend la forme d'un commandement, et l'action est morale si elle obéit, sans consulter le désir. Son énoncé le plus célèbre, « tu ne tueras point », se traduit plus exactement par « tu ne commettras pas de meurtre ».",
        },
        {
          b: "p",
          t: "Observe sa grammaire. Sur dix commandements, **huit** sont des interdits (ne pas avoir d'autres dieux, ne pas faire d'idoles, ne pas prononcer le nom en vain, ne pas tuer, ne pas commettre l'adultère, ne pas voler, ne pas porter de faux témoignage, ne pas convoiter) et **deux** seulement des prescriptions (se souvenir du sabbat, honorer père et mère). La numérotation varie selon les traditions (catholique, luthérienne, réformée, juive), mais ce décompte reste le même. Le Décalogue n'est d'ailleurs pas le code complet : la Torah compte, selon la tradition rabbinique, 613 commandements.",
        },
        {
          b: "def",
          titre: "un parallèle coranique",
          t: [
            "« قُلْ تَعَالَوْا۟ أَتْلُ مَا حَرَّمَ رَبُّكُمْ عَلَيْكُمْ أَلَّا تُشْرِكُوا۟ بِهِۦ شَيْـًٔا وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا وَلَا تَقْتُلُوٓا۟ أَوْلَٰدَكُم مِّنْ إِمْلَٰقٍ نَّحْنُ نَرْزُقُكُمْ وَإِيَّاهُمْ وَلَا تَقْرَبُوا۟ ٱلْفَوَٰحِشَ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ وَلَا تَقْتُلُوا۟ ٱلنَّفْسَ ٱلَّتِى حَرَّمَ ٱللَّهُ إِلَّا بِٱلْحَقِّ ذَٰلِكُمْ وَصَّىٰكُم بِهِۦ لَعَلَّكُمْ تَعْقِلُونَ » — « Dis : Venez, que je récite ce que votre Seigneur vous a interdit : ne rien Lui associer ; faire du bien à vos père et mère ; ne pas tuer vos enfants par pauvreté (c'est Nous qui vous pourvoyons, eux et vous) ; ne pas approcher les turpitudes, apparentes ou cachées ; ne pas tuer l'âme qu'Allah a rendue sacrée, sauf pour un motif juste. Voilà ce qu'Il vous recommande, peut-être comprendrez-vous » (Coran, 6:151).",
            "Les versets qui suivent (6:152-153) ajoutent d'autres devoirs : les biens de l'orphelin, la juste mesure, la justice dans la parole, la fidélité à l'engagement. Le verset 17:23-39 en développe une liste voisine. La structure est mixte : des interdits (associer, tuer, approcher les turpitudes) et des prescriptions (le bien aux parents, la juste mesure). Le verset s'achève par un appel à la raison (*taʿqilūn*), non à la seule obéissance.",
          ],
        },
        { b: "h", t: "La violence, matrice du mal moral" },
        {
          b: "p",
          t: "Pourquoi la morale prend-elle volontiers la forme de l'interdit ? Une thèse de Ricœur en donne une raison, que l'on peut reconstruire.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute action est une relation asymétrique : ce que l'un fait, l'autre le subit (l'agent et le patient).",
            "Cette asymétrie rend possible de traiter l'autre comme un moyen : c'est la violence, soumettre une volonté à une autre par la force ou l'abus.",
            "La violence nie, chez l'autre, sa qualité d'agent et sa dignité.",
            "Donc elle est mauvaise en soi ; d'où la forme de l'interdit : tu ne tueras pas, tu ne mentiras pas, tu ne voleras pas, tu ne tortureras pas.",
          ],
        },
        {
          b: "p",
          t: "La violence a ses formes : l'influence, la tromperie, la ruse, la contrainte, le vol, le viol, la torture, le meurtre. À chacune répond un non. La morale naît du refus de l'intolérable. On voit la parenté avec la seconde formulation de Kant : la violence est le fait de traiter l'autre *seulement* comme un moyen. L'éthique spinoziste, elle, ne connaît que des degrés de puissance : le méchant est ignorant et malheureux, plus à plaindre qu'à condamner, alors que la morale parle de mal à interdire (voir « Qu'est-ce que la philosophie morale ? »).",
        },
        { b: "h", t: "La forme négative de la norme" },
        {
          b: "p",
          t: "Ricœur écrit que la forme négative de l'interdiction est « inexpugnable » : même quand on s'oriente vers des idéaux positifs, c'est sous la forme d'un non que la norme apparaît dans la rencontre du mal. Trois raisons soutiennent la thèse. Le mal a des figures précises et identifiables, alors que le bien est ouvert et se prête à de multiples réalisations. Un interdit se laisse toujours observer : on peut s'abstenir de tout acte interdit à la fois, tandis que des devoirs positifs peuvent exiger plus que tu ne peux faire ou entrer en concurrence. Et l'interdit protège un noyau (la vie, la personne) sans exiger de tous une vie exemplaire. On oppose donc une **morale négative** (interdictions) à une **éthique affirmative** (visées positives).",
        },
        {
          b: "rem",
          t: "En logique déontique, l'interdit est le statut *obligatoire de ne pas faire* : interdit de faire p équivaut à obligatoire que non-p (voir « Obligation, permission, interdiction », logique « Logique déontique »). Le statut qui répond directement à la violence est donc celui d'obligation négative. Les conflits entre devoirs, eux, viennent plutôt des obligations positives : voir la section sur les conflits.",
        },
        {
          b: "retenir",
          t: [
            "La règle d'or fonde l'action sur la réciprocité : version négative (Tobie, Hillel, Confucius) et positive (Matthieu, Luc, hadith de Bukhārī n° 13).",
            "Trois traits : aucun contenu, catégorique, réciproque. Limites : le criminel et le juge (Kant), la différence des goûts, la réciprocité limitée.",
            "Le talion limite la vengeance ; le pardon et l'amour des ennemis vont au-delà de l'équivalence.",
            "Le Décalogue : huit interdits, deux prescriptions. La violence, relation d'asymétrie, explique la forme de l'interdit.",
          ],
        },
      ],
    },
    {
      id: "utilitarisme",
      titre: "Utilitarisme et conséquentialisme : exigence et objections",
      blocs: [
        {
          b: "p",
          t: "L'utilitarisme est la forme la plus connue du conséquentialisme. On peut l'analyser en trois composantes, comme le font Amartya Sen et Bernard Williams (*Utilitarianism and Beyond*, 1982) : le **conséquentialisme** (la valeur d'un acte tient à ses conséquences), le **welfarisme** (seul compte le bien-être des individus touchés) et l'**agrégation** (on additionne ces bien-être, chacun comptant pour autant). Retirer l'une des trois donne d'autres théories : le conséquentialisme non welfariste de Moore (plusieurs biens, pas le seul plaisir) en est un exemple.",
        },
        {
          b: "histoire",
          titre: "Les origines",
          t: "L'idée du plus grand bien du plus grand nombre est formulée par Francis Hutcheson (1725) ; Cesare Beccaria l'applique au droit pénal (*Des délits et des peines*, 1764). Jeremy Bentham (1748-1832) la systématise, John Stuart Mill (1806-1873) l'assouplit, Henry Sidgwick (1838-1900) la rend rigoureuse en s'appuyant sur le « point de vue de l'univers » ; Richard Hare, Peter Singer et Derek Parfit la poursuivent au XXe siècle.",
        },
        { b: "h", t: "Bentham : le principe d'utilité" },
        {
          b: "p",
          t: "Dans l'*Introduction aux principes de la morale et de la législation* (imprimée en 1780, publiée en 1789), Bentham affirme que la nature a placé l'humanité sous deux maîtres souverains, la peine et le plaisir. Le **principe d'utilité** approuve ou désapprouve toute action selon qu'elle augmente ou diminue le bonheur de ceux dont l'intérêt est en cause. Le bonheur est le plaisir moins la peine.",
        },
        {
          b: "p",
          t: "Bentham propose un **calcul des plaisirs et des peines** sur sept dimensions : l'intensité, la durée, la certitude, la proximité, la fécondité (les plaisirs qu'il engendre), la pureté (l'absence de peine mêlée) et, pour une collectivité, l'étendue (le nombre de personnes touchées). Il fonde l'**impartialité** : chacun compte pour un, personne pour plus d'un (la formule est rapportée à Bentham par Mill dans *L'utilitarisme*). Bentham ne reconnaît pas de hiérarchie de qualité : à quantité égale de plaisir, le jeu de pousse-épingle vaut la poésie (formule qu'on lui prête).",
        },
        { b: "h", t: "Mill : la qualité des plaisirs" },
        {
          b: "p",
          t: "Mill (*L'utilitarisme*, 1861) répond à l'accusation de « doctrine de pourceaux » en distinguant la **qualité** des plaisirs : ceux qui engagent les facultés supérieures de l'esprit valent mieux, à quantité égale, que ceux du corps. Le juge est le « juge compétent », celui qui connaît les deux et préfère les premiers. D'où la formule déjà citée (voir « Qu'est-ce que la philosophie morale ? ») : mieux vaut être Socrate insatisfait qu'un imbécile satisfait. Mill ajoute que les règles morales courantes (ne pas mentir, ne pas voler) sont des **principes seconds**, que l'expérience de l'humanité a établis comme les meilleurs moyens d'atteindre le bonheur : l'utilité n'oblige pas à tout recalculer à chaque fois. Au chapitre V, il fait de la justice la partie la plus importante de l'utilité, car elle protège des droits dont la sécurité est vitale.",
        },
        {
          b: "rem",
          titre: "La « preuve » de Mill et la critique de Moore",
          t: "Mill soutient (chapitre IV) que le seul signe que quelque chose est désirable est que les gens le désirent, comme la preuve qu'une chose est visible est qu'on la voit. Moore (*Principia ethica*, 1903) y a lu une confusion entre ce qu'on désire et ce qui est désirable, le « sophisme naturaliste ». Le débat touche à la métaéthique : voir « Métaéthique, valeurs et faits ».",
        },
        { b: "h", t: "Les variantes de l'utilitarisme" },
        {
          b: "cartes",
          items: [
            { titre: "De l'acte", t: "On évalue chaque acte par ses conséquences. C'est la version de Bentham et celle de J. J. C. Smart (*Extreme and Restricted Utilitarianism*, 1956)." },
            { titre: "De la règle", t: "On évalue les *règles* par les conséquences de leur adoption générale, puis on agit selon les bonnes règles. Défendue par Richard Brandt (1959) et Brad Hooker (*Ideal Code, Real World*, 2000) ; J. O. Urmson (1953) lit Mill ainsi." },
            { titre: "Indirect, à deux niveaux", t: "Hare (*Moral Thinking*, 1981) : au quotidien, on suit des principes intuitifs (niveau intuitif) ; en cas de conflit ou pour réviser ces principes, on raisonne en utilitariste (niveau critique)." },
            { titre: "De préférence", t: "Le bien est la satisfaction des préférences, non le plaisir (Hare, Singer). Il évite de définir un état mental unique pour tous." },
            { titre: "Négatif", t: "On vise à minimiser la souffrance plutôt qu'à maximiser le bonheur, faute de mieux. Karl Popper l'avance en 1945 (*La société ouverte et ses ennemis*) ; Ninian Smart en forge le nom en 1958. Objection : on pourrait supprimer toute souffrance en supprimant tous les êtres sensibles." },
            { titre: "Moyenne ou total", t: "Faut-il maximiser le bien-être total ou moyen ? Le total semble conduire à peupler le monde d'êtres à peine heureux (« conclusion répugnante », Parfit, *Reasons and Persons*, 1984) ; la moyenne a d'autres conséquences absurdes." },
          ],
        },
        {
          b: "p",
          t: "L'utilitarisme de la règle essuie deux objections. Si la règle admet une exception quand elle produit moins de bien, il s'effondre dans l'utilitarisme de l'acte (David Lyons, 1965). Si elle n'en admet pas, il se rend coupable d'un « culte de la règle » (Smart) : suivre une règle même quand on sait que la violer ferait plus de bien.",
        },
        {
          b: "def",
          titre: "le calcul des conséquences dans le Coran",
          t: [
            "« يَسْـَٔلُونَكَ عَنِ ٱلْخَمْرِ وَٱلْمَيْسِرِ قُلْ فِيهِمَآ إِثْمٌ كَبِيرٌ وَمَنَٰفِعُ لِلنَّاسِ وَإِثْمُهُمَآ أَكْبَرُ مِن نَّفْعِهِمَا » — « Ils t'interrogent sur le vin et le jeu de hasard. Dis : Dans les deux il y a un grand péché et des avantages pour les gens ; mais leur péché est plus grand que leur avantage » (Coran, 2:219, début).",
            "Le texte pèse un tort contre un avantage, ce que la tradition appelle *mafsada* contre *manfaʿa*. C'est un raisonnement par les conséquences, mais le poids est donné par la Loi, non laissé au calcul de chacun : cette différence est la clé des chapitres sur Rāzī (voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa »).",
          ],
        },
        { b: "h", t: "Les objections classiques" },
        {
          b: "cartes",
          items: [
            { titre: "Le chirurgien", t: "Cinq patients mourront faute d'un organe ; un visiteur sain pourrait fournir les cinq organes, au prix de sa vie. La somme est nette : un mort contre cinq vies. Presque personne ne tient l'acte pour permis (variantes chez Philippa Foot, John Harris, Judith Jarvis Thomson). Il montre que l'utilitarisme peut autoriser le sacrifice d'un innocent." },
            { titre: "La promesse (Ross)", t: "Sur son lit de mort, tu promets à un ami de donner son argent à telle œuvre ; tu pourrais produire un peu plus de bien en le donnant à une autre. Ross (*The Right and the Good*, 1930) soutient que ton devoir de fidélité vaut par lui-même, non par la somme des biens." },
            { titre: "Le tramway", t: "Un tramway fou va tuer cinq personnes. Si tu détournes l'aiguillage, il en tue une. Philippa Foot (1967) puis Judith Jarvis Thomson (1976, 1985) variant le cas : tu pousses un homme du pont pour arrêter le tramway. L'utilitariste donne la même réponse (un mort plutôt que cinq) ; la plupart des gens, non. Voir « Double effet » plus bas." },
            { titre: "L'intégrité (Williams)", t: "Jim, dans une place d'Amérique du Sud, doit tuer un Indien pour que le capitaine épargne les dix-neuf autres. L'utilitariste dit : tue. Bernard Williams (*Utilitarianism: For and Against*, 1973) répond que cela aliène l'agent de ses engagements : il devient un canal de l'utilité générale." },
            { titre: "La séparation des personnes (Rawls)", t: "L'utilitarisme étend à la société le principe du choix d'une seule personne (maximiser son bien) ; il ne prend pas au sérieux la distinction des personnes (*Théorie de la justice*, 1971). Robert Nozick (1974) invente le « monstre d'utilité », qui tire un plaisir si grand du sacrifice des autres qu'il justifierait tout." },
            { titre: "La machine à expériences (Nozick)", t: "Une machine te donnerait toute ta vie des plaisirs parfaits. Y entrerais-tu ? Beaucoup refusent, ce qui montre que le plaisir n'est pas tout ce qui compte (hédonisme)." },
          ],
        },
        {
          b: "p",
          t: "Il y a aussi des objections de méthode : l'indétermination de la notion de bien (peut-on additionner des plaisirs et des peines de personnes différentes ?), l'impossibilité de connaître toutes les conséquences, proches et lointaines, et le risque de calcul erroné.",
        },
        {
          b: "p",
          t: "**Réponses de l'utilitariste.** Pour le chirurgien : un tel acte détruirait la confiance dans les médecins, et l'on peut s'en tenir à la règle qui l'interdit. Mais l'objection s'adresse justement aux cas où l'on *stipule* qu'il n'y a pas d'autre effet : l'intuition reste que c'est mal. Pour la promesse : une règle de fidélité produit plus de bien que le calcul de chaque cas. Pour l'intégrité : on peut y répondre par l'utilitarisme indirect, ou assumer la conclusion (Smart). Pour la séparation des personnes : on ajoute des droits ou une priorité aux plus mal lotis (le prioritarisme de Parfit : donner plus de poids au bien de ceux qui sont le plus mal).",
        },
        {
          b: "p",
          t: "Des études de psychologie morale (Joshua Greene et ses collègues, 2001) montrent que les réponses au tramway et au pont diffèrent aussi par l'émotion qu'elles mettent en jeu : certains en tirent que les intuitions déontologiques seraient des réactions émotionnelles à débusquer, d'autres, au contraire, qu'elles portent une information morale. La question est ouverte.",
        },
        { b: "h", t: "L'exigence de l'impartialité" },
        {
          b: "p",
          t: "L'objection la plus tenace est celle de l'**exigence démesurée**. Si le bonheur de chacun compte autant que le mien, je dois sacrifier massivement mes intérêts, mes proches et mes projets, jusqu'au point où je n'en ai plus. Peter Singer (« Famine, Affluence and Morality », 1972) en tire une conclusion : si tu peux, au prix d'un sacrifice mineur, sauver un enfant qui se noie dans un étang, tu dois le faire ; la distance et la nationalité n'y changent rien, donc ton superflu doit aller aux affamés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'aliénation de l'intégrité (Williams)", t: "L'agent qui s'oublie lui-même au profit de la somme du bien perd ses projets propres, ce qui donne sens à sa vie." },
            { titre: "La restriction aux effets proches", t: "On assouplit la théorie en disant que les effets d'un acte s'atténuent avec la distance, comme une onde à la surface d'un étang. Singer répond que la distance n'a pas de pertinence morale." },
            { titre: "Le spectateur impartial", t: "Adam Smith (*Théorie des sentiments moraux*, 1759) : nous nous efforçons d'examiner notre conduite comme le ferait un spectateur impartial et juste. Mill demande d'être aussi impartial qu'un spectateur désintéressé et bienveillant." },
            { titre: "Un saint terrifiant ?", t: "Thomas Nagel, cité par le cours, observe qu'un agent parfaitement impartial serait comme un « saint terrifiant » ; la vraie question est : jusqu'à quel point devons-nous essayer d'être impartiaux ? Susan Wolf (« Moral Saints », 1982) soutient qu'une vie entièrement consacrée à la morale serait appauvrie." },
            { titre: "La prérogative de l'agent (Scheffler)", t: "Samuel Scheffler (*The Rejection of Consequentialism*, 1982) propose d'accorder à l'agent une prérogative : le droit de donner à ses projets et à ses proches un poids supérieur à celui qu'ils auraient dans le calcul impartial." },
            { titre: "L'éthique du care", t: "Le désintéressement, le détachement et la distance rendent l'agent insensible à certains besoins particuliers : l'éthique du care en fait sa critique (voir « Justice, droits, responsabilité et éthique appliquée »)." },
          ],
        },
        { b: "h", t: "Surérogation : au-delà du devoir" },
        {
          b: "def",
          titre: "acte surérogatoire",
          t: [
            "Un acte **surérogatoire** est un acte moralement bon, mais non obligatoire : son omission n'est pas blâmable (héroïsme, charité au-delà du dû). Le mot vient du latin *supererogare*, « payer en plus » : dans la Vulgate, le Samaritain dit à l'aubergiste de lui rendre à son retour tout ce qu'il aura dépensé de plus (*quodcumque supererogaveris*, Luc 10,35). La théologie catholique en a tiré les « œuvres de surérogation », conseils évangéliques allant au-delà des préceptes ; la Réforme les a rejetées.",
            "En fiqh, c'est le **mandūb** ou **nafl** : acte recommandé, non obligatoire. L'exemple type est la *ṣadaqa* volontaire, par opposition à la *zakāt* qui est due ; un hadith qudsī rapporté par Bukhārī (n° 6502) dit que le serviteur ne cesse de se rapprocher de Dieu par les œuvres surérogatoires (*nawāfil*) jusqu'à ce que Dieu l'aime. Voir « Les cinq qualifications » pour le statut juridique.",
          ],
        },
        {
          b: "p",
          t: "Le problème philosophique, posé par J. O. Urmson (« Saints and Heroes », 1958), est le suivant : la division classique en obligatoire, permis et interdit ne laisse pas de place aux saints et aux héros, dont les actes sont loués sans que leur omission soit blâmée. Mais si un acte est *meilleur*, pourquoi ne serait-il pas dû ? Si le bien est toujours obligatoire, la surérogation n'existe pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La nier", t: "Singer et les utilitaristes exigeants : si tu peux faire plus de bien à bas coût, tu le dois ; la distinction entre charité et devoir est une illusion." },
            { titre: "La loger dans les devoirs larges", t: "Kant range la bienfaisance parmi les devoirs imparfaits, dont la mesure n'est pas fixée ; il parle de « mérite » (*Verdienst*) à propos de ce qui dépasse ce à quoi on pourrait être contraint." },
            { titre: "La fonder sur la liberté de l'agent", t: "Une morale qui exigerait le meilleur de chacun en tout serait invivable ; la prérogative de l'agent (Scheffler) ou les raisons *permissives* ouvrent un espace de choix. Le lexique de l'auteur ajoute que l'œuvre surérogatoire exige le libre arbitre : on ne peut être loué d'un surplus qu'on n'a pas choisi." },
          ],
        },
        {
          b: "p",
          t: "Le même lexique rattache l'œuvre surérogatoire à l'apprentissage de devenir membre du corps social (le *socius*). Cette thèse fait de la surérogation le lieu où l'individu choisit d'appartenir : elle suggère que le dû mesure ce que la société peut exiger, et le surplus ce que la personne donne. Les moralistes en discutent (voir le lexique de l'auteur dans « Qu'est-ce que la philosophie morale ? »).",
        },
        { b: "h", t: "Le principe de non-nuisance" },
        {
          b: "def",
          titre: "principe de non-nuisance",
          t: "Le **principe de non-nuisance** (*harm principle*) pose que la seule raison légitime de limiter la liberté d'un individu est d'empêcher qu'il nuise aux autres. Mill l'énonce dans *De la liberté* (1859) : sur lui-même, sur son corps et son esprit, l'individu est souverain. Il écarte le paternalisme : on ne peut contraindre quelqu'un pour son propre bien.",
        },
        {
          b: "p",
          t: "Ruwen Ogien en tire un **minimalisme moral** (*L'éthique aujourd'hui*, 2007) : la morale se réduit à peu de choses : neutralité à l'égard des conceptions du bien, refus de reconnaître des devoirs envers soi, égale considération des intérêts de chacun. Est répréhensible l'action qui cause des dommages à autrui sans son consentement ; Ogien y ajoute un devoir limité de porter secours, sans intrusion. L'opposition de **l'assistance** (positive) et de la **non-ingérence** (négative) est au cœur du débat.",
        },
        {
          b: "p",
          t: "**Question** : ce minimalisme laisse-t-il de côté la dignité ? Le cas du lancer de nains est célèbre : en 1995, le Conseil d'État a jugé qu'un maire pouvait l'interdire au nom de la dignité de la personne humaine, bien que la personne concernée consente. La dignité (Kant) peut donc être invoquée contre le consentement ; pour Ogien, au contraire, un acte consenti et privé n'est pas répréhensible. Les tenants de la dignité répondent que le consentement ne suffit pas quand l'acte traite la personne comme une chose.",
        },
        {
          b: "rem",
          t: "La tradition islamique connaît elle aussi un principe contre le préjudice : « pas de préjudice, ni de rendre préjudice » (hadith recueilli, par exemple, dans les *Quarante hadiths* d'al-Nawawī, n° 32), dont les juristes ont tiré la maxime que le dommage doit être éliminé. Mais ce principe est une règle parmi d'autres du droit : il ne restreint pas la morale au seul tort fait à autrui, puisque la Loi connaît des devoirs envers soi (la préservation de la vie et de l'intellect, par exemple). La comparaison avec Mill porte donc sur la place du principe, non sur son contenu.",
        },
        {
          b: "retenir",
          t: [
            "Utilitarisme = conséquentialisme + welfarisme + agrégation impartiale. Bentham : calcul quantitatif ; Mill : qualité des plaisirs, principes seconds, justice.",
            "Variantes : de l'acte, de la règle, indirect, de préférence, négatif ; moyenne ou total.",
            "Objections : chirurgien, promesse, tramway, intégrité, séparation des personnes, machine à expériences. Réponses : règles, deux niveaux, droits, prioritarisme.",
            "L'exigence de l'impartialité mène à la surérogation : acte bon mais non dû (Urmson). Scheffler : prérogative de l'agent.",
            "Principe de non-nuisance : on ne limite la liberté que pour empêcher de nuire à autrui (Mill) ; Ogien en tire un minimalisme.",
          ],
        },
      ],
    },
    {
      id: "weber",
      titre: "Conviction et responsabilité (Weber)",
      blocs: [
        {
          b: "p",
          t: "Peut-être tout choix éthique particulier est-il suspendu à un choix plus général entre deux types d'éthique. Le sociologue Max Weber (1864-1920) les a nommés dans deux conférences prononcées à Munich devant des étudiants : « La science, vocation et profession » (novembre 1917) et « La politique, vocation et profession » (janvier 1919), publiées en 1919 et traduites sous le titre *Le savant et le politique*. La distinction est formulée surtout dans la seconde.",
        },
        {
          b: "p",
          t: "Weber constate que tout agir orienté éthiquement peut se placer sous deux maximes radicalement différentes et irréconciliables : l'agir selon la conviction (*Gesinnungsethik*) ou l'agir selon la responsabilité (*Verantwortungsethik*). Ce n'est pas dire que la première soit sans responsabilité, ni la seconde sans conviction ; mais l'opposition est abyssale : faire son devoir ou répondre des conséquences prévisibles de ses actes.",
        },
        { b: "h", t: "L'éthique de la responsabilité" },
        {
          b: "def",
          titre: "éthique de la responsabilité (Verantwortungsethik)",
          t: [
            "L'**éthique de la responsabilité** relève de la rationalité **en finalité** (téléologique) : l'agent pose ou reconnaît une fin et se sert d'elle pour régler l'action. Il répond de ses actes selon leurs conséquences prévisibles ; l'action ne peut être morale si l'agent se désintéresse de ses effets sur lui-même et sur autrui.",
            "Elle accorde la priorité aux moyens, sous un double rapport : (a) l'efficacité des moyens (Weber parle parfois d'« éthique du succès » ou d'« adaptation au possible ») ; (b) l'attention aux conséquences des moyens, assumées jusqu'au bout dans les limites de la connaissance de l'agent.",
          ],
        },
        {
          b: "p",
          t: "Trois traits. Elle est **extravertie** : elle regarde l'effet externe de l'action sur autrui, non le rapport interne de l'agent à son intention. Elle a une composante **cognitive** : plus on connaît, mieux on anticipe, plus la conduite est responsable (savoir pour prévoir, prévoir pour bien agir). Elle a un **risque** : les conséquences contre-productives, qui empêchent la fin visée ou nuisent à d'autres valeurs. Le raisonnement est une chaîne : conduite éthique, donc conduite rationnelle, donc conduite qui se donne les moyens de sa fin, donc soucieuse des conséquences.",
        },
        {
          b: "p",
          t: "La dérive de cette éthique est l'**opportunisme** : choisir toujours la fin la plus immédiatement accessible (augmenter une part de profit) plutôt qu'une fin meilleure mais plus incertaine (mieux répartir les ressources). Weber est aussi lucide sur les moyens : aucune éthique ne peut éviter que la poursuite de fins bonnes exige parfois des moyens moralement douteux, voire la violence, moyen propre de l'État.",
        },
        { b: "h", t: "L'éthique de la conviction" },
        {
          b: "def",
          titre: "éthique de la conviction (Gesinnungsethik)",
          t: [
            "L'**éthique de la conviction** relève de la rationalité **en valeur** (axiologique) : l'agent veut ne pas trahir une valeur ni transgresser une norme, quel que soit le contexte. « Si la vérité est la valeur suprême, je dois toujours la dire ; si la bonté doit l'emporter, je m'interdis la force. » Elle est centrée sur l'agent et son intention, et c'est une éthique **absolue**, un « idéalisme conséquent » : la valeur est honorée jusqu'à l'abnégation.",
            "L'agent ne se sent responsable que de la qualité de sa volonté ; le reste relève du hasard, de la Providence, du monde. Maxime : *fiat justitia, pereat mundus* (que la justice soit faite, le monde dût-il périr), que Kant cite, en l'interprétant à sa manière, dans *Vers la paix perpétuelle* (1795).",
          ],
        },
        {
          b: "ex",
          titre: "Le Sermon sur la montagne et le politique",
          t: "Weber donne comme éthique de conviction par excellence celle du Sermon sur la montagne (« présente l'autre joue », Matthieu 5,39). Il y voit une éthique sans compromis, valable pour un saint, pour celui qui serait prêt à l'être en tout. Le politique, lui, doit s'opposer au mal par la force : s'il ne le fait pas, il est responsable de son triomphe. De même, le devoir de vérité est inconditionnel pour l'éthique absolue ; le politique doit tenir compte de ce que sa vérité produira.",
        },
        {
          b: "p",
          t: "Quand un malheur arrive, le partisan de la conviction l'impute au monde, à la sottise des hommes ou à la volonté de Dieu ; il ne se sent responsable que de maintenir la flamme de la pure doctrine. Celui de la responsabilité l'assume dans la mesure où il pouvait le prévoir. Test : « s'il arrive un malheur, c'est la faute du monde » est un énoncé de conviction ; « j'aurais pu le prévoir et je ne l'ai pas fait » est un énoncé de responsabilité.",
        },
        { b: "h", t: "Un drame et une dérive" },
        {
          b: "p",
          t: "Le drame de la conviction est que son intégrité peut avoir des conséquences désastreuses pour soi et pour autrui. Weber en dégage la dérive : celui qui ne supporte pas l'« irrationalité éthique du monde » peut en venir à vouloir la catastrophe pour le purifier, espérant que de cette faillite générale la vérité de sa conviction sortira triomphante. C'est la pente du **millénarisme**. Weber ajoute que l'éthique de la conviction épouse facilement un profil religieux ; la remarque vaut pour des cas précis, non pour toute religion : des traditions religieuses combinent des interdits fermes et une casuistique attentive aux effets (voir plus bas).",
        },
        { b: "h", t: "Deux idéaux-types, non deux théories" },
        {
          b: "rem",
          titre: "Des types idéaux",
          t: "Chez Weber, la conviction et la responsabilité sont des **idéaux-types** : des modèles construits et épurés pour comprendre l'action, non des profils qu'on rencontrerait à l'état pur. Nul ne choisit définitivement l'une des deux ; chacun est placé, de cas en cas, devant la nécessité de choisir. Leur incompatibilité est théoriquement indépassable, mais pratiquement surmontée dans la vie. Weber conclut d'ailleurs qu'elles ne sont pas des opposés absolus : elles se complètent, et c'est d'elles ensemble que se compose l'homme qui peut avoir la « vocation » de la politique. Son exemple est Luther devant la Diète de Worms : « ici je me tiens, je ne puis faire autrement », à la fois conviction et responsabilité.",
        },
        {
          b: "piege",
          titre: "Conviction n'est pas déontologisme, responsabilité n'est pas utilitarisme",
          t: "On identifie souvent la conviction au déontologisme (l'intention, le devoir) et la responsabilité au conséquentialisme (les effets). C'est une simplification : Weber les définit comme des types de **rationalité** (en valeur, en finalité), non comme des théories du juste. Un utilitariste peut agir par pure conviction (il est convaincu que seul le bien total compte), et un kantien doit juger avec prudence des circonstances de l'application de sa maxime. La responsabilité de Weber ne se confond pas non plus avec un calcul global du bien : elle poursuit des fins que l'agent reconnaît, en pesant les moyens.",
        },
        { b: "h", t: "Jusqu'où l'agent répond-il ?" },
        {
          b: "p",
          t: "Le versant causal de la responsabilité pose une question pratique : jusqu'où s'étend ce dont je réponds ? On peut distinguer, à partir de l'action (la cause), plusieurs sortes d'effets.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les effets escomptés", t: "Ce que je vise : la réalisation (ou non) du résultat attendu. Je suis responsable de les avoir voulus et de m'être donné les moyens de les atteindre." },
            { titre: "Les effets périphériques ou secondaires", t: "Prévus ou prévisibles, mais non visés, qui accompagnent le résultat. Je dois en répondre dans la mesure où je pouvais les connaître (voir « double effet » plus bas)." },
            { titre: "Les conséquences non souhaitées", t: "Contraires à ce que je veux, mais qu'un agent attentif pouvait prévoir : imputables par négligence." },
            { titre: "L'effet boule de neige", t: "Des suites lointaines et amplifiées, qui échappent peu à peu au contrôle. Elles posent la question de la limite : on ne peut tenir quelqu'un responsable de tout ce que son acte déclenche à l'infini." },
          ],
        },
        {
          b: "p",
          t: "Un effet non voulu et imprévisible n'est donc pas imputable à l'agent au sens de la responsabilité prévisionnelle. Le droit connaît la même idée sous la forme de la faute et de la prévisibilité. La question de la responsabilité devant les conséquences lointaines de la technique est reprise dans « Justice, droits, responsabilité et éthique appliquée » (Jonas).",
        },
        {
          b: "rem",
          titre: "Les conséquences dans le droit musulman",
          t: "Le droit musulman fait, lui aussi, entrer les effets dans le jugement des actes : le principe de *sadd al-dharāʾiʿ* (fermer les voies qui mènent au mal), surtout développé par les mālikites et les ḥanbalites, interdit un acte permis en soi quand il conduit probablement à un mal ; al-Shāṭibī (m. 790/1388, *al-Muwāfaqāt*) demande d'examiner le résultat final (*maʾāl*) d'un acte. Mais l'intention reste première : le hadith « les actes ne valent que par les intentions » (voir « Qu'est-ce que la philosophie morale ? ») porte sur la valeur de l'acte devant Dieu. Pour le versant de la *maṣlaḥa*, voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa ». Chez Bonhoeffer, autre figure de ce débat, l'action responsable assume le risque de la faute (voir le chapitre d'ouverture).",
        },
        {
          b: "retenir",
          t: [
            "Weber (Munich, 1917 et 1919) : éthique de la conviction (rationalité en valeur, intention, absolu) et éthique de la responsabilité (rationalité en finalité, conséquences prévisibles).",
            "Dérives : le millénarisme (conviction), l'opportunisme (responsabilité).",
            "Idéaux-types, non théories : à ne pas confondre avec déontologisme et conséquentialisme ; ils se complètent chez l'homme politique.",
            "La responsabilité distingue effets escomptés, périphériques, non souhaités, boule de neige ; elle va aussi loin que la prévision.",
          ],
        },
      ],
    },
    {
      id: "conflits",
      titre: "Conflits de devoirs et dilemmes (Antigone, criminel)",
      blocs: [
        {
          b: "p",
          t: "Plus on prend un devoir au sérieux, plus on risque qu'il en rencontre un autre. Un **conflit de devoirs** est une situation où l'on ne peut accomplir deux devoirs à la fois ; un **dilemme moral** est un conflit qui paraît sans issue sans faute. Le versant formel (l'agglomération des obligations, l'axiome D, « devoir implique pouvoir ») est étudié dans « Les paradoxes déontiques » (section sur les conflits d'obligations) ; ici, on regarde les cas et les réponses des philosophes.",
        },
        { b: "h", t: "Antigone et Créon" },
        {
          b: "p",
          t: "Dans la tragédie de Sophocle, *Antigone* (vers 441 avant notre ère), Créon, roi de Thèbes, interdit sous peine de mort d'enterrer Polynice, mort en combattant sa cité. Antigone, sa sœur, l'enterre quand même. Les deux se réclament d'une loi : le décret de la cité d'un côté, la loi religieuse immémoriale de l'autre. Créon voit dans celle-ci la loi des morts, non des vivants, trop informelle pour être vraiment prescriptive. Antigone place le devoir familial avant la distinction politique entre ami et ennemi.",
        },
        {
          b: "p",
          t: "Si les deux lois obligent inconditionnellement pour ceux qui les reconnaissent, le conflit est inévitable. Le choix n'est pas entre le bien et le mal, mais entre un bien et un bien : obéir à l'une implique de désobéir à l'autre. Hegel y lit une collision entre deux puissances éthiques, la famille et la loi divine d'un côté, l'État et la loi humaine de l'autre (*Phénoménologie de l'esprit*, 1807, chapitre VI), également fondées et chacune unilatérale : la tragédie est la faillite des deux. Ricœur (*Soi-même comme un autre*, 1990, neuvième étude) y voit la naissance d'un **tragique de l'action** sur fond d'un conflit de devoirs, qui appelle la sagesse pratique (voir la dernière section).",
        },
        {
          b: "rem",
          t: "Formalisation, en une phrase : le conflit s'écrit comme deux obligations dont les objets sont incompatibles ; si l'on admet l'agglomération, on obtient l'obligation d'une impossibilité, contre l'axiome D (voir « Les paradoxes déontiques »). Antigone fournit l'exemple le plus ancien de ce que la logique appelle un dilemme.",
        },
        { b: "h", t: "L'élève de Sartre et le résidu moral" },
        {
          b: "p",
          t: "Dans *L'existentialisme est un humanisme* (1946), Sartre raconte l'histoire d'un élève, pris entre deux devoirs : rester auprès de sa mère, qui n'a plus que lui, ou rejoindre les Forces françaises libres. Ni la morale kantienne ni l'utilitarisme ne lui dit quoi faire. Sartre répond : « tu es libre, choisis », nul ne peut décider à ta place.",
        },
        {
          b: "p",
          t: "Bernard Williams (« Ethical Consistency », 1965) et Ruth Barcan Marcus (« Moral Dilemmas and Consistency », 1980) soutiennent qu'une théorie qui nie les dilemmes passe à côté d'un fait : même quand on a bien choisi, il reste un **résidu moral**, du regret, parfois une dette (excuses, réparation) envers celui que l'on n'a pas servi. Martha Nussbaum (*La fragilité du bien*, 1986) en fait un thème de la tragédie grecque.",
        },
        { b: "h", t: "Trois manières de répondre" },
        {
          b: "cartes",
          items: [
            { titre: "Nier le conflit réel", t: "Kant : une collision de devoirs est inconcevable. Ce qui entre en collision, ce sont des *raisons* d'obligation, dont la plus forte l'emporte : l'autre n'est pas un devoir tout bien considéré (*Doctrine du droit*, introduction). Ross dira : devoir *prima facie* (voir la section suivante)." },
            { titre: "Admettre le tragique", t: "Hegel, Williams, Nussbaum : le dilemme est réel, quel que soit le choix on commet une faute ou on laisse un résidu." },
            { titre: "Juger dans la situation", t: "Aristote, puis Ricœur : la sagesse pratique (*phronèsis*) ajuste la règle au cas ; il n'y a pas de règle pour trancher entre les règles (voir la dernière section)." },
          ],
        },
        { b: "h", t: "Le dilemme du criminel" },
        {
          b: "p",
          t: "Un cas condense l'opposition des deux grandes familles. Un criminel menace de tuer dix personnes si l'on n'en tue pas une. Que faire ? Le cas est une version simplifiée de celui de Jim et des Indiens (Williams, 1973) évoqué plus haut.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le déontologue", t: "Ne pas tuer. Si des conséquences désastreuses résultent de l'accomplissement du devoir, ce n'est pas imputable à l'agent, mais au criminel. Il n'est responsable que de sa fidélité au devoir. Sa raison est **relative à l'agent** : elle porte sur ce que *lui* fait." },
            { titre: "Le conséquentialiste", t: "Le meilleur état du monde est que personne ne soit tué ; faute de mieux, le moindre mal est d'en tuer un seul. Sa raison est **neutre** : elle porte sur l'état du monde, quel que soit celui qui agit." },
          ],
        },
        {
          b: "def",
          titre: "raison relative à l'agent et raison neutre",
          t: "Une **raison neutre** (relative à l'état du monde) vaut pour tout le monde : « qu'il y ait moins de morts » ; elle s'adresse à tout agent de la même façon. Une **raison relative à l'agent** ne vaut que pour celui dont il s'agit : « *je* ne dois pas tuer », « *mes* enfants d'abord ». Les contraintes déontologiques sont relatives à l'agent (Nozick, 1974, parle de « contraintes latérales ») ; le conséquentialisme n'admet que des raisons neutres. Scheffler en tire des prérogatives, des permissions relatives à l'agent.",
        },
        {
          b: "p",
          t: "Les deux classements de préférence sont opposés : ce que le premier juge préférable (ne tuer personne soi-même) est ce que le second juge pire (dix morts). Remarque de précision : le conséquentialiste peut préférer que le criminel n'existe pas ; le cas oppose bien *ne pas faire* et *faire pour empêcher*. Elle se double d'une différence de test. Le critère d'universalisation kantien est centré sur l'agent : pour savoir si mon acte est moral, je me demande ce qui s'ensuivrait si tous agissaient selon la maxime de mon acte. Le conséquentialiste se demande, lui, ce qui résultera de ce que tous feront à la suite de mon acte.",
        },
        {
          b: "p",
          t: "Le déontologisme modéré admet un **seuil** : à partir d'un nombre de vies, l'interdit cède. Le déontologisme absolutiste refuse tout seuil. Le dilemme est un argument pour que les deux familles soient traitées dans des logiques distinctes : l'obligation de ne pas tuer et l'obligation de minimiser le nombre de morts portent sur des choses de nature différente (des actes, des états du monde). Les formaliser dans un même système produit le conflit décrit plus haut (voir « Les paradoxes déontiques »).",
        },
        { b: "h", t: "Devoir implique pouvoir : l'écho social" },
        {
          b: "p",
          t: "Le principe qui lie le devoir au pouvoir (on ne peut exiger que ce qui est possible) est attribué à Kant ; il est en réalité plus subtil. Kant écrit plutôt dans l'autre sens : « tu dois, donc tu peux » : c'est la conscience de la loi morale qui nous révèle notre liberté (*Critique de la raison pratique*, 1788). Le principe lui-même est traité en logique : voir « Les paradoxes déontiques » (aussi pour le *taklīf mā lā yuṭāq* chez les muʿtazilites et les ashʿarites).",
        },
        {
          b: "p",
          t: "Il a une portée sociale. Alain (*Propos*) en tire que « la morale, c'est bon pour les riches » : une vie pauvre est serrée par les événements ; on n'y voit ni arbitraire, ni choix, ni délibération ; certaines vertus y sont imposées, d'autres impossibles. Il hait donc les bons conseils que le bienfaiteur donne au misérable. Conséquence : on ne peut juger moralement les mêmes actes de la même façon selon les capacités que donnent les circonstances ; la morale des pauvres n'est pas celle des riches. La sagesse populaire dit la même chose : à l'impossible nul n'est tenu.",
        },
        {
          b: "retenir",
          t: [
            "Antigone : deux devoirs inconditionnels, un bien contre un bien ; tragique de l'action (Hegel, Ricœur).",
            "Trois réponses : nier le conflit (Kant, Ross), admettre le tragique et le résidu moral (Williams, Marcus, Nussbaum), juger en situation (phronèsis).",
            "Dilemme du criminel : raison relative à l'agent (déontologue) contre raison neutre (conséquentialiste).",
            "Devoir implique pouvoir : Kant dit surtout « tu dois, donc tu peux » ; Alain en tire un point social.",
          ],
        },
      ],
    },
    {
      id: "double-effet-ross",
      titre: "Double effet, devoirs prima facie de Ross",
      blocs: [
        {
          b: "p",
          t: "Deux outils affinent le déontologisme sans le dissoudre dans le calcul des conséquences : la doctrine du double effet, qui dit quand un effet néfaste prévu peut être toléré, et la théorie des devoirs *prima facie* de W. D. Ross, qui dit comment peser des devoirs de nature différente.",
        },
        { b: "h", t: "La doctrine du double effet" },
        {
          b: "def",
          titre: "doctrine du double effet",
          t: [
            "La **doctrine du double effet** pose qu'il est permis d'accomplir un acte bon dont on prévoit un effet néfaste, si cet effet n'est pas voulu. Sa distinction essentielle est entre le **prévu** et le **voulu** : l'agent prévoit la mort de civils, mais ne la vise pas.",
            "Elle vient de Thomas d'Aquin (*Somme théologique*, IIa-IIae, question 64, article 7), à propos de la légitime défense : un seul acte (se défendre) a deux effets, la conservation de sa vie, qui est voulue, et la mort de l'agresseur, qui ne l'est pas ; si on use de plus de violence qu'il ne faut, l'acte devient illicite.",
          ],
        },
        {
          b: "p",
          t: "Michael Walzer (*Guerres justes et injustes*, 1977) la formule en quatre conditions, à partir de la tradition scolastique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'acte est bon en lui-même, ou au moins indifférent (intention bonne).",
            "L'effet direct est moralement acceptable.",
            "L'effet néfaste n'est pas visé, même pas comme un moyen d'obtenir l'effet bon.",
            "L'effet néfaste est proportionné au bien obtenu (il est proportionnellement acceptable).",
          ],
        },
        {
          b: "ex",
          titre: "Bombarder un objectif militaire, bombarder pour terroriser",
          t: "Bombarder un objectif militaire en sachant que des civils seront tués peut être permis si les quatre conditions sont remplies. Bombarder des civils pour démoraliser l'ennemi est interdit : l'effet néfaste (la mort des civils) est visé comme moyen d'obtenir la victoire, ce qui viole la troisième condition. Walzer ajoute une exigence de « double intention » : l'agent doit aussi chercher à réduire le tort aux civils, quitte à courir un risque.",
        },
        {
          b: "ex",
          titre: "La morphine et le médecin",
          t: "Un médecin donne de la morphine pour soulager (effet bon) en sachant que cela réduira la vie du patient. C'est permis si les quatre conditions sont satisfaites (acte bon, soulagement visé, mort non visée comme moyen, proportion entre la douleur évitée et le risque pris). C'est interdit si l'intention est de tuer. La loi française du 22 avril 2005 (dite loi Leonetti) reprend cette logique en prévoyant le traitement dont l'effet secondaire peut être d'abréger la vie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Foot et la différence entre faire et laisser", t: "Philippa Foot (1967) cherche, par le tramway, ce qui distingue détourner un danger de tuer un innocent comme moyen. Elle invoque la différence entre devoirs négatifs (ne pas nuire) et positifs (aider), et entre ce qu'on fait et ce qu'on laisse arriver." },
            { titre: "Le cas de la boucle (Thomson)", t: "Dans la variante du tramway où la voie secondaire boucle et revient sur les cinq, le corps de l'unique personne sert à arrêter le tramway : sa mort est un moyen. Beaucoup jugent pourtant permis de détourner. Thomson (1985) en conclut que la doctrine ne suffit pas." },
            { titre: "L'individuation de l'intention", t: "Qu'est-ce qui compte comme « visé comme moyen » ? Une même action reçoit des descriptions différentes. Anscombe montre que l'intention dépend de la description sous laquelle on agit, ce qui rend les frontières du double effet disputées." },
          ],
        },
        {
          b: "rem",
          titre: "Au carrefour du droit islamique",
          t: "Le droit islamique traite des cas de ce genre. Le juriste al-Ghazālī (m. 505/1111) examine dans *al-Mustaṣfā* le cas du bouclier humain (*tatarrus*) : que faire quand l'ennemi s'abrite derrière des captifs musulmans, et que renoncer à l'attaque ferait périr plus de monde ? Il en tire les conditions qu'il met à la *maṣlaḥa* retenue : nécessaire, certaine, générale. La maxime de choisir le moindre de deux maux (*irtikāb akhaff al-ḍararayn*) est de la même famille. Les conditions de la proportion sont celles du double effet ; le fondement, lui, est une Loi, non un principe de morale indépendant. Voir « Rāzī conventionnaliste : convention, ordre et pouvoir » (mal moindre).",
        },
        {
          b: "p",
          t: "Lien avec la logique : la différence entre « voulu » et « prévu » rappelle les opérateurs d'intention et la logique de l'agentivité (*stit*), qui distinguent un acte de la manière de l'accomplir ; le paradoxe du meurtre doux (Forrester, 1984) joue sur cette différence. Voir « Les paradoxes déontiques ».",
        },
        { b: "h", t: "Ross : des devoirs *prima facie*" },
        {
          b: "p",
          t: "William David Ross (1877-1971), dans *The Right and the Good* (1930), puis *The Foundations of Ethics* (1939), attaque à la fois le monisme utilitariste (il n'y a pas un seul devoir, celui de produire le bien) et l'absolutisme kantien (aucun devoir n'est sans exception). Il pose une pluralité de devoirs irréductibles, tous « *prima facie* » : ils s'imposent à première vue.",
        },
        {
          b: "def",
          titre: "devoir prima facie et devoir effectif",
          t: "Un devoir **prima facie** est ce qu'on doit faire en l'absence d'un devoir plus pressant qui s'y oppose. Le devoir **effectif** (ou tout bien considéré) est celui qui résulte de la pesée de tous les devoirs *prima facie* qui s'appliquent à la situation. Ross avoue que l'expression est mal choisie : un devoir *prima facie* n'est pas apparent, mais conditionnel ; la justesse d'un acte est un résultat de plusieurs tendances. La logique dyadique de ces devoirs défaisables est dans « Les obligations conditionnelles ».",
        },
        {
          b: "p",
          t: "Ross recense **sept** devoirs *prima facie*. Les trois premiers viennent d'actes passés qui créent un lien ; le quatrième, de la répartition du bonheur et du mérite ; les trois derniers, de la situation présente d'autrui et de soi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fidélité", t: "Tenir ses promesses et dire la vérité : le lien vient d'un engagement antérieur." },
            { titre: "Réparation", t: "Réparer un tort que j'ai causé : le lien vient d'un acte fautif antérieur." },
            { titre: "Gratitude", t: "Rendre service pour un service reçu : le lien vient d'un bienfait antérieur." },
            { titre: "Justice", t: "Faire en sorte que bonheur et mérite soient en proportion : le lien vient du mérite des personnes." },
            { titre: "Bienfaisance", t: "Améliorer la condition des autres, en vertu, en intelligence et en bonheur." },
            { titre: "Perfectionnement de soi", t: "Améliorer sa propre vertu et son intelligence." },
            { titre: "Non-malfaisance", t: "Ne pas nuire. Ross la juge plus contraignante que la bienfaisance, sans que cette priorité soit stricte." },
          ],
        },
        {
          b: "p",
          t: "Aucune règle générale ne fixe d'avance l'ordre entre ces devoirs. Ross admet que la non-malfaisance pèse en général plus que la bienfaisance, mais pour le reste la décision revient à la perception de la situation, selon une idée qu'il emprunte à Aristote. Son exemple de la promesse sert contre l'utilitarisme : une promesse faite à un mourant lie par elle-même, non seulement parce que la tenir produit un peu plus de bien. Il réfute aussi Kant : le devoir de fidélité peut être légitimement vaincu par un devoir de secours.",
        },
        {
          b: "p",
          t: "**Connaissance.** Les devoirs *prima facie* sont connus par intuition : leur évidence n'est pas immédiate au premier regard, mais s'établit après réflexion suffisante, comme celle des axiomes des mathématiques. C'est un **intuitionnisme** moral, qui admet des vérités morales évidentes par elles-mêmes mais pluralistes. Rawls (1971) appelle « intuitionnisme » toute théorie qui admet des principes multiples sans règle de priorité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La liste est-elle arbitraire ?", t: "On y a vu un inventaire sans principe d'unité. Ross répond qu'elle est issue de la réflexion sur les jugements réfléchis ; des auteurs comme Robert Audi cherchent à l'unifier par une raison kantienne." },
            { titre: "Pas de procédure de décision", t: "Il n'y a pas de critère pour peser. Réponse : on ne devrait pas exiger d'une théorie morale plus de précision que le sujet n'en permet (Aristote)." },
            { titre: "Le particularisme", t: "Jonathan Dancy (*Ethics Without Principles*, 2004) va plus loin : une même considération peut peser pour dans un cas et contre dans un autre. Il n'y a pas de devoirs *prima facie*, seulement des raisons dont le rôle dépend du contexte." },
          ],
        },
        {
          b: "rem",
          t: "Ross est aussi la référence que la littérature contemporaine sur le kalām rapproche des muʿtazilites : voir « Les muʿtazilites : aspects et valeur objective » et, pour les quatre sens de *ḥasan*, « Ḥusn et qubḥ : définitions et trois sens ». Le rapprochement est une analogie de lecture, non une identité de théories.",
        },
        {
          b: "retenir",
          t: [
            "Double effet : un effet néfaste prévu mais non voulu peut être toléré si l'acte est bon, l'effet direct acceptable, l'effet néfaste non visé même comme moyen, et proportionné (Thomas d'Aquin, Walzer).",
            "Limites : individuation de l'intention, le cas de la boucle.",
            "Ross : sept devoirs *prima facie* (fidélité, réparation, gratitude, justice, bienfaisance, perfectionnement de soi, non-malfaisance), irréductibles ; le devoir effectif résulte d'une pesée, connue par intuition.",
          ],
        },
      ],
    },
    {
      id: "arbitrage",
      titre: "Hétérogénéité des principes et arbitrage",
      blocs: [
        {
          b: "p",
          t: "Après les deux grandes familles, que faire quand elles se contredisent ? Une thèse possible, et la plus répandue aujourd'hui, est que les principes normatifs sont **hétérogènes** : on ne peut les réduire l'un à l'autre. C'est la morale elle-même qui est composite.",
        },
        { b: "h", t: "Trois exigences indépendantes" },
        {
          b: "cartes",
          items: [
            { titre: "Accomplir sa vie", t: "Partialité : les obligations envers les proches, les amis, les engagements pris ; l'éthique des vertus et du bien." },
            { titre: "Augmenter le bien", t: "Le conséquentialisme : faire que le monde soit meilleur, impartialement." },
            { titre: "Ne pas nuire", t: "Le déontologisme : des interdits et des droits qu'aucun bénéfice n'efface." },
          ],
        },
        {
          b: "p",
          t: "Thèse : les trois principes ne se réduisent pas l'un à l'autre. Le devoir d'amitié n'est pas catégorique comme celui de tenir sa promesse, mais rien ne prouve qu'il ne soit pas moral. Les conflits ne viennent pas d'une erreur de raisonnement : ils résultent de l'hétérogénéité de la morale elle-même (Larmore). Thomas Nagel va dans le même sens avec sa « fragmentation de la valeur » (*Questions mortelles*, 1979) : il distingue plusieurs types de valeurs irréductibles, les obligations, les droits, l'utilité, les fins de perfection et les engagements privés.",
        },
        { b: "h", t: "Larmore : le principe de partialité" },
        {
          b: "p",
          t: "Dans *Modernité et morale* (1993), Charles Larmore avance que la morale moderne combine ce que les Anciens et les Modernes ont chacun vu. D'un côté, des obligations *particularistes* liées à un désir ou à un intérêt de l'agent : c'est le **principe de partialité**, qui exprime la priorité du bien sur le juste. De l'autre, des obligations inconditionnelles, que seuls les Modernes ont isolées.",
        },
        {
          b: "def",
          titre: "bien subjectif et bien objectif",
          t: "Un bien **subjectif** est bon *pour moi* : une relation à deux places, *bon(x, a)*, relative à l'agent *a*. Un bien **objectif** est bon pour tous : *bon(x)*, absolu. Les hommes diffèrent sur le bien ; la question est de savoir ce qui, dans le bien, est objectif.",
        },
        {
          b: "p",
          t: "Larmore distingue quatre choses qui méritent le nom de « bonnes » : (a) éviter la douleur physique, (b) satisfaire les besoins premiers, (c) satisfaire les préférences à court terme, (d) satisfaire les préférences à long terme (projets, engagements). Sur les deux dernières, les hommes divergent : le bien objectif se limite donc surtout aux deux premières.",
        },
        {
          b: "ex",
          titre: "Une pensée de trop",
          t: "Bernard Williams (« Persons, Character and Morality », 1976) imagine un homme qui peut sauver de la noyade soit sa femme, soit un inconnu, et qui commence par se demander si le principe impartial lui permet de choisir sa femme : il a, dit Williams, « une pensée de trop ». La partialité envers ses proches n'est pas une exception qu'il faudrait justifier : elle fait partie de ce qui donne sens à une vie. L'utilitarisme, qui demande l'impartialité, est ici mis en question.",
        },
        { b: "h", t: "Règles empiriques pour arbitrer" },
        {
          b: "p",
          t: "Peut-on arbitrer entre les principes sans règle absolue ? Laurent Cournarie, qui suit Larmore, propose des critères d'expérience. La faiblesse du conséquentialisme tient à l'indétermination de la notion de bien, qui fragilise l'idée de calcul. Si l'on s'en tient aux quatre biens de Larmore, il est raisonnable de ne pas sacrifier systématiquement le devoir d'amitié au principe conséquentialiste, mais seulement pour éviter la douleur physique (a) et satisfaire les besoins premiers (b), parce que ce sont des biens urgents et objectifs. Autre règle : les raisons conséquentialistes ne l'emportent sur les raisons déontologiques que si le mal encouru est, d'une part, plus grave que l'accomplissement du devoir (dix tués contre une infraction), d'autre part suffisamment certain (évaluer l'intention réelle du criminel).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Y a-t-il un interdit ou un droit en jeu ? Si oui, il pèse lourd, et ne cède que devant un mal bien plus grave.",
            "Les conséquences sont-elles graves, certaines, et portent-elles sur des biens objectifs (vie, douleur, besoins) ?",
            "Qu'est-ce que je dois à ceux avec qui j'ai un lien particulier (promesse, amitié, famille) ?",
            "Quel genre de personne ma décision fait-elle de moi ?",
          ],
        },
        {
          b: "rem",
          t: "Cette grille est un outil de travail, non un algorithme : c'est précisément parce qu'aucune règle ne trie les règles que la sagesse pratique est requise.",
        },
        { b: "h", t: "Sagesse pratique et équité" },
        {
          b: "p",
          t: "Face aux conflits, Ricœur (*Soi-même comme un autre*, neuvième étude) rappelle qu'il n'y a pas de règle pour trancher entre les règles. Il convoque la **phronèsis**, la prudence ou sagesse pratique d'Aristote : la capacité de juger dans la situation, d'ajuster la règle à l'espèce. L'**équité** (*epieikeia*), chez Aristote, corrige la loi quand son universalité la rend insuffisante pour le cas (*Éthique à Nicomaque*, V, 10) ; pour Ricœur, c'est « un autre nom du sens de la justice » une fois traversés les conflits d'application. Pour la phronèsis en détail, voir « Bonheur, sagesse et vertus ».",
        },
        {
          b: "p",
          t: "Ricœur illustre le propos par trois épreuves : l'universel et l'historicité (pas de dialogue entre un universel abstrait et un particulier, mais traduction entre cultures pour dégager des universaux en puissance dans chacune) ; la médecine, avec le serment d'Hippocrate et l'exercice de la médecine en milieu carcéral ; l'hétérogénéité des biens à répartir, qui renvoie à la justice (voir « Justice, droits, responsabilité et éthique appliquée »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aucune théorie n'épuise l'expérience morale", t: "Chaque grande théorie capte une part de nos jugements et en laisse d'autres." },
            { titre: "L'irréductibilité signale une insuffisance", t: "L'irréductibilité des principes montre l'insuffisance de toute éthique normative, comme de toute anti-théorie qui refuserait de systématiser." },
            { titre: "Règle d'or et sagesse pratique", t: "La règle d'or est le principe suprême, la sagesse pratique son plein exercice ; il faut revaloriser la prudence." },
          ],
        },
        {
          b: "p",
          t: "Pour Ricœur, la morale ne remplace pas l'éthique : elle la complète, et l'éthique lui revient enrichie. Même les kantiens modernes parlent de jugement : appliquer l'impératif à un cas demande déjà d'en décrire la maxime. La philosophie morale n'a donc pas pour but de supprimer le jugement, mais de l'éclairer, d'où les méthodes que le domaine expose ailleurs : équilibre réfléchi (« Qu'est-ce que la philosophie morale ? »), procédures de justice (« Justice, droits, responsabilité et éthique appliquée »), recours à la révélation et à la raison dans la théologie islamique (« L'éthique du kalām : cadre, sources et auteurs »).",
        },
        {
          b: "retenir",
          t: [
            "Les principes (vie accomplie, bien total, non-nuisance) sont hétérogènes : les conflits viennent de la morale elle-même (Larmore, Nagel).",
            "Partialité : obligations liées à un lien (Larmore, Williams) ; bien subjectif (bon pour moi) et objectif (bon pour tous).",
            "Arbitrage : le conséquentialisme l'emporte seulement pour des biens urgents et objectifs, des maux plus graves et certains.",
            "Il n'y a pas de règle pour trancher entre les règles : phronèsis et équité (Aristote, Ricœur).",
          ],
        },
      ],
    },
  ],
  exercices: [
    qcm("e1", 1, ["familles"], "Quel principe un conséquentialiste retient-il pour juger un mensonge ?", [
      o("Ses effets sur le bien total.", "Le conséquentialiste juge l'acte à ses conséquences, appréciées par le bien-être des personnes touchées.", true),
      o("Sa conformité à une règle absolue de véracité.", "C'est le critère d'un déontologue absolutiste, pour qui la règle vaut quels que soient les effets."),
      o("Ce qu'il révèle du caractère du menteur.", "C'est le point de vue de l'éthique des vertus, troisième famille."),
      o("La seule intention de celui qui ment.", "L'intention seule caractérise plutôt une éthique de la conviction ; le conséquentialiste regarde les effets."),
    ]),
    vf("e2", 1, ["impcat"], "« Si tu veux réussir ton examen, révise » est un impératif catégorique.", false, "C'est un impératif hypothétique : sa validité est suspendue à la fin voulue (réussir). L'impératif catégorique commande sans condition."),
    qcm("e3", 1, ["regle-or"], "« Traite les autres comme tu veux être traité » : de quelle formule s'agit-il ?", [
      o("De la règle d'or, sous sa forme positive.", "Elle prescrit de faire pour autrui ce qu'on voudrait qu'il fasse pour soi (Matthieu 7,12 ; Luc 6,31).", true),
      o("De la règle d'or, sous sa forme négative.", "La forme négative interdit de faire à autrui ce qu'on ne voudrait pas subir (Tobie, Hillel)."),
      o("D'un impératif hypothétique de prudence.", "Ricœur souligne que la règle d'or est catégorique : elle n'est pas un calcul de prudence."),
      o("De la loi du talion.", "Le talion règle la sanction d'un tort (équivalence), non une conduite générale."),
    ]),
    vf("e4", 1, ["exigence"], "Tout acte moralement bon est obligatoire.", false, "Il existe des actes bons mais non dus, dits surérogatoires : une aumône volontaire (ṣadaqa) ou un acte héroïque, dont l'omission n'est pas blâmable."),
    nb("e5", 1, ["formules"], "Combien de formulations principales de l'impératif catégorique le cours distingue-t-il (loi universelle, humanité comme fin, autonomie et règne des fins) ?", 3, "Trois : la loi universelle (avec sa variante de la loi de la nature), l'humanité comme fin en soi, l'autonomie et le règne des fins."),
    qcm("e6", 1, ["humanite"], "Un employeur trompe un salarié pour l'exploiter. Viole-t-il la formule de l'humanité ?", [
      o("Oui : il le traite seulement comme un moyen.", "Le salarié ne peut consentir à un projet qu'il ignore ; il est utilisé sans être respecté comme fin.", true),
      o("Non : tout salarié est un moyen, c'est son rôle.", "La formule n'interdit pas d'être un moyen, mais de n'être *que* cela."),
      o("Non : il y a un contrat de travail.", "Un contrat obtenu par la tromperie n'est pas un consentement éclairé."),
      o("Cela dépend uniquement des conséquences.", "La formule est déontologique : elle porte sur la manière de traiter la personne, non sur le bilan."),
    ]),
    nb("e7", 2, ["interdit", "juste-bien"], "Sur les dix commandements du Décalogue, combien sont des interdits (formulés négativement) ?", 8, "Huit interdits (autres dieux, idoles, nom en vain, meurtre, adultère, vol, faux témoignage, convoitise) et deux prescriptions (le sabbat, les parents)."),
    qcm("e8", 2, ["impcat"], "Un commerçant rend la monnaie exacte par peur de perdre sa clientèle. Agit-il par devoir ?", [
      o("Non : il agit conformément au devoir seulement.", "Son acte est conforme à la loi morale, mais son motif est l'intérêt ; pour Kant, seul le motif du devoir donne une valeur morale.", true),
      o("Oui : puisqu'il fait ce qui est juste.", "Ce qui est juste est la conformité ; l'acte par devoir exige le motif du devoir."),
      o("Il agit contre le devoir.", "Son acte est conforme au devoir : il rend la monnaie exacte."),
      o("La question n'a pas de sens pour Kant.", "Elle est au contraire l'exemple que Kant utilise pour distinguer les deux cas."),
    ]),
    vf("e9", 2, ["kant-soi"], "Pour Kant, il n'y a de devoirs qu'envers autrui.", false, "Kant distingue, dans la *Doctrine de la vertu* (1797), des devoirs envers soi (ne pas se tuer, ne pas mentir, cultiver ses talents) ; ils fondent même les devoirs envers autrui."),
    qcm("e10", 2, ["familles"], "« On ne doit jamais torturer, même pour sauver des vies. » Quelle position exprime cette phrase ?", [
      o("Le déontologisme absolutiste.", "L'interdit vaut sans exception, même devant une catastrophe.", true),
      o("Le déontologisme modéré.", "Le déontologisme modéré admet un seuil devant lequel l'interdit cède ; la phrase n'en admet aucun."),
      o("Le conséquentialisme négatif.", "Il viserait à minimiser la souffrance, ce qui pourrait justifier de torturer un coupable pour en sauver beaucoup."),
      o("L'utilitarisme de la règle.", "Il justifie les règles par leurs effets ; la phrase refuse justement de tenir compte des effets."),
    ]),
    qcm("e11", 2, ["weber"], "« Je ne mentirai pas, même pour sauver un innocent. » À quelle éthique cette phrase appartient-elle ?", [
      o("À l'éthique de la conviction (déontologique).", "L'agent reste fidèle à une valeur quelles que soient les suites : c'est la rationalité en valeur.", true),
      o("À l'éthique de la responsabilité.", "Elle se soucierait des conséquences prévisibles, donc de la vie de l'innocent."),
      o("À l'utilitarisme de l'acte.", "L'utilitarisme de l'acte calcule les effets de chaque acte et permettrait ce mensonge."),
      o("À l'opportunisme.", "L'opportunisme choisit la fin la plus accessible ; ce n'est pas ici le cas."),
    ]),
    vf("e12", 2, ["nuisance"], "Selon le principe de non-nuisance de Mill, on peut contraindre un individu pour son propre bien.", false, "Le principe n'autorise de limiter la liberté d'un individu que pour empêcher qu'il nuise aux autres ; il écarte le paternalisme."),
    nb("e13", 2, ["ross"], "Combien de devoirs *prima facie* W. D. Ross recense-t-il ?", 7, "Sept : fidélité, réparation, gratitude, justice, bienfaisance, perfectionnement de soi, non-malfaisance."),
    qcm("e14", 2, ["utilitarisme"], "Que signifie la formule « chacun compte pour un, personne pour plus d'un » ?", [
      o("L'impartialité : le bonheur de chacun pèse autant dans le calcul.", "Le principe d'utilité ne fait pas de privilégié ; toute personne touchée compte de la même façon.", true),
      o("Chacun doit gagner le même revenu.", "Il s'agit de la manière de compter les intérêts, non d'une règle de répartition des richesses."),
      o("Seuls les citoyens d'un même État comptent.", "Le principe est universel : la distance et la nationalité ne comptent pas."),
      o("Les plus pauvres comptent plus que les riches.", "Ce serait une priorité aux plus mal lotis ; la formule dit l'égalité de poids."),
    ]),
    vf("e15", 2, ["juste-bien", "interdit"], "Le Décalogue est un exemple d'éthique du juste : l'idéal y prend la forme d'un commandement.", true, "Dans une éthique du juste, l'action est morale si elle obéit à la règle sans consulter le désir ; l'éthique du bien vise une vie bonne attractive."),
    qcm("e16", 3, ["objections"], "Quelle objection l'exemple du chirurgien et de ses cinq patients adresse-t-il à l'utilitarisme ?", [
      o("Il semble autoriser le sacrifice d'un innocent dès que la somme des biens l'exige.", "Un mort contre cinq vies sauvées : le calcul pur approuve l'acte, alors que presque personne ne le tient pour permis.", true),
      o("Il exige trop de sacrifices de soi.", "C'est l'objection de l'exigence, qui porte sur ce que l'agent doit donner de lui-même."),
      o("Il ignore les conséquences.", "Au contraire, il ne regarde que les conséquences."),
      o("Il suppose que le plaisir soit le seul bien.", "Cette objection relève plutôt de la machine à expériences de Nozick."),
    ]),
    qcm("e17", 3, ["objections", "ross"], "Que montre, selon Ross, l'exemple de la promesse faite à un mourant ?", [
      o("Le devoir de fidélité vaut par lui-même, et non par la seule somme des biens produits.", "Même si une autre affectation produisait un peu plus de bien, la promesse lie : c'est un devoir irréductible.", true),
      o("Les promesses faites à un mourant ne lient pas.", "Ross soutient le contraire."),
      o("Il faut toujours produire le plus de bien possible.", "C'est la thèse utilitariste que l'exemple met en cause."),
      o("Seule l'intention de celui qui promet compte.", "Ross ne parle pas d'intention seule : il affirme l'existence d'un devoir de fidélité."),
    ]),
    qcm("e18", 3, ["formules"], "On teste la maxime : « Je ne rendrai pas l'argent emprunté quand je serai sûr de ne pas être retrouvé. » Que donne le test d'universalisation ?", [
      o("Elle échoue : généralisée, elle détruit la pratique de l'emprunt dont elle dépend (contradiction dans la conception).", "Si tout emprunteur introuvable gardait l'argent, plus personne ne prêterait : la maxime se détruit elle-même.", true),
      o("Elle passe le test : on peut vouloir un monde sans prêts.", "Ce monde est pensable, mais l'emprunteur qui compte sur les prêts de la maxime ne peut le vouloir, et la maxime elle-même suppose la pratique qu'elle ruine."),
      o("Elle échoue parce que ses conséquences sont mauvaises dans ce cas.", "Le test porte sur la forme de la règle généralisée, non sur les effets d'un cas particulier."),
      o("On ne peut rien dire sans connaître la somme empruntée.", "La somme ne change pas la structure de la maxime."),
    ]),
    qcm("e19", 3, ["weber"], "Un effet non voulu et imprévisible d'une action est-il imputable à l'agent ?", [
      o("Non, au sens de la responsabilité prévisionnelle.", "On répond des effets qu'on pouvait raisonnablement prévoir ; au-delà, la responsabilité s'arrête, y compris pour l'effet boule de neige.", true),
      o("Oui : l'agent répond de tout ce que son acte déclenche, même à l'infini.", "La responsabilité de Weber est limitée par la connaissance que l'agent peut avoir."),
      o("Oui, mais seulement s'il est favorable.", "La prévisibilité, non le caractère favorable, détermine l'imputation."),
      o("Cela dépend uniquement de la pureté de son intention.", "L'intention relève de l'éthique de la conviction ; la responsabilité regarde les effets prévisibles."),
    ]),
    vf("e20", 3, ["conflits"], "Pour Hegel, le conflit d'Antigone et de Créon oppose un bien à un mal.", false, "Il oppose deux puissances éthiques, la famille avec la loi divine et l'État avec la loi humaine, également fondées mais unilatérales : un bien contre un bien."),
    qcm("e21", 3, ["double-effet"], "Un médecin administre de la morphine pour soulager, en sachant que cela réduira la vie du patient. Que dit la doctrine du double effet ?", [
      o("C'est permis si les quatre conditions sont satisfaites ; c'est interdit si l'intention est de tuer.", "L'effet néfaste est prévu mais non voulu, ni moyen, et proportionné ; si la mort est visée, la troisième condition échoue.", true),
      o("C'est toujours interdit, puisqu'il prévoit la mort.", "La doctrine distingue précisément le prévu du voulu."),
      o("C'est toujours permis puisque le résultat est bon.", "Un acte dont l'effet néfaste serait visé ou disproportionné reste interdit."),
      o("C'est permis seulement si le patient survit.", "Les conditions portent sur l'intention et la proportion, non sur l'issue."),
    ]),
    qcm("e22", 3, ["regle-or"], "Pourquoi Kant refuse-t-il de faire de la règle d'or un principe moral ?", [
      o("Elle ne contient pas le fondement des devoirs envers soi, de bienfaisance et de justice : le criminel pourrait l'invoquer contre le juge.", "C'est l'objection de la note des *Fondements* : une règle qui se règle sur mes désirs ne peut fonder des devoirs universels.", true),
      o("Elle est trop exigeante pour la plupart des gens.", "Ce n'est pas l'objection de Kant."),
      o("Elle est un simple impératif hypothétique.", "Pour Ricœur, elle est catégorique ; Kant critique son contenu et son fondement."),
      o("Elle n'existe que dans le christianisme.", "On la trouve dans de nombreuses cultures et religions."),
    ]),
    qcm("e23", 3, ["interdit"], "Que signifie que « la forme négative de l'interdiction est inexpugnable » ?", [
      o("À chaque figure de la violence répond un non : la norme morale prend la forme d'un interdit.", "La morale naît du refus de l'intolérable : tu ne tueras pas, tu ne mentiras pas.", true),
      o("Les interdits n'ont jamais d'exception.", "Le déontologisme modéré admet des seuils ; la formule ne dit pas cela."),
      o("Le Décalogue ne contient que des interdits.", "Il contient aussi deux prescriptions : le sabbat et l'honneur des parents."),
      o("Les devoirs positifs n'existent pas.", "Ils existent (bienfaisance, gratitude) ; la thèse porte sur la forme que prend la norme face au mal."),
    ]),
    vf("e24", 3, ["ross"], "Pour Ross, les devoirs prima facie se classent d'avance en une hiérarchie stricte.", false, "Ross refuse un classement général : la non-malfaisance pèse en principe plus que la bienfaisance, mais la décision se prend en situation, par une perception du cas."),
    qcm("e25", 3, ["juste-bien"], "Que soutient Larmore sur les philosophes grecs, Platon et Aristote ?", [
      o("Ils ignorent l'idée moderne d'obligation inconditionnelle.", "Chez eux tout part du bien de l'agent ; le devoir inconditionnel est une idée des Modernes.", true),
      o("Ils fondent la morale sur l'impératif catégorique.", "Cet impératif est de Kant, en 1785."),
      o("Ils ne parlent que de conséquences.", "Ils parlent de vertus et de vie bonne, non d'un calcul des conséquences."),
      o("Ils donnent la priorité au juste sur le bien.", "C'est l'inverse : priorité du bien chez les Anciens."),
    ]),
    qcm("e26", 3, ["nuisance"], "Selon le minimalisme moral d'Ogien, un acte consenti et privé, qui ne cause de tort à personne d'autre, est-il répréhensible ?", [
      o("Non : n'est répréhensible que ce qui cause des dommages à autrui sans son consentement.", "C'est le principe de non-nuisance de Mill, repris par Ogien, qui refuse les devoirs envers soi.", true),
      o("Oui, s'il porte atteinte à la dignité de la personne.", "Cette position, kantienne, est celle que le minimalisme met en question."),
      o("Oui, s'il est contraire aux devoirs envers soi.", "Ogien ne reconnaît pas de devoirs envers soi."),
      o("Cela dépend du jugement de la majorité.", "Le minimalisme est neutre à l'égard des conceptions du bien."),
    ]),
    vf("e27", 3, ["hetero"], "Pour Ricœur, la morale remplace l'éthique.", false, "Elle la complète : l'éthique est première, la morale en est l'épreuve par la norme, et l'éthique revient enrichie par la sagesse pratique."),
    qcm("e28", 4, ["conflits"], "Dans le dilemme du criminel (dix morts si l'on n'en tue pas un), quelqu'un dit : « Le tort revient au criminel et non à moi. » Quelle position est-ce ?", [
      o("Une position déontologique, fondée sur une raison relative à l'agent.", "Le déontologue ne répond que de sa fidélité au devoir ; les effets du refus sont imputés à autrui.", true),
      o("Un utilitarisme de l'acte.", "L'utilitariste regarde l'état du monde (dix morts contre un) et jugerait l'acte de tuer un seul."),
      o("Un conséquentialisme négatif.", "Il minimiserait la souffrance totale, donc le nombre de morts."),
      o("L'éthique de la responsabilité de Weber.", "Elle répond des conséquences prévisibles, donc elle n'invoquerait pas le tort du criminel pour s'en exonérer."),
    ]),
    qcm("e29", 4, ["utilitarisme"], "Qu'est-ce que l'utilitarisme de la règle ?", [
      o("On évalue les règles par les conséquences de leur adoption générale, puis on agit selon les bonnes règles.", "C'est la version de Brandt et Hooker ; elle protège contre le chirurgien en défendant la règle qui l'interdit.", true),
      o("On évalue chaque acte isolément par ses conséquences.", "C'est l'utilitarisme de l'acte (Bentham, Smart)."),
      o("On vise seulement à minimiser la souffrance.", "C'est l'utilitarisme négatif (Popper)."),
      o("On suit au quotidien des principes intuitifs et l'on calcule en cas de conflit.", "C'est l'utilitarisme à deux niveaux de Hare."),
    ]),
    qcm("e30", 4, ["objections"], "Quelle est l'objection de Bernard Williams (George et Jim) à l'utilitarisme ?", [
      o("Il aliène l'agent de ses engagements propres en le réduisant à un canal de l'utilité générale.", "C'est l'objection de l'intégrité : l'utilitarisme demande de sacrifier ses projets au calcul impartial.", true),
      o("Il n'est pas assez impartial.", "L'utilitarisme est précisément impartial, et c'est ce que Williams interroge."),
      o("Il prouve que le plaisir n'est pas le seul bien.", "Cet argument est celui de la machine à expériences de Nozick."),
      o("Il justifie un monstre d'utilité.", "Le monstre d'utilité est l'argument de Nozick sur la séparation des personnes."),
    ]),
    vf("e31", 4, ["humanite"], "La formule kantienne de l'humanité interdit de traiter autrui comme un moyen.", false, "Elle interdit de le traiter *seulement* comme un moyen : on peut utiliser les services de quelqu'un tout en le traitant en même temps comme une fin, si l'on respecte sa dignité et son consentement."),
    qcm("e32", 4, ["hetero"], "Selon le cours (qui suit Larmore), pour quels biens le devoir d'amitié peut-il céder au principe conséquentialiste ?", [
      o("Éviter la douleur physique et satisfaire les besoins premiers.", "Ce sont des biens urgents et objectifs, sur lesquels les hommes s'accordent.", true),
      o("Satisfaire les préférences à court et à long terme.", "Sur ces préférences, les hommes divergent : elles ne forment pas un bien objectif."),
      o("Éviter la douleur physique et satisfaire les préférences à long terme.", "Les préférences à long terme (projets, engagements) sont des biens subjectifs."),
      o("Aucun : le devoir d'amitié est absolu.", "Le cours admet au contraire un seuil pour les biens urgents et objectifs."),
    ]),
    qcm("e33", 4, ["double-effet"], "Pourquoi la doctrine du double effet peut-elle permettre de bombarder un objectif militaire (avec des victimes civiles prévues) mais interdit-elle de bombarder des civils pour démoraliser l'ennemi ?", [
      o("Dans le second cas, la mort des civils est visée comme moyen d'obtenir la victoire.", "La troisième condition exige que l'effet néfaste ne soit pas visé, même comme moyen.", true),
      o("Dans le second cas, il y a plus de morts.", "Le nombre n'est pas le critère : la proportion est la quatrième condition, et la distinction porte sur l'intention."),
      o("Dans le premier cas, il n'y a aucun effet néfaste.", "L'effet néfaste existe : les victimes civiles sont prévues."),
      o("La doctrine interdit tout bombardement.", "Elle autorise l'acte bon dont on prévoit un effet néfaste non voulu."),
    ]),
    qcm("e34", 4, ["familles"], "Que peut-on dire de l'attribution à Moore de la tripartition conséquentialisme, déontologisme, éthique des vertus ?", [
      o("C'est une classification de commodité fixée plus tard ; Moore défendait surtout un conséquentialisme non hédoniste.", "Le mot « consequentialism » date de 1958 (Anscombe) ; Sidgwick, Moore et Broad préparent le classement sans l'énoncer.", true),
      o("Elle figure telle quelle dans les *Principia ethica* (1903).", "Les *Principia ethica* ne contiennent pas cette tripartition."),
      o("Elle est due à Aristote.", "Aristote est la référence de l'éthique des vertus, non l'auteur du classement."),
      o("Le mot « conséquentialisme » vient de Kant.", "Kant est déontologue ; le mot date de 1958."),
    ]),
    nb("e35", 4, ["double-effet"], "Combien de conditions la formulation de Walzer retient-elle pour la doctrine du double effet ?", 4, "Quatre : acte bon ou indifférent, effet direct acceptable, effet néfaste non visé même comme moyen, effet néfaste proportionné."),
    qcm("e36", 5, ["kant-soi"], "Comment Kant fonde-t-il l'existence de devoirs envers soi ?", [
      o("L'obligation naît de l'autolégislation : l'être raisonnable (*homo noumenon*) oblige l'être sensible en lui (*homo phaenomenon*).", "Cette distinction répond à l'objection que je pourrais me délier moi-même.", true),
      o("Par réciprocité avec les devoirs envers autrui.", "Pour Kant, c'est l'inverse : les devoirs envers soi sont la condition de ceux envers autrui."),
      o("Par un commandement de Dieu, imposé à la créature.", "Une morale fondée sur la volonté de Dieu serait hétéronome."),
      o("Par des conseils de prudence pour son bonheur.", "Les conseils de prudence sont des impératifs hypothétiques, non des devoirs."),
    ]),
    qcm("e37", 5, ["weber", "familles"], "Pourquoi ne faut-il pas identifier l'éthique de la conviction au déontologisme et l'éthique de la responsabilité au conséquentialisme ?", [
      o("Weber distingue deux rationalités (en valeur, en finalité), non deux théories du juste : un utilitariste peut agir par conviction, un kantien doit juger avec prudence.", "Ce sont des types d'orientation de l'action, des idéaux-types ; leur recoupement avec les familles de théories n'est que partiel.", true),
      o("Weber n'a jamais parlé des conséquences.", "Il en fait le centre de la responsabilité."),
      o("Ce sont deux éthiques des vertus.", "Ni l'une ni l'autre ne porte sur la personne et ses dispositions."),
      o("La responsabilité ignore les moyens.", "Elle leur donne au contraire la priorité."),
    ]),
    vf("e38", 5, ["exigence"], "Pour répondre à l'objection de l'exigence, Scheffler propose d'accorder à l'agent une prérogative : donner à ses projets et à ses proches un poids supérieur à celui du calcul impartial.", true, "C'est la « prérogative centrée sur l'agent » de *The Rejection of Consequentialism* (1982), qui permet de ne pas toujours maximiser le bien impartial."),
    qcm("e39", 5, ["conflits"], "Que dit Kant des conflits de devoirs ?", [
      o("Une collision de devoirs est inconcevable : ce qui s'oppose, ce sont des raisons d'obligation, et la plus forte l'emporte.", "Dans la *Doctrine du droit*, un devoir est une nécessité de l'action : deux devoirs ne peuvent entrer en collision, seules les raisons peuvent s'opposer.", true),
      o("Ils sont fréquents et se résolvent par le calcul des conséquences.", "Kant ne résout pas les conflits par un calcul."),
      o("Ils sont insolubles : Kant admet des dilemmes sans issue.", "Il les nie au sens strict."),
      o("Ils se tranchent en suivant le devoir envers autrui avant le devoir envers soi.", "Kant ne pose pas ce classement."),
    ]),
  ],
};
