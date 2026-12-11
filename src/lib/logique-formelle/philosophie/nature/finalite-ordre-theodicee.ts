import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const finaliteOrdreTheodicee: Chapitre = {
  id: "finalite-ordre-theodicee",
  titre: "Finalité, ordre du monde et théodicée",
  resume:
    "La nature agit-elle en vue de quelque chose, et le monde est-il l'œuvre d'un dessein ? La cause finale d'Aristote et ses critiques (Bacon, Descartes, Spinoza, Kant), la fin d'un processus et le but, l'argument de l'ordre et du dessein (Platon, Thomas d'Aquin, Averroès, Paley, le dessein intelligent) avec les objections de Hume, de Kant et de Darwin, l'évolution et le finalisme, puis le problème du mal et les théodicées : Leibniz, Voltaire, al-Ghazālī et le « meilleur des mondes », Ibn Sīnā, la hiérarchie des êtres.",
  notions: [
    { id: "cause-finale", nom: "La cause finale chez Aristote et la finalité immanente" },
    { id: "critiques-finalisme", nom: "Les critiques de la finalité : Bacon, Descartes, Spinoza, Kant" },
    { id: "vocabulaire", nom: "Vocabulaire : finalité, téléologie, téléonomie, orthogenèse, taʿlīl" },
    { id: "fin-physique", nom: "Fin d'un processus, équilibre, moindre action : ce qui n'est pas un but" },
    { id: "dessein", nom: "L'argument de l'ordre et du dessein : formes, histoire, ʿināya et ikhtirāʿ" },
    { id: "objections", nom: "Les objections à l'argument du dessein : Hume, Kant, Darwin" },
    { id: "evolution", nom: "Évolution, fixisme, transformisme et finalisme" },
    { id: "probleme-mal", nom: "Le problème du mal : formes logique et probabiliste, grandes réponses" },
    { id: "mal-naturel", nom: "Le mal naturel : Lisbonne, la douleur animale, le sens du monde" },
    { id: "theodicees", nom: "Les théodicées : Leibniz, Voltaire, Rousseau, Kant" },
    { id: "ghazali-sina", nom: "Al-Ghazālī, Ibn Sīnā et le meilleur des mondes dans la tradition islamique" },
    { id: "plenitude", nom: "Hiérarchie des êtres, chaîne et principe de plénitude" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "cause-finale",
      titre: "La cause finale : Aristote, ses critiques, son vocabulaire",
      blocs: [
        {
          b: "p",
          t: "Quand on demande « pourquoi ? », on peut répondre par ce qui précède (le feu a mis le feu au toit) ou par ce qui est visé (on a chauffé pour cuire le pain). La philosophie de la nature se demande si la seconde réponse a un sens **dans la nature elle-même** : les dents sont-elles faites pour mâcher, l'œil pour voir, la pluie pour faire pousser le blé ? Deux questions distinctes se mêlent presque toujours, et ce chapitre les sépare. La première est celle de la **finalité** : y a-t-il, dans les êtres naturels, des fins ? La seconde est celle du **dessein** : si oui, ces fins viennent-elles d'un auteur intelligent ? On va de l'une à l'autre, puis aux difficultés que le monde oppose à l'idée d'un auteur sage : le mal, l'évolution, la hiérarchie des êtres.",
        },
        {
          b: "def",
          titre: "cause finale",
          t: "La **cause finale** (en grec *to hou heneka*, « ce en vue de quoi ») est, chez Aristote, la fin pour laquelle une chose est faite ou devient ce qu'elle est : la santé est la cause finale de la promenade du malade, la vue celle de l'œil. C'est la quatrième des causes de la *Physique* (II, 3) ; la liste complète des quatre causes se trouve dans « Causalité naturelle et divine, occasionnalisme » et dans « Introduction à la métaphysique et son histoire ». Le débat sur la cause finale des **actes divins** est étudié dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        { b: "h", t: "Aristote : la nature agit en vue de quelque chose" },
        {
          b: "p",
          t: "Dans la *Physique* (II, 8), Aristote doit répondre à une objection. La pluie tombe par nécessité (la vapeur refroidit et retombe), et non pour faire pousser le blé : si le blé pourrit sur l'aire, ce n'est pas pour que la pluie soit en vain. Pourquoi n'en irait-il pas de même des dents, dont les incisives poussent tranchantes « par hasard » et les molaires larges ? Empédocle avait déjà imaginé que les êtres se sont d'abord formés au hasard, que certaines combinaisons se sont trouvées viables et se sont conservées, et que les autres ont péri. Aristote répond par un raisonnement que l'on peut reconstruire ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Ce qui arrive toujours ou le plus souvent de la même façon n'est pas dû au hasard.",
            "Les processus naturels (les feuilles qui abritent le fruit, la formation des dents, le nid de l'hirondelle, la toile de l'araignée) arrivent toujours ou le plus souvent de la même façon.",
            "Donc ils ne sont pas dus au hasard.",
            "Ce qui n'est ni dû au hasard ni purement accidentel est en vue de quelque chose.",
            "Donc la nature agit en vue de quelque chose.",
          ],
        },
        {
          b: "p",
          t: "Aristote ajoute deux remarques. La première : l'art imite la nature, et l'on y reconnaît la finalité sans peine ; si l'art de bâtir un navire était dans le bois, il ferait par nature ce qu'il fait par art. La seconde, capitale : il est absurde de croire qu'il n'y a pas de fin sous prétexte qu'on ne voit pas l'agent délibérer (*Physique*, II, 8, 199b). La finalité aristotélicienne est donc **immanente** : elle est dans la nature des êtres, comme leur tendance à devenir ce qu'ils sont, et elle ne suppose ni plan ni artisan.",
        },
        {
          b: "piege",
          titre: "Finalité et dessein : deux choses",
          t: "Qui dit « les yeux sont faits pour voir » ne dit pas encore « quelqu'un les a faits pour voir ». Chez Aristote, la nature a des fins sans avoir d'auteur qui les conçoive : le premier moteur meut comme objet d'amour et ne crée pas (voir « Du cosmos médiéval à Newton et Leibniz »). L'argument du dessein ajoute un pas, de la fin à l'intention, et c'est ce pas qu'il faut examiner (section « L'argument de l'ordre et du dessein »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon (428/427-348/347 av. J.-C.)", t: "Dans le *Phédon* (97b-99d), Socrate reproche à Anaxagore d'avoir invoqué l'Intellect puis de n'expliquer que par l'air et l'eau : expliquer, c'est montrer que c'est le meilleur. Dans le *Timée*, le démiurge façonne le monde, vivant et ordonné, en regardant un modèle éternel et en voulant le meilleur. Finalité **transcendante**, liée à une intelligence." },
            { titre: "Aristote (384-322 av. J.-C.)", t: "Finalité **immanente** à la nature (*Physique*, II, 8) ; fin et forme tendent à se confondre. Il n'y a pas de plan divin du monde." },
            { titre: "Les stoïciens", t: "Une Providence (*pronoia*) gouverne le monde ; tout y est fait pour les êtres raisonnables, dieux et hommes. Chez Cicéron (*De la nature des dieux*, II, mis dans la bouche du stoïcien Balbus), l'ordre du ciel est comparé à une sphère mécanique de Posidonius : on n'y voit pas un hasard." },
            { titre: "Épicure et Lucrèce", t: "Le monde est le résultat de rencontres d'atomes, sans dessein ; l'adaptation des organes est postérieure à leur existence (*De la nature*, IV, sur l'usage des membres). Voir « L'espace : une problématique, de la Grèce à Lucrèce »." },
          ],
        },
        { b: "h", t: "Les critiques modernes de la finalité" },
        {
          b: "p",
          t: "La science du XVIIe siècle chasse les fins de ses explications physiques. Ce qui se passe n'est plus expliqué par ce qui est visé, mais par des mouvements de matière réglés par des lois. Quatre grandes critiques se distinguent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Francis Bacon (1561-1626)", t: "Dans *De la dignité et de l'accroissement des sciences* (1623), il juge la recherche des causes finales stérile en physique : comme des vierges consacrées à Dieu, elles n'engendrent rien. Elle a sa place en métaphysique, non en physique." },
            { titre: "René Descartes (1596-1650)", t: "Dans la quatrième *Méditation* (1641) et les *Principes* (I, 28), il se refuse à chercher les fins de Dieu : elles dépassent l'esprit fini ; ce serait une témérité. La physique cartésienne explique par figure et mouvement." },
            { titre: "Baruch Spinoza (1632-1677)", t: "L'Appendice du livre I de l'*Éthique* (1677) soutient que les hommes, ayant conscience de leurs désirs et ignorant les causes, croient que tout est fait pour leur usage et que Dieu a tout ordonné pour eux. Le finalisme serait une **illusion anthropocentrique**. Il ajoute que, si Dieu agissait pour une fin, il désirerait ce dont il est privé, ce qui ruinerait sa perfection : l'objection se retrouve chez al-Ījī et Rāzī (voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »)." },
            { titre: "Emmanuel Kant (1724-1804)", t: "Dans la *Critique de la faculté de juger* (1790, §§ 61-68), nous ne pouvons comprendre un organisme (où chaque partie est à la fois fin et moyen de l'autre) qu'en le jugeant **comme si** il était fait en vue d'une fin : c'est un principe **régulateur**, une maxime de la recherche, non une connaissance de la nature en soi. Il ajoute (§ 75) qu'il n'y aura jamais de Newton du brin d'herbe : le mécanisme ne suffit pas à rendre l'organisme intelligible à notre entendement." },
          ],
        },
        {
          b: "def",
          titre: "finalité interne et finalité externe",
          t: "Kant distingue la finalité **externe** (une chose sert à une autre : la pluie sert au blé, le blé à l'homme) de la finalité **interne** (un être est organisé de sorte que ses parties existent les unes par les autres et pour le tout). La première est celle que Spinoza raille ; la seconde est celle que Kant juge indispensable pour penser le vivant.",
        },
        {
          b: "rem",
          titre: "« Finalité sans fin »",
          t: "Cette expression de Kant appartient au **jugement de goût** (*Critique de la faculté de juger*, §§ 10-17) : un objet beau semble ordonné à une fin sans qu'on puisse lui en assigner une. Elle ne décrit pas la finalité du vivant, que Kant traite dans la seconde partie de l'ouvrage. Les lexiques qui la citent à propos de la cause finale la déplacent.",
        },
        { b: "h", t: "Le vocabulaire de la finalité" },
        {
          b: "cartes",
          items: [
            { titre: "Finalité, finalisme", t: "La **finalité** est le caractère de ce qui est ordonné à une fin ; le **finalisme** est la doctrine selon laquelle le monde ou les êtres naturels sont orientés vers des fins. Il s'oppose au **mécanisme**, qui explique par les seules causes efficientes. Jean Alphonse, dans son *Vocabulaire de métaphysique moderne* (2004), définit le finalisme comme un perfectionnement indépassable des parties dans le tout, nécessaire. Cette définition identifie la finalité à une nécessité (« ne pas pouvoir ne pas exister ») : or on peut tenir une finalité de fait, contingente, sans nécessité de droit (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »)." },
            { titre: "Téléologie", t: "Terme forgé par Christian Wolff dans sa *Philosophia rationalis sive logica* (1728) : l'étude des fins. Le sens s'est étendu à tout discours expliquant par des fins." },
            { titre: "Téléonomie", t: "Finalité **apparente** sans intention : un être vivant est organisé comme s'il visait un but, parce que la sélection a conservé ce qui réussissait. Le mot est introduit par Colin Pittendrigh (1958) et popularisé par Jacques Monod (*Le Hasard et la Nécessité*, 1970), pour qui les êtres vivants sont des objets « doués d'un projet » sans que ce projet soit intentionnel." },
            { titre: "Taʿlīl, ʿilla, gharaḍ", t: "En kalām, le **taʿlīl** (*taʿlīl afʿāl Allāh*) est l'explication des actes divins par une cause finale. La **ʿilla** a deux sens : en kalām, une cause qui nécessite ou incite ; en uṣūl al-fiqh, le motif d'un jugement juridique. Le **gharaḍ** est le but, ce dont l'existence est préférable, pour l'agent, à l'inexistence." },
            { titre: "Eschatologie", t: "Du grec *eschaton*, « dernier » : la doctrine des fins dernières (mort, jugement, résurrection). En islam : *maʿād*, *āʾkhira*. Chez Alphonse, le mot désigne la réflexion sur l'épuisement du « potentialisé » : usage propre à l'auteur." },
          ],
        },
        { b: "h", t: "Les fins dans l'agir divin : l'enjeu, sans le débat" },
        {
          b: "p",
          t: "Le kalām a mené sur la finalité une discussion qui n'est pas celle de la physique : Dieu agit-il **en vue** d'un but ? Pour les muʿtazilites, Dieu agit pour des buts éthiques, et c'est le *ḥusn* de l'acte qui motive. Pour les ashʿarites, la valeur suit l'acte de Dieu et non l'inverse : une action est bonne parce que Dieu la fait. Taftāzānī (*Sharḥ al-Maqāṣid*) note que, chez eux, la finalité est subordonnée au *ḥusn* et au *qubḥ*. Les arguments d'al-Ījī (*Mawāqif*) contre la finalité divine, tirés de la perfection, de l'omnipotence et de la frivolité (*ʿabath*), sont étudiés dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » ; on ne les redit pas.",
        },
        {
          b: "p",
          t: "Deux éléments touchent plus directement la nature. Le premier : à la question « qu'est-ce qui fait pencher l'acte vers l'existence, en l'absence de but ? », al-Ījī répond que c'est la **volonté** (*irāda*), spécificateur ultime, qui n'a besoin d'aucun motif extérieur : Dieu est un agent volontaire (*mukhtār*). Le second : l'exemple de l'herbe et de la pluie. L'herbe a pour condition la pluie ; si la pluie était faite *pour* l'herbe, elle aurait elle-même un but antérieur, et ainsi de suite : la chaîne des moyens et des fins remonte vers l'arrière. C'est l'argument, tiré de la nature, pour refuser une finalité qui mettrait des créatures au service d'autres créatures dans l'ordre de l'intention divine.",
        },
        {
          b: "retenir",
          t: [
            "Aristote : la nature agit en vue de quelque chose, parce que ce qui arrive toujours ou le plus souvent n'est pas dû au hasard ; cette finalité est immanente, sans artisan.",
            "Finalité (des êtres naturels) et dessein (une intention qui les a ordonnés) sont deux thèses distinctes.",
            "Bacon, Descartes, Spinoza et Kant écartent la cause finale de la physique, ou la réduisent à une maxime régulatrice.",
            "Téléologie (Wolff, 1728), téléonomie (Pittendrigh, 1958 ; Monod, 1970) : ne pas confondre.",
            "Le débat sur les buts de l'acte divin (taʿlīl, gharaḍ) a son chapitre propre en morale.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "fin-physique",
      titre: "Fin d'un processus, équilibre et moindre action",
      blocs: [
        {
          b: "p",
          t: "On parle volontiers de « fin » en physique : l'eau tend à son niveau, la bille à rouler au creux du bol, un système à son état d'équilibre. Ce sont des **fins de processus**. Sont-elles des causes finales au sens d'Aristote ? Un cours de géographie (H. Regnauld, cours de master d'épistémologie de l'espace) prend l'exemple de Léonard de Vinci pour le soutenir. L'exemple est instructif, parce qu'il montre ce qu'une cause finale n'est pas.",
        },
        { b: "h", t: "Léonard de Vinci : le fleuve, la mer et la montagne" },
        {
          b: "p",
          t: "Léonard de Vinci (1452-1519), observant le Pô, le Nil et la Méditerranée, raisonne sur le bilan des sédiments. Les fleuves chargent la mer d'alluvions ; l'eau ainsi déplacée sort de la Méditerranée vers l'Atlantique ; le bassin versant s'allège et s'élève, le bassin marin s'alourdit et s'enfonce ; le centre de gravité de la Terre se déplace. Voici l'argument, reconstruit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'érosion enlève de la matière aux terres émergées.",
            "Cette matière s'accumule dans la mer, qui s'alourdit.",
            "Un corps qui s'allège s'éloigne du centre (il tend à monter) ; un corps qui s'alourdit s'en rapproche.",
            "Donc l'érosion s'accompagne d'une remontée du continent, et d'un enfoncement du fond marin.",
          ],
        },
        {
          b: "p",
          t: "Cette intuition annonce l'**isostasie** : la croûte terrestre, plus légère, flotte sur le manteau plus dense, et quand on lui retire une charge, elle remonte. Il faut cependant corriger une formule trompeuse du cours, selon laquelle « plus on érode une montagne, plus elle gagne en altitude ». L'érosion **abaisse** le relief ; la remontée isostatique ne compense qu'une partie de la tranche enlevée, environ quatre cinquièmes selon la densité, et seul l'effet de rebond est exact.",
        },
        {
          b: "ex",
          titre: "Un rebond, pas une montée",
          t: "Si l'on enlève par érosion mille mètres de roche à une chaîne, la croûte remonte d'environ huit cents mètres (le rapport de densité de la croûte et du manteau étant proche de quatre cinquièmes) : la chaîne perd en tout environ deux cents mètres d'altitude. La remontée est réelle, partielle et jamais complète.",
        },
        { b: "h", t: "Une finalité physique ?" },
        {
          b: "p",
          t: "L'auteur du cours lit dans cette doctrine une **cause finale physique** : la Terre tendrait à devenir une sphère lisse, et cette fin s'explique par un mécanisme physique, ce qui sépare finalité et divinité. La lecture est forcée. Un état d'équilibre vers lequel tend un système n'est pas une cause finale au sens d'Aristote, car il n'est visé par personne et n'explique rien de plus que les forces qui y conduisent. Trois choses se distinguent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La fin d'un processus", t: "L'état où le processus s'arrête : l'équilibre hydrostatique, la bille au fond du bol. Les lois de la physique l'expliquent sans rien viser." },
            { titre: "La fonction", t: "Ce à quoi un organe ou un dispositif *sert* : le cœur pompe le sang. La biologie lui donne un sens par l'histoire sélective de l'organe (voir « Évolution, finalité et progrès »)." },
            { titre: "Le but intentionnel", t: "Ce que se représente un agent et qu'il cherche à produire : l'architecte, le marchand. Seul ce troisième sens fait de la fin une cause (voir « La théorie de l'action humaine de Rāzī »)." },
          ],
        },
        {
          b: "piege",
          titre: "Du « tend vers » au « vise »",
          t: "« Le système tend vers l'équilibre » décrit une loi. « Le système vise l'équilibre » lui attribue une intention. Passer du premier au second fait croire qu'on a trouvé une cause finale là où l'on a une régularité. Dans l'argument du dessein, c'est exactement la confusion à éviter : montrer qu'un état d'équilibre est la fin d'un processus ne montre pas qu'il y a un dessein (voir « L'argument de l'ordre et du dessein »).",
        },
        { b: "h", t: "La transmission de la force et l'impetus" },
        {
          b: "p",
          t: "Dans ses carnets, Léonard développe aussi une théorie des **ondes** : le courant d'un fleuve serait fait du choc des ondes réfléchies qui sautent hors de l'eau, retombent et érodent les rives et le fond ; l'onde transmet la force d'un milieu à l'autre, comme l'impulsion de la boule de billard, séparable du corps qui l'a engendrée. Le lit du fleuve, modifié par les sédiments, rétroagit à son tour sur le courant. On résume : (1) l'eau érode par choc ; (2) la force se transmet d'un corps à l'autre ; (3) la forme du lit agit sur le courant. L'auteur du cours rapproche cette « onde » du magnétisme et de la gravité de Newton : rapprochement très libre, car Léonard ne formule ni vecteur ni loi de gravitation. La notion d'impulsion séparable est plutôt voisine de l'*impetus* de Buridan (voir « Du cosmos médiéval à Newton et Leibniz »). Il faut la lire sans anachronisme.",
        },
        { b: "h", t: "Le principe de moindre action" },
        {
          b: "def",
          titre: "principe de moindre action",
          t: "Pierre Louis Moreau de Maupertuis (1698-1759) le présente en 1744 : dans les changements de la nature, la quantité d'« action » (produit de la masse, de la vitesse et du chemin) est la plus petite possible. Leonhard Euler (1707-1783) en donne une forme rigoureuse la même année, puis Lagrange (*Mécanique analytique*, 1788) et Hamilton (1834-1835). Sous la forme moderne : la trajectoire réellement suivie rend **stationnaire** l'action, intégrale du lagrangien (énergie cinétique moins énergie potentielle) sur le temps. Stationnaire ne veut pas dire minimale : c'est tantôt un minimum, tantôt un autre type d'extremum.",
        },
        {
          b: "p",
          t: "Maupertuis y voyait la preuve d'une économie sage de la nature, donc d'un Créateur ; Euler pensait que rien ne se fait dans le monde sans qu'une règle de maximum ou de minimum y apparaisse. Mais la physique moderne dérive les mêmes équations (d'Euler et de Lagrange) d'une loi **locale** qui n'exige aucune fin visée. Le principe donne l'impression d'une téléologie parce qu'il présente la trajectoire comme le résultat d'une comparaison avec toutes les trajectoires possibles ; il n'y a pas de volonté qualitative qui choisirait la meilleure. Jean Alphonse fait de cette « économie de moyens » la fonction **qualificationnelle** qui soumet le réalisé au principe de moindre action : c'est une glose de l'auteur, non un fait de physique.",
        },
        {
          b: "rem",
          titre: "Un résultat contre-entropique, pourtant possible",
          t: "L'auteur ajoute qu'un résultat contre-entropique peut apparaître au hasard, avec une probabilité extrêmement faible. C'est exact : selon le théorème de récurrence de Poincaré (1890), un système isolé fini revient, au bout d'un temps énorme, arbitrairement près de son état initial. Le deuxième principe de la thermodynamique est un énoncé statistique et non une impossibilité absolue ; il ne suffit pas à établir qu'un dessein est nécessaire pour toute organisation locale.",
        },
        { b: "h", t: "La gravité, rôle de Dieu ?" },
        {
          b: "p",
          t: "Le cours affirme que « l'espace est ce qui manifeste la pesanteur », et que la gravité joue pour la finalité physique le rôle que Dieu joue pour la finalité spirituelle. C'est une analogie hasardeuse : la gravité est une loi, décrite par Newton puis par Einstein, et elle ne vise rien. On ne garde de l'analogie que la question qu'elle ouvre : ce qui, dans la nature, tient lieu de raison d'être de l'ordre observé. C'est, sous une autre forme, l'enjeu de la section suivante.",
        },
        { b: "h", t: "L'avenir ordonne-t-il le présent ? (proholisme)" },
        {
          b: "p",
          t: "Jean Alphonse nomme **proholisme** la préséance de l'accomplissement sur l'actuel : le but précède et ordonne les moyens, comme complément de la causalité efficiente (antécédent vers conséquent). On le rapproche de la cause finale d'Aristote. La difficulté classique est que l'effet à venir ne peut pas agir sur sa cause passée. La réponse de la tradition (reprise par Ibn Sīnā et par Rāzī, voir « La théorie de l'action humaine de Rāzī ») est que ce n'est pas le but futur qui agit, mais **sa représentation** présente, qui fait naître l'inclination. Dans la nature sans esprit, le « but » est alors la fonction ou l'équilibre, non une visée.",
        },
        {
          b: "retenir",
          t: [
            "L'érosion s'accompagne d'une remontée isostatique partielle (environ quatre cinquièmes de la charge enlevée), jamais complète : la formule « plus on érode, plus la montagne monte » est fausse.",
            "Un état d'équilibre est la fin d'un processus, non un but visé : « tend vers » n'est pas « vise ».",
            "Le principe de moindre action rend l'action stationnaire (non toujours minimale) ; Maupertuis en tirait un argument théologique que la physique moderne n'exige pas.",
            "Le but futur n'agit pas ; sa représentation agit.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "dessein",
      titre: "L'argument de l'ordre et du dessein",
      blocs: [
        {
          b: "p",
          t: "Si le monde présente de l'ordre, des adaptations, des moyens ajustés à des fins, ne faut-il pas conclure qu'il a un auteur intelligent ? Cette inférence porte plusieurs noms : **argument du dessein** (*design argument*), **preuve physico-théologique** (Kant), **argument téléologique**. En kalām et en falsafa, on parle de **dalīl al-ʿināya** (preuve par la providence, ou par la sollicitude) et de **dalīl al-ikhtirāʿ** (preuve par l'invention). C'est l'un des arguments les plus anciens et les plus populaires en faveur de l'existence de Dieu. Il mérite donc d'être reconstruit avec précision, puis mis à l'épreuve de ses objections sérieuses (section suivante).",
        },
        { b: "h", t: "Une histoire en six étapes" },
        {
          b: "cartes",
          items: [
            { titre: "Platon, *Lois* X (888-899)", t: "L'Athénien combat ceux qui disent que tout vient de la nature, du hasard ou de l'art, et soutient que l'âme, source du mouvement, est antérieure au corps : l'ordre du ciel manifeste une intelligence." },
            { titre: "Stoïciens, Cicéron", t: "L'ordre du ciel et la finesse des organes montrent une Providence ; la sphère de Posidonius sert de comparaison (*De la nature des dieux*, II)." },
            { titre: "Thomas d'Aquin (1225-1274)", t: "Cinquième voie (*Somme théologique*, I, q. 2, a. 3) : des êtres sans connaissance, comme les corps naturels, agissent en vue d'une fin, comme la flèche tirée par l'archer ; donc un être intelligent les dirige vers leur fin." },
            { titre: "Averroès (Ibn Rushd, 1126-1198)", t: "Dans le *Kitāb al-kashf ʿan manāhij al-adilla* (XIIe siècle), il présente la providence et l'invention comme les deux voies que suit le Coran, accessibles au plus grand nombre, à la différence des preuves des théologiens par le ḥudūth (voir « Création du monde : ḥudūth et qidam »)." },
            { titre: "William Paley (1743-1805)", t: "*Natural Theology* (1802) : celui qui trouve une montre sur la lande en conclut un horloger ; l'œil, plus complexe encore, suppose un concepteur plus grand." },
            { titre: "Le dessein intelligent (années 1990)", t: "Mouvement américain (Phillip Johnson, *Darwin on Trial*, 1991 ; Michael Behe, *Darwin's Black Box*, 1996 ; William Dembski, *The Design Inference*, 1998) qui soutient que la complexité de certaines structures vivantes révèle un concepteur." },
          ],
        },
        { b: "h", t: "Platon : un argument par exclusion" },
        {
          b: "p",
          t: "Dans les *Lois* (X, 888-890), l'Athénien rapporte la thèse de ses adversaires : tout vient de la nature, du hasard ou de l'art, et les êtres les plus grands viennent des deux premiers. Contre cette thèse, il en déduit le dessein par élimination. Voici la forme logique de l'argument, dont la validité ne dit rien de la vérité des prémisses.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ (q ∨ r)", "¬p", "¬q"],
          conclusion: "r",
          legende: "Dessein par exclusion. $p$ : l'ordre du monde est dû au hasard. $q$ : il est dû à une nécessité aveugle de la nature. $r$ : il est dû à un art, c'est-à-dire à une intelligence. La forme est celle d'un syllogisme disjonctif, valide ; toute la force se joue dans la première prémisse (il n'y a que ces trois possibilités) et dans les deux exclusions.",
        },
        {
          b: "p",
          t: "On voit tout de suite où porter l'objection : la disjonction est-elle exhaustive ? Une quatrième explication (la sélection naturelle, une dynamique d'auto-organisation) est-elle possible ? C'est précisément ce que Hume (l'hypothèse épicurienne) puis Darwin soutiendront.",
        },
        { b: "h", t: "Trois formes de l'argument" },
        {
          b: "p",
          t: "Dans l'histoire, on rencontre trois reconstructions de l'inférence, plus ou moins fortes. Il vaut mieux les séparer, car les objections ne les atteignent pas toutes de la même façon.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Forme analogique (Paley)", t: "(1) Les artefacts complexes, adaptés à une fonction (la montre), ont un concepteur. (2) Les organismes (l'œil) ressemblent à ces artefacts, en plus parfait. (3) Donc, par analogie, les organismes ont un concepteur, d'autant plus puissant et plus savant." },
            { titre: "Forme abductive", t: "(1) Il y a de l'ordre et de l'adaptation. (2) Les explications possibles sont le hasard, la nécessité naturelle et le dessein. (3) Le dessein est la **meilleure explication** : il rend l'ordre attendu, alors que le hasard le rend improbable. (4) Donc le dessein." },
            { titre: "Forme probabiliste (dessein intelligent)", t: "(1) Le monde et le vivant sont d'une grande complexité. (2) Cette complexité est trop improbable pour résulter du seul hasard. (3) Donc une intentionnalité a guidé le monde, et la meilleure explication n'est pas strictement naturelle (une instance métaphysique créatrice)." },
          ],
        },
        {
          b: "rem",
          titre: "Une version plus générale : « un effet attendu suppose une intention »",
          t: "Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) la formule ainsi : (1) il existe des effets attendus (de la finalité) dans la nature ; (2) un effet attendu suppose une intention ; (3) donc il y a une intention préalable, hors de l'instance qui l'accomplit : un dessein. Les « preuves téléologiques » reposent sur l'aperception d'une finalité, c'est-à-dire d'un effet attendu. La prémisse (2) est la fragile : la **téléonomie** de Monod montre qu'un effet attendu, au sens d'une organisation adaptée, peut résulter d'un processus de sélection sans intention (voir la section suivante).",
        },
        { b: "h", t: "Les deux voies d'Averroès : ʿināya et ikhtirāʿ" },
        {
          b: "p",
          t: "Averroès soutient que le Coran invite les hommes à considérer deux sortes de signes. Le premier est l'**ʿināya**, la sollicitude : le monde est ordonné de sorte que tout convient à l'existence de l'homme et du vivant (la nuit et le jour, le soleil et la lune, les saisons, les plantes, les animaux). Le second est l'**ikhtirāʿ**, l'invention : on y voit que des êtres vivants et sentants viennent de l'inanimé, ce que nul homme ne peut faire, et que le monde est à notre service.",
        },
        {
          b: "p",
          t: "« Lui qui a créé sept cieux superposés. Tu ne vois dans la création du Tout-Miséricordieux aucune disproportion. Regarde encore : y vois-tu quelque faille ? Puis regarde encore, à deux reprises : ton regard te reviendra humilié et épuisé. » (Coran 67:3-4 ; texte arabe dans « Expérimentation, réductionnisme, systèmes et métascience »)",
        },
        {
          b: "p",
          t: "أَلَمْ نَجْعَلِ ٱلْأَرْضَ مِهَٰدًا وَٱلْجِبَالَ أَوْتَادًا (78:6-7) : « N'avons-Nous pas fait de la terre un lit et des montagnes des piquets ? »",
        },
        {
          b: "p",
          t: "يَٰٓأَيُّهَا ٱلنَّاسُ ضُرِبَ مَثَلٌ فَٱسْتَمِعُوا۟ لَهُۥٓ إِنَّ ٱلَّذِينَ تَدْعُونَ مِن دُونِ ٱللَّهِ لَن يَخْلُقُوا۟ ذُبَابًا وَلَوِ ٱجْتَمَعُوا۟ لَهُۥ وَإِن يَسْلُبْهُمُ ٱلذُّبَابُ شَيْـًٔا لَّا يَسْتَنقِذُوهُ مِنْهُ ضَعُفَ ٱلطَّالِبُ وَٱلْمَطْلُوبُ (22:73) : « Ô gens ! Une parabole est proposée : écoutez-la. Ceux que vous invoquez en dehors de Dieu ne créeront jamais une mouche, même s'ils s'unissaient pour cela ; et si la mouche leur enlève quelque chose, ils ne pourront le lui reprendre. Faibles sont le demandeur et le demandé. »",
        },
        {
          b: "p",
          t: "« Ceux qui invoquent Dieu debout, assis, couchés sur le côté, et qui méditent sur la création des cieux et de la terre : “Notre Seigneur, Tu n'as pas créé cela en vain. Gloire à Toi ! Garde-nous du châtiment du Feu.” » (Coran 3:191 ; texte arabe dans « Attention, mémoire, apprentissage et états de conscience »)",
        },
        {
          b: "def",
          titre: "dalīl al-ʿināya et dalīl al-ikhtirāʿ",
          t: [
            "Le **dalīl al-ʿināya** va de la convenance du monde à l'existence de l'homme et du vivant à l'existence d'un agent qui l'a voulue : la correspondance est trop constante pour être accidentelle. Le **dalīl al-ikhtirāʿ** va de l'existence de la vie, de la sensation, de la raison, produites à partir de ce qui en est dépourvu, à un inventeur (*mukhtariʿ*) qui l'a fait être.",
            "Il ne faut pas confondre cette *ʿināya* d'Averroès, qui est un argument pour l'existence de Dieu, avec l'*ʿināya* d'Ibn Sīnā (*Shifāʾ*, *Ilāhiyyāt*, IX, 6), qui désigne la connaissance qu'a Dieu du meilleur ordre possible du tout, source de l'émanation de cet ordre : c'est une doctrine de la providence, non une preuve.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Les deux voies d'Averroès ne sont pas des arguments d'ignorance : elles ne cherchent pas un trou dans les explications naturelles pour y placer Dieu, mais regardent **l'ordre dans son ensemble** (la convenance de la terre, de l'eau, de la lumière, des corps vivants) comme un signe (*āya*). Le Coran y invite : réfléchir (*tafakkur*) à la création (3:191), constater l'absence de disproportion (67:3-4). La force de l'argument dépend de cette différence. Un dessein inféré d'un défaut apparent de l'explication naturelle s'affaiblit chaque fois que la science comble le défaut ; un dessein cherché dans l'existence même d'un monde ordonné, intelligible et propice à la vie ne dépend pas d'une lacune particulière. Cela ne dispense pas de répondre aux objections sérieuses (hasard, sélection, multivers), qu'on lit dans la section suivante et, pour le réglage fin, dans « Faillibilisme et histoire des réfutations ».",
        },
        { b: "h", t: "Le dessein intelligent contemporain" },
        {
          b: "p",
          t: "Le mouvement américain du **dessein intelligent** (*Intelligent Design*) donne à l'argument une forme probabiliste et biologique. Michael Behe parle de **complexité irréductible** : certains systèmes (le flagelle bactérien) cesseraient de fonctionner si l'on retirait l'une de leurs pièces, et ne pourraient donc pas s'être formés par petites étapes successives. William Dembski parle de **complexité spécifiée** : une configuration très improbable et conforme à un schéma indépendant (comme un message) signale une cause intelligente. Le mouvement ne se prononce pas sur l'identité du concepteur.",
        },
        {
          b: "p",
          t: "Les objections sont de deux ordres. Scientifique : des biologistes (Kenneth Miller, Allen Orr) montrent que des systèmes dits irréductibles ont des précurseurs fonctionnels et que des pièces peuvent changer de fonction (exaptation). Épistémique : l'argument infère un dessein de l'**échec supposé** des explications naturelles, c'est-à-dire d'une ignorance, ce qui est un argument du « Dieu des lacunes » ; et rien ne prouve, disent les critiques, que la science puisse se prononcer sur la finalité. Les procès américains sur le créationnisme et le dessein intelligent (Arkansas, 1982 ; Dover, 2005) sont exposés dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ». Pour l'apologète, il faut signaler que l'argument probabiliste est contesté, et qu'il est plus faible que les voies d'Averroès, qui portent sur l'ordre en général.",
        },
        {
          b: "retenir",
          t: [
            "L'argument du dessein existe sous trois formes : analogique (Paley), abductive (meilleure explication), probabiliste (dessein intelligent).",
            "Platon : dessein par exclusion (hasard, nature, art). Thomas d'Aquin : cinquième voie, la flèche et l'archer. Averroès : ʿināya et ikhtirāʿ. Paley : la montre (1802).",
            "L'ʿināya d'Averroès (argument) n'est pas l'ʿināya d'Ibn Sīnā (connaissance divine du meilleur ordre).",
            "La force de l'argument est plus grande si elle porte sur l'ordre d'ensemble que sur une lacune particulière des explications naturelles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "objections-dessein",
      titre: "Hume, Kant, Darwin : les objections et les réponses",
      blocs: [
        {
          b: "p",
          t: "L'argument du dessein est celui qui a reçu les objections les plus précises. On les range en trois familles : celles de Hume sur la **forme** de l'inférence, celle de Kant sur sa **portée**, celle de Darwin sur sa **prémisse empirique**. Chacune a ses réponses ; aucune ne tue l'argument sous toutes ses formes, aucune n'est négligeable.",
        },
        { b: "h", t: "Hume : les *Dialogues sur la religion naturelle* (1779)" },
        {
          b: "p",
          t: "David Hume (1711-1776) écrit les *Dialogues* au milieu du siècle et les fait publier après sa mort (1779). Trois personnages : Cléanthe défend l'argument du dessein par analogie ; Philon, sceptique, l'attaque ; Déméa, orthodoxe, préfère un Dieu incompréhensible. L'interprétation de la pensée de Hume lui-même reste débattue : Philon concède, au terme de l'ouvrage, que la cause de l'ordre ressemble « de loin » à l'intelligence humaine. Les objections de Philon sont cependant, aujourd'hui encore, la référence.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Une analogie faible (II)", t: "Le monde ressemble à une machine, mais aussi à un animal, à un végétal ; les ressemblances sont bien plus lointaines que celle entre deux maisons. Plus l'analogie est lâche, plus la conclusion est incertaine." },
            { titre: "2. Un univers unique (II)", t: "On n'infère une cause que si l'on a vu des causes et des effets du même genre en conjonction constante. Nous n'avons fait l'expérience que d'un monde : comment tirer une règle de l'origine des mondes ? (Voir aussi « Scepticisme, doute et relativisme » sur l'extrapolation du local au total.)" },
            { titre: "3. Une cause proportionnée (V)", t: "On ne peut attribuer à la cause que ce qu'il faut pour produire l'effet. Le monde est fini et imparfait : on ne peut conclure à un Dieu infini et parfait." },
            { titre: "4. Un ou plusieurs concepteurs ? (V)", t: "Les grandes machines se font à plusieurs : pourquoi pas plusieurs dieux ? Pourquoi pas un dieu enfant, un dieu qui a raté son premier essai ?" },
            { titre: "5. Et le concepteur ? (IV)", t: "Si l'ordre du monde exige une cause, l'ordre d'un esprit divin en exige une aussi : on repousse le problème sans le résoudre." },
            { titre: "6. L'hypothèse épicurienne (VIII)", t: "Avec un nombre fini de particules en mouvement perpétuel, toutes les dispositions possibles doivent un jour se présenter ; une disposition ordonnée, qui se maintient, subsiste ; les autres se défont. C'est une préfiguration de la sélection naturelle (voir aussi Empédocle chez Aristote)." },
          ],
        },
        {
          b: "p",
          t: "Il faut ajouter la leçon de la partie XI : un monde ordonné pour le bien-être de ses habitants ne s'explique pas aussi bien par un concepteur bienveillant qu'on ne le croyait, puisque la douleur, la maladie, la rareté y sont organisées avec autant de soin. L'argument du dessein est ainsi solidaire du problème du mal : voir la section « Le problème du mal ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réponse à 1 et 3", t: "L'argument abductif n'a pas besoin de tout l'attirail de l'analogie : il demande si le dessein explique mieux que ses rivaux. Quant à la proportion, on conclut une cause suffisante, non toute la nature de Dieu : les attributs (unicité, puissance, sagesse) se prouvent par d'autres voies (voir « Dieu, pouvoir et volonté chez al-Ījī »)." },
            { titre: "Réponse à 2", t: "L'inférence d'une cause à partir d'un effet unique est courante en science : l'origine du système solaire, de la vie, du big bang. Il suffit que l'effet porte la marque d'un type de cause. Le débat porte alors sur ce qui compte comme marque." },
            { titre: "Réponse à 4 et 5", t: "Le polythéisme est écarté par l'unité de l'ordre (le Coran, 21:22, lui donne un argument de cohérence : voir « Dieu, pouvoir et volonté chez al-Ījī ») ; et il est légitime de s'arrêter à un être dont l'ordre est la nature même, car une explication ultime n'exige pas d'explication ultérieure (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »)." },
            { titre: "Réponse à 6", t: "La démonstration vaut à l'échelle des particules, mais elle suppose un **monde de lois** où certaines dispositions sont stables : d'où viennent ces lois ? L'hypothèse épicurienne n'explique pas l'ordre des lois elles-mêmes." },
          ],
        },
        { b: "h", t: "Kant : un architecte, pas un créateur" },
        {
          b: "p",
          t: "Dans la *Critique de la raison pure* (1781, 1787, Dialectique transcendantale), Kant traite la preuve physico-théologique avec égard : elle est, dit-il, la plus ancienne, la plus claire et la plus conforme à la raison commune. Mais elle ne prouve que ce qu'elle peut prouver. Les ressemblances avec l'art établiraient tout au plus un **architecte du monde**, limité par la matière qu'il façonne, non un **créateur** de la matière. Pour passer à un être nécessaire et très parfait, la preuve doit emprunter à la preuve cosmologique, qui à son tour s'appuie sur la preuve ontologique : la physico-théologie est donc dépendante des deux autres. Pour ces dernières critiques, voir « Nécessaire, possible, cause et Dieu comme Être nécessaire ».",
        },
        {
          b: "p",
          t: "Réponse possible : l'argument du dessein n'a pas à prouver à lui seul tous les attributs divins ; il établit une intelligence ordonnatrice, et la preuve par le ḥudūth ou par la contingence établit en un autre moment que l'ordre et la matière sont créés. Dans la tradition, l'*ʿināya* et l'*ikhtirāʿ* d'Averroès ne portent pas sur un monde éternel façonné : l'*ikhtirāʿ* concerne l'invention du vivant.",
        },
        { b: "h", t: "Darwin : l'adaptation sans dessein" },
        {
          b: "p",
          t: "Charles Darwin (1809-1882) publie *L'Origine des espèces* en 1859 (après les communications de Darwin et Wallace de 1858). Son idée : parmi les variations héréditaires (que l'on ignore comment elles naissent), celles qui rendent un individu plus apte à survivre et à se reproduire se transmettent davantage ; au fil des générations, les populations deviennent adaptées à leur milieu. La **sélection naturelle** explique ainsi, sans intention, l'apparence de dessein dans les organismes. Elle rend inutile l'argument de Paley sous sa forme première (chaque organe conçu pour sa fonction). Richard Dawkins l'exprime par l'image de l'horloger aveugle (*The Blind Watchmaker*, 1986).",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → (q ∨ s)", "s"],
          conclusion: "¬q",
          legende: "Le raisonnement tentant, mais invalide. $p$ : l'œil est adapté à la vision. $q$ : l'œil est conçu. $s$ : l'œil est le produit d'une sélection. Si l'adaptation exige un dessein ou une sélection, et qu'il y a eu sélection, on n'en tire pas que le dessein est écarté : la disjonction est inclusive. Darwin montre que la sélection **suffit** à expliquer l'adaptation, non que l'ordre qu'elle présuppose (lois, réplication, monde propice) se passe de raison d'être.",
        },
        {
          b: "p",
          t: "Qu'est-ce que Darwin réfute, et qu'est-ce qu'il ne réfute pas ? Il réfute l'idée que la **complexité adaptative** d'un organisme est une preuve **spécifique** d'un acte de conception : cette prémisse, centrale chez Paley, est devenue inutile. Il ne dit rien de l'existence des lois de la nature, de l'origine de la première vie (dont l'abiogenèse chimique reste une hypothèse de recherche), ni de la raison pour laquelle le monde se prête à une évolution qui produit des êtres conscients. La *métaphysique* de l'ordre (pourquoi des lois intelligibles ?) reste intacte. Un théiste peut y ajouter que la sélection est elle-même un moyen dont Dieu fait usage ; les ashʿarites verraient là une des formes de la ʿāda, l'habitude divine (voir « Causalité naturelle et divine, occasionnalisme »). Cette réponse a son prix : elle abandonne l'idée que l'adaptation organique est une preuve scientifique d'une action divine particulière.",
        },
        {
          b: "piege",
          titre: "Une argumentation à deux vitesses",
          t: "Tantôt on dit « la sélection naturelle, c'est le hasard », tantôt « le hasard ne peut pas avoir produit cela ». Les deux phrases ne tiennent pas ensemble : les **variations** sont aléatoires par rapport à leur utilité, le **tri** que fait le milieu ne l'est pas. Un adversaire qui dit « le hasard fait le progrès » et un défenseur qui dit « le hasard n'explique rien » se trompent tous deux sur le mécanisme (voir « Causalité naturelle et divine, occasionnalisme », section « Le hasard »).",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "L'argument du dessein pris pour une déduction. $p$ : un concepteur a fait l'œil. $q$ : l'œil est adapté à la vision. « Si un concepteur a fait l'œil, il est adapté ; il est adapté ; donc il a été conçu » : c'est l'affirmation du conséquent, **invalide**. Pour être légitime, l'argument doit se lire comme une inférence à la meilleure explication, et non comme une déduction.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Pour tenir l'argument de l'ordre devant Hume, Kant et Darwin sans caricaturer ces auteurs, on retiendra quatre points. Il faut le formuler comme une **inférence à la meilleure explication** et non comme une déduction. Il faut le porter sur **l'ordre d'ensemble et ses conditions** (des lois stables, un monde intelligible), non sur un organe donné. Il faut distinguer ce qu'il prouve (une intelligence ordonnatrice) de ce qu'il laisse à d'autres preuves (l'unicité, la création de la matière, les attributs). Il faut enfin le confronter au **problème du mal**, qui est l'objection que l'ordre lui-même soulève.",
        },
        {
          b: "retenir",
          t: [
            "Hume : analogie faible, univers unique, cause proportionnée, plusieurs dieux, régression, hypothèse épicurienne.",
            "Kant : la preuve physico-théologique donne un architecte, pas un créateur.",
            "Darwin : la sélection naturelle explique l'adaptation sans intention ; elle n'explique ni l'origine des lois ni celle de la première vie.",
            "Affirmer le conséquent (« il est adapté, donc il est conçu ») est invalide : l'argument est une abduction.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "evolution",
      titre: "Évolution, finalité et progrès",
      blocs: [
        {
          b: "p",
          t: "La théorie de l'évolution a posé une question que le cours résume ainsi : Dieu a-t-il créé le monde tel qu'il est, ou changeant ? Elle croise la finalité de deux façons : l'évolution a-t-elle un but, et son existence est-elle compatible avec la création ? On trie ici les concepts et les thèses, sans traiter le fait biologique pour lui-même.",
        },
        { b: "h", t: "Fixisme et transformisme" },
        {
          b: "cartes",
          items: [
            { titre: "Fixisme", t: "Les espèces sont fixes depuis la création, chacune telle qu'elle a été faite. Linné (1707-1778) et, dans une forme nuancée, Cuvier (1769-1832, qui admet des catastrophes suivies de créations) en sont les figures." },
            { titre: "Transformisme", t: "Les espèces se transforment et descendent d'autres espèces. Jean-Baptiste de Lamarck (1744-1829, *Philosophie zoologique*, 1809) l'enseigne avec la transmission des caractères acquis ; Darwin et Wallace proposent en 1858-1859 la sélection naturelle." },
            { titre: "Théorie synthétique", t: "Dans les années 1930-1940 (Fisher, Haldane, Wright, Dobzhansky, Mayr, Simpson), la sélection est conjuguée à la génétique mendélienne et aux mutations. C'est le cadre de la biologie évolutive actuelle." },
          ],
        },
        {
          b: "p",
          t: "Lamarck est transformiste, mais croit en un créateur de la nature : pour lui, la nature est l'instrument d'un auteur suprême, et les lois qu'elle suit sont celles que cet auteur lui a données. Il fait donc exception à l'idée que transformisme et croyance en un créateur s'opposent. Saint Augustin avait déjà, dans le *Commentaire littéral de la Genèse*, parlé de **raisons séminales** (*rationes seminales*) : Dieu aurait déposé dans la création des germes de développement, ce qui permet de penser un monde créé qui se déploie.",
        },
        {
          b: "p",
          t: "Dans l'islam contemporain, on rencontre trois grandes familles de positions, que l'on peut présenter sans trancher entre elles : le rejet de toute descendance commune ; l'acceptation de l'évolution des espèces non humaines, avec une création spéciale d'Adam ; l'acceptation plus large, souvent comme une évolution guidée par Dieu. Les débats portent sur l'interprétation des récits de la création d'Adam et sur ce que la science peut établir. Des lectures rapprochent d'idées modernes certains auteurs anciens (al-Jāḥiẓ dans le *Kitāb al-ḥayawān*, les Ikhwān al-Ṣafāʾ, Ibn Khaldūn sur la gradation des êtres) ; ces rapprochements sont discutés, et aucun de ces auteurs ne propose l'évolution par sélection au sens de Darwin.",
        },
        { b: "h", t: "Darwin : pas de but" },
        {
          b: "p",
          t: "Selon la thèse darwinienne, les espèces descendent d'ancêtres communs par variation et sélection naturelle : le processus n'a pas de but, il n'est pas orienté vers l'homme. Dans *La Filiation de l'homme* (1871) et *L'Expression des émotions chez l'homme et les animaux* (1872), Darwin applique la même vue à l'espèce humaine : la conscience et la réflexion apparaissent comme des produits de l'évolution, et le milieu est un déterminant de la sélection. Un cours de géographie résume : évolution sans conscience, qui aboutit à l'homme réflexif. Il faut préciser que « sans but » ne veut pas dire « sans cause » ni « sans loi ».",
        },
        {
          b: "def",
          titre: "évolution biologique et évolutionnisme philosophique",
          t: "L'**évolution biologique** est une théorie scientifique : les espèces vivantes se transforment par descendance avec modification. L'**évolutionnisme philosophique** est une thèse plus large, qui affirme un **progrès** nécessaire de la nature vers le mieux (Herbert Spencer, 1820-1903 ; Teilhard de Chardin, 1881-1955, dans un autre cadre). La première ne dit rien du progrès ; la seconde n'est pas une conséquence de la première.",
        },
        { b: "h", t: "Hegel et Darwin : une incompatibilité ?" },
        {
          b: "p",
          t: "Un cours soutient que l'évolution darwinienne est incompatible avec toute philosophie hégélienne. L'argument se reconstruit en trois pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La dialectique hégélienne a un but : le savoir absolu, l'Esprit qui se connaît lui-même.",
            "L'évolution darwinienne n'a pas de but.",
            "Donc elles sont incompatibles.",
          ],
        },
        {
          b: "p",
          t: "Il faut compliquer le tableau. Hegel lui-même ne soutient pas que la nature évolue dans le temps : dans l'*Encyclopédie* (§ 249), il juge maladroit de se représenter le passage d'une forme naturelle à une autre comme un développement effectif, extérieur ; les stades de la nature se suivent selon le concept, non dans le temps. Les évolutionnistes sont donc eux aussi des adversaires de Hegel sur ce point. Par ailleurs, des évolutionnistes comme Spencer ajoutent à la théorie l'idée de progrès, ce qui la rapproche d'une philosophie finaliste ; Darwin, lui, évite la finalité. L'incompatibilité vaut donc pour une philosophie de l'histoire à but nécessaire et une théorie de l'évolution sans but, non pour toute pensée de l'esprit.",
        },
        { b: "h", t: "Teilhard et l'hominisation" },
        {
          b: "p",
          t: "Pierre Teilhard de Chardin (1881-1955), jésuite et paléontologue, soutient dans *Le Phénomène humain* (écrit à partir de 1938, publié en 1955) que l'**hominisation** ne s'explique pas seulement par des causes extérieures et *a posteriori* (la variation et la sélection du néodarwinisme) : il y a aussi un mouvement **intérieur**, une complexification croissante accompagnée de conscience. Jean Alphonse en tire une chaîne de paliers : proto-matière, matière, pré-vie, vie, pré-spiritualité (hominisation), métamorphies animiques (spiritualisation). Trois objections : un mouvement intérieur à orientation finale n'est pas testable ; le néodarwinisme explique l'adaptation sans finalité ; la progression vers le supra-humain est spéculative.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Phylum, phylétique", t: "Le **phylum** (Haeckel, 1866) est une lignée évolutive ; **phylétique** : relatif à la filiation. La source attribue au phylum une conduite téléologique : c'est à discuter, car la biologie évolutive y voit une lignée de descendance, non un projet." },
            { titre: "Orthogenèse", t: "Hypothèse d'une évolution orientée selon une direction interne, popularisée par Theodor Eimer à la fin du XIXe siècle. La théorie synthétique de l'évolution la **rejette** : les tendances observées s'expliquent par la sélection et les contraintes du développement." },
            { titre: "Noosphère", t: "Couche de pensée enveloppant la Terre au-dessus de la biosphère (lithosphère, hydrosphère, biosphère, noosphère). Le terme circule dans les années 1920 autour d'Édouard Le Roy et de Teilhard, et Vladimir Vernadsky l'emploie à son tour. Thèse spéculative, que la source étend à un règne de l'esprit." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Il faut tenir fermement la distinction entre l'évolution du vivant, théorie scientifique, et l'évolutionnisme philosophique, qui ajoute un progrès nécessaire : on peut discuter la première sans accepter la seconde. Un apologète sérieux n'attaque pas Darwin avec un argument de Paley et n'adopte pas non plus Teilhard avec les yeux fermés : les thèses sur la direction de l'évolution ne sont pas des résultats de la science. La question propre à la théologie est celle d'Adam, dont les positions varient selon les écoles.",
        },
        { b: "h", t: "Le lexique de la finalité chez Jean Alphonse" },
        {
          b: "p",
          t: "Le *Vocabulaire de métaphysique moderne* (2004) et la suite de l'ouvrage forgent des mots qui n'ont de sens que chez leur auteur. On les définit ici pour que le lecteur ne les prenne pas pour des termes courants.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Raison post-finalitaire", t: "Chez l'auteur, la raison d'être de l'Univers, liée à sa cause finale : l'état qui suivrait l'épuisement des potentialités du monde." },
            { titre: "Épiholité", t: "Production d'effets organisateurs par l'activité individuée, vers une finalité organisée ; l'auteur y rattache la « systémation »." },
            { titre: "Performation", t: "Processus dynamique de transformation orientée vers un résultat ; la **performance** est le dépassement des acquis. À ne pas confondre avec le **performatif** d'Austin (*Quand dire, c'est faire*, 1962), énoncé qui accomplit un acte (voir « Actes de langage, implicature et communication »), ni avec la distinction compétence / performance de Chomsky." },
            { titre: "Thymique, substantialisation finalitaire", t: "Nature mixte, née de la fusion du physique, du psychique et du spirituel, qui aurait épuisé toute potentialité de réalisation et soutiendrait la présence divine au centre des êtres. Les « métamorphoses transsubstantielles » qu'il évoque empruntent à la **transsubstantiation** eucharistique (Thomas, *Somme théologique*, III, q. 75) : usage métaphorique, sans rapport avec la doctrine catholique." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Fixisme (espèces fixes) et transformisme (espèces qui se transforment) ; Lamarck 1809, Darwin et Wallace 1858-1859, théorie synthétique des années 1930-1940.",
            "Évolution biologique (théorie scientifique) et évolutionnisme philosophique (progrès nécessaire) sont deux choses.",
            "Hegel n'admet pas lui-même une évolution temporelle de la nature ; l'incompatibilité tient au but.",
            "L'orthogenèse est rejetée par la théorie synthétique ; la noosphère et l'hominisation de Teilhard sont des thèses spéculatives.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "probleme-mal",
      titre: "Le problème du mal",
      blocs: [
        {
          b: "p",
          t: "Le monde est ordonné, dit l'argument du dessein ; mais il est aussi le lieu de la douleur, de la maladie, de la mort, de la cruauté. Si un Dieu sage, puissant et bon l'a fait, d'où vient le mal ? C'est le **problème du mal**. Il est, avec l'argument du dessein, l'autre face de la question du monde : le même monde est invoqué comme preuve et comme objection. Le mot **théodicée** (du grec *theos*, Dieu, et *dikē*, justice) a été forgé par Leibniz dans ses *Essais de théodicée sur la bonté de Dieu, la liberté de l'homme et l'origine du mal* (1710) : c'est la justification de Dieu devant le mal.",
        },
        {
          b: "def",
          titre: "mal métaphysique, mal physique, mal moral",
          t: "Leibniz distingue (*Théodicée*, § 21) le **mal métaphysique** (l'imperfection de toute créature, qui n'est pas Dieu), le **mal physique** (la souffrance) et le **mal moral** (le péché, la faute). On ajoute souvent la distinction entre mal **moral**, qui vient du choix d'agents libres, et mal **naturel**, qui vient de la nature (séisme, maladie, prédation).",
        },
        { b: "h", t: "Le problème, formulé en prémisses et conclusion" },
        {
          b: "p",
          t: "La formulation la plus ancienne est attribuée à Épicure par Lactance (*De la colère de Dieu*, 13) : ou bien Dieu veut supprimer le mal et ne le peut pas, et il est impuissant ; ou bien il le peut et ne le veut pas, et il est malveillant ; ou bien il ne le veut ni ne le peut ; ou bien il le veut et le peut, et alors d'où vient le mal ? Hume la fait reprendre à Philon (*Dialogues*, X). Pierre Bayle la discute dans son *Dictionnaire* (1697), et c'est à lui que Leibniz répond.",
        },
        {
          b: "p",
          t: "John L. Mackie (« Evil and Omnipotence », *Mind*, 1955) la tient pour un argument **logique** : les trois thèses (Dieu est omnipotent ; Dieu est parfaitement bon ; il y a du mal) sont incompatibles. Il manque une prémisse cachée, que l'on rend explicite :",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["(p ∧ q) → ¬r", "r"],
          conclusion: "¬(p ∧ q)",
          legende: "L'argument logique du mal. $p$ : Dieu est omnipotent. $q$ : Dieu est parfaitement bon. $r$ : il y a du mal. La première prémisse (un être omnipotent et parfaitement bon élimine tout mal qu'il peut éliminer) est la prémisse cachée ; la forme est celle du *modus tollens*, valide. Pour y répondre, il faut ou nier la première prémisse, ou, comme le fait la théodicée, montrer que le mal n'est pas incompatible avec les deux attributs.",
        },
        {
          b: "p",
          t: "Quelle est la valeur de la première prémisse ? Elle suppose qu'un être bon élimine tous les maux qu'il peut. Ce n'est pas évident : un bien peut exiger le mal comme condition (le courage suppose le danger) ; un bien peut être inséparable d'un mal (la liberté de choisir le bien enferme celle de choisir le mal) ; un être bon peut permettre un mal pour un bien plus grand. Le raisonnement ci-dessus n'atteint donc son but que si ces possibilités sont écartées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le problème logique", t: "Mackie : la conjonction « Dieu omnipotent et bon » est incompatible avec « il y a du mal ». Plantinga (*God, Freedom and Evil*, 1974) montre qu'il suffit, pour écarter l'incompatibilité, d'une **possibilité** cohérente : Dieu ne peut créer des êtres libres en les empêchant de mal faire, et il est possible que tout agent libre qu'il aurait pu créer aurait fait au moins un mal (la « dépravation transmonde »). La plupart des philosophes jugent aujourd'hui l'argument logique, sous cette forme stricte, réfuté." },
            { titre: "Le problème probabiliste ou « évidentiel »", t: "Il ne prétend pas à la contradiction : il soutient que la **quantité** et la **nature** des maux rendent l'existence de Dieu improbable. William Rowe (1979) imagine un faon qui brûle seul dans une forêt, sans que personne en tire un bien : on ne voit pas de justification, donc il y en a probablement aucune. Réponse du **théisme sceptique** (William Alston, Stephen Wykstra) : notre ignorance de ce que Dieu peut voir est telle que cette absence apparente de raison est peu probante." },
            { titre: "Le problème existentiel", t: "La question de la personne qui souffre, qui n'est pas une question de preuve : comment vivre, croire, prier devant le mal ? Elle appelle consolation, sens et action, non seulement des arguments. C'est l'objet de nombreux récits spirituels et du livre de Job." },
          ],
        },
        { b: "h", t: "Le mal naturel : Lisbonne, la douleur animale, le sens du monde" },
        {
          b: "p",
          t: "Le libre arbitre rend compte du mal moral, pas du mal **naturel**. Le tremblement de terre qui détruit Lisbonne le 1er novembre 1755 (des dizaines de milliers de morts, un jour de fête religieuse) a fait de cette difficulté un événement philosophique ; le tsunami de 2004 dans l'océan Indien (plus de deux cent mille morts) l'a rouverte. Les questions posées sont toujours les mêmes. Tous les événements ont-ils autant de sens (un réchauffement dû à l'homme et un tsunami qui n'a pas de cause humaine) ? D'où vient le sens du monde ? Quelle relation y a-t-il entre la rationalité humaine et des objets non rationnels ?",
        },
        {
          b: "p",
          t: "La notion même de sens est critiquée par les psychanalystes, les structuralistes et les postmodernes (le sens dépend d'une structure de communication), par Deleuze (une fiction rationnelle) et par Derrida (pas de présence univoque d'un sens dans un mot) : ce que le monde « veut dire » serait une projection. La philosophie de la nature répond en distinguant le **sens** (ce que les événements signifient pour nous) et la **raison d'être** (ce qui explique leur existence), et en notant qu'une explication causale du séisme ne dit pas encore s'il a une place dans un ordre sage.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La douleur des animaux", t: "La prédation et la maladie précèdent l'homme de centaines de millions d'années : le libre arbitre humain ne peut en rendre compte. Darwin le sentait : dans une lettre à Asa Gray (22 mai 1860), il dit ne pouvoir se persuader qu'un Dieu bienveillant et tout-puissant ait créé à dessein les ichneumons, dont les larves se nourrissent à l'intérieur de chenilles vivantes." },
            { titre: "Les quatre circonstances de Hume", t: "*Dialogues*, XI : (1) la douleur sert d'aiguillon à l'action ; (2) le monde est gouverné par des lois générales, non par des interventions particulières ; (3) les facultés des êtres vivants sont mesurées avec parcimonie ; (4) le mécanisme de la nature est mal réglé, avec ses excès et ses défauts (tempêtes, sécheresses). Philon suggère que chacune pourrait être autrement sans compromettre l'ordre." },
            { titre: "Le bien comme conséquence de lois", t: "Les lois naturelles régulières sont la condition de toute connaissance et de toute action (Richard Swinburne) : si l'eau noyait ou non selon la volonté divine du moment, nul ne pourrait prévoir ni choisir. Un monde où le mal serait toujours empêché serait un monde sans lois fixes." },
          ],
        },
        { b: "h", t: "Les grandes réponses" },
        {
          b: "cartes",
          items: [
            { titre: "Le mal comme privation (Augustin)", t: "Dans les *Confessions* (VII) et l'*Enchiridion*, Augustin (354-430) soutient que le mal n'est pas une substance, mais une **privation du bien** (*privatio boni*), comme la cécité est privation de vue. Tout ce qui existe, en tant qu'il existe, est bon. La thèse se retrouvera chez Ibn Sīnā, chez Leibniz et chez beaucoup d'autres." },
            { titre: "Le libre arbitre", t: "Dieu a créé des êtres libres, capables d'aimer et donc capables de refuser ; le mal moral vient d'eux. Augustin (*Du libre arbitre*) et Plantinga (*God, Freedom and Evil*, 1974)." },
            { titre: "La formation de l'âme (Irénée, Hick)", t: "Le monde est un lieu de croissance morale et spirituelle : le mal et la souffrance sont les conditions où des êtres libres deviennent ce qu'ils sont. Irénée de Lyon (IIe siècle) puis John Hick (*Evil and the God of Love*, 1966), qui oppose cette théodicée « irénéenne » à celle d'Augustin." },
            { titre: "Le meilleur des mondes possibles", t: "Le monde actuel, malgré ses maux, est le meilleur ensemble possible (Leibniz, al-Ghazālī, Ibn Sīnā ; voir la section suivante)." },
            { titre: "L'épreuve (*ibtilāʾ*)", t: "Dans le Coran, la vie est une épreuve : le mal et le bien en sont les modalités, et l'on est jugé sur la réponse que l'on y donne." },
            { titre: "La limite de nos connaissances", t: "Le théisme sceptique, l'argument de Job (Dieu répond à Job en lui rappelant les limites de sa connaissance), le *fideism*." },
          ],
        },
        {
          b: "p",
          t: "« Lui qui a créé la mort et la vie pour vous éprouver, afin de voir lequel de vous est le meilleur en œuvre. Il est le Puissant, le Pardonneur. » (Coran 67:2 ; texte arabe dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »)",
        },
        {
          b: "p",
          t: "« Toute âme goûtera la mort. Nous vous éprouvons par le mal et par le bien, comme une mise à l'épreuve, et c'est vers Nous que vous serez ramenés. » (Coran 21:35 ; texte arabe dans « Les propositions »)",
        },
        {
          b: "p",
          t: "Dans le kalām, les muʿtazilites tiennent que Dieu ne fait que le bien et le meilleur pour les créatures, et justifient la douleur innocente par une **compensation** (*ʿiwaḍ*) dans l'autre vie et par son utilité pour l'enseignement (*luṭf*, *ʿibra*) ; les ashʿarites refusent de soumettre Dieu à une norme extérieure : ce qu'Il fait est juste parce qu'Il le fait, et nul ne l'interroge sur ses actes. Le détail de ces positions, avec la doctrine de l'*aṣlaḥ*, est dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » ; les liens avec la liberté humaine, dans « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Déterminisme, perfection et liberté" },
        {
          b: "p",
          t: "Un cours de géographie présente la thèse suivante : si Dieu parfait détermine tout, la liberté humaine ne peut que coïncider avec la perfection ; ne pas être parfait serait une erreur scientifique. L'objection se formule ainsi : alors le mal n'est qu'erreur ou imperfection, ce qui rejoint Socrate (nul n'est méchant volontairement). Leibniz répond que la liberté est **spontanéité** (on se détermine soi-même), **intelligence** (on connaît ce que l'on choisit) et **contingence** (le contraire n'implique pas contradiction) (*Théodicée*, § 288) ; l'âme est inclinée par ses raisons sans être nécessitée. Les positions islamiques sur la même question sont le *jabr* (contrainte), le *qadar* (décret), le *kasb* (acquisition, ashʿarites) et l'*ikhtiyār* (libre choix, muʿtazilites et māturīdites) : voir « Contrainte et choix : positions et débats ottomans » et « La théorie de l'action humaine de Rāzī ».",
        },
        {
          b: "retenir",
          t: [
            "Le problème du mal prend trois formes : logique (Mackie), probabiliste (Rowe), existentielle.",
            "Le libre arbitre rend compte du mal moral, non du mal naturel, qui exige une autre réponse (lois, formation de l'âme, privation, épreuve, limites de notre savoir).",
            "Lisbonne (1755) a fait du mal naturel un événement philosophique.",
            "Augustin : le mal est privation. Irénée et Hick : formation de l'âme. Coran : le mal et le bien sont une épreuve (67:2, 21:35).",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "meilleur-monde",
      titre: "Théodicées : Leibniz, Voltaire, al-Ghazālī, Ibn Sīnā",
      blocs: [
        {
          b: "p",
          t: "Quatre grandes théodicées de la tradition philosophique se répondent par-dessus les siècles et les langues : celle de Leibniz et ses suites, la satire de Voltaire, la formule d'al-Ghazālī sur le monde, et la doctrine d'Ibn Sīnā. Elles ont en commun la thèse que ce monde est le meilleur possible, et ne s'accordent pas sur ce qui la fonde.",
        },
        { b: "h", t: "Leibniz : le meilleur des mondes possibles" },
        {
          b: "p",
          t: "Gottfried Wilhelm Leibniz (1646-1716) répond au scepticisme de Pierre Bayle dans la *Théodicée* (1710). Voir aussi, pour les piliers de sa pensée (notion complète, calcul infinitésimal), « Du cosmos médiéval à Newton et Leibniz ». L'argument est le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu est parfaitement puissant, sage et bon.",
            "Dans son entendement, il y a une infinité de mondes possibles, c'est-à-dire d'ensembles de choses *compossibles* (qui peuvent exister ensemble).",
            "Par le principe de raison suffisante, rien n'est sans raison : Dieu choisit le monde qu'il crée par la meilleure raison.",
            "Étant sage et bon, il choisit le meilleur.",
            "Donc le monde actuel est le meilleur des mondes possibles, et il est unique.",
          ],
        },
        {
          b: "p",
          t: "Cette thèse ne dit pas que le monde est sans mal. Leibniz soutient que le mal est **permis**, non voulu : Dieu veut **antécédemment** le bien de chaque chose, et **conséquemment** le meilleur de l'ensemble (*Théodicée*, § 22). Le mal est lié à ce bien : un monde sans douleur ni faute serait un autre monde, moins bon au total, par exemple parce que les lois qui le gouvernent seraient plus compliquées. Dans le « palais des destinées » de la fin de l'ouvrage (§§ 413-417), Sextus Tarquin voit les mondes où il agirait autrement, tous inférieurs. Le mal métaphysique (l'imperfection du créé) est inévitable ; le mal physique est le plus souvent la suite ou le remède du mal moral ; le mal moral est permis à cause de la liberté. Le terme **optimisme** est lancé en 1737 par le *Journal de Trévoux* pour désigner ce système, et Pope exprime une idée proche dans l'*Essai sur l'homme* (1733-1734).",
        },
        {
          b: "piege",
          titre: "« Le meilleur » n'est pas « parfait » ni « sans mal »",
          t: "Le meilleur monde possible est celui où le total de perfection est le plus grand, étant donné les contraintes de compossibilité. Il peut contenir des maux, que le meilleur ne supprimerait pas sans perdre davantage. La critique qui lui oppose un monde « sans douleur » demande, en réalité, de montrer qu'un tel monde serait aussi bon : c'est ce que Leibniz conteste et ce que Voltaire raille.",
        },
        { b: "h", t: "Voltaire, Rousseau, Kant : après Lisbonne" },
        {
          b: "histoire",
          titre: "Lisbonne, 1755",
          t: "Le séisme de Lisbonne (1er novembre 1755) pousse Voltaire à écrire le *Poème sur le désastre de Lisbonne, ou examen de cet axiome : tout est bien* (1756), puis *Candide, ou l'Optimisme* (1759). Candide, élève du docteur Pangloss, qui répète que tout est au mieux dans le meilleur des mondes possibles (chap. 1), rencontre les guerres, l'Inquisition, l'esclavage et le séisme de Lisbonne (chap. V et VI). Rousseau répond à Voltaire par la *Lettre sur la Providence* (18 août 1756) : la nature n'a pas rassemblé les habitants dans des maisons de six ou sept étages ; l'homme a sa part dans la gravité du désastre, et la mort n'est pas le pire. Kant publie en 1756 trois textes sur les causes naturelles du séisme.",
        },
        {
          b: "p",
          t: "Le Pangloss de Voltaire est une caricature : Leibniz ne dit pas que tout est bon, ni que chaque événement est heureux ; il dit que le monde, pris dans son ensemble, est le meilleur parmi ceux que Dieu pouvait faire. La satire touche cependant un point réel : une théodicée qui explique le mal en général risque de paraître cruelle devant une souffrance particulière. En 1791, Kant (« Sur l'échec de tous les essais philosophiques en théodicée ») soutient qu'aucune théodicée n'est démonstrative : elles plaident comme des avocats ; Job, qui proteste avec franchise, a raison contre ses amis qui défendent Dieu par de faux arguments.",
        },
        { b: "h", t: "Al-Ghazālī : « il n'y a pas dans le possible plus admirable que ce qui est »" },
        {
          b: "p",
          t: "Abū Ḥāmid al-Ghazālī (m. 505/1111) écrit, dans l'*Iḥyāʾ ʿulūm al-dīn* (livre sur le tawḥīd et le tawakkul), la formule restée célèbre *laysa fī l-imkān abdaʿ mimmā kān*, que l'on rend par : il n'y a pas dans le possible quelque chose de plus admirable que ce qui existe. Elle a été lue, dès le Moyen Âge islamique et jusqu'à l'époque moderne, comme une thèse du « meilleur des mondes possibles » ; Eric Ormsby (*Theodicy in Islamic Thought*, 1984) en a retracé la longue controverse. Le raisonnement qui la soutient se reconstruit ainsi.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → (q ∨ r)", "¬q", "¬r"],
          conclusion: "¬p",
          legende: "Le raisonnement attribué à al-Ghazālī. $p$ : il existe un monde meilleur que Dieu aurait pu créer et n'a pas créé. $q$ : Dieu est impuissant à le créer (ou ne le connaît pas). $r$ : Dieu est avare, c'est-à-dire manque de générosité (*bukhl*). Si un monde meilleur était possible et non créé, il faudrait un manque de pouvoir ou un manque de bonté ; or l'un et l'autre sont impossibles en Dieu ; donc il n'y a pas de monde meilleur possible. La forme est un syllogisme disjonctif valide ; le poids de l'argument porte sur la première prémisse.",
        },
        {
          b: "p",
          t: "La lecture est discutée sur un point : al-Ghazālī, ashʿarite, refuse par ailleurs que Dieu ait des obligations (*Al-Iqtiṣād fī l-iʿtiqād*). Y a-t-il contradiction à dire que Dieu n'est tenu à rien et que ce monde est le meilleur ? Pas nécessairement : la thèse peut être **factuelle** et non déontique. Ce monde est le meilleur non parce que Dieu *devait* le faire, mais parce que sa perfection, sa science et sa générosité le font agir ainsi. L'écart avec les muʿtazilites reste net : eux font de l'*aṣlaḥ* un devoir de Dieu, le débat étant traité dans « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ». L'écart avec Leibniz l'est aussi : chez Leibniz, le meilleur est choisi parmi des mondes compossibles dans l'entendement divin ; chez al-Ghazālī, la perfection de l'acte découle des attributs divins, sans appareil de compossibilité. Une conséquence épistémique apparaît chez Fakhr al-Dīn al-Rāzī : si l'on prend ce monde pour le meilleur, on conçoit pourtant d'autres mondes plus ou moins avantageux pour les hommes, et rien ne permet de juger tel bien humain, la prophétie par exemple, nécessaire plutôt que simplement meilleur ; l'argument est exposé dans « Rāzī perfectionniste : vertu, perfection et prophétie ».",
        },
        { b: "h", t: "Ibn Sīnā : le bien par essence, le mal par accident" },
        {
          b: "p",
          t: "Ibn Sīnā (Avicenne, 370-428/980-1037) fonde sa doctrine de la providence sur la science divine du meilleur ordre possible (*Shifāʾ*, *Ilāhiyyāt*, IX, 6 ; *Ishārāt*). Elle a deux volets : un volet **ontologique** (le mal est un manque, un non-être, qui n'a pas de cause propre) et un volet **quantitatif** (le mal est minoritaire dans le monde et inévitable pour des biens plus grands). Le détail en sept points, ses applications à la nature humaine, la critique de Rāzī et le dilemme final sont exposés dans « Rāzī : plaisir, douleur et pessimisme » ; on ne les répète pas. On note seulement la méthode de lecture que Rāzī suggère : dans les *Mabāḥith*, son exposé est si fidèle qu'on le croirait approbateur, mais les dernières phrases renvoient à la question de savoir si Dieu est cause nécessaire ou agent volontaire (voir « Dieu, pouvoir et volonté chez al-Ījī »).",
        },
        {
          b: "p",
          t: "Un point relève de la nature. Ibn Sīnā soutient qu'on ne peut séparer, dans le monde naturel, le bien du mal : le feu qui réchauffe est aussi le feu qui brûle. Rāzī répond que cela suppose de nier le libre choix divin. Pour un ashʿarite (*Mabāḥith*, II, 523), le feu ne brûle pas par lui-même : Dieu crée la brûlure à l'occasion du contact, en choisissant de la créer immédiatement après lui. Il peut donc la créer quand elle est utile et ne pas la créer quand elle est nuisible. L'objection « le bien et le mal sont inséparables dans la nature » tombe alors. Les fondements de cette position sont dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "Abū Bakr al-Rāzī : un monde dû à la faute de l'âme" },
        {
          b: "p",
          t: "Abū Bakr al-Rāzī (Rhazès, médecin et philosophe, IXe-Xe siècle ; à ne pas confondre avec Fakhr al-Dīn al-Rāzī) pousse le pessimisme jusqu'à une théodicée mythique. Pour lui, il existe cinq éternels : Dieu, l'âme, la matière, l'espace et le temps (*al-Qawl fī l-qudamāʾ al-khamsa*). Dieu est bon, il ne peut créer la misère ; or le monde est misérable ; il est donc dû à la faute de l'âme qui, par ignorance, a désiré s'attacher à la matière. Dieu, voyant le résultat, a ordonné le monde et y a mis l'intellect, qui libère l'âme peu à peu au fil de la métempsycose (*tanāsukh*). Quand l'union cessera, le monde disparaîtra et le mal avec lui. Le détail de la réfutation par Rāzī et sa « prémisse cachée » (le rationalisme moral) est dans « Rāzī : plaisir, douleur et pessimisme » ; la question de la création du monde dans « Création du monde : ḥudūth et qidam ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Leibniz", t: "Le meilleur est choisi par un Dieu sage parmi une infinité de mondes compossibles ; le mal est permis, lié au bien total." },
            { titre: "Al-Ghazālī", t: "Le monde est le meilleur possible parce que le contraire supposerait en Dieu impuissance ou avarice ; thèse factuelle, non fondée sur une obligation." },
            { titre: "Ibn Sīnā", t: "Le mal est privation ou accident ; il est minoritaire ; Dieu connaît le meilleur ordre et le tout en émane. Rāzī le critique." },
            { titre: "Abū Bakr al-Rāzī", t: "Le monde est misérable ; il est dû à la faute de l'âme ; Dieu y met l'intellect pour la délivrer." },
            { titre: "Voltaire, Kant", t: "L'optimisme est une ironie dangereuse (Voltaire) ; toute théodicée plaide en avocat (Kant)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Leibniz (1710) : Dieu choisit le meilleur parmi les mondes compossibles ; le mal est permis, non voulu.",
            "Lisbonne (1755) : Voltaire raille Pangloss, Rousseau répond que l'homme y a sa part, Kant (1791) juge toute théodicée plaidoyer.",
            "Al-Ghazālī : « il n'y a pas dans le possible plus admirable que ce qui est » ; le raisonnement repose sur l'impossibilité en Dieu de l'impuissance et de l'avarice.",
            "Ibn Sīnā : le mal est privation ou accident, minoritaire ; Rāzī réplique par l'occasionnalisme et par un dilemme (voir « Rāzī : plaisir, douleur et pessimisme »).",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "hierarchie",
      titre: "La hiérarchie des êtres et le principe de plénitude",
      blocs: [
        {
          b: "p",
          t: "L'ordre du monde n'est pas seulement une harmonie : c'est, depuis l'Antiquité, une **échelle**. Les êtres se rangent du moins parfait au plus parfait : minéral, végétal, animal, homme, anges, Dieu. Cette représentation a nourri des arguments (l'existence de degrés supérieurs), des théodicées (le mal est la place des degrés inférieurs) et des idéologies (l'ordre social serait naturel). Elle mérite d'être examinée de près.",
        },
        {
          b: "def",
          titre: "chaîne des êtres, principe de plénitude",
          t: [
            "La **chaîne des êtres** (ou **grande chaîne**) est l'idée d'une série continue de degrés d'être, sans vide entre eux, qui va du plus bas au plus haut. Le **principe de plénitude** affirme que tout ce qui est possible est réalisé : tous les degrés possibles de la chaîne sont occupés.",
            "Arthur Lovejoy (*The Great Chain of Being*, 1936) montre comment ces idées, venues de Platon (*Timée* : Dieu, n'étant pas envieux, voulut que tout fût aussi semblable à lui que possible), d'Aristote (la gradation continue du vivant dans les *Parties des animaux* et l'*Histoire des animaux*) et du néoplatonisme, ont structuré la pensée jusqu'au XVIIIe siècle, chez Leibniz (loi de continuité), Bonnet (*Contemplation de la nature*, 1764) et Pope.",
          ],
        },
        { b: "h", t: "Ce que l'on peut en tirer, et ce que l'on ne peut pas" },
        {
          b: "p",
          t: "L'argument de la plénitude se formule ainsi : (1) la perfection admet des degrés, et tous les degrés inférieurs sont réalisés ; (2) donc le degré supérieur voisin l'est aussi. Il est employé en philosophie islamique pour établir l'existence d'hommes d'une perfection supérieure, qui sont les prophètes : l'argument de Rāzī (*Maṭālib*, I, 280 ; VIII, 105-107), qui fait de la hiérarchie naturelle (minéral, végétal, animal, homme, ange) une induction, est exposé avec ses sources (al-Jāḥiẓ, al-Ghazālī, Ibn Sīnā, al-Rāghib al-Iṣfahānī) dans « Rāzī perfectionniste : vertu, perfection et prophétie », et l'on n'y revient pas. On ne s'occupe ici que de sa valeur logique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une induction, non une preuve", t: "Que tous les degrés observés soient occupés ne prouve pas que le degré suivant le soit. L'argument est une généralisation, probable au mieux. Les commentateurs (Shihadeh) le jugent plus faible que celui d'Ibn Sīnā, qui repose sur une nécessité métaphysique ; Rāzī lui accorde cependant la certitude (*qaṭʿ*), que sa théorie de la certitude rend compatible avec le fait qu'on puisse en douter (*tajwīz*)." },
            { titre: "Le principe de plénitude lui-même", t: "Pourquoi tout le possible serait-il réalisé ? Leibniz le nie : tous les possibles ne sont pas compossibles, et Dieu choisit seulement le meilleur ensemble. Aristote en donne une version temporelle (dans un temps infini, tout possible se réalise), discutée dès le Moyen Âge parce qu'elle menace la liberté du créateur." },
            { titre: "La connexion des espèces", t: "Rāzī, citant les *Maṭālib* (VIII, 107) : la fin de chaque espèce touche le début de la suivante ; l'homme au sommet de l'humanité est donc connecté au monde angélique. C'est la loi de continuité sous une forme noétique. Elle présuppose que les « niveaux » forment une série linéaire, ce que la biologie ne confirme pas." },
            { titre: "L'arbre à la place de la chaîne", t: "Avec Darwin, l'image d'une échelle fait place à celle d'un **arbre** de descendance (voir « Expérimentation, réductionnisme, systèmes et métascience »). Il n'y a pas de « plus haut » absolu, mais des lignées qui divergent." },
          ],
        },
        { b: "h", t: "Une hiérarchie sociale à la manière de la chaîne ?" },
        {
          b: "p",
          t: "Un cours de géographie illustre la thèse de l'ordre déterministe par la plantation esclavagiste des Antilles, espace parfaitement organisé et rentable où l'ordre implique hiérarchie. C'est un jugement de l'auteur, non une thèse de Leibniz. Il touche cependant un danger réel de la chaîne des êtres : l'ordre naturel peut être invoqué pour justifier un ordre social (Pope, *Essai sur l'homme* : « tout ce qui est, est bien »). Une théologie qui parle d'un ordre voulu doit pouvoir dire pourquoi cela ne légitime pas toute domination ; Rāzī, de son côté, présente la domination des forts sur les faibles comme une conséquence de l'être, ce qu'il traite comme un fait déplorable et non comme une norme (voir « Rāzī conventionnaliste : convention, ordre et pouvoir »).",
        },
        {
          b: "retenir",
          t: [
            "La chaîne des êtres range les êtres en degrés ; le principe de plénitude affirme que tous les degrés possibles sont réalisés.",
            "L'argument qui en tire l'existence d'un degré supérieur est une induction, non une preuve ; Rāzī lui donne la certitude, mais ses commentateurs le jugent plus faible que celui d'Ibn Sīnā.",
            "Darwin remplace l'échelle par l'arbre.",
            "L'ordre naturel ne légitime pas un ordre social.",
          ],
        },
      ],
    },
  ],
  exercices: [
    { id: "e01", niveau: 1, notions: ["cause-finale"], type: "qcm", question: "Quelle idée Aristote avance-t-il pour montrer que la nature agit en vue de quelque chose (*Physique*, II, 8) ?",
      options: [o("Ce qui arrive toujours ou le plus souvent de la même façon n'est pas dû au hasard", "C'est le cœur de l'argument : la régularité exclut le hasard, donc il y a une fin.", true), o("Un artisan divin façonne chaque être", "Cela suppose un dessein, que la finalité immanente d'Aristote ne comporte pas."), o("On voit toujours l'agent délibérer", "Aristote dit au contraire qu'il est absurde d'exiger de voir l'agent délibérer."), o("Les êtres naturels n'ont pas de nature propre", "C'est l'inverse : la nature est un principe interne de mouvement.")] },
    { id: "e02", niveau: 1, notions: ["vocabulaire"], type: "qcm", question: "Qui a forgé le mot « téléologie » (1728) ?",
      options: [o("Christian Wolff", "Dans la *Philosophia rationalis sive logica*.", true), o("Aristote", "Il parle de cause finale, non de téléologie."), o("Kant", "Il emploie le terme, mais ne l'a pas forgé."), o("Darwin", "Le mot est antérieur de plus d'un siècle à Darwin.")] },
    { id: "e03", niveau: 1, notions: ["dessein"], type: "vraifaux", affirmation: "La cinquième voie de Thomas d'Aquin est une preuve téléologique.", juste: true,
      pourquoi: "Elle part de ce que des êtres sans connaissance agissent en vue d'une fin, comme la flèche tirée par l'archer, et conclut à un être intelligent qui les dirige." },
    { id: "e04", niveau: 1, notions: ["evolution"], type: "vraifaux", affirmation: "Lamarck (1809) est fixiste : pour lui, les espèces ne changent pas.", juste: false,
      pourquoi: "Lamarck est transformiste : il enseigne que les espèces se transforment, notamment par la transmission des caractères acquis. Il croit pourtant en un auteur de la nature." },
    { id: "e05", niveau: 1, notions: ["theodicees", "probleme-mal"], type: "qcm", question: "Qui a forgé le mot « théodicée » dans un ouvrage de 1710 ?",
      options: [o("Leibniz", "Ses *Essais de théodicée* paraissent en 1710.", true), o("Voltaire", "Il a écrit contre l'optimisme (*Candide*, 1759) mais n'a pas forgé le mot."), o("Hume", "Il écrit les *Dialogues* (posthume, 1779)."), o("Augustin", "Il écrit plus de mille ans plus tôt, sans ce terme.")] },
    { id: "e06", niveau: 1, notions: ["fin-physique"], type: "vraifaux", affirmation: "L'érosion d'une chaîne de montagnes provoque en réponse une remontée isostatique de la croûte.", juste: true,
      pourquoi: "La croûte, allégée, remonte. La remontée est partielle (environ quatre cinquièmes de la tranche enlevée) et jamais complète : le relief s'abaisse au total." },
    { id: "e07", niveau: 1, notions: ["cause-finale"], type: "vraifaux", affirmation: "Pour Aristote, dire qu'un processus naturel est en vue d'une fin suppose qu'un agent délibère.", juste: false,
      pourquoi: "Aristote juge absurde de croire qu'il n'y a pas de fin sous prétexte qu'on ne voit pas l'agent délibérer ; la finalité est immanente à la nature." },
    { id: "e08", niveau: 2, notions: ["critiques-finalisme"], type: "qcm", question: "Quelle critique de la finalité Spinoza formule-t-il dans l'Appendice du livre I de l'*Éthique* ?",
      options: [o("Les hommes croient que tout est fait pour leur usage : c'est une illusion anthropocentrique", "Ils connaissent leurs désirs et ignorent les causes, d'où l'illusion.", true), o("La finalité est prouvée par l'ordre du ciel", "C'est la position qu'il combat."), o("Seuls les animaux agissent en vue d'une fin", "Ce n'est pas son propos."), o("Dieu agit pour une fin parce qu'il est parfait", "Spinoza soutient l'inverse : agir pour une fin supposerait un manque en Dieu.")] },
    { id: "e09", niveau: 2, notions: ["vocabulaire"], type: "qcm", question: "Que désigne la **téléonomie** (Pittendrigh, 1958 ; Monod, 1970) ?",
      options: [o("Une finalité apparente sans intention, produite par la sélection", "Les organismes sont organisés comme s'ils visaient un but, sans que ce but soit intentionnel.", true), o("L'étude des causes finales d'Aristote", "C'est la téléologie."), o("Une évolution orientée par une force interne", "C'est l'orthogenèse, rejetée par la théorie synthétique."), o("La doctrine selon laquelle Dieu agit pour un but", "C'est le taʿlīl, au sens du kalām.")] },
    { id: "e10", niveau: 2, notions: ["dessein"], type: "qcm", question: "Que signifie *ikhtirāʿ* dans le *dalīl al-ikhtirāʿ* ?",
      options: [o("L'invention : la vie, la sensation et la raison, produites à partir de ce qui en est dépourvu, supposent un inventeur", "C'est la seconde voie d'Averroès, distincte de la voie par la convenance (*ʿināya*).", true), o("La convenance du monde à l'existence de l'homme", "C'est la voie par la providence (*ʿināya*)."), o("La contingence du monde", "C'est un autre argument, métaphysique."), o("Le commencement du monde dans le temps", "C'est l'argument du *ḥudūth*.")] },
    { id: "e11", niveau: 2, notions: ["dessein", "objections"], type: "qcm", question: "Dans les *Dialogues sur la religion naturelle* de Hume, quel personnage défend l'argument du dessein par analogie ?",
      options: [o("Cléanthe", "Il défend l'analogie entre le monde et une machine.", true), o("Philon", "Le sceptique : il attaque l'analogie."), o("Déméa", "L'orthodoxe, qui préfère un Dieu incompréhensible."), o("Paley", "Il écrit sa *Natural Theology* vingt-trois ans plus tard.")] },
    { id: "e12", niveau: 2, notions: ["evolution", "vocabulaire"], type: "vraifaux", affirmation: "L'orthogenèse (évolution orientée selon une direction interne) est admise par la théorie synthétique de l'évolution.", juste: false,
      pourquoi: "La théorie synthétique la rejette : les tendances s'expliquent par la sélection et les contraintes du développement, sans orientation interne." },
    { id: "e13", niveau: 2, notions: ["theodicees"], type: "nombre", question: "En quelle année a lieu le tremblement de terre de Lisbonne ?", reponse: 1755,
      pourquoi: "Le 1er novembre 1755. Voltaire écrit le *Poème sur le désastre de Lisbonne* en 1756, puis *Candide* en 1759." },
    { id: "e14", niveau: 2, notions: ["probleme-mal"], type: "formaliser", phrase: "Si Dieu est omnipotent et parfaitement bon, alors il n'y a pas de mal.",
      dictionnaire: { p: "Dieu est omnipotent", q: "Dieu est parfaitement bon", r: "il y a du mal" }, attendue: "(p ∧ q) → ¬r",
      explication: "Un conditionnel dont l'antécédent est la conjonction des deux attributs et dont le conséquent nie le mal." },
    { id: "e15", niveau: 2, notions: ["ghazali-sina"], type: "qcm", question: "Selon le raisonnement attribué à al-Ghazālī, qu'impliquerait l'existence d'un monde meilleur possible que Dieu n'aurait pas créé ?",
      options: [o("Impuissance ou avarice en Dieu", "Il n'aurait pas pu le faire, ou n'aurait pas voulu donner ; or ni l'un ni l'autre n'est possible en Dieu.", true), o("Que le monde actuel est mauvais", "Le raisonnement ne dit pas cela."), o("Que Dieu a des obligations", "Al-Ghazālī refuse toute obligation divine."), o("Que le mal est une illusion", "Ce n'est pas l'enjeu de ce raisonnement.")] },
    { id: "e16", niveau: 2, notions: ["plenitude"], type: "qcm", question: "Qui est l'auteur de *The Great Chain of Being* (1936) ?",
      options: [o("Arthur Lovejoy", "Il y retrace l'histoire de la chaîne des êtres et du principe de plénitude.", true), o("Teilhard de Chardin", "Auteur du *Phénomène humain*."), o("Leibniz", "Il emploie la loi de continuité, mais n'écrit pas ce livre."), o("Aristote", "Il écrit vingt-trois siècles plus tôt.")] },
    { id: "e17", niveau: 3, notions: ["dessein"], type: "validite", premisses: ["p ∨ (q ∨ r)", "¬p", "¬q"], conclusion: "r",
      consigne: "p : l'ordre du monde est dû au hasard ; q : il est dû à une nécessité aveugle ; r : il est dû à une intelligence. L'argument par exclusion est-il valide ?",
      explication: "Valide : un syllogisme disjonctif. Reste à discuter si les prémisses sont vraies, notamment si la disjonction est exhaustive (la sélection naturelle en est une quatrième solution possible)." },
    { id: "e18", niveau: 3, notions: ["objections"], type: "validite", premisses: ["p → q", "q"], conclusion: "p",
      consigne: "p : un concepteur a fait l'œil ; q : l'œil est adapté à la vision. « Si un concepteur a fait l'œil, il est adapté ; il est adapté ; donc un concepteur l'a fait ». Valide ?",
      explication: "Invalide : c'est l'affirmation du conséquent. Un œil adapté peut aussi résulter d'une sélection. L'argument du dessein ne vaut que comme inférence à la meilleure explication." },
    { id: "e19", niveau: 3, notions: ["objections"], type: "validite", premisses: ["p → (q ∨ s)", "s"], conclusion: "¬q",
      consigne: "p : l'œil est adapté ; q : l'œil est conçu ; s : l'œil est le produit d'une sélection. Si l'adaptation vient d'un dessein ou d'une sélection, et qu'il y a eu sélection, le dessein est-il écarté ?",
      explication: "Invalide : la disjonction est inclusive. Darwin montre que la sélection suffit à expliquer l'adaptation ; il n'en résulte pas que le dessein est logiquement exclu, mais seulement qu'il n'est plus requis pour cette explication." },
    { id: "e20", niveau: 3, notions: ["probleme-mal"], type: "validite", premisses: ["(p ∧ q) → ¬r", "r"], conclusion: "¬(p ∧ q)",
      consigne: "p : Dieu est omnipotent ; q : Dieu est parfaitement bon ; r : il y a du mal. L'argument logique du mal est-il valide ?",
      explication: "Valide : modus tollens. La discussion philosophique porte sur la première prémisse, qui n'est pas évidente." },
    { id: "e21", niveau: 3, notions: ["probleme-mal"], type: "validite", premisses: ["(p ∧ q) → ¬r", "r"], conclusion: "¬p",
      consigne: "Mêmes lettres que précédemment. Peut-on conclure que Dieu n'est pas omnipotent (sans rien dire de sa bonté) ?",
      explication: "Invalide : on conclut seulement que la conjonction est fausse ; il se peut que ce soit q (la bonté) qui échoue, p étant vrai." },
    { id: "e22", niveau: 3, notions: ["ghazali-sina"], type: "validite", premisses: ["p → (q ∨ r)", "¬q", "¬r"], conclusion: "¬p",
      consigne: "p : un monde meilleur était possible et n'a pas été créé ; q : Dieu est impuissant ; r : Dieu est avare. Le raisonnement attribué à al-Ghazālī est-il valide ?",
      explication: "Valide : syllogisme disjonctif. Son poids porte sur la première prémisse (un monde meilleur non créé n'aurait que ces deux explications)." },
    { id: "e23", niveau: 3, notions: ["fin-physique"], type: "qcm", question: "Que dit exactement la forme moderne du principe de moindre action ?",
      options: [o("La trajectoire réelle rend stationnaire l'action", "Stationnaire : variation nulle au premier ordre, ce qui n'est pas toujours un minimum.", true), o("La trajectoire réelle minimise toujours l'action", "Il y a des cas où elle est un maximum ou un point selle."), o("La nature choisit la trajectoire la plus belle", "Il n'y a pas de critère esthétique en physique."), o("Les corps connaissent d'avance leur trajectoire", "Le principe est une propriété mathématique, non une connaissance des corps.")] },
    { id: "e24", niveau: 3, notions: ["critiques-finalisme"], type: "qcm", question: "À quoi se rapporte l'expression kantienne « finalité sans fin » ?",
      options: [o("Au jugement de goût (le beau)", "*Critique de la faculté de juger*, §§ 10-17.", true), o("À la finalité du vivant", "Le vivant est traité dans la seconde partie, par la finalité interne."), o("À la preuve physico-théologique", "Kant la critique dans la *Critique de la raison pure*."), o("Au principe de moindre action", "Kant ne l'emploie pas ainsi.")] },
    { id: "e25", niveau: 3, notions: ["evolution"], type: "qcm", question: "Que dit Hegel (*Encyclopédie*, § 249) sur l'évolution des formes naturelles dans le temps ?",
      options: [o("Il refuse d'y voir un développement effectif dans le temps", "Les stades de la nature se suivent selon le concept, non dans le temps.", true), o("Il l'enseigne comme Darwin", "Hegel écrit avant Darwin et ne soutient pas le transformisme."), o("Il en fait le moteur de la dialectique", "La dialectique se déploie dans l'Esprit et l'histoire."), o("Il l'admet pour l'homme seulement", "Ce n'est pas sa position.")] },
    { id: "e26", niveau: 3, notions: ["mal-naturel"], type: "qcm", question: "Quelle réponse Rousseau fait-il à Voltaire après Lisbonne (*Lettre sur la Providence*, 1756) ?",
      options: [o("La nature n'a pas bâti des maisons de six ou sept étages : l'homme a sa part dans la gravité du désastre", "Il défend la Providence en soulignant le rôle des choix humains.", true), o("Il nie qu'un séisme ait eu lieu", "Il admet le désastre."), o("Il soutient que Dieu n'existe pas", "Il défend la Providence."), o("Il reprend la thèse de Pangloss mot pour mot", "Il ne soutient pas que tout est au mieux sans nuance.")] },
    { id: "e27", niveau: 4, notions: ["theodicees"], type: "qcm", question: "Quelle distinction Leibniz fait-il dans la *Théodicée* (§ 22) à propos de la volonté de Dieu ?",
      options: [o("Volonté antécédente (le bien de chaque chose) et volonté conséquente (le meilleur de l'ensemble)", "Le mal est permis dans la volonté conséquente, non voulu pour lui-même.", true), o("Volonté naturelle et volonté surnaturelle", "Ce n'est pas la distinction de Leibniz."), o("Volonté générale et volonté particulière", "C'est un vocabulaire de Malebranche."), o("Volonté libre et volonté contrainte", "Dieu n'est pas contraint chez Leibniz.")] },
    { id: "e28", niveau: 4, notions: ["objections"], type: "qcm", question: "Parmi les objections de Philon (Hume), laquelle utilise l'idée qu'on n'infère une cause qu'après avoir observé des causes et des effets du même genre ?",
      options: [o("L'objection de l'univers unique", "Nous n'avons l'expérience que d'un monde ; comment inférer l'origine des mondes ?", true), o("L'objection de la cause proportionnée", "Elle concerne les attributs que l'on peut inférer."), o("L'hypothèse épicurienne", "Elle propose une explication rivale."), o("L'objection du concepteur plural", "Elle demande pourquoi pas plusieurs dieux.")] },
    { id: "e29", niveau: 4, notions: ["dessein"], type: "qcm", question: "Quelle différence sépare les voies d'Averroès (ʿināya, ikhtirāʿ) du dessein intelligent contemporain, selon ce chapitre ?",
      options: [o("Les premières portent sur l'ordre d'ensemble comme signe ; le second infère un concepteur de structures précises dont l'explication naturelle manquerait", "La seconde forme est plus exposée à l'objection du « Dieu des lacunes ».", true), o("Les premières nient toute régularité naturelle", "L'ʿināya suppose au contraire une régularité ordonnée."), o("Le dessein intelligent identifie le concepteur à Dieu en toute rigueur", "Le mouvement ne se prononce pas sur l'identité du concepteur."), o("Aucune différence", "Il y en a, de portée et de méthode.")] },
    { id: "e30", niveau: 4, notions: ["plenitude"], type: "qcm", question: "Pourquoi l'argument de plénitude (« tous les degrés inférieurs existent, donc le supérieur aussi ») est-il fragile ?",
      options: [o("C'est une induction : que tous les degrés observés soient occupés ne prouve pas que le suivant le soit", "Au mieux une généralisation probable ; Leibniz ajoute que les possibles ne sont pas tous compossibles.", true), o("Il est contradictoire", "Il n'y a pas de contradiction, seulement un saut."), o("Il suppose que Dieu n'existe pas", "Il ne dit rien de tel."), o("Il est invalide au sens de la logique propositionnelle pour toute prémisse", "La forme peut être valide ; la prémisse de plénitude est ce qui est contestable.")] },
    { id: "e31", niveau: 4, notions: ["mal-naturel"], type: "qcm", question: "Que dit Darwin à Asa Gray (lettre du 22 mai 1860) à propos des ichneumons ?",
      options: [o("Qu'il ne peut se persuader qu'un Dieu bienveillant et tout-puissant les ait créés à dessein, avec des larves qui dévorent des chenilles vivantes", "C'est une expression du problème du mal naturel animal.", true), o("Que les ichneumons prouvent le dessein", "Il en tire plutôt une difficulté."), o("Que le mal n'existe pas", "Il le ressent."), o("Qu'ils réfutent la sélection naturelle", "Au contraire, la sélection s'y applique.")] },
    { id: "e32", niveau: 4, notions: ["theodicees"], type: "vraifaux", affirmation: "Pour Leibniz, le monde actuel est exempt de tout mal.", juste: false,
      pourquoi: "Le monde actuel est le meilleur possible, non un monde sans mal : le mal est permis, lié au bien de l'ensemble. La caricature de Pangloss déforme cette thèse." },
    { id: "e33", niveau: 4, notions: ["ghazali-sina"], type: "vraifaux", affirmation: "La thèse d'al-Ghazālī d'un monde parfait contredit nécessairement son refus de toute obligation divine.", juste: false,
      pourquoi: "Il n'y a de contradiction que si la perfection du monde est dérivée d'une obligation. Elle peut être une thèse factuelle, déduite de la perfection, de la science et de la générosité de Dieu. L'interprétation reste débattue." },
    { id: "e34", niveau: 5, notions: ["objections", "evolution"], type: "qcm", question: "Quel point l'apologète peut-il avancer devant Darwin sans caricaturer la théorie de la sélection naturelle ?",
      options: [o("La sélection explique l'adaptation, mais n'explique ni l'existence des lois ni l'origine de la première vie", "Elle suppose un monde ordonné où la réplication est possible ; ce point reste ouvert, sans nier l'évolution.", true), o("La sélection naturelle est entièrement due au hasard, donc ne peut rien expliquer", "Le tri est non aléatoire : seules les variations le sont par rapport à leur utilité."), o("Darwin a prouvé que Dieu n'existe pas", "Il ne s'est pas prononcé en ce sens dans son œuvre scientifique."), o("L'évolution est contraire à la logique", "Aucune contradiction logique n'est en jeu.")] },
    { id: "e35", niveau: 5, notions: ["probleme-mal", "mal-naturel"], type: "qcm", question: "Que montre la défense du libre arbitre de Plantinga (1974) ?",
      options: [o("Qu'il est cohérent de dire que Dieu omnipotent et bon existe et qu'il y a du mal, puisqu'il est possible que des êtres libres aient mal agi", "Elle répond à l'argument logique, non nécessairement à l'argument probabiliste ni au mal naturel.", true), o("Que le mal n'existe pas", "Elle admet le mal."), o("Que le mal naturel vient du libre arbitre humain", "C'est une extension discutable : le libre arbitre humain n'explique pas la douleur animale antérieure à l'homme."), o("Qu'il n'y a pas de problème du mal", "Elle ne répond qu'à une forme du problème.")] },
    { id: "e36", niveau: 5, notions: ["fin-physique"], type: "nombre", question: "En quelle année Maupertuis présente-t-il le principe de moindre action ?", reponse: 1744,
      pourquoi: "En 1744, devant l'Académie des sciences ; Euler en donne la même année une forme rigoureuse." },
    { id: "e37", niveau: 5, notions: ["critiques-finalisme", "cause-finale"], type: "qcm", question: "Pourquoi l'exigence kantienne de comprendre le vivant « comme si » il était fait pour une fin n'équivaut-elle pas à l'argument du dessein ?",
      options: [o("Parce qu'il s'agit d'un principe régulateur pour juger, non d'une connaissance d'un auteur réel de la nature", "Kant critique par ailleurs la preuve physico-théologique : elle ne donne qu'un architecte.", true), o("Parce que Kant nie qu'il existe des organismes", "Il en parle abondamment."), o("Parce que Kant adopte la cause finale d'Aristote", "Il la reconstruit comme une maxime."), o("Parce qu'il identifie finalité et hasard", "Ce n'est pas sa position.")] },
    { id: "e38", niveau: 5, notions: ["plenitude", "evolution"], type: "vraifaux", affirmation: "Avec Darwin, l'image de la chaîne des êtres, qui range les vivants sur une échelle de perfection, cède la place à celle d'un arbre de descendance.", juste: true,
      pourquoi: "Le schéma de *L'Origine des espèces* est un arbre : des lignées qui divergent à partir d'ancêtres communs, sans « haut » ni « bas » absolus." },
  ],
};
