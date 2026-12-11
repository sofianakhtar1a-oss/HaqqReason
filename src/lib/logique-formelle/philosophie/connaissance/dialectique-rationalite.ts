import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const dialectiqueRationalite: Chapitre = {
  id: "dialectique-rationalite",
  titre: "La démonstration dialectique et la rationalité",
  resume:
    "La démonstration dialectique de Sylvain Panis vue sous l'angle de sa généalogie, de son statut et de ses limites (circularité assumée, Platon, Aristote, Hegel et Habermas, fonctions et interprétations erronées du discours dialectique), puis la théorie de la rationalité qui en découle : raisons, éclatement des rationalités, relativisme, solutions instrumentale et par la non-contradiction, vérisimilitude, unité de la raison.",
  notions: [
    { id: "these", nom: "La thèse de Panis : sens large de « démonstration », programme et plan" },
    { id: "cercle", nom: "La démonstration circulaire : autofondation et distinction des trois cercles" },
    { id: "platon", nom: "Platon : dialectique, hypothèses et Ménon" },
    { id: "aristote", nom: "Aristote : usage des opinions des devanciers et ses interprètes" },
    { id: "reconstruction", nom: "Reconstruction rationnelle et processus d'apprentissage (Hegel, Habermas)" },
    { id: "fonctions", nom: "Fonctions du discours dialectique et interprétations erronées" },
    { id: "vertus", nom: "Vertus du chercheur et institutions de la recherche" },
    { id: "raisons", nom: "Raisons, bonnes raisons, raison, rationnel, rationalité" },
    { id: "eclatement", nom: "Éclatement de la rationalité, contexte cognitif et contextualisme fort" },
    { id: "instrumentale", nom: "La rationalité instrumentale (Weber, Dewey) et son dilemme" },
    { id: "contradiction", nom: "La non-contradiction comme critère de rationalité : forte, souple, insuffisante" },
    { id: "verisimilitude", nom: "La solution de Panis : vérisimilitude et critère commun de rationalité" },
    { id: "unite", nom: "Unité de la raison, attitude rationnelle et pensée comparative" },
    { id: "limites", nom: "Limites, autoréfutation de la Théorie critique et métaphysique faillible" },
  ],
  sections: [

    {
      id: "these-methode",
      titre: "La thèse et la méthode de Panis",
      blocs: [
        {
          b: "p",
          t: "Ce chapitre fait deux choses que la thèse de Sylvain Panis relie. Il examine d'abord la **méthode** elle-même, vue de l'extérieur : d'où elle vient, quel est son statut, ce qu'elle a de circulaire, quelles fonctions on peut prêter au discours qui la pratique, où elle s'arrête. Il en tire ensuite une **théorie de la rationalité** : qu'est-ce qu'une bonne raison, qu'est-ce qu'être rationnel, et la raison est-elle une ou multiple ? Le mécanisme de la méthode (objection, réplique, problème, critère de préférence, position meilleure, indécidabilité, preuve réflexive) n'est pas refait ici : il est exposé en détail dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » de la logique « Argumentation formelle », que tu dois avoir lu avant celui-ci.",
        },
        {
          b: "histoire",
          titre: "La thèse en quelques repères",
          t: "Sylvain Panis a présenté sa thèse de philosophie à l'université Paris 1 (Panthéon-Sorbonne), sous la direction de Jocelyn Benoist ; elle a été soutenue le 30 novembre 2007, et une version révisée (2010) est déposée sur HAL. Elle répond à une question : comment prétendre à la validité quand on ne dispose que d'un savoir faillible ? Ses mots-clés, tels que l'auteur les donne, sont : connaissance, démonstration, dialectique, faillibilisme, rationalité, scepticisme, validité, vérisimilitude, vérité.",
        },
        {
          b: "p",
          t: "Les quatre temps de la réponse (renoncer à la validité absolue sans tomber dans le relativisme, énoncer un critère de préférence, décrire l'argumentation comme processus d'apprentissage, appliquer la procédure à elle-même) sont dans le chapitre de logique déjà cité ; les deux faits qui posent le problème (toute assertion prétend à la validité, tout savoir est fini) sont traités dans « La prétention à la validité et à l'universalité » et « Finitude cognitive et faillibilisme » ; la notion d'acceptabilité rationnelle et celle de « plus grande vérisimilitude » dans « L'acceptabilité rationnelle : vraisemblance et critère de préférence ». Ce chapitre-ci suppose tout cela.",
        },
        { b: "h", t: "Le programme : examiner des solutions avant d'en proposer une" },
        {
          b: "p",
          t: "Panis ne présente pas sa procédure comme une invention sortie de rien. Son programme est d'**examiner les solutions déjà proposées** au problème de la justification en situation de finitude, chez Aristote, chez Habermas et chez Popper, et, *si nécessaire*, d'en proposer une nouvelle. La méthode se justifiant par elle-même (voir la section suivante), cet examen est déjà la première application de la démonstration dialectique à sa propre thèse. Chacune de ces trois réponses est reprise plus loin ou ailleurs ; en voici l'esquisse, pour que tu saches ce qu'on y cherche.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Aristote : la dialectique des Topiques", t: "Les principes de toute démonstration ne se démontrent pas ; on peut pourtant les discuter à partir d'opinions admises. Une procédure de comparaison critique est la réponse d'Aristote, mais il la limite à la forme du discours (section « La dialectique chez Platon et Aristote »)." },
            { titre: "Habermas : discussion et reconstruction", t: "Toute énonciation sérieuse prétend à la validité, mais aucune fondation ultime n'est possible. Habermas répond par la discussion rationnelle (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ») et par la reconstruction rationnelle, héritée de Hegel (section « Hegel et Habermas : reconstruction rationnelle »)." },
            { titre: "Popper : falsification et vérisimilitude", t: "Face au problème de fonder des propositions générales sur une connaissance limitée du monde, Popper n'emploie pas la démonstration dialectique : il pose le principe de falsification (une proposition générale est tenue pour valide tant que les contre-exemples qu'elle explicite elle-même ne la contredisent pas), puis des principes de hiérarchisation, falsifiabilité et corroboration pour les positions non réfutées, vérisimilitude pour les positions réfutées. Voir « Réfutabilité, démarcation et critique de la falsification » et « Progrès, vérisimilitude et démonstration dialectique » dans le domaine « Philosophie des sciences »." },
          ],
        },
        {
          b: "rem",
          titre: "démonstration, au sens large",
          t: "Le titre de la thèse surprend un lecteur d'Aristote, pour qui la démonstration (*apodeixis*) et la dialectique s'opposent. Panis lève la contradiction en élargissant le mot : une démonstration est toute procédure discursive qui montre qu'une position satisfait ses prétentions à la validité, et sa thèse forte est que, dans l'état actuel des connaissances, aucune autre démonstration n'est possible que la comparaison de positions. Le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » (sections sur la démonstration dialectique et sur Aristote) en fait l'analyse ; on ne la répète pas. De même pour la question de savoir si la déduction est subordonnée à la dialectique, complémentaire ou rivale : la réponse (complémentarité subordonnée, la dialectique ayant la dernière instance) est dans la section sur la démonstration dialectique face à la déduction.",
        },
        { b: "h", t: "Le plan de la thèse" },
        {
          b: "p",
          t: "Savoir comment la thèse est construite aide à situer chaque chapitre du domaine. Elle comprend trois parties.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Partie 1 : les définitions", t: "La validité et la prétention à l'universalité ; le fait de la finitude cognitive ; l'opposition entre les deux. Voir « La prétention à la validité et à l'universalité » et « Finitude cognitive et faillibilisme »." },
            { titre: "Partie 2 : la résolution", t: "Reformuler la prétention à la validité (acceptabilité rationnelle), énoncer le critère de préférence, redéfinir la justification, décrire la méthodologie (recension des positions concurrentes, sélection, compréhension), délimiter le champ d'application (notamment la justification de la conclusion des raisonnements risqués : induction, prédiction, abduction) et situer la procédure par rapport à la dialectique d'Aristote. Les sections suivantes de ce chapitre reprennent ce dernier point." },
            { titre: "Partie 3 : conséquences et limites", t: "Le vocabulaire épistémologique (vrai, connaissance, opinion, science et pseudo-science) ; le rapport à la déduction ; une théorie de la rationalité, une théorie de l'intelligence, l'unité des sciences, le progrès ; enfin les limites de la démonstration dialectique. Les deux premières conséquences, rationalité et intelligence, sont l'objet de la seconde moitié de ce chapitre ; l'unité des sciences et le progrès relèvent du domaine « Philosophie des sciences »." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Le mécanisme de la démonstration dialectique est dans la logique « Argumentation formelle » ; ce chapitre en étudie la généalogie, le statut, les fonctions, les limites et la théorie de la rationalité qu'elle porte.",
            "Le programme de Panis : examiner d'abord les solutions d'Aristote, de Habermas et de Popper, puis, si nécessaire, en proposer une nouvelle ; l'examen est déjà une application de la méthode.",
            "« Démonstration » est pris au sens large de procédure discursive qui montre qu'une position tient ses prétentions.",
          ],
        },
      ],
    },
    {
      id: "cercle",
      titre: "Une démonstration circulaire",
      blocs: [
        {
          b: "p",
          t: "Voici une particularité de la méthode que peu d'autres théories de la preuve assument : elle est **circulaire**, et son auteur l'affirme comme une exigence. Pour juger de la justesse de cette position, il faut d'abord voir le raisonnement qui y mène, puis distinguer le cercle assumé des cercles que la logique condamne.",
        },
        { b: "h", t: "L'argument de l'autofondation" },
        {
          b: "p",
          t: "Le problème que résout la thèse (comment prétendre à la validité quand tout savoir est fini ?) ne concerne pas seulement des objets d'étude : il concerne la thèse elle-même, qui prétend à la validité et se heurte à la même finitude. C'est donc pour Panis une difficulté de **méthode**. Son raisonnement se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le problème de la justification (prétendre à la validité en contexte de finitude) se pose à la thèse qui propose de le résoudre.",
            "Si la solution proposée n'est pas appliquée à la thèse, celle-ci contredit son propre résultat : elle suggère que la solution est inadéquate, et l'argumentation échoue à produire le résultat annoncé.",
            "Si la solution est déclarée **fondamentale** (applicable à tous les champs d'argumentation) et qu'elle n'est pas employée dans la démonstration, la thèse contredit sa conclusion : la procédure n'est pas fondamentale.",
            "**Donc** la fondation d'une procédure fondamentale de preuve implique un cercle logique, où la procédure qui conduit au résultat et le résultat sont identiques.",
          ],
        },
        {
          b: "p",
          t: "Panis en tire un critère : une conclusion qui ne serait pas incluse dans les procédures de preuve dont elle est issue doit être tenue pour non valide, ou pour non fondamentale. Le cercle devient ainsi un test de **cohérence performative** (ce qu'on fait en argumentant doit s'accorder avec ce qu'on conclut).",
        },
        {
          b: "p",
          t: "Il prévoit l'objection : n'est-ce pas un cercle vicieux, un « diallèle », une pétition de principe, où la conclusion est déjà présupposée dans les prémisses ? Sa réponse tient dans la question retournée : que se passe-t-il si l'on renonce au cercle ? On se contredit (étapes 2 et 3). Le renoncement n'est donc pas une option neutre. Le chapitre de logique « Justifier une thèse : de la preuve à la démonstration dialectique » (section « Limites, écueils et objections : justifier n'est pas choisir », intertitre « L'auto-validation : un cercle consenti ») donne les limites de cet argument : il est une thèse de l'auteur, le cercle y est un test de consistance et non une preuve de correction, et la méthode se soumet en même temps à la comparaison avec ses rivales. Ni la définition de la démonstration comparative (autre nom de la démonstration dialectique), ni cette discussion ne sont reprises ici.",
        },
        {
          b: "piege",
          titre: "Ce n'est pas une règle qui permet de tout démontrer",
          t: "Il serait faux de lire l'argument comme « toute procédure qui se justifie elle-même est valide ». La précision de Panis est inverse : l'auto-application est une condition **nécessaire** de la validité d'une procédure fondamentale, non une condition suffisante. Une procédure qui échouerait à son propre test serait éliminée, mais qu'elle le réussisse ne prouve rien de plus que sa cohérence avec ce qu'elle établit ; le reste dépend de la comparaison avec les autres procédures de preuve.",
        },
        { b: "h", t: "Trois cercles à ne pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "La pétition de principe, ou diallèle", t: "Défaut d'une preuve dont la conclusion est présupposée parmi les prémisses sans autre soutien. Aristote la nomme (« demander ce qu'on a à prouver », *Premiers analytiques* II, 16) ; les sceptiques en font un des cinq modes d'Agrippa, le diallèle (Sextus Empiricus, *Esquisses pyrrhoniennes* I, 164-177). C'est le cercle condamné par la logique : il ne produit aucun soutien indépendant." },
            { titre: "Le cercle réflexif", t: "Une procédure ou un principe s'applique à lui-même : c'est le cas de la démonstration dialectique, appliquée à sa propre justification. Le test porte sur la cohérence entre la méthode employée et la méthode démontrée, non sur l'usage de la conclusion comme prémisse isolée." },
            { titre: "Le cercle herméneutique", t: "Comprendre un texte suppose d'en avoir déjà une idée d'ensemble, et l'ensemble ne se comprend que par ses parties. Heidegger (*Être et temps*, 1927, § 32) en tire qu'il ne s'agit pas d'en sortir mais d'y entrer correctement ; la tradition de Gadamer (*Vérité et méthode*, 1960) le développe. C'est un cercle de la compréhension, non de la preuve." },
          ],
        },
        {
          b: "ex",
          titre: "Le cercle cartésien",
          t: "Dans les quatrièmes objections aux *Méditations* (1641), Antoine Arnauld reproche à Descartes de prouver l'existence de Dieu par ses idées claires et distinctes, tout en garantissant la vérité de celles-ci par Dieu. Descartes répond en distinguant ce qui est actuellement clair, qu'on ne peut mettre en doute tant qu'on le perçoit, et le souvenir d'une preuve passée, que seule la véracité divine garantit. Qu'on juge sa réponse suffisante ou non, la discussion montre la différence entre un cercle apparent, qu'on peut défaire par une distinction, et une pétition de principe véritable.",
        },
        { b: "h", t: "Une figure ancienne de la fondation" },
        {
          b: "histoire",
          titre: "Le cercle dans la philosophie : Hegel, Apel, Hösle, Habermas, Nottale",
          t: [
            "**Hegel** fait du cercle la forme de la vérité : dans la préface de la *Phénoménologie de l'esprit* (1807), le vrai est un devenir de lui-même, un cercle qui présuppose son propre terme comme but et ne se réalise que par son développement. L'*Encyclopédie* décrit la philosophie comme un « cercle de cercles » (§ 15).",
            "**Karl-Otto Apel** (*Éthique de la discussion*) en fait un critère : ce qu'on ne peut contester sans autocontradiction actuelle, ni fonder par déduction sans pétition de principe, est une présupposition pragmatico-transcendantale de l'argumentation. Panis lui oppose (voir « Finitude cognitive et faillibilisme ») qu'une irréfutabilité actuelle n'est pas une irréfutabilité absolue.",
            "**Vittorio Hösle** distingue plusieurs types de pétitions de principe, ce qui permet de séparer le cercle condamnable du cercle de fondation.",
            "**Jürgen Habermas** (*Connaissance et intérêt*, 1968, postface de 1973) note que la théorie de la connaissance est prise dans un cercle : la critique de la connaissance ne possède pas la spontanéité d'une origine, elle dépend de ce qu'elle critique tout en en étant issue.",
            "**Laurent Nottale** (*La relativité dans tous ses états*, 1998) remarque qu'en physique le principe de relativité doit pouvoir s'appliquer à lui-même : les lois de transformation entre systèmes de coordonnées font partie des lois de la nature, qui doivent valoir dans tout système.",
          ],
        },
        { b: "h", t: "Le « dire » et le « dit »" },
        {
          b: "p",
          t: "Si la méthode est employée pour établir sa propre validité, une conséquence pratique s'ensuit pour qui lit la thèse : la conclusion est déjà présente dans l'exposition. Le lecteur peut **observer dans le dire** (la manière d'argumenter) **ce qui sera dit** (la conclusion). La méthode ne sera pleinement justifiée qu'à la fin, car un chapitre consacré à la méthode ne saurait remplacer l'ensemble du travail qui la met à l'épreuve. Le même phénomène se rencontre chez Hegel, pour qui la méthode ne se sépare pas du contenu exposé, et chez Aristote quand il défend le principe de non-contradiction en réfutant ceux qui le nient (*Métaphysique* Γ, 4) : l'argument est le principe en acte.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Les théologiens refusent le cercle, mais dans un sens précis. Le **dawr** (la dépendance mutuelle, où A dépend de B et B de A) est tenu pour impossible en métaphysique, tout comme la régression à l'infini (*tasalsul*) : c'est sur ce double refus que reposent plusieurs preuves de l'existence d'un premier terme (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » dans le domaine « Métaphysique »). En logique, la **pétition de principe** s'appelle *muṣādara ʿalā al-maṭlūb* et figure parmi les sophismes (voir « La logique arabe classique (manṭiq) »). Aucun de ces deux refus ne vise l'auto-application d'une procédure de preuve. Le débat de ce chapitre apporte donc une distinction utile : le cercle qui interdit une preuve (dawr, *muṣādara*) n'est pas le cercle par lequel une procédure se montre cohérente avec ses résultats.",
        },
        {
          b: "retenir",
          t: [
            "Argument de l'autofondation : le problème de la justification s'applique à la thèse ; ne pas appliquer la solution la dément ou prouve qu'elle n'est pas fondamentale ; donc la fondation d'une procédure fondamentale est circulaire.",
            "L'auto-application est une condition nécessaire et non suffisante : elle teste la cohérence performative, elle ne prouve pas la correction.",
            "Trois cercles : la pétition de principe (condamnée), le cercle réflexif (assumé), le cercle herméneutique (cercle de la compréhension).",
            "Dans le « dire » de l'exposé, on peut lire d'avance le « dit » de la conclusion ; la méthode n'est pleinement justifiée qu'à la fin.",
          ],
        },
      ],
    },

    {
      id: "platon-aristote",
      titre: "La dialectique chez Platon et Aristote",
      blocs: [
        {
          b: "p",
          t: "Panis avance deux idées distinctes sur l'histoire de sa procédure, qu'il faut séparer pour les juger. La première est une thèse de **pratique** : des auteurs de toutes les disciplines justifient leur position en la plaçant au terme d'une confrontation ordonnée avec leurs rivales, sans le dire. La seconde est une thèse de **contexte** : ces mêmes auteurs introduisent la démarche pour répondre au problème qui est celui de la thèse, comment justifier en l'absence de fondement absolu. Leur *théorie* de cette démarche, dit-il, ne correspond pas toujours à leur pratique. Le chapitre de logique « Justifier une thèse : de la preuve à la démonstration dialectique » traite de la comparaison avec la théorie aristotélicienne (endoxa, lieux, jeu dialectique) ; on étudie ici la pratique et le contexte.",
        },
        { b: "h", t: "Platon : le Ménon et l'ordre d'un apprentissage" },
        {
          b: "p",
          t: "Chez Platon, dit Panis, Socrate n'avance aucune thèse avant d'avoir mis en lumière les insuffisances des positions concurrentes, qu'il examine dans un ordre tel que chacune semble résoudre les erreurs de la précédente. Le dialogue part de la position la plus naïve et s'achève sur la plus élaborée. Le *Ménon* illustre l'idée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les premières définitions (71e-77b)", t: "À la question « qu'est-ce que la vertu ? », Ménon énumère des vertus selon l'âge, le sexe, la condition ; Socrate réclame ce qu'elles ont en commun. Viennent la capacité de commander aux hommes (73c) puis le désir des belles choses joint au pouvoir de se les procurer (77b), que Socrate critique l'une après l'autre." },
            { titre: "L'aporie et le paradoxe (80a-d)", t: "Ménon se déclare paralysé et propose l'argument connu sous son nom : on ne peut chercher ni ce qu'on sait (on le sait déjà) ni ce qu'on ignore (on ne saurait le reconnaître). Socrate répond par la réminiscence et par l'épreuve de l'esclave interrogé sur le doublement du carré (82b-85b)." },
            { titre: "L'hypothèse et l'examen (86e-96d)", t: "Socrate recourt à une méthode « par hypothèse » empruntée aux géomètres : si la vertu est une science, elle s'enseigne. L'examen de ceux qui devraient l'enseigner (les sophistes, les grands hommes d'Athènes) montre qu'elle ne s'enseigne pas." },
            { titre: "L'opinion droite (96d-100b)", t: "Si la vertu n'est pas une science, elle est une opinion droite, aussi bonne que la science pour guider l'action, et qui vient « par faveur divine » (*theia moira*). Socrate précise que cela n'est pas définitif : on ne saura clairement ce qu'est la vertu qu'après avoir cherché ce qu'elle est en soi." },
          ],
        },
        {
          b: "p",
          t: "Deux remarques de lecture. D'une part, Panis ne parle pas encore ici de « dialectique » au sens platonicien : la dialectique de Platon ne se confond pas avec le dialogue, et, à partir du *Sophiste*, elle devient une dialectique **ontologique**, une science des genres indépendante du discours. D'autre part, la lecture est une interprétation : le *Ménon* est un dialogue aporétique, où les définitions de Ménon sont rejetées plutôt que « résolues » par les suivantes. L'idée d'un progrès par corrections successives en ressort moins nettement que chez Panis, mais l'ordre du dialogue (de la définition la plus naïve à l'opinion droite) y est bien celui d'un apprentissage, et la clause de provisoire de Socrate correspond à la modestie du résultat.",
        },
        { b: "h", t: "Le contexte problématique chez Platon : un savoir sans hypothèse à partir d'hypothèses" },
        {
          b: "p",
          t: "Platon cherche une science capable d'atteindre un savoir **anhypothétique** : la vérité suprême, le bien, le principe du tout (*Philèbe* 58a-e ; *République* VII, 532b). Or il constate que les sciences les plus exactes se fondent sur des hypothèses : la géométrie sur des définitions posées du point et de la droite, l'arithmétique sur l'hypothèse du pair et de l'impair (*République* VI, 510c-e), et il les range sur la ligne divisée juste avant le bien (VI, 509d-510c). Le problème est donc le suivant.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le savoir suprême est sans hypothèse.",
            "Les mathématiques, savoir exact, reposent sur des hypothèses.",
            "**Question** : comment établir un savoir universel, anhypothétique, à partir de fondements hypothétiques ?",
          ],
        },
        {
          b: "p",
          t: "La réponse de Platon est la dialectique : le raisonnement, « par la force du dialogue », traite les hypothèses pour ce qu'elles sont, des hypothèses, c'est-à-dire des points d'appui et des élans pour s'élancer jusqu'à l'anhypothétique (*République* VI, 511b-c ; VII, 533c-d). Elle est suivie, dans le *Sophiste* (253b-e), le *Phèdre* (265c-266d) et le *Politique*, d'une division par genres et par espèces. Panis note cependant que la dialectique platonicienne n'atteint pas le résultat qu'elle promet : entre la vérité suprême visée et l'argumentation réelle, il y a un décalage entre le « dit » et le « dire ». Elle hiérarchise pourtant des positions, et justifie ainsi la préférence rationnelle pour l'une d'entre elles.",
        },
        {
          b: "rem",
          titre: "la dialectique n'est pas le seul mode de connaissance",
          t: "On serait tenté de formuler le problème avec l'allégorie de la caverne (comment accéder aux Idées quand on n'appartient qu'à leur pâle reflet sensible ?). En toute rigueur, la dialectique platonicienne ne prétend pas y répondre seule : opinion, pensée discursive et intellection y contribuent, la dialectique n'intervenant qu'en dernier. Voir, pour l'échelle des degrés du connaître, « Savoir, croyance, vérité : définir la connaissance ».",
        },
        { b: "h", t: "Aristote : la pratique et le contexte" },
        {
          b: "p",
          t: "Aristote, remarque Panis, ouvre un grand nombre de ses traités par l'examen des opinions de ses devanciers avant d'avancer la sienne. La liste des lieux est instructive : elle montre la **pratique**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métaphysique, livre A", t: "L'examen des doctrines de la causalité (les « quatre causes ») précède la doctrine d'Aristote. Jean-Marie Le Blond (*Logique et méthode chez Aristote*, 1939), citant Ross, y voit l'histoire du progrès de la doctrine des quatre causes à travers la philosophie grecque." },
            { titre: "Métaphysique, livre Γ, chapitre 4", t: "Le principe de non-contradiction n'est pas déduit : il est défendu en montrant les insuffisances de ceux qui prétendent le réfuter (voir « La preuve réflexive (Hösle, Kuhlmann) et l'autofondation du principe de non-contradiction » dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »)." },
            { titre: "Physique, I, 2-4", t: "Critique des théories concurrentes sur le principe et le mouvement, en particulier des éléates." },
            { titre: "Seconds analytiques, I, 1-3", t: "Aristote écarte des positions adverses avant la sienne : le paradoxe du *Ménon* (I, 1) et deux thèses sur la régression des preuves et la démonstration circulaire (I, 3)." },
            { titre: "Politiques, II, 1", t: "Pour chaque concept (la cité, le citoyen, l'esclavage, la constitution), Aristote décrit les conceptions rivales avant la sienne ; le chapitre annonce l'examen des constitutions réelles réputées excellentes et des constitutions imaginées par les théoriciens." },
          ],
        },
        {
          b: "piege",
          titre: "Les cinq modes d'Agrippa ne sont pas chez Aristote",
          t: "Panis écrit que, dans les *Seconds analytiques* I, 1-3, Aristote écarte « le paradoxe du *Ménon* et les cinq modes d'Agrippa ». C'est un raccourci. Les cinq modes sont une formulation **sceptique**, postérieure à Aristote de plusieurs siècles, que nous connaissons par Sextus Empiricus (voir « Scepticisme, doute et relativisme »). Aristote examine bien, en I, 3, deux thèses proches de deux des trois branches du trilemme (la régression infinie des preuves, la preuve circulaire), mais il ne connaît ni le nom d'Agrippa ni la liste des cinq modes. On peut en revanche retenir ceci : un problème de même structure est déjà posé dans l'*Organon*.",
        },
        {
          b: "p",
          t: "Le **contexte** est lui aussi décrit par Aristote. Les principes de toute démonstration et les définitions ne peuvent être démontrés déductivement : ce sont des indémontrables, qu'on ne peut expliquer qu'au moyen des opinions probables sur chacun d'eux, les **endoxa**, c'est-à-dire les opinions admises par tous, par la plupart ou par les sages (*Topiques* I, 1 et 2). Comme la démonstration est pour Aristote le seul moyen de fonder une proposition de façon absolument nécessaire, la question devient : des propositions non absolument fondées peuvent-elles malgré tout être rationnelles ? La dialectique est introduite pour y répondre : une capacité de raisonner sur tout sujet proposé à partir de prémisses les plus probables possibles (*Réfutations sophistiques*, 34, 183a). Il faut toutefois relever un écart interne : dans les *Seconds analytiques* (II, 19), Aristote confie finalement l'appréhension des principes à l'intuition de l'intellect (*nous*), alors que, dans la pratique de la *Métaphysique* Γ, 4, c'est une confrontation de positions qui défend le principe de non-contradiction. Pratique et théorie ne coïncident pas toujours chez lui.",
        },
        {
          b: "histoire",
          titre: "La méthode des phénomènes dans l'Éthique à Nicomaque",
          t: "Un passage célèbre exprime cette pratique en programme : dans l'*Éthique à Nicomaque* (VII, 1, 1145b), Aristote annonce qu'il faut, comme dans les autres cas, poser les apparences (*phainomena*), parcourir les difficultés, puis établir si possible toutes les opinions admises sur la question, ou à défaut la plupart et les plus importantes. La confrontation d'opinions n'y est pas décorative : elle est la méthode.",
        },
        { b: "h", t: "Quatre lectures du rôle des opinions chez Aristote" },
        {
          b: "p",
          t: "Quelle est la fonction de cette revue des opinions ? Les interprètes divergent, et l'enjeu est de savoir si c'est un procédé de preuve ou un simple procédé didactique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dumont (Introduction à la méthode d'Aristote, 1986)", t: "Les principaux ouvrages du corpus, hors *Organon*, s'ouvrent par un examen critique des thèses antérieures (nature, principes, âme), en s'appuyant sur des recueils d'opinions dont les écoles grecques disposaient. Mais Aristote juge ses devanciers à partir de lui-même, de sa méthode et de ses résultats, non en fonction de leurs constructions." },
            { titre: "Panis contre Dumont", t: "Les *Seconds analytiques* ouvrent aussi par un examen des positions concurrentes : l'*Organon* ne fait pas exception. Surtout, Dumont a raison pour le **contexte de découverte** (Aristote a élaboré sa position plus ou moins indépendamment de ses devanciers), mais non pour le **contexte de justification** : la référence aux prédécesseurs est un élément essentiel de sa stratégie argumentative. (La distinction des deux contextes vient de Hans Reichenbach, *Experience and Prediction*, 1938.)" },
            { titre: "Granger et Aubenque : surtout critique", t: "Gilles-Gaston Granger (*La théorie aristotélicienne de la science*, 1976) y voit un moment obligé du raisonnement philosophique d'Aristote, mais qui sert à réfuter plutôt qu'à démontrer. Pierre Aubenque (*Le problème de l'être chez Aristote*, 1962) en fait un procédé légitime pour nier, éristique pour affirmer." },
            { titre: "Panis et Mansion : une fonction positive", t: "Si la critique des rivales est le seul procédé légitime de justification en situation de finitude, la dialectique n'est pas purement négative : elle établit une préférence rationnelle, donc plus « positive » que la déduction. Suzanne Mansion (« Le rôle de l'exposé et de la critique des philosophies antérieures chez Aristote », 1961) note déjà que citer les anciens, même pour les combattre, prouve qu'il faut tenir compte d'eux." },
          ],
        },
        { b: "h", t: "Une pratique répandue, avec ses exceptions" },
        {
          b: "p",
          t: "Selon Panis, Platon, Descartes, Leibniz et Habermas **emploient** la démonstration dialectique sans en faire la théorie : ils justifient leurs positions en réfutant leurs prédécesseurs. Cette thèse d'interprète ne dit pas que tous les philosophes ou toutes les œuvres suivent cette démarche, et la thèse de Panis le note elle-même.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dans toutes les disciplines philosophiques", t: "Pour la connaissance, le *Théétète* de Platon (trois définitions du savoir, voir « Savoir, croyance, vérité : définir la connaissance »). Pour la morale, un essai de Habermas dans *L'intégration républicaine* (1996), où le point de vue impartial de la discussion est justifié par les apports et les insuffisances de l'utilitarisme, de la morale kantienne, de la philosophie morale écossaise, du contractualisme, de Gibbard et de Tugendhat. Pour l'art, la *Transfiguration du banal* d'Arthur Danto (1981)." },
            { titre: "Pas toujours, et pas partout", t: "Leibniz suit la démarche dans les *Nouveaux essais sur l'entendement humain* (écrits au début du XVIIIe siècle, publiés en 1765), confrontation avec Locke, mais la *Monadologie* (1714) suit plutôt le modèle déductif. La forme du dialogue peut n'être qu'une façade : Leibniz avoue, dans l'avant-propos, que suivre le discours d'autrui l'a empêché de saisir les agréments du dialogue ; il n'en reste pas moins une vraie confrontation des deux positions." },
            { titre: "Ancienne et vivante", t: "Platon l'emploie déjà ; Habermas et Danto l'emploient aujourd'hui. Panis en conclut que la démarche est un procédé naturel de la pensée, thèse reprise dans la section « Unité de la raison »." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La tradition islamique a ses propres formes de cette pratique. Le **manṭiq** range la dialectique (*jadal*) parmi les cinq arts, dont les prémisses sont les opinions communément admises (*mashhūrāt*) et les concessions de l'interlocuteur (*musallamāt*), distinctes des prémisses certaines de la démonstration (*burhān*) : voir « Les cinq arts » dans « La logique arabe classique (manṭiq) ». La théologie en tire des œuvres de **confrontation** : Ghazālī compose son *Tahāfut al-falāsifa* (vers 1095) contre les philosophes, Ibn Rushd lui répond par un *Tahāfut al-tahāfut* à la fin du XIIe siècle, chacun relevant les difficultés de la position adverse. Fakhr al-Dīn al-Rāzī intitule l'un de ses livres le *Muḥaṣṣal afkār al-mutaqaddimīn wa-l-mutaʾakhkhirīn*, le « résumé des pensées des anciens et des modernes », où les opinions précèdent l'examen. L'art des *ādāb al-baḥth wa-l-munāẓara* règle la discussion savante : voir « Débattre : l'art de la controverse » dans la logique « Argumentation formelle ».",
        },
        {
          b: "p",
          t: "Le Coran lui-même contient un exemple d'examen de positions rivales dans un ordre qui monte. Ibrāhīm y considère tour à tour un astre, la lune, le soleil, et les écarte par la même difficulté, leur disparition, avant de conclure.",
        },
        {
          b: "liste",
          items: [
            "فَلَمَّا جَنَّ عَلَيْهِ ٱلَّيْلُ رَءَا كَوْكَبًا قَالَ هَٰذَا رَبِّى فَلَمَّآ أَفَلَ قَالَ لَآ أُحِبُّ ٱلْءَافِلِينَ (6:76), « Quand la nuit l'enveloppa, il vit un astre et dit : “Voici mon Seigneur.” Puis, lorsqu'il disparut, il dit : “Je n'aime pas ceux qui disparaissent.” »",
            "فَلَمَّا رَءَا ٱلْقَمَرَ بَازِغًا قَالَ هَٰذَا رَبِّى فَلَمَّآ أَفَلَ قَالَ لَئِن لَّمْ يَهْدِنِى رَبِّى لَأَكُونَنَّ مِنَ ٱلْقَوْمِ ٱلضَّآلِّينَ (6:77), « Puis, voyant la lune se lever, il dit : “Voici mon Seigneur.” Puis, lorsqu'elle disparut, il dit : “Si mon Seigneur ne me guide pas, je serai certes parmi les gens égarés.” »",
            "فَلَمَّا رَءَا ٱلشَّمْسَ بَازِغَةً قَالَ هَٰذَا رَبِّى هَٰذَآ أَكْبَرُ فَلَمَّآ أَفَلَتْ قَالَ يَٰقَوْمِ إِنِّى بَرِىٓءٌ مِّمَّا تُشْرِكُونَ (6:78), « Puis, voyant le soleil se lever, il dit : “Voici mon Seigneur, celui-ci est plus grand.” Puis, lorsqu'il disparut, il dit : “Ô mon peuple, je désavoue ce que vous associez.” »",
            "إِنِّى وَجَّهْتُ وَجْهِىَ لِلَّذِى فَطَرَ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَ حَنِيفًا وَمَآ أَنَا۠ مِنَ ٱلْمُشْرِكِينَ (6:79), « “J'ai tourné mon visage, en pur croyant, vers Celui qui a créé les cieux et la terre, et je ne suis pas des associateurs.” »",
          ],
        },
        {
          b: "p",
          t: "Plusieurs exégètes, dont Rāzī dans son commentaire, y lisent une argumentation menée contre le peuple d'Ibrāhīm ; d'autres, une quête personnelle. Dans l'une ou l'autre lecture, ce n'est pas une démonstration dialectique au sens de Panis : les rivales sont écartées par un même défaut, et non classées d'après les problèmes qu'elles résolvent. C'est pourtant un cas net de preuve par examen ordonné de positions rivales, voisin de ce que les juristes appellent *al-sabr wa-l-taqsīm* (voir « Rationalité instrumentale, non-contradiction, vérisimilitude »).",
        },
        {
          b: "retenir",
          t: [
            "Pratique et contexte sont deux thèses distinctes : des auteurs confrontent leurs rivales avant d'avancer leur position ; ils le font pour répondre au problème d'une justification sans fondement absolu.",
            "Platon : un savoir sans hypothèse à partir d'hypothèses ; la dialectique y répond sans atteindre le but visé. Le *Ménon* va de la définition naïve à l'opinion droite, avec réserve.",
            "Aristote : l'examen des opinions précède sa thèse dans la *Métaphysique*, la *Physique*, les *Politiques* ; les cinq modes d'Agrippa ne sont pas chez lui. Dumont, Granger, Aubenque et Mansion en donnent quatre lectures ; Panis y voit un procédé de justification.",
            "La démarche traverse toutes les disciplines philosophiques sans être universelle chez tous les auteurs.",
          ],
        },
      ],
    },

    {
      id: "hegel-habermas",
      titre: "Hegel et Habermas : reconstruction rationnelle",
      blocs: [
        {
          b: "p",
          t: "Après Platon et Aristote, la généalogie de la procédure passe par une filiation plus proche : Hegel, lu par Habermas. Panis y voit le même problème, formulé en termes modernes (comment une raison **située** peut-elle prétendre à la validité ?) et une solution qui ressemble à la démonstration dialectique : la **reconstruction rationnelle**. Le chapitre « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » présente le système de Hegel et le savoir absolu ; on s'attache ici à la méthode.",
        },
        { b: "h", t: "Le problème chez Habermas : trois formulations" },
        {
          b: "cartes",
          items: [
            { titre: "Morale et communication (1983, ch. 3)", t: "Toute énonciation « sérieuse » comporte une prétention à la validité, mais aucune fondation ultime n'est possible dans l'état actuel des connaissances. Comment satisfaire à l'exigence de validité sans fondement ultime ?" },
            { titre: "La pensée postmétaphysique (1988)", t: "La validité revendiquée pour des propositions et des normes transcende les lieux et les temps ; pourtant chaque prétention est élevée *ici et maintenant*, dans des contextes déterminés, et acceptée ou rejetée avec des conséquences pratiques. Une raison située ne peut échapper aux conséquences qui lui contestent sans cesse sa prétention à l'universalité." },
            { titre: "Vérité et justification (1999)", t: "Comment concilier la normativité, incontournable du point de vue des participants à une discussion, et la contingence de l'évolution historique et naturelle des formes de vie ? On ne voit pas ce qui autorise à tenir pour vrai un énoncé idéalement justifié dans les limites d'un esprit fini ; l'esprit fini, prisonnier de son présent et de son passé, reste « provincial » à l'égard d'un savoir futur mieux instruit." },
          ],
        },
        {
          b: "p",
          t: "Ces trois formules disent la même chose que le problème de Panis (prétendre à la validité, savoir fini) ; les chapitres « La prétention à la validité et à l'universalité » et « Finitude cognitive et faillibilisme » en détaillent les termes.",
        },
        { b: "h", t: "Hegel lu par Habermas : détranscendantaliser" },
        {
          b: "p",
          t: "Dans *Vérité et justification* (ch. 4, « Manières de détranscendantaliser. De Kant à Hegel et retour »), Habermas décrit ainsi le problème qu'affronte Hegel dans la *Phénoménologie de l'esprit*. Le sujet perçoit, raisonne et agit à travers des concepts de l'entendement ; or ces concepts ne sont pas donnés d'avance dans la conscience, mais **acquis dans l'espace social et le temps historique** : ils ne sont donc pas absolument fondés, mais faillibles. La question devient : comment la conscience peut-elle prétendre à la validité, voire exiger un savoir incontestable et universel (un « savoir absolu »), quand elle est finie, singulière et contingente ? Habermas s'appuie sur un passage de la *Phénoménologie* où la conscience s'avoue « tout à fait contingente, singulière » ; il rapproche aussi la thèse de la genèse des structures de la connaissance de Jean Piaget, dont l'épistémologie génétique tient que la connaissance n'est prédéterminée ni dans les structures du sujet, qui résultent d'une construction continue, ni dans les caractères de l'objet, que seules ces structures permettent de connaître (voir « Constructivisme (Piaget, Vico, radical et trivial) » dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »).",
        },
        {
          b: "def",
          titre: "reconstruction rationnelle (selon la lecture de Habermas)",
          t: "Procédé de justification qui montre que nos critères de rationalité et nos catégories sont issus d'un **processus d'apprentissage** général que tout un chacun peut reconstituer. D'après Habermas, Hegel « reconstruit le chemin » sur lequel *nous* avons appris à faire nôtres les critères et les catégories en vigueur. On ne fonde pas les catégories sur un principe absolu : on montre qu'elles résolvent des problèmes que résolvaient mal leurs prédécesseurs.",
        },
        {
          b: "p",
          t: "On reconnaît ici plusieurs traits de la démonstration dialectique : une succession de positions, chacune comblant les insuffisances de la précédente ; une justification qui est le terme d'un apprentissage ; un résultat indexé sur notre position historique. Habermas pousse la comparaison : il note qu'en histoire de la philosophie, depuis Aristote, il est courant de présenter sa propre théorie comme la solution d'un problème que les devanciers n'avaient fait qu'approcher pas à pas, et que la virtuosité de Hegel est d'avoir exposé toute l'histoire de la philosophie comme un processus d'apprentissage universel aboutissant à son système (*Après Marx*, recueil de 1976).",
        },
        {
          b: "histoire",
          titre: "La négation déterminée et la relève",
          t: "Pour comprendre ce que Panis retient de Hegel et ce qu'il ne retient pas, il faut deux notions de la *Phénoménologie*. La **négation déterminée** désigne le fait qu'une figure de la conscience, quand elle échoue à son propre critère, ne débouche pas sur un néant mais sur une figure nouvelle, déterminée par ce qui a échoué. La **relève** (*Aufhebung*) a trois sens à la fois : supprimer, conserver, élever ; la figure suivante garde ce que la précédente avait de juste. L'exigence que Panis formule pour le critère de préférence (la position meilleure doit reprendre tout ce que la précédente expliquait et que rien n'a contesté) a la même allure que la relève. La différence est que, chez Hegel, le parcours s'achève dans le savoir absolu, tandis que, chez Panis, le terme est toujours provisoire. Rappel : la triade « thèse, antithèse, synthèse » n'est pas la formule de Hegel (voir le piège dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »).",
        },
        { b: "h", t: "Les sciences reconstructrices" },
        {
          b: "p",
          t: "Dans la section 6 de la postface (1973) de *Connaissance et intérêt* (1968), Habermas déclare que les **sciences reconstructrices** prennent la place d'une philosophie transcendantale transformée, c'est-à-dire d'une philosophie qui prend acte du fait que les concepts de l'entendement ne sont ni absolument nécessaires ni universels. Dans la *Logique des sciences sociales*, il écrit qu'en reconstruisant le progrès de la connaissance, accompli sous la forme d'une critique du langage et d'un dépassement progressif de systèmes conceptuels inadéquats, on aboutit à un concept normatif de connaissance en général. Ces sciences reconstruisent un savoir-faire (celui d'un locuteur, d'un enfant qui acquiert un jugement moral) pour en dégager les règles. La reconstruction est donc à la fois **historique** (elle suit l'ordre d'un apprentissage) et **systématique** (elle dégage des normes) ; Habermas parle d'« historiographie reconstructive ».",
        },
        {
          b: "piege",
          titre: "Reconstruire n'est pas décrire",
          t: "Une reconstruction rationnelle n'est pas un récit fidèle de ce qui s'est passé. Elle retient les problèmes rencontrés par chaque position et les solutions apportées, en laissant de côté les éléments contingents et subjectifs. Lakatos parle d'histoire « distillée ». La section suivante distingue ce procédé d'une histoire des idées et d'une biographie intellectuelle.",
        },
        { b: "h", t: "Quatre dialectiques, et une cinquième voie" },
        {
          b: "p",
          t: "Panis conclut son examen de Platon, d'Aristote et de Habermas ainsi : chacun introduit un discours dialectique **pour résoudre le problème de la justification en situation de finitude**, donc comme procédure de preuve, universelle dans les limites de nos connaissances. Leurs conceptions diffèrent pourtant, et leur pratique réelle correspond mieux à la démonstration dialectique que leur théorie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Platon", t: "Dialectique **absolutiste** : elle prétend remonter à l'anhypothétique, au bien, au principe du tout. Elle n'y parvient pas, mais hiérarchise des positions." },
            { titre: "Aristote", t: "Procédure **formelle** : elle n'évalue les positions que par les lieux communs du discours (*topoï*), non par leur adéquation aux faits ; une position est dialectiquement valide si elle ne rencontre aucune objection quant aux lieux (tout ou rien). Dans ses ouvrages pourtant, il compare aussi des contenus." },
            { titre: "Hegel et Habermas", t: "Reconstruction d'un processus d'apprentissage pour justifier nos critères de rationalité, en consentant à la finitude de la conscience. Chez Hegel le parcours aboutit au savoir absolu ; chez Habermas la prétention est située et faillible." },
            { titre: "Panis", t: "Démonstration comparative qui tient compte de **tous** les problèmes d'une position (formels, empiriques, justification, reconnaissance), qui aboutit à un « meilleur » toujours provisoire, et qui s'applique à elle-même." },
            { titre: "Popper, voie différente", t: "Le même problème (fonder du général sur du fini) ne conduit pas nécessairement à la démonstration dialectique : Popper y répond par la falsification et la corroboration, puis par la vérisimilitude." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Habermas pose le problème d'une raison située, dont la validité transcende les contextes mais est toujours revendiquée dans un contexte.",
            "Selon Habermas, Hegel y répond en reconstruisant le processus d'apprentissage par lequel nos critères et catégories ont été acquis : justification par reconstruction, non par fondation absolue.",
            "Les sciences reconstructrices remplacent la philosophie transcendantale ; la reconstruction est à la fois historique et systématique, et non descriptive.",
            "Platon (absolutiste), Aristote (formel, par les lieux), Habermas (reconstruction) et Panis (comparaison complète, provisoire) répondent au même problème ; Popper en donne une autre réponse.",
          ],
        },
      ],
    },

    {
      id: "fonctions",
      titre: "Fonctions et interprétations erronées du discours dialectique",
      blocs: [
        {
          b: "p",
          t: "On peut objecter à la thèse que l'exposé successif de positions concurrentes ne joue pas nécessairement un rôle de preuve. Il existerait un « discours dialectique », qui compare des positions dans l'ordre d'un apprentissage, dont la démonstration ne serait qu'une application particulière ; les exemples de la section précédente ne seraient alors pas des démonstrations, et leur portée serait limitée. Panis passe en revue les interprétations possibles de ce discours : celles qu'il juge erronées, puis les fonctions qu'il juge légitimes. Le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » donne la définition du discours dialectique et de la démonstration (le premier est un genre plus large que la seconde) ; on étudie ici les usages.",
        },
        { b: "h", t: "Histoire des idées ou démonstration ?" },
        {
          b: "def",
          titre: "histoire des idées, démonstration dialectique",
          t: "L'**histoire des idées** décrit la succession des théories telle qu'elle a eu lieu. La **démonstration dialectique** hiérarchise des positions selon un critère pour établir laquelle est rationnellement acceptable. Le matériau est le même (des positions concurrentes, anciennes et contemporaines) ; la fonction diffère : décrire d'un côté, juger de l'autre.",
        },
        {
          b: "p",
          t: "Panis insiste : la démonstration dialectique fonde une position en montrant qu'elle est le terme, toujours provisoire, d'un processus d'apprentissage incluant la plupart des positions concurrentes connues. Elle ressemble parfois à une description historique de l'évolution d'une théorie ; il ne faut pas s'y tromper, elle est une procédure de preuve. Une raison empêche d'ailleurs de la confondre avec l'histoire : l'histoire réelle d'une théorie ne suit pas toujours l'ordre d'un apprentissage ; elle connaît des régressions, des stagnations, des progrès soudains. Un exposé qui décrirait l'histoire réelle serait une histoire « idéale » ou « distillée » (Lakatos). Et, de fait, les ouvrages qui pratiquent la démarche ne suivent pas toujours l'ordre chronologique : selon Panis, Habermas y examine Gibbard et Tugendhat (XXe siècle) avant Kant (XVIIIe).",
        },
        {
          b: "p",
          t: "Cela n'interdit pas qu'un exposé dialectique serve aussi à **mettre en contexte** une position, en cernant les enjeux et les difficultés auxquels elle répondait. Habermas observe lui-même qu'il prend souvent la forme d'une narration. Mais la narration, ici, ne renvoie pas au monde de la réalité historique ; elle renvoie au monde idéal des processus d'apprentissage, de sorte que le discours, de forme descriptive, effectue en réalité un **jugement normatif**.",
        },
        { b: "h", t: "Première interprétation erronée : la généalogie critique" },
        {
          b: "p",
          t: "Puisque le discours dialectique présente la dernière position comme le résultat de la critique des autres, on pourrait croire qu'il opère une **généalogie critique**, une déconstruction ou une démystification de cette dernière position, sur le modèle de la critique psychanalytique ou matérialiste. Les références sont celles de la Théorie critique : Horkheimer (*Théorie traditionnelle et théorie critique*, 1937), Habermas (*Connaissance et intérêt*, sur la critique psychanalytique du sens chez Freud et sur la réduction nietzschéenne des intérêts de connaissance), Heidegger (la « destruction » de l'histoire de l'ontologie dans *Être et temps*, 1927), Nietzsche (*La généalogie de la morale*, 1887).",
        },
        {
          b: "p",
          t: "Cette interprétation est fausse, dit Panis, car elle supposerait que la position qui clôt l'exposé n'est pas défendue par son auteur. C'est le contraire : la dernière position comble une partie au moins des insuffisances des autres, sans que celles-ci résolvent un seul de ses propres problèmes, et elle entraîne l'**adhésion rationnelle** de l'auteur, malgré ses insuffisances éventuelles. Un exposé qui démystifie une thèse la met à distance ; un exposé qui la défend par comparaison l'assume.",
        },
        {
          b: "piege",
          titre: "Genèse et validité",
          t: "La généalogie critique est exposée au **sophisme génétique** : déduire la fausseté d'une thèse de la bassesse ou de la contingence de ses origines (voir « Les sophismes : les reconnaître, y répondre »). Nietzsche ne commet pas nécessairement cette erreur, mais le piège est là. C'est une raison de plus de distinguer la généalogie, qui explique d'où vient une thèse, de la démonstration, qui établit si elle tient.",
        },
        { b: "h", t: "Deuxième interprétation erronée : le récit de l'enquête" },
        {
          b: "p",
          t: "L'usage de la première personne dans certains discours dialectiques (les *Méditations métaphysiques* de Descartes, 1641) suggère qu'on assiste à l'évolution de la pensée de l'auteur au fil de ses lectures et de ses découvertes. Lakatos adopte explicitement cette perspective dans *Preuves et réfutations* : il étudie la thèse selon laquelle les mathématiques non formelles progressent par amélioration incessante des conjectures, grâce à la spéculation et à la critique, et non par accroissement continu de théorèmes indubitables. Son dialogue, entre un professeur et sa classe, part de la conjecture d'Euler sur les polyèdres (relation entre le nombre de sommets, d'arêtes et de faces).",
        },
        {
          b: "p",
          t: "Panis conteste cette lecture pour deux raisons. D'abord, une recherche réelle suit rarement l'ordre d'un apprentissage ; elle tâtonne, recule, bondit. Un exposé qui prétendrait la décrire serait faux. Ensuite, la succession dialectique est, par le critère de préférence, une succession **rationnelle** : tout sujet rationnel qui connaîtrait les mêmes positions serait amené à la même succession et à la même conclusion. Une biographie intellectuelle décrit au contraire un parcours personnel auquel le lecteur ne s'identifie que de façon contingente. Les *Méditations* de Descartes sont, dans cette perspective, une reconstruction rationnelle du processus d'apprentissage que tout sujet rationnel peut parcourir, non une biographie ; *Preuves et réfutations* est de même, selon Lakatos lui-même, une reconstruction rationnelle (une histoire « distillée »). La *Quête inachevée* de Popper est, à l'inverse, une biographie intellectuelle, car les événements relatés incluent les erreurs et errements de l'auteur, pour la plupart idiosyncrasiques.",
        },
        {
          b: "rem",
          titre: "à propos de la conjecture d'Euler",
          t: "Certains présentent la conjecture d'Euler comme portant sur les polyèdres « réguliers » : ce n'est pas exact. Elle affirme que, pour un polyèdre (convexe, dans sa version courante), le nombre de sommets moins celui des arêtes plus celui des faces vaut deux. L'ouvrage de Lakatos part précisément du fait que cette relation, qui semble s'appliquer à tous les polyèdres, admet des contre-exemples dont on discute la nature.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "*Al-Munqidh min al-ḍalāl* (« Celui qui délivre de l'égarement »), que Ghazālī rédige au début du XIIe siècle, raconte à la première personne un parcours à travers les voies du savoir : les théologiens (*mutakallimūn*), les philosophes (*falāsifa*), les ismaéliens (*taʿlīmiyya*), les soufis. Il est à la fois récit d'une crise personnelle et examen de positions rivales, et pose exactement la question de ce chapitre : est-ce une biographie ou une reconstruction ? La réponse n'est pas univoque ; elle montre, mieux qu'un schéma, qu'un même texte peut remplir les deux fonctions.",
        },
        { b: "h", t: "Les fonctions légitimes de la reconstruction" },
        {
          b: "p",
          t: "L'exposé de forme dialectique n'est donc ni une histoire de la théorie ni le récit d'une enquête : c'est une **reconstruction rationnelle** de la succession réelle des positions dans l'ordre d'un apprentissage. À quoi sert-elle, outre la fonction probatoire ? Panis dégage plusieurs fonctions, divergentes et légitimes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fonction herméneutique", t: "Reconstruire ne retient que les problèmes et les solutions, sans les humeurs, rivalités et errements contingents. On y distingue mieux l'**histoire interne** (l'évolution conceptuelle, de Newton à la relativité générale, pour reprendre la terminologie de Lakatos) et l'**histoire externe** (les causes contingentes). La reconstruction fournit un point de vue normatif pour repérer les régressions : si un développement est une avancée, on en cherchera les causes rationnelles ; si c'est une régression, on cherchera des causes non rationnelles, comme les préjugés ou les blocages personnels. Exemple de Panis : les réticences, momentanées, d'Einstein à l'égard des abstractions géométriques de Minkowski." },
            { titre: "Fonction didactique", t: "Du fait qu'il décrit un apprentissage idéal, le discours dialectique rend la thèse accessible à un public profane ou hostile. Duhem écrit que la méthode historique est la méthode légitime, sûre et féconde pour préparer l'esprit à recevoir une hypothèse physique (*La théorie physique*, 1906) ; Mach dit de même de la mécanique (1883). Les dialogues du *Ménon* (Socrate et l'esclave) et de *Preuves et réfutations* (le professeur et sa classe) l'illustrent." },
            { titre: "Fonction heuristique", t: "La reconstruction esquisse le modèle d'une recherche idéale, un « protocole heuristique », qu'on pourrait confier à des chercheurs ou à des machines : découvrir des positions meilleures en confrontant des positions existantes selon le critère de préférence." },
            { titre: "Fonction rhétorique", t: "Placer la position défendue au terme d'un processus incluant les théories les plus connues l'inscrit dans la lignée des grands auteurs, donc lui donne de l'autorité ; la confrontation de positions qui toutes prétendent être meilleures crée une tension qui retient l'attention. Ce renforcement est non rationnel, et ne remplace pas la preuve." },
          ],
        },
        {
          b: "piege",
          titre: "La démonstration dialectique n'est pas une logique de la découverte",
          t: "Il faut écarter un malentendu. Les règles rationnelles de la recherche existent, mais elles ne suffisent pas à rendre compte de la découverte, qui résulte le plus souvent du hasard, d'erreurs, d'intuitions, de rêveries, de convictions métaphysiques, d'intérêts, auxquels s'ajoutent les conditions biologiques et socioculturelles du savant. Feyerabend (*Adieu la raison*, 1987) va jusqu'à dire que l'entreprise scientifique est plus proche des arts que ne l'ont cru les vieux logiciens. Quand le discours dialectique remplit la fonction de démonstration, il vise seulement l'**acceptabilité rationnelle d'une position déjà existante** : il ne produit pas de position nouvelle. Il n'impose aucune théorie de la recherche ; il n'interdit pas non plus de travailler avec une position qu'on juge inférieure, si l'on pense qu'elle peut aider à trouver mieux (cas évoqué par John Watkins dans *Science and Scepticism*, 1984). Toulmin et Lakatos disent la même chose : la logique est rétrospective et justificative, la méthodologie normative évalue des solutions déjà données plutôt qu'elle n'en prescrit.",
        },
        { b: "h", t: "Les fonctions de l'exposé des opinions chez Aristote, d'après Mansion" },
        {
          b: "p",
          t: "Panis cite, pour montrer la variété des interprétations possibles, les fonctions que Suzanne Mansion reconnaît à l'exposé et à la critique des philosophies antérieures dans l'œuvre d'Aristote (1961). Telles que Panis les rapporte, elles sont au nombre de six.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Confirmer** la théorie défendue par Aristote.",
            "**Établir l'originalité** de sa théorie.",
            "**Montrer l'insuffisance** des autres théories, soit dans la formulation du problème, soit dans la solution.",
            "**Préciser ce qu'il reste à découvrir.**",
            "**Clarifier une problématique.**",
            "**Clarifier sa propre pensée** en la confrontant aux opinions de ses prédécesseurs : c'est, selon Mansion, la fonction principale.",
          ],
        },
        {
          b: "p",
          t: "Aucune de ces fonctions n'exclut la fonction probatoire ; Panis leur ajoute simplement celle-ci. Le rôle de la forme dialogique chez Galilée (le *Dialogue sur les deux grands systèmes du monde*, 1632) fait lui aussi l'objet de controverses : Marta Spranzi y discute les parts de la rhétorique, de la dialectique et de la démonstration, et Feyerabend (*Contre la méthode*, 1975) conteste l'interprétation rationaliste de ce dialogue.",
        },
        { b: "h", t: "Les vertus du chercheur" },
        {
          b: "p",
          t: "Comme les règles de la démonstration dialectique ne la rendent pas mécanique (voir la section « Limites et portée »), Panis compense leur insuffisance par des **vertus personnelles**, des « normes d'honnêteté intellectuelle », qu'il ajoute à celles qu'on reconnaît à la recherche scientifique en général. Chaque étape de la méthode en appelle une.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Collecter les positions : curiosité et érudition", t: "Les positions viennent de l'imagination du chercheur, mais aussi des positions existantes, dans toutes les disciplines et à toutes les époques. À la différence de l'épistémologie de la recherche de Popper, qui met en avant l'innovation, cette épistémologie invite à regarder le passé : l'ouverture d'esprit et l'érudition sont des vertus de « l'honnête homme » et de qui veut mener une démonstration. Mais une seule position pourra être retenue : il faut concilier ouverture et intransigeance." },
            { titre: "Sélectionner : courage", t: "Il faut se mesurer aux adversaires les plus forts, ceux qui peuvent le plus remettre en cause la position défendue. En termes sportifs, un « esprit de compétition »." },
            { titre: "Comparer : impartialité et humilité", t: "Le critère exige qu'on décrive exactement tous les problèmes de sa propre position et qu'on admette, s'il le faut, qu'ils sont résolus ailleurs." },
          ],
        },
        {
          b: "p",
          t: "Panis s'appuie sur des devanciers. Charles S. Peirce (*Pragmatisme et sciences normatives*, traduction française de 2003) écrit que l'induction exige une habitude de **probité**, que le **zèle** est essentiel, et que celui qui veut vraiment faire quelque chose en science doit préférer la vérité à son intérêt et à sa vanité personnels. Pierre Duhem (*La théorie physique*, 1906) note que la logique ne marque pas avec précision le moment où une hypothèse insuffisante doit céder la place à une autre : c'est l'affaire du bon sens, que les passions et les intérêts troublent, et que la vanité du physicien, trop indulgent pour son système, trop sévère pour celui d'autrui, entrave. Il rappelle avec Claude Bernard que la critique expérimentale d'une hypothèse est subordonnée à des conditions morales : il faut être un juge impartial et loyal. Linda Zagzebski (*Virtues of the Mind*, 1996) en a fait le fondement d'une épistémologie des **vertus intellectuelles**, qui prend pour notion première non la croyance justifiée mais l'agent qui pense bien.",
        },
        {
          b: "p",
          t: "Ces vertus peuvent être entretenues par des **institutions** : les bibliothèques et les musées conservent les positions existantes ; l'élaboration de positions concurrentes est favorisée par les groupes de recherche, les forums, les laboratoires. Panis renvoie ici à Francis Bacon (*Du progrès et de la promotion des savoirs*, 1605) et à la Royal Society, qui reçoit sa charte royale en 1662 et s'en inspire. Elles requièrent une volonté politique : une démonstration dialectique n'est pas seulement un acte individuel.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Les traités d'*ādāb al-baḥth wa-l-munāẓara* insistent eux aussi sur l'éthique de celui qui discute : chercher la vérité plutôt que la victoire, ne pas déformer la thèse de l'adversaire. L'équivalent de l'impartialité de Panis est ce qu'on appelle l'équité (*inṣāf*). Pour cette éthique et ses règles, voir « Débattre : l'art de la controverse ».",
        },
        {
          b: "retenir",
          t: [
            "L'histoire des idées décrit ; la démonstration dialectique juge. L'exposé dialectique suit l'ordre idéal d'un apprentissage, non le cours réel de l'histoire.",
            "Deux interprétations erronées : la généalogie critique (qui démystifie une thèse que l'auteur ne défend pas ; elle risque le sophisme génétique) et le récit d'enquête (qui confond reconstruction rationnelle, reproductible par tout sujet rationnel, et biographie intellectuelle).",
            "Fonctions légitimes de la reconstruction : probatoire, herméneutique (histoire interne et externe), didactique, heuristique, rhétorique. Mais la démonstration dialectique n'est pas une logique de la découverte.",
            "La démarche suppose des vertus (curiosité, courage, impartialité, humilité, probité, zèle) que des institutions peuvent entretenir.",
          ],
        },
      ],
    },

    {
      id: "bonnes-raisons",
      titre: "Bonnes raisons et éclatement de la rationalité",
      blocs: [
        {
          b: "p",
          t: "La logique étudie le raisonnement, et s'inscrit donc dans une théorie plus générale de la **raison**. La question que pose Panis en seconde moitié de sa thèse est celle-ci : que change la redéfinition des procédés logiques (la démonstration dialectique à côté de la déduction) à la théorie de la raison ? Pour y répondre, il faut d'abord un vocabulaire.",
        },
        { b: "h", t: "La chaîne de définitions" },
        {
          b: "def",
          titre: "raisons, bonnes raisons",
          t: "Les **raisons** sont des propositions qui visent à établir l'adéquation d'une position avec ses prétentions à la validité. Les **bonnes raisons** sont celles qui y parviennent. (Pour les prétentions à la validité et à la justification : voir « La prétention à la validité et à l'universalité ».)",
        },
        {
          b: "def",
          titre: "raison",
          t: "La **raison** est la faculté de reconnaître ou de produire des bonnes raisons.",
        },
        {
          b: "def",
          titre: "rationnel",
          t: "Est **rationnel** un être doué de cette faculté, mais aussi tout ce qui est fondé sur de bonnes raisons ou s'y conforme : des propositions, des actions, des artefacts. Un individu peut donc être dit rationnel soit par sa **capacité** à produire ou reconnaître des raisons, soit par la **conformité** de ses actions, discours et œuvres à de bonnes raisons.",
        },
        {
          b: "def",
          titre: "rationalité",
          t: "La **rationalité** désigne, très largement, l'ensemble des bonnes raisons que reconnaît ou produit la raison, qu'il s'agisse de simples propositions ou de raisonnements. Dans cette terminologie, un individu qui agit ou soutient des opinions de façon dogmatique, sans pouvoir les justifier, est dit **irrationnel**, et l'on peut même douter qu'il possède la faculté de raison.",
        },
        {
          b: "rem",
          titre: "d'autres emplois du mot « rationnel »",
          t: "Le mot a de nombreux emplois dans la littérature. On distingue couramment la rationalité **théorique** (celle des croyances) de la rationalité **pratique** (celle des actions) ; Herbert Simon (*Models of Man*, 1957) oppose à la rationalité optimisatrice de l'économie classique une rationalité **limitée**, celle d'un agent qui ne dispose que d'informations et de capacités de calcul bornées ; Max Weber, on le verra plus loin, distingue la rationalité en finalité de la rationalité en valeur ; Habermas (*Théorie de l'agir communicationnel*, 1981) oppose la rationalité cognitive-instrumentale à la rationalité communicationnelle. La définition de Panis est plus large : elle couvre ces emplois en les ramenant à la notion de bonne raison.",
        },
        { b: "h", t: "L'objection du hasard : une première expérience de pensée" },
        {
          b: "p",
          t: "Cette définition est encore trop faible. Elle ne distingue pas le comportement rationnel de celui d'un fou, ou d'un automate qui avancerait des arguments, mais **au hasard**. Il faut donc dire ce que sont des *bonnes* raisons : sans critère, le hasard argumentatif passerait pour rationnel.",
        },
        {
          b: "def",
          titre: "expérience de pensée",
          t: "Une **expérience de pensée** est une situation imaginée, parfois irréalisable, qu'on construit pour éprouver une définition ou une théorie : on se demande si elle donne un résultat acceptable dans ce cas. Elle permet de tester un concept sur des situations parfaitement inédites, qu'aucune observation n'aurait fournies.",
        },
        {
          b: "ex",
          titre: "des expériences de pensée célèbres",
          t: "Galilée imagine deux corps liés, un lourd et un léger, pour montrer que les corps lourds ne tombent pas plus vite ; les cas de Gettier, dans « Savoir, croyance, vérité : définir la connaissance », éprouvent la définition de la connaissance ; le Malin Génie, dans « Scepticisme, doute et relativisme », éprouve la prétention à la certitude. L'« automate qui argumente au hasard » est de même une expérience de pensée : il sert à tester la définition « est rationnel ce qui avance des raisons ». Panis la rencontre aussi à propos de la méthode d'Austin (voir « Définir, nommer, employer les mots » dans la philosophie du langage), où l'on teste la définition d'un terme sur des cas inédits.",
        },
        { b: "h", t: "Autant de rationalités que de prétentions ?" },
        {
          b: "p",
          t: "Chaque type de prétention à la validité possède ses propres critères de satisfaction, et détermine ainsi ses propres bonnes raisons. Un théorème mathématique ne se justifie pas comme une théorie biologique du développement des cellules ; une loi juridique ne se justifie pas comme une loi physique. Si la rationalité est l'ensemble des bonnes raisons, et si celles-ci sont aussi variées que les prétentions à la validité, il y a **autant de types de rationalité** : mathématique, juridique, physique, technique.",
        },
        { b: "h", t: "Première source d'éclatement : l'irréductibilité des domaines" },
        {
          b: "p",
          t: "Plus encore, certaines bonnes raisons sont **irréductibles** les unes aux autres. Dans l'état actuel des connaissances, on ne peut pas subsumer les raisons qui justifient les lois juridiques sous celles qui justifient les lois de la matière, ni l'inverse. On assiste à un **éclatement** de la rationalité : à chaque domaine (juridique, physique, technique…) sa rationalité propre, sans unification possible. C'est la position **contextualiste** du chapitre « Scepticisme, doute et relativisme ». Stephen Stich a donné un titre voisin à un livre sur l'évaluation des processus cognitifs (*The Fragmentation of Reason*, 1990) : le problème est parent, le propos n'est pas le même.",
        },
        { b: "h", t: "Seconde source : la rationalité dépend du contexte cognitif" },
        {
          b: "p",
          t: "Un individu, un comportement ou un discours est rationnel s'il se rapporte à de bonnes raisons. Or, à cause de la finitude, les bonnes raisons **évoluent** : elles sont susceptibles d'être complétées ou remises en cause. Ce qui est rationnel à un moment peut ne plus l'être plus tard. La rationalité dépend donc non seulement des prétentions à la validité, mais, pour chacune, des **données disponibles à tel moment** : du contexte cognitif.",
        },
        {
          b: "p",
          t: "Il en résulte une distinction importante entre deux perspectives. Un comportement conforme aux meilleures raisons disponibles à son moment reste **rationnel**, même s'il nous paraît aujourd'hui irrationnel, à la lumière de données nouvelles. Un scientifique occidental ne peut rationnellement adopter le comportement d'un sorcier qui invoque la pluie en chantant ; mais il peut juger rationnel ce sorcier, si celui-ci se fonde sur les meilleures raisons dont il dispose. De même, les adultes ne peuvent rationnellement adopter certains comportements d'enfants, mais peuvent juger rationnels ces comportements si l'enfant s'appuie sur ses meilleures raisons. Un même discours ou comportement peut donc être **rationnel et irrationnel à la fois pour un même individu**, selon le point de vue qu'il adopte : celui de l'agent (ses raisons à lui) ou le sien (nos raisons à nous).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Rationalité de l'agent", t: "Un agent est rationnel s'il agit selon les meilleures raisons dont **il** dispose. Le sorcier, l'enfant, le savant d'un siècle passé peuvent ainsi l'être." },
            { titre: "Rationalité que nous pouvons adopter", t: "Nous ne pouvons rationnellement agir que selon les meilleures raisons dont **nous** disposons. Nous ne pouvons pas imiter le rituel de la pluie ou l'argument d'un enfant." },
          ],
        },
        {
          b: "histoire",
          titre: "Le principe de charité et le débat sur la rationalité des autres",
          t: "Cette double perspective justifie, selon Panis, une application plus large du **principe de charité** : devant un discours ou un comportement étrange, on doit d'abord supposer qu'autrui agit rationnellement ; s'il se révèle irrationnel *pour nous*, on continue de supposer qu'il se fonde sur les meilleures raisons dont il dispose. Le principe est associé à Donald Davidson (*Enquêtes sur la vérité et l'interprétation*, trad. 1993) ; Panis cite aussi John Watkins (« Imperfect Rationality », 1970) et Martin Hollis (« Reason and Ritual », 1968). Le débat plus ancien sur la rationalité des croyances « primitives » part d'Edward Evans-Pritchard (étude des oracles et de la sorcellerie chez les Azandé, 1937) et de Peter Winch (« Understanding a Primitive Society », 1964), et se prolonge dans les recueils dirigés par Bryan Wilson (*Rationality*, 1970) puis par Martin Hollis et Steven Lukes (*Rationality and Relativism*, 1982).",
        },
        { b: "h", t: "Le contextualisme fort et le relativisme de la rationalité" },
        {
          b: "p",
          t: "Ces deux éclatements conduisent à un **contextualisme fort** : s'il n'y a de bonnes raisons que **locales** (dans l'espace et le temps), et irréductibles les unes aux autres, alors ce qui est rationnel pour l'un est irrationnel pour les autres, et les domaines ne pourraient ni se comprendre ni communiquer. Max Weber en fournit une version dans *Économie et société* (publié après sa mort, 1921-1922) : du point de vue de la rationalité en finalité, la rationalité en valeur reste toujours affectée d'une irrationalité, et d'autant plus que la valeur est posée comme plus absolue. Un jugement externe sur une croyance ou une pratique ne serait plus possible.",
        },
        {
          b: "piege",
          titre: "Les slogans du relativisme de la rationalité",
          t: "Face à une critique, un relativiste peut répondre : « Chacun sa rationalité, chacun ses raisons », « Vous ne pouvez pas comprendre », « Ceci est votre logique, pas la mienne ». Ces réponses **ferment la discussion** : tout serait rationnel, pourvu qu'on se place du « bon » point de vue. On remarquera que l'énoncé « chacun sa logique » est lui-même une affirmation qui prétend valoir au-delà de qui la profère. Plusieurs solutions ont été proposées pour fédérer les rationalités sous une **rationalité minimale commune** et rendre possible la critique des croyances ou pratiques étrangères : les deux sections suivantes les examinent. Pour l'étude générale du relativisme (arguments, autoréfutation, réplique sophistiquée), voir « Scepticisme, doute et relativisme ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: [
            "Le Coran demande des raisons à ceux qui se réclament d'une autre communauté (2:111, texte arabe dans « Débattre : l'art de la controverse ») : « Ils ont dit : “N'entrera au Paradis que celui qui est juif ou chrétien.” Telles sont leurs chimères. Dis : “Apportez votre preuve, si vous êtes véridiques.” » Le verset présuppose qu'il existe une preuve (*burhān*) que des interlocuteurs de communautés différentes peuvent reconnaître comme telle, donc une rationalité minimale commune : c'est l'inverse de « chacun sa logique ».",
            "La tradition n'est pourtant pas unanime sur l'universalité de la logique. Ghazālī ouvre son *Mustaṣfā* (traité de fondements du droit, début du XIIe siècle) par une introduction de logique, et affirme que qui ne la maîtrise pas ne peut avoir confiance dans ses connaissances ; Ibn Taymiyya (*Al-radd ʿalā al-manṭiqiyyīn*, la « Réfutation des logiciens », XIVe siècle) en critique les définitions et en conteste la nécessité. Voir « Le manṭiq : histoire et place » dans « La logique arabe classique (manṭiq) ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "Raisons (propositions qui établissent l'adéquation d'une position à ses prétentions), bonnes raisons (celles qui y parviennent), raison (faculté), rationnel (par capacité ou par conformité), rationalité (ensemble des bonnes raisons).",
            "Sans critère de la *bonté* des raisons, un automate qui argumente au hasard passerait pour rationnel. L'expérience de pensée sert à éprouver une définition.",
            "Éclatement 1 : à chaque type de prétention ses bonnes raisons, irréductibles entre domaines. Éclatement 2 : les bonnes raisons dépendent du contexte cognitif ; on distingue la rationalité de l'agent (ses meilleures raisons) de celle que nous pouvons adopter (les nôtres).",
            "Conséquence : le contextualisme fort, qui rend la critique externe impossible. Les slogans relativistes ferment la discussion ; on cherche une rationalité minimale commune.",
          ],
        },
      ],
    },

    {
      id: "trois-solutions",
      titre: "Rationalité instrumentale, non-contradiction, vérisimilitude",
      blocs: [
        {
          b: "p",
          t: "Si les bonnes raisons sont locales et irréductibles, comment critiquer des pratiques étrangères ? Panis examine trois solutions, qui cherchent chacune un **critère commun de rationalité** : la rationalité instrumentale, la non-contradiction (sous deux formes) et sa propre solution, la démonstration dialectique. Chaque solution est mise à l'épreuve de la méthode même : on regarde ce qu'elle résout, ce qu'elle laisse non résolu.",
        },
        { b: "h", t: "Solution 1 : la rationalité instrumentale" },
        {
          b: "def",
          titre: "rationalité instrumentale",
          t: "Est **rationnel**, selon cette solution, ce qui permet d'atteindre le but recherché, quel qu'il soit, avec le maximum de gains et le minimum de coûts : ce qui est **performant**. Une action, une croyance ou un artefact est rationnel s'il est le moyen le plus efficace d'une fin donnée.",
        },
        {
          b: "p",
          t: "L'idée a une longue histoire. On la rattache à Hobbes, pour qui raisonner c'est calculer (*Léviathan*, ch. 5), et à Hume, pour qui la raison est l'esclave des passions et ne fixe pas les fins, seulement les moyens (*Traité de la nature humaine*, II, 3, 3) ; elle prend sa forme moderne dans la théorie de la décision (von Neumann et Morgenstern, 1944) et dans la sociologie de Max Weber. Dans *Économie et société*, Weber distingue quatre types d'action sociale : rationnelle **en finalité** (les moyens sont choisis pour atteindre un but), rationnelle **en valeur** (l'action est faite pour une valeur, sans égard aux conséquences), **affectuelle** et **traditionnelle**. L'action strictement rationnelle en finalité sert de **type idéal** : on comprend l'action réelle comme une déviation à l'égard de ce qu'un comportement purement rationnel aurait produit. Max Horkheimer (*Éclipse de la raison*, 1947) a nommé « raison instrumentale » le triomphe de cette conception dans la société moderne et l'a critiquée, thème que reprennent les épistémologies du point de vue situé (voir, dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie », la section « Pragmatisme et injustices épistémiques »).",
        },
        {
          b: "p",
          t: "L'**avantage** est net : cette rationalité est **neutre** à l'égard des buts, car elle n'en présuppose aucun, et elle évite ainsi le relativisme (on peut dire qu'un moyen est plus performant qu'un autre quel que soit le but). Elle semble pouvoir s'appliquer à tous les domaines sans nier leurs différences.",
        },
        { b: "h", t: "L'objection : un dilemme sur les buts" },
        {
          b: "cartes",
          items: [
            { titre: "Si les buts sont restreints (par exemple égoïstes)", t: "Alors la rationalité instrumentale vaut sans doute pour l'économie, bien qu'on y observe aussi des comportements altruistes ; elle ne vaut pas pour la science, où les exigences de cohérence interne, de justification, d'acceptabilité peuvent contredire les ambitions personnelles du chercheur. Elle n'unifie donc pas les types de rationalité." },
            { titre: "Si les buts incluent tous les types de prétention", t: "Si les variables recouvrent toutes les prétentions à la validité, la rationalité instrumentale n'apporte rien de nouveau aux définitions précédentes : tout au plus étend-elle au domaine de l'action l'idée que les bonnes raisons montrent l'adéquation d'une proposition à ses prétentions." },
          ],
        },
        {
          b: "p",
          t: "Reste un second problème : il faut encore **justifier qu'un moyen atteint effectivement la fin**, ou l'atteint mieux que d'autres. Or un contextualiste répondra que ces raisons dépendent du but, du domaine d'application et surtout de l'information disponible. On retrouve le problème de départ, une définition non relativiste des bonnes raisons. La rationalité instrumentale est donc contrainte d'inclure d'autres types de rationalité pour définir ses propres règles. Panis ne la **rejette** pas : il la précise, comme la suite le montre.",
        },
        {
          b: "histoire",
          titre: "Dewey : la rationalité comme relation entre moyens et conséquences",
          t: "John Dewey (*Logique : la théorie de l'enquête*, 1938) écrit que la raisonnabilité est une affaire de relation entre moyens et conséquences : il n'est pas raisonnable de poser des fins sans lien avec les moyens dont on dispose, ni de négliger les obstacles ; la rationalité abstraite est l'idée généralisée de la relation moyen-conséquence. Panis (qui cite l'édition française) en tire un argument : c'est en partant d'une telle relation qu'on a invalidé la prétention à la validité **universelle**, car elle est une « fin » qu'aucun « moyen » actuel ne permet d'atteindre (voir « Finitude cognitive et faillibilisme »).",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La rationalité par les fins joue un rôle central dans l'éthique de Fakhr al-Dīn al-Rāzī, qui définit la valeur par la fin et fonde l'obligation sur la considération prudentielle des conséquences : voir « Rāzī conséquentialiste : valeur subjective, obligation et maṣlaḥa » dans le domaine « Morale et métaéthique ». Le dilemme de Panis s'y applique : un critère d'efficacité sans but fixé ne départage pas des conceptions du bien ; il faut décider *quelles* fins comptent.",
        },
        { b: "h", t: "Solution 2 : la non-contradiction" },
        {
          b: "p",
          t: "Seconde idée : définir la rationalité par le principe de non-contradiction. Toute proposition prétend à la non-contradiction interne (voir « La prétention à la validité et à l'universalité »), et cette prétention se satisfait par la logique déductive. Le contenu des bonnes raisons varierait d'une prétention à l'autre, mais toutes obéiraient en dernière instance aux principes de la logique déductive : **diversité des contenus, identité de l'articulation**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Version forte : la déductibilité", t: "Les bonnes raisons doivent être déductibles. Elle échoue : la logique déductive est insuffisante et d'application limitée, elle ne rend notamment pas compte des raisonnements risqués (induction, prédiction, abduction). Voir « La déduction et ses limites (Gödel) » dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »." },
            { titre: "Version souple : l'absence de contradiction", t: "Les bonnes raisons ne doivent pas se contredire entre elles. Ce critère s'applique aussi aux raisonnements risqués (la conclusion n'est pas déductible des prémisses, mais ne les contredit pas) et à des théories irréductibles l'une à l'autre : les bonnes raisons de la tectonique des plaques et celles de la théorie de l'évolution des espèces ne sont pas déductibles les unes des autres, mais ne se contredisent pas." },
          ],
        },
        { b: "h", t: "L'objection : une cohérence trop permissive" },
        {
          b: "p",
          t: "Plusieurs **ensembles concurrents** de positions non contradictoires peuvent coexister. La théorie de l'évolution ne contredit pas la tectonique des plaques ; Panis ajoute que c'est aussi le cas de la théorie créationniste. (Cette dernière affirmation est discutable : un créationnisme de la Terre jeune est en tension avec les échelles de temps de la géologie, et ne devient cohérent qu'au prix d'hypothèses auxiliaires, comme celle de Philip Gosse en 1857, selon laquelle la Terre aurait été créée avec l'apparence d'un passé. Mais cela renforce l'objection plus qu'elle ne l'affaiblit : la cohérence interne s'obtient toujours par un jeu d'hypothèses, et le critère de non-contradiction ne peut pas l'écarter.) Bertrand Russell avait donné une version plus nette de cette ressource dans *L'analyse de l'esprit* (1921) : l'hypothèse que le monde a été créé il y a cinq minutes, avec tous nos souvenirs, est parfaitement cohérente.",
        },
        {
          b: "p",
          t: "Deuxième argument : la conclusion d'un raisonnement risqué ne contredit pas ses prémisses, mais on peut, des **mêmes prémisses**, tirer plusieurs conclusions contradictoires (c'est le cas des inductions concurrentes ; voir « Justifier une thèse : de la preuve à la démonstration dialectique » à la section sur les raisonnements risqués). Si l'on se contentait de ce concept minimal de rationalité, des individus vivant dans le même monde pourraient avoir des conceptions radicalement différentes et être tous tenus pour rationnels. On obtiendrait une **unification formelle** (au niveau des règles logiques) mais un **éclatement du contenu**. La cohérence est condition nécessaire, non suffisante, de la rationalité ; le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » (section « Cohérentisme et non-contradiction ») traite le même point pour la justification.",
        },
        {
          b: "thm",
          nom: "le schéma de l'objection",
          t: "Si la rationalité exigeait seulement la non-contradiction ($p → q$, avec $p$ : « cette position est rationnelle » et $q$ : « elle est non contradictoire »), il suffirait qu'une théorie soit non contradictoire ($q$) pour la dire rationnelle ($p$). Or on ne peut pas conclure de $q$ à $p$ à partir de $p → q$ : c'est l'erreur de l'affirmation du conséquent. La non-contradiction est une condition nécessaire.",
        },
        { b: "h", t: "Une digression : les logiques non classiques gardent-elles la non-contradiction ?" },
        {
          b: "p",
          t: "Plusieurs auteurs (Blanché, Wandschneider, Miquel, selon Panis) soutiennent que les logiques non classiques n'abandonnent pas aussi facilement les règles élémentaires de consistance, et que l'intuitionnisme critique le tiers exclu dans certains cas sans le remettre fondamentalement en cause. Cette thèse d'interprète demande à être nuancée.",
        },
        {
          b: "liste",
          items: [
            "**Intuitionnisme.** Le tiers exclu $p ∨ ¬p$ n'y est pas démontrable en général, même s'il reste valable pour les énoncés décidables. Mais la non-contradiction $¬(p ∧ ¬p)$ y est démontrable : l'intuitionnisme **garde** la non-contradiction. Voir « Prouver, c'est construire » dans la logique « Logique intuitionniste ».",
            "**Logiques paraconsistantes et dialéthéisme.** Elles refusent que d'une contradiction tout se déduise (l'explosion), et le dialéthéisme de Graham Priest (*In Contradiction*, 1987) soutient même que certaines contradictions sont vraies : le principe de non-contradiction n'y est pas universellement valide. Voir « Le dialethéisme » dans « Logiques paraconsistantes ».",
            "**Logiques à valeurs multiples.** La loi de non-contradiction n'y est pas toujours une tautologie (dans la logique à trois valeurs de Łukasiewicz, $¬(p ∧ ¬p)$ prend la valeur intermédiaire quand $p$ la prend).",
          ],
        },
        {
          b: "p",
          t: "La thèse que les logiques non classiques conservent le noyau de la non-contradiction est donc vraie de certaines d'entre elles, fausse d'autres. Elle n'en reste pas moins utile pour Panis : si la non-contradiction est un minimum que presque tous les systèmes respectent, c'est précisément pourquoi il ne suffit pas à départager.",
        },
        { b: "h", t: "Solution 3 : la vérisimilitude et la démonstration dialectique" },
        {
          b: "p",
          t: "Pour Panis, la solution qui échappe à ces difficultés repose sur une prétention immanente, comme la prétention à la non-contradiction : la prétention à la **plus grande vérisimilitude**. Elle est immanente à toute proposition (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence »). Son argument se reconstruit ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute proposition prétend à la plus grande vérisimilitude.",
            "Les bonnes raisons sont des propositions, dont la différence spécifique est d'établir l'adéquation d'une position à ses prétentions à la validité.",
            "Donc les bonnes raisons doivent satisfaire à la prétention à la plus grande vérisimilitude.",
            "Or seule la démonstration dialectique permet de satisfaire à cette prétention.",
            "**Donc** les bonnes raisons sont nécessairement la conclusion d'une démonstration dialectique, qui constitue un **critère commun de rationalité**.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → q", "q → r"],
          conclusion: "p → r",
          legende: "Squelette logique de l'étape finale. p : « x est une bonne raison » ; q : « x doit satisfaire à la prétention à la plus grande vérisimilitude » ; r : « x est la conclusion d'une démonstration dialectique ». La forme est valide (syllogisme hypothétique) ; ce qui est discuté, ce sont les deux prémisses.",
        },
        {
          b: "p",
          t: "Panis voit une confirmation de cette thèse dans l'emploi de la démonstration dialectique dans toutes les disciplines scientifiques et dans les activités quotidiennes (voir la section « La dialectique chez Platon et Aristote »). Et cette solution respecte les raisons propres à chaque type de prétention, puisque le critère de préférence s'appuie sur la notion très générale de **problème**, qui se décline selon les prétentions émises : la démonstration dialectique est universellement applicable, mais, comme la déduction ou la non-contradiction, elle **autorise la diversité des contenus**. Elle fait, en plus, ce que celles-ci ne font pas : elle **hiérarchise** les positions concurrentes. La théorie de l'évolution et le créationnisme sont certes non contradictoires avec la tectonique des plaques, mais ils ne sont pas équivalents ; la démonstration dialectique évite ainsi l'écueil relativiste selon lequel plusieurs ensembles concurrents de positions non contradictoires pourraient être rationnels en même temps.",
        },
        { b: "h", t: "Discussion : que vaut cette solution ?" },
        {
          b: "p",
          t: "À toi de juger, mais voici les objections qu'un lecteur critique peut faire, et ce qu'on peut répondre en suivant la thèse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection : un cercle ?", t: "On définit la rationalité par la démonstration dialectique, que l'on justifie par sa propre rationalité. C'est exactement le cercle assumé de la section « Une démonstration circulaire » : le test est la comparaison avec les autres solutions (instrumentale, non-contradiction), dont la solution 3 résout des problèmes sans qu'elles résolvent aucun des siens." },
            { titre: "Objection : la prémisse « seule la dialectique »", t: "La prémisse 4 n'est pas évidente. Elle repose sur l'examen, dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique », des autres procédures de preuve (déduction, preuve réflexive, discussion), jugées insuffisantes ou incomplètes. Si une procédure nouvelle satisfaisait à la prétention de vérisimilitude, elle ferait tomber la prémisse. C'est le sens de l'indexation sur « l'état actuel des connaissances »." },
            { titre: "Objection : les raisons ordinaires", t: "Un témoin qui dit qu'il pleut donne-t-il une « conclusion de démonstration dialectique » ? Ce n'est pas nécessaire : une bonne raison est une raison qui peut entrer dans une démonstration où sa position est comparée à celles de ses rivales, non une démonstration elle-même." },
            { titre: "Objection : trop de rationalité ?", t: "Exiger la comparaison avec les rivales connues rend irrationnels beaucoup d'actes quotidiens, accomplis sans comparer. La réponse est que le critère s'applique à qui prétend à la validité et s'engage dans une justification ; la partie « Unité de la raison » précise le cas de l'action." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Les juristes et les théologiens connaissent depuis longtemps une procédure d'élimination des rivales : *al-sabr wa-l-taqsīm*, « l'examen et la division ». Pour trouver la cause (*ʿilla*) d'une règle, on énumère toutes les causes candidates, puis on élimine celles qui ne conviennent pas ; ce qui reste est retenu. Elle ressemble à la preuve apagogique de Lalande (exclure toutes les thèses alternatives), dont Panis distingue sa démonstration dialectique (voir « Justifier une thèse : de la preuve à la démonstration dialectique »). Les usūlistes distinguent précisément le cas où la division est **exhaustive par la raison** (« ou bien A, ou bien non-A »), qui donne une conclusion certaine (*qaṭʿī*), et celui où l'énumération résulte d'une **recherche** (*istiqrāʾ*), qui ne donne qu'une conclusion probable (*ẓannī*), parce que rien ne garantit qu'on ait épuisé les candidates. C'est très exactement la différence entre prétendre exclure toutes les thèses possibles et seulement les thèses connues.",
        },
        {
          b: "retenir",
          t: [
            "Solution 1 (instrumentale) : rationnel = performant, neutre quant aux buts. Dilemme : buts restreints, pas d'unification ; buts illimités, rien de nouveau. Panis la précise, il ne la rejette pas.",
            "Solution 2 (non-contradiction) : forte (déductibilité) insuffisante ; souple (cohérence) trop permissive : plusieurs ensembles rivaux et cohérents coexistent, et des mêmes prémisses on tire des conclusions contradictoires. Condition nécessaire, non suffisante.",
            "Les logiques non classiques ne gardent pas toutes la non-contradiction : l'intuitionnisme la garde, le dialéthéisme la conteste.",
            "Solution 3 (Panis) : toute proposition prétend à la plus grande vérisimilitude ; les bonnes raisons y satisfont ; seule la démonstration dialectique y répond ; critère commun de rationalité qui respecte la diversité des contenus et hiérarchise.",
          ],
        },
      ],
    },

    {
      id: "unite-raison",
      titre: "Unité de la raison",
      blocs: [
        {
          b: "p",
          t: "La solution 3 de la section précédente donne à la théorie de la rationalité sa forme : on peut parler d'**unité de la raison** sans nier la **diversité des rationalités** et sans tomber dans le relativisme. Cette section dit à quel niveau se situe l'unité, ce qu'est une attitude rationnelle quand on agit sur un savoir imparfait, et quelle théorie de l'intelligence s'en dégage.",
        },
        { b: "h", t: "Deux niveaux : des raisons variables, une règle commune" },
        {
          b: "cartes",
          items: [
            { titre: "Premier niveau : les bonnes raisons", t: "Elles sont **spécifiques à chaque domaine** : une preuve pour un théorème, des précédents et des textes pour une loi, des données et des modèles pour une théorie biologique. Rien ne les ramène à un seul modèle, et la rationalité reste plurielle." },
            { titre: "Second niveau : le critère de préférence", t: "Toutes obéissent, en dernière instance, à une même règle : **hiérarchiser les positions concurrentes** selon qu'elles résolvent ou non les problèmes les unes des autres. C'est cette règle commune, non un contenu commun, qui fait l'unité de la raison." },
          ],
        },
        {
          b: "p",
          t: "Pour fixer les idées, une analogie : les règles d'un jeu de société varient d'un jeu à l'autre, mais tous obéissent aux mêmes principes d'équité qui permettent de dire qu'une partie a été truquée. Ici, de même, ce qui est commun (une règle de second niveau) n'est pas de la même nature que ce qui varie (les raisons de premier niveau). Habermas (*La pensée postmétaphysique*, 1988) avait donné pour titre à un essai « L'unité de la raison au sein de la pluralité de ses voix » : il y cherche cette unité dans les procédures de l'argumentation, non dans un contenu. Panis fait un pas de plus, en précisant quelle procédure.",
        },
        { b: "h", t: "L'attitude rationnelle" },
        {
          b: "def",
          titre: "attitude rationnelle",
          t: "Si le critère de préférence définit la rationalité en général, une **attitude rationnelle** consiste à **adhérer à la position qu'on estime meilleure**, ou à agir conformément aux positions ou maximes qui satisfont à ce critère.",
        },
        {
          b: "p",
          t: "Deux conséquences, que le critère rend possibles parce qu'une position peut être meilleure ou rationnellement acceptable tout en étant **fausse ou insuffisante**.",
        },
        {
          b: "liste",
          items: [
            "**Il est rationnel de s'appuyer sur une position qu'on juge soi-même insuffisante**, si c'est la meilleure connue. Les physiciens, les concepteurs du GPS et ses utilisateurs avertis le font avec la relativité générale : on sait qu'elle est incomplète (elle n'est pas unifiée avec la physique quantique) et l'on s'y fie, parce que les satellites ne fonctionnent pas sans les corrections qu'elle impose à leurs horloges, de l'ordre de quarante microsecondes par jour, ce qui ferait dériver la position calculée d'une dizaine de kilomètres par jour si on les négligeait. Dans la vie quotidienne, de même, on décide souvent en sachant qu'aucun des choix offerts n'est sans inconvénient.",
            "**Il est irrationnel d'adhérer à une position qu'on juge pire que d'autres positions connues, ou à une position qu'on n'a pas comparée aux autres.** Adhérer sans comparaison est arbitraire.",
          ],
        },
        {
          b: "p",
          t: "Ce que l'attitude rationnelle suppose ne se réduit donc pas à la conviction : on peut agir rationnellement sans croire que la position est vraie. Voir, sur la différence entre accepter, croire et agir, « Savoir, croyance, vérité : définir la connaissance » et la section « Acceptabilité, croyance et action » de « L'acceptabilité rationnelle : vraisemblance et critère de préférence ».",
        },
        {
          b: "ex",
          titre: "l'assiette de boue",
          t: "Le philosophe Richard Norman (*Reasons for Action*, 1971, cité par Habermas dans la *Théorie de l'agir communicationnel*) donne une expérience de pensée : désirer sans plus une assiette de boue est irrationnel, car il faut une raison supplémentaire ; mais désirer une assiette de boue parce qu'on veut jouir de sa riche odeur de rivière est rationnel. La première affirmation est juste, estime Panis, mais la seconde est **insuffisante** : il ne suffit pas d'avancer un but quelconque pour qu'une action soit rationnelle. Il faut aussi que cette action ait été **confrontée à d'autres moyens concurrents**, et que le sujet estime, après examen, qu'elle est le meilleur moyen connu d'atteindre son but dans les circonstances actuelles. Sans cet examen et cette hiérarchisation, l'action demeure arbitraire. Autrement dit, la rationalité instrumentale (solution 1) est incluse dans la solution 3 et lui est subordonnée.",
        },
        { b: "h", t: "Vers une théorie de l'intelligence" },
        {
          b: "p",
          t: "La logique est une discipline **normative** : elle détermine comment on doit penser, non comment on pense effectivement. Elle ne peut cependant rester indifférente aux théories descriptives de la pensée, car ce qui est psychologiquement ou biologiquement impossible est irrecevable dans une théorie normative. Panis ajoute une hypothèse : si l'on admet la conjecture de Popper selon laquelle ce qui vaut en logique vaut aussi en psychologie, voire en biologie (le « principe de transposition », *La connaissance objective*, 1972), et si la démonstration dialectique est la procédure de preuve la plus adéquate en situation de finitude, alors elle pourrait être une **réalité psychologique**, voire biologique.",
        },
        {
          b: "p",
          t: "Il avance deux observations. Beaucoup d'auteurs utilisent la démonstration dialectique **sans l'expliciter**, comme un procédé spontané. Et lorsqu'on prend une décision ou détermine une solution, on se contente rarement de l'inférer d'expériences ou de principes admis : on compare sa solution à d'autres solutions concurrentes, et on la choisit non parce qu'elle paraît absolument justifiée, mais parce qu'elle paraît meilleure. Il en conclut que la **pensée naturelle**, au sens de Jean-Blaise Grize (*Logique naturelle et communications*, 1996), c'est-à-dire la pensée qui s'exerce spontanément indépendamment de toute règle délibérément prescrite, fonctionne fondamentalement selon la démarche dialectique. La pensée humaine ne serait pas seulement déductive ou inductive, mais aussi **comparative**. Il y voit des appuis dans la psychologie cognitive, chez Piaget, et dans les programmes d'intelligence artificielle récents, qui ne se contentent plus de systèmes hypothético-déductifs mais comparent plusieurs systèmes concurrents et choisissent les plus performants.",
        },
        { b: "h", t: "Trois réductions de la pensée à une seule opération" },
        {
          b: "cartes",
          items: [
            { titre: "Réduction à la déduction", t: "La pensée rationnelle est déductive : modèle cartésien de la chaîne des raisons, logique de Port-Royal (Arnauld et Nicole, *La logique ou l'art de penser*, 1662). Voir « Port-Royal, Leibniz et Boole » dans la logique « Syllogistique »." },
            { titre: "Réduction à l'association des idées", t: "La pensée est l'association des idées, par ressemblance, contiguïté et causalité (Hume, *Enquête sur l'entendement humain*, 1748, section III)." },
            { titre: "Réduction à l'induction", t: "Toute inférence non évidente par elle-même est une induction (Mill, *Système de logique déductive et inductive*, 1843, III, 1, § 1). Panis note que, chez Mill même, l'induction est fondée sur la comparaison de positions concurrentes ; la question fondamentale de la logique serait donc, du point de vue de Mill, celle du critère de préférence." },
          ],
        },
        {
          b: "p",
          t: "Panis rapporte à ce sujet que la réduction de la raison à la seule démarche déductive a été critiquée par Hegel (préface de la *Phénoménologie de l'esprit* ; *Encyclopédie*, § 231-232), Apel (*Éthique de la discussion*), Perelman (*L'empire rhétorique*, 1977), et que, pour la pensée comparative, on peut se reporter à la définition platonicienne de l'acte de penser comme dialogue intérieur (*République* VI, 511b-c ; *Philèbe* 57-59) et à Dewey (*Comment nous pensons*). Pour la rhétorique de Perelman, voir « Persuader : rhétorique et nouvelle rhétorique ».",
        },
        {
          b: "rem",
          titre: "prudence : normatif, descriptif, psychologisme",
          t: "Cette hypothèse est la plus fragile du chapitre, et il faut distinguer deux choses. Que la démonstration dialectique soit la meilleure procédure de preuve en situation de finitude est une thèse **normative**, étayée par les arguments déjà vus. Qu'elle soit **aussi** le fonctionnement naturel de l'intelligence est une thèse **descriptive** ; elle relève de la psychologie expérimentale et se vérifie ou se réfute par elle. Le chemin inverse (conclure ce que la logique doit être de ce que l'esprit fait) serait le **psychologisme** que Frege et Husserl ont combattu (voir « Qu'est-ce que la philosophie de l'esprit ? » dans « Philosophie de l'esprit »). Panis ne l'emprunte pas : il va de la logique vers la psychologie et propose une conjecture. Pour la psychologie cognitive et l'intelligence artificielle, voir « Cognitivisme, calcul et langage de la pensée » et « Histoire et disciplines des sciences cognitives » dans le domaine « Philosophie de l'esprit ».",
        },
        { b: "h", t: "La « récollection » des positions" },
        {
          b: "def",
          titre: "récollection",
          t: "La **récollection** des positions concurrentes est le fait de les rassembler et de les reparcourir pour les évaluer. Panis emprunte le mot à Hegel : à la fin de la *Phénoménologie de l'esprit* (ch. VIII, « Le savoir absolu »), l'esprit se remémore, au sens d'une *Erinnerung* (souvenir qui est aussi intériorisation), le chemin de ses figures. Pour Panis, cette récollection et toute la méthodologie qui en découle seraient un procédé nécessaire de l'intelligence humaine.",
        },
        {
          b: "piege",
          titre: "récollection, réminiscence, recensement",
          t: "Trois mots proches qu'il faut séparer. La **réminiscence** (*anamnèsis*) est la théorie platonicienne selon laquelle apprendre est se ressouvenir de ce que l'âme a vu avant de naître (*Ménon*, *Phédon* : voir « Innéisme, réminiscence et construction des catégories » dans « Les sources du savoir : perception, raison, a priori et innéité »). Le **recensement** est une étape de la méthode, la collecte des positions concurrentes. La **récollection** hégélienne est le retour sur son propre parcours. Panis garde la récollection pour la reprise réfléchie des positions.",
        },
        {
          b: "retenir",
          t: [
            "Unité à deux niveaux : bonnes raisons propres à chaque domaine ; règle de second niveau commune : hiérarchiser les positions concurrentes.",
            "Attitude rationnelle : adhérer à la position qu'on estime meilleure. Il est rationnel de s'appuyer sur une position qu'on juge insuffisante (relativité générale et GPS), irrationnel d'adhérer à ce qu'on juge pire que ses rivales connues ou à ce qu'on n'a pas comparé. Un but ne suffit pas (l'assiette de boue).",
            "Hypothèse sur l'intelligence : la pensée naturelle est comparative, non seulement déductive, associative ou inductive ; thèse descriptive distincte de la thèse normative.",
            "Récollection : rassembler et reparcourir les positions (mot de Hegel), à ne pas confondre avec la réminiscence platonicienne.",
          ],
        },
      ],
    },

    {
      id: "limites-portee",
      titre: "Limites et portée",
      blocs: [
        {
          b: "p",
          t: "Conformément à sa méthode, Panis applique le critère de préférence à la démonstration dialectique elle-même : il en dégage les insuffisances et vérifie si d'autres positions les comblent. Le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » (section « Limites, écueils et objections : justifier n'est pas choisir ») en donne le détail (pas de hiérarchie entre prétentions, problèmes non mesurables, part de subjectivité, nécessité d'une discussion rationnelle). On se limite ici à ce qui touche la **rationalité** et le statut de la thèse, puis on examine l'objection de l'autoréfutation dans le cas de la Théorie critique.",
        },
        { b: "h", t: "L'emboîtement des procédures et la réflexivité" },
        {
          b: "p",
          t: "Une position est valide si elle remplit deux conditions : être justifiée par une démonstration dialectique, et voir cette démonstration passer avec succès le test d'une discussion rationnelle entre le plus grand nombre de points de vue. Les procédures s'emboîtent : la discussion juge les démonstrations dialectiques, lesquelles jugent les exposés déductifs. La démonstration dialectique n'est donc valide que si, d'une part, elle est démontrée de façon circulaire par elle-même (c'est ce que fait la thèse) et si, d'autre part, elle passe le test de la discussion, ce qui, selon Panis, reste à faire.",
        },
        {
          b: "p",
          t: "Ce second test a un trait remarquable. La démonstration dialectique prétend être une procédure **fondamentale**, c'est-à-dire définir la nature des bonnes raisons avancées dans une discussion rationnelle. Si elle passe le test, cela voudra dire que la discussion emploie elle-même la démonstration dialectique : elle sera donc fondée une nouvelle fois par elle-même. Il y a alors une **structure réflexive** : la discussion rationnelle vérifie la bonne application des règles de la démonstration dialectique, et ces règles fournissent en retour les normes qui permettent de juger la rationalité de la discussion.",
        },
        {
          b: "p",
          t: "On y retrouve, bien sûr, l'objection classique : un cercle, donc la troisième branche du trilemme de Münchhausen. La réponse de Panis n'est pas de nier le cercle : elle est de dire qu'il n'est pas une preuve absolue mais une **cohérence réflexive**, qui prend sens parce que la méthode a aussi été comparée à ses rivales. Voir la section « Une démonstration circulaire ».",
        },
        { b: "h", t: "Une méthode faillible, sans autocontradiction" },
        {
          b: "p",
          t: "Ni la procédure dialogique ni la démonstration dialectique n'établissent de vérité absolue. La discussion est un processus d'apprentissage **accéléré**, mais rien ne garantit qu'il soit achevé, c'est-à-dire que de nouveaux arguments ne surgiront pas. La procédure dialogique renforce donc la démonstration dialectique, sans remédier à sa faillibilité. De nouveaux concepts pourraient l'améliorer, voire la réfuter, notamment pour ce qui est de son **champ d'application universel** : jusqu'ici elle est définie comme universellement applicable à toute prédication, mais rien ne garantit que de nouvelles données ne remettront pas en cause cette universalité.",
        },
        {
          b: "p",
          t: "Cette limite ne produit pas de **contradiction performative** : l'énoncé ne contredit pas sa propre prétention à la validité, puisque cette prétention a été définie en **excluant l'avenir** (elle est indexée sur l'état actuel des connaissances). C'est exactement la résolution du dilemme de la finitude : voir « Finitude cognitive et faillibilisme », section « Le dilemme de la finitude et ses solutions ».",
        },
        { b: "h", t: "Le dilemme de la conclusion : relativisme ou dogmatisme" },
        {
          b: "p",
          t: "La conclusion de la thèse reprend un dilemme. Si la démarche déductive suffit, on ne peut ni justifier ni réfuter une position en situation de finitude : plusieurs positions contradictoires peuvent être également cohérentes, et la déduction ne justifie pas ses propres principes, qui sont donc, de son point de vue, de simples hypothèses. Alors : ou bien toute proposition est hypothétique, et l'on tombe dans le **relativisme** (toutes se valent) ; ou bien on accepte certaines propositions de base sans les justifier, et l'on tombe dans le **dogmatisme**. Dans les deux cas, la possibilité d'un jugement fondé en raison paraît si limitée qu'on peut se demander si un « art de penser » a encore un sens.",
        },
        {
          b: "argument",
          premisses: ["p → q", "r → s", "p ∨ r"],
          conclusion: "q ∨ s",
          legende: "La forme du dilemme, valide (dilemme constructif). p : « toute proposition est hypothétique » ; q : « on tombe dans le relativisme » ; r : « on accepte des propositions de base sans les justifier » ; s : « on tombe dans le dogmatisme ». Panis échappe à la conclusion non en contestant la forme, mais en contestant la disjonction p ∨ r, c'est-à-dire en proposant une troisième voie.",
        },
        {
          b: "p",
          t: "L'échappatoire est la révision de la prétention à la validité : prétendre non à la vérité absolue ni à une validité purement hypothétique, mais à une position **meilleure** ou **plus vérisimilaire** que les concurrentes connues, et utiliser le critère de préférence. On évite ainsi, dit Panis, l'ambition absolutiste irréaliste sans tomber dans un relativisme autocontradictoire. Le détail de l'échappatoire est dans le chapitre de logique « Justifier une thèse : de la preuve à la démonstration dialectique ».",
        },
        { b: "h", t: "Un art de penser" },
        {
          b: "p",
          t: "Panis conclut que penser et connaître dans un contexte de finitude, ce n'est pas seulement percevoir, croire ou construire, comme l'affirment les théoriciens de la connaissance (Jean-Michel Besnier, *Les théories de la connaissance*, 2005), c'est **comparer et hiérarchiser** des positions concurrentes : engager un dialogue critique, une controverse, une « disputation » (la dispute réglée des scolastiques). La pensée rationnelle n'est pas monologique ou simplement déductive ; elle est comparative et dialectique.",
        },
        {
          b: "p",
          t: "Deux conséquences pratiques. D'abord, confronter des positions suppose de **connaître celles du passé et celles des autres disciplines**. La pluridisciplinarité, l'historiographie et l'exégèse des textes sont des conditions nécessaires de la pensée rationnelle ; cela vaut, dans l'état actuel des choses, pour toutes les disciplines concernées par la finitude : histoire, psychologie, philosophie, physique, astronomie, mathématiques. Penser sans connaître l'état de la discussion, c'est ne pas pouvoir comparer. Ensuite, l'expression « art de penser » est justifiée parce que la démonstration dialectique n'est pas un **processus mécanique** : elle suppose une compréhension juste et une reconstruction rationnelle des positions, donc des compétences **herméneutiques** loin d'être formalisées (Gadamer, « Herméneutique classique et philosophique », 1968, évoque la *subtilitas applicandi*, la finesse dans l'application, théorisée par le piétiste Johann Jakob Rambach). Le nombre de positions oblige à les sélectionner, et aucune procédure rigoureuse ne régule cette sélection.",
        },
        {
          b: "p",
          t: "Panis ajoute que **traduire le critère de préférence en fonctions récursives et en algorithmes** ne pose pas de problème, mais que la méthodologie de la démonstration dialectique demeure une pratique foncièrement humaine qu'une machine ne pourrait, dans l'état actuel des connaissances, imiter que de façon approximative. Les cadres formels de l'argumentation (voir « Les cadres abstraits de Dung » et « Calculer les arguments » dans la logique « Argumentation formelle ») calculent des conflits entre arguments donnés ; ils ne font pas, à la place du chercheur, l'interprétation, la recension et la sélection des positions. La remarque rejoint les vertus du chercheur étudiées plus haut.",
        },
        { b: "h", t: "Une pensée naturelle, une « raison effective »" },
        {
          b: "p",
          t: "Dans sa conclusion, Panis affirme que les procédés de la démonstration dialectique n'ont rien d'artificiel. Ce sont des procédés que nous utilisons spontanément ; ils sont employés par de nombreux auteurs sans être thématisés, et ils pourraient avoir un statut **a priori**, en rendant possible l'acquisition des autres concepts de la raison (voir « A priori et a posteriori » dans « Les sources du savoir : perception, raison, a priori et innéité »). La justification de la démonstration dialectique ne bouleverse donc pas nos habitudes ni nos intuitions : elle les **explicite et les légitime**. La perspective du travail est **normative**, mais sa portée est **descriptive** : le travail décrit la « pensée naturelle ». Si elle se présentait d'abord comme la fondation d'une pensée dialectique à construire, cette pensée est déjà réalisée. L'« art de penser » n'est pas un savoir-faire ajouté, à la manière du langage ou de la lecture, mais un savoir-faire à améliorer, comme la respiration ou l'écoute.",
        },
        {
          b: "p",
          t: "Il en tire une conséquence : si la pensée naturelle se confond avec la pensée normative, c'est-à-dire avec la raison, alors **le monde objectif est déjà pénétré de normativité** et, inversement, le normatif n'est pas totalement détaché du réel. On peut parler, avec la terminologie de Hegel, d'une **raison effective**.",
        },
        {
          b: "def",
          titre: "Wirklichkeit (effectivité) chez Hegel",
          t: "Chez Hegel, la **Wirklichkeit** (l'effectivité, ou la réalité effective) n'est pas la simple existence : c'est la réalité pénétrée de rationalité, qui est « toujours déjà là », absolument nécessaire et non contingente, et qui ne devient explicite, non seulement **en soi**, mais aussi **pour soi** et **pour nous**, qu'au terme d'un processus circulaire mobilisant ses propres ressources (*Phénoménologie de l'esprit*, préface ; *Science de la logique*, « L'Idée absolue » ; *Encyclopédie*, § 142-149). Panis établit un parallèle avec la démonstration dialectique, devenue explicite par un processus circulaire.",
        },
        {
          b: "piege",
          titre: "« Tout ce qui est réel est rationnel » ?",
          t: "On cite souvent la phrase de la préface des *Principes de la philosophie du droit* (1820) : ce qui est rationnel est effectif, et ce qui est effectif est rationnel. On y lit parfois une justification de l'ordre établi. Hegel lui-même distingue l'*effectivité* de la simple *existence* (*Encyclopédie*, § 6) : tout ce qui existe n'est pas effectif. Le rapprochement de Panis ne dit pas non plus que tout ce qui existe est rationnel : il dit que la pensée normative n'est pas étrangère à la réalité de la pensée.",
        },
        {
          b: "rem",
          titre: "Un jugement critique",
          t: "Cette conclusion est la partie la plus spéculative de la thèse. Elle repose sur une hypothèse empirique (la démonstration dialectique est un procédé naturel), qui est du ressort de la psychologie, et sur un rapprochement avec Hegel qui est une thèse métaphysique. On peut accepter la partie normative (c'est la meilleure procédure en situation de finitude) sans accepter la partie descriptive (c'est ce que fait l'esprit) ni la partie métaphysique (le monde est pénétré de normativité). La distinction entre les trois niveaux est ce que le critère de préférence demande qu'on fasse : examiner, pour chaque thèse, quelles positions concurrentes la contestent.",
        },
        {
          b: "p",
          t: "On notera enfin que le principe sur lequel repose tout le raisonnement se retrouve dans les conséquences sur les autres disciplines : si la démonstration dialectique est la seule procédure capable de justifier des énoncés en finitude, la démarche déductive est **marginalisée** (nécessaire, mais insuffisante : elle assure la clarté et la cohérence interne de chaque position, sans décider entre des positions cohérentes). Le « paradigme de la pensée » en est déplacé. Panis y consacre les derniers paragraphes de sa conclusion ; pour ses conséquences sur le progrès et l'unité des sciences, voir « Progrès, vérisimilitude et démonstration dialectique » dans « Philosophie des sciences ».",
        },
        { b: "h", t: "Un principe de pertinence : à chaque type de prétention, ses arguments" },
        {
          b: "p",
          t: "Panis énonce un principe qui sert de garde-fou à toute la théorie de la rationalité : on ne peut pas critiquer ou justifier une position de **n'importe quel point de vue**. Justifier un énoncé normatif par des arguments purement empiriques, ou évaluer normativement un énoncé purement descriptif, n'a pas de sens. L'explicitation des prétentions à la validité précède donc tout jugement : il faut savoir ce que prétend un énoncé pour savoir quels arguments lui sont pertinents.",
        },
        {
          b: "p",
          t: "Ce principe rappelle la thèse de Hume sur le passage de l'« est » au « doit » (*Traité de la nature humaine*, III, 1, 1), selon laquelle on ne peut tirer de conclusion normative de seules prémisses descriptives, et ce que Gilbert Ryle (*La notion d'esprit*, 1949) appelle l'**erreur de catégorie**. Il a des adversaires : John Searle (« How to Derive “Ought” from “Is” », 1964) soutient que certains faits institutionnels, comme celui d'avoir promis, ont des conséquences normatives. Le débat est traité dans le chapitre « Métaéthique, valeurs et faits » du domaine « Morale et métaéthique ». Pour notre propos, le principe garantit que la démonstration dialectique, qui hiérarchise des positions selon des problèmes, ne se substitue pas aux critères propres à chaque type de prétention : il les fait travailler.",
        },
        { b: "h", t: "L'autoréfutation de la Théorie critique" },
        {
          b: "p",
          t: "Le **problème de la finitude** (« toute proposition est aujourd'hui finie ») semble se relativiser lui-même et se supprimer. C'est le problème des premiers sceptiques et de toute la tradition sceptique ; la forme du dilemme est exposée dans « Finitude cognitive et faillibilisme ». Panis en cite une version moderne qui montre ce qu'il y a en jeu : la **Théorie critique** de l'École de Francfort.",
        },
        {
          b: "p",
          t: "Cette tradition dénonce l'emprise du pouvoir politique et économique sur la vie quotidienne, l'art et la science. Mais elle est elle-même ancrée dans un contexte socio-économique : elle est donc **suspecte à ses propres yeux**. Theodor Adorno (*Dialectique négative*, 1966) assume cet embarras : toute conceptualisation, selon lui, n'atteint jamais son objet qu'asymptotiquement, il est impossible de dire le vrai, et cette position est elle-même incertaine. Jürgen Habermas dénonce l'absurdité de cette solution (*Le discours philosophique de la modernité*, 1985) : une critique totale de la raison par la raison tombe, dit-il, dans une **contradiction performative**. Le débat entre Gadamer et Habermas sur l'herméneutique et la critique des idéologies (*Hermeneutik und Ideologiekritik*, 1971) porte sur la question voisine : peut-on critiquer une tradition de l'extérieur ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "Adorno : assumer l'embarras", t: "La thèse est elle-même prise dans ce qu'elle dénonce ; on le sait, et on le dit. La cohérence est sacrifiée, assumée comme preuve de la difficulté de la pensée." },
            { titre: "Habermas : dénoncer la contradiction performative", t: "Une critique qui nie toute validité de la raison utilise la raison pour le faire : en l'énonçant, elle fait ce qu'elle nie." },
            { titre: "Panis : indexer la prétention", t: "On peut affirmer sans contradiction « toute proposition est aujourd'hui finie », si l'on entend sa prétention comme une **acceptation rationnelle limitée dans le temps et l'espace**. De même, « toute position peut être infiltrée par des impératifs systémiques » s'appuie sur des normes critiques **meilleures que les autres actuellement connues**. Une Théorie critique cohérente reste sceptique sur ses propres jugements, sans relativisme autocontradictoire." },
          ],
        },
        {
          b: "p",
          t: "Le raisonnement de Panis a la forme suivante : (1) la prétention à la validité est indexée sur l'état actuel des connaissances ; (2) une thèse ainsi indexée n'entre pas en contradiction avec la finitude qu'elle affirme ; donc (3) le faillibilisme n'est pas autoréfutant. Il rend ainsi possible un **faillibilisme rationnel**, qui admet la remise en cause des évidences et la poursuite illimitée de la recherche sans se détruire lui-même. Un adorniste pourrait répondre que cette réponse trahit ce qui fait la force de la critique : elle remplace l'embarras assumé, qui force à penser, par une norme d'acceptabilité qui rassure. À toi de juger : l'avantage de la réponse de Panis est qu'elle rend la Théorie critique cohérente, son coût est qu'elle exige de renoncer à la prétention de dire le tout de la domination ; Adorno, lui, tient à cette prétention.",
        },
        {
          b: "rem",
          titre: "La preuve réflexive",
          t: "La preuve réflexive (typologie des autocontradictions, jugée inédite par Panis) justifie de manière **indubitable, non infaillible**, des propositions fondamentales : la non-contradiction, des procédures de la démonstration (la déduction), l'objection d'inconsistance. Elle est exposée dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » (section « La preuve réflexive et le critère de présupposition ») ; les recueils d'*insolubilia* qui l'ont précédée (voir « Les solutions arabes et médiévales » dans la logique « Paradoxes et vérité ») existaient sans volonté critique ou systématique. Voir aussi « La preuve réflexive (Hösle, Kuhlmann) et l'autofondation du principe de non-contradiction » dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ».",
        },
        { b: "h", t: "Une métaphysique faillible" },
        {
          b: "p",
          t: "Sous finitude, il n'existe **aucun point de vue justifié en dehors d'un processus d'apprentissage** : le passé, le présent et l'horizon du sujet connaissant sont faits d'un tel processus (le milieu où évolue le sujet, éventuellement avec l'Être, le temps ou le langage ordinaire). D'où ce que Panis appelle une « métaphysique critique », au sens de Kant : un système des présupposés et des conditions a priori de la connaissance, exprimé ici dans la logique des processus d'apprentissage. Il rapproche cela du **constructivisme** (Jean-Louis Le Moigne, *Les épistémologies constructivistes*, 1995 ; voir « Constructivisme (Piaget, Vico, radical et trivial) » dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie »).",
        },
        {
          b: "p",
          t: "Si la démonstration dialectique se fonde elle-même et ne fonde que du « meilleur », alors elle est elle-même **faillible** : on obtient une **métaphysique faillible**, où la métaphysique n'est plus synonyme d'absolutisme. Panis dit que son travail ne fait qu'**expliciter** cette métaphysique faillible, que chacun partage déjà. Pour la métaphysique au sens classique (être, essence, existence), voir le domaine « Métaphysique » ; pour le sens de « doublet empirico-transcendantal » et pour la place de Kant, « Épistémologie et philosophie : Russell, Poincaré, Kant et la multiplicité des philosophies ».",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le théologien qui affirme que la raison connaît Dieu, mais qu'elle est faillible, se trouve dans une situation analogue. Rāzī la décrit dans ses derniers livres : constatant que la raison discursive ne livre que du probable et que les arguments s'opposent, il recommande la méthode du Qur'an, qui renonce à l'exploration approfondie tout en gardant l'inférence élémentaire du monde à son Seigneur (voir « La méthode du Qur'an » dans « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). Ce qu'apporte Panis, de ce point de vue, n'est pas une doctrine religieuse, mais un cadre pour dire en quel sens une position est rationnellement acceptable sans être infaillible, et pour comparer honnêtement, sur ce terrain, les positions concurrentes. Le Coran loue ceux qui écoutent puis choisissent : ٱلَّذِينَ يَسْتَمِعُونَ ٱلْقَوْلَ فَيَتَّبِعُونَ أَحْسَنَهُۥٓ أُو۟لَٰٓئِكَ ٱلَّذِينَ هَدَىٰهُمُ ٱللَّهُ وَأُو۟لَٰٓئِكَ هُمْ أُو۟لُوا۟ ٱلْأَلْبَٰبِ (39:18), « ceux qui écoutent la parole et suivent ce qu'elle a de meilleur ; ceux-là, Allah les a guidés, et ceux-là sont les doués d'intelligence. » Les exégètes discutent ce que « le meilleur » désigne ici (la meilleure de plusieurs paroles, ou le meilleur parmi des actes permis) ; le verset n'est pas une preuve de la thèse de Panis, mais il montre qu'adhérer à ce qu'on juge meilleur après avoir écouté est une disposition que le texte valorise.",
        },
        {
          b: "retenir",
          t: [
            "Limites : la démonstration dialectique doit être complétée par la discussion rationnelle, qui l'emploie à son tour (structure réflexive) ; elle reste faillible, y compris sur son champ d'application, sans contradiction performative puisque sa prétention exclut l'avenir.",
            "Dilemme de la conclusion : relativisme (tout est hypothétique) ou dogmatisme (propositions de base non justifiées) ; échappatoire : prétendre au « meilleur ».",
            "« Art de penser » : comparer et hiérarchiser exige de connaître l'histoire et les autres disciplines, des compétences herméneutiques et des vertus ; ce n'est pas un processus mécanique.",
            "Thèse de la pensée naturelle et de la « raison effective » : partie normative, partie descriptive, partie métaphysique, à évaluer séparément.",
            "Pertinence : à chaque type de prétention ses arguments. Théorie critique : Adorno assume l'embarras, Habermas dénonce la contradiction performative, Panis indexe la prétention.",
            "Métaphysique faillible : aucun point de vue justifié hors d'un processus d'apprentissage ; la métaphysique cesse d'être synonyme d'absolutisme.",
          ],
        },
      ],
    },

  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["these"], type: "qcm",
      question: "Que signifie « démonstration » dans le titre de la thèse de Panis ?",
      options: [
        o("Toute procédure discursive qui montre qu'une position satisfait ses prétentions à la validité", "C'est le sens large retenu : il englobe la démonstration et la dialectique d'Aristote.", true),
        o("Seulement la déduction à partir de prémisses vraies et premières", "C'est le sens d'Aristote (apodeixis), que Panis élargit justement.", false),
        o("Un discours qui persuade par l'émotion", "Cela relève de la rhétorique, non de la preuve.", false),
        o("Un calcul purement formel", "Le critère de préférence évalue des contenus : la procédure n'est pas purement formelle.", false),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["these"], type: "vraifaux",
      affirmation: "La thèse de Panis a été soutenue en 2007 à l'université Paris 1, sous la direction de Jocelyn Benoist.",
      juste: true,
      pourquoi: "Elle a été soutenue le 30 novembre 2007 ; une version révisée (2010) est déposée sur HAL.",
    },
    {
      id: "e3", niveau: 1, notions: ["raisons"], type: "qcm",
      question: "Quand un être est-il dit rationnel dans la terminologie de Panis ?",
      options: [
        o("Soit par sa capacité à produire ou reconnaître des raisons, soit par la conformité de ses actes ou œuvres à de bonnes raisons", "Les deux sens sont admis : capacité et conformité.", true),
        o("Seulement s'il est capable de produire des raisons", "Un être est aussi dit rationnel par la conformité de ses actes ou œuvres à de bonnes raisons.", false),
        o("Dès qu'il avance un argument, quel qu'il soit", "Un automate qui argumente au hasard avance des arguments sans être rationnel : il faut de bonnes raisons.", false),
        o("Seulement s'il raisonne de façon déductive", "La rationalité ne se réduit pas à la déduction.", false),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["raisons"], type: "vraifaux",
      affirmation: "Dans la chaîne de définitions de Panis, la « rationalité » est la faculté de reconnaître les bonnes raisons.",
      juste: false,
      pourquoi: "Cette faculté est la « raison » ; la rationalité désigne l'ensemble des bonnes raisons que reconnaît ou produit la raison.",
    },
    {
      id: "e5", niveau: 1, notions: ["cercle"], type: "qcm",
      question: "Pourquoi, selon Panis, sa thèse doit-elle appliquer à elle-même la démonstration dialectique ?",
      options: [
        o("Parce que le problème de la justification concerne aussi sa propre argumentation : ne pas appliquer la solution la démentirait", "C'est l'argument de l'autofondation.", true),
        o("Parce que c'est une règle de logique qui permet de démontrer n'importe quoi", "Panis exclut cette lecture : c'est une exigence de cohérence, non une règle de démonstration universelle.", false),
        o("Parce qu'Aristote l'exigeait dans les Topiques", "L'argument de l'autofondation est logique : il porte sur la cohérence de la thèse avec sa propre conclusion, non sur une autorité.", false),
        o("Pour abréger la thèse", "L'argument est logique, non pratique.", false),
      ],
    },
    {
      id: "e6", niveau: 1, notions: ["platon"], type: "vraifaux",
      affirmation: "Dans le Ménon, Socrate conclut que la vertu est une science qui s'enseigne.",
      juste: false,
      pourquoi: "Faute de maîtres, il conclut que la vertu n'est pas enseignée et qu'elle relève de l'opinion droite, venue par faveur divine, avec une réserve de provisoire.",
    },
    {
      id: "e7", niveau: 1, notions: ["aristote"], type: "qcm",
      question: "Que sont les endoxa chez Aristote ?",
      options: [
        o("Des opinions admises par tous, par la plupart ou par les sages", "C'est la définition des Topiques, I, 1.", true),
        o("Des prémisses vraies et premières", "Ce sont les prémisses de la démonstration (apodeixis).", false),
        o("Des sophismes", "Les sophismes relèvent de l'éristique.", false),
        o("Des principes indémontrables de la science", "Ce sont les principes premiers, qu'on ne démontre pas.", false),
      ],
    },
    {
      id: "e8", niveau: 1, notions: ["aristote"], type: "vraifaux",
      affirmation: "Les cinq modes d'Agrippa figurent dans les Seconds analytiques d'Aristote.",
      juste: false,
      pourquoi: "Ils viennent de la tradition sceptique, postérieure, et sont rapportés par Sextus Empiricus ; Aristote examine seulement des thèses proches de deux branches du trilemme.",
    },
    {
      id: "e9", niveau: 1, notions: ["eclatement"], type: "vraifaux",
      affirmation: "Panis soutient qu'il n'y a qu'une rationalité, identique dans tous les domaines.",
      juste: false,
      pourquoi: "Il admet la diversité des bonnes raisons selon les domaines ; l'unité se situe au second niveau, dans le critère de préférence.",
    },
    {
      id: "e10", niveau: 2, notions: ["eclatement"], type: "qcm",
      question: "Quelles sont les deux sources d'éclatement de la rationalité décrites par Panis ?",
      options: [
        o("L'irréductibilité des bonnes raisons d'un domaine à l'autre, et leur dépendance au contexte cognitif", "Ce sont les deux sources distinguées.", true),
        o("Le manque de logique et le hasard", "Aucune des deux n'est invoquée.", false),
        o("La diversité des langues et des alphabets", "Ce n'est pas l'argument.", false),
        o("La corruption des sciences et la rhétorique", "Hors sujet.", false),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["instrumentale"], type: "qcm",
      question: "Quelle thèse exprime la solution 1 (rationalité instrumentale) ?",
      options: [
        o("Est rationnel ce qui atteint le but visé, quel qu'il soit, avec le plus de gains et le moins de coûts", "C'est la thèse : rationnel égale performant, neutre quant aux buts.", true),
        o("Est rationnel ce qui ne se contredit pas", "C'est la solution 2.", false),
        o("Est rationnel ce qui est la conclusion d'une démonstration dialectique", "C'est la solution 3, celle de Panis.", false),
        o("Est rationnel ce qui est conforme à la tradition", "Cette solution n'est pas examinée.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["instrumentale"], type: "nombre",
      question: "Combien de types d'action sociale Weber distingue-t-il dans Économie et société ?",
      reponse: 4,
      pourquoi: "Rationnelle en finalité, rationnelle en valeur, affectuelle et traditionnelle.",
    },
    {
      id: "e13", niveau: 2, notions: ["contradiction"], type: "vraifaux",
      affirmation: "La version forte du critère de non-contradiction (la déductibilité) échoue parce que la déduction ne rend pas compte des raisonnements risqués.",
      juste: true,
      pourquoi: "La déduction est insuffisante : induction, prédiction et abduction ne sont pas déductibles de leurs prémisses.",
    },
    {
      id: "e14", niveau: 2, notions: ["fonctions"], type: "qcm",
      question: "Qu'est-ce qui distingue la reconstruction rationnelle d'une biographie intellectuelle ?",
      options: [
        o("La succession dialectique est rationnelle et reproductible par tout sujet rationnel connaissant les mêmes positions ; la biographie est un parcours personnel contingent", "C'est l'argument de Panis.", true),
        o("La biographie est plus fidèle et donc plus rationnelle", "La biographie inclut errements et idiosyncrasies.", false),
        o("La reconstruction suit toujours la chronologie", "Elle suit l'ordre idéal d'un apprentissage, pas la chronologie.", false),
        o("Il n'y a aucune différence", "Panis distingue précisément les deux.", false),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["cercle"], type: "vraifaux",
      affirmation: "Pour Panis, l'auto-application est une règle qui autorise à démontrer n'importe quelle procédure.",
      juste: false,
      pourquoi: "C'est une exigence de cohérence performative, condition nécessaire et non suffisante ; elle ne prouve pas la correction.",
    },
    {
      id: "e16", niveau: 2, notions: ["reconstruction"], type: "qcm",
      question: "Selon Habermas, quelle est la solution de Hegel au problème d'une conscience finie qui prétend à la validité ?",
      options: [
        o("Reconstruire le processus d'apprentissage par lequel nous avons appris à faire nôtres nos critères et nos catégories", "C'est la lecture de Habermas dans Vérité et justification.", true),
        o("Poser un fondement absolu indépendant de l'histoire", "Les concepts sont acquis dans le temps historique, donc faillibles.", false),
        o("Renoncer à toute prétention à la validité", "Ce serait le relativisme.", false),
        o("S'en remettre à l'intuition immédiate de l'absolu", "Hegel la refuse (voir les grands courants).", false),
      ],
    },
    {
      id: "e17", niveau: 2, notions: ["vertus"], type: "vraifaux",
      affirmation: "Selon Panis, la démonstration dialectique est un processus mécanique qui conduit infailliblement à la position meilleure.",
      juste: false,
      pourquoi: "C'est une procédure de preuve qui suppose compréhension, sélection et interprétation : d'où le besoin de vertus et la part de faillibilité humaine.",
    },
    {
      id: "e18", niveau: 2, notions: ["unite"], type: "qcm",
      question: "En quoi consiste l'unité de la raison chez Panis ?",
      options: [
        o("Une règle commune de second niveau (hiérarchiser les positions concurrentes), les bonnes raisons de premier niveau restant propres à chaque domaine", "L'unité est dans le critère, non dans un contenu commun.", true),
        o("Un contenu identique de bonnes raisons dans tous les domaines", "Il maintient la diversité des contenus.", false),
        o("La seule déductibilité", "La déduction est insuffisante pour fédérer.", false),
        o("L'abandon de toute rationalité commune", "Ce serait le relativisme.", false),
      ],
    },
    {
      id: "e19", niveau: 2, notions: ["verisimilitude"], type: "vraifaux",
      affirmation: "La non-contradiction suffit à départager deux théories rivales également cohérentes.",
      juste: false,
      pourquoi: "Deux ensembles rivaux peuvent être tous deux non contradictoires ; seul un critère comparatif les hiérarchise.",
    },
    {
      id: "e20", niveau: 2, notions: ["reconstruction"], type: "vraifaux",
      affirmation: "Pour Habermas, les « sciences reconstructrices » prennent la place d'une philosophie transcendantale transformée.",
      juste: true,
      pourquoi: "C'est la thèse de la postface de Connaissance et intérêt : une philosophie qui prend acte que les concepts de l'entendement ne sont pas absolument nécessaires.",
    },
    {
      id: "e21", niveau: 2, notions: ["vertus"], type: "qcm",
      question: "Laquelle de ces dispositions n'est pas une vertu que suppose la démonstration dialectique ?",
      options: [
        o("L'obéissance à l'autorité de la tradition", "Elle ne figure pas parmi les vertus : la comparaison exige au contraire la critique.", true),
        o("La curiosité intellectuelle", "Elle sert à collecter les positions concurrentes.", false),
        o("Le courage de se mesurer aux adversaires les plus forts", "C'est l'esprit de compétition.", false),
        o("L'impartialité et l'humilité", "Elles servent à avouer les problèmes de sa propre position.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["verisimilitude"], type: "validite",
      premisses: ["p → q", "q → r"], conclusion: "p → r",
      consigne: "Schéma de l'argument final de Panis. p : « x est une bonne raison » ; q : « x doit satisfaire la prétention à la plus grande vérisimilitude » ; r : « x est la conclusion d'une démonstration dialectique ». L'argument est-il valide ? (La validité ne dit rien de la vérité des prémisses.)",
    },
    {
      id: "e23", niveau: 3, notions: ["unite"], type: "formaliser",
      phrase: "Il est irrationnel d'adhérer à une position qu'on juge pire qu'une rivale connue ou qu'on n'a pas comparée aux autres.",
      dictionnaire: { p: "on adhère à une position", q: "on la juge pire qu'une rivale connue", r: "on ne l'a pas comparée aux positions concurrentes", s: "cette adhésion est irrationnelle" },
      attendue: "(p ∧ (q ∨ r)) → s",
    },
    {
      id: "e24", niveau: 3, notions: ["contradiction"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "p : « cette position est rationnelle » ; q : « elle est non contradictoire ». Si la rationalité implique la non-contradiction et qu'une théorie est non contradictoire, peut-on conclure qu'elle est rationnelle ?",
    },
    {
      id: "e25", niveau: 3, notions: ["aristote"], type: "qcm",
      question: "Que reproche Pierre Aubenque à la dialectique d'Aristote, et comment Panis répond-il ?",
      options: [
        o("Elle est légitime pour nier, éristique pour affirmer ; Panis répond que, seule procédure légitime en finitude, elle établit une préférence rationnelle", "C'est le débat décrit dans la section sur Platon et Aristote.", true),
        o("Elle ne sert qu'à l'enseignement ; Panis acquiesce", "Ce n'est pas la critique d'Aubenque.", false),
        o("Elle est purement déductive ; Panis le conteste", "Elle part d'opinions admises, non de prémisses certaines.", false),
        o("Elle est inventée par les sceptiques ; Panis le confirme", "Elle est d'Aristote.", false),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["platon"], type: "qcm",
      question: "Quel problème Platon rencontre-t-il à propos des mathématiques, selon Panis ?",
      options: [
        o("Le savoir suprême devrait être sans hypothèse, or la géométrie et l'arithmétique reposent sur des hypothèses", "D'où la question : fonder un savoir anhypothétique à partir d'hypothèses ; la dialectique y répond.", true),
        o("Les mathématiques sont fausses", "Platon les range juste avant le bien.", false),
        o("Les mathématiques ne se déduisent pas", "Le problème porte sur leurs hypothèses, non sur la déduction.", false),
        o("Les mathématiques n'ont pas d'objets", "Elles ont des objets intelligibles.", false),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["fonctions"], type: "vraifaux",
      affirmation: "Selon Panis, la démonstration dialectique fournit une méthode pour découvrir de nouvelles théories.",
      juste: false,
      pourquoi: "Elle hiérarchise des positions déjà existantes et ne prétend pas être une logique de la découverte.",
    },
    {
      id: "e28", niveau: 3, notions: ["eclatement"], type: "qcm",
      question: "Que commande le principe de charité devant un comportement qui nous paraît irrationnel ?",
      options: [
        o("Supposer d'abord qu'autrui se fonde sur les meilleures raisons dont il dispose", "C'est l'application que Panis en fait.", true),
        o("Le déclarer irrationnel sans examen", "Cela contredit le principe.", false),
        o("Adopter nous-mêmes ce comportement", "On peut le juger rationnel pour l'agent sans pouvoir l'adopter.", false),
        o("Refuser toute interprétation", "Le principe sert à interpréter.", false),
      ],
    },
    {
      id: "e29", niveau: 3, notions: ["cercle"], type: "qcm",
      question: "Qu'est-ce qui distingue une pétition de principe du cercle d'autofondation ?",
      options: [
        o("Dans la première, la prémisse présuppose la conclusion sans autre soutien ; dans le second, la procédure est cohérente avec ce qu'elle établit et reste soumise à la comparaison avec ses rivales", "C'est la distinction du chapitre.", true),
        o("Aucune : ce sont deux noms du même défaut", "Panis les distingue.", false),
        o("La pétition de principe est un cercle herméneutique", "Ce dernier concerne la compréhension, pas la preuve.", false),
        o("Le cercle d'autofondation est une règle de déduction", "Ce n'est pas une règle d'inférence.", false),
      ],
    },
    {
      id: "e39", niveau: 3, notions: ["verisimilitude"], type: "qcm",
      question: "Dans l'argument de la solution 3, quelle prémisse est la plus discutable, et sur quoi Panis l'appuie-t-il ?",
      options: [
        o("« Seule la démonstration dialectique permet de satisfaire à la prétention à la plus grande vérisimilitude » : elle repose sur l'examen des autres procédures de preuve, jugées insuffisantes dans l'état actuel des connaissances", "C'est la prémisse 4 : une procédure nouvelle qui satisferait à cette prétention la ferait tomber.", true),
        o("« Les bonnes raisons sont des propositions » : elle est démentie par l'expérience", "Rien ne la conteste : c'est la définition des raisons, posée dans la chaîne de définitions.", false),
        o("Aucune : la forme de l'argument est invalide, ce qui suffit à le rejeter", "La forme est valide ; ce qui se discute, ce sont les prémisses.", false),
        o("« Toute proposition prétend à la plus grande vérisimilitude » : Panis la tient pour une pure convention de langage", "Il la présente comme une prétention immanente à toute proposition, comme la non-contradiction, non comme une convention.", false),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["contradiction"], type: "qcm",
      question: "Quelle objection vise la version souple de la solution par la non-contradiction ?",
      options: [
        o("Elle laisse coexister des ensembles rivaux de positions non contradictoires, sans les hiérarchiser", "Cohérence et rationalité ne coïncident pas : condition nécessaire, non suffisante.", true),
        o("Elle est trop exigeante : presque aucune théorie ne la satisfait", "C'est l'inverse : elle est trop permissive.", false),
        o("Elle ne s'applique qu'aux raisonnements déductifs", "Elle s'applique aussi aux raisonnements risqués.", false),
        o("Elle présuppose la rationalité instrumentale", "Rien de tel.", false),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["unite"], type: "qcm",
      question: "Pourquoi l'usage de la relativité générale par les concepteurs du GPS est-il rationnel malgré ses insuffisances ?",
      options: [
        o("Parce que c'est la meilleure position connue : s'appuyer sur ce qu'on juge insuffisant n'est pas irrationnel si aucune rivale connue ne fait mieux", "C'est l'attitude rationnelle définie par le critère.", true),
        o("Parce que son succès pratique la rend vraie sans reste", "Une position meilleure peut rester fausse ou insuffisante.", false),
        o("Parce que les insuffisances sont sans conséquence", "Elles existent (pas d'unification avec le quantique) : on les connaît.", false),
        o("Parce qu'il n'existe aucune autre théorie", "La question porte sur la comparaison avec les rivales connues.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["instrumentale"], type: "vraifaux",
      affirmation: "Panis rejette entièrement la rationalité instrumentale, qu'il juge dénuée de valeur.",
      juste: false,
      pourquoi: "Il ne la rejette pas : il la précise, car elle doit inclure d'autres types de rationalité pour définir ses propres règles.",
    },
    {
      id: "e33", niveau: 4, notions: ["limites"], type: "validite",
      premisses: ["p → q", "r → s", "p ∨ r"], conclusion: "q ∨ s",
      consigne: "p : « toute proposition est hypothétique » ; q : « on tombe dans le relativisme » ; r : « on accepte des propositions de base sans les justifier » ; s : « on tombe dans le dogmatisme ». La forme du dilemme de la conclusion est-elle valide ?",
    },
    {
      id: "e34", niveau: 4, notions: ["limites"], type: "qcm",
      question: "Pourquoi l'énoncé « toute proposition est aujourd'hui finie » ne se contredit-il pas, selon la réponse de Panis ?",
      options: [
        o("Parce que sa prétention est indexée sur l'état actuel des connaissances : une acceptation rationnelle limitée dans le temps et l'espace", "La prétention exclut l'avenir : pas de contradiction performative.", true),
        o("Parce qu'il est absolument fondé", "Ce serait une exception à son propre contenu.", false),
        o("Parce qu'il n'est pas une proposition", "Il l'est.", false),
        o("Parce qu'il est purement rhétorique", "C'est la réponse irrationaliste, rejetée.", false),
      ],
    },
    {
      id: "e35", niveau: 5, notions: ["limites"], type: "qcm",
      question: "Que veut dire l'expression « raison effective » dans la conclusion de Panis ?",
      options: [
        o("Si la pensée naturelle se confond avec la pensée normative, le monde objectif est déjà pénétré de normativité, ce que Hegel nomme Wirklichkeit", "C'est la thèse, à évaluer comme hypothèse en partie descriptive et métaphysique.", true),
        o("Tout ce qui existe est rationnel", "Hegel distingue l'effectivité de la simple existence.", false),
        o("La raison est toujours efficace dans l'histoire", "Ce n'est pas le sens.", false),
        o("La raison se réduit à l'utile", "Cela serait la solution instrumentale.", false),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["fonctions"], type: "qcm",
      question: "Pourquoi Panis refuse-t-il d'assimiler l'exposé dialectique à une histoire de la théorie ?",
      options: [
        o("Parce que l'histoire réelle connaît régressions, stagnations et bonds, alors que l'exposé suit l'ordre idéal d'un apprentissage (histoire « distillée » de Lakatos)", "Le matériau est le même, la fonction diffère.", true),
        o("Parce que l'histoire est toujours fausse", "Elle n'est pas fausse : elle décrit.", false),
        o("Parce que les auteurs ne citent jamais leurs devanciers", "Ils les citent.", false),
        o("Parce que l'exposé suit toujours la chronologie", "Il ne la suit pas toujours.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["limites", "contradiction"], type: "vraifaux",
      affirmation: "Une logique intuitionniste rejette le principe de non-contradiction $¬(p ∧ ¬p)$.",
      juste: false,
      pourquoi: "Elle refuse le tiers exclu en général, mais $¬(p ∧ ¬p)$ y est démontrable ; seuls le dialéthéisme ou certaines logiques à valeurs multiples le contestent.",
    },
    {
      id: "e38", niveau: 5, notions: ["aristote"], type: "qcm",
      question: "Quelle distinction Panis mobilise-t-il contre Dumont, pour qui Aristote juge ses devanciers à partir de lui-même ?",
      options: [
        o("Celle du contexte de découverte et du contexte de justification", "Dumont a raison pour la découverte ; pour la justification, la référence aux prédécesseurs est essentielle.", true),
        o("Celle du vrai et du faux", "Elle n'est pas en cause.", false),
        o("Celle de la forme et du contenu", "Elle concerne le débat avec Aristote sur les lieux.", false),
        o("Celle de l'analytique et du synthétique", "Elle n'est pas invoquée.", false),
      ],
    },
  ],
};

