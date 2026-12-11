import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const epistemologiePhilosophie: Chapitre = {
  id: "epistemologie-philosophie",
  titre: "L'épistémologie entre science et philosophie : Poincaré et l'amphibologie",
  resume:
    "Comment l'épistémologie se tient entre la science et la philosophie : la décision philosophique et l'objectivité des philosophies, Foucault et l'obstacle épistémologique, la philosophie de savant de Poincaré (classification des sciences, conventionnalisme, hypothèses, principes de la mécanique, rôle de l'exemple), la naissance de l'épistémologie (Cercle de Vienne, relativité), ses trois questions, l'amphibologie réglée et le recouvrement, le concept classique de science et ses critères (lois, vérification, réfutation, théorie et expérience), et Husserl (crise des sciences, origine de la géométrie).",
  notions: [
    { id: "choix", nom: "Décision philosophique, multiplicité et objectivité ; comparer les philosophies par leur rapport aux sciences (fondation, compossibilité) ; méthode par postulats" },
    { id: "formation", nom: "Formation de savoir et archéologie (Foucault) ; obstacle épistémologique (Bachelard), obstacle local et impossibilité d'ordre" },
    { id: "classification", nom: "Poincaré : classification des sciences par l'esprit et l'expérience ; continu mathématique et notion de groupe" },
    { id: "convention", nom: "Fait brut et fait scientifique (Poincaré contre Le Roy) ; conventionnalisme géométrique" },
    { id: "principes", nom: "Hypothèses vérifiables, indifférentes et conventions ; atomisme ; principes de la mécanique et sous-détermination des modèles" },
    { id: "exemple", nom: "Rôle de l'exemple chez Poincaré ; nouveau sens commun ; continuisme" },
    { id: "naissance", nom: "Naissance de l'épistémologie : crise de la logique, de la géométrie et de la mécanique ; Poincaré et Einstein" },
    { id: "vienne", nom: "Cercle de Vienne : syntaxe logique, énoncés protocolaires, vérification ; du formel/empirique au langage/empirique" },
    { id: "questions", nom: "Les trois questions de l'épistémologie ; philosophie de la conscience et philosophie du concept ; unité de l'épistémologie" },
    { id: "amphibologie", nom: "Amphibologie réglée, recouvrement, intuitivité ; dilemme de l'épistémologie autonome" },
    { id: "definitions", nom: "Deux définitions minimales : la science et la philosophie ; non-mélange du concept et du réel" },
    { id: "classique", nom: "Concept classique de science : structure hypothético-déductive, validité et vérité, domaine et réseau, modélisation" },
    { id: "loi", nom: "Loi et généralisation (Russell) ; loi comme conditionnel pris en bloc ; vérification, réfutation et holisme" },
    { id: "couple", nom: "Théorie et expérience comme couple de contraires ; fait chargé de théorie ; usage instrumental de la théorie" },
    { id: "husserl", nom: "Husserl : crise des sciences, origine de la géométrie, historisme, sédimentation et question en retour" },
  ],
  sections: [
    {
      id: "choix",
      titre: "Une philosophie est d'abord un choix : objectivité des philosophies",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre est le pendant du chapitre « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies » (domaine « Théorie de la connaissance »), écrit d'après la même source : le rapport de synthèse d'habilitation d'Anne-Françoise Schmid, *L'épistémologie entre science et philosophie* (1997, déposé sur HAL en 2005). Là-bas, on regarde du côté du **philosophe** : les usages de la raison chez Kant, l'amphibolie des concepts de la réflexion, le doublet empirico-transcendantal, la multiplicité des philosophies, Laruelle et l'idée de « philosopher par hypothèses ». Ici, on regarde du côté du **savant** et de la **science** : la philosophie de Poincaré, la naissance de l'épistémologie, ses critères classiques de scientificité, et Husserl. Ce qui a été établi là-bas est rappelé en une phrase, jamais refait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chapitre voisin (Théorie de la connaissance)", t: "Kant : discursif et intuitif, antinomies, béquilles du jugement. Rhétorique transcendantale. Doublet empirico-transcendantal. Russell et Poincaré comme deux niveaux d'intervention. Multiplicité des philosophies, Rorty, Laruelle, philosopher par hypothèses." },
            { titre: "Ce chapitre (Philosophie des sciences)", t: "Poincaré : classification des sciences, conventions, hypothèses, principes, exemple. Crise de la logique, de la géométrie, de la mécanique. Cercle de Vienne. Trois questions de l'épistémologie, recouvrement. Concept classique de science, lois, théorie et expérience. Husserl." },
            { titre: "Chapitres parallèles", t: "« Modèles, technologie, sciences de l'ingénieur et objectivité » (polémiques Russell-Poincaré, technologie, conditions de l'objectivité) ; « Science et philosophie : querelle, autonomisation, apports » ; « Crise scientifique, formation philosophique et enseignement des sciences »." },
          ],
        },
        { b: "h", t: "Un mémoire de lycée, un problème" },
        {
          b: "p",
          t: "Schmid part d'un souvenir. Son premier travail de philosophie, un mémoire de concours présenté au lycée en 1968, comparait « la notion et les critères du vrai » chez Descartes et chez Leibniz. La comparaison pose un problème qu'elle ne quittera plus. Voici l'argument de départ, mis en liste.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Deux philosophies rivales, la cartésienne et la leibnizienne, prétendent chacune à la vérité définitive.",
            "Chacune se pense en rapport privilégié aux sciences.",
            "Elles sont incompatibles.",
            "Leibniz se donne pourtant pour le successeur de Descartes, et pour un progrès sur lui.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Le fait que Leibniz vienne après Descartes ne supprime pas le problème de l'objectivité des choix philosophiques : rien n'empêche, aujourd'hui encore, d'être plutôt cartésien ou plutôt leibnizien. Ce n'est pas une déduction : c'est la mise en évidence d'une **aporie**, celle de la pluralité de systèmes exclusifs qui se disent tous vrais. (Les critères de vérité de Descartes et de Leibniz sont comparés dans le chapitre voisin.)",
        },
        {
          b: "def",
          titre: "décision philosophique (sens large)",
          t: "On parle ici de **décision philosophique** pour dire qu'une philosophie est d'abord un choix, une décision autant qu'une position : le choix de principes et de critères qui engage tout le reste du système et que les faits n'imposent pas. La tradition est alors une multiplicité de décisions dont le statut théorique est en question. (Laruelle donne au même mot un sens plus technique, vu dans le chapitre voisin.)",
        },
        {
          b: "cartes",
          items: [
            { titre: "La multiplicité comme fait", t: "Il y a plusieurs philosophies, et l'histoire en garde la trace. C'est un constat d'historien." },
            { titre: "La multiplicité comme difficulté", t: "Si chacune prétend à la vérité, peut-on dire que l'une est plus vraie qu'une autre ? C'est une question d'objectivité, qui engage le statut même de la philosophie." },
          ],
        },
        {
          b: "histoire",
          titre: "Martial Guéroult (1891-1976)",
          t: "Historien français de la philosophie, auteur de *Descartes selon l'ordre des raisons* (1953), Guéroult a posé le problème d'une multiplicité historique **objective, de fait et de droit** des philosophies (*Dianoématique*, livre II, *Philosophie de l'histoire de la philosophie*, Aubier, 1979). De fait : les philosophies existent. De droit : chacune a sa cohérence propre, qu'il faut saisir de l'intérieur, par la structure de ses raisons, avant de la juger. La source rattache sa perspective à Fichte ; on ne développera pas ce rapprochement.",
        },
        { b: "h", t: "Une hypothèse directrice : comparer par le rapport aux sciences" },
        {
          b: "p",
          t: "Plutôt que de choisir trop vite entre Descartes et Leibniz, Schmid suspend le geste et cherche ce que signifie un tel choix. Son hypothèse : **les relations qu'une philosophie entretient avec les autres philosophies font système avec les rapports qu'elle se donne aux sciences**. Les philosophies se laissent alors comparer indirectement, par le type de rapport aux sciences qu'elles posent.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descartes : un rapport de fondation", t: "Les sciences tirent leur certitude d'une racine métaphysique. La métaphysique fonde la physique, qui fonde les autres savoirs." },
            { titre: "Leibniz : une compossibilité harmonieuse", t: "Sciences et philosophie s'accordent sans que l'une fonde l'autre : le règne des causes efficientes (la physique) et celui des causes finales (la métaphysique) sont deux règnes harmoniques entre eux (*Monadologie*, § 79)." },
          ],
        },
        {
          b: "histoire",
          titre: "L'arbre de la philosophie",
          t: "Dans la lettre-préface de la traduction française des *Principes de la philosophie* (1647, par l'abbé Picot), Descartes compare la philosophie entière à un **arbre** : les racines sont la métaphysique, le tronc est la physique, les branches sont toutes les autres sciences, réduites à trois principales, la médecine, la mécanique et la morale. Les fruits, ajoute-t-il, ne se cueillent pas aux racines ni au tronc, mais au bout des branches. L'image est le modèle même d'un rapport de fondation : sans racine, pas de branche ; d'où le contraste avec l'accord leibnizien, qui n'établit aucune hiérarchie fondatrice.",
        },
        {
          b: "rem",
          titre: "Plus de progrès linéaire de système en système",
          t: "Schmid note que la conjoncture contemporaine a mis en évidence des **gestes invariants** de la philosophie, ses positions, ses démarcations, ses limites, et ses rapports à ses marges. Il devient difficile de croire que des choix exclusifs déterminent chaque philosophie isolément et la feraient progresser sur les autres. C'est exactement ce qui rend le cas Descartes-Leibniz inépuisable : le second n'a pas « réfuté » le premier au sens où une théorie physique en remplace une autre.",
        },
        { b: "h", t: "Un mot piégé : « vrai » et « objectif »" },
        {
          b: "p",
          t: "Une difficulté supplémentaire tient aux mots. Les sciences aussi s'occupent du vrai, et se disent objectives. Mais « vrai » et « objectif » ne veulent pas dire exactement la même chose dans un traité de métaphysique et dans une théorie physique. Cette **équivocité**, ou amphibologie, est l'un des fils de toute la source : elle donne son titre à ce chapitre, et le mot a un sens kantien précis que le chapitre voisin définit.",
        },
        { b: "h", t: "Étudier par postulats" },
        {
          b: "p",
          t: "Comment étudier la multiplicité sans choisir une philosophie qui la jugerait ? Schmid renonce à décrire chaque philosophie, car toute philosophie élabore ses propres critères et toute description directe serait déjà une position philosophique. Elle procède **par postulats**, comme les mathématiciens posent des axiomes : elle pose des **invariants minimaux** du statut des philosophies à l'égard de leurs altérités (les autres philosophies, les sciences), puis en tire les conséquences, indirectement.",
        },
        {
          b: "piege",
          titre: "Décrire ou postuler ?",
          t: "La méthode ne consiste pas à décrire fidèlement chaque philosophie, comme le ferait un historien ; elle consiste à poser des postulats généraux sur ce que toutes les philosophies ont en commun, leur manière de se rapporter à leurs « autres ». C'est un choix de méthode, et il engage : le lecteur peut le discuter.",
        },
        {
          b: "p",
          t: "Dans ce cadre, la **rhétorique transcendantale** est l'instrument forgé par la thèse sur Poincaré pour décrire comment une philosophie s'individue et intègre des fragments de science (définition dans le chapitre voisin). Elle ne réduit pas la philosophie à du littéraire, ni à l'art de persuader : elle décrit indirectement ses invariants. Son fil dans ce chapitre est l'exemple (section « L'exemple et le nouveau sens commun »).",
        },
        { b: "h", t: "Le fil conducteur : distinguer les ordres, sans confondre" },
        {
          b: "p",
          t: "L'inspiration est kantienne. La raison, rappelle le chapitre voisin, peut faire un usage constructif (dans l'intuition : les mathématiques) ou discursif (par concepts : la philosophie), et leur confusion produit des illusions. Schmid en tire un présupposé : chaque ordre, la science et la philosophie, a une identité ; on ne doit ni les confondre, ni laisser leurs frontières se chevaucher, ni jouer sur les amphibologies. Elle y ajoute, de Nietzsche, la compréhension des philosophies dites de la différence.",
        },
        {
          b: "def",
          titre: "amphibologie de la science et de la philosophie",
          t: "Au sens de Kant (*Critique de la raison pure*, amphibolie des concepts de la réflexion), l'**amphibologie** est la confusion entre l'usage empirique d'un concept et son usage de l'entendement pur. Schmid la transpose : c'est la confusion, productive ou illusoire, entre ce qui est scientifique et ce qui est philosophique. Sa thèse, qu'on précisera dans la section « Les trois questions de l'épistémologie et l'amphibologie réglée » : l'épistémologie se caractérise par une amphibologie entre deux bords distincts, la science et la philosophie, **reconnue et réglée**, non subie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une posture **méta-philosophique** : on parle de la philosophie du dehors, pour en dégager des invariants.",
            "C'est dans ce rapport méta-philosophique à la philosophie que l'auteure a rencontré le champ épistémologique.",
            "Elle confronte la philosophie non à des empiricités **pratiques** (politique, institution, droit, écriture) mais à des empiricités **théoriques** : les sciences, et la multiplicité des décisions philosophiques.",
            "Un esprit « expérimental », plus théorique que spéculatif, qui a pour fils directeurs deux axes : l'altérité (les autres philosophies, les sciences) et l'objectivité.",
          ],
        },
        {
          b: "p",
          t: "Ces quatre traits servent de grille de lecture à tout texte d'épistémologie : à quel ordre rattacher ce qu'il avance, vis-à-vis de quelle altérité, avec quelle prétention à l'objectivité ?",
        },
        {
          b: "histoire",
          titre: "Qui parle ? Quelques repères",
          t: "Anne-Françoise Schmid a soutenu une thèse d'État sur Poincaré, publiée sous le titre *Une philosophie de savant. Henri Poincaré et la logique mathématique* (Maspero, 1978 ; thèse présentée à l'université de Neuchâtel, sous la direction de Jean-Blaise Grize, avec Jean-Toussaint Desanti comme expert français), après un mémoire de maîtrise sur l'archéologie de Foucault (Lausanne, 1972). Elle a ensuite travaillé, autour d'un même problème, plusieurs disciplines (philosophie, épistémologie, rhétorique) et plusieurs objets : Poincaré, Foucault, Russell, Couturat, les philosophes anglo-saxons et les contemporains français, les sciences de l'ingénieur et le concept de technologie, la multiplicité des philosophies, le rapport de la philosophie et de l'écriture. Elle a édité la correspondance de Russell et de Couturat (1897-1913, parue chez Kimé en 2001), où figure l'un des premiers emplois du mot « épistémologie » en français. *L'Âge de l'épistémologie. Science, ingénierie, éthique* (Kimé, 1998) développe la suite : d'un côté expliciter les hypothèses les plus générales sur les rapports de la philosophie et des sciences, de l'autre comprendre comment l'épistémologie analyse les sciences, en tenant compte de la façon dont elle les a identifiées dans l'ensemble des événements qui l'ont fait naître.",
        },
        {
          b: "retenir",
          t: [
            "Une philosophie est d'abord un choix : la multiplicité des décisions philosophiques pose un problème d'objectivité (Descartes et Leibniz en sont le cas d'école).",
            "Schmid compare les philosophies indirectement, par le rapport qu'elles se donnent aux sciences : fondation chez Descartes (l'arbre), compossibilité harmonieuse chez Leibniz.",
            "Méthode : des postulats sur des invariants minimaux, non une description directe de chaque philosophie.",
            "Fil du chapitre : distinguer les ordres (science, philosophie) et traiter l'amphibologie qui les relie comme réglée, non subie.",
          ],
        },
      ],
    },
    {
      id: "foucault",
      titre: "Foucault, l'archéologie et l'obstacle épistémologique",
      blocs: [
        {
          b: "p",
          t: "Pourquoi un chapitre sur l'épistémologie commence-t-il par Foucault ? Parce que Schmid lit Poincaré avec Foucault. Elle ne cherche pas d'abord ce que Poincaré pense de la géométrie, de l'analyse, de la mécanique ou de la physique, mais *comment* il distingue ces disciplines, selon quels principes, et comment il voit leurs rapports.",
        },
        {
          b: "def",
          titre: "formation de savoir",
          t: "Une **formation de savoir** est un ensemble de pratiques discursives hétérogènes, unifiées par un problème. Schmid reprend l'expression à Foucault et soutient que l'épistémologie en est une : son problème est le rapport des savoirs entre eux, qu'elle explore sur deux axes, l'altérité (les autres philosophies, les sciences) et l'objectivité. Elle explore en particulier la **distinction des ordres du savoir**, la science et la philosophie, et la spécificité de chacun.",
        },
        {
          b: "histoire",
          titre: "Foucault et l'archéologie du savoir",
          t: "Michel Foucault (1926-1984) publie *L'Archéologie du savoir* en 1969 : l'analyse « archéologique » cherche les règles de constitution des discours. Schmid y a consacré son mémoire de maîtrise (1972) et la lit comme une **phénoménologie des contenus et des structures** des formations de savoir. Elle relève aussi que la première préface de l'*Histoire de la folie à l'âge classique* (1961), supprimée dans les rééditions ultérieures, manifeste presque explicitement un rapport à Husserl. Pour l'épistémè des *Mots et les Choses* (1966), voir le chapitre « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        {
          b: "p",
          t: "La force de Foucault, pour notre propos, est d'avoir mis en évidence l'**intrication de la philosophie et des sciences** dans les domaines voisins de la philosophie : la médecine, la psychologie, les sciences humaines. Ces savoirs ne sont pas des sciences « pures » : ils sont constitués par le croisement de disciplines et de savoirs divers, et c'est là que l'imbrication est la plus visible. (*Naissance de la clinique*, 1963, en offre un cas pour la médecine.)",
        },
        { b: "h", t: "Lire un auteur par ses distinctions" },
        {
          b: "p",
          t: "La lecture de Foucault a marqué la lecture de Poincaré. Plutôt qu'une « positivité factuelle » (ce que Poincaré a dit de tel point), Schmid dégage la **systématicité des distinctions entre disciplines** que se donne l'auteur. Elle sert de règle pour séparer, dans l'œuvre, les textes philosophiques des textes scientifiques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Relever, chez l'auteur, les répétitions et les régularités du texte : quelles disciplines il oppose, quelles il rapproche, par quels critères.",
            "En tirer ses principes de classement des disciplines (c'est le texte lui-même qui devient un laboratoire, non un simple matériau empirique).",
            "Seulement ensuite, replacer ses positions factuelles dans cette systématicité.",
          ],
        },
        {
          b: "ex",
          titre: "Appliquer la méthode à Poincaré",
          t: "Au lieu de lister ce que Poincaré dit de la géométrie non euclidienne, on remarque qu'il la traite toujours comme une discipline de « construction », située entre la pensée mathématique pure et l'expérience, alors que l'arithmétique relève de l'esprit seul. Cette systématicité explique ensuite chacune de ses positions (section suivante).",
        },
        { b: "h", t: "L'obstacle épistémologique" },
        {
          b: "def",
          titre: "obstacle épistémologique",
          t: "Gaston Bachelard (1884-1962) introduit la notion dans *La Formation de l'esprit scientifique* (1938) : un **obstacle épistémologique** est un empêchement qui naît de la pensée scientifique elle-même, de ses habitudes et de ses images acquises (l'expérience première, la connaissance générale, les métaphores substantialistes ou animistes), et qui bloque l'accès à un concept nouveau. L'obstacle est interne à la pensée ; on ne le reproche pas comme une faute.",
        },
        {
          b: "p",
          t: "Schmid généralise la notion à propos de Poincaré et de la logique mathématique. Poincaré a raillé et critiqué la **logistique** (la logique mathématique de Russell, de Couturat, de Peano) dans des articles de 1905-1906 repris dans *Science et méthode* (1908, « Les mathématiques et la logique ») : stérile à ses yeux pour l'invention mathématique, au point qu'il ironise sur une logique qui ne serait plus stérile parce qu'elle engendre des contradictions. Couturat et Russell lui ont répondu (les polémiques sont détaillées dans « Modèles, technologie, sciences de l'ingénieur et objectivité »). Mais Poincaré n'était pas hostile aux formalismes en général : sa pratique de la théorie des groupes le montre.",
        },
        {
          b: "p",
          t: "On ne peut donc pas l'accuser de n'avoir pas pris en compte le statut des **algorithmes** en logique, ni celui des **clauses finales** des définitions par induction (la clause qui dit que rien d'autre n'est de l'espèce définie, que la logique formelle rend explicite). Ce n'est pas une faute, c'est un obstacle d'époque.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Obstacle local", t: "Un manque ou un excès de représentations locales : à tel moment, on ne dispose pas d'un outil (les algorithmes en logique) ou l'on en a trop (une image trop familière de la mécanique)." },
            { titre: "Impossibilité épistémologique (d'ordre)", t: "Elle tient à l'architecture d'ensemble d'une philosophie : par exemple, il est impossible à Poincaré d'accepter des structures où le fait brut ne se retrouverait plus (voir la section suivante). Ce n'est pas une carence locale, c'est une conséquence de ses principes." },
          ],
        },
        {
          b: "piege",
          titre: "Juger un auteur par ses obstacles",
          t: "Schmid remarque qu'on ne peut isoler sans naïveté ce qui ferait obstacle chez Poincaré à la logique mathématique ou aux physiques nouvelles. Sa philosophie est une « surface limite » entre les bornes du savoir, obtenue par généralisation de chaque discipline : on ne peut donc pas séparer sa philosophie de son objet. Juger un auteur par ses obstacles suppose de ne pas séparer l'obstacle du système qui le porte. (Le même auteur reste novateur, même en logique, à propos des modèles.)",
        },
        {
          b: "retenir",
          t: [
            "Formation de savoir (Foucault) : pratiques discursives hétérogènes unifiées par un problème ; l'épistémologie en est une, son problème est le rapport des savoirs entre eux.",
            "Lire un auteur par la systématicité de ses distinctions entre disciplines, non par ses seules positions.",
            "Obstacle épistémologique (Bachelard, 1938) : empêchement interne à la pensée, non une faute.",
            "Obstacle local (manque ou excès de représentations) et impossibilité d'ordre (architecture d'une philosophie) ne sont pas la même chose.",
          ],
        },
      ],
    },
    {
      id: "poincare-classification",
      titre: "Poincaré : classer les sciences par l'esprit et l'expérience",
      blocs: [
        {
          b: "p",
          t: "Henri Poincaré (1854-1912), mathématicien, physicien et astronome, est l'un des derniers savants universels. Il est aussi, pour Schmid, l'auteur d'une **philosophie de savant** : une philosophie qui n'est pas un système, mais l'usage de positions kantiennes simplifiées pour comprendre les relations mutuelles entre les disciplines scientifiques. Cette section et les deux suivantes l'exposent en suivant Schmid, qui lit Poincaré par ses distinctions (voir la section précédente).",
        },
        {
          b: "histoire",
          titre: "Les livres philosophiques de Poincaré",
          t: "*La Science et l'hypothèse* (1902), *La Valeur de la science* (1905), *Science et méthode* (1908), puis *Dernières pensées* (1913, posthume). S'y ajoutent des textes de savant (*Thermodynamique*, 1892 ; la préface d'*Électricité et optique*, 1890) dont plusieurs passages sont presque repris, sans équations, dans les livres philosophiques. Poincaré a peu bâti de théories au sens strict ; il a surtout transporté des analogies d'une discipline à l'autre, et c'est cette pratique que sa philosophie met en forme.",
        },
        { b: "h", t: "Une philosophie minimale" },
        {
          b: "p",
          t: "Les textes « philosophiques » de Poincaré ressemblent beaucoup à des textes scientifiques privés de leurs équations. Philosophie et science sont plus proches chez lui que chez la plupart de ses contemporains : la philosophie y est généralisation à partir des sciences, réflexion si générale qu'elle ne laisse plus de place aux équations. On peut y voir une **philosophie minimale**, où le spéculatif est mis entre parenthèses, ce qui fait voir plus nettement ses rapports aux autres ordres. Elle fonctionne comme un laboratoire pour le problème qui nous occupe : comment une philosophie, qui n'a pas la structure d'une science, intègre-t-elle des fragments de science ?",
        },
        { b: "h", t: "Classer par l'esprit et par l'expérience" },
        {
          b: "def",
          titre: "classification des sciences chez Poincaré",
          t: "Chez Poincaré, deux concepts philosophiques, l'**esprit** et l'**expérience**, deviennent les critères de classification des disciplines, comme les facultés chez Kant. À un extrême, la pensée mathématique pure, l'**arithmétique** ; à l'autre, l'expérience, la **physique expérimentale**. Chaque discipline se place selon la part d'esprit et la part d'expérience qu'elle suppose.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Arithmétique : l'esprit", t: "Pure activité de l'esprit, qui répète une opération dès qu'elle est possible. Le principe de récurrence en est le type du jugement synthétique a priori (voir « Les sources du savoir : perception, raison, a priori et innéité »)." },
            { titre: "Analyse : l'esprit appliqué à l'espace", t: "Elle permet l'application de la pensée mathématique à l'espace." },
            { titre: "Géométrie : le schématisme", t: "Discipline de « construction », elle joue un rôle schématisant entre la pensée et l'expérience, au sens kantien du schème : elle est le moyen terme entre les deux." },
            { titre: "Mécanique : les principes", t: "Science expérimentale, elle fournit des principes analytiques à la physique et sert de modèle aux autres théories physiques." },
            { titre: "Physique mathématique", t: "Là où la théorie rencontre l'expérience par des hypothèses : c'est le lieu des difficultés et de la « crise »." },
            { titre: "Physique expérimentale : l'expérience", t: "L'autre pôle. On peut toujours retrouver les faits bruts sous les faits scientifiques (voir la section suivante)." },
          ],
        },
        {
          b: "p",
          t: "Cette classification a des conséquences que Poincaré tire lui-même, chacune avec sa justification.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**L'arithmétique n'a pas besoin de fondements logiques** : elle repose sur le pouvoir de l'esprit de répéter une opération, non sur la logique (contre les logicistes).",
            "**C'est la physique mathématique, plutôt qu'expérimentale, qui pose problème** : c'est là que la généralisation et les hypothèses s'insèrent entre la théorie et les faits.",
            "**La géométrie est conventionnelle** : elle ne tient ni de l'esprit seul ni de l'expérience seule (section « Poincaré : faits, conventions et hypothèses »).",
            "**Les principes de la mécanique sont hors d'atteinte de l'expérience** (section « Poincaré : principes de la mécanique, modèles et dialectique des disciplines »).",
            "**La mécanique sert de modèle aux autres théories physiques** : on attend d'une théorie qu'elle se laisse interpréter mécaniquement.",
          ],
        },
        {
          b: "p",
          t: "Chacune de ces thèses est un cas de **conventionnalisme modéré** : les principes ne sont ni des vérités expérimentales, ni des vérités a priori, mais des postulats ou des conventions déguisées. Poincaré tient pourtant une chaîne cohérente : le jugement synthétique a priori (la récurrence), la géométrie comme schématisme entre pensée pure et expérience, la mécanique comme modèle. Poussée jusqu'au bout, cette généralité le pousse à vouloir réduire la physique à la mécanique ; du même geste, elle rend lisible le détail des sciences par des moyens philosophiques.",
        },
        { b: "h", t: "Les mathématiques ne sont pas « pures » : le continu et le groupe" },
        {
          b: "p",
          t: "Les disciplines mathématiques qui ne sont pas l'arithmétique ne sont pas pures : elles naissent de la nécessité de résoudre des contradictions entre la pensée mathématique et l'expérience. Deux exemples, que Poincaré expose dans *La Science et l'hypothèse*.",
        },
        {
          b: "ex",
          titre: "Le continu mathématique",
          t: "Soulève trois poids de 10, 11 et 12 grammes : la main ne distingue pas 10 de 11, ni 11 de 12, mais distingue 10 de 12. L'égalité des sensations n'est donc pas transitive : *A* = *B* et *B* = *C*, mais *A* < *C* (les lettres nomment ici des sensations). La pensée mathématique exige au contraire la transitivité de l'égalité. La contradiction est levée par un **ajout théorique** : on intercale entre deux termes autant de termes qu'on veut, on ajoute les nombres incommensurables, et l'on construit ainsi le **continu mathématique**, qui n'est donné par aucune sensation.",
        },
        {
          b: "p",
          t: "Seconde illustration : l'idée de **groupe**. Poincaré tient la notion de groupe de transformations pour une forme de notre esprit (plus précisément de l'entendement, non de la sensibilité), adaptée à l'expérience de l'espace : nous apprenons à distinguer un changement d'état d'un changement de position grâce aux déplacements des corps solides, qui forment un groupe. L'expérience guide, elle ne contraint pas : chaque groupe de transformations définit une géométrie, la théorie des groupes de Lie (Sophus Lie, 1842-1899) fait de ce rapport une correspondance précise, et il y a donc une **infinité** de géométries possibles. (C'est l'idée que Felix Klein avait érigée en programme dès 1872, dit programme d'Erlangen : une géométrie est l'étude des invariants d'un groupe.)",
        },
        {
          b: "rem",
          titre: "Une correction de détail",
          t: "On lit parfois que le modèle hyperbolique utilisé par Poincaré est celui d'un « hyperboloïde à une nappe ». C'est une **nappe d'un hyperboloïde à deux nappes**, munie de la métrique de Minkowski, qui fournit un modèle de la géométrie de Lobatchevski. Le groupe qui conserve cet hyperboloïde est un analogue du groupe de Lorentz, que Poincaré retrouvera en physique.",
        },
        { b: "h", t: "Quelle étiquette pour Poincaré ?" },
        {
          b: "piege",
          titre: "Ni inductiviste, ni conventionniste, ni empiriste, ni kantien tout court",
          t: "Chacune de ces étiquettes contient une part de vrai et aucune ne convient. Poincaré mêle des composantes : un héritage **kantien** (les formes de l'esprit), un **positivisme scientifique** (attention aux faits, rejet de la métaphysique), et une **pratique de savant**. Il n'est pas « inductiviste » au sens strict : sa conception implique un certain ordre dans la façon de poser les problèmes, où le fait brut ne serait pas identifiable en principe dans une structure autre. Ne le classe donc sous aucun nom unique, et retiens que c'est ce mélange qui fait sa place paradoxale dans l'histoire de l'épistémologie.",
        },
        {
          b: "retenir",
          t: [
            "Poincaré classe les disciplines par la proportion d'esprit et d'expérience : arithmétique d'un côté, physique expérimentale de l'autre, analyse, géométrie, mécanique et physique mathématique entre les deux.",
            "Conséquences : arithmétique sans fondement logique, difficulté de la physique mathématique, géométrie conventionnelle, principes de la mécanique hors d'atteinte de l'expérience, mécanique comme modèle.",
            "Les mathématiques non pures naissent de contradictions avec l'expérience : le continu (transitivité) et le groupe (forme de l'entendement).",
            "Aucune étiquette simple (inductiviste, conventionniste, kantien) ne convient à Poincaré.",
          ],
        },
      ],
    },
    {
      id: "poincare-conventions",
      titre: "Poincaré : faits, conventions et hypothèses",
      blocs: [
        {
          b: "p",
          t: "Si la géométrie est conventionnelle, la science tout entière n'est-elle pas affaire de convention ? C'est ce que soutenait Édouard Le Roy (1870-1954), mathématicien et philosophe proche de Bergson, dans « Science et philosophie » (*Revue de métaphysique et de morale*, 1899) puis « Un positivisme nouveau » (1901) : le savant, disait-il en substance, *crée* le fait scientifique. Poincaré lui répond dans la troisième partie de *La Valeur de la science* (1905), intitulée « La valeur objective de la science ». Sa réponse est le point d'appui de tout son rapport à la philosophie.",
        },
        { b: "h", t: "Du fait brut au fait scientifique" },
        {
          b: "liste",
          num: true,
          items: [
            "Un fait scientifique n'est que le fait brut traduit dans un langage commode.",
            "On peut toujours retrouver le fait brut sous le fait scientifique : le passage est continu, il se parcourt dans les deux sens.",
            "Donc la traduction n'est pas arbitraire : le fait brut contraint le choix du langage.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La science ne se réduit pas à des conventions. Le Roy objecterait que tout fait scientifique est construit ; Poincaré concède la construction, mais la dit **libre dans le langage, non dans le contenu des relations**. Ce qui est objectif, ce sont les relations entre les faits, non l'étiquette qu'on leur donne. (Cette idée a été reprise dans la philosophie récente sous le nom de réalisme structural.)",
        },
        {
          b: "ex",
          titre: "Un exemple inventé : la raie jaune",
          t: "Fait brut : sur l'écran d'un spectroscope, une raie jaune apparaît à telle position de l'échelle. Fait scientifique : « la flamme contient du sodium ». La seconde phrase est une traduction dans le langage de la chimie et de l'optique. On peut toujours la déplier vers le brut (une raie, à telle position, sous telles conditions) : si la traduction était arbitraire, un autre savant pourrait aussi bien dire « du lithium » sans qu'aucune raie ne s'y oppose. Le fait brut résiste à certaines traductions.",
        },
        {
          b: "p",
          t: "Le même passage vaut pour les mathématiques : on retrouve une opération de l'esprit sous un raisonnement, comme on retrouve un fait brut sous un fait scientifique. « Esprit » et « expérience », les deux concepts clefs de la classification, définissent donc aussi le va-et-vient entre le brut et le construit.",
        },
        {
          b: "piege",
          titre: "Le fait brut n'est pas un « donné » pur",
          t: "Poincaré ne dit pas qu'on atteint un fait nu, sans aucun langage. Le fait brut est ce qu'on peut formuler avec le minimum de construction ; il reste « chargé » de ce que notre langage permet de dire (voir la section « Théorie et expérience : un couple de contraires ? » et, dans « Faillibilisme et histoire des réfutations », la section sur l'observation et la théorie). La thèse porte sur la possibilité de retrouver le moins construit, non sur l'existence d'un donné pur.",
        },
        { b: "h", t: "Le conventionnalisme géométrique" },
        {
          b: "def",
          titre: "convention (au sens de Poincaré)",
          t: "Une **convention** est une décision de langage ou de principe qui n'est ni une vérité d'expérience, ni un jugement synthétique a priori, ni un caprice : elle est libre, mais **guidée** par l'expérience et par la commodité. Les axiomes de la géométrie sont, pour Poincaré, des conventions de ce genre (*La Science et l'hypothèse*, 1902, chapitres III à V). Choisir la géométrie euclidienne est donc choisir la plus commode, non constater qu'elle est vraie.",
        },
        {
          b: "p",
          t: "Aucune expérience ne peut décider entre les géométries, car elle ne teste jamais la géométrie seule : elle teste un ensemble, géométrie et physique ensemble. L'argument est donné par deux exemples célèbres.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Imagine un monde enfermé dans une grande sphère dont la température décroît du centre vers la surface, et où tous les corps, instruments de mesure compris, se dilatent proportionnellement à cette température, tandis que les rayons lumineux s'y courbent.",
            "Les habitants, qui mesurent avec des règles ainsi dilatées sans le savoir, concluraient à une géométrie non euclidienne, celle de Lobatchevski.",
            "Un observateur qui connaît les dilatations décrirait le même monde avec la géométrie d'Euclide, complétée de lois physiques sur la température et la lumière.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Une même expérience se décrit aussi bien en géométrie non euclidienne qu'en géométrie euclidienne plus une physique modifiée ; on choisit la plus commode. Poincaré ajoute que, si l'on trouvait des parallaxes d'étoiles anormales, on aurait le choix entre renoncer à Euclide et modifier l'optique (admettre que la lumière ne se propage pas exactement en ligne droite), et qu'on choisirait la seconde voie.",
        },
        {
          b: "rem",
          titre: "Ce que Poincaré ne dit pas",
          t: "Il ne dit pas que la géométrie est arbitraire : le choix est guidé. Il ne dit pas non plus que tout est conventionnel, comme Le Roy. Et le pari qu'il fait, que la géométrie d'Euclide restera toujours la plus commode, a été déplacé par l'histoire : en relativité générale (1915), c'est une géométrie courbe qui simplifie l'ensemble de la physique. La thèse de la commodité demeure, la prédiction sur Euclide tombe (voir aussi, pour la distinction entre la géométrie mathématique et l'espace physique, le chapitre « Faillibilisme et histoire des réfutations »). Einstein discute lui-même Poincaré dans *Géométrie et expérience* (1921). Popper range d'ailleurs Poincaré parmi les conventionnalistes dont il discute les stratagèmes (voir « Réfutabilité, démarcation et critique de la falsification »).",
        },
        { b: "h", t: "Les hypothèses : vérifiables, indifférentes, conventions" },
        {
          b: "p",
          t: "Dans le chapitre IX de *La Science et l'hypothèse* (« Les hypothèses en physique »), Poincaré distingue plusieurs sortes d'hypothèses. Schmid en retient trois, dont la liste complète du chapitre est plus nuancée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Hypothèses vérifiables", t: "Une expérience peut les confirmer ou les infirmer. Confirmées, elles deviennent des vérités fécondes ; infirmées, elles sont abandonnées." },
            { titre: "Hypothèses indifférentes", t: "Elles n'ont aucune conséquence vérifiable propre : on peut les prendre ou les laisser sans que le résultat change. Poincaré y range l'atomisme et le continuisme, quand ils servent au calcul." },
            { titre: "Généralisations ou conventions déguisées", t: "Des énoncés qui paraissent des faits, mais qui sont des définitions ou des principes commodes. Toute généralisation, toute extrapolation est d'ailleurs une hypothèse, à distinguer du fait constaté." },
          ],
        },
        { b: "h", t: "Atomes et continu : un argument de sous-détermination" },
        {
          b: "p",
          t: "Voici l'exemple que Poincaré donne des hypothèses indifférentes (*La Science et l'hypothèse*, 1902, p. 180). Le mathématicien suppose au début d'un calcul que la matière est continue, ou qu'elle est formée d'atomes. S'il avait fait le contraire, ses résultats n'auraient pas changé : il aurait eu seulement plus de peine à les obtenir. Si alors l'expérience confirme ses conclusions, croira-t-il avoir démontré l'existence réelle des atomes ? Non.",
        },
        {
          b: "argument",
          premisses: ["a → r", "c → r", "r"],
          conclusion: "a",
          legende: "Invalide. $a$ : l'hypothèse atomiste est vraie ; $c$ : l'hypothèse continuiste est vraie ; $r$ : le calcul concorde avec l'expérience. Les deux hypothèses entraînent $r$ ; que $r$ soit observé ne départage donc pas $a$ et $c$ (contre-modèle : $a$ faux, $c$ vrai, $r$ vrai). C'est la forme de la **sous-détermination** d'une théorie par l'expérience, et du sophisme de l'affirmation du conséquent (voir le chapitre « Arguments valides et sophismes formels » de la logique « Logique propositionnelle »).",
        },
        {
          b: "p",
          t: "Atomisme et continuisme sont ici des hypothèses **mathématiques**, qui ne disent rien sur la nature de la matière, mais qui permettent de voir le simple et le complexe selon des perspectives différentes, d'où des alternances dans l'histoire des sciences. Ce ne sont en aucun cas des hypothèses physiques.",
        },
        {
          b: "histoire",
          titre: "L'évolution de Poincaré : les atomes deviennent une hypothèse physique",
          t: "En 1905, dans *La Valeur de la science*, Poincaré discute avec intérêt le modèle de l'atome du physicien japonais Hantaro Nagaoka (un grand noyau positif entouré d'un anneau d'électrons négatifs, comme Saturne et son anneau) : il lui concède presque une consistance physique, tout en le jugeant encore insatisfaisant. À la fin de sa vie, il change de langage : dans *Dernières pensées* (1913, posthume), il note qu'on penche désormais pour l'atomisme, que l'électricité n'est plus tenue pour continue mais se résout en électrons ; dans « Les conceptions nouvelles de la matière » (texte posthume, repris dans *Le Matérialisme actuel*), il invoque la **convergence de plus d'une dizaine de procédés indépendants** qui donnent le même résultat (la distribution des molécules, l'éclat du ciel bleu, les expériences de Jean Perrin sur le mouvement brownien, 1908-1909). Il admet alors l'atome comme hypothèse physique.",
        },
        {
          b: "def",
          titre: "argument de convergence",
          t: "Un **argument de convergence** conclut qu'une hypothèse est probablement vraie lorsque des procédés de mesure indépendants, fondés sur des phénomènes très différents, aboutissent à la même valeur. Une coïncidence due au hasard serait très improbable, et la meilleure explication est que l'hypothèse atteint quelque chose de réel. C'est une forme d'**inférence à la meilleure explication** (voir « Induction, abduction, confirmation et probabilité », section « Abduction et inférence à la meilleure explication »). L'argument de Poincaré en 1905 (le succès du calcul ne prouve pas l'atome) n'est pas contredit : ce qui change, c'est que la convergence apporte autre chose que le succès d'un seul calcul. Perrin obtiendra le prix Nobel en 1926.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le problème de l'atome et du continu est ancien dans le kalām. Les théologiens ashʿarites défendent le **juzʾ allādhī lā yatajazzaʾ**, la « partie qui ne se divise pas » (aussi appelée *al-jawhar al-fard*, l'atome), pilier de leur physique des corps et de leur occasionnalisme ; les falāsifa, après Aristote (Avicenne dans la *Physique* de son *Shifāʾ*), tiennent le corps pour continu et indéfiniment divisible ; le muʿtazilite al-Naẓẓām (IXe siècle) refuse les atomes ; Fakhr al-Dīn al-Rāzī discute les arguments des deux camps (voir « Identité, individuation, universaux, parties et touts » dans le domaine « Métaphysique », et « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » dans le domaine « Théorie de la connaissance »). L'argument de Poincaré donne deux leçons. D'abord, un succès de calcul ne prouve pas l'atome ; mais cela ne réfute pas non plus l'atomisme du kalām, qui s'appuie sur des preuves de raison propres, non sur le calcul. Ensuite, et surtout, il faut éviter une confusion fréquente : les atomes que Perrin a rendus crédibles sont **divisibles** (électrons, noyau), alors que le *juzʾ allādhī lā yatajazzaʾ* est indivisible par définition. Invoquer la physique moderne en faveur de la partie indivisible du kalām serait donc un contresens.",
        },
        {
          b: "retenir",
          t: [
            "Poincaré contre Le Roy : le fait scientifique est le fait brut traduit en langage commode ; on peut retrouver le brut sous le scientifique ; la construction est libre dans le langage, non dans le contenu des relations.",
            "Conventionnalisme géométrique : aucune expérience ne départage les géométries, car elle teste l'ensemble géométrie plus physique ; on choisit la plus commode ; la convention est guidée, non arbitraire.",
            "Hypothèses vérifiables, indifférentes (atomisme ou continuisme pour le calcul), conventions déguisées ; un succès de calcul ne prouve pas l'existence des atomes (sous-détermination).",
            "En fin de vie, Poincaré admet l'atome comme hypothèse physique, par convergence de procédés indépendants.",
          ],
        },
      ],
    },
    {
      id: "poincare-mecanique",
      titre: "Poincaré : principes de la mécanique, modèles et dialectique des disciplines",
      blocs: [
        {
          b: "p",
          t: "Le conventionnalisme de Poincaré ne s'arrête pas à la géométrie. Il s'étend aux principes de la mécanique, dont Poincaré fait des équivalents de principes régulateurs, et à la façon dont on traite les modèles. C'est là que sa philosophie rencontre ses limites, et que l'épistémologie prendra la relève.",
        },
        { b: "h", t: "Des principes hors d'atteinte de l'expérience" },
        {
          b: "p",
          t: "La mécanique est une science expérimentale, mais ses principes, par exemple la conservation de l'énergie, sont l'équivalent de **principes régulateurs** au sens de Kant : ils guident la recherche sans être eux-mêmes vérifiés ou réfutés par une expérience.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un principe général concerne l'univers entier.",
            "Une expérience ne porte que sur un système fini, partiel.",
            "Donc aucune expérience ne peut vérifier, ni réfuter, le principe.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Le principe fonctionne comme une convention ou comme un principe régulateur : ni démontrable a priori, ni réfutable par une expérience isolée. Quand une expérience paraît le violer, on le sauve en postulant que le système n'était pas fermé ou qu'une forme d'énergie nous échappe.",
        },
        {
          b: "ex",
          titre: "Le neutrino sauve la conservation de l'énergie",
          t: "Dans la désintégration bêta, l'énergie mesurée des produits semblait inférieure à l'énergie initiale. Plutôt que d'abandonner le principe, Wolfgang Pauli propose en 1930 l'existence d'une particule très légère qui emporte l'énergie manquante, que Fermi nommera neutrino ; elle ne sera détectée qu'en 1956. Le cas est postérieur à Poincaré, mais il illustre sa thèse : le principe a guidé la découverte. Poincaré voyait aussi le danger : si l'on est libre d'ajouter à volonté de nouvelles formes d'énergie, le principe risque de ne plus rien dire. Il faut donc qu'il serve à prévoir, pas seulement à sauver.",
        },
        { b: "h", t: "Un modèle mécanique en implique une infinité" },
        {
          b: "p",
          t: "Dans la préface d'*Électricité et optique* (1890), Poincaré montre, à partir des équations de Lagrange, que si un phénomène physique admet une explication mécanique complète, il en admet une **infinité** d'autres. Conséquence épistémologique : le succès d'un modèle mécanique ne prouve pas que la nature est ainsi faite. Une théorie ne se prouve pas par le seul succès d'un modèle ; c'est une forme de sous-détermination (voir « Réfutabilité, démarcation et critique de la falsification », section « Duhem-Quine »).",
        },
        { b: "h", t: "La thermodynamique n'est pas réductible à la mécanique" },
        {
          b: "p",
          t: "Dans ses leçons de *Thermodynamique* (1892), le dernier chapitre porte sur la « réduction des principes de la thermodynamique aux principes généraux de la mécanique ». Poincaré y conclut que cette réduction n'est pas réalisée, d'où une physique faite de plusieurs théories irréductibles l'une à l'autre. Il garde pourtant l'espoir d'une explication mécanique des idées nouvelles. Son théorème de récurrence (1890) et les objections qu'il suscitera (Zermelo, Boltzmann) sont exposés dans « Expérimentation, réductionnisme, systèmes et métascience », section « Énergie, entropie et causalité dans la métascience ».",
        },
        { b: "h", t: "La fragilité d'une dernière grande philosophie classique" },
        {
          b: "p",
          t: "La philosophie de Poincaré est l'une des **dernières grandes philosophies classiques des sciences** : elle en garde la généralité, mais elle atteint une telle adéquation à son objet qu'elle annonce les **épistémologies locales**, sans s'expliquer complètement par son architecture d'ensemble. Sa fragilité : elle ne peut supporter en principe des théories physiques irréductibles à la mécanique. C'est l'une des différences fondamentales entre les théories de la relativité de Poincaré et d'Einstein, ainsi qu'entre leurs points de vue épistémologiques (voir « Cercle de Vienne, logique et naissance de l'épistémologie »).",
        },
        { b: "h", t: "Des antinomies de la raison aux rapports entre disciplines" },
        {
          b: "def",
          titre: "dialectique des disciplines",
          t: "Poincaré transforme la **dialectique transcendantale** de Kant en une **dialectique des disciplines** : les disciplines scientifiques tiennent à leur façon la place des facultés kantiennes, et les conflits de la raison (les antinomies) deviennent des rapports entre disciplines (analyse, géométrie, mécanique, physique). La théorie scientifique y est comprise comme un **langage** et une **classification**, non comme un simple arrangement de briques.",
        },
        {
          b: "p",
          t: "Le chapitre voisin a montré comment Poincaré traite ainsi l'antinomie de l'atome et du composé : au lieu de trancher entre parties simples et division infinie, il fait des deux options des hypothèses mathématiques indifférentes. La première réponse est transcendantale, la seconde est de savant.",
        },
        {
          b: "rem",
          titre: "Pourquoi tant de philosophies ?",
          t: "Poincaré s'intéresse peu à la philosophie pour elle-même, comme genre de connaissance. Il explique sa multiplicité par la diversité des **tendances psychologiques** : dans *La Valeur de la science*, il distingue déjà, en mathématiques, des esprits « logiciens » et des esprits « intuitifs » (Weierstrass d'un côté, Riemann de l'autre). Cette explication psychologique n'est pas une critique de la multiplicité, c'est un constat ; elle laisse entier le problème de Schmid (voir la section « Une philosophie est d'abord un choix : objectivité des philosophies »).",
        },
        {
          b: "retenir",
          t: [
            "Les principes de la mécanique sont hors d'atteinte de l'expérience (un principe porte sur l'univers, une expérience sur un système fini) : ils jouent le rôle de principes régulateurs ou de conventions.",
            "Un phénomène qui a une explication mécanique en a une infinité ; la thermodynamique ne se réduit pas à la mécanique.",
            "La philosophie de Poincaré est une dernière grande philosophie classique : fragile devant des théories irréductibles à la mécanique.",
            "Dialectique des disciplines : les antinomies deviennent des rapports entre disciplines.",
          ],
        },
      ],
    },
    {
      id: "exemple",
      titre: "L'exemple et le nouveau sens commun",
      blocs: [
        {
          b: "p",
          t: "Le chapitre voisin a montré que Kant tient les exemples pour des « béquilles » du jugement, et que Schmid en fait un constituant de l'épistémologie (ils y prouvent comme cas de test, ils ne font qu'illustrer en philosophie). On regarde ici l'usage que Poincaré en fait, et ce qu'il produit : un genre de discours, un « nouveau sens commun ». Pour l'étude de l'exemple, de la métaphore et de la déconstruction en elles-mêmes, voir « Métaphore, exemple et rhétorique de la philosophie » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "Le schéma de la démonstration philosophique chez Poincaré" },
        {
          b: "p",
          t: "Toutes les démonstrations philosophiques de Poincaré sont construites à peu près de la même façon. On part d'une affirmation philosophique générale, qu'on soumet à la « critique », et des exemples scientifiques fournissent les éléments suffisants pour trancher. Les sciences sont ainsi une **réserve de preuves** pour la philosophie, et Poincaré ne s'intéresse à celle-ci qu'en fonction d'enjeux scientifiques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Énoncer une thèse philosophique générale.",
            "La mettre à l'épreuve d'un fragment de science (une géométrie non euclidienne, une loi de la mécanique…).",
            "Conclure : la thèse est maintenue, corrigée ou rejetée.",
          ],
        },
        {
          b: "ex",
          titre: "Les axiomes de la géométrie, selon ce schéma",
          t: "(1) Thèse philosophique à critiquer : les axiomes de la géométrie sont des jugements synthétiques a priori (Kant). (2) Fragment de science : on peut construire des géométries non euclidiennes parfaitement cohérentes, et l'expérience ne départage pas. (3) Conclusion : ces axiomes ne sont ni synthétiques a priori ni expérimentaux, ce sont des conventions. Remarque que l'argument philosophique n'est pas démontré par un syllogisme : il est *montré* par le cas.",
        },
        { b: "h", t: "Un passage « presque naturel » : le continuisme de Poincaré" },
        {
          b: "p",
          t: "Dans cette pratique, le passage entre sciences et philosophie semble « presque naturel » : il suffit de prendre un fragment de science comme exemple pour qu'il soit pertinent philosophiquement. C'est la thèse **continuiste** de Poincaré, selon la lecture de Schmid : continuité, non rupture, entre le raisonnement scientifique et l'argument philosophique, garantie par l'exemple. Elle est le pendant de la continuité qu'il établit entre le fait brut et le fait scientifique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Thèse continuiste (Poincaré, selon Schmid)", t: "L'exemple fonctionne comme l'équivalent d'une intuition pour les thèses philosophiques. Il n'y a pas de différence qualitative entre science et philosophie dans l'usage de la raison, seulement un degré de généralité. La philosophie apparaît comme un sens commun formé à partir des sciences : on y est « verrouillé » dans son matériau." },
            { titre: "Thèse kantienne (et de Schmid)", t: "Science et philosophie font un usage différent de la raison, constructif pour l'une, discursif pour l'autre. Le passage de l'une à l'autre n'est pas naturel : il suppose un tour rhétorique, un type de relation particulier entre deux ordres. La continuité de Poincaré perd donc la distinction des ordres." },
          ],
        },
        {
          b: "p",
          t: "L'objection de Schmid est précise : le fonctionnement de l'exemple n'est pas « naturel ». Y croire reviendrait à mettre la philosophie du côté des mots et les sciences du côté des choses, ce qui est trop simple (le chapitre voisin l'a noté). L'exemple est un tour rhétorique, au sens où il est une manière particulière de se rapporter à une instance autre.",
        },
        { b: "h", t: "Un événement parmi d'autres : la naissance d'un genre de discours" },
        {
          b: "p",
          t: "Schmid ne traite pas la philosophie de Poincaré comme une interprétation classique des sciences, mais comme un **événement** parmi d'autres, qui a donné consistance à un type de discours mettant en relation, de la façon la plus serrée possible, deux ordres différents, ou annulant leur différence : ce que nous appelons aujourd'hui l'épistémologie, réponse sans cesse reprise à la question toujours ouverte des rapports entre philosophie et science. Poincaré, en un sens, a élaboré un *exemple* (au sens fort) de ces rapports, remarquable en son temps par sa capacité à tenir compte des nouveautés scientifiques de tous ordres. Il se tient à la charnière de l'épistémologie locale et de la grande philosophie classique des sciences.",
        },
        { b: "h", t: "L'exemple peut être unique et quelconque" },
        {
          b: "p",
          t: "Pour que l'exemple joue son rôle, il n'en faut pas beaucoup : un seul suffit, **quel qu'il soit**. Schmid rapproche cela de la manière dont Poincaré décrit lui-même, dans une note jointe à l'édition de la *Monadologie* de Leibniz par Émile Boutroux (1881, « Notes sur les principes de la mécanique dans Descartes et dans Leibniz »), pourquoi Leibniz suppose, contrairement à Descartes, que c'est le carré de la quantité de mouvement, c'est-à-dire la **force vive**, qui se conserve.",
        },
        {
          b: "ex",
          titre: "Descartes et Leibniz : quelle grandeur se conserve ?",
          t: "Descartes pose que Dieu conserve dans le monde la même quantité de mouvement, le produit de la masse par la vitesse (*Principes de la philosophie*, II, 36). Leibniz objecte (*Brevis demonstratio erroris memorabilis Cartesii*, 1686) : soulever une masse de 1 sur 4 coudées demande la même force que soulever une masse de 4 sur 1 coudée. D'après la loi de Galilée, la première, tombant de 4 coudées, acquiert une vitesse proportionnelle à 2, la seconde, tombant de 1 coudée, une vitesse proportionnelle à 1. Le produit *mv* vaut alors 2 pour l'une et 4 pour l'autre : il n'est pas le même pour deux forces égales. Le produit *mv²* vaut 4 pour l'une et 4 pour l'autre : c'est lui qui se conserve. Deux physiques, donc deux métaphysiques de la force.",
        },
        {
          b: "rem",
          titre: "La querelle n'était pas insoluble",
          t: "Jean le Rond d'Alembert (*Traité de dynamique*, 1743) jugera la querelle verbale : *mv* mesure l'effet d'une force dans le temps, *mv²* son effet dans l'espace parcouru. La physique moderne conserve les deux grandeurs, sous des formes précises : la quantité de mouvement (vectorielle) dans un système isolé, et l'énergie (dont l'énergie cinétique est une part) dans un choc élastique. Pour la position métaphysique de Leibniz sur la force, voir « Introduction à la métaphysique et son histoire ». Ce que Poincaré en retient, comme exemple, est qu'un choix de principe, ici la grandeur conservée, engage une physique.",
        },
        { b: "h", t: "Le nouveau sens commun" },
        {
          b: "def",
          titre: "sens commun et nouveau sens commun",
          t: "Le **sens commun** désigne d'abord, chez Aristote, la faculté qui rassemble les données des cinq sens (*De l'âme*, III), puis, chez Descartes, le **bon sens**, c'est-à-dire la raison, « la chose du monde la mieux partagée » (*Discours de la méthode*, 1637, première partie). Schmid appelle **nouveau sens commun** le cadre partagé de concepts et d'exemples qui permet aux savants et aux philosophes de se comprendre : une continuité réglée entre les ordres philosophique et scientifique, qui n'est ni purement philosophique ni purement scientifique, mais permet leur relation quasi continue.",
        },
        {
          b: "ex",
          titre: "Les exemples canoniques",
          t: "Quiconque a lu un texte d'épistémologie les reconnaît : le cygne noir, l'orbite d'Uranus et celle de Mercure, la non-euclidienneté de l'espace, l'expérience de Michelson et Morley, le bateau de Neurath, la chute des corps. Ces cas reviennent d'un auteur à l'autre ; ils forment un stock commun qui fait le sens commun de la discipline. On les retrouve d'ailleurs tout au long de ce domaine.",
        },
        {
          b: "p",
          t: "Dans ce cadre, l'épistémologie est l'un des **modes possibles de l'amphibologie** entre philosophie et sciences : elle est la condition de possibilité de la continuation et de la variation de l'exemple dans la philosophie. Les positions épistémologiques particulières se discutent ainsi, en général, par des exemples historiques précis. La thèse « la science progresse par révolutions » se défend par la révolution copernicienne ; la thèse « la science est cumulative » par la mécanique de Newton intégrant celle de Galilée. L'exemple soutient la thèse, et la thèse choisit l'exemple.",
        },
        { b: "h", t: "L'exemple, la vérification et l'objectivité" },
        {
          b: "p",
          t: "La fonction de l'exemple fait système avec l'**obsession de l'épistémologie pour la vérification** comme critère de scientificité. Un exemple est, pour une thèse, un cas qui la confirme ; la vérification est, pour une théorie, un cas qui la confirme. Les deux traits viennent d'un même problème, plus essentiel, celui des relations entre ordres différents de savoir : on le retrouvera dans la section « Lois, généralisations et critères de scientificité ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'épistémologie veut paraître objective, c'est-à-dire non spéculative : elle se présente comme un **masque non spéculatif** de la philosophie face aux sciences.",
            "Son objectivité repose sur les exemples scientifiques qu'elle mobilise.",
            "L'exemple joue donc le rôle d'un **référent** : ce qui garantit que le discours parle de quelque chose.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** L'objectivité de l'épistémologie est celle de ses exemples. (Pour l'idée voisine que l'objectivité du discours philosophique tient, chez Poincaré, à la fonction de l'exemple, voir le chapitre voisin ; on y ajoute ici que ce qui garantit l'objectivité de l'épistémologie est un cas, non une démonstration.)",
        },
        {
          b: "piege",
          titre: "Un extrait de science cité par l'épistémologue est déjà interprété",
          t: "L'exemple a un effet sur l'interprétation des sciences : il les livre comme lisibles et compréhensibles hors de leur contexte d'origine. L'épistémologie maintient donc l'illusion inévitable qu'on y lit de la science, alors qu'on y lit aussi l'**arrangement implicite** que la philosophie en fait en fonction des thèses en jeu. Quand un manuel cite une expérience de Galilée ou de Michelson, ne l'attribue pas à la science « pure » : elle est déjà choisie, découpée, mise au service d'une thèse.",
        },
        {
          b: "retenir",
          t: [
            "Schéma de Poincaré : une thèse philosophique générale, mise à l'épreuve d'un fragment de science ; les sciences sont une réserve de preuves.",
            "Le continuisme de Poincaré (passage presque naturel entre science et philosophie) est contesté par Schmid, qui y voit un tour rhétorique et une perte de la distinction des ordres.",
            "L'exemple peut être unique et quelconque ; il forme un nouveau sens commun, un stock partagé de cas canoniques.",
            "Un extrait scientifique cité en épistémologie est déjà interprété ; l'objectivité de l'épistémologie est celle de ses exemples.",
          ],
        },
      ],
    },
    {
      id: "naissance",
      titre: "Cercle de Vienne, logique et naissance de l'épistémologie",
      blocs: [
        {
          b: "p",
          t: "Quand l'épistémologie naît-elle, et à quelles conditions ? Schmid répond par un événement et par une date approximative : le mot « épistémologie » apparaît en français au moment où les trois grands référents de la science classique semblent devenir des disciplines comme les autres. Ce n'est pas un hasard.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La logique d'Aristote", t: "Elle perd son exemplarité avec l'algèbre de la logique (Boole, 1847), le calcul des prédicats de Frege (*Idéographie*, 1879), Peano, puis Russell et Whitehead (*Principia Mathematica*, 1910-1913)." },
            { titre: "La géométrie d'Euclide", t: "Elle perd son exemplarité avec Lobatchevski (1829), Bolyai (1832) et Riemann (leçon de 1854, publiée en 1868)." },
            { titre: "La mécanique de Newton", t: "Elle perd son exemplarité avec la thermodynamique, l'électromagnétisme (Maxwell, 1865) et la relativité (1905)." },
          ],
        },
        {
          b: "p",
          t: "C'est précisément dans ce devenir que Poincaré intervient, et ses trois réponses sont solidaires : il suppose la **logique d'Aristote suffisante** (il n'y a pas de crise des mathématiques) ; il montre qu'il existe une **infinité de géométries** possibles, l'euclidienne étant la plus commode ; il espère que la **mécanique restera le modèle** de la physique, ce qui le conduit à parler de « la crise actuelle de la physique mathématique » (*La Valeur de la science*, 1905, chapitre VIII). Il répond à la question qui deviendra celle de l'épistémologie : comment conserver nos critères dans une configuration scientifique nouvelle, quand le modèle mécanique n'est plus universel et qu'on n'a plus de critère précis de ce qui fait d'une théorie une théorie scientifique ?",
        },
        {
          b: "rem",
          titre: "Le mot « épistémologie »",
          t: "Schmid relève dans la correspondance de Russell et de Couturat (1897-1913) un des premiers emplois du mot en français. Pour les sens du mot, son entrée dans la langue vers 1900-1910 et sa concurrence avec « théorie de la connaissance », voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ».",
        },
        { b: "h", t: "Deux débats simultanés : la logique et la relativité" },
        {
          b: "p",
          t: "Vers 1900-1910, deux débats se tiennent à peu près en même temps : celui de la logique mathématique et celui de la relativité. Schmid y voit un facteur de naissance de l'épistémologie, parce que le second, en traitant un problème de physique, suppose implicitement des décisions sur la place de la logique mathématique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Poincaré (et Lorentz)", t: "Poincaré formule le principe de relativité au congrès de Saint-Louis (1904), puis publie en 1905-1906 ses équations de la dynamique de l'électron. Lorentz et lui gardent le cadre de l'éther, hypothèse mécanique ; Poincaré le tient plus pour une hypothèse commode que pour une réalité établie. Sa philosophie suppose que la mécanique reste le modèle de la physique." },
            { titre: "Einstein", t: "Il publie en 1905, dans les *Annalen der Physik*, plusieurs articles, dont « Sur l'électrodynamique des corps en mouvement ». Il juge l'éther au repos superflu (encore une hypothèse mécanique), relativise la simultanéité, et tient la mécanique pour une discipline parmi d'autres. Dans « Physique et réalité » (1936), il fait de la théorie une libre création de l'esprit." },
          ],
        },
        {
          b: "p",
          t: "Einstein insiste sur l'indépendance de l'ordre des faits et de l'ordre de la théorie, qu'il distingue à la façon des attributs de Spinoza (deux ordres parallèles, sans interaction causale) : c'est la comparaison de Schmid, non une formule d'Einstein. Cette indépendance a une conséquence épistémologique forte : on peut penser une théorie sans la lier à un modèle mécanique. C'est là la fracture avec Poincaré, et, en même temps, ce qui a permis à l'épistémologie de s'ouvrir, de laisser une place théorique à la logique mathématique que Poincaré lui refusait, et de différencier plus librement les disciplines.",
        },
        {
          b: "piege",
          titre: "Le « silence de Poincaré »",
          t: "Poincaré, qui élabore à la même époque son propre principe de relativité, ne s'est pourtant jamais prononcé, selon les commentateurs que cite Schmid, sur la théorie d'Einstein en tant que telle. Les historiens ont beaucoup discuté ce silence. Stanley Goldberg y voit la marque d'un rapport particulier de la théorie et de l'expérience dans la physique de Poincaré (« Poincaré's Silence and Einstein's Relativity », *British Journal for the History of Science*, 5, 1970, pp. 73-84). La question des priorités entre Poincaré, Lorentz et Einstein est disputée et ne nous concerne pas ici : ce qui compte est la **différence de statut épistémologique** des hypothèses mécaniques chez les uns et chez l'autre.",
        },
        { b: "h", t: "Le Cercle de Vienne : réduire le théorique" },
        {
          b: "p",
          t: "Le **Cercle de Vienne** (le mouvement et son manifeste sont présentés dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ») tente de réduire la signification de ce qui est théorique dans la science, d'une part à la **syntaxe logique**, d'autre part à la généralisation de propositions constatives, les énoncés protocolaires, censés vérifier la théorie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le sens d'un énoncé théorique tient à sa syntaxe logique (Carnap, *Syntaxe logique du langage*, 1934).",
            "Il est réductible à des énoncés protocolaires d'observation (Neurath, Schlick).",
            "Critère de vérification (Schlick, Waismann) : le sens d'un énoncé est sa méthode de vérification.",
          ],
        },
        {
          b: "p",
          t: "**Objections** : le critère de vérification n'est lui-même ni analytique ni vérifiable ; les énoncés universels, comme les lois, ne sont pas vérifiables par un nombre fini d'observations, ce qui amène Popper à substituer la réfutabilité (« Réfutabilité, démarcation et critique de la falsification »). Schmid y ajoute un jugement d'historienne : ces tentatives étroites ont une **importance positive**. Elles se comprennent comme une **mise entre parenthèses** de la théorie, qui montre plus exactement sa place. Même chez les épistémologues les plus empiristes qui suivront, on n'a plus cherché à expliquer le théorique uniquement par la généralisation d'énoncés protocolaires et par ce qui est donné par les sens.",
        },
        {
          b: "p",
          t: "La **logique mathématique naissante** a ainsi été fondamentale pour la constitution de l'épistémologie : se limitant strictement au formel, elle pouvait être investie dans les sciences comme l'instrument qui permet d'élaborer des critères de scientificité indépendants de l'empirique (cohérence, déductibilité, vérifiabilité).",
        },
        { b: "h", t: "De l'opposition formel/empirique aux modèles" },
        {
          b: "p",
          t: "L'épistémologie a travaillé à élaborer des distinctions et à déplacer des limites, par des critères dits « logiques » au sens large, en particulier entre science et non-science, en réduisant au plus le caractère spéculatif de la philosophie. Schmid en propose la généalogie en trois temps.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Formel / empirique", t: "L'opposition du Cercle de Vienne, associée à un vérificationnisme jugé trop étroit. Critère de démarcation : la vérifiabilité (Carnap)." },
            { titre: "2. Langage / empirique", t: "Elle remplace la première (Wittgenstein, Quine) : on ne sépare plus le formel de l'empirique, mais le langage de ce qu'il décrit. Critères voisins : la réfutabilité (Popper), la cohérence et la confirmation." },
            { titre: "3. Théorie / modèle / simulation", t: "L'épistémologie récente : la théorie n'est plus seule, les modèles et la simulation prennent une place centrale." },
          ],
        },
        {
          b: "p",
          t: "Malgré leurs différences, ces épistémologies ont une **inspiration kantienne persistante** : quelle que soit leur couleur philosophique (platonicienne, aristotélicienne, cartésienne, spinoziste, leibnizienne, kantienne), elles accordent une place nouvelle, plus complexe, parfois problématique, à la théorie. Elles divergent en philosophie de fond, mais convergent sur les problèmes de critères.",
        },
        { b: "h", t: "Une épistémologie qui se régionalise" },
        {
          b: "p",
          t: "Dans l'épistémologie postérieure, les critères sont de plus en plus **différenciés** et ne sont plus l'effet d'une cartographie philosophique générale des savoirs. L'épistémologie s'étend à de nouvelles disciplines (biologie, chimie, médecine, sciences humaines, économie, gestion, urbanisme) et devient de plus en plus **locale** : on parle de philosophie de la biologie, de l'économie, etc. Extension des objets, localisation du critère : plus le territoire s'étend, plus la recherche de critères paraît aporétique, sans solution définitive, ce que croient constater les sociologues de la science. L'absence de critère stable de démarcation nourrit donc la sociologie des sciences (voir « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société »).",
        },
        {
          b: "retenir",
          t: [
            "L'épistémologie naît quand la logique d'Aristote, la géométrie d'Euclide et la mécanique de Newton cessent d'être exemplaires ; les réponses de Poincaré (logique suffisante, infinité de géométries, mécanique comme modèle) en font un cas charnière.",
            "Poincaré et Einstein : mêmes années, deux rapports à l'éther, à la logique, et à la théorie ; le silence de Poincaré a été beaucoup discuté.",
            "Cercle de Vienne : réduire le théorique à la syntaxe logique et aux énoncés protocolaires ; ses échecs montrent plus exactement la place de la théorie.",
            "Généalogie : formel/empirique, puis langage/empirique, puis théorie/modèle/simulation ; l'épistémologie se régionalise.",
          ],
        },
      ],
    },
    {
      id: "questions",
      titre: "Les trois questions de l'épistémologie et l'amphibologie réglée",
      blocs: [
        {
          b: "p",
          t: "Après Poincaré et après la naissance de la discipline, quelle est la forme générale de l'épistémologie ? La thèse centrale de Schmid pour cette partie est que l'épistémologie contemporaine a dû **retrouver une distinction des ordres** entre lesquels Poincaré construisait des continuités. Elle forme un type de discours spécifique, une quasi-formation de savoir, dont l'objet est de construire une relation continue et maniable entre philosophie et sciences, et elle ne peut se développer qu'en réintroduisant les distinctions que Poincaré jugeait inutiles.",
        },
        { b: "h", t: "Les trois questions" },
        {
          b: "cartes",
          items: [
            { titre: "1. Les critères de scientificité", t: "Qu'est-ce qui fait qu'une théorie est scientifique ? C'est le problème de la démarcation : vérifiabilité, réfutabilité, confirmation." },
            { titre: "2. La distinction des disciplines et le rapport des faits aux théories", t: "Comment classer les sciences ? Comment le fait scientifique et la théorie se rapportent-ils l'un à l'autre ?" },
            { titre: "3. Les modèles, de façon plus contemporaine", t: "Quels rapports entre modèles et théorie, entre modèles et expérience, et quelle place pour la simulation ?" },
          ],
        },
        {
          b: "ex",
          titre: "Classer des thèmes dans les trois questions",
          t: "« La réfutabilité de Popper » relève de la première question, comme critère de démarcation. « Le holisme de Duhem-Quine » relève de la deuxième : une expérience porte-t-elle sur une hypothèse isolée, ou sur un ensemble de théories et d'auxiliaires ? (Il a aussi une incidence sur la première, puisqu'il fragilise la réfutation.) « Poincaré et la classification des disciplines » relève aussi de la deuxième. « Une simulation numérique du climat » relève de la troisième. Le plus souvent, un texte mêle plusieurs questions.",
        },
        {
          b: "p",
          t: "L'épistémologie n'est pas une simple description des sciences : la description scientifique ne lui suffit pas, et elle avance à son tour des **thèses spécifiquement épistémologiques**. Ce n'est donc ni de l'histoire des sciences ni de la sociologie, qui décrivent ; elle porte des thèses, souvent normatives.",
        },
        { b: "h", t: "Philosophie de la conscience, philosophie du concept" },
        {
          b: "p",
          t: "Schmid distingue deux versions de l'épistémologie, que la tradition française a particulièrement marquées.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Les conditions logico-théoriques de la science", t: "La tradition kantienne de la théorie de la connaissance. En France, elle se prolonge dans une philosophie de la **conscience** (Brunschvicg, et la phénoménologie de Husserl)." },
            { titre: "(b) Les fonctionnements théoriques, le « concept »", t: "Une philosophie du **concept**, par opposition à la conscience : Jean Cavaillès (1903-1944), Albert Lautman (1908-1944), Gaston Bachelard, Georges Canguilhem. Cavaillès, dans *Sur la logique et la théorie de la science* (1947, posthume), affirme que ce n'est pas une philosophie de la conscience mais une philosophie du concept qui peut donner une doctrine de la science. Cavaillès et Lautman ont été fusillés en 1944 pour faits de résistance." },
          ],
        },
        { b: "h", t: "Peut-on tout rassembler sous un même mot ?" },
        {
          b: "p",
          t: "Les écrits dits « épistémologiques » sont très divers. Peut-on les rassembler sous un même concept ? Schmid énumère cinq genres.",
        },
        {
          b: "liste",
          items: [
            "La systématisation de problèmes de l'histoire des sciences.",
            "Les questions de méthode.",
            "La discussion de thèses admises ou controversées.",
            "Une philosophie de type scientifique, comme certaines philosophies analytiques.",
            "La description d'objets technologiques.",
          ],
        },
        {
          b: "p",
          t: "Pour les sens du mot (théorie de la connaissance, philosophie des sciences, étude critique des principes d'une discipline, épistémologie historique), voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». Schmid propose un critère d'unité : **l'unité d'une discipline se juge à sa capacité de rendre compte de sa propre diversité**. Si l'épistémologie est une authentique formation de savoir, elle a un sens et une validité ; sinon, elle n'est qu'un mot d'usage.",
        },
        { b: "h", t: "Philosophes-savants et distinction des ordres" },
        {
          b: "p",
          t: "Le présupposé général de la source est que science et philosophie sont **principiellement différentes**, et que leurs relations sont essentiellement problématiques : le discours épistémologique ne va pas de soi. Les grands philosophes et grands scientifiques de l'époque classique (Descartes, Leibniz, Pascal) ont généralement connu l'une et l'autre sans rien signifier en droit de leur parenté : des intérêts, au sens de Kant, différents peuvent coexister dans un même individu sans se confondre. L'épistémologie naît quand il faut construire des **passages locaux** entre des ordres aussi différents.",
        },
        { b: "h", t: "Une instance qui réduit la multiplicité des philosophies" },
        {
          b: "p",
          t: "Pour Schmid, l'épistémologie tient la place d'une instance qui permet à la philosophie d'avoir quelque rapport aux sciences tout en réduisant la question de la multiplicité des philosophies.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Science et philosophie ne peuvent coexister dans une seule discipline qu'à condition d'annuler la multiplicité des philosophies.",
            "L'épistémologie fait coexister les deux.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** En épistémologie, les « systèmes » sont remplacés par des **oppositions de thèses stratégiques** : continuisme ou discontinuisme de l'histoire des sciences (Duhem, qui voit la science moderne préparée par la physique médiévale ; Koyré, Bachelard, Kuhn, qui insistent sur les ruptures), primat de l'expérience ou de la théorie (empirisme contre rationalisme), spécificité ou non de la vérité scientifique. L'épistémologie est ainsi un « nouveau sens commun » qui remplace la philosophie par des différences entre thèses.",
        },
        { b: "h", t: "Une interface entre deux structures" },
        {
          b: "def",
          titre: "épistémologie comme interface",
          t: "Schmid propose de comprendre l'épistémologie comme un ensemble de **couches de langage** auxquelles peuvent se rapporter aussi bien les énoncés philosophiques que les énoncés scientifiques : une tentative d'**interface**, au sens informatique, c'est-à-dire de couche de traduction ou de modélisation entre deux structures différentes. Elle se tient à l'intersection d'une philosophie de la logique ou du langage et d'une philosophie des sciences.",
        },
        {
          b: "p",
          t: "L'identification de la logique naissante à une discipline formelle détermine la forme des questions épistémologiques. De même que l'universel peut subsumer le particulier, le philosophique, et donc l'épistémologique, pourraient subsumer les sciences. Mais cette subsomption ne va pas de soi si ce sont des structures différentes : l'épistémologie est-elle un **schème**, une schématisation du philosophique dans le scientifique ?",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'épistémologie suppose pouvoir subsumer, c'est-à-dire rendre compte de, toute science.",
            "Pour cela elle est plus proche de la structure formelle et des généralités philosophiques.",
            "Donc elle suppose un recouvrement de concepts scientifiques par des concepts philosophiques.",
          ],
        },
        {
          b: "p",
          t: "**Objection.** Philosophie et science ayant des structures différentes, la subsomption n'est pas automatique : il faut montrer comment des concepts d'un ordre en recouvrent d'un autre.",
        },
        { b: "h", t: "Le recouvrement" },
        {
          b: "def",
          titre: "recouvrement",
          t: "Le **recouvrement** est, chez Schmid, la propriété d'un concept épistémologique de se laisser lire à la fois comme un concept scientifique et comme un concept philosophique, avec la possibilité, **en principe**, de retrouver et d'identifier les deux côtés d'un mixte (le côté scientifique, le côté philosophique). Le mélange n'est donc pas « indécidable » : cette idée transforme le concept kantien d'amphibologie. Il suppose qu'on puisse lire des fragments de science à travers la philosophie, et que les exemples scientifiques soient des preuves presque « naturelles » des thèses épistémologiques (ce qui n'est pas le cas en philosophie).",
        },
        {
          b: "def",
          titre: "amphibologie réglée (chez Schmid)",
          t: "Chez Kant, l'**amphibolie des concepts de la réflexion** (*Critique de la raison pure*, A 260 / B 316) est une confusion à dissiper : Kant y remédie par une **topique transcendantale**, qui assigne à chaque concept son lieu, sensibilité ou entendement. Chez Schmid, l'épistémologie est au contraire une **amphibologie particulière**, qui sous-entend pour fonctionner la **séparation radicale** des ordres du philosophique et du scientifique, sans quoi elle perd sa raison d'être. Pour mélanger deux ordres, il faut d'abord les avoir distingués. L'amphibologie est alors **réglée**, non subie, ce qui la distingue d'une confusion ordinaire.",
        },
        {
          b: "def",
          titre: "intuitivité",
          t: "L'**intuitivité** d'un concept est sa capacité d'être compris comme une unité de sens séparable, qu'on peut saisir dans son caractère local aussi bien que dans sa globalité. La forme-exemple en épistémologie contribue à l'intuitivité des concepts scientifiques. Sans intuitivité des concepts, pas de lecture des sciences par la philosophie ; sans recouvrement, pas d'interprétation philosophique des sciences, ni de constitution d'un discours épistémologique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La philosophie dans l'épistémologie", t: "Elle devient un lieu quasi objectif de discussion, où des thèses remplacent le spéculatif." },
            { titre: "Les sciences dans l'épistémologie", t: "Elles deviennent un plan d'exemplarité." },
            { titre: "Le résultat : le recouvrement", t: "Chacune est appauvrie ou modifiée, mais au bénéfice d'une mise en relation systématique et continue, qu'on peut reproduire en tout point du texte scientifique." },
          ],
        },
        { b: "h", t: "Ce que l'épistémologie appauvrit" },
        {
          b: "p",
          t: "La philosophie, réduite à son minimum spéculatif, est **appauvrie** dans l'épistémologie. Elle y est réduite à la discussion de thèses « objectivées », isolées de l'ensemble théorique où elles ont pris naissance, et surtout du geste philosophique, qui a toujours quelque chose de « transcendantal » (la recherche de conditions de possibilité). Ce que l'épistémologie perd est donc précisément l'intention transcendantale.",
        },
        {
          b: "p",
          t: "Il y a aussi une dissymétrie, que Schmid appelle la « morale » de l'épistémologie : les concepts de l'épistémologie sont censés trouver leur sens par leur rapport effectif aux sciences plutôt qu'à la philosophie, de sorte que l'épistémologue ou le philosophe **doit et peut se mettre à l'école des sciences**. On exige du philosophe qu'il s'informe des sciences ; on exige rarement du savant qu'il apprenne la philosophie.",
        },
        {
          b: "p",
          t: "Voilà pourquoi la position largement continuiste de Poincaré n'a pu devenir un point d'équilibre pour l'épistémologie : il pense et se pose à une double charnière (philosophie des sciences et épistémologie, physique classique et moderne), et son continuisme brouille la distinction des ordres dont l'épistémologie a besoin.",
        },
        { b: "h", t: "Le dilemme de l'épistémologie autonome" },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'on rapporte les résultats de l'épistémologie aux ordres distincts auxquels elle se rapporte de droit, elle produit des **instruments différenciés**, utilisables au cas par cas.",
            "Si l'on en fait une instance autonome, **toutes les illusions et idéologies totalisatrices** sont permises.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Il faut maintenir la première branche : l'épistémologie ne doit être ni une **morale** pour la philosophie, ni un **manque de pensée** pour les sciences. Elle est un instrument entre deux ordres, non un tribunal au-dessus d'eux. (Le chapitre voisin pose la même idée sous la forme d'une critique de l'illusion d'un tribunal neutre de la connaissance.)",
        },
        {
          b: "retenir",
          t: [
            "Trois questions : critères de scientificité, distinction des disciplines et rapport fait/théorie, modèles et simulation.",
            "Deux versions de l'épistémologie : conditions logico-théoriques (philosophie de la conscience) ou fonctionnements du concept (Cavaillès, Lautman, Bachelard, Canguilhem).",
            "L'épistémologie est une amphibologie réglée : le recouvrement permet de retrouver, en principe, les deux côtés d'un mixte ; pour mélanger deux ordres, il faut les avoir distingués.",
            "Dilemme : épistémologie rapportée aux ordres, donc instruments locaux ; ou instance autonome, donc illusions totalisatrices.",
          ],
        },
      ],
    },
    {
      id: "definitions",
      titre: "Deux définitions minimales : science et philosophie",
      blocs: [
        {
          b: "p",
          t: "Pour penser leurs rapports sans les confondre, Schmid pose deux **caractérisations minimales**. Ce sont des fils conducteurs, sans valeur de description empirique de ce que les savants ou les philosophes font effectivement ; elles sont **stipulatives** (propres à l'auteure), et leur seule force est d'exclure, au moins en droit, tout mélange des deux ordres.",
        },
        {
          b: "def",
          titre: "science (caractérisation minimale)",
          t: "Toute **connaissance du réel par le moyen de représentations** (concept et nombre), de telle sorte qu'il n'y ait jamais de mélange ou de synthèse entre ces représentations et leur objet, malgré le caractère intentionnel de la connaissance comme connaissance de l'objet.",
        },
        {
          b: "def",
          titre: "philosophie (caractérisation minimale)",
          t: "Toute **description et transformation du réel** de façon à établir une synthèse ou une coappartenance entre la pensée et le réel, et à instaurer une **hiérarchie** dans ce dernier (une ontologie).",
        },
        {
          b: "p",
          t: "La différence tient donc à deux traits : la science **sépare** le représentant et le représenté ; la philosophie cherche leur **coappartenance** et classe le réel en degrés. D'où une conséquence pour le progrès : chaque « acquis » de la science modifie ses concepts, donc la connaissance, non le réel lui-même. Cela rejoint une intuition du réalisme scientifique (la science vise un réel indépendant, voir « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants », section sur le réalisme et l'instrumentalisme), dont Schmid ne retient que ceci : il n'y a pas de mélange entre représentation et objet.",
        },
        {
          b: "p",
          t: "Ce non-mélange explique pourquoi l'on attribue traditionnellement à la science une certaine obscurité dans son rapport au réel, et pourquoi on lui dénie la pensée au profit de la philosophie. On pense à la formule de Heidegger « la science ne pense pas » (cours *Qu'appelle-t-on penser ?*, 1951-1952), que la source ne cite pas.",
        },
        { b: "h", t: "Une sanction par l'expérience ?" },
        {
          b: "p",
          t: "Schmid ajoute, en s'appuyant sur la pratique des physiciens, que tout mélange ou échange entre concepts et réel dans une théorie qui se veut scientifique conduit toujours à des erreurs dans les prédictions.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si l'on confond concept et réel dans une théorie, ses prédictions seront fausses.",
            "Donc le critère de non-mélange est sanctionné par l'expérience.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La caractérisation minimale de la science est empiriquement fondée. Il faut lire cet argument avec prudence : la source n'en donne pas d'illustration précise, et sa force dépend de ce qu'on appelle « confondre ». Un exemple, inventé pour la leçon : traiter un gaz réel comme un gaz parfait, c'est prendre le concept (un gaz fait de points sans volume ni attraction) pour le réel ; la loi qui en découle échoue près de la liquéfaction, et l'échec est l'effet de la confusion. L'argument reste cependant partiel : une prédiction fausse peut avoir bien d'autres causes.",
        },
        { b: "h", t: "Même Poincaré distingue le fait et l'hypothèse" },
        {
          b: "p",
          t: "Même Poincaré, qui cherche surtout les continuités, maintient une distinction de principe entre le **fait** et l'**hypothèse** : un fait est constaté (il est singulier), toute généralisation, toute extrapolation est une hypothèse (voir la classification des hypothèses, section « Poincaré : faits, conventions et hypothèses »). Que « tous les corps pesants tombent » soit une généralisation fait d'elle une hypothèse, non une donnée. Le mélange des ordres peut donc avoir lieu, mais pas dans la structure scientifique : il a lieu dans un autre type de structure, justement la philosophie. (Le problème de la justification d'une généralisation est étudié dans « Induction, abduction, confirmation et probabilité », section sur Hume.)",
        },
        { b: "h", t: "Des critères justes mais trop particuliers" },
        {
          b: "p",
          t: "La recherche de critères de scientificité est **aporétique** : on part souvent d'une caractérisation juste de la science, mais trop particulière, parce que liée à telle théorie locale (la physique classique, par exemple). La mise en perspective historique du concept classique de science sert alors à situer les objets de l'épistémologie. C'est l'objet de la section suivante.",
        },
        {
          b: "rem",
          titre: "Ce que la distinction apporte à la théologie islamique",
          t: "Ces définitions posent la question des rapports entre raison et révélation, que l'apologétique exploite. Dans la tradition islamique, la question classique est celle des rapports de l'**intellect** (*ʿaql*) et de la **transmission** (*naql*) comme sources de la connaissance (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). Al-Ghazālī (m. 1111), dans le *Tahāfut al-falāsifa*, reproche aux falāsifa de prétendre à la rigueur démonstrative en métaphysique, alors que seules, selon lui, la logique et les mathématiques l'atteignent. Kant, par une autre voie, sépare l'usage constructif (mathématiques) et l'usage discursif de la raison, et limite le savoir spéculatif pour faire place à la foi (*Critique de la raison pure*, préface de la seconde édition, B XXX). Il ne s'agit pas de la même position : Ghazālī défend la révélation contre une métaphysique qui se dit démonstrative, Kant borne la raison pour laisser un espace à la foi morale. Mais, dans les deux cas, distinguer les ordres de connaissance est la condition pour ne pas leur demander ce qu'ils ne peuvent pas donner. Le lecteur honnête gardera l'objection : si la science sépare le représentant et le représenté, et si la philosophie vise leur coappartenance, la théologie, qui prétend les deux (démontrer et recevoir), a besoin de dire dans quel ordre elle parle.",
        },
        {
          b: "retenir",
          t: [
            "Science : connaissance du réel par représentations (concept, nombre), sans mélange ni synthèse du représentant et de l'objet.",
            "Philosophie : description et transformation du réel visant la coappartenance pensée-réel et une hiérarchie dans le réel.",
            "Ces définitions sont stipulatives, non descriptives ; le progrès scientifique modifie la connaissance, non le réel.",
            "Même Poincaré distingue le fait constaté de l'hypothèse (toute généralisation).",
          ],
        },
      ],
    },
    {
      id: "science-classique",
      titre: "Le concept classique de science",
      blocs: [
        {
          b: "p",
          t: "Quand on demande à un épistémologue ce qu'est une science, il décrit presque toujours le même objet : une théorie formée comme la mécanique de Newton. Schmid l'appelle le **concept classique de science**, et soutient qu'il organise la diversité des objets de l'épistémologie comme un principe d'unité.",
        },
        {
          b: "def",
          titre: "concept classique de science",
          t: "Toute **structure théorique** comprenant des hypothèses (axiomes, principes), des règles de déduction, des théorèmes et des lois, des concepts indéfinissables, des définitions, et des propositions particulières susceptibles de donner lieu à une expérimentation.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Des **concepts primitifs**, qu'on ne définit pas.",
            "Des **définitions**, qui introduisent les autres concepts à partir des primitifs.",
            "Des **axiomes et principes**, qu'on pose sans démonstration.",
            "Des **règles de déduction**.",
            "Des **théorèmes et des lois**, qu'on en tire.",
            "Des **propositions particulières**, contrôlables par l'expérience.",
          ],
        },
        {
          b: "ex",
          titre: "La mécanique de Newton",
          t: "Concepts primitifs : point matériel, masse, force, temps. Principes : les trois lois du mouvement (*Principia*, 1687). Règles de déduction : la logique et le calcul infinitésimal. Théorèmes : la conservation de la quantité de mouvement, les lois de Kepler comme conséquences de la gravitation. Propositions particulières contrôlables : la période d'un pendule de longueur donnée, la position de Neptune à une date donnée.",
        },
        { b: "h", t: "Valide ou vraie : deux questions distinctes" },
        {
          b: "p",
          t: "Dans une telle structure, on peut **déduire** et **démontrer**, mais non *affirmer la vérité* des propositions : celle-ci dépend de l'expérimentation et de la construction de modèles. On peut seulement dire que, si l'on a correctement déduit d'autres propositions à partir de propositions supposées vraies, celles-ci pourront être supposées vraies : c'est ce qu'enseigne la déduction. Le rapport est exposé en logique (voir « Les systèmes axiomatiques » et « Conséquence et équivalence » dans la logique « Logique propositionnelle », et « Théories et modèles » dans la logique « Logique des prédicats »). Ce que la lecture épistémologique ajoute est que la **vérité des axiomes** d'une théorie physique n'est pas l'affaire de la logique.",
        },
        {
          b: "argument",
          premisses: ["p", "p → q"],
          conclusion: "q",
          legende: "Valide. $p$ : les axiomes sont vrais ; $q$ : le théorème est vrai ; $p → q$ : le théorème se déduit des axiomes. Si les prémisses sont vraies, la conclusion l'est ; mais la logique ne dit pas que $p$ est vrai. La réciproque (de $q$, conclure $p$) est le sophisme de l'affirmation du conséquent, déjà rencontré.",
        },
        {
          b: "ex",
          titre: "Le modèle des forces centrales",
          t: "Dans le modèle classique de la gravitation, des **masses ponctuelles** s'attirent selon la droite qui les joint. Que les théorèmes qu'on en déduit soient exacts est une affaire de déduction ; que les corps réels se comportent à peu près ainsi est une affaire d'expérience et de construction de modèles. D'où la distinction entre **validité logique** et **vérité empirique** : une déduction peut être impeccable à partir d'axiomes que la nature contredit.",
        },
        { b: "h", t: "Logique et empirique, théorie et modèle" },
        {
          b: "p",
          t: "Une distinction constante de l'épistémologie sépare ce qui relève de la **structure logique** et ce qui relève de l'**empirique**. Elle la distingue des plus anciens empirismes. Chez Poincaré, elle prend la forme classique de l'opposition de l'**esprit** et de l'**expérience** ; chez Einstein, des termes analogues ; chez Russell, des descriptions de ce type. La logique, par sa distinction entre **théorie** et **modèle**, conforte cette description de la théorie scientifique : une théorie est un ensemble de phrases, un modèle une structure qui la satisfait (voir « Théories et modèles »). Cela renforce l'image de la théorie comme **système déductif**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Analytique / synthétique", t: "Les vérités qui tiennent aux définitions et à la logique, et celles qui ajoutent quelque chose (voir « Les sources du savoir : perception, raison, a priori et innéité »)." },
            { titre: "Formel / factuel", t: "Ce qui tient à la forme des énoncés, et ce qui tient aux faits : l'opposition des positivistes logiques." },
            { titre: "Esprit / expérience", t: "L'opposition de Poincaré : ce que l'esprit construit, ce que l'expérience impose." },
          ],
        },
        { b: "h", t: "Un concept daté, qui exclut la conception" },
        {
          b: "p",
          t: "Cette description de la science **ne va pas de soi**. Elle correspond à un état historique où les domaines apparaissaient comme les corrélats des diverses théories scientifiques ; rien ne dit a priori que toute démarche scientifique corresponde à cet état. Cette image de la science a aussi éliminé du champ scientifique tout ce qui relève de la **conception** : elle explique pourquoi l'épistémologie s'est consacrée plus tard au phénomène technologique plus qu'aux sciences de l'ingénieur (Lemoigne et Vérin, « Sur le processus d'autonomisation des sciences du génie », 1984). Les « sciences de la conception » (*design sciences*) s'opposent aux sciences d'analyse ; Herbert Simon en donne la clef dans *Les Sciences de l'artificiel* (1969), que la source ne cite pas mais qui est pertinente. Le détail est traité dans « Modèles, technologie, sciences de l'ingénieur et objectivité ».",
        },
        { b: "h", t: "Domaine et réseau" },
        {
          b: "def",
          titre: "domaine (d'une théorie)",
          t: "Dans la conception de l'épistémologie héritée de ses origines « mécaniques », à une théorie correspond un **domaine** d'expérimentation, dont les limites sont déterminées par les principes mêmes de la théorie : l'ensemble des phénomènes pour lesquels ses principes valent. La mécanique newtonienne vaut ainsi pour les vitesses faibles devant celle de la lumière et pour les objets grands devant les atomes.",
        },
        {
          b: "def",
          titre: "réseau (en technologie)",
          t: "Le **réseau** est l'idée correspondante pour la technologie : un ensemble **hétérogène** d'éléments articulés (par exemple un réseau électrique : centrales, lignes, transformateurs, normes, usagers), qu'aucun domaine de théorie ne délimite d'avance.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Domaine", t: "Idée régulatrice des sciences : l'ensemble des phénomènes où valent les principes d'une théorie. Il indique la syntaxe générale de l'organisation du corrélat empirique des concepts." },
            { titre: "Réseau", t: "Idée régulatrice de la technologie : un ensemble hétérogène d'éléments articulés, dont l'effectivité et la réalisabilité sont les conditions de la construction." },
          ],
        },
        {
          b: "p",
          t: "Ce sont des **idées régulatrices** au sens de Kant (guides de la recherche), non des concepts de langage.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si science et technologie ont une détermination commune, elles relèvent de la même discipline.",
            "La technologie renverse et intensifie le concept classique de science : le côté expérimental y détermine les limites du côté théorique ; l'effectivité et la possibilité de réalisation y sont conditions de la construction et de l'invention théoriques.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La philosophie de la technologie relève de l'épistémologie (l'argument est développé dans *L'Âge de l'épistémologie*). Le **silence** de l'épistémologie classique sur les sciences de l'ingénieur s'explique par ce renversement : un concept de science où la théorie fixe le domaine ne sait pas penser des sciences où c'est la réalisation qui fixe la théorie.",
        },
        { b: "h", t: "Des sciences qui modélisent" },
        {
          b: "p",
          t: "La caractérisation minimale de la science à l'origine de l'épistémologie est un « ensemble complexe » plus que minimal : juste, mais particulier. Elle explique la difficulté de reconnaître les critères d'une science dans les sciences actuelles, qui procèdent beaucoup par **modélisation** (climat, économie, biologie des systèmes). Ces sciences ne se laissent pas décrire comme des systèmes hypothético-déductifs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Vers 1900 : les grandes formations théoriques", t: "Relativité, mécanique quantique, thermodynamique : des théories au sens classique." },
            { titre: "Vers 1950 : la technologie, la grande science, les modèles", t: "Physique des particules, ingénierie, simulation : des sciences où la réalisation et le modèle comptent autant que la théorie." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Concept classique de science : concepts primitifs, définitions, axiomes, règles de déduction, théorèmes et lois, propositions particulières contrôlables.",
            "Validité logique et vérité empirique sont distinctes : la logique ne dit pas que les axiomes d'une théorie physique sont vrais.",
            "Le concept est historiquement daté ; il exclut la conception, d'où le silence de l'épistémologie classique sur les sciences de l'ingénieur.",
            "Domaine (sciences) et réseau (technologie) sont deux idées régulatrices ; les sciences qui modélisent échappent au schéma hypothético-déductif.",
          ],
        },
      ],
    },
    {
      id: "lois-criteres",
      titre: "Lois, généralisations et critères de scientificité",
      blocs: [
        {
          b: "p",
          t: "Dans le concept classique de science, les **lois** occupent une place centrale. Mais qu'est-ce qui distingue une loi d'une simple généralisation ? La question est posée par Russell, et sa réponse est le premier critère de scientificité de Schmid.",
        },
        { b: "h", t: "Une loi n'est pas une généralisation" },
        {
          b: "ex",
          titre: "Les ballons et les papillons (Russell)",
          t: "Celui qui dit « les corps privés de support tombent » n'a fait que **généraliser**, et l'on lui opposera les ballons, les papillons, les aéroplanes. Celui qui connaît la théorie de la chute des corps sait **pourquoi** certains corps exceptionnels se maintiennent sans tomber (résistance de l'air, poussée d'Archimède, portance). L'exemple est de Russell (*The Scientific Outlook*, 1931 ; traduction française de S. Jankélévitch, 1947).",
        },
        {
          b: "p",
          t: "Conclusion : une loi scientifique est insérée dans une **théorie** qui explique ses exceptions apparentes ; la simple répétition d'une constatation ne fait pas une loi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La **répétition** : la constatation se répète dans un grand nombre de cas.",
            "La **cohérence** avec les hypothèses les plus générales de la théorie scientifique, qui sert d'arrière-plan.",
          ],
        },
        {
          b: "p",
          t: "Il est classiquement admis que la répétition d'une constatation ne donne pas lieu à une loi, ou n'y suffit pas : il faut aussi la seconde condition, qui **élimine beaucoup de généralisations possibles**. « Tous les cygnes sont blancs » est une généralisation répétée mais qui ne se déduit d'aucune théorie ; « tous les corps pesants tombent vers le sol, sauf entrave » se rattache à la théorie de la gravitation. Le cygne noir d'Australie réfute la première sans ébranler aucune théorie ; les ballons, eux, ne réfutent pas la seconde, puisque la théorie explique pourquoi ils ne tombent pas.",
        },
        { b: "h", t: "La loi comme conditionnel pris en bloc" },
        {
          b: "def",
          titre: "premier critère : le conditionnel pris en bloc",
          t: "Pour avoir une loi, il ne suffit pas de penser que l'on a *B* dans les cas où l'on aurait *A* ; il faut que l'opération « *A* → *B* » soit **supposée vraie**, ce qui n'est pas la même chose. Une loi n'est pas le constat d'une série d'instances où *A* et *B* se rencontrent : c'est un énoncé conditionnel qu'on traite comme **un tout indissociable** (Russell, *Signification et vérité*, 1940). Ce critère porte sur la **forme** de l'énoncé de loi, non sur une condition empirique.",
        },
        {
          b: "p",
          t: "Le critère a une conséquence logique : l'implication matérielle est **vraie quand l'antécédent est faux**. Une loi vaut donc aussi pour des cas non réalisés, et la vérité de la loi ne dépend pas de la réalisation empirique de ses antécédents.",
        },
        {
          b: "argument",
          premisses: ["¬p"],
          conclusion: "p → q",
          legende: "Valide. $p$ : l'antécédent *A* se réalise ; $q$ : le conséquent *B* se réalise. Si *A* n'a pas lieu, « si *A* alors *B* » est vrai : c'est la vacuité de l'implication matérielle. Elle explique que la loi vaille pour des cas non réalisés, mais aussi ses pièges : voir le chapitre « Les connecteurs, un par un » de la logique « Logique propositionnelle » (section « L'implication matérielle et ses pièges »).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le conditionnel « *A* → *B* » reste vrai quand *A* est faux.",
            "Donc la vérité d'une loi ne dépend pas de la réalisation empirique de ses antécédents.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La forme de la loi n'est pas déterminée par des conditions empiriques, et une loi vaut aussi pour des cas non réalisés. Ce critère est élémentaire et fondamental : il rend compte aussi bien des sciences analytiques que des sciences de la conception, et il suffit pour que concepts et réel ne soient pas confondus. Il ne dépend d'aucune condition empirique.",
        },
        {
          b: "piege",
          titre: "La vacuité a ses limites",
          t: "Une implication matérielle vraie parce que l'antécédent est faux ne donne pas de loi : « si cet objet est un corbeau, il est noir » est vraie de tout objet qui n'est pas un corbeau, ce qui fait confirmer « tous les corbeaux sont noirs » par une chaussure blanche (paradoxe des corbeaux de Hempel, 1945, étudié dans « Induction, abduction, confirmation et probabilité »). Et une loi ne dit pas seulement ce qui est : elle soutient des **contrefactuels** (« si ce corps était lâché, il tomberait »). Pourquoi ni l'implication matérielle ni l'implication stricte ne suffisent est exposé dans « Indicatifs et contrefactuels » (logique « Logique conditionnelle »). Schmid garde de Russell le point de départ : la loi est un tout, non une série de cas.",
        },
        { b: "h", t: "Vérification et réfutation" },
        {
          b: "p",
          t: "Le critère de la **vérification** (Cercle de Vienne) ou de la **réfutabilité** (Popper) d'une théorie est apparu comme fondamental. Il va tellement de soi qu'il est apparu naturellement comme *le* critère de scientificité, avant même le critère précédent (le conditionnel en bloc). Vérifiabilité : un énoncé est scientifique si l'expérience peut le confirmer. Réfutabilité (Popper, *La Logique de la découverte scientifique*, 1934) : une théorie est scientifique si elle exclut des événements observables possibles. Les deux critères et leur forme logique (le *modus tollens*, valide, contre l'affirmation du conséquent, invalide) sont étudiés dans « Réfutabilité, démarcation et critique de la falsification ».",
        },
        { b: "h", t: "Le holisme de Poincaré et de Duhem" },
        {
          b: "p",
          t: "Chez Poincaré, la notion d'**hypothèse** fonctionne comme une régulation de la théorie scientifique, qui n'est pas une simple classification de faits à la façon d'une construction de briques. Mais, pour cette raison, on ne peut vérifier complètement une hypothèse : elle est toujours en relation avec d'autres hypothèses avec lesquelles elle fait système.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une hypothèse ne se teste jamais seule.",
            "Pour son montage, elle suppose de nombreuses autres hypothèses (théorie des instruments, hypothèses auxiliaires).",
            "Si l'expérience contredit la prédiction, on ne sait pas laquelle des hypothèses est fausse.",
          ],
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "¬r"],
          conclusion: "¬p ∨ ¬q",
          legende: "Valide. $p$ : l'hypothèse testée ; $q$ : l'hypothèse auxiliaire ; $r$ : la prédiction. La prédiction échoue : l'une au moins des deux hypothèses est fausse, sans qu'on sache laquelle. Il n'y a pas d'expérience cruciale qui isole une hypothèse ; la réfutation vise un ensemble.",
        },
        {
          b: "histoire",
          titre: "Duhem, puis Quine",
          t: "Cette impossibilité d'isoler une hypothèse est la thèse de Duhem-Quine, dont les deux versions (limitée à la physique chez Duhem, étendue à tout le savoir chez Quine) et la sous-détermination qui en résulte sont exposées dans « Réfutabilité, démarcation et critique de la falsification », section « Duhem-Quine : holisme et sous-détermination ». Retiens seulement ici la conséquence pour le critère de scientificité : aucun test ne désigne à lui seul l'hypothèse fautive.",
        },
        { b: "h", t: "Sans critère, un simple accord social ?" },
        {
          b: "p",
          t: "Si aucun critère de vérification ou de réfutation n'est définitif (à cause du holisme), que reste-t-il pour distinguer la science ? La réponse tentante, que Schmid refuse, est l'**accord de la communauté**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Aucun critère de vérification ou de réfutation n'est définitif.",
            "Si aucun critère logique ne tient, ce qui reste est l'accord de la communauté.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion (refusée par Schmid).** La science est un accord social. Sa réponse : l'accord est une **condition possible de l'avènement** de la science, non une **définition** de la science. Le critère minimal (le conditionnel en bloc, le non-mélange du concept et du réel) subsiste.",
        },
        {
          b: "histoire",
          titre: "Galilée et la discussion libre",
          t: "La discussion libre de thèses a pu être fondamentale pour l'avènement de la science moderne. Dans le *Dialogue sur les deux grands systèmes du monde* (1632) puis les *Discours concernant deux sciences nouvelles* (1638), Galilée met en scène Salviati, Sagredo et Simplicio : le dialogue confronte des thèses et des arguments. Isabelle Stengers (*L'Invention des sciences modernes*, La Découverte, 1993) insiste sur le rôle de l'événement. Mais, dit Schmid, on n'identifie la science ni avec cette discussion ni avec l'accord final de la communauté.",
        },
        {
          b: "p",
          t: "Les sociologies de la science sont, dans cette lecture, la **conséquence** de cette première détermination et de son insuffisance, non le résultat d'une thèse vraiment nouvelle : faute de retrouver la science classique dans la science actuelle, on n'a pour critère que l'accord des communautés, le fonctionnement institutionnel et hiérarchique de la science : un appauvrissement de la première description épistémologique, enrichie des méthodes et du savoir de la sociologie.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le critère classique (théorie à domaine) ne s'applique plus aux sciences actuelles.",
            "Sans critère épistémologique, il ne reste que des critères sociaux (accord, institution).",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La sociologie des sciences (Merton, le programme fort de David Bloor, Bruno Latour) est une conséquence de l'échec du critère classique. La thèse est discutable : on peut soutenir que la sociologie des sciences s'appuie sur ses propres arguments, non seulement sur une déficience de l'épistémologie. Elle est étudiée dans « Les sciences sociales sont-elles des sciences ? Scientificité, objectivité et société ».",
        },
        {
          b: "retenir",
          t: [
            "Une loi n'est pas une généralisation : elle s'insère dans une théorie qui explique ses exceptions apparentes (Russell, ballons et aéroplanes) ; deux conditions : répétition et cohérence avec la théorie.",
            "Premier critère : le conditionnel « A → B » pris en bloc, supposé vrai ; sa vérité ne dépend pas de la réalisation des antécédents ; ses limites : le paradoxe des corbeaux et les contrefactuels.",
            "Poincaré et Duhem : une hypothèse ne se teste jamais seule ; une expérience contraire montre qu'un élément de l'ensemble est faux, sans dire lequel.",
            "Si aucun critère n'est définitif, l'accord de la communauté n'est qu'une condition de l'avènement de la science, non sa définition.",
          ],
        },
      ],
    },
    {
      id: "couple",
      titre: "Théorie et expérience : un couple de contraires ?",
      blocs: [
        {
          b: "p",
          t: "La tradition épistémologique s'est constituée en insistant à la fois sur la **coappartenance** du fait scientifique et de la théorie, et sur leur **différence de nature**, dans des proportions et des formes différentes. Ces deux affirmations ne se contredisent pas nécessairement, car elles peuvent être pertinentes à des niveaux très différents.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Coappartenance : le fait est chargé de théorie", t: "Observer, c'est déjà interpréter : le vocabulaire, les instruments, les attentes d'un chercheur viennent d'une théorie (Hanson, 1958 ; Popper ; Kuhn). Voir « Faillibilisme et histoire des réfutations », section « Observation, perception et théorie : pas de preuve empirique pure »." },
            { titre: "Différence de nature : le fait n'est pas la théorie", t: "Un fait peut contredire une théorie, ce qui suppose qu'il ne se réduise pas à elle. Sans cette distinction, l'expérience ne contrôlerait plus rien." },
          ],
        },
        {
          b: "p",
          t: "Dire qu'un fait est « chargé de théorie » ne contredit donc pas qu'il diffère de la théorie : le premier énoncé porte sur la **genèse** et le langage de l'observation, le second sur sa **fonction** dans le contrôle des théories. Ce sont deux niveaux d'analyse.",
        },
        { b: "h", t: "Un couple de contraires" },
        {
          b: "p",
          t: "Théorie et expérience fonctionnent comme un **couple de contraires**. Dans presque tous les travaux épistémologiques, ce couple porte une interprétation philosophique implicite, une synthèse de type coappartenance des contraires, dans la mesure où ils laissent voir un **primat** soit de l'expérience, soit de la théorie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Théorie / expérience", t: "Le couple de l'épistémologie." },
            { titre: "Esprit / expérience", t: "Le couple de Poincaré." },
            { titre: "Forme / contenu", t: "Le couple du formalisme." },
            { titre: "A priori / a posteriori", t: "Le couple de Kant." },
            { titre: "Rationalisme / empirisme", t: "Le couple des écoles." },
          ],
        },
        {
          b: "p",
          t: "Schmid soutient qu'on n'est pas **obligé** de les poser comme opposés. Il existe des cas presque purs de théorie ou d'expérience, et aussi tous les mélanges complexes. Il y a de plus peut-être un **usage technique** des propositions théoriques en vue des montages expérimentaux (on calcule un appareil avec la théorie qu'il va servir à tester ou à appliquer) : un usage instrumental de la théorie, distinct de son usage explicatif. Il est inutile de hiérarchiser ces cas de figure, sauf pour argumenter une thèse philosophique.",
        },
        {
          b: "p",
          t: "L'opposition de la théorie et de l'expérience, en vue de la discussion de thèses philosophiques, a fait apparaître comme principal, puis comme essentiel, le critère de vérification ou de réfutabilité. Que l'on puisse, au moins **partiellement**, vérifier une hypothèse, ou réfuter certaines de ses conséquences, n'est pas un fait anodin ; mais c'est un **fait**, non une définition de la science, et cette caractéristique doit être discutée dans les limites du premier critère (le conditionnel en bloc).",
        },
        {
          b: "rem",
          titre: "Au-delà de la dualité",
          t: "Expliciter le premier critère revient à différencier de façon plus riche les **ingrédients** de la science, qui ne trouvent plus immédiatement leur corrélat dans l'expérimentation. Le problème de l'objectivité de la science ne se jouera plus seulement dans ce rapport de dualité. Ses conditions sont examinées dans « Modèles, technologie, sciences de l'ingénieur et objectivité ».",
        },
        {
          b: "retenir",
          t: [
            "Coappartenance (le fait est chargé de théorie) et différence de nature (le fait n'est pas la théorie) sont compatibles : deux niveaux d'analyse.",
            "Théorie et expérience forment un couple de contraires, interprété souvent comme coappartenance des contraires avec primat de l'un ou de l'autre ; on n'est pas obligé de les opposer.",
            "La vérifiabilité partielle est un fait, non un critère de définition de la science ; l'usage instrumental de la théorie diffère de son usage explicatif.",
          ],
        },
      ],
    },
    {
      id: "husserl",
      titre: "Husserl : crise des sciences et origine de la géométrie",
      blocs: [
        {
          b: "p",
          t: "Le chapitre se clôt sur une autre manière de poser le rapport de la science et de la philosophie : celle d'Edmund Husserl (1859-1938), à partir de deux textes de la fin de sa vie, lus par Hervé Barreau (*Épistémologie et phénoménologie de la vie*). Le monde de la vie (*Lebenswelt*) et l'épochè sont présentés dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » ; la place de la phénoménologie dans la réponse à la crise du positivisme, dans « Qu'est-ce que l'épistémologie ? Définitions, histoire et grands courants ». On étudie ici la crise et l'origine.",
        },
        { b: "h", t: "La crise : une crise du sens, non des résultats" },
        {
          b: "histoire",
          titre: "La Krisis (1936)",
          t: "Husserl publie en 1936 dans la revue *Philosophia* (Belgrade) les deux premières parties de *Die Krisis der europäischen Wissenschaften und die transzendentale Phänomenologie* (« La crise des sciences européennes et la phénoménologie transcendantale »). L'ouvrage est resté inachevé ; l'édition complète paraît en 1954 (*Husserliana* VI), la traduction française de Gérard Granel en 1976.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La crise est celle du **sens** des sciences pour la vie humaine.",
            "Elle vient d'un **positivisme** qui réduit la science à ses faits et à sa technique.",
            "Elle nourrit l'**irrationalisme**.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** La crise ne réside pas dans les sciences, mais dans l'idée qu'on s'en fait et dans le rôle qu'on leur assigne. La science s'est dévalorisée en se liant au positivisme et en rompant avec la philosophie, dont la métaphysique est le cœur. Barreau prête à Husserl une réponse anticipée à Quine : le néo-positivisme, ébranlé dans ses bases empiristes, tombe dans le **physicalisme** (la définition en termes physiques de toute faculté mentale), d'où les interrogations et les rejets de la science.",
        },
        { b: "h", t: "L'origine de la géométrie" },
        {
          b: "histoire",
          titre: "Un texte de 1936, publié en 1939",
          t: "*L'Origine de la géométrie* date de la même époque que la *Krisis* (1936) et a été publiée en 1939. Jacques Derrida en a donné la traduction et une longue introduction (PUF, 1962), son premier ouvrage publié. Le texte cherche à dégager l'objet de la science mathématique de la nature, c'est-à-dire de l'expérience sensible.",
        },
        {
          b: "p",
          t: "Première objection : pourquoi chercher l'origine jusqu'à un « Thalès de la géométrie » introuvable ? Husserl répond que ce n'est pas un individu qu'il cherche. Il remet en question le **dogme de la cassure principielle** entre l'élucidation épistémologique et l'explicitation historique ou psychologique, entre l'**origine épistémologique** et l'**origine génétique**.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On tient pour acquise la coupure entre l'analyse épistémologique de la géométrie (sa validité) et son histoire (sa genèse).",
            "Ce dogme est faux.",
            "Comprendre une œuvre de culture, c'est être déjà conscient de son historicité, même implicitement.",
          ],
        },
        {
          b: "p",
          t: "**Contre-position.** La distinction entre **contexte de découverte** et **contexte de justification** (Reichenbach, *Experience and Prediction*, 1938) maintient au contraire la coupure : la genèse d'une idée relève de la psychologie ou de l'histoire, sa justification de la logique (voir « Réfutabilité, démarcation et critique de la falsification », section « Découverte et justification »). L'objection est sérieuse : la **faute génétique** consiste à juger de la validité d'une idée par son origine. Husserl ne la commet pas : il ne retombe pas dans le psychologisme qu'il a combattu dans ses *Recherches logiques* (1900-1901). L'historicité dont il parle est celle du **sens**, non celle des causes psychologiques.",
        },
        { b: "h", t: "Comprendre, c'est refaire : sédimentation et réactivation" },
        {
          b: "p",
          t: "Le savoir de la culture n'est ni une causalité extérieure enchaînant des formes historiques, ni un savoir par induction. Comprendre la géométrie, c'est en être conscient de façon implicite comme d'une **historicité** : le problème de l'explicitation historique authentique coïncide, dans les sciences, avec celui de la fondation ou de l'élucidation épistémologique.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une œuvre de culture est **tradition et transmission**.",
            "La saisir, c'est ressaisir son geste créateur.",
            "La répétition de ce geste en préserve le sens.",
          ],
        },
        {
          b: "p",
          t: "**Conclusion.** Comprendre, c'est refaire. Le **danger** vient des utilisations ultérieures qui aliènent le sens : c'est la **sédimentation**, où l'on utilise la géométrie, comme tout savoir transmis, sans refaire ses preuves ni retrouver ce pour quoi elle a été faite. Le remède est la **réactivation** : retrouver, en le refaisant, le geste originaire. (Rapprochement du rédacteur, non de Barreau : c'est, sur un autre plan, le souci de Poincaré contre une logique qui perdrait le sens de ce qu'elle formalise.)",
        },
        { b: "h", t: "Historisme et question en retour" },
        {
          b: "def",
          titre: "historicisme (ou historisme)",
          t: "L'**historicisme** est la thèse que toute valeur ou toute connaissance est relative à son époque ou à sa culture (Dilthey, Troeltsch). Husserl le critique dans « La philosophie comme science rigoureuse » (*Logos*, 1911) comme une forme de relativisme, mais il retient une **historicité transcendantale**. Il s'autorise de cette historicité pour négliger les spécificités historiques décrites par la science historique, qu'il rapporte au monde de la vie, et il refuse le dogme d'une causalité extérieure expliquant la succession des étapes de la science. Tout fait de culture est « historique » en un sens nouveau : l'expression momentanée d'une tradition qui est transmission.",
        },
        {
          b: "def",
          titre: "question en retour (Rückfrage)",
          t: "La **genèse** est ici **explicitation** plutôt qu'explication : le passage de l'implicite à l'explicite. Elle répond à une **question en retour** (*Rückfrage*) : remonter d'un produit culturel (la géométrie telle qu'on la pratique) aux sources de son sens (les opérations originaires qui l'ont instituée).",
        },
        {
          b: "retenir",
          t: [
            "Krisis (1936) : la crise est celle du sens des sciences pour la vie, née d'un positivisme qui réduit la science à ses faits et à sa technique ; elle nourrit l'irrationalisme.",
            "*L'Origine de la géométrie* : Husserl refuse la coupure entre l'origine épistémologique et l'origine génétique ; Reichenbach (1938) la maintient avec la distinction découverte/justification.",
            "Comprendre une œuvre de culture, c'est refaire son geste créateur ; le danger est la sédimentation, le remède la réactivation.",
            "Historicisme critiqué, historicité transcendantale retenue ; la question en retour (Rückfrage) remonte du produit culturel aux sources du sens.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["choix"], type: "vraifaux",
      affirmation: "Le point de départ de Schmid est un mémoire de lycée de 1968 qui comparait Descartes et Leibniz sur la notion et les critères du vrai.",
      juste: true,
      pourquoi: "C'est le « problème directeur » de la source : deux philosophies rivales, chacune prétendant à la vérité définitive, posent la question de l'objectivité des décisions philosophiques.",
    },
    {
      id: "e2", niveau: 1, notions: ["choix"], type: "qcm",
      question: "Dans l'image cartésienne de l'arbre de la philosophie (lettre-préface des *Principes*, 1647), que représentent les racines ?",
      options: [
        o("La métaphysique", "Les racines sont la métaphysique : elle fonde la physique et, par elle, les autres sciences. C'est le modèle d'un rapport de fondation.", true),
        o("La physique", "La physique est le tronc de l'arbre."),
        o("La médecine, la mécanique et la morale", "Ce sont les branches principales, celles qui portent les fruits."),
        o("Les mathématiques", "Elles ne figurent pas dans l'énumération de l'arbre."),
      ],
    },
    {
      id: "e3", niveau: 1, notions: ["classification"], type: "qcm",
      question: "Quelle discipline Poincaré place-t-il au pôle de l'esprit pur dans sa classification des sciences ?",
      options: [
        o("L'arithmétique", "Elle est pure activité de l'esprit, qui répète une opération dès qu'elle est possible ; la physique expérimentale est à l'autre pôle.", true),
        o("La géométrie", "Elle est intermédiaire : discipline de construction, qui a une fonction de schématisme entre la pensée et l'expérience."),
        o("La mécanique", "Elle est intermédiaire : science expérimentale, mais qui fournit des principes à la physique."),
        o("La physique expérimentale", "C'est le pôle de l'expérience, non celui de l'esprit."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["convention"], type: "vraifaux",
      affirmation: "Pour Poincaré, le choix de la géométrie euclidienne pour décrire l'espace physique est une convention commode, non une vérité empirique.",
      juste: true,
      pourquoi: "Les axiomes de la géométrie ne sont, pour lui, ni des faits d'expérience ni des jugements synthétiques a priori : ce sont des conventions, guidées par la commodité et par l'expérience.",
    },
    {
      id: "e5", niveau: 1, notions: ["questions"], type: "qcm",
      question: "Laquelle de ces questions relève de la troisième grande question de l'épistémologie selon Schmid (modèles et simulation) ?",
      options: [
        o("Quel rapport y a-t-il entre un modèle numérique du climat et l'expérience ?", "C'est la question des rapports entre modèles et expérience, ou de la simulation.", true),
        o("Quel critère distingue la science de la pseudo-science ?", "C'est la première question, celle des critères de scientificité (démarcation)."),
        o("Comment classer l'arithmétique et la physique expérimentale ?", "C'est la deuxième question, celle de la distinction des disciplines."),
        o("Un fait d'observation est-il chargé de théorie ?", "C'est aussi la deuxième question, celle des rapports entre faits et théories."),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["husserl"], type: "vraifaux",
      affirmation: "Selon Husserl, la crise des sciences européennes tient à ce que leurs résultats seraient faux.",
      juste: false,
      pourquoi: "La crise ne réside pas dans les sciences mais dans l'idée qu'on s'en fait et dans le rôle qu'on leur assigne : c'est une crise du sens des sciences pour la vie, née d'un positivisme qui les réduit à leurs faits et à leur technique.",
    },
    {
      id: "e7", niveau: 1, notions: ["husserl"], type: "nombre",
      question: "En quelle année Husserl publie-t-il, dans la revue *Philosophia*, les deux premières parties de la *Krisis* ?",
      reponse: 1936,
      pourquoi: "En 1936. L'ouvrage est resté inachevé ; l'édition complète date de 1954.",
    },
    {
      id: "e8", niveau: 2, notions: ["formation"], type: "qcm",
      question: "Qui introduit la notion d'obstacle épistémologique, dans *La Formation de l'esprit scientifique* (1938) ?",
      options: [
        o("Gaston Bachelard", "C'est lui : un obstacle épistémologique est un empêchement interne à la pensée, lié aux représentations acquises.", true),
        o("Karl Popper", "Popper parle de conjectures et de réfutations, non d'obstacles épistémologiques."),
        o("Thomas Kuhn", "Kuhn parle de paradigmes et de crises ; Bachelard est un de ses prédécesseurs."),
        o("Henri Poincaré", "Poincaré est l'auteur auquel Schmid applique la notion, non son inventeur."),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["formation"], type: "vraifaux",
      affirmation: "Selon Schmid, l'épistémologie est une formation de savoir dont le problème est le rapport des savoirs entre eux.",
      juste: true,
      pourquoi: "Elle reprend à Foucault l'expression : un ensemble de pratiques discursives hétérogènes unifiées par un problème, ici la distinction et les rapports des ordres du savoir (science, philosophie), selon les axes de l'altérité et de l'objectivité.",
    },
    {
      id: "e10", niveau: 2, notions: ["classification"], type: "qcm",
      question: "Trois poids de 10, 11 et 12 grammes : la main ne distingue pas 10 de 11, ni 11 de 12, mais distingue 10 de 12. Comment, pour Poincaré, la contradiction avec la pensée mathématique (transitivité de l'égalité) est-elle levée ?",
      options: [
        o("Par un ajout théorique : on construit le continu mathématique", "C'est la thèse de Poincaré : le continu est inventé par la pensée pour résoudre la contradiction entre la sensation et l'exigence de transitivité.", true),
        o("En niant la valeur des sensations", "Poincaré ne nie pas la sensation : il construit à partir d'elle."),
        o("En abandonnant la transitivité de l'égalité en mathématiques", "La pensée mathématique garde la transitivité ; c'est la sensation qui ne la respecte pas."),
        o("Par une expérience décisive qui trancherait", "Il ne s'agit pas d'une question d'expérience, mais d'une construction de l'esprit."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["exemple"], type: "vraifaux",
      affirmation: "Dans la lecture de Schmid, les sciences sont pour Poincaré une réserve de preuves pour la philosophie, qui ne l'intéresse qu'en fonction d'enjeux scientifiques.",
      juste: true,
      pourquoi: "Ses démonstrations philosophiques suivent un même schéma : une thèse générale est mise à l'épreuve d'exemples scientifiques qui fournissent les éléments suffisants pour trancher.",
    },
    {
      id: "e12", niveau: 2, notions: ["naissance"], type: "qcm",
      question: "Lequel de ces référents n'est PAS cité par Schmid comme ayant perdu son exemplarité à la fin du XIXe siècle ?",
      options: [
        o("La biologie darwinienne", "Elle n'est pas un des trois référents de la science classique que la source énumère.", true),
        o("La logique d'Aristote", "Elle perd son exemplarité avec l'algèbre de la logique, Frege, Peano et Russell."),
        o("La géométrie d'Euclide", "Elle la perd avec Lobatchevski, Bolyai et Riemann."),
        o("La mécanique de Newton", "Elle la perd avec la thermodynamique, l'électromagnétisme et la relativité."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["loi", "classique"], type: "formaliser",
      phrase: "Si la loi est vraie et si le cas relève de son domaine, alors la prédiction se réalise.",
      dictionnaire: { p: "la loi est vraie", q: "le cas relève du domaine de la loi", r: "la prédiction se réalise" },
      attendue: "(p ∧ q) → r",
    },
    {
      id: "e14", niveau: 2, notions: ["classification"], type: "nombre",
      question: "Dans la liste des six disciplines (arithmétique, analyse, géométrie, mécanique, physique mathématique, physique expérimentale), combien se situent entre les deux pôles de l'esprit et de l'expérience ?",
      reponse: 4,
      pourquoi: "L'arithmétique et la physique expérimentale sont les pôles ; l'analyse, la géométrie, la mécanique et la physique mathématique sont intermédiaires : quatre.",
    },
    {
      id: "e15", niveau: 2, notions: ["convention"], type: "vraifaux",
      affirmation: "Pour Poincaré, une fois le fait traduit en fait scientifique, on ne peut plus retrouver le fait brut.",
      juste: false,
      pourquoi: "C'est le contraire : on peut toujours retrouver le fait brut sous le fait scientifique ; le passage est continu, et c'est son argument contre Le Roy.",
    },
    {
      id: "e16", niveau: 3, notions: ["convention"], type: "qcm",
      question: "Que montre l'exemple poincaréen d'un monde enfermé dans une sphère dont la température décroît du centre à la surface ?",
      options: [
        o("Qu'une même expérience se décrit aussi bien en géométrie non euclidienne qu'en géométrie euclidienne complétée de lois physiques", "C'est le cœur du conventionnalisme : l'expérience teste l'ensemble géométrie plus physique, jamais la géométrie seule.", true),
        o("Que l'espace réel est non euclidien", "L'exemple ne dit rien de l'espace réel : il montre qu'on peut choisir."),
        o("Que toute mesure est impossible", "Les habitants mesurent très bien ; le point est qu'ils n'ont pas les mêmes descriptions possibles."),
        o("Que la géométrie est un jugement synthétique a priori", "Poincaré soutient précisément le contraire."),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["principes"], type: "validite",
      premisses: ["a → r", "c → r", "r"], conclusion: "a",
      consigne: "a : l'hypothèse atomiste est vraie ; c : l'hypothèse continuiste est vraie ; r : le calcul concorde avec l'expérience. Les deux hypothèses entraînent le résultat, et le résultat est observé. L'atomisme est-il alors établi ? (Cherche un contre-modèle.)",
    },
    {
      id: "e18", niveau: 3, notions: ["principes"], type: "qcm",
      question: "Pourquoi, selon Poincaré, aucune expérience isolée ne peut vérifier ou réfuter un principe comme la conservation de l'énergie ?",
      options: [
        o("Le principe porte sur l'univers entier, alors qu'une expérience ne porte que sur un système fini", "C'est l'argument : il faudrait que l'expérience porte sur l'univers entier pour vérifier le principe ; il fonctionne donc comme un principe régulateur ou une convention.", true),
        o("Les expériences sont toujours trop imprécises", "Ce n'est pas une question de précision, mais d'extension."),
        o("Le principe est démontré a priori par la logique", "Poincaré le dit hors d'atteinte de l'expérience, non démontré a priori."),
        o("Les physiciens refusent par principe de le tester", "Ce n'est pas une décision sociale, mais une limite logique."),
      ],
    },
    {
      id: "e19", niveau: 3, notions: ["questions"], type: "qcm",
      question: "Quels auteurs Schmid associe-t-elle à la tradition française d'une philosophie du concept, par opposition à une philosophie de la conscience ?",
      options: [
        o("Cavaillès, Lautman, Bachelard et Canguilhem", "C'est la liste de la source : ils cherchent les fonctionnements théoriques, le « concept », plutôt que les conditions d'une conscience.", true),
        o("Brunschvicg et Husserl", "Ils sont plutôt du côté de la philosophie de la conscience."),
        o("Carnap et Quine", "Ils relèvent de la philosophie analytique des sciences."),
        o("Descartes et Leibniz", "Ce sont les deux philosophes du problème directeur, non des représentants de cette tradition du XXe siècle."),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["amphibologie"], type: "vraifaux",
      affirmation: "Pour Schmid, le recouvrement rend le mélange du scientifique et du philosophique indécidable.",
      juste: false,
      pourquoi: "Au contraire : on peut, en principe, retrouver et identifier les deux côtés du mixte. C'est ce qui transforme le concept kantien d'amphibologie en une amphibologie réglée.",
    },
    {
      id: "e21", niveau: 3, notions: ["loi"], type: "validite",
      premisses: ["¬p"], conclusion: "p → q",
      consigne: "p : l'antécédent de la loi se réalise ; q : son conséquent se réalise. Si l'antécédent ne se réalise pas, peut-on conclure que « si p alors q » est vrai ? (C'est le point de départ du critère du conditionnel pris en bloc.)",
    },
    {
      id: "e22", niveau: 3, notions: ["classique"], type: "qcm",
      question: "Lequel de ces éléments ne fait PAS partie de la structure du concept classique de science ?",
      options: [
        o("L'autorité d'un maître, qui dispense de démontrer", "Le concept classique est une structure déductive ; l'autorité n'y a pas de place.", true),
        o("Des concepts primitifs indéfinissables", "Ils sont le point de départ de la structure."),
        o("Des règles de déduction", "Elles permettent de tirer théorèmes et lois des axiomes."),
        o("Des propositions particulières contrôlables par l'expérience", "Elles ouvrent la théorie à l'expérimentation."),
      ],
    },
    {
      id: "e23", niveau: 3, notions: ["loi"], type: "qcm",
      question: "Dans l'exemple de Russell, qu'est-ce qui distingue la loi de la chute des corps de la simple généralisation « les corps privés de support tombent » ?",
      options: [
        o("La loi s'insère dans une théorie qui explique ses exceptions apparentes (ballons, aéroplanes)", "Celui qui connaît la théorie sait pourquoi certains corps ne tombent pas ; celui qui généralise est pris de court par les contre-exemples.", true),
        o("La loi repose sur un plus grand nombre d'observations", "La répétition ne suffit pas à faire une loi."),
        o("La loi n'a aucune exception", "Elle a des exceptions apparentes, que la théorie explique."),
        o("La loi est démontrée par la logique seule", "Elle suppose la théorie et l'expérience, non la logique seule."),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["vienne"], type: "vraifaux",
      affirmation: "Selon la lecture de Schmid, le Cercle de Vienne tente de réduire le sens des énoncés théoriques à la syntaxe logique et à la généralisation d'énoncés protocolaires.",
      juste: true,
      pourquoi: "C'est le programme décrit : la signification du théorique est ramenée à la syntaxe logique (Carnap) et à des énoncés d'observation censés vérifier la théorie (Neurath, Schlick).",
    },
    {
      id: "e25", niveau: 3, notions: ["exemple"], type: "qcm",
      question: "Quelle grandeur Leibniz juge-t-il conservée, contre Descartes ?",
      options: [
        o("Le produit mv² (la force vive)", "Leibniz soutient que c'est le carré de la vitesse, multiplié par la masse, qui se conserve (*Brevis demonstratio*, 1686).", true),
        o("Le produit mv (la quantité de mouvement)", "C'est la grandeur de Descartes."),
        o("Le rapport m/v", "Ce n'est la grandeur conservée ni chez l'un ni chez l'autre."),
        o("La vitesse seule", "Aucun des deux ne conserve la vitesse seule."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["exemple"], type: "nombre",
      question: "Un corps de masse 1 tombe de 4 unités de hauteur, un corps de masse 4 tombe d'1 unité. Leurs vitesses d'arrivée sont proportionnelles à la racine carrée de la hauteur (prends le facteur égal à 1). Quelle est la valeur de mv² pour le premier corps ?",
      reponse: 4,
      pourquoi: "Sa vitesse vaut la racine de 4, soit 2 ; mv² = 1 × 2² = 4. Le second corps donne 4 × 1² = 4 : la même valeur, alors que mv vaut 2 pour l'un et 4 pour l'autre. C'est l'argument de Leibniz.",
    },
    {
      id: "e27", niveau: 4, notions: ["principes"], type: "formaliser",
      phrase: "Si l'hypothèse atomiste ou l'hypothèse continuiste est vraie, alors le calcul réussit.",
      dictionnaire: { p: "l'hypothèse atomiste est vraie", q: "l'hypothèse continuiste est vraie", r: "le calcul réussit" },
      attendue: "(p ∨ q) → r",
    },
    {
      id: "e28", niveau: 4, notions: ["principes", "loi"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"], conclusion: "¬p ∨ ¬q",
      consigne: "p : l'hypothèse testée est vraie ; q : l'hypothèse auxiliaire (la théorie de l'instrument) est vraie ; r : la prédiction se réalise. La prédiction échoue. Peut-on conclure que l'une des deux hypothèses au moins est fausse ?",
    },
    {
      id: "e29", niveau: 4, notions: ["principes", "loi"], type: "validite",
      premisses: ["(p ∧ q) → r", "¬r"], conclusion: "¬p",
      consigne: "Mêmes lettres que précédemment. Peut-on conclure que l'hypothèse testée p elle-même est fausse ? (Cherche un contre-modèle.)",
    },
    {
      id: "e30", niveau: 4, notions: ["formation"], type: "qcm",
      question: "Quelle différence Schmid fait-elle entre un obstacle local et une impossibilité épistémologique ?",
      options: [
        o("L'obstacle local tient à un manque ou à un excès de représentations ; l'impossibilité tient à l'architecture d'ensemble d'une philosophie", "C'est la distinction de la source : le refus par Poincaré de structures où le fait brut ne se retrouve plus relève d'une impossibilité d'ordre, non d'un obstacle local.", true),
        o("L'obstacle local est une faute de raisonnement, l'impossibilité une erreur d'expérience", "Ni l'un ni l'autre n'est une faute : on parle d'obstacles, non de fautes."),
        o("L'obstacle local est permanent, l'impossibilité provisoire", "C'est l'inverse qu'on attendrait : l'impossibilité d'ordre tient à la structure, l'obstacle local à l'état des représentations."),
        o("Il n'y a aucune différence ; ce sont deux noms pour la même chose", "La distinction sert précisément à ne pas les confondre."),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["naissance"], type: "qcm",
      question: "Selon Schmid, en quoi la relativité d'Einstein diffère-t-elle épistémologiquement de celle de Poincaré ?",
      options: [
        o("Einstein ne suppose plus l'éther au repos, hypothèse encore mécanique, et tient la mécanique pour une discipline parmi d'autres", "Poincaré, comme Lorentz, garde le cadre mécanique et espère que la mécanique restera le modèle de la physique.", true),
        o("Einstein conserve l'éther, Poincaré l'abandonne", "C'est inexact : c'est Einstein qui juge l'éther au repos superflu."),
        o("Einstein refuse toute distinction entre faits et théorie", "Il les distingue au contraire fortement, comme deux ordres indépendants."),
        o("Poincaré publie avant 1900, Einstein après", "Les deux élaborent leur théorie à peu près en même temps, vers 1904-1906."),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["definitions"], type: "vraifaux",
      affirmation: "Dans les définitions minimales de Schmid, c'est la science qui vise une synthèse ou une coappartenance entre la pensée et le réel.",
      juste: false,
      pourquoi: "C'est la philosophie qui vise la coappartenance et une hiérarchie dans le réel ; la science, au contraire, exclut tout mélange entre représentation et objet.",
    },
    {
      id: "e33", niveau: 4, notions: ["husserl"], type: "qcm",
      question: "Pourquoi Husserl refuse-t-il la cassure entre l'élucidation épistémologique de la géométrie et son explicitation historique ?",
      options: [
        o("Parce que comprendre une œuvre de culture, c'est être déjà conscient, même implicitement, de son historicité", "L'origine épistémologique et l'origine génétique ne sont donc pas séparées : comprendre la géométrie, c'est refaire le geste qui l'a instituée.", true),
        o("Parce que l'histoire d'une science est la cause de sa vérité", "Husserl ne tombe pas dans la faute génétique : l'historicité est celle du sens, non des causes."),
        o("Parce que la géométrie est une science expérimentale", "Husserl cherche au contraire à dégager l'objet mathématique de la nature."),
        o("Parce que Thalès a bien existé", "Il ne s'agit pas d'un individu, mais d'un sens institué."),
      ],
    },
    {
      id: "e34", niveau: 4, notions: ["couple"], type: "vraifaux",
      affirmation: "Dire que le fait est chargé de théorie contredit nécessairement l'idée qu'il diffère de la théorie.",
      juste: false,
      pourquoi: "Ce sont deux niveaux d'analyse : le premier énoncé porte sur la genèse et le langage de l'observation, le second sur la fonction du fait dans le contrôle des théories.",
    },
    {
      id: "e35", niveau: 4, notions: ["vienne", "loi"], type: "validite",
      premisses: ["h → o", "o"], conclusion: "h",
      consigne: "h : l'hypothèse est vraie ; o : l'observation prévue est faite. L'observation prévue est faite : l'hypothèse est-elle ainsi vérifiée au sens où le critère de vérification l'entendrait ? (Cherche un contre-modèle.)",
    },
    {
      id: "e36", niveau: 5, notions: ["amphibologie"], type: "qcm",
      question: "Dans le dilemme de Schmid, que se passe-t-il si l'on érige l'épistémologie en instance autonome ?",
      options: [
        o("Toutes les illusions et idéologies totalisatrices sont permises", "C'est la seconde branche du dilemme ; il faut donc maintenir la première, où l'épistémologie est rapportée aux ordres distincts et produit des instruments locaux.", true),
        o("Elle devient enfin une science à part entière", "Ce n'est pas l'issue que la source envisage."),
        o("Elle se confond avec la sociologie des sciences", "La sociologie est un autre point de la discussion, non l'issue de ce dilemme."),
        o("Elle devient une morale pour la philosophie, ce qui est souhaitable", "La source dit au contraire qu'elle ne doit être ni une morale pour la philosophie ni un manque de pensée pour les sciences."),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["husserl"], type: "qcm",
      question: "Comment se situent Husserl (*L'Origine de la géométrie*) et Reichenbach (1938) à propos de la coupure entre genèse et justification ?",
      options: [
        o("Husserl refuse la coupure ; Reichenbach la maintient avec la distinction entre contexte de découverte et contexte de justification", "L'objection qu'on peut opposer à Husserl est la faute génétique ; il y répond que l'historicité en jeu est celle du sens, non des causes psychologiques.", true),
        o("Tous deux la refusent", "Reichenbach la maintient : la justification relève de la logique."),
        o("Tous deux la maintiennent", "Husserl la remet en question, parce qu'une œuvre de culture est tradition et transmission."),
        o("Husserl la maintient ; Reichenbach la refuse", "C'est l'inverse."),
      ],
    },
    {
      id: "e38", niveau: 5, notions: ["couple"], type: "qcm",
      question: "Que soutient Schmid à propos du couple théorie/expérience ?",
      options: [
        o("Qu'on n'est pas obligé de les poser comme opposés : il existe des cas presque purs de l'une ou de l'autre, et tous les mélanges complexes", "Le couple porte une interprétation philosophique implicite (coappartenance des contraires avec primat de l'un ou de l'autre) ; on peut s'en dispenser, sauf pour argumenter une thèse philosophique.", true),
        o("Que la théorie précède toujours l'expérience", "C'est un primat de la théorie, qu'elle ne soutient pas comme thèse générale."),
        o("Que l'expérience suffit à définir la science", "La vérifiabilité partielle est un fait, non une définition."),
        o("Que la distinction est sans objet", "Elle distingue au contraire les ingrédients de la science."),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["amphibologie", "questions"], type: "qcm",
      question: "Quelle objection Schmid oppose-t-elle à l'idée que l'épistémologie peut subsumer toute science comme l'universel subsume le particulier ?",
      options: [
        o("Philosophie et science ayant des structures différentes, la subsomption n'est pas automatique : il faut montrer comment des concepts d'un ordre en recouvrent d'un autre", "L'épistémologie suppose un recouvrement de concepts scientifiques par des concepts philosophiques ; il ne va pas de soi, d'où la question d'un schème.", true),
        o("La science est trop vaste pour être subsumée", "Ce n'est pas une question d'étendue, mais de structure."),
        o("La philosophie n'a aucun rapport avec la science", "Au contraire : l'épistémologie construit une relation continue et maniable entre les deux."),
        o("Seule la logique peut subsumer les sciences", "La source ne soutient pas cela ; elle note seulement que l'épistémologie se rapproche de la structure formelle."),
      ],
    },
    {
      id: "e40", niveau: 5, notions: ["definitions"], type: "qcm",
      question: "Schmid avance un argument tiré de la pratique des physiciens pour sa caractérisation minimale de la science : un mélange du concept et du réel conduit à des prédictions fausses. Quelle limite faut-il lui reconnaître ?",
      options: [
        o("Une prédiction fausse peut avoir bien d'autres causes qu'une confusion du concept et du réel : l'argument est partiel", "L'échec expérimental est compatible avec le non-mélange (erreur de mesure, hypothèse auxiliaire fausse) : l'argument soutient le critère sans l'établir.", true),
        o("L'argument prouve à lui seul que la science ne se mêle jamais à la philosophie", "Il ne porte que sur le rapport du concept au réel dans une théorie, non sur les rapports entre ordres."),
        o("Les physiciens n'ont jamais parlé de modèles", "Ce n'est pas la limite en cause : la difficulté tient à la portée de l'argument, qui ne donne pas d'exemple précis."),
        o("Une prédiction exacte prouve toujours qu'il n'y a aucune confusion", "Ce serait l'affirmation du conséquent : une prédiction réussie ne prouve pas l'absence de confusion."),
      ],
    },
  ],
};
