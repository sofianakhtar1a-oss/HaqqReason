/*
 * Les leçons de tajwīd (lecture de Ḥafṣ ʿan ʿĀṣim, par la voie de la Shāṭibiyya, celle du muṣḥaf de Médine).
 * Chaque leçon : une idée, des blocs (explications, cartes, lettres, exemples tirés du Coran par le
 * moteur), puis un entraînement : des questions tirées de la banque d'exemples (« quelle règle ? »,
 * « combien de temps ? », « lourd ou léger ? », « lis puis vérifie ») et des questions écrites à la main.
 */
import type { IdRegle } from "./moteur";

export type CarteTajwid = { titre: string; ar?: string; texte: string; temps?: string; regle?: IdRegle };

export type BlocTajwid =
  | { sorte: "texte"; titre?: string; texte: string }
  | { sorte: "cartes"; titre?: string; texte?: string; cartes: CarteTajwid[] }
  | { sorte: "lettres"; titre?: string; lettres: string; texte: string; regle?: IdRegle }
  | { sorte: "exemples"; titre?: string; texte?: string; regle: IdRegle; nombre?: number }
  | { sorte: "temps"; titre?: string; texte: string }
  | { sorte: "verset"; titre?: string; ref: string; texte: string };

export type QuestionTajwid = { q: string; ar?: string; options: string[]; bonne: number; explication: string };

/** Les sortes d'exercices tirés de la banque. */
export type SorteExercice = "regle" | "temps" | "lourd" | "lunaire" | "lis";

export type LeconTajwid = {
  id: string;
  titre: string;
  ar: string;
  /** Une lettre ou un signe, en arabe, pour la pastille de la leçon. */
  signe: string;
  couleur: "ambre" | "emeraude" | "azur" | "pourpre" | "corail" | "ardoise";
  idee: string;
  blocs: BlocTajwid[];
  /** Les règles travaillées par l'entraînement (exemples de la banque). */
  regles: IdRegle[];
  sortes: SorteExercice[];
  questions: QuestionTajwid[];
};

export const LECONS_TAJWID: LeconTajwid[] = [
  /* ---------- 1. Le tajwīd et le temps ---------- */
  {
    id: "introduction",
    titre: "Le tajwīd, Ḥafṣ et le « temps »",
    ar: "التَّجْوِيدُ",
    signe: "تَ",
    couleur: "ambre",
    idee: "Le tajwīd, c'est rendre à chaque lettre son droit : son point de sortie, ses caractéristiques, et les règles que lui imposent ses voisines.",
    blocs: [
      {
        sorte: "texte",
        titre: "Ce que veut dire « tajwīd »",
        texte:
          "Tajwīd (تَجْوِيدٌ) vient de جَوَّدَ, « rendre excellent ». Réciter avec tajwīd, c'est prononcer chaque lettre depuis son point d'articulation, avec ses caractéristiques (lourde ou légère, soufflée ou sonore…), et appliquer les règles qui naissent de la rencontre des lettres : la fusion (idghām), le son nasal (ghunna), l'allongement (madd), le rebond (qalqala)… Le Prophète ﷺ récitait ainsi, et le Coran nous est parvenu récité de maître en élève.",
      },
      {
        sorte: "cartes",
        titre: "Deux sortes de fautes",
        cartes: [
          { titre: "La faute claire", ar: "اللَّحْنُ الْجَلِيُّ", texte: "Changer une lettre (ح pour ه, ق pour ك), une voyelle (أَنْعَمْتُ au lieu de أَنْعَمْتَ) ou oublier une lettre : le sens peut changer. Elle est interdite, que l'on sache ou non le tajwīd." },
          { titre: "La faute cachée", ar: "اللَّحْنُ الْخَفِيُّ", texte: "Négliger une règle du tajwīd sans changer le mot : écourter un allongement, oublier une ghunna, prononcer un rāʾ lourd comme léger. Les savants du Coran la font corriger avec soin." },
        ],
      },
      {
        sorte: "texte",
        titre: "La lecture de Ḥafṣ ʿan ʿĀṣim",
        texte:
          "Le Coran est récité selon plusieurs lectures authentiques (qirāʾāt), toutes transmises sans interruption depuis le Prophète ﷺ. La plus répandue aujourd'hui est celle de Ḥafṣ ibn Sulaymān (mort en 180 de l'hégire), d'après son maître ʿĀṣim, de Kūfa : c'est elle que portent la plupart des muṣḥafs imprimés. Ces leçons suivent Ḥafṣ par la voie de la Shāṭibiyya, celle du muṣḥaf de Médine. Les versets cités viennent du texte ʿuthmānī de Tanzil.",
      },
      {
        sorte: "temps",
        titre: "L'unité de durée : le « temps » (ḥaraka)",
        texte:
          "Le tajwīd mesure les sons en « temps » (حَرَكَةٌ, ḥaraka) : un temps est la durée d'une voyelle brève, le « a » de بَ. Une voyelle longue naturelle (بَا) dure 2 temps ; la ghunna d'un نّ ou d'un مّ dure 2 temps ; certains allongements durent 4 ou 5 temps, d'autres 6. On garde un rythme régulier, comme en repliant un doigt à chaque temps. Touche le bouton pour voir chaque durée se remplir.",
      },
      {
        sorte: "cartes",
        titre: "Les couleurs de ces leçons",
        texte: "Comme dans les muṣḥafs de tajwīd, chaque règle a sa couleur. Les couleurs ne sont qu'une aide : chaque passage est aussi expliqué en mots.",
        cartes: [
          { titre: "Ghunna, 2 temps", texte: "Le son du nez : nūn et mīm doublés, idghām avec ghunna, iqlāb, ikhfāʾ.", regle: "ghunna" },
          { titre: "Lettre qui ne se dit pas", texte: "Lettre fondue dans la suivante (lām solaire, idghām) ou écrite sans se prononcer.", regle: "lettre-muette" },
          { titre: "Allongement de 2 temps", texte: "La voyelle longue naturelle et ses sœurs.", regle: "madd-tabii" },
          { titre: "Allongement de 4 ou 5 temps", texte: "Une voyelle longue suivie d'une hamza.", regle: "madd-muttasil" },
          { titre: "Allongement de 6 temps", texte: "Une voyelle longue suivie d'un soukoun ou d'une lettre doublée.", regle: "madd-lazim-muthaqqal" },
          { titre: "2, 4 ou 6 temps", texte: "Les allongements qui naissent de l'arrêt.", regle: "madd-arid" },
          { titre: "Qalqala", texte: "Le rebond de ق ط ب ج د.", regle: "qalqala-sughra" },
          { titre: "Lourd", texte: "Rāʾ et lām d'Allah prononcés avec poids.", regle: "ra-lourd" },
          { titre: "Léger", texte: "Rāʾ et lām d'Allah prononcés légers.", regle: "ra-leger" },
          { titre: "Prononcé clairement", texte: "Iẓhār : le nūn ou le mīm se dit net, le lām lunaire se prononce.", regle: "izhar-halqi" },
        ],
      },
      {
        sorte: "texte",
        titre: "Comment apprendre",
        texte:
          "Le tajwīd se reçoit d'abord par l'oreille : écoute un récitant posé (par exemple al-Ḥuṣarī, récitation d'enseignement), lis lentement (tartīl), puis fais-toi écouter par quelqu'un qui récite bien. Ces leçons t'expliquent chaque règle et t'entraînent à la repérer dans le texte ; la voix du maître fait le reste.",
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Que veut dire le mot « tajwīd » ?", options: ["Rendre excellent, parfaire", "Chanter", "Traduire", "Lire vite"], bonne: 0, explication: "Tajwīd vient de جَوَّدَ, « rendre excellent » : donner à chaque lettre son droit." },
      { q: "Combien de temps dure une voyelle longue naturelle, comme le « ā » de قَالَ ?", options: ["1 temps", "2 temps", "4 temps", "6 temps"], bonne: 1, explication: "Le madd naturel (ṭabīʿī) dure 2 temps, deux fois une voyelle brève." },
      { q: "Qu'appelle-t-on un « temps » (ḥaraka) ?", options: ["La durée d'une voyelle brève", "Une seconde exactement", "La durée d'un souffle", "Une ligne du muṣḥaf"], bonne: 0, explication: "Le temps est la durée d'une voyelle brève ; on garde un rythme régulier, pas une seconde d'horloge." },
      { q: "Qu'est-ce que la « faute claire » (al-laḥn al-jalī) ?", options: ["Changer une lettre ou une voyelle", "Une ghunna un peu courte", "S'arrêter à la fin d'un verset", "Lire trop lentement"], bonne: 0, explication: "La faute claire touche le mot lui-même (une lettre, une voyelle) ; elle peut changer le sens et elle est interdite." },
      { q: "De qui Ḥafṣ a-t-il reçu sa lecture ?", options: ["De ʿĀṣim, à Kūfa", "D'al-Bukhārī", "De Nāfiʿ, à Médine", "D'ash-Shāṭibī"], bonne: 0, explication: "Ḥafṣ (mort en 180 H) transmet la lecture de son maître ʿĀṣim de Kūfa ; ash-Shāṭibī a mis ces règles en vers bien plus tard." },
      { q: "Combien de temps dure la ghunna d'un nūn doublé (نّ) ?", options: ["1 temps", "2 temps", "4 temps", "6 temps"], bonne: 1, explication: "La ghunna d'un nūn ou d'un mīm doublé se tient 2 temps." },
    ],
  },

  /* ---------- 2. L'istiʿādha et la basmala ---------- */
  {
    id: "istiadha",
    titre: "L'istiʿādha et la basmala",
    ar: "الِاسْتِعَاذَةُ وَالْبَسْمَلَةُ",
    signe: "بِ",
    couleur: "emeraude",
    idee: "Avant de réciter, on demande la protection d'Allah contre Satan ; au début de chaque sourate, sauf at-Tawba, on dit la basmala.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les deux formules",
        cartes: [
          { titre: "L'istiʿādha", ar: "أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", texte: "« Je cherche refuge auprès d'Allah contre Satan le lapidé. » On la dit avant de commencer à réciter, sur l'ordre du verset : « Quand tu lis le Coran, demande la protection d'Allah contre Satan le lapidé » (an-Naḥl, 98)." },
          { titre: "La basmala", ar: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", texte: "« Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux. » Pour Ḥafṣ, on la dit au début de chaque sourate, sauf at-Tawba (la sourate 9). Au milieu d'une sourate, on peut la dire ou non." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Commencer une sourate : quatre façons permises",
        texte: "Entre l'istiʿādha, la basmala et le début de la sourate, on peut s'arrêter ou enchaîner :",
        cartes: [
          { titre: "Tout séparer", texte: "Istiʿādha ⏸ basmala ⏸ début de la sourate." },
          { titre: "Relier les deux premières", texte: "Istiʿādha et basmala d'un souffle ⏸ début de la sourate." },
          { titre: "Relier les deux dernières", texte: "Istiʿādha ⏸ basmala et début de la sourate d'un souffle." },
          { titre: "Tout relier", texte: "Les trois d'un seul souffle." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Passer d'une sourate à la suivante",
        cartes: [
          { titre: "Permis : tout séparer", texte: "Fin de la sourate ⏸ basmala ⏸ début de la suivante." },
          { titre: "Permis : relier la basmala à la suite", texte: "Fin de la sourate ⏸ basmala et début de la suivante d'un souffle." },
          { titre: "Permis : tout relier", texte: "Fin de la sourate, basmala et début de la suivante d'un souffle." },
          { titre: "Interdit", texte: "Relier la fin de la sourate à la basmala, puis s'arrêter : on croirait que la basmala termine la sourate d'avant." },
        ],
      },
      {
        sorte: "texte",
        titre: "Entre al-Anfāl et at-Tawba",
        texte: "At-Tawba commence sans basmala. Entre la fin d'al-Anfāl (8) et le début d'at-Tawba (9), Ḥafṣ permet trois façons : s'arrêter (avec une respiration), faire une pause brève sans respirer (sakta), ou enchaîner directement.",
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Au début de quelle sourate ne dit-on pas la basmala ?", options: ["At-Tawba (9)", "Al-Fātiḥa (1)", "Al-Ikhlāṣ (112)", "Yā-Sīn (36)"], bonne: 0, explication: "At-Tawba est la seule sourate qui commence sans basmala." },
      { q: "Quelle façon de passer d'une sourate à la suivante est interdite ?", options: ["Relier la fin de la sourate à la basmala, puis s'arrêter", "Tout séparer", "Tout relier", "S'arrêter, puis relier la basmala au début de la suivante"], bonne: 0, explication: "S'arrêter juste après la basmala reliée à la fin de la sourate ferait croire que la basmala appartient à la sourate d'avant." },
      { q: "Quelle est la formule de l'istiʿādha ?", options: ["أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ", "سُبْحَانَ اللّٰهِ", "اللّٰهُ أَكْبَرُ"], bonne: 0, explication: "L'istiʿādha est la demande de protection : « Je cherche refuge auprès d'Allah contre Satan le lapidé »." },
      { q: "Combien de façons de commencer (istiʿādha, basmala, début de la sourate) sont permises ?", options: ["Quatre", "Une seule", "Deux", "Trois"], bonne: 0, explication: "Tout séparer, relier les deux premières, relier les deux dernières, ou tout relier : les quatre sont permises." },
      { q: "Entre al-Anfāl et at-Tawba, que peut-on faire ?", options: ["S'arrêter, faire une sakta, ou enchaîner", "Dire la basmala", "Seulement s'arrêter", "Seulement enchaîner"], bonne: 0, explication: "Pas de basmala avant at-Tawba ; Ḥafṣ permet l'arrêt, la pause brève (sakta) ou la liaison." },
    ],
  },

  /* ---------- 3. Les points de sortie ---------- */
  {
    id: "makharij",
    titre: "D'où sortent les lettres",
    ar: "مَخَارِجُ الْحُرُوفِ",
    signe: "خ",
    couleur: "azur",
    idee: "Chaque lettre sort d'un endroit précis : la cavité de la bouche, la gorge, la langue, les lèvres ou le nez. Bien placer la lettre, c'est déjà la moitié du tajwīd.",
    blocs: [
      { sorte: "texte", texte: "Les savants comptent cinq zones et, selon Ibn al-Jazarī, dix-sept points de sortie. La page « La bouche en coupe » de l'alphabet montre chaque lettre à sa place ; voici l'essentiel." },
      {
        sorte: "cartes",
        titre: "Les cinq zones",
        cartes: [
          { titre: "La cavité (al-jawf)", ar: "ا و ي", texte: "Les trois voyelles longues : l'alif après une fatha, le wāw sākin après une damma, le yāʾ sākin après une kasra (نُوحِيهَا). Le son se prolonge dans l'air de la bouche et de la gorge, jusqu'à la fin du souffle." },
          { titre: "La gorge (al-ḥalq)", ar: "ء ه · ع ح · غ خ", texte: "Trois étages : le fond de la gorge (ء, ه), le milieu (ع, ح), le haut, près de la bouche (غ, خ)." },
          { titre: "La langue (al-lisān)", ar: "ق ك ج ش ي ض ل ن ر ط د ت ظ ذ ث ص ز س", texte: "Dix-huit lettres : le fond de la langue (ق, puis ك un peu plus en avant), le milieu (ج ش ي), les bords contre les molaires (ض), la pointe (ل ن ر ; ط د ت ; ظ ذ ث ; ص ز س)." },
          { titre: "Les lèvres (ash-shafatān)", ar: "ف و ب م", texte: "ف : le bord des incisives du haut sur la lèvre du bas. و, ب, م : les deux lèvres (arrondies pour و, fermées pour ب et م)." },
          { titre: "Le nez (al-khayshūm)", ar: "نّ مّ", texte: "La ghunna : le son nasal du nūn et du mīm, qui résonne dans le nez." },
        ],
      },
      { sorte: "lettres", titre: "Les lettres de la gorge", lettres: "ء ه ع ح غ خ", texte: "Ce sont aussi les six lettres de l'iẓhār : devant elles, le nūn sākin se prononce clairement." },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "D'où sort la lettre ع ?", options: ["Du milieu de la gorge", "Du fond de la gorge", "De la pointe de la langue", "Des lèvres"], bonne: 0, explication: "ع et ح sortent du milieu de la gorge ; ء et ه du fond, غ et خ du haut." },
      { q: "Quelles lettres sortent des lèvres ?", options: ["ف و ب م", "ء ه ع ح", "ق ك ج ش", "ص ز س"], bonne: 0, explication: "ف (incisives et lèvre du bas), و, ب et م (les deux lèvres)." },
      { q: "D'où vient la ghunna ?", options: ["Du nez (al-khayshūm)", "Du fond de la gorge", "Des lèvres", "Du milieu de la langue"], bonne: 0, explication: "La ghunna résonne dans le nez : c'est le son du nūn et du mīm." },
      { q: "Quelles sont les lettres de la cavité (al-jawf) ?", options: ["Les trois voyelles longues", "Les lettres de la qalqala", "Les lettres solaires", "Les lettres lourdes"], bonne: 0, explication: "L'alif après fatha, le wāw sākin après damma et le yāʾ sākin après kasra : le son court dans l'air de la bouche." },
      { q: "D'où sort la lettre ض ?", options: ["D'un bord (ou des deux) de la langue contre les molaires", "De la pointe de la langue", "Des lèvres", "Du fond de la gorge"], bonne: 0, explication: "Le ḍād sort du bord de la langue, contre les molaires du haut : c'est la lettre qui donne son nom à l'arabe, « la langue du ḍād »." },
      { q: "Laquelle sort le plus au fond de la gorge ?", options: ["ء", "خ", "ع", "ق"], bonne: 0, explication: "La hamza (avec le hāʾ) sort du fond de la gorge ; خ du haut ; ق est déjà une lettre de la langue." },
    ],
  },

  /* ---------- 4. Les caractéristiques ---------- */
  {
    id: "sifat",
    titre: "Les caractéristiques des lettres",
    ar: "صِفَاتُ الْحُرُوفِ",
    signe: "صِ",
    couleur: "pourpre",
    idee: "Deux lettres du même endroit se distinguent par leurs caractéristiques : souffle ou non, son bloqué ou qui coule, langue haute ou basse…",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les caractéristiques qui vont par paires",
        cartes: [
          { titre: "Le souffle qui s'échappe (al-hams)", ar: "فَحَثَّهُ شَخْصٌ سَكَتْ", texte: "Dix lettres : ف ح ث ه ش خ ص س ك ت. Un léger souffle sort avec elles. Les autres ont al-jahr : le souffle est retenu." },
          { titre: "Le son bloqué (ash-shidda)", ar: "أَجِدْ قَطٍ بَكَتْ", texte: "Huit lettres : ء ج د ق ط ب ك ت. Le son s'arrête net. Entre les deux (at-tawassuṭ) : لِنْ عُمَرْ (ل ن ع م ر). Les autres coulent (ar-rakhāwa)." },
          { titre: "La langue qui s'élève (al-istiʿlāʾ)", ar: "خُصَّ ضَغْطٍ قِظْ", texte: "Sept lettres : خ ص ض غ ط ق ظ. Le fond de la langue monte vers le palais : elles sont toujours lourdes. Les autres (al-istifāl) laissent la langue basse." },
          { titre: "La langue qui se plaque (al-iṭbāq)", ar: "ص ض ط ظ", texte: "Quatre lettres : la langue se colle au palais comme un couvercle. Ce sont les plus lourdes. Les autres ont al-infitāḥ." },
          { titre: "Les lettres qui coulent (al-idhlāq)", ar: "فَرَّ مِنْ لُبٍّ", texte: "Six lettres faciles, du bout de la langue et des lèvres : ف ر م ن ل ب. Les autres ont al-iṣmāt." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les caractéristiques seules",
        cartes: [
          { titre: "Le sifflement (aṣ-ṣafīr)", ar: "ص ز س", texte: "Un sifflement aigu accompagne ces trois lettres." },
          { titre: "Le rebond (al-qalqala)", ar: "قُطْبُ جَدٍ", texte: "ق ط ب ج د : sans voyelle, elles rebondissent. Une leçon entière lui est consacrée." },
          { titre: "La douceur (al-līn)", ar: "خَوْفٌ · بَيْتٌ", texte: "Le wāw et le yāʾ sākin après une fatha : ils se disent sans effort." },
          { titre: "La déviation (al-inḥirāf)", ar: "ل ر", texte: "Le son dévie de son point : vers les bords de la langue pour ل, vers le dos de la langue pour ر." },
          { titre: "La répétition (at-takrīr)", ar: "ر", texte: "La langue est prête à vibrer pour le rāʾ : on le sait pour éviter de le rouler." },
          { titre: "La diffusion (at-tafashshī)", ar: "ش", texte: "Le souffle se répand dans la bouche avec le shīn." },
          { titre: "L'allongement (al-istiṭāla)", ar: "ض", texte: "Le son du ḍād glisse le long du bord de la langue." },
        ],
      },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Quelles sont les sept lettres toujours lourdes ?", options: ["خُصَّ ضَغْطٍ قِظْ", "قُطْبُ جَدٍ", "فَحَثَّهُ شَخْصٌ سَكَتْ", "لِنْ عُمَرْ"], bonne: 0, explication: "Les lettres de l'istiʿlāʾ (خ ص ض غ ط ق ظ) élèvent la langue : elles sont toujours prononcées avec poids." },
      { q: "Quelles lettres ont la qalqala ?", options: ["قُطْبُ جَدٍ", "ص ز س", "ل ر", "ف ر م ن ل ب"], bonne: 0, explication: "ق ط ب ج د rebondissent quand elles n'ont pas de voyelle." },
      { q: "Quelles lettres sifflent (aṣ-ṣafīr) ?", options: ["ص ز س", "ش ض", "ق ك", "ف و ب م"], bonne: 0, explication: "Le ṣād, le zāy et le sīn s'accompagnent d'un sifflement." },
      { q: "Pour quelle lettre sait-on qu'il ne faut pas la faire vibrer longtemps ?", options: ["ر", "ل", "ن", "ق"], bonne: 0, explication: "Le rāʾ a la caractéristique de la répétition (takrīr) : on la connaît pour l'éviter." },
      { q: "Quelles sont les quatre lettres où la langue se plaque au palais (al-iṭbāq) ?", options: ["ص ض ط ظ", "خ غ ق ك", "ء ه ع ح", "ل ن ر م"], bonne: 0, explication: "Ce sont les plus lourdes de toutes : ṣād, ḍād, ṭāʾ, ẓāʾ." },
      { q: "Le souffle s'échappe avec quelle lettre ?", options: ["ه", "ب", "د", "ق"], bonne: 0, explication: "Le hāʾ fait partie des dix lettres soufflées (فَحَثَّهُ شَخْصٌ سَكَتْ)." },
    ],
  },

  /* ---------- 5. Lourd et léger ---------- */
  {
    id: "tafkhim",
    titre: "Lettres lourdes, lettres légères",
    ar: "التَّفْخِيمُ وَالتَّرْقِيقُ",
    signe: "ق",
    couleur: "ardoise",
    idee: "Sept lettres sont toujours lourdes, la plupart toujours légères, et trois changent selon leur entourage : le rāʾ, le lām d'Allah et l'alif.",
    blocs: [
      { sorte: "lettres", titre: "Toujours lourdes", lettres: "خ ص ض غ ط ق ظ", texte: "خُصَّ ضَغْطٍ قِظْ : le fond de la langue monte, la bouche s'emplit du son. Le poids est le plus fort avec une fatha suivie d'un alif (قَالَ), puis avec une fatha (قَ), une damma (قُ), un soukoun (قْ), et le plus faible avec une kasra (قِ) — mais la lettre reste lourde." },
      {
        sorte: "cartes",
        titre: "Lourdes ou légères selon l'entourage",
        cartes: [
          { titre: "Le rāʾ", ar: "ر", texte: "Lourd ou léger selon sa voyelle et celle qui le précède : la leçon suivante." },
          { titre: "Le lām du nom d'Allah", ar: "اللّٰه", texte: "Lourd après une fatha ou une damma, léger après une kasra." },
          { titre: "L'alif", ar: "قَالَ · كَانَ", texte: "Il suit la lettre d'avant : lourd après une lettre lourde (قَالَ, طَالَ), léger après une lettre légère (كَانَ, بَابٌ)." },
          { titre: "La ghunna de l'ikhfāʾ", ar: "مِن قَبْلِ · مِن بَعْدِ", texte: "Elle prend la couleur de la lettre qui suit : lourde devant ق ص ض ط ظ, légère devant les autres." },
        ],
      },
      { sorte: "texte", titre: "Toutes les autres lettres sont légères", texte: "Attention à ne pas alourdir une lettre légère sous l'influence d'une lettre lourde voisine : le alif de كَانَ, le lām de لَا, la hamza, le tāʾ de تَابَ restent légers." },
    ],
    regles: [],
    sortes: [],
    questions: [
      { q: "Laquelle de ces lettres est toujours lourde ?", options: ["ط", "ت", "د", "ك"], bonne: 0, explication: "Le ṭāʾ fait partie de خُصَّ ضَغْطٍ قِظْ ; le tāʾ, le dāl et le kāf sont légers." },
      { q: "L'alif de قَالَ est-il lourd ou léger ?", ar: "قَالَ", options: ["Lourd, comme le qāf qui le précède", "Léger, comme tout alif", "Lourd seulement à l'arrêt", "Ni l'un ni l'autre"], bonne: 0, explication: "L'alif suit la lettre d'avant : après le qāf lourd, il est lourd." },
      { q: "L'alif de كَانَ est-il lourd ou léger ?", ar: "كَانَ", options: ["Léger, comme le kāf", "Lourd", "Lourd devant le nūn", "Il ne se prononce pas"], bonne: 0, explication: "Le kāf est léger, donc l'alif qui le suit aussi." },
      { q: "Quand une lettre lourde est-elle au plus haut degré de poids ?", options: ["Avec une fatha suivie d'un alif (قَا)", "Avec une kasra (قِ)", "Avec un soukoun (قْ)", "Avec une damma (قُ)"], bonne: 0, explication: "Les degrés vont de la fatha suivie d'un alif (le plus fort) à la kasra (le plus faible)." },
      { q: "La ghunna de « مِن قَبْلِ » est-elle lourde ou légère ?", ar: "مِن قَبْلِ", options: ["Lourde, car elle prépare le qāf", "Légère, comme toujours", "Il n'y a pas de ghunna", "Lourde seulement à l'arrêt"], bonne: 0, explication: "La ghunna de l'ikhfāʾ prend la couleur de la lettre suivante : devant ق, elle est lourde." },
    ],
  },

  /* ---------- 6. Le rāʾ ---------- */
  {
    id: "ra",
    titre: "Le rāʾ, lourd ou léger",
    ar: "أَحْكَامُ الرَّاءِ",
    signe: "ر",
    couleur: "ardoise",
    idee: "Le rāʾ est lourd avec une fatha ou une damma, léger avec une kasra. Sans voyelle, c'est la lettre d'avant qui décide.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Le rāʾ est lourd…",
        cartes: [
          { titre: "avec une fatha ou une damma", ar: "رَبِّ · رُسُلٌ · رِزْقًا", texte: "رَ et رُ (et leurs tanwīns) sont lourds ; le rāʾ de رِزْقًا, avec une kasra, est léger." },
          { titre: "sākin après une fatha ou une damma", ar: "يَرْجِعُونَ · ٱلْقُرْءَانُ", texte: "La voyelle d'avant décide : fatha ou damma, il est lourd." },
          { titre: "sākin après une kasra qui n'est pas d'origine", ar: "ٱرْجِعُوٓا۟", texte: "La kasra de l'alif de liaison ne compte pas : il est lourd." },
          { titre: "sākin après une kasra, suivi d'une lettre lourde", ar: "قِرْطَاسٍ · فِرْقَةٍ · مِرْصَادًا", texte: "La lettre lourde qui suit dans le même mot, sans kasra, le garde lourd. Dans فِرْقٍ (ash-Shuʿarāʾ, 63), la lettre lourde porte une kasra : les deux lectures, lourde et légère, sont permises." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Le rāʾ est léger…",
        cartes: [
          { titre: "avec une kasra", ar: "رِجَالٌ · ٱلْغَارِمِينَ", texte: "Quelle que soit la lettre d'avant." },
          { titre: "sākin après une kasra d'origine, dans le même mot", ar: "فِرْعَوْنَ · مِرْيَةٍ", texte: "Et aucune lettre lourde ne le suit." },
          { titre: "à l'arrêt, après un yāʾ sākin", ar: "خَيْرٌ · بَصِيرٌ · قَدِيرٌ", texte: "« khayr », « baṣīr », « qadīr » : le yāʾ allège le rāʾ." },
          { titre: "le rāʾ de l'imāla", ar: "مَجْر۪ىٰهَا", texte: "Hūd, 41 : seul mot avec imāla chez Ḥafṣ, « majrēhā »." },
        ],
      },
      {
        sorte: "texte",
        titre: "À l'arrêt",
        texte: "Quand on s'arrête sur un rāʾ, il devient sākin : on regarde la lettre d'avant, et si elle est sākina (autre qu'un yāʾ), celle d'avant encore. ٱلْقَدْرِ se dit « al-qadr », lourd (fatha sur le qāf) ; ٱلذِّكْرِ « adh-dhikr », léger (kasra sur le dhāl). Pour مِصْرَ et ٱلْقِطْرِ, les deux sont permis : on préfère lourd pour مِصْرَ et léger pour ٱلْقِطْرِ, comme quand on enchaîne.",
      },
      { sorte: "exemples", titre: "Rāʾ lourds", regle: "ra-lourd", nombre: 6 },
      { sorte: "exemples", titre: "Rāʾ légers", regle: "ra-leger", nombre: 6 },
    ],
    regles: ["ra-lourd", "ra-leger"],
    sortes: ["lourd", "lis"],
    questions: [
      { q: "Pourquoi le rāʾ de ٱرْجِعُوٓا۟ est-il lourd ?", ar: "ٱرْجِعُوٓا۟", options: ["La kasra de l'alif de liaison ne compte pas", "Il a une fatha", "Il est suivi d'une lettre lourde", "Il est doublé"], bonne: 0, explication: "Avant lui, seule la kasra de l'alif de liaison (qui n'est pas d'origine) : le rāʾ sākin reste lourd." },
      { q: "À l'arrêt, comment se dit le rāʾ de بَصِيرٌ ?", ar: "بَصِيرٌ", options: ["Léger, à cause du yāʾ sākin avant lui", "Lourd, car il a une damma", "Lourd, car le ṣād est lourd", "On ne le prononce pas"], bonne: 0, explication: "À l'arrêt le rāʾ devient sākin ; précédé d'un yāʾ sākin, il est léger." },
      { q: "Le rāʾ de قِرْطَاسٍ est…", ar: "قِرْطَاسٍ", options: ["lourd : une lettre lourde (ṭāʾ) le suit dans le mot", "léger : il suit une kasra", "lourd : il a une fatha", "muet"], bonne: 0, explication: "Sākin après une kasra, mais suivi du ṭāʾ lourd dans le même mot : il reste lourd." },
    ],
  },

  /* ---------- 7. Le lām d'Allah ---------- */
  {
    id: "allah",
    titre: "Le lām du nom d'Allah",
    ar: "لَامُ لَفْظِ الْجَلَالَةِ",
    signe: "ﷲ",
    couleur: "ardoise",
    idee: "Le lām du nom d'Allah est lourd après une fatha ou une damma (et quand on commence par lui), léger après une kasra.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "Lourd", ar: "قَالَ ٱللَّهُ · رُسُلُ ٱللَّهِ · ٱللَّهُ", texte: "Après une fatha, une damma, ou au début de la récitation : la bouche s'emplit, comme pour un lām lourd." },
          { titre: "Léger", ar: "بِسْمِ ٱللَّهِ · لِلَّهِ · قُلِ ٱللَّهُمَّ", texte: "Après une kasra, même ajoutée (قُلِ prend une kasra pour rejoindre l'alif de liaison) : le lām reste léger." },
          { titre: "Après un tanwīn", ar: "أَحَدٌ ٱللَّهُ", texte: "En enchaînant, le tanwīn prend une kasra (« aḥaduni llāhu ») : le lām est léger." },
        ],
      },
      { sorte: "exemples", titre: "Lām lourd", regle: "allah-lourd", nombre: 5 },
      { sorte: "exemples", titre: "Lām léger", regle: "allah-leger", nombre: 5 },
    ],
    regles: ["allah-lourd", "allah-leger"],
    sortes: ["lourd", "lis"],
    questions: [
      { q: "Dans بِسْمِ ٱللَّهِ, le lām d'Allah est…", ar: "بِسْمِ ٱللَّهِ", options: ["léger : il suit la kasra du mīm", "lourd : c'est le nom d'Allah", "lourd : il est doublé", "muet"], bonne: 0, explication: "Le mīm de بِسْمِ porte une kasra : le lām d'Allah qui suit est léger." },
      { q: "Quand on commence par ٱللَّهُ, le lām est…", ar: "ٱللَّهُ", options: ["lourd : on commence avec la fatha de l'alif", "léger", "muet", "lourd ou léger au choix"], bonne: 0, explication: "On commence l'alif de liaison avec une fatha : le lām est lourd." },
    ],
  },

  /* ---------- 8. Lunaires et solaires ---------- */
  {
    id: "article",
    titre: "Lettres lunaires et solaires",
    ar: "اللَّامُ الْقَمَرِيَّةُ وَالشَّمْسِيَّةُ",
    signe: "ٱلْ",
    couleur: "ambre",
    idee: "Le lām de l'article se prononce devant les quatorze lettres lunaires, et se fond dans les quatorze lettres solaires, qui se doublent.",
    blocs: [
      { sorte: "lettres", titre: "Les lettres lunaires : le lām se prononce", lettres: "ا ب غ ح ج ك و خ ف ع ق ي م ه", texte: "Elles forment la phrase ٱبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ. Le lām porte un soukoun : ٱلْقَمَرُ « al-qamaru », ٱلْكِتَابُ « al-kitābu ».", regle: "lam-qamariyya" },
      { sorte: "lettres", titre: "Les lettres solaires : le lām se fond", lettres: "ط ث ص ر ت ض ذ ن د س ظ ز ش ل", texte: "Ce sont les premières lettres des mots de ce vers : طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ. Le lām n'a pas de signe et la lettre suivante porte la chadda : ٱلشَّمْسُ « ash-shamsu ».", regle: "lam-shamsiyya" },
      { sorte: "exemples", titre: "Lām lunaire", regle: "lam-qamariyya", nombre: 5 },
      { sorte: "exemples", titre: "Lām solaire", regle: "lam-shamsiyya", nombre: 5 },
      {
        sorte: "cartes",
        titre: "Les autres lām sākin",
        cartes: [
          { titre: "Le lām d'un verbe", ar: "قُلْنَا · ٱلْتَقَى · أَنزَلْنَا", texte: "Il se prononce toujours, sauf devant ل ou ر où il se fond : قُل لَّكُمْ, قُل رَّبِّ." },
          { titre: "Le lām de هَلْ et بَلْ", ar: "هَلْ أَتَىٰ · بَلْ هُوَ", texte: "Il se prononce, sauf devant ل ou ر : بَل لَّا, بَل رَّفَعَهُ. Exception : بَلْ ۜ رَانَ (al-Muṭaffifīn, 14), où une pause brève empêche la fusion." },
        ],
      },
    ],
    regles: ["lam-qamariyya", "lam-shamsiyya"],
    sortes: ["lunaire", "lis"],
    questions: [
      { q: "Devant quelle lettre le lām de l'article se prononce-t-il ?", options: ["ق (ٱلْقَمَرُ)", "ش (ٱلشَّمْسُ)", "ن (ٱلنَّاسُ)", "ر (ٱلرَّحْمَٰنُ)"], bonne: 0, explication: "ق est une lettre lunaire : « al-qamaru ». Les trois autres sont solaires." },
      { q: "Comment se dit ٱلنَّاسُ en commençant ?", ar: "ٱلنَّاسُ", options: ["an-nāsu", "al-nāsu", "anāsu", "al-l-nāsu"], bonne: 0, explication: "ن est solaire : le lām se fond et le nūn se double, « an-nāsu »." },
      { q: "Le lām de قُل لَّكُمْ…", ar: "قُل لَّكُمْ", options: ["se fond dans le lām suivant", "se prononce clairement", "devient un nūn", "s'allonge"], bonne: 0, explication: "Le lām d'un verbe se fond dans un ل ou un ر qui le suit : « qul-lakum »." },
    ],
  },

  /* ---------- 9. Le nūn sākin et le tanwīn ---------- */
  {
    id: "nun",
    titre: "Le nūn sākin et le tanwīn",
    ar: "أَحْكَامُ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ",
    signe: "نْ",
    couleur: "emeraude",
    idee: "Un nūn sans voyelle, écrit (مِنْ) ou caché dans le tanwīn (بًا, بٌ, بٍ), se prononce de quatre façons selon la lettre qui le suit.",
    blocs: [
      { sorte: "texte", texte: "Le tanwīn est un nūn sākin qu'on entend sans l'écrire : كِتَابٌ se dit « kitābun ». Les quatre règles valent donc pour les deux. Dans le muṣḥaf, le signe du nūn indique déjà la règle : soukoun pour l'iẓhār, aucun signe pour l'ikhfāʾ et l'idghām (la lettre suivante porte la chadda quand la fusion est complète), petit mīm pour l'iqlāb (مِنۢ بَعْدِ)." },
      { sorte: "lettres", titre: "1. L'iẓhār (ḥalqī) : le nūn se prononce clairement", lettres: "ء ه ع ح غ خ", texte: "Devant les six lettres de la gorge (أَخِي هَاكَ عِلْمًا حَازَهُ غَيْرُ خَاسِرِ), on dit le nūn net, sans prolonger le son du nez : مَنْ ءَامَنَ, عَذَابٌ أَلِيمٌ.", regle: "izhar-halqi" },
      { sorte: "exemples", regle: "izhar-halqi", nombre: 4 },
      { sorte: "lettres", titre: "2. L'idghām : le nūn se fond dans la lettre suivante", lettres: "ي ر م ل و ن", texte: "Les six lettres de يَرْمَلُونَ, au début du mot suivant. Avec ghunna (2 temps) devant ي ن م و (يَنْمُو) : مَن يَقُولُ « may-yaqūlu », مِن نِّعْمَةٍ. Sans ghunna devant ل et ر : مِن رَّبِّهِمْ « mir-rabbihim », هُدًى لِّلْمُتَّقِينَ « hudal-lil-muttaqīn ».", regle: "idgham-ghunna" },
      { sorte: "exemples", titre: "Idghām avec ghunna", regle: "idgham-ghunna", nombre: 4 },
      { sorte: "exemples", titre: "Idghām sans ghunna", regle: "idgham-sans-ghunna", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Quand l'idghām ne se fait pas",
        cartes: [
          { titre: "Dans un même mot : iẓhār muṭlaq", ar: "ٱلدُّنْيَا · بُنْيَٰنٌ · صِنْوَانٌ · قِنْوَانٌ", texte: "Le nūn et le yāʾ ou le wāw sont dans le même mot : on prononce le nūn clairement, pour ne pas confondre avec un mot doublé.", regle: "izhar-mutlaq" },
          { titre: "Les lettres isolées", ar: "يسٓ وَٱلْقُرْءَانِ · نٓ وَٱلْقَلَمِ", texte: "Ḥafṣ prononce clairement le nūn de « sīn » et de « nūn » devant le wāw." },
          { titre: "La pause brève", ar: "مَنْ ۜ رَاقٍ", texte: "Al-Qiyāma, 27 : la sakta sépare le nūn du rāʾ, qui se prononce donc clairement." },
        ],
      },
      { sorte: "lettres", titre: "3. L'iqlāb : le nūn devient mīm", lettres: "ب", texte: "Devant ب, le nūn se change en un mīm caché, lèvres à peine jointes, avec une ghunna de 2 temps : مِنۢ بَعْدِ « mim-baʿdi », سَمِيعٌۢ بَصِيرٌ « samīʿum-baṣīr ».", regle: "iqlab" },
      { sorte: "exemples", regle: "iqlab", nombre: 4 },
      { sorte: "lettres", titre: "4. L'ikhfāʾ : le nūn se cache", lettres: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك", texte: "Devant les quinze autres lettres (premières lettres de صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا), la langue ne touche pas le palais : le nūn reste dans le nez, une ghunna de 2 temps qui se prépare déjà vers la lettre suivante (lourde devant ق ص ض ط ظ).", regle: "ikhfa" },
      { sorte: "exemples", regle: "ikhfa", nombre: 4 },
      { sorte: "texte", titre: "Le tanwīn devant un alif de liaison", texte: "Quand le mot suivant commence par un alif de liaison, deux soukouns se rencontreraient : le nūn du tanwīn prend une kasra. نُوحٌ ٱبْنَهُۥ se dit « nūḥuni bnahū », خَيْرًا ٱلْوَصِيَّةُ « khayrani l-waṣiyyatu »." },
      { sorte: "exemples", regle: "tanwin-liaison", nombre: 3 },
    ],
    regles: ["izhar-halqi", "idgham-ghunna", "idgham-sans-ghunna", "iqlab", "ikhfa", "izhar-mutlaq", "tanwin-liaison"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Combien de lettres provoquent l'ikhfāʾ ?", options: ["15", "6", "4", "1"], bonne: 0, explication: "Les 28 lettres moins les 6 de la gorge, les 6 de يَرْمَلُونَ et le ب : il en reste 15." },
      { q: "Pourquoi n'y a-t-il pas d'idghām dans ٱلدُّنْيَا ?", ar: "ٱلدُّنْيَا", options: ["Le nūn et le yāʾ sont dans le même mot", "Le yāʾ n'est pas une lettre d'idghām", "Il y a une sakta", "C'est une lettre lunaire"], bonne: 0, explication: "L'idghām ne se fait qu'entre deux mots ; dans un même mot, c'est l'iẓhār muṭlaq." },
    ],
  },

  /* ---------- 10. Le mīm sākin ---------- */
  {
    id: "mim",
    titre: "Le mīm sākin",
    ar: "أَحْكَامُ الْمِيمِ السَّاكِنَةِ",
    signe: "مْ",
    couleur: "emeraude",
    idee: "Le mīm sans voyelle se cache devant ب, se fond dans un autre م, et se prononce clairement devant toutes les autres lettres.",
    blocs: [
      { sorte: "lettres", titre: "1. L'ikhfāʾ shafawī, devant ب", lettres: "ب", texte: "Les lèvres se touchent à peine, la ghunna dure 2 temps : هُم بِمُؤْمِنِينَ, تَرْمِيهِم بِحِجَارَةٍ.", regle: "ikhfa-shafawi" },
      { sorte: "exemples", regle: "ikhfa-shafawi", nombre: 4 },
      { sorte: "lettres", titre: "2. L'idghām shafawī, devant م", lettres: "م", texte: "Les deux mīm se fondent en un mīm doublé, avec une ghunna de 2 temps : لَهُم مَّا, قُلُوبِهِم مَّرَضٌ.", regle: "idgham-shafawi" },
      { sorte: "exemples", regle: "idgham-shafawi", nombre: 4 },
      { sorte: "texte", titre: "3. L'iẓhār shafawī, devant les autres lettres", texte: "Les 26 autres lettres : on ferme les lèvres sur le mīm, sans prolonger la ghunna : عَلَيْهِمْ غَيْرِ, أَنْعَمْتَ. Attention devant و et ف, si proches des lèvres qu'on serait tenté de cacher le mīm : عَلَيْهِمْ وَلَا, هُمْ فِيهَا." },
      { sorte: "exemples", regle: "izhar-shafawi", nombre: 4 },
    ],
    regles: ["ikhfa-shafawi", "idgham-shafawi", "izhar-shafawi"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Devant quelles lettres faut-il veiller particulièrement à l'iẓhār du mīm ?", options: ["و et ف", "ب et م", "ء et ه", "ق et ك"], bonne: 0, explication: "Le wāw et le fāʾ sortent des lèvres, comme le mīm : le risque de le cacher y est le plus grand." },
    ],
  },

  /* ---------- 11. La ghunna ---------- */
  {
    id: "ghunna",
    titre: "La ghunna et ses degrés",
    ar: "الْغُنَّةُ",
    signe: "نّ",
    couleur: "emeraude",
    idee: "Le nūn et le mīm doublés se tiennent toujours 2 temps dans le nez ; la ghunna est la plus pleine là, puis dans l'idghām, puis dans l'ikhfāʾ.",
    blocs: [
      { sorte: "lettres", titre: "Le nūn et le mīm doublés", lettres: "نّ مّ", texte: "إِنَّ, ثُمَّ, ٱلنَّاسِ, أَمَّا : on tient le son du nez 2 temps, la bouche immobile, avant de passer à la voyelle.", regle: "ghunna" },
      { sorte: "exemples", regle: "ghunna", nombre: 5 },
      {
        sorte: "cartes",
        titre: "Les cinq degrés de la ghunna",
        cartes: [
          { titre: "1. Le nūn ou le mīm doublé", texte: "La ghunna la plus pleine (نّ, مّ), 2 temps." },
          { titre: "2. L'idghām avec ghunna", texte: "مَن يَقُولُ, مِن مَّالٍ, لَهُم مَّا : 2 temps." },
          { titre: "3. L'ikhfāʾ et l'iqlāb", texte: "مِن تَحْتِهَا, مِنۢ بَعْدِ, هُم بِمُؤْمِنِينَ : 2 temps." },
          { titre: "4. Le nūn ou le mīm sākin prononcé clairement", texte: "أَنْعَمْتَ : la ghunna existe, mais on ne la prolonge pas." },
          { titre: "5. Le nūn ou le mīm avec voyelle", texte: "نَ, مُ : un minimum de ghunna, naturel." },
        ],
      },
    ],
    regles: ["ghunna", "idgham-ghunna", "ikhfa", "iqlab", "ikhfa-shafawi", "idgham-shafawi"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Combien de temps dure la ghunna de إِنَّ ?", ar: "إِنَّ", options: ["2 temps", "1 temps", "4 temps", "6 temps"], bonne: 0, explication: "Le nūn doublé porte une ghunna complète de 2 temps." },
      { q: "Où la ghunna est-elle la plus pleine ?", options: ["Sur le nūn ou le mīm doublé", "Dans l'ikhfāʾ", "Sur un nūn avec voyelle", "Dans l'iẓhār"], bonne: 0, explication: "Le nūn et le mīm doublés ont la ghunna la plus complète ; puis l'idghām, puis l'ikhfāʾ." },
    ],
  },

  /* ---------- 12. Les idghām entre lettres ---------- */
  {
    id: "idgham",
    titre: "Quand deux lettres se fondent",
    ar: "الْإِدْغَامُ",
    signe: "دّ",
    couleur: "ardoise",
    idee: "Une lettre sans voyelle se fond dans la suivante quand elles sont identiques, sœurs (même point de sortie) ou voisines.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "Deux lettres identiques (mithlayn)", ar: "ٱضْرِب بِّعَصَاكَ · قُل لَّكُمْ · رَبِحَت تِّجَٰرَتُهُمْ", texte: "La première, sans voyelle, entre toujours dans la seconde, qui se double. Sauf si la première est une voyelle longue : قَالُوا۟ وَهُمْ.", regle: "idgham-mithlayn" },
          { titre: "Deux lettres sœurs (mutajānisayn)", ar: "قَد تَّبَيَّنَ · قَالَت طَّآئِفَةٌ · إِذ ظَّلَمُوٓا۟ · يَلْهَث ذَّٰلِكَ · ٱرْكَب مَّعَنَا", texte: "Même point de sortie, caractéristiques différentes : د/ت, ت/ط, ت/د, ذ/ظ, ث/ذ, ب/م. Dans بَسَطتَ, أَحَطتُ, فَرَّطتُمْ, la fusion est incomplète : le ṭāʾ garde son poids.", regle: "idgham-mutajanisayn" },
          { titre: "Deux lettres voisines (mutaqāribayn)", ar: "قُل رَّبِّ · بَل رَّفَعَهُ · أَلَمْ نَخْلُقكُّم", texte: "ل dans ر ; ق dans ك (al-Mursalāt, 20 : la fusion complète est préférée).", regle: "idgham-mutaqaribayn" },
        ],
      },
      { sorte: "exemples", regle: "idgham-mithlayn", nombre: 3 },
      { sorte: "exemples", regle: "idgham-mutajanisayn", nombre: 4 },
      { sorte: "exemples", regle: "idgham-mutaqaribayn", nombre: 3 },
    ],
    regles: ["idgham-mithlayn", "idgham-mutajanisayn", "idgham-mutaqaribayn"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Dans بَسَطتَ, la fusion du ṭāʾ dans le tāʾ est…", ar: "بَسَطتَ", options: ["incomplète : le ṭāʾ garde son poids", "complète", "absente", "avec ghunna"], bonne: 0, explication: "Le ṭāʾ entre dans le tāʾ mais garde sa lourdeur (iṭbāq) : idghām incomplet." },
    ],
  },

  /* ---------- 13. La qalqala ---------- */
  {
    id: "qalqala",
    titre: "La qalqala, le rebond",
    ar: "الْقَلْقَلَةُ",
    signe: "دْ",
    couleur: "azur",
    idee: "Les cinq lettres قُطْبُ جَدٍ rebondissent quand elles n'ont pas de voyelle : un peu au milieu du mot, plus fort à l'arrêt.",
    blocs: [
      { sorte: "lettres", titre: "Les cinq lettres", lettres: "ق ط ب ج د", texte: "قُطْبُ جَدٍ : ces lettres bloquent le son et le souffle ; sans voyelle, elles ont besoin d'un petit rebond pour s'entendre. Le rebond n'est pas une voyelle : on ne dit pas « aḥada » pour أَحَدْ.", regle: "qalqala-sughra" },
      {
        sorte: "cartes",
        cartes: [
          { titre: "Petite (ṣughrā)", ar: "يَقْطَعُونَ · أَبْصَٰرُ", texte: "La lettre sākina au milieu du mot ou du verset : un léger rebond.", regle: "qalqala-sughra" },
          { titre: "Grande (kubrā)", ar: "ٱلْفَلَقِ · أَحَدٌ", texte: "On s'arrête sur la lettre, à la fin d'un mot (le plus souvent en fin de verset) : le rebond est plus net.", regle: "qalqala-kubra" },
          { titre: "La plus grande", ar: "وَتَبَّ · ٱلْحَقُّ", texte: "On s'arrête sur une lettre de qalqala doublée : rebond le plus fort." },
        ],
      },
      { sorte: "exemples", regle: "qalqala-sughra", nombre: 5 },
      { sorte: "exemples", regle: "qalqala-kubra", nombre: 5 },
    ],
    regles: ["qalqala-sughra", "qalqala-kubra"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Quelles sont les lettres de la qalqala ?", options: ["ق ط ب ج د", "خ ص ض غ", "ي ر م ل و ن", "ء ه ع ح"], bonne: 0, explication: "قُطْبُ جَدٍ : qāf, ṭāʾ, bāʾ, jīm, dāl." },
      { q: "À l'arrêt sur أَحَدٌ, que fait-on ?", ar: "أَحَدٌ", options: ["On dit « aḥad » avec un rebond net sur le dāl", "On dit « aḥadun »", "On dit « aḥada »", "On ne prononce pas le dāl"], bonne: 0, explication: "À l'arrêt, le dāl devient sākin et rebondit fort : qalqala kubrā." },
    ],
  },

  /* ---------- 14. Les allongements de base ---------- */
  {
    id: "madd-bases",
    titre: "Les allongements : 2 temps",
    ar: "الْمَدُّ الطَّبِيعِيُّ",
    signe: "ا",
    couleur: "corail",
    idee: "Une voyelle longue sans hamza ni soukoun après elle dure 2 temps. Plusieurs cas proches ont la même durée.",
    blocs: [
      { sorte: "lettres", titre: "Les trois lettres de prolongation", lettres: "ا و ي", texte: "L'alif après une fatha (قَالَ), le wāw sākin après une damma (يَقُولُ), le yāʾ sākin après une kasra (قِيلَ) — réunis dans نُوحِيهَا. Le petit alif de ٱلرَّحْمَٰنِ, le petit wāw de إِنَّهُۥ et le petit yāʾ de بِهِۦ sont aussi des voyelles longues.", regle: "madd-tabii" },
      { sorte: "temps", texte: "Le madd naturel (ṭabīʿī) : 2 temps, ni plus ni moins. C'est la base de tous les autres." },
      { sorte: "exemples", regle: "madd-tabii", nombre: 4 },
      {
        sorte: "cartes",
        titre: "Les autres allongements de 2 temps",
        cartes: [
          { titre: "Le madd badal", ar: "ءَامَنُوا۟ · إِيمَٰنًا · أُوتُوا۟", texte: "La hamza vient avant la voyelle longue : 2 temps pour Ḥafṣ.", regle: "madd-badal" },
          { titre: "Le madd ʿiwaḍ", ar: "عَلِيمًا ← ʿalīmā", texte: "On s'arrête sur un tanwīn fatha : il devient un « ā » de 2 temps (sauf sur le tāʾ marbūṭa, qui devient « h »).", regle: "madd-iwad" },
          { titre: "La ṣila mineure", ar: "إِنَّهُۥ كَانَ · بِهِۦ مِنَ", texte: "Le pronom « hu / hi », entre deux lettres voyellées, s'allonge en « hū / hī » : 2 temps. À l'arrêt, la ṣila tombe (« innah »).", regle: "madd-sila-sughra" },
          { titre: "Le madd tamkīn", ar: "حُيِّيتُم", texte: "Un yāʾ doublé avec kasra suivi d'un yāʾ sākin : on marque bien les deux yāʾ, 2 temps." },
        ],
      },
      { sorte: "exemples", regle: "madd-badal", nombre: 3 },
      { sorte: "exemples", regle: "madd-sila-sughra", nombre: 3 },
      { sorte: "texte", titre: "La voyelle longue qui s'écourte", texte: "Une voyelle longue en fin de mot, devant un alif de liaison, ne se prolonge pas : deux soukouns se rencontreraient. فِى ٱلْأَرْضِ se dit « fi l-arḍi », قَالُوا۟ ٱتَّخَذَ « qālu ttakhadha ». On ne la reprend que si l'on s'arrête sur le mot." },
      { sorte: "exemples", regle: "voyelle-ecourtee", nombre: 3 },
    ],
    regles: ["madd-tabii", "madd-badal", "madd-iwad", "madd-sila-sughra", "voyelle-ecourtee"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Quelles sont les trois lettres de prolongation ?", options: ["ا و ي", "ء ه ع", "ن م ل", "ق ط ب"], bonne: 0, explication: "L'alif, le wāw et le yāʾ, réunis dans نُوحِيهَا." },
      { q: "Comment se dit فِى ٱلْأَرْضِ ?", ar: "فِى ٱلْأَرْضِ", options: ["fi l-arḍi", "fī al-arḍi", "fīl-arḍi en allongeant le « ī »", "fi arḍi"], bonne: 0, explication: "Le « ī » de فِى s'écourte devant l'alif de liaison, qui se tait : « fi l-arḍi »." },
    ],
  },

  /* ---------- 15. Les allongements dus à la hamza ---------- */
  {
    id: "madd-hamza",
    titre: "Les allongements de la hamza : 4 ou 5 temps",
    ar: "الْمَدُّ الْمُتَّصِلُ وَالْمُنْفَصِلُ",
    signe: "ءَ",
    couleur: "corail",
    idee: "Une voyelle longue suivie d'une hamza s'allonge à 4 ou 5 temps, que la hamza soit dans le même mot ou au début du suivant.",
    blocs: [
      { sorte: "texte", texte: "Dans le muṣḥaf, la madda posée sur la lettre de prolongation (جَآءَ, قَالُوٓا۟) annonce un allongement de plus de 2 temps." },
      { sorte: "lettres", titre: "Le muttaṣil (obligatoire)", lettres: "جَآءَ · ٱلسَّمَآءِ · سُوٓءَ", texte: "La voyelle longue et la hamza sont dans le même mot : 4 ou 5 temps, toujours. Si l'on s'arrête sur la hamza (يَشَآءُ à la fin d'un verset), on peut aller jusqu'à 6.", regle: "madd-muttasil" },
      { sorte: "exemples", regle: "madd-muttasil", nombre: 4 },
      { sorte: "lettres", titre: "Le munfaṣil (permis)", lettres: "بِمَآ أُنزِلَ · قُوٓا۟ أَنفُسَكُمْ · فِىٓ أَنفُسِكُمْ", texte: "La voyelle longue finit un mot, la hamza commence le suivant : 4 ou 5 temps par la voie de la Shāṭibiyya (Ḥafṣ le lit aussi à 2 temps par une autre voie, celle de la Ṭayyiba). يَٰٓأَيُّهَا, هَٰٓؤُلَآءِ, هَٰٓأَنتُمْ comptent comme munfaṣil : le « yā » de l'appel et le « hā » d'attention sont des mots à part.", regle: "madd-munfasil" },
      { sorte: "exemples", regle: "madd-munfasil", nombre: 4 },
      { sorte: "lettres", titre: "La ṣila majeure", lettres: "بِهِۦٓ أَحَدًا · مَالَهُۥٓ أَخْلَدَهُۥ", texte: "La ṣila du pronom (« hū / hī ») suivie d'une hamza : 4 ou 5 temps, comme le munfaṣil.", regle: "madd-sila-kubra" },
      { sorte: "exemples", regle: "madd-sila-kubra", nombre: 3 },
    ],
    regles: ["madd-muttasil", "madd-munfasil", "madd-sila-kubra"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Dans جَآءَ, l'allongement est…", ar: "جَآءَ", options: ["muttaṣil : 4 ou 5 temps", "munfaṣil : 4 ou 5 temps", "naturel : 2 temps", "lāzim : 6 temps"], bonne: 0, explication: "La hamza est dans le même mot que la voyelle longue : muttaṣil, obligatoire." },
      { q: "Pourquoi يَٰٓأَيُّهَا est-il un munfaṣil, alors qu'il s'écrit d'un seul tenant ?", ar: "يَٰٓأَيُّهَا", options: ["« yā » (ô) est un mot à part", "La hamza est sākina", "C'est une lettre isolée", "Il n'y a pas de hamza"], bonne: 0, explication: "La particule d'appel « yā » est un mot ; la hamza de أَيُّهَا commence le mot suivant." },
    ],
  },

  /* ---------- 16. Les allongements dus au soukoun ---------- */
  {
    id: "madd-sukun",
    titre: "Les allongements du soukoun : 6 temps, ou 2, 4 ou 6",
    ar: "الْمَدُّ اللَّازِمُ وَالْعَارِضُ",
    signe: "آ",
    couleur: "corail",
    idee: "Un soukoun permanent après la voyelle longue impose 6 temps ; un soukoun qui ne vient que de l'arrêt laisse le choix entre 2, 4 et 6.",
    blocs: [
      { sorte: "lettres", titre: "Le madd lāzim : 6 temps, toujours", lettres: "ٱلضَّآلِّينَ · ٱلْحَآقَّةُ · دَآبَّةٍ", texte: "La voyelle longue est suivie d'une lettre doublée (muthaqqal) ou d'un soukoun d'origine (mukhaffaf : ءَآلْـَٰٔنَ, Yūnus 51 et 91) dans le même mot : 6 temps.", regle: "madd-lazim-muthaqqal" },
      { sorte: "exemples", regle: "madd-lazim-muthaqqal", nombre: 4 },
      { sorte: "texte", titre: "Le madd al-farq", texte: "ءَآلذَّكَرَيْنِ (al-Anʿām 143 et 144), ءَآللَّهُ (Yūnus 59, an-Naml 59), ءَآلْـَٰٔنَ : la hamza de question devant l'article ; la hamza de l'article devient un alif long de 6 temps, qui distingue la question de l'affirmation (c'est un madd lāzim : avec chadda dans ءَآلذَّكَرَيْنِ et ءَآللَّهُ, avec soukoun dans ءَآلْـَٰٔنَ). La Shāṭibiyya permet aussi d'adoucir cette seconde hamza, entre hamza et alif (tas-hīl), sans l'allonger." },
      { sorte: "lettres", titre: "Le madd ʿāriḍ : 2, 4 ou 6 temps", lettres: "ٱلْعَٰلَمِينَ · نَسْتَعِينُ · ٱلرَّحِيمِ", texte: "On s'arrête sur la lettre qui suit la voyelle longue : elle devient sākina, et l'on choisit 2, 4 ou 6 temps. En enchaînant, ce n'est qu'un madd naturel de 2 temps.", regle: "madd-arid" },
      { sorte: "exemples", regle: "madd-arid", nombre: 4 },
      { sorte: "lettres", titre: "Le madd līn : 2, 4 ou 6 temps", lettres: "قُرَيْشٍ · خَوْفٍ · ٱلْبَيْتِ", texte: "Un wāw ou un yāʾ sākin après une fatha, juste avant la lettre où l'on s'arrête : 2, 4 ou 6 temps. En enchaînant, il ne s'allonge pas.", regle: "madd-lin" },
      { sorte: "exemples", regle: "madd-lin", nombre: 4 },
    ],
    regles: ["madd-lazim-muthaqqal", "madd-lazim-mukhaffaf", "madd-arid", "madd-lin"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Combien de temps dure le madd de ٱلضَّآلِّينَ ?", ar: "ٱلضَّآلِّينَ", options: ["6 temps", "2 temps", "4 ou 5 temps", "2, 4 ou 6 temps"], bonne: 0, explication: "Le lām doublé qui suit impose le madd lāzim : 6 temps." },
      { q: "En enchaînant ٱلرَّحِيمِ avec le verset suivant, combien de temps pour le « ī » ?", ar: "ٱلرَّحِيمِ", options: ["2 temps", "6 temps", "4 temps", "Il disparaît"], bonne: 0, explication: "Sans arrêt, il n'y a pas de soukoun après le « ī » : c'est un madd naturel de 2 temps." },
    ],
  },

  /* ---------- 17. L'ordre des allongements ---------- */
  {
    id: "madd-ordre",
    titre: "Quand deux allongements se rencontrent",
    ar: "أَقْوَى الْمُدُودِ",
    signe: "٦",
    couleur: "corail",
    idee: "Le plus fort l'emporte : lāzim, puis muttaṣil, puis ʿāriḍ, puis munfaṣil, puis badal. Et la durée choisie reste la même d'un bout à l'autre de la récitation.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Du plus fort au plus faible",
        cartes: [
          { titre: "1. Lāzim", temps: "6", texte: "Toujours 6 temps." },
          { titre: "2. Muttaṣil", temps: "4 ou 5", texte: "Jusqu'à 6 à l'arrêt sur la hamza." },
          { titre: "3. ʿĀriḍ li-s-sukūn", temps: "2, 4 ou 6", texte: "Seulement à l'arrêt." },
          { titre: "4. Munfaṣil", temps: "4 ou 5", texte: "Par la voie de la Shāṭibiyya." },
          { titre: "5. Badal", temps: "2", texte: "La hamza avant la voyelle longue." },
        ],
      },
      { sorte: "texte", titre: "Le plus fort l'emporte", texte: "Si une même voyelle longue réunit deux causes, on lui donne la durée de la plus forte. يَشَآءُ à l'arrêt : muttaṣil et ʿāriḍ, on peut aller jusqu'à 6. مَـَٔابٍ à l'arrêt : badal et ʿāriḍ, c'est le ʿāriḍ qui décide (2, 4 ou 6)." },
      { sorte: "texte", titre: "La régularité (at-taswiya)", texte: "La durée choisie se garde partout : si le munfaṣil a 4 temps au premier verset, il a 4 temps jusqu'à la fin. Le muttaṣil n'est jamais plus court que le munfaṣil. Le ʿāriḍ aussi garde la même durée à chaque arrêt." },
    ],
    regles: ["madd-tabii", "madd-badal", "madd-muttasil", "madd-munfasil", "madd-lazim-muthaqqal", "madd-arid", "madd-lin", "madd-iwad", "madd-sila-kubra"],
    sortes: ["temps"],
    questions: [
      { q: "Quel allongement est le plus fort ?", options: ["Le lāzim", "Le munfaṣil", "Le badal", "Le ʿāriḍ"], bonne: 0, explication: "L'ordre : lāzim, muttaṣil, ʿāriḍ, munfaṣil, badal." },
      { q: "Tu as lu le munfaṣil à 4 temps. Pour le muttaṣil, tu peux choisir…", options: ["4 ou 5 temps, jamais moins de 4", "2 temps", "3 temps", "6 temps seulement"], bonne: 0, explication: "Le muttaṣil, plus fort, n'est jamais plus court que le munfaṣil." },
      { q: "À l'arrêt sur مَـَٔابٍ, quelle règle décide ?", ar: "مَـَٔابٍ", options: ["Le ʿāriḍ : 2, 4 ou 6 temps", "Le badal : 2 temps", "Le lāzim : 6 temps", "Le munfaṣil"], bonne: 0, explication: "Badal et ʿāriḍ se rencontrent : le ʿāriḍ, plus fort, l'emporte." },
    ],
  },

  /* ---------- 18. Les lettres isolées ---------- */
  {
    id: "muqattaat",
    titre: "Les lettres isolées",
    ar: "الْحُرُوفُ الْمُقَطَّعَةُ",
    signe: "الٓمٓ",
    couleur: "pourpre",
    idee: "Vingt-neuf sourates commencent par des lettres qu'on lit par leur nom : 6 temps pour نَقَصَ عَسَلُكُمْ, 2 temps pour حَيْ طَهُرَ, rien pour l'alif.",
    blocs: [
      { sorte: "lettres", titre: "6 temps : le madd lāzim ḥarfī", lettres: "ن ق ص ع س ل ك م", texte: "نَقَصَ عَسَلُكُمْ : leur nom a trois lettres avec une voyelle longue au milieu (« mīm », « qāf », « ṣād ») : 6 temps. Le ʿayn, dont le milieu est un yāʾ de līn (« ʿayn »), se lit à 4 ou 6 temps (6 de préférence).", regle: "madd-lazim-harfi" },
      { sorte: "lettres", titre: "2 temps : le madd ṭabīʿī ḥarfī", lettres: "ح ي ط ه ر", texte: "حَيْ طَهُرَ : leur nom a deux lettres (« ḥā », « yā », « ṭā », « hā », « rā ») : 2 temps.", regle: "madd-harfi-tabii" },
      { sorte: "texte", titre: "L'alif", texte: "Son nom, « alif », n'a pas de voyelle longue au milieu : pas d'allongement. الٓمٓ se lit « alif-lāaaam-mīiiim »." },
      {
        sorte: "cartes",
        titre: "Les règles entre les lettres",
        cartes: [
          { titre: "Idghām", ar: "الٓمٓ · طسٓمٓ", texte: "Le mīm de « lām » entre dans « mīm » (« lām-mīm ») ; le nūn de « sīn » aussi (« ṭā-sīm-mīm »)." },
          { titre: "Ikhfāʾ", ar: "عٓسٓقٓ · كٓهيعٓصٓ", texte: "Le nūn de « sīn » se cache devant le qāf, celui de « ʿayn » devant le ṣād." },
          { titre: "Iẓhār", ar: "يسٓ وَٱلْقُرْءَانِ · نٓ وَٱلْقَلَمِ", texte: "Ḥafṣ prononce clairement le nūn devant le wāw." },
          { titre: "الٓمٓ ٱللَّهُ", ar: "آل عمران ١-٢", texte: "En enchaînant le premier verset d'Āl ʿImrān au deuxième, le mīm prend une fatha : 2 ou 6 temps." },
        ],
      },
      { sorte: "exemples", regle: "madd-lazim-harfi", nombre: 6 },
      { sorte: "exemples", regle: "madd-harfi-tabii", nombre: 4 },
    ],
    regles: ["madd-lazim-harfi", "madd-harfi-tabii", "madd-lin-lazim"],
    sortes: ["regle", "temps", "lis"],
    questions: [
      { q: "Combien de temps pour le « mīm » de الٓمٓ ?", ar: "الٓمٓ", options: ["6 temps", "2 temps", "4 temps", "Aucun"], bonne: 0, explication: "« Mīm » : trois lettres, une voyelle longue au milieu : madd lāzim ḥarfī, 6 temps." },
      { q: "Combien de temps pour le « hā » de طه ?", ar: "طه", options: ["2 temps", "6 temps", "4 ou 5 temps", "Aucun"], bonne: 0, explication: "« Hā » n'a que deux lettres : 2 temps (حَيْ طَهُرَ)." },
      { q: "Combien de sourates commencent par des lettres isolées ?", options: ["29", "14", "7", "114"], bonne: 0, explication: "Vingt-neuf sourates, avec quatorze lettres différentes." },
    ],
  },

  /* ---------- 19. L'alif de liaison et la hamza ---------- */
  {
    id: "wasl",
    titre: "L'alif de liaison et la hamza",
    ar: "هَمْزَةُ الْوَصْلِ وَالْقَطْعِ",
    signe: "ٱ",
    couleur: "ambre",
    idee: "La hamza (أ إ ء) se prononce toujours ; l'alif de liaison (ٱ) ne se prononce qu'au début de la récitation, avec la bonne voyelle.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "La hamza (hamzat al-qaṭʿ)", ar: "أَنْعَمْتَ · إِيَّاكَ · سَأَلَ", texte: "Elle se prononce toujours, au début, au milieu ou à la fin, d'un coup de gorge net." },
          { titre: "L'alif de liaison (hamzat al-waṣl)", ar: "ٱلْحَمْدُ · ٱهْدِنَا · ٱبْنَ", texte: "Elle ne se prononce qu'au début de la récitation ; au milieu, on enchaîne avec la voyelle d'avant et elle se tait (رَبِّ ٱلْعَٰلَمِينَ « rabbi l-ʿālamīn »)." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Commencer par un alif de liaison",
        cartes: [
          { titre: "Avec l'article : « a »", ar: "ٱلْحَمْدُ ← al-ḥamdu", texte: "Toujours une fatha.", regle: "wasl-debut" },
          { titre: "Un verbe dont la 3ᵉ lettre a une damma d'origine : « u »", ar: "ٱنظُرْ · ٱدْعُ · ٱخْرُجْ", texte: "« unẓur », « udʿu », « ukhruj ». Mais ٱمْشُوا۟, ٱبْنُوا۟, ٱقْضُوٓا۟, ٱئْتُوا۟ se disent avec « i » : leur damma n'est pas d'origine." },
          { titre: "Les autres verbes : « i »", ar: "ٱهْدِنَا · ٱذْهَبْ · ٱسْتَغْفِرُوا۟", texte: "« ihdinā », « idhhab », « istaghfirū »." },
          { titre: "Les noms : « i »", ar: "ٱبْنٌ · ٱمْرَأَةٌ · ٱسْمٌ · ٱثْنَانِ", texte: "Et ٱبْنَتٌ, ٱمْرُؤٌ, ٱثْنَتَانِ." },
        ],
      },
      { sorte: "exemples", regle: "wasl-debut", nombre: 5 },
      { sorte: "exemples", regle: "wasl-muet", nombre: 4 },
      { sorte: "texte", titre: "Deux hamzas de suite", texte: "Ḥafṣ prononce les deux : ءَأَنذَرْتَهُمْ « aʾandhartahum ». Une seule exception : ءَا۬عْجَمِىٌّ (Fuṣṣilat, 44), où la seconde s'adoucit entre hamza et alif (tas-hīl)." },
    ],
    regles: ["wasl-debut", "wasl-muet", "voyelle-ecourtee", "tanwin-liaison"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "Comment commencer par ٱنظُرْ ?", ar: "ٱنظُرْ", options: ["unẓur", "inẓur", "anẓur", "nẓur"], bonne: 0, explication: "La troisième lettre (ẓ) porte une damma d'origine : on commence par « u »." },
      { q: "Comment commencer par ٱمْشُوا۟ ?", ar: "ٱمْشُوا۟", options: ["imshū", "umshū", "amshū", "mshū"], bonne: 0, explication: "La damma du shīn n'est pas d'origine (le verbe est مَشَى يَمْشِي) : on commence par « i »." },
      { q: "Comment commencer par ٱبْنَ ?", ar: "ٱبْنَ", options: ["ibna", "abna", "ubna", "bna"], bonne: 0, explication: "Les noms à alif de liaison (ٱبْن, ٱمْرَأَة, ٱسْم…) commencent par « i »." },
    ],
  },

  /* ---------- 20. S'arrêter et reprendre ---------- */
  {
    id: "waqf",
    titre: "S'arrêter et reprendre",
    ar: "الْوَقْفُ وَالِابْتِدَاءُ",
    signe: "مـ",
    couleur: "azur",
    idee: "On s'arrête là où le sens le permet, de la bonne façon, et l'on reprend à un endroit qui a un sens.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Comment s'arrêter",
        cartes: [
          { titre: "La dernière lettre devient sākina", ar: "ٱلرَّحِيمِ ← ar-raḥīm", texte: "La voyelle et le tanwīn tombent ; s'il y a une voyelle longue juste avant, c'est un madd ʿāriḍ (2, 4 ou 6 temps).", regle: "madd-arid" },
          { titre: "Le tanwīn fatha devient « ā »", ar: "عَلِيمًا ← ʿalīmā", texte: "Madd ʿiwaḍ de 2 temps.", regle: "madd-iwad" },
          { titre: "Le tāʾ marbūṭa devient « h »", ar: "ٱلْجَنَّةَ ← al-jannah", texte: "Toujours, quelle que soit sa voyelle." },
          { titre: "La ṣila tombe", ar: "إِنَّهُۥ ← innah", texte: "Le petit wāw ou yāʾ du pronom ne se dit pas à l'arrêt." },
          { titre: "La qalqala devient forte", ar: "ٱلْفَلَقِ ← al-falaq", texte: "Qalqala kubrā sur la dernière lettre.", regle: "qalqala-kubra" },
          { titre: "L'alif qui ne se dit qu'à l'arrêt", ar: "أَنَا۠", texte: "Le petit zéro rectangulaire : « ana » en enchaînant, « anā » à l'arrêt." },
        ],
      },
      {
        sorte: "cartes",
        titre: "Les signes d'arrêt du muṣḥaf de Médine",
        cartes: [
          { titre: "مـ", texte: "Arrêt nécessaire : enchaîner changerait le sens." },
          { titre: "لا", texte: "Ne pas s'arrêter ici (sauf à la fin d'un verset)." },
          { titre: "ج", texte: "Arrêt permis, au choix." },
          { titre: "صلى", texte: "Arrêt permis, enchaîner est préférable." },
          { titre: "قلى", texte: "Arrêt permis, s'arrêter est préférable." },
          { titre: "∴ ∴", texte: "Arrêt sur l'un des deux endroits marqués, pas sur les deux." },
        ],
      },
      { sorte: "texte", titre: "Le bon et le mauvais arrêt", texte: "L'arrêt complet (tāmm) tombe là où le sens est fini ; l'arrêt suffisant (kāfī) là où la phrase est complète mais le sens se poursuit ; l'arrêt bon (ḥasan) laisse une phrase compréhensible ; l'arrêt laid (qabīḥ) coupe le sens ou le fausse — par exemple s'arrêter sur لَا تَقْرَبُوا۟ ٱلصَّلَوٰةَ. On ne s'y arrête que par nécessité (souffle, éternuement), puis on reprend un peu avant. Le texte de ces leçons ne porte pas les signes d'arrêt : ils figurent dans ton muṣḥaf." },
      { sorte: "exemples", regle: "madd-iwad", nombre: 3 },
      { sorte: "exemples", regle: "qalqala-kubra", nombre: 3 },
    ],
    regles: ["madd-arid", "madd-iwad", "qalqala-kubra", "madd-lin"],
    sortes: ["regle", "lis"],
    questions: [
      { q: "À l'arrêt, comment se dit ٱلْجَنَّةَ ?", ar: "ٱلْجَنَّةَ", options: ["al-jannah", "al-jannata", "al-jannatā", "al-janna"], bonne: 0, explication: "À l'arrêt, le tāʾ marbūṭa devient un « h » sākin." },
      { q: "Que signifie le signe لا au-dessus d'un mot ?", options: ["Ne pas s'arrêter ici", "Arrêt obligatoire", "Arrêt au choix", "Pause brève"], bonne: 0, explication: "« Lā » : ne pas s'arrêter ici, sauf à la fin d'un verset." },
      { q: "Que signifie le signe مـ ?", options: ["Arrêt nécessaire", "Ne pas s'arrêter", "Enchaîner est préférable", "Allongement de 6 temps"], bonne: 0, explication: "Le mīm marque l'arrêt nécessaire : enchaîner pourrait fausser le sens." },
      { q: "À l'arrêt sur عَلِيمًا, on dit…", ar: "عَلِيمًا", options: ["ʿalīmā", "ʿalīman", "ʿalīm", "ʿalīmah"], bonne: 0, explication: "Le tanwīn fatha devient un « ā » de 2 temps : madd ʿiwaḍ." },
    ],
  },

  /* ---------- 21. Les pauses brèves ---------- */
  {
    id: "sakta",
    titre: "Les pauses brèves de Ḥafṣ",
    ar: "السَّكَتَاتُ",
    signe: "ـۜ",
    couleur: "azur",
    idee: "Quatre fois, Ḥafṣ s'arrête un instant sans reprendre son souffle (2 temps), pour que le sens reste clair.",
    blocs: [
      {
        sorte: "cartes",
        titre: "Les quatre sakta",
        cartes: [
          { titre: "Al-Kahf, 1-2", ar: "عِوَجَا ۜ قَيِّمًا", texte: "« ʿiwajā – qayyiman » : on s'arrête sur le ʿiwaḍ (« ā »), sans souffle, pour qu'on ne croie pas que « qayyiman » qualifie « ʿiwajan »." },
          { titre: "Yā-Sīn, 52", ar: "مِن مَّرْقَدِنَا ۜ هَٰذَا", texte: "« mim-marqadinā – hādhā » : la parole des ressuscités s'arrête, la réponse commence." },
          { titre: "Al-Qiyāma, 27", ar: "وَقِيلَ مَنْ ۜ رَاقٍ", texte: "« man – rāq » : sans la sakta, le nūn se fondrait dans le rāʾ (« marrāq »)." },
          { titre: "Al-Muṭaffifīn, 14", ar: "كَلَّا ۖ بَلْ ۜ رَانَ", texte: "« bal – rāna » : sans la sakta, le lām se fondrait dans le rāʾ (« barrāna »)." },
        ],
      },
      { sorte: "texte", titre: "Deux sakta au choix", texte: "Al-Ḥāqqa, 28-29 : مَالِيَهْ ۜ هَلَكَ, sakta ou fusion des deux hāʾ. Et entre al-Anfāl et at-Tawba, la sakta est l'une des trois façons permises." },
      { sorte: "exemples", regle: "sakta", nombre: 3 },
    ],
    regles: ["sakta"],
    sortes: ["lis"],
    questions: [
      { q: "Combien dure une sakta ?", options: ["2 temps, sans reprendre son souffle", "Le temps de respirer", "6 temps", "Elle ne s'entend pas"], bonne: 0, explication: "Une pause brève de 2 temps, sans respiration." },
      { q: "Dans quelle sourate trouve-t-on « مَنْ ۜ رَاقٍ » ?", options: ["Al-Qiyāma", "Al-Kahf", "Yā-Sīn", "Al-Muṭaffifīn"], bonne: 0, explication: "Al-Qiyāma, verset 27." },
      { q: "Sans la sakta, que deviendrait بَلْ رَانَ ?", ar: "بَلْ ۜ رَانَ", options: ["« barrāna » : le lām se fondrait dans le rāʾ", "« bal rāna », rien ne change", "« balrāna » avec un lām lourd", "« ba-rāna »"], bonne: 0, explication: "Le lām de بَلْ se fond normalement dans le rāʾ ; la sakta l'empêche." },
      { q: "Combien de sakta obligatoires compte Ḥafṣ (par la Shāṭibiyya) ?", options: ["4", "2", "7", "1"], bonne: 0, explication: "Al-Kahf 1, Yā-Sīn 52, al-Qiyāma 27, al-Muṭaffifīn 14." },
    ],
  },

  /* ---------- 22. Les mots particuliers ---------- */
  {
    id: "particuliers",
    titre: "Les mots particuliers de Ḥafṣ",
    ar: "الْكَلِمَاتُ الْخَاصَّةُ",
    signe: "۞",
    couleur: "pourpre",
    idee: "Quelques mots se lisent autrement que la règle générale : il faut les connaître un par un.",
    blocs: [
      {
        sorte: "cartes",
        cartes: [
          { titre: "L'imāla", ar: "مَجْر۪ىٰهَا", texte: "Hūd, 41 : « majrēhā », le « ā » penche vers le « ī ». Seule imāla chez Ḥafṣ." },
          { titre: "L'ishmām", ar: "تَأْمَ۫نَّا", texte: "Yūsuf, 11 : deux nūn fondus en un nūn doublé ; pendant ce nūn, on arrondit les lèvres comme pour une damma, sans la faire entendre (l'ishmām, la façon la plus répandue). La Shāṭibiyya permet aussi le rawm : on fait entendre une partie de la damma, et les deux nūn ne fusionnent pas." },
          { titre: "Le tas-hīl", ar: "ءَا۬عْجَمِىٌّ", texte: "Fuṣṣilat, 44 : la seconde hamza s'adoucit, entre hamza et alif." },
          { titre: "Le ṣād lu sīn", ar: "يَبْصُۜطُ · بَصْۜطَةً", texte: "Al-Baqara 245 et al-Aʿrāf 69 : on lit un sīn (petit sīn au-dessus). Dans ٱلْمُصَۣيْطِرُونَ (aṭ-Ṭūr, 37), le ṣād est préféré, le sīn permis ; dans بِمُصَيْطِرٍ (al-Ghāshiya, 22), seulement le ṣād." },
          { titre: "ضَعْف", ar: "ضَعْفٍ", texte: "Ar-Rūm, 54 (trois fois) : « ḍaʿf » avec fatha, ou « ḍuʿf » avec damma ; les deux lectures sont transmises de Ḥafṣ, et le muṣḥaf de Médine écrit la fatha." },
          { titre: "Le nūn caché", ar: "نُۨجِى ٱلْمُؤْمِنِينَ", texte: "Al-Anbiyāʾ, 88 : « nunjī », le second nūn s'écrit petit et se cache devant le jīm." },
          { titre: "L'alif qui ne se dit qu'à l'arrêt", ar: "أَنَا۠ · لَّٰكِنَّا۠ · ٱلظُّنُونَا۠ · ٱلرَّسُولَا۠ · ٱلسَّبِيلَا۠", texte: "Petit zéro rectangulaire : muet en enchaînant, « ā » à l'arrêt. Pour سَلَٰسِلَا۠ (al-Insān, 4), à l'arrêt : avec ou sans alif." },
          { titre: "Les lettres jamais prononcées", ar: "أُو۟لَٰٓئِكَ · مِا۟ئَةَ · قَالُوا۟", texte: "Petit zéro rond : la lettre s'écrit, mais ne se dit jamais.", regle: "lettre-muette" },
          { titre: "Deux ṣila particulières", ar: "فِيهِۦ مُهَانًا · يَرْضَهُ لَكُمْ", texte: "Al-Furqān, 69 : ṣila malgré le yāʾ d'avant. Az-Zumar, 7 : pas de ṣila malgré les deux voyelles." },
        ],
      },
      { sorte: "exemples", regle: "lettre-muette", nombre: 4 },
    ],
    regles: ["lettre-muette"],
    sortes: ["lis"],
    questions: [
      { q: "Où se trouve la seule imāla de Ḥafṣ ?", options: ["مَجْر۪ىٰهَا (Hūd, 41)", "ٱلضَّآلِّينَ (al-Fātiḥa)", "ٱلصَّلَوٰةَ", "مَالِكِ"], bonne: 0, explication: "Hūd, 41 : « bismi llāhi majrēhā wa mursāhā »." },
      { q: "Comment lire يَبْصُۜطُ (al-Baqara, 245) ?", ar: "يَبْصُۜطُ", options: ["Avec un sīn : yabsuṭu", "Avec un ṣād : yabṣuṭu", "Au choix", "Avec un shīn"], bonne: 0, explication: "Le petit sīn au-dessus du ṣād indique qu'on lit un sīn." },
      { q: "Comment se dit أَنَا۠ au milieu d'une phrase ?", ar: "أَنَا۠", options: ["ana, sans allonger", "anā, en allongeant", "an", "anan"], bonne: 0, explication: "L'alif au petit zéro rectangulaire ne se dit qu'à l'arrêt." },
      { q: "Que fait-on pendant la fusion des deux nūn de تَأْمَ۫نَّا ?", ar: "تَأْمَ۫نَّا", options: ["On arrondit les lèvres (ishmām)", "On allonge 6 temps", "On fait une qalqala", "On s'arrête"], bonne: 0, explication: "L'ishmām : arrondir les lèvres comme pour une damma, sans la prononcer." },
      { q: "Dans نُۨجِى, combien de nūn se lisent ?", ar: "نُۨجِى", options: ["Deux : « nunjī »", "Un seul : « nujī »", "Aucun", "Trois"], bonne: 0, explication: "Le second nūn, écrit petit, se cache devant le jīm : « nunjī »." },
    ],
  },

  /* ---------- 23. Réciter ---------- */
  {
    id: "reciter",
    titre: "Réciter un verset entier",
    ar: "التِّلَاوَةُ",
    signe: "۝",
    couleur: "emeraude",
    idee: "Toutes les règles ensemble, sur les versets du Juz ʿAmma et d'al-Fātiḥa : lis à voix haute, puis vérifie chaque règle.",
    blocs: [
      { sorte: "texte", texte: "Lis le verset lentement, en pensant à chaque règle : les nūn et mīm sākin, les ghunna, les allongements et leurs temps, les rāʾ, l'arrêt à la fin. Puis touche « Vérifier » : chaque règle s'affiche, avec la prononciation du verset entier." },
      { sorte: "verset", titre: "Al-Fātiḥa, 7", ref: "1:7", texte: "Toutes les règles du dernier verset de la Fātiḥa." },
      { sorte: "verset", titre: "Al-Ikhlāṣ, 4", ref: "112:4", texte: "Idghām sans ghunna, ṣila, iẓhār du tanwīn, qalqala kubrā." },
    ],
    regles: [],
    sortes: ["lis"],
    questions: [],
  },
];

export const leconTajwid = (id: string) => LECONS_TAJWID.find((l) => l.id === id);
/** La série de progrès d'une leçon (meilleur score, sur tous les appareils). */
export const serieTajwid = (id: string) => `tj:${id}`;
