import type { Chapitre, Exercice } from "../types";
import type { Categorique, PointDeVue, Syllogisme, TypeCat } from "../types-termes";

type Niv = 1 | 2 | 3 | 4 | 5;
const c = (type: TypeCat, sujet: string, predicat: string): Categorique => ({ type, sujet, predicat });
const sy = (majeure: Categorique, mineure: Categorique, conclusion: Categorique): Syllogisme => ({ majeure, mineure, conclusion });
const trad: PointDeVue = "traditionnel";
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({ id, niveau, notions, type: "qcm", question, options, ...(plusieurs ? { plusieurs: true } : {}) });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });

/** Felapton : aucun plaisir d'intempérance n'est un bien ; tout plaisir d'intempérance est un plaisir ; donc quelque plaisir n'est pas un bien. */
const felapton = sy(c("E", "plaisir d'intempérance", "bien"), c("A", "plaisir d'intempérance", "plaisir"), c("O", "plaisir", "bien"));
/** Barbara : quiconque est assis écrit ; Socrate est assis ; donc Socrate écrit. */
const assis = sy(c("A", "homme assis", "homme qui écrit"), c("A", "Socrate", "homme assis"), c("A", "Socrate", "homme qui écrit"));

export const jeuDialectique: Chapitre = {
  id: "jeu-dialectique",
  titre: "Le jeu dialectique : questionneur et répondant",
  resume: "Le livre VIII des Topiques : les règles du questionneur et du répondant, l'objection, l'examen (peirastique), les fautes d'un argument.",
  notions: [
    { id: "roles", nom: "Les deux rôles : demandeur et répondeur, leur vocabulaire" },
    { id: "ouverture", nom: "L'ouverture : du problème à la position initiale" },
    { id: "these", nom: "Choisir sa position : endoxale, adoxale ou neutre" },
    { id: "necessaires", nom: "Propositions nécessaires et paranécessaires" },
    { id: "universelle", nom: "Obtenir une universelle : raisonnement, induction, exemple, comparaison" },
    { id: "dissimuler", nom: "Dissimuler la conclusion" },
    { id: "conseils", nom: "Les conseils d'art du demandeur" },
    { id: "concessions", nom: "Les règles de concession du répondeur" },
    { id: "clarte", nom: "Clarté et distinction des homonymes" },
    { id: "formules", nom: "Les formules d'accompagnement de la réponse" },
    { id: "objection", nom: "L'objection (enstasis)" },
    { id: "resoudre", nom: "Résoudre un argument faux" },
    { id: "reproches", nom: "Les cinq reproches faits à un raisonnement" },
    { id: "probatoire", nom: "La probatoire (peirastikē)" },
    { id: "piege-prevoir", nom: "Piéger et prévoir" },
    { id: "situations", nom: "La carte des situations de dialogue" },
    { id: "purge", nom: "La méthode de purge du Sophiste" },
    { id: "exercice", nom: "L'exercice dialectique et ses procédés" },
    { id: "lectures", nom: "Lecture adversariale et lecture en partenaires" },
  ],
  sections: [
    // ───────────────────────── 1. Le jeu et ses deux rôles
    {
      id: "jeu",
      titre: "Un jeu à deux rôles",
      blocs: [
        {
          b: "p",
          t: "Les livres II à VII des *Topiques* disent **où** chercher des arguments : ce sont les lieux. Le livre VIII dit **comment s'en servir dans un échange réel** : dans quel ordre demander, quoi accorder, comment objecter, comment juger un raisonnement après coup. On l'a appelé le livre de l'art d'interroger. Ce qu'est la dialectique, l'endoxe, le problème et les quatre instruments, tu le trouveras au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » ; la théorie des lieux, au chapitre « Les lieux des Topiques ». Les jeux de dialogue pris comme structures formelles (Hamblin, Mackenzie, les obligationes, Lorenzen) sont au chapitre « Dialogue et dialectique » de l'argumentation formelle. Ici, on joue.",
        },
        {
          b: "def",
          titre: "demande et réponse",
          t: [
            "Dans le jeu, on ne fait pas de discours : on **demande** et on **répond**. Une demande ne cherche ni une définition ni un exposé, mais un **accord ou un refus** sur un énoncé précis (*Topiques* VIII 2). Celui qui demande est le **demandeur** (le questionneur) ; celui qui accorde ou refuse est le **répondeur** (le répondant).",
            "La demande ne contient pas sa réponse : c'est la réponse qui fait la prémisse, et un énoncé n'entre dans le raisonnement qu'une fois accordé. Un demandeur qui souffle la réponse joue lui-même le rôle du répondeur : c'est parce que le demandeur interroge sans orienter que le répondeur garde un choix réel. Une question ouverte (« qu'est-ce que la justice ? ») n'est pas une demande dialectique (voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments », section « La proposition, le problème et la thèse », qui distingue aussi la demande d'un énoncé et celle qui laisse les deux branches ouvertes).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "demandeur : erōtōn", t: "Celui qui interroge, le « questionneur ». Il découvre, ordonne et pose les demandes." },
            { titre: "répondeur : apokrinomenos", t: "Celui qui répond. Il accorde, refuse, distingue, objecte. Les mots de la famille : erōtēsis (la demande), apokrisis (la réponse)." },
            { titre: "attaque : epicheirēma", t: "Le raisonnement dialectique bâti par le demandeur contre la position (*Topiques* VIII 11). Ne le confonds pas avec l'épichérème des manuels, un syllogisme dont une prémisse porte sa preuve (voir le chapitre « Raisonnements composés »)." },
            { titre: "position : thesis", t: "L'énoncé posé à titre d'essai par le répondeur, et que le demandeur attaque. On dit aussi « position initiale »." },
            { titre: "propos initial", t: "La conclusion que vise le demandeur : toujours l'opposée de la position." },
            { titre: "problème : problēma", t: "La question à deux contradictoires, avant que le répondeur n'en choisisse une." },
          ],
        },
        {
          b: "rem",
          titre: "« adversaire » est un ajout des traducteurs",
          t: "Les traductions courantes parlent d'adversaires là où le grec dit « l'autre », « l'interlocuteur » (*ho dialegomenos*) ou « l'associé » (*ho koinōnos*). En VIII 11 (161a), Aristote écrit même que la tâche est **commune** (*koinon ergon*) et qu'aucun des deux ne peut l'accomplir seul ; ceux qui veulent la dispute pour elle-même sont les chicaniers (*philonikountes*), qu'il oppose aux dialecticiens (159a). Pelletier tient à ses mots : « endoxe » et non « opinion » ou « probable », « attaque » et non « épichérème », « demandeur » et « répondeur » plutôt qu'« opposant » et « défenseur ». Ce constat de vocabulaire est exact ; il ne tranche pas, à lui seul, la façon de lire le jeu. On y revient à la dernière section.",
        },
        {
          b: "h",
          t: "Pourquoi deux rôles ?",
        },
        {
          b: "p",
          t: "La dialectique travaille sur des énoncés **admis**, non évidents : on ne peut pas lire leur endoxalité dans l'énoncé même, il faut la comparer à ce que pensent tous, la plupart ou les sages, donc **demander**. Deux opérations de nature différente s'y mêlent : **découvrir** et formuler des énoncés qui ont chance de porter (le demandeur propose), et **apprécier** s'ils sont admis et s'ils portent (le répondeur atteste). Aristote et Platon ne justifient pas cette division : ils la supposent, et le nom même de la dialectique l'enregistre (*dia-legesthai*, converser). Pelletier en tire une nécessité : c'est la nature de la matière endoxale, et non le goût de la dispute, qui rend la dialectique dialogique. Il ajoute une raison plus superficielle, d'ordre psychologique : on est plus critique à deux, pour produire et évaluer les arguments pour et contre une supposition (Valéry : « l'esprit mis en mouvement et livré à soi seul ne se refuse rien »).",
        },
        {
          b: "rem",
          titre: "répartition des tâches (lecture de Pelletier)",
          t: "Le demandeur trouve les coups en abondance, mais il ne pose rien : il propose, demande, tente d'obtenir. Le répondeur, lui, parle, pose et accorde ; il garantit que chaque coup porte (la proposition est bien admise, elle atteint bien la position). Dans cette lecture, c'est donc lui qui, à parler strictement, détruit la position : Socrate fait reconnaître à Alcibiade (*Alcibiade* 113a) que, dans l'échange de demandes et de réponses, celui qui « dit » est le répondeur. Platon appelle le demandeur celui qui « contre-obtient » : il obtient des prémisses pour les retourner contre la position initiale (*Hippias majeur* 287a). Le mot *logos* est ambigu : il désigne tantôt la position initiale, tantôt le raisonnement monté contre elle. Aristote dit que le répondeur « garde » ou « soutient » le *logos* (*Topiques* I 1, 100a20 ; *Réfutations sophistiques* 34, 183b5) : Pelletier comprend qu'il soutient d'abord le raisonnement qui détruit légitimement la position, et qu'il la garde contre une destruction injustifiée. Platon dit de même que l'un accorde et que l'autre obtient (*Protagoras* 336c, 348a). Cette répartition est une thèse d'interprète, que la dernière section replace dans le débat.",
        },
        {
          b: "def",
          titre: "le dialecticien solitaire",
          t: "Demander et répondre sont deux **fonctions**, qu'une personne ou deux assurent. Quand il cherche seul, ou avec un partenaire si bien disposé qu'il n'y a rien à éprouver, le dialecticien joue les deux rôles : il se demande et se répond. Rien ne le pousse à ménager un refus, puisqu'on ne refuse pas ce qui nous arrange ; il va donc chercher les prémisses les plus connues et les plus proches de la question, celles que les sciences emploient aussi (*Topiques* VIII 1, 155b10-16). Aristote appelle cette situation la dialectique « en elle-même » (*Réfutations sophistiques* 34, 183a39). Dans ce cas idéal, le dialecticien ressemble presque au savant : seul le caractère commun et extérieur de sa matière (des endoxes, non les principes propres de l'objet) les distingue, et il se réjouirait de tomber, à son insu, sur les principes propres de l'objet. Mais la situation idéale est rare : dès qu'on est deux et qu'une disposition manque, le dialogue prend un tour probatoire, et la dissimulation devient utile. La probation, elle, ne peut pas être solitaire : on ne se met pas soi-même à l'épreuve comme un interlocuteur mal disposé.",
        },
        {
          b: "h",
          t: "L'ouverture : du problème à la position",
        },
        {
          b: "p",
          t: "Un problème, comme tel, ne s'attaque pas : seul un énoncé le peut. Le **premier geste** est donc une demande : le demandeur invite le répondeur à poser l'affirmative ou la négative du problème (VIII 5, 159b5). Le répondeur choisit (le plus souvent l'affirmative, car les thèses se formulent plus souvent ainsi et que la position endoxale est préférée quand il y en a une) ; ce choix fixe, pour toute la partie, le **propos initial** : la conclusion visée est l'opposée de la position posée. Que l'une des deux branches soit souvent plus admise que l'autre n'y change rien : on traite le problème comme neutre (voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments »).",
        },
        {
          b: "ex",
          titre: "du problème à la position",
          t: [
            "Problème : « Le plaisir est-il un bien ? »",
            "Si le répondeur pose « oui » (position : tout plaisir est un bien), le demandeur vise « non » (au moins un plaisir n'est pas un bien). S'il pose « non », le demandeur vise « oui ».",
            "La position n'est pas une conviction : c'est un énoncé posé pour être examiné. À la première demande, la bonne réponse sincère est souvent : « je n'en sais rien ; supposons que oui, voyons si l'on peut en tirer rigoureusement le contraire, et donc rejeter cette position. » L'investigation proprement dite ne commence qu'à la double condition que les deux partenaires sachent qu'ils ne savent pas : le répondeur qui énonce la position parle comme s'il savait, mais tous savent qu'il énonce pour fournir une position à examiner et un propos à contredire. Si l'un des deux croit déjà savoir, il n'y a plus investigation, mais enseignement, accord (légitime ou indu) ou probation. Socrate dit à Protagoras : peu importe que tu penses ce que tu réponds, c'est la position que j'examine ; peut-être aussi que je m'examine, moi qui demande, et toi qui réponds (*Protagoras* 333c).",
          ],
        },
        {
          b: "rem",
          titre: "précisions avant de poser",
          t: "Avant de poser sa position, le répondeur peut faire préciser le problème : on n'attaque pas bien ce dont on ne voit pas le sens, et il ne doit poser qu'**un seul** énoncé, faute de quoi les interlocuteurs ne parleront bientôt plus de la même chose. Platon le dit à sa manière (*Phèdre* 237c) : qui croit connaître l'essence d'une chose sans l'avoir examinée discute sans s'entendre ni avec lui-même ni avec les autres. C'est l'équivalent, dans la dialectique grecque, du taḥrīr maḥall al-nizāʿ de la munāẓara (voir le chapitre « Débattre : l'art de la controverse »).",
        },
        {
          b: "def",
          titre: "position (thesis)",
          t: "En dialectique, la **position** est une proposition posée à titre d'essai (le chapitre « La dialectique d'Aristote : endoxe, problème, instruments » rapporte à ce sujet l'analyse de Robinson). Elle ressemble à l'hypothèse, sans s'y réduire : Pelletier reproche à Robinson de mêler trois notions grecques voisines, la position initiale (*thesis*), l'hypothèse (*hupothesis*) et la demande (*aitēma*). Le répondeur n'est donc pas lié par sa position comme par une conviction ; il ne lui doit aucune fidélité sentimentale. Elle lui reste indifférente, et il fait de pair avec le demandeur tout ce qui est possible pour la réfuter : si leurs efforts conjugués échouent, la position initiale se trouve confirmée comme l'opinion à tenir ; s'ils réussissent, c'est son opposée.",
        },
        {
          b: "h",
          t: "Choisir sa position",
        },
        {
          b: "cartes",
          items: [
            { titre: "position endoxale", t: "Conforme aux opinions admises. C'est le choix usuel : le propos du demandeur est alors adoxal, et le jeu consiste à voir s'il peut le rendre admissible." },
            { titre: "position adoxale", t: "Contraire aux opinions admises. Le propos du demandeur est alors endoxal : c'est lui qui a le terrain favorable, et les prémisses qu'il demande doivent être plus admises que lui." },
            { titre: "ni endoxale ni adoxale", t: "Une position sur laquelle l'opinion ne s'est pas prononcée. Aristote classe ainsi les trois cas possibles (VIII 5, 159a38-39) ; le chapitre 5 en tire ce que le demandeur peut obtenir dans chacun." },
          ],
        },
        {
          b: "rem",
          titre: "les deux fautes du répondeur au départ",
          t: "En théorie, rien n'oblige le répondeur à choisir la contradictoire endoxale : il faut une position à attaquer, laquelle importe peu. En pratique, la plupart des problèmes ont une branche plus admise que l'autre, et Aristote relève comme faute spéciale (VIII 4, 159a22-24) de **poser en premier ce qu'il ne faut pas poser**. Sa seconde faute est de **ne pas garder comme il convient** ce qu'il a posé. « Garder » ne veut pas dire défendre la position contre ses propres contradictions : cela veut dire veiller à ce que les inconvénients mis au compte de la position lui appartiennent vraiment, et ne viennent pas d'une distraction ou d'une concession imprudente.",
        },
        {
          b: "rem",
          titre: "pourquoi ne pas choisir la meilleure position et la défendre ?",
          t: "On pourrait objecter qu'il vaudrait mieux choisir la meilleure position et la défendre contre toute attaque. La réponse de Pelletier : l'endoxal ne garantit pas l'absence de contradiction. Hippias assure que « le beau est une belle jeune fille », réponse admise par tous, qui ne saurait être réfutée ; Socrate imagine qu'un autre objecte : alors le beau serait l'or (*Hippias majeur* 287e-290a). Les propositions qu'on accorde parce qu'elles sont endoxales n'ont pas de prise nécessaire sur la réalité : elles peuvent contenir de la fausseté et, par suite, de la contradiction. Le réalisme du dialecticien est de faire ressortir ces contradictions pour progresser.",
        },
        {
          b: "piege",
          titre: "une thèse absurde ou immorale",
          t: "Le répondeur qui tient une thèse n'y adhère pas forcément : il aide l'examen. Mais l'entourage le suppose, et on le soupçonne de parler de conviction plutôt que par besoin de raisonner. Mieux vaut éviter les thèses stupides ou vicieuses. Pelletier cite deux écueils : la thèse absurde (« tout est en mouvement », « rien ne l'est ») et la thèse immorale (« le plaisir est le bien », « mieux vaut commettre l'injustice que la subir »).",
        },
        {
          b: "retenir",
          t: [
            "Le jeu se fait par **demandes** (le demandeur) et **réponses** (le répondeur) ; la réponse fait la prémisse ; une question ouverte n'est pas une demande.",
            "Le répondeur pose l'une des deux branches du problème ; le demandeur vise l'**opposée** : c'est le propos initial.",
            "La position est un essai, non une conviction ; les deux fautes spéciales du répondeur : poser ce qu'il ne faut pas, ne pas garder ce qu'il a posé.",
            "« Adversaire » n'est pas dans le grec ; Aristote parle d'une œuvre commune. La portée de ce mot est débattue (dernière section).",
          ],
        },
      ],
    },

    // ───────────────────────── 2. Le questionneur
    {
      id: "questionneur",
      titre: "Le demandeur : demander, ordonner, dissimuler",
      blocs: [
        {
          b: "def",
          titre: "les trois tâches du demandeur",
          t: [
            "Le demandeur a trois tâches (VIII 1) : **découvrir** le lieu d'où il attaquera (voir le chapitre « Les lieux des Topiques »), **formuler et ranger** ses demandes, enfin **les poser** à l'interlocuteur. Elles reprennent, en dialectique, l'invention, la disposition et l'expression de la rhétorique ; l'action oratoire est ici moins développée, car la matière, plus rationnelle, fait moins appel aux passions.",
            "Ordonner les demandes, c'est chercher l'enchaînement de questions et de réponses qui mettra le plus en péril la position (ou l'interlocuteur qui ne coopère pas). Un demandeur trop doux laisse à beaucoup de problèmes une solution trop vite acceptée.",
          ],
        },
        {
          b: "def",
          titre: "propositions nécessaires et paranécessaires",
          t: [
            "Les propositions **nécessaires** sont celles par lesquelles le raisonnement s'effectue : elles entrent dans la substance même du syllogisme, et sans elles la conclusion ne s'infère pas. Leur nécessité est celle d'un **moyen** et d'une **fin**, non celle d'une vérité : leur matière n'est pas forcément vraie (Albert le Grand, commentaire du livre VIII). Elles forment l'essentiel du souci du demandeur.",
            "Elles sont souvent trop peu admises, ou trop obscures, pour être reçues telles quelles. Le demandeur les prépare alors par des propositions **paranécessaires**, demandées pour leur conférer l'endoxalité ou la clarté qui leur manque ; elles ne font pas partie du raisonnement principal. Règle : **on ne demande rien qui ne serve à obtenir une nécessaire**.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "pour induire", t: "Des cas singuliers, évidents, dont on tirera l'universelle nécessaire." },
            { titre: "pour développer", t: "Des propositions qui allongent l'échange et donnent de l'ampleur à l'argument." },
            { titre: "pour dissimuler", t: "Des propositions qui détournent le regard du répondeur, afin qu'il ne voie pas où l'on va." },
            { titre: "pour éclaircir", t: "Des propositions qui rendent l'une des nécessaires plus claire ou plus admissible." },
          ],
        },
        {
          b: "rem",
          titre: "à quoi servent « développer » et « dissimuler » ?",
          t: "Aristote invite à demander aussi des propositions pour allonger et pour cacher le but. Selon Pelletier, elles n'ont d'utilité que dans la **probation**, non dans l'investigation pure : entre deux chercheurs sincères, on ne cache rien. Quant aux paranécessaires qui sont de simples singuliers évidents, le répondeur répond presque toujours « oui » sans restriction.",
        },
        {
          b: "h",
          t: "Obtenir une universelle",
        },
        {
          b: "p",
          t: "Les prémisses nécessaires sont le plus souvent des **universelles**. Pour en faire accorder une, le demandeur dispose de plusieurs voies, qu'on peut combiner dans un même argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Par raisonnement** : la tirer d'une prémisse plus universelle et plus admise, déjà accordée.",
            "**Par induction** : faire accorder plusieurs cas singuliers, puis demander l'universelle qui les rassemble.",
            "**Directement**, quand elle est très manifeste. Aristote ne permet cette demande qu'avec réticence : on est déjà dans la probation.",
            "**Par l'exemple ou la comparaison** (*paradeigma*) : pour faire comprendre la demande, on cherche la lumière dans un cas semblable. D'après VIII 8, l'induction et la ressemblance sont, la plupart du temps, ce qui permet d'obtenir l'universelle.",
          ],
        },
        {
          b: "rem",
          titre: "des signes et des astuces",
          t: "Quand le demandeur multiplie les demandes semblables, c'est le signe qu'il prépare une universelle : le répondeur accorde alors tous les singuliers vrais et admis (VIII 8). Si le répondeur refuse de voir la pertinence d'une induction faute d'un nom clair pour l'universelle, le demandeur peut **forger un nom** qui met en évidence la ressemblance : appeler « bienveillance », par exemple, ce qui rapproche plusieurs conduites.",
        },
        {
          b: "p",
          t: "Quand la matière ne se prête pas à une forme rigoureuse, le demandeur peut aussi obtenir son universelle par **supposition** : on se fait concéder que, comme il en va d'un cas semblable, ainsi en va-t-il du cas visé. Cette demande, comme toute prémisse de ce genre (« un contraire n'a qu'un contraire », dans le *Protagoras*), doit avoir été accordée avant de servir : le raisonnement par supposition et l'exemple de Socrate sont expliqués au chapitre « Les lieux des Topiques » (section « Les grands lieux, fiche par fiche », fiche sur le semblable).",
        },
        {
          b: "h",
          t: "Dissimuler la conclusion",
        },
        {
          b: "p",
          t: "Pourquoi cacher la conclusion ? Parce qu'un répondeur de mauvaise grâce **refuse les prémisses dont il voit où elles mènent** (VIII 1, 156b). Le demandeur lui ôte ce motif en cachant le sens de chaque demande : tant qu'on ne voit pas si l'on veut obtenir la thèse ou son contraire, on accorde ce qui paraît admis. On procède ainsi pour chaque demande, de sorte que la conclusion n'est pas vue venir.",
        },
        {
          b: "cartes",
          items: [
            { titre: "demander plus loin", t: "On demande, au lieu de la prémisse utile, des propositions plus éloignées d'où on l'induira ou la conclura." },
            { titre: "déduire par un jeu de langage", t: "On obtient la prémisse utile de façon immédiate à partir d'une proposition d'apparence anodine." },
            { titre: "entrelacer", t: "On intercale des demandes sans rapport apparent, pour que le répondeur perde le fil." },
          ],
        },
        {
          b: "ex",
          titre: "une attaque dont on cache le but",
          t: [
            "Position du répondeur : « Tout plaisir est un bien. » Le demandeur vise : « quelque plaisir n'est pas un bien ». Ses deux nécessaires : (N1) aucune cause de grands maux n'est un bien ; (N2) quelque plaisir est cause de grands maux.",
            "Il ne demande pas N2 de front. Il demande d'abord, en passant, si les excès du buveur ruinent sa santé, ceux du joueur sa fortune, ceux du gourmand son corps (paranécessaires pour induire). Il intercale : « Un homme tempérant se reconnaît-il à ses actes ? » (paranécessaire pour dissimuler). Il demande ensuite si ce qui cause la ruine d'un être n'est jamais bon pour lui (N1). Quand il rassemble, N2 vient presque seul : les plaisirs de l'ivresse, du jeu et de la table causent de grands maux.",
            "Le répondeur, qui a accordé chaque pas pour lui-même, découvre la conclusion en même temps que le demandeur la prononce. C'est l'échange du chapitre « L'Organon, la dialectique et les sophismes » (de forme Ferio), vu du côté de celui qui prépare ses demandes.",
          ],
        },
        {
          b: "rem",
          titre: "une nécessité de la pratique, non une ruse",
          t: "Aristote concède que les procédés de dissimulation sont « à fin de dispute », mais qu'on s'en sert nécessairement **dès que l'on travaille avec un autre** (VIII 1, 155b26-28) : ce n'est donc pas, en soi, une ruse sophistique, mais une précaution d'un dialogue réel. Un dialecticien sain, comme demandeur et comme répondeur, n'en aurait pas besoin ; si l'un des deux rôles dévie (chicane, sagesse apparente), l'autre doit se protéger, par exemple en cachant son but. La dissimulation permet d'examiner un problème malgré un répondeur partial, mais l'examen y perd en qualité : elle apprend d'abord quelque chose sur la faiblesse de l'interlocuteur, pas sur la thèse. Le chapitre « Débattre : l'art de la controverse » décrit la « marche d'escalier » comme une technique de débat ; elle est la forme moderne de ce procédé, dont Aristote donne la raison.",
        },
        {
          b: "h",
          t: "Les conseils d'art du demandeur",
        },
        {
          b: "liste",
          items: [
            "**Se faire à soi-même une objection** : on inspire confiance, et le répondeur se sent moins pressé de contester.",
            "Dire qu'une chose est **d'usage courant**, pour que l'on hésite à la contester sans objection.",
            "**Ne pas insister** : on se raidit contre qui insiste.",
            "Garder pour la fin la **demande la plus importante**.",
            "Employer le **raisonnement** avec les dialecticiens, l'**induction** avec la foule.",
            "Inventer au besoin un mot pour rendre l'induction commode.",
            "**Réfuter plutôt que réduire**, quand on a le choix : la réfutation est plus difficile à esquiver (voir la section suivante).",
            "Ne pas **demander ce qu'on cherche** à établir, mais ce qui y conduit (la pétition de principe est un défaut du demandeur ; voir le chapitre « Les sophismes : les reconnaître, y répondre »).",
          ],
        },
        {
          b: "def",
          titre: "homonymie : distinguer avant de demander",
          t: [
            "Quand le répondeur peut objecter à une universelle en jouant sur un homonyme de son sujet, le demandeur **distingue d'abord**, puis seulement demande. Deux précautions s'imposent dans l'attaque d'une définition : avant d'objecter que la définition ne convient pas à toutes les espèces du défini, faire accorder que le défini est **univoque** (sinon le répondeur dira que la définition porte sur l'un des sens) ; avant de rejeter la définition d'un sens en montrant qu'elle convient à tous, faire accorder qu'il est **équivoque**.",
            "Si l'homonymie est manifeste, on la signale avant d'argumenter ; si l'on ne peut détruire l'énoncé en tous ses sens, on le dit d'emblée plutôt que de se faire prendre en défaut. Un homonyme qui passe inaperçu, au contraire, peut être traité comme un synonyme : une définition doit convenir à tout synonyme, et celle d'un sens ne conviendra pas à l'autre, ce qui donne l'impression que le défini est mal défini. Ce dernier usage est un piège de probation (voir la section sur la probatoire).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois tâches : découvrir le lieu, formuler et ranger les demandes, les poser.",
            "Les **nécessaires** font le raisonnement ; les **paranécessaires** les préparent (induire, développer, dissimuler, éclaircir) ; on ne demande rien qui ne serve à une nécessaire.",
            "Une universelle s'obtient par raisonnement, par induction, directement, ou par l'exemple et la comparaison.",
            "On dissimule la conclusion parce que le répondeur refuse ce dont il voit où cela mène ; c'est une nécessité de la pratique, qui coûte en qualité d'examen.",
          ],
        },
      ],
    },

    // ───────────────────────── 3. L'attaque : réfuter, réduire, détruire
    {
      id: "attaque",
      titre: "L'attaque : réfuter, réduire, détruire",
      blocs: [
        {
          b: "def",
          titre: "la tâche du demandeur et celle du répondeur (VIII 4)",
          t: "Aristote définit ainsi les deux tâches (VIII 4, 159a18-22) : le demandeur conduit l'échange de façon à faire énoncer au répondeur **le plus adoxal** (le plus contraire aux opinions admises) que la position rend nécessaire ; le répondeur veille à ce que l'impossible ou le paradoxal paraisse résulter **de la position** et non de sa propre manière de répondre. Ce sont les deux faces d'une même attaque : c'est la position qui est mise à l'épreuve, et c'est elle, non le répondeur, qui doit porter la responsabilité de l'absurde.",
        },
        {
          b: "rem",
          titre: "« avoir tout l'air » (phainesthai)",
          t: "Dans la formule de VIII 4, le verbe grec *phainesthai* ne signifie pas ici « seulement paraître » (le sens qu'il prend ailleurs, notamment dans les *Réfutations sophistiques*, quand une négation de l'être l'accompagne). Il veut dire **se montrer clairement** : le répondeur doit accomplir sa tâche, et qu'on voie qu'il l'accomplit, pour ne pas inquiéter le demandeur. C'est une précaution probatoire, nullement sophistique.",
        },
        {
          b: "rem",
          titre: "un demandeur de mauvaise volonté ?",
          t: "On pourrait s'étonner qu'Aristote demande au demandeur de pousser vers le paradoxe. Pelletier répond : tester une position, c'est essayer de la **détruire**, car la destruction éprouve plus sévèrement que la confirmation. Le demandeur ne fait pas le mal : il fait travailler la position. Le verbe grec qui désigne l'épreuve (*peira*) est de la même famille que « tenter » et « attaquer ». L'asymétrie entre détruire et confirmer, l'étymologie de « discuter » et la distinction entre agressivité des personnes et agressivité des énoncés sont au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » (section « Réfuter et réduire : le travail du dialecticien »).",
        },
        {
          b: "p",
          t: "La **réfutation** (conclure la contradictoire de la position) et la **réduction à l'impossible** (tirer de la position, jointe à un endoxon, une conséquence inacceptable) sont définies et illustrées, avec le choix entre les deux, au chapitre « La dialectique d'Aristote : endoxe, problème, instruments ». Ici, on les regarde comme des coups du jeu : le demandeur conclut toujours l'opposée de la position (VIII 5, 159b5-6), et dans le jeu on préfère la voie directe (VIII 2).",
        },
        {
          b: "liste",
          items: [
            "**Quatre moments** d'un raisonnement dialectique (*Réfutations sophistiques* 2, 165b3-4) : (1) un énoncé fait problème ; (2) on manque de principes propres pour le trancher ; (3) on recourt aux endoxes, qu'il faut concevoir (le demandeur) puis juger (le répondeur) ; (4) on s'en sert pour attaquer la position initiale.",
          ],
        },
        {
          b: "p",
          t: "Les cinq inconvénients où le demandeur cherche à acculer la position (la contradiction, la fausseté, le paradoxe, le solécisme, le verbiage) et l'asymétrie entre détruire et confirmer (y compris le cas de l'accident, qui s'inverse) sont rangés au chapitre « La dialectique d'Aristote : endoxe, problème, instruments ». Pour la réduction à l'absurde en argumentation courante, voir le chapitre « Réfuter et répondre aux objections ».",
        },
        {
          b: "histoire",
          titre: "modus ponens et modus tollens dans les Topiques",
          t: "Les *Topiques* décrivent deux manœuvres de débat que la logique des propositions retrouvera. Pour **établir** une thèse, on cherche une proposition dont elle est la conséquence et que l'on sait prouver (modus ponens : si A alors B, or A, donc B, appliqué à la thèse). Pour **réfuter** une thèse, on cherche un conséquent de la thèse qu'on peut montrer faux (modus tollens : si A alors B, or non B, donc non A). Ces deux schémas reviendront comme les deux premiers indémontrables des stoïciens (voir le chapitre « La logique des stoïciens »).",
        },
        {
          b: "histoire",
          titre: "quatre figures de preuve selon Robinson",
          t: "Richard Robinson distinguait quatre sortes de preuves chez Platon : la réfutation directe (atteindre la contradictoire de ce qu'on veut réfuter, sans jamais la supposer), la réfutation indirecte (déduire une fausseté de la thèse), l'établissement direct, l'établissement indirect (déduire une fausseté de la contradictoire). Pelletier juge cette division inutile : réfuter ou établir revient à conclure une proposition qui réfute sa contradictoire, et la différence est d'intention.",
        },
        {
          b: "piege",
          titre: "réfuter une thèse, ce n'est pas défaire une personne",
          t: "La réfutation vise la thèse, non celui qui la tient. Confondre les deux est l'erreur de l'*ad hominem* (voir le chapitre « Les sophismes : les reconnaître, y répondre »). Aristote le dit à sa manière : le conflit est normalement entre des positions et des arguments, non entre des personnes ; il n'apparaît entre interlocuteurs qu'en cas d'indisposition morale, et c'est précisément alors qu'il donne les règles de la probatoire. C'est aussi ce que montre la thèse de Pelletier sur le répondeur, exposée plus bas (« Les arguments de Pelletier »).",
        },
        {
          b: "retenir",
          t: [
            "La tâche du demandeur est de faire dire au répondeur le plus adoxal que la position rend nécessaire ; celle du répondeur, de faire voir que le paradoxe vient de la position.",
            "Le demandeur conclut toujours l'opposée de la position ; dans le jeu, on préfère la voie directe à la réduction (définitions et exemples au chapitre « La dialectique d'Aristote : endoxe, problème, instruments »).",
          ],
        },
      ],
    },

    // ───────────────────────── 4. Le répondeur
    {
      id: "repondeur",
      titre: "Le répondeur : concéder avec discernement",
      blocs: [
        {
          b: "p",
          t: "Le répondeur n'est pas un intrus. Son rôle est aussi indispensable que celui du demandeur, et son autorité ne vient pas d'un savoir spécial : elle vient de son **expérience rationnelle**. Il juge sans savoir : il n'a qu'un pressentiment, fondé sur son aise ou son malaise devant l'énoncé, de ce que penseraient tous, la plupart ou les sages. Cette position inconfortable explique que son rôle prête à confusion : il paraît parler au nom de l'opinion commune, et paraît adopter la position qu'il garde. Aristote en conclut que le dialecticien doit s'être préparé à éprouver non seulement comme demandeur, mais « comme s'il savait » : c'est-à-dire, dans la lecture de Pelletier, aussi comme répondeur (la lecture ordinaire y voit une activité du demandeur). La difficulté propre du répondeur est de se montrer capable d'éprouver comme s'il savait sans être sophiste, ce qui est plus difficile que de se préparer comme demandeur.",
        },
        {
          b: "p",
          t: "Le répondeur retient les coups qui ne portent pas (ceux qui reposent sur un malentendu, sur une prémisse non endoxale, sur un lien étranger à la position) et soutient ceux qui nuisent réellement à la position. Il garde la raison dans ce qu'il y a de plus endoxal, sans fidélité sentimentale à la position initiale. Il en veut à la position autant que le demandeur, davantage même : le demandeur, par souci d'abondance, peut lancer des attaques inoffensives, mais le répondeur, qui a autorité pour poser, choisit ce qu'il y a de plus destructeur. Aristote compare ces deux fonctions à celles du sage (*Réfutations sophistiques* 1, 165a24-28) : d'abord ne pas parler faussement de ce qu'on sait (le répondeur, qui s'en tient à l'endoxal), ensuite savoir démasquer qui en parle faussement (le demandeur, qui relève les cas où l'endoxal contredit l'endoxal, signe de fausseté). Les deux fonctions se complètent : elles ne s'opposent pas.",
        },
        {
          b: "retenir",
          titre: "la règle d'ensemble",
          t: "Le répondeur accorde, en la **marquant**, toute demande **claire, simple, proportionnellement admise et pertinente**, et seulement celle-là (VIII 6, 160a11-14).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. la clarté", t: "Comprend-il exactement ce qu'on lui demande ? Tant que ce n'est pas clair, il ne dit ni oui ni non." },
            { titre: "2. l'endoxalité", t: "Est-ce admis, et à quel niveau d'opinion (tous, la plupart, les sages, ou lui seul) ?" },
            { titre: "3. la pertinence", t: "Cela sert-il à conclure ? Une demande claire et plus admise que le propos peut encore être inutile : il lui revient d'en juger." },
          ],
        },
        {
          b: "p",
          t: "Il accorde seulement si rien ne reste à retoucher sur ces trois points. Aristote prétend ouvrir ici un terrain neuf : personne avant lui n'avait énuméré les critères que doit appliquer le répondeur, comme il le dit à la fin des *Réfutations sophistiques* (34) pour toute sa logique. Dans les dialogues de Platon, le répondeur se contente souvent de dire « oui » : la découverte du demandeur est si bien dirigée que la tâche du répondeur y paraît intégrée. Il ne faut pas s'y tromper : avant de dire oui, un répondeur compétent a confronté la demande à plusieurs critères.",
        },
        {
          b: "h",
          t: "Quoi accorder, selon la position",
        },
        {
          b: "p",
          t: "La règle des concessions repose sur une **mesure commune** : une prémisse ne sert que si elle est mieux admise que la conclusion qu'elle doit soutenir. Selon la position tenue, cela donne des consignes différentes (VIII 5-6).",
        },
        {
          b: "cartes",
          items: [
            { titre: "position endoxale", t: "La conclusion visée par le demandeur est adoxale. Le répondeur doit accorder tout ce qui est endoxal, et aussi tout ce qui, sans l'être, est **moins adoxal que cette conclusion** : sinon, il paraîtrait refuser le dialogue. Il le fait lucidement, en signalant le caractère paradoxal de ce qu'il concède (VIII 5, 159b16-20)." },
            { titre: "position adoxale", t: "La conclusion visée est endoxale : il faut donc que les prémisses soient **plus endoxales qu'elle**. Raisonner à partir de ce qui l'est moins n'avance à rien, même si c'est endoxal. C'est le principe général des Analytiques et des Topiques : on conclut le moins connu à partir du plus connu." },
            { titre: "tant qu'on traite la question comme un problème", t: "Tout ce qui est moins paradoxal que le propos doit être reçu comme prémisse ; seul est interdit ce qui est plus paradoxal que lui. Si une demande est trop adoxale, on la dénonce, mais on est alors près de renoncer à voir un problème." },
          ],
        },
        {
          b: "rem",
          titre: "indulgence et fermeté",
          t: "Il faut accorder comme si elle était admise une proposition qui ne l'est pas, mais qui est moins paradoxale que le propos ; et refuser une prémisse admise mais moins admise que le propos, puisqu'elle est inutile à l'attaque. Platon emploie le vocabulaire de l'indulgence : accorder une prémisse faible revient presque à pardonner au demandeur d'en user, tant le souci de collaboration est fort. Interroger longtemps à propos d'une même raison est le signe d'une mauvaise enquête : on multiplie les demandes, ou on répète les mêmes, ce qui est du verbiage ou ne produit pas de raisonnement, puisque tout raisonnement vient de peu de propositions. Dans l'investigation, le répondeur signale les hors-propos ; en probation, il laisse le demandeur s'enferrer pour lui faire goûter son inconséquence.",
        },
        {
          b: "h",
          t: "Ce que dit le répondeur : les formules d'accompagnement",
        },
        {
          b: "p",
          t: "Répondre ne se réduit pas à « oui » ou « non » : Aristote veut que le répondeur **dise** pourquoi il accorde ou refuse, de façon que le demandeur sache ce qu'il a obtenu. Une prémisse endoxale ne sert à rien si elle ne permet pas de conclure ; le répondeur avertit donc des propositions impertinentes, et indique, en accordant une proposition utile, quel espoir elle donne de détruire la position (VIII 6, 160a3-11).",
        },
        {
          b: "cartes",
          items: [
            { titre: "admise, utile, trop voisine du propos", t: "Il accorde en le disant : « elle est admise, mais elle revient presque à poser la conclusion ; la poser détruit la position posée d'abord. » C'est alors au demandeur de montrer qu'il ne commet pas de pétition de principe, et que sa demande est vraiment distincte du propos." },
            { titre: "utile, mais trop adoxale", t: "Il refuse en le disant : « si je la pose, la conclusion suit ; mais ce que tu demandes est trop peu plausible » (« c'est trop simpliste »)." },
            { titre: "ni admise ni adoxale, et impertinente", t: "Il accorde sans commentaire : cela ne mène nulle part, et le dire fait perdre du temps." },
            { titre: "ni admise ni adoxale, mais pertinente", t: "Il accorde en faisant remarquer que, posée, elle détruit la position." },
            { titre: "admise, mais inutile à la conclusion du demandeur", t: "Il l'accorde en précisant qu'elle est admise. Un répondeur purement investigatif refuserait plutôt la demande inutile ; un répondeur probatoire a intérêt à laisser le demandeur s'enferrer." },
            { titre: "pas admise du tout", t: "Il accorde, s'il le faut, en faisant remarquer qu'elle ne l'est pas, pour ne pas paraître simplet (VIII 6). On s'en souvient à la fin : tant que ses prémisses ne sont pas plus admises que la position initiale, celle-ci n'est pas renversée, elle devient seulement plus problématique." },
          ],
        },
        {
          b: "rem",
          titre: "bien accorder, c'est accorder en prévoyant",
          t: "« Le répondeur n'aura pas l'air de pâtir de sa propre faute s'il accorde chaque demande en en prévoyant les inconvénients et en protestant contre eux » (VIII 6). Il accorde en prévoyant le profit de chaque concession, ni au hasard ni par caprice : le demandeur doit arriver à son raisonnement parce que ses prémisses sont réellement plus endoxales que la conclusion, non parce que le répondeur a laissé échapper une prémisse indue. On voit ici à quoi sert d'annoncer le défaut d'une prémisse en l'accordant : le répondeur protège la position contre les accusations d'incurie, et protège l'examen contre les conclusions qu'il n'a pas autorisées.",
        },
        {
          b: "h",
          t: "Ce qu'un répondeur ne fait pas",
        },
        {
          b: "liste",
          items: [
            "Se **défausser** sur le demandeur en disant « si tu veux », « si cela te semble ». Socrate refuse ces « si » : il veut qu'on réfute vraiment la position. Poser ou accorder est l'office du répondeur.",
            "**Répondre ce qui l'arrange** ou ce que pensent les autres, au lieu de ce qu'il pense : Protagoras avoue « rougir » d'admettre qu'un homme injuste puisse être sage dans son injustice, mais dit que beaucoup l'admettent ; Socrate demande s'il doit monter le raisonnement contre ceux-là ou contre lui (*Protagoras* 333c). Le répondeur dit ce qu'il pense.",
            "**Faire le difficile**, c'est-à-dire refuser ce qu'il faudrait accorder (voir plus bas pour le refus d'une universelle sans objection), ce qui oblige le demandeur à de piètres matériaux.",
            "**Être permissif**, c'est-à-dire tout accorder, ce qui détruit l'examen par incohérence. Les deux fautes sont symétriques.",
            "Refuser ce que dit **correctement** l'interlocuteur, par obstination.",
          ],
        },
        {
          b: "h",
          t: "Admis par qui ? Endoxal absolu et endoxal relatif",
        },
        {
          b: "p",
          t: "L'endoxe, et la distinction entre endoxal absolu et endoxal relatif, sont définis au chapitre « La dialectique d'Aristote : endoxe, problème, instruments ». Dans l'échange réel, le répondeur a besoin de voir ce que cette distinction commande : l'endoxalité dépend du **contexte**, et il faut partir de ce que l'interlocuteur admet maintenant. Une personne au jugement sain et bien formé juge conformément à l'endoxe absolu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "départ de zéro", t: "L'opinion de tous ou de la plupart sert de critère : c'est l'endoxal absolu." },
            { titre: "groupe qui a déjà exploré", t: "Les résultats acquis forment le fonds endoxal : ce qui a été établi en commun est admis relativement à ce groupe." },
            { titre: "opinion d'un expert ou d'un maître", t: "L'endoxal est relatif à cette personne : on part de ce qu'elle admet." },
          ],
        },
        {
          b: "rem",
          titre: "la valeur de l'endoxal relatif",
          t: "Un endoxal relatif fondé sur une enquête sérieuse est plus fiable qu'un endoxal absolu d'origine superficielle ; un endoxal relatif fondé sur les préjugés d'une époque ou d'un milieu ne vaut rien. Le répondeur discerne donc d'abord **d'où l'on part** (de zéro, ou d'un acquis), puis ajuste son exigence : il permet tout ce qui est plus endoxal que le propos, y compris ce qui est moins paradoxal que lui. Cette distinction n'est pas un relativisme : le but reste de tirer les conséquences pour s'approcher du moment où l'on saisira la vérité dans une évidence directe. Même en terrain endoxal absolu, le problème n'est pas nécessairement un problème au sens strict : la dialectique peut remettre en question ce qui paraît le plus assuré. Une stratégie en découle : défendre d'abord la contradictoire endoxale (le demandeur doit alors faire valoir un propos paradoxal), puis, pour peser l'ensemble, défendre l'aspect paradoxal.",
        },
        {
          b: "h",
          t: "Clarté et homonymes : le versant défensif",
        },
        {
          b: "p",
          t: "Il n'est pas question de répondre par oui ou par non tant que la demande n'est pas **claire** (*Réfutations sophistiques* 17 ; *saphēs* désigne le clair, *asaphēs* l'obscur). Le défaut de clarté est la cause principale des paradoxes « étrangers à la position » : le demandeur les lui rattache par la faute du répondeur, et l'investigation n'en retire que la preuve de la négligence de celui-ci. L'exigence de clarté vient d'Aristote (*Topiques* VIII 7) et reparaîtra, dans la pragma-dialectique, comme règle de la discussion critique (voir le chapitre « Dialogue et dialectique »).",
        },
        {
          b: "liste",
          items: [
            "**Diviser** : si la demande peut représenter un même sujet sous plusieurs natures ou accidents (un même nom, un même attribut partagé par analogie), on la divise d'abord en toutes ses significations, pour que le demandeur dise laquelle il vise. On ne l'exige pas à chaque pas quand le sens est évident, mais dès qu'un doute apparaît. Le versant offensif de l'homonymie est au chapitre « Les sophismes : les reconnaître, y répondre ».",
            "**Ne jamais accorder simplement une demande amphibologique** : on ne saurait plus qui a été réfuté. Même si les demandes ambiguës sont très nombreuses et qu'on craint de paraître chicaner, on divise, car on se heurtera plus tard à un paradoxe issu d'un sens qu'on n'avait pas envisagé.",
            "**Ne pas se laisser imposer une réponse en bloc** : une demande homonyme équivaut à plusieurs demandes à la fois, et exiger une réponse simple supprime le dialogue, même quand la réponse serait vraie dans tous les sens. Aristote refuse donc la position de ceux qui réclament une réponse simple à une demande vraie sous toutes ses acceptions. C'est le même défaut que la question multiple (voir le chapitre « Les sophismes : les reconnaître, y répondre »).",
            "Si le répondeur choisit de répondre, et que la réponse est la même dans tous les sens, un oui ou un non suffit **en droit** ; en saine investigation, mieux vaut préciser en raison de quel sens on répond.",
            "**S'arrêter de diviser** quand la demande est claire et simple : le répondeur ne multiplie pas les subtilités indiscrètes, il répond ce qu'il pense (*Parménide* 137b). Après suffisante division, il faut dire oui ou non.",
          ],
        },
        {
          b: "ex",
          titre: "deux sens, deux réponses",
          t: [
            "Demandeur : « Ce qui est libre est-il sans cause ? »",
            "Répondeur : « Libre au sens d'exempt de contrainte extérieure : non, un acte libre a ses causes. Libre au sens de sans aucune cause : oui, par définition. Dis-moi lequel tu vises, et je te réponds. »",
            "Il ne dit ni un « oui » ni un « non » simple : un « oui » ferait du demandeur le maître d'un sens que le répondeur n'a pas accordé ; un « non », d'un sens qu'il n'a pas refusé.",
          ],
        },
        {
          b: "ex",
          titre: "revenir sur une réponse",
          t: [
            "Si l'on s'aperçoit après coup d'une ambiguïté, surtout quand le demandeur prend une direction qui exigerait l'autre réponse, on **revient sur la demande**, on précise le sens dans lequel on avait accordé ou refusé, et l'on répond désormais selon lui.",
            "La formule d'Aristote : « Je n'ai pas accordé cela en vue de ce sens-là, mais de l'autre. » C'est l'équivalent, pour une équivoque, du retrait d'un engagement dans un système de dialogue (voir le chapitre « Dialogue et dialectique » à propos des engagements de Mackenzie).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Trois contrôles avant d'accorder : **clarté, endoxalité, pertinence**.",
            "Mesure commune : une prémisse doit être mieux admise que la conclusion qu'elle soutient ; en position endoxale, on accorde aussi ce qui est moins adoxal que le propos.",
            "Le répondeur **dit** pourquoi il accorde ou refuse : « admis », « pas admis », « trop simpliste », « la position s'en trouve détruite ».",
            "Il n'est ni difficile ni permissif, il dit ce qu'il pense, il divise les homonymes, il ne répond pas en bloc.",
            "L'endoxal absolu est le critère de l'investigation ; l'endoxal relatif entre en jeu dans la discussion réelle.",
          ],
        },
      ],
    },

    // ───────────────────────── 5. L'objection et la résolution
    {
      id: "objection",
      titre: "L'objection et la résolution d'un argument",
      blocs: [
        {
          b: "h",
          t: "L'objection (enstasis)",
        },
        {
          b: "def",
          titre: "objection (enstasis)",
          t: [
            "Dans les *Premiers Analytiques* (II 26, 69a37), Aristote définit l'**objection** comme un énoncé qui s'oppose à une proposition, et il précise qu'elle diffère de la proposition en ce qu'elle peut être **particulière**. Elle se produit dans la première ou la troisième figure : la troisième donne un cas particulier contraire (« quelque A n'est pas B »), la première un argument dont la conclusion contredit l'universelle.",
            "Dans le jeu dialectique, objecter à une universelle qu'on vous demande, c'est **exhiber un cas où elle échoue**. L'objection ne prouve pas la thèse contraire ; elle suffit à empêcher qu'on accorde l'universelle. C'est le pendant du naqḍ (contre-exemple) de la munāẓara, étudié au chapitre « Débattre : l'art de la controverse », et du contre-exemple du chapitre « Réfuter et répondre aux objections ».",
          ],
        },
        {
          b: "syllogisme",
          syllogisme: felapton,
          pointDeVue: trad,
          titre: "objecter à « tout plaisir est un bien »",
          legende: "Troisième figure, Felapton : le cas particulier (les plaisirs de l'intempérance) suffit à écarter l'universelle. L'exemple est une illustration, qu'on ne trouve pas chez Aristote.",
        },
        {
          b: "rem",
          titre: "qu'est-ce qu'une objection : un énoncé ou un argument ?",
          t: "Aristote la définit comme une proposition, mais dit qu'elle se produit dans des figures, donc dans un syllogisme. Albert le Grand en tire que l'on appelle objection soit l'énoncé opposé, soit l'argument qui le prouve : l'objection est un énoncé **conclu**, considéré dans son rapport à ses principes. Pelletier tranche autrement : l'objection est un énoncé employé **comme partie d'un argument** qui contredit en conclusion la proposition visée ; elle n'est pas elle-même le raisonnement. Ainsi le répondeur n'empiète pas sur le rôle du demandeur : il ne bâtit pas d'attaque contre la position, il fournit la matière qui bloque une proposition universelle. Pour Pelletier, une objection est un énoncé immédiatement manifeste dont découle, en conclusion, le rejet de la demande ; elle n'a pas besoin d'être soumise au jugement, elle se tient par elle-même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "réfuter", t: "Établir la contradictoire de la **thèse**. La position est atteinte." },
            { titre: "objecter", t: "Établir la contradictoire d'une **proposition universelle** qu'on vous demande. La demande est bloquée." },
            { titre: "même matériau", t: "Les deux reposent sur des énoncés dont suit le contraire ; elles diffèrent par l'angle (Albert le Grand). Tout ce qui peut nourrir une attaque contre une thèse peut nourrir une objection contre une proposition : les rôles échangent leurs armes." },
          ],
        },
        {
          b: "def",
          titre: "proposer et objecter",
          t: "Aristote dit qu'être dialecticien, c'est **pouvoir proposer et objecter** (VIII 14, 164b3). Le demandeur conçoit l'universel dont l'attaque a besoin : proposer, c'est rassembler, composer, obtenir une universelle unique qui serve de majeure. Le répondeur divise : objecter, c'est refuser une partie de ce qui est proposé, par un contre-exemple, ce qui « détruit » l'universel. Platon appelle dialecticiens ceux qui savent rassembler en une idée ce qui est dispersé, puis diviser par espèces. Pelletier va jusqu'à définir le répondeur par l'objection : toute sa tâche est de chercher celle qui dissout l'endoxalité au nom de laquelle l'universelle est demandée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "objection particulière", t: "Un cas qui fait exception : « mais ce cas-ci ? ». Exemple : « tout nombre qui divise un produit divise l'un de ses facteurs » ; objection : 4 divise 2 × 6, et ne divise ni 2 ni 6." },
            { titre: "objection universelle", t: "Un principe plus général et admis dont la demande est le contraire. Exemple : à « ce qui est plus agréable est meilleur », on oppose « rien de ce qui nuit durablement à celui qui en jouit n'est meilleur pour lui », et l'on note que les plus grands plaisirs peuvent nuire. Condition : l'objection doit porter sur la matière du préraisonnement par lequel le demandeur veut arracher sa demande (VIII 8, 160b6-10) ; sinon, c'est une contre-attaque inadéquate." },
            { titre: "objection d'homonymie", t: "Une objection fondée sur un homonyme n'en est qu'une apparente : le demandeur précise l'acception qu'il vise et écarte l'objection. En matière sujette à équivoque, il distingue avant de demander." },
          ],
        },
        {
          b: "h",
          t: "Quand il faut objecter, quand il ne le faut pas",
        },
        {
          b: "liste",
          items: [
            "**Refuser une universelle sans objection** (réelle ou seulement endoxale), c'est faire le difficile et priver le demandeur d'une matière légitime. L'objection fait la différence entre **refuser** et **bloquer** : tant qu'on a une objection, on refuse l'universelle.",
            "Si une universelle est vérifiée dans de nombreux cas, la refuser sans objection est de la mauvaise foi : le demandeur est en droit d'exiger l'objection, au moins quand il a présenté une induction.",
            "Le demandeur obtient une universelle en énumérant des cas. Si le répondeur en connaît un oublié, où elle ne se vérifie pas, il le signale : c'est le contre-exemple. Aucune discussion n'est nécessaire si le cas est évident.",
            "**Réciprocité** : le répondeur ne chicane pas sur les singuliers que le demandeur énumère ; le demandeur ne s'entête pas devant le contre-exemple qu'on lui oppose.",
            "On ne refuse pas toute proposition contre laquelle existent des apories : si l'on devait résoudre les difficultés de Zénon avant d'accepter les énoncés endoxaux qu'il vise, on ne pourrait rien examiner. Une objection recevable n'est pas n'importe quelle contre-attaque.",
            "Quand une objection est irrécusable, elle revient à avertir le demandeur qu'il demande ce qui contrarie un énoncé déjà accordé : une **pétition de contraires**.",
          ],
        },
        {
          b: "ex",
          titre: "restreindre l'universelle",
          t: [
            "Le demandeur voudrait établir que le moineau vole, et demande : « Tout oiseau vole ? » Le répondeur objecte : « L'autruche ne vole pas. »",
            "L'objection ne touche qu'une sous-classe, qui n'inclut pas le cas visé. Le demandeur **restreint** la majeure : « Tout oiseau qui n'est ni coureur ni nageur vole ? » et continue : le moineau n'est ni l'un ni l'autre, donc il vole (VIII 2, 157b8-33).",
            "Le demandeur peut aussi corriger sa demande par ajout, précision ou retranchement : cela sauve la forme syllogistique et garantit qu'on n'abandonne aucune source valable d'attaque.",
          ],
        },
        {
          b: "rem",
          titre: "quand l'objection oblige à argumenter",
          t: "Pelletier imagine : problème « tout B est-il A ? », position du répondeur « oui », propos du demandeur « quelque C n'est pas A » ; il demande « aucun B n'est A ». Si le répondeur refuse sans lumière immédiate, cette demande devient un **problème sous-jacent**, et les rôles s'intervertissent : le répondeur, pour établir son refus, devra faire accorder des prémisses ; la discussion s'enchâsse. Mais toute objection n'implique pas un argument : une objection immédiate, évidente, ne change pas les rôles. La possibilité d'une **contre-objection** (l'objection peut être valide et frapper l'universelle dont dépendait l'attaque) garantit que l'on n'abandonne aucune source d'attaque.",
        },
        {
          b: "ex",
          titre: "mettre la définition à l'épreuve (Sophiste)",
          t: [
            "Position : « le sophiste fabrique de la fausseté ». Attaque : si l'on concède la thèse de Parménide (seul l'être est, le non-être n'est pas), et que la fausseté est une espèce de non-être, alors on ne peut fabriquer de la fausseté : la position est détruite (*Sophiste* 241b).",
            "Le répondeur ne doit pas accorder cette prémisse par complaisance : il la soumet à l'épreuve, et c'est en lui trouvant un défaut (le non-être est d'une certaine façon, l'être d'une certaine façon n'est pas) qu'on sauve la définition (*Sophiste* 241d).",
            "Aristote attend du répondeur qu'il objecte à ce par quoi les chercheurs détruisent la position posée. Il n'est pas capricieux, car il souhaite autant que le demandeur la formation de l'attaque, mais il l'éprouve comme on frotte un métal sur la pierre de touche.",
          ],
        },
        {
          b: "h",
          t: "Résoudre un argument faux",
        },
        {
          b: "def",
          titre: "résoudre (VIII 10)",
          t: "**Résoudre** un argument, c'est détruire la prémisse par laquelle il est faux, et surtout celle qui lui fournit son **moyen terme**, c'est-à-dire sa prémisse universelle (VIII 10, 160b23-35). Supprimer une fausseté secondaire laisse l'argument intact : le demandeur modifie la demande et conclut quand même. Principe : on n'a pas résolu tant qu'on n'a pas supprimé **ce par quoi le faux s'effectue**.",
        },
        {
          b: "syllogisme",
          syllogisme: assis,
          titre: "un argument faux à résoudre",
          legende: "« Quiconque est assis écrit ; Socrate est assis ; donc Socrate écrit. » La fausseté vient de la majeure, qui donne son moyen terme.",
        },
        {
          b: "ex",
          titre: "nier la bonne prémisse",
          t: [
            "Réponse faible : nier la mineure (« Socrate n'est pas assis »). Le demandeur reformule (« il a été assis ») et conclut encore.",
            "Réponse correcte : nier la **majeure** : toute personne assise n'écrit pas. L'argument est alors neutralisé, même si Socrate est assis.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "viser la prémisse maîtresse", t: "La solution **radicale** : on détruit l'universelle qui donne le moyen terme." },
            { titre: "corriger un énoncé tel qu'il est demandé", t: "Par ajout, précision ou retranchement : on sauve la forme syllogistique d'un argument que l'on voudrait garder." },
            { titre: "poser des précisions qui empêchent d'avancer", t: "Sans améliorer l'argument : une tactique de dispute et de probation, selon Pelletier." },
            { titre: "poser des conditions trop longues", t: "Dont la satisfaction exigerait plus de temps qu'on n'en dispose : une tactique du même ordre." },
          ],
        },
        {
          b: "h",
          t: "Les cinq reproches faits à un raisonnement (VIII 11)",
        },
        {
          b: "p",
          t: "Après l'échange, ou à son terme, on peut examiner l'argument à part. Aristote distingue cinq façons dont un raisonnement peut être défectueux (VIII 11, 161b19-26) : les deux premières sont des **rejets**, les trois autres des appels à la **correction**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. il ne conclut rien", t: "Ce qu'on a accordé n'engendre pas de conclusion. Rejet." },
            { titre: "2. il conclut, mais autre chose que le propos", t: "La conclusion est bien tirée, mais hors d'ordre : ce n'est pas celle qui était visée. Rejet : c'est l'ignoratio elenchi du dialogue." },
            { titre: "3. il lui manque une prémisse", t: "Celle qui manque ne serait pas plus endoxale que la conclusion : le raisonnement est incomplet. Correction." },
            { titre: "4. il comporte du superflu", t: "Des propositions qui ne servent à rien. Correction." },
            { titre: "5. ses propositions sont trop peu endoxales", t: "Ou elles exigent, pour être admises, un support extérieur trop lourd. Correction." },
          ],
        },
        {
          b: "rem",
          titre: "distinguer la matière de la forme",
          t: "Pelletier ajoute deux repères. Quand la **matière** est trop fausse pour qu'on en tire quoi que ce soit, le reproche vise la matière, non la forme. Quand le raisonnement est bien formé et sa matière suffisamment endoxale, mais que la conclusion n'est pas celle visée, l'argument est hors de propos. On dénonce d'abord la faute de forme, s'il y en a, puis les reproches matériels. Aristote : celui qui conduit bien le raisonnement le fait **dialectiquement**, non de manière chicanière, comme le géomètre conduit le sien en géomètre, que la conclusion soit vraie ou fausse (161a33-37). Défendre exprès le côté faux d'un problème pour s'exercer oblige à employer des prémisses fausses : cela ne discrédite pas l'argument, mais sa matière.",
        },
        {
          b: "rem",
          titre: "juger l'argument, juger la conduite",
          t: "Deux jugements restent distincts : sur l'**argument** (sa valeur) et sur la **conduite** du questionneur (la qualité de son dialogue). Un raisonnement peut être médiocre parce que le répondeur n'a rien concédé de mieux ; on peut féliciter un interlocuteur qui a fait pour le mieux compte tenu de la collaboration inadéquate de l'autre. La qualité d'un dialogue se mesure aux données endoxales disponibles, non à la force absolue des raisonnements : certains objets sont plus difficiles, et toute position ne se prête pas également à la destruction. Un argument **vide**, dans l'investigation, n'est pas un reproche fait au demandeur : il atteste que la position est solide et que le propos est paradoxal. Inversement, un argument irréprochable ne blâme pas le répondeur : il montre que la position est devenue paradoxale.",
        },
        {
          b: "cartes",
          items: [
            { titre: "le raisonnement est-il obscur ou faux ?", t: "La clarté et la vérité des demandes : à examiner à part." },
            { titre: "a-t-on pris le propos initial pour prémisse ?", t: "C'est la pétition de principe : on a demandé ce qu'on voulait établir (voir le chapitre « Les sophismes : les reconnaître, y répondre »)." },
            { titre: "a-t-on aligné des prémisses contraires entre elles ?", t: "Un répondeur qui accorde des contraires rend l'examen incohérent." },
          ],
        },
        {
          b: "p",
          t: "Ces fautes sont avant tout des fautes **d'interlocuteurs** : le demandeur comme le répondeur peuvent les commettre, car l'obstruction se fait aussi bien par la réponse que par la demande (VIII 11, 161b1-2). Le répondeur qui tient malignement à ce qui contrarie le demandeur est parfois à reprendre en lui-même, non dans la position : c'est le domaine de la probatoire.",
        },
        {
          b: "retenir",
          t: [
            "L'**objection** (*enstasis*) bloque une universelle demandée ; elle peut être particulière (un contre-exemple), et se fait dans la première ou la troisième figure.",
            "Refuser sans objection, c'est faire le difficile ; objecter n'est pas n'importe quelle contre-attaque, et une objection d'homonymie n'en est qu'une apparente.",
            "**Résoudre** un argument, c'est détruire la prémisse universelle qui donne le moyen terme.",
            "Cinq reproches (VIII 11) : ne rien conclure, conclure autre chose, prémisse manquante, superflu, propositions trop peu admises ; les deux premiers rejettent, les trois autres appellent la correction.",
            "Les fautes d'un dialogue (obscurité, fausseté, pétition du propos, prémisses contraires) sont aussi bien celles du demandeur que du répondeur.",
          ],
        },
      ],
    },

    // ───────────────────────── 6. La probatoire
    {
      id: "probatoire",
      titre: "La probatoire : éprouver la personne",
      blocs: [
        {
          b: "p",
          t: "Jusqu'ici, on a joué comme si les deux partenaires cherchaient de bonne foi à examiner une position. Le livre VIII sait que ce n'est pas toujours le cas : un répondeur peut s'identifier à sa position, refuser sans raison, ou prétendre savoir ce qu'il ignore. La dialectique a donc **deux fonctions** qui se mêlent. L'**investigatoire** cherche si une thèse tient, à deux, comme une œuvre commune. La **probatoire** (*peirastikē*, de *peira*, « épreuve ») met à l'épreuve la **personne** : sait-elle ce qu'elle prétend savoir, demande-t-elle et répond-elle comme il faut ? Aucun dialogue n'est purement l'une ou l'autre : dès que l'on cherche à deux, chacun a intérêt à montrer qu'il joue loyalement son rôle, d'où une teinte probatoire dans toute investigation.",
        },
        {
          b: "def",
          titre: "la probatoire (peirastikē)",
          t: [
            "La **probatoire** est la partie de la dialectique qui régit la mise à l'épreuve de l'interlocuteur lorsqu'il remplit mal son rôle ; son objet n'est plus d'abord le problème, mais la correction de l'interlocuteur (VIII 11, 161a21). Plus précisément, c'est l'art de mettre à l'épreuve un interlocuteur dont on soupçonne qu'il n'est pas bien disposé, de façon à l'amener à se corriger. Elle ne dépend pas du rôle qu'on occupe : le répondeur aussi peut avoir à éprouver le demandeur.",
            "Ce n'est pas une dialectique de rechange, mais un aspect légitime de la **même** dialectique : elle sert de rectificateur et protège l'investigation contre les mauvaises dispositions des interlocuteurs. Peu importe que le probateur soit savant ou ignorant, et que la mauvaise disposition de l'autre soit réelle ou seulement soupçonnée : sa situation consiste à vérifier la disposition de l'interlocuteur et à lui donner toute chance de se corriger.",
          ],
        },
        {
          b: "rem",
          titre: "un mot, trois traductions",
          t: "*Peirastikē* vient de *peira*, l'épreuve, et de *peirazein*, « essayer, éprouver » ; le sens glisse vite vers « tenter », voire « chercher à nuire ». On la traduit par « critique » (traditionnellement), « peirastique » (translittération) ou, chez Pelletier, **probatoire**, que l'on comprend au mieux comme « expérimentale » (c'est le même mot qu'expérience). Le choix de « probatoire » s'appuie sur saint Thomas : *probare* ne veut pas dire démontrer, mais trouver bon ou vrai à la suite d'un examen. Platon dit que la position elle-même se ferait mieux entendre que tout autre témoin si on la « mettait à la question » (*Sophiste* 237b) : en dialectique, c'est la position qu'on questionne, non seulement la personne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "ce qu'on juge", t: "Investigation : la position. Probation : la personne qui la soutient." },
            { titre: "d'où viennent les prémisses", t: "Investigation : l'endoxal absolu. Probation : ce que pense le répondeur (endoxal relatif à lui) et ce que doit savoir quiconque prétend savoir (*Réfutations sophistiques* 2, 165b4-6). Quand l'épreuve est passée et que les deux interlocuteurs sont sur le même pied, ce qui n'était admis que par l'un entre dans le fonds commun, et l'examen est de l'investigation pure (Alexandre d'Aphrodise)." },
            { titre: "ce que montre un succès", t: "Investigation : la faiblesse de la position. Probation : l'ignorance, ou la fausse science, du répondeur. L'absurdité tient à sa manière de répondre, non à la position." },
            { titre: "ce que montre un échec", t: "Investigation : la position est confortée. Probation : seule la vraisemblance que le répondeur sache vraiment ce dont il parle est rétablie." },
          ],
        },
        {
          b: "rem",
          titre: "genre, partie ou complément ?",
          t: "Aristote parle de la probatoire tantôt comme d'un genre à côté de la dialectique (*Réfutations sophistiques* 2 : les quatre genres de raisonnements dialogiques), tantôt comme d'une partie ou d'une espèce de la dialectique (8 et 11), tantôt comme du complément de la dialectique en elle-même (34). Pelletier explique cette fluctuation par l'analogie : « dialectique » désigne deux réalités voisines. La dialectique est la puissance de la raison d'aborder un problème sans évidence directe, à l'aide d'endoxes ; elle se divise en deux espèces, la dialectique **en elle-même** (*hē dialektikē kath' hauto*), qui se borne à investiguer, et la dialectique qualifiée, la probatoire, qui ajoute la mise à l'épreuve de l'interlocuteur et la fait prédominer. Le mot « probatoire » a de plus deux sens : étroit (l'aspect qui éprouve l'interlocuteur) et large (toute la dialectique, qui connaît de l'extérieur, par des principes étrangers : *Métaphysique* Γ 2, la dialectique est probatoire pour ce dont la philosophie est connaissance).",
        },
        {
          b: "piege",
          titre: "confondre les deux sens",
          t: "Aristote emploie souvent un même mot pour des réalités analogues. L'interprète qui regarde les mots sans regarder les choses confond investigatoire et probatoire, ou tient toute la dialectique pour de la sophistique. Berti lit ainsi « la dialectique en elle-même consiste essentiellement en la critique », comme si la probatoire était la partie la plus authentique ; selon Pelletier, c'est confondre la qualité probatoire de **toute** la dialectique avec sa partie qui porte le même nom. Lugarini présente la critique comme un don naturel exercé spontanément, la dialectique en étant la méthodisation.",
        },
        {
          b: "p",
          t: "Pourquoi les règles d'Aristote sont-elles écrites pour des interlocuteurs imparfaits ? Parce que la situation idéale (deux ignorants qui cherchent sans arrière-pensée) est rare, que l'on rougit d'avouer son ignorance, et que, pour s'en approcher, chacun doit pouvoir ramener l'autre à cet état : d'où l'adage « qui veut la paix prépare la guerre ». Les règles strictes du dialogue ressemblent aux lois et aux contrats : elles naissent du soupçon qu'un partenaire profite de l'œuvre commune. Entre partenaires de confiance, chacun fait spontanément ce qui se présente, même ce qui revient en droit à l'autre.",
        },
        {
          b: "h",
          t: "Piéger et prévoir",
        },
        {
          b: "def",
          titre: "piéger et prévoir",
          t: [
            "Dans l'épreuve, le cadre demandeur-répondeur se transpose. Le **probateur** soupçonne un défaut chez l'autre ; l'**éprouvé** doit justifier sa manière de tenir son rôle. La « thèse » défendue par l'éprouvé est : « je joue bien mon rôle » ; celle que le probateur attaque : « il ne le joue pas bien ». Les deux opérations qui en découlent sont **piéger** (côté probateur) et **prévoir** (côté éprouvé).",
            "**Piéger**, au sens dialectique, ne veut pas dire tromper : c'est se donner l'occasion de vérifier si l'autre demande ou répond comme l'exige l'examen commun. Pour cela le probateur ne fait rien à la place de l'interlocuteur : il ne distingue pas les sens d'un mot à sa place, n'éclaire pas ses questions, ne montre pas où il veut en venir. Albert le Grand l'écrit pour l'attaquant dialectique dont le but est l'entraînement (*exercitatio*) ou la précaution contre un interlocuteur mal disposé (*obviatio*) : celui-là ne doit ni distinguer ni enseigner. Si l'attaquant cherche vraiment le vrai, il peut distinguer, donc enseigner. L'épreuve vise à voir si la certitude affichée résiste, ou si elle conduit l'autre aux conséquences les plus extravagantes.",
            "**Prévoir** : contre les tentatives d'épreuve, la bonne attitude est d'anticiper toutes les conséquences de chacun de ses coups, et de le montrer. L'interlocuteur n'a alors aucune raison d'imaginer une prétention à anticiper l'issue de l'examen. On prévoit pour remédier aux pièges déjà tendus, ou assez tôt pour éviter à l'autre de penser qu'il doit en tendre.",
          ],
        },
        {
          b: "rem",
          titre: "la science de la probatoire : un art sans matière propre",
          t: "Qui sait vraiment une chose ne parle ni ne raisonne en violant les règles communes à tous les concepts : définir correctement, ranger un attribut comme genre, propre ou accident, tenir des énoncés pertinents, enchaîner des syllogismes réguliers. Un ignorant de la matière peut donc éprouver un prétendu savant à partir de ces seules règles. Aristote (*Réfutations sophistiques* 11, 172a21-b1) fait de la probatoire un **art** mais non une **science** : elle ne porte sur rien de déterminé, donc porte sur tout. Même les ignorants s'en servent, puisque tous examinent ceux qui professent un art, et donc tous « réfutent », mais sans art. Les principes communs ne forment ni genre ni nature propre, d'où la possibilité d'éprouver n'importe qui sur n'importe quoi.",
        },
        {
          b: "ex",
          titre: "piéger par l'homonymie : la définition de l'art",
          t: [
            "Le répondeur tient : « l'art est la droite raison de ce qui se fabrique » (la formule scolastique *recta ratio factibilium*). Le demandeur évite de signaler que « art » a plusieurs sens.",
            "1. Il fait accorder que le fabricable est ce qu'un agent produit dans une matière extérieure, contingente.",
            "2. Il fait admettre que la logique est un art dont l'objet n'est ni contingent ni extérieur.",
            "3. Conclusion : la définition ne convient pas à tous les arts. Elle est donc fausse, ou le mot est équivoque.",
            "4. Résultat probatoire : si le répondeur voit l'équivoque, il montre de la compétence ; s'il reste sans voix, sa prétention de tout savoir était excessive. Cela ne prouve rien contre la définition elle-même, mais contre la maîtrise de celui qui la défend.",
          ],
        },
        {
          b: "rem",
          titre: "le versant du répondeur éprouvé",
          t: "Un demandeur qui use d'un mot ambigu comme s'il n'avait qu'un sens teste le répondeur ; on ne peut le censurer en sophiste pour ne pas avoir distingué, car, dit Aristote, **enseigner est autre chose que discuter**. Si l'enjeu est la seule investigation, rien n'interdit de faire toutes les distinctions utiles, et le dialogue se rapproche de l'enseignement. Le répondeur probatoire, lui, accorde tout ce qui est admis (et plus admis que ce qu'on veut établir), mais relève sévèrement les équivoques du demandeur, et le laisse aller aussi loin que possible dans des demandes absurdes qui ne mettent pas la position en péril. Face à un demandeur qui n'est pas parfaitement disposé pour l'investigation, il peut même être utile de lui laisser perdre un peu de temps dans des prémisses inutiles : on le corrige ainsi sans passer pour quelqu'un qui fait le difficile.",
        },
        {
          b: "rem",
          titre: "ce que prouve une épreuve réussie",
          t: "L'épreuve ne **démontre** pas que l'autre ignore : elle conclut de façon probable, à partir de principes communs seulement admis. Une épreuve réussie ne résout pas le problème posé : elle ne fait que préparer la vraie recherche, en ramenant l'interlocuteur à reconnaître qu'il ne sait pas. On pourrait même, en pratique, voir dans la probation une méthode à deux dimensions : l'investigation de la position (qui reste sous-jacente) et l'examen de l'interlocuteur, qui n'est utile que si celui-ci s'écarte à tort de l'aveu d'ignorance.",
        },
        {
          b: "h",
          t: "Mener une probation",
        },
        {
          b: "liste",
          items: [
            "**Poser, au-dessus du problème initial, un second problème** : « mon partenaire dialogue-t-il correctement ? ». On met en doute l'une des fautes types : (côté répondeur) ignorer ce qu'il prétend savoir, chercher la victoire, mal juger l'endoxal ; (côté demandeur) demander son propos, demander des prémisses contraires entre elles, vouloir faire triompher la thèse la plus faible, rechercher l'apparence plutôt que l'examen sain.",
            "L'épreuve est **aussi agressive** que l'investigation : elle attaque l'interlocuteur plutôt que la position (VIII 11, 161a21-22).",
            "Elle est **légitime dès qu'on a lieu de soupçonner** les intentions ou les procédés de l'autre, même si de fait ils sont sains.",
            "**Règle de coopération** : le probateur sincère se réjouit de trouver chez l'autre un savoir réel ; l'éprouvé, s'il est bien disposé, facilite l'épreuve (confiance mutuelle nécessaire pour obtenir ce que requiert l'examen).",
            "**Règle d'égalité** : le demandeur qui demande à la manière d'un chicanier dialogue aussi mal que le répondeur qui refuse l'endoxal ou n'accepte rien de ce que le demandeur veut examiner. Entre disputeurs seuls, il est impossible de viser la même fin, car un seul peut vaincre (VIII 11, 161a37-b5).",
          ],
        },
        {
          b: "histoire",
          titre: "le probateur pris pour un sophiste",
          t: "On a souvent pris les procédés du probateur pour ceux du sophiste : Kirchmann juge le livre VIII un recueil de stratagèmes pour avoir toujours raison, et Grote dit que le sophiste d'Aristote est le dialecticien vu du mauvais côté et peint par un ennemi. Pelletier répond par la différence de but : épreuve loyale contre victoire. Platon montre déjà ce soupçon : Hippias reproche à Socrate de troubler toujours les discussions ; dans le *Protagoras*, Socrate ironise en disant que Protagoras lui a peut-être répondu pour l'éprouver, et Prodicos joue l'enfant pour voir si Protagoras saura défendre sa position. Le sophiste irrité projette sa mauvaise intention sur qui ose l'éprouver ; l'attitude agressive du probateur est la plus normale et la plus souhaitable, sans présumer que la thèse sera confirmée ou non.",
        },
        {
          b: "h",
          t: "La méthode de purge (Sophiste)",
        },
        {
          b: "def",
          titre: "la purge (elenchos du Sophiste)",
          t: [
            "Dans le *Sophiste* (230b-d), Platon décrit la réfutation comme une **purification** : comme le médecin évacue l'obstacle avant de nourrir, on ne peut instruire qui croit savoir ce qu'il ignore. Le dialecticien intervient alors à un moment **antérieur à l'investigation** proprement dite : il aide l'autre à revêtir l'ignorance consciente et avouée.",
            "La méthode se déroule en quatre temps : (1) poser des demandes sur lesquelles l'interlocuteur croit parler utilement ; (2) rassembler les opinions qui s'ensuivent ; (3) montrer qu'elles se contredisent « au même point de vue, sous le même rapport, touchant le même objet » ; (4) l'interlocuteur se libère de son orgueil intellectuel, et on ne l'instruit qu'après.",
          ],
        },
        {
          b: "rem",
          titre: "ce que la purge préfigure",
          t: "La condition « même objet, même rapport, même point de vue » préfigure la définition de la réfutation d'Aristote (*Réfutations sophistiques* 5), qui reprend les mêmes exigences pour qu'une contradiction soit une vraie contradiction. L'effet visé est décrit par les dialogues : Hippias dit « je ne rougis pas d'apprendre » (*Hippias mineur* 372c) ; il se trouve réfuté au point d'ignorer ce qu'est le beau (*Hippias majeur* 304d). Chez Platon, Socrate change de méthode selon l'interlocuteur : **purificateur** d'opinions fausses (Alcibiade, Euthyphron, qui croient savoir), puis **accoucheur** (Théétète, qui souffre de ne pas savoir et cherche honnêtement). L'investigatoire ressemble à la maïeutique, la probatoire à la méthode purgative. On aurait tort de voir en Socrate le détenteur caché de la solution, qui attendrait le bon moment de la faire valoir : dans l'*Euthyphron*, il n'expose pas de définition de la piété parce que l'interlocuteur n'est pas prêt, et la tâche du *logos* y est d'abord purificatrice.",
        },
        {
          b: "retenir",
          t: [
            "La **probatoire** éprouve la personne qui remplit mal son rôle ; ce n'est pas une dialectique de rechange, mais un aspect de la même dialectique, légitime dès qu'on soupçonne une mauvaise disposition.",
            "Investigation : on juge la **position**, l'endoxal est absolu. Probation : on juge la **personne**, l'endoxal est relatif à elle.",
            "**Piéger** n'est pas tromper : c'est se donner l'occasion de vérifier, sans rien faire à la place de l'autre. **Prévoir** : anticiper et montrer les conséquences de chacun de ses coups.",
            "La **purge** du *Sophiste* : demander, rassembler les opinions, montrer qu'elles se contredisent au même rapport, puis seulement instruire.",
            "Une épreuve réussie ne démontre pas l'ignorance de l'autre et ne résout pas le problème : elle le prépare.",
          ],
        },
      ],
    },

    // ───────────────────────── 7. Les situations de dialogue
    {
      id: "situations",
      titre: "La carte des situations de dialogue",
      blocs: [
        {
          b: "p",
          t: "Dans les *Réfutations sophistiques* (2), Aristote distingue quatre sortes de raisonnements dialogiques : le **didactique**, le **dialectique**, le **peirastique** et l'**éristique** (voir le chapitre « L'Organon, la dialectique et les sophismes » pour leur définition en une ligne). Pelletier les lit comme des **situations de dialogue** : ce qu'on fait dépend de qui sait quoi, et de ce que chacun veut. On obtient ainsi une carte qui dit, pour chaque rencontre, quelle sorte d'échange s'ouvre, donc quelles règles s'appliquent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "le savant véritable", t: "Il sait, et le sait. Ses principes sont propres à son objet, évidents, et ne dépendent pas de l'approbation de l'autre." },
            { titre: "le savant apparent", t: "Il croit savoir, ou veut le faire croire, sans savoir. Il parle comme s'il savait : c'est la cible de l'épreuve." },
            { titre: "l'ignorant qui veut connaître", t: "Il sait qu'il ne sait pas, et cherche. C'est le disciple, ou le chercheur honnête." },
            { titre: "l'ignorant qui veut briller", t: "Il sait qu'il ne sait pas, mais ne cherche que l'éclat : la réputation, la victoire." },
          ],
        },
        {
          b: "p",
          t: "Chaque rencontre de deux partenaires donne un type d'échange. On a seize rencontres, si l'on distingue l'ordre des deux partenaires (quatre types, pris deux à deux, soit quatre fois quatre). On les regroupe en quatre familles, selon que l'un ou l'autre est **bien disposé** (désireux d'apprendre ou d'examiner sincèrement) ou non.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. l'enseignement", t: "Le savant véritable avec l'ignorant qui veut apprendre. Le maître **ne demande pas** : il pose des principes propres, évidents, sans attendre l'approbation du disciple. Le disciple pose ce qu'il pense et ne se prononce que sur ce qu'il comprend ; il n'a pas le droit de refuser par caprice, ni de partir de l'opposé d'un principe. Le maître éclaire par définitions, divisions, exemples et comparaisons." },
            { titre: "2. l'investigation", t: "Deux ignorants qui désirent chercher : deux raisons ignorantes cherchent ensemble quelle contradictoire d'un problème est la plus conforme aux endoxes immédiats. Le résultat est une opinion médiate, une solution probable, qui rapproche du moment où l'on découvrira la démonstration par intuition des principes propres. Dialogue d'égaux : aucun des deux ne peut y jouer l'autorité." },
            { titre: "3. la probation", t: "L'un au moins est bien disposé et éprouve l'autre : savant véritable face à un savant apparent, ignorant sincère face à celui qui se prend pour savant. Les cas où un partenaire est bien disposé et l'autre non demandent des règles à part : celles de la probatoire, que fournissent les *Topiques* et les *Réfutations sophistiques*." },
            { titre: "4. la chicane, la sophistique, la pseudographie", t: "Aucun n'est bien disposé. Chacun cherche l'apparence, non le vrai. Ces trois formes imitent la dialectique ou la science (voir ci-dessous). Deux savants véritables, eux, n'ont pas de dialogue : il n'y a rien à chercher." },
          ],
        },
        {
          b: "h",
          t: "Sophistique, chicane, pseudographie",
        },
        {
          b: "p",
          t: "La sophistique (feindre la sagesse), l'éristique ou chicane (feindre la victoire, mêmes moyens, but différent, selon Viano) et la pseudographie (imiter le savant d'un genre déterminé) sont définies au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » (section « Dialectique, science, rhétorique et sophistique »). On regarde ici ce qui les sépare dans la carte.",
        },
        {
          b: "rem",
          titre: "ce qui sépare ces trois imitateurs",
          t: "Le disputeur cherche l'**air** de réussir : le demandeur doit sembler atteindre son but, le répondeur sembler n'en souffrir en rien. Il vise des apparences applicables à toute matière. Le pseudographe fabrique de faux raisonnements dans une science précise ; le chicanier les fabrique partout. Le sophiste est plus proche du vrai sage, car l'universalité apparente de ses principes le fait ressembler au sage, alors que le pseudographe est manifestement limité à un genre.",
        },
        {
          b: "rem",
          titre: "erreur sincère, ignorance feinte",
          t: "L'erreur inconsciente n'est ni savoir véritable ni savoir apparent : elle produit le même comportement que le savoir (enseigner, apprendre). Dès qu'elle devient consciente, elle débouche sur l'un des deux cas. Feindre l'ignorance (reproche fait à Socrate) ne crée pas de situation nouvelle : seulement une assurance plus grande chez celui qui sait. Pour la différence entre enseigner et discuter, voir le chapitre « La dialectique d'Aristote : endoxe, problème, instruments ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "le démonstrateur", t: "Solitaire, parce qu'il voit : il n'a pas besoin de demander." },
            { titre: "le dialecticien investigateur", t: "Il peut jouer les deux rôles seul, et cherche ce qu'il ne voit pas." },
            { titre: "le probateur", t: "Il teste la personne, et a besoin d'un autre pour le faire." },
          ],
        },
        {
          b: "piege",
          titre: "une carte idéalisée",
          t: "La distinction entre argumentation éristique, critique (peirastique) et dialectique est une **idéalisation** : dans les débats réels, les trois préoccupations se mêlent avec des intensités variables (Perelman). Aristote, qui veut armer pour le dialogue réel, parle surtout de façon probatoire : visant la personne qui répond plus que la thèse seule. On peut rapprocher cette carte des types de dialogue de Walton et Krabbe (enquête, persuasion, éristique), traités au chapitre « Dialogue et dialectique » : les deux typologies ne se superposent pas, car celle d'Aristote se fonde sur ce que savent et veulent les partenaires.",
        },
        {
          b: "retenir",
          t: [
            "Quatre partenaires types : savant véritable, savant apparent, ignorant qui veut connaître, ignorant qui veut briller.",
            "Quatre familles de rencontres : **enseignement**, **investigation**, **probation**, **chicane, sophistique, pseudographie** (aucun n'est bien disposé).",
            "La carte est une idéalisation : dans la pratique, les situations se mêlent.",
          ],
        },
      ],
    },

    // ───────────────────────── 8. L'exercice et les lectures du jeu
    {
      id: "lectures",
      titre: "L'exercice dialectique et les lectures du jeu",
      blocs: [
        {
          b: "h",
          t: "L'exercice (VIII 14)",
        },
        {
          b: "p",
          t: "Ce qu'est un exercice (*gumnasia*), son étymologie et son rôle dans la dialectique sont au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » (section « Puissance, art, exercice : la dialectique comme pratique »). Le chapitre 14 du livre VIII en donne les procédés :",
        },
        {
          b: "rem",
          titre: "s'exercer en dialectique : ce que disent Albert et Platon",
          t: "L'attaque (*epicheirēma*) est elle-même l'exercice, puisqu'elle est un raisonnement détaché de toute contradictoire et de principes fixés. Saint Albert souligne la liaison discussion-exercice (c'est en s'opposant qu'on s'exerce) ; Platon la signale (*Hippias majeur* 287a : Socrate offre de faire des contre-propositions pour exercer pleinement l'interlocuteur).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Revoir après coup** les attaques, objections et jugements pour les fixer en mémoire : « de ces éléments naît la puissance » (VIII 14, 164b1-2).",
            "**Convertir** un raisonnement en un autre (changer la prémisse ou la forme).",
            "Pour une position donnée, trouver les attaques **valides** et les objections qui les neutralisent.",
            "Tirer **plusieurs raisonnements** d'un même matériau.",
            "**Mémoriser les lieux** (voir le chapitre « Les lieux des Topiques »).",
            "Pratiquer des **discussions artificielles** (tournois).",
          ],
        },
        {
          b: "rem",
          titre: "ces procédés ne sont pas toute la dialectique",
          t: "Pelletier prévient : ces artifices ne résument pas la dialectique, qui est exercice dès l'investigation la plus sincère (voir la critique de l'opposition entre « noble recherche » et « gymnastique » au chapitre « La dialectique d'Aristote : endoxe, problème, instruments »). Aristote déconseille aussi de s'exercer avec les premiers venus, car le dialogue serait déficient et tournerait forcément en dispute. Les conditions d'un dialogue fructueux sont la parité de préparation, d'intentions et de talents (imagination et mémoire d'un côté, discernement et expérience de l'autre) ; en leur absence, la recherche solitaire est préférable. On trouvera aussi dans le chapitre « Débattre : l'art de la controverse » le conseil moderne de s'exercer à argumenter des deux côtés (*Topiques* VIII).",
        },
        {
          b: "rem",
          titre: "euphuia : le flair de l'esprit",
          t: "À la fin des *Topiques* (VIII 14, 163b9-16), Aristote dit que la valeur de la dialectique pour la philosophie tient à la **bonne disposition naturelle** (*euphuia*) : choisir correctement entre deux hypothèses dont on a embrassé les conséquences suppose d'aimer et de haïr à bon escient ce qu'on vous propose. Ce flair est le même qui, au départ, guide le choix des prémisses admissibles ; c'est un don naturel, inégalement réparti, d'où la nécessité d'un art pour l'assister. Après avoir présenté tous les arguments endoxaux pour et contre une position, le dialecticien en tant que tel s'arrête : le choix final est porté par cette disposition.",
        },
        {
          b: "h",
          t: "Deux lectures du jeu",
        },
        {
          b: "p",
          t: "Le livre VIII a été lu de deux manières, et cette divergence commande presque toutes les autres. Ce qui suit présente la lecture majoritaire de la littérature (Moraux, Brunschwig, Ryle, Evans, Smith), qui voit dans le jeu un exercice d'école, et la thèse de Pelletier, **thèse d'auteur**, que nous n'avons pas à trancher : à toi de peser les arguments. À l'appui de la seconde, Pelletier note (avec Robinson) que sans les *Topiques* rien ne prouverait l'existence de tournois autres que les dialogues de Platon.",
        },
        {
          b: "cartes",
          items: [
            { titre: "lecture adversariale (Moraux, Brunschwig)", t: "Deux champions de thèses opposées. Le questionneur cherche, par des questions, à établir une thèse (le « oui ») ; le répondant doit l'en empêcher en ne concédant rien de compromettant (le « non »). Le livre VIII est un jeu normé de l'Académie, un « exercice d'école » régi par des règles strictes : le questionneur dirige, le répondant ne dit que oui ou non, très loin de l'entretien socratique libre. Le problème est une question à réponse par oui ou non. Brunschwig voit dans les *Topiques* un traité destiné avant tout au questionneur, qui a la plus grande marge d'initiative. Si le questionneur tire par un raisonnement valide la négation de la thèse, le répondant a **perdu**, puisque c'est lui qui a concédé les prémisses." },
            { titre: "lecture en partenaires (Pelletier)", t: "Le demandeur et le répondeur sont des **partenaires**, non des adversaires : l'attaque est leur œuvre commune, dirigée contre la position initiale, qui reste indifférente au répondeur. Le livre VIII décrit la façon dont se fait réellement une investigation spéculative, non un tournoi factice. Victoire et défaite sont **communes** : on gagne ensemble que la position soit détruite ou confirmée, pourvu qu'on ait usé de tout ce qui vaut pour la détruire ; on perd ensemble soit par un motif d'attaque valable négligé (faute du demandeur), soit par la concession de raisons qui ne valent pas (faute du répondeur)." },
          ],
        },
        {
          b: "h",
          t: "Les arguments de Pelletier",
        },
        {
          b: "liste",
          items: [
            "**La dualité des rôles** et l'**ignorance commune du bon côté** : au départ, aucun des deux ne sait laquelle des deux contradictoires est la plus conforme au réel, et c'est ce qui fait problème. Le travail commun consiste à attaquer chacune tour à tour avec toutes les forces disponibles ; la facilité ou la difficulté qu'on éprouve à monter l'attaque mesure peu à peu le caractère endoxal ou paradoxal de la position attaquée (rapprocher *Parménide* 135e-136a).",
            "**Le vocabulaire** : Platon oppose les amis qui s'entretiennent aux ennemis qui chicanent (*Protagoras* 337b), et Aristote dit « l'autre », « l'associé » (voir l'encadré du début du chapitre). L'accusation d'*Apologie* 18b (Socrate rendrait plus forte la thèse la plus faible) est rapprochée du but d'attaquer la contradictoire la plus faible : deux partenaires cherchent ensemble à l'identifier.",
            "**Le dilemme des interprètes** : si la fin des interlocuteurs est de vaincre, il n'y a plus d'œuvre commune. Aristote distingue les disputeurs (qui visent la victoire) des dialecticiens (qui collaborent pour examiner la position) ; le conflit entre interlocuteurs n'apparaît qu'en cas d'indisposition morale, où il donne les règles de la probatoire.",
            "**La préscience du demandeur** : Robinson voit dans le savoir préalable du demandeur l'essence de la méthode (une dialectique qui élimine l'illusion de savoir). Pelletier objecte qu'on exagère le savoir du demandeur, qu'on sous-estime l'anticipation dont le répondeur est capable, et qu'on réduit toute la dialectique à la probatoire. Si le demandeur devait savoir d'avance comment le répondeur va s'enferrer, le dialogue serait une comédie jouée d'avance. Socrate proteste d'ailleurs, dans le *Charmide* (165b), qu'il n'est pas déjà sûr de ce sur quoi il interroge : il examine justement parce qu'il ne sait pas.",
            "**L'asymétrie des rôles dans la littérature** : Berti dit que le répondeur prétend savoir et que la partie de la dialectique qui met en situation de « rendre raison » comme si l'on savait n'appartient à la dialectique qu'à cause de sa ressemblance avec la sophistique. Pelletier replique que le répondeur ne prétend pas savoir la vérité, mais le caractère endoxal, que sa place est aussi saine et aussi vitale que celle du demandeur, et que Brunschwig sous-estime son rôle : il juge, il certifie, il objecte, et tout ce qui s'accorde repose sur lui.",
            "**Le vocabulaire de Berti** : Berti lit « exiger raison » (*logon aitein*) comme le fait du demandeur qui exige une preuve de la thèse, et « rendre raison » (*logon didonai*) comme le fait du répondeur qui justifie ce qu'il soutient. Selon Pelletier, c'est l'inverse du texte : le répondeur exige une preuve de la contradictoire avant de lâcher sa position, et le demandeur obtient le *logos* en se faisant accorder ses propositions. On rapprochera cela de la **charge de la preuve** : elle pèse ici sur le demandeur, qui veut changer l'état de la thèse (voir le chapitre « Réfuter et répondre aux objections »).",
          ],
        },
        {
          b: "h",
          t: "Les arguments de l'autre lecture, et les nuances",
        },
        {
          b: "liste",
          items: [
            "**Le langage du texte** : le livre VIII parle de joute et de victoire ; Moraux y voit un exercice d'école, pratiqué à l'Académie avant Aristote, avec un autre but que la recherche, et la tradition (Ryle, Evans, Smith) le suit.",
            "**Le contraste avec le modèle de la disputatio** : l'opposition « adversaire contre adversaire » (Wolff) contraste avec la collaboration que Pelletier prête à Aristote et à Platon. Le chapitre « Débattre : l'art de la controverse » présente la disputatio, la munāẓara et leurs règles.",
            "**La contingence du dialogue** : les commentateurs tiennent le dialogue en demandes et réponses brèves pour contingent (mode d'une époque, gangue dont la dialectique se dégagerait). Pelletier y voit un lien **essentiel** entre dialectique, dialogue et demande-réponse. Robinson y voit l'élenchus socratique, Meyer la psychologie et la rhétorique, Moraux une joute antérieure à Aristote, Brunschwig une partie réglée comme un sport.",
            "**La distinction des méthodes de discussion** : la classification traditionnelle oppose la manière **commune** ou libre (discours contraires, celle des orateurs), la manière **socratique** (interrogations brèves menant l'adversaire vers une contradiction) et la manière **scolastique** (arguments syllogistiques en forme). Heine distingue de même méthode d'argument et méthode de question. Pelletier juge cette division superficielle : les trois contiennent, sous une apparence grammaticale différente, les mêmes éléments (propositions inévidentes, appréciation de leur endoxalité, jugement final qui surgit de leur composition).",
            "**Deux dialectiques ?** Selon la première lecture, la dialectique du livre VIII est un exercice agonistique de l'Académie, distinct d'une méthode de recherche ; Pelletier rappelle qu'un exercice et une recherche sont matériellement la même chose, et la dispute reste ouverte.",
          ],
        },
        {
          b: "histoire",
          titre: "des textes de Platon, des configurations du dialogue",
          t: "Le schéma question-réponse du livre VIII est la situation la plus simple, décrite pour l'enseignement (tout transmetteur d'art procède ainsi) ; un dialogue vivant prend des formes très diverses mais comporte toujours des demandes (suggestions de propositions) et des réponses (appréciation de leur endoxalité). Les dialogues de Platon en offrent au moins cinq ou six configurations : alternance des rôles, assistance mutuelle, imposition d'une thèse par le demandeur, monologue d'un seul qui joue les deux rôles, dialogue avec un interlocuteur imaginaire, collaboration des deux comme répondeurs. Dans le *Gorgias* (506a), Socrate, seul à parler à haute voix, invite chaque auditeur à contre-proposer s'il lui semble qu'il accorde des propositions non conformes au réel ; il dit ne pas prétendre savoir déjà, et être prêt à concéder le premier à l'objecteur : c'est montrer que le répondeur est un gardien. Socrate évite d'ailleurs de répondre pour ne pas passer pour sophiste, non parce que la réponse serait facultative.",
        },
        {
          b: "histoire",
          titre: "le chercheur solitaire et la dialectique",
          t: "Dès l'Antiquité, on rapproche le dialecticien du savant : Alexandre d'Aphrodise appelle le démonstrateur celui qui cherche seul la vérité. Chez Platon, selon Lugarini, la dialectique est d'abord une méthode de discussion, puis, à partir du *Ménon*, la méthode pour philosopher ; d'où le penchant de plusieurs auteurs modernes à confondre méthode dialectique et méthode philosophique. Les lectures du rôle de la dialectique chez Aristote sont présentées au chapitre « La dialectique d'Aristote : endoxe, problème, instruments » (section « L'histoire du mot et les lectures d'Aristote »). Voir, pour la dialectique comme méthode de justification (S. Panis), le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Pour aller plus loin",
        },
        {
          b: "liste",
          items: [
            "Les articles de P. Moraux (« La joute dialectique d'après le huitième livre des *Topiques* ») et de G. Ryle (« Dialectic in the Academy ») figurent dans le volume d'Owen cité au chapitre « La dialectique d'Aristote : endoxe, problème, instruments ».",
            "R. Robinson, *Plato's Earlier Dialectic* (1953).",
            "Sur la logique du dialogue : F. Jacques, *Dialogiques* (1979) ; N. Belnap et T. Steel, *The Logic of Questions and Answers* (1976) ; J. Angelelli, « The Techniques of Disputation in the History of Logic » (1970) ; R. Johnson et A. Blair, *Logical Self-Defense* (1977).",
          ],
        },
        {
          b: "retenir",
          t: [
            "Procédés d'exercice (VIII 14) : revoir, convertir, chercher attaques et objections pour une position, tirer plusieurs raisonnements d'un même matériau, mémoriser les lieux, pratiquer des tournois ; mais l'exercice commence dès la recherche sincère.",
            "Lecture **adversariale** (Moraux, Brunschwig) : joute normée à deux champions, le répondant perd si le demandeur conclut. Lecture **en partenaires** (Pelletier) : attaque commune de la position, victoire et défaite communes.",
            "La seconde lecture est une thèse d'auteur, appuyée sur le vocabulaire grec et sur Platon ; la première reste majoritaire dans la littérature.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // Niveau 1
    qcm("q01", 1, ["roles"], "Dans le jeu du livre VIII des Topiques, qui décide, pour chaque proposition demandée, de l'accorder ou de la refuser ?", [
      o("Le répondeur.", "C'est lui qui juge si la demande est claire, admise et pertinente, et qui l'accorde : un énoncé ne devient prémisse que par sa réponse.", true),
      o("Le demandeur.", "Il propose et demande, mais ne pose rien : il n'a aucune autorité pour faire d'un énoncé une prémisse."),
      o("Un arbitre extérieur.", "Le jeu ne prévoit pas d'arbitre pendant l'échange ; on juge l'argument et la conduite des interlocuteurs après coup (VIII 11)."),
      o("La majorité des assistants.", "L'endoxalité se mesure à l'opinion de tous, de la plupart ou des sages, mais c'est le répondeur qui l'apprécie."),
    ]),
    vf("q02", 1, ["roles", "ouverture"], "Le demandeur choisit lui-même la position que le répondeur devra tenir.", false, "Le demandeur demande au répondeur de poser l'affirmative ou la négative du problème ; c'est le répondeur qui choisit, et son choix fixe le propos initial du demandeur, qui est l'opposée de la position."),
    qcm("q03", 1, ["ouverture", "these"], "Problème : « Le plaisir est-il un bien ? » Le répondeur pose l'affirmative. Que cherche à obtenir le demandeur ?", [
      o("Que le plaisir n'est pas (toujours) un bien : l'opposée de la position.", "La conclusion visée est toujours l'opposée de la position posée par le répondeur.", true),
      o("Que le plaisir est un bien, pour confirmer la position.", "Confirmer la position n'est pas le rôle du demandeur, qui l'attaque."),
      o("Que le problème n'a pas de sens.", "Ce serait un autre débat : le jeu suppose que le problème a été précisé."),
      o("Que le répondeur change de problème.", "Le problème reste le même ; seule la position est attaquée."),
    ]),
    qcm("q04", 1, ["necessaires"], "Qu'appelle-t-on « propositions nécessaires » dans l'art du demandeur ?", [
      o("Celles par lesquelles le raisonnement s'effectue : sans elles, la conclusion ne s'infère pas.", "C'est leur définition : une nécessité de moyen et de fin, non de vérité.", true),
      o("Les propositions vraies par la seule logique.", "Leur nécessité n'est pas une nécessité de vérité : leur matière est seulement admise."),
      o("Celles que le répondeur ne peut jamais refuser.", "Il peut les refuser : c'est précisément pourquoi on les prépare."),
      o("Celles qui servent seulement à cacher le but.", "Ce sont des paranécessaires, demandées pour dissimuler ou préparer, non pour conclure."),
    ]),
    vf("q05", 1, ["clarte"], "Un répondeur doit répondre « oui » ou « non » aussitôt, même s'il n'est pas sûr d'avoir compris la demande.", false, "Il n'est pas question de répondre tant que la demande n'est pas claire (Réfutations sophistiques 17). Le défaut de clarté est la cause principale des paradoxes « étrangers à la position » : le demandeur les rattache au répondeur, par sa négligence."),
    qcm("q06", 1, ["objection"], "Le demandeur réclame comme prémisse : « tout nombre premier est impair ». Le répondeur dit : « 2 est premier et pair. » Que produit cette réponse ?", [
      o("Elle bloque l'universelle : le demandeur ne peut plus l'obtenir telle quelle.", "Un cas qui fait exception suffit à empêcher qu'on accorde l'universelle ; c'est une objection par contre-exemple.", true),
      o("Elle prouve la position initiale du répondeur.", "L'objection ne prouve rien de tel : elle bloque seulement la demande."),
      o("Elle réduit la position à l'impossible.", "Une réduction traite la position comme prémisse ; ici, on écarte une demande."),
      o("Elle ne compte pas tant que le répondeur n'a pas bâti un syllogisme.", "Si le cas est évident, aucune discussion n'est nécessaire : l'objection se tient par elle-même."),
    ]),
    qcm("q07", 1, ["exercice"], "Parmi ces pratiques, laquelle fait partie des procédés d'entraînement du livre VIII (chapitre 14) ?", [
      o("Revoir après coup les attaques, les objections et les jugements, pour les fixer en mémoire.", "C'est le premier procédé : de ces éléments naît la puissance (164b1-2).", true),
      o("S'interdire de soutenir un côté auquel on n'adhère pas.", "Au contraire : on s'exerce en cherchant attaques et objections pour une position donnée, quelle qu'elle soit."),
      o("Ne jamais convertir un raisonnement en un autre.", "Convertir un raisonnement en un autre (changer la prémisse ou la forme) fait partie des exercices."),
      o("Mémoriser les conclusions plutôt que les lieux.", "On mémorise les lieux, qui donnent les moyens de découvrir les arguments."),
    ]),
    // Niveau 2
    qcm("q08", 2, ["necessaires", "universelle"], "Le demandeur veut obtenir « tout art s'apprend ». Il demande successivement si la menuiserie s'apprend, si le chant s'apprend, si la médecine s'apprend. À quoi servent ces trois demandes ?", [
      o("Ce sont des paranécessaires : des singuliers évidents, qui préparent par induction l'universelle nécessaire.", "Elles ne font pas le raisonnement, elles préparent l'universelle qui, elle, est nécessaire ; le répondeur y répond presque toujours « oui ».", true),
      o("Ce sont les propositions nécessaires du raisonnement.", "La nécessaire est l'universelle qu'on veut obtenir, non les singuliers qui l'y mènent."),
      o("Ce sont trois objections successives.", "Une objection est faite par le répondeur contre une universelle ; ici, c'est le demandeur qui demande."),
      o("Elles servent à dissimuler la conclusion, et à rien d'autre.", "Elles servent d'abord à induire ; la dissimulation, si elle a lieu, est un effet secondaire."),
    ]),
    qcm("q09", 2, ["dissimuler"], "Pourquoi le demandeur cache-t-il le sens de ses demandes ?", [
      o("Parce qu'un répondeur de mauvaise grâce refuse les prémisses dont il voit où elles mènent.", "C'est la raison donnée en VIII 1 : cacher le but ôte au répondeur ce motif de refus.", true),
      o("Parce que la conclusion serait fausse si on la disait.", "La valeur de la conclusion ne dépend pas de ce qu'on la dise ou non."),
      o("Parce que les règles du jeu l'imposent à chaque demande.", "C'est une précaution de la pratique, qui devient nécessaire dès qu'on travaille avec un autre, non une règle de chaque demande."),
      o("Pour tromper le répondeur sur la vérité de la thèse.", "Dissimuler le but n'est pas tromper sur la vérité : le répondeur accorde ce qui lui paraît admis, et il est libre de refuser."),
    ]),
    qcm("q12", 2, ["concessions", "formules"], "Le demandeur réclame une proposition claire, admise, utile à l'attaque, mais presque équivalente à la conclusion qu'il vise. Que peut dire le répondeur ?", [
      o("« Elle est admise, mais elle revient presque à poser la conclusion : la poser détruit la position posée d'abord. »", "C'est la formule prévue : il accorde, en signalant la proximité du propos, ce qui laisse au demandeur la charge de montrer qu'il ne commet pas de pétition de principe.", true),
      o("« Je refuse : elle est trop peu plausible. »", "Elle est admise : le refus pour excès d'adoxie ne s'applique pas."),
      o("« Je l'accorde sans rien dire, elle est impertinente. »", "Elle est au contraire très pertinente."),
      o("« Je refuse toute demande qui sert l'attaque. »", "Ce serait faire le difficile : le répondeur ne doit pas refuser ce qu'il faut accorder."),
    ]),
    vf("q13", 2, ["probatoire", "situations"], "La probatoire est une dialectique de rechange, étrangère à la dialectique proprement dite.", false, "C'est un aspect légitime de la même dialectique : elle sert de rectificateur et protège l'investigation contre les mauvaises dispositions des interlocuteurs."),
    qcm("q14", 2, ["resoudre"], "« Tout étudiant présent applaudit ; Marie est présente ; donc Marie applaudit. » Comment résoudre cet argument selon VIII 10 ?", [
      o("En niant la majeure : tout étudiant présent n'applaudit pas.", "On détruit la prémisse universelle qui fournit le moyen terme : on a alors supprimé ce par quoi le faux s'effectue.", true),
      o("En niant la mineure : Marie n'est pas présente.", "Ce serait supprimer une fausseté secondaire : le demandeur changerait de cas (« elle était présente ») et conclurait quand même."),
      o("En accordant les deux prémisses et en refusant la conclusion.", "L'argument est valide : on ne peut pas accorder les prémisses sans la conclusion."),
      o("En disant que l'argument est trop court.", "La brièveté n'est pas un défaut : un raisonnement vient de peu de propositions."),
    ]),
    nb("q15", 2, ["situations"], "La carte des situations part de quatre types de partenaires : le savant véritable, le savant apparent, l'ignorant qui veut connaître, l'ignorant qui veut briller. Si l'on distingue l'ordre des deux partenaires, combien de rencontres la carte envisage-t-elle ?", 16, "Chaque partenaire peut être de l'un des quatre types : 4 × 4 = 16 rencontres, regroupées en quatre familles (enseignement, investigation, probation, chicane, sophistique ou pseudographie)."),
    vf("q16", 2, ["exercice", "lectures"], "Pour Pelletier, il existe deux dialectiques distinctes : une recherche sérieuse de la vérité et, à part, une gymnastique d'entraînement.", false, "Pour lui, l'exercice et la recherche coïncident matériellement : l'acquisition de l'aptitude à raisonner et à discuter est le progrès préscientifique vers la vérité. La dialectique est elle-même l'entraînement."),
    qcm("q17", 2, ["conseils"], "Parmi ces conseils attribués au demandeur dans les Topiques, lequel est exact ?", [
      o("Employer le raisonnement avec les dialecticiens, l'induction avec la foule.", "C'est l'un des conseils d'art du demandeur (VIII 1-2).", true),
      o("Insister sur la demande dont on a le plus besoin, jusqu'à l'obtenir.", "Au contraire : il ne faut pas insister, car on se raidit contre qui insiste."),
      o("Placer d'emblée la demande la plus importante.", "On la garde pour la fin."),
      o("Ne jamais forger de mot nouveau pour l'induction.", "On peut inventer au besoin un mot pour la rendre commode."),
    ]),
    // Niveau 3
    qcm("q18", 3, ["reproches"], "Un demandeur voulait établir « quelque plaisir n'est pas un bien ». Son argument, bien formé, conclut seulement « tout plaisir est agréable ». Quel reproche (VIII 11) lui fait-on ?", [
      o("Il conclut, mais autre chose que le propos : c'est un rejet.", "L'argument conclut bien, mais hors d'ordre : ce n'est pas la conclusion visée.", true),
      o("Il ne conclut rien : c'est un rejet.", "Il conclut quelque chose : c'est justement la conclusion visée qui n'est pas atteinte."),
      o("Il lui manque une prémisse : c'est un appel à la correction.", "Le raisonnement n'est pas incomplet : il est complet, mais pour une autre conclusion."),
      o("Il comporte du superflu : c'est un appel à la correction.", "Aucune prémisse n'est en excès : le défaut est dans la conclusion obtenue."),
    ]),
    qcm("q19", 3, ["reproches"], "Dans un raisonnement valide qui conclut ce qui était visé, une prémisse ne sert à rien pour obtenir la conclusion. Quel reproche lui fait-on ?", [
      o("Il comporte du superflu : on le corrige en retranchant.", "C'est le quatrième reproche, un appel à la correction.", true),
      o("Il ne conclut rien.", "Il conclut, et ce qui est visé."),
      o("Il conclut autre chose que le propos.", "Il conclut le propos."),
      o("Ses propositions sont trop peu admises.", "Le reproche porte sur l'inutilité d'une prémisse, non sur son degré d'endoxalité."),
    ]),
    qcm("q20", 3, ["objection"], "Le demandeur réclame : « tout nombre qui divise un produit divise l'un de ses facteurs. » Quelle objection particulière est recevable ?", [
      o("4 divise 2 × 6 = 12, mais ne divise ni 2 ni 6.", "C'est un contre-exemple : 12 est un multiple de 4, alors que 2 et 6 n'en sont pas.", true),
      o("3 divise 2 × 6 = 12 et divise 6.", "Ce cas est conforme à l'universelle : 3 divise l'un des facteurs, 6."),
      o("5 ne divise pas 2 × 6.", "Un nombre qui ne divise pas le produit ne dit rien : l'universelle ne s'applique pas."),
      o("7 ne divise ni 2, ni 3, ni 6.", "Il ne divise pas non plus leur produit : ce n'est pas un contre-exemple."),
    ]),
    qcm("q22", 3, ["universelle"], "Le répondeur refuse de voir ce que plusieurs cas accordés ont en commun, faute d'un nom pour cette ressemblance. Que peut faire le demandeur ?", [
      o("Forger un nom qui met en évidence la ressemblance.", "C'est un conseil du livre VIII : un mot inventé rend l'induction commode.", true),
      o("Abandonner l'induction, qui est irrecevable.", "L'induction reste une voie normale d'obtenir une universelle."),
      o("Demander directement la conclusion.", "Ce serait demander ce qu'on veut établir."),
      o("Exiger que le répondeur trouve le nom.", "Il n'a pas à le faire : c'est au demandeur de rendre sa demande claire."),
    ]),
    qcm("q23", 3, ["these"], "Quelle est, selon VIII 4, la faute spéciale du répondeur au moment de choisir sa position ?", [
      o("Poser d'emblée ce qu'il ne faut pas poser.", "C'est la première de ses deux fautes ; la seconde est de ne pas garder comme il convient ce qui a été posé.", true),
      o("Choisir la position endoxale.", "C'est au contraire le choix usuel, presque toujours préférable."),
      o("Choisir la négative plutôt que l'affirmative.", "Aristote ne l'interdit pas : on choisit plus souvent l'affirmative par habitude de formulation."),
      o("Ne pas avoir de conviction sur le problème.", "La position est un essai, non une conviction : le répondeur n'a pas à croire ce qu'il pose."),
    ]),
    qcm("q24", 3, ["formules", "concessions"], "La demande est pertinente, mais ni admise ni adoxale. Que fait le répondeur ?", [
      o("Il l'accorde en faisant remarquer que, posée, elle détruit la position.", "C'est la formule du quatrième cas : on accorde en avertissant le demandeur de ce qu'on lui accorde.", true),
      o("Il la refuse en disant qu'elle est trop simpliste.", "Ce refus est celui d'une demande trop adoxale, ce qui n'est pas le cas."),
      o("Il l'accorde sans rien dire.", "C'est ce qu'on fait d'une demande impertinente, ni admise ni adoxale."),
      o("Il la refuse en silence.", "Refuser sans dire pourquoi prive le demandeur d'information et passe pour faire le difficile."),
    ]),
    qcm("q25", 3, ["clarte"], "Une demande ambiguë recevrait un « oui » dans chacun de ses sens. Que dit la règle du répondeur ?", [
      o("Un oui suffit en droit, mais mieux vaut préciser en raison de quel sens on répond.", "Quand la réponse est la même dans tous les sens, la simple réponse est correcte ; la précision est de saine investigation.", true),
      o("Il lui est interdit de répondre « oui ».", "Aucune règle n'interdit un oui qui serait vrai dans tous les sens."),
      o("Il doit répondre « non » pour éviter l'équivoque.", "Un non serait faux dans tous les sens."),
      o("Il doit toujours attendre que le demandeur ait choisi un sens, même si la réponse ne change pas.", "On ne l'exige que dès qu'un doute apparaît et que la réponse en dépend."),
    ]),
    qcm("q26", 3, ["piege-prevoir", "probatoire"], "Que veut dire « piéger » au sens dialectique ?", [
      o("Se donner l'occasion de vérifier si l'autre demande ou répond comme l'exige l'examen commun.", "Le probateur ne fait rien à la place de l'interlocuteur : ni distinguer les sens, ni éclairer, ni montrer où il veut en venir.", true),
      o("Tromper l'autre sur la vérité de la thèse.", "Piéger n'est pas tromper : c'est éprouver."),
      o("Obtenir sa défaite à tout prix.", "Ce serait la visée de la chicane, non de la probation."),
      o("Éclairer ses questions pour qu'il réponde juste.", "C'est le contraire : l'épreuve suppose qu'on ne distingue ni n'enseigne."),
    ]),
    qcm("q27", 3, ["purge"], "Quel est l'ordre des quatre temps de la purge décrite dans le Sophiste ?", [
      o("Poser des demandes sur lesquelles l'interlocuteur croit parler utilement ; rassembler les opinions qui s'ensuivent ; montrer leur contradiction (même objet, même rapport, même point de vue) ; libération de l'orgueil, puis seulement instruction.", "C'est la succession décrite : on instruit après avoir purgé, comme le médecin évacue avant de nourrir.", true),
      o("Instruction ; demandes ; contradiction ; aveu d'ignorance.", "On n'instruit qu'après la libération de l'orgueil."),
      o("Contradiction ; instruction ; demandes ; rassemblement des opinions.", "On ne peut montrer une contradiction avant d'avoir rassemblé des opinions."),
      o("Rassemblement des opinions ; instruction ; demandes ; contradiction.", "On ne rassemble des opinions qu'après avoir posé des demandes."),
    ]),
    qcm("q28", 3, ["lectures"], "Selon quelle lecture le répondant a-t-il perdu lorsque le questionneur tire, par un raisonnement valide, la négation de la thèse, puisque c'est lui qui a concédé les prémisses ?", [
      o("La lecture adversariale (Brunschwig).", "Dans cette lecture, le jeu a un vainqueur et un vaincu ; Pelletier y voit un contresens.", true),
      o("La lecture de Pelletier en partenaires.", "Pour Pelletier, demandeur et répondeur gagnent ensemble que la position soit détruite ou confirmée, pourvu qu'ils aient usé de tout ce qui vaut pour la détruire."),
      o("Aucune : Aristote ne parle jamais de victoire.", "Le texte emploie bien un langage de joute et de victoire, ce que les tenants de la première lecture soulignent."),
      o("Les deux lectures s'accordent sur ce point.", "Elles divergent précisément ici."),
    ]),
    // Niveau 4
    {
      id: "q30",
      niveau: 4,
      notions: ["objection"],
      type: "syllogisme",
      syllogisme: felapton,
      pointDeVue: trad,
      demande: ["figure", "mode", "nom"],
      consigne: "Objection à « tout plaisir est un bien » : les plaisirs de l'intempérance ne sont pas un bien, et ce sont des plaisirs, donc quelque plaisir n'est pas un bien. Donne la figure, le mode et le nom du syllogisme (point de vue traditionnel).",
    },
    qcm("q31", 4, ["concessions"], "Le répondeur tient une position adoxale. Quelle exigence pèse sur les prémisses que le demandeur lui réclame ?", [
      o("Elles doivent être plus admises que la conclusion visée, qui est endoxale.", "On conclut le moins connu à partir du plus connu : partir de ce qui l'est moins n'avance à rien, même si c'est endoxal.", true),
      o("Elles peuvent être moins admises que la conclusion.", "Elles ne soutiendraient pas la conclusion."),
      o("Elles doivent être adoxales comme la position.", "Ce serait soutenir la position, non l'attaquer."),
      o("Elles n'ont pas besoin d'être admises.", "Une prémisse dialectique est admise, sinon elle n'oblige pas le répondeur."),
    ]),
    qcm("q32", 4, ["conseils", "clarte"], "Un demandeur veut montrer qu'une définition ne convient pas à toutes les espèces du défini. Que doit-il d'abord faire accorder ?", [
      o("Que le défini est univoque, c'est-à-dire n'a qu'un seul sens.", "Sinon le répondeur répondra que la définition porte sur l'un des sens, et l'objection tombera.", true),
      o("Que le défini est équivoque.", "C'est la précaution inverse, quand on veut rejeter la définition d'un sens en montrant qu'elle convient à tous."),
      o("Que la définition est vraie.", "Ce serait lui faire accorder ce qu'on veut attaquer."),
      o("Que la position initiale est adoxale.", "Cela n'a pas de rapport avec l'univocité du défini."),
    ]),
    qcm("q33", 4, ["situations", "probatoire"], "Deux interlocuteurs savent chacun qu'ils ignorent laquelle des deux contradictoires d'un problème est la meilleure, et la cherchent ensemble. Quelle situation de la carte est-ce ?", [
      o("L'investigation.", "Deux ignorants qui désirent chercher : aucun n'a à éprouver l'autre.", true),
      o("L'enseignement.", "Il n'y a pas de savant véritable pour enseigner."),
      o("La probation.", "Personne ne soupçonne l'autre d'être mal disposé."),
      o("La chicane.", "Aucun ne cherche la victoire apparente."),
    ]),
    qcm("q34", 4, ["objection", "resoudre"], "On demande « tout oiseau vole » ; le répondeur objecte l'autruche. Le cas visé par le demandeur est le moineau. Que fait le demandeur ?", [
      o("Il restreint la majeure aux oiseaux qui ne sont ni coureurs ni nageurs, et continue.", "L'objection ne touche qu'une sous-classe qui n'inclut pas le cas visé : on restreint l'universelle et l'argument se poursuit.", true),
      o("Il abandonne l'argument.", "Ce serait renoncer à une source valable d'attaque."),
      o("Il nie l'existence de l'autruche.", "L'objection est valable."),
      o("Il exige d'abord que le répondeur prouve la thèse contraire.", "Le contre-exemple suffit à bloquer l'universelle ; il n'y a pas de preuve contraire à fournir."),
    ]),
    qcm("q35", 4, ["piege-prevoir"], "Selon Pelletier, que fait l'éprouvé face aux tentatives d'épreuve du probateur ?", [
      o("Il anticipe toutes les conséquences de chacun de ses coups et le montre.", "C'est ce que « prévoir » veut dire : l'interlocuteur n'a alors aucune raison d'imaginer une prétention à anticiper l'issue de l'examen.", true),
      o("Il refuse toutes les demandes.", "Ce serait faire le difficile et confirmer le soupçon."),
      o("Il abandonne sa position dès la première question.", "Il n'a aucune raison de l'abandonner avant qu'elle soit attaquée avec succès."),
      o("Il attaque aussitôt la personne du demandeur.", "Ce n'est pas prévoir, et c'est confondre la thèse et la personne."),
    ]),
    qcm("q36", 4, ["dissimuler", "probatoire"], "Aristote admet-il la dissimulation de la conclusion ?", [
      o("Oui : elle est « à fin de dispute », mais on s'en sert nécessairement dès qu'on travaille avec un autre ; ce n'est pas une ruse sophistique en soi.", "C'est le sens de VIII 1, 155b26-28 : une précaution du dialogue réel.", true),
      o("Non : elle est interdite au dialecticien.", "Aristote la décrit en détail et la recommande dans la probation."),
      o("Oui : elle est le cœur de l'investigation entre deux ignorants sincères.", "Entre deux chercheurs sincères, on ne cache rien ; elle appartient à la probation."),
      o("Il n'en parle pas.", "Il y consacre une bonne part du livre VIII."),
    ]),
    // Niveau 5
    qcm("q37", 5, ["reproches"], "Un raisonnement conclut bien « quelque plaisir n'est pas un bien », mais sa seconde prémisse, « quelque plaisir est cause de grands maux », ne s'obtient que par un long détour de preuves que le répondeur refuse d'admettre. Quel reproche vise le mieux le raisonnement ?", [
      o("Ses propositions exigent un support extérieur trop lourd : c'est le cinquième reproche, appel à la correction.", "La conclusion est bien visée et le raisonnement est complet ; c'est l'appui dont ses prémisses ont besoin qui est excessif.", true),
      o("Il ne conclut rien.", "Il conclut ce qui était visé."),
      o("Il conclut autre chose que le propos.", "La conclusion est bien celle qu'on visait."),
      o("Il comporte du superflu.", "Aucune prémisse n'est inutile : le défaut tient à l'appui requis pour l'une d'elles."),
    ]),
    qcm("q38", 5, ["lectures", "roles"], "Berti lit « exiger raison » comme le fait du demandeur qui réclame une preuve de la thèse, et « rendre raison » comme le fait du répondeur qui justifie ce qu'il soutient. Que lui objecte Pelletier ?", [
      o("C'est l'inverse du texte : le répondeur exige une preuve de la contradictoire avant de lâcher sa position, et le demandeur obtient le logos en se faisant accorder ses propositions.", "Pelletier appuie sa lecture sur le vocabulaire d'Aristote et de Platon (l'un accorde, l'autre obtient).", true),
      o("Le texte confirme Berti.", "Pelletier le conteste expressément."),
      o("Le demandeur n'exige ni ne rend jamais de raison.", "Il en exige au sens de faire accorder des prémisses, mais pas au sens de Berti."),
      o("Les deux rôles sont interchangeables.", "Pour Pelletier, ce sont deux fonctions irréductibles, qu'une ou deux personnes remplissent."),
    ]),
    qcm("q39", 5, ["purge", "situations", "probatoire"], "Chez Platon, Socrate procède tantôt en accoucheur (avec Théétète), tantôt en purificateur (avec Alcibiade ou Euthyphron). À quelles situations de la carte correspondent ces deux méthodes ?", [
      o("L'accoucheur à l'investigation, le purificateur à la probation.", "Théétète souffre de ne pas savoir et cherche honnêtement ; Alcibiade et Euthyphron croient savoir : on les éprouve.", true),
      o("L'accoucheur à la probation, le purificateur à l'investigation.", "C'est l'inverse : la purge s'applique à qui croit savoir, donc à la probation."),
      o("Les deux à l'enseignement.", "Socrate ne démontre pas : il interroge."),
      o("L'accoucheur à la chicane, le purificateur à la sophistique.", "Socrate n'imite pas le sage et ne cherche pas la victoire apparente."),
    ]),
    qcm("q40", 5, ["lectures", "objection"], "Aristote définit l'objection comme une proposition (qui peut être particulière), mais dit qu'elle se produit dans des figures. Quelle solution Pelletier adopte-t-il ?", [
      o("Un énoncé employé comme partie d'un argument qui contredit en conclusion la proposition visée ; elle n'est pas elle-même le raisonnement.", "Ainsi le répondeur n'empiète pas sur le rôle du demandeur : il fournit la matière qui bloque une proposition universelle.", true),
      o("Un argument complet que le répondeur oppose à la position.", "Le répondeur ne bâtit pas d'attaque contre la position : il bloque une demande."),
      o("Un simple refus, sans énoncé.", "Une objection est un énoncé, immédiatement manifeste dans le cas le plus simple."),
      o("Seulement l'énoncé opposé, sans aucun lien avec un argument.", "Albert le Grand admet l'énoncé ou l'argument qui le prouve ; Pelletier la place comme partie d'un argument."),
    ]),
  ] as Exercice[],
};
