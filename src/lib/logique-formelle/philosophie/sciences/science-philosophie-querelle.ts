import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const sciencePhilosophieQuerelle: Chapitre = {
  id: "science-philosophie-querelle",
  titre: "Science et philosophie : querelle, autonomisation, apports",
  resume:
    "Pourquoi des physiciens (Weinberg, Krauss, Hawking, et Feynman selon la légende) jugent la philosophie inutile, et ce qu'on peut leur répondre ; comment les sciences se sont détachées de la philosophie naturelle et comment les philosophes ont réagi ; la naissance de la philosophie des sciences ; le scientisme et l'anti-scientisme, y compris face à la religion et dans la tradition islamique ; enfin les quatre apports de la philosophie aux sciences (clarifier, évaluer, former des concepts, faire dialoguer), illustrés par des cas de biologie, de sciences cognitives et de physique.",
  notions: [
    { id: "fosse", nom: "Le fossé entre savants et philosophes : les « deux sœurs » de Hamburger, les sauts hors de l'intuition, le climat de l'après-guerre" },
    { id: "inutilite", nom: "La thèse de l'inutilité : les arguments de Weinberg, de Krauss, de Houston ; l'attribution douteuse à Feynman" },
    { id: "positions", nom: "Les trois positions anti-philosophiques : superflue, séparée, nuisible" },
    { id: "reponses", nom: "Les réponses aux détracteurs : auto-application, échantillon, biais de sélection, concepts préalables à l'expérience" },
    { id: "autonomisation", nom: "L'autonomisation des sciences : l'histoire des scissions, ses nuances, les instruments" },
    { id: "reactions", nom: "Les réactions des philosophes : repli, forteresse, clarification, fondement, offensive ; l'empiètement sur les valeurs" },
    { id: "naissance", nom: "La naissance de la philosophie des sciences : Ampère, Whewell, Comte, Bernard, Bachelard, le Cercle de Vienne" },
    { id: "scientisme", nom: "Le scientisme : définitions (Hayek, Popper, Habermas), formes, autoréfutation, meilleure défense" },
    { id: "antiscientisme", nom: "L'anti-scientisme : ses dissociations, ses excès, la position médiane" },
    { id: "religion", nom: "Le scientisme face à la religion : naturalisme méthodologique et métaphysique, typologies, tradition islamique" },
    { id: "raisons", nom: "Raisons externes et raisons internes de recourir à la philosophie ; internalisme et externalisme ; trois épistémologies" },
    { id: "apports", nom: "Les quatre apports : clarifier, évaluer, former des concepts et des théories, faire dialoguer" },
    { id: "cas-biologie", nom: "Les cas de biologie : cellules souches, organoïdes, gène, immunité, symbiose, altruisme" },
    { id: "cas-autres", nom: "Les cas des sciences cognitives et de la physique ; la portée et les limites de la preuve par les cas" },
  ],
  sections: [
    {
      id: "inutilite",
      titre: "La thèse de l'inutilité de la philosophie",
      blocs: [
        {
          b: "p",
          t: "Beaucoup de chercheurs en sciences de la nature tiennent la philosophie, et surtout la philosophie des sciences, pour un détour sans profit. Beaucoup de philosophes, de leur côté, connaissent mal l'état réel des sciences dont ils parlent. Ce chapitre examine cette querelle en quatre temps : l'accusation d'inutilité et ses réponses ; l'histoire de la séparation des sciences et de la philosophie ; le scientisme et son contraire ; ce que la philosophie apporte, de fait, aux pratiques scientifiques. Les définitions de l'épistémologie et de la philosophie des sciences sont dans le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » ; elles ne sont pas reprises ici. Le chapitre s'appuie sur un essai de synthèse qui plaide pour l'utilité de la philosophie des sciences ; il y est désigné par « le texte étudié », ses thèses sont présentées comme des thèses d'auteur, et ses erreurs sont corrigées au passage.",
        },
        {
          b: "histoire",
          titre: "1984-1986 : l'Académie des sciences invite les philosophes",
          t: [
            "En 1984, l'Académie des sciences de Paris charge le médecin Jean Hamburger d'organiser une série d'exposés de philosophes de l'épistémologie, chacun suivi d'une discussion avec des scientifiques. Les actes paraissent en 1986 sous le titre *La philosophie des sciences aujourd'hui*.",
            "On y trouve des mathématiciens et des physiciens (René Thom, Anatole Abragam), des biologistes (Antoine Danchin, de l'Institut Pasteur) et des philosophes : Pierre Jacob, héritier de la philosophie analytique des sciences et du positivisme logique, Gilles Granger, qui étudie le travail scientifique, Daniel Andler, tourné vers les sciences cognitives. Le volume situe bien le débat français des années 1980 entre scientifiques et épistémologues.",
          ],
        },
        {
          b: "h",
          t: "Les « deux sœurs » et leur brouille",
        },
        {
          b: "p",
          t: "Dans sa préface, Hamburger part d'un constat : la science et la philosophie, longtemps liées, se sont séparées. Pascal, qui écrit à seize ans un essai sur les coniques, Descartes, qui invente la géométrie analytique avant d'écrire les *Principes de la philosophie*, Leibniz, qui forge le calcul infinitésimal, étaient tout à la fois savants et philosophes. Depuis deux siècles, et davantage encore au XXe siècle, les voies divergent. Le philosophe reproche au savant de philosopher sans avoir lu Hume, Kant ou Wittgenstein ; le savant reproche à la philosophie son ésotérisme et lui conseille de passer plus de temps au laboratoire. Hamburger plaide pour un dialogue.",
        },
        {
          b: "h",
          t: "Des mondes qui échappent à l'intuition",
        },
        {
          b: "p",
          t: "Hamburger donne une raison de fond à cette brouille : la physique du XXe siècle a montré que les concepts d'espace et de temps de l'échelle humaine ne s'imposent pas. Les postulats d'Euclide et la physique de Newton, à force d'être ressassés, avaient fini par passer pour des évidences. Les géométries non euclidiennes, puis la relativité et la physique quantique, ont ruiné cette confiance, et pourtant ces théories abstraites prédisent mieux les résultats expérimentaux que les anciens algorithmes. Le chapitre « Faillibilisme et histoire des réfutations » traite en détail ces évidences renversées ; voici les quatre exemples que Hamburger retient, avec les précisions qu'un lecteur doit ajouter.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Onde et corpuscule", t: "À l'échelle atomique, un même objet (électron, photon) manifeste selon le dispositif des comportements d'onde (interférences) ou de grain (impacts localisés). Aucun objet familier ne se comporte ainsi." },
            { titre: "Les relations d'incertitude (Heisenberg, 1927)", t: "On ne peut pas attribuer à une particule, en même temps, une position et une impulsion toutes deux parfaitement précises. Le texte de Hamburger dit que la vitesse devient « inconnaissable » : la formule est trop faible ou trop forte selon les interprétations (limite de nos instruments, ou absence de valeur simultanée définie). Le contenu des relations est mathématique ; l'interprétation reste débattue." },
            { titre: "L'intervention de l'observateur", t: "La mesure modifie l'état mesuré et sélectionne un résultat. L'« observateur » n'est pas nécessairement un esprit humain : c'est tout dispositif de mesure. Ce qu'est exactement une mesure est le célèbre problème de la mesure, que les philosophes de la physique ont repris." },
            { titre: "Un espace fini sans bord", t: "La surface d'une sphère est finie et n'a pas de bord ; on peut imaginer, par analogie, un espace à trois dimensions fini sans frontière. La question « qu'y a-t-il au-delà ? » suppose un espace plus vaste dans lequel il serait plongé, dont la théorie n'a pas besoin." },
          ],
        },
        {
          b: "p",
          t: "Hamburger conclut que le « dessin figuratif » de la réalité est devenu interdit : la pensée doit s'appuyer sur des mathématiques qu'aucune image ne rend. Ce point nourrit la brouille. Un savant formé au calcul trouve la discussion interprétative bavarde ; un philosophe qui ne maîtrise pas le formalisme ne peut la mener sérieusement.",
        },
        {
          b: "h",
          t: "Un fossé aux deux versants",
        },
        {
          b: "cartes",
          items: [
            { titre: "Versant des philosophes", t: "Certains ignorent l'état réel des sciences actuelles. Laplane et ses collègues notent qu'un nombre important de philosophes méprisent la science ou ne lui voient pas de pertinence pour leurs travaux." },
            { titre: "Versant des scientifiques", t: "La philosophie paraît intruse et pointilleuse : ses distinctions semblent insignifiantes à qui juge la science pragmatique et empirique, faite d'intuition, d'expérimentation et de contingence. Peu de chercheurs, constate le même article, perçoivent les bénéfices de la réflexion philosophique." },
            { titre: "Causes avancées", t: "L'hyperspécialisation, la pression des financements, les impératifs de production (on manque de temps pour lire en dehors de sa spécialité)." },
          ],
        },
        {
          b: "histoire",
          titre: "Le climat de l'après-guerre : une explication, non une démonstration",
          t: [
            "On date volontiers du milieu du XXe siècle une montée de la méfiance envers la philosophie dans les sciences. Après 1945, le centre de gravité scientifique se déplace vers les États-Unis (le MIT, Berkeley, Princeton), les projets militaires et technologiques dominent, le pragmatisme prévaut, et l'enseignement de la philosophie des sciences recule dans la formation des physiciens. Trois traits résument ce climat : l'orientation vers l'efficacité immédiate, l'idée que la philosophie est une perte de temps, le renouvellement des générations.",
            "Cette explication sociologique est plausible, mais elle n'est pas démontrée : aucune statistique sur l'enseignement ne l'appuie. Elle contraste avec la génération précédente (Einstein, Bohr, Heisenberg, Schrödinger), dont la culture philosophique était marquée. Une formule illustre l'esprit du nouveau climat : « tais-toi et calcule », dont l'origine est vérifiée dans le chapitre « Crise scientifique, formation philosophique et enseignement des sciences », qui reprend aussi la question de la formation.",
          ],
        },
        {
          b: "h",
          t: "Les arguments de l'inutilité",
        },
        {
          b: "p",
          t: "L'hostilité des physiciens prend trois tons. L'**ironie** : une phrase fameuse compare la philosophie des sciences à l'ornithologie vue par les oiseaux (voir ci-dessous, sa provenance est douteuse). L'**argument institutionnel** : Weinberg dresse un bilan des services rendus. Le **refus du pourquoi** : Krauss tient pour sans portée scientifique les questions ultimes. Chacun appelle un examen précis.",
        },
        {
          b: "piege",
          titre: "Une citation à vérifier avant de l'attribuer",
          t: [
            "« La philosophie des sciences est aussi utile aux scientifiques que l'ornithologie l'est aux oiseaux » : on prête volontiers cette phrase à Richard Feynman (1918-1988). Aucune source primaire ne la lui donne. Les plus anciennes occurrences retrouvées par l'auteur du texte étudié se trouvent chez Charles Birch (*Process Studies*, 1990) et chez Willis Harman (1991), qui rapportent une remarque anonyme. Son attribution à Feynman est donc à présenter comme douteuse.",
            "La leçon est celle de la prudence critique : une phrase qui s'accorde au style d'un auteur est crue sur parole parce qu'elle lui ressemble. Même le texte que nous étudions se contredit sur ce point, en la lui attribuant d'abord avec réserve, puis sans réserve. Retiens-la comme une anecdote, jamais comme un argument de Feynman.",
          ],
        },
        {
          b: "def",
          titre: "L'argument institutionnel de Weinberg",
          t: [
            "Steven Weinberg (1933-2021), prix Nobel de physique 1979 avec Sheldon Glashow et Abdus Salam pour l'unification des interactions électromagnétique et faible, consacre un chapitre de *Dreams of a Final Theory* (1992), « Against Philosophy », à la valeur de la philosophie pour la physique. Il affirme ne connaître personne qui, ayant participé activement à l'avancement de la physique d'après-guerre, ait vu sa recherche significativement aidée par le travail des philosophes. Il y voit une « inefficacité déraisonnable de la philosophie », écho ironique à Eugene Wigner, qui avait parlé en 1960 de l'« efficacité déraisonnable des mathématiques » dans les sciences de la nature.",
            "Il ajoute que, lorsque des doctrines philosophiques ont aidé les physiciens, elles ont gardé leur influence bien après avoir cessé d'être utiles, et que l'apport de la philosophie a été surtout négatif : elle protège parfois les physiciens des préjugés d'autres philosophes.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Reconstruction du cœur de l'argument : $p$ « la philosophie aide la physique », $q$ « des physiciens majeurs d'après-guerre ont été significativement aidés par des philosophes ». La forme est valide (le modus tollens, voir le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle »). Toute la discussion porte donc sur les prémisses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La prémisse empirique est faible", t: "« Je ne connais personne » n'est pas un recensement : l'échantillon est celui de l'auteur, et le critère (« significativement aidé ») n'est pas défini." },
            { titre: "L'inférence est trop rapide", t: "Une aide diffuse (clarifier un concept, écarter une confusion, fixer un vocabulaire) échappe à un décompte de grands noms. La clause « d'après-guerre » exclut aussi d'emblée Einstein, Bohr ou Heisenberg ; un contre-exemple postérieur à 1945 est John Bell, qui part en 1964 d'une question de fondements que l'orthodoxie jugeait philosophique. On répondra que Bell est un physicien : la frontière entre philosophie et physique de fondements est justement ce qui est en jeu." },
            { titre: "La thèse est elle-même philosophique", t: "Juger ce qui vaut comme bonne méthode ou comme explication satisfaisante est un travail d'épistémologie. Weinberg le fait dans le chapitre même où il le déclare inutile." },
            { titre: "Même Weinberg concède un rôle", t: "Un rôle de protection contre de mauvaises philosophies reste un rôle : il suppose de connaître la philosophie, donc de s'y former." },
          ],
        },
        {
          b: "def",
          titre: "Krauss : le refus du pourquoi",
          t: [
            "Lawrence Krauss (né en 1954), dans *A Universe from Nothing* (2012), tient pour sans valeur scientifique les questions « pourquoi ? » ultimes. Son raisonnement reconstruit : toute explication appelle l'explication de son explication, d'où une régression sans fin, que l'image des « tortues jusqu'en bas » désigne ; or la science s'arrête à des « comment » vérifiables ; donc les « pourquoi » ultimes sont sans portée scientifique.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Une question métaphysique légitime", t: "Demander pourquoi il y a quelque chose plutôt que rien met en jeu le principe de raison suffisante : on peut le rejeter, on ne peut pas dire qu'il est sans portée sans en discuter." },
            { titre: "Refuser la régression ne la résout pas", t: "On décide de ne pas poser la question : c'est un choix de méthode, non une réponse. Le « rien » du titre est d'ailleurs contesté : le philosophe David Albert objecte que le vide quantique est un état physique structuré, soumis à des lois, et non le rien de la métaphysique." },
            { titre: "Un lien avec l'argument cosmologique", t: "Le débat sur la régression infinie et sur une cause première est central pour l'argument cosmologique, qu'utilise la théologie. Voir les chapitres « Création du monde : ḥudūth et qidam » (domaine « Philosophie de la nature ») et « Nécessaire, possible, cause et Dieu comme Être nécessaire » (domaine « Métaphysique »)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que cet exemple apporte à la théologie islamique",
          t: "Pour un théologien, la leçon est double. Refuser le pourquoi n'est pas répondre au pourquoi : le débat reste ouvert, et il relève d'arguments d'un autre ordre (preuves philosophiques et de kalām). Mais il ne faut pas non plus faire de l'ignorance présente de la science une preuve de Dieu : une cause invoquée seulement pour combler un trou reste exposée à la prochaine avancée. La force de la position croyante se juge sur l'argument métaphysique lui-même, que le chapitre « Faillibilisme et histoire des réfutations » invite déjà à ne pas adosser à une théorie physique provisoire.",
        },
        {
          b: "def",
          titre: "Le progrès et l'inutilité : l'argument de Krauss et de Houston",
          t: [
            "Krauss soutient aussi que la philosophie des sciences n'a aucun impact sur la physique. Il reprend en 2012 une plaisanterie prêtée à Woody Allen (ceux qui ne savent pas faire, enseignent), puis ajoute que les philosophes ont raison de se sentir menacés, parce que la science progresse et que la philosophie non. Le mathématicien Kevin Houston (*How to Think Like a Mathematician*, 2009) tire une conclusion voisine : les mathématiques progressent parce qu'on y prouve les énoncés, alors que les philosophes débattent encore des questions que se posaient les Grecs.",
          ],
        },
        {
          b: "argument",
          premisses: ["p ∧ ¬q", "¬q → r"],
          conclusion: "r",
          legende: "$p$ « la science progresse », $q$ « la philosophie progresse », $r$ « la philosophie est inutile ». L'argument est valide ; sa seconde prémisse (ce qui ne progresse pas est inutile) est la plus fragile, et la première est discutable (voir le biais de sélection plus bas).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les mathématiques ont aussi des controverses de fond", t: "L'intuitionnisme et l'axiome du choix en sont des exemples (voir la logique « Logique intuitionniste »). Les mathématiciens ne s'accordent pas sur tout, même s'ils s'accordent sur ce qui est prouvé dans un cadre donné." },
            { titre: "Les questions ont changé de forme", t: "La logique moderne, la philosophie du langage, la théorie de la connaissance reprennent des questions antiques dans des termes que les Grecs ne pouvaient écrire. Dire que « les mêmes questions » reviennent oublie ce travail." },
            { titre: "Un constat de méthode n'est pas un constat de valeur", t: "Que la philosophie ne procède pas par preuves formelles ne dit rien de l'utilité de ses analyses. L'argument de Houston est une remarque sur la méthode, qu'on a faussement transformée en jugement." },
          ],
        },
        {
          b: "def",
          titre: "Hawking et Mlodinow : « la philosophie est morte »",
          t: "Dans *The Grand Design* (2010), Stephen Hawking et Leonard Mlodinow déclarent dès le premier chapitre la philosophie morte, faute d'avoir suivi les développements de la physique moderne. Le livre développe ensuite une doctrine de l'objectivité des modèles (le *model-dependent realism*), c'est-à-dire de la philosophie. C'est un cas d'auto-application : la déclaration d'inutilité est suivie d'une prise de position philosophique.",
        },
        {
          b: "p",
          t: "Le même mépris se retrouve dans la vulgarisation : Neil deGrasse Tyson, astrophysicien et animateur, a laissé entendre en 2014, dans un entretien de podcast, que s'attarder sur des questions philosophiques sans fin pouvait nuire à la productivité. C'est une remarque de ton, non un argument ; elle appelle la même réponse d'auto-application (juger de la productivité d'une pratique est une question de méthode et de valeur). Les mêmes propos, de Hawking à Krauss, motivent l'objectif de ce chapitre : répondre au mépris par des cas précis.",
        },
        {
          b: "retenir",
          t: [
            "La thèse de l'inutilité prend la forme de l'ironie (une phrase attribuée à tort à Feynman), de l'argument institutionnel (Weinberg) ou du refus du pourquoi (Krauss) ; on y ajoute l'argument du progrès (Krauss, Houston) et la proclamation de Hawking.",
            "Un argument valide n'est solide que si ses prémisses le sont : pour Weinberg la prémisse empirique est faible ; pour Krauss, l'inférence « ne progresse pas donc inutile ».",
            "Refuser le pourquoi est un choix de méthode, non une réponse, et ne démontre rien pour ou contre l'existence de Dieu.",
            "Le fossé tient à des raisons réelles : intuition ébranlée par la physique du XXe siècle, spécialisation, pression de la production ; l'explication par le climat de l'après-guerre est plausible, non démontrée.",
          ],
        },
      ],
    },
    {
      id: "positions-reponses",
      titre: "Trois positions anti-philosophiques et réponses aux détracteurs",
      blocs: [
        {
          b: "def",
          titre: "les trois positions anti-philosophiques",
          t: [
            "On distingue trois versions de la thèse d'inutilité, qu'un même auteur peut mêler :",
            "**1. La philosophie est superflue** : la science est autonome et se suffit ; la philosophie n'ajoute rien à ce que la science fait déjà.",
            "**2. La philosophie est séparée** : la science progresse sans elle ; il faut séparer strictement les deux domaines, sans accuser la philosophie de nuire.",
            "**3. La philosophie est nuisible** : elle freine la science, par ses dogmes ou par sa façon de poser les questions.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Où classer qui ?", t: "Weinberg relève de la première et de la troisième (superflue, parfois nuisible quand une doctrine survit à son utilité). Krauss relève surtout de la première et de la deuxième. La thèse « préscientifique » (voir plus bas) mêle la première et la troisième en les indexant sur le temps : la philosophie était utile quand la science n'existait pas, elle fait obstacle depuis." },
            { titre: "Pourquoi les distinguer", t: "Les réponses ne sont pas les mêmes. Contre la première, on montre des services rendus ; contre la deuxième, on montre que la frontière est poreuse ; contre la troisième, on montre que les doctrines nuisibles sont elles-mêmes critiquées de l'intérieur par la philosophie." },
          ],
        },
        {
          b: "h",
          t: "La forme la plus défendable de la thèse",
        },
        {
          b: "p",
          t: "Il faut présenter les détracteurs sous leur forme la plus forte. Elle n'affirme pas que la philosophie est sans valeur. Elle dit trois choses plus modestes : que l'aide **pratique** de la philosophie académique contemporaine à la recherche quotidienne est faible ; qu'une doctrine philosophique devenue orthodoxie peut entraver la recherche (le cas que Weinberg donne du positivisme) ; que les philosophes ont du mal à suivre les contenus techniques. Ces trois constats sont en partie vrais ; le désaccord porte sur le sens de « pratique » et sur ce qu'on doit appeler un service rendu.",
        },
        {
          b: "h",
          t: "La thèse « préscientifique »",
        },
        {
          b: "p",
          t: "Selon cette version, la philosophie était utile quand il n'y avait pas de science ; maintenant qu'il y en a, elle est devenue superflue, voire un obstacle, par arrogance et par méthodologie insulaire. Elle prolonge la loi des trois états d'Auguste Comte (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ») : l'état métaphysique est transitoire, l'état positif lui succède. L'objection est double. La loi des trois états est elle-même une thèse philosophique, une philosophie de l'histoire. Et les sciences n'ont pas supprimé les questions de méthode, de fondement et de valeur : elles les ont rendues plus pressantes.",
        },
        {
          b: "h",
          t: "« Les sciences ont résolu les problèmes de la philosophie »",
        },
        {
          b: "p",
          t: "On avance que les sciences ont répondu à des questions débattues depuis des millénaires : les neurosciences à la question du libre arbitre, la physique à la nature de l'espace et du temps, la biologie moléculaire à la nature de la vie, la théorie de l'information à celle de la connaissance ; on cite même la durée de l'amour, qu'un neurobiologiste chiffre en mois. Deux réponses. D'abord, une science ne résout pas une question philosophique, elle la déplace : les neurosciences précisent les causes neurales et les lois, le problème de la responsabilité reste entier. Ensuite, il faut regarder ce qui est effectivement mesuré : une phase de la passion amoureuse, observée par des indicateurs, n'est pas la réponse à « qu'est-ce qu'aimer ? ».",
        },
        {
          b: "h",
          t: "Les réponses générales",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. L'auto-application", t: "« La philosophie est inutile » est une thèse sur la valeur d'un savoir et sur la bonne méthode : c'est une thèse philosophique. La contester ou la défendre, c'est déjà philosopher. L'argument se met en forme dans l'encadré qui suit." },
            { titre: "2. L'échantillon et les contre-exemples", t: "Un décompte de grands noms qu'on a connus ne prouve pas qu'aucun physicien n'a été aidé : voir les cartes de la section précédente. Les philosophies implicites des physiciens (le réalisme qu'ils pratiquent, leurs critères de simplicité) sont reprises dans le chapitre « Crise scientifique, formation philosophique et enseignement des sciences »." },
            { titre: "3. Le biais de sélection", t: "Dès qu'une question reçoit une méthode précise, on la range parmi les sciences et on cesse de l'appeler philosophique : la psychologie, la logique formelle, la sociologie se sont détachées ainsi. Comparer une science à un domaine défini par ce qui reste ouvert donne mécaniquement l'avantage à la première." },
            { titre: "4. Les concepts précèdent l'expérience", t: "Objection : la vérité scientifique ne vient que de l'expérimentation, donc la philosophie est dispensable. Réponse : l'expérimentation suppose des concepts, des hypothèses, des choix de méthode qui ne sont pas empiriques ; on ne teste que ce qu'on a d'abord formulé. Confondre la méthode du test et l'ensemble de la connaissance est un réductionnisme de la méthode. Voir aussi l'observation chargée de théorie dans « Faillibilisme et histoire des réfutations »." },
            { titre: "5. Une autre fonction", t: "La fonction de la philosophie des sciences n'est pas de faire avancer la physique à la façon d'un laboratoire, mais de clarifier concepts et justifications : l'induction, la mesure en mécanique quantique, la démarcation. Elle peut aussi, on le verra plus loin, servir plus directement." },
            { titre: "6. Une comparaison trompeuse", t: "Comparer à la mathématique, où l'on prouve, oublie que les philosophes argumentent sans démontrer au sens formel, et que cette différence de méthode n'est pas une différence de valeur." },
          ],
        },
        {
          b: "h",
          t: "Aristote et l'auto-application : le dilemme du Protreptique",
        },
        {
          b: "p",
          t: "Une tradition attribue à Aristote, dans un ouvrage perdu connu par des citations (le *Protreptique*), un argument en dilemme que la logique propositionnelle exprime exactement. Soit $p$ « il faut philosopher » et $q$ « on doit philosopher (c'est-à-dire raisonner sur la question) ».",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬p → q", "p ∨ ¬p"],
          conclusion: "q",
          legende: "Si l'on doit philosopher, on doit philosopher. Si l'on ne doit pas, il faut encore philosopher pour établir qu'on ne doit pas. Or on doit philosopher ou on ne le doit pas. L'argument est valide : dilemme constructif.",
        },
        {
          b: "piege",
          titre: "Une équivocation sur « philosopher »",
          t: "L'argument est valide, mais sa force dépend de la prémisse « si on ne doit pas, il faut philosopher pour le montrer ». Elle prend « philosopher » au sens large de raisonner de façon critique sur ce qu'on doit faire, que même le scientifique pratique. Les détracteurs visent un autre objet : la philosophie comme discipline académique spécialisée. Le dilemme établit qu'on ne peut rejeter toute réflexion de fond sans réfléchir ; il ne prouve pas que la discipline instituée soit utile à la recherche. Pour passer de l'un à l'autre, il faut des exemples précis, qu'offrent les sections suivantes.",
        },
        {
          b: "h",
          t: "Le contre-pied logique : réfuter une prémisse n'établit pas le contraire",
        },
        {
          b: "p",
          t: "Quand on a montré que la prémisse « ce qui ne progresse pas est inutile » est fausse, on n'a pas démontré l'utilité de la philosophie : il faut un argument positif. L'erreur symétrique est de conclure de « elle progresse (autrement) » à « elle n'est pas inutile » en s'appuyant sur la prémisse même qu'on vient de rejeter. Le raisonnement « si elle ne progresse pas, elle est inutile ; or elle progresse ; donc elle n'est pas inutile » est un cas de négation de l'antécédent, qui n'est pas valide. Voir les exercices.",
        },
        {
          b: "h",
          t: "Une réponse venue des physiciens : Sean Carroll",
        },
        {
          b: "p",
          t: "En juin 2014, le physicien Sean Carroll publie sur son blog un billet intitulé « Physicists Should Stop Saying Silly Things about Philosophy ». Il y critique le dédain que des physiciens connus affichent envers la philosophie, et soutient que les physiciens font de la philosophie sans le savoir, que certains problèmes de physique (mesure quantique, flèche du temps) bénéficient du travail des philosophes, et que dénigrer la discipline revient à n'en voir que la caricature. Ce billet est parfois attribué à Krauss par erreur ; il est de Carroll.",
        },
        {
          b: "rem",
          titre: "Deux attitudes injustifiées",
          t: "Face à ce climat, certains philosophes sombrent dans l'obséquiosité et certains scientifiques dans l'hostilité ignorante. Aucune des deux n'est justifiée, et elles viennent toutes deux d'avoir intériorisé le mépris : celui que les scientifiques ont pour l'intérêt de la philosophie envers la science, et celui que les philosophes en conçoivent d'eux-mêmes. L'utilité de la philosophie ne se voit pas de loin : il faut un philosophe qui ne manque pas de culture scientifique, ou un scientifique d'esprit philosophique, pour la dépister dans la pratique.",
        },
        {
          b: "retenir",
          t: [
            "Superflue, séparée, nuisible : trois thèses distinctes, aux réponses distinctes ; la forme la plus défendable est modeste (peu d'aide pratique, risque de dogme, difficulté technique).",
            "Réponses : auto-application, échantillon et contre-exemples, biais de sélection, concepts préalables à l'expérience, fonction différente, comparaison trompeuse.",
            "Le dilemme du Protreptique est valide mais équivoque sur « philosopher » ; il ne dispense pas de montrer des services précis.",
            "Réfuter une prémisse n'établit pas la thèse contraire : « elle progresse donc elle n'est pas inutile » est une négation de l'antécédent.",
          ],
        },
      ],
    },
    {
      id: "autonomisation",
      titre: "Autonomisation des sciences et réactions des philosophes",
      blocs: [
        {
          b: "def",
          titre: "autonomisation d'une science",
          t: "Une discipline s'**autonomise** quand elle se donne un objet délimité, des méthodes propres, des critères internes pour juger ses résultats, une communauté et des institutions (revues, laboratoires, chaires, diplômes). L'autonomisation est un processus graduel, jamais un instant : une même discipline peut être autonome pour ses méthodes et dépendante de la philosophie pour ses fondements.",
        },
        {
          b: "h",
          t: "La thèse de la scission",
        },
        {
          b: "p",
          t: "L'histoire de la science, dit un récit courant, est celle de la séparation d'une branche de la philosophie après l'autre. Reconstruisons-le comme argument.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Au départ, tout savoir rationnel est de la philosophie.",
            "Chaque science se détache quand elle trouve sa méthode propre : la géométrie, avec Euclide ; la physique, avec Galilée et Newton ; puis la chimie, la biologie, la psychologie, la sociologie, l'économie, la logique formelle.",
            "Donc le champ de la philosophie rétrécit, et la question se pose : que lui reste-t-il (les valeurs, la sagesse, l'existence, la liberté, le bonheur, la beauté) ?",
          ],
        },
        {
          b: "p",
          t: "Ce récit contient une part de vérité, mais il demande des nuances de fait. Les cartes suivantes les donnent discipline par discipline. Une précision de chronologie évite d'abord des dates contradictoires : la source étudiée situe l'émancipation tantôt au XVIe siècle, tantôt au XVIIe, et la philosophie des sciences au XIXe et au XXe. On retiendra que la « révolution scientifique » se situe entre 1543 (le *De revolutionibus* de Copernic et l'anatomie de Vésale) et 1687 (les *Principia* de Newton) ; que l'autonomie des disciplines est un processus graduel, qui s'étale du XVIIe au XXe siècle selon les sciences ; et que la philosophie des sciences comme réflexion instituée vient après.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Mathématiques et géométrie", t: "Euclide rédige les *Éléments* vers 300 avant J.-C. Dire que la géométrie s'est alors « séparée » de la philosophie est discutable : elle se développe dans un milieu que les philosophes de l'Académie de Platon fréquentaient, et l'idéal d'une science démonstrative que décrit Aristote dans les *Seconds analytiques* s'en inspire. Les disciplines formelles (mathématiques, logique) se distinguent très tôt des sciences d'expérience." },
            { titre: "Physique", t: "Au XVIIe siècle, Galilée, Descartes et Newton gardent un cadre philosophique : le grand livre de Newton s'intitule *Principes mathématiques de la philosophie naturelle* (*Philosophiae naturalis principia mathematica*, 1687). Le mot *scientist* n'est proposé par William Whewell que vers 1833-1834 ; au milieu du XIXe siècle encore, le *Traité de philosophie naturelle* de Thomson (Lord Kelvin) et Tait (1867) est un livre de physique." },
            { titre: "Chimie et biologie", t: "Lavoisier fonde la chimie moderne dans le *Traité élémentaire de chimie* (1789). La physiologie expérimentale s'affirme au XIXe siècle avec Claude Bernard. Le mot « biologie » date du début du XIXe siècle." },
            { titre: "Sciences de l'homme", t: "La sociologie reçoit son nom de Comte (vers 1838) et son programme de Durkheim (*Les règles de la méthode sociologique*, 1895). La psychologie expérimentale s'institutionnalise avec le laboratoire de Wilhelm Wundt à Leipzig (1879). Adam Smith, auteur de *La richesse des nations* (1776), était professeur de philosophie morale." },
            { titre: "Logique", t: "George Boole (*Les lois de la pensée*, 1854) et Frege (*Idéographie*, 1879) la placent aux frontières des mathématiques ; elle reste aujourd'hui un lieu commun de la philosophie et des mathématiques." },
            { titre: "Sciences cognitives", t: "Dans les années 1950-1970, elles se constituent au croisement de la psychologie, de la linguistique, de l'informatique, des neurosciences et de la philosophie (voir le chapitre « Histoire et disciplines des sciences cognitives » du domaine « Philosophie de l'esprit »)." },
          ],
        },
        {
          b: "h",
          t: "L'imprécision de l'expérience",
        },
        {
          b: "p",
          t: "Un argument historique explique pourquoi les sciences d'expérience ont tardé : tant que l'expérience était imprécise, on devait travailler avec des théories philosophiques ; quand la machine du XVIIe siècle a permis des mesures fiables (l'horloge à pendule de Huygens, vers 1657, le télescope de Galilée en 1609-1610, la pompe à vide, la balance de précision), l'expérience est devenue un tribunal crédible, et la « philosophie naturelle » s'est partagée. L'argument est utile mais incomplet. Les instruments existaient avant (astrolabe, optique de la lumière et de la vision d'Ibn al-Haytham). La rupture du XVIIe siècle est aussi mathématique : Galilée et Newton ne font pas seulement mesurer, ils mathématisent.",
        },
        {
          b: "histoire",
          titre: "En terre d'islam : la philosophie comme cadre, les sciences comme métiers",
          t: [
            "Dans la civilisation classique de l'islam, la falsafa (la philosophie) couvre l'ensemble des sciences rationnelles, appelées aussi « sciences des Anciens » (*ʿulūm al-awāʾil*). Al-Fārābī (Xe siècle) les classe dans son *Iḥṣāʾ al-ʿulūm* (« Dénombrement des sciences »). Ibn Sīnā réunit dans son *Shifāʾ* la logique, la physique, les mathématiques et la métaphysique sous une même sagesse (*ḥikma*).",
            "Mais la pratique des sciences est déjà spécialisée : la médecine d'al-Rāzī (*al-Ḥāwī*) et d'Ibn Sīnā (*al-Qānūn*), l'optique d'Ibn al-Haytham (*Kitāb al-Manāẓir*, vers 1020, avec une méthode expérimentale), qui critique aussi Ptolémée dans ses *Doutes sur Ptolémée*. Chacune a ses critères propres.",
            "La tradition tire déjà une ligne de partage : al-Ghazālī (m. 1111), dans l'*Iḥyāʾ ʿulūm al-dīn*, compte la médecine et l'arithmétique parmi les devoirs collectifs (*farḍ kifāya*), c'est-à-dire que la communauté doit disposer de gens qui les maîtrisent. Dans le *Tahāfut al-falāsifa* (vers 1095), il examine vingt thèses des falāsifa : les sciences de calcul n'en sont pas l'objet, mais certaines thèses métaphysiques (l'éternité du monde, la science divine limitée aux universaux, la négation de la résurrection des corps) font selon lui sortir de la foi. C'est une version médiévale du partage entre ce que la démonstration scientifique établit et ce que la métaphysique prétend en son nom.",
          ],
        },
        {
          b: "h",
          t: "Les réactions des philosophes",
        },
        {
          b: "p",
          t: "Face au rétrécissement de leur territoire, les philosophes ont réagi de cinq façons, qu'on peut décrire comme des tactiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Le repli", t: "La philosophie vaut pour elle-même, non comme servante des sciences : on se tourne vers la littérature, les valeurs, les thèmes existentiels « sur lesquels la science n'a rien à dire »." },
            { titre: "2. La forteresse", t: "On imite la rigueur scientifique en bâtissant des systèmes comme des forteresses, autour d'entités qu'on ne peut localiser (âme, conscience pure, liberté, Dieu ; Brahman, Tao, Cosmos, Esprit, Néant, Être). L'auteur du texte étudié y voit un retour en force aux thèmes religieux ; c'est une généralisation non étayée, car la philosophie analytique contemporaine est largement naturaliste." },
            { titre: "3. La clarification défensive", t: "On cherche des raisons extrinsèques d'utilité : aider à bien poser les questions, décrire les problèmes, évaluer les preuves. Exemples : la mesure quantique, la flèche du temps, la nature des probabilités. Les « mauvaises questions » de l'ère préscientifique (la nature du feu, le mouvement naturel) montrent ce qu'une mauvaise formulation coûte." },
            { titre: "4. Le fondement", t: "La philosophie concède aux sciences le savoir positif mais se réserve les **conditions de possibilité** du savoir : elle pense le savoir dans sa généralité (la théorie de la connaissance). C'est un désir de garder la tutelle. Le paradoxe est que, dans la nostalgie de cette tutelle devenue impossible, la philosophie des sciences risque de se placer sous la dépendance des sciences." },
            { titre: "5. L'offensive", t: "On oppose la connaissance philosophique à la connaissance scientifique : c'est l'anti-scientisme militant, étudié dans la section suivante." },
          ],
        },
        {
          b: "p",
          t: "Cinq rapports sont possibles entre philosophie et science :",
        },
        {
          b: "liste",
          items: [
            "le **surplomb** (la philosophie « science des sciences », au-dessus des autres) ;",
            "la **domination** (elle prétend les gouverner) ;",
            "l'**imitation** (elle copie leur rigueur : la forteresse) ;",
            "l'**ignorance** (elle les évite : le repli) ;",
            "l'**apprentissage** (elle s'en instruit, sans renoncer à son ambition intellectuelle).",
          ],
        },
        {
          b: "p",
          t: "Après avoir été au-dessus de la science, puis l'avoir dominée, imitée ou ignorée, la philosophie doit à présent s'en instruire. Cette formule résume le programme de l'ensemble du chapitre. Les références de cette crise se lisent dans le recueil collectif de Jean-Michel Salanskis, Michel Bitbol, Léna Soler et d'autres, *À quoi sert la philosophie des sciences ?* (PUF, 2003).",
        },
        {
          b: "h",
          t: "La science sur le terrain des valeurs",
        },
        {
          b: "p",
          t: "Le recul de la philosophie touche même ses thèmes les plus chers. La philosophie de l'esprit s'est trouvée envahie par les neurosciences. Les débats sur le libre arbitre ont été relancés par les expériences de Benjamin Libet (1983) et par l'interprétation de la mécanique quantique. La morale est étudiée par des enquêtes et par la théorie des jeux. Sam Harris (*The Moral Landscape*, 2010) et Michael Shermer soutiennent que la science peut répondre à des questions morales : le bien-être des êtres conscients dépend de faits du monde et de l'activité cérébrale, donc de vérités scientifiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection de Hume", t: "On ne passe pas, sans prémisse supplémentaire, d'un énoncé sur ce qui est à un énoncé sur ce qui doit être (*Traité de la nature humaine*, livre III, 1739-1740). Savoir comment atteindre l'épanouissement n'établit pas qu'il faut l'atteindre." },
            { titre: "La question déplacée", t: "Dire que l'épanouissement est le but déplace la question première : pourquoi lui conférer une valeur normative ? Moore (*Principia Ethica*, 1903) en tirait l'argument de la question ouverte." },
            { titre: "Un acquis réel", t: "Les sciences éclairent les moyens, les causes et les conséquences. Les discussions de fond sont dans les chapitres « Métaéthique, valeurs et faits » (domaine « Morale et métaéthique »), et, pour la tradition islamique, « Al-Ījī : la raison ne fonde pas la valeur »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "L'autonomisation d'une science est graduelle : objet, méthodes, critères, institutions.",
            "La scission géométrie-philosophie sous Euclide est discutable ; la physique de Newton s'appelle encore philosophie naturelle ; les sciences de l'homme ne se détachent qu'aux XIXe et XXe siècles.",
            "La précision des instruments et la mathématisation expliquent la rupture du XVIIe siècle ; la tradition islamique distinguait déjà pratique spécialisée des sciences et cadre philosophique.",
            "Cinq réactions des philosophes : repli, forteresse, clarification, fondement, offensive ; le programme est d'apprendre des sciences sans renoncer à l'ambition intellectuelle.",
            "L'empiètement des sciences sur les valeurs bute sur l'écart entre fait et valeur (Hume, Moore).",
          ],
        },
      ],
    },
    {
      id: "naissance",
      titre: "Naissance de la philosophie des sciences",
      blocs: [
        {
          b: "p",
          t: "On dit que la philosophie des sciences est née en réaction à l'émancipation des sciences : privée de sa philosophie de la nature, la philosophie s'est tournée vers l'étude des sciences elles-mêmes, de leur histoire, de leur méthode, de leur logique. Jusqu'au XIXe siècle, la philosophie se donnait, même en tant que métaphysique (philosophie première), comme la science des sciences. L'étude de la connaissance se constitue alors comme branche distincte (la théorie de la connaissance et l'épistémologie, voir les chapitres du domaine « Théorie de la connaissance »).",
        },
        {
          b: "h",
          t: "Trois sens du mot « naissance »",
        },
        {
          b: "p",
          t: "La littérature donne des dates qui se contredisent : Claude Bernard serait la « naissance officielle », Auguste Comte la « première formulation systématique », le XXe siècle la « constitution » de la discipline. La contradiction disparaît si l'on distingue trois sens.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La réflexion de savants sur leur méthode", t: "*Introduction à l'étude de la médecine expérimentale* de Claude Bernard (1865) est un manifeste de méthode rédigé par un praticien." },
            { titre: "2. Un système de philosophie des sciences", t: "Le *Cours de philosophie positive* de Comte (1830-1842), avec la loi des trois états et la classification des sciences ; l'*Essai sur la philosophie des sciences* d'Ampère (1834, 1843) ; les ouvrages de William Whewell (*Histoire des sciences inductives*, 1837 ; *Philosophie des sciences inductives*, 1840) ; la *Logique* de Mill (1843)." },
            { titre: "3. Une discipline instituée", t: "Au XXe siècle : le Cercle de Vienne (manifeste de 1929), la revue *Erkenntnis* (1930), la revue *Philosophy of Science* (1934), la *Logique de la découverte scientifique* de Popper (1934), *The British Journal for the Philosophy of Science* (1950)." },
          ],
        },
        {
          b: "p",
          t: "Chacun de ces auteurs est présenté dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » et dans les chapitres suivants du domaine ; il suffit ici de les situer dans le fil de l'autonomisation.",
        },
        {
          b: "h",
          t: "Le langage mathématique et le langage métaphorique",
        },
        {
          b: "p",
          t: "À mesure que les sciences se sont autonomisées, le langage mathématique s'est imposé comme langue commune, et le langage préscientifique, souvent métaphorique, a été relégué. Gaston Bachelard (*La formation de l'esprit scientifique*, 1938) en tire la notion d'**obstacles épistémologiques** : l'expérience première, l'image, le substantialisme, l'animisme. Une métaphore (l'éponge pour l'air, par exemple) rassure mais peut bloquer la pensée scientifique. La philosophie reçoit alors la mission de penser les sciences, ce qui explique le soupçon des scientifiques : elle ne donnerait pas d'indications utiles pour mener le travail. Voir, pour la métaphore en philosophie, le chapitre « Métaphore, exemple et rhétorique de la philosophie » (domaine « Philosophie du langage »).",
        },
        {
          b: "h",
          t: "Épistémologie normative, descriptive, heuristique",
        },
        {
          b: "p",
          t: "On peut pratiquer la philosophie des sciences de trois façons, qu'il faut ne pas confondre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Normative", t: "Elle prescrit des règles : ce qu'est une bonne théorie, une bonne preuve. Popper et Carnap, chacun à sa manière, sont normatifs." },
            { titre: "Descriptive", t: "Elle décrit la pratique réelle des scientifiques : c'est le travail de l'histoire et de la sociologie des sciences." },
            { titre: "Heuristique", t: "Elle propose une réflexion qui aide à trouver : elle ne dicte pas de protocole mais fournit des instruments pour guider les choix méthodologiques. C'est la visée de l'auteur du texte étudié, qui parle d'une « épistémologie pragmatique » et d'une « anatomie » de la pratique." },
          ],
        },
        {
          b: "h",
          t: "Métaphysique des sciences",
        },
        {
          b: "def",
          titre: "métaphysique des sciences",
          t: "Branche de la philosophie des sciences qui étudie ce que les théories scientifiques disent de la nature fondamentale du monde : lois, causalité, espace-temps, espèces naturelles. Elle est une tentative de récupérer le lien que l'émancipation des sciences avait rompu ; voir aussi le chapitre « La philosophie de la nature : questions, histoire, courants » du domaine « Philosophie de la nature ».",
        },
        {
          b: "rem",
          titre: "L'étude de la connaissance s'autonomise à son tour",
          t: "L'étude de la connaissance tend elle-même à être reprise par des sciences spécifiques : l'histoire des sciences, la sociologie de la connaissance, la psychologie de la connaissance (la psychologie génétique de Jean Piaget). Refuser à ces disciplines le statut de sciences reviendrait à méconnaître leurs problématiques et leurs méthodes. La question de l'unité entre philosophie des sciences et sciences de la connaissance est reprise dans le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        {
          b: "retenir",
          t: [
            "La philosophie des sciences est née de l'émancipation des sciences, comme tentative de penser leur méthode, leur histoire, leurs fondements.",
            "Trois sens de « naissance » : réflexion de savants (Bernard), systèmes (Comte, Ampère, Whewell), discipline instituée (XXe siècle).",
            "Normative, descriptive, heuristique : trois façons de la pratiquer.",
            "La métaphysique des sciences cherche à renouer le lien entre théories et nature du monde.",
          ],
        },
      ],
    },
    {
      id: "scientisme",
      titre: "Scientisme et anti-scientisme",
      blocs: [
        {
          b: "def",
          titre: "scientisme",
          t: [
            "Le **scientisme** est la thèse selon laquelle la science est la seule source légitime de connaissance, ou selon laquelle sa méthode doit s'étendre à tous les domaines. Il ne se confond pas avec la **science**, pratique faillible : le scientisme est une doctrine, la science une méthode. Plus précisément, c'est une thèse philosophique, non un résultat scientifique.",
          ],
        },
        {
          b: "p",
          t: "Quand le public tient « scientifique » pour un gage de fiabilité absolue et croit les chercheurs infaillibles, la science devient une sorte de **théologie rationnelle** : on l'accepte sans condition comme vérité non critiquable. Le reproche de « sacre de l'académie » vise cette posture, où l'autorité des académies remplacerait celle des clercs. Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) rapporte une formule du même esprit : hors des vérités scientifiques, tout n'est que verbiage stérile. Le chapitre « Faillibilisme et histoire des réfutations » montre pourquoi cette posture est intenable.",
        },
        {
          b: "h",
          t: "L'histoire du mot : un terme critique, parfois revendiqué",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hayek (1942)", t: "Friedrich Hayek, dans « Scientism and the Study of Society » (1942-1944, repris dans *The Counter-Revolution of Science*, 1952), nomme scientisme l'imitation servile de la méthode et du langage de la science, surtout par les sciences sociales." },
            { titre: "Popper", t: "Dans *Misère de l'historicisme* (1957 en volume), Popper définit le scientisme comme l'imitation de ce qu'on prend à tort pour la méthode de la science. Sur la différence avec la thèse de l'unité de la méthode, voir « Progrès, vérisimilitude et démonstration dialectique »." },
            { titre: "Habermas", t: "Dans *Connaissance et intérêt* (1968), il y voit la foi de la science en elle-même : la science se prend pour la seule forme possible de connaissance." },
            { titre: "Les défenseurs", t: "Mario Bunge a revendiqué le mot ; Alex Rosenberg (*The Atheist's Guide to Reality*, 2011), James Ladyman et Don Ross (*Every Thing Must Go*, 2007), E. O. Wilson (*Consilience*, 1998) défendent des thèses scientistes ou voisines, souvent sous le nom de naturalisme." },
          ],
        },
        {
          b: "h",
          t: "Formes du scientisme",
        },
        {
          b: "cartes",
          items: [
            { titre: "Forme épistémique (forte)", t: "Seule la science donne un savoir légitime." },
            { titre: "Forme épistémique (faible)", t: "La science est la meilleure source de connaissance, sans en être la seule." },
            { titre: "Forme ontologique", t: "Seul existe ce que la science postule." },
            { titre: "Extension de domaine", t: "La méthode scientifique doit gouverner aussi l'éthique, la politique, l'art, la religion." },
          ],
        },
        {
          b: "rem",
          titre: "Source de la typologie",
          t: "Cette typologie suit, en gros, celle de Mikael Stenmark (*Scientism: Science, Ethics and Religion*, 2001). Susan Haack a de son côté dressé une liste de signes du scientisme (*Six Signs of Scientism*, 2012) : emploi honorifique du mot « science », recours à des apparences de scientificité, obsession de la démarcation, etc. Les formes faibles sont souvent revendiquées ; ce sont les formes fortes qu'on critique.",
        },
        {
          b: "h",
          t: "L'autoréfutation",
        },
        {
          b: "p",
          t: "L'objection principale vise la forme forte : « seules les propositions scientifiques sont justifiées » n'est pas elle-même une proposition scientifique. Si le critère est vrai, la thèse ne peut pas être justifiée selon ses propres critères. Le Cercle de Vienne a rencontré la même difficulté avec le principe de vérification (voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »).",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ « la thèse du scientisme est justifiée », $q$ « elle est scientifique ». Si seul le scientifique est justifié ($p → q$) et si la thèse n'est pas scientifique ($¬q$), elle n'est pas justifiée ($¬p$). C'est le modus tollens.",
        },
        {
          b: "p",
          t: "Un exercice du chapitre pose l'énoncé « le scientisme est démontré par la science » : il est faux, car le scientisme est une thèse épistémologique et non un résultat d'expérience.",
        },
        {
          b: "h",
          t: "La meilleure défense",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un scientisme faible, inductif", t: "Il renonce à l'exclusivité et soutient que, de fait, la science est la source la plus fiable, ce que prouverait sa réussite. L'objection d'autoréfutation ne vaut plus. Mais il lui reste à montrer que la réussite d'une méthode dans un domaine autorise à lui confier tous les autres : une induction hâtive (voir le chapitre « Induction, abduction, confirmation et probabilité »)." },
            { titre: "Un naturalisme qui élargit « science »", t: "Quine, dans la ligne de l'épistémologie naturalisée, voit la philosophie comme continue avec la science : la thèse scientiste serait alors elle-même « scientifique au sens large ». Mais en élargissant ainsi le mot, on perd la frontière qui donnait au scientisme son tranchant." },
            { titre: "Le piège du « scientifique »", t: "La difficulté de dire ce qu'est une thèse scientifique est celle de la démarcation : voir « Réfutabilité, démarcation et critique de la falsification »." },
          ],
        },
        {
          b: "h",
          t: "Un argument phénoménologique contre le scientisme",
        },
        {
          b: "p",
          t: "Dans *Pour une métascience* (vocabulaire de fin d'ouvrage, voir le chapitre « Expérimentation, réductionnisme, systèmes et métascience »), l'auteur construit une critique du scientisme en cinq temps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La science décrit le manifesté tel qu'il apparaît au senti.",
            "Elle est donc uniquement a posteriori, limitée à l'instance performative des transformations.",
            "Pour fonder la validité de nos représentations, elle suppose la phénoménologie et ne dit rien du principe de génération.",
            "Le scientisme oublie ce présupposé et croit que le senti est substituable au réel.",
            "Donc il est un dogme. Le réel comprend aussi une partie a priori.",
          ],
        },
        {
          b: "p",
          t: "Cette reconstruction est une thèse d'auteur. Deux objections à garder en tête : la science n'est pas limitée au sensible, puisqu'elle postule des entités inobservables (électron, trou noir) et construit des modèles ; et la deuxième prémisse est trop forte, car les sciences emploient des mathématiques dont le statut a priori est discuté (voir « Les sources du savoir : perception, raison, a priori et innéité » du domaine « Théorie de la connaissance »). Reste la conclusion de l'objection de fond : le scientisme repose sur une thèse non scientifique.",
        },
        {
          b: "h",
          t: "L'anti-scientisme",
        },
        {
          b: "def",
          titre: "anti-scientisme",
          t: "L'**anti-scientisme** est le rejet de l'autorité de la science sur toute question, ou, sous sa forme militante, l'opposition de la connaissance philosophique à la connaissance scientifique. Comme le scientisme, c'est une position philosophique, non un résultat de la science.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le sentiment contre la raison", t: "Opposition romantique entre l'intuition vécue et la raison calculante." },
            { titre: "L'existence contre le savoir", t: "Opposition existentielle : la vie vécue serait hors de portée du savoir objectif. Wittgenstein remarque, sans être anti-scientiste, que même si toutes les questions scientifiques recevaient une réponse, les problèmes de la vie ne seraient pas touchés (*Tractatus*, 6.52)." },
            { titre: "La beauté contre la vérité", t: "Opposition esthétique. Poincaré (*Science et méthode*, 1908) rappelle au contraire le rôle de la sensibilité esthétique dans l'invention mathématique." },
            { titre: "La nature contre la technique", t: "Opposition écologique ou romantique à la technoscience." },
            { titre: "La philosophie contre la science", t: "Opposition de principe, qui enferme la philosophie dans une coquille hermétique, coupée des enjeux concrets des sciences." },
          ],
        },
        {
          b: "p",
          t: "L'auteur du texte étudié juge ces couples artificiels : ce qui était perçu comme complémentaire est dissocié. Le jugement est tranché ; on peut du moins observer que chaque couple a sa version respectable (la distinction de la pensée calculante et de la pensée méditante chez Heidegger, qui dit que « la science ne pense pas », vise une distinction, non un mépris des sciences) et sa version caricaturale (les « guerres des sciences » des années 1990, que l'affaire Sokal, un article parodique publié en 1996 dans la revue *Social Text*, a mises en lumière). Voir aussi les critiques sociologiques de la science dans le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société », et le relativisme de Feyerabend dans « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "h",
          t: "La position médiane",
        },
        {
          b: "p",
          t: "Entre ces deux excès, une position consiste à tenir la science pour fiable dans son domaine et la philosophie pour indispensable à ce qui n'est pas son domaine : clarifier les concepts, évaluer les arguments, poser la question des fins. Poincaré refusait déjà à la fois le scientisme (la vérité scientifique hors du doute) et le relativisme (la science comme simple discours). Cette position n'est pas un compromis tiède ; elle suit de ce que le scientisme et l'anti-scientisme sont l'un et l'autre des thèses philosophiques.",
        },
        {
          b: "retenir",
          t: [
            "Scientisme : thèse philosophique (non scientifique) que seule la science donne un savoir légitime ou que sa méthode doit tout gouverner ; la science, elle, est une pratique faillible.",
            "Hayek et Popper en font un terme critique (imitation servile) ; Habermas, la foi de la science en elle-même ; d'autres revendiquent le mot.",
            "La forme forte s'autoréfute ; la forme faible évite l'objection mais généralise à partir de la réussite d'une méthode.",
            "L'anti-scientisme est aussi une thèse philosophique : on distingue ses versions respectables et ses caricatures.",
          ],
        },
      ],
    },
    {
      id: "religion",
      titre: "Le scientisme face à la religion",
      blocs: [
        {
          b: "p",
          t: "Le scientisme a des conséquences directes pour la religion : si seule la science donne un savoir légitime, les affirmations religieuses sont, au mieux, des sentiments, au pire, des erreurs. Cette question touche l'apologétique ; elle demande de la précision, car on confond souvent trois choses : la science, la méthode qu'elle emploie, et la métaphysique qu'on en tire.",
        },
        {
          b: "def",
          titre: "naturalisme méthodologique et naturalisme métaphysique",
          t: [
            "Le **naturalisme méthodologique** est une règle de méthode : la science cherche des explications par des causes naturelles et des lois, sans invoquer d'agents surnaturels. Il ne dit pas que le surnaturel n'existe pas ; il dit que la méthode n'a pas de prise sur lui.",
            "Le **naturalisme métaphysique** (ou ontologique) est une thèse : il n'existe rien que le naturel. C'est une thèse sur ce qui est, non une règle sur la façon de chercher.",
          ],
        },
        {
          b: "piege",
          titre: "Le glissement du premier au second",
          t: "Passer de « la science n'explique pas par des causes surnaturelles » à « il n'y a rien de surnaturel » est le glissement scientiste typique. La méthode, qui ne regarde pas le surnaturel, ne peut pas conclure à son absence ; c'est un pas philosophique, que ni l'expérience ni le calcul ne font. Le silence d'un instrument n'est pas la preuve que l'objet n'existe pas, surtout quand l'instrument n'est pas fait pour le détecter.",
        },
        {
          b: "p",
          t: "Weinberg illustre le glissement, avec honnêteté : à la fin de *Les trois premières minutes* (1977), il écrit que plus l'univers semble compréhensible, plus il semble aussi sans but. C'est une interprétation de ce que la physique montre, non un résultat de physique. Il ajoute aussitôt que l'effort pour comprendre l'univers donne à la vie humaine un peu de la grâce de la tragédie : une réflexion de sagesse, non de laboratoire.",
        },
        {
          b: "h",
          t: "Des typologies du rapport",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conflit", t: "Science et religion font des affirmations concurrentes sur les mêmes questions. Scientistes et littéralistes (créationnistes littéralistes) partagent paradoxalement cette prémisse, en sens inverse. Ce récit a des racines au XIXe siècle (Draper, 1874 ; White, 1896) ; les historiens des sciences l'ont largement nuancé." },
            { titre: "Indépendance", t: "Les deux relèvent de domaines distincts. C'est la thèse de Stephen Jay Gould sur les magistères qui ne se recouvrent pas (*Non-Overlapping Magisteria*, 1997, repris dans *Rocks of Ages*, 1999) : à la science le domaine empirique, à la religion le sens ultime et les valeurs." },
            { titre: "Dialogue", t: "Les deux se posent parfois des questions voisines (l'origine, l'ordre, les limites), sans se confondre ; on peut les mettre en regard." },
            { titre: "Intégration", t: "On cherche une synthèse (théologie de la nature, théologie naturelle)." },
          ],
        },
        {
          b: "rem",
          titre: "D'où vient cette quadruple division, et ses limites",
          t: "La typologie en conflit, indépendance, dialogue, intégration est celle d'Ian Barbour (*Religion in an Age of Science*, 1990). Elle sert de grille commode, non de classement exclusif. La thèse de Gould est contestée des deux côtés : les religions font des affirmations de fait (création, miracles, résurrection) qui débordent le seul domaine des valeurs, et la partition elle-même est une thèse philosophique que la science ne fournit pas. Richard Dawkins (*Le Dieu illusion*, 2006) la rejette en soutenant que l'existence de Dieu est une hypothèse qui prédit un univers différent, donc discutable avec les moyens de la science. Alvin Plantinga (*Where the Conflict Really Lies*, 2011) soutient à l'inverse que le conflit réel oppose le naturalisme à la science plutôt que le théisme à la science. Ce sont des positions philosophiques à examiner, non des arbitrages.",
        },
        {
          b: "h",
          t: "La tradition islamique : une épistémologie non scientiste",
        },
        {
          b: "p",
          t: "La tradition du kalām ne connaît pas le scientisme, car elle pose dès le départ plusieurs sources de savoir. Le credo de Najm al-Dīn al-Nasafī (XIIe siècle), commenté par al-Taftāzānī (XIVe siècle), dit que les causes du savoir pour les créatures sont trois : les sens sains, le rapport véridique (*khabar ṣādiq*) et l'intellect (*ʿaql*). Le rapport véridique, dont le *mutawātir* est le cas le plus fort, est donc une source de connaissance à part entière. Voir les chapitres « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » et « Témoignage, miracle et preuves de la prophétie en islam » du domaine « Théorie de la connaissance ».",
        },
        {
          b: "p",
          t: "Un fait de sociologie du savoir rend le scientiste inconséquent sur ce point : les chercheurs eux-mêmes dépendent du témoignage. John Hardwig (« The Role of Trust in Knowledge », 1991) montre qu'un scientifique n'a pas lui-même vérifié la plupart de ce qu'il tient pour établi ; il se fie à des collègues, à des revues, à des instruments qu'il ne fabrique pas. Rejeter toute connaissance par rapport reviendrait à rejeter le fonctionnement de la science.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ghazālī : deux mises en garde", t: "Dans *al-Munqidh min al-ḍalāl* (vers 1100), il remarque d'abord que la rigueur des démonstrations mathématiques fait admirer les philosophes et conduit à croire que tout ce qu'ils disent, y compris en métaphysique, est aussi démontré ; l'éclat d'un domaine déteint indûment sur les autres : c'est le mécanisme scientiste. Il avertit ensuite contre le défenseur zélé mais ignorant, qui croit servir l'islam en niant des démonstrations bien établies (celles des éclipses, par exemple) : il fait croire que la religion repose sur l'ignorance. Position : accepter ce que la démonstration établit, examiner la métaphysique sur ses preuves propres (*Tahāfut al-falāsifa*)." },
            { titre: "Ibn Rushd : le vrai ne contredit pas le vrai", t: "Dans le *Faṣl al-maqāl* (seconde moitié du XIIe siècle), il soutient que le raisonnement démonstratif ne peut contredire l'Écriture bien comprise ; quand le conflit paraît réel, c'est l'interprétation (*taʾwīl*) qui doit être revue. Les ashʿarites comme Rāzī posent, pour des raisons voisines, une règle de priorité de la raison sur le sens apparent du texte transmis (voir le chapitre déjà cité)." },
            { titre: "Le Coran invite à regarder", t: "Ni la science ni la foi n'y sont opposées à la réflexion : les versets qui suivent invitent à observer et à méditer." },
          ],
        },
        {
          b: "p",
          t: "قُلِ ٱنظُرُوا۟ مَاذَا فِى ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَمَا تُغْنِى ٱلْءَايَٰتُ وَٱلنُّذُرُ عَن قَوْمٍ لَّا يُؤْمِنُونَ (10:101) : « Dis : Regardez ce qu'il y a dans les cieux et sur la terre. Mais les signes et les avertissements ne servent à rien à des gens qui ne croient pas. » L'ordre d'observer (*unẓurū*) est clair ; la fin du verset rappelle que l'observation ne contraint pas à croire.",
        },
        {
          b: "p",
          t: "إِنَّ فِى خَلْقِ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ وَٱخْتِلَٰفِ ٱلَّيْلِ وَٱلنَّهَارِ لَءَايَٰتٍ لِّأُو۟لِى ٱلْأَلْبَٰبِ (3:190) : « Dans la création des cieux et de la terre, et dans l'alternance de la nuit et du jour, il y a certes des signes pour les doués d'intelligence. » Le verset suivant (3:191) mentionne ceux qui méditent (*yatafakkarūna*) sur cette création. La tradition en tire que l'étude de la nature est une voie de réflexion sur les signes (*āyāt*), non un domaine neutre qui s'opposerait à la foi.",
        },
        {
          b: "h",
          t: "Ce que ce débat apporte à la théologie islamique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ne pas laisser confondre méthode et métaphysique", t: "Reconnaître l'autorité de la science dans son domaine ne force pas à accepter un naturalisme métaphysique. L'argument scientiste doit être jugé comme un argument philosophique, avec ses prémisses." },
            { titre: "Ne pas adosser la foi à une théorie provisoire", t: "Le courant dit de l'*iʿjāz ʿilmī* (le miracle scientifique) lie la preuve de la Révélation à des théories qui peuvent être révisées (voir le chapitre « Faillibilisme et histoire des réfutations »). Un croyant n'a pas à s'exposer à ce risque, ni à nier ce qui est démontré (Ghazālī)." },
            { titre: "Distinguer le comment et le pourquoi", t: "La science établit le comment avec ses outils ; le pourquoi ultime, le fondement, le sens relèvent d'autres arguments. Dire que la science n'a pas à poser ces questions n'est pas dire qu'elles sont vides de sens." },
            { titre: "Admettre les points sur lesquels les savants divergent", t: "Sur des questions précises (l'âge de la Terre, l'évolution biologique, l'origine de l'humanité), les savants musulmans contemporains ont des positions variées : concordisme, interprétation (*taʾwīl*), séparation des ordres. Ce chapitre ne tranche pas entre elles ; il demande seulement qu'on les discute avec les arguments de chaque côté." },
          ],
        },
        {
          b: "rem",
          titre: "Objections sérieuses à ne pas éluder",
          t: "L'objection la plus forte du scientisme est l'asymétrie apparente : les affirmations scientifiques convergent et se corrigent, les religieuses divergent. La réponse demande de distinguer ce qui relève de l'observation répétable de ce qui relève du témoignage et de la raison ; elle ne se réduit pas à une formule. L'autre objection est celle du « Dieu des lacunes » : fonder la croyance sur ce que la science n'explique pas encore la rend dépendante du progrès scientifique. La seule parade honnête est de fonder l'argument sur des prémisses métaphysiques qui ne dépendent pas d'une ignorance présente.",
        },
        {
          b: "retenir",
          t: [
            "Naturalisme méthodologique (règle de la méthode) et naturalisme métaphysique (thèse sur ce qui existe) : passer de l'un à l'autre n'est pas un pas scientifique.",
            "Typologie de Barbour : conflit, indépendance (Gould), dialogue, intégration ; chaque position est discutée.",
            "Dans la tradition islamique, trois sources de savoir (sens, rapport véridique, intellect) : le scientisme n'y trouve pas de point d'appui.",
            "Al-Ghazālī met en garde contre l'admiration indue pour les démonstrations mathématiques et contre le défenseur ignorant ; Ibn Rushd pose que le vrai ne contredit pas le vrai.",
            "On évite à la fois d'adosser la foi à une théorie provisoire et de céder à un naturalisme déguisé en science.",
          ],
        },
      ],
    },
    {
      id: "apports",
      titre: "Les quatre apports de la philosophie aux sciences",
      blocs: [
        {
          b: "p",
          t: "Reste la question positive : que fait la philosophie, concrètement, pour les sciences ? La question directrice est de savoir si elle est un regard extérieur sur la science (observateur, juge, fondatrice) ou un ingrédient interne de la pratique scientifique. L'article de Lucie Laplane, Thomas Pradeu et plusieurs coauteurs, scientifiques et philosophes, « Why science needs philosophy » (*PNAS*, 2019), plaide pour la seconde réponse à partir d'exemples (cellules souches, immunologie, cognition, physique du temps). Il nourrit les tableaux de la section suivante.",
        },
        {
          b: "h",
          t: "Raisons externes et raisons internes",
        },
        {
          b: "cartes",
          items: [
            { titre: "Raisons externes", t: "Elles tiennent à la relation de la science et de son environnement. (1) Formuler des objets de recherche précis à partir de questions floues posées de l'extérieur. (2) Réfléchir aux limites et à la portée de la démarche scientifique, face à d'autres systèmes de connaissance : tracer la frontière entre science et non-science, c'est le problème de la démarcation (Popper, *Logique de la découverte scientifique*, 1934 ; voir « Réfutabilité, démarcation et critique de la falsification »)." },
            { titre: "Raisons internes", t: "Elles tiennent à la dynamique même de l'activité scientifique : décisions conceptuelles, méthodologiques, ontologiques que la pratique suppose et que la philosophie aide à prendre." },
          ],
        },
        {
          b: "ex",
          titre: "Du mandat flou à la question testable",
          t: "Gérard François (*Les sciences autrement*, Quae, 2011) donne l'exemple de mandats généraux (réduire la pauvreté, améliorer la sécurité alimentaire, valoriser la biomasse) que les chercheurs doivent transformer en objets précis. « Valoriser la biomasse » devient une question testable lorsqu'on précise quelle fraction de la biomasse, quel rendement, quels indicateurs. L'étape de **problématisation** est un travail d'épistémologie.",
        },
        {
          b: "rem",
          titre: "Deux sens, voire trois, du mot « internalisme »",
          t: "Ici, l'**internalisme** de la philosophie des sciences cherche les composantes philosophiques inévitables à l'intérieur des pratiques ; l'**externalisme** étudie leurs conditions sociales, historiques, institutionnelles. Le mot a deux autres emplois : en histoire des sciences, l'histoire interne (celle des idées) s'oppose à l'histoire externe (celle du contexte social) : voir le chapitre « Progrès, vérisimilitude et démonstration dialectique » ; en théorie de la connaissance, l'internalisme oppose l'accès à la justification et la fiabilité (voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »). Ne confonds pas les trois.",
        },
        {
          b: "h",
          t: "La thèse de Brenner et sa critique",
        },
        {
          b: "p",
          t: "Anastasios Brenner (*Les origines françaises de la philosophie des sciences*, PUF, 2003) rattache l'utilité de la philosophie au cycle de Kuhn : quand un paradigme est fécond, le scientifique peut impunément ignorer la philosophie ; mais tout paradigme finit par s'épuiser, une période d'incertitude s'ouvre, et il ne peut plus s'en passer. La thèse est proche de Kuhn lui-même, pour qui les crises (de la physique newtonienne, puis de la relativité et de la mécanique quantique) ont été précédées et accompagnées d'analyses philosophiques (voir « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection 1", t: "La philosophie agit aussi en période calme : elle est présente quand le paradigme reste efficace, par la clarification d'un concept ou la critique d'une méthode." },
            { titre: "Objection 2", t: "Brenner n'explique ni pourquoi la science a besoin de philosophie ni pourquoi tout paradigme s'épuise. La question cruciale est : pourquoi la science entre-t-elle en crise ? L'auteur du texte étudié renvoie sa réponse (une « anatomie » de la dynamique interne) au chapitre « Crise scientifique, formation philosophique et enseignement des sciences »." },
          ],
        },
        {
          b: "h",
          t: "La thèse internaliste",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'activité scientifique ne se réduit pas au calcul et à la mesure ; elle engage des décisions conceptuelles, méthodologiques et ontologiques fondamentales.",
            "Ces décisions mobilisent des instruments philosophiques : clarification, critique, choix de cadre.",
            "Ces instruments sont souvent latents, donc ignorés des scientifiques comme des philosophes.",
            "Donc la philosophie est une composante interne de la science, non un observateur extérieur.",
          ],
        },
        {
          b: "p",
          t: "Objection prévisible : un physicien peut faire de la bonne science sans avoir lu de philosophie. La réponse de l'auteur est qu'il en fait implicitement, spontanément ou consciemment. Elle appelle une réserve de méthode : si toute science « contient » de la philosophie dès qu'elle décide d'un concept, la thèse devient presque vraie par définition, et ne dit plus rien de précis. La version qui compte, et que seuls des cas peuvent éprouver, est la suivante : une réflexion **explicite** sur ces décisions améliore-t-elle la science ? La suite du chapitre en donne des cas ; le débat sur la formation est dans « Crise scientifique, formation philosophique et enseignement des sciences ».",
        },
        {
          b: "h",
          t: "Les quatre apports",
        },
        {
          b: "p",
          t: "Quatre formes d'apport servent de grille. La littérature les nomme de façons un peu différentes : le quatrième apport est tantôt « l'unification des sciences », tantôt « le dialogue interdisciplinaire et avec la société ». Nous retenons l'appellation suivante, qui réunit les deux : **faire dialoguer** les disciplines entre elles et la science avec la société.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Clarifier les concepts", t: "Distinguer un concept de ses voisins, en fixer les usages, lever les ambiguïtés. Exemples : « gène », « esprit », « caractère souche »." },
            { titre: "2. Évaluer de façon critique", t: "Tester les présupposés des hypothèses et des méthodes, repérer les circularités. Trois fonctions : interroger concepts, méthodes et hypothèses ; débusquer les préjugés implicites ; clarifier les finalités (pour quoi fait-on cette science ?)." },
            { titre: "3. Former des concepts et des théories", t: "Proposer de nouveaux concepts ou de nouvelles théories : la modularité de l'esprit, la discontinuité immunitaire." },
            { titre: "4. Faire dialoguer", t: "Unifier et faire communiquer les disciplines, et la science et la société." },
          ],
        },
        {
          b: "rem",
          titre: "La science avance par la lucidité de certains praticiens",
          t: "Un argument général soutient que le progrès vient de la critique interne : tout paradigme comporte des anomalies et des présupposés ; seuls ceux qui les aperçoivent peuvent le dépasser. Cela rejoint Popper (progrès par réfutation) et Kuhn (rôle des anomalies). Mais lucidité n'est pas formation philosophique : il faudrait montrer ce qui, dans la formation, rend lucide, et distinguer ce qui est historiquement établi de ce qui est conjecturé.",
        },
        {
          b: "h",
          t: "Découverte et justification ; les mathématiques « philosophiques »",
        },
        {
          b: "piege",
          titre: "Le préjugé formaliste",
          t: "On entend dire que les mathématiques sont exclusivement déductives. C'est confondre la forme de la preuve (déductive) et la genèse des mathématiques : conjectures, analogies, abduction, choix de définitions. Hans Reichenbach (*Experience and Prediction*, 1938) distingue le **contexte de découverte** et le **contexte de justification** : la justification peut être déductive tandis que la découverte ne l'est pas. Imre Lakatos (*Preuves et réfutations*, 1976) a montré que les mathématiques progressent aussi par conjecture et contre-exemple.",
        },
        {
          b: "p",
          t: "L'auteur du texte étudié défend sous le nom de « mathématiques philosophiques » la thèse que la création mathématique mobilise l'abduction (inférence à l'explication) et des méthodes philosophiques. C'est une thèse d'auteur, non un consensus : à présenter comme telle. Le chapitre « Induction, abduction, confirmation et probabilité » traite l'abduction.",
        },
        {
          b: "retenir",
          t: [
            "Externe ou interne : tracer les limites de la science et formuler des objets précis sont des raisons externes ; la dynamique propre de l'activité scientifique donne les raisons internes.",
            "Brenner lie la philosophie aux crises (Kuhn) ; la critique : elle agit aussi en période calme, et la cause des crises reste à expliquer.",
            "La thèse internaliste est faible si « implicite » suffit ; elle devient substantielle quand elle dit qu'une réflexion explicite améliore la science.",
            "Quatre apports : clarifier, évaluer, former des concepts et des théories, faire dialoguer.",
            "La découverte n'est pas déductive même quand la justification l'est.",
          ],
        },
      ],
    },
    {
      id: "cas",
      titre: "Cas de biologie et d'autres sciences (tableaux T1-T3)",
      blocs: [
        {
          b: "p",
          t: "L'article de Laplane et de ses coauteurs, repris par l'auteur du texte étudié, illustre les quatre apports par des cas de biologie surtout, de sciences cognitives et de physique. La méthode proposée est d'expliciter, pour chaque découverte, trois **charges tacites** que la réflexion philosophique assume : une charge **conceptuelle** (quels concepts clarifiés ou créés), une charge **méthodologique** (quelles méthodes critiquées ou introduites), une charge **ontologique** (quelles entités ou structures admises). Les trois tableaux de la source (T1 par apport, T2 par discipline et apport, T3 mise en forme du T2) se lisent ici comme des cartes par discipline ; le T3, simple infographie du T2, n'ajoute aucun contenu.",
        },
        {
          b: "h",
          t: "Biologie : concepts, hypothèses, théories",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cellules souches et oncologie : clarifier (le « caractère souche »)", t: "Laplane (*Cancer Stem Cells: Philosophy and Therapies*, Harvard University Press, 2016) distingue quatre sens. Le caractère souche est **catégoriel** (la cellule souche est un type intrinsèque), **dispositionnel** (une cellule a la capacité de se comporter comme souche dans certaines conditions), **relationnel** (le caractère dépend des relations avec l'environnement, la niche) ou **systémique** (propriété du système cellulaire entier). Intérêt : cibler la cellule ou son microenvironnement oriente la recherche sur les cellules souches cancéreuses et les thérapies combinées visant la cellule, l'environnement et l'immunité." },
            { titre: "Biologie cellulaire : le caractère dispositionnel et les organoïdes", t: "Un organoïde se forme parce que des cellules ont la disposition à s'auto-organiser dans des conditions de culture données ; on distingue la disposition et sa manifestation." },
            { titre: "Biologie moléculaire : « gène » et « inné »", t: "Le mot « gène » a plusieurs sens : unité de fonction, de recombinaison, de mutation (Seymour Benzer les a distinguées dans les années 1950), séquence d'ADN. « Inné » est lui aussi flou : présent à la naissance, génétique, non appris ? Paul Griffiths a montré que le concept mêle des idées distinctes." },
            { titre: "Microbiologie, écologie : l'organisme comme écosystème", t: "La notion d'**holobionte** (introduite par Lynn Margulis en 1991) désigne l'organisme hôte et ses microbes ; si ensemble ils forment une unité de sélection, c'est discuté. L'enjeu est conceptuel (qu'est-ce qu'un organisme ?) et touche le dialogue avec la société (santé, microbiote)." },
            { titre: "Immunologie : évaluer et former (soi/non-soi, danger, discontinuité)", t: "Le modèle de Frank Macfarlane Burnet (soi/non-soi, années 1949-1959) est critiqué par Polly Matzinger (théorie du danger, 1994), puis par Thomas Pradeu (*The Limits of the Self*, 2012), dont la **théorie de la discontinuité** soutient que le système immunitaire réagit aux changements brusques plutôt qu'à l'étrangeté. Des modèles mathématiques dynamiques de l'activation immunitaire en prolongent la portée." },
            { titre: "Biologie évolutive : l'altruisme et les unités de sélection", t: "Comment l'altruisme apparaît-il par sélection ? Hamilton (1964, sélection de parentèle), Trivers (1971, altruisme réciproque), sélection de groupe (Wynne-Edwards, 1962, critiquée par Williams, 1966 ; reprise sous forme multiniveaux par Sober et Wilson, 1998). Autre question : l'arbre de la vie, que les transferts horizontaux de gènes entre microbes font ressembler à un réseau." },
          ],
        },
        {
          b: "rem",
          titre: "Une lecture critique du tableau",
          t: "Plusieurs cases du tableau original (T2) sont vides ou répétées ; on observe que l'action de la philosophie est surtout forte en biologie et en sciences cognitives. Il faut aussi noter que la plupart de ces apports viennent de personnes qui sont à la fois philosophes et biologistes (Laplane, Pradeu) : la frontière entre « philosophes » et « scientifiques qui font de la philosophie » est floue, ce qui est une façon de redire la thèse internaliste.",
        },
        {
          b: "h",
          t: "Sciences cognitives et physique",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sciences cognitives : évaluer, former", t: "La critique du comportementalisme (par exemple l'analyse de Noam Chomsky, en 1959, du livre de Skinner sur le comportement verbal) a ouvert la voie au cognitivisme. La théorie de la modularité de l'esprit (Jerry Fodor, 1983) structure encore les neurosciences cognitives, la psychologie cognitive et l'intelligence artificielle (voir « Expérimentation, réductionnisme, systèmes et métascience » et « Cognitivisme, calcul et langage de la pensée » du domaine « Philosophie de l'esprit »). Daniel Dennett suggère en 1978 que le vrai test de la théorie de l'esprit est l'attribution de fausses croyances, devenue une épreuve centrale (Wimmer et Perner, 1983). L'analyse des concepts d'esprit, de conscience, d'émotion relève de la clarification." },
            { titre: "Physique : le temps, la mesure, les fondements", t: "L'irréversibilité temporelle fait l'objet d'une analyse conceptuelle ancienne (l'objection de Loschmidt à Boltzmann, 1876) et moderne (solutions de Gödel avec courbes temporelles fermées, 1949). La mesure quantique, la flèche du temps, la nature des probabilités sont les points où les philosophes de la physique revendiquent un rôle ; le physicien Carlo Rovelli soutient, à titre personnel, que la physique a besoin de philosophie. Le résultat de Bell (1964) a transformé une question de fondements en programme expérimental." },
          ],
        },
        {
          b: "h",
          t: "Ce que les cas montrent, et ce qu'ils ne montrent pas",
        },
        {
          b: "p",
          t: "Le texte étudié conclut que ces cas rejettent la thèse de Krauss selon laquelle la philosophie est totalement inutile au travail quotidien d'un physicien. La conclusion est trop forte, pour deux raisons. D'abord, les exemples viennent surtout de la biologie et des sciences cognitives, non de la physique visée par Weinberg et Krauss. Ensuite, la logique du raisonnement demande de distinguer deux énoncés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "« Aucune philosophie n'a jamais aidé aucune science »", t: "Énoncé universel négatif : un seul cas authentique le réfute. Les cas de biologie et de cognition suffisent, si l'on accepte qu'ils relèvent bien de la philosophie." },
            { titre: "« La philosophie est inutile au physicien dans son travail quotidien »", t: "Énoncé sur un domaine et un usage précis. Il demande des cas de ce domaine et de cet usage ; les cas T1-T3 ne l'établissent ni ne le réfutent." },
          ],
        },
        {
          b: "p",
          t: "Le billet « Physicists Should Stop Saying Silly Things about Philosophy » (juin 2014, blog *Preposterous Universe*) est de Sean Carroll, non de Krauss comme le texte étudié le dit par erreur ; il défend la philosophie contre le dédain de physiciens connus. Deux difficultés demeurent, qu'aucun cas isolé ne lève. Le **contrefactuel** : sans la contribution philosophique, la découverte aurait-elle eu lieu ? Et l'**attribution** : s'agit-il d'un apport de la philosophie en tant que discipline, ou d'un travail philosophique accompli par des scientifiques ?",
        },
        {
          b: "h",
          t: "Intégrer en pratique",
        },
        {
          b: "p",
          t: "Pour faire passer le dialogue de la déclaration à la pratique, l'auteur propose cinq mesures concrètes :",
        },
        {
          b: "liste",
          items: [
            "le co-encadrement de doctorants par un scientifique et un philosophe ;",
            "la présence de philosophes dans les laboratoires ;",
            "des conférences conjointes ;",
            "des rubriques philosophiques dans les revues scientifiques ;",
            "des clubs de lecture interdisciplinaires.",
          ],
        },
        {
          b: "p",
          t: "Ces mesures sont raisonnables et peu coûteuses ; aucune étude citée dans le texte n'en mesure l'effet, ce qui reste à examiner. Les propositions de réforme de l'enseignement sont dans « Crise scientifique, formation philosophique et enseignement des sciences ».",
        },
        {
          b: "retenir",
          t: [
            "Trois charges tacites à expliciter dans une découverte : conceptuelle, méthodologique, ontologique.",
            "Cellules souches : caractère catégoriel, dispositionnel, relationnel, systémique ; immunologie : soi/non-soi (Burnet), danger (Matzinger), discontinuité (Pradeu) ; biologie évolutive : altruisme et unités de sélection.",
            "Sciences cognitives : fin du comportementalisme, modularité (Fodor), test des fausses croyances ; physique : irréversibilité, mesure, fondements.",
            "Un seul cas réfute « aucune aide jamais » ; il ne suffit pas pour « inutile au physicien au quotidien ». Deux limites : le contrefactuel et l'attribution.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["fosse"], type: "qcm",
      question: "Qui l'Académie des sciences de Paris charge-t-elle en 1984 d'organiser les exposés dont les actes forment *La philosophie des sciences aujourd'hui* (1986) ?",
      options: [
        o("Jean Hamburger", "Oui : ce médecin, membre de l'Académie, organise les exposés de philosophes suivis de discussions avec des scientifiques.", true),
        o("René Thom", "Thom est l'un des contributeurs du recueil, non son organisateur.", false),
        o("Antoine Danchin", "Danchin, biologiste de l'Institut Pasteur, est lui aussi un contributeur.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["inutilite"], type: "vraifaux",
      affirmation: "La phrase « la philosophie des sciences est aussi utile aux scientifiques que l'ornithologie l'est aux oiseaux » est établie comme une parole de Feynman.",
      juste: false,
      pourquoi: "Faux : aucune source primaire ne la donne à Feynman ; les plus anciennes occurrences retrouvées (Birch, 1990 ; Harman, 1991) rapportent une remarque anonyme. Il faut vérifier une citation avant de l'attribuer.",
    },
    {
      id: "e3", niveau: 1, notions: ["positions"], type: "qcm",
      question: "Quelle thèse demande de séparer strictement science et philosophie, sans accuser la philosophie de nuire ?",
      options: [
        o("La philosophie est superflue", "Elle dit que la science se suffit ; elle ne prescrit pas de séparation stricte des domaines.", false),
        o("La philosophie est séparée", "Oui : la science progresse sans elle et les deux domaines doivent rester distincts, sans reproche de nuisance.", true),
        o("La philosophie est nuisible", "Cette thèse accuse précisément la philosophie de freiner la science.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["autonomisation"], type: "nombre",
      question: "En quelle année Newton publie-t-il ses *Principes mathématiques de la philosophie naturelle* ?",
      reponse: 1687,
      pourquoi: "Les *Philosophiae naturalis principia mathematica* paraissent en 1687 : même chez Newton, la physique se nomme encore philosophie naturelle.",
    },
    {
      id: "e5", niveau: 1, notions: ["naissance"], type: "qcm",
      question: "Qui a écrit *Introduction à l'étude de la médecine expérimentale* (1865) ?",
      options: [
        o("Claude Bernard", "Oui : c'est un manifeste de méthode rédigé par un physiologiste.", true),
        o("Auguste Comte", "Comte publie le *Cours de philosophie positive* (1830-1842).", false),
        o("André-Marie Ampère", "Ampère est l'auteur de l'*Essai sur la philosophie des sciences* (1834 et 1843).", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["scientisme"], type: "vraifaux",
      affirmation: "Le scientisme est lui-même démontré par la science.",
      juste: false,
      pourquoi: "Faux : le scientisme est une thèse épistémologique (seule la science donne un savoir légitime), non un résultat d'expérience ou de calcul. Il faut le distinguer de la science, qui est une pratique faillible.",
    },
    {
      id: "e7", niveau: 1, notions: ["religion"], type: "qcm",
      question: "Que dit le naturalisme méthodologique ?",
      options: [
        o("Il n'existe rien de surnaturel", "C'est le naturalisme métaphysique, une thèse sur ce qui existe.", false),
        o("La science cherche des explications par des causes naturelles, sans invoquer d'agents surnaturels, sans trancher sur leur existence", "Oui : c'est une règle de méthode, silencieuse sur l'existence du surnaturel.", true),
        o("La religion et la science sont toujours en conflit", "Cette thèse relève de la typologie des rapports (le modèle du conflit), non du naturalisme méthodologique.", false),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["apports"], type: "qcm",
      question: "Lequel de ces rôles n'est pas l'un des quatre apports que la philosophie rend aux sciences ?",
      options: [
        o("Clarifier un concept", "C'est le premier apport (« gène », « esprit »).", false),
        o("Évaluer de façon critique des hypothèses et des méthodes", "C'est le deuxième apport.", false),
        o("Remplacer les expériences par des arguments", "Ce n'est pas un apport : la philosophie ne dispense pas du test empirique, elle travaille les concepts, les hypothèses et les méthodes.", true),
        o("Faire dialoguer les disciplines et la science avec la société", "C'est le quatrième apport.", false),
      ],
    },
    {
      id: "e9", niveau: 1, notions: ["cas-biologie"], type: "vraifaux",
      affirmation: "Selon la distinction de Laplane, le caractère « souche » d'une cellule est toujours une propriété intrinsèque, sans rapport avec son environnement.",
      juste: false,
      pourquoi: "Faux : c'est la lecture catégorielle. Les lectures dispositionnelle, relationnelle et systémique font intervenir les conditions, la niche ou le système cellulaire entier.",
    },
    {
      id: "e10", niveau: 2, notions: ["fosse"], type: "qcm",
      question: "Que disent exactement les relations d'incertitude de Heisenberg (1927) ?",
      options: [
        o("Une particule ne peut pas avoir simultanément une position et une impulsion toutes deux parfaitement précises", "Oui : c'est le contenu mathématique des relations ; l'interprétation (limite des instruments ou absence de valeur définie) reste débattue.", true),
        o("La conscience de l'observateur humain crée la particule", "Non : l'« observateur » désigne tout dispositif de mesure, pas nécessairement un esprit humain.", false),
        o("La particule a bien les deux valeurs, mais nos instruments sont trop grossiers pour les voir", "C'est une des interprétations possibles (variables cachées), non le contenu des relations.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["reponses"], type: "vraifaux",
      affirmation: "La thèse « la philosophie est inutile » est elle-même une thèse philosophique, puisqu'elle porte sur la valeur d'un savoir et sur la bonne méthode.",
      juste: true,
      pourquoi: "Vrai : c'est l'objection d'auto-application. La formuler ou la contester, c'est déjà faire de l'épistémologie. Elle ne prouve pas à elle seule que la philosophie académique soit utile (voir l'équivocation sur « philosopher »).",
    },
    {
      id: "e12", niveau: 2, notions: ["inutilite"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Weinberg : si la philosophie aide la physique ($p$), des physiciens majeurs d'après-guerre en ont été significativement aidés ($q$). Or aucun ne l'a été ($¬q$). La conclusion « la philosophie n'aide pas la physique » ($¬p$) suit-elle ?",
      explication: "La forme est valide (modus tollens). La discussion porte sur les prémisses : « je ne connais personne » n'est pas un recensement, et l'aide diffuse échappe à un décompte de grands noms.",
    },
    {
      id: "e13", niveau: 2, notions: ["autonomisation"], type: "qcm",
      question: "Pourquoi dire qu'Euclide a « séparé » la géométrie de la philosophie est-il discutable ?",
      options: [
        o("Parce que les *Éléments* ne datent que du XVIIe siècle", "Faux : les *Éléments* datent d'environ 300 avant J.-C.", false),
        o("Parce que la géométrie grecque se développe dans un milieu que fréquentaient les philosophes de l'Académie, et que l'idéal démonstratif d'Aristote s'en inspire", "Oui : la géométrie n'est pas sortie de la philosophie, elle a nourri sa réflexion sur la démonstration.", true),
        o("Parce que Euclide était lui-même un philosophe naturel opposé aux mathématiques", "Faux : cela n'a aucun fondement.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["scientisme"], type: "qcm",
      question: "Qui définit en 1942 le scientisme comme l'imitation servile de la méthode et du langage de la science, surtout dans l'étude de la société ?",
      options: [
        o("Friedrich Hayek", "Oui : « Scientism and the Study of Society » (1942-1944), repris dans *The Counter-Revolution of Science* (1952).", true),
        o("Rudolf Carnap", "Carnap est un positiviste logique ; il n'a pas défini ainsi le scientisme.", false),
        o("Willard Van Orman Quine", "Quine défend un naturalisme, il n'a pas fait du scientisme un terme critique en ce sens.", false),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["religion"], type: "vraifaux",
      affirmation: "Selon la thèse de Gould sur les magistères qui ne se recouvrent pas (1997), la science et la religion se recouvrent largement.",
      juste: false,
      pourquoi: "Faux : Gould soutient au contraire qu'elles ne se recouvrent pas (science : le domaine empirique ; religion : le sens ultime et les valeurs). La thèse est contestée, car les religions font aussi des affirmations de fait.",
    },
    {
      id: "e15b", niveau: 2, notions: ["antiscientisme"], type: "vraifaux",
      affirmation: "L'anti-scientisme est une thèse scientifique, démontrée par l'histoire des sciences.",
      juste: false,
      pourquoi: "Faux : comme le scientisme, c'est une position philosophique sur l'autorité de la science, non un résultat de la science.",
    },
    {
      id: "e16", niveau: 2, notions: ["naissance"], type: "qcm",
      question: "Quel événement peut-on donner comme marque de la discipline « philosophie des sciences » instituée au XXe siècle ?",
      options: [
        o("Le manifeste du Cercle de Vienne (1929) et la revue *Erkenntnis* (1930)", "Oui : ils marquent l'institution de la discipline, avec les revues et les chaires qui suivent.", true),
        o("Le *Cours de philosophie positive* de Comte (1830-1842)", "C'est un système de philosophie des sciences, antérieur à l'institution de la discipline.", false),
        o("L'*Introduction à l'étude de la médecine expérimentale* (1865)", "C'est une réflexion de savant sur sa méthode, non l'institution d'une discipline.", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["reactions"], type: "qcm",
      question: "Quelle réaction philosophique consiste à construire des systèmes comme des forteresses, autour d'entités non localisables (âme, Dieu, Être) ?",
      options: [
        o("Le repli sur les valeurs et la littérature", "Le repli évite la confrontation en se tournant vers des thèmes que la science laisse de côté ; il ne bâtit pas de système rigoureux.", false),
        o("La forteresse", "Oui : on imite la rigueur scientifique tout en se réfugiant dans des principes hors d'atteinte de l'investigation empirique.", true),
        o("La clarification défensive", "Elle cherche des raisons extrinsèques d'utilité (mesure quantique, flèche du temps) ; elle ne bâtit pas de système.", false),
      ],
    },
    {
      id: "e37", niveau: 2, notions: ["reponses", "inutilite"], type: "vraifaux",
      affirmation: "Le billet « Physicists Should Stop Saying Silly Things about Philosophy » (2014) est de Lawrence Krauss.",
      juste: false,
      pourquoi: "Faux : il est de Sean Carroll, qui y défend la philosophie contre le dédain de physiciens connus. Comme pour la phrase prêtée à Feynman, une attribution se vérifie avant d'être reprise.",
    },
    {
      id: "e18", niveau: 3, notions: ["inutilite", "reponses"], type: "validite",
      premisses: ["p ∧ ¬q", "¬q → r"], conclusion: "r",
      consigne: "Krauss : la science progresse ($p$), la philosophie non ($¬q$) ; ce qui ne progresse pas est inutile ($¬q → r$). Donc la philosophie est inutile ($r$). L'argument est-il valide ?",
      explication: "Il est valide. Il n'est pas solide pour autant : on conteste la deuxième prémisse (un constat de méthode n'est pas un constat de valeur) et la première (biais de sélection : ce qui est résolu cesse d'être appelé philosophie).",
    },
    {
      id: "e19", niveau: 3, notions: ["autonomisation"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "Si une discipline s'est détachée de la philosophie ($p$), alors elle a une méthode propre ($q$). Cette discipline a une méthode propre ($q$). Conclut-on valablement qu'elle s'est détachée de la philosophie ($p$) ?",
      explication: "C'est une affirmation du conséquent : invalide. Une discipline peut avoir une méthode propre sans s'être détachée de la philosophie, ou l'avoir toujours eue.",
    },
    {
      id: "e20", niveau: 3, notions: ["raisons"], type: "qcm",
      question: "Lequel de ces exemples est une raison **externe** de recourir à la philosophie des sciences ?",
      options: [
        o("Tracer la frontière entre science et non-science face à d'autres systèmes de connaissance", "Oui : c'est une raison tenant au rapport de la science et de son environnement (problème de la démarcation).", true),
        o("Repérer une circularité dans une hypothèse en cours d'élaboration", "C'est une raison interne : elle tient à la dynamique de la recherche elle-même.", false),
        o("Proposer un nouveau concept pour une discipline en crise", "C'est une raison interne : elle concerne la formation des concepts dans la pratique.", false),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["antiscientisme"], type: "qcm",
      question: "Laquelle de ces oppositions fait partie de celles que dresse l'anti-scientisme militant ?",
      options: [
        o("La nature contre la technique", "Oui : avec le sentiment contre la raison, l'existence contre le savoir, la beauté contre la vérité et la philosophie contre la science.", true),
        o("La théorie contre l'expérience", "C'est un couple de la méthode scientifique, non une dissociation de l'anti-scientisme.", false),
        o("La déduction contre l'induction", "C'est une distinction logique, non une dissociation de l'anti-scientisme.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["scientisme"], type: "validite",
      premisses: ["p ∨ q", "¬p"], conclusion: "q",
      consigne: "Une thèse est scientifique ($p$) ou philosophique ($q$). Le scientisme n'est pas scientifique ($¬p$). Donc le scientisme est une thèse philosophique ($q$) : l'argument est-il valide ?",
      explication: "C'est un syllogisme disjonctif, valide. La vraie question porte sur la première prémisse : la disjonction suppose que ces deux catégories épuisent les thèses.",
    },
    {
      id: "e23", niveau: 3, notions: ["religion"], type: "qcm",
      question: "Pourquoi passer du naturalisme méthodologique au naturalisme métaphysique n'est-il pas un pas scientifique ?",
      options: [
        o("Parce que la science a démontré que le surnaturel n'existe pas", "Non : une telle démonstration n'existe pas ; l'affirmer est déjà le glissement dénoncé.", false),
        o("Parce que la méthode, qui ne cherche pas le surnaturel, ne peut pas conclure à son absence : c'est un pas philosophique", "Oui : le silence de l'instrument n'est pas la preuve de l'inexistence de l'objet, surtout quand l'instrument n'est pas fait pour le détecter.", true),
        o("Parce que les scientifiques sont tous croyants", "Faux : la question ne dépend pas des convictions des chercheurs.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["positions"], type: "qcm",
      question: "À quelle thèse correspond « la philosophie était utile quand il n'y avait pas de science ; maintenant elle fait obstacle » ?",
      options: [
        o("À la thèse « nuisible », dans sa version indexée sur le temps (la thèse préscientifique)", "Oui : la philosophie y est dite obstacle (thèse nuisible) depuis l'apparition de la science ; cette version prolonge la loi des trois états de Comte.", true),
        o("À la thèse « séparée »", "Cette thèse demande de séparer les domaines sans reproche de nuisance.", false),
        o("À la thèse « superflue » uniquement", "Elle ajoute que la philosophie fait obstacle, ce qui dépasse « superflue ».", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["cas-biologie"], type: "qcm",
      question: "Quel caractère souche dit que la propriété dépend des relations de la cellule avec son environnement (la niche) ?",
      options: [
        o("Catégoriel", "Il décrit un type intrinsèque de cellule, indépendant du contexte.", false),
        o("Dispositionnel", "Il décrit une capacité à se comporter comme souche dans certaines conditions ; il n'implique pas par lui-même la niche.", false),
        o("Relationnel", "Oui : c'est la propriété qui dépend des relations avec l'environnement.", true),
        o("Systémique", "Il décrit une propriété du système cellulaire entier, non seulement des relations de la cellule avec sa niche.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["cas-autres"], type: "nombre",
      question: "En quelle année Noam Chomsky publie-t-il sa critique du livre de Skinner sur le comportement verbal, souvent citée comme une étape vers le cognitivisme ?",
      reponse: 1959,
      pourquoi: "La recension de Chomsky date de 1959 (le livre de Skinner, *Verbal Behavior*, de 1957). Elle fait partie des révisions critiques qui ont ouvert la voie au cognitivisme.",
    },
    {
      id: "e38", niveau: 3, notions: ["reactions"], type: "qcm",
      question: "Quel auteur soutient que la science peut répondre à des questions morales, parce que le bien-être des êtres conscients dépend de faits du monde ?",
      options: [
        o("Sam Harris (*The Moral Landscape*, 2010)", "Oui : il soutient que la science peut répondre à des questions morales, thèse que l'objection de Hume (de l'être au devoir-être) met en difficulté.", true),
        o("Steven Weinberg", "Weinberg juge que la philosophie n'a pas aidé la physique d'après-guerre ; ce n'est pas sa thèse.", false),
        o("Anastasios Brenner", "Brenner lie l'utilité de la philosophie aux crises des paradigmes, dans la ligne de Kuhn.", false),
        o("Lawrence Krauss", "Krauss soutient que la science progresse et la philosophie non, et que les « pourquoi » ultimes n'ont pas de portée scientifique.", false),
      ],
    },
    {
      id: "e39", niveau: 3, notions: ["reactions"], type: "qcm",
      question: "Quel rapport à la science la formule de synthèse du chapitre assigne-t-elle à la philosophie « à présent », après le surplomb, la domination, l'imitation et l'ignorance ?",
      options: [
        o("L'apprentissage : s'instruire des sciences sans renoncer à son ambition intellectuelle", "Oui : c'est le cinquième rapport, celui que le chapitre retient comme programme.", true),
        o("Le surplomb : rester la science des sciences", "C'est l'attitude ancienne que la formule écarte : elle place la philosophie au-dessus des sciences.", false),
        o("La domination : gouverner les sciences", "C'est une attitude passée de la philosophie, que la formule laisse derrière elle.", false),
        o("L'ignorance : éviter les sciences pour ne pas en dépendre", "C'est le repli, déjà épuisé ; il coupe la philosophie des sciences au lieu de l'en instruire.", false),
      ],
    },
    {
      id: "e27", niveau: 4, notions: ["reponses", "inutilite"], type: "qcm",
      question: "Quelle réponse à l'argument de Houston (les mathématiques progressent par la preuve, la philosophie débat des mêmes questions que les Grecs) est pertinente ?",
      options: [
        o("Les mathématiques ont aussi des controverses de fond (intuitionnisme, axiome du choix)", "Oui : la comparaison est trompeuse, car le consensus mathématique dépend d'un cadre donné.", true),
        o("La philosophie ne progresse pas, mais elle est belle", "Non : c'est une esquive, qui accepte la prémisse sans répondre.", false),
        o("Les philosophes sont plus nombreux que les mathématiciens", "Non : le nombre n'a aucun rapport avec l'argument.", false),
      ],
    },
    {
      id: "e28", niveau: 4, notions: ["cas-autres", "cas-biologie"], type: "qcm",
      question: "Qu'établissent les cas de biologie et de cognition à l'égard de la thèse de Krauss (la philosophie est inutile au travail quotidien d'un physicien) ?",
      options: [
        o("Ils réfutent « aucune philosophie n'a jamais aidé aucune science », mais n'établissent ni ne réfutent « inutile au physicien au quotidien »", "Oui : un cas suffit contre un énoncé universel négatif, mais l'énoncé sur le travail quotidien du physicien demande des cas de ce domaine.", true),
        o("Ils réfutent en tout point la thèse de Krauss", "Trop fort : les exemples viennent surtout de la biologie et des sciences cognitives, non de la physique.", false),
        o("Ils confirment la thèse de Krauss", "Faux : ils fournissent au contraire des cas où un apport philosophique est documenté.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["religion"], type: "vraifaux",
      affirmation: "Al-Ghazālī recommande, dans *al-Munqidh min al-ḍalāl*, de refuser les démonstrations astronomiques (celles des éclipses par exemple) lorsqu'elles semblent contredire la religion.",
      juste: false,
      pourquoi: "Faux : il blâme au contraire le défenseur zélé et ignorant qui nie ces démonstrations, parce qu'il fait croire que la religion repose sur l'ignorance. Il met aussi en garde contre l'admiration indue qui étend la rigueur des mathématiques à la métaphysique.",
    },
    {
      id: "e30", niveau: 4, notions: ["scientisme"], type: "qcm",
      question: "Quelle version du scientisme échappe le mieux à l'objection d'autoréfutation ?",
      options: [
        o("La version forte : seule la science donne un savoir légitime", "C'est la version la plus exposée : la thèse elle-même n'est pas scientifique.", false),
        o("La version faible : la science est la meilleure source, ce que montrerait sa réussite", "Oui : elle renonce à l'exclusivité, mais elle doit encore justifier l'extension à tous les domaines d'une réussite acquise dans l'un d'eux.", true),
        o("Aucune version, car toute thèse sur la science est autoréfutante", "Faux : seule la version forte s'expose à l'objection sous cette forme.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["reponses"], type: "validite",
      premisses: ["p → q", "¬p → q", "p ∨ ¬p"], conclusion: "q",
      consigne: "Dilemme du *Protreptique* : si l'on doit philosopher ($p$), alors on doit philosopher ($q$) ; si l'on ne doit pas ($¬p$), il faut encore philosopher pour l'établir ($q$) ; or on doit ou on ne doit pas. Conclusion : on doit philosopher ($q$). L'argument est-il valide ?",
      explication: "Il est valide (dilemme constructif). Sa force dépend de l'équivocation sur « philosopher » : au sens large (raisonner de façon critique) la prémisse est plausible, au sens de discipline instituée elle est contestée.",
    },
    {
      id: "e32", niveau: 4, notions: ["raisons"], type: "qcm",
      question: "Quelle objection l'auteur du texte étudié adresse-t-il à la thèse de Brenner (la philosophie devient nécessaire quand un paradigme s'épuise) ?",
      options: [
        o("La philosophie agit aussi en période calme, et Brenner n'explique pas pourquoi la science entre en crise", "Oui : ce sont les deux critiques ; la question cruciale reste « pourquoi la science entre-t-elle en crise ? ».", true),
        o("Brenner confond Kuhn et Popper", "Faux : le texte ne lui reproche pas cette confusion.", false),
        o("Les paradigmes ne s'épuisent jamais", "Faux : l'auteur ne le nie pas ; il demande pourquoi ils s'épuisent.", false),
      ],
    },
    {
      id: "e33", niveau: 5, notions: ["reponses", "inutilite"], type: "validite",
      premisses: ["¬p → q", "p"], conclusion: "¬q",
      consigne: "« Si la philosophie ne progresse pas ($¬p$), elle est inutile ($q$). Or elle progresse, à sa façon ($p$). Donc elle n'est pas inutile ($¬q$). » Le raisonnement est-il valide ?",
      explication: "Non : c'est une négation de l'antécédent. Avoir montré que la philosophie progresse ne dit rien de $q$ : elle pourrait être inutile pour d'autres raisons. Réfuter une prémisse n'établit pas la thèse contraire.",
    },
    {
      id: "e34", niveau: 5, notions: ["reactions"], type: "qcm",
      question: "Quel paradoxe l'auteur du texte étudié voit-il dans la réaction « fondement » (la philosophie conserve la tutelle en pensant les conditions de possibilité du savoir) ?",
      options: [
        o("Dans la nostalgie d'une tutelle devenue impossible, la philosophie des sciences risque de se placer sous la dépendance des sciences", "Oui : en voulant fonder, elle se trouve à la merci de ce que les sciences établissent.", true),
        o("Elle cesse de s'intéresser aux sciences", "C'est la réaction de repli, non le paradoxe du fondement.", false),
        o("Elle devient une science de la nature", "Ce n'est pas ce que dit le texte.", false),
      ],
    },
    {
      id: "e35", niveau: 5, notions: ["cas-autres", "cas-biologie"], type: "qcm",
      question: "Pourquoi est-il difficile d'établir qu'une avancée scientifique est « due à la philosophie » ?",
      options: [
        o("Parce qu'il faut un contrefactuel (sans elle, l'aurait-on faite ?) et distinguer apport de la discipline et travail philosophique de scientifiques", "Oui : ce sont les deux difficultés que l'étude de cas n'écarte pas.", true),
        o("Parce que les philosophes ne publient pas leurs travaux", "Faux : ils publient et sont cités.", false),
        o("Parce que les sciences n'ont besoin d'aucun concept", "Faux : toute science mobilise des concepts qu'on peut clarifier.", false),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["apports", "raisons"], type: "formaliser",
      phrase: "La philosophie aide la physique si et seulement si elle clarifie ses concepts ou critique ses méthodes.",
      dictionnaire: { p: "La philosophie aide la physique", q: "La philosophie clarifie ses concepts", r: "La philosophie critique ses méthodes" },
      attendue: "p ↔ (q ∨ r)",
    },
  ],
};
