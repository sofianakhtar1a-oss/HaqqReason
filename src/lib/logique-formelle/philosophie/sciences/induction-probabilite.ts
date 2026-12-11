import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const inductionProbabilite: Chapitre = {
  id: "induction-probabilite",
  titre: "Induction, abduction, confirmation et probabilité",
  resume:
    "L'inductivisme et ses points clefs, le problème de l'induction (Hume, Mill, Wittgenstein), l'énigme de Goodman et la projectibilité, l'abduction de Peirce et l'inférence à la meilleure explication, les solutions proposées (uniformité, causes, habitude, arguments pragmatiques, rejet popperien), la confirmation et ses limites (Hempel, les corbeaux), puis les probabilités (fréquentiste, épistémique, interne et externe, bayésienne) comme critère de choix des théories, et les raisons pour lesquelles « plus probable » ne veut pas dire « meilleur ».",
  notions: [
    { id: "inductivisme", nom: "L'inductivisme : principe d'induction, quatre thèses, observation chargée de théorie" },
    { id: "hume", nom: "Le problème de Hume : la fourchette, l'argument et la circularité" },
    { id: "uniformite", nom: "Le principe d'uniformité de la nature : Hume, Mill, Russell, Wittgenstein" },
    { id: "solutions", nom: "Les solutions : causes, habitude, arguments pragmatiques, rejet de l'induction" },
    { id: "goodman", nom: "L'énigme de Goodman : « vleu », excès d'hypothèses et choix des prédicats" },
    { id: "projectibilite", nom: "Implantation et projectibilité" },
    { id: "abduction", nom: "L'abduction de Peirce et l'inférence à la meilleure explication" },
    { id: "parcimonie", nom: "Le rasoir d'Ockham et la simplicité" },
    { id: "confirmation", nom: "Confirmation, méthode hypothético-déductive et asymétrie vérification-falsification" },
    { id: "corbeaux", nom: "Hempel et le paradoxe des corbeaux" },
    { id: "deux-probabilites", nom: "Probabilité fréquentiste et probabilité épistémique" },
    { id: "interne-externe", nom: "Probabilité externe et interne, relativité à un corpus" },
    { id: "bayesianisme", nom: "Bayésianisme : conditionnalisation, probabilités initiales, convergence" },
    { id: "probable-meilleur", nom: "Pourquoi plus probable ne veut pas dire meilleur : contenu, probabilité nulle, Popper-Miller, utilité" },
  ],
  sections: [
    {
      id: "inductivisme",
      titre: "L'inductivisme et ses points clefs",
      blocs: [
        {
          b: "p",
          t: "Quand on dit d'une affirmation scientifique qu'elle est « établie par l'expérience », on pense presque toujours à un raisonnement : on a vu beaucoup de cas, on conclut à une règle. Ce chapitre examine ce que vaut ce raisonnement, ce qui pourrait le justifier, ce que veut dire « confirmer » une hypothèse, et si le calcul des probabilités peut servir de critère pour choisir entre les théories. Il s'agit ici de **philosophie** de l'induction et de la confirmation. La distinction entre déduction, induction et abduction comme *types d'arguments* est faite dans le chapitre « Raisonner, argumenter, valider » (Logique propositionnelle) ; l'évaluation d'une induction particulière (taille et biais d'un échantillon, analogie, causalité) et l'intuition probabiliste élémentaire (taux de base, règle de Bayes) sont dans « Évaluer un argument » (Argumentation formelle) ; les confusions statistiques (taux de base négligé, sophisme du procureur, du joueur) sont dans « Les sophismes : les reconnaître, y répondre ». Ces chapitres ne sont pas répétés ici.",
        },
        {
          b: "def",
          titre: "induction",
          t: [
            "Au sens large, l'**induction** est tout raisonnement qui conclut à une proposition générale (ou à un cas non encore observé) à partir de cas particuliers, de telle sorte que la conclusion **dépasse** ce que les prémisses garantissent. Les Grecs l'appelaient *epagōgē* (le fait de conduire vers) ; la logique arabe, *istiqrāʾ* (voir le chapitre « Induction, analogie, absurde » de la logique arabe classique).",
            "Le **principe d'induction** s'énonce ainsi : si un grand nombre de *A* ont été observés dans des conditions variées, et si tous possédaient la propriété *B* sans qu'aucun *A* ne l'ait démentie, alors tous les *A* ont *B*. Ces trois conditions (beaucoup de cas, des conditions variées, aucun contre-exemple) sont celles que le philosophe des sciences Alan Chalmers reprend dans *Qu'est-ce que la science ?* (1976) pour présenter l'inductivisme.",
          ],
        },
        {
          b: "ex",
          titre: "des barres de métal",
          t: "On chauffe une barre de fer, on mesure sa dilatation ; puis une barre de cuivre, une barre de laiton, à des températures et dans des pièces différentes. Toutes se dilatent. On conclut : *les barres métalliques chauffées se dilatent.* C'est le premier temps, l'**induction** : des observations vers une loi. Ensuite on se sert de la loi pour **déduire** : cette barre de zinc que je viens de poser sur le feu va se dilater (une **prédiction**), et la dilatation du rail en été s'explique par la même loi (une **explication**). Le travail scientifique alterne donc deux gestes : induire la loi, puis la déduire dans des cas précis.",
        },
        {
          b: "def",
          titre: "inductivisme",
          t: [
            "L'**inductivisme** est la conception de la science selon laquelle la connaissance scientifique se tire de l'observation par généralisation. La version la plus simple, dite **inductivisme naïf**, découpe la démarche en trois temps : observer et expérimenter, puis théoriser (induire des lois), puis prévoir. On l'attribue d'ordinaire à Francis Bacon (*Novum Organum*, 1620).",
            "Cette attribution est un raccourci. Bacon juge au contraire « puérile » l'induction par simple énumération, qui s'arrête au premier cas contraire manquant. Il propose de dresser des **tables** : de présence (les cas où le phénomène apparaît), d'absence (les cas semblables où il manque) et de degrés (les cas où il varie), pour éliminer les causes qui ne tiennent pas. C'est le germe des méthodes que Mill systématisera au XIXᵉ siècle.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "T1. L'observation est sûre", t: "Les énoncés d'observation, formulés après un regard attentif, sont indubitables et servent de base solide à tout le reste." },
            { titre: "T2. Les lois sont faillibles, mais réfutables d'un coup", t: "Une loi est généralisée à partir d'un nombre limité de cas : elle reste faillible. En revanche une seule observation contraire suffit à la rejeter (c'est l'asymétrie entre vérifier et réfuter, examinée plus bas)." },
            { titre: "T3. Le progrès est cumulatif", t: "Les observations s'accumulent et les lois les résument ; la science avance par ajouts, car la masse des observations ne fait que croître." },
            { titre: "T4. Un critère de démarcation", t: "Un savoir est scientifique si ses lois ont été induites d'observations ; sinon, c'est de la spéculation." },
          ],
        },
        {
          b: "histoire",
          titre: "Contre l'autorité des livres",
          t: "L'inductivisme prolonge le conflit du XVIIᵉ siècle entre Galilée, Kepler, Newton et les philosophes aristotéliciens : chez les uns, on interroge la nature et on teste ; chez les autres, on s'appuie sur les textes d'Aristote. Bacon résume le programme en demandant de consulter la Nature plutôt que les livres. Newton en donne une forme canonique dans ses *Regulae philosophandi* (*Principia*, livre III, 1687) : la quatrième règle prescrit de tenir pour vraies les propositions induites des phénomènes, malgré les hypothèses contraires, tant que d'autres phénomènes ne les corrigent pas ou n'y marquent pas des exceptions.",
        },
        {
          b: "h",
          t: "Les premières critiques : l'observation n'est pas pure",
        },
        {
          b: "p",
          t: "La thèse T1 est la plus fragile. Un énoncé d'observation mobilise des concepts, des instruments et des théories sur le fonctionnement des instruments, de l'œil compris. Si ces théories sont fausses, l'énoncé peut l'être. On dit que l'observation est **chargée de théorie** (voir « Observation, perception et théorie » dans « Faillibilisme et histoire des réfutations » pour l'étude générale). Deux exemples classiques, que discute Chalmers, montrent ce que cela fait à l'inductivisme.",
        },
        {
          b: "ex",
          titre: "Vénus avant et après la lunette",
          t: "Avant la lunette, on tenait pour établi, à l'œil nu, que la taille apparente de Vénus ne change pas au cours de l'année. L'énoncé reposait sur une théorie implicite : l'œil évalue correctement la taille de petites sources lumineuses, ce qui est faux (l'éclat les fait paraître de même taille). Au télescope, Galilée (1610) voit que Vénus présente des **phases** et que sa taille apparente varie fortement, de plus de six fois entre ses deux extrêmes. Le modèle de Ptolémée, où Vénus reste toujours entre la Terre et le Soleil, ne prévoit que des croissants ; celui de Copernic prévoit les phases et les variations de taille. L'observation « à l'œil nu » était donc corrigée par la théorie et par l'instrument.",
        },
        {
          b: "ex",
          titre: "Hertz et les murs du laboratoire",
          t: "En 1888, Heinrich Hertz met en évidence les ondes électromagnétiques prévues par la théorie de Maxwell et mesure leur vitesse, qui devrait être celle de la lumière. Ses premières mesures divergeaient, parce que les ondes se réfléchissaient sur les murs de la pièce et interféraient avec les ondes directes. Un inductiviste pur, qui doit varier « les conditions » de l'expérience, ne saurait pas lesquelles : la couleur des chaussures de l'expérimentateur, le jour de la semaine, la position des murs ? C'est la théorie qui dit ce qui compte. La leçon est générale : **la règle « varier les conditions » présuppose déjà une théorie de ce qui est pertinent.**",
        },
        {
          b: "p",
          t: "On touche là l'une des difficultés de la condition « nombreuses observations » : *combien* ? Aucun nombre ne convient pour toutes les lois, et le critère de pertinence des conditions varie lui aussi avec la théorie. L'inductivisme n'est donc pas une méthode mécanique : il faut une théorie pour induire.",
        },
        {
          b: "piege",
          titre: "Qui est « inductiviste » ?",
          t: [
            "Ne confonds pas le sens courant avec certains emplois idiosyncratiques. Un lexique récent de « métascience » appelle « inductiviste » le mouvement qui va du **général** au particulier (des universaux aux singularités), alors que, dans l'usage de la philosophie des sciences, l'induction va du **particulier** au général et la déduction du général au particulier.",
            "Le même ouvrage emploie « abduction » pour un passage d'axiomes évidents à des singularités à actualiser, et « adductivité » (un mot de l'auteur) pour un raisonnement fermé sur ses préjugés. Ce sont des usages propres à cet auteur : l'abduction de Peirce est tout autre chose (voir plus bas), et elle n'a rien à voir avec le tiers exclu. Quand le mot de ton auteur n'est pas celui de la tradition, demande-lui sa définition. Ce que l'auteur vise par « adductivité », un raisonnement fermé sur ses préjugés, se rapproche du biais de confirmation (voir la Logique épistémique) et du rôle des paradigmes (voir « Paradigmes, incommensurabilité et choix des théories »).",
          ],
        },
        {
          b: "rem",
          titre: "Colligation, quasi-empirisme et apprentissage",
          t: [
            "William Whewell (*Philosophy of the Inductive Sciences*, 1840) appelle **colligation** (*colligation of facts*) l'acte par lequel l'esprit réunit des faits sous un concept qu'il apporte lui-même : les orbites des planètes deviennent des ellipses lorsque Kepler les pense ainsi. Pour Whewell la colligation n'est pas une simple somme d'observations, ce qui le sépare de l'inductivisme naïf. Mill, qui discute Whewell dans son *Système de logique* (1843, livre III), objecte que la colligation seule décrit et ne prouve rien : il faut encore vérifier.",
            "En science on combine d'ailleurs induction, déduction et abduction, et certaines disciplines usent de méthodes **quasi empiriques** : le terme vient d'Imre Lakatos (années 1960), pour des mathématiques où l'on teste des conjectures sur des exemples sans les prouver. Les métaphores conceptuelles employées en science sont d'une autre famille : ce sont des modèles, étudiés dans le domaine « Modèles, technologie, sciences de l'ingénieur et objectivité ».",
          ],
        },
        {
          b: "ex",
          titre: "Trois premiers impairs",
          t: "« Trois est impair et premier ; cinq est impair et premier ; sept est impair et premier ; donc tous les nombres impairs sont premiers ; en particulier dix-sept est premier. » Les trois premières phrases sont des **énoncés d'observation** (au sens de cas connus). Le passage à « tous les nombres impairs sont premiers » est une **induction** (une généralisation). Le passage de là à « dix-sept est premier » est une **déduction** valide, une instanciation. La généralisation est fausse : 9 = 3 × 3, 15 et 21 sont des contre-exemples. La conclusion sur dix-sept est pourtant vraie, par hasard : une déduction valide à partir d'une prémisse fausse peut donner une conclusion vraie. Leçon : trois cas favorables ne protègent pas une généralisation, et un contre-exemple suffit à la réfuter.",
        },
        {
          b: "retenir",
          t: [
            "L'**induction** généralise des cas ; sa conclusion dépasse ses prémisses, elle n'est pas déductivement valide.",
            "L'**inductivisme naïf** repose sur quatre thèses : observation sûre, lois faillibles mais réfutables d'un coup, progrès cumulatif, démarcation par l'induction.",
            "Bacon rejetait l'énumération simple et proposait des tables de présence, d'absence et de degrés.",
            "L'observation est **chargée de théorie** (Vénus, Hertz) : la variation des conditions suppose une théorie de leur pertinence.",
          ],
        },
      ],
    },
    {
      id: "hume",
      titre: "Le problème de l'induction : Hume, Mill, Wittgenstein",
      blocs: [
        {
          b: "p",
          t: "Si l'induction est le moteur de la science, il faut pouvoir dire pourquoi elle est légitime. Le premier à avoir posé la question dans toute sa rigueur est David Hume, dans le *Traité de la nature humaine* (1739-1740, livre I, 3ᵉ partie), puis dans l'*Enquête sur l'entendement humain* (1748, sections IV et V). C'est le **problème de l'induction**, ou problème de Hume. Il se pose pour les énoncés les plus puissants de la science, qui sont les plus généraux : on ne peut avoir essayé toutes les situations où s'appliquent la troisième loi de Newton (à toute force correspond une force opposée de même intensité) ou la loi de la gravitation universelle. Comment être sûr que la prochaine expérience ne les contredira pas ?",
        },
        {
          b: "def",
          titre: "fourchette de Hume",
          t: "Hume distingue deux sortes d'objets de la raison. Les **relations d'idées** (mathématiques, logique) se découvrent par la seule pensée, et leur contraire est contradictoire. Les **questions de fait** (« le soleil se lèvera demain ») ne se découvrent pas ainsi : leur contraire n'implique aucune contradiction et reste parfaitement concevable. Toute connaissance de l'inobservé relève donc de la seconde catégorie.",
        },
        {
          b: "p",
          t: "Voici l'argument, mis en forme (la numérotation est la nôtre, non celle de Hume).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout raisonnement sur une question de fait qui dépasse le témoignage actuel des sens ou de la mémoire repose sur le rapport de cause à effet.",
            "On ne connaît aucun rapport de cause à effet *a priori* : n'importe quel effet pourrait suivre n'importe quelle cause, sans contradiction. Il faut l'expérience.",
            "L'expérience ne livre que des cas passés et présents. Pour en tirer un jugement sur des cas futurs ou non observés, il faut supposer que le cours de la nature reste uniforme : que les cas non observés ressemblent aux cas observés.",
            "Cette supposition n'est pas démontrable : son contraire est concevable, donc non contradictoire.",
            "Elle n'est pas non plus établissable par l'expérience : on ne pourrait le faire qu'en inférant du passé au futur, ce qui suppose l'uniformité, précisément ce qu'on veut établir. Le raisonnement est circulaire.",
            "Donc aucune raison, démonstrative ou probable, ne justifie l'induction.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que Hume ne dit pas",
          t: "Hume ne dit pas qu'il faut cesser d'induire, ni que l'induction réussit rarement. Il demande ce qui **justifie rationnellement** la pratique, et répond : rien, sinon un mécanisme psychologique, l'habitude (voir « Les solutions »). Le problème est donc une question de droit (*quid juris*), non de fait : on sait très bien que nous induisons, que cela marche souvent, que les non-inducteurs ne vivent pas longtemps. La question est de savoir si cela peut être justifié sans cercle.",
        },
        {
          b: "ex",
          titre: "La circularité de « ça a marché jusqu'ici »",
          t: "« L'induction a réussi dans de nombreux cas passés ; donc elle réussira à l'avenir. » Cet argument est lui-même une induction : il passe de « a réussi » à « réussira » en supposant que l'avenir ressemble au passé. Il ne peut donc pas prouver la légitimité de l'induction sans la présupposer. Pas de validité déductive (de « tous les *A* observés sont *B* » on ne tire pas « tous les *A* sont *B* », il suffit d'un contre-exemple non observé) et pas de justification non circulaire : voilà le problème, dans sa forme la plus nue.",
        },
        {
          b: "ex",
          titre: "La dinde de Russell",
          t: "Bertrand Russell, dans *Problèmes de philosophie* (1912, chap. VI), imagine un poulet nourri chaque jour par la même main, qui finit par lui tordre le cou : l'animal avait « induit » une règle que rien ne garantissait. L'exemple est souvent raconté avec une dinde, nourrie à neuf heures chaque matin et abattue la veille de Noël. Il illustre le fait central : une prémisse vraie (« j'ai été nourrie tous les jours ») et une conclusion fausse (« je le serai demain ») sont compatibles, sans aucune faute de logique formelle. Plus l'induction est confirmée, plus la dinde est confiante ; c'est la veille de l'abattage que sa confiance est la plus grande.",
        },
        {
          b: "def",
          titre: "principe d'uniformité de la nature",
          t: [
            "Le **principe d'uniformité de la nature** est la supposition que le cours de la nature est stable : que les cas non observés ressemblent aux cas observés. Il se décline en une **continuité temporelle** (l'avenir ressemble au passé) et une **continuité spatiale** (ce qu'on observe ici vaut ailleurs : « les cygnes sont blancs aussi au Pérou »). Hume : si le cours de la nature pouvait changer, aucune expérience n'engendrerait la moindre inférence.",
            "Russell (1912) le formule comme la croyance que tout événement passé ou futur est un cas d'une loi générale sans exception. Remarque de précision : le postulat complet n'est pas qu'une continuité dans le temps, il l'est aussi dans l'espace, et ne se réduit pas à l'extrapolation.",
          ],
        },
        {
          b: "h",
          t: "Mill : choisir ses inductions",
        },
        {
          b: "p",
          t: "John Stuart Mill, dans le *Système de logique* (1843, livre III, « De l'induction »), pose l'uniformité comme principe fondamental, mais précise qu'elle résulte elle-même d'inductions particulières : on généralise d'abord des régularités locales (la chute des corps, le retour des saisons), puis la régularité en général. Elle n'est « fondamentale » que du point de vue des déductions qu'on en tire ; son fondement est inductif. Le fondement de l'uniformité est donc inductif, et la question de la circularité se pose à nouveau (voir « Les solutions »). Pour lui, la difficulté pratique n'est pas de faire des inductions mais de les **choisir** : parmi toutes les propositions générales que nous tenons pour vraies, il faut trier celles qui donnent des marques fiables. Les inductions qui s'accordent se renforcent mutuellement ; celles qui conduisent à des conséquences inconciliables doivent faire abandonner ou nuancer l'une d'elles. Mill applique ainsi une exigence de non-contradiction externe entre propositions admises.",
        },
        {
          b: "p",
          t: "Sa contribution la plus célèbre est la codification des **méthodes d'investigation expérimentale** (livre III, chap. VIII) : accord, différence, méthode conjointe, variations concomitantes, résidus. Elles sont présentées dans « Évaluer un argument », avec leurs parallèles dans la logique arabe (*dawarān*, *sabr wa taqsīm*). Du point de vue philosophique, leurs limites éclairent le problème :",
        },
        {
          b: "liste",
          items: [
            "elles **présupposent le déterminisme** : que tout phénomène a une cause suffisante (la « loi de causation universelle », que Mill tient elle-même pour une induction) ;",
            "elles opèrent sur une **liste de circonstances candidates** que seule une théorie peut fournir (c'est le problème de Hertz) ;",
            "elles se heurtent à la **pluralité des causes** (un même effet peut avoir plusieurs causes) et à l'**intrication des effets** (plusieurs causes agissant ensemble), que Mill discute lui-même ;",
            "elles ne disent pas **pourquoi** une régularité continuera : elles utilisent l'uniformité, elles ne la fondent pas.",
          ],
        },
        {
          b: "h",
          t: "Wittgenstein : une procédure sans fondement logique",
        },
        {
          b: "p",
          t: "Dans le *Tractatus logico-philosophicus* (1921), Wittgenstein écrit que la procédure d'induction consiste à adopter la loi la plus simple compatible avec nos expériences (6.363) ; que cette procédure n'a pas de fondement logique, seulement un fondement psychologique (6.3631) ; et que « le soleil se lèvera demain » est une hypothèse : nous ne savons pas s'il se lèvera (6.36311). La prédiction sort ainsi du **savoir** pour entrer dans la conjecture. La conséquence est lourde : si l'« hypothétique » exclut du savoir, il n'y a presque plus de savoir.",
        },
        {
          b: "p",
          t: "Le Wittgenstein tardif corrige ce point. Dans les *Recherches philosophiques* (§§ 478-482) il observe que l'on s'étonnerait de quelqu'un qui dirait que l'expérience passée ne peut être une raison de s'attendre à quoi que ce soit ; dans *De la certitude* (posthume, 1969), il décrit des propositions-« gonds » qui ne sont pas douteuses parce que le doute et la recherche reposent sur elles. On peut y voir des arguments **pragmatiques** : voir « Les solutions ».",
        },
        {
          b: "retenir",
          t: [
            "**Problème de Hume** : aucun argument non circulaire ne justifie le passage des cas observés aux cas non observés ; la fourchette (relations d'idées contre questions de fait) ferme les deux voies, démonstrative et probable.",
            "**Uniformité de la nature** : temporelle et spatiale ; elle est présupposée par toute induction ; elle ne se démontre ni ne se prouve sans cercle.",
            "**Mill** : l'uniformité est le résultat d'inductions particulières ; ses méthodes présupposent déterminisme et liste de candidats ; la difficulté est de choisir les inductions.",
            "**Wittgenstein** : le premier Tractatus fait de la prédiction une hypothèse ; le second Wittgenstein admet des raisons pragmatiques.",
          ],
        },
      ],
    },
    {
      id: "goodman",
      titre: "L'énigme de Goodman et la projectibilité",
      blocs: [
        {
          b: "p",
          t: "Hume demandait pourquoi projeter le passé sur l'avenir. Nelson Goodman (*Fact, Fiction, and Forecast*, Londres 1954, puis Harvard 1955 ; traduit en français sous le titre *Faits, fictions et prédictions*) montre qu'une difficulté subsiste même si l'on accepte l'uniformité : **selon quelle régularité projeter ?** C'est la « nouvelle énigme de l'induction ». Le site ne la mentionnait jusqu'ici que par une allusion (voir « Évaluer un argument ») : la voici en entier.",
        },
        {
          b: "def",
          titre: "vleu (grue)",
          t: "Soit *t* un instant futur, fixé d'avance (le 1ᵉʳ janvier de l'an 3000). Goodman appelle **vleu** (*grue* en anglais) tout objet qui est **vert s'il est examiné avant *t*** et **bleu dans les autres cas**. Un objet vleu est donc : une émeraude verte examinée aujourd'hui, ou un saphir bleu examiné après *t*. Définition symétrique : est **bleert** (*bleen*) tout objet bleu examiné avant *t* ou vert examiné après. Rien dans ce prédicat n'est contradictoire ni mystérieux : on peut vérifier, pour chaque objet, s'il est vleu.",
        },
        {
          b: "ex",
          titre: "Deux hypothèses pour les mêmes émeraudes",
          t: "Jusqu'à aujourd'hui (avant *t*), on a examiné des milliers d'émeraudes ; toutes sont vertes, donc toutes sont aussi vleues (vertes et examinées avant *t*). Les mêmes observations confirment « toutes les émeraudes sont vertes » et « toutes les émeraudes sont vleues ». Mais ces deux hypothèses prédisent des choses incompatibles pour la première émeraude examinée après *t* : la première la prédit verte, la seconde bleue. Aucune règle purement **formelle** d'induction (« généralise ce qui est observé ») ne tranche, puisqu'elle s'applique de la même façon aux deux prédicats.",
        },
        {
          b: "rem",
          titre: "« Vleu » n'est pas « vert ou bleu »",
          t: "On rencontre parfois une version simplifiée où « vleu » devient la disjonction « vert ou bleu » (« toutes les émeraudes sont vertes ou bleues »). C'est une erreur de simplification. Cette hypothèse-là a une propriété triviale : elle est impliquée par « toutes les émeraudes sont vertes », donc tout cas qui confirme « vert » confirme aussi « vert ou bleu », et elle ne prédit rien de faux (si l'émeraude est verte, elle est bien « verte ou bleue »). Le vrai « vleu » dépend de la date d'examen : il fait des prédictions **différentes** de celles de « vert ». Le défaut de « vleu » n'est pas la disjonction, c'est la référence à un instant *t*.",
        },
        {
          b: "p",
          t: "La réponse la plus spontanée, « vleu est un prédicat artificiel qui mentionne une date », ne tient pas telle quelle. Rudolf Carnap a fait valoir que « vleu » est un prédicat **positionnel** (il renvoie à un point du temps), alors que « vert » est qualitatif. Goodman réplique par la symétrie : dans un langage dont les prédicats primitifs seraient « vleu » et « bleert », c'est « vert » qui s'écrirait avec une date (*vert* = vleu avant *t*, bleert après *t*). Ce qui est positionnel dépend du vocabulaire de départ, donc cela ne peut pas fonder la distinction.",
        },
        {
          b: "h",
          t: "Deux problèmes distincts",
        },
        {
          b: "p",
          t: "L'énigme mêle en réalité deux difficultés, qu'il faut séparer. Elles sont liées, mais indépendantes : résoudre l'une ne règle pas l'autre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'excès d'hypothèses", t: "Une même donnée, quelle qu'elle soit, confirme une infinité de généralisations incompatibles. Même avec des prédicats irréprochables, « cette émeraude est verte » est conforme à « toutes les émeraudes sont vertes », à « toutes sont vertes sauf celles de la mine X » et à bien d'autres. Écarter « vleu » n'écarte pas « toutes les émeraudes seront bleues ou vertes à l'avenir »." },
            { titre: "Le choix des prédicats pertinents", t: "Pourquoi projeter « vert » plutôt que « vleu » ? Même si l'on avait trouvé une règle qui limite le nombre de généralisations pour les prédicats donnés, il faudrait encore dire quels prédicats sont **projetables**. Résoudre l'excès d'hypothèses ne règle pas ce second point : on peut avoir une règle excellente pour « vert » et « bleu », et se retrouver devant « verouge » (un prédicat qui s'appliquerait à un érable : vert en été, rouge en automne) ou « vleu »." },
          ],
        },
        {
          b: "ex",
          titre: "Une pierre tombe au pied de la tour",
          t: "L'argument de la tour, que rapporte Paul Feyerabend et qu'on prête à Galilée, illustre l'excès d'hypothèses : une pierre lâchée du haut d'une tour tombe à son pied. On y voyait la preuve que la Terre est immobile ; or l'observation est tout aussi bien impliquée par la théorie de Copernic (le mouvement de la Terre est partagé par la pierre) que par celle de Ptolémée. Un même énoncé d'observation soutient donc deux théories incompatibles. Pour départager il faut plus d'observations, ou un critère de choix entre théories, non une règle d'induction.",
        },
        {
          b: "p",
          t: "Les conséquences en sont considérables. La confirmation empirique est **nécessaire**, puisqu'une théorie contredite par l'expérience est écartée, mais **insuffisante** : plusieurs théories incompatibles peuvent être empiriquement adéquates sans que l'on sache laquelle est valide. Panis en tire la nécessité d'un critère de préférence (voir « Pourquoi plus probable ne veut pas dire meilleur » plus bas et le chapitre « Progrès, vérisimilitude et démonstration dialectique »).",
        },
        {
          b: "ex",
          titre: "Trois hypothèses sur les corbeaux",
          t: "Tous les corbeaux observés sont noirs. Trois hypothèses incompatibles sont confirmées par ces mêmes observations : (1) tous les corbeaux sont noirs ; (2) aucun corbeau n'est noir, sauf ceux qui ont été observés ; (3) tous les corbeaux sont noirs jusqu'à demain, puis blancs. La troisième est une variante du « vleu ». À ne pas confondre avec le paradoxe de Hempel, dit « des corbeaux », étudié plus bas.",
        },
        {
          b: "h",
          t: "Implantation et projectibilité",
        },
        {
          b: "def",
          titre: "implantation (entrenchment)",
          t: "Pour Goodman, un prédicat est d'autant mieux **implanté** qu'il a été plus souvent projeté avec succès dans notre pratique : on a employé « vert » pour des milliers de prédictions et de généralisations, jamais « vleu ». L'implantation permet de distinguer des espèces **authentiques** (celles que nomment des prédicats bien implantés) et des espèces artificielles. Deux choses sont d'autant plus apparentées que le prédicat qui leur est commun est spécifique et bien implanté.",
        },
        {
          b: "def",
          titre: "hypothèse projectible",
          t: [
            "Une hypothèse est **projectible** si elle peut légitimement servir à prédire des cas non examinés. Goodman donne des conditions : elle est **soutenue** (certains cas examinés la confirment), **non violée** (aucun cas contraire), **non épuisée** (il reste des cas non examinés, sinon il n'y a rien à projeter) et **non supplantée** : si deux hypothèses incompatibles sont toutes deux soutenues, non violées et non épuisées, on compare leurs prédicats, et celle dont le prédicat est le mieux implanté l'emporte.",
            "La projectibilité est donc **comparative** : elle se règle par confrontation avec d'autres projections, ce qui prépare l'idée que justifier une induction, c'est choisir entre des positions concurrentes (voir « Les solutions »).",
          ],
        },
        {
          b: "rem",
          titre: "Une correction sur les critères",
          t: "Certains résumés écrivent que l'hypothèse doit être « exhaustivement parcourue » (la classe épuisée). C'est l'inverse : Goodman exige une hypothèse **non épuisée**, car une hypothèse dont tous les cas sont examinés n'est plus une projection.",
        },
        {
          b: "p",
          t: "Cette solution est controversée. Elle fait dépendre la rationalité de l'induction de l'**histoire de notre langage** (ce qui a été projeté), donc du langage courant et de l'accord entre locuteurs : une intersubjectivité plutôt qu'une preuve. W. V. O. Quine (« Natural Kinds », 1969) y voit un cas particulier de la question des **espèces naturelles** : nos inductions réussissent parce que nos catégories de similarité sont, par sélection naturelle et par apprentissage, à peu près accordées aux régularités du monde. Cette réponse est causale, non logique ; elle explique le succès sans justifier au sens de Hume.",
        },
        {
          b: "h",
          t: "Qu'est-ce qui est induction ? Une thèse de délimitation",
        },
        {
          b: "p",
          t: "Faut-il appeler « induction » toute inférence d'une proposition générale qui ne contredit pas les cas connus ? Avec cette définition **large**, « toutes les émeraudes sont vertes ou bleues » est une induction : la disjonction étant impliquée par chacun de ses membres, elle est compatible avec tous les cas connus, et la profusion d'hypothèses frappe l'induction. Panis (*La démonstration dialectique*) propose une définition **étroite** : l'induction ne fait que généraliser les propriétés **connues** (les cas observés ou autrement donnés), et la prédiction ne fait qu'extrapoler à partir de cas singuliers connus. Avec elle, ajouter « ou bleu », une possibilité jamais observée, sort de l'induction : le paradoxe de l'excès d'hypothèses ne l'atteint plus.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'induction généralise seulement ce qui est connu.",
            "La conclusion « vertes ou bleues » ajoute un prédicat (bleu) sans appui dans les cas connus.",
            "Donc ce n'est pas une induction.",
            "Donc le paradoxe de l'excès d'hypothèses (au sens de la disjonction) ne l'atteint pas.",
          ],
        },
        {
          b: "rem",
          titre: "Une stipulation, des objections",
          t: [
            "La restriction est une **stipulation** de l'auteur, que Goodman ne partage pas ; il faut la présenter comme telle. Les « cas connus » ne sont d'ailleurs pas tous observés : on généralise aussi sur des nombres, sur des interprétations de comportements (Hilary Putnam le souligne dans l'avant-propos, 1983, à l'ouvrage de Goodman). Limiter les cas « connus » aux seuls cas observés serait trop étroit.",
            "Objection : si l'on admet « vleu » comme prédicat de départ, on peut induire légitimement « toutes les émeraudes sont vleues ». Réponse de Panis : oui ; mais on ne peut pas passer à « vleues ou rouges » sans avoir justifié un nouveau prédicat (disons « vleuge ») : le choix des prédicats reste un problème à part.",
          ],
        },
        {
          b: "h",
          t: "L'énigme touche aussi la réfutation",
        },
        {
          b: "p",
          t: "Ian Hacking (*Le plus pur nominalisme*, trad. fr. 1993) étend l'énigme au-delà de l'induction : à la prédiction, à la signification, au choix des prédicats. Il montre qu'elle n'est pas un problème réservé aux inductivistes : pour toute conjecture physique que Popper voudrait tester, il existe une infinité de conjectures « goodmaniennes » incompatibles avec elle, **aussi testables** et aussi conformes aux faits connus. La réfutation ne les écarte pas davantage que la confirmation (voir « Réfutabilité, démarcation et critique de la falsification »). Panis objecte à Hacking de ne pas parler de l'**abduction**, le cas où, selon lui, l'énigme s'applique sans conteste (voir section suivante).",
        },
        {
          b: "retenir",
          t: [
            "**Vleu** : vert si examiné avant *t*, bleu sinon ; les mêmes observations confirment « vert » et « vleu », qui prédisent des couleurs différentes après *t*.",
            "Deux problèmes : l'**excès d'hypothèses** (une donnée confirme une infinité de généralisations) et le choix des **prédicats projetables**.",
            "La solution de Goodman : l'**implantation** ; une hypothèse est projectible si elle est soutenue, non violée, non épuisée et non supplantée.",
            "L'énigme est plus qu'un problème d'induction : elle vise aussi la prédiction, la signification et la réfutation.",
          ],
        },
      ],
    },
    {
      id: "abduction",
      titre: "Abduction et inférence à la meilleure explication",
      blocs: [
        {
          b: "p",
          t: "L'induction va des cas à la règle. Un autre raisonnement risqué remonte d'un **fait** à ce qui l'explique : c'est l'abduction. Le chapitre « Évaluer un argument » (Argumentation formelle) donne la liste des vertus qui permettent de comparer des explications ; on étudie ici l'origine de la notion, son statut philosophique et ses difficultés.",
        },
        {
          b: "def",
          titre: "raisonnements risqués",
          t: "On appelle **raisonnements risqués** ceux dont la conclusion dépasse ce que les prémisses garantissent : la généralisation (induction), l'extrapolation vers le futur (prédiction), la **projection faible** (« les cygnes sont blancs aussi au Pérou ») et l'abduction (l'hypothèse explicative, ou l'identification d'une cause à partir d'un fait). La logique déductive les déclare invalides, et pourtant tout le monde les pratique : on admet que le jour reviendra, les physiciens étendent à tous les électrons ce qu'ils observent sur quelques-uns, les astronomes enchaînent des prédictions, les médecins des abductions.",
        },
        {
          b: "h",
          t: "Peirce : hypothèse, rétroduction, abduction",
        },
        {
          b: "p",
          t: "Charles Sanders Peirce a donné à l'abduction son statut philosophique. Il l'a d'abord appelée **hypothèse**, dans « On the Natural Classification of Arguments » (1867), puis, en 1878, dans « Deduction, Induction, and Hypothesis », où il la présente comme un syllogisme renversé. Il a ensuite retenu les noms d'**abduction** et de **rétroduction**, et révisé sa doctrine, notamment dans les conférences de Harvard (1903).",
        },
        {
          b: "ex",
          titre: "Le sac de haricots de Peirce (1878)",
          t: "Peirce illustre trois raisonnements avec un sac de haricots. **Déduction** : règle (« tous les haricots de ce sac sont blancs »), cas (« ces haricots viennent de ce sac »), donc résultat (« ces haricots sont blancs »). **Induction** : cas (« ces haricots viennent de ce sac »), résultat (« ils sont blancs »), donc règle (« tous les haricots du sac sont blancs »). **Hypothèse (abduction)** : règle (« tous les haricots de ce sac sont blancs »), résultat (« ces haricots sont blancs »), donc cas (« ils viennent de ce sac »). Même trois propositions, trois ordres d'assemblage.",
        },
        {
          b: "def",
          titre: "abduction",
          t: [
            "L'**abduction** est l'inférence qui forme une hypothèse explicative à partir d'un ou plusieurs faits. Sa forme de 1903 : « Le fait surprenant *C* est observé. Si *A* était vrai, *C* irait de soi. Donc il y a lieu de soupçonner que *A* est vrai. »",
            "Panis la définit plus largement : établir une proposition générale explicative, ou une dénomination générale, à partir d'un ou plusieurs faits particuliers. Chez Peirce, l'abduction ne conclut pas à une vérité probable : elle **suggère** une hypothèse à mettre à l'épreuve. Le travail scientifique est une chaîne : l'abduction propose, la déduction en tire des conséquences, l'induction les teste.",
          ],
        },
        {
          b: "rem",
          titre: "Une correction sur Peirce",
          t: "On lit que l'abduction est un syllogisme « probable » dont la majeure est certaine et la mineure possible. C'est inexact : dans les écrits de 1878 et 1903, l'abduction est l'**opération qui produit** une hypothèse (le raisonnement n'est pas validé par une probabilité qu'on lui attribuerait), et la date de 1867 correspond à la première version, sous le nom d'hypothèse. Sa justification pour Peirce est pragmatique : c'est la seule opération qui introduise une idée nouvelle, et l'on peut espérer, par une sorte d'instinct d'accord avec la nature, qu'elle tombe souvent juste.",
        },
        {
          b: "p",
          t: "Peirce et ses continuateurs (Umberto Eco, *Kant et l'ornithorynque*) rattachent l'abduction au **jugement réfléchissant** de Kant (*Critique de la faculté de juger*, 1790) et au schématisme : l'esprit trouve une règle générale pour un cas qui n'en a pas. Comme pour l'habitude chez Hume, cela **décrit** comment l'esprit procède ; cela ne dit pas pourquoi la conclusion est acceptable. Justifier les raisonnements risqués demande une théorie **normative** ou évaluative, non une simple description psychologique (voir « Les solutions »).",
        },
        {
          b: "h",
          t: "L'excès d'hypothèses est d'abord le problème de l'abduction",
        },
        {
          b: "ex",
          titre: "La gorge irritée",
          t: "Un patient se plaint d'une gorge irritée. Ce symptôme confirme l'angine, la grippe, la pharyngite, mais aussi « grippe et angine ensemble », et de multiples combinaisons, sans compter les causes plus rares. Une même donnée confirme une infinité d'explications compatibles : c'est le cas typique où l'énigme de Goodman s'applique sans conteste, car la profusion d'hypothèses est le quotidien de l'abduction. Panis y voit le lien manquant : l'excès d'hypothèses concerne d'abord l'abduction, que Hacking ne mentionne pas.",
        },
        {
          b: "p",
          t: "La seule uniformité ne suffit pas ici : une gorge qui reste enflammée demain ne départage pas angine, grippe et pharyngite. Il faut des faits supplémentaires (fièvre, ganglions, langue colorée), et c'est ce que fait le médecin ; la confirmation par faits concomitants est étudiée plus bas.",
        },
        {
          b: "h",
          t: "L'inférence à la meilleure explication",
        },
        {
          b: "p",
          t: "Gilbert Harman (1965) a nommé **inférence à la meilleure explication** (IME) le raisonnement qui conclut, parmi plusieurs hypothèses en lice, à celle qui explique le mieux les faits. On la distingue de l'abduction de Peirce : celle-ci **forme** l'hypothèse ; l'IME **choisit** entre hypothèses déjà formées. Les discussions contemporaines portent sur trois points.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Explication et probabilité", t: "Peter Lipton (*Inference to the Best Explanation*, 1991 ; 2ᵉ éd. 2004) distingue l'explication la plus **probable** (*likely*) de la plus **belle** (*lovely*, celle qui nous donnerait la meilleure compréhension). L'IME suppose que l'une guide vers l'autre." },
            { titre: "« Le meilleur d'un mauvais lot »", t: "Bas van Fraassen (*Laws and Symmetry*, 1989) objecte que, même si l'une de nos hypothèses est la meilleure du lot, il faudrait encore avoir de bonnes raisons de croire que la vraie y figure : la meilleure peut être la moins mauvaise d'un lot où la vérité manque. Il ajoute que rien ne garantit que nos critères de qualité mènent au vrai." },
            { titre: "Un cas de bayésianisme ?", t: "Certains soutiennent que l'IME est un bayésianisme déguisé : les vertus explicatives (simplicité, portée) se traduiraient en probabilités initiales élevées ou en rapports de vraisemblance favorables. D'autres y voient un guide indépendant des probabilités. Le débat reste ouvert (voir « Probabilité interne et externe, bayésianisme »)." },
          ],
        },
        {
          b: "ex",
          titre: "Les petites perceptions de Leibniz",
          t: "Leibniz pose des **petites perceptions**, des représentations sans conscience, parce qu'elles expliquent des phénomènes variés : le bruit de la mer, formé de milliers de gouttes qu'on n'entend pas une à une, les impressions trop petites, trop nombreuses ou trop unies pour être remarquées. C'est la même procédure que le recours aux corpuscules invisibles en physique : on pose une entité inobservable parce qu'elle rend compte de faits observables. Voir le chapitre « Leibniz : perception, conscience et petites perceptions » (Philosophie de l'esprit).",
        },
        {
          b: "h",
          t: "Le rasoir d'Ockham : simplicité et vérité",
        },
        {
          b: "def",
          titre: "rasoir d'Ockham, principe de parcimonie",
          t: [
            "Le **principe de parcimonie**, ou **rasoir d'Ockham**, demande, à explications équivalentes, de préférer la plus simple : de ne pas multiplier les entités sans nécessité. On l'attribue à Guillaume d'Ockham (XIVᵉ siècle). La formule consacrée, *entia non sunt multiplicanda praeter necessitatem*, n'est pas textuellement de lui : elle est attestée plus tard (au XVIIᵉ siècle chez des scotistes, notamment John Punch), et Ockham écrit plutôt qu'on ne pose pas de pluralité sans nécessité.",
            "Au sens de Wittgenstein (*Tractatus*, 6.363), l'induction elle-même est le choix de la loi la plus simple compatible avec l'expérience.",
          ],
        },
        {
          b: "p",
          t: "L'usage du rasoir est plus étroit qu'on ne croit. Deux théories sont rarement **équivalentes** : l'une explique plus de faits, l'autre moins ; la simplicité ne doit jamais être payée du sacrifice de l'explication des exceptions. Quand une exception se répète, il faut une explication nouvelle, la plus simple possible, qui doit alors être préférée à l'ancienne. Les approches modernes, fondées sur la théorie de l'information, rendent le compromis explicite : la **longueur de description minimale** (MDL) et des critères comme l'AIC mesurent la simplicité d'une théorie (le nombre de paramètres, la brièveté de sa description) contre sa portée (son ajustement aux données). En systématique, Guillaume Lecointre rappelle que le meilleur scénario est celui qui suppose le moins d'hypothèses *ad hoc* non documentées.",
        },
        {
          b: "piege",
          titre: "La parcimonie n'est pas un critère de vérité",
          t: "Le rasoir dit **quoi préférer en pratique**, non ce qui est vrai. La nature n'est pas tenue d'être simple. Un rasoir qui garantirait la vérité exigerait un argument (par exemple que le monde est probablement simple), qu'il faudrait lui-même justifier. Et la simplicité dépend du vocabulaire : « vleu » est plus simple que « vert » dans un langage où « vleu » est primitif. Sur les critères de choix entre théories rivales, voir « Paradigmes, incommensurabilité et choix des théories ».",
        },
        {
          b: "retenir",
          t: [
            "Les **raisonnements risqués** (induction, prédiction, projection, abduction) dépassent leurs prémisses et sont pourtant universels.",
            "**Peirce** : l'abduction forme l'hypothèse ; la déduction en tire des conséquences ; l'induction les teste. Une description de l'esprit ne justifie pas la conclusion.",
            "L'**excès d'hypothèses** est le problème de l'abduction : un même fait s'explique de plusieurs façons.",
            "L'**IME** (Harman, Lipton) compare des hypothèses ; l'objection de van Fraassen est celle du « meilleur d'un mauvais lot ».",
            "Le **rasoir d'Ockham** est un critère de choix, non de vérité.",
          ],
        },
      ],
    },
    {
      id: "solutions",
      titre: "Les solutions : uniformité, causes, habitude, arguments pragmatiques",
      blocs: [
        {
          b: "p",
          t: "Devant le problème de Hume, on a proposé plusieurs sortes de réponses. Avant de les examiner, deux remarques de méthode valent pour toutes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Descriptif ou normatif ?", t: "Expliquer **comment** on raisonne (par habitude, par schématisme) est une tâche de psychologie. Justifier les raisonnements risqués demande une théorie **normative** ou évaluative : dire **quand** il est légitime de raisonner ainsi. Une explication de l'origine ne répond pas à la question du droit (genèse psychologique ≠ validité)." },
            { titre: "Deux étapes", t: "(1) Modérer la prétention : on ne prétend plus à la nécessité qui lie les prémisses à la conclusion, mais à une validité plus modeste (« il y a de fortes chances », « c'est la moins mauvaise solution »). Ce n'est pas du relativisme, car on défend une seule position, de façon mesurée. (2) Trouver la méthode qui satisfait cette prétention modeste : probabilités, falsificationnisme, confirmation, etc." },
          ],
        },
        {
          b: "rem",
          titre: "Sens de « validité » ici",
          t: "Panis emploie « validité » au sens large : l'ensemble des valeurs qui commandent l'acceptation rationnelle d'une position (validité formelle, vérité empirique, véracité), à la suite de la pragmatique formelle d'Apel et Habermas. Dans ce sens, une induction peut être **valide** sans être *déductivement valide*. Sur le rapport avec l'acceptabilité rationnelle, voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence » (Théorie de la connaissance).",
        },
        {
          b: "h",
          t: "1. Démontrer l'uniformité",
        },
        {
          b: "p",
          t: "Si l'on pouvait établir que la réalité est stable, la prédiction serait valide : « ce cygne sera blanc demain » découlerait de « ce cygne est blanc aujourd'hui » et de la stabilité. Cette stratégie est la plus naturelle, mais elle se heurte à des obstacles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Elle ne couvre qu'une partie des raisonnements risqués.** La continuité temporelle justifie « ce cygne sera blanc demain » ; elle ne justifie ni « le prochain cygne observé sera blanc », ni « les cygnes sont blancs au Pérou » (il faudrait la continuité **spatiale**), ni « tous les cygnes sont blancs » (qui est fausse alors que les autres sont vraies ou incertaines : ce sont des raisonnements distincts). Et elle ne suffit pas à l'abduction.",
            "**L'observation ne livre que des cas singuliers** : on ne peut pas observer la continuité en général.",
            "**Chercher la continuité dans le réel présuppose circulairement ce qu'on veut établir** (Hume, Hacking).",
            "**L'observation dément souvent la continuité** : le Soleil se lève chaque matin, sauf dans l'Arctique en hiver ; « les cygnes sont blancs » était vrai de l'Europe jusqu'à la découverte, en 1697, de cygnes noirs en Australie-Occidentale par l'expédition de Willem de Vlamingh. Chaque régularité a un domaine de validité qu'il faut établir.",
          ],
        },
        {
          b: "p",
          t: "Goodman raille l'auteur typique qui invoque l'uniformité de la nature, se demande comment la justifier, puis l'admet comme supposition indispensable : on ne justifie pas des prédictions en recourant à une hypothèse non confirmée, voire douteuse, surtout au moment où l'on cherche justement à justifier.",
        },
        {
          b: "h",
          t: "2. Fonder la continuité sur des causes",
        },
        {
          b: "p",
          t: "On peut tenter de fonder la stabilité sur des théories causales : pourquoi le Soleil se lève, d'où viennent les éclipses. Kant a donné à cette idée sa forme philosophique : pour répondre à Hume, il fait du principe de causalité une condition *a priori* de l'expérience possible (*Critique de la raison pure*, « Seconde analogie de l'expérience », 1781 et 1787). Mais cela ne règle pas la validité d'une loi causale particulière, qui reste empirique.",
        },
        {
          b: "p",
          t: "L'objection principale est que l'on peut prédire sans théorie causale. Celui qui ignore l'astronomie et dit « le Soleil se lèvera demain » n'est pas plus déraisonnable que l'astronome. La théorie causale n'est donc pas **nécessaire** pour justifier une prédiction ; la question devient : comment justifier une prédiction en l'absence de toute théorie causale ? (Voir Hume, section IV de l'*Enquête*, « Doutes sceptiques » ; Karl-Otto Apel, *La controverse expliquer-comprendre*.)",
        },
        {
          b: "h",
          t: "3. Hume lui-même : l'habitude",
        },
        {
          b: "p",
          t: "Hume propose une « solution sceptique » (*Enquête*, section V) : nous croyons que le futur ressemblera au passé par **habitude** (*custom*), principe de la nature humaine qui nous fait attendre la suite après des conjonctions répétées. La confiance dans les prédictions s'explique donc **subjectivement**, non par un examen du réel.",
        },
        {
          b: "piege",
          titre: "Genèse et justification",
          t: "L'habitude explique pourquoi nous prédisons ; elle ne dit rien de notre **droit** de le faire. « Remonter aux origines n'est pas établir la validité » : c'est la critique classique, que Goodman rapporte et que Popper formule aussi (*Conjectures et réfutations*). Hume lui-même ne prétend pas que l'habitude justifie : il dit qu'elle est le guide de la vie, non une raison. Ne confonds jamais la cause psychologique d'une croyance avec sa justification.",
        },
        {
          b: "h",
          t: "4. Les arguments pragmatiques",
        },
        {
          b: "p",
          t: "Plutôt que de justifier la stabilité, on peut montrer qu'y renoncer est pire. Un argument inspiré de Wittgenstein (*De la certitude*) : si je doutais que l'objet rangé dans le tiroir y soit encore, je devrais ouvrir et fermer le tiroir sans fin pour vérifier. Plus généralement, rejeter la stabilité de la réalité mène à des conduites absurdes, contraires à la survie.",
        },
        {
          b: "argument",
          premisses: ["¬p → q", "q → ¬r"],
          conclusion: "r → p",
          legende: "p : « la stabilité de la réalité est admise » ; q : « on se conduit de façon absurde, contraire à la survie » ; r : « la conduite est rationnelle ». Si l'on rejette la stabilité, on se conduit absurdement ; une conduite absurde n'est pas rationnelle ; donc une conduite rationnelle admet la stabilité.",
        },
        {
          b: "p",
          t: "Ce schéma conclut que la thèse de la stabilité est **meilleure que son contraire**, donc rationnelle, et que les prédictions qui s'y appuient le sont aussi. Il évite la « misologie » de Hume (la haine de la raison, qu'on lui reproche de laisser comme seule issue) et l'irrationalisme qui en découle. Hume lui-même emploie des arguments pragmatiques (*Enquête*, section VIII, « De la liberté et de la nécessité ») : sans uniformité des conduites humaines, ni histoire, ni politique, ni morale ne seraient possibles. La continuité serait ainsi fondée aussi sur ses conséquences pratiques.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Reichenbach : la justification pragmatique", t: "Hans Reichenbach (*Experience and Prediction*, 1938 ; *The Theory of Probability*, 1949) ne prétend pas prouver que l'induction réussira. Il soutient que **si** une méthode peut trouver la limite de la fréquence relative d'un événement, alors la « règle droite » (prendre la fréquence observée pour limite) la trouvera à la longue ; et que si aucune méthode n'y parvient, on ne perd rien à l'avoir essayée. Objection (Wesley Salmon) : d'autres règles asymptotiquement équivalentes donnent, à l'infini, la même limite et divergent à tout moment fini ; sans argument de plus, on ne peut choisir." },
            { titre: "Strawson : la dissolution", t: "Peter Strawson (*Introduction to Logical Theory*, 1952) soutient que demander si l'induction est « rationnelle » en dehors de nos critères revient à demander si la loi est légale : c'est elle qui définit ce qu'est être raisonnable. Objection : la question n'est pas de savoir si l'on est conforme aux règles, mais si les règles conduisent au vrai." },
            { titre: "Wittgenstein : les gonds", t: "Le second Wittgenstein montre que le doute radical présuppose des certitudes qui ne sont ni prouvées ni infondées : elles tiennent le reste en place. La stabilité de la réalité est l'un de ces gonds." },
          ],
        },
        {
          b: "h",
          t: "5. Le cercle de Goodman",
        },
        {
          b: "p",
          t: "Goodman (*Faits, fictions et prédictions*) soutient qu'on ne peut pas éviter un cercle, mais que ce cercle est **vertueux** : une inférence inductive est justifiée par sa conformité aux règles de l'induction, et ces règles sont elles-mêmes justifiées par leur conformité aux inférences que nous reconnaissons valides. On corrige règles et inférences l'une par l'autre, jusqu'à l'équilibre. Hume, dit Goodman, traitait en réalité de la question de la validité de l'induction par rapport à la pratique.",
        },
        {
          b: "p",
          t: "Panis juge cette position erronée, pour deux raisons. (1) La pratique ordinaire ne suffit pas : des principes évidents ont été remis en cause (le paradoxe des jumeaux en relativité) ; Goodman le concède lui-même, en admettant que des définitions puissent corriger l'usage (l'exemple de la baleine, qu'on ne range plus parmi les poissons). (2) Le diagnostic est faux : on ne fait pas, en pratique, d'induction du type « ceci a toujours été *x*, donc le sera demain » pour justifier une conclusion inductive ; on **compare et hiérarchise des positions concurrentes** selon un critère de préférence. Goodman l'envisage d'ailleurs dans son dernier chapitre, sous le nom de projectibilité comparative.",
        },
        {
          b: "h",
          t: "6. Popper : l'induction n'existe pas",
        },
        {
          b: "p",
          t: "Pour Karl Popper (*La connaissance objective*, 1972, chap. 1 ; *La logique de la découverte scientifique*, 1934), on ne justifie pas l'induction, car elle n'est pas la méthode de la science : on propose des **conjectures** et on les teste. Lorsque plusieurs théories résistent, on préfère celle qui est la plus **corroborée** (quantité et qualité des mises à l'épreuve) et la plus **falsifiable** (celle qui interdit le plus de choses). Panis note que cette solution est **comparative**, et que Raymond Boudon se trompe en disant que Popper nie toute justification des conclusions (*L'art de se persuader*, 1990). Les prolongements sont Watkins et Ilkka Niiniluoto (vérisimilitude, *Truthlikeness*, 1987) ; voir « Réfutabilité, démarcation et critique de la falsification » et « Progrès, vérisimilitude et démonstration dialectique ».",
        },
        {
          b: "p",
          t: "Stephen Toulmin (*Les usages de l'argumentation*, 1958) recense d'autres tentatives de justification : le transcendantalisme, le phénoménalisme et le scepticisme. Les voies probabiliste, falsificationniste et par confirmation sont examinées dans les sections suivantes.",
        },
        {
          b: "h",
          t: "7. Un cadre formel : l'apprentissage statistique",
        },
        {
          b: "p",
          t: "L'induction, si critiquée en philosophie, connaît un succès éclatant dans un cadre restreint et formalisé : l'**apprentissage automatique**. Ce n'est pas une réfutation de Hume, mais une précision : le problème porte sur l'induction **sans hypothèses**. Quand on fixe d'avance une **classe** d'hypothèses limitée et une hypothèse sur la façon dont les données sont tirées, on peut prouver des garanties.",
        },
        {
          b: "thm",
          nom: "borne de l'apprentissage « approximativement correct » (PAC, Valiant 1984)",
          t: "Dans le cas réalisable où l'une des hypothèses d'une classe finie *H* est exacte, si l'on prend *m* exemples tirés indépendamment et si l'on retient une hypothèse compatible avec tous, alors avec probabilité au moins 1 − δ l'erreur de cette hypothèse est au plus ε dès que *m* ≥ (ln|*H*| + ln(1/δ)) / ε.",
          preuve: "Une hypothèse dont l'erreur dépasse ε est compatible avec un exemple avec probabilité au plus 1 − ε, donc avec *m* exemples avec probabilité au plus (1 − ε)^m ≤ e^(−εm). Il y a au plus |*H*| telles hypothèses ; la probabilité qu'une d'elles survive est au plus |*H*|·e^(−εm). Cette quantité est inférieure à δ dès que *m* ≥ (ln|*H*| + ln(1/δ)) / ε.",
        },
        {
          b: "ex",
          titre: "Un exemple chiffré",
          t: "Soit une classe de 2²⁰ hypothèses (un million environ), une erreur tolérée ε = 0,05 et une confiance 1 − δ = 95 % (δ = 0,05). Il suffit de *m* ≥ (20·ln 2 + ln 20) / 0,05 ≈ (13,86 + 3,00) / 0,05 ≈ 337,2, donc de **338 exemples**. La théorie de Vapnik et Chervonenkis généralise le résultat aux classes infinies, par leur « dimension ». La leçon philosophique est nette : la garantie est **conditionnelle** à une classe d'hypothèses et à une hypothèse sur la distribution. Retire-les, et il ne reste que Hume. Le théorème dit du « *no free lunch* » (David Wolpert, 1996) le confirme : moyenné sur toutes les fonctions cibles possibles, aucun apprenant ne fait mieux qu'un autre.",
        },
        {
          b: "h",
          t: "Deux réponses de la tradition islamique",
        },
        {
          b: "p",
          t: "Les logiciens et les théologiens de langue arabe ont rencontré le même problème, dans leurs propres termes. Deux positions encadrent la discussion ; la comparaison avec Hume est éclairante, mais il ne faut pas y chercher une influence directe, qui n'est pas établie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Istiqrāʾ : l'induction complète et incomplète", t: "Dans la logique arabe, l'**induction** (*istiqrāʾ*) est dite **complète** (*tāmm*) quand elle a parcouru tous les individus d'un genre, et alors elle est certaine ; **incomplète** (*nāqiṣ*) quand elle n'en a parcouru qu'une partie, et alors elle ne livre qu'une opinion probable (*ẓann*), non la certitude. Le problème de Hume est ici déjà là, en termes de dénombrement (voir « Induction, analogie, absurde »)." },
            { titre: "Avicenne : l'expérimental et le syllogisme caché", t: "Ibn Sīnā range les **expérimentales** (*tajribiyyāt*) parmi les prémisses certaines de la démonstration. Ce qui fonde la certitude est, dit-il, un **syllogisme caché** (*qiyās khafī*) qui accompagne l'observation répétée : si la conjonction répétée était fortuite, elle ne serait ni constante ni fréquente ; or elle l'est ; donc elle a une cause. Le raisonnement suppose que le hasard ne produit pas de régularité durable, ce qui est précisément ce que Hume jugerait à justifier." },
            { titre: "Ghazālī : la coutume divine (ʿāda)", t: "Al-Ghazālī (*Tahāfut al-falāsifa*, XVIIᵉ discussion) refuse que la conjonction observée (le feu et la combustion du coton) soit une **connexion nécessaire** : l'enchaînement est dû à la coutume (*ʿāda*) que Dieu a établie, non à une nécessité entre les choses. La confiance dans la régularité vient de la constance de cette coutume ; et la possibilité du miracle (*khāriq al-ʿāda*, ce qui rompt la coutume) s'y inscrit. Le rapprochement avec la critique humienne de la nécessité causale est frappant, mais le fondement n'est pas psychologique : il est divin. Voir « Causalité naturelle et divine, occasionnalisme » (Philosophie de la nature)." },
          ],
        },
        {
          b: "p",
          t: "Le Coran parle de la **règle** (*sunna*) de Dieu, qu'on ne trouve pas changée :",
        },
        {
          b: "p",
          t: "« سُنَّةَ ٱللَّهِ فِى ٱلَّذِينَ خَلَوْا۟ مِن قَبْلُ وَلَن تَجِدَ لِسُنَّةِ ٱللَّهِ تَبْدِيلًا » (Coran 33:62). Traduction : « Telle fut la règle d'Allah envers ceux qui ont vécu auparavant ; et tu ne trouveras jamais de changement à la règle d'Allah. »",
        },
        {
          b: "rem",
          t: "Le verset concerne la manière dont Dieu traite les peuples, non les lois de la physique ; les théologiens et les exégètes en ont tiré, par extension, la constance de la coutume divine dans la nature. C'est à ce titre, et non comme preuve du principe d'uniformité, qu'on le rapproche de notre sujet. Sur le miracle comme preuve et sur l'argument de Hume contre lui, voir « Témoignage, miracle et preuves de la prophétie en islam ».",
        },
        {
          b: "retenir",
          t: [
            "Justifier exige une théorie **normative** ; une explication psychologique (habitude, schématisme) ne suffit pas.",
            "Démontrer l'**uniformité** est circulaire ou partiel ; la fonder sur des **causes** n'est pas nécessaire ; l'**habitude** explique sans justifier.",
            "Les arguments **pragmatiques** (tiroir, gonds, Reichenbach, Strawson) montrent que le renoncement est pire, sans prouver que l'induction réussira.",
            "Goodman : cercle vertueux ; Popper : pas d'induction, des conjectures corroborées ; apprentissage statistique : garantie **conditionnelle** à une classe d'hypothèses.",
            "Tradition islamique : *istiqrāʾ* complet ou incomplet ; syllogisme caché d'Avicenne ; coutume (*ʿāda*) de Ghazālī.",
          ],
        },
      ],
    },
    {
      id: "confirmation",
      titre: "La confirmation et ses limites",
      blocs: [
        {
          b: "p",
          t: "Faute de pouvoir justifier l'induction par un argument qui la rendrait déductive, une autre voie consiste à changer la question : au lieu de justifier le passage des cas à la loi, on **teste** la loi par ses conséquences. C'est l'idée de **confirmation**.",
        },
        {
          b: "def",
          titre: "confirmée et vérifiée",
          t: "Une généralisation dont certaines conséquences particulières sont vraies n'est pas **vérifiée** (prouvée), elle est **confirmée**. Il paraît plus rationnel d'accepter une position confirmée qu'une position non confirmée, et d'autant plus qu'elle l'est davantage. On passe ainsi d'une explication psychologique de l'acceptation (l'habitude de Hume) à une justification, qui porte sur la **position**, non sur l'esprit.",
        },
        {
          b: "p",
          t: "Cette solution a une structure remarquable : elle remplace le raisonnement risqué par **deux raisonnements déductifs**. On déduit de l'hypothèse des propositions particulières (les conséquences), puis on confronte celles-ci aux propositions admises (les observations). C'est la méthode **hypothético-déductive**. Carl Hempel (« A Purely Syntactical Definition of Confirmation », *Journal of Symbolic Logic*, 1943) puis Rudolf Carnap (*Logical Foundations of Probability*, 1950) en ont donné des théories formelles ; selon Goodman, la confirmation est l'**inverse** de la relation de conséquence, de sorte que les lois de l'induction contiennent, renversées, celles de la déduction.",
        },
        {
          b: "h",
          t: "L'asymétrie entre vérifier et réfuter",
        },
        {
          b: "p",
          t: "Appelons *p* une généralisation et *q* l'un de ses cas particuliers : si *p* est vraie, *q* l'est. Deux raisonnements s'ensuivent. Le premier est valide : de la fausseté d'un cas on conclut à la fausseté de la généralisation (*modus tollens*). Le second ne l'est pas : de la vérité d'un cas on ne conclut pas à celle de la généralisation (affirmation du conséquent). Les deux formes sont étudiées dans « Arguments valides et sophismes formels » (Logique propositionnelle).",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Valide : un cas faux réfute la généralisation (p : « tous les corbeaux sont noirs » ; q : « ce corbeau est noir »).",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Non valide : un cas vrai ne prouve pas la généralisation, il la confirme au mieux.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un cas particulier **faux** entraîne la fausseté de la généralisation dont il découle.",
            "Des cas particuliers **vrais** ne prouvent pas la généralisation : la mécanique de Newton implique d'innombrables propositions vraies, et elle est fausse (relativité).",
            "Une même proposition vraie découle de théories **incompatibles** : « une pierre jetée du haut d'une tour tombe au pied de la tour » découle de la théorie de Copernic comme de celle de Ptolémée.",
          ],
        },
        {
          b: "p",
          t: "La confirmation s'applique aux conclusions inductives comme abductives. L'hypothèse « angine » entraîne de la fièvre, des ganglions, une langue colorée : leur apparition la confirme. Une prédiction particulière (« demain il pleuvra ») est souvent un fait singulier, qui ne se confirme qu'en se réalisant ; elle est justifiée indirectement si le problème de l'induction l'est.",
        },
        {
          b: "h",
          t: "Objection : tout confirme tout",
        },
        {
          b: "p",
          t: "La plus grave objection vient de Goodman : une même donnée confirme plusieurs positions concurrentes, voire contraires et absurdes. Si un fait confirme *P* et aussi non-*P* (ou n'importe quelle hypothèse absurde comme avec « vleu »), la confirmation n'avantage aucune position.",
        },
        {
          b: "p",
          t: "Réponse de Panis : **plusieurs faits concomitants confirment beaucoup moins d'hypothèses qu'un seul** (idée présente chez Israel Scheffler, *The Anatomy of Inquiry*, 1963). La fièvre seule confirme une infinité d'hypothèses (grippe, angine, pharyngite, leurs combinaisons) ; jointe à une inflammation des ganglions et à une coloration de la langue, elle en exclut presque toutes. Le procédé est donc concluant, à condition de choisir les faits.",
        },
        {
          b: "p",
          t: "Une objection plus sérieuse suit : **les confirmations n'ont pas la même valeur**. Répéter le même test confirme moins que varier les tests. Il reste à justifier cette hiérarchie et à définir ce qu'est un test « diversifié » (Hempel, *Éléments d'épistémologie*, trad. fr. 1972 ; Carnap ; la critique d'Ernest Nagel sur le « poids de l'évidence »). Hertz a montré qu'on ne le fait pas sans théorie.",
        },
        {
          b: "p",
          t: "Dernière limite : le **degré de confirmation n'est pas un critère suffisant d'acceptation**. Une théorie très confirmée peut être fausse (Newton) ; une théorie audacieuse, à la fois plus générale et plus précise, a moins de chances d'être confirmée sans être réfutée, et peut pourtant être vraie. Donc plus de confirmation ne signifie pas plus de vérité.",
        },
        {
          b: "rem",
          titre: "Le paradoxe de l'adjonction (tacking)",
          t: "Selon la méthode hypothético-déductive, si *e* confirme *h*, alors *e* confirme aussi *h* et *x*, pour n'importe quelle proposition *x* sans rapport (« tous les corbeaux sont noirs et les Alpes sont en Suisse »). Il suffit de coller un énoncé absurde à une hypothèse confirmée pour que la confirmation lui profite. C'est une autre raison de ne pas lire la confirmation comme un simple retour de la conséquence : le soutien dépend de **ce que l'hypothèse ajoute** au fait.",
        },
        {
          b: "h",
          t: "Hempel et le paradoxe des corbeaux",
        },
        {
          b: "p",
          t: "Hempel (« Studies in the Logic of Confirmation », *Mind*, 1945) a découvert un paradoxe qui tient à trois idées assez naturelles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Critère de Nicod** (Jean Nicod, 1924) : un énoncé universel *tout A est B* est confirmé par un objet qui est A et B, réfuté par un objet qui est A sans être B, et laissé indifférent par un objet qui n'est pas A.",
            "**Condition d'équivalence** : ce qui confirme une hypothèse confirme toute hypothèse logiquement équivalente.",
            "« Tous les corbeaux sont noirs » est logiquement équivalent à « tout ce qui n'est pas noir n'est pas un corbeau ».",
          ],
        },
        {
          b: "p",
          t: "Par (1) appliqué à la seconde formulation, un objet qui n'est ni noir ni corbeau, par exemple **une chaussure blanche**, confirme « tout ce qui n'est pas noir n'est pas un corbeau ». Par (2), il confirme donc « tous les corbeaux sont noirs ». On pourrait donc faire de l'ornithologie sans quitter son salon. Ce n'est pas une contradiction ; c'est un résultat qui heurte l'intuition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avaler la pilule (Hempel)", t: "La chaussure blanche confirme bel et bien, mais **très peu**. Notre intuition contraire vient de ce que nous savons déjà qu'il y a infiniment plus d'objets non noirs que de corbeaux ; et de ce que nous comparons à tort la chaussure à l'observation d'un corbeau. Il faut d'abord préciser ce qu'on sait déjà (le corpus de départ) : l'intuition porte sur un cas où cet arrière-plan est tacitement ajouté." },
            { titre: "Résolution bayésienne (Hosiasson-Lindenbaum, Good)", t: "On mesure la confirmation par le **rapport de vraisemblance** (voir plus bas) : un indice confirme *h* si *h* le rend plus probable que sa rivale. Tout dépend de la façon dont l'indice est **tiré**. Si l'on tire un corbeau au hasard et qu'il est noir, le rapport est nettement supérieur à 1. Si l'on tire un objet non noir au hasard et qu'il n'est pas un corbeau, le rapport est à peine supérieur à 1." },
            { titre: "Le contexte compte (Good, 1967)", t: "I. J. Good montre, dans « The White Shoe Is a Red Herring », qu'un corbeau noir peut, dans certains contextes, **réfuter partiellement** « tous les corbeaux sont noirs », c'est-à-dire en diminuer la probabilité. La confirmation n'est pas une relation entre deux propositions seulement : elle dépend aussi de ce qu'on sait du monde." },
          ],
        },
        {
          b: "ex",
          titre: "Les chiffres du paradoxe",
          t: [
            "Imagine un monde de 100 corbeaux et d'un million d'autres objets non noirs. Soit *h* : « tous les corbeaux sont noirs » ; soit *h'* : « 10 des 100 corbeaux ne sont pas noirs ».",
            "**Tirage d'un corbeau au hasard** : s'il est noir, la probabilité de cette observation vaut 1 sous *h* et 0,9 sous *h'* : le rapport de vraisemblance est 1/0,9 ≈ **1,111**. L'observation d'un corbeau noir multiplie donc par environ 1,11 les chances de *h* contre *h'*.",
            "**Tirage d'un objet non noir au hasard** : s'il n'est pas un corbeau, la probabilité vaut 1 sous *h* (il n'y a aucun corbeau non noir) et 1 000 000 / 1 000 010 ≈ 0,99999 sous *h'* (les 10 corbeaux non noirs figurent parmi les objets non noirs) : le rapport est environ **1,00001**. La chaussure blanche confirme, mais l'écart à 1 est environ onze mille fois plus petit.",
          ],
        },
        {
          b: "ex",
          titre: "Le contre-exemple de Good",
          t: [
            "Deux mondes possibles, tirage au hasard d'un oiseau. Monde A : 100 corbeaux noirs, aucun autre corbeau, 1 000 000 d'autres oiseaux. Monde B : 1 000 corbeaux noirs, **1 corbeau blanc**, 1 000 000 d'autres oiseaux. L'hypothèse « tous les corbeaux sont noirs » est vraie en A, fausse en B.",
            "On tire un oiseau et c'est un corbeau noir. La probabilité de cet événement est 100 / 1 000 100 ≈ 0,0000999 en A et 1 000 / 1 001 001 ≈ 0,000999 en B, soit **dix fois plus** en B. L'observation d'un corbeau noir **favorise le monde où l'hypothèse est fausse** (rapport d'environ 10 en faveur de B). La confirmation d'une loi par un cas favorable dépend du contexte, et peut s'inverser.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Une hypothèse **confirmée** n'est pas **vérifiée** ; la confirmation remplace le raisonnement risqué par deux déductions (conséquences, puis confrontation).",
            "**Asymétrie** : un cas faux réfute (*modus tollens*, valide) ; un cas vrai ne prouve pas (affirmation du conséquent, non valide). Une même observation découle de théories incompatibles.",
            "Limites : un fait confirme des rivales (Goodman) ; les tests n'ont pas la même valeur (diversité) ; le degré de confirmation ne suffit pas pour accepter ; le paradoxe de l'adjonction.",
            "**Corbeaux** : Nicod et l'équivalence font confirmer « tous les corbeaux sont noirs » par une chaussure blanche ; l'analyse bayésienne dit que c'est vrai mais infime, et dépend du tirage et du contexte.",
          ],
        },
      ],
    },
    {
      id: "probabilites",
      titre: "Probabilité fréquentiste et probabilité épistémique",
      blocs: [
        {
          b: "p",
          t: "Si l'on ne peut établir qu'une loi est vraie, on peut du moins espérer établir qu'elle est **probable**, voire **plus probable** que ses rivales. Mais le mot « probable » est équivoque, et l'on ne peut juger de cette espérance sans distinguer ce qu'il désigne. Le chapitre « Évaluer un argument » (Argumentation formelle) donne les outils pour calculer (taux de base, règle de Bayes) ; ici on s'interroge sur le **sens** du mot et sur sa portée comme critère de choix des théories.",
        },
        {
          b: "def",
          titre: "axiomes de Kolmogorov (1933)",
          t: [
            "Une **mesure de probabilité** *P* attribue à chaque événement *A* un nombre vérifiant trois conditions : (i) *P*(*A*) ≥ 0 ; (ii) *P*(l'événement certain) = 1 ; (iii) si *A* et *B* sont incompatibles, *P*(*A* ou *B*) = *P*(*A*) + *P*(*B*).",
            "La **probabilité conditionnelle** de *A* sachant *B* est *P*(*A* | *B*) = *P*(*A* et *B*) / *P*(*B*), si *P*(*B*) > 0. Ces axiomes ne disent pas **ce que mesurent** les nombres : c'est l'objet des interprétations de la probabilité.",
          ],
        },
        {
          b: "histoire",
          titre: "Naissance du calcul",
          t: "Le calcul des probabilités naît dans la correspondance de Pascal et de Fermat (1654), au sujet du partage des mises d'un jeu interrompu. Christiaan Huygens publie le premier traité (1657) ; Jacques Bernoulli l'*Ars conjectandi* (posthume, 1713), qui contient la première loi des grands nombres ; Thomas Bayes et Laplace y ajoutent le raisonnement des causes à partir des effets (voir « Évaluer un argument » pour Bayes). Dès l'origine, les deux faces coexistent : calculer des chances au jeu, et mesurer le degré de croyance raisonnable. Ian Hacking en a fait l'histoire (*The Emergence of Probability*, 1975).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Fréquentiste", t: "Fréquence relative d'un résultat dans une série (« une chance sur six d'obtenir un cinq avec un dé non pipé »). Venn, von Mises, Reichenbach. Ne s'applique pas à un événement unique." },
            { titre: "Épistémique (ou subjective, personnelle)", t: "Degré de croyance rationnel sur une proposition, selon l'information disponible. Ramsey (texte de 1926), de Finetti (1937). S'applique à tout énoncé." },
            { titre: "Logique", t: "Rapport objectif entre deux propositions : degré auquel les prémisses justifient la conclusion. Keynes (*A Treatise on Probability*, 1921), Carnap (1950)." },
            { titre: "Classique", t: "Rapport de cas favorables à cas également possibles (Laplace, *Essai philosophique sur les probabilités*, 1814). Suppose l'équiprobabilité des cas." },
            { titre: "Propension", t: "Tendance physique d'un dispositif à produire un résultat (Popper, 1957). Applicable à un cas singulier, mais controversée." },
          ],
        },
        {
          b: "p",
          t: "Dans le débat sur les théories, on retient surtout deux sens, que Hacking appelle de façon commode **probabilité fréquentiste** et **probabilité épistémique**. Carnap les avait séparées en 1950 (*Logical Foundations of Probability*) sous les noms de probabilité₂ (fréquence relative) et probabilité₁ (degré de confirmation). On trouve aussi : probabilité des **événements** et probabilité des **hypothèses** (Popper), objective et subjective.",
        },
        {
          b: "def",
          titre: "probabilité fréquentiste",
          t: "Énoncé qui décrit la **fréquence** d'un événement dans une série : « avec un dé non pipé, on obtient un cinq une fois sur six ». Cet énoncé est **vrai ou faux** (selon le dé). Il ne s'applique pas à un événement unique, sauf à le replacer dans une série (un tirage parmi les tirages possibles).",
        },
        {
          b: "def",
          titre: "probabilité épistémique",
          t: "Degré de **croyance rationnelle** dans un énoncé, selon l'information disponible. Un dé est lancé, le résultat est caché : « il y a une chance sur six que ce soit un cinq » exprime non une fréquence future, mais ce que l'on est fondé à croire, étant donné ce que l'on sait. Elle s'applique à tout type de proposition, **même à une probabilité fréquentiste** (« il est fort probable que les dés de boîtes de jeux ne soient pas pipés ») et introduit « probable » comme **valeur intermédiaire** entre vrai et faux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Face « fréquence » : le monde", t: "La probabilité est un fait sur une série d'événements. Elle ne s'applique pas à l'événement unique ; elle est vraie ou fausse. Exemple : la proportion de cinq dans les lancers de ce dé." },
            { titre: "Face « crédence » : l'information", t: "La probabilité mesure un état d'information. Elle s'applique à toute proposition (même à un événement passé dont on ignore le résultat) ; elle n'est ni vraie ni fausse, seulement plus ou moins fondée. Exemple : la probabilité que le dé caché montre un cinq." },
          ],
        },
        {
          b: "p",
          t: "Trois différences en découlent : (a) la fréquentiste ne s'applique pas aux événements singuliers, l'épistémique si ; (b) l'épistémique peut porter sur n'importe quelle proposition, la fréquentiste sur une série d'événements ; (c) la proposition fréquentiste est vraie ou fausse, la proposition épistémique est « probable », ni vraie ni fausse. Il existe d'autres différences (la testabilité), des « ponts » entre les deux types (le principe selon lequel, si l'on sait que la fréquence est *p*, on doit avoir une crédence *p* : le « principe principal » de David Lewis, 1980) et d'autres conceptions de la probabilité (voir la typologie de Hacking dans *An Introduction to Probability and Inductive Logic*, 2001, traduit sous le titre *L'ouverture au probable*).",
        },
        {
          b: "rem",
          titre: "Une distinction contestée",
          t: "Hans Reichenbach (*Kausalität und Wahrscheinlichkeit*, 1930) tient la distinction entre probabilité des énoncés et probabilité des événements pour **purement verbale** : parler de la probabilité d'un événement, c'est parler de celle de l'énoncé qui l'affirme, et toutes les probabilités sont des fréquences, y compris pour les hypothèses (on compte, sur la longue série des hypothèses de ce type, la proportion de celles qui se confirment). À l'inverse, les bayésiens tiennent la fréquence pour un cas particulier de crédence. Les deux camps réduisent, dans un sens opposé, deux notions que d'autres tiennent pour irréductibles.",
        },
        {
          b: "piege",
          titre: "Probable, vraisemblable, vraisemblance, vérisimilitude",
          t: [
            "Le français est ici piégeux, car quatre mots proches désignent quatre choses.",
            "**Probable** (terminologie de Panis) : une position seulement non réfutée, qui peut rester incomplète ou mal justifiée. **Vraisemblable** (Panis) : une position qui ne rencontre actuellement aucun problème, justification comprise (par exemple la somme des angles d'un triangle euclidien) ; la vraisemblance est un **cas particulier** du probable. **Vraisemblance** (statistique, *likelihood*) : la probabilité d'un indice sachant une hypothèse, utilisée dans « Évaluer un argument ». **Vérisimilitude** (Popper, *verisimilitude*) : le rapprochement d'une théorie de la vérité, étudié dans « Progrès, vérisimilitude et démonstration dialectique ». Quand tu lis « vraisemblable », demande-toi lequel de ces quatre sens l'auteur emploie.",
          ],
        },
        {
          b: "rem",
          titre: "Les limites du calcul",
          t: "Le « probable » courant ne se réduit pas à la probabilité mathématique, mais un calcul précis des degrés pourrait en rendre compte en partie : « il est probable que » désigne tantôt une proportion, tantôt une évaluation qui s'appuie sur des raisons sans valeur numérique. Stephen Toulmin distingue ainsi « statistiques » et « probabilités ». La probabilité numérique clarifie l'usage courant sans l'épuiser.",
        },
        {
          b: "h",
          t: "La probabilité fréquentiste comme critère de choix des théories",
        },
        {
          b: "p",
          t: "La probabilité fréquentiste est utile pour choisir entre des théories quand elles prédisent des événements répétables. Deux cas où la statistique tranche.",
        },
        {
          b: "ex",
          titre: "Vaccins et tabac",
          t: [
            "Deux vaccins : le premier protège 85 % des vaccinés, le second 70 %. Toutes choses égales, on préfère le premier.",
            "Tabac et cancer du poumon, avec des chiffres d'école : 85 % des cancéreux sont fumeurs ; 45 % des fumeurs ont un cancer ; 2 % des non-fumeurs en ont un. On préfère donc la théorie qui lie le tabac au cancer. Ces trois chiffres ne sont compatibles que si la population compte environ **20 %** de fumeurs. Dans une population de 1 000 personnes dont 200 fument, il y a 200 × 0,45 = 90 fumeurs cancéreux et 800 × 0,02 = 16 non-fumeurs cancéreux : 106 cancéreux au total, dont 90 / 106 ≈ 84,9 % sont fumeurs, soit environ 85 %.",
          ],
        },
        {
          b: "p",
          t: "Mais les **conséquences** peuvent inverser le choix. Reprenons les vaccins : le vaccin A (85 % de réussite) est mortel en cas d'échec, le vaccin B (70 %) est inoffensif ; on pourrait préférer B. Un sérum antivenimeux qui n'a que 3 % de réussite est préférable à rien. Et la météorologie des grenouilles qui prévoit à 95 % bat la météorologie des instituts à 65 % : faut-il pour autant abandonner la seconde et ses concepts, qui expliquent aussi pourquoi ? Une probabilité plus haute n'implique donc pas une préférence : la gravité des conséquences et la valeur explicative comptent.",
        },
        {
          b: "def",
          titre: "espérance (d'utilité)",
          t: "L'**espérance** d'une action est la somme des utilités de ses résultats pondérées par leurs probabilités (probabilité × utilité). Quand les conséquences comptent, c'est elle qui décide, et plus la probabilité seule.",
        },
        {
          b: "ex",
          titre: "Un calcul d'espérance",
          t: "Donne +10 à la guérison, 0 à l'échec inoffensif, −50 à l'échec mortel. Le vaccin A (85 %, mortel en cas d'échec) a pour espérance 0,85 × 10 + 0,15 × (−50) = 8,5 − 7,5 = **1**. Le vaccin B (70 %, inoffensif) : 0,70 × 10 + 0,30 × 0 = **7**. B l'emporte, bien que sa probabilité de succès soit plus basse. Les utilités sont une affaire d'évaluation, pas de probabilité.",
        },
        {
          b: "p",
          t: "Verdict : la probabilité fréquentiste est **un critère parmi d'autres**, insuffisant comme critère général, pour trois raisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Elle n'est qu'une forme d'**adéquation aux faits** : une prétention particulière, qui rencontre les objections vues plus haut (un fait confirme des rivales).",
            "Les **conséquences** inversent les valeurs : le choix n'obéit plus à la probabilité.",
            "Elle ne vaut que pour des **séries d'événements** : elle ne s'applique pas aux théories qui ne prédisent pas d'événements, comme les théories morales.",
          ],
        },
        {
          b: "rem",
          titre: "Réfuter une hypothèse statistique",
          t: "Une théorie probabiliste n'est pas réfutable par un nombre fini d'observations : un falsificationniste dogmatique la déclare non scientifique (Lakatos). Hempel nuance : une hypothèse statistique n'exclut pas logiquement les écarts, elle les rend **hautement improbables**. Si la fréquence observée s'écarte durablement de la probabilité postulée, l'hypothèse est « pratiquement » réfutée. Exemple : pour une pièce supposée équilibrée, 70 faces ou plus sur 100 lancers ont une probabilité d'environ 4 × 10⁻⁵ (une sur 25 000 environ), et 700 faces ou plus sur 1 000 lancers, d'environ 9 × 10⁻³⁸. Aucun de ces résultats n'est **logiquement** exclu ; on rejette pourtant l'hypothèse. C'est la logique des tests statistiques de Fisher (1925) et de Neyman et Pearson (1933).",
        },
        {
          b: "retenir",
          t: [
            "Les **axiomes de Kolmogorov** ne disent pas ce que mesurent les nombres ; les interprétations (classique, fréquentiste, logique, subjective, propension) répondent.",
            "**Fréquentiste** : fréquence dans une série, vraie ou fausse, pas d'événement unique. **Épistémique** : degré de croyance rationnelle selon l'information, pour toute proposition.",
            "« Probable », « vraisemblable », « vraisemblance », « vérisimilitude » : quatre sens à ne pas confondre.",
            "La fréquence est utile pour comparer des théories prédictives, mais les **conséquences** (espérance) et la **valeur explicative** peuvent renverser le choix ; elle ne couvre pas les théories sans prédictions d'événements.",
            "Une hypothèse statistique est **pratiquement** réfutée par un écart hautement improbable.",
          ],
        },
      ],
    },
    {
      id: "bayesianisme",
      titre: "Probabilité interne et externe, bayésianisme",
      blocs: [
        {
          b: "p",
          t: "Reste à voir si la probabilité **épistémique** peut servir de critère de choix entre théories. Cette section présente d'abord ce que signifie attribuer une probabilité à une théorie, puis les deux grandes manières de la calculer : par le nombre des rivales (probabilité externe) et par le contenu et les tests (probabilité interne), enfin le cadre bayésien.",
        },
        {
          b: "h",
          t: "Une probabilité toujours relative",
        },
        {
          b: "p",
          t: "La probabilité d'une proposition est **relative à un corpus de connaissances**. Carl Hempel (*Éléments d'épistémologie*) le dit ainsi : en toute rigueur, on devrait parler de la **crédibilité** d'une hypothèse par rapport à un corpus *K* d'énoncés admis par la science de l'époque, et non de sa probabilité tout court. Panis, de son côté, inclut dans *K* le calcul mathématique lui-même : les modes de calcul de la probabilité et la méthode de détermination des variables font partie des données connues. D'où le modèle d'énoncé : « Compte tenu des données actuellement connues, la position *P* est plus probable que les autres positions concurrentes. » Lakatos expose la même thèse sans la partager : les théories sont également improuvables, mais ont des degrés de probabilité différents relatifs à la preuve empirique.",
        },
        {
          b: "p",
          t: "John Watkins (*Science and Scepticism*, 1984) soutient de même qu'il n'y a pas de probabilités absolues, seulement relatives à l'information disponible, mais il conserve des « évidences certaines » et un système *a priori* de probabilité logique objective. Panis s'en sépare : une probabilité logique objective et *a priori* est contraire à la finitude de la connaissance (voir « Finitude cognitive et faillibilisme »).",
        },
        {
          b: "h",
          t: "Probabilité externe et probabilité interne",
        },
        {
          b: "def",
          titre: "probabilité externe",
          t: "La **probabilité externe** d'une position se calcule en fonction du **nombre des positions concurrentes** : 1/2 pour deux positions, 1/*n* pour *n* positions également plausibles. Le vrai et le faux en sont les cas limites : la valeur 1 pour le vrai, 0 pour le faux, le probable étant entre les deux (la probabilité généralise la vérité, remarque Popper). C'est l'usage de Pascal dans le pari, ou de Leibniz dans les *Nouveaux essais* (IV, 2).",
        },
        {
          b: "p",
          t: "Mais attribuer la **même** probabilité à chaque position concurrente ne permet pas de choisir : le calcul ne fournit alors aucun critère de décision (Popper le souligne). La probabilité externe ne dit rien de **la position elle-même**.",
        },
        {
          b: "def",
          titre: "probabilité interne",
          t: "La **probabilité interne** d'une position dépend de **son contenu** et de ses **tests**. Plus une position dit de choses, plus elle est exposée, donc moins elle est probable (voir plus bas). Par les tests passés, on peut attribuer une probabilité plus haute à celle qui a résisté à plus d'épreuves.",
        },
        {
          b: "p",
          t: "Cette seconde voie butte sur l'énigme de Goodman : « tous les corbeaux observés sont noirs » confirme « tous les corbeaux sont noirs », « aucun corbeau n'est noir sauf ceux observés » et « noirs jusqu'à demain, puis blancs ». La confirmation ne suffit pas. Et si l'on compte par réfutation, la plupart des probabilités seraient nulles (voir la section suivante). Il faut donc des **mesures** de la probabilité des hypothèses : c'est le projet de la logique inductive.",
        },
        {
          b: "h",
          t: "Carnap et la logique inductive",
        },
        {
          b: "p",
          t: "Pour que la valeur attribuée aux informations soit **objective**, il faudrait que tous les chercheurs la donnent : les partisans d'une hypothèse pèsent plus l'information qui la confirme. Rudolf Carnap (*Logical Foundations of Probability*, 1950 ; *The Continuum of Inductive Methods*, 1952) tente de fixer des valeurs précises : la **probabilité logique** d'une hypothèse est un nombre déterminé par la structure du langage et l'ensemble des données. Dans son « continuum de méthodes inductives », un paramètre λ règle l'importance accordée à l'expérience par rapport à la répartition *a priori* : λ = 0 reprend la fréquence observée, λ infini ignore l'expérience. Hacking juge ce programme trop simple pour la science comme pour la vie courante : on ne peut pas décrire d'avance tous les langages et toutes les informations pertinentes.",
        },
        {
          b: "h",
          t: "Le bayésianisme",
        },
        {
          b: "def",
          titre: "bayésianisme",
          t: [
            "Le **bayésianisme** est la thèse que les degrés de croyance rationnels obéissent au calcul des probabilités et se **révisent par conditionnalisation** : quand on apprend *E* (et rien de plus), la nouvelle crédence dans *H* est égale à l'ancienne crédence conditionnelle *P*(*H* | *E*), calculée par la règle de Bayes (voir « Évaluer un argument » pour la règle et son interprétation).",
            "Une donnée *E* **confirme** *H*, au sens bayésien, si *P*(*H* | *E*) > *P*(*H*), c'est-à-dire si *E* rend *H* plus probable ; elle l'infirme dans le cas contraire. Le rapport de vraisemblance *P*(*E* | *H*) / *P*(*E* | non-*H*) mesure la force de l'indice.",
          ],
        },
        {
          b: "ex",
          titre: "Une hypothèse qui prédit un fait",
          t: "Une hypothèse *H* a une probabilité initiale de 20 %. Elle prédit certainement un fait *E* (*P*(*E* | *H*) = 1) que sa rivale non-*H* prédit avec une chance sur deux (*P*(*E* | non-*H*) = 0,5). Si *E* se produit : *P*(*H* | *E*) = 0,2 × 1 / (0,2 × 1 + 0,8 × 0,5) = 0,2 / 0,6 = **1/3**, soit environ 33 %. L'hypothèse est passée de 20 % à 33 % ; une seconde observation indépendante du même type la porterait à 1/2.",
        },
        {
          b: "p",
          t: "Une première limite se formule en quatre temps (Hacking, *L'ouverture au probable*) :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "le bayésien fixe librement ses probabilités initiales ;",
            "il exige seulement la cohérence de la révision ;",
            "donc deux agents cohérents peuvent diverger indéfiniment ;",
            "donc aucun consensus n'est garanti.",
          ],
        },
        {
          b: "p",
          t: "Deux remarques s'y ajoutent. La règle de Bayes **ne garantit que la cohérence** : les probabilités personnelles forment un ensemble consistant (sinon on peut parier contre elles à coup sûr, c'est l'argument du « livre hollandais » de Ramsey et de Finetti). Mais chacun part de ses préjugés et peut garder des croyances durablement divergentes. Il n'y a donc pas de **consensus garanti**. Et l'on n'a pas de règle *a priori* pour fixer les probabilités initiales (le « problème des priors »).",
        },
        {
          b: "thm",
          nom: "convergence bayésienne (énoncé informel)",
          t: "Si deux personnes attribuent des probabilités **non nulles** aux mêmes possibilités et s'accordent sur la **valeur des informations** (les vraisemblances), leurs probabilités *a posteriori* se rapprochent à mesure que les informations s'accumulent. Exception : une hypothèse de probabilité initiale **nulle** pour l'un ne bougera jamais par conditionnalisation, même si l'autre lui attribue une probabilité non nulle.",
        },
        {
          b: "ex",
          titre: "Deux agents, une pièce",
          t: [
            "Une pièce est soit équilibrée (face avec probabilité 0,5), soit biaisée (0,8). Alice attribue 10 % de probabilité initiale au biais, Bruno 1 %. Ils tirent dix fois, et obtiennent dix faces. Le rapport de vraisemblance vaut (0,8 / 0,5)¹⁰ = 1,6¹⁰ ≈ **110**.",
            "Alice : chances initiales 1 contre 9, soit ≈ 0,111 ; après dix faces, ≈ 12,2, soit une probabilité d'environ **92 %**. Bruno : chances initiales 1 contre 99 ≈ 0,0101 ; après dix faces, ≈ 1,11, soit environ **53 %**. Après vingt faces, le rapport vaut environ 12 089 : Alice est à 99,9 % et Bruno à 99,2 %. Leurs jugements se rejoignent.",
            "Mais si Bruno avait donné la valeur 0 au biais, il resterait à 0 pour toujours, quel que soit le nombre de faces. D'où le conseil de Dennis Lindley, la **règle de Cromwell** (par allusion à la phrase de Cromwell demandant aux Écossais de reconnaître qu'ils pouvaient se tromper) : ne jamais attribuer une probabilité 0 ou 1 à une proposition empirique qu'on ne peut pas exclure logiquement.",
          ],
        },
        {
          b: "rem",
          titre: "Le bayésianisme ne prétend pas à un seul ensemble de croyances rationnelles",
          t: "Le bayésien ne soutient pas qu'un seul ensemble de degrés de croyance soit rationnel : il exige la cohérence et la conditionnalisation. Les désaccords entre agents cohérents peuvent durer ; ils ne se résorbent que si les agents partagent des vraisemblances et des possibilités ouvertes. C'est un cadre de **discipline** du raisonnement, plus qu'un oracle de la vérité.",
        },
        {
          b: "rem",
          titre: "Le bayésianisme en apologétique",
          t: "Richard Swinburne (*The Existence of God*, 1979) applique le théorème de Bayes à l'existence de Dieu : plusieurs arguments (cosmologique, de l'ordre, de l'expérience religieuse), chacun faible, se cumulent pour donner une probabilité d'ensemble, à condition d'accepter des probabilités initiales qui ne sont pas neutres. Le procédé illustre la force (le cumul) et la faiblesse (les probabilités initiales) du cadre. Les preuves de l'existence de Dieu sont traitées dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (Métaphysique) ; la question du cumul de preuves faibles touche à l'**acceptabilité rationnelle**.",
        },
        {
          b: "retenir",
          t: [
            "Une probabilité d'hypothèse est **relative à un corpus** *K* (Hempel, Watkins) : « compte tenu des données connues, *P* est plus probable que ses rivales ».",
            "**Externe** : selon le nombre des rivales (1/*n*) ; ne décide rien. **Interne** : selon le contenu et les tests ; bute sur Goodman.",
            "**Carnap** : probabilité logique, continuum λ ; jugé trop simple (Hacking).",
            "**Bayésianisme** : cohérence et conditionnalisation ; ne garantit ni consensus ni priors ; convergence sous conditions (probabilités non nulles, mêmes vraisemblances).",
            "Règle de Cromwell : jamais 0 ni 1 pour une proposition empirique.",
          ],
        },
      ],
    },
    {
      id: "probable-meilleur",
      titre: "Pourquoi plus probable ne veut pas dire meilleur",
      blocs: [
        {
          b: "p",
          t: "La logique inductive probabiliste vise à **hiérarchiser** rigoureusement les hypothèses disponibles par un critère mathématique. Ses limites ont été étudiées chez Peirce, Lakatos, Popper et Hacking. Cette dernière section réunit les raisons pour lesquelles la probabilité, même bien calculée, ne peut être le critère général de choix entre théories. Panis soutient que la science rechercherait alors la **maximisation de la probabilité** plutôt que la vérité ; les probabilités logiques sont utiles pour les connaissances seulement probables (météo, abduction, jeux de hasard), mais non comme critère général.",
        },
        {
          b: "h",
          t: "1. Plus une théorie dit, moins elle est probable",
        },
        {
          b: "p",
          t: "Pour Popper (*Conjectures et réfutations*, 1963 ; *La logique de la découverte scientifique* ; *La connaissance objective*, 1972, sur « les mérites de l'improbabilité »), plus une proposition est vague ou générale, plus sa probabilité est élevée. La science vise au contraire des théories **audacieuses**, englobantes et précises ; sinon elle se contenterait de tautologies.",
        },
        {
          b: "ex",
          titre: "Un dé",
          t: "Pour un dé équilibré, « le résultat est un nombre de 1 à 6 » a la probabilité 1 et ne dit rien ; « le résultat est pair » a la probabilité 1/2 ; « le résultat est 6 » a la probabilité 1/6 et en dit beaucoup. De même, « il pleuvra ou il ne pleuvra pas » est certain et vide ; « il pleuvra demain à Laval entre 14 h et 15 h » est improbable et informatif. Deux règles du calcul le traduisent : la probabilité d'une conjonction est au plus celle de chacun de ses membres ; celle d'une disjonction est au moins celle de chacun. Ajouter du contenu fait baisser la probabilité.",
        },
        {
          b: "p",
          t: "Il s'ensuit que la probabilité logique est **complémentaire** du degré de falsifiabilité : les hypothèses improbables peuvent être préférables. Les prédictions des astrologues, des chiromanciennes et des devins sont probables **parce qu'elles sont vagues**, et inopérantes. Une théorie très probable est peu informative. Cette thèse vaut pour les probabilités personnelles, non lorsque les probabilités des rivales se calculent avec précision (deux hypothèses sur la composition d'une urne, dont on calcule les vraisemblances).",
        },
        {
          b: "ex",
          titre: "Moins probable, mais meilleure",
          t: "Selon l'argument de Panis, la théorie des cordes est peut-être la **moins probable** des théories de la gravitation quantique, mais elle résout d'innombrables difficultés des autres sans que celles-ci résolvent les siennes. L'exemple est discuté : on reproche à cette théorie son manque de prédictions testables (c'est l'objection de Woit, de Smolin), ce qui est une raison de la juger moins bonne par un autre critère. On l'utilise ici seulement pour la structure de l'argument : (1) une position moins probable peut résoudre des problèmes de ses rivales sans que celles-ci résolvent les siens ; (2) selon le critère de préférence, cela suffit à la rendre meilleure ; (3) donc probabilité et préférence peuvent diverger.",
        },
        {
          b: "h",
          t: "2. Les lois universelles ont une probabilité nulle ?",
        },
        {
          b: "p",
          t: "Popper et Lakatos affirment que **toutes** les théories ont une probabilité nulle, quels que soient les éléments de preuve : une loi universelle porte sur un nombre infini de cas, dont on n'a vérifié qu'un nombre fini. La conséquence est que la probabilité épistémique ne hiérarchise pas les théories réfutées. On peut juger la relativité générale fausse (en tension avec la mécanique quantique) et pourtant meilleure que la gravitation de Newton : elle est plus proche de la vérité (voir « Progrès, vérisimilitude et démonstration dialectique »).",
        },
        {
          b: "rem",
          titre: "Une correction : la probabilité nulle n'est pas une fatalité",
          t: "Que les lois universelles aient une probabilité nulle **dépend du choix de la mesure de probabilité**. Si l'on traite chaque cas futur comme indépendant, avec 99 % de chances d'être conforme, la probabilité que 1 000 cas soient tous conformes est 0,99¹⁰⁰⁰ ≈ 4 × 10⁻⁵, et pour 10 000 cas environ 2 × 10⁻⁴⁴ : elle tend vers 0 avec le nombre de cas. Mais dès qu'on attribue une probabilité initiale **strictement positive à la loi elle-même** (c'est le choix de Harold Jeffreys, 1939, et des systèmes inductifs de Jaakko Hintikka, 1966), la loi garde une probabilité positive, qui augmente avec les cas favorables. Dans le continuum de Carnap avec un domaine infini, la loi reçoit au contraire une probabilité nulle. Le résultat n'est donc pas un théorème de la probabilité en général.",
        },
        {
          b: "p",
          t: "Panis présente en outre un argument propre à sa conception de la finitude. Dans un contexte de finitude, la plupart des positions existantes sont déjà **réfutées** ; les positions réfutées ont une probabilité nulle ; donc la probabilité ne les hiérarchise pas. Or un critère de préférence doit précisément hiérarchiser des positions déjà réfutées. Nuance : une position problématique n'est pas forcément réfutée (la conjecture de Goldbach reste ouverte, sans être ni démontrée ni réfutée).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La plupart des positions existantes sont réfutées.",
            "Les positions réfutées ont une probabilité nulle.",
            "La probabilité ne les hiérarchise donc pas.",
          ],
        },
        {
          b: "h",
          t: "3. Popper et Miller : pas de probabilité inductive",
        },
        {
          b: "p",
          t: "En 1983, Karl Popper et David Miller publient dans *Nature* « Une démonstration de l'impossibilité de la probabilité inductive ». Popper avait déjà critiqué l'identification de la probabilité d'une hypothèse et de sa justification (*La logique de la découverte scientifique*, § 81, « logique inductive et logique de la probabilité » ; Hacking, *L'ouverture au probable*, 2001, chap. 12 et partie V, sur la probabilité épistémique). L'idée de Popper et Miller, dite simplement : **tout soutien probabiliste est déductif**. Les « logiques inductivistes » sont en effet de forme déductive : elles tirent déductivement des probabilités d'autres probabilités. Ce qui, dans une hypothèse, ne suit pas déductivement des faits reçoit d'eux un soutien **négatif**.",
        },
        {
          b: "p",
          t: "Voici le raisonnement dans un cas chiffré. On a une urne de 10 objets. Trois sont à la fois *h* et *e* ; un est *h* sans *e* ; deux sont *e* sans *h* ; quatre ne sont ni l'un ni l'autre. Alors *P*(*h*) = 0,4, *P*(*e*) = 0,5 et *P*(*h* | *e*) = 0,6. Le soutien que *e* apporte à *h* est *P*(*h* | *e*) − *P*(*h*) = **+0,2**.",
        },
        {
          b: "p",
          t: "On décompose *h* en deux parties : *h* ≡ (*h* ou *e*) et (*h* ou non-*e*). La première, « *h* ou *e* », est ce que *e* implique déductivement : c'est la partie **déductive**. La seconde, « *h* ou non-*e* », est ce que *h* ajoute à *e* : la partie **excédentaire**. Le soutien se répartit :",
        },
        {
          b: "liste",
          items: [
            "partie déductive : *P*(*h* ou *e* | *e*) − *P*(*h* ou *e*) = 1 − 0,6 = **+0,4** ;",
            "partie excédentaire : *P*(*h* ou non-*e* | *e*) − *P*(*h* ou non-*e*) = 0,6 − 0,8 = **−0,2** ;",
            "total : +0,4 − 0,2 = **+0,2**, le soutien de *h*.",
          ],
        },
        {
          b: "thm",
          nom: "théorème de Popper et Miller (version informelle)",
          t: "Le soutien que *e* apporte à la partie excédentaire de *h* est toujours **négatif ou nul** : il vaut −*P*(non-*e*) × *P*(non-*h* | *e*). Dans l'exemple, −0,5 × 0,4 = −0,2. Conclusion de Popper et Miller : la partie d'une hypothèse qui dépasse ses conséquences déductives ne reçoit aucun soutien positif des faits ; donc il n'y a pas de logique inductive probabiliste.",
        },
        {
          b: "piege",
          titre: "Un résultat controversé",
          t: "La démonstration est correcte, mais sa **portée** est discutée. Isaac Levi, I. J. Good et d'autres ont répondu que la décomposition n'est pas la seule possible, et que la partie « *h* ou non-*e* » ne mérite pas le nom de « partie inductive » : son recul reflète seulement que *e* élimine l'un des deux membres de la disjonction. Un bayésien peut accepter les chiffres et nier la conclusion. Ne présente donc jamais ce résultat comme une réfutation établie du bayésianisme.",
        },
        {
          b: "h",
          t: "4. Le calcul, l'utilité et l'autoapplication",
        },
        {
          b: "p",
          t: "Deux autres limites ont été vues en passant. Les **conséquences** d'un choix peuvent inverser la préférence suggérée par la probabilité : l'espérance (probabilité × utilité) décide, et ce n'est plus la probabilité seule (voir « Probabilité fréquentiste et probabilité épistémique »). Et la probabilité fréquentiste ne vaut que pour des séries d'événements.",
        },
        {
          b: "p",
          t: "Reste l'**autoapplication** : un critère de préférence doit pouvoir s'appliquer à lui-même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un critère doit pouvoir être justifié par lui-même (exigence de circularité non vicieuse).",
            "La probabilité logique ne le peut pas, vu ses limites : choisir les probabilités logiques comme critère devrait pouvoir se faire par le calcul des probabilités, ce qui est douteux, et donnerait au calcul lui-même une probabilité nulle, compte tenu des critiques ci-dessus.",
            "Donc elle ne peut être le critère.",
          ],
        },
        {
          b: "p",
          t: "Conclusion : l'acceptabilité rationnelle et le critère de préférence ne se réduisent pas à « probablement vrai ». Ils demandent de comparer des positions concurrentes selon leur adéquation aux faits, leur cohérence, leur capacité à résoudre les problèmes des rivales (voir « L'acceptabilité rationnelle : vraisemblance et critère de préférence », « Paradigmes, incommensurabilité et choix des théories » et « Progrès, vérisimilitude et démonstration dialectique »).",
        },
        {
          b: "rem",
          titre: "Ce que la probabilité garde d'utile",
          t: "Rien de ce qui précède n'invalide le calcul des probabilités. Il discipline le raisonnement (cohérence, révision selon les indices), prévient des erreurs précises (taux de base négligé, confusion de deux probabilités conditionnelles) et sert de critère dans les cas où l'on compare des théories prédictives de même nature. La conclusion est limitée : la probabilité est **un outil dans le choix d'une théorie**, non **le critère** de ce choix. Pour l'apologétique, un enseignement pratique : traiter une position précise d'« improbable » ne l'écarte pas, puisque toute position informative l'est par construction ; ce qui compte est de la comparer à ses rivales.",
        },
        {
          b: "retenir",
          t: [
            "**Contenu et probabilité** : plus une théorie dit, moins elle est probable ; les vagues prédictions sont probables et vides (Popper).",
            "**Probabilité nulle** des lois universelles : vraie pour certaines mesures, évitable par une probabilité initiale positive (Jeffreys, Hintikka) ; ne hiérarchise pas des positions réfutées.",
            "**Popper-Miller** : la partie d'une hypothèse qui excède ses conséquences déductives reçoit un soutien négatif ; résultat exact, portée discutée.",
            "Les **conséquences** (espérance) et l'**autoapplication** montrent que la probabilité n'est pas le critère général ; elle reste un outil précieux.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1", niveau: 1, notions: ["inductivisme"], type: "vraifaux",
      affirmation: "Une induction est un raisonnement dont la conclusion dépasse ce que garantissent les prémisses.",
      juste: true,
      pourquoi: "C'est ce qui la distingue de la déduction : la conclusion en dit plus que les prémisses, donc elle peut être fausse alors qu'elles sont vraies.",
    },
    {
      id: "e2", niveau: 1, notions: ["inductivisme"], type: "qcm",
      question: "Selon l'inductivisme naïf, que suffit-il pour rejeter une loi induite ?",
      options: [
        o("Une seule observation contraire", "Un cas faux réfute la généralisation dont il découle (*modus tollens*) : c'est l'asymétrie entre réfuter et vérifier.", true),
        o("Mille observations favorables", "Des observations favorables ne prouvent pas une loi, et elles ne la rejettent évidemment pas.", false),
        o("L'avis de la majorité des savants", "L'inductivisme s'appuie sur les observations, non sur un vote.", false),
      ],
    },
    {
      id: "e3", niveau: 1, notions: ["hume"], type: "vraifaux",
      affirmation: "Hume soutient que nous ne pratiquons pas l'induction.",
      juste: false,
      pourquoi: "Hume constate que nous induisons sans cesse. Sa question est de droit : qu'est-ce qui le justifie rationnellement ? Il répond que ce n'est pas la raison, mais l'habitude.",
    },
    {
      id: "e4", niveau: 1, notions: ["goodman"], type: "qcm",
      question: "D'après Goodman, qu'est-ce qu'un objet « vleu » (grue) ?",
      options: [
        o("Un objet vert s'il est examiné avant un instant t, bleu dans les autres cas", "C'est la définition de Goodman : la couleur dépend de la date d'examen.", true),
        o("Un objet qui est vert ou bleu", "C'est une simplification erronée : cette disjonction n'a pas les mêmes prédictions que « vleu ».", false),
        o("Un objet qui change de couleur à l'instant t", "La définition ne parle d'aucun changement : une émeraude restée verte n'est simplement plus vleue après t.", false),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["deux-probabilites"], type: "vraifaux",
      affirmation: "La probabilité fréquentiste, comprise comme fréquence dans une série, ne s'applique pas à un événement unique.",
      juste: true,
      pourquoi: "Elle décrit la fréquence d'un résultat dans une série. Pour un cas unique, on emploie la probabilité épistémique, qui mesure un degré de croyance rationnelle.",
    },
    {
      id: "e6", niveau: 1, notions: ["abduction"], type: "vraifaux",
      affirmation: "Chez Peirce, l'abduction part d'un fait surprenant et propose une hypothèse qui l'expliquerait.",
      juste: true,
      pourquoi: "C'est la forme de 1903 : le fait surprenant est observé ; si l'hypothèse était vraie, il irait de soi ; il y a donc lieu de la soupçonner vraie.",
    },
    {
      id: "e7", niveau: 2, notions: ["inductivisme"], type: "qcm",
      question: "« Trois, cinq et sept sont impairs et premiers ; donc tous les impairs sont premiers ; en particulier dix-sept est premier. » Que dire du passage de « tous les impairs sont premiers » à « dix-sept est premier » ?",
      options: [
        o("Une déduction valide, qui donne ici une conclusion vraie à partir d'une prémisse fausse", "C'est une instanciation universelle, valide ; la prémisse est fausse (9 est un contre-exemple), mais 17 est bien premier, par hasard.", true),
        o("Une induction", "Une induction va des cas à la règle ; ici on va de la règle à un cas.", false),
        o("Une abduction", "Aucune explication d'un fait n'est cherchée.", false),
        o("Une déduction invalide", "Elle est valide : si tous les impairs étaient premiers, dix-sept le serait.", false),
      ],
    },
    {
      id: "e8", niveau: 2, notions: ["hume"], type: "qcm",
      question: "Pourquoi l'argument « l'induction a toujours bien marché, donc elle marchera encore » est-il circulaire ?",
      options: [
        o("Il est lui-même une induction : il suppose que l'avenir ressemblera au passé, ce qu'il prétendait établir", "C'est la circularité de Hume : on ne peut justifier l'induction par une induction sans présupposer l'uniformité.", true),
        o("Il n'est pas déductivement valide", "C'est vrai, mais ce n'est pas ce qu'on nomme ici circularité : toute induction est dans ce cas.", false),
        o("Ses prémisses sont fausses", "Les prémisses peuvent être vraies ; le défaut est dans ce que l'argument suppose.", false),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["uniformite"], type: "qcm",
      question: "Que dit Mill du principe d'uniformité de la nature ?",
      options: [
        o("Il résulte lui-même d'inductions particulières", "Mill le pose comme principe fondamental mais précise qu'il est conditionné par des inductions locales : il n'est fondamental que pour les déductions.", true),
        o("C'est une vérité logique démontrable", "Son contraire est concevable sans contradiction : ce n'est pas une vérité logique.", false),
        o("Il est dépourvu de rapport avec l'induction", "Au contraire, toute induction s'appuie sur lui.", false),
      ],
    },
    {
      id: "e10", niveau: 2, notions: ["solutions"], type: "vraifaux",
      affirmation: "L'habitude de Hume explique pourquoi nous prédisons et justifie du même coup nos prédictions.",
      juste: false,
      pourquoi: "L'habitude explique l'origine de la croyance ; elle ne dit rien de notre droit de prédire. Remonter aux origines n'est pas établir la validité.",
    },
    {
      id: "e11", niveau: 2, notions: ["projectibilite"], type: "qcm",
      question: "Quand un prédicat est-il bien implanté, au sens de Goodman ?",
      options: [
        o("Quand il a souvent été projeté avec succès dans notre pratique", "C'est le sens d'« implantation » (entrenchment) : « vert » l'est, « vleu » non.", true),
        o("Quand sa définition ne mentionne aucune date", "Goodman réfute cette idée : tout dépend du prédicat primitif choisi.", false),
        o("Quand il a été inventé récemment", "L'implantation vient de l'usage répété, non de la nouveauté.", false),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["goodman"], type: "vraifaux",
      affirmation: "« Vleu » signifie simplement « vert ou bleu ».",
      juste: false,
      pourquoi: "« Vert ou bleu » est impliqué par « vert » et ne prédit rien de différent. « Vleu » dépend de la date d'examen : il prédit le bleu après t.",
    },
    {
      id: "e13", niveau: 2, notions: ["abduction"], type: "qcm",
      question: "« Le sol est mouillé ; s'il avait plu, il serait mouillé ; donc il a sans doute plu. » De quel raisonnement s'agit-il ?",
      options: [
        o("Une abduction", "On remonte d'un fait à l'hypothèse qui l'expliquerait.", true),
        o("Une induction", "On ne généralise pas à partir de plusieurs cas.", false),
        o("Une déduction valide", "Ce n'est pas valide : le sol peut être mouillé pour d'autres raisons (arrosage, fuite).", false),
      ],
    },
    {
      id: "e14", niveau: 2, notions: ["confirmation"], type: "vraifaux",
      affirmation: "Une généralisation dont plusieurs conséquences particulières sont vraies est, par là, vérifiée.",
      juste: false,
      pourquoi: "Elle est confirmée, non vérifiée : des cas vrais ne prouvent pas la généralisation (la mécanique de Newton a d'innombrables conséquences vraies et est fausse).",
    },
    {
      id: "e15", niveau: 2, notions: ["uniformite"], type: "vraifaux",
      affirmation: "Le principe d'uniformité de la nature ne concerne que la continuité dans le temps.",
      juste: false,
      pourquoi: "Il comprend aussi une continuité spatiale : ce qu'on observe ici vaut ailleurs. « Les cygnes sont blancs aussi au Pérou » en dépend.",
    },
    {
      id: "e16", niveau: 2, notions: ["parcimonie"], type: "vraifaux",
      affirmation: "La formule « entia non sunt multiplicanda praeter necessitatem » est textuellement d'Ockham.",
      juste: false,
      pourquoi: "Elle est attestée plus tard (XVIIᵉ siècle) ; Ockham écrit plutôt qu'on ne doit pas poser de pluralité sans nécessité.",
    },
    {
      id: "e17", niveau: 3, notions: ["confirmation"], type: "validite",
      consigne: "p : « tous les corbeaux sont noirs » ; q : « ce corbeau-ci est noir ». Si la généralisation est vraie, ce corbeau est noir. Or ce corbeau n'est pas noir. Donc la généralisation est fausse. Cet argument est-il valide ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
    },
    {
      id: "e18", niveau: 3, notions: ["confirmation"], type: "validite",
      consigne: "p : « tous les corbeaux sont noirs » ; q : « ce corbeau-ci est noir ». Si la généralisation est vraie, ce corbeau est noir. Or ce corbeau est noir. Donc la généralisation est vraie. Cet argument est-il valide ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    {
      id: "e19", niveau: 3, notions: ["deux-probabilites"], type: "nombre",
      question: "Dans une population de 1 000 personnes, 200 fument. 45 % des fumeurs et 2 % des non-fumeurs ont un cancer du poumon. Combien de personnes ont un cancer ?",
      reponse: 106,
      pourquoi: "Fumeurs : 200 × 0,45 = 90. Non-fumeurs : 800 × 0,02 = 16. Total : 106. Parmi eux, 90 / 106, environ 85 %, sont fumeurs.",
    },
    {
      id: "e20", niveau: 3, notions: ["corbeaux"], type: "qcm",
      question: "Quelles deux idées, jointes, font confirmer « tous les corbeaux sont noirs » par une chaussure blanche ?",
      options: [
        o("Le critère de Nicod et la condition d'équivalence", "Nicod : un objet non noir et non corbeau confirme « tout non-noir est non-corbeau » ; équivalence : ce qui confirme une hypothèse confirme toute hypothèse équivalente, donc aussi « tous les corbeaux sont noirs ».", true),
        o("Le critère de Nicod et le rasoir d'Ockham", "Le rasoir n'intervient pas dans ce raisonnement.", false),
        o("La condition d'équivalence et la règle de Bayes", "La règle de Bayes sert, au contraire, à résoudre le paradoxe, non à le produire.", false),
      ],
    },
    {
      id: "e21", niveau: 3, notions: ["parcimonie"], type: "qcm",
      question: "Le rasoir d'Ockham permet-il d'affirmer qu'une théorie plus simple est vraie ?",
      options: [
        o("Non : c'est un critère de choix en pratique, non un critère de vérité", "La nature n'est pas tenue d'être simple ; la parcimonie dit quoi préférer, pas ce qui est.", true),
        o("Oui : la nature est toujours simple", "Rien ne le garantit ; ce serait une thèse à justifier.", false),
        o("Oui, mais seulement pour les théories mathématiques", "Le rasoir ne démontre la vérité de rien, dans aucune discipline.", false),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["interne-externe"], type: "nombre",
      question: "Cinq positions concurrentes sont jugées également plausibles. Quelle est la probabilité externe de chacune, en pourcentage ?",
      reponse: 20,
      pourquoi: "La probabilité externe d'une position parmi n également plausibles est 1/n : ici 1/5 = 20 %.",
    },
    {
      id: "e23", niveau: 3, notions: ["solutions"], type: "qcm",
      question: "Quelle est, en substance, la réponse de Popper au problème de l'induction ?",
      options: [
        o("Renoncer à justifier l'induction : proposer des conjectures, les tester, et préférer la plus corroborée et la plus falsifiable parmi celles qui résistent", "C'est sa solution comparative : elle ne prétend pas prouver mais choisir.", true),
        o("Justifier l'induction par l'uniformité de la nature", "Popper rejette cette voie, qui est circulaire.", false),
        o("L'identifier à l'habitude psychologique", "C'est la solution de Hume, que Popper juge insuffisante.", false),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["bayesianisme"], type: "vraifaux",
      affirmation: "Pour un bayésien, apprendre E conduit à prendre pour nouvelle crédence dans H l'ancienne probabilité conditionnelle P(H | E).",
      juste: true,
      pourquoi: "C'est la conditionnalisation : on révise ses crédences en les conditionnant à ce qu'on apprend (et rien de plus).",
    },
    {
      id: "e25", niveau: 3, notions: ["probable-meilleur"], type: "nombre",
      question: "Un vaccin réussit dans 70 % des cas ; son échec est inoffensif (utilité 0) ; la guérison vaut +10. Quelle est son espérance d'utilité ?",
      reponse: 7,
      pourquoi: "0,70 × 10 + 0,30 × 0 = 7. Quand les conséquences comptent, c'est l'espérance qui décide, plus la probabilité seule.",
    },
    {
      id: "e26", niveau: 3, notions: ["probable-meilleur"], type: "qcm",
      question: "Pour un dé équilibré, laquelle de ces prédictions est la moins probable, donc la plus informative ?",
      options: [
        o("Le résultat est 6", "Probabilité 1/6 : la plus faible des quatre.", true),
        o("Le résultat est pair", "Probabilité 1/2.", false),
        o("Le résultat est inférieur à 5", "Probabilité 4/6.", false),
        o("Le résultat est un nombre de 1 à 6", "Probabilité 1 : certaine et vide.", false),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["projectibilite"], type: "qcm",
      question: "Une hypothèse dont tous les cas ont déjà été examinés ne remplit pas laquelle des conditions de projectibilité de Goodman ?",
      options: [
        o("Être non épuisée", "Il faut qu'il reste des cas non examinés : sinon il n'y a plus rien à projeter.", true),
        o("Être soutenue", "Elle est soutenue : ses cas examinés sont favorables.", false),
        o("Être non violée", "Rien n'oblige qu'elle ait des cas contraires.", false),
      ],
    },
    {
      id: "e28", niveau: 4, notions: ["goodman"], type: "qcm",
      question: "Écarter « vleu » règle-t-il l'excès d'hypothèses ?",
      options: [
        o("Non : même avec des prédicats irréprochables, une même donnée confirme une infinité de généralisations incompatibles", "Les deux problèmes (excès d'hypothèses, choix des prédicats) sont liés mais indépendants : écarter « vleu » n'écarte pas « toutes les émeraudes seront bleues ou vertes à l'avenir ».", true),
        o("Oui : « vleu » est la seule source d'hypothèses concurrentes", "Même pour des prédicats ordinaires, un fait confirme plusieurs généralisations.", false),
        o("Oui, dès qu'on exige des conditions variées", "La variation des conditions ne supprime pas les rivales compatibles avec toutes les données.", false),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["bayesianisme"], type: "nombre",
      question: "Une hypothèse a une probabilité initiale de 25 %. Un indice est trois fois plus probable si elle est vraie que si elle est fausse. Quelle est sa probabilité après l'indice, en pourcentage ?",
      reponse: 50,
      pourquoi: "Chances initiales : 25/75 = 1 contre 3. Après un rapport de vraisemblance de 3 : 1 contre 1, soit 50 %.",
    },
    {
      id: "e30", niveau: 4, notions: ["bayesianisme"], type: "nombre",
      question: "Une pièce est soit normale, soit à deux faces « pile ». Les chances initiales qu'elle soit truquée sont de 1 contre 8 (soit 1/9). On la lance trois fois : trois piles. Quelle est la probabilité qu'elle soit truquée, en pourcentage ?",
      reponse: 50,
      pourquoi: "La pièce truquée donne trois piles avec probabilité 1 ; la normale, avec 1/8. Rapport de vraisemblance : 8. Chances initiales 1 contre 8, multipliées par 8 : 1 contre 1, soit 50 %.",
    },
    {
      id: "e31", niveau: 4, notions: ["corbeaux"], type: "qcm",
      question: "Que montre le contre-exemple de Good (« la chaussure blanche est un hareng rouge ») ?",
      options: [
        o("Que, selon le contexte, l'observation d'un corbeau noir peut diminuer la probabilité de « tous les corbeaux sont noirs »", "Dans son exemple, observer un corbeau noir est dix fois plus probable dans le monde où il existe un corbeau blanc : la confirmation dépend de l'arrière-plan.", true),
        o("Que la chaussure blanche confirme autant qu'un corbeau noir", "C'est faux : l'analyse bayésienne montre que son apport est infime.", false),
        o("Que le critère de Nicod est toujours correct", "C'est précisément ce que l'exemple met en doute.", false),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["interne-externe"], type: "qcm",
      question: "Pourquoi la probabilité externe ne fournit-elle aucun critère de choix entre positions rivales ?",
      options: [
        o("Elle attribue la même valeur à chaque position, sans tenir compte de leur contenu", "Avec n rivales également plausibles, chacune reçoit 1/n : le calcul ne départage rien.", true),
        o("Elle donne toujours 0 aux théories", "Ce n'est pas elle, mais l'argument sur les lois universelles, qui conduit à 0.", false),
        o("Elle suppose le vrai et le faux inconnus", "Elle traite au contraire le vrai (1) et le faux (0) comme ses cas limites.", false),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["bayesianisme"], type: "vraifaux",
      affirmation: "Deux agents qui donnent à une hypothèse les probabilités initiales 0 et 0,5, et s'accordent sur les vraisemblances, finiront par s'accorder.",
      juste: false,
      pourquoi: "Une probabilité initiale nulle ne bouge jamais par conditionnalisation : celui qui l'a posée reste à 0, quoi que montrent les données. D'où la règle de Cromwell.",
    },
    {
      id: "e34", niveau: 5, notions: ["probable-meilleur"], type: "nombre",
      question: "Une urne de 10 objets : 3 sont à la fois h et e, 1 est h sans e, 2 sont e sans h, 4 ne sont ni h ni e. Quelle est, en points de pourcentage et en valeur absolue, la variation de probabilité que l'information e apporte à la partie « h ou non-e » de h ?",
      reponse: 20,
      pourquoi: "P(h ou non-e) = (3 + 1 + 4) / 10 = 0,8. Sachant e, il reste 5 objets (3 h, 2 non-h) : P(h ou non-e | e) = 3/5 = 0,6. La variation est 0,6 − 0,8 = −0,2, soit 20 points en valeur absolue (c'est − P(non-e) × P(non-h | e) = −0,5 × 0,4).",
    },
    {
      id: "e35", niveau: 5, notions: ["solutions"], type: "qcm",
      question: "Pourquoi le « syllogisme caché » d'Avicenne (si la conjonction répétée était fortuite, elle ne serait ni constante ni fréquente) ne clôt-il pas la difficulté de Hume ?",
      options: [
        o("Il suppose que le hasard ne produit pas de régularité durable, ce qui revient à admettre que le cours de la nature est stable", "Cette prémisse est précisément ce que Hume juge impossible à justifier sans cercle.", true),
        o("Il est déductivement invalide", "Ce n'est pas le reproche : l'argument pourrait être valide et reposer sur une prémisse non justifiée.", false),
        o("Il porte sur des cas passés seulement, alors que Hume parle de cas futurs", "Il vise précisément à passer des cas répétés à une cause constante, donc au futur aussi.", false),
      ],
    },
    {
      id: "e36", niveau: 5, notions: ["abduction"], type: "qcm",
      question: "Quelle est l'objection de van Fraassen à l'inférence à la meilleure explication ?",
      options: [
        o("La meilleure hypothèse du lot peut être la moins mauvaise d'un lot qui ne contient pas la vraie", "Il faudrait de bonnes raisons de croire que la vérité figure parmi les hypothèses en lice.", true),
        o("Toute explication est équivalente à une autre", "Ce n'est pas sa thèse : il admet des différences de qualité, mais conteste qu'elles mènent au vrai.", false),
        o("L'explication ne peut jamais être comparée à une rivale", "La comparaison se pratique ; c'est son lien avec la vérité qui est contesté.", false),
      ],
    },
    {
      id: "e37", niveau: 5, notions: ["solutions"], type: "nombre",
      question: "Dans le cas réalisable, la borne de l'apprentissage « approximativement correct » est m ≥ (ln|H| + ln(1/δ)) / ε. Pour une classe de |H| = 2²⁰ hypothèses, ε = 0,05 et δ = 0,05, quel est le plus petit nombre entier d'exemples suffisant ? (ln 2 ≈ 0,6931 ; ln 20 ≈ 2,9957)",
      reponse: 338,
      pourquoi: "ln 2²⁰ = 20 × 0,6931 ≈ 13,863 ; ln 20 ≈ 2,996. La somme vaut environ 16,859 ; divisée par 0,05, environ 337,2. Il faut donc au moins 338 exemples.",
    },
  ],
};
