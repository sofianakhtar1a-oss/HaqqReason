import type { Cours } from "../types";

/* Le Truchement, arabe : l'explication des leçons de conjugaison B1 et B2. */
export const COURS: Record<string, Cours> = {
  "ar-forme-2-3": {
    regle:
      "À partir d'une même racine, l'arabe fabrique des verbes de sens voisin en changeant le moule. La forme II (فَعَّلَ) double la 2e radicale par une chadda : elle intensifie ou rend causatif (دَرَسَ, il a étudié ; دَرَّسَ, il a enseigné). La forme III (فَاعَلَ) allonge la 1re voyelle par un alif : elle dit que l'action vise quelqu'un ou se fait avec quelqu'un (سَاعَدَ, il a aidé quelqu'un). Aux deux formes, l'inaccompli prend le préfixe يُ (damma) et une kasra devant la dernière radicale : يُفَعِّلُ, يُفَاعِلُ.",
    forme: [
      { nom: "Forme II : accompli", modele: "فَعَّلَ", exemple: "[v:دَرَّسَ] [s:الْمُعَلِّمُ] الطُّلَّابَ." },
      { nom: "Forme II : inaccompli", modele: "يُفَعِّلُ", exemple: "[s:الْمُعَلِّمُ] [a:يُ][r:دَرِّسُ] الطُّلَّابَ." },
      { nom: "Forme II : maṣdar", modele: "تَفْعِيلٌ", exemple: "[n:التَّدْرِيسُ] [j:مُمْتِعٌ]." },
      { nom: "Forme III : accompli", modele: "فَاعَلَ", exemple: "[v:سَاعَدَ] [s:الْوَلَدُ] أَبَاهُ." },
      { nom: "Forme III : inaccompli", modele: "يُفَاعِلُ", exemple: "[s:الْوَلَدُ] [a:يُ][r:سَاعِدُ] أَبَاهُ." },
      { nom: "Forme III : maṣdar", modele: "مُفَاعَلَةٌ ou فِعَالٌ", exemple: "[k:شُكْرًا] عَلَى [n:الْمُسَاعَدَةِ]." },
    ],
    usages: [
      { quand: "Rendre un verbe causatif ou intensif (II)", en: "[v:عَلَّمَ] [s:الْأَبُ] ابْنَهُ الْقِرَاءَةَ.", fr: "Le père a appris la lecture à son fils." },
      { quand: "Agir avec ou sur quelqu'un (III)", en: "[v:كَاتَبَ] [s:الْوَلَدُ] صَدِيقَهُ.", fr: "L'enfant a écrit à son ami." },
      { quand: "Le maṣdar de la forme II", en: "[n:تَعْلِيمُ] الْأَطْفَالِ [j:وَاجِبٌ].", fr: "L'enseignement des enfants est un devoir." },
      { quand: "Un verbe de la forme III avec maṣdar en فِعَالٌ", en: "[v:قَاتَلَ] [s:الْجُنْدِيُّ] الْعَدُوَّ.", fr: "Le soldat a combattu l'ennemi." },
    ],
    francais:
      "Le français change de verbe (étudier, enseigner ; écrire, correspondre) là où l'arabe garde la racine et change le moule. La chadda de la forme II ressemble à un redoublement qui renforce, un peu comme « faire faire ». L'alif de la forme III se lit comme « avec l'autre » : l'idée de réciprocité est proche de « se… l'un l'autre ».",
    pieges: [
      { faux: "[x:يَدَرِّسُ] الْمُعَلِّمُ الطُّلَّابَ.", juste: "[a:يُ][r:دَرِّسُ] الْمُعَلِّمُ الطُّلَّابَ.", pourquoi: "À la forme II, le préfixe est يُ (damma), pas يَ." },
      { faux: "[x:يُدَرَّسُ] الْمُعَلِّمُ.", juste: "[a:يُ][r:دَرِّسُ] الْمُعَلِّمُ.", pourquoi: "La lettre avant la dernière radicale porte une kasra : يُفَعِّلُ ; avec une fatha ce serait un passif." },
      { faux: "[x:سَعَدَ] الْوَلَدُ أَبَاهُ.", juste: "[v:سَاعَدَ] الْوَلَدُ أَبَاهُ.", pourquoi: "Il ne faut pas oublier l'alif long de la forme III." },
    ],
    retenir: "Forme II : chadda sur la 2e radicale (فَعَّلَ, تَفْعِيلٌ). Forme III : alif long (فَاعَلَ, مُفَاعَلَةٌ). Les deux : préfixe يُ à l'inaccompli.",
  },

  "ar-forme-4": {
    regle:
      "La forme IV ajoute un hamza de coupure devant la racine : أَفْعَلَ. Elle rend souvent le verbe causatif (خَرَجَ, il est sorti ; أَخْرَجَ, il a fait sortir). Son inaccompli est يُفْعِلُ : préfixe يُ à damma, soukoun sur la 1re radicale, kasra sur la 2e. Son maṣdar est إِفْعَالٌ. Le « je » de l'inaccompli est أُفْعِلُ (hamza à damma) : il ne faut pas le confondre avec le « je » de la forme I, أَفْعُلُ (hamza à fatha, fin en damma).",
    forme: [
      { nom: "Accompli", modele: "أَفْعَلَ", exemple: "[v:أَرْسَلَ] [s:الْأَبُ] رِسَالَةً." },
      { nom: "Inaccompli (il)", modele: "يُفْعِلُ", exemple: "[s:الْأَبُ] [a:يُ][r:رْسِلُ] رِسَالَةً." },
      { nom: "Inaccompli (je)", modele: "أُفْعِلُ", exemple: "[o:أَنَا] [a:أُ][r:رْسِلُ] رِسَالَةً." },
      { nom: "Maṣdar", modele: "إِفْعَالٌ", exemple: "[n:إِرْسَالُ] الرِّسَالَةِ [j:سَرِيعٌ]." },
    ],
    usages: [
      { quand: "Faire sortir, faire partir", en: "[v:أَخْرَجَ] [s:الْمُعَلِّمُ] الْكِتَابَ مِنَ الْحَقِيبَةِ.", fr: "Le professeur a sorti le livre du sac." },
      { quand: "Honorer quelqu'un", en: "[v:أَكْرَمَ] [s:الْوَلَدُ] ضَيْفَهُ.", fr: "L'enfant a honoré son invité." },
      { quand: "Un maṣdar de la forme IV", en: "[n:إِكْرَامُ] الضَّيْفِ [j:وَاجِبٌ].", fr: "Honorer l'invité est un devoir." },
      { quand: "Le « je » de la forme I, à ne pas confondre", en: "[o:أَنَا] [a:أَ][r:كْتُبُ] الدَّرْسَ.", fr: "J'écris la leçon." },
    ],
    francais:
      "Le français marque la cause avec « faire » (faire sortir) ; l'arabe, avec un hamza devant la racine. Piège pour le francophone : un mot commençant par un hamza peut être un accompli (أَرْسَلَ) ou un « je » à l'inaccompli (أَكْتُبُ). La voyelle finale tranche : fatha pour l'accompli, damma pour l'inaccompli.",
    pieges: [
      { faux: "[x:يَرْسِلُ] الْأَبُ رِسَالَةً.", juste: "[s:الْأَبُ] [a:يُ][r:رْسِلُ] رِسَالَةً.", pourquoi: "La forme IV a le préfixe يُ (damma), pas يَ." },
      { faux: "[o:أَنَا] [x:أَرْسِلُ] رِسَالَةً.", juste: "[o:أَنَا] [a:أُ][r:رْسِلُ] رِسَالَةً.", pourquoi: "Le « je » de la forme IV a un hamza à damma : أُفْعِلُ." },
      { faux: "[x:اِرْسَالٌ] الرِّسَالَةِ.", juste: "[n:إِرْسَالُ] الرِّسَالَةِ.", pourquoi: "Le maṣdar de la forme IV s'écrit avec un hamza de coupure : إِفْعَالٌ." },
    ],
    retenir: "Forme IV : أَفْعَلَ, يُفْعِلُ, إِفْعَالٌ. Le « je » est أُفْعِلُ ; ne le confonds pas avec le « je » de la forme I (أَفْعُلُ).",
  },

  "ar-forme-5-6": {
    regle:
      "Les formes V et VI sont les formes II et III précédées d'un tâ. La forme V (تَفَعَّلَ) a un sens réfléchi ou résultatif : عَلَّمَ (enseigner), تَعَلَّمَ (apprendre). La forme VI (تَفَاعَلَ) exprime la réciprocité ou l'action partagée : كَاتَبَ (écrire à quelqu'un), تَكَاتَبَ (s'écrire l'un à l'autre) ; تَعَاوَنَ (coopérer). À l'inaccompli, le tâ vient après le préfixe : يَتَفَعَّلُ, يَتَفَاعَلُ ; la voyelle avant la dernière radicale est une fatha. Maṣdars : تَفَعُّلٌ (V) et تَفَاعُلٌ (VI).",
    forme: [
      { nom: "Forme V : accompli", modele: "تَفَعَّلَ", exemple: "[v:تَعَلَّمَ] [s:الطَّالِبُ] الْعَرَبِيَّةَ." },
      { nom: "Forme V : inaccompli", modele: "يَتَفَعَّلُ", exemple: "[s:الطَّالِبُ] [a:يَ][p:تَ][r:عَلَّمُ] الْعَرَبِيَّةَ." },
      { nom: "Forme V : maṣdar", modele: "تَفَعُّلٌ", exemple: "[n:تَعَلُّمُ] الْعَرَبِيَّةِ [j:مُفِيدٌ]." },
      { nom: "Forme VI : accompli", modele: "تَفَاعَلَ", exemple: "[v:تَعَاوَنَ] [s:الْإِخْوَةُ] فِي الْعَمَلِ." },
      { nom: "Forme VI : inaccompli", modele: "يَتَفَاعَلُ", exemple: "[s:الْإِخْوَةُ] [a:يَ][p:تَ][r:عَاوَنُ][t:ونَ]." },
      { nom: "Forme VI : maṣdar", modele: "تَفَاعُلٌ", exemple: "[n:التَّعَاوُنُ] [j:جَمِيلٌ]." },
    ],
    usages: [
      { quand: "Apprendre (forme V)", en: "[s:الطَّالِبُ] [a:يَ][p:تَ][r:عَلَّمُ] كُلَّ يَوْمٍ.", fr: "L'élève apprend chaque jour." },
      { quand: "Parler (forme V)", en: "[v:تَكَلَّمَ] [s:الْمُدِيرُ] بِهُدُوءٍ.", fr: "Le directeur a parlé calmement." },
      { quand: "S'entraider (forme VI)", en: "[v:تَعَاوَنَ] [s:الْجِيرَانُ] عَلَى الْعَمَلِ.", fr: "Les voisins se sont entraidés dans le travail." },
      { quand: "Se répondre mutuellement (forme VI)", en: "[v:تَكَاتَبَ] [s:الصَّدِيقَانِ] سَنَوَاتٍ.", fr: "Les deux amis se sont écrit pendant des années." },
    ],
    francais:
      "Le tâ initial joue le rôle du « se » français : « se former », « s'écrire ». La forme VI est la forme de « l'un l'autre » : تَعَاوَنُوا, ils se sont entraidés. Le tâ ne s'efface pas : on le garde à l'inaccompli, juste après le préfixe.",
    pieges: [
      { faux: "[x:يَتَعَلِّمُ] الطَّالِبُ.", juste: "[s:الطَّالِبُ] [a:يَ][p:تَ][r:عَلَّمُ].", pourquoi: "À la forme V, la voyelle avant la dernière radicale est une fatha, pas une kasra." },
      { faux: "[x:يُتَعَاوَنُونَ].", juste: "[a:يَ][p:تَ][r:عَاوَنُ][t:ونَ].", pourquoi: "Aux formes V et VI, le préfixe est يَ (fatha) : la damma est celle des formes II, III et IV." },
      { faux: "[x:تَعَاوَنٌ] [j:جَمِيلٌ].", juste: "[n:التَّعَاوُنُ] [j:جَمِيلٌ].", pourquoi: "Le maṣdar de la forme VI est تَفَاعُلٌ, avec une damma sur la 2e lettre de la racine." },
    ],
    retenir: "V = تَفَعَّلَ, VI = تَفَاعَلَ ; à l'inaccompli : يَتَفَعَّلُ, يَتَفَاعَلُ avec une fatha avant la dernière radicale. Maṣdars : تَفَعُّلٌ, تَفَاعُلٌ.",
  },

  "ar-forme-7-8": {
    regle:
      "La forme VII (اِنْفَعَلَ) ajoute un nûn : l'action se produit d'elle-même, sans qu'on dise qui la fait (كَسَرَ, il a cassé ; اِنْكَسَرَ, il s'est cassé). Elle ne s'emploie pas avec un complément direct. La forme VIII (اِفْتَعَلَ) glisse un tâ après la 1re radicale ; son sens est souvent réfléchi (جَمَعَ, rassembler ; اِجْتَمَعَ, se réunir). Les deux commencent par un alif de liaison à kasra et ont une kasra avant la dernière radicale à l'inaccompli : يَنْفَعِلُ, يَفْتَعِلُ. Maṣdars : اِنْفِعَالٌ et اِفْتِعَالٌ. À la forme VIII, le tâ s'adapte à la lettre qui précède : اِصْطَبَرَ (ط après ص), اِزْدَحَمَ (د après ز), اِتَّصَلَ (le wâw de وَصَلَ devient tâ).",
    forme: [
      { nom: "Forme VII : accompli", modele: "اِنْفَعَلَ", exemple: "[v:اِنْكَسَرَ] [s:الْكُوبُ]." },
      { nom: "Forme VII : inaccompli", modele: "يَنْفَعِلُ", exemple: "[s:الْبَابُ] [a:يَ][p:نْ][r:فَتِحُ]." },
      { nom: "Forme VIII : accompli", modele: "اِفْتَعَلَ", exemple: "[v:اِجْتَمَعَ] [s:الْأَصْدِقَاءُ] فِي الْبَيْتِ." },
      { nom: "Forme VIII : inaccompli", modele: "يَفْتَعِلُ", exemple: "[s:الْأَصْدِقَاءُ] [a:يَ][r:جْ][p:تَ][r:مِعُ] فِي الْبَيْتِ." },
      { nom: "Maṣdar de la forme VIII", modele: "اِفْتِعَالٌ", exemple: "[n:الِاجْتِمَاعُ] [j:طَوِيلٌ]." },
    ],
    usages: [
      { quand: "Une action qui se produit seule (VII)", en: "[v:اِنْقَطَعَ] [s:الْحَبْلُ].", fr: "La corde s'est rompue." },
      { quand: "Se réunir (VIII)", en: "[v:اِجْتَمَعَ] [s:الْمُعَلِّمُونَ] صَبَاحًا.", fr: "Les professeurs se sont réunis le matin." },
      { quand: "Le tâ devenu dāl (VIII)", en: "[v:اِزْدَحَمَ] [s:الشَّارِعُ] بِالسَّيَّارَاتِ.", fr: "La rue s'est encombrée de voitures." },
      { quand: "Le wâw initial assimilé (VIII)", en: "[v:اِتَّصَلَ] [s:الْأَبُ] بِالْمُعَلِّمِ.", fr: "Le père a contacté le professeur." },
    ],
    francais:
      "La forme VII ressemble au pronominal français « se casser, s'ouvrir » dit sans agent. La forme VIII est souvent réfléchie (se réunir, se servir). Les assimilations ne sont pas un caprice : l'arabe évite de prononcer un tâ juste après un ṣād ou un zāy, comme le français évite certaines liaisons.",
    pieges: [
      { faux: "[x:اِتْصَلَ] الْأَبُ بِالْمُعَلِّمِ.", juste: "[v:اِتَّصَلَ] [s:الْأَبُ] بِالْمُعَلِّمِ.", pourquoi: "Le wâw de وَصَلَ se fond dans le tâ du moule : on écrit une chadda." },
      { faux: "[x:اِصْتَبَرَ] الْمَرِيضُ.", juste: "[v:اِصْطَبَرَ] [s:الْمَرِيضُ].", pourquoi: "Après le ṣād, le tâ du moule devient ṭā'." },
      { faux: "[x:اِزْتَحَمَ] الشَّارِعُ.", juste: "[v:اِزْدَحَمَ] [s:الشَّارِعُ].", pourquoi: "Après le zāy, le tâ du moule devient dāl." },
    ],
    retenir: "VII : اِنْفَعَلَ (se faire). VIII : اِفْتَعَلَ, avec assimilation du tâ (اِصْطَبَرَ, اِزْدَحَمَ, اِتَّصَلَ).",
  },

  "ar-forme-10": {
    regle:
      "La forme X (اِسْتَفْعَلَ) préfixe اِسْتَ à la racine. Elle dit « demander, chercher à… » ou « se servir de… » : غَفَرَ (pardonner), اِسْتَغْفَرَ (demander pardon) ; عَمِلَ (travailler), اِسْتَعْمَلَ (utiliser). Inaccompli : يَسْتَفْعِلُ ; maṣdar : اِسْتِفْعَالٌ. La forme IX (اِفْعَلَّ) est rare : elle exprime une couleur ou un défaut qu'on devient (اِحْمَرَّ, rougir), inaccompli يَفْعَلُّ.",
    forme: [
      { nom: "Forme X : accompli", modele: "اِسْتَفْعَلَ", exemple: "[v:اِسْتَعْمَلَ] [s:الْعَامِلُ] الْآلَةَ." },
      { nom: "Forme X : inaccompli", modele: "يَسْتَفْعِلُ", exemple: "[s:الْعَامِلُ] [a:يَ][p:سْتَ][r:عْمِلُ] الْآلَةَ." },
      { nom: "Forme X : maṣdar", modele: "اِسْتِفْعَالٌ", exemple: "[n:اِسْتِعْمَالُ] الْهَاتِفِ [j:سَهْلٌ]." },
      { nom: "Forme IX : accompli", modele: "اِفْعَلَّ", exemple: "[v:اِحْمَرَّ] [s:وَجْهُ] الْوَلَدِ." },
    ],
    usages: [
      { quand: "Utiliser, se servir de", en: "[v:اِسْتَخْدَمَ] [s:الْمُعَلِّمُ] الْحَاسُوبَ.", fr: "Le professeur a utilisé l'ordinateur." },
      { quand: "Accueillir, recevoir quelqu'un", en: "[v:اِسْتَقْبَلَ] [s:الْمُدِيرُ] الضُّيُوفَ.", fr: "Le directeur a accueilli les invités." },
      { quand: "Demander (forme X)", en: "[v:اِسْتَغْفَرَ] [s:الرَّجُلُ] رَبَّهُ.", fr: "L'homme a demandé pardon à son Seigneur." },
      { quand: "Devenir vert (forme IX)", en: "[v:اِخْضَرَّ] [s:الْعُشْبُ] بَعْدَ الْمَطَرِ.", fr: "L'herbe est devenue verte après la pluie." },
    ],
    francais:
      "Le français n'a pas de forme équivalente : il emploie « demander », « utiliser », « chercher à ». Retiens le trio اِسْتَ comme un préfixe de demande. Pour la forme IX, le français dit « devenir rouge », « rougir ».",
    pieges: [
      { faux: "[x:يَسْتَعْمَلُ] الْعَامِلُ الْآلَةَ.", juste: "[s:الْعَامِلُ] [a:يَ][p:سْتَ][r:عْمِلُ] الْآلَةَ.", pourquoi: "La voyelle avant la dernière radicale est une kasra (يَسْتَفْعِلُ) ; avec une fatha, ce serait un passif." },
      { faux: "[x:اِسْتِعْمَالَ] الْهَاتِفِ.", juste: "[n:اِسْتِعْمَالُ] الْهَاتِفِ.", pourquoi: "Le maṣdar est اِسْتِفْعَالٌ ; ici il est sujet, donc nominatif." },
      { faux: "[x:اِحْمَارَّ] الْوَلَدُ.", juste: "[v:اِحْمَرَّ] [s:وَجْهُ] الْوَلَدِ.", pourquoi: "La forme IX n'a pas d'alif long : اِفْعَلَّ." },
    ],
    retenir: "X : اِسْتَفْعَلَ, يَسْتَفْعِلُ, اِسْتِفْعَالٌ (demander, se servir de). IX : اِفْعَلَّ, pour les couleurs et les défauts.",
  },

  "ar-verbe-hamze": {
    regle:
      "Un verbe hamzé a un hamza dans sa racine : أَكَلَ, أَخَذَ (hamza en 1re position), سَأَلَ (2e), قَرَأَ (3e). Il se conjugue presque comme un verbe sain : أَكَلَ, يَأْكُلُ ; سَأَلَ, يَسْأَلُ ; قَرَأَ, يَقْرَأُ. Deux points à connaître. Pour أَكَلَ et أَخَذَ, le « je » de l'inaccompli fond les deux hamzas en un alif madda (آكُلُ, آخُذُ) et l'impératif perd son hamza (كُلْ, خُذْ). Pour قَرَأَ, le hamza reste : اِقْرَأْ ; pour سَأَلَ on dit اِسْأَلْ ou, plus brièvement, سَلْ.",
    forme: [
      { nom: "Inaccompli (il)", modele: "يَ + أْ + radicales", exemple: "[s:الْوَلَدُ] [a:يَ][r:أْكُلُ] الْخُبْزَ." },
      { nom: "Inaccompli (je)", modele: "أَ + أْ → آ", exemple: "[o:أَنَا] [a:آ][r:كُلُ] الْخُبْزَ." },
      { nom: "Impératif de أَكَلَ", modele: "كُلْ", exemple: "[v:كُلْ] [k:يَا] [s:وَلَدُ]." },
      { nom: "Impératif de أَخَذَ", modele: "خُذْ", exemple: "[v:خُذْ] [n:كِتَابَكَ]." },
      { nom: "Impératif de قَرَأَ", modele: "اِقْرَأْ", exemple: "[v:اِقْرَأِ] [n:الْقِصَّةَ]." },
    ],
    usages: [
      { quand: "Dire ce qu'on mange", en: "[v:أَكَلَتِ] [s:الْبِنْتُ] التُّفَّاحَةَ.", fr: "La fille a mangé la pomme." },
      { quand: "Poser une question", en: "[s:الطَّالِبُ] [a:يَ][r:سْأَلُ] الْمُعَلِّمَ.", fr: "L'élève interroge le professeur." },
      { quand: "Lire", en: "[s:الْوَلَدُ] [a:يَ][r:قْرَأُ] الْكِتَابَ.", fr: "L'enfant lit le livre." },
      { quand: "Ordonner à quelqu'un de prendre", en: "[v:خُذِ] الْقَلَمَ [k:مِنْ] هُنَا.", fr: "Prends le stylo d'ici." },
    ],
    francais:
      "En français, « manger » et « prendre » donnent « mange ! » et « prends ! » sans rien de spécial : en arabe aussi, كُلْ et خُذْ sont plus courts que le verbe, car le hamza initial tombe. Pour tout le reste, le hamza est une consonne ordinaire.",
    pieges: [
      { faux: "[x:أُكُلْ] الْخُبْزَ.", juste: "[v:كُلِ] الْخُبْزَ.", pourquoi: "À l'impératif de أَكَلَ, le hamza tombe : كُلْ." },
      { faux: "[o:أَنَا] [x:أَأْكُلُ] الْخُبْزَ.", juste: "[o:أَنَا] [a:آ][r:كُلُ] الْخُبْزَ.", pourquoi: "Les deux hamzas se fondent en un alif madda." },
      { faux: "[x:قُرْ] الْكِتَابَ.", juste: "[v:اِقْرَأِ] الْكِتَابَ.", pourquoi: "قَرَأَ garde son hamza à l'impératif." },
    ],
    retenir: "Hamza stable, sauf : أَكَلَ → كُلْ, آكُلُ ; أَخَذَ → خُذْ, آخُذُ. Les autres : اِقْرَأْ, يَسْأَلُ.",
  },

  "ar-verbe-assimile": {
    regle:
      "Un verbe assimilé a un wâw pour 1re radicale : وَصَلَ, وَجَدَ, وَضَعَ, وَقَفَ. À l'accompli, il se conjugue comme un verbe sain. À l'inaccompli et à l'impératif, le wâw tombe : يَصِلُ, يَجِدُ, يَضَعُ ; صِلْ, جِدْ, ضَعْ, قِفْ. La voyelle de la 2e radicale est le plus souvent une kasra (يَصِلُ) ; avec une lettre gutturale (ء ه ع ح غ خ) en 2e ou en 3e position, c'est en général une fatha (يَضَعُ, يَدَعُ, يَقَعُ). Le maṣdar peut garder le wâw (وُصُولٌ) ou le perdre (عِدَةٌ).",
    forme: [
      { nom: "Accompli", modele: "وَفَعَلَ", exemple: "[v:وَصَلَ] [s:الْقِطَارُ] إِلَى الْمَحَطَّةِ." },
      { nom: "Inaccompli", modele: "يَ + فِعُ (sans wâw)", exemple: "[s:الْقِطَارُ] [a:يَ][r:صِلُ] غَدًا." },
      { nom: "Apocopé", modele: "لَمْ + يَفْعِلْ", exemple: "[a:لَمْ] [a:يَ][r:جِدِ] [s:الْوَلَدُ] الْمِفْتَاحَ." },
      { nom: "Impératif", modele: "فِعْ", exemple: "[v:قِفْ] [k:هُنَا]." },
    ],
    usages: [
      { quand: "Arriver", en: "[s:الضُّيُوفُ] [a:يَ][r:صِلُونَ] مَسَاءً.", fr: "Les invités arrivent le soir." },
      { quand: "Trouver", en: "[a:لَمْ] [a:يَ][r:جِدِ] [s:الطَّالِبُ] كِتَابَهُ.", fr: "L'élève n'a pas trouvé son livre." },
      { quand: "Poser", en: "[s:الْأَبُ] [a:يَ][r:ضَعُ] الْمِفْتَاحَ فِي الْجَيْبِ.", fr: "Le père met la clé dans la poche." },
      { quand: "Donner un ordre", en: "[v:ضَعِ] الْكِتَابَ عَلَى الطَّاوِلَةِ.", fr: "Pose le livre sur la table." },
    ],
    francais:
      "Comme beaucoup de verbes irréguliers français, ceux-ci changent de radical (je vais, nous allons). Ici la règle est simple : toute la conjugaison, sauf l'accompli, perd le wâw.",
    pieges: [
      { faux: "[x:يَوْصِلُ] الْقِطَارُ غَدًا.", juste: "[s:الْقِطَارُ] [a:يَ][r:صِلُ] غَدًا.", pourquoi: "Le wâw tombe à l'inaccompli : يَصِلُ." },
      { faux: "[x:وَضِعْ] الْكِتَابَ.", juste: "[v:ضَعِ] الْكِتَابَ.", pourquoi: "À l'impératif, le wâw tombe aussi, et la voyelle est une fatha (comme يَضَعُ)." },
      { faux: "[x:يَضِعُ] الْأَبُ الْمِفْتَاحَ.", juste: "[s:الْأَبُ] [a:يَ][r:ضَعُ] الْمِفْتَاحَ.", pourquoi: "Avec un ع final, la voyelle est une fatha, pas une kasra." },
    ],
    retenir: "Accompli : وَصَلَ. Inaccompli et impératif sans wâw : يَصِلُ, صِلْ ; avec ع final : يَضَعُ, ضَعْ.",
  },

  "ar-verbe-creux": {
    regle:
      "Un verbe creux a une lettre faible (wâw ou yâ) comme 2e radicale : قَالَ (ق و ل), بَاعَ (ب ي ع), نَامَ (ن و م). Quand la terminaison ne commence pas par une consonne sans voyelle, l'alif long reste (قَالَ, قَالَتْ, قَالُوا). Quand le verbe prend un soukoun (ـتُ, ـتَ, ـتِ, ـنَا, ـنَ), la voyelle se raccourcit : قُلْتُ, بِعْتُ, نِمْتُ. Cette voyelle courte reprend celle de l'inaccompli : damma pour يَقُولُ (قُلْتُ), kasra pour يَبِيعُ (بِعْتُ) et pour يَنَامُ (نِمْتُ). À l'apocopé et à l'impératif, la voyelle longue se raccourcit aussi : لَمْ يَقُلْ, لَمْ يَبِعْ, لَمْ يَنَمْ ; قُلْ, بِعْ, نَمْ.",
    forme: [
      { nom: "Accompli (il)", modele: "فَالَ", exemple: "[v:قَالَ] [s:الْمُعَلِّمُ] الْحَقَّ." },
      { nom: "Accompli (je)", modele: "فُلْتُ / فِلْتُ", exemple: "[o:أَنَا] [r:قُلْ][t:تُ] الْحَقِيقَةَ." },
      { nom: "Inaccompli", modele: "يَفُولُ / يَفِيلُ / يَفَالُ", exemple: "[s:التَّاجِرُ] [a:يَ][r:بِيعُ] الْفَاكِهَةَ." },
      { nom: "Apocopé", modele: "لَمْ يَفُلْ", exemple: "[a:لَمْ] [a:يَ][r:بِعِ] [s:التَّاجِرُ] الْفَاكِهَةَ." },
      { nom: "Impératif", modele: "فُلْ / فِلْ / فَلْ", exemple: "[v:نَمْ] [k:يَا] [s:وَلَدُ]." },
    ],
    usages: [
      { quand: "Parler", en: "[v:قَالَتِ] [s:الْبِنْتُ] كَلِمَةً جَمِيلَةً.", fr: "La fille a dit un joli mot." },
      { quand: "Vendre", en: "[o:أَنَا] [r:بِعْ][t:تُ] الْبَيْتَ.", fr: "J'ai vendu la maison." },
      { quand: "Dormir", en: "[o:نَحْنُ] [r:نِمْ][t:نَا] مُبَكِّرًا.", fr: "Nous avons dormi tôt." },
      { quand: "Nier au passé", en: "[a:لَمْ] [a:يَ][r:قُلِ] [s:الْوَلَدُ] شَيْئًا.", fr: "L'enfant n'a rien dit." },
    ],
    francais:
      "Le français a lui aussi des verbes dont la voyelle change selon la terminaison (je veux, nous voulons). En arabe, la logique est régulière : alif long devant une voyelle, voyelle courte devant un soukoun. Pour savoir quelle voyelle courte, regarde l'inaccompli : يَقُولُ → damma ; يَبِيعُ et يَنَامُ → kasra.",
    pieges: [
      { faux: "[x:قَالْتُ] الْحَقِيقَةَ.", juste: "[r:قُلْ][t:تُ] الْحَقِيقَةَ.", pourquoi: "Devant ـتُ, l'alif tombe : قُلْتُ." },
      { faux: "[a:لَمْ] [x:يَقُولْ] الْوَلَدُ.", juste: "[a:لَمْ] [a:يَ][r:قُلِ] الْوَلَدُ.", pourquoi: "À l'apocopé, la voyelle longue se raccourcit : لَمْ يَقُلْ." },
      { faux: "[x:بُعْتُ] الْبَيْتَ.", juste: "[r:بِعْ][t:تُ] الْبَيْتَ.", pourquoi: "La racine ب ي ع a un yâ : kasra (بِعْتُ), pas damma." },
    ],
    retenir: "Alif long devant une voyelle ; voyelle courte devant un soukoun : قَالَ → قُلْتُ, بَاعَ → بِعْتُ, نَامَ → نِمْتُ ; لَمْ يَقُلْ ; قُلْ.",
  },

  "ar-verbe-defectueux": {
    regle:
      "Un verbe défectueux a une lettre faible en 3e radicale : دَعَا (د ع و), رَمَى (ر م ي), نَسِيَ (ن س ي). La lettre cachée par l'alif final se retrouve dans les autres formes : دَعَوْتُ (wâw), رَمَيْتُ (yâ). À l'inaccompli, la lettre est une voyelle longue sans désinence visible : يَدْعُو, يَرْمِي, يَنْسَى. À l'apocopé, elle tombe : لَمْ يَدْعُ, لَمْ يَرْمِ, لَمْ يَنْسَ. Au pluriel, ils ont invité : دَعَوْا, ils jettent : يَرْمُونَ.",
    forme: [
      { nom: "Accompli (il)", modele: "فَعَا / فَعَى / فَعِيَ", exemple: "[v:دَعَا] [s:الْأَبُ] الضُّيُوفَ." },
      { nom: "Accompli (je)", modele: "فَعَوْتُ / فَعَيْتُ", exemple: "[o:أَنَا] [r:دَعَوْ][t:تُ] صَدِيقِي." },
      { nom: "Inaccompli", modele: "يَفْعُو / يَفْعِي / يَفْعَى", exemple: "[s:الْوَلَدُ] [a:يَ][r:رْمِي] الْكُرَةَ." },
      { nom: "Apocopé", modele: "لَمْ يَفْعُ / يَفْعِ / يَفْعَ", exemple: "[a:لَمْ] [a:يَ][r:نْسَ] [s:الطَّالِبُ] الدَّرْسَ." },
    ],
    usages: [
      { quand: "Inviter", en: "[v:دَعَتِ] [s:الْأُمُّ] الْجَارَةَ.", fr: "La mère a invité la voisine." },
      { quand: "Jeter", en: "[v:رَمَتِ] [s:الْبِنْتُ] الْكُرَةَ.", fr: "La fille a lancé la balle." },
      { quand: "Oublier au futur négatif", en: "[a:لَنْ] [a:يَ][r:نْسَى] [s:الطَّالِبُ] الدَّرْسَ.", fr: "L'élève n'oubliera pas la leçon." },
      { quand: "Nier au passé", en: "[a:لَمْ] [a:يَ][r:دْعُ] [s:الْأَبُ] أَحَدًا.", fr: "Le père n'a invité personne." },
    ],
    francais:
      "L'alif final de دَعَا et رَمَى se prononce de même, mais s'écrit différemment selon la racine (alif pour le wâw, alif maqṣūra pour le yâ). Il faut donc connaître la racine pour retrouver la lettre qui réapparaît devant ـتُ.",
    pieges: [
      { faux: "[a:لَمْ] [x:يَدْعُو] الْأَبُ أَحَدًا.", juste: "[a:لَمْ] [a:يَ][r:دْعُ] الْأَبُ أَحَدًا.", pourquoi: "Après لَمْ, la lettre faible finale tombe : لَمْ يَدْعُ." },
      { faux: "[x:دَعَاتُ] صَدِيقِي.", juste: "[r:دَعَوْ][t:تُ] صَدِيقِي.", pourquoi: "Devant ـتُ, la vraie lettre faible (wâw) réapparaît." },
      { faux: "[x:رَمَاتْ] الْبِنْتُ الْكُرَةَ.", juste: "[v:رَمَتِ] الْبِنْتُ الْكُرَةَ.", pourquoi: "Devant ـتْ, la lettre faible disparaît : رَمَتْ." },
    ],
    retenir: "La lettre faible finale reparaît devant ـتُ (دَعَوْتُ), reste voyelle longue à l'inaccompli (يَدْعُو), tombe à l'apocopé (لَمْ يَدْعُ).",
  },

  "ar-verbe-sourd": {
    regle:
      "Un verbe sourd a ses deux dernières radicales identiques : مَدَّ (م د د), رَدَّ (ر د د), ظَنَّ (ظ ن ن). Quand la terminaison commence par une voyelle, les deux lettres sont fondues en une chadda : مَدَّ, مَدَّتْ, مَدُّوا, يَمُدُّ. Quand le verbe doit prendre un soukoun (ـتُ, ـتَ, ـتِ, ـنَا, ـنَ), elles se séparent : مَدَدْتُ, مَدَدْنَا, مَدَدْنَ. À l'apocopé, la chadda prend une fatha : لَمْ يَمُدَّ (forme séparée aussi possible : لَمْ يَمْدُدْ). L'impératif est مُدَّ (ou اُمْدُدْ).",
    forme: [
      { nom: "Accompli (il)", modele: "فَلَّ", exemple: "[v:مَدَّ] [s:الْوَلَدُ] يَدَهُ." },
      { nom: "Accompli (je)", modele: "فَلَلْتُ", exemple: "[o:أَنَا] [r:مَدَدْ][t:تُ] الْحَبْلَ." },
      { nom: "Inaccompli", modele: "يَفُلُّ", exemple: "[s:الْوَلَدُ] [a:يَ][r:مُدُّ] يَدَهُ." },
      { nom: "Apocopé", modele: "لَمْ يَفُلَّ", exemple: "[a:لَمْ] [a:يَ][r:مُدَّ] [s:الْوَلَدُ] يَدَهُ." },
      { nom: "Impératif", modele: "فُلَّ", exemple: "[v:رُدَّ] الْكِتَابَ إِلَى صَاحِبِهِ." },
    ],
    usages: [
      { quand: "Tendre la main", en: "[s:الرَّجُلُ] [a:يَ][r:مُدُّ] يَدَهُ لِلضَّيْفِ.", fr: "L'homme tend la main à l'invité." },
      { quand: "Répondre au salut", en: "[v:رَدَّتِ] [s:الْبِنْتُ] السَّلَامَ.", fr: "La fille a répondu au salut." },
      { quand: "Avec « nous »", en: "[o:نَحْنُ] [r:رَدَدْ][t:نَا] الْكُتُبَ.", fr: "Nous avons rendu les livres." },
      { quand: "Nier au passé", en: "[a:لَمْ] [a:يَ][r:رُدَّ] [s:الطَّالِبُ] الْكِتَابَ.", fr: "L'élève n'a pas rendu le livre." },
    ],
    francais:
      "La chadda joue le rôle d'un redoublement : مَدَّ est un seul mot court, comme « tendre » en français. Quand on ajoute je, tu, nous, le mot « s'ouvre » et laisse voir les deux lettres : مَدَدْتُ. Ici, il faut penser à la racine pour retrouver les deux lettres.",
    pieges: [
      { faux: "[x:مَدَّتُ] الْحَبْلَ.", juste: "[r:مَدَدْ][t:تُ] الْحَبْلَ.", pourquoi: "Devant ـتُ, il faut séparer les deux lettres avec un soukoun sur la première." },
      { faux: "[a:لَمْ] [x:يَمُدُّ] الْوَلَدُ يَدَهُ.", juste: "[a:لَمْ] [a:يَ][r:مُدَّ] الْوَلَدُ يَدَهُ.", pourquoi: "À l'apocopé, la chadda porte une fatha." },
      { faux: "[x:مَدَدَتْ] الْبِنْتُ يَدَهَا.", juste: "[v:مَدَّتِ] الْبِنْتُ يَدَهَا.", pourquoi: "Devant ـَتْ (elle), les deux lettres restent fondues." },
    ],
    retenir: "Fondus devant une voyelle (مَدَّ, يَمُدُّ), séparés devant un soukoun (مَدَدْتُ). Apocopé : لَمْ يَمُدَّ. Impératif : مُدَّ.",
  },
};
