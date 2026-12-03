import type { Cours } from "../types";

/* Le Polyglotte, arabe : l'explication des leçons de conjugaison ajoutées (palier « a »). */
export const COURS: Record<string, Cours> = {
  "ar-voyelle-inaccompli": {
    regle: "À l'inaccompli, le préfixe (يَـ تَـ أَ نَـ) et la terminaison de personne sont partout les mêmes. Une seule chose varie d'un verbe à l'autre : la voyelle de la deuxième lettre de la racine, qui peut être une damma (يَكْتُبُ), une kasra (يَجْلِسُ) ou une fatha (يَفْتَحُ). Cette voyelle ne se devine pas à coup sûr : on l'apprend avec le verbe, et tout bon dictionnaire la note à côté du passé. Deux indices aident : un passé en فَعِلَ (kasra au milieu) donne presque toujours la fatha au présent, et une lettre de gorge (ء ه ع ح غ خ) dans la racine fait souvent penser à la fatha.",
    forme: [
      {
        nom: "Damma ـُ",
        modele: "يَفْعُلُ : le plus fréquent",
        exemple: "[a:يَ][r:كْ][x:تُ][r:بُ] · [a:يَ][r:خْ][x:رُ][r:جُ] · [a:يَ][r:دْ][x:رُ][r:سُ]",
      },
      {
        nom: "Kasra ـِ",
        modele: "يَفْعِلُ",
        exemple: "[a:يَ][r:جْ][x:لِ][r:سُ] · [a:يَ][r:رْ][x:جِ][r:عُ] · [a:يَ][r:نْ][x:زِ][r:لُ]",
      },
      {
        nom: "Fatha ـَ",
        modele: "يَفْعَلُ : passés en فَعِلَ et verbes de gorge",
        exemple: "[a:يَ][r:فْ][x:تَ][r:حُ] · [a:يَ][r:شْ][x:رَ][r:بُ] · [a:يَ][r:ذْ][x:هَ][r:بُ]",
      },
    ],
    usages: [
      {
        quand: "Un verbe de mouvement",
        en: "[a:يَ][r:رْ][x:جِ][r:عُ] الْأَوْلَادُ مِنَ الْمَدْرَسَةِ.",
        fr: "Les enfants rentrent de l'école.",
      },
      {
        quand: "Un verbe du quotidien",
        en: "[a:يَ][r:شْ][x:رَ][r:بُ] الطِّفْلُ الْحَلِيبَ.",
        fr: "L'enfant boit du lait.",
      },
      {
        quand: "Un verbe d'étude, avec le préfixe de « elle »",
        en: "[a:تَ][r:دْ][x:رُ][r:سُ] الْبِنْتُ الْعَرَبِيَّةَ.",
        fr: "La fille étudie l'arabe.",
      },
    ],
    francais: "Le français a le même genre de caprice : on apprend « je prends, nous prenons, ils prennent » avec le verbe, sans règle qui les relie. L'arabe est bien plus sage : il n'y a que trois voyelles possibles, donc trois choix à mémoriser par verbe. Et cette voyelle ne touche ni le préfixe ni la terminaison : tout ce que tu as déjà appris sur يَـ تَـ أَ نَـ reste valable.",
    pieges: [
      {
        faux: "[x:يَجْلُسُ] الْوَلَدُ هُنَا.",
        juste: "[a:يَ][r:جْ][x:لِ][r:سُ] الْوَلَدُ هُنَا.",
        pourquoi: "On ne copie pas la damma de يَكْتُبُ : جَلَسَ demande la kasra.",
      },
      {
        faux: "[x:يَشْرُبُ] الطِّفْلُ الْمَاءَ.",
        juste: "[a:يَ][r:شْ][x:رَ][r:بُ] الطِّفْلُ الْمَاءَ.",
        pourquoi: "Un passé en فَعِلَ (شَرِبَ) donne presque toujours la fatha au présent.",
      },
    ],
    retenir: "Apprends chaque verbe en paire, passé et présent : la voyelle du milieu de l'inaccompli (ـُ, ـِ ou ـَ) est donnée par le dictionnaire.",
  },
  "ar-verbes-creux-courants": {
    regle: "Cinq verbes se rencontrent dès les premières conversations : قَالَ (dire), كَانَ (être), نَامَ (dormir), زَارَ (rendre visite), بَاعَ (vendre). Leur base de « il » contient un alif long au milieu. Devant les terminaisons de « je, tu, nous, vous, elles » (ـتُ ـتَ ـتِ ـنَا ـتُمْ ـنَ), cet alif tombe et la lettre du milieu garde une voyelle courte : قُلْتُ, كُنْتُ, نِمْتُ, زُرْتُ, بِعْتُ. Devant ـَتْ (elle), ـَا (eux deux) et ـُوا (ils), l'alif reste : قَالَتْ, قَالُوا. Au niveau débutant, on retient simplement ces cinq verbes ; leur théorie complète (les verbes creux, الْأَجْوَفُ) viendra au niveau B2.",
    forme: [
      {
        nom: "Il, elle, ils : l'alif reste",
        modele: "base longue + ـَتْ / ـُوا",
        exemple: "[r:قَالَ] · [r:قَالَ][t:تْ] · [r:قَالُ][t:وا]",
      },
      {
        nom: "Je, tu, nous : l'alif tombe",
        modele: "voyelle courte + soukoun + ـتُ / ـتَ / ـنَا",
        exemple: "[x:قُ][r:لْ][t:تُ] · [x:قُ][r:لْ][t:تَ] · [x:قُ][r:لْ][t:نَا]",
      },
      {
        nom: "Les cinq verbes à « je »",
        modele: "damma pour قَالَ, كَانَ, زَارَ ; kasra pour نَامَ, بَاعَ",
        exemple: "[x:قُ][r:لْ][t:تُ] · [x:كُ][r:نْ][t:تُ] · [x:نِ][r:مْ][t:تُ] · [x:زُ][r:رْ][t:تُ] · [x:بِ][r:عْ][t:تُ]",
      },
      {
        nom: "كَانَ à « nous »",
        modele: "les deux nûn se fondent en un seul, à chadda",
        exemple: "[x:كُ][t:نَّا]",
      },
    ],
    usages: [
      {
        quand: "Dire ce qu'on a dit",
        en: "[x:قُ][r:لْ][t:تُ] لَهُ شُكْرًا.",
        fr: "Je lui ai dit merci.",
      },
      {
        quand: "Dire où l'on était",
        en: "[x:كُ][t:نَّا] فِي الْمَسْجِدِ.",
        fr: "Nous étions à la mosquée.",
      },
      {
        quand: "Dire ce qu'on a vendu",
        en: "[x:بِ][r:عْ][t:تُ] الْكُتُبَ الْقَدِيمَةَ.",
        fr: "J'ai vendu les vieux livres.",
      },
      {
        quand: "Une visite faite par une fille",
        en: "[r:زَارَ][t:تْ] فَاطِمَةُ جَدَّتَهَا.",
        fr: "Fatima a rendu visite à sa grand-mère.",
      },
    ],
    francais: "Le français aussi a ses verbes les plus courants irréguliers (« être », « dire » : « j'ai été », « je dis »). En arabe, l'irrégularité est moindre et suit toujours le même scénario : l'alif long tombe devant la terminaison qui commence par un soukoun. Contrairement au français, le verbe n'a pas besoin d'auxiliaire : قُلْتُ suffit pour « j'ai dit ».",
    pieges: [
      {
        faux: "[x:قَالْتُ] لَهُ شُكْرًا.",
        juste: "[x:قُ][r:لْ][t:تُ] لَهُ شُكْرًا.",
        pourquoi: "Un alif long ne peut pas précéder le soukoun de la terminaison : il tombe, et la voyelle courte le remplace.",
      },
      {
        faux: "[x:بُعْتُ] الْكِتَابَ.",
        juste: "[x:بِ][r:عْ][t:تُ] الْكِتَابَ.",
        pourquoi: "Pour بَاعَ, la voyelle courte est une kasra, pas une damma : بِعْتُ.",
      },
      {
        faux: "[x:كُنَا] فِي الْبَيْتِ.",
        juste: "[x:كُ][t:نَّا] فِي الْبَيْتِ.",
        pourquoi: "Le nûn de كَانَ et celui de « nous » se fondent en un nûn à chadda.",
      },
    ],
    retenir: "Alif long devant ـَتْ et ـُوا (قَالَتْ, قَالُوا), voyelle courte devant ـتُ, ـتَ, ـنَا (قُلْتُ, قُلْنَا) ; damma pour قُلْتُ, كُنْتُ, زُرْتُ, kasra pour نِمْتُ, بِعْتُ.",
  },
  "ar-subjonctif-an": {
    regle: "Après les particules de but أَنْ (que, de), كَيْ (pour que), لِـ (pour) et حَتَّى (jusqu'à ce que), l'inaccompli passe au subjonctif (الْمَنْصُوبُ), comme après لَنْ : la damma finale devient fatha (أَنْ يَكْتُبَ). Les terminaisons ـَانِ, ـُونَ et ـِينَ perdent leur nûn : أَنْ يَكْتُبَا, أَنْ يَكْتُبُوا, أَنْ تَكْتُبِي. Le nûn de ـْنَ (elles) est une vraie lettre du verbe et reste : أَنْ يَكْتُبْنَ. L'arabe n'ayant pas d'infinitif, « vouloir écrire » se dit « vouloir que j'écrive » : أُرِيدُ أَنْ أَكْتُبَ.",
    forme: [
      {
        nom: "Les quatre particules",
        modele: "particule + verbe à la fatha finale",
        exemple: "[a:أَنْ] [v:أَكْتُبَ] · [a:كَيْ] [v:أَكْتُبَ] · [a:لِ][v:أَكْتُبَ] · [a:حَتَّى] [v:أَكْتُبَ]",
      },
      {
        nom: "Le changement de la fin",
        modele: "damma → fatha",
        exemple: "[v:يَكْتُبُ] → [a:أَنْ] [v:يَكْتُبَ]",
      },
      {
        nom: "Le nûn qui tombe",
        modele: "ـَانِ → ـَا · ـُونَ → ـُوا · ـِينَ → ـِي",
        exemple: "[v:يَكْتُبَانِ] → [a:أَنْ] [v:يَكْتُبَا] · [v:يَكْتُبُونَ] → [a:أَنْ] [v:يَكْتُبُ][t:وا] · [v:تَكْتُبِينَ] → [a:أَنْ] [v:تَكْتُبِ][t:ي]",
      },
      {
        nom: "Le nûn qui reste",
        modele: "ـْنَ (elles) ne tombe jamais",
        exemple: "[v:يَكْتُبْنَ] → [a:أَنْ] [v:يَكْتُبْنَ]",
      },
    ],
    usages: [
      {
        quand: "Vouloir, aimer, pouvoir + un second verbe",
        en: "يُرِيدُ الْوَلَدُ [a:أَنْ] [v:يَلْعَبَ].",
        fr: "Le garçon veut jouer.",
      },
      {
        quand: "Dire le but avec لِـ",
        en: "ذَهَبْتُ إِلَى الْمَسْجِدِ [a:لِ][v:أُصَلِّيَ].",
        fr: "Je suis allé à la mosquée pour prier.",
      },
      {
        quand: "Dire le but avec كَيْ",
        en: "جَلَسْنَا [a:كَيْ] [v:نَدْرُسَ].",
        fr: "Nous nous sommes assis pour étudier.",
      },
      {
        quand: "Dire « jusqu'à ce que »",
        en: "اِنْتَظَرَتْ فَاطِمَةُ [a:حَتَّى] [v:يَخْرُجَ] الْمُعَلِّمُ.",
        fr: "Fatima a attendu jusqu'à ce que le maître sorte.",
      },
    ],
    francais: "Le français emploie l'infinitif quand le sujet est le même (« je veux écrire ») et le subjonctif quand il change (« je veux qu'il écrive »). L'arabe ne connaît que la seconde tournure, avec le même mot أَنْ dans les deux cas : أُرِيدُ أَنْ أَكْتُبَ (je veux écrire), أُرِيدُ أَنْ يَكْتُبَ (je veux qu'il écrive). La fatha finale joue le rôle du subjonctif français.",
    pieges: [
      {
        faux: "[x:أُرِيدُ أَنْ أَكْتُبُ] رِسَالَةً.",
        juste: "أُرِيدُ [a:أَنْ] [v:أَكْتُبَ] رِسَالَةً.",
        pourquoi: "Après أَنْ, la damma devient une fatha.",
      },
      {
        faux: "[x:يُرِيدُونَ أَنْ يَكْتُبُونَ] الدَّرْسَ.",
        juste: "يُرِيدُونَ [a:أَنْ] [v:يَكْتُبُ][t:وا] الدَّرْسَ.",
        pourquoi: "Le nûn de ـُونَ tombe après أَنْ, et le wâw garde son alif muet.",
      },
      {
        faux: "أُرِيدُ [x:أَنَّ] أَكْتُبَ.",
        juste: "أُرِيدُ [a:أَنْ] [v:أَكْتُبَ].",
        pourquoi: "أَنَّ, avec chadda, est une autre particule, qui se place devant un nom.",
      },
    ],
    retenir: "Après أَنْ, كَيْ, لِـ et حَتَّى : fatha à la fin du verbe, et chute du nûn de ـَانِ, ـُونَ, ـِينَ (pas celui de ـْنَ).",
  },
  "ar-qad": {
    regle: "قَدْ est une petite particule qui précède un verbe et dont le sens dépend du temps de ce verbe. Devant l'accompli, elle confirme : قَدْ كَتَبَ, « il a déjà écrit ». Avec le préfixe لَـ, elle insiste : لَقَدْ كَتَبَ, « il a bel et bien écrit, il a vraiment écrit ». Devant l'inaccompli, elle exprime la possibilité : قَدْ يَكْتُبُ, « il se peut qu'il écrive, il écrit parfois ». Elle ne change jamais la fin du verbe : la damma de l'inaccompli reste. L'usage de قَدْ avec كَانَ (« il avait déjà écrit ») est vu dans la leçon sur كَانَ.",
    forme: [
      {
        nom: "Déjà",
        modele: "قَدْ + accompli",
        exemple: "[a:قَدْ] [v:كَتَبَ] · [a:قَدْ] [v:أَكَلْتُ]",
      },
      {
        nom: "Vraiment",
        modele: "لَقَدْ + accompli",
        exemple: "[a:لَقَدْ] [v:كَتَبَ] · [a:لَقَدْ] [v:نَجَحَ]",
      },
      {
        nom: "Peut-être, parfois",
        modele: "قَدْ + inaccompli (damma inchangée)",
        exemple: "[a:قَدْ] [v:يَكْتُبُ] · [a:قَدْ] [v:أَذْهَبُ]",
      },
    ],
    usages: [
      {
        quand: "Répondre « j'ai déjà fait »",
        en: "[a:قَدْ] [v:أَكَلْتُ].",
        fr: "J'ai déjà mangé.",
      },
      {
        quand: "Insister sur un fait accompli",
        en: "[a:لَقَدْ] [v:كَبِرَ] الْوَلَدُ كَثِيرًا.",
        fr: "Le garçon a vraiment beaucoup grandi.",
      },
      {
        quand: "Une possibilité dans l'avenir",
        en: "[a:قَدْ] [v:تَنْجَحُ] فَاطِمَةُ هَذِهِ السَّنَةَ.",
        fr: "Fatima réussira peut-être cette année.",
      },
      {
        quand: "Un fait qui arrive parfois",
        en: "[a:قَدْ] [v:يَنْزِلُ] الْمَطَرُ مَسَاءً.",
        fr: "Il pleut parfois le soir.",
      },
    ],
    francais: "Le français rend « déjà » et « vraiment » par des adverbes, « il se peut que » par une tournure suivie du subjonctif. L'arabe tient tout dans un mot de deux lettres, et laisse le sens se préciser avec le verbe qui suit. Attention : pour « il se peut qu'il écrive », le français emploie le subjonctif, pas l'arabe : قَدْ n'est pas أَنْ.",
    pieges: [
      {
        faux: "[x:قَدْ يَكْتُبَ] الْوَلَدُ.",
        juste: "[a:قَدْ] [v:يَكْتُبُ] الْوَلَدُ.",
        pourquoi: "Même quand le français dit « il se peut qu'il écrive », قَدْ ne met pas le verbe au subjonctif : la damma reste.",
      },
      {
        faux: "[x:لَقَدْ يَكْتُبُ] الْوَلَدُ.",
        juste: "[a:لَقَدْ] [v:كَتَبَ] الْوَلَدُ.",
        pourquoi: "لَقَدْ s'emploie en principe avec l'accompli, pour dire « vraiment ».",
      },
    ],
    retenir: "قَدْ + accompli = déjà ; لَقَدْ + accompli = vraiment ; قَدْ + inaccompli = peut-être, parfois.",
  },
  "ar-six-portes": {
    regle: "Pour les verbes de trois lettres, les voyelles du milieu au passé et au présent se combinent de six façons, les « six portes » (أَبْوَابُ الْفِعْلِ). Avec un passé en فَعَلَ (fatha), le présent peut avoir la damma (porte 1), la kasra (porte 2) ou la fatha (porte 3). Avec un passé en فَعِلَ (kasra), le présent a la fatha (porte 4, très fréquente) ou, rarement, la kasra (porte 6). Avec un passé en فَعُلَ (damma, verbes de qualité), le présent est toujours à la damma (porte 5). Chaque verbe appartient à une porte, qu'on retient avec lui.",
    forme: [
      {
        nom: "Porte 1 : فَعَلَ يَفْعُلُ",
        modele: "كَتَبَ, دَخَلَ, خَرَجَ",
        exemple: "[r:كَتَبَ] → [a:يَ][r:كْ][x:تُ][r:بُ]",
      },
      {
        nom: "Porte 2 : فَعَلَ يَفْعِلُ",
        modele: "جَلَسَ, ضَرَبَ, رَجَعَ",
        exemple: "[r:جَلَسَ] → [a:يَ][r:جْ][x:لِ][r:سُ]",
      },
      {
        nom: "Porte 3 : فَعَلَ يَفْعَلُ",
        modele: "فَتَحَ, ذَهَبَ, سَأَلَ",
        exemple: "[r:فَتَحَ] → [a:يَ][r:فْ][x:تَ][r:حُ]",
      },
      {
        nom: "Porte 4 : فَعِلَ يَفْعَلُ",
        modele: "شَرِبَ, فَهِمَ, لَعِبَ",
        exemple: "[r:شَرِبَ] → [a:يَ][r:شْ][x:رَ][r:بُ]",
      },
      {
        nom: "Porte 5 : فَعُلَ يَفْعُلُ",
        modele: "كَبُرَ, حَسُنَ, صَغُرَ (qualités)",
        exemple: "[r:كَبُرَ] → [a:يَ][r:كْ][x:بُ][r:رُ]",
      },
      {
        nom: "Porte 6 : فَعِلَ يَفْعِلُ",
        modele: "حَسِبَ (rare ; on dit aussi يَحْسَبُ)",
        exemple: "[r:حَسِبَ] → [a:يَ][r:حْ][x:سِ][r:بُ]",
      },
    ],
    usages: [
      {
        quand: "Un verbe très courant de la porte 4",
        en: "[a:يَ][r:فْ][x:هَ][r:مُ] الطَّالِبُ الدَّرْسَ.",
        fr: "L'étudiant comprend la leçon.",
      },
      {
        quand: "Une qualité (porte 5)",
        en: "[a:يَ][r:كْ][x:بُ][r:رُ] الْوَلَدُ كُلَّ يَوْمٍ.",
        fr: "Le garçon grandit chaque jour.",
      },
      {
        quand: "Un verbe de la porte 3",
        en: "[a:تَ][r:فْ][x:تَ][r:حُ] فَاطِمَةُ النَّافِذَةَ.",
        fr: "Fatima ouvre la fenêtre.",
      },
    ],
    francais: "Le français range ses verbes en trois groupes selon leur terminaison (-er, -ir, -re). L'arabe range les siens selon la voyelle, ce qui donne six portes. L'idée ressemble à celle des groupes français : une fois qu'on sait à quelle porte appartient un verbe, on connaît tout son présent. Mais, comme en français, il faut apprendre la porte de chaque verbe, avec lui.",
    pieges: [
      {
        faux: "[x:يَكْبَرُ] الْوَلَدُ كُلَّ يَوْمٍ.",
        juste: "[a:يَ][r:كْ][x:بُ][r:رُ] الْوَلَدُ كُلَّ يَوْمٍ.",
        pourquoi: "Un passé en فَعُلَ (كَبُرَ) n'a qu'un présent possible : la damma.",
      },
      {
        faux: "[x:يَدْخَلُ] الرَّجُلُ الْبَيْتَ.",
        juste: "[a:يَ][r:دْ][x:خُ][r:لُ] الرَّجُلُ الْبَيْتَ.",
        pourquoi: "Le khâ est une lettre de gorge et fait penser à la fatha, mais دَخَلَ appartient à la porte 1.",
      },
    ],
    retenir: "Six portes : فَعَلَ يَفْعُلُ، يَفْعِلُ، يَفْعَلُ ; فَعِلَ يَفْعَلُ، يَفْعِلُ ; فَعُلَ يَفْعُلُ. 3 + 2 + 1 = 6.",
  },
  "ar-pronoms-complements": {
    regle: "Les pronoms compléments (« le, la, vous, me ») s'attachent à la fin du verbe, dans le même mot : ـنِي (moi), ـنَا (nous), ـكَ (toi, garçon), ـكِ (toi, fille), ـكُمْ (vous), ـهُ (lui, le), ـهَا (elle, la), ـهُمْ (eux). Ils se placent après la terminaison de personne : كَتَبْتُهُ (j'ai écrit cela). Devant « moi », on intercale un nûn de protection (نُونُ الْوِقَايَةِ) : يُحِبُّنِي, سَاعِدْنِي. Si le verbe finit par ـُوا, l'alif muet tombe : كَتَبُوا + هُ = كَتَبُوهُ.",
    forme: [
      {
        nom: "À l'accompli",
        modele: "verbe + terminaison + pronom",
        exemple: "[v:كَتَبْ][t:تُ][o:هُ] · [v:كَتَبَ][o:هَا] · [v:رَأَيْ][t:تُ][o:كُمْ]",
      },
      {
        nom: "À l'inaccompli",
        modele: "verbe + pronom",
        exemple: "[v:يُحِبُّ][o:هَا] · [v:تُحِبُّ][o:كَ] · [v:نُحِبُّ][o:هُمْ]",
      },
      {
        nom: "Avec « moi »",
        modele: "verbe + nûn de protection + ي",
        exemple: "[v:يُحِبُّ][x:نِ][o:ي] · [v:سَاعَدَ][x:نِ][o:ي] · [v:سَاعِدْ][x:نِ][o:ي]",
      },
      {
        nom: "Verbe en ـُوا",
        modele: "l'alif muet tombe devant le pronom",
        exemple: "[v:كَتَبُ][t:وا] → [v:كَتَبُ][t:و][o:هُ]",
      },
    ],
    usages: [
      {
        quand: "Dire qui on aime",
        en: "[v:يُحِبُّ][o:هَا] أَحْمَدُ.",
        fr: "Ahmed l'aime (elle).",
      },
      {
        quand: "Dire qu'on a vu des gens",
        en: "[v:رَأَيْ][t:تُ][o:كُمْ] فِي الْمَسْجِدِ.",
        fr: "Je vous ai vus à la mosquée.",
      },
      {
        quand: "Demander de l'aide",
        en: "[v:سَاعِدْ][x:نِ][o:ي] يَا أَخِي.",
        fr: "Aide-moi, mon frère.",
      },
      {
        quand: "Un pluriel suivi d'un pronom",
        en: "الْأَوْلَادُ [v:كَتَبُ][t:و][o:هُ] أَمْسِ.",
        fr: "Les garçons l'ont écrit.",
      },
    ],
    francais: "En français, le pronom complément se place avant le verbe : « je le vois », « il m'aime ». En arabe, c'est l'inverse : il se colle après, en un seul mot, et il n'y a pas d'espace. Le nûn de protection n'a pas d'équivalent français ; il évite seulement que la voyelle finale du verbe soit confondue avec celle du pronom ـي.",
    pieges: [
      {
        faux: "[x:يُحِبُّي] أَبِي.",
        juste: "[v:يُحِبُّ][x:نِ][o:ي] أَبِي.",
        pourquoi: "Devant « moi », un verbe prend toujours le nûn de protection : يُحِبُّنِي.",
      },
      {
        faux: "[x:كَتَبُواهُ] الْأَوْلَادُ.",
        juste: "[v:كَتَبُ][t:و][o:هُ].",
        pourquoi: "L'alif muet de ـُوا ne s'écrit plus quand un pronom s'attache : كَتَبُوهُ.",
      },
    ],
    retenir: "Le pronom se colle derrière le verbe ; devant « moi », nûn de protection (يُحِبُّنِي) ; devant le pronom, ـُوا perd son alif (كَتَبُوهُ).",
  },
};
