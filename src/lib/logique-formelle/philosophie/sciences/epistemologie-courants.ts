import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const epistemologieCourants: Chapitre = {
  id: "epistemologie-courants",
  titre: "Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants",
  resume:
    "Ce qu'est l'épistémologie (le mot, la discipline, son périmètre), ce qu'on entend par « science » et par « sciences », l'origine grecque de la réflexion sur la science (Parménide), puis les grands courants : néo-positivisme et naturalisation, rationalisme, empirisme, positivisme, conventionnalisme, pragmatisme, constructivisme, réalisme et instrumentalisme, avec les méthodes des géomètres et des médecins dans la tradition islamique (Rāzī).",
  notions: [
    { id: "mot", nom: "Le mot « épistémologie » : étymologie, usages et faux amis" },
    { id: "discipline", nom: "La discipline : caractères réflexif et critique, naissance, trois conceptions" },
    { id: "perimetre", nom: "Le périmètre : épistémologie générale, régionale et comparative ; philosophie des sciences spéciales" },
    { id: "science", nom: "Le concept de science : singulier et pluriel, trois sens du mot, traits de la définition" },
    { id: "objet", nom: "L'objet d'une science : un objet construit, un regard disciplinaire" },
    { id: "parmenide", nom: "Parménide : alètheia et doxa, deux lectures du Poème" },
    { id: "neopositivisme", nom: "Néo-positivisme et Cercle de Vienne : le programme de Carnap et son échec" },
    { id: "naturalisation", nom: "Quine et l'épistémologie naturalisée ; la voie phénoménologique" },
    { id: "rationalisme-empirisme", nom: "Rationalisme et empirisme comme conceptions de la méthode scientifique" },
    { id: "positivisme", nom: "Le positivisme : Comte, Mach, Bridgman ; conventionnalisme et pragmatisme" },
    { id: "constructivisme", nom: "Les constructivismes : mathématique, épistémologique et social" },
    { id: "realisme-instrumentalisme", nom: "Réalisme scientifique et instrumentalisme" },
    { id: "razi", nom: "Les géomètres et les médecins : certitude et scepticisme métaphysique (Rāzī)" },
    { id: "classification", nom: "Convergences et limites de la classification des courants" },
  ],
  sections: [
    {
      id: "mot-discipline",
      titre: "Le mot et la discipline : définitions, étymologie, périmètre",
      blocs: [
        {
          b: "p",
          t: "Avant de parcourir les courants, il faut s'entendre sur ce dont on parle. Le mot « épistémologie » est l'un de ces termes que tout le monde emploie et que presque personne n'emploie de la même façon. Ce premier chapitre du domaine pose donc le vocabulaire, l'histoire sommaire et la carte des positions ; les grandes questions particulières (l'induction, la réfutabilité, les paradigmes, les sciences sociales…) ont chacune leur chapitre, et je les annoncerai au fil du texte sans les développer.",
        },
        {
          b: "def",
          titre: "épistémologie",
          t: [
            "Du grec *epistēmē* (savoir rigoureux, science) et *logos* (discours, étude), l'**épistémologie** est, en français, l'étude critique des sciences : de leurs principes, de leurs concepts, de leurs méthodes et de leurs résultats, pour en apprécier la valeur et la portée.",
            "Elle a deux caractères. Elle est **réflexive** : elle fait retour sur les sciences, les suppose et vient après elles. Elle est **critique** : elle ne se contente pas de décrire comment on procède, elle juge le bien-fondé et la portée des propositions et des méthodes. C'est ce qui la distingue d'une histoire ou d'une sociologie des sciences, qui décrivent sans évaluer.",
          ],
        },
        {
          b: "piege",
          titre: "Un faux ami entre le français et l'anglais",
          t: [
            "En anglais, *epistemology* désigne la **théorie de la connaissance** en général : qu'est-ce que savoir, croire, justifier ? Le mot a été forgé en 1854 par le philosophe écossais James Frederick Ferrier (*Institutes of Metaphysic*) dans ce sens. La réflexion sur la science s'y appelle *philosophy of science*.",
            "En français, l'usage dominant a retenu « épistémologie » pour la réflexion sur les sciences, et « théorie de la connaissance » (ou gnoséologie) pour la question générale du savoir. Cette seconde question est traitée dans le domaine « Théorie de la connaissance » ; ici, on garde le sens français. Quand tu lis un texte, vérifie toujours dans quel sens l'auteur emploie le mot.",
          ],
        },
        {
          b: "rem",
          titre: "Un mot aux usages multiples",
          t: "Les manières de concevoir et de pratiquer l'épistémologie coexistent, hétérogènes et parfois antagonistes : on ne peut pas toujours décider sans ambiguïté si un discours en relève. Les définitions données ici sont des repères de travail, non des frontières étanches. C'est d'ailleurs une leçon générale sur les définitions : une définition par traits ne fournit presque jamais des conditions nécessaires et suffisantes qui trancheraient tous les cas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sens large : la connaissance qui progresse", t: "Étude de la façon dont les connaissances progressent, à l'échelle d'un individu (l'épistémologie génétique de Jean Piaget, qui étudie comment l'enfant construit ses connaissances) ou d'un groupe (l'histoire des sciences)." },
            { titre: "Sens de la théorie de la connaissance", t: "L'épistémologie anglo-saxonne : nature, sources et limites du savoir en général (voir le chapitre « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » du domaine « Théorie de la connaissance »)." },
            { titre: "Sens restreint, courant en France", t: "La réflexion sur la science et son progrès : qu'est-ce que la science ? comment progresse-t-elle ? C'est le sens de ce cours." },
          ],
        },
        {
          b: "def",
          titre: "philosophie des sciences",
          t: "Branche de la philosophie qui étudie les fondements, les méthodes, les concepts et les implications de la science, qu'il s'agisse des sciences de la nature (physique, biologie) ou des sciences humaines et sociales (psychologie, économie). Elle interroge aussi l'ontologie des objets de la science et son histoire. Dans la tradition continentale, l'épistémologie en est une partie ; dans le monde anglo-saxon, les deux termes ne se recouvrent pas : *epistemology* est la théorie de la connaissance, *philosophy of science* la réflexion sur la science.",
        },
        {
          b: "p",
          t: "Certains analystes assignent à la philosophie des sciences une tâche de clarification : préciser les questions posées à la science et son langage, passer des significations aux dénotations (le couple sens et référence de Frege, voir le chapitre « Sens, référence, vérité et signification » du domaine « Philosophie du langage »). Une formule célèbre fait de la philosophie la « science des énoncés » : c'est une thèse partisane, celle de la tradition analytique, non une définition neutre.",
        },
        {
          b: "histoire",
          titre: "Une discipline jeune, un mot récent",
          t: [
            "La réflexion sur la science est ancienne (Aristote, Bacon, Descartes, Kant). Mais l'épistémologie comme **discipline instituée** date des toutes premières années du XXe siècle : le mot entre en français vers 1900-1910, dans le sillage de la philosophie des sciences française (Poincaré, Duhem, Meyerson, Abel Rey, Brunschvicg).",
            "Le mot « philosophie des sciences » est plus ancien : André-Marie Ampère publie son *Essai sur la philosophie des sciences* en deux temps (1834 et 1843), avec une classification des sciences en deux grands ordres, cosmologiques et noologiques. Auguste Comte (*Cours de philosophie positive*, 1830-1842) et William Whewell (*Philosophy of the Inductive Sciences*, 1840) sont ses contemporains.",
          ],
        },
        {
          b: "h",
          t: "Trois conceptions de la discipline",
        },
        {
          b: "p",
          t: "Hervé Barreau (*Épistémologie et phénoménologie de la vie*, 2007) résume les options contemporaines en partant d'une question : l'épistémologie doit-elle se borner à exposer les sciences existantes de la façon la moins contestable, ou aller au-delà ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Exposer les sciences telles qu'elles sont", t: "Position des néo-kantiens et, malgré leurs différences, des néo-positivistes : analyser et reconstruire logiquement le corps des connaissances scientifiques, sans prétendre aller plus loin." },
            { titre: "2. Dépasser vers la métaphysique", t: "Prolonger la science par une philosophie de la Nature : une vision du monde qui s'appuie sur les résultats scientifiques (ce que l'on appelle parfois métaphysique des sciences)." },
            { titre: "3. Dépasser vers les fondements", t: "Creuser sous la science pour mettre au jour ses assises dans l'expérience : c'est la voie de la phénoménologie. Barreau choisit la troisième voie et conclut sur la seconde." },
          ],
        },
        {
          b: "rem",
          titre: "La concurrence des sciences empiriques",
          t: "Depuis la seconde moitié du XXe siècle, la psychologie, la sociologie et l'ethnologie des sciences étudient comment la science se fait, et occupent une part du territoire traditionnel de l'épistémologie, la critique des sciences. Barreau le déplore ; d'autres y voient une chance. Dans les deux cas, la question reste : une étude descriptive de la pratique scientifique suffit-elle, ou faut-il un discours **normatif** qui dise ce que doit valoir une bonne science ? Nous le retrouverons avec Quine.",
        },
        {
          b: "p",
          t: "La même discipline se présente aussi comme un **problème d'époque**. Les savants-philosophes des XVIIe et XVIIIe siècles (cartésiens, newtoniens, hors sceptiques) tenaient les principes de la science pour évidents. La science contemporaine n'a plus cette évidence : elle a une histoire (née en Grèce, renaissante à l'âge classique, devenue planétaire), et elle dépend de la technique, qui lui fournit ses preuves mais ne laisse que des possibilités étroites de confirmation ou de réfutation. D'où une relativité de la connaissance scientifique qui devient manifeste.",
        },
        {
          b: "liste",
          items: [
            "**Prémisse 1** : les principes de la science classique passaient pour évidents.",
            "**Prémisse 2** : la science contemporaine est historique et dépend de la technique pour ses preuves.",
            "**Prémisse 3** : la technique limite les confirmations et réfutations possibles.",
            "**Conclusion** : la science n'est plus tenue pour évidente dans ses principes ; la relativité de la connaissance scientifique devient manifeste.",
          ],
          num: true,
        },
        {
          b: "rem",
          titre: "Certitude de laboratoire, incertitude des applications",
          t: "Il faut distinguer la **certitude interne** d'un résultat établi dans un laboratoire ou un observatoire, et l'**incertitude** sur la portée réelle de ses applications hors du laboratoire (le réchauffement de la planète, les organismes génétiquement modifiés). Cette seconde incertitude alimente les détracteurs de la science. La relativité dont on parle ici n'est pas un relativisme : elle dit que la science est faillible et située, non qu'elle vaut n'importe quoi (voir le chapitre « Faillibilisme et histoire des réfutations »).",
        },
        {
          b: "h",
          t: "Le périmètre : général, régional, comparatif",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épistémologie générale", t: "Elle étudie la science en général : concept de science, méthodes scientifiques, critères de scientificité qui permettent de démarquer les vraies sciences des fausses, spécificité de la science parmi d'autres formes de savoir." },
            { titre: "Épistémologie régionale", t: "Elle étudie une discipline particulière (physique, biologie, droit, économie…) : son objet, ses concepts, ses méthodes, ses hypothèses fondamentales, la fiabilité de ses résultats. Bachelard parlait d'épistémologies régionales ; elles contribuent à reconnaître chaque science comme discipline autonome." },
            { titre: "Épistémologie comparative", t: "Elle part des études régionales et les compare pour savoir si les sciences forment une unité (thèse de l'unité de la science, chère au Cercle de Vienne) ou une pluralité irréductible (la thèse de la désunité de la science défendue, parmi d'autres, par John Dupré, Nancy Cartwright et Peter Galison)." },
          ],
        },
        {
          b: "p",
          t: "Les deux premières sont **complémentaires** en principe. Certains régionalistes radicaux soutiennent pourtant que seule l'épistémologie régionale est authentique : il n'existerait pas de méthode scientifique unique et absolument fiable, l'épistémologie générale serait la fiction de philosophes dominateurs, et l'histoire des sciences la réfuterait. L'objection est intéressante, mais elle se heurte à une difficulté d'**auto-application** : la thèse « il n'y a pas de généralités sur les sciences » est elle-même une généralité sur les sciences. La voie de conciliation est l'épistémologie comparative, quitte à conclure que l'unité des sciences est un leurre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Philosophie analytique des sciences", t: "Cercle de Vienne, Carnap, Popper, Quine : analyse logique du langage et des théories scientifiques." },
            { titre: "Épistémologie historique", t: "Bachelard, Canguilhem, Koyré : l'histoire des sciences comme matière même de la réflexion. L'histoire de la philosophie des sciences s'appuie sur l'histoire des sciences." },
          ],
        },
        {
          b: "p",
          t: "On distingue aussi, à titre pédagogique, la **philosophie générale des sciences** (nature de l'activité scientifique, de sa pensée, de son discours et de ses concepts ; manière de juger la validité des théories ; méthode scientifique ; portée philosophique des raisonnements ; implications réciproques de la méthode scientifique et de la société) et les **philosophies spéciales**, propres à une discipline : philosophie de la logique, des mathématiques, de la physique, de la biologie, de la médecine, des sciences sociales, du droit, de l'économie, des sciences cognitives, de la linguistique (liste du *Précis de philosophie des sciences* de Barberousse, Bonnay et Cozic, 2011). La distinction n'a qu'une valeur d'enseignement, tant les questions s'imbriquent.",
        },
        {
          b: "rem",
          titre: "Qui enseigne l'épistémologie, et pourquoi si peu aux scientifiques ?",
          t: "En France, l'épistémologie est une partie de la philosophie, enseignée par des philosophes aux étudiants en philosophie et en sciences humaines (qui y trouvent une attitude réflexive et des outils pour les problèmes méthodologiques de leurs disciplines). Elle est rare dans les filières de sciences « dures », sans doute parce qu'on les croit assurées dans leurs méthodes et leurs résultats, ce qui est paradoxal, puisque ce sont elles qui sont l'objet privilégié de l'épistémologie. On les introduit depuis peu dans la formation des ingénieurs (voir le chapitre « Crise scientifique, formation philosophique et enseignement des sciences »). Évite d'ailleurs les mots « dures » et « molles » : ils sont familiers mais mal fondés (voir le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Épistémè", t: "Le savoir rigoureux des Grecs, opposé à la *doxa* (opinion). Michel Foucault (*Les Mots et les Choses*, 1966) appelle épistémè l'ensemble des présupposés qui, à une époque, conditionnent ce qui peut être connu ; voir le chapitre « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »." },
            { titre: "Épagogique", t: "De *epagōgē*, l'induction chez Aristote : la voie qui va des cas particuliers au général, par opposition à la voie déductive. « Épistématique » est un terme rare pour le rationnel déductif. Voir le chapitre « Induction, abduction, confirmation et probabilité »." },
            { titre: "Métascience", t: "Réflexion sur la science comme corpus : le vocabulaire est examiné au chapitre « Expérimentation, réductionnisme, systèmes et métascience »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "En français, **épistémologie** = étude critique des sciences ; en anglais, *epistemology* = théorie de la connaissance.",
            "Elle est **réflexive** (après la science) et **critique** (elle évalue) ; elle date, comme discipline, du début du XXe siècle.",
            "Trois conceptions : exposer les sciences, les prolonger vers la métaphysique, creuser leurs fondements.",
            "Générale, régionale et comparative sont **complémentaires** ; la thèse « seule la régionale est authentique » s'auto-réfute si on la prend pour une généralité.",
          ],
        },
        {
          b: "rem",
          titre: "Où se traitent les grandes questions",
          t: "Ce chapitre présente les courants. Les questions suivantes ont chacune le leur : le « Faillibilisme et histoire des réfutations » ; l'« Induction, abduction, confirmation et probabilité » ; la « Réfutabilité, démarcation et critique de la falsification » (avec la thèse de Duhem-Quine) ; les « Paradigmes, incommensurabilité et choix des théories » ; le « Progrès, vérisimilitude et démonstration dialectique » ; les rapports de la science et de la philosophie (« Science et philosophie : querelle, autonomisation, apports » et « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie ») ; les sciences sociales (« Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »). Les trois grands modèles du progrès scientifique (cumulatif par induction, par élimination des conjectures réfutées, par ruptures de paradigmes) y sont étudiés ; ici, je ne fais que les situer.",
        },
      ],
    },
    {
      id: "science-sciences",
      titre: "La science et les sciences : le concept de science et ses traits (objet, universalité, rigueur)",
      blocs: [
        {
          b: "p",
          t: "Une épistémologie doit répondre à deux questions préalables : quelle est la nature de son propre discours (philosophique ? scientifique ?), et qu'est-ce que la science, quelles disciplines en relèvent ? La seconde est le problème de la **démarcation** entre science et pseudo-science, dont le chapitre « Réfutabilité, démarcation et critique de la falsification » fait son sujet. Ici, on regarde le mot.",
        },
        {
          b: "def",
          titre: "la science et les sciences",
          t: "Le **singulier** (« la science ») renvoie à l'idée générale de scientificité, qu'on peut chercher à préciser par une définition ; le **pluriel** (« les sciences ») renvoie à une multitude de disciplines différentes, qui sont autant de réalisations de cette idée.",
        },
        {
          b: "p",
          t: "Cette distinction nourrit un reproche adressé aux philosophes des sciences. Le voici reconstruit :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'usage appelle « sciences » des disciplines irréductibles les unes aux autres.",
            "Pourtant il impose un concept général de science (un savoir vrai et fondé).",
            "Ce concept est une idée de philosophes : un idéal réalisé nulle part.",
            "Donc il faut bannir « la science » et étudier « les sciences » réelles.",
          ],
        },
        {
          b: "p",
          t: "Trois réponses sont possibles. (a) On peut étudier les sciences réelles et leurs différences sans nier qu'il ait un sens de parler de la science au singulier. (b) On peut déceler un **air de famille** entre certaines disciplines, au sens de Wittgenstein (*Recherches philosophiques*, 1953) : elles se ressemblent par des traits qui se recoupent, sans qu'un trait unique soit commun à toutes ; cela suffit à fonder une définition générale souple. (c) On peut caractériser l'**idéal de scientificité** d'une époque, même s'il n'est incarné nulle part : un idéal est un objet d'étude légitime. Il suffit de préciser le statut du concept, description d'une réalité ou idéal visé par un sujet (la communauté scientifique, un épistémologue).",
        },
        {
          b: "h",
          t: "Trois sens du mot « science »",
        },
        {
          b: "cartes",
          items: [
            { titre: "Sens très large", t: "Synonyme de savoir ou de connaissance (« la science des Anciens »)." },
            { titre: "Savoir-faire", t: "La compétence que procurent les connaissances (« la science du boulanger »)." },
            { titre: "Sens moderne et courant", t: "Ensemble de connaissances et d'études de valeur universelle, caractérisées par un objet et une méthode déterminés, fondées sur des relations objectives vérifiables (la définition du *Petit Robert*, qui sert ici de définition de travail)." },
          ],
        },
        {
          b: "p",
          t: "Les didacticiens et les chercheurs en sciences humaines retiennent souvent un sens plus faible : un corps de connaissances ayant un objet reconnu et une méthode propre, sans exigence d'universalité ni de vérifiabilité. Yves Gingras (1995) va jusqu'à y voir un savoir qui repose sur des conventions. Une autre description de travail dit que la science est à la fois l'énoncé d'hypothèses sur la nature du monde et la vérification de leur adéquation au réel par une méthode expérimentale qui varie selon les domaines. Chaque auteur annonce en général dans quel sens il parle : fais-en autant.",
        },
        {
          b: "h",
          t: "Analyser la définition trait par trait",
        },
        {
          b: "p",
          t: "Méthode classique : partir de la définition du dictionnaire, puis l'analyser. Elle compte quatre traits : la valeur universelle, l'objet déterminé, la méthode déterminée, les relations objectives vérifiables. Aucun n'est évident ; chacun soulève un débat.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Valeur universelle", t: "Applicable à tout ce qui existe, par opposition à conventionnel ou arbitraire. Une connaissance qui ne vaudrait que pour un groupe ou une culture n'est pas scientifique en ce sens." },
            { titre: "Vérifiable", t: "Deux manières de comprendre le mot : confrontation avec les faits, ou contrôle de la cohérence interne. La suite montre pourquoi la seconde ne suffit pas." },
            { titre: "Objet déterminé", t: "Le domaine de la science : nature inanimée, vivant, phénomènes psychiques. Il est moins donné qu'il n'y paraît (voir plus bas)." },
            { titre: "Méthode déterminée", t: "Les procédures reconnues pour produire et contrôler les énoncés. Il n'y a pas de méthode unique, mais des méthodes selon les domaines (voir « Expérimentation, réductionnisme, systèmes et métascience »)." },
          ],
        },
        {
          b: "h",
          t: "La rigueur : pourquoi la cohérence ne suffit pas",
        },
        {
          b: "p",
          t: "Peut-on se contenter de la cohérence interne pour appeler un énoncé scientifique ? Non, et l'argument est un **modus tollens** : si la cohérence suffisait, tout ensemble d'énoncés sans contradiction serait scientifique du simple fait d'exister, y compris le plus fantaisiste des récits ; or cette conséquence est inacceptable ; donc la cohérence ne suffit pas, et il faut aussi une confrontation avec les faits.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Avec $p$ : « la cohérence interne suffit à rendre un système scientifique » et $q$ : « tout système cohérent, même fantaisiste, est scientifique ». C'est un modus tollens, valide (voir le chapitre « Raisonner, argumenter, valider » de la logique propositionnelle). La force de l'argument tient à la prémisse $¬q$ : un conte cohérent n'est pas une science.",
        },
        {
          b: "p",
          t: "Réserve : les cohérentistes répondent qu'un système de croyances cohérent **comme un tout, observations comprises**, peut justifier ; la cohérence dont ils parlent n'est donc pas la simple non-contradiction (voir le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »). Il reste que, pour la science, la résistance de l'expérience est une condition que la seule cohérence ne remplace pas.",
        },
        {
          b: "def",
          titre: "les trois traits de la science selon Granger",
          t: "Gilles-Gaston Granger (*La science et les sciences*, 1995) propose trois traits : (1) viser une réalité par la recherche laborieuse et créative de concepts qui décrivent ou organisent des données **résistant à nos fantaisies** ; (2) avoir pour objectif ultime de décrire, d'expliquer, de comprendre, non d'agir directement ; (3) produire des **critères de validation publics**, ouverts au contrôle instruit de quiconque. On retrouve l'universalité (le contrôle public), la rigueur (la résistance des données) et un objet visé.",
        },
        {
          b: "piege",
          titre: "Rigueur n'est pas certitude",
          t: "Il arrive qu'on dise que la science produit de fait des énoncés apodictiques, c'est-à-dire nécessairement vrais, et que l'expérience ne vise que le savoir-faire (technique). C'est confondre la **rigueur** d'une démarche avec l'**infaillibilité** de ses résultats. L'histoire des sciences montre des théories solidement éprouvées puis abandonnées : voir le chapitre « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "h",
          t: "Un objet construit",
        },
        {
          b: "p",
          t: "Premier trait : l'objet d'une science est son domaine. Mais les découpages (inanimé et vivant, psychique et matériel) ne préexistent pas dans la nature : ce sont les sciences qui, en évoluant, précisent ce qui relève de leur juridiction.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'objet d'une science semble être son domaine.",
            "Les frontières entre domaines ne sont pas données dans la nature.",
            "Elles sont fixées par l'évolution des sciences elles-mêmes.",
            "Donc l'objet d'une science est construit par elle. Bachelard le résume : le fait scientifique est conquis, construit, constaté.",
          ],
        },
        {
          b: "ex",
          titre: "La télépathie",
          t: "Aucun physicien ne cherche à expliquer la télépathie par la physique : il se discréditerait. Ceux qui admettent le phénomène en chargent la psychologie. Ce sont donc les sciences qui jugent qu'un phénomène est physique, psychologique ou autre. L'exemple montre la frontière entre sciences négociée par la communauté ; mais il ne prouve rien contre le phénomène : le jugement d'une communauté n'est pas une preuve d'inexistence (nous retrouverons ce critère sociologique de démarcation).",
        },
        {
          b: "def",
          titre: "regard disciplinaire (grille de lecture)",
          t: "Déterminer l'objet d'une science, c'est spécifier un type de regard sur la réalité : chaque science considère les mêmes phénomènes d'un point de vue particulier, avec une grille de lecture propre qui met en avant certains aspects et en néglige d'autres.",
        },
        {
          b: "ex",
          titre: "Une chute par la fenêtre",
          t: "Pour la physique, c'est la chute d'un corps. Pour la psychologie, un acte qui a des causes psychiques. Pour la sociologie, un fait social, au sens de Durkheim (*Le Suicide*, 1897), qu'on explique par des variations de taux selon les sociétés. Pour le droit, un acte aux conséquences juridiques. Pour la théologie, un acte qualifié moralement (en islam, un acte dont le statut est fixé par la loi religieuse). Ces regards ne se contredisent pas : ils ne portent pas sur le même aspect.",
        },
        {
          b: "rem",
          titre: "La science contre les mots de la langue commune",
          t: "Bachelard soutient que la pensée scientifique **rompt** avec la connaissance commune : elle construit ses objets (par concept, mesure, expérience) au lieu de reprendre ceux du langage ordinaire, et elle peut s'opposer à l'opinion. La science réalise ses objets, alors que le préjugé reproduit des objets préexistants. Pour la place du langage dans cette rupture, voir le domaine « Philosophie du langage ».",
        },
        {
          b: "retenir",
          t: [
            "« La science » (idée de scientificité) et « les sciences » (disciplines) ne se confondent pas ; on peut défendre le singulier par l'air de famille et l'idéal d'une époque.",
            "Définition de travail : valeur universelle, objet et méthode déterminés, relations objectives vérifiables.",
            "Cohérence n'est pas scientificité (modus tollens) ; rigueur n'est pas certitude.",
            "L'objet d'une science est construit ; chaque science a son regard sur les mêmes phénomènes.",
          ],
        },
      ],
    },
    {
      id: "parmenide",
      titre: "Aux origines : Parménide, fondateur de l'épistémologie ?",
      blocs: [
        {
          b: "p",
          t: "Où commence la réflexion sur la science ? On répond souvent par Platon, Aristote, ou Bacon et Descartes. Maurice Sachot (*Parménide d'Élée, fondateur de l'épistémologie et de la science*, conférence de 2018) avance une réponse plus audacieuse : Parménide d'Élée, au début du Ve siècle avant J.-C. Je présente sa thèse **comme une lecture personnelle et minoritaire**, à côté de la lecture dominante, pour que tu puisses juger.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture dominante", t: "Parménide est le grand **ontologue** : il pose que l'être est, que le non-être n'est pas, et que le changement et la pluralité sont des illusions de l'opinion. Pour cette lecture, le Poème est un texte sur l'être, souvent rattaché à l'idée d'une divinité unique (voir le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » du domaine « Théorie de la connaissance », où Parménide figure parmi les grandes figures)." },
            { titre: "Lecture de Sachot", t: "Parménide est le fondateur de l'**épistémologie** et de la science : il cherche à résoudre l'impasse de ses prédécesseurs sur l'articulation du permanent et du changeant, énonce les règles de la pensée vraie (*alètheia*) et bâtit, en les respectant, un modèle général du monde, qui reste une opinion révisable (*doxa*)." },
          ],
        },
        {
          b: "h",
          t: "L'homme, le Poème, le texte",
        },
        {
          b: "p",
          t: "Deux traditions de datation coexistent. Diogène Laërce (*Vies et doctrines des philosophes illustres*, IX) place son apogée vers la 69e olympiade (504-501 avant J.-C.), d'où une naissance vers 540. Platon, dans le *Parménide*, le montre âgé d'environ soixante-cinq ans quand il rencontre un jeune Socrate, vers le milieu du Ve siècle, d'où une naissance vers 515. Les historiens suivent plutôt Platon. L'enjeu pour Sachot : l'œuvre n'a de sens que si les thèses d'un Héraclite, plus âgé selon l'opinion courante, font partie de celles qu'elle récuse.",
        },
        {
          b: "p",
          t: "Le **Poème** (*De la nature*) est composé en hexamètres dactyliques, le mètre de la poésie épique d'Homère et d'Hésiode. Il ne nous est parvenu que par des citations : une vingtaine de fragments (dix-neuf pour 154 vers ou demi-vers), dont le plus long (le fragment VIII) compte soixante et un vers. Le recueil de référence est celui de Hermann Diels (*Die Fragmente der Vorsokratiker*, 1903, révisé par Walther Kranz). Attention aux numérotations : celle de Sachot (fragments I à XIX en chiffres romains) n'est pas celle de Diels-Kranz (B1 à B19) : ne les mélange pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Proème", t: "L'itinéraire d'un char tiré par des cavales, guidé par les jeunes filles du Soleil, vers la porte des chemins de la Nuit et du Jour, que garde la Justice (Dikè) qui détient la clé." },
            { titre: "Première partie : alètheia", t: "Les règles fondamentales de la pensée vraie, selon Sachot : existence, identité, non-contradiction." },
            { titre: "Seconde partie : doxa", t: "Une théorie générale, un « transmonde » (*diakosmos*), qui concilie la permanence du monde et son changement permanent." },
          ],
        },
        {
          b: "h",
          t: "L'argument de Sachot",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les devanciers de Parménide échouent à concilier **permanence et changement** : c'est une aporie.",
            "Pour la lever, Parménide formule des règles de pensée vraie : existence, identité, non-contradiction. C'est l'*alètheia*.",
            "Il bâtit, selon ces règles, un modèle général du monde qui reste une opinion révisable : c'est la *doxa*.",
            "**Donc** il fournit la première épistémologie (les règles) et la première théorie scientifique (le modèle).",
          ],
        },
        {
          b: "def",
          titre: "règle épistémique",
          t: "Condition formelle à respecter pour qu'une proposition puisse être dite vraie, indépendamment de son contenu. Chez Sachot, les règles que Parménide découvre sont premières, intangibles et incontournables, et ses pairs les enfreignent ; la Justice en est le symbole.",
        },
        {
          b: "rem",
          titre: "Une épistémologie en situation",
          t: "Dans cette lecture, l'épistémologie de Parménide naît des **contradictions rencontrées dans la pratique** des théories concrètes de ses prédécesseurs, non d'une réflexion préalable sur la science. Elle apparaît comme le remède à une crise, un schéma que nous retrouverons chez Kuhn (voir le chapitre « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "p",
          t: "Dans le proème, Sachot lit le récit de la **méthode de recherche** de l'auteur : le char est la recherche ; l'essieu fixe, la permanence ; les roues mobiles, le mouvement ; la porte verrouillée, l'impasse devant les problèmes irrésolus ; la clé, les règles épistémiques ; Dikè, les règles incontournables. Les gonds de la porte, dans leurs crapaudines, figurent l'articulation du permanent et du changeant. C'est une interprétation de Sachot : la lecture classique y voit un voyage initiatique, un accès à la révélation d'une divinité.",
        },
        {
          b: "h",
          t: "La critique des « mortels »",
        },
        {
          b: "p",
          t: "Selon Sachot, Parménide reproche à ses pairs (« les mortels ») d'avoir expliqué le monde en posant deux formes opposées dont l'une ne devrait pas être : le Feu éthéré (doux, très rare, identique à lui-même) et la Nuit obscure (dense, lourde). Ils observent le « corps » du monde, interprètent les faits comme des **signes** (*sèmata*), décident que la réalité se répartit en deux classes de contraires, les « formes » (*morphai*). Parménide les relit globalement pour montrer ce qu'elles ont de commun : la contradiction.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les mortels observent des faits (des signes) puis posent deux classes de contraires.",
            "Pour concilier contraires et permanence, il faut qu'une des deux formes **ne soit pas**.",
            "Poser qu'une chose « n'est pas » est contradictoire.",
            "Donc leur modèle viole les règles de la pensée vraie.",
          ],
        },
        {
          b: "p",
          t: "Cet enchaînement est une chaîne de conditionnelles, valide en logique : si une forme « n'est pas », on pose que quelque chose n'est pas ; si on le pose, le modèle est contradictoire ; donc, si une forme « n'est pas », le modèle est contradictoire. C'est la transitivité du conditionnel (voir le chapitre « Arguments valides et sophismes formels » de la logique propositionnelle).",
        },
        {
          b: "h",
          t: "Règles et théories : alètheia et doxa",
        },
        {
          b: "p",
          t: "La seconde partie du Poème est, dit Sachot, une **doxa** : un système **provisoire**, valable tant qu'une autre doxa jugée plus adéquate ne le remplace pas, c'est-à-dire, en langage moderne, une théorie. La distinction cruciale est donc entre les **règles** (*alètheia*), incontestables, et les **théories** (*doxa*), révisables et remplaçables. Elle annonce la faillibilité de la connaissance scientifique et le thème du remplacement des théories, que le domaine reprend avec Popper (« Réfutabilité, démarcation et critique de la falsification ») et Kuhn (« Paradigmes, incommensurabilité et choix des théories »). Prends garde à l'anachronisme : ce sont des rapprochements de Sachot, non des thèses de Parménide.",
        },
        {
          b: "p",
          t: "Sachot lui prête une démarche en cinq temps : observer le réel, l'interpréter par des signes, poser une hypothèse, la reconfronter au réel, proposer un modèle explicatif, soit une sorte de méthode hypothético-déductive avant la lettre. Cette lecture projette la méthode moderne sur un poème ancien, ce qu'un lecteur critique relèvera.",
        },
        {
          b: "p",
          t: "Pour juger un modèle, Sachot retient trois critères : sa **cohérence** avec les principes ; l'articulation du permanent et du contingent ; la capacité de rendre compte de la **diversité et des anomalies** (le Poème intègre ainsi les ratés et les monstruosités de la procréation quand les forces se combattent dans la semence). On pense aux « vertus théoriques » (simplicité, portée, fécondité) que le chapitre « Paradigmes, incommensurabilité et choix des théories » examinera.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Parménide et les Milésiens", t: "Les physiciens ioniens (Thalès, Anaximandre, Anaximène) cherchent un principe matériel unique : eau, illimité (*apeiron*), air. Selon Sachot, Parménide sort de cette conception « matérialiste » et mécaniciste, où le monde résulterait de transformations d'un élément premier : il cherche des **forces** (la divinité, l'Amour) et des règles, et réfléchit sur le langage et la pensée." },
            { titre: "Le vocabulaire de la méthode", t: "*Méthode* vient de *meta* et *hodos* : « chemin vers ». L'erreur est errance ou impasse ; l'accès au vrai, rectitude ; la clé, résolution du problème. Sachot y lit un « obstacle épistémologique » et une « rupture épistémologique », deux notions de Bachelard (*La formation de l'esprit scientifique*, 1938), la seconde reprise par Althusser : l'emploi est rétrospectif." },
          ],
        },
        {
          b: "h",
          t: "Un monde rationnel, une science possible",
        },
        {
          b: "p",
          t: "Parménide tient le monde pour rationnel (*logikos*), soumis à la régulation de la divinité et d'une force d'union (Amour) : il est donc possible d'y découvrir des lois universelles. Reconstruit : (1) le monde est régi par des forces rationnelles ; (2) donc il obéit à des lois universelles ; (3) donc on peut le connaître ; (4) donc la science est possible. C'est une **hypothèse de départ**, non démontrée.",
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théologie islamique",
          t: "L'idée que le monde est ordonné, donc intelligible, rejoint l'argument de l'ordre en apologétique (voir le chapitre « Finalité, ordre du monde et théodicée » du domaine « Philosophie de la nature »). Dans la tradition islamique, de nombreux versets invitent à considérer la création comme un ensemble de signes (*āyāt*) pour ceux qui réfléchissent (par exemple Coran 3:190-191). Mais l'intelligibilité du monde ne dit pas à elle seule **quelle** méthode scientifique est correcte, ni ne décide entre réalisme et instrumentalisme : c'est une condition de possibilité de la science, non une garantie de ses résultats.",
        },
        {
          b: "p",
          t: "Enfin, Sachot relève la **joie de connaître** : le désir du premier vers du proème, les trois futurs du fragment X (« tu sauras la nature de l'éther, du soleil, de la lune… »), qui promet la connaissance du ciel et de la Nécessité qui borne les astres. Il y ajoute l'amertume d'un homme conscient d'être mortel (*brotos*) et des imperfections du monde : l'enthousiasme et l'amertume révèlent un Parménide profondément humain et honnête dans sa quête. La science ne supprime pas la question de la mort.",
        },
        {
          b: "retenir",
          t: [
            "Thèse (minoritaire) de Sachot : Parménide fonde l'épistémologie (règles de la pensée vraie, *alètheia*) et la science (un modèle révisable, *doxa*).",
            "Lecture dominante : Parménide est avant tout ontologue ; les deux lectures sont à comparer, non à confondre.",
            "Les fragments se citent avec leur numérotation (Sachot ou Diels-Kranz), jamais mélangée.",
            "Les rapprochements avec Popper, Kuhn, Bachelard sont rétrospectifs.",
          ],
        },
      ],
    },
    {
      id: "neopositivisme-quine",
      titre: "Positivisme logique, Cercle de Vienne, Carnap et Quine",
      blocs: [
        {
          b: "p",
          t: "Faisons un bond jusqu'au XXe siècle, où l'épistémologie devient une discipline. Le fil conducteur : l'ambition de fonder la science sur l'expérience et sur la logique, son échec, et ce que l'on fait ensuite.",
        },
        {
          b: "def",
          titre: "néo-positivisme (positivisme logique)",
          t: [
            "Courant des années 1920-1930 : le **Cercle de Vienne** (Moritz Schlick, Rudolf Carnap, Otto Neurath, Hans Hahn et leurs amis ; Hans Reichenbach à Berlin) défend une **science unifiée** fondée sur l'observation (les données sensorielles) et sur la logique moderne de Frege, Russell et Whitehead, complétée par la théorie des ensembles.",
            "Il rejette la métaphysique comme dépourvue de sens, au nom d'un critère de signification (la vérifiabilité). Carnap en donne le manifeste dans « Le dépassement de la métaphysique par l'analyse logique du langage » (1932). Le critère lui-même est discuté au chapitre « Réfutabilité, démarcation et critique de la falsification ».",
          ],
        },
        {
          b: "histoire",
          titre: "Le manifeste de 1929 et la dispersion du Cercle",
          t: "Le Cercle publie en 1929 un manifeste, *La conception scientifique du monde*. Dans les années 1930, la montée du nazisme disperse ses membres : beaucoup émigrent vers les États-Unis et le Royaume-Uni, ce qui nourrit la philosophie analytique des sciences d'après-guerre. Le terme « néo-positivisme » rappelle la filiation de Comte et de Mach (voir plus bas), mais le projet est autre : une analyse **logique** du langage de la science.",
        },
        {
          b: "h",
          t: "Carnap : la construction logique du monde",
        },
        {
          b: "p",
          t: "Rudolf Carnap (1891-1970) publie en 1928 *Der logische Aufbau der Welt* (« La construction logique du monde ») : une **reconstruction rationnelle** de tous les concepts scientifiques à partir de l'expérience élémentaire. Le projet se heurte à une difficulté : pour introduire les termes théoriques et les termes dispositionnels, il faut recourir à des définitions contextuelles de précision douteuse, puis, dans « Testability and Meaning » (1936-1937), à de simples **énoncés de réduction**, plus faibles qu'une définition : des formes d'implication et non d'équivalence, des réductions « libéralisées ». Le programme d'une traduction complète de la science en termes sensoriels n'est pas tenu.",
        },
        {
          b: "def",
          titre: "terme dispositionnel",
          t: "Un prédicat qui attribue une **disposition** (soluble, fragile, soluble dans l'eau, intelligent) plutôt qu'une propriété actuellement observée. Une chose peut être soluble sans jamais avoir été plongée dans l'eau.",
        },
        {
          b: "p",
          t: "Pourquoi la définition échoue-t-elle ? Si l'on définit « x est soluble » par « si x est plongé dans l'eau, alors x se dissout », avec l'implication matérielle (sa seule valeur de vérité compte), alors tout objet **jamais plongé dans l'eau** rend l'antécédent faux et le conditionnel vrai : il serait donc soluble, ce qui est absurde. Carnap préfère un énoncé de réduction bilatéral : si x est plongé dans l'eau, alors (x est soluble si et seulement si x se dissout). Un objet jamais plongé dans l'eau reste alors indéterminé quant à sa solubilité. C'est un cas particulier des conditionnels contrefactuels (« si x était plongé… ») ; voir, dans la logique, les chapitres « Les paradoxes de l'implication » (Logiques de la pertinence) et « Indicatifs et contrefactuels » (Logique conditionnelle).",
        },
        {
          b: "formule",
          f: "p → q",
          legende: "Avec $p$ : « x est plongé dans l'eau » et $q$ : « x se dissout ». Lue comme implication matérielle, cette formule est vraie de tout objet jamais plongé ($p$ fausse). Elle ne peut donc pas définir « soluble ».",
        },
        {
          b: "h",
          t: "Quine : l'épistémologie devenue naturelle",
        },
        {
          b: "p",
          t: "Le philosophe américain Willard Van Orman Quine prononce « Epistemology Naturalized » au 14e Congrès international de philosophie, à Vienne, en septembre 1968 ; le texte paraît dans *Ontological Relativity and Other Essays* (1969), traduit en français sous le titre *Relativité de l'ontologie et autres essais* (Aubier, 1977, par J. Largeault). Sa thèse : l'avantage de la reconstruction rationnelle sur la psychologie était la **réduction traductive** (tout traduire en termes d'observation et de logique) ; si cette réduction échoue, autant étudier comment la science se développe et s'apprend en réalité, plutôt que d'inventer une structure fictive. L'épistémologie devient un chapitre de la psychologie.",
        },
        {
          b: "p",
          t: "L'argument de fond : (1) la traduction de la science en termes observationnels et logico-mathématiques est impossible ; (2) les énoncés n'ont pas de conséquences empiriques qui leur seraient propres (le **holisme** de Duhem et de Quine, exposé au chapitre « Réfutabilité, démarcation et critique de la falsification ») ; (3) donc l'épistémologie ne peut plus être une instance normative extérieure à la science, comme la logique l'était au sens ancien, en lui dictant ses fondements. Certains y ont vu le crépuscule de l'épistémologie.",
        },
        {
          b: "ex",
          titre: "Les termes dispositionnels selon Quine",
          t: "Dans « Natural Kinds » (1969), Quine note que le progrès de la chimie a consisté à ramener la ressemblance entre des corps au décompte de molécules identiques. Les termes dispositionnels, modèle : la solubilité dans l'eau, deviennent alors « respectables » mais en principe superflus : on remplace la disposition par une **structure sous-jacente**. Objection : on perd la notion de capacité, qui n'est pas réductible à la structure sans reste.",
        },
        {
          b: "rem",
          titre: "L'objection de la normativité",
          t: "À Quine, on reproche surtout de perdre le **normatif** : la psychologie décrit ce que les gens croient, non ce qu'ils devraient croire. Jaegwon Kim (1988) soutient qu'une épistémologie sans norme n'est plus de l'épistémologie. Quine répond que la norme est « technologique » : on recommande les méthodes qui mènent à la prédiction réussie. Le débat se poursuit dans le domaine « Théorie de la connaissance ».",
        },
        {
          b: "h",
          t: "Wittgenstein, la thérapie et le soupçon",
        },
        {
          b: "p",
          t: "Les positivistes logiques emploient « métaphysique » comme un mot péjoratif (absence de sens) ; le même sort menace « épistémologie ». Ludwig Wittgenstein (*Recherches philosophiques*, 1953) conçoit la philosophie comme une **thérapeutique** : guérir de l'illusion de problèmes, y compris épistémologiques. Barreau juge cette position « un suicide philosophique » : c'est son appréciation, à signaler comme telle, non un fait. Pour un site d'apologétique, l'enjeu est direct : si les énoncés métaphysiques sont dépourvus de sens, la question de l'existence de Dieu l'est aussi ; les réponses classiques (le critère de vérifiabilité ne se vérifie pas lui-même) sont discutées au chapitre sur la démarcation.",
        },
        {
          b: "h",
          t: "Une science sans socle : le bateau de Neurath",
        },
        {
          b: "p",
          t: "Si l'on ne peut ni fonder la science sur ses propres pratiques (ce serait un cercle) ni la reconstruire à partir de rien, que reste-t-il ? Otto Neurath répondait par l'image, rendue célèbre par Quine, du navire reconstruit en pleine mer (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ») : la science ne repose pas sur un socle absolu, elle se corrige de l'intérieur. La **métaphysique des sciences** reprend cette idée : chercher une vision cohérente et complète de la nature à partir des théories scientifiques, dans la ligne de Platon et d'Aristote (la *Métaphysique*, livre Γ, sur l'être en tant qu'être), mais en s'ancrant dans les sciences ; c'est une branche de la philosophie analytique.",
        },
        {
          b: "h",
          t: "L'autre issue : fonder la science par la phénoménologie",
        },
        {
          b: "p",
          t: "Pour Barreau, il faut au contraire examiner à nouveaux frais les fondements de la science, que les néo-positivistes cherchent dans la sûreté de ses propres pratiques. Il se tourne vers la **phénoménologie** d'Edmund Husserl. Husserl (*La crise des sciences européennes*, 1936, et *L'origine de la géométrie*, traduit et présenté par Derrida en 1962) reproche aux sciences l'oubli du **monde vécu** (*Lebenswelt*) : l'objectivisme qui réduit les critères de vérité à l'observation et à l'expérimentation en abstrayant le sujet observateur. La mécanique quantique, où le rôle de l'observateur est discuté, rouvre aussi la question. La **réduction phénoménologique** (l'épochè) n'est pas un retour à l'observation : c'est une mise entre parenthèses de la thèse naturelle du monde, pour décrire comment il apparaît à la conscience. Pour Husserl, voir aussi le chapitre « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie ».",
        },
        {
          b: "rem",
          titre: "Naturalisme ou phénoménologie ? Deux réponses à la crise",
          t: "Naturalisme (Quine) : sortir de la crise en s'appuyant sur la science elle-même, pour étudier comment elle est faite ; risque : perdre la norme. Phénoménologie (Husserl) : chercher les fondements hors de la science, dans l'expérience vécue ; risque : retomber dans une philosophie première que la science récuse. Des efforts récents tentent de les rapprocher (Petitot, Varela, Pachoud et Roy, *Naturalizing Phenomenology*, 1999 ; trad. fr. 2002).",
        },
        {
          b: "p",
          t: "Une dernière analogie de Barreau, à prendre comme **suggestion** et non comme acquis : de même que le formalisme voulait réduire les mathématiques à un jeu de symboles, le **physicalisme** (la thèse de Neurath et de Carnap qui réduit les sciences non formelles au langage de la physique) réduit les autres sciences à la physique. Kurt Gödel (1931) a réfuté la prétention formaliste pour l'arithmétique ; Barreau cherche un équivalent contre le physicalisme. Attention : on ne peut pas tirer de l'incomplétude de thèses sur la science en général (voir la mise en garde du chapitre « Les théorèmes d'incomplétude » de la Métathéorie).",
        },
        {
          b: "retenir",
          t: [
            "Le **néo-positivisme** veut fonder la science sur l'observation et la logique ; Carnap tente la reconstruction (1928), qui bute sur les termes dispositionnels.",
            "Quine (1968) en tire la conclusion naturaliste : étudier la science plutôt que la reconstruire ; reproche principal : la perte de la norme.",
            "Le bateau de Neurath dit la science sans socle absolu ; la phénoménologie cherche, au contraire, un fondement dans le monde vécu.",
            "L'analogie du physicalisme et du formalisme est une suggestion, non un théorème.",
          ],
        },
      ],
    },
    {
      id: "rationalisme-empirisme",
      titre: "Rationalisme et empirisme",
      blocs: [
        {
          b: "p",
          t: "Place au tour d'horizon des courants. La typologie qui suit est celle de Bégin (1997) et d'Alters (1997), reprise par Martin Riopel (« Épistémologie et enseignement des sciences », 2005) : **rationalisme, empirisme, positivisme, constructivisme, réalisme**. On la lit sous l'angle de la **méthode scientifique** (comment la science produit-elle son savoir ?), non sous l'angle de l'origine des idées, étudié dans le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » du domaine « Théorie de la connaissance ». Pour chaque courant : définition, implications pour la recherche, figures. Un dernier tableau en cartes les rassemble.",
        },
        {
          b: "h",
          t: "Le rationalisme",
        },
        {
          b: "def",
          titre: "rationalisme (en philosophie des sciences)",
          t: "Courant qui fait de la **raison**, et de la déduction à partir de principes évidents, la source du savoir scientifique : la nature est intelligible parce qu'elle est mathématisable, et une science achevée se présenterait comme un édifice déductif. Associé à l'Europe continentale et dominant au XVIIe siècle (Descartes, Leibniz), il a des ancêtres platoniciens.",
        },
        {
          b: "p",
          t: "Galilée l'exprime dans *L'Essayeur* (*Il Saggiatore*, 1623) : le grand livre de l'Univers est écrit dans la langue des mathématiques, dont les caractères sont les triangles, les cercles et d'autres figures géométriques. Il illustre la **mathématisation de la nature**, thème repris par René Thom (voir le chapitre « Expérimentation, réductionnisme, systèmes et métascience »). Mais Galilée est aussi un expérimentateur (lunes de Jupiter, phases de Vénus) : une étiquette n'enferme pas un savant.",
        },
        {
          b: "p",
          t: "Le rationalisme est peu répandu chez les scientifiques d'aujourd'hui, mais il persiste chez certains théoriciens : le rêve de déduire la physique de quelques principes géométriques ou de symétrie, un édifice scientifique reposant sur quelques évidences pures. Pour le rationaliste, le raisonnement est le cœur de la science, et l'expérience peut être subordonnée.",
        },
        {
          b: "h",
          t: "L'empirisme",
        },
        {
          b: "def",
          titre: "empirisme (en philosophie des sciences)",
          t: "Courant qui fait de l'**observation et de l'expérience** la source et le juge du savoir scientifique. Pour l'empiriste, la déduction n'est qu'une étape provisoire (formuler une hypothèse, résumer des observations) ; le raisonnement sert à imaginer de nouvelles expériences ; la rigueur vient de l'expérience, car la nature n'a pas à rendre de comptes à la raison. Figures : Francis Bacon (*Novum Organum*, 1620), John Locke, George Berkeley, et l'on y range souvent Newton.",
        },
        {
          b: "ex",
          titre: "Newton et la méthode analyse-synthèse",
          t: "Dans la préface des *Principia* (1686-1687), Isaac Newton écrit que tout le fardeau de la philosophie consiste à passer des phénomènes du mouvement aux forces de la nature, puis de ces forces à la démonstration des autres phénomènes. On remonte de l'observation aux forces (**analyse**), puis on redescend des forces à d'autres phénomènes (**synthèse**). L'analyse consiste à décomposer l'observation en éléments plus simples : pour un projectile, séparer la gravité, l'angle de tir et la vitesse initiale avant de les regrouper en un système ; elle est essentielle à toute démarche rationnelle. Les applications sont nombreuses : gravité, forces mécaniques, électrique (Coulomb), identification des éléments en chimie (Lavoisier).",
        },
        {
          b: "piege",
          titre: "Les étiquettes sont discutables",
          t: "Classer Newton comme simple empiriste est contestable : il est aussi un grand mathématicien, qui déduit des conséquences de ses principes, et l'auteur de la formule « *Hypotheses non fingo* » (je ne forge pas d'hypothèses, scolie général de 1713) qui fait le départ entre ce qui se déduit des phénomènes et ce qui est spéculation. De même, ranger Kant parmi les rationalistes est à nuancer : il opère une synthèse critique des deux courants. Les listes qui suivent (Platon, Descartes, Leibniz, Kant d'un côté ; Bacon, Locke, Berkeley, Newton de l'autre) sont des repères, non des verdicts. Écris aussi **Leibniz**, non « Leibnitz ».",
        },
        {
          b: "rem",
          titre: "Induction, abduction, conjecture",
          t: "Pour l'empiriste, le raisonnement qui produit les idées est **créatif** plutôt que rigoureux : on parle d'induction, ou, avec Hervé Barreau (*L'épistémologie*, PUF, « Que sais-je ? »), mieux d'abduction ou de conjecture. La distinction est étudiée au chapitre « Induction, abduction, confirmation et probabilité » ; voir aussi, dans la logique, la section « Déduction, induction, abduction » du chapitre « Raisonner, argumenter, valider ».",
        },
        {
          b: "retenir",
          t: [
            "Le rationalisme met la raison et la déduction au premier plan (mathématisation de la nature) ; l'empirisme met l'observation et l'expérience, le raisonnement servant à imaginer.",
            "Les savants ne sont pas des étiquettes : Galilée et Newton joignent les deux.",
          ],
        },
      ],
    },
    {
      id: "positivisme-conventionnalisme-pragmatisme",
      titre: "Positivisme, conventionnalisme et pragmatisme",
      blocs: [
        {
          b: "def",
          titre: "positivisme",
          t: [
            "Le **positivisme** s'en tient, comme l'empirisme, aux faits d'observation, mais admet le raisonnement : la science relie, par la **mathématisation**, aussi simplement que possible, les données expérimentales. Il prend sa source chez Auguste Comte (1798-1857) et se retrouve chez Ernst Mach (1838-1916), Percy Bridgman (1882-1961, l'**opérationnalisme** de *The Logic of Modern Physics*, 1927 : un concept se définit par les opérations qui le mesurent) et d'autres.",
            "Ne le confonds pas avec le **positivisme logique** de Carnap et du Cercle de Vienne, vu plus haut : il en est l'ancêtre, non le synonyme.",
          ],
        },
        {
          b: "p",
          t: "Comte a construit une philosophie complète. Le *Cours de philosophie positive* (1830-1842) pose la **loi des trois états** : toute connaissance passe par l'état théologique, l'état métaphysique, l'état positif, et la science positive renonce à la recherche des causes premières pour établir des **lois**. Il propose aussi une classification hiérarchique des sciences (mathématiques, astronomie, physique, chimie, biologie, sociologie). Une science ne devient positive, dit un texte de jeunesse (1820), qu'en se fondant exclusivement sur des faits observés dont l'exactitude est reconnue ; mais elle n'est science qu'au moment où une **hypothèse** relie tous les faits de base. Sa devise : « voir pour prévoir ». Jean Alphonse (*Vocabulaire de métaphysique moderne*, 2004) rapproche de ces états une maturation « épistémique » par stades, du « pour moi » au « pour nous », puis à la participation à tout l'Univers, analogue au développement psychique individuel (Piaget) : une comparaison, non une thèse acceptée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Inductivisme rigoureux", t: "John Stuart Mill (1806-1873, *Système de logique*, 1843) codifie des méthodes d'induction (accord, différence, variations concomitantes, résidus) ; Ronald Fisher (1890-1962) leur donne une base statistique. Selon Barreau, aucune logique inductive stricte n'est dépourvue d'une part conventionnelle." },
            { titre: "Le comment, non le pourquoi", t: "Thèse : les théories ne valent que par leur lien aux faits ; la science décrit le **comment** sans rien dire du **pourquoi** (la cause ultime). Sur la question du pourquoi, la science ainsi comprise ne tranche ni pour ni contre une cause première : elle la laisse hors de sa compétence, sans la déclarer vide de sens, ce qui la distingue du positivisme logique." },
            { titre: "Des refus caractéristiques", t: "Selon Feigl, repris par Riopel : rejet des infinitésimaux de Newton comme artifices mathématiques ; du vide entre les atomes (on lui préfère l'éther) ; de l'espace et du temps absolus (Mach : tout se mesure relativement à de la matière). Ces refus relèvent d'un même principe : n'admettre que ce qui est observable." },
          ],
        },
        {
          b: "piege",
          titre: "Des rapprochements à signaler comme contestables",
          t: "Riopel range aussi dans le positivisme Sextus Empiricus (vers 160-210), sceptique pyrrhonien relu pour sa suspension du jugement, et Niels Bohr (1885-1962). Le premier rapprochement est contestable (le scepticisme antique n'est pas un positivisme) ; le second est discuté (voir « Réalisme et instrumentalisme »). Mieux vaut y voir des **affinités** que des filiations.",
        },
        {
          b: "p",
          t: "Défauts qu'on attribue au positivisme : la croyance en une **méthode expérimentale universelle** en étapes, qui garantirait le progrès ; une classification stricte des sciences ; un ordre social universel ; et, déformé, le **scientisme** (la science seule peut répondre à toutes les questions), examiné dans le chapitre « Science et philosophie : querelle, autonomisation, apports ». Selon Riopel, le positivisme survit surtout chez les physiciens quantiques qui relient observations et prédictions par des statistiques (l'interprétation de Copenhague).",
        },
        {
          b: "h",
          t: "Deux variantes : conventionnalisme et pragmatisme",
        },
        {
          b: "cartes",
          items: [
            { titre: "Conventionnalisme (Henri Poincaré, 1854-1912)", t: "Certaines hypothèses ne sont ni des vérités d'expérience ni des évidences a priori, mais des **conventions commodes** (*La science et l'hypothèse*, 1902) : le choix d'une géométrie pour décrire l'espace physique, par exemple. Ce choix est libre sans être arbitraire : l'expérience guide ce qui est le plus commode. Voir le chapitre « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »." },
            { titre: "Pragmatisme (William James, 1842-1910)", t: "Une idée est vraie dans la mesure où elle fonctionne dans l'expérience : James écrit que le vrai est ce qui est avantageux pour la pensée (*Le pragmatisme*, 1907), dans la ligne de la **maxime pragmatique** de Charles S. Peirce (1878, voir le chapitre « Définir, nommer, employer les mots » du domaine « Philosophie du langage »). John Dewey en fait un **instrumentalisme** (voir plus bas)." },
            { titre: "Positivisme logique (Carnap)", t: "Les représentations doivent pouvoir être construites ou reconstruites à partir de l'expérience : ce principe de **construction** fait de Carnap, selon Riopel, un précurseur du constructivisme. Le rattachement est vague : le positivisme logique vise la vérification logique et la réduction du sens (le critère de signification)." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Positivisme : s'en tenir aux faits, les relier par la mathématisation ; la science dit le comment, non le pourquoi.",
            "Il ne se confond ni avec l'empirisme, ni avec le positivisme logique, ni avec le scientisme.",
            "Le conventionnalisme (Poincaré) et le pragmatisme (James) en sont des variantes qui insistent sur la part de convention et sur l'utilité.",
          ],
        },
      ],
    },
    {
      id: "constructivisme",
      titre: "Constructivisme (mathématique et social)",
      blocs: [
        {
          b: "p",
          t: "Le mot « constructivisme » désigne des choses très différentes ; la première règle est de ne pas les confondre. Comme pour « épistémologie », demande-toi toujours de quel constructivisme on parle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Constructivisme mathématique", t: "Une thèse sur ce qui compte comme **preuve** : n'accepter comme vrai que ce que l'on construit en un nombre fini d'étapes à partir d'évidences de l'intuition (Brouwer, intuitionnisme). Il s'oppose au logicisme et au formalisme." },
            { titre: "Constructivisme épistémologique", t: "Une thèse sur la **nature de la connaissance** : la connaissance est une construction du sujet (Jean Piaget, Ernst von Glasersfeld, et Jean-Louis Le Moigne dans *Les épistémologies constructivistes*), qui élabore des modèles viables sans accéder à la réalité en soi." },
            { titre: "Constructivisme social", t: "Une thèse sur la **réalité sociale** et les faits scientifiques : ils sont produits, institutionnalisés et transmis par des pratiques sociales (Berger et Luckmann, 1966)." },
          ],
        },
        {
          b: "h",
          t: "Les trois écoles des fondements des mathématiques",
        },
        {
          b: "p",
          t: "Peut-on fonder toutes les mathématiques sur un système cohérent et complet ? Trois écoles du début du XXe siècle ont répondu. L'école **logiciste** (Frege, Russell) veut fonder les mathématiques sur la logique ; l'école **formaliste** (Hilbert) veut démontrer la consistance des axiomes ; l'école **constructiviste ou intuitionniste** (Luitzen Brouwer, 1881-1966) n'accepte comme vrai que ce que l'on construit. Brouwer est le père de l'intuitionnisme, en opposition au formalisme de Hilbert. Voir, dans la logique, « Prouver, c'est construire » (Logique intuitionniste), « Est-ce encore de la logique ? » (Second ordre et ordre supérieur, sur le logicisme) et « Les théorèmes d'incomplétude » (Métathéorie).",
        },
        {
          b: "rem",
          titre: "Les mathématiques marchent sur deux pieds",
          t: "La conclusion de Barreau (*L'épistémologie*) : aucun système cohérent et complet ne réunit les mathématiques ; il demeure une composante subjective, l'**intuition**. Le premier pas relève de l'intuition, la logique vient ensuite : les mathématiques marchent sur deux pieds, l'intuition et la logique. À distinguer du constructivisme épistémologique de Piaget ou de von Glasersfeld : l'un porte sur les preuves, l'autre sur la nature de la connaissance.",
        },
        {
          b: "h",
          t: "Le constructivisme épistémologique",
        },
        {
          b: "p",
          t: "Pour Riopel, le constructivisme soutient que le sujet est indissociable de la connaissance, et que la science, connaissance comme une autre, **construit** plutôt qu'elle ne révèle une réalité possible. La réalité n'est pas niée, mais elle est inconnaissable : le texte parle d'une réalité « inconnaissable » (non « inexistante »), et la phrase du tableau récapitulatif selon laquelle les modèles « ne nous apprennent rien de la réalité » est plus tranchée que le corps du texte. Trois emplois du terme à distinguer (Astolfi et ses collègues, 1997) : **épistémologique** (une conception de la science), **psychologique** (un modèle de l'activité cognitive du sujet), **didactique** (des procédures d'enseignement centrées sur l'élève).",
        },
        {
          b: "p",
          t: "Cette position fournit un argument contre Popper. Prémisses : (1) il n'y a pas de relation objective, puisque le sujet est indissociable de la connaissance ; (2) toute vérification formelle suppose une relation objective ; conclusion : le critère de Popper (réfutabilité) ne peut s'appliquer strictement. La réponse du réalisme est donnée plus bas. Sur le critère de Popper, voir « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "h",
          t: "Le constructivisme social",
        },
        {
          b: "p",
          t: "En sociologie, Peter Berger et Thomas Luckmann (*La construction sociale de la réalité*, 1966) étudient comment la réalité sociale est créée, institutionnalisée et transformée en tradition. Étendu à la science, le constructivisme social soutient que les faits scientifiques sont fabriqués par les pratiques d'une communauté. Ian Hacking l'examine dans *Entre science et réalité : la construction sociale de quoi ?* (*The Social Construction of What ?*, 1999 ; traduit en français) en demandant, de chaque cas, **quoi** est construit : une idée, un objet, un fait ?",
        },
        {
          b: "p",
          t: "Pierre Bourdieu (*Les usages sociaux de la science*, 1997) rejette l'analyse « idéaliste » des constructivistes : ce sont les **agents sociaux** qui font les faits scientifiques et, pour une part, le **champ scientifique** lui-même, lieu de rapports de force et de concurrence. La science est donc une activité sociale située, sans être une pure construction d'esprit. Le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » poursuit la discussion, avec la sociologie des laboratoires de Latour.",
        },
        {
          b: "retenir",
          t: [
            "Trois constructivismes : mathématique (sur les preuves), épistémologique (sur la connaissance), social (sur la réalité sociale et les faits).",
            "Le constructivisme épistémologique dit la réalité inconnaissable, non inexistante ; il met en cause l'application stricte du critère de Popper.",
            "Bourdieu : les agents font les faits et le champ scientifique, sans pure construction d'esprit.",
          ],
        },
      ],
    },
    {
      id: "realisme-instrumentalisme",
      titre: "Réalisme scientifique et instrumentalisme",
      blocs: [
        {
          b: "def",
          titre: "réalisme scientifique",
          t: [
            "Le **réalisme scientifique** tient les théories pour des descriptions (approximativement) vraies d'un monde qui existe indépendamment d'elles : électrons, champs, atomes existent. Les modèles sont des constructions destinées à prédire des aspects d'une réalité objective indépendante de l'observateur. Il est dominant chez les scientifiques et les philosophes des sciences.",
            "Ne le confonds pas avec le **réalisme des universaux** (la question de savoir si les genres existent réellement, voir le chapitre « Identité, individuation, universaux, parties et touts » du domaine « Métaphysique »).",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse métaphysique", t: "L'existence et la structure de la nature sont **indépendantes** de nos théories." },
            { titre: "Thèse sémantique", t: "Les théories se jugent à leur **adéquation** à la nature : on parle volontiers de théories « fiables » plutôt que « vraies », la science étant en construction, mais celles qui ne le sont pas sont fausses." },
            { titre: "Thèse épistémique", t: "Les sciences donnent en principe un **accès cognitif** à la constitution de la nature. Elle est contestée par la sous-détermination de la théorie par l'expérience (Duhem, 1906 ; Quine, 1951) et se discute à l'aune des grands bonds cognitifs du XXe siècle." },
          ],
        },
        {
          b: "piege",
          titre: "« Empirisme naïf » ?",
          t: "La source principale appelle le réalisme scientifique « empirisme naïf », sans péjoration. C'est une terminologie non standard : en général, l'empirisme naïf désigne autre chose (la croyance que l'on observe les faits sans théorie). Retiens le mot « réalisme » et les trois thèses. Riopel distingue encore le **réalisme naïf** (prendre le modèle pour la réalité) du **réalisme critique** (les théories sont des approximations successives de la réalité), position modérée qui regroupe les autres courants. Aristote en est un ancêtre, a posteriori, parce que ses modèles sont construits à partir d'observations systématiques.",
        },
        {
          b: "def",
          titre: "instrumentalisme",
          t: "Pour l'**instrumentalisme**, les théories sont des outils d'explication, de prévision et de contrôle de l'expérience, non des reflets du réel : électrons et champs sont des idées commodes. On le rattache au pragmatisme de John Dewey et, plus anciennement, à Mach, à Duhem et à Poincaré. Son proche cousin, l'**empirisme constructif** de Bas van Fraassen (*The Scientific Image*, 1980), demande à une théorie d'être « adéquate empiriquement » (juste sur ce qui est observable) sans exiger qu'elle soit vraie de l'inobservable.",
        },
        {
          b: "h",
          t: "Pourquoi la querelle n'est pas oiseuse",
        },
        {
          b: "ex",
          titre: "La chute des corps dans le jardin",
          t: "Une première théorie postule une force attirant les objets dans une direction fixe, indépendante de leur masse. Tant qu'on n'expérimente que dans un jardin avec des objets de même masse, elle prédit avec succès, bien que fausse. Leçon : le succès prédictif sur un champ restreint ne prouve pas la vérité ; l'hypothèse n'est qu'adéquate « jusqu'à présent ». Un instrumentaliste en conclut qu'on n'a pas à aller plus loin ; un réaliste, que l'extension du champ d'expériences la réfutera.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Avec $p$ : « la théorie est vraie » et $q$ : « elle prédit bien ». Ce schéma, l'affirmation du conséquent, est **invalide** : la prédiction réussie n'entraîne pas la vérité. Le réaliste ne soutient pas cette déduction : il soutient une inférence à la meilleure explication (le succès de la science serait un miracle si ses théories étaient fausses, argument de Hilary Putnam, 1975), étudiée au chapitre « Induction, abduction, confirmation et probabilité ». L'objection de l'induction pessimiste se trouve au chapitre « Faillibilisme et histoire des réfutations ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dalton et les atomes", t: "John Dalton (1766-1844) fonde l'atomisme chimique. Les empiristes jugent que les atomes, nécessaires à l'explication, existent ; les positivistes refusent une entité non directement observable : les modèles sont des outils utiles pour expliquer (le « pourquoi ») les expériences (le « comment »). Les arguments décisifs viendront plus tard : les travaux de Jean Perrin sur le mouvement brownien (autour de 1908), le noyau de Rutherford (1911) et le modèle de Bohr (1913) ont fait reculer le refus positiviste." },
            { titre: "La lumière : deux modèles", t: "Newton (modèle corpusculaire) contre Huygens, puis Young et Fresnel (modèle ondulatoire) : plusieurs modèles contradictoires peuvent rendre compte des mêmes observations. C'est la **sous-détermination**, que l'instrumentaliste accepte : si les modèles n'ont qu'une valeur pratique, des modèles incompatibles peuvent coexister avec une égale efficacité." },
            { titre: "L'éther", t: "L'expérience de Michelson (1887) puis la relativité restreinte d'Einstein (1905) ont rendu l'éther inutile : une entité inobservable, longtemps admise, a pu être abandonnée. Ces épisodes ont pesé en faveur du réalisme, qui admet des entités théoriques sujettes à révision." },
          ],
        },
        {
          b: "p",
          t: "Reste l'argument de Popper pour le réalisme lui-même (*Conjectures et réfutations*). Nous inventons nos théories : elles ne nous sont pas imposées. Mais une théorie testable interdit certains événements, donc affirme quelque chose sur le monde ; et quand elle entre en conflit avec le réel, ce conflit nous apprend qu'une réalité existe, qui nous rappelle que nous pouvons nous tromper. Popper concède ainsi quelque chose aux idéalistes (l'origine des théories est humaine) mais conclut que les réalistes ont raison : c'est la **réfutation**, non la confirmation, qui manifeste la résistance du réel. L'asymétrie entre vérifier et réfuter est exposée dans « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection : le réel connu et le réel", t: "La science ne traite, à chaque époque, que de la portion du réel qu'elle s'est appropriée ; elle ne parle donc que de réel *connu*, non d'un réel extérieur : le réalisme distinguerait mal « réel » et « réel connu ». Réponse réaliste : la découverte prouve que le réel préexistait. Une théorie est juste ou fausse indépendamment de la date de sa formulation ou des instruments disponibles." },
            { titre: "Bouveresse : une objection croisée", t: "Jacques Bouveresse (1996) remarque que réalistes et antiréalistes n'ont ni les uns ni les autres d'idée précise de ce que seraient des faits qui les départageraient. L'antiréaliste croit savoir ce que devraient être les faits pour que le réalisme soit juste et montre que les faits réels sont autres ; le réaliste lui reproche de contester des faits évidents. Il manque une définition précise de « fait »." },
          ],
        },
        {
          b: "h",
          t: "Duhem, la logique et l'unité de la science",
        },
        {
          b: "p",
          t: "Pierre Duhem (*La théorie physique, son objet, sa structure*, 1906) est l'anti-réaliste classique : le but de la science est de classer et de prévoir les phénomènes, non de décrire une réalité inaccessible. Des théories incompatibles peuvent prévoir aussi bien ; les lois du mouvement apparent du Soleil sont toutes acceptables, aucune n'est « vraie à l'exclusion des autres » ; toute loi physique est approchée, donc ni vraie ni fausse pour le strict logicien. Poincaré (*Électricité et optique*, 1890) avait déjà dit que deux théories contradictoires peuvent être des instruments utiles pourvu qu'on ne les mêle pas. De là : la science peut accepter plusieurs théories contradictoires, et la logique n'impose pas l'unité.",
        },
        {
          b: "p",
          t: "Pour Duhem, la logique n'impose que deux exigences : la **cohérence interne** de chaque théorie (hypothèse non contradictoire, hypothèses non contradictoires entre elles) et la non-confusion des procédés de classification. L'aspiration à l'unité de la science relève d'un « sentiment inné », non du logique. Kant y voit au contraire une tendance de la raison pure vers l'inconditionné (*Critique de la raison pure*, dialectique transcendantale). Panis lui reproche de confondre la non-contradiction externe (entre théories sur un même objet) et l'unification.",
        },
        {
          b: "p",
          t: "Réponse de Panis aux anti-réalistes, en trois temps : (1) il n'y a pas de **validité** pour une théorie efficace mais contradictoire avec d'autres admises sur le même objet (les scientifiques n'ont pas renoncé à ce principe : le phlogistique a été écarté, la coexistence de la mécanique quantique et de la relativité générale est jugée problématique) ; (2) le principe n'exige pourtant que la compatibilité, non l'**unification** : il tolère la juxtaposition de théories sans lien (la mécanique quantique et la dérive des continents) ; (3) il rejette un monde où une chose est et n'est pas, non un monde morcelé.",
        },
        {
          b: "p",
          t: "Objection de Lakatos (*Histoire et méthodologie des sciences*) : si le sujet d'une proposition reste « non interprété », plusieurs propositions contradictoires peuvent être également valides (exemple du spin). Réponse de Panis : le sujet change selon l'interprétation ; ce ne sont plus A et non-A mais A, B, C, éventuellement compatibles, car dire « non-A » d'un sujet autre n'est pas contredire A. On reconnaît la réserve d'Aristote, « sous le même rapport » (voir « La contradiction » dans la logique du manṭiq, qui en détaille les huit unités). Je n'engage pas ici le terme technique de « propositions prosleptiques » que la source attribue à Théophraste : il demande une vérification.",
        },
        {
          b: "h",
          t: "Le cas de la physique quantique : décrire ou prédire ?",
        },
        {
          b: "p",
          t: "La physique quantique prétend-elle décrire la réalité en soi ou seulement prédire des mesures ? Selon la prétention retenue, on ne la critique pas de la même façon : lui reprocher son silence sur la réalité en soi n'a de sens que si elle prétend la décrire. Le débat Bohr-Einstein (congrès Solvay de 1927 ; article d'Einstein, Podolsky et Rosen, 1935) l'oppose. Si la théorie ne satisfait pas aux exigences d'une théorie, elle ne serait que l'approximation d'une théorie à venir.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Einstein", t: "Planck (1858-1947) et Einstein (1879-1955) sont rangés parmi les réalistes. Einstein refuse l'indéterminisme fondamental (« Dieu ne joue pas aux dés », lettre à Born, 1926) : il attend une théorie plus complète." },
            { titre: "Bohr", t: "Niels Bohr soutient que l'incertitude, toujours mesurée, est une propriété intrinsèque. Riopel le classe ici parmi les positivistes ; c'est trop dire. L'opposition est plutôt entre une interprétation réaliste et déterministe et l'**interprétation de Copenhague**. Bohr n'est pas à proprement parler positiviste." },
            { titre: "Esfeld et Everett", t: "Michael Esfeld soutient que la philosophie est « vassale » de l'état de la science en cours et doit éviter les engagements ontologiques douteux, comme une infinité de branches parallèles de l'univers (interprétation d'Everett)." },
          ],
        },
        {
          b: "h",
          t: "Ce que le réalisme peut affirmer, et ce qu'il tire de la physique",
        },
        {
          b: "p",
          t: "Face au constructivisme, le réalisme admet que le savoir est hautement construit, mais soutient qu'il existe un **mécanisme de sélection** des connaissances : la confrontation prédictive avec la réalité, qui réagit de manière cohérente quel que soit le modèle choisi. D'où l'application rigoureuse du critère de Popper, qu'on a vu contesté plus haut. Objection possible : les phénomènes dépendent du modèle (la charge théorique de l'observation, voir le chapitre « Faillibilisme et histoire des réfutations »). Prudemment, un réalisme minimal ne dit pas que les sciences se rapprochent de la réalité, mais que leur **précision prédictive** augmente ; le réalisme de Putnam soutient davantage.",
        },
        {
          b: "p",
          t: "Si l'on est réaliste, une conséquence suit : l'**identité de l'explication et de la prédiction**. Les lois vraies ne changent pas entre la découverte et la répétition, donc expliquer par des lois, c'est savoir prédire (thèse de symétrie de Carl Hempel et Paul Oppenheim, 1948). Objection classique : expliquer un événement passé n'implique pas toujours de pouvoir le prédire, comme dans la théorie de l'évolution (Michael Scriven, 1959). Un réaliste n'a donc pas à tenir pour acceptable une théorie qui explique sans pouvoir prédire, à ceci près que cette position est discutée.",
        },
        {
          b: "rem",
          titre: "Pourquoi la physique occupe une place à part",
          t: "Les théories de la physique fondamentale sont universelles depuis Newton, tantôt déterministes, tantôt probabilistes ; celles des sciences spéciales ne le sont pas et dépendent de la physique fondamentale. On y attache des principes de complétude causale (tout effet physique a une cause physique), nomologique (les lois couvrent tout) et explicative, qui ne valent pas pour les sciences spéciales. Ils nourrissent le débat sur la causalité mentale (voir le domaine « Philosophie de l'esprit »).",
        },
        {
          b: "rem",
          titre: "Le réalisme et l'idée de création",
          t: "L'idée que le monde a un sens, une intelligibilité, que la science découvre, est historiquement liée à la pensée d'un monde créé (donc signifiant), sans s'y réduire : le réalisme scientifique n'exige pas que le monde ait été créé par Dieu. Un argument d'utilité (si le monde n'avait pas de sens, pourquoi l'étudier ?) est faible : il confond sens et intelligibilité. L'astronomie médiévale en fournit un exemple : des savants de l'islam ont cherché à donner aux modèles de Ptolémée une réalité physique, contre une astronomie qui se contentait de « sauver les phénomènes » (voir « Paradigmes, incommensurabilité et choix des théories »). La querelle du réalisme et de l'instrumentalisme traverse donc aussi la tradition islamique, sans y être tranchée d'avance par la croyance en la création.",
        },
        {
          b: "retenir",
          t: [
            "Réalisme : trois thèses (métaphysique, sémantique, épistémique) ; instrumentalisme : les théories sont des outils ; empirisme constructif : adéquation empirique suffit.",
            "Prédire n'est pas prouver la vérité : l'affirmation du conséquent est invalide ; le réaliste s'appuie sur une inférence à la meilleure explication, non sur une déduction.",
            "Le principe de non-contradiction exige la compatibilité des théories, non leur unification (réponse de Panis à Duhem).",
            "Le débat Bohr-Einstein est surtout celui de deux interprétations ; l'étiquette « positiviste » pour Bohr est discutable.",
          ],
        },
      ],
    },
    {
      id: "razi-methodes",
      titre: "Les méthodes des disciplines dans la tradition islamique (géomètres, médecins)",
      blocs: [
        {
          b: "p",
          t: "La tradition islamique a aussi réfléchi à la valeur des méthodes de chaque discipline. Fakhr al-Dīn al-Rāzī (m. 606/1210), l'un des plus grands théologiens ashʿarites, en rapporte une version dans le *Muḥaṣṣal* et le *Maḥṣūl* : celle des **géomètres** (*muhandisūn*). Le contexte est celui d'un scepticisme métaphysique modéré, que l'étude d'Ayman Shihadeh sur la métaéthique de Rāzī met en lumière (voir le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » du domaine « Théorie de la connaissance »).",
        },
        {
          b: "def",
          titre: "les géomètres (muhandisūn)",
          t: "Ce groupe n'accepte le raisonnement discursif (*istidlāl*) qu'en arithmétique et en géométrie, et non en métaphysique, où le but ne peut être que la **croyance probable** (*ẓann*), non la certitude (*yaqīn*). La thèse apparaît dans le *Muḥaṣṣal* (p. 122) et le *Maḥṣūl* (I/1, 207 ; I/2, 444).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Philopon", t: "Jean Philopon (VIe siècle), commentateur d'Aristote, enregistre un point de vue semblable de certains mathématiciens." },
            { titre: "Mathématiciens et mutakallimūn", t: "Al-Jāḥiẓ rapporte un débat ancien : les arithméticiens et géomètres disent que la voie du *kalām* repose sur l'opinion, la conjecture, les approximations et les illusions, alors que la vraie science est naturelle, immédiate, exempte d'interprétations inexactes et d'équivoques." },
            { titre: "Ptolémée", t: "Dans l'*Almageste* (I, 1), Ptolémée (m. vers 168) distingue trois parties de la philosophie théorique : théologie, physique, mathématiques. Les deux premières relèvent plus de la conjecture que de la connaissance, la théologie à cause de son invisibilité, la physique à cause de l'instabilité de la matière : les philosophes n'ont aucun espoir de s'accorder. Seules les mathématiques donnent une connaissance sûre, si on les aborde avec rigueur." },
            { titre: "Quṭb al-Dīn al-Shīrāzī", t: "Cet astronome (m. 710/1311) répète que l'astronomie est la plus noble des sciences et que ses démonstrations sont sûres, car fondées sur le nombre et la géométrie, contrairement à celles de la physique et de la théologie (d'après Ragep)." },
          ],
        },
        {
          b: "p",
          t: "Cette ligne de pensée, scepticisme métaphysique appuyé sur le contraste avec la certitude mathématique, a eu, d'après Shihadeh, une influence directe sur Rāzī. Il en tire, dans le *Mulakhkhaṣ* et les *Maṭālib*, que les prémisses des philosophes n'ont pas la certitude qu'ils leur prêtent, et se réclame d'Aristote et de « philosophes éminents » pour dire qu'en théologie on ne peut atteindre que la croyance la plus plausible. Ne confonds pas ce Rāzī, théologien, avec le médecin Abū Bakr al-Rāzī (Rhazès).",
        },
        {
          b: "rem",
          titre: "Les impossibilités démontrées",
          t: "Certaines impossibilités mathématiques sont démontrées (la construction à la règle et au compas de l'heptagone régulier, par Gauss puis Wantzel) : ce n'est pas un défaut de la raison, contrairement à la lecture sceptique de Rāzī pour la métaphysique. Le détail est dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ».",
        },
        {
          b: "h",
          t: "Le parallèle des médecins",
        },
        {
          b: "p",
          t: "Un scepticisme métaphysique similaire existait chez les médecins, qui trouvaient la certitude dans l'**empirisme** à l'exclusion de la spéculation métaphysique. Abū Ḥayyān al-Tawḥīdī (*al-Imtāʿ wa-l-muʾānasa*, I, 38) rapporte l'aversion des médecins et des mathématiciens pour la métaphysique. Galien (*De placitis Hippocratis et Platonis*) note que les désaccords des médecins se résolvent par l'épreuve empirique, ceux des philosophes ne le font pas. Rāzī a pu y être influencé : aucune preuve ne l'établit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les désaccords des médecins se tranchent par l'**épreuve empirique**.",
            "Ceux de la philosophie sur l'univers (éternité du monde, vide extérieur, mondes innombrables) ne le peuvent pas.",
            "Donc ces derniers restent **insolubles**.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Les théologiens (*mutakallimūn*) qui prétendent établir par des démonstrations rationnelles certaines des questions comme la création du monde (voir le chapitre « Création du monde : ḥudūth et qidam » du domaine « Philosophie de la nature ») rencontrent ici une **objection sérieuse** de leurs contemporains savants : ces questions ne se laissent pas trancher comme une question de géométrie, ni comme un désaccord médical par l'expérience. Rāzī la prend au sérieux, puisqu'il en fait l'une de ses sources de scepticisme modéré. L'objection ne ruine pas la théologie ; elle oblige à dire de quelle sorte d'assentiment, certitude (*yaqīn*) ou conviction probable (*ẓann*), chaque preuve est capable, et c'est une question que le site reprend dans le domaine « Théorie de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Les géomètres : raisonnement discursif seulement en arithmétique et en géométrie ; en métaphysique, croyance probable (Ptolémée, Philopon, al-Jāḥiẓ, al-Shīrāzī).",
            "Les médecins : empirisme certain, spéculation métaphysique exclue (Galien, al-Tawḥīdī).",
            "Pour la théologie : une objection sérieuse, qui oblige à distinguer *yaqīn* et *ẓann*.",
          ],
        },
      ],
    },
    {
      id: "convergences-limites",
      titre: "Convergences et limites de la classification",
      blocs: [
        {
          b: "p",
          t: "Dernier temps : prendre du recul sur la typologie. Plan en trois temps pour une synthèse : une définition, une typologie des courants, les limites de la typologie.",
        },
        {
          b: "p",
          t: "**Une convergence historique.** Le positivisme se lit comme une synthèse du rationalisme (XVIIe siècle) et de l'empirisme (XVIIIe) : il garde l'observation et admet le raisonnement. Constructivisme et réalisme (XXe siècle) réagissent à la naïveté méthodologique du positivisme ; dans leurs versions modérées, ils se rejoignent : ils insistent sur le caractère construit des modèles **et** reconnaissent une réalité indépendante. Le désaccord résiduel porte sur ce que la clef nous apprend de la serrure : le modèle qui marche renseigne-t-il sur la réalité ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rationalisme (XVIIe siècle)", t: "La raison et la déduction. Figures : Platon, Descartes, Leibniz, Kant (à nuancer)." },
            { titre: "Empirisme (XVIIIe siècle)", t: "L'observation et l'expérience. Figures : Bacon, Locke, Berkeley, Newton (à nuancer)." },
            { titre: "Positivisme (XIXe siècle)", t: "Les faits observés reliés par la mathématisation. Figures : Comte, Mill, Mach, Bridgman, Carnap ; Sextus Empiricus et Bohr sont des rapprochements contestés." },
            { titre: "Constructivisme (XXe siècle)", t: "Le savoir comme construction du sujet. Figures : Brouwer, Piaget, von Glasersfeld ; Héraclite et Protagoras sont, selon Riopel, de lointains ancêtres, rapprochement discutable." },
            { titre: "Réalisme (XXe siècle)", t: "Des modèles qui approchent une réalité indépendante. Figures : Aristote (ancêtre), Planck, Einstein, Russell (1872-1970) et, parmi les philosophes du sens commun, Thomas Reid (1710-1796)." },
          ],
        },
        {
          b: "p",
          t: "Quelques corrections aux tableaux de la littérature : Comte est né en 1798 (non 1718) ; Newton est mort en 1727 ; on écrit Leibniz, non « Leibnitz ». Le positionnement des auteurs varie selon les listes ; les classements sont des outils, non des vérités.",
        },
        {
          b: "h",
          t: "Trois limites de la classification",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Les mots n'ont pas toujours le même sens", t: "Astolfi et ses collègues (1997) définissent le « rationalisme appliqué » de Bachelard comme un compromis entre l'idéalisme (le savoir naît du seul travail de l'esprit) et l'empirisme (l'accumulation des faits). Leur « idéalisme » correspond au « rationalisme » de Riopel, et leur « rationalisme » à son « réalisme » : vérifie toujours la définition qu'un auteur donne de ses étiquettes." },
            { titre: "2. Un savant n'appartient pas à un seul courant", t: "Alters (1997) : la conception de la science varie selon le sujet. Un même physicien peut être positiviste devant la physique quantique et rationaliste pour la courbure de l'espace-temps ; Newton est empiriste et réaliste. La classification décrit des **tendances**, non des étiquettes individuelles." },
            { titre: "3. La conception des enseignants est mal définie", t: "Gallagher (1991) : les professeurs présentent plusieurs théories sans engagement épistémologique net, et leur influence sur l'enseignement est difficile à mesurer." },
          ],
        },
        {
          b: "h",
          t: "Ce que chaque courant change à l'enseignement des sciences",
        },
        {
          b: "p",
          t: "L'intérêt de la typologie, selon Riopel, est de relier la conception de la science d'un enseignant à sa façon d'enseigner. Voici les cinq portraits ; un cours devient, selon le courant, une suite de raisonnements, d'expériences, de modèles, etc. (voir aussi « Crise scientifique, formation philosophique et enseignement des sciences »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Professeur rationaliste", t: "Insiste sur le raisonnement, voire élimine l'expérimentation : le cours est une suite de raisonnements analytiques à comprendre, reproduire, maîtriser." },
            { titre: "Professeur empiriste", t: "Fait expérimenter les élèves pour mettre en évidence des lois approximatives ou vérifier des hypothèses ; la déduction rigoureuse est jugée non essentielle : le cours est une suite d'expériences cruciales." },
            { titre: "Professeur positiviste", t: "Tient l'expérimentation et le raisonnement pour complémentaires ; analyse statistique des mesures pour obtenir un modèle aussi simple que possible ; le cours relie des expériences par un raisonnement inductif rigoureux." },
            { titre: "Professeur constructiviste", t: "Insiste sur le caractère arbitraire ou subjectif des modèles, encourage l'élève à construire ses connaissances ; l'expérience ne vérifie que la cohérence interne de la construction ; le cours est une suite de modèles reconnus par la communauté que l'élève comprend, construit, maîtrise." },
            { titre: "Professeur réaliste", t: "Donne des rôles complémentaires à l'induction, à la déduction et à l'expérimentation ; distingue les modèles (produits des scientifiques) de la réalité indépendante ; souligne la composante subjective et créative des théories : le cours est une suite d'expériences, de raisonnements et de modèles pour prédire le monde." },
          ],
        },
        {
          b: "p",
          t: "Conclusion : cinq courants, un portrait cohérent des préférences pédagogiques, et un souhait : que scientifiques, philosophes et enseignants s'entendent sur une conception de l'activité scientifique et que les élèves reçoivent une vision unifiée de la science. C'est exactement ce que cherche, pour ce site, le chapitre de départ du domaine.",
        },
        {
          b: "h",
          t: "Repères d'auteurs et lectures",
        },
        {
          b: "p",
          t: "Quelques auteurs que les chapitres suivants croiseront, avec l'idée qui les fait connaître : Carl Hempel (1905-1997), le modèle déductif-nomologique de l'explication ; Alexandre Koyré (1892-1964), l'histoire des sciences et les *Études galiléennes* ; Jean Cavaillès (1903-1944), une philosophie du concept en mathématiques ; Mario Bunge (1919-2020), la philosophie scientifique ; Larry Laudan, la science comme activité de résolution de problèmes ; Ferdinand Gonseth (1890-1975), la méthode d'ouverture ; Gilles-Gaston Granger, la science et les sciences ; Dominique Lecourt, l'histoire et la philosophie des sciences ; Ian Hacking (1936-2023), la construction sociale ; Bruno Latour (1947-2022), la sociologie des laboratoires. Les notions de fait et valeur, de preuve scientifique, de neutralité axiologique, de scientisme et de scientificité reviennent dans les chapitres consacrés aux sciences sociales et à la querelle science-philosophie.",
        },
        {
          b: "liste",
          items: [
            "Karl Popper, *Logik der Forschung* (1934 ; trad. française *La logique de la découverte scientifique*, 1973) et *Conjectures et réfutations* (1963 ; trad. 1985).",
            "Thomas Kuhn, *La structure des révolutions scientifiques* (1962 ; trad. 1972).",
            "Galilée, *L'Essayeur* (1623) et *Dialogue sur les deux grands systèmes du monde* (1632) ; Newton, *Principia* (1687).",
            "Gilles-Gaston Granger, *La science et les sciences* (1995) ; Hervé Barreau, *L'épistémologie* (PUF, « Que sais-je ? ») et *Épistémologie et phénoménologie de la vie* (2007).",
            "*Précis de philosophie des sciences* (Barberousse, Bonnay et Cozic, 2011) ; Dominique Lecourt (dir.), *Dictionnaire d'histoire et philosophie des sciences* (PUF) ; William Newton-Smith (dir.), *A Companion to the Philosophy of Science* ; Losee ; Rosenberg ; Papineau.",
            "Rudolf Carnap, *Les fondements philosophiques de la physique* ; Bas van Fraassen, *The Scientific Image* (1980) ; Ernest Nagel, *The Structure of Science* (1961) ; Ian Hacking, *Entre science et réalité*.",
            "Quine, *Relativité de l'ontologie et autres essais* (Aubier, 1977) ; Husserl, *L'origine de la géométrie* (PUF, 1962) ; Jonas, *Le phénomène de la vie* ; Petitot, Varela, Pachoud et Roy (dir.), *Naturalizing Phenomenology* (1999 ; trad. 2002) ; Ricœur, *À l'école de la phénoménologie* (Vrin, 1998).",
            "Jean-Louis Le Moigne, *Les épistémologies constructivistes* ; Thérèse Kremer-Marietti, *Le positivisme* ; Jean Largeault, *L'intuitionnisme* ; Jean-Pierre Jarroson, *Invitation à la philosophie des sciences*.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["mot", "discipline"], type: "qcm",
      question: "En français, « épistémologie » désigne habituellement :",
      options: [
        o("La théorie de la connaissance en général", "C'est le sens anglais d'*epistemology*, pas l'usage français dominant.", false),
        o("La réflexion critique sur les sciences", "C'est l'usage français courant : étude critique des principes, méthodes et résultats des sciences.", true),
        o("L'histoire de la philosophie", "Rien à voir : l'épistémologie porte sur les sciences, non sur l'histoire des doctrines.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["mot"], type: "vraifaux",
      affirmation: "En anglais, *epistemology* désigne la philosophie des sciences.",
      juste: false,
      pourquoi: "En anglais, *epistemology* est la théorie de la connaissance ; la réflexion sur la science s'appelle *philosophy of science*. C'est un faux ami.",
    },
    {
      id: "e3", niveau: 1, notions: ["mot"], type: "qcm",
      question: "De quels mots grecs vient « épistémologie » ?",
      options: [
        o("*Epistēmē* (savoir) et *logos* (discours)", "C'est l'étymologie : discours sur le savoir rigoureux, la science.", true),
        o("*Doxa* (opinion) et *logos*", "Ce serait une « doxologie » ; la *doxa* est justement ce qu'oppose la science à l'opinion.", false),
        o("*Technē* (art) et *logos*", "Cela donne « technologie », l'étude des techniques.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["perimetre"], type: "vraifaux",
      affirmation: "L'épistémologie régionale s'oppose nécessairement à l'épistémologie générale.",
      juste: false,
      pourquoi: "Elles sont complémentaires en principe : la générale étudie la science en général, la régionale une discipline. Seuls des régionalistes radicaux les opposent.",
    },
    {
      id: "e5", niveau: 1, notions: ["science"], type: "qcm",
      question: "Dans « la science du boulanger », le mot « science » est pris au sens de :",
      options: [
        o("Savoir en général, synonyme de connaissance", "C'est le sens très large (« la science des Anciens »), non celui de la compétence pratique.", false),
        o("Savoir-faire", "La compétence que procurent les connaissances : c'est le deuxième sens.", true),
        o("Ensemble de connaissances d'objet et de méthode déterminés, vérifiables", "C'est le sens moderne (la physique, la biologie), pas celui d'un métier.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["parmenide"], type: "vraifaux",
      affirmation: "Pour Sachot, la *doxa* de Parménide est indifférente à la vérité.",
      juste: false,
      pourquoi: "Non : la *doxa* est une opinion qui respecte les règles de la pensée vraie ; elle est valable tant qu'une autre, jugée plus adéquate, ne la remplace pas. C'est une théorie, révisable.",
    },
    {
      id: "e7", niveau: 1, notions: ["neopositivisme"], type: "nombre",
      question: "En quelle année Carnap publie-t-il *Der logische Aufbau der Welt* ?",
      reponse: 1928,
      pourquoi: "L'ouvrage, « La construction logique du monde », paraît en 1928 : c'est le grand programme de reconstruction rationnelle de la science.",
    },
    {
      id: "e8", niveau: 1, notions: ["positivisme"], type: "qcm",
      question: "Qui est le fondateur du positivisme ?",
      options: [
        o("Auguste Comte", "Auteur du *Cours de philosophie positive* (1830-1842), il en est le fondateur.", true),
        o("Rudolf Carnap", "Il est la figure du positivisme **logique** du XXe siècle, qui prolonge Comte sans être le fondateur.", false),
        o("Karl Popper", "Il critique le positivisme logique ; ce n'est pas son fondateur.", false),
      ],
    },
    {
      id: "e9", niveau: 1, notions: ["realisme-instrumentalisme"], type: "vraifaux",
      affirmation: "Une théorie qui prédit bien est nécessairement vraie.",
      juste: false,
      pourquoi: "Une théorie fausse peut prédire correctement sur un domaine restreint (la chute des corps dans le jardin) : le succès prédictif ne prouve pas la vérité.",
    },
    {
      id: "e10", niveau: 2, notions: ["discipline"], type: "qcm",
      question: "Quels sont les deux caractères de l'épistémologie au sens français ?",
      options: [
        o("Elle est réflexive et critique", "Réflexive : elle fait retour sur les sciences et vient après elles. Critique : elle juge leur bien-fondé et leur portée.", true),
        o("Elle est expérimentale et prédictive", "Ce sont des traits des sciences de la nature, non de l'épistémologie.", false),
        o("Elle est descriptive et neutre", "C'est plutôt le cas de l'histoire ou de la sociologie des sciences ; l'épistémologie évalue.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["perimetre"], type: "qcm",
      question: "Laquelle de ces questions relève de l'épistémologie **générale** ?",
      options: [
        o("Quels critères distinguent une science d'une pseudo-science ?", "C'est la question de la démarcation, qui porte sur la science en général.", true),
        o("Comment la biologie évolutive teste-t-elle ses hypothèses ?", "Elle porte sur une discipline particulière : c'est de l'épistémologie régionale.", false),
        o("Quel est le statut de la mesure en physique des particules ?", "Là encore, une discipline précise : régionale.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["science"], type: "vraifaux",
      affirmation: "Une définition de la science par une liste de traits permet de décider sans ambiguïté si une discipline est une science.",
      juste: false,
      pourquoi: "Une définition par traits ne fournit presque jamais de conditions nécessaires et suffisantes qui trancheraient tous les cas ; on peut appeler « science » un savoir tenu pour vrai et fondé mais pas pour universel.",
    },
    {
      id: "e13", niveau: 2, notions: ["rationalisme-empirisme"], type: "qcm",
      question: "La formule de Galilée selon laquelle le grand livre de l'Univers est écrit dans la langue des mathématiques illustre surtout :",
      options: [
        o("La mathématisation de la nature, thème rationaliste", "Galilée voit dans la géométrie la clé de la nature ; il fut cependant aussi expérimentateur.", true),
        o("Le refus de toute expérience", "Faux : Galilée a observé les lunes de Jupiter et les phases de Vénus.", false),
        o("Les canons de l'induction de Mill", "Mill vient plus de deux siècles après et traite d'induction, non de mathématisation.", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["naturalisation"], type: "nombre",
      question: "En quelle année Quine prononce-t-il « Epistemology Naturalized » à Vienne ?",
      reponse: 1968,
      pourquoi: "Le texte est présenté au 14e Congrès international de philosophie en septembre 1968, puis publié en 1969.",
    },
    {
      id: "e15", niveau: 2, notions: ["constructivisme"], type: "qcm",
      question: "Le constructivisme de Brouwer porte sur :",
      options: [
        o("Ce qui compte comme preuve en mathématiques", "Il n'accepte comme vrai que ce que l'on construit en un nombre fini d'étapes : c'est un constructivisme mathématique.", true),
        o("La façon dont l'enfant construit ses connaissances", "C'est le constructivisme psychologique de Piaget.", false),
        o("La production sociale des faits scientifiques", "C'est le constructivisme social (Berger et Luckmann, Bourdieu).", false),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["realisme-instrumentalisme"], type: "vraifaux",
      affirmation: "Le réalisme scientifique exige que le monde ait été créé par Dieu.",
      juste: false,
      pourquoi: "Il en dérive historiquement chez certains auteurs, mais ne s'y réduit pas : on peut être réaliste sans croire en un monde créé.",
    },
    {
      id: "e17", niveau: 2, notions: ["razi"], type: "qcm",
      question: "Selon Ptolémée (*Almageste*, I, 1), quelle division de la philosophie théorique donne une connaissance sûre ?",
      options: [
        o("Les mathématiques", "Seules les mathématiques donnent une connaissance sûre, à condition de les aborder avec rigueur.", true),
        o("La théologie", "Elle est, selon lui, plutôt conjecture à cause de son invisibilité.", false),
        o("La physique", "Elle est plutôt conjecture à cause de l'instabilité de la matière.", false),
      ],
    },
    {
      id: "e18", niveau: 2, notions: ["naturalisation"], type: "vraifaux",
      affirmation: "Pour Husserl, la réduction phénoménologique consiste à ramener les énoncés à des observations.",
      juste: false,
      pourquoi: "C'est une mise entre parenthèses de la thèse naturelle du monde, pour décrire comment il apparaît à la conscience, non un retour à l'observation.",
    },
    {
      id: "e19", niveau: 3, notions: ["objet"], type: "qcm",
      question: "Que montre l'exemple de la télépathie ?",
      options: [
        o("La frontière entre domaines scientifiques est fixée par les sciences elles-mêmes", "Aucun physicien ne cherche à l'expliquer ; ceux qui l'admettent la renvoient à la psychologie : les sciences jugent de qui relève un phénomène.", true),
        o("Que le phénomène n'existe pas", "Le jugement de la communauté n'est pas une preuve d'inexistence.", false),
        o("Que la physique explique tous les phénomènes", "Au contraire, ici elle refuse de s'en occuper.", false),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["objet"], type: "qcm",
      question: "Dans l'exemple d'une chute par la fenêtre, quel regard est celui de la sociologie de Durkheim ?",
      options: [
        o("Un fait social, qu'on explique par des variations de taux selon les sociétés", "Durkheim (*Le Suicide*, 1897) traite les taux de suicide comme des faits sociaux.", true),
        o("La chute d'un corps soumis à la pesanteur", "C'est le regard de la physique.", false),
        o("Un acte dont le statut est fixé par la loi religieuse", "C'est celui de la théologie morale.", false),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["neopositivisme"], type: "qcm",
      question: "Pourquoi « x est soluble =déf. si x est plongé dans l'eau, alors x se dissout », lue comme implication matérielle, échoue-t-elle ?",
      options: [
        o("Elle est vraie de tout objet jamais plongé dans l'eau", "L'antécédent étant faux, le conditionnel matériel est vrai : tout objet jamais plongé serait soluble.", true),
        o("Elle est fausse de tout objet soluble", "Pour un objet soluble plongé dans l'eau, elle est vraie.", false),
        o("Elle ne contient aucune condition", "Elle en contient une : l'immersion.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["science"], type: "formaliser",
      phrase: "Une théorie est scientifique seulement si elle est cohérente et confrontée aux faits.",
      dictionnaire: { p: "La théorie est scientifique", q: "La théorie est cohérente", r: "La théorie est confrontée aux faits" },
      attendue: "p → (q ∧ r)",
    },
    {
      id: "e23", niveau: 3, notions: ["science"], type: "validite",
      consigne: "« Si la cohérence interne suffisait à faire d'un système une science (p), tout récit cohérent serait scientifique (q). Or un récit cohérent n'est pas scientifique (¬q). Donc la cohérence ne suffit pas (¬p). » Cet argument est-il valide ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      explication: "C'est un modus tollens, valide. La discussion porte sur la vérité de la prémisse ¬q, non sur la forme.",
    },
    {
      id: "e24", niveau: 3, notions: ["realisme-instrumentalisme"], type: "qcm",
      question: "Quelle thèse du réalisme affirme que les théories se jugent à leur adéquation à la nature ?",
      options: [
        o("La thèse sémantique", "Les théories sont « fiables » si elles sont adéquates à la nature ; sinon, fausses.", true),
        o("La thèse métaphysique", "Elle dit que la nature existe indépendamment de nos théories.", false),
        o("La thèse épistémique", "Elle dit que les sciences donnent accès à la constitution de la nature.", false),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["razi"], type: "qcm",
      question: "Selon Galien (*De placitis Hippocratis et Platonis*), quels désaccords ne se tranchent pas par l'épreuve empirique ?",
      options: [
        o("Ceux des philosophes sur l'univers (éternité du monde, vide extérieur, mondes innombrables)", "Ils ne se résolvent pas par un test, d'où leur caractère insoluble.", true),
        o("Ceux des médecins", "Ceux-là se résolvent justement par l'épreuve empirique.", false),
        o("Ceux des géomètres", "Galien oppose médecins et philosophes ; les géomètres n'y figurent pas.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["parmenide"], type: "qcm",
      question: "Laquelle de ces formulations exprime le principe de **non-contradiction** ?",
      options: [
        o("Une proposition ne peut être à la fois vraie et fausse sous le même rapport", "C'est le principe de non-contradiction.", true),
        o("Toute proposition est vraie ou fausse", "C'est la **bivalence**, principe sémantique.", false),
        o("Pour toute proposition, elle ou sa négation est vraie", "C'est le **tiers exclu**.", false),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["classification"], type: "qcm",
      question: "Pourquoi faut-il toujours vérifier la définition qu'un auteur donne de « rationalisme » ou « réalisme » ?",
      options: [
        o("Parce que les mots n'ont pas toujours le même sens d'un auteur à l'autre", "L'« idéalisme » d'Astolfi correspond au « rationalisme » de Riopel, et son « rationalisme » à son « réalisme ».", true),
        o("Parce que ces mots n'ont plus de sens aujourd'hui", "Ils en ont, mais variables.", false),
        o("Parce qu'un savant n'a jamais de position", "Il en a, mais pas toujours une seule (c'est une autre limite).", false),
      ],
    },
    {
      id: "e28", niveau: 3, notions: ["razi"], type: "qcm",
      question: "Parmi le triangle équilatéral, le pentagone, l'heptagone et l'hexagone réguliers, lequel n'est pas constructible à la règle et au compas ?",
      options: [
        o("L'heptagone", "Son impossibilité est démontrée (Gauss, 1796, puis Wantzel, 1837) : ce n'est pas un défaut de la raison.", true),
        o("Le pentagone", "Il est constructible.", false),
        o("L'hexagone", "Il est constructible (côté égal au rayon).", false),
        o("Le triangle équilatéral", "Il est constructible.", false),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["rationalisme-empirisme"], type: "qcm",
      question: "Dans la préface des *Principia*, comment Newton décrit-il la tâche de la philosophie naturelle ?",
      options: [
        o("Passer des phénomènes du mouvement aux forces, puis des forces à d'autres phénomènes", "C'est l'analyse suivie de la synthèse.", true),
        o("Déduire la physique d'évidences purement géométriques, sans observation", "Ce serait un programme rationaliste ; Newton part des phénomènes.", false),
        o("Collecter des faits sans jamais les relier", "Newton cherche précisément à les relier par des forces.", false),
      ],
    },
    {
      id: "e30", niveau: 3, notions: ["positivisme"], type: "qcm",
      question: "Selon le positivisme, la science décrit surtout :",
      options: [
        o("Le comment, non le pourquoi", "Les théories ne valent que par leur lien aux faits ; la cause ultime est hors de sa compétence.", true),
        o("Le pourquoi, grâce à des causes premières", "Comte y renonce.", false),
        o("Ce qui est évident a priori", "C'est une thèse rationaliste.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["realisme-instrumentalisme"], type: "validite",
      consigne: "« Si la théorie est vraie (p), elle prédit bien (q). Elle prédit bien (q). Donc elle est vraie (p). » Cet argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
      explication: "C'est l'affirmation du conséquent : invalide. Contre-modèle : p fausse, q vraie, comme pour la théorie du jardin qui prédit bien sans être vraie.",
    },
    {
      id: "e32", niveau: 4, notions: ["parmenide"], type: "validite",
      consigne: "« Si une des deux formes n'est pas (p), on pose que quelque chose n'est pas (q). Si on le pose, le modèle est contradictoire (r). Donc si une des deux formes n'est pas, le modèle est contradictoire. » Cet argument est-il valide ?",
      premisses: ["p → q", "q → r"],
      conclusion: "p → r",
      explication: "C'est la transitivité du conditionnel (syllogisme hypothétique) : valide.",
    },
    {
      id: "e33", niveau: 4, notions: ["perimetre"], type: "qcm",
      question: "Quelle objection vise la thèse « seule l'épistémologie régionale est authentique » ?",
      options: [
        o("Elle s'applique à elle-même : « il n'y a pas de généralités sur les sciences » est une généralité sur les sciences", "C'est une difficulté d'auto-application.", true),
        o("Elle suppose qu'il n'y a pas de sciences", "Elle suppose au contraire qu'il y en a plusieurs.", false),
        o("Elle est réfutée par la physique quantique", "Cela n'a pas de rapport.", false),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["realisme-instrumentalisme"], type: "qcm",
      question: "Que demande le principe de non-contradiction externe selon Panis, face à Duhem ?",
      options: [
        o("La compatibilité des théories sur un même objet, non leur unification", "Il tolère des théories sans lien (quantique et dérive des continents) mais rejette une théorie efficace contradictoire avec d'autres admises sur le même objet.", true),
        o("L'unification de toutes les théories en une seule", "C'est ce qu'il refuse d'exiger.", false),
        o("La coexistence de théories contradictoires sur un même objet", "C'est la position de Duhem, que Panis conteste.", false),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["naturalisation"], type: "qcm",
      question: "Quelle est l'objection principale adressée à l'épistémologie naturalisée de Quine ?",
      options: [
        o("Elle perd la dimension normative : la psychologie décrit ce qu'on croit, non ce qu'on devrait croire", "C'est l'objection de Kim.", true),
        o("Elle suppose le programme de Carnap", "Elle part de son échec.", false),
        o("Elle nie l'existence de la psychologie", "Au contraire, elle s'y réduit.", false),
      ],
    },
    {
      id: "e36", niveau: 4, notions: ["classification"], type: "qcm",
      question: "Pourquoi la classification en cinq courants ne permet-elle pas d'étiqueter chaque savant ?",
      options: [
        o("Parce que la conception de la science d'un même savant varie selon le sujet", "On peut être positiviste en physique quantique et rationaliste pour la courbure de l'espace-temps.", true),
        o("Parce que les savants n'ont pas de conception de la science", "Ils en ont ; elle varie.", false),
        o("Parce qu'il n'existe que quatre courants", "La typologie en compte cinq.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["realisme-instrumentalisme"], type: "qcm",
      question: "Quelle objection vise la thèse de symétrie de Hempel et Oppenheim (expliquer, c'est savoir prédire) ?",
      options: [
        o("Expliquer un événement passé n'implique pas toujours de pouvoir le prédire (théorie de l'évolution)", "C'est l'objection de Scriven (1959).", true),
        o("Elle suppose que les lois changent dans le temps", "Au contraire : elle suppose que les lois vraies sont stables.", false),
        o("Elle est inconciliable avec toute loi", "Elle repose justement sur des lois.", false),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["constructivisme"], type: "qcm",
      question: "Que répond le réaliste à l'argument constructiviste selon lequel le critère de Popper ne s'applique pas strictement ?",
      options: [
        o("Qu'il existe un mécanisme de sélection : la réalité réagit de façon cohérente quel que soit le modèle choisi", "Le savoir est construit, mais la confrontation prédictive avec la réalité trie les modèles.", true),
        o("Que le sujet est indissociable de la connaissance", "C'est la prémisse du constructiviste.", false),
        o("Que la réalité est inconnaissable", "C'est une thèse constructiviste.", false),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["realisme-instrumentalisme"], type: "qcm",
      question: "Laquelle de ces affirmations sur le débat Bohr-Einstein est la plus juste ?",
      options: [
        o("Il oppose surtout une interprétation réaliste et déterministe à l'interprétation de Copenhague ; ranger Bohr parmi les positivistes est discutable", "C'est la lecture prudente ; Solvay 1927 et EPR 1935 en sont des épisodes.", true),
        o("Bohr est un positiviste au sens strict, comme Comte", "C'est un raccourci que la littérature discute.", false),
        o("Einstein est instrumentaliste", "Il est rangé parmi les réalistes.", false),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["neopositivisme"], type: "vraifaux",
      affirmation: "L'incomplétude de Gödel (1931) suffit à réfuter le physicalisme.",
      juste: false,
      pourquoi: "L'analogie du formalisme et du physicalisme est une suggestion de Barreau, non un théorème ; on ne peut pas tirer de l'incomplétude de thèses sur la science en général.",
    },
  ],
};
