import type { Chapitre } from "../types";

export const histoire: Chapitre = {
  id: "histoire",
  titre: "Le manṭiq : histoire et place",
  resume: "D'al-Fārābī et Ibn Sīnā à l'Īsāghūjī, au Sullam et au Tahdhīb ; le débat sur sa légitimité ; les dix principes d'une science.",
  notions: [
    { id: "nom", nom: "Le mot manṭiq, sa définition et ses surnoms" },
    { id: "instrument", nom: "Une science instrumentale (ʿilm ālī)" },
    { id: "principes", nom: "Les dix principes (mabādiʾ ʿashara) d'une science" },
    { id: "traduction", nom: "La traduction de l'Organon à Bagdad" },
    { id: "kindi-farabi", nom: "Al-Kindī et al-Fārābī, le « second maître »" },
    { id: "ibn-sina", nom: "Ibn Sīnā et la réforme avicennienne" },
    { id: "ecole-tardive", nom: "Rāzī, Khūnajī, Abharī, Kātibī, Taftāzānī : la logique tardive" },
    { id: "madrasa", nom: "Manuels, commentaires et enseignement dans les madrasas" },
    { id: "legitimite", nom: "Le débat sur la légitimité du manṭiq" },
    { id: "moderne", nom: "Le manṭiq et la logique moderne" },
    { id: "definitions-trois", nom: "Trois définitions classiques ; les trois sens de nuṭq" },
    { id: "trois-actes", nom: "Les trois actes de l'intelligence ; logique mineure et majeure" },
    { id: "rapport", nom: "Le rapport de la logique aux autres sciences : arts libéraux et ʿulūm al-āla" },
    { id: "ghazali-cinq", nom: "Al-Ghazālī et ses ouvrages gradués de logique" },
    { id: "aristote-fondateur", nom: "Aristote, Alexandre et la tradition du premier et du second maître" },
    { id: "iji-jurjani", nom: "Al-Ījī, al-Jurjānī, le taḥqīq et le muḥaqqiq" },
    { id: "critique-interne", nom: "La critique tardive des formes aux dépens de la matière" },
    { id: "mirqat", nom: "Le Mirqāt : auteur, plan et dessein" },
    { id: "tahdhib", nom: "Le Tahdhīb : titre, couplage avec le kalām, taille, commentaire" },
    { id: "sullam-vers", nom: "Le Sullam : réception et authenticité des vers 99¹ à 99⁴" },
    { id: "qiyas-sens", nom: "Les trois sens du mot qiyās" },
    { id: "quatre-avis", nom: "Le classement en quatre avis des commentateurs de l'Īsāghūjī" },
    { id: "conciliation", nom: "La thèse de conciliation : la cause de l'interdit a disparu" },
  ],
  sections: [
    {
      id: "mot",
      titre: "Un mot, une science : les dix principes",
      blocs: [
        {
          b: "p",
          t: "Le **manṭiq** est la logique telle que l'ont élaborée, enseignée et commentée les savants de langue arabe, du IXᵉ siècle jusqu'aux madrasas d'aujourd'hui. Ce cours le présente tel qu'on l'étudie dans ces écoles, avec ses termes, ses exemples et ses manuels, et le rapproche à chaque pas de la logique moderne. Les dates sont données en hégire puis en ère chrétienne (505/1111) ; beaucoup sont approximatives.",
        },
        {
          b: "def",
          titre: "manṭiq",
          t: [
            "Le mot vient de la racine *n-ṭ-q*, « parler, articuler ». Le **nuṭq** est la parole extérieure, le discours, mais aussi la parole intérieure : la pensée qui se dit à elle-même et saisit les idées générales. Le mot arabe rend ainsi le double sens du grec *logos*, à la fois discours et raison.",
            "Les manuels le définissent comme un **ensemble de règles générales (qawānīn) dont l'observance garde l'esprit de l'erreur quand il pense**.",
          ],
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Un art",
              t: "La logique est l'art qui dirige l'acte même de la raison, de sorte qu'on progresse avec ordre, facilité et exactitude (formule du néothomiste Jacques Maritain, reprise dans les cours scolaires).",
            },
            {
              titre: "Le passage du connu à l'inconnu",
              t: "Elle est la science qui règle la recherche des concepts et des propositions de manière à atteindre une proposition jusque-là inconnue : la science qui permet de conclure de ce qu'on sait à ce qu'on ignorait (formule d'un savant maghrébin, al-Ṭālib b. al-Ḥājj al-Fāsī, XIXᵉ siècle).",
            },
            {
              titre: "Les opérations de l'esprit",
              t: "Elle est la science qui dirige les opérations de l'esprit vers la vérité, avec ordre, aisance et cohérence ; ces opérations sont la conception (simple appréhension), le jugement et le raisonnement (formule de R. J. Kreyche).",
            },
          ],
        },
        {
          b: "p",
          t: "Les trois formules disent la même chose sous trois angles : un art, un passage du connu à l'inconnu, une direction des opérations mentales. La définition par les lois générales (qawānīn) les recouvre toutes.",
        },
        {
          b: "p",
          t: "Pourquoi le nom **manṭiq** ? Les manuels font valoir trois sens de *nuṭq* : la parole extérieure, qu'on articule ; la saisie intérieure des universaux, c'est-à-dire la pensée qui conçoit le général ; la faculté de comprendre. La logique discipline les trois. Elle règle le discours : celui qui la possède sait exprimer sa pensée comme ne le peut pas l'ignorant. Elle rend la saisie des universaux plus exacte, ce qui est le rôle de la définition : le logicien connaît les quiddités des choses, leurs genres, leurs différences, leurs espèces, leurs propres et leurs inséparables. Elle affine enfin l'intelligence.",
        },
        {
          b: "p",
          t: "La tradition lui donne plusieurs surnoms, qui disent chacun une fonction : le **mīzān**, la balance, car la justesse d'un discours se pèse à son aune ; le **miʿyār al-ʿulūm**, l'étalon des sciences ; le **miḥakk al-naẓar**, la pierre de touche de la réflexion ; le **miftāḥ al-ʿulūm**, la clef des sciences, car elle ouvre l'accès aux autres disciplines ; le **qisṭās**, la balance exacte. Ce dernier mot vient du Coran, dans un verset sur la juste mesure : وَزِنُوا بِالْقِسْطَاسِ الْمُسْتَقِيمِ (26:182), « Et pesez avec la balance exacte. » Al-Ghazālī en a tiré le titre d'un de ses livres, *al-Qisṭās al-mustaqīm*, où il présente les « balances » de la connaissance.",
        },
        {
          b: "rem",
          titre: "la logique et la grammaire",
          t: "Al-Fārābī compare déjà la logique à la grammaire : ce que la grammaire est à la langue, la logique l'est à l'intelligence. Al-Akhḍarī reprend l'image au début de son *Sullam* : le manṭiq protège la pensée de l'erreur comme la grammaire protège le discours de la faute. L'image est juste, mais elle ne dit pas que les deux se confondent : le débat sur ce point est ancien (voir plus bas, le débat de Bagdad).",
        },
        {
          b: "p",
          t: "Avant d'ouvrir une science, la tradition demande dix choses : ses **dix principes** (mabādiʾ ʿashara). Un vers mnémotechnique les rappelle, attribué à al-Ṣabbān (m. fin du XVIIIᵉ siècle). Voici ce qu'ils donnent pour le manṭiq ; les points qui demandent un développement renvoient aux sections suivantes.",
        },
        {
          b: "cartes",
          items: [
            { titre: "1. La définition (ḥadd)", t: "Un ensemble de lois générales qui gardent l'esprit de l'erreur dans la pensée ; plus précisément, l'art de passer du connu à l'inconnu par la définition et par la preuve." },
            { titre: "2. L'objet (mawḍūʿ)", t: "Les connaissances, qu'elles soient des concepts ou des jugements, **en tant qu'elles conduisent à une connaissance nouvelle**. Ibn Sīnā dit : les « intelligibles seconds », c'est-à-dire les idées qu'on forme en réfléchissant sur d'autres idées (« universel », « genre », « prémisse »…). Les manuels occidentaux de logique classique énoncent le même objet comme les **trois actes de l'intelligence** : concevoir (taṣawwur), juger (taṣdīq) et raisonner (qiyās, ḥujja) ; le manṭiq les retrouve sous ses deux voies du connu à l'inconnu : le discours explicatif (qawl shāriḥ) pour le concept, la preuve (ḥujja) pour le jugement." },
            { titre: "3. Le fruit (thamara)", t: "La justesse de la pensée (ṣiḥḥa) : définir sans cercle, prouver sans faute, reconnaître l'argument vicié chez les autres comme chez soi. Toute science a une finalité (ghāya) : sans elle, la poursuivre serait un jeu et la prendre au sérieux une folie ; celle du manṭiq est de protéger l'esprit de l'erreur dans la réflexion. S'y ajoute la clarté de l'expression, à l'oral comme à l'écrit, parce qu'on y apprend à définir ses termes et à ordonner ses preuves." },
            { titre: "4. Le rapport (nisba)", t: "Un rapport d'instrument à ouvrage : le manṭiq sert les autres sciences, qui lui empruntent leurs façons de définir et de démontrer. D'où son nom de science instrumentale (ʿilm ālī). On peut le dire aussi comme un rapport d'universel à particuliers : chaque science est faite de concepts, de jugements et de preuves, qui sont l'objet de la logique. Elle est donc une science à part (sui generis) : l'Occident la range parmi les arts libéraux (le trivium), la terre d'islam parmi les sciences-outils (ʿulūm al-āla)." },
            { titre: "5. Le fondateur (wāḍiʿ)", t: "Aristote, le « premier maître » (al-muʿallim al-awwal), qui en a posé les règles ; al-Fārābī, le « second maître », puis Ibn Sīnā, qui l'ont arabisé et refondu." },
            { titre: "6. Le nom (ism)", t: "Manṭiq, avec ses surnoms : balance, étalon, pierre de touche. Voir plus haut." },
            { titre: "7. La source (istimdād)", t: "L'intellect sain et les évidences premières, qu'Aristote a mises en ordre dans les écrits de l'*Organon* ; elle ne se tire pas du texte révélé." },
            { titre: "8. Le statut (ḥukm al-shāriʿ)", t: "Interdit, permis, recommandé ou obligatoire selon les savants : tout un débat, présenté plus bas." },
            { titre: "9. Les questions (masāʾil)", t: "Les problèmes qu'elle traite. La **logique mineure** (la forme) : l'appréhension simple et les termes, la définition et la division (taqsīm), le jugement et les propositions (simples et composées, affirmatives et négatives, catégoriques, hypothétiques, modales), l'opposition et la conversion, le raisonnement (le syllogisme et ses espèces, l'induction). La **logique majeure** (la matière) : les catégories, les prédicables, les cinq arts, les sophismes, les topiques. Les manuels occidentaux y joignent des sciences voisines : dialectique, rhétorique, psychologie, cosmologie, critique. Les chapitres de ce cours suivent cet ordre ; pour la répartition forme et matière, voir le chapitre « Les cinq arts »." },
            { titre: "10. Le mérite (faḍl)", t: "Sa place : elle précède les sciences rationnelles et sert de propédeutique aux sciences religieuses qui s'appuient sur des preuves. Al-Ghazālī la place à l'entrée de toute science rigoureuse." },
          ],
        },
        {
          b: "p",
          t: "Dire que le manṭiq est une **science instrumentale** (ʿilm ālī) ne veut pas dire qu'il est facultatif. Il n'est pas recherché pour lui-même, mais pour ce qu'il permet : un instrument juste donne des résultats justes dans toutes les sciences qui s'en servent. Le titre d'*Organon* (« instrument ») que les commentateurs grecs ont donné aux écrits logiques d'Aristote dit la même chose.",
        },
        {
          b: "rem",
          t: "D'autres traditions comptent huit « têtes » d'une science (ruʾūs thamāniya) au lieu de dix principes : les listes varient, car les auteurs regroupent ou découpent autrement. Retiens le réflexe plutôt que le nombre : avant de maîtriser une science, on sait ce qu'elle est, de quoi elle parle, à quoi elle sert, où elle puise et quel est son rang. Les huit têtes, avec leurs raisons d'être, sont détaillées dans le chapitre « Les cinq arts ».",
        },
      ],
    },
    {
      id: "traduction",
      titre: "De l'Organon à Bagdad : la traduction et les premiers maîtres",
      blocs: [
        {
          b: "p",
          t: "Quand les savants de l'islam rencontrent la logique, celle-ci existe depuis plus d'un millénaire. Du milieu du VIIIᵉ siècle au Xᵉ siècle, sous les califes abbassides, un vaste **mouvement de traduction** fait passer en arabe, depuis le grec et le syriaque, la médecine, les mathématiques, l'astronomie et la philosophie. La tradition l'associe à la **Bayt al-Ḥikma**, la « Maison de la sagesse », que l'on se représente comme une bibliothèque-académie liée à la cour de Bagdad. Les historiens discutent l'importance exacte de cette institution ; l'ampleur du mouvement, soutenu par des califes, des vizirs et des particuliers fortunés, est en revanche acquise.",
        },
        {
          b: "p",
          t: "Les traducteurs sont des chrétiens de langue syriaque, comme Ḥunayn ibn Isḥāq (m. 260/873) et son fils Isḥāq, mais aussi des musulmans et des savants d'autres confessions. On traduit parfois le syriaque et parfois directement le grec ; on révise, on retraduit. Une tradition attribue à Ibn al-Muqaffaʿ (VIIIᵉ siècle) un abrégé de logique ; son authenticité est débattue.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'Isagoge de Porphyre (Īsāghūjī)", t: "Introduction aux *Catégories* : les cinq universaux. Chapitre « Les cinq universaux »." },
            { titre: "Les Catégories (Qāṭīghūriyās)", t: "Les dix genres suprêmes de l'être. Chapitre « Les cinq universaux »." },
            { titre: "De l'interprétation (Bārī armīniyās)", t: "Les propositions et leurs oppositions. Chapitres « Les propositions » et « La contradiction »." },
            { titre: "Les Premiers Analytiques (Anālūṭīqā al-ūlā)", t: "Le syllogisme. Chapitre « Le syllogisme »." },
            { titre: "Les Seconds Analytiques (Kitāb al-Burhān)", t: "La démonstration. Chapitre « Les cinq arts »." },
            { titre: "Les Topiques (Ṭūbīqā, Kitāb al-Jadal)", t: "La dialectique, art de la discussion. Chapitre « Les cinq arts »." },
            { titre: "Les Réfutations sophistiques (Sūfisṭīqā)", t: "Les faux raisonnements. Chapitre « Les cinq arts »." },
            { titre: "La Rhétorique (Rīṭūrīqā, Kitāb al-Khaṭāba)", t: "L'art de persuader. Chapitre « Les cinq arts »." },
            { titre: "La Poétique (Būʾīṭīqā, Kitāb al-Shiʿr)", t: "L'art d'émouvoir par l'image. Chapitre « Les cinq arts »." },
          ],
        },
        {
          b: "p",
          t: "Cette liste forme l'**Organon arabe** : neuf livres, parce que la tradition ajoute aux six écrits logiques d'Aristote (les *Catégories*, *De l'interprétation*, les deux *Analytiques*, les *Topiques* et les *Réfutations sophistiques*) l'*Isagoge* de Porphyre, en ouverture, ainsi que la *Rhétorique* et la *Poétique*, en clôture. La suite du cours reprend cet ordre : les cinq derniers livres correspondent aux cinq arts, démonstration, dialectique, rhétorique, poétique et sophistique.",
        },
        {
          b: "piege",
          titre: "Aristote n'a pas écrit un « Organon »",
          t: "Aristote n'a pas composé de livre portant ce titre. *Organon* est le nom que les éditeurs et commentateurs de l'école aristotélicienne ont donné après lui à l'ensemble de ses écrits logiques. Les savants arabes héritent ce regroupement et en font un ensemble ordonné de neuf livres.",
        },
        {
          b: "histoire",
          titre: "le débat de Bagdad (vers 937)",
          t: [
            "Une scène célèbre, rapportée par al-Tawḥīdī, met aux prises le logicien chrétien Mattā ibn Yūnus (m. 328/940), qui défend la logique, et le grammairien Abū Saʿīd al-Sīrāfī. Le grammairien soutient que la logique est un habit grec, taillé pour la langue grecque, et que la grammaire arabe suffit pour bien parler ; le logicien répond que la logique examine les sens, que toutes les langues expriment, alors que la grammaire n'examine que les mots d'une langue.",
            "Ce débat annonce, dès le Xᵉ siècle, les questions de fond sur la légitimité du manṭiq : est-il universel, ou lié à une culture ? Est-il utile à qui raisonne déjà bien ?",
          ],
        },
        {
          b: "h",
          t: "Al-Kindī et al-Fārābī",
        },
        {
          b: "p",
          t: "**Al-Kindī** (m. vers 256/870), qu'on appelle le philosophe des Arabes, anime à Bagdad un cercle qui révise des traductions. Il traite de la logique en plusieurs écrits, dont la plupart sont perdus, et la range parmi les instruments dont la philosophie a besoin ; son texte sur le nombre et l'ordre des livres d'Aristote témoigne de ce souci de situer chaque écrit dans l'ensemble.",
        },
        {
          b: "p",
          t: "**Al-Fārābī** (m. 339/950) est le grand logicien de l'école de Bagdad. Il commente et résume toutes les parties de l'*Organon*, en fait une discipline autonome et la classe dans son *Dénombrement des sciences* comme l'instrument de l'intelligence. On l'appelle le **second maître** (al-muʿallim al-thānī), le premier étant Aristote. Il fixe aussi un vocabulaire arabe de la logique que ses successeurs reprennent. Son élève Yaḥyā ibn ʿAdī (m. 363/974), logicien chrétien, traducteur et commentateur, prolonge l'école de Bagdad dans la seconde moitié du Xᵉ siècle.",
        },
        {
          b: "p",
          t: "La tradition des manuels raconte qu'Aristote (384-322 avant J.-C.) a mis la logique par écrit à la demande de son élève Alexandre, le roi de Macédoine, dont il fut le précepteur (le manuel du *Mirqāt* écrit « Alexandre le Romain », par confusion : il s'agit bien d'Alexandre le Grand). Les manuels ajoutent qu'après la disparition des livres d'al-Fārābī, c'est Ibn Sīnā qui reprit et développa la matière. C'est un récit d'école, non un fait historiquement assuré. Pour les neuf livres de l'Organon arabe, voir plus haut ; la logique « Syllogistique » étudie l'Organon d'Aristote lui-même.",
        },
      ],
    },
    {
      id: "ibn-sina",
      titre: "Ibn Sīnā et la réforme avicennienne",
      blocs: [
        {
          b: "p",
          t: "**Ibn Sīnā** (Avicenne, 370-428/980-1037) donne à la logique arabe sa forme durable. Il y revient dans plusieurs livres : la partie logique du *Shifāʾ* (« La guérison »), la plus vaste ; celle d'*al-Najāt* ; celle d'*al-Ishārāt wa-l-tanbīhāt* (« Les Directives et les Remarques »), plus dense et plus personnelle, que commentera toute la tradition postérieure.",
        },
        {
          b: "p",
          t: "Il ne se contente pas de commenter Aristote : il réorganise la matière autour de ses propres questions. Voici les apports le plus souvent rattachés à sa réforme.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Un plan par sujets", t: "Là où les commentateurs grecs suivent livre après livre, Ibn Sīnā ordonne la logique par thèmes et la place tout entière sous deux buts, atteindre un concept par la définition et un jugement par la preuve." },
            { titre: "L'existence du sujet", t: "Il distingue ce qu'on affirme des individus qui existent effectivement, de ce qu'on affirme de tout ce qui pourrait exister sous la description du sujet, ou d'un sujet seulement pensé. Cette distinction règle la question de la portée existentielle." },
            { titre: "Des modalités fines", t: "Il enrichit les propositions modales de précisions de temps et de description, d'où les quinze modales des manuels." },
            { titre: "Les syllogismes conditionnels", t: "Il développe, à côté du syllogisme catégorique, une théorie détaillée des raisonnements à prémisses conditionnelles." },
            { titre: "Les huit conditions de la contradiction", t: "La liste classique des « unités » d'identité à respecter pour que deux propositions se contredisent est transmise sous sa forme complète par la tradition avicennienne." },
          ],
        },
        {
          b: "p",
          t: "Ibn Rushd (Averroès, m. 595/1198), en Andalousie, suit de plus près le texte d'Aristote, à la façon des commentateurs ; son œuvre pèse surtout sur l'Occident latin et hébraïque. L'enseignement des madrasas du monde musulman s'est construit, lui, sur la ligne avicennienne.",
        },
      ],
    },
    {
      id: "ecole-tardive",
      titre: "Après Ibn Sīnā : la logique tardive",
      blocs: [
        {
          b: "p",
          t: "Les siècles qui suivent Ibn Sīnā ne sont pas un déclin : les historiens (T. Street, W. Hodges, K. El-Rouayheb) montrent au contraire une logique vivante, qui affine ses outils, discute des paradoxes et ose des extensions. On appelle **mutaʾakhkhirūn**, « les tardifs », ses représentants. Voici les noms que retiennent les manuels.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Al-Ghazālī (m. 505/1111)", t: "Introduit le manṭiq dans le droit et la théologie : *Miʿyār al-ʿilm*, *Miḥakk al-naẓar*, *al-Qisṭās al-mustaqīm*, et une introduction logique à son livre de théorie du droit. Il soutient que la logique est un instrument neutre, qui n'engage à aucune thèse philosophique. Après avoir maîtrisé la logique d'Ibn Sīnā, il en écarte ce qu'il juge répréhensible et la redonne en plusieurs ouvrages de difficulté croissante (cinq selon la tradition), que les écoles étudient encore." },
            { titre: "Fakhr al-Dīn al-Rāzī (m. 606/1210)", t: "Auteur d'un abrégé de logique et de philosophie, *al-Mulakhkhaṣ*, et d'un grand commentaire des *Ishārāt*. Il défend une thèse célèbre sur la nature de l'assentiment (voir le chapitre « Concept et jugement ») et discute le paradoxe de l'inconnu absolu." },
            { titre: "Naṣīr al-Dīn al-Ṭūsī (m. 672/1274) et Athīr al-Dīn al-Urmawī (m. 682/1283)", t: "Al-Ṭūsī, savant polygraphe de l'Iran, écrit en persan une logique, *Asās al-iqtibās*, et défend dans son commentaire des *Ishārāt* la lecture avicennienne contre les critiques de Rāzī. Al-Urmawī laisse les *Maṭāliʿ al-anwār*, un grand traité de logique et de philosophie qu'on commente jusqu'à Quṭb al-Dīn al-Rāzī. Leurs noms reviennent dans les débats du chapitre « Concept et jugement »." },
            { titre: "Afḍal al-Dīn al-Khūnajī (m. 646/1249)", t: "Logicien d'origine persane qui vécut surtout en Égypte ; son *Kashf al-asrār* (« Dévoilement des secrets »), concis et rigoureux, fixe le plan de la logique tardive et sert de modèle aux manuels qui suivent." },
            { titre: "Athīr al-Dīn al-Abharī (m. 663/1265)", t: "Auteur de l'*Īsāghūjī*, court manuel en prose qui emprunte son titre à l'*Isagoge* de Porphyre mais couvre toute la logique ; c'est, pour des générations, le premier texte qu'on apprend. Il a aussi réfléchi au paradoxe du menteur." },
            { titre: "Najm al-Dīn al-Kātibī (m. 675/1277)", t: "Auteur d'*al-Risāla al-Shamsiyya*, du nom de Shams al-Dīn al-Juwaynī, haut dignitaire à qui il la dédie. Manuel plus complet que l'*Īsāghūjī*, abondamment commenté, notamment par Quṭb al-Dīn al-Rāzī (m. 766/1365) et par al-Taftāzānī." },
            { titre: "Saʿd al-Dīn al-Taftāzānī (m. entre 791 et 793/1389-1390 selon les notices)", t: "Auteur du *Tahdhīb al-manṭiq* (« L'Épuration de la logique »), bref et dense, ainsi que d'un commentaire de la *Shamsiyya*. Le *Tahdhīb* est suivi dans le monde persan et indien de gloses fameuses." },
            { titre: "Al-Ījī (m. 756/1355) et al-Jurjānī (m. 816/1413)", t: "ʿAḍud al-Dīn al-Ījī, théologien et juriste de Perse, est surtout connu pour ses *Mawāqif* de théologie ; sa manière de discuter, qui commence par délimiter le champ de la dispute (voir le chapitre « Débattre : l'art de la controverse » de la logique « Argumentation formelle »), est un modèle de jadal. Al-Sayyid al-Sharīf al-Jurjānī a commenté les *Mawāqif* et laissé un recueil de définitions, les *Taʿrīfāt*, ainsi que des gloses sur le commentaire de la *Shamsiyya* par Quṭb al-Dīn al-Rāzī, qu'on étudie avec ces manuels." },
          ],
        },
        {
          b: "p",
          t: "Ce qui caractérise cette école : la logique devient une discipline **indépendante**, détachée de la physique et de la métaphysique avec lesquelles elle voyageait chez Ibn Sīnā ; on l'ouvre par la division de la connaissance en concept et jugement ; on y affine l'analyse des termes, des propositions et de leurs modalités. On y trouve aussi des études sur les raisonnements à relations, que la syllogistique d'Aristote traite mal, et une riche discussion de paradoxes.",
        },
        {
          b: "rem",
          titre: "taḥqīq et muḥaqqiq",
          t: "**Taḥqīq** désigne, dans l'usage des savants, l'établissement d'une thèse (masʾala) par une preuve (dalīl). Le **muḥaqqiq**, le « vérificateur », est celui qui ne se contente pas de répéter mais prouve : le titre est donné à des auteurs tardifs comme al-Dawānī. L'idéal de cette école est là.",
        },
        {
          b: "histoire",
          titre: "une critique de l'intérieur",
          t: "Le *Mirqāt* rappelle que les anciens, Ibn Sīnā en tête, s'attachaient à décrire la **matière** des syllogismes avant d'en raffiner les formes : savoir de quoi sont faites les prémisses est ce qui profite le plus à celui qui cherche la science. Les savants tardifs, lui semble-t-il, ont poussé à l'extrême l'étude des formes, surtout pour les conditionnelles conjonctives et disjonctives, malgré leur faible valeur pratique ; ils ont délaissé la matière, dont ils se bornent à fixer les limites par la théorie des cinq arts (ṣināʿāt). L'auteur invite l'étudiant à lire les anciens pour la matière. C'est une critique de l'enseignement des madrasas par un auteur de madrasa (voir le chapitre « Les cinq arts »).",
        },
      ],
    },
    {
      id: "madrasa",
      titre: "Dans les madrasas : textes, commentaires, élèves",
      blocs: [
        {
          b: "p",
          t: "Dans l'enseignement traditionnel, on n'apprend pas la logique dans un manuel unique, mais à travers une **chaîne de textes** de plus en plus riches, chacun accompagné de ses explications. La forme de ces textes est typique : le **matn**, texte-souche très concis, qu'on mémorise parfois en vers ; le **sharḥ**, commentaire qui l'explique phrase à phrase ; la **ḥāshiya**, glose sur le commentaire, qui répond aux objections et propose d'autres lectures.",
        },
        {
          b: "cartes",
          items: [
            { titre: "L'Īsāghūjī d'al-Abharī", t: "La première porte : quelques pages en prose, qu'on comprend avant d'en apprendre le détail. Il a donné lieu à de nombreux commentaires." },
            { titre: "Le Sullam d'al-Akhḍarī", t: "Poème de 143 vers de mètre rajaz, composé à vingt et un ans et achevé en 941/1534 ; très étudié au Maghreb, en Égypte et en Afrique de l'Ouest. Il a été traduit en français par J.-D. Luciani (Alger, 1921). Luciani le présente comme une logique scolaire encore vivante dans les écoles musulmanes, alors que les orientalistes du XIXᵉ siècle jugeaient volontiers la logique arabe stérile et purement imitée d'Aristote ; ce jugement n'est pas à reprendre tel quel : le *Sullam* est un abrégé didactique, non une œuvre de recherche, et ce statut explique sa sécheresse. Dans certaines éditions, quatre vers sur la réduction des figures suivent le vers 99 ; ils manquent dans des manuscrits d'Alger et chez al-Bannānī, al-Bājūrī les met en doute, et leurs règles (convertir la majeure pour la deuxième figure, etc.) ne valent pas pour tous les modes. Leur authenticité touche la lettre du poème, non la logique. Commenté par l'auteur lui-même, puis par al-Malawī, al-Damanhūrī (*Īḍāḥ al-mubham*), al-Bannānī et al-Bājūrī." },
            { titre: "La Shamsiyya d'al-Kātibī", t: "Manuel intermédiaire, étudié surtout en Perse, dans l'Empire ottoman et en Inde, avec les commentaires de Quṭb al-Dīn al-Rāzī et d'al-Taftāzānī." },
            { titre: "Le Tahdhīb d'al-Taftāzānī", t: "Bref et exigeant ; on l'étudie avec la glose de Mullā ʿAbd Allāh al-Yazdī (m. 981/1573), surtout dans le monde indo-persan. Son titre complet, *Tahdhīb al-manṭiq wa-l-kalām*, couple la logique et la théologie dialectique ; seule la première partie relève de ce cours. *Tahdhīb* veut dire « épuration, mise en ordre » : le projet est de débarrasser les deux disciplines de leurs longueurs pour n'en garder que le noyau utile. La logique n'est pas un but en soi : elle prépare la partie théologique, où les preuves s'établissent selon les règles qu'elle vient de poser. Selon la traduction française de sa partie logique, il est environ six fois plus court que le *Mirqāt*, dont il reprend l'essentiel à l'exception du traitement des sophismes (mughālaṭāt) ; les deux textes s'éclairent l'un l'autre. Le commentaire le plus utilisé pour les exemples est *al-Tadhhīb fī sharḥ al-Tahdhīb* d'al-Khubayṣī (XVᵉ siècle), source de la plupart des gloses entre crochets des éditions modernes." },
            { titre: "Al-Mirqāt de Faḍl Imām al-Khayrābādī", t: "L'« Échelle » (*mirqāt*, le degré pour monter), manuel d'Inde du Nord de Faḍl Imām al-Khayrābādī, juriste ḥanafite de la famille ʿUmarī (m. entre 1240 et 1244/1824-1829 selon les sources ; ʿAbd al-Ḥaqq al-Khayrābādī, de la même famille, l'a commenté). Il se présente comme quelques chapitres « dans la science de la balance » (mīzān), à mémoriser, pour ceux qui veulent compter parmi les grands esprits : d'où ses définitions brèves et ses divisions numérotées, car le manuel scolaire est d'abord un outil de mémoire. Il s'ouvre sur la connaissance, traite la signification, puis les propositions, puis les arguments et les syllogismes, et se clôt par un matériel supplémentaire (les trois parties et les huit têtes d'une science) et des remarques finales. Il condense ce que les manuels antérieurs (*Īsāghūjī*, *Shamsiyya*, *Tahdhīb*) répartissent. L'auteur dit n'avoir voulu que rassembler, à partir des livres des anciens et des paroles des savants tardifs, de quoi instruire les débutants et faciliter les études ; il parle de ce « travail hâtif » et demande qu'on prie pour lui. Musa Furber en a donné une traduction anglaise." },
          ],
        },
        {
          b: "p",
          t: "Le programme de la **Dars-i Niẓāmī**, qu'on rattache à Niẓām al-Dīn al-Sihālawī (m. 1161/1748) et qui a longtemps fait la base de l'enseignement indo-pakistanais, fait une grande place à ces textes. À al-Azhar, à la Qarawiyyīn de Fès, à la Zaytūna de Tunis, on étudie plutôt le *Sullam* et l'*Īsāghūjī*. Les exemples y sont devenus conventionnels : *Zayd*, *ʿAmr*, « l'homme est un animal raisonnant », « le monde est changeant ».",
        },
        {
          b: "rem",
          t: "Plusieurs de ces manuels, surtout les plus anciens, ont été traduits ou résumés dans des éditions récentes (anglais, français), dont la qualité varie. Quand tu lis une traduction, méfie-toi des calques : en français, « équivoque » désigne l'homonymie alors que *mushakkik* veut dire « analogique », et « optatif » ne rend pas *inshāʾ* (énoncé qui n'affirme rien : ordre, prière, question). Nous donnerons les termes arabes pour lever ces ambiguïtés.",
        },
        {
          b: "rem",
          titre: "un mot à trois sens : qiyās",
          t: "En arabe, **qiyās** veut d'abord dire « mesurer » (mesurer un tissu à la coudée). Chez les juristes, il désigne l'extension d'une règle d'un cas à un autre : le vin de palmier est interdit comme le vin de raisin. Chez les logiciens, c'est le raisonnement composé de prémisses. Trois sens : la mesure, l'analogie juridique, le syllogisme. Garde-les distincts quand tu lis un texte de fiqh.",
        },
        {
          b: "p",
          t: "Pour aller plus loin, voici les ouvrages que retiennent le *Mirqāt* et son traducteur anglais.",
        },
        {
          b: "liste",
          items: [
            "al-Abharī, l'*Īsāghūjī*, en traduction anglaise de Feryal Salem, avec le commentaire d'al-Anṣārī (*al-Maṭlaʿ*) ;",
            "Ibn Sīnā, *al-Najāt* (partie logique), traduit par Asad Q. Ahmed sous le titre *Avicenna's Deliverance: Logic* (Oxford University Press, 2011) ;",
            "al-Taftāzānī, *Tahdhīb al-manṭiq wa-l-kalām*, avec le commentaire d'al-Khubayṣī ;",
            "Quṭb al-Dīn al-Rāzī, *Taḥrīr al-qawāʿid al-manṭiqiyya*, commentaire de la *Shamsiyya* ;",
            "al-Maydānī, *Ḍawābiṭ al-maʿrifa wa uṣūl al-istidlāl wa-l-munāẓara*, traité moderne sur les règles de la connaissance et de la discussion ;",
            "J. Maritain, *Formal Logic* ; P. Kreeft, *Socratic Logic* ; J. Sullivan, *An Introduction to Traditional Logic* ;",
            "H. Lagerlund, « Medieval Theories of the Syllogism », dans la *Stanford Encyclopedia of Philosophy*.",
          ],
        },
      ],
    },
    {
      id: "legitimite",
      titre: "Le débat sur sa légitimité",
      blocs: [
        {
          b: "p",
          t: "Dès l'arrivée du manṭiq dans le monde musulman, les savants se sont demandé s'il fallait l'étudier. Personne ne conteste qu'on doive bien raisonner, et le Coran lui-même appelle à la réflexion et à la preuve. La discussion porte sur autre chose : **cette discipline venue d'ailleurs est-elle licite, nécessaire, utile ? Et ses prétentions (définir par genre et différence, prouver par syllogisme) sont-elles fondées ?** Nous exposons les positions telles que les rapportent les manuels, sans trancher.",
        },
        {
          b: "p",
          t: "Al-Akhḍarī résume le débat au début du *Sullam* en trois avis. C'est la meilleure porte d'entrée.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Premier avis : l'étude est interdite", t: "Défendu par Ibn al-Ṣalāḥ (m. 643/1245), dans une fatwa fameuse, et suivi par al-Nawawī (m. 676/1277) puis, plus tard, par al-Suyūṭī (m. 911/1505). Raisons : le manṭiq s'est présenté mêlé à la philosophie grecque et à ses thèses ; il est, disent-ils, le vestibule de la philosophie, et le vestibule d'un mal est un mal. L'interdit protège donc le croyant ordinaire de l'égarement." },
            { titre: "Deuxième avis : l'étude est recommandée", t: "Le *Sullam* l'attribue à un groupe de savants qu'il ne nomme pas : il faut connaître le manṭiq. Raisons avancées par les défenseurs de ce parti : le manṭiq n'est qu'un instrument, ni vrai ni faux par lui-même ; il aide à prouver, à défendre la foi et à lever les confusions ; on ne saurait interdire ce qui sert à bien raisonner." },
            { titre: "Troisième avis : l'étude est permise à qui a l'esprit droit", t: "Avis qu'al-Akhḍarī qualifie de célèbre et de juste : permis à celui dont l'esprit est sain et qui est solidement formé au Coran et à la Sunna, parce qu'il saura écarter ce que la philosophie mêle de contraire à la foi. Les commentateurs le rattachent à la ligne d'al-Ghazālī, sans que le poème en fasse un nom propre." },
          ],
        },
        {
          b: "p",
          t: "Certains auteurs précisent, au sein du deuxième ou du troisième avis, que l'étude est un devoir collectif (farḍ kifāya) pour la part de la communauté chargée de défendre la foi par la preuve : il suffit qu'une partie des savants s'en acquitte. Ce n'est pas une quatrième thèse indépendante, mais une manière de dire à qui l'étude s'adresse. Tous s'accordent sur l'utilité d'une réflexion rigoureuse ; ils diffèrent sur le moyen et sur le public.",
        },
        {
          b: "h",
          t: "Le classement des commentateurs de l'Īsāghūjī",
        },
        {
          b: "p",
          t: "Les commentateurs de l'*Īsāghūjī* classent les avis autrement que le *Sullam*, en **quatre** : recommandé, permis, obligatoire, interdit. Ce n'est pas le classement du poème, qui n'en compte que trois.",
        },
        {
          b: "cartes",
          items: [
            {
              titre: "Recommandé (mandūb)",
              t: "L'avis de la plupart des théologiens, des théoriciens du droit et de nombreux juristes, dont al-Ghazālī selon l'une de ses transmissions, et des juristes et théologiens malikites du Maghreb (Ibn ʿArafa, al-Ubbī, al-Sanūsī, XIVᵉ-XVᵉ siècles). C'est l'avis tenu pour le plus solide.",
            },
            {
              titre: "Permis (mubāḥ)",
              t: "Permis à celui dont l'intelligence est saine et qui connaît le Coran et la Sunna : l'avis de Taqī al-Dīn al-Subkī (m. 756/1355).",
            },
            {
              titre: "Obligatoire",
              t: "L'avis de Quṭb al-Dīn al-Taḥtānī (m. 766/1365), rapporté par al-Ajhūrī et al-Zarqānī au chapitre du jihād de leurs commentaires du *Mukhtaṣar* de Khalīl. Individuel (farḍ ʿayn) ou collectif (farḍ kifāya), selon l'argument ci-dessous.",
            },
            {
              titre: "Interdit",
              t: "Ibn al-Ṣalāḥ, al-Nawawī, al-Suyūṭī ; les commentateurs citent aussi Ibn Taymiyya, dont la position, plus fine, vise surtout les prétentions de la logique (voir « Les arguments de fond » plus bas).",
            },
          ],
        },
        {
          b: "p",
          t: "L'argument de l'obligation s'énonce ainsi, attribué par les commentateurs à al-Yūsī et à al-Ghazālī dans l'*Iḥyāʾ*.",
        },
        {
          b: "liste",
          items: [
            "La connaissance saine de Dieu dépend d'un raisonnement sain.",
            "Ce qui sert de condition à un devoir est obligatoire dans la mesure du devoir.",
            "Donc le logicien est tenu de veiller à ce que le raisonnement soit sain : individuellement pour ceux qui doivent établir leurs croyances par la preuve (farḍ ʿayn), collectivement pour la communauté qui protège la foi par l'argument (farḍ kifāya).",
          ],
          num: true,
        },
        {
          b: "h",
          t: "La conciliation",
        },
        {
          b: "p",
          t: "Une thèse de conciliation circule dans ces commentaires : ce que les savants interdisaient, ce n'était pas la logique elle-même, mais la **logique philosophique**, c'est-à-dire ses fondements métaphysiques et les conclusions fausses qu'on en tirait. La logique tardive est une **grammaire de la pensée**, codifiée et purifiée de toute spéculation sans fondement. L'argument se met en forme avec une règle d'uṣūl al-fiqh : le jugement légal (ḥukm) tourne avec sa cause (ʿilla), il existe quand elle existe et disparaît quand elle disparaît (al-ḥukm yadūru maʿa l-ʿilla wujūdan wa-ʿadaman).",
        },
        {
          b: "liste",
          items: [
            "Le jugement suit sa cause : il disparaît avec elle.",
            "La cause de l'interdit était le mélange de la logique avec la métaphysique philosophique.",
            "Cette cause a disparu de la logique tardive.",
            "Donc l'interdit ne la vise plus.",
          ],
          num: true,
        },
        {
          b: "p",
          t: "Objection : la logique garde des prétentions épistémologiques discutables, en particulier sur la définition (voir Ibn Taymiyya, plus bas).",
        },
        {
          b: "h",
          t: "Les arguments de fond",
        },
        {
          b: "p",
          t: "**Al-Ghazālī** sépare nettement la logique de la métaphysique des philosophes. Il critique celle-ci vigoureusement, mais juge que la logique relève de la méthode : elle n'est pas affaire de croyance, et les erreurs qu'on y trouve sont rares et sans conséquence religieuse. Il recourt lui-même aux formes du syllogisme pour fonder les sciences de la loi, et choisit ses exemples dans le Coran et le droit. Dans l'introduction de son *Mustaṣfā* (théorie du droit), il présente la logique comme l'entrée de toutes les sciences rationnelles et juge que celui qui l'ignore ne peut se fier à son propre savoir.",
        },
        {
          b: "p",
          t: "**Ibn Taymiyya** (m. 728/1328) formule la critique la plus approfondie, dans *al-Radd ʿalā l-manṭiqiyyīn* (« Réfutation des logiciens »). Elle vise moins l'art de bien raisonner que **les prétentions des logiciens** : que la seule définition par genre et différence donne accès à l'essence des choses ; que la connaissance acquise passe nécessairement par la forme syllogistique ; que cette technique soit indispensable. Il soutient que les hommes ont toujours bien raisonné sans elle, qu'elle n'est ni nécessaire à l'intelligent ni utile au sot (formule qui lui est prêtée), et propose d'autres analyses du raisonnement (par l'analogie et par l'inclusion). Al-Suyūṭī a résumé ses thèses.",
        },
        {
          b: "p",
          t: "Près de deux siècles avant Ibn al-Ṣalāḥ, **Ibn Ḥazm** de Cordoue (m. 456/1064) avait écrit *al-Taqrīb li-ḥadd al-manṭiq* pour montrer que les formes de raisonnement logiques s'accordent avec le texte révélé et servent le juriste ; son exemple rappelle que le débat ne suit pas les écoles de droit. Les défenseurs répondent que ces objections visent un manṭiq lié à des doctrines philosophiques précises ; une fois la logique séparée de celles-ci, la raison de l'interdit disparaît, et avec elle l'interdit (la règle juridique : l'effet suit sa cause). Ils soulignent aussi que la logique tardive n'engage à aucune thèse sur Dieu ni sur le monde. Les critiques répliquent que même séparée, elle garde des prétentions épistémologiques que l'on peut contester, sur la définition en particulier.",
        },
        {
          b: "retenir",
          titre: "ce qui n'est pas en débat, et ce qui l'est",
          t: [
            "**Pas en débat** : la nécessité de raisonner juste, la valeur de la preuve, le fait qu'une pensée peut se tromper.",
            "**En débat** : le statut juridique de l'étude (interdite, permise, recommandée, obligatoire), la nécessité de la définition réelle (ḥadd), le monopole de la forme syllogistique, et le risque de passer de l'instrument à une philosophie.",
            "Ce cours étudie le manṭiq comme technique d'analyse du raisonnement, en renvoyant à chaque fois les doctrines étrangères à leur place ; tu pourras juger de l'utilité de chaque outil à l'usage.",
          ],
        },
      ],
    },
    {
      id: "moderne",
      titre: "Le manṭiq et la logique moderne",
      blocs: [
        {
          b: "p",
          t: "Le manṭiq n'est pas un objet de musée : il se laisse comparer, point par point, à la logique moderne. Les ressemblances sont fortes, les différences instructives.",
        },
        {
          b: "cartes",
          items: [
            { titre: "Ce qui se retrouve", t: "Les propositions catégoriques sont les formes A, E, I, O de la syllogistique. Les conditionnelles préfigurent la logique propositionnelle : l'implication, la disjonction et ses variantes. Les modales relèvent de la logique modale ; la contradiction de la négation ; la définition de l'idée de conditions nécessaires et suffisantes." },
            { titre: "Ce qui s'y ajoute", t: "Une analyse fine du **sens** des mots (trois sortes de signification), une théorie des **universaux** (genre, espèce, différence…), une doctrine de la **définition**, et la théorie des cinq arts qui classe les raisonnements selon la certitude de leurs prémisses." },
            { titre: "Ce qui lui manque", t: "Pas de langage formel à symboles : on raisonne sur des phrases de la langue naturelle. Pas de quantificateurs imbriqués (« pour tout x il existe y ») : les raisonnements à relations, comme « Zayd est plus grand que ʿAmr », ne sont traités qu'en partie. Pas de calculs de preuve comme la déduction naturelle." },
          ],
        },
        {
          b: "p",
          t: "Voici le syllogisme le plus célèbre, dans la lecture moderne. « Tout homme est animal ; tout animal est mortel ; donc tout homme est mortel » s'écrit en logique des prédicats, avec $H$ pour « homme », $A$ pour « animal » et $M$ pour « mortel », ainsi.",
        },
        {
          b: "argument",
          premisses: ["∀x(Hx → Ax)", "∀x(Ax → Mx)"],
          conclusion: "∀x(Hx → Mx)",
          legende: "Le mode que la tradition arabe place en tête de la première figure, avec les deux prémisses universelles affirmatives.",
        },
        {
          b: "rem",
          t: "La syllogistique d'Aristote, qui est le cœur du manṭiq, a sa propre logique, étudiée plus en détail ailleurs dans cet espace (voir la logique « Syllogistique »). Ici, nous insistons sur ce qui est propre à la tradition arabe : les termes, la division de la connaissance, la place de la définition, la théorie des conditionnelles, les huit conditions de la contradiction, les modales et les cinq arts.",
        },
      ],
    },
  ],
  exercices: [
    {
      id: "h1",
      niveau: 1,
      notions: ["nom"],
      type: "vraifaux",
      affirmation: "Le mot manṭiq vient d'une racine qui évoque la parole (nuṭq), extérieure comme intérieure.",
      juste: true,
      pourquoi: "La racine *n-ṭ-q* signifie « parler, articuler » ; le nuṭq est le discours, mais aussi la pensée qui se dit à elle-même. Le mot rejoint ainsi le sens du grec *logos*.",
    },
    {
      id: "h2",
      niveau: 1,
      notions: ["principes"],
      type: "nombre",
      question: "Combien de principes (mabādiʾ) la tradition demande-t-elle de connaître avant d'aborder une science ?",
      reponse: 10,
      pourquoi: "Les dix principes sont : la définition, l'objet, le fruit, le rapport, le fondateur, le nom, la source, le statut, les questions et le mérite. Certaines listes comptent huit « têtes » : les chiffres varient selon les auteurs, mais la tradition scolaire d'al-Ṣabbān retient dix.",
    },
    {
      id: "h3",
      niveau: 1,
      notions: ["kindi-farabi"],
      type: "qcm",
      question: "Quel surnom donne-t-on à al-Fārābī ?",
      options: [
        { t: "Le second maître (al-muʿallim al-thānī)", juste: true, pourquoi: "Le premier maître est Aristote ; al-Fārābī est le grand logicien arabe qui a fait de la logique une discipline autonome." },
        { t: "Le premier maître (al-muʿallim al-awwal)", pourquoi: "Ce surnom désigne Aristote." },
        { t: "Le philosophe des Arabes", pourquoi: "C'est le surnom d'al-Kindī, qui a précédé al-Fārābī d'environ quatre-vingts ans." },
      ],
    },
    {
      id: "h4",
      niveau: 1,
      notions: ["traduction"],
      type: "qcm",
      question: "Dans quelle ville s'est déroulé l'essentiel du mouvement de traduction des textes grecs vers l'arabe ?",
      options: [
        { t: "Bagdad, capitale des califes abbassides", juste: true, pourquoi: "La tradition y situe la Bayt al-Ḥikma et les principaux traducteurs de la logique." },
        { t: "Médine, au temps du Prophète", pourquoi: "Le mouvement de traduction est bien postérieur : il commence au milieu du VIIIᵉ siècle." },
        { t: "Tolède, au XIIIᵉ siècle", pourquoi: "À Tolède, ce sont des traductions de l'arabe vers le latin qui se font ; c'est un autre mouvement, ultérieur." },
      ],
    },
    {
      id: "h5",
      niveau: 1,
      notions: ["madrasa"],
      type: "qcm",
      question: "Lequel de ces textes est un poème de logique en vers de mètre rajaz ?",
      options: [
        { t: "Le Sullam d'al-Akhḍarī", juste: true, pourquoi: "Poème d'environ 143 vers, fait pour être mémorisé." },
        { t: "L'Īsāghūjī d'al-Abharī", pourquoi: "C'est un petit traité en prose." },
        { t: "Le Tahdhīb d'al-Taftāzānī", pourquoi: "C'est un texte en prose, bref et dense." },
      ],
    },
    {
      id: "h6",
      niveau: 1,
      notions: ["instrument", "nom"],
      type: "qcm",
      question: "Lequel de ces noms n'est PAS un surnom classique du manṭiq ?",
      options: [
        { t: "ʿIlm al-kalām (la théologie dogmatique)", juste: true, pourquoi: "C'est le nom d'une autre discipline, la théologie argumentée." },
        { t: "Mīzān (la balance)", pourquoi: "Surnom classique : la logique pèse la justesse des raisonnements." },
        { t: "Miḥakk al-naẓar (la pierre de touche de la réflexion)", pourquoi: "Surnom classique : elle sert à éprouver la qualité d'une pensée." },
      ],
    },
    {
      id: "n1",
      niveau: 1,
      notions: [
        "definitions-trois",
      ],
      type: "qcm",
      question: "Laquelle de ces formules définit la logique comme la science qui permet de conclure de ce qu'on sait à ce qu'on ignorait ?",
      options: [
        {
          t: "La définition par le passage du connu à l'inconnu.",
          juste: true,
          pourquoi: "Elle décrit la logique comme la science qui règle la recherche des concepts et propositions pour atteindre une proposition inconnue.",
        },
        {
          t: "La définition par l'art qui dirige l'acte de la raison.",
          pourquoi: "Elle insiste sur l'ordre, l'aisance et l'exactitude de la marche de la raison.",
        },
        {
          t: "La définition par les trois opérations de l'esprit.",
          pourquoi: "Elle énumère conception, jugement et raisonnement.",
        },
        {
          t: "La définition par le débat.",
          pourquoi: "Aucune des trois ne la définit par le débat.",
        },
      ],
    },
    {
      id: "n27",
      niveau: 1,
      notions: [
        "qiyas-sens",
      ],
      type: "nombre",
      question: "Combien de sens du mot qiyās distinguent les manuels (mesure, analogie juridique, syllogisme) ?",
      reponse: 3,
      pourquoi: "Le sens premier « mesurer », le sens juridique d'extension d'une règle, le sens logique de raisonnement composé de prémisses.",
    },
    {
      id: "h7",
      niveau: 2,
      notions: ["instrument"],
      type: "vraifaux",
      affirmation: "Dire que le manṭiq est une science instrumentale (ʿilm ālī) signifie qu'on le cherche pour les services qu'il rend aux autres sciences, non pour lui-même.",
      juste: true,
      pourquoi: "Un instrument n'est pas recherché pour lui-même mais pour l'ouvrage qu'il permet. Cela ne le rend pas facultatif : un instrument défaillant gâte tout ce qu'on fabrique avec lui.",
    },
    {
      id: "h8",
      niveau: 2,
      notions: ["traduction"],
      type: "qcm",
      question: "Qu'ajoute la tradition arabe aux six écrits logiques d'Aristote pour former son Organon ?",
      options: [
        { t: "L'Isagoge de Porphyre, la Rhétorique et la Poétique", juste: true, pourquoi: "L'Isagoge ouvre l'ensemble et les deux arts du discours le ferment : neuf livres en tout." },
        { t: "La Physique et la Métaphysique", pourquoi: "Ce sont des écrits de philosophie de la nature et de philosophie première, non de logique." },
        { t: "Les Éléments d'Euclide", pourquoi: "Ce sont des mathématiques, qui n'ont jamais fait partie de l'Organon." },
      ],
    },
    {
      id: "h9",
      niveau: 2,
      notions: ["ibn-sina"],
      type: "qcm",
      question: "Quels écrits d'Ibn Sīnā contiennent les parties logiques les plus importantes pour la tradition ?",
      options: [
        { t: "Le Shifāʾ et les Ishārāt wa-l-tanbīhāt", juste: true, pourquoi: "Le Shifāʾ en donne l'exposé le plus vaste ; les Ishārāt, dense et personnel, ont suscité d'innombrables commentaires." },
        { t: "Le Sullam al-murawnaq", pourquoi: "C'est un poème d'al-Akhḍarī, composé au XVIᵉ siècle." },
        { t: "La Shamsiyya", pourquoi: "C'est le manuel d'al-Kātibī, deux siècles après Ibn Sīnā." },
      ],
    },
    {
      id: "h10",
      niveau: 2,
      notions: ["ecole-tardive", "madrasa"],
      type: "qcm",
      question: "Qui est l'auteur de l'Īsāghūjī, manuel étudié dans les madrasas ?",
      options: [
        { t: "Athīr al-Dīn al-Abharī", juste: true, pourquoi: "Il a composé ce court manuel, mort en 663/1265." },
        { t: "Porphyre", pourquoi: "Porphyre a écrit l'Isagoge, dont al-Abharī a repris le titre, mais l'Īsāghūjī d'al-Abharī est un manuel complet de logique et non un simple commentaire de l'Isagoge." },
        { t: "Al-Akhḍarī", pourquoi: "Il a composé le Sullam, poème qui reprend la matière des petits manuels." },
      ],
    },
    {
      id: "h11",
      niveau: 2,
      notions: ["legitimite"],
      type: "qcm",
      question: "Quels savants sont associés au premier avis rapporté par al-Akhḍarī, celui de l'interdiction de l'étude ?",
      options: [
        { t: "Ibn al-Ṣalāḥ et al-Nawawī", juste: true, pourquoi: "Ce sont les noms que cite le Sullam pour l'interdiction." },
        { t: "Al-Ghazālī et Fakhr al-Dīn al-Rāzī", pourquoi: "Ils ont pratiqué et enseigné la logique, que le premier juge neutre." },
        { t: "Al-Kindī et al-Fārābī", pourquoi: "Ils appartiennent à la tradition philosophique qui a transmis la logique." },
      ],
    },
    {
      id: "h12",
      niveau: 2,
      notions: ["principes"],
      type: "qcm",
      question: "Dans la liste des dix principes, quel principe répond à la question « À quoi sert cette science ? »",
      options: [
        { t: "Le fruit (thamara)", juste: true, pourquoi: "Le fruit est le bénéfice qu'on en tire : pour le manṭiq, la justesse de la pensée." },
        { t: "Le fondateur (wāḍiʿ)", pourquoi: "Il répond à « qui l'a posée ? »." },
        { t: "La source (istimdād)", pourquoi: "Elle répond à « d'où la science tire-t-elle ses principes ? »." },
      ],
    },
    {
      id: "h13",
      niveau: 2,
      notions: ["legitimite"],
      type: "vraifaux",
      affirmation: "Al-Ghazālī refuse la logique en bloc, parce qu'il la juge indissociable de la métaphysique des philosophes.",
      juste: false,
      pourquoi: "Il critique la métaphysique des philosophes, mais soutient que la logique est un instrument neutre, qu'il emploie lui-même en théologie et en théorie du droit.",
    },
    {
      id: "h14",
      niveau: 2,
      notions: ["ecole-tardive"],
      type: "qcm",
      question: "À qui l'al-Risāla al-Shamsiyya doit-elle son nom ?",
      options: [
        { t: "À Shams al-Dīn al-Juwaynī, dignitaire à qui al-Kātibī la dédie", juste: true, pourquoi: "Shams signifie « soleil », mais ici le nom évoque aussi le dédicataire." },
        { t: "À al-Shams, le soleil, parce qu'elle éclaire la logique", pourquoi: "Le jeu de mots est possible, mais le nom vient d'abord du dédicataire." },
        { t: "À Shams al-Dīn al-Taftāzānī", pourquoi: "Le Tahdhīb est d'al-Taftāzānī (Saʿd al-Dīn) ; la Shamsiyya est de son prédécesseur al-Kātibī." },
      ],
    },
    {
      id: "n2",
      niveau: 2,
      notions: [
        "definitions-trois",
        "nom",
      ],
      type: "qcm",
      question: "Parmi ces trois sens de nuṭq que discipline la logique, lequel est cité par les manuels ?",
      options: [
        {
          t: "La saisie intérieure des universaux.",
          juste: true,
          pourquoi: "La logique rend cette saisie plus exacte, ce qui est le rôle de la définition.",
        },
        {
          t: "La mémoire des poèmes.",
          pourquoi: "Aucun manuel n'en fait un sens de nuṭq.",
        },
        {
          t: "L'écriture du texte sacré.",
          pourquoi: "Elle n'entre pas dans les trois sens.",
        },
        {
          t: "La vitesse de la lecture.",
          pourquoi: "Aucun rapport.",
        },
      ],
    },
    {
      id: "n3",
      niveau: 2,
      notions: [
        "nom",
      ],
      type: "vraifaux",
      affirmation: "Le surnom miftāḥ al-ʿulūm (« clef des sciences ») dit que la logique ouvre l'accès aux autres disciplines.",
      juste: true,
      pourquoi: "C'est la raison donnée à ce surnom, à côté de mīzān (la justesse d'un discours se pèse à son aune), miʿyār et miḥakk.",
    },
    {
      id: "n4",
      niveau: 2,
      notions: [
        "trois-actes",
      ],
      type: "qcm",
      question: "Quels sont les trois actes de l'intelligence qui forment, dans les manuels de logique classique, l'objet de la logique ?",
      options: [
        {
          t: "Concevoir, juger, raisonner.",
          juste: true,
          pourquoi: "Ils correspondent à taṣawwur, taṣdīq et qiyās (ḥujja) dans le manṭiq.",
        },
        {
          t: "Définir, diviser, classer.",
          pourquoi: "Ce sont des procédés d'exposition, non les trois actes.",
        },
        {
          t: "Percevoir, imaginer, se souvenir.",
          pourquoi: "Ce sont des facultés de la psychologie, non des opérations logiques.",
        },
        {
          t: "Prier, jeûner, étudier.",
          pourquoi: "Aucun rapport.",
        },
      ],
    },
    {
      id: "n7",
      niveau: 2,
      notions: [
        "ghazali-cinq",
      ],
      type: "vraifaux",
      affirmation: "Al-Ghazālī reprend la logique d'Ibn Sīnā, en écarte ce qu'il juge répréhensible et la redonne en plusieurs ouvrages de difficulté croissante.",
      juste: true,
      pourquoi: "La tradition parle de cinq ouvrages, parmi lesquels le Miʿyār al-ʿilm, le Miḥakk al-naẓar et le Qisṭās al-mustaqīm, que les écoles étudient encore.",
    },
    {
      id: "n8",
      niveau: 2,
      notions: [
        "quatre-avis",
      ],
      type: "qcm",
      question: "Selon les commentateurs de l'Īsāghūjī, combien d'avis distingue-t-on sur le statut légal de l'étude du manṭiq ?",
      options: [
        {
          t: "Quatre : recommandé, permis, obligatoire, interdit.",
          juste: true,
          pourquoi: "C'est leur classement, qui diffère de celui du Sullam.",
        },
        {
          t: "Deux : permis et interdit.",
          pourquoi: "Ils en distinguent quatre.",
        },
        {
          t: "Trois : interdit, recommandé, permis.",
          pourquoi: "C'est le classement du Sullam, non celui des commentateurs de l'Īsāghūjī.",
        },
        {
          t: "Un seul : obligatoire.",
          pourquoi: "L'obligation n'est qu'un des quatre avis.",
        },
      ],
    },
    {
      id: "n22",
      niveau: 2,
      notions: [
        "qiyas-sens",
      ],
      type: "qcm",
      question: "Parmi ces trois sens du mot qiyās, lequel est celui des juristes ?",
      options: [
        {
          t: "L'extension d'une règle d'un cas à un autre (le vin de palmier interdit comme le vin de raisin).",
          juste: true,
          pourquoi: "C'est l'analogie juridique.",
        },
        {
          t: "Mesurer un tissu à la coudée.",
          pourquoi: "C'est le sens premier du mot, non celui des juristes.",
        },
        {
          t: "Le raisonnement composé de prémisses.",
          pourquoi: "C'est le sens des logiciens.",
        },
        {
          t: "Réciter un poème.",
          pourquoi: "Aucun rapport.",
        },
      ],
    },
    {
      id: "n26",
      niveau: 2,
      notions: [
        "ghazali-cinq",
      ],
      type: "qcm",
      question: "Lequel de ces titres n'est pas un ouvrage de logique d'al-Ghazālī ?",
      options: [
        {
          t: "Al-Najāt.",
          juste: true,
          pourquoi: "C'est une somme d'Ibn Sīnā, non d'al-Ghazālī.",
        },
        {
          t: "Miʿyār al-ʿilm.",
          pourquoi: "C'est un ouvrage de logique d'al-Ghazālī.",
        },
        {
          t: "Miḥakk al-naẓar.",
          pourquoi: "C'est un ouvrage de logique d'al-Ghazālī.",
        },
        {
          t: "Al-Qisṭās al-mustaqīm.",
          pourquoi: "C'est un ouvrage d'al-Ghazālī sur les balances de la connaissance.",
        },
      ],
    },
    {
      id: "h15",
      niveau: 3,
      notions: ["principes"],
      type: "qcm",
      question: "Quel est l'objet (mawḍūʿ) du manṭiq selon les manuels ?",
      options: [
        { t: "Les connaissances, concepts ou jugements, en tant qu'elles conduisent à une connaissance nouvelle", juste: true, pourquoi: "C'est la formule classique : le connu qui mène à l'inconnu, par la définition pour les concepts et par la preuve pour les jugements." },
        { t: "Les êtres du monde, en tant qu'ils existent", pourquoi: "C'est l'objet de la métaphysique, non de la logique." },
        { t: "La langue arabe, ses mots et leur syntaxe", pourquoi: "C'est l'objet de la grammaire. Le manṭiq porte sur les sens et leurs enchaînements." },
      ],
    },
    {
      id: "h16",
      niveau: 3,
      notions: ["traduction", "kindi-farabi"],
      type: "qcm",
      question: "Quel est l'enjeu du débat qui oppose, vers 937 à Bagdad, le logicien Mattā ibn Yūnus au grammairien al-Sīrāfī ?",
      options: [
        { t: "La logique est-elle un instrument universel du raisonnement, ou une technique propre à la culture grecque ?", juste: true, pourquoi: "Le grammairien juge la logique spécifique au grec ; le logicien soutient qu'elle porte sur les sens, communs à toutes les langues." },
        { t: "Faut-il traduire Aristote du grec ou du syriaque ?", pourquoi: "Ce n'est pas l'objet du débat, qui porte sur la valeur de la logique." },
        { t: "Le Coran est-il créé ou incréé ?", pourquoi: "C'est une controverse de théologie, étrangère à ce débat." },
      ],
    },
    {
      id: "h17",
      niveau: 3,
      notions: ["ibn-sina"],
      type: "qcm",
      plusieurs: true,
      question: "Parmi ces apports, lesquels sont généralement rattachés à la réforme d'Ibn Sīnā ?",
      options: [
        { t: "Une distinction fine entre l'existence réelle, possible ou seulement pensée du sujet d'une proposition", juste: true, pourquoi: "C'est l'origine des lectures « externe », « essentielle » et « mentale » que les manuels reprennent." },
        { t: "Une théorie développée des raisonnements à prémisses conditionnelles", juste: true, pourquoi: "Il y ajoute des analyses détaillées, que les auteurs tardifs systématisent." },
        { t: "L'invention du syllogisme", pourquoi: "Le syllogisme est d'Aristote, quatorze siècles plus tôt." },
      ],
    },
    {
      id: "h18",
      niveau: 3,
      notions: ["moderne"],
      type: "formaliser",
      l: "po",
      phrase: "Tout homme est mortel.",
      dictionnaire: { H: "x est un homme", M: "x est mortel" },
      attendue: "∀x(Hx → Mx)",
      consigne: "Écris cette proposition catégorique universelle affirmative en logique des prédicats.",
    },
    {
      id: "h19",
      niveau: 3,
      notions: ["instrument", "principes"],
      type: "qcm",
      question: "Pourquoi appelle-t-on le manṭiq une science « instrumentale » ?",
      options: [
        { t: "Parce qu'on le recherche pour l'usage qu'en font les autres sciences, non pour lui-même", juste: true, pourquoi: "C'est le principe du rapport (nisba) : il est à l'ouvrage ce que l'outil est au menuisier." },
        { t: "Parce qu'il porte sur la fabrication d'instruments de musique", pourquoi: "Le mot désigne ici un outil de la pensée, non un instrument matériel." },
        { t: "Parce qu'on l'enseigne avec des appareils de mesure", pourquoi: "Rien de tel : l'instrument est la pensée bien conduite." },
      ],
    },
    {
      id: "h20",
      niveau: 3,
      notions: ["madrasa"],
      type: "qcm",
      question: "Dans la tradition des madrasas, qu'est-ce qu'une ḥāshiya ?",
      options: [
        { t: "Une glose sur un commentaire, qui répond aux objections et propose d'autres lectures", juste: true, pourquoi: "La chaîne est matn (texte-souche), sharḥ (commentaire), ḥāshiya (glose du commentaire)." },
        { t: "Le texte-souche très concis qu'on mémorise", pourquoi: "C'est le matn." },
        { t: "Un diplôme remis à l'élève qui a lu le texte en entier", pourquoi: "Le diplôme, c'est l'ijāza : il autorise à transmettre un texte." },
      ],
    },
    {
      id: "n5",
      niveau: 3,
      notions: [
        "trois-actes",
      ],
      type: "vraifaux",
      affirmation: "Dans le partage scolaire, la logique mineure étudie la forme (termes, propositions, syllogisme) et la logique majeure la matière (catégories, prédicables, cinq arts, sophismes, topiques).",
      juste: true,
      pourquoi: "Le partage repose sur la différence entre la bonne forme du raisonnement et la valeur de ses prémisses.",
    },
    {
      id: "n6",
      niveau: 3,
      notions: [
        "rapport",
        "instrument",
      ],
      type: "qcm",
      question: "Comment la tradition classe-t-elle la logique parmi les sciences ?",
      options: [
        {
          t: "Comme une science à part : parmi les arts libéraux en Occident, parmi les sciences-outils (ʿulūm al-āla) en terre d'islam.",
          juste: true,
          pourquoi: "Son rapport aux autres sciences est celui d'un universel à des particuliers : chacune est faite de concepts, de jugements et de preuves.",
        },
        {
          t: "Comme une branche de la physique.",
          pourquoi: "Elle est détachée de la physique et de la métaphysique.",
        },
        {
          t: "Comme une partie de la grammaire.",
          pourquoi: "Le débat de Bagdad montre qu'on les distingue.",
        },
        {
          t: "Comme une discipline sans objet.",
          pourquoi: "Son objet est la connaissance qui conduit à une connaissance nouvelle.",
        },
      ],
    },
    {
      id: "n9",
      niveau: 3,
      notions: [
        "quatre-avis",
      ],
      type: "qcm",
      question: "À qui rattache-t-on l'avis que l'étude est permise à celui dont l'intelligence est saine et qui connaît le Coran et la Sunna, dans le classement des commentateurs de l'Īsāghūjī ?",
      options: [
        {
          t: "À Taqī al-Dīn al-Subkī.",
          juste: true,
          pourquoi: "C'est l'avis du permis, selon ce classement.",
        },
        {
          t: "À Ibn al-Ṣalāḥ.",
          pourquoi: "Il est cité parmi les tenants de l'interdit.",
        },
        {
          t: "À Quṭb al-Dīn al-Taḥtānī.",
          pourquoi: "Il est cité pour l'avis de l'obligation.",
        },
        {
          t: "À Ibn Ḥazm.",
          pourquoi: "Il écrivit son Taqrīb plus tôt, pour montrer que la logique sert le juriste.",
        },
      ],
    },
    {
      id: "n11",
      niveau: 3,
      notions: [
        "quatre-avis",
      ],
      type: "vraifaux",
      affirmation: "Ibn Taymiyya est cité par les commentateurs de l'Īsāghūjī parmi les tenants de l'interdit, bien que sa position soit plus fine.",
      juste: true,
      pourquoi: "Sa critique vise surtout les prétentions de la logique (que la définition par genre et différence donne accès à l'essence, que le syllogisme soit indispensable).",
    },
    {
      id: "n12",
      niveau: 3,
      notions: [
        "conciliation",
      ],
      type: "qcm",
      question: "Dans la thèse de conciliation, que visait l'interdit ?",
      options: [
        {
          t: "La logique philosophique, mêlée aux thèses métaphysiques des philosophes, non la logique tardive purifiée.",
          juste: true,
          pourquoi: "La cause de l'interdit étant le mélange, elle disparaît avec lui.",
        },
        {
          t: "Tout raisonnement correct.",
          pourquoi: "Personne ne conteste qu'on doive bien raisonner.",
        },
        {
          t: "Le débat en général.",
          pourquoi: "Le débat n'est pas l'objet de cet interdit.",
        },
        {
          t: "Seulement l'usage du vers.",
          pourquoi: "Aucun rapport.",
        },
      ],
    },
    {
      id: "n14",
      niveau: 3,
      notions: [
        "mirqat",
      ],
      type: "qcm",
      question: "Comment le Mirqāt se présente-t-il lui-même ?",
      options: [
        {
          t: "Comme quelques chapitres « dans la science de la balance », à mémoriser, pour ceux qui veulent compter parmi les grands esprits.",
          juste: true,
          pourquoi: "C'est pourquoi le manuel procède par définitions brèves et divisions numérotées.",
        },
        {
          t: "Comme un poème de logique en rajaz.",
          pourquoi: "C'est le Sullam d'al-Akhḍarī.",
        },
        {
          t: "Comme un commentaire de l'Isagoge de Porphyre.",
          pourquoi: "L'Īsāghūjī d'al-Abharī reprend ce titre, non le Mirqāt.",
        },
        {
          t: "Comme un traité de théologie.",
          pourquoi: "C'est un manuel de logique.",
        },
      ],
    },
    {
      id: "n16",
      niveau: 3,
      notions: [
        "tahdhib",
      ],
      type: "qcm",
      question: "Que veut dire Tahdhīb dans le titre de l'ouvrage d'al-Taftāzānī, et qu'ajoute « wa-l-kalām » ?",
      options: [
        {
          t: "« Épuration, mise en ordre » ; la logique est couplée à la théologie dialectique.",
          juste: true,
          pourquoi: "Le projet est de garder le noyau utile des deux disciplines ; la logique prépare la partie théologique.",
        },
        {
          t: "« Commentaire » ; la logique est couplée à la grammaire.",
          pourquoi: "Tahdhīb ne veut pas dire commentaire, et le couplage est avec le kalām.",
        },
        {
          t: "« Poème » ; la logique est couplée à la poésie.",
          pourquoi: "Le Tahdhīb est en prose.",
        },
        {
          t: "« Balance » ; la logique est couplée à la métaphysique.",
          pourquoi: "La balance se dit mīzān.",
        },
      ],
    },
    {
      id: "n18",
      niveau: 3,
      notions: [
        "aristote-fondateur",
      ],
      type: "qcm",
      question: "Dans le récit des manuels, pour qui Aristote aurait-il mis la logique par écrit ?",
      options: [
        {
          t: "Pour son élève Alexandre, roi de Macédoine, dont il fut le précepteur.",
          juste: true,
          pourquoi: "C'est Alexandre le Grand ; le Mirqāt dit « le Romain » par confusion.",
        },
        {
          t: "Pour les califes abbassides.",
          pourquoi: "Les califes viennent plus de mille ans après Aristote.",
        },
        {
          t: "Pour Platon, son maître.",
          pourquoi: "Platon est mort avant les écrits logiques.",
        },
        {
          t: "Pour al-Fārābī.",
          pourquoi: "Al-Fārābī est un lecteur et un commentateur d'Aristote, non son commanditaire.",
        },
      ],
    },
    {
      id: "n20",
      niveau: 3,
      notions: [
        "iji-jurjani",
      ],
      type: "qcm",
      question: "Quel est le sens de taḥqīq dans l'usage des savants ?",
      options: [
        {
          t: "Établir une thèse (masʾala) par une preuve (dalīl) ; le muḥaqqiq est celui qui prouve au lieu de répéter.",
          juste: true,
          pourquoi: "C'est l'idéal de la logique tardive : le titre est donné à des auteurs comme al-Dawānī.",
        },
        {
          t: "Recopier un manuscrit sans y changer un mot.",
          pourquoi: "C'est le contraire de l'esprit du taḥqīq.",
        },
        {
          t: "Commenter un poème.",
          pourquoi: "Ce n'est pas le sens du mot.",
        },
        {
          t: "Fonder une école de droit.",
          pourquoi: "Ce n'est pas le sens du mot.",
        },
      ],
    },
    {
      id: "n25",
      niveau: 3,
      notions: [
        "rapport",
      ],
      type: "vraifaux",
      affirmation: "Chaque science étant faite de concepts, de jugements et de preuves, la logique se rapporte aux autres sciences comme un universel à des particuliers.",
      juste: true,
      pourquoi: "C'est le sens du rapport (nisba) ainsi compris : la logique étudie ce que toutes les sciences emploient.",
    },
    {
      id: "h21",
      niveau: 4,
      notions: ["legitimite"],
      type: "qcm",
      question: "Que vise surtout la critique d'Ibn Taymiyya dans son Radd ʿalā l-manṭiqiyyīn ?",
      options: [
        { t: "Les prétentions des logiciens : que la définition par genre et différence soit la seule voie vers l'essence, et que la forme syllogistique soit indispensable à toute connaissance", juste: true, pourquoi: "Il ne refuse pas de raisonner correctement ; il conteste le monopole que la logique s'attribue et la valeur de la définition réelle." },
        { t: "Le principe qu'on doit raisonner correctement", pourquoi: "Il ne le nie pas : il propose lui-même d'autres analyses du raisonnement (par l'analogie et par l'inclusion)." },
        { t: "L'usage de la logique par les juristes de l'école ḥanafite uniquement", pourquoi: "Sa critique n'est pas liée à une école de droit." },
      ],
    },
    {
      id: "h22",
      niveau: 4,
      notions: ["legitimite", "ecole-tardive"],
      type: "vraifaux",
      affirmation: "Selon un argument souvent avancé en faveur de l'étude, l'interdit visait la logique mêlée à des doctrines philosophiques ; séparée d'elles, la logique tardive ne tombe plus sous l'interdit, puisque la cause de celui-ci a disparu.",
      juste: true,
      pourquoi: "C'est le raisonnement par la cause (ʿilla) : l'effet suit sa cause. Les critiques répliquent que la logique garde des prétentions épistémologiques discutables, ce qui montre que le débat n'est pas clos.",
    },
    {
      id: "h23",
      niveau: 4,
      notions: ["traduction"],
      type: "qcm",
      question: "Que peut-on affirmer avec prudence au sujet de la Bayt al-Ḥikma ?",
      options: [
        { t: "La tradition l'associe aux califes de Bagdad et au mouvement de traduction ; les historiens discutent son importance institutionnelle exacte", juste: true, pourquoi: "L'ampleur du mouvement de traduction est acquise ; le rôle précis de l'institution est discuté." },
        { t: "Tout l'Organon a été traduit en un an sur ordre d'al-Maʾmūn", pourquoi: "La traduction et la révision de l'Organon ont duré des générations, par plusieurs mains." },
        { t: "Les traducteurs travaillaient exclusivement de l'arabe vers le grec", pourquoi: "C'est l'inverse : du grec et du syriaque vers l'arabe." },
      ],
    },
    {
      id: "h24",
      niveau: 4,
      notions: ["ecole-tardive", "madrasa"],
      type: "vraifaux",
      affirmation: "Le titre Īsāghūjī indique que le manuel d'al-Abharī se limite, comme l'Isagoge de Porphyre, à l'étude des cinq universaux.",
      juste: false,
      pourquoi: "Al-Abharī emprunte le titre, mais son Īsāghūjī couvre toute la logique : universaux, définition, propositions, contradiction, conversion, syllogisme et arts. L'Isagoge de Porphyre ne traite que des cinq universaux.",
    },
    {
      id: "h27",
      niveau: 4,
      notions: ["legitimite"],
      type: "vraifaux",
      affirmation: "Dire que l'étude du manṭiq est un devoir collectif (farḍ kifāya) revient à dire que chaque croyant doit l'étudier.",
      juste: false,
      pourquoi: "Un devoir collectif est rempli dès qu'une partie suffisante de la communauté s'en acquitte ; il s'oppose au devoir individuel (farḍ ʿayn), qui pèse sur chacun. Ici, il s'agit de la part des savants chargée de défendre la foi par la preuve.",
    },
    {
      id: "h28",
      niveau: 4,
      notions: ["legitimite", "ecole-tardive"],
      type: "qcm",
      question: "Quel auteur écrivit, avant Ibn al-Ṣalāḥ, un traité pour montrer que la logique sert le juriste, le *Taqrīb li-ḥadd al-manṭiq* ?",
      options: [
        { t: "Ibn Ḥazm de Cordoue (m. 456/1064)", juste: true, pourquoi: "Il y défend l'usage des formes logiques pour le raisonnement juridique et théologique." },
        { t: "Ibn Taymiyya (m. 728/1328)", pourquoi: "Il vit plus tard et critique les prétentions des logiciens dans son *Radd*." },
        { t: "Al-Abharī (m. 663/1265)", pourquoi: "Il est l'auteur de l'*Īsāghūjī*, un manuel, non d'un plaidoyer pour la logique." },
      ],
    },
    {
      id: "n10",
      niveau: 4,
      notions: [
        "quatre-avis",
      ],
      type: "vraifaux",
      affirmation: "L'argument de l'obligation de l'étude suppose que ce qui sert de condition à un devoir est obligatoire dans la mesure du devoir.",
      juste: true,
      pourquoi: "La connaissance saine de Dieu dépend d'un raisonnement sain ; la condition d'un devoir est obligatoire à proportion du devoir : le logicien est tenu de veiller à la justesse du raisonnement.",
    },
    {
      id: "n13",
      niveau: 4,
      notions: [
        "conciliation",
      ],
      type: "qcm",
      question: "Quelle règle d'uṣūl al-fiqh soutient l'argument de la conciliation ?",
      options: [
        {
          t: "Le jugement légal tourne avec sa cause : il existe quand elle existe et disparaît quand elle disparaît.",
          juste: true,
          pourquoi: "Si la cause de l'interdit a disparu, l'interdit ne vise plus la logique tardive.",
        },
        {
          t: "La cause tourne avec le jugement, quel qu'il soit.",
          pourquoi: "C'est l'inverse : c'est le jugement qui suit sa cause.",
        },
        {
          t: "Un jugement ne disparaît jamais.",
          pourquoi: "La règle dit qu'il disparaît avec sa cause.",
        },
        {
          t: "Un interdit se renforce avec le temps.",
          pourquoi: "Aucune règle ne le dit.",
        },
      ],
    },
    {
      id: "n15",
      niveau: 4,
      notions: [
        "mirqat",
        "critique-interne",
      ],
      type: "vraifaux",
      affirmation: "Dans le Mirqāt, l'auteur reproche aux logiciens tardifs d'avoir étendu l'étude des formes, surtout des conditionnelles, et d'avoir délaissé la matière des syllogismes.",
      juste: true,
      pourquoi: "Il rappelle que les anciens, Ibn Sīnā en tête, décrivaient la matière des prémisses, ce qui profite le plus à celui qui cherche la science.",
    },
    {
      id: "n17",
      niveau: 4,
      notions: [
        "tahdhib",
      ],
      type: "vraifaux",
      affirmation: "Le Tahdhīb reprend l'essentiel du Mirqāt, y compris son long traitement des sophismes.",
      juste: false,
      pourquoi: "C'est l'inverse : il est environ six fois plus court que le Mirqāt, dont il reprend l'essentiel à l'exception du traitement des sophismes.",
    },
    {
      id: "n19",
      niveau: 4,
      notions: [
        "aristote-fondateur",
      ],
      type: "vraifaux",
      affirmation: "Le récit selon lequel Ibn Sīnā aurait repris la logique après la perte des livres d'al-Fārābī est un fait historiquement assuré.",
      juste: false,
      pourquoi: "Les manuels le rapportent comme un récit d'école ; sa valeur historique n'est pas assurée.",
    },
    {
      id: "n21",
      niveau: 4,
      notions: [
        "iji-jurjani",
      ],
      type: "qcm",
      question: "Quel auteur tardif est surtout connu pour ses Mawāqif de théologie et pour une méthode de discussion qui commence par délimiter le champ de la dispute ?",
      options: [
        {
          t: "ʿAḍud al-Dīn al-Ījī.",
          juste: true,
          pourquoi: "Sa méthode est un modèle de jadal.",
        },
        {
          t: "Al-Kindī.",
          pourquoi: "Il vit au IXᵉ siècle, bien avant.",
        },
        {
          t: "Ibn Rushd.",
          pourquoi: "Il commente Aristote en Andalousie.",
        },
        {
          t: "Al-Suyūṭī.",
          pourquoi: "Il est cité pour sa défense de l'interdit.",
        },
      ],
    },
    {
      id: "n23",
      niveau: 4,
      notions: [
        "sullam-vers",
      ],
      type: "vraifaux",
      affirmation: "L'incertitude sur l'authenticité des vers 99¹ à 99⁴ du Sullam change la logique de la réduction des figures.",
      juste: false,
      pourquoi: "Elle touche la lettre du poème, non la logique : les règles de ces vers ne valent d'ailleurs pas pour tous les modes.",
    },
    {
      id: "n24",
      niveau: 4,
      notions: [
        "critique-interne",
      ],
      type: "qcm",
      question: "Que reproche le Mirqāt aux logiciens postérieurs ?",
      options: [
        {
          t: "D'avoir poussé l'étude des formes à l'extrême et délaissé la matière des syllogismes.",
          juste: true,
          pourquoi: "Il invite l'étudiant à lire les anciens pour la matière.",
        },
        {
          t: "D'avoir abandonné toute étude des conditionnelles.",
          pourquoi: "Il leur reproche au contraire de les avoir trop développées.",
        },
        {
          t: "D'avoir interdit la logique.",
          pourquoi: "Il ne s'agit pas du débat de légitimité.",
        },
        {
          t: "D'avoir écrit en vers.",
          pourquoi: "Il ne le leur reproche pas.",
        },
      ],
    },
    {
      id: "n28",
      niveau: 4,
      notions: [
        "sullam-vers",
      ],
      type: "qcm",
      question: "Qui met en doute les quatre vers (99¹ à 99⁴) sur la réduction des figures que certaines éditions du Sullam ajoutent ?",
      options: [
        {
          t: "Al-Bājūrī, d'après l'absence de ces vers dans des manuscrits d'Alger et chez al-Bannānī.",
          juste: true,
          pourquoi: "Leur authenticité est douteuse, et leurs règles ne valent pas pour tous les modes.",
        },
        {
          t: "Al-Ghazālī.",
          pourquoi: "Il vit bien avant le Sullam, composé au XVIᵉ siècle.",
        },
        {
          t: "Ibn Sīnā.",
          pourquoi: "Il vit bien avant le Sullam.",
        },
        {
          t: "Personne : l'authenticité est établie.",
          pourquoi: "Elle est discutée.",
        },
      ],
    },
    {
      id: "h25",
      niveau: 5,
      notions: ["moderne"],
      type: "validite",
      l: "po",
      premisses: ["∀x(Hx → Ax)", "∀x(Ax → Mx)"],
      conclusion: "∀x(Hx → Mx)",
      consigne: "Le syllogisme « Tout homme est animal ; tout animal est mortel ; donc tout homme est mortel » est-il valide en logique des prédicats ?",
    },
    {
      id: "h26",
      niveau: 5,
      notions: ["moderne", "ecole-tardive"],
      type: "qcm",
      question: "Laquelle de ces affirmations sur la comparaison entre le manṭiq tardif et la logique moderne est exacte ?",
      options: [
        { t: "Le manṭiq traite en langue naturelle des propositions catégoriques et conditionnelles ; il n'a ni langage formel à symboles ni quantificateurs imbriqués, mais il discute aussi quelques raisonnements à relations", juste: true, pourquoi: "Il couvre un fragment de la logique des prédicats et de la logique propositionnelle, et des auteurs tardifs ont élargi la syllogistique à certains raisonnements relationnels." },
        { t: "Il est identique à la logique des prédicats du premier ordre", pourquoi: "Il lui manque les quantificateurs imbriqués, un langage formel et des calculs de preuve." },
        { t: "Il n'a rien de commun avec elle : c'est une logique d'un autre genre, où la contradiction est permise", pourquoi: "Au contraire, la contradiction y est exclue comme dans la logique classique : le manṭiq est une logique bivalente, comme la logique classique." },
      ],
    },
  ],
};
