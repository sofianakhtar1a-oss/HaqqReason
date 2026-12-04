/*
 * L'alphabet arabe du Truchement : les 28 lettres et la hamza, leurs formes, leur son, l'endroit
 * d'où elles sortent (makhraj) et leurs caractéristiques (ṣifāt), d'après la tradition de la
 * récitation (tajwīd) ; avec, pour chaque lettre, ce qu'un francophone doit savoir.
 * Sans dépendance : sert à l'interface, aux quiz et aux tests.
 */

export type IdLettre =
  | "alif" | "ba" | "ta" | "tha" | "jim" | "hha" | "kha" | "dal" | "dhal" | "ra" | "zay" | "sin" | "shin" | "sad"
  | "dad" | "tta" | "dha" | "ayn" | "ghayn" | "fa" | "qaf" | "kaf" | "lam" | "mim" | "nun" | "ha" | "waw" | "ya" | "hamza";

/** Les 17 points de sortie des lettres (makhārij), regroupés en cinq régions. */
export type IdMakhraj =
  | "jawf"
  | "gorge-fond"
  | "gorge-milieu"
  | "gorge-haut"
  | "langue-luette"
  | "langue-voile"
  | "langue-milieu"
  | "langue-bord-molaires"
  | "langue-bord-avant"
  | "langue-bout-gencive"
  | "langue-bout-gencive-r"
  | "langue-bout-incisives-racine"
  | "langue-bout-incisives-bas"
  | "langue-bout-incisives-pointe"
  | "levre-dents"
  | "levres"
  | "nez";

export type Region = "jawf" | "gorge" | "langue" | "levres" | "nez";

export type Makhraj = { id: IdMakhraj; region: Region; nom: string; nomAr: string; ou: string };

export const MAKHARIJ: Makhraj[] = [
  { id: "jawf", region: "jawf", nom: "Le creux de la bouche et de la gorge", nomAr: "الْجَوْفُ", ou: "L'air passe librement par la gorge et la bouche, sans rien toucher : ce sont les voyelles longues (ā, ū, ī)." },
  { id: "gorge-fond", region: "gorge", nom: "Le fond de la gorge", nomAr: "أَقْصَى الْحَلْقِ", ou: "Tout en bas de la gorge, au niveau des cordes vocales." },
  { id: "gorge-milieu", region: "gorge", nom: "Le milieu de la gorge", nomAr: "وَسَطُ الْحَلْقِ", ou: "Le milieu de la gorge : la racine de la langue recule vers la paroi du fond." },
  { id: "gorge-haut", region: "gorge", nom: "Le haut de la gorge", nomAr: "أَدْنَى الْحَلْقِ", ou: "Le haut de la gorge, tout près de la bouche, juste en dessous du point du qāf." },
  { id: "langue-luette", region: "langue", nom: "L'arrière de la langue et la luette", nomAr: "أَقْصَى اللِّسَانِ", ou: "Le tout fond de la langue se colle contre le voile du palais, du côté de la luette." },
  { id: "langue-voile", region: "langue", nom: "L'arrière de la langue et le voile du palais", nomAr: "أَقْصَى اللِّسَانِ مِمَّا يَلِي الْفَمَ", ou: "Un peu plus en avant que le qāf : l'arrière de la langue contre le palais mou." },
  { id: "langue-milieu", region: "langue", nom: "Le milieu de la langue et le palais", nomAr: "وَسَطُ اللِّسَانِ", ou: "Le milieu de la langue monte vers le palais dur, le haut de la bouche." },
  { id: "langue-bord-molaires", region: "langue", nom: "Le bord de la langue et les molaires", nomAr: "حَافَّةُ اللِّسَانِ", ou: "Un bord de la langue (souvent le gauche) s'appuie le long des molaires du haut." },
  { id: "langue-bord-avant", region: "langue", nom: "Le bord avant de la langue et la gencive", nomAr: "أَدْنَى حَافَّةِ اللِّسَانِ", ou: "L'avant de la langue, avec ses bords, contre la gencive au-dessus des dents de devant." },
  { id: "langue-bout-gencive", region: "langue", nom: "Le bout de la langue et la gencive", nomAr: "طَرَفُ اللِّسَانِ", ou: "Le bout de la langue contre la gencive, juste au-dessus des incisives du haut." },
  { id: "langue-bout-gencive-r", region: "langue", nom: "Le bout de la langue, un peu en arrière", nomAr: "طَرَفُ اللِّسَانِ مَعَ ظَهْرِهِ", ou: "Le bout de la langue, avec un peu de son dos, frappe la gencive du haut." },
  { id: "langue-bout-incisives-racine", region: "langue", nom: "Le bout de la langue et la racine des incisives", nomAr: "طَرَفُ اللِّسَانِ مَعَ أُصُولِ الثَّنَايَا الْعُلْيَا", ou: "Le bout de la langue contre la racine des deux incisives du haut." },
  { id: "langue-bout-incisives-bas", region: "langue", nom: "Le bout de la langue près des incisives du bas", nomAr: "طَرَفُ اللِّسَانِ فُوَيْقَ الثَّنَايَا السُّفْلَى", ou: "Le bout de la langue tout près des incisives du bas ; l'air siffle entre les dents." },
  { id: "langue-bout-incisives-pointe", region: "langue", nom: "Le bout de la langue et la pointe des incisives", nomAr: "طَرَفُ اللِّسَانِ مَعَ أَطْرَافِ الثَّنَايَا الْعُلْيَا", ou: "Le bout de la langue sort légèrement, contre la pointe des incisives du haut." },
  { id: "levre-dents", region: "levres", nom: "La lèvre du bas et les incisives du haut", nomAr: "بَاطِنُ الشَّفَةِ السُّفْلَى", ou: "L'intérieur de la lèvre du bas touche la pointe des incisives du haut." },
  { id: "levres", region: "levres", nom: "Les deux lèvres", nomAr: "الشَّفَتَانِ", ou: "Les deux lèvres se ferment (bāʾ, mīm) ou s'arrondissent (wāw)." },
  { id: "nez", region: "nez", nom: "Les fosses nasales", nomAr: "الْخَيْشُومُ", ou: "La résonance du nez (ghunna) du nūn et du mīm : l'air passe par le nez." },
];

export const REGIONS: { id: Region; nom: string; nomAr: string }[] = [
  { id: "jawf", nom: "Le creux", nomAr: "الْجَوْفُ" },
  { id: "gorge", nom: "La gorge", nomAr: "الْحَلْقُ" },
  { id: "langue", nom: "La langue", nomAr: "اللِّسَانُ" },
  { id: "levres", nom: "Les lèvres", nomAr: "الشَّفَتَانِ" },
  { id: "nez", nom: "Le nez", nomAr: "الْخَيْشُومُ" },
];

/** Les caractéristiques (ṣifāt) : chaque lettre en a plusieurs. */
export type IdSifa =
  | "jahr" | "hams" | "shidda" | "tawassut" | "rakhawa" | "istila" | "istifal" | "itbaq" | "infitah"
  | "safir" | "qalqala" | "lin" | "inhiraf" | "takrir" | "tafashshi" | "istitala" | "ghunna" | "idhlaq" | "ismat";

export const SIFAT: Record<IdSifa, { nom: string; nomAr: string; sens: string }> = {
  jahr: { nom: "Voisée", nomAr: "الْجَهْرُ", sens: "Les cordes vocales vibrent : pose la main sur ta gorge, tu sens la vibration." },
  hams: { nom: "Soufflée", nomAr: "الْهَمْسُ", sens: "Sans vibration de la gorge : un filet d'air s'échappe avec la lettre." },
  shidda: { nom: "Fermée (occlusive)", nomAr: "الشِّدَّةُ", sens: "Le passage se ferme complètement, puis s'ouvre d'un coup : le son ne peut pas durer." },
  tawassut: { nom: "Entre les deux", nomAr: "التَّوَسُّطُ", sens: "Le passage se ferme à moitié : le son dure un peu, sans frottement." },
  rakhawa: { nom: "Ouverte (continue)", nomAr: "الرَّخَاوَةُ", sens: "L'air continue de passer en frottant : on peut tenir le son." },
  istila: { nom: "Lourde (élevée)", nomAr: "الِاسْتِعْلَاءُ", sens: "L'arrière de la langue se lève vers le palais : la lettre sonne pleine et la voyelle s'assombrit." },
  istifal: { nom: "Légère (abaissée)", nomAr: "الِاسْتِفَالُ", sens: "La langue reste basse : la lettre sonne claire." },
  itbaq: { nom: "Couverte (en cuillère)", nomAr: "الْإِطْبَاقُ", sens: "Le dos de la langue se plaque contre le palais comme un couvercle : le son le plus lourd." },
  infitah: { nom: "Ouverte (sans couvercle)", nomAr: "الِانْفِتَاحُ", sens: "La langue s'écarte du palais : l'air passe librement au-dessus." },
  safir: { nom: "Sifflante", nomAr: "الصَّفِيرُ", sens: "Un sifflement aigu, l'air glissant entre la langue et les dents." },
  qalqala: { nom: "Rebond (qalqala)", nomAr: "الْقَلْقَلَةُ", sens: "Avec un soukoun, la lettre rebondit légèrement, comme un écho bref, au lieu de s'étouffer." },
  lin: { nom: "Souplesse", nomAr: "اللِّينُ", sens: "Wāw et yāʾ avec soukoun après une fatha (بَيْت، يَوْم) : ils glissent sans effort." },
  inhiraf: { nom: "Déviation", nomAr: "الِانْحِرَافُ", sens: "Le son dévie de son point de départ : l'air du lām passe par les côtés de la langue, le rāʾ glisse vers le dos de la langue." },
  takrir: { nom: "Répétition", nomAr: "التَّكْرِيرُ", sens: "Le bout de la langue tremble : un seul battement suffit, il ne faut pas le rouler longtemps." },
  tafashshi: { nom: "Diffusion", nomAr: "التَّفَشِّي", sens: "L'air se répand dans toute la bouche, autour de la langue." },
  istitala: { nom: "Allongement", nomAr: "الِاسْتِطَالَةُ", sens: "Le son s'étire le long du bord de la langue, de l'arrière vers l'avant." },
  ghunna: { nom: "Nasale (ghunna)", nomAr: "الْغُنَّةُ", sens: "Une résonance qui passe par le nez : pince ton nez, le son s'arrête." },
  idhlaq: { nom: "Coulante (idhlāq)", nomAr: "الْإِذْلَاقُ", sens: "Une des six lettres qui sortent vite et facilement, du bout de la langue ou des lèvres : ف ر م ن ل ب (فَرَّ مِنْ لُبٍّ)." },
  ismat: { nom: "Retenue (iṣmāt)", nomAr: "الْإِصْمَاتُ", sens: "Une lettre qui ne sort pas aussi vite que les six lettres coulantes (ف ر م ن ل ب) : on la dit avec plus d'appui." },
};

export type Exemple = { ar: string; translit: string; fr: string };

export type Lettre = {
  id: IdLettre;
  /** La lettre seule (forme isolée). */
  lettre: string;
  /** Son nom, vocalisé, tel qu'on le dit (بَا, رَا : sans la hamza finale, comme le Coran dit ses lettres isolées). */
  nom: string;
  /** Son nom en lettres latines. */
  nomLatin: string;
  /** Son nom complet, quand on le dit couramment sans sa hamza finale (بَاءٌ « bāʾ »). */
  nomComplet?: { ar: string; latin: string };
  /** La translittération du son. */
  translit: string;
  /** Le son en alphabet phonétique international. */
  api: string;
  /** Se lie-t-elle à la lettre suivante ? (ا د ذ ر ز و ne se lient jamais à gauche.) */
  lieeApres: boolean;
  /** Lettre solaire : après l'article, le lām ne se prononce pas (الشَّمْسُ). */
  solaire: boolean;
  makhraj: IdMakhraj;
  sifat: IdSifa[];
  /** À quoi elle ressemble en français (ou dans une langue connue). */
  commeEn: string;
  /** Comment la prononcer, pas à pas. */
  geste: string[];
  /** Le conseil pour un francophone. */
  conseil: string;
  /** Trois mots : la lettre au début, au milieu, à la fin. */
  exemples: [Exemple, Exemple, Exemple];
  /** Les lettres avec lesquelles on la confond. */
  confusions?: IdLettre[];
};

export const LETTRES: Lettre[] = [
  {
    id: "alif",
    lettre: "ا",
    nom: "أَلِفْ",
    nomLatin: "alif",
    translit: "ā",
    api: "aː",
    lieeApres: false,
    solaire: false,
    makhraj: "jawf",
    sifat: ["jahr", "rakhawa", "istifal", "infitah", "ismat"],
    commeEn: "Le « a » long de « pâte », tenu deux temps.",
    geste: ["Ouvre la bouche, la langue posée à plat.", "Laisse l'air sortir sans rien toucher, en faisant vibrer la gorge.", "Tiens le son deux temps : بَا se dit « bâ », pas « ba »."],
    conseil: "Le alif ne se prononce jamais seul : il allonge la fatha de la lettre qui le précède. En début de mot, il porte une hamza (أَ، إِ) ou sert d'alif de liaison, muet quand on enchaîne (فِي الْبَيْتِ se dit « fil-bayti »).",
    exemples: [
      { ar: "بَابٌ", translit: "bāb", fr: "porte" },
      { ar: "نَارٌ", translit: "nār", fr: "feu" },
      { ar: "سَمَاءٌ", translit: "samāʾ", fr: "ciel" },
    ],
  },
  {
    id: "ba",
    lettre: "ب",
    nom: "بَا",
    nomLatin: "bā",
    nomComplet: { ar: "بَاءٌ", latin: "bāʾ" },
    translit: "b",
    api: "b",
    lieeApres: true,
    solaire: false,
    makhraj: "levres",
    sifat: ["jahr", "shidda", "istifal", "infitah", "idhlaq", "qalqala"],
    commeEn: "Le « b » de « bateau ».",
    geste: ["Ferme les deux lèvres.", "Fais vibrer la gorge et laisse la pression monter derrière les lèvres.", "Ouvre d'un coup sur la voyelle."],
    conseil: "Le « p » n'existe pas en arabe : ne laisse jamais le bāʾ devenir un « p ». Avec un soukoun (أَبْ), il rebondit légèrement (qalqala).",
    exemples: [
      { ar: "بَيْتٌ", translit: "bayt", fr: "maison" },
      { ar: "كِتَابٌ", translit: "kitāb", fr: "livre" },
      { ar: "قَلْبٌ", translit: "qalb", fr: "cœur" },
    ],
  },
  {
    id: "ta",
    lettre: "ت",
    nom: "تَا",
    nomLatin: "tā",
    nomComplet: { ar: "تَاءٌ", latin: "tāʾ" },
    translit: "t",
    api: "t",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-racine",
    sifat: ["hams", "shidda", "istifal", "infitah", "ismat"],
    commeEn: "Le « t » de « table ».",
    geste: ["Pose le bout de la langue contre la racine des incisives du haut.", "Ferme le passage, sans faire vibrer la gorge.", "Relâche : un petit souffle accompagne le son."],
    conseil: "Garde-le léger, la langue basse derrière la pointe : c'est le ṭāʾ (ط) qui est lourd. Ne confonds pas avec la tāʾ marbūṭa (ة) des mots féminins.",
    exemples: [
      { ar: "تَمْرٌ", translit: "tamr", fr: "dattes" },
      { ar: "مِفْتَاحٌ", translit: "miftāḥ", fr: "clé" },
      { ar: "بَيْتٌ", translit: "bayt", fr: "maison" },
    ],
    confusions: ["tta", "tha"],
  },
  {
    id: "tha",
    lettre: "ث",
    nom: "ثَا",
    nomLatin: "thā",
    nomComplet: { ar: "ثَاءٌ", latin: "thāʾ" },
    translit: "th",
    api: "θ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-pointe",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "ismat"],
    commeEn: "Le « th » anglais de « think ».",
    geste: ["Glisse le bout de la langue entre les incisives, contre la pointe de celles du haut.", "Souffle doucement par-dessus la langue, sans vibration.", "Garde la langue là tant que le son dure."],
    conseil: "Ni « s » ni « t » : la langue doit se voir légèrement entre les dents. ثَمَرٌ (fruits) et سَمَرٌ (veillée) ne veulent pas dire la même chose.",
    exemples: [
      { ar: "ثَلْجٌ", translit: "thalj", fr: "neige" },
      { ar: "كَثِيرٌ", translit: "kathīr", fr: "beaucoup" },
      { ar: "ثَلَاثٌ", translit: "thalāth", fr: "trois" },
    ],
    confusions: ["sin", "dhal"],
  },
  {
    id: "jim",
    lettre: "ج",
    nom: "جِيمْ",
    nomLatin: "jīm",
    translit: "j",
    api: "d͡ʒ",
    lieeApres: true,
    solaire: false,
    makhraj: "langue-milieu",
    sifat: ["jahr", "shidda", "istifal", "infitah", "ismat", "qalqala"],
    commeEn: "Le « dj » de « djinn ».",
    geste: ["Colle le milieu de la langue contre le palais dur.", "Fais vibrer la gorge.", "Décolle d'un coup : un « dj » bref et net, sans glisser vers un « j » mou."],
    conseil: "Dans la récitation et l'arabe littéraire soigné, c'est « dj ». Ne le prononce pas « g » (comme en Égypte) ni « j » mou. Avec un soukoun, il rebondit (qalqala).",
    exemples: [
      { ar: "جَبَلٌ", translit: "jabal", fr: "montagne" },
      { ar: "مَسْجِدٌ", translit: "masjid", fr: "mosquée" },
      { ar: "حَجٌّ", translit: "ḥajj", fr: "pèlerinage" },
    ],
  },
  {
    id: "hha",
    lettre: "ح",
    nom: "حَا",
    nomLatin: "ḥā",
    nomComplet: { ar: "حَاءٌ", latin: "ḥāʾ" },
    translit: "ḥ",
    api: "ħ",
    lieeApres: true,
    solaire: false,
    makhraj: "gorge-milieu",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "ismat"],
    commeEn: "Aucun son français : un souffle chaud et serré du milieu de la gorge.",
    geste: ["Recule la racine de la langue pour resserrer le milieu de la gorge.", "Souffle fort, sans vibration, comme pour embuer une vitre… mais en serrant.", "Garde la bouche ouverte : rien ne se passe dans la bouche."],
    conseil: "Plus fort et plus serré que le hāʾ (ه). Exerce-toi en soufflant « hhh » après avoir couru, gorge resserrée. حَرَمٌ (sanctuaire) n'est pas هَرَمٌ (pyramide).",
    exemples: [
      { ar: "حُبٌّ", translit: "ḥubb", fr: "amour" },
      { ar: "بَحْرٌ", translit: "baḥr", fr: "mer" },
      { ar: "صَبَاحٌ", translit: "ṣabāḥ", fr: "matin" },
    ],
    confusions: ["ha", "kha"],
  },
  {
    id: "kha",
    lettre: "خ",
    nom: "خَا",
    nomLatin: "khā",
    nomComplet: { ar: "خَاءٌ", latin: "khāʾ" },
    translit: "kh",
    api: "x",
    lieeApres: true,
    solaire: false,
    makhraj: "gorge-haut",
    sifat: ["hams", "rakhawa", "istila", "infitah", "ismat"],
    commeEn: "La « jota » espagnole, le « ch » allemand de « Bach ».",
    geste: ["Lève l'arrière de la langue tout près du voile du palais, sans le toucher.", "Souffle sans vibration : l'air frotte et racle.", "La lettre est lourde : la voyelle qui suit s'assombrit."],
    conseil: "Pas un « r » : le khāʾ est sans voix. Dis « r » français à voix basse, en chuchotant fort : tu y es presque.",
    exemples: [
      { ar: "خُبْزٌ", translit: "khubz", fr: "pain" },
      { ar: "نَخْلَةٌ", translit: "nakhla", fr: "palmier" },
      { ar: "شَيْخٌ", translit: "shaykh", fr: "vieillard, savant" },
    ],
    confusions: ["ghayn", "hha"],
  },
  {
    id: "dal",
    lettre: "د",
    nom: "دَالْ",
    nomLatin: "dāl",
    translit: "d",
    api: "d",
    lieeApres: false,
    solaire: true,
    makhraj: "langue-bout-incisives-racine",
    sifat: ["jahr", "shidda", "istifal", "infitah", "ismat", "qalqala"],
    commeEn: "Le « d » de « dent ».",
    geste: ["Pose le bout de la langue contre la racine des incisives du haut.", "Fais vibrer la gorge.", "Relâche d'un coup ; avec un soukoun, laisse un léger rebond."],
    conseil: "Il ne se lie jamais à la lettre suivante : il se lie seulement à celle d'avant, et s'écrit donc pareil seul ou en début de mot. Ne le confonds pas avec le ḍād (ض), lourd.",
    exemples: [
      { ar: "دَرْسٌ", translit: "dars", fr: "leçon" },
      { ar: "مَدْرَسَةٌ", translit: "madrasa", fr: "école" },
      { ar: "وَلَدٌ", translit: "walad", fr: "garçon" },
    ],
    confusions: ["dad", "dhal"],
  },
  {
    id: "dhal",
    lettre: "ذ",
    nom: "ذَالْ",
    nomLatin: "dhāl",
    translit: "dh",
    api: "ð",
    lieeApres: false,
    solaire: true,
    makhraj: "langue-bout-incisives-pointe",
    sifat: ["jahr", "rakhawa", "istifal", "infitah", "ismat"],
    commeEn: "Le « th » anglais de « this ».",
    geste: ["Glisse le bout de la langue contre la pointe des incisives du haut.", "Fais vibrer la gorge en laissant l'air passer.", "Tiens le son : il peut durer."],
    conseil: "Ni « z » ni « d ». دَلِيلٌ (preuve, guide) et ذَلِيلٌ (humilié) ne se ressemblent qu'à l'oreille d'un francophone.",
    exemples: [
      { ar: "ذَهَبٌ", translit: "dhahab", fr: "or" },
      { ar: "أَذَانٌ", translit: "adhān", fr: "appel à la prière" },
      { ar: "تِلْمِيذٌ", translit: "tilmīdh", fr: "élève" },
    ],
    confusions: ["zay", "dal", "dha"],
  },
  {
    id: "ra",
    lettre: "ر",
    nom: "رَا",
    nomLatin: "rā",
    nomComplet: { ar: "رَاءٌ", latin: "rāʾ" },
    translit: "r",
    api: "r",
    lieeApres: false,
    solaire: true,
    makhraj: "langue-bout-gencive-r",
    sifat: ["jahr", "tawassut", "istifal", "infitah", "idhlaq", "inhiraf", "takrir"],
    commeEn: "Le « r » roulé de l'espagnol « pero » : un seul battement.",
    geste: ["Approche le bout de la langue de la gencive du haut.", "Laisse-le battre une fois contre elle, en faisant vibrer la gorge.", "Un battement suffit : ne roule pas longtemps."],
    conseil: "Jamais le « r » de la gorge du français (qui ressemble au ghayn). Il sonne plein avec fatha et damma (رَ، رُ), plus clair avec kasra (رِ).",
    exemples: [
      { ar: "رَجُلٌ", translit: "rajul", fr: "homme" },
      { ar: "أَرْضٌ", translit: "arḍ", fr: "terre" },
      { ar: "قَمَرٌ", translit: "qamar", fr: "lune" },
    ],
    confusions: ["ghayn"],
  },
  {
    id: "zay",
    lettre: "ز",
    nom: "زَايْ",
    nomLatin: "zāy",
    translit: "z",
    api: "z",
    lieeApres: false,
    solaire: true,
    makhraj: "langue-bout-incisives-bas",
    sifat: ["jahr", "rakhawa", "istifal", "infitah", "ismat", "safir"],
    commeEn: "Le « z » de « zèbre ».",
    geste: ["Pose le bout de la langue tout près des incisives du bas.", "Fais vibrer la gorge et laisse l'air siffler.", "Tiens le son."],
    conseil: "Facile pour un francophone. Garde-le bien distinct du dhāl (ذ) : la langue reste derrière les dents.",
    exemples: [
      { ar: "زَيْتٌ", translit: "zayt", fr: "huile" },
      { ar: "غَزَالٌ", translit: "ghazāl", fr: "gazelle" },
      { ar: "خُبْزٌ", translit: "khubz", fr: "pain" },
    ],
    confusions: ["dhal"],
  },
  {
    id: "sin",
    lettre: "س",
    nom: "سِينْ",
    nomLatin: "sīn",
    translit: "s",
    api: "s",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-bas",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "ismat", "safir"],
    commeEn: "Le « s » de « soleil ».",
    geste: ["Pose le bout de la langue tout près des incisives du bas.", "Souffle sans vibration : l'air siffle entre les dents.", "La langue reste basse : la lettre est légère."],
    conseil: "Entre deux voyelles, il reste « s » : مَسَاءٌ se dit « masāʾ », jamais « mazā ». Son jumeau lourd est le ṣād (ص).",
    exemples: [
      { ar: "سَمَاءٌ", translit: "samāʾ", fr: "ciel" },
      { ar: "مَسْجِدٌ", translit: "masjid", fr: "mosquée" },
      { ar: "شَمْسٌ", translit: "shams", fr: "soleil" },
    ],
    confusions: ["sad", "tha"],
  },
  {
    id: "shin",
    lettre: "ش",
    nom: "شِينْ",
    nomLatin: "shīn",
    translit: "sh",
    api: "ʃ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-milieu",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "ismat", "tafashshi"],
    commeEn: "Le « ch » de « chat ».",
    geste: ["Monte le milieu de la langue vers le palais dur, sans le toucher.", "Souffle sans vibration : l'air se répand dans toute la bouche.", "Les lèvres peuvent s'avancer un peu."],
    conseil: "Facile pour un francophone. Ses trois points le distinguent du sīn (س), qui n'en a aucun.",
    exemples: [
      { ar: "شَمْسٌ", translit: "shams", fr: "soleil" },
      { ar: "عَشَاءٌ", translit: "ʿashāʾ", fr: "dîner" },
      { ar: "عَطَشٌ", translit: "ʿaṭash", fr: "soif" },
    ],
  },
  {
    id: "sad",
    lettre: "ص",
    nom: "صَادْ",
    nomLatin: "ṣād",
    translit: "ṣ",
    api: "sˤ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-bas",
    sifat: ["hams", "rakhawa", "istila", "itbaq", "ismat", "safir"],
    commeEn: "Un « s » lourd : le « s » de « sa », mais la bouche creusée et la voix pleine, avec un « a » sombre comme dans « pâte ».",
    geste: ["Place la langue comme pour le sīn, le bout près des incisives du bas.", "Creuse-la en cuillère : son dos se lève vers le palais.", "Souffle sans vibration ; la voyelle qui suit sonne pleine et sombre, comme le « a » de « pâte », sans devenir « o »."],
    conseil: "Tout est dans la voyelle : après ص, la fatha s'assombrit. صَيْفٌ (été) et سَيْفٌ (épée) ne diffèrent que par cette lourdeur.",
    exemples: [
      { ar: "صَلَاةٌ", translit: "ṣalāh", fr: "prière" },
      { ar: "بَصَلٌ", translit: "baṣal", fr: "oignon" },
      { ar: "قَمِيصٌ", translit: "qamīṣ", fr: "chemise" },
    ],
    confusions: ["sin"],
  },
  {
    id: "dad",
    lettre: "ض",
    nom: "ضَادْ",
    nomLatin: "ḍād",
    translit: "ḍ",
    api: "dˤ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bord-molaires",
    sifat: ["jahr", "rakhawa", "istila", "itbaq", "ismat", "istitala"],
    commeEn: "Aucun son français : un « d » lourd et étiré. L'arabe s'appelle « la langue du ḍād ».",
    geste: ["Appuie un bord de la langue (souvent le gauche) le long des molaires du haut.", "Creuse la langue en cuillère, son dos vers le palais.", "Fais vibrer la gorge et laisse le son s'étirer de l'arrière vers l'avant."],
    conseil: "La lettre la plus difficile : prends le temps. Dans l'usage courant, on l'entend comme un « d » emphatique ; dans la récitation, il s'étire le long de la langue. ضَلَّ (s'égarer) n'est pas دَلَّ (indiquer).",
    exemples: [
      { ar: "ضَوْءٌ", translit: "ḍawʾ", fr: "lumière" },
      { ar: "رَمَضَانُ", translit: "ramaḍān", fr: "ramadan" },
      { ar: "أَرْضٌ", translit: "arḍ", fr: "terre" },
    ],
    confusions: ["dal", "dha"],
  },
  {
    id: "tta",
    lettre: "ط",
    nom: "طَا",
    nomLatin: "ṭā",
    nomComplet: { ar: "طَاءٌ", latin: "ṭāʾ" },
    translit: "ṭ",
    api: "tˤ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-racine",
    sifat: ["jahr", "shidda", "istila", "itbaq", "ismat", "qalqala"],
    commeEn: "Un « t » lourd, sans souffle ; la voyelle sonne pleine, comme le « a » de « pâte » (jamais « to »).",
    geste: ["Pose le bout de la langue contre la racine des incisives du haut, comme pour le tāʾ.", "Plaque le dos de la langue contre le palais : la langue fait couvercle.", "Relâche d'un coup ; la voyelle qui suit sonne pleine et sombre."],
    conseil: "Le jumeau lourd du tāʾ (ت) : طِينٌ (argile) et تِينٌ (figues). Dans la récitation, il fait partie des lettres voisées et rebondit avec un soukoun.",
    exemples: [
      { ar: "طَعَامٌ", translit: "ṭaʿām", fr: "nourriture" },
      { ar: "مَطَرٌ", translit: "maṭar", fr: "pluie" },
      { ar: "خَطٌّ", translit: "khaṭṭ", fr: "écriture, ligne" },
    ],
    confusions: ["ta"],
  },
  {
    id: "dha",
    lettre: "ظ",
    nom: "ظَا",
    nomLatin: "ẓā",
    nomComplet: { ar: "ظَاءٌ", latin: "ẓāʾ" },
    translit: "ẓ",
    api: "ðˤ",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-incisives-pointe",
    sifat: ["jahr", "rakhawa", "istila", "itbaq", "ismat"],
    commeEn: "Un « th » anglais de « this », mais lourd.",
    geste: ["Glisse le bout de la langue contre la pointe des incisives du haut, comme pour le dhāl.", "Creuse la langue en cuillère, son dos vers le palais.", "Fais vibrer la gorge ; la voyelle s'assombrit."],
    conseil: "Le jumeau lourd du dhāl (ذ) : ظَلَّ (rester) et ذَلَّ (être humilié).",
    exemples: [
      { ar: "ظُهْرٌ", translit: "ẓuhr", fr: "midi" },
      { ar: "نَظِيفٌ", translit: "naẓīf", fr: "propre" },
      { ar: "حِفْظٌ", translit: "ḥifẓ", fr: "mémorisation" },
    ],
    confusions: ["dhal", "dad"],
  },
  {
    id: "ayn",
    lettre: "ع",
    nom: "عَيْنْ",
    nomLatin: "ʿayn",
    translit: "ʿ",
    api: "ʕ",
    lieeApres: true,
    solaire: false,
    makhraj: "gorge-milieu",
    sifat: ["jahr", "tawassut", "istifal", "infitah", "ismat"],
    commeEn: "Aucun son français : une contraction voisée du milieu de la gorge.",
    geste: ["Recule la racine de la langue pour serrer le milieu de la gorge, comme pour le ḥāʾ.", "Fais vibrer la gorge : le son est voisé et un peu étranglé.", "Enchaîne la voyelle sans coup de glotte."],
    conseil: "La lettre la plus typique de l'arabe. Entraîne-toi en disant « a » tout en serrant la gorge, comme si tu soulevais un poids. Ne la remplace pas par une simple voyelle : عَلِمَ (savoir) n'est pas أَلِمَ (souffrir).",
    exemples: [
      { ar: "عَيْنٌ", translit: "ʿayn", fr: "œil, source" },
      { ar: "سَاعَةٌ", translit: "sāʿa", fr: "heure, montre" },
      { ar: "شَارِعٌ", translit: "shāriʿ", fr: "rue" },
    ],
    confusions: ["hamza", "hha"],
  },
  {
    id: "ghayn",
    lettre: "غ",
    nom: "غَيْنْ",
    nomLatin: "ghayn",
    translit: "gh",
    api: "ɣ",
    lieeApres: true,
    solaire: false,
    makhraj: "gorge-haut",
    sifat: ["jahr", "rakhawa", "istila", "infitah", "ismat"],
    commeEn: "Le « r » de la gorge de « Paris », frotté plus fort.",
    geste: ["Lève l'arrière de la langue près du voile du palais, comme pour le khāʾ.", "Fais vibrer la gorge : l'air frotte en grondant.", "La lettre est lourde : la voyelle s'assombrit."],
    conseil: "C'est presque ton « r » français : il te suffit de le frotter davantage. Le vrai rāʾ arabe, lui, se roule du bout de la langue.",
    exemples: [
      { ar: "غُرْفَةٌ", translit: "ghurfa", fr: "chambre" },
      { ar: "مَغْرِبٌ", translit: "maghrib", fr: "coucher du soleil" },
      { ar: "فَرَاغٌ", translit: "farāgh", fr: "vide, temps libre" },
    ],
    confusions: ["ra", "kha"],
  },
  {
    id: "fa",
    lettre: "ف",
    nom: "فَا",
    nomLatin: "fā",
    nomComplet: { ar: "فَاءٌ", latin: "fāʾ" },
    translit: "f",
    api: "f",
    lieeApres: true,
    solaire: false,
    makhraj: "levre-dents",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "idhlaq"],
    commeEn: "Le « f » de « fille ».",
    geste: ["Pose l'intérieur de la lèvre du bas contre la pointe des incisives du haut.", "Souffle sans vibration.", "Le son peut durer."],
    conseil: "Facile pour un francophone. Le « v » n'existe pas en arabe littéraire.",
    exemples: [
      { ar: "فِيلٌ", translit: "fīl", fr: "éléphant" },
      { ar: "سَفَرٌ", translit: "safar", fr: "voyage" },
      { ar: "صَيْفٌ", translit: "ṣayf", fr: "été" },
    ],
  },
  {
    id: "qaf",
    lettre: "ق",
    nom: "قَافْ",
    nomLatin: "qāf",
    translit: "q",
    api: "q",
    lieeApres: true,
    solaire: false,
    makhraj: "langue-luette",
    sifat: ["jahr", "shidda", "istila", "infitah", "ismat", "qalqala"],
    commeEn: "Un « k » profond : le fond de la langue contre le voile du palais, vers la luette.",
    geste: ["Colle le tout fond de la langue contre le voile du palais, du côté de la luette, bien plus en arrière que pour le kāf.", "Ferme complètement le passage.", "Relâche : un son profond ; la voyelle sonne pleine, comme le « a » de « pâte » (jamais « qo »)."],
    conseil: "Recule-le autant que possible : قَلْبٌ (cœur) n'est pas كَلْبٌ (chien) ! Dans la récitation, il compte parmi les lettres voisées et rebondit avec un soukoun.",
    exemples: [
      { ar: "قَلَمٌ", translit: "qalam", fr: "stylo, calame" },
      { ar: "بَقَرَةٌ", translit: "baqara", fr: "vache" },
      { ar: "صَدِيقٌ", translit: "ṣadīq", fr: "ami" },
    ],
    confusions: ["kaf"],
  },
  {
    id: "kaf",
    lettre: "ك",
    nom: "كَافْ",
    nomLatin: "kāf",
    translit: "k",
    api: "k",
    lieeApres: true,
    solaire: false,
    makhraj: "langue-voile",
    sifat: ["hams", "shidda", "istifal", "infitah", "ismat"],
    commeEn: "Le « k » de « kilo ».",
    geste: ["Colle l'arrière de la langue contre le voile du palais.", "Ferme le passage, sans faire vibrer la gorge.", "Relâche avec un léger souffle."],
    conseil: "Garde-le clair et léger : c'est le qāf (ق) qui est profond et lourd.",
    exemples: [
      { ar: "كِتَابٌ", translit: "kitāb", fr: "livre" },
      { ar: "مَكْتَبٌ", translit: "maktab", fr: "bureau" },
      { ar: "سَمَكٌ", translit: "samak", fr: "poisson" },
    ],
    confusions: ["qaf"],
  },
  {
    id: "lam",
    lettre: "ل",
    nom: "لَامْ",
    nomLatin: "lām",
    translit: "l",
    api: "l",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bord-avant",
    sifat: ["jahr", "tawassut", "istifal", "infitah", "idhlaq", "inhiraf"],
    commeEn: "Le « l » de « lune ».",
    geste: ["Pose l'avant de la langue contre la gencive du haut.", "Fais vibrer la gorge : l'air passe par les côtés de la langue.", "Le son peut durer."],
    conseil: "Facile pour un francophone. Dans le nom d'Allah (اللّٰه), après une fatha ou une damma, il devient lourd et plein.",
    exemples: [
      { ar: "لَيْلٌ", translit: "layl", fr: "nuit" },
      { ar: "قَلَمٌ", translit: "qalam", fr: "stylo, calame" },
      { ar: "جَمَلٌ", translit: "jamal", fr: "chameau" },
    ],
  },
  {
    id: "mim",
    lettre: "م",
    nom: "مِيمْ",
    nomLatin: "mīm",
    translit: "m",
    api: "m",
    lieeApres: true,
    solaire: false,
    makhraj: "levres",
    sifat: ["jahr", "tawassut", "istifal", "infitah", "idhlaq", "ghunna"],
    commeEn: "Le « m » de « maman ».",
    geste: ["Ferme les deux lèvres.", "Fais vibrer la gorge et laisse l'air passer par le nez.", "Avec une chadda (مّ), tiens la résonance du nez deux temps."],
    conseil: "Facile pour un francophone. Sa résonance nasale (ghunna) s'entend surtout quand il est doublé : أُمِّي.",
    exemples: [
      { ar: "مَاءٌ", translit: "māʾ", fr: "eau" },
      { ar: "قَمَرٌ", translit: "qamar", fr: "lune" },
      { ar: "قَلَمٌ", translit: "qalam", fr: "stylo, calame" },
    ],
  },
  {
    id: "nun",
    lettre: "ن",
    nom: "نُونْ",
    nomLatin: "nūn",
    translit: "n",
    api: "n",
    lieeApres: true,
    solaire: true,
    makhraj: "langue-bout-gencive",
    sifat: ["jahr", "tawassut", "istifal", "infitah", "idhlaq", "ghunna"],
    commeEn: "Le « n » de « nuit ».",
    geste: ["Pose le bout de la langue contre la gencive du haut.", "Fais vibrer la gorge et laisse l'air passer par le nez.", "Avec une chadda (نّ), tiens la résonance du nez deux temps."],
    conseil: "Facile pour un francophone. Le tanwīn (ـٌ ـٍ ـً) est un nūn qu'on entend sans l'écrire : كِتَابٌ se dit « kitābun ».",
    exemples: [
      { ar: "نُورٌ", translit: "nūr", fr: "lumière" },
      { ar: "جَنَّةٌ", translit: "janna", fr: "jardin, paradis" },
      { ar: "لَوْنٌ", translit: "lawn", fr: "couleur" },
    ],
  },
  {
    id: "ha",
    lettre: "ه",
    nom: "هَا",
    nomLatin: "hā",
    nomComplet: { ar: "هَاءٌ", latin: "hāʾ" },
    translit: "h",
    api: "h",
    lieeApres: true,
    solaire: false,
    makhraj: "gorge-fond",
    sifat: ["hams", "rakhawa", "istifal", "infitah", "ismat"],
    commeEn: "Le « h » anglais de « hello », toujours prononcé.",
    geste: ["Ouvre la gorge tout en bas, au niveau des cordes vocales.", "Expire doucement, sans vibration ni frottement.", "En fin de mot aussi, on l'entend."],
    conseil: "Le français ne prononce jamais son « h » : l'arabe, toujours. Il est doux et léger, contrairement au ḥāʾ (ح), serré.",
    exemples: [
      { ar: "هِلَالٌ", translit: "hilāl", fr: "croissant de lune" },
      { ar: "نَهْرٌ", translit: "nahr", fr: "fleuve" },
      { ar: "وَجْهٌ", translit: "wajh", fr: "visage" },
    ],
    confusions: ["hha", "hamza"],
  },
  {
    id: "waw",
    lettre: "و",
    nom: "وَاوْ",
    nomLatin: "wāw",
    translit: "w / ū",
    api: "w, uː",
    lieeApres: false,
    solaire: false,
    makhraj: "levres",
    sifat: ["jahr", "rakhawa", "istifal", "infitah", "ismat", "lin"],
    commeEn: "Le « w » de « oui » ; après une damma, le « ou » long de « four ».",
    geste: ["Arrondis les lèvres en avant, sans les fermer.", "Lève l'arrière de la langue vers le voile.", "Fais vibrer la gorge : « w », ou « ou » tenu deux temps (نُورٌ)."],
    conseil: "Consonne (وَلَدٌ) ou voyelle longue (نُورٌ) : la damma avant lui le dit. Il ne se lie jamais à la lettre suivante.",
    exemples: [
      { ar: "وَرْدَةٌ", translit: "warda", fr: "rose, fleur" },
      { ar: "يَوْمٌ", translit: "yawm", fr: "jour" },
      { ar: "دَلْوٌ", translit: "dalw", fr: "seau" },
    ],
  },
  {
    id: "ya",
    lettre: "ي",
    nom: "يَا",
    nomLatin: "yā",
    nomComplet: { ar: "يَاءٌ", latin: "yāʾ" },
    translit: "y / ī",
    api: "j, iː",
    lieeApres: true,
    solaire: false,
    makhraj: "langue-milieu",
    sifat: ["jahr", "rakhawa", "istifal", "infitah", "ismat", "lin"],
    commeEn: "Le « y » de « yeux » ; après une kasra, le « i » long de « lire ».",
    geste: ["Monte le milieu de la langue vers le palais dur, sans le toucher.", "Fais vibrer la gorge : l'air glisse.", "Consonne « y », ou « i » tenu deux temps (كَبِيرٌ)."],
    conseil: "Consonne (يَدٌ) ou voyelle longue (كَبِيرٌ) : la kasra avant lui le dit. En fin de mot, ses deux points le distinguent de l'alif maqsūra (ى).",
    exemples: [
      { ar: "يَدٌ", translit: "yad", fr: "main" },
      { ar: "بَيْتٌ", translit: "bayt", fr: "maison" },
      { ar: "كُرْسِيٌّ", translit: "kursī", fr: "chaise" },
    ],
  },
  {
    id: "hamza",
    lettre: "ء",
    nom: "هَمْزَة",
    nomLatin: "hamza",
    translit: "ʾ",
    api: "ʔ",
    lieeApres: false,
    solaire: false,
    makhraj: "gorge-fond",
    sifat: ["jahr", "shidda", "istifal", "infitah", "ismat"],
    commeEn: "Le petit arrêt de la gorge entre les deux « a » de « Ah ! Ah ! », ou au début de « Ah ! » dit d'un coup sec.",
    geste: ["Ferme net les cordes vocales, tout au fond de la gorge.", "Arrête l'air un instant.", "Relâche d'un coup sur la voyelle."],
    conseil: "Ce n'est pas une voyelle mais une vraie consonne, qui s'écrit sur un support : أ إ (alif), ؤ (wāw), ئ (yāʾ sans points), ou seule (ء). Ne l'oublie pas en milieu de mot : سَأَلَ (demander) n'est pas سَعَلَ (tousser).",
    exemples: [
      { ar: "أَبٌ", translit: "ab", fr: "père" },
      { ar: "سُؤَالٌ", translit: "suʾāl", fr: "question" },
      { ar: "مَاءٌ", translit: "māʾ", fr: "eau" },
    ],
    confusions: ["ayn", "ha"],
  },
];

export const lettreDe = (id: string) => LETTRES.find((l) => l.id === id);

/* ---------- Les formes : isolée, début, milieu, fin ---------- */

const TATWIL = "ـ";
/** Les quatre formes d'une lettre, dessinées avec le trait d'union arabe (tatwīl). */
/** Le nom de la lettre tel qu'on le cite, sans tanwīn (قَاف, أَلِف, هَمْزَة) : la voix le dit à la pause. */
export const nomCite = (l: Pick<Lettre, "nom">) => l.nom.normalize("NFC").replace(/[\u064B-\u064D]$/, "");

export function formes(l: Pick<Lettre, "lettre" | "lieeApres" | "id">): { isolee: string; debut: string; milieu: string; fin: string } {
  // La hamza seule ne se lie à rien : une seule forme.
  if (l.id === "hamza") return { isolee: l.lettre, debut: l.lettre, milieu: l.lettre, fin: l.lettre };
  if (!l.lieeApres) return { isolee: l.lettre, debut: l.lettre, milieu: TATWIL + l.lettre, fin: TATWIL + l.lettre };
  return { isolee: l.lettre, debut: l.lettre + TATWIL, milieu: TATWIL + l.lettre + TATWIL, fin: TATWIL + l.lettre };
}

/* ---------- Les signes (harakat et autres) ---------- */

export type IdSigne = "fatha" | "kasra" | "damma" | "soukoun" | "chadda" | "tanwin" | "madd" | "madda" | "wasla" | "marbouta" | "maqsoura" | "lamalif";

export type Signe = {
  id: IdSigne;
  /** Le signe posé sur une lettre (bāʾ par défaut) pour le montrer. */
  montre: string;
  /** Ce que la voix dit pour le faire entendre, quand le signe seul ne se prononce pas (sinon : montre). */
  dit?: string;
  nom: string;
  nomLatin: string;
  son: string;
  explication: string;
  exemples: Exemple[];
};

export const SIGNES: Signe[] = [
  { id: "fatha", montre: "بَ", nom: "فَتْحَةٌ", nomLatin: "fatha", son: "« a » bref", explication: "Un petit trait oblique au-dessus de la lettre : on prononce la lettre suivie d'un « a » bref. Après une lettre lourde (خ ص ض غ ط ق ظ), ce « a » devient plein et sombre, comme dans « pâte », sans jamais devenir « o » ; le rāʾ et le lām du nom d'Allah peuvent aussi l'épaissir.", exemples: [{ ar: "كَتَبَ", translit: "kataba", fr: "il a écrit" }, { ar: "جَلَسَ", translit: "jalasa", fr: "il s'est assis" }] },
  { id: "kasra", montre: "بِ", nom: "كَسْرَةٌ", nomLatin: "kasra", son: "« i » bref", explication: "Un petit trait oblique sous la lettre : on prononce la lettre suivie d'un « i » bref.", exemples: [{ ar: "بِنْتٌ", translit: "bint", fr: "fille" }, { ar: "مِنْ", translit: "min", fr: "de, depuis" }] },
  { id: "damma", montre: "بُ", nom: "ضَمَّةٌ", nomLatin: "ḍamma", son: "« ou » bref", explication: "Un petit wāw au-dessus de la lettre : on prononce la lettre suivie d'un « ou » bref, les lèvres arrondies.", exemples: [{ ar: "كُتُبٌ", translit: "kutub", fr: "livres" }, { ar: "قُلْ", translit: "qul", fr: "dis !" }] },
  { id: "soukoun", montre: "بْ", nom: "سُكُونٌ", nomLatin: "sukūn", son: "pas de voyelle", explication: "Un petit rond au-dessus de la lettre : la lettre se prononce seule, sans voyelle, et ferme la syllabe d'avant. Les lettres ق ط ب ج د y rebondissent (qalqala). Un mot ne commence jamais par un soukoun. Dans le muṣḥaf, il a souvent la forme d'un petit rond ouvert (ـۡ).", exemples: [{ ar: "بَيْتٌ", translit: "bayt", fr: "maison" }, { ar: "مَسْجِدٌ", translit: "masjid", fr: "mosquée" }] },
  { id: "chadda", montre: "بّ", nom: "شَدَّةٌ", nomLatin: "shadda", son: "lettre doublée", explication: "Un petit « w » couché au-dessus de la lettre : elle est doublée, on la tient deux fois plus longtemps (la première sans voyelle, la seconde avec). La voyelle se met avec elle : بَّ بِّ بُّ.", exemples: [{ ar: "حُبٌّ", translit: "ḥubb", fr: "amour" }, { ar: "مُعَلِّمٌ", translit: "muʿallim", fr: "enseignant" }] },
  { id: "tanwin", montre: "بٌ", nom: "تَنْوِينٌ", nomLatin: "tanwīn", son: "« -oun », « -in », « -an »", explication: "La voyelle doublée sur la dernière lettre d'un nom indéfini : ـٌ « -un », ـٍ « -in », ـً « -an » (avec un alif en plus : كِتَابًا). C'est un nūn qu'on entend sans l'écrire ; il disparaît quand le nom prend l'article. Il n'est jamais qu'à la fin d'un nom, et sur la tāʾ marbūṭa (ـةً) on n'écrit pas l'alif.", exemples: [{ ar: "كِتَابٌ", translit: "kitābun", fr: "un livre" }, { ar: "بَيْتًا", translit: "baytan", fr: "une maison (complément)" }] },
  { id: "madd", montre: "بَا بُو بِي", nom: "مَدٌّ", nomLatin: "madd", son: "voyelle longue", explication: "Une voyelle suivie de sa lettre de prolongation s'allonge à deux temps : fatha + alif = « ā », damma + wāw = « ū », kasra + yāʾ = « ī ».", exemples: [{ ar: "نُورٌ", translit: "nūr", fr: "lumière" }, { ar: "كَبِيرٌ", translit: "kabīr", fr: "grand" }] },
  { id: "madda", montre: "آ", dit: "آمَنَ", nom: "مَدَّةٌ", nomLatin: "madda", son: "« ʾā »", explication: "Le trait ondulé sur l'alif (آ) : une hamza suivie d'un « ā » long. On l'écrit au lieu de أَا. Le muṣḥaf de Médine écrit ءَا pour le « ā » de deux temps et garde le trait ondulé pour les prolongations plus longues.", exemples: [{ ar: "قُرْآنٌ", translit: "qurʾān", fr: "Coran" }, { ar: "آمَنَ", translit: "āmana", fr: "il a cru" }] },
  { id: "wasla", montre: "ٱ", dit: "بِسْمِ اللَّهِ", nom: "أَلِفُ الْوَصْلِ", nomLatin: "alif al-waṣl", son: "muet quand on enchaîne", explication: "L'alif de liaison, au début de l'article et de certains mots (اِسْمٌ، اِبْنٌ) : il se prononce en début de phrase, mais disparaît quand on enchaîne avec le mot d'avant. Les muṣḥafs l'écrivent ٱ, un alif surmonté d'une petite tête de ṣād, pour le distinguer de l'alif de la hamza.", exemples: [{ ar: "بِسْمِ اللّٰهِ", translit: "bismi llāh", fr: "au nom d'Allah" }, { ar: "فِي الْبَيْتِ", translit: "fī l-bayt", fr: "dans la maison" }] },
  { id: "marbouta", montre: "ة", dit: "مَدْرَسَة", nom: "تَاءٌ مَرْبُوطَةٌ", nomLatin: "tāʾ marbūṭa", son: "« a » (ou « t » en liaison)", explication: "Le « tāʾ noué », marque habituelle du féminin, toujours en fin de mot : on dit « -a » (avec un hāʾ à peine soufflé : « madrasah ») à la pause, « -at » quand on enchaîne (مَدْرَسَةُ الْبَنَاتِ : madrasatu l-banāt). Elle s'accroche à la lettre d'avant (ـة) ou reste seule (ة) selon cette lettre.", exemples: [{ ar: "مَدْرَسَةٌ", translit: "madrasa", fr: "école" }, { ar: "شَجَرَةٌ", translit: "shajara", fr: "arbre" }] },
  { id: "maqsoura", montre: "ى", dit: "عَلَى", nom: "أَلِفٌ مَقْصُورَةٌ", nomLatin: "alif maqṣūra", son: "« ā » long", explication: "Un yāʾ sans points, en fin de mot, qui se prononce comme un alif : « ā ». Le muṣḥaf écrit aussi sans points certains yāʾ qui se lisent « ī » (ٱلَّذِى) : la voyelle d'avant, kasra ou fatha, dit lequel.", exemples: [{ ar: "عَلَى", translit: "ʿalā", fr: "sur" }, { ar: "مُوسَى", translit: "mūsā", fr: "Moïse" }] },
  { id: "lamalif", montre: "لا", dit: "لَا", nom: "لَامُ أَلِفٍ", nomLatin: "lām-alif", son: "« lā »", explication: "Le lām suivi d'un alif s'écrit toujours avec cette ligature : لا. On la lit « lā ». Après une lettre qui ne se lie pas (ا د ذ ر ز و), la ligature reste seule ; après les autres, elle s'y accroche (سَلَامٌ).", exemples: [{ ar: "لَا", translit: "lā", fr: "non" }, { ar: "سَلَامٌ", translit: "salām", fr: "paix" }] },
];

export const signeDe = (id: string) => SIGNES.find((s) => s.id === id);

/* ---------- Les paires qui trompent l'oreille d'un francophone ---------- */

export type Paire = { lettres: [IdLettre, IdLettre]; mots: [Exemple, Exemple]; astuce: string };

export const PAIRES: Paire[] = [
  { lettres: ["hha", "ha"], mots: [{ ar: "حَرَمٌ", translit: "ḥaram", fr: "sanctuaire" }, { ar: "هَرَمٌ", translit: "haram", fr: "pyramide" }], astuce: "ḥ serre le milieu de la gorge ; h souffle doucement tout en bas." },
  { lettres: ["ayn", "hamza"], mots: [{ ar: "عَلِمَ", translit: "ʿalima", fr: "il a su" }, { ar: "أَلِمَ", translit: "alima", fr: "il a souffert" }], astuce: "ʿayn est une voix étranglée qui dure ; la hamza est un arrêt net." },
  { lettres: ["ayn", "hamza"], mots: [{ ar: "سَعَلَ", translit: "saʿala", fr: "il a toussé" }, { ar: "سَأَلَ", translit: "saʾala", fr: "il a demandé" }], astuce: "Écoute le milieu du mot : gorge serrée (ʿ) ou coupure (ʾ) ?" },
  { lettres: ["qaf", "kaf"], mots: [{ ar: "قَلْبٌ", translit: "qalb", fr: "cœur" }, { ar: "كَلْبٌ", translit: "kalb", fr: "chien" }], astuce: "Le qāf vient du fond, contre la luette, et assombrit la voyelle." },
  { lettres: ["sad", "sin"], mots: [{ ar: "صَيْفٌ", translit: "ṣayf", fr: "été" }, { ar: "سَيْفٌ", translit: "sayf", fr: "épée" }], astuce: "Avec ṣād, la voyelle qui suit sonne sombre." },
  { lettres: ["tta", "ta"], mots: [{ ar: "طِينٌ", translit: "ṭīn", fr: "argile" }, { ar: "تِينٌ", translit: "tīn", fr: "figues" }], astuce: "Le ṭāʾ est lourd, la langue en couvercle ; le tāʾ est léger." },
  { lettres: ["dad", "dal"], mots: [{ ar: "ضَلَّ", translit: "ḍalla", fr: "il s'est égaré" }, { ar: "دَلَّ", translit: "dalla", fr: "il a indiqué" }], astuce: "Le ḍād est lourd et s'étire ; le dāl est bref et clair." },
  { lettres: ["dha", "dhal"], mots: [{ ar: "ظَلَّ", translit: "ẓalla", fr: "il est resté" }, { ar: "ذَلَّ", translit: "dhalla", fr: "il a été humilié" }], astuce: "Même place de la langue ; le ẓāʾ creuse la langue et assombrit la voyelle." },
  { lettres: ["dhal", "zay"], mots: [{ ar: "ذَلَّ", translit: "dhalla", fr: "il a été humilié" }, { ar: "زَلَّ", translit: "zalla", fr: "il a glissé" }], astuce: "Pour le dhāl, la langue touche la pointe des dents ; pour le zāy, elle reste derrière." },
  { lettres: ["tha", "sin"], mots: [{ ar: "ثَمَرٌ", translit: "thamar", fr: "fruits" }, { ar: "سَمَرٌ", translit: "samar", fr: "veillée" }], astuce: "Le thāʾ se dit la langue entre les dents, comme « think »." },
  { lettres: ["kha", "hha"], mots: [{ ar: "خَالٌ", translit: "khāl", fr: "oncle maternel" }, { ar: "حَالٌ", translit: "ḥāl", fr: "état" }], astuce: "Le khāʾ racle contre le voile du palais ; le ḥāʾ souffle de la gorge, sans racler." },
  { lettres: ["ta", "tha"], mots: [{ ar: "تَابَ", translit: "tāba", fr: "il s'est repenti" }, { ar: "ثَابَ", translit: "thāba", fr: "il est revenu" }], astuce: "Le tāʾ ferme et relâche ; le thāʾ laisse filer l'air entre les dents." },
  { lettres: ["dal", "dhal"], mots: [{ ar: "دَلِيلٌ", translit: "dalīl", fr: "preuve, guide" }, { ar: "ذَلِيلٌ", translit: "dhalīl", fr: "humilié" }], astuce: "Le dāl est un « d » ; le dhāl est le « th » de « this »." },
  { lettres: ["hamza", "ha"], mots: [{ ar: "أَمَّ", translit: "amma", fr: "il a dirigé (la prière)" }, { ar: "هَمَّ", translit: "hamma", fr: "il s'est soucié" }], astuce: "La hamza coupe net ; le hāʾ laisse passer un souffle." },
];

/* ---------- Le parcours : les lettres par familles de formes ---------- */

export type LeconAlphabet = { id: string; titre: string; lettres: IdLettre[]; signes?: IdSigne[]; idee: string };

export const PARCOURS_ALPHABET: LeconAlphabet[] = [
  { id: "1", titre: "Le bateau et ses points", lettres: ["alif", "ba", "ta", "tha"], signes: ["fatha"], idee: "Une même barque (ٮ), et les points font la lettre : un dessous (ب), deux dessus (ت), trois dessus (ث). Le alif, un simple trait, allonge le « a »." },
  { id: "2", titre: "Les trois crochets", lettres: ["jim", "hha", "kha"], signes: ["kasra"], idee: "Un même crochet : un point dedans (ج), rien (ح), un point dessus (خ). Deux d'entre eux viennent de la gorge." },
  { id: "3", titre: "Les lettres qui ne tendent pas la main", lettres: ["dal", "dhal", "ra", "zay"], signes: ["damma"], idee: "Elles se lient à la lettre d'avant, jamais à celle d'après : après elles, le mot se coupe." },
  { id: "4", titre: "Les dents qui sifflent", lettres: ["sin", "shin", "sad", "dad"], signes: ["soukoun"], idee: "Trois dents (س), trois dents et trois points (ش) ; puis la boucle des lettres lourdes (ص ض)." },
  { id: "5", titre: "Les lettres lourdes et la gorge", lettres: ["tta", "dha", "ayn", "ghayn"], signes: ["chadda"], idee: "Deux lettres couvertes (ط ظ), la langue en couvercle ; et les deux sons de la gorge (ع غ) qu'il faut apprendre à serrer." },
  { id: "6", titre: "Les boucles et les crochets", lettres: ["fa", "qaf", "kaf", "lam"], signes: ["tanwin"], idee: "Un rond et un point (ف), un rond et deux points (ق) ; puis le kāf et le lām, si fréquents." },
  { id: "7", titre: "Les dernières lettres", lettres: ["mim", "nun", "ha", "waw", "ya"], signes: ["madd"], idee: "Le mīm et le nūn qui chantent par le nez, le hāʾ qui souffle, et le wāw et le yāʾ, à la fois consonnes et voyelles longues." },
  { id: "8", titre: "La hamza et les formes spéciales", lettres: ["hamza"], signes: ["madda", "wasla", "marbouta", "maqsoura", "lamalif"], idee: "La hamza et ses supports, l'alif de liaison, la tāʾ marbūṭa du féminin, l'alif maqsūra et la ligature lām-alif." },
];

/** L'identifiant d'une lettre comme carte de révision (progrès rangé avec celui de l'arabe). */
export const carteLettre = (id: IdLettre) => `ar:lettre:${id}`;
