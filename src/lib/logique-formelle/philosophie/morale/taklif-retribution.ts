import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const taklifRetribution: Chapitre = {
  id: "taklif-retribution",
  titre: "Obligation et pouvoir ; rétribution",
  resume:
    "Le taklīf et son rapport au pouvoir : les arguments muʿtazilites contre l'obligation de l'impossible et les réponses ashʿarites, les trois degrés d'al-Ījī (l'annonce divine et le cas d'Abū Lahab, le pouvoir simultané, le motif décisif de Rāzī, les actes hors de portée, l'impossible logique). Puis la rétribution : récompense méritée ou promise, châtiment du grand pécheur, menace et pardon, éternité de la peine, annulation du mérite (iḥbāṭ), repentir (tawba) et intercession.",
  notions: [
    { id: "cadre", nom: "Le taklīf, le mukallaf, le possible et l'actuel : les deux questions sur l'obligation de l'impossible" },
    { id: "contre-mutazilite", nom: "Les arguments muʿtazilites contre le taklīf mā lā yuṭāq (justice, simultanéité, création des actes) et les réponses" },
    { id: "degres", nom: "Les trois degrés du taklīf mā lā yuṭāq et le statut de chacun" },
    { id: "abu-lahab", nom: "Le degré bas, première cause : l'annonce divine et le cas d'Abū Lahab" },
    { id: "pouvoir-simultane", nom: "Le degré bas, seconde cause : pouvoir simultané, capacité potentielle et actuelle" },
    { id: "motif-razi", nom: "Le motif décisif de Rāzī : le seul taklīf de l'impossible au sens fort" },
    { id: "degre-moyen", nom: "Le degré moyen : actes hors de portée, Coran 2:286, compréhension de l'ordre, défi (taʿjīz)" },
    { id: "degre-haut", nom: "Le degré haut : l'impossible logique, concevabilité de l'impossible, ordre et volonté" },
    { id: "recompense", nom: "La récompense : arguments de la finalité et de la difficulté, al-Kaʿbī, promesse chez al-Ījī" },
    { id: "merite", nom: "Le mérite (istiḥqāq) : conditions, causalité, pureté du bénéfice et du dommage" },
    { id: "chatiment", nom: "Le châtiment du grand pécheur : position intermédiaire, menace et véracité, dilemme, sens universel des textes" },
    { id: "pardon", nom: "Pardon, menace et promesse : l'argument de l'encouragement, justice et générosité" },
    { id: "eternite", nom: "L'éternité de la peine : dommage pur, faveur, obstination et ignorance, sceau des cœurs, feu" },
    { id: "ihbat-tawba", nom: "Iḥbāṭ, takfīr et tawba : annulation du mérite, définition, conditions et efficacité du repentir" },
    { id: "intercession", nom: "L'intercession : positions, preuves scripturaires, le spécifique et le général" },
    { id: "bilan", nom: "Bilan : ce qui sépare les écoles et ce qui les rapproche" },
  ],
  sections: [
    // ───────────────────────────────────────────── 1
    {
      id: "enjeu",
      titre: "Obligation et pouvoir : l'enjeu et le débat",
      blocs: [
        {
          b: "p",
          t: "Dieu adresse des ordres aux hommes : croire, prier, jeûner, s'abstenir. Deux questions s'enchaînent. La première porte sur l'ordre lui-même : un ordre est-il valable quand celui qui le reçoit ne peut pas l'exécuter ? La seconde porte sur ce qui suit : que reçoit celui qui obéit, que devient celui qui désobéit, celui qui se repent, celui qui est défendu par un intercesseur ? Ce chapitre suit les réponses d'ʿAḍud al-Dīn al-Ījī (m. 756/1355) dans les *Mawāqif* et chez ses commentateurs (al-Jurjānī, al-Kirmānī, al-Taftāzānī), telles que les présente la thèse de Mohammad Makdod (Université Ibn Haldun, Istanbul, 2022), et il les confronte à celles des muʿtazilites, surtout ʿAbd al-Jabbār (m. 415/1025) et Ibn al-Malāḥimī (m. 536/1141).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qu'on ne répète pas ici", t: "La nature du pouvoir créé, le kasb, le motif (dāʿī) et la science divine « révélatrice » : « Al-Ījī : kasb, motif et responsabilité » (Philosophie de la nature). L'histoire du jabr et de l'ikhtiyār, la science divine et la nécessité, les théologiens ottomans : « Contrainte et choix : positions et débats ottomans » (Philosophie de la nature). La définition du pouvoir comme accident : « Âme et volonté dans la tradition islamique » (Philosophie de l'esprit)." },
            { titre: "Ce qu'on trouve ailleurs, en morale", t: "Le sens des mots ḥusn et qubḥ, et ce que la Loi y ajoute : « Ḥusn et qubḥ : définitions et trois sens » et « Al-Ījī : la raison ne fonde pas la valeur ». La théorie muʿtazilite des aspects et du mérite comme notion : « Les muʿtazilites : aspects et valeur objective ». Les obligations de Dieu, le luṭf, la véracité divine : « Dieu, obligation et mensonge divin ». Le but du taklīf, la frivolité (ʿabath), le meilleur (aṣlaḥ) : « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) »." },
            { titre: "Ce qu'on trouve dans la logique", t: "« Devoir implique pouvoir » comme principe de logique déontique, avec ses contre-exemples : « Les paradoxes déontiques » (logique « Logique déontique »). Le possible, l'actuel et le contingent : « Nécessaire, possible, contingent » (logique « Logique modale »). Les énoncés de la forme de Moore : « Paradoxes du savoir » (logique « Logique épistémique »)." },
          ],
        },
        { b: "h", t: "Le taklīf, le mukallaf, les deux questions" },
        {
          b: "def",
          titre: "taklīf et mukallaf",
          t: "Le **taklīf** (de *kallafa*, charger quelqu'un d'une chose qui coûte un effort) est l'imposition d'une obligation ou d'une interdiction. Le **mukallaf** est l'être chargé : l'adulte (*bāligh*) doué d'intellect (*ʿāqil*) à qui l'ordre est parvenu. Tous les théologiens s'accordent que l'intellect est la condition du taklīf ; ce qui les sépare est ce qui le rend *valable*.",
        },
        {
          b: "def",
          titre: "taklīf mā lā yuṭāq",
          t: "Le **taklīf mā lā yuṭāq** (littéralement : la charge de ce qu'on ne peut supporter) est l'imposition d'un acte que le mukallaf n'a pas le pouvoir d'accomplir. On le traduit par « obligation de l'impossible » ou « obligation au-delà de la capacité », mais le mot *impossible* est trompeur : on verra que l'impossibilité en jeu a plusieurs sources, de force très inégale.",
        },
        {
          b: "p",
          t: "Pour cette notion, la tradition pose deux questions distinctes. Est-ce **possible** (*jāʾiz*) : Dieu *pourrait*-Il imposer un tel acte sans cesser d'être Dieu ? Est-ce **actuel** (*wāqiʿ*) : l'a-t-Il *fait* ? Entre les deux, un principe sert de pont : tout ce qui est actuel est possible, non l'inverse (de l'actuel au possible, on conclut ; du possible à l'actuel, non). Une école peut donc dire « possible, mais jamais arrivé », et c'est précisément la position des ashʿarites sur une partie du problème.",
        },
        {
          b: "rem",
          titre: "Pourquoi cela touche la liberté, le droit et la théodicée",
          t: "Le débat sur la contrainte et le choix engage la responsabilité, l'éthique, la loi et le sens de l'effort moral. Imputer, louer, punir : tout cela suppose qu'on puisse attribuer un acte à quelqu'un. Le taklīf est le point où ces enjeux se rejoignent, puisqu'il est à la fois un acte de Dieu (théodicée), une norme (droit) et une exigence adressée à une personne (liberté).",
        },
        { b: "h", t: "Les muʿtazilites : trois arguments contre l'obligation de l'impossible" },
        {
          b: "p",
          t: "Pour les muʿtazilites, le taklīf mā lā yuṭāq n'est ni possible ni actuel. Leur raison première est la justice divine. Ibn al-Malāḥimī (*al-Fāʾiq fī uṣūl al-dīn*) et ʿAbd al-Jabbār la mettent en une forme que la thèse reconstruit comme une double contraposition.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "Premier argument muʿtazilite. $p$ : Dieu impose un acte qui dépasse la capacité. $q$ : cette imposition est qabīḥ (injuste). $r$ : Dieu fait un qabīḥ. La troisième prémisse est la justice divine, ou, pour les ashʿarites, l'exemption de Dieu de tout qabīḥ (Dieu est *munazzah*). La forme est valide (deux modus tollens enchaînés) ; la discussion porte sur $p → q$ : pour les ashʿarites, rien n'est qabīḥ de la part de Dieu, puisque aucune norme ne s'impose à Lui.",
        },
        {
          b: "p",
          t: "**Deuxième argument : la simultanéité du pouvoir.** Ce que ʿAbd al-Jabbār (*Sharḥ al-uṣūl al-khamsa*, p. 390) tire de la doctrine ashʿarite elle-même se range en cinq temps.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Selon les ashʿarites, le pouvoir de l'agent n'existe qu'avec l'acte (il est lié à son objet, au moment de l'acte).",
            "Or le taklīf précède l'acte : il est donné avant que le sujet agisse.",
            "Donc, au moment où l'ordre lui est adressé, le sujet n'a pas le pouvoir d'obéir.",
            "Charger un sujet sans pouvoir est qabīḥ.",
            "Donc la doctrine ashʿarite du pouvoir contredit la justice divine, qu'elle prétend défendre.",
          ],
        },
        {
          b: "p",
          t: "**Troisième argument : la création des actes.** Si Dieu crée l'acte et si le pouvoir humain n'est pas efficace, alors l'homme est requis de produire ce qu'il ne produit pas : tout taklīf serait un taklīf de l'impossible. Ibn al-Malāḥimī range pour cette raison les ashʿarites, même quand ils parlent d'acquisition (*kasb*), dans le camp qui admet l'obligation de l'impossible, avec les Najjāriyya. Il reconnaît pourtant que leur thèse sur le pouvoir (simultané à l'acte, et non lié aux deux contraires) les distingue des Jahmiyya.",
        },
        {
          b: "histoire",
          titre: "Jahm, al-Najjār et la frontière du jabr",
          t: [
            "Jahm b. Ṣafwān (m. 128/745) est le nom du jabr pur : l'homme n'a aucun pouvoir propre et ses actes sont créés en lui comme le mouvement dans une chose.",
            "Al-Najjār (m. vers 220/835) professe, sur les actes humains, une doctrine proche de celle qu'al-Ashʿarī défendra, avec des emprunts muʿtazilites ; selon al-Shahrastānī, la plupart des muʿtazilites de Rayy le suivaient. Les adversaires des ashʿarites les classent volontiers avec lui. Pour la place du mot jabr dans l'histoire, voir « Contrainte et choix : positions et débats ottomans ».",
          ],
        },
        {
          b: "p",
          t: "Les réponses ashʿarites seront détaillées plus loin, mais le fil est simple. Elles nient d'abord que l'acte divin soit soumis à une norme de justice qui le rendrait qabīḥ (c'est le débat de « Dieu, obligation et mensonge divin »). Elles soutiennent ensuite qu'il suffit, pour la validité de l'ordre, que l'acte soit du genre de ceux qui relèvent du pouvoir de l'agent et que l'agent ait le choix : le détail est dans « Al-Ījī : la raison ne fonde pas la valeur ». Elles distinguent enfin plusieurs sources d'impossibilité, ce qui fait l'objet des deux sections suivantes.",
        },
        { b: "h", t: "Obligation et contrainte chez les théologiens ottomans" },
        {
          b: "p",
          t: "Les théologiens ottomans du Xe siècle de l'hégire ont rencontré le même problème sous une autre forme : si Dieu sait et décrète, l'obligation a-t-elle un sens ? Deux traits se rattachent directement à notre sujet ; le reste est dans « Contrainte et choix : positions et débats ottomans ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Bālī Efendi : la validité du taklīf", t: "Pour que l'obligation soit valable, il suffit que chacun des deux contraires (faire, ne pas faire) soit **rationnellement possible** pour l'agent : la validité tient à sa capacité considérée par l'intellect. Mais, dans la pré-éternité, l'entité fixe de l'agent n'est réceptive que d'un seul des deux, que Dieu connaît et décrète en conséquence. Il distingue donc la liberté rationnelle de la contrainte par l'essence. Le même raisonnement rapproche Bālī Efendi des ashʿarites qui retiennent la seule compréhension de l'ordre (section 3)." },
            { titre: "Abū l-Suʿūd : fatalisme et excuse", t: "Le cheikh al-islam ottoman qualifie d'hérétique (*zindīq*) celui qui adhère au jabr absolu et s'en sert pour excuser ses péchés, et le tient pour passible de la peine capitale, tout en prescrivant de l'appeler d'abord au repentir. Il sépare ainsi la **doctrine** théologique (le jabr) de son **usage pratique** (l'excuse), qui détruit le sens de l'obligation." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Deux questions : le taklīf mā lā yuṭāq est-il *possible* ? est-il *actuel* ? L'actuel implique le possible, non l'inverse.",
            "Les muʿtazilites le nient au nom de la justice (c'est qabīḥ) et retournent contre les ashʿarites leur doctrine du pouvoir simultané et de la création des actes.",
            "Les ashʿarites le tiennent pour possible parce que rien n'est qabīḥ de la part de Dieu ; ils distinguent trois degrés, dont un seul est effectivement arrivé.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 2
    {
      id: "degre-bas",
      titre: "Les trois degrés ; le plus bas : l'annonce divine et le pouvoir simultané",
      blocs: [
        {
          b: "p",
          t: "Al-Ījī (*Mawāqif*, 330-331) divise le taklīf mā lā yuṭāq en **trois degrés**, et examine chacun sous les deux angles de la section précédente : est-il possible, est-il actuel ? Deux précisions sur le mot « possible » évitent les confusions. L'impossibilité d'un acte peut être **logique** (l'acte est contradictoire) ou **physique** (selon le cours ordinaire des choses, *ʿādī* : l'homme ne porte pas une montagne). Tout ce qui est possible selon le cours ordinaire est logiquement possible, non l'inverse ; et un impossible physique suppose toujours un acte logiquement possible, sans quoi l'on n'aurait rien d'autre à dire que « contradictoire ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Degré bas", t: "L'acte est impossible parce que **Dieu en a su, voulu ou annoncé la non-existence**. Il est possible en soi : c'est un autre fait (le savoir, la volonté ou la parole divine) qui l'exclut." },
            { titre: "Degré moyen", t: "L'acte est **hors de portée du pouvoir humain** en général, mais l'esprit le conçoit sans contradiction : créer un corps, porter une montagne." },
            { titre: "Degré haut", t: "L'acte est exclu **par son seul concept** : réunir deux contraires, changer la réalité logique d'une chose." },
          ],
        },
        { b: "h", t: "Le degré bas : une impossibilité empruntée" },
        {
          b: "def",
          titre: "mumtaniʿ bi-l-ghayr, mumtaniʿ li-dhātihi",
          t: "Un acte est **impossible par un autre** (*mumtaniʿ bi-l-ghayr*) quand, sans contradiction interne, quelque chose d'autre que lui rend sa réalisation exclue. Il est **impossible en soi** (*mumtaniʿ li-dhātihi*) quand son concept se contredit. Le degré bas relève du premier cas, le degré haut du second.",
        },
        {
          b: "p",
          t: "Voici l'argument par lequel al-Ījī établit que ce taklīf est non seulement possible, mais **actuel** (*Mawāqif*, 331 ; *Sharḥ*, 8/222). Dieu sait que l'incroyant ne croira pas, et le pécheur qu'il ne cessera pas de pécher : leur obéissance est donc, au sens du degré bas, exclue. Pourtant, par consensus, tous deux sont soumis à la Loi : sinon le pécheur obstiné ne serait pas un pécheur.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["¬p → ¬q", "q"],
          conclusion: "p",
          legende: "L'argument du consensus (modus tollens). $p$ : ce taklīf (celui qui est exclu par la science, la volonté ou l'annonce de Dieu) est possible. $q$ : l'incroyant et le pécheur désobéissants sont soumis à la Loi (mukallaf). Si ce taklīf n'était pas possible, ils n'y seraient pas soumis ; or ils le sont, par consensus ; donc il est possible, et même actuel, puisqu'il s'exerce effectivement sur eux.",
        },
        { b: "h", t: "Que reste-t-il des trois causes ?" },
        {
          b: "p",
          t: "Al-Siyālkūtī présente une objection qui oblige à y regarder de près. Si l'on attribue l'impossibilité à la nature du pouvoir (il naît avec l'acte), elle n'a rien à voir avec la science, la volonté ou l'annonce de Dieu ; et, si on la retient, **tout** taklīf serait au-delà de la capacité, puisque l'ordre précède l'acte et que le pouvoir ne naît qu'avec lui. Il faut donc distinguer deux sources : (a) la simultanéité du pouvoir et de l'acte, qui concerne tous les ordres ; (b) la science, la volonté ou l'annonce divines, qui ne concernent que certains cas.",
        },
        {
          b: "p",
          t: "Pour la seconde source, la thèse réduit les trois causes à une seule. La science de Dieu est **révélatrice** : elle ne cause pas la non-existence de l'acte, elle la fait connaître (voir « Al-Ījī : kasb, motif et responsabilité », section « La science divine, le choix et la responsabilité »). La volonté de Dieu, elle, n'est connue de nous que par l'annonce. Ce qui reste est donc l'**annonce divine** (*ikhbār*) : Dieu a dit qu'un acte n'aura pas lieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Source (a) : la nature du pouvoir", t: "Le pouvoir est simultané à l'acte, donc absent quand l'ordre est donné. Concerne tout taklīf. C'est l'argument de ʿAbd al-Jabbār retourné contre les ashʿarites." },
            { titre: "Source (b) : l'annonce divine", t: "Dieu a annoncé que tel acte n'aura pas lieu. Concerne quelques cas, dont celui d'Abū Lahab. L'impossibilité est empruntée à la véracité de la parole divine." },
          ],
        },
        {
          b: "p",
          t: "Selon al-Ījī, le degré bas est ainsi **double** (annonce divine, nature du pouvoir) et il est **actuel**, donc possible. Les deux sources demandent chacune un traitement.",
        },
        { b: "h", t: "L'annonce divine : le cas d'Abū Lahab" },
        {
          b: "histoire",
          titre: "Abū Lahab",
          t: [
            "Abū Lahab, de son nom ʿAbd al-ʿUzzā b. ʿAbd al-Muṭṭalib, était l'oncle paternel du Prophète. Il est resté, à La Mecque, l'un de ses adversaires les plus acharnés. Une sourate courte de la révélation mecquoise porte son nom d'usage : la sourate *al-Masad* (111).",
          ],
        },
        {
          b: "ex",
          titre: "Coran 111:1-3",
          t: [
            "تَبَّتْ يَدَآ أَبِى لَهَبٍ وَتَبَّ — « Que périssent les deux mains d'Abū Lahab, et qu'il périsse ! » (Coran 111:1).",
            "مَآ أَغْنَىٰ عَنْهُ مَالُهُۥ وَمَا كَسَبَ — « Ses biens ne lui ont servi à rien, ni ce qu'il a acquis. » (Coran 111:2).",
            "سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ — « Il brûlera dans un feu flamboyant. » (Coran 111:3).",
          ],
        },
        {
          b: "p",
          t: "Les exégètes et les théologiens lisent dans ces versets l'annonce qu'Abū Lahab ne croira pas et mourra dans l'incroyance. Or Dieu lui a, comme à tous, ordonné de croire. Voilà le paradoxe : la foi consiste à croire tout ce que Dieu a dit ; Dieu a dit qu'il ne croirait pas ; croire tout ce que Dieu a dit, pour lui, serait donc croire qu'il ne croit pas. Rāzī en tire que l'homme serait « obligé de croire qu'il ne croira pas » (*Maṭālib*, 9/267), et al-Ījī y voit l'unique cas actuel de taklīf par annonce.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "r", "r → (q → s)", "s → ¬p"],
          conclusion: "¬p",
          legende: "Le paradoxe d'Abū Lahab. $p$ : Abū Lahab accomplit l'acte de foi qu'on exige de lui. $q$ : il croit tout ce que Dieu a dit (c'est le contenu de la foi exigée). $r$ : Dieu a dit qu'il ne croira pas. $s$ : il croit qu'il ne croit pas. Les prémisses : la foi comprend la croyance en tout ce que Dieu a dit ; Dieu a dit qu'il ne croira pas ; si Dieu l'a dit, croire tout ce qu'Il a dit revient à croire qu'on ne croit pas ; or croire qu'on ne croit pas exclut la foi. La forme est valide ; le ressort du paradoxe est la troisième prémisse.",
        },
        {
          b: "rem",
          titre: "Une structure à la Moore",
          t: "L'énoncé exigé a la forme de ces phrases qui se défont en se pensant : « je crois que je ne crois pas ». C'est la parenté avec la formule de Moore (*p* est vrai et je ne le crois pas) que traite la logique, voir « Paradoxes du savoir » (logique « Logique épistémique »). La différence est que le texte divin est ici le seul à fixer le contenu, et qu'on peut se demander si Abū Lahab est tenu de connaître ce détail.",
        },
        { b: "h", t: "Les réponses : général et particulier, extrinsèque et intrinsèque" },
        {
          b: "p",
          t: "Al-Jurjānī (*Sharḥ*, 8/175) distingue la foi **générale**, croire tout ce que le Prophète a apporté, et la foi **particulière** dans le détail « je ne crois pas ». La première est possible, et c'est elle qu'exige l'ordre. La seconde est impossible, mais seulement pour qui connaît ce détail. En termes d'argument, c'est donc la troisième prémisse qui est contestée : elle suppose un Abū Lahab informé de l'annonce qui le concerne, et un ordre qui porte sur ce détail.",
        },
        {
          b: "p",
          t: "Une seconde réponse, qu'on trouve chez al-Qarāfī (*Nafāʾis al-uṣūl*), porte sur la **nature** de l'impossibilité. Elle est **extrinsèque** : elle tient à la véracité de la parole divine (Dieu ne se trompe ni ne ment), non à l'acte de foi, qui n'a rien de contradictoire. Il y a une vraie différence entre un acte dont le concept se détruit et un acte que rien n'empêche, sinon qu'il ne se produira pas.",
        },
        {
          b: "piege",
          titre: "Impossible par un autre n'est pas impossible en soi",
          t: "On confond souvent « ne se produira jamais » avec « ne peut se produire ». La foi d'Abū Lahab est possible en soi ; ce qui la rend impossible est une proposition vraie : « il ne croira pas ». De « nécessaire parce que su » on ne tire pas « nécessaire en soi » : c'est la distinction entre nécessité de la conséquence et nécessité du conséquent, expliquée dans « Les arguments modaux » (logique « Logique modale »). Sur le vocabulaire du possible par soi et de l'impossible par un autre, voir aussi « Nécessaire, possible, cause et Dieu comme Être nécessaire » (Métaphysique).",
        },
        { b: "h", t: "Le motif décisif de Rāzī : le seul taklīf de l'impossible au sens fort" },
        {
          b: "p",
          t: "Selon la lecture de la thèse, le seul cas qui mériterait pleinement le nom d'obligation de l'impossible est celui que décrit Rāzī (*Maṭālib*, 9/269) : Dieu crée dans le mécréant le motif décisif de mépriser la foi, puis lui ordonne de croire. Ici l'impossibilité n'est plus un fait extérieur et révélé, c'est une nécessité fabriquée dans l'agent.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → q", "q → s", "r", "(s ∧ r) → t"],
          conclusion: "t",
          legende: "L'argument du motif décisif. $p$ : Dieu crée chez le mécréant un motif décisif de ne pas croire. $q$ : un motif décisif nécessite l'acte qui lui correspond (la non-foi). $s$ : le mécréant ne peut pas croire. $r$ : Dieu lui ordonne de croire. $t$ : c'est un taklīf mā lā yuṭāq au sens fort. La forme est valide ; seule la théorie des motifs contraignants conduit à la deuxième prémisse, et al-Ījī la rejette en son fond : il ne la reprend que contre les muʿtazilites. Sur ce motif, voir « Al-Ījī : kasb, motif et responsabilité » et « La théorie de l'action humaine de Rāzī » (Philosophie de la nature).",
        },
        { b: "h", t: "L'autre source : le pouvoir simultané et la double capacité" },
        {
          b: "p",
          t: "Reste la source (a). Le mécréant a-t-il le pouvoir de croire ? Al-Ashʿarī (*al-Lumaʿ*, p. 100) distingue deux sens de « il ne peut pas croire ». S'il s'agit d'une **incapacité** (*ʿajz*), non : l'incroyant n'est pas un infirme de la foi. S'il s'agit du fait qu'il a abandonné la foi et s'est engagé dans son contraire, oui : à cet instant il ne peut pas croire. Al-Māturīdī (*Kitāb al-Tawḥīd*, p. 266) y ajoute que le serviteur a gaspillé son pouvoir dans la désobéissance : l'obligation n'est donc pas qabīḥ.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Capacité potentielle", t: "Celle de l'homme sain, qui *peut* croire : elle devient actuelle dès qu'il dirige son choix vers la foi. Le mécréant l'a ; il n'est pas ʿājiz." },
            { titre: "Capacité actuelle, engagée", t: "À l'instant où le pouvoir est engagé dans l'incroyance, le même pouvoir ne peut pas servir à croire. Demander alors de croire demande, en un sens, plus que ce pouvoir-là." },
          ],
        },
        {
          b: "p",
          t: "D'où la concession d'al-Ashʿarī : il accepte d'appeler cette situation « au-delà de la capacité », par fidélité à sa définition du pouvoir (simultané à l'acte). Une note de la thèse précise que l'ordre de croire adressé au mécréant contient en réalité **deux ordres** : cesser de mécroire, puis croire. Ibn al-Talmasānī (commentateur de Rāzī, XIIIe siècle) soutient que les principes ashʿarites obligent à cette concession, et décrit les conditions pour qu'un tel ordre ne soit pas impossible : un corps sain, sans handicap ; un acte du genre de ceux qu'un homme accomplit normalement quand il le décide (marcher oui, voler non).",
        },
        {
          b: "rem",
          titre: "Une distinction que la philosophie contemporaine retrouve",
          t: "La littérature récente sur le libre arbitre distingue la capacité **générale** (savoir nager, être apte à croire) et la capacité **spécifique** (pouvoir le faire ici et maintenant, dans telles circonstances). Le mécréant d'al-Ashʿarī a la première sans la seconde. Le rapprochement est celui d'un lecteur moderne, non un texte du kalām ; il éclaire pourquoi le désaccord avec les muʿtazilites est en partie verbal : ce que les ashʿarites appellent « au-delà de la capacité » dans ce cas, leurs adversaires, qui font précéder le pouvoir à l'acte, le tiendraient pour une capacité intacte mais mal employée.",
        },
        {
          b: "retenir",
          t: [
            "Degré bas : acte impossible par un autre (science, volonté ou annonce de Dieu) ; possible, actuel (consensus : l'incroyant et le pécheur sont mukallaf).",
            "Deux sources seulement : l'annonce divine (Abū Lahab) et la nature du pouvoir simultané à l'acte (tout taklīf).",
            "Abū Lahab : la foi exigée suppose de croire ce que Dieu a dit, y compris qu'il ne croira pas. Réponses : la foi générale reste possible ; l'impossibilité est extrinsèque.",
            "Le motif décisif de Rāzī produit seul une impossibilité intrinsèque à l'agent ; al-Ījī n'en retient pas le principe.",
            "Capacité potentielle et capacité engagée : al-Ashʿarī accepte le nom d'obligation au-delà de la capacité sans admettre l'injustice.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 3
    {
      id: "degres-moyen-haut",
      titre: "Les degrés moyen et haut ; la fiche des trois degrés",
      blocs: [
        { b: "h", t: "Le degré moyen : des actes hors de portée" },
        {
          b: "p",
          t: "Le deuxième degré regroupe les actes que le pouvoir humain ne peut pas produire, sans que leur concept se contredise. La thèse y distingue deux sources. Les uns sont des actes que **Dieu seul** peut produire : créer des corps, faire exister une substance. Al-Jurjānī (*Sharḥ*, 8/223) : le pouvoir contingent ne peut en aucune façon causer l'existence d'une substance (*jawhar*). Les muʿtazilites sont d'accord sur ce point ; ʿAbd al-Jabbār range même treize genres d'actes en dehors du champ du pouvoir humain (*Sharḥ al-uṣūl al-khamsa*, p. 90, selon la thèse). Les autres sont des actes **du même genre que les nôtres, mais au-delà de notre mesure** : porter une montagne, voler vers le ciel. Porter et se mouvoir relèvent du même genre, le mouvement ; l'esprit en conçoit donc encore la possibilité.",
        },
        {
          b: "p",
          t: "Pour al-Ījī, ce taklīf est **possible mais non actuel** : on le sait par l'induction (*istiqrāʾ*, aucune obligation de ce genre n'a jamais été constatée) et par le Coran. Al-Kirmānī renforce le raisonnement par une supplication que le Coran lui-même place sur les lèvres des croyants.",
        },
        {
          b: "p",
          t: "Le Coran dit : « Dieu n'impose à aucune âme que selon sa capacité » (Coran 2:286), et le croyant prie : « Notre Seigneur, ne nous charge pas de ce que nous n'avons pas la force de supporter » (Coran 2:286). Le texte arabe de ce verset est donné dans « Les paradoxes déontiques ».",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["r → q", "q → p", "r"],
          conclusion: "p",
          legende: "L'argument d'al-Kirmānī. $r$ : le Coran prescrit ou rapporte cette demande. $q$ : il est sensé de demander à Dieu d'écarter ce taklīf. $p$ : ce taklīf est possible. On ne demande à Dieu d'éviter que ce qui peut arriver. Le premier fragment du verset apporte l'autre moitié de la thèse : il établit que ce taklīf n'est pas arrivé. Structure : possible en droit, exclu en fait.",
        },
        {
          b: "rem",
          titre: "Une objection de bon sens",
          t: "On peut objecter que la supplication peut demander ce qui est déjà acquis : le Coran en offre d'autres exemples, où les croyants demandent ce que Dieu a promis. La deuxième prémisse n'est donc pas indiscutable. L'argument d'al-Kirmānī doit se lire comme une confirmation convergente, non comme une démonstration.",
        },
        { b: "h", t: "La seule condition : comprendre l'ordre" },
        {
          b: "def",
          titre: "fahm (compréhension de l'ordre)",
          t: "Pour les *muḥaqqiqūn* ashʿarites, que citent al-Ījī (*Sharḥ al-Mukhtaṣar*, 2/259) et al-Taftāzānī (*Sharḥ al-Maqāṣid*, 4/298), la condition de **validité** du taklīf est la **compréhension** (*fahm*) de l'ordre par le mukallaf. Le pouvoir de l'exécuter n'en est pas une. L'esprit conçoit l'ordre, juge qu'il est possible ; il n'est exclu qu'une fois connus les rapports divins qui disent qu'il n'a pas eu lieu.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites : le pouvoir est condition", t: "Sans pouvoir d'exécuter, l'ordre est qabīḥ, donc exclu de la part de Dieu. C'est la forme théologique de « devoir implique pouvoir »." },
            { titre: "Muḥaqqiqūn ashʿarites : la compréhension est condition", t: "L'ordre est valable si le mukallaf le comprend. Le pouvoir n'est pas requis pour la *validité* ; il est seulement, en fait, ce que la Loi n'a pas dépassé (Coran 2:286)." },
          ],
        },
        {
          b: "rem",
          titre: "« Devoir implique pouvoir » : ce que cela veut dire ici",
          t: "La logique déontique formalise le principe par l'axiome qui lie l'obligatoire au possible, et en étudie les contre-exemples : voir « Les paradoxes déontiques » (logique « Logique déontique »), qui rappelle déjà la position ashʿarite. Les muḥaqqiqūn la rejettent au niveau de la **possibilité rationnelle** de l'ordre, non à celui de ce que la Loi établit : ils distinguent ce que la raison admet de ce que la révélation institue. Quant au principe attribué à Kant, il y est en réalité plus subtil que sa formule scolaire : voir « Déontologie et conséquentialisme ».",
        },
        { b: "h", t: "Exiger ou défier : taklīf et taʿjīz" },
        {
          b: "p",
          t: "Ce degré est celui où le désaccord éthique est le plus net. Les muʿtazilites (Ibn al-Malāḥimī) tiennent qu'il ne servirait à rien : le but de l'obligation est d'**exposer** (*taʿrīḍ*) le mukallaf à la récompense, et un ordre irréalisable n'expose à rien. Al-Taftāzānī répond que, pour ceux qui le jugent possible, on exige réellement l'acte et l'on punit le manquement : l'ordre n'est pas là pour montrer l'incapacité.",
        },
        {
          b: "def",
          titre: "taʿjīz (ordre de défi)",
          t: "Le **taʿjīz** est l'ordre donné pour que l'adversaire constate son impuissance, non pour qu'il exécute : le défi de produire un discours semblable au Coran (Coran 2:23) en est l'exemple. On ne *veut* pas que l'adversaire y réussisse. À l'inverse, le taklīf d'exigence (*ṭalab*) veut l'accomplissement et punit le manquement.",
        },
        {
          b: "p",
          t: "Rāzī (*Tafsīr al-kabīr*, 2/398) mobilise cette distinction contre ceux qui voyaient un taklīf de l'impossible dans la demande faite aux anges de nommer les choses (Coran 2:31-33) : selon lui, la position est insoutenable. C'est une démonstration de savoir, non l'exigence qu'ils l'aient.",
        },
        { b: "h", t: "Le degré haut : l'impossible logique" },
        {
          b: "def",
          titre: "le degré le plus élevé",
          t: "Al-Ījī (*Mawāqif*, 331) : le degré le plus élevé est celui où l'acte est exclu « simplement à cause de son concept » (*mafhūm*) : provoquer la coexistence de deux contraires, ou altérer la réalité logique d'une chose (rendre nécessaire le contingent, contingent l'impossible, selon al-Jarashī). Il est **unanimement non actuel**. Reste à savoir s'il est possible, c'est-à-dire si Dieu *pourrait* le donner. Al-Ījī ne tranche pas : certains ashʿarites le disent possible, d'autres impossible.",
        },
        {
          b: "p",
          t: "Le désaccord remonte à une question de théorie de la connaissance : peut-on **concevoir** (*taṣawwur*) l'impossible ? Voici l'argument de ceux qui le nient (al-Jurjānī, 8/222-223 ; al-Kirmānī, 358a).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Exiger un acte suppose de le concevoir.",
            "Concevoir, c'est se représenter comme existant (prémisse implicite).",
            "L'impossible en soi ne peut être conçu : celui qui croit concevoir quatre comme un nombre impair pense en réalité à un autre nombre.",
            "Donc il ne peut être exigé : le taklīf de l'impossible logique est impossible.",
          ],
        },
        {
          b: "p",
          t: "Les partisans de la possibilité distinguent **deux manières** de concevoir l'impossible. Par **négation** : on conçoit qu'il n'y a ni dans la réalité ni dans l'imagination de coexistence de deux contraires. Par **ressemblance** (*tashbīh*) : on conçoit ensemble des choses de genres différents (le noir et la douceur), puis on juge qu'une telle réunion ne peut avoir lieu entre contraires. L'image ainsi formée n'est pas la réalité de l'impossible, puisque celui-ci n'en a aucune : c'est un concept construit en combinant des concepts possibles. Pour les concepts sans objet, voir « Les présupposés d'existence » (logique « Logique libre »).",
        },
        {
          b: "p",
          t: "Al-Kirmānī résume : nous ne nions pas qu'on puisse concevoir l'impossible en général ; nous nions qu'on puisse le concevoir comme **réellement survenant** ; or nier le spécifique n'est pas nier le général. Cette phrase est d'al-Kirmānī, commentateur d'al-Ījī : rien n'autorise à la prêter à al-Ījī lui-même, dont l'opinion sur ce point reste indécise (voir ci-dessous).",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["q → p", "¬q"],
          conclusion: "¬p",
          legende: "Une inférence que l'on refuse à bon droit. $q$ : on conçoit l'impossible comme réellement survenant (le cas spécifique). $p$ : on conçoit l'impossible en général (le cas général). De « le spécifique implique le général » et « pas de spécifique », on ne peut tirer « pas de général » : c'est la négation de l'antécédent, invalide. Il existe un contre-modèle : $p$ vraie et $q$ fausse.",
        },
        {
          b: "p",
          t: "**Où est al-Ījī ?** Son opinion reste indécise. Dans le *Sharḥ al-Mukhtaṣar* (2/101, 204), il rejette qu'une même chose soit à la fois interdite et obligatoire sous le même rapport, au motif que cela conduirait à l'obligation de l'impossible : on y lirait un refus. La thèse remarque toutefois qu'il emploie parfois des principes pour la seule polémique ; cet indice ne prouve donc pas sa position. En face, al-Juwaynī (*al-Irshād*, 226-227) tient le taklīf qui exigerait de réunir les contraires pour **rationnellement possible**, et ne distingue pas ce degré du précédent. Son argument oppose l'**ordre** (*amr*) à la **volonté** (*irāda*) : on peut ordonner sans vouloir que l'acte ait lieu, comme dans l'ordre donné pour éprouver (*imtiḥān*) dont on ne veut pas l'exécution. L'exemple que les ashʿarites invoquent d'ordinaire est celui de l'ordre donné à Abraham de sacrifier son fils.",
        },
        {
          b: "p",
          t: "Pour la relation entre l'omnipotence divine et l'impossible logique, voir « Dieu, pouvoir et volonté chez al-Ījī » (Philosophie de la nature) ; l'universalité du pouvoir n'y couvre que le contingent, non l'impossible logique.",
        },
        { b: "h", t: "Fiche : les trois degrés et leur statut" },
        {
          b: "cartes",
          items: [
            { titre: "Degré bas", t: "Possible **et actuel**. Deux sources : l'annonce divine (Abū Lahab) et la nature du pouvoir simultané (tout taklīf). Preuve : le consensus sur le statut de l'incroyant et du pécheur." },
            { titre: "Degré moyen", t: "Possible, **non actuel**. Preuve : l'induction et Coran 2:286. Condition de validité : la compréhension de l'ordre." },
            { titre: "Degré haut", t: "**Non actuel** par consensus. Possible ? débattu entre ashʿarites ; al-Ījī ne tranche pas. L'enjeu : concevoir l'impossible, distinguer l'ordre et la volonté." },
            { titre: "Muʿtazilites", t: "Aucun des trois n'est possible de la part de Dieu : il serait qabīḥ de charger de l'impossible, et Dieu est exempt de tout qabīḥ." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Degré moyen : actes que seul Dieu produit ou qui dépassent notre mesure ; possible, jamais arrivé ; les muḥaqqiqūn retiennent la seule compréhension de l'ordre comme condition de validité.",
            "Taklīf d'exigence et ordre de défi (taʿjīz) sont deux choses : dans le défi, on ne veut pas l'exécution.",
            "Degré haut : l'impossible logique. L'argument de l'inconcevable, la distinction entre concevoir le contenu et concevoir la survenance, et celle de l'ordre et de la volonté (al-Juwaynī).",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 4
    {
      id: "recompense",
      titre: "La récompense : méritée et nécessaire, ou promise ?",
      blocs: [
        {
          b: "p",
          t: "Après l'ordre, la suite. Ceux qui obéissent reçoivent-ils quelque chose, et à quel titre ? Les ashʿarites et les muʿtazilites s'accordent qu'ils sont récompensés : le Coran le promet. Ils divergent sur le **fondement** de cette récompense, et donc sur sa nécessité. Le chapitre « Dieu, obligation et mensonge divin » a déjà dit que la récompense figure parmi les actes que les muʿtazilites tiennent pour obligatoires pour Dieu une fois le taklīf imposé ; on en examine ici les raisons.",
        },
        {
          b: "def",
          titre: "thawāb et ʿiqāb",
          t: "Le **thawāb** est la récompense, le **ʿiqāb** le châtiment. Pour les muʿtazilites, le premier est un **bénéfice pur, mérité**, sans douleur mêlée ; le second un **dommage pur, mérité**, sans plaisir mêlé (ʿAbd al-Jabbār, *Sharḥ*, 700 : la récompense est un bénéfice mérité en raison de la glorification de Dieu). Cette **pureté** est ce que la section sur l'éternité utilisera. Le mérite lui-même s'appelle *istiḥqāq*.",
        },
        { b: "h", t: "Le mérite : une doctrine causale" },
        {
          b: "def",
          titre: "istiḥqāq (mérite)",
          t: "Pour ʿAbd al-Jabbār (*Sharḥ*, 614, 642), nos actes sont les **causes efficientes** de la louange et de la récompense (ou du blâme et de la punition) ; le reste (la connaissance, l'intention) n'est que **condition**. Et la cause efficiente nécessite son effet : il est impossible qu'elle se produise sans qu'il suive.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Accomplir l'obligatoire, éviter le qabīḥ", t: "Cause du mérite de la louange et de la récompense." },
            { titre: "Faire le qabīḥ, omettre l'obligatoire", t: "Cause du mérite du blâme et de la punition." },
            { titre: "Pour les ashʿarites", t: "Le lien entre l'acte et la rétribution est une habitude (*ʿāda*), non une implication rationnelle : voir « Al-Ījī : la raison ne fonde pas la valeur », section « Motif contraignant, rétribution et bilan »." },
          ],
        },
        {
          b: "p",
          t: "Il y a deux conditions pour mériter une récompense (ʿAbd al-Jabbār, *Sharḥ*, 613). L'acte doit avoir un aspect de ḥusn **au-delà du simple permis** : un acte seulement permis (*ḥasan* au sens faible) n'est pas méritoire. Et l'agent doit **connaître** cet aspect : sans connaissance de la qualité de l'acte, il n'y a pas de mérite, quel que soit l'effet. Les mêmes conditions valent, symétriquement, pour la punition : l'acte doit avoir la valeur de qubḥ, et l'agent en avoir conscience. La notion de mérite a été critiquée par Rāzī, qui la juge circulaire : voir « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        { b: "h", t: "Premier argument : le but du taklīf (version basrienne)" },
        {
          b: "p",
          t: "Al-Ījī rapporte (*Mawāqif*, 367) l'argument des muʿtazilites de Bassora, qui fait de la récompense la seule issue possible. Il est construit comme une cascade de disjonctions, dont chacune est tranchée par l'élimination d'une branche.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "¬q", "p → (r ∨ s)", "¬r", "s → (t ∨ p₁)", "¬t", "p₁ → (q₁ ∨ r₁)", "¬r₁"],
          conclusion: "q₁",
          legende: "La cascade basrienne. $p$ : les taklīf ont un but. $q$ : ils sont frivoles (*ʿabath*). $r$ : le but revient à Dieu. $s$ : il revient aux hommes. $t$ : il est ici-bas. $p₁$ : il est dans l'au-delà. $q₁$ : c'est une récompense. $r₁$ : c'est un châtiment. Les négations sont justifiées ainsi : la frivolité est impossible pour Dieu ($¬q$) ; Dieu n'a besoin de rien ($¬r$) ; ici-bas, il n'y a que peine et difficulté (*mashāqq*) ($¬t$) ; compenser la peine par un châtiment serait qabīḥ ($¬r₁$). Chaque étage est un syllogisme disjonctif ; la conclusion en découle : Dieu doit récompenser.",
        },
        {
          b: "p",
          t: "L'argument est valide ; sa force dépend des prémisses négatives, et surtout de la première, qui suppose que les actes de Dieu ont une finalité (*gharaḍ*) : c'est ce que nient les ashʿarites, et ce que traite « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        { b: "h", t: "Second argument : la peine sans bénéfice" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār et Ibn al-Malāḥimī (*al-Fāʾiq*, 467 ; *Sharḥ*, 614) évitent le langage des buts et argumentent par la **difficulté**. Les obligations coûtent un effort ; Dieu aurait pu l'alléger ; mettre quelqu'un en peine sans lui donner de bénéfice en retour est injuste ; or Dieu n'est pas injuste. Donc le taklīf comporte un bénéfice, qui est la récompense.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "(p ∧ ¬q) → r", "¬r"],
          conclusion: "q",
          legende: "L'argument de la difficulté. $p$ : le taklīf comporte une peine. $q$ : il comporte un bénéfice pour le mukallaf. $r$ : Dieu est injuste. Si la peine ne s'accompagnait d'aucun bénéfice, Dieu serait injuste ; Il ne l'est pas ; donc il y a un bénéfice. La forme est valide.",
        },
        {
          b: "p",
          t: "L'objection ashʿarite est que le Maître peut disposer comme Il l'entend de ce qui Lui appartient : aucun supérieur ne Lui dicte ce qui est dû, et aucune obligation ne pèse sur Lui (voir « Dieu, obligation et mensonge divin »). Rāzī retourne l'argument de la difficulté contre l'éthique muʿtazilite elle-même, en soutenant que le taklīf, pénible pour l'homme et sans utilité pour Dieu, serait alors vain : voir « Rāzī contre le réalisme muʿtazilite et éthique divine », section sur le taklīf.",
        },
        {
          b: "rem",
          titre: "Une lacune dans la réponse d'al-Ījī",
          t: "Al-Ījī répond brièvement que la finalité dans les actes de Dieu est exclue. Mais il place ainsi la finalité au cœur de l'argument adverse, alors que ʿAbd al-Jabbār argumente par la difficulté et la justice. La réfutation ashʿarite atteint donc la version finaliste (a), non la version de la difficulté (b) : c'est l'observation de la thèse. La version (b) tombe, pour les ashʿarites, par une autre voie : nier que la justice soit une norme qui lie Dieu.",
        },
        { b: "h", t: "Les Bagdadiens : al-Kaʿbī" },
        {
          b: "p",
          t: "Tous les muʿtazilites ne rejoignent pas Bassora. Abū l-Qāsim al-Kaʿbī al-Balkhī (m. 319/931), chef de l'école de Bagdad, admet que le taklīf puisse exister **sans récompense nécessaire**, parce que Dieu nous a déjà comblés de bienfaits : l'effort demandé est couvert par ce qu'Il a donné d'avance. Il y a pourtant une récompense, par **pure générosité** (*jūd*). ʿAbd al-Jabbār lui répond que les bienfaits antérieurs ne suffisent pas, car certains taklīf exigent de risquer sa vie (le jihād), ce que nulle faveur passée ne compense.",
        },
        {
          b: "p",
          t: "La position d'al-Kaʿbī est proche de la thèse ashʿarite sur un point : la récompense n'est pas due. Elle en diffère sur la raison : chez al-Kaʿbī, les bienfaits préalables couvrent l'obligation ; chez les ashʿarites, rien n'est dû à personne, quoi que l'on ait reçu.",
        },
        { b: "h", t: "Nécessité rationnelle ou légale" },
        {
          b: "def",
          titre: "wujūb ʿaqlī et wujūb sharʿī",
          t: "La **nécessité rationnelle** (*wujūb ʿaqlī*) est celle qu'impose la raison, indépendamment de toute révélation ; la **nécessité légale** (*wujūb sharʿī*) est celle qu'impose la promesse révélée. Le débat porte sur la première. Tous admettent la seconde.",
        },
        { b: "h", t: "La position d'al-Ījī : promesse, non mérite" },
        {
          b: "p",
          t: "Pour al-Ījī (*Mawāqif*, 378), Dieu est souverain et libre de toute obligation : Il pourrait punir sans péché ou récompenser sans obéissance. Mais Il a **promis** de récompenser les obéissants, et Il tiendra sa promesse. Non pas parce que la raison l'oblige, mais parce que manquer à sa promesse (*khulf*) est un **défaut** (*naqṣ*) dont Dieu est exempt. Le fondement est donc la promesse, non le mérite.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["(p ∧ ¬s) → r", "p", "¬r"],
          conclusion: "s",
          legende: "L'argument de la promesse. $p$ : Dieu a promis de récompenser les obéissants. $s$ : Dieu les récompense. $r$ : Dieu est affecté d'un défaut. Si Dieu avait promis sans tenir, Il aurait un défaut ; Il n'en a aucun ; Il a promis ; donc Il récompense. La forme est valide.",
        },
        {
          b: "p",
          t: "L'objection vient d'al-Qasṭallānī (m. 923/1517), qu'al-Kirmānī rejoint : dire que rompre une promesse est un défaut revient à affirmer un qubḥ dans l'acte divin, indépendant de la Loi, et donc à rejoindre les muʿtazilites. Il suggère d'argumenter plutôt par l'impossibilité du mensonge (rompre une promesse serait mentir). La thèse remarque que d'autres, tels al-Āmidī (*Abkār al-afkār*, 4/378) et al-Taftāzānī, argumentent de la même façon : la méthode est courante.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "q", "p ∧ q → r"],
          conclusion: "r",
          legende: "L'incohérence reprochée à al-Ījī. $p$ : al-Ījī nie tout qubḥ rationnel dans les actes divins. $q$ : il appelle « défaut » la rupture de la promesse. $r$ : il admet un jugement de valeur sur l'acte divin indépendant de la Loi. Il y a deux manières de résister : nier la conjonction (les deux thèses ne sont pas incompatibles) ou nier la dernière prémisse.",
        },
        {
          b: "p",
          t: "Une réponse possible tient à la nature du « défaut ». Un **naqṣ** est une imperfection d'**attribut**, non un qubḥ d'**acte** : manquer à sa promesse ferait de Dieu un être qui ne tient pas sa parole, et c'est cela, non la valeur de l'acte, que l'on écarte. Dire que Dieu ne ment pas se fonde chez les ashʿarites sur la nature de la parole divine, parole intérieure conforme à la science de Dieu : voir « Dieu, obligation et mensonge divin ».",
        },
        {
          b: "retenir",
          t: [
            "Les muʿtazilites de Bassora tiennent la récompense pour nécessaire : par le but du taklīf (cascade de disjonctions) ou par la difficulté et la justice. Les deux arguments sont valides ; leurs prémisses ne sont pas communes aux ashʿarites.",
            "Le mérite (*istiḥqāq*) est causal chez eux ; il exige un aspect méritoire de l'acte et la connaissance de cet aspect.",
            "Al-Kaʿbī : taklīf sans récompense nécessaire, car les bienfaits antérieurs couvrent l'obligation ; la récompense est pure générosité.",
            "Al-Ījī : Dieu récompensera parce qu'Il l'a promis (naqṣ du manque à la promesse), non parce qu'Il y est tenu ; la nécessité est légale, non rationnelle.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 5
    {
      id: "chatiment",
      titre: "Châtiment du grand pécheur, menace et pardon",
      blocs: [
        {
          b: "p",
          t: "Le **grand pécheur** (*murtakib al-kabīra*) est celui qui a commis un grand péché (*kabīra*) et qui meurt sans s'être repenti. Deux disputes le concernent : doit-il être puni ? sa peine est-elle éternelle ? Les muʿtazilites répondent oui aux deux, tous ensemble ; les ashʿarites non. Trois des cinq principes muʿtazilites touchent à ces questions : la justice (*ʿadl*), la promesse et la menace (*al-waʿd wa-l-waʿīd*), la position intermédiaire (*al-manzila bayna l-manzilatayn*) ; ʿAbd al-Jabbār les traite dans le *Sharḥ al-uṣūl al-khamsa* (pp. 131-140). La liste complète est dans « L'éthique du kalām : cadre, sources et auteurs ».",
        },
        {
          b: "cartes",
          items: [
            { titre: "Muʿtazilites : le fāsiq", t: "Le grand pécheur n'est ni croyant ni mécréant : il occupe une **position intermédiaire**, celle de *fāsiq* (pécheur grave). S'il meurt sans tawba, il est puni, et éternellement : il ne peut pas entrer au paradis après un temps." },
            { titre: "Ashʿarites : le croyant désobéissant", t: "Il n'y a pas de position intermédiaire. Le grand pécheur reste croyant ; il sera avec les croyants au paradis, d'emblée ou finalement. Dieu peut tout lui pardonner ; s'Il le punit, ce n'est pas pour l'éternité." },
          ],
        },
        { b: "h", t: "Premier argument : la menace et la véracité de Dieu" },
        {
          b: "p",
          t: "Dieu a menacé de punir les grands pécheurs impénitents, disent les muʿtazilites ; ne pas les punir serait un mensonge ; le mensonge est impossible pour Dieu (voir « Dieu, obligation et mensonge divin ») ; donc Il les punit. C'est un argument à la fois légal (il part de la menace) et rationnel (il s'appuie sur la véracité divine). « Al-Ījī : la raison ne fonde pas la valeur » en donne la forme en quatre lignes ; on l'examine ici avec ses réponses.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "(p ∧ ¬q) → r", "¬r"],
          conclusion: "q",
          legende: "L'argument de la menace. $p$ : Dieu a menacé de punir les grands pécheurs morts sans repentir. $q$ : Dieu les punit. $r$ : Dieu ment. Menacer sans punir serait mentir ; Dieu ne ment pas ; donc Il punit. La forme est valide.",
        },
        {
          b: "p",
          t: "Al-Ījī (*Mawāqif*, 376) et al-Jurjānī (*Sharḥ*, 8/331) contestent le passage de « Dieu l'a annoncé » à « Dieu le doit ». Entre l'existence d'une chose et sa nécessité, il y a un écart : tout ce qui est dans le pouvoir de Dieu est contingent, donc punir ou pardonner reste soumis à son pouvoir, et rien ne l'y contraint. Les ashʿarites lisent en outre les menaces comme **générales, mais restreintes par d'autres textes**, comme celui-ci :",
        },
        {
          b: "ex",
          titre: "Coran 4:48 (premier fragment)",
          t: [
            "إِنَّ ٱللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِۦ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَآءُ — « Dieu ne pardonne pas qu'on Lui donne des associés ; Il pardonne ce qui est en deçà à qui Il veut » (Coran 4:48).",
          ],
        },
        {
          b: "rem",
          titre: "La réponse d'al-Ījī, précisée",
          t: "La réponse d'al-Ījī, que la thèse ne rapporte qu'en raccourci, se reconstruit en trois pas. (1) Une annonce divine établit un fait futur, non une nécessité en soi : de « Dieu l'a annoncé » à « Dieu le doit », il y a l'écart entre l'existence et la nécessité. (2) Punir ou pardonner reste dans le pouvoir de Dieu, donc contingent ; la menace est une information, non une dette. (3) Cette information est générale, et les ashʿarites tiennent que d'autres textes la restreignent, comme 4:48 : la menace vise les pécheurs *sauf* ceux que Dieu pardonne. Ne pas punir ceux-là n'est donc pas un mensonge, puisque l'énoncé n'a jamais dit « tous seront punis sans exception ». La règle qui sert à cette restriction (le spécifique l'emporte sur le général) est étudiée dans la section sur l'intercession. Cette reconstruction suit la forme de l'argumentation ashʿarite classique ; on ne la prête pas à al-Ījī mot pour mot.",
        },
        { b: "h", t: "Second argument rationnel : le dilemme du paradis et de l'enfer" },
        {
          b: "p",
          t: "ʿAbd al-Jabbār (*Sharḥ*, 650) en propose un second, purement rationnel. Il n'y a que deux lieux dans l'au-delà, paradis et enfer. Le fāsiq entre dans l'un des deux. On n'entre au paradis que par récompense ou par faveur. Le récompenser est qabīḥ, puisqu'il mérite la punition. La faveur est exclue, car le mukallaf ne peut pas être traité comme les enfants non responsables. Donc enfer.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p ∨ q", "p → (r ∨ s)", "¬r", "¬s"],
          conclusion: "q",
          legende: "Le dilemme du fāsiq. $p$ : il entre au paradis. $q$ : il entre en enfer. $r$ : il y entre par récompense. $s$ : il y entre par faveur. La forme est valide : c'est un syllogisme disjonctif appliqué deux fois.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Prémisse « paradis ou enfer »", t: "La disjonction est supposée exhaustive : elle ignore tout lieu intermédiaire ou toute abolition simultanée de la récompense et de la peine." },
            { titre: "Prémisse « pas de faveur »", t: "L'exclusion de la faveur suppose que le mukallaf soit toujours traité selon son mérite. Les ashʿarites la nient : pour eux, la faveur (*faḍl*) est une voie ouverte, puisque Dieu n'est tenu à rien." },
          ],
        },
        { b: "h", t: "La preuve légale : le sens universel des menaces" },
        {
          b: "p",
          t: "Les muʿtazilites s'appuient aussi sur le **sens universel** des versets de menace (*waʿīd*). Deux fondements. Le fondement **rationnel** : Dieu ne s'adresse pas aux hommes en un sens autre que celui qu'Il veut ; sinon Il les égarerait, ce qui est qabīḥ. Le fondement **linguistique** : les termes généraux, sans exception exprimée, s'appliquent à tous leurs cas (*ʿumūm*, en uṣūl al-fiqh).",
        },
        {
          b: "ex",
          titre: "Les deux versets invoqués",
          t: [
            "إِنَّ ٱلْمُجْرِمِينَ فِى عَذَابِ جَهَنَّمَ خَٰلِدُونَ — « Les criminels demeureront éternellement dans le châtiment de la Géhenne » (Coran 43:74).",
            "إِنَّ ٱلْأَبْرَارَ لَفِى نَعِيمٍ — « Les justes seront dans la félicité » (Coran 82:13 ; la même formule en 83:22).",
            "وَإِنَّ ٱلْفُجَّارَ لَفِى جَحِيمٍ — « et les pervers dans la Fournaise » (Coran 82:14).",
          ],
        },
        { b: "h", t: "Le pardon : l'argument de l'encouragement" },
        {
          b: "p",
          t: "Le second argument muʿtazilite contre le pardon est d'ordre moral. Si le grand pécheur savait que Dieu peut lui pardonner, il se croirait approuvé et ne se repentirait pas ; d'autres seraient encouragés à l'imiter. Persister dans le péché et encourager au péché sont qabīḥ ; or ce qui mène au qabīḥ est qabīḥ ; donc pardonner est qabīḥ, et Dieu ne pardonne pas au grand pécheur impénitent. ʿAbd al-Jabbār résume : cela revient à dire « fais, tu n'as rien à craindre » (*Sharḥ*, 650). La prémisse tacite est qu'il a déjà été prouvé que Dieu ne commet aucun qabīḥ.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["s → q", "q → r", "r → ¬s"],
          conclusion: "¬s",
          legende: "L'argument de l'encouragement. $s$ : Dieu pardonne (et fait savoir qu'Il pardonne) au grand pécheur impénitent. $q$ : savoir cela incite à pécher. $r$ : pardonner ainsi est qabīḥ. La troisième prémisse contient l'idée que Dieu ne fait pas le qabīḥ. La forme est valide : $s → q$, $q → r$, $r → ¬s$ enchaînés donnent $s → ¬s$, d'où $¬s$.",
        },
        {
          b: "p",
          t: "La réponse d'al-Ījī (*Mawāqif*, 376 ; al-Jurjānī, 8/331-332) ne conteste pas la prémisse éthique, mais la prémisse **psychologique**. La menace est générale, et chaque pécheur *conjecture* (*ẓann*) qu'elle s'exécutera sur lui. L'hypothèse du pardon est une faible possibilité, un espoir, qui n'abolit pas cette conjecture. Le caractère dissuasif demeure : on peut pardonner sans encourager au péché. Pour s'en rendre compte, imagine une amende possible, mais non certaine : elle dissuade encore.",
        },
        {
          b: "p",
          t: "Ibn al-Malāḥimī (*al-Fāʾiq*, 554-555) oppose deux vertus. La **justice** divine se manifeste par la punition du grand pécheur impénitent ; le pardon relève de la **générosité**, qui convient à ceux qui se sont repentis. La distinction éclaire un point : pour les muʿtazilites, le pardon n'est pas mauvais en soi ; il est mal placé quand il récompense l'obstination.",
        },
        { b: "h", t: "Promesse et menace : une asymétrie" },
        {
          b: "p",
          t: "Pour les ashʿarites, promesse et menace ne se traitent pas de la même façon. Manquer à une promesse est un défaut. Ne pas exécuter une menace est une **faveur louable** : la punition relève de la justice, droit du propriétaire, et le pardon est une faveur (*Mawāqif*, 387). L'argument est l'usage des sages (*ʿurf*) : on loue celui qui n'exécute pas sa menace. Al-Bāqillānī (*Tamhīd al-awāʾil*, 401) le soutient par des vers de poésie arabe qui célèbrent celui qui tient sa promesse et passe sur sa menace.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Waʿd (promesse d'un bien)", t: "Manquer à la promesse est un défaut (*naqṣ*) : Dieu y est donc exempt. La récompense est certaine par promesse." },
            { titre: "Waʿīd (menace d'un mal)", t: "Ne pas l'exécuter est un acte de générosité, louable chez les sages. La punition reste possible, jamais nécessaire." },
          ],
        },
        {
          b: "p",
          t: "Cette asymétrie suppose que l'on juge l'acte de Dieu d'après ce qui est louable entre les hommes : c'est l'analogie du visible à l'invisible (*qiyās al-ghāʾib ʿalā l-shāhid*), que les deux écoles se reprochent et dont la définition et les critiques sont données dans « Al-Ījī : la raison ne fonde pas la valeur », section « Motif contraignant, rétribution et bilan ».",
        },
        {
          b: "retenir",
          t: [
            "Le grand pécheur : fāsiq éternellement puni chez les muʿtazilites ; croyant désobéissant chez les ashʿarites, que Dieu peut pardonner et qui n'est pas puni pour l'éternité.",
            "L'argument de la menace est valide ; les ashʿarites contestent le passage de l'annonce à la nécessité (Dieu reste libre) et lisent la menace comme générale et restreinte.",
            "Le dilemme du paradis et de l'enfer est valide ; ses points faibles sont la disjonction fermée et l'exclusion de la faveur.",
            "L'argument de l'encouragement est contesté sur sa prémisse psychologique : la possibilité du pardon ne supprime pas la crainte.",
            "Asymétrie ashʿarite : la promesse lie Dieu (défaut), la menace non (faveur).",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 6
    {
      id: "eternite",
      titre: "L'éternité de la peine",
      blocs: [
        {
          b: "p",
          t: "Reste la seconde dispute : la peine du grand pécheur est-elle éternelle ? Les muʿtazilites le soutiennent à partir de leur doctrine du mérite ; les ashʿarites distinguent le croyant, que Dieu peut gracier et dont la peine, s'il est puni, n'est pas éternelle, de l'incroyant, dont ils tiennent la peine pour éternelle. On suit d'abord l'argument muʿtazilite et sa réponse, puis les cas particuliers qu'al-Ījī traite.",
        },
        { b: "h", t: "Le dommage pur et le bénéfice pur" },
        {
          b: "p",
          t: "Voici l'argument (*Mawāqif*, 376). La punition méritée est un dommage pur et continu ; la récompense méritée, un bénéfice pur et continu. On ne peut avoir à la fois l'un et l'autre, puisque la pureté de chacun exclut l'autre. Le fāsiq mérite la punition ; il ne reçoit donc pas la récompense ; et, sans récompense, il ne peut aller au paradis après un temps : il demeure éternellement puni.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p", "p → ¬q", "¬q → r"],
          conclusion: "r",
          legende: "L'argument de l'éternité. $p$ : le fāsiq mérite une punition (dommage pur et continu). $q$ : il mérite aussi, à un moment, une récompense (bénéfice pur et continu). $r$ : il reste éternellement puni. La deuxième prémisse est l'incompatibilité des deux états purs ; la troisième suppose qu'il n'y a pas d'autre voie vers le paradis que la récompense méritée. La forme est valide ; la troisième prémisse porte tout le poids.",
        },
        {
          b: "p",
          t: "La réponse d'al-Ījī (*Mawāqif*, 376 ; al-Jurjānī, 8/332) a trois temps. Il exclut d'abord que l'obéissance ou la désobéissance entraînent par elles-mêmes récompense ou punition : Dieu n'a aucune obligation ; le mérite n'existe pas au sens muʿtazilite. Il **concède**, pour la discussion, que la pureté du dommage et du bénéfice entraîne la continuité. Il ajoute enfin que Dieu peut **abolir à la fois la récompense et la punition**, et faire entrer au paradis par faveur (*faḍl*), ce qui n'est pas une récompense. C'est une **troisième voie** qui échappe à la disjonction récompense/punition : elle s'attaque à la troisième prémisse.",
        },
        { b: "h", t: "Un savoir qui ne sauve pas ?" },
        {
          b: "p",
          t: "Les muʿtazilites ajoutent un argument par assimilation. Le fāsiq possède un savoir théorique de Dieu, disent-ils, mais ce savoir-là ne sauve pas de la punition éternelle les juifs et les chrétiens, qui l'ont aussi, de l'avis de tous. Si le fāsiq n'a, en plus, que ce savoir, il n'est pas sauvé par lui. On l'expose ici comme un argument : il ne s'agit pas de juger le sort de personnes, que Dieu seul connaît.",
        },
        {
          b: "p",
          t: "Les ashʿarites contestent la prémisse selon laquelle le pécheur croyant n'aurait que ce savoir : sa foi n'est pas abolie par ses péchés, et elle est plus qu'une connaissance. C'est l'objet de la section suivante.",
        },
        { b: "h", t: "Le croyant qui meurt sans repentir, selon al-Ījī" },
        {
          b: "p",
          t: "Pour al-Ījī (*Mawāqif*, 379 ; al-Jurjānī, 8/336-337), les grands péchés n'abolissent pas la foi. Le croyant qui commet un péché grave n'occupe aucune position intermédiaire : il sera avec les croyants au paradis. S'il meurt sans repentir, Dieu peut tout lui pardonner ; s'Il le punit, Il ne l'y laisse pas éternellement, et Il le fait entrer au paradis. La preuve scripturaire est un verset sur le bien du poids d'un atome.",
        },
        {
          b: "p",
          t: "Le Coran dit : « Quiconque aura fait un bien du poids d'un atome le verra » (Coran 99:7), et « quiconque aura fait un mal du poids d'un atome le verra » (Coran 99:8). Le texte arabe est donné dans « Inconscient, soi, affects et identité personnelle ».",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La foi du grand pécheur n'est pas abolie par son péché.",
            "Toute foi reçoit sa récompense (le bien, même minuscule, sera vu).",
            "La récompense n'a lieu qu'au paradis.",
            "Donc, s'il est puni, il l'est d'abord, puis il entre au paradis.",
          ],
        },
        {
          b: "p",
          t: "Pourquoi d'abord la punition, puis la récompense, et non l'inverse ? Raisonnement par le **lieu** : le paradis est le seul lieu de récompense, et ses habitants n'y connaissent ni crainte ni tristesse ; l'enfer n'est pas un lieu de récompense. Un croyant puni sera donc d'abord puni, en enfer, puis récompensé, au paradis ; la récompense ne peut précéder la punition.",
        },
        { b: "h", t: "L'obstiné et celui qui ne trouve pas" },
        {
          b: "p",
          t: "Faut-il distinguer l'**obstination** (*ʿinād*), celle de l'incroyant qui rejette la vérité reconnue, de l'**ignorance de bonne foi** (*jahl*), celle de qui cherche sans trouver de preuve convaincante ? Al-Ījī, tel que la thèse le rapporte, ne distingue pas : tous deux sont éternellement punis, d'après le Coran, la Sunna et le consensus ; aucun ancien n'a fait cette distinction, et les incroyants du temps du Prophète n'étaient pas tous obstinés. Deux muʿtazilites ont une position plus nuancée : al-Jāḥiẓ (m. 255/869) et al-ʿAnbarī (m. 168/785) excluent la punition éternelle de celui qui a cherché sans être guidé.",
        },
        {
          b: "rem",
          titre: "À lire avec prudence",
          t: "Le texte rapporte ici des positions de théologiens, non un jugement sur des personnes. Les dates des deux muʿtazilites sont celles qu'indique la thèse. La distinction entre obstination et ignorance de bonne foi est l'une des plus discutées dans l'histoire du kalām ; on ne l'abordera pas au-delà de ce que ces sources en disent.",
        },
        { b: "h", t: "Le sceau des cœurs" },
        {
          b: "p",
          t: "Al-Ījī justifie ainsi le châtiment éternel de qui a cherché sans être guidé : ils ont d'abord refusé de croire ; Dieu a ensuite **scellé** (*khatm*) leur cœur ; et ils ne pouvaient plus croire. Les ashʿarites lisent les versets du sceau comme un empêchement complet de la foi.",
        },
        {
          b: "ex",
          titre: "Coran 2:7",
          t: [
            "خَتَمَ ٱللَّهُ عَلَىٰ قُلُوبِهِمْ وَعَلَىٰ سَمْعِهِمْ وَعَلَىٰٓ أَبْصَٰرِهِمْ غِشَٰوَةٌ وَلَهُمْ عَذَابٌ عَظِيمٌ — « Dieu a scellé leurs cœurs et leur ouïe ; sur leurs yeux est un voile, et ils auront un grand châtiment » (Coran 2:7).",
          ],
        },
        {
          b: "p",
          t: "Le schéma est celui d'une **culpabilité en deux temps** : d'abord un refus libre, puis le scellement, qui en est la conséquence. Il rejoint la capacité engagée d'al-Ashʿarī (voir la section sur le degré bas). L'objection muʿtazilite est immédiate : si Dieu scelle, comment blâmer ? Elle ramène au cœur du débat sur le jabr, traité dans « Contrainte et choix : positions et débats ottomans ».",
        },
        { b: "h", t: "Brûler sans mourir" },
        {
          b: "p",
          t: "Pour le châtiment des incroyants, al-Ījī invoque le consensus (*Mawāqif*, 387) et défend deux thèses : l'éternité du feu, et la possibilité de brûler sans mourir. L'adversaire objecte, d'un point de vue physiologique, que la vie suppose une structure physique et un équilibre des humeurs (*akhlāṭ*) ; un corps qui brûle sans cesse cesserait de vivre.",
        },
        {
          b: "p",
          t: "La réponse (al-Jurjānī, 8/335) tient à la théorie ashʿarite de la vie. La vie est un accident que Dieu crée à chaque instant, non une conséquence des conditions matérielles : Dieu peut continuer à créer la vie dans un corps qui brûle, tout en lui fournissant une structure qui n'est pas détruite. L'objection suppose que la structure *cause* la vie ; c'est ce que nie l'occasionnalisme, présenté dans « Causalité naturelle et divine, occasionnalisme ».",
        },
        {
          b: "retenir",
          t: [
            "Argument de l'éternité : dommage pur et bénéfice pur incompatibles ; sa prémisse décisive suppose qu'il n'y a pas de faveur. Al-Ījī exclut le mérite et ouvre la voie de la faveur.",
            "Le croyant pécheur : la foi n'est pas abolie ; Dieu peut tout pardonner ; la peine, si elle a lieu, précède la récompense et n'est pas éternelle.",
            "Obstination et ignorance de bonne foi : al-Ījī ne les distingue pas ; al-Jāḥiẓ et al-ʿAnbarī, si.",
            "Sceau des cœurs : refus libre, puis scellement. Brûler sans mourir : la vie créée à chaque instant.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 7
    {
      id: "annulation",
      titre: "Annuler le mérite ou la peine : iḥbāṭ, repentir, intercession",
      blocs: [
        {
          b: "p",
          t: "Une peine méritée peut-elle tomber ? Une récompense méritée peut-elle disparaître ? Trois voies : l'annulation des œuvres par une faute plus grande (*iḥbāṭ*), le repentir (*tawba*) et l'intercession (*shafāʿa*). Pour les muʿtazilites, ces mécanismes obéissent à des règles, puisque le mérite est une cause. Pour les ashʿarites, tout dépend de Dieu, qui a promis ce qu'Il a promis.",
        },
        { b: "h", t: "Annuler une récompense : l'iḥbāṭ" },
        {
          b: "def",
          titre: "iḥbāṭ et takfīr",
          t: [
            "L'**iḥbāṭ** est l'annulation d'une récompense méritée par une faute plus grave ou par le regret de l'acte. Le **takfīr** (au sens muʿtazilite de la doctrine du mérite, à ne pas confondre avec le fait de déclarer quelqu'un mécréant) est son contraire : l'effacement de péchés méritant punition par une obéissance supérieure.",
          ],
        },
        {
          b: "p",
          t: "Selon la doctrine, une récompense méritée n'est abolie que par deux causes : le **regret** (*nadam*) de l'acte, ou un **péché plus grand**, c'est-à-dire la mécréance et le péché grave. Al-Ījī (*Mawāqif*, 379) concède que la mécréance abolit les autres récompenses, sur preuve scripturaire, mais il refuse que le grand péché d'un croyant abolisse tout. Certains muʿtazilites eux-mêmes tiennent que, si la récompense l'emporte, elle demeure : c'est la « balance » (*muwāzana*) que les sources muʿtazilites rattachent à Abū Hāshim al-Jubbāʾī (m. 321/933), par différence avec la position plus tranchée de son père Abū ʿAlī.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Annulation totale", t: "Un grand péché efface toute autre récompense, qui qu'en soit le poids. C'est l'effet qu'ont en vue les muʿtazilites dans leurs arguments sur le fāsiq." },
            { titre: "Balance", t: "On met en balance mérites et démérites : le plus lourd l'emporte, et il ne reste que la différence." },
            { titre: "Position d'al-Ījī", t: "La mécréance abolit les récompenses par la Loi ; le grand péché d'un croyant ne les abolit pas : sa foi demeure, et sa récompense avec elle." },
          ],
        },
        { b: "h", t: "Annuler une peine : trois voies" },
        {
          b: "p",
          t: "Pour les muʿtazilites, la punition méritée peut tomber de trois manières. Par le **repentir** (*tawba*). Par une **obéissance supérieure** au péché, mais seulement pour les péchés véniels (*ṣaghāʾir*) : pour le grand péché, le repentir seul suffit. Enfin par une **remise initiale** de Dieu, sans repentir ni compensation : c'est sur elle que les écoles muʿtazilites se divisent (*Sharḥ*, 644-647 ; voir ci-dessous).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Bassoriens", t: "La remise sans conditions est une possibilité rationnelle, que ʿAbd al-Jabbār tient pour non actuelle." },
            { titre: "Bagdadiens", t: "Ni l'une ni l'autre : la punition est un **luṭf** (une grâce dissuasive) que Dieu doit au mukallaf, et le meilleur (*aṣlaḥ*) l'exige : voir « Dieu, obligation et mensonge divin » pour le luṭf et « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) » pour l'aṣlaḥ." },
            { titre: "Ashʿarites", t: "Le pardon est possible, y compris pour le grand péché du croyant : il relève de la faveur de Dieu (voir la section sur le pardon)." },
          ],
        },
        { b: "h", t: "La tawba : définition et cas limite" },
        {
          b: "def",
          titre: "tawba",
          t: "Pour al-Ījī (*Mawāqif*, 380), la **tawba** est le **remords** (*nadam*) du péché *en tant que péché*, accompagné de la **résolution** (*ʿazm*) de ne plus y revenir, alors qu'on a le pouvoir de le commettre.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le remords, pour la bonne raison", t: "Regretter parce que c'est un péché. Qui renonce à l'alcool pour sa santé, ou parce qu'il lui a nui, ne se repent pas : son regret vise un dommage, non le péché." },
            { titre: "La résolution, avec le pouvoir de pécher", t: "L'engagement de ne pas recommencer n'a de sens que pour qui garde la capacité de recommencer." },
          ],
        },
        {
          b: "p",
          t: "Cela soulève un cas limite : celui qui n'a plus la capacité physique de commettre l'acte (un mutilé, un infirme). Selon la définition stricte, il ne se repent pas, puisque sa résolution ne coûte rien. Al-Jurjānī (*Sharḥ*, 8/343) et al-Kirmānī (429a) répondent que le remords suffit : son repentir est accepté, comme celui qui se repent sur son lit de mort.",
        },
        { b: "h", t: "Les conditions muʿtazilites et les réponses d'al-Ījī" },
        {
          b: "p",
          t: "Les muʿtazilites exigent trois conditions de la tawba : la **restitution des torts** (*radd al-maẓālim*), ne pas retourner au péché, **maintenir** le remords. Al-Ījī répond à chacune (*Mawāqif*, 381 ; al-Jurjānī, 8/344).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Restitution des torts", t: "C'est une obligation **distincte**, condition de la réparation, non un élément de l'essence de la tawba. On distingue condition et essence." },
            { titre: "Ne pas retourner au péché", t: "On exige la **résolution** de ne pas recommencer, non l'impossibilité de la rechute. En cas de rechute, une nouvelle tawba est possible." },
            { titre: "Maintenir le remords", t: "Le maintenir toute la vie serait une difficulté que la religion n'exige pas. On distingue la continuité **potentielle**, suffisante, et la continuité **réelle**." },
          ],
        },
        { b: "h", t: "L'efficacité du repentir" },
        {
          b: "p",
          t: "Reste la question de la cause. Pour les Bassoriens, la tawba est une **cause** qui fait tomber la punition (ʿAbd al-Jabbār, *Sharḥ*, 790) : le repentir produit son effet, comme l'acte produit le mérite. Pour al-Ījī, tout dépend de Dieu, qui peut accepter ou refuser. Les Bagdadiens rejoignent al-Ījī sur ce point : Dieu seul, par faveur, abolit la punition.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Modèle « cause-effet »", t: "Le repentir est la cause qui fait tomber la peine méritée. La rétribution suit des règles que la raison connaît." },
            { titre: "Modèle « faveur »", t: "Dieu accepte le repentir parce qu'Il l'a annoncé, et non parce qu'Il y est tenu : la certitude vient de la promesse, non d'une obligation rationnelle (position ashʿarite habituelle)." },
          ],
        },
        { b: "h", t: "L'intercession (shafāʿa)" },
        {
          b: "def",
          titre: "shafāʿa",
          t: "La **shafāʿa** est la demande faite à Dieu par un intercesseur en faveur d'un autre. Ce qui est en jeu ici est l'intercession du Prophète le jour du jugement.",
        },
        {
          b: "p",
          t: "Il y a accord sur son **existence** et sur son **exclusion des mécréants**. Le désaccord porte sur qui l'obtient : le grand pécheur croyant, ou seulement les repentis. Les versets que chacun invoque se lisent à la lumière de cette question.",
        },
        {
          b: "ex",
          titre: "Textes de référence (40:18 et 47:19)",
          t: [
            "« Qui peut intercéder auprès de Lui sans Sa permission ? » (Coran 2:255, fragment ; le texte arabe est donné dans « Les propositions »).",
            "مَا لِلظَّٰلِمِينَ مِنْ حَمِيمٍ وَلَا شَفِيعٍ يُطَاعُ — « Les injustes n'auront ni ami proche ni intercesseur qu'on écoute » (Coran 40:18, fragment).",
            "وَٱسْتَغْفِرْ لِذَنۢبِكَ وَلِلْمُؤْمِنِينَ وَٱلْمُؤْمِنَٰتِ — « Demande pardon pour ton péché et pour les croyants et les croyantes » (Coran 47:19, fragment).",
          ],
        },
        {
          b: "p",
          t: "**Les muʿtazilites** (ʿAbd al-Jabbār, *Sharḥ*, 688-689) refusent l'intercession pour le fāsiq : elle reviendrait à récompenser qui n'en mérite pas, ce qui est qabīḥ, et le mukallaf n'entre pas par faveur. Elle ne profite qu'aux repentis, pour augmenter leurs récompenses et leurs degrés. Ils invoquent des textes généraux du type de 40:18 ; les ashʿarites répondent, selon la réponse classique, que ce verset vise les injustes au sens de mécréants : le Coran emploie en effet *ẓulm* pour l'association à Dieu, qu'il appelle « une injustice énorme » (31:13), et le contexte du verset est celui du Jour qui approche, face aux incroyants. Il n'exclut donc pas l'intercession pour le croyant pécheur. Les muʿtazilites répondent que le mot est général et que sa restriction doit être prouvée.",
        },
        {
          b: "argument",
          l: "prop",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "L'argument muʿtazilite contre l'intercession. $p$ : le Prophète intercède pour le fāsiq. $q$ : cela revient à récompenser sans mérite. $r$ : Dieu fait un qabīḥ. La forme est valide. Les ashʿarites ne contestent pas la forme, mais la deuxième prémisse : demander à Dieu de faire grâce n'est pas Lui demander de récompenser.",
        },
        {
          b: "p",
          t: "**Al-Ījī** tient que l'intercession sert surtout à sauver les grands pécheurs de l'enfer, soit en demandant pardon avant leur entrée, soit en abrégeant leur punition. Il s'appuie sur le verset 47:19 et sur un hadith : « شفاعتي لأهل الكبائر من أمتي » — « Mon intercession est pour les auteurs de grands péchés de ma communauté » (recueilli par Abū Dāwūd, n° 4739 ; al-Tirmidhī, n° 2435 ; Ibn Mājah, n° 4310). Le raisonnement tient en trois lignes : Dieu a ordonné au Prophète de demander pardon pour les croyants ; demander pardon est une forme d'intercession ; donc l'intercession en faveur des croyants pécheurs est établie.",
        },
        { b: "h", t: "Le spécifique l'emporte sur le général" },
        {
          b: "p",
          t: "Rāzī, que reprend al-Jurjānī (*Sharḥ*, 8/342), invoque une règle d'uṣūl al-fiqh : *al-khāṣṣ muqaddam ʿalā l-ʿāmm*, le spécifique restreint le général (*takhṣīṣ*). Les preuves muʿtazilites contre l'intercession sont **générales** (valables pour tous les individus et tous les temps) ; celles des ashʿarites sont **spécifiques** (le Prophète, les grands pécheurs de sa communauté). Le spécifique est donc préféré.",
        },
        {
          b: "ex",
          titre: "Appliquer la règle",
          t: "Règle générale : « les grands pécheurs sont punis ». Texte spécifique : « mon intercession est pour les auteurs de grands péchés de ma communauté ». La règle générale reste valable pour tous les grands pécheurs à l'exception de ceux que l'intercession atteint ; le texte spécifique ne l'annule pas, il en restreint le champ.",
        },
        {
          b: "rem",
          titre: "Une exception n'est pas une contradiction",
          t: "Raisonner ainsi, c'est admettre qu'une règle générale souffre des exceptions sans cesser d'être une règle, ce qui est le propre d'un raisonnement qui peut être défait par une information plus précise. La logique en donne un aperçu : pourquoi *si p alors q* ne permet pas de conclure *si p et r alors q* est expliqué dans « Ce qui ne vaut plus » (logique « Logique conditionnelle »). Les muʿtazilites répondent que leurs textes ne souffrent pas d'exception, et que la restriction doit elle-même être prouvée.",
        },
        {
          b: "histoire",
          titre: "Rāzī et l'intercession",
          t: "Rāzī est, selon la thèse, le plus prolifique des ashʿarites sur la question : il y revient plusieurs fois dans son grand commentaire (*Mafātīḥ al-ghayb*, aussi appelé *Tafsīr al-kabīr*, 3/494-500 et ailleurs).",
        },
        {
          b: "retenir",
          t: [
            "Iḥbāṭ : une récompense méritée tombe par le regret ou par une faute plus grande ; al-Ījī n'admet pas que le grand péché du croyant abolisse tout.",
            "Tawba : remords du péché comme péché et résolution de ne pas recommencer, avec le pouvoir de le commettre ; cas limite de l'impuissant.",
            "Efficacité : cause chez les Bassoriens, faveur divine chez al-Ījī et les Bagdadiens.",
            "Intercession : existence et exclusion des mécréants admises par tous ; les muʿtazilites la réservent aux repentis ; al-Ījī l'étend aux grands pécheurs croyants ; le spécifique restreint le général.",
          ],
        },
      ],
    },
    // ───────────────────────────────────────────── 8
    {
      id: "bilan",
      titre: "Bilan : ce qui sépare et ce qui rapproche",
      blocs: [
        {
          b: "p",
          t: "Reprends les arguments des sections précédentes : presque tous ont la même forme. Une prémisse dit « tel acte serait qabīḥ de la part de Dieu » (charger de l'impossible, punir sans mérite, pardonner à l'impénitent, laisser la menace sans effet), et un modus tollens ou un syllogisme disjonctif en tire la conclusion. Les formes sont valides ; le désaccord est un désaccord de **prémisses**, et la prémisse en cause est toujours la même : Dieu est-Il soumis à une norme que la raison connaît ? On est ramené au débat de « Ḥusn et qubḥ : définitions et trois sens » et de « Al-Ījī : la raison ne fonde pas la valeur ». Ce chapitre montre ce que ce choix initial produit, question après question.",
        },
        { b: "h", t: "Qui dit quoi" },
        {
          b: "cartes",
          items: [
            { titre: "L'obligation de l'impossible", t: "Muʿtazilites : ni possible ni actuelle. Ashʿarites : possible ; actuelle seulement au degré bas (annonce, pouvoir simultané) ; les deux autres degrés non actuels." },
            { titre: "Le fondement de la récompense", t: "Bassoriens : nécessaire, car l'obligation est pénible et une peine sans bénéfice est un mal. Bagdadiens (al-Kaʿbī) : non nécessaire, donnée par générosité. Al-Ījī : un don, que Dieu fera par promesse." },
            { titre: "Le grand pécheur", t: "Muʿtazilites : fāsiq, éternellement puni s'il meurt sans repentir ; pardonner ou récompenser serait qabīḥ sous plusieurs aspects ; le grand péché annule les autres récompenses (la balance exceptée). Ashʿarites : croyant désobéissant, qui n'est pas éternellement en enfer." },
            { titre: "Menace et pardon", t: "Muʿtazilites : la menace oblige, le pardon encourage au péché. Ashʿarites : ne pas exécuter la menace est louable ; le pardon est une faveur." },
            { titre: "Le repentir", t: "Bassoriens : cause qui fait tomber la peine, à trois conditions. Al-Ījī et Bagdadiens : Dieu seul accepte, par faveur ; deux éléments (remords, résolution)." },
            { titre: "L'intercession", t: "Accord sur son existence et sur l'exclusion des mécréants. Muʿtazilites : réservée aux repentis, pour élever leurs degrés. Ashʿarites : étendue aux grands pécheurs croyants." },
          ],
        },
        { b: "h", t: "Ce que les deux écoles partagent" },
        {
          b: "liste",
          items: [
            "La Loi, en fait, n'impose pas ce qui est hors de portée (Coran 2:286), sauf le cas très particulier du degré bas, que tous admettent comme tel.",
            "Le mukallaf incroyant ou pécheur est tenu par la Loi (consensus).",
            "La récompense des obéissants et l'intercession du Prophète existent.",
            "Dieu ne ment pas : ce qu'Il promet est certain, par le raisonnement de chacun.",
          ],
        },
        { b: "h", t: "Ce que le débat apporte à la théologie islamique" },
        {
          b: "p",
          t: "Pour la théologie, ce chapitre apporte d'abord une distinction salutaire entre ce que Dieu **peut** et ce qu'Il **fait**. L'ashʿarite qui tient l'obligation de l'impossible pour possible ne soutient pas qu'elle existe : il pose que rien ne limite Dieu de l'extérieur, et il rappelle, avec le Coran, que la Loi n'a pas excédé la capacité. Le muʿtazilite qui la tient pour impossible ne nie pas l'omnipotence : il la lit à travers la justice. La divergence est donc moins sur le contenu de la Loi, que les deux écoles reçoivent identique, que sur le fondement que la raison peut lui donner.",
        },
        {
          b: "p",
          t: "Elle apporte ensuite une réponse à l'objection d'arbitraire. Elle ne l'élimine pas ; elle la déplace. Chaque camp en paie le prix.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le prix muʿtazilite", t: "La liberté de Dieu est limitée par une norme rationnelle, et certains résultats (le fāsiq éternellement puni, l'intercession refusée au grand pécheur) paraissent plus durs que ceux des textes que les ashʿarites invoquent." },
            { titre: "Le prix ashʿarite", t: "Le sens de la justice divine se réduit à la fidélité à la promesse. Les muʿtazilites objectent que cela rend les engagements de Dieu moins intelligibles pour la raison. Le reproche d'al-Qasṭallānī montre la tension : parler de « défaut » pour la rupture d'une promesse revient à un jugement de valeur sur l'acte divin." },
          ],
        },
        {
          b: "p",
          t: "Pour la confiance en la révélation, l'enjeu est de savoir ce qui garantit les promesses. Pour les uns, c'est la raison ; pour les autres, la véracité de la parole divine et la perfection de Dieu. Les deux garanties convergent sur le résultat, la certitude de ce que Dieu a promis, et ne se distinguent que par leur fondement (voir « Dieu, obligation et mensonge divin » pour l'argument de la véracité).",
        },
        {
          b: "rem",
          titre: "Pour prolonger",
          t: "Le but de l'obligation et le meilleur (aṣlaḥ) : « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ». La contrainte et le choix chez les théologiens ottomans : « Contrainte et choix : positions et débats ottomans ». La logique de l'obligation et du possible : « Logique déontique » et « Logique modale ».",
        },
      ],
    },
  ],
  exercices: [
    // ───────────── niveau 1
    {
      id: "e01",
      niveau: 1,
      notions: ["cadre"],
      type: "qcm",
      question: "Que désigne le mot taklīf ?",
      options: [
        o("L'imposition d'une obligation ou d'une interdiction à un être responsable (le mukallaf).", "C'est le sens du mot : charger quelqu'un d'une chose qui exige un effort.", true),
        o("La récompense due à celui qui obéit.", "C'est le thawāb ; le taklīf est ce qui peut le mériter."),
        o("Le repentir du pécheur.", "C'est la tawba, qui vient après une désobéissance."),
        o("L'intercession du Prophète le jour du jugement.", "C'est la shafāʿa, qui concerne la peine et non la charge."),
      ],
    },
    {
      id: "e02",
      niveau: 1,
      notions: ["cadre"],
      type: "vraifaux",
      affirmation: "Dire qu'un taklīf est possible (jāʾiz) et dire qu'il est actuel (wāqiʿ), c'est dire la même chose.",
      juste: false,
      pourquoi: "Ce sont deux questions distinctes : le possible est ce que Dieu pourrait faire, l'actuel ce qu'Il a fait. L'actuel implique le possible, non l'inverse : on peut dire « possible, mais jamais arrivé ».",
    },
    {
      id: "e03",
      niveau: 1,
      notions: ["degres"],
      type: "nombre",
      question: "Combien de degrés al-Ījī distingue-t-il dans le taklīf mā lā yuṭāq ?",
      reponse: 3,
      pourquoi: "Un degré bas (impossibilité empruntée : annonce divine, pouvoir simultané), un degré moyen (actes hors de portée mais concevables) et un degré haut (impossible logique).",
    },
    {
      id: "e04",
      niveau: 1,
      notions: ["abu-lahab"],
      type: "qcm",
      question: "Quelle sourate annonce qu'Abū Lahab brûlera dans un feu flamboyant ?",
      options: [
        o("Al-Masad (111).", "C'est elle : « Il brûlera dans un feu flamboyant » est son verset 3.", true),
        o("Al-Ikhlāṣ (112).", "Elle proclame l'unicité de Dieu ; elle ne nomme pas Abū Lahab."),
        o("Al-Fātiḥa (1).", "C'est l'ouverture du Coran ; elle ne parle d'aucun individu."),
        o("Al-Baqara (2).", "Elle est la plus longue ; on y trouve 2:286 sur la charge selon la capacité, mais pas ce verset."),
      ],
    },
    {
      id: "e05",
      niveau: 1,
      notions: ["contre-mutazilite"],
      type: "vraifaux",
      affirmation: "Pour les muʿtazilites, Dieu peut imposer un acte qui dépasse la capacité du mukallaf, pourvu qu'Il l'ait annoncé.",
      juste: false,
      pourquoi: "Pour eux, le taklīf mā lā yuṭāq n'est ni possible ni actuel : charger de l'impossible est qabīḥ, et Dieu est exempt de tout qabīḥ.",
    },
    {
      id: "e06",
      niveau: 1,
      notions: ["recompense"],
      type: "vraifaux",
      affirmation: "Selon ʿAbd al-Jabbār et Ibn al-Malāḥimī, mettre quelqu'un en peine sans bénéfice en retour est une injustice, ce qui rend la récompense nécessaire.",
      juste: true,
      pourquoi: "Le taklīf comporte une peine ; une peine sans bénéfice serait injuste ; Dieu n'est pas injuste ; donc le taklīf comporte un bénéfice, qui est la récompense.",
    },
    {
      id: "e07",
      niveau: 1,
      notions: ["intercession"],
      type: "qcm",
      question: "Sur quel point tous s'accordent-ils au sujet de l'intercession du Prophète ?",
      options: [
        o("Elle existe, et elle n'atteint pas les mécréants.", "C'est le point commun. Le désaccord porte sur le grand pécheur croyant.", true),
        o("Elle sauve les grands pécheurs croyants de l'enfer.", "C'est la thèse d'al-Ījī ; les muʿtazilites la refusent."),
        o("Elle n'a pour effet que d'élever les degrés des repentis.", "C'est la lecture muʿtazilite, que les ashʿarites jugent trop restrictive."),
        o("Elle n'existe pas.", "Les deux écoles l'admettent ; elles divergent sur son bénéficiaire."),
      ],
    },
    {
      id: "e08",
      niveau: 1,
      notions: ["ihbat-tawba"],
      type: "qcm",
      question: "Selon al-Ījī, de quoi se compose la tawba ?",
      options: [
        o("Du remords du péché en tant que péché, et de la résolution de ne plus y revenir.", "Ce sont les deux éléments de sa définition (*Mawāqif*, 380).", true),
        o("Du remords seul, quelle qu'en soit la raison.", "Le remords doit viser le péché comme péché ; renoncer pour sa santé n'est pas une tawba."),
        o("De la restitution des torts, avant tout autre élément.", "C'est une condition muʿtazilite ; pour al-Ījī, c'est une obligation distincte, non l'essence de la tawba."),
        o("D'une punition subie dans l'au-delà.", "La punition est ce que le repentir peut faire tomber, non ce qui le constitue."),
      ],
    },
    // ───────────── niveau 2
    {
      id: "e09",
      niveau: 2,
      notions: ["degres"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, tout taklīf actuel est possible, mais tout taklīf possible n'est pas actuel.",
      juste: true,
      pourquoi: "L'actuel implique le possible ; la réciproque est fausse. Le degré moyen est possible, mais n'a jamais eu lieu.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["pouvoir-simultane"],
      type: "qcm",
      question: "Dans l'argument que ʿAbd al-Jabbār retourne contre les ashʿarites, pourquoi tout taklīf serait-il au-delà de la capacité ?",
      options: [
        o("Parce que l'ordre précède l'acte, alors que, selon les ashʿarites, le pouvoir ne naît qu'avec l'acte.", "Au moment de l'ordre, le sujet n'a donc pas encore le pouvoir d'obéir.", true),
        o("Parce que Dieu sait à l'avance que le mukallaf désobéira.", "C'est une autre source d'impossibilité (la science divine), qui ne concerne que certains cas."),
        o("Parce que le mukallaf n'a jamais le moindre choix.", "Les ashʿarites lui reconnaissent un choix qui accompagne l'acte."),
        o("Parce que le Coran annonce que chaque acte échouera.", "Le Coran n'annonce rien de tel ; seules quelques annonces particulières existent, comme celle d'Abū Lahab."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["degre-moyen"],
      type: "vraifaux",
      affirmation: "Pour al-Ījī, le taklīf du degré moyen (porter une montagne) est actuel : Dieu l'a imposé.",
      juste: false,
      pourquoi: "Il est possible mais non actuel, ce que l'induction et le Coran (2:286) établissent.",
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["abu-lahab"],
      type: "validite",
      premisses: ["p → q", "r", "r → (q → s)", "s → ¬p"],
      conclusion: "¬p",
      consigne: "p : Abū Lahab accomplit l'acte de foi exigé ; q : il croit tout ce que Dieu a dit ; r : Dieu a dit qu'il ne croira pas ; s : il croit qu'il ne croit pas. L'argument est-il valide ?",
      explication: "De $r$ et de $r → (q → s)$, on tire $q → s$ ; avec $p → q$ et $s → ¬p$, on obtient $p → ¬p$, donc $¬p$. Valide : toute la discussion est sur les prémisses, notamment sur la troisième.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["merite"],
      type: "qcm",
      question: "Quelles sont, selon ʿAbd al-Jabbār, les deux conditions pour mériter une récompense ?",
      options: [
        o("L'acte a un aspect de ḥusn au-delà du simple permis, et l'agent connaît cet aspect.", "Un acte seulement permis n'est pas méritoire ; sans connaissance de sa qualité, il n'y a pas de mérite.", true),
        o("L'acte est difficile, et il est accompli devant témoins.", "La difficulté fonde la nécessité de la récompense, non le mérite d'un acte ; les témoins n'y entrent pour rien."),
        o("L'acte est ordonné par Dieu, et il réussit.", "L'ordre n'est pas ce qui fait le mérite ; le succès non plus."),
        o("L'agent a un pouvoir efficace sur l'acte, et il le répète.", "C'est un souci du débat sur le pouvoir, non une condition du mérite."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["chatiment"],
      type: "qcm",
      question: "Quel statut les muʿtazilites donnent-ils au grand pécheur ?",
      options: [
        o("Ni croyant ni mécréant : un fāsiq, en position intermédiaire.", "C'est le principe de la position intermédiaire (*manzila bayna l-manzilatayn*).", true),
        o("Croyant, comme les ashʿarites.", "C'est la position ashʿarite : le grand pécheur reste croyant."),
        o("Mécréant, sans distinction.", "Pour les muʿtazilites, il n'est pas mécréant, mais dans une position intermédiaire."),
        o("Un statut que Dieu seul connaît et que les hommes ne peuvent nommer.", "Les muʿtazilites le nomment : c'est le fāsiq."),
      ],
    },
    {
      id: "e15",
      niveau: 2,
      notions: ["pardon"],
      type: "vraifaux",
      affirmation: "Pour répondre à l'argument de l'encouragement, al-Ījī nie que le pardon puisse être qabīḥ.",
      juste: false,
      pourquoi: "Il ne conteste pas la prémisse éthique, mais la prémisse psychologique : la possibilité du pardon est un espoir faible qui n'abolit pas la crainte de la menace, donc le caractère dissuasif demeure.",
    },
    {
      id: "e16",
      niveau: 2,
      notions: ["eternite"],
      type: "qcm",
      question: "Quelle « troisième voie » al-Ījī oppose-t-il à la disjonction récompense méritée / punition méritée ?",
      options: [
        o("La faveur (faḍl) : Dieu peut abolir à la fois récompense et punition et faire entrer au paradis par grâce.", "Elle n'est ni une récompense ni une punition : elle échappe à la disjonction.", true),
        o("La récompense méritée par un acte précédent.", "C'est précisément la voie que fonde le mérite muʿtazilite."),
        o("Le repentir obligatoire.", "Le repentir est une autre question ; il ne rend pas la disjonction caduque."),
        o("L'intercession du fāsiq lui-même.", "L'intercession est celle du Prophète, non celle du pécheur."),
      ],
    },
    {
      id: "e17",
      niveau: 2,
      notions: ["contre-mutazilite"],
      type: "validite",
      premisses: ["p → q", "q → r", "¬r"],
      conclusion: "¬p",
      consigne: "p : Dieu impose un acte hors de la capacité ; q : cette imposition est qabīḥ ; r : Dieu fait un qabīḥ. L'argument muʿtazilite est-il valide ?",
      explication: "$p → q$ et $q → r$ donnent $p → r$ ; avec $¬r$, on obtient $¬p$ (modus tollens). La forme est valide ; les ashʿarites contestent la première prémisse, non la forme.",
    },
    {
      id: "e18",
      niveau: 2,
      notions: ["degre-haut"],
      type: "qcm",
      question: "Lequel de ces ordres relève du degré le plus haut du taklīf mā lā yuṭāq ?",
      options: [
        o("Ordonner de réunir le noir et le blanc au même endroit et sous le même rapport.", "L'acte est exclu par son seul concept : c'est une contradiction.", true),
        o("Ordonner de porter une montagne.", "C'est le degré moyen : acte du genre de nos actes, mais au-delà de notre mesure."),
        o("Ordonner de croire à qui Dieu a annoncé qu'il ne croira pas.", "C'est le degré bas : possible en soi, exclu par une annonce."),
        o("Ordonner de prier cinq fois par jour.", "C'est un taklīf ordinaire, que le mukallaf peut exécuter."),
      ],
    },
    {
      id: "e19",
      niveau: 2,
      notions: ["motif-razi"],
      type: "vraifaux",
      affirmation: "Selon la lecture de la thèse, le seul taklīf mérité du nom d'obligation de l'impossible naît de la théorie du motif décisif de Rāzī, dont al-Ījī rejette le principe.",
      juste: true,
      pourquoi: "Si Dieu crée le motif décisif de ne pas croire, puis ordonne de croire, l'obligation est impossible à l'agent par une nécessité fabriquée en lui. Al-Ījī ne retient pas cette théorie, sinon contre les muʿtazilites.",
    },
    {
      id: "e20",
      niveau: 2,
      notions: ["ihbat-tawba"],
      type: "vraifaux",
      affirmation: "Qui renonce à l'alcool pour protéger sa santé accomplit une tawba au sens d'al-Ījī.",
      juste: false,
      pourquoi: "Le remords doit viser l'acte *en tant que péché*, non un dommage pour la santé. Sans cela, il n'y a pas de tawba.",
    },
    {
      id: "e21",
      niveau: 2,
      notions: ["intercession"],
      type: "qcm",
      question: "Pour qui l'intercession est-elle utile, selon ʿAbd al-Jabbār ?",
      options: [
        o("Pour les repentis, afin d'augmenter leurs récompenses et leurs degrés.", "Récompenser le fāsiq sans mérite serait qabīḥ ; il ne reste que cet usage.", true),
        o("Pour le fāsiq mort sans repentir.", "C'est exactement ce que ʿAbd al-Jabbār refuse."),
        o("Pour les mécréants.", "Toutes les écoles excluent les mécréants."),
        o("Pour personne : il nie l'intercession.", "Il l'admet, mais pour les seuls repentis."),
      ],
    },
    {
      id: "e22",
      niveau: 2,
      notions: ["bilan"],
      type: "qcm",
      question: "Dans les arguments de ce chapitre, souvent valides des deux côtés, sur quoi repose le désaccord entre ashʿarites et muʿtazilites ?",
      options: [
        o("Sur les prémisses : Dieu est-Il soumis à une norme rationnelle dont la violation serait qabīḥ ?", "Les formes (modus tollens, syllogisme disjonctif) sont valides ; ce sont les prémisses sur le qubḥ divin qui séparent.", true),
        o("Sur la forme logique : l'un des camps commet des erreurs de déduction.", "Les formes sont correctes des deux côtés ; l'enjeu n'est pas la logique formelle."),
        o("Sur le texte du Coran, que l'un des deux camps rejetterait.", "Les deux camps reconnaissent le Coran ; ils le lisent différemment."),
        o("Sur la nécessité de la promesse de Dieu, que les ashʿarites nieraient.", "Les ashʿarites admettent que la promesse lie Dieu, non par obligation rationnelle mais parce que la rompre serait un défaut."),
      ],
    },
    // ───────────── niveau 3
    {
      id: "e23",
      niveau: 3,
      notions: ["pardon"],
      type: "validite",
      premisses: ["s → q", "q → r", "r → ¬s"],
      conclusion: "¬s",
      consigne: "s : Dieu pardonne au grand pécheur impénitent ; q : cela incite au péché ; r : pardonner ainsi est qabīḥ. L'argument de l'encouragement est-il valide ? Quelle prémisse al-Ījī conteste-t-il ?",
      explication: "$s → q$, $q → r$, $r → ¬s$ donnent $s → ¬s$, donc $¬s$. La forme est valide. Al-Ījī conteste la première prémisse ($s → q$) : la possibilité du pardon ne supprime pas la crainte.",
    },
    {
      id: "e24",
      niveau: 3,
      notions: ["chatiment"],
      type: "validite",
      premisses: ["p ∨ q", "p → (r ∨ s)", "¬r", "¬s"],
      conclusion: "q",
      consigne: "p : le fāsiq entre au paradis ; q : il entre en enfer ; r : par récompense ; s : par faveur. Le dilemme de ʿAbd al-Jabbār est-il valide ?",
      explication: "Si $p$ avait lieu, $r ∨ s$ aurait lieu ; or $¬r$ et $¬s$ ; donc $¬p$ ; avec $p ∨ q$, on conclut $q$. Valide ; les points faibles sont la disjonction fermée et l'exclusion de la faveur.",
    },
    {
      id: "e25",
      niveau: 3,
      notions: ["chatiment"],
      type: "formaliser",
      phrase: "Le fāsiq n'entre au paradis que par récompense ou par faveur.",
      dictionnaire: { p: "le fāsiq entre au paradis", r: "il y entre par récompense", s: "il y entre par faveur" },
      attendue: "p → (r ∨ s)",
    },
    {
      id: "e26",
      niveau: 3,
      notions: ["recompense"],
      type: "validite",
      premisses: ["p ∨ q", "¬q", "p → (r ∨ s)", "¬r"],
      conclusion: "s",
      consigne: "p : les taklīf ont un but ; q : ils sont frivoles ; r : le but revient à Dieu ; s : il revient aux hommes. Les premiers étages de la cascade basrienne sont-ils valides ?",
      explication: "De $p ∨ q$ et $¬q$, on tire $p$ ; de $p$ et de $p → (r ∨ s)$, on tire $r ∨ s$ ; avec $¬r$, on obtient $s$. Valide ; l'argument entier recommence deux fois ce mécanisme.",
    },
    {
      id: "e27",
      niveau: 3,
      notions: ["abu-lahab"],
      type: "validite",
      premisses: ["p → q", "r → (q → s)", "s → ¬p"],
      conclusion: "¬p",
      consigne: "Mêmes lettres que l'argument d'Abū Lahab, mais on oublie la prémisse « Dieu a dit qu'il ne croira pas » ($r$). L'argument reste-t-il valide ?",
      explication: "Non : avec $r$ fausse, $r → (q → s)$ est vraie sans rien exiger. Prends $p$ et $q$ vraies, $r$ et $s$ fausses : toutes les prémisses sont vraies et $¬p$ est fausse. C'est l'annonce divine qui produit l'impossibilité.",
    },
    {
      id: "e28",
      niveau: 3,
      notions: ["pouvoir-simultane"],
      type: "qcm",
      question: "Comment al-Ashʿarī répond-il à qui demande si le mécréant a le pouvoir de croire ?",
      options: [
        o("Il distingue : par incapacité (ʿajz), non ; mais parce qu'il a abandonné la foi et s'est engagé dans son contraire, il ne peut pas croire à cet instant.", "C'est la distinction entre capacité potentielle et capacité engagée.", true),
        o("Il répond que le mécréant n'a jamais aucun pouvoir.", "Il lui reconnaît la capacité potentielle de croire : il n'est pas ʿājiz."),
        o("Il répond que le pouvoir précède toujours l'acte.", "C'est la thèse muʿtazilite ; al-Ashʿarī tient le pouvoir pour simultané à l'acte."),
        o("Il nie que le mécréant soit tenu de croire.", "Le mécréant est tenu de croire, par consensus."),
      ],
    },
    {
      id: "e29",
      niveau: 3,
      notions: ["degre-haut"],
      type: "qcm",
      question: "Comment al-Juwaynī défend-il la possibilité rationnelle d'un taklīf exigeant de réunir les contraires ?",
      options: [
        o("Par la distinction entre l'ordre (amr) et la volonté (irāda) : on peut ordonner sans vouloir que l'acte ait lieu.", "C'est le cas d'un ordre donné pour éprouver, dont on ne veut pas l'exécution.", true),
        o("En soutenant que l'impossible peut être conçu comme existant.", "Concevoir l'impossible comme existant est justement ce que les adversaires jugent impossible ; ce n'est pas la réponse d'al-Juwaynī."),
        o("En niant que Dieu puisse commander.", "Cela détruirait tout taklīf."),
        o("En affirmant que cet ordre a déjà été donné.", "Le degré haut est unanimement non actuel."),
      ],
    },
    {
      id: "e30",
      niveau: 3,
      notions: ["eternite"],
      type: "qcm",
      question: "Quelle thèse permet à al-Ījī de répondre à l'objection du corps qui brûlerait sans cesse sans cesser de vivre ?",
      options: [
        o("La vie est un accident que Dieu crée à chaque instant, sans dépendre des conditions matérielles.", "Dieu peut donc continuer à créer la vie dans un corps qui brûle, en lui fournissant une structure non détruite.", true),
        o("Le corps des damnés est immatériel.", "Ce n'est pas l'argument d'al-Jurjānī, qui parle d'un corps."),
        o("Le feu de l'enfer n'est pas un vrai feu.", "La réponse ne nie pas le feu ; elle nie que la vie dépende de la structure."),
        o("La vie est la cause de la structure du corps.", "Ce n'est pas l'argument ; c'est la conception de la vie comme accident créé."),
      ],
    },
    {
      id: "e31",
      niveau: 3,
      notions: ["recompense"],
      type: "qcm",
      question: "Quelle lacune la thèse relève-t-elle dans la réponse d'al-Ījī à l'argument de la récompense nécessaire ?",
      options: [
        o("Elle réfute la version finaliste (le but des taklīf) mais laisse intacte celle de la difficulté et de la justice.", "ʿAbd al-Jabbār argumente par la difficulté, non par le but ; la réponse d'al-Ījī ne l'atteint pas.", true),
        o("Elle ne réfute aucune version.", "Elle réfute bien la version finaliste, en excluant la finalité des actes de Dieu."),
        o("Elle réfute les deux versions, mais trop brièvement.", "Elle n'en réfute qu'une."),
        o("Elle accepte la nécessité de la récompense.", "Al-Ījī la refuse, et la remplace par la promesse."),
      ],
    },
    {
      id: "e32",
      niveau: 3,
      notions: ["merite"],
      type: "vraifaux",
      affirmation: "Pour ʿAbd al-Jabbār, la connaissance qu'a l'agent de la qualité de son acte est la cause efficiente de son mérite.",
      juste: false,
      pourquoi: "La cause efficiente du mérite est l'acte lui-même ; la connaissance n'est qu'une condition. Et la cause efficiente nécessite son effet.",
    },
    // ───────────── niveau 4
    {
      id: "e33",
      niveau: 4,
      notions: ["motif-razi"],
      type: "validite",
      premisses: ["p", "p → q", "q → s", "r", "(s ∧ r) → t"],
      conclusion: "t",
      consigne: "p : Dieu crée chez le mécréant un motif décisif de ne pas croire ; q : un motif décisif nécessite l'acte correspondant ; s : le mécréant ne peut pas croire ; r : Dieu lui ordonne de croire ; t : c'est un taklīf mā lā yuṭāq au sens fort. L'argument est-il valide ? Quelle prémisse al-Ījī refuse-t-il ?",
      explication: "$p$ et $p → q$ donnent $q$ ; avec $q → s$, on obtient $s$ ; avec $r$, $s ∧ r$, donc $t$. Valide. Al-Ījī refuse $p → q$ en son fond : la théorie des motifs contraignants est celle de Rāzī.",
    },
    {
      id: "e34",
      niveau: 4,
      notions: ["degre-moyen"],
      type: "qcm",
      question: "En quoi la condition de compréhension (fahm) des muḥaqqiqūn ashʿarites s'écarte-t-elle de « devoir implique pouvoir » ?",
      options: [
        o("Ils n'exigent pas le pouvoir d'exécuter pour la validité de l'ordre, seulement que le mukallaf le comprenne.", "Le pouvoir n'est pas une condition de validité ; la Loi n'a seulement jamais excédé la capacité (2:286).", true),
        o("Ils soutiennent que Dieu a effectivement imposé des actes hors de portée.", "Pour le degré moyen, ils disent possible mais non actuel."),
        o("Ils admettent le principe, mais le réservent aux actes de Dieu.", "Ce n'est pas leur position."),
        o("Ils nient que le mukallaf doive comprendre l'ordre.", "La compréhension est justement leur condition."),
      ],
    },
    {
      id: "e35",
      niveau: 4,
      notions: ["chatiment"],
      type: "validite",
      premisses: ["p", "(p ∧ ¬q) → r", "¬r"],
      conclusion: "q",
      consigne: "p : Dieu a menacé de punir les grands pécheurs impénitents ; q : Dieu les punit ; r : Dieu ment. L'argument de la menace est-il valide ? Quelle est alors la réponse ashʿarite : contester la forme ou une prémisse ?",
      explication: "Valide : $p ∧ ¬q$ entraînerait $r$, que $¬r$ exclut ; donc $¬q$ est faux avec $p$. Les ashʿarites ne contestent pas la forme : ils lisent la menace comme générale et restreinte, ou comme information qui ne lie pas Dieu, et nient ainsi que ne pas punir soit mentir.",
    },
    {
      id: "e36",
      niveau: 4,
      notions: ["ihbat-tawba"],
      type: "qcm",
      question: "Que disent al-Jurjānī et al-Kirmānī de celui qui n'a plus la capacité physique de commettre l'acte dont il se repent ?",
      options: [
        o("Le remords suffit : son repentir est accepté, comme celui qui se repent sur son lit de mort.", "La définition stricte de la tawba suppose le pouvoir de pécher, mais ils l'assouplissent pour ce cas.", true),
        o("Il ne se repent pas : sans le pouvoir de pécher, aucune résolution n'a de sens.", "C'est ce que dit la définition stricte ; ils la nuancent."),
        o("Il doit d'abord restituer tous ses torts.", "La restitution est une obligation distincte, non une condition d'acceptation du remords dans ce cas."),
        o("Il ne peut jamais être pardonné.", "Ils disent le contraire."),
      ],
    },
    {
      id: "e37",
      niveau: 4,
      notions: ["intercession"],
      type: "qcm",
      question: "Un texte général dit que les grands pécheurs sont punis ; un texte spécifique dit que l'intercession du Prophète est pour les auteurs de grands péchés de sa communauté. Que donne la règle « le spécifique l'emporte sur le général » ?",
      options: [
        o("Le texte spécifique restreint le général : les grands pécheurs sont punis, sauf ceux que l'intercession atteint.", "C'est le *takhṣīṣ* ; le général reste valable hors de l'exception.", true),
        o("Le texte général annule le spécifique.", "C'est l'inverse de la règle."),
        o("Les deux textes se contredisent : aucun n'est retenu.", "La règle sert justement à éviter cette conclusion."),
        o("Le texte spécifique est abrogé par le général.", "L'abrogation est une autre question, qui ne relève pas de cette règle."),
      ],
    },
    {
      id: "e38",
      niveau: 4,
      notions: ["degre-haut"],
      type: "validite",
      premisses: ["q → p", "¬q"],
      conclusion: "¬p",
      consigne: "q : on conçoit l'impossible comme réellement survenant ; p : on conçoit l'impossible en général. Peut-on conclure, comme le suggère l'adversaire, qu'on ne conçoit pas l'impossible en général ?",
      explication: "Non : c'est la négation de l'antécédent. Contre-modèle : $p$ vraie, $q$ fausse. Nier le spécifique n'est pas nier le général, comme le dit al-Kirmānī.",
    },
    // ───────────── niveau 5
    {
      id: "e39",
      niveau: 5,
      notions: ["recompense", "bilan"],
      type: "qcm",
      question: "On reproche à al-Ījī : « en appelant défaut la rupture d'une promesse, vous admettez un qubḥ rationnel dans l'acte divin ». Quelle réponse le chapitre présente-t-il comme possible ?",
      options: [
        o("Le défaut (naqṣ) est une imperfection d'attribut, non un qubḥ d'acte ; ou l'on argumente par l'impossibilité du mensonge, la rupture d'une promesse en étant un.", "Cela maintient le refus de tout qubḥ rationnel dans les actes divins en déplaçant le jugement vers l'attribut.", true),
        o("Il n'y a aucun jugement de valeur dans ses prémisses.", "Qualifier de défaut est déjà un jugement : la réponse doit le replacer sur l'attribut."),
        o("Le reproche vise les muʿtazilites, non lui.", "Il lui est adressé par al-Qasṭallānī et par al-Kirmānī."),
        o("Al-Ījī reconnaît que sa thèse rejoint celle des muʿtazilites.", "Il ne le reconnaît pas ; la thèse note seulement que d'autres emploient la même méthode."),
      ],
    },
    {
      id: "e40",
      niveau: 5,
      notions: ["eternite"],
      type: "qcm",
      question: "Dans l'argument muʿtazilite de l'éternité, quelle est la stratégie d'al-Ījī ?",
      options: [
        o("Il concède, pour la discussion, la pureté et la continuité, mais nie que le mérite soit l'unique voie : la faveur est une troisième voie.", "Il s'attaque à la prémisse qui suppose qu'on n'entre au paradis que par récompense méritée.", true),
        o("Il nie l'existence de l'enfer.", "Il défend l'éternité du feu pour les incroyants."),
        o("Il nie que le dommage pur soit continu.", "Il concède la continuité pour la discussion."),
        o("Il accepte la conclusion en en changeant le nom.", "Il la rejette, au contraire."),
      ],
    },
  ],
};
