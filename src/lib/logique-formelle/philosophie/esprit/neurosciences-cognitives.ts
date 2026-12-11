import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const neurosciencesCognitives: Chapitre = {
  id: "neurosciences-cognitives",
  titre: "Neurosciences cognitives et alternatives au cognitivisme",
  resume:
    "Ce que les neurosciences cognitives supposent (physicalisme, cognitivisme, paradigme informationnel), l'histoire du mot « information » de Shannon et Wiener à la cybernétique de second ordre, le cerveau en chiffres et la plasticité, le cerveau-ordinateur, le connexionnisme et l'associationnisme, le localisme et les corrélats neuronaux de la conscience, puis les alternatives : systèmes dynamiques et catastrophes (van Gelder, Thom, Petitot), Damasio, Edelman et Changeux, physique quantique, clinique de la démence et de la musique, enfin le mystérianisme de McGinn et les enjeux éthiques.",
  notions: [
    { id: "postulats", nom: "Les postulats des neurosciences cognitives : physicalisme, cognitivisme, programme de recherche et paradigme" },
    { id: "traitement", nom: "L'ambiguïté de « traitement » : causalité matérielle ou calcul sur des symboles ; psychologie et neurosciences cognitives" },
    { id: "information", nom: "Le concept d'information : informare, Shannon, Wiener, Brillouin, cybernétique de second ordre, in-formation" },
    { id: "immateriel", nom: "Le double statut de l'information (réductionnisme et immatérialité) et le lien du logicisme au physicalisme" },
    { id: "cerveau", nom: "Le cerveau en bref : neurones, synapses, myéline, plasticité, ordres de grandeur ; le cerveau lecteur" },
    { id: "implementation", nom: "Cerveau-ordinateur : implémentation, neurocalcul, plausibilité biologique, rival ou implémentation du cognitivisme" },
    { id: "associationnisme", nom: "Associationnisme et atomisme, critique de James, règle de Hebb, reproche de Fodor au connexionnisme" },
    { id: "localisme", nom: "Neurologisme, localisme et holisme : Gall, Flourens, Goldstein, imagerie fonctionnelle, dissociations" },
    { id: "correlats", nom: "Corrélats neuronaux de la conscience : corrélation et explication, liage, oscillations gamma" },
    { id: "dynamicisme", nom: "Dynamicisme : régulateur de Watt, van Gelder, attracteurs, bifurcations ; catastrophes de Thom et neurogéométrie de Petitot" },
    { id: "damasio", nom: "Damasio : cartes, marqueurs somatiques, proto-soi, soi central et autobiographique ; affect, sexualité, quatre plans de Ploton" },
    { id: "edelman", nom: "Edelman et Changeux : darwinisme neuronal, réentrée, stabilisation sélective ; cognition incarnée de Lakoff et Johnson, bootstrap" },
    { id: "quantique", nom: "Physique quantique et conscience : Eccles, Penrose et Hameroff, décohérence, observateur, cognition quantique" },
    { id: "musique", nom: "L'argument de la musique contre la pensée psycholinguistique : dissociations, objections, sens immanent" },
    { id: "cloture", nom: "Mystérianisme et clôture cognitive (McGinn) ; science et scientisme ; humilité" },
    { id: "ethique", nom: "Conséquences éthiques : argument ad consequentiam, analogie historique, responsabilité (Jonas)" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "definitions",
      titre: "Définitions et ambiguïtés",
      blocs: [
        {
          b: "p",
          t: "Quand un neurologue montre une image d'imagerie cérébrale où une région « s'allume », il ne montre pas seulement un fait : il montre un fait lu à travers une théorie de ce qu'est un cerveau, une pensée, une information. Ce chapitre pose une question de philosophe sur la science du cerveau : **quels postulats cette science suppose-t-elle, que voit-elle grâce à eux, que laisse-t-elle dans l'ombre, et quelles alternatives existe-t-il ?** Il suit le fil de l'article de Jean Vion-Dury, « Entre mécanisation et incarnation : réflexions sur les neurosciences cognitives fondamentales et cliniques » (*Revue de neuropsychologie*, 2007), un plaidoyer de neurophysiologiste et de psychiatre qu'on lit avec profit, à condition de distinguer ce qu'il établit de ce qu'il soutient.",
        },
        {
          b: "p",
          t: "Les chapitres voisins fournissent le décor. Les sciences cognitives, leurs disciplines et leur naissance sont dans « Histoire et disciplines des sciences cognitives » (la définition d'Imbert et le classement des disciplines n'y sont pas repris ici). Le cognitivisme, le calcul sur symboles, le langage de la pensée, la modularité de Fodor, le connexionnisme et les niveaux de Marr sont dans « Cognitivisme, calcul et langage de la pensée ». Le problème difficile, les qualia, la neurophénoménologie de Varela et l'énaction sont dans « Conscience, qualia et phénoménologie ». Ici, on s'occupe de ce qui se passe quand ces idées rencontrent le cerveau réel.",
        },
        { b: "h", t: "De la psychologie cognitive aux neurosciences cognitives" },
        {
          b: "def",
          titre: "neurosciences cognitives",
          t: [
            "Les **neurosciences cognitives** étudient les processus cognitifs (perception, mémoire, programmes d'action, évaluation, émotion) par les méthodes empiriques des neurosciences : enregistrement de cellules isolées (Hubel et Wiesel, dès 1959, dans le cortex visuel du chat), neurochimie, neurophysiologie, imagerie (tomographie par émission de positons, puis imagerie par résonance magnétique fonctionnelle, à partir du début des années 1990). L'expression date de la fin des années 1970 (on l'attribue à Michael Gazzaniga et George Miller).",
            "Elles prolongent la **psychologie cognitive**, qui étudie les mêmes processus par des mesures de comportement (temps de réponse, erreurs), en cherchant leur réalisation au niveau du cerveau. La psychologie cognitive dit *ce que* fait le système ; les neurosciences cognitives cherchent *où* et *comment* le cerveau le fait. Dans le vocabulaire de Marr (chapitre « Cognitivisme, calcul et langage de la pensée »), elles s'intéressent surtout au troisième niveau, celui de la réalisation.",
          ],
        },
        {
          b: "rem",
          titre: "Les trois ressorts d'une thèse",
          t: "L'article se déroule en trois temps, que ce chapitre suit : (a) repérer le paradigme cognitiviste dont les neurosciences héritent (sections 1 à 3) ; (b) analyser les limites du réductionnisme et du modularisme, avec leurs conséquences sur le diagnostic, la prise en charge et l'éthique (sections 4 et 9) ; (c) décrire des approches alternatives, de la dynamique à la physique quantique, de Damasio à Edelman, en passant par l'observation clinique (sections 5 à 8). La phénoménologie, quatrième voie de l'auteur, est traitée dans « Conscience, qualia et phénoménologie ».",
        },
        { b: "h", t: "Un piège de vocabulaire : « traitement »" },
        {
          b: "piege",
          titre: "« Traiter l'information » : deux sens qu'on glisse l'un dans l'autre",
          t: [
            "En **neurosciences**, « traitement » désigne une chaîne de relations **causales** entre objets matériels : un influx nerveux déclenche la libération d'un neurotransmetteur, qui modifie le potentiel d'un neurone voisin. Rien n'y est un symbole.",
            "En **sciences cognitives**, « traitement » désigne une **transformation de symboles** selon des règles : un calcul, défini par ce qu'il fait et non par ce qui le réalise.",
            "Les laboratoires passent de l'un à l'autre sans le dire. Le risque : croire que, parce qu'on a décrit la chaîne causale, on a décrit le calcul (ou l'inverse), et laisser entrer en neurobiologie les concepts du cognitivisme comme s'ils étaient des découvertes. Un cerveau peut très bien être le lieu d'événements causaux dont aucune description « symbolique » n'est la bonne.",
          ],
        },
        { b: "h", t: "Une science neutre ?" },
        {
          b: "p",
          t: "Deux postulats ont présidé à la construction des sciences cognitives : le **physicalisme** (tout ce qui existe est matériel, ou physique) et le **cognitivisme** (penser, c'est calculer sur des symboles discrets selon des règles ; le cerveau est donc un dispositif de traitement d'information, dont les fonctions sont réalisées par des modules logés dans des structures précises). Le premier est exposé dans « Identité, fonctionnalisme et causalité mentale » et dans « Âme, corps et dualisme » ; le second dans « Cognitivisme, calcul et langage de la pensée ». Vion-Dury en tire un argument sur la science elle-même.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Les sciences cognitives se sont construites sur deux postulats : le physicalisme et le cognitivisme.",
            "Un programme de recherche ne finance et ne voit que ce que ses postulats rendent visible (le cerveau comme machine à traiter l'information, les fonctions comme modules localisés).",
            "Les sujets que ces postulats excluent (l'expérience vécue, la subjectivité) restent donc hors champ.",
            "Donc les neurosciences cognitives ne sont pas neutres : elles reposent sur un choix métaphysique qui oriente ce qu'elles favorisent et ce qu'elles négligent ; et expliquer la conscience, que le physicalisme ne résout pas, exige de réintégrer la subjectivité.",
          ],
        },
        {
          b: "p",
          t: "**Objection fréquente** : un programme de recherche peut être fécond sans que ses postulats soient vrais. On l'emploie *comme si* ils l'étaient (instrumentalisme méthodologique), et l'on n'engage pas la métaphysique. **Réponse de l'auteur** : la fécondité ne dit rien de ce que le programme ne sait pas voir. Cette réponse est juste, mais elle ne suffit pas à la conclusion : qu'une méthode ait des angles morts ne montre pas que l'objet qu'elle manque soit réel d'une manière que la méthode exclut. Le raisonnement n'établit que ceci : *il ne faut pas confondre la fécondité d'un programme avec la vérité de ses postulats*.",
        },
        {
          b: "argument",
          premisses: ["p → q", "q"],
          conclusion: "p",
          legende: "Schéma fautif : si les postulats sont vrais (p), le programme est fécond (q) ; il est fécond (q) ; donc ses postulats sont vrais (p). C'est l'affirmation du conséquent ; voir le chapitre « Arguments valides et sophismes formels » (logique « Logique propositionnelle »). Le défenseur du programme n'a pas le droit de conclure ainsi, et l'auteur a raison de le noter.",
        },
        {
          b: "rem",
          titre: "Naturalisme méthodologique et naturalisme métaphysique",
          t: "Pour la réflexion apologétique, une distinction aide à ne pas se tromper de cible. Le **naturalisme méthodologique** consiste à chercher, dans la recherche, des causes naturelles : c'est une règle de travail, que le croyant peut adopter sans abandonner sa foi (le kalām lui-même étudie les régularités créées, la ʿāda, sans leur prêter de nécessité propre). Le **naturalisme métaphysique** affirme en outre qu'il n'existe rien d'autre : c'est une thèse sur l'être, que la méthode seule n'établit pas. L'argument de Vion-Dury vise le passage silencieux de l'une à l'autre. Ce qu'il ne prouve pas, c'est que la seconde soit fausse ; il montre que la science ne la démontre pas.",
        },
        { b: "h", t: "« Faut-il avoir peur des sciences cognitives ? »" },
        {
          b: "p",
          t: "La question est celle que pose Jean-Michel Maldamé (2002), qui répond plutôt par la négative. Vion-Dury la reprend sous forme d'un **dilemme** : ou bien les sciences cognitives méritent le nom de sciences (attestation expérimentale, déduction théorique) et ne sont pas plus redoutables que la thermodynamique ou la botanique ; ou bien leur formulation recèle un enjeu (éthique des applications médicales, programme philosophique sous-jacent, ou les deux). Il choisit d'examiner le second terme, celui du programme philosophique. Le dilemme est mal fermé si l'on lit « ou bien… ou bien » comme exclusif : une science authentique peut très bien reposer sur des présupposés philosophiques à examiner. C'est la bonne lecture, et la conclusion du chapitre (section 9) revient sur la réponse de l'auteur.",
        },
        {
          b: "histoire",
          titre: "D'où vient le cognitivisme ? Behaviorisme, puis révolution cognitive",
          t: "Le cognitivisme naît d'une révision du **béhaviorisme** (Watson, puis Skinner), qui n'admettait que le comportement observable. Le compte rendu de *Verbal Behavior* de Skinner par Noam Chomsky (*Language*, 1959) en est l'épisode emblématique : il soutient que la capacité d'un enfant à produire et comprendre des phrases nouvelles ne s'explique pas par des associations stimulus-réponse. Le décor général (psychologie cognitive, révolution cognitive des années 1950-1960) est présenté dans « Qu'est-ce que la philosophie de l'esprit ? » ; la suite, dans « Histoire et disciplines des sciences cognitives ».",
        },
        {
          b: "rem",
          titre: "Le mot « paradigme »",
          t: "Vion-Dury parle de *paradigme* (cognitiviste, informationnel, connexionniste) au sens de Thomas Kuhn (*La structure des révolutions scientifiques*, 1962) : un cadre de problèmes, de méthodes et de solutions-types partagés par une communauté. Le sens exact, le rôle de la crise et le problème de l'incommensurabilité sont dans le chapitre « Paradigmes, incommensurabilité et choix des théories » (domaine « Philosophie des sciences »). Retiens ici que parler de « paradigme » est déjà une thèse : celle qu'un cadre théorique, et pas seulement des données, oriente la recherche.",
        },
        {
          b: "retenir",
          t: [
            "Neurosciences cognitives : étude des processus cognitifs par les méthodes empiriques des neurosciences ; elles prolongent la psychologie cognitive vers le niveau cérébral.",
            "« Traitement » désigne tantôt une chaîne causale entre objets matériels (neurosciences), tantôt un calcul sur symboles (sciences cognitives) : ne pas confondre.",
            "Vion-Dury : les neurosciences reposent sur deux postulats, le physicalisme et le cognitivisme, qui orientent la recherche ; la fécondité d'un programme ne prouve pas la vérité de ses postulats.",
            "Distinguer naturalisme méthodologique (règle de recherche) et naturalisme métaphysique (thèse sur l'être).",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "information",
      titre: "Le concept d'information",
      blocs: [
        {
          b: "p",
          t: "Le **paradigme informationnel** place l'information au centre de la cognition : percevoir, c'est recevoir de l'information ; se souvenir, c'est la stocker et la retrouver ; penser, c'est la traiter. Il est si répandu dans les laboratoires qu'on oublie qu'il repose sur un mot dont le sens a beaucoup changé. Cette section en fait l'histoire et en montre l'ambiguïté.",
        },
        { b: "h", t: "Du latin à Shannon" },
        {
          b: "def",
          titre: "information",
          t: [
            "Le mot vient du latin *informare* : donner forme, façonner, et, au figuré, former dans l'esprit. Dans le vocabulaire scolastique, informer, c'est imprimer une forme à une matière (voir l'hylémorphisme dans « Âme, corps et dualisme »). Le sens courant, « faire connaître quelque chose à quelqu'un », s'installe ensuite ; les sens quantitatifs, mathématiques et physiques, datent d'après 1950.",
            "Le tournant est la **théorie mathématique de la communication** de Claude Shannon (« A Mathematical Theory of Communication », *Bell System Technical Journal*, 1948), qui définit la **quantité d'information** produite par une source de messages. Son unité est le **bit** (contraction de *binary digit*). Une source qui émet l'un de deux messages également probables produit un bit ; une source qui émet l'un de huit messages également probables en produit trois, puisque 8 = 2³. L'information est d'autant plus grande que le message est improbable.",
          ],
        },
        {
          b: "piege",
          titre: "Shannon mesure la quantité, non le sens",
          t: "La théorie de Shannon calcule combien de bits il faut pour transmettre un message ; elle ne dit rien de ce que le message signifie. Une suite de lettres tirées au hasard et un vers de Hugo de même longueur peuvent exiger autant de bits. L'**information sémantique**, celle qui a un contenu vrai ou faux, est une autre notion (Bar-Hillel et Carnap, début des années 1950, puis Dretske, *Knowledge and the Flow of Information*, 1981, dont il est question dans « Intentionnalité, croyance et contenu mental »). Le chapitre « Cognitivisme, calcul et langage de la pensée » insiste déjà sur cette distinction ; on s'attache ici à ses conséquences pour la science du cerveau.",
        },
        { b: "h", t: "Cybernétique, négentropie et « nouvelle cosmologie »" },
        {
          b: "p",
          t: "La **cybernétique** est la discipline fondée par Norbert Wiener (*Cybernetics, or Control and Communication in the Animal and the Machine*, 1948) autour de la communication et du contrôle chez les machines et les êtres vivants, au moyen de la rétroaction. Sa naissance, les conférences Macy (1946-1953) et son rôle dans les sciences cognitives sont racontés dans « Histoire et disciplines des sciences cognitives » : on n'y revient pas. Ce qui compte ici, c'est ce qu'elle a fait au *concept* d'information : elle en a fait une grandeur fondamentale du monde, à côté de la matière et de l'énergie. Mathieu Triclot (*Le moment cybernétique*, thèse de 2007, publiée en 2008) parle d'une « nouvelle cosmologie » : penser le monde, les organismes et les machines en termes d'information.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Wiener : ni matière ni énergie", t: "Wiener écrit que l'information est de l'information, et non de la matière ni de l'énergie (*Cybernetics*, 1948). Dans *The Human Use of Human Beings* (1950, traduit sous le titre *Cybernétique et société*), il décrit l'organisme comme une forme provisoire qui se perpétue, et non comme une quantité de matière qui demeure : un tourbillon dans un fleuve." },
            { titre: "Brillouin : information et négentropie", t: "Léon Brillouin (années 1950, *Science and Information Theory*, 1956) rapproche l'information de l'entropie négative, ou **négentropie** : si l'entropie mesure le désordre d'un ensemble de particules, l'information mesure un degré d'organisation. L'idée prolonge celle de Schrödinger (*Qu'est-ce que la vie ?*, 1944) selon laquelle le vivant se nourrit d'ordre. L'information devient alors une grandeur physique, et non plus seulement mathématique." },
            { titre: "Le vivant comme message", t: "Si l'information s'oppose à l'entropie, alors un organisme est une forme qui résiste à la dégradation au prix d'une dépense d'énergie qu'il renouvelle par son métabolisme. L'homéostasie stabilise ces formes jusqu'à la mort. C'est un aspect de la vision cybernétique du vivant." },
          ],
        },
        {
          b: "histoire",
          titre: "La seconde cybernétique",
          t: "Dans les années 1960-1970, des cybernéticiens (Heinz von Foerster, *Observing Systems*, 1981) tournent le regard vers l'observateur lui-même : c'est la **cybernétique de second ordre**, ou cybernétique des systèmes observants. Ross Ashby (*Design for a Brain*, 1952) avait déjà étudié l'adaptation par auto-organisation (son « homéostat »). Humberto Maturana et Francisco Varela y ajoutent l'**autopoïèse** (1972-1980) : un être vivant est un système qui produit lui-même les composants qui le produisent. Cette lignée mène droit à l'énaction de Varela (voir « Conscience, qualia et phénoménologie ») : elle inverse la cybernétique première, qui mettait l'information *dans* le signal, en faisant de l'information ce qu'un système vivant *fait* de ce qui l'affecte.",
        },
        { b: "h", t: "Un concept à double face" },
        {
          b: "p",
          t: "Vion-Dury relève un paradoxe : le concept d'information paraît à la fois comme **l'aboutissement du réductionnisme** et comme une **dimension immatérielle de l'univers**. Voici l'argument, avec son objection.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "En faisant de la pensée un calcul, on réduit le sens à une manipulation de signes ; en faisant des êtres vivants des systèmes de traitement d'information, on prolonge le geste mécaniste des automates de Vaucanson (matérialisme mécaniste).",
            "Mais l'information n'est ni de la matière ni de l'énergie : elle est immatérielle (Wiener).",
            "Donc le paradigme informationnel est ambigu : il sert le matérialisme tout en réintroduisant une dimension non matérielle.",
          ],
        },
        {
          b: "p",
          t: "**Objection** : l'information est toujours portée par un support physique ; son « immatérialité » est celle d'une abstraction, comme celle d'un nombre, et non celle d'une substance. Un courant, une page, une configuration de neurones la portent ; sans eux, pas de message. Cette objection est forte. Elle ne dissout pourtant pas le paradoxe : elle le déplace. Si l'information est une abstraction, alors expliquer la cognition par de l'information revient à l'expliquer par des *structures abstraites réalisées* dans la matière, ce qui est précisément la thèse fonctionnaliste (« Identité, fonctionnalisme et causalité mentale ») et ce qui n'est pas du matérialisme réductionniste au sens strict.",
        },
        {
          b: "rem",
          titre: "Ce que cela prouve, et ce que cela ne prouve pas, pour l'apologétique",
          t: "On serait tenté d'y lire une preuve de l'âme : l'immatériel existe, puisque l'information est immatérielle. Ce serait une erreur de catégorie. Un théologien du kalām rangerait la configuration d'un signal parmi les **accidents** (aʿrāḍ), qui n'existent que dans un substrat (maḥall) ; c'est exactement la lecture « abstraction portée par un support ». Rien n'en suit sur l'existence d'une âme subsistante (pour la position de Rāzī, voir « Âme et volonté dans la tradition islamique »). L'argument vaut contre ceux qui disent que la science a réduit le sens à du matériel ; il ne vaut pas comme preuve positive.",
        },
        { b: "h", t: "Logicisme du langage et physicalisme : un lien de famille" },
        {
          b: "p",
          t: "L'article voit un rapport de parenté entre l'analyse logique du langage et la réduction physicaliste. Si penser, c'est manipuler des signes, la pensée devient un événement observable : on peut la décrire de l'extérieur, comme on décrit les états d'un dispositif. Le *Tractatus logico-philosophicus* de Wittgenstein (1921, traduit en anglais en 1922) en est le texte de référence : la pensée y est une image logique des faits, et l'analyse du langage met au jour la forme logique cachée sous la grammaire de surface. Elle « expulse » les pensées de l'esprit comme domaine privé. Cet aspect rejoint l'antipsychologisme de Frege : les pensées ne sont pas des états mentaux privés (voir « Qu'est-ce que la philosophie de l'esprit ? », section sur le divorce Frege-Husserl).",
        },
        {
          b: "rem",
          titre: "Une parenté n'est pas une identité",
          t: "Le lien est de famille, non de conséquence logique. On peut être logiciste sur le langage et dualiste sur l'esprit (le Frege de la pensée comme entité abstraite l'était à sa manière), et physicaliste sans théorie logique du langage. Ce que montre l'article, c'est une convergence de mouvements au XXe siècle, qui a rendu plus naturelle l'idée d'un esprit calculant.",
        },
        { b: "h", t: "Le vocabulaire informationnel dans les laboratoires" },
        {
          b: "p",
          t: "Le cerveau est aujourd'hui décrit, sans plus de nuances, comme un système de traitement d'information proche des machines de télécommunication ou des dispositifs d'analyse de signaux sonar et radar. L'évolution du langage est nette : l'expression « message nerveux » (Edgar Adrian et Yngve Zotterman montrent en 1926 que la fréquence des influx code l'intensité d'un stimulus) a pris un sens de plus en plus informationnel dans les manuels de neurophysiologie. Deux paradigmes s'y mélangent : le **paradigme mécaniste**, ouvert par Descartes avec l'image de la montre (voir « Âme, corps et dualisme »), et le **paradigme informationnel**.",
        },
        {
          b: "p",
          t: "Vion-Dury reproche à cet usage d'être **restrictif**. On pourrait lui donner un sens fort, celui d'**in-formation** : la modification d'une forme, au sens gestaltiste, c'est-à-dire la transformation globale de vastes configurations d'activité. Cette lecture est plus proche du connexionnisme que du calcul sur symboles. Gregory Bateson l'avait résumée : l'information est une différence qui fait une différence pour quelqu'un (*Steps to an Ecology of Mind*, 1972) ; Gilbert Simondon (*L'individuation à la lumière des notions de forme et d'information*, 1964 pour la première partie) en fait le moment où une forme se constitue. Le cognitivisme, lui, ne retient que deux sortes de signes, les signaux et les symboles, et réduit les premiers à des événements physiques (ce que Rastier lui reproche).",
        },
        {
          b: "ex",
          titre: "La mémoire d'ordinateur et la mémoire d'expert",
          t: "Le modèle standard distingue une mémoire de travail et une mémoire à long terme, copiées sur l'accès à des données stockées dans un ordinateur : se souvenir, c'est extraire une information indexée. Les travaux sur les experts (par exemple aux échecs) suggèrent plutôt l'activation simultanée de configurations de réseaux. Le premier modèle est celui d'un disque dur ; le second est celui d'une forme qui se reconstitue. Le chapitre « Attention, mémoire, apprentissage et états de conscience » détaille les modèles de mémoire.",
        },
        {
          b: "retenir",
          t: [
            "Information : de *informare* (donner forme) à la quantité de Shannon (1948), mesurée en bits ; elle ne dit rien du sens.",
            "Wiener et la cybernétique font de l'information une grandeur à côté de la matière et de l'énergie ; Brillouin la rapproche de la négentropie ; la seconde cybernétique (von Foerster, Maturana et Varela) mène à l'autopoïèse et à l'énaction.",
            "Paradoxe de l'information : aboutissement du réductionnisme et dimension immatérielle ; l'objection de l'abstraction portée par un support déplace le paradoxe plus qu'elle ne le dissout.",
            "Le logicisme du langage et le physicalisme sont parents, non équivalents.",
            "Sens fort : l'information comme in-formation, modification de forme, plus proche du connexionnisme que du calcul sur symboles.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "cerveau-ordinateur",
      titre: "Cerveau-ordinateur : neurones, réseaux et implémentation",
      blocs: [
        { b: "h", t: "Le cerveau en bref" },
        {
          b: "p",
          t: "Avant de dire si le cerveau est un ordinateur, il faut savoir ce qu'il est. Voici les repères qu'il faut avoir en tête, avec leurs ordres de grandeur (ceux de la littérature récente, qui corrige des chiffres longtemps répétés).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Poids et coût", t: "Environ 1,3 kg, soit 2 % du poids du corps ; il consomme de l'ordre de 20 % de l'énergie au repos (et de l'oxygène), reçoit environ 15 % du débit cardiaque et brûle environ 25 % du glucose. Un organe petit et très cher." },
            { titre: "Nombre de cellules", t: "Environ 86 milliards de neurones, et un nombre de cellules gliales du même ordre (le rapport glie/neurones est proche de 1, et non de 10 comme on l'a longtemps écrit). Pendant la gestation, au pic du développement, il se forme plusieurs centaines de milliers de neurones par minute ; chez l'adulte, la production de nouveaux neurones est très limitée et discutée." },
            { titre: "Le neurone", t: "Les **dendrites** reçoivent et intègrent les signaux ; l'**axone** conduit l'influx ; la **synapse** est la jonction avec la cellule suivante (le mot est de Sherrington, 1897), où des messagers chimiques, les **neurotransmetteurs** (dopamine, sérotonine…), traversent la fente. Le neurone comme unité séparée est la doctrine de Ramón y Cajal (Prix Nobel 1906, partagé avec Golgi)." },
            { titre: "Influx et myéline", t: "L'axone conduit un **potentiel d'action**, un influx électrochimique (modélisé par Hodgkin et Huxley, 1952). On ne dit pas qu'il circule « sous forme électronique » : il s'agit du déplacement d'ions à travers la membrane, non d'un courant d'électrons dans un fil. La **myéline**, gaine isolante produite par des cellules gliales (oligodendrocytes dans le cerveau), accélère la conduction." },
            { titre: "Connectivité", t: "Un neurone pyramidal du cortex reçoit de l'ordre de 10 000 synapses (10⁴). Ce qui fait l'efficacité du système n'est pas le nombre de neurones seul, mais la **connectivité** : qui est relié à qui, avec quel poids. La thèse est proche de celle du connexionnisme (chapitre « Cognitivisme, calcul et langage de la pensée »)." },
          ],
        },
        { b: "h", t: "Apprendre, c'est se transformer" },
        {
          b: "p",
          t: "L'apprentissage laisse des traces anatomiques et fonctionnelles, et l'on en distingue trois : les **dendrites** se ramifient, les **axones** se myélinisent, et les **synapses** se renforcent ou se multiplient. Ces transformations se regroupent sous le nom de **plasticité** : la capacité du cerveau à se remodeler selon l'expérience. Donald Hebb (*The Organization of Behavior*, 1949) en a posé le principe : quand deux neurones sont actifs ensemble, leur connexion se renforce (règle présentée dans le chapitre « Cognitivisme, calcul et langage de la pensée ») ; la **potentialisation à long terme**, découverte par Terje Lømo et Timothy Bliss en 1973 dans l'hippocampe du lapin, en est le support cellulaire. Elle s'accompagne de l'élagage des synapses inutilisées pendant le développement.",
        },
        {
          b: "p",
          t: "Pour Debono (2006), cité par l'article, la plasticité est une propriété inductrice et structurante qui rend compte de l'évolution des systèmes particuliers, et qui permet de dépasser des dualités comme l'inné et l'acquis : il y voit un paradigme au sens de Kuhn. Cette lecture est ambitieuse ; retiens surtout que la plasticité et la neuromodulation (le réglage des circuits par des substances qui n'agissent pas comme un simple signal) obligent à penser le cerveau comme un système qui se transforme en fonctionnant, ce qui est mal rendu par l'image d'une machine dont le programme est fixé d'avance.",
        },
        {
          b: "ex",
          titre: "Le cerveau lecteur (Dehaene)",
          t: "Lire est une invention culturelle trop récente pour avoir été sélectionnée. Stanislas Dehaene (*Les neurones de la lecture*, 2007) montre que la lecture **recycle** des circuits préexistants : une région de la face inférieure du lobe temporal gauche, la **région de la forme visuelle des mots** (la « boîte aux lettres » du cerveau), devient spécialisée dans les mots écrits et se connecte aux régions du langage parlé, dont le planum temporale, impliqué dans le traitement des sons de la parole. Lire, c'est donc *relier* une aire visuelle et des aires auditives du langage. L'exemple montre à la fois la localisation (une région se spécialise) et la plasticité (elle le fait par apprentissage).",
        },
        { b: "h", t: "Implémenter un modèle dans un cerveau" },
        {
          b: "def",
          titre: "implémentation, intelligence artificielle, neurocalcul",
          t: [
            "**Implémenter**, c'est réaliser un modèle abstrait dans un substrat matériel. Pour un modèle de cognition, la question devient : comment un cerveau réalise-t-il le calcul que le modèle décrit ?",
            "Selon Andler, on appelle **intelligence artificielle** la modélisation des *fonctions* cognitives, et **neurocalcul** la modélisation des *structures* (le cerveau et ses réseaux). La première demande ce que le système fait, le second de quoi il est fait.",
          ],
        },
        {
          b: "p",
          t: "Dans les sciences cognitives, deux grandes étapes se sont succédé (chapitre « Cognitivisme, calcul et langage de la pensée » pour leur exposé) : le paradigme **computationnel-représentationnel** (C-R, le cognitivisme classique) puis le paradigme **connexionniste-émergent** (C-E). Vion-Dury note que la majorité des chercheurs rejette désormais le C-R pour le C-E, jugé bien plus compatible avec ce qu'on sait du fonctionnement neuronal : le caractère dynamique et parfois chaotique des réseaux de neurones est intégré à la conception des expériences, et l'histologie cérébrale, qui détaille les afférences et les efférences des structures, va dans le sens du connexionnisme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le connexionnisme comme rival", t: "Smolensky (1988) : les descriptions symboliques n'en sont qu'une approximation grossière d'un niveau plus fin, celui des unités sub-symboliques. Le cognitivisme classique est faux, ou tout au plus approché." },
            { titre: "Le connexionnisme comme implémentation", t: "Fodor et Pylyshyn (1988) : le connexionnisme n'est qu'une théorie de la manière dont une architecture cognitiviste est réalisée, dans des cerveaux réels ou dans une neurologie abstraite. L'argument de la systématicité et la riposte de Smolensky sont exposés dans « Cognitivisme, calcul et langage de la pensée » ; on n'y revient pas. Retiens l'enjeu pour le neurobiologiste : si cette thèse est vraie, trouver les réseaux du cerveau, c'est trouver l'implémentation d'un cognitivisme, et la neuropsychologie a raison de chercher des correspondances entre réseaux formels et structures anatomiques." },
          ],
        },
        {
          b: "piege",
          titre: "Une coquille de date dans la source",
          t: "L'article date de 2003 le texte de Fodor et Pylyshyn sur le connexionnisme comme théorie d'implémentation. L'article de ces deux auteurs, « Connectionism and Cognitive Architecture: A Critical Analysis », est paru dans *Cognition* en 1988. 2003 est l'année de la traduction française de *L'esprit, ça ne marche pas comme ça* de Fodor (original : *The Mind Doesn't Work That Way*, 2000).",
        },
        { b: "h", t: "Quelle est l'unité de calcul ?" },
        {
          b: "p",
          t: "Les « unités » des modèles connexionnistes ne sont pas forcément des neurones. Une unité formelle peut correspondre à un potentiel d'action, à un taux de décharge (nombre d'influx par seconde, le codage de fréquence d'Adrian), à l'activité de plusieurs neurones, voire à des ensembles de neurones et de cellules gliales (les astrocytes participent à la modulation des synapses). Même la question de savoir si l'information est portée par le *taux* de décharge ou par le *moment précis* des influx (codage temporel) est ouverte. Ce qui identifie les modèles au cortex n'est donc pas une correspondance terme à terme, mais des traits communs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que le cortex et les réseaux formels ont en commun", t: "(a) Des états définis par des variables continues ; (b) qui changent continuellement ; (c) un savoir qui réside dans les paramètres des interactions entre unités ; (d) un très grand nombre de variables d'état ; (e) une grande complexité des interactions." },
            { titre: "Ce qui sépare le cortex des réseaux formels (d'après Smolensky)", t: "(a) Les neurones sont situés dans l'espace, avec des connexions denses et inhomogènes, proches ou lointaines ; (b) les synapses sont placées de façon inégale sur le neurone, ce qui change fortement les signaux ; (c) les projections entre aires distantes sont complexes ; (d) elles passent par des signaux discrets ; (e) un neurone pyramidal intègre de l'ordre de 10⁴ synapses ; (f) une même synapse porte plusieurs sortes de signaux (neuromédiateurs, facteurs de croissance…)." },
            { titre: "Le réseau formel standard", t: "Des unités homogènes, des connexions uniformes, un seul type de signal. C'est un modèle, pas une reproduction." },
          ],
        },
        {
          b: "p",
          t: "Francis Crick (« The recent excitement about neural networks », *Nature*, 1989) avait déjà souligné que l'algorithme d'apprentissage le plus utilisé (la rétropropagation du gradient) n'a pas d'équivalent connu dans le cerveau. Le cerveau est aussi lent : un neurone met de l'ordre de la milliseconde à répondre, si bien que des tâches de reconnaissance accomplies en une fraction de seconde ne laissent place qu'à une centaine d'étapes de calcul successives (Jerome Feldman et Dana Ballard, 1982) : le parallélisme y est massif, et c'est une raison de préférer le C-E.",
        },
        { b: "h", t: "Von Neumann et le caractère digital ou analogique du système nerveux" },
        {
          b: "p",
          t: "John von Neumann, dans *L'ordinateur et le cerveau* (*The Computer and the Brain*, publié après sa mort, en 1958), s'est demandé si le système nerveux est numérique ou analogique. Sa réponse : il est **mixte**. L'influx nerveux obéit à une loi du tout-ou-rien (c'est le côté digital), mais les grandeurs qui comptent (fréquence des influx, sommation des signaux, concentrations chimiques) varient de manière continue (le côté analogique). Il notait aussi la faible précision des composants du cerveau et leur parallélisme, bien différents de la précision et de la séquentialité des machines à programme enregistré dont il avait inspiré l'architecture. L'ordinateur séquentiel de von Neumann n'est donc pas, d'emblée, un bon modèle du cerveau (voir « Histoire et disciplines des sciences cognitives », section sur les facteurs d'essor). Dans le même registre, le manuel *Wet Mind: The New Cognitive Neuroscience* (Stephen Kosslyn et Olivier Koenig, 1992) rappelle par son titre l'opposition entre l'esprit « sec » du calcul abstrait et l'esprit « humide » du cerveau ; les travaux de Kosslyn sur l'imagerie mentale sont discutés dans « Intentionnalité, croyance et contenu mental ».",
        },
        { b: "h", t: "Associationnisme, atomisme et James" },
        {
          b: "p",
          t: "Vion-Dury voit dans le localisme et la modularité une attitude épistémologique qui réunit l'**atomisme** (Démocrite : tout est composé de parties simples) et l'**associationnisme**.",
        },
        {
          b: "def",
          titre: "associationnisme",
          t: "L'**associationnisme** est la doctrine selon laquelle les idées complexes sont des assemblages d'idées simples, liées par des lois d'association. Locke consacre un chapitre aux associations d'idées (ajouté à la quatrième édition de l'*Essai*, 1700) ; Hume en fait l'équivalent mental de l'attraction (ressemblance, contiguïté, causalité, *Traité de la nature humaine*, 1739-1740) ; David Hartley (*Observations on Man*, 1749) les met en rapport avec des vibrations du cerveau.",
        },
        {
          b: "p",
          t: "William James (*The Principles of Psychology*, 1890) en a fait la critique : composer les états supérieurs de la conscience à partir d'« idées simples » (ce qu'il appelle la théorie de la « poussière mentale », chap. VI) est une illusion, car ce qui est donné d'abord, ce sont des états concrets et globaux, et la conscience est un flux (chap. IX). La critique atteint la méthode cartésienne de division des difficultés, appliquée à l'esprit : elle est exposée dans « Cognitivisme, calcul et langage de la pensée » (section sur la modularité), et je ne la refais pas. Ce qui s'ajoute ici, c'est la forme que cette querelle prend au XXe siècle.",
        },
        {
          b: "p",
          t: "Le reproche de Fodor au connexionnisme en est la reprise : celui-ci serait la **forme dégénérée de l'empirisme associationniste**, puisque l'association y reste la relation causale de base entre états mentaux, alors que les pensées ont, selon lui, une structure et des constituants (*L'esprit, ça ne marche pas comme ça*, 2000, trad. fr. 2003). C'est l'argument de la systématicité vu sous l'angle de l'histoire des idées. Le lien avec Hebb est ironique : la règle de Hebb, principe de plasticité cher aux neurobiologistes, est une règle d'association (ce qui s'active ensemble se connecte), même si Hebb parlait d'assemblées de cellules et non d'idées. Pour Fodor, cela suffit à montrer que la neurobiologie des associations n'explique pas la pensée structurée ; pour ses adversaires, cela montre que des associations suffisamment riches, organisées en réseaux, font bien plus qu'associer.",
        },
        {
          b: "rem",
          titre: "Un rapprochement avec la mérologie",
          t: "L'opposition entre une explication par parties simples (atomisme) et une explication par le tout (holisme) est une opposition de mérologie, la théorie de la partie et du tout, étudiée dans le domaine « Métaphysique » (chapitre « Identité, individuation, universaux, parties et touts »). Elle revient avec le bootstrap de la section 6.",
        },
        {
          b: "retenir",
          t: [
            "Le cerveau : environ 86 milliards de neurones, 2 % du poids pour de l'ordre de 20 % de l'énergie ; l'influx est un potentiel d'action, non un courant d'électrons ; l'efficacité tient à la connectivité.",
            "Apprendre : dendrites ramifiées, axones myélinisés, synapses renforcées (plasticité, règle de Hebb, potentialisation à long terme).",
            "Implémentation : l'IA modélise les fonctions, le neurocalcul les structures ; le connexionnisme est lu comme rival (Smolensky) ou comme implémentation (Fodor et Pylyshyn, 1988).",
            "Les unités des modèles ne sont pas forcément des neurones ; le cortex diffère des réseaux formels (géométrie, synapses, signaux multiples).",
            "Le système nerveux est mixte, digital et analogique (von Neumann, 1958).",
            "L'associationnisme (Locke, Hume, Hartley) est critiqué par James ; Fodor en accuse le connexionnisme.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "localisme-correlats",
      titre: "Neurologisme, localisme et corrélats neuronaux",
      blocs: [
        {
          b: "def",
          titre: "neurologisme",
          t: "Le **neurologisme** est la thèse selon laquelle les états mentaux se réalisent dans des structures cérébrales précises : chaque état mental correspond à un état cérébral, et l'on peut espérer le localiser. C'est le point de vue majoritaire chez les neuroscientifiques, et il fonde la **neuropsychologie**, qui cherche des correspondances entre des fonctions cognitives et des régions du cerveau. À ne pas confondre avec la théorie de l'identité (« Identité, fonctionnalisme et causalité mentale »), qui est une thèse sur la nature de l'esprit : le neurologisme est un programme de recherche.",
        },
        {
          b: "def",
          titre: "modularité et localisme : deux hypothèses distinctes",
          t: [
            "La **modularité** (voir « Cognitivisme, calcul et langage de la pensée ») affirme que l'esprit est composé de systèmes spécialisés. Le **localisme** affirme que les fonctions cérébrales sont localisées dans des endroits précis du cerveau.",
            "On peut être modulariste sans être localiste (des modules fonctionnels répartis sur plusieurs régions), et localiste sans être modulariste (des régions spécialisées sans module au sens de Fodor). La neuropsychologie classique fait une double hypothèse : modulariste *et* localiste.",
          ],
        },
        { b: "h", t: "Un vieux débat : Gall, Flourens, Broca, Lashley, Goldstein" },
        {
          b: "cartes",
          items: [
            { titre: "Gall et la phrénologie", t: "Franz Joseph Gall (1758-1828) soutient que les facultés de l'esprit (plus d'une vingtaine) siègent dans des organes distincts du cerveau, dont le développement se lit sur le crâne. L'idée d'un cerveau fait d'organes spécialisés est restée ; la lecture des bosses a été abandonnée." },
            { titre: "Flourens et le cerveau global", t: "Pierre Flourens (1794-1867) pratique des ablations chez le pigeon et le lapin et conclut que le cerveau agit comme un tout pour les fonctions supérieures (*Examen de la phrénologie*, 1842). Il distingue des centres vitaux, localisés (le bulbe), et des fonctions intellectuelles, non localisées." },
            { titre: "Broca, Wernicke : le retour du local", t: "En 1861 Paul Broca rattache la perte de la parole articulée à une lésion de la partie postérieure du lobe frontal gauche ; Carl Wernicke décrit en 1874 un trouble de la compréhension lié à une autre région. La localisation revient, par la clinique." },
            { titre: "Lashley : action de masse", t: "Karl Lashley (1929, puis 1950 avec « In Search of the Engram ») ne trouve pas de siège précis de la trace mnésique chez le rat : l'ampleur de la lésion compte plus que sa localisation (« action de masse » et équipotentialité). Ses conclusions ont depuis été fortement nuancées." },
            { titre: "Goldstein : l'organisme comme tout", t: "Kurt Goldstein (*Der Aufbau des Organismus*, 1934 ; trad. fr. *La structure de l'organisme*, Gallimard) tire de l'étude des soldats cérébro-lésés de la Première Guerre mondiale une conception holiste : le trouble affecte la manière dont l'organisme tout entier s'adapte, et le patient *compense* (il réorganise son comportement pour éviter les « réactions de catastrophe », crises d'angoisse devant les tâches qui le dépassent). Merleau-Ponty s'en servira dans *Phénoménologie de la perception* (1945)." },
          ],
        },
        {
          b: "p",
          t: "Pour Vion-Dury, ce débat entre localisation et globalité est le problème principal : *à quel niveau, local ou global, se déroulent les processus mentaux ?* Il est ancien en neurophysiologie et n'a rien perdu de son acuité. La conception localiste (atomiste, associationniste) prévaut, mais elle soulève de plus en plus de critiques.",
        },
        { b: "h", t: "L'imagerie fonctionnelle et ses limites" },
        {
          b: "p",
          t: "Il n'existe presque plus de programme de neurosciences cognitives sans imagerie fonctionnelle (caméra à positons, imagerie par résonance magnétique fonctionnelle, qui mesure un signal lié à l'oxygénation du sang, le signal BOLD). Le postulat localiste y est de fait majoritaire : la puissance apparente de démonstration de l'image fait que le cerveau paraît fait de petits modules qu'on « allume » par le protocole adéquat. William Uttal (*The New Phrenology*, 2001) parle d'une **nouvelle phrénologie** : le même geste que Gall, avec des instruments plus puissants. Vion-Dury en retient six critiques.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Retour de Fodor.** La critique de Fodor (2000) contre la modularité massive de l'esprit devrait s'appliquer au transfert de la modularité à l'organe : si elle n'a pas de sens théorique, elle n'a pas de raison d'en avoir un empirique. De fait, des tâches complexes (écologiques) activent de vastes zones.",
            "**Seuil de détection.** L'imagerie ne voit que les sommets des montagnes, et conclut à tort que les plaines n'existent pas : une zone peu activée n'est pas une zone inactive. Elle ne détecte pas non plus les processus inhibiteurs, et le lien entre débit sanguin et activité neuronale est indirect, surtout dans son déroulement dans le temps.",
            "**Cortex multimodal.** Les cortex dits sensoriels sont en réalité multisensoriels (Ghazanfar et Schroeder, 2006) : un « module visuel » indépendant de l'audition ou de l'action est une idéalisation.",
            "**Réseaux à grande échelle.** Les méta-analyses sur le langage montrent plutôt des réseaux étendus qu'une organisation modulaire.",
            "**Contradiction interne.** Un localisme précis cadre mal avec le connexionnisme des réseaux massivement parallèles et diffus que la plupart des chercheurs disent adopter.",
            "**Inférence des déficits.** Remonter des déficits d'un patient à la structure psychologique normale (méthode anatomo-clinique) n'est valide que sous l'hypothèse de la modularité ; et présenter un trouble seulement comme déficit, sans les compensations, fausse la compréhension (Goldstein).",
          ],
        },
        {
          b: "piege",
          titre: "L'inférence inverse",
          t: "Voir une région active pendant une tâche ne dit pas que la région *sert à* cette tâche : la même région est active dans beaucoup de tâches différentes. Conclure de l'activation d'une aire à la présence d'un processus cognitif précis est l'**inférence inverse**, dont Russell Poldrack a montré en 2006 les limites (« Can cognitive processes be inferred from neuroimaging data? », *Trends in Cognitive Sciences*). C'est un cas d'affirmation du conséquent : si le processus P recrute l'aire A, alors A est active ; A est active ; donc P. L'inférence n'est valable que si A n'est recrutée que par P, ce qu'il faut établir.",
        },
        {
          b: "def",
          titre: "double dissociation",
          t: "Si un patient a perdu la capacité A en gardant B, et un autre l'inverse, on parle de **double dissociation** (Hans-Lukas Teuber, 1955). Elle est considérée comme la meilleure indication que deux fonctions reposent sur des systèmes séparables. Elle suppose pourtant l'hypothèse de modularité : si l'esprit n'est pas modulaire, la méthode des dissociations ne prouve pas ce qu'on lui demande (Barberousse et collègues, 2000). La neuropsychologie des « boîtes et flèches » (Tim Shallice, *From Neuropsychology to Mental Structure*, 1988) repose sur cette méthode.",
        },
        {
          b: "ex",
          titre: "Les composants de l'esprit sont-ils comme la Grande Ourse ?",
          t: "Uttal note qu'il n'y a jamais eu d'accord sur ce que sont les *composants* de l'activité mentale (attention, mémoire de travail, « langage », « émotion »…) ; de nouveaux composants s'ajoutent quand une nouvelle méthode ou une nouvelle théorie paraît, plus que sous la poussée de découvertes. Il en conclut qu'on pense « avec des composants et des facultés » sans répondre à la question de leur existence dans un corps. Vion-Dury en tire une image : la Grande Ourse est une chose que nul ne nie voir dans le ciel, mais ce n'est pas une chose du ciel, c'est un découpage conventionnel qui relie des étoiles sans rapport entre elles. Les composants mentaux seraient du même ordre : peut-être des artefacts de notre besoin de séparer pour comprendre. La thèse vaut surtout pour les fonctions de haut niveau ; pour les fonctions sensorielles et motrices, l'ancrage dans le monde physique rend l'inférence plus sûre (Uttal l'admet, et Fodor aussi).",
        },
        { b: "h", t: "Les corrélats neuronaux de la conscience" },
        {
          b: "def",
          titre: "corrélat neuronal de la conscience",
          t: [
            "Un **corrélat neuronal de la conscience** est un état ou processus cérébral qui accompagne régulièrement une expérience consciente. Francis Crick et Christof Koch (« Towards a Neurobiological Theory of Consciousness », 1990 ; *The Astonishing Hypothesis*, Crick, 1994) en font un programme : trouver les neurones dont l'activité est suffisante pour qu'une expérience ait lieu. Ils s'intéressent aux **oscillations rapides** de l'ordre de 40 hertz (bande gamma) et au **liage neuronal**, la synchronisation d'aires distantes par laquelle les propriétés d'un objet (forme, couleur, mouvement), traitées séparément, seraient unies en une perception unique (travaux de Wolf Singer, Charles Gray et collègues, à la fin des années 1980).",
            "David Chalmers (« What is a neural correlate of consciousness? », 2000) précise : c'est le *système neuronal minimal* dont l'état est suffisant pour un état de conscience donné.",
          ],
        },
        {
          b: "piege",
          titre: "Corrélation n'est pas explication",
          t: "Dire que X se produit quand Y se produit est une **corrélation** ; expliquer *pourquoi* Y est vécu en est une autre. Trouver le corrélat neuronal de la vision consciente ne résout pas le problème difficile de Chalmers (voir « Conscience, qualia et phénoménologie ») : on saurait quelle activité accompagne l'expérience, non pourquoi il y a expérience. Vion-Dury note de plus que, dans cette littérature, la conscience est souvent définie de façon incomplète ou grossière : un corrélat dépend de ce qu'on appelle « conscience » (éveil, accès, expérience phénoménale ?). Le chapitre cité fait la distinction.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "La distinction entre corrélation et explication est familière au kalām. Pour les ashʿarites, le lien régulier entre deux événements (le feu et la brûlure, l'état du cerveau et l'état de conscience) est une **habitude créée** (ʿāda) de Dieu, non une nécessité causale (voir « Causalité naturelle et divine, occasionnalisme », domaine « Philosophie de la nature »). Appliquée au cerveau, cette lecture n'a pas à nier les corrélats (elle les prévoit, comme des régularités) ; elle refuse seulement d'en déduire que l'esprit *est* le cerveau. L'argument est de nature philosophique, non empirique : il ne dit pas que les corrélats sont faux, il dit qu'ils ne tranchent pas la question de la nature de l'âme, qui relève d'autres arguments (voir « Âme, corps et dualisme »).",
        },
        {
          b: "retenir",
          t: [
            "Neurologisme : les états mentaux se réalisent dans des structures précises ; localisme : les fonctions sont localisées ; modularité : l'esprit est fait de systèmes spécialisés. Ce sont trois hypothèses distinctes.",
            "Le débat local/global (Gall contre Flourens, Broca, Lashley, Goldstein) n'est pas clos ; l'imagerie fonctionnelle l'a réactivé en un localisme fort que critique Uttal (nouvelle phrénologie).",
            "Limites de l'imagerie : seuil de détection, inhibition, lien sang-neurone, multimodalité, inférence inverse (Poldrack).",
            "Double dissociation : bon indice de séparabilité, mais valide sous l'hypothèse de modularité.",
            "Corrélats neuronaux (Crick et Koch, 1990) : ils décrivent ce qui accompagne la conscience, ils n'expliquent pas pourquoi elle est vécue.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "dynamique-catastrophes",
      titre: "Systèmes dynamiques et catastrophes",
      blocs: [
        {
          b: "p",
          t: "Une première famille d'alternatives garde le cerveau physique mais change de modèle : au lieu de l'ordinateur qui exécute un programme sur des symboles, on prend des **systèmes dynamiques**, décrits par des équations qui disent comment des quantités couplées évoluent dans le temps. C'est l'hypothèse **dynamiciste**. Elle est compatible avec le connexionnisme (un réseau est un système dynamique) mais se distingue du calcul symbolique, et plus encore de la représentation.",
        },
        {
          b: "def",
          titre: "hypothèse dynamiciste",
          t: "L'**hypothèse dynamiciste** est la thèse selon laquelle les systèmes cognitifs sont des systèmes dynamiques et non des systèmes computationnels : on les explique par l'évolution temporelle d'états continus, décrite par des équations différentielles, plutôt que par des opérations sur des représentations symboliques. Elle est défendue par Timothy van Gelder (« What might cognition be, if not computation? », *Journal of Philosophy*, 1995) et par le recueil dirigé avec Robert Port, *Mind as Motion* (1995).",
        },
        { b: "h", t: "Le régulateur de Watt" },
        {
          b: "p",
          t: "L'exemple de van Gelder est le **régulateur centrifuge de Watt**, qui maintient constante la vitesse d'une machine à vapeur : deux boules tournent autour d'un axe lié au volant ; plus la machine accélère, plus elles s'écartent par la force centrifuge ; leur écartement commande une vanne qui réduit l'arrivée de vapeur, et la vitesse redescend. Imagine par contraste un régulateur *computationnel* : un dispositif qui mesurerait la vitesse, la compare à la consigne, calcule la correction et l'applique, étape après étape.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le régulateur de Watt maintient une vitesse constante sans représentation, sans algorithme séquentiel, sans symboles.",
            "Son comportement s'explique par des équations différentielles de variables couplées (angle des bras, vitesse de la machine) : James Clerk Maxwell en donne la théorie dans « On Governors » (1868).",
            "Donc un système peut accomplir une tâche de régulation, et être expliqué, sans représentation ni calcul ; un système cognitif peut donc l'être (thèse dynamiciste).",
          ],
        },
        {
          b: "p",
          t: "Trois traits caractérisent, selon van Gelder, l'explication dynamique. L'ensemble du système est **uniforme et non décomposable** en étapes ; **tout est contraint par le temps** (ce que fait le système à un instant dépend de l'état à l'instant précédent, en temps réel) ; et le changement d'un seul paramètre modifie toute la dynamique, donc la valeur de toutes les variables. La théorie permet aussi d'intégrer les processus non linéaires, donc les modèles chaotiques et fractals.",
        },
        {
          b: "ex",
          titre: "Les doigts de Haken, Kelso et Bunz",
          t: "Tends tes deux index devant toi et agite-les de droite à gauche *en parallèle*, comme deux essuie-glaces : les deux vont à droite, puis les deux vont à gauche (c'est le mouvement en **opposition de phase**). À basse vitesse, c'est facile ; si tu accélères, tes doigts passent d'eux-mêmes au mouvement symétrique, où ils se rapprochent puis s'écartent (c'est le mouvement en **phase**), et tu ne peux plus rester en parallèle. Le modèle de Haken, Kelso et Bunz (1985) rend compte de cette **transition de phase** par une équation d'un petit nombre de variables : la fréquence est le **paramètre de contrôle**, la différence de phase entre les doigts est la variable d'état, et le mouvement en parallèle perd sa stabilité à une fréquence critique. Rien n'y est calculé, rien n'y est représenté ; la coordination *émerge* de la dynamique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Attracteur", t: "Un état (ou un ensemble d'états) vers lequel le système évolue à partir d'états de départ voisins. Mémoire, catégorie, geste coordonné peuvent se décrire comme des attracteurs." },
            { titre: "Bifurcation", t: "Un changement qualitatif de la dynamique quand un paramètre franchit une valeur critique : un attracteur apparaît, disparaît, change de nature. Dans l'exemple des doigts, le mouvement en parallèle disparaît." },
            { titre: "Chaos", t: "Le comportement irrégulier, sensible aux conditions initiales, d'un système pourtant déterministe. Skarda et Freeman (1987) soutiennent que l'activité du bulbe olfactif du lapin est chaotique, et que ce chaos sert à reconnaître des odeurs : un attracteur par odeur apprise." },
            { titre: "Paramètre de contrôle", t: "La grandeur qu'on fait varier lentement et qui pilote les changements de régime (fréquence du mouvement, température…)." },
          ],
        },
        {
          b: "p",
          t: "Les prolongements en psychologie du développement sont connus : Esther Thelen et Linda Smith (*A Dynamic Systems Approach to the Development of Cognition and Action*, 1994) expliquent l'apparition de la marche ou de la saisie par la dynamique d'un corps en interaction avec son milieu, non par la maturation d'un programme interne. Randall Beer (2000) a étendu l'approche à des agents artificiels. Cette parenté avec l'énaction est notée dans « Conscience, qualia et phénoménologie ».",
        },
        {
          b: "p",
          t: "**Objections.** (1) *Ce qui est dynamique peut aussi être calculé et représenter.* William Bechtel (1998) note que l'écartement des bras du régulateur *covarie* avec la vitesse de la machine et sert à la réguler : il joue, en un sens faible, le rôle d'une représentation de cette vitesse. (2) *L'exemple est trop simple.* Andy Clark (*Being There*, 1997) distingue les problèmes « gourmands en représentation » (penser à l'absent, raisonner de façon abstraite), pour lesquels un modèle purement dynamique est peu convaincant. (3) Les modèles dynamiques sont souvent des descriptions plus que des explications mécaniques : ils prédisent la transition, ils ne disent pas quel mécanisme neuronal l'implémente. Van Gelder répond que la notion de représentation, étendue à toute covariation, perd son pouvoir de distinction. La discussion reste ouverte, et la plupart des chercheurs admettent aujourd'hui des modèles hybrides.",
        },
        {
          b: "piege",
          titre: "Dynamique n'est pas non computable",
          t: "Dire d'un système qu'il est dynamique n'est pas dire qu'il dépasse la calculabilité. Un système dynamique peut presque toujours être simulé sur une machine de Turing (à l'approximation numérique près). La thèse dynamiciste porte sur le *genre d'explication* qui convient (équations couplées, temps continu, états globaux), non sur une puissance de calcul supérieure. Ne la confonds pas avec l'argument gödélien de Lucas et Penrose (voir « Cognitivisme, calcul et langage de la pensée »).",
        },
        {
          b: "p",
          t: "Les modèles dynamiques ont des applications explicites en psychologie de la décision : la théorie du champ de décision (Busemeyer et Townsend, 1993) décrit une préférence qui évolue en continu jusqu'à franchir un seuil, plutôt qu'un choix qui résulte d'un calcul unique.",
        },
        { b: "h", t: "La théorie des catastrophes de Thom" },
        {
          b: "def",
          titre: "catastrophe (Thom)",
          t: [
            "En mathématiques, une **catastrophe** (du grec *katastrophê*, retournement) est un changement brusque de l'état d'un système, issu d'une variation continue d'un paramètre. La **théorie des catastrophes** de René Thom (*Stabilité structurelle et morphogenèse*, 1972, deuxième édition 1977) classe les formes de ces discontinuités.",
            "Thom démontre que, pour les systèmes dérivant d'un potentiel et gouvernés par au plus quatre paramètres de contrôle, il n'existe que **sept catastrophes élémentaires** (le pli, la fronce, la queue d'aronde, le papillon et trois ombilics : hyperbolique, elliptique, parabolique). C'est une géométrie *topologique* : elle décrit des formes qualitatives (où l'état saute), non des mesures.",
          ],
        },
        {
          b: "ex",
          titre: "La fronce : deux paramètres, un saut",
          t: "Le potentiel le plus simple à deux paramètres a et b (la fronce, ou cusp) a pour équilibres les solutions de l'équation x³ + a·x + b = 0. Quand a est positif, il y a un seul équilibre, et x varie continûment avec b. Quand a est négatif, il y a, dans une zone de b, trois équilibres dont deux stables : le système reste sur sa branche jusqu'à ce que celle-ci disparaisse, puis **saute** sur l'autre. Ce saut, et l'**hystérésis** (on ne saute pas au même endroit selon qu'on monte ou qu'on descend), se trouvent dans la perception d'une figure ambiguë, le passage de la marche au trot, le basculement d'une attitude. Thom y voit la présence de **conflits entre attracteurs**.",
        },
        {
          b: "p",
          t: "Jean Petitot (*Morphogenèse du sens*, 1985 ; *Physique du sens*, 1992) applique ces outils à la perception et à la sémantique : il modélise des processus perceptifs en géométrie différentielle, par des **espaces fibrés** (Petitot et Tondut, 1999, sur les « fibrations corticales » de l'aire visuelle primaire, où les neurones sont sensibles à des orientations) : c'est la **neurogéométrie**, qu'on a aussi appelée neuro-topologie. Elle entre dans un programme plus large de **naturalisation de la phénoménologie** : donner une forme mathématique aux descriptions husserliennes de la perception (voir « Conscience, qualia et phénoménologie » pour la neurophénoménologie de Varela, avec laquelle Petitot a coédité *Naturalizing Phenomenology*, 1999).",
        },
        {
          b: "rem",
          titre: "Une réception critique",
          t: "La théorie a connu un grand succès dans les années 1970, puis une critique sévère : Héctor Sussmann et Raphael Zahler (1978) lui reprochaient d'être appliquée à des phénomènes biologiques et sociaux sans preuves quantitatives. Les mathématiciens n'ont pas contesté les théorèmes ; on a contesté le passage au terrain. Le débat de Thom avec les biologistes (notamment Antoine Danchin) sur la méthode de la biologie est évoqué dans « Expérimentation, réductionnisme, systèmes et métascience » (domaine « Philosophie des sciences »). Retiens que la théorie fournit un *langage* pour penser la discontinuité plus qu'un modèle prédictif du cerveau.",
        },
        {
          b: "retenir",
          t: [
            "Hypothèse dynamiciste (van Gelder, 1995) : un système cognitif est un système dynamique ; le régulateur de Watt régule sans symboles ni algorithme ; Maxwell en a donné la théorie en 1868.",
            "Notions : paramètre de contrôle, attracteur, bifurcation, transition de phase (doigts de Haken, Kelso et Bunz, 1985), chaos (Freeman).",
            "Objections : ce qui est dynamique peut représenter (Bechtel), problèmes gourmands en représentation (Clark), modèles descriptifs.",
            "Catastrophes de Thom (1972) : sept catastrophes élémentaires, saut issu d'une variation continue ; Petitot : neurogéométrie et naturalisation de la phénoménologie.",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "damasio-edelman",
      titre: "Émotions, Damasio, Edelman et Changeux",
      blocs: [
        {
          b: "p",
          t: "Une deuxième famille d'alternatives reste dans la biologie, mais change ce qu'on met dans le cerveau. Ces propositions visent à intégrer les composantes **émotionnelles, végétatives et autobiographiques** que le cognitivisme laisse de côté, et à tenir compte de la **neuromodulation** et de la **plasticité** (section 3). Elles ne sont ni stabilisées ni consensuelles : certaines se rapprochent du connexionnisme, d'autres d'une neuropsychologie localiste.",
        },
        { b: "h", t: "Damasio : le corps dans la pensée" },
        {
          b: "histoire",
          titre: "Antonio Damasio",
          t: "Neurologue d'origine portugaise installé aux États-Unis, Antonio Damasio publie *L'erreur de Descartes* (*Descartes' Error*, 1994), *Le sentiment même de soi* (*The Feeling of What Happens*, 1999) et *Spinoza avait raison* (*Looking for Spinoza*, 2003). Il s'appuie sur la clinique : le cas de **Phineas Gage**, contremaître dont une barre à mine traversa le crâne en 1848, et qui, intact en apparence, perdit sa capacité de décision dans la vie sociale ; celui de patients atteints au niveau du cortex préfrontal ventromédian, qui raisonnent bien mais décident mal.",
        },
        {
          b: "def",
          titre: "hypothèse des marqueurs somatiques",
          t: "Selon Damasio, l'évaluation d'une option s'accompagne d'une réaction corporelle (un « marqueur somatique ») qui, sans passer par le raisonnement explicite, oriente le choix. Privé de cette boucle, le patient reste capable de calculer et ne parvient plus à décider. Le test dit de la **tâche de jeu de l'Iowa** (Bechara, Damasio et collègues, 1994) en fournit l'expérience-clé. Il en tire que la raison n'est pas séparable des émotions et du corps, et que Descartes se trompe en les séparant.",
        },
        {
          b: "rem",
          titre: "Descartes, bouc émissaire ?",
          t: "La lecture de Damasio est discutée par les historiens. Dans *Les passions de l'âme* (1649), Descartes décrit les passions comme des états du composé de l'âme et du corps, avec une finesse que Vion-Dury souligne (le traité offre un panorama étonnant des états affectifs). Ce que Damasio vise est moins le texte de Descartes que le **dualisme comme programme** de la recherche, qui a séparé la raison de l'émotion et de la biologie. Le choix de Spinoza pour son troisième livre est lié : le **conatus**, l'effort de chaque chose pour persévérer dans son être (*Éthique*, III, proposition 6), est pour lui la racine des émotions.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Proto-soi", t: "Le niveau le plus bas : la représentation, continuellement réactualisée, de l'état du corps (viscères, milieu intérieur, mouvements), dans le tronc cérébral et l'insula." },
            { titre: "Soi central (conscience nucléaire)", t: "Il naît du sentiment qu'a l'organisme d'être modifié par un objet : une configuration neuronale du rapport entre le proto-soi et l'objet perçu. Il donne un présent sans passé ni avenir." },
            { titre: "Soi autobiographique (conscience étendue)", t: "Il s'appuie sur la mémoire de l'histoire personnelle et l'anticipation de l'avenir : il fait de l'organisme une personne qui se raconte." },
          ],
        },
        {
          b: "p",
          t: "Le point central est la notion de **cartes sensorimotrices** : des configurations neuronales qui correspondent à des configurations mentales, supports de l'« image » d'un objet au sens large (visuelle, auditive, tactile, viscérale), y compris de l'image du corps. Leur articulation fait naître le soi central, puis le soi autobiographique. L'article la classe dans le courant du neurologisme, d'une neuropsychologie *plus incarnée, moins modulariste, mais plutôt localiste*, qui a l'avantage d'intégrer les émotions et les informations du système végétatif dans la genèse de la pensée. Elle revient, par sa filiation, à la théorie des émotions de William James et de Carl Lange (1884-1885) : l'émotion est la perception d'un état du corps.",
        },
        {
          b: "p",
          t: "**Objections.** Sur le plan expérimental, Tiago Maia et James McClelland (2004) ont montré que les sujets de la tâche de l'Iowa en savent plus sur les bonnes options qu'ils ne le disent : ce que Damasio attribue à une intuition corporelle non consciente peut être une connaissance consciente. Sur le plan conceptuel, la distinction entre *émotion* (réponse du corps) et *sentiment* (perception de cette réponse) laisse ouverte la question de savoir pourquoi la perception d'un état du corps est *vécue* : on retrouve le problème difficile (voir « Conscience, qualia et phénoménologie »). Le chapitre « Inconscient, soi, affects et identité personnelle » développe le soi et les émotions.",
        },
        { b: "h", t: "Edelman : le darwinisme neuronal" },
        {
          b: "histoire",
          titre: "Gerald Edelman (1929-2014)",
          t: "Prix Nobel de physiologie ou médecine en 1972 (avec Rodney Porter) pour ses travaux sur la structure des anticorps, Gerald Edelman se tourne ensuite vers le cerveau. Il publie *Neural Darwinism: The Theory of Neuronal Group Selection* (1987), puis *The Remembered Present: A Biological Theory of Consciousness* (1989, traduit sous le titre *Biologie de la conscience*), *Bright Air, Brilliant Fire* (1992) et, avec Giulio Tononi, *A Universe of Consciousness* (2000, traduit sous le titre *Comment la matière devient conscience*). L'article de Vion-Dury cite une édition française de 2000 de *Biologie de la conscience*.",
        },
        {
          b: "def",
          titre: "théorie de la sélection des groupes neuronaux",
          t: [
            "Edelman applique au cerveau une logique empruntée à l'immunologie : de même que l'organisme produit une grande variété d'anticorps parmi lesquels l'antigène **sélectionne** ceux qui s'y ajustent (sélection clonale), le cerveau produit une grande variété de **groupes de neurones** parmi lesquels l'expérience sélectionne. La théorie repose sur trois piliers :",
            "**la sélection développementale** (pendant le développement, la migration et l'établissement des connexions créent un répertoire varié de circuits) ; **la sélection expérientielle** (les connexions utiles sont renforcées, d'autres déclinent) ; **la réentrée** (des échanges parallèles et récurrents de signaux entre aires cartographiques activées, qui coordonnent leur activité).",
          ],
        },
        {
          b: "p",
          t: "La réentrée conduit à une stabilisation synaptique puis à l'émergence de nouveaux comportements, et, par ce qu'il appelle la **synthèse récursive**, rendrait compte de la **catégorisation perceptive**. Edelman distingue une **conscience primaire** (celle d'un « présent remémoré », que les animaux dotés de cortex partagent) d'une **conscience d'ordre supérieur**, liée au langage et au soi autobiographique ; avec Tononi, il parle d'un « noyau dynamique » d'activité fortement intégrée. Il fait donc apparaître l'esprit avec le langage, comme Damasio met l'accent sur le soi autobiographique et le rôle des émotions.",
        },
        {
          b: "p",
          t: "Il **rejette fermement les modèles computationnels** : le cerveau n'est pas une machine qui exécute des instructions sur des représentations ; ses signaux sont ambigus, ses variations sont la règle, et c'est la sélection, non l'instruction, qui y fait le travail. Il reste cependant, selon Vion-Dury, dans un **monisme matérialiste** assez réductionniste : un fondement mécaniste (boucles et réentrées) et une conception très darwinienne du tri des neurones et des processus efficaces. Étonnamment, sa critique de l'objectivisme le conduit non à la subjectivité mais à la critique de la représentation mentale. John Searle commente la théorie d'Edelman, avec celles de Crick, de Penrose et de Dennett, dans *Le mystère de la conscience* (1997, traduction française 1999).",
        },
        { b: "h", t: "Changeux et l'homme neuronal" },
        {
          b: "p",
          t: "Jean-Pierre Changeux est l'autre grande figure française de la neurobiologie de l'esprit. Avec Philippe Courrège et Antoine Danchin, il propose en 1973 une théorie de l'épigenèse des réseaux de neurones par **stabilisation sélective des synapses** (Changeux et Danchin, 1976) : le développement part d'un excès de connexions, que l'activité élague. *L'Homme neuronal* date de 1983 (certaines notes bibliographiques le datent de 1980 : c'est une erreur). Ses « objets mentaux » sont des états physiques du cerveau ; Changeux a dit que l'homme n'avait plus rien à faire de l'Esprit, qu'il lui suffit d'être homme neuronal. Cette position, qui oscille entre réduction et reconnaissance de l'autonomie des objets mentaux, a été discutée avec Paul Ricœur dans *Ce qui nous fait penser. La nature et la règle* (1998) ; elle est reprise dans « Identité, fonctionnalisme et causalité mentale » comme exemple de thèse d'identité. Avec Stanislas Dehaene et leurs collègues (1998, puis 2001), il propose un **espace de travail neuronal global** : une conscience d'accès liée à une diffusion large de l'information dans des neurones à longues connexions.",
        },
        { b: "h", t: "Corps, métaphore et bootstrap" },
        {
          b: "p",
          t: "Faute de pouvoir prendre en compte l'expérience phénoménale, Edelman se tourne vers des modèles sémantiques centrés sur la **métaphore** et la **métonymie**, comprises comme schémas d'images et kinesthésies : des concepts abstraits sont ancrés dans des activités corporelles préverbales. C'est la ligne de George Lakoff et Mark Johnson (*Metaphors We Live By*, 1980 ; *Les métaphores dans la vie quotidienne*, 1985) : nos concepts abstraits sont structurés par des métaphores issues de l'expérience du corps, comme dans « le temps, c'est de l'argent » (on le dépense, on le perd, on le gagne). Francisco Varela, Evan Thompson et Eleanor Rosch (*L'inscription corporelle de l'esprit*, 1991 pour l'original américain, 1993 pour la traduction) en tirent l'**énaction**, traitée dans « Conscience, qualia et phénoménologie ».",
        },
        {
          b: "def",
          titre: "bootstrap",
          t: [
            "Edelman reprend de l'informatique le **bootstrapping** : le processus par lequel un système construit des structures utiles plus puissantes que celles dont il disposait au départ (« se hisser par ses propres lacets »).",
            "Dans la physique des particules, le **bootstrap** (auto-consistance) est un principe de Geoffrey Chew : chaque particule joue trois rôles à la fois, constituant des systèmes composés, médiateur de la force qui les tient ensemble, et système composé elle-même. La partie et le tout apparaissent ensemble : c'est un **holisme**, peu compatible avec le paradigme standard des neurosciences cognitives.",
          ],
        },
        {
          b: "rem",
          titre: "Prudence : un seul mot, deux sens",
          t: "L'article lie le bootstrap des particules à l'origine de la théorie des supercordes. Le rapprochement est historiquement discuté mais défendable : le programme de la matrice S, dont le bootstrap est l'esprit, a précédé et inspiré le modèle de Veneziano (1968), d'où est née la théorie des cordes. Reste que le bootstrap informatique (un système qui s'amorce) et le bootstrap de Chew (une cohérence mutuelle sans constituants fondamentaux) sont deux idées distinctes qui partagent un mot. Edelman lui-même a vite abandonné le développement de ce concept, comme si le recours à une physique qu'il jugeait exotique l'éloignait de son projet darwinien.",
        },
        { b: "h", t: "Où l'on se souvient que l'on a un sexe : affect, sexualité et inconscient" },
        {
          b: "p",
          t: "Vion-Dury reproche aux modèles des sciences cognitives d'ignorer les processus sexuels et la place de la sexualité dans la régulation des processus cognitifs ; il y voit des raisons idéologiques, la psychanalyse et l'éthologie étant souvent évitées.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La cognition est l'insertion et l'adaptation d'un sujet dans son monde (définition d'Élisabeth Pacherie et Joëlle Proust).",
            "Ce monde est aussi un monde affectif et sexuel.",
            "Donc un modèle cognitif sans affect ni sexualité est incomplet.",
          ],
        },
        {
          b: "p",
          t: "Le contexte : Freud, *L'interprétation du rêve* (1900, publié en 1899) et *Psychopathologie de la vie quotidienne* (1901), où le lapsus a une origine dans l'histoire du sujet. Si penser est un langage, ces faits interrogent. La psychanalyse est symétriquement tenue à distance des sciences cognitives, ce qui n'est pas sans raison : sa **scientificité** est contestée au nom de la réfutabilité de Popper et de la critique d'Adolf Grünbaum (*The Foundations of Psychoanalysis*, 1984) (voir « Réfutabilité, démarcation et critique de la falsification », domaine « Philosophie des sciences »). Des convergences se dessinent pourtant : Ansermet et Magistretti (*À chacun son cerveau*, 2004) relient plasticité neuronale et inconscient ; Eric Kandel (1998) défendait l'idée d'un cadre commun pour la psychiatrie ; la **neuropsychanalyse** de Mark Solms en est un projet. L'article note que l'inconscient pose probablement les mêmes questions que la conscience. L'inconscient lui-même est traité dans « Inconscient, soi, affects et identité personnelle ».",
        },
        {
          b: "retenir",
          t: [
            "Damasio : cartes sensorimotrices, marqueurs somatiques, proto-soi, soi central, soi autobiographique ; la raison n'est pas séparable des émotions.",
            "Edelman : sélection des groupes neuronaux (développementale, expérientielle) et réentrée ; conscience primaire et d'ordre supérieur ; rejet du calcul sur symboles, mais monisme matérialiste.",
            "Changeux : stabilisation sélective des synapses, *L'Homme neuronal* (1983), espace de travail neuronal global avec Dehaene.",
            "Lakoff et Johnson (1980) : les concepts abstraits sont structurés par des métaphores corporelles ; le bootstrap de Chew exprime un holisme.",
            "Reproche à la science cognitive d'ignorer l'affect et la sexualité ; la psychanalyse reste contestée sur sa scientificité.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "quantique",
      titre: "Physique quantique et conscience",
      blocs: [
        {
          b: "p",
          t: "La troisième famille d'alternatives change la physique du modèle : on invoque la mécanique quantique, soit pour expliquer la conscience, soit pour renouveler la manière de penser le rapport entre l'observateur et l'observé. L'argument selon lequel la physique contemporaine a rendu périmé le matérialisme classique (dissolution de la notion classique de matière, non-séparabilité, indétermination) est discuté dans « Âme, corps et dualisme », avec le dilemme de Hempel, qui reste pertinent ; on ne le refait pas. On s'attache ici aux propositions précises et à leurs difficultés.",
        },
        { b: "h", t: "Trois propositions qui n'ont pas convaincu" },
        {
          b: "cartes",
          items: [
            { titre: "Eccles : le dualisme interactionniste et la synapse", t: "John Eccles (*Evolution of the Brain: Creation of the Self*, 1989 ; avec Friedrich Beck, 1992) soutient qu'un esprit immatériel agit sur le cerveau en modifiant la probabilité de libération de vésicules synaptiques, par un effet quantique. L'hypothèse (psychons, dendrons) est présentée dans « Âme, corps et dualisme » ; la plupart des neurobiologistes la tiennent pour spéculative." },
            { titre: "Penrose et Hameroff : la réduction objective orchestrée", t: "Roger Penrose (*The Emperor's New Mind*, 1989 ; *Shadows of the Mind*, 1994, traduit en 1995 sous le titre *Les ombres de l'esprit*) soutient que la conscience n'est pas calculable et qu'elle relève d'une physique encore inconnue, liée à la gravité quantique. Avec l'anesthésiste Stuart Hameroff (1996), il en cherche le siège dans les **microtubules** des neurones : c'est le modèle **Orch OR** (*orchestrated objective reduction*). L'argument gödélien de Penrose est exposé dans « Cognitivisme, calcul et langage de la pensée » ; il porte sur la logique, non sur la physique cérébrale." },
            { titre: "Stapp et le rôle de l'attention", t: "Henry Stapp (*Mind, Matter and Quantum Mechanics*, 1993) fait jouer à l'attention, par un effet quantique « de Zénon », un rôle de maintien d'états cérébraux. Position défendue par une minorité de physiciens." },
          ],
        },
        {
          b: "p",
          t: "**L'objection principale** vient de la décohérence : un système quantique qui interagit avec son environnement perd très vite ses superpositions. Dans un cerveau chaud et humide, Max Tegmark (« The importance of quantum decoherence in brain processes », *Physical Review E*, 2000) estime les temps de décohérence entre 10⁻¹³ et 10⁻²⁰ seconde, très inférieurs aux durées des processus neuronaux (de l'ordre de 10⁻³ à 10⁻¹ seconde). Hameroff et ses collègues (Hagan, Hameroff et Tuszynski, 2002) répondent par des estimations bien plus longues, et le débat n'est pas clos ; il demeure que les critiques jugent le modèle sans appui expérimental direct. Vion-Dury en conclut que ces propositions n'ont pas convaincu, mais qu'elles ont eu le mérite de poser le problème.",
        },
        { b: "h", t: "Trois points que l'article tient à ajouter" },
        {
          b: "liste",
          num: true,
          items: [
            "**La perception de stimuli ambigus** (cube de Necker, figures réversibles) peut se décrire comme l'évolution d'un système à deux états instables, au sens quantique (Harald Atmanspacher et ses collègues).",
            "**La position de l'observateur** change : la mécanique quantique décrit moins un « monde là dehors » indépendant de nous que nos activités d'agents cherchant et acquérant un savoir, et le savoir qu'ils acquièrent ; ceci s'appliquerait à la description des processus conscients.",
            "**Le niveau d'apparition de la pensée** reste incertain : neuronal (et la glie ?), subcellulaire, mésoscopique (populations de neurones), voire quantique (Andler, 2001).",
          ],
        },
        {
          b: "p",
          t: "Chacun de ces points demande une lecture prudente. Pour le premier, il faut distinguer deux projets que l'on confond souvent. Un **cerveau quantique** affirme que des processus quantiques physiques sont à l'œuvre dans le cerveau et jouent un rôle cognitif ; c'est l'hypothèse de Penrose et Hameroff, disputée. Une **cognition quantique** emploie le formalisme mathématique de la mécanique quantique (probabilités quantiques, vecteurs d'état) comme *modèle* des jugements et des décisions, sans dire que le cerveau est un système quantique (Pothos et Busemeyer, 2013). Les modèles d'Atmanspacher relèvent pour l'essentiel du second type, ce qui les met à l'abri de la décohérence, mais ne leur donne pas la portée métaphysique qu'on voudrait leur prêter. Une description formelle commune n'est pas une identité de nature (le cube de Necker bascule, mais ce n'est pas une particule).",
        },
        {
          b: "p",
          t: "Pour le deuxième point, l'article lit la mécanique quantique à la manière de l'**interprétation de Copenhague**, voire du **QBism** (Christopher Fuchs, David Mermin, Rüdiger Schack), où l'état quantique exprime des degrés de croyance d'un agent. C'est une *interprétation*, pas une conclusion de la physique. Niels Bohr disait que, dans le drame de l'existence, nous sommes à la fois acteurs et spectateurs, et John von Neumann (1932) plaçait la « coupure » entre l'observé et l'observateur à un endroit mobile. Eugene Wigner (1961), reprenant les idées de Fritz London et d'Edmond Bauer (1939), alla jusqu'à faire intervenir la conscience dans la réduction de l'état ; il abandonna ensuite cette thèse, à la lumière des arguments de décohérence. D'autres interprétations (celle d'Everett, celle de Bohm, la réduction spontanée de Ghirardi, Rimini et Weber) se passent entièrement de la conscience. Le physicien François Lurçat met en garde contre les transpositions brutales du quantique à l'esprit, ce qu'on appelle le **mysticisme quantique**.",
        },
        {
          b: "rem",
          titre: "Bivalence et oxymore",
          t: "L'article voit dans l'invalidation du principe de bivalence (toute proposition est vraie ou fausse) sous certaines conditions une importance épistémologique, et rapproche cela de l'oxymore (« cette obscure clarté qui tombe des étoiles »), où deux contraires coexistent. Il faut dissocier les deux. En mécanique quantique, le théorème de Kochen et Specker (1967) montre qu'on ne peut attribuer à *tous* les observables d'un système des valeurs définies indépendamment du contexte de mesure ; c'est un résultat sur la structure des propositions de la physique (Birkhoff et von Neumann ont proposé dès 1936 une « logique quantique »). L'oxymore, lui, est une figure de langage : il ne viole pas la non-contradiction, il joue sur deux sens d'un mot. Le premier est un fait d'ontologie physique, le second un fait de style.",
        },
        {
          b: "piege",
          titre: "Hasard n'est pas liberté",
          t: "Même si la physique quantique introduisait un indéterminisme dans le cerveau, cela ne donnerait pas la liberté : un événement dû au hasard n'est pas plus *choisi* qu'un événement déterminé. Le problème de la liberté (jabr, ikhtiyār, kasb) est traité dans « Contrainte et choix : positions et débats ottomans » (domaine « Philosophie de la nature ») ; la causalité naturelle et divine, dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "rem",
          titre: "Prudence pour l'apologétique",
          t: "Certains apologistes, tentés d'y voir l'ouverture au spirituel, s'appuient sur la physique quantique : le matérialisme serait réfuté, la place serait faite à l'âme. Le risque est celui d'un **argument des lacunes** : si l'on fait dépendre l'existence de l'âme d'un trou dans notre connaissance physique, on la fait dépendre d'un trou que la physique peut un jour combler. La théologie islamique a de meilleures ressources, qui ne dépendent d'aucune physique : la création continue de chaque événement par Dieu (la lecture occasionnaliste des ashʿarites) place Dieu non dans les lacunes mais dans tout ce qui est.",
        },
        {
          b: "retenir",
          t: [
            "Propositions quantiques sur la conscience (Eccles, Penrose et Hameroff, Stapp) : spéculatives, sans appui expérimental direct, et soumises à l'objection de la décohérence (Tegmark, 2000).",
            "Cerveau quantique (processus physiques quantiques dans le cerveau) et cognition quantique (formalisme quantique comme modèle) sont deux projets distincts.",
            "La place de l'observateur est une affaire d'*interprétation* de la mécanique quantique ; plusieurs interprétations se passent de la conscience.",
            "Bivalence en physique quantique (Kochen et Specker) et oxymore en littérature : deux choses différentes.",
            "Un indéterminisme physique n'est pas une liberté ; et l'argument des lacunes est une mauvaise base pour l'apologétique.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "clinique-musique",
      titre: "Musique et démence : quand la clinique questionne les paradigmes",
      blocs: [
        {
          b: "p",
          t: "Le cerveau, écrit Vion-Dury, se moque des positions théoriques : il se contente d'exister. Si les hypothèses cognitivistes sont valides, elles ne devraient pas être fragilisées par l'analyse de la pathologie. Deux terrains de clinique servent de test : la démence et la musique.",
        },
        { b: "h", t: "La leçon des déments" },
        {
          b: "p",
          t: "Dans la maladie d'Alzheimer, une fois le diagnostic posé par les outils classiques de la neuropsychologie, l'évolution est **fluctuante** : des modules qui semblaient abîmés paraissent par moments refonctionner, au moins en partie. Certains patients qui avaient perdu l'usage du langage communiquent de nouveau à l'approche de la mort ; on parle de lucidité terminale, un phénomène rapporté mais encore peu étudié, qu'il convient de ne pas surinterpréter. Pour en rendre compte, Louis Ploton (2008) propose un modèle de l'appareil psychique en quatre plans, qui accueille à la fois les positions cognitivistes et les positions de la psychodynamique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le plan cognitif", t: "Opérations logiques, rationalité structurée par un temps relatif aux événements. C'est le champ des neurosciences cognitives et de la neuropsychologie." },
            { titre: "Le plan subjectif", t: "Fonctionnement analogique, associatif, sans temps linéaire : fantasmes, estime de soi, condensations et déplacements, vie psychique consciente et inconsciente. C'est le champ de la psychodynamique, donc de la psychanalyse." },
            { titre: "Le plan affectif", t: "Attachement, plaisir et déplaisir, émotions, humeur ; plan du **conatus**, c'est-à-dire de la motivation ; il fonctionne sur un mode préverbal et précognitif et construit l'identité profonde. Son étude relève plutôt de l'éthologie." },
            { titre: "Le plan psychobiologique", t: "Grands équilibres biologiques, régulation du vivant, expression des gènes. C'est le champ de la psychosomatique." },
          ],
        },
        {
          b: "p",
          t: "Il n'y a pas de hiérarchie entre ces plans, mais un entremêlement constant. Le modèle permet de comprendre des **délestages** : quand l'appareil cognitif est altéré, éventuellement de façon provisoire, le plan affectif maintient des activités vitales. On y retrouve la **compensation** de Goldstein, et sa « réaction catastrophe » à éviter (section 4). Pour classer l'exemple : un patient qui ne parle plus et sourit à la musique manifeste le plan *affectif*, non le plan cognitif. Le conatus est à prendre au sens de Spinoza : l'effort de persévérer dans son être.",
        },
        {
          b: "p",
          t: "Vion-Dury en tire un point de méthode. La clinique des patients incurables place la **subjectivité** au centre du soin : on cherche leur mieux-être, non la guérison, et leur parole décide souvent selon des critères non objectifs. Or la même médecine est objectiviste quand elle cherche à traiter. D'où sa question : comment accepter que la subjectivité soit niée dans un cas et primordiale dans l'autre ? Décrire un patient sans tenir compte de sa subjectivité serait, dit-il, un coup de force à la fois épistémologique et éthique. Cet argument est cohérent mais il ne prouve pas que la subjectivité *explique* la maladie : il établit qu'une description complète du patient exige un autre langage que celui des mécanismes. Ce langage est traité dans « Conscience, qualia et phénoménologie ».",
        },
        { b: "h", t: "L'écueil de la musique" },
        {
          b: "p",
          t: "Les grandes théories cognitives supposent une computation sur des systèmes logico-sémantiques fondés sur le langage : la pensée est de nature psycholinguistique, voire propositionnelle. La musique offre un contre-exemple potentiel. Voici l'argument de l'auteur, que l'on peut reconstruire ainsi.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "(P1) Selon le cognitivisme, la pensée est de nature propositionnelle, psycholinguistique.",
            "(P2) Il existe une pensée musicale non verbale : des dissociations cliniques en témoignent, et l'expérience des compositeurs aussi.",
            "(P3) Cette pensée musicale ne se réduit pas à du langage.",
            "(C) La thèse « toute pensée est linguistique » est fausse.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Dissociations", t: "Des patients perdent la mémoire verbale en conservant la mémoire musicale ; d'autres perdent la note du chant sans perdre le mot. Vissarion Chébaline, compositeur russe devenu aphasique, a continué à composer (Alexandre Luria, 1965) ; Ravel, atteint d'une maladie neurologique dégénérative, a perdu l'usage de la parole et de l'écriture tout en gardant, selon les témoignages, une vie musicale intérieure. Inversement, l'**amusie congénitale** (Isabelle Peretz) prive de la perception musicale sans troubles du langage." },
            { titre: "Patients et déments", t: "Des patients disent orienter parfois leur pensée dans un autre mode, musical. Des déments qui ne parlent plus trouvent apaisement et amélioration au contact de la musique. Oliver Sacks (*Musicophilia*, 2007) en fait un portrait : notre espèce est non seulement linguistique, mais aussi musicale." },
            { titre: "Le sens immanent", t: "Quand Bach invente une fugue, un symbole rhétorique conventionnel (une gamme chromatique mineure) peut s'effacer pour laisser place à quelque chose de nouveau, qui ne dénote rien de connu et qui prend sens sans référence extérieure : un sens **immanent** à la musique (Bernard Sève, 2002), une pensée de l'**ineffable** (Vladimir Jankélevitch, *La musique et l'ineffable*, 1961). La musique serait alors combinatoire plus que computationnelle, sans double articulation, souvent non représentationnelle." },
          ],
        },
        { b: "h", t: "Objections et réponses" },
        {
          b: "cartes",
          items: [
            { titre: "(i) Un module musical séparé", t: "Les dissociations s'expliquent par un module spécialisé, conservé chez ces patients. **Réponse de l'auteur** : ce qui est en cause, c'est toute une vie musicale, la bascule vers un autre mode d'être ; une vie entière n'est pas un module. L'objection ne ruine donc pas l'argument contre le *langage*, elle déplace le débat vers la modularité, que l'on a déjà critiquée." },
            { titre: "(ii) La musique est syntaxique", t: "Fred Lerdahl et Ray Jackendoff (*A Generative Theory of Tonal Music*, 1983) décrivent une grammaire de la musique tonale, avec des structures hiérarchiques comparables à la syntaxe. Aniruddh Patel (2003) a même proposé que langage et musique partagent des ressources de traitement syntaxique, bien que leurs représentations soient distinctes. Si la musique est syntaxique, l'argument est affaibli : la pensée musicale n'échapperait pas à des structures de type linguistique. Cette objection vise P3." },
            { titre: "(iii) Un autre langage mental", t: "Avoir une pensée musicale ne prouve pas qu'elle soit hors du langage *mental* : elle pourrait avoir son propre « mentalais », ce qui rendrait l'argument inoffensif pour la thèse de Fodor (voir « Cognitivisme, calcul et langage de la pensée »). Cette objection vise aussi P3 : elle concède P2 mais soutient que le non-verbal n'est pas non-symbolique." },
          ],
        },
        {
          b: "piege",
          titre: "« Même système auditif, donc même fonction »",
          t: "L'article rejette l'argument selon lequel les neurosciences n'aborderaient la musique qu'à travers le langage au motif que le système auditif est le même. Il répond par une analogie : on ne dirait pas que les fonctions de miction et de reproduction sont superposables au motif que, chez l'homme, le même organe sert aux deux. Partager un organe n'est pas partager une fonction. L'inférence inverse, de l'organe commun à la fonction commune, est invalide, tout comme celle de la section 4.",
        },
        {
          b: "rem",
          titre: "Un problème pour la philosophie de l'esprit, et pour l'esthétique",
          t: "L'article demande comment la philosophie de la musique pourrait déplacer certains concepts de la philosophie de l'esprit : la composition et l'expérience musicales posent, comme toute expérience esthétique, des problèmes fondamentaux qu'on ne saurait éluder. C'est une question ouverte, qui rejoint celle de Susanne Langer (*Philosophy in a New Key*, 1942), pour qui la musique est un symbolisme non discursif. Les théories de l'art et du beau sont traitées dans « Esthétique et théories de l'art » (domaine « Philosophie de la nature »).",
        },
        {
          b: "retenir",
          t: [
            "Le modèle de Ploton : quatre plans (cognitif, subjectif, affectif, psychobiologique), sans hiérarchie ; le plan affectif peut suppléer un plan cognitif altéré (compensation de Goldstein).",
            "Argument de la musique : si une pensée musicale non verbale existe (P2) et ne se réduit pas au langage (P3), la thèse « toute pensée est linguistique » est fausse (C).",
            "Objections : module musical (i), syntaxe de la musique (ii), mentalais musical (iii) ; les deux dernières visent P3.",
            "Partager un organe n'est pas partager une fonction.",
          ],
        },
      ],
    },
    // ───────────────────────────── 9
    {
      id: "conclusions",
      titre: "Conclusions : héritage, clôture cognitive et responsabilité",
      blocs: [
        { b: "h", t: "Ce que le cognitivisme a légué aux neurosciences" },
        {
          b: "p",
          t: "Vion-Dury constate que le paradigme computationnel-représentationnel a largement inspiré les neurosciences cognitives, même si le connexionnisme l'a considérablement amendé. Il en reste trois héritages : la **métaphore du cerveau-ordinateur** (section 3), le **paradigme informationnel** (section 2) et la **conception modulaire** de l'esprit (section 4). Un problème principal en découle : le niveau, local ou global, où se déroulent les processus mentaux. Le débat entre Gall et Flourens, au XIXe siècle, n'a rien perdu de son acuité : la conception localiste, atomiste et associationniste, l'emporte actuellement sur la conception holiste, mais elle commence à soulever de nombreuses critiques.",
        },
        { b: "h", t: "Peut-être ne pouvons-nous pas comprendre : le mystérianisme" },
        {
          b: "p",
          t: "La conclusion la plus radicale de l'article est sa dernière : nous avançons dans un brouillard intense, chacun se débat dans l'obscurité de son inconnaissance ; il faut abandonner tout triomphalisme scientifique, voire scientiste, et réfléchir avec humilité. La question reste entière de savoir si nous, humains, avons les moyens conceptuels d'accéder à la compréhension de la conscience et de la pensée. « Après tout, les singes ne font pas de mécanique quantique. » C'est le thème du **mystérianisme**, ou mysticisme cognitif, que Colin McGinn a défendu dans « Can We Solve the Mind-Body Problem? » (*Mind*, 1989) et dans *The Problem of Consciousness* (1991) ; l'étiquette de « nouveaux mystérianistes » est d'Owen Flanagan.",
        },
        {
          b: "def",
          titre: "clôture cognitive",
          t: "Un type d'esprit est **cognitivement clos** à l'égard d'une propriété quand les procédures de formation de concepts dont il dispose ne peuvent s'étendre à la saisie de cette propriété. Pour McGinn, le lien entre cerveau et conscience repose sur une propriété qui existe, mais à laquelle notre esprit est clos : le problème corps-esprit a une solution, que nous ne pouvons pas concevoir.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout organisme a des limites cognitives.",
            "Certains problèmes sont hors des limites de certaines espèces (un singe ne comprendra jamais la mécanique quantique).",
            "Donc il est possible que le problème corps-esprit soit hors des limites de l'espèce humaine.",
          ],
        },
        {
          b: "p",
          t: "L'argument ne prouve que la **possibilité** de la clôture ; McGinn veut davantage (que nous *sommes* clos à cet égard), ce qui exige des raisons propres au cas. **Objections.** (a) Sans exemple de problème insoluble *par principe* pour nous, l'argument paraît indéfalsifiable : aucune expérience ne le réfute, puisqu'un échec de plus s'y interprète comme une preuve de plus. (b) L'analogie du singe est faible : l'esprit humain, doté d'un langage récursif et de mathématiques, forme des concepts de façon ouverte, ce que le singe ne fait pas ; on ne voit pas de limite sur le même modèle. (c) Il est circulaire d'affirmer qu'on ne peut concevoir quelque chose dont on prétend connaître le caractère. Noam Chomsky avait distingué (*Reflections on Language*, 1975) les **problèmes**, que notre esprit peut aborder, et les **mystères**, qu'il ne peut pas : ce n'est pas de savoir si les mystères existent qui compte, mais de reconnaître dans quel cas on est.",
        },
        {
          b: "rem",
          titre: "Ne pas confondre mystérianisme, humilité et scepticisme",
          t: "Le mystérianisme dit qu'une solution existe et nous échappe. L'**humilité** dit seulement que nous ne savons pas où nous sommes. Le **scepticisme** dit qu'on ne peut rien en dire. Et le **scientisme**, thèse selon laquelle tout est justiciable de la science, ou la science seule fournit des connaissances, est précisément ce que l'humilité de l'auteur refuse (voir le domaine « Philosophie des sciences »). L'auteur ne dit pas que la science est vaine, mais qu'elle ne remplace pas la philosophie.",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Le thème rejoint une position de la tradition : l'intellect humain a des limites, et certaines réalités ne s'atteignent que par la révélation. La nature de l'âme (rūḥ) en est un exemple classique : le Coran y renvoie à l'ordre divin, comme on le voit dans « Âme, corps et dualisme » (section sur le rūḥ), et les théories divergentes des théologiens et des philosophes sont rapportées dans « Âme et volonté dans la tradition islamique ». Mais la prudence demande de distinguer. McGinn parle d'une limite *naturelle* de notre espèce, non d'une limite indiquée par une parole divine : son mystérianisme est sans révélation, et rien ne l'autorise à se lire comme une preuve. Réciproquement, un croyant ne gagne rien à fonder la foi dans l'ignorance de la science ; la limite que la révélation indique ne dispense pas d'étudier ce que la création laisse voir.",
        },
        { b: "h", t: "Faut-il avoir peur des sciences cognitives ?" },
        {
          b: "p",
          t: "Reste le dilemme de la section 1. Vion-Dury y répond oui, en deux sens. Le premier est l'**idéologie sous-jacente** (le réductionnisme qui réfute les approches subjectives) et plus encore une **vulgarisation malhonnête** qui fait disparaître la complexité des concepts et la question des limites de la science. L'esprit des sciences cognitives serait ainsi théorique, désincarné, où l'homme paraît n'être qu'un robot informatique ou un zombie. Le second est le risque de **marginalisation** des approches qui prennent en compte la subjectivité et l'incarnation, qui toucherait au totalitarisme.",
        },
        {
          b: "piege",
          titre: "Le zombie de Dennett ?",
          t: "L'article écrit que, pour les sciences cognitives, l'homme est un « zombie (tel que le pense Dennett) ». C'est une attribution inexacte. Le **zombie philosophique** est une expérience de pensée de David Chalmers (*The Conscious Mind*, 1996) : un être physiquement identique à nous mais sans expérience. Chalmers s'en sert contre le physicalisme. Dennett, au contraire, soutient que le zombie est incohérent (« The Unimagined Preposterousness of Zombies », 1995) ; chez lui, le thème est critique. Voir « Conscience, qualia et phénoménologie », sections sur les zombies et sur Dennett.",
        },
        { b: "h", t: "Un argument éthique et sa forme" },
        {
          b: "p",
          t: "L'article avance, à propos de la démence et de l'embryon, un argument de conséquences : selon la conception computationnelle poussée jusqu'au paradoxe, un dément n'est rien de plus qu'un ordinateur qui a un problème irréversible d'unité centrale, et l'embryon un « sac à cellules » où le programme cognitif n'est pas encore installé. On conçoit les conséquences éthiques. Sa forme est celle d'un **modus tollens** moral, une réduction à l'absurde éthique.",
        },
        {
          b: "argument",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "p : « l'esprit n'est qu'un programme » ; q : « un dément n'est qu'un ordinateur défaillant et un embryon un support sans programme ». Si p alors q ; or non q (cette conséquence est inacceptable) ; donc non p. Le schéma est valide : voir « Arguments valides et sophismes formels » (logique « Logique propositionnelle »).",
        },
        {
          b: "p",
          t: "Le schéma est valide, mais sa solidité dépend de ses prémisses, et il faut en examiner deux. **La première** (si p, alors q) est contestable : le fonctionnaliste peut répondre que la valeur d'une personne ne dépend pas de l'état actuel de son programme (la dignité attachée à l'espèce, ou aux capacités potentielles, ne s'éteint pas avec un dysfonctionnement). La conséquence est introduite par une prémisse de pont non écrite : « la valeur morale d'un être dépend du bon fonctionnement actuel de son programme ». **La seconde** (non q) est présentée comme moralement inacceptable. Or déduire qu'une thèse est *fausse* de ce qu'elle a des conséquences *inacceptables* est le sophisme de l'**appel aux conséquences** (*argumentum ad consequentiam*) : l'inconfort d'une conclusion n'en fait pas la fausseté. L'argument devient légitime si la conséquence est elle-même une proposition fausse ou absurde, qu'on peut établir par ailleurs (par exemple : le dément n'est évidemment pas un objet). Voir « Les sophismes : les reconnaître, y répondre » (logique « Argumentation formelle »), et « Les schémas d'argumentation, un par un » pour l'argument par les conséquences en général. Le statut moral de l'embryon est un sujet à part, traité dans « Justice, droits, responsabilité et éthique appliquée » (domaine « Morale et métaéthique »).",
        },
        {
          b: "histoire",
          titre: "Une analogie risquée : le darwinisme social",
          t: "Pour appuyer ce risque, l'auteur cite Enzo Traverso (*La violence nazie : une généalogie européenne*, 2002) : une simplification et une déformation des thèses darwiniennes ont contribué à la genèse des totalitarismes du XXe siècle, en particulier du nazisme. Le **darwinisme social** (Herbert Spencer, qui forge en 1864 l'expression « survie du plus apte ») et l'**eugénisme** (le mot est de Francis Galton, 1883) ont en effet fait un usage idéologique d'une théorie biologique, et Darwin lui-même n'a pas formulé de programme eugéniste. **Mais l'analogie ne prouve rien sur les neurosciences actuelles** : que des idées scientifiques aient été détournées ne dit pas que celles-ci le seront, ni dans quelle mesure. C'est l'avis de l'auteur, qu'il faut lire comme une mise en garde, non comme un résultat. Elle rejoint pourtant le thème de la **responsabilité**.",
        },
        {
          b: "p",
          t: "Hans Jonas (*Le principe responsabilité*, 1979) a proposé de penser l'éthique d'une technique qui multiplie notre pouvoir : agis de telle sorte que les effets de ton action soient compatibles avec la permanence d'une vie authentiquement humaine sur terre. Appliqué aux neurosciences (imagerie utilisée pour juger une personne, neuroprothèses, usage de la « neuro-explication » dans le diagnostic), ce principe invite à ne jamais confondre ce que la technique permet de mesurer avec ce qu'une personne est. C'est à ce niveau que l'avertissement de Vion-Dury garde sa portée.",
        },
        {
          b: "retenir",
          t: [
            "Trois héritages du cognitivisme : cerveau-ordinateur, paradigme informationnel, modularité ; problème principal : local ou global.",
            "Mystérianisme (McGinn, 1989) : le problème corps-esprit est peut-être hors de notre portée (clôture cognitive) ; l'argument établit une possibilité, il est difficilement falsifiable, et l'analogie du singe est faible.",
            "Humilité, mystérianisme, scepticisme et scientisme sont quatre choses différentes.",
            "Appel aux conséquences : valide comme modus tollens, fragile comme preuve de fausseté ; il faut vérifier la prémisse de pont et la fausseté de la conséquence.",
            "Le zombie est de Chalmers ; Dennett le critique.",
            "L'analogie avec le darwinisme social est une mise en garde, non une démonstration ; Jonas offre un cadre de responsabilité.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "n1-postulats", niveau: 1, notions: ["postulats"], type: "qcm",
      question: "Selon Vion-Dury, sur quels deux postulats se sont construites les sciences cognitives ?",
      options: [
        o("Le physicalisme et le cognitivisme.", "Tout ce qui existe est matériel, et penser c'est calculer sur des symboles : ce sont les deux postulats que l'article met en question.", true),
        o("Le dualisme et le béhaviorisme.", "Le dualisme est rejeté par la majorité des chercheurs du domaine, et le cognitivisme est né d'une révision du béhaviorisme."),
        o("L'idéalisme et le connexionnisme.", "Le connexionnisme est une étape ultérieure et amendée, non un postulat fondateur ; l'idéalisme n'est pas en cause."),
        o("Le fonctionnalisme et l'énactivisme.", "L'énaction est une alternative aux postulats, non un postulat des sciences cognitives."),
      ],
    },
    {
      id: "n1-vrai-science", niveau: 1, notions: ["postulats"], type: "vraifaux",
      affirmation: "Selon Vion-Dury, si les sciences cognitives sont de vraies sciences, elles n'appellent aucune interrogation philosophique.",
      juste: false,
      pourquoi: "Même scientifiques, elles reposent sur des présupposés philosophiques (physicalisme, cognitivisme) qu'il faut examiner : être une science n'ôte pas à une discipline ses postulats.",
    },
    {
      id: "n1-traitement", niveau: 1, notions: ["traitement"], type: "qcm",
      question: "Que signifie « traitement de l'information » pour un neurobiologiste ?",
      options: [
        o("Une chaîne de relations causales entre objets matériels (cellules, molécules).", "C'est le sens des neurosciences : un influx, un neurotransmetteur, un potentiel modifié.", true),
        o("Une transformation de symboles selon des règles.", "C'est le sens des sciences cognitives, pas celui du neurobiologiste, même si les laboratoires les mélangent."),
        o("Un calcul exécuté par un programme enregistré.", "C'est une version du cognitivisme, étrangère au sens biologique."),
        o("La mesure d'un message en bits.", "C'est la théorie de Shannon, qui mesure une quantité sans dire la nature des événements."),
      ],
    },
    {
      id: "n1-traitement-vf", niveau: 1, notions: ["traitement"], type: "vraifaux",
      affirmation: "En sciences cognitives, « traiter l'information » veut dire transformer des symboles selon des règles.",
      juste: true,
      pourquoi: "C'est le sens computationnel du mot : un calcul défini par ce qu'il fait, non par ce qui le réalise. Le piège est de le confondre avec le sens causal des neurosciences.",
    },
    {
      id: "n1-shannon-bits", niveau: 1, notions: ["information"], type: "nombre",
      question: "Une source émet l'un de 16 messages également probables. Combien de bits d'information produit-elle (au sens de Shannon) ?",
      reponse: 4,
      pourquoi: "Il faut 4 chiffres binaires pour distinguer 16 cas, puisque 16 = 2⁴ : le logarithme en base 2 de 16 vaut 4.",
    },
    {
      id: "n1-shannon-sens", niveau: 1, notions: ["information"], type: "qcm",
      question: "La théorie de Shannon (1948) mesure-t-elle la signification d'un message ?",
      options: [
        o("Non : elle mesure seulement la quantité d'information.", "Une suite de lettres au hasard et un vers de même longueur peuvent exiger autant de bits : le sens est une autre notion.", true),
        o("Oui : plus le message a de sens, plus il a de bits.", "La quantité de Shannon dépend de la probabilité du message, non de sa signification."),
        o("Oui, mais seulement pour les messages en langage naturel.", "La théorie est indifférente à la nature des signes."),
        o("Elle ne mesure rien : c'est une théorie qualitative.", "Elle est au contraire quantitative, avec le bit pour unité."),
      ],
    },
    {
      id: "n1-synapses", niveau: 1, notions: ["cerveau"], type: "nombre",
      question: "Un neurone pyramidal du cortex reçoit en moyenne de l'ordre de 10 000 synapses. Combien de synapses reçoivent, au total, 1 000 de ces neurones ?",
      reponse: 10000000,
      pourquoi: "1 000 × 10 000 = 10 000 000, soit 10⁷.",
    },
    {
      id: "n1-damasio-descartes", niveau: 1, notions: ["damasio"], type: "qcm",
      question: "Que reproche Damasio à Descartes dans *L'erreur de Descartes* ?",
      options: [
        o("D'avoir séparé la raison de l'émotion et du corps.", "Pour Damasio, le raisonnement et la décision dépendent des émotions et des signaux du corps (marqueurs somatiques).", true),
        o("D'avoir nié l'existence de l'âme.", "Descartes la maintient : c'est un dualiste."),
        o("D'avoir préféré l'expérience à la raison.", "Descartes est rationaliste ; ce n'est pas l'objet du reproche."),
        o("D'avoir ignoré les neurones.", "Le neurone n'est pas identifié au XVIIe siècle ; le reproche est philosophique."),
      ],
    },
    {
      id: "n1-mcginn", niveau: 1, notions: ["cloture"], type: "qcm",
      question: "Quel auteur soutient que le problème corps-esprit dépasse peut-être les capacités cognitives de notre espèce ?",
      options: [
        o("Colin McGinn.", "Dans « Can We Solve the Mind-Body Problem? » (1989), il parle de clôture cognitive.", true),
        o("Gerald Edelman.", "Edelman propose une théorie biologique de la conscience, sans thèse de clôture."),
        o("René Thom.", "Thom est le théoricien des catastrophes."),
        o("Tim van Gelder.", "Van Gelder défend l'hypothèse dynamiciste."),
      ],
    },
    // ── niveau 2
    {
      id: "n2-correlat-vf", niveau: 2, notions: ["correlats"], type: "vraifaux",
      affirmation: "Trouver un corrélat neuronal de la vision consciente résout le problème difficile de la conscience.",
      juste: false,
      pourquoi: "Un corrélat dit ce qui accompagne l'expérience, non pourquoi elle est vécue : corrélation et explication sont deux choses.",
    },
    {
      id: "n2-correlat-min", niveau: 2, notions: ["correlats"], type: "qcm",
      question: "Pour Chalmers (2000), qu'est-ce qu'un corrélat neuronal de la conscience ?",
      options: [
        o("Le système neuronal minimal dont l'état suffit à un état de conscience donné.", "C'est la précision de Chalmers : minimal et suffisant.", true),
        o("L'ensemble du cerveau actif pendant l'éveil.", "Ce serait trop large : on cherche ce qui est minimal."),
        o("Un neurone unique, appelé neurone de la conscience.", "Aucune thèse sérieuse ne le soutient."),
        o("La décharge électrique mesurée à 40 hertz.", "Les oscillations gamma sont un candidat étudié (Crick et Koch), non la définition."),
      ],
    },
    {
      id: "n2-watt", niveau: 2, notions: ["dynamicisme"], type: "qcm",
      question: "Que montre, pour van Gelder, l'exemple du régulateur centrifuge de Watt ?",
      options: [
        o("Qu'un système peut réguler sans représentation ni calcul symbolique.", "Le régulateur maintient la vitesse par des équations de variables couplées ; c'est l'exemple qui soutient l'hypothèse dynamiciste.", true),
        o("Que la régulation exige un programme enregistré.", "C'est le contraire : le régulateur n'exécute aucun algorithme."),
        o("Que toute machine est un ordinateur.", "L'exemple vise à montrer qu'un système non computationnel peut accomplir une tâche."),
        o("Que le cerveau est une machine à vapeur.", "L'analogie est conceptuelle, non anatomique."),
      ],
    },
    {
      id: "n2-edelman-piliers", niveau: 2, notions: ["edelman"], type: "qcm",
      question: "Quels sont les trois piliers de la théorie de la sélection des groupes neuronaux d'Edelman ?",
      options: [
        o("Sélection développementale, sélection expérientielle, réentrée.", "C'est la structure de la théorie : un répertoire varié se forme, l'expérience trie, et la réentrée coordonne.", true),
        o("Plasticité, myélinisation, ramification des dendrites.", "Ce sont les trois traces anatomiques de l'apprentissage, non les piliers d'Edelman."),
        o("Proto-soi, soi central, soi autobiographique.", "C'est le schéma de Damasio."),
        o("Attracteur, bifurcation, chaos.", "Ce sont des notions de la théorie des systèmes dynamiques."),
      ],
    },
    {
      id: "n2-connex-lectures", niveau: 2, notions: ["implementation"], type: "qcm",
      question: "Quelles sont les deux lectures du connexionnisme rapportées dans ce chapitre ?",
      options: [
        o("Rival du cognitivisme (Smolensky), ou théorie de son implémentation (Fodor et Pylyshyn).", "C'est l'enjeu : le connexionnisme remplace-t-il le cognitivisme ou en explique-t-il la réalisation ?", true),
        o("Théorie du cerveau, ou théorie de l'âme.", "Ce n'est pas l'alternative débattue."),
        o("Version forte, ou version faible de l'IA (Searle).", "C'est la distinction de la chambre chinoise, sur un autre sujet."),
        o("Théorie des réseaux, ou théorie des catastrophes.", "Elles relèvent de problématiques voisines mais distinctes."),
      ],
    },
    {
      id: "n2-formaliser-dilemme", niveau: 2, notions: ["postulats"], type: "formaliser",
      phrase: "Les sciences cognitives sont de simples sciences expérimentales, ou leur formulation recèle un enjeu philosophique (les deux cas ne s'excluent pas).",
      dictionnaire: { p: "les sciences cognitives sont de simples sciences expérimentales", q: "leur formulation recèle un enjeu philosophique" },
      attendue: "p ∨ q",
      explication: "C'est une disjonction inclusive, comme le dit la parenthèse : une science authentique peut reposer sur des présupposés philosophiques. Une disjonction exclusive ⊕ rendrait le dilemme plus fort qu'il n'est.",
    },
    {
      id: "n2-modulariste", niveau: 2, notions: ["localisme"], type: "qcm",
      question: "Un chercheur admet des modules fonctionnels répartis sur plusieurs régions du cerveau, sans en loger aucun dans un endroit précis. Comment le décrire ?",
      options: [
        o("Modulariste sans être localiste.", "Il admet des systèmes spécialisés (modularité) mais non une localisation précise : les deux hypothèses sont indépendantes.", true),
        o("Localiste sans être modulariste.", "Il faudrait des régions spécialisées sans module : c'est l'inverse."),
        o("Localiste et modulariste.", "Il refuse l'idée de localisation précise."),
        o("Ni l'un ni l'autre.", "Il admet bien des modules fonctionnels."),
      ],
    },
    {
      id: "n2-james", niveau: 2, notions: ["associationnisme"], type: "qcm",
      question: "Qui critique la composition des états de conscience à partir d'idées simples, au nom d'un flux continu ?",
      options: [
        o("William James, dans les *Principles of Psychology* (1890).", "Il critique la « poussière mentale » et décrit la conscience comme un flux.", true),
        o("David Hume, dans le *Traité de la nature humaine*.", "Hume est un des fondateurs de l'associationnisme."),
        o("David Hartley, dans *Observations on Man*.", "Hartley est lui aussi associationniste."),
        o("Donald Hebb, dans *The Organization of Behavior*.", "Hebb propose la règle d'association des neurones, non la critique de l'associationnisme des idées."),
      ],
    },
    {
      id: "n2-hebb", niveau: 2, notions: ["associationnisme"], type: "vraifaux",
      affirmation: "La règle de Hebb (1949) est une règle d'association : deux neurones actifs ensemble voient leur connexion se renforcer.",
      juste: true,
      pourquoi: "C'est le principe de la plasticité synaptique. Il rend ironique le reproche de Fodor : un principe d'association est au cœur de la neurobiologie de l'apprentissage.",
    },
    {
      id: "n2-conseq", niveau: 2, notions: ["ethique"], type: "qcm",
      question: "Lequel de ces raisonnements est un appel aux conséquences (*argumentum ad consequentiam*) ?",
      options: [
        o("« Si l'esprit n'est qu'un programme, un dément n'est qu'un ordinateur défaillant ; c'est inacceptable ; donc l'esprit n'est pas qu'un programme. »", "On conclut à la fausseté d'une thèse parce que ses conséquences sont inacceptables, sans montrer qu'elles sont fausses.", true),
        o("« Si le régulateur régule sans symboles, alors la régulation n'exige pas de symboles ; or il régule sans symboles. »", "C'est un raisonnement sur un exemple, sans appel aux conséquences morales."),
        o("« Un neurone pyramidal a 10 000 synapses ; mille neurones en ont donc dix millions. »", "C'est un calcul."),
        o("« Shannon mesure des quantités ; donc il ne mesure pas des sens. »", "C'est une inférence sur le contenu de la théorie, non sur ses conséquences."),
      ],
    },
    // ── niveau 3
    {
      id: "n3-conseq-conditionnel", niveau: 3, notions: ["ethique"], type: "formaliser",
      phrase: "Si l'esprit n'est qu'un programme, alors un embryon est un support sans programme.",
      dictionnaire: { p: "l'esprit n'est qu'un programme", q: "un embryon est un support sans programme" },
      attendue: "p → q",
      explication: "C'est la première prémisse de l'argument éthique de l'article : un conditionnel dont l'antécédent est la thèse critiquée.",
    },
    {
      id: "n3-validite-conseq", niveau: 3, notions: ["ethique"], type: "validite",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
      consigne: "Soit $p$ : « l'esprit n'est qu'un programme » ; $q$ : « un dément n'est qu'un ordinateur défaillant et un embryon un support sans programme ». L'argument ci-dessous est-il valide ?",
      explication: "Oui : c'est un modus tollens. Si $p$ était vrai, $q$ le serait ; or $q$ est faux (ou jugé inacceptable) ; donc $p$ est faux. La validité ne dit rien de la vérité des prémisses : l'appel aux conséquences se joue dans la seconde.",
    },
    {
      id: "n3-validite-fecondite", niveau: 3, notions: ["postulats"], type: "validite",
      premisses: ["p → q", "q"],
      conclusion: "p",
      consigne: "Soit $p$ : « les postulats du programme (physicalisme, cognitivisme) sont vrais » ; $q$ : « le programme est fécond ». Le raisonnement « si les postulats sont vrais, le programme est fécond ; il est fécond ; donc ses postulats sont vrais » est-il valide ?",
      explication: "Non : c'est l'affirmation du conséquent. Contre-modèle : $p$ faux, $q$ vrai ; un programme peut être fécond avec des postulats faux (c'est l'instrumentalisme méthodologique). L'auteur a raison de dire que la fécondité ne prouve pas la vérité des postulats.",
    },
    {
      id: "n3-immateriel", niveau: 3, notions: ["immateriel"], type: "qcm",
      question: "Quelle est l'objection principale au paradoxe de l'information (aboutissement du réductionnisme et dimension immatérielle) ?",
      options: [
        o("L'information est toujours portée par un support physique ; son immatérialité est celle d'une abstraction, comme un nombre.", "L'objection dissout en partie la prétention à l'immatérialité substantielle, tout en laissant la question de ce qu'est une structure abstraite réalisée.", true),
        o("L'information n'existe pas.", "On ne la nie pas : les bits se mesurent."),
        o("L'information est plus matérielle que la matière.", "L'objection ne dit pas cela."),
        o("Wiener n'a jamais parlé d'information.", "Wiener a placé l'information à côté de la matière et de l'énergie."),
      ],
    },
    {
      id: "n3-axone-vf", niveau: 3, notions: ["cerveau"], type: "vraifaux",
      affirmation: "Les axones conduisent l'information sous forme d'un courant d'électrons, comme un fil électrique.",
      juste: false,
      pourquoi: "L'axone conduit un potentiel d'action, c'est-à-dire un déplacement d'ions à travers la membrane (modélisé par Hodgkin et Huxley, 1952). On parle d'influx nerveux, non de courant électronique.",
    },
    {
      id: "n3-inference-inverse", niveau: 3, notions: ["localisme"], type: "qcm",
      question: "Pourquoi l'inférence inverse (« l'aire A est active, donc le processus P a eu lieu ») est-elle fragile ?",
      options: [
        o("Parce que la même aire est recrutée par de nombreux processus différents.", "Sans exclusivité du recrutement, l'inférence est une affirmation du conséquent (Poldrack, 2006).", true),
        o("Parce que l'imagerie fonctionnelle est sans lien avec l'activité du cerveau.", "Le signal est lié à l'activité, indirectement ; le problème est l'inférence, non l'absence de lien."),
        o("Parce que les aires sont toutes inactives au repos.", "Elles ne sont pas inactives au repos."),
        o("Parce que Gall avait déjà raison.", "Gall n'est pas la question ; il s'agit d'une règle d'inférence."),
      ],
    },
    {
      id: "n3-bechtel", niveau: 3, notions: ["dynamicisme"], type: "qcm",
      question: "Quelle objection (Bechtel, 1998) fait-on à l'usage du régulateur de Watt contre la représentation ?",
      options: [
        o("L'écartement des bras covarie avec la vitesse et sert à la réguler : il joue en un sens faible le rôle d'une représentation.", "L'objection vise à ôter son tranchant à l'exemple : la distinction avec une représentation est moins nette qu'on le dit.", true),
        o("Le régulateur n'existait pas du temps de Watt.", "Le régulateur centrifuge de Watt est de la fin du XVIIIe siècle."),
        o("Il fonctionne grâce à un programme caché.", "Rien ne l'indique."),
        o("Il s'explique par des équations algébriques simples.", "Maxwell le décrit par des équations différentielles."),
      ],
    },
    {
      id: "n3-ploton", niveau: 3, notions: ["damasio"], type: "qcm",
      question: "Dans le modèle de Ploton, dans quel plan faut-il classer « un patient sans langage sourit à la musique » ?",
      options: [
        o("Le plan affectif.", "Attachement, plaisir, humeur : un fonctionnement préverbal et précognitif, qui se maintient quand le plan cognitif est altéré.", true),
        o("Le plan cognitif.", "Il suppose des opérations logiques et le langage."),
        o("Le plan psychobiologique.", "Il concerne les grands équilibres biologiques et l'expression des gènes."),
        o("Le plan subjectif.", "Ce plan relève des fantasmes et du travail associatif ; ici, la réaction est directe et préverbale."),
      ],
    },
    {
      id: "n3-quantique-vf", niveau: 3, notions: ["quantique"], type: "vraifaux",
      affirmation: "Une « cognition quantique » (modèle quantique des jugements) suppose que le cerveau soit un système quantique au sens physique.",
      juste: false,
      pourquoi: "La cognition quantique emploie le formalisme (probabilités quantiques) comme modèle, sans dire que le cerveau est un système quantique ; c'est le « cerveau quantique » qui fait cette hypothèse physique.",
    },
    {
      id: "n3-homme-neuronal", niveau: 3, notions: ["edelman"], type: "nombre",
      question: "En quelle année Changeux publie-t-il *L'Homme neuronal* ? (Certaines notes bibliographiques écrivent 1980 : c'est une erreur.)",
      reponse: 1983,
      pourquoi: "L'ouvrage paraît en 1983 chez Fayard.",
    },
    {
      id: "n3-catastrophes", niveau: 3, notions: ["dynamicisme"], type: "nombre",
      question: "Combien de catastrophes élémentaires la théorie de Thom distingue-t-elle, pour les systèmes dérivant d'un potentiel et gouvernés par au plus quatre paramètres ?",
      reponse: 7,
      pourquoi: "Le pli, la fronce, la queue d'aronde, le papillon et trois ombilics (hyperbolique, elliptique, parabolique) : sept en tout.",
    },
    // ── niveau 4
    {
      id: "n4-musique-validite", niveau: 4, notions: ["musique"], type: "validite",
      premisses: ["p → ¬q", "q"],
      conclusion: "¬p",
      consigne: "Soit $p$ : « toute pensée est linguistique » ; $q$ : « il existe une pensée musicale non verbale ». Première prémisse : si toute pensée est linguistique, alors il n'existe pas de pensée musicale non verbale. Le schéma de l'argument de la musique est-il valide ?",
      explication: "Oui : de $q$ et de $p → ¬q$, on tire $¬p$ (modus tollens, puisque $¬¬q$ équivaut à $q$). La discussion porte sur la vérité de $q$ et sur le sens de « non verbal » (objection du mentalais musical), non sur la forme.",
    },
    {
      id: "n4-musique-premisse", niveau: 4, notions: ["musique"], type: "qcm",
      question: "L'objection (ii) « la musique est syntaxique » (Lerdahl et Jackendoff, 1983) attaque principalement quelle prémisse de l'argument de la musique ?",
      options: [
        o("(P3) : la pensée musicale ne se réduit pas à du langage.", "Si la musique a une syntaxe hiérarchique comme le langage, elle partage peut-être des ressources avec lui : P3 est contestée.", true),
        o("(P1) : selon le cognitivisme, la pensée est propositionnelle.", "P1 décrit le cognitivisme ; l'objection ne le conteste pas."),
        o("(P2) : il existe des dissociations cliniques.", "Les faits cliniques ne sont pas niés par l'objection ; leur interprétation, si."),
        o("(C) : la thèse « toute pensée est linguistique » est fausse.", "C'est la conclusion, qui ne se réfute pas sans atteindre une prémisse."),
      ],
    },
    {
      id: "n4-dilemme-validite", niveau: 4, notions: ["postulats"], type: "validite",
      premisses: ["p ∨ q", "p → r", "q → s"],
      conclusion: "r ∨ s",
      consigne: "Soit $p$ : « les sciences cognitives sont des sciences comme la thermodynamique » ; $q$ : « leur formulation recèle un enjeu philosophique ou éthique » ; $r$ : « il n'y a rien à craindre » ; $s$ : « il faut examiner leur programme philosophique ». Le dilemme est-il valide ?",
      explication: "Oui : c'est un dilemme constructif. Dans le cas $p$, on a $r$, donc $r ∨ s$ ; dans le cas $q$, on a $s$, donc $r ∨ s$. La conclusion est faible : elle ne dit pas quel terme est le bon.",
    },
    {
      id: "n4-decoherence", niveau: 4, notions: ["quantique"], type: "qcm",
      question: "Quelle est l'objection principale de Tegmark (2000) au modèle quantique de la conscience de Penrose et Hameroff ?",
      options: [
        o("La décohérence détruit les superpositions dans un cerveau chaud et humide, en des temps très inférieurs à ceux des processus neuronaux.", "Les temps de décohérence estimés (10⁻¹³ à 10⁻²⁰ s) sont bien plus courts que les durées neuronales.", true),
        o("Les microtubules n'existent pas dans les neurones.", "Les microtubules existent ; c'est leur rôle quantique qui est en cause."),
        o("Le théorème de Gödel interdit tout calcul quantique.", "L'argument gödélien de Penrose est une autre question."),
        o("La conscience est trop rapide pour être mesurée.", "Ce n'est pas l'argument de Tegmark."),
      ],
    },
    {
      id: "n4-mcginn-portee", niveau: 4, notions: ["cloture"], type: "qcm",
      question: "Que peut établir, au mieux, l'argument « tout organisme a des limites ; un singe ne fait pas de mécanique quantique ; donc le problème corps-esprit peut dépasser l'homme » ?",
      options: [
        o("La possibilité que le problème soit hors de notre portée.", "Des limites propres à une espèce montrent qu'il peut exister des problèmes hors de portée, non que celui-ci le soit.", true),
        o("Que le problème est effectivement hors de notre portée.", "Il faudrait des raisons propres au cas, que l'argument n'apporte pas."),
        o("Que le problème est insoluble.", "McGinn lui-même soutient qu'il a une solution que nous ne concevons pas."),
        o("Que la science est inutile.", "L'argument ne dit rien de la valeur de la science."),
      ],
    },
    {
      id: "n4-info-ame", niveau: 4, notions: ["immateriel"], type: "qcm",
      question: "Pourquoi serait-il imprudent de lire l'immatérialité de l'information comme une preuve de l'âme ?",
      options: [
        o("Parce que l'information est une structure portée par un support (un accident, en termes de kalām), non une substance subsistante.", "L'immatérialité d'une abstraction ne montre pas l'existence d'une substance spirituelle.", true),
        o("Parce que l'information est matérielle comme une pierre.", "Elle n'est pas une chose matérielle ordinaire."),
        o("Parce que la science a prouvé que l'âme n'existe pas.", "La science n'a pas prouvé cela ; on parle d'une erreur de catégorie."),
        o("Parce que Wiener était matérialiste.", "L'argument ne tient pas à la métaphysique de Wiener."),
      ],
    },
    {
      id: "n4-dissociation", niveau: 4, notions: ["localisme"], type: "qcm",
      question: "Pourquoi la méthode des doubles dissociations est-elle discutée par Vion-Dury ?",
      options: [
        o("Parce qu'elle n'est valide que sous l'hypothèse de la modularité de l'esprit.", "Si l'esprit n'est pas modulaire, séparer deux fonctions par des dissociations ne prouve pas l'existence de deux systèmes.", true),
        o("Parce qu'elle ne peut s'appliquer à aucun patient.", "Elle s'applique, et c'est la méthode classique."),
        o("Parce qu'elle prouve le dualisme.", "Elle ne dit rien du dualisme."),
        o("Parce qu'elle date de Gall.", "Elle date de Teuber (1955)."),
      ],
    },
    // ── niveau 5
    {
      id: "n5-pont", niveau: 5, notions: ["ethique"], type: "qcm",
      question: "Dans l'argument « si l'esprit n'est qu'un programme, un dément n'est qu'un ordinateur défaillant ; c'est inacceptable ; donc non », quelle prémisse implicite le fonctionnaliste peut-il contester ?",
      options: [
        o("Que la valeur morale d'un être dépend du bon fonctionnement actuel de son programme.", "C'est la prémisse de pont non écrite ; le fonctionnaliste peut rattacher la dignité à l'espèce ou aux capacités potentielles, ce qui désamorce l'argument.", true),
        o("Que le dément existe.", "Personne ne le conteste."),
        o("Que le modus tollens est une règle valide.", "Il l'est."),
        o("Que l'on parle d'un ordinateur.", "La comparaison est dans l'antécédent ; la contestation porte sur ce qu'on en tire moralement."),
      ],
    },
    {
      id: "n5-date-fodor", niveau: 5, notions: ["implementation"], type: "vraifaux",
      affirmation: "L'article « Connectionism and Cognitive Architecture » de Fodor et Pylyshyn, qui lit le connexionnisme comme théorie d'implémentation, date de 2003.",
      juste: false,
      pourquoi: "Il paraît dans *Cognition* en 1988. 2003 est l'année de la traduction française de *L'esprit, ça ne marche pas comme ça* de Fodor (original 2000), ce que la source confond.",
    },
    {
      id: "n5-bivalence", niveau: 5, notions: ["quantique"], type: "qcm",
      question: "L'article rapproche l'invalidation de la bivalence en mécanique quantique de l'oxymore (« cette obscure clarté »). Quelle est la bonne analyse ?",
      options: [
        o("Ce sont deux faits distincts : le théorème de Kochen et Specker porte sur les valeurs des observables, l'oxymore est une figure de style qui ne viole pas la non-contradiction.", "L'un est un résultat de physique, l'autre un jeu sur deux sens d'un mot ; les rapprocher confond les niveaux.", true),
        o("L'oxymore prouve que la mécanique quantique est vraie.", "Une figure de style ne prouve rien en physique."),
        o("La mécanique quantique prouve que la logique classique est fausse partout.", "Elle montre une limite pour les valeurs de certains observables, pas la fausseté de la logique en général."),
        o("Les deux sont la même chose parce qu'elles parlent de contraires.", "Ressemblance de surface : les structures sont différentes."),
      ],
    },
  ],
};
