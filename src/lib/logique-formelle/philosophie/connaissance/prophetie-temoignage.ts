import type { Chapitre } from "../../contenu/types";

/** Une option de QCM : texte, explication, et si elle est la bonne. */
const o = (t: string, pourquoi: string, juste?: boolean) => ({ t, pourquoi, ...(juste ? { juste: true } : {}) });

export const prophetieTemoignage: Chapitre = {
  id: "prophetie-temoignage",
  titre: "Témoignage, miracle et preuves de la prophétie en islam",
  resume:
    "Le rapport véridique (mutawātir, āḥād) et l'épistémologie du témoignage ; le miracle (muʿjiza) comme preuve de la véracité du prophète chez al-Ījī, al-Juwaynī et Rāzī ; le problème de la circularité ; dénotation nécessaire ou habituelle du miracle ; conviction et certitude ; Hume et les miracles ; preuves internes et téléologiques ; les Barāhima ; les fonctions de la révélation.",
  notions: [
    { id: "tawatur", nom: "Le rapport véridique et le tawātur : conditions et fondement de la certitude" },
    { id: "ahad", nom: "Le rapport isolé (khabar al-wāḥid) : savoir ou présomption" },
    { id: "miracle", nom: "Le miracle (muʿjiza) : définition, conditions, acte divin" },
    { id: "preuve", nom: "La preuve par le miracle reconstruite : dilemme de Juwaynī, analogie du roi" },
    { id: "cercle", nom: "La circularité de la preuve prophétique et la distinction parole-acte" },
    { id: "denotation", nom: "Dénotation du miracle : nécessaire ou habituelle" },
    { id: "possible", nom: "Possible en soi, possible selon l'habitude, certitude de fait" },
    { id: "razi", nom: "Rāzī : conviction (qaṭʿ), certitude (yaqīn), possibilité du contraire (tajwīz)" },
    { id: "hume", nom: "Hume et les miracles : l'argument et ses objections" },
    { id: "probabilite", nom: "Témoignage et probabilité : poids des témoins, indépendance" },
    { id: "internes", nom: "Preuves internes et téléologiques de la prophétie" },
    { id: "barahima", nom: "Les Barāhima : le dilemme de l'inutilité et ses réponses" },
    { id: "fonctions", nom: "Les fonctions de la révélation" },
  ],
  sections: [
    {
      id: "temoignage",
      titre: "Le rapport véridique : mutawātir et āḥād",
      blocs: [
        {
          b: "p",
          t: "Presque tout ce que tu sais, tu le tiens de quelqu'un d'autre : que la Chine existe, la date de ta naissance, le nom de tes grands-parents. Une religion révélée fait un pas de plus : elle demande de croire sur la parole d'un homme qui dit venir de Dieu. Ce chapitre étudie les raisons qu'on peut avoir de le faire. Il va du **témoignage ordinaire** (section 1) au **miracle** qui appuie la parole d'un prophète (sections 2 à 6, avec l'objection de Hume), puis aux preuves qui ne passent pas par le miracle, à l'objection des Barāhima et aux fonctions de la révélation (sections 7 à 9).",
        },
        {
          b: "def",
          titre: "rapport (khabar) et rapport véridique (khabar ṣādiq)",
          t: [
            "Un **rapport** (*khabar*) est un énoncé qui peut être vrai ou faux ; sa vérité (*ṣidq*) est la conformité à ce qui est, son contraire est le mensonge ou le faux (*kadhib*). Voir le chapitre « Dieu, obligation et mensonge divin » (domaine « Morale et métaéthique ») pour ce vocabulaire.",
            "Un **rapport véridique** (*khabar ṣādiq*) est un rapport qui, par ses conditions mêmes, donne un savoir. Les manuels de kalām, comme celui de Taftāzānī (m. 792/1390) commentant Nasafī, comptent trois sources du savoir : les sens sains, le rapport véridique et la raison. Pour cette liste et sa place dans la théorie générale, voir « Les sources du savoir : perception, raison, a priori et innéité ».",
          ],
        },
        { b: "h", t: "Deux espèces de rapport véridique" },
        {
          b: "p",
          t: "Al-Ījī, suivant la tradition de ses manuels, distingue deux espèces de rapport véridique (*Sharḥ al-Mukhtaṣar*, 2, 399).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le mutawātir", t: "Le rapport transmis en masse : l'existence de La Mecque ou de la Chine. Sa vérité vient du rapport lui-même, de son nombre et de ses conditions de transmission : des gens si nombreux et si divers ne peuvent s'être accordés pour mentir." },
            { titre: "Le rapport du prétendant à la prophétie", t: "Celui d'un homme qui dit être envoyé de Dieu et dont la parole est appuyée par un miracle. Sa vérité ne vient pas de lui seul : elle dépend de quelque chose d'extérieur, le miracle." },
          ],
        },
        {
          b: "rem",
          titre: "Certitude interne, certitude externe",
          t: "La distinction d'al-Ījī est précise : dans le premier cas, la garantie est **interne** au rapport (ses propriétés de transmission) ; dans le second, elle est **externe** (un fait distinct de ce que dit le prétendant). Cela décide de l'ordre des questions : pour le mutawātir, on examine la transmission ; pour la prophétie, on examine le signe qui l'accompagne, objet des sections suivantes. Les manuels de logique rangent le mutawātir, avec les évidences premières, les constats, les expériences, les intuitions et les évidences accompagnées de leur preuve, parmi les prémisses certaines : voir « Les cinq arts » (logique « La logique arabe classique (manṭiq) »), qui donne aussi la discussion sur le nombre de rapporteurs et l'objection selon laquelle toute transmission est exposée à l'erreur. On ne les répète pas.",
        },
        { b: "h", t: "Pourquoi le tawātur donne-t-il la certitude ?" },
        {
          b: "def",
          titre: "tawātur",
          t: [
            "Le **tawātur** est la transmission d'un rapport par un groupe tel que l'esprit juge **inconcevable, d'après le cours habituel des choses** (*ʿāda*), qu'il se soit accordé pour mentir ou se soit trompé en bloc.",
            "Les traités d'uṣūl al-fiqh posent quatre conditions : un **nombre** suffisant (sans seuil fixe) ; un rapport fondé sur la **perception** (« j'ai vu », « j'ai entendu »), non sur une déduction ; l'**indépendance** des rapporteurs ; la **même exigence à chaque génération** de la chaîne. On distingue parfois un tawātur *verbal* (les mêmes mots) d'un tawātur *par le sens* (des rapports différents qui convergent vers un même fait).",
          ],
        },
        {
          b: "p",
          t: "La certitude repose donc sur une inférence **fondée sur l'habitude** : on ne démontre pas qu'un accord pour mentir est logiquement impossible, on constate qu'il ne se produit pas. C'est la structure que l'on retrouvera pour le miracle (section 4). Reconstruit en prémisses et conclusion :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Un grand nombre de rapporteurs indépendants rapportent, d'après ce qu'ils ont perçu, que le fait F a eu lieu.",
            "Il est inconcevable, selon le cours habituel des choses, que tous aient menti ou se soient trompés de la même manière.",
            "Or la meilleure explication de leur accord est que F a eu lieu.",
            "Donc F a eu lieu, et l'esprit en est certain.",
          ],
        },
        {
          b: "piege",
          titre: "Beaucoup de témoins ne font pas un tawātur",
          t: "La condition décisive est l'**indépendance**. Mille personnes qui répètent le même bruit venu d'une source unique valent un seul témoin. De même, un accord de la foule n'est pas tawātur si les rapporteurs n'ont pas perçu eux-mêmes ce qu'ils rapportent. Et le tawātur n'est pas le consensus (*ijmāʿ*) des savants, qui est un autre fondement.",
        },
        {
          b: "ex",
          titre: "Le calcul de l'inconcevable",
          t: "Suppose que chaque témoin, indépendamment des autres, rapporte à tort un événement qui n'a pas eu lieu avec la probabilité de 0,1. Pour trois témoins indépendants, la probabilité qu'ils se trompent tous de la même manière est de 0,1 × 0,1 × 0,1, soit 0,001. Pour dix témoins, elle est de 0,0000000001. Le calcul suppose l'indépendance ; sans elle, il est faux. Le tawātur est cette multiplication poussée jusqu'à ce que l'erreur collective devienne négligeable, et les conditions d'indépendance et de perception sont ce qui permet de multiplier.",
        },
        { b: "h", t: "Le rapport isolé : khabar al-wāḥid" },
        {
          b: "def",
          titre: "rapport isolé (khabar al-wāḥid, āḥād)",
          t: "Un rapport **isolé** (*khabar al-wāḥid*, pluriel *āḥād*) est un rapport qui n'atteint pas le tawātur : un ou quelques rapporteurs, même nombreux. Le plus souvent, il donne une **présomption** (*ẓann*), c'est-à-dire une adhésion probable, et non le savoir (*ʿilm*). Les juristes l'admettent pourtant comme fondement de l'action (*ʿamal*) : l'obligation d'agir peut reposer sur le probable.",
        },
        {
          b: "p",
          t: "Le Coran invite à la prudence envers les nouvelles dont on n'est pas sûr, et, en même temps, admet qu'un petit groupe transmette l'enseignement religieux.",
        },
        {
          b: "ex",
          titre: "Vérifier, et accepter le rapport d'un petit groupe",
          t: [
            "يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓا۟ إِن جَآءَكُمْ فَاسِقٌۢ بِنَبَإٍ فَتَبَيَّنُوٓا۟ أَن تُصِيبُوا۟ قَوْمًۢا بِجَهَٰلَةٍ فَتُصْبِحُوا۟ عَلَىٰ مَا فَعَلْتُمْ نَٰدِمِينَ (Coran 49:6)",
            "Traduction : « Ô vous qui croyez ! Si un pervers vous apporte une nouvelle, vérifiez-la, de peur de nuire à des gens par ignorance et d'avoir ensuite à regretter ce que vous avez fait. »",
            "وَمَا كَانَ ٱلْمُؤْمِنُونَ لِيَنفِرُوا۟ كَآفَّةً فَلَوْلَا نَفَرَ مِن كُلِّ فِرْقَةٍ مِّنْهُمْ طَآئِفَةٌ لِّيَتَفَقَّهُوا۟ فِى ٱلدِّينِ وَلِيُنذِرُوا۟ قَوْمَهُمْ إِذَا رَجَعُوٓا۟ إِلَيْهِمْ لَعَلَّهُمْ يَحْذَرُونَ (Coran 9:122)",
            "Traduction : « Il ne convient pas que les croyants partent tous ensemble. Pourquoi, de chacun de leurs groupes, une fraction ne part-elle pas pour s'instruire dans la religion et pour avertir son peuple à son retour, afin qu'ils soient sur leurs gardes ? »",
            "Les juristes tirent du premier verset, par déduction a contrario, qu'il ne faut pas rejeter d'emblée le rapport d'un homme intègre, et du second qu'un groupe restreint peut transmettre un enseignement qui oblige. Ce sont des raisonnements d'uṣūl, discutés ; ils ne donnent pas à eux seuls la certitude.",
          ],
        },
        { b: "h", t: "Āḥād et croyance : l'objection muʿtazilite" },
        {
          b: "p",
          t: "La question prend un tour théologique quand le rapport isolé sert à établir une **croyance** (*ʿaqīda*) et non une règle de conduite. Les muʿtazilites objectent que les rapports prophétiques sont pour la plupart isolés et ne peuvent fonder une doctrine. Al-Ījī le rencontre à propos de l'intercession du Prophète (*shafāʿa*) pour les auteurs de grands péchés : il cite le hadith « mon intercession est pour les auteurs de grands péchés de ma communauté » (Abū Dāwūd, n° 4739 ; al-Tirmidhī, n° 2435 ; Ibn Māja, n° 4310). ʿAbd al-Jabbār, dans le *Sharḥ al-uṣūl al-khamsa* (p. 691), répond que ce rapport est isolé, donc insuffisant. Son élève Shams al-Dīn al-Kirmānī (m. 786/1384) ne se contente pas d'un hadith : il en cite **plusieurs**.",
        },
        {
          b: "p",
          t: "La logique de cette réponse est celle du tawātur par le sens. Des rapports pris isolément probables peuvent, **convergents**, donner une certitude sur le fait qu'ils attestent tous, même si aucun n'atteint seul le tawātur. L'argument vaut ce que vaut l'indépendance des chaînes : s'ils remontent à une source unique, ils ne s'additionnent pas.",
        },
        { b: "h", t: "L'épistémologie contemporaine du témoignage" },
        {
          b: "p",
          t: "La philosophie moderne a repris la question en demandant si croire un témoin se justifie par autre chose que le témoignage. Voici les deux familles de réponses.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Réductionnisme", t: "On est justifié à croire un témoin parce qu'on a des raisons indépendantes de lui faire confiance (observer que ses dires se vérifient). Hume (*Enquête sur l'entendement humain*, 1748, section X) fonde la force du témoignage sur l'expérience de sa conformité aux faits. Elizabeth Fricker (« Against Gullibility », 1994) défend une version locale : on contrôle la fiabilité du témoin particulier." },
            { titre: "Anti-réductionnisme", t: "Faire confiance au témoignage est une source de savoir de plein droit. Thomas Reid (*Enquête sur l'esprit humain*, 1764) invoque un principe de véracité, qui nous porte à dire vrai, et un principe de crédulité, qui nous porte à croire. Tyler Burge (« Content Preservation », 1993) soutient qu'on a le droit d'accepter ce qu'on nous présente comme vrai, sauf raison de s'en défier. C. A. J. Coady (*Testimony*, 1992) défend que le témoignage est irréductible à la perception, la mémoire et l'inférence." },
          ],
        },
        {
          b: "p",
          t: "La tradition islamique, en exigeant du rapporteur l'intégrité et l'accès direct à ce qu'il rapporte, retrouve les deux versants : on examine le témoin (réductionnisme local), mais on admet que, les conditions remplies, le tawātur est source de savoir de plein droit. Pour les questions critiques sur un témoin, voir « Les schémas d'argumentation, un par un » (logique « Argumentation formelle »).",
        },
        {
          b: "retenir",
          t: [
            "Le rapport véridique est l'une des trois sources du savoir des manuels ; il en a deux espèces : le mutawātir (certitude interne) et le rapport du prétendant à la prophétie appuyé par un miracle (certitude externe).",
            "Le tawātur repose sur le nombre, la perception, l'indépendance et la constance à chaque génération ; sa certitude est celle de l'habitude, non d'une impossibilité logique.",
            "Le rapport isolé donne en général une présomption ; en croyance, les muʿtazilites le jugent insuffisant, et la réponse est la convergence de plusieurs rapports.",
          ],
        },
      ],
    },
    {
      id: "miracle",
      titre: "Le miracle : définition, conditions et preuve",
      blocs: [
        {
          b: "def",
          titre: "miracle (muʿjiza)",
          t: [
            "Pour al-Ījī, le **miracle** (*muʿjiza*) est ce qui est destiné à prouver la véracité de celui qui prétend à la prophétie (*Mawāqif*, p. 339). C'est un fait **extraordinaire** (*khāriq li-l-ʿāda*, qui rompt l'habitude), survenant à l'appui d'une revendication de prophétie.",
            "Tous les théologiens s'accordent sur ce point : le miracle est une confirmation de la revendication prophétique. Tout le reste de la religion repose sur la véracité du prophète, et celle-ci repose sur le miracle.",
          ],
        },
        {
          b: "p",
          t: "Les manuels distinguent le miracle du prophète d'autres faits extraordinaires : le prodige d'un saint sans prétention à la prophétie (*karāma*, que la plupart des ashʿarites admettent et que les muʿtazilites refusent en général), la sorcellerie (*siḥr*), ou les prodiges qui, selon la formule des manuels, mènent peu à peu l'impie à sa perte (*istidrāj*). C'est la **prétention à la prophétie**, liée au fait, qui fait le miracle.",
        },
        { b: "h", t: "Les conditions" },
        {
          b: "cartes",
          items: [
            { titre: "Chez al-Juwaynī : deux conditions de base", t: "Le fait doit être extraordinaire, et il doit être accompagné de la prétention. Il ajoute le **défi** (*taḥaddī*) : le prophète annonce d'avance qu'il accomplira tel acte pour prouver sa mission (*Irshād*, p. 275 ; Rāzī, *Arbaʿīn*, p. 317)." },
            { titre: "Chez al-Ījī : conformité", t: "Le miracle doit répondre à ce qu'annonce le prophète : s'il dit « mon signe est que la mer s'ouvre », la mer s'ouvre." },
            { titre: "Chez al-Ījī : absence de démenti", t: "Le miracle ne doit pas lui-même démentir le prophète. Une pierre qui dirait « c'est un faux prophète » ruinerait la preuve ; en revanche, un mort ressuscité qui le contredit ne l'invalide pas, car il peut être incroyant." },
            { titre: "Chez al-Ījī : acte ou omission", t: "Le miracle est un acte de Dieu ou une abstention (*tark*) : si le prétendant annonce que personne ne pourra porter la main à sa tête, et que Dieu ne crée pas ce pouvoir, le signe est une omission. Pour ceux qui comptent l'omission comme une chose existante, la condition devient superflue." },
          ],
        },
        { b: "h", t: "Pourquoi seul le miracle ? L'argument de Juwaynī" },
        {
          b: "p",
          t: "La majorité des théologiens tient le miracle pour la **seule** preuve valable de la véracité d'un prétendant. Al-Juwaynī en donne un argument (*Irshād*, p. 351), que voici reconstruit.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Tout signe est ordinaire (*muʿtād*) ou extraordinaire.",
            "Un signe ordinaire est accessible à tous, honnêtes ou non : il ne distingue donc pas.",
            "Un signe extraordinaire, lié à la prétention, ne peut être produit que par Dieu à l'appui d'un véridique.",
            "Donc seul le miracle prouve.",
          ],
        },
        {
          b: "argument",
          premisses: ["p → r", "r → ¬s", "p ∨ q"],
          conclusion: "s → q",
          legende: "$p$ : le signe est ordinaire ; $q$ : il est extraordinaire ; $r$ : il est accessible aussi au menteur ; $s$ : il distingue le véridique du menteur. L'argument est valide : si le signe distingue, il n'est pas accessible au menteur ; donc il n'est pas ordinaire ; donc il est extraordinaire. Il établit que l'extraordinaire est **nécessaire** pour distinguer, non qu'il est **suffisant**.",
        },
        {
          b: "p",
          t: "La réciproque (« tout signe extraordinaire lié à la prétention distingue ») est la prémisse 3, qui est le point disputé : un fait extraordinaire peut venir d'une cause naturelle rare, de sorcellerie, d'un pouvoir de l'âme. Rāzī tient que le miracle seul n'apporte pas la certitude et préfère une autre preuve (voir les sections 5 et 7).",
        },
        { b: "h", t: "Le miracle est un acte de Dieu qui tient lieu de parole" },
        {
          b: "p",
          t: "Muʿtazilites et ashʿarites s'accordent : le miracle est un **acte** divin. Pour les muʿtazilites, il est preuve parce que Dieu, juste et sage, ne peut créer un miracle pour un imposteur (ce serait tromper les gens, ce qui est qabīḥ). Pour al-Ījī, c'est un acte qui **tient lieu d'une assertion** : Dieu le crée avec le sens « mon serviteur dit vrai ».",
        },
        {
          b: "ex",
          titre: "L'analogie du roi (al-Juwaynī, reprise par al-Ījī, *Mawāqif*, p. 341)",
          t: "Un homme déclare devant une foule qu'il est l'envoyé du roi, puis demande au roi, si ce qu'il dit est vrai, de rompre son habitude et de quitter son siège pour un autre. Le roi le fait. Son geste équivaut à une déclaration claire : « cet homme dit vrai ». Le geste du roi joue le rôle du **miracle**, l'envoyé représente le **prétendant**, le roi est **Dieu**. Pour Juwaynī, la demande doit précéder l'acte : c'est le défi.",
        },
        {
          b: "p",
          t: "Du point de vue de la philosophie du langage, le miracle est un **énoncé en acte** : une action à valeur d'assertion, comme un signe de tête vaut un « oui ». Sur ce phénomène, voir « Actes de langage, implicature et communication ». Reste que c'est une **analogie**, et qu'une analogie est exposée à la désanalogie : un roi est un homme qui peut avoir d'autres raisons de se lever, Dieu est l'auteur de tout. Rāzī n'y voit pas, dans les *Maṭālib* (8, 61-64), un argument fort.",
        },
        { b: "h", t: "La preuve par le miracle, en forme complète" },
        {
          b: "p",
          t: "Dès ses premiers écrits (*Ishāra*, *Nihāya*, *Muḥaṣṣal*, *Arbaʿīn*, *Khamsūn*), Rāzī suit la voie ashʿarite classique : qui prétend être prophète et accomplit des miracles dans les conditions requises est un vrai prophète. Reconstruite :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Dieu seul crée les événements surnaturels.",
            "Il ne soutient pas un imposteur par un miracle (voir les sections 4 et 5 pour ce qui fonde cette prémisse).",
            "X prétend être prophète et accomplit un miracle dans les conditions requises.",
            "Donc X est un prophète véridique.",
          ],
        },
        {
          b: "p",
          t: "La preuve est dite **externe** : le miracle n'est pas essentiel à la prophétie, il en est le signe. Dans la théologie ashʿarite, la prophétie est établie par un ordre divin, non par les qualités du prophète : Rāzī écrit que « la prophétie n'est pas acquise » (*Tafsīr*, 18, 110), tout en nuançant ailleurs (19, 96) que la question ne se réduit pas au choix entre don divin et aptitude du prophète que soutiennent certains falāsifa. Un tel examen de la prétention elle-même, **interne**, vient ensuite (section 7).",
        },
        {
          b: "retenir",
          t: [
            "Le miracle est un fait extraordinaire, lié à une prétention de prophétie, acte ou abstention de Dieu.",
            "Juwaynī établit que seul l'extraordinaire distingue ; il reste à établir qu'il suffit.",
            "Pour les ashʿarites, le miracle est un acte qui tient lieu d'assertion, comme le geste du roi.",
          ],
        },
      ],
    },
    {
      id: "cercle",
      titre: "Circularité de la preuve prophétique",
      blocs: [
        {
          b: "p",
          t: "Quand al-Ījī demande ce qui garantit que Dieu ne ment pas, il écarte deux arguments et retient le troisième : le prophète rapporte que Dieu est véridique, et le prophète est véridique, car cela est connu dans la religion. Il le retient parce qu'il s'appuie sur la révélation (*samʿ*) et non sur un jugement rationnel de qubḥ. L'exposé des trois arguments se trouve dans « Dieu, obligation et mensonge divin » ; ici on étudie la **structure logique** de l'objection et de la réponse.",
        },
        { b: "h", t: "Deux tâches à ne pas confondre" },
        {
          b: "cartes",
          items: [
            { titre: "Tâche A : prouver qu'un homme est prophète", t: "Elle s'adresse à tout esprit qui accepte l'existence de Dieu. Elle n'a besoin ni de la véracité divine ni du texte de la révélation : un fait extraordinaire, lié à une prétention, et une raison de penser que Dieu ne le donne pas à un imposteur." },
            { titre: "Tâche B : prouver que Dieu ne ment pas", t: "Elle s'adresse à la théologie interne. Si on la tire de la tâche A (le prophète le dit), la question de la circularité se pose." },
          ],
        },
        {
          b: "p",
          t: "L'objection ne concerne que la tâche B. Voici la forme du cercle (Ījī, *Mawāqif*, p. 296 ; dans la tradition : *dawr*, voir « La définition », logique manṭiq).",
        },
        {
          b: "liste",
          num: true,
          items: [
            "La vérité de la parole de Dieu est connue par le rapport du prophète.",
            "La véracité du prophète est connue par l'attestation de Dieu.",
            "L'attestation de Dieu est une parole de Dieu.",
            "Donc la vérité de la parole de Dieu suppose la vérité d'une parole de Dieu : c'est une pétition de principe.",
          ],
        },
        {
          b: "p",
          t: "Il s'agit d'un cercle **vicieux** au sens des manuels (*dawr tawaqqufī*) : pour connaître A, il faut connaître B, et pour connaître B, il faut connaître A. À distinguer du cercle de **concomitance** (*dawr maʿī*), où deux choses vont ensemble sans que l'une soit connue avant l'autre. Pour la pétition de principe comme sophisme, voir « Les sophismes : les reconnaître, y répondre ».",
        },
        { b: "h", t: "La réponse d'al-Ījī : un acte n'est ni vrai ni faux" },
        {
          b: "p",
          t: "Al-Ījī change la troisième prémisse : l'attestation divine est le miracle, qui est une **action**, non une parole. Une action n'est pas un énoncé qui puisse être vrai ou faux ; elle ne présuppose donc pas la véracité de Dieu. La chaîne de dépendance est rompue.",
        },
        {
          b: "rem",
          titre: "Ce que la réponse règle, et ce qu'elle laisse ouvert",
          t: "Elle règle le cercle **formel** : aucune prémisse n'a pour contenu la vérité d'une parole de Dieu. Elle laisse une question que les sources posent elles-mêmes : un miracle présuppose-t-il que Dieu ne trompe pas ? Si l'on dit qu'un acte peut tromper (induire à croire ce qui est faux), alors la fiabilité du signe dépend de ce que Dieu ne l'utilise pas ainsi, et on retrouve la question. La réponse d'al-Ījī est de déplacer la garantie : elle ne repose pas sur la véracité divine, mais sur la connaissance **par l'habitude** que Dieu ne crée pas le signe pour un imposteur (section 4). Ce n'est plus un cercle, c'est une connaissance de fait de type inductif ; son coût épistémique est examiné à la section 5.",
        },
        {
          b: "p",
          t: "Les muʿtazilites évitent le cercle autrement : ils garantissent la véracité **avant** la révélation, par la raison. En théorie de la justification, la différence est celle entre une chaîne fondée (la raison fonde la révélation) et une structure où la révélation fonde ce que la raison veut : voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve ». L'avantage de la voie ashʿarite est de ne rien devoir à un étalon rationnel de valeur ; son prix est de reposer sur une certitude d'habitude.",
        },
        {
          b: "retenir",
          t: [
            "Le cercle n'atteint que la preuve de la véracité divine par le prophète, non la preuve qu'un homme est prophète.",
            "Réponse d'al-Ījī : l'attestation divine est un acte, non un énoncé susceptible de vérité ou de fausseté ; le cercle formel est rompu.",
            "Reste une question de fond : sur quoi repose la certitude que le signe n'est pas donné à un imposteur ? Réponse ashʿarite : l'habitude.",
          ],
        },
      ],
    },
    {
      id: "denotation",
      titre: "Dénotation du miracle : nécessaire ou habituelle ?",
      blocs: [
        {
          b: "p",
          t: "Reste à savoir **comment** le miracle signifie la véracité. Les musulmans s'accordent sur la conclusion (Dieu ne soutient pas un imposteur) ; ils se séparent sur la nature du lien entre le signe et ce qu'il signifie. On parle de dénotation (*dalāla*) ; sur les sortes de signification, rationnelle, naturelle ou conventionnelle, voir « Concept et jugement » (logique manṭiq). Le dilemme posé aux ashʿarites est le suivant : si le miracle est une parole divine, il ne peut être créé que pour un véridique, sinon Dieu mentirait ; si c'est une action, les muʿtazilites disent que la créer pour un imposteur serait qabīḥ, mais les ashʿarites, qui nient le qubḥ rationnel, ne peuvent faire ce raisonnement. Les trois réponses sont résumées dans « Dieu, obligation et mensonge divin » ; on reconstruit ici chacune.",
        },
        { b: "h", t: "Première réponse : la sagesse divine (muʿtazilites)" },
        {
          b: "argument",
          premisses: ["p → q", "q → r", "¬r"],
          conclusion: "¬p",
          legende: "$p$ : Dieu crée un miracle pour un imposteur ; $q$ : il induit les gens en erreur ; $r$ : il fait un qabīḥ. La prémisse $¬r$ dit que Dieu, sage, ne fait pas de qabīḥ. L'argument est valide (*modus tollens* à deux étages). Il ne vaut que pour qui admet un qubḥ rationnel que Dieu respecte : les ashʿarites le refusent, et c'est le sens de leur difficulté.",
        },
        {
          b: "p",
          t: "Pour les muʿtazilites, la dénotation est **nécessaire** : non par impuissance de Dieu, mais parce que créer un miracle pour un faux prophète contredirait sa sagesse. Ils tiennent la même position pour la parole : ne pouvant concevoir un Dieu qui ment, ils lient la véracité à la justice.",
        },
        { b: "h", t: "Deuxième réponse : le lien causal nécessaire (attribué à al-Ashʿarī)" },
        {
          b: "p",
          t: "Al-Ījī rapporte que « le shaykh » et certains ashʿarites tiennent que créer un miracle pour un imposteur n'est pas objet de pouvoir (*ghayr maqdūr*), car le miracle a une désignation nécessaire à la vérité. Les commentateurs al-Jurjānī et al-Kirmānī en donnent deux justifications. Il faut noter que cette thèse **n'a pas été retrouvée** dans les livres d'al-Ashʿarī (m. vers 324/936), fondateur de l'école, et que les grands ashʿarites, al-Bāqillānī, al-Juwaynī et leurs successeurs, ne l'ont pas suivie : l'attribution reste à vérifier.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le miracle est une cause qui n'a qu'un seul effet, la vérité du prétendant ; une cause produit nécessairement son effet (justification d'al-Kirmānī).",
            "Ou bien, si Dieu créait un miracle pour un menteur, ce miracle désignerait sa véracité, ou ne la désignerait pas (justification par le dilemme).",
          ],
        },
        {
          b: "argument",
          premisses: ["(p ∧ q) → r", "(p ∧ ¬q) → s", "¬r", "¬s"],
          conclusion: "¬p",
          legende: "$p$ : Dieu crée un miracle pour un menteur ; $q$ : le miracle désigne alors sa véracité ; $r$ : le menteur devient véridique (renversement des réalités, *qalb al-ḥaqāʾiq*) ; $s$ : le miracle est séparé de son effet. Valide : dans les deux cas $q$ ou $¬q$, on tombe dans une impossibilité.",
        },
        {
          b: "piege",
          titre: "Désigner la véracité n'est pas rendre véridique",
          t: "Dans la première branche, rien n'oblige à dire que le menteur *devient* véridique : un signe qui indique faussement n'est pas un signe qui change la réalité. Le « renversement des réalités » vient d'une confusion entre signifier et rendre vrai. La seconde branche, elle, suppose que le miracle est une cause à effet unique, ce qu'ni al-Ījī ni ses adversaires n'acceptent. Le dilemme est donc valide, mais ses prémisses sont contestées. C'est une analyse, non le texte des commentateurs.",
        },
        { b: "h", t: "Troisième réponse : la dénotation habituelle (al-Ījī)" },
        {
          b: "p",
          t: "Al-Ījī, après al-Bāqillānī et al-Juwaynī (position majoritaire parmi les ashʿarites), tient que la dénotation est **habituelle** (*ʿādiyya*) et non nécessaire. Tout est contingent et relève du pouvoir divin : créer un miracle pour un faux prophète n'est donc pas rationnellement impossible. Mais l'habitude l'exclut, et l'on obtient une connaissance certaine de la véracité du prétendant. Une correction : certains textes parlent d'« al-Ashʿarī, son maître » : al-Ashʿarī est le fondateur de l'école, non le maître direct d'al-Ījī.",
        },
        { b: "h", t: "Trois niveaux de possibilité" },
        {
          b: "def",
          titre: "possible en soi et possible habituel",
          t: [
            "Le **possible en soi** (*mumkin ʿaqlī*) est ce dont la supposition n'entraîne pas de contradiction.",
            "Le **possible selon l'habitude** (*mumkin ʿādī*) est ce qui peut arriver selon le cours habituel des choses.",
            "Être possible en soi n'est pas être possible habituellement : on peut savoir par nécessité qu'un possible en soi n'arrivera pas. Rāzī (*Arbaʿīn*) l'illustre : un être sans parents est possible en soi, mais quand on voit quelqu'un, on sait nécessairement qu'il a des parents.",
          ],
        },
        {
          b: "p",
          t: "Cela donne trois niveaux : ce qui est logiquement possible (non contradictoire) ; ce qui est possible selon le cours habituel de la nature ; la **certitude pratique** que telle chose ne se produira pas. Une certitude empirique est compatible avec la possibilité logique du contraire. En termes modaux, on lit : savoir que $p$ n'exige pas que $¬p$ soit logiquement impossible. Pour les modalités logique et physique, voir « Nécessaire, possible, contingent » (logique « Logique modale ») ; pour l'inférence habituelle, « Induction, analogie, absurde » (manṭiq).",
        },
        {
          b: "ex",
          titre: "La montagne (al-Ījī)",
          t: "Un homme se dit prophète, soulève la montagne au-dessus d'un peuple et annonce qu'elle tombera sur ceux qui le renient et s'éloignera des croyants. La montagne suit les dispositions de chacun. On sait nécessairement qu'il dit vrai : l'habitude empêche un menteur d'accomplir cela. C'est un miracle **contrôlé** : l'effet varie avec ce qu'il annonce, comme dans une expérience où l'on modifie la condition et où le résultat suit. Cette covariation exclut l'explication par le hasard, ce qui fonde le caractère concluant du signe.",
        },
        {
          b: "p",
          t: "Cette certitude n'est donc pas une démonstration logique : c'est une certitude de type **naturel** ou pratique, comparable à celle d'un physicien pour une loi bien éprouvée. Al-Ījī comme ses prédécesseurs le disent : le miracle donne une connaissance nécessaire de la véracité tout en laissant possible, au sens logique, l'opposé. Un texte parle d'une possibilité « non logique » : on lit « non habituelle », car c'est la distinction ci-dessus.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Dénotation nécessaire (muʿtazilites)", t: "Ce qu'elle suppose : un qubḥ rationnel que Dieu respecte. Ce qu'elle gagne : une véracité garantie avant la révélation." },
            { titre: "Dénotation nécessaire (lien causal)", t: "Ce qu'elle suppose : un miracle qui est cause à effet unique. Ce qu'elle gagne : l'impossibilité logique du miracle pour un menteur. Attribution douteuse." },
            { titre: "Dénotation habituelle (al-Ījī)", t: "Ce qu'elle suppose : la constance de l'habitude divine. Ce qu'elle gagne : la souveraineté entière de Dieu et une certitude de fait." },
          ],
        },
        {
          b: "retenir",
          t: [
            "Muʿtazilites : le miracle pour un imposteur contredit la sagesse ; al-Ashʿarī (selon al-Ījī) : lien causal nécessaire ; al-Ījī : lien habituel.",
            "Possible en soi, possible habituel, certitude pratique : trois niveaux qui permettent de savoir qu'une chose ne se produira pas sans qu'elle soit impossible.",
            "La certitude du miracle est une certitude de fait, non une démonstration.",
          ],
        },
      ],
    },
    {
      id: "razi",
      titre: "Rāzī : conviction, certitude et indignité du mensonge",
      blocs: [
        {
          b: "p",
          t: "Rāzī reprend le problème du miracle pour l'imposteur dans la *Nihāya* (f. 135b) : le problème de la véracité de Dieu ressemble à celui de la véracité du messager. La difficulté vient de l'argument muʿtazilite (*Nihāya*, f. 86a) : si Dieu crée tous les actes humains, y compris les mauvais, Il pourrait créer des miracles par les mains d'imposteurs. Réponse de Juwaynī (*Nihāya*, f. 92a-b) : si l'on **sait** que l'auteur de l'événement surnaturel est Dieu, on sait immédiatement que le prétendant est véridique. Le doute ne porte pas sur l'intention de Dieu, mais sur le point de savoir si l'événement est divin.",
        },
        {
          b: "rem",
          titre: "Où se loge vraiment le doute",
          t: "Cette réponse déplace la charge de la preuve : tout repose sur l'**attribution** du fait extraordinaire à Dieu. Il faut exclure les rivaux (cause naturelle rare, magie, esprits, pouvoir de l'âme). Dans l'optique ashʿarite, où Dieu crée tout directement, l'alternative naturelle disparaît en partie, mais reste la sorcellerie ou l'illusion. Rāzī discute longuement ces objections dans les *Maṭālib* (8). C'est une enquête de type « meilleure explication » : voir « Évaluer un argument » (logique « Argumentation formelle »).",
        },
        { b: "h", t: "Le mur d'or" },
        {
          b: "p",
          t: "Rāzī ajoute que cette connaissance, bien qu'inductive, est immédiate et certaine, car l'éventualité contraire est si peu probable qu'elle devient inconcevable. Son exemple (*Nihāya*, f. 92b) : si je ferme les yeux un instant, je sais avec certitude que Dieu pourrait changer les murs en or le temps que mes yeux sont fermés, puis les rétablir ; cette possibilité ne compromet pas ma connaissance immédiate qu'Il ne l'a pas fait. Il en va de même de tous les événements habituels : que les choses puissent s'écarter de leur cours habituel (*majrāhā al-ʿādī*) ne remet pas en cause la connaissance immédiate qu'elles le suivront.",
        },
        { b: "h", t: "Conviction ou certitude ?" },
        {
          b: "p",
          t: "Rāzī critique pourtant l'analogie du roi chez Juwaynī (*Maṭālib*, 8, 97-99 ; *Arbaʿīn*, p. 324 ; *Nihāya*, f. 92b). Selon lui, la conclusion n'est qu'une **conviction au-delà de tout doute raisonnable**, non une certitude démonstrative, car la simultanéité de la demande et de l'acte pourrait être fortuite : le roi a pu se lever pour une raison sans rapport. Juwaynī n'aborde pas cette possibilité ; Rāzī la reconnaît concevable en principe mais exclue en fait. La **conclusivité** (*al-qaṭʿ wa-l-jazm*) peut être atteinte malgré la **possibilité du contraire** (*tajwīz*).",
        },
        {
          b: "cartes",
          items: [
            { titre: "Tajwīz", t: "La possibilité du contraire, que l'esprit reconnaît en principe." },
            { titre: "Qaṭʿ, jazm", t: "La conclusivité et la fermeté de l'adhésion : l'esprit tranche, sans que le contraire soit logiquement exclu." },
            { titre: "Yaqīn", t: "La certitude. Rāzī laisse entendre, à la fin de la discussion sur la véracité, que la conclusivité de la connaissance par induction peut peut-être atteindre ce niveau." },
          ],
        },
        {
          b: "piege",
          titre: "Deux sens de la possibilité du contraire",
          t: "Dans le chapitre « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme », la certitude est dite exclure le tajwīz, et la certitude à degrés est contradictoire. Il n'y a pas de contradiction avec ce qui précède si l'on distingue deux sens : la possibilité **en soi**, que l'esprit reconnaît sans cesser d'être sûr (le mur d'or) ; l'**alternative vive**, que l'esprit tient pour une option réelle et qui, elle, ébranle la certitude. C'est une lecture de conciliation, que les textes cités ici rendent plausible sans la dire en ces termes. En logique épistémique, la factivité du savoir (voir « Savoir et croire ») ne demande pas que le contraire soit logiquement impossible.",
        },
        { b: "h", t: "L'indignité du mensonge" },
        {
          b: "p",
          t: "Rāzī conclut que, bien que théoriquement concevable que Dieu induise en erreur en créant des miracles par des imposteurs, cette possibilité est triviale : elle est en réalité inconcevable. Le mensonge est un acte bas, auquel on ne recourt que par faiblesse ou par besoin ; il contredit la puissance et la majesté absolues de Dieu, affirmées par les ashʿarites, sans être intrinsèquement mauvais. On peut douter qu'un prétendant soit messager ; une fois cela vérifié, on ne doute plus de la véracité de son message.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Le mensonge ne se commet que par faiblesse ou besoin.",
            "Dieu est tout-puissant et parfait : il n'a ni faiblesse ni besoin.",
            "Donc Dieu ne ment pas, sans qu'il faille recourir à un mal moral rationnel.",
          ],
        },
        {
          b: "p",
          t: "Cet argument ressemble à celui du défaut (*naqṣ*) qu'al-Ījī jugeait insuffisant parce que « défaut » semble qualifier rationnellement l'acte. Rāzī évite l'écueil en lisant le défaut comme un fait de psychologie de l'agent (un moyen choisi pour combler un manque), non comme une valeur. Reste à savoir si cette lecture suffit : voir « Rāzī contre le réalisme muʿtazilite et éthique divine ».",
        },
        {
          b: "def",
          titre: "fiṭra comme témoin (shahādat al-fiṭra)",
          t: "Rāzī invoque aussi la **fiṭra**, la disposition primordiale de l'être humain, comme source d'évidences immédiates : ici, que Dieu est exempt d'imperfection. Pour la notion, voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme » ; les manuels de logique la rapprochent des fiṭriyyāt (« Les cinq arts »).",
        },
        {
          b: "retenir",
          t: [
            "Réponse de Juwaynī : si l'on sait que le miracle est de Dieu, on sait que le prétendant est véridique ; le doute porte sur l'attribution.",
            "Rāzī : la connaissance inductive est immédiate et certaine malgré la possibilité du contraire (le mur d'or) ; l'analogie du roi ne donne qu'une conviction au-delà de tout doute raisonnable.",
            "Gradation : tajwīz, qaṭʿ, yaqīn. L'indignité du mensonge fonde la véracité de Dieu sans qubḥ rationnel.",
          ],
        },
      ],
    },
    {
      id: "hume",
      titre: "Hume et les miracles : l'argument, les objections, les réponses",
      blocs: [
        {
          b: "p",
          t: "David Hume (1711-1776) consacre la section X de l'*Enquête sur l'entendement humain* (1748) aux miracles. C'est l'objection la plus célèbre à la preuve par le miracle, et l'apologétique ne peut l'ignorer. Son énoncé le plus connu est brièvement mentionné dans « Évaluer un argument » (logique « Argumentation formelle ») ; on le reconstruit ici avec ses objections.",
        },
        {
          b: "def",
          titre: "miracle selon Hume",
          t: "Pour Hume, un miracle est une **transgression d'une loi de la nature** par une volonté particulière de la divinité ou par l'intervention d'un agent invisible. Il se fonde sur une expérience « ferme et inaltérable » : les lois de la nature. Le mot diffère du *khāriq li-l-ʿāda* des théologiens, qui rompt une **habitude** de Dieu, non une loi qui lierait Dieu.",
        },
        { b: "h", t: "L'argument de la première partie" },
        {
          b: "liste",
          num: true,
          items: [
            "Un homme sage proportionne sa croyance à l'évidence.",
            "La force d'un témoignage vient de l'expérience que les témoins disent généralement vrai.",
            "Une loi de la nature est établie par une expérience uniforme, qui est une « preuve » contre tout événement qui la contredirait.",
            "Un miracle est une transgression d'une loi de la nature.",
            "Donc la preuve contre un miracle est aussi complète que possible.",
            "Donc aucun témoignage ne suffit à établir un miracle, à moins que sa fausseté soit plus miraculeuse que le fait qu'il veut établir. Même alors, les deux preuves se détruisent en partie.",
          ],
        },
        { b: "h", t: "Les quatre considérations de la seconde partie" },
        {
          b: "cartes",
          items: [
            { titre: "Des témoins insuffisants", t: "Aucun miracle n'a été attesté par un nombre suffisant de personnes d'un bon sens, d'une instruction et d'une probité à toute épreuve, dans un lieu célèbre." },
            { titre: "L'amour du merveilleux", t: "La surprise et l'émerveillement rendent crédule et poussent à relater." },
            { titre: "Les peuples ignorants", t: "Les miracles abondent chez les peuples peu instruits et reculent avec la culture." },
            { titre: "Les religions rivales", t: "Les miracles de religions opposées s'annulent : chacun établit son système et ruine les autres. Hume cite notamment les miracles de l'abbé Pâris (années 1730)." },
          ],
        },
        { b: "h", t: "Les objections" },
        {
          b: "cartes",
          items: [
            { titre: "Une pétition de principe ?", t: "L'expérience n'est « uniforme » contre le miracle que si les témoignages de miracles sont déjà écartés ; l'argument suppose ce qu'il veut prouver. George Campbell (*Dissertation on Miracles*, 1762) conteste aussi que la confiance au témoignage ne vienne que de l'expérience : elle est naturelle." },
            { titre: "La loterie", t: "Un tirage précis a une très faible probabilité préalable, et pourtant un témoignage suffit à l'établir. Richard Price (*Four Dissertations*, 1767) l'a soutenu : une faible probabilité préalable n'empêche pas qu'un témoignage établisse un événement. Ce qui compte est le **rapport** entre la probabilité préalable et celle d'un faux témoignage." },
            { titre: "L'analyse bayésienne", t: "Dans la forme en cotes, cote a posteriori = cote a priori × rapport de vraisemblance. John Earman (*Hume's Abject Failure*, 2000) soutient que cette analyse ne donne pas le verdict général de Hume : tout dépend des probabilités préalables et de la fiabilité des témoins." },
            { titre: "La probabilité préalable dépend de l'arrière-plan", t: "Si Dieu existe et agit librement, la probabilité préalable d'un miracle n'est pas négligeable (Richard Swinburne, *The Concept of Miracle*, 1970). L'argument de Hume est conditionnel à un arrière-plan naturaliste." },
            { titre: "La notion de loi", t: "Hume nie (*Enquête*, VII) toute connexion nécessaire perçue dans la nature : une « loi » n'est alors qu'une régularité observée. Un miracle n'en est pas la violation logique, mais un cas exceptionnel : tout revient à peser la rareté. Charles Babbage (*Ninth Bridgewater Treatise*, 1837) suggère même qu'une exception apparente peut relever d'une loi plus haute." },
          ],
        },
        {
          b: "ex",
          titre: "Le calcul de la cote",
          t: "Soit un événement dont la probabilité préalable est d'un sur un million, soit une cote de 1 contre 999 999. Un témoin dit vrai avec la probabilité 0,99 si l'événement a eu lieu, et rapporte à tort l'événement avec la probabilité 0,001 s'il n'a pas eu lieu. Le rapport de vraisemblance est de 0,99 divisé par 0,001, soit 990. Un témoin unique fait passer la cote de 1 contre un million à 990 contre un million : l'événement reste très improbable (environ 0,1 %). Avec cinq témoins indépendants, le rapport est environ 990 puissance 5, soit plus de 10 puissance 14 : la cote devient écrasante en faveur de l'événement. Hume a raison pour un témoin faible, il a tort en général ; la clé est l'indépendance, comme pour le tawātur.",
        },
        { b: "h", t: "Réponses de la théologie islamique" },
        {
          b: "cartes",
          items: [
            { titre: "L'ordre des preuves", t: "Le kalām prouve d'abord l'existence d'un Créateur libre, puis la possibilité du miracle, puis la prophétie. L'arrière-plan de Hume n'est donc pas supposé." },
            { titre: "L'habitude, non la loi", t: "Pour les ashʿarites, il n'y a pas de loi qui lie Dieu : le miracle rompt une habitude (*ʿāda*). Voir « Causalité naturelle et divine, occasionnalisme » (domaine « Philosophie de la nature »)." },
            { titre: "Les conditions du miracle", t: "Défi préalable, conformité, absence de démenti, impossibilité d'un faux pareil : ces conditions répondent déjà à la crainte de la crédulité et du hasard." },
            { titre: "Un miracle permanent plutôt que rapporté", t: "La cible de Hume est le miracle **rapporté**. La preuve principale de Rāzī dans le *Muḥaṣṣal* est le Coran lui-même (section 7) : on peut l'examiner aujourd'hui. Il ne faut du témoignage que pour sa transmission, qui est un tawātur." },
          ],
        },
        {
          b: "p",
          t: "Le défi coranique est énoncé en ces termes.",
        },
        {
          b: "ex",
          titre: "Le défi (taḥaddī)",
          t: [
            "وَإِن كُنتُمْ فِى رَيْبٍ مِّمَّا نَزَّلْنَا عَلَىٰ عَبْدِنَا فَأْتُوا۟ بِسُورَةٍ مِّن مِّثْلِهِۦ وَٱدْعُوا۟ شُهَدَآءَكُم مِّن دُونِ ٱللَّهِ إِن كُنتُمْ صَٰدِقِينَ (Coran 2:23)",
            "Traduction : « Si vous êtes dans le doute au sujet de ce que Nous avons fait descendre sur Notre serviteur, apportez une sourate semblable, et appelez vos témoins en dehors de Dieu, si vous êtes véridiques. »",
            "قُل لَّئِنِ ٱجْتَمَعَتِ ٱلْإِنسُ وَٱلْجِنُّ عَلَىٰٓ أَن يَأْتُوا۟ بِمِثْلِ هَٰذَا ٱلْقُرْءَانِ لَا يَأْتُونَ بِمِثْلِهِۦ وَلَوْ كَانَ بَعْضُهُمْ لِبَعْضٍ ظَهِيرًا (Coran 17:88)",
            "Traduction : « Dis : si les hommes et les djinns s'unissaient pour produire quelque chose de semblable à ce Coran, ils ne produiraient rien de semblable, même s'ils s'entraidaient. »",
          ],
        },
        {
          b: "rem",
          titre: "Une objection loyale",
          t: "Que personne n'ait produit l'équivalent prouve-t-il l'inimitabilité ? Une partie de la tradition (on l'attribue au muʿtazilite al-Naẓẓām) a soutenu que Dieu avait détourné les hommes de le faire (*ṣarfa*), ce qui ferait de l'inimitabilité un fait extérieur au texte. Et l'absence d'une contre-épreuve est un argument par le silence. La discussion est ouverte ; elle relève de la théologie du Coran, non de ce chapitre.",
        },
        {
          b: "retenir",
          t: [
            "Hume : proportionner la croyance à l'évidence ; un miracle viole une loi établie par une expérience uniforme ; un témoignage ne suffit que si sa fausseté serait plus miraculeuse que le fait.",
            "Objections : pétition de principe, loterie, analyse bayésienne, arrière-plan théiste, notion de loi.",
            "Réponses islamiques : ordre des preuves, habitude plutôt que loi, conditions du miracle, preuve permanente et transmise par tawātur ; l'objection de la rivalité des religions demande une réponse par les critères internes (section 7).",
          ],
        },
      ],
    },
    {
      id: "internes",
      titre: "Preuves internes et téléologiques de la prophétie",
      blocs: [
        {
          b: "p",
          t: "Si le miracle seul laisse la place au doute (section 5), peut-on prouver une prophétie autrement ? Rāzī distingue d'abord deux critères.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Critère externe", t: "Le miracle. Il n'est pas essentiel à la prophétie : il en est le signe." },
            { titre: "Critère interne", t: "L'examen du contenu de la revendication, non pour prouver sa véracité, mais pour vérifier qu'aucune affirmation n'est manifestement fausse : une prétention qui contredit les certitudes de la raison non assistée (le monde est temporel, Dieu est un) est écartée. La révélation ne peut affirmer le contraire de ce que la raison établit avec certitude." },
          ],
        },
        {
          b: "p",
          t: "Le Coran invite à cet examen : il demande qu'on médite sur lui, avec la promesse qu'on n'y trouvera pas de contradiction.",
        },
        {
          b: "ex",
          titre: "Cohérence, vie antérieure, et Livre plutôt que signes",
          t: [
            "أَفَلَا يَتَدَبَّرُونَ ٱلْقُرْءَانَ وَلَوْ كَانَ مِنْ عِندِ غَيْرِ ٱللَّهِ لَوَجَدُوا۟ فِيهِ ٱخْتِلَٰفًا كَثِيرًا (Coran 4:82)",
            "Traduction : « Ne méditent-ils donc pas le Coran ? S'il venait d'un autre que Dieu, ils y trouveraient beaucoup de contradictions. »",
            "قُل لَّوْ شَآءَ ٱللَّهُ مَا تَلَوْتُهُۥ عَلَيْكُمْ وَلَآ أَدْرَىٰكُم بِهِۦ فَقَدْ لَبِثْتُ فِيكُمْ عُمُرًا مِّن قَبْلِهِۦٓ أَفَلَا تَعْقِلُونَ (Coran 10:16)",
            "Traduction : « Dis : si Dieu l'avait voulu, je ne vous l'aurais pas récité, et Il ne vous l'aurait pas fait connaître. J'ai vécu parmi vous toute une vie avant lui. Ne raisonnez-vous donc pas ? »",
            "وَقَالُوا۟ لَوْلَآ أُنزِلَ عَلَيْهِ ءَايَٰتٌ مِّن رَّبِّهِۦ قُلْ إِنَّمَا ٱلْءَايَٰتُ عِندَ ٱللَّهِ وَإِنَّمَآ أَنَا۠ نَذِيرٌ مُّبِينٌ أَوَلَمْ يَكْفِهِمْ أَنَّآ أَنزَلْنَا عَلَيْكَ ٱلْكِتَٰبَ يُتْلَىٰ عَلَيْهِمْ إِنَّ فِى ذَٰلِكَ لَرَحْمَةً وَذِكْرَىٰ لِقَوْمٍ يُؤْمِنُونَ (Coran 29:50-51)",
            "Traduction : « Ils disent : pourquoi des signes de son Seigneur ne sont-ils pas descendus sur lui ? Dis : les signes sont auprès de Dieu, et je ne suis qu'un avertisseur explicite. Ne leur suffit-il pas que Nous ayons fait descendre sur toi le Livre qui leur est récité ? Il y a en cela une miséricorde et un rappel pour des gens qui croient. »",
            "Les exégètes lisent dans 10:16 un appel à la vie bien connue du Prophète avant la révélation, argument de caractère ; dans 29:50-51, un renvoi au Livre lui-même comme preuve suffisante.",
          ],
        },
        { b: "h", t: "L'évolution de Rāzī : de la psychologie avicennienne à son rejet" },
        {
          b: "p",
          t: "Dans les *Mabāḥith*, l'une de ses premières œuvres philosophiques, Rāzī accepte la théorie avicennienne de la prophétie (nécessité sociopolitique du prophète, nature psychologique, processus de révélation : *Mabāḥith* 2, 417-424 et 523-524). Dans le *Mulakhkhaṣ* et le *Sharḥ al-Ishārāt*, il la rejette. Les événements surnaturels peuvent avoir d'autres causes naturelles : anges, jinn, corps célestes, ou, selon sa propre théorie de la diversité des essences des âmes, une propriété unique de l'âme prophétique (*Mulakhkhaṣ* f. 320b-323a ; *Maṭālib* 8, 136-137). Pour la théorie d'Ibn Sīnā elle-même et le rejet de Rāzī, voir « Âme et volonté dans la tradition islamique » (domaine « Philosophie de l'esprit »). L'enjeu épistémique est le suivant : chaque alternative est une **explication concurrente** du fait extraordinaire, et la preuve par le miracle n'est solide que si on les exclut.",
        },
        { b: "h", t: "La preuve par la combinaison des qualités" },
        {
          b: "p",
          t: "Dans le *Muḥaṣṣal* (p. 491 ; cf. *Tafsīr* 32, 41), Rāzī rapporte une seconde preuve de la prophétie de Muḥammad : l'inférence à partir de ses traits de caractère, de ses actes, de ses jugements et de sa conduite. Chacun pris séparément n'indique pas la prophétie, mais leur combinaison n'est connue, avec certitude, que chez les prophètes. C'est la méthode préférée d'al-Jāḥiẓ (m. 255/869) et adoptée par al-Ghazālī dans *al-Munqidh min al-ḍalāl*.",
        },
        {
          b: "liste",
          num: true,
          items: [
            "Chaque trait, pris isolément, n'est pas probant.",
            "Leur ensemble ne se trouve que chez un prophète.",
            "Donc celui qui les réunit est un prophète.",
          ],
        },
        {
          b: "p",
          t: "C'est une **inférence par signes convergents**, de même structure que le tawātur par le sens (section 1) : des indices faibles, indépendants, dont la conjonction devient écrasante. Deux points demandent attention. L'indépendance des traits n'est pas évidente (un bon caractère va souvent avec la droiture dans les jugements). Et la deuxième prémisse est une généralisation sur tous les hommes, qui est elle-même d'ordre inductif.",
        },
        {
          b: "p",
          t: "Il faut noter ce que Rāzī dit réellement dans le *Muḥaṣṣal* : il n'adopte pas cette preuve. Frank Griffel note qu'elle y est rejetée, mais l'objection que Rāzī cite n'est pas la sienne (*Muḥaṣṣal*, 500-501). Ce sur quoi il se fonde (*al-muʿtamad*) pour la mission de Muḥammad est la présentation du miracle du Coran ; les autres approches sont des preuves complémentaires (*Muḥaṣṣal*, 508).",
        },
        { b: "h", t: "La preuve téléologique : la capacité de perfectionner" },
        {
          b: "p",
          t: "Dans les œuvres postérieures au *Muḥaṣṣal*, probablement à partir du *Tafsīr*, Rāzī adopte une preuve jugée supérieure à la preuve par les miracles. Il l'introduit ainsi dans les *Maʿālim* (p. 93) : par la première méthode, on prouve la prophétie par les miracles, puis on déduit la vérité des paroles et des actes ; par la seconde, on montre que tout ce que le prétendant présente en paroles et en actes est ce que font les prophètes, donc qu'il est nécessairement un prophète véridique.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Méthode 1 : du miracle", t: "De la prophétie, établie par un signe, à la vérité de ses dires. On va de l'effet à la cause." },
            { titre: "Méthode 2 : du perfectionnement", t: "De la qualité des dires et des actes à la prophétie. Rāzī la dit plus rationnelle et suscitant moins de doutes (*Maṭālib* 8, 103)." },
          ],
        },
        {
          b: "liste",
          num: true,
          items: [
            "On sait d'emblée quelles doctrines sont vraies et quels actes sont corrects.",
            "Un homme appelle à la vraie religion, et ses discours détournent puissamment les gens du mensonge vers la vérité.",
            "Seul un prophète a cette capacité de perfectionner les imparfaits.",
            "Donc cet homme est un prophète véridique, qu'il faut suivre.",
          ],
        },
        {
          b: "p",
          t: "Rāzī la rapporte à la demande « pourquoi ? » (*burhān limmī*) : elle part de l'essence de la prophétie, perfectionner les imparfaits, et montre que c'est vrai en vertu de cette essence. La preuve par le miracle est un *burhān innī* : elle va de l'effet à la cause sans en connaître l'essence. Pour cette distinction, voir « Les cinq arts ». Sur l'éthique du perfectionnement (hiérarchie des âmes, saints et prophètes), voir « Rāzī perfectionniste : vertu, perfection et prophétie ».",
        },
        {
          b: "p",
          t: "Cette preuve a un précurseur chez al-Ghazālī (*Munqidh*, p. 144-150 ; traduction de W. M. Watt) : la preuve de la prophétie est le succès du prophète à perfectionner des multitudes plongées dans l'ignorance naturelle, preuve supérieure aux miracles. Qui comprend ce qu'est un prophète et a étudié le Coran et les traditions atteint une connaissance immédiate de la haute prophétie de Muḥammad ; on l'éprouve par l'effet des pratiques dévotionnelles sur la purification du cœur, et après mille ou plusieurs milliers d'essais, on parvient à une connaissance sans aucun doute. C'est un argument **expérimental** (*dhawq*, *tajriba*), proche des *mujarrabāt* du manṭiq (« Les cinq arts »), avec la même réserve : il faut des essais répétés sans exception et écarter la coïncidence.",
        },
        { b: "h", t: "Une tension avec l'ashʿarisme classique" },
        {
          b: "p",
          t: "La preuve du perfectionnement suppose que le prophète possède nécessairement des perfections théoriques et pratiques, connues par la raison autonome, ce qui s'accorde mal avec la théologie ashʿarite classique : celle-ci n'admet que des **conditions** à remplir par le vrai prophète, sans qu'elles prouvent la prophétie ; un vrai message ne contredit pas les vérités théologiques que la raison connaît (le monothéisme), et la prophétie se prouve alors uniquement par miracles. Dans la preuve tardive de Rāzī, le style et le contenu du message, ainsi que le caractère du prétendant, y compris ses qualités morales, peuvent eux-mêmes être la preuve. Rāzī s'écarte donc, sur ce point, de la position classique. On compare al-Māwardī (m. 450/1058, *Aʿlām al-nubuwwa*, p. 56 et suivantes).",
        },
        {
          b: "rem",
          titre: "Ce que le débat apporte à la théologie islamique",
          t: "Il donne à l'apologétique deux appuis qui se renforcent : un signe extérieur, qui vaut pour qui ne juge pas encore le contenu, et un examen intérieur, qui vaut pour qui juge la doctrine et ses effets. L'un se heurte à l'objection de la certitude (section 5), l'autre à celle de l'étalon : pour juger qu'une doctrine est vraie et un acte correct, il faut déjà un critère, et l'on retrouve le problème de la justification (voir « Justifier : régression, fondationnalisme, cohérentisme et procédures de preuve »).",
        },
        {
          b: "retenir",
          t: [
            "Preuve externe (miracle) et examen interne (non-contradiction avec les certitudes de la raison) ; dans le Muḥaṣṣal, la preuve de référence est le miracle du Coran.",
            "Rāzī passe de l'acceptation (Mabāḥith) au rejet de la théorie avicennienne ; chaque explication naturelle est un concurrent à exclure.",
            "Preuve par la combinaison des traits (Jāḥiẓ, Ghazālī) : signes convergents ; preuve par la capacité de perfectionner : plus rationnelle selon Rāzī, mais en tension avec l'ashʿarisme classique.",
          ],
        },
      ],
    },
    {
      id: "barahima",
      titre: "Les Barāhima et l'utilité de la prophétie",
      blocs: [
        {
          b: "p",
          t: "Les **Barāhima** (brahmanes) sont, pour les théologiens, les principaux négateurs de la prophétie. Al-Shahrastānī (m. 548/1153, *al-Milal wa-l-niḥal*) les décrit comme un ancien groupe religieux indien, non rattaché à Abraham. Les polémistes leur prêtent un rationalisme pour lequel la raison suffit. Norman Calder (« The Barāhima: Literary Construct and Historical Reality ») a montré que la figure est en partie une construction littéraire : on les cite autant comme un adversaire commode que comme un groupe historique. Le kalām leur répond sur trois points : la **possibilité**, la **nécessité** et la **véracité** de la prophétie.",
        },
        { b: "h", t: "Le dilemme" },
        {
          b: "p",
          t: "Selon le *Muḥaṣṣal* (503-504 ; *Arbaʿīn* 327-329), leur argument est que nos esprits connaissent le bien, le mal, le bénéfice et le préjudice sans la révélation.",
        },
        {
          b: "argument",
          premisses: ["p ∨ q", "p → r", "q → s"],
          conclusion: "r ∨ s",
          legende: "$p$ : la révélation concorde avec la raison ; $q$ : elle la contredit ; $r$ : elle est superflue ; $s$ : elle est fausse. C'est un dilemme constructif, valide. Sa force dépend de deux choses : la disjonction est-elle exhaustive, et concorder implique-t-il être superflu ?",
        },
        { b: "h", t: "Les réponses de Rāzī" },
        {
          b: "p",
          t: "Rāzī répond d'ordinaire en niant le rationalisme éthique : les actes et commandements de Dieu ne se jugent pas éthiquement. Ici, il choisit de montrer, par l'induction, des **bienfaits de fait** de la révélation (*Muḥaṣṣal*, 512-519).",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. Elle confirme ce que la raison peut atteindre", t: "L'esprit peut savoir que le monde exige un créateur sage ; les prophètes apportent un témoignage supplémentaire et rendent la croyance obligatoire. Concorder n'est donc pas être superflu : il y a un bienfait de certitude et d'obligation. La prémisse $p → r$ est ainsi mise en cause." },
            { titre: "2. Elle apporte ce que la raison seule n'atteint pas", t: "Exemples cités : (a) certains attributs divins (ouïe, vue, parole) ; (b) l'organisation de la société et la réduction du désordre par des systèmes juridiques ; (c) la connaissance des plantes toxiques, évitant des expériences dangereuses. La disjonction n'est alors pas exhaustive : entre concorder et contredire, il y a **ajouter**." },
          ],
        },
        {
          b: "piege",
          titre: "Un exemple que Rāzī n'accepte pas lui-même",
          t: "Selon Shihadeh, certains exemples, notamment le dernier (les plantes toxiques), sont des points que Rāzī lui-même n'accepte pas. Et la liste des bienfaits ne dit pas qu'ils soient un aspect **nécessaire** de la prophétie, ni qu'ils la prouvent : elle réfute l'inutilité, non l'existence.",
        },
        {
          b: "p",
          t: "Un fondement scripturaire est invoqué, du côté de la raison, dans l'idée que la révélation coupe court à l'excuse.",
        },
        {
          b: "ex",
          titre: "L'excuse coupée, et pas de châtiment sans messager",
          t: [
            "رُّسُلًا مُّبَشِّرِينَ وَمُنذِرِينَ لِئَلَّا يَكُونَ لِلنَّاسِ عَلَى ٱللَّهِ حُجَّةٌۢ بَعْدَ ٱلرُّسُلِ وَكَانَ ٱللَّهُ عَزِيزًا حَكِيمًا (Coran 4:165)",
            "Traduction : « Des messagers, annonciateurs et avertisseurs, afin que les gens n'aient plus d'argument contre Dieu après les messagers. Dieu est Puissant et Sage. »",
            "مَّنِ ٱهْتَدَىٰ فَإِنَّمَا يَهْتَدِى لِنَفْسِهِۦ وَمَن ضَلَّ فَإِنَّمَا يَضِلُّ عَلَيْهَا وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا (Coran 17:15)",
            "Traduction : « Celui qui suit la bonne voie ne la suit que pour lui-même, et celui qui s'égare ne s'égare qu'à son détriment ; nul ne portera le fardeau d'autrui. Et Nous n'avons jamais châtié avant d'avoir envoyé un messager. »",
            "Al-Jāḥiẓ s'appuie sur l'idée du premier verset, ce qui donne à son argument une couleur muʿtazilite : Dieu serait tenu d'envoyer des guides. Pour les ashʿarites, le second verset sert à dire qu'il n'y a pas d'obligation avant la Loi : voir « Ḥusn et qubḥ : définitions et trois sens ».",
          ],
        },
        { b: "h", t: "La nécessité et la contingence générale" },
        {
          b: "p",
          t: "Les muʿtazilites tiennent que la prophétie est **nécessaire** à Dieu (par la grâce et le plus salutaire). Al-Ījī répond qu'il ne combat pas ici cette thèse : même en concédant l'argument éthique, aucun conflit n'apparaît, car ce que les ashʿarites affirment est la **contingence générale** (*al-imkān al-ʿāmm*), qui exclut seulement l'impossibilité et inclut le nécessaire, et non la contingence particulière (*al-imkān al-khāṣṣ*), qui exclut aussi la nécessité (voir « Les propositions modales », logique manṭiq). Le nécessaire est un cas du possible général ; les deux positions ne se contredisent donc pas sur ce point. Pour la nécessité de la prophétie comme exigence divine, voir « Finalité, sagesse et justice divines ; le meilleur (aṣlaḥ) ».",
        },
        {
          b: "retenir",
          t: [
            "Les Barāhima : la révélation concorde avec la raison (superflue) ou la contredit (fausse).",
            "Réponses de Rāzī : elle confirme et rend obligatoire ; elle apporte des connaissances nouvelles. Le dilemme confond concorder et être superflu, et omet le cas où elle ajoute.",
            "Al-Ījī : même si la prophétie était nécessaire, elle resterait possible au sens général ; il n'y a pas de conflit.",
          ],
        },
      ],
    },
    {
      id: "fonctions",
      titre: "Fonctions de la révélation",
      blocs: [
        {
          b: "p",
          t: "Si la révélation n'est pas inutile, que fait-elle ? Les textes réunis donnent plusieurs fonctions. On les range ici, sans répéter ce qui a été vu ailleurs.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Confirmer et obliger", t: "Elle redit ce que la raison peut atteindre et en fait un devoir. Une partie de la mission du prophète est de rendre **obligatoire** la croyance aux prophètes et à la prophétie." },
            { titre: "Faire connaître l'inaccessible", t: "Certaines connaissances échappent à la raison seule. Selon Rāzī (*Maʿālim*, p. 112), la raison autonome ne peut établir avec certitude l'au-delà : seule la révélation en donne une connaissance sûre." },
            { titre: "Régler la vie commune", t: "Les systèmes juridiques réduisent le désordre. Ibn Sīnā, influencé par al-Fārābī, y voit la raison d'être du prophète (*Shifāʾ*, Ilāhiyyāt, 2, 441-443) ; Rāzī, qu'on peut dire pessimiste sur le plan sociopolitique, ne traite les questions sociales que parce qu'elles sont inévitables." },
            { titre: "Perfectionner", t: "Le but essentiel est d'amener les gens à la perfection en les orientant vers les questions de religion (spiritualité, au-delà), avec quelques préoccupations mondaines." },
          ],
        },
        { b: "h", t: "L'argument avicennien : la providence exige des prophètes" },
        {
          b: "p",
          t: "Ibn Sīnā reprend, après Fārābī et les Ikhwān al-Ṣafāʾ, un argument qui fait de la prophétie une **nécessité** et non une simple possibilité (*Shifāʾ*, *Ilāhiyyāt* ; *Najāt* ; *Ishārāt*). Sa psychologie de la révélation montre seulement qu'un prophète est *possible*. Ce qui le rend nécessaire, c'est le besoin des hommes ordinaires : pour leur avancement spirituel d'abord, pour leur vie en société ensuite. Reconstruit en prémisses et conclusion :",
        },
        {
          b: "liste",
          num: true,
          items: [
            "L'homme est un être social, et sa vie commune exige des lois qui organisent les échanges et assurent le bien-être (*ṣalāḥ*).",
            "Seuls des prophètes sont capables d'instituer de telles lois.",
            "La providence divine (*ʿināya*) pourvoit nécessairement à ce qui est bien.",
            "Donc Dieu envoie nécessairement des prophètes.",
          ],
        },
        {
          b: "rem",
          titre: "Ce que l'argument suppose",
          t: "La troisième prémisse est le point disputé. Elle est naturelle pour les falāsifa, pour qui le meilleur ordre découle de l'essence divine ; elle est inacceptable pour les ashʿarites, qui nient que Dieu soit tenu à quoi que ce soit, et c'est ce que lui opposera Rāzī (voir la section « Preuves internes et téléologiques de la prophétie » et « Rāzī perfectionniste : vertu, perfection et prophétie »). Les muʿtazilites, eux, en tirent une obligation divine par la grâce (voir la section « Les Barāhima et l'utilité de la prophétie »). La deuxième prémisse est elle aussi contestable : un législateur humain non prophète est concevable.",
        },
        { b: "h", t: "Le contenu de l'appel (daʿwa) : trois dimensions" },
        {
          b: "p",
          t: "La section des *Maṭālib* « sur la manière de cette invitation (daʿwa) à Dieu » (8, 115-120 ; 1, 60-64) distingue trois composantes de l'appel pour l'au-delà. Elles correspondent, selon la lecture de Shihadeh, à des étapes de la perfection.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Le passé : composante métaphysique", t: "L'origine et la nature de Dieu et du monde. Elle correspond à la perfection théorique." },
            { titre: "Le présent : composante sotériologique", t: "Ce qu'il faut faire pour être sauvé. Elle correspond à la perfection pratique." },
            { titre: "Le futur : composante eschatologique", t: "Le retour à Dieu et la fin dernière de l'homme. La raison seule n'établit pas qu'elle soit concevable, d'où le rôle de la révélation." },
          ],
        },
        { b: "h", t: "Une pédagogie : parler à chacun selon ce qu'il peut recevoir" },
        {
          b: "p",
          t: "La méthode que Rāzī attribue au Coran (voir « Rāzī et la tradition ashʿarite : intellect, certitude et scepticisme », section « La méthode du Qur'an ») prend ici sa raison pédagogique. Selon les *Maṭālib* (8, 115-120), il est **inconcevable** que le prophète proclame un tanzīh pur : le cœur de la plupart des gens le repousserait avec aversion (*nafra*). Il doit dire que Dieu est exalté au-dessus de toute ressemblance avec le temporel, puis parler de Lui en termes de domination et d'élévation, et interdire aux gens de s'enfoncer dans les subtilités, sauf à l'élite intelligente. Le Coran dit : وَهُوَ ٱلْقَاهِرُ فَوْقَ عِبَادِهِۦ وَهُوَ ٱلْحَكِيمُ ٱلْخَبِيرُ (6:18), « Il est le Dominateur au-dessus de Ses serviteurs, et Il est le Sage, le Bien-informé » (la même formule figure en 6:61).",
        },
        {
          b: "p",
          t: "La même idée est soutenue par le style même du Coran : une méthode combinant démonstration et rhétorique est illustrée dans son contenu et son style littéraire. Trois caractéristiques d'une prophétie **universelle et efficace** en découlent (*Maṭālib* 8, 116-119).",
        },
        {
          b: "cartes",
          items: [
            { titre: "(a) Éviter d'expliciter", t: "Ne pas formuler en termes formels des questions théologiques qui dépassent les capacités de la plupart. Présenter le pur déanthropomorphisme au public est inefficace : il faut une voie intermédiaire entre tashbīh et pur tanzīh." },
            { titre: "(b) Une approche globale", t: "Exprimer de façon complète et simple les principaux attributs (pouvoir, sagesse), reconnus de manière sommaire." },
            { titre: "(c) Interdire l'enfoncement", t: "Défendre au commun de s'enfoncer dans ces dédales, qui sèment la confusion et compromettent l'acceptation sans condition." },
          ],
        },
        {
          b: "p",
          t: "Rāzī donne à cette théorie un arrière-plan avicennien : les principes et les développements ultimes des sciences pratiques proviennent des législateurs (*arbāb al-sharāʾiʿ*) ; pour les sciences théoriques, les principes viennent aussi d'eux, mais les perfectionnements sont établis par la raison via l'argumentation. Ibn Sīnā (*Risāla Aḍḥawiyya*) dit que le législateur invite à affirmer l'existence de Dieu, son être transcendant et ses attributs de perfection, sans expliciter qu'Il n'est pas dans un lieu, et délègue (*tafwīḍ*) les détails aux esprits des gens intelligents. D'où une théorie du **credo minimal** (*mujmal*) : la révélation fournit les premières étapes de la perfection théorique, la théologie complète s'acquiert par d'autres moyens. On la contraste avec l'approche classique du kalām, qui veut une théologie rationnelle détaillée pour chaque croyant.",
        },
        {
          b: "p",
          t: "Les finalités de la prophétie se lisent aussi dans le Coran : enseigner, purifier, arbitrer, expliquer.",
        },
        {
          b: "ex",
          titre: "Purifier, arbitrer, expliquer",
          t: [
            "هُوَ ٱلَّذِى بَعَثَ فِى ٱلْأُمِّيِّۦنَ رَسُولًا مِّنْهُمْ يَتْلُوا۟ عَلَيْهِمْ ءَايَٰتِهِۦ وَيُزَكِّيهِمْ وَيُعَلِّمُهُمُ ٱلْكِتَٰبَ وَٱلْحِكْمَةَ وَإِن كَانُوا۟ مِن قَبْلُ لَفِى ضَلَٰلٍ مُّبِينٍ (Coran 62:2)",
            "Traduction : « C'est Lui qui a envoyé aux illettrés un messager issu d'eux, qui leur récite Ses versets, les purifie et leur enseigne le Livre et la Sagesse, alors qu'ils étaient auparavant dans un égarement évident. »",
            "كَانَ ٱلنَّاسُ أُمَّةً وَٰحِدَةً فَبَعَثَ ٱللَّهُ ٱلنَّبِيِّۦنَ مُبَشِّرِينَ وَمُنذِرِينَ وَأَنزَلَ مَعَهُمُ ٱلْكِتَٰبَ بِٱلْحَقِّ لِيَحْكُمَ بَيْنَ ٱلنَّاسِ فِيمَا ٱخْتَلَفُوا۟ فِيهِ وَمَا ٱخْتَلَفَ فِيهِ إِلَّا ٱلَّذِينَ أُوتُوهُ مِنۢ بَعْدِ مَا جَآءَتْهُمُ ٱلْبَيِّنَٰتُ بَغْيًۢا بَيْنَهُمْ فَهَدَى ٱللَّهُ ٱلَّذِينَ ءَامَنُوا۟ لِمَا ٱخْتَلَفُوا۟ فِيهِ مِنَ ٱلْحَقِّ بِإِذْنِهِۦ وَٱللَّهُ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ (Coran 2:213)",
            "Traduction : « Les gens formaient une seule communauté. Dieu envoya les prophètes, annonciateurs et avertisseurs, et fit descendre avec eux le Livre, avec la vérité, pour juger entre les gens sur ce en quoi ils divergeaient. Seuls divergèrent sur lui ceux qui l'avaient reçu, après que les preuves leur furent venues, par envie les uns des autres. Dieu a guidé par Sa permission ceux qui ont cru vers la vérité sur laquelle ils divergeaient. Dieu guide qui Il veut vers un chemin droit. »",
            "بِٱلْبَيِّنَٰتِ وَٱلزُّبُرِ وَأَنزَلْنَآ إِلَيْكَ ٱلذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ وَلَعَلَّهُمْ يَتَفَكَّرُونَ (Coran 16:44)",
            "Traduction : « Avec les preuves claires et les Écrits. Et Nous avons fait descendre vers toi le Rappel, afin que tu exposes aux gens ce qui leur a été révélé, et peut-être réfléchiront-ils. »",
          ],
        },
        { b: "h", t: "Comparer les religions par leur efficacité" },
        {
          b: "p",
          t: "Rāzī appelle sa méthode « le chemin de notre Prophète » ou « le chemin du Coran » (*ṭarīqat nabiyyinā*, *Maṭālib* 8, 121-122 ; *Maʿālim*, p. 103-104). L'argument est **comparatif** : en examinant l'efficacité des différentes religions à perfectionner les hommes, on constate la supériorité de la prophétie de Muḥammad. Le critère est la capacité à perfectionner. Il est sérieux, mais il demande de dire comment on mesure la perfection sans supposer ce que l'on veut établir : c'est à la fois sa force (un critère ouvert à l'examen) et sa fragilité (la mesure dépend de la doctrine jugée).",
        },
        { b: "h", t: "Fait, sens et transmission : le parallèle de Blondel" },
        {
          b: "p",
          t: "Maurice Blondel (1861-1949), dans la *Lettre sur les exigences de la pensée contemporaine en matière d'apologétique* (1896) et *Histoire et dogme* (1904), critique deux excès : l'**extrinsécisme**, pour lequel la foi serait une vérité qui s'ajoute du dehors à la raison, et l'**historicisme**, qui réduit le christianisme à des faits historiques. Face à des modernistes qui lisaient la lettre de l'Écriture sans y retrouver les dogmes, il soutient que le sens des faits retenus commande l'interprétation et que les faits n'ont de sens que par elle. Hervé Barreau le rapproche de Husserl : l'essentiel d'une culture est historique sans être de la science historique, éternel sans être un platonisme désincarné.",
        },
        {
          b: "p",
          t: "Le rapprochement avec ce chapitre est structurel, non historique. La preuve **externe** par le miracle est, au sens large, de type extrinsèque : un fait vient garantir un message. L'examen **interne** de Rāzī et sa preuve par le perfectionnement vont dans le sens inverse : le message se juge par son contenu et ses effets. Et le tawātur du texte coranique pose autrement la question des faits et du sens : le texte est transmis, mot pour mot, par une chaîne que la tradition estime assez large pour en garantir la lettre. Ce sont deux manières d'articuler le fait et le sens dans la transmission d'une révélation ; elles ne prétendent pas être celle de Blondel.",
        },
        {
          b: "retenir",
          t: [
            "Fonctions de la révélation : confirmer et obliger ; faire connaître l'inaccessible (attributs, au-delà) ; régler la vie commune ; perfectionner (passé, présent, futur) ; arbitrer et expliquer.",
            "Pédagogie prophétique : éviter l'explicitation excessive, exprimer globalement, interdire l'enfoncement ; credo minimal.",
            "Comparaison des religions par leur capacité à perfectionner, preuve ouverte à l'examen et dépendante d'un critère.",
          ],
        },
      ],
    },
  ],
  exercices: [
    {
      id: "e1",
      niveau: 1,
      notions: ["tawatur"],
      type: "qcm",
      question: "Quelle est la condition décisive pour qu'un grand nombre de rapporteurs fasse un tawātur ?",
      options: [
        o("L'indépendance des rapporteurs, qui ont perçu eux-mêmes ce qu'ils rapportent", "Sans indépendance, des milliers de répétitions d'une même source ne valent qu'un témoin ; sans perception directe, l'accord ne prouve rien.", true),
        o("Un nombre fixe de rapporteurs, par exemple quarante", "Les avis varient et les manuels retiennent qu'il n'y a pas de nombre fixe."),
        o("Le consensus des savants sur la valeur du rapport", "Le consensus est un autre fondement du droit ; il n'est pas la condition du tawātur."),
        o("Que le rapport concerne un fait religieux", "Le tawātur vaut pour tout fait perçu : l'existence de la Chine comme un événement de l'histoire religieuse."),
      ],
    },
    {
      id: "e2",
      niveau: 1,
      notions: ["ahad"],
      type: "vraifaux",
      affirmation: "Le rapport isolé (khabar al-wāḥid) donne le plus souvent une présomption (ẓann), et les juristes l'admettent pourtant comme fondement de l'action.",
      juste: true,
      pourquoi: "Un rapport qui n'atteint pas le tawātur laisse une part de probabilité ; l'obligation d'agir peut reposer sur le probable.",
    },
    {
      id: "e3",
      niveau: 1,
      notions: ["miracle"],
      type: "vraifaux",
      affirmation: "Pour les ashʿarites comme pour les muʿtazilites, le miracle est une parole de Dieu.",
      juste: false,
      pourquoi: "Les deux écoles s'accordent à y voir une action divine ; ils divergent sur la raison pour laquelle cette action prouve la véracité du prophète.",
    },
    {
      id: "e4",
      niveau: 1,
      notions: ["preuve"],
      type: "qcm",
      question: "Dans l'analogie du roi, à quoi correspond le geste du roi qui quitte son siège habituel ?",
      options: [
        o("Au miracle, action de Dieu qui tient lieu de déclaration", "Le geste inhabituel du roi confirme l'envoyé comme le miracle confirme le prophète.", true),
        o("À la prétention du prophète", "La prétention correspond à la parole de l'envoyé qui se dit porte-parole du roi."),
        o("À Dieu lui-même", "Dieu correspond au roi ; son geste correspond à son acte, le miracle."),
        o("À la foule qui assiste", "La foule correspond aux gens auxquels le prophète s'adresse."),
      ],
    },
    {
      id: "e5",
      niveau: 1,
      notions: ["probabilite"],
      type: "nombre",
      question: "Chaque témoin, indépendamment des autres, rapporte à tort un événement qui n'a pas eu lieu avec la probabilité 0,1. Quelle est la probabilité que trois témoins le fassent tous ?",
      reponse: 0.001,
      pourquoi: "Pour des événements indépendants, on multiplie : 0,1 × 0,1 × 0,1 = 0,001.",
    },
    {
      id: "e6",
      niveau: 1,
      notions: ["fonctions"],
      type: "vraifaux",
      affirmation: "Selon Rāzī (Maʿālim), la raison autonome ne peut établir avec certitude l'au-delà : seule la révélation en donne une connaissance sûre.",
      juste: true,
      pourquoi: "C'est la thèse selon laquelle l'eschatologie, troisième composante de l'appel du prophète, n'est connaissable que par la révélation.",
    },
    {
      id: "e7",
      niveau: 2,
      notions: ["cercle"],
      type: "qcm",
      question: "Comment al-Ījī rompt-il le cercle entre la véracité de Dieu et celle du prophète ?",
      options: [
        o("En remplaçant la troisième prémisse : l'attestation divine est le miracle, un acte, non une parole susceptible de vérité ou de fausseté", "Une action n'est pas un énoncé vrai ou faux ; elle ne présuppose pas la véracité de Dieu.", true),
        o("En niant la deuxième prémisse : le prophète n'a pas besoin d'une attestation", "Il maintient que la véracité du prophète exige une attestation divine."),
        o("En admettant le cercle comme cercle de concomitance sans importance", "Il ne dit pas que le cercle est inoffensif : il le conteste en changeant la nature de l'attestation."),
        o("En rapportant la véracité de Dieu à un qubḥ rationnel du mensonge", "C'est la voie muʿtazilite, qu'al-Ījī rejette."),
      ],
    },
    {
      id: "e8",
      niveau: 2,
      notions: ["denotation"],
      type: "qcm",
      question: "Quelle est la position d'al-Ījī sur le lien entre le miracle et la véracité du prétendant ?",
      options: [
        o("Une dénotation habituelle, qui donne pourtant une connaissance certaine", "C'est la position majoritaire parmi les ashʿarites, après al-Bāqillānī et al-Juwaynī.", true),
        o("Une dénotation rationnelle nécessaire", "C'est celle des muʿtazilites et celle qu'on attribue à al-Ashʿarī."),
        o("Une dénotation purement conventionnelle", "Il ne s'agit pas d'une convention entre les hommes."),
        o("Aucune dénotation : le miracle ne prouve rien", "Al-Ījī tient que le miracle prouve, avec certitude de fait."),
      ],
    },
    {
      id: "e9",
      niveau: 2,
      notions: ["possible"],
      type: "vraifaux",
      affirmation: "Selon al-Ījī, le miracle prouve la véracité parce qu'il est logiquement impossible à un menteur d'en produire un.",
      juste: false,
      pourquoi: "Pour lui, c'est rationnellement possible (tout contingent relève du pouvoir de Dieu) ; c'est l'habitude qui l'exclut.",
    },
    {
      id: "e10",
      niveau: 2,
      notions: ["miracle"],
      type: "qcm",
      question: "Une pierre se met à parler et dit : « cet homme est un faux prophète ». Quelle condition du miracle est violée ?",
      options: [
        o("Le miracle ne doit pas démentir lui-même le prétendant", "Une pierre qui contredit le prétendant ruinerait la preuve ; un mort ressuscité qui le contredit, lui, ne l'invalide pas.", true),
        o("La conformité entre la revendication et le miracle", "Ici le fait existe, mais il porte contre le prétendant : c'est le démenti qui est en cause."),
        o("Le caractère d'acte ou d'omission", "La parole de la pierre est un fait créé ; ce n'est pas la nature de l'acte qui est en question."),
        o("L'existence d'un défi préalable", "Le défi précède l'acte ; il n'est pas la condition violée."),
      ],
    },
    {
      id: "e11",
      niveau: 2,
      notions: ["hume"],
      type: "qcm",
      question: "Quelle est la maxime de Hume sur le témoignage d'un miracle ?",
      options: [
        o("Aucun témoignage ne suffit, à moins que sa fausseté soit plus miraculeuse que le fait qu'il veut établir", "C'est l'énoncé central de la section X de l'Enquête sur l'entendement humain.", true),
        o("Un témoignage unanime établit toujours un miracle", "Hume dit le contraire."),
        o("Un miracle est impossible, donc aucun témoignage n'a de valeur", "Hume ne dit pas que le miracle est impossible, il dit que la preuve ne peut en être suffisante en ce qui concerne le témoignage."),
        o("Un miracle ne peut être attesté que par un seul témoin d'une probité parfaite", "Hume demande au contraire un nombre suffisant de témoins irréprochables."),
      ],
    },
    {
      id: "e12",
      niveau: 2,
      notions: ["internes"],
      type: "vraifaux",
      affirmation: "Dans le Muḥaṣṣal, Rāzī adopte la preuve par la combinaison des qualités du prophète comme preuve principale de la mission de Muḥammad.",
      juste: false,
      pourquoi: "Il y retient comme fondement le miracle du Coran ; les autres approches sont citées comme preuves complémentaires.",
    },
    {
      id: "e13",
      niveau: 2,
      notions: ["barahima"],
      type: "qcm",
      question: "Quelle est la première réponse de Rāzī (Muḥaṣṣal) à l'argument des Barāhima ?",
      options: [
        o("La révélation confirme ce que la raison peut atteindre, avec un témoignage supplémentaire et une obligation", "Concorder avec la raison n'est pas être superflu : elle apporte certitude et devoir.", true),
        o("La raison est incapable de toute connaissance morale", "Ce n'est pas l'argument : il reconnaît que la raison atteint certaines connaissances."),
        o("Les Barāhima sont des Indiens qui ne comptent pas", "Ce n'est pas une réponse d'argument."),
        o("La prophétie est nécessaire à Dieu par le plus salutaire", "C'est une thèse muʿtazilite ; Rāzī répond ici par des bienfaits de fait."),
      ],
    },
    {
      id: "e14",
      niveau: 2,
      notions: ["ahad"],
      type: "vraifaux",
      affirmation: "Face à l'objection muʿtazilite selon laquelle les rapports isolés ne suffisent pas en matière de croyance, al-Kirmānī cite plusieurs rapports sur l'intercession.",
      juste: true,
      pourquoi: "La convergence de plusieurs rapports approche le tawātur par le sens : elle vaut si leurs chaînes sont indépendantes.",
    },
    {
      id: "e15",
      niveau: 3,
      notions: ["preuve"],
      type: "validite",
      consigne: "Argument de Juwaynī. $p$ : « le signe est ordinaire » ; $q$ : « il est extraordinaire » ; $r$ : « il est accessible aussi au menteur » ; $s$ : « il distingue le véridique du menteur ». Un signe ordinaire est accessible au menteur ; ce qui est accessible au menteur ne distingue pas ; tout signe est ordinaire ou extraordinaire. Peut-on conclure que, si un signe distingue, il est extraordinaire ?",
      premisses: ["p → r", "r → ¬s", "p ∨ q"],
      conclusion: "s → q",
    },
    {
      id: "e16",
      niveau: 3,
      notions: ["denotation"],
      type: "validite",
      consigne: "$p$ : « Dieu accorde un miracle à un imposteur » ; $q$ : « les gens sont induits en erreur ». Si Dieu accordait un miracle à un imposteur, les gens seraient induits en erreur. Or les gens sont induits en erreur. Peut-on conclure que Dieu a accordé un miracle à un imposteur ?",
      premisses: ["p → q", "q"],
      conclusion: "p",
    },
    {
      id: "e17",
      niveau: 3,
      notions: ["barahima"],
      type: "validite",
      consigne: "$p$ : « la révélation concorde avec la raison » ; $q$ : « elle la contredit » ; $r$ : « elle est superflue » ; $s$ : « elle est fausse ». Les Barāhima disent : p ou q ; si p, alors r ; si q, alors s. Admettons que la révélation n'est pas fausse. Peut-on conclure qu'elle est superflue ?",
      premisses: ["p ∨ q", "p → r", "q → s", "¬s"],
      conclusion: "r",
    },
    {
      id: "e18",
      niveau: 3,
      notions: ["razi"],
      type: "qcm",
      question: "Pourquoi Rāzī juge-t-il que l'analogie du roi ne donne qu'une conviction au-delà de tout doute raisonnable ?",
      options: [
        o("Parce que la simultanéité de la demande et de l'acte du roi pourrait être fortuite", "Le roi a pu se lever pour une raison sans rapport ; Juwaynī n'aborde pas cette possibilité.", true),
        o("Parce que le roi ne peut pas accomplir d'acte inhabituel", "Le raisonnement suppose précisément un acte inhabituel."),
        o("Parce que toute analogie est invalide en théologie", "Rāzī critique cette analogie, non toute analogie."),
        o("Parce que Dieu est inconnaissable", "Ce n'est pas le fondement de la critique."),
      ],
    },
    {
      id: "e19",
      niveau: 3,
      notions: ["cercle"],
      type: "qcm",
      question: "Que laisse ouvert la réponse d'al-Ījī au cercle (le miracle est un acte, non une parole) ?",
      options: [
        o("La question de savoir sur quoi repose la certitude que le signe n'est pas donné à un imposteur : l'habitude", "Le cercle formel est rompu, mais la fiabilité du signe repose sur une connaissance de fait de l'habitude divine.", true),
        o("La question de savoir si le prophète a existé", "Elle relève de l'histoire et du tawātur, non du cercle."),
        o("La question de l'existence de Dieu", "La preuve par le miracle suppose acquise l'existence de Dieu."),
        o("Rien : la réponse règle tout", "Les sources notent elles-mêmes qu'un miracle pourrait présupposer que Dieu ne trompe pas."),
      ],
    },
    {
      id: "e20",
      niveau: 3,
      notions: ["preuve"],
      type: "vraifaux",
      affirmation: "L'argument de Juwaynī établit que seul un signe extraordinaire peut distinguer un véridique, mais non que tout signe extraordinaire lié à la prétention suffit à le faire.",
      juste: true,
      pourquoi: "Il montre que l'extraordinaire est nécessaire ; la suffisance est la prémisse contestée (cause naturelle rare, sorcellerie, pouvoir de l'âme).",
    },
    {
      id: "e21",
      niveau: 3,
      notions: ["possible"],
      type: "qcm",
      question: "Que veut montrer Rāzī avec l'exemple d'un être humain sans parents ?",
      options: [
        o("Que ce qui est possible en soi peut être su par nécessité comme ne se produisant pas", "Quand on voit quelqu'un, on sait nécessairement qu'il a des parents, bien que l'inverse soit possible en soi.", true),
        o("Que l'homme sans parents existe", "L'exemple dit seulement que c'est possible en soi."),
        o("Que le possible n'existe pas", "Le possible en soi existe ; c'est la certitude de fait qui est en question."),
        o("Que tout savoir exige l'impossibilité logique du contraire", "L'exemple montre le contraire."),
      ],
    },
    {
      id: "e22",
      niveau: 3,
      notions: ["probabilite"],
      type: "nombre",
      question: "Un témoin rapporte vrai avec la probabilité 0,9 si l'événement a eu lieu, et rapporte à tort l'événement avec la probabilité 0,01 s'il n'a pas eu lieu. Quel est le rapport de vraisemblance du témoignage ?",
      reponse: 90,
      pourquoi: "Le rapport de vraisemblance est la probabilité du témoignage si l'événement a eu lieu divisée par sa probabilité sinon : 0,9 divisé par 0,01 égale 90.",
    },
    {
      id: "e23",
      niveau: 4,
      notions: ["hume"],
      type: "qcm",
      question: "Pourquoi dit-on que l'argument de Hume est conditionnel à un arrière-plan ?",
      options: [
        o("Parce que la probabilité préalable d'un miracle dépend de ce qu'on admet sur l'existence et l'action libre de Dieu", "Si Dieu existe et agit librement, cette probabilité n'est pas négligeable ; l'argument suppose un arrière-plan naturaliste.", true),
        o("Parce que Hume ne parle que des miracles de sa religion", "Il traite de tous les miracles, y compris ceux des religions rivales."),
        o("Parce que les témoins ne sont jamais fiables", "Hume ne dit pas cela : il demande des témoins suffisants."),
        o("Parce que Hume nie l'existence des événements rares", "Il ne nie pas les événements rares."),
      ],
    },
    {
      id: "e24",
      niveau: 4,
      notions: ["hume", "denotation"],
      type: "vraifaux",
      affirmation: "Pour les ashʿarites, le miracle viole une loi de la nature qui lierait Dieu.",
      juste: false,
      pourquoi: "Rien ne lie Dieu : le miracle est la rupture d'une habitude (ʿāda) que Dieu a établie. Le mot de Hume (transgression d'une loi) ne traduit pas le khāriq li-l-ʿāda.",
    },
    {
      id: "e25",
      niveau: 4,
      notions: ["internes"],
      type: "qcm",
      question: "Laquelle des deux preuves de la prophétie Rāzī rapproche-t-il du burhān limmī (preuve par le pourquoi) ?",
      options: [
        o("La preuve par la capacité de perfectionner les imparfaits, qui part de l'essence de la prophétie", "Elle montre que c'est vrai en vertu de l'essence ; elle est dite supérieure.", true),
        o("La preuve par le miracle, qui va de l'effet à la cause", "C'est un burhān innī, qui prouve que la chose est sans dire pourquoi."),
        o("L'argument du roi", "C'est une analogie à l'appui du miracle."),
        o("Aucune des deux", "Rāzī établit le rapprochement pour la seconde."),
      ],
    },
    {
      id: "e26",
      niveau: 4,
      notions: ["razi", "possible"],
      type: "qcm",
      question: "Comment concilier « la certitude exclut le tajwīz » et « le qaṭʿ est compatible avec le tajwīz » ?",
      options: [
        o("En distinguant la possibilité en soi, que l'esprit reconnaît sans cesser d'être sûr, de l'alternative vive qui ébranle", "C'est une lecture de conciliation : le mur d'or est possible en soi mais ne ruine pas la certitude.", true),
        o("En disant que Rāzī se contredit sans le savoir", "Les textes permettent une lecture cohérente ; il n'est pas nécessaire de conclure à une contradiction."),
        o("En niant que Rāzī ait jamais parlé de tajwīz", "Il en parle explicitement dans les passages rapportés."),
        o("En remplaçant la certitude par la probabilité", "Rāzī distingue conclusivité et probabilité."),
      ],
    },
    {
      id: "e27",
      niveau: 4,
      notions: ["denotation"],
      type: "vraifaux",
      affirmation: "Le dilemme du lien nécessaire (le miracle désigne la véracité du menteur, ou ne la désigne pas) est valide, mais ses prémisses sont contestées.",
      juste: true,
      pourquoi: "Dans les deux branches on tombe dans une impossibilité, ce qui est valide ; mais la première confond signifier et rendre vrai, et la seconde suppose une cause à effet unique, que ni al-Ījī ni ses adversaires n'admettent.",
    },
    {
      id: "e28",
      niveau: 4,
      notions: ["fonctions"],
      type: "qcm",
      question: "Laquelle de ces composantes n'est pas l'une des trois composantes de l'appel (daʿwa) pour l'au-delà selon les Maṭālib ?",
      options: [
        o("Une composante fiscale et administrative", "Elle ne figure pas dans la liste.", true),
        o("Une composante métaphysique, liée au passé", "Elle correspond à la perfection théorique."),
        o("Une composante sotériologique, liée au présent", "Elle correspond à la perfection pratique."),
        o("Une composante eschatologique, liée au futur", "Elle porte sur la fin dernière de l'homme."),
      ],
    },
    {
      id: "e29",
      niveau: 5,
      notions: ["tawatur", "probabilite"],
      type: "qcm",
      question: "Mille personnes affirment avoir vu un fait, mais toutes le tiennent d'un même informateur. Que peut-on dire ?",
      options: [
        o("Ce n'est pas un tawātur : faute d'indépendance et de perception directe, ces mille personnes ne valent qu'un témoin", "La multiplication des probabilités d'erreur suppose l'indépendance ; ici l'erreur de la source se répète mille fois.", true),
        o("C'est un tawātur, car le nombre est très grand", "Le nombre seul ne suffit pas."),
        o("C'est un rapport isolé de plus d'un témoin, donc plus certain que le tawātur", "Ce n'est pas plus certain : c'est un rapport dont la valeur dépend de la source."),
        o("C'est un consensus (ijmāʿ) qui équivaut au tawātur", "Le consensus est un autre fondement et ne se confond pas avec lui."),
      ],
    },
    {
      id: "e30",
      niveau: 5,
      notions: ["barahima"],
      type: "qcm",
      question: "Quelles sont les deux failles que Rāzī fait apparaître dans le dilemme des Barāhima ?",
      options: [
        o("Concorder avec la raison n'est pas être superflu ; et entre concorder et contredire, la révélation peut ajouter des connaissances", "Le premier cas lui donne un bienfait de certitude et d'obligation ; le second montre que la disjonction n'est pas exhaustive.", true),
        o("La raison ne connaît jamais le bien et le mal ; et la révélation est toujours vraie", "Rāzī ne nie pas ici que la raison atteigne certaines connaissances."),
        o("Le dilemme est invalide formellement ; et les Barāhima n'existent pas", "Le dilemme est formellement valide ; l'existence historique des Barāhima est discutée mais n'est pas l'argument."),
        o("La révélation est nécessaire à Dieu ; et la prophétie est un don", "Ce ne sont pas des failles logiques du dilemme."),
      ],
    },
    {
      id: "e31",
      niveau: 5,
      notions: ["internes"],
      type: "qcm",
      question: "En quoi la preuve tardive de Rāzī par le perfectionnement est-elle en tension avec l'ashʿarisme classique ?",
      options: [
        o("Elle fait du caractère, du style et du contenu du message une preuve, alors que la théologie classique ne voit dans ces qualités que des conditions et prouve la prophétie par les seuls miracles", "Elle suppose des perfections connues par la raison, ce que la position classique n'admet pas comme preuve.", true),
        o("Elle nie l'existence des miracles", "Rāzī ne nie pas les miracles : il juge cette preuve supérieure."),
        o("Elle affirme que la prophétie s'acquiert par l'effort", "La question de la prophétie acquise est distincte et Rāzī écrit qu'elle n'est pas acquise."),
        o("Elle supprime toute distinction entre prophètes et saints", "Rāzī maintient cette distinction de degré."),
      ],
    },
    {
      id: "e32",
      niveau: 5,
      notions: ["fonctions"],
      type: "vraifaux",
      affirmation: "Maurice Blondel défend l'extrinsécisme : la foi serait une vérité qui s'ajoute du dehors à la raison.",
      juste: false,
      pourquoi: "Blondel critique l'extrinsécisme, comme l'historicisme, qui réduit le christianisme à des faits historiques.",
    },
    {
      id: "e33",
      niveau: 5,
      notions: ["hume", "internes"],
      type: "qcm",
      question: "Hume soutient que les miracles de religions rivales s'annulent. Quelle réponse la théologie islamique offre-t-elle à partir de ses propres critères ?",
      options: [
        o("Le miracle n'est pas le seul critère : le défi, l'absence de démenti et l'examen interne du contenu (non-contradiction avec les certitudes de la raison) départagent les prétentions", "Les conditions du miracle et l'examen interne de Rāzī filtrent les prétentions opposées.", true),
        o("Les miracles des autres religions sont tous des mensonges", "Ce n'est pas un critère et la tradition distingue des cas plus fins."),
        o("Le nombre de fidèles départage les religions", "Le nombre n'est pas un critère admis ici."),
        o("La rivalité n'est pas un problème, car Hume a tort sur tout", "Ce n'est pas une réponse d'argument."),
      ],
    },
  ],
};
