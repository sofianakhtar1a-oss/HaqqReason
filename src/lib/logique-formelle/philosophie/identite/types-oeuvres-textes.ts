import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const typesOeuvresTextes: Chapitre = {
  id: "types-oeuvres-textes",
  titre: "L'identité des types : mots, textes, œuvres",
  resume:
    "Qu'est-ce qui fait qu'un mot, un texte, une symphonie ou un roman restent les mêmes à travers leurs copies, leurs exécutions et leurs éditions ? La distinction du type et de l'occurrence (Peirce, Wetzel) ; l'identité d'un texte : copies, variantes, erreurs, critique textuelle (Lachmann et Bédier), traduction ; la transmission par la lettre et par le sens (*riwāya bi-l-maʿnā*), ce qui fait « le même ḥadīth », la transmission du Coran par la lettre et ses lectures reçues (*qirāʾāt*) ; les œuvres d'art : autographiques et allographiques (Goodman), les œuvres comme types (Wollheim), les structures indiquées (Levinson), les faux (Van Meegeren) ; les indiscernables de Danto ; l'identité d'une langue, d'une loi, d'une société commerciale, des copies numériques.",
  notions: [
    { id: "type-occurrence", nom: "Type et occurrence (Peirce, Wetzel)" },
    { id: "texte", nom: "L'identité d'un texte : copies, variantes, critique textuelle, traduction" },
    { id: "transmission", nom: "Transmission par la lettre et par le sens ; le Coran et ses lectures" },
    { id: "goodman", nom: "Œuvres autographiques et allographiques (Goodman)" },
    { id: "oeuvre-type", nom: "L'œuvre comme type (Wollheim, Levinson) ; les faux" },
    { id: "danto", nom: "Les indiscernables de Danto" },
    { id: "institutions", nom: "Langues, lois, sociétés, copies numériques" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "type-occurrence",
      titre: "Type et occurrence",
      blocs: [
        {
          b: "p",
          t: "Combien de mots y a-t-il dans la phrase « la rose est la rose » ? On peut répondre **cinq** ou **trois**. Cinq, si l'on compte les mots écrits sur la ligne ; trois, si l'on compte les mots différents (« la », « rose », « est »). Les deux réponses sont justes : elles comptent deux sortes de choses.",
        },
        {
          b: "def",
          titre: "type et occurrence",
          t: "Charles Sanders Peirce (1839-1914) appelle **occurrence** (*token*) une chose singulière, qui existe en un lieu et à un moment (cette tache d'encre, ce son prononcé), et **type** ce dont les occurrences sont des exemplaires (le mot « la » de la langue française). Il remarque qu'il y a ordinairement une vingtaine de « the » sur une page d'anglais : vingt occurrences d'un seul type. Le type n'est nulle part en particulier ; il n'est pas une chose physique, et pourtant il a des propriétés (le mot « la » a deux lettres, il est un article).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Les types sont-ils réels ?", t: "Linda Wetzel (*Types and Tokens: On Abstract Objects*, 2009) défend la réalité des types : les sciences et la vie courante parlent sans cesse d'eux et comptent par eux (« le grizzli est menacé », « l'anglais a environ un million de mots », « ce gène se trouve dans tel chromosome »). On ne peut pas réécrire toutes ces phrases en ne parlant que d'occurrences. Les types sont donc des objets **abstraits**." },
            { titre: "Un type n'est pas l'ensemble de ses occurrences", t: "Un ensemble a ses éléments essentiellement ; or un mot reste le même mot quand on en écrit une occurrence de plus. Et un type peut exister sans occurrence (un mot rare que personne n'a encore écrit aujourd'hui). Le type n'est donc pas la collection de ses occurrences, comme un tribunal n'est pas l'ensemble de ses juges (voir « Identités collectives : groupes, nations, cultures, religions »)." },
            { titre: "Deux identités", t: "Deux occurrences d'un même mot sont **deux** choses (identité numérique distincte) qui ont le **même type** (une identité de sorte). On retrouve la distinction de l'identité numérique et de l'identité spécifique (voir « Qu'est-ce que l'identité ? Notions, distinctions et histoire »). Le compte des œuvres et des exemplaires suit la même règle : trois exemplaires d'un roman, une seule œuvre." },
          ],
        },
        {
          b: "p",
          t: "La distinction sert en logique (on dit qu'une formule a deux occurrences d'une variable), en linguistique, en théorie de la référence (les mots dont la référence dépend de chaque occurrence, comme « je » ou « ici », sont présentés dans « Sens, référence, vérité et signification ») et pour les œuvres d'art, qu'on étudie plus loin.",
        },
        {
          b: "retenir",
          t: [
            "Occurrence (*token*) : une chose singulière ; type : ce dont les occurrences sont des exemplaires (Peirce : vingt « the » sur une page).",
            "Wetzel (2009) : les types sont des objets abstraits réels ; un type n'est pas l'ensemble de ses occurrences.",
            "Deux occurrences sont deux choses de même type : identité numérique distincte, identité de sorte.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "texte",
      titre: "L'identité d'un texte",
      blocs: [
        {
          b: "p",
          t: "Un texte est un type ; ses copies (manuscrits, éditions imprimées, fichiers) en sont des occurrences. Tant que les copies sont exactes, aucune difficulté. Mais les copies réelles diffèrent : fautes de copiste, mots oubliés, corrections, éditions revues par l'auteur. Quand une copie diffère de l'original, est-elle encore une occurrence du même texte ?",
        },
        {
          b: "cartes",
          items: [
            { titre: "La conception stricte", t: "Un texte est une suite déterminée de signes ; une copie qui en diffère par une seule lettre n'est pas, à la rigueur, une occurrence de ce texte. C'est la position de Goodman pour les œuvres littéraires (section 4). Elle a l'avantage de la netteté, et l'inconvénient qu'aucun manuscrit ancien ne serait une copie de l'œuvre qu'il transmet." },
            { titre: "La conception souple", t: "Une copie est une occurrence du texte si elle en dérive par une chaîne de copies et lui ressemble suffisamment. Elle rend compte de l'usage (on lit l'*Iliade* dans une édition imparfaite), mais elle rend l'identité du texte **vague** : où s'arrête la ressemblance suffisante ? Le problème du vague est étudié dans « Identité relative, identité floue et critères d'identité »." },
          ],
        },
        {
          b: "h",
          t: "La critique textuelle",
        },
        {
          b: "p",
          t: "Quand un texte ancien ne nous est parvenu que par des copies divergentes, la **critique textuelle** cherche à remonter au texte d'origine. Karl Lachmann (1793-1851) a donné son nom à la **méthode stemmatique** : on classe les manuscrits en arbre généalogique (le *stemma*), en se fondant sur leurs **fautes communes** (deux manuscrits qui partagent la même erreur descendent sans doute d'un même modèle fautif) ; on reconstruit ainsi l'**archétype**, l'ancêtre commun le plus haut, puis on le corrige là où il est lui-même fautif.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La critique de Bédier", t: "Joseph Bédier (1864-1938), éditeur de textes médiévaux français, observe que les arbres obtenus par la méthode se divisent presque toujours en deux branches, ce qui lui paraît suspect : l'éditeur, en choisissant ses fautes, construit l'arbre qui lui laisse la décision. Il préfère éditer le **meilleur manuscrit** en le corrigeant le moins possible. Le débat montre que l'identité d'un texte reconstruit dépend d'hypothèses sur son histoire." },
            { titre: "Les éditions d'auteur", t: "Quand l'auteur lui-même a révisé son œuvre (plusieurs éditions d'un roman, d'un traité), laquelle est « le » texte ? La première, la dernière revue, ou l'œuvre est-elle un ensemble de versions ? Les éditeurs modernes donnent souvent un texte de référence et les variantes de l'auteur en apparat." },
          ],
        },
        {
          b: "h",
          t: "La traduction",
        },
        {
          b: "p",
          t: "Une traduction est-elle une occurrence du même texte ? Non, si un texte est une suite de signes d'une langue : la traduction est un autre texte. Mais elle peut être la même **œuvre**, si l'œuvre est faite de ce que le texte dit (son sens, son récit, ses arguments) plutôt que de ses mots. On distingue donc l'identité du **texte** (le même libellé) et l'identité de l'**œuvre** (le même contenu, transmis par des textes différents). Les problèmes généraux de la traduction (indétermination, intraduisible) sont présentés dans « Langage, pensée, cognition et traduction ».",
        },
        {
          b: "retenir",
          t: [
            "Un texte est un type ; ses copies, des occurrences. Conception stricte (la même suite de signes) ou souple (dérivation et ressemblance, avec du vague).",
            "Lachmann : le stemma par les fautes communes, l'archétype. Bédier : arbres suspects, le meilleur manuscrit.",
            "Une traduction est un autre texte, mais peut être la même œuvre.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "transmission",
      titre: "Transmission par la lettre et par le sens",
      blocs: [
        {
          b: "p",
          t: "La tradition islamique a dû répondre avec précision à la question de l'identité d'un texte transmis, puisque toute la religion repose sur deux corpus transmis : le Coran et le ḥadīth. Elle y a répondu par deux régimes différents : le Coran est transmis par la **lettre**, le ḥadīth peut l'être par le **sens**.",
        },
        {
          b: "h",
          t: "Le ḥadīth : la transmission par le sens",
        },
        {
          b: "def",
          titre: "riwāya bi-l-maʿnā",
          t: "La **transmission par le sens** (*riwāya bi-l-maʿnā*) consiste à rapporter une parole du Prophète avec d'autres mots, en gardant son sens. La majorité des savants du ḥadīth l'ont admise, à des conditions : que le rapporteur connaisse parfaitement la langue arabe et ce qui change le sens d'une expression ; qu'il ne s'agisse pas d'une formule dont les mots mêmes sont visés (formules de dhikr, d'invocation, de culte). Certains savants anciens l'interdisaient et exigeaient la lettre ; tous préféraient la lettre quand elle était connue. Al-Khaṭīb al-Baghdādī (m. 463/1071) expose ces débats dans *al-Kifāya fī ʿilm al-riwāya*.",
        },
        {
          b: "p",
          t: "Ce régime suppose une conception de l'identité du ḥadīth par son **contenu** : deux rapports aux mots différents peuvent être « le même ḥadīth » s'ils disent la même chose. Les savants distinguent d'ailleurs, quand ils comparent les chaînes, la **mutābaʿa** (un autre rapporteur transmet le même ḥadīth du même Compagnon) et le **shāhid** (un autre Compagnon rapporte un ḥadīth de même sens). Le critère d'identité est donc à deux niveaux : le même texte (par la lettre ou le sens) et la même source.",
        },
        {
          b: "h",
          t: "Le Coran : la transmission par la lettre",
        },
        {
          b: "p",
          t: "Le Coran, au contraire, est transmis par la **lettre** (*lafẓ*) : ses mots mêmes font partie de ce qui est révélé. C'est pourquoi une traduction du Coran n'est pas le Coran, mais une interprétation de ses sens ; et la récitation rituelle se fait dans le texte arabe. Le Coran est un **type** dont chaque récitation correcte et chaque exemplaire écrit (*muṣḥaf*) sont des occurrences. La question théologique de savoir comment la parole éternelle de Dieu se rapporte aux sons et aux lettres (la parole intérieure et la parole verbale) est présentée dans « Langage, pensée, cognition et traduction ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "La recension de ʿUthmān", t: "Selon la tradition, le calife ʿUthmān (règne 23-35/644-656) fit établir un exemplaire de référence et en envoya des copies dans les grandes villes, en ordonnant de détruire les feuillets divergents. Le **tracé** (*rasm*) de ces exemplaires, écrit sans points diacritiques ni voyelles à l'époque, fixe le squelette consonantique du texte." },
            { titre: "Les lectures reçues (qirāʾāt)", t: "Plusieurs **lectures** du Coran sont reçues par la tradition. Ibn Mujāhid (m. 324/936) en retint sept, attribuées à des lecteurs des premiers siècles ; on en reconnut plus tard dix. Les savants posent trois conditions à une lecture reçue : une chaîne de transmission authentique remontant au Prophète (la plupart exigent la transmission par un grand nombre, *tawātur*) ; l'accord avec le tracé ʿuthmānien ; l'accord avec la langue arabe. Aujourd'hui, la lecture de Ḥafṣ d'après ʿĀṣim est la plus répandue ; celle de Warsh d'après Nāfiʿ est courante en Afrique du Nord et de l'Ouest." },
            { titre: "Des variantes qui ne sont pas des fautes", t: "Les lectures diffèrent parfois par une voyelle, une consonne, la forme d'un mot (par exemple *māliki* ou *maliki* en 1:4 : « Maître » ou « Roi » du jour du Jugement). Selon la tradition, ces différences ne sont pas des fautes de copiste, mais des manières de réciter enseignées par le Prophète lui-même, en rapport avec le ḥadīth selon lequel le Coran a été révélé selon sept « modes » (*aḥruf*) ; le sens exact de ces « modes » est discuté par les savants, et la plupart ne les identifient pas simplement aux sept lectures." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que cela apporte à la théorie de l'identité",
          t: [
            "Le Coran offre un cas que la critique textuelle occidentale connaît peu : un texte qui est **un** (le même Coran) et qui admet **plusieurs** réalisations reconnues, dont aucune n'est une corruption des autres. L'identité du texte n'y est pas définie par une seule suite de signes, mais par l'ensemble des récitations reçues par une transmission contrôlée. C'est un critère par l'**origine** et la **transmission**, non par la seule forme : une suite de signes identique mais inventée ne serait pas une lecture reçue.",
            "La garantie de cette identité repose sur la transmission par un grand nombre (*tawātur*), dont la valeur épistémique est étudiée dans « Témoignage, miracle et preuves de la prophétie en islam » (domaine « Philosophie de la connaissance »), et sur la transmission orale de maître à élève, avec chaîne de garants (*isnād*), présentée comme cas exemplaire de primat de l'oral dans « Sons, lois phonétiques et écriture (linguistique) ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "Ḥadīth : transmission par le sens admise par la majorité, sous conditions ; identité par le contenu et la source (mutābaʿa, shāhid).",
            "Coran : transmission par la lettre ; une traduction n'est pas le Coran ; chaque récitation correcte est une occurrence.",
            "Qirāʾāt : sept puis dix lectures ; trois conditions (chaîne authentique, tracé ʿuthmānien, langue) ; un texte un, plusieurs réalisations reçues.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "goodman",
      titre: "Œuvres autographiques et allographiques (Goodman)",
      blocs: [
        {
          b: "p",
          t: "Pourquoi peut-on faire un faux tableau, et non un faux poème ? Une copie parfaite de *La Joconde* n'est pas *La Joconde* ; une copie parfaite d'un poème de Hugo **est** ce poème. Nelson Goodman (*Langages de l'art*, 1968) répond par une distinction devenue classique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Autographique", t: "Une œuvre est **autographique** si la distinction entre l'original et un faux est significative, c'est-à-dire si même la reproduction la plus exacte ne compte pas comme authentique. La peinture et la sculpture sont autographiques : l'identité de l'œuvre tient à son **histoire de production** (ce tableau-ci, sorti de la main de l'artiste)." },
            { titre: "Allographique", t: "Une œuvre est **allographique** si toute occurrence conforme à une **notation** (un texte, une partition) en est une occurrence authentique, quelle que soit son histoire. La littérature et la musique sont allographiques : l'identité de l'œuvre tient à l'**orthographe** du texte ou à la partition." },
          ],
        },
        {
          b: "p",
          t: "La différence vient de l'existence d'un **système de notation** : un ensemble de caractères discrets et sans ambiguïté (les lettres, les notes), tel qu'on puisse décider sans hésitation si une occurrence s'y conforme. La peinture n'a pas de notation : aucune liste de caractères ne dit ce qui, dans un tableau, compte et ne compte pas. Goodman distingue aussi les arts à **une étape** (la peinture : l'artiste fait l'œuvre) et à **deux étapes** (la musique : le compositeur écrit la partition, l'interprète l'exécute). La gravure est autographique, mais **multiple** : chaque tirage de la planche est un original, et une copie de la planche est un faux.",
        },
        {
          b: "ex",
          titre: "La fausse note",
          t: "Goodman tire de sa théorie une conséquence célèbre : une exécution où une seule note diffère de la partition n'est pas, à la rigueur, une exécution de l'œuvre. Car si l'on admettait une note fausse, on en admettrait deux, puis trois, et, de proche en proche, n'importe quelle suite de sons serait une exécution de la *Cinquième Symphonie*. L'identité doit se conserver d'une exécution à la partition et de la partition à toute autre exécution, ce qu'aucun critère de ressemblance ne garantit. On reconnaît la structure du **sorite** ; Goodman choisit la solution stricte, au prix d'une conséquence contraire à l'usage.",
        },
        {
          b: "retenir",
          t: [
            "Autographique (peinture, sculpture) : l'identité tient à l'histoire de production ; la copie exacte est un faux.",
            "Allographique (littérature, musique) : l'identité tient à la conformité à une notation (texte, partition).",
            "Notation : caractères discrets et sans ambiguïté. La fausse note : à la rigueur, plus une exécution de l'œuvre (contre le sorite).",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "oeuvre-type",
      titre: "L'œuvre comme type ; les faux",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Wollheim (*L'Art et ses objets*, 1968)", t: "Richard Wollheim examine l'« hypothèse de l'objet physique » : une œuvre d'art serait un objet physique. Elle convient à peu près pour la peinture, mais non pour la musique ou la littérature : il n'y a pas d'objet physique qui soit *Ulysse* de Joyce. Ces œuvres sont des **types**, dont les exemplaires et les exécutions sont des occurrences. Un type a des propriétés que lui transmettent ses occurrences correctes, et inversement." },
            { titre: "Levinson (« What a Musical Work Is », 1980)", t: "Jerrold Levinson objecte que, si une œuvre musicale n'était qu'une structure sonore abstraite, elle existerait de toute éternité, et le compositeur la **découvrirait** au lieu de la **créer**. De plus, deux compositeurs qui écriraient la même suite de notes à des époques différentes écriraient la même œuvre, alors que leurs œuvres ont des propriétés esthétiques différentes (l'une est audacieuse, l'autre archaïsante). Il propose qu'une œuvre musicale est une **structure indiquée** : une structure de sons et de moyens d'exécution (les instruments font partie de l'œuvre), telle qu'indiquée par un compositeur à un moment donné." },
          ],
        },
        {
          b: "p",
          t: "La position de Levinson rejoint, dans le domaine de l'art, un critère d'identité par l'**origine** : deux structures indiscernables sont deux œuvres si elles ont des origines différentes. C'est l'inverse de la conception stricte de Goodman, pour qui l'identité d'une œuvre allographique tient à la seule notation.",
        },
        {
          b: "ex",
          titre: "Van Meegeren et les faux Vermeer",
          t: "Le peintre néerlandais Han van Meegeren (1889-1947) peignit dans les années 1930 et 1940 des tableaux qu'il fit passer pour des Vermeer ; le plus célèbre, *Les Pèlerins d'Emmaüs* (1937), fut salué par les experts comme un chef-d'œuvre et acheté par un grand musée. Après la guerre, accusé d'avoir vendu un « Vermeer » au dignitaire nazi Hermann Göring, il révéla qu'il en était l'auteur, et peignit un nouveau « Vermeer » devant témoins pour le prouver. Les tableaux, admirés la veille, perdirent aussitôt presque toute leur valeur, sans que rien de visible ait changé.",
        },
        {
          b: "p",
          t: "Pourquoi un faux parfait vaut-il moins que l'original ? Pour les uns, par pur snobisme : seule la signature a changé. Goodman répond que savoir que deux tableaux diffèrent **change notre perception** : il y a une différence esthétique entre eux, même si je ne la vois pas encore, car cette connaissance m'apprend à regarder. Pour d'autres, l'œuvre d'art est aussi une **action** de l'artiste (une découverte, une invention à un moment de l'histoire) : le faux imite le résultat sans refaire l'action. Dans tous les cas, l'identité d'une œuvre autographique ne se réduit pas à ses propriétés visibles.",
        },
        {
          b: "retenir",
          t: [
            "Wollheim (1968) : les œuvres musicales et littéraires sont des types, non des objets physiques.",
            "Levinson (1980) : une œuvre musicale est une structure indiquée par un compositeur à un moment ; l'origine entre dans l'identité.",
            "Van Meegeren : le faux perd sa valeur sans changement visible ; savoir change la perception (Goodman) ; l'œuvre est aussi une action.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "danto",
      titre: "Les indiscernables de Danto",
      blocs: [
        {
          b: "p",
          t: "Arthur Danto est parti des *Brillo Boxes* de Warhol (1964), indiscernables des boîtes de supermarché, pour soutenir que ce qui fait une œuvre d'art ne se voit pas : la théorie, l'histoire, le **monde de l'art**. Sa thèse et les définitions de l'art qui en sont sorties (Dickie, Levinson) sont présentées dans « Esthétique et théories de l'art » (domaine « Philosophie de la nature »). On en retient ici ce qui touche l'identité.",
        },
        {
          b: "ex",
          titre: "La galerie des carrés rouges",
          t: "*La Transfiguration du banal* (1981) s'ouvre sur une exposition imaginaire : une série de toiles toutes couvertes de la même peinture rouge, parfaitement indiscernables. L'une s'intitule *Les Israélites traversant la mer Rouge* (la mer a englouti les Égyptiens, il ne reste que le rouge) ; une autre *L'Humeur de Kierkegaard* ; une autre *Place Rouge*, paysage moscovite ; une autre est une nature morte minimaliste ; une autre est une toile apprêtée par un peintre, qui n'est pas une œuvre du tout. Ces objets se ressemblent parfaitement, et pourtant ce sont des œuvres différentes, avec des sujets, des sens et des valeurs différents, et l'un n'est pas une œuvre.",
        },
        {
          b: "p",
          t: "Les carrés de Danto ne contredisent pas la loi de Leibniz : ce sont des choses **distinctes**, qui ont des propriétés différentes. Mais leurs différences ne sont pas **perceptibles** : ce sont des propriétés **relationnelles** (le titre, l'auteur, l'intention, la place dans l'histoire de l'art). C'est l'inverse d'une identité des indiscernables perceptifs : deux choses indiscernables à l'œil ne sont pas pour autant identiques. Le principe des indiscernables, ses versions et les contre-exemples de Black sont étudiés dans « La logique de l'identité : loi de Leibniz et indiscernables ».",
        },
        {
          b: "retenir",
          t: [
            "Danto (1981) : des toiles rouges indiscernables sont des œuvres différentes, et l'une n'est pas une œuvre.",
            "Leur différence tient à des propriétés relationnelles (titre, auteur, intention, histoire), non visibles.",
            "Indiscernable à l'œil n'est pas identique ; la loi de Leibniz n'est pas en cause.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "institutions",
      titre: "Langues, lois, sociétés, copies numériques",
      blocs: [
        {
          b: "cartes",
          items: [
            { titre: "Une langue", t: "Le français d'aujourd'hui est-il la même langue que l'ancien français ? Une langue change sans cesse (sons, mots, grammaire), et l'on ne peut pas dire à quelle date le latin parlé en Gaule est devenu le français : c'est un sorite. L'identité d'une langue dans le temps et dans l'espace (dialecte ou langue ?) dépend aussi de critères sociaux et politiques ; ces questions sont traitées dans « La langue, fait social et historique (linguistique) » et dans les autres chapitres de linguistique du domaine « Philosophie du langage »." },
            { titre: "Une loi", t: "Une loi modifiée par un amendement reste-t-elle la même loi ? Le droit répond par des conventions : on parle de « la loi de 1905 modifiée ». L'identité d'une loi est celle d'un **type** institutionnel, rattaché à un acte d'adoption (une origine) et suivi par ses versions successives." },
            { titre: "Une société commerciale", t: "Une société reste la même personne morale quand tous ses associés, ses dirigeants, ses salariés et ses locaux ont changé : son identité est fixée par le droit (immatriculation, statuts). En cas de fusion, deux sociétés deviennent une ; en cas de scission, une société se divise, comme dans la fission de Parfit, et le droit décide laquelle continue la personne morale d'origine, ou si aucune ne la continue." },
            { titre: "Les copies numériques", t: "Un fichier copié est une suite de bits **identique** à l'original : aucune différence matérielle ne permet de distinguer la copie. Le numérique rend donc toutes les œuvres **allographiques** au sens de Goodman, la notation étant le code binaire. Pour recréer de la rareté, on attache à un fichier un certificat d'origine (par exemple un jeton inscrit dans un registre public) : l'identité redevient une affaire d'**histoire** et de propriété, non de contenu." },
          ],
        },
        {
          b: "rem",
          titre: "Trois critères pour les types",
          t: "Ce chapitre fait apparaître trois façons de fixer l'identité d'un type et de ses occurrences : par la **forme** (la conformité à une notation : Goodman pour les œuvres allographiques, la conception stricte du texte) ; par l'**origine** (l'histoire de production : la peinture, les structures indiquées de Levinson, les copies certifiées) ; par la **transmission** (une chaîne qui rattache chaque occurrence à la source : la critique textuelle, l'*isnād*, les lectures reçues du Coran). Les institutions humaines (langues, lois, sociétés) combinent les trois, et le droit y ajoute ses conventions.",
        },
        {
          b: "retenir",
          t: [
            "Une langue : un sorite dans le temps ; dialecte ou langue dépend aussi de critères sociaux.",
            "Une loi, une société : des types institutionnels ; le droit fixe leur identité (amendement, fusion, scission).",
            "Le numérique rend tout allographique ; les certificats rétablissent l'identité par l'origine.",
            "Trois critères pour les types : forme, origine, transmission.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    { id: "e01", niveau: 1, notions: ["type-occurrence"], type: "nombre", question: "Dans la phrase « la rose est la rose », combien y a-t-il d'occurrences de mots ?", reponse: 5,
      pourquoi: "On compte chaque mot écrit sur la ligne : la, rose, est, la, rose." },
    { id: "e02", niveau: 1, notions: ["type-occurrence"], type: "nombre", question: "Dans la même phrase « la rose est la rose », combien y a-t-il de types de mots ?", reponse: 3,
      pourquoi: "Les mots différents sont « la », « rose » et « est »." },
    { id: "e03", niveau: 1, notions: ["goodman"], type: "qcm", question: "Selon Goodman, pourquoi peut-on faire un faux tableau, mais pas un faux poème ?",
      options: [
        o("La peinture est autographique (l'identité tient à l'histoire de production) ; la littérature est allographique (toute copie conforme au texte est authentique)", "La différence tient à l'existence d'une notation.", true),
        o("Parce que les poèmes sont trop courts", "Ce n'est pas la raison."),
        o("Parce que personne ne veut copier un poème", "Ce n'est pas la raison."),
        o("Parce que les tableaux sont plus chers", "La valeur ne fait pas la distinction."),
      ] },
    { id: "e04", niveau: 1, notions: ["transmission"], type: "qcm", question: "Pourquoi une traduction du Coran n'est-elle pas le Coran ?",
      options: [
        o("Parce que le Coran est transmis par la lettre : ses mots mêmes font partie de ce qui est révélé ; une traduction en interprète les sens", "La récitation rituelle se fait dans le texte arabe.", true),
        o("Parce que les traductions sont toujours fausses", "Ce n'est pas la raison."),
        o("Parce que l'arabe est la seule langue", "Ce n'est pas la raison."),
        o("Parce que le Coran n'a pas de sens", "Il a un sens que la traduction interprète."),
      ] },
    { id: "e05", niveau: 1, notions: ["danto"], type: "qcm", question: "Que montre la galerie des carrés rouges de Danto (1981) ?",
      options: [
        o("Des toiles indiscernables à l'œil peuvent être des œuvres différentes, et l'une peut ne pas être une œuvre", "Leurs différences sont relationnelles.", true),
        o("Que toutes les toiles rouges sont la même œuvre", "Ce sont des œuvres différentes."),
        o("Que la loi de Leibniz est fausse", "Elle n'est pas en cause."),
        o("Que le rouge est la plus belle couleur", "Ce n'est pas le propos."),
      ] },
    { id: "e06", niveau: 1, notions: ["texte"], type: "qcm", question: "Sur quoi la méthode de Lachmann fonde-t-elle le classement des manuscrits ?",
      options: [
        o("Sur leurs fautes communes, qui révèlent une descendance commune", "On construit ainsi le stemma et l'archétype.", true),
        o("Sur leur beauté", "Ce n'est pas le critère."),
        o("Sur leur ancienneté seule", "L'ancienneté ne suffit pas."),
        o("Sur leur longueur", "Ce n'est pas le critère."),
      ] },
    { id: "e07", niveau: 1, notions: ["transmission"], type: "vraifaux", affirmation: "La majorité des savants du ḥadīth ont admis la transmission par le sens, à certaines conditions.", juste: true,
      pourquoi: "Connaître parfaitement la langue et ce qui change le sens ; ne pas l'appliquer aux formules dont les mots mêmes sont visés. Certains l'interdisaient, et tous préféraient la lettre." },
    { id: "e08", niveau: 1, notions: ["institutions"], type: "qcm", question: "Une société commerciale dont tous les associés et salariés ont changé reste-t-elle la même personne morale ?",
      options: [
        o("Oui : son identité est fixée par le droit (immatriculation, statuts)", "Comme un groupe n'est pas l'ensemble de ses membres.", true),
        o("Non, puisque ses membres ont changé", "L'identité ne tient pas aux membres."),
        o("Seulement si elle garde ses locaux", "Les locaux ne fixent pas l'identité."),
        o("On ne peut pas le savoir", "Le droit le fixe."),
      ] },
    // ── niveau 2
    { id: "e09", niveau: 2, notions: ["type-occurrence"], type: "qcm", question: "Pourquoi un type n'est-il pas l'ensemble de ses occurrences ?",
      options: [
        o("Un ensemble a ses éléments essentiellement, alors qu'un mot reste le même quand on en écrit une occurrence de plus ; et un type peut exister sans occurrence", "Comme un tribunal n'est pas l'ensemble de ses juges.", true),
        o("Parce que les ensembles n'existent pas", "Ce n'est pas l'argument."),
        o("Parce que les occurrences sont abstraites", "Ce sont les types qui sont abstraits."),
        o("Parce qu'un type n'a pas d'occurrence", "Il en a, en général."),
      ] },
    { id: "e10", niveau: 2, notions: ["type-occurrence"], type: "qcm", question: "Quel argument Wetzel (2009) donne-t-elle pour la réalité des types ?",
      options: [
        o("Les sciences et la vie courante parlent sans cesse des types et comptent par eux, et l'on ne peut pas tout réécrire en ne parlant que d'occurrences", "« Le grizzli est menacé ».", true),
        o("Les types se voient au microscope", "Ce sont des objets abstraits."),
        o("Les types sont des mots du dictionnaire", "Ce n'est pas l'argument."),
        o("Peirce l'a dit", "L'argument ne repose pas sur l'autorité."),
      ] },
    { id: "e11", niveau: 2, notions: ["texte"], type: "qcm", question: "Quel est l'inconvénient de la conception stricte du texte (une suite déterminée de signes) ?",
      options: [
        o("Aucun manuscrit ancien comportant une faute ne serait une copie de l'œuvre qu'il transmet", "Elle est nette, mais contraire à l'usage.", true),
        o("Elle rend l'identité vague", "C'est l'inconvénient de la conception souple."),
        o("Elle interdit de lire", "Ce n'est pas l'inconvénient."),
        o("Elle confond texte et œuvre", "Elle les distingue plutôt."),
      ] },
    { id: "e12", niveau: 2, notions: ["texte"], type: "qcm", question: "Que reproche Bédier à la méthode de Lachmann ?",
      options: [
        o("Les arbres obtenus se divisent presque toujours en deux branches, ce qui laisse la décision à l'éditeur ; il préfère éditer le meilleur manuscrit", "L'identité du texte reconstruit dépend d'hypothèses.", true),
        o("D'être trop rapide", "Ce n'est pas son objection."),
        o("De ne pas tenir compte des fautes", "Elle s'en sert."),
        o("De publier trop de manuscrits", "Ce n'est pas son objection."),
      ] },
    { id: "e13", niveau: 2, notions: ["transmission"], type: "qcm", question: "Qu'est-ce qu'un *shāhid* dans la critique du ḥadīth ?",
      options: [
        o("Un ḥadīth de même sens rapporté par un autre Compagnon", "La *mutābaʿa* est une autre chaîne remontant au même Compagnon.", true),
        o("Une autre chaîne remontant au même Compagnon", "C'est la *mutābaʿa*."),
        o("Un verset du Coran", "Ce n'est pas le sens."),
        o("Un témoin au tribunal", "Le mot a ici un sens technique."),
      ] },
    { id: "e14", niveau: 2, notions: ["transmission"], type: "qcm", question: "Quelles sont les trois conditions d'une lecture reçue du Coran ?",
      options: [
        o("Une chaîne authentique remontant au Prophète, l'accord avec le tracé ʿuthmānien, l'accord avec la langue arabe", "La plupart exigent pour la chaîne la transmission par un grand nombre.", true),
        o("La beauté, la brièveté, la clarté", "Ce ne sont pas les conditions."),
        o("L'accord avec une traduction, un commentaire et une école", "Ce ne sont pas les conditions."),
        o("L'ancienneté du manuscrit seule", "Ce n'est pas le critère."),
      ] },
    { id: "e15", niveau: 2, notions: ["goodman"], type: "qcm", question: "Pourquoi la gravure est-elle, pour Goodman, autographique mais multiple ?",
      options: [
        o("Chaque tirage de la planche est un original, mais une copie de la planche est un faux : l'histoire de production compte", "Le multiple ne suffit pas à rendre une œuvre allographique.", true),
        o("Parce qu'elle a une notation", "Elle n'en a pas."),
        o("Parce qu'elle est en noir et blanc", "Ce n'est pas la raison."),
        o("Parce que les tirages sont tous des faux", "Ils sont tous des originaux."),
      ] },
    { id: "e16", niveau: 2, notions: ["oeuvre-type"], type: "qcm", question: "Pourquoi Wollheim rejette-t-il l'« hypothèse de l'objet physique » pour la musique et la littérature ?",
      options: [
        o("Parce qu'il n'y a pas d'objet physique qui soit *Ulysse* de Joyce : ces œuvres sont des types", "Exemplaires et exécutions en sont des occurrences.", true),
        o("Parce que la musique n'existe pas", "Elle existe, comme type."),
        o("Parce que les livres sont des objets physiques", "Un exemplaire en est un ; l'œuvre non."),
        o("Parce que la peinture est un type", "Pour la peinture, l'hypothèse convient à peu près."),
      ] },
    // ── niveau 3
    { id: "e17", niveau: 3, notions: ["goodman"], type: "qcm", question: "Pourquoi Goodman soutient-il qu'une exécution avec une seule fausse note n'est pas, à la rigueur, une exécution de l'œuvre ?",
      options: [
        o("Parce que si l'on admettait une note fausse, on en admettrait de proche en proche n'importe quel nombre, et n'importe quelle suite de sons serait une exécution", "Il choisit la solution stricte contre le sorite.", true),
        o("Parce qu'une fausse note est désagréable", "La raison est logique, non esthétique."),
        o("Parce que les musiciens ne se trompent jamais", "Ce n'est pas la raison."),
        o("Parce que la partition est fausse", "Ce n'est pas la raison."),
      ] },
    { id: "e18", niveau: 3, notions: ["oeuvre-type"], type: "qcm", question: "Quelle objection Levinson fait-il à l'idée qu'une œuvre musicale est une simple structure sonore abstraite ?",
      options: [
        o("Elle existerait de toute éternité et serait découverte, non créée ; et deux compositeurs qui écriraient les mêmes notes à des époques différentes écriraient la même œuvre", "D'où les structures indiquées.", true),
        o("Elle serait trop complexe", "Ce n'est pas l'objection."),
        o("Elle n'aurait pas de notes", "Ce n'est pas l'objection."),
        o("Elle serait autographique", "Ce n'est pas l'objection."),
      ] },
    { id: "e19", niveau: 3, notions: ["oeuvre-type"], type: "qcm", question: "Pourquoi les tableaux de Van Meegeren ont-ils perdu presque toute leur valeur sans que rien de visible ait changé ?",
      options: [
        o("Parce que l'identité d'une œuvre autographique tient à son histoire de production : on savait désormais qu'ils n'étaient pas de Vermeer", "Savoir change la perception (Goodman) ; l'œuvre est aussi une action.", true),
        o("Parce qu'ils ont été abîmés", "Rien de visible n'avait changé."),
        o("Parce que Vermeer était plus cher", "Ce n'est qu'un aspect ; la raison est l'origine."),
        o("Parce que la peinture est allographique", "Elle est autographique."),
      ] },
    { id: "e20", niveau: 3, notions: ["danto"], type: "qcm", question: "Les carrés rouges de Danto contredisent-ils la loi de Leibniz ?",
      options: [
        o("Non : ce sont des choses distinctes qui ont des propriétés différentes, mais relationnelles et non perceptibles", "Indiscernable à l'œil n'est pas identique.", true),
        o("Oui, car ils sont indiscernables et distincts", "Ils ne sont indiscernables que perceptivement."),
        o("Oui, car ils ont le même titre", "Leurs titres diffèrent."),
        o("Non, car ce sont la même toile", "Ce sont des toiles distinctes."),
      ] },
    { id: "e21", niveau: 3, notions: ["transmission"], type: "qcm", question: "En quoi les lectures reçues du Coran diffèrent-elles des variantes d'un manuscrit ordinaire ?",
      options: [
        o("Selon la tradition, ce ne sont pas des fautes de copiste, mais des manières de réciter enseignées par le Prophète lui-même", "Un texte un, plusieurs réalisations reçues.", true),
        o("Elles sont toutes des fautes", "La tradition dit le contraire."),
        o("Elles changent tout le sens du texte", "Elles portent sur des voyelles, des consonnes, des formes de mots."),
        o("Elles ont été inventées au XXe siècle", "Ibn Mujāhid en retint sept au IVe/Xe siècle."),
      ] },
    { id: "e22", niveau: 3, notions: ["transmission"], type: "qcm", question: "Quel critère d'identité la transmission par le sens suppose-t-elle pour le ḥadīth ?",
      options: [
        o("Une identité par le contenu : deux rapports aux mots différents peuvent être « le même ḥadīth » s'ils disent la même chose", "Avec un second niveau : la même source.", true),
        o("Une identité par la lettre seule", "C'est le régime du Coran."),
        o("Une identité par le lieu", "Ce n'est pas le critère."),
        o("Aucune identité", "Il y a un critère précis."),
      ] },
    { id: "e23", niveau: 3, notions: ["texte"], type: "qcm", question: "Comment distinguer l'identité du texte et celle de l'œuvre à propos d'une traduction ?",
      options: [
        o("La traduction est un autre texte (un autre libellé), mais peut être la même œuvre (le même contenu)", "Si l'œuvre est faite de ce que le texte dit.", true),
        o("La traduction est le même texte", "C'est un autre libellé."),
        o("La traduction n'a aucun rapport avec l'œuvre", "Elle en transmet le contenu."),
        o("Texte et œuvre sont toujours la même chose", "On les distingue précisément ici."),
      ] },
    { id: "e24", niveau: 3, notions: ["institutions"], type: "qcm", question: "Pourquoi le numérique rend-il toutes les œuvres allographiques au sens de Goodman ?",
      options: [
        o("Parce qu'une copie de fichier est une suite de bits identique à l'original : le code binaire joue le rôle d'une notation", "Aucune différence matérielle ne distingue la copie.", true),
        o("Parce que les fichiers sont des tableaux", "Ce n'est pas la raison."),
        o("Parce que les ordinateurs font des fautes", "Ce n'est pas la raison."),
        o("Parce que le numérique est autographique", "C'est l'inverse."),
      ] },
    // ── niveau 4
    { id: "e25", niveau: 4, notions: ["goodman"], type: "validite", premisses: ["∀x(Rx → Ex)", "¬Ra"], conclusion: "¬Ea",
      explication: "Non valide. R : « respecte exactement la partition », E : « est une exécution de l'œuvre ». De « tout ce qui respecte la partition est une exécution » et « a ne la respecte pas », on ne peut pas conclure que a n'est pas une exécution : c'est le sophisme de la négation de l'antécédent. Pour obtenir la conclusion de Goodman sur la fausse note, il faut une condition nécessaire, pas seulement suffisante." },
    { id: "e26", niveau: 4, notions: ["goodman"], type: "validite", premisses: ["∀x(Ex ↔ Rx)", "¬Ra"], conclusion: "¬Ea",
      explication: "Valide : si être une exécution de l'œuvre équivaut à respecter exactement la partition, une exécution avec une fausse note n'en est pas une. C'est la thèse stricte de Goodman, qui pose une condition nécessaire et suffisante." },
    { id: "e27", niveau: 4, notions: ["danto"], type: "formaliser", phrase: "Les deux toiles ne sont pas identiques, bien que l'une soit rouge si et seulement si l'autre l'est.", dictionnaire: { a: "la première toile", b: "la seconde toile", R: "x est rouge" }, attendue: "a ≠ b ∧ (Ra ↔ Rb)",
      explication: "Partager une propriété visible (être rouge) ne suffit pas à l'identité : les toiles de Danto diffèrent par des propriétés relationnelles." },
    { id: "e28", niveau: 4, notions: ["oeuvre-type", "goodman"], type: "qcm", question: "Quelle est l'opposition entre Goodman et Levinson sur l'identité d'une œuvre musicale ?",
      options: [
        o("Pour Goodman, elle tient à la seule conformité à la partition ; pour Levinson, aussi à l'origine (un compositeur, un moment) et aux moyens d'exécution", "Un critère par la forme contre un critère qui ajoute l'origine.", true),
        o("Ils disent la même chose", "Leurs critères diffèrent."),
        o("Goodman tient compte de l'origine, Levinson non", "C'est l'inverse."),
        o("Ils nient tous deux l'existence des œuvres musicales", "Ce n'est pas le cas."),
      ] },
    { id: "e29", niveau: 4, notions: ["transmission", "texte"], type: "qcm", question: "Quel critère d'identité le cas du Coran et de ses lectures reçues met-il en avant ?",
      options: [
        o("Un critère par l'origine et la transmission : une suite de signes identique mais inventée ne serait pas une lecture reçue", "L'identité n'est pas fixée par une seule suite de signes.", true),
        o("Un critère par la seule forme", "Plusieurs formes sont reçues."),
        o("Un critère par la beauté", "Ce n'est pas le critère."),
        o("Aucun critère", "Le critère est précis."),
      ] },
    { id: "e30", niveau: 4, notions: ["oeuvre-type"], type: "qcm", question: "Quelle réponse donne-t-on à ceux qui disent que la dévalorisation des faux n'est que du snobisme ?",
      options: [
        o("L'œuvre d'art est aussi une action (une invention à un moment de l'histoire) ; le faux imite le résultat sans refaire l'action", "Et savoir qu'ils diffèrent change notre perception (Goodman).", true),
        o("Les faux sont toujours plus laids", "Les *Pèlerins d'Emmaüs* ont été admirés."),
        o("Les experts ne se trompent jamais", "Ils se sont trompés."),
        o("Il n'y a pas de réponse", "Il y en a plusieurs."),
      ] },
    { id: "e31", niveau: 4, notions: ["institutions"], type: "qcm", question: "Une société se scinde en deux nouvelles sociétés. À quel cas de l'identité personnelle cela ressemble-t-il, et qui tranche ?",
      options: [
        o("À la fission de Parfit ; le droit décide laquelle continue la personne morale d'origine, ou si aucune ne la continue", "Une convention règle ce que la nature des choses laisse ouvert.", true),
        o("À la fusion ; personne ne tranche", "C'est une division, et le droit tranche."),
        o("Au téléporteur ; les actionnaires tranchent par vote", "Le cas est la fission."),
        o("À aucun cas", "L'analogie avec la fission est nette."),
      ] },
    { id: "e32", niveau: 4, notions: ["institutions"], type: "qcm", question: "Comment un certificat d'origine attaché à un fichier numérique change-t-il son identité ?",
      options: [
        o("Il fait reposer l'identité de l'« original » sur l'histoire et la propriété, non sur le contenu, identique dans toutes les copies", "C'est un retour au critère autographique.", true),
        o("Il modifie les bits du fichier", "Le contenu reste identique."),
        o("Il rend la copie impossible", "La copie reste possible."),
        o("Il n'a aucun effet", "Il crée une distinction d'origine."),
      ] },
    // ── niveau 5
    { id: "e33", niveau: 5, notions: ["type-occurrence", "texte"], type: "nombre", question: "Une étagère porte quatre exemplaires du même recueil de poèmes et deux exemplaires d'un essai. Combien d'œuvres différentes y a-t-il sur l'étagère ?", reponse: 2,
      pourquoi: "On compte les œuvres (les types), non les exemplaires (les occurrences) : un recueil et un essai, pour six exemplaires." },
    { id: "e34", niveau: 5, notions: ["goodman", "texte"], type: "qcm", question: "La fausse note de Goodman et la conception souple du texte affrontent le même problème. Lequel ?",
      options: [
        o("Le sorite : si une petite différence ne change pas l'identité, de proche en proche aucune ne la changerait", "Goodman choisit la rigueur ; la conception souple accepte le vague.", true),
        o("Le problème de la traduction", "Ce n'est pas le problème commun."),
        o("Le problème des faux", "Ce n'est pas le problème commun."),
        o("Le problème de l'âme", "Il ne s'agit pas de personnes."),
      ] },
    { id: "e35", niveau: 5, notions: ["transmission", "oeuvre-type"], type: "qcm", question: "Pourquoi le régime de la lettre pour le Coran et celui du sens pour le ḥadīth correspondent-ils à deux conceptions de l'identité d'un texte ?",
      options: [
        o("Le Coran a une identité de texte (ses mots mêmes sont révélés) ; le ḥadīth admet une identité de contenu (ce qui est transmis est d'abord un sens)", "Comme la distinction du texte et de l'œuvre.", true),
        o("Les deux ont une identité de contenu seulement", "Le Coran est transmis par la lettre."),
        o("Les deux ont une identité de lettre seulement", "Le ḥadīth admet la transmission par le sens."),
        o("Il n'y a aucune différence", "La différence est explicite."),
      ] },
    { id: "e36", niveau: 5, notions: ["danto", "type-occurrence"], type: "qcm", question: "Les carrés rouges de Danto sont-ils des occurrences d'un même type ?",
      options: [
        o("Non : ce sont des œuvres différentes (autographiques), chacune avec son titre et son histoire ; leur ressemblance ne fait pas d'elles des exemplaires d'une même œuvre", "L'identité d'une œuvre autographique tient à son origine.", true),
        o("Oui, du type « toile rouge »", "Elles tombent sous une même description, mais ne sont pas les exemplaires d'une même œuvre."),
        o("Oui, car elles sont indiscernables", "L'indiscernabilité perceptive ne fait pas d'elles une même œuvre."),
        o("On ne peut pas le savoir", "La réponse découle de la théorie."),
      ] },
    { id: "e37", niveau: 5, notions: ["institutions", "texte"], type: "qcm", question: "Pourquoi l'identité d'une langue dans le temps est-elle un sorite ?",
      options: [
        o("Parce que le latin parlé en Gaule est devenu le français par une suite de petits changements, sans date où l'on passe de l'un à l'autre", "Aucun changement isolé ne fait une nouvelle langue.", true),
        o("Parce que le français n'a jamais changé", "Il a beaucoup changé."),
        o("Parce que le latin n'a pas d'histoire", "Il a une histoire."),
        o("Parce que les langues sont des ensembles", "Ce n'est pas la raison."),
      ] },
    { id: "e38", niveau: 5, notions: ["institutions", "goodman", "transmission"], type: "qcm", question: "Quels sont les trois critères d'identité des types que fait apparaître le chapitre ?",
      options: [
        o("La forme (conformité à une notation), l'origine (histoire de production), la transmission (chaîne jusqu'à la source)", "Les institutions humaines combinent les trois.", true),
        o("La couleur, la taille, le poids", "Ce ne sont pas des critères d'identité des types."),
        o("Le corps, l'âme, l'animal", "Ce sont des critères de l'identité personnelle."),
        o("La date, le lieu, le prix", "Ce ne sont pas les trois critères."),
      ] },
    { id: "e39", niveau: 5, notions: ["oeuvre-type", "danto"], type: "qcm", question: "Le critère de Levinson (l'origine entre dans l'identité de l'œuvre) explique-t-il le cas des carrés rouges ?",
      options: [
        o("Oui : des structures indiscernables produites par des auteurs différents, avec des intentions différentes, sont des œuvres différentes", "L'origine distingue ce que la forme ne distingue pas.", true),
        o("Non, car Levinson ne parle que de musique", "Son critère s'étend à ce cas, par analogie."),
        o("Non, car les carrés sont identiques", "Ils sont distincts."),
        o("Oui, car toutes les œuvres sont des faux", "Ce n'est pas l'explication."),
      ] },
    { id: "e40", niveau: 5, notions: ["transmission", "texte"], type: "qcm", question: "Pourquoi la tradition islamique ne peut-elle pas appliquer au Coran la méthode de Bédier (éditer le « meilleur manuscrit ») ?",
      options: [
        o("Parce que l'identité du Coran est fixée par la transmission reçue de ses récitations, non par un manuscrit qu'on choisirait parmi d'autres ; plusieurs lectures sont reçues ensemble", "Le critère est la transmission, non le choix d'un témoin écrit.", true),
        o("Parce que le Coran n'a pas de manuscrits", "Il en a."),
        o("Parce que Bédier était musulman", "Ce n'est pas le cas."),
        o("Parce que le Coran n'a pas de variantes de lecture", "Il a des lectures reçues."),
      ] },
  ],
};
