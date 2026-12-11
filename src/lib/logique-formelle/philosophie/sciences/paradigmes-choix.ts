import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const paradigmesChoix: Chapitre = {
  id: "paradigmes-choix",
  titre: "Paradigmes, incommensurabilité et choix des théories",
  resume:
    "Comment les théories se succèdent et se comparent : Kuhn (paradigme, science normale, anomalie, crise, révolution), les conditions pour que deux positions soient concurrentes, l'incommensurabilité (Kuhn, Feyerabend) et ses autoréfutations, l'anarchisme méthodologique de Feyerabend et ses critiques, les critères classiques de choix (adéquation aux faits, cohérence, reconnaissance) et leurs insuffisances, les cinq critères de Kuhn et leur pondération, enfin le noyau dur, les problèmes et le choix entre théories rivales.",
  notions: [
    { id: "kuhn-cycle", nom: "Le cycle de Kuhn : préscience, science normale, anomalie, crise, révolution" },
    { id: "science-normale", nom: "La science normale : énigmes, confiance non critique, rôle positif" },
    { id: "paradigme", nom: "Le paradigme : exemples communs, matrice disciplinaire, normes et contenu théorique" },
    { id: "concurrence", nom: "Positions concurrentes : sujet commun, point de vue commun, conditions de comparabilité" },
    { id: "incommensurabilite", nom: "L'incommensurabilité : thèse, composantes, versions, conséquences" },
    { id: "autorefutation", nom: "Les autoréfutations et les critiques de l'incommensurabilité radicale" },
    { id: "feyerabend", nom: "Feyerabend : anarchisme méthodologique, découverte et justification, raisons et causes" },
    { id: "adequation", nom: "L'adéquation aux faits comme critère de choix et ses limites" },
    { id: "coherence", nom: "Cohérence interne et externe, reconnaissance intersubjective" },
    { id: "cinq-criteres", nom: "Les cinq critères de Kuhn : précision, cohérence, envergure, simplicité, fécondité" },
    { id: "ponderation", nom: "Pondération des critères, conflits entre critères, critère de critères" },
    { id: "problemes", nom: "Problèmes, dissolution, noyau dur et ceinture protectrice, choix entre rivales" },
  ],
  sections: [
    {
      id: "kuhn",
      titre: "Kuhn : science normale, crise, révolution",
      blocs: [
        {
          b: "p",
          t: "Comment les théories scientifiques se succèdent-elles ? Pendant longtemps, la réponse allait de soi : par accumulation. Chaque génération ajoute ses résultats à ceux des précédentes, corrige quelques erreurs, et la science grandit comme un édifice. L'histoire des sciences, quand on la lit dans les textes d'origine plutôt que dans les manuels, raconte autre chose : de longues périodes de travail paisible, puis des ruptures où des questions, des méthodes et des mots changent en bloc. C'est ce que **Thomas Kuhn** a décrit, et c'est le point de départ de ce chapitre.",
        },
        {
          b: "p",
          t: "Le fil du chapitre est une suite de questions. Qu'est-ce qu'un paradigme, et comment la science évolue-t-elle selon Kuhn ? À quelles conditions deux théories sont-elles *concurrentes*, c'est-à-dire comparables ? Si les paradigmes sont incommensurables, la comparaison devient-elle impossible, et le choix une affaire de persuasion ? Quels critères permettent de choisir, et pourquoi aucun, seul ou en liste, ne suffit-il ? Les questions voisines ont leur chapitre : la falsification et la thèse de Duhem-Quine dans « Réfutabilité, démarcation et critique de la falsification » ; le progrès, la vérisimilitude et les programmes de recherche de Lakatos dans « Progrès, vérisimilitude et démonstration dialectique » ; le critère de préférence de Panis (objection, réplique, problème) dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de la logique « Argumentation formelle ». On n'y revient ici que pour servir le choix entre théories.",
        },
        {
          b: "histoire",
          titre: "Thomas S. Kuhn (1922-1996)",
          t: [
            "Physicien de formation, Kuhn devient historien des sciences. Il raconte avoir compris, en lisant la *Physique* d'Aristote, que celui-ci ne faisait pas de la mauvaise mécanique newtonienne : il faisait autre chose, avec d'autres notions de mouvement et de lieu. Cette découverte (d'abord une question de lecture) est la graine de sa thèse : pour comprendre une science ancienne, il faut la lire comme un système cohérent à sa manière, non comme une ébauche de la nôtre.",
            "Ses ouvrages principaux : *La révolution copernicienne* (*The Copernican Revolution*, 1957) ; *La structure des révolutions scientifiques* (*The Structure of Scientific Revolutions*, 1962 ; seconde édition en 1970, avec une *Postface* de 1969 qui précise la notion de paradigme) ; *La tension essentielle* (*The Essential Tension*, 1977), recueil d'articles dont le chapitre sur les critères de choix de théorie est étudié plus bas.",
          ],
        },
        {
          b: "piege",
          titre: "Des dates à ne pas confondre",
          t: "On rencontre pour *La structure des révolutions scientifiques* des dates fausses ou trompeuses : 1959 est une erreur ; 1983 est la date d'une réédition française de poche (collection « Champs »), la traduction française elle-même datant des années 1970. L'œuvre paraît en 1962, la même année que le premier texte où Feyerabend emploie le mot « incommensurable » (voir plus bas).",
        },
        {
          b: "rem",
          titre: "Des prédécesseurs",
          t: "Kuhn n'est pas seul à penser les ruptures. Il reconnaît sa dette envers Ludwik Fleck (*Genèse et développement d'un fait scientifique*, 1935 : « style de pensée » et « collectif de pensée »), envers Alexandre Koyré (*Études galiléennes*, 1939) et, en France, on lui rapproche Gaston Bachelard (*La formation de l'esprit scientifique*, 1938 : « obstacle épistémologique », « rupture »). Ce qui lui est propre, c'est la description d'un cycle complet et la place centrale d'une communauté.",
        },
        {
          b: "h",
          t: "Le cycle : de la préscience à la révolution",
        },
        {
          b: "p",
          t: "Pour Kuhn, une discipline passe par des phases qui se répètent. La première est unique ; les trois dernières reviennent à chaque grande transformation.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Préscience", t: "Pas de cadre commun : autant d'écoles, voire de théories, que de chercheurs, qui se disputent jusqu'aux fondements. Les observations sont recueillies sans ordre, tout fait paraît également pertinent." },
            { titre: "2. Premier paradigme, science normale", t: "Une réalisation exemplaire rallie la communauté. Le travail devient cumulatif : on précise, on étend, on applique le paradigme. Dans l'histoire, l'astronomie ptoléméenne, la dynamique de Newton, l'optique ondulatoire en sont des cas." },
            { titre: "3. Anomalies", t: "Des résultats que le paradigme ne parvient pas à intégrer. On les ignore, on les contourne, on corrige localement : une anomalie n'est pas encore une crise." },
            { titre: "4. Crise", t: "Les anomalies s'accumulent ou touchent un point névralgique. La confiance se fissure, les règles de la recherche se relâchent, des alternatives sont tentées, des débats philosophiques ressurgissent." },
            { titre: "5. Révolution scientifique", t: "Un nouveau paradigme, incompatible avec l'ancien, s'impose à la communauté. Les mêmes observations sont relues autrement ; les questions légitimes changent." },
            { titre: "6. Nouvelle science normale", t: "Le cycle reprend avec le nouveau paradigme (par exemple l'enchaînement cosmologie aristotélo-ptoléméenne, cosmologie newtonienne, cosmologie einsteinienne)." },
          ],
        },
        {
          b: "def",
          titre: "science normale",
          t: [
            "La **science normale** est la recherche solidement fondée sur une ou plusieurs réalisations scientifiques passées, que la communauté reconnaît pour un temps comme le point de départ de sa pratique. Kuhn y distingue trois sortes de tâches : déterminer avec plus de précision les faits que le paradigme juge significatifs, confronter ces faits à ses prédictions, préciser la théorie elle-même (constantes, lois quantitatives, ambiguïtés).",
            "Son trait essentiel est d'être **non critique** : on ne met pas en question les fondements du paradigme, on s'en sert. Le chercheur normal résout des **énigmes** (*puzzles*), c'est-à-dire des problèmes dont on sait qu'ils ont une solution et dont les règles du jeu sont fixées par la discipline. Un échec est alors imputé au chercheur, non au paradigme : comme celui qui rate un casse-tête, il n'a pas été assez habile.",
          ],
        },
        {
          b: "p",
          t: "Cette attitude est le critère par lequel Kuhn distingue la science normale de la science en crise : ce n'est pas l'existence d'anomalies (il y en a toujours), mais la manière d'y répondre. Un chercheur motivé par l'énigme n'agit pas d'abord pour l'utilité sociale d'un résultat : c'est la discipline, non l'intérêt public, qui définit ce qui mérite d'être résolu.",
        },
        {
          b: "p",
          t: "Pourquoi cette confiance non critique serait-elle une vertu, et non un défaut ? Kuhn répond par un argument de complémentarité, qu'on peut mettre en forme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour accumuler des résultats détaillés et approfondis, il faut s'en tenir à un cadre : sans paradigme, chaque chercheur doit tout rediscuter, et il y a autant de théories que de chercheurs (c'est la préscience).",
            "Pour dépasser un cadre qui a atteint ses limites, il faut des ruptures : sans révolutions, la connaissance resterait enfermée dans un seul paradigme.",
            "Donc la phase normale et la phase révolutionnaire sont toutes deux nécessaires à la croissance de la connaissance.",
          ],
        },
        {
          b: "p",
          t: "La science normale a même un rôle *positif* dans les révolutions : c'est en travaillant un paradigme avec minutie qu'on en révèle les anomalies. Les scolastiques, par exemple, en commentant et en perfectionnant la physique d'Aristote, ont fait apparaître des difficultés qui préparent la physique nouvelle.",
        },
        {
          b: "def",
          titre: "anomalie, crise, révolution scientifique",
          t: [
            "Une **anomalie** est un phénomène que le paradigme prévoyait autrement, ou qu'il n'avait pas prévu et ne parvient pas à intégrer. Kuhn distingue les anomalies qui tiennent à la précision d'un fait prévu, que le travail ordinaire corrige, des anomalies *obstinées*, seules à engendrer des théories nouvelles.",
            "Une **crise** est la période où des anomalies obstinées entament la confiance dans le paradigme. Kuhn note un point décisif : une théorie n'est abandonnée que si une alternative est disponible. Rejeter un paradigme et en accepter un autre sont un seul et même jugement ; on ne renonce pas à une théorie par la seule confrontation avec la nature.",
            "Une **révolution scientifique** est un épisode non cumulatif où un paradigme est remplacé, en tout ou en partie, par un autre qui lui est incompatible. Kuhn emprunte le mot à la politique : une révolution politique change des institutions par des moyens que ces institutions elles-mêmes interdisent, et il n'existe pas de tribunal supérieur aux institutions pour la trancher. De même, il n'y a pas d'instance supérieure à l'assentiment de la communauté concernée. Le choix entre paradigmes rivaux, écrit-il, est un choix entre des modes de vie de la communauté incompatibles.",
          ],
        },
        {
          b: "ex",
          titre: "Matière noire : anomalie, crise, ou rien ?",
          t: "Dans les galaxies, les étoiles lointaines tournent plus vite que ne le prévoit la gravitation newtonienne appliquée à la matière visible (mesures de Vera Rubin et de ses collègues dans les années 1970). La communauté a surtout répondu en ajoutant de la matière invisible : c'est une retouche de la science normale. Une minorité propose au contraire de modifier la loi de la dynamique aux très faibles accélérations (MOND, Mordehai Milgrom, 1983). Faut-il y voir le début d'une révolution ? Kuhn répondrait que le diagnostic de crise est largement rétrospectif : on ne sait qu'après coup si l'anomalie était obstinée et si une alternative s'est imposée.",
        },
        {
          b: "h",
          t: "Un cas d'étude : la révolution copernicienne",
        },
        {
          b: "p",
          t: "Kuhn lui consacre un livre entier (1957). Quatre leçons s'en dégagent, que le cycle précédent éclaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les frontières du paradigme sont floues", t: "Le paradigme aristotélo-ptoléméen tolère des changements internes (le nombre de sphères, les excentriques, les épicycles) mais pas la mobilité de la Terre : la position centrale de la Terre en fait partie, comme sa physique du mouvement naturel." },
            { titre: "L'observation est lue par le paradigme", t: "Une étoile nouvelle surgit en 1572 : Tycho Brahe montre qu'elle est au-delà de la Lune, dans les cieux supposés immuables. Kuhn note que des astronomes chinois, sans dogme de l'immutabilité des cieux, avaient consigné de tels astres bien plus tôt : le fait était disponible, c'est le cadre qui décidait de le voir." },
            { titre: "La science normale a un rôle positif", t: "Les scolastiques, en travaillant la physique d'Aristote, ont mis au jour des difficultés. Sans ce travail de précision, il n'y aurait pas eu d'anomalies à dépasser." },
            { titre: "Ce qui est une question scientifique dépend du paradigme", t: "« Quelle est la masse des planètes ? » n'est pas une question scientifique dans le cadre aristotélicien, où les planètes ne sont pas des corps pesants du même genre que les corps terrestres. Elle devient centrale chez Newton, pour qui toute matière s'attire." },
          ],
        },
        {
          b: "histoire",
          titre: "Une crise de l'astronomie ptoléméenne dans le monde de l'islam",
          t: [
            "Le modèle de Ptolémée (*Almageste*, IIe siècle) a été critiqué de l'intérieur bien avant Copernic. Ibn al-Haytham (Alhazen, vers 965 - vers 1040), dans ses *Doutes sur Ptolémée* (*al-Shukūk ʿalā Baṭlamyūs*), reproche à l'équant de violer le principe même qu'il prétend servir, celui du mouvement circulaire uniforme. À l'observatoire de Marāgha (fondé en 1259), Naṣīr al-Dīn al-Ṭūsī (1201-1274) invente, dans son *Mémorial d'astronomie* (*Tadhkira fī ʿilm al-hayʾa*), un dispositif de deux cercles qui engendre un mouvement rectiligne, le **couple de Ṭūsī**. À Damas, Ibn al-Shāṭir (vers 1304 - vers 1375) construit un modèle lunaire et planétaire sans équant.",
            "Ces constructions sont mathématiquement équivalentes à celles que Copernic emploiera au XVIe siècle ; comment elles lui sont parvenues reste discuté. Dans les termes de Kuhn, on assiste à un travail de science normale qui, en cherchant à réparer le paradigme (retrouver l'uniformité du mouvement), l'a fragilisé sans le renverser : l'héliocentrisme n'est pas sorti de cette crise-là.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: [
            "Si les paradigmes changent, que devient le rapport d'un texte révélé à la science de son époque ? La tradition islamique a vu le problème. Al-Ghazālī (1058-1111), dans *Al-Munqidh min al-ḍalāl* (« Ce qui délivre de l'égarement »), juge qu'on nuit à la religion en croyant la défendre par le rejet de démonstrations établies, comme l'explication des éclipses : l'adversaire sait alors que ce rejet est faux et en conclut que la religion l'est aussi. Ibn Rushd (Averroès, 1126-1198), dans le *Traité décisif* (*Faṣl al-maqāl*), pose que la démonstration ne peut contredire la révélation et que, si l'apparence du texte heurte un résultat démontré, on interprète (*taʾwīl*).",
            "Lis alors ce verset, où le Coran énumère les astres sans dire lequel est au centre : « وَهُوَ ٱلَّذِى خَلَقَ ٱلَّيْلَ وَٱلنَّهَارَ وَٱلشَّمْسَ وَٱلْقَمَرَ كُلٌّ فِى فَلَكٍ يَسْبَحُونَ ». Traduction : « C'est Lui qui a créé la nuit et le jour, le soleil et la lune ; chacun vogue dans une orbite. » (Coran, 21 : 33.) Le mot *falak* a été compris, selon les commentateurs et les époques, comme sphère, orbite ou cours : le texte ne tranche pas entre les modèles du monde. La leçon de Kuhn s'ajoute à celle des savants cités : lier l'exégèse d'un verset à la théorie scientifique du moment, c'est la lier à un paradigme qui peut changer. Cela ne rend pas la science arbitraire (voir plus bas) ; cela invite à distinguer ce qui est démontré, ce qui est hypothèse bien corroborée et ce que dit le texte.",
          ],
        },
        {
          b: "h",
          t: "Une révolution change-t-elle les faits ?",
        },
        {
          b: "p",
          t: "On résume souvent Kuhn par une première thèse : théories, énoncés, faits observés et expérience forment un tout solidaire (le paradigme) ; changer de paradigme change aussi la description des faits, et l'assimilation d'un fait d'un type nouveau est plus qu'un simple ajout. Reconstruction de l'argument :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Faits, énoncés et théorie constituent un système solidaire, le paradigme.",
            "Quand des faits ne s'expliquent pas dans le système, on change de système.",
            "Le nouveau système change aussi la description des faits.",
            "Donc une révolution modifie ce que l'on tient pour des faits.",
          ],
        },
        {
          b: "ex",
          titre: "« Le Soleil se lève à l'est »",
          t: "Dans le cadre géocentrique, c'est un fait : le Soleil tourne autour de la Terre, et l'on calcule son mouvement. Dans le cadre héliocentrique, le Soleil ne se lève pas : c'est la Terre qui tourne, et la phrase devient une description de l'apparence, non du mouvement. La même observation reçoit un autre statut.",
        },
        {
          b: "piege",
          titre: "De « les faits changent » à « il n'y a pas de réel »",
          t: "Certains exposés concluent que la science ne traite que d'une réalité qu'elle construit, qu'il n'y a pas de réalité extérieure. Cela dépasse ce que dit Kuhn, qui ne nie pas le monde, mais dit que ce qu'on en retient comme fait dépend du paradigme. Passer de la dépendance à la construction pure demande un argument supplémentaire : celui du constructivisme (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le constructivisme).",
        },
        {
          b: "h",
          t: "Toute avancée majeure est-elle une révolution ?",
        },
        {
          b: "p",
          t: "L'archétype de la révolution kuhnienne est le passage du géocentrisme à l'héliocentrisme, d'un monde immobile à un monde en mouvement. Mais tout grand changement est-il de ce type ? Un auteur objecte avec la **tectonique des plaques** (années 1960, après la dérive des continents d'Alfred Wegener, 1912-1915) : elle a transformé en profondeur la géologie et les pratiques, sans rendre faux ce qui était établi auparavant (la stratigraphie, la paléontologie, les cartes). Il en conclut que les changements importants ne sont pas tous des révolutions au sens de Kuhn.",
        },
        {
          b: "rem",
          titre: "Un exemple discuté",
          t: "Des historiens répondent que la tectonique des plaques a bien remplacé un cadre (la permanence des continents et des océans, ou fixisme) par un autre, incompatible, et que cela suffit à la ranger parmi les révolutions ; la communauté de géologues y a résisté, certains géologues soviétiques, Vladimir Belousov en tête, longtemps. Le désaccord porte sur ce qui compte comme « rendre faux » : Kuhn lui-même admet qu'une théorie nouvelle conserve une grande part des solutions de problèmes de l'ancienne. L'exemple montre surtout que la notion de révolution, si on la rend trop large, perd son pouvoir de discrimination.",
        },
        {
          b: "h",
          t: "Remarques et discussion",
        },
        {
          b: "liste",
          items: [
            "**Un critère de scientificité différent de Popper.** Pour Kuhn, une discipline est une science mûre si elle possède un paradigme ; la falsification n'est pas son critère de démarcation (voir « Réfutabilité, démarcation et critique de la falsification »).",
            "**Le changement de paradigme réinterprète les anciennes observations** : ce qui était preuve devient curiosité, et inversement.",
            "**Le progrès n'est pas continu.** Les manuels, rédigés après coup dans le langage du paradigme vainqueur, donnent une image cumulative et font oublier les révolutions : c'est ce que Kuhn appelle leur invisibilité. Il compare cette image à celle d'un prospectus touristique, qui ne dit pas la vie d'un pays.",
            "**La formation par manuels récents**, sans lecture de textes historiques, reflète la confiance du chercheur normal dans son paradigme : il apprend à résoudre des énigmes, non à se demander si le cadre est justifié.",
          ],
        },
        {
          b: "p",
          t: "La théorie de Kuhn a été critiquée de deux façons opposées. Pour les uns, elle est trop sociologique ou psychologique : Lakatos y voyait de la « psychologie des foules ». Pour les autres, elle ne guide pas le chercheur : elle décrit plus qu'elle ne prescrit. Kuhn répond qu'il décrit, mais que la description a des conséquences normatives, par exemple la valeur de la science normale. Elle a aussi nourri de nombreuses lectures plus ou moins relativistes dont il s'est toujours défendu (voir « Faillibilisme et histoire des réfutations », carte des positions). Kuhn dit avoir été inspiré par les expériences de Jean Piaget sur la manière dont l'enfant conçoit le mouvement, qui lui ont suggéré qu'on passe d'une conception à une autre par restructuration, non par simple addition.",
        },
        {
          b: "retenir",
          t: [
            "Le cycle de Kuhn : préscience, science normale, anomalies, crise, révolution, nouvelle science normale (les trois dernières phases se répètent).",
            "La science normale est non critique et résout des énigmes ; cette confiance est nécessaire à l'accumulation de résultats détaillés.",
            "On n'abandonne pas un paradigme à cause d'une anomalie, mais pour un autre paradigme ; la crise est un diagnostic le plus souvent rétrospectif.",
            "Une révolution change les questions, les méthodes et la description même des faits, sans que Kuhn nie le réel.",
            "Tout grand changement n'est pas une révolution au sens de Kuhn ; la notion perd son sens si on l'élargit trop.",
          ],
        },
      ],
    },
    {
      id: "paradigme",
      titre: "Qu'est-ce qu'un paradigme ?",
      blocs: [
        {
          b: "def",
          titre: "paradigme",
          t: [
            "Le mot grec *paradeigma* signifie *modèle*, *exemple*. Chez Platon, les Formes sont les modèles éternels sur lesquels le démiurge façonne le monde sensible (*Timée*, 28a). Chez Aristote, le *paradeigma* est l'exemple employé comme argument, un raisonnement de cas à cas (*Rhétorique*, II, 20) ; le site traite ce sens dans le chapitre « Les schémas d'argumentation, un par un » de la logique « Argumentation formelle ».",
            "Chez Kuhn (1962), un **paradigme** est un modèle de travail scientifique réel (lois, théories, applications, dispositifs expérimentaux) qui donne naissance à des traditions de recherche cohérentes. C'est, en même temps, l'ensemble des convictions partagées par une communauté scientifique et le noyau dur de sa discipline : si une expérience contredit le paradigme, c'est ailleurs qu'on cherche l'erreur. Il joue donc deux rôles, **programme de recherche** (il dit quoi chercher et comment) et **vision du monde** (il dit ce qu'il y a). Exemple : l'astronomie de Ptolémée.",
          ],
        },
        {
          b: "piege",
          titre: "Un mot au sens flottant",
          t: [
            "Kuhn emploie le terme en sens multiples dans l'édition de 1962 : la philosophe Margaret Masterman a recensé plus de vingt usages (de « découverte scientifique véritable » à « ensemble de croyances et d'idées préconçues »). Il en a conscience : dans la *Postface* de 1969, il distingue deux sens, plus précis, et propose de réserver « paradigme » à l'un d'eux. Beaucoup de textes, y compris cités sur ce site, emploient « paradigme » au sens large de cadre conceptuel ; garde en tête ce flottement.",
            "Autre précaution : le « noyau dur » d'un paradigme, au sens de Kuhn, n'est pas le « noyau dur » d'un programme de recherche, au sens de Lakatos (voir la dernière section du chapitre et « Progrès, vérisimilitude et démonstration dialectique »).",
          ],
        },
        {
          b: "h",
          t: "Les deux sens de la Postface de 1969",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les exemples communs (exemplars)", t: "Des solutions concrètes à des problèmes, que l'étudiant apprend comme modèles : le plan incliné, le pendule conique, les orbites de Kepler ; en laboratoire, le vernier, le calorimètre, le pont de Wheatstone. Après en avoir assimilé un certain nombre, l'étudiant reconnaît dans un problème nouveau des forces, des masses, des contraintes, et sait écrire le formalisme qui convient. Les exemples forment ainsi la base commune de la formation et conditionnent la perception des problèmes." },
            { titre: "La matrice disciplinaire", t: "L'ensemble de ce que partagent les praticiens d'une discipline (*disciplinaire* : leur possession commune ; *matrice* : des éléments ordonnés de plusieurs sortes). Kuhn y range quatre composantes : généralisations symboliques, engagements métaphysiques et modèles, valeurs, exemples communs." },
          ],
        },
        {
          b: "p",
          t: "Voici ces quatre composantes de la matrice disciplinaire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Généralisations symboliques", t: "Expressions employées sans discussion par les membres du groupe, aisément mises en forme logique (« pour tous *x*, *y*, *z*, *Φ*(*x*, *y*, *z*) » est leur schéma), en symboles (*f = ma* ; *I = V/R*, la loi d'Ohm) ou en mots (« l'action est égale à la réaction »). Ce sont les lois-schémas du paradigme : on ne les discute pas, on les spécialise à chaque problème." },
            { titre: "Engagements métaphysiques et modèles", t: "Croyances sur ce qu'il y a et sur ce qu'on peut en dire. Les modèles peuvent être heuristiques (un circuit électrique vu comme un système hydrodynamique ; un gaz comme des billes microscopiques) ou objets d'adhésion métaphysique (la chaleur est l'énergie cinétique de particules ; tous les phénomènes tiennent au mouvement d'atomes qualitativement neutres dans le vide)." },
            { titre: "Valeurs", t: "Ce qui rend une théorie bonne, partagé même quand les paradigmes diffèrent : précision, cohérence, simplicité… On les étudie en détail dans la section sur les cinq critères de Kuhn." },
            { titre: "Exemples communs", t: "Les solutions-modèles ci-dessus : ce sont elles qui apprennent à voir un problème nouveau comme semblable à un problème déjà résolu." },
          ],
        },
        {
          b: "h",
          t: "Le paradigme selon Panis : des normes et un contenu",
        },
        {
          b: "p",
          t: "Sébastien Panis (*La démonstration dialectique*, thèse de 2007) emploie « paradigme » au sens moderne de matrice disciplinaire et le reconstruit en deux ensembles de paramètres. Il l'assimile à ce que Popper et Lakatos appellent un « programme scientifique de recherche » ; l'équivalence n'est qu'approximative, car le programme de Lakatos est une suite de théories avec une heuristique, alors que le paradigme de Kuhn inclut une communauté et des exemples (voir « Progrès, vérisimilitude et démonstration dialectique »).",
        },
        {
          b: "def",
          titre: "paradigme (selon Panis)",
          t: "Un **paradigme scientifique** se définit par deux ensembles : (1) des **normes**, c'est-à-dire des règles formelles de l'activité scientifique (ce qu'est la science, les critères de validité, les règles de la recherche) ; (2) un **contenu théorique** (postulats sur le monde, généralisations symboliques, exemples communs).",
        },
        {
          b: "cartes",
          items: [
            { titre: "La définition de la science", t: "Chaque paradigme dit ce qui compte comme science. Au Moyen Âge, la théologie est une *scientia* (Thomas d'Aquin, *Somme théologique*, I, q. 1, a. 2) et l'astrologie accompagne l'astronomie ; un autre paradigme les exclut, et les disciplines exclues deviennent des pseudo-sciences (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur la science et les sciences)." },
            { titre: "Les règles de la recherche", t: "Où chercher et avec quels moyens : un livre sacré, le monde sensible, des simulations informatiques." },
            { titre: "Les critères de validité", t: "Ce que le site appelle prétentions à la validité : reconnaissance intersubjective, simplicité, justification, précision… avec, pour chaque paradigme, leurs définitions propres et leurs priorités. Le paradigme géocentrique privilégie la cohérence externe (la chute des pierres, la physique terrestre) au détriment parfois de la précision ; le paradigme relativiste privilégie la précision des prédictions, quitte à devoir vivre avec une relativité générale incompatible avec la physique quantique." },
          ],
        },
        {
          b: "p",
          t: "Les définitions de ces critères varient d'un paradigme à l'autre. La *reconnaissance intersubjective* peut être l'accord de la communauté ecclésiastique, du plus grand nombre ou des seuls spécialistes. La *simplicité* peut être la perfection de l'univers lui-même ou l'exclusion maximale des hypothèses ad hoc. L'*exactitude* peut passer par des formules mathématiques ou par le langage ordinaire (Kuhn, *Postface*, 1969).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Postulats sur le monde", t: "Un univers harmonieux « qui fait toujours bien les choses » (la nature ne fait rien en vain, Aristote, *Du ciel*, I, 4) ou un chaos qui ne s'ordonne qu'asymptotiquement ; des partages comme sublunaire et supralunaire, microscopique et macroscopique, hautes et moyennes températures, ou, à l'inverse, l'homogénéité de l'univers." },
            { titre: "Généralisations symboliques", t: "Les lois-schémas du paradigme (voir la carte précédente)." },
            { titre: "Exemples communs", t: "Les problèmes-modèles résolus avec succès, qui servent à résoudre les suivants." },
          ],
        },
        {
          b: "h",
          t: "Les composantes se déterminent l'une l'autre",
        },
        {
          b: "p",
          t: "Ces paramètres ne sont pas indépendants. Résoudre certains problèmes fait privilégier une généralisation symbolique, qui à son tour formule et fait percevoir les problèmes suivants. Le statut des postulats dépend des normes : si la science doit rendre compte de la réalité en soi, ce sont des réalités ; si elle doit seulement prédire avec exactitude, ils ont un statut heuristique (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le réalisme scientifique et l'instrumentalisme). Inversement, les exemples communs orientent les normes : si les exemples sont des observations, les critères seront empiriques ; si ce sont des constructions de géométries nouvelles, les critères seront mathématiques.",
        },
        {
          b: "p",
          t: "Un même paradigme peut en outre abriter plusieurs positions concurrentes : plusieurs théories du supralunaire chez Aristote, des interprétations contradictoires de la relativité générale. L'incommensurabilité (étudiée plus bas) limite donc la concurrence entre paradigmes sans l'abolir à l'intérieur de chacun. Les paradigmes se succèdent : en astronomie, géocentrique, héliocentrique, relativiste ; en physique, aristotélicien, newtonien, einsteinien.",
        },
        {
          b: "retenir",
          t: [
            "« Paradigme » vient du grec *paradeigma* (modèle) ; chez Kuhn il a plus de vingt usages en 1962, ramenés en 1969 à deux : les exemples communs et la matrice disciplinaire.",
            "La matrice disciplinaire réunit des généralisations symboliques, des engagements métaphysiques et modèles, des valeurs et des exemples communs.",
            "Chez Panis : des normes (définition de la science, règles de recherche, critères de validité) et un contenu théorique ; les composantes se déterminent réciproquement.",
            "Un paradigme peut contenir plusieurs théories rivales ; les paradigmes se succèdent.",
          ],
        },
      ],
    },
    {
      id: "concurrence",
      titre: "Positions concurrentes et conditions de comparabilité",
      blocs: [
        {
          b: "p",
          t: "Choisir entre deux théories suppose qu'on puisse les comparer. Mais toutes les paires de théories ne s'y prêtent pas : la relativité générale et la théorie de la justice de Rawls ne sont pas rivales. Il faut donc dire à quelles conditions deux positions *se font concurrence*. Les mots de base (position, concurrence, problème, critère de préférence) sont définis dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » et dans la section « La dialectique comparative de Panis » du chapitre « Dialogue et dialectique » de la logique « Argumentation formelle ». On ne les redéfinit pas ; on précise ici les **conditions de comparabilité**, qui sont ce que la thèse de l'incommensurabilité met en cause.",
        },
        {
          b: "p",
          t: "Un rappel suffit pour la suite : une position n'est ni un auteur, ni une œuvre, ni un courant. Le critère ne confronte pas « la psychanalyse » et « la psychologie », ensembles trop larges dont la valeur varie d'un sujet à l'autre, mais leurs théories de l'épilepsie, par exemple. Évaluer d'un bloc un discours qui traite à la fois de plusieurs sujets ou de plusieurs points de vue n'a pas de sens.",
        },
        {
          b: "h",
          t: "Incompatibilité et identité minimale",
        },
        {
          b: "def",
          titre: "positions concurrentes (première approche)",
          t: "Deux positions sont **concurrentes** quand elles comportent des propositions incompatibles : l'une pose un espace plat (Newton), l'autre un espace courbe (relativité générale).",
        },
        {
          b: "p",
          t: "Il ne suffit pas que l'une englobe l'autre pour qu'elles cessent d'être rivales. La relativité restreinte (qui laisse l'espace non courbe) est un cas particulier de la relativité générale (qui le courbe) : on peut ranger l'une sous l'autre, et pourtant elles diffèrent par ce que la seconde pose en plus. De même un ensemble de propositions A et le même ensemble augmenté d'un ensemble B (des hypothèses ad hoc, par exemple) sont deux positions distinctes, comparables selon ce que B ajoute.",
        },
        {
          b: "p",
          t: "L'incompatibilité suppose, à l'inverse, un point commun. « Il ne faut pas mentir » et « La Terre est approximativement ronde » ne se contredisent pas et ne se comparent pas : elles n'ont pas le même sujet. « L'espace physique est plat » et « L'espace physique est courbe » ont le même sujet, donc se comparent. Les positions concurrentes sont incompatibles *et* ont des points communs, qui résident dans le sujet traité, le domaine d'objet. On retrouve ici la réserve d'Aristote : pour contredire, il faut parler de la même chose, sous le même rapport.",
        },
        {
          b: "h",
          t: "L'exception de Putnam : même objet, sujets différents",
        },
        {
          b: "ex",
          titre: "La côte bretonne",
          t: "Quelle est la longueur de la côte bretonne ? Elle diffère selon qu'on la mesure en promeneur, en fourmi, en hélicoptère ou par satellite : plus l'échelle diminue, plus la longueur augmente (Benoît Mandelbrot en tire en 1967 sa réflexion sur les courbes fractales, à propos de la côte de la Grande-Bretagne). Se demander quelle mesure est la meilleure indépendamment de toute perspective n'a pas de sens : la carte du satellite sert aux cargos, celle de l'hélicoptère ou du randonneur à ceux qui marchent.",
        },
        {
          b: "ex",
          titre: "La pièce et ses descriptions",
          t: "Une pièce se décrit par des chaises et un bureau, ou par des particules et des champs. L'une convient si l'on s'interroge sur sa valeur marchande, l'autre sur sa radioactivité. Hilary Putnam (*Le réalisme à visage humain*, 1990 ; *Ethics without Ontology*, 2004) en tire que deux descriptions de ce genre peuvent être justes toutes deux : une théorie de l'action à distance et une théorie des champs peuvent aussi, dit-il, être toutes deux justes (c'est sa « relativité conceptuelle »).",
        },
        {
          b: "def",
          titre: "objet et sujet d'une proposition",
          t: [
            "L'**objet** est la chose dont on parle (le contenu de la pièce, la côte). Le **sujet** est ce qui est précisément traité à son propos : le contenu à l'échelle microscopique ou à celle des perceptions humaines ; la côte à telle ou telle échelle.",
            "Ce « sujet » n'est pas le sujet grammatical. « L'échelle d'une carte satellite est plus appropriée pour les cargos » et « L'échelle d'une carte de randonnée est plus appropriée pour les cargos » ont des sujets grammaticaux différents, mais traitent du même sujet au sens de Panis (ce qui convient aux cargos) : elles sont concurrentes.",
          ],
        },
        {
          b: "p",
          t: "Deux descriptions peuvent donc porter sur le même objet sans avoir le même sujet, et alors ne pas être rivales. Ce que l'on met en concurrence, ce ne sont pas les descriptions elles-mêmes, mais des jugements de pertinence relatifs à un même but : « l'échelle A est plus adéquate pour l'objectif O1 » contre « l'échelle B est plus adéquate pour l'objectif O1 » ; ou « le point de vue A est plus utile pour O1 » contre « le point de vue B est plus utile pour O1 ». Condition de concurrence : objet et sujet communs.",
        },
        {
          b: "h",
          t: "Concurrentes selon Popper, et selon Panis",
        },
        {
          b: "def",
          titre: "positions concurrentes (définition retenue)",
          t: [
            "Pour Popper (*La connaissance objective*, 1972), la question de la préférence ne surgit que relativement à un ensemble de théories qui se présentent comme des **solutions à un même problème**. Panis traduit dans son vocabulaire : des positions sont concurrentes quand leurs **prétentions à la validité** (sujet, mode de la copule) sont identiques, mais qu'elles les satisfont différemment. Newton et Einstein ont le même sujet (l'espace et le mouvement) et le même mode descriptif.",
            "Cette définition s'étend : les prétentions *immanentes* (celles de toute position, comme la non-contradiction) étant nécessairement communes, seul le volet sémantique distingue les positions comparables. Deux positions sont concurrentes si elles sont **identiques en tout ou partie** de leurs prétentions à la validité, mais **opposées dans la manière d'y satisfaire**, y compris pour les prétentions fondamentales.",
          ],
        },
        {
          b: "p",
          t: "Le « en partie » compte. Popper (*La connaissance objective*, p. 58 de l'édition française) accepte que deux théories soient concurrentes si elles proposent des solutions à au moins quelques problèmes communs, même si chacune en résout d'autres. Exemple : la physique de Démocrite et la physique quantique visent toutes deux à décrire la structure de la matière ; la seconde rencontre des problèmes que la première ne se posait pas. Elles peuvent rencontrer des problèmes différents, voire incommensurables, tout en formulant au moins une prétention à la validité commune. C'est plus vrai encore si l'une résout des problèmes de l'autre.",
        },
        {
          b: "h",
          t: "Quand deux positions ne se comparent pas",
        },
        {
          b: "p",
          t: "La relativité générale et la théorie de la justice de John Rawls (*Théorie de la justice*, 1971) n'ont pas le même domaine d'objet : l'une est descriptive, l'autre normative. Elles ne sont pas concurrentes. On peut, en extrayant leurs présupposés et leurs implications, construire des « philosophies » concurrentes, mais ce sont de **nouvelles positions**, plus larges, qui n'ont plus les prétentions des positions initiales. Mettre en concurrence une physique et une éthique impose donc ce changement de position.",
        },
        {
          b: "h",
          t: "Deux fausses rivalités : prédictions et abductions",
        },
        {
          b: "p",
          t: "Les prédictions et les abductions semblent contredire cette analyse. « Il pleuvra demain à Paris » et « il ne pleuvra pas » sont rivales, et pourtant aucune n'est réfutée ; de même, plusieurs causes possibles pour les mêmes symptômes. Panis répond en traduisant ces énoncés en termes de probabilité (voir « Induction, abduction, confirmation et probabilité » pour les probabilités elles-mêmes).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "« Il pleuvra demain » signifie en réalité « il est très probable qu'il pleuve » : environ 80 % de chances qu'il pleuve, 20 % qu'il ne pleuve pas.",
            "Deux énoncés probabilistes compatibles (80 % et 20 % pour les deux issues) ne sont pas rivaux.",
            "La concurrence ne naît que si l'on affirme des probabilités incompatibles (80 % contre 30 %, ou contre 100 %) ; elle porte alors sur l'évaluation des probabilités, qu'on peut mettre à l'épreuve (à la longue, par la confrontation des fréquences aux prévisions).",
            "Donc la prédiction n'est pas un contre-exemple.",
          ],
        },
        {
          b: "p",
          t: "Même réponse pour l'abduction : trois hypothèses A, B et C à 33,33 % chacune reviennent à dire « A ou B ou C ». On les reformule en une disjonction unique ; il y a concurrence seulement si les taux diffèrent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Concurrentes", t: "Newton et la relativité générale (espace plat, espace courbe) ; la chimie de Stahl et la chimie moderne (voir plus bas) ; deux évaluations incompatibles de la probabilité d'un même événement." },
            { titre: "Non concurrentes", t: "La relativité générale et Rawls (domaines d'objet différents) ; deux mesures de la côte à des échelles différentes ; deux phrases probabilistes compatibles ; « Il ne faut pas mentir » et « La Terre est ronde »." },
            { titre: "Concurrentes seulement après reconstruction", t: "Une physique et une éthique, en les élargissant en philosophies ; deux descriptions de la pièce, si on les ramène à des jugements de pertinence relatifs à un même but." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Deux positions sont concurrentes si elles ont un sujet et un point de vue communs (ou au moins une prétention à la validité commune) et qu'elles les satisfont de façon opposée.",
            "L'incompatibilité suppose une identité minimale : sans sujet commun, pas de contradiction.",
            "Même objet n'est pas même sujet : des descriptions à des échelles ou selon des buts différents ne sont pas rivales ; ce sont les jugements de pertinence relatifs à un même but qui le sont.",
            "Les prédictions et abductions probabilistes ne sont rivales que si leurs probabilités sont incompatibles.",
          ],
        },
      ],
    },
    {
      id: "incommensurabilite",
      titre: "L'incommensurabilité : thèse, versions, autoréfutations",
      blocs: [
        {
          b: "p",
          t: "Si deux paradigmes ne partagent ni leurs concepts, ni leur perception, ni leurs critères, la comparaison, donc le choix rationnel, semble perdre son terrain. C'est la thèse d'incommensurabilité, que Kuhn et Feyerabend ont mise en avant la même année, 1962. On l'étudie ici avec ses versions, ses conséquences, et les raisons de penser qu'elle ne peut être soutenue dans sa forme radicale.",
        },
        {
          b: "def",
          titre: "commensurable, incommensurable",
          t: "En mathématiques, deux grandeurs sont **commensurables** quand elles ont une commune mesure, c'est-à-dire quand leur rapport est rationnel. Le côté et la diagonale d'un carré ne le sont pas : leur rapport est la racine carrée de 2, irrationnel. La découverte est attribuée par la tradition aux pythagoriciens. Kuhn et Feyerabend transposent le mot : deux paradigmes sont **incommensurables** quand il n'existe aucune mesure commune pour les comparer terme à terme.",
        },
        {
          b: "def",
          titre: "incommensurabilité (sens épistémologique)",
          t: "C'est l'impossibilité de faire coïncider les termes ou les concepts d'un paradigme avec ceux d'un autre : même à résultats identiques, deux paradigmes ne se déduisent pas l'un de l'autre. Les tenants de deux paradigmes rivaux discutent difficilement, car les termes n'ont de sens que dans leur paradigme.",
        },
        {
          b: "ex",
          titre: "« Masse » chez Newton et chez Einstein",
          t: [
            "1. Le sens des termes théoriques dépend du paradigme. 2. « Masse » n'a pas le même sens chez Newton, où elle est une propriété intrinsèque des corps, et chez Einstein, où elle est liée à l'énergie. 3. Donc les débats entre paradigmes ne se résolvent pas par une comparaison neutre de leurs énoncés.",
            "Même forme, sens différent : la formule d'un paradigme, reprise dans l'autre, ne dit pas la même chose. Les équations de la mécanique newtonienne s'obtiennent comme limite de la relativité restreinte pour les petites vitesses ; mais on y obtient des équations de même forme, non les lois de Newton avec le sens que leurs termes y avaient (c'est l'objection de Kuhn et de Feyerabend à la thèse que Newton serait « réductible » à Einstein). Le lien avec la théorie du sens et de la référence est dans le chapitre « Sens, référence, vérité et signification » du domaine « Philosophie du langage ».",
          ],
        },
        {
          b: "h",
          t: "Trois composantes, plusieurs versions",
        },
        {
          b: "cartes",
          items: [
            { titre: "(A) Conceptuelle", t: "Irréductibilité des concepts d'un paradigme à ceux d'un autre. On ne remplace pas « mouvement » chez Aristote (*kinēsis* : tout changement, y compris l'altération et la croissance) par un équivalent newtonien (changement de lieu)." },
            { titre: "(B) Perceptive", t: "Les adeptes voient autrement : les mêmes stimuli, selon Kuhn dans ses textes tardifs, leur présentent des données différentes." },
            { titre: "(C) Évaluative", t: "Les critères d'évaluation diffèrent : chaque paradigme satisfait les critères qu'il dicte et non ceux de son rival." },
          ],
        },
        {
          b: "p",
          t: "Feyerabend les résume ainsi dans *Contre la méthode* (1975 ; traduction française en 1979). Il dit n'avoir toujours voulu dire, dans ses premiers textes (« Explanation, Reduction and Empiricism », 1962), que la composante (A) : l'impossibilité de réduire les concepts d'une théorie à ceux d'une autre, donc l'absence de **relation déductive** entre elles, ce qu'il appelle une « disjonction déductive ». Kuhn avance les trois ; puis, dans les années 1980, il l'allège en une **incommensurabilité locale**, qui ne touche qu'un sous-ensemble de termes interdéfinis, sans interdire la comparabilité globale ni l'apprentissage de l'autre paradigme (on l'apprend comme une seconde langue, on l'*interprète* sans le *traduire*). Feyerabend, à l'inverse, durcit sa position en y ajoutant (C). Ils convergent donc à la fin, l'un par allègement, l'autre par durcissement.",
        },
        {
          b: "p",
          t: "Une formulation plus forte circule souvent : un paradigme serait comme une langue intraduisible sans un troisième langage, il n'y aurait pas de langage d'observation pur, et la vérité d'une science dépendrait plus de la cohérence de sa langue que d'un rapport au réel extérieur. Cette version dépasse ce que dit Kuhn, qui admet des comparaisons partielles. Le projet d'un langage d'observation neutre (positivisme logique) repose lui-même sur une théorie de la perception (voir « Faillibilisme et histoire des réfutations », section sur l'observation chargée de théorie).",
        },
        {
          b: "h",
          t: "« Dans des mondes différents »",
        },
        {
          b: "p",
          t: "Kuhn écrit que les adeptes de paradigmes concurrents pratiquent leur métier « dans des mondes différents ». Feyerabend va jusqu'à dire que les systèmes conceptuels nouveaux ne partagent pas même un énoncé avec leur prédécesseur. Kuhn nuance plus tard : des membres de communautés différentes se voient présenter des données différentes par les mêmes stimuli. Les notions d'espace et de temps de Newton et d'Einstein sont si différentes qu'on peut se demander si ces auteurs décrivent le même monde.",
        },
        {
          b: "ex",
          titre: "La pierre lâchée du haut d'une tour",
          t: [
            "Feyerabend rapporte (après Galilée, *Dialogue sur les deux grands systèmes du monde*, 1632) l'argument anticopernicien de la tour : la pierre lâchée du sommet tombe au pied de la tour ; si la Terre bougeait, elle tomberait obliquement ; donc la Terre est immobile. Pour comprendre pourquoi cet argument semblait imparable, il faut deux paradigmes du mouvement.",
            "Dans l'interprétation « naturelle » ancienne (paradigme 1), c'est le mouvement d'objets compacts dans un environnement stable de grande étendue : tout mouvement est opérant, et la chute verticale prouve l'immobilité de la Terre. Dans le paradigme 2 (celui de bateaux, de voitures), seul le mouvement relatif opère : la pierre lâchée du mât d'un navire en marche tombe au pied du mât. La chute verticale ne prouve donc que l'absence de mouvement relatif entre le point de départ et la pierre ; elle est compatible avec une Terre mobile.",
            "L'argument est réfuté par un changement d'interprétation (la relativité galiléenne du mouvement), non par un fait nouveau. Pour l'usage de cet argument comme exemple d'excès d'hypothèses, voir « Induction, abduction, confirmation et probabilité ».",
          ],
        },
        {
          b: "h",
          t: "Les trois conséquences que l'on en tire",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Mêmes mots, concepts différents", t: "« Mouvement » chez Aristote et chez Newton ; « décrire » : Aristote cherche les causes, Newton une formule. Le risque est le malentendu : on croit parler de la même chose en traitant d'objets ou de points de vue différents. Deux personnes qui perçoivent différemment une situation avec le même vocabulaire emploient forcément les mots différemment (Kuhn). L'« honneur » chez Homère et chez nous en est un cas, selon Feyerabend." },
            { titre: "2. Pas de concurrence entre paradigmes", t: "Les critères de validité d'un paradigme ne se traduisent pas dans l'autre ; les positions ne se comparent qu'à l'intérieur d'un paradigme. Kuhn parle de dialogue de sourds : chaque paradigme satisfait les critères qu'il dicte, et la défense d'un paradigme est circulaire. Exemple : la querelle de Proust et de Berthollet (1799-1808) sur la composition constante des corps." },
            { titre: "3. Persuasion ou force", t: "Si la préférence rationnelle est impossible, un paradigme ne s'impose que par la persuasion de masse ou la force. La communauté scientifique serait un état de nature où survivent les plus agressifs. Kuhn : la supériorité d'une théorie ne se prouve pas par la discussion, chaque parti doit convertir l'autre. Feyerabend : les instruments disponibles sont les pouvoirs de la rhétorique ; si l'on n'accepte que des raisons objectives, il faut être tolérant, car elles n'existent pas." },
          ],
        },
        {
          b: "p",
          t: "La seconde conséquence se met en argument, avec ses prémisses :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La concurrence suppose des prétentions communes à la validité.",
            "Les critères de validité d'un paradigme ne se traduisent pas dans un autre.",
            "Donc la concurrence est impossible entre paradigmes.",
            "Donc chaque paradigme s'argumente en cercle, par ses propres critères.",
          ],
        },
        {
          b: "p",
          t: "On a aussi invoqué ces conséquences pour expliquer la victoire de la relativité générale : par le talent rhétorique de ses défenseurs et la pression socio-économique, plus que par des raisons (c'est une thèse que Lee Smolin soulève à propos de la physique contemporaine, *Rien ne va plus en physique !*, 2006).",
        },
        {
          b: "h",
          t: "Les objections à l'incommensurabilité",
        },
        {
          b: "h",
          t: "Objection 1 : la mathématique est un langage commun",
        },
        {
          b: "p",
          t: "Les théories sont souvent traduisibles en langage mathématique, dont les symboles (le signe d'égalité, le nombre 36, le nombre π) gardent leur sens d'un paradigme à l'autre : elles échapperaient à l'incommensurabilité. Panis répond en deux temps. D'abord, toutes les théories ne sont pas mathématisables (la théorie aristotélicienne du mouvement, avec le « premier moteur » et le « moteur mû »). Ensuite, les symboles ont la même forme mais pas le même sens physique : chez Newton la masse est une propriété intrinsèque des choses, chez Einstein elle dépend de l'énergie des corps.",
        },
        {
          b: "h",
          t: "Objection 2 : traduction, indétermination et compréhension",
        },
        {
          b: "p",
          t: "On rapproche parfois l'incommensurabilité de l'indétermination de la traduction de Quine (*Le mot et la chose*, 1960 : le « gavagai » du linguiste ne se fixe pas) et du scepticisme sur la compréhension d'autrui. Mais Panis note que le **contenu véritable** de la thèse serait le même si la traduction n'entraînait aucune déformation et si la compréhension était absolument garantie. Certains paradigmes ont des prétentions à la validité si différentes qu'elles ne se comparent pas : la physique d'Aristote cherche les causes réelles du mouvement, celle de Newton des moyens de le calculer et de le prédire. On ne peut pas non plus comparer une théorie normative de la justice sociale avec une théorie descriptive du développement des cellules végétales. Voir « Langage, pensée, cognition et traduction » pour l'indétermination elle-même, et la section sur le langage commun dans « Sens, référence, vérité et signification ».",
        },
        {
          b: "p",
          t: "Une objection plus générale vient de Donald Davidson (« Sur l'idée même d'un schème conceptuel », 1974) : l'idée de schèmes conceptuels intraduisibles est incohérente, car pour reconnaître qu'un système est un langage, il faut déjà pouvoir le traduire au moins en partie dans le nôtre. Karl Popper, de son côté, soutient (*Le mythe du cadre*) que le cadre n'est une prison que si on le tient pour tel : la discussion entre cadres est difficile mais non impossible.",
        },
        {
          b: "h",
          t: "Sens modéré et sens radical",
        },
        {
          b: "def",
          titre: "incommensurabilité modérée",
          t: "Ce n'est pas l'impossibilité de formuler un paradigme dans le langage courant, ni l'intraductibilité des termes, mais la **non-identité des référents** (le sujet, le contenu) et du point de vue sur ce sujet (les prétentions à la validité, les normes). Cette thèse met en garde contre la mise en concurrence imprudente de positions qui ne traitent pas du même sujet ou le traitent de points de vue différents. Des positions peuvent dissimuler un sujet commun sous des termes différents, et inversement. Elle est moins une réfutation de la comparaison qu'une contribution aux conditions de la concurrence : c'est la lecture constructive de Panis.",
        },
        {
          b: "p",
          t: "Précision de vocabulaire : « comparer » veut dire « mettre en concurrence », non « hiérarchiser ». Deux thèses emboîtées : (T1) il est impossible de mettre en concurrence deux paradigmes ; (T2) il est impossible de les hiérarchiser. La seconde présuppose la première : on ne hiérarchise que ce qu'on a d'abord mis en concurrence.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "Hiérarchiser ($p$) suppose de mettre en concurrence ($q$), qui suppose au moins une prétention commune ($r$). Si deux paradigmes n'ont aucune prétention commune ($¬r$), on ne peut pas les hiérarchiser ($¬p$). La thèse radicale doit donc établir $¬r$ pour tout couple de paradigmes : c'est précisément ce que les autoréfutations ci-dessous contestent.",
        },
        {
          b: "p",
          t: "L'incommensurabilité **radicale** soutiendrait que, pour *tout* couple de paradigmes, il n'y a ni sujet ni point de vue communs. Elle se heurte à trois autoréfutations.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Autoréfutation 1 : Kuhn lui-même", t: "Kuhn construit, dans *La structure des révolutions scientifiques*, un nouveau paradigme de l'histoire des sciences, et dit que « quelque chose ne va pas » dans le paradigme traditionnel. Si l'on ne peut prouver qu'un paradigme est meilleur, il ne peut prouver que sa théorie l'est : il ne peut que persuader. La thèse se relativise elle-même (contradiction performative et conceptuelle)." },
            { titre: "Autoréfutation 2 : le progrès", t: "Kuhn admet un progrès (« comment se fait-il qu'un changement de paradigme produise toujours un instrument plus parfait, en quelque sens ? »). Or le progrès suppose de hiérarchiser donc de comparer. Version radicale et idée de progrès sont incompatibles." },
            { titre: "Autoréfutation 3 : les disciplines", t: "Si les disciplines se définissent par leurs prétentions à la validité et que les paradigmes n'en partageaient aucune, on ne pourrait ni distinguer des disciplines ni parler de « la physique d'Aristote » et de « la physique d'Einstein ». Parler de « physique » à travers les paradigmes présuppose un point commun, donc une comparabilité minimale. Elle vaut aussi contre Feyerabend : si aucune objection commune n'était possible, il serait contradictoire de parler de physiques qui se succèdent." },
          ],
        },
        {
          b: "argument",
          premisses: ["p → ¬q", "q"],
          conclusion: "¬p",
          legende: "Deuxième autoréfutation : $p$ « l'incommensurabilité radicale est vraie », $q$ « on peut hiérarchiser des paradigmes (il y a un progrès) ». Si $p$ entraîne que la hiérarchie est impossible et que Kuhn admet la hiérarchie, alors $p$ doit être rejetée.",
        },
        {
          b: "h",
          t: "Il y a eu des comparaisons réussies",
        },
        {
          b: "p",
          t: "Au moins certains paradigmes sont donc comparables. La confrontation entre le paradigme aristotélicien et la physique moderne n'a pas été un dialogue de sourds : chaque partie a renforcé ou corrigé ses positions sous la pression des arguments adverses, et la victoire de l'un a été reconnue rationnellement par tous (Fernando Gil, *Preuves*, 1986 : le *Dialogue* de Galilée n'est pas une conversation de sourds). Ces arguments se distinguent de ceux de Putnam : ils portent sur la comparaison de positions déjà comprises ou traduites. Reste à dire à quelles conditions et dans quelles proportions la comparaison est possible.",
        },
        {
          b: "h",
          t: "Pas de concurrence totale : une prétention commune suffit",
        },
        {
          b: "p",
          t: "Les « prétentions fondamentales » (non-contradiction, etc.) sont communes à tous les paradigmes : la thèse de Kuhn et de Feyerabend ne les nie pas, elle nie seulement qu'on puisse déterminer des sujets et des points de vue communs. Aristote et Newton, par exemple, affirment l'un et l'autre être non contradictoires ; ce qui diffère, ce sont les sujets traités et les points de vue adoptés.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Deux positions sont concurrentes dès qu'elles partagent au moins une prétention à la validité (ou un problème).",
            "Aristote et Newton, même s'ils ne décrivent pas exactement le même mouvement des planètes, cherchent tous deux à bâtir une cosmologie cohérente qui prédit.",
            "Donc ils sont concurrents, malgré l'incommensurabilité partielle de leurs paradigmes.",
          ],
        },
        {
          b: "p",
          t: "L'incommensurabilité totale, seule capable de rendre toute comparaison impossible, est donc une thèse excessive. Un critère admis par plusieurs paradigmes, quel que soit le poids qu'ils lui donnent, est un point commun et une raison suffisante de les mettre en concurrence : deux paradigmes qui classent différemment l'importance de la simplicité ou de la précision reconnaissent tous deux ces critères, ce qui crée une base de comparaison.",
        },
        {
          b: "ex",
          titre: "Stahl et le phlogistique",
          t: "Georg Ernst Stahl (1659-1734) explique la combustion par un élément simple, le **phlogistique**, que la chimie moderne ignore. Les deux théories portent donc, strictement, sur des sujets différents (phlogistique, pas de phlogistique). Mais elles s'insèrent toutes deux dans le sujet « expliquer les phénomènes de combustion », et peuvent s'y critiquer l'une l'autre. Des sujets qui ne coïncident pas exactement peuvent être englobés dans un sujet commun plus large : cela suffit à fonder la concurrence.",
        },
        {
          b: "p",
          t: "L'incommensurabilité n'est d'ailleurs pas un fait « naturel », intangible. Une position peut porter sur des sujets inexistants, ignorer des sujets pertinents ou adopter un point de vue illégitime ; elle est alors critiquable. Quand l'incommensurabilité vient d'un défaut de l'une des positions (objet inexistant, point aveugle, point de vue indéfendable), elle devient une **raison de hiérarchiser plutôt qu'un obstacle** : puisque le phlogistique n'existe pas, l'écart entre Stahl et la chimie moderne joue contre Stahl. Condition : il doit subsister par ailleurs des points communs.",
        },
        {
          b: "p",
          t: "Dans la même veine, certains problèmes anciens sont « dissous » plutôt que résolus par une théorie nouvelle : on montre qu'ils reposaient sur un présupposé erroné. Cette notion est reprise dans la dernière section.",
        },
        {
          b: "h",
          t: "Le bilan en trois thèses",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) « Certaines positions ne peuvent être mises en concurrence »", t: "Juste, mais triviale : l'exemple de Rawls et de la relativité générale l'illustre." },
            { titre: "(b) « Aucun paradigme ne peut l'être »", t: "Conduit à des autocontradictions : parler de paradigmes incomparables suppose de les caractériser comme des paradigmes du même genre, donc comparables au moins sur un point. Indéfendable." },
            { titre: "(c) « Presque aucun ne peut l'être »", t: "Relativisée par la possibilité de critiquer les sujets divergents : l'écart peut lui-même jouer comme raison de préférence." },
          ],
        },
        {
          b: "rem",
          titre: "Quand traduire ?",
          t: "La traduction est inutile pour faire des objections. Elle n'est pas toujours nécessaire pour résoudre un problème : Einstein résout le problème de l'avance du périhélie de Mercure sans rien traduire, il suffit de montrer, dans le langage ordinaire, qu'on a affaire à la même observation. Elle est nécessaire pour traiter une contradiction interne lorsque les deux positions en ont, et que leurs langages diffèrent, avec au moins un terme commun.",
        },
        {
          b: "retenir",
          t: [
            "Incommensurable (du grec *summetros*, avec commune mesure) : deux paradigmes sans commune mesure. Trois composantes : conceptuelle, perceptive, évaluative.",
            "Feyerabend visait d'abord la seule absence de relation déductive ; Kuhn a allégé sa thèse en incommensurabilité locale.",
            "Radicale, la thèse se réfute elle-même (Kuhn construit un paradigme meilleur ; il admet le progrès ; on parle de « physique » d'Aristote à Einstein).",
            "Modérée, elle est utile : elle impose de vérifier qu'on compare des positions de même sujet et de même point de vue.",
            "Une prétention commune suffit à la concurrence ; l'incommensurabilité peut même être une raison de hiérarchiser (Stahl).",
          ],
        },
      ],
    },
    {
      id: "feyerabend",
      titre: "Feyerabend : « tout est bon » et ses critiques",
      blocs: [
        {
          b: "histoire",
          titre: "Paul K. Feyerabend (1924-1994)",
          t: "Né à Vienne, mort en Suisse, il a fréquenté Popper à Londres au début des années 1950 avant de devenir son contradicteur. Ses œuvres majeures : *Contre la méthode. Esquisse d'une théorie anarchiste de la connaissance* (*Against Method*, 1975 ; traduction française en 1979), *Science in a Free Society* (1978), *Adieu la raison* (*Farewell to Reason*, 1987). Pour le situer dans la discussion de son époque, on lit volontiers Alan Chalmers, *Qu'est-ce que la science ?* (1976), qui présente Popper, Kuhn, Lakatos et Feyerabend l'un après l'autre. Lakatos (le falsificationnisme sophistiqué et les programmes de recherche) et Feyerabend (l'anarchisme méthodologique) prolongent et contredisent Kuhn : on les lit de première main, ou chez Chalmers.",
        },
        {
          b: "p",
          t: "L'argument de Feyerabend en quatre temps (pas de raison objective contraignante, d'où rhétorique et tolérance) et la formule « tout est bon » (*anything goes*) comme constat historique, non comme conseil, sont exposés dans « Faillibilisme et histoire des réfutations », section « Relativisme ou faillibilisme ? Feyerabend, Popper, Lakatos ». On ne les répète pas. On examine ici ses thèses sur la méthode et les réponses qu'on peut leur faire du point de vue du choix des théories.",
        },
        {
          b: "h",
          t: "L'anarchisme méthodologique",
        },
        {
          b: "p",
          t: "Pour Feyerabend, Galilée a réussi *parce qu'il n'a pas respecté les règles méthodologiques* : il a défendu une hypothèse contre-inductive (la Terre bouge) contre l'évidence, exploité l'harmonie entre deux idées intéressantes mais réfutées, employé la propagande et construit, selon Feyerabend, des liens « truqués » entre ses théories et les observations de la lunette. La tromperie, dit-il, fait avancer la science. Son cas d'école est celui de Galilée : selon Feyerabend, les observations de Mars et de Vénus à la lunette s'accordaient mal avec les prédictions coperniciennes sur leur taille apparente, et Galilée a minimisé l'écart plutôt que d'y voir une réfutation. Conclusion : il est souhaitable de laisser les inclinaisons aller contre la raison, et la seule règle qui survive à l'examen historique est « tout est bon ».",
        },
        {
          b: "p",
          t: "Panis y voit une **misologie**, un rejet de la raison (le mot vient de Platon, *Phédon*, 89d-90d : la haine des arguments qui naît d'en avoir trop vu de faux), opposée à la démonstration dialectique. Il en discute les prémisses.",
        },
        {
          b: "h",
          t: "Découverte et justification",
        },
        {
          b: "p",
          t: "La distinction entre **contexte de découverte** (comment une idée naît : intuition, hasard, histoire) et **contexte de justification** (comment elle est établie : raisons, preuves) est fixée par Hans Reichenbach (*Experience and Prediction*, 1938) ; Popper la prolonge en séparant la psychologie de la connaissance de sa logique. Feyerabend la ruine : les mêmes procédés valent pour les deux ; l'application stricte des méthodes de preuve aurait empêché la science d'apparaître ; la science ne respecte pas la logique, tant son matériau est complexe.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les exposés scientifiques ne respectent pas toujours la logique ; une application stricte de la méthode aurait empêché la science.",
            "Donc ce qu'on attribue à la découverte opère aussi dans la justification.",
            "Donc on ne distingue plus les deux contextes.",
          ],
        },
        {
          b: "p",
          t: "Panis concède d'abord que le contexte de découverte mobilise toute la subjectivité du chercheur (intuitions, valeurs, occasions) et que l'anarchisme n'y est pas polémique : on y fait feu de tout bois. L'anarchisme devient discutable au niveau de la justification, où l'on revendique que la position est meilleure que ses rivales.",
        },
        {
          b: "h",
          t: "Trois critiques de Panis",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Une incohérence", t: "Feyerabend dit que c'est l'évolution d'une théorie sur de longues périodes, non sa forme à un instant, qui compte ; or il décrit la formation des théories sur une échelle de temps très courte. L'argument tiré d'exemples ponctuels (Galilée) viole le précepte historique de l'auteur lui-même." },
            { titre: "2. Un comportement ponctuel", t: "Il ne considère que le comportement ponctuel (Galilée découvrant Copernic au début du XVIIe siècle), à une époque où données et arguments manquent, ce qui favorise l'anarchisme. Sur de longues périodes, les scientifiques se conforment davantage aux règles de sélection des meilleures théories. Feyerabend l'admet : Galilée a établi des connexions « truquées » avec des éléments que seules de bonnes théories (optique physiologique, théorie du contenu) ont remplacés plus tard." },
            { titre: "3. Une autocontradiction", t: "La position est autocontradictoire : Feyerabend le revendique (« pour être un vrai dadaïste, il faut être aussi antidadaïste »). Il recourt pourtant à une argumentation rationnelle ; son anarchisme vise surtout les procédures rigides, qu'il juge « utopiques et pernicieuses », calquées sur la logique et les mathématiques pures, non toute justification." },
          ],
        },
        {
          b: "h",
          t: "La démonstration dialectique légitime-t-elle le comportement décrit ?",
        },
        {
          b: "p",
          t: "La thèse de Panis est que la démonstration dialectique **légitime** le comportement que décrit Feyerabend, ou que, selon la méthodologie reconstructive de Lakatos et l'épistémologie naturalisée de Quine, ce comportement ne la réfute pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si les scientifiques acceptent des théories imparfaites, c'est rationnel selon le critère de préférence (une position peut être acceptée tout en ayant des problèmes, tant qu'aucune n'en a moins).",
            "Donc leur comportement n'entraîne pas un « adieu à la raison ».",
            "La distinction entre le contexte de découverte (genèse subjective) et le contexte de justification (critères rationnels) reste utile : l'acceptation de positions réfutées ou insuffisantes peut être régulée par des critères rationnels.",
          ],
        },
        {
          b: "p",
          t: "Il reste un **garde-fou**. Un chercheur qui transgresse les règles de la démonstration dialectique dans le contexte de justification est non rationnel ou non scientifique. Si sa position erronée est pourtant acceptée, il faut l'attribuer à des causes externes : effets rhétoriques, prestige de l'auteur, pression des institutions. On distingue donc les **raisons** (ce que le critère de préférence valide) des **causes** (ce qui explique sociologiquement l'acceptation). La démonstration dialectique garde ainsi un point de vue critique sur les sciences.",
        },
        {
          b: "h",
          t: "La variation des objections : description contre norme",
        },
        {
          b: "p",
          t: "Feyerabend (*Adieu la raison*, 1987) soutient que la pertinence des objections varie selon les personnes et les contextes : certains scientifiques jugent du succès sur de petits indices, d'autres veulent des preuves ; certains se satisfont de la simplicité, d'autres exigent un soutien empirique ; certains craignent les contradictions, d'autres les trouvent naturelles dans le progrès. Les critères seraient arbitraires, comme des jugements de goût.",
        },
        {
          b: "p",
          t: "La réponse de Panis commence par une concession : cette thèse est moins une réfutation qu'une contribution au critère (ne pas objecter à des positions aux prétentions différentes), et elle a une portée descriptive. Mais la conclusion relativiste est invalidée.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Certaines exigences (la non-contradiction) ne peuvent être contestées sans contester toute contestation.",
            "Donc elles sont des critères communs de rationalité.",
            "Il est donc autocontradictoire de dire que ne pas respecter le principe de non-contradiction est un problème dans un contexte mais pas dans un autre.",
            "Le relativisme total sur les normes est donc réfuté.",
          ],
        },
        {
          b: "p",
          t: "De plus, les désaccords décrits par Feyerabend signifient, selon les cas, que les positions ne sont pas concurrentes, ou que les arguments d'un côté sont insuffisamment justifiés, ou que l'adversaire est obtus. Ils n'invalident pas un critère *normatif* : décrire ce que font les scientifiques n'est pas dire ce qu'il faut faire. Sur le critère de présupposition qui fonde le point 1, voir le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        {
          b: "h",
          t: "Raisons et causes : le « scientifiquement correct »",
        },
        {
          b: "p",
          t: "Qui dit ce qui est scientifiquement vrai ? L'histoire montre des instances religieuses (Giordano Bruno condamné pour hérésie et brûlé à Rome en 1600 ; le procès de Galilée en 1633 ; l'enseignement du créationnisme dans certaines écoles des États-Unis, jugé contraire à la Constitution par la Cour suprême en 1987) et des instances laïques (l'Académie des sciences d'URSS rejetant ou imposant des théories scientifiques : la doctrine de Lyssenko, imposée en biologie, notamment après 1948 ; et, selon un cours de géographie, des géologues soviétiques refusant la tectonique des plaques). Aujourd'hui, le consensus critique des pairs, pratiquement la publication dans une revue à comité de lecture, tient lieu d'instance.",
        },
        {
          b: "piege",
          titre: "« Scientifiquement correct » n'est pas « vrai »",
          t: "L'expression désigne une norme institutionnelle : ce que l'autorité du moment accepte. Elle ne dit pas ce qui est vrai. Conclure de ces épisodes que la vérité scientifique est seulement sociale serait confondre les causes de l'acceptation et ses raisons. Le comité de lecture est un filtre qui peut se tromper (voir « Faillibilisme et histoire des réfutations », section sur la communauté scientifique) ; il vaut comme test d'insuffisance, non de validité.",
        },
        {
          b: "retenir",
          t: [
            "Feyerabend : Galilée a réussi en violant les règles ; la distinction entre découverte et justification s'effondre ; la seule règle est « tout est bon ».",
            "Panis lui oppose l'échelle de temps (sur de longues périodes, on suit des règles), l'autocontradiction et la distinction raisons / causes.",
            "Accepter des théories imparfaites est rationnel selon le critère de préférence ; la description d'un comportement ne réfute pas une norme.",
            "Certaines normes (non-contradiction) sont communes : le relativisme total sur les normes est autocontradictoire.",
          ],
        },
      ],
    },
    {
      id: "criteres-classiques",
      titre: "Les critères classiques : adéquation aux faits, cohérence, reconnaissance",
      blocs: [
        {
          b: "p",
          t: "La question du choix entre théories rivales a une histoire courte mais dense. Panis en retient cinq jalons : Pierre Duhem (*La théorie physique, son objet, sa structure*, 1906), Karl Popper (*Logik der Forschung*, 1934), Thomas Kuhn (1962), Imre Lakatos (essais des années 1970, traduits sous le titre *Histoire et méthodologie des sciences*, 1986) et Ilkka Niiniluoto (*Truthlikeness*, 1987). Il y voit le signe de la place prise, au XXe siècle, par l'idée que le savoir est fini et faillible.",
        },
        {
          b: "rem",
          titre: "Une limite de cette littérature",
          t: "Ces réflexions portent sur les sciences empiriques, surtout la physique. Or la contradiction entre prétention à la validité et finitude touche toutes les prédications assertives : descriptives, normatives (le monde social), expressives (la subjectivité). Un critère de préférence entre théories doit donc valoir aussi pour elles, non pour la seule physique. C'est le sens du critère de Panis, exposé dans les chapitres de logique cités plus haut.",
        },
        {
          b: "def",
          titre: "les trois critères classiques",
          t: "Pour juger une théorie, on invoque classiquement : l'**adéquation aux faits** (vérification ou falsification), la **cohérence** (interne, et externe avec les autres théories admises) et la **reconnaissance intersubjective** (l'accord de la communauté). Panis soutient qu'aucun d'eux, seul ou combiné, ne suffit à hiérarchiser des théories physiques concurrentes ; on les examine un à un.",
        },
        {
          b: "h",
          t: "L'adéquation aux faits",
        },
        {
          b: "p",
          t: "Deux variantes. Pour l'**empirisme classique**, chaque énoncé d'observation doit être confirmé directement par les sens. Pour Popper, aucune proposition universelle ne doit être falsifiée par un énoncé d'observation élémentaire (voir « Réfutabilité, démarcation et critique de la falsification »). Dans les deux cas, la meilleure théorie est celle qui ne contredit pas les faits. Et ce critère vaut : en 1925, à propos des mesures de Dayton Miller, qui croyait déceler un « vent d'éther », Einstein dit que l'expérience est le juge suprême, et qu'elle ruinerait la relativité si ces mesures étaient confirmées. Kuhn comprend de même l'anomalie comme un conflit avec des observations. À l'inverse, la théorie des cordes, élégante, n'a aucune vérification empirique (Lee Smolin) : elle reste hypothèse.",
        },
        {
          b: "p",
          t: "Pourtant le critère est insuffisant pour départager. Premier argument, venu de la sous-détermination (Duhem, Quine) : un même ensemble d'observations est compatible avec plusieurs théories incompatibles entre elles. La sous-détermination elle-même (le « fait pratique » vague contre le « fait théorique » précis de Duhem, l'espace infini à corps rigides contre l'espace sphérique fini de Quine, les « apparences sauvées » de l'astronomie ancienne) est traitée dans « Réfutabilité, démarcation et critique de la falsification ». On n'en retient ici que la conséquence.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : « l'accord avec les observations suffit à choisir une théorie » ; $q$ : « il faut accepter à la fois des théories incompatibles entre elles ». Plusieurs théories incompatibles s'accordent avec les mêmes observations (donc $p → q$) ; or on ne peut les accepter toutes, car elles se contredisent et le principe de non-contradiction fonde l'exigence de cohérence ($¬q$). Donc le critère seul est insuffisant ($¬p$). C'est la forme du *modus tollens* (voir « Arguments valides et sophismes formels »).",
        },
        {
          b: "p",
          t: "Deuxième argument : **même une réfutation sans faille ne départage pas**. Deux cas symétriques. La théorie aristotélicienne du mouvement et la théorie newtonienne sont toutes deux réfutées par des faits, sans être équivalentes. À l'inverse, la relativité générale et la théorie des cordes ne sont pas réfutées, sans être équivalentes (clarté de formulation, corroborations empiriques, selon Smolin). Ni la réfutation ni la non-réfutation ne suffisent donc à ordonner : d'autres critères doivent intervenir. Kuhn lui-même remarque que toutes les théories historiquement importantes ont été en accord avec les faits, ce qui montre l'insuffisance du critère.",
        },
        {
          b: "p",
          t: "Sur l'observation chargée de théorie (les « données » sont des interprétations à la lumière de théories, de Neurath, Popper et Feyerabend), sur la sensation qui consolide la conviction sans justifier, et sur le fait qu'opposer un énoncé d'observation à une théorie est opposer au moins deux théories, voir « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "h",
          t: "Quand l'histoire ne suit pas l'adéquation",
        },
        {
          b: "cartes",
          items: [
            { titre: "Newton, abandonné sans réfutation décisive", t: "Ce qui a guidé Einstein, ce sont surtout des difficultés *conceptuelles* (d'après Marc Lachièze-Rey) : une gravitation instantanée à distance incompatible avec une vitesse limite des signaux, et le caractère ad hoc de la théorie de Lorentz, qu'Einstein ne supportait pas. La mécanique newtonienne avait pourtant une anomalie empirique connue (l'avance du périhélie de Mercure) : voir « Faillibilisme et histoire des réfutations ». Le point est que cette anomalie ne déterminait pas à elle seule le changement." },
            { titre: "La relativité générale, tenue avant sa vérification complète", t: "Certaines prédictions ont été testées vite (Mercure, déviation de la lumière en 1919), d'autres des décennies plus tard (décalage vers le rouge gravitationnel, 1959). Entre-temps, sa cohérence conceptuelle l'a fait tenir. Einstein écrit dans les années 1930 que la signification d'une théorie tient à la simplicité de ses fondements et à sa consistance plus qu'à de menues prédictions, tout en convenant que l'expérience reste le seul juge compétent. L'accord empirique porte sur les prédictions, non sur les postulats : il ne revient pas à dire que « l'espace est réellement courbe »." },
            { titre: "Copernic contre Tycho Brahe", t: "Le système de Tycho, géo-héliocentrique, prédit comme celui de Copernic les phases de Vénus. Appliqué strictement, le falsificationnisme ne donnerait la préférence à Copernic qu'avec l'aberration de la lumière (Bradley, 1729) ou la parallaxe stellaire (Bessel, 1838), ce qui est absurde : la communauté n'a pas attendu. Feyerabend note que Galilée exploite l'harmonie entre deux idées intéressantes mais réfutées." },
            { titre: "Le modèle de Newton lui-même", t: "Lakatos (*Histoire et méthodologie des sciences*) donne cet exemple : Newton a d'abord modélisé un soleil ponctuel et fixe avec une seule planète ; puis il a remplacé ce modèle par un centre de gravité commun, parce que sa troisième loi l'exigeait (action et réaction), sans aucune anomalie observée. Un obstacle *théorique*, la contradiction interne avec une autre loi du même programme, a motivé le changement." },
          ],
        },
        {
          b: "p",
          t: "Conclusion intermédiaire. Si l'on admet qu'Einstein est préférable à Newton et Newton à Aristote, l'adéquation aux faits ne peut être un critère décisif, puisque Newton et Aristote sont tous deux réfutés et que Newton n'a pas été défait par une expérience décisive face à Einstein. Duhem invoque d'abord des principes **logiques** pour choisir une hypothèse (*La théorie physique*) : qu'elle ne soit pas un non-sens, que deux hypothèses de la théorie ne se contredisent pas, et que l'ensemble permette de dériver les lois expérimentales avec une approximation suffisante.",
        },
        {
          b: "h",
          t: "La cohérence interne et externe",
        },
        {
          b: "p",
          t: "Bertrand Russell (*Problèmes de philosophie*, 1912) donne au test de cohérence une valeur pratique : si nos rêves s'enchaînaient aussi bien que nos jours, nous aurions de la peine à distinguer le rêve de la veille ; on les distingue parce que la succession des jours est cohérente et celle des rêves ne l'est pas. La cohérence est donc une condition d'acceptabilité rationnelle. Mais elle est insuffisante : plusieurs théories contradictoires entre elles peuvent être chacune cohérentes ; si la cohérence suffisait, il faudrait les accepter toutes, ce qui contredit le principe de non-contradiction qui fonde l'exigence de cohérence.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Attention à une forme invalide, l'affirmation du conséquent : « si une théorie est vraie ($p$), elle est cohérente ($q$) ; elle est cohérente ; donc elle est vraie » ne conclut pas. La cohérence est nécessaire à la vérité, non suffisante. Voir l'exercice sur cette forme.",
        },
        {
          b: "p",
          t: "La **cohérence externe** (avec les autres positions rationnellement acceptées) déplace la question : il faut établir que ces autres positions sont elles-mêmes préférables à leurs concurrentes. C'est une régression. Elle suppose une acceptabilité préalable des positions de référence ; le paradigme géocentrique, on l'a vu, la place au premier rang.",
        },
        {
          b: "h",
          t: "La reconnaissance intersubjective : un dilemme",
        },
        {
          b: "p",
          t: "Si l'accord de la communauté est seulement **factuel**, il suscite le soupçon de motifs psychologiques ou sociologiques : il s'explique par des causes qui n'ont rien de rationnel. S'il résulte d'une discussion **rationnelle**, il suppose de savoir quels arguments sont légitimes, ce qui est précisément la question du critère : il est circulaire. Le critère se borne donc à clarifier le problème sans le résoudre.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : le consensus est factuel ; $q$ : il est rationnel ; $r$ : il est insuffisant (explicable par des causes non rationnelles) ; $s$ : il est circulaire (il présuppose le critère recherché). Dilemme constructif : dans les deux cas, le critère de la reconnaissance échoue, soit par insuffisance, soit par circularité.",
        },
        {
          b: "h",
          t: "Combiner les critères",
        },
        {
          b: "p",
          t: "Une position satisfaisant à tous (faits, cohérence interne et externe, reconnaissance) prétend davantage à l'acceptabilité qu'une position n'en satisfaisant qu'un seul ; Popper lui-même combine plusieurs critères. Mais combiner ne suffit pas : il faut chercher un critère qui **inclut** tous les critères d'acceptation, non une simple juxtaposition. Les positions rivales satisfont souvent chacune une partie des critères : alors la liste ne tranche pas (voir la section suivante).",
        },
        {
          b: "rem",
          titre: "Aristote et les lieux : une dialectique purement formelle ne suffit pas",
          t: "Dans les *Topiques*, Aristote donne des lieux (*topoï*) pour juger ce qui est préférable. On pourrait croire qu'une théorie qui respecte ces lieux est acceptable. Mais deux théories physiques peuvent y satisfaire tout en différant par leur capacité prédictive. La dialectique purement formelle ne suffit donc pas à les départager. Aristote lui-même évalue aussi le contenu : dans la *Physique*, il écrit que les choses naturelles sont en mouvement, ce qui est clair par induction, contre les Éléates (I, 2, 185a).",
        },
        {
          b: "retenir",
          t: [
            "Trois critères classiques : adéquation aux faits, cohérence (interne et externe), reconnaissance intersubjective. Aucun, seul ou en liste, ne départage des théories rivales.",
            "L'adéquation aux faits : valable en physique, mais insuffisante (plusieurs théories incompatibles s'accordent avec les observations ; deux théories réfutées ou non réfutées peuvent être inégales ; l'histoire choisit parfois pour des raisons conceptuelles).",
            "La cohérence est nécessaire, non suffisante ; la cohérence externe régresse ; la reconnaissance de la communauté est insuffisante si factuelle, circulaire si rationnelle.",
            "Il faut un critère qui inclut les autres, non qui les juxtapose.",
          ],
        },
      ],
    },
    {
      id: "kuhn-criteres",
      titre: "Les cinq critères de Kuhn et leur pondération",
      blocs: [
        {
          b: "p",
          t: "Si les paradigmes ne se jugent pas sur la seule adéquation aux faits, sur quoi se choisit-on ? Kuhn répond dans un texte célèbre, « Objectivité, jugement de valeur et choix de théorie » (1973 ; chapitre XIII de *La tension essentielle*, 1977). Il y soutient que les scientifiques, quel que soit leur paradigme, partagent des critères de choix, mais qu'ils les appliquent différemment. Il en retient cinq.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Précision", t: "Les conséquences déduites de la théorie s'accordent quantitativement, et non seulement qualitativement, avec les observations et les expériences existantes. Exemple : les tables astronomiques qu'on peut calculer à partir d'un modèle." },
            { titre: "Cohérence", t: "La théorie est cohérente en elle-même **et** avec les autres théories admises en des domaines voisins. Exemple : l'héliocentrisme heurtait la physique aristotélicienne alors admise (la chute des pierres)." },
            { titre: "Envergure", t: "Ses conséquences s'étendent bien au-delà des données pour lesquelles elle a été conçue. Exemple : la mécanique de Newton, faite pour les mouvements des planètes et des projectiles, rend compte des marées." },
            { titre: "Simplicité", t: "Elle met de l'ordre dans des phénomènes qui, sans elle, resteraient isolés et confus. Exemple : chez Copernic, les rétrogradations des planètes sont un effet du mouvement de la Terre, au lieu d'être des épicycles traités un à un." },
            { titre: "Fécondité", t: "Elle découvre des phénomènes ou des relations nouvelles entre phénomènes connus. Exemple : la théorie de Maxwell (1865) prévoit des ondes électromagnétiques, que Hertz produit en 1887." },
          ],
        },
        {
          b: "p",
          t: "Cette énumération fait penser à celle des *Topiques* d'Aristote (III, 116a et suivantes : ce qui rend un bien plus désirable qu'un autre, comme sa durée ou son étendue). Elle recoupe aussi les vertus d'une bonne explication de l'« inférence à la meilleure explication » (pouvoir explicatif, portée, simplicité, cohérence, testabilité, absence d'hypothèses ad hoc), étudiées dans le chapitre « Évaluer un argument » de la logique « Argumentation formelle », et la section sur le rasoir d'Ockham dans « Induction, abduction, confirmation et probabilité ».",
        },
        {
          b: "h",
          t: "Des valeurs, non des règles",
        },
        {
          b: "p",
          t: "Kuhn insiste : ces critères ne forment pas un algorithme de décision. Ce sont des **valeurs** (on dirait aujourd'hui des vertus théoriques) qui guident le choix sans le déterminer, pour trois raisons. Chacun est vague pris isolément : à partir de quel écart une théorie est-elle « précise » ? Ils entrent en conflit : la théorie la plus précise est parfois la moins simple. Enfin, leur poids est apprécié différemment selon l'époque, le domaine, et même la personne (Kuhn parle de facteurs « idiosyncrasiques », biographie et personnalité du savant).",
        },
        {
          b: "p",
          t: "Kuhn y voit un avantage collectif : si tous appliquaient les critères de la même manière, tous choisiraient en même temps, et la communauté prendrait un risque unique ; la diversité des pondérations répartit le risque sur plusieurs théories pendant la période d'incertitude. Il y a, selon lui, des raisons de choisir, mais elles ne sont pas contraignantes. Bas van Fraassen (*L'image scientifique*, 1980) pousse plus loin : ces vertus sont *pragmatiques* (elles rendent la théorie plus commode), non des indices de vérité.",
        },
        {
          b: "h",
          t: "Quand les critères se partagent",
        },
        {
          b: "p",
          t: "Quand une position satisfait tous les critères et que les autres n'en satisfont aucun, il n'y a pas de difficulté. Mais le plus souvent, chaque théorie en remplit une partie : la liste ne tranche pas. Panis en tire la limite de toute **liste** de critères.",
        },
        {
          b: "ex",
          titre: "Ptolémée contre Copernic (Kuhn)",
          t: "Au début du XVIe siècle, l'héliocentrisme était **incohérent** avec les explications admises de la chute des corps et de la structure du monde : la cohérence externe jouait pour le géocentrisme. La simplicité, au sens d'une explication unifiée des rétrogradations et de l'ordre des planètes, jouait pour Copernic. Le calcul copernicien, avec ses épicycles, n'était d'ailleurs pas plus précis que le ptoléméen. Chaque critère désigne un vainqueur différent ; c'est la pondération qui décide.",
        },
        {
          b: "ex",
          titre: "Newton plutôt qu'Einstein pour lancer des fusées",
          t: "La physique newtonienne est fausse et dépassée, mais elle reste usuelle en astronautique (satellites, évolution du système solaire), parce qu'elle donne des résultats suffisants à moindre coût : on privilégie la simplicité du calcul au détriment de l'accord avec tous les faits. La relativité d'Einstein est pourtant meilleure pour toutes les prétentions prises ensemble. Voir « Faillibilisme et histoire des réfutations », section sur le domaine de validité.",
        },
        {
          b: "h",
          t: "Un critère de critères ?",
        },
        {
          b: "p",
          t: "Kuhn en tire une objection au projet d'un critère unique : on choisit toujours selon des critères propres au contexte (par exemple, des fusées contre une cosmologie). Mais alors, sur quel critère choisit-on **entre** les critères ? L'objection suppose un méta-critère. Panis répond qu'il n'y a pas là deux critères : c'est le même critère de préférence appliqué à des prétentions retenues ou écartées. Pour les fusées, on fait abstraction de certaines prétentions de la théorie (la précision aux grandes vitesses, par exemple), et Newton l'emporte ; si l'on retient toutes les prétentions, Einstein l'emporte. Henri Poincaré (*Électricité et optique*) tolérait même deux théories contradictoires comme instruments, pourvu qu'on ne les mêle pas.",
        },
        {
          b: "p",
          t: "Reste le **risque de circularité** de la pondération contextuelle, que Panis soulève. Le poids des critères dépend du contexte ; mais on tendrait à pondérer pour favoriser les théories déjà admises ; donc on risque une pétition de principe (les critères que satisfont les théories admises sont ceux qu'on privilégie, et ces théories seraient confirmées par cela même). La parade est de chercher un critère **abstrait**, valable pour toutes les disciplines : la diversité des disciplines empêche la partialité d'une pondération, puisque chacune a des théories admises différentes. Kuhn propose lui-même un critère abstrait : préférer la position qui satisfait aux critères les plus importants dans son contexte.",
        },
        {
          b: "ex",
          titre: "Deux robots sur Mars",
          t: [
            "On peut envoyer sur Mars un robot A, qui réussit photos et météo, ou un robot B, qui réussit des prélèvements de sol. Selon le critère de préférence, aucun ne résout tous les problèmes de l'autre : ils sont complémentaires, d'où l'indécision : on envoie les deux. Mais si l'on sait que seul le prélèvement est inédit (photos et climat sont déjà connus), B paraît préférable, ce qui semble invalider le critère : il ignorerait la hiérarchie préalable des buts.",
            "Une lecture de cet exemple : il distingue la préférence pour **accepter** une position (laquelle est meilleure au regard de toutes ses prétentions) et la préférence pour **agir** (quel investissement, quelle mission). La seconde dépend de buts hiérarchisés, comme les jugements de pertinence relatifs à un même but vus plus haut ; la première, non. Le choix entre théories n'est pas un choix d'investissement.",
          ],
        },
        {
          b: "h",
          t: "Le choix entre paradigmes est-il rationnel ?",
        },
        {
          b: "p",
          t: "On résume parfois Kuhn par une quatrième thèse : deux paradigmes contradictoires peuvent expliquer autant de faits l'un que l'autre (sous-détermination de la théorie par les faits, Duhem et Quine) ; le choix serait donc impossible rationnellement et ressemblerait à une prise de position politique, d'où le mot « révolution ». D'où une conclusion qu'on lit parfois : la vérité de la science vient de son acceptation dans un contexte socio-philosophique donné, et au Moyen Âge le géocentrisme était scientifiquement vrai.",
        },
        {
          b: "p",
          t: "L'objection est la confusion de « accepté comme vrai » et « vrai ». Le géocentrisme était, au Moyen Âge, la meilleure théorie disponible et l'on pouvait raisonnablement le tenir pour vrai ; il n'est pas devenu faux parce qu'on a cessé de l'accepter, ni vrai parce qu'on l'acceptait (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence » dans le domaine « Théorie de la connaissance »). Surtout, Kuhn invoque justement des valeurs épistémiques (précision, simplicité, fécondité) pour le choix : il refuse l'irrationalisme que certains lui attribuent. Et on ne peut dire que le choix est « impossible » alors que ces critères ne sont pas vides.",
        },
        {
          b: "retenir",
          t: [
            "Les cinq critères communs de Kuhn : précision, cohérence (interne et externe), envergure, simplicité, fécondité.",
            "Ce sont des valeurs, non des règles : vagues, parfois en conflit, pondérées selon l'époque, le domaine et la personne.",
            "Le conflit de critères (Ptolémée et Copernic) montre que la liste ne tranche pas ; la pondération contextuelle risque la circularité (privilégier ce qu'on admet déjà).",
            "Panis : un seul critère de préférence, appliqué à des prétentions retenues ou écartées ; Newton pour les fusées, Einstein pour toutes les prétentions.",
            "Le choix n'est pas irrationnel parce qu'il n'est pas algorithmique ; accepté n'est pas vrai.",
          ],
        },
      ],
    },
    {
      id: "noyau-problemes",
      titre: "Noyau dur, problèmes et choix entre théories rivales",
      blocs: [
        {
          b: "h",
          t: "Un autre critère candidat : « le moins de problèmes »",
        },
        {
          b: "p",
          t: "Une autre manière de choisir consiste à préférer la position qui rencontre le moins de problèmes (objections sans réplique : voir « Justifier une thèse : de la preuve à la démonstration dialectique »). Ce critère exige de **dénombrer et de pondérer** les problèmes. Duhem (*La théorie physique*) place les problèmes logiques au-dessus des réfutations empiriques : la contradiction logique est, pour lui, la seule barrière infranchissable. Quine (*La poursuite de la vérité*, 1990) protège de même les mathématiques, infiltrées dans tout notre système de croyances : sa « maxime de mutilation minimale » invite, quand une prédiction échoue, à réviser ce qui coûte le moins de dommage au reste.",
        },
        {
          b: "h",
          t: "Noyau dur et ceinture protectrice",
        },
        {
          b: "def",
          titre: "noyau dur et ceinture protectrice (Lakatos)",
          t: [
            "Le **noyau dur** d'un programme de recherche contient les énoncés dont la réfutation ruine la théorie : on les protège par une règle de méthode (ne pas les remettre en cause). La **ceinture protectrice** (que Panis nomme « glacis protecteur ») rassemble les hypothèses auxiliaires, révisables sans toucher au noyau.",
            "Exemple newtonien : le noyau dur est formé des trois lois de la dynamique et de la loi de la gravitation ; la ceinture comprend les forces interplanétaires, les masses des astres, les perturbations mutuelles. Une anomalie est d'abord imputée à la ceinture : en 1846, l'irrégularité d'Uranus conduit Le Verrier non à réfuter Newton mais à postuler une planète inconnue, Neptune, qu'on trouve. L'échec analogue de la planète Vulcain pour Mercure (voir « Faillibilisme et histoire des réfutations ») a montré que l'opération n'est pas toujours gagnante.",
          ],
        },
        {
          b: "p",
          t: "La distinction sert à localiser les problèmes : ceux qui touchent la ceinture sont à la portée du travail ordinaire, ceux qui touchent le noyau menacent la théorie. Kuhn distingue de même deux types d'anomalies, celles qui tiennent à la précision de détails d'un fait prévu et celles qui sont obstinées ; seules les secondes engendrent des théories nouvelles. Si une « expérience cruciale » existait, elle serait un test du noyau dur ; mais Duhem et Lakatos soutiennent qu'aucune expérience n'est instantanément décisive : on ne la dit cruciale qu'après coup. Les programmes de recherche, leur heuristique et leur progressivité sont étudiés dans « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "rem",
          titre: "Laudan : l'efficacité à résoudre des problèmes",
          t: "Larry Laudan (*Progress and Its Problems*, 1977) fait de la résolution de problèmes le cœur de l'évaluation : une « tradition de recherche » vaut par le nombre et l'importance des problèmes qu'elle résout, empiriques (faits à expliquer, anomalies) comme conceptuels (incohérences internes, conflits avec d'autres théories ou avec des visions du monde). Dans *Science and Values* (1984), il propose un modèle « réticulé » où buts, méthodes et énoncés factuels s'ajustent mutuellement, sans que l'un fonde les autres. Cette approche rejoint l'idée de problème de Panis, avec une différence : Panis ne compte ni ne pondère les problèmes, il compare ce que chaque position résout chez l'autre.",
        },
        {
          b: "h",
          t: "Le holisme rend-il le critère inapplicable ?",
        },
        {
          b: "p",
          t: "Si l'on testait une hypothèse isolément, un problème serait localisable. Or on ne teste jamais une hypothèse seule, mais un ensemble : l'échec d'une prédiction dit qu'au moins une erreur existe, non où. C'est la thèse de Duhem et de Quine, étudiée dans « Réfutabilité, démarcation et critique de la falsification » (avec son extension à la logique, aux mathématiques et au sens commun, et l'impossibilité d'une expérience cruciale). Pour le choix entre théories, elle a une conséquence que Panis tire : on ne peut quantifier ni qualifier avec certitude la **portée** d'un problème. Un problème apparemment anodin peut tout bouleverser : en 1900, lord Kelvin voyait deux « nuages » sur la physique du XIXe siècle, le résultat nul de Michelson et Morley (l'éther) et l'équipartition de l'énergie ; le premier a conduit à la relativité, le second, avec le rayonnement du corps noir, aux quanta. Le critère « le moins de problèmes » est donc inapplicable tel quel.",
        },
        {
          b: "p",
          t: "Popper répond que l'argument holiste va trop loin, par trois remarques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) On peut parfois identifier l'hypothèse responsable", t: "L'impossibilité n'est pas générale : le plus souvent, l'expérience oriente le soupçon." },
            { titre: "(b) Des preuves d'indépendance", t: "Dans un système axiomatisé, certains axiomes ne se déduisent pas du reste : le cinquième postulat d'Euclide est indépendant des autres, comme l'ont montré Beltrami et Klein à la fin du XIXe siècle par des modèles de géométrie non euclidienne. On sait donc ce que l'on fait quand on l'ôte." },
            { titre: "(c) Deux systèmes qui ne diffèrent que par une hypothèse", t: "En comparant deux systèmes qui ne diffèrent que par une hypothèse, on peut imputer à celle-ci l'échec de l'un des deux (*Misère de l'historicisme*, note 2)." },
          ],
        },
        {
          b: "p",
          t: "Panis en retient une leçon sur l'**axiomatisation** : une théorie comprend souvent plusieurs systèmes d'axiomes indépendants, et axiomatiser permet de localiser la portée d'un problème. Mais l'axiomatisation n'est pas toujours possible (la spécialisation des cellules, l'économie) : Robert Blanché (*L'axiomatique*, 1955) note qu'il existe peu d'axiomatisations hors de la physique, et qu'une axiomatique reste vaine sans théorie déductive préalable, construite sur de nombreuses lois acquises par induction.",
        },
        {
          b: "h",
          t: "La logique elle-même est-elle à l'abri ?",
        },
        {
          b: "p",
          t: "William Bartley (*The Retreat to Commitment*, 1962) objecte que toute réfutation suppose des règles logiques non mises en doute : elles échappent donc au holisme. Panis répond que cela revient à la preuve réflexive, insuffisante, et qu'en outre rien ne garantit que le principe de non-contradiction ait un domaine d'application parfaitement délimité. Il évoque la dualité onde-particule d'Einstein et de Louis de Broglie.",
        },
        {
          b: "piege",
          titre: "La dualité onde-particule ne contredit pas le principe de non-contradiction",
          t: "En mécanique quantique standard, la complémentarité (Niels Bohr) distingue des contextes expérimentaux : l'entité se manifeste comme onde ou comme particule selon le dispositif, sans être l'une et l'autre *dans le même contexte et sous le même rapport*. Il n'y a donc pas de contradiction. Le débat sur la révision de la logique elle-même existe pourtant : la logique quantique de Garrett Birkhoff et John von Neumann (1936), et l'article de Putnam « Is Logic Empirical ? » (1968), proposent d'abandonner la distributivité, non la non-contradiction. Pour les logiques qui tolèrent des contradictions, voir la logique « Logiques paraconsistantes ».",
        },
        {
          b: "h",
          t: "Dissoudre un problème",
        },
        {
          b: "def",
          titre: "dissoudre un problème",
          t: [
            "**Dissoudre** un problème, c'est montrer qu'il reposait sur des fondements erronés, au lieu de le résoudre. Les nouvelles conceptions méprisent souvent les problèmes anciens. Un problème peut être crucial pour une théorie A et anecdotique pour une théorie B.",
            "Feyerabend (*Contre la méthode*, 1975) en donne des exemples : la vitesse absolue de la Terre (dissoute par la relativité), la trajectoire des électrons dans une expérience d'interférences (dissoute par la théorie des quanta), la question de savoir si les incubes peuvent engendrer (dissoute par la psychologie, la physiologie modernes et la cosmologie mécanique de Descartes). D'autres : la base de la Terre (ce sur quoi elle repose) ou le poids spécifique du phlogistique.",
          ],
        },
        {
          b: "p",
          t: "Cela ne produit pas un dialogue de sourds : c'est une **raison** de juger B meilleure que A. Dans les termes de Panis (voir « La dialectique comparative de Panis », dans « Dialogue et dialectique »), c'est le troisième type de réplique, celle qui montre l'objection mal fondée : la théorie nouvelle « résout » ainsi les problèmes anciens. Feyerabend emploie « résoudre » autrement : pour lui, on *dissout* les problèmes mal posés. Le rapprochement est direct.",
        },
        {
          b: "rem",
          titre: "Deux usages de « problème »",
          t: "Chez Kuhn, « problème » désigne tantôt une objection (dans le dialogue de sourds), tantôt, comme chez Panis, ce que certains défenseurs d'une théorie reprochent à la rivale alors que, de son point de vue, il n'en est pas un. Cela implique soit qu'une position nouvelle n'est pas nécessairement meilleure, soit qu'une position peut avoir plus de problèmes et être meilleure. Il faut distinguer cet usage des « énigmes » et « anomalies » de Kuhn.",
        },
        {
          b: "h",
          t: "Réfuter n'est pas rejeter",
        },
        {
          b: "p",
          t: "Trois distinctions s'imposent. Une théorie réfutée ou problématique peut être **rationnellement acceptable** : réfuter n'est pas rejeter. La **justification** et la **recherche** (l'heuristique) se distinguent : une théorie moins bonne pour la justification peut être meilleure pour la recherche (la *Monadologie* de Leibniz, 1714, comme source d'inspiration possible d'une physique nouvelle). Enfin une théorie réfutée peut rester meilleure que ses concurrentes.",
        },
        {
          b: "p",
          t: "La relativité générale en est un exemple : elle est acceptée par la communauté scientifique tout en étant unanimement jugée insuffisante (elle ne s'accorde pas avec la physique quantique). Accepter une position réfutée peut être rationnel : elle résout des problèmes auparavant insolubles, et la réfutation peut s'avérer fausse. D'où la question centrale du critère : comment choisir entre positions *réfutées* ? Ainsi entre Einstein et Newton, ou, en théorie politique, entre l'état civil et l'état de nature (voir aussi Cheryl Misak, *Truth and the End of Inquiry*, 1991).",
        },
        {
          b: "ex",
          titre: "Non réfuté n'est pas sans problème : la conjecture de Goldbach",
          t: "Tout nombre pair supérieur à 2 est-il la somme de deux nombres premiers ? Christian Goldbach le conjecture dans une lettre à Euler en 1742 ; on ne l'a pas réfutée (elle est vérifiée jusqu'à de très grands nombres) mais on ne l'a pas démontrée. Elle ne satisfait donc pas sa prétention à la justification : elle n'est pas « exempte de problèmes », et ne peut être dite vraisemblable. Ne pas confondre « non réfuté » et « sans problème » (voir l'appel à l'ignorance dans « Les sophismes : les reconnaître, y répondre »).",
        },
        {
          b: "p",
          t: "Le choix que prescrit le critère n'est pas définitif. Les problèmes et les répliques ne sont que ceux **actuellement connus** : un problème non résolu peut l'être plus tard, une réplique peut se révéler fausse. Le critère n'implique jamais l'abandon définitif des théories moins bonnes. Lakatos (*Histoire et méthodologie des sciences*) parle d'une modestie du code d'honneur scientifique : aucun avantage acquis n'est définitif, le triomphe d'un programme n'est jamais inévitable, l'adversaire peut toujours opérer un retour.",
        },
        {
          b: "h",
          t: "On ne connaît jamais toutes les objections",
        },
        {
          b: "p",
          t: "On ne peut jamais être sûr de connaître toutes les objections possibles, pour deux raisons. D'une part, on ignore des objections à des prétentions déjà connues : la relativité générale prétend décrire tout objet depuis tout point de vue, et l'on pourrait découvrir des objets ou des environnements qui l'invalident. D'autre part, on ne connaît pas toutes les prétentions : celle d'échapper aux autocontradictions réflexives, en physique, n'est explicitée que récemment, avec la mécanique quantique (Michel Bitbol, Bernard d'Espagnat). Il n'est donc question que des objections actuellement connues : le jugement est toujours relatif à « l'état actuel des connaissances ».",
        },
        {
          b: "p",
          t: "Même les conséquences logiques non explicitées d'une position forment une autre position : les trous noirs, conséquence de la relativité générale, ont fait l'objet de débats ; Einstein lui-même a contesté, en 1939, que de tels objets puissent se former. Expliciter une conséquence peut donc être contesté par les tenants de la théorie, qui ne sont alors plus d'accord entre eux : deux positions concurrentes.",
        },
        {
          b: "h",
          t: "Corroboration et Watkins",
        },
        {
          b: "p",
          t: "La **corroboration** (Popper) est le degré de résistance d'une théorie aux tests ; elle croît avec la précision des propositions et la diversité des mises à l'épreuve. Panis l'écarte comme critère général : de deux positions concurrentes, une au moins est problématique ; on ne peut donc pas les hiérarchiser comme si elles étaient toutes deux « vraisemblables ». John Watkins (*Science and Scepticism*, 1984) propose que la théorie Tj soit acceptée comme la meilleure de son domaine si l'on n'a trouvé aucune raison positive de la croire fausse (elle est consistante et compatible avec l'évidence admise) ; il abandonne ainsi la vérisimilitude pour la corroboration. Panis lui reproche trois limites : il ne sait pas hiérarchiser des théories normatives, ni des théories à corroboration égale, ni la plupart des théories empiriques actuelles, rarement non réfutées.",
        },
        {
          b: "h",
          t: "Quantité de problèmes et vérisimilitude",
        },
        {
          b: "p",
          t: "Dernière précision : le degré de vérisimilitude d'une position ne dépend ni de la quantité ni de la valeur des problèmes qu'elle résout (la notion est étudiée dans « Progrès, vérisimilitude et démonstration dialectique »). Une théorie meilleure n'est donc pas forcément « plus performante dans la résolution d'énigmes » : Kuhn note que bien des énigmes de la science normale n'existent que depuis les révolutions récentes, si bien qu'on ne peut compter les énigmes résolues de part et d'autre comme avec une commune mesure (c'est l'incommensurabilité, retrouvée). La lecture qui réduit Kuhn à « plus d'énigmes résolues » est donc inexacte.",
        },
        {
          b: "retenir",
          t: [
            "« Le moins de problèmes » exige de compter et de pondérer ; le holisme rend ce comptage incertain (un détail peut tout bouleverser), mais Popper montre qu'on peut parfois localiser l'erreur, et l'axiomatisation y aide.",
            "Noyau dur et ceinture protectrice (Lakatos) : les anomalies sont d'abord imputées à la ceinture.",
            "Dissoudre un problème, c'est montrer qu'il était mal posé : c'est une raison de préférer la théorie qui le fait.",
            "Réfuter n'est pas rejeter ; justification et recherche sont distinctes ; une hiérarchie est toujours révisable et relative aux objections connues.",
            "Non réfuté n'est pas sans problème ; la corroboration et la solution de Watkins ne suffisent pas comme critère général.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["kuhn-cycle"], type: "qcm",
      question: "Quelle suite décrit le mieux le cycle de l'histoire d'une science selon Kuhn ?",
      options: [
        o("Préscience, science normale, anomalies, crise, révolution, nouvelle science normale", "Oui : les trois dernières phases se répètent à chaque changement de paradigme.", true),
        o("Hypothèse hardie, tentative de réfutation, abandon, nouvelle hypothèse", "C'est la conjecture et la réfutation de Popper, non le cycle de Kuhn.", false),
        o("Observation, induction, loi, confirmation, généralisation", "C'est le schéma de l'inductivisme naïf, que Kuhn récuse.", false),
        o("Science normale, préscience, crise, anomalies", "L'ordre est faux : la préscience précède le premier paradigme, et les anomalies précèdent la crise.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["science-normale"], type: "vraifaux",
      affirmation: "Selon Kuhn, la science normale consiste surtout à mettre sans cesse en question les fondements du paradigme.",
      juste: false,
      pourquoi: "Faux : la science normale est non critique. On se sert du paradigme pour résoudre des énigmes ; on ne le discute pas. C'est la crise qui rouvre la question des fondements.",
    },
    {
      id: "e3", niveau: 1, notions: ["paradigme"], type: "qcm",
      question: "Qui a donné au mot « paradigme » son sens de cadre partagé par une communauté scientifique, dans un livre de 1962 ?",
      options: [
        o("Thomas Kuhn, dans *La structure des révolutions scientifiques*", "Oui : l'ouvrage paraît en 1962, avec une seconde édition en 1970.", true),
        o("Karl Popper, dans *Logik der Forschung*", "Ce livre date de 1934 et parle de falsification, non de paradigmes.", false),
        o("Imre Lakatos, dans ses essais sur les programmes de recherche", "Lakatos parle de programmes de recherche, plus tard, et en réponse à Popper et à Kuhn.", false),
        o("Paul Feyerabend, dans *Contre la méthode*", "Ce livre date de 1975 et discute la notion ; il ne l'a pas introduite.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["incommensurabilite"], type: "vraifaux",
      affirmation: "Deux grandeurs sont commensurables quand leur rapport est un nombre rationnel.",
      juste: true,
      pourquoi: "Vrai : elles ont alors une commune mesure. Le côté et la diagonale d'un carré n'en ont pas (leur rapport est la racine carrée de 2). Kuhn et Feyerabend transposent le mot aux théories.",
    },
    {
      id: "e5", niveau: 1, notions: ["feyerabend"], type: "qcm",
      question: "Quelle formule résume l'anarchisme méthodologique de Feyerabend (*Contre la méthode*, 1975) ?",
      options: [
        o("« Tout est bon » (*anything goes*)", "Oui : la seule règle qui survive à l'examen historique, selon lui.", true),
        o("« Seul est scientifique ce qui est réfutable »", "C'est le critère de démarcation de Popper.", false),
        o("« Rien n'est vrai »", "Feyerabend ne soutient pas cela : il conteste l'existence d'une méthode unique, non toute vérité.", false),
        o("« La science normale ne se discute pas »", "C'est une idée de Kuhn, que Feyerabend n'adopte pas sous cette forme.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["cinq-criteres"], type: "nombre",
      question: "Combien de critères communs de choix de théorie Kuhn retient-il (*La tension essentielle*, chap. XIII) ?",
      reponse: 5,
      pourquoi: "Cinq : précision, cohérence (interne et externe), envergure, simplicité, fécondité.",
    },
    {
      id: "e7", niveau: 1, notions: ["adequation"], type: "vraifaux",
      affirmation: "Un accord avec toutes les observations disponibles suffit à départager deux théories rivales.",
      juste: false,
      pourquoi: "Faux : plusieurs théories incompatibles peuvent s'accorder avec les mêmes observations (sous-détermination). Si l'accord suffisait, il faudrait toutes les accepter, bien qu'elles se contredisent.",
    },
    {
      id: "e8", niveau: 2, notions: ["kuhn-cycle"], type: "vraifaux",
      affirmation: "Pour Kuhn, une communauté abandonne son paradigme dès qu'une anomalie apparaît.",
      juste: false,
      pourquoi: "Faux : il y a toujours des anomalies. On les ignore, on les contourne ; la crise ne vient que quand elles sont obstinées, et l'on n'abandonne un paradigme que s'il existe un autre candidat.",
    },
    {
      id: "e9", niveau: 2, notions: ["science-normale"], type: "qcm",
      question: "Que résout le chercheur en science normale ?",
      options: [
        o("Des énigmes : des problèmes dont on sait qu'ils ont une solution, selon des règles fixées par le paradigme", "Oui : un échec est imputé à l'habileté du chercheur, non au paradigme.", true),
        o("Des conjectures hardies destinées à être réfutées", "C'est la méthode de Popper, non la science normale de Kuhn.", false),
        o("Des anomalies qu'il cherche à transformer en crise", "Il les contourne plutôt : ce sont les crises qui naissent d'anomalies obstinées.", false),
        o("La question de la légitimité du paradigme", "C'est ce que la science normale ne fait pas.", false),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["paradigme"], type: "qcm",
      question: "Quels sont les deux sens du mot « paradigme » que Kuhn précise dans la Postface de 1969 ?",
      options: [
        o("Les exemples communs et la matrice disciplinaire", "Oui : les problèmes-modèles appris par les étudiants, et l'ensemble de ce que partagent les praticiens (généralisations, modèles, valeurs, exemples).", true),
        o("Le noyau dur et la ceinture protectrice", "C'est le vocabulaire de Lakatos pour les programmes de recherche.", false),
        o("La science normale et la science extraordinaire", "Ce sont deux phases du cycle, non deux sens du mot.", false),
        o("Le contexte de découverte et le contexte de justification", "C'est la distinction de Reichenbach, sans rapport avec la définition du paradigme.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["concurrence"], type: "qcm",
      question: "Laquelle de ces paires d'énoncés forme deux positions concurrentes ?",
      options: [
        o("« L'espace physique est plat » et « L'espace physique est courbe »", "Oui : même sujet (l'espace physique), propositions incompatibles.", true),
        o("« Il ne faut pas mentir » et « La Terre est approximativement ronde »", "Ces énoncés n'ont pas de sujet commun : ils ne se contredisent pas et ne se comparent pas.", false),
        o("La relativité générale et la théorie de la justice de Rawls", "L'une est descriptive, l'autre normative : domaines d'objet différents.", false),
        o("« La côte bretonne mesure tant de kilomètres au pas du promeneur » et « … tant au satellite »", "Les deux mesures portent sur la même côte mais à des échelles différentes : mêmes objet, sujets différents. Elles ne sont pas rivales.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["concurrence"], type: "vraifaux",
      affirmation: "Deux mesures de la côte bretonne faites à des échelles différentes, qui donnent des longueurs différentes, sont deux théories concurrentes.",
      juste: false,
      pourquoi: "Faux : elles portent sur le même objet mais pas sur le même sujet (la côte à telle ou telle échelle). Ce qu'on peut opposer, ce sont des jugements de pertinence relatifs à un même but (quelle échelle convient aux cargos ?).",
    },
    {
      id: "e13", niveau: 2, notions: ["incommensurabilite"], type: "qcm",
      question: "Laquelle de ces propositions n'est PAS une des trois composantes (conceptuelle, perceptive, évaluative) de l'incommensurabilité ?",
      options: [
        o("Les paradigmes ne se transmettent jamais d'une génération à l'autre", "Ce n'est pas une composante : la transmission par la formation est au contraire au cœur de la science normale.", true),
        o("Les concepts d'un paradigme ne se ramènent pas à ceux d'un autre", "C'est la composante conceptuelle.", false),
        o("Les adeptes de paradigmes différents perçoivent différemment", "C'est la composante perceptive.", false),
        o("Les critères d'évaluation d'un paradigme diffèrent de ceux d'un autre", "C'est la composante évaluative.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["feyerabend", "incommensurabilite"], type: "vraifaux",
      affirmation: "Dans ses premiers textes, Feyerabend entend surtout par incommensurabilité l'absence de relation déductive entre deux théories.",
      juste: true,
      pourquoi: "Vrai : il parle d'une « disjonction déductive » : on ne peut réduire les concepts d'une théorie à ceux de l'autre. Il y ajoutera plus tard la composante évaluative.",
    },
    {
      id: "e15", niveau: 2, notions: ["coherence"], type: "qcm",
      question: "Selon Russell (*Problèmes de philosophie*, 1912), qu'est-ce qui distingue la veille du rêve ?",
      options: [
        o("La succession cohérente des jours, contre l'incohérence de celle des rêves", "Oui : si nos rêves s'enchaînaient aussi bien que nos jours, la distinction serait difficile. C'est un test de cohérence.", true),
        o("La falsification des rêves par l'expérience", "Ce n'est pas l'argument de Russell, qui est un argument de cohérence.", false),
        o("L'accord de la communauté sur ce qu'on a vécu", "Ce serait la reconnaissance intersubjective, autre critère.", false),
        o("La vivacité des sensations", "Un rêve peut être très vif ; le critère invoqué est la cohérence.", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["autorefutation"], type: "vraifaux",
      affirmation: "Si deux paradigmes n'avaient aucune prétention à la validité en commun, on ne pourrait pas parler de la « physique » d'Aristote et de celle d'Einstein.",
      juste: true,
      pourquoi: "Vrai : parler de « physique » à travers les paradigmes présuppose un point commun, donc une comparabilité minimale. C'est la troisième autoréfutation de l'incommensurabilité radicale.",
    },
    {
      id: "e17", niveau: 2, notions: ["problemes"], type: "qcm",
      question: "Que fait-on quand on « dissout » un problème ?",
      options: [
        o("On montre qu'il reposait sur un présupposé erroné", "Oui : par exemple la vitesse absolue de la Terre, dissoute par la relativité.", true),
        o("On le résout à l'intérieur du même paradigme", "C'est le résoudre, non le dissoudre.", false),
        o("On l'ignore", "Ignorer n'est pas dissoudre : un problème ignoré reste non résolu.", false),
        o("On le remplace par une anomalie", "Ce n'est pas le sens du mot.", false),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["concurrence"], type: "formaliser",
      phrase: "Deux positions ne sont concurrentes que si elles ont un sujet commun.",
      dictionnaire: { p: "Les deux positions sont concurrentes", q: "Les deux positions ont un sujet commun" },
      attendue: "p → q",
    },
    {
      id: "e19", niveau: 3, notions: ["adequation"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "p : « l'accord avec les observations suffit à choisir une théorie » ; q : « il faut accepter à la fois des théories incompatibles entre elles ». Plusieurs théories incompatibles s'accordent avec les mêmes observations (p entraîne q), et l'on ne peut accepter des théories incompatibles (non q). L'accord avec les faits suffit-il donc ?",
    },
    {
      id: "e20", niveau: 3, notions: ["autorefutation"], type: "validite",
      premisses: ["p → ¬q", "q"], conclusion: "¬p",
      consigne: "p : « l'incommensurabilité radicale est vraie » ; q : « on peut hiérarchiser des paradigmes (il y a un progrès) ». La thèse radicale interdit toute hiérarchie, et Kuhn admet un progrès. Peut-on conclure que la thèse radicale est à rejeter ?",
    },
    {
      id: "e21", niveau: 3, notions: ["coherence"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "p : « la théorie est vraie » ; q : « la théorie est cohérente ». Une théorie vraie est cohérente, et celle-ci est cohérente. Est-elle vraie ? (Cherche un contre-exemple : la cohérence est nécessaire à la vérité, non suffisante.)",
    },
    {
      id: "e22", niveau: 3, notions: ["paradigme"], type: "qcm",
      question: "Dans l'analyse de Panis, laquelle de ces composantes d'un paradigme appartient au contenu théorique plutôt qu'aux normes ?",
      options: [
        o("Les exemples communs", "Oui : avec les postulats sur le monde et les généralisations symboliques, ils forment le contenu théorique.", true),
        o("Les critères de validité", "Ils font partie des normes.", false),
        o("La définition de la science", "C'est une norme : elle dit ce qui compte comme science.", false),
        o("Les règles de la recherche", "Ce sont aussi des normes.", false),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["concurrence", "incommensurabilite"], type: "qcm",
      question: "Pourquoi la théorie du phlogistique de Stahl et la chimie moderne sont-elles concurrentes, bien que leurs sujets diffèrent en partie ?",
      options: [
        o("Parce qu'elles s'insèrent dans un sujet plus large (expliquer la combustion) où elles peuvent se critiquer mutuellement", "Oui : des sujets qui ne coïncident pas exactement peuvent être englobés dans un sujet commun, ce qui suffit à fonder la concurrence.", true),
        o("Parce que le phlogistique existe réellement", "Non : l'inexistence du phlogistique est justement ce qui joue contre Stahl.", false),
        o("Parce qu'elles emploient exactement les mêmes termes", "Non : elles diffèrent précisément par un terme, « phlogistique ».", false),
        o("Parce qu'elles ont toutes deux été réfutées", "Ce n'est pas la condition de la concurrence, qui tient au sujet et aux prétentions communes.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["incommensurabilite"], type: "qcm",
      question: "Que montre l'exemple de la masse chez Newton et chez Einstein ?",
      options: [
        o("Qu'un même mot et un même symbole peuvent recevoir des sens différents dans deux paradigmes", "Oui : propriété intrinsèque des corps chez Newton, liée à l'énergie chez Einstein. D'où l'objection à la traduction « mathématique » des théories.", true),
        o("Qu'Einstein a corrigé la valeur numérique de la masse trouvée par Newton", "Il ne s'agit pas d'une correction numérique mais d'un changement de sens du concept.", false),
        o("Que la mécanique newtonienne n'a aucun domaine de validité", "Elle en a un : voir son usage pour les fusées.", false),
        o("Que les mathématiques ne servent à rien en physique", "L'exemple dit seulement qu'un formalisme identique ne suffit pas à garantir un sens identique.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["feyerabend"], type: "qcm",
      question: "Quelle incohérence Panis reproche-t-il à l'argument de Feyerabend tiré du cas de Galilée ?",
      options: [
        o("Feyerabend dit que seule compte l'évolution des théories sur de longues périodes, mais fonde sa thèse sur un comportement ponctuel", "Oui : l'argument tiré d'exemples ponctuels viole le précepte historique de l'auteur lui-même.", true),
        o("Feyerabend n'a jamais étudié Galilée", "Faux : il l'étudie longuement dans *Contre la méthode*.", false),
        o("Feyerabend refuse toute argumentation", "Il argumente ; c'est l'une des critiques (l'autocontradiction), non celle-ci.", false),
        o("Feyerabend confond science et technique", "Ce n'est pas une critique de Panis ici.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["ponderation", "cinq-criteres"], type: "vraifaux",
      affirmation: "Kuhn tient les cinq critères pour un algorithme qui détermine un choix unique de théorie.",
      juste: false,
      pourquoi: "Faux : ce sont des valeurs, vagues, parfois en conflit, que chacun pondère différemment. Elles guident le choix sans le déterminer, ce qui, selon Kuhn, répartit le risque dans la communauté.",
    },
    {
      id: "e27", niveau: 3, notions: ["adequation"], type: "nombre",
      question: "Falsificationnisme appliqué à Copernic contre Tycho Brahe : en quelle année Bessel mesure-t-il la première parallaxe stellaire (celle de 61 du Cygne) ?",
      reponse: 1838,
      pourquoi: "En 1838 : une mesure qui n'était pas disponible pour départager Copernic de Tycho depuis le XVIe siècle, ce qui rend absurde l'idée d'attendre la réfutation pour choisir.",
    },
    {
      id: "e28", niveau: 3, notions: ["cinq-criteres"], type: "qcm",
      question: "La théorie de Maxwell prévoit des ondes électromagnétiques, que Hertz produit en 1887. Quel critère de Kuhn illustre-t-elle ?",
      options: [
        o("La fécondité", "Oui : une théorie féconde découvre des phénomènes ou des relations nouvelles.", true),
        o("La précision", "La précision porte sur l'accord quantitatif avec des observations existantes.", false),
        o("La cohérence", "La cohérence concerne l'absence de contradiction interne et avec les théories admises.", false),
        o("La simplicité", "La simplicité concerne l'ordre mis dans des phénomènes autrement isolés.", false),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["concurrence"], type: "nombre",
      question: "Trois hypothèses A, B et C, équiprobables, expliquent les mêmes symptômes. Quel pourcentage de probabilité (arrondi à l'unité) chacune a-t-elle ?",
      reponse: 33,
      pourquoi: "100 divisé par 3 donne 33,33 %. Chaque hypothèse vaut 33 % ; ensemble, elles reviennent à dire « A ou B ou C », sans rivalité tant que les taux ne diffèrent pas.",
    },
    {
      id: "e30", niveau: 4, notions: ["feyerabend"], type: "validite",
      premisses: ["p → q", "q → r", "p"], conclusion: "r",
      consigne: "p : « les scientifiques acceptent des théories imparfaites » ; q : « c'est rationnel selon le critère de préférence » ; r : « leur comportement n'entraîne pas un adieu à la raison ». La conclusion suit-elle ? (Le raisonnement de Panis contre Feyerabend.)",
    },
    {
      id: "e31", niveau: 4, notions: ["incommensurabilite"], type: "validite",
      premisses: ["p → q", "q → r", "¬r"], conclusion: "¬p",
      consigne: "p : « on peut hiérarchiser deux paradigmes » ; q : « on peut les mettre en concurrence » ; r : « ils partagent au moins une prétention à la validité ». Si deux paradigmes n'ont aucune prétention commune, peut-on les hiérarchiser ?",
    },
    {
      id: "e32", niveau: 4, notions: ["coherence"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"], conclusion: "r ∨ s",
      consigne: "p : « le consensus est factuel » ; q : « il est rationnel » ; r : « il est insuffisant » ; s : « il est circulaire ». La reconnaissance intersubjective échoue-t-elle dans les deux cas ?",
    },
    {
      id: "e33", niveau: 4, notions: ["autorefutation", "incommensurabilite"], type: "qcm",
      question: "Quel est l'argument de Davidson (1974) contre l'idée de schèmes conceptuels radicalement intraduisibles ?",
      options: [
        o("Pour reconnaître qu'un système est un langage, il faut déjà pouvoir le traduire au moins en partie dans le nôtre", "Oui : l'intraductibilité radicale n'est donc pas une idée cohérente.", true),
        o("Toute traduction est parfaite", "Non : Davidson n'affirme pas cela, mais que l'on ne peut décréter une intraductibilité totale.", false),
        o("Les théories sont toutes mathématiques", "Non : c'est l'objection (discutée plus haut) que Panis récuse en partie.", false),
        o("Les paradigmes ne se succèdent pas", "Rien de tel dans cet argument.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["ponderation"], type: "qcm",
      question: "Dans le choix entre Ptolémée et Copernic, que montre le conflit entre cohérence externe et simplicité ?",
      options: [
        o("Que chaque critère peut désigner un vainqueur différent, de sorte que la pondération décide", "Oui : la cohérence jouait pour le géocentrisme, la simplicité pour Copernic.", true),
        o("Que la simplicité l'emporte toujours", "Non : elle n'a pas toujours le dernier mot, et elle peut être définie de plusieurs façons.", false),
        o("Que la cohérence externe n'a aucune valeur", "Non : elle jouait un rôle réel, puisque l'héliocentrisme heurtait la physique admise.", false),
        o("Que Copernic était plus précis que Ptolémée sur tous les points", "Non : avec ses épicycles, il n'était pas plus précis.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["problemes"], type: "qcm",
      question: "En 1846, l'irrégularité de l'orbite d'Uranus conduit Le Verrier à postuler une planète inconnue, Neptune. Dans le vocabulaire de Lakatos, qu'est-ce qui est modifié ?",
      options: [
        o("La ceinture protectrice (une hypothèse auxiliaire), le noyau dur restant intact", "Oui : on ajoute une masse inconnue au lieu de remettre en cause les lois de la dynamique et de la gravitation.", true),
        o("Le noyau dur, abandonné", "Non : les lois de Newton sont maintenues.", false),
        o("Les trois lois de la dynamique, remplacées", "Non : elles ne sont pas touchées.", false),
        o("Rien : c'est une expérience cruciale", "Non : l'épisode n'est pas un test décisif du noyau.", false),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["feyerabend"], type: "qcm",
      question: "Une position erronée est acceptée par la communauté grâce au prestige de son auteur. Que dit Panis ?",
      options: [
        o("Il faut l'attribuer à des causes externes (rhétorique, prestige, institutions), non à des raisons", "Oui : on distingue les raisons validées par le critère de préférence et les causes sociologiques de l'acceptation.", true),
        o("C'est une preuve de sa validité", "Non : l'acceptation par la communauté ne prouve pas la validité.", false),
        o("C'est rationnel selon le critère de préférence", "Non : le critère ne valide pas une position pour son prestige.", false),
        o("C'est impossible dans une communauté scientifique", "Non : l'histoire en offre des cas.", false),
      ],
    },
    {
      id: "e37", niveau: 4, notions: ["adequation", "problemes"], type: "qcm",
      question: "Pourquoi Newton remplace-t-il, dans son premier modèle, un soleil fixe et une planète par un centre de gravité commun (exemple de Lakatos) ?",
      options: [
        o("Parce que sa troisième loi (action et réaction) l'exige, sans qu'aucune anomalie observée l'y oblige", "Oui : un obstacle théorique interne au programme motive le changement.", true),
        o("Parce qu'une expérience cruciale avait réfuté son premier modèle", "Non : aucune anomalie observée n'est en cause dans l'exemple.", false),
        o("Pour plaire à la communauté scientifique", "Non : c'est une raison interne au programme.", false),
        o("Parce que Kepler le lui avait demandé", "Aucun rapport avec l'exemple.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["ponderation"], type: "qcm",
      question: "Quel risque Panis voit-il dans la pondération contextuelle des critères défendue par Kuhn ?",
      options: [
        o("Pondérer pour favoriser les théories déjà admises, donc une pétition de principe", "Oui : le poids des critères dépend du contexte, mais on tendrait à privilégier ceux que satisfont les théories admises.", true),
        o("Qu'il y ait trop peu de critères", "Ce n'est pas l'objection.", false),
        o("Que les critères soient toujours universels", "L'objection est inverse : leur pondération varie.", false),
        o("Que la précision soit ignorée", "Rien de tel.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["problemes"], type: "qcm",
      question: "Que peut-on dire de la dualité onde-particule comme exemple de remise en cause du principe de non-contradiction ?",
      options: [
        o("Elle n'en est pas une en mécanique quantique standard : la complémentarité distingue des contextes expérimentaux, donc il n'y a pas de contradiction sous le même rapport", "Oui : la révision éventuelle de la logique elle-même (logique quantique) est un autre débat, qui porte sur la distributivité.", true),
        o("Elle prouve que le principe de non-contradiction est faux", "Non : une entité n'est pas onde et particule dans le même contexte et sous le même rapport.", false),
        o("Elle réfute Aristote par une expérience cruciale", "Aucune expérience ne réfute ainsi un principe logique.", false),
        o("Elle ne concerne que les ondes sonores", "Non : elle concerne la lumière et la matière.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["ponderation", "cinq-criteres"], type: "qcm",
      question: "Deux robots sur Mars : A réussit photos et météo, B réussit les prélèvements de sol. Si photos et météo sont déjà connues, B paraît préférable, ce qui semble invalider le critère de préférence. Quelle lecture du chapitre lève la difficulté ?",
      options: [
        o("On distingue la préférence pour accepter une position (au regard de toutes ses prétentions) et la préférence pour agir selon des buts hiérarchisés ; le choix entre théories n'est pas un choix d'investissement", "Oui : la seconde dépend de buts hiérarchisés, non la première.", true),
        o("Le critère exige toujours d'envoyer un seul robot", "Non : il prescrit l'indécision (envoyer les deux) quand chaque robot résout un problème que l'autre ne résout pas.", false),
        o("Photos et climat sont toujours plus importants que le sol", "Cette hiérarchie n'est pas posée par le critère.", false),
        o("Il faut reconnaître que le critère est faux", "Non : l'exemple montre qu'il ne s'applique pas à un choix d'action.", false),
      ],
    },
  ],
};
