import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

const COMPARAISON = {
  domaine: ["homme", "loup", "pierre", "ruse", "férocité", "existence"],
  constantes: { a: "homme", b: "loup", c: "pierre" },
  predicats: {
    O: ["homme", "loup", "pierre"],
    Z: ["ruse", "férocité", "existence"],
    T: [
      ["homme", "ruse"],
      ["homme", "existence"],
      ["loup", "ruse"],
      ["loup", "férocité"],
      ["loup", "existence"],
      ["pierre", "existence"],
    ],
  },
};

export const metaphoreExempleDeconstruction: Chapitre = {
  id: "metaphore-exemple-deconstruction",
  titre: "Métaphore, exemple et rhétorique de la philosophie",
  resume:
    "La philosophie peut-elle se passer d'images et d'exemples ? Aristote, Kant, Nietzsche, Black, Ricœur, Lakoff et Johnson, Derrida : la métaphore, les autres figures, l'exemple, puis la déconstruction et ses critiques (Searle, Habermas).",
  notions: [
    { id: "rhetorique", nom: "Philosophie et rhétorique : la querelle, l'ornement, les figures" },
    { id: "aristote", nom: "La métaphore chez Aristote : transport, quatre cas, analogie, image" },
    { id: "theories", nom: "Substitution, comparaison, interaction (Black) ; Davidson, Searle, Ricœur" },
    { id: "cognitive", nom: "Les métaphores conceptuelles de Lakoff et Johnson" },
    { id: "kant", nom: "Kant : schème, symbole et hypotypose" },
    { id: "morte", nom: "Catachrèse et métaphore morte ; la « mythologie blanche » et la réponse de Ricœur" },
    { id: "nietzsche", nom: "Nietzsche : la vérité comme métaphores usées" },
    { id: "figures", nom: "Métonymie, synecdoque, ellipse ; Jakobson" },
    { id: "autres", nom: "Oxymore, antanaclase, prosopopée, synérèse, allégorie" },
    { id: "exemple", nom: "Les trois emplois de l'exemple : preuve, illustration, échantillon" },
    { id: "exemple-ph", nom: "L'exemple en philosophie : Kant, Austin, cas paradigmatique, cas limite" },
    { id: "menace", nom: "La métaphore menace-t-elle l'objectivité du texte philosophique ?" },
    { id: "styles", nom: "« Anglo-saxons » et « continentaux » : deux manières de traiter la métaphore" },
    { id: "decon", nom: "La déconstruction : oppositions hiérarchisées, renversement et déplacement" },
    { id: "texte", nom: "Texte et hors-texte, logocentrisme, supplément" },
    { id: "critiques", nom: "Les critiques de la déconstruction : Searle, Habermas, Cambridge" },
  ],
  sections: [
    // ------------------------------------------------------------------ 1
    {
      id: "rhetorique",
      titre: "Rhétorique et philosophie",
      blocs: [
        {
          b: "p",
          t: "Un philosophe qui écrit « le fondement de la connaissance », « les chaînes du raisonnement » ou « la lumière de la raison » parle-t-il de façon rigoureuse, ou se sert-il d'images dont il ne peut pas se passer ? Ce chapitre étudie ce que la philosophie fait de son propre langage : ses **figures** (métaphore, métonymie, allégorie…), ses **exemples**, et la lecture qui les prend au sérieux, la **déconstruction**. Les mots du sens et du signe sont dans les chapitres « Le langage et le signe » et « Vocabulaire sémantique et sémiotique » ; la linguistique des changements de sens est dans « Le mot, l'idée et le changement de sens (linguistique) ». Ici, la question est philosophique : quel est le statut d'un discours qui prétend dire le vrai mais ne peut parler que par des moyens du langage commun ?",
        },
        { b: "h", t: "Une vieille querelle" },
        {
          b: "cartes",
          items: [
            { titre: "Platon : la philosophie contre la rhétorique", t: "Dans le *Gorgias* (463a-465e), la rhétorique est une flatterie, un savoir-faire qui vise le plaisir de l'auditoire, non le bien. Dans le *Phèdre*, il n'y a de rhétorique véritable que celle qui s'appuie sur la dialectique et connaît la vérité de ce dont elle parle. La *République* (X, 607b) évoque une « ancienne querelle » entre la philosophie et la poésie." },
            { titre: "Aristote : un art parallèle à la dialectique", t: "La *Rhétorique* s'ouvre sur la phrase : la rhétorique est la contrepartie (*antistrophos*) de la dialectique (I, 1, 1354a). Elle n'est plus une flatterie, mais l'art de découvrir ce qui, en chaque cas, est propre à persuader. Pour les genres du discours, l'enthymème et l'exemple comme preuves, voir le chapitre « Persuader : rhétorique et nouvelle rhétorique » de la logique « Argumentation formelle »." },
            { titre: "Les modernes : l'ornement suspect", t: "Descartes se défie de l'éloquence : celui qui raisonne le mieux, dit-il au début du *Discours de la méthode*, persuade le mieux sans avoir appris la rhétorique. Hobbes range l'emploi métaphorique des mots parmi les abus du langage (*Léviathan*, ch. 4) et l'exclut du raisonnement (ch. 5). Locke consacre à l'« abus des mots » un chapitre de l'*Essai* (III, 10) où les tours de l'éloquence passent pour des moyens d'insinuer de fausses idées et de remuer les passions." },
            { titre: "Le rêve d'une langue sans figures", t: "La thèse classique tient en trois temps : dire le vrai est simple ; la figure est un ornement ; donc la rhétorique n'a pas de place en philosophie. Leibniz, avec sa caractéristique universelle, en a rêvé la réalisation : un calcul sur des signes sans équivoque. Voir « Grammaire, logique et norme (linguistique) » pour la critique de l'idée d'une langue logique." },
          ],
        },
        {
          b: "argument",
          premisses: ["∀x(Vx → Sx)", "∀x(Fx → Ox)", "∀x(Ox → ¬Px)"],
          conclusion: "∀x(Fx → ¬Px)",
          legende: "$V$ : « $x$ est une vérité à dire » ; $S$ : « $x$ se dit simplement » ; $F$ : « $x$ est une figure » ; $O$ : « $x$ est un ornement » ; $P$ : « $x$ a sa place dans un discours philosophique ». La première prémisse n'est pas utilisée par la dérivation : elle est la thèse que la tradition ajoute pour justifier que l'ornement soit superflu, et c'est elle que les critiques attaquent. L'argument reste valide : la conclusion suit des deux dernières prémisses.",
        },
        {
          b: "histoire",
          titre: "Le cadre historique de la rhétorique",
          t: "Dans la tradition antique, la rhétorique a cinq parties : invention, disposition, élocution, action, mémoire (voir « Persuader : rhétorique et nouvelle rhétorique »). Au fil des siècles, elle se réduit à l'**élocution**, c'est-à-dire au style, puis aux **figures**, puis presque à la seule métaphore. Gérard Genette a décrit ce rétrécissement dans « La rhétorique restreinte » (*Communications*, 16, 1970 ; repris dans *Figures III*, 1972). Pierre Fontanier (*Les Figures du discours*, 1830, réédition Flammarion 1968, préface de Genette) est le dernier grand classificateur des tropes : un **trope** y change la signification d'un mot, une figure plus large ne la change pas. Du Marsais (*Des tropes*, 1730) et Quintilien (*Institution oratoire*, VIII, 6) sont ses prédécesseurs.",
        },
        {
          b: "rem",
          titre: "Condillac",
          t: "Une fiche d'étude attribue à Condillac un traité de rhétorique. Je ne le retiens pas : l'attribution est incertaine dans la source. Ce que l'on sait, c'est que Condillac, dans l'*Essai sur l'origine des connaissances humaines* (1746) et la *Grammaire*, a fait des signes le fond de la pensée, ce qui rend la séparation de la philosophie et du langage plus difficile à tenir.",
        },
        {
          b: "retenir",
          t: [
            "La tradition classique sépare la philosophie, qui dit le vrai, de la rhétorique, art de persuader ; la métaphore y est un ornement ou un danger.",
            "Le chapitre étudie ce que les philosophes font de ce langage : leurs figures, leurs exemples, puis la lecture déconstructrice qui les met au centre.",
            "Fontanier distingue les tropes (un mot change de sens) des autres figures ; Genette décrit la réduction de la rhétorique aux figures puis à la métaphore.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 2
    {
      id: "metaphore",
      titre: "Métaphore et objectivité",
      blocs: [
        { b: "h", t: "Aristote : le transport d'un nom" },
        {
          b: "def",
          titre: "métaphore (Aristote)",
          t: [
            "Dans la *Poétique* (chap. 21, 1457b), Aristote définit la **métaphore** (*metaphora*, « transport ») comme le transport à une chose d'un nom qui appartient à une autre. Le transport se fait du genre à l'espèce, de l'espèce au genre, de l'espèce à l'espèce, ou **selon l'analogie**.",
            "L'analogie est le cas le plus beau : quand le second terme est au premier ce que le quatrième est au troisième, on peut mettre le quatrième à la place du second. La vieillesse est à la vie ce que le soir est au jour : on dira donc que le soir est la vieillesse du jour et que la vieillesse est le soir de la vie.",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Du genre à l'espèce", t: "« Mon navire est arrêté » : *être arrêté* est le genre, *être à l'ancre* l'espèce (exemple d'Aristote, tiré de l'*Odyssée*)." },
            { titre: "De l'espèce au genre", t: "« Ulysse a accompli dix mille belles actions » : *dix mille* est une espèce de grand nombre, mis pour *beaucoup*." },
            { titre: "D'espèce à espèce", t: "« Puiser la vie avec le bronze » : puiser et trancher sont deux espèces du genre *enlever*." },
            { titre: "Par analogie", t: "La coupe est à Dionysos ce que le bouclier est à Arès : le bouclier est la « coupe d'Arès »." },
          ],
        },
        {
          b: "p",
          t: "Pour Aristote, la métaphore est un savoir : **bien métaphoriser, c'est apercevoir le semblable** (*Poétique*, 22, 1459a), et c'est le seul talent qu'on ne peut recevoir d'autrui, signe d'un heureux naturel. Dans la *Rhétorique* (III, 2 ; III, 10-11), elle donne au style clarté, agrément et étrangeté, et elle **met sous les yeux** (*pro ommatôn poiein*) ce dont on parle. L'**image** (*eikôn*) n'en diffère que par l'addition d'un « comme » : « Achille s'est jeté comme un lion » est une image, « ce lion s'est jeté » est une métaphore (*Rhétorique*, III, 4). Mais les *Topiques* (VI, 2) interdisent les termes métaphoriques dans une définition : ils sont obscurs. La même philosophie célèbre donc la métaphore pour l'orateur et la bannit de la définition.",
        },
        {
          b: "rem",
          titre: "Ce que la tradition arabe dit du même phénomène",
          t: "Le majāz (figuré) se définit par un rapport (ʿalāqa) avec le sens premier et un indice (qarīna) qui écarte le sens propre (ḥaqīqa) : voir le chapitre « Concept et jugement » de la logique « La logique arabe classique (manṭiq) ». La notion de transport est la même ; l'exigence de l'indice répond à celle de Topiques VI, 2 : un figuré sans indice rend la définition obscure.",
        },
        { b: "h", t: "Trois théories de la métaphore" },
        {
          b: "p",
          t: "Max Black (1909-1988), dans « Metaphor » (*Proceedings of the Aristotelian Society*, 1954-1955) puis *Models and Metaphors* (1962), distingue trois manières de comprendre la métaphore. Il emploie un exemple : « L'homme est un loup. » Le mot métaphorique (*loup*) est le **foyer**, le reste de la phrase le **cadre**.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Substitution", t: "La métaphore remplace une expression littérale (« l'homme est cruel et rusé ») ; elle est un ornement, qu'on peut défaire par paraphrase sans perte. C'est la vue de la rhétorique classique selon Black." },
            { titre: "Comparaison", t: "La métaphore est une comparaison abrégée (« l'homme est comme un loup »), vraie quand un point de ressemblance existe. Elle prolonge la remarque d'Aristote sur l'image." },
            { titre: "Interaction", t: "Le foyer fait voir le sujet principal à travers un système d'idées reçues associées au mot *loup* (« lieux communs associés »). Ce système filtre et organise ce que l'on remarque chez l'homme. La métaphore crée en partie la ressemblance qu'elle énonce. Elle ne se paraphrase pas sans perte cognitive." },
          ],
        },
        {
          b: "evaluateur-po",
          structure: COMPARAISON,
          formules: ["∃z(Zz ∧ Taz ∧ Tbz)", "∃z(Zz ∧ Tcz ∧ Taz)", "∃z(Zz ∧ Taz ∧ Tbz ∧ ¬Tcz)", "∀y∀w((Oy ∧ Ow) → ∃z(Zz ∧ Tyz ∧ Twz))"],
          legende: "$O$ : objet ; $Z$ : trait ; $T(x, z)$ : « $x$ a le trait $z$ » ; $a$ : l'homme ; $b$ : le loup ; $c$ : une pierre. Si la métaphore n'était qu'une comparaison vraie quand deux choses ont un trait en commun, « l'homme est une pierre » serait vraie : tous les objets partagent au moins le trait d'exister. La comparaison doit donc choisir les traits **pertinents**, ce que fait justement le système associé de Black.",
        },
        {
          b: "p",
          t: "Donald Davidson (« What Metaphors Mean », *Critical Inquiry*, 1978) refuse les trois théories. Pour lui, une métaphore **ne signifie que ce que les mots signifient littéralement** ; elle est fausse si on la lit à la lettre, et c'est l'usage qu'on en fait qui nous pousse à remarquer des ressemblances, à la manière d'un coup sur la tête plutôt que d'un message. Il n'existe pas de « sens métaphorique » à paraphraser. John Searle (« Metaphor », 1979, repris dans *Expression and Meaning*) maintient au contraire un sens du locuteur distinct du sens de la phrase, que l'auditeur reconstruit par des principes : la phrase est littéralement défectueuse, donc on cherche ce que le locuteur veut dire. Cette reconstruction ressemble à celle d'une implicature de Grice, qui traite la métaphore comme une violation apparente de la maxime de qualité : voir « Actes de langage, implicature et communication ».",
        },
        {
          b: "def",
          titre: "impertinence sémantique (Ricœur)",
          t: [
            "Paul Ricœur (*La métaphore vive*, 1975) déplace l'analyse du **mot** à la **phrase** : la métaphore naît d'une prédication qui, lue à la lettre, est absurde (« la nature est un temple »). Cette **impertinence sémantique** n'est pas une erreur : l'esprit la résout en inventant une pertinence nouvelle, un sens qui n'existait pas dans le lexique.",
            "Le « est » de la métaphore est donc à la fois « est » et « n'est pas » : tension entre l'identité affirmée et la différence maintenue. Ricœur en tire la thèse d'une **vérité métaphorique** : la métaphore **redécrit** la réalité en la faisant voir *comme* autre. C'est ce que la section « Catachrèse et métaphore morte » appelle une métaphore *vive*.",
          ],
        },
        {
          b: "retenir",
          t: [
            "Aristote : la métaphore est un transport de nom, en quatre cas dont l'analogie ; bien métaphoriser, c'est voir le semblable ; l'image est une métaphore avec « comme ».",
            "Black : substitution, comparaison, interaction ; la comparaison seule rend vraies trop de métaphores.",
            "Davidson : pas de sens métaphorique ; Searle : sens du locuteur reconstruit ; Ricœur : une impertinence sémantique qui invente un sens nouveau.",
          ],
        },
        { b: "h", t: "Les métaphores qui structurent la pensée" },
        {
          b: "p",
          t: "George Lakoff et Mark Johnson (*Metaphors We Live By*, 1980) soutiennent que la métaphore n'est pas d'abord un fait de style mais un fait de **pensée** : nous comprenons une chose en termes d'une autre, et notre système conceptuel ordinaire est lui-même métaphorique. Une **métaphore conceptuelle** est une correspondance systématique (un *mapping*) entre un **domaine source**, concret et familier, et un **domaine cible**, abstrait.",
        },
        {
          b: "cartes",
          items: [
            { titre: "La discussion est une guerre", t: "On attaque une position, on défend un point, on démolit un argument, on gagne ou on perd. Les expressions viennent du domaine de la guerre et forment un système." },
            { titre: "Le temps est de l'argent", t: "On perd, on gagne, on dépense, on économise son temps ; le temps *vaut* quelque chose. Cette métaphore n'existe pas dans toutes les cultures." },
            { titre: "Métaphores d'orientation", t: "Le bonheur est en haut (« être au sommet », « avoir le moral à zéro »). Elles sont ancrées, selon Johnson (*The Body in the Mind*, 1987), dans l'expérience du corps." },
            { titre: "Mise en lumière et masquage", t: "Une métaphore met en valeur certains aspects de la cible et en cache d'autres : voir la discussion comme une guerre fait oublier qu'elle peut aussi être une collaboration." },
          ],
        },
        {
          b: "rem",
          titre: "Les objections",
          t: "Gregory Murphy (*Cognition*, 1996) objecte que les preuves de Lakoff et Johnson sont des régularités du **langage** : on infère de là des structures mentales, ce qui est circulaire sans expériences psychologiques. Raymond Gibbs répond par de telles expériences. Zoltán Kövecses (*Metaphor in Culture*, 2005) montre que les métaphores varient selon les cultures, ce qui limite l'idée d'un ancrage corporel universel. Enfin, si tout concept abstrait est métaphorique, on veut savoir sur quoi la chaîne s'arrête : Lakoff et Johnson répondent que le socle est fait de schémas issus du corps, qui ne sont pas eux-mêmes métaphoriques.",
        },
        {
          b: "histoire",
          titre: "Locke et l'origine sensible des mots abstraits",
          t: "L'idée est ancienne. Locke observe (*Essai*, III, 1, § 5) que les mots qui désignent des opérations de l'esprit viennent de mots sensibles : *comprendre*, *concevoir*, *adhérer*. Dauzat donne des exemples français : *penser* vient du latin *pensare*, « peser avec soin » ; *colère* du grec *kholê*, « bile » ; on goûte un mets avant de goûter une œuvre. Cela soutient l'empirisme linguistique, selon lequel les idées abstraites viennent de l'expérience sensible. Les rationalistes répondent que l'origine d'un mot ne prouve pas l'origine de l'idée (erreur dite génétique) ; Leibniz discute le point dans les *Nouveaux essais* (III, 1).",
        },
        { b: "h", t: "Une image dans la théologie : l'exemple du Coran" },
        {
          b: "p",
          t: "Le problème devient aigu pour le langage sur Dieu. Le Coran affirme que rien n'est semblable à Dieu et il parle pourtant de Sa « main », de Son « visage », de Son établissement sur le Trône. Le verset suivant pose la limite :",
        },
        {
          b: "ex",
          titre: "tanzīh dans le Coran",
          t: [
            "فَاطِرُ ٱلسَّمَٰوَٰتِ وَٱلْأَرْضِ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا وَمِنَ ٱلْأَنْعَٰمِ أَزْوَٰجًا يَذْرَؤُكُمْ فِيهِ لَيْسَ كَمِثْلِهِۦ شَىْءٌ وَهُوَ ٱلسَّمِيعُ ٱلْبَصِيرُ (sourate ash-Shūrā, 42:11)",
            "Traduction : « Créateur des cieux et de la terre. Il vous a donné des épouses issues de vous-mêmes, et des couples parmi le bétail, par lesquels Il vous multiplie. Rien n'est semblable à Lui, et Il est l'Audient, le Clairvoyant. »",
            "La tension entre ce verset (*tanzīh*, la transcendance) et les textes qui prêtent à Dieu des traits corporels est exposée dans le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » du domaine « Théorie de la connaissance ». Du point de vue de ce chapitre, la question est celle-ci : ces expressions sont-elles des **métaphores** ?",
          ],
        },
        {
          b: "cartes",
          items: [
            { titre: "Taʾwīl (interprétation figurée)", t: "Les ashʿarites, et al-Rāzī dans *Asās al-taqdīs*, tiennent qu'une expression qui, prise à la lettre, supposerait un corps ou un lieu doit être interprétée comme un **majāz** : « main » signifie la puissance ou le bienfait. L'indice (qarīna) est la raison, qui exclut la ressemblance." },
            { titre: "Tafwīḍ (remise du sens)", t: "Des anciens (salaf) affirment le texte, nient la ressemblance, et laissent à Dieu le **mode** (*kayf*) et le sens ultime sans se prononcer sur une interprétation précise." },
            { titre: "Refus du partage ḥaqīqa/majāz", t: "Ibn Taymiyya conteste que ce partage ait été connu des premières générations et qu'il s'applique au Coran : un mot, dit-il, n'a de sens que dans son contexte (*siyāq*), et affirmer les attributs *sans comparaison* n'est ni ḥaqīqa ni majāz au sens des rhétoriciens." },
          ],
        },
        {
          b: "p",
          t: "La querelle montre ce que le débat occidental apporte à la théologie : une distinction nette entre **trois questions** que les théologiens ne séparent pas toujours. (1) Le texte contient-il des figures ? (2) Comment reconnaît-on qu'une expression est figurée (par un indice, par le contexte, par la raison) ? (3) Si on interprète figurément, perd-on quelque chose, comme le dit Black de la paraphrase ? Les positions ne se superposent pas aux théories de la métaphore : les tenants du taʾwīl admettent une paraphrase sans perte de ce que l'expression *dit* de Dieu, tandis que ceux qui refusent le majāz refusent aussi toute substitution.",
        },
        {
          b: "ex",
          titre: "Le Coran sur ses propres images",
          t: [
            "لَوْ أَنزَلْنَا هَٰذَا ٱلْقُرْءَانَ عَلَىٰ جَبَلٍ لَّرَأَيْتَهُۥ خَٰشِعًا مُّتَصَدِّعًا مِّنْ خَشْيَةِ ٱللَّهِ وَتِلْكَ ٱلْأَمْثَٰلُ نَضْرِبُهَا لِلنَّاسِ لَعَلَّهُمْ يَتَفَكَّرُونَ (sourate al-Ḥashr, 59:21)",
            "Traduction : « Si Nous avions fait descendre ce Coran sur une montagne, tu l'aurais vue s'humilier et se fendre par crainte de Dieu. Ces exemples, Nous les proposons aux hommes afin qu'ils réfléchissent. »",
            "Le verset applique à une montagne un verbe de la crainte, et il nomme lui-même ce procédé *amthāl* (« exemples », « paraboles »), dont le but est la réflexion (*tafakkur*). Il n'en dit pas plus : que la montagne soit humble au sens propre ou par figure est précisément ce que discutent les exégètes. Pour les amthāl comme moyen de comprendre, voir « Vocabulaire sémantique et sémiotique » (l'exemple coranique et la dimyonie).",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 3
    {
      id: "catachrese",
      titre: "Catachrèse et métaphore morte",
      blocs: [
        {
          b: "def",
          titre: "catachrèse, métaphore morte",
          t: [
            "La **catachrèse** (grec *katakhrêsis*, « emploi abusif » ; Quintilien dit *abusio*) est l'emploi d'un mot en un sens figuré devenu usuel, **faute de mot propre** : les *pieds* d'une table, une *feuille* de papier, les *ailes* d'un moulin. Une **métaphore morte** est une métaphore dont on ne perçoit plus le caractère figuré. La notion est voisine mais pas identique : la catachrèse comble un manque de vocabulaire, la métaphore morte peut remplacer un mot propre qui existait.",
            "Le processus est décrit côté linguistique dans « Le mot, l'idée et le changement de sens (linguistique) » (usure des images, Emerson, Dauzat) ; ce chapitre en examine la **portée philosophique**.",
          ],
        },
        {
          b: "ex",
          titre: "Les métaphores du texte philosophique",
          t: "Dans « le **fondement** d'un argument », « une **base** solide », « un raisonnement qui **découle** de », « **comprendre** » (prendre ensemble) ou « **concevoir** » (prendre en soi), il y a une image architecturale, une image liquide, un geste de la main. Kant le remarquait déjà : notre langue est pleine de ces présentations indirectes, par exemple *Grund* (fondement), *abhängen* (dépendre, au sens de « être suspendu »), *fliessen* (découler, au sens de « couler »), *Substanz* (*Critique de la faculté de juger*, § 59).",
        },
        { b: "h", t: "Nietzsche : la vérité est une armée de métaphores" },
        {
          b: "p",
          t: "Dans « Sur la vérité et le mensonge au sens extra-moral » (1873, publié après sa mort), Nietzsche écrit que la vérité est une « armée mobile de métaphores, de métonymies, d'anthropomorphismes », c'est-à-dire des illusions dont on a oublié qu'elles en étaient, des métaphores usées comme des pièces de monnaie dont l'effigie s'est effacée. Le texte accompagne ses cours bâlois sur la rhétorique antique (1872-1874) et sa lecture de Gustav Gerber (*Die Sprache als Kunst*, 1871) : il n'y a pas de « naturalité » non rhétorique du langage ; la rhétorique n'est pas un ajout.",
        },
        {
          b: "argument",
          premisses: ["∀x(Vx → Mx)", "∀x(Mx → ¬Rx)", "Va"],
          conclusion: "¬Ra",
          legende: "$V$ : « $x$ est ce que nous appelons une vérité » ; $M$ : « $x$ est une métaphore dont on a oublié qu'elle en est une » ; $R$ : « $x$ reflète exactement le monde » ; $a$ : une vérité quelconque. La conclusion suit : dans cette lecture de Nietzsche, aucune de nos vérités ne reflète exactement le monde. Le débat porte sur la deuxième prémisse : une métaphore oubliée peut-elle être exacte ? Nietzsche la nie ; ses lecteurs analytiques répondent qu'une expression d'origine figurée peut être vraie au sens ordinaire.",
        },
        {
          b: "piege",
          titre: "Nietzsche ne dit pas que les vérités sont arbitraires",
          t: "Nietzsche attaque l'idée que la vérité soit un reflet exact du monde. Il ne dit pas que n'importe quelle phrase se vaut : il décrit une formation (la métaphore s'usure en concept) et en conclut que la vérité est une convention oubliée comme telle. Voir l'énoncé de la vérité-correspondance dans le chapitre « Ce qui rend vrai » de la logique « Vérifacteurs : ce qui rend vrai ».",
        },
        { b: "h", t: "Derrida : la mythologie blanche" },
        {
          b: "p",
          t: "Jacques Derrida reprend la question dans « La mythologie blanche. La métaphore dans le texte philosophique » (*Poétique*, 5, 1971 ; repris dans *Marges de la philosophie*, 1972). La **mythologie blanche** est la métaphysique occidentale, qui efface en elle la scène fabuleuse qui l'a produite et prend pour concept ce qui est une image usée : « blanche » comme l'encre pâlie d'une écriture effacée, et comme la mythologie de l'homme blanc qui prend sa raison pour la raison. Derrida cite l'*usure*, image monétaire, et remarque que ce mot est lui-même une métaphore : on décrit la mort des métaphores par une métaphore.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La philosophie prétend parler en concepts, c'est-à-dire sans image (thèse classique).",
            "Mais ses concepts clés (fondement, théorie, idée, forme) sont d'origine figurée : *théorie* vient d'un regard, *idée* d'une vue, *forme* d'un contour (observation).",
            "Pour distinguer métaphore vive et métaphore morte, il faudrait un critère littéral (hypothèse).",
            "Or ce critère emploie à son tour des images (usure, vie, mort) : aucun lieu non métaphorique ne permet de trier (inférence de Derrida).",
            "Donc la distinction entre le propre et le figuré n'est pas un point de départ du discours philosophique, mais un effet de lui (conclusion).",
          ],
        },
        {
          b: "p",
          t: "Heidegger avait écrit (*Der Satz vom Grund*, 1957) que le métaphorique n'existe qu'à l'intérieur de la métaphysique : l'opposition du sensible et de l'intelligible, que la métaphore franchit, est une opposition métaphysique. Derrida y répond dans « Le retrait de la métaphore » (1978, repris dans *Psyché*, 1987).",
        },
        {
          b: "rem",
          titre: "La réponse de Ricœur",
          t: "Dans *La métaphore vive* (étude 8, « Métaphore et discours philosophique »), Ricœur discute Derrida. Il admet que les concepts philosophiques ont une origine métaphorique, mais refuse d'en conclure que le discours spéculatif se réduit à la métaphore. Son argument : la métaphore *vive* est un événement de la phrase, une innovation de sens ; la métaphore *morte* est un fait de lexique, qui a perdu cette tension. La distinction est donc maintenue par un critère sémantique (existe-t-il encore une impertinence à résoudre ?), non par un lieu hors du langage. Le discours spéculatif a ses propres exigences (la mise en ordre des concepts), qui ne se confondent pas avec l'invention métaphorique. L'objection de Ricœur ne dit pas que la philosophie est sans images ; elle dit que les images ne suffisent pas à l'effacer comme discours.",
        },
        {
          b: "argument",
          premisses: ["∀x(Dx → Mx)", "∀x(Mx → ¬Lx)", "∀x(Vx → Lx)", "Da"],
          conclusion: "¬Va",
          legende: "$D$ : « $x$ est un discours » ; $M$ : « $x$ est métaphorique » ; $L$ : « $x$ est littéralement exact » ; $V$ : « $x$ est vrai (au sens ordinaire) » ; $a$ : la thèse selon laquelle tout discours est métaphorique. Si l'on accepte les trois premières prémisses, la thèse elle-même, qui est un discours, ne peut être vraie : l'objection des analystes. Derrida refuse la troisième prémisse (la vérité n'exige pas un énoncé littéral) et répond qu'aucun métalangage extérieur ne permet de s'en exempter.",
        },
        {
          b: "retenir",
          t: [
            "Catachrèse : sens figuré devenu usuel faute de mot propre ; métaphore morte : métaphore qui ne se perçoit plus comme telle.",
            "Nietzsche (1873) : la vérité est faite de métaphores usées ; Derrida (1971) : la distinction du propre et du figuré est elle-même prise dans la métaphore ; Ricœur (1975) : on peut la maintenir par un critère sémantique, la tension de la phrase.",
            "Dire que le vocabulaire philosophique est d'origine figurée (fait) ne prouve pas que ses concepts sont infondés (conclusion à examiner).",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 4
    {
      id: "figures",
      titre: "Métonymie, synecdoque, ellipse et autres figures",
      blocs: [
        {
          b: "p",
          t: "On a longtemps réduit la rhétorique à la seule métaphore. D'autres tropes, moins étudiés, travaillent pourtant le texte philosophique. Le changement de sens par contiguïté (*boire un verre*, *drapeau*, *refroidir*, *bureau*, *papier journal*) est décrit avec ses exemples de Dauzat dans « Le mot, l'idée et le changement de sens (linguistique) », section « Usure, métaphore, métonymie » : ne les reprends pas ici. On retient les **définitions** et leurs pièges.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Métonymie", t: "On désigne une chose par une autre qui lui est liée : contenant pour contenu, effet pour cause, auteur pour œuvre. « Paris a gagné » : la ville pour l'équipe." },
            { titre: "Synecdoque", t: "Cas particulier de la métonymie par inclusion : la partie pour le tout (« une voile à l'horizon »), le tout pour la partie, le genre pour l'espèce, la matière pour l'objet (« le fer » pour l'épée). « Cent têtes de bétail » : la partie pour le tout." },
            { titre: "Ellipse", t: "Suppression d'un élément que le contexte rétablit. Au niveau du mot : *papier journal* → *journal*. Au niveau de l'argument : l'enthymème, pour lequel les logiciens arabes parlent de ḥadhf (voir le chapitre « Induction, analogie, absurde » de la logique « La logique arabe classique (manṭiq) »)." },
            { titre: "Métaphore", t: "Transport par ressemblance (ou par analogie de rapports). C'est ce qui la distingue de la métonymie, fondée sur un lien réel entre les deux choses." },
          ],
        },
        {
          b: "piege",
          titre: "La partie pour le tout n'est pas la mérologie",
          t: "L'inférence de la partie au tout étudiée par la mérologie (voir la logique « Méréologie », chapitre « La relation de partie ») est une règle de raisonnement : elle dit ce qui suit de ce qui est affirmé. La synecdoque est un procédé de désignation : « une voile » désigne un navire sans affirmer que le navire n'est qu'une voile. Confondre les deux conduit à lire des raisonnements là où il y a un tour de style.",
        },
        {
          b: "p",
          t: "Roman Jakobson a donné à la distinction un sens plus large dans « Deux aspects du langage et deux types d'aphasie » (1956, repris dans les *Essais de linguistique générale*, 1963) : la métaphore appartient à l'axe de la **sélection** (substituer un terme semblable), la métonymie à l'axe de la **combinaison** (relier des termes contigus). Les deux axes sont présentés dans « Le langage et le signe », section sur Saussure ; on y revient en pratique avec la fonction poétique dans « Actes de langage, implicature et communication ». L'idée de Jakobson est que le style d'un auteur ou d'une école (le romantisme plutôt métaphorique, le réalisme plutôt métonymique) peut se lire dans cette préférence.",
        },
        { b: "h", t: "Quelques autres figures" },
        {
          b: "cartes",
          items: [
            { titre: "Oxymore", t: "Alliance de deux termes en apparence contradictoires : « un silence éloquent », « l'obscure clarté » (Corneille, *Le Cid*, IV, 3), « se hâter lentement ». Ce n'est pas une contradiction logique : l'oxymore joue sur deux sens ou deux aspects, il n'affirme pas à la fois *p* et *non-p*." },
            { titre: "Antanaclase", t: "Répétition d'un mot dans deux sens différents : « Le cœur a ses raisons que la raison ne connaît point » (Pascal) joue sur deux emplois du mot *raison*. On a pu dire que la tradition philosophique est une antanaclase généralisée : les mots clés changent de sens d'un auteur à l'autre sans que le mot change." },
            { titre: "Prosopopée", t: "Figure qui fait parler un absent, un mort ou une chose abstraite : la Patrie qui parle chez Cicéron. Du grec *prosôpopoiia*, de *prosôpon* (visage, masque, personne) et *poiein* (faire). Platon la pratique quand les Lois de la cité répondent à Socrate dans le *Criton*." },
            { titre: "Synérèse", t: "En phonétique : fusion de deux voyelles en une syllabe, contraire de la diérèse. Une source la prend au sens de rapprochement en pensée de plusieurs significations qui forment un concept neuf (« sémasynthèse ») : c'est un emploi propre à l'auteur, pas celui des linguistes." },
            { titre: "Allégorie, parabole", t: "L'allégorie dit une chose pour en faire entendre une autre ; la parabole est un récit qui sert de comparaison. Voir « Vocabulaire sémantique et sémiotique » (analogon, exemples, dimyonie) pour leur rôle dans la communication des valeurs." },
          ],
        },
        {
          b: "formule",
          f: "∃x(Sx ∧ Ex)",
          legende: "« Un silence éloquent » : $S$ : « $x$ est un silence » ; $E$ : « $x$ est éloquent ». Cette formule est satisfiable : il suffit d'une structure où un élément est à la fois silence et éloquent. Il n'y a pas de contradiction puisque *éloquent* n'est pas la négation de *silence*. L'oxymore n'est donc pas $∃x(Sx ∧ ¬Sx)$, qui est insatisfiable : c'est un énoncé qui **semble** contradictoire parce qu'on y lit deux traits qu'on croit incompatibles.",
        },
        {
          b: "rem",
          titre: "Une réserve d'exactitude",
          t: "L'opposition (la distinction des contraires) est essentielle à la philosophie ; elle est pourtant rarement étudiée comme figure. Aristote a une théorie des oppositions (*Catégories*, 10) : voir « Le carré logique et l'hexagone » dans la logique « Syllogistique ». Je ne traite ici de l'opposition comme figure que pour noter qu'elle est un procédé de style autant qu'un outil de pensée.",
        },
        {
          b: "retenir",
          t: [
            "Métonymie : contiguïté ; synecdoque : inclusion ; métaphore : ressemblance ou analogie ; ellipse : suppression récupérable.",
            "Jakobson : métaphore = axe de la sélection, métonymie = axe de la combinaison.",
            "L'oxymore n'est pas une contradiction logique ; l'antanaclase joue sur deux sens d'un même mot ; la prosopopée fait parler un absent.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 5
    {
      id: "exemple",
      titre: "L'exemple en philosophie",
      blocs: [
        {
          b: "p",
          t: "Le philosophe qui veut établir une thèse générale s'appuie sur des cas : le bâton plongé dans l'eau, le cercle, le Gettier de service. L'**exemple** est partout et ne va pas de soi : il peut prouver, illustrer, ou simplement montrer un échantillon. Le mot allemand *Beispiel* (« ce qui joue à côté ») dit bien cette position latérale, à côté de la thèse.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'exemple-preuve", t: "Chez Aristote, l'**exemple** (*paradeigma*) est l'induction des orateurs : on va d'un cas particulier à un autre cas particulier, par le général qui les couvre (*Rhétorique*, I, 2, 1356b ; *Premiers Analytiques*, II, 24). Denys demande une garde ; on rappelle que Pisistrate, avant de devenir tyran, en avait demandé une : donc Denys vise la tyrannie. La preuve est probable, non démonstrative. Voir « Persuader : rhétorique et nouvelle rhétorique »." },
            { titre: "L'exemple-illustration", t: "Il n'établit rien ; il rend la thèse sensible. Si l'exemple disparaissait, la thèse resterait aussi bien (ou mal) fondée. C'est l'usage ordinaire dans l'enseignement." },
            { titre: "L'exemple-échantillon", t: "L'exemple **paradigmatique** est un cas choisi parce qu'il représente une classe : le cercle pour les figures, le triangle pour les polygones, la couleur rouge pour les couleurs. On raisonne alors sur le cas comme sur la classe entière." },
            { titre: "Le contre-exemple", t: "Un seul cas qui réfute une généralisation (voir la logique « Logique des prédicats » pour la notion de contre-modèle). C'est le seul usage de l'exemple qui soit concluant, mais contre une thèse universelle seulement." },
          ],
        },
        {
          b: "piege",
          titre: "De l'exemple à la loi",
          t: "Généraliser à partir d'un exemple est une induction : elle ne devient probante qu'avec le nombre et la variété des cas. L'exemple-illustration n'a aucune valeur de preuve, et l'exemple-preuve en a une limitée. Un philosophe qui présente un cas bien choisi (parce qu'il se prête à sa thèse) donne une apparence de preuve à ce qui n'est qu'une illustration.",
        },
        { b: "h", t: "Trois philosophes devant l'exemple" },
        {
          b: "cartes",
          items: [
            { titre: "Kant : les béquilles du jugement", t: "Dans la *Critique de la raison pure* (A 134 / B 174), Kant appelle les exemples le « chariot de marche » (*Gängelwagen*) de la faculté de juger : ils servent à ceux à qui manque le talent naturel de juger, et ne remplacent jamais la règle. Dans les *Fondements de la métaphysique des mœurs* (section II), il déconseille de tirer la moralité d'exemples : le saint lui-même doit être jugé d'après l'idée du bien avant d'être reconnu pour modèle." },
            { titre: "Austin et Ryle : le cas ordinaire", t: "Les philosophes oxfordiens du langage ordinaire (Ryle, Austin) travaillent sur des cas : on se demande ce qu'on dirait en telle situation, et ce qu'on ne dirait pas. Austin (« A Plea for Excuses », 1956) distingue ce qu'on dit de ce qu'on fait par accident, par erreur, par inadvertance. L'exemple y fonctionne comme **cas limite** : il marque ce qu'on peut ou ne peut pas dire, plus qu'il ne prouve une thèse. Les objections à cette méthode sont dans « Définir, nommer, employer les mots »." },
            { titre: "Wittgenstein : montrer plutôt que définir", t: "Dans les *Recherches philosophiques* (§§ 208-210 notamment), on apprend un mot à quelqu'un en lui donnant des exemples et en l'exerçant ; ce n'est pas un pis-aller devant une définition qui manquerait. Le sens d'un mot se trouve dans l'usage, que les exemples montrent. Voir « Définir, nommer, employer les mots »." },
          ],
        },
        {
          b: "ex",
          titre: "Un exemple ancien : le moucheron",
          t: [
            "Le Coran légitime l'exemple et en défend l'usage contre ceux qui le méprisent :",
            "إِنَّ ٱللَّهَ لَا يَسْتَحْىِۦٓ أَن يَضْرِبَ مَثَلًا مَّا بَعُوضَةً فَمَا فَوْقَهَا فَأَمَّا ٱلَّذِينَ ءَامَنُوا۟ فَيَعْلَمُونَ أَنَّهُ ٱلْحَقُّ مِن رَّبِّهِمْ وَأَمَّا ٱلَّذِينَ كَفَرُوا۟ فَيَقُولُونَ مَاذَآ أَرَادَ ٱللَّهُ بِهَٰذَا مَثَلًا يُضِلُّ بِهِۦ كَثِيرًا وَيَهْدِى بِهِۦ كَثِيرًا وَمَا يُضِلُّ بِهِۦٓ إِلَّا ٱلْفَٰسِقِينَ (sourate al-Baqara, 2:26)",
            "Traduction : « Dieu ne se gêne pas de proposer en exemple un moucheron, ou quelque chose de plus petit encore. Ceux qui croient savent qu'il est la vérité venant de leur Seigneur ; ceux qui ne croient pas disent : ‹ Qu'a voulu Dieu par cet exemple ? › Par lui Il égare beaucoup et par lui Il guide beaucoup ; mais Il n'égare par lui que les pervers. »",
            "Le verset dit que la valeur d'un exemple tient au cas dont on le tire, non à sa grandeur apparente : un moucheron peut servir à un propos sérieux. Il montre aussi que le même exemple est reçu différemment selon la disposition de celui qui l'entend, ce qui est la limite de tout exemple. Pour le raisonnement par analogie des juristes et des logiciens (tamthīl, qiyās), voir « Induction, analogie, absurde » dans la logique « La logique arabe classique (manṭiq) ».",
          ],
        },
        {
          b: "retenir",
          t: [
            "L'exemple prouve (Aristote : du particulier au particulier), illustre ou échantillonne (le cas paradigmatique) ; le contre-exemple réfute une thèse universelle.",
            "Kant : les exemples assistent le jugement sans le remplacer ; Austin et Ryle : l'exemple est un cas limite ; Wittgenstein : l'exemple montre l'usage.",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 6
    {
      id: "styles",
      titre: "Anglo-saxons et continentaux",
      blocs: [
        { b: "h", t: "Kant : le schème, le symbole et l'hypotypose" },
        {
          b: "def",
          titre: "schème, hypotypose, symbole",
          t: [
            "Pour Kant, un concept de l'entendement reçoit son sens sensible par un **schème** : une règle de production d'une image (*Critique de la raison pure*, « Du schématisme »). L'**hypotypose** (grec *hupotupôsis*, « esquisse ») est la présentation sensible d'un concept. Elle est **schématique** quand l'intuition correspond directement au concept, **symbolique** quand le concept est de ceux que la raison seule peut penser et auxquels aucune intuition sensible ne convient.",
            "Dans le **symbole** (*Critique de la faculté de juger*, § 59), on donne à une idée de la raison une intuition qui ne lui convient pas directement, mais qui lui est analogue **dans la règle de la réflexion** : ce n'est pas la ressemblance des choses qui compte, mais celle des règles qu'on suit pour juger de l'une et de l'autre.",
          ],
        },
        {
          b: "ex",
          titre: "L'État et le corps, le despotisme et la machine",
          t: "Un État monarchique gouverné par des lois peut être représenté par un corps animé ; un État despotique par une simple machine, un moulin à main. Ni l'un ni l'autre n'est semblable à un État, mais le rapport de l'ensemble à ses parties se pense de la même façon. La source note que Kant parle d'un moulin à bras ; la traduction « machine à bras » en est une paraphrase.",
        },
        {
          b: "rem",
          titre: "Une métaphore sous règle",
          t: "Kant fait donc de la métaphore une opération de pensée **contrôlée** : elle transpose une règle, comme le schème en produit une pour les concepts d'expérience. Les études d'épistémologie en tirent une conséquence : l'idéalisme allemand, à partir du schématisme, a préparé une place pour la métaphore dans la philosophie. Elle y devient une forme possible du transcendantal (ce qui rend l'expérience possible), tandis que l'exemple en est la forme empirique. L'objet = X désigne chez Kant l'objet transcendantal, le x inconnu auquel renvoient nos représentations. Il serait trop simple de dire que l'exemple est empirique et la métaphore transcendantale : l'exemple rend empirique ce qui ne l'est pas, et la métaphore joue aussi un rôle dans la constitution de l'expérience.",
        },
        { b: "h", t: "Une menace pour l'objectivité ?" },
        {
          b: "p",
          t: "Une thèse d'épistémologie mérite d'être discutée : de toutes les figures, **seule la métaphore** peut mettre en danger l'objectivité d'un texte philosophique et la précision de ses distinctions. L'exemple, la métonymie, l'antanaclase sont plus faciles à neutraliser.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La métaphore déplace le sens (prémisse 1).",
            "Ce déplacement suppose un rapport à ce qui est autre que le texte (la transcendance) et une inventivité que ne contrôlent pas les règles du schématisme (prémisse 2).",
            "Donc la métaphore menace la précision du texte philosophique (conclusion).",
          ],
        },
        {
          b: "p",
          t: "Le danger se comprend de deux façons : le texte peut dériver vers une **interprétation empirique** (on prend l'image à la lettre), ou vers une **métaphoricité généralisée** où plus aucun fondement ne tient. Les réponses sont de trois ordres. (a) Kant : le symbole est réglé par l'analogie de réflexion, donc contrôlé. (b) Black : le système des lieux communs associés fournit un contrôle (on peut le préciser et le corriger), et les métaphores guident les modèles scientifiques (Mary Hesse, *Models and Analogies in Science*, 1963). (c) Ricœur : la tension de la phrase est réglée par ce que le discours spéculatif exige.",
        },
        { b: "h", t: "Deux styles, pas deux pays" },
        {
          b: "cartes",
          items: [
            { titre: "Les analytiques : réduire la métaphore", t: "Examiner des cas, des exemples, des types, et ramener la métaphore à un phénomène connu : comparaison (Aristote), interaction (Black), sens du locuteur (Searle), usage sans sens propre (Davidson). Elle est traitée comme une question de sémantique ou de pragmatique." },
            { titre: "Les continentaux : la métaphore inidentifiable", t: "Soit parce qu'elle n'existe pas, soit parce qu'elle est toujours déjà redoublée. Deleuze et Guattari (*Kafka. Pour une littérature mineure*, 1975) refusent la métaphore : il n'y a pas de sens propre et de sens figuré, mais des devenirs (le devenir-animal). Derrida soutient qu'il n'existe aucun lieu non métaphorique d'où évaluer la métaphore." },
          ],
        },
        {
          b: "rem",
          titre: "« Anglo-saxon » est une étiquette trompeuse",
          t: "Ces mots désignent des styles, non des pays : les analytiques sont aussi des Allemands, des Autrichiens, des Polonais, des Scandinaves ; les continentaux, des Américains. Michael Dummett (*Origins of Analytical Philosophy*, d'abord en allemand en 1988, traduit en français en 1991 et paru en anglais en 1993) en tire que l'appellation « anglo-saxonne » est fausse : la philosophie analytique naît de Frege, Bolzano, Brentano et du Cercle de Vienne. L'histoire de cette naissance et du « tournant linguistique » (terme de Gustav Bergmann, popularisé par l'anthologie de Richard Rorty, *The Linguistic Turn*, 1967) est dans « Le langage et le signe ». L'évolution de l'empirisme logique vers Wittgenstein et le langage ordinaire, avec Ryle et Austin, y figure aussi.",
        },
        {
          b: "retenir",
          t: [
            "Kant : le symbole transpose une règle de réflexion (monarchie constitutionnelle = corps animé ; despotisme = moulin à main) ; il fait de la métaphore une opération réglée.",
            "Thèse discutée : la métaphore seule menace l'objectivité du texte philosophique ; les réponses de Kant, Black et Ricœur la contrôlent par une règle.",
            "Analytiques et continentaux sont des styles ; Dummett montre que la philosophie analytique n'est pas « anglo-saxonne ».",
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ 7
    {
      id: "deconstruction",
      titre: "Déconstruction",
      blocs: [
        {
          b: "def",
          titre: "déconstruction",
          t: [
            "La **déconstruction** est une manière de lire un texte, et d'abord un texte de philosophie, qui montre comment il met en échec la hiérarchie des oppositions qu'il emploie. Jonathan Culler (*On Deconstruction*, 1982) la résume ainsi : repérer les oppositions hiérarchisées (parole / écriture, nature / culture, raison / passion), montrer comment le texte les ébranle lui-même, et que ses concepts clés reposent sur des procédés rhétoriques.",
            "Le mot traduit, dans *De la grammatologie* (1967), le *Destruktion* et l'*Abbau* de Heidegger (*Être et temps*, § 6). Derrida a refusé d'en faire une méthode ou une technique : dans la « Lettre à un ami japonais » (1983), il dit qu'elle n'est ni une analyse, ni une critique, ni un acte d'un sujet, mais ce qui arrive dans un texte.",
          ],
        },
        { b: "h", t: "Renverser puis déplacer" },
        {
          b: "p",
          t: "Dans *Positions* (1972), Derrida décrit une opposition philosophique classique non comme une coexistence paisible, mais comme une **hiérarchie violente** : l'un des deux termes commande l'autre (la parole commande l'écriture, la présence l'absence, l'intelligible le sensible). La lecture procède en deux gestes. Le **renversement** : montrer que le terme subordonné est la condition du terme dominant (l'écriture est la condition de la parole). Le **déplacement** : ne pas en rester à l'inversion, qui garde le même cadre, et produire un concept qui n'appartient plus à l'opposition (l'archi-écriture, la différance).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le Phèdre et le pharmakon", t: "Dans le *Phèdre* de Platon, Socrate condamne l'écriture, qui affaiblit la mémoire. Derrida (« La pharmacie de Platon », 1968, repris dans *La dissémination*, 1972) note que le mot grec *pharmakon* signifie à la fois remède et poison : le texte ne peut décider si l'écriture est l'un ou l'autre, et sa condamnation s'appuie sur un mot qui contredit le choix." },
            { titre: "Rousseau et le supplément", t: "Rousseau tient l'écriture pour un **supplément** de la parole, une addition qui prend la place d'un manque. Derrida (*De la grammatologie*, 1967) montre que le mot dit deux choses : ce qui s'ajoute à un tout déjà plein, et ce qui remplace ce qui manque. Si la parole est pleine, elle n'a pas besoin de suppléments ; si elle en a besoin, elle n'était pas pleine." },
            { titre: "Logocentrisme et phonocentrisme", t: "Le **logocentrisme** est le privilège donné par la tradition au *logos* (parole, raison) comme présence à soi du sens ; le **phonocentrisme** est ce privilège accordé à la voix sur l'écriture. La « métaphysique de la présence » en est le nom général." },
            { titre: "Différance et trace", t: "Ils sont présentés dans « Le langage et le signe », section « Derrida : différance et trace ». À ne pas confondre avec le différend de Lyotard (1983), conflit que l'absence d'une règle de jugement commune rend insoluble. Pour leur place dans la pensée de l'espace et du sens, voir « Espace, sens et différence : Lyotard, Deleuze, Derrida, Lacan, Foucault »." },
          ],
        },
        { b: "h", t: "Le texte et le hors-texte" },
        {
          b: "p",
          t: "La formule la plus célèbre de *De la grammatologie* est : « Il n'y a pas de hors-texte. » Elle a été lue comme l'affirmation que tout n'est que livres. Derrida a corrigé cette lecture : le **texte** est entendu au sens large, comme le réseau de renvois et de traces qui constitue toute expérience de sens, et sa formule signifie, dit-il dans *Limited Inc* (1988), qu'il n'y a rien hors du **contexte**, ce qui ne veut pas dire que le contexte soit clos. La distinction entre le texte et ce qui est au dehors est pour lui illusoire : l'exemple et la métaphore sont les deux modes par lesquels un texte renvoie à son dehors, et en même temps ce qui révèle sa texture. Sur l'itérabilité et sa discussion avec Austin et Searle, voir « Actes de langage, implicature et communication », section « Derrida et l'itérabilité ».",
        },
        {
          b: "histoire",
          titre: "La philosophie comme genre d'écriture",
          t: "Richard Rorty (« Philosophy as a Kind of Writing: An Essay on Derrida », *New Literary History*, 1978) a présenté Derrida comme un écrivain qui montre que la philosophie est un genre littéraire parmi d'autres, sans accès privilégié au réel. Culler a prolongé cette lecture aux États-Unis. L'école de Yale de critique littéraire (Paul de Man, J. Hillis Miller) a fait de la déconstruction un outil de lecture des textes littéraires, ce qui l'a éloignée du propos philosophique de Derrida.",
        },
        { b: "h", t: "Les critiques" },
        {
          b: "cartes",
          items: [
            { titre: "Searle : une confusion logique", t: "Dans « Reiterating the Differences » (*Glyph*, 1977), Searle répond à la critique d'Austin par Derrida : il confond la **répétabilité du type** d'un énoncé avec le sort de chacune de ses occurrences. Dans « The Word Turned Upside Down » (*New York Review of Books*, 1983), à propos du livre de Culler, il juge que des arguments centraux de la déconstruction reposent sur des non-sequiturs : de ce qu'un contexte n'est jamais saturé, il ne suit pas que le sens soit indéterminé. Les détails sont dans « Actes de langage, implicature et communication »." },
            { titre: "Habermas : le nivellement des genres", t: "Dans *Le discours philosophique de la modernité* (1985, chap. VII et excursus), Habermas reproche à Derrida de **niveler la différence de genre** entre philosophie et littérature : la philosophie traite des problèmes et vise des prétentions à la validité que la poésie n'a pas à soutenir. Sa critique est aussi celle d'une contradiction performative : on ne peut développer en arguments la thèse que l'argumentation est de la rhétorique sans supposer qu'on a raison. Les prétentions à la validité sont exposées dans « Prédication et prétention à la validité »." },
            { titre: "L'affaire de Cambridge", t: "En 1992, l'université de Cambridge a voulu décerner un doctorat honoris causa à Derrida. Un groupe d'universitaires, dont Quine, a protesté dans une lettre au *Times* : son œuvre, disaient-ils, ne répondait pas aux critères de clarté et de rigueur. La distinction fut pourtant votée." },
            { titre: "Les défenses", t: "Derrida répond (*Limited Inc*) que la déconstruction n'est pas un relativisme : elle suppose une lecture attentive, qui connaît les règles qu'elle interroge. Rorty la défend comme une manière de dissoudre de faux problèmes. Habermas et Derrida se sont rapprochés par la suite : ils ont signé ensemble, en 2003, un appel pour l'Europe, publié dans la presse allemande et française." },
          ],
        },
        {
          b: "p",
          t: "Pour juger de ces critiques, distingue trois questions. (1) La déconstruction est-elle une **thèse** (le sens est indéterminé) ou une **pratique de lecture** ? Dans le premier cas, Searle a raison de demander des arguments ; dans le second, il faut juger les lectures, une à une. (2) Le reproche de contradiction performative s'applique-t-il à une pensée qui reconnaît qu'elle emploie des concepts qu'elle met en cause (Derrida les barre ou les déplace, mais ne s'en passe pas) ? (3) Les distinctions de genre sont-elles de principe, comme le veut Habermas, ou de degré ? Ces questions sont ouvertes, et la section « Catachrèse et métaphore morte » donne la forme logique de la première.",
        },
        {
          b: "rem",
          titre: "Plan d'une dissertation",
          t: "*La philosophie est-elle une forme de littérature ?* (1) Oui : la métaphore et l'exemple structurent tout texte philosophique (Nietzsche, Derrida, Rorty). (2) Non : la philosophie se distingue par ses exigences d'argument et de validité (Habermas, Searle, Ricœur). (3) Dépasser : la philosophie est un genre qui **emploie** la rhétorique sans s'y réduire, et le sait ; sa différence tient à ce qu'elle accepte la critique de ses propres images.",
        },
        {
          b: "retenir",
          t: [
            "Déconstruction : lecture qui repère les oppositions hiérarchisées d'un texte, les renverse, puis les déplace ; elle n'est pas, pour Derrida, une méthode.",
            "« Il n'y a pas de hors-texte » ne dit pas que tout est livre, mais qu'il n'y a pas de hors-contexte absolu.",
            "Critiques : Searle (confusion du type et de l'occurrence ; sophismes), Habermas (nivellement du genre philosophique, contradiction performative).",
            "Rorty et Culler défendent la lecture ; Derrida refuse qu'elle soit un relativisme.",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ───────── niveau 1
    {
      id: "e1", niveau: 1, notions: ["aristote"], type: "qcm",
      question: "Quand Aristote dit que le soir est « la vieillesse du jour », de quel type de transport s'agit-il ?",
      options: [
        o("Un transport selon l'analogie : la vieillesse est à la vie ce que le soir est au jour.", "C'est l'exemple même d'Aristote (*Poétique*, 21) : quatre termes en proportion.", true),
        o("Du genre à l'espèce.", "Ici il n'y a pas de rapport d'inclusion entre le soir et la vieillesse."),
        o("De l'espèce au genre.", "Même raison : ce n'est pas un rapport d'inclusion."),
        o("Une simple comparaison.", "Aristote parle bien de métaphore, la comparaison étant l'image, qui ajoute « comme »."),
      ],
    },
    {
      id: "e2", niveau: 1, notions: ["rhetorique"], type: "vraifaux",
      affirmation: "Dans le *Gorgias*, Platon présente la rhétorique comme une forme de flatterie.",
      juste: true,
      pourquoi: "Socrate la compare à la cuisine : un savoir-faire qui vise le plaisir, non le bien (463a-465e).",
    },
    {
      id: "e3", niveau: 1, notions: ["figures"], type: "qcm",
      question: "« Boire un verre » est :",
      options: [
        o("Une métonymie (le contenant pour le contenu).", "On boit ce que contient le verre ; le lien est une contiguïté, non une ressemblance.", true),
        o("Une métaphore.", "Il n'y a aucune ressemblance entre le verre et son contenu."),
        o("Une ellipse.", "Aucun élément n'est supprimé d'une expression composée."),
        o("Une onomatopée.", "Le mot ne reproduit aucun bruit."),
      ],
    },
    {
      id: "e4", niveau: 1, notions: ["figures"], type: "qcm",
      question: "« Une voile à l'horizon » pour un navire est :",
      options: [
        o("Une synecdoque (la partie pour le tout).", "La voile est une partie du navire, qui désigne l'ensemble.", true),
        o("Une métaphore.", "La voile ne ressemble pas au navire."),
        o("Une catachrèse.", "Le mot *navire* existe : il n'y a pas de manque de vocabulaire."),
        o("Un oxymore.", "Il n'y a pas d'alliance de termes contraires."),
      ],
    },
    {
      id: "e5", niveau: 1, notions: ["morte"], type: "vraifaux",
      affirmation: "« Les pieds de la table » est une catachrèse : un emploi figuré devenu usuel faute d'un mot propre.",
      juste: true,
      pourquoi: "On n'a pas d'autre mot courant pour ce support ; l'image du pied n'est plus perçue.",
    },
    {
      id: "e6", niveau: 1, notions: ["exemple"], type: "qcm",
      question: "Que suffit-il de trouver pour réfuter « tous les cygnes sont blancs » ?",
      options: [
        o("Un seul cygne qui n'est pas blanc.", "C'est un contre-exemple : un seul cas réfute une généralisation universelle.", true),
        o("Mille cygnes blancs.", "Des cas confirmants n'établissent pas une thèse universelle."),
        o("Une métaphore.", "Une figure ne réfute rien."),
        o("Une analogie avec les oies.", "Une analogie ne réfute pas un fait."),
      ],
    },
    {
      id: "e7", niveau: 1, notions: ["decon"], type: "vraifaux",
      affirmation: "Derrida présente la déconstruction comme une méthode que n'importe qui peut appliquer à un texte.",
      juste: false,
      pourquoi: "Dans la « Lettre à un ami japonais » (1983), il refuse d'en faire une méthode ou une technique : c'est ce qui arrive dans un texte.",
    },
    // ───────── niveau 2
    {
      id: "e8", niveau: 2, notions: ["theories"], type: "qcm",
      question: "Quelle théorie de la métaphore, selon Black, soutient qu'elle crée en partie la ressemblance qu'elle énonce ?",
      options: [
        o("L'interaction.", "Le sujet principal est vu à travers un système d'idées associées au mot métaphorique, ce qui organise la ressemblance.", true),
        o("La substitution.", "La substitution tient la métaphore pour un ornement : elle ne crée rien."),
        o("La comparaison.", "La comparaison suppose une ressemblance qui existe déjà."),
        o("Aucune des trois.", "L'interaction est la thèse de Black."),
      ],
    },
    {
      id: "e9", niveau: 2, notions: ["nietzsche"], type: "vraifaux",
      affirmation: "Pour Nietzsche (1873), la vérité est le reflet exact du monde dans le langage.",
      juste: false,
      pourquoi: "Il la décrit comme une armée mobile de métaphores usées dont on a oublié qu'elles le sont.",
    },
    {
      id: "e10", niveau: 2, notions: ["cognitive"], type: "qcm",
      question: "Dans la métaphore conceptuelle « la discussion est une guerre » (Lakoff et Johnson), quel est le domaine source ?",
      options: [
        o("La guerre.", "Le domaine source est le plus concret : on y emprunte attaque, défense, victoire.", true),
        o("La discussion.", "C'est le domaine cible."),
        o("Le langage.", "Ni source ni cible dans cet exemple."),
        o("La métonymie.", "Ce n'est pas un domaine."),
      ],
    },
    {
      id: "e11", niveau: 2, notions: ["aristote"], type: "qcm",
      question: "Pour Aristote (*Rhétorique*, III, 4), qu'est-ce qui distingue l'image de la métaphore ?",
      options: [
        o("L'image ajoute un terme de comparaison (« comme »).", "« Achille s'est jeté comme un lion » est une image ; « ce lion s'est jeté », une métaphore.", true),
        o("L'image est toujours fausse.", "Aucune des deux n'est fausse par nature."),
        o("L'image n'est pas une figure.", "Aristote la rapproche de la métaphore."),
        o("La métaphore n'est jamais employée par les philosophes.", "Aristote l'emploie lui-même."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["autres"], type: "qcm",
      question: "Laquelle de ces expressions est un oxymore ?",
      options: [
        o("« Une obscure clarté ».", "Elle joint deux termes apparemment contraires (Corneille, *Le Cid*).", true),
        o("« Un verre de vin ».", "C'est une expression ordinaire."),
        o("« Une voile à l'horizon ».", "C'est une synecdoque."),
        o("« Paris a gagné ».", "C'est une métonymie."),
      ],
    },
    {
      id: "e13", niveau: 2, notions: ["autres"], type: "vraifaux",
      affirmation: "Un oxymore comme « un silence éloquent » affirme une contradiction logique de la forme p ∧ ¬p.",
      juste: false,
      pourquoi: "*Éloquent* n'est pas la négation de *silence* ; l'oxymore joue sur deux sens ou deux aspects.",
    },
    {
      id: "e14", niveau: 2, notions: ["kant"], type: "qcm",
      question: "Dans le § 59 de la *Critique de la faculté de juger*, que symbolise le despotisme ?",
      options: [
        o("Une simple machine (un moulin à main).", "Kant l'oppose à l'État constitutionnel, symbolisé par un corps animé.", true),
        o("Un corps animé.", "C'est le symbole de la monarchie constitutionnelle."),
        o("Un schème.", "Un schème est une règle de production d'image, non un symbole."),
        o("Une catachrèse.", "Kant parle d'hypotypose symbolique."),
      ],
    },
    {
      id: "e15", niveau: 2, notions: ["exemple-ph"], type: "qcm",
      question: "Comment Kant appelle-t-il les exemples dans la *Critique de la raison pure* ?",
      options: [
        o("Le « chariot de marche » de la faculté de juger.", "Ils assistent le jugement sans le remplacer (A 134 / B 174).", true),
        o("Des preuves démonstratives.", "Kant ne les tient pas pour des preuves."),
        o("Des symboles de la raison.", "Le symbole est autre chose (§ 59 de la troisième *Critique*)."),
        o("Des définitions.", "Kant sépare la définition de l'exemple."),
      ],
    },
    {
      id: "e16", niveau: 2, notions: ["styles"], type: "vraifaux",
      affirmation: "Michael Dummett juge exacte l'appellation « philosophie anglo-saxonne » pour la philosophie analytique.",
      juste: false,
      pourquoi: "Il montre que ses racines sont germano-autrichiennes (Frege, Bolzano, Brentano, Cercle de Vienne).",
    },
    // ───────── niveau 3
    {
      id: "e17", niveau: 3, notions: ["rhetorique"], type: "vraifaux",
      affirmation: "Hobbes range l'emploi métaphorique des mots parmi les abus du langage (*Léviathan*, ch. 4).",
      juste: true,
      pourquoi: "Il y voit un usage des mots dans un autre sens que celui pour lequel ils sont institués, et l'exclut du raisonnement.",
    },
    {
      id: "e18", niveau: 3, notions: ["theories"], type: "modele",
      structure: COMPARAISON,
      formule: "∃z(Zz ∧ Tcz ∧ Taz)",
    },
    {
      id: "e19", niveau: 3, notions: ["theories"], type: "modele",
      structure: COMPARAISON,
      formule: "∃z(Zz ∧ Tcz ∧ ¬Tbz)",
    },
    {
      id: "e20", niveau: 3, notions: ["morte"], type: "validite",
      premisses: ["∀x(Dx → Mx)", "∀x(Mx → ¬Lx)", "∀x(Vx → Lx)", "Da"],
      conclusion: "¬Va",
    },
    {
      id: "e21", niveau: 3, notions: ["autres"], type: "formaliser",
      phrase: "Il y a un silence qui est éloquent.",
      dictionnaire: { S: "x est un silence", E: "x est éloquent" },
      attendue: "∃x(Sx ∧ Ex)",
    },
    {
      id: "e22", niveau: 3, notions: ["morte"], type: "formaliser",
      phrase: "Aucune métaphore morte n'est une métaphore vive.",
      dictionnaire: { M: "x est une métaphore morte", V: "x est une métaphore vive" },
      attendue: "∀x(Mx → ¬Vx)",
    },
    {
      id: "e23", niveau: 3, notions: ["theories"], type: "qcm",
      question: "Qui soutient qu'une métaphore ne signifie que ce que ses mots signifient littéralement ?",
      options: [
        o("Davidson (1978).", "Il refuse tout sens métaphorique : l'effet est celui d'un coup qui nous fait remarquer.", true),
        o("Black.", "Black défend un système d'associations propre à la métaphore."),
        o("Ricœur.", "Ricœur y voit une innovation de sens."),
        o("Aristote.", "Il définit la métaphore comme un transport de nom."),
      ],
    },
    {
      id: "e24", niveau: 3, notions: ["figures"], type: "qcm",
      question: "Dans la thèse de Jakobson (1956), la métaphore appartient à :",
      options: [
        o("L'axe de la sélection (substitution de termes semblables).", "La métonymie relève de l'axe de la combinaison.", true),
        o("L'axe de la combinaison.", "C'est celui de la métonymie."),
        o("Aucun axe.", "Jakobson rattache les deux figures aux deux axes."),
        o("L'ellipse uniquement.", "L'ellipse est un troisième procédé."),
      ],
    },
    {
      id: "e25", niveau: 3, notions: ["kant"], type: "qcm",
      question: "Quelle différence Kant fait-il entre hypotypose schématique et hypotypose symbolique ?",
      options: [
        o("La première donne directement une intuition au concept ; la seconde le fait indirectement, par analogie de la règle de réflexion.", "Le symbole transpose une règle, non une ressemblance de choses.", true),
        o("La première est littérale, la seconde est fausse.", "Aucune n'est fausse par nature."),
        o("La première vaut pour la morale, la seconde pour la physique.", "Ce n'est pas le critère."),
        o("Il n'y a pas de différence.", "Elle est le cœur du § 59."),
      ],
    },
    {
      id: "e26", niveau: 3, notions: ["exemple-ph"], type: "qcm",
      question: "Chez Austin et Ryle, à quoi sert surtout l'exemple de langage ordinaire ?",
      options: [
        o("À montrer ce qu'on peut ou ne peut pas dire : il fonctionne comme cas limite.", "Il marque des frontières d'usage plus qu'il ne prouve une thèse.", true),
        o("À démontrer une thèse positive.", "Ce n'est pas son rôle principal."),
        o("À remplacer la logique.", "Ni Austin ni Ryle ne le prétendent."),
        o("À éviter toute réflexion.", "Au contraire, il suppose un travail précis."),
      ],
    },
    {
      id: "e27", niveau: 3, notions: ["styles"], type: "qcm",
      question: "Que dit Deleuze (avec Guattari, *Kafka*, 1975) de la métaphore ?",
      options: [
        o("Qu'il n'y a pas de métaphore, mais des devenirs.", "Pas de partage entre propre et figuré chez Kafka : devenir-animal.", true),
        o("Qu'elle est la forme supérieure de la pensée.", "Ce n'est pas sa thèse."),
        o("Qu'elle est un ornement de la rhétorique classique.", "C'est la vue de la substitution."),
        o("Qu'elle est une catachrèse.", "Ce n'est pas son vocabulaire."),
      ],
    },
    // ───────── niveau 4
    {
      id: "e28", niveau: 4, notions: ["autres"], type: "contremodele",
      vraies: ["∃x(Sx ∧ Ex)"],
      fausses: ["∃x(Sx ∧ ¬Sx)"],
    },
    {
      id: "e29", niveau: 4, notions: ["morte"], type: "qcm",
      question: "Quel critère Ricœur propose-t-il pour maintenir la distinction entre métaphore vive et métaphore morte ?",
      options: [
        o("Il subsiste ou non une tension (impertinence) à résoudre dans la phrase.", "La métaphore vive innove ; la morte est un fait de lexique.", true),
        o("L'âge du mot.", "Un mot ancien peut être vif, un mot récent mort."),
        o("La longueur de la phrase.", "Aucun rapport."),
        o("L'accord de l'auditoire.", "Ce n'est pas le critère sémantique de Ricœur."),
      ],
    },
    {
      id: "e30", niveau: 4, notions: ["cognitive"], type: "qcm",
      question: "Quelle objection frappe l'argument « penser vient de peser, donc nos idées abstraites viennent des sens » ?",
      options: [
        o("L'origine d'un mot ne prouve pas l'origine de l'idée (erreur génétique).", "L'étymologie dit l'histoire du mot, non la nature du concept.", true),
        o("Penser ne vient pas du latin *pensare*.", "L'étymologie est correcte."),
        o("Les métaphores n'existent pas.", "L'objection ne le dit pas."),
        o("Locke n'a jamais écrit cela.", "Il l'écrit dans l'*Essai*, III, 1, § 5."),
      ],
    },
    {
      id: "e31", niveau: 4, notions: ["cognitive"], type: "qcm",
      question: "Quelle est l'objection de Gregory Murphy (1996) à Lakoff et Johnson ?",
      options: [
        o("Leurs preuves viennent du langage et on en infère une structure mentale : le raisonnement est circulaire sans expériences.", "Il demande des preuves psychologiques indépendantes.", true),
        o("Les métaphores n'existent pas en français.", "Ce n'est pas son propos."),
        o("Les concepts sont tous littéraux.", "Il ne le soutient pas."),
        o("Le corps ne joue aucun rôle.", "L'objection ne porte pas là-dessus."),
      ],
    },
    {
      id: "e32", niveau: 4, notions: ["menace"], type: "qcm",
      question: "Quelle prémisse d'une thèse selon laquelle la métaphore menace l'objectivité philosophique est la plus contestée par Kant ?",
      options: [
        o("Que le déplacement du sens ne soit régi par aucune règle.", "Pour Kant, le symbole est réglé par l'analogie de la règle de réflexion.", true),
        o("Que la métaphore déplace le sens.", "Tout le monde l'admet."),
        o("Que les philosophes emploient des mots.", "Ce n'est pas en cause."),
        o("Que la précision soit une valeur philosophique.", "Ce n'est pas la thèse discutée."),
      ],
    },
    {
      id: "e33", niveau: 4, notions: ["menace"], type: "vraifaux",
      affirmation: "Pour Kant, le symbole est une opération de pensée contrôlée, qui transpose une règle de réflexion.",
      juste: true,
      pourquoi: "C'est la thèse du § 59 : ce n'est pas la ressemblance des choses qui compte, mais celle des règles.",
    },
    {
      id: "e34", niveau: 4, notions: ["decon"], type: "qcm",
      question: "Que sont le renversement et le déplacement dans la déconstruction (*Positions*, 1972) ?",
      options: [
        o("Deux gestes : retourner la hiérarchie d'une opposition, puis produire un concept qui n'appartient plus à l'opposition.", "Rester à l'inversion garderait le même cadre.", true),
        o("Deux méthodes de traduction.", "Ce n'est pas leur objet."),
        o("Deux types de métaphore.", "Ils concernent la lecture, non les figures."),
        o("Un procédé de mémorisation.", "Aucun rapport."),
      ],
    },
    {
      id: "e35", niveau: 4, notions: ["texte"], type: "vraifaux",
      affirmation: "Selon Derrida, le mot « supplément » chez Rousseau ne signifie que l'addition à un tout déjà plein.",
      juste: false,
      pourquoi: "Il dit aussi ce qui remplace un manque : le texte hésite entre les deux sens, d'où l'argument.",
    },
    {
      id: "e36", niveau: 4, notions: ["critiques"], type: "qcm",
      question: "Que reproche Habermas à Derrida dans *Le discours philosophique de la modernité* ?",
      options: [
        o("De niveler la différence de genre entre philosophie et littérature.", "La philosophie traite de problèmes et de prétentions à la validité.", true),
        o("De ne jamais avoir lu Austin.", "Ce n'est pas son grief."),
        o("D'avoir écrit en français.", "Sans rapport."),
        o("D'être trop clair.", "Le reproche est inverse, quand il y en a un."),
      ],
    },
    // ───────── niveau 5
    {
      id: "e37", niveau: 5, notions: ["nietzsche"], type: "validite",
      premisses: ["∀x(Vx → Mx)", "∀x(Mx → ¬Rx)"],
      conclusion: "∀x(¬Vx → Rx)",
    },
    {
      id: "e38", niveau: 5, notions: ["texte"], type: "qcm",
      question: "Que signifie, selon Derrida lui-même, « il n'y a pas de hors-texte » ?",
      options: [
        o("Qu'il n'y a rien hors du contexte, le texte étant pris au sens large de réseau de renvois.", "Il le précise dans *Limited Inc* : ce n'est pas dire que tout est livre.", true),
        o("Que seuls les livres existent.", "C'est la lecture qu'il corrige."),
        o("Que la réalité n'existe pas.", "Il le nie expressément."),
        o("Que les textes n'ont pas de sens.", "Il parle d'un sens jamais clos, non d'absence de sens."),
      ],
    },
    {
      id: "e39", niveau: 5, notions: ["critiques"], type: "vraifaux",
      affirmation: "En 1992, l'université de Cambridge a refusé le doctorat honoris causa à Derrida après la lettre de protestation de plusieurs philosophes.",
      juste: false,
      pourquoi: "La lettre a été publiée, mais la distinction a été votée.",
    },
    {
      id: "e40", niveau: 5, notions: ["exemple"], type: "formaliser",
      phrase: "Tout contre-exemple réfute une thèse universelle, mais aucun exemple confirmant ne la prouve.",
      dictionnaire: { C: "x est un contre-exemple", R: "x réfute une thèse universelle", E: "x est un exemple confirmant", P: "x prouve une thèse universelle" },
      attendue: "∀x(Cx → Rx) ∧ ∀x(Ex → ¬Px)",
    },
  ],
};
