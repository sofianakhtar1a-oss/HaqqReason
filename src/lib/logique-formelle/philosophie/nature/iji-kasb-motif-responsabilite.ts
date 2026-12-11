import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const ijiKasbMotifResponsabilite: Chapitre = {
  id: "iji-kasb-motif-responsabilite",
  titre: "Al-Ījī : kasb, motif et responsabilité",
  resume:
    "Le pouvoir contingent chez al-Ījī : inefficace et concomitant à l'acte, ses arguments (non-concours de deux pouvoirs, savoir du détail, atomisme), le kasb et ses trois variantes (Ashʿarī, Bāqillānī et les māturīdites, Juwaynī), le motif (dāʿī) et la volonté sans motif, la science divine révélatrice et non efficiente, puis la responsabilité fondée sur le choix.",
  notions: [
    { id: "enjeu", nom: "Pouvoir, efficacité, concomitance : l'enjeu et la thèse d'al-Ījī" },
    { id: "noncours", nom: "Le principe de non-concours de deux pouvoirs efficaces et ses deux usages" },
    { id: "concomitance", nom: "Le pouvoir existe avec l'acte : arguments par l'absurde" },
    { id: "savoir", nom: "Créer suppose de savoir : l'argument du détail et l'atomisme" },
    { id: "kasb", nom: "Le kasb : définition, analogie du potier, objection de vacuité" },
    { id: "variantes", nom: "Les trois variantes du kasb (Ashʿarī, Bāqillānī et māturīdites, Juwaynī)" },
    { id: "juwayni", nom: "Juwaynī : deux textes, et les ashʿarites qui s'écartent (Isfarāyīnī)" },
    { id: "motif", nom: "Le motif (dāʿī), le prépondérant et la volonté sans motif" },
    { id: "razi", nom: "Le motif contraignant de Rāzī : deux sortes de motifs, le paradoxe, l'usage polémique d'al-Ījī" },
    { id: "science", nom: "La science divine est révélatrice (kāshifa), non efficiente (muʾaththira)" },
    { id: "responsabilite", nom: "La responsabilité fondée sur le choix et non sur l'efficacité" },
    { id: "etreraison", nom: "Le choix comme être de raison : synthèse et objection" },
  ],
  sections: [
    // ───────────────────────────────────────────── 1
    {
      id: "enjeu",
      titre: "L'enjeu : pouvoir, efficacité, responsabilité",
      blocs: [
        {
          b: "p",
          t: "Quand on dit qu'un être humain est l'auteur de son acte, on peut vouloir dire trois choses différentes. Il a **la capacité** de l'accomplir. Il en est **la cause** : sans son pouvoir, l'acte n'existerait pas. Il est **tenu pour responsable** : on peut le louer ou le blâmer. La théologie ashʿarite d'ʿAḍud al-Dīn al-Ījī (m. 756/1355) tient la première et la troisième, et nie la deuxième. Ce chapitre suit son argumentation dans les *Mawāqif* et chez ses commentateurs (al-Jurjānī, al-Kirmānī, al-Abharī, plus tard al-Siyālkūtī), telle que l'étudie la thèse de Mohammad Makdod (Université Ibn Haldun, Istanbul, 2022).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'on ne répète pas ici", t: "Les trois grandes positions et l'histoire du débat, la contrainte intermédiaire et les Ottomans : « Contrainte et choix : positions et débats ottomans ». La définition du pouvoir comme accident, sa réalité contre Bishr b. al-Muʿtamir, l'incapacité : « Âme et volonté dans la tradition islamique ». Le pouvoir et la volonté de Dieu, l'universalité du pouvoir : « Dieu, pouvoir et volonté chez al-Ījī ». Le prépondérant (murajjiḥ), l'indifférence et les deux coupes : « Nécessaire, possible, cause et Dieu comme Être nécessaire »." },
            { titre: "Ce qu'on trouve ailleurs, en morale", t: "L'argument « contraint ou arbitraire » contre le ḥusn rationnel, ses quatre objections et leurs réponses (al-Kirmānī, al-Abharī), la formule d'al-Rāzī : « Al-Ījī : la raison ne fonde pas la valeur ». Le taklīf mā lā yuṭāq et la rétribution : « Obligation et pouvoir ; rétribution »." },
            { titre: "Ce que ce chapitre apporte", t: "Les arguments par lesquels al-Ījī établit l'inefficacité du pouvoir humain, le kasb et ses variantes, le motif vu du côté d'al-Ījī, la science divine, et la manière dont il sauve la responsabilité." },
          ],
        },
        { b: "h", t: "Les questions directrices" },
        {
          b: "p",
          t: "Le chapitre IV de la thèse annonce ses questions : quelle est la nature du pouvoir et de la volonté humains ? Nier l'efficacité du pouvoir revient-il à nier l'agentivité ? Le kasb supprime-t-il la liberté ? La responsabilité repose-t-elle sur l'efficacité ou sur le choix ? Al-Ījī suit-il Rāzī quand celui-ci fait du motif une force contraignante ? Les sections suivantes y répondent dans cet ordre, et laissent à d'autres chapitres l'obligation au-delà de la capacité, le bien et le meilleur (*al-ṣalāḥ wa-l-aṣlaḥ*) et la rétribution.",
        },
        { b: "h", t: "Trois sortes de puissance" },
        {
          b: "def",
          titre: "pouvoir libre, pouvoir de nature, savoir",
          t: "Selon la définition générale d'al-Ījī, le **pouvoir** (*qudra*) est un attribut qui produit un effet selon la volonté. Elle écarte deux choses voisines : le **savoir** (*ʿilm*), qui ne produit aucun effet, et la **puissance naturelle** (celle du feu), dont l'effet suit nécessairement, sans volonté, et qui coexiste avec la substance qui la porte. Reste le pouvoir libre : l'effet suit la volonté de l'agent. Le détail de la définition est dans « Âme et volonté dans la tradition islamique ».",
        },
        {
          b: "def",
          titre: "efficacité (taʾthīr) et concomitance (muqārana)",
          t: "Dans ce débat, **être efficace** a un sens précis : faire passer de la non-existence à l'existence. Un pouvoir **concomitant** (ou associé, *iqtirān*) existe en même temps que l'acte et s'y rapporte, sans le faire exister. La question n'est donc pas « l'homme a-t-il un pouvoir ? » (tous répondent oui, sauf les jabrites), mais « ce pouvoir fait-il exister l'acte ? ».",
        },
        { b: "h", t: "La thèse en deux énoncés" },
        {
          b: "p",
          t: "Al-Ījī traite des actes volitionnels sous la rubrique des actes de Dieu, et il ne parle que d'eux : ses deux écoles s'accordent à dire que seuls les actes volontaires portent ḥusn et qubḥ (le Qāḍī ʿAbd al-Jabbār le dit dans le *Mughnī*, 6/7). Son propos tient en deux énoncés, dont le second suit du premier.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le pouvoir de Dieu est omniprésent : tout contingent en est l'objet (*Mawāqif*, p. 311 ; voir « Dieu, pouvoir et volonté chez al-Ījī »).",
            "Le pouvoir humain n'a donc aucune efficacité : les actes volitionnels des serviteurs n'existent que par le pouvoir de Dieu, et l'efficacité omniprésente exclut toute autre efficacité avec elle.",
          ],
        },
        {
          b: "rem",
          titre: "Une posture d'école",
          t: "Al-Ījī suit sur ce point la position authentique d'al-Ashʿarī (m. 324/935), fondateur de l'école, et non celle des ashʿarites tardifs qui défendent l'efficacité du pouvoir ou lui retirent son caractère existentiel. Il n'écrit pas « moi » : il présente la doctrine de l'école, puis répond aux objections. La source parle de « son maître al-Ashʿarī » ; c'est inexact au sens strict, quatre siècles les séparent. Il s'agit du maître de son école.",
        },
        { b: "h", t: "L'accusation croisée" },
        {
          b: "p",
          t: "La controverse centrale se résume en deux reproches symétriques. Les muʿtazilites accusent les ashʿarites de **jabr**, de contrainte déguisée, puisque l'homme n'est pas l'auteur de ce qu'il fait. Les ashʿarites accusent les muʿtazilites de prêter à l'homme la **création** (*khalq*), attribut divin. Les muʿtazilites mesurent la liberté et la responsabilité au pouvoir et à son efficacité : pour eux, nier l'efficacité, c'est nier l'agentivité. Ils rangent donc les partisans de Jahm b. Ṣafwān (m. 128/746), qui nient jusqu'à l'existence du pouvoir, dans la contrainte pure, et reprochent aux ashʿarites une contrainte plus subtile : un pouvoir affirmé, mais sans effet.",
        },
        {
          b: "p",
          t: "La définition du jabr et de la thèse jabrite (l'homme comme feuille emportée par le vent) est donnée dans « Contrainte et choix : positions et débats ottomans ». Retiens seulement que, dans ce chapitre, *jabr* est le mot de l'adversaire : al-Ījī ne s'en réclame pas.",
        },
        {
          b: "retenir",
          t: [
            "Il faut distinguer avoir un pouvoir, en être la cause, en être responsable.",
            "Efficace : faire passer du non-être à l'être. Concomitant : exister avec l'acte sans le produire.",
            "Al-Ījī : pouvoir divin omniprésent, donc pouvoir humain inefficace ; il suit sur ce point al-Ashʿarī.",
            "Les muʿtazilites voient dans cette thèse un jabr ; les ashʿarites voient dans la leur une atteinte à l'unicité du créateur.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 2
    {
      id: "non-concours",
      titre: "Deux pouvoirs sur un même effet : le non-concours",
      blocs: [
        {
          b: "p",
          t: "Le premier argument d'al-Ījī est un argument ashʿarite classique, celui de l'**obstruction mutuelle** (*dalīl al-tamānuʿ*). Les théologiens l'emploient d'abord pour prouver l'unicité de Dieu (al-Ghazālī, *al-Iqtiṣād*, p. 49 ; al-Juwaynī, *al-Irshād*, p. 75). Al-Ījī l'applique ici aux actes humains. Sa version divine est étudiée dans « Dieu, pouvoir et volonté chez al-Ījī » ; on ne reprend que l'application.",
        },
        { b: "h", t: "L'argument d'al-Ījī" },
        {
          b: "p",
          t: "Dans les *Mawāqif* (p. 312), il écrit en substance : l'acte du serviteur est contingent ; tout contingent est objet du pouvoir de Dieu, en vertu de l'universalité de ce pouvoir ; or un objet de pouvoir ne peut pas être lié à deux pouvoirs efficaces ; donc aucun objet du pouvoir divin ne se produit par le pouvoir du serviteur.",
        },
        {
          b: "argument",
          l: "po",
          premisses: ["∀x(Cx → Dx)", "∀x(Dx → ¬Hx)"],
          conclusion: "∀x(Cx → ¬Hx)",
          legende: "$C$ : x est un contingent (en particulier un acte humain). $D$ : x est objet du pouvoir efficace de Dieu. $H$ : x se produit par un pouvoir humain efficace. La première prémisse est l'universalité du pouvoir divin. La seconde est le non-concours : un objet de pouvoir divin efficace n'est pas objet d'un pouvoir humain efficace. La forme est un enchaînement de deux universelles (Barbara, avec une négation) : elle est valide, et la discussion porte sur les prémisses.",
        },
        {
          b: "p",
          t: "La conclusion ne dit pas que l'homme est sans pouvoir : elle dit que son pouvoir ne fait pas exister l'acte. Quant à la prémisse commune, il faut préciser ce que l'on accorde. **Efficace** veut dire : faire passer du non-être à l'être. Que deux pouvoirs soient tous deux efficaces sur le même effet signifie que chacun, à lui seul, le ferait exister.",
        },
        {
          b: "piege",
          titre: "Non-concours ne veut pas dire interdiction de coopérer",
          t: "Le principe n'interdit pas que deux personnes portent ensemble un meuble : Zayd et ʿAmr peuvent unir leurs pouvoirs pour un même ouvrage, chacun accomplissant une part. Ce qui est exclu, c'est **un seul effet** issu de **deux causes efficaces entières**. Lire le principe comme « jamais deux agents sur une même œuvre » le rend absurde et lui prête une portée que personne ne lui donne.",
        },
        { b: "h", t: "Un principe, deux conclusions" },
        {
          b: "p",
          t: "Ce qui frappe dans la thèse est que les deux écoles acceptent la prémisse, et en tirent des conclusions contraires. Ibn al-Malāḥimī, muʿtazilite, rapporte l'accord de ses maîtres : les pouvoirs sont distincts, donc un objet de pouvoir ne peut relever de deux agents efficaces (*al-Fāʾiq*). La divergence vient de ce qu'on place d'abord.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ashʿarites : le pouvoir divin d'abord", t: "Le principe, joint à l'universalité du pouvoir de Dieu (qui embrasse tout contingent, donc les actes humains), exclut toute efficacité humaine." },
            { titre: "Muʿtazilites : la justice divine d'abord", t: "Le principe, joint à la justice (Dieu ne punit pas ce qu'Il crée), conduit à laisser le pouvoir humain seul faire exister l'acte : l'homme est l'auteur de ses actes." },
          ],
        },
        {
          b: "rem",
          titre: "Les muʿtazilites ne font pas de l'homme un créateur ex nihilo",
          t: "Pour être équitable, le Qāḍī ʿAbd al-Jabbār (*Sharḥ al-Uṣūl al-khamsa*, p. 89-90) trace des limites précises. Treize espèces d'actes échappent au pouvoir humain : substances, couleurs, saveurs, odeurs, vie, pouvoir lui-même, entre autres. Dix espèces relèvent de lui, cinq pour les membres (mouvements et repos, appuis, compositions, sons, douleurs) et cinq pour le cœur (croyances, volontés, aversions, conjectures, spéculations). Et le pouvoir par lequel l'homme agit est lui-même créé par Dieu. L'objection « vous faites de l'homme un dieu » est donc plus faible qu'elle n'en a l'air, et la querelle porte sur la **frontière** de ce qu'un pouvoir créé peut faire exister.",
        },
        { b: "h", t: "Les dissidents du principe" },
        {
          b: "p",
          t: "Le principe n'est pas unanime. Parmi les muʿtazilites, Abū l-Ḥusayn al-Baṣrī admet qu'un objet de pouvoir soit lié à deux pouvoirs efficaces (*Mawāqif*, p. 151). Parmi les premiers ashʿarites, le maître Abū Isḥāq al-Isfarāyīnī (m. 418/1027) fait de même : selon al-Ījī et al-Jurjānī (*Sharḥ*, 8/164), l'acte vient à l'existence par la combinaison des deux pouvoirs, le divin et l'humain, rapportés au même acte, ce qui revient à admettre deux causes efficaces sur un effet.",
        },
        {
          b: "p",
          t: "Des lecteurs ont tenté de rapprocher Isfarāyīnī de la ligne majoritaire. Al-Siyālkūtī suppose que le pouvoir humain n'est pas pleinement efficace et que le pouvoir divin s'y joint, ou le complète ; al-Kirmānī propose une autre lecture. La thèse juge ces relectures peu convaincantes devant les nombreux témoignages sur sa position, et ne tranche pas le fond. Sa portée est claire : même chez les ashʿarites, certains ont voulu que l'homme garde un rôle réel dans l'acte, et que ses valeurs lui reviennent. À ne pas confondre avec la thèse d'al-Ījī, qui est la non-efficacité.",
        },
        {
          b: "retenir",
          t: [
            "Argument : l'acte est contingent ; tout contingent relève du pouvoir divin ; un objet de pouvoir ne relève pas de deux pouvoirs efficaces ; donc l'acte ne vient pas du pouvoir humain.",
            "Le principe est commun aux deux écoles ; les muʿtazilites l'appliquent à partir de la justice, les ashʿarites à partir de l'omnipotence.",
            "Il interdit un effet issu de deux causes entières, non la coopération de deux agents.",
            "Abū l-Ḥusayn al-Baṣrī et al-Isfarāyīnī le rejettent.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 3
    {
      id: "concomitance",
      titre: "Le pouvoir existe avec l'acte",
      blocs: [
        {
          b: "p",
          t: "Pour al-Ījī, le pouvoir contingent n'est ni avant ni après l'acte : il lui est concomitant. La définition du pouvoir comme accident éphémère est exposée dans « Âme et volonté dans la tradition islamique » ; voici les **arguments** qui conduisent à cette concomitance, car ce sont des raisonnements par l'absurde (*khulf*) instructifs.",
        },
        {
          b: "def",
          titre: "khulf (réduction à l'absurde)",
          t: "Le **khulf** désigne le raisonnement qui part de l'hypothèse contraire à ce qu'on veut établir, et en tire une absurdité, montrant que l'hypothèse admise comme possible était impossible (al-Juwaynī, *al-Burhān*, p. 36). C'est ce que la logique appelle la réduction à l'absurde ; sa version arabe classique est étudiée dans la logique « La logique arabe classique (manṭiq) ».",
        },
        { b: "h", t: "Pas de pouvoir avant l'acte" },
        {
          b: "liste",
          num: true,
          items: [
            "Un pouvoir ne va pas sans objet : être pouvoir, c'est se rapporter à un acte à produire.",
            "Supposons un pouvoir existant à un instant t₀ antérieur à l'acte.",
            "Alors son objet, l'acte, serait lié à ce pouvoir dès t₀ ; l'acte, qui n'existe pas sans pouvoir, devrait exister à t₀.",
            "Or l'acte est postérieur à t₀ : contradiction.",
            "Donc le pouvoir n'existe pas avant l'acte.",
          ],
        },
        {
          b: "p",
          t: "Cette reconstruction est la nôtre : le texte est elliptique. Elle montre que tout repose sur la prémisse 3, qui lie l'existence de l'objet à celle du pouvoir. Les muʿtazilites la refusent : pour eux, le pouvoir précède l'acte, peut se rapporter aussi bien à l'acte qu'à son omission, et c'est cela qui fonde l'obligation (voir « Obligation et pouvoir ; rétribution »).",
        },
        { b: "h", t: "Pas de pouvoir après l'acte" },
        {
          b: "p",
          t: "Après l'acte, le pouvoir n'a plus rien à faire. Se rapporter à un acte, au sens d'un pouvoir efficace, c'est le faire exister ; faire exister ce qui existe déjà est impossible. Ce second argument dépend de l'éphémérité des accidents, que le chapitre « Substance, accident, matière et forme » étudie (les arguments sur la non-persistance des accidents se trouvent dans les *Mawāqif*, p. 101-103) ; on le prend ici comme acquis.",
        },
        { b: "h", t: "Pas de pouvoir sur deux objets à la fois" },
        {
          b: "p",
          t: "Le pouvoir humain ne se lie pas, au même moment, à deux objets : ni à deux opposés (faire et omettre), ni à deux choses identiques ou différentes. Les ashʿarites tiennent que le pouvoir accompagne l'acte et n'a qu'un objet ; les muʿtazilites, que le pouvoir est antérieur et peut produire l'un ou l'autre des opposés.",
        },
        {
          b: "rem",
          titre: "Ce que cela change pour l'obligation",
          t: "Si le pouvoir naît avec l'acte, alors, à l'instant où l'ordre est donné, le pouvoir de l'acte ordonné n'est pas encore créé. Les muʿtazilites y voient une obligation de l'impossible. Les ashʿarites répondent que le serviteur garde, au moment de l'ordre, le choix. C'est l'objet du chapitre « Obligation et pouvoir ; rétribution » ; on ne le traite pas ici.",
        },
        {
          b: "retenir",
          t: [
            "Le pouvoir ne peut précéder l'acte : l'objet du pouvoir existerait alors avant d'exister.",
            "Il ne peut le suivre : produire ce qui existe déjà est impossible.",
            "Il ne se lie qu'à un objet à la fois : c'est le point de désaccord entre ashʿarites et muʿtazilites.",
            "Ces arguments prennent la forme de réductions à l'absurde (khulf) ; leurs prémisses sont contestées.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 4
    {
      id: "savoir",
      titre: "Créer suppose de savoir : l'argument du détail",
      blocs: [
        {
          b: "p",
          t: "Al-Ījī avance un second argument pour montrer que l'homme ne crée pas ses actes. Il le reprend à al-Rāzī (*al-Maṭālib*, 9/85 ; *al-Arbaʿīn*, 1/25), qui y ajoute des preuves scripturaires et cinq arguments, contre deux chez al-Ījī. Il a une forme logique simple : un *modus tollens*.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "¬q"],
          conclusion: "¬p",
          legende: "$p$ : l'homme crée son acte. $q$ : l'homme connaît tous les détails de son acte. Si l'homme créait son acte, il en connaîtrait tous les détails ; or il ne les connaît pas ; donc il ne le crée pas. La forme est valide. Il faut donc établir deux choses : la fausseté de $q$, et le lien $p → q$. La source écrit « promesse » pour « prémisse » : c'est une faute de traduction.",
        },
        { b: "h", t: "Établir « il ne connaît pas les détails »" },
        {
          b: "p",
          t: "Première preuve : les mouvements d'un dormeur ont une forme et une quantité que l'agent ignore. Elle est faible, et la thèse le note : le mouvement du dormeur est involontaire, alors que l'argument vise les actes volitionnels. À signaler comme point faible.",
        },
        {
          b: "p",
          t: "Seconde preuve, plus solide : l'argument atomiste. Selon la majorité des théologiens, les corps se composent de particules indivisibles (*jawhar fard*), et l'espace, le temps et le mouvement sont discontinus. Un mouvement lent de la main traverse donc un nombre fini de positions successives (*sakanāt*) ; personne ne les dénombre. Donc personne ne connaît tous les détails de son acte. L'atomisme du kalām est présenté dans « Création du monde : ḥudūth et qidam ».",
        },
        { b: "h", t: "Établir « créer exige de connaître »" },
        {
          b: "liste",
          num: true,
          items: [
            "La quantité d'un acte (plus petite ou plus grande) est une parmi des possibles.",
            "Qu'elle soit telle et pas autre vient de l'intention, c'est-à-dire du choix.",
            "Le choix exige la connaissance de ce qu'on choisit.",
            "Donc produire un acte avec ses détails exige de connaître ces détails.",
          ],
        },
        {
          b: "p",
          t: "Al-Jurjānī tient cette implication pour évidente (*badīhī*, *Sharḥ*, 8/166). Les muʿtazilites la contestent : pour eux, créer ne demande pas de connaître tout le détail ; on produit un geste sans dénombrer ses étapes. C'est la prémisse sensible. On peut aussi se demander si l'argument ne prouve pas trop : un cuisinier ne connaît pas non plus chaque réaction chimique du plat qu'il prépare, et il en est pourtant l'auteur. La réponse ashʿarite est que l'auteur au sens fort, celui qui fait exister, doit tout connaître de ce qu'il fait exister ; le cuisinier, lui, ne fait que disposer des causes.",
        },
        {
          b: "rem",
          titre: "Ce que l'argument montre et ce qu'il ne montre pas",
          t: "Il va de l'absence de savoir à l'absence d'agentivité au sens de créateur : seul Dieu, omniscient et omnipotent, est l'agent véritable. Il ne dit rien de la responsabilité de l'homme, qui reste à fonder autrement (section 8). Il touche aussi au vocabulaire de la volonté : « Âme et volonté dans la tradition islamique » en donne la version psychologique (le savoir comme condition du choix).",
        },
        {
          b: "retenir",
          t: [
            "Modus tollens : si l'homme créait son acte, il en connaîtrait les détails ; il ne les connaît pas.",
            "Preuve du dormeur : faible (mouvement involontaire). Preuve atomiste : positions successives ignorées de l'agent.",
            "L'implication (créer suppose connaître) est la prémisse que les muʿtazilites contestent.",
            "L'argument est repris d'al-Rāzī, qui le développe davantage.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 5
    {
      id: "kasb",
      titre: "Le kasb : l'acquisition",
      blocs: [
        {
          b: "p",
          t: "Si Dieu crée l'acte, que reste-t-il à l'homme ? La réponse ashʿarite est le **kasb**, que l'on traduit par « acquisition ». Sa place dans les trois grandes positions est expliquée dans « Contrainte et choix : positions et débats ottomans » ; on s'attache ici à sa forme chez al-Ījī, à ses images et à ses objections.",
        },
        {
          b: "def",
          titre: "kasb (iktisāb)",
          t: "Le **kasb** est la part de l'homme dans un acte que Dieu crée. Dans sa forme la plus simple : Dieu crée dans l'homme le pouvoir contingent, puis crée l'acte avec Son propre pouvoir ; l'homme « acquiert » l'acte. Le mot arabe *kasaba* signifie amasser, se procurer une provision (*Lisān al-ʿArab*). Al-Ījī ne dit pas expressément qu'il suit la théorie du kasb, mais il en garde les deux éléments essentiels : la création des actes par le pouvoir divin et l'inefficacité du pouvoir humain.",
        },
        {
          b: "p",
          t: "Le Coran emploie la racine et en tire les mots de la responsabilité. Le verset 6:164 en est un exemple, avec la formule « chaque âme n'acquiert qu'à son détriment ».",
        },
        {
          b: "rem",
          titre: "Un verset de la racine k-s-b",
          t: "« وَلَا تَكْسِبُ كُلُّ نَفْسٍ إِلَّا عَلَيْهَا وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ » (Coran 6:164, extrait). Traduction : « Chaque âme n'acquiert qu'à son détriment, et nul ne portera le fardeau d'autrui. » / « وَمَن يَكْسِبْ إِثْمًا فَإِنَّمَا يَكْسِبُهُۥ عَلَىٰ نَفْسِهِۦ » (Coran 4:111, extrait). Traduction : « Quiconque commet un péché ne le commet qu'à son propre détriment. » / Les versets 2:286 et 74:38, qui emploient la même racine, sont cités dans « Contrainte et choix : positions et débats ottomans ».",
        },
        {
          b: "histoire",
          titre: "Qui a employé le mot en premier ?",
          t: "La tradition du kalām tient al-Ashʿarī pour le premier à avoir employé *kasb* pour le rôle de l'homme. H. A. Wolfson (*The Philosophy of the Kalam*, 1976, p. 674) cherche pourtant trois théories du kasb avant lui, qu'il attribue à Ḍirār, al-Najjār et al-Shaḥḥām. Sans trancher, retiens que le mot est ancien, et que la doctrine d'al-Ashʿarī en est la forme qui est restée. Des chercheurs occidentaux l'ont rapprochée de l'**occasionnalisme**, présenté par Majid Fakhry (*Islamic Occasionalism and Its Critique by Averroes and Aquinas*, 1958) comme la croyance en l'efficacité exclusive de Dieu ; les deux doctrines partagent l'omniprésence du pouvoir divin, et le rapprochement est étudié dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        { b: "h", t: "L'image du potier" },
        {
          b: "ex",
          titre: "Le client et le potier (al-Ghazālī, rapporté par Wolfson)",
          t: "Un homme entre dans une poterie. Il voit le potier façonner l'argile et commande un pot d'une forme et d'une taille précises. Le potier le fabrique selon ces indications ; le client le paie et l'emporte. Le pot est son acquisition et légalement sa propriété, mais il est la création du potier. / Transposé : l'homme « commande » ses actes, Dieu les crée selon la commande, et l'homme en répond.",
        },
        {
          b: "p",
          t: "L'image rend la doctrine plausible, mais elle a deux limites. Elle présente le kasb comme un simple choix de la commande, alors qu'il est plus général : al-Būṭī écrit que le kasb est plus étendu que le choix de l'intention, car le choix peut n'être qu'une inclination sans exécution. Et elle fait de la commande un acte efficace sur le potier, ce que le kasb ne peut dire : le pouvoir de l'homme ne commande à rien. Elle s'adapte mieux au modèle māturīdite d'une volonté partielle (section 6).",
        },
        { b: "h", t: "Les objections : un mot, ou une chose ?" },
        {
          b: "p",
          t: "La doctrine est réputée obscure : on dit d'une chose très mystérieuse qu'elle est « plus obscure que le kasb d'al-Ashʿarī ». Ibn al-Malāḥimī y voit une invention pour masquer le jabr. Le Qāḍī ʿAbd al-Jabbār l'attaque par un dilemme : le kasb ne peut être conçu ; et, s'il pouvait l'être, il serait rapporté à Dieu qui crée l'acte, non à l'homme, de sorte que les actes humains seraient privés d'aspects de valeur (*Sharḥ al-Uṣūl al-khamsa*, p. 332-333).",
        },
        {
          b: "p",
          t: "La difficulté se précise ainsi : le pouvoir contingent doit exister et s'associer à l'acte (*iqtirān*, al-Juwaynī), mais il n'a aucun effet. À quoi sert-il ? Ibn al-Malāḥimī (*al-Fāʾiq*, p. 185) la formule en dilemme.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Pour les ashʿarites, le kasb est un mouvement ou un repos associé à un pouvoir contingent dans le même lieu.",
            "Ce mouvement a été produit par ce pouvoir (a), ou bien il en a reçu une propriété (b).",
            "Les ashʿarites refusent (a) et (b) : il est « kasb » par la seule association de temps et de lieu.",
            "Ce qui est concevable (*maʿqūl*) d'un pouvoir, c'est d'avoir un effet, sur l'existence ou sur une propriété.",
            "Donc leur pouvoir est vidé de sens : le kasb n'ajoute rien au jabr.",
          ],
        },
        {
          b: "p",
          t: "La réponse ashʿarite est que la qualité de « kasb » vient précisément de l'association : le pouvoir n'est pas un producteur, il est la condition à laquelle Dieu a lié Sa création (al-Kirmānī parle d'une habitude, *ʿāda*, que Dieu a établie). Mais cette réponse laisse la prémisse 4 intacte, et c'est ce qui a poussé certains ashʿarites à modifier la doctrine (section suivante). Ibn al-Malāḥimī a raison sur un point : une doctrine qui donne un pouvoir sans effet doit dire à quoi il sert, sinon il ne reste que le mot.",
        },
        {
          b: "retenir",
          t: [
            "Kasb : Dieu crée le pouvoir contingent, puis l'acte ; l'homme acquiert l'acte.",
            "Potier : l'acte est l'acquisition de l'homme et la création de Dieu ; l'image néglige que le kasb est plus général que le choix.",
            "Objection de vacuité : si le pouvoir ne produit ni l'acte ni une propriété, il est sans contenu.",
            "Le Qāḍī : le kasb est inconcevable, ou rapporté à Dieu.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 6
    {
      id: "variantes",
      titre: "Trois variantes du kasb : Ashʿarī, Bāqillānī, Juwaynī",
      blocs: [
        {
          b: "p",
          t: "L'accusation qu'un pouvoir sans effet est inconcevable a conduit les ashʿarites à trois variantes de la théorie, selon le rôle qu'elles donnent au pouvoir humain. Elles forment une échelle d'efficacité croissante.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Al-Ashʿarī, la plupart des ashʿarites, al-Ījī", t: "Aucune efficacité. Le pouvoir est indispensable à ce que Dieu crée l'acte, mais ne fait rien exister et ne cause aucun attribut. Al-Kirmānī : il n'y a pas de cause efficace dans l'existence sauf Dieu ; Dieu a établi l'habitude de créer l'acte à ce moment ; l'acte est créé par Dieu et acquis par le serviteur." },
            { titre: "2. Al-Bāqillānī, et les māturīdites par rapprochement", t: "Efficacité sur la qualification de l'acte, non sur son existence. L'existence de l'acte vient du pouvoir divin ; son caractère d'obéissance ou de désobéissance, du pouvoir humain." },
            { titre: "3. Al-Juwaynī (al-ʿAqīda al-Niẓāmiyya)", t: "Efficacité complète : le pouvoir humain fait exister son objet. Mais ce pouvoir est lui-même créé par Dieu, de sorte que l'acte reste, en dernière analyse, celui de Dieu." },
          ],
        },
        { b: "h", t: "Al-Bāqillānī : la division du travail" },
        {
          b: "p",
          t: "Al-Bāqillānī (m. 403/1013) est le premier ashʿarite à avoir tenté de rendre le kasb plus plausible. Selon al-Ījī (*Mawāqif*, p. 312) et al-Rāzī (*Maṭālib*, 9/10), le pouvoir divin agit sur l'**origine** (*aṣl*) de l'acte, le pouvoir du serviteur sur son **caractère** : obéissant ou désobéissant. Le mouvement obéissant et le mouvement désobéissant ont la même essence et des attributs différents. L'essence et l'existence du mouvement sont dues au pouvoir de Dieu ; l'attribut, au pouvoir du serviteur, et c'est lui qu'on appelle kasb.",
        },
        {
          b: "ex",
          titre: "Aller à la mosquée, aller voler",
          t: "Deux hommes parcourent la même distance du même pas : l'un va prier, l'autre va voler. Physiquement, les deux mouvements se ressemblent. La différence morale n'est pas dans le mouvement, mais dans sa qualité d'obéissance ou de désobéissance. Pour al-Bāqillānī, c'est cette qualité, et non le mouvement, que produit le pouvoir humain. Dieu fait que le mouvement existe ; l'homme fait qu'il soit un acte de désobéissance.",
        },
        {
          b: "p",
          t: "Cette variante a un prix. L'obéissance et la désobéissance sont-elles des attributs **réels**, existants, produits par l'homme ? Les textes d'al-Ījī et d'al-Rāzī ne le disent pas. Al-Fanārī, glossateur du *Sharḥ al-Mawāqif*, répond que ce sont des **êtres de raison** (*amr iʿtibārī*) qui découlent de la conformité de l'acte à l'ordre divin ; il n'y a donc pas lieu d'en faire l'effet du pouvoir humain. En effet, y voir un effet réel serait admettre une efficacité que la majorité des ashʿarites refusent.",
        },
        { b: "h", t: "Les māturīdites : une volonté partielle" },
        {
          b: "p",
          t: "La plupart des māturīdites disent que Abū Manṣūr al-Māturīdī (m. 333/944, Samarcande) partage la position de Bāqillānī (al-Nakishbandī, *Wāfī al-bayān*). Chez eux, le kasb tourne autour de la **volonté partielle** (*irāda juzʾiyya*) : l'homme ne crée rien, mais son pouvoir peut avoir un effet sur des relations (*nisab*) et des attributions (*iḍāfāt*), sans produire de réalité existante. Les deux positions ne sont pas identiques (le foyer n'est pas le même : le pouvoir chez Ashʿarī et Bāqillānī, la volonté chez les māturīdites), mais elles se rejoignent sur un point : une efficacité sur ce qui n'est pas un existant. D'où le rapprochement avec l'objection d'al-Fanārī : cette efficacité est un être de raison. L'exemple du potier s'adapte mieux ici, puisque l'homme « demande » ses actes par sa volonté partielle. La source en est le *Talwīḥ* de Taftāzānī (p. 324-332). Sur la voie māturīdite des Ottomans, voir « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Al-Juwaynī : l'efficacité complète" },
        {
          b: "p",
          t: "Al-Juwaynī (m. 478/1085) est le seul ashʿarite à défendre une pleine efficacité du pouvoir humain (*al-ʿAqīda al-Niẓāmiyya*, p. 192) : le pouvoir est créé par Dieu, et son objet advient absolument par ce pouvoir. L'acte reste pourtant attribué à Dieu, qui a créé et ordonné ce pouvoir : on dit que Dieu a créé l'acte puisqu'Il a créé le pouvoir qui le produit. Daniel Gimaret (*Théories de l'acte humain en théologie musulmane*, Vrin, 1980) résume : le pouvoir est véritable, mais créé par Dieu, et par cet intermédiaire l'acte est acte de Dieu.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "$p$ : l'homme a un pouvoir. $q$ : ce pouvoir a une efficacité. La première prémisse est celle de Juwaynī : un pouvoir sans effet n'est pas un pouvoir (al-Shahrastānī, *al-Milal*, 1/85). La forme est un *modus ponens* ; la discussion porte sur la première prémisse, que les ashʿarites majoritaires nient : pour eux, un pouvoir sans effet est un pouvoir, seulement un pouvoir de concomitance. Juwaynī estime que nier le pouvoir est refusé par la raison, mais qu'affirmer un pouvoir sans effet revient à le nier.",
        },
        {
          b: "p",
          t: "Ce n'est pas la thèse muʿtazilite : le pouvoir humain de Juwaynī est créé et ne rend pas l'homme créateur autonome. La thèse note aussi que dans l'*Irshād* (p. 209) le même auteur nie l'efficacité du pouvoir contingent, parce que la lui accorder violerait la foi en un Seigneur tout-puissant. L'écart entre les deux textes est traité à la section suivante.",
        },
        {
          b: "rem",
          titre: "Lecture de la tradition",
          t: "Al-Shahrastānī (m. 548/1153), auteur du *Milal wa-l-niḥal* et de la *Muṣāraʿat al-falāsifa*, rapporte la position de Juwaynī. Wolfson soupçonne chez Juwaynī l'emprunt d'un principe des philosophes, pour échapper à l'absurdité d'une contrainte totale. La thèse objecte, par la chronologie, que les termes philosophiques n'entrent dans le kalām qu'après lui, et que Shahrastānī le suit ; la datation du moment où la philosophie entre dans le kalām est elle-même discutée. Retiens que le débat est historique : on peut décrire la position de Juwaynī sans trancher l'influence.",
        },
        {
          b: "retenir",
          t: [
            "Trois variantes : aucune efficacité (Ashʿarī, al-Ījī) ; efficacité sur la qualification (Bāqillānī, et les māturīdites par rapprochement) ; efficacité complète mais déléguée (Juwaynī).",
            "Chez Bāqillānī, Dieu fait exister l'acte, le serviteur le fait obéissant ou désobéissant.",
            "Al-Fanārī : cette qualité est un être de raison ; chez les māturīdites, l'effet porte sur des relations.",
            "Juwaynī : un pouvoir sans effet n'est pas un pouvoir ; mais le pouvoir est créé, donc l'acte reste divin.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 7
    {
      id: "juwayni-motif",
      titre: "Juwaynī a-t-il changé d'avis ? Le motif et la volonté sans motif",
      blocs: [
        { b: "h", t: "Deux textes qui se contredisent" },
        {
          b: "p",
          t: "L'*Irshād* de Juwaynī (p. 209) nie l'efficacité du pouvoir contingent ; la *Niẓāmiyya* (p. 192) l'affirme. Deux explications sont avancées. (a) Il a changé d'avis : mais la *Niẓāmiyya* est tardive, et nous ne connaissons pas les dates exactes de ses autres ouvrages de kalām, de sorte que la preuve manque. (b) Il a voulu expliquer le kasb de façon simple, dans un livre offert au vizir Niẓām al-Mulk (m. 485/1092), protecteur des ashʿarites, sans imposer la partie la plus difficile de la doctrine. Al-Siyālkūtī et le commentateur du *Maqāṣid* contestent même l'attribution de la position efficace à Juwaynī.",
        },
        {
          b: "ex",
          titre: "Exercice de méthode",
          t: "Devant deux textes d'un même auteur qui se contredisent, énumère des hypothèses avant de choisir : évolution doctrinale ; adaptation au public ; différence de genre (manuel contre traité) ; erreur de transmission. Ici, les deux premières sont avancées ; aucune n'est établie.",
        },
        { b: "h", t: "Du pouvoir au motif" },
        {
          b: "p",
          t: "Ce que nous avons vu concerne le pouvoir. Al-Ījī avance un second argument, de type différent : celui du **motif**. Il le reprend d'al-Rāzī, mais en ne le tenant pas pour sa doctrine. Le principe du prépondérant, la notion de *murajjiḥ* et la distinction entre motif et prépondérant sont étudiés dans « Nécessaire, possible, cause et Dieu comme Être nécessaire » ; voici la reconstruction qu'en donne al-Ījī pour les actes humains (*Mawāqif*, p. 312).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Si le serviteur crée son acte, il peut le faire comme l'omettre.",
            "Faire plutôt qu'omettre suppose un prépondérant.",
            "Ce prépondérant ne vient pas de l'homme : il faudrait un prépondérant pour ce prépondérant, et la régression serait infinie.",
            "Il est donc créé par Dieu.",
            "Une fois ce prépondérant posé, l'acte devient nécessaire.",
            "Donc l'homme n'est pas le créateur autonome de son acte.",
          ],
        },
        {
          b: "p",
          t: "L'argument est une réduction à l'absurde de la thèse muʿtazilite par le principe du prépondérant et le refus de la régression. Il sert d'abord à contester l'autonomie : sa version morale, avec le dilemme « contraint ou arbitraire », est dans « Al-Ījī : la raison ne fonde pas la valeur ».",
        },
        { b: "h", t: "Le dāʿī : sens et généalogie" },
        {
          b: "def",
          titre: "dāʿī (motif)",
          t: "*Dāʿī* est le nom d'agent de *daʿā*, appeler : selon Ibn Fāris (m. 395/1004, *Muʿjam maqāyīs al-lugha*), faire que quelque chose incline vers soi. En théologie, le **motif** est ce qui appelle l'agent à agir ou à s'abstenir, par exemple ce qui fait pencher le mouvement de la main de Zayd plutôt que son omission. On traduit parfois par « volonté décisive », ce qui est une manière de désigner le motif qui emporte la décision.",
        },
        {
          b: "p",
          t: "La thèse du motif nécessitant n'est pas neuve avec Rāzī. Abū l-Ḥusayn al-Baṣrī, muʿtazilite, l'avait formulée (rapporté par al-Rāzī, *Arbaʿīn*, p. 319) : l'acte ne peut exister sans motif ; si le motif est également partagé, l'acte est impossible ; si le motif penche de l'autre côté, il l'est a fortiori ; donc le motif qui penche rend l'acte nécessaire. Al-Ījī vise cette thèse en ses partisans. La source présente Rāzī comme « le premier ashʿarite » à avoir présenté le dāʿī : cela peut signifier le premier à l'intégrer à la théorie ashʿarite de la création des actes ; l'attribution d'une priorité demande donc de la prudence.",
        },
        { b: "h", t: "Rāzī : le motif contraignant" },
        {
          b: "p",
          t: "La théorie d'al-Rāzī est étudiée dans « La théorie de l'action humaine de Rāzī » ; voici seulement ce que la lecture d'al-Ījī exige. Le principe d'al-Ashʿarī dont il part est : Dieu est le seul agent efficace. Il l'étend à la volonté. Le motif est créé par Dieu dans le cœur du serviteur, et l'acte s'ensuit. Sa formule : *al-insān majbūr fī ṣūrat mukhtār*, « l'homme est contraint sous l'apparence de celui qui choisit » (*Maṭālib*, 9/25 ; traduction de Shihadeh, *The Teleological Ethics of Fakhr al-Dīn al-Rāzī*, Brill, 2006).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout possible qui existe a besoin d'une cause qui fait prévaloir son existence sur sa non-existence (al-Taftāzānī, *Sharḥ al-Maqāṣid*, 1/481).",
            "Les actes humains sont des possibles (tous en conviennent).",
            "Donc ils ont besoin d'une cause efficiente : ici, le motif complet.",
            "Admettre un acte sans motif suffisant reviendrait à admettre un possible sans cause, et ruinerait la preuve de l'existence de Dieu par le besoin du possible (al-Jurjānī, *Sharḥ*, 8/167 ; al-Kirmānī).",
          ],
        },
        {
          b: "rem",
          titre: "Contraint, mais responsable",
          t: "Al-Rāzī tient les deux : le pouvoir contingent, joint au motif spécifique, rend l'acte nécessaire ; Dieu crée l'un et l'autre ; l'homme est pourtant le véritable agent, puisque la cause efficiente est son pouvoir et son motif ; et tous les actes existent par la prédestination (*Maṭālib*, 3/73). La prémisse « l'acte est à lui parce que pouvoir et motif sont en lui » ne suffit pas à fonder la responsabilité si l'homme ne choisit pas ses causes : c'est l'objection moderne de la conséquence (Peter van Inwagen, *An Essay on Free Will*, 1983) : ce qui suit nécessairement de causes qui ne dépendent pas de nous ne dépend pas de nous non plus. Elle est reprise, avec le compatibilisme, dans « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Deux sortes de motifs, l'universel et le particulier" },
        {
          b: "cartes",
          items: [
            { titre: "(a) Les états du cœur", t: "Idées, désirs, inclinations. Ils naissent dans le cœur, ne sont pas créés immédiatement par Dieu, et ne nécessitent pas l'acte à eux seuls." },
            { titre: "(b) Le motif décisif", t: "Créé directement par Dieu, il tranche un côté de l'acte. Les états originés du cœur culminent en lui (*Maṭālib*, 3/61). Seul ce motif nécessite." },
          ],
        },
        {
          b: "p",
          t: "On distingue encore le motif **universel** (*kullī*), qui engendre nécessairement des motifs particuliers, et le motif **particulier** (*juzʾī*). Le désir de rendre visite à un ami engendre les motifs particuliers de choisir la route et les moyens. Mais un motif particulier peut naître seul : mouvoir un doigt à tel instant, selon telle mesure (*Maṭālib*, 3/62). Le schéma est : états du cœur, puis motif décisif créé par Dieu, puis acte nécessaire.",
        },
        { b: "h", t: "Ce qu'al-Ījī refuse : la volonté sans motif" },
        {
          b: "p",
          t: "Al-Jurjānī (*Sharḥ*, 8/171) précise le but d'al-Ījī : réfuter l'**autonomie** (*istiqlāl*) du serviteur, non défendre le jabr. Il emploie deux voies : l'inefficacité du pouvoir créé, authentiquement ashʿarite, et l'argument du motif, emprunté à Rāzī et employé « pour la discussion » (*jadalan*). Le texte même le montre : al-Ījī admet que la volonté peut faire pencher sans bénéfice prépondérant ni inclination. Il en donne deux exemples, celui de l'homme qui fuit un lion et choisit l'une de deux routes, et celui de l'assoiffé devant deux coupes rigoureusement identiques (*Mawāqif*, p. 149). Les cas d'indifférence parfaite, leurs parallèles chez Aristote, al-Ghazālī et Buridan, et la distinction entre prépondérance sans motif et prépondérance sans prépondérant, sont exposés dans « Nécessaire, possible, cause et Dieu comme Être nécessaire », section « L'indifférence » ; ne les répète pas. Notons seulement la note de la source : le texte français parle d'un fuyard devant un lion, alors que la tradition cite les deux routes égales ; le détail est à contrôler dans les *Mawāqif*.",
        },
        {
          b: "p",
          t: "Ce que cet exemple apporte à notre sujet : il atteste que, pour al-Ījī, la volonté suffit à faire pencher. Ce n'est pas un hasard : le prépondérant est la volonté elle-même, et non un motif extérieur. Il garde donc le principe du prépondérant, qui est nécessaire à la preuve de Dieu, et en retire le motif, qui seul menace la liberté.",
        },
        { b: "h", t: "L'objection d'al-Jurjānī et ses issues" },
        {
          b: "p",
          t: "Si la volonté suffit à prépondérer, que dire de deux volontés exactement égales, portant sur deux objets, dont une seule se réalise ? Pourquoi celle-là ? Al-Jurjānī (*Sharḥ*, 3/159-160) examine trois réponses, qu'on peut présenter comme un dilemme sans issue évidente.",
        },
        {
          b: "cartes",
          items: [
            { titre: "(1) Une autre volonté", t: "Elle déplace la question vers la cause de cette volonté, puis la suivante : régression à l'infini." },
            { titre: "(2) L'une l'emporte sans cause", t: "Prépondérance sans prépondérant : une impossibilité logique, par le principe même qu'on veut garder." },
            { titre: "(3) Une volonté unique à plusieurs attachements", t: "La plus plausible : il n'y a pas deux volontés, mais une volonté à plusieurs rattachements. L'objection se déplace alors vers les attachements." },
          ],
        },
        {
          b: "p",
          t: "Les attachements ne sont pas des existants, mais des êtres de raison. Al-Siyālkūtī admet pour eux une régression à l'infini, et l'existence sans cause d'un être de raison, qu'il juge « tout à fait ferme » : la possibilité de l'existence sans cause d'un être de raison n'implique pas celle du contingent sans cause. Al-Rāzī refuse la régression même dans l'être de raison (*Maṭālib*, 1/151). Le prix est clair : on sauve la volonté libre en la déclarant en partie mentale, ce qui prépare la synthèse de la dernière section.",
        },
        {
          b: "retenir",
          t: [
            "Argument du motif : l'acte exige un prépondérant ; il ne vient pas de l'homme (régression) ; donc de Dieu, et l'acte devient nécessaire.",
            "Rāzī : le motif décisif est créé par Dieu ; états du cœur d'une part, motif décisif de l'autre ; universel et particulier.",
            "Al-Ījī l'emploie pour la discussion ; il garde le prépondérant, refuse le motif, et accepte la volonté sans motif.",
            "Objection d'al-Jurjānī : deux volontés égales ; réponse : une volonté unique à plusieurs attachements, êtres de raison.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 8
    {
      id: "science",
      titre: "La science divine, le choix et la responsabilité",
      blocs: [
        { b: "h", t: "Une science qui révèle" },
        {
          b: "p",
          t: "Le problème de la prescience est étudié, avec ses réponses ottomanes et la logique modale de la nécessité, dans « Contrainte et choix : positions et débats ottomans » (section « La science divine »). Voici seulement ce qu'en dit al-Ījī, à propos du plus bas degré de l'obligation au-delà de la capacité, où une action serait impossible parce que Dieu en a su, voulu ou annoncé la non-existence.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu sait de toute éternité que x ne croira pas, et Il lui ordonne pourtant de croire.",
            "Ce que Dieu sait ne peut manquer d'arriver.",
            "Le pouvoir de x est créé avec l'acte et ne porte pas sur l'acte contraire.",
            "Donc x n'a pas de pouvoir sur la foi au moment où elle lui est ordonnée, et il est obligé au-delà de sa capacité.",
          ],
        },
        {
          b: "p",
          t: "La prémisse 2 est le nœud : la thèse note qu'elle revient à la question du libre arbitre et de la prescience, qu'elle ne traite pas (renvoi à William Lane Craig, *Divine Foreknowledge and Human Freedom*, Brill, 1991). Le point que les ashʿarites opposent est que la science divine est **révélatrice** (*kāshifa*) et non **efficiente** (*muʾaththira*) : elle suit son objet (*maʿlūm*) et s'y rapporte, sans le changer. Al-Ghazālī (*al-Iqtiṣād*, p. 168) : la science suit le connu et ne l'affecte ni ne le modifie ; al-Rāzī y consacre dix arguments (*Maṭālib*, 9/49). Si l'acte avait été autre, la science aurait été autre.",
        },
        {
          b: "rem",
          titre: "Une erreur de portée",
          t: "Confondre « nécessaire parce que su » avec « su parce que se produisant » est la faute classique du fatalisme : de la nécessité de la conséquence, □(*Sp → p*), on ne tire pas *Sp → □p*. La distinction est expliquée dans la logique « Logique modale » (« Les arguments modaux »). Il est vrai que la thèse n'attribue pas à al-Ījī une déclaration explicite sur ce point : c'est une lecture, compatible avec ce que disent les ashʿarites en général.",
        },
        {
          b: "p",
          t: "Chez Juwaynī, la réponse prend la forme suivante : Dieu a voulu des humains ce qu'Il savait qu'ils choisiraient, sans leur ôter le pouvoir ni les empêcher de suivre la guidance ; la Loi est donc justement imposée, et l'homme est un « agent libre » (*fāʿil mukhtār*, expression fréquente selon Gimaret). La prémisse implicite est que connaître un choix n'est pas le causer.",
        },
        { b: "h", t: "Le pouvoir éphémère et l'ordre" },
        {
          b: "p",
          t: "Seconde partie du degré le plus bas : le pouvoir est un accident non rémanent, qui coexiste avec l'acte et ne porte pas sur deux contraires. Al-Siyālkūtī objecte que, si c'était un obstacle, toute obligation serait au-delà de la capacité, puisque le pouvoir accompagne l'acte et que l'ordre le précède. La réponse d'al-Ījī est que cela n'entraîne ni l'impossibilité du taklīf ni un qubḥ divin, car le sujet garde le choix. L'étude des trois degrés est dans « Obligation et pouvoir ; rétribution ».",
        },
        { b: "h", t: "Le choix, preuve de l'expérience" },
        {
          b: "p",
          t: "Quel est alors le fondement de la responsabilité ? Les premiers ashʿarites, selon la thèse, ne discutaient pas du libre arbitre au sens moderne : ils discutaient du pouvoir et de son efficacité, mesure de l'agence dans le monde médiéval. Cela ne prouve pas qu'ils niaient le choix. Ibn al-Wazīr, auteur yéménite du XVe siècle (*Īthār al-ḥaqq ʿalā l-khalq*), pense qu'ils n'en parlaient pas parce que c'est évident : nos actes dépendent de nos intentions, de nos motifs et de nos choix. Il tient le jabr pour la doctrine d'al-Rāzī, non d'al-Ashʿarī. À présenter comme thèse d'un auteur, non comme un fait établi.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ashʿarī", t: "Preuve par la distinction : le mouvement volontaire et le mouvement involontaire sont créés par Dieu l'un et l'autre, mais dans le premier l'agent use de son pouvoir et de son choix (*al-Lumaʿ*, p. 71 ; al-Shahrastānī, *Milal*, 1/84)." },
            { titre: "Al-Bāqillānī", t: "Quiconque a l'esprit sain distingue la main secouée par la fièvre de la main mue par le choix (*al-Inṣāf*, p. 44). Cette distinction fonde le choix, même si le pouvoir est peu efficace." },
            { titre: "Al-Juwaynī", t: "Il affirme le choix (*ikhtiyār*) ; l'homme est un agent libre ; la science divine n'abolit pas la liberté." },
          ],
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "p"],
          conclusion: "q",
          legende: "$p$ : nous distinguons le mouvement voulu du tremblement subi. $q$ : le choix existe. Ce schéma est celui de la preuve par la distinction : dans les deux cas Dieu crée le mouvement, donc la différence tient à l'usage délibéré du pouvoir, qui suppose pouvoir et choix. La forme est valide ; la discussion porte sur la première prémisse : un adversaire peut dire que la différence vient d'une autre cause que le choix.",
        },
        {
          b: "p",
          t: "Muḥammad Zāhid al-Kawtharī (m. 1371/1952) a défendu al-Ashʿarī contre l'accusation de déterminisme et polémiqué contre Muṣṭafā Ṣabrī, qui défendait une position proche de celle d'al-Rāzī ; il tient al-Rāzī pour le premier à imputer le jabr à l'ashʿarisme (voir aussi « Contrainte et choix : positions et débats ottomans », section « Critiques de l'approche philosophico-soufie »). Retiens le bilan : les anciens ashʿarites (Ashʿarī, Bāqillānī, Juwaynī) divergent sur le degré d'efficacité du pouvoir créé, et concordent sur l'existence du choix. Al-Rāzī est, selon cette lecture, le premier ashʿarite à avoir éliminé le choix.",
        },
        { b: "h", t: "La définition de la liberté en jeu" },
        {
          b: "p",
          t: "La thèse mesure cet enjeu au compatibilisme. Selon la lecture traditionnelle que rapporte Robert Kane (*The Oxford Handbook of Free Will*, 2002), être libre est (1) avoir le pouvoir de faire ce que l'on veut, choisit ou désire, et (2) ne subir aucune contrainte ni obstacle ; et le compatibilisme est la thèse que déterminisme et libre arbitre ne s'opposent pas. Pour les muʿtazilites, le pouvoir efficace est la condition de l'autonomie. Pour al-Ījī, la responsabilité tient au choix et non à l'efficacité. Voir, pour le déterminisme dur, le compatibilisme et le libertarisme, « Contrainte et choix : positions et débats ottomans », section « Libre arbitre : les arguments ». Cette définition a le mérite de la précision et la limite de la question de l'origine du choix, qu'on retrouve plus loin.",
        },
        {
          b: "p",
          t: "Il faut ajouter une précision sur la lecture de la thèse : le chapitre « Obligation au-delà de la capacité » ne veut pas que Dieu soit injuste. Le raisonnement est le suivant : Dieu crée nos actes ; nous les choisissons librement ; nous en sommes responsables. Les muʿtazilites objectent qu'il faut l'autonomie complète. La réponse ashʿarite est que la responsabilité demande un pouvoir existant et un choix, non un pouvoir efficace. Ce que l'on appelle chez eux « devoir implique pouvoir » est pris dans une version faible (le pouvoir doit exister), alors que les muʿtazilites l'entendent en version forte (le pouvoir doit être efficace).",
        },
        { b: "h", t: "Une synthèse : le choix comme être de raison" },
        {
          b: "p",
          t: "Dernière étape de la thèse : al-Ījī aurait concilié responsabilité éthique et omnipotence divine en faisant du choix humain un **être de raison** (*amr iʿtibārī*), qui peut exister sans entrer en concurrence avec le pouvoir omnipotent. Reconstruisons.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout ce qui est réel (existant hors de l'esprit) est créé par Dieu.",
            "Le choix est un être de raison, non un existant extérieur.",
            "Donc le choix n'est pas créé de la même manière que les actes : il peut être libre sans limiter l'omnipotence.",
            "Donc affirmer l'inefficacité du pouvoir et l'existence du choix ne prouve ni notre autonomie ni la ruine de notre responsabilité.",
          ],
        },
        {
          b: "piege",
          titre: "Une lecture de l'auteur, non un texte d'al-Ījī",
          t: "La thèse esquisse cette synthèse en s'appuyant sur le fait que la prépondérance est un être de raison chez al-Jurjānī et que les attachements de la volonté le sont aussi (section précédente) ; mais elle ne l'établit pas comme doctrine explicite d'al-Ījī. Ne la présente pas comme sa position déclarée.",
        },
        {
          b: "p",
          t: "L'objection principale est directe : si le choix n'est qu'un être de raison, comment fonde-t-il une responsabilité réelle ? Une conséquence réelle (récompense, châtiment) peut-elle dépendre d'une chose qui n'existe que dans la pensée ? La défense possible est que la qualification morale est elle-même une relation (obéissance, désobéissance), et que ce qui fonde l'imputation est un rapport, non une chose. La question reste ouverte, et la thèse elle-même le reconnaît en parlant d'ambiguïté du kasb : il exige un pouvoir créé et nie ensuite son efficacité.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Position 1 : le pouvoir créé est inefficace", t: "La vraie position d'al-Ījī, authentiquement ashʿarite." },
            { titre: "Position 2 : le motif contraignant", t: "Position d'emprunt, polémique, venue d'al-Rāzī." },
            { titre: "Position 3 : une volonté qui prépondère sans motif", t: "Ce que l'on retient d'al-Ījī lui-même, avec le choix qui accompagne le kasb." },
          ],
        },
        {
          b: "retenir",
          t: [
            "La science divine est révélatrice : elle suit son objet. Confondre nécessité de la conséquence et nécessité du conséquent est une faute de portée.",
            "Les anciens ashʿarites divergent sur l'efficacité, mais affirment tous le choix ; le jabr est attribué par Kawtharī et Ibn al-Wazīr à Rāzī.",
            "Chez al-Ījī, la responsabilité repose sur le choix, non sur l'efficacité du pouvoir.",
            "La synthèse par l'être de raison est une lecture de l'auteur de la thèse ; son objection : un être de raison fonde-t-il une responsabilité réelle ?",
          ],
        },
      ],
    },
  ],
  exercices: [
    // ── niveau 1
    {
      id: "e01", niveau: 1, notions: ["enjeu"], type: "qcm",
      question: "Dans ce débat, que veut dire qu'un pouvoir est « efficace » ?",
      options: [
        o("Il fait passer de la non-existence à l'existence.", "C'est le sens précis retenu : produire, faire exister.", true),
        o("Il est fort et durable.", "L'efficacité n'est pas une question d'intensité ni de durée."),
        o("Il accompagne l'acte sans le produire.", "C'est la concomitance, l'inverse de l'efficacité."),
        o("Il est donné par Dieu.", "Tous les théologiens admettent que le pouvoir est donné par Dieu ; le débat est ailleurs."),
      ],
    },
    {
      id: "e02", niveau: 1, notions: ["enjeu"], type: "vraifaux",
      affirmation: "Pour al-Ījī, l'homme n'a aucun pouvoir.",
      juste: false,
      pourquoi: "Al-Ījī affirme un pouvoir créé, mais inefficace : il accompagne l'acte sans le faire exister. La négation de tout pouvoir est la thèse jabrite de Jahm b. Ṣafwān.",
    },
    {
      id: "e03", niveau: 1, notions: ["noncours"], type: "vraifaux",
      affirmation: "Le principe de non-concours interdit que deux personnes portent ensemble un meuble.",
      juste: false,
      pourquoi: "Le principe interdit un seul effet issu de deux causes efficaces entières, non la coopération : Zayd et ʿAmr peuvent unir leurs pouvoirs pour un même ouvrage.",
    },
    {
      id: "e04", niveau: 1, notions: ["kasb"], type: "qcm",
      question: "Dans l'analogie du potier, que représente le pot ?",
      options: [
        o("L'acte : acquis par l'homme, créé par Dieu.", "Le pot est l'acquisition et la propriété du client, mais la création du potier.", true),
        o("Le pouvoir de l'homme.", "Le pouvoir n'est pas l'objet fabriqué."),
        o("Le motif créé dans le cœur.", "Le motif n'intervient pas dans l'image."),
        o("La science divine.", "L'image ne parle pas de la science."),
      ],
    },
    {
      id: "e05", niveau: 1, notions: ["variantes"], type: "nombre",
      question: "Combien de variantes du kasb la thèse distingue-t-elle ?",
      reponse: 3,
      pourquoi: "Trois : al-Ashʿarī et la plupart (aucune efficacité), al-Bāqillānī (efficacité sur la qualification), al-Juwaynī (efficacité complète déléguée).",
    },
    {
      id: "e06", niveau: 1, notions: ["juwayni"], type: "vraifaux",
      affirmation: "Pour al-Juwaynī dans la Niẓāmiyya, le pouvoir humain est créé par Dieu et fait pourtant exister son objet.",
      juste: true,
      pourquoi: "C'est sa variante : efficacité complète, mais pouvoir créé par Dieu, donc l'acte reste en dernière analyse l'acte de Dieu.",
    },
    // ── niveau 2
    {
      id: "e07", niveau: 2, notions: ["concomitance"], type: "qcm",
      question: "Pourquoi, selon al-Ījī, le pouvoir ne peut-il exister avant l'acte ?",
      options: [
        o("Son objet existerait alors avant d'exister, ce qui est absurde.", "Un pouvoir ne va pas sans objet ; l'acte serait lié à un instant antérieur à lui-même.", true),
        o("Parce que Dieu l'a interdit.", "L'argument est rationnel, non scripturaire."),
        o("Parce que les accidents sont éternels.", "Les accidents sont, pour les ashʿarites, éphémères."),
        o("Parce que le pouvoir est une substance.", "C'est un accident."),
      ],
    },
    {
      id: "e08", niveau: 2, notions: ["noncours"], type: "qcm",
      question: "Qui accepte le principe qu'un objet de pouvoir ne relève pas de deux pouvoirs efficaces ?",
      options: [
        o("Les ashʿarites et les muʿtazilites, qui en tirent des conclusions opposées.", "Ibn al-Malāḥimī le rapporte des muʿtazilites ; al-Ījī l'emploie. La différence vient de ce qu'on place d'abord (omnipotence ou justice).", true),
        o("Seulement les ashʿarites.", "Les muʿtazilites l'acceptent aussi, avec d'autres conclusions."),
        o("Seulement les muʿtazilites.", "Les ashʿarites l'emploient dans leur argument."),
        o("Personne.", "Il est largement partagé, même si Abū l-Ḥusayn al-Baṣrī et al-Isfarāyīnī le refusent."),
      ],
    },
    {
      id: "e09", niveau: 2, notions: ["noncours"], type: "validite",
      premisses: ["p → q", "q → ¬r"], conclusion: "p → ¬r",
      consigne: "Soit p : l'acte est contingent ; q : il relève du pouvoir divin efficace ; r : il vient d'un pouvoir humain efficace. L'enchaînement des deux premières prémisses donne-t-il la conclusion ?",
    },
    {
      id: "e10", niveau: 2, notions: ["savoir"], type: "validite",
      premisses: ["p → q", "¬q"], conclusion: "¬p",
      consigne: "Soit p : l'homme crée son acte ; q : il en connaît tous les détails. Le schéma d'al-Ījī est-il valide ?",
    },
    {
      id: "e11", niveau: 2, notions: ["savoir"], type: "qcm",
      question: "Quelle est la preuve la plus faible de l'absence de connaissance des détails ?",
      options: [
        o("Les mouvements du dormeur.", "Ils sont involontaires, alors que l'argument vise les actes volitionnels.", true),
        o("L'argument atomiste.", "Il vise un mouvement volontaire lent, et il est plus solide."),
        o("L'argument du potier.", "Ce n'est pas une preuve de ce point."),
        o("Le consensus.", "Ce n'est pas la preuve invoquée."),
      ],
    },
    {
      id: "e12", niveau: 2, notions: ["kasb"], type: "vraifaux",
      affirmation: "Pour al-Būṭī, le kasb est exactement le choix de l'intention.",
      juste: false,
      pourquoi: "Il écrit que le kasb est plus général que le choix de l'intention, car le choix peut n'être qu'une inclination sans exécution.",
    },
    {
      id: "e13", niveau: 2, notions: ["variantes"], type: "qcm",
      question: "Que produit, pour Bāqillānī, le pouvoir du serviteur ?",
      options: [
        o("Le caractère d'obéissance ou de désobéissance du mouvement.", "Dieu agit sur l'origine de l'acte, le serviteur sur sa qualification.", true),
        o("L'existence du mouvement.", "Elle est due au pouvoir divin."),
        o("Rien du tout.", "C'est la variante d'al-Ashʿarī."),
        o("Le pouvoir de Dieu.", "Absurde dans cette doctrine."),
      ],
    },
    // ── niveau 3
    {
      id: "e07b", niveau: 3, notions: ["concomitance"], type: "vraifaux",
      affirmation: "Pour al-Ījī, le pouvoir peut survivre à l'acte, puisqu'un accident persiste.",
      juste: false,
      pourquoi: "Les accidents sont éphémères pour les ashʿarites, et un pouvoir efficace ne pourrait plus rien faire exister après l'acte : le pouvoir est concomitant, ni antérieur ni postérieur.",
    },
    {
      id: "e14", niveau: 3, notions: ["motif"], type: "qcm",
      question: "Quel est le sens du mot dāʿī ?",
      options: [
        o("Ce qui appelle l'agent à agir ou à s'abstenir : le motif.", "Nom d'agent de daʿā, appeler.", true),
        o("La cause efficiente de l'acte.", "Le motif fait pencher, il n'est pas l'efficience au sens du pouvoir."),
        o("Le pouvoir du serviteur.", "C'est la qudra."),
        o("Une sorte de savoir.", "Le motif peut résulter d'un savoir, mais n'est pas du savoir."),
      ],
    },
    {
      id: "e15", niveau: 3, notions: ["motif"], type: "vraifaux",
      affirmation: "Pour al-Ījī, un acte volontaire peut être sans prépondérant.",
      juste: false,
      pourquoi: "Il garde le principe du prépondérant : il n'y a pas de possible sans cause. Il nie le motif, et la volonté elle-même tient lieu de prépondérant. La prépondérance sans prépondérant est impossible, la prépondérance sans motif est possible.",
    },
    {
      id: "e16", niveau: 3, notions: ["razi"], type: "qcm",
      question: "Quelle formule résume la position d'al-Rāzī ?",
      options: [
        o("L'homme est contraint sous l'apparence de celui qui choisit.", "C'est sa maxime : le motif créé par Dieu nécessite l'acte.", true),
        o("L'homme est le créateur de ses actes.", "C'est la thèse muʿtazilite."),
        o("L'homme n'a aucun pouvoir.", "C'est la thèse jabrite pure ; Rāzī lui accorde pouvoir et motif."),
        o("L'homme est libre parce que Dieu le sait.", "Ce n'est pas sa position."),
      ],
    },
    {
      id: "e17", niveau: 3, notions: ["razi"], type: "qcm",
      question: "Selon al-Jurjānī, que veut montrer al-Ījī avec l'argument du motif ?",
      options: [
        o("Réfuter l'autonomie du serviteur, non défendre le jabr.", "Il l'emploie pour la discussion ; sa vraie voie est l'inefficacité du pouvoir.", true),
        o("Prouver que l'homme est un automate.", "Ce n'est pas son but."),
        o("Rejeter le principe du prépondérant.", "Il le garde."),
        o("Prouver la créativité humaine.", "Au contraire."),
      ],
    },
    {
      id: "e18", niveau: 3, notions: ["science"], type: "vraifaux",
      affirmation: "Pour les ashʿarites, la science divine est efficiente : elle cause les actes qu'elle connaît.",
      juste: false,
      pourquoi: "Elle est révélatrice (kāshifa) : elle suit son objet et s'y rapporte sans le changer (al-Ghazālī, al-Rāzī).",
    },
    {
      id: "e19", niveau: 3, notions: ["science"], type: "qcm",
      question: "La confusion « nécessaire parce que su » avec « su parce que se produisant » est…",
      options: [
        o("Une erreur de portée de la nécessité (conséquence et conséquent).", "De □(S → p) on ne tire pas S → □p.", true),
        o("Une preuve de la contrainte.", "Au contraire, c'est ce qu'il faut éviter."),
        o("Une règle de l'induction.", "Sans rapport."),
        o("Une définition du kasb.", "Sans rapport."),
      ],
    },
    {
      id: "e20", niveau: 3, notions: ["responsabilite"], type: "vraifaux",
      affirmation: "Selon la thèse, les premiers ashʿarites ont nié le libre arbitre.",
      juste: false,
      pourquoi: "Ils discutaient du pouvoir et de son efficacité, pas du libre arbitre ; la thèse (avec Ibn al-Wazīr et al-Kawtharī) tient qu'ils affirmaient le choix. Mais l'absence de discussion explicite n'est pas une preuve : c'est une lecture d'auteur.",
    },
    {
      id: "e21", niveau: 3, notions: ["responsabilite"], type: "qcm",
      question: "Quelle preuve du choix humain al-Ashʿarī donne-t-il ?",
      options: [
        o("La distinction entre mouvement volontaire et involontaire, créés l'un et l'autre par Dieu.", "Dans le premier l'agent use de son pouvoir et de son choix.", true),
        o("L'analogie du potier.", "C'est une image de Ghazālī."),
        o("Le régression des motifs.", "C'est un argument contre l'autonomie."),
        o("L'atomisme.", "Il sert à l'argument du détail."),
      ],
    },
    {
      id: "e22", niveau: 3, notions: ["juwayni"], type: "qcm",
      question: "Que montre le désaccord entre l'Irshād et la Niẓāmiyya ?",
      options: [
        o("Deux hypothèses sont avancées (changement d'avis ; simplification pour un lecteur), sans preuve décisive.", "Les dates des œuvres sont inconnues, et la Niẓāmiyya est tardive.", true),
        o("Qu'al-Juwaynī a été muʿtazilite.", "Rien ne le dit."),
        o("Que l'Irshād est apocryphe.", "Personne ne l'affirme ici."),
        o("Que la Niẓāmiyya est antérieure.", "Elle est tardive."),
      ],
    },
    // ── niveau 4
    {
      id: "e23", niveau: 4, notions: ["kasb"], type: "qcm",
      question: "Quelle est la difficulté de l'objection d'Ibn al-Malāḥimī contre le kasb ?",
      options: [
        o("Si le pouvoir ne produit ni l'acte ni une propriété de l'acte, il est vidé de sens.", "Dilemme : (a) il produit l'acte, (b) il lui donne une propriété ; les deux étant niés, le pouvoir est vide.", true),
        o("Le kasb nie l'existence de Dieu.", "Sans rapport."),
        o("Le kasb contredit le Coran.", "Ce n'est pas l'objection."),
        o("Le kasb exige un pouvoir éternel.", "Le pouvoir est contingent."),
      ],
    },
    {
      id: "e24", niveau: 4, notions: ["variantes"], type: "qcm",
      question: "Pourquoi al-Fanārī dit-il que l'obéissance et la désobéissance sont des êtres de raison ?",
      options: [
        o("Pour ne pas leur donner une efficacité réelle, que la majorité des ashʿarites refusent.", "Y voir des existants produits par le pouvoir humain rapprocherait de la thèse muʿtazilite.", true),
        o("Parce qu'elles sont créées par Dieu.", "Ce n'est pas la raison."),
        o("Parce qu'elles sont éternelles.", "Non."),
        o("Parce que le pouvoir est une substance.", "Non."),
      ],
    },
    {
      id: "e25", niveau: 4, notions: ["noncours"], type: "vraifaux",
      affirmation: "Les muʿtazilites attribuent à l'homme le pouvoir de créer des substances et des couleurs.",
      juste: false,
      pourquoi: "Selon le Qāḍī ʿAbd al-Jabbār, treize espèces (substances, couleurs, saveurs, odeurs, vie, pouvoir…) échappent au pouvoir humain ; dix espèces seulement en relèvent, et ce pouvoir est lui-même créé par Dieu.",
    },
    {
      id: "e26", niveau: 4, notions: ["savoir"], type: "validite",
      premisses: ["p → q", "q"], conclusion: "p",
      consigne: "Soit p : l'homme crée son acte ; q : il en connaît les détails. Un adversaire dit : « l'homme connaît des détails, donc il crée ». Ce raisonnement est-il valide ?",
    },
    {
      id: "e27", niveau: 4, notions: ["motif"], type: "qcm",
      question: "Quelle réponse à l'objection d'al-Jurjānī (deux volontés égales, une seule se réalise) est jugée la plus plausible ?",
      options: [
        o("Une volonté unique à plusieurs attachements.", "L'objection se déplace alors vers les attachements, êtres de raison.", true),
        o("Une autre volonté tranche.", "Régression à l'infini."),
        o("L'une l'emporte sans cause.", "Impossibilité logique."),
        o("Dieu tranche à chaque fois.", "Ce n'est pas l'une des trois réponses."),
      ],
    },
    {
      id: "e28", niveau: 4, notions: ["razi"], type: "qcm",
      question: "Quelle conséquence al-Jurjānī et al-Kirmānī tirent-ils de l'admission d'un acte sans motif suffisant ?",
      options: [
        o("Elle ruinerait la preuve de l'existence de Dieu par le besoin du possible.", "Un possible sans cause rendrait inutile la cause du contingent.", true),
        o("Elle prouverait l'autonomie humaine.", "Ce n'est pas leur conclusion."),
        o("Elle rendrait l'acte nécessaire.", "Au contraire."),
        o("Elle supprimerait le kasb.", "Non."),
      ],
    },
    {
      id: "e29", niveau: 4, notions: ["responsabilite"], type: "qcm",
      question: "Pourquoi les muʿtazilites jugent-ils la défense ashʿarite de la responsabilité insuffisante ?",
      options: [
        o("Ils exigent le pouvoir efficace, condition de l'autonomie ; les ashʿarites se contentent d'un pouvoir existant et d'un choix.", "Version forte contre version faible de « devoir implique pouvoir ».", true),
        o("Ils nient toute responsabilité.", "Non."),
        o("Ils nient que Dieu connaisse les actes.", "Non."),
        o("Ils refusent le pouvoir créé.", "Ils l'admettent."),
      ],
    },
    // ── niveau 5
    {
      id: "e30", niveau: 5, notions: ["etreraison"], type: "qcm",
      question: "Quelle est l'objection principale à la synthèse du choix comme être de raison ?",
      options: [
        o("Un être de raison peut-il fonder une responsabilité réelle ?", "Récompense et châtiment sont réels ; ce qui les fonde n'existerait que dans la pensée.", true),
        o("Elle nie l'omnipotence divine.", "Elle vise précisément à la sauver."),
        o("Elle affirme l'efficacité du pouvoir.", "Elle l'exclut."),
        o("Elle est contraire au Coran.", "Ce n'est pas l'objection."),
      ],
    },
    {
      id: "e31", niveau: 5, notions: ["etreraison"], type: "vraifaux",
      affirmation: "La synthèse par l'être de raison est une doctrine explicite d'al-Ījī.",
      juste: false,
      pourquoi: "C'est la lecture de l'auteur de la thèse, esquissée à partir de la prépondérance comme être de raison chez al-Jurjānī ; elle n'est pas établie chez al-Ījī lui-même.",
    },
    {
      id: "e32", niveau: 5, notions: ["science", "responsabilite"], type: "validite",
      premisses: ["p → q", "q → r", "¬r"], conclusion: "¬p",
      consigne: "Soit p : Dieu crée mes actes sans que je les choisisse ; q : je suis contraint ; r : je suis responsable. Si p entraîne q, si q entraîne r, et que r est faux, la conclusion que p est faux suit-elle ? (Forme proposée, à juger.)",
    },
    {
      id: "e33", niveau: 5, notions: ["juwayni", "variantes"], type: "qcm",
      question: "Quelle est la différence entre la thèse de Juwaynī (Niẓāmiyya) et celle des muʿtazilites ?",
      options: [
        o("Son pouvoir efficace est créé par Dieu : l'acte reste en dernière analyse acte de Dieu, alors que l'homme muʿtazilite en est l'auteur autonome.", "L'efficacité est déléguée, non indépendante.", true),
        o("Aucune : les deux disent la même chose.", "Juwaynī insiste sur la création des actes par Dieu."),
        o("Juwaynī nie le pouvoir humain.", "Il l'affirme efficace."),
        o("Les muʿtazilites nient le pouvoir.", "Ils le tiennent pour efficace."),
      ],
    },
    {
      id: "e34", niveau: 5, notions: ["razi", "motif"], type: "qcm",
      question: "Quelle prémisse un défenseur de la volonté libre niera-t-il dans l'argument du motif ?",
      options: [
        o("Qu'un motif présent nécessite l'acte (et qu'un acte exige un motif).", "Al-Ījī accepte la volonté sans motif ; il nie le motif nécessitant tout en gardant le prépondérant.", true),
        o("Que les actes soient contingents.", "Personne ne le nie."),
        o("Que Dieu existe.", "Hors sujet."),
        o("Que le pouvoir existe.", "Hors sujet."),
      ],
    },
  ],
};
