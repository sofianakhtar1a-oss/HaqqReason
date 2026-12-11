import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

/** Rotation des options d'un QCM, pour que la bonne réponse ne soit pas toujours la première. */
const rot = <T,>(a: T[], k: number): T[] => [...a.slice(k), ...a.slice(0, k)];

/** La petite ontologie du kalām de la section « Ontologie du kalām et des falāsifa ». */
const ONTOLOGIE = {
  domaine: ["a1", "a2", "a3", "n1", "n2", "r3", "t12", "g"],
  constantes: { dieu: "g" },
  predicats: {
    A: ["a1", "a2", "a3"],
    C: ["n1", "n2", "r3", "t12"],
    S: [["n1", "a1"], ["n2", "a2"], ["r3", "a3"], ["t12", "a1"], ["t12", "a2"]],
  },
};

export const identiteParties: Chapitre = {
  id: "identite-parties",
  titre: "Identité, individuation, universaux, parties et touts",
  resume:
    "Ce qui fait qu'une chose est la même, qu'elle est cette chose-ci et non une autre, qu'une nature se trouve en plusieurs individus, qu'un tout est plus qu'un tas : mêmeté et ipséité, individuation (Avicenne, Rāzī, Duns Scot, Leibniz), querelle des universaux, abstraction et séparation, parties formelles et matérielles, inhérence et accidents multi-localisés, ontologie du kalām et de la falsafa, unité, unicité et holisme.",
  notions: [
    { id: "identite", nom: "Identité numérique, qualitative et diachronique ; sortal ; mêmeté (idem) et ipséité (ipse)" },
    { id: "indiscernables", nom: "Identité des indiscernables : l'argument d'Avicenne sur les deux étendues" },
    { id: "individuation", nom: "Principe d'individuation : matière, accidents, localisation, entité positive, individualité primitive" },
    { id: "haeccite", nom: "Haeccéité, eccéité, taʿayyun et tashakhkhuṣ" },
    { id: "concomitants", nom: "Essence, concomitants (lawāzim) et accidents : les six contre-exemples de Rāzī" },
    { id: "universaux", nom: "Universaux : question de Porphyre, réalisme, conceptualisme, nominalisme, Avicenne" },
    { id: "essentialisme", nom: "Essence, essentialisme et espèce : sens logique, biologique et classificatoire" },
    { id: "abstraction", nom: "Abstraire et séparer ; distinctions réelle, modale et de raison ; tests de survie et de concevabilité" },
    { id: "parties-touts", nom: "Parties et touts : sens métaphysiques de « partie », émergence, prédication et ontologie" },
    { id: "formelles", nom: "Parties formelles et matérielles : définition réelle et composition de la chose, composition mentale" },
    { id: "forme-cause", nom: "La forme cause-t-elle la matière ? Avicenne, ses objecteurs et Rāzī ; forme substantielle et accident" },
    { id: "inherence", nom: "Inhérence (ḥulūl) : définition de Rāzī, conception spatiale, accidents multi-localisés" },
    { id: "kalam", nom: "Ontologie du kalām et de la falsafa : atomes, accidents, unité des touts, réductionnisme, aḥwāl" },
    { id: "unite", nom: "Unité, unicité, holisme : le multiple et l'Un, dyade, processus (Whitehead), continuité (Peirce)" },
  ],
  sections: [
    /* ───────────────────────── 1. Mêmeté et ipséité ───────────────────────── */
    {
      id: "meme-ipse",
      titre: "Mêmeté et ipséité",
      blocs: [
        {
          b: "p",
          t: "Deux ampoules sortent de la même boîte : elles sont « les mêmes ». L'étoile du soir et l'étoile du matin sont « la même » planète. Tu retrouves, vingt ans plus tard, ton ancien camarade : il est « le même », mais il a changé. Le mot *même* ne dit pas trois fois la même chose, et la métaphysique commence par les distinguer. Ce chapitre étudie ce qui fait qu'une chose est une chose (identité, individuation, parties et touts) et ce qui fait qu'une nature se trouve en plusieurs (universaux). Les chapitres voisins ont posé l'être, l'essence et la substance ; celui-ci y revient par la question de l'unité et de la différence.",
        },
        {
          b: "rem",
          titre: "Ce qui relève de la logique",
          t: "Le signe $=$, ses propriétés (réflexivité, symétrie, transitivité) et la loi de Leibniz (ce qui est vrai de l'un est vrai de l'autre) sont étudiés dans le chapitre « L'identité et le dénombrement » de la logique « Logique des prédicats » ; la relation de partie, ses axiomes et la composition le sont dans la logique « Méréologie » ; les cinq universaux et la définition dans « La logique arabe classique (manṭiq) ». On part ici de ces acquis : la logique dit *comment* se comporte l'identité, la métaphysique demande *ce qui la rend vraie*.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Identité numérique", t: "Il n'y a qu'une seule chose, désignée de deux façons : $a = b$ est vrai si « a » et « b » nomment le même objet. L'étoile du soir est Vénus, comme l'étoile du matin." },
            { titre: "Identité qualitative", t: "Deux choses distinctes se ressemblent exactement : deux ampoules neuves. On parle ici de ressemblance parfaite, non d'identité au sens strict : il y a deux ampoules." },
            { titre: "Identité diachronique", t: "Une chose est la même à des moments différents, malgré le changement : le même fleuve, le même arbre, le même navire." },
            { titre: "Identité spécifique et générique", t: "Deux choses sont la même en espèce (Socrate et Callias : des hommes) ou en genre (un homme et un cheval : des animaux). C'est le sens de « même » dans « même nature »." },
          ],
        },
        {
          b: "histoire",
          titre: "Aristote : trois façons d'être « le même »",
          t: "Dans les *Topiques* (I, 7), Aristote distingue le même *en nombre* (une seule chose, plusieurs noms : « vêtement » et « manteau »), le même *en espèce* (deux hommes) et le même *en genre* (un homme et un cheval, qui sont tous deux des animaux). La métaphysique n'a cessé d'en tirer la conséquence : l'identité au sens strict est numérique ; l'espèce et le genre disent une communauté de nature, dont le chapitre étudie plus loin l'existence (voir « Universaux et leur querelle ») et le principe de multiplication (voir « Individuation et haeccéité »).",
        },
        { b: "h", t: "L'identité à travers le temps" },
        {
          b: "p",
          t: "La difficulté la plus ancienne est celle du changement. Une feuille est verte au printemps et rousse à l'automne : c'est la même feuille, et pourtant elle n'a pas les mêmes propriétés. Si l'identité se règle sur la loi de Leibniz, la feuille verte et la feuille rousse ne seraient pas identiques, puisque l'une a une propriété que l'autre n'a pas. Trois sorties sont possibles : relativiser les propriétés au temps (la feuille *est-verte-en-mai*, *est-rousse-en-octobre*) ; dire que ce qui est vert et ce qui est roux sont des morceaux différents de la feuille, ses parties temporelles ; nier que la feuille persiste vraiment. Les deux premières sont l'endurantisme et le perdurantisme, le problème du navire de Thésée en est l'épreuve : leur exposé et leurs effets sur la méréologie sont dans le chapitre « Composition, coïncidence, et Rāzī » (section « Le temps : endurance et perdurance »), et la première occurrence du problème (le fleuve d'Héraclite) dans « Introduction à la métaphysique et son histoire ». On ne les répète pas.",
        },
        {
          b: "def",
          titre: "identité diachronique",
          t: "On dit qu'une chose a une **identité diachronique** quand elle est une seule et même chose à deux moments distincts, ou tout au long d'une période. Une **condition d'identité** (ou critère de persistance) est ce qui fait de cette chose la même : pour un tas de sable, la présence des mêmes grains ; pour un organisme, la continuité de sa vie ; pour un fleuve, la continuité de son lit et de son cours.",
        },
        { b: "h", t: "Le sortal : « le même quoi ? »" },
        {
          b: "p",
          t: "On ne peut pas demander si x est le même que y sans dire *quoi* : le même tas, le même animal, le même organisme ? La réponse dépend du concept sous lequel on pose la question. Un concept qui dit ce qu'est une chose et fournit un critère de comptage et de persistance s'appelle un **sortal** (de l'anglais *sort*, « sorte ») : « cheval », « homme », « pierre » en sont ; « rouge » ou « grand » n'en sont pas, car on ne sait pas compter « les rouges » sans autre précision. Le mot vient de la tradition issue de Locke, qui parle des *sorts* de choses (*Essai sur l'entendement humain*, III) ; Strawson et Wiggins l'ont rendu courant.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Peter Geach : l'identité relative", t: "Dans *Reference and Generality* (1962) puis « Identity » (1967), Geach soutient qu'on ne dit jamais « x est identique à y » tout court : on dit « x est le même *A* que y », et x peut être le même *A* que y sans être le même *B*. Il refuse donc l'identité absolue ; la loi de Leibniz serait mal formulée." },
            { titre: "David Wiggins : identité absolue, persistance sortale", t: "Dans *Sameness and Substance* (1980, repris en 2001 sous le titre *Sameness and Substance Renewed*), Wiggins défend contre Geach l'identité absolue. Mais la question de savoir *si* x persiste, et *dans quelles conditions*, dépend du concept de substance (le sortal) sous lequel on le range. Ce n'est donc pas « l'identité » qui est relative à un sortal, c'est la détermination de ses critères." },
            { titre: "Locke : trois identités", t: "Dans l'*Essai* (II, xxvii, ajouté à la seconde édition de 1694), Locke distingue l'identité d'un atome (rester le même corps), celle d'un être vivant (conserver une même organisation et une même vie) et celle d'une personne (se rapporter par la conscience à ses états passés). Le critère change avec le sortal." },
            { titre: "Hume : une fiction", t: "Dans le *Traité de la nature humaine* (I, IV, 6, 1739), Hume soutient qu'il n'y a pas d'identité parfaite à travers le temps pour les corps ni pour le moi : l'imagination prête l'unité à une suite d'objets très ressemblants ou liés par la causalité. L'identité personnelle est une fiction commode." },
          ],
        },
        {
          b: "p",
          t: "L'identité personnelle (Locke, Hume, Parfit, Nagel) est traitée dans le domaine « Philosophie de l'esprit » (chapitre « Inconscient, soi, affects et identité personnelle »). Retiens seulement ceci : la métaphysique pose le problème pour tous les êtres, et l'on ne confond pas la question *ontologique* (qu'est-ce qui fait que x persiste ?) avec la question *épistémique* (comment le reconnaît-on ?).",
        },
        { b: "h", t: "Mêmeté (idem) et ipséité (ipse)" },
        {
          b: "def",
          titre: "mêmeté et ipséité",
          t: [
            "Le latin a deux mots pour « même » : *idem* (le même, l'identique) et *ipse* (soi-même, en personne). Paul Ricœur (*Soi-même comme un autre*, 1990) en fait la distinction centrale de sa réflexion sur l'identité personnelle. La **mêmeté** (*idem*) est l'identité comme permanence dans le temps : identité numérique, ressemblance, continuité ininterrompue, permanence d'un caractère (l'ensemble des marques durables qui font reconnaître quelqu'un). L'**ipséité** (*ipse*) est l'identité comme maintien de soi : se tenir à sa parole, tenir une promesse malgré le changement des désirs et des opinions.",
            "Les deux ne coïncident pas : on peut rester le même par le caractère sans se maintenir (celui qui promet et ne tient pas), et se maintenir en changeant de caractère. Ricœur les relie par le récit : l'identité narrative est ce qui fait tenir ensemble ce qui change et ce qui demeure.",
          ],
        },
        {
          b: "piege",
          titre: "« Mêmeté » et « ipséité » dans un lexique contemporain",
          t: "Le lexique *Pour une métascience* (seconde moitié) emploie les deux mots dans un sens propre. L'*ipséité* y est ce qui fait qu'un être est soi (*ipse*), manifesté tel qu'il est et non selon ses apparences ; la *mêmeté* y est définie par une formule : l'autre « en genre » n'est autre que par séparation individuée, non par transformation métamorphique. Autrement dit, deux êtres du même genre diffèrent parce qu'ils sont chacun individuellement séparés, non parce que l'un serait devenu l'autre. C'est une thèse sur l'individuation (voir la section suivante), qui ne reprend pas le sens de Ricœur : si tu lis ce lexique en même temps que *Soi-même comme un autre*, ne les mélange pas.",
        },
        {
          b: "ex",
          titre: "l'iddité de l'auteur et l'objection de Hume",
          t: "Le même lexique forge le mot **iddité** (ou *ceité*) pour ce qui, en chacun, reste soi-même à travers ses changements : ton corps se renouvelle presque entièrement en quelques années, mais tu restes « le même » toi. C'est, sous un autre nom, le *substrat* d'Aristote ou le *soi* des modernes. Hume y répond que nous n'avons aucune impression d'un moi qui demeure, seulement des perceptions qui se succèdent : l'iddité serait alors une construction, non une donnée. À l'inverse, l'ipséité de Ricœur ne prétend pas à une substance, seulement à un maintien de soi observable dans les actes.",
        },
        { b: "h", t: "Identité, existence et persistance chez les théologiens" },
        {
          b: "p",
          t: "L'arabe dit l'identité d'une chose avec elle-même par le mot *huwiyya*, formé sur *huwa* (« il, lui »), que les traducteurs rendent tantôt par « identité », tantôt par « être individuel » : Adamson le traduit par « être » dans un passage d'Avicenne cité plus bas. Pour la persistance, le kalām radicalise le problème. Si, comme le soutiennent les ashʿarites, les accidents ne durent pas plus d'un instant et sont recréés sans cesse (voir « Éphémérité des accidents (kalām) » dans « Substance, accident, matière et forme »), qu'est-ce qui fait que ce corps blanc est le même qu'hier ? La réponse classique est que la substance (l'atome, le corps) demeure sous les accidents qui passent ; la discussion porte alors sur la nature de cette durée (*baqāʾ*), que les uns tiennent pour un attribut ajouté à la chose et d'autres, dont al-Ījī, pour une simple considération de l'esprit.",
        },
        {
          b: "retenir",
          t: [
            "Trois sens de « même » : numérique (une seule chose), qualitatif (ressemblance exacte), spécifique ou générique (même nature). L'identité au sens strict est numérique.",
            "L'identité à travers le temps pose la question du changement ; ses solutions (endurantisme, perdurantisme) relèvent du chapitre « Composition, coïncidence, et Rāzī ».",
            "Un sortal est un concept qui donne à la fois un critère de comptage et de persistance. Geach nie l'identité absolue ; Wiggins la défend, tout en faisant dépendre ses critères du sortal.",
            "Ricœur distingue la mêmeté (*idem* : permanence) de l'ipséité (*ipse* : maintien de soi) ; les lexiques qui reprennent ces mots leur donnent parfois un autre sens.",
          ],
        },
      ],
    },
    /* ───────────────────────── 2. Individuation et haeccéité ───────────────────────── */
    {
      id: "individuation",
      titre: "Individuation et haeccéité",
      blocs: [
        {
          b: "p",
          t: "Socrate et Callias sont deux hommes. Ils ont la même nature : la même quiddité d'homme, la même définition « animal raisonnable ». Pourtant il y en a deux. Qu'est-ce qui, dans le monde, fait qu'une même nature se multiplie en individus ? C'est le **problème de l'individuation**, l'un des plus vieux de la métaphysique. On a vu (chapitre « L'être, l'existence et l'essence », section « Essence et quiddité ») que la quiddité ne peut pas jouer ce rôle : elle est commune à tous. Il faut chercher ailleurs.",
        },
        {
          b: "def",
          titre: "principe d'individuation",
          t: [
            "Un **principe d'individuation** est ce qui fait qu'un individu est *cet* individu et non un autre de la même espèce, et qu'il y a plusieurs individus d'une même nature. On cherche à la fois ce qui *distingue* (pourquoi cet homme n'est pas cet autre) et ce qui *multiplie* (pourquoi il y a plusieurs hommes et non un seul).",
            "Ne confonds pas ce principe, qui est *ontologique*, avec le critère *épistémique* par lequel on reconnaît un individu (sa tache de naissance, son nom). Le premier dit ce qui rend la chose singulière ; le second, ce qui permet de la repérer. José Gracia (*Individuality*, 1988) insiste sur cette séparation : l'individu pourrait être le même sans que nous sachions par quoi.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Quatre sens de « différence » dans un lexique contemporain", t: "Le lexique d'Alphonse (2004) classe les différences en **quantitative**, **propriative** (de ce qui est propre), **qualitative** et **valorielle** (de valeur), et nomme **différenciation** le passage de l'homogène à l'hétérogène, idée qui rappelle l'évolution selon Spencer (*First Principles*, 1862). Ce classement est de l'auteur ; il croise, sans s'y substituer, celui d'Aristote, qui distingue différence en nombre, en espèce et en genre." },
            { titre: "Différence spécifique", t: "C'est le faṣl du manṭiq, ce qui sépare une espèce des autres espèces du même genre : voir « Les cinq universaux » dans « La logique arabe classique (manṭiq) ». Elle sépare des *espèces* ; l'individuation sépare des *individus* d'une même espèce." },
            { titre: "Différence ontologique", t: "Chez Heidegger (*Être et temps*, 1927, puis *Les Problèmes fondamentaux de la phénoménologie*, 1975), elle sépare l'être (*Sein*) de l'étant (*Seiendes*) : voir « Ontologie, ontique, ontologique et le vocabulaire de l'être » dans « L'être, l'existence et l'essence »." },
          ],
        },
        { b: "h", t: "Les grandes réponses" },
        {
          b: "p",
          t: "Quatre familles de réponses se partagent la tradition ; chacune a ses arguments et ses objections, et aucune n'a eu raison des autres. Chez les falāsifa et chez Rāzī, on retrouve les mêmes positions sous des mots arabes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La matière", t: "Aristote (*Métaphysique*, Z 8 et Λ 8) : deux hommes ont la même forme ; ils diffèrent par la matière dans laquelle cette forme se réalise. Avicenne (*Shifāʾ*, Physique II, 7) : des choses de même nature, que ne divisent pas des différences substantielles, ne se multiplient que par la multiplicité des matières. Thomas d'Aquin (*De l'être et de l'essence*, II) précise : non la matière première seule, qui est pure puissance, mais la **matière signée par la quantité** (*materia signata quantitate*), c'est-à-dire la matière sous des dimensions déterminées. Objection : qu'est-ce qui individue une portion de matière plutôt qu'une autre ? Et si c'est la quantité, qui est un accident, l'accident individue la substance, ce qui semble renverser l'ordre de dépendance." },
            { titre: "2. Les accidents (le faisceau de propriétés)", t: "Porphyre (*Isagogè*) note que l'individu est constitué d'un assemblage de propriétés dont la collection ne se retrouve jamais identique en un autre : Socrate est ce fils de Sophronisque, philosophe, aplati du nez, etc. C'est l'ancêtre de la théorie du faisceau. Objection : deux choses pourraient avoir exactement les mêmes propriétés (des sphères parfaitement jumelles, voir l'expérience de Black dans « L'identité et le dénombrement ») ; et chaque accident a lui-même besoin d'être individué (cette blancheur-ci, non celle-là)." },
            { titre: "3. La localisation", t: "Locke (*Essai*, II, xxvii, 3) : le principe d'individuation est l'existence même, qui détermine un être à un temps et à un lieu qu'aucun autre être de même sorte ne peut occuper. Deux choses de même nature ne sont pas au même endroit. Objection : le lieu et le temps eux-mêmes sont des individus (quel principe distingue ce lieu-ci de celui-là ?), et la localisation est extrinsèque, alors que l'individualité semble intrinsèque." },
            { titre: "4. Une entité positive : l'haeccéité", t: "Duns Scot (vers 1266-1308) : ni la matière, ni la forme, ni la quantité ne suffisent ; il faut une entité positive, l'**haeccéité**, différence ultime qui contracte la nature commune à cet individu. Suárez (*Disputationes metaphysicae*, V, 1597) et le jeune Leibniz (*Dissertation sur le principe d'individu*, 1663) répondent que tout être est individué par son être entier (*entitate tota*), sans principe distinct. Ockham va plus loin : tout ce qui existe est singulier par soi, et la question n'a pas de sens." },
          ],
        },
        {
          b: "p",
          t: "Deux voies plus récentes méritent d'être citées. Pour **Simondon**, l'individu n'est pas une substance qu'il faudrait expliquer par un principe : c'est le résultat d'un *processus* d'individuation à partir d'une réalité « pré-individuelle », et l'on ne doit pas partir de l'individu constitué (*L'individuation à la lumière des notions de forme et d'information*, thèse de 1958 ; première partie publiée sous le titre *L'individu et sa genèse physico-biologique*, 1964 ; texte complet en 2005). Pour **Robert Adams** (« Primitive Thisness and Primitive Identity », *Journal of Philosophy*, 1979), certaines choses ont une « ceité » primitive, qui n'est ni qualitative ni explicable par des qualités : deux mondes pourraient différer seulement par la manière dont ces ceités sont distribuées. David Kaplan (1975) a nommé *haeccéisme* cette thèse.",
        },
        { b: "h", t: "Duns Scot, haeccéité et eccéité" },
        {
          b: "def",
          titre: "haeccéité",
          t: "L'**haeccéité** (*haecceitas*, de *haec*, « celle-ci » : la « cetté-ité ») est, dans la tradition scotiste, ce qui fait qu'un individu est cet individu et non un autre de la même nature : une différence individuelle ultime, positive, qui n'est ni un accident de plus ni une partie de l'essence. Elle ne s'ajoute pas à la quiddité comme une qualité, mais « contracte » la nature commune à ce singulier. Elle est **formellement distincte** de la nature, sans être une chose séparée : Scot appelle cette distinction *formelle a parte rei*, plus faible que la distinction réelle et plus forte que la distinction de raison.",
        },
        {
          b: "p",
          t: "Pour Scot (*Ordinatio*, II, distinction 3), la nature commune a une unité moindre que l'unité numérique : elle est indifférente à être en Socrate ou en Platon, comme, chez Avicenne, la nature « n'est que ce qu'elle est » (voir « Essence et quiddité »). L'individu n'est pas la nature plus un accident ; il est la nature contractée par une réalité positive. Cette thèse s'oppose à Thomas (matière signée) en refusant que l'individuation dépende de la matière : une forme sans matière (un ange, selon Scot) est elle aussi individuelle, et son individualité ne peut venir de la matière.",
        },
        {
          b: "def",
          titre: "eccéité",
          t: "L'**eccéité** (de *ecce*, « voici ») est un terme voisin que des lexiques contemporains emploient pour la présence particulière en un lieu et un moment : le fait d'être *voici, ici et maintenant*. Elle désigne un fait d'ostension, alors que l'haeccéité désigne la différence qui rend l'individu *cet individu*. Un lexique mêle les deux dans une expression latine forgée (*hæcce res*) ; garde-les distinctes.",
        },
        {
          b: "piege",
          titre: "Leibniz n'est pas le père de l'haeccéité",
          t: "Un lexique contemporain attribue l'haeccéité à Leibniz. C'est inexact : le mot est lié à Duns Scot (XIIIe-XIVe siècle), et la position de Leibniz est inverse. Leibniz soutient l'**identité des indiscernables** (*Discours de métaphysique*, § 9, 1686 ; correspondance avec Clarke, troisième écrit, 1715-1716) : deux choses sans aucune différence interne ne sont pas deux. L'haeccéisme moderne (Adams, Kaplan) est le contraire : des individus pourraient être indiscernables par leurs qualités et pourtant distincts par leur ceité. La loi de Leibniz (ce qui est identique est indiscernable) est une loi logique ; son *inverse* est le principe métaphysique contesté.",
        },
        {
          b: "ex",
          titre: "une thèse d'auteur : l'individuation par la séparation",
          t: "Le lexique *Pour une métascience* définit l'individuation comme l'existence séparée de l'altérité et soutient que chaque individuation est unique *par le seul fait d'être séparée*, indépendamment de ses caractères, car chacune occupe une *deixis* impartageable, un point de vue spatio-temporel qu'une autre ne peut occuper. La thèse est proche de celle de Locke (la localisation) par son contenu, et de celle de Rāzī (l'individualité primitive) par son refus de dériver l'individualité des qualités. Le même lexique ajoute que l'attribution n'est pas ce qui individue, mais ce que l'individu *partage* : c'est le vieil argument contre l'individuation par les qualités, puisque ce qui peut être attribué à plusieurs ne peut les séparer.",
        },
        { b: "h", t: "Un laboratoire : le lieu et le corps chez Rāzī" },
        {
          b: "p",
          t: "Le problème de l'individuation reçoit chez Fakhr al-Dīn al-Rāzī (vers 1149-1210) un traitement d'une grande finesse, à propos du lieu. Rāzī soutient, dans les *Maṭālib al-ʿāliya*, que le lieu est une **étendue** (une extension tridimensionnelle) subsistant par elle-même, dans laquelle les corps entrent : la théorie, et l'attaque de la conception d'Aristote et d'Avicenne (le lieu comme surface intérieure du contenant), sont étudiées dans les chapitres « Le lieu selon Rāzī : les théories et leur défense » et « Le lieu selon Rāzī : l'attaque de la théorie de la surface » du domaine « Philosophie de la nature ». On n'en retient ici que l'enjeu métaphysique, qu'Adamson a mis en lumière (« Fakhr al-Dīn al-Rāzī on place », *Arabic Sciences and Philosophy*, 27, 2017).",
        },
        {
          b: "p",
          t: "Si le lieu est une étendue et si le corps qui l'occupe est lui aussi une étendue, le corps *pénètre* son lieu : deux étendues coïncident exactement, avec les mêmes limites. Avicenne objecte que c'est impossible. Rāzī admet que c'est l'objection la plus forte contre sa théorie (*Maṭālib*, p. 129). Tout se joue sur une question : qu'est-ce qui distingue deux choses qui sont exactement au même endroit ? Le dilemme (§ 3.1.3) est celui-ci : ou bien l'étendue du lieu et celle du corps restent *distinctes* alors qu'elles ont même quiddité, mêmes concomitants et mêmes accidents, et il n'y a plus de principe d'individuation ; ou bien elles deviennent *indiscernables*, et le principe des indiscernables les confond.",
        },
        {
          b: "p",
          t: "Avicenne attaque d'abord la coïncidence de deux étendues par l'agrégation et l'impénétrabilité (*Shifāʾ*, Physique II, 7, §§ 4-7) ; Rāzī y répond par le nombre sans la mesure et par la densité, deux réponses exposées dans « Le lieu selon Rāzī : les théories et leur défense ». Reste la **deuxième objection** (*Shifāʾ*, Physique II, 7, § 8), qui touche l'individuation : « Les choses qui s'accordent en nature et ne sont pas divisées en espèces par des différences dans leur substance ne se multiplient que par la multiplicité des matières dont elles se disent. » Les deux étendues s'accordent en nature ; il n'y a qu'une seule matière ; elles ne se multiplient donc pas : le doublement de l'étendue viole l'individuation par la matière. Rāzī formule lui-même la difficulté : *sans distinction (imtiyāz), pas d'altérité (taghāyur)* (*Maṭālib*, p. 128, § 3.1.3.2).",
        },
        {
          b: "argument",
          premisses: [
            "∀x∀y(¬D(x, y) → x = y)",
            "∀x∀y((Q(x, y) ∧ C(x, y) ∧ A(x, y)) → ¬D(x, y))",
            "∀x∀y((E(x) ∧ E(y)) → Q(x, y))",
            "∀x∀y(Q(x, y) → C(x, y))",
            "E(lieu)",
            "E(corps)",
            "A(lieu, corps)",
          ],
          conclusion: "lieu = corps",
          legende: "L'argument d'Avicenne, tel que Rāzī le rapporte (*Maṭālib*, § 3.1.3). $D(x, y)$ : x et y sont discernables ; $Q$ : même quiddité ; $C$ : mêmes concomitants ; $A$ : mêmes accidents ; $E(x)$ : x est une étendue. Première prémisse : identité des indiscernables ; deuxième : les attributs qui pourraient distinguer sont de trois sortes seulement (quidditatifs, concomitants, accidents) ; troisième : toute étendue est de même quiddité (« égales dans la totalité de la quiddité », *fī tamām al-māhiyya*) ; quatrième : les concomitants découlent de l'essence ; les trois dernières posent les deux étendues et leurs accidents communs. L'argument est valide : la discussion ne porte pas sur sa forme, mais sur la première, la troisième, la quatrième et la dernière prémisse.",
        },
        {
          b: "p",
          t: "Rāzī répond de cinq façons : les deux étendues n'ont pas la même quiddité (le noir et le blanc sont tous deux des couleurs, de natures distinctes) ; elles ont même essence mais des concomitants différents ; elles ont des accidents que l'objection ignore (deux âmes de même essence diffèrent par leurs vertus et leurs savoirs) ; chacune a une individualité primitive ; enfin le même raisonnement vaudrait pour les lignes et les surfaces que les aristotéliciens admettent comme coïncidant (argument *ad hominem*). Les réponses 1, 3 et 5 sont détaillées dans « Le lieu selon Rāzī : les théories et leur défense » ; on s'arrête ici à celles qui concernent l'individuation, la deuxième et la quatrième.",
        },
        { b: "h", t: "Les six contre-exemples : essence, concomitant, accident" },
        {
          b: "def",
          titre: "lāzim (concomitant) et trois sortes d'attributs",
          t: "Dans la tradition avicennienne, les attributs d'une chose sont de trois sortes : **quidditatifs** (*dhātī* : ce qui entre dans son essence, comme « animal » pour l'homme), **concomitants** (*lawāzim*, singulier *lāzim* : ce qui découle nécessairement de son essence sans en faire partie, comme l'aptitude à rire pour l'homme) et **accidents** (*ʿaraḍī* : ce qui peut changer sans que la chose cesse d'être ce qu'elle est). Cette trichotomie est exposée au chapitre « Les cinq universaux » du manṭiq. Elle sert de crible à l'argument d'Avicenne : si deux étendues partagent les trois sortes d'attributs, rien ne les distingue.",
        },
        {
          b: "p",
          t: "La deuxième réponse oppose au principe « même essence, mêmes concomitants » **six contre-exemples** : (1) l'existence de Dieu et celle d'une chose contingente ; (2) les corps célestes et sublunaires ; (3) les âmes humaines, de même essence mais attachées à des corps différents ; (4) deux têtes, de même quiddité mais chacune liée nécessairement à son corps ; (5) un genre divisé en espèces par des différences concomitantes ; (6) un corps et ses accidents, qui ont une même existence. Chacun est expliqué dans « Le lieu selon Rāzī : les théories et leur défense ». Le premier suppose que « exister » se dise au même sens de Dieu et des créatures, thèse de Rāzī que contestent les ashʿarites pour qui l'existence d'une chose est la chose même (voir « L'être, l'existence et l'essence »).",
        },
        {
          b: "rem",
          titre: "Que veut dire lāzim ?",
          t: "Adamson note que *lāzim* peut signifier « inévitable, nécessaire » au sens courant, ou « concomitant d'une essence » au sens technique. L'exemple (4) joue sur ce flottement : le lien d'une tête à son corps est nécessaire, mais n'est pas un concomitant de l'essence de tête. L'aristotélicien a trois issues : tenir ces propriétés pour des accidents malgré leur caractère inéliminable ; élargir le sens de « concomitant » ; admettre que la division en essence, concomitant et accident n'est pas exhaustive. La troisième rejoint un résultat de la logique contemporaine : Kit Fine (« Essence and Modality », 1994) a montré qu'une propriété peut être *nécessaire sans être essentielle* (Socrate appartient nécessairement à son singleton, sans que cela fasse partie de ce qu'il est). La différence entre nécessité et essence est reprise dans la section « Universaux et leur querelle » (sous-titre « Essence et essentialisme »).",
        },
        { b: "h", t: "L'individualité primitive : taʿayyun et tashakhkhuṣ" },
        {
          b: "def",
          titre: "taʿayyun et tashakhkhuṣ",
          t: "Le **taʿayyun** (« spécification », « détermination ») est le fait d'être telle chose précise, de s'être déterminé comme cet être-ci. Le **tashakhkhuṣ** (« particularité », « individuation ») est ce par quoi un existant est un individu. Les deux termes recouvrent ce que le latin scotiste appelle haeccéité ; ils seront repris par les soufis philosophes, notamment Ṣadr al-Dīn al-Qūnawī (mort en 1274), qui en fait des notions centrales de sa métaphysique de l'existence.",
        },
        {
          b: "p",
          t: "Voici ce que Rāzī avance (*Maṭālib*, p. 132). L'espace qui reçoit les corps a sans aucun doute une spécification et une particularité ; les corps, qui reçoivent mouvement et repos, aussi. Si l'un pénètre l'autre, pourquoi ne resterait-il pas à chacun sa spécification et sa particularité propres ? Il est admis que la particularité de l'un n'est pas celle de l'autre : c'est une base suffisante pour qu'il y ait distinction et altérité. Les autres différences entre les deux étendues (l'une reçoit des corps, l'autre mouvement et repos) ne *constituent* donc pas leur différence : elles la présupposent.",
        },
        {
          b: "p",
          t: "Il y ajoute (*Maṭālib*, pp. 132-133) un argument positif, la **régression des spécifications**. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Supposons que la spécification d'une chose soit quelque chose qui s'ajoute à elle.",
            "Alors toutes les spécifications s'accordent dans un même trait : celui d'être des spécifications.",
            "Il faut donc un autre facteur pour distinguer une spécification d'une autre ; et ce facteur est lui-même une spécification qui s'ajoute, donc il en faut un autre, sans fin.",
            "La régression est absurde. Donc la spécification ne s'ajoute pas : elle est primitive, présente en chaque entité dès son entrée dans l'existence.",
          ],
        },
        {
          b: "p",
          t: "L'argument s'étend à toutes les théories de l'individuation : si c'est la matière qui individue, qu'est-ce qui individue chaque portion de matière ? Si ce sont les accidents, comment l'accident d'une substance est-il distinct d'un accident du même type dans une autre ? Tout candidat individuant devrait être individué à son tour. C'est un point que beaucoup de tentatives ont rencontré. La conséquence est lourde : le principe d'identité des indiscernables est mis en doute, puisque deux choses pourraient être indiscernables en tout attribut et distinctes par leur seule individualité. Rāzī n'a pas écrit cette phrase, mais il en accepte l'esprit.",
        },
        {
          b: "rem",
          titre: "La suggestion d'Adamson : seuls l'espace et le temps ont une individualité primitive",
          t: "Adamson note que Rāzī n'explique pas jusqu'où va sa proposition : valable pour toute entité, ou seulement pour des régions de l'espace ? Une thèse plus économique réserverait l'individualité primitive à l'espace et au temps, et ferait individuer la matière et les substances par leur *localisation spatio-temporelle* : c'est le principe de Locke. Cette lecture s'accorde avec un passage du commentaire coranique de Rāzī (*Mafātīḥ al-ghayb*), où Dieu crée le temps et l'espace comme un cadre dans lequel viennent se placer les créatures. Rāzī n'élabore pas cette thèse ; on la tient pour une suggestion d'interprète. Pour la théologie, elle a un attrait : Dieu crée d'abord le cadre, puis les êtres s'y individuent.",
        },
        {
          b: "retenir",
          t: [
            "Individuer, c'est dire ce qui fait d'un individu *cet individu* et ce qui multiplie une nature en plusieurs. Quatre réponses : la matière (Aristote, Avicenne, Thomas), les accidents ou les qualités (Porphyre), la localisation (Locke), une entité positive ou primitive (Scot, Rāzī).",
            "Avicenne (Shifāʾ, Physique II, 7) : des choses de même nature ne se multiplient que par la matière. Son argument contre l'interpénétration des étendues repose sur l'identité des indiscernables.",
            "Rāzī répond de cinq façons (dont un argument *ad hominem*) : essences différentes ; même essence mais concomitants différents (six contre-exemples) ; accidents ; individualité primitive (*taʿayyun*, *tashakhkhuṣ*), fondée sur la régression des spécifications.",
            "L'haeccéité de Scot s'oppose à l'identité des indiscernables de Leibniz : ne les confonds pas.",
          ],
        },
      ],
    },
    /* ───────────────────────── 3. Universaux et leur querelle ───────────────────────── */
    {
      id: "universaux",
      titre: "Universaux et leur querelle",
      blocs: [
        {
          b: "p",
          t: "Bucéphale, Pégase et le cheval de ton voisin sont trois chevaux. Le mot « cheval » se dit de tous les trois, et la même définition leur convient. Qu'est-ce qui, dans la réalité, répond à ce mot unique ? Une réalité commune, présente en chacun, ou séparée d'eux ? Une idée de notre esprit ? Un simple mot ? Telle est la **question des universaux**, qu'on appelle aussi le problème de l'un et du multiple.",
        },
        {
          b: "def",
          titre: "universel",
          t: "Aristote définit l'universel (*katholou*) comme ce qui est de nature à être attribué à plusieurs sujets (*De l'interprétation*, 7, 17a39) : « homme » se dit de Socrate et de Callias, alors que Socrate ne se dit que de lui-même. Le **particulier** ou **singulier** est ce qui ne se dit que d'un seul. Les genres, les espèces, les propriétés (la blancheur) sont des universaux. Pour la classification logique de ces universaux en genre, espèce, différence, propre et accident, voir le chapitre « Les cinq universaux » de la logique « La logique arabe classique (manṭiq) » : on y apprend aussi la distinction de l'universel naturel, logique et rationnel, qui sert ici de repère.",
        },
        {
          b: "rem",
          titre: "Ce qui est déjà exposé",
          t: "La présentation des quatre positions (réalisme platonicien, réalisme modéré d'Aristote et de Thomas, conceptualisme, nominalisme d'Ockham) est dans le chapitre « Introduction à la métaphysique et son histoire » (section sur Ockham). On ne la répète pas : on étudie ici les *arguments* qui séparent ces positions, l'origine de la question, la voie d'Avicenne, et quelques thèses de lexiques contemporains.",
        },
        { b: "h", t: "La question de Porphyre et les premières réponses" },
        {
          b: "histoire",
          titre: "Porphyre, Boèce, Abélard",
          t: [
            "Dans l'*Isagogè* (fin du IIIᵉ siècle), Porphyre de Tyr (v. 234-v. 305) pose trois questions sur les genres et les espèces, puis refuse d'y répondre, jugeant le sujet trop difficile pour une introduction : existent-ils en eux-mêmes, ou seulement dans de simples pensées ? S'ils existent, sont-ils corporels ou incorporels ? Sont-ils séparés des choses sensibles ou en elles ? Le texte, traduit en latin par Boèce, devient la matière de tout l'enseignement de la logique au Moyen Âge, et ses trois questions le programme de la querelle.",
            "Boèce (v. 480-v. 524), dans son second commentaire, répond en aristotélicien : le genre et l'espèce subsistent dans les choses sensibles, tout en étant pensés comme incorporels, à part de ces choses ; l'esprit forme l'universel en considérant ce que les individus ont de commun. Au XIIe siècle, Guillaume de Champeaux (v. 1070-1121) soutient un réalisme fort (une même réalité est présente tout entière en chaque individu), que critique Abélard (1079-1142), souvent rangé parmi les conceptualistes ou les nominalistes modérés : pour lui, ce qui est universel est un terme qui se dit de plusieurs, parce qu'il signifie, par un concept, ce que plusieurs choses ont en commun ; aucune chose n'est universelle. Roscelin de Compiègne (v. 1050-v. 1125) est cité comme premier nominaliste, mais ses textes sont perdus.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Pour le réalisme : l'unité de la science", t: "Il y a des lois qui valent de tous les chevaux : si seuls existaient des individus, la science générale n'aurait pas d'objet. Le réaliste conclut que le prédicat « cheval » répond à quelque chose de réel, commun aux individus." },
            { titre: "Pour le réalisme : la ressemblance", t: "Deux choses rouges se ressemblent. Russell (*Problèmes de philosophie*, 1912, chapitre IX) fait valoir que le nominaliste de la ressemblance (le rouge, c'est ce qui ressemble à tel patron) a besoin d'une *ressemblance* qui est elle-même universelle, sans quoi il faut une ressemblance entre ressemblances, et ainsi sans fin." },
            { titre: "Contre le réalisme platonicien : le troisième homme", t: "Si Socrate est un homme parce qu'il participe de la Forme de l'homme, et si la Forme de l'homme est elle-même un homme, il faut une seconde Forme dont participent Socrate et la première Forme, puis une troisième, sans fin (Platon, *Parménide*, 132a-b ; Aristote, *Métaphysique*, A 9, 990b17)." },
            { titre: "Contre le réalisme : la parcimonie", t: "À quoi bon doubler le monde de réalités communes si les individus et leurs ressemblances suffisent ? C'est le principe de parcimonie, qu'on attache à Ockham." },
            { titre: "Contre le nominalisme : les ressemblances objectives", t: "Si seuls les mots groupent les choses, pourquoi les groupons-nous ainsi et non autrement ? Les chevaux se ressemblent avant que nous les nommions. Le nominaliste doit expliquer cette ressemblance sans universaux." },
          ],
        },
        { b: "h", t: "Avicenne : la nature considérée en elle-même" },
        {
          b: "p",
          t: "Avicenne offre dans la *Métaphysique* du *Shifāʾ* (livre V, chapitres 1-2) une solution subtile, que la scolastique latine a reçue et reprise. On a vu dans le chapitre « L'être, l'existence et l'essence » (section « Essence et quiddité ») sa formule : la chevalité n'est que chevalité. On en tire ici la conséquence pour la querelle. Une même nature (*māhiyya*, quiddité) peut être considérée sous trois états. Prise *en elle-même*, elle n'est ni universelle ni particulière, ni une ni multiple. *Dans les choses*, elle est particulière, associée aux accidents de chaque individu (ce cheval-ci). *Dans l'esprit*, elle est universelle, dite de plusieurs. L'universalité est donc un mode d'être que la nature prend dans l'intellect ; mais la nature elle-même n'est pas un fait de l'esprit.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Avicenne et la scolastique : ante rem, in re, post rem", t: "La formule « avant les choses, dans les choses, après les choses » est la synthèse scolastique de cette doctrine : l'universel *avant* les choses est dans l'intellect divin (le modèle), *dans* les choses il est la nature individuée, *après* les choses il est le concept abstrait par l'esprit. Elle réconcilie en apparence Platon, Aristote et le conceptualisme." },
            { titre: "L'universel naturel, logique, rationnel (manṭiq)", t: "Le manṭiq arabe distingue la nature elle-même, qui existe en dehors avec ses individus (universel *naturel*), l'intention d'être dite de plusieurs, qui n'existe que dans l'esprit (universel *logique*), et leur ensemble (universel *rationnel*). C'est la même idée en termes de logique. Voir « Les cinq universaux »." },
            { titre: "Suhrawardī : le retour des Formes", t: "Chez Yaḥyā al-Suhrawardī (1154-1191), fondateur de la philosophie de l'illumination (*Ḥikmat al-ishrāq*), les Formes platoniciennes reviennent sous le nom de « seigneurs des espèces » (*arbāb al-anwāʿ*) : des lumières subsistantes, causes de chaque espèce. C'est un réalisme platonicien, en réaction à Avicenne, dans le monde islamique." },
          ],
        },
        {
          b: "p",
          t: "L'ontologie minimaliste du kalām (atomes, accidents et Dieu : voir « Ontologie du kalām et des falāsifa ») ne laisse aucune place à un universel subsistant et penche, sans en porter le nom, vers un nominalisme : ce qu'il y a de commun entre deux choses relève de l'esprit ou de la considération (*iʿtibār*), non d'une réalité distincte. Les débats de détail varient selon les écoles et les auteurs ; on ne doit pas résumer la tradition en une seule thèse.",
        },
        { b: "h", t: "L'argument d'Antisthène et son usage détourné" },
        {
          b: "histoire",
          titre: "« Je vois un cheval, non la chevalité »",
          t: "Simplicius (*Commentaire aux Catégories*, 208) rapporte l'anecdote : Antisthène (v. 445-v. 365 av. J.-C.) dit à Platon : « Je vois un cheval, mais je ne vois pas la chevalité » ; Platon lui répond : « C'est que tu as l'œil avec lequel on voit un cheval, mais non celui avec lequel on voit la chevalité. » Antisthène est le plus ancien adversaire des Formes : *Sathon*, un dialogue qui lui est attribué, était un pamphlet contre Platon (Diogène Laërce, VI, 16). La remarque d'Antisthène est généralement lue comme un argument *nominaliste* : il n'existe que des individus, et l'universel n'est pas une chose qu'on voit.",
        },
        {
          b: "p",
          t: "Le lexique *Pour une métascience* retourne l'argument en faveur de l'existence d'« essences aphénoménales », qui ne sont pas données aux sens avec le substrat manifesté. Voici sa reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "On voit un vieillard, deux, trois, jamais la vieillesse elle-même ; de même, « l'humain en soi » n'est ni femme ni homme.",
            "Donc ce qui est attribut de la nature n'est pas de la nature, au sens de ce qui s'observe.",
            "L'idée de « cabaléité » (de *caballus*, cheval) n'est pas donnée aux sens avec le substrat manifesté (atomes, cellules, organes).",
            "Donc il y a des essences aphénoménales.",
          ],
        },
        {
          b: "piege",
          titre: "Ce que l'argument prouve et ne prouve pas",
          t: "Le passage de (1) à (4) saute une étape : de ce qu'une chose n'est pas *perçue* par les sens, il ne suit pas qu'elle existe (c'est la même prémisse qu'Antisthène emploie pour conclure à l'inexistence des universaux). Le platonicien ajoute que l'universel est saisi par l'intelligence, non par la vue : c'est précisément la réponse de Platon, et elle suppose une thèse sur la connaissance intellectuelle (voir le domaine « Théorie de la connaissance »). Ne retiens donc pas l'anecdote comme une preuve : elle illustre la divergence entre ceux qui n'admettent que le sensible et ceux qui admettent aussi l'intelligible.",
        },
        { b: "h", t: "Archétype, type, ectype" },
        {
          b: "p",
          t: "Dans le *Timée* (28a-29a), Platon fait regarder au démiurge le modèle (*paradeigma*) éternel pour fabriquer le monde sensible, qui en est la copie. Le vocabulaire des modèles et des copies est resté dans le langage de la métaphysique, et un lexique contemporain (Alphonse) le systématise.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Archétype (archétypon)", t: "Le patron, le modèle premier : pour Platon, les Idées (*eidē*), intemporelles et indépendantes de toute localisation. L'archétype est ce que reproduisent les choses sensibles. *Archétypéité* : le caractère d'être un archétype ; *archétypologie* : l'étude des archétypes." },
            { titre: "Type", t: "La réalisation spatio-temporelle d'un modèle : le type, par opposition à l'archétype, est situé dans l'espace et le temps (ce cheval, tel exemplaire)." },
            { titre: "Ectype", t: "La copie (grec *ektupon*), qui reproduit un archétype. Le mot est ancien (on le rencontre chez Philon d'Alexandrie) et passe dans le vocabulaire philosophique moderne. Le lexique source attribue à Berkeley un sens « réflexif » de l'ectype, ce qui n'est pas vérifiable : on ne le retient pas." },
          ],
        },
        { b: "h", t: "Essence et essentialisme" },
        {
          b: "def",
          titre: "essentialisme",
          t: [
            "L'**essentialisme** est la thèse qu'il y a des propriétés que certaines choses ont *essentiellement* : elles ne pourraient les perdre sans cesser d'être ce qu'elles sont. La tradition aristotélicienne en fait le fondement de la définition et de la science. Saul Kripke (*La logique des noms propres*, conférences de 1970, publiées en 1972 puis en livre en 1980) en a donné une version moderne : l'eau est essentiellement H₂O, et une personne est essentiellement issue de ses parents. Quine (*Mot et objet*, 1960 ; « Trois degrés d'implication modale », 1953) a objecté qu'une propriété n'est pas essentielle ou accidentelle en soi, mais seulement relativement à une manière de décrire : un mathématicien est nécessairement rationnel, mais pas nécessairement bipède, alors qu'un cycliste l'est, et le même homme peut être l'un et l'autre.",
            "Kit Fine (« Essence and Modality », 1994) a répondu en séparant la nécessité de l'essence : tout ce qui est essentiel est nécessaire, mais non l'inverse (Socrate est nécessairement un élément de son singleton, sans que cela fasse partie de ce qu'il est). Les lawāzim de la tradition avicennienne, que Rāzī avait mis à l'épreuve (voir « Individuation et haeccéité »), annoncent cette distinction.",
          ],
        },
        {
          b: "piege",
          titre: "L'essentialisme de Popper n'est pas celui des métaphysiciens",
          t: "Dans un lexique d'épistémologie (Regnauld), l'*essentialisme* est la thèse que la science atteint l'essence des faits, qu'exprimerait le mot qui les désigne. Popper (*Misère de l'historicisme*, paru en revue en 1944-1945 ; *La Société ouverte et ses ennemis*, 1945) la rejette sous le nom d'*essentialisme méthodologique* : on ne possède jamais l'essence, on teste des énoncés, et le vrai est ce qui résiste à la critique. Cette thèse est méthodologique : elle ne dit rien sur l'existence d'essences dans le monde. Voir « Réfutabilité, démarcation et critique de la falsification » (domaine « Philosophie des sciences »). Dans le présent chapitre, *essentialisme* a le sens métaphysique, celui de Kripke et de la tradition aristotélicienne.",
        },
        { b: "h", t: "Trois sens du mot « espèce »" },
        {
          b: "p",
          t: "On dit « espèce » en trois sens, qu'il faut séparer. Au sens **logique**, l'espèce est l'un des cinq prédicables de Porphyre : ce qui se dit de plusieurs individus qui ne diffèrent que par le nombre (voir « Les cinq universaux »). Au sens **biologique**, c'est un groupe de populations naturellement interfécondes, isolées d'autres groupes du point de vue de la reproduction (Ernst Mayr, *Systematics and the Origin of Species*, 1942). Au sens **classificatoire**, c'est un rang commode dans une taxinomie, tracé pour l'usage.",
        },
        {
          b: "ex",
          titre: "le cheval et l'âne",
          t: "Le cheval et l'âne sont deux espèces biologiques : ils peuvent se croiser, mais leur descendance (le mulet ou le bardot) est le plus souvent stérile, de sorte qu'ils ne forment pas une seule population interféconde. En revanche, un chien de berger et un caniche appartiennent à la même espèce biologique, malgré leur différence de race. Au sens logique, « cheval » et « âne » sont deux espèces du genre « équidé », et « animal » est un genre plus lointain.",
        },
        {
          b: "rem",
          titre: "Essence réelle et essence nominale",
          t: "Locke (*Essai*, III, vi) distingue l'**essence réelle** d'une espèce (la constitution interne qui produit ses propriétés, que nous ne connaissons pas) de l'**essence nominale** (l'idée complexe que nous nous faisons et que nous exprimons par le mot). Pour lui, nos espèces sont des « essences nominales » : elles dépendent de nos idées. Putnam et Kripke (années 1970) soutiennent à l'inverse que des mots comme « eau » ou « or » désignent des *espèces naturelles* dont la nature réelle (H₂O, le numéro atomique 79) est découverte par la science et fixe l'extension du mot. Voir « Sens, référence, vérité et signification » (domaine « Philosophie du langage »).",
        },
        {
          b: "retenir",
          t: [
            "La question des universaux : une même propriété ou une même nature, présente en plusieurs choses, répond-elle à une réalité (commune, séparée) ou seulement à nos concepts et à nos mots ?",
            "Porphyre pose trois questions et ne répond pas ; Boèce répond en aristotélicien ; Abélard critique le réalisme fort ; Ockham est le nominaliste de référence.",
            "Avicenne : la nature en elle-même n'est ni universelle ni particulière ; particulière dans les choses, universelle dans l'esprit. La scolastique en tire *ante rem*, *in re*, *post rem*.",
            "L'argument d'Antisthène et la réponse de Platon illustrent l'opposition entre sensible et intelligible ; il ne prouve pas l'existence d'essences aphénoménales.",
            "L'essentialisme métaphysique (Kripke) ne se confond pas avec celui de Popper ; Fine sépare la nécessité de l'essence.",
            "« Espèce » a trois sens : logique, biologique (Mayr, interfécondité), classificatoire.",
          ],
        },
      ],
    },
    /* ───────────────────────── 4. Abstraire et séparer ───────────────────────── */
    {
      id: "abstraire",
      titre: "Abstraire et séparer",
      blocs: [
        {
          b: "p",
          t: "Quand tu dis que deux choses sont *distinctes*, que veux-tu dire ? Qu'on peut en penser une sans l'autre ? Qu'on peut les séparer dans la réalité ? Les philosophes ont forgé des outils pour répondre : l'abstraction, la séparation, et plusieurs sortes de distinctions. Ils servent partout : pour dire si une partie est réelle, si une propriété est une chose, si le lieu est autre que le corps, si l'âme est autre que le corps.",
        },
        {
          b: "def",
          titre: "abstraire et séparer",
          t: [
            "**Séparer**, c'est juger qu'une chose peut être donnée sans une autre, ou qu'elle existe sans l'autre : on sépare ce qui est capable d'exister à part (la tête du corps, le pouce de la main). **Abstraire**, c'est isoler en pensée ce qui n'a pas de réalité sans son complément : la forme, l'étendue, la masse, la beauté, le nombre. On ne peut pas couper l'étendue de la chose étendue ; on peut seulement la considérer à part.",
            "Aristote (*Métaphysique*, M 3, 1077b) décrit l'abstraction (*aphairesis*) : le mathématicien étudie les choses *comme si* elles étaient séparées de leur matière sensible, sans que cela soit vrai dans la nature. Thomas d'Aquin (*Commentaire du De Trinitate de Boèce*, q. 5, a. 3) distingue la *séparation* (un jugement négatif, par lequel on dit que A n'est pas B) de l'*abstraction* (une simple saisie, par laquelle on considère A sans considérer B). Le lexique d'Alphonse (2004) en tire deux couples : abstraire et concrétiser (rendre à l'abstrait la réalité de son complément), séparer et réunir.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Un exemple géométrique", t: "On peut abstraire la circonférence de l'aire d'un cercle, le périmètre de la surface d'un carré : on les considère à part, alors qu'aucun des deux n'existe sans l'autre. C'est l'abstraction pure, sans séparation." },
            { titre: "Le point matériel", t: "En mécanique, on traite un corps comme un point doté de masse. Ce corps sans étendue, réduit au point, n'est pas un être réel : c'est une abstraction commode, une réalité *dans la pensée* (subjective), qu'on peut « concrétiser » en lui rendant son étendue." },
            { titre: "Nicolas de Cues", t: "Dans *De la docte ignorance* (1440), Nicolas de Cues (1401-1464) soutient que l'on se rapproche de l'infini en le comparant à des figures finies : le polygone inscrit dans un cercle, quand le nombre de ses côtés croît sans borne, s'approche du cercle sans jamais le devenir, sauf « dans l'infini » où les opposés coïncident (*coincidentia oppositorum*)." },
          ],
        },
        {
          b: "piege",
          titre: "« À l'infini, le carré est indistinguable du cercle » : à la lettre, c'est faux",
          t: "Le lexique d'Alphonse écrit qu'à l'infini le carré devient indistinguable du cercle. En géométrie, c'est faux : un carré a des angles quelle que soit sa taille, et ne devient jamais courbe. Ce qui est vrai de Nicolas de Cues, c'est qu'un polygone *régulier* inscrit dans un cercle, avec un nombre croissant de côtés, voit son périmètre s'approcher de celui du cercle (la limite d'une suite n'est pas un terme de la suite). Chez Cues, la coïncidence « dans l'infini » est une analogie théologique, non une proposition géométrique. Lis la phrase du lexique comme une lecture analogique, non comme un théorème.",
        },
        { b: "h", t: "Les distinctions" },
        {
          b: "p",
          t: "Les scolastiques distinguent plusieurs degrés de distinction ; Descartes les reprend dans les *Principes de la philosophie* (I, 60-62, 1644). On les range par force décroissante.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Distinction réelle", t: "Entre deux substances, ou entre deux choses dont chacune peut exister sans l'autre. Pour Descartes, l'âme et le corps sont réellement distincts : on conçoit clairement l'une sans l'autre, et Dieu peut donc les séparer (*Méditations*, VI)." },
            { titre: "Distinction formelle (Duns Scot)", t: "Entre deux « formalités » d'une même chose, dont aucune ne peut exister sans l'autre mais dont les concepts sont distincts : la nature commune et l'haeccéité de Socrate, par exemple. Elle est plus faible que la distinction réelle et plus forte que la distinction de raison." },
            { titre: "Distinction modale", t: "Entre une substance et son mode, ou entre deux modes de la même substance : la figure d'un morceau de cire et la cire. Le mode ne peut exister sans la substance, mais la substance existe sans tel mode." },
            { titre: "Distinction de raison", t: "Entre deux aspects d'une même chose, que seul l'esprit sépare : une substance et sa durée (Descartes, *Principes*, I, 62). Elle est la plus faible." },
          ],
        },
        { b: "h", t: "Deux tests de distinction chez Rāzī" },
        {
          b: "p",
          t: "Dans le traité du lieu des *Maṭālib*, Rāzī utilise deux tests pour montrer que deux choses sont distinctes. Adamson les a isolés ; ils valent bien au-delà du lieu. Leur application aux six admonitions (la colline, la qibla, l'« ici » et le « là », le corps isolé) est dans « Le lieu selon Rāzī : les théories et leur défense » ; on n'en garde que la forme logique.",
        },
        {
          b: "def",
          titre: "test de survie (dépendance)",
          t: "**X dépend de Y seulement si X ne peut survivre sans Y.** Si X survit à la disparition de Y, il est ontologiquement *indépendant* de Y : il est alors soit autosubsistant, soit dépendant d'autre chose que Y (un Z). Rāzī conclut ainsi que le lieu survit au corps qu'il contient, donc n'en dépend pas ; il n'examine qu'un candidat à la dépendance, et l'on pourrait bloquer sa conclusion en introduisant un autre candidat Z (si Dieu a créé le lieu, c'est Lui qui le maintient). La dépendance envers Dieu est d'un autre ordre : c'est celle de la distinction du nécessaire et du possible (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
        },
        {
          b: "def",
          titre: "test d'indépendance conceptuelle (concevabilité séparée)",
          t: "**Si l'on peut concevoir X sans Y, X est distinct de Y.** Dans la quatrième admonition, on conçoit un corps seul, sans contact ni enveloppe, qui a pourtant un « ici » : donc ce que désigne « ici » est autre chose que l'enveloppement, et le lieu n'est pas la surface du contenant.",
        },
        {
          b: "argument",
          premisses: ["∀x∀y(S(x, y) → x ≠ y)", "S(ici, enveloppement)"],
          conclusion: "ici ≠ enveloppement",
          legende: "La quatrième admonition, réduite à sa structure. $S(x, y)$ : on peut concevoir x sans concevoir y. La première prémisse est le *test* d'indépendance conceptuelle ; la seconde dit que le corps seul, sans contact ni enveloppe, se conçoit tout en ayant un « ici ». La forme est valide ; toute la discussion porte sur la première prémisse.",
        },
        {
          b: "p",
          t: "Ce second test est plus contesté. Il est indéniable que X est indépendant de Y s'il *peut survivre* à la disparition de Y ; il est beaucoup moins clair que X le soit parce qu'il est *conceptuellement* indépendant de Y. Adamson donne un exemple : cet article aurait pu être écrit par quelqu'un d'autre que moi ; l'auteur et moi sommes conceptuellement indépendants, et nous ne sommes pourtant pas deux. C'est la distinction entre identité *intensionnelle* (selon la façon dont on pense) et *extensionnelle* (selon les choses). Rāzī a trois défenses possibles : l'usage ad hominem du même test par Avicenne dans l'argument de l'homme volant (usage très discuté : Marmura, 1986 ; Kaukua, 2015) ; le contexte des connaissances immédiates (*ḍarūrī*), où le test distingue l'évident de ce qui ne l'est pas ; et l'écho de la tradition, de Hume (*Traité*, I, I, 7) et de Descartes (de la concevabilité séparée à la distinction réelle) aux zombies de Chalmers (voir « Âme, corps et dualisme » et « Conscience, qualia et phénoménologie » du domaine « Philosophie de l'esprit »).",
        },
        {
          b: "rem",
          titre: "Le critère kalāmique de l'altérité (ghayr)",
          t: "Les théologiens ont leur propre critère de l'altérité. Dans la définition qu'on rapporte de l'école ashʿarite, deux choses sont *autres* (*ghayrān*) quand l'une peut exister, ou être ailleurs, sans l'autre : c'est un test de survie. Il sert dans la querelle des attributs divins : les attributs sont, dit-on, « ni l'essence ni autre que l'essence » (*lā huwa wa-lā ghayruhu*), parce qu'ils ne se séparent pas d'elle sans être pour autant l'essence même. Les attributs divins sont étudiés dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » (section « Les attributs divins et les limites de la connaissance »). On n'en retient ici que l'outil.",
        },
        {
          b: "retenir",
          t: [
            "Séparer : l'un peut exister sans l'autre. Abstraire : on isole en pensée ce qui n'a pas de réalité à part. Thomas : séparation = jugement négatif ; abstraction = saisie simple.",
            "Descartes : distinctions réelle, modale et de raison ; Scot ajoute la distinction formelle.",
            "Test de survie : si X survit à la disparition de Y, X ne dépend pas de Y. Test de concevabilité : si l'on conçoit X sans Y, X est distinct de Y. Le second est plus contestable (intensionnel contre extensionnel).",
            "À la lettre, le carré ne devient jamais cercle à l'infini : Nicolas de Cues parle par analogie.",
          ],
        },
      ],
    },
    /* ───────────────────────── 5. Parties et touts ───────────────────────── */
    {
      id: "parties-touts",
      titre: "Parties et touts",
      blocs: [
        {
          b: "p",
          t: "La logique « Méréologie » donne les axiomes de la relation de partie, et dit à quelles conditions des choses composent un tout (chapitres « La relation de partie », « Les systèmes méréologiques », « Sommes et fusions »). La métaphysique pose trois autres questions : de quelles *sortes* de parties parle-t-on ? un tout est-il autre chose que ses parties ? et que devient une prédication quand elle porte sur une partie du sujet ? Les sens ordinaires du mot (pièce détachable, portion, membre, partie aliquote) sont exposés dans « La relation de partie » ; on traite ici les sens que la tradition scolastique et celle du kalām ont dégagés.",
        },
        { b: "h", t: "Quatre sortes de parties" },
        {
          b: "p",
          t: "Aristote distingue déjà plusieurs sens de « partie » (*Métaphysique*, Δ 25) : ce qui divise la quantité, ce qui entre dans la forme, ce qui entre dans la définition. L'école en a tiré un classement qui résume les emplois métaphysiques, que Thomas d'Aquin utilise (*Somme de théologie*, II-II, q. 48, pour les parties d'une vertu).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Parties intégrantes", t: "Celles dont la réunion fait le tout comme un assemblage : la main, le pied et la tête dans le corps ; les murs et le toit dans la maison. Un tout intégral peut être découpé en parties séparables et quantitatives." },
            { titre: "Parties essentielles", t: "Les composants de l'essence : la matière et la forme dans le composé naturel ; le genre et la différence dans la définition. Elles ne sont pas séparables dans la chose, ni découpables." },
            { titre: "Parties subjectives", t: "Les espèces ou les individus sous un genre : l'homme et le cheval sont des « parties » de l'animal au sens logique, non au sens de l'assemblage. Le genre se dit de chacune, alors que l'on ne dit pas « la main est le corps »." },
            { titre: "Parties potentielles", t: "Les puissances ou vertus d'un tout, qui n'en sont pas des morceaux mais des capacités : les facultés nutritive, sensitive et intellective de l'âme, les vertus qui composent la prudence." },
          ],
        },
        {
          b: "p",
          t: "Cette distinction aide à ne pas confondre les problèmes : la méréologie formelle traite surtout des parties intégrantes ; l'hylémorphisme, des parties essentielles (voir la section suivante et « Matière, forme, hylémorphisme » dans « Substance, accident, matière et forme ») ; la logique des prédicables, des parties subjectives (« Les cinq universaux »).",
        },
        { b: "h", t: "Un tout est-il plus que ses parties ?" },
        {
          b: "histoire",
          titre: "La syllabe d'Aristote",
          t: "Dans la *Métaphysique* (Z 17, 1041b), Aristote prend l'exemple de la syllabe : *BA* est faite des lettres B et A, mais n'est identique ni à l'une ni à l'autre, ni à leur simple assemblage ; sinon, quand la syllabe est dissoute, il ne resterait que les lettres, alors qu'on dit que la syllabe n'est plus. Il en conclut qu'il y a, outre les éléments, quelque chose qui n'est pas lui-même un élément : la **forme**, cause de l'unité. Cette pensée est la source du non-réductionnisme d'Avicenne (le tout est autre chose que la somme de ses parties), que les théologiens du kalām refusent (le tout est ses parties arrangées). On a vu cette opposition, le lit et l'oxymel, la thèse de Rāzī et la tension qu'elle laisse, dans le chapitre « Composition, coïncidence, et Rāzī » : on n'y revient pas.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le tout comme agrégat", t: "Un tas de sable, un troupeau : l'unité vient de nous, de notre manière de regrouper, ou du hasard. Le tout n'a rien de plus que les parties." },
            { titre: "Le tout comme composé organisé", t: "Un organisme, une horloge : l'arrangement des parties compte, et les parties ont des fonctions. La méréologie ne sait pas faire la différence ; voir « Le tout a-t-il un dehors ? Holisme, agrégats, altérité » (« Composition, coïncidence, et Rāzī »)." },
            { titre: "Le tout émergent", t: "Le tout a des propriétés que ses parties, prises isolément, n'ont pas. L'émergentisme (Mill, *Système de logique*, III, vi, 1843 ; Broad, *The Mind and Its Place in Nature*, 1925) en fait une thèse sur la nature : la vie, la conscience seraient des propriétés émergentes. Voir « Âme, corps et dualisme » (domaine « Philosophie de l'esprit »)." },
          ],
        },
        {
          b: "histoire",
          titre: "La soupe de Yan Ying",
          t: "Une très ancienne image chinoise illustre l'émergence. Dans le *Zuozhuan* (duc Zhao, vingtième année, soit 522 av. J.-C.), le ministre Yan Ying (Yanzi), de l'État de Qi, explique au duc Jing la différence entre l'harmonie (*he*) et le simple accord (*tong*). L'harmonie est comme une soupe de poisson : eau, feu, vinaigre, sauce, sel, prunes, par le cuisinier, composent un goût nouveau qui n'appartient à aucun des ingrédients ; ajouter de l'eau à de l'eau ne produit rien. Un lexique contemporain (Alphonse) cite l'anecdote et la date de 493 av. J.-C., ce que les sources chinoises ne confirment pas : on la date vers 522. L'image sert ici d'exemple d'un tout dont le goût ne se laisse attribuer à aucune partie ; elle ne dit pas que le goût est une entité de plus (c'est la thèse émergentiste, non celle du texte).",
        },
        { b: "h", t: "Prédication et ontologie : sur quoi une phrase se fonde-t-elle ?" },
        {
          b: "p",
          t: "Rāzī soutient (*Juzʾ al-awwal*, 177b, d'après l'étude de Zamboni, note 23) que toute prédication *vraie* est fondée sur un rapport ontologique entre une entité et un attribut. Il n'admet que trois structures pour une proposition prédicative, et aucune ne correspond à la relation de partie à tout.",
        },
        {
          b: "cartes",
          items: [
            { titre: "[1] Entité-attribut", t: "Le sujet est une entité, le prédicat un attribut qu'elle porte : « cet humain est blanc »." },
            { titre: "[2] Attribut-entité", t: "Le sujet désigne un attribut, le prédicat l'entité qui le porte : « cette chose blanche est un humain »." },
            { titre: "[3] Attribut-attribut du même porteur", t: "Le sujet et le prédicat sont deux attributs d'une même entité : « cette chose blanche est mobile »." },
          ],
        },
        {
          b: "p",
          t: "Une phrase comme « le cheval est un animal » n'entre dans aucune des trois, puisque l'animalité est, pour les falāsifa, une partie de l'humanité ou de la chevalité, non un attribut qu'elle porte. Il en résulte une difficulté que Rāzī reconnaît sans la résoudre. Soit la prédication « l'homme est rationnel », où la rationalité est, pour les falāsifa, une partie (formelle) de l'humanité. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Une partie n'est pas un attribut : elle précède le tout, alors que l'attribut suit son sujet (voir la propriété [3] de la partie dans « La relation de partie »).",
            "Seul le rapport sujet-attribut fonde une prédication vraie.",
            "Donc la prédication d'une partie du tout (« l'homme est rationnel », « l'homme est un animal », si l'animalité et la rationalité sont des parties de l'humanité) ne peut pas être fondée sur la relation de partie à tout.",
          ],
        },
        {
          b: "p",
          t: "Quelle autre base proposer ? Rāzī envisage et rejette une option : dire d'une partie qu'elle se prédique du tout, c'est dire que la partie et le tout *partagent la même existence*. Il la refuse pour deux raisons. Si la partie n'a que l'existence qu'elle partage avec le tout, elle n'a plus d'existence séparée, donc plus de priorité existentielle sur le tout, alors qu'elle doit en avoir une. Si elle a une existence isolée *et* une existence partagée, une même chose existe deux fois. Enfin, une existence unique appartenant à plusieurs parties serait un accident multi-localisé, que Rāzī exclut (section « Inhérence »).",
        },
        {
          b: "rem",
          titre: "Des mots d'auteur : « partiellité » et « plérôme »",
          t: "Le lexique *Pour une métascience* nomme **partiellité** le champ indéfini du possible, situé entre la complétude nécessaire *in extenso* (celle qui reste inchangée quoi qu'on retire) et le rien (la contradiction « néantaire » contingente). Ce n'est pas la relation « être partie de » de la méréologie (voir « La relation de partie »). Le même lexique emploie *plérôme* pour l'ensemble de toute existence et de toute expérience en fin de processus, mot qui vient du grec *plērōma* (« plénitude ») et de la gnose valentinienne, et qu'emploie aussi saint Paul (Colossiens 1, 19 ; Éphésiens 1, 23) pour la plénitude divine. La somme méréologique, elle, n'a pas d'unité propre, hormis celle d'être la fusion de ses parties (voir « Sommes et fusions ») : ne confonds pas les deux.",
        },
        {
          b: "retenir",
          t: [
            "Quatre sortes de parties dans l'école : intégrantes, essentielles, subjectives, potentielles.",
            "Aristote (Z 17) : la syllabe n'est pas la simple somme de ses lettres ; il y a en plus une forme, cause de l'unité.",
            "Trois sortes de touts : agrégat, composé organisé, tout émergent.",
            "Rāzī : toute prédication vraie se fonde sur un rapport sujet-attribut ; trois structures seulement ; la prédication des parties du sujet reste un problème non résolu.",
          ],
        },
      ],
    },
    /* ───────────────────────── 6. Parties formelles et matérielles ───────────────────────── */
    {
      id: "formelles",
      titre: "Parties formelles et matérielles",
      blocs: [
        {
          b: "p",
          t: "Pour les falāsifa, les choses naturelles sont composées de matière et de forme. L'hylémorphisme est exposé dans le chapitre « Substance, accident, matière et forme » ; on étudie ici un point précis, qui lie la logique de la définition à la structure des choses : *les parties de la définition correspondent-elles aux parties de la chose* ? C'est la question de Z 10-11 chez Aristote, et c'est celle que Rāzī pose à Avicenne.",
        },
        {
          b: "def",
          titre: "partie formelle, partie matérielle, partie distinctive",
          t: [
            "Dans un composé hylémorphe, la **partie matérielle** est celle qui reçoit (la matière, ou le sujet dans lequel quelque chose inhère) ; la **partie formelle** (*al-juzʾ al-ṣūrī*) est celle qui est reçue et qui inhère dans l'autre.",
            "Une partie est **distinctive** quand elle permet de distinguer le composé de toutes les autres quiddités : l'âme animale, qui perçoit et se meut par volonté, distingue l'animal. Chez Avicenne, la partie formelle est toujours la partie distinctive ; chez Rāzī, le mot « partie formelle » garde son sens, mais au sens large : toute partie qui inhère dans une autre, distinctive ou non.",
          ],
        },
        { b: "h", t: "La définition réelle et la composition de la chose" },
        {
          b: "p",
          t: "Pour Avicenne, une **définition réelle** (*ḥadd*) énumère toutes et seulement les parties essentielles de la quiddité. À la structure genre-différence de la définition correspond la structure matière-forme de la chose : le *genre* exprime ce que la chose partage avec d'autres, la partie matérielle, non distinctive ; la *différence* exprime ce qui la distingue, la partie formelle, distinctive, qui inhère dans la matière. Il en suit que les quiddités définissables ont des parties hylomorphes. Rāzī juge de son côté les définitions réelles non informatives (voir « La définition » dans la logique « La logique arabe classique (manṭiq) » et « Composition, coïncidence, et Rāzī »), mais c'est une autre question que celle de la correspondance.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'homme", t: "Définition : animal (genre) rationnel (différence). Structure de la chose : le corps animal (matière, commune à tous les animaux) reçoit l'âme rationnelle (forme, qui distingue l'homme des autres animaux). Le corps animal est la partie matérielle non distinctive ; l'âme rationnelle, la partie formelle distinctive." },
            { titre: "Les nombres : dix", t: "Pour Avicenne, dix n'est pas dix unités entassées : c'est une espèce, dont la matière est la pluralité d'unités (genre « multiplicité discrète ») et la forme la **dixité** (ce qui fait que ces unités sont dix et non neuf ou onze). La dixité est la différence de l'espèce « dix ». Le mot français est « dixité » (le calque de l'anglais *tenness* est « dixesse », à éviter)." },
          ],
        },
        {
          b: "rem",
          titre: "Les limites de la correspondance",
          t: "La plupart des accidents (les qualités sensibles, les quantités continues) et les substances incorporelles (les âmes humaines) n'ont pas de parties concrètes qui répondent aux parties de leur définition. Le rouge n'est pas fait, dans la réalité, d'un genre « couleur » et d'une différence séparés ; une âme humaine n'est pas faite d'un genre et d'une différence. La correspondance entre composition de la définition et composition de la chose échoue donc pour ces cas, et Avicenne le note lui-même.",
        },
        {
          b: "p",
          t: "Une solution avicennienne postérieure est la **composition mentale** (*tarkīb dhihnī*) : le rouge n'est composé de genre et de différence que dans l'esprit, non hors de lui. Rāzī la rejette dans sa critique du conceptualisme (*Mabāḥith*, I, 147-149 ; *Mulakhkhaṣ*, I, 308-309) : la bonne conclusion n'est pas de chercher une composition réelle pour sauver la définition, mais de refuser que ces quiddités soient définissables, faute de parties extramentales qui répondent aux genres et aux différences. La définition y perd son prestige : elle n'explicite rien de la chose.",
        },
        { b: "h", t: "La forme est-elle cause de la matière ?" },
        {
          b: "p",
          t: "Avicenne soutient que la différence (la forme) est cause de l'existence de la portion de genre (de matière) qu'elle détermine : la forme est cause efficiente, ou partie de la cause, de l'existence de la matière où elle se trouve (*Shifāʾ*, *Ilāhiyyāt*, I, 238). Rāzī refuse ce principe. Il avance deux arguments (*Mulakhkhaṣ*, I, 313-314) : la matière subsiste quand la forme disparaît, alors qu'un effet ne survit pas à sa cause (l'argument est exposé dans « Composition, coïncidence, et Rāzī », « Question 4 ») ; et la forme dépend déjà de la matière par l'inhérence, de sorte que la causalité de la forme sur la matière serait circulaire. On examine ici le second, et ses suites.",
        },
        {
          b: "argument",
          premisses: [
            "∀x∀y(I(x, y) → D(x, y))",
            "∀x∀y(K(x, y) → D(y, x))",
            "∀x∀y(D(x, y) → ¬D(y, x))",
            "I(f, m)",
          ],
          conclusion: "¬K(f, m)",
          legende: "L'argument du cercle. $I(x, y)$ : x inhère dans y ; $K(x, y)$ : x est cause de y ; $D(x, y)$ : x dépend de y ; $f$ est la forme, $m$ la matière. Première prémisse : inhérer, c'est dépendre de ce en quoi l'on inhère. Deuxième : un effet dépend de sa cause. Troisième : la dépendance est asymétrique, il n'y a pas de cercle. Quatrième : la forme inhère dans la matière. La forme dépend donc de la matière, et la matière ne peut dépendre de la forme : la forme n'est pas sa cause. L'argument est valide ; sa force dépend de la première prémisse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'objection avicennienne : la forme inhère sans dépendre pour exister", t: "La forme cause d'abord la matière ; ensuite son inhérence dans cette matière est causée, par la matière ou par la forme elle-même, comme effet secondaire, la matière étant déjà là. La forme ne dépend donc pas de la matière pour exister, seulement pour inhérer : pas de cercle. Autrement dit, la première prémisse de l'argument confond deux dépendances, celle qui concerne l'existence et celle qui concerne l'inhérence." },
            { titre: "Réponse de Rāzī dans le Mulakhkhaṣ", t: "Il avoue ne pas pouvoir réfuter l'objection, mais note qu'elle coûte cher aux avicenniens : elle les oblige à rejeter une autre de leurs doctrines, selon laquelle la forme apparaît quand la matière est préparée à la recevoir. Si la forme cause la matière, comment la préparation de la matière serait-elle la condition de l'apparition de la forme ?" },
            { titre: "Réponse de Rāzī dans le Maṭālib", t: "Il écarte l'objection (*Maṭālib*, II, 102-103) par une connaissance immédiate : la dépendance est incluse dans le concept même d'inhérence, donc rien ne peut inhérer sans dépendre. Inhérer, c'est dépendre ; une chose indépendante de sa matière n'y inhère pas. L'avicennien répondra que cette dépendance est celle de l'inhérence, non celle de l'existence : le débat reste ouvert." },
          ],
        },
        { b: "h", t: "Forme substantielle et accident" },
        {
          b: "p",
          t: "Il y a une conséquence plus large. Chez Avicenne, ce qui distingue une forme substantielle d'un accident est précisément sa causalité sur son sujet : la forme cause l'existence de sa matière, l'accident non. Si l'on refuse cette causalité, il ne reste plus de différence de nature entre eux. Rāzī l'accepte en partie : dans les *Mabāḥith* (I, 161-162), il admet que la relation du genre à la différence est celle d'une espèce à ses propres. Chaque partie formelle distinctive n'est alors qu'un **accident spécifique** (un propre) de sa matière, et chaque propre est la différence d'un tout où son espèce joue le rôle de matière. C'est ce que résume le chapitre voisin (« Composition, coïncidence, et Rāzī ») en disant que Rāzī refuse systématiquement la distinction avicennienne entre accidents et formes substantielles.",
        },
        {
          b: "p",
          t: "Cette thèse fait remonter la distinction entre essence et propre à un *point de vue* sur le tout : tantôt une partie joue le rôle de différence, tantôt de propre, selon le tout qu'on considère. Le manṭiq connaît le même fait (« Différence ou propre : un rôle relatif au tout considéré », dans « Les cinq universaux »).",
        },
        {
          b: "piege",
          titre: "Relatif n'est pas arbitraire",
          t: "On objecte que faire dépendre « différence » ou « propre » du tout choisi rend ces notions subjectives : n'importe qui pourrait appeler différence ce qui lui plaît. La réponse tient en une distinction. Être **relatif** (dépendre d'un terme de comparaison) n'est pas être **arbitraire** (dépendre du caprice de celui qui parle). Être parent ou enfant dépend du relatum, de la personne dont on parle, et pourtant c'est un fait biologique, objectif. De même, être différence ou propre dépend du tout considéré, et pourtant, une fois le tout fixé, la réponse est déterminée par la nature des choses.",
        },
        {
          b: "rem",
          titre: "Ce que cette section ne répète pas",
          t: "La typologie des structures qui produisent un tout (humain risible, humain blanc, nombre, artefact, organisme), la cause efficiente de la forme par la matière et les exemples de Rāzī sont exposés dans « Composition, coïncidence, et Rāzī » (sections sur l'inhérentisme et sur l'antinomie des accidents multi-localisés), ainsi que le caractère contextuel de la distinctivité. On a ajouté ici ce qui relève de la définition et de la causalité de la forme.",
        },
        {
          b: "retenir",
          t: [
            "Avicenne : définition réelle = énumération des parties essentielles ; genre ↔ matière non distinctive, différence ↔ forme distinctive. Exemples : homme (corps animal, âme rationnelle) ; dix (unités, dixité).",
            "La correspondance échoue pour les qualités et les âmes ; la composition mentale (*tarkīb dhihnī*) est une solution avicennienne tardive que Rāzī refuse : il nie la définissabilité de ces quiddités.",
            "Rāzī refuse que la forme cause la matière : la matière survit à la forme ; la forme dépend déjà de la matière par l'inhérence. L'objection avicennienne distingue dépendance d'existence et dépendance d'inhérence.",
            "Sans causalité de la forme, forme substantielle et accident ne se distinguent plus ; la différence devient un propre relatif au tout. Relatif n'est pas arbitraire.",
          ],
        },
      ],
    },
    /* ───────────────────────── 7. Inhérence ───────────────────────── */
    {
      id: "inherence",
      titre: "Inhérence",
      blocs: [
        {
          b: "p",
          t: "Une blancheur est dans un mur ; une forme est dans une matière ; le savoir est dans une âme. Ce rapport d'être-dans, que les scolastiques appellent *inesse* et que l'arabe nomme **ḥulūl** (de la racine « s'installer, se loger dans »), est au cœur de la théorie de l'accident (voir « Substance, accident, matière et forme », section « L'accident et le débat d'al-Ījī »). Le présent chapitre l'étudie comme relation de la partie au tout et comme lien d'une propriété à son porteur.",
        },
        {
          b: "def",
          titre: "inhérence",
          t: "Aristote (*Catégories*, 2, 1a24-25) appelle **être dans un sujet** (*en hupokeimenōi*) ce qui se trouve dans quelque chose, *non comme une partie*, et ne peut exister séparé de ce dans quoi il est : le savoir de grammaire est dans l'âme, la blancheur dans le corps. Deux traits s'y lisent : l'inhérent n'est pas une partie du sujet (c'est un accident), et il ne peut exister à part. L'inhérence est donc une relation de **dépendance** asymétrique : l'accident dépend de son sujet, non l'inverse.",
        },
        {
          b: "piege",
          titre: "Inhérer n'est pas être partie",
          t: "Le mur n'est pas fait de sa blancheur comme il est fait de briques. La brique est une partie intégrante ; la blancheur est un accident qui inhère. Mais la tradition avicennienne complique les choses : une forme est une **partie** (essentielle) du composé, *et* elle inhère dans la matière. Pour Rāzī, un « attribut » est tout ce qui est en relation d'inhérence avec une chose : accident ou partie formelle. Une forme est donc à la fois une partie, antérieure au tout qu'elle contribue à former, et une chose inhérente, postérieure à la matière où elle inhère ; les deux rapports ne se contredisent pas (voir « La relation de partie », encadré « attribut, au sens de Rāzī »).",
        },
        {
          b: "p",
          t: "Le mot *ḥulūl* est aussi employé en théologie pour l'« incarnation » ou l'« installation » de Dieu dans une créature, que la théologie islamique refuse avec l'union (*ittiḥād*) : voir « Nécessaire, possible, cause et Dieu comme Être nécessaire » (section sur l'immanence et la transcendance). La racine est la même, l'objet est différent : l'accident hôte d'une substance, ou Dieu hôte d'une créature.",
        },
        { b: "h", t: "La définition de Rāzī : l'inhérence comme spécification" },
        {
          b: "def",
          titre: "ḥulūl selon Rāzī",
          t: "Rāzī définit l'inhérence (*Mabāḥith*, I, 257) par la formule *ikhtiṣāṣ shayʾin li-shayʾin bi-ḥaythu yaṣīru aḥaduhumā manʿūtan bi-l-ākhar* : « la spécification d'une chose par une autre, de telle façon que l'une devienne qualifiée (décrite) par l'autre ». Le blanc inhère dans le mur parce que le mur est dit blanc par lui. Cette définition est **descriptive** : elle ne dit rien de l'espace, ni de la dépendance en général ; elle dit à quelles conditions une chose en qualifie une autre.",
        },
        {
          b: "p",
          t: "Cette définition s'oppose à la conception de certains mutakallimūn, pour qui **l'inhérence est une occupation d'espace dérivée** : inhérer dans un sujet, c'est occuper un espace parce que le sujet l'occupe (l'accident est là où est son sujet). Pour eux, l'analogie entre un accident dans deux sujets et un corps dans deux lieux n'est plus une simple analogie : c'est une identité de nature, puisque l'inhérence n'est qu'une façon d'occuper un lieu (*Mabāḥith*, I, 256). Rāzī rejette cette conception ; son choix de l'analogie entre inhérence et occupation est donc opaque : l'analogie perd son fondement évident. Najm al-Dīn al-Kātibī (mort en 1277), commentateur du *Mulakhkhaṣ* dans son *Munaṣṣaṣ*, lui reproche précisément d'user d'une analogie injustifiée.",
        },
        { b: "h", t: "La règle contre les accidents multi-localisés et ses sources" },
        {
          b: "p",
          t: "On a vu (« Composition, coïncidence, et Rāzī », section sur l'antinomie) la règle de Rāzī : aucun accident numériquement un ne peut inhérer à plusieurs sujets, avec ses fondements et l'antinomie qu'elle crée pour la théorie des touts. On donne ici ce que cette section ne dit pas : l'histoire de la règle, ses exceptions, et le sens de l'analogie du corps et du lieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Une règle commune aux deux traditions", t: "Rāzī rejette explicitement les accidents multi-localisés comme l'opinion courante des deux traditions. Ibn Fūrak (mort en 1015) l'attribue à al-Ashʿarī lui-même ; Abū l-Ḥusayn al-Baṣrī (mort en 1044) et Ibn al-Malāḥimī (mort en 1141) la défendent. Avicenne rejette qu'un accident existe en deux sujets (*Shifāʾ*, *Ilāhiyyāt*), sauf peut-être pour les formes substantielles, qui ne sont pas des accidents. Les deux traditions comptent cependant des positions minoritaires." },
            { titre: "Exception 1 : la relation symétrique", t: "Certains premiers falāsifa tiennent chaque relation symétrique (la fraternité, la proximité) pour un accident unique inhérent aux deux relata : la fraternité serait un seul accident dans les deux frères (voir Avicenne, *Shifāʾ*, *Ilāhiyyāt*, I, 154-155 ; Rāzī, *Muḥaṣṣal*, 115). Sur le statut de la relation, voir « Relation » dans « Substance, accident, matière et forme »." },
            { titre: "Exception 2 : l'adhésion (taʾlīf)", t: "La plupart des Bahshamites tiennent l'adhésion, accident qui fonde la solidité des corps, pour un accident unique inhérent à deux atomes à la fois (Ibn Mattawayh, *al-Tadhkira*, 289 ; al-Nīsābūrī, *al-Masāʾil*, 219). Ibn Mattawayh (XIe siècle) en fait remonter l'origine à Abū l-Hudhayl (mort vers 845)." },
          ],
        },
        {
          b: "p",
          t: "Ces exceptions montrent que la règle n'est pas évidente : la même tradition qui admet que l'adhésion est un accident unique dans deux atomes la trouve nécessaire pour expliquer qu'un corps tienne ensemble. Elle montre aussi que le problème des touts (comment des parties se tiennent ensemble) et celui des accidents multi-localisés sont liés dès l'origine : toute explication de l'unité d'un composé par un accident unique le rencontre.",
        },
        { b: "h", t: "L'analogie du corps et du lieu" },
        {
          b: "p",
          t: "Pour Rāzī, un corps ne peut être en deux lieux à la fois : c'est une vérité de bon sens. S'il était possible pour un accident unique d'inhérer à deux sujets, il serait aussi possible pour un seul corps d'être en deux lieux. Il reprend l'analogie du corps et du lieu à Abū l-Ḥusayn al-Baṣrī, par l'intermédiaire d'Ibn al-Malāḥimī, mais sans la conception spatiale de l'inhérence qui, chez certains théologiens, en faisait plus qu'une analogie. D'après l'interprétation de Zamboni, l'inhérence et l'occupation de l'espace sont toutes deux des **marqueurs de multiplication** : des relations entre des entités (accidents, corps) et des localisations (sujets, lieux), qui permettent de déduire le statut numérique des entités de celui des localisations. Une localisation, une entité ; plusieurs localisations, plusieurs entités. La même règle vaut des deux : si on la rejette pour l'inhérence, on peut la rejeter pour l'occupation.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "Le raisonnement de l'analogie, en modus tollens. $p$ : un accident peut inhérer à plusieurs sujets ; $q$ : un corps peut être en plusieurs lieux. La première prémisse résume deux affirmations : l'inhérence et l'occupation sont des marqueurs de multiplication, et la même règle les gouverne ; la seconde dit qu'un corps ne peut être en plusieurs lieux. La forme est valide ; sa faiblesse est la première prémisse, que Rāzī ne justifie pas (puisqu'il refuse l'identité de nature entre inhérence et occupation) et qu'al-Kātibī conteste.",
        },
        {
          b: "rem",
          titre: "Une cohérence à construire",
          t: "Le dilemme est le suivant. Si l'inhérence est une occupation d'espace, la règle est évidente, mais Rāzī la rejette ; si elle ne l'est pas, l'analogie manque de fondement. Il reste l'argument d'indiscernabilité (exposé dans « Composition, coïncidence, et Rāzī ») et la connaissance immédiate qu'un accident ne peut être en deux sujets. On peut tenir la règle pour une prémisse de l'ontologie du kalām que Rāzī conserve par héritage et par intuition plutôt que par preuve : c'est ce qui rend l'antinomie des touts si gênante.",
        },
        {
          b: "retenir",
          t: [
            "Inhérence (ḥulūl) : être dans un sujet, non comme partie, sans pouvoir exister à part (Aristote, *Catégories*, 2). La forme est à la fois partie et inhérente.",
            "Rāzī : l'inhérence est la spécification d'une chose par une autre, de sorte que l'une est qualifiée par l'autre. Il rejette la thèse selon laquelle inhérer serait occuper un espace par dérivation.",
            "La règle « pas d'accident multi-localisé » est commune au kalām et à la falsafa ; exceptions : la relation symétrique (premiers falāsifa), l'adhésion (taʾlīf) chez les Bahshamites.",
            "L'analogie entre inhérence et occupation de l'espace repose sur le caractère de « marqueur de multiplication » ; elle est la prémisse faible, d'après al-Kātibī.",
          ],
        },
      ],
    },
    /* ───────────────────────── 8. Ontologie du kalām et des falāsifa ───────────────────────── */
    {
      id: "kalam",
      titre: "Ontologie du kalām et des falāsifa",
      blocs: [
        {
          b: "p",
          t: "Chaque doctrine des parties et des touts suppose une liste de ce qui existe. Les falāsifa disposent d'une ontologie riche : dix catégories, des substances composées de matière et de forme, des universaux dans les choses, des formes qui causent. Les théologiens (*mutakallimūn*) en admettent bien moins. La différence explique leurs positions sur l'unité des touts, sur le réductionnisme et sur les accidents multi-localisés. On suit ici l'étude de Zamboni sur Rāzī (« Falling to Pieces », *Nazariyat*, 11/2, 2025), qui expose les deux héritages dont il hérite.",
        },
        { b: "h", t: "L'ontologie minimale du kalām" },
        {
          b: "p",
          t: "Pour les théologiens, il n'existe que trois sortes d'êtres : des **atomes** (les corps en sont composés), des **accidents** et **Dieu**. La catégorie des accidents est plus étroite que celle d'Aristote : elle comprend essentiellement les qualités sensibles (couleurs, saveurs, odeurs, chaleur), la vie et les qualités liées à la vie (savoir, pouvoir, volonté), les **akwān** (singulier *kawn*) et le **taʾlīf**. Les *akwān* sont les déterminations de localisation d'un atome : réunion et séparation d'avec d'autres atomes, mouvement et repos. Le *taʾlīf* est l'« adhésion » qui fait tenir les atomes ensemble et fonde la solidité d'un corps. Un tout irréductible à ses parties n'a aucune place dans cette liste : d'où le penchant réductionniste.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Falsafa (Avicenne et son école)", t: "Catégories d'Aristote ; substances composées de matière et de forme ; formes substantielles causes de leur matière ; un tout est autre chose que la somme de ses parties ; accidents distincts des formes ; des universaux dans les choses, particuliers par leurs accidents, universels dans l'esprit. Les touts organisés (humains, animaux) sont de vraies unités." },
            { titre: "Kalām ashʿarite", t: "Atomes, accidents, Dieu. Un corps est un agrégat d'atomes tenus ensemble par le taʾlīf ; les accidents ne durent pas et sont recréés sans cesse ; Dieu seul est cause. Aucune véritable unité ontologique, même pour un humain." },
            { titre: "Kalām muʿtazilite (Bahshamites)", t: "Même base atomiste, mais des positions plus nuancées : sur l'homme, un composé substantiel qui supervient sur ses parties ; sur l'être, des « états » (*aḥwāl*) qui ne sont ni des choses existantes ni de purs néants. Voir plus bas." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que cette ontologie apporte à la théologie",
          t: "Le cadre atomiste et la doctrine des accidents éphémères servent la preuve de l'origine du monde (« Les preuves d'Avicenne, d'al-Ījī et de Rāzī », dans « Nécessaire, possible, cause et Dieu comme Être nécessaire ») et fondent l'occasionnalisme et la création continuée (voir « Causalité naturelle et divine, occasionnalisme » dans le domaine « Philosophie de la nature », et « Éphémérité des accidents (kalām) » dans « Substance, accident, matière et forme »). Il y a un prix : si seuls existent atomes, accidents et Dieu, il n'y a ni unité substantielle d'un être humain, ni universaux subsistants, et il faut dire ce que sont les corps et les personnes. C'est l'objet des paragraphes qui suivent.",
        },
        { b: "h", t: "Une ontologie en miniature" },
        {
          b: "structure",
          structure: {
            domaine: ["a1", "a2", "a3", "n1", "n2", "r3", "t12", "g"],
            constantes: { dieu: "g" },
            predicats: {
              A: ["a1", "a2", "a3"],
              C: ["n1", "n2", "r3", "t12"],
              S: [["n1", "a1"], ["n2", "a2"], ["r3", "a3"], ["t12", "a1"], ["t12", "a2"]],
            },
          },
          titre: "Trois atomes, quatre accidents et Dieu",
          legende: "Un monde du kalām en petit. $A(x)$ : x est un atome ; $C(x)$ : x est un accident ; $S(x, y)$ : l'accident x subsiste dans l'atome y. Les atomes a1, a2, a3 portent chacun une couleur ou un repos (n1, n2, r3) ; t12 est l'adhésion qui tient a1 et a2 ensemble, un seul accident dans deux sujets. g est Dieu, ni atome ni accident.",
        },
        {
          b: "evaluateur-po",
          structure: {
            domaine: ["a1", "a2", "a3", "n1", "n2", "r3", "t12", "g"],
            constantes: { dieu: "g" },
            predicats: {
              A: ["a1", "a2", "a3"],
              C: ["n1", "n2", "r3", "t12"],
              S: [["n1", "a1"], ["n2", "a2"], ["r3", "a3"], ["t12", "a1"], ["t12", "a2"]],
            },
          },
          formules: [
            "∀x(C(x) → ∃y(A(y) ∧ S(x, y)))",
            "∀x(A(x) → ∃y(C(y) ∧ S(y, x)))",
            "∀x∀y∀z((C(x) ∧ S(x, y) ∧ S(x, z)) → y = z)",
            "∀x(C(x) → ¬∃y(C(y) ∧ S(x, y)))",
            "¬A(dieu) ∧ ¬C(dieu)",
          ],
          legende: "Choisis une formule : la première dit que tout accident subsiste dans un atome ; la deuxième que tout atome porte au moins un accident (c'est la prémisse de la preuve de l'origine du monde par les accidents) ; la troisième que les accidents sont mono-localisés, et elle est fausse ici à cause de l'adhésion t12 ; la quatrième que nul accident ne subsiste sur un accident ; la dernière que Dieu n'est ni un atome ni un accident.",
        },
        { b: "h", t: "Les ashʿarites : pas de véritable unité" },
        {
          b: "p",
          t: "Les ashʿarites (de l'école d'Abū l-Ḥasan al-Ashʿarī, vers 874-936) refusent explicitement d'accorder une véritable unité ontologique, même aux touts organiques comme les êtres humains : il n'y a que des atomes et des accidents (Ayman Shihadeh, « Classical Ashʿarī Anthropology », *The Muslim World*, 102, 2012). La même conclusion se trouve chez Abū l-Ḥusayn al-Baṣrī (mort en 1044) et chez Ibn al-Malāḥimī (mort en 1141), son héritier de l'école baṣrienne, si l'on tient ce dernier pour un interprète fidèle. Pour eux, les touts, même organiques, ne sont unitaires que dans un sens extrinsèque, ou métaphorique. Ils paraissent unitaires pour trois raisons :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "ils sont difficiles à décomposer (on ne sépare pas facilement un corps vivant en ses atomes) ;",
            "ils ont des pouvoirs causaux que les parties isolées n'exhibent pas (un organisme vit et pense, les atomes isolés non) ;",
            "ils sont les référents de noms qui ne s'appliquent pas aux parties isolées (« homme » ne se dit pas de chacun de ses atomes).",
          ],
        },
        {
          b: "p",
          t: "Aucune de ces trois raisons ne suppose une entité supplémentaire : l'unité du tout est une propriété de notre manière de grouper et de nommer, non une propriété de la chose. On retrouve la position réductionniste étudiée dans « Composition, coïncidence, et Rāzī », vue ici du côté de ses motifs.",
        },
        {
          b: "histoire",
          titre: "Ibn al-Malāḥimī, source immédiate de Rāzī",
          t: "Rukn al-Dīn Ibn al-Malāḥimī (mort en 1141) est l'auteur de la *Tuḥfat al-mutakallimīn fī l-radd ʿalā l-falāsifa* (« Le présent des théologiens, ou la réfutation des philosophes »). Il y présente le réductionnisme comme la position commune des théologiens, qu'il oppose au non-réductionnisme des falāsifa. Rāzī le connaît bien et le cite par son nom dans l'*Arbaʿīn fī uṣūl al-dīn* (I, 320-321). Un texte moderne le dit « disciple d'Abū l-Ḥusayn al-Baṣrī » : il vient plutôt un siècle après lui (mort en 1044 contre 1141), et il est de son école baṣrienne, non son élève direct.",
        },
        { b: "h", t: "Les Bahshamites : des composés substantiels ?" },
        {
          b: "p",
          t: "Les Bahshamites, école muʿtazilite des disciples d'Abū Hāshim al-Jubbāʾī (mort en 933), forment un cas plus complexe. Selon l'interprétation de Fedor Benevich (« Personal identity in kalām », *Documenti e Studi sulla Tradizione Filosofica Medievale*, 24, 2023), leur anthropologie est **non réductionniste** : les humains y sont des « composés substantiels » qui *surviennent* sur leurs parties matérielles lorsque celles-ci sont combinées. Il faudrait alors une catégorie ontologique propre pour rendre compte de l'unité de ces composés. On a proposé celle des **aḥwāl** (singulier *ḥāl*, « état », voir la section « L'accident et le débat d'al-Ījī » de « Substance, accident, matière et forme ») : un tout serait unitaire parce que ses parties ont un unique *ḥāl*.",
        },
        {
          b: "piege",
          titre: "Ne présume pas que tout le kalām est réductionniste",
          t: "Ibn al-Malāḥimī donne le réductionnisme pour la position standard des mutakallimūn, et Rāzī l'adopte, mais les Bahshamites ne s'y rangent peut-être pas (Benevich). L'opposition « kalām réductionniste, falsafa non réductionniste » est une simplification utile pour lire Rāzī, non un fait historique de portée générale. Les aḥwāl, de plus, sont une proposition d'interprétation : on ne dit pas que les Bahshamites en faisaient cet usage.",
        },
        {
          b: "retenir",
          t: [
            "Le kalām n'admet que des atomes, des accidents et Dieu ; ses accidents (qualités sensibles, vie, akwān, taʾlīf) forment une catégorie plus étroite que celle d'Aristote.",
            "Les ashʿarites, Abū l-Ḥusayn et Ibn al-Malāḥimī refusent aux touts toute unité intrinsèque : ils ne le sont que par difficulté de décomposition, pouvoirs causaux, noms.",
            "Les Bahshamites ont une anthropologie peut-être non réductionniste (composés substantiels) ; la catégorie des aḥwāl pourrait en rendre compte.",
            "La source immédiate de Rāzī est la *Tuḥfa* d'Ibn al-Malāḥimī (mort en 1141), de l'école d'Abū l-Ḥusayn, non son disciple direct.",
          ],
        },
      ],
    },
    /* ───────────────────────── 9. Unité, unicité, holisme ───────────────────────── */
    {
      id: "unite",
      titre: "Unité, unicité, holisme",
      blocs: [
        {
          b: "p",
          t: "Tout ce qui précède suppose qu'on sache ce que veut dire « un ». Un homme est un ; une armée est une ; la nature est une ; Dieu est un. Ces quatre « un » ne disent pas la même chose. Aristote note que l'un se dit en plusieurs sens (*Métaphysique*, Δ 6) : un par continuité (une corde), par tout (une maison), par nombre (cet individu), par espèce, par genre. La scolastique en fait un *transcendantal* : l'un est coextensif à l'être, tout ce qui est est un (Thomas d'Aquin, *Questions disputées sur la vérité*, q. 1, a. 1).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Unité numérique", t: "Le fait d'être un exemplaire, et non deux : cet homme, ce cheval. C'est l'unité qu'on compte. Elle est niée par la pluralité d'individus de même espèce." },
            { titre: "Unité de composition (d'un tout)", t: "Le fait d'être un tout composé qui tient ensemble : une armée, un organisme. Elle suppose des parties et un principe de cohésion (la forme, la structure, l'inhérence selon Rāzī). On l'oppose à l'agrégat." },
            { titre: "Unicité", t: "Le fait d'être le seul de son genre, ce qui ne peut avoir de pareil. Le soleil est un exemplaire, il n'est pas pour autant unique de principe (on conçoit d'autres soleils) ; l'unicité n'est pas l'unité numérique." },
            { titre: "Simplicité", t: "Le fait de n'avoir aucune partie : pas de matière et forme, pas de genre et différence. Thomas d'Aquin la prête à Dieu (*Somme de théologie*, I, q. 3) ; Avicenne en fait une conséquence de la nécessité d'être par soi (voir « L'unicité du Nécessaire par soi »)." },
          ],
        },
        {
          b: "rem",
          titre: "Ce que dit la théologie islamique",
          t: "Le **tawḥīd** (affirmation de l'unité divine : sourate 112) se dit traditionnellement de trois façons : unicité de l'essence (pas de partie ni de pareil), des attributs (rien ne ressemble aux attributs divins), des actes (nul autre ne crée). Les quatre sens ci-dessus aident à les distinguer : l'unité numérique (pas deux dieux), l'unicité (pas de pareil), la simplicité (pas de composition), l'unité des actes. Les arguments d'unicité sont étudiés dans « L'unicité du Nécessaire par soi » (chapitre « Nécessaire, possible, cause et Dieu comme Être nécessaire ») ; on ne les répète pas. Les ashʿarites admettent des attributs distincts de l'essence sans les tenir pour des parties ; les philosophes, au contraire, y voient une composition : c'est la querelle des attributs.",
        },
        { b: "h", t: "Le multiple suppose-t-il l'Un ? Une thèse d'auteur" },
        {
          b: "p",
          t: "Le lexique *Pour une métascience* défend une thèse de type néoplatonicien, formulée avec les mots *holisme*, *holicité*, *plérôme* et *in extenso*. Reconstruction :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le monde est fait d'individuations discrètes, bornées, séparées de leur altérité.",
            "Un ensemble de discontinuités ne devient un tout unifié que si une continuité complémentaire existe.",
            "Cette continuité est « l'Un » : existence absolue, infinie, immanente et invariante.",
            "Donc la pluralité suppose l'unité.",
          ],
        },
        {
          b: "p",
          t: "L'auteur distingue **l'unité du tout** (qu'il appelle *holicité*) de la **totalité du multiple** (la collection de toutes les parties). Pour la méréologie, cette distinction est celle de l'objet qui a de l'unité et de la fusion de ses parties, qui n'en a pas d'autre que d'être leur fusion (voir « Sommes et fusions »). *Holisme* est le mot qu'a forgé Jan Smuts (*Holism and Evolution*, 1926) pour la tendance de la nature à former des touts ; il ne faut pas le confondre avec l'holisme des relations (Hegel, Bradley, voir « Composition, coïncidence, et Rāzī ») ni avec celui de la confirmation en philosophie des sciences (Duhem et Quine).",
        },
        {
          b: "p",
          t: "L'auteur illustre sa thèse par une arithmétique : l'égalité $x + 0 = x$ montre que zéro est le seul élément invariant du fini, et il postule un élément infini « ∞ » tel que ± x = ∞ pour tout x borné. Trois corrections sont nécessaires. (a) En arithmétique des cardinaux, κ + n = κ pour κ infini, mais il n'y a pas un seul infini : il y a ℵ₀, ℵ₁, et ainsi de suite, et aucun élément absorbant unique. (b) ∞ − ∞ est indéterminé. (c) *In extenso* est une expression latine qui signifie « en entier, en toutes lettres », non « ensemblement holistique ». Ces corrections portent sur l'illustration, non sur la thèse.",
        },
        {
          b: "piege",
          titre: "Un argument d'unité n'est pas une preuve",
          t: "L'inférence de (2) à (3) est celle des néoplatoniciens : pour qu'il y ait des choses multiples, il faut un principe unificateur qui n'est lui-même ni multiple ni une chose parmi d'autres (Plotin, *Ennéades*, VI, 9). Mais rien n'oblige à tenir la continuité complémentaire pour un être existant infini, absolu : elle peut être une forme de relation entre les individus (ressemblance, causalité, espace-temps). L'argument établit au plus que la pluralité demande une explication, non que cette explication soit « l'Un ». On peut le comparer au raisonnement du multiple et de l'Un dans le *Parménide* de Platon, et à la preuve de l'unicité divine par l'empêchement mutuel (*tamānuʿ*) du kalām (voir « L'unicité du Nécessaire par soi »).",
        },
        { b: "h", t: "L'union dans l'altérité" },
        {
          b: "p",
          t: "Le même lexique soutient que « sans altérité, il n'y a rien de distingué ; sans le même dans l'autre, il n'y a pas d'union ». Reconstruction : (1) sans altérité, rien ne se distingue d'autre chose ; (2) sans le *même dans l'autre*, aucune union n'est possible par-delà la totalité ; (3) donc sans altérité ni identité partagée, il n'y a pas d'unité finale qui réalise le tout. C'est une relecture de la dialectique du même et de l'autre : Platon (*Sophiste*, 254d-255e) range le Même et l'Autre parmi les « genres les plus grands » avec l'être, le mouvement et le repos, et Hegel (*Science de la logique*, doctrine de l'essence) fait de l'identité et de la différence les deux moments d'une pensée de la contradiction. La thèse est conciliante pour les uns, vague pour les autres : elle dit que l'unité vraie n'abolit pas la différence.",
        },
        { b: "h", t: "Les universaux comme interface : monisme, non-dualisme, unicité du Créateur" },
        {
          b: "p",
          t: "Le même auteur propose que les **universaux** soient l'**interface** entre l'existence aséitique (indépendante de toute altérité) et l'expérience abaléitique (relationnelle). L'unicité du tout serait identifiée dans chaque individuation, sans être pour autant la non-séparativité de la doctrine moniste. On fixe trois doctrines à ne pas confondre :",
        },
        {
          b: "cartes",
          items: [
            { titre: "Monisme", t: "Tout est un : il n'y a qu'une réalité, dont les choses sont des aspects. Parménide, Spinoza (une seule substance, Dieu ou la nature) en offrent des versions." },
            { titre: "Non-dualisme (advaita)", t: "Doctrine du védānta, systématisée par Śaṅkara (VIIIe siècle) : la réalité ultime (*brahman*) n'est pas double, et le moi (*ātman*) ne lui est pas autre. Le monde est tenu pour apparence (*māyā*)." },
            { titre: "Unicité du Créateur", t: "Dieu est seul à exister par soi et à créer ; le monde existe, mais par Lui, et reste autre que Lui. La théologie islamique maintient la distinction du créateur et de la créature (*tanzīh*) : voir « Immanence et transcendance » dans « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
          ],
        },
        { b: "h", t: "Dyade et dualisme" },
        {
          b: "p",
          t: "La thèse **dyadique** soutient que certains aspects sont complémentairement inséparables : fini et infini, relatif et absolu, bien et mal. Si l'un des termes d'une dyade nécessaire existe, l'autre existe aussi. Le lexique d'Alphonse distingue, parmi les « deux aléthiques », le nécessaire (les aspects non alternatifs) et le possible (les aspects alternatifs, dont un seul est actualisé par *deixis*). La **dyade** est un thème ancien : chez les pythagoriciens, la dyade est le principe de la pluralité ; chez Platon, d'après Aristote (*Métaphysique*, A 6, 987b), le Grand et le Petit (la « dyade indéfinie ») s'opposent à l'Un comme principes des Formes et des nombres.",
        },
        {
          b: "p",
          t: "Voici l'argument à reconstruire : le relatif existe ; un relatif suppose un absolu ; donc l'absolu existe. Il est valide ; sa faiblesse est la deuxième prémisse.",
        },
        {
          b: "argument",
          premisses: ["∃xR(x)", "∀x(R(x) → ∃y(B(y) ∧ P(x, y)))"],
          conclusion: "∃yB(y)",
          legende: "L'argument du relatif et de l'absolu. $R(x)$ : x est relatif ; $B(y)$ : y est absolu ; $P(x, y)$ : x suppose y. La forme est valide ; tout dépend de la seconde prémisse. Un relatif peut supposer un autre relatif (un père suppose un fils) sans qu'il y ait un absolu : on peut alors penser à un renvoi à l'infini ou à un cercle.",
        },
        {
          b: "piege",
          titre: "Opposés relatifs, opposés contraires",
          t: "Il faut distinguer deux sortes d'opposés (Aristote, *Catégories*, 10). Les **opposés relatifs** ou corrélatifs (père et fils, double et moitié) se supposent mutuellement : l'un n'existe pas sans l'autre. Les **contraires** (blanc et noir, bien et mal) s'excluent dans un même sujet, et l'un peut exister sans que l'autre existe. La thèse dyadique vaut pour les premiers, non pour les seconds ; et « relatif » et « absolu » sont-ils corrélatifs au sens où père et fils le sont ? C'est tout le débat. Comparer avec la preuve de l'existence de Dieu par la contingence, qui part du possible et du nécessaire (voir « Nécessaire, possible, cause et Dieu comme Être nécessaire »).",
        },
        { b: "h", t: "Le processus et le continu : Whitehead, Peirce, Leibniz, Proclus" },
        {
          b: "p",
          t: "Trois pensées du processus viennent s'ajouter, parce que leurs vocabulaires reviennent dans les lexiques. L'objet de la section est de les situer sans les confondre avec la méréologie.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Whitehead : concrescence, préhension, nexus", t: "Alfred North Whitehead (1861-1947), dans *Process and Reality* (1929), propose une métaphysique du processus : la réalité est faite d'**occasions actuelles** (*actual occasions*) qui se constituent par **concrescence** (de *concrescere*, « croître ensemble »), c'est-à-dire par le devenir d'un seul à partir de plusieurs : les « préhensions » (les saisies) que cette occasion fait des autres s'unifient en elle. Il le résume : le multiple devient un, et se trouve augmenté d'un (partie I, chap. 2). Un **nexus** est un ensemble d'occasions actuelles liées entre elles." },
            { titre: "Whitehead : cogrédience, ingrédience, bifurcation", t: "Dans *The Concept of Nature* (1920) et *The Principle of Relativity* (1922), Whitehead nomme **cogrédience** la manière dont des choses sont ensemble dans un même événement de repère, et **ingrédience** ce par quoi un « objet » (une couleur, une forme) entre dans le caractère d'un événement. Il critique la « bifurcation de la nature » : la division entre une nature *perçue*, faite de qualités, et une nature *causale*, faite de matière et de mouvement, que la science moderne a creusée. Alphonse y lit l'objet (extensif, cogrédience) et le sujet (intensif, ingrédience) ; c'est une lecture de lexicographe, non la lettre de Whitehead." },
            { titre: "Peirce : le synéchisme", t: "Charles S. Peirce (1839-1914) appelle **synéchisme** (*synechism*) la doctrine selon laquelle la continuité est le principe de l'univers, thèse qu'il expose notamment dans « The Law of Mind » (*The Monist*, 1892 ; *Collected Papers*, vol. 6, « Scientific Metaphysics »). Elle accompagne son pragmatisme et son tychisme (le hasard réel). Le lexique d'Alphonse y rattache l'idée d'une continuité sous-jacente aux discontinuités d'être, ce qui est proche de la thèse précédente ; voir « Lexique de la nature, du continu et de l'infini » (domaine « Philosophie de la nature »)." },
            { titre: "Proclus : monè, proodos, epistrophè", t: "Proclus (Ve siècle, *Éléments de théologie*, proposition 35) décrit tout effet par une triade : il *demeure* (*monē*) dans sa cause, *procède* (*proodos*) et *retourne* (*epistrophē*). Un terme rare du lexique, **monimon** (élément stable et solitaire), évoque *monē*. Le lexique y lit une monade, unité finie dans la multiplicité, qui tend à rejoindre l'unifié (**symphyse** : fusion)." },
          ],
        },
        {
          b: "piege",
          titre: "La monade de Leibniz n'est pas celle du lexique",
          t: "Leibniz appelle monade une substance simple, sans parties et « sans fenêtres » (*Monadologie*, 1714) : chaque monade exprime l'univers de son point de vue. C'est autre chose que la monade-« monimon » du lexique, qui tend à rejoindre l'unifié par fusion. Ne confonds pas les deux (voir « Substance et hypostase » et le chapitre « Leibniz : perception, conscience et petites perceptions » du domaine « Philosophie de l'esprit »). Whitehead est aussi, avec Russell, l'auteur des *Principia Mathematica* (1910-1913) : sur ce versant, voir le chapitre « Au-delà des propositions » de la logique « Logique des prédicats ».",
        },
        {
          b: "retenir",
          t: [
            "Quatre sens d'« un » : unité numérique, unité de composition, unicité, simplicité. Le tawḥīd les engage de façon différente.",
            "L'argument « la pluralité suppose l'Un » est de type néoplatonicien : il explique mais ne prouve pas ; les corrections d'arithmétique (κ + n = κ, ∞ − ∞) s'appliquent à l'illustration, non à la thèse.",
            "À ne pas confondre : monisme (tout est un), non-dualisme (advaita), unicité du Créateur (tawḥīd).",
            "La dyade : l'argument du relatif à l'absolu est valide, mais sa seconde prémisse est faible (père et fils s'appellent mutuellement, sans absolu).",
            "Whitehead : concrescence, préhension, nexus ; Peirce : synéchisme ; Proclus : monè, proodos, epistrophè.",
          ],
        },
      ],
    },
  ],
  exercices: [
    /* ───────── niveau 1 ───────── */
    {
      id: "e1", niveau: 1, notions: ["identite"], type: "qcm",
      question: "Dans la phrase « l'étoile du soir est l'étoile du matin », de quelle sorte d'identité s'agit-il ?",
      options: rot([
        o("Numérique : une seule planète, deux désignations", "Vénus est désignée de deux façons ; il n'y a qu'un objet, et c'est l'identité au sens strict.", true),
        o("Qualitative : deux astres qui se ressemblent exactement", "Il n'y a pas deux astres. La ressemblance parfaite suppose deux choses distinctes."),
        o("Spécifique : deux astres de même espèce", "L'identité spécifique, elle aussi, suppose deux individus (deux hommes, deux chevaux)."),
        o("Diachronique : le même astre à des moments différents", "La phrase n'oppose pas deux moments d'une chose qui change, mais deux manières de la désigner."),
      ], 0),
    },
    {
      id: "e2", niveau: 1, notions: ["identite"], type: "vraifaux",
      affirmation: "Selon les *Topiques* d'Aristote (I, 7), Socrate et Callias sont le même homme « en nombre ».",
      juste: false,
      pourquoi: "Ils sont le même en espèce : deux hommes. Le même en nombre suppose une seule chose sous plusieurs noms (« vêtement » et « manteau »).",
    },
    {
      id: "e3", niveau: 1, notions: ["individuation"], type: "qcm",
      question: "Quel principe d'individuation Thomas d'Aquin retient-il ?",
      options: rot([
        o("La matière signée par la quantité", "La matière, mais non la matière première seule, qui est pure puissance : la matière sous des dimensions déterminées.", true),
        o("L'haeccéité, entité positive ajoutée à la nature", "C'est la thèse de Duns Scot, qui refuse l'individuation par la matière."),
        o("L'individualité primitive (taʿayyun), qui ne s'explique pas", "C'est la voie que Rāzī esquisse, après avoir montré qu'aucun facteur ne peut individuer sans être lui-même individué."),
        o("L'identité des indiscernables", "C'est un principe de Leibniz sur ce qui distingue deux choses, non la réponse thomiste à la question de l'individuation."),
      ], 1),
    },
    {
      id: "e4", niveau: 1, notions: ["haeccite"], type: "qcm",
      question: "À quel auteur le mot « haeccéité » est-il attaché ?",
      options: rot([
        o("Duns Scot (XIIIe-XIVe siècle)", "L'haeccéité est, pour lui, la différence individuelle ultime, positive, qui contracte la nature commune à cet individu.", true),
        o("Leibniz", "Leibniz soutient l'identité des indiscernables, ce qui est la position inverse de l'haeccéité."),
        o("Thomas d'Aquin", "Il individue par la matière signée de quantité."),
        o("Ockham", "Il tient tout ce qui existe pour singulier par soi, sans principe supplémentaire."),
      ], 2),
    },
    {
      id: "e5", niveau: 1, notions: ["universaux"], type: "qcm",
      question: "Quelle est la première des trois questions que Porphyre pose dans l'*Isagogè* sans y répondre ?",
      options: rot([
        o("Les genres et les espèces existent-ils en eux-mêmes, ou seulement dans de simples pensées ?", "C'est la question de départ de la querelle des universaux ; viennent ensuite : corporels ou incorporels ? séparés ou dans les choses sensibles ?", true),
        o("L'âme est-elle immortelle ?", "Ce n'est pas l'objet de l'*Isagogè*, introduction aux catégories d'Aristote."),
        o("Dieu existe-t-il ?", "La question de Dieu ne figure pas dans ce texte de logique."),
        o("Le temps existe-t-il ?", "Cette question est discutée ailleurs (Aristote, *Physique*, IV ; Rāzī, *Maṭālib*)."),
      ], 3),
    },
    {
      id: "e6", niveau: 1, notions: ["essentialisme"], type: "vraifaux",
      affirmation: "Le cheval et l'âne appartiennent à la même espèce biologique, puisqu'on peut les croiser.",
      juste: false,
      pourquoi: "Leur descendance (le mulet, le bardot) est le plus souvent stérile : ils ne forment pas une population interféconde. Au sens biologique de Mayr (1942), ce sont deux espèces.",
    },
    {
      id: "e7", niveau: 1, notions: ["abstraction"], type: "qcm",
      question: "Lequel de ces gestes est une *abstraction*, et non une séparation ?",
      options: rot([
        o("Considérer la circonférence d'un cercle sans considérer son aire", "On isole en pensée ce qui n'existe pas à part : la circonférence n'a pas de réalité sans l'aire.", true),
        o("Scier un pied de la table", "C'est une séparation réelle : le pied peut exister à part."),
        o("Retirer un tiroir d'un meuble", "Le tiroir est une pièce détachable : séparation réelle."),
        o("Verser l'eau d'un verre dans un autre", "L'eau peut exister dans l'un ou dans l'autre : séparation réelle."),
      ], 0),
    },
    {
      id: "e8", niveau: 1, notions: ["parties-touts"], type: "qcm",
      question: "Dans le classement scolastique des parties, la faculté nutritive de l'âme est une partie...",
      options: rot([
        o("potentielle", "Les puissances ou vertus d'un tout sont ses parties potentielles : ce sont des capacités, non des morceaux.", true),
        o("intégrante", "Les parties intégrantes sont des morceaux assemblés (la main dans le corps)."),
        o("subjective", "Les parties subjectives sont les espèces sous un genre."),
        o("essentielle", "Les parties essentielles sont la matière et la forme (ou le genre et la différence)."),
      ], 1),
    },
    {
      id: "e9", niveau: 1, notions: ["inherence"], type: "vraifaux",
      affirmation: "Pour Aristote (*Catégories*, 2), ce qui est dans un sujet en est une partie.",
      juste: false,
      pourquoi: "Aristote définit l'être-dans-un-sujet par le fait de se trouver dans quelque chose *non comme une partie*, sans pouvoir exister à part de ce dans quoi il est.",
    },
    {
      id: "e10", niveau: 1, notions: ["kalam"], type: "qcm",
      question: "Quelles sont les trois sortes d'êtres que l'ontologie minimale du kalām admet ?",
      options: rot([
        o("Les atomes, les accidents et Dieu", "Les corps sont composés d'atomes ; les accidents sont les qualités, la vie, les akwān, le taʾlīf ; Dieu est le troisième.", true),
        o("La matière, la forme et le composé", "C'est l'ontologie hylémorphique de la falsafa."),
        o("La substance, l'accident et la relation", "C'est un fragment des catégories d'Aristote, non l'ontologie atomiste du kalām."),
        o("Le nécessaire, le possible et l'impossible", "Ce sont les trois statuts modaux de l'être, non des sortes d'êtres."),
      ], 2),
    },
    /* ───────── niveau 2 ───────── */
    {
      id: "e11", niveau: 2, notions: ["identite"], type: "qcm",
      question: "Pour Ricœur, tenir sa parole malgré le changement de ses désirs relève de...",
      options: rot([
        o("l'ipséité (ipse) : le maintien de soi", "L'ipséité est l'identité comme fidélité à soi, dont la promesse tenue est l'exemple.", true),
        o("la mêmeté (idem) : la permanence du caractère", "La mêmeté est la permanence : caractère, ressemblance, continuité ininterrompue."),
        o("l'identité spécifique : être de la même espèce", "Il s'agit de l'identité d'une personne, non de son espèce."),
        o("l'identité qualitative : ressembler à un autre", "La promesse tenue ne dit pas une ressemblance."),
      ], 3),
    },
    {
      id: "e12", niveau: 2, notions: ["identite"], type: "vraifaux",
      affirmation: "Wiggins, comme Geach, soutient qu'il n'y a pas d'identité absolue : l'identité est toujours relative à un sortal.",
      juste: false,
      pourquoi: "Geach défend l'identité relative ; Wiggins la refuse et défend l'identité absolue. Chez lui, ce qui dépend du sortal, ce sont les critères de persistance, non l'identité elle-même.",
    },
    {
      id: "e13", niveau: 2, notions: ["indiscernables", "haeccite"], type: "vraifaux",
      affirmation: "L'haeccéisme moderne (Adams, Kaplan) est le contraire du principe leibnizien d'identité des indiscernables.",
      juste: true,
      pourquoi: "Leibniz dit que deux choses sans aucune différence interne ne sont pas deux ; l'haeccéisme admet que des choses indiscernables par leurs qualités soient pourtant distinctes, par leur ceité primitive.",
    },
    {
      id: "e14", niveau: 2, notions: ["individuation"], type: "qcm",
      question: "Quelle objection vise l'individuation par la localisation spatio-temporelle (Locke) ?",
      options: rot([
        o("Le lieu et le temps sont eux-mêmes des individus qu'il faut individuer", "On demande alors quel principe distingue ce lieu-ci de ce lieu-là ; Rāzī remarque le même problème pour la matière et pour les accidents.", true),
        o("Deux choses de même nature ne peuvent pas être en des lieux différents", "C'est le contraire : la thèse suppose précisément que des choses de même nature occupent des lieux différents."),
        o("Elle ne s'applique qu'aux anges", "Elle vise surtout les êtres matériels, qui sont dans l'espace."),
        o("Elle confond la quiddité avec l'essence", "La confusion de la quiddité et de l'individuation est une erreur d'un lexique, non l'objection faite à Locke."),
      ], 0),
    },
    {
      id: "e15", niveau: 2, notions: ["haeccite", "individuation"], type: "qcm",
      question: "Quels termes arabes Rāzī emploie-t-il pour la spécification et la particularité individuelle d'une chose ?",
      options: rot([
        o("Taʿayyun et tashakhkhuṣ", "Le taʿayyun est le fait d'être telle chose précise ; le tashakhkhuṣ, ce par quoi un existant est un individu.", true),
        o("Ḥudūth et qidam", "Ce sont l'origination et l'ancienneté du monde."),
        o("Ḥadd et rasm", "Ce sont la définition par l'essence et la description, en logique."),
        o("Wājib et mumkin", "Ce sont le nécessaire et le possible."),
      ], 1),
    },
    {
      id: "e16", niveau: 2, notions: ["concomitants"], type: "qcm",
      question: "Dans l'argument d'Avicenne sur les deux étendues, quelles sont les trois sortes d'attributs qui pourraient distinguer deux choses ?",
      options: rot([
        o("Quidditatifs, concomitants (lawāzim) et accidents", "Si deux étendues partagent ces trois sortes d'attributs, rien ne les distingue, et elles sont donc une seule.", true),
        o("Substantiels, formels et matériels", "Ce sont des sortes de parties, non des sortes d'attributs."),
        o("Nécessaires, possibles et impossibles", "Ce sont des statuts modaux."),
        o("Genre, espèce et différence", "Ce sont des prédicables, qui entrent dans la définition."),
      ], 2),
    },
    {
      id: "e17", niveau: 2, notions: ["universaux"], type: "qcm",
      question: "Pour Avicenne, la nature « cheval », considérée en elle-même, est...",
      options: rot([
        o("ni universelle ni particulière", "« La chevalité n'est que chevalité » : universelle dans l'esprit, particulière dans les choses.", true),
        o("universelle, parce qu'elle se dit de plusieurs", "L'universalité est un mode qu'elle prend dans l'intellect, non ce qu'elle est en elle-même."),
        o("particulière, parce qu'elle est toujours dans un individu", "Dans les choses elle est particulière ; en elle-même, elle n'est rien de tel."),
        o("une Forme séparée des choses", "C'est la thèse platonicienne, non celle d'Avicenne."),
      ], 3),
    },
    {
      id: "e18", niveau: 2, notions: ["essentialisme"], type: "qcm",
      question: "Que désigne l'« essentialisme » que Popper rejette, dans le lexique d'épistémologie cité ?",
      options: rot([
        o("La thèse que la science atteint l'essence des choses, qu'exprimerait le mot qui les désigne", "Popper lui oppose le réalisme critique : on teste des énoncés, on ne possède jamais l'essence.", true),
        o("La thèse que seuls les individus existent", "C'est le nominalisme."),
        o("La thèse que Dieu est l'essence de toute chose", "Ce n'est pas l'enjeu du texte."),
        o("La thèse que l'identité est relative à un sortal", "C'est la thèse de Geach."),
      ], 0),
    },
    {
      id: "e19", niveau: 2, notions: ["abstraction"], type: "qcm",
      question: "Pour Descartes (*Principes*, I, 61), quelle distinction y a-t-il entre une substance et l'un de ses modes, comme la cire et la figure d'un morceau de cire ?",
      options: rot([
        o("Une distinction modale", "Le mode ne peut exister sans la substance, mais la substance existe sans tel mode.", true),
        o("Une distinction réelle", "La distinction réelle est celle de deux substances, dont chacune peut exister sans l'autre."),
        o("Une distinction de raison", "Elle sépare des aspects d'une même chose que seul l'esprit distingue, comme une substance et sa durée."),
        o("Une distinction formelle", "C'est la distinction de Duns Scot, entre une nature commune et son haeccéité, par exemple."),
      ], 1),
    },
    {
      id: "e20", niveau: 2, notions: ["parties-touts"], type: "vraifaux",
      affirmation: "Dans la typologie de Rāzī, la phrase « cette chose noire est un cheval » a la structure attribut-entité.",
      juste: true,
      pourquoi: "Le sujet (« cette chose noire ») désigne un attribut, le prédicat (« cheval ») l'entité qui le porte. « Ce cheval est noir » est entité-attribut.",
    },
    /* ───────── niveau 3 ───────── */
    {
      id: "e21", niveau: 3, notions: ["concomitants", "indiscernables"], type: "nombre",
      question: "Combien de contre-exemples Rāzī oppose-t-il au principe « même essence, mêmes concomitants » dans sa deuxième réponse à Avicenne ?",
      reponse: 6,
      pourquoi: "Six : Dieu et un contingent, corps célestes et sublunaires, âmes humaines, deux têtes, un genre divisé en espèces par des différences concomitantes, un corps et ses accidents.",
    },
    {
      id: "e22", niveau: 3, notions: ["formelles"], type: "qcm",
      question: "Dans la définition « l'homme est un animal rationnel », à quoi correspond la différence « rationnel » chez Avicenne ?",
      options: rot([
        o("À la partie formelle distinctive : l'âme rationnelle", "À la structure genre-différence correspond la structure matière-forme de la chose : la différence est la forme, qui distingue.", true),
        o("À la partie matérielle non distinctive : le corps animal", "C'est ce qui correspond au genre « animal »."),
        o("À un accident de l'homme", "La différence appartient à l'essence : ce n'est pas un accident."),
        o("À l'existence de l'homme", "Il n'est pas question d'existence dans la correspondance définition-chose."),
      ], 2),
    },
    {
      id: "e23", niveau: 3, notions: ["inherence"], type: "qcm",
      question: "Qui reproche à Rāzī, dans son commentaire du *Mulakhkhaṣ*, une analogie injustifiée entre inhérence et occupation de l'espace ?",
      options: rot([
        o("Najm al-Dīn al-Kātibī (mort en 1277)", "Dans son *Munaṣṣaṣ fī sharḥ al-Mulakhkhaṣ*, il déplore que l'analogie ne soit pas fondée.", true),
        o("Ibn Fūrak (mort en 1015)", "Il attribue à al-Ashʿarī la règle contre les accidents multi-localisés ; il ne critique pas Rāzī, venu après lui."),
        o("Abū l-Ḥusayn al-Baṣrī (mort en 1044)", "Il est antérieur à Rāzī d'un siècle et demi : il ne peut pas le critiquer."),
        o("Ibn al-Malāḥimī (mort en 1141)", "Il est antérieur à Rāzī : sa *Tuḥfa* est une source de Rāzī, non un commentaire de lui."),
      ], 3),
    },
    {
      id: "e24", niveau: 3, notions: ["indiscernables", "concomitants"], type: "validite",
      consigne: "D(x, y) : x et y sont discernables ; Q, C, A : x et y ont la même quiddité, les mêmes concomitants, les mêmes accidents ; E(x) : x est une étendue. L'argument d'Avicenne sur le lieu et le corps est-il valide ?",
      premisses: [
        "∀x∀y(¬D(x, y) → x = y)",
        "∀x∀y((Q(x, y) ∧ C(x, y) ∧ A(x, y)) → ¬D(x, y))",
        "∀x∀y((E(x) ∧ E(y)) → Q(x, y))",
        "∀x∀y(Q(x, y) → C(x, y))",
        "E(lieu)",
        "E(corps)",
        "A(lieu, corps)",
      ],
      conclusion: "lieu = corps",
    },
    {
      id: "e25", niveau: 3, notions: ["indiscernables", "concomitants"], type: "validite",
      consigne: "Mêmes symboles. On supprime la prémisse « qui a même quiddité a mêmes concomitants » (c'est ce que fait la deuxième réponse de Rāzī). La conclusion « lieu = corps » suit-elle encore ?",
      premisses: [
        "∀x∀y(¬D(x, y) → x = y)",
        "∀x∀y((Q(x, y) ∧ C(x, y) ∧ A(x, y)) → ¬D(x, y))",
        "∀x∀y((E(x) ∧ E(y)) → Q(x, y))",
        "E(lieu)",
        "E(corps)",
        "A(lieu, corps)",
      ],
      conclusion: "lieu = corps",
    },
    {
      id: "e26", niveau: 3, notions: ["universaux"], type: "qcm",
      question: "Quel argument dirigé contre les Formes de Platon fait naître une régression à l'infini ?",
      options: rot([
        o("Le troisième homme", "Si la Forme de l'homme est un homme, il faut une seconde Forme dont participent Socrate et la première, puis une troisième, sans fin (*Parménide*, 132a-b ; *Métaphysique*, A 9).", true),
        o("L'argument d'Antisthène sur la chevalité", "Il oppose ce qu'on voit à ce qu'on ne voit pas ; il ne produit aucune régression."),
        o("Le rasoir d'Ockham", "C'est une règle de parcimonie, non un argument qui engendre une régression."),
        o("L'expérience de pensée de Black", "Elle vise l'identité des indiscernables, non les Formes."),
      ], 0),
    },
    {
      id: "e27", niveau: 3, notions: ["kalam"], type: "qcm",
      question: "Pourquoi dit-on qu'Ibn al-Malāḥimī n'est pas un disciple direct d'Abū l-Ḥusayn al-Baṣrī ?",
      options: rot([
        o("Il est mort en 1141, un siècle après lui (1044) : il appartient à son école baṣrienne", "La *Tuḥfa* d'Ibn al-Malāḥimī transmet l'héritage d'Abū l-Ḥusayn, mais non par un enseignement direct.", true),
        o("Il était ashʿarite et lui muʿtazilite", "Ibn al-Malāḥimī est lui aussi muʿtazilite, de l'école baṣrienne."),
        o("Il n'a jamais cité Abū l-Ḥusayn", "Au contraire, il rapporte ses doctrines, dont la règle contre les accidents multi-localisés."),
        o("Il est mort avant lui", "C'est l'inverse : Abū l-Ḥusayn est mort en 1044, Ibn al-Malāḥimī en 1141."),
      ], 1),
    },
    {
      id: "e28", niveau: 3, notions: ["parties-touts", "formelles"], type: "formaliser",
      phrase: "Toute partie formelle inhère dans quelque partie matérielle.",
      dictionnaire: { F: "x est une partie formelle", M: "x est une partie matérielle", I: "x inhère dans y" },
      attendue: "∀x(F(x) → ∃y(M(y) ∧ I(x, y)))",
    },
    {
      id: "e29", niveau: 3, notions: ["inherence"], type: "validite",
      l: "prop",
      consigne: "p : un accident peut inhérer à plusieurs sujets ; q : un corps peut être en plusieurs lieux. On admet que, si p, alors q (l'inhérence et l'occupation sont des marqueurs de multiplication), et que non-q. Conclut-on non-p ?",
      premisses: ["p → q", "¬q"],
      conclusion: "¬p",
    },
    /* ───────── niveau 4 ───────── */
    {
      id: "e30", niveau: 4, notions: ["abstraction"], type: "validite",
      consigne: "S(x, y) : on peut concevoir x sans concevoir y. Le test d'indépendance conceptuelle dit : si S(x, y), alors x ≠ y. Suppose qu'on trouve deux termes conceptuellement indépendants qui soient pourtant identiques (ici = enveloppement). Ces prémisses rendent-elles valide une conclusion contradictoire comme « il existe un x qui est P et n'est pas P » ?",
      premisses: ["∀x∀y(S(x, y) → x ≠ y)", "S(ici, enveloppement)", "ici = enveloppement"],
      conclusion: "∃x(P(x) ∧ ¬P(x))",
    },
    {
      id: "e31", niveau: 4, notions: ["indiscernables", "individuation"], type: "contremodele",
      consigne: "Construis une structure d'au moins deux éléments dans laquelle tous les éléments ont exactement les mêmes propriétés F et G, et dans laquelle F est vraie de quelque chose : deux choses distinctes, indiscernables par ces prédicats.",
      vraies: ["∃x∃y(x ≠ y)", "∃xF(x)", "∀x∀y((F(x) ↔ F(y)) ∧ (G(x) ↔ G(y)))"],
      fausses: [],
    },
    {
      id: "e32", niveau: 4, notions: ["forme-cause"], type: "validite",
      consigne: "I(x, y) : x inhère dans y ; K(x, y) : x est cause de y ; D(x, y) : x dépend de y ; f est la forme, m la matière. L'argument du cercle de Rāzī contre la causalité de la forme sur la matière est-il valide ?",
      premisses: [
        "∀x∀y(I(x, y) → D(x, y))",
        "∀x∀y(K(x, y) → D(y, x))",
        "∀x∀y(D(x, y) → ¬D(y, x))",
        "I(f, m)",
      ],
      conclusion: "¬K(f, m)",
    },
    {
      id: "e33", niveau: 4, notions: ["kalam", "inherence"], type: "modele",
      structure: ONTOLOGIE,
      formule: "∀x∀y∀z((C(x) ∧ S(x, y) ∧ S(x, z)) → y = z)",
    },
    {
      id: "e34", niveau: 4, notions: ["kalam"], type: "modele",
      structure: ONTOLOGIE,
      formule: "∀x(A(x) → ∃y(C(y) ∧ S(y, x)))",
    },
    {
      id: "e35", niveau: 4, notions: ["unite"], type: "validite",
      consigne: "R(x) : x est relatif ; B(y) : y est absolu ; P(x, y) : x suppose y. L'argument « le relatif existe ; tout relatif suppose un absolu ; donc l'absolu existe » est-il valide ?",
      premisses: ["∃xR(x)", "∀x(R(x) → ∃y(B(y) ∧ P(x, y)))"],
      conclusion: "∃yB(y)",
    },
    {
      id: "e36", niveau: 4, notions: ["formelles"], type: "qcm",
      question: "Que conclut Rāzī de la thèse avicennienne de la composition mentale (le rouge n'est composé de genre et de différence que dans l'esprit) ?",
      options: rot([
        o("Qu'il faut refuser que ces quiddités soient définissables, faute de parties hors de l'esprit", "Il ne cherche pas une composition réelle pour sauver la définition ; il en conclut que les quiddités sans parties extramentales ne se définissent pas.", true),
        o("Que le rouge est composé réellement d'un genre et d'une différence", "C'est ce qu'il ne dit pas : la composition ne serait que dans l'esprit."),
        o("Que la définition réelle devient plus informative", "Rāzī juge au contraire les définitions réelles peu informatives."),
        o("Que le rouge n'existe pas", "Il ne nie pas l'existence du rouge, seulement la définissabilité de sa quiddité."),
      ], 2),
    },
    /* ───────── niveau 5 ───────── */
    {
      id: "e37", niveau: 5, notions: ["unite"], type: "validite",
      consigne: "Mêmes symboles que précédemment. Cette fois, on admet seulement que tout relatif suppose *quelque chose* qui est lui-même relatif (un père suppose un fils, et inversement). La conclusion « il existe un absolu » suit-elle ?",
      premisses: ["∃xR(x)", "∀x(R(x) → ∃y(R(y) ∧ P(x, y)))"],
      conclusion: "∃yB(y)",
    },
    {
      id: "e38", niveau: 5, notions: ["individuation", "haeccite"], type: "qcm",
      question: "Pourquoi la régression des spécifications met-elle en doute l'identité des indiscernables ?",
      options: rot([
        o("Si l'individualité est primitive, deux choses peuvent partager tous leurs attributs tout en étant distinctes", "Aucun facteur ajouté ne peut individuer sans être individué à son tour : la spécification est primitive, et n'est donc pas un attribut qui différencie.", true),
        o("Parce qu'elle prouve que les étendues du lieu et du corps sont identiques", "Elle conclut à leur distinction, non à leur identité."),
        o("Parce qu'elle montre que la matière individue", "Elle montre au contraire que la matière elle-même devrait être individuée."),
        o("Parce qu'elle établit que le lieu dépend du corps", "C'est le contraire de la thèse de Rāzī : le lieu est autosubsistant."),
      ], 3),
    },
    {
      id: "e39", niveau: 5, notions: ["forme-cause", "inherence"], type: "qcm",
      question: "Quelle distinction l'objection avicennienne exploite-t-elle contre l'argument du cercle ?",
      options: rot([
        o("Celle entre dépendre pour exister et dépendre pour inhérer", "La forme cause d'abord la matière ; son inhérence est un effet secondaire. La forme ne dépend de la matière que pour inhérer, non pour exister : pas de cercle.", true),
        o("Celle entre universel et particulier", "Elle est sans rapport avec la causalité de la forme."),
        o("Celle entre nécessaire et possible", "L'objection ne porte pas sur les statuts modaux."),
        o("Celle entre substance première et seconde", "Elle appartient aux *Catégories* et ne règle pas la question de la dépendance."),
      ], 0),
    },
    {
      id: "e40", niveau: 5, notions: ["essentialisme", "concomitants"], type: "qcm",
      question: "Quel exemple Kit Fine donne-t-il d'une propriété nécessaire sans être essentielle ?",
      options: rot([
        o("Pour Socrate, appartenir à son singleton", "Socrate appartient nécessairement à {Socrate} sans que cela fasse partie de ce qu'il est : la nécessité ne suffit pas à l'essence. Rāzī, avec la tête et son corps, avait aperçu la distinction.", true),
        o("Pour Socrate, être un homme", "C'est un attribut essentiel selon la tradition aristotélicienne."),
        o("Pour l'eau, être H₂O", "C'est l'exemple de Kripke pour une propriété essentielle."),
        o("Pour un triangle, avoir trois côtés", "Avoir trois côtés fait partie de l'essence du triangle."),
      ], 1),
    },
  ],
};
