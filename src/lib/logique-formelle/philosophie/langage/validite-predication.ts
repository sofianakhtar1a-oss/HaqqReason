import type { Chapitre, Exercice } from "../../contenu/types";

type Niv = 1 | 2 | 3 | 4 | 5;
/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste = false) => (juste ? { t, pourquoi, juste: true } : { t, pourquoi });
const qcm = (id: string, niveau: Niv, notions: string[], question: string, options: ReturnType<typeof o>[], plusieurs = false): Exercice => ({
  id,
  niveau,
  notions,
  type: "qcm",
  question,
  options,
  ...(plusieurs ? { plusieurs: true } : {}),
});
const vf = (id: string, niveau: Niv, notions: string[], affirmation: string, juste: boolean, pourquoi: string): Exercice => ({ id, niveau, notions, type: "vraifaux", affirmation, juste, pourquoi });

export const validitePredication: Chapitre = {
  id: "validite-predication",
  titre: "Prédication et prétention à la validité",
  resume:
    "Thèse de Panis : toute prédication émise prétend à la validité ; dimensions du langage, phrase et proposition, conditions d'application (langue, intelligibilité, contexte), exclusions (questions, hypothèses, définitions), méthodes sémantique et pragmatique, Habermas et Apel, trois mondes.",
  notions: [
    { id: "porteurs", nom: "Phrase, proposition, énonciation : les porteurs de vérité et de validité" },
    { id: "dimensions", nom: "Les dimensions du langage : syntaxique, sémantique, pragmatique, herméneutique" },
    { id: "validite", nom: "Trois sens de « valide » : inférence, position, objet ; le code de valeurs" },
    { id: "predication", nom: "La prédication assertive : décitation, nature des termes, modes de la copule" },
    { id: "conditions", nom: "Les conditions d'application : langue particulière et intelligibilité" },
    { id: "contexte", nom: "Contexte et extension des termes : une prédication valide ici, non valide ailleurs" },
    { id: "objet-sujet", nom: "L'objet et le sujet logique d'une proposition" },
    { id: "exclusions", nom: "Ce qui échappe à la validité : énoncés à effet, juxtapositions, questions, hypothèses, définitions de nom, jugement esthétique" },
    { id: "intention", nom: "Le locuteur et son intention : la thèse, ses objections, le cercle herméneutique, vérité et assertion" },
    { id: "champ", nom: "Le champ de la validité : l'idéal inaccessible, les ordres, le probable, les énoncés modaux" },
    { id: "immanente", nom: "Prétention immanente et prétention pragmatique : relation ternaire et ordre de dépendance" },
    { id: "mondes", nom: "Habermas : les trois mondes et leurs prétentions ; les critiques de Panis" },
    { id: "methode", nom: "La méthode sémantique corrigée : domaine et mode de la copule, ses limites" },
  ],
  sections: [
    // ───────────────────────────── 1
    {
      id: "porteurs",
      titre: "Phrase, proposition, porteurs de vérité",
      blocs: [
        {
          b: "p",
          t: "Quand tu dis d'une affirmation qu'elle est vraie, ou juste, ou acceptable, tu qualifies **quelque chose**. Mais quoi, exactement : la suite de mots que tu viens de lire, ce qu'elle veut dire, ou le fait que quelqu'un l'a dite ? La question paraît pointilleuse. Elle commande pourtant tout ce chapitre, dont la thèse tient en une ligne : **toute prédication émise prétend à la validité**. Avant de dire ce que cela signifie, il faut savoir de quoi on parle quand on dit « prédication » et ce qui, au juste, se trouve évalué.",
        },
        {
          b: "rem",
          titre: "ce que ce chapitre fait, et ce qu'il laisse aux voisins",
          t: "La thèse est celle de Panis dans *La démonstration dialectique*, qui est la source principale de ce chapitre. Le chapitre « Définir, nommer, employer les mots » a déjà posé la différence entre juxtaposer des termes et prédiquer, la règle des deux termes et l'alternative entre prétention contingente et prétention immanente : on ne les redit pas, on les **développe**. Le chapitre « La prétention à la validité et à l'universalité » (domaine « Théorie de la connaissance ») traite de ce que cette prétention contient une fois admise : le locuteur idéal, l'irréfutabilité, l'universalité. Ici, on reste du côté du **langage** : ce qui est évalué, dans quelles conditions, et par quelle méthode on recense ce que prétend un énoncé.",
        },
        { b: "h", t: "Trois candidats" },
        {
          b: "def",
          titre: "phrase, proposition, énonciation",
          t: [
            "Une **phrase** est une suite de mots (ou de signes) d'une langue donnée, avec sa grammaire : « La table est verte », *Der Tisch ist grün*, ou la formule d'un langage symbolique. C'est l'objet **linguistique**.",
            "Une **proposition** est le contenu signifié par une phrase : ce qui est dit, indépendamment de la langue qui le dit. C'est l'objet **sémantique**.",
            "Une **énonciation** (ou énoncé pris comme événement) est l'acte de dire cette phrase à tel moment, par tel locuteur, avec telles intentions. C'est l'objet **pragmatique**.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Deux phrases, une proposition",
              t: "« La table est verte », *Der Tisch ist grün* et *The table is green* sont trois phrases de trois langues. Elles disent la même chose : une seule proposition. La traduction suppose cette identité de contenu.",
            },
            {
              titre: "Une phrase, plusieurs propositions",
              t: "« Socrate court » peut dire qu'il est en train de courir, qu'il est capable de courir, ou qu'il a l'habitude de courir. La même phrase, selon la lecture, exprime des propositions différentes, qui n'ont pas les mêmes conditions de vérité. Une phrase **ambiguë** n'est donc pas un porteur unique.",
            },
            {
              titre: "Une phrase, plusieurs énonciations",
              t: "« La table est verte » dite par quelqu'un qui sait qu'elle est brune, pour tromper, n'est pas la même énonciation que la même phrase dite sincèrement. Phrase et proposition sont identiques ; l'acte ne l'est pas.",
            },
          ],
        },
        {
          b: "piege",
          titre: "la proposition n'est pas un objet évident",
          t: "Dire que deux phrases « expriment la même proposition » suppose qu'on sache quand deux phrases ont **exactement** le même contenu. Quine en a fait une objection de fond : pas d'entité sans critère d'identité, et les propositions n'en ont pas de clair. Le chapitre « Ce qui rend vrai » (logique « Vérifacteurs : ce qui rend vrai ») présente les trois porteurs du point de vue de ce qui rend vrai ; ici, on ne tranche pas la métaphysique des propositions, on retient seulement que la phrase, son contenu et son énonciation se distinguent.",
        },
        { b: "h", t: "Qui porte la vérité ? Un débat ancien" },
        {
          b: "histoire",
          titre: "d'Aristote à Habermas : ce qui est vrai ou faux",
          t: [
            "Aristote ouvre le *De l'interprétation* par un schéma qui sera longtemps celui de la philosophie du langage : les sons de la voix sont les signes des états de l'âme, les écritures sont les signes des sons ; les états de l'âme sont les mêmes pour tous, comme les choses dont ils sont les ressemblances (chap. 1, 16a). Paroles, pensées, choses : trois étages. Il ajoute que le vrai et le faux ne se trouvent que là où il y a **composition ou division** : un nom seul (« homme », « blanc ») n'est ni vrai ni faux. Au chapitre 4, il appelle *logos apophantikos* le discours **déclaratif**, le seul qui soit vrai ou faux, par différence avec la prière, qui n'est ni l'un ni l'autre (17a).",
            "Les stoïciens ajoutent un troisième terme entre le son et la chose : le **lekton**, le « dicible », ce qui est signifié et que l'esprit saisit. Le *lekton* complet qui est vrai ou faux s'appelle *axiōma* (Diogène Laërce, VII, 65). C'est l'ancêtre de la proposition (voir le chapitre « La logique des stoïciens » de la logique « Syllogistique »).",
            "Bernard Bolzano (*Wissenschaftslehre*, 1837) pose des « propositions en soi » (*Sätze an sich*), vraies ou fausses, qu'elles soient pensées ou non. Frege (« Der Gedanke », 1918) fait de la **pensée** le porteur primaire de la vérité et lui donne une existence indépendante de ceux qui la saisissent. À l'inverse, Austin (« Truth », 1950) soutient que ce sont des **affirmations** (*statements*) qui sont vraies ou fausses, c'est-à-dire des actes faits avec des phrases à une occasion donnée ; Strawson, dans le même débat, voit dans « est vrai » une manière d'endosser ce qu'on dit. Habermas (« Wahrheitstheorien », 1973) reprend le point en liant la vérité à ce qu'un locuteur **asserte**.",
          ],
        },
        {
          b: "rem",
          titre: "dans la tradition arabe : le khabar",
          t: "Les théologiens, les grammairiens et les rhétoriciens arabes ont leur propre réponse. Le **khabar** (la « nouvelle », l'énoncé déclaratif) est défini comme le discours susceptible d'être qualifié de **ṣidq** (véridique) ou de **kadhib** (menteur) ; le reste du discours, qui ne se juge pas ainsi (ordre, interdiction, question, souhait, appel), est l'**inshāʾ**. Le choix de ce porteur, un énoncé en tant qu'il rapporte, est plus proche de l'*apophantikos* d'Aristote que de la proposition de Bolzano. Le chapitre « Les solutions arabes et médiévales » (logique « Paradoxes et vérité ») et le chapitre « Le vrai et le réel dans la tradition islamique » (logique « Vérifacteurs : ce qui rend vrai ») exposent les définitions du khabar et du ṣidq ; on y reviendra plus bas pour l'*inshāʾ*.",
        },
        {
          b: "p",
          t: "Panis ne prend pas parti. Sa position est même la plus économique : **peu importe** de quel porteur on parle. La validité qu'il étudie s'applique à une **prédication**, et une prédication peut se considérer comme phrase, comme proposition ou comme énonciation. Chaque fois qu'on l'évalue, on évalue la même chose sous un angle différent. Ce choix a un prix : il faut dire en quoi consistent ces angles (section suivante), et il évite à la thèse de dépendre d'une doctrine particulière des propositions. Il laisse de côté, en revanche, la question de ce qui rend la proposition valide, que Panis juge sans effet sur sa thèse : tout dépend du type de proposition (pour une axiomatique, ce sont surtout les axiomes et les règles ; pour un énoncé sur le monde, quelque chose qui n'est pas du langage).",
        },
        {
          b: "retenir",
          t: [
            "Phrase (suite de mots d'une langue), proposition (contenu signifié) et énonciation (acte de dire) sont trois objets distincts, dont les dimensions sont linguistique, sémantique et pragmatique.",
            "Deux phrases peuvent dire la même chose ; une phrase ambiguë peut dire plusieurs choses (« Socrate court »).",
            "Le débat sur le porteur de vérité va d'Aristote (*logos apophantikos*) et des stoïciens (*lekton*) à Bolzano, Frege, Austin et Strawson ; la tradition arabe parle du khabar.",
            "Panis ne choisit pas : la validité s'applique à une prédication, quel que soit l'angle sous lequel on la considère.",
          ],
        },
      ],
    },
    // ───────────────────────────── 2
    {
      id: "dimensions",
      titre: "Dimensions syntaxique, sémantique, pragmatique",
      blocs: [
        {
          b: "p",
          t: "Ces trois objets correspondent à trois façons d'étudier un langage. Panis les prend dans une tripartition classique, qu'il utilise pour dire **sur quoi porte** une évaluation.",
        },
        {
          b: "def",
          titre: "syntaxe, sémantique, pragmatique",
          t: [
            "La **syntaxe** (ou dimension linguistique) étudie les propriétés formelles des expressions et leurs relations mutuelles, sans regarder ce qu'elles signifient : la forme visible ou audible, qu'il s'agisse d'une langue (« La table est verte », *Der Tisch ist grün*) ou d'un langage symbolique (« T(v) »).",
            "La **sémantique** étudie la relation des expressions à ce qu'elles désignent, en faisant abstraction de celui qui parle.",
            "La **pragmatique** étudie ce qui prend en compte le locuteur : l'acte de langage, l'énonciation, les intentions, l'usage dans une situation.",
          ],
        },
        {
          b: "histoire",
          titre: "une division venue de la théorie des signes",
          t: [
            "Charles Morris (*Foundations of the Theory of Signs*, 1938) a introduit les trois termes, dans la lignée de la théorie du signe de Peirce. Rudolf Carnap les a repris et précisés (*Foundations of Logic and Mathematics*, 1939, puis *Introduction to Semantics*, 1942) : pour lui, on parle de pragmatique dès que le locuteur est pris en compte, seul ou combiné aux deux autres points de vue ; on parle de sémantique quand on fait abstraction du locuteur mais qu'on considère ce que désignent les expressions ; de syntaxe quand on fait abstraction des deux.",
            "L'idée est plus ancienne. Karl Bühler (*Sprachtheorie*, 1934) distinguait déjà trois fonctions du signe : l'expression de celui qui parle, l'appel à celui qui écoute, la représentation des choses. Karl-Otto Apel rappelle qu'un texte d'Ammonius, dans son commentaire du *De l'interprétation*, attribue à Théophraste l'idée que le discours a deux relations, l'une à l'auditeur (c'est l'affaire de la rhétorique et de la poétique), l'autre aux choses (c'est l'affaire du philosophe, qui réfute le faux et prouve le vrai). D'autres découpages existent, comme celui de Claude Hagège en trois points de vue sur la langue. Les fonctions de Jakobson, qui prolongent Bühler, sont étudiées dans le chapitre « Actes de langage, implicature et communication ».",
          ],
        },
        {
          b: "ex",
          titre: "une même phrase, trois évaluations",
          t: "Prends « La table est verte ». **Syntaxe** : est-ce une phrase bien formée du français ? Oui (sujet, copule, attribut). **Sémantique** : que dit-elle, et est-ce le cas ? Il faut savoir quelle table, quel vert, et regarder. **Pragmatique** : qui la dit, à qui, pourquoi ? Si je la dis pour t'induire en erreur alors que je sais la table brune, ma phrase est correcte et peut même être vraie par hasard, mais mon acte ne l'est pas. Une même évaluation de validité peut donc buter sur l'un ou l'autre de ces trois points.",
        },
        {
          b: "rem",
          titre: "la tripartition simplifie",
          t: "Les trois dimensions ne se séparent pas toujours aussi nettement que dans le schéma. Pour savoir si « verdâtre » est à peu près synonyme de « verte » et « vermillon » ne l'est pas, il faut regarder à la fois la **forme** des mots (le suffixe *-âtre* atténue) et leur **sens** : l'étude de la synonymie mêle langue et signification. La division sert à distinguer des angles d'attaque, non à découper le réel en trois morceaux étanches.",
        },
        { b: "h", t: "Une quatrième dimension : l'histoire des mots" },
        {
          b: "def",
          titre: "dimension herméneutique",
          t: "La **dimension herméneutique** du langage est l'influence de l'histoire d'un mot, de son étymologie, de la tradition qui l'a porté, sur ce qu'il signifie aujourd'hui. « Fraternité » et *Brüderlichkeit* se traduisent l'un par l'autre, mais ne portent pas la même histoire politique.",
        },
        {
          b: "p",
          t: "Austin (« Un plaidoyer pour les excuses », 1956-1957) note qu'un mot ne se débarrasse jamais tout à fait de son étymologie, et que l'histoire des mots conduit à des images simples de la manière dont les choses se font : « mobile » ou « impulsion » conservent le modèle mécanique d'une chose mise en mouvement ou poussée. Hans-Georg Gadamer (*Vérité et méthode*, 1960) a fait de cette dimension le centre de la philosophie herméneutique : on ne comprend un texte qu'à travers la tradition qui le porte. Pour la linguistique historique du sens, voir le chapitre « Linguistique : naissance et courants (Dauzat) » ; pour la reconstruction des textes, le chapitre « Langage, pensée, cognition et traduction ».",
        },
        { b: "h", t: "Quelles dimensions pour quelles prédications ?" },
        {
          b: "p",
          t: "La thèse de Panis est que la validité s'applique à **tous les types** de prédications, mais pas toujours avec les mêmes dimensions. Ce que Panis appelle le « code de la vérité empirique » les mobilise toutes ; le concept plus général de validité, lui, tolère que certaines manquent.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un énoncé sur le monde objectif",
              t: "« La table est verte » : syntaxe (la phrase est bien formée), sémantique (on sait ce qu'est une table verte), pragmatique (quelqu'un l'affirme à une occasion). Les trois dimensions interviennent.",
            },
            {
              titre: "Un énoncé d'un système formel non interprété",
              t: "« X(y) », dans un système hypothétique dont les symboles ne désignent rien : on ne regarde que si la formule est bien formée et dérivable. Seule la dimension linguistique est mobilisée ; la validité est alors celle de la dérivation dans le système.",
            },
            {
              titre: "Un énoncé normatif",
              t: "« Il faut aider son prochain » : il n'y a rien à constater dans le monde, mais un sens à comprendre et un usage à situer (qui le dit, pour appeler à quoi). Sens et usage entrent en jeu ; il n'y a pas de constatation à faire.",
            },
          ],
        },
        {
          b: "retenir",
          t: [
            "Syntaxe : la forme ; sémantique : ce que les expressions désignent, sans le locuteur ; pragmatique : le locuteur, ses actes et ses intentions (Morris, Carnap).",
            "La tripartition est une aide, non un partage étanche (synonymie : forme et sens se mêlent) ; l'histoire des mots (dimension herméneutique : Austin, Gadamer) s'y ajoute.",
            "Selon les prédications, la validité mobilise les trois dimensions (énoncé sur le monde), la seule syntaxe (système formel non interprété) ou le sens et l'usage (énoncé normatif).",
          ],
        },
      ],
    },
    // ───────────────────────────── 3
    {
      id: "predication",
      titre: "Qu'est-ce qu'une prédication ?",
      blocs: [
        {
          b: "p",
          t: "Le chapitre « Définir, nommer, employer les mots » a montré qu'on peut combiner des termes de deux manières : les juxtaposer (« corbeau et noir ») ou les lier par une prédication (« le corbeau est noir »), qui dit quelque chose de quelque chose, prend position et exclut des prédications concurrentes. Il reste à dire ce qui est évalué dans une prédication, et ce que veut dire « valide ».",
        },
        { b: "h", t: "Trois sens de « valide »" },
        {
          b: "p",
          t: "Le mot est employé de plusieurs manières, et Panis insiste pour qu'on ne les confonde pas. Il en fait un **code de valeurs** : une paire de valeurs (valide, non valide) par laquelle on qualifie des **positions**, comme le code de la vérité qualifie des affirmations (vrai, faux) et celui de l'esthétique des œuvres (beau, laid). Est dite valide une position qu'on estime légitime ; non valide, celle qu'on n'estime pas légitime, à tort ou à raison.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Validité d'une inférence",
              t: "Le sens de la logique formelle : la conclusion suit des prémisses. La validité qualifie la **relation** entre des prédications, non les prédications elles-mêmes. Un raisonnement peut être valide avec des prémisses fausses. Voir le chapitre « Raisonner, argumenter, valider » (logique « Logique propositionnelle »).",
            },
            {
              titre: "Validité d'une position",
              t: "Le sens de Panis : la **légitimité** d'une prise de position (une affirmation, une théorie, un avis d'expert). Il n'est ni la validité de forme, ni la vérité : une position peut être valide et ne pas être vraie, ou inversement, selon ce qu'on sait. Ce sens est celui du chapitre, et il se rencontre aussi dans « Évaluer un argument » (logique « Argumentation formelle ») à propos de l'acceptabilité des prémisses.",
            },
            {
              titre: "Valide au sens ordinaire",
              t: "Un permis de conduire valide, un billet valide, une personne valide à la sortie de l'hôpital : le mot dit ici qu'on peut s'en servir, ou qu'on est en état d'agir. Ces emplois sont voisins par la famille de sens, mais ne disent rien de la légitimité d'une affirmation.",
            },
          ],
        },
        {
          b: "piege",
          titre: "valide n'est pas vrai",
          t: "Dire d'une affirmation qu'elle est valide ne dit pas qu'elle est vraie : cela dit qu'elle est **légitime**, en l'état de nos raisons. La vérité est une valeur que beaucoup jugent indépendante de ce que nous savons ; la validité, au sens de Panis, concerne l'acceptabilité de la prise de position. Le chapitre « Sens, référence, vérité et signification » discute la différence entre « vrai » et « acceptable ». Un autre piège, plus subtil, est de croire qu'un **ensemble** de positions valides est valide parce que chacune l'est : Panis admet la convention qu'un discours est valide si toutes ses prédications le sont, mais elle ne rend pas compte de la validité d'une preuve, qui tient aux liens entre ses étapes.",
        },
        { b: "h", t: "La prédication assertive" },
        {
          b: "p",
          t: "Ce qu'on évalue, ce n'est donc pas n'importe quelle suite de mots, mais une prédication **émise comme sérieusement affirmée**. Panis la nomme **prédication assertive**. La distinction est celle d'Austin (« Truth », 1950) : « une phrase est faite de mots, une affirmation est faite en mots ». On construit des phrases ; on **fait** des affirmations.",
        },
        {
          b: "def",
          titre: "prédication assertive, décitation",
          t: [
            "Une **prédication assertive** est une prédication émise comme sérieusement affirmée par quelqu'un qui la tient pour valide : l'objet de l'évaluation.",
            "La **décitation** (en anglais *disquotation*) est le passage d'un énoncé du statut de **citation** à celui d'énoncé **affirmé** : on retire les guillemets. Le terme est de Quine : l'énoncé « ‹ La neige est blanche › est vrai » se décite en « la neige est blanche ».",
          ],
        },
        {
          b: "ex",
          titre: "citer, mentionner, affirmer",
          t: "Un acteur dit sur scène : « La table est verte. » Un grammairien écrit : « La phrase ‹ La table est verte › est bien formée. » Un témoin affirme à la barre : « La table est verte. » Le premier ne prétend rien ; le deuxième **cite** la phrase pour en parler (voir la distinction usage-mention dans « Définir, nommer, employer les mots ») ; seul le troisième est une prédication assertive. La même suite de mots, trois statuts.",
        },
        {
          b: "rem",
          titre: "force et contenu chez Frege",
          t: "Frege avait déjà séparé le **contenu** d'une phrase de sa **force** (le fait de l'affirmer) : cette distinction et son signe d'assertion sont exposés dans la section « Assertion, affirmation, jugement » du chapitre « Vocabulaire sémantique et sémiotique », et sa place dans la sémantique vériconditionnelle dans « Sens, référence, vérité et signification ». Panis en retient que la validité se rapporte à l'affirmation, non à la phrase seule.",
        },
        { b: "h", t: "Deux termes qui ne se ressemblent pas" },
        {
          b: "p",
          t: "Une prédication assertive associe un prédicat à un sujet, mais il ne faut pas imaginer que tous les couples se ressemblent. Panis propose quatre exemples de natures différentes :",
        },
        {
          b: "cartes",
          items: [
            { titre: "« La table est verte »", t: "Un objet sensible et une couleur : on associe une qualité perçue à une chose perçue." },
            { titre: "« 3 + 2 = 5 »", t: "Deux expressions de concepts mathématiques : on met en relation des objets abstraits, par identité." },
            { titre: "« Il faut aider son prochain »", t: "Un sujet pratique en général (tout être qui agit) et une action : on associe une action à une obligation." },
            { titre: "« J'aime le vélo »", t: "Une personne particulière (avec ses désirs et sa biographie) et un intérêt pour une activité : on associe une personne à une préférence." },
          ],
        },
        {
          b: "formule",
          f: "Verte(table)",
          legende: "La première prédication, écrite comme une formule atomique du premier ordre : un prédicat (« est verte ») et un terme (« la table »). Les trois autres ont une autre structure (identité, obligation, préférence).",
        },
        {
          b: "p",
          t: "La diversité va plus loin : même **à l'intérieur** d'une proposition, les deux termes ne sont pas toujours de même nature. Dans « J'aime le vélo », l'un des termes est une personne et l'autre un intérêt. Il ne faut donc pas supposer que les termes associés se ressemblent : c'est un premier facteur de **diversité** des prétentions, qui explique qu'on ne puisse pas les réduire à une seule (voir la section « Habermas, Apel et les trois mondes »).",
        },
        { b: "h", t: "Les modes de la copule" },
        {
          b: "def",
          titre: "mode de la copule",
          t: "Le **mode de la copule** est la manière dont la prédication relie ses termes : description, identité, norme. Chaque mode appelle une prétention différente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Description", t: "« est » : le corbeau est noir. On peut atténuer l'engagement avec « semble » : Wilfrid Sellars (« Empiricism and the Philosophy of Mind », 1956) a analysé « semble rouge » comme une manière de retirer, ou de suspendre, l'affirmation que la chose est rouge." },
            { titre: "Identité", t: "« = » : 3 + 2 = 5, « Hespérus est Phosphorus ». L'identité pure ne décrit pas une chose, elle dit que deux expressions renvoient à une même (voir « Sens, référence, vérité et signification »)." },
            { titre: "Norme", t: "« il faut », « on doit », « il est interdit » : la prédication ne dit pas ce qui est, mais ce qui doit être. La logique de ces énoncés est dans la logique « Logique déontique »." },
          ],
        },
        {
          b: "rem",
          titre: "une limite assumée",
          t: "Panis se limite aux prédications **grammaticalement observables**. Il laisse donc de côté les énoncés verbaux sans composante propositionnelle que Habermas évoque : ceux qui, selon lui, se placent au niveau d'actions non verbales ordinaires et se réfèrent à une convention sans l'exprimer (un geste, un « Chut ! »). Une phrase peut aussi exprimer une prédication sans la forme sujet-copule-prédicat : « Aïe ! » dit la douleur d'un sujet sensible. Ces cas ne sont pas écartés par principe ; on s'en tient à ce qui s'observe.",
        },
        {
          b: "retenir",
          t: [
            "« Valide » a trois sens : validité d'une inférence (logique formelle), validité d'une position (légitimité : le sens de Panis), validité ordinaire (billet, permis). Valide n'est pas vrai.",
            "On évalue une **prédication assertive** : une prédication émise comme sérieusement affirmée. Austin : on construit des phrases, on fait des affirmations ; Quine : la décitation retire les guillemets.",
            "Les deux termes d'une prédication peuvent être de nature très différente (objet sensible, concept mathématique, sujet pratique, personne) ; la copule a trois modes (description, identité, norme), qui appellent chacun une prétention différente.",
          ],
        },
      ],
    },
    // ───────────────────────────── 4
    {
      id: "conditions",
      titre: "Conditions d'application de la validité",
      blocs: [
        {
          b: "p",
          t: "Dire que toute prédication prétend à la validité ne revient pas à dire qu'on peut toujours l'évaluer. Pour qu'une évaluation ait un sens, il faut que l'énoncé remplisse des **conditions d'application**. Panis les dégage une à une : une langue particulière, l'intelligibilité, un contexte délimité, des termes d'extension précise.",
        },
        { b: "h", t: "Première condition : une langue particulière" },
        {
          b: "def",
          titre: "condition de langue",
          t: "**Évaluer une prédication requiert une phrase d'une langue particulière**, vivante (le français) ou formelle partagée (l'arithmétique). La dimension linguistique est inévitable : toute évaluation s'appuie sur une phrase, qu'on lit ou qu'on entend.",
        },
        {
          b: "p",
          t: "On objecte que des animaux et de jeunes enfants résolvent des problèmes sans langue, et que les comportements se ressemblent d'une culture à l'autre : il y aurait donc un « discours mental » antérieur au discours verbal (Hobbes, *Léviathan*, I, 4, voit dans la parole le moyen de transformer le discours mental en discours verbal), que Fodor a nommé « langage de la pensée » (voir « Cognitivisme, calcul et langage de la pensée », domaine « Philosophie de l'esprit »). Panis répond que l'existence de prédications non linguistiques est hypothétique (des instincts, des coïncidences, des universaux de langue peuvent expliquer les ressemblances) et que, à les supposer, nous n'y avons **aucun accès direct** : la pensée n'est pas un phénomène public. Seules les prédications formulées dans une langue s'observent, et ce sont elles qu'on évalue.",
        },
        { b: "h", t: "Deuxième condition : l'intelligibilité" },
        {
          b: "p",
          t: "On ne peut pas évaluer ce qu'on ne comprend pas. Panis y voit trois exigences de base, auxquelles s'ajoutent deux autres, qu'on examine ensuite (le contexte et l'extension des termes).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**La phrase est audible ou lisible** : on ne juge pas un message coupé par le bruit ou une page illisible.",
            "**La grammaire est respectée** : une phrase mal formée (« la table vert est ») n'est pas assez articulée pour qu'on dise ce qu'elle prétend.",
            "**Les termes sont définis**, ou compris de façon identique par les interlocuteurs : si « liberté » désigne l'absence de contrainte pour l'un et l'autonomie morale pour l'autre, ils ne discutent pas de la même prédication (voir « Définir, nommer, employer les mots »).",
          ],
        },
        { b: "h", t: "Troisième condition : le contexte et l'intention du locuteur" },
        {
          b: "p",
          t: "Même une phrase claire, dite dans une langue connue, peut rester ambiguë : sa signification dépend du **contexte d'énonciation** et de l'**intention** de celui qui parle.",
        },
        {
          b: "ex",
          titre: "« Je n'ai pas faim aujourd'hui »",
          t: "Dite par quelqu'un qui mange d'ordinaire beaucoup, la phrase peut signifier « je n'ai pas le moral », « je suis fâché », « j'ai du travail » ou, simplement, « je n'ai pas d'appétit ». On ne juge pas l'énoncé de la même manière selon la lecture : si la personne n'a pas le moral, on ne demande pas si elle a ou non mangé. Désambiguïser est donc un préalable à l'évaluation. La pragmatique de la pertinence (Sperber et Wilson, *Relevance*, 1986) en fait une théorie ; le chapitre « Actes de langage, implicature et communication » étudie l'implicature de Grice, qui explique que le sens voulu déborde le sens littéral.",
        },
        { b: "h", t: "Quatrième condition : délimiter l'extension des termes" },
        {
          b: "p",
          t: "Dernière condition : **l'extension de chaque terme doit être délimitée**. Une prédication peut être valide dans un contexte et non dans un autre, parce que ses termes ne désignent pas la même chose, ou que l'échelle ou le point de vue changent.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "La somme des angles d'un triangle",
              t: "Elle vaut 180° en géométrie **euclidienne**. Elle est supérieure à 180° en géométrie **elliptique** (par exemple sur une sphère, avec des triangles tracés sur la surface) et inférieure en géométrie **hyperbolique**. La phrase « la somme des angles d'un triangle est de 180° » est valide dans un cadre, non valide dans un autre.",
            },
            {
              titre: "La longueur d'une côte",
              t: "Plus on mesure à petite échelle de détail (avion, piéton, fourmi), plus la longueur croît : c'est le « paradoxe de la côte », que Lewis Fry Richardson avait observé et que Benoît Mandelbrot a rendu célèbre (« How Long Is the Coast of Britain? », *Science*, 1967), et que Panis n'invoque pas par ce nom. « La côte bretonne mesure tant de kilomètres » n'a de sens qu'avec l'échelle ; le chiffre cité par Panis n'est qu'un exemple.",
            },
            {
              titre: "« La France est hexagonale »",
              t: "Austin (*Quand dire, c'est faire*, onzième conférence) y voit un énoncé approximatif : vrai pour certaines intentions et à certains points de vue (celui de la géographie scolaire), faux pour un géomètre rigoureux.",
            },
            {
              titre: "« Socrate est chauve »",
              t: "Panis, citant Toulmin, note que la phrase est vraie, fausse, vraie ou sans objet selon le moment de la vie de Socrate auquel on se réfère. Le temps fait partie de ce que dit la phrase.",
            },
          ],
        },
        {
          b: "rem",
          titre: "le vague, au passage",
          t: "Ces exemples touchent au vague (« chauve », « hexagonal »). La logique des degrés qu'on a imaginée pour ce phénomène est exposée dans le chapitre « Le vague et les degrés » (logique « Logique floue »). Ici, la leçon est plus simple : avant de dire qu'une prédication est valide, demande-toi **de quel point de vue** et **à quelle échelle** on la dit.",
        },
        { b: "h", t: "L'objet et le sujet d'une proposition" },
        {
          b: "p",
          t: "Pour rendre compte de ces cas, Panis introduit une distinction stricte entre l'**objet** d'une proposition et son **sujet**.",
        },
        {
          b: "def",
          titre: "objet, sujet logique",
          t: [
            "L'**objet** est ce dont on parle : la côte bretonne.",
            "Le **sujet (logique)** est l'objet **pris sous un certain angle** ou à une certaine échelle : la côte bretonne vue d'avion, la côte bretonne mesurée au pas.",
            "Deux propositions de même objet mais de sujets différents peuvent être l'une vraie, l'autre fausse, **sans contradiction**. Seule l'identité de sujet les fait se contredire.",
          ],
        },
        {
          b: "p",
          t: "Le sujet logique n'est pas le sujet **grammatical**. Compare « L'échelle d'une carte satellite est appropriée pour les cargos » et « L'échelle d'une carte de randonnée n'est pas appropriée pour les cargos » : leurs sujets grammaticaux diffèrent, mais elles répondent à la même question (quelle échelle convient aux cargos ?), donc portent sur le même sujet logique, et ne se contredisent pas : elles vont dans le même sens. À l'inverse, « La carte satellite est appropriée pour les cargos » et « La carte satellite n'est pas appropriée pour les randonneurs » ont le même sujet grammatical, mais deux sujets logiques (ce qui convient aux cargos, ce qui convient aux randonneurs) : elles ne se contredisent pas non plus.",
        },
        {
          b: "rem",
          titre: "ce n'est pas la distinction de Frege",
          t: "On pourrait croire qu'objet et sujet reprennent la distinction entre dénotation et sens (« Hespérus » et « Phosphorus » désignent Vénus sous deux modes de présentation). Elles se ressemblent, mais ne se confondent pas : le sens de Frege est le mode sous lequel une expression présente l'objet ; le sujet de Panis est l'objet pris à telle échelle ou sous tel angle **dans une prédication**. La distinction de Panis est interne à la référence : on la retrouve dès qu'on parle d'une chose complexe, sans aucun nom en cause. Pour Frege, voir le chapitre « Sens, référence, vérité et signification ».",
        },
        {
          b: "rem",
          titre: "domaine de validité d'une théorie",
          t: "La même idée vaut pour les théories. La mécanique de Newton reste employée en aérospatiale parce que la courbure de l'espace-temps y est imperceptible ; la relativité générale vaut peut-être seulement dans une phase de l'histoire de l'univers ; les lois de l'optique géométrique sont approchées dans certaines limites ; une boule de pétanque ne produit pas d'interférences, un atome oui. Une théorie est « valide dans son champ » et peut être réfutée hors de lui.",
        },
        { b: "h", t: "Un idéal inaccessible ?" },
        {
          b: "p",
          t: "Ces conditions sont lourdes. Austin lui-même estimait que l'« affirmation » des philosophes est une abstraction, un idéal : celui de dire en toute circonstance ce qu'il est juste de dire. De là une objection : si la signification d'un énoncé n'est jamais parfaitement délimitée, aucun énoncé n'est évaluable, et le concept de validité est inapplicable.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour évaluer un énoncé, il faut que sa signification soit parfaitement délimitée. (P1)",
            "Aucun énoncé n'a une signification parfaitement délimitée. (P2)",
            "Donc aucun énoncé n'est évaluable. (C)",
          ],
        },
        {
          b: "p",
          t: "Panis accepte P2 comme un fait d'expérience, et conteste P1. Il répond d'abord que **certains énoncés s'approchent de l'idéal** : des énoncés quotidiens dont le contexte délimite le sens (« À table ! » dit à midi par le maître de maison est limpide, alors que prononcé par le facteur, ou au milieu de la nuit, il serait étrange), et des énoncés scientifiques, qui définissent leurs termes. La délimitation est une affaire de **degré** : on a besoin d'une précision suffisante pour la question posée, non d'une précision absolue. Ce qu'on demande à la signification, c'est de ne pas laisser planer un doute **pertinent** pour l'évaluation qu'on veut faire, « La France est hexagonale » est assez précis pour un élève de collège, il ne l'est pas pour un géomètre.",
        },
        {
          b: "retenir",
          t: [
            "Conditions d'application : une langue particulière (on n'évalue que des prédications formulées), l'intelligibilité (audible ou lisible, grammaire, termes définis), un contexte et une intention clarifiés, des termes d'extension délimitée.",
            "Une prédication peut être valide dans un contexte et non dans un autre (angles d'un triangle, côte, « La France est hexagonale », « Socrate est chauve »).",
            "Objet (ce dont on parle) et sujet logique (l'objet sous un angle ou à une échelle) se distinguent ; le sujet logique n'est pas le sujet grammatical, et seule l'identité de sujet fait la contradiction.",
            "L'objection de l'idéal inaccessible est écartée par le caractère graduel de la délimitation : certaines prédications s'en approchent assez.",
          ],
        },
      ],
    },
    // ───────────────────────────── 5
    {
      id: "exclusions",
      titre: "Ce qui échappe à la validité",
      blocs: [
        {
          b: "p",
          t: "La validité n'est pas un jugement qu'on peut porter sur **tout** ce qui se dit. Panis dresse une liste d'exclusions : des énoncés qui ont la forme d'une prédication, ou qu'on est tenté de juger valides ou non valides, et qui n'entrent pas dans le champ. Le tri est instructif, car il fait voir ce qu'est une prise de position.",
        },
        { b: "h", t: "Énoncés à contenu, énoncés à effet" },
        {
          b: "p",
          t: "Des énoncés de forme sujet-copule-prédicat échappent à l'évaluation : les plaisanteries, les poèmes, les contes de fées. On ne leur demande pas s'ils sont valides, mais s'ils **réussissent** : la blague fait-elle rire, le poème émeut-il, le conte captive-t-il ? On évalue alors la réussite de l'**acte de langage**, c'est-à-dire son efficacité sur le destinataire.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Énoncé à contenu", t: "On l'évalue par sa **validité** : « La table est verte », « Il faut aider son prochain ». Il prend position." },
            { titre: "Énoncé à effet", t: "On l'évalue par la **réussite** de l'acte : une blague, un poème, un conte. Il ne prend pas position, ou pas sur son contenu littéral." },
          ],
        },
        {
          b: "p",
          t: "L'opposition rappelle celle du chapitre « Actes de langage, implicature et communication » entre énoncés qui constatent et énoncés qui font ; elle la déplace, car Panis ne parle pas ici de performatifs mais du **sérieux** de l'assertion. Elle se rattache aussi à la question de l'intention du locuteur.",
        },
        { b: "h", t: "Faut-il un locuteur sérieux ?" },
        {
          b: "def",
          titre: "thèse de l'intention",
          t: "Thèse d'étape, que Panis appuie sur Austin (*Quand dire, c'est faire*) : **l'intention du locuteur délimite le champ du concept de validité**. Une prédication n'est évaluable que si le locuteur entend dire quelque chose de quelque chose. Le contexte pragmatique conditionne le champ d'application (la compréhension et la pertinence de l'évaluation).",
        },
        {
          b: "p",
          t: "La thèse est tentante : elle explique pourquoi on n'évalue pas le poème. Panis lui oppose quatre objections, qu'il juge décisives.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**Le menteur.** On peut évaluer l'énoncé d'un menteur : il peut dire vrai en croyant dire faux (« il pleut », dit-il, convaincu qu'il fait beau, alors que la pluie tombe).",
            "**L'enseignement de la plaisanterie.** Plaisanteries et contes enseignent des vérités : on dit avec raison que plus d'une vérité se dit en plaisantant.",
            "**Le texte sans locuteur.** On peut évaluer des phrases qu'aucun locuteur n'a pensées : celles qu'un serpent à sonnette trace par hasard dans le sable, ou qu'un programme produit aléatoirement.",
            "**La primauté de l'évaluation sur l'intention.** On ne sait si quelqu'un ment, plaisante ou parle sérieusement qu'**après** avoir examiné ses propos ; on distingue de même un document d'une fiction en jugeant la crédibilité du contenu. L'évaluation précède donc la compréhension de l'intention.",
          ],
        },
        {
          b: "rem",
          titre: "le cercle de l'interprétation",
          t: "L'objection (4) soulève un cercle : comprendre l'intention suppose d'évaluer l'énoncé, et l'évaluer suppose de comprendre l'intention. Panis note que ce cercle herméneutique n'existe que dans les cas où le **contexte est inconnu**, et qu'on le brise en posant une **hypothèse** que l'on teste ensuite : la première est le **principe de charité**, que Donald Davidson a placé au cœur de l'interprétation (*Enquêtes sur la vérité et l'interprétation*, 1984) : attribuer au locuteur des croyances en majorité vraies et cohérentes, afin de pouvoir le comprendre. Le principe de charité est étudié comme tactique dans le chapitre « Réfuter et répondre aux objections » (logique « Argumentation formelle »).",
        },
        {
          b: "p",
          t: "Ces objections ne font pas disparaître le locuteur : elles montrent que ce n'est pas son intention **réelle** qui délimite le champ de la validité. Panis conclut que le locuteur intervient autrement : comme présupposé d'un locuteur **idéal**, abstrait et contrefactuel (« on fait comme si » la prédication avait été émise par quelqu'un qui prétend à la validité). Cette solution, et ses précisions, sont l'objet du chapitre « La prétention à la validité et à l'universalité » ; on n'y entre pas ici.",
        },
        { b: "h", t: "Sans conscience, y a-t-il de la vérité ?" },
        {
          b: "p",
          t: "Une objection inverse vient d'Apel, qui s'appuie sur Bolzano. Les propositions peuvent être vraies ou fausses indépendamment de tout humain qui les revendique (Bolzano). Mais Apel soutient qu'il serait **dénué de sens** de dire qu'elles le seraient sans aucune conscience humaine ni aucune prétention à la vérité. Habermas va dans le même sens : l'évaluation de vérité n'a lieu que pour un énoncé **asserté**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Bolzano (et Frege)", t: "La vérité d'une proposition en soi ne dépend d'aucun énonciateur : « Il y a des étoiles que personne n'a vues » est vrai ou faux sans qu'on le dise." },
            { titre: "Apel et Habermas", t: "« Vrai » n'a de sens que **rapporté** à des assertions : une proposition que personne n'affirmerait ne serait ni vraie ni fausse **pour nous**, car nous n'aurions aucun moyen d'en parler." },
          ],
        },
        {
          b: "p",
          t: "Les deux thèses ne s'opposent pas tout à fait : l'une porte sur ce qui **fait** une proposition vraie, l'autre sur ce qui donne sens à l'**usage** de « vrai ». La distinction entre vérité (intemporelle) et justification (datée) est discutée dans « Sens, référence, vérité et signification » (section « Vérité, « vrai » et acceptabilité »). Le sort de la validité n'en dépend pas, puisque l'évaluation est toujours celle d'une prédication **proposée à un auditoire**.",
        },
        { b: "h", t: "Ce qui n'est pas une assertion" },
        {
          b: "cartes",
          items: [
            {
              titre: "Les simples juxtapositions de mots",
              t: "« Orage, vent, pluie » n'est ni valide ni non valide : c'est une liste, non une assertion. « Il y a eu de l'orage, du vent et de la pluie hier soir » devient évaluable, parce que des termes y sont **reliés**.",
            },
            {
              titre: "Les questions",
              t: "On parle de « question valide » dans le langage courant, mais ce qui s'évalue, c'est la **réponse**. Une question est bien ou mal posée, ni valide ni non valide. Aristote note déjà (*Topiques*, I, 10) que la **prémisse dialectique** est une demande, non une affirmation (voir « L'Organon, la dialectique et les sophismes »).",
            },
            {
              titre: "Les hypothèses",
              t: "« Supposons que… », « Imaginons que… » : on demande d'admettre une prédication **sans l'évaluer**. C'est la suspension du jugement.",
            },
            {
              titre: "Les définitions de nom",
              t: "Elles sont conventionnelles : « On appellera ‹ triangle équilatéral › une figure à trois angles égaux » n'exclut aucune autre dénomination (« T(x) », « Φ »). Seule la définition **rapportée** (« selon Euclide », « selon le dictionnaire ») est évaluable.",
            },
          ],
        },
        {
          b: "p",
          t: "Pour la **question**, la thèse mérite d'être affinée. Une question n'affirme rien, donc on ne peut la dire vraie ou fausse ; mais elle porte des **affirmations implicites**, qui, elles, se critiquent. « Pourquoi X a-t-il menti ? » suppose que X a menti, et qu'on peut chercher la raison de ce mensonge. Une réponse possible consiste à **refuser la question** en niant sa présupposition (« mais il n'a pas menti »). La question piège (« As-tu cessé de tricher ? ») en est l'exploitation sophistique (voir « Les sophismes : les reconnaître, y répondre »). La logique des questions, dite érotétique (Hamblin, « Questions », 1958 ; Belnap et Steel, *The Logic of Questions and Answers*, 1976), n'est pas traitée sur ce site ; pour les présupposés d'existence, voir « Les présupposés d'existence » (logique « Logique libre »).",
        },
        { b: "h", t: "L'hypothèse : un argument en faveur de la thèse" },
        {
          b: "p",
          t: "L'exclusion des hypothèses est le point le plus fécond. Panis en tire un argument : le fait même qu'on ait besoin de **locutions spéciales** pour ne pas prendre position montre que, sans elles, toute prédication prend position.",
        },
        {
          b: "argument",
          premisses: ["∀x((Ex ∧ ¬Tx) → Sx)"],
          conclusion: "∀x((Ex ∧ ¬Sx) → Tx)",
          legende: "$Ex$ : x est une prédication émise ; $Tx$ : x prend position ; $Sx$ : x est introduite par une locution spéciale (« supposons que… »). La prémisse dit que pour ne pas prendre position, il faut une locution spéciale ; la conclusion, que sans elle, on prend position. L'inférence est une contraposition, donc valide ; la conclusion est plus étroite que la thèse générale, mais s'y rattache.",
        },
        {
          b: "p",
          t: "On peut donc lire : toute prédication qui n'est pas précédée d'une locution spéciale prend position, donc comporte une **prétention immanente** à la validité. Cet argument ne démontre pas la thèse (la prémisse reste à établir : un romancier ne dit pas « supposons que » avant chaque phrase), mais il en déplace la charge : c'est celui qui prétend **ne pas** prendre position qui doit s'en donner les moyens.",
        },
        {
          b: "ex",
          titre: "une hypothèse dans le Coran",
          t: [
            "Le Coran emploie le raisonnement par hypothèse comme argument : « لَوْ كَانَ فِيهِمَآ ءَالِهَةٌ إِلَّا ٱللَّهُ لَفَسَدَتَا فَسُبْحَٰنَ ٱللَّهِ رَبِّ ٱلْعَرْشِ عَمَّا يَصِفُونَ » (sourate al-Anbiyāʾ, 21:22).",
            "Traduction : « S'il y avait, en eux (le ciel et la terre), d'autres divinités que Dieu, tous deux seraient certes corrompus. Gloire à Dieu, Seigneur du Trône, au-dessus de ce qu'ils décrivent. »",
            "L'antécédent (« s'il y avait d'autres divinités ») n'est pas affirmé : il est **supposé** pour en tirer une conséquence, ce que marque la particule *law* (« si », qui énonce l'irréel). Ce qui est affirmé et évaluable, c'est le **lien** entre les deux. Voir le chapitre « Les propositions » (logique « La logique arabe classique (manṭiq) »), qui traite ce verset comme conditionnelle.",
          ],
        },
        { b: "h", t: "Définitions de nom et définitions rapportées" },
        {
          b: "p",
          t: "On ne répète pas ici la théorie des définitions (voir « Définir, nommer, employer les mots »). Seul point utile : **une définition stipulative** (« j'entends par… ») n'est ni vraie ni fausse, **une définition rapportée** (« dans la géométrie euclidienne, un triangle équilatéral est… », « selon le dictionnaire… ») l'est. La question du professeur « Qu'est-ce qu'un triangle équilatéral ? » appelle une réponse évaluable, parce qu'elle sous-entend « dans la géométrie euclidienne » : on y demande un fait de convention, non une décision.",
        },
        { b: "h", t: "Validité et jugement esthétique" },
        {
          b: "p",
          t: "L'**esthétique** a aussi son code de valeurs (beau, laid), mais il s'applique à des objets qui n'ont pas besoin d'être intelligibles : on peut juger un poème hermétique beau, même quand on ne le comprend pas, et l'on juge de la beauté de simples juxtapositions de termes. Le jugement de validité, lui, ne s'exerce **que** sur des prédications intelligibles. C'est la différence entre les deux codes.",
        },
        { b: "h", t: "Jusqu'où va la validité ?" },
        {
          b: "p",
          t: "Panis étend la validité au-delà de ce que les philosophes de la vérité acceptent. Selon eux, seuls les énoncés déclaratifs sont vrais ou faux. Panis maintient que la validité, **non réduite à la vérité**, s'applique aussi à des injonctions, des commandements, des souhaits, et à des énoncés approximatifs ou probables.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ordres et souhaits", t: "On évalue un ordre en le jugeant **légitime** ou non : c'est un autre sens de « valide » que la vérité. L'extension est discutable : les normes se discutent selon la logique déontique (« Obligation, permission, interdiction » ; « Les cinq qualifications »)." },
            { titre: "Énoncés approximatifs ou probables", t: "« Il y a 70 % de chances qu'il pleuve » est évaluable : on peut le juger bien ou mal fondé. Voir « Le vague et les degrés » pour les degrés." },
            { titre: "Énoncés modaux", t: "Austin refuse le vrai ou faux à « Il se peut que le chat soit sur le paillasson » : ce n'est pas une affirmation, car elle est compatible avec « il se peut que le chat ne soit pas sur le paillasson ». Panis la maintient comme valide ou non valide. Austin admet cependant que toutes les affirmations ne sont pas des descriptions. Voir « Le langage modal »." },
          ],
        },
        {
          b: "rem",
          titre: "la restriction de Frege",
          t: "Panis refuse aussi la restriction que Frege imposait au mot « vrai » : ne qualifier ainsi que les pensées, c'est-à-dire des contenus assertifs, et laisser les ordres et les souhaits hors du vrai et du faux. La distinction de Frege entre force et contenu (voir la section « Qu'est-ce qu'une prédication ? ») reste utile, mais elle ne limite pas la validité.",
        },
        {
          b: "rem",
          titre: "ce que la tradition islamique apporte : khabar et inshāʾ",
          t: "La tradition arabe sépare le *khabar*, susceptible d'être véridique ou menteur, et l'*inshāʾ* (ordre, interdit, question, souhait, appel). Un ordre, dit-on, n'est ni vrai ni faux : il est obéi ou non. Panis accomplit autrement la même séparation : il ne dit pas qu'un ordre est vrai, mais qu'il prend lui aussi **position**, et qu'on peut le contester (est-il légitime ?). Pour la théologie, c'est un point utile : l'évaluation d'un commandement (*amr*) relève de la légitimité de qui le donne et de ce qu'il prescrit, ce qui est précisément l'objet de la logique déontique et de la discussion sur ḥusn et qubḥ (voir le domaine « Morale et métaéthique »).",
        },
        {
          b: "retenir",
          t: [
            "Échappent à la validité : les énoncés à effet (blague, poème, conte : on évalue la réussite de l'acte), les juxtapositions de mots, les questions (bien ou mal posées ; leurs présupposés, eux, se critiquent), les hypothèses (jugement suspendu), les définitions de nom (stipulatives).",
            "La thèse que le locuteur a l'intention de dire quelque chose est contredite par le menteur, la plaisanterie qui enseigne, le texte sans auteur, et la primauté de l'évaluation ; le cercle de l'interprétation se brise par l'hypothèse de charité.",
            "Le besoin de locutions spéciales (« supposons que ») soutient la thèse : sans elles, on prend position.",
            "Panis étend la validité aux ordres, souhaits, énoncés probables et modaux, au prix d'un sens de « valide » plus large que « vrai ».",
          ],
        },
      ],
    },
    // ───────────────────────────── 6
    {
      id: "methodes",
      titre: "Méthodes sémantique et pragmatique",
      blocs: [
        {
          b: "p",
          t: "Admettons que toute prédication assertive prétende quelque chose. **Quoi** exactement ? Panis propose trois méthodes pour le recenser : la sémantique, la pragmatique et la conceptuelle. Les deux premières sont celles du langage et se traitent ici ; la troisième, qui déduit les prétentions de la simple mise en relation d'un sujet et d'un prédicat, est dans le chapitre « La prétention à la validité et à l'universalité » (domaine « Théorie de la connaissance »).",
        },
        { b: "h", t: "La méthode sémantique : partir des termes" },
        {
          b: "def",
          titre: "méthode sémantique",
          t: "La **méthode sémantique** décrit d'abord les **domaines d'objets** auxquels renvoient les propositions (objets empiriques, concepts mathématiques, normes juridiques, ou rien du tout comme dans certains systèmes formels), puis explicite la **prétention propre à chaque domaine**. On part de la signification des termes pour dégager ce que prétend l'énoncé.",
        },
        {
          b: "ex",
          titre: "un domaine, une prétention",
          t: "« La table est verte » renvoie à un domaine d'objets sensibles : elle prétend à une vérité **empirique** (on peut regarder). « 3 + 2 = 5 » renvoie à un domaine de concepts mathématiques : elle prétend à une vérité **mathématique** (on peut démontrer). « Le stationnement est interdit ici » renvoie à une norme juridique : elle prétend à une **justesse** de type juridique. Le même mot, « valide », recouvre donc des prétentions de natures différentes.",
        },
        {
          b: "p",
          t: "La méthode sémantique est celle de Habermas, avec sa classification en trois mondes. Panis la critique et la corrige (voir la section suivante). Une critique d'ensemble vient d'abord : elle ne fait que **relever** les domaines déjà exprimés, sans pouvoir en garantir la liste.",
        },
        { b: "h", t: "La méthode pragmatique : partir de l'acte" },
        {
          b: "p",
          t: "La seconde méthode part de ce qu'on **fait** en affirmant. Affirmer, c'est vouloir convaincre : on s'adresse à quelqu'un, à propos de quelque chose. Panis en tire une relation à trois places.",
        },
        {
          b: "def",
          titre: "relation ternaire de la communication",
          t: "Une prédication n'est évaluable que si on suppose qu'elle est émise par un **sujet agissant intentionnellement**, qui croit son contenu et l'affirme pour **convaincre** des interlocuteurs. La relation met en jeu trois termes : (1) le **locuteur**, (2) **ce dont il parle** (l'état de choses), (3) l'**auditoire rationnel** qu'il veut convaincre. Apel y voit un modèle inspiré de la triade du signe chez Peirce (le signe, son objet, son interprétant).",
        },
        {
          b: "p",
          t: "La relation à trois termes se substitue à la relation à deux de la vérité-correspondance (un énoncé, un fait). La prétention à la validité n'est plus alors seulement une prétention à dire ce qui est : elle contient une prétention à **être reconnu** par des interlocuteurs qui jugent à partir de raisons.",
        },
        { b: "h", t: "Deux sens de « prétention à la validité »" },
        {
          b: "cartes",
          items: [
            {
              titre: "Prétention immanente (Panis)",
              t: "Une **propriété de la prédication elle-même**, qu'elle ait ou non un locuteur présent : toute prédication prend position contre des prédications concurrentes. C'est ce qu'établit l'argument des locutions spéciales (section précédente).",
            },
            {
              titre: "Prétention pragmatique (Apel, Habermas)",
              t: "Un **acte du locuteur** : en affirmant, il élève une prétention qu'il peut avoir à défendre. Elle se rattache à la théorie de l'acte de langage et à la pragmatique universelle de Habermas (« Was heißt Universalpragmatik ? », 1976).",
            },
          ],
        },
        {
          b: "p",
          t: "Chez Apel et Habermas, le locuteur est un point de départ : parler, c'est élever des prétentions. Panis inverse l'ordre de dépendance. C'est **parce qu'un énoncé est une prédication** qu'on peut l'évaluer du point de vue de la validité. L'adoption de ce point de vue entraîne ensuite le **postulat d'un locuteur idéal** : le locuteur n'est pas la condition de possibilité de l'évaluation, il en est la conséquence. La prétention pragmatique est concomitante, mais non première.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Chez Apel et Habermas", t: "locuteur qui prétend → prédication → évaluation. Le locuteur est une condition de possibilité." },
            { titre: "Chez Panis", t: "prédication → évaluation (validité) → postulat d'un locuteur idéal. Le locuteur est une conséquence de la volonté d'évaluer." },
          ],
        },
        {
          b: "rem",
          titre: "les deux ne s'excluent pas autant qu'il y paraît",
          t: "Les objections de la section précédente (le serpent à sonnette, le programme aléatoire) donnent raison à Panis : on évalue des phrases sans locuteur. Apel et Habermas peuvent répondre que ce qu'on évalue alors, c'est la phrase **comme si** quelqu'un l'avait affirmée : une présupposition contrefactuelle. Panis l'accepte, à condition de ne pas la dire transcendantale. Le désaccord porte donc sur le **statut** du locuteur dans l'évaluation, non sur son rôle.",
        },
        { b: "h", t: "Ce qui accompagne toute prétention à la validité" },
        {
          b: "p",
          t: "Panis dresse un bilan. Les conditions d'application sont : une langue particulière compréhensible, des termes délimités, et un **locuteur idéal contrefactuel**, qui vise à convaincre un auditoire rationnel. Toute prétention à la validité s'accompagne alors de trois autres :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "**la prétention à l'intelligibilité** : ce qui est dit se comprend ;",
            "**la prétention à la délimitation sémantique des termes** : on sait de quoi l'on parle ;",
            "**la prétention au succès illocutoire** : le locuteur cherche à convaincre des auditeurs rationnels, et son acte réussit s'il y parvient.",
          ],
        },
        {
          b: "rem",
          titre: "vocabulaire retenu par Panis",
          t: "Panis écrit « propositions » au sens **traditionnel** : ce qu'on peut qualifier de vrai ou de faux, et non l'usage de la sémantique seule ; et « prédications assertives » pour ce que l'on évalue. L'illocution (l'acte accompli en disant) vient d'Austin, et la force illocutoire de Searle : voir « Actes de langage, implicature et communication ».",
        },
        { b: "h", t: "Contradiction logique, dialectique, performative" },
        {
          b: "p",
          t: "Cette pragmatique permet de classer des phrases qui se détruisent elles-mêmes. Une **contradiction logique** est « A et non-A ». Une contradiction **dialectique** est celle d'un contenu qui nie une présupposition de sa propre énonciation. Une contradiction **performative** (termes d'Apel et de Kuhlmann) est celle d'un contenu qui contredit ce que le locuteur fait en le disant : dire à voix haute « Je suis muet », ou « Je n'existe pas ». Panis les distingue. Leur typologie complète, ses recoupements et l'usage de la rétorsion comme preuve sont dans le chapitre « Justifier une thèse : de la preuve à la démonstration dialectique » (logique « Argumentation formelle ») ; on s'y reporte pour ne pas la refaire.",
        },
        {
          b: "retenir",
          t: [
            "Méthode sémantique : partir des domaines d'objets et des termes pour dégager la prétention propre à chaque domaine.",
            "Méthode pragmatique : partir de l'acte de communication, relation entre un locuteur, ce dont il parle et un auditoire rationnel (triade de Peirce).",
            "Prétention immanente (propriété de la prédication, Panis) et prétention pragmatique (acte du locuteur, Apel et Habermas) : chez Panis l'ordre est prédication, évaluation, puis postulat du locuteur idéal.",
            "Toute prétention à la validité s'accompagne de l'intelligibilité, de la délimitation sémantique des termes et du succès illocutoire.",
          ],
        },
      ],
    },
    // ───────────────────────────── 7
    {
      id: "habermas",
      titre: "Habermas, Apel et les trois mondes",
      blocs: [
        {
          b: "p",
          t: "La méthode sémantique repose, chez Panis, sur la classification de Habermas. On la présente d'abord, puis on dit pourquoi Panis la juge insuffisante et comment il la corrige.",
        },
        { b: "h", t: "Habermas : trois mondes, trois prétentions" },
        {
          b: "p",
          t: "Jürgen Habermas (*Théorie de l'agir communicationnel*, 1981) part d'une question heuristique : en quel sens peut-on **contester** un acte de parole ? La réponse dégage des prétentions universelles à la validité, indépendantes du contenu. Il les rattache à trois **mondes**, qu'il adapte de la théorie des trois mondes de Karl Popper (*La connaissance objective*, 1972 pour l'original anglais) : Popper distingue le monde des choses physiques, celui des états mentaux, celui des contenus de pensée ; Habermas redéfinit les trois mondes à partir des rapports que prend un locuteur.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le monde objectif", t: "Les états de choses saisis par les cinq sens (non « tous les faits » : le monde objectif est la totalité de ce qui existe). Prétention : **vérité**." },
            { titre: "Le monde social", t: "Les normes et les attentes partagées de façon intersubjective. Prétention : **justesse normative**." },
            { titre: "Le monde subjectif", t: "Les phénomènes psychiques, atteints par l'introspection. Prétention : **authenticité** (j'éprouve ce que je dis) ou **véracité** (je dis ce que j'éprouve)." },
          ],
        },
        {
          b: "p",
          t: "On parle donc de trois ou de quatre prétentions, selon qu'on compte l'authenticité et la véracité séparément et qu'on ajoute l'**intelligibilité**, que Habermas place avant les autres (*Was heißt Universalpragmatik ?*, 1976 : intelligibilité, vérité, justesse, véracité).",
        },
        { b: "h", t: "Critique 1 : les trois mondes n'épuisent pas les domaines" },
        {
          b: "p",
          t: "Panis conteste d'abord que la liste soit complète. Il ajoute deux mondes.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un monde logique",
              t: "« Tout A est B, donc quelques A sont B » ne porte ni sur un fait, ni sur une norme, ni sur un vécu. Elle porte sur des **relations entre propositions** et prétend à la **cohérence interne**. Attention : cette inférence est valide seulement si l'on admet que « Tout A est B » suppose qu'il y a des A (logique traditionnelle ; voir « Les propositions catégoriques » et, pour la lecture moderne, « Les présupposés d'existence »).",
            },
            {
              titre: "Un monde culturel-traditionnel",
              t: "« Les licornes ont une corne au milieu du front » est vraie **selon une tradition** : elle n'est pas un énoncé sur le monde objectif (il n'y a pas de licornes). Elle prétend à une **cohérence externe** avec les autres éléments de la tradition, et à une véracité par rapport à elle.",
            },
          ],
        },
        {
          b: "p",
          t: "Hösle formule une critique voisine de la classification de Habermas. Panis en conclut qu'il y a **au moins cinq** mondes, et que les prétentions correspondantes (cohérence interne, cohérence externe, véracité à l'égard d'une tradition) s'ajoutent aux autres.",
        },
        { b: "h", t: "Critique 2 : le mode de la copule" },
        {
          b: "p",
          t: "Habermas ne classe que par le **domaine** des termes. Il faut aussi tenir compte du **mode de la copule** : on peut viser un même monde sur le mode **descriptif** (« X est y ») ou **critique** (« X doit être y »), par exemple décrire les normes d'une société ou les juger. Habermas ramène d'ailleurs le monde social à des faits **reconnus**, et non à ce qui est **digne** d'être reconnu : il manque donc la prétention de justesse à l'égard d'une norme qu'on critique. Il y a plus de prétentions qu'il n'en voit.",
        },
        { b: "h", t: "La méthode sémantique corrigée" },
        {
          b: "p",
          t: "La correction de Panis a deux volets : (1) ajouter les mondes logique et culturel-traditionnel ; (2) expliciter à la fois le **domaine** et le **mode de la copule**. On obtient un arbre à deux niveaux, utile pour classer les énoncés d'un texte :",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Mode descriptif : prétention à la vérité",
              t: "La vérité se décline selon le domaine : **empirique** (objets sensibles), **mathématique** (concepts), **subjective** (ce que le locuteur éprouve, « J'aime le vélo »).",
            },
            {
              titre: "Mode normatif : justesse normative",
              t: "Elle se décline selon les sujets : **moralité** (tous les sujets pratiques), **justesse éthique** (une communauté de valeurs), **normativité juridique** (des sujets particuliers). Habermas distingue morale, éthique et droit dans *Droit et démocratie* (1992).",
            },
          ],
        },
        {
          b: "ex",
          titre: "classer cinq énoncés",
          t: "« La table est verte » : descriptif, empirique. « 3 + 2 = 5 » : descriptif, mathématique. « J'aime le vélo » : descriptif, subjectif (sincérité). « Il faut aider son prochain » : normatif, moralité. « Il est interdit de stationner ici » : normatif, juridique. Le tableau donne en outre la prétention implicite à chercher : vérité empirique, vérité mathématique, véracité, justesse morale, justesse juridique.",
        },
        { b: "h", t: "Deux défauts de la méthode sémantique" },
        {
          b: "cartes",
          items: [
            {
              titre: "Elle n'est pas exhaustive",
              t: "Elle ne recense que les domaines et les rapports au monde **déjà exprimés** ; rien ne garantit qu'il n'en apparaîtra pas de nouveaux. À la différence de Habermas, Panis ne prétend pas à la complétude : la liste des prétentions est **ouverte**.",
            },
            {
              titre: "Elle ne voit pas les prétentions implicites",
              t: "« Tous les hommes sont des vertébrés » prétend aussi à la cohérence interne avec l'anthropologie physique et à la cohérence externe avec les autres disciplines. Lire le contenu littéral ne suffit pas : il faut examiner les **jugements implicites** associés. Habermas repère lui-même des prétentions implicites : quatre prétentions émises simultanément.",
            },
          ],
        },
        {
          b: "rem",
          titre: "Les empiristes analytiques, ou la validité réduite à deux prétentions",
          t: "Panis en tire une critique de la philosophie analytique empiriste (Russell, Carnap) : elle ne retient que la **cohérence interne** et la vérité comme adéquation aux faits. Or un énoncé banal comme « Voici un arbre » prétend aussi à la **reconnaissance intersubjective**, à la cohérence externe avec le reste de nos connaissances, et à valoir mieux que les énoncés concurrents. Si l'on s'en tient à deux prétentions, on n'explique donc pas les conditions de validité des énoncés les plus simples. La critique vaut comme objection de Panis, non comme exposé fidèle de Russell ou de Carnap, qui n'ont pas formulé leurs thèses en ces termes.",
        },
        {
          b: "rem",
          titre: "un troisième défaut, traité ailleurs",
          t: "Panis reproche encore à la méthode sémantique de **relever sans critiquer** : elle accepte des propositions à prétentions exagérées ou absurdes. Ce défaut et la manière d'y répondre par les deux autres méthodes sont traités dans « La prétention à la validité et à l'universalité ».",
        },
        { b: "h", t: "Ce que la théologie islamique y retrouve" },
        {
          b: "p",
          t: "Le débat peut éclairer la manière dont la tradition islamique analyse le **témoignage prophétique**. Quand un prophète transmet un message, ce que les théologiens appellent son **rapport véridique** engage plusieurs prétentions à la fois. Un rapprochement de ce cours (ce n'est pas une thèse de ces auteurs) : les quatre attributs que le kalām ashʿarite reconnaît aux messagers (ṣidq, véracité ; amāna, fidélité ; tablīgh, transmission ; faṭāna, intelligence) correspondent à des prétentions que Habermas et Panis distinguent : le ṣidq à la **vérité** et à la **véracité** (le mot dit à la fois l'accord de l'énoncé avec le réel et la sincérité de celui qui parle), l'amāna à la **confiance** qu'on peut accorder au locuteur, qui ne trahit pas ce dont il est dépositaire, le tablīgh à l'**intelligibilité** et au **succès illocutoire** (faire comprendre ce qu'on transmet), la faṭāna à la capacité de **défendre** ce qui est dit contre les objections. Sur le débat de la définition du ṣidq (accord avec le réel, avec la croyance du locuteur, ou avec les deux), voir « Le vrai et le réel dans la tradition islamique » ; sur la preuve de la prophétie par le miracle et le témoignage, le chapitre « Témoignage, miracle et preuves de la prophétie en islam » du domaine « Théorie de la connaissance ».",
        },
        {
          b: "retenir",
          t: [
            "Habermas relie trois mondes (objectif, social, subjectif) à trois prétentions (vérité, justesse normative, authenticité ou véracité), après avoir posé l'intelligibilité comme condition.",
            "Panis ajoute un monde logique et un monde culturel-traditionnel, et exige qu'on précise à la fois le domaine et le mode de la copule (descriptif ou normatif).",
            "La méthode sémantique ainsi corrigée n'est pas exhaustive (liste ouverte) et ne voit pas les prétentions implicites.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    qcm("v01", 1, ["porteurs"], "« La table est verte », *Der Tisch ist grün* et *The table is green* : combien de phrases et combien de propositions ?", [
      o("Trois phrases et une proposition.", "Chaque suite de mots d'une langue est une phrase ; elles disent toutes la même chose, donc expriment une seule proposition.", true),
      o("Une phrase et une proposition.", "Ce sont trois suites de mots de trois langues : trois phrases."),
      o("Trois phrases et trois propositions.", "La traduction suppose l'identité du contenu : le contenu signifié est le même."),
      o("Une phrase et trois propositions.", "C'est l'inverse : plusieurs phrases, un seul contenu."),
    ]),
    vf("v02", 1, ["porteurs"], "Une même phrase peut exprimer plusieurs propositions.", true, "Une phrase ambiguë le fait : « Socrate court » peut dire qu'il est en train de courir, qu'il en est capable ou qu'il en a l'habitude, avec des conditions de vérité différentes."),
    qcm("v03", 1, ["dimensions"], "Quelle dimension du langage étudie la relation des expressions à ce qu'elles désignent, en faisant abstraction de celui qui parle ?", [
      o("La sémantique.", "C'est la définition de Carnap : relation des expressions à leurs désignés, sans le locuteur.", true),
      o("La syntaxe.", "Elle étudie les propriétés formelles des expressions, sans regarder ce qu'elles signifient."),
      o("La pragmatique.", "Elle prend en compte le locuteur, ses actes et ses intentions."),
      o("La dimension herméneutique.", "Elle concerne l'histoire des mots et la tradition qui les porte."),
    ]),
    vf("v04", 1, ["validite"], "Pour Panis, dire d'une affirmation qu'elle est valide revient à dire qu'elle est vraie.", false, "« Valide » qualifie la légitimité d'une prise de position, en l'état de nos raisons ; ce n'est pas la même valeur que « vrai »."),
    qcm("v05", 1, ["validite"], "Dans la logique formelle, qu'est-ce que la validité qualifie ?", [
      o("Un raisonnement : sa conclusion suit des prémisses.", "La validité qualifie la relation entre des prédications, non les prédications elles-mêmes.", true),
      o("Une prise de position, jugée légitime ou non.", "C'est le sens de Panis, non celui de la logique formelle."),
      o("Un billet que l'on peut utiliser.", "C'est le sens ordinaire du mot, étranger à la logique."),
      o("Une phrase prise isolément, quand elle est vraie.", "Une phrase vraie n'est pas dite « valide » en logique : la validité porte sur les inférences."),
    ]),
    vf("v06", 1, ["conditions"], "Pour Panis, évaluer une prédication requiert une phrase d'une langue particulière.", true, "La dimension linguistique est inévitable : toute évaluation s'appuie sur une phrase d'une langue vivante ou formelle partagée."),
    qcm("v07", 1, ["exclusions"], "Que dire de « Orage, vent, pluie » du point de vue de la validité ?", [
      o("Elle n'est ni valide ni non valide : c'est une juxtaposition de mots, non une assertion.", "Aucune position n'est prise ; « Il y a eu de l'orage, du vent et de la pluie hier soir », elle, serait évaluable.", true),
      o("Elle est valide parce que chaque mot l'est.", "Un mot seul n'est pas une prédication : on ne peut le dire valide."),
      o("Elle est non valide parce qu'elle ne dit rien de précis.", "Elle ne dit rien de précis, mais « non valide » suppose une prise de position, qui manque ici."),
      o("Elle est valide ou non selon l'intention de celui qui la dit.", "Même avec une intention, une liste de mots n'asserte rien."),
    ]),
    vf("v08", 1, ["exclusions"], "Panis estime qu'une question peut être valide ou non valide.", false, "Une question n'affirme rien : elle est bien ou mal posée. Ce qui s'évalue, c'est la réponse, et les affirmations implicites que la question porte."),
    qcm("v09", 1, ["mondes"], "Chez Habermas, quelle prétention correspond au monde social ?", [
      o("La justesse normative.", "Le monde social est celui des normes intersubjectivement partagées : on prétend à leur justesse.", true),
      o("La vérité.", "Elle correspond au monde objectif (les états de choses)."),
      o("La véracité (ou authenticité).", "Elle correspond au monde subjectif (le vécu de celui qui parle)."),
      o("L'intelligibilité.", "Elle est une condition préalable, non la prétention propre à un monde."),
    ]),
    // ───────── niveau 2
    qcm("v10", 2, ["porteurs"], "Qu'est-ce que le logos apophantikos d'Aristote (De l'interprétation, 4) ?", [
      o("Le discours déclaratif, le seul qui soit vrai ou faux.", "Aristote le distingue de la prière, qui n'est ni vraie ni fausse.", true),
      o("Le dicible incorporel des stoïciens.", "Ce sont les stoïciens qui parlent de lekton, non Aristote."),
      o("La proposition en soi de Bolzano.", "Bolzano est du XIXᵉ siècle (Wissenschaftslehre, 1837) : il parle de Satz an sich."),
      o("Le signe d'assertion de Frege.", "Frege l'introduit dans l'Idéographie (1879)."),
    ]),
    qcm("v11", 2, ["dimensions"], "Quelqu'un dit « La table est verte » en sachant qu'elle est brune, pour tromper. Quelle dimension fait apparaître le défaut ?", [
      o("La pragmatique : l'énonciation et l'intention de celui qui parle.", "La phrase est bien formée et claire ; le problème tient à l'acte accompli et à ce que le locuteur veut obtenir.", true),
      o("La syntaxe : la phrase est mal formée.", "Elle est parfaitement formée."),
      o("La sémantique : les mots n'ont pas de sens.", "Ils en ont un : « table » et « vert » désignent bien quelque chose."),
      o("Aucune : une phrase correcte ne présente jamais de défaut.", "On évalue aussi les actes de langage ; la syntaxe correcte ne suffit pas."),
    ]),
    { id: "v12", niveau: 2, notions: ["porteurs"], type: "nombre", question: "« Socrate court » peut dire qu'il est en train de courir, qu'il en est capable, ou qu'il en a l'habitude. Combien de propositions distinctes cette phrase peut-elle exprimer, d'après cet exemple ?", reponse: 3, pourquoi: "Trois lectures : l'action en cours, la capacité, l'habitude. Chacune a ses conditions de vérité, donc c'est une proposition différente." },
    qcm("v13", 2, ["predication"], "Qu'est-ce que la décitation ?", [
      o("Le passage d'un énoncé du statut de citation à celui d'énoncé affirmé, en retirant les guillemets.", "De « ‹ La neige est blanche › est vrai » on passe à « la neige est blanche » : c'est la disquotation de Quine.", true),
      o("La mise entre guillemets d'une phrase pour en parler.", "C'est la citation ; la décitation est l'opération inverse."),
      o("La traduction d'une proposition dans une autre langue.", "La traduction conserve la proposition ; elle ne touche pas au statut de citation."),
      o("L'abandon d'une affirmation devant une objection.", "C'est une rétractation, étrangère à l'opération de Quine."),
    ]),
    vf("v14", 2, ["predication"], "Dans « J'aime le vélo » et dans « 3 + 2 = 5 », les deux termes de la prédication sont de même nature.", false, "Dans le premier, on associe une personne particulière et un intérêt ; dans le second, des concepts mathématiques. Les termes diffèrent par la nature, ce qui explique la diversité des prétentions."),
    qcm("v15", 2, ["conditions"], "Parmi ces propositions, laquelle n'est PAS une condition d'intelligibilité énumérée par Panis ?", [
      o("L'accord de l'auditoire avec la phrase.", "L'accord est une conséquence possible de l'évaluation, non une condition pour comprendre.", true),
      o("La phrase est audible ou lisible.", "C'est la première condition : on ne juge pas ce qu'on ne peut ni entendre ni lire."),
      o("La grammaire est respectée.", "C'est la deuxième condition."),
      o("Les termes sont définis, ou compris de la même façon par les interlocuteurs.", "C'est la troisième condition."),
    ]),
    qcm("v16", 2, ["contexte"], "« La somme des angles d'un triangle est de 180° » : dans quel cadre cette prédication est-elle valide ?", [
      o("En géométrie euclidienne.", "Elle y est vraie ; en géométrie elliptique la somme dépasse 180°, en géométrie hyperbolique elle est inférieure.", true),
      o("En géométrie elliptique.", "Sur une sphère, la somme des angles d'un triangle est supérieure à 180°."),
      o("Dans tous les cadres géométriques.", "C'est faux : la valeur dépend du cadre."),
      o("Dans aucun : une somme d'angles ne se mesure pas.", "Elle se calcule parfaitement dans chaque géométrie."),
    ]),
    vf("v17", 2, ["objet-sujet"], "Deux propositions qui portent sur le même objet mais sur des sujets logiques différents peuvent être l'une vraie, l'autre fausse, sans contradiction.", true, "Un même objet vu à deux échelles, ou sous deux angles, donne deux sujets logiques. Seule l'identité du sujet fait la contradiction."),
    qcm("v18", 2, ["exclusions"], "« Pourquoi X a-t-il menti ? » Quelle affirmation implicite cette question porte-t-elle, et peut-on la critiquer ?", [
      o("« X a menti » : on peut la critiquer en refusant la question.", "La question n'est ni valide ni non valide, mais sa présupposition est évaluable : on peut répondre que X n'a pas menti.", true),
      o("Aucune : une question n'affirme rien, donc n'engage à rien.", "Elle n'affirme rien d'explicite, mais elle présuppose une affirmation."),
      o("« X est un menteur » : on ne peut jamais la critiquer.", "La présupposition porte sur un mensonge, non sur le caractère de X ; et elle se critique."),
      o("« X a dit vrai » : elle se critique par une preuve.", "C'est le contraire de la présupposition."),
    ]),
    // ───────── niveau 3
    { id: "v19", niveau: 3, notions: ["immanente", "predication"], type: "validite", consigne: "Avec $Px$ : x est une prédication émise ; $Vx$ : x prétend à la validité ; $a$ : la phrase « 3 + 2 = 5 » émise ici. Cette inférence, qui applique la thèse de Panis à un cas, est-elle valide ?", premisses: ["∀x(Px → Vx)", "Pa"], conclusion: "Va" },
    { id: "v20", niveau: 3, notions: ["immanente", "predication"], type: "validite", consigne: "Même dictionnaire. Peut-on conclure qu'une phrase est une prédication émise du seul fait qu'elle prétend à la validité ?", premisses: ["∀x(Px → Vx)", "Va"], conclusion: "Pa" },
    { id: "v21", niveau: 3, notions: ["exclusions", "validite"], type: "formaliser", phrase: "Aucune question n'est valide.", dictionnaire: { Q: "x est une question", V: "x est valide (au sens de Panis)" }, attendue: "¬∃x(Qx ∧ Vx)" },
    { id: "v22", niveau: 3, notions: ["exclusions", "immanente"], type: "formaliser", phrase: "Toute prédication émise qui n'est pas introduite par une locution spéciale prend position.", dictionnaire: { E: "x est une prédication émise", S: "x est introduite par une locution spéciale (« supposons que… »)", T: "x prend position" }, attendue: "∀x((Ex ∧ ¬Sx) → Tx)" },
    qcm("v23", 3, ["intention"], "Une phrase est tracée au hasard dans le sable par un serpent à sonnette. Contre quelle thèse cet exemple est-il invoqué ?", [
      o("Contre la thèse que l'évaluation de validité suppose que le locuteur entende dire quelque chose.", "On peut évaluer une phrase qu'aucun locuteur n'a pensée : l'intention réelle ne délimite pas le champ de la validité.", true),
      o("Contre la thèse que toute prédication prend position.", "L'exemple ne porte pas sur la prise de position, mais sur l'intention du locuteur."),
      o("Contre la distinction entre phrase et proposition.", "Il la suppose plutôt : la phrase existe, même sans locuteur."),
      o("Contre l'idée qu'une langue particulière est nécessaire.", "Le serpent trace des lettres d'une langue : l'exemple suppose une langue."),
    ]),
    vf("v24", 3, ["intention"], "D'après Panis, le cercle de l'interprétation (comprendre l'intention suppose d'évaluer l'énoncé, et inversement) se rompt par une hypothèse que l'on teste ensuite, la première étant le principe de charité.", true, "Le cercle n'existe que lorsque le contexte est inconnu ; on le brise en posant que le locuteur veut dire vrai (Davidson), puis en mettant l'hypothèse à l'épreuve."),
    qcm("v25", 3, ["champ"], "Comment Panis répond-il à l'objection que la signification n'est jamais parfaitement délimitée, donc qu'aucun énoncé n'est évaluable ?", [
      o("Certains énoncés s'approchent de l'idéal : leur contexte délimite assez le sens (« À table ! » à l'heure du déjeuner).", "La délimitation est une affaire de degré ; il suffit qu'elle soit assez précise pour l'évaluation visée.", true),
      o("Il admet que la validité est inapplicable et la remplace par la vérité.", "Il maintient au contraire l'applicabilité de la validité."),
      o("Il soutient que la signification est toujours parfaitement délimitée.", "Il ne le dit pas : il reconnaît qu'on ne dispose d'aucune garantie de parfaite délimitation."),
      o("Il nie que la signification dépende du contexte.", "Il affirme l'inverse : c'est le contexte qui délimite le sens."),
    ]),
    qcm("v26", 3, ["predication"], "Dans « Il faut aider son prochain », quel est le mode de la copule ?", [
      o("Le mode normatif.", "« Il faut » exprime ce qui doit être, non ce qui est : la prétention est une justesse normative.", true),
      o("Le mode descriptif.", "Il correspond à « est » : constater un état de choses."),
      o("L'identité pure.", "Elle correspond à « = » : deux expressions renvoient à une même chose."),
      o("Le mode atténué.", "Il correspond à « semble » : un engagement affaibli."),
    ]),
    qcm("v27", 3, ["mondes"], "« Les licornes ont une corne au milieu du front. » Pourquoi cet exemple critique-t-il la classification de Habermas ?", [
      o("L'énoncé est vrai selon une tradition, sans être un énoncé sur le monde objectif : il faut un monde culturel-traditionnel.", "Il n'y a pas de licornes dans le monde objectif ; pourtant l'énoncé prétend à une cohérence avec une tradition.", true),
      o("L'énoncé est faux, donc il n'a pas de prétention.", "Faux dans le monde objectif ne veut pas dire sans prétention : il prétend à une cohérence avec une tradition."),
      o("L'énoncé relève du monde subjectif.", "Il ne parle pas d'un vécu du locuteur."),
      o("L'énoncé est une norme sociale.", "Il décrit un animal imaginaire ; il n'exprime pas une norme."),
    ]),
    qcm("v28", 3, ["contexte"], "Selon Austin, dans quel sens « La France est hexagonale » est-il valide ?", [
      o("Pour certaines intentions et à certains points de vue (schématiser), non pour un géomètre rigoureux.", "C'est un énoncé approximatif : sa justesse dépend de l'intention et de l'exigence de précision.", true),
      o("Il est vrai absolument.", "La forme de la France n'est pas un hexagone exact."),
      o("Il est faux absolument.", "Pour un usage scolaire, c'est une description acceptable."),
      o("Il n'est ni vrai ni faux, car la France n'est pas une figure.", "Il est évaluable ; c'est son degré de précision qui varie."),
    ]),
    qcm("v29", 3, ["objet-sujet"], "« L'échelle d'une carte satellite est appropriée pour les cargos » et « L'échelle d'une carte de randonnée n'est pas appropriée pour les cargos ». Que dire ?", [
      o("Les sujets grammaticaux diffèrent, mais les deux portent sur le même sujet logique (ce qui convient aux cargos) et ne se contredisent pas.", "Seul le sujet logique compte pour dire si deux énoncés s'opposent ; ici ils vont dans le même sens.", true),
      o("Elles se contredisent, car l'une affirme et l'autre nie.", "Elles ont des sujets grammaticaux différents (deux cartes) : l'une affirme du satellite, l'autre nie de la randonnée."),
      o("Elles portent sur des sujets logiques différents.", "Elles répondent à la même question : quelle échelle convient aux cargos."),
      o("Elles ne sont ni valides ni non valides.", "Ce sont deux prédications assertives évaluables."),
    ]),
    // ───────── niveau 4
    vf("v30", 4, ["contexte", "objet-sujet"], "Deux énoncés donnent deux longueurs différentes pour la même côte, l'une mesurée depuis un avion, l'autre au pas. D'après Panis, ils se contredisent.", false, "Ils portent sur le même objet (la côte) mais sur deux sujets logiques (la côte à telle échelle, à telle autre) : chacun peut être valide sans contradiction."),
    qcm("v31", 4, ["immanente"], "Quel est, selon Panis, l'ordre de dépendance entre prédication, évaluation et locuteur ?", [
      o("Prédication, puis évaluation de validité, puis postulat d'un locuteur idéal.", "Parce qu'un énoncé est une prédication, on peut l'évaluer ; adopter ce point de vue entraîne ensuite le postulat du locuteur.", true),
      o("Locuteur, puis prédication, puis évaluation.", "C'est l'ordre d'Apel et de Habermas, que Panis renverse."),
      o("Évaluation, puis locuteur, puis prédication.", "On ne peut évaluer qu'une prédication déjà donnée."),
      o("Les trois sont simultanés et indépendants.", "Panis les ordonne : la prétention pragmatique est concomitante mais non première."),
    ]),
    qcm("v32", 4, ["exclusions"], "Laquelle de ces phrases est évaluable en validité, et non simple convention ?", [
      o("« Dans la géométrie euclidienne, un triangle équilatéral est une figure à trois côtés égaux. »", "C'est une définition rapportée : elle affirme ce qu'une théorie dit, et peut être vraie ou fausse.", true),
      o("« On appellera triangle équilatéral toute figure à trois angles égaux. »", "C'est une définition de nom : conventionnelle, elle n'exclut aucune autre dénomination."),
      o("« Supposons un triangle équilatéral. »", "C'est une hypothèse : on suspend le jugement."),
      o("« Triangle équilatéral ! »", "Ce n'est qu'un terme, sans prédication."),
    ]),
    qcm("v33", 4, ["champ"], "Sur « Il se peut que le chat soit sur le paillasson », quel est le désaccord entre Austin et Panis ?", [
      o("Austin en fait un énoncé ni vrai ni faux (ce n'est pas une affirmation) ; Panis le maintient évaluable comme valide ou non.", "Austin note qu'il est compatible avec « il se peut que le chat n'y soit pas » ; Panis étend la validité aux énoncés modaux.", true),
      o("Austin le tient pour vrai ; Panis pour faux.", "Aucun des deux ne dit cela."),
      o("Austin y voit un ordre ; Panis une définition.", "Ni l'un ni l'autre."),
      o("Ils s'accordent pour le tenir pour valide.", "Ils divergent précisément sur ce point."),
    ]),
    { id: "v34", niveau: 4, notions: ["immanente", "exclusions"], type: "validite", consigne: "Avec $Ex$ : x est une prédication émise ; $Tx$ : x prend position ; $Sx$ : x est introduite par une locution spéciale. Pour ne pas prendre position, il faut une locution spéciale. En déduit-on que, sans locution spéciale, on prend position ?", premisses: ["∀x((Ex ∧ ¬Tx) → Sx)"], conclusion: "∀x((Ex ∧ ¬Sx) → Tx)" },
    { id: "v35", niveau: 4, notions: ["immanente", "exclusions"], type: "validite", consigne: "Même dictionnaire. De « pour ne pas prendre position, il faut une locution spéciale », peut-on déduire qu'une prédication introduite par une locution spéciale ne prend pas position ?", premisses: ["∀x((Ex ∧ ¬Tx) → Sx)"], conclusion: "∀x((Ex ∧ Sx) → ¬Tx)" },
    qcm("v36", 4, ["mondes"], "Comment classer « Il est interdit de stationner ici » dans la méthode sémantique corrigée ?", [
      o("Mode normatif, normativité juridique : prétention à une justesse juridique.", "« Il est interdit » exprime une norme, et la norme est celle d'une autorité particulière.", true),
      o("Mode descriptif, vérité empirique.", "La phrase ne décrit pas un état de choses : elle prescrit."),
      o("Mode normatif, moralité universelle.", "La moralité vaut pour tous les sujets pratiques ; un règlement local relève du droit."),
      o("Mode descriptif, vérité subjective.", "Elle n'exprime pas un vécu du locuteur."),
    ]),
    qcm("v37", 4, ["methode"], "« Tous les hommes sont des vertébrés » prétend aussi à la cohérence interne avec l'anthropologie physique et externe avec les autres disciplines. Quel défaut de la méthode sémantique cet exemple illustre-t-il ?", [
      o("Elle ne voit pas les prétentions implicites.", "Lire le contenu littéral ne suffit pas : il faut examiner les jugements implicites associés.", true),
      o("Elle n'est pas exhaustive.", "Ce défaut concerne la liste des domaines, non les prétentions implicites d'un énoncé."),
      o("Elle ne distingue pas le sujet de l'objet.", "Cette distinction n'est pas en cause."),
      o("Elle est inapplicable aux énoncés scientifiques.", "L'exemple est scientifique, mais le défaut n'est pas celui-là."),
    ]),
    // ───────── niveau 5
    qcm("v38", 5, ["exclusions"], "Lesquels de ces énoncés sont évaluables en validité (plusieurs bonnes réponses) ?", [
      o("« Il y a eu de l'orage, du vent et de la pluie hier soir. »", "Une prédication assertive : des termes reliés qui prennent position.", true),
      o("« Orage, vent, pluie. »", "Une juxtaposition de mots, qui n'asserte rien."),
      o("« Supposons que tout nombre pair soit somme de deux nombres premiers. »", "Une hypothèse : on suspend le jugement."),
      o("« Pourquoi les nombres premiers sont-ils infinis ? »", "Une question : on évalue la réponse et ses présupposés, non la question."),
      o("« Selon Euclide, un triangle équilatéral a ses trois côtés égaux. »", "Une définition rapportée : elle dit ce qu'une autorité affirme, et se vérifie.", true),
    ], true),
    vf("v39", 5, ["methode"], "Panis tire de la non-exhaustivité de la méthode sémantique que la classification de Habermas est fausse.", false, "Il en tire seulement que la liste des prétentions est ouverte : rien ne garantit qu'aucun domaine ni aucun rapport au monde n'apparaîtra ; il conteste la prétention à la complétude, non toute valeur de la classification."),
  ],
};
