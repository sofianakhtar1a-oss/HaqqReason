import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[]): Exercice => ({ id, niveau, notions, type: "qcm", question, options });
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });
const nb = (id: string, niveau: Niv, notions: string[], question: string, reponse: number, pourquoi: string): Exercice => ({ id, niveau, notions, type: "nombre", question, reponse, pourquoi });
const val = (id: string, niveau: Niv, notions: string[], premisses: string[], conclusion: string, explication: string): Exercice => ({ id, niveau, notions, type: "validite", premisses, conclusion, explication });

export const acceptabiliteRationnelle: Chapitre = {
  id: "acceptabilite-rationnelle",
  titre: "L'acceptabilité rationnelle : vraisemblance et critère de préférence",
  resume:
    "La solution de Panis au conflit entre la prétention à l'universalité et la finitude, étudiée comme une notion de théorie de la connaissance : la proposition « acceptable compte tenu des positions connues » (deux niveaux d'acceptabilité, positions connues et cohérentisme, locutions modératrices, régression des justifications), le probable, le possible et l'incertain, l'acceptabilité rationnelle face à la vérité (Putnam, Rorty, Habermas), l'absence d'objection et la vraisemblance, la vérisimilitude et le comparatif, les positions concurrentes et l'incommensurabilité, l'acceptabilité, la croyance et l'action (le pari de Pascal), l'enquête de Peirce et de Dewey. Le critère de préférence lui-même est exposé dans la logique « argumentation ».",
  notions: [
    { id: "niveaux", nom: "Deux niveaux d'acceptabilité : universelle, et rationnelle aujourd'hui" },
    { id: "connues", nom: "« Positions connues » : définition, équivalences, « tout au plus », rejet du cohérentisme" },
    { id: "locutions", nom: "Locutions modératrices, propositions hypothétiques et régression des justifications" },
    { id: "probable", nom: "Probable, possible, incertain : le probable ordinaire et la probabilité mathématique" },
    { id: "verite", nom: "Acceptabilité rationnelle et vérité : Putnam, Rorty, Habermas, propriétés et statut du concept" },
    { id: "objection", nom: "Validité, absence d'objection, objections sur la position et sur l'acceptation" },
    { id: "vraisemblance", nom: "La vraisemblance : définition, concurrentes, deux espèces" },
    { id: "verisimilitude", nom: "Vérisimilitude simple, superlatif et comparatif" },
    { id: "comparatif", nom: "Le comparatif comme prétention : primauté, validité redéfinie, bivalence du code meilleur / non meilleur" },
    { id: "concurrence", nom: "Positions concurrentes, même sujet et même point de vue, descriptions équivalentes" },
    { id: "incommensurabilite", nom: "Incommensurabilité, traduction et autoréfutations ; critères communs" },
    { id: "action", nom: "Acceptabilité, croyance et action : perception, objection sociologique, pari de Pascal" },
    { id: "enquete", nom: "Enquête, fixation des croyances et assertabilité garantie (Peirce, Dewey)" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "positions-connues",
      titre: "Proposition P' : « compte tenu des positions connues »",
      blocs: [
        {
          b: "p",
          t: "Deux chapitres précédents ont posé le problème. Le chapitre « La prétention à la validité et à l'universalité » montre que tout énoncé prétend être acceptable par tout être rationnel, en tout temps et en tout lieu ; le chapitre « Finitude cognitive et faillibilisme » montre qu'aucune procédure connue ne permet de satisfaire cette prétention de façon absolue. Le dilemme qui en résulte (soit on prétend à l'universalité et l'on est dogmatique, soit on y renonce et l'on se contredit ou l'on devient relativiste) est exposé dans la logique « argumentation », au chapitre « Justifier une thèse : de la preuve à la démonstration dialectique ». Ce chapitre-ci prend la solution de Panis comme une **notion de théorie de la connaissance** : qu'est-ce qu'être *rationnellement acceptable* quand on est fini, et en quoi cela diffère-t-il du probable, du vrai, du cohérent, du cru ?",
        },
        {
          b: "p",
          t: "Pour ne pas répéter ce qui est dit ailleurs, retiens la division du travail. Le **critère de préférence** (la position meilleure, l'objection, la réplique, le problème, l'indécidabilité, le statut de « vraisemblable » comparé à « vrai » et « valide ») est dans le chapitre « Justifier une thèse… » de la logique « argumentation » : on y renvoie chaque fois. On étudie ici ce qu'il devient comme **thèse épistémologique** : à quelle proposition précise prétend-on, face à quels autres candidats (le probable, la vérité idéale de Putnam, la cohérence), et que vaut l'idée devant les objections de Rorty, de Habermas, de Kuhn ou de Peirce.",
        },
        { b: "h", t: "L'échelle des prétentions modérées" },
        {
          b: "p",
          t: "Panis arrive à sa formule en essayant, l'une après l'autre, des prétentions de plus en plus modestes que celui qui affirme pourrait revendiquer à la place de l'universalité. Cette échelle est le fil de tout le chapitre : chaque palier est examiné dans une section, et tous sauf le dernier sont écartés.",
        },
        {
          b: "cartes",
          items: [
            { titre: "0. La validité absolue", t: "« P est acceptable par tout être rationnel, en tout temps et en tout lieu. » C'est la prétention à l'universalité, que la finitude interdit de soutenir." },
            { titre: "1. La vraisemblance ordinaire : « c'est probable »", t: "On affirme avec précaution, sans garantie. Elle est étudiée dans la section « Probable, possible, incertain »." },
            { titre: "2. La plus grande probabilité", t: "« P a plus de chances d'être vraie que ses concurrentes. » Même section : elle ne limite pas la prétention à l'universalité et devient superflue." },
            { titre: "3. La vérisimilitude", t: "P est proche de la vérité, au sens où elle garde des énoncés incontestés. Elle est examinée dans la section « Le comparatif ». Trop faible : elle laisse toutes les positions rivales sur le même plan." },
            { titre: "4. La plus grande vérisimilitude, au comparatif", t: "« P est plus vérisimilaire que les positions concurrentes connues. » C'est la prétention que Panis retient, parce qu'elle évite à la fois le dogmatisme et le relativisme." },
          ],
        },
        {
          b: "rem",
          titre: "« vraisemblable » : trois emplois à ne pas mêler",
          t: "Le mot « vraisemblance » a ici un sens technique, plus exigeant que l'usage courant. Dans la première marche de l'échelle, il désigne le « probable » du langage ordinaire. Plus loin (section « Absence d'objection et vraisemblance »), il désigne une position qui **ne rencontre aucune objection pertinente**. Dans la logique « argumentation », « vraisemblable » est comparé à « vrai » et à « valide ». Chaque fois, le contexte dit quel emploi est en jeu.",
        },
        { b: "h", t: "Où se loge exactement le conflit" },
        {
          b: "p",
          t: "Avant de modérer une prétention, il faut savoir ce qu'on modère. La prétention à l'universalité exige l'acceptabilité par **tout être rationnel, en tout lieu et en tout temps**. La finitude, elle, interdit d'adopter un point de vue qui engloberait tous les êtres rationnels possibles : on prétendrait connaître l'avenir et toutes les manières de raisonner qu'on n'a pas encore rencontrées, alors que l'avenir est imprévisible et que les lieux inconnus nous sont inconnus. Le litige est donc très localisé.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce que la finitude touche", t: "L'avenir et les lieux inconnus : on ne peut garantir qu'un argument nouveau, ou un être rationnel que nous ne connaissons pas, ne remettra pas en cause l'acceptation." },
            { titre: "Ce qu'elle ne touche pas", t: "Le présent et les lieux connus : sur les raisons effectivement avancées, sur les êtres rationnels effectivement rencontrés, on peut avoir un état des lieux fiable." },
          ],
        },
        {
          b: "def",
          titre: "acceptabilité universelle, acceptabilité rationnelle aujourd'hui",
          t: [
            "Une proposition est **universellement acceptable** quand tout être rationnel, en tout temps et en tout lieu, devrait l'accepter. C'est un statut absolu, que la finitude déclare **inaccessible comme certitude**.",
            "Elle est **rationnellement acceptable aujourd'hui** quand tous les êtres rationnels **actuellement connus** l'acceptent, ou l'accepteraient, une fois les raisons connues examinées. C'est un statut **accessible**, et la finitude ne le supprime pas.",
          ],
        },
        {
          b: "ex",
          titre: "le triangle euclidien et « 2 + 2 = 5 »",
          t: [
            "Panis illustre les deux statuts par deux phrases. « Dans la géométrie euclidienne, la somme des angles d'un triangle est égale à 180° » est acceptée aujourd'hui par tous ceux qui connaissent la question ; elle pourrait un jour être remise en cause (on ne peut l'exclure), sans que cela l'empêche d'être aujourd'hui rationnellement acceptable.",
            "À l'inverse, « Dans l'arithmétique classique, 2 + 2 = 5 » est rejetée aujourd'hui par tous. Panis note qu'on ne peut pas exclure que des êtres rationnels que nous ne connaissons pas la tiennent pour acceptable. C'est le sens de sa remarque : le rejet unanime d'aujourd'hui n'est pas un rejet de toujours et de partout.",
          ],
        },
        {
          b: "rem",
          titre: "une objection à garder en tête",
          t: "Le second exemple se discute. Dans l'arithmétique de Peano, « 2 + 2 = 4 » est un théorème : la phrase « 2 + 2 = 5 » y est réfutée par une dérivation, que n'importe quel être capable de la suivre doit reconnaître. Des êtres inconnus pourraient accepter un **autre système** (où « 2 », « + » ou « 5 » n'auraient pas le même sens), mais non cette phrase *dans ce système*. Il vaut donc mieux lire l'exemple comme un rappel prudent : l'acceptabilité d'une phrase dépend du cadre que l'on adopte, et l'on ne peut exclure qu'un cadre différent soit un jour jugé meilleur. Sur le rapport entre un énoncé et son cadre, voir le chapitre « Sens, référence, vérité et signification » (domaine « Philosophie du langage »).",
        },
        { b: "h", t: "La définition centrale" },
        {
          b: "def",
          titre: "prétendre à la validité sous finitude",
          t: [
            "Sous finitude, **prétendre à la validité**, c'est prétendre être **acceptable par tout être rationnel actuellement connu**, c'est-à-dire **rationnellement acceptable aujourd'hui**.",
            "Cette prétention n'est pas **dogmatique**, car elle est limitée aux êtres rationnels connus ; elle n'est pas **relativiste**, car elle exige l'accord de **tous** ces êtres et non de quelques-uns ; elle **s'applique à elle-même** sans se contredire, car dire qu'une proposition est rationnellement acceptable aujourd'hui ne prétend pas qu'elle le sera toujours : on peut la remettre en cause plus tard ou ailleurs sans autoriser sa contradictoire.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Acceptable par tout être rationnel connu", t: "La formule d'origine, qui parle des êtres." },
            { titre: "Acceptable compte tenu des raisons aujourd'hui avancées", t: "On passe des êtres aux raisons : un rejet rationnel se fait par de bonnes raisons ; un être rationnel ne rejette donc pas ce que les raisons connues ne permettent pas de rejeter." },
            { titre: "Acceptable compte tenu des positions actuellement connues", t: "On regroupe les raisons en positions (théories, thèses, objections). C'est la formule retenue : « compte tenu de C », où C désigne l'ensemble des positions connues." },
            { titre: "Sans objection qui remette en cause l'acceptation", t: "Le contenu opératoire : aucune objection pertinente connue ne s'oppose, pour l'instant, à l'accepter. Voir la section « Absence d'objection et vraisemblance »." },
          ],
        },
        {
          b: "piege",
          titre: "« au moins » ou « tout au plus » les êtres connus ?",
          t: "On peut objecter : si les êtres rationnels connus pouvaient un jour établir une vérité absolue, l'acceptation par tous ces êtres équivaudrait à l'universalité, et la limitation serait illusoire. L'objection lit la formule comme « prétendre à l'acceptation d'**au moins** tous les êtres rationnels connus » : une telle prétention ne limite rien et rejoint l'universalité. La formule de Panis doit se lire « **tout au plus** tous les êtres rationnels connus » : on ne prétend pas au-delà. Cette seconde lecture est la seule qui limite vraiment la prétention.",
        },
        { b: "h", t: "Que sont les « positions connues » ?" },
        {
          b: "p",
          t: "On pourrait croire qu'être acceptable compte tenu des positions connues, c'est s'accorder avec l'**information disponible**. Ce serait une version du **cohérentisme** (voir « Cohérentisme et non-contradiction » dans le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ») : une position est valide si elle s'accorde avec tout ce que nous admettons. Panis refuse cette réduction, et l'argument se met en forme.",
        },
        {
          b: "argument",
          premisses: ["c → t", "¬t"],
          conclusion: "¬c",
          legende: "$c$ : « la cohérence avec les données disponibles suffit à rendre une position acceptable » ; $t$ : « des théories contradictoires entre elles seraient toutes acceptables ». La première prémisse vient de la sous-détermination des théories par les observations : plusieurs théories incompatibles s'accordent avec les mêmes données. La seconde est le principe de non-contradiction : on ne peut accepter ensemble des positions contradictoires. La forme est un *modus tollens* valide ; tout se joue sur la première prémisse.",
        },
        {
          b: "ex",
          titre: "la tour et la rotation de la Terre",
          t: "Panis renvoie à Pierre Duhem (*La théorie physique, son objet, sa structure*, 1906) : le fait qu'une pierre lâchée du haut d'une tour tombe à son pied s'accorde aussi bien avec une Terre immobile qu'avec une Terre en rotation, pourvu qu'on ajuste le reste de la théorie. Les données ne départagent pas. Il faut donc faire entrer dans les « positions connues » non seulement les données, mais **les théories admises, les interprétations et les objections que les positions adverses adressent** : c'est la confrontation avec elles qui départage. Sur cette sous-détermination (thèse de Duhem et de Quine), voir le chapitre « Réfutabilité, démarcation et critique de la falsification » (domaine « Philosophie des sciences »).",
        },
        {
          b: "rem",
          titre: "même les règles d'inférence sont révisables",
          t: "Le cohérentisme classique place d'ordinaire les règles d'inférence hors de ce qu'on révise : on ajuste les croyances, non la logique. Panis range au contraire parmi « l'état actuel des connaissances » aussi bien les informations, les interprétations et les objections que **les règles de la logique ou de l'entendement**. Cette thèse rejoint ce que Quine a écrit sur la révisabilité de la logique (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », section sur la déduction). Pour une présentation du cohérentisme, Panis renvoie à Pascal Engel, *Précis de philosophie analytique* (2000).",
        },
        { b: "h", t: "Les locutions modératrices et les propositions hypothétiques" },
        {
          b: "p",
          t: "Le chapitre « Finitude cognitive et faillibilisme » dresse la liste des locutions que la finitude autorise (« dans l'état actuel des connaissances », « compte tenu des positions actuellement connues ») et de celles qu'elle exclut. On retient ici leur **fonction logique** : elles *limitent la prétention immanente* de la proposition, donc la rendent plus difficile à contester.",
        },
        {
          b: "def",
          titre: "locution modératrice",
          t: "Une **locution modératrice** est une expression qui, ajoutée à une proposition, réduit sa prétention : « si », « admettons que », « supposons que », « dans l'état actuel des connaissances », « compte tenu des positions actuellement connues », « ceci est au moins rationnellement acceptable aujourd'hui ». Plus la prétention est modeste, moins il y a de façons de la contester.",
        },
        {
          b: "ex",
          titre: "un ensemble à l'abri de toute contestation",
          t: "« Supposons que, si *A*, alors *B* ; or *A* ; donc *B*. » L'ensemble de ces trois phrases ne prétend rien d'autre que ce qui suit des suppositions : il est tellement modeste qu'on ne voit rien à lui opposer. Panis note de même que les propositions du type « si l'on admet les axiomes *x*, *y* et la règle *w*, alors *P* » peuvent être affirmées avec **certitude**, parce qu'elles restreignent déjà leur prétention : une certitude relative aux prémisses admises n'est pas une prétention à l'universalité.",
        },
        {
          b: "piege",
          titre: "universellement acceptable ne veut pas dire universellement valide",
          t: [
            "Les propositions ainsi tempérées sont **universellement acceptables** : il y en a, et la finitude ne s'y oppose pas, elle les **localise**. Mais leur existence ne règle rien. La question de fond est de savoir si la prétention à l'universalité propre à **toute prédication, indépendamment des locutions**, est légitime ou doit être tempérée. Les propositions hypothétiques ne suppriment pas la contradiction entre cette prétention et le fait de la finitude : elles l'évitent en ne disant presque rien.",
            "Une proposition tempérée est donc universellement acceptable sans que la prétention à l'universalité immanente aux prédications ait été légitimée.",
          ],
        },
        { b: "h", t: "Un énoncé sur l'acceptabilité peut-il être universellement valide ?" },
        {
          b: "p",
          t: "Panis aperçoit alors une possibilité. Soit la proposition P' : « compte tenu des positions C, la proposition P est rationnellement acceptable », ou « P est acceptée par tous les êtres rationnels connus au moment C ». Un exemple : « La proposition *Dans la géométrie euclidienne, la somme des angles d'un triangle est égale à 180°* est admise par la grande majorité des scientifiques actuels. » P' peut, elle, **prétendre à l'universalité** : elle n'affirme pas que *P* vaut en tout temps, mais que *P* est acceptable *relativement à C*, et cela, on peut le soutenir sans limite de temps. Le paradoxe est celui-ci : reconnaître qu'on ne peut satisfaire aujourd'hui la prétention à l'universalité de *P* la rend possible pour P'. Nier ce statut à P' reviendrait à dire que P' ne vaut que dans l'état actuel des connaissances, ce qui est précisément ce que dit P'.",
        },
        {
          b: "p",
          t: "On déplace donc l'universalité **du contenu à l'acceptabilité contextualisée**. Trois objections viennent aussitôt, que Panis examine l'une après l'autre.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "1. La régression des justifications",
              t: "Si P' (« P est acceptable aujourd'hui ») doit elle-même être justifiée, elle ne l'est qu'aujourd'hui ; il faudrait donc la justifier par une proposition de même forme (« « P est acceptable aujourd'hui » est acceptable aujourd'hui »), et ainsi de suite : on retombe dans le dilemme de la finitude. Réponse de Panis : la régression n'a pas lieu si P' est elle-même **universellement valide** ; or une validité universelle suffit, par définition, à justifier une position, ce qui arrête la série.",
            },
            {
              titre: "2. La redondance",
              t: "La locution « aujourd'hui acceptable » ne ferait qu'expliciter la prétention à la validité de P, comme si l'on écrivait « Cette proposition prétend à la validité » : il serait absurde de l'expliciter dans une autre proposition, donc il n'y a pas de régression. Réponse : cette conclusion écarterait à tort la possibilité que « P est aujourd'hui acceptable » soit universellement acceptable ; or la finitude ne l'exclut pas d'emblée (les procédures de preuve actuelles permettent de satisfaire pleinement à l'acceptation actuelle). Expliciter une prétention peut donc avoir un usage (on peut aussi s'en servir comme simple conjecture ou comme plaisanterie).",
            },
            {
              titre: "3. L'erreur possible",
              t: "Il y a toujours un risque d'erreur ou de négligence dans l'interprétation des positions connues et dans l'argumentation qui établit l'acceptabilité ; et « rationnellement acceptable » est loin d'être évident, puisque des positions réfutées peuvent l'être. Réponse : ces arguments invoquent l'**étourderie** du sujet, que le concept de finitude n'invoque pas ; elle est contingente et corrigible (on peut même confier certaines opérations à une machine). L'objection n'est pas fausse, mais non pertinente ici.",
            },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "Toute proposition doit être justifiée, c'est-à-dire distinguée de ses concurrentes.",
            "P' (« P est acceptable aujourd'hui ») n'est elle-même acceptable qu'aujourd'hui.",
            "Il faudrait donc justifier P' par une proposition de même forme, puis celle-là par une autre, et ainsi de suite.",
            "Apparence : régression à l'infini. Réponse : si P' est universellement valide, la série s'arrête, car la validité universelle justifie.",
          ],
        },
        {
          b: "rem",
          titre: "ce que cette réponse a de fragile",
          t: "La réponse de Panis suppose précisément ce qui reste à établir : que P' soit universellement valide. Un critique dira que P' dépend elle-même d'un savoir empirique et révisable (qui sont les êtres rationnels connus ? quelles positions sont connues ?) et ne peut donc être plus solide que les propositions qu'elle évalue. Panis répond que cette fragilité tient à des erreurs de fait, corrigibles, non à la finitude. On peut juger la réponse suffisante ou non ; elle a le mérite de montrer que l'universalité n'est pas ce que l'on croyait : elle porte sur un énoncé **relatif à un état de connaissance**, non sur un contenu soustrait au temps.",
        },
        {
          b: "retenir",
          titre: "la proposition P'",
          t: [
            "La finitude touche l'avenir et les lieux inconnus, non le présent et les lieux connus : elle limite la prétention à l'universalité, non toute prétention à l'acceptation rationnelle.",
            "Prétendre à la validité, sous finitude, c'est prétendre à l'acceptabilité par tout être rationnel connu, « tout au plus » : non dogmatique, non relativiste, applicable à elle-même.",
            "« Positions connues » ne se réduit pas à l'information disponible (rejet du cohérentisme) : on y range les théories admises, les objections, et même les règles d'inférence.",
            "Les locutions modératrices rendent une proposition universellement acceptable sans légitimer la prétention à l'universalité des prédications ordinaires.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "probable",
      titre: "Probable, possible, incertain",
      blocs: [
        {
          b: "p",
          t: "Dans la vie courante, on tempère une affirmation avec des mots : « probablement », « peut-être », « ce n'est pas certain ». Ces mots tiennent compte, à leur façon, de la finitude. Pourquoi ne pas en faire la prétention modérée de Panis, plutôt que de proposer un concept nouveau ? Il les examine l'un après l'autre, et ce détour est instructif : il montre ce que l'acceptabilité rationnelle n'est pas.",
        },
        { b: "h", t: "Le « probable » du langage ordinaire" },
        {
          b: "p",
          t: "Dans l'usage courant, « il est probable que *p* » ou « probablement *p* » marque une adhésion qui n'est pas absolument certaine. Le probable est une **valeur intermédiaire** : ce qui est vrai est plus que probable, ce qui est faux est improbable, et le probable est acceptable, donc proche du vrai, tout en pouvant se révéler faux. Stephen Toulmin (*Les usages de l'argumentation*, 1958) insiste sur un point de grammaire logique : dire « probablement *p* », c'est **affirmer** *p* en s'entourant de précautions, ce n'est pas annoncer qu'on affirmerait *p* à titre provisoire. L'adverbe module la force de l'assertion ; il n'en change pas la nature. Une telle prétention tient compte de la finitude **sans tomber dans le relativisme** : celui qui dit « probablement *p* » défend toujours *p* contre non-*p*. Sur le rôle de ces modalisateurs dans l'argument, voir « La structure d'un argument » dans la logique « argumentation ».",
        },
        {
          b: "histoire",
          titre: "du pithanon à la probabilité",
          t: [
            "Le sens moderne de « probable » (ce qui a une probabilité chiffrable) est récent. Pour Aristote (*Topiques*, I, 1, 100b), est dialectiquement acceptable (*endoxon*) ce qui paraît vrai à tous, à la plupart ou aux sages. Le sceptique académicien Carnéade (IIᵉ siècle avant J.-C.) fait du « persuasif » (*pithanon*) le guide de l'action quand le savoir est impossible, et Cicéron en fait le *probabile* (*Académiques*). Plus tard, la logique arabe range parmi les prémisses ordinaires les « admises » (*mashhūrāt*, ce que tous ou la plupart reconnaissent) à côté des prémisses certaines (*yaqīniyyāt*) : voir le chapitre « Les cinq arts » de la logique « La logique arabe classique (manṭiq) ».",
            "Ian Hacking (*The Emergence of Probability*, 1975) a montré qu'avant le XVIIᵉ siècle, « probable » signifiait d'abord *approuvé par une autorité ou l'opinion respectable*, et que la probabilité a ensuite pris un double visage : fréquence statistique des événements aléatoires, et degré de croyance fondé sur des preuves. C'est le second visage qui nous intéresse ici.",
          ],
        },
        { b: "h", t: "Ni « incertain », ni « possible »" },
        {
          b: "p",
          t: "Panis précise ce que « probable » ne peut pas vouloir dire s'il doit servir de prétention.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Pas « incertain »", t: "Toute position est incertaine, d'après les procédures de preuve actuelles. Défendre l'incertitude reviendrait donc à défendre toutes les positions à la fois, et ne distinguerait rien." },
            { titre: "Pas « possible »", t: "Plusieurs positions contradictoires peuvent être possibles en même temps : dire d'une position qu'elle est possible ne l'oppose pas à sa contradictoire. Cela contredirait la prétention immanente à la non-contradiction." },
            { titre: "Mais « plus de chances d'être vraie que les concurrentes »", t: "Le sens implicite de « probable » est comparatif : la position a plus de chances d'être vraie que les autres, **sa contradictoire comprise**. On défend ainsi une seule position, sans prétendre à une vérité absolue." },
          ],
        },
        {
          b: "p",
          t: "Cette lecture est séduisante. Elle donne le modèle de proposition : « La position P n'est pas absolument fondée, mais P a plus de chances d'être vraie que ses concurrentes. » Cette proposition n'est pas relativiste, puisqu'elle hiérarchise ; mais elle **ne limite pas pour autant sa prétention à l'universalité**, car elle prétend à l'acceptation de tout être rationnel exactement comme « Tous les corbeaux sont noirs ». Elle est plus modeste, donc plus facile à justifier ; et elle l'emporte sur la simple hypothèse (« supposons que… ») en ce qu'elle institue un ordre entre les positions, ce qui évite un relativisme autocontradictoire.",
        },
        { b: "h", t: "La probabilité mathématique" },
        {
          b: "p",
          t: "On pourrait aussi vouloir remplacer la prétention à l'universalité par une **probabilité chiffrée**. Des physiciens, comme James Jeans, l'ont suggéré : au mieux, on ne traiterait jamais que de probabilités. Panis y oppose une objection de circularité : si la probabilité mathématique devait servir de prétention à la validité, le calcul des probabilités devrait lui-même être justifié, donc par un calcul des probabilités. Il met l'objection de côté (« peu importe à ce stade ») pour voir si la prétention à la plus grande probabilité résout au moins le dilemme. L'enjeu philosophique est classique : le calcul des probabilités est un outil précis, mais **les probabilités qu'on y met** sont d'ordres divers.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Probabilité fréquentielle", t: "La proportion d'une classe d'événements dans une suite d'épreuves : « une pièce sur deux tombe sur pile ». Elle décrit le monde, non l'état de nos raisons." },
            { titre: "Probabilité épistémique", t: "Le degré de croyance ou de soutien qu'une preuve donne à une hypothèse (Keynes, *Treatise on Probability*, 1921 ; Carnap, *Logical Foundations of Probability*, 1950, qui distingue les deux concepts). Elle concerne notre rapport à une proposition, et c'est d'elle qu'il s'agit quand on compare des positions." },
            { titre: "Le poids des preuves", t: "Keynes note qu'un même degré de probabilité peut reposer sur peu ou beaucoup de preuves : la quantité de preuves (le « poids ») n'est pas la probabilité. L. Jonathan Cohen (*The Probable and the Provable*, 1977) oppose à la probabilité « pascalienne » une probabilité « baconienne » : une hypothèse est d'autant mieux soutenue qu'elle a résisté à un plus grand nombre de **tests pertinents**, comme dans un procès." },
          ],
        },
        {
          b: "p",
          t: "La probabilité baconienne de Cohen est la plus proche de l'idée de Panis : comparer des positions d'après les objections qu'elles ont surmontées. Mais elle ne remplace pas la prétention comparative, elle la précise. Les trois conceptions de la probabilité (fréquentiste, épistémique, bayésienne) sont étudiées dans le chapitre « Induction, abduction, confirmation et probabilité » du domaine « Philosophie des sciences » ; on n'en retient ici que ce qui touche la prétention à la validité.",
        },
        { b: "h", t: "Pourquoi Panis abandonne le « probable »" },
        {
          b: "p",
          t: "Une fois la locution « compte tenu des positions actuellement connues » ajoutée à une proposition, elle suffit à limiter la prétention à l'universalité. Le mot « probable » devient alors **inutile** : le scepticisme de la probabilité est subordonné à un scepticisme plus général, de sorte que la référence aux probabilités est à la fois **insuffisante** (elle ne limite pas la prétention) et **superflue** (la locution suffit). La seconde partie de la conclusion est la plus importante : la prétention à la plus grande probabilité n'est pas fausse, elle est un cas particulier de la prétention au meilleur.",
        },
        {
          b: "ex",
          titre: "le Yéti et les corbeaux",
          t: "« Il est probable que tous les corbeaux sont noirs » et « Il est probable que le Yéti existe » ont la même forme grammaticale. Mais, comparés aux concurrentes, leurs justifications n'ont rien de commun : la première position l'emporte sur « il existe des corbeaux non noirs », qui n'a reçu aucune justification, tandis que la seconde ne l'emporte pas sur « le Yéti n'existe pas », qui est aussi bien fondée. L'adverbe « probable » masque cette différence ; le comparatif la rend visible. C'est ce que l'on appelle la **solution comparative** du raisonnement risqué dans la logique « argumentation ».",
        },
        {
          b: "retenir",
          titre: "le probable et l'acceptable",
          t: [
            "« Probable » ne signifie ni « incertain » ni « possible » : il signifie, implicitement, « plus de chances d'être vrai que les concurrentes, contradictoire comprise ».",
            "Une prétention probabiliste hiérarchise (elle n'est pas relativiste) mais ne limite pas sa prétention à l'universalité.",
            "La probabilité mathématique ne remplace pas la prétention à la validité : sa justification serait circulaire, et ses probabilités ont plusieurs sens.",
            "Avec la locution « compte tenu des positions connues », « probable » devient superflu : il reste le comparatif.",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "verite",
      titre: "Acceptabilité rationnelle et vérité (Putnam, Dewey, Rorty, Habermas)",
      blocs: [
        {
          b: "p",
          t: "Si une position peut être acceptable sans être vraie, et vraie sans être acceptable, il faut dire ce que l'acceptabilité rationnelle ajoute à la vérité ou lui retranche. Plusieurs philosophes du XXᵉ siècle ont voulu **rapprocher** les deux : le vrai serait ce qui serait accepté dans de bonnes conditions. Panis se sépare de ce rapprochement. Les théories générales de la vérité (correspondance, consensus, *nafs al-amr*) sont dans le chapitre « Savoir, croyance, vérité : définir la connaissance » ; le débat sur la vérité et la justification est lancé dans « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve », où Panis se rapproche de Putnam (aucune notion de vérité n'a de sens si elle outrepasse toute possibilité de justification). On y renvoie, et l'on traite ici la comparaison point par point.",
        },
        { b: "h", t: "Acceptabilité rationnelle : la définition de Panis" },
        {
          b: "def",
          titre: "acceptabilité rationnelle (sous finitude)",
          t: [
            "Une position est **rationnellement acceptable** quand elle prétend être le **terme, toujours provisoire, d'un processus d'apprentissage** : elle est meilleure que les positions actuellement connues, dans le sens du critère de préférence (voir « Justifier une thèse… »).",
            "Le **processus d'apprentissage** est ce qui se passe quand on compare plus de deux positions : chaque position meilleure garde ce que la précédente expliquait et que rien n'a contesté, et lui ajoute la solution de problèmes qu'elle ne résolvait pas.",
          ],
        },
        {
          b: "p",
          t: "Cette définition ne se réduit ni à la **cohérence interne**, ni à la **cohérence avec les opinions admises**, ni au **calcul des probabilités** : ce sont trois critères que Panis a écartés, à tour de rôle, dans les pages précédentes. Habermas a eu, selon Panis, un précédent de l'idée d'apprentissage comme critère. Dans *Vérité et justification* (1999), il parle d'une justification « constructive » : montrer qu'une prétention au savoir est le **résultat d'un processus d'apprentissage**, même faillible, et il rattache le lien entre fondation rationnelle et apprentissage à sa *Théorie de l'agir communicationnel* (1981) ainsi qu'à Hegel. Panis en retient l'idée, en la débarrassant de tout idéal d'accord final.",
        },
        { b: "h", t: "Quatre manières de lier acceptabilité et vérité" },
        {
          b: "cartes",
          items: [
            {
              titre: "Putnam : la vérité comme acceptabilité idéalisée",
              t: "Dans *Raison, vérité et histoire* (*Reason, Truth and History*, 1981), Hilary Putnam soutient que la vérité est une **idéalisation de l'acceptabilité rationnelle** : est vrai ce qui serait justifié dans des conditions épistémiques idéales, au regard de la cohérence et de l'adéquation. Il distingue les deux notions sur deux points : la vérité ne se perd pas (« la Terre est plate » a été rationnellement acceptable, elle n'a jamais été vraie), et l'acceptabilité a des degrés alors que la vérité n'en a pas. Putnam a lui-même pris ses distances, à partir des années 1990, avec cette définition, jugeant qu'on ne peut pas spécifier de conditions idéales sans présupposer la vérité.",
            },
            {
              titre: "Rorty : justifier, c'est convaincre un auditoire",
              t: "Richard Rorty refuse de faire de la vérité un but de l'enquête distinct de la justification : justifier est toujours justifier devant un auditoire. Il ne garde à « vrai » qu'un **emploi de mise en garde** : ce qui est justifié aujourd'hui peut ne pas l'être demain ou devant un autre auditoire (*Objectivity, Relativism, and Truth*, 1991). Voir aussi le chapitre « Finitude cognitive et faillibilisme », qui discute l'« ironiste ».",
            },
            {
              titre: "Habermas : de l'accord idéal à la vérité qui transcende",
              t: "Dans les années 1970, Habermas définit la vérité par l'accord qui s'obtiendrait dans une situation idéale de parole. Dans *Vérité et justification* (1999), il distingue au contraire la **justification**, qui reste liée à un contexte, et la **vérité**, qui est inconditionnelle et transcende tous les contextes : un énoncé justifié peut être faux. La situation idéale de parole est étudiée dans « La prétention à la validité et à l'universalité »; les théories consensuelles de la vérité, dans « Savoir, croyance, vérité ».",
            },
            {
              titre: "Panis : l'acceptabilité n'est pas une définition de la vérité",
              t: "L'acceptabilité rationnelle est l'état d'une position **dans le présent**, par rapport aux positions connues. Elle n'est ni idéalisée (on ne passe pas à la limite), ni un substitut de « vrai » : le sens spéculatif de « vrai » (ce qui excède tout ce qu'on connaît) ne qualifie aucune position et dit la finitude (voir « Vrai, valide, vraisemblable » dans « Justifier une thèse… »). Le sens pratique de « vrai » est celui de « vraisemblable » (section suivante)." ,
            },
          ],
        },
        {
          b: "rem",
          titre: "ce que le débat apporte à la théologie islamique",
          t: "Pour un théologien de l'islam, la distinction entre vérité et acceptabilité n'est pas neutre. La plupart des théologiens ashʿarites exigent, pour les fondements de la croyance, une connaissance certaine (*yaqīn*) et non une simple opinion probable (*ẓann*) : voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme ». Le présent chapitre n'a pas à trancher cette exigence ; il montre ce qu'une prétention formulée par un être fini peut et ne peut pas établir. Un apologète a deux manières honnêtes de procéder : montrer que sa position répond mieux que ses rivales connues aux objections (la prétention comparative), ou montrer que sa négation se détruit elle-même (la preuve réflexive, dans « Justifier une thèse… »). Ce qu'il ne peut pas faire sans équivoque, c'est présenter la première comme si elle établissait la seconde, ou l'inverse.",
        },
        { b: "h", t: "L'acceptabilité n'a pas de degrés" },
        {
          b: "p",
          t: "Putnam range l'acceptabilité parmi les notions graduelles (*Raison, vérité et histoire*, p. 67) : une assertion est plus ou moins acceptable. Panis le conteste. Une position est **meilleure** ou **non meilleure** que les concurrentes connues : il n'y a pas de position « à moitié meilleure ». Il en résulte qu'on ne peut pas dire qu'une position est « quelque peu acceptable » ou que l'acceptation par certains êtres rationnels connus seulement suffit : le concept de validité est **binaire**, soit tous les êtres rationnels connus l'acceptent, soit non (« quelques » est exclu). La graduation n'apparaît qu'ailleurs : dans la préférence entre positions, et dans les degrés de vraisemblance (section suivante).",
        },
        {
          b: "piege",
          titre: "deux contresens à éviter",
          t: [
            "**« Une position est d'autant plus acceptable qu'elle est confrontée à plus de positions concurrentes. »** Le nombre de concurrentes examinées renforce la **démonstration** (sa force), non l'acceptabilité de la position : elle est meilleure ou elle ne l'est pas. Dans le chapitre « Évaluer un argument », la **force** d'un argument est graduelle ; l'acceptabilité rationnelle de Panis ne l'est pas.",
            "**« Une position est d'autant plus acceptable qu'elle est plus vraisemblable. »** Vraisemblance, vérisimilitude et probabilité ne sont pas équivalentes (voir plus bas). Putnam distingue d'ailleurs le degré d'acceptabilité et le degré de **précision** : « la Terre est une sphère » est approximativement vraie, ce qui ne veut pas dire qu'elle est peu acceptable.",
          ],
        },
        { b: "h", t: "Trois propriétés" },
        {
          b: "cartes",
          items: [
            { titre: "Faillible", t: "Une position rationnellement acceptable n'est pas nécessairement absolument fondée, et peut rencontrer des problèmes." },
            { titre: "Hiérarchique", t: "Le concept ne tombe pas dans le relativisme : il établit un ordre entre les positions (certaines sont meilleures)." },
            { titre: "Non autocontradictoire", t: "La prétention modérée n'est pas autocontradictoire, car elle est limitée aux positions actuellement connues, et elle s'applique à elle-même sans contradiction." },
          ],
        },
        { b: "h", t: "L'intemporalité de « meilleure que » et le statut constructiviste de la validité" },
        {
          b: "p",
          t: "Il faut distinguer deux énoncés. « La position B est meilleure que A, compte tenu des données D » est un énoncé **intemporel** : il prétend légitimement à l'universalité, car, D étant donné, la relation vaut une fois pour toutes. La **position B** elle-même peut cesser d'être meilleure quand les données changent. Dire « B était valide, mais ne l'est plus » est donc un emploi erroné du mot : B est valide *relativement à D* ; quand D change, la comparaison change, non la vérité de la comparaison précédente. Toulmin (*Les usages de l'argumentation*, p. 72) distingue de même l'affirmation qui était impropre au moment où elle a été faite et celle qui se révèle erronée plus tard.",
        },
        {
          b: "p",
          t: "Le concept de validité qui en résulte est **constructiviste** : il est déduit des positions et des procédures existantes, et n'est ni un principe premier ni une valeur absolue. Panis dit de lui-même qu'il est une « valeur évaluée ». Sa **définition** est elle-même seulement meilleure que ses concurrentes connues : le concept s'applique à lui-même, ce qui le rend cohérent sans le rendre indiscutable.",
        },
        {
          b: "retenir",
          titre: "acceptabilité et vérité",
          t: [
            "L'acceptabilité rationnelle de Panis : être meilleure que les positions connues, terme provisoire d'un processus d'apprentissage ; ni cohérence, ni probabilité.",
            "Putnam l'idéalise pour définir la vérité, Rorty la relativise à un auditoire, Habermas l'oppose à la vérité inconditionnelle ; Panis la garde comme statut présent, distinct de la vérité.",
            "Elle est binaire (meilleure ou non), faillible, hiérarchique et non autocontradictoire.",
            "« B est meilleure que A compte tenu de D » est intemporel ; c'est la position B qui peut cesser d'être meilleure.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "vraisemblance",
      titre: "Absence d'objection et vraisemblance",
      blocs: [
        {
          b: "p",
          t: "Reste à dire ce qui rend une proposition rationnellement acceptable *aujourd'hui*. Quelles « bonnes raisons », certes non décisives mais suffisantes, autorisent une adhésion au moins provisoire ? Panis prend l'exemple du consensus des physiciens autour de la physique quantique : on la sait insuffisante, et l'on a pourtant raison de la tenir pour la meilleure description actuelle. Comment une acceptation rationnelle est-elle possible quand on ne dispose que d'un savoir faillible ?",
        },
        { b: "h", t: "De la validité à l'acceptabilité" },
        {
          b: "def",
          titre: "validité d'une position",
          t: "Une position est **valide** lorsqu'elle satisfait à l'**ensemble de ses prétentions à la validité**. « Quelques cygnes sont blancs » prétend à la vérité (être adéquate aux faits) et à la cohérence avec les propositions admises. Elle suppose une définition précise de « cygne » et de « blanc », l'observation d'au moins un cygne blanc, et sa confrontation avec les autres propositions admises (« Il y a des cygnes noirs », « Certains oiseaux ne sont pas blancs »). Si tout cela tient, elle est valide.",
        },
        {
          b: "argument",
          premisses: ["v → j", "j → a"],
          conclusion: "v → a",
          legende: "$v$ : « on prétend à la validité » ; $j$ : « on prétend reposer sur de bonnes raisons (se justifier) » ; $a$ : « on prétend être acceptable par tout être capable de reconnaître de bonnes raisons ». Une position qui repose sur de bonnes raisons est acceptable par tout être rationnel : prétendre à la validité implique donc prétendre à l'acceptabilité rationnelle. La forme est un syllogisme hypothétique valide.",
        },
        {
          b: "p",
          t: "Une proposition est donc **rationnellement acceptable** si elle satisfait à l'ensemble de ses prétentions à la validité : c'est le critère. La chaîne se lit ainsi : prétendre à la validité, c'est prétendre à la justification, et prétendre à la justification, c'est prétendre à l'acceptabilité rationnelle.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère idéal : l'absence absolue d'objection", t: "Une proposition qui satisfait toutes ses prétentions ne rencontre aucune objection pertinente. L'absence absolue d'objection serait le critère. Mais ce concept est abstrait : il ne tient pas compte de la finitude. Rien ne garantit qu'une position sans objection actuelle ne contienne pas d'autres prétentions non satisfaites, ni que les prétentions connues ne le soient qu'insuffisamment ; on ne peut garantir non plus qu'elle ne soit pas déjà invalidée par d'autres êtres, inconnus de nous." },
            { titre: "Critère sous finitude : l'absence actuelle d'objection", t: "Le critère devient l'**absence actuelle d'objection**, limitée dans le temps et dans l'espace aux positions connues : il admet la révision future ou ailleurs. C'est la même limitation que « compte tenu des positions connues »." },
          ],
        },
        { b: "h", t: "Deux niveaux d'objection" },
        {
          b: "p",
          t: "Une confusion guette. « Rationnellement acceptable » ne veut pas dire « exempt d'objection » : on peut accepter une position qui rencontre des problèmes, et en rejeter une qui n'est pas réfutée. Panis distingue donc deux niveaux.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Objection sur la position elle-même", t: "Elle vise la réfutation : la position est fausse, incohérente, insuffisante, imprécise, mal justifiée." },
            { titre: "Objection sur l'acceptation de la position", t: "Elle ne dit pas que la position est fausse : elle dit qu'il y a de bonnes raisons de **ne pas la retenir** (par exemple parce qu'une position meilleure existe)." },
          ],
        },
        {
          b: "p",
          t: "Il en résulte que « rejeté » et « réfuté » ne sont pas synonymes : une position peut être **réfutée sans être rejetée** (la physique quantique, qui ne rend pas compte de la gravité, reste la meilleure position connue), et **acceptée sans être exempte de problème**. La prétention à l'acceptation de tout être rationnel connu se lit donc comme l'**absence d'objections concernant l'acceptation**, non comme l'absence de toute objection concernant la position. Dans la formule « prétention à ne rencontrer pour l'instant aucune objection remettant en cause l'acceptation rationnelle », il ne s'agit que des premières.",
        },
        {
          b: "piege",
          titre: "une conséquence qui oblige à aller plus loin",
          t: "On ne peut exiger d'une proposition qu'elle satisfasse **toutes** ses prétentions à la validité pour être rationnellement acceptable : presque aucune n'y parvient. Mais, en vertu du principe de non-contradiction, il serait **irrationnel d'accepter en même temps plusieurs positions concurrentes**. D'où le problème directeur de la suite : l'absence d'objection est un critère insuffisant ; comment décider entre des positions concurrentes qui rencontrent toutes des objections ? La réponse est le critère de préférence (section « Le comparatif »).",
        },
        { b: "h", t: "La vraisemblance au sens de Panis" },
        {
          b: "def",
          titre: "vraisemblable",
          t: "Une proposition est **vraisemblable** quand elle **ne rencontre aucune objection pertinente** (sur la justification, la cohérence interne ou externe, l'adéquation aux faits, la précision…). Sous finitude, la prétention à la validité se décline ainsi en prétention à la vraisemblance. C'est un terme technique, plus exigeant que l'usage courant. Le rapport de « vraisemblable » à « vrai » et à « valide » est étudié dans « Justifier une thèse… ».",
        },
        {
          b: "ex",
          titre: "des propositions vraisemblables",
          t: "Sont vraisemblables : « Dans la géométrie euclidienne, la somme des angles d'un triangle est égale à 180° », « La Terre est approximativement ronde », « Il faut éradiquer la faim dans le monde », « Voici ma main ». Elles sont acceptables non parce qu'évidentes ou absolument fondées, mais parce qu'**aucune objection pertinente ne les atteint aujourd'hui**. L'exemple de « Il faut éradiquer la faim » montre que la notion s'étend aux propositions normatives.",
        },
        {
          b: "p",
          t: "On objecte que **plusieurs positions concurrentes peuvent être vraisemblables à la fois**, ce qui violerait le principe de non-contradiction. Réponse : cela n'arrive que si l'on ne tient compte que d'**une ou de quelques prétentions** (les données empiriques seules, ou la cohérence interne seule). En incluant toutes (contradictions externes, insuffisances d'argumentation, imprécisions), la coexistence est logiquement impossible, comme le montre l'argument de la section « Comparer les positions » de « Justifier une thèse… » : deux positions concurrentes qui se distinguent ne peuvent pas être toutes deux sans problème, puisque chacune oppose à l'autre une objection. Panis en donne une démonstration complète au paragraphe 2.4.5 de sa thèse.",
        },
        { b: "h", t: "Les non-vraisemblables : Goldbach, le Yéti, le Malin Génie" },
        {
          b: "p",
          t: "Le sens technique exclut des cas que le langage courant accepterait. La **conjecture de Goldbach** (tout nombre pair supérieur à deux est somme de deux nombres premiers, formulée dans une lettre de Goldbach à Euler en 1742) n'est pas réfutée à ce jour, mais pas démontrée non plus. Selon Panis, l'**absence de démonstration est une objection** : la conjecture ne satisfait pas sa propre prétention à la justification. Elle ne rencontre pas d'objection de fait, mais une objection de droit ; elle n'est donc pas « vraisemblable » au sens strict, même si l'on dit couramment qu'elle l'est.",
        },
        {
          b: "p",
          t: "Cette exigence a une raison : elle évite d'accepter, au simple motif qu'elles ne sont pas réfutées, des positions comme « Le Yéti existe », « Les fantômes existent » ou « Un Malin Génie nous induit constamment en erreur ». Ces positions sont irréfutées et mal justifiées ; l'**irréfutabilité n'est pas une raison d'accepter**. Les positions non réfutées mais non démontrées sont, au mieux, des **conjectures** : elles méritent examen, non adhésion.",
        },
        { b: "h", t: "Deux espèces de positions vraisemblables" },
        {
          b: "p",
          t: "Dans la logique « argumentation », deux degrés de vraisemblance sont distingués par leurs exemples. On donne ici le **motif** de la distinction. Parmi les positions sans objection, certaines paraissent de surcroît **impossibles à réfuter** : le triangle euclidien, ou « le principe de non-contradiction s'applique à tout discours qui prétend à la validité ». Leur réfutation remettrait en cause les **conditions mêmes de la réfutation et de la discussion**. Ces propositions sont non seulement exemptes de problèmes, mais dotées de démonstrations si solides qu'on ne voit pas comment les contester.",
        },
        {
          b: "piege",
          titre: "indubitable n'est pas infaillible",
          t: "Ces propositions sont **indubitables** (au sens où il n'y a aucune raison concrète d'en douter, par opposition au doute pyrrhonien, voir « Scepticisme, doute et relativisme »), non **infaillibles** : elles ne sont pas pour autant à l'abri de toute révision. Panis les range provisoirement aussi sous « vraisemblable », faute d'un terme « vrai » non problématique. Le langage courant les appelle « vraies ».",
        },
        {
          b: "retenir",
          titre: "objection et vraisemblance",
          t: [
            "Une position est valide quand elle satisfait toutes ses prétentions ; prétendre à la validité implique prétendre à l'acceptabilité rationnelle.",
            "Sous finitude, le critère est l'absence actuelle d'objection, limitée aux positions connues.",
            "Il faut distinguer l'objection sur la position (réfutation) et l'objection sur son acceptation (raison de la rejeter) : rejeté n'est pas réfuté.",
            "« Vraisemblable » : sans objection pertinente. La conjecture non démontrée, le Yéti, les fantômes et le Malin Génie ne le sont pas ; indubitable n'est pas infaillible.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "comparatif",
      titre: "Le comparatif : le critère de préférence",
      blocs: [
        {
          b: "p",
          t: "Si presque toute position rencontre des objections, il faut une prétention plus réaliste que l'absence d'objection. Panis la cherche du côté de la **vérisimilitude**. Ce chapitre expose les étapes qui y conduisent ; la **règle** du critère (résoudre un problème d'une rivale sans qu'elle résolve aucun des siens) est donnée dans « Justifier une thèse… ».",
        },
        { b: "h", t: "La vérisimilitude simple" },
        {
          b: "def",
          titre: "vérisimilitude (au sens de Panis)",
          t: "Une position est **vérisimilaire** quand elle comporte encore **au moins quelques énoncés incontestés**. La prétention correspondante est une prétention à une contestation seulement **partielle**, compte tenu des objections connues. Elle est plus réaliste que le critère de l'absence d'objection : elle admet qu'une théorie qu'on sait insuffisante, comme la physique quantique, garde des énoncés que personne ne conteste.",
        },
        {
          b: "histoire",
          titre: "Popper et la vérisimilitude",
          t: [
            "Le mot vient de Karl Popper, qui voulait comparer des théories **toutes fausses** : une théorie plus récente peut être plus proche de la vérité que son prédécesseur, bien que toutes deux soient fausses. Dans *Conjectures et réfutations* (1963) et *La connaissance objective* (1972), il définit la vérisimilitude par la comparaison du **contenu de vérité** et du **contenu de fausseté** de deux théories. David Miller et Pavel Tichý ont montré en 1974 que cette définition ne permet de comparer aucune paire de théories fausses. Popper a reconnu l'échec et d'autres auteurs ont poursuivi, parmi lesquels Ilkka Niiniluoto (*Verisimilitude: The Third Period*, *British Journal for the Philosophy of Science*, 1998). L'histoire de ces tentatives est dans le chapitre « Progrès, vérisimilitude et démonstration dialectique » (domaine « Philosophie des sciences »).",
            "Panis annonce que les critères de Popper seront jugés insatisfaisants et que son propre concept joue le même rôle avec une autre définition. Popper note au passage que la vérisimilitude est un but plus clair et plus réaliste que la vérité : on peut s'en rapprocher sans pouvoir dire qu'on l'a atteinte.",
          ],
        },
        {
          b: "p",
          t: "La vérisimilitude simple pose pourtant un problème, que Panis met en évidence. Si quelques énoncés incontestés suffisent, des positions concurrentes (y compris absurdes) peuvent la satisfaire : la théorie actuelle de la matière serait aussi acceptable que la physique d'un fou dont quelques énoncés resteraient incontestés. On devrait alors les accepter ensemble, contre la non-contradiction : la prétention est en réalité **relativiste**.",
        },
        { b: "h", t: "Le superlatif : un piège de sens" },
        {
          b: "p",
          t: "Pour introduire une hiérarchie, on peut passer au **superlatif** : prétendre à la « plus grande vérisimilitude » compte tenu des positions connues. Cela évite l'équivalence de toutes les positions. Mais le superlatif prête à confusion : s'il est pris à la lettre, il signifie qu'**aucune position, présente ou future, n'est ni ne sera aussi vérisimilaire** que la position défendue. C'est déjà prétendre connaître l'avenir.",
        },
        {
          b: "argument",
          premisses: ["s → f", "f → o", "¬o"],
          conclusion: "¬s",
          legende: "$s$ : « on prétend, au sens littéral, à la plus grande vérisimilitude » ; $f$ : « on prétend qu'aucune position future n'égalera la sienne » ; $o$ : « on outrepasse la finitude, on prétend connaître l'avenir ». La finitude interdit $o$ : aucune procédure de fondation absolue ne permet d'assurer quoi que ce soit sur l'avenir. En enchaînant les deux implications ($s → o$) puis par *modus tollens*, on conclut $¬s$ : on ne peut pas prétendre aujourd'hui à la plus grande vérisimilitude au sens littéral. La forme est valide.",
        },
        { b: "h", t: "Le comparatif" },
        {
          b: "def",
          titre: "prétention au comparatif",
          t: "Une position est **rationnellement acceptable** si elle est **plus vérisimilaire** (ou **meilleure**, ou **moins mauvaise**) que les **positions concurrentes connues**. Le comparatif évite à la fois le relativisme (il hiérarchise) et le dogmatisme (il n'exclut pas des positions meilleures à venir). Il n'a besoin d'aucune limitation supplémentaire dans le temps ni dans l'espace : elle est déjà comprise dans « connues ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le mode du certain", t: "« A est certainement B. » Prétention à l'universalité : elle suppose un fondement absolu, que la finitude interdit." },
            { titre: "Le mode du probable", t: "« A est probablement B. » Prétention à la plus grande probabilité : insuffisante et superflue (voir « Probable, possible, incertain »)." },
            { titre: "Le mode du meilleur", t: "« La prédication *A est B* est meilleure que les autres prédications concurrentes connues. » C'est le mode que Panis retient pour toutes les prédications assertives." },
          ],
        },
        {
          b: "histoire",
          titre: "Russell : plus proche de la vérité que les rivales",
          t: "Bertrand Russell (*My Philosophical Development*, 1959) formule déjà le comparatif : les doctrines physiques actuelles sont probablement plus proches de la vérité que n'importe quelle théorie rivale existante ; la science n'est jamais tout à fait correcte, mais rarement tout à fait fausse ; il est donc rationnel de l'accepter à titre provisoire. La proximité plus grande avec la vérité, relativement aux rivales existantes, fonde une acceptation rationnelle hypothétique. Panis note que les scientifiques entendent ainsi leur propre prétention.",
        },
        {
          b: "ex",
          titre: "une précision suffisante, non parfaite",
          t: "Le comparatif donne aussi une réponse au problème de la **définition**. Pour qu'un énoncé quotidien ou scientifique soit qualifié de vrai ou de faux, la définition de ses termes n'a pas à être parfaitement précise : il suffit qu'elle soit **mieux justifiée et mieux définie que celles des énoncés concurrents**. La plupart des énoncés courants et scientifiques peuvent ainsi recevoir l'étiquette de « vrai » ou « faux », au sens pratique qu'on a vu. Voir « Définir, nommer, employer les mots » (domaine « Philosophie du langage ») pour le travail des définitions.",
        },
        { b: "h", t: "La validité redéfinie, la primauté de l'acceptabilité" },
        {
          b: "p",
          t: "La **validité** ne se réduit pas à la vérité-adéquation : elle inclut aussi la justesse éthique et la normativité juridique. Une position valide satisfait toutes ses prétentions, sémantiques et immanentes (non-contradiction, justification, reconnaissance rationnelle, universalité). Mais l'universalité ne peut être satisfaite aujourd'hui ; aucune position ne serait donc valide. On adapte : **« valide » devient « rationnellement acceptable aujourd'hui, compte tenu des positions connues »**. Conséquence, notable : une position **réfutée**, même contradictoire en interne, peut être valide si elle est meilleure que ses concurrentes connues.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La prétention à l'acceptabilité rationnelle est ce que le critère définit.",
            "L'inclure parmi les prétentions comparées serait une définition circulaire.",
            "Elle a donc un statut à part : si une position n'est pas rationnellement acceptable, elle doit être rejetée, quelles que soient les autres prétentions qu'elle satisfait.",
            "Elle est la **condition nécessaire** de la validité, non une prétention parmi d'autres.",
          ],
        },
        { b: "h", t: "Un code bivalent : meilleur ou non meilleur" },
        {
          b: "p",
          t: "On pourrait croire que le code « meilleur / non meilleur » ajoute des valeurs à « vrai / faux » et conduit à une logique plurivalente, qui remettrait en cause le tiers exclu. Panis répond que la dialectique **ne nie pas** qu'une position soit vraie ou fausse au sens absolu ; elle suppose seulement qu'on ne peut pas le savoir. Elle **substitue** donc le code meilleur / non meilleur au code vrai / faux. Une position est soit meilleure, soit non meilleure : pas de valeur intermédiaire. Le tiers exclu s'applique avec d'autres termes. Pour ce que sont de vraies logiques plurivalentes, voir « Logiques multivaluées ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Quatre issues possibles de la comparaison", t: "*A* est meilleure que *B* ; *A* est plus mauvaise que *B* ; *A* est équivalente à *B* ; *A* est vraie (la validité maximale). On pourrait y voir quatre valeurs." },
            { titre: "Deux seulement", t: "« Plus mauvaise » et « équivalente » se rangent sous « non meilleure » ; « vraie » sous « meilleure ». L'incomparabilité, qui n'est pas traitée ici, est elle aussi rangée dans « non meilleure »." },
          ],
        },
        {
          b: "retenir",
          titre: "le comparatif",
          t: [
            "La vérisimilitude simple (quelques énoncés incontestés) est relativiste ; le superlatif prétend connaître l'avenir ; le comparatif (« plus vérisimilaire que les concurrentes connues ») est la prétention retenue.",
            "Les prédications assertives se font sur le mode du meilleur, non du certain ni du probable.",
            "Valide = rationnellement acceptable aujourd'hui ; une position réfutée peut être valide si elle est meilleure.",
            "Le code meilleur / non meilleur est bivalent : équivalence et infériorité sont « non meilleur ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "concurrence",
      titre: "Positions concurrentes et incommensurabilité",
      blocs: [
        {
          b: "p",
          t: "Le comparatif suppose qu'on sache **ce qui compte comme concurrent**, et que les positions concurrentes soient **comparables**. Deux objections naissent de là. La première : des descriptions du même domaine ne sont pas toujours concurrentes. La seconde, plus radicale : des positions issues de paradigmes différents seraient **incommensurables**, donc incomparables. La définition de « position » et de « positions concurrentes » est dans « Justifier une thèse… » ; on traite ici les exceptions et les contestations.",
        },
        { b: "h", t: "Quand deux descriptions ne se font pas concurrence" },
        {
          b: "p",
          t: "Hilary Putnam (*Realism with a Human Face*, 1990 ; *The Many Faces of Realism*, 1987) a défendu une **relativité conceptuelle**, ou pluralisme conceptuel : un même domaine peut être décrit de plusieurs façons, chacune juste, et demander laquelle est « la meilleure » **indépendamment du contexte et du but** n'a pas de sens. On peut décrire une pièce comme contenant une chaise en face d'un bureau, ou comme un ensemble de particules et de champs : les deux descriptions sont justes à leur niveau, et ne sont pas rivales.",
        },
        {
          b: "ex",
          titre: "combien d'objets dans un monde de trois individus ?",
          t: "Putnam propose un monde où il y a trois individus *x₁*, *x₂*, *x₃*. Un logicien à la manière de Carnap dira qu'il y a trois objets. Un logicien qui admet les **sommes mérologiques** (la somme de *x₁* et de *x₂* est elle-même un objet) comptera sept objets. Les deux comptes sont corrects dans leur cadre, et il est vain de demander lequel décrit « le vrai nombre » des objets du monde. L'exemple n'est pas de Panis, mais il illustre bien le cas qu'il reconnaît comme exception.",
        },
        {
          b: "p",
          t: "Panis admet donc une **exception** : la comparaison suppose que les positions portent sur le même sujet. Elle suppose aussi un **même point de vue**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le même sujet", t: "Les deux positions doivent répondre à la même question. Une description de la pièce en termes de meubles et une description en termes de particules ne répondent pas à la même question." },
            { titre: "Le même point de vue", t: "Même sujet et même perspective. La psychologie cognitive et la logique portent toutes deux sur les procédés de la pensée, mais l'une les **décrit** et l'autre les **évalue** : elles sont compatibles et se complètent. En termes grammaticaux métaphoriques, deux positions concurrentes ont le même sujet et le même mode de la copule dans leurs conclusions, avec des prédicats différents." },
            { titre: "L'incompatibilité", t: "Les deux positions ne peuvent être acceptées ensemble : l'une affirme ce que l'autre nie, ou exclut ce que l'autre affirme." },
          ],
        },
        { b: "h", t: "L'incommensurabilité" },
        {
          b: "p",
          t: "Thomas Kuhn (*La structure des révolutions scientifiques*, 1962) et Paul Feyerabend (*Contre la méthode*, 1975) ont soutenu que des théories issues de paradigmes différents sont **incommensurables** : elles n'ont pas de mesure commune, c'est-à-dire pas de langage neutre où les formuler toutes deux ni de critères partagés pour les juger. Si c'était vrai sans restriction, le comparatif de Panis serait vain : il n'y aurait pas de position « meilleure » d'un paradigme à l'autre. Les arguments de Kuhn et de Feyerabend sont exposés dans « Paradigmes, incommensurabilité et choix des théories » (domaine « Philosophie des sciences »), et la question de la traduction dans « Langage, pensée, cognition et traduction » (domaine « Philosophie du langage »). On suit ici la réponse de Panis.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indépendance vis-à-vis du scepticisme de la traduction", t: "La thèse de l'incommensurabilité est **indépendante** du scepticisme de la traduction (celui de l'indétermination de Quine, *Le mot et la chose*, 1960) : ses présupposés, son contenu et ses conséquences diffèrent. Incommensurable ne veut pas dire intraduisible absolument, ni incompréhensible : cela veut dire qu'il n'y a pas de traduction **terme à terme**. Situation ironique : les prétendus sceptiques luttent aux côtés des non-sceptiques contre d'autres sceptiques." },
            { titre: "Opposition au scepticisme de la compréhension", t: "L'incommensurabilité **s'oppose** au scepticisme de la compréhension. Justification : pour souligner les différences entre paradigmes, il faut les comprendre. Contenu : malgré leurs différences, les paradigmes ont les moyens de se comprendre." },
            { titre: "Pas d'autocontradiction", t: "Putnam objecte que la thèse se contredit : elle présuppose qu'on puisse comprendre et traduire des paradigmes différents pour affirmer leur incommensurabilité (Davidson, *On the Very Idea of a Conceptual Scheme*, 1974, avance un argument voisin). Panis répond que Putnam a raison de dire que la justification suppose compréhension et traduction, mais tort d'y voir une autocontradiction : la thèse **présuppose** cette possibilité, elle ne la nie pas." },
          ],
        },
        { b: "h", t: "Les critères communs" },
        {
          b: "p",
          t: "Pour comparer des paradigmes, il faut quelques **critères communs**. Panis les trouve dans les **prétentions immanentes** : celles qu'on ne peut contester sans remettre en cause toute contestation (voir « La prétention à la validité et à l'universalité »). Le principe de non-contradiction, aujourd'hui incontestable et applicable à tous les domaines, en est l'exemple. Toute position qui prétend à la validité y est soumise : on peut donc, entre paradigmes, comparer d'après ces critères à la fois **incontestables et universellement applicables**. C'est ce qui fournit le terrain commun de la comparaison.",
        },
        {
          b: "rem",
          titre: "une limite à ne pas oublier",
          t: "Ces critères communs sont **minimaux** : non-contradiction, justification, reconnaissance rationnelle. Ils ne donnent pas un algorithme de choix entre paradigmes. Kuhn en concluait que le choix dépend toujours de critères propres à chaque contexte ; Panis répond que, si l'on admet ces critères, un critère de préférence reste nécessaire pour choisir entre eux (voir la limite « Aucune hiérarchie entre prétentions » dans « Justifier une thèse… »). Le débat reste ouvert, et on le retrouve dans le chapitre de philosophie des sciences cité plus haut.",
        },
        { b: "h", t: "Quand deux positions se valent : tarjīḥ et tawaqquf" },
        {
          b: "p",
          t: "Le chapitre « Justifier une thèse… » dit ce que l'on fait quand deux positions comparables sont équivalentes : aucune n'est acceptable ; on les tient pour indécidables à la manière des pyrrhoniens. La tradition juridique islamique offre une **parenté de structure** avec cette procédure, à ne pas confondre avec une identité. Lorsque deux preuves transmises paraissent se contredire (*taʿāruḍ al-adilla*), les théoriciens du droit (*uṣūliyyūn*) prescrivent une démarche en plusieurs temps dont l'ordre varie selon les écoles : tenter de les **concilier** (*jamʿ*), reconnaître l'**abrogation** de l'une (*naskh*), **préférer** l'une pour un indice qui la renforce (*tarjīḥ*), et, à défaut, **suspendre** le jugement (*tawaqquf*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tarjīḥ : préférer", t: "C'est un comparatif : on retient la preuve qui l'emporte par un indice de force (une chaîne de transmission plus sûre, un sens plus explicite). Elle rappelle le critère de préférence, avec une différence : ce sont des **preuves textuelles** qu'on compare, non des positions par leurs problèmes." },
            { titre: "Tawaqquf : suspendre", t: "Quand rien n'emporte la préférence, on ne tranche pas. C'est l'analogue de l'indécidabilité de Panis, et de l'épochè des pyrrhoniens. On reste prêt à agir sur la meilleure estimation disponible (voir « La prétention à la validité et à l'universalité », section « Action et finitude », sur *ẓann*) sans prétendre à plus." },
          ],
        },
        {
          b: "retenir",
          titre: "concurrence et incommensurabilité",
          t: [
            "Deux positions sont concurrentes si elles ont même sujet, même point de vue et sont incompatibles ; des descriptions de niveaux différents (Putnam) ou de points de vue différents ne le sont pas.",
            "L'incommensurabilité (Kuhn, Feyerabend) ne veut pas dire intraduisibilité absolue : elle nie une traduction terme à terme, non la compréhension ; elle ne s'autoréfute pas.",
            "Les prétentions immanentes (la non-contradiction en tête) fournissent le terrain commun de comparaison entre paradigmes.",
            "Si deux positions se valent, on suspend : épochè des pyrrhoniens, *tawaqquf* des juristes, indécidabilité de Panis.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "action",
      titre: "Acceptabilité, croyance et action",
      blocs: [
        {
          b: "p",
          t: "Accepter une position, la croire, agir sur elle : ces trois choses se distinguent. Le chapitre « Savoir, croyance, vérité : définir la connaissance » rappelle qu'on peut accepter sans croire (le physicien) et croire sans accepter (la superstition). On étudie ici ce que devient l'acceptabilité rationnelle quand on **agit**, et face à deux objections : l'une sociologique, l'autre qui vient du pari de Pascal.",
        },
        { b: "h", t: "Perception et action : le comparatif partout" },
        {
          b: "p",
          t: "La prétention comparative n'est pas réservée aux théories savantes. Les **perceptions** et les **actions quotidiennes** la font aussi. Nos sens nous trompent (illusions d'optique, acouphènes, rêves proches de la réalité), mais nous n'avons **pas de meilleurs outils**. Chaque énoncé d'observation prétend donc à une plus grande vérisimilitude que les énoncés concurrents, et nous agissons sur lui comme on franchit un pont dont on connaît les imperfections, faute de meilleure solution connue. L'exemple du pont et la réponse de Panis à l'argument de Habermas sur l'action sont dans le chapitre « La prétention à la validité et à l'universalité », section « Action et finitude » ; on n'y revient pas.",
        },
        {
          b: "p",
          t: "On y ajoute un point. Habermas (*Vérité et justification*, 1999) distingue l'attitude réfléchie, où l'on sait tout savoir faillible, et la vie quotidienne, où l'on ne peut se contenter d'hypothèses. Panis soutient que, **une fois la prétention au meilleur admise, la distinction entre l'acteur et l'observateur disparaît** : le sujet qui agit n'a pas à tenir son savoir pour absolument vrai ; il lui suffit de le tenir pour meilleur que les options connues. La vie courante n'est plus alors le lieu d'une prétention absolue qu'il faudrait mettre entre parenthèses quand on réfléchit.",
        },
        { b: "h", t: "L'objection sociologique et son autoréfutation" },
        {
          b: "p",
          t: "Une objection vient des sciences humaines : l'acceptation des positions s'explique par des causes psychologiques ou sociales (intérêts, appartenances, modes) et non par de bonnes raisons. Elle prend parfois la forme d'un programme de recherche : le « programme fort » de la sociologie des sciences (David Bloor, *Sociologie de la logique*, 1976, titre original *Knowledge and Social Imagery*) demande d'expliquer de la même manière les croyances vraies et fausses, rationnelles et irrationnelles. Pris comme méthode, il ne se heurte pas à Panis. La difficulté naît quand on en fait une **thèse générale** : toute position n'est acceptée que pour des raisons non rationnelles.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Thèse T : « Toute position est acceptée uniquement pour des raisons non rationnelles. »",
            "Si T est vraie, T elle-même n'est acceptée que pour des raisons non rationnelles.",
            "T n'a donc aucun titre rationnel à l'acceptation : on pourrait la refuser si l'humeur ou le contexte changeait.",
            "Or T émet, comme toute thèse, la prétention d'être rationnellement acceptable : elle contredit sa propre prétention immanente.",
          ],
        },
        {
          b: "p",
          t: "Panis y voit une **généralisation abusive qui s'autoréfute**, avec deux contradictions : une contradiction **autoréférentielle** (la thèse s'applique à elle-même et se relativise), et une contradiction **dialectique** (elle s'oppose à sa propre prétention immanente à la validité ; voir « Justifier une thèse… », sur les types d'autocontradiction). On peut ajouter, pour être équitable, que la parade ordinaire des sociologues est de dire qu'expliquer une croyance par ses causes ne dit rien de sa valeur : c'est la distinction de la **cause** et de la **raison** (voir « Finitude cognitive et faillibilisme »). Elle est correcte, mais elle donne raison à Panis : elle admet que les raisons existent et comptent, ce que la thèse T générale refuse.",
        },
        { b: "h", t: "Le pari de Pascal : une probabilité épistémique, un choix d'action" },
        {
          b: "histoire",
          titre: "le pari (Pensées, fragment 233 de l'édition Brunschvicg)",
          t: "Blaise Pascal (1623-1662) soutient dans les *Pensées* que la raison ne peut décider si Dieu existe, qu'il faut pourtant parier, puisque ne pas choisir est encore choisir, et que le gain possible (une vie bienheureuse infinie) l'emporte sur toute mise finie. Le raisonnement mobilise une **probabilité épistémique** (le degré de confiance qu'on accorde à une hypothèse) et une **espérance de gain**, non une fréquence d'événements. Il est repris dans la théorie de la décision ; il rencontre des objections célèbres (le choix d'un dieu parmi d'autres possibles, l'idée qu'on ne choisit pas de croire, la valeur d'une foi intéressée).",
        },
        {
          b: "p",
          t: "Le pari n'est pas un argument sur la **validité** d'une prédication. Il porte sur un **choix d'action** quand la preuve manque. Il s'inscrit donc dans la distinction que fait « Justifier une thèse… » entre justifier une prédication et choisir une action (« Justifier n'est pas choisir ») : le critère de préférence classe des positions ; le pari classe des **actes** selon leur espérance, avec des valeurs attribuées aux issues. Les deux se complètent : le comparatif peut justifier les arguments dont le pari a besoin (« tel scénario est plus plausible que tel autre »), mais il ne tranche pas à la place de la théorie de la décision.",
        },
        {
          b: "rem",
          titre: "ce que le débat apporte à la théologie islamique",
          t: "La tradition islamique ne fonde pas le devoir de croire sur un calcul d'espérance : les ashʿarites tiennent que l'obligation de connaître Dieu vient de la révélation, et les muʿtazilites de la raison, par le raisonnement (*naẓar*) ; l'un et l'autre visent une connaissance, non une mise (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme »). Le pari trouve plutôt un écho dans l'**action prudentielle** que les juristes admettent sur un fondement probable (*ẓann ghālib*) : par exemple celui qui ne peut déterminer la direction de la prière s'efforce de la trouver par un jugement d'effort (*ijtihād*) et prie selon son meilleur jugement, sans certitude. Ce n'est pas un pari sur l'existence de Dieu, mais le même problème : agir au mieux quand le savoir est partiel.",
        },
        {
          b: "retenir",
          titre: "acceptabilité et action",
          t: [
            "Perceptions et actions courantes prétendent au comparatif : faute de meilleurs outils, on s'y fie sans les tenir pour infaillibles.",
            "Une fois la prétention au meilleur admise, la distinction entre acteur et observateur s'efface.",
            "L'objection sociologique générale (toute position est acceptée pour des raisons non rationnelles) s'autoréfute ; la méthode du programme fort n'est pas visée.",
            "Le pari de Pascal relève de la théorie de la décision ; il complète le critère de préférence sans le remplacer.",
          ],
        },
      ],
    },
    // ───────────────────────────── 8
    {
      id: "enquete",
      titre: "Enquête et fixation des croyances",
      blocs: [
        {
          b: "p",
          t: "Les pragmatistes américains ont eux aussi cherché un statut du savoir qui ne soit ni la certitude ni l'arbitraire. Charles Sanders Peirce et John Dewey placent la connaissance dans l'**enquête** : un processus qui part du doute réel et s'achève quand ce doute est levé. Panis y voit un **parallèle** avec sa thèse, mais aussi une différence nette. Le courant pragmatiste lui-même, le faillibilisme de Peirce et le doute comme irritation sont traités dans « Les grands courants : rationalisme, empirisme, kantisme, constructivisme, phénoménologie » et « Scepticisme, doute et relativisme » ; on étudie ici ce qui touche l'acceptabilité rationnelle.",
        },
        { b: "h", t: "Peirce : fixer les croyances" },
        {
          b: "histoire",
          titre: "« La fixation de la croyance » (1877)",
          t: "Dans « La fixation de la croyance » (*The Fixation of Belief*, 1877), Peirce part de l'idée que le doute est un état d'inquiétude dont on cherche à sortir, et que l'enquête a pour but la **croyance stable**. Il distingue quatre méthodes pour la fixer : la **ténacité** (s'accrocher à ce qu'on croit), l'**autorité** (laisser l'État ou l'Église imposer les croyances), la méthode **a priori** (croire ce qui paraît conforme à la raison) et la méthode de la **science**, la seule qui soit contrôlée par quelque chose d'extérieur à nos opinions. Dans « Comment rendre nos idées claires » (1878), il définit le vrai comme l'opinion sur laquelle tous ceux qui enquêtent finiraient par s'accorder, à la limite de l'enquête.",
        },
        {
          b: "p",
          t: "Panis rapproche cette conception de la sienne : le vrai serait la situation où **aucune raison concrète de douter ne subsiste**, toutes les objections connues ayant été examinées et invalidées, d'où le **consensus des chercheurs** (la « fin de l'enquête »). Cette situation n'est pas idéale : de nombreuses positions sont ainsi exemptes d'objections. Peirce note lui-même que, sur d'innombrables questions, on est parvenu à une opinion définitive sans se croire infaillible. Mais Peirce ajoute que nous sommes si loin de pouvoir conclure qu'une théorie est la vérité même que nous ne pouvons comprendre ce que cela signifierait.",
        },
        { b: "h", t: "Dewey : l'assertabilité garantie" },
        {
          b: "def",
          titre: "assertabilité garantie (warranted assertibility)",
          t: "John Dewey, dans *Logique. La théorie de l'enquête* (*Logic: The Theory of Inquiry*, 1938 ; trad. française, 1967), préfère « **assertabilité garantie** » à « croyance » ou à « connaissance » pour désigner l'état où l'enquête a supprimé le besoin de douter. C'est la **conclusion de l'enquête**, un accord rationnel au moins provisoire. Une conclusion établie ne garantit pas qu'elle le sera toujours : aucune croyance n'est assez établie pour échapper à une enquête ultérieure.",
        },
        {
          b: "rem",
          titre: "une date à corriger",
          t: "La source dont ce passage est tiré donne l'ouvrage de Dewey à une date erronée (1920, qui est celle de *Reconstruction en philosophie*). *Logique. La théorie de l'enquête* est de **1938**.",
        },
        {
          b: "p",
          t: "Le parallèle est étroit : pour Dewey comme pour Panis, un énoncé n'a pas besoin d'être absolument fondé pour être assertable ; il suffit que les possibilités contraires aient été écartées. Le chapitre « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve » a déjà donné l'usage de Dewey dans la justification d'un énoncé d'observation. Le vrai spéculatif des pragmatistes est un **idéal qu'on ne peut jamais être sûr d'avoir atteint** ; Panis dit qu'il sert à **définir la finitude**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Indubitable et infaillible", t: "Une position indubitable (sans raison concrète de douter) n'est pas nécessairement infaillible : l'enquête peut être rouverte. C'est la distinction de la section « Absence d'objection et vraisemblance »." },
            { titre: "Le doute réel", t: "Pour Peirce, on n'a pas à feindre un doute que rien ne motive. Panis l'accorde : sans objection concrète, il est vain de ne pas croire." },
          ],
        },
        { b: "h", t: "Pourquoi la démonstration dialectique n'est pas l'enquête" },
        {
          b: "p",
          t: "Panis juge que la démonstration dialectique et la méthode de l'enquête **se complètent**, mais qu'elle est **irréductible** à l'enquête, pour deux raisons.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le vrai n'est pas une condition de l'acceptabilité", t: "L'enquête vise des croyances vraies, c'est-à-dire sans objection. La démonstration dialectique accepte au contraire des positions **réfutées**, si elles sont meilleures que leurs concurrentes connues." },
            { titre: "Elle hiérarchise des positions toutes problématiques", t: "L'enquête s'arrête quand le doute est levé. La démonstration dialectique **classe** même des positions qui ne sont pas vraies, ce qui lui permet de fonctionner dans les domaines où aucun consensus n'est atteint et où l'enquête n'aboutit pas." },
          ],
        },
        {
          b: "rem",
          titre: "enquête et acceptabilité : la place de chacune",
          t: "On peut donc voir l'enquête comme un **cas favorable** de l'acceptabilité rationnelle : celui où la meilleure position est de surcroît exempte d'objection. L'acceptabilité rationnelle est le concept plus large ; il rend compte aussi des situations, plus fréquentes, où rien n'est assez clair pour que l'enquête s'achève. Cela suppose, comme toujours chez Panis, que la comparaison avec les rivales connues ait été menée sérieusement.",
        },
        {
          b: "retenir",
          titre: "enquête et acceptabilité",
          t: [
            "Peirce : l'enquête fixe des croyances stables par la méthode de la science ; le vrai est la fin idéale de l'enquête.",
            "Dewey : « assertabilité garantie » (1938) ; aucune conclusion n'échappe à une enquête ultérieure.",
            "Panis y voit un parallèle (aucune raison concrète de douter ; vrai comme idéal régulateur), mais la démonstration dialectique classe aussi des positions non vraies et s'en distingue.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    vf("e01", 1, ["niveaux"], "Selon Panis, la finitude interdit toute prétention à l'acceptation rationnelle, y compris sur ce que nous connaissons aujourd'hui.", false, "Elle limite seulement la prétention à l'universalité (tout être rationnel, en tout temps et en tout lieu). Sur le présent et les lieux connus, une acceptabilité rationnelle reste possible."),
    qcm("e02", 1, ["niveaux"], "Qu'est-ce que la finitude touche, dans le conflit avec la prétention à l'universalité ?", [
      o("L'avenir et les lieux inconnus.", "On ne peut garantir qu'un argument futur ou un être rationnel inconnu ne remettra pas l'acceptation en cause.", true),
      o("Le présent et les lieux connus.", "C'est justement ce qu'elle laisse accessible : on peut y faire l'état des raisons avancées."),
      o("Tout, sans exception.", "Ce serait un scepticisme que Panis refuse ; la finitude est localisée."),
      o("Rien : elle ne concerne que la psychologie.", "La finitude cognitive est une thèse sur les procédures de preuve, non sur la psychologie."),
    ]),
    vf("e03", 1, ["probable"], "Pour Panis, « probable » signifie « incertain ».", false, "Toute position est incertaine selon les procédures actuelles : défendre l'incertain reviendrait à défendre toutes les positions. « Probable » signifie plutôt « plus de chances d'être vrai que les concurrentes »."),
    vf("e04", 1, ["objection"], "Une position réfutée est nécessairement rejetée.", false, "Rejeté n'est pas réfuté : la physique quantique, qui ne rend pas compte de la gravité, reste la meilleure position connue et n'est donc pas rejetée."),
    vf("e05", 1, ["enquete"], "Dewey préfère « assertabilité garantie » à « croyance » ou « connaissance » pour désigner la conclusion de l'enquête.", true, "C'est le sens de sa Logique. La théorie de l'enquête (1938) : l'état où l'enquête a supprimé le besoin de douter, sans garantir que la conclusion ne sera jamais révisée."),
    qcm("e06", 1, ["verite"], "Qui a défini la vérité comme une idéalisation de l'acceptabilité rationnelle dans Raison, vérité et histoire (1981) ?", [
      o("Hilary Putnam.", "Il soutient que le vrai est ce qui serait justifié dans des conditions épistémiques idéales.", true),
      o("Charles Sanders Peirce.", "Il définit le vrai par l'accord final des enquêteurs, mais ce n'est pas l'ouvrage de 1981."),
      o("Karl Popper.", "Il parle de vérisimilitude, non d'acceptabilité idéalisée."),
      o("Pierre Duhem.", "Il est l'auteur de La théorie physique (1906), sur la sous-détermination des théories."),
    ]),
    // ───────── niveau 2
    qcm("e07", 2, ["connues"], "La formule « tout au plus tous les êtres rationnels connus » signifie :", [
      o("Que la prétention ne va pas au-delà des êtres rationnels connus : c'est ce qui la limite.", "Seule cette lecture limite vraiment la prétention à l'universalité.", true),
      o("Que la prétention vise au moins ces êtres, et peut-être d'autres.", "C'est la lecture « au moins », qui ne limite rien et rejoint l'universalité."),
      o("Que quelques êtres connus suffisent.", "Le concept de validité est binaire : « quelques » est exclu."),
      o("Que les êtres inconnus doivent être ignorés pour toujours.", "On les ignore pour l'instant, sans nier qu'ils puissent un jour être connus."),
    ]),
    vf("e08", 2, ["locutions"], "Les propositions hypothétiques (« si on admet les axiomes x et la règle w, alors P ») suppriment la contradiction entre la prétention à l'universalité et la finitude.", false, "Elles sont universellement acceptables parce qu'elles disent peu, mais elles ne légitiment pas la prétention à l'universalité propre aux prédications ordinaires : la contradiction reste."),
    qcm("e09", 2, ["probable"], "Pourquoi Panis juge-t-il la plus grande probabilité à la fois insuffisante et superflue ?", [
      o("Elle ne limite pas la prétention à l'universalité, et la locution « compte tenu des positions connues » suffit.", "C'est la conclusion de l'examen du probable.", true),
      o("Parce que les probabilités sont toujours fausses.", "Rien de tel : le problème est la portée de la prétention, non la fausseté des probabilités."),
      o("Parce que le calcul des probabilités est interdit.", "Il n'est pas interdit ; il ne remplace simplement pas la prétention à la validité."),
      o("Parce que le probable est un cas de certitude.", "Le probable est une valeur intermédiaire, pas une certitude."),
    ]),
    vf("e10", 2, ["verite"], "Selon Panis, l'acceptabilité rationnelle d'une position a des degrés.", false, "Il s'oppose à Putnam sur ce point : une position est meilleure ou non meilleure ; la graduation concerne seulement la préférence entre positions et la force de la démonstration."),
    qcm("e11", 2, ["vraisemblance"], "La conjecture de Goldbach est-elle « vraisemblable » au sens de Panis ?", [
      o("Non : l'absence de démonstration est une objection, car elle ne satisfait pas sa prétention à la justification.", "Elle n'est pas réfutée, mais mal justifiée ; elle n'est donc pas vraisemblable au sens strict.", true),
      o("Oui : elle n'est pas réfutée.", "Une position non réfutée mais non démontrée rencontre une objection de justification."),
      o("Oui : elle est vérifiée sur beaucoup de nombres pairs.", "Des vérifications nombreuses ne tiennent pas lieu de démonstration."),
      o("La question n'a pas de sens pour une conjecture.", "Elle a un sens : la notion s'applique à toute position qui prétend à la validité."),
    ]),
    vf("e12", 2, ["verisimilitude"], "Le mot « vérisimilitude » vient de Karl Popper, qui l'employait pour comparer des théories reconnues fausses.", true, "Popper en fait l'outil de comparaison de théories toutes fausses ; Panis reprend le mot avec une autre définition."),
    qcm("e13", 2, ["comparatif"], "Sur quel mode Panis veut-il que se fassent les prédications assertives ?", [
      o("Le mode du meilleur : « A est B est meilleure que les autres prédications concurrentes connues ».", "C'est la prétention retenue, qui évite dogmatisme et relativisme.", true),
      o("Le mode du certain : « A est certainement B ».", "La finitude l'interdit."),
      o("Le mode du probable : « A est probablement B ».", "Insuffisant et superflu."),
      o("Le mode du possible : « A est peut-être B ».", "Plusieurs contradictoires peuvent être possibles ensemble."),
    ]),
    vf("e14", 2, ["concurrence"], "Deux descriptions d'un même domaine à des niveaux différents (meubles et particules) sont toujours des positions concurrentes.", false, "Putnam montre qu'elles peuvent toutes deux être justes et non rivales : demander laquelle est la meilleure indépendamment du contexte n'a pas de sens."),
    // ───────── niveau 3
    val("e15", 3, ["connues"], ["c → t", "¬t"], "¬c", "C'est un modus tollens : si la cohérence avec les données suffisait, des théories contradictoires seraient toutes acceptables ; or ce n'est pas le cas ; donc la cohérence ne suffit pas."),
    val("e16", 3, ["verisimilitude"], ["s → f", "f → o", "¬o"], "¬s", "On enchaîne s → f et f → o pour obtenir s → o, puis un modus tollens avec ¬o : le superlatif littéral prétendrait connaître l'avenir, que la finitude interdit."),
    val("e17", 3, ["objection"], ["v → j", "j → a"], "v → a", "Syllogisme hypothétique : prétendre à la validité implique prétendre à la justification, qui implique prétendre à l'acceptabilité rationnelle."),
    val("e18", 3, ["objection", "vraisemblance"], ["e → a", "a"], "e", "Invalide : c'est l'affirmation du conséquent. Une position acceptable peut rencontrer des problèmes (la physique quantique), donc ne pas être exempte d'objection ; e est faux dans le contre-modèle où a est vraie et e fausse."),
    qcm("e19", 3, ["locutions"], "Quelle est la réponse de Panis à la régression des justifications (« P est acceptable aujourd'hui » devrait elle-même se justifier, et ainsi de suite) ?", [
      o("La régression n'a pas lieu si « P est rationnellement acceptable compte tenu de C » est universellement valide, car la validité universelle suffit à justifier.", "C'est sa réponse : la série s'arrête parce que la proposition méta peut être universellement valide.", true),
      o("Il admet la régression et l'accepte comme infinie.", "Il la juge évitable : elle retomberait dans le dilemme de la finitude."),
      o("Il interdit de justifier les propositions sur l'acceptabilité.", "Il les justifie, précisément par leur validité universelle."),
      o("Il remplace la justification par la probabilité.", "La probabilité est écartée comme insuffisante et superflue."),
    ]),
    qcm("e20", 3, ["incommensurabilite"], "Quelle est la réponse de Panis à l'objection de Putnam selon laquelle la thèse de l'incommensurabilité s'autoréfute ?", [
      o("La thèse présuppose la possibilité de comprendre et de traduire (au sens large), elle ne la nie pas : elle nie seulement une traduction terme à terme.", "Putnam a raison que la justification suppose compréhension et traduction, mais il a tort d'y voir une autocontradiction.", true),
      o("La thèse est autocontradictoire, donc fausse.", "Panis la défend contre cette objection."),
      o("L'incommensurabilité est une intraduisibilité absolue.", "Il écarte précisément cette lecture."),
      o("Putnam n'a jamais formulé d'objection.", "L'objection existe, et Panis y répond."),
    ]),
    qcm("e21", 3, ["probable"], "Quelle objection Panis met-il de côté (« peu importe à ce stade ») au sujet de la probabilité mathématique comme prétention à la validité ?", [
      o("Le calcul des probabilités devrait lui-même être justifié par un calcul des probabilités : circularité.", "C'est l'objection de circularité qu'il laisse de côté pour examiner la prétention à la plus grande probabilité.", true),
      o("Les probabilités sont toujours négatives.", "Les probabilités sont comprises entre 0 et 1 ; l'objection n'a rien à voir."),
      o("Les probabilités ne s'appliquent qu'aux jeux de hasard.", "Ce n'est pas l'objection évoquée, et la probabilité épistémique dépasse le hasard."),
      o("La probabilité est un autre nom du vrai.", "Le probable est une valeur intermédiaire entre le vrai et le faux."),
    ]),
    nb("e22", 3, ["concurrence"], "Dans l'exemple de Putnam (un monde de trois individus), combien d'objets compte le logicien qui admet toutes les sommes mérologiques non vides ?", 7, "Il y a 2³ − 1 = 7 sommes non vides : les 3 individus, les 3 sommes de deux et la somme des trois. Le logicien à la manière de Carnap n'en compte que 3 : deux comptes corrects dans leur cadre."),
    nb("e23", 3, ["comparatif"], "Combien de valeurs le code final de Panis (meilleur / non meilleur) retient-il, malgré les quatre issues possibles d'une comparaison (meilleure, plus mauvaise, équivalente, vraie) ?", 2, "« Plus mauvaise » et « équivalente » se rangent sous « non meilleure », « vraie » sous « meilleure » : le code reste bivalent, donc deux valeurs."),
    vf("e24", 3, ["action"], "La méthode du programme fort de la sociologie des sciences (expliquer de la même manière croyances vraies et fausses) se heurte à l'argument d'autoréfutation de Panis.", false, "L'autoréfutation vise la thèse générale « toute position est acceptée uniquement pour des raisons non rationnelles », non la méthode, qui n'affirme pas l'absence de raisons."),
    // ───────── niveau 4
    qcm("e25", 4, ["connues"], "Pourquoi Panis refuse-t-il de réduire les « positions connues » à l'information disponible ?", [
      o("Parce que plusieurs théories contradictoires s'accordent avec les mêmes données : il faut y inclure théories admises, objections et règles d'inférence.", "C'est l'argument de la sous-détermination (Duhem), contre le cohérentisme.", true),
      o("Parce que l'information disponible est toujours fausse.", "Elle n'est pas fausse : elle est insuffisante pour départager."),
      o("Parce que le principe de non-contradiction est révisable.", "Il est incontestable aujourd'hui ; ce n'est pas l'argument."),
      o("Parce que les objections ne comptent pas.", "Elles comptent au contraire : elles font partie des positions connues."),
    ]),
    qcm("e26", 4, ["comparatif"], "Que devient le cas d'une position réfutée, même contradictoire en interne, selon la définition de la validité sous finitude ?", [
      o("Elle peut être valide si elle est meilleure que ses concurrentes connues.", "« Valide » signifie « rationnellement acceptable aujourd'hui, compte tenu des positions connues ».", true),
      o("Elle est invalide, puisque réfutée.", "Réfuté n'est pas rejeté ; la validité est comparative."),
      o("Elle est vraie.", "Valide et vrai ne se confondent pas."),
      o("Elle est équivalente à toutes les autres.", "Ce serait du relativisme, que le comparatif refuse."),
    ]),
    qcm("e27", 4, ["verite"], "Quelle distinction Panis, avec Toulmin, fait-il sur l'énoncé « B est meilleure que A compte tenu des données D » ?", [
      o("Il est intemporel (universellement acceptable) ; c'est la position B qui peut cesser d'être meilleure si D change.", "« Valide, mais plus maintenant » est donc un emploi erroné : la comparaison est relative à D.", true),
      o("Il est faux dès que D change.", "Il reste vrai relativement à D."),
      o("Il est sans prétention à l'universalité.", "Il y prétend légitimement."),
      o("Il est probabiliste.", "Il ne parle pas de chances, mais d'une comparaison."),
    ]),
    qcm("e28", 4, ["vraisemblance"], "Comment Panis répond-il à l'objection que plusieurs positions concurrentes pourraient être vraisemblables à la fois ?", [
      o("Cela n'arrive qu'en ne tenant compte que de quelques prétentions ; avec toutes, c'est logiquement impossible.", "Les objections que chacune oppose à l'autre sont des problèmes pour l'autre.", true),
      o("Il admet cette coexistence comme normale.", "Elle violerait la non-contradiction."),
      o("Il interdit de comparer des positions vraisemblables.", "Au contraire, la comparaison est le critère."),
      o("Il la réserve aux seules positions réfutées.", "Le raisonnement porte sur l'ensemble des prétentions, non sur le fait d'être réfuté."),
    ]),
    qcm("e29", 4, ["incommensurabilite"], "Quel terrain commun Panis propose-t-il pour comparer des paradigmes ?", [
      o("Les prétentions immanentes, comme la non-contradiction, qu'on ne peut contester sans contester toute contestation.", "Elles sont incontestables et applicables à tous les domaines.", true),
      o("Une langue neutre où traduire terme à terme.", "L'incommensurabilité nie précisément cette traduction."),
      o("Les observations seules.", "Elles ne départagent pas (sous-détermination)."),
      o("L'autorité de la communauté scientifique.", "Une autorité n'est pas un critère de comparaison rationnelle."),
    ]),
    qcm("e30", 4, ["action"], "Le pari de Pascal relève, d'après le chapitre, de :", [
      o("La théorie de la décision : une probabilité épistémique et une espérance de gain pour choisir une action.", "Il porte sur un choix d'action, non sur la validité d'une prédication.", true),
      o("Une preuve démonstrative de l'existence de Dieu.", "Pascal affirme que la raison ne peut décider ; le pari n'est pas une preuve."),
      o("Une fréquence statistique.", "Il ne s'agit pas d'une proportion d'événements."),
      o("Une réfutation du critère de préférence.", "Les deux se complètent, sans se substituer."),
    ]),
    qcm("e31", 4, ["enquete"], "Pourquoi, d'après Panis, la démonstration dialectique n'est-elle pas réductible à la méthode de l'enquête de Peirce et Dewey ?", [
      o("Parce que le vrai n'est pas une condition de l'acceptabilité et qu'elle hiérarchise des positions toutes problématiques.", "L'enquête vise des croyances sans objection ; la démonstration dialectique accepte des positions réfutées si elles sont meilleures.", true),
      o("Parce que l'enquête est toujours irrationnelle.", "Panis la juge complémentaire, non irrationnelle."),
      o("Parce que la démonstration dialectique exclut le doute.", "Elle le suppose au contraire."),
      o("Parce que Peirce n'a jamais parlé du vrai.", "Peirce le définit comme fin de l'enquête."),
    ]),
    vf("e32", 4, ["locutions"], "Une proposition tempérée par des locutions modératrices est universellement acceptable sans que la prétention à l'universalité de toute prédication soit pour autant légitimée.", true, "C'est le piège que signale Panis : on évite la contradiction en ne disant presque rien, sans légitimer la prétention propre aux prédications non tempérées."),
    // ───────── niveau 5
    qcm("e33", 5, ["niveaux", "locutions"], "Panis soutient qu'une proposition P' du type « compte tenu des positions C, P est rationnellement acceptable » peut prétendre à l'universalité. Pourquoi cela ne contredit-il pas la finitude ?", [
      o("Parce que l'universalité porte sur un énoncé relatif à un état de connaissance, non sur le contenu P soustrait au temps.", "P' ne dit pas que P vaut toujours, mais que P est acceptable relativement à C, ce qui peut se soutenir sans limite de temps.", true),
      o("Parce que P' est une proposition hypothétique qui ne dit rien.", "Ce serait la parade des locutions modératrices, que Panis distingue de cette thèse."),
      o("Parce que la finitude n'existe pas pour les énoncés sur l'acceptabilité.", "Il maintient la finitude pour les contenus, et admet seulement que les énoncés méta puissent être universellement valides."),
      o("Parce que P' est toujours vraie.", "Elle peut contenir des erreurs de fait corrigibles."),
    ]),
    qcm("e34", 5, ["verite", "comparatif"], "Quelle différence principale sépare Panis de Putnam sur le rapport entre acceptabilité et vérité ?", [
      o("Putnam idéalise l'acceptabilité pour définir la vérité et la juge graduelle ; Panis la garde comme statut présent, comparatif et binaire.", "Il refuse de passer à la limite idéale et de lui donner des degrés.", true),
      o("Putnam nie toute acceptabilité ; Panis l'affirme.", "Putnam analyse l'acceptabilité, il ne la nie pas."),
      o("Panis définit la vérité par la fréquence ; Putnam par la probabilité.", "Ni l'un ni l'autre ne propose cela."),
      o("Ils sont d'accord sur tous les points.", "Panis critique explicitement la graduation d'acceptabilité chez Putnam."),
    ]),
    qcm("e35", 5, ["verisimilitude", "comparatif"], "Pourquoi Panis passe-t-il du superlatif au comparatif ?", [
      o("Le superlatif, pris à la lettre, prétend qu'aucune position future n'égalera la sienne, ce qui outrepasse la finitude ; le comparatif porte sur les positions connues.", "Le comparatif évite le relativisme (hiérarchie) et le dogmatisme (il n'exclut pas de meilleures positions à venir).", true),
      o("Parce que le comparatif est plus long à écrire.", "La raison est logique, non stylistique."),
      o("Parce que le superlatif est toujours faux.", "Il n'est pas faux, il est impossible à prétendre sans connaître l'avenir."),
      o("Parce que le comparatif exclut toute hiérarchie.", "Il en établit une."),
    ]),
    qcm("e36", 5, ["action", "probable"], "Quelle erreur le chapitre signale-t-il dans l'idée que le pari de Pascal et le critère de préférence se concurrenceraient ?", [
      o("Le critère classe des positions (prédications) ; le pari classe des actions selon leur espérance ; le comparatif peut justifier les arguments dont le pari a besoin.", "Ce sont deux problèmes différents, qui se complètent.", true),
      o("Le critère s'applique aux actions comme aux positions, sans réserve.", "Il vaut universellement pour les prédications, seulement occasionnellement pour les actions."),
      o("Le pari repose sur une fréquence statistique.", "Il repose sur une probabilité épistémique."),
      o("Les deux sont des preuves de l'existence de Dieu.", "Aucun des deux n'est présenté ainsi."),
    ]),
    qcm("e37", 5, ["enquete", "verite"], "En quoi Peirce et Panis se rejoignent-ils sur le « vrai » comme fin de l'enquête, et en quoi se séparent-ils ?", [
      o("Tous deux tiennent le vrai spéculatif pour un idéal qu'on ne peut jamais être sûr d'avoir atteint ; mais Panis hiérarchise aussi des positions non vraies, ce que l'enquête ne fait pas.", "Le vrai sert à définir la finitude ; l'acceptabilité rationnelle est plus large que l'enquête réussie.", true),
      o("Ils soutiennent tous deux que le vrai est atteint aujourd'hui.", "Ils le tiennent pour un idéal."),
      o("Ils nient tous deux l'existence de positions meilleures.", "La hiérarchie des positions est au cœur de Panis."),
      o("Peirce rejette l'enquête, Panis l'adopte.", "Peirce en est le théoricien."),
    ]),
  ] satisfies Exercice[],
};
