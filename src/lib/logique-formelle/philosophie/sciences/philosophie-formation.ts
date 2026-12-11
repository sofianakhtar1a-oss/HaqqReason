import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const philosophieFormation: Chapitre = {
  id: "philosophie-formation",
  titre: "Crise scientifique, formation philosophique et enseignement des sciences",
  resume:
    "Les deux finalités et les deux composantes de la science (technique et philosophique), l'argument de la défiguration et la stagnation paradigmatique, le rôle de la formation philosophique des physiciens (Einstein, Mach, Heisenberg), la philosophie implicite des scientifiques, l'enseignement des mathématiques (Grothendieck) et des sciences par objectifs conceptuels, l'examen critique de la thèse neuro-éducative et des pratiques de classe (feed-back, charge cognitive), et l'idée d'un continuum entre science et philosophie.",
  notions: [
    { id: "finalites", nom: "Deux finalités de la science : épistémique et technoscientifique" },
    { id: "composantes", nom: "Composante technique et composante philosophique ; trois traits originaires (Socrate, Aristote, Kant)" },
    { id: "defiguration", nom: "L'argument de la défiguration de la science et ses limites" },
    { id: "stagnation", nom: "Crise, science normale et stagnation paradigmatique : Kuhn bien lu" },
    { id: "education", nom: "Éducation conservatrice ou libératrice : dogmatisme, esprit critique, thèse décoloniale" },
    { id: "physicien", nom: "Le physicien philosophe : Einstein, Mach, Heisenberg, et l'habillage rétrospectif" },
    { id: "decouverte", nom: "Contexte de découverte, contexte de justification et méthode hypothético-déductive" },
    { id: "utilite", nom: "Utilité de la philosophie pour le bon physicien : paradoxe, bénéfices, pseudoscience" },
    { id: "implicite", nom: "Philosophie implicite, réalisme opératoire et statut de la fonction d'onde" },
    { id: "maths", nom: "Mathématiques, preuve et enseignement : procédure, compréhension, neutralité" },
    { id: "objectifs", nom: "Enseigner par objectifs conceptuels : épistémologie implicite, histoire, transposition didactique" },
    { id: "neuro", nom: "La thèse neuro-éducative et son examen critique" },
    { id: "feedback", nom: "Feed-back : niveaux, fonctions, types, effets sur la motivation" },
    { id: "outils", nom: "Outils de classe : charge cognitive, mémorisation, prérequis, métacognition, évaluation, numérique" },
    { id: "continuum", nom: "Continuum science-philosophie, fertilité interne et limites de la démonstration par exemples" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "composantes",
      titre: "Deux finalités, deux composantes de la science",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre examine une thèse précise : la science n'est pas seulement une technique de production de résultats, elle comporte aussi une dimension philosophique, et quand cette dimension s'étiole, la science tourne en rond. Elle est défendue par Saeb Elamami (Université de Tunis) dans *La philosophie au cœur des pratiques scientifiques* (dépôt HAL, 2025), et prolongée par un diaporama sur les sciences cognitives en classe (H. Dangoumau, académie de La Réunion, 2019). Il s'agit de la thèse **d'un auteur** et non d'un consensus : on l'expose, on la reconstruit en arguments, on dit ce qu'elle a de solide et ce qui la fragilise.",
        },
        {
          b: "rem",
          titre: "Ce que ce chapitre ne refait pas",
          t: "Les rivalités entre physiciens et philosophes (Feynman, Weinberg, Krauss, Hawking), l'histoire de l'autonomisation des sciences et la liste des apports de la philosophie sont traitées dans « Science et philosophie : querelle, autonomisation, apports ». Poincaré, Husserl et la place de l'épistémologie sont dans « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie ». Kuhn en détail est dans « Paradigmes, incommensurabilité et choix des théories », Popper dans « Réfutabilité, démarcation et critique de la falsification », Hume et l'induction dans « Induction, abduction, confirmation et probabilité ». La psychologie de l'attention, de la mémoire et de la motivation est dans « Attention, mémoire, apprentissage et états de conscience » (domaine « Philosophie de l'esprit »). Ici : la crise, la formation des scientifiques, l'enseignement.",
        },
        { b: "h", t: "Deux finalités" },
        {
          b: "p",
          t: "À quoi sert la science ? Deux réponses se distinguent, que l'auteur appelle deux **finalités**. Elles ne s'excluent pas : toute recherche réelle les mêle. Mais on peut demander laquelle commande l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Finalité épistémique", t: "Chercher le vrai pour lui-même : comprendre le réel de façon aussi complète que possible, par curiosité et par questionnement. La valeur de la science est alors dans ce qu'elle nous fait connaître. Cet idéal est ancien : Aristote (*Métaphysique*, A, 2) loue le savoir recherché « pour échapper à l'ignorance » et non pour son utilité." },
            { titre: "Finalité technoscientifique", t: "Chercher l'efficience et l'efficacité, c'est-à-dire la maîtrise technique du monde. La valeur de la science est alors dans ce qu'elle nous permet de faire. Elle correspond à la conception **instrumentale** des théories, qui ne seraient que des outils, un « détour théorique » vers l'efficacité. Pour la notion de technoscience (Hottois), voir le chapitre « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »." },
          ],
        },
        {
          b: "p",
          t: "L'alternative recoupe le débat entre réalisme et instrumentalisme, exposé dans le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » : une théorie vaut-elle parce qu'elle décrit le monde, ou parce qu'elle permet d'agir et de prédire ? Francis Bacon, qui fonde la science moderne sur l'action, ne sépare pourtant pas les deux : « la science et la puissance de l'homme se rejoignent » (*Novum Organum*, 1620, livre I, aphorisme 3), car on ne commande à la nature qu'en lui obéissant, c'est-à-dire en la connaissant.",
        },
        {
          b: "ex",
          titre: "Classer deux projets",
          t: "« Mettre au point un meilleur capteur » relève surtout de la finalité technoscientifique ; « comprendre pourquoi le temps a une direction » relève surtout de la finalité épistémique. Mais la frontière est poreuse : les détecteurs d'ondes gravitationnelles (LIGO) sont un exploit d'ingénierie, et ils répondent à une question sur la nature de la gravitation. Une finalité n'est donc pas une catégorie d'activités, c'est une **orientation** de l'activité.",
        },
        {
          b: "histoire",
          titre: "Woese : comprendre avant de transformer",
          t: "Carl Woese (1928-2012), qui a découvert avec George Fox, en 1977, le groupe des archées, écrit en 2004 qu'une société qui laisse la biologie devenir une discipline d'ingénierie, et la science glisser vers la transformation du vivant sans chercher d'abord à le comprendre, se met elle-même en danger (« A new biology for a new century », *Microbiology and Molecular Biology Reviews*, 68). La citation illustre l'inquiétude de l'auteur : l'efficacité sans compréhension.",
        },
        { b: "h", t: "Deux composantes" },
        {
          b: "p",
          t: "Parallèlement aux finalités, l'auteur distingue deux composantes du processus scientifique, qu'il nomme aussi **substances** ou **moments**.",
        },
        {
          b: "def",
          titre: "composante technique",
          t: "Le versant du travail scientifique tourné vers l'efficience et la maîtrise : innovations de détail à l'intérieur d'un paradigme donné, nouvelles techniques d'observation, de mesure, de calcul. Elle demande de **maîtriser des savoirs** établis.",
        },
        {
          b: "def",
          titre: "composante philosophique",
          t: "Le versant tourné vers la recherche du vrai et d'une explication complète du réel, vers le questionnement et la curiosité. Elle porte sur les questions fondamentales et sur les grandes découvertes qui transgressent les traditions du paradigme partagé. Elle demande de **dépasser les cadres de pensée** dominants. L'auteur y voit aussi un lien entre méthode et connaissances, et l'intégration de la métaphysique, de la dimension sociale et d'autres formes de savoir dans la construction scientifique.",
        },
        {
          b: "piege",
          titre: "Une distinction d'auteur, pas une classification reconnue",
          t: "Le couple technique-philosophique est un outil d'analyse proposé par l'auteur ; on ne le trouve pas tel quel dans la littérature de philosophie des sciences. Il se rapproche de l'opposition de Kuhn entre science normale et science extraordinaire (voir plus bas), sans s'y confondre : Kuhn décrit deux phases de l'histoire, l'auteur décrit deux **dimensions** présentes dans le travail de tout chercheur.",
        },
        { b: "h", t: "Trois traits originaires de la science" },
        {
          b: "p",
          t: "L'auteur distingue trois traits qu'il tient pour originaires de la science : la recherche du vrai, la recherche du sens et de la compréhension, le questionnement systématique. Chacun serait « réactivé », poussé à sa limite, par une perspective philosophique historique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Socrate (470-399 av. J.-C.) : le questionnement illimité", t: "Dans l'*Apologie de Socrate* (21a-23b), Socrate éprouve par ses questions ceux qui passent pour savants, et découvre qu'ils ne savent pas ce qu'ils croient savoir. Sa méthode, l'*elenchos* (l'examen qui réfute), met la question avant la réponse. Trait associé par l'auteur : le questionnement systématique, l'indépendance critique." },
            { titre: "Aristote (384-322 av. J.-C.) : les principes et les causes", t: "« Tous les hommes désirent naturellement savoir » (*Métaphysique*, A, 1) ; la sagesse est la science des premiers principes et des premières causes (A, 2). Trait associé par l'auteur : la recherche du vrai, comme attitude philosophique fondamentale." },
            { titre: "Kant (1724-1804) : l'exigence de sens", t: "La raison humaine est tourmentée par des questions qu'elle ne peut écarter, et qui la dépassent (*Critique de la raison pure*, 1781, préface de la première édition) ; elle cherche l'inconditionné et n'est satisfaite que par une compréhension qui ne s'arrête pas. Trait associé par l'auteur : la recherche du sens, la compréhension illimitée." },
          ],
        },
        {
          b: "piege",
          titre: "Une correspondance qui est un choix",
          t: "L'appariement « vrai-Aristote, sens-Kant, questionnement-Socrate » est un choix de l'auteur, non une classification classique. On pourrait tout aussi bien associer à Aristote l'exigence d'explication par les causes (donc le sens), et à Kant la critique des limites de la raison (donc le questionnement). Ce qui compte pour l'argument, c'est la liste des trois dispositions, non l'étiquette qui les accompagne.",
        },
        { b: "h", t: "L'argument de la défiguration" },
        {
          b: "p",
          t: "Le cœur de la thèse peut se reconstruire en une suite de prémisses menant à un diagnostic.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les grandes découvertes et les percées révolutionnaires viennent du moment philosophique de la science (questionner le cadre). (P1)",
            "La technoscience oriente la science vers l'efficience et forme les chercheurs à l'intérieur du paradigme en vigueur. (P2)",
            "Donc le moment philosophique est marginalisé : l'activité scientifique est **défigurée**, réduite à son moment technique. (de P1 et P2)",
            "Sans ce moment, on ne peut sortir du paradigme. (P3)",
            "Donc la science stagne et devient incapable d'expliquer des faits ou des régularités nouveaux. (de 3 et P3)",
          ],
        },
        {
          b: "p",
          t: "Le **remède** que propose l'auteur suit de la même logique : réactiver la composante philosophique, dans ses trois formes (socratique, aristotélicienne, kantienne), pour orienter la recherche vers la révision continue des traditions académiques et vers une vérité plus complète. La section suivante examine la prémisse de la stagnation, la section sur la formation des physiciens celle de l'origine philosophique des découvertes.",
        },
        {
          b: "def",
          titre: "disposition épistémique",
          t: "Habitude intellectuelle (douter, questionner, chercher les présupposés d'une théorie) qui conditionne la qualité des hypothèses qu'on forme. L'auteur soutient que les ruptures paradigmatiques ne sont pas purement empiriques ou techniques : elles sont indissociables de telles dispositions, ce qui leur donnerait un caractère d'**inévitabilité** (sans elles, pas de rupture). Il en tire une responsabilité : la composante philosophique serait ce qui permet de franchir les limites du paradigme dominant et d'assurer sa régénération, en fournissant à la réflexion scientifique des outils conceptuels, critiques et méthodologiques qui la précèdent et l'enrichissent. Le terme d'« inévitabilité » est fort : tout ce que l'argument établit, c'est que ces dispositions aident, non qu'elles soient requises dans chaque cas (voir la section sur la formation des physiciens).",
        },
        {
          b: "rem",
          titre: "Les faiblesses visibles",
          t: "(a) P1 est une généralisation historique contestable : beaucoup de découvertes majeures viennent d'observations inattendues. Röntgen découvre les rayons X en 1895 en étudiant des tubes à décharge ; Becquerel, la radioactivité en 1896 ; Penzias et Wilson, le rayonnement fossile en 1964-1965 en cherchant l'origine d'un bruit parasite d'antenne. (b) La « stagnation » est affirmée sans mesure : la physique des particules (boson de Higgs, 2012), l'astronomie (première onde gravitationnelle détectée en 2015) et la biologie (outil CRISPR-Cas9, 2012) ont produit des découvertes récentes. (c) Il reste vrai que des découvertes expérimentales ne suffisent pas à elles seules à changer de cadre de pensée : l'argument tient mieux comme thèse sur l'**interprétation** des résultats que comme thèse sur leur obtention.",
        },
        {
          b: "retenir",
          t: [
            "Deux finalités : épistémique (comprendre) et technoscientifique (maîtriser) ; elles se mêlent dans la pratique.",
            "Deux composantes : technique (maîtriser des savoirs, innover dans le paradigme) et philosophique (questionner, dépasser les cadres).",
            "Trois traits originaires, rattachés par l'auteur à Socrate, Aristote et Kant : correspondance de choix, non de classification.",
            "Argument de la défiguration : P1 (les percées viennent du moment philosophique) est la prémisse la plus fragile.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "crise-stagnation",
      titre: "Crise et stagnation paradigmatique",
      blocs: [
        {
          b: "p",
          t: "Le mot « crise » sert ici à trois choses différentes, qu'il faut séparer avant de juger la thèse : la crise de Kuhn (un paradigme ébranlé par ses anomalies), la crise de Husserl (une science qui perd son sens pour la vie, voir « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie ») et la crise de l'auteur, qui est une **stagnation** malgré l'abondance des résultats.",
        },
        {
          b: "def",
          titre: "stagnation paradigmatique",
          t: "Situation où les innovations s'enchaînent mais restent confinées dans la « coquille » du paradigme dominant : on perfectionne, on mesure plus finement, on calcule plus loin, sans remettre en question les concepts de base. L'expression est propre à l'auteur, qui y voit un paradoxe : une prolifération de réalisations techniques accompagnant une pauvreté de renouvellement conceptuel.",
        },
        {
          b: "p",
          t: "L'auteur dit que l'enseignement de l'histoire et de la philosophie des sciences est médiocre dans la plupart des pays. C'est un constat qu'il ne soutient pas par des données ; on le prend comme sa thèse de départ, non comme un fait établi. Il pose aussi que les deux composantes correspondent aux deux phases de Kuhn : la composante technique à la **science normale**, la composante philosophique à la **science extraordinaire**, la seconde étant « occultée » sauf en temps de crise.",
        },
        { b: "h", t: "Kuhn bien lu" },
        {
          b: "p",
          t: "Les notions de paradigme, de science normale, d'anomalie, de crise et de révolution sont définies dans « Paradigmes, incommensurabilité et choix des théories ». Quatre corrections sont nécessaires pour ne pas faire dire à Kuhn ce qu'il ne dit pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La science normale n'est pas un défaut", t: "Dans *La Structure des révolutions scientifiques* (1962), la science normale est la résolution d'énigmes à l'intérieur d'un paradigme, et Kuhn y voit la condition de la fécondité : c'est parce qu'on ne remet pas tout en question à chaque instant qu'on peut creuser un domaine à fond. Il parle d'une **tension essentielle** entre tradition et innovation (recueil *La Tension essentielle*, 1977). L'auteur donne à la science normale un jugement négatif (elle chercherait à justifier chaque état existant comme le meilleur possible) ; c'est une lecture, non la thèse de Kuhn." },
            { titre: "Le nouveau paradigme n'englobe pas simplement l'ancien", t: "L'auteur écrit que le nouveau paradigme reprend les réussites de l'ancien. Kuhn insiste plutôt sur les **pertes** (ce que la littérature appelle le « Kuhn-loss ») et sur une incommensurabilité partielle : des termes changent de sens. Une reprise partielle est possible, jamais garantie. Voir « Progrès, vérisimilitude et démonstration dialectique » pour le principe de correspondance." },
            { titre: "Une origine empirique de la crise", t: "Pour Kuhn, la crise naît d'anomalies que le paradigme n'arrive pas à résorber. L'auteur soutient que les révolutions naissent d'une crise de la **perspective de questionnement**, réactivée par l'attitude philosophique. Les deux ne s'excluent pas (le problème du corps noir, en 1900, a conduit Planck à poser des quanta, mais il fallait aussi le courage de les poser), mais ils ne sont pas la même thèse." },
            { titre: "Contre les positivistes logiques", t: "Kuhn conteste que le progrès scientifique soit linéaire et hypothético-déductif (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » pour le positivisme logique). Les théories successives sont en partie incompatibles : c'est le point par lequel il intéresse l'auteur." },
          ],
        },
        {
          b: "rem",
          titre: "Un vocabulaire à manier avec précaution",
          t: "L'auteur oppose le « scientifique normal », qui applique les règles d'une théorie, au « scientifique extraordinaire » ou « vrai scientifique », qui comprend les théories, les modifie, en crée de nouvelles. L'expression « vrai scientifique » introduit un jugement de valeur : elle suggère que le technicien du paradigme ne serait pas un scientifique authentique. La littérature préfère parler de science normale et de science révolutionnaire, sans hiérarchie de mérite. De même, dire que la minorité de chercheurs philosophes a produit presque toutes les percées révolutionnaires est une généralisation historique non démontrée : on s'expose au **biais du survivant** (on retient les révolutionnaires philosophes, on oublie ceux qui ont lu les mêmes livres sans rien découvrir).",
        },
        { b: "h", t: "Deux problèmes que la physique n'a pas résolus" },
        {
          b: "p",
          t: "L'auteur illustre la stagnation par la physique contemporaine : le **modèle standard** de la physique des particules est incomplet. Il ne contient pas la gravitation, il ne rend pas compte de la matière noire ni de l'énergie noire, et il ne décrit les masses des neutrinos qu'avec des extensions. Ces limites sont reconnues par les physiciens eux-mêmes ; elles montrent un décalage, non une impasse prouvée.",
        },
        {
          b: "p",
          t: "Il évoque aussi le **problème de la mesure** en mécanique quantique : pourquoi, quand on mesure, passe-t-on d'un état superposé à un résultat unique ? L'auteur pense qu'une théorie cohérente de la mesure pourrait ouvrir un nouveau paradigme, et qu'une pensée radicalement neuve vaudrait mieux que de « bricoler en laboratoire ». On peut reconstruire son raisonnement : (1) il existe un problème conceptuel central non résolu ; (2) le résoudre exige un changement de cadre ; (3) ce changement est de nature philosophique ; donc il faut des scientifiques formés philosophiquement. La faille est dans (3) : des calculs et des expériences peuvent contribuer à la solution (décohérence, étudiée depuis les années 1970 par Dieter Zeh et Wojciech Zurek ; expériences d'optomécanique sur de grands objets quantiques). Le travail conceptuel et le travail expérimental se nourrissent l'un l'autre.",
        },
        { b: "h", t: "Crise de la science, crise de la philosophie, crise de civilisation" },
        {
          b: "p",
          t: "L'auteur ne s'arrête pas à la physique : il tient la crise de la philosophie pour à la fois un **symptôme** et une **cause** de la crise de la science. Symptôme, parce que la science technique et la philosophie professionnelle se sont repliées en même temps dans des coquilles ; cause, parce que sans philosophie, la science perd son autocritique. Il rappelle à ce sujet une remarque de Jean-Michel Salanskis et de ses collègues (2003) : avant la Seconde Guerre mondiale, l'unité de la pensée (scientifique, esthétique, éthico-politique) allait de soi, et de grands maîtres (Poincaré, Hilbert, Dirac, Heisenberg, von Neumann) exposaient leurs avancées en langage général et marchaient « sur les plates-bandes de la philosophie ». Poincaré avait publié *La Science et l'hypothèse* en 1902, Hilbert défendu le programme formaliste, Dirac écrit *Les Principes de la mécanique quantique* (1930), von Neumann donné aux fondements mathématiques de la mécanique quantique leur forme canonique (1932), Heisenberg publié *Physique et philosophie* (1958).",
        },
        {
          b: "p",
          t: "L'auteur ajoute que le scientifique doit se prémunir contre la désillusion totale face aux limites de la science normale, garder une distance critique et cultiver un esprit philosophique qui ajoute à la virtuosité technique la maîtrise théorique : la différence entre **résoudre** ses équations et **saisir ce qu'elles signifient**.",
        },
        {
          b: "p",
          t: "Il tire enfin de ces constats une thèse de civilisation, qu'on peut reconstruire ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute science est science du réel.",
            "La technique réduit tout à la fonction et à l'utilité (ce que l'auteur appelle une « négation de toute réalité »).",
            "Un enseignement des sciences réduit à la technicité fait perdre le réel et le sens.",
            "Donc la séparation entre enseignement des sciences et philosophie conduit à un enseignement déformé, et la crise de la science rejoint celle de la civilisation : un risque pour l'humanité et pour la planète.",
          ],
        },
        {
          b: "piege",
          titre: "La deuxième prémisse est une thèse philosophique",
          t: "Que la technique réduise tout à la fonction est un thème de Martin Heidegger (*La Question de la technique*, 1953), de Jacques Ellul (*La Technique ou l'enjeu du siècle*, 1954) et, sur un autre mode, de Hans Jonas (*Le Principe responsabilité*, 1979) ; ce n'est pas un fait établi, et d'autres auteurs défendent le contraire. L'argument vaut donc ce que vaut cette thèse. Il faut aussi se demander si la technique appauvrit la compréhension ou si elle en demande : la métrologie moderne, par exemple, a permis des découvertes fondamentales.",
        },
        {
          b: "retenir",
          t: [
            "Trois sens de « crise » : anomalies (Kuhn), perte de sens (Husserl), stagnation conceptuelle (l'auteur).",
            "Kuhn ne méprise pas la science normale ; la reprise des réussites de l'ancien paradigme est partielle.",
            "« Vrai scientifique » est un jugement de valeur ; la généralisation sur les percées philosophiques expose au biais du survivant.",
            "La thèse de civilisation repose sur une philosophie de la technique non démontrée.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "education",
      titre: "Éducation conservatrice ou libératrice",
      blocs: [
        {
          b: "p",
          t: "Si la stagnation vient d'une formation qui n'apprend qu'à travailler à l'intérieur d'un paradigme, le remède passe par l'éducation. L'auteur oppose deux messages implicites que l'enseignement peut transmettre : « ce que nous savons, il faut le croire » (éducation au paradigme) et « doutez de ce que vous savez, choisissez ce que vous acceptez de croire » (attitude philosophique).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Attitude dogmatique", t: "Tenir pour acquis ce qu'on a reçu, sans en examiner les raisons, et résister à la critique. Elle n'est pas propre à la religion : on peut être dogmatique en science, en politique, en morale." },
            { titre: "Attitude sceptique", t: "Suspendre son jugement, voire nier qu'on puisse savoir. Le scepticisme est étudié dans « Scepticisme, doute et relativisme »." },
            { titre: "Attitude critique", t: "Douter **méthodiquement**, sans nier le savoir : chercher les raisons, les objections, les alternatives, puis se prononcer, quitte à se corriger. Voir « Finitude cognitive et faillibilisme » : une connaissance finie est une connaissance révisable." },
          ],
        },
        {
          b: "rem",
          titre: "« Choisir ce qu'on croit » : une formule ambiguë",
          t: "On ne choisit pas librement ses croyances comme on choisit un vêtement : devant un fait manifeste, on ne peut pas décider de croire le contraire (Bernard Williams, « Deciding to believe », 1970). Ce qu'on peut choisir, c'est d'**accepter** une thèse comme base de travail, de l'examiner, de la suspendre (Jonathan Cohen, *An Essay on Belief and Acceptance*, 1992). La formule de l'auteur s'entend donc mieux comme un appel à **examiner** ce qu'on accepte qu'à choisir ce qu'on croit.",
        },
        { b: "h", t: "Un système qui forme des aptitudes conservatrices" },
        {
          b: "p",
          t: "L'auteur soutient que le système éducatif forme des aptitudes conservatrices : on y apprend le paradigme dominant. Kuhn lui donne en partie raison, pour une raison qu'il ne tire pas de la philosophie : un paradigme s'apprend par des **exemples** et des exercices, au fil de manuels. Au chapitre XI de *La Structure des révolutions scientifiques*, intitulé « L'invisibilité des révolutions », Kuhn note que les manuels présentent la science comme une accumulation continue et réécrivent l'histoire pour que les résultats passés paraissent des étapes vers le présent. L'élève n'apprend donc ni les controverses, ni les abandons, ni les alternatives écartées.",
        },
        {
          b: "p",
          t: "Il en tire la thèse que les révolutions scientifiques naissent d'une perspective de questionnement que l'éducation décourage. À l'appui, l'auteur cite le souhait des scientifiques de la fin du XIXe siècle d'interroger leurs méthodes et la valeur de leurs principes. La section suivante en donne des exemples ; ici, on retient seulement que la question porte sur l'**éducation** comme transmission d'une posture.",
        },
        { b: "h", t: "Deux missions de la philosophie des sciences" },
        {
          b: "p",
          t: "L'auteur assigne à la philosophie des sciences deux missions. La **mission cognitive** s'adresse aux scientifiques : sonder la pratique pour y découvrir des hypothèses tacites, des biais cognitifs, des sauts logiques et des fondations conceptuelles, dans une zone d'interpénétration entre science et philosophie (voir la section « Philosophie implicite et réalisme opératoire »). La **mission éducative** s'adresse aux apprenants et à la société. Selon une note, elle a deux publics et deux fonctions : aider les non-scientifiques à comprendre ce que font les scientifiques, aider les scientifiques à remettre en question hypothèses, définitions et choix (la philosophie des sciences leur est d'autant plus accessible qu'elle est ancrée dans l'histoire de leur discipline) ; sans quoi la science risquerait une logique totalitaire qui dicterait ce qui peut être pensé et ce qui est vrai.",
        },
        {
          b: "p",
          t: "L'esprit critique, dit-il, donne le courage de se déprendre des récits dominants, condition de l'avancée.",
        },
        { b: "h", t: "Deux sens du mot « instrumentalisme »" },
        {
          b: "piege",
          titre: "Instrumentalisme épistémologique et instrumentalisme éducatif",
          t: "L'auteur écrit qu'une éducation réduite aux compétences techniques « tue toute attention et tout désir d'aller au cœur des choses ». Il emploie « instrumentalisme » dans un sens **éducatif** : ne former qu'à l'usage d'outils. Ce n'est pas l'**instrumentalisme épistémologique**, thèse selon laquelle les théories sont des outils de prédiction, non des descriptions vraies (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants »). On peut défendre l'un sans l'autre : un instrumentaliste épistémologique peut vouloir une éducation riche en questions.",
        },
        { b: "h", t: "Un diagnostic de civilisation" },
        {
          b: "p",
          t: "L'auteur décrit un « totalitarisme intellectuel » : des mythes religieux, sexistes, racistes ou politiques, alliés à un **scientisme technocratique**, la glorification du numérique et du technique, la précarisation universitaire, un apprentissage purement instrumental. Le **scientisme** (la science seule produit de la connaissance légitime et peut tout expliquer) et ses difficultés logiques sont examinés dans « Science et philosophie : querelle, autonomisation, apports » ; on retient ici qu'il ne se confond pas avec le simple respect des sciences. Le diagnostic est une thèse engagée, qui range sous un même mot des phénomènes très différents ; il appelle des études précises, pays par pays, que le texte ne donne pas.",
        },
        {
          b: "p",
          t: "L'auteur voit dans la philosophie un rempart contre l'imposture, le dogmatisme et la médiocrité intellectuelle, sur le front scientifique comme sur celui des idéologies mythiques : un espace capable de transgresser les dogmes politiques, théologiques ou scientifiques.",
        },
        {
          b: "piege",
          titre: "Apologétique : critiquer un dogme imposé n'est pas critiquer une croyance argumentée",
          t: "Quand le dogme visé est « théologique », il faut distinguer deux choses. D'une part l'adhésion **sans examen** à ce qu'on a reçu, que le Coran lui-même condamne ; d'autre part la croyance qui s'appuie sur des raisons et accepte la discussion, que la théologie islamique classique a justement cultivée (le *naẓar*, l'examen rationnel, en est le chemin ; voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » et « Savoir, croyance, vérité : définir la connaissance » pour la discussion sur le *taqlīd*, l'imitation). Dans la même veine, le verset 17:36 (« Ne poursuis pas ce dont tu n'as aucune connaissance ») est étudié dans « Savoir, croyance, vérité : définir la connaissance ».",
        },
        {
          b: "p",
          t: "وَإِذَا قِيلَ لَهُمُ ٱتَّبِعُوا۟ مَآ أَنزَلَ ٱللَّهُ قَالُوا۟ بَلْ نَتَّبِعُ مَآ أَلْفَيْنَا عَلَيْهِ ءَابَآءَنَآ أَوَلَوْ كَانَ ءَابَآؤُهُمْ لَا يَعْقِلُونَ شَيْـًٔا وَلَا يَهْتَدُونَ (2:170) : « Et quand on leur dit : “Suivez ce qu'Allah a fait descendre”, ils répondent : “Non, nous suivrons ce sur quoi nous avons trouvé nos pères.” Quoi ! Même si leurs pères ne comprenaient rien et n'étaient pas guidés ? » Le verset ne blâme pas la tradition en tant que telle : il blâme l'argument « nos pères faisaient ainsi » **opposé** à ce qui est révélé, et il rappelle que la valeur d'une tradition dépend de la compréhension et de la bonne direction de ceux qui l'ont reçue. Il s'applique aussi, par analogie, à toute autorité tenue pour vraie par le seul poids de l'habitude, y compris scientifique.",
        },
        { b: "h", t: "La note sur le déclin de la philosophie au Maghreb" },
        {
          b: "p",
          t: "Dans une note, l'auteur attribue la disparition de la philosophie des programmes du Sud (Afrique du Nord) à trois facteurs : l'ajustement structurel du FMI, la guerre idéologique contre l'URSS en Afghanistan avec la pensée wahhabite, et un marxisme dogmatique (« salafisme marxiste », formule qu'il rattache à Mohammed Abed al-Jabri, 1935-2010, philosophe marocain et auteur d'une *Critique de la raison arabe*, entreprise à partir de 1984). Il faut la lire comme **opinion historique** : aucune source n'est citée, et la causalité tirée de ces trois facteurs est très générale. L'histoire de l'enseignement de la philosophie diffère d'un pays à l'autre et demande des enquêtes précises ; seule est sûre la présence d'al-Jabri comme critique de l'héritage intellectuel arabe. Il ajoute que certains États envisagent de retirer la philosophie des programmes et lie ce recul à la montée de la technoscience ; le texte ne le chiffre pas, c'est un constat d'auteur à vérifier pays par pays.",
        },
        { b: "h", t: "La thèse décoloniale" },
        {
          b: "p",
          t: "L'auteur soutient aussi que l'ontologie et la méthodologie « uniques » de la science moderne seraient héritées d'un colonialisme du XIXe siècle qui asservit les idées ; que la liberté dans le Sud passe par l'expansion de la philosophie ; que la tyrannie politique et théologique est façonnée par le capitalisme global (il renvoie à Michael Hardt et Antonio Negri, *Empire*, 2000). On peut reconstruire ses prémisses implicites : (P1) l'unicité méthodologique de la science moderne est un legs colonial ; (P2) le pluralisme des savoirs libère.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Genèse et validité", t: "Que la méthode expérimentale soit née dans un contexte historique donné ne dit pas si elle est valide : on ne réfute pas une méthode par son origine." },
            { titre: "Des apports non européens", t: "La science moderne a intégré des travaux d'origines multiples : l'arithmétique indienne (numération de position), l'algèbre d'al-Khwārizmī (IXe siècle), l'optique d'Ibn al-Haytham (*Kitāb al-Manāẓir*, vers 1011-1021). L'« unicité » est donc moins européenne qu'on le dit." },
            { titre: "Un pluralisme discuté", t: "Le pluralisme épistémologique a ses défenseurs (Feyerabend : « tout est bon ») et ses critiques ; voir « Paradigmes, incommensurabilité et choix des théories »." },
          ],
        },
        {
          b: "p",
          t: "C'est une position d'auteur, idéologique, qu'il ne faut pas présenter comme consensuelle. Elle pose pourtant une vraie question : qui décide de ce qu'on enseigne comme « la » science, et que laisse-t-on dans l'ombre ? La réponse demande de comparer histoire des sciences, politiques éducatives et philosophie de la connaissance, non de choisir un camp.",
        },
        {
          b: "retenir",
          t: [
            "Trois attitudes devant ce qu'on sait : dogmatique, sceptique, critique ; la dernière est celle que l'éducation devrait cultiver.",
            "Les manuels réécrivent l'histoire comme une accumulation (Kuhn, chapitre XI) : c'est un mécanisme de l'éducation conservatrice.",
            "« Instrumentalisme » a deux sens : épistémologique (théories-outils) et éducatif (former à des outils seulement).",
            "Critiquer l'adhésion sans examen (Coran 2:170) n'est pas critiquer la croyance argumentée.",
            "La thèse décoloniale est une position d'auteur : genèse et validité sont à distinguer.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "physicien-philosophe",
      titre: "Le physicien philosophe : Einstein, Mach, Heisenberg",
      blocs: [
        {
          b: "p",
          t: "L'argument central de l'auteur n'est pas théorique mais historique : les physiciens qui ont renouvelé leur discipline avaient une culture philosophique, et ils l'ont dit. Cette section présente les cas, puis les examine avec la sévérité qui convient à une démonstration par exemples.",
        },
        { b: "h", t: "La culture philosophique des physiciens vers 1900" },
        {
          b: "p",
          t: "À la fin du XIXe siècle, les scientifiques s'interrogent constamment sur la nature de leurs méthodes et sur la valeur de leurs principes. Quatre ouvrages le montrent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ernst Mach (1838-1916)", t: "*La Mécanique, exposé historique et critique de son développement* (1883) critique l'espace et le temps absolus de Newton (le seau de Newton), et défend un positivisme où la science est une « économie de pensée » qui ordonne les sensations. Mach occupe de 1895 à 1901 une chaire de philosophie, en particulier d'histoire et de théorie des sciences inductives, à Vienne." },
            { titre: "Henri Poincaré (1854-1912)", t: "*La Science et l'hypothèse* (1902) : les axiomes de la géométrie sont des conventions, les hypothèses ont des rôles différents (voir le chapitre « L'épistémologie entre science et philosophie : Poincaré et l'amphibologie »)." },
            { titre: "Pierre Duhem (1861-1916)", t: "*La Théorie physique, son objet, sa structure* (1906) : une théorie physique est un système d'équations qui sauve les phénomènes ; l'expérience ne peut jamais tester une hypothèse isolée (voir « Réfutabilité, démarcation et critique de la falsification »)." },
            { titre: "Ludwig Boltzmann (1844-1906)", t: "Défenseur de l'atomisme et de la mécanique statistique, il enseigne, à partir de 1903, la philosophie de la nature à Vienne, après Mach, auquel il s'oppose sur la réalité des atomes." },
          ],
        },
        { b: "h", t: "Einstein et la lettre à Thornton" },
        {
          b: "p",
          t: "Albert Einstein (1879-1955) écrit le 7 décembre 1944 à Robert A. Thornton (archives Einstein 61-574), un enseignant de physique qui l'interrogeait sur la place de l'histoire et de la philosophie des sciences dans la formation, place dont il approuve « entièrement » l'importance : la connaissance du fond historique et philosophique donne, dit-il, cette indépendance à l'égard des préjugés de sa génération dont souffre la plupart des scientifiques. Cette indépendance, fruit de la perspicacité philosophique, est pour lui la marque qui distingue « un simple artisan » ou spécialiste d'un véritable chercheur de vérité (voir Don Howard, « Albert Einstein as a philosopher of science », *Physics Today*, 2005). La lettre est un document réel ; on y voit surtout une conviction pédagogique d'Einstein, pas une preuve.",
        },
        { b: "h", t: "Le cas central : la simultanéité" },
        {
          b: "p",
          t: "L'exemple décisif de l'auteur se trouve dans les *Notes autobiographiques* d'Einstein (publiées en 1949 dans le volume dirigé par Paul Arthur Schilpp, *Albert Einstein, Philosopher-Scientist*). Einstein y raconte qu'à seize ans il s'est demandé ce qu'il verrait en poursuivant un rayon de lumière à la vitesse de la lumière : mécanique et électromagnétisme paraissaient se contredire. Les tentatives pour résoudre cette difficulté échouaient parce qu'un axiome était ancré, à son insu, dans l'esprit : le caractère absolu du temps, c'est-à-dire de la simultanéité. Reconnaître cet axiome et son caractère arbitraire contenait, écrit-il, l'essentiel de la solution ; et la lecture de David Hume et d'Ernst Mach l'a décisivement aidé à ce type de pensée critique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Jusqu'en 1905, les tentatives de résoudre le conflit entre mécanique et électromagnétisme échouaient. (P1)",
            "La cause était un axiome tacite : la simultanéité absolue. (P2)",
            "Le critiquer a été facilité par la lecture de Hume et de Mach, qui exigent qu'un concept se rattache à l'expérience (ici, la simultanéité). (P3)",
            "Donc la philosophie a contribué à la relativité restreinte. (de P1, P2 et P3)",
          ],
        },
        {
          b: "p",
          t: "Dans l'article de 1905 (« Sur l'électrodynamique des corps en mouvement », *Annalen der Physik*), Einstein remplace l'idée de simultanéité absolue par une **procédure opérationnelle** : deux événements en des lieux différents sont simultanés si des signaux lumineux les relient de façon symétrique entre des horloges synchronisées.",
        },
        {
          b: "rem",
          titre: "Ce que l'exemple prouve et ne prouve pas",
          t: "Il montre qu'une critique conceptuelle a joué un rôle dans la découverte, et qu'Einstein l'a reconnu. Il ne montre pas qu'elle a suffi. Poincaré avait analysé dès 1898 la mesure du temps et traité la simultanéité comme une convention ; Hendrik Lorentz avait élaboré, en 1904, des transformations qui portent son nom ; l'expérience de Michelson et Morley (1887) avait mis à mal l'hypothèse de l'éther. Einstein lui-même a mentionné ces apports. La part de Hume et de Mach est attestée, non exclusive.",
        },
        {
          b: "piege",
          titre: "Fertilité interne ou habillage rétrospectif ?",
          t: "Le piège de la démonstration par exemples est de confondre l'**utilité interne** (la philosophie a effectivement guidé la recherche) et la **reconstruction rétrospective** (on relit après coup comme philosophiques des idées nées autrement). Pour le prévenir, il faut établir que le scientifique a invoqué le raisonnement philosophique **avant** la découverte, par des traces contemporaines : lettres, notes de lecture, discussions de l'époque. Le récit de 1949 est lui-même une reconstruction tardive ; ce qui le renforce, c'est qu'on connaît par ailleurs les lectures de la période bernoise d'Einstein (les rencontres de l'« Académie Olympia » avec Maurice Solovine et Conrad Habicht, où l'on lisait notamment Mach, Hume et Poincaré).",
        },
        { b: "h", t: "Mach, puis contre Mach" },
        {
          b: "p",
          t: "L'auteur écrit qu'Einstein remet en question l'empirisme observationnel et la « fixation de Mach » sur les phénomènes observables, « jetant les bases de son approche atomiste en relativité restreinte ». L'énoncé est confus. La relativité restreinte n'est pas une théorie atomiste. L'atomisme d'Einstein est celui de **1905 sur le mouvement brownien**, qui soutient la réalité des atomes contre l'énergétisme d'Ostwald et le phénoménalisme de Mach : Jean Perrin le confirmera expérimentalement (autour de 1908-1909), Ostwald se rallie, Mach reste réservé jusqu'à sa mort. La version correcte : Einstein, nourri de Mach (critique de l'espace et du temps absolus), s'en éloigne ensuite ; en 1905, son travail sur le mouvement brownien appuie les atomes que Mach refusait ; plus tard, il rejette le positivisme strict.",
        },
        {
          b: "histoire",
          titre: "Heisenberg : « c'est la théorie qui décide »",
          t: "Werner Heisenberg (1901-1976), qui avait fait de solides études de grec et lu Platon, raconte dans *La Partie et le tout* (1969) un entretien avec Einstein à Berlin en 1926. Heisenberg dit vouloir ne retenir en physique atomique que les grandeurs observables ; Einstein lui répond que c'est la théorie qui décide de ce qu'on peut observer. La conversation retourne la leçon de Mach contre elle-même : l'observation n'est pas neutre. Heisenberg en gardera, dans *Physique et philosophie* (1958), un souci constant de l'arrière-plan conceptuel de la physique quantique (voir « Faillibilisme et histoire des réfutations » pour l'observation chargée de théorie).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Niels Bohr (1885-1962)", t: "Il a fréquenté le philosophe danois Harald Høffding ; sa notion de **complémentarité** (conférence de Côme, 1927) répond à ce que la mécanique quantique oblige à dire de la connaissance et de l'observation." },
            { titre: "Erwin Schrödinger (1887-1961)", t: "Intérêt durable pour la philosophie, en particulier pour la pensée indienne (le Vedānta) et pour Spinoza ; voir son essai *Meine Weltansicht* (1961)." },
          ],
        },
        { b: "h", t: "Un argument de l'auteur, et ses objections" },
        {
          b: "liste",
          num: true,
          items: [
            "La relativité et la mécanique quantique sont des révolutions majeures. (P1)",
            "Leurs auteurs avaient une formation philosophique. (P2)",
            "Depuis, il n'y a pas eu de révolution comparable. (P3)",
            "Donc la formation philosophique explique les révolutions. (C)",
          ],
        },
        {
          b: "p",
          t: "La faille est classique : on **prend une corrélation pour une cause**. D'autres explications existent : vers 1900, la physique disposait d'anomalies expérimentales exceptionnellement riches (rayonnement du corps noir, effet photoélectrique, expérience de Michelson et Morley, spectres atomiques). Il y a en outre un **biais de sélection** : on regarde les révolutionnaires philosophes, on ne compte pas les physiciens philosophes sans révolution ni les révolutionnaires sans philosophie.",
        },
        {
          b: "p",
          t: "L'auteur affirme encore que Feynman, Schwinger et leurs contemporains, détracteurs de la philosophie, n'ont fait que faire progresser le paradigme sans rupture. C'est contestable : Richard Feynman (formulation par intégrale de chemin, 1948) et Julian Schwinger ont obtenu en 1965, avec Sin-Itiro Tomonaga, le prix Nobel pour l'électrodynamique quantique, au prix d'une profonde reformulation (renormalisation). Que ce soit ou non une « révolution » dépend du critère retenu (pour Kuhn, il faut une incommensurabilité qu'on ne voit guère ici). La thèse est présentée plus justement comme une **objection** à l'auteur.",
        },
        {
          b: "p",
          t: "L'histoire donne un exemple plus nuancé de la critique comme condition de la nouveauté : Galilée critiquait Aristote, qu'il aurait parfois mal compris selon l'auteur. Or Galilée connaissait bien la physique péripatéticienne (ses premiers écrits sur le mouvement, vers 1590, en sont nourris) : il en avait besoin pour dresser ses concepts contre elle. L'esprit critique serait ainsi une « couveuse de la création » : on ne crée pas dans le vide, on crée contre quelque chose. L'idée est féconde et discutable : certaines critiques sont stériles, et Kuhn rappelle que la critique ne suffit pas à fonder un nouveau paradigme.",
        },
        {
          b: "p",
          t: "Dans le même mouvement, l'auteur cite Einstein : « un nouveau type de pensée est essentiel si l'humanité veut survivre ». C'est un extrait du message du Comité d'urgence des scientifiques atomistes, dont Einstein était président (télégramme de mai 1946). La seconde formule qu'on lui prête (« on ne résout pas un problème avec le mode de pensée qui l'a créé ») circule beaucoup, mais **aucune source établie** ne la lui attribue : il ne faut pas la lui attribuer sans réserve. L'auteur y ajoute une valeur de l'attitude philosophique : l'humilité intellectuelle, qui met le questionnement au cœur et ne subordonne pas sa valeur à l'application immédiate.",
        },
        {
          b: "retenir",
          t: [
            "Les physiciens de 1900 (Mach, Poincaré, Duhem, Boltzmann) ont une culture philosophique explicite.",
            "Cas central : la critique de la simultanéité absolue par Einstein, aidée de Hume et de Mach (Notes autobiographiques, 1949).",
            "Einstein se sépare de Mach (mouvement brownien, 1905 ; « c'est la théorie qui décide de ce qu'on peut observer »).",
            "Argument des révolutions philosophiques : corrélation prise pour cause, biais de sélection.",
            "Fertilité interne et habillage rétrospectif se distinguent par des traces contemporaines de la découverte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "utilite",
      titre: "Utilité de la philosophie pour le bon physicien",
      blocs: [
        {
          b: "p",
          t: "Après les exemples, la question générale : à quoi sert la philosophie à un physicien, à un biologiste, à une chimiste en activité ? L'auteur donne plusieurs réponses, dont une qui semble se contredire.",
        },
        { b: "h", t: "Le paradoxe du bon physicien" },
        {
          b: "liste",
          num: true,
          items: [
            "Un bon physicien possède déjà l'esprit philosophique (rigueur conceptuelle, indépendance d'esprit). (P1)",
            "Ce qu'un philosophe pourrait lui apporter, il l'a déjà. (P2)",
            "Donc l'activité du philosophe est sans utilité pour lui au quotidien. (de P1 et P2)",
          ],
        },
        {
          b: "p",
          t: "L'auteur accepte la conclusion mais la retourne : son but n'est pas de prescrire aux scientifiques d'**utiliser** la philosophie, c'est de **dépister** les ingrédients philosophiques « dans le plat scientifique ». Le paradoxe tient à une équivoque sur « philosophe ». S'il s'agit du professionnel de la philosophie, le bon physicien n'en a pas besoin pour chaque calcul. S'il s'agit d'une disposition (questionner, distinguer, justifier), elle ne naît pas toute seule : elle se forme, et c'est pourquoi l'auteur plaide ailleurs pour l'institutionnalisation de l'éducation philosophique. La tension qu'on remarque entre les deux passages se résout ainsi : la philosophie est inutile **comme corps de doctrines** à qui la possède déjà **comme pratique**, mais elle est nécessaire pour former cette pratique.",
        },
        { b: "h", t: "Les quatre usages en amont d'un projet" },
        {
          b: "p",
          t: "Selon l'auteur, les phases initiales d'un projet de recherche appellent une réflexion approfondie sur les fondements philosophiques de la stratégie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Affiner la conception", t: "Préciser la question, ses concepts, ce qui compterait comme réponse." },
            { titre: "Évaluer cohérence et viabilité", t: "Les approches choisies sont-elles compatibles entre elles et avec ce qu'on sait déjà ?" },
            { titre: "Ouvrir la voie à des modèles innovants", t: "Permettre des modèles qui dépassent l'expérience accumulée plutôt que de la prolonger." },
            { titre: "Harmoniser des méthodes différentes", t: "Articuler des méthodes de natures diverses (quantitatives et qualitatives, par exemple), ce qu'on appelle les méthodes mixtes." },
          ],
        },
        { b: "h", t: "Découverte, justification et méthode" },
        {
          b: "p",
          t: "L'auteur ajoute que la formulation de prédictions et d'hypothèses précède l'usage de la méthode scientifique, et relève de la philosophie des sciences : la méthode scientifique teste des hypothèses existantes avec des lois déjà connues et ne crée pas d'idées. En termes classiques, c'est la distinction de Hans Reichenbach (*Experience and Prediction*, 1938) entre **contexte de découverte** (comment naît une idée : psychologie, créativité) et **contexte de justification** (comment on l'éprouve : tests, preuves, logique), exposée dans « Introduction : questions, vocabulaire et histoire de la théorie de la connaissance » et reprise dans « Progrès, vérisimilitude et démonstration dialectique » (histoire interne, histoire externe, découverte et démonstration).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La méthode expérimentale ne sait que tester des hypothèses déjà formulées. (P1)",
            "Formuler une hypothèse est un acte créatif, non réductible à la méthode. (P2)",
            "Donc la création d'hypothèses relève de la composante philosophique. (C)",
          ],
        },
        {
          b: "rem",
          titre: "Objection : « créatif » n'est pas « philosophique »",
          t: "On peut penser la formation d'hypothèses comme une inférence, l'**abduction** de Peirce (voir « Induction, abduction, confirmation et probabilité »), ou comme un travail de modèles : ce n'est pas philosophique au sens strict. Des méthodes d'apprentissage automatique ou d'exploration de données engendrent aujourd'hui des hypothèses : la création d'idées ne se réduit donc pas à la philosophie. L'auteur confond parfois « créatif » et « philosophique » : sa thèse la plus solide est plutôt que la **critique des cadres** (savoir quand une hypothèse n'est pas seulement fausse, mais mal posée) relève d'un travail conceptuel.",
        },
        {
          b: "p",
          t: "Le rôle de la logique dans cette articulation est précis : la **méthode hypothético-déductive** (définie dans « Progrès, vérisimilitude et démonstration dialectique ») repose sur une asymétrie. Si l'hypothèse $p$ implique l'observation $q$ et qu'on n'observe pas $q$, on conclut que $p$ est fausse (*modus tollens*, valide). Si l'on observe $q$, on ne peut pas conclure que $p$ est vraie : ce serait affirmer le conséquent (sophisme formel, étudié dans « Arguments valides et sophismes formels »). Elle est le soubassement de ce que le chapitre « Réfutabilité, démarcation et critique de la falsification » détaille sous le nom de falsifiabilité.",
        },
        { b: "h", t: "Distinguer les formes de science" },
        {
          b: "p",
          t: "L'auteur fait de la formation historique et philosophique un moyen de discerner des formes de science « supérieures » et « inférieures », d'où l'intérêt du critère de falsifiabilité de Karl Popper (*Logik der Forschung*, 1934). Il cite Mario Bunge (1919-2020), physicien et philosophe argentin, pour qui il est toujours utile de savoir ce que l'on fait : sans cette conscience, on risque de pratiquer de la pseudoscience (« What is pseudoscience ? », *The Skeptical Inquirer*, 1984).",
        },
        {
          b: "def",
          titre: "non-science et pseudoscience",
          t: "Une **non-science** est une activité sans prétention scientifique (la poésie, la musique). Une **pseudoscience** est une activité qui se prétend scientifique sans en respecter les critères (l'astrologie, quand elle se donne pour une science de l'influence des astres sur les destinées). Le seul fait de n'être pas une science n'est donc pas un reproche ; c'est la fausse prétention qui est visée. Les critères de démarcation sont exposés dans « Réfutabilité, démarcation et critique de la falsification ».",
        },
        { b: "h", t: "Les bénéfices attendus" },
        {
          b: "p",
          t: "L'auteur énumère de nombreux bénéfices de l'apprentissage de la philosophie des sciences : créativité, innovation, pensée critique, ouverture d'esprit, attitude philosophique fondamentale, universalité de la pensée, indépendance face aux préjugés de la génération, sensibilité aux détails et aux distinctions significatives, curiosité, questionnement, refus de la « vision tunnel », refus de s'incliner devant le traditionalisme, capacité à communiquer au-delà des frontières disciplinaires. On les regroupe en quatre familles.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critique", t: "Doute méthodique, indépendance face aux préjugés, refus du traditionalisme et de l'imitation." },
            { titre: "Créative", t: "Innovation, ouverture d'esprit, capacité d'imaginer d'autres cadres." },
            { titre: "Conceptuelle", t: "Sensibilité aux distinctions fines ; distinguer par exemple l'obscurité (manque de clarté) de la profondeur (richesse de signification) : l'auteur veut qu'on ne confonde pas les deux, en critiquant l'obscurantisme comme l'anti-intellectualisme." },
            { titre: "Communicationnelle", t: "Dialoguer au-delà des frontières disciplinaires, expliquer à d'autres ce qu'on fait." },
          ],
        },
        {
          b: "p",
          t: "Il y ajoute des finalités plus larges : accroître le nombre de « bons physiciens » (expression qui porte, comme « vrai scientifique », un jugement de valeur), combattre l'imitation, le suivisme et la mentalité étroite. Pour l'auteur, cette culture libère l'esprit scientifique des nouvelles générations en lui faisant voir les présupposés philosophiques de son travail, et l'aide à trier, parmi les hypothèses explicatives d'une régularité observée, les plus sophistiquées : ce tri relève de critères philosophiques (simplicité, portée explicative, cohérence), qu'étudie « Paradigmes, incommensurabilité et choix des théories ». Elle aiderait aussi les scientifiques à passer d'un paradigme à un autre en éliminant les hypothèses problématiques ou obsolètes ; Kuhn nuancerait cette idée, car le changement de paradigme ne se réduit pas à une affaire d'arguments (voir « Paradigmes, incommensurabilité et choix des théories »). Jean-Michel Salanskis et ses collègues en font une formule : la philosophie des sciences vise à replacer l'esprit scientifique dans l'attitude qui lui permet de « savoir vraiment ce qu'il sait ».",
        },
        { b: "h", t: "Phases de la substance philosophique" },
        {
          b: "p",
          t: "Dans la phase philosophique, il s'agit d'élaborer une théorie de sorte que le paradigme en place puisse être contesté et, idéalement, réfuté ou affiné. L'auteur y rattache l'idée de **philosophie naturelle**, nom ancien de la physique jusqu'au XIXe siècle (Newton publie en 1687 les *Principes mathématiques de la philosophie naturelle*) : une phase créative, un « jeu de l'esprit », sans laquelle la science se limiterait à la validation. Le mot « scientifique » est d'ailleurs récent : William Whewell le propose en 1833-1834.",
        },
        {
          b: "p",
          t: "Il soutient aussi que les idées fausses font croître la science, et que les théories erronées ne sont nuisibles que lorsqu'elles sont adoptées dogmatiquement. On rapproche ce thème de Popper (*Conjectures et réfutations*, 1963), pour qui la science progresse par des conjectures audacieuses qu'on tente de réfuter, et de Feyerabend (pluralisme théorique). Exemple : l'éther a guidé des recherches fécondes (les modèles de Maxwell s'en inspirent) avant d'être abandonné. L'auteur y ajoute que les tentatives infructueuses de falsification exigent une profondeur philosophique. Voir aussi « Faillibilisme et histoire des réfutations » pour la distinction entre théorie réfutée et théorie utile.",
        },
        {
          b: "retenir",
          t: [
            "Le paradoxe du bon physicien se résout en distinguant la philosophie comme corps de doctrines et comme pratique à former.",
            "Découverte et justification : l'argument de la découverte hors méthode est discutable (abduction, apprentissage automatique).",
            "Modus tollens valide, affirmation du conséquent invalide : l'asymétrie qui fonde la méthode hypothético-déductive.",
            "Non-science (sans prétention scientifique) et pseudoscience (fausse prétention) : ne pas les confondre.",
            "Bénéfices en quatre familles : critique, créative, conceptuelle, communicationnelle.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "implicite",
      titre: "Philosophie implicite et réalisme opératoire",
      blocs: [
        {
          b: "p",
          t: "Une thèse plus forte que l'utilité : la philosophie n'est pas un supplément que le scientifique choisit d'ajouter, elle est déjà là. Pour l'auteur, la philosophie est intrinsèque au processus scientifique : la science a gardé de la philosophie naturelle une **substance philosophique**, partie constitutive du processus, partenaire de la méthode, voire « coextensive » à elle. Il en résulte que la philosophie des sciences n'est pas un domaine autarcique : elle diffuse dans la pratique de toutes les disciplines scientifiques. L'auteur parle d'une philosophie « interne », extraite de la pratique scientifique elle-même.",
        },
        { b: "h", t: "Le physicien fait de la philosophie sans le savoir" },
        {
          b: "liste",
          num: true,
          items: [
            "Toute science repose sur des présupposés philosophiques : réalisme, causalité, uniformité de la nature, déterminisme. (P1)",
            "Les scientifiques peuvent les adopter sans s'en rendre compte. (P2)",
            "Donc nier la philosophie, c'est en faire une mauvaise de façon implicite. (C)",
          ],
        },
        {
          b: "p",
          t: "L'auteur concède qu'on ne peut obliger un philosophe à faire ce qu'un physicien ne saurait faire ; mais le physicien produit spontanément des hypothèses philosophiques, et le « scientifique imitateur » fait mal ces parties-là en niant leur importance. Une version de l'argument se trouve chez John Bell, qui reprochait aux physiciens de négliger les fondements de la mécanique quantique (« Against measurement », 1990), et chez Daniel Dennett : il n'y a pas de science sans bagage philosophique, seulement une science dont le bagage est pris à bord sans examen (*Darwin's Dangerous Idea*, 1995). L'argument ne suppose aucune doctrine particulière : il vaut même contre qui rejette toute métaphysique.",
        },
        {
          b: "p",
          t: "L'auteur observe aussi que la méthode scientifique est souvent vécue comme une série de règles isolées, de « bon sens », alors que ses prémisses viennent de siècles de réflexion. Elle suppose résolues deux questions que la philosophie a longuement débattues : « Comment puis-je savoir si ce que je vois est réel ? » (le scepticisme sur le monde extérieur, de Descartes à Hume, voir « Scepticisme, doute et relativisme ») et « Si X s'est produit hier, est-il plus probable que cela se produise aujourd'hui ? » (le problème de l'induction, posé par Hume dans le *Traité de la nature humaine*, 1739-1740, et l'*Enquête sur l'entendement humain*, 1748 ; voir « Induction, abduction, confirmation et probabilité »). Un enseignement qui ne montre pas ces questions laisse croire que les règles vont de soi.",
        },
        {
          b: "def",
          titre: "préjugé",
          t: "Une croyance **non examinée** : tenue pour vraie sans qu'on ait cherché ses raisons ni ses objections. Les présupposés philosophiques des scientifiques sont souvent des préjugés, faute d'examen critique. Francis Bacon en a fait l'un des thèmes de la science nouvelle : les « idoles » de l'esprit (de la tribu, de la caverne, de la place publique, du théâtre) sont des préjugés dont il faut se débarrasser pour observer la nature (*Novum Organum*, 1620).",
        },
        { b: "h", t: "Quatre objets de l'examen critique" },
        {
          b: "p",
          t: "L'auteur veut redonner à la philosophie sa fonction **cognitive**, qu'elle n'aurait jamais perdue : sonder la pratique scientifique pour y trouver quatre choses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hypothèses tacites", t: "Ce qu'on suppose sans le dire : la simultanéité absolue avant 1905, l'espace plat, l'indépendance des observations." },
            { titre: "Biais cognitifs", t: "Des tendances qui faussent le jugement : par exemple chercher les confirmations plus que les réfutations (Peter Wason, 1960)." },
            { titre: "Sauts logiques", t: "Des inférences non valides : affirmer le conséquent, généraliser hâtivement. Repérer un saut logique, c'est reconnaître une inférence invalide (voir « Arguments valides et sophismes formels »)." },
            { titre: "Fondations conceptuelles", t: "Le sens des concepts de base (système, mesure, espace, temps) et leur légitimité." },
          ],
        },
        {
          b: "rem",
          titre: "Un néologisme d'auteur",
          t: "L'auteur appelle « science philosophique » (et, pour les mathématiques, « mathématiques philosophiques ») cette zone d'interpénétration. Le terme est de lui, et ne désigne aucune discipline reconnue ; il vaut comme étiquette pour ce que d'autres appellent fondements, philosophie interne d'une science ou épistémologie régionale.",
        },
        { b: "h", t: "Le « réalisme opératoire » des physiciens" },
        {
          b: "p",
          t: "L'auteur attribue aux physiciens une philosophie implicite, qu'il décrit par le **réalisme approximatif**, ou « réalisme opérationnel » : une croyance en la réalité objective des entités théoriques. Tout scientifique est ainsi philosophe, qu'il le sache ou non. Les termes ne sont pas usuels : la position s'appelle d'ordinaire **réalisme scientifique** (les théories mûres sont approximativement vraies, et leurs termes théoriques réfèrent). Le mot « opérationnel » invite à une confusion avec l'**opérationnalisme** de Percy Bridgman (*The Logic of Modern Physics*, 1927), pour qui un concept se définit par les opérations de mesure qui l'établissent : cette doctrine est fort éloignée du réalisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "En faveur : l'argument du miracle", t: "Le succès prédictif de la science serait un miracle si ses théories ne décrivaient rien du réel (Hilary Putnam, 1975). Voir « Induction, abduction, confirmation et probabilité » et « Expérimentation, réductionnisme, systèmes et métascience »." },
            { titre: "Contre : la méta-induction pessimiste", t: "Des théories passées, réussies, étaient fausses (l'éther, le calorique) : Larry Laudan, 1981. Voir « Faillibilisme et histoire des réfutations »." },
            { titre: "Contre : l'empirisme constructif", t: "Bas van Fraassen (*The Scientific Image*, 1980) : accepter une théorie, c'est la croire adéquate aux phénomènes observables, sans croire à ses entités inobservables." },
          ],
        },
        {
          b: "p",
          t: "L'auteur affirme que comprendre ce que sont réellement les objets scientifiques (la fonction d'onde par exemple) et comment ils traduisent la réalité est la seule voie de dépasser le perfectionnement technique. L'exemple de la fonction d'onde est instructif : la physique quantique prétend-elle décrire la réalité ou seulement prédire des mesures ? La question n'est pas tranchée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La fonction d'onde est un état réel", t: "David Bohm (1952) : une onde pilote guide des particules à positions définies. Hugh Everett (1957) : l'état quantique de l'univers entier est réel, et la mesure ne le réduit pas, elle y ramifie les observateurs." },
            { titre: "La fonction d'onde est un état de connaissance", t: "Niels Bohr et l'interprétation de Copenhague (lecture contestée, car Bohr évitait de parler de la « réalité » quantique) ; plus clairement le **QBisme** (Christopher Fuchs, N. David Mermin, Rüdiger Schack), pour qui l'état quantique exprime les degrés de croyance d'un agent." },
            { titre: "Un résultat de 2012", t: "Matthew Pusey, Jonathan Barrett et Terry Rudolph ont démontré que, sous certaines hypothèses, un état quantique ne peut pas être simplement un état de connaissance sur un état physique sous-jacent. Le résultat contraint certaines versions de la deuxième position, il ne clôt pas le débat." },
          ],
        },
        {
          b: "piege",
          titre: "« Tais-toi et calcule » n'est pas de Feynman",
          t: "La formule « *shut up and calculate* » résume l'attitude instrumentaliste : utiliser le formalisme sans s'interroger sur son interprétation. On l'attribue souvent à Richard Feynman, mais David Mermin, qui l'a formulée en 1989, a précisé que rien ne permet de l'attribuer à Feynman (« Could Feynman have said this ? », *Physics Today*, 2004). C'est un cas d'**erreur d'attribution** : la citation circule, la source manque.",
        },
        {
          b: "retenir",
          t: [
            "Argument de la philosophie implicite : nier la philosophie, c'est en faire une mauvaise sans le savoir.",
            "Préjugé = croyance non examinée (les idoles de Bacon).",
            "Quatre objets d'examen : hypothèses tacites, biais, sauts logiques, fondations conceptuelles.",
            "« Réalisme opératoire » : lire réalisme scientifique ; ne pas confondre avec l'opérationnalisme de Bridgman.",
            "La fonction d'onde : état réel (Bohm, Everett) ou état de connaissance (QBisme) ; le slogan « tais-toi et calcule » est d'inspiration instrumentaliste.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "mathematiques",
      titre: "Mathématiques et enseignement (Grothendieck)",
      blocs: [
        {
          b: "p",
          t: "Pour l'enseignement, l'auteur choisit les mathématiques comme cas d'école. C'est la science de l'abstraction par excellence, et c'est aussi celle qui a la réputation d'être la plus neutre. Sa thèse : le plus dangereux, dans l'éducation, est de transformer l'esprit, faculté libre, en machine restreinte ; les mathématiques, instrument d'émancipation, sont devenues pour une grande part outil de soumission.",
        },
        { b: "h", t: "Une quête de la structure du réel" },
        {
          b: "p",
          t: "L'auteur rappelle que les mathématiques furent d'abord une quête de la structure profonde du réel, un art de penser, voire une pratique contemplative où la certitude émerge du doute. Il cite Thalès et Pythagore (VIe siècle av. J.-C.), al-Khwārizmī (IXe siècle ; son *Kitāb al-jabr wa-l-muqābala* donne son nom à l'**algèbre**, et son nom lui-même a donné « algorithme »), Descartes (*La Géométrie*, 1637 ; le doute méthodique, d'où sort la certitude du *cogito*) et Alexandre Grothendieck (1928-2014, médaille Fields en 1966, refondateur de la géométrie algébrique). Les révolutions de la physique (copernicienne, relativité, quantique) ont été permises, selon lui, par des esprits qui refusaient de se soumettre aux paradigmes établis : Einstein, Heisenberg, Bohr, Schrödinger, Boltzmann, Mach. Les qualités philosophiques (ouverture d'esprit, attitude critique, universalité de la pensée) se retrouvent dans les trois perspectives, socratique, aristotélicienne et kantienne, présentées plus haut.",
        },
        { b: "h", t: "La dérive procédurale" },
        {
          b: "liste",
          num: true,
          items: [
            "Les mathématiques libèrent de l'évidence immédiate : elles sont la science de l'abstraction. (P1)",
            "Les systèmes éducatifs standardisés les réduisent à des procédures mécaniques et à l'évaluation chiffrée. (P2)",
            "Donc elles perdent leur pouvoir émancipateur. (C)",
          ],
        },
        {
          b: "p",
          t: "L'auteur décrit une pédagogie qui vise la réussite normative plutôt que la compréhension : l'élève applique des règles, récite des formules, résout des exercices stéréotypés, mais interroge rarement le « pourquoi » des règles ; il apprend à craindre l'erreur plus qu'à la comprendre comme un passage vers la connaissance, se conforme aux solutions données, et le système produit une stratification sociale silencieuse : les uns sont proclamés « intelligents », les autres relégués. Il rapproche cette dérive de la critique d'Ivan Illich (1926-2002), pour qui l'école est l'institution qui apprend à s'aligner (*Une société sans école*, 1971). On peut y voir le **curriculum caché**, expression de Philip Jackson (*Life in Classrooms*, 1968) : ce que l'école enseigne par son fonctionnement, au-delà de ses programmes.",
        },
        {
          b: "rem",
          titre: "Objection : procédure et compréhension se soutiennent",
          t: "La maîtrise de procédures est aussi condition de la compréhension : l'automatisation libère la mémoire de travail (voir « Attention, mémoire, apprentissage et états de conscience »). Opposer procédure et compréhension est excessif ; la bonne question est de savoir si l'on **s'arrête** à la procédure. Le chapitre de la logique « Raisonnements mathématiques » montre ce que sont, en pratique, une preuve directe, par l'absurde, par récurrence : des méthodes à comprendre autant qu'à exécuter.",
        },
        {
          b: "p",
          t: "Quant à l'erreur, la tradition bachelardienne en fait le moteur de la connaissance : l'esprit scientifique se forme en rectifiant ses erreurs (Gaston Bachelard, *La Formation de l'esprit scientifique*, 1938). Une pédagogie qui traite l'erreur comme une étape, non comme une faute, retrouve cette idée.",
        },
        { b: "h", t: "La neutralité des mathématiques" },
        {
          b: "p",
          t: "Les mathématiques sont-elles « neutres » ? La question tient en une distinction.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Neutralité des résultats", t: "Un théorème est vrai quel que soit l'usage qu'on en fait. Cette neutralité est solide." },
            { titre: "Non-neutralité de l'enseignement", t: "Le choix des programmes, des évaluations et des finalités n'est jamais neutre : les mathématiques peuvent servir de mesure, de classement, de contrôle social, ou d'outil de libération de l'esprit, d'art de questionner et d'inventer." },
          ],
        },
        {
          b: "p",
          t: "Dans les systèmes actuels, dit l'auteur, elles sont souvent réduites à un « instrument de mesure » (mesurer les acquis en quarante minutes, classer les intelligences, standardiser les performances). Ce processus effacerait leur vocation première, que l'auteur rattache à Grothendieck : celle d'une discipline de pensée critique, non d'un outil administratif de tri.",
        },
        { b: "h", t: "La preuve : convaincre ou faire comprendre" },
        {
          b: "p",
          t: "L'auteur retient de Grothendieck que la preuve n'est pas seulement un moyen de convaincre : c'est un acte de compréhension intérieure du monde mathématique, et c'est dans cet acte solitaire que se trouve d'abord la création, le reste venant de surcroît (*Récoltes et Semailles*, rédigé en 1983-1986, publié en 2022 chez Gallimard). Cette conception distingue deux fonctions de la preuve.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Preuve qui convainc", t: "Fonction sociale, de justification : établir que c'est vrai et le faire accepter à la communauté." },
            { titre: "Preuve qui explique", t: "Fonction explicative : montrer **pourquoi** c'est vrai. Mark Steiner (1978) distingue les preuves qui prouvent de celles qui expliquent ; Paolo Mancosu développe la question dans ses travaux sur l'explication mathématique ; Reuben Hersh (1993) soutient qu'une preuve doit à la fois convaincre et expliquer." },
          ],
        },
        {
          b: "p",
          t: "La distinction rejoint celle du **constructivisme** en mathématiques (voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants » et, dans la logique, l'intuitionnisme), qui exige qu'une preuve donne une construction, donc une compréhension, et pas seulement une conclusion.",
        },
        { b: "h", t: "Vers une refondation : douter, construire, oser" },
        {
          b: "p",
          t: "L'auteur veut qu'on enseigne les sciences comme un **art du doute et du questionnement** : initier les élèves à la capacité de douter, à la joie de bâtir des concepts, à l'audace de poser des hypothèses inédites. Trois verbes pédagogiques : **douter**, **construire des concepts**, **oser des hypothèses**. Les questions types sont : « Pourquoi ? », « Et si ? », « Que se passerait-il si nous changions d'hypothèse ? » : cette dernière est la **méthode contrefactuelle**, qui consiste à modifier une hypothèse pour voir ce qui change.",
        },
        {
          b: "p",
          t: "La pédagogie recherchée valorise le questionnement, la position critique, la pensée universelle, la recherche du vrai et du sens, l'erreur comme étape nécessaire vers la connaissance, et refuse de réduire l'élève à une fonction dans un système de production de résultats. Conclusion partielle : il faut libérer les sciences pour libérer l'esprit, en restaurant la dimension philosophique de l'enseignement des mathématiques et en les libérant de leur réduction à une technique de classement, pour les enseigner comme un art de vivre dans l'incertitude.",
        },
        {
          b: "piege",
          titre: "Les « pourquoi » sont-ils des tortues jusqu'en bas ?",
          t: "À Lawrence Krauss, qui jugeait vaine la chaîne des « pourquoi » (son argument est exposé dans « Science et philosophie : querelle, autonomisation, apports »), l'auteur répond qu'ils ne sont pas des tortues jusqu'en bas. Il ne développe pas l'argument ; on peut le compléter. Une régression d'explications peut s'arrêter à un **fait brut** (sans explication), à une explication **autosuffisante** (qui n'a pas besoin d'autre raison), ou se prolonger sans fin sans que ce soit un vice (régression « vertueuse », où chaque pas éclaire le précédent). Le choix entre ces options est au cœur du **principe de raison suffisante** et de l'argument cosmologique (voir « Création du monde : ḥudūth et qidam », dans le domaine « Philosophie de la nature »).",
        },
        {
          b: "retenir",
          t: [
            "Les mathématiques sont neutres dans leurs résultats, non dans leur enseignement.",
            "La pédagogie procédurale craint l'erreur ; on peut la traiter comme une étape (Bachelard), sans nier le rôle des automatismes.",
            "La preuve a deux fonctions : convaincre et expliquer.",
            "Trois verbes d'une refondation : douter, construire des concepts, oser des hypothèses ; méthode contrefactuelle.",
            "Une régression de « pourquoi » peut s'arrêter à un fait brut, à une explication autosuffisante, ou se prolonger sans vice.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "objectifs",
      titre: "Enseigner par objectifs conceptuels",
      blocs: [
        {
          b: "p",
          t: "Après le diagnostic, la réponse de l'auteur : une **éducation scientifique philosophiquement informée**. Elle repose sur une observation simple : chaque fois qu'on enseigne la science, on enseigne aussi une philosophie, qu'on le veuille ou non.",
        },
        { b: "h", t: "L'épistémologie implicite de l'enseignant" },
        {
          b: "liste",
          num: true,
          items: [
            "Tout enseignant a une conception de ce qu'est la science. (P1)",
            "Cette conception se transmet aux étudiants et façonne leur image de la science. (P2)",
            "Donc l'enseignement des sciences est toujours aussi philosophique, qu'on le veuille ou non. (C)",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "La science comme collection de faits", t: "L'image de l'**inductivisme naïf** : la science accumule des observations, dont les lois se dégagent. Elle suit la leçon qui énonce sans montrer comment on sait." },
            { titre: "La science comme suite de conjectures", t: "L'image **poppérienne** : on propose des hypothèses audacieuses qu'on cherche à réfuter ; les théories sont provisoires." },
            { titre: "La science comme construction collective", t: "L'image **kuhnienne** : des communautés travaillent dans un paradigme, jusqu'à ce que la crise y mette fin." },
          ],
        },
        {
          b: "p",
          t: "La philosophie des sciences offre les moyens de rendre explicite cette dimension. On vise deux objectifs : mieux enseigner les sciences techniques (par une compréhension plus profonde) et transmettre la dimension culturelle et épistémologique de la science. La recherche en didactique sur la « nature de la science » (Norman Lederman et ses collègues) va dans ce sens : ces conceptions se modifient mieux par un enseignement explicite et réflexif que par la seule pratique d'activités scientifiques.",
        },
        { b: "h", t: "Cacher la genèse : l'argument de Jarrosson" },
        {
          b: "p",
          t: "L'auteur cite Bruno Jarrosson (*Invitation à la philosophie des sciences*, Seuil, 1992, p. 8) : l'élève trébuche parfois non par sa faute, mais parce qu'on lui cache la genèse de ce qu'on lui apprend ; la science scolaire s'enrobe d'un mystère qui accroît la difficulté, et un enseignement détaché de son histoire ne restitue pas le questionnement, pourtant si important pour la compréhension. Jarrosson critique une pédagogie qui présente la science comme un système rigide et indiscutable, fait de vérités absolues et de lois universelles.",
        },
        {
          b: "ex",
          titre: "Enseigner la gravitation",
          t: "Présenter la gravitation comme une propriété intrinsèque de la nature, sans dire comment Newton la concevait, évacue le questionnement d'origine. Newton écrit en 1687 les *Principes mathématiques de la philosophie naturelle* ; dans le scholie général ajouté en 1713, il déclare ne pas « feindre d'hypothèse » sur la cause de la gravité. Huygens et Leibniz lui reprochaient l'action à distance comme une qualité occulte. L'élève qui connaît ce débat comprend que la loi de la gravitation est une construction, pas une évidence, et voit mieux ce que la relativité générale a changé.",
        },
        { b: "h", t: "Un programme en six rubriques" },
        {
          b: "p",
          t: "L'auteur propose un enseignement global, organisé autour d'**objectifs conceptuels et épistémiques**, qui reflète non seulement le contenu scientifique mais aussi ses fondements, ses présupposés, ses valeurs, ses limites et son évolution historique et culturelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fondements", t: "Sur quoi s'appuie le résultat : quels axiomes, quels concepts primitifs, quelles mesures ? (Exemple : qu'est-ce qu'une force ?)" },
            { titre: "Présupposés", t: "Ce qu'on suppose sans le démontrer : espace et temps absolus chez Newton, uniformité de la nature, indépendance de l'observateur." },
            { titre: "Valeurs", t: "Ce qui guide le choix des théories : simplicité, fécondité, accord avec les faits (voir « Paradigmes, incommensurabilité et choix des théories »)." },
            { titre: "Limites", t: "Le domaine de validité : la mécanique de Newton vaut pour les vitesses faibles devant celle de la lumière (voir « Faillibilisme et histoire des réfutations »)." },
            { titre: "Histoire", t: "Les controverses, les abandons, les alternatives écartées ; la genèse du concept." },
            { titre: "Culture", t: "La place de la science dans la pensée, les arts, les institutions d'une époque." },
          ],
        },
        {
          b: "p",
          t: "L'auteur ajoute : la philosophie seule ne garantit pas la compréhension scientifique, et la science seule ne permet pas de saisir le fonctionnement de la science. Les deux dimensions se renforcent mutuellement et appellent une prise de conscience interdisciplinaire.",
        },
        { b: "h", t: "La transposition didactique" },
        {
          b: "p",
          t: "La didactique a un nom pour ce que dit Jarrosson : la **transposition didactique**. Le sociologue Michel Verret l'avait décrite en 1975 ; le didacticien Yves Chevallard (*La Transposition didactique*, 1985) en fait un concept : le savoir « savant » (celui des chercheurs) devient un « savoir à enseigner » (programmes, manuels), puis un « savoir enseigné » (ce qui se dit en classe). Chaque passage simplifie, découpe, **décontextualise** : on retire les questions d'où le savoir est né. L'effort demandé à l'enseignant est de reconstituer, autant que possible, ce questionnement.",
        },
        { b: "h", t: "Au-delà des sciences : un domaine unificateur" },
        {
          b: "p",
          t: "Cette approche ne se limite pas aux sciences : elle s'étend à l'histoire, à l'informatique, à l'économie, à la géographie. La philosophie y retrouverait un statut de **domaine unificateur**, utile contre l'hyperspécialisation. L'auteur propose de l'institutionnaliser dès le secondaire et dans le supérieur, pour reconnecter les savoirs. Il demande donc une formation historique et philosophique au cœur des cursus scientifiques, et fait de la philosophie des sciences non pas un domaine à part, mais une dimension de tous les domaines scientifiques.",
        },
        {
          b: "rem",
          titre: "Objections à prévoir",
          t: "(a) **Le temps de classe** : ajouter une dimension épistémologique sans retirer de contenu revient à surcharger les programmes. (b) **La formation des maîtres** : on n'enseigne pas ce qu'on n'a pas appris. (c) **Le risque de bavardage** : une épistémologie sans exercices ni exemples précis n'apprend rien. (d) **L'évaluation** : comment noter un questionnement ? L'auteur ne répond pas à ces points ; la réponse demande des dispositifs précis (cas d'histoire des sciences, débats argumentés, lecture de textes originaux).",
        },
        {
          b: "retenir",
          t: [
            "Toute leçon de science transmet une épistémologie implicite : inductiviste, poppérienne ou kuhnienne.",
            "Cacher la genèse d'un savoir accroît sa difficulté (Jarrosson) ; la transposition didactique décrit ce processus.",
            "Programme en six rubriques : fondements, présupposés, valeurs, limites, histoire, culture.",
            "La philosophie des sciences peut servir de domaine unificateur contre l'hyperspécialisation.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "neurosciences-pedagogie",
      titre: "Neurosciences cognitives et pédagogie (attention, mémoire, feed-back)",
      blocs: [
        {
          b: "p",
          t: "Dernier volet de la thèse : si l'enseignement des sciences doit être éclairé, par la philosophie mais aussi par ce qu'on sait de la manière dont on apprend, que valent les promesses des neurosciences ? Cette section examine, d'abord, la **thèse neuro-éducative**, puis les notions et les outils que propose un diaporama de formation d'enseignants (H. Dangoumau, *Les sciences cognitives, panorama théorique et pratique*, CASNAV de La Réunion, 2019). La psychologie de l'attention, de la mémoire, de l'oubli, de la métacognition et de la motivation, elle, est étudiée dans « Attention, mémoire, apprentissage et états de conscience » : on n'y revient pas. On ne garde ici que ce qui s'y ajoute.",
        },
        { b: "h", t: "Deux citations à examiner" },
        {
          b: "p",
          t: "Le diaporama s'ouvre sur deux citations, avec la question : « Que pensez-vous de ça ? » Elles se prêtent à une analyse d'arguments.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Stanislas Dehaene", t: "« Les enseignants doivent devenir des experts de la dynamique cérébrale de leurs élèves » : personne ne devrait connaître mieux qu'eux les lois de la pensée en développement, les principes de l'attention et de la mémoire. Thèse **neuro-éducative** : l'enseignement doit s'appuyer sur la connaissance du cerveau." },
            { titre: "Un promoteur des neurosciences cognitives (Berthier)", t: "Grâce aux neurosciences cognitives, le taux de réussite des apprenants et leur rapport à l'apprentissage peuvent s'accroître significativement, estompant « mécaniquement » la difficulté, donc le décrochage scolaire et universitaire." },
          ],
        },
        {
          b: "p",
          t: "On reconstruit le premier argument ainsi :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Apprendre, c'est modifier le cerveau. (P1)",
            "Les sciences cognitives établissent des lois de l'attention et de la mémoire. (P2)",
            "Donc l'enseignant efficace connaît ces lois. (C)",
          ],
        },
        {
          b: "rem",
          titre: "Les objections",
          t: "(a) **La distance entre laboratoire et classe** : un résultat obtenu sur des tâches contrôlées avec des adultes ne se transpose pas sans épreuve à une classe de trente élèves (John Bruer, « Education and the brain: a bridge too far », *Educational Researcher*, 1997 ; Emmanuel Sander et ses coauteurs, *Les neurosciences en éducation : mythes et réalités*, 2018). (b) **Le passage du descriptif au prescriptif** : savoir comment fonctionne l'attention ne dit pas quoi enseigner ni pourquoi : il faut des fins, que la science ne fournit pas (c'est le thème, depuis Hume, du passage de l'« est » au « doit »). (c) **Les neuromythes** : le projet s'accompagne d'idées reçues (cerveau droit contre cerveau gauche, dix pour cent du cerveau, styles d'apprentissage). La thèse reste vraie sous une forme plus modeste : certains résultats de la psychologie cognitive (effet d'espacement, effet de test) sont solides, et un enseignant a intérêt à les connaître.",
        },
        {
          b: "piege",
          titre: "« Mécaniquement » : de « peut aider » à « résout automatiquement »",
          t: "L'adverbe suppose un lien causal automatique entre connaissance neuroscientifique et réussite scolaire. C'est une **surgénéralisation** : un moyen qui *peut* aider devient un moyen qui *résout*. On repère ici un saut inférentiel, de la même famille que l'induction hâtive ou le passage de la corrélation à la cause.",
        },
        { b: "h", t: "Qu'appelle-t-on « neurosciences cognitives » ?" },
        {
          b: "p",
          t: "Au sens courant, les neurosciences cognitives étudient les bases neurales des fonctions cognitives (voir « Neurosciences cognitives et alternatives au cognitivisme »). Au sens du diaporama, il s'agit de disciplines qui s'appuient sur des expérimentations scientifiques pour proposer des **pistes pédagogiques** sur cinq axes : l'attention, l'implication, la mémorisation, la compréhension, la place du numérique. Les définitions de « sciences cognitives », « cognitivisme » et « neurosciences » sont déjà données dans « Histoire et disciplines des sciences cognitives » et dans « Attention, mémoire, apprentissage et états de conscience ».",
        },
        { b: "h", t: "La charge cognitive (Sweller)" },
        {
          b: "def",
          titre: "charge cognitive",
          t: "John Sweller (psychologue australien, 1988) appelle **charge cognitive** ce qu'exige une tâche de la mémoire de travail, dont la capacité est limitée. Le diaporama en distingue deux formes : la charge **intrinsèque**, liée à la difficulté propre du contenu ; la charge **extrinsèque**, liée à la manière dont il est présenté. Une **surcharge** survient quand le total dépasse ce que la mémoire de travail peut traiter ; la littérature ajoute parfois une charge « pertinente », dont le statut est discuté.",
        },
        {
          b: "ex",
          titre: "D'où vient la difficulté ?",
          t: "Un élève échoue à un problème de géométrie dont la figure et les données sont éparpillées sur deux pages : la difficulté est **extrinsèque** (la présentation), et on l'allège en regroupant. Un autre échoue parce qu'il ne maîtrise pas la notion de rapport : la difficulté est **intrinsèque**, et exige d'apprendre la notion. La même réponse (« simplifier ») ne convient pas aux deux. Sur la mémoire de travail et ses limites, voir « Attention, mémoire, apprentissage et états de conscience ».",
        },
        { b: "h", t: "Le feed-back" },
        {
          b: "def",
          titre: "feed-back (rétroaction)",
          t: "Message adressé à l'élève pour l'informer de ce qu'il a réussi et de ce qu'il doit améliorer afin de réussir une tâche ou d'atteindre un objectif d'apprentissage. Référence : John Hattie et Helen Timperley, « The power of feedback », *Review of Educational Research*, 2007. Le diaporama lui attribue dix critères d'efficacité.",
        },
        {
          b: "p",
          t: "Cinq descriptions d'un même objet, qui se complètent : les niveaux, les fonctions, les questions, les types simples et les types complexes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Cinq niveaux (diaporama)", t: "**Tâche** : adéquation des actions de l'élève au travail demandé. **Processus** : les processus cognitifs employés. **Produit** : la réalisation finale. **Métacognition** : la stratégie et les régulations. **Personne** : le sens de la tâche et les encouragements. Hattie et Timperley, eux, distinguent quatre niveaux : la tâche, le processus, l'autorégulation et le soi. Le diaporama ajoute le « produit »." },
            { titre: "Quatre fonctions", t: "**Confirmer**, en la justifiant, une réponse adéquate (« Ta réponse est juste parce que… »). **Ajuster** la compréhension si la réponse est confuse. **Ajouter ou rappeler** une information manquante. **Restructurer** les connaissances pour corriger une vision erronée (« Ce n'est pas la bonne idée, reprends… »)." },
            { titre: "Cinq questions de l'élève", t: "Après le feed-back, l'élève devrait pouvoir répondre : Où en suis-je de mes apprentissages (sens, niveau atteint) ? Quel est l'objectif à atteindre (but, produit) ? Quelle tâche dois-je accomplir (contenu, processus) ? Quelle attitude dois-je adopter (savoir-être, activité) ? Comment faire pour y parvenir (stratégie, autorégulation) ? Hattie et Timperley formulent trois questions : où vais-je ? comment y vais-je ? et ensuite ?" },
            { titre: "Types simples", t: "**Assertif** (« C'est juste », « C'est faux »). **Évaluatif** (« C'est bien fait »). **De niveau atteint** (« Tu n'as su faire que la moitié du travail »). **De progrès** (« C'est mieux que tout à l'heure »). **De comparaison** (« Les autres ont tous réussi »)." },
            { titre: "Types complexes", t: "Le feed-back de **validité** : cognitive (« Tu utilises mal cet outil »), de la tâche (« Tu aurais dû faire cela »), fonctionnelle (« Tu penses avoir bien fait, mais… »). Le feed-back de **capacité** : prédictif (« Tu es capable de… ») ou causal (« Tu es doué pour ça »). Le feed-back d'**effort** : prédictif (« Tu réussiras si tu… ») ou causal (« Tu n'as pas assez travaillé »)." },
          ],
        },
        {
          b: "rem",
          titre: "Un feed-back n'est pas toujours efficace",
          t: "Selon le diaporama, le feed-back positif nourrit le sentiment d'efficacité personnelle et la motivation, le négatif conduit à la résignation apprise et à la démotivation. Le schéma est trop simple. La littérature montre que l'effet du feed-back dépend de ce sur quoi il porte : l'éloge de la personne (« Tu es doué ») est le moins efficace, l'information sur la tâche et le processus l'est davantage, et une partie notable des interventions de feed-back dégrade la performance (Avraham Kluger et Angelo DeNisi, 1996). Un feed-back négatif **informatif** (« Voici où le raisonnement dévie ») n'est donc pas démotivant en soi. Le diaporama en tire pourtant une idée juste : le feed-back interroge le **statut de l'erreur** en classe, qui doit être comprise comme un signe d'apprentissage et non comme une faute. Sur l'efficacité personnelle et la résignation apprise, voir « Attention, mémoire, apprentissage et états de conscience ».",
        },
        { b: "h", t: "La boîte à outils de l'enseignant" },
        {
          b: "p",
          t: "Le diaporama organise ses conseils autour de six thèmes. On donne ici leur contenu, sans redire les notions de psychologie qui les fondent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Développer l'attention", t: "Sept pistes : recentrer, écouter collectivement les consignes et les faire reformuler (un élève reformule, un second confirme), ne pas distribuer pendant qu'on explique, proposer des exercices d'attention soutenue et des exercices à pièges, faire suivre un exposé d'une restitution (QCM, vrai-faux, quiz, restitution des essentiels)." },
            { titre: "Mémorisation active", t: "Un apprentissage structuré (précision, liens et association multiple, sens) ; des **encarts de mémorisation** (insérés par l'enseignant ou co-construits) ; des techniques : vocalisation, schémas, cartes mentales, feed-back proches." },
            { titre: "Apprentissage expansé", t: "Réactiver régulièrement (le diaporama propose 1, 2, 4, 8 et 16 semaines, avec du multitesting), réviser par questions-réponses plutôt que par relecture. Trois modes de rappel, du plus difficile au plus facile : **libre**, **indicé**, par **reconnaissance** (le QCM). Voir « Attention, mémoire, apprentissage et états de conscience » pour l'effet d'espacement et l'effet de test." },
            { titre: "Contre l'oubli", t: "Test flash, logiciels de mémorisation (Anki), cahier de réactivation, tissage à l'oral." },
            { titre: "Aider à comprendre", t: "Trois étapes : identifier les prérequis pour les pré-activer ; acquérir les mots et concepts nouveaux par mémorisation active ; construire des liens (schémas, cartes mentales, verbalisation pour soi et pour autrui)." },
            { titre: "Gérer les prérequis", t: "Cinq pistes : sélectionner les mots et concepts nécessaires ; les faire s'approprier par des exercices simples ; préparer et étayer les élèves en difficulté ; contrôler rapidement par un quiz ; répéter une évaluation diagnostique en fin de séquence." },
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Favoriser la métacognition", t: "Dix questions environ, en trois temps. **Avant** : de quoi avais-tu besoin ? **Pendant et après** : comment as-tu fait, par quoi as-tu commencé, qu'est-ce qui t'a aidé, quelles ont été tes difficultés, qu'est-ce qui t'a manqué ? **Transfert** : cette activité ressemble-t-elle à une autre, aurais-tu pu faire autrement, que pourras-tu réutiliser, quels conseils donnerais-tu à un autre élève, que vas-tu changer ?" },
            { titre: "Apprendre à apprendre", t: "Pour l'enseignant, une centration sur les apprentissages : transposition du savoir savant au savoir enseigné, observation des processus, différenciation, stratégie plutôt que programme. Pour l'élève, une centration sur le rapport au savoir (connaître, comprendre, tâche, situation, objectifs, attitudes, ressources). Le tout dans un **enseignement explicite**. Sur la transposition, voir la section précédente." },
            { titre: "Dix-sept conditions de la motivation", t: "Un but explicite ; des objectifs précis ; des feed-back réguliers ; une valorisation des progrès (circuit de la récompense), mesurée par rapport au progrès ; une élévation progressive des exigences ; un changement de représentation de l'échec ; une évaluation adaptée ; la lutte contre la résignation apprise ; des prérequis clairs et solides ; la recherche de la motivation intrinsèque ; une posture d'accompagnement ; un travail coopératif ; une autonomie accompagnée ; le sentiment d'efficacité personnelle ; des activités choisies ; un cadre sécurisant. Elles se rangent selon les trois besoins de l'autodétermination (autonomie, compétence, appartenance), étudiés dans « Attention, mémoire, apprentissage et états de conscience »." },
            { titre: "Évaluation", t: "Trois éléments : l'**ancrage** (structuration, prérequis, métacognition, transfert) ; le **temps et l'oubli** (courbe de l'oubli, temps long, sélection des essentiels, synchroniser acquisition et évaluation) ; la **mémorisation** (modes de rappel, tests plutôt que relecture, multitesting). L'oubli est un mécanisme naturel, que l'évaluation doit intégrer." },
            { titre: "Numérique : dix pistes", t: "Mémorisation individualisée (Anki) ; gestion des prérequis (Padlet, Socrative, Plickers) ; séquences en présentiel au tableau numérique ; banques de ressources ; acquisition de procédures ; feed-back de rectification ; pré-tests de positionnement ; maîtrise de la durée d'acquisition individualisée ; interactivité et implication ; développement de l'attention." },
          ],
        },
        { b: "h", t: "Dispositifs : cogniclasses et escape games" },
        {
          b: "cartes",
          items: [
            { titre: "Cogniclasses", t: "Dispositif de l'académie de La Réunion : une **classe à projet**, avec si possible l'équipe pédagogique complète (dans le premier degré, l'enseignant de la classe), des pistes appuyées sur les apports des sciences cognitives, un recours accentué au numérique ; axes privilégiés : mémorisation, compréhension, attention, implication active, évaluation. Cinq objectifs : lutter contre le décrochage et la difficulté scolaire, aider l'enseignant à mieux comprendre ce que signifie apprendre, aider les élèves à comprendre comment ils apprennent, les préparer au monde de demain, remotiver enseignants et élèves." },
            { titre: "Escape games pédagogiques", t: "Les jeux d'évasion sont nés au Japon en 2007 et sont arrivés en France en 2013 ; les versions pédagogiques s'inscrivent dans la tradition des jeux sérieux. Objectifs : règles, compétences, coopération, émulation. Modalités : découverte, investigation, essai-erreur, socioconstructivisme, manipulation. Condition : **institutionnaliser** les apprentissages, pour éviter la dérive ludique ou compétitive." },
          ],
        },
        { b: "h", t: "Petit lexique" },
        {
          b: "cartes",
          items: [
            { titre: "Apprenance (Philippe Carré)", t: "L'ensemble durable de dispositions favorables à l'acte d'apprendre : cognitives, affectives et conatives (relatives à la volonté d'agir)." },
            { titre: "Apprentissage vicariant (Bandura ; Bloom)", t: "Apprendre en observant un pair. Le **modelage** n'est pas l'imitation : il consiste à extraire des règles sous-jacentes et à se les approprier." },
            { titre: "Styles d'apprentissage (Kolb, 1984)", t: "David Kolb distingue quatre styles : **assimilateur** (logique, idées), **accommodateur** (manipulation, essais et erreurs), **divergent** (observateur, goût de la nouveauté), **convergent** (problèmes à solution unique). Mais l'efficacité pédagogique d'adapter l'enseignement aux « styles » n'est pas démontrée : c'est un neuromythe (voir « Attention, mémoire, apprentissage et états de conscience »). Le diaporama dit d'ailleurs à un autre endroit qu'il n'y a pas de profil type." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La thèse neuro-éducative est plausible sous sa forme modeste ; elle bute sur la distance laboratoire-classe, sur le passage du descriptif au prescriptif et sur les neuromythes.",
            "« Mécaniquement » est une surgénéralisation.",
            "Charge cognitive : intrinsèque (le contenu) ou extrinsèque (la présentation).",
            "Feed-back : cinq niveaux (diaporama), quatre fonctions, effet qui dépend de l'objet ; le feed-back sur la personne est le moins efficace.",
            "Les outils de classe (prérequis, métacognition, évaluation, numérique) sont des pistes, non des preuves.",
          ],
        },
      ],
    },
    // ───────────────────────────── 10
    {
      id: "continuum",
      titre: "Conclusion : un continuum science-philosophie",
      blocs: [
        {
          b: "p",
          t: "L'auteur conclut que science et philosophie ne sont pas des disciplines fondamentalement opposées, mais appartiennent à un **continuum**. Cette section reprend la thèse en quatre prémisses, dit ce que la démonstration établit et ce qu'elle laisse ouvert, puis tire la leçon du chapitre.",
        },
        { b: "h", t: "La thèse en quatre prémisses" },
        {
          b: "liste",
          num: true,
          items: [
            "La science contient une composante philosophique. (P1)",
            "Elle exige certaines dispositions : questionnement illimité et systématique, indépendance critique vis-à-vis des préjugés et des traditions académiques, orientation vers l'universalité de la pensée, quête d'une explication authentique et exhaustive. (P2)",
            "Seule une formation philosophique cultive ces dispositions de façon durable. (P3)",
            "Sans elle, la science stagne. (P4)",
            "Donc la philosophie est utile à la science de façon **interne**. (C)",
          ],
        },
        {
          b: "p",
          t: "Le progrès scientifique ne résulte donc pas seulement de la robustesse méthodologique et technique des sciences, mais aussi de la présence en leur sein d'une composante philosophique ; les avancées scientifiques et philosophiques progressent de concert, et le progrès futur serait le développement simultané de fondements philosophiques et de méthodes scientifiques. L'auteur y voit une lucidité sur les fragilités de la science, une posture critique, et une façon de déconstruire des idées toutes faites dont la persistance a été préjudiciable au développement scientifique.",
        },
        { b: "h", t: "Le problème de départ" },
        {
          b: "p",
          t: "L'auteur se demande quels éléments de philosophie peuvent être mis à l'usage des chercheurs curieux. Il rattache la question à une **crise d'utilité** de la philosophie, née de l'émancipation des sciences de la nature à l'égard de la métaphysique, et lui trouve deux problèmes : repositionner ses thèmes et renoncer à garder la tutelle sur la science. Cette histoire est détaillée dans « Science et philosophie : querelle, autonomisation, apports ».",
        },
        { b: "h", t: "Falsifier la thèse de l'inutilité : ce que prouvent des exemples" },
        {
          b: "p",
          t: "L'auteur dit avoir « falsifié » la thèse de l'inutilité de la philosophie par des exemples. Un seul cas suffit en effet contre « aucune philosophie n'a jamais aidé aucune science » (universelle négative ; l'analyse, avec ses limites pour le travail quotidien du physicien, est dans « Science et philosophie : querelle, autonomisation, apports »). Mais la thèse inverse, « toute révolution scientifique suppose une formation philosophique », est une **universelle affirmative** : des exemples, même nombreux, ne l'établissent pas. En langage de formules : la proposition « il existe un cas où la philosophie a aidé » (existentielle) réfute « il n'y en a aucun » (universelle négative), mais n'établit pas « elle aide dans tous les cas ». Le quantificateur universel et ses pièges sont étudiés dans la logique des prédicats (voir « Les quantificateurs »).",
        },
        {
          b: "p",
          t: "Il en résulte une asymétrie qu'on a déjà rencontrée à propos des lois scientifiques : réfuter est plus facile qu'établir. La conclusion légitime est donc modeste (**la philosophie a pu aider la science**, ce qui suffit à écarter l'inutilité totale), non immodérée (la philosophie est nécessaire à la science). Le chapitre « Faillibilisme et histoire des réfutations » montre pourquoi cette modestie convient aux conclusions des sciences elles-mêmes.",
        },
        { b: "h", t: "Où se situe l'utilité : trois champs d'action" },
        {
          b: "p",
          t: "L'auteur intègre quatre formes d'apport (clarification, évaluation critique, formulation de théories, unification et dialogue interdisciplinaire ; voir « Science et philosophie : querelle, autonomisation, apports » pour leur analyse) dans trois champs concrets de la pratique : **reformuler les questions**, **choisir les méthodes**, **interpréter les données**. Lucie Laplane et ses collègues soutiennent la même idée dans un article collectif intitulé « Why science needs philosophy » (*Proceedings of the National Academy of Sciences*, 2019) : un lien étroit avec la philosophie renforcera la vitalité de la science.",
        },
        {
          b: "rem",
          titre: "Une épistémologie heuristique, non une ontologie",
          t: "L'auteur précise que l'épistémologie qu'il propose est une **heuristique de travail** plutôt qu'une ontologie robuste. Une ontologie est une thèse sur ce qui est ; une heuristique est un outil pratique pour chercher. Cette position est séduisante par son pragmatisme, frustrante pour qui attend une position métaphysique tranchée : l'auteur reconnaît que sa thèse n'engage pas de position métaphysique ferme.",
        },
        {
          b: "rem",
          titre: "Questions ouvertes de politique éducative",
          t: "L'auteur termine sur deux questions qu'il laisse ouvertes : comment sauver la philosophie de son recul dans les programmes, et comment amener les responsables politiques à prendre conscience de sa nécessité ? Elles se prêtent à une réflexion personnelle : quels arguments convaincraient un décideur qui juge la philosophie sans utilité immédiate (voir les réponses à la thèse de l'inutilité dans « Science et philosophie : querelle, autonomisation, apports »), et quels résultats pourrait-on mesurer pour juger d'une réforme ?",
        },
        { b: "h", t: "Le continuum" },
        {
          b: "p",
          t: "La continuité de la science et de la philosophie a un défenseur de poids : Willard Van Orman Quine, pour qui la philosophie est en continuité avec la science (*Le Mot et la chose*, 1960 ; « L'épistémologie naturalisée », 1969, où l'épistémologie devient un chapitre de la psychologie). On en trouve l'exposé dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». Une continuité n'est pas une identité : on y passe d'une question à l'autre sans frontière nette, sans que les méthodes soient pour autant les mêmes.",
        },
        {
          b: "retenir",
          t: [
            "La thèse : composante philosophique + dispositions + formation + stagnation sans elle, donc utilité interne de la philosophie.",
            "Un contre-exemple suffit à réfuter « jamais » ; des exemples ne prouvent pas « toujours ».",
            "Trois champs d'action : reformuler les questions, choisir les méthodes, interpréter les données.",
            "Épistémologie heuristique plutôt qu'ontologique : elle ne dit pas ce qui est, elle outille la recherche.",
            "Science et philosophie forment un continuum (Quine), non une identité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "ph01", niveau: 1, notions: ["finalites"], type: "qcm",
      question: "Laquelle de ces activités relève surtout de la finalité épistémique de la science ?",
      options: [
        o("Mettre au point un capteur plus précis", "C'est une innovation technique : elle relève surtout de la finalité technoscientifique (efficience, maîtrise).", false),
        o("Chercher à comprendre pourquoi le temps a une direction", "Oui : il s'agit de comprendre le réel pour lui-même, sans visée d'application immédiate.", true),
        o("Réduire le coût de fabrication d'une batterie", "Objectif d'efficacité et de coût : finalité technoscientifique.", false),
      ],
    },
    {
      id: "ph02", niveau: 1, notions: ["finalites"], type: "vraifaux",
      affirmation: "Pour Francis Bacon (Novum Organum, 1620), connaître la nature et pouvoir sur elle n'ont rien à voir l'un avec l'autre.",
      juste: false,
      pourquoi: "Faux : Bacon écrit que la science et la puissance de l'homme se rejoignent, car on ne commande à la nature qu'en lui obéissant, c'est-à-dire en la connaissant.",
    },
    {
      id: "ph03", niveau: 1, notions: ["composantes"], type: "qcm",
      question: "Que désigne, pour l'auteur, la composante technique de la science ?",
      options: [
        o("Le questionnement sur les fondements et le dépassement des cadres dominants", "C'est la composante philosophique.", false),
        o("Les innovations de détail à l'intérieur d'un paradigme : techniques d'observation, de mesure, de calcul", "Oui : elle vise l'efficience et demande de maîtriser des savoirs établis.", true),
        o("La seule application industrielle des découvertes", "L'application industrielle relève de la technique au sens courant ; la composante technique de l'auteur est une dimension de la recherche elle-même.", false),
      ],
    },
    {
      id: "ph04", niveau: 1, notions: ["composantes"], type: "vraifaux",
      affirmation: "La distinction entre composante technique et composante philosophique est une classification admise de la philosophie des sciences.",
      juste: false,
      pourquoi: "Faux : c'est un outil d'analyse propre à l'auteur. Il se rapproche de l'opposition de Kuhn entre science normale et science extraordinaire, sans s'y confondre.",
    },
    {
      id: "ph05", niveau: 1, notions: ["composantes"], type: "qcm",
      question: "À quel trait originaire de la science l'auteur rattache-t-il la perspective socratique ?",
      options: [
        o("La recherche du vrai", "Il la rattache à la perspective aristotélicienne.", false),
        o("La recherche du sens et de la compréhension", "Il la rattache à la perspective kantienne.", false),
        o("Le questionnement systématique", "Oui : questionnement illimité et indépendance critique. Cet appariement est un choix de l'auteur, non une classification classique.", true),
      ],
    },
    {
      id: "ph06", niveau: 1, notions: ["physicien"], type: "nombre",
      question: "En quelle année Einstein publie-t-il l'article « Sur l'électrodynamique des corps en mouvement », où la simultanéité absolue est abandonnée ?",
      reponse: 1905,
      pourquoi: "L'article paraît dans les Annalen der Physik en 1905, la même année que ses travaux sur le mouvement brownien et sur l'effet photoélectrique.",
    },
    {
      id: "ph07", niveau: 1, notions: ["decouverte"], type: "qcm",
      question: "Que sépare la distinction de Hans Reichenbach (1938) ?",
      options: [
        o("La science normale et la science extraordinaire", "C'est la distinction de Kuhn, qui décrit deux phases de l'histoire des sciences.", false),
        o("Le contexte de découverte (comment naît une idée) et le contexte de justification (comment on l'éprouve)", "Oui : la genèse d'une idée est affaire de psychologie et d'histoire ; sa justification, de logique et de preuves.", true),
        o("Les sciences de la nature et les sciences humaines", "Ce n'est pas l'objet de la distinction de Reichenbach.", false),
      ],
    },
    // ── niveau 2
    {
      id: "ph08", niveau: 2, notions: ["stagnation"], type: "vraifaux",
      affirmation: "Pour Kuhn, la science normale est un défaut qu'il faudrait éliminer au profit d'une révolution permanente.",
      juste: false,
      pourquoi: "Faux : Kuhn y voit la condition de la fécondité (la résolution d'énigmes à l'intérieur d'un paradigme) et parle d'une tension essentielle entre tradition et innovation. Le jugement négatif est celui de l'auteur du chapitre étudié.",
    },
    {
      id: "ph09", niveau: 2, notions: ["stagnation"], type: "qcm",
      question: "Qu'est-ce que la « stagnation paradigmatique » au sens de l'auteur ?",
      options: [
        o("Des innovations enchaînées mais confinées dans la coquille du paradigme dominant", "Oui : on perfectionne et on mesure plus finement sans remettre en question les concepts de base.", true),
        o("L'absence totale de nouveaux résultats expérimentaux", "L'auteur parle au contraire d'une prolifération de réalisations techniques.", false),
        o("L'accumulation d'anomalies qui ébranle un paradigme", "C'est la crise au sens de Kuhn, et non la stagnation.", false),
      ],
    },
    {
      id: "ph10", niveau: 2, notions: ["defiguration"], type: "vraifaux",
      affirmation: "Les rayons X ont été découverts en 1895 à la suite d'une réflexion critique sur les fondements de la physique.",
      juste: false,
      pourquoi: "Faux : Röntgen les découvre en expérimentant avec des tubes à décharge, par une observation inattendue. Ce cas, comme celui du rayonnement fossile, montre qu'une découverte majeure peut naître d'une observation et non d'un questionnement conceptuel : c'est une objection à l'argument de la défiguration.",
    },
    {
      id: "ph11", niveau: 2, notions: ["defiguration"], type: "nombre",
      question: "En quelle année a été détectée, pour la première fois, une onde gravitationnelle (exemple de découverte récente, opposé à l'idée de stagnation) ?",
      reponse: 2015,
      pourquoi: "Le signal a été détecté par LIGO le 14 septembre 2015 ; la découverte a été annoncée en février 2016.",
    },
    {
      id: "ph12", niveau: 2, notions: ["physicien"], type: "qcm",
      question: "Qui a enseigné, à partir de 1903, la philosophie de la nature à Vienne et s'opposait à Mach sur la réalité des atomes ?",
      options: [
        o("Ludwig Boltzmann", "Oui : défenseur de l'atomisme et de la mécanique statistique, il enseigne la philosophie de la nature à Vienne dès 1903.", true),
        o("Werner Heisenberg", "Heisenberg est né en 1901 ; il n'enseigne rien à Vienne en 1903.", false),
        o("Henri Poincaré", "Poincaré enseigne à Paris, et son conventionnalisme n'est pas une opposition à Mach sur l'atomisme.", false),
      ],
    },
    {
      id: "ph13", niveau: 2, notions: ["physicien"], type: "qcm",
      question: "Quel philosophe Einstein cite-t-il, avec Mach, comme lecture qui a favorisé sa critique de la simultanéité absolue ?",
      options: [
        o("David Hume", "Oui : dans ses Notes autobiographiques (1949), Einstein cite la lecture de Hume et de Mach.", true),
        o("René Descartes", "Einstein ne le cite pas à cet endroit.", false),
        o("Friedrich Nietzsche", "Il ne figure pas dans ce récit.", false),
      ],
    },
    {
      id: "ph14", niveau: 2, notions: ["education"], type: "qcm",
      question: "Quelle distinction le chapitre tire-t-il du verset 2:170 (« nous suivrons ce sur quoi nous avons trouvé nos pères ») ?",
      options: [
        o("La critique du dogmatisme vise l'adhésion sans examen, non la croyance qui s'appuie sur des raisons", "Oui : le verset blâme l'argument « nos pères faisaient ainsi », opposé à ce qui est révélé, et rappelle que la valeur d'une tradition dépend de la compréhension de ceux qui l'ont transmise.", true),
        o("Toute tradition doit être rejetée", "Le verset ne dit pas cela ; il vise l'imitation sans compréhension.", false),
        o("Seule l'expérience scientifique peut fonder une croyance religieuse", "Le chapitre ne soutient pas cette thèse : la tradition islamique a cultivé l'examen rationnel (naẓar) et la preuve.", false),
      ],
    },
    {
      id: "ph15", niveau: 2, notions: ["implicite"], type: "vraifaux",
      affirmation: "La formule « tais-toi et calcule » (shut up and calculate) est une phrase de Richard Feynman.",
      juste: false,
      pourquoi: "Faux : David Mermin l'a formulée en 1989 et a précisé que rien ne permet de l'attribuer à Feynman. C'est un exemple d'erreur d'attribution.",
    },
    {
      id: "ph16", niveau: 2, notions: ["maths"], type: "qcm",
      question: "D'où vient le mot « algèbre » ?",
      options: [
        o("Du titre de l'ouvrage d'al-Khwārizmī, Kitāb al-jabr wa-l-muqābala (IXe siècle)", "Oui : al-jabr a donné « algèbre », et le nom d'al-Khwārizmī a donné « algorithme ».", true),
        o("Du grec algos, « douleur »", "Rapprochement fantaisiste : le mot est arabe.", false),
        o("Du latin algor, « froid »", "Autre rapprochement fantaisiste.", false),
      ],
    },
    {
      id: "ph17", niveau: 2, notions: ["objectifs"], type: "qcm",
      question: "Que décrit la « transposition didactique » (Chevallard, 1985) ?",
      options: [
        o("Le passage du savoir savant au savoir à enseigner, puis au savoir enseigné, avec simplification et décontextualisation", "Oui : chaque passage retire des questions d'où le savoir est né.", true),
        o("La traduction d'un cours en plusieurs langues", "Il ne s'agit pas de traduction.", false),
        o("Le transfert des connaissances d'une matière à une autre chez l'élève", "C'est le transfert des apprentissages, notion différente.", false),
      ],
    },
    {
      id: "ph18", niveau: 2, notions: ["outils"], type: "nombre",
      question: "En quelle année sont nés, au Japon, les jeux d'évasion (escape games), dont le diaporama présente des versions pédagogiques ?",
      reponse: 2007,
      pourquoi: "Selon le diaporama, les jeux d'évasion naissent au Japon en 2007 et arrivent en France en 2013 ; les versions pédagogiques demandent d'institutionnaliser les apprentissages.",
    },
    // ── niveau 3
    {
      id: "ph19", niveau: 3, notions: ["decouverte"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Soit p : « l'hypothèse est vraie » et q : « l'observation prévue se produit ». Si l'hypothèse implique l'observation et qu'on ne l'observe pas, peut-on conclure que l'hypothèse est fausse ?",
    },
    {
      id: "ph20", niveau: 3, notions: ["decouverte"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "Avec les mêmes lettres : si l'hypothèse implique l'observation et qu'on observe bien q, peut-on conclure que l'hypothèse est vraie ? Cherche un contre-exemple.",
    },
    {
      id: "ph21", niveau: 3, notions: ["decouverte"], type: "qcm",
      question: "L'auteur soutient que la méthode scientifique ne crée pas d'idées, donc que la création d'hypothèses relève de la composante philosophique. Quelle est l'objection la plus forte ?",
      options: [
        o("La formation d'hypothèses peut se penser comme une inférence (abduction) ou un travail de modèles, et certaines méthodes d'apprentissage automatique en engendrent : « créatif » n'est pas « philosophique »", "Oui : l'argument confond la créativité, qui est large, et le travail philosophique, qui en est une forme parmi d'autres.", true),
        o("Les hypothèses n'ont aucun rôle dans la science", "Faux : elles sont au cœur de la démarche scientifique.", false),
        o("Reichenbach a nié toute distinction entre découverte et justification", "Faux : c'est lui qui l'a posée.", false),
      ],
    },
    {
      id: "ph22", niveau: 3, notions: ["utilite"], type: "qcm",
      question: "Comment résoudre le paradoxe « la philosophie est inutile à un bon physicien dans la mesure où il est lui-même philosophe » ?",
      options: [
        o("En distinguant la philosophie comme corps de doctrines, dont le physicien n'a pas besoin à chaque calcul, et comme pratique à former, qui ne naît pas toute seule", "Oui : c'est pourquoi l'auteur plaide aussi pour l'institutionnalisation de l'éducation philosophique.", true),
        o("En niant que les physiciens aient jamais lu de philosophie", "Faux : plusieurs physiciens cités (Einstein, Heisenberg, Bohr, Schrödinger, Boltzmann, Mach) avaient une culture philosophique.", false),
        o("En interdisant aux philosophes de s'occuper de physique", "Cela ne résout rien : le paradoxe porte sur l'utilité, non sur des droits.", false),
      ],
    },
    {
      id: "ph23", niveau: 3, notions: ["utilite"], type: "qcm",
      question: "Dans les définitions de Mario Bunge reprises ici, quel exemple est une pseudoscience ?",
      options: [
        o("Un poème", "C'est une non-science : il ne prétend pas être scientifique.", false),
        o("Une astrologie qui se donne pour une science de l'influence des astres", "Oui : elle se prétend scientifique sans en respecter les critères.", true),
        o("Une symphonie", "Même chose que le poème : une activité sans prétention scientifique.", false),
      ],
    },
    {
      id: "ph24", niveau: 3, notions: ["neuro"], type: "vraifaux",
      affirmation: "Passer de « les sciences cognitives établissent des lois de l'attention » à « l'enseignant doit organiser sa classe de telle manière » est un passage du descriptif au prescriptif.",
      juste: true,
      pourquoi: "Vrai : savoir comment fonctionne l'attention ne dit pas quelles fins poursuivre en classe. Il faut des objectifs, que les sciences ne fournissent pas à elles seules.",
    },
    {
      id: "ph25", niveau: 3, notions: ["feedback"], type: "qcm",
      question: "Quels sont les quatre niveaux du feed-back distingués par Hattie et Timperley (2007) ?",
      options: [
        o("La tâche, le processus, l'autorégulation et le soi", "Oui : le diaporama en ajoute un cinquième, le « produit ».", true),
        o("La tâche, le processus, le produit, la métacognition et la personne", "Ce sont les cinq niveaux du diaporama, non les quatre de Hattie et Timperley.", false),
        o("La note, le commentaire, la correction et le bilan", "Liste inventée : ce ne sont pas des niveaux de feed-back chez ces auteurs.", false),
      ],
    },
    {
      id: "ph26", niveau: 3, notions: ["feedback"], type: "nombre",
      question: "Combien de niveaux de feed-back le diaporama distingue-t-il (tâche, processus, produit, métacognition, personne) ?",
      reponse: 5,
      pourquoi: "Le diaporama énumère cinq niveaux ; Hattie et Timperley en distinguent quatre (tâche, processus, autorégulation, soi).",
    },
    {
      id: "ph27", niveau: 3, notions: ["feedback", "outils"], type: "formaliser",
      phrase: "Un feed-back est efficace seulement s'il informe l'élève sur ce qu'il doit améliorer.",
      dictionnaire: { p: "Le feed-back est efficace", q: "Le feed-back informe l'élève sur ce qu'il doit améliorer" },
      attendue: "p → q",
    },
    {
      id: "ph28", niveau: 3, notions: ["outils"], type: "qcm",
      question: "Un élève échoue à un exercice dont les données sont éparpillées sur deux pages. De quelle difficulté s'agit-il (Sweller) ?",
      options: [
        o("Une charge extrinsèque : elle tient à la présentation, qu'on allège en regroupant", "Oui : le contenu n'est pas en cause ; sa mise en page surcharge la mémoire de travail.", true),
        o("Une charge intrinsèque : elle tient à la difficulté propre du contenu", "Non : le contenu peut être simple ; c'est la présentation qui gêne.", false),
        o("Une résignation apprise", "Notion de motivation, sans rapport avec la charge cognitive.", false),
      ],
    },
    {
      id: "ph29", niveau: 3, notions: ["objectifs"], type: "qcm",
      question: "Que reproche Kuhn, au chapitre XI de La Structure des révolutions scientifiques, aux manuels ?",
      options: [
        o("Présenter la science comme une accumulation continue et réécrire son histoire, ce qui rend les révolutions invisibles", "Oui : l'élève n'apprend ni les controverses ni les alternatives écartées.", true),
        o("Contenir trop de formules mathématiques", "Ce n'est pas son propos.", false),
        o("Être écrits par des philosophes", "Il remarque au contraire que les manuels sont écrits par des praticiens du paradigme.", false),
      ],
    },
    // ── niveau 4
    {
      id: "ph30", niveau: 4, notions: ["implicite"], type: "qcm",
      question: "À quelle thèse épistémologique renvoie surtout la formule « tais-toi et calcule » ?",
      options: [
        o("À l'instrumentalisme : employer le formalisme sans l'interpréter", "Oui : on laisse de côté la question de savoir si la théorie décrit le réel.", true),
        o("Au réalisme scientifique", "Le réaliste demande justement ce que la théorie dit du réel.", false),
        o("Au scepticisme pyrrhonien", "Le sceptique suspend son jugement : ce n'est pas l'attitude de qui calcule sans interpréter.", false),
      ],
    },
    {
      id: "ph31", niveau: 4, notions: ["implicite"], type: "qcm",
      question: "Quelle position voit dans la fonction d'onde l'expression des degrés de croyance d'un agent ?",
      options: [
        o("La théorie de l'onde pilote de Bohm", "Chez Bohm, l'onde est réelle et guide des particules.", false),
        o("L'interprétation d'Everett", "Chez Everett, l'état quantique de l'univers est réel.", false),
        o("Le QBisme", "Oui : l'état quantique exprime ce qu'un agent croit des résultats de ses mesures.", true),
      ],
    },
    {
      id: "ph32", niveau: 4, notions: ["stagnation"], type: "qcm",
      question: "Que veut dire Kuhn par la « tension essentielle » ?",
      options: [
        o("La tension entre tradition (travail à l'intérieur d'un paradigme) et innovation (rupture)", "Oui : les deux sont nécessaires à la science, et aucune ne suffit.", true),
        o("Le conflit entre théorie et expérience", "Ce n'est pas le sens que Kuhn donne à l'expression.", false),
        o("Le conflit entre science et religion", "Hors sujet.", false),
      ],
    },
    {
      id: "ph33", niveau: 4, notions: ["defiguration"], type: "qcm",
      question: "Quel exemple touche le plus directement la prémisse « les grandes découvertes viennent du moment philosophique » ?",
      options: [
        o("Penzias et Wilson découvrent le rayonnement fossile en cherchant l'origine d'un bruit parasite d'antenne", "Oui : une grande découverte née d'un résultat expérimental inattendu.", true),
        o("Einstein lit Hume et Mach avant 1905", "Cet exemple soutient la prémisse, il ne l'attaque pas.", false),
        o("Socrate interroge les artisans athéniens", "Il ne s'agit pas d'une découverte scientifique.", false),
      ],
    },
    {
      id: "ph34", niveau: 4, notions: ["physicien"], type: "qcm",
      question: "L'argument « les physiciens qui ont fait la relativité et la quantique avaient une formation philosophique, il n'y a pas eu depuis de révolution comparable, donc la formation philosophique explique les révolutions » souffre surtout de…",
      options: [
        o("Corrélation prise pour cause et biais de sélection", "Oui : d'autres facteurs (anomalies expérimentales riches vers 1900) expliquent aussi ; on ne compte pas les physiciens philosophes sans révolution.", true),
        o("Une prémisse contradictoire", "Les prémisses ne se contredisent pas.", false),
        o("Une conclusion qui n'a rien à voir avec les prémisses", "Le lien existe ; c'est sa force qui est en cause.", false),
      ],
    },
    {
      id: "ph35", niveau: 4, notions: ["maths"], type: "qcm",
      question: "Que faut-il distinguer pour répondre à « les mathématiques sont-elles neutres ? »",
      options: [
        o("La neutralité des résultats (un théorème est vrai quel que soit l'usage) et celle de l'enseignement (programmes, évaluation, finalités, qui ne sont pas neutres)", "Oui : la première est solide, la seconde est discutable.", true),
        o("Les mathématiques pures et les mathématiques appliquées", "Distinction utile ailleurs, mais ce n'est pas celle qui répond à la question.", false),
        o("La preuve et la démonstration", "Ce sont des synonymes ici.", false),
      ],
    },
    {
      id: "ph36", niveau: 4, notions: ["continuum"], type: "formaliser",
      phrase: "La thèse de l'inutilité est réfutée si un seul exemple de contribution philosophique est établi.",
      dictionnaire: { p: "La thèse de l'inutilité est réfutée", q: "Un exemple de contribution philosophique est établi" },
      attendue: "q → p",
    },
    {
      id: "ph37", niveau: 4, notions: ["continuum"], type: "vraifaux",
      affirmation: "Quelques exemples de contributions de la philosophie à la science suffisent à établir que toute révolution scientifique suppose une formation philosophique.",
      juste: false,
      pourquoi: "Faux : un exemple réfute « la philosophie n'a jamais aidé » (universelle négative), mais n'établit pas « la philosophie est toujours nécessaire » (universelle affirmative).",
    },
    // ── niveau 5
    {
      id: "ph38", niveau: 5, notions: ["education"], type: "qcm",
      question: "Contre la thèse décoloniale selon laquelle la méthode « unique » de la science moderne serait un legs colonial, quelle objection a le plus de force ?",
      options: [
        o("La genèse historique d'une méthode ne décide pas de sa validité, et la science moderne a intégré des apports non européens (arithmétique indienne, algèbre d'al-Khwārizmī, optique d'Ibn al-Haytham)", "Oui : on ne réfute pas une méthode par son origine, et l'« unicité » est moins européenne qu'on ne le dit.", true),
        o("Les colonies n'ont jamais existé", "Affirmation fausse et hors de propos.", false),
        o("Toute critique d'une méthode est un sophisme ad hominem", "Non : critiquer l'usage social d'une méthode n'est pas attaquer une personne.", false),
      ],
    },
    {
      id: "ph39", niveau: 5, notions: ["neuro"], type: "qcm", plusieurs: true,
      question: "Lesquelles de ces propositions sont de véritables objections à la thèse neuro-éducative (« l'enseignant efficace doit connaître le cerveau de ses élèves ») ?",
      options: [
        o("Un résultat de laboratoire ne se transpose pas sans épreuve à une classe", "Oui : c'est la critique de la « passerelle trop lointaine » (Bruer, 1997).", true),
        o("Le passage du descriptif au prescriptif n'est pas assuré", "Oui : connaître le fonctionnement de l'attention ne dit pas quelles fins viser.", true),
        o("Le mot « mécaniquement » suppose un lien causal automatique entre savoir neuroscientifique et réussite", "Oui : c'est une surgénéralisation.", true),
        o("Les neurosciences n'ont aucun rapport avec l'apprentissage", "Non : elles en étudient les bases, et certains résultats (effet d'espacement) sont solides.", false),
      ],
    },
    {
      id: "ph40", niveau: 5, notions: ["physicien", "continuum"], type: "qcm",
      question: "Pour distinguer la fertilité interne de la philosophie de l'habillage rétrospectif, quelle preuve est la plus solide ?",
      options: [
        o("Des traces contemporaines de la découverte (lettres, notes de lecture, discussions de l'époque) montrant que le chercheur invoquait ce raisonnement avant de découvrir", "Oui : un récit tardif est lui-même une reconstruction ; les traces datées sont plus solides.", true),
        o("Le récit que le chercheur fait de sa découverte quarante ans plus tard", "Il est utile mais tardif : il peut réorganiser les faits.", false),
        o("La cohérence de la découverte avec une doctrine philosophique", "La cohérence se constate toujours après coup, y compris pour des idées nées autrement.", false),
      ],
    },
  ],
};
