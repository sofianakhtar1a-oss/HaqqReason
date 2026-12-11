import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const modelesIngenierieObjectivite: Chapitre = {
  id: "modeles-ingenierie-objectivite",
  titre: "Modèles, technologie, sciences de l'ingénieur et objectivité",
  resume:
    "Le concept de modèle (modèle logique, modèle-interprétation, modèle-abstraction, modèle-médiateur, métaphores conceptuelles), la technique, la technologie et le technologisme, la science lourde (CERN) et le « silence » de l'épistémologie sur les sciences de l'ingénieur (tribologie, fractales, chaos), l'identité de ces sciences selon A.-F. Schmid, puis les polémiques de Russell et de Poincaré (géométrie, postulats, définitions, récurrence), le logicisme, la distinction des ordres et les conditions de l'objectivité : forte et faible chez d'Espagnat, minimale chez Schmid, et rôle de l'exemple et de l'analogie.",
  notions: [
    { id: "modele", nom: "Le concept de modèle : sens logique, modèle-interprétation, modèle-abstraction, modèle-médiateur ; un modèle n'est pas le réel" },
    { id: "metaphore", nom: "Modèles, analogies et métaphores conceptuelles ; fonction cognitive et usage idéologique des modèles (Badiou)" },
    { id: "technologie", nom: "Technique, technologie et technologisme : définitions, quatre branches, trois sens" },
    { id: "science-lourde", nom: "Science lourde (big science), expérience du CERN et technologie comme condition de la science" },
    { id: "silence", nom: "Le silence de l'épistémologie sur les sciences de l'ingénieur et l'hypothèse du domaine propre" },
    { id: "ingenieur", nom: "Sciences de l'ingénieur : polydisciplinarité, modèles spécifiques, expérimentation fine, sciences génériques" },
    { id: "identite", nom: "Identité et cohérence des sciences de l'ingénieur : usage, projet précontraint, quatre conditions" },
    { id: "geometrie", nom: "Russell et Poincaré sur la géométrie : conventions, définitions déguisées, définitions nominales" },
    { id: "recurrence", nom: "Récurrence et définition du nombre fini : Poincaré contre Russell et Couturat" },
    { id: "logicisme", nom: "Logicisme, paradoxe de Russell, théorie des types et axiomes contestés" },
    { id: "ordres", nom: "Distinction des ordres, description non empirique de l'épistémologie, Duhem-Quine appliqué aux thèses épistémologiques" },
    { id: "objectivite", nom: "Objectivité forte et faible, caractérisations minimales, illusion transcendantale, identité transcendantale" },
    { id: "exemple", nom: "L'exemple, l'analyse, la rhétorique transcendantale et la prudence dans les analogies" },
    { id: "reperes", nom: "Repères : Poincaré, Russell, Couturat, Le Roy, la périodisation de l'épistémologie, philosophie analytique des sciences" },
  ],
  sections: [
    {
      id: "modele",
      titre: "Le modèle : interprétation ou abstraction ?",
      blocs: [
        {
          b: "p",
          t: "Dans les textes de science et d'ingénierie, on lit « modèle » à chaque page : modèle atomique, modèle climatique, modèle économique, modèle de comportement, maquette en soufflerie. Le mot est pourtant l'un des plus ambigus de la philosophie des sciences. Ce chapitre part de lui, parce que c'est par la notion de modèle que l'épistémologie, après la Seconde Guerre mondiale, a étendu son champ des théories de la physique mathématique aux sciences humaines et à la technologie ; il se poursuit par la technologie et les sciences de l'ingénieur, puis par deux polémiques exemplaires (Russell contre Poincaré) et par la question de l'objectivité. Il suit l'étude d'Anne-Françoise Schmid, *L'Âge de l'épistémologie. Science, ingénierie, éthique* (éd. Kimé), complétée d'apports de la littérature de référence. Les thèses propres à cette auteure sont signalées comme telles.",
        },
        {
          b: "p",
          t: "Ce chapitre prolonge « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » (la discipline et ses courants) et « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie » (rapports de l'épistémologie à la philosophie et à la science, classification des sciences chez Poincaré). Pour l'objectivité propre aux sciences humaines, voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » et « Individualisme et holisme, explication et compréhension, valeurs » : on s'en tient ici à l'objectivité en général.",
        },
        { b: "h", t: "Trois sens du mot « modèle »" },
        {
          b: "def",
          titre: "modèle (sens logique)",
          t: [
            "En logique, un **modèle** d'une théorie est une structure (un domaine d'objets muni de relations et de fonctions) qui rend vraies toutes les phrases de la théorie. C'est le sens de Tarski (années 1930-1950) : le modèle est un objet mathématique précis, et la théorie dit ce qui est vrai en lui. Ce sens est exposé dans le chapitre « Théories et modèles » de la logique « Logique des prédicats » ; on n'y revient pas.",
          ],
        },
        {
          b: "def",
          titre: "modèle-interprétation",
          t: [
            "Pour les philosophes des sciences de la première moitié du XXe siècle, qui pensent la science comme une **théorie** (un système d'énoncés), le modèle est une **interprétation** de cette théorie : on remplace les symboles abstraits par des objets familiers et la théorie devient intuitive. Exemple classique : l'optique géométrique donne à la théorie ondulatoire un modèle de rayons ; on interprète les axiomes d'une géométrie non euclidienne par des objets euclidiens (la « droite » de Lobatchevski devient un arc de cercle dans un disque), ce qui prouve que cette géométrie n'est pas plus contradictoire que celle d'Euclide. Ici le modèle vient *après* la théorie et la sert.",
          ],
        },
        {
          b: "def",
          titre: "modèle-abstraction",
          t: [
            "Quand l'épistémologie s'élargit à des objets moins « durs » que la physique mathématique (écoulements des fluides, populations, comportements, économies) et à la technologie, un autre sens s'impose : le **modèle-abstraction** est une représentation simplifiée d'un système réel, construite à partir de l'observation et de l'expérimentation en retenant certains traits et en négligeant les autres. Il ne dérive pas d'une théorie unique. Le modèle de proies et de prédateurs de Lotka (1925) et de Volterra (1926) simplifie des écosystèmes à deux équations ; le modèle de ségrégation de Thomas Schelling (1971) simplifie un quartier à un damier de cases peuplées de deux sortes d'agents ; la maquette d'une aile en soufflerie est un modèle matériel.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Modèle logique", t: "Une structure qui rend vraies les phrases d'une théorie. Il sert à étudier la théorie elle-même (cohérence, indépendance, pouvoir expressif). Sens précis, métalogique." },
            { titre: "Modèle-interprétation", t: "Un domaine familier où l'on lit une théorie abstraite pour la rendre intuitive ou pour montrer sa cohérence relative. Le modèle suit la théorie." },
            { titre: "Modèle-abstraction", t: "Une représentation simplifiée d'un système réel, bâtie à partir des données et d'idéalisations. Le modèle précède souvent la théorie, ou s'en passe." },
            { titre: "Modèle-médiateur", t: "Un instrument partiellement autonome, qui met en rapport une théorie générale et des données particulières sans se déduire de l'une ni se réduire aux autres (Morgan et Morrison, *Models as Mediators*, 1999)." },
          ],
        },
        {
          b: "rem",
          titre: "Un mot, trois enjeux",
          t: "L'homonymie est piégeuse : démontrer qu'un modèle logique existe (théorème de complétude) n'a rien à voir avec valider un modèle climatique contre des mesures. Quand on lit « le modèle réfute la théorie » ou « le modèle est faux », demande d'abord de quel sens il s'agit.",
        },
        { b: "h", t: "L'hydrodynamique : un modèle qui n'interprète aucune théorie" },
        {
          b: "p",
          t: "L'hydrodynamique est l'exemple qui a fait comprendre que des modèles ne sont pas toujours des interprétations d'une théorie. Les équations de Navier-Stokes (1822-1845) décrivent l'écoulement d'un fluide visqueux, mais elles sont presque impossibles à résoudre pour un cas réel. Les équations d'Euler du fluide parfait (sans viscosité) se résolvent mieux, mais elles prédisent qu'un corps plongé dans l'écoulement ne subit aucune traînée (paradoxe de d'Alembert, 1752), ce que tout nageur dément. En 1904, Ludwig Prandtl propose un modèle qui sépare l'écoulement en deux régions : au loin, un fluide idéal traité par Euler ; contre la paroi, une **couche limite** mince où la viscosité compte. Ce modèle n'est la déduction d'aucune théorie : il articule une théorie abstraite (les équations) et des données concrètes (la traînée mesurée), et ses deux morceaux sont de natures différentes.",
        },
        {
          b: "thm",
          nom: "Le modèle comme fonction d'articulation",
          t: "Selon Schmid, ce que le modèle garde d'invariant d'un cas à l'autre, c'est une **fonction d'articulation** entre des constructions de niveaux d'abstraction différents (théorie, expérience, calcul). Cette compréhension du modèle, née en physique des fluides, a trouvé son écho en sciences humaines, où l'on construit des modèles de comportement sans disposer d'une théorie unifiée.",
        },
        {
          b: "histoire",
          titre: "Après 1945 : de la théorie au modèle",
          t: "Schmid propose une périodisation de l'épistémologie. Avant 1945, elle parle surtout de **théorie** (le Cercle de Vienne, Popper, Bachelard) et laisse les modèles dans l'ombre. Après la guerre, avec l'investissement politique et technologique massif dans la recherche, elle développe la notion de modèle, qui sert de solution (ou de tentative de solution) aux problèmes sans fin de la recherche de critères de la science. Ce récit est une thèse d'historienne de l'épistémologie, non un consensus ; il situe commodément les textes de Hesse (*Models and Analogies in Science*, 1963), de Black (*Models and Metaphors*, 1962), de Cartwright (*How the Laws of Physics Lie*, 1983) et de Giere (*Explaining Science*, 1988).",
        },
        { b: "h", t: "Un modèle n'est pas le réel" },
        {
          b: "p",
          t: "Toute conception du modèle, interprétative ou abstractive, admet un point : **le modèle ne tient jamais lieu de réel**. C'est ce qui le rend compatible avec la caractérisation minimale de la science comme description du réel par des concepts sans transformation du réel. La formule attribuée à Alfred Korzybski, « la carte n'est pas le territoire », résume l'idée ; le statisticien George Box disait de même que tous les modèles sont faux et que certains sont utiles. Un modèle peut être faux de mille manières et servir, parce qu'il isole ce qui compte pour une question donnée.",
        },
        {
          b: "piege",
          titre: "Un modèle qui réussit prouve-t-il que le réel est ainsi fait ?",
          t: "Non. Deux modèles différents peuvent prédire aussi bien (sous-détermination), et un modèle faux peut prédire juste dans une plage étroite : le modèle planétaire de Ptolémée prédisait les positions des astres avec une précision remarquable pour son époque. La réussite prédictive est un indice, non une preuve que la structure du modèle est celle du monde. Sur le débat entre réalisme et instrumentalisme, voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » ; sur les critères de choix entre théories, « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "piege",
          titre: "Le modèle, dernier bastion du critère de scientificité ?",
          t: "Quand la théorie a perdu son rôle de garant de scientificité (voir « Réfutabilité, démarcation et critique de la falsification »), on est tenté de le confier au modèle. Schmid met en garde : le modèle est un **ingrédient nécessaire**, non la clé de tout. Elle refuse aussi d'y voir une nouvelle synthèse de survol, un aboutissement technique et modulable de l'unité des contraires (théorie et expérience, abstrait et concret). Utile pour articuler, le modèle ne dispense pas de se demander ce qui fait qu'un énoncé est scientifique.",
        },
        { b: "h", t: "Modèles, analogies, métaphores conceptuelles" },
        {
          b: "p",
          t: "La frontière entre modèle et métaphore est poreuse. Dire que le gaz est un essaim de billes élastiques (théorie cinétique), que le courant électrique circule comme de l'eau dans un tuyau, que l'atome est un petit système solaire (Rutherford, puis Bohr en 1913), que l'ADN est un programme ou le cerveau un ordinateur, c'est proposer des modèles qui sont aussi des métaphores. Max Black (*Models and Metaphors*, 1962) soutient que le modèle et la métaphore opèrent par interaction : voir le gaz comme des billes, c'est organiser ce qu'on remarque dans le gaz. Mary Hesse (*Models and Analogies in Science*, 1963) distingue dans l'analogie entre deux domaines l'**analogie positive** (les ressemblances connues, par exemple les chocs élastiques), l'**analogie négative** (les différences connues, les molécules ne sont pas colorées) et l'**analogie neutre** (ce qu'on ne sait pas encore, et que le modèle invite à chercher). La fécondité d'un modèle se loge dans l'analogie neutre.",
        },
        {
          b: "def",
          titre: "métaphore conceptuelle",
          t: [
            "George Lakoff et Mark Johnson (*Metaphors We Live By*, 1980 ; *Les métaphores dans la vie quotidienne*, 1985) appellent **métaphore conceptuelle** une correspondance systématique entre deux domaines de l'expérience, qui structure notre manière de penser et non seulement de parler : *le temps, c'est de l'argent* (on gagne du temps, on le perd, on le dépense), *discuter, c'est faire la guerre* (on attaque une position, on défend une thèse). La thèse est psychologique et linguistique ; son versant cognitif (concepts abstraits ancrés dans le corps) est discuté dans « Neurosciences cognitives et alternatives au cognitivisme » (domaine « Philosophie de l'esprit »), et son versant sémantique dans « Métaphore, exemple et rhétorique de la philosophie » (domaine « Philosophie du langage »).",
          ],
        },
        {
          b: "thm",
          nom: "Les métaphores conceptuelles sont des modèles",
          t: [
            "Ce qui intéresse l'épistémologie, c'est qu'une métaphore conceptuelle fonctionne comme un **modèle** : elle transporte d'un domaine source (mieux connu) vers un domaine cible (moins connu) une structure d'inférences. Quand l'économie parle de « marchés qui s'échauffent », de « bulle » ou de « liquidité », elle importe un schéma physique qui guide les questions posées et les calculs permis. Le modèle-métaphore est donc un outil de découverte et de raisonnement, non un ornement.",
            "Cette parenté explique deux dangers : la métaphore devenue modèle peut être prise à la lettre (le gène « égoïste » voulant quelque chose) ; et elle peut faire passer pour établie une analogie qui n'a pas été testée. Les trois analogies de Hesse donnent la méthode : lister ce qui est transporté, ce qui ne l'est pas, et ce qui reste à vérifier.",
          ],
        },
        {
          b: "rem",
          titre: "Les méthodes quasi empiriques",
          t: "La notion de méthode **quasi empirique** (Lakatos : tester des conjectures sur des exemples dans des disciplines où l'on ne peut pas toujours prouver) est présentée dans « Induction, abduction, confirmation et probabilité ». On retient ici le lien : les modèles servent précisément de terrain d'essai quand ni la déduction à partir d'une théorie ni l'observation directe ne suffisent, et les mathématiciens comme les ingénieurs y recourent.",
        },
        { b: "h", t: "Fonction cognitive et usage idéologique : Badiou" },
        {
          b: "p",
          t: "Faut-il s'inquiéter quand les sciences humaines multiplient les « modèles » ? Alain Badiou (*Le Concept de modèle*, Maspero, fin des années 1960) l'a soutenu : le mot, emprunté à la logique mathématique, sert parfois à donner à un discours une apparence scientifique qu'il n'a pas.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un modèle emprunté à une science établie confère du prestige à celui qui l'emploie.",
            "L'emprunt ne garantit pas que l'objet étudié obéisse à la même structure.",
            "Le prestige masque l'absence de démonstration.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** L'usage des modèles en sciences humaines peut être idéologique. Ces prémisses sont des affirmations de fait, à vérifier cas par cas.",
        },
        {
          b: "rem",
          titre: "Réponse de Schmid",
          t: "La critique montre surtout que le problème était mal posé : l'épistémologie du moment était prise dans un système d'oppositions (théorie contre expérience, science contre idéologie) étranger à son objet. Il faut distinguer l'**usage idéologique** d'un modèle (décorer) de sa **fonction cognitive légitime** (représenter une structure pour la traiter). Le critère pratique : un bon modèle dit ce qu'il retient, ce qu'il néglige, et comment on le met à l'épreuve ; un modèle décoratif ne dit rien de tout cela.",
        },
        {
          b: "retenir",
          t: [
            "« Modèle » a au moins trois sens : modèle logique (structure rendant vraie une théorie), modèle-interprétation, modèle-abstraction ; on parle aussi de modèle-médiateur.",
            "Le modèle articule des niveaux d'abstraction ; il ne tient jamais lieu de réel, donc sa réussite ne prouve pas que le réel est ainsi fait.",
            "Les métaphores conceptuelles fonctionnent comme des modèles : analogie positive, négative, neutre (Hesse).",
            "Le modèle n'est pas un critère de scientificité à lui seul ; son usage peut être cognitif ou idéologique (Badiou).",
          ],
        },
      ],
    },
    {
      id: "technologie",
      titre: "Technologie, technologisme et sciences lourdes",
      blocs: [
        {
          b: "p",
          t: "Le modèle permet de faire des distinctions dans une notion multiforme : la **technologie**. Elle l'est parce qu'elle est synthétique par définition, puisqu'elle articule du scientifique et du technique ; mais ce qui est articulé n'est pas le même d'un cas à l'autre. Si l'on privilégie la synthèse sur ses composantes, on fait se recouvrir des problèmes très différents. Tout l'effort de cette section est de les séparer.",
        },
        { b: "h", t: "Technique et technologie" },
        {
          b: "def",
          titre: "technique",
          t: [
            "Dans la caractérisation minimale de Schmid, il y a **technique** chaque fois qu'il y a articulation d'éléments hétérogènes (matériaux, savoirs-faire, énergies, outils) selon un principe d'ensemble qui ne se réduit à aucun des éléments articulés, et que l'on ne peut pas représenter comme un objet à part. Une machine est l'exemple : pistons, métaux, carburants et savoir-faire n'ont pas en eux la « logique du moteur ». Cette logique d'ensemble existe déjà de proche en proche dans la technique, sans représentation objectivante et sans synthèse.",
          ],
        },
        {
          b: "def",
          titre: "technologie",
          t: [
            "La **technologie** (étymologiquement le discours sur la *technè*, l'art ou savoir-faire) ajoute à la technique deux choses : une logique d'ensemble explicitée, et une visée de totalité. Le mot est ambigu en français : il désigne tantôt la technique elle-même (« la technologie des moteurs »), tantôt son étude, tantôt un système où science, technique, politique et économie se commandent mutuellement.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Résolution de problèmes", t: "Rechercher une solution scientifique et technique à un problème déterminé et défini : amortir les vibrations d'un pont, optimiser un échangeur thermique." },
            { titre: "(b) Sciences lourdes", t: "Décrire des recherches dont la pratique ne suffit plus à l'effectuation : instruments, financements et équipes qui dépassent le laboratoire (accélérateurs, télescopes spatiaux)." },
            { titre: "(c) Politiques de recherche", t: "Politiques scientifiques et technologiques : orientation des budgets, programmes nationaux, priorités industrielles." },
            { titre: "(d) Idée régulatrice de totalité", t: "Une idée qui fait voir les totalités (pas seulement les organismes vivants) comme plus complexes que leurs éléments et dotées d'une autre logique. Quand elle se durcit, elle devient une idéologie." },
          ],
        },
        {
          b: "def",
          titre: "technologisme",
          t: [
            "Le **technologisme** est le passage de (a) à (d) : de la technologie comme solution à un problème précis à une idéologie qui concerne le monde entier des choses, vu comme une totalité technique. Sans règles de distinction de principe, on reconnaît de la technologie partout dans tous ses « produits » et l'on ne sait plus rien distinguer. Schmid range ici des courants de type New Age, cybernétisme généralisé ou holisme, qui lisent la science comme un **sous-produit** de la technologie et mêlent ou « interfèrent » les domaines sans les distinguer.",
          ],
        },
        {
          b: "rem",
          titre: "Les grands penseurs de la technique",
          t: "D'autres traditions ont pris la technique pour un destin ou un système : Martin Heidegger (« La question de la technique », conférence de 1953), Jacques Ellul (*La Technique ou l'enjeu du siècle*, 1954 ; *Le Système technicien*, 1977), Gilbert Simondon (*Du mode d'existence des objets techniques*, 1958), Hans Jonas (*Le principe responsabilité*, 1979) pour l'éthique de l'ère technologique. Elles ne sont pas toutes des « technologismes » au sens de Schmid : le risque qu'elle pointe est de ne plus distinguer les ordres (voir la section « Distinction des ordres »).",
        },
        {
          b: "p",
          t: "Pourquoi s'en soucier ? Parce que sans clarification la notion de technologie peut justifier tous les mélanges culturels, par exemple le New Age, et parce que les sciences de l'ingénieur, ignorées par l'épistémologie classique, mériteraient une consistance épistémologique propre. La clarification conceptuelle est ici déjà une défense contre la pseudo-science.",
        },
        { b: "h", t: "Les trois sens de « technologie »" },
        {
          b: "liste",
          num: true,
          items: [
            "**Usage technique de la science** : la technologie est la science mise au service d'un objectif (construire l'appareillage de détection d'un accélérateur).",
            "**Relations systématiques entre science, technique, politique et économie** : un système qui comprend les financeurs, les États, les industriels et les chercheurs.",
            "**Produit du travail de l'ingénieur** : l'objet ou le procédé réalisé (un pont, un moteur, un logiciel).",
          ],
        },
        {
          b: "p",
          t: "La conception de la technologie comme condition de la science, qu'on va rencontrer avec la science lourde, n'est pas libre d'ambiguïtés : elle oscille entre ces trois sens. D'où la nécessité de distinguer les usages du terme et de déterminer ce qu'on peut appeler **sciences de l'ingénieur** (en anglais *engineering sciences*), catégorie qui sera traitée à part dans la section suivante.",
        },
        { b: "h", t: "La science lourde : le cas du CERN" },
        {
          b: "def",
          titre: "science lourde (big science)",
          t: [
            "On appelle **science lourde** (en anglais *big science*, expression qu'Alvin Weinberg emploie en 1961 et que Derek de Solla Price popularise dans *Little Science, Big Science*, 1963) une recherche qui exige des instruments, des financements et des équipes dépassant la pratique scientifique ordinaire : grands accélérateurs de particules, télescopes spatiaux, projets génomiques.",
          ],
        },
        {
          b: "histoire",
          titre: "W et Z0 au CERN, 1983",
          t: "La théorie électrofaible (Glashow, Weinberg, Salam ; prix Nobel 1979) unifiait les forces électromagnétique et faible et prédisait l'existence de particules intermédiaires, les bosons W et Z0. Elles sont détectées au CERN, en 1983, dans le collisionneur proton-antiproton du Super Synchrotron à protons (SPS), par les expériences **UA1** (dirigée par Carlo Rubbia) et **UA2**. Leurs masses, d'environ 80 et 91 GeV/c² (de l'ordre de quatre-vingts à cent fois celle du proton), confirment la prédiction ; Rubbia et Simon van der Meer, dont la technique de refroidissement des faisceaux rendait la collision possible, reçoivent le prix Nobel de physique 1984. Le sigle UA signifie *Underground Area* (« zone souterraine ») : les détecteurs occupent des cavernes creusées près de l'anneau.",
        },
        {
          b: "rem",
          titre: "Une correction",
          t: "Les notes d'origine écrivent « Underground Aera » : c'est une coquille. On écrit *Underground Area* (UA1, UA2).",
        },
        {
          b: "p",
          t: "Les expériences de physique des particules ont longtemps moins retenu les philosophes que les théories (relativité, mécanique quantique). L'exception notable est Nicholas Rescher (*Scientific Progress*, 1978), qui a soutenu que le coût de la découverte augmente à mesure qu'on avance : pour gagner une décimale de précision ou une énergie plus haute, il faut des machines et des budgets beaucoup plus grands (une loi de rendements décroissants). Schmid, qui a visité plusieurs fois UA1 et UA2 dans le cadre d'un programme du CNRS consacré aux rapports entre sciences, techniques et société, tire de ces visites un renversement de l'image classique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une expérience de physique des hautes énergies requiert une machine de détection, un budget d'État et une organisation internationale.",
            "Ces conditions excèdent l'expérience proprement dite, définie par la machine de détection.",
            "Une théorie n'a de sens scientifique que si elle est confirmable ou réfutable, et ici la confirmation ou la réfutation exige cette machine très coûteuse.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Les conditions de la machine sont des conditions de la science pure elle-même : la technologie devient condition de la science. C'est le renversement de l'image classique, où la science est première et la technologie une simple application (argument de Schmid).",
        },
        {
          b: "ex",
          titre: "Deux métiers, une science",
          t: "Les expérimentateurs du CERN se disent parfois « biaisés » par leur fonction : ils doivent « défendre la science » devant les financeurs. Ils considèrent l'expérience et la théorie comme deux métiers distincts, au point qu'il n'est plus utile de les opposer ou de les synthétiser. Beaucoup ne lisent pas les textes théoriques en détail : ils fondent leurs projets sur les résumés de théoriciens et traduisent leurs résultats dans les « bonnes variables » pour le théoricien (sections efficaces, masse invariante). Cette **traduction en bonnes variables** est un acte épistémologique, non un simple report de données ; elle rappelle que l'observation est chargée de théorie (voir « Faillibilisme et histoire des réfutations »). Peter Galison (*Image and Logic*, 1997) a décrit ces communautés et leurs « zones d'échange » entre expérimentateurs, théoriciens et ingénieurs.",
        },
        {
          b: "piege",
          titre: "Condition de la science, ou science elle-même ?",
          t: "Dire que la technologie est condition de la science ne veut pas dire qu'elle en est le contenu. On peut soutenir que les machines rendent possibles les tests sans que la théorie perde sa spécificité. La difficulté est justement celle des trois sens de « technologie » : un accélérateur est un produit d'ingénieur (sens 3), mais l'organisation qui le finance et le rend utilisable relève du sens 2.",
        },
        {
          b: "retenir",
          t: [
            "Technique : articulation d'éléments hétérogènes selon une logique d'ensemble qui n'appartient à aucun élément.",
            "« Technologie » recouvre quatre choses : résolution de problèmes, science lourde, politiques de recherche, idée de totalité (qui devient idéologie : technologisme).",
            "Trois sens : usage technique de la science, système science-technique-politique-économie, produit de l'ingénieur.",
            "La science lourde (CERN, W et Z0, 1983) montre que les conditions de l'expérience sont des conditions de la science : la technologie devient condition de la science.",
          ],
        },
      ],
    },
    {
      id: "silence",
      titre: "Le silence sur les sciences de l'ingénieur",
      blocs: [
        {
          b: "p",
          t: "Quand on a distingué la technologie comme système de l'ingénierie comme pratique de connaissance, une question surgit : pourquoi l'épistémologie du XXe siècle a-t-elle à peu près ignoré les sciences de l'ingénieur ? Schmid en fait l'objet d'une conférence (« Le silence de l'épistémologie sur les sciences de l'ingénieur », INSA de Lyon, 1992) et d'un chapitre de son livre. Elle y voit un révélateur des hypothèses de l'épistémologie classique.",
        },
        { b: "h", t: "Un argument en cinq pas" },
        {
          b: "liste",
          num: true,
          items: [
            "Une science au sens classique a un domaine propre, délimité par les principes de sa théorie (la mécanique a ses corps en mouvement, l'optique ses rayons).",
            "Une science de l'ingénieur articule des fragments de science d'origines diverses (mécanique des fluides, matériaux, thermique, électronique) : elle fait un usage technique de connaissances scientifiques.",
            "Donc une science de l'ingénieur n'a pas de domaine propre défini par une théorie.",
            "Donc elle échappe au critère classique.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** L'épistémologie classique n'a pas de critère pour la spécifier : d'où son silence. La conclusion ne dit pas que les sciences de l'ingénieur ne sont pas des sciences ; elle dit que les critères classiques ne les voient pas.",
        },
        {
          b: "rem",
          titre: "La fascination du critère",
          t: "Une deuxième cause est plus visible : la fascination pour les critères de vérification (le vérificationnisme du Cercle de Vienne, la falsification de Popper) a conduit à chercher la scientificité dans la relation d'une théorie à une expérience décisive. Or l'ingénierie ne vise pas à vérifier une théorie ; elle vise une solution. Sur ces critères, voir « Réfutabilité, démarcation et critique de la falsification ».",
        },
        {
          b: "p",
          t: "Il faut tempérer la thèse du silence en la datant. À partir des années 1960, la réflexion se développe : Mario Bunge (« Technology as Applied Science », 1966) défend que la technologie est de la science appliquée ; Herbert Simon (*The Sciences of the Artificial*, 1969) oppose sciences de la nature et sciences de conception ; Walter Vincenti (*What Engineers Know and How They Know It*, 1990) étudie les savoirs propres des ingénieurs aéronautiques ; Carl Mitcham (*Thinking Through Technology*, 1994) cartographie la philosophie de la technologie. Schmid écrit au début des années 1990 et reproche à ces approches de reconduire l'opposition classique entre science et pratique.",
        },
        { b: "h", t: "Pourquoi ce silence importe" },
        {
          b: "liste",
          items: [
            "Pour **donner sa juste valeur à la notion de technologie** : sans elle, la technologie justifie tous les mélanges culturels (New Age, syncrétismes).",
            "Pour **donner une consistance épistémologique** à des savoirs largement ignorés par l'épistémologie classique.",
            "Pour **reconnaître** que la conception classique de la science induit une image étriquée des sciences de l'ingénieur : par opposition aux sciences (opposition que Schmid tient pour un **artefact épistémologique**), elles apparaissent comme l'application à des problèmes pratiques de connaissances élaborées ailleurs.",
          ],
        },
        {
          b: "thm",
          nom: "Refuser la dichotomie science pure, science appliquée",
          t: "La spécificité des sciences de l'ingénieur ne se réduit ni à leur aspect **scientifique** (application) ni à leur aspect **technologique** (identification à leurs produits). Il faut une carte des savoirs plus riche que « science pure, science appliquée ». L'image classique laisse dans l'ombre des disciplines qui ne sont pas formées sur le modèle des théories classiques, dont le but est la compréhension et la prédiction de « beaux phénomènes » et la recherche de solutions exactes d'équations.",
        },
        {
          b: "p",
          t: "Cette dichotomie a une origine ancienne (science pure, science appliquée) et une justification pratique (financement et prestige), mais elle ne décrit pas ce que font les chercheurs d'un laboratoire d'hydraulique ou de tribologie : ils produisent des connaissances nouvelles, et pas seulement des applications.",
        },
        { b: "h", t: "Objection : l'ingénieur-chercheur fait de la théorie dégradée" },
        {
          b: "p",
          t: "On adresse souvent aux ingénieurs-chercheurs le reproche de « faire de la théorie » de seconde zone et de marcher sur les plates-bandes d'autres disciplines (la physique, les mathématiques, la chimie). Cette objection suppose deux choses : que la théorie la plus pure est la norme ; et que chaque discipline a un territoire gardé. L'une et l'autre sont précisément ce que remet en cause l'analyse de la polydisciplinarité. Un hydrodynamicien qui emprunte à la thermique n'empiète pas sur un domaine : il compose, pour un problème donné, des morceaux de savoir que nulle discipline ne rassemble. La réponse n'écarte pas le reproche de légèreté (on peut mal emprunter) ; elle montre que l'emprunt n'est pas en lui-même une faute.",
        },
        { b: "h", t: "Des disciplines hors du modèle classique" },
        {
          b: "cartes",
          items: [
            { titre: "Fractales", t: "Benoît Mandelbrot (*Les objets fractals*, 1975) : géométrie d'objets irréguliers, autosimilaires à plusieurs échelles (côtes, nuages, poumons). Applicable de droit à des domaines très différents." },
            { titre: "Chaos déterministe", t: "Edward Lorenz (article de 1963 sur un modèle de convection) : des systèmes d'équations déterministes dont les solutions dépendent de façon extrême des conditions initiales." },
            { titre: "Catastrophes", t: "René Thom (*Stabilité structurelle et morphogenèse*, 1972) : classification des changements brusques de forme dans des systèmes dont la dynamique est régulière. Thom lui-même hésitait à parler de « théorie » : serait-ce un langage pour exprimer de nouveaux types de problèmes ?" },
            { titre: "Tribologie", t: "Science du frottement, de l'usure et de la lubrification (le mot est forgé sur le grec *tribos* en 1966, à la suite d'un rapport britannique). Classée comme « science générique » : elle fournit des schémas de solution à des domaines très variés." },
            { titre: "Disciplines de convergence", t: "Biophysique, sciences de la communication, automatique, théorie du signal : nées de la rencontre de fragments de théories diverses." },
          ],
        },
        {
          b: "def",
          titre: "science générique",
          t: [
            "Une **science générique** est une discipline dont les méthodes s'appliquent à des domaines très divers, indépendamment de tout domaine particulier : tribologie, automatique, théorie du signal. Les fractales, le chaos et les catastrophes ont ce trait en commun : elles sont **applicables de droit** à des problèmes très différents, sans considération de domaine.",
          ],
        },
        {
          b: "p",
          t: "Ces disciplines ont une forme d'**identité** : le chercheur reconnaît les types de problèmes qu'elles traitent. Mais on ne peut les définir par des principes théoriques propres. On peut seulement exiger que les fragments de science investis soient **compatibles** avec les principes généraux des autres fragments qui concourent à la solution : c'est un critère de **compatibilité**, qui remplace le critère de domaine. L'idée est que la cartographie des savoirs doit être remaniée : ces disciplines ne sont plus de simples exceptions à l'image classique, il faut les intégrer à l'ensemble des phénomènes classables comme scientifiques.",
        },
        { b: "h", t: "Sont-elles des sciences ? L'objection de la caractérisation minimale" },
        {
          b: "p",
          t: "La caractérisation minimale de la science (décrire le réel au moyen de concepts sans le transformer) semble exclure l'ingénierie, qui construit et transforme. Schmid répond en deux temps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Objection : l'ingénierie transforme le réel ; or la science le décrit sans le transformer ; donc l'ingénierie n'est pas une science.",
            "Réponse 1 : les sciences de l'ingénieur donnent lieu à des connaissances scientifiques (même si ce n'est pas toujours leur premier objectif), au sens où elles nous font savoir quelque chose du réel sans le modifier.",
            "Réponse 2 : si elles prétendent intervenir dans le réel, c'est en tant qu'elles font un **usage technique** des connaissances scientifiques.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** On distingue dans les sciences de l'ingénieur deux aspects, connaissance et usage, qu'il ne faut pas confondre sous peine de les rejeter soit de la science, soit de la technologie. La caractérisation minimale vaut pour l'aspect connaissance ; l'aspect intervention relève de l'usage. Les trois premières lignes de la liste sont l'objection puis les deux réponses de Schmid.",
        },
        {
          b: "rem",
          titre: "Le « projet » : une catégorie qui sépare trop simplement",
          t: "Les sciences de l'ingénieur ont beaucoup été pensées sous la catégorie de **projet** (en anglais *design*), qui oppose leur caractère de conception et de synthèse au caractère analytique et vérificationniste des sciences classiques. Schmid y voit une autre forme de l'opposition trop simple : le « projet » est un concept ambigu, qui fait de l'ingénierie le contraire de la science et empêche de comprendre leur continuité. Elle déplore aussi que le modèle et la « conception » (l'articulation de modèles de natures et de tailles différentes en fonction d'un objectif) aient conduit à assimiler trop vite les sciences de l'ingénieur au design.",
        },
        {
          b: "retenir",
          t: [
            "L'épistémologie classique suppose qu'à une théorie correspond un domaine délimité ; les sciences de l'ingénieur, qui articulent des fragments de science d'origines diverses, n'en ont pas, d'où le silence.",
            "Il y a des disciplines (tribologie, fractales, chaos, catastrophes, biophysique) que l'image classique ne voit pas : leur unité est une compatibilité entre fragments, non un domaine.",
            "La caractérisation minimale vaut pour l'aspect connaissance ; l'intervention relève de l'usage technique.",
            "La dichotomie science pure, science appliquée est un artefact épistémologique selon Schmid.",
          ],
        },
      ],
    },
    {
      id: "identite",
      titre: "Identité et cohérence des sciences de l'ingénieur",
      blocs: [
        {
          b: "p",
          t: "Si les sciences de l'ingénieur ne se définissent pas par un domaine, par quoi se définissent-elles ? Schmid pose d'abord une définition de travail, puis cherche leur **identité** : ce qui fait qu'on les reconnaît comme un ensemble cohérent. Cette section expose sa réponse ; la plus grande partie est une thèse d'auteure et se lit comme telle.",
        },
        {
          b: "def",
          titre: "sciences de l'ingénieur",
          t: [
            "Les **sciences de l'ingénieur** mettent en rapport des fragments de sciences issus de disciplines différentes pour résoudre un problème qu'aucune discipline seule ne résoudrait, ou ne résoudrait assez finement pour les besoins de la technique. Un pont combine résistance des matériaux, hydraulique, géologie, calcul des vibrations ; une pompe cardiaque combine mécanique des fluides, biomatériaux et électronique. À distinguer de la **science** (description du réel), de la **technique** (articulation d'éléments hétérogènes) et de la **technologie** (système ou idéologie de totalité) : trois ordres que l'auteure veut tenir distincts.",
          ],
        },
        { b: "h", t: "Trois traits relevés par les ingénieurs eux-mêmes" },
        {
          b: "cartes",
          items: [
            { titre: "1. Des modèles spécifiques", t: "Elles supposent l'élaboration de modèles qui ne sont pas la seule particularisation de propositions théoriques universelles. Ces modèles sont de tailles et de natures différentes, et la logique qui permet d'en tenir compte de façon compatible et cohérente est l'activité même de l'ingénieur, notamment en conception assistée par ordinateur (CAO) : pour un moteur, on articule un modèle thermique, un modèle mécanique, un modèle de fluide." },
            { titre: "2. Polydisciplinarité", t: "Elles ne définissent pas par elles-mêmes un domaine ; elles doivent articuler des fragments de savoir qui ne convergent pas naturellement." },
            { titre: "3. Une expérimentation fine", t: "L'expérimentation porte souvent sur des applications industrielles et est si fine qu'on ne peut pas la contrôler par ses seuls rapports aux propositions d'une théorie. Il faut transposer le problème selon plusieurs points de vue théoriques pour interpréter de façon nuancée les données." },
          ],
        },
        { b: "h", t: "Le problème de la cohérence" },
        {
          b: "liste",
          num: true,
          items: [
            "Les sciences de l'ingénieur ont un problème de cohérence interne : leurs fragments viennent de théories différentes.",
            "Le modèle apparaît comme une solution provisoire, mais il déplace le problème vers l'articulation des modèles entre eux.",
            "Il faut pouvoir « remonter dans les modèles » : passer d'un modèle à l'autre, puis aux connaissances théoriques, sans incompatibilité.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La cohérence est le critère interne de ces sciences, et le type de cette cohérence est leur problème fondamental. Expliquées par des contraires (analytique contre conception), les sciences de l'ingénieur ont été « manquées » par l'épistémologie classique, selon Schmid.",
        },
        {
          b: "thm",
          nom: "Le test par cohérence complète le test par cas",
          t: "Dans les sciences de l'ingénieur, la « vérification » se fait autant par la **cohérence entre eux des principes de base** que par l'étude de cas sur un modèle expérimental. Il n'y a pas, pas plus que dans les théories classiques, de vérification immédiate et décisoire : une soufflerie qui confirme un calcul ne prouve pas la théorie, elle la met à l'épreuve dans une plage. Le rapprochement avec Duhem est direct (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        { b: "h", t: "L'identité sans médiation dialectique" },
        {
          b: "p",
          t: "Il s'agit de rendre compte de cette cohérence autrement que par une synthèse « de style philosophique », c'est-à-dire sans passer par le couplage dialectique de contraires (théorie et expérience, rationalisme et matérialisme). Schmid écarte, comme exemple de ce couplage, le couple « rationalisme appliqué, matérialisme technique » de la tradition bachelardienne (Bachelard, *Le Rationalisme appliqué*, 1949 ; *Le Matérialisme rationnel*, 1953). Elle postule une **identité** capable d'unifier les termes les plus hétérogènes sans médiation dialectique, qui ne dépend d'aucun titre des termes qu'elle unifie et qui ne se réfléchit pas en eux. Cette identité est dite **transcendantale** (au sens d'une condition de pensabilité : voir la section sur l'objectivité).",
        },
        {
          b: "thm",
          nom: "La thèse de l'usage",
          t: "Les ingénieurs ne font ni de la science ni de la technologie en tant que telles ; leur pratique les conduit à **utiliser** la science et la technologie en les laissant en l'état tout en changeant complètement le point de vue sur elles par l'usage. L'idée d'usage ne modifie pas les choses elles-mêmes : ni opposition, ni synthèse. L'ingénieur ne transforme pas la science, il la met en usage.",
        },
        {
          b: "p",
          t: "Cette thèse s'accompagne d'une distinction : les ingénieurs résolvent des **problèmes finis et déterminés**, en principe susceptibles de solution. Ces problèmes résistent à l'interprétation par un seul domaine scientifique et à l'auto-interprétation infinie et illimitée de type **projectif**, propre au projet philosophique, qui se retourne sur lui-même sans fin. Un problème fini a des critères d'arrêt : le pont tient, ou non.",
        },
        { b: "h", t: "Les quatre conditions de l'identité" },
        {
          b: "cartes",
          items: [
            { titre: "1. Indépendance à l'égard des connaissances investies", t: "L'identité ne dépend pas des connaissances scientifiques particulières investies dans un projet, comme les lois générales de la mécanique sont indépendantes du mécanisme particulier auquel elles s'appliquent (Poincaré, *La Théorie de Maxwell et les oscillations hertziennes*, 1899). Ces connaissances jouent comme des « solides indéformables », des pièces théoriques qu'on déplace d'un contexte à l'autre sans les modifier : elles ne se réduisent pas à des concepts philosophiques et ne subissent pas la forme-projet. Elles gardent leur caractère théorique même quand l'ingénieur en fait un usage qui n'est pas spécialement théorique." },
            { titre: "2. Un projet précontraint", t: "L'identité n'est pas réinterprétée sous la forme du projet ou de la finalité philosophiques. Le projet de l'ingénieur est « précontraint » : défini par des contraintes techniques, scientifiques et économiques précises et lourdes. L'ingénieur n'a pas la liberté d'un projet qui dépasserait toute donnée, comme le philosophe a la liberté de « relever » les données. Il est « à plat » avec les données scientifiques, non en survol ; la synthèse philosophique, elle, dérive d'elle-même vers l'idéalisme." },
            { titre: "3. Une multiplicité sans totalité", t: "L'identité ne se résout pas dans la multiplicité inhérente aux sciences de l'ingénieur, qui n'entrent pas dans la forme de généralité et de totalité de la philosophie. C'est une multiplicité de données à la fois théorique mais sans être unifiante, et empirique mais sans être sensible ni atomique (ce ne sont pas des « données des sens »)." },
            { titre: "4. Ni contiguïté ni continuité", t: "L'identité n'est ni de contiguïté ni de continuité, termes aristotéliciens (*Physique* V, 3 ; VI, 1) : deux choses sont contiguës quand leurs extrémités se touchent, continues quand leurs extrémités ne font qu'une. Elle n'est pas un facteur réellement autonome par rapport aux termes qu'elle identifie : elle en dépend étroitement et n'existe qu'à travers eux." },
          ],
        },
        {
          b: "piege",
          titre: "L'ingénieur est-il libre de se donner n'importe quelle fin ?",
          t: "Non : c'est l'enjeu de la condition 2. Il n'y a de projet d'ingénieur que contraint (normes, résistance des matériaux, budget, délais). Le philosophe, lui, peut reprendre ses propres données, les mettre en question et les reformuler. L'écart explique pourquoi une lecture « projectiste » des sciences de l'ingénieur les tire vers l'idéalisme.",
        },
        { b: "h", t: "Ce que cette identité permet : cinq acquis" },
        {
          b: "liste",
          num: true,
          items: [
            "**Une cartographie qui intègre les savoirs complexes** sans en faire des exceptions : ceux qui ne répondent pas au concept de théorie scientifique classique ont leur place.",
            "**Moins d'illusions transcendantales**, parce que la multiplicité hétérogène des phénomènes scientifiques limite les conceptions trop simplement holistes de la technologie (voir « Distinction des ordres » plus loin).",
            "**Une catégorie régulatrice, non un concept**. La technologie n'a pas à proprement parler d'objet : c'est une catégorie qui pense le champ des sciences et des techniques en **réseaux**, comme la théorie classique avait pensé la science en **domaines**. Il existe des mélanges de sciences, de techniques, d'usages techniques de la science (où les connaissances scientifiques sont requises comme des solides invariables) et, peut-être, d'usages scientifiques de la technique (une nouvelle technique, en accord avec les connaissances fondamentales, pourrait permettre de décrire le réel sans le transformer).",
            "**Une place pour les sciences de l'ingénieur** dans l'épistémologie : leur spécificité et leur cohérence deviennent visibles, et elles peuvent se déduire du même principe que les sciences classiques (la caractérisation minimale, qui limite les illusions transcendantales).",
            "**Une lecture de l'histoire de l'épistémologie** (voir la périodisation de la première section) : pourquoi elle a parlé d'abord de théorie et laissé dans l'ombre les modèles, puis développé massivement la notion de modèle après l'investissement politique et technologique de la recherche suivant la Seconde Guerre mondiale.",
          ],
        },
        {
          b: "rem",
          titre: "Un programme, non un résultat",
          t: "Schmid présente le postulat d'une identité commune comme un **programme** : chercher une identité qui précède la distinction en domaines, en conjonctions et en réseaux, et qui vaudrait aussi pour l'éthique, posée non comme suite des produits mais comme principe. Elle le dit hypothèse de travail, non démontrée. Une lecture critique relèvera deux difficultés : l'identité est définie surtout par ce qu'elle n'est pas (ni dialectique, ni projet, ni continuité), et son contenu positif reste mince ; et l'on peut se demander si le critère de compatibilité entre fragments, plus modeste, ne suffit pas sans elle. La thèse mérite d'être discutée pour ce qu'elle apporte (une carte des savoirs plus riche), indépendamment de son appareil.",
        },
        {
          b: "histoire",
          titre: "Un colloque",
          t: "Ces thèses ont été discutées lors du colloque international « Savoirs et éthiques de l'ingénieur » (Centre des humanités de l'INSA de Lyon, 9-11 décembre 1992), réunissant philosophes, scientifiques et ingénieurs ; deux comptes rendus ont paru dans des revues américaines. La rencontre illustre l'enjeu pratique : une épistémologie des sciences de l'ingénieur appelle une éthique de l'ingénieur, car les produits de la technologie posent des problèmes que l'épistémologie contemporaine doit traiter « après coup ».",
        },
        {
          b: "retenir",
          t: [
            "Trois traits des sciences de l'ingénieur : modèles spécifiques, polydisciplinarité, expérimentation fine à plusieurs lectures théoriques.",
            "Leur problème est la cohérence : le modèle déplace le problème vers l'articulation des modèles (« remonter dans les modèles »).",
            "Thèse de l'usage : l'ingénieur met en usage la science sans la transformer ; il résout des problèmes finis, non un projet philosophique infini.",
            "Quatre conditions de l'identité : indépendance, projet précontraint, multiplicité sans totalité, ni contiguïté ni continuité.",
          ],
        },
      ],
    },
    {
      id: "russell-poincare",
      titre: "Russell et Poincaré : géométrie, postulats, définitions",
      blocs: [
        {
          b: "p",
          t: "Pour comprendre comment une philosophie se rapporte aux sciences, Schmid choisit deux cas : Poincaré, savant qui fait un usage mesuré de la philosophie, et Russell, philosophe qui fait de la logique mathématique l'instrument de la philosophie. Les deux hommes se sont affrontés, sur la géométrie d'abord, sur l'arithmétique ensuite. Ce chapitre prolonge « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie », qui traite de la classification des sciences et du conventionnalisme de Poincaré ; on s'en tient ici à la polémique.",
        },
        {
          b: "histoire",
          titre: "Chronologie des deux polémiques",
          t: [
            "1897 : Russell publie *An Essay on the Foundations of Geometry* (Cambridge University Press), d'inspiration kantienne. Poincaré en fait la critique en 1899 dans la *Revue de métaphysique et de morale* (fondée en 1893 : c'est là que Russell, Poincaré et Couturat échangent), et Russell lui répond. Une lettre de Poincaré à Russell du 1er juin 1899 a été publiée dans les *Cahiers du Séminaire d'histoire des mathématiques* (Université Pierre et Marie Curie, n° 7, 1986) ; l'article de Schmid qui la présente est de 1986.",
            "1900 : au Congrès international de philosophie de Paris, Russell rencontre Peano ; il se consacre ensuite à la logique mathématique.",
            "1903 : Russell publie *The Principles of Mathematics* (Cambridge University Press) : logicisme, réalisme logique, abandon de Kant. En 1905 paraît à Paris, chez Alcan, *Les Principes des mathématiques* de Louis Couturat, exposé et défense des idées de Russell. Russell change donc fondamentalement de point de vue philosophique entre les deux livres, mais reste l'adversaire de Poincaré.",
            "1905-1906 : Poincaré attaque la « logistique » dans la *Revue de métaphysique et de morale* ; Couturat répond (« Pour la logistique », 1906) ; Russell publie « Les paradoxes de la logique » (1906) dans la même revue.",
          ],
        },
        {
          b: "rem",
          titre: "Une correspondance",
          t: "Russell et Couturat (1868-1914), logicien et historien de la logique, ont échangé de 1897 à 1913 près de cinq cents lettres et cartes, en français : une correspondance presque complète est conservée aux Archives Russell de l'Université McMaster (Hamilton, Ontario) ; celle avec Whitehead a presque entièrement disparu. Elle documente la genèse des *Principles* (1903) et de *Principia Mathematica* (Whitehead et Russell, trois volumes, 1910-1913), mais aussi le rejet de l'idéalisme, l'affaire Dreyfus, la guerre des Boers ou l'Entente cordiale. Ira Grattan-Guinness a publié, pour la correspondance avec Jourdain, *Dear Russell, Dear Jourdain* (Duckworth, 1977), et fait remarquer que les archives n'ont pas d'équivalent pour Jourdain. L'ouvrage *Principia Mathematica* est en trois volumes (1910, 1912, 1913), non en un seul.",
        },
        { b: "h", t: "Première polémique : les postulats de la géométrie" },
        {
          b: "p",
          t: "Dans l'*Essay* de 1897, Russell tient, avec Kant, que la géométrie repose sur des conditions *a priori*. Il ne reconnaît comme vraies géométries que celles à courbure constante (euclidienne, hyperbolique, elliptique), et il les ordonne par leurs fondements : la géométrie projective, fondée sur quelques axiomes (homogénéité de l'espace, nombre fini de dimensions, existence de la distance), est première ; les géométries métriques en sont des spécifications. Il y garde un ancrage partiellement empirique pour l'espace euclidien à trois dimensions. Il cherche à atteindre par ses définitions des **individus** mathématiques (points, droites) plutôt que des structures. La hiérarchie est, selon Schmid, la projection d'idées philosophiques d'origine kantienne.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Poincaré : conventions", t: "Les axiomes de la géométrie ne sont ni des vérités *a priori* ni des faits d'expérience : ce sont des conventions, des **définitions déguisées**. Le cinquième postulat d'Euclide (par un point extérieur à une droite passe une unique parallèle) définit implicitement la droite et la distance. Aucune expérience ne tranche entre géométries : toute expérience porte sur une géométrie associée à une physique. On choisit la géométrie la plus commode, ici l'euclidienne. Il traite aussi la géométrie d'Euclide comme un modèle pour les non euclidiennes (et réciproquement)." },
            { titre: "Russell (1897-1899) : fondements", t: "Un fondement partiellement empirique de l'espace euclidien à trois dimensions subsiste ; les géométries se hiérarchisent selon leurs fondements (la projective fonde les autres) ; il n'y a pas de mesure commune entre euclidienne et non euclidiennes, donc l'euclidienne ne peut modéliser les autres ; on doit préférer des **définitions nominales** aux définitions par postulats, qui lui paraissent circulaires : définir la distance par le cinquième postulat présuppose déjà la distance." },
          ],
        },
        {
          b: "ex",
          titre: "Le monde-disque de Poincaré",
          t: "Imagine des êtres plats vivant dans une boule d'espace euclidien où la température décroît du centre vers la surface, et où toutes les longueurs se contractent avec la température. Leurs règles, leurs corps et la lumière se contractent aussi : ils ne peuvent rien mesurer de la contraction, qui est invisible pour eux. Ils décriront leur monde comme infini et non euclidien (c'est le disque de Poincaré). Le même monde se décrit donc comme une géométrie non euclidienne à physique simple, ou comme une géométrie euclidienne à physique compliquée. Ce qui est mis à l'épreuve n'est jamais la géométrie seule, mais l'ensemble géométrie-physique ; ce qui est préféré est question de commodité. L'exemple prépare le lien avec Duhem (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        {
          b: "rem",
          titre: "Définition déguisée et définition implicite",
          t: "L'expression « définition déguisée » vise une idée que David Hilbert a rendue célèbre avec ses *Grundlagen der Geometrie* (1899) : les axiomes d'une géométrie définissent *ensemble* les termes primitifs (« point », « droite », « entre ») par les relations qu'ils déterminent, sans qu'on ait à les saisir d'avance. Frege, dans sa correspondance avec Hilbert (1899-1900), objecte qu'un axiome est une vérité sur des objets déjà donnés, non une définition. L'objection de circularité attribuée à Russell (la distance ne peut se définir par un postulat qui la suppose) suppose qu'on lise le postulat de cette façon ; elle disparaît si l'on lit tout le système comme une définition simultanée. La question de savoir si un système d'axiomes définit ou affirme est l'un des points vifs de la philosophie des mathématiques.",
        },
        {
          b: "piege",
          titre: "Ne pas faire de Russell l'allié de Poincaré",
          t: "Sur les fondements de la géométrie, Russell (1897-1899) est un adversaire de Poincaré. Le désaccord s'atténue ensuite : dans les *Principles* (1903), Russell distingue la géométrie pure (hypothético-déductive, ses axiomes sont des hypothèses dont on tire les conséquences) de la géométrie appliquée (une question empirique, que l'expérience tranche en physique). Cela le rapproche de la partition de Poincaré entre convention mathématique et choix physique, sans effacer la divergence sur le statut des définitions. Dans ses souvenirs philosophiques, Russell tiendra d'ailleurs son *Essay* de 1897 pour dépassé.",
        },
        { b: "h", t: "Seconde polémique : le nombre et la récurrence" },
        {
          b: "p",
          t: "La seconde querelle porte sur le **raisonnement par récurrence** (induction complète) : de « la propriété vaut pour 0 » et « si elle vaut pour n, elle vaut pour n + 1 », conclure qu'elle vaut pour tout entier. Voir son usage comme technique de preuve dans « Raisonnements mathématiques » (logique « Logique des prédicats »).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Poincaré : jugement synthétique a priori", t: "La récurrence est un jugement synthétique *a priori* au sens de Kant, qui exprime le pouvoir de l'esprit de concevoir la répétition indéfinie d'un même acte. Elle permet de franchir d'un seul geste une infinité de cas : c'est ce qui sépare les mathématiques de la logique pure (*La Science et l'hypothèse*, 1902, chap. I). Le raisonnement mathématique ne se réduit pas à la déduction logique." },
            { titre: "Russell (et Couturat) : définition du nombre fini", t: "La récurrence n'est qu'une définition : est **fini** (nombre naturel) ce qui possède toutes les propriétés héréditaires de 0. Elle est donc analytique, et l'arithmétique se ramène à la logique (logicisme). On préfère les définitions nominales aux définitions par postulats, notamment pour définir le nombre naturel." },
          ],
        },
        {
          b: "p",
          t: "On observe une **inversion apparente des rôles** : le savant (Poincaré) défend un principe synthétique *a priori*, tandis que le philosophe (Russell) invoque la logique mathématique. Schmid l'explique ainsi : Russell a « changé de cartes » entre 1897 et 1903 pour donner à sa préférence constante pour les définitions nominales un fondement philosophique nouveau, le réalisme logique. Cela éclaire aussi la proximité de certaines philosophies, notamment anglo-saxonnes, avec l'épistémologie.",
        },
        {
          b: "rem",
          titre: "Le cercle vicieux et l'impredicativité",
          t: "Dès 1905-1906, Poincaré identifie la source des paradoxes dans les définitions qui font appel à une totalité dont l'objet défini fait partie (les définitions dites plus tard **imprédicatives**) : un cercle vicieux. Russell adopte le « principe du cercle vicieux » (tout ce qui concerne la totalité d'une collection ne peut en faire partie) comme guide de sa théorie des types ; il en fait explicitement état en 1908. Sur le fond, la leçon de Poincaré a été retenue, même si sa conception de la récurrence a été rejetée par les logicistes.",
        },
        {
          b: "rem",
          titre: "La récurrence aujourd'hui",
          t: "Dans l'arithmétique de Peano du premier ordre (voir « Théories et modèles » de la logique « Logique des prédicats »), la récurrence est un **schéma d'axiomes** (une infinité d'axiomes, un par formule), non une définition. Dans le second ordre, elle devient un axiome unique ou une définition à l'aide d'un quantificateur sur les propriétés : « x est un entier si x possède toute propriété contenant 0 et close par successeur ». C'est précisément la définition de Russell et Frege, et le débat renaît : cette quantification sur les propriétés est-elle encore de la logique ? Voir « Est-ce encore de la logique ? » (logique « Second ordre et ordre supérieur »). Les théorèmes de Gödel (voir « Les théorèmes d'incomplétude », logique « Métathéorie ») limitent d'ailleurs tout espoir de décider toute vérité arithmétique à partir d'une liste calculable d'axiomes.",
        },
        {
          b: "rem",
          titre: "Ce que l'infini mathématique apporte à la théologie",
          t: "La récurrence parle d'une règle valable pour tout entier sans se prononcer sur un infini actuel : elle manie l'infini en puissance. Les débats du *kalām* sur l'impossibilité d'une série infinie d'événements passés (*tasalsul*, régression à l'infini) portent sur l'infini actuel ; il faut garder les deux distincts. On y revient dans le domaine « Philosophie de la nature », notamment « Création du monde : ḥudūth et qidam ». Cette distinction évite les deux raccourcis : opposer à l'argument théologique que les mathématiciens manient l'infini sans crainte, ou l'étendre à toute régression sans examen.",
        },
        { b: "h", t: "Poincaré n'a jamais été un conventionnaliste pur" },
        {
          b: "p",
          t: "Le conventionnalisme de Poincaré a des limites qu'il a lui-même tracées. Édouard Le Roy (1870-1954), philosophe et mathématicien, soutient en 1899-1901 un « conventionnalisme radical » : la science tout entière, y compris les faits scientifiques, serait un ensemble de conventions commodes. Poincaré lui répond dans *La Valeur de la science* (1905) : ce qu'on choisit par convention, c'est le **langage** dans lequel on énonce les faits, non le fait brut ; un fait scientifique est la traduction d'un fait brut dans un langage conventionnel. Il se bat donc aussi contre ce relativisme, parce qu'il croit à l'esprit et à l'expérience. Cette réserve (le choix de la géométrie est libre, le choix du résultat d'une mesure ne l'est pas) évite de confondre son conventionnalisme avec un relativisme.",
        },
        { b: "h", t: "Russell devant les faits" },
        {
          b: "p",
          t: "Schmid lit dans l'évolution de Russell une philosophie qui fait une place originale aux **faits** de la science et de la vie quotidienne, qui s'imposent à elle de l'extérieur : la philosophie se règle sur eux et ne les fonde ni ne les légitime. Cela s'oppose à la philosophie classique, qui cherche à fonder la science. Elle rapproche cette position de deux principes russelliens : les **relations externes** (une relation entre deux termes n'altère pas leur nature, contre l'idéalisme de Bradley) et le refus de la cohérence comme critère de vérité. La philosophie de Russell devient ainsi une structure capable d'accepter les faits sans les déformer.",
        },
        {
          b: "histoire",
          titre: "Les rencontres philosophiques de Russell",
          t: "Russell est formé à Cambridge (1890-1894) auprès de James Ward, de G. F. Stout et de J. M. E. McTaggart, qui l'initient à Kant et à Hegel. Sous l'influence de G. E. Moore, qu'il avait lui-même orienté vers la philosophie, il rompt vers 1898 avec l'idéalisme au profit d'un empirisme analytique des relations externes. Il lit Whitehead sur le monde physique, retourne à Platon pour fonder un réalisme des termes et des relations, et abandonne progressivement ce qu'il appelle son pythagorisme (*My Philosophical Development*, 1959). Les jalons et leurs dates sont ceux de la biographie standard ; la source n'en donne que l'ordre.",
        },
        {
          b: "retenir",
          t: [
            "Géométrie : Poincaré (conventions, définitions déguisées, commodité) contre Russell de 1897 (fondements kantiens, définitions nominales, hiérarchie projective) ; le désaccord s'atténue dans les *Principles* (1903).",
            "Nombre : la récurrence est un jugement synthétique *a priori* pour Poincaré ; une définition du nombre fini pour Russell, d'où la thèse logiciste.",
            "Poincaré identifie le cercle vicieux des définitions imprédicatives ; Russell en fait un principe de la théorie des types.",
            "Poincaré n'est pas un conventionnaliste radical : on convient du langage des faits, non des faits bruts (réponse à Le Roy, 1905).",
          ],
        },
      ],
    },
    {
      id: "logicisme",
      titre: "Logicisme et fondements",
      blocs: [
        {
          b: "p",
          t: "Cette section prolonge la seconde polémique en regardant la thèse de Russell pour elle-même. Elle part du projet de fonder rigoureusement le discours scientifique autrement que par les moyens classiques de la philosophie, en recourant à la logique mathématique.",
        },
        {
          b: "def",
          titre: "logicisme",
          t: [
            "Le **logicisme** est la thèse selon laquelle les mathématiques (au moins l'arithmétique, éventuellement l'analyse) se réduisent à la logique : (i) tout concept mathématique se définit par des concepts purement logiques ; (ii) tout théorème mathématique se démontre à partir de lois purement logiques. Ses défenseurs principaux sont Gottlob Frege (*Les fondements de l'arithmétique*, 1884 ; *Grundgesetze der Arithmetik*, 1893 et 1903) et, sous une autre forme, Bertrand Russell et Alfred North Whitehead (*Principia Mathematica*, 1910-1913). La thèse semble découler presque de soi du projet de fonder les mathématiques par la logique ; son examen détaillé est tout autre chose.",
          ],
        },
        {
          b: "p",
          t: "Le projet de Frege et son ressort (la nouvelle langue conceptuelle qui évite toute lacune) sont exposés dans « Au-delà des propositions » (logique « Logique des prédicats ») ; ses suites contemporaines, le néologicisme, dans « Est-ce encore de la logique ? » (logique « Second ordre et ordre supérieur »). On n'y revient pas.",
        },
        {
          b: "histoire",
          titre: "1900, Paris : le tournant de Russell",
          t: "Au congrès international de philosophie de Paris (1900), Russell rencontre Peano et découvre sa notation et son précision logique. Il se consacre dès lors à la logique mathématique, qui lui paraît pouvoir à la fois rendre rigoureux le discours scientifique et donner à la philosophie sa méthode scientifique (l'analyse logique). Il en tirera, dans *Our Knowledge of the External World* (1914), un programme de « méthode scientifique en philosophie ».",
        },
        { b: "h", t: "La Contradiction : problème de la philosophie ou des mathématiques ?" },
        {
          b: "p",
          t: "En cherchant à fonder l'arithmétique sur la théorie des classes, Russell découvre en 1901 la contradiction qui porte son nom (la classe des classes qui ne se contiennent pas elles-mêmes) ; il la communique à Frege en 1902, au moment où le second volume des *Grundgesetze* est sous presse. La loi fondamentale V de Frege, qui l'implique, doit être abandonnée. Voir le détail de la contradiction dans « Les paradoxes des ensembles » (logique « Paradoxes et vérité »). Schmid souligne que, pour Russell, la Contradiction est un problème de **tous les savoirs**, non seulement de la logique : ce qui empêche de penser vrai concerne aussi bien les sciences que la philosophie. Il fallait une solution qui évite le cercle sans induire en erreur sur les référents. Elle y a consacré près de dix ans de recherche (*Le Problème de Russell*, dans *La Non-philosophie des contemporains*, Kimé, 1995).",
        },
        {
          b: "p",
          t: "La solution de Russell, la **théorie des types** (esquissée en 1903, développée en 1908), range les objets en niveaux : des individus, puis des classes d'individus, puis des classes de classes, et interdit de mélanger les niveaux. Voir « Types et ordre supérieur » (logique « Second ordre et ordre supérieur »). Mais que *signifie* cette hiérarchie ? Schmid pose la question en la laissant ouverte.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Lecture technique", t: "La théorie des types est une façon mathématiquement rigoureuse de formuler les définitions des objets mathématiques en évitant les cercles. Elle a des rivales (la théorie des ensembles de Zermelo, les types simples de Church) ; sa valeur est affaire d'efficacité." },
            { titre: "Lecture philosophique", t: "Elle est inspirée par une décision philosophique : distinguer les termes et les relations, les individus et les propriétés, comme appartenant à des catégories d'être différentes. La hiérarchie exprime alors des distinctions réelles." },
          ],
        },
        {
          b: "rem",
          titre: "Gödel sur Russell",
          t: "Dans « La logique mathématique de Russell » (1944), Kurt Gödel loue la clarté de Russell et fait la part de ce que son système emprunte à la logique et de ce qu'il suppose d'ontologie ; il remarque que le principe du cercle vicieux n'a de force que si l'on tient les entités pour construites par nous : un réaliste logique, pour qui les classes existent indépendamment de nos définitions, peut accepter des définitions imprédicatives. La lecture philosophique des types dépend donc de l'ontologie qu'on adopte.",
        },
        { b: "h", t: "Ce qui fait difficulté dans la réduction" },
        {
          b: "liste",
          items: [
            "**L'axiome de l'infini** : *Principia* ont besoin de supposer qu'il existe une infinité d'individus ; cette existence ressemble à un fait du monde, non à une loi logique.",
            "**L'axiome de réductibilité** : introduit pour rendre utilisable la théorie ramifiée des types, il paraît *ad hoc* ; Ramsey (1925) propose de l'éliminer en abandonnant la ramification des types, au prix de laisser aux paradoxes sémantiques un autre traitement.",
            "**L'axiome du choix** (axiome multiplicatif) : lui aussi non évidemment logique.",
            "**Les théorèmes de Gödel** (1931) : aucune théorie récursivement axiomatisée et cohérente qui contient l'arithmétique ne démontre toutes les vérités arithmétiques ; l'idée d'une réduction complète et décidable s'en trouve brisée. Voir « Les théorèmes d'incomplétude » (logique « Métathéorie »).",
          ],
        },
        {
          b: "rem",
          titre: "Une thèse schématique",
          t: "Hilary Putnam (*Philosophy of Logic*, 1971 ; *Philosophie de la logique*, trad. P. Peccatte, L'Éclat, 1996) fait remarquer à quel point la réduction du travail de Russell et de Whitehead à la formule « les mathématiques se réduisent à la logique » est schématique : leurs *Principia* reposent sur une théorie des classes et des types dont le caractère logique est discuté, et comportent des choix (axiome de l'infini, réductibilité) que le slogan ne dit pas. Exposer le logicisme demande donc de distinguer la thèse et sa réalisation.",
        },
        {
          b: "piege",
          titre: "Logicisme et analyticité",
          t: "Si l'arithmétique est logique, elle est analytique, au sens de Frege (un énoncé est analytique quand sa preuve ne fait appel qu'à des lois logiques générales et à des définitions). Kant la tenait pour synthétique *a priori*. La discussion sur l'analytique et le synthétique est dans le chapitre « Les sources du savoir : perception, raison, a priori et innéité » du domaine « Théorie de la connaissance » ; le désaccord de Poincaré et de Russell sur la récurrence en est un cas.",
        },
        { b: "h", t: "La division de l'œuvre de Russell" },
        {
          b: "p",
          t: "Russell n'a pas cherché l'apparence d'unité : à côté de son œuvre logique et épistémologique, il a écrit des textes éthiques, politiques et pédagogiques, souvent traités comme de la vulgarisation. Schmid y voit l'effet d'une même volonté de respecter les faits, même les plus triviaux, sans les réinterpréter subjectivement ou philosophiquement : la philosophie se vide de ses objets et devient une règle de ce qui permet de distinguer le vrai du faux. La place de l'éthique, à l'extérieur de la philosophie, est alors un symptôme : l'éthique reviendra après coup, sous forme de problèmes (conséquences des produits technologiques). La philosophie de Russell n'est donc pas une logique des seules disciplines scientifiques, comme celle de Poincaré (classification, hiérarchie), mais une **logique complexe des relations** entre philosophie, logique, science et éthique. Ces vues sont une lecture de l'auteure ; la source ne cite pas de texte de Russell qui les établisse.",
        },
        {
          b: "retenir",
          t: [
            "Logicisme : définir les concepts mathématiques en termes logiques et démontrer les théorèmes à partir de lois logiques (Frege, Russell, Whitehead).",
            "Paradoxe de Russell (1901) : il ruine la loi V de Frege ; la théorie des types est une solution dont la portée (technique ou philosophique) reste débattue.",
            "Difficultés : axiomes de l'infini, de réductibilité et du choix ; théorèmes de Gödel ; caractère schématique de la thèse (Putnam).",
          ],
        },
      ],
    },
    {
      id: "ordres",
      titre: "Distinction des ordres et description empirique de l'épistémologie",
      blocs: [
        {
          b: "p",
          t: "Comment décrire la science sans la déformer ? L'épistémologie se donne volontiers pour un discours neutre qui rapporte ce que font les scientifiques. Schmid soutient qu'une telle neutralité est impossible, et en tire une proposition : distinguer des **ordres**. Cette section rassemble ses thèses, avec des objections.",
        },
        { b: "h", t: "L'épistémologie, discours de l'entre-deux" },
        {
          b: "p",
          t: "Selon Schmid, l'épistémologie est marquée par ses origines historiques dans sa conception de la science et de la technologie : née dans des conditions précises (physique du début du XXe siècle, logique mathématique), elle a fixé sa façon de penser « la science ». Son champ réel est l'**entre-deux** : un discours quasi universel qui se spécialise dans les passages entre ordres différents, c'est-à-dire dans des **mixtes** (philosophie et science, science et technique, technique et éthique). Cette fonction se soutient d'une fonction de l'**exemple** : un cas d'un ordre représente un ordre du savoir pour un autre.",
        },
        {
          b: "def",
          titre: "sens commun épistémologique",
          t: [
            "Le **sens commun épistémologique** est l'ensemble de caractérisations partagées qui permet de passer de la science à la philosophie sans médiation. Il se présente souvent comme généralisation d'un fragment de savoir (une théorie physique étendue à toute la science, voire à l'univers). L'épistémologie en est l'équivalent d'un nouveau sens commun, qui permet la mise en relation continue de la philosophie et des sciences.",
          ],
        },
        {
          b: "p",
          t: "Poincaré en offre le contre-exemple. Henri Poincaré (1854-1912), mathématicien, physicien et philosophe des sciences (*La Science et l'hypothèse*, 1902 ; *La Valeur de la science*, 1905 ; *Science et méthode*, 1908), fait de la philosophie un moyen, non un but. Il connaissait Leibniz (il a annoté l'édition de la *Monadologie* procurée par Émile Boutroux) et Kant (son cours de cosmologie examine l'hypothèse kantienne de 1755, *Histoire générale de la nature et théorie du ciel*, sur la formation du système solaire), et il reconnaissait des concepts kantiens dans la matière scientifique elle-même. Pour lui, deux disciplines (science et philosophie) sont distinctes, coextensives et relativement transparentes l'une à l'autre ; surtout, toute généralisation d'un concept ou d'un principe particulier lui paraissait arbitraire hors d'un tableau d'ensemble de l'état des sciences.",
        },
        {
          b: "p",
          t: "Beaucoup de scientifiques contemporains font l'inverse : ils généralisent un concept de leur discipline (le gène, l'information, la complexité) et appellent cela « philosophie ». Cette généralisation n'est pas une description objective de la science, qui chercherait des critères pertinents pour rendre compte de la variété de ses productions ; Schmid y voit une « vulgarisation » du point de vue de Poincaré, et elle oblige à amender le concept d'objectivité (voir la section suivante).",
        },
        { b: "h", t: "Deux temps de l'argument" },
        {
          b: "liste",
          num: true,
          items: [
            "L'épistémologie est née comme discours de **proximité** entre science et philosophie : il fallait fabriquer un discours qui assure la continuité de l'une à l'autre.",
            "Pour lui donner un **sens positif**, il faut distinguer les ordres auxquels elle se rapporte (philosophie, technique, science).",
            "Mais en remplaçant la multiplicité par la discussion de thèses particulières, l'épistémologie réduit elle-même cette multiplicité à un cas particulier.",
            "Les ordres de la philosophie et de la science étant distincts, on peut imaginer des variations bien plus riches ; d'où l'étude de l'évolution de Russell et la comparaison des points de vue anglo-saxons et continentaux.",
          ],
        },
        {
          b: "thm",
          nom: "Hypothèse directrice de Schmid : l'épistémologie comme masque",
          t: "Les relations qu'une philosophie se donne avec les autres philosophies font **système** avec la façon dont elle pense son rapport aux sciences. L'épistémologie serait, pour la philosophie, le « masque » le moins spéculatif possible face aux sciences : elle rabat la synthèse et l'intuition sur des thèses discutables, travaille sur des exemples, et se juge « objective » parce qu'elle a un rapport direct à l'objet. C'est une thèse de l'auteure, non un fait ; elle invite à se demander quel rapport aux autres philosophies chaque épistémologie dissimule.",
        },
        { b: "h", t: "Il n'y a pas de description empirique des ordres" },
        {
          b: "p",
          t: "Toute description empirique ou historique de la science mêle des interprétations philosophiques et des usages techniques. On ne peut les démêler qu'en **postulant** la distinction philosophie, science, technique ; sans ce postulat, on ne peut presque rien dire de la science, de la philosophie ou de la technique sans les « métisser » les unes par les autres. L'histoire des sciences n'est jamais purement scientifique : elle contient de la philosophie et de la technique ; toute description empirique d'une discipline est déjà un mixte.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Décrire la science, c'est la recouvrir d'une structure philosophique (de concepts de l'épistémologue).",
            "Deux structures de natures différentes (la science, la philosophie) se recouvrent.",
            "Ce recouvrement suppose une hypothèse qui n'est pas elle-même issue de la science.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Aucune description épistémologique n'est purement objective : on atteint seulement un « artefact d'objectivité », fixé par des caractérisations minimales postulées. Schmid précise que ce n'est pas du relativisme : ces postulats ne sont pas arbitraires.",
        },
        {
          b: "piege",
          titre: "« On peut décrire la science sans aucune hypothèse philosophique »",
          t: "C'est faux selon Schmid, et la thèse est plus générale qu'elle ne paraît : une chronique de découvertes suppose déjà un choix de ce qui compte comme découverte, de ce qui est expérience ou théorie, de ce qui est « la science ». Le tri est déjà philosophique. Cette thèse rejoint celle de l'observation chargée de théorie (« Faillibilisme et histoire des réfutations »). L'adversaire dira que reconnaître un tri n'oblige pas à en faire un postulat transcendantal : on peut défendre un réalisme du sens commun sur ce qu'est une expérience.",
        },
        { b: "h", t: "Duhem-Quine transposé aux thèses épistémologiques" },
        {
          b: "p",
          t: "La thèse de **Duhem-Quine** (une hypothèse physique n'est jamais testée seule, mais avec un ensemble d'hypothèses auxiliaires ; si la prédiction échoue, on ne sait pas laquelle réviser ; Pierre Duhem, *La Théorie physique, son objet et sa structure*, 1906 ; W. V. Quine, « Les deux dogmes de l'empirisme », 1951) est exposée dans « Réfutabilité, démarcation et critique de la falsification » ; on ne la répète pas. Schmid la **transpose** à l'épistémologie elle-même : on ne peut pas non plus tester une thèse épistémologique isolément, donc on ne peut pas choisir une tendance contre une autre (vérification ou réfutabilité ; continuité ou ruptures et révolutions). Chacune fait voir des caractéristiques importantes du phénomène étudié, comme le remarque Gilles-Gaston Granger à propos du Cercle de Vienne (*La Vérification*, Odile Jacob, 1992).",
        },
        {
          b: "rem",
          titre: "Évaluer l'analogie",
          t: "L'argument est instructif mais incomplet. Pour : les grandes épistémologies (Carnap, Popper, Kuhn, Lakatos) éclairent chacune une facette de la science, et les départager sur un seul cas historique est difficile. Contre : l'holisme de Duhem concerne des énoncés testés ensemble contre des observations ; les thèses épistémologiques sont testées contre l'histoire des sciences, selon des procédés différents, et rien n'interdit que certaines s'en tirent mieux que d'autres (on peut montrer qu'une thèse échoue sur un épisode précis). Le pluralisme n'implique pas l'indifférence : il invite à demander pour chaque thèse ce qu'elle éclaire et ce qu'elle cache (voir « Paradigmes, incommensurabilité et choix des théories »).",
        },
        {
          b: "piege",
          titre: "De la preuve locale à un critère global",
          t: "Il faut distinguer la **preuve locale** (vérifier une hypothèse) et le **critère de la science** (ce qui fait qu'un énoncé est scientifique). Le problème de la preuve conduit à des difficultés quand on croit trouver dans chaque preuve locale la preuve de la science elle-même ; cela n'enlève rien à l'importance des vérifications dans les sciences, où la validation n'a pas à devenir un critère de la science entière. Inférer de la validité de preuves locales un critère global de scientificité est une faute de composition (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        { b: "h", t: "Les ordres et les mixtes" },
        {
          b: "cartes",
          items: [
            { titre: "Science", t: "Décrire le réel au moyen de concepts sans le transformer. Son critère est la possibilité d'une mise à l'épreuve (confirmation ou réfutation)." },
            { titre: "Technique", t: "Articuler des éléments hétérogènes selon une logique d'ensemble qui n'appartient à aucun d'eux." },
            { titre: "Philosophie", t: "Pensée du réel qui ne se réduit pas aux autres ordres ; elle se saisit indirectement par l'impossibilité de la réduction." },
            { titre: "Technologie", t: "Mélange de science et de technique sous l'horizon de la politique et de l'économie ; catégorie régulatrice, non concept." },
            { titre: "Éthique", t: "Ordre des fins et des responsabilités, qui revient après coup dans l'épistémologie et la technologie (produits technologiques, conséquences)." },
          ],
        },
        {
          b: "def",
          titre: "mixte",
          t: [
            "Un **mixte** est un mélange d'ordres : la technologie (science et technique) en est un. Schmid propose de ne plus appeler « vie quotidienne » le résidu qui n'est ni science, ni philosophie, ni technique, et de poser une identité non seulement de chacun des ordres, mais de leur mélange lui-même : chaque mixte aurait une identité.",
          ],
        },
        {
          b: "p",
          t: "L'épistémologie est alors le « **système** » de cette diversité : son unité instable est donnée par le jeu de l'ensemble de ses thèses ; elle est un système de thèses en tension et non une doctrine. Chaque ordre possède une forme d'objectivité (efficacité, rapport à l'identité qui le constitue), et l'épistémologie peut être traitée comme un cas limite du rapport de la philosophie à la science. Elle est, de plus, un effet de la distinction : la fonction de l'exemple (voir la section sur l'exemple) la fait passer d'un ordre à l'autre.",
        },
        { b: "h", t: "Philosophie analytique des sciences" },
        {
          b: "def",
          titre: "philosophie analytique des sciences",
          t: [
            "La **philosophie analytique des sciences** traite les questions épistémologiques par l'analyse logique et linguistique (Frege, Russell, Carnap, le Cercle de Vienne), question par question : cause, loi, explication, confirmation. Après Russell, il n'est plus possible, même empiriste, de ne pas voir l'importance de l'**organon** logique, c'est-à-dire de la structure logico-linguistique de la science. Ce style isole des questions particulières (analyticité, primat des termes sur les relations) et les traite jusque dans le détail, par contraste avec une philosophie « de style » plus continentale.",
          ],
        },
        {
          b: "histoire",
          titre: "Après 1945 : de la science au langage",
          t: "Après 1945, l'attention des philosophes analytiques passe de la science au langage ordinaire (Wittgenstein tardif, Austin, Ryle) : la science n'est plus le seul objet exemplaire de la philosophie, et la vérifiabilité (l'empirisme logique) cesse d'être le critère unique de signification. L'« événement » épistémologie, à la fois scientifique et philosophique, crée alors une place nouvelle pour la science dans la philosophie. Les classements sont fluctuants : certains rangent les philosophies analytiques dans l'épistémologie (Malherbe, *Épistémologies anglo-saxonnes*, PUF, 1981), d'autres dans l'empirisme logique (Jacob, *L'empirisme logique, ses antécédents, ses critiques*, Minuit, 1980).",
        },
        {
          b: "retenir",
          t: [
            "L'épistémologie est un discours de l'entre-deux et des mixtes ; elle fonctionne comme un « sens commun » reliant science et philosophie.",
            "Selon Schmid, aucune description de la science n'est purement empirique : elle suppose la distinction postulée des ordres (science, technique, philosophie, technologie, éthique).",
            "Duhem-Quine transposé : on ne peut isoler une thèse épistémologique ; chaque tendance éclaire un aspect ; objection : le pluralisme n'abolit pas la discrimination.",
            "Preuve locale et critère global de scientificité sont deux choses.",
          ],
        },
      ],
    },
    {
      id: "objectivite",
      titre: "Les conditions de l'objectivité",
      blocs: [
        {
          b: "p",
          t: "« Objectif » se dit de plusieurs choses : ce qui existe indépendamment de celui qui le regarde, ce sur quoi tous les observateurs s'accordent, ce qui est décrit sans parti pris. Les sciences sociales ont leurs problèmes propres, traités dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société » ; on traite ici l'objectivité **en général** : celle des sciences, celle de l'épistémologie qui les décrit, celle de la philosophie.",
        },
        { b: "h", t: "Objectivité forte, objectivité faible : d'Espagnat" },
        {
          b: "p",
          t: "Pour caractériser ce que la physique contemporaine exige de nous, Bernard d'Espagnat (*À la recherche du réel. Le regard d'un physicien*, Gauthier-Villars, 1979) distingue deux objectivités. Il y revient dans *Le Réel voilé* (1994).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objectivité forte", t: "Les propriétés des objets sont indépendantes de l'observateur et lui sont attribuables sans restriction. C'est l'idéal de la physique classique (la lune est là, que je la regarde ou non)." },
            { titre: "Objectivité faible", t: "On ne garantit que l'objectivité des **résultats intersubjectifs** (ce que tous les observateurs, placés dans les mêmes conditions, obtiendront), non celle des propriétés « en soi ». C'est, selon d'Espagnat, ce que permet la mécanique quantique." },
            { titre: "Réel voilé", t: "Position de d'Espagnat : il existe un réel indépendant, mais la science ne le saisit qu'à travers des structures dont on ne peut garantir qu'elles le reflètent. À distinguer d'un anti-réalisme." },
          ],
        },
        {
          b: "p",
          t: "Le débat sur le réalisme en physique quantique (Bitbol, d'Espagnat) est évoqué dans « Paradigmes, incommensurabilité et choix des théories » ; le réalisme et l'instrumentalisme sont étudiés dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». Ici l'intérêt est la forme de l'argument : quand on constate qu'un concept d'objectivité ne s'applique plus, on l'**amende** (de forte à faible).",
        },
        {
          b: "piege",
          titre: "Objectivité faible n'est pas subjectivité",
          t: "Un résultat intersubjectif n'est pas une opinion partagée. Il est reproductible par n'importe quel observateur compétent dans les mêmes conditions, et il est donc indépendant de l'idiosyncrasie de chacun. Il ne dit simplement pas plus que ce qu'il établit : le résultat, non la chose.",
        },
        { b: "h", t: "Refuser le raisonnement par amendements" },
        {
          b: "p",
          t: "Schmid juge insatisfaisante cette procédure par amendements (une objectivité « plus faible » aujourd'hui qu'avant). Elle suppose une objectivité propre à chaque ordre, sans avoir à l'amender, car les amendements n'ont lieu qu'entre deux schèmes qui se veulent « suffisants » : le physicien qui généralise sa discipline en philosophie doit amender, parce que sa généralisation n'est pas à la bonne place. L'objectivité n'est pas une quantité qu'on diminue ; chaque ordre a la sienne.",
        },
        { b: "h", t: "L'objectivité par caractérisations minimales" },
        {
          b: "thm",
          nom: "Plus la caractérisation est minimale, plus l'objectivité est solide",
          t: "Une description épistémologique ne peut être complètement objective : elle résulte du recouvrement de deux structures de natures différentes, et ce recouvrement suppose lui-même une hypothèse. Ses **caractérisations minimales** (ce qu'est la science, la technique, la philosophie) sont **postulées**, non empiriques mais « transcendantales ». Elles sont d'autant plus objectives (en un autre sens que l'objectivité empirique) qu'elles sont minimales et extra-épistémologiques, et d'autant plus riche est alors la variété des phénomènes qu'on peut décrire.",
        },
        {
          b: "p",
          t: "Pour que ce raisonnement ne soit pas pris pour du relativisme, Schmid précise que ces postulats **ne sont pas arbitraires** : ils servent à analyser et prolonger l'épistémologie tout en réduisant ses « illusions transcendantales ». Un exemple simple : la caractérisation minimale de la science comme « description du réel par des concepts, sans transformation du réel » est assez pauvre pour s'appliquer à la physique, à l'hydrodynamique et à la tribologie, tout en excluant ce qui est pure intervention ou pure spéculation.",
        },
        {
          b: "rem",
          titre: "Le concept de science ne ressemble pas à la science",
          t: "« Le concept de science ne ressemble pas à la science, pas plus qu'une équation ne ressemble à un phénomène naturel. » Conséquence : on ne doit pas chercher dans les caractérisations d'une épistémologie une description empirique de l'activité des laboratoires. Elles sont à juger par leur capacité à **ordonner** les descriptions. Un concept de science qui devrait ressembler à la pratique serait à la fois trop pauvre (il omettrait la variété) et trop riche (il énumérerait des cas), et il ne servirait plus à rien comme outil.",
        },
        { b: "h", t: "L'illusion transcendantale" },
        {
          b: "def",
          titre: "illusion transcendantale",
          t: [
            "Chez Kant (*Critique de la raison pure*, « Dialectique transcendantale »), l'**illusion transcendantale** est l'illusion naturelle et inévitable de la raison, qui prend les conditions subjectives de la pensée (ses exigences d'unité et de totalité) pour des propriétés des objets eux-mêmes. On la corrige sans la supprimer : comme l'illusion d'optique qui fait paraître le bâton brisé dans l'eau, elle persiste même quand on la connaît.",
            "Schmid reprend le mot pour désigner la tentation de passer d'une caractérisation à une totalité : traiter la technologie comme un tout qui comprend la science, prendre une généralisation locale pour la nature de la science, voir dans l'épistémologie la fin de la philosophie. Ces illusions sont **inévitables mais réductibles** ; il vaut la peine de les réduire même partiellement, notamment devant des mouvements syncrétiques et de tendance sectaire du type du New Age.",
          ],
        },
        { b: "h", t: "Identité transcendantale et équivalence transcendantale" },
        {
          b: "p",
          t: "Schmid postule que chaque ordre (science, technique, philosophie, éthique) a une **identité** à lui-même. Le « nous postulons une identité qui nous assure de l'objectivité des sciences » ne vise pas à fonder la science, mais à lui reconnaître son autonomie : ce n'est pas la division ou la synthèse du concept de science entre théorie et expérience qui lui donne son objectivité, mais son rapport à une identité strictement transcendantale. Cette identité donne leur réalité aux distinctions des ordres.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les propositions de la science et celles de la vie quotidienne sont hétérogènes empiriquement.",
            "Pour comprendre leur contenu, on n'a pas besoin de rapporter chacune à un fait précis.",
            "On les rapporte à une identité commune, transcendantale (la même que celle des sciences de l'ingénieur).",
            "Donc elles sont **transcendantalement équivalentes**, sans être identifiées.",
          ],
        },
        {
          b: "thm",
          nom: "Identité transcendantale n'est pas identification empirique",
          t: "Les faits de la science et ceux de la vie courante restent différents et hétérogènes ; ils partagent seulement une identité de condition. La plus-que-spécificité de chaque ordre n'a pas besoin de preuve factuelle généralisée : il n'est pas nécessaire que les preuves d'existence empirique de la science soient des preuves de son essence réelle (son identité de science). Cette identité est à la fois une solution au problème des critères de la science (plutôt qu'un critère de plus) et une façon de donner un statut à la multiplicité autre que le relativisme ou les variantes du nihilisme. Schmid la présente comme un postulat, et la notion est difficile : elle doit être maniée avec prudence.",
        },
        { b: "h", t: "L'opacité de l'application" },
        {
          b: "p",
          t: "Un point reste obscur : on identifie la science par des critères, mais on ne sait pas pourquoi elle s'applique si bien au réel. De même, on connaît l'hétérogénéité des termes que la technique met en relation, mais aucun *logos* ne dit leur articulation, qui reste opaque au discours analytique. La vie quotidienne suppose elle aussi une opacité dans les raisons de nos croyances. Schmid en fait une raison de ne pas demander à la philosophie plus que sa caractérisation minimale.",
        },
        {
          b: "def",
          titre: "efficacité déraisonnable des mathématiques",
          t: [
            "L'expression est d'Eugene Wigner (« The Unreasonable Effectiveness of Mathematics in the Natural Sciences », 1960) : pourquoi des structures mathématiques inventées sans souci d'application décrivent-elles le monde physique avec une telle précision ? La source ne cite pas Wigner ; le rapprochement est naturel, et on le retient pour fixer les idées. Les réponses classiques : le **platonisme** (les mathématiques décrivent un monde d'objets dont le monde physique participe), l'**empirisme** (les mathématiques abstraient de l'expérience et ne sont efficaces que par ce qu'elles lui doivent), le **conventionnalisme** (c'est nous qui choisissons des structures qui conviennent), le **réalisme structural** (la science saisit des structures, non des essences).",
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "L'ordre et l'intelligibilité du monde ont une longue histoire dans la pensée musulmane : Averroès (Ibn Rushd, XIIe siècle, *Al-Kashf ʿan manāhij al-adilla*) distingue l'argument de la providence (*dalīl al-ʿināya*, l'ordre du monde convient à l'homme) et celui de l'invention (*dalīl al-ikhtirāʿ*, la production du vivant à partir de l'inerte). La question de Wigner prolonge cette réflexion sans la remplacer : elle en montre à la fois la force (l'efficacité des mathématiques n'est pas triviale) et la limite (la question reste ouverte, et plusieurs réponses non théistes existent). Il appartient au théologien de dire pourquoi il juge la réponse théiste la meilleure, non de la déduire du seul fait de l'efficacité.",
        },
        {
          b: "rem",
          titre: "Distinguer les ordres : une protection contre le concordisme",
          t: "Schmid donne à sa distinction des ordres une portée de protection intellectuelle : les illusions transcendantales sont inévitables mais réductibles, et les syncrétismes en profitent ; distinguer les ordres du savoir permet de les réduire. La remarque s'applique à toute pensée qui mêle science, philosophie et religion. En théologie, elle invite à ne pas lire un texte révélé comme un traité scientifique ni, à l'inverse, à lui faire « confirmer » une théorie physique : une théorie scientifique est révisable (voir « Faillibilisme et histoire des réfutations »), et l'on ferait dépendre le texte de ses fluctuations. Certains auteurs défendent au contraire un « miracle scientifique » (*iʿjāz ʿilmī*) du Coran ; on peut examiner leurs arguments cas par cas, avec les outils des chapitres précédents (réfutabilité, corroboration), sans les rejeter ni les accueillir d'avance.",
        },
        { b: "h", t: "L'objectivité en philosophie" },
        {
          b: "p",
          t: "La philosophie a-t-elle une objectivité ? La croyance en l'objectivité philosophique s'appuie sur la distinction des ordres : des identités et des distinctions qui ne se présentent pas dans l'empiricité, mais permettent d'éviter les « illusions transcendantales totalisantes ». Schmid soutient qu'il est impossible de faire une description empirique de la philosophie qui ne la mélange à un ordre auquel elle ne se réduit pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le langage", t: "Le langage « naturel » : la philosophie s'écrit dans une langue qu'elle ne maîtrise pas." },
            { titre: "L'écriture", t: "Rupture des illusions transcendantales dues aux continuités du discours : le texte oblige à des découpages, à des pauses." },
            { titre: "La technique", t: "Dans sa syntaxe d'articulation ou d'unité des contraires : la philosophie articule des termes hétérogènes." },
            { titre: "La science", t: "La volonté de rendre compte de son objet." },
            { titre: "La métaphysique", t: "Le rapport à la transcendance." },
          ],
        },
        {
          b: "p",
          t: "Le problème de la caractérisation minimale de la philosophie ne se pose pas sous la même modalité que pour la science ou la technique : on sait identifier la science (critères), mais on ne sait pas pourquoi elle s'applique si bien au réel ; on sait l'hétérogénéité des termes de la technique, mais rien ne dit leur articulation. La **philosophie**, de son côté, rend clair et authentique la pensée du réel, mais par là même elle échappe, vire à l'aporie et au questionnement interminable. Elle ne se saisit qu'indirectement, par l'impossibilité de la réduire aux autres ordres. Ses thèmes principaux sont l'**objectivité** et l'**altérité** : comment distinguer des contraires tout en assurant leur unité ou le passage de l'un à l'autre.",
        },
        {
          b: "p",
          t: "Deux postures philosophiques se distinguent : d'un côté, des philosophes élaborent une philosophie qui joue pour les faits de la science et de la vie quotidienne le rôle d'un **cadre objectif** ; de l'autre, certains cherchent à problématiser la différence entre la philosophie et les autres ordres. On peut penser à Russell pour la première posture, à Derrida et à Deleuze pour la seconde.",
        },
        {
          b: "retenir",
          t: [
            "Objectivité forte (propriétés indépendantes de l'observateur) et faible (résultats intersubjectifs) : d'Espagnat ; Schmid refuse de n'y voir qu'un amendement progressif.",
            "Plus la caractérisation est minimale, plus l'objectivité qu'elle donne est solide, et plus riche la variété des phénomènes décrits ; ces postulats ne sont pas arbitraires.",
            "Illusion transcendantale (Kant) : inévitable, mais réductible ; identité transcendantale : équivalence sans identification.",
            "Distinguer les ordres protège du syncrétisme (New Age) et, en théologie, du concordisme.",
          ],
        },
      ],
    },
    {
      id: "rhetorique",
      titre: "Rhétorique transcendantale et analogie",
      blocs: [
        {
          b: "p",
          t: "Dernier thème, qui touche la manière d'écrire la philosophie des sciences : le rôle de l'**exemple**, de l'**analyse** et de l'**analogie**. Schmid s'y est intéressée dès sa thèse sur Poincaré, à la façon dont il posait ses thèses philosophiques et les mettait en rapport avec le matériau scientifique. Le chapitre « Métaphore, exemple et rhétorique de la philosophie » (domaine « Philosophie du langage ») étudie le statut de l'exemple et de la métaphore en philosophie ; on s'en tient ici à ce qui touche l'épistémologie.",
        },
        { b: "h", t: "L'exemple comme preuve, l'exemple comme limite" },
        {
          b: "cartes",
          items: [
            { titre: "Usage « preuve »", t: "En épistémologie, l'exemple prouve ou illustre la thèse : une donnée des sens pour les propositions de base, un épisode historique pour une thèse sur le progrès. Le sens commun épistémologique requiert l'exemple comme preuve. Russell a donné un sens philosophique à cet usage en affirmant que certaines propositions se rapportent aux données des sens ou à l'expérience." },
            { titre: "Usage « limite »", t: "En philosophie, l'exemple explore les limites d'une notion : on cherche le cas qui la met en défaut. Contre « tout ce qui est vrai est utile », un diagnostic exact mais tardif est vrai et inutile." },
          ],
        },
        {
          b: "rem",
          titre: "L'analyse de Russell, l'exemple de Poincaré",
          t: "L'analyse (décomposer un énoncé en termes, selon le primat des termes sur les relations) joue chez Russell le rôle que l'exemple joue chez Poincaré : intervenir localement, brièvement, sur un point particulier, donner au texte un aspect spécialisé. Dans les deux cas, la preuve est locale, et la thèse d'ensemble se soutient de l'accumulation de ces interventions. La différence entre philosophie et épistémologie n'est d'ailleurs pas toujours claire ; elle tient pour une part à ce rôle de l'exemple.",
        },
        {
          b: "def",
          titre: "rhétorique transcendantale",
          t: [
            "Au sens de Schmid, la **rhétorique** est la mise en œuvre du langage, du discours et de la syntaxe dans leurs rapports aux autres ordres ; elle ne se confond ni avec le langage, ni avec le discours, ni avec la syntaxe. Une **rhétorique transcendantale** est la condition de l'objectivité philosophique par la mise en rapport à l'altérité. C'est un concept de l'auteure ; il faut le lire comme une proposition de travail.",
          ],
        },
        { b: "h", t: "Une symétrie : exemple et métaphore, théorie et expérience" },
        {
          b: "p",
          t: "L'opposition entre l'exemple et la métaphore en philosophie présente le même statut que la séparation entre expérience et théorie en épistémologie : la même force, et les mêmes limites. Dans les deux cas, un couple de contraires est posé pour être ensuite surmonté par une synthèse que Schmid cherche à éviter (voir la section sur l'identité des sciences de l'ingénieur).",
        },
        {
          b: "p",
          t: "Elle voit aussi une symétrie entre deux traditions. Les philosophes anglo-saxons font une place importante aux considérations épistémologiques et considèrent parfois leur philosophie comme un cadre objectif pour comprendre les sciences. Pour les Français, le concept de science est déjà philosophique ou métaphysique : Jacques Derrida (*De la grammatologie*, 1967) fait un usage presque stratégique du concept de science dans la déconstruction ; Gilles Deleuze (*Différence et répétition*, 1968 ; avec Félix Guattari, *Qu'est-ce que la philosophie ?*, 1991) propose une généalogie philosophique des sciences, philosophie et science étant deux ordres différents, à la façon de Spinoza.",
        },
        {
          b: "def",
          titre: "déconstruction",
          t: [
            "La **déconstruction** (Derrida) est une lecture qui met en évidence les oppositions hiérarchisées d'un texte (parole et écriture, nature et culture, intelligible et sensible), puis leur instabilité : le terme dominé est nécessaire à la définition du terme dominant. Elle n'est ni une destruction ni une critique au sens usuel.",
          ],
        },
        {
          b: "ex",
          titre: "L'abeille et l'orchidée",
          t: "Deleuze se présente comme empiriste. Lorsqu'il évoque quelque chose comme un exemple, c'est bien plus une **rencontre** qu'un cas. L'abeille et l'orchidée (Deleuze et Guattari, *Mille plateaux*, 1980) ne sont pas deux illustrations d'une règle : l'orchidée imite l'abeille et l'abeille propage l'orchidée, chacune devient ce qu'elle est par l'autre, un **devenir réciproque** et non une comparaison. Il en va de même du cheval et de l'étrier. À ne pas confondre avec un exemple illustratif, qui suppose la règle déjà connue.",
        },
        { b: "h", t: "Prudence dans les analogies" },
        {
          b: "p",
          t: "Schmid avertit que les analogies d'un domaine à l'autre sont dangereuses, « comme le savaient les classiques ». Elle ne cherche pas à calquer sur la philosophie une question littéraire, ni à montrer comment le philosophe cherche à persuader ses contradicteurs. Cette précaution rejoint la méthode de Hesse (analogie positive, négative, neutre) : une analogie de domaine à domaine est un outil, à utiliser en connaissant ses limites.",
        },
        {
          b: "retenir",
          t: [
            "L'exemple a deux usages : preuve (épistémologie) et exploration des limites (philosophie).",
            "L'analyse de Russell et l'exemple de Poincaré jouent le même rôle : interventions locales qui soutiennent une thèse d'ensemble.",
            "Rhétorique transcendantale (concept de Schmid) : mise en rapport du discours aux autres ordres, condition d'objectivité philosophique.",
            "Prudence : une analogie n'est pas une preuve ; elle se dit avec ses limites.",
          ],
        },
      ],
    },
    {
      id: "lectures",
      titre: "Lectures et références",
      blocs: [
        {
          b: "p",
          t: "Les études d'Anne-Françoise Schmid sont à l'origine de ce chapitre ; on peut les compléter par les ouvrages ci-dessous, rangés par thème. Ne sont retenus que les titres que la source donne ou que la littérature de référence confirme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Poincaré, Russell, Couturat", t: "Schmid, *Une philosophie de savant. Henri Poincaré et la logique mathématique* (Maspero, 1978 ; thèse de l'Université de Neuchâtel), le texte le plus enseignable de l'auteure. Édition de la correspondance inédite Russell-Couturat (1897-1913). Articles dans les *Annales de l'École normale supérieure* (1983), *Dialectica* 37 (1983) et *Hermès* 7 (1990, numéro « Russell : de la logique à la politique », coordonné avec François Clementz). Colloque Couturat (Paris, 8-9 juin 1977). Grattan-Guinness, *Dear Russell, Dear Jourdain* (1977)." },
            { titre: "Philosophie et épistémologie anglo-saxonnes et françaises", t: "Malherbe, *Épistémologies anglo-saxonnes* (PUF, 1981), panorama ; Jacob, *L'empirisme logique, ses antécédents, ses critiques* (Minuit, 1980), le Cercle de Vienne et ses suites ; Granger, *La Vérification* (Odile Jacob, 1992)." },
            { titre: "Mathématiques et leur philosophie", t: "Dauben, *Georg Cantor. His Mathematics and Philosophy of the Infinite* (Harvard University Press, 1979) ; Lautman, *Essai sur l'unité des mathématiques et divers écrits* (compte rendu de Schmid dans *Studia Philosophica*, 1977) ; Wittgenstein, *Remarques sur les fondements des mathématiques* (trad. M.-A. Lescourret, Gallimard, 1983) ; Lakatos, *Preuves et réfutations* et *Histoire des sciences et ses reconstructions rationnelles* (méthodes quasi empiriques, programmes de recherche)." },
            { titre: "Épistémologie suisse romande", t: "Ferdinand Gonseth (1890-1975), mathématicien et philosophe suisse, auteur de la « philosophie ouverte » et de *La Géométrie et le problème de l'espace* ; Schmid lui a consacré une notice (*Universalia*, 1976). À rapprocher de Jean Piaget (Genève)." },
            { titre: "Ingénieurs, technologie, éthique", t: "Colloque « Savoirs et éthiques de l'ingénieur » (INSA de Lyon, 1992) ; Schmid, « Comment l'éthique devient technologie » (1983) ; Rescher, *Scientific Progress* (Blackwell, 1978) ; Vincenti, *What Engineers Know and How They Know It* (1990) ; Simon, *The Sciences of the Artificial* (1969)." },
            { titre: "Objectivité", t: "d'Espagnat, *À la recherche du réel* (1979) ; Badiou, *Le Concept de modèle* (Maspero) ; Putnam, *Philosophie de la logique* (trad. P. Peccatte, L'Éclat, 1996)." },
          ],
        },
        {
          b: "rem",
          titre: "Sujets que l'auteure a traités ailleurs",
          t: "Schmid a aussi travaillé sur la fonction de l'exemple et de la métaphore en philosophie (« Sur les fonctions de l'exemple en philosophie », 1979), sur le concept de différence et de rhétorique, et annonçait un ouvrage, *Le Philosophe appliqué*. Elle a consacré des conférences au sens commun et à l'enseignement des sciences (Caracas, 1991 ; sur l'opposition entre « contenu de savoir » et « règle de savoir » : qu'est-ce qu'apprendre ?, Lyon, 1990), thèmes repris dans « Crise scientifique, formation philosophique et enseignement des sciences ». Sa conférence « Le silence de l'épistémologie sur les sciences de l'ingénieur » (INSA de Lyon, 1992) est le point de départ des sections sur le silence et sur l'identité des sciences de l'ingénieur.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "m1", niveau: 1, notions: ["modele"], type: "qcm",
      question: "Qu'est-ce qu'un modèle au sens logique du terme ?",
      options: [
        o("Une structure qui rend vraies les phrases d'une théorie", "Oui : c'est le sens de Tarski ; le modèle est un objet mathématique précis.", true),
        o("Une représentation simplifiée d'un système réel, bâtie à partir de l'observation", "Non : c'est le modèle-abstraction, un autre sens du mot.", false),
        o("Un exemple à imiter", "Non : c'est le sens courant du mot, étranger à la logique comme à l'épistémologie.", false),
      ],
    },
    {
      id: "m2", niveau: 1, notions: ["modele"], type: "vraifaux",
      affirmation: "Si un modèle prédit très bien, on a la preuve que le réel est structuré comme lui.",
      juste: false,
      pourquoi: "Faux : le modèle ne tient jamais lieu de réel. Deux modèles différents peuvent prédire aussi bien, et le modèle planétaire de Ptolémée prédisait fort bien les positions des astres.",
    },
    {
      id: "m3", niveau: 1, notions: ["technologie"], type: "vraifaux",
      affirmation: "Dans la caractérisation minimale de Schmid, il y a technique chaque fois qu'on articule des éléments hétérogènes selon un principe d'ensemble qui n'appartient à aucun d'eux.",
      juste: true,
      pourquoi: "Vrai : une machine articule des matériaux, des énergies et des savoir-faire selon une logique qui n'est celle d'aucun élément pris seul.",
    },
    {
      id: "m4", niveau: 1, notions: ["science-lourde"], type: "qcm",
      question: "Que signifie le sigle UA dans UA1 et UA2, les expériences du CERN qui ont détecté les bosons W et Z0 ?",
      options: [
        o("Underground Area, « zone souterraine »", "Oui : les détecteurs occupent des cavernes près de l'anneau ; la graphie « Aera » est une coquille.", true),
        o("Unité atomique", "Non : sans rapport avec le sigle.", false),
        o("Universal Accelerator", "Non : ce n'est pas le sens du sigle.", false),
      ],
    },
    {
      id: "m5", niveau: 1, notions: ["ingenieur"], type: "vraifaux",
      affirmation: "Selon Schmid, les sciences de l'ingénieur se réduisent à l'application à des problèmes pratiques de connaissances élaborées ailleurs.",
      juste: false,
      pourquoi: "Faux : c'est l'image étriquée que produit la conception classique de la science. Leur spécificité ne se réduit ni à l'application ni à l'identification à leurs produits.",
    },
    {
      id: "m6", niveau: 1, notions: ["geometrie"], type: "qcm",
      question: "Pour Poincaré, le cinquième postulat d'Euclide est :",
      options: [
        o("Une vérité d'expérience", "Non : aucune expérience ne tranche entre géométries, puisqu'elle porte sur une géométrie jointe à une physique.", false),
        o("Une définition déguisée (une convention)", "Oui : il définit implicitement la droite et la distance, et on choisit la géométrie la plus commode.", true),
        o("Un théorème démontrable à partir des autres postulats", "Non : on a montré qu'il en est indépendant (existence des géométries non euclidiennes).", false),
      ],
    },
    {
      id: "m7", niveau: 1, notions: ["logicisme"], type: "vraifaux",
      affirmation: "Le logicisme soutient que les mathématiques (au moins l'arithmétique) se réduisent à la logique.",
      juste: true,
      pourquoi: "Vrai : tout concept mathématique se définit en termes logiques et tout théorème se démontre à partir de lois logiques (Frege, Russell, Whitehead).",
    },
    {
      id: "m8", niveau: 1, notions: ["reperes"], type: "nombre",
      question: "En combien de volumes paraît *Principia Mathematica* de Whitehead et Russell (1910-1913) ?",
      reponse: 3,
      pourquoi: "Trois volumes, parus en 1910, 1912 et 1913.",
    },
    {
      id: "m9", niveau: 2, notions: ["science-lourde", "reperes"], type: "nombre",
      question: "En quelle année les bosons W et Z0 sont-ils détectés au CERN (expériences UA1 et UA2) ?",
      reponse: 1983,
      pourquoi: "1983, dans le collisionneur proton-antiproton du SPS ; Rubbia et van der Meer reçoivent le Nobel de physique 1984.",
    },
    {
      id: "m10", niveau: 2, notions: ["metaphore"], type: "qcm",
      question: "« Le temps, c'est de l'argent » (on gagne, on perd, on dépense du temps) illustre, selon Lakoff et Johnson :",
      options: [
        o("Une métaphore conceptuelle, qui structure notre manière de penser", "Oui : c'est une correspondance systématique entre deux domaines, source d'inférences.", true),
        o("Un modèle logique au sens de Tarski", "Non : ce serait une structure rendant vraies les phrases d'une théorie.", false),
        o("Une définition déguisée", "Non : c'est l'expression de Poincaré pour les axiomes géométriques.", false),
      ],
    },
    {
      id: "m11", niveau: 2, notions: ["modele"], type: "qcm",
      question: "Que montre l'exemple de la couche limite de Prandtl (1904) ?",
      options: [
        o("Qu'un modèle peut articuler une théorie abstraite et des données concrètes sans être l'interprétation d'une théorie unique", "Oui : il combine fluide parfait au loin et viscosité près de la paroi, pour rendre compte de la traînée mesurée.", true),
        o("Que l'hydrodynamique n'a pas de théorie", "Non : les équations d'Euler et de Navier-Stokes existent ; la difficulté est de les appliquer.", false),
        o("Que le modèle est le dernier garant de scientificité", "Non : Schmid met précisément en garde contre cette idée.", false),
      ],
    },
    {
      id: "m12", niveau: 2, notions: ["technologie"], type: "qcm",
      question: "Laquelle de ces branches n'appartient PAS à la typologie des problèmes que recouvre « technologie » ?",
      options: [
        o("La résolution d'un problème scientifique et technique défini", "Elle en fait partie (branche a).", false),
        o("Les sciences lourdes", "Elles en font partie (branche b).", false),
        o("Une théorie pure sans aucune application ni condition matérielle", "Oui : elle n'en fait pas partie ; c'est à peu près le contraire de la technologie.", true),
        o("L'idée régulatrice qui fait voir les totalités comme plus complexes que leurs éléments", "Elle en fait partie (branche d).", false),
      ],
    },
    {
      id: "m13", niveau: 2, notions: ["silence"], type: "qcm",
      question: "Selon Schmid, pourquoi l'épistémologie classique est-elle restée silencieuse sur les sciences de l'ingénieur ?",
      options: [
        o("Elle suppose qu'à une théorie correspond un domaine délimité, introuvable en ingénierie", "Oui : les sciences de l'ingénieur articulent des fragments d'origines diverses.", true),
        o("Parce que les ingénieurs refusent toute théorie", "Non : ils en font un usage constant, notamment par la modélisation.", false),
        o("Parce que ces sciences sont trop récentes pour être étudiées", "Non : ce n'est pas la raison avancée ; plusieurs sont anciennes.", false),
        o("Parce que le Cercle de Vienne les avait condamnées", "Non : cette thèse n'est pas celle de la source.", false),
      ],
    },
    {
      id: "m14", niveau: 2, notions: ["ingenieur"], type: "qcm",
      question: "Laquelle de ces disciplines est citée comme exemple de « science générique » ?",
      options: [
        o("La tribologie (frottement, usure, lubrification)", "Oui : ses méthodes s'appliquent à des domaines très variés.", true),
        o("La paléographie", "Non : discipline d'érudition, hors de ce cadre.", false),
        o("La géométrie euclidienne", "Non : théorie mathématique, avec un domaine propre.", false),
      ],
    },
    {
      id: "m15", niveau: 2, notions: ["recurrence"], type: "vraifaux",
      affirmation: "Pour Russell, comme pour Poincaré, le raisonnement par récurrence est un jugement synthétique a priori.",
      juste: false,
      pourquoi: "Faux : c'est la thèse de Poincaré. Russell n'y voit qu'une définition du nombre fini, donc analytique.",
    },
    {
      id: "m16", niveau: 2, notions: ["objectivite", "reperes"], type: "qcm",
      question: "Chez Bernard d'Espagnat, que garantit l'objectivité « faible » ?",
      options: [
        o("Seulement la validité intersubjective des résultats, non celle des propriétés en soi", "Oui : c'est ce que permettrait la mécanique quantique.", true),
        o("Que les propriétés des objets sont indépendantes de l'observateur", "Non : c'est l'objectivité forte, idéal de la physique classique.", false),
        o("Que la science n'a aucune valeur", "Non : l'objectivité faible n'est pas une subjectivité.", false),
      ],
    },
    {
      id: "m17", niveau: 2, notions: ["exemple"], type: "qcm",
      question: "Dans l'usage « preuve » de l'exemple (épistémologie), l'exemple sert à :",
      options: [
        o("Appuyer ou illustrer la thèse (une donnée des sens, un épisode historique)", "Oui : le sens commun épistémologique requiert l'exemple comme preuve.", true),
        o("Chercher le cas qui met la notion en défaut", "Non : c'est l'usage « limite », propre à la philosophie.", false),
        o("Remplacer toute démonstration", "Non : l'exemple est local ; il ne démontre pas à lui seul.", false),
      ],
    },
    {
      id: "m18", niveau: 3, notions: ["science-lourde", "technologie"], type: "qcm",
      question: "Quel renversement de l'image classique la science lourde suggère-t-elle ?",
      options: [
        o("La confirmation exige une machine très coûteuse : la technologie est une condition de la science", "Oui : les conditions de la machine sont des conditions de la science pure.", true),
        o("La théorie n'a plus besoin d'expériences", "Non : c'est le contraire ; l'expérience est devenue très lourde.", false),
        o("La science se réduit à l'économie", "Non : les conditions de l'expérience ne sont pas son contenu.", false),
      ],
    },
    {
      id: "m19", niveau: 3, notions: ["identite", "ingenieur"], type: "qcm",
      question: "Que dit la thèse de l'usage ?",
      options: [
        o("L'ingénieur met la science et la technologie en usage, sans les transformer, en changeant le point de vue sur elles", "Oui : ni opposition ni synthèse.", true),
        o("L'ingénieur transforme la science en technique", "Non : l'usage ne modifie pas les choses elles-mêmes.", false),
        o("L'ingénieur synthétise la théorie et l'expérience de façon dialectique", "Non : c'est l'identité sans médiation dialectique que Schmid cherche.", false),
      ],
    },
    {
      id: "m20", niveau: 3, notions: ["identite"], type: "vraifaux",
      affirmation: "Selon Schmid, l'ingénieur est libre de se donner n'importe quelle finalité, comme le philosophe qui reprend ses données.",
      juste: false,
      pourquoi: "Faux : son projet est précontraint par des contraintes techniques, scientifiques et économiques lourdes ; il est « à plat » avec les données.",
    },
    {
      id: "m21", niveau: 3, notions: ["geometrie"], type: "qcm",
      question: "Dans le monde-disque de Poincaré (boule où la température décroît), qu'est-ce qui est mis à l'épreuve ?",
      options: [
        o("L'ensemble formé de la géométrie et de la physique, non la géométrie seule", "Oui : on peut décrire le même monde comme non euclidien à physique simple ou euclidien à physique compliquée.", true),
        o("La géométrie euclidienne seule", "Non : l'expérience ne s'applique jamais à elle isolément.", false),
        o("Uniquement la température", "Non : la contraction des règles est invisible pour les habitants.", false),
      ],
    },
    {
      id: "m22", niveau: 3, notions: ["geometrie"], type: "vraifaux",
      affirmation: "En 1897, Russell ne tient pour vraies géométries que celles à courbure constante.",
      juste: true,
      pourquoi: "Vrai : euclidienne, hyperbolique et elliptique ; il les hiérarchise par leurs fondements, la projective étant première.",
    },
    {
      id: "m23", niveau: 3, notions: ["logicisme"], type: "qcm", plusieurs: true,
      question: "Lesquels de ces axiomes ou principes de *Principia Mathematica* ne paraissent pas évidemment logiques ?",
      options: [
        o("L'axiome de l'infini", "Il suppose l'existence d'une infinité d'individus, ce qui ressemble à un fait.", true),
        o("L'axiome de réductibilité", "Il semble introduit pour sauver la théorie ramifiée des types.", true),
        o("L'axiome multiplicatif (équivalent à l'axiome du choix)", "Il n'est pas non plus évidemment logique.", true),
        o("Le principe de non-contradiction", "Il est précisément admis comme logique.", false),
      ],
    },
    {
      id: "m24", niveau: 3, notions: ["metaphore"], type: "qcm",
      question: "Dans la typologie de Hesse, que désigne l'« analogie neutre » entre un modèle et son objet ?",
      options: [
        o("Ce qu'on ne sait pas encore si le modèle transporte, et que celui-ci invite à chercher", "Oui : c'est là que se loge la fécondité du modèle.", true),
        o("Les ressemblances connues", "Non : c'est l'analogie positive.", false),
        o("Les différences connues", "Non : c'est l'analogie négative.", false),
      ],
    },
    {
      id: "m25", niveau: 3, notions: ["reperes", "geometrie"], type: "vraifaux",
      affirmation: "Poincaré approuve le conventionnalisme radical d'Édouard Le Roy, pour qui les faits scientifiques sont eux-mêmes des conventions.",
      juste: false,
      pourquoi: "Faux : il répond à Le Roy (La Valeur de la science, 1905) que seul le langage de la science est conventionnel, non le fait brut.",
    },
    {
      id: "m26", niveau: 3, notions: ["ordres", "reperes"], type: "qcm",
      question: "Qu'est-ce qui caractérise la « philosophie analytique des sciences » ?",
      options: [
        o("Traiter les questions épistémologiques par l'analyse logique et linguistique, question par question", "Oui : cause, loi, explication, confirmation, jusqu'au détail (analyticité).", true),
        o("Faire de la science une partie de la métaphysique", "Non : c'est le contraire de son esprit.", false),
        o("Ne s'occuper que de l'histoire des sciences", "Non : elle procède par analyse des concepts.", false),
      ],
    },
    {
      id: "m27", niveau: 4, notions: ["modele", "metaphore"], type: "qcm",
      question: "Quelle est la réponse de Schmid à la critique de Badiou sur l'usage idéologique des modèles en sciences humaines ?",
      options: [
        o("Distinguer l'usage idéologique du modèle (décorer) de sa fonction cognitive légitime (représenter une structure pour la traiter)", "Oui : la critique est utile, mais elle montre surtout un problème mal posé dans un système d'oppositions étranger à la science.", true),
        o("Rejeter tout modèle en sciences humaines", "Non : ce serait méconnaître leur fonction cognitive.", false),
        o("Soutenir que le modèle garantit la scientificité", "Non : le modèle est un ingrédient, non la clé de tout.", false),
      ],
    },
    {
      id: "m28", niveau: 4, notions: ["silence", "ingenieur"], type: "qcm",
      question: "Que suppose le reproche fait aux ingénieurs-chercheurs de « marcher sur les plates-bandes » d'autres scientifiques ?",
      options: [
        o("Que chaque discipline a un territoire exclusif, et que la théorie pure est la norme", "Oui : ce sont ces deux suppositions que remet en cause l'analyse de la polydisciplinarité.", true),
        o("Que les ingénieurs ne travaillent qu'avec des modèles", "Non : ce n'est pas la supposition en jeu.", false),
        o("Que la science n'a pas besoin de modèles", "Non : le reproche n'en parle pas.", false),
      ],
    },
    {
      id: "m29", niveau: 4, notions: ["identite"], type: "qcm",
      question: "Dans la condition 4 de l'identité (ni contiguïté ni continuité), deux choses sont contiguës, au sens d'Aristote, quand :",
      options: [
        o("Leurs extrémités se touchent", "Oui : elles sont continues quand leurs extrémités ne font qu'une.", true),
        o("Leurs extrémités ne font qu'une", "Non : c'est la continuité.", false),
        o("Elles n'ont rien en commun", "Non : cela ne définit pas la contiguïté.", false),
      ],
    },
    {
      id: "m30", niveau: 4, notions: ["recurrence", "logicisme"], type: "qcm",
      question: "Qu'est-ce qu'une définition imprédicative, que Poincaré tient pour source de paradoxes ?",
      options: [
        o("Une définition qui quantifie sur une totalité dont l'objet défini fait partie", "Oui : c'est le cercle vicieux repris par Russell dans son principe du cercle vicieux.", true),
        o("Une définition fondée sur un exemple", "Non : l'exemple est un autre procédé.", false),
        o("Une définition par postulats", "Non : c'est la définition implicite, distincte de l'imprédicativité.", false),
      ],
    },
    {
      id: "m31", niveau: 4, notions: ["logicisme"], type: "vraifaux",
      affirmation: "Les théorèmes d'incomplétude de Gödel (1931) montrent qu'une théorie arithmétique cohérente et récursivement axiomatisée ne démontre pas toutes les vérités arithmétiques, ce qui brise l'idée d'une réduction complète de l'arithmétique à une axiomatique effective.",
      juste: true,
      pourquoi: "Vrai : ils limitent tout espoir de décider toutes les vérités arithmétiques à partir d'une liste calculable d'axiomes ; ils ne rendent pas l'arithmétique contradictoire.",
    },
    {
      id: "m32", niveau: 4, notions: ["objectivite"], type: "qcm",
      question: "« Le concept de science ne ressemble pas à la science » : que faut-il en conclure ?",
      options: [
        o("Les caractérisations d'une épistémologie se jugent à leur capacité à ordonner les descriptions, non à leur ressemblance avec les laboratoires", "Oui : le concept est un outil d'analyse, comme une équation qui ne ressemble pas au phénomène.", true),
        o("L'épistémologie doit décrire fidèlement chaque laboratoire", "Non : c'est le contraire de la thèse.", false),
        o("La science n'a pas de concept", "Non : elle en a un, mais c'est un outil.", false),
      ],
    },
    {
      id: "m33", niveau: 4, notions: ["objectivite", "ordres"], type: "vraifaux",
      affirmation: "Puisque les caractérisations minimales sont postulées, Schmid reconnaît que le choix en est arbitraire et conclut au relativisme.",
      juste: false,
      pourquoi: "Faux : elle précise que ces postulats ne sont pas arbitraires (ils servent à analyser et prolonger l'épistémologie en réduisant ses illusions transcendantales) et refuse le relativisme comme le nihilisme.",
    },
    {
      id: "m34", niveau: 5, notions: ["ordres", "identite"], type: "qcm",
      question: "Laquelle de ces affirmations est incompatible avec la position de Schmid sur l'identité des sciences de l'ingénieur ?",
      options: [
        o("Cette identité résulte d'une synthèse dialectique de la théorie et de l'expérience", "Oui, elle est incompatible : l'identité doit unifier les termes sans passer par la médiation d'un couplage dialectique.", true),
        o("Elle dépend étroitement des termes qu'elle identifie et n'existe qu'à travers eux", "Elle est compatible : c'est la condition 4.", false),
        o("Elle n'est pas réinterprétée comme un projet philosophique", "Elle est compatible : c'est la condition 2.", false),
      ],
    },
    {
      id: "m35", niveau: 5, notions: ["objectivite", "technologie"], type: "qcm",
      question: "Laquelle de ces attitudes illustre une confusion des ordres, au sens du chapitre ?",
      options: [
        o("Tenir une théorie physique révisable pour la confirmation d'un texte révélé, au point que sa révision réfuterait le texte", "Oui : on fait dépendre un texte des fluctuations d'une théorie, ce qui mêle des ordres distincts.", true),
        o("Distinguer science, philosophie et religion avant de comparer leurs affirmations", "Non : c'est la distinction des ordres.", false),
        o("Reconnaître qu'une théorie est faillible", "Non : c'est une thèse de l'épistémologie, non une confusion.", false),
      ],
    },
    {
      id: "m36", niveau: 5, notions: ["geometrie", "recurrence"], type: "qcm",
      question: "Quelle objection Frege adresse-t-il à Hilbert, dans leur correspondance de 1899-1900, au sujet des axiomes comme définitions ?",
      options: [
        o("Un axiome est une vérité sur des objets déjà donnés, non une définition de ces objets", "Oui : c'est la difficulté de la « définition déguisée » ou implicite.", true),
        o("Les axiomes de la géométrie sont contradictoires", "Non : l'objection ne porte pas sur la cohérence.", false),
        o("La géométrie n'a pas besoin d'axiomes", "Non : Frege tient à l'axiomatisation.", false),
      ],
    },
    {
      id: "m37", niveau: 5, notions: ["exemple"], type: "qcm",
      question: "Qu'est-ce que la « rhétorique transcendantale » au sens de Schmid ?",
      options: [
        o("La mise en œuvre du langage, du discours et de la syntaxe dans leurs rapports aux autres ordres, condition de l'objectivité philosophique", "Oui : c'est un concept de l'auteure, à lire comme proposition de travail.", true),
        o("L'art de persuader un contradicteur", "Non : elle écarte expressément cette lecture.", false),
        o("Une figure de style de la physique", "Non : elle ne désigne pas une figure.", false),
      ],
    },
    {
      id: "m38", niveau: 5, notions: ["technologie", "silence"], type: "qcm",
      question: "Qu'est-ce que le « technologisme » ?",
      options: [
        o("Le passage de la technologie comme solution à un problème précis à une idéologie qui voit le monde entier comme une totalité technique", "Oui : on reconnaît alors de la technologie partout, sans règle de distinction.", true),
        o("L'ensemble des procédés d'un métier", "Non : c'est la technique.", false),
        o("Une branche de l'ingénierie", "Non : le mot désigne une dérive idéologique.", false),
      ],
    },
  ],
};
