import type { Cours } from "../types";

/**
 * Le Polyglotte, arabe : l'explication des leçons de conjugaison ajoutées (palier « c »).
 * Exemples arabes : couleurs de la démonstration, [v:كُتِبَ].
 */
export const COURS: Record<string, Cours> = {
  "ar-passif-faibles": {
    regle:
      "Le passif des verbes faibles et sourds suit le même moule que celui du verbe sain : damma sur la première lettre, kasra avant la dernière à l'accompli, fatha à l'inaccompli (voir la leçon sur le passif). Ce qui change, c'est la lettre faible. Le verbe creux perd son alif : قَالَ donne قِيلَ, يَقُولُ donne يُقَالُ. Le verbe défectueux retrouve son yā' : دَعَا donne دُعِيَ, يَدْعُو donne يُدْعَى. Le verbe sourd garde sa chadda : رَدَّ donne رُدَّ. Aux formes dérivées, le même geste s'applique : أَقَامَ donne أُقِيمَ, et اِخْتَارَ donne اُخْتِيرَ (l'alif de liaison prend une damma).",
    forme: [
      { nom: "Creux, accompli", modele: "قَالَ ← قِيلَ · بَاعَ ← بِيعَ", exemple: "[v:بِيعَتِ] [s:السَّيَّارَةُ] [c:أَمْسِ]." },
      { nom: "Creux, inaccompli", modele: "يَقُولُ ← يُقَالُ · يَبِيعُ ← يُبَاعُ", exemple: "[v:يُبَاعُ] [s:الْعَسَلُ] [c:فِي هَذَا الْمَتْجَرِ]." },
      { nom: "Défectueux, accompli", modele: "دَعَا ← دُعِيَ · رَمَى ← رُمِيَ", exemple: "[v:دُعِيَ] [s:الْمُدِيرُ] [c:إِلَى الْحَفْلِ]." },
      { nom: "Défectueux, inaccompli", modele: "يَدْعُو ← يُدْعَى · يَرْمِي ← يُرْمَى", exemple: "[v:يُرْمَى] [s:الْحَجَرُ] [c:فِي الْمَاءِ]." },
      { nom: "Sourd", modele: "رَدَّ ← رُدَّ · يَرُدُّ ← يُرَدُّ", exemple: "[v:رُدَّتِ] [s:الْبِضَاعَةُ] [c:إِلَى الْمَتْجَرِ]." },
      { nom: "Formes dérivées creuses", modele: "أَقَامَ ← أُقِيمَ · اِخْتَارَ ← اُخْتِيرَ", exemple: "[v:اُخْتِيرَ] [s:أَحْمَدُ] [c:قَائِدًا لِلْفَرِيقِ]." },
    ],
    usages: [
      { quand: "Un « on dit que », une généralité", en: "[v:يُقَالُ] إِنَّ السَّفَرَ مُفِيدٌ.", fr: "On dit que voyager est utile." },
      { quand: "Le commerce : ce qui se vend", en: "[v:يُبَاعُ] [s:الْعَسَلُ] [c:فِي هَذَا الْمَتْجَرِ].", fr: "Le miel se vend dans ce magasin." },
      { quand: "Une invitation, une convocation", en: "[v:دُعِيَ] [s:الْمُدِيرُ] [c:إِلَى الْحَفْلِ].", fr: "Le directeur a été invité à la fête." },
      { quand: "Rendre ce qui avait été pris", en: "[v:رُدَّتِ] [s:الْبِضَاعَةُ] [c:إِلَى الْمَتْجَرِ].", fr: "La marchandise a été retournée au magasin." },
      { quand: "Choisir, nommer : le second objet reste à l'accusatif", en: "[v:اُخْتِيرَ] [s:أَحْمَدُ] [c:قَائِدًا] لِلْفَرِيقِ.", fr: "Ahmad a été choisi comme capitaine de l'équipe." },
    ],
    francais:
      "En français, le passif garde le même verbe (« vendre ») avec « être » et un participe : la forme du verbe ne dépend pas de sa « faiblesse ». En arabe, la lettre faible se déguise, et il faut savoir quelle lettre revient. Autre piège : sans voyelles, certains passifs se confondent avec l'actif (رَدَّ et رُدَّ s'écrivent tous deux رد), alors que قَالَ et قِيلَ restent distincts à l'écrit (قال, قيل).",
    pieges: [
      { faux: "[x:بُيِعَ] الْبَيْتُ أَمْسِ.", juste: "[v:بِيعَ] [s:الْبَيْتُ] أَمْسِ.", pourquoi: "Le creux passif ne se conjugue pas comme un verbe sain : une kasra sur la première lettre, puis un yā' long à la place de l'alif." },
      { faux: "[x:يُدْعَا] الطُّلَّابُ إِلَى الْقَاعَةِ.", juste: "[v:يُدْعَى] [s:الطُّلَّابُ] إِلَى الْقَاعَةِ.", pourquoi: "La dernière lettre du défectueux passif est un alif maqṣūra, écrit sans points." },
      { faux: "[x:رُدِدَ] الْكِتَابُ إِلَى صَاحِبِهِ.", juste: "[v:رُدَّ] [s:الْكِتَابُ] إِلَى صَاحِبِهِ.", pourquoi: "Au masculin singulier, les deux lettres identiques du sourd se joignent en une chadda." },
      { faux: "[x:أُقَامَ] الْمَعْرِضُ فِي الْمَدِينَةِ.", juste: "[v:أُقِيمَ] [s:الْمَعْرِضُ] فِي الْمَدِينَةِ.", pourquoi: "À l'accompli, le creux passif prend un yā' long, pas un alif ; l'alif est pour l'inaccompli (يُقَامُ)." },
    ],
    retenir: "Même moule que le verbe sain ; la lettre faible change : yā' à l'accompli, alif à l'inaccompli pour le creux, yā' puis alif maqṣūra pour le défectueux, chadda gardée pour le sourd.",
  },

  "ar-noms-lieu-instrument": {
    regle:
      "Le nom de lieu et de temps (اِسْمُ الْمَكَانِ وَالزَّمَانِ) désigne l'endroit ou le moment de l'action. À la forme I, son moule est مَفْعَلٌ (مَكْتَبٌ) quand l'inaccompli est en damma ou en fatha, et مَفْعِلٌ (مَجْلِسٌ, مَوْعِدٌ, مَوْقِفٌ) quand il est en kasra ; quelques exceptions sont à connaître (مَسْجِدٌ, مَشْرِقٌ, مَغْرِبٌ). Aux formes dérivées, il a la forme du participe passif (مُخْتَبَرٌ, le laboratoire). Le nom d'instrument (اِسْمُ الْآلَةِ) désigne ce avec quoi on agit : مِفْعَلٌ (مِبْرَدٌ), مِفْعَالٌ (مِفْتَاحٌ, مِصْبَاحٌ), مِفْعَلَةٌ (مِكْنَسَةٌ, مِطْرَقَةٌ) et, pour les appareils, فَعَّالَةٌ (ثَلَّاجَةٌ, غَسَّالَةٌ).",
    forme: [
      { nom: "Lieu ou temps, inaccompli en damma ou en fatha", modele: "مَفْعَلٌ", exemple: "[p:مَ][r:كْتَبُ] أَبِي فِي الطَّابِقِ الثَّانِي." },
      { nom: "Lieu ou temps, inaccompli en kasra", modele: "مَفْعِلٌ", exemple: "[p:مَ][r:وْعِدُ] الْقِطَارِ بَعْدَ سَاعَةٍ." },
      { nom: "Lieu avec tā' marbūṭa", modele: "مَفْعَلَةٌ", exemple: "[d:الْ][p:مَ][r:كْتَبَ][p:ةُ] قَرِيبَةٌ مِنَ الْمَدْرَسَةِ." },
      { nom: "Instrument", modele: "مِفْعَلٌ · مِفْعَالٌ · مِفْعَلَةٌ", exemple: "أَفْتَحُ الْبَابَ بِ[d:الْ][p:مِ][r:فْتَ][p:ا][r:حِ]." },
      { nom: "Appareil", modele: "فَعَّالَةٌ", exemple: "[d:الْ][r:غَسَّ][p:ا][r:لَ][p:ةُ] جَدِيدَةٌ." },
      { nom: "Pluriel", modele: "مَفَاعِلُ · مَفَاعِيلُ", exemple: "[n:مَفَاتِيحُ] الْبَيْتِ ضَائِعَةٌ." },
    ],
    usages: [
      { quand: "Le lieu d'une activité", en: "[p:مَ][r:كْتَبُ] أَبِي فِي الطَّابِقِ الثَّانِي.", fr: "Le bureau de mon père est au deuxième étage." },
      { quand: "Le moment", en: "[p:مَ][r:وْعِدُ] الْقِطَارِ بَعْدَ سَاعَةٍ.", fr: "Le train part dans une heure." },
      { quand: "L'outil du geste", en: "أَفْتَحُ الْبَابَ بِ[d:الْ][p:مِ][r:فْتَ][p:ا][r:حِ].", fr: "J'ouvre la porte avec la clé." },
      { quand: "L'appareil de la maison", en: "تَحْفَظُ [n:الثَّلَّاجَةُ] الطَّعَامَ بَارِدًا.", fr: "Le réfrigérateur garde la nourriture froide." },
    ],
    francais:
      "Le français n'a pas de moule pour ses lieux (« bureau », « salon ») ni pour ses outils : chaque mot a son histoire, parfois un suffixe (« dortoir », « arrosoir », « aspirateur »). L'arabe fabrique ces mots à partir du verbe, avec un mīm devant la racine. Tu peux donc deviner un mot que tu n'as jamais vu : un lieu (مَـ) ou un outil (مِـ) de la racine que tu connais.",
    pieges: [
      { faux: "[x:مِكْتَبٌ]", juste: "[n:مَكْتَبٌ]", pourquoi: "Un lieu prend la fatha ; la kasra est réservée aux outils." },
      { faux: "[x:مَفْتَاحٌ]", juste: "[n:مِفْتَاحٌ]", pourquoi: "La clé est un outil : mīm avec kasra." },
      { faux: "[x:مَجْلَسٌ]", juste: "[n:مَجْلِسٌ]", pourquoi: "L'inaccompli est en kasra (يَجْلِسُ), donc le lieu est مَفْعِلٌ." },
    ],
    retenir: "Un mīm avec fatha pour le lieu et le moment (مَكْتَبٌ), un mīm avec kasra pour l'outil (مِفْتَاحٌ) ; pour un lieu de forme I, la voyelle de l'inaccompli décide entre مَفْعَلٌ et مَفْعِلٌ.",
  },

  "ar-adjectif-assimile": {
    regle:
      "L'adjectif assimilé (الصِّفَةُ الْمُشَبَّهَةُ) exprime une qualité installée, qui ne dépend pas d'un moment : كَرِيمٌ (généreux), حَسَنٌ (beau, bon), سَهْلٌ (facile). Ses moules sont variés : فَعِيلٌ, فَعَلٌ, فَعْلٌ, فَعِلٌ. Deux familles ont un moule fixe : les couleurs et les défauts du corps (أَفْعَلُ au masculin, فَعْلَاءُ au féminin : أَحْمَرُ, حَمْرَاءُ ; أَعْرَجُ, عَرْجَاءُ) et les états de la soif, de la faim et de la colère (فَعْلَانُ, féminin فَعْلَى : عَطْشَانُ, عَطْشَى). Ces deux moules sont diptotes : ils n'ont jamais de tanwîn. Les formes intensives (صِيَغُ الْمُبَالَغَةِ) disent « très » ou « sans cesse » : فَعَّالٌ (كَذَّابٌ, et aussi les métiers : خَبَّازٌ), فَعُولٌ (صَبُورٌ), مِفْعَالٌ (مِقْدَامٌ), فَعِيلٌ (خَبِيرٌ), فَعِلٌ (حَذِرٌ).",
    forme: [
      { nom: "Qualité durable", modele: "فَعِيلٌ · فَعَلٌ · فَعْلٌ", exemple: "[s:أُخْتِي] [j:كَرِيمَةٌ] مَعَ الْجَمِيعِ." },
      { nom: "Couleurs et défauts", modele: "أَفْعَلُ ← فَعْلَاءُ", exemple: "[s:الْعَلَمُ] [j:أَحْمَرُ] وَ[s:الْوَرْدَةُ] [j:حَمْرَاءُ]." },
      { nom: "Soif, faim, colère", modele: "فَعْلَانُ ← فَعْلَى", exemple: "[s:الْوَلَدُ] [j:جَوْعَانُ] وَ[s:الْبِنْتُ] [j:جَوْعَى]." },
      { nom: "Intensité par la chadda", modele: "فَعَّالٌ", exemple: "[s:هُوَ] [j:كَذَّابٌ] لَا يَصْدُقُ أَبَدًا." },
      { nom: "Intensité par le wāw", modele: "فَعُولٌ", exemple: "[s:جَارُنَا] [j:صَبُورٌ] وَ[j:شَكُورٌ]." },
      { nom: "Intensité par le mīm", modele: "مِفْعَالٌ", exemple: "[s:الْقَائِدُ] [j:مِقْدَامٌ]." },
    ],
    usages: [
      { quand: "Un trait de caractère", en: "[s:أُخْتِي] [j:كَرِيمَةٌ] مَعَ الْجَمِيعِ.", fr: "Ma sœur est généreuse avec tout le monde." },
      { quand: "Un état physique", en: "[s:الطِّفْلُ] [j:جَوْعَانُ] مُنْذُ الصَّبَاحِ.", fr: "L'enfant a faim depuis le matin." },
      { quand: "Une couleur", en: "أَرَى سَمَاءً [j:زَرْقَاءَ] وَسَحَابًا [j:أَبْيَضَ].", fr: "Je vois un ciel bleu et un nuage blanc." },
      { quand: "L'intensité", en: "[s:هُوَ] [j:مِقْدَامٌ] لَا يَخَافُ.", fr: "Il est très audacieux, il n'a pas peur." },
    ],
    francais:
      "Le français distingue « généreux » (qualité) de « donnant » (action en cours) par deux mots différents, ou par le contexte. L'arabe les distingue par le moule : كَرِيمٌ pour le portrait, مُعْطٍ ou كَاتِبٌ pour l'acteur du moment. Pour l'intensité, le français ajoute « très » ou « grand » (« un grand menteur ») ; l'arabe, lui, change la forme du mot : كَذَّابٌ.",
    pieges: [
      { faux: "[s:الْوَرْدَةُ] [x:أَحْمَرُ]", juste: "[s:الْوَرْدَةُ] [j:حَمْرَاءُ]", pourquoi: "La rose est féminine : la couleur prend le moule فَعْلَاءُ." },
      { faux: "[s:الْعَلَمُ] [x:أَحْمَرٌ]", juste: "[s:الْعَلَمُ] [j:أَحْمَرُ]", pourquoi: "Les moules أَفْعَلُ et فَعْلَانُ sont diptotes : pas de tanwîn." },
      { faux: "[s:الْبِنْتُ] [x:جَوْعَانُ]", juste: "[s:الْبِنْتُ] [j:جَوْعَى]", pourquoi: "Le féminin de فَعْلَانُ est فَعْلَى." },
    ],
    retenir: "كَرِيمٌ est un portrait ; أَحْمَرُ et عَطْشَانُ ont chacun leur moule, féminin فَعْلَاءُ et فَعْلَى, sans tanwîn ; l'intensité se reconnaît à une chadda (فَعَّالٌ), un wāw long (فَعُولٌ) ou un mīm (مِفْعَالٌ).",
  },

  "ar-masdar-mimi": {
    regle:
      "Un verbe a plusieurs noms. Le maṣdar mīmī (الْمَصْدَرُ الْمِيمِيُّ) est un nom d'action qui commence par un mīm : مَفْعَلٌ ou مَفْعِلٌ à la forme I (مَدْخَلٌ, مَرْجِعٌ), la forme du participe passif aux formes dérivées (مُنْطَلَقٌ). Il a la même forme que le nom de lieu ; le contexte décide. Le nom d'une fois (اِسْمُ الْمَرَّةِ) compte l'action : فَعْلَةٌ à la forme I (جَلْسَةٌ, ضَرْبَةٌ, نَظْرَةٌ), le maṣdar + ةٌ pour les formes dérivées (اِبْتِسَامَةٌ). Le nom de manière (اِسْمُ الْهَيْئَةِ) dit la façon : فِعْلَةٌ (جِلْسَةٌ, مِشْيَةٌ). Le maṣdar industriel (الْمَصْدَرُ الصِّنَاعِيُّ) ajoute ـِيَّةٌ à un nom pour en faire une idée abstraite : إِنْسَانٌ donne إِنْسَانِيَّةٌ, حُرٌّ donne حُرِّيَّةٌ.",
    forme: [
      { nom: "Maṣdar mīmī (forme I)", modele: "مَفْعَلٌ · مَفْعِلٌ", exemple: "لِكُلِّ طَالِبٍ [p:مَ][r:دْخَلٌ] إِلَى الْعِلْمِ." },
      { nom: "Nom d'une fois (forme I)", modele: "فَعْلَةٌ", exemple: "نَظَرَ إِلَيَّ [r:نَظْرَ][p:ةً] وَاحِدَةً ثُمَّ ذَهَبَ." },
      { nom: "Nom d'une fois (formes dérivées)", modele: "maṣdar + ةٌ", exemple: "اِبْتَسَمَ الطَّبِيبُ [r:اِبْتِسَامَ][p:ةً] صَغِيرَةً." },
      { nom: "Nom de manière", modele: "فِعْلَةٌ", exemple: "مَشَى الْمَرِيضُ [r:مِشْيَ][p:ةَ] الشَّيْخِ." },
      { nom: "Maṣdar industriel", modele: "nom + ـِيَّةٌ", exemple: "[r:الْحُرِّ][p:يَّةُ] نِعْمَةٌ." },
    ],
    usages: [
      { quand: "Compter : une seule fois", en: "نَظَرَ إِلَيَّ [n:نَظْرَةً] وَاحِدَةً ثُمَّ ذَهَبَ.", fr: "Il m'a jeté un seul regard, puis il est parti." },
      { quand: "Dire la manière", en: "مَشَى الْمَرِيضُ [n:مِشْيَةَ] الشَّيْخِ.", fr: "Le malade a marché comme un vieillard." },
      { quand: "Un maṣdar qui commence par mīm", en: "لِكُلِّ طَالِبٍ [n:مَدْخَلٌ] إِلَى الْعِلْمِ.", fr: "Chaque étudiant a une porte d'entrée vers le savoir." },
      { quand: "Une idée abstraite", en: "[n:الْحُرِّيَّةُ] نِعْمَةٌ.", fr: "La liberté est un bienfait." },
    ],
    francais:
      "Le français compte l'action avec des périphrases (« un coup de », « un regard », « une fois ») et fabrique l'abstrait avec « -ité », « -isme » (« humanité », « patriotisme »). L'arabe fait la même chose avec un moule : فَعْلَةٌ pour « une fois », فِعْلَةٌ pour « à la manière de », ـِيَّةٌ pour l'abstrait. La difficulté est de ne pas confondre la fatha de « une fois » et la kasra de « la manière ».",
    pieges: [
      { faux: "جَلَسَ الْجَدُّ [x:جَلْسَةَ] الْوَقُورِ.", juste: "جَلَسَ الْجَدُّ [n:جِلْسَةَ] الْوَقُورِ.", pourquoi: "« À la manière de » demande la kasra : فِعْلَةٌ. La fatha compterait une seule fois." },
      { faux: "قَفَزَ الْوَلَدُ [x:قَفْزًا] وَاحِدًا.", juste: "قَفَزَ الْوَلَدُ [n:قَفْزَةً] وَاحِدَةً.", pourquoi: "Pour compter une seule fois, il faut le tā' marbūṭa (فَعْلَةٌ), pas le maṣdar nu." },
      { faux: "[x:الْإِنْسَانِيُّ] ظَاهِرَةٌ.", juste: "[n:الْإِنْسَانِيَّةُ] ظَاهِرَةٌ.", pourquoi: "L'idée abstraite se termine par ـِيَّةٌ, pas par l'adjectif ـِيٌّ (« humain »)." },
    ],
    retenir: "Fatha, soukoun, tā' marbūṭa : une fois (جَلْسَةٌ) ; kasra : la manière (جِلْسَةٌ) ; un mīm devant : maṣdar mīmī (مَرْجِعٌ) ; ـِيَّةٌ : l'idée abstraite (إِنْسَانِيَّةٌ).",
  },

  "ar-quadriliteres": {
    regle:
      "Un verbe quadrilitère (الْفِعْلُ الرُّبَاعِيُّ) a quatre consonnes radicales. Son accompli suit le moule فَعْلَلَ (تَرْجَمَ, زَلْزَلَ, طَمْأَنَ, دَحْرَجَ). Son inaccompli est يُفَعْلِلُ (damma sur le préfixe, kasra avant la dernière lettre), son impératif فَعْلِلْ, son maṣdar فَعْلَلَةٌ (تَرْجَمَةٌ ; ou فِعْلَالٌ pour les verbes redoublés : زِلْزَالٌ). Les participes sont مُفَعْلِلٌ (actif) et مُفَعْلَلٌ (passif), et le passif est فُعْلِلَ (تُرْجِمَ). Le quadrilitère a deux dérivés. Le premier, تَفَعْلَلَ, est réfléchi ou passif (تَدَحْرَجَ, يَتَدَحْرَجُ, maṣdar تَدَحْرُجٌ). Le second, اِفْعَلَلَّ, redouble la dernière lettre (اِطْمَأَنَّ, يَطْمَئِنُّ, maṣdar اِطْمِئْنَانٌ). Les mots modernes empruntés entrent volontiers dans ce moule (بَرْمَجَ, programmer).",
    forme: [
      { nom: "Accompli", modele: "فَعْلَلَ", exemple: "[r:تَرْجَمَ] [s:الْمُعَلِّمُ] الْجُمْلَةَ." },
      { nom: "Inaccompli", modele: "يُفَعْلِلُ", exemple: "[s:الْمُعَلِّمُ] [a:يُ][r:تَرْجِمُ] الْجُمْلَةَ." },
      { nom: "Impératif", modele: "فَعْلِلْ", exemple: "[r:تَرْجِمْ] هَذِهِ الْجُمْلَةَ." },
      { nom: "Passif", modele: "فُعْلِلَ ← يُفَعْلَلُ", exemple: "[v:تُرْجِمَ] [s:الْكِتَابُ] إِلَى لُغَاتٍ كَثِيرَةٍ." },
      { nom: "Maṣdar et participes", modele: "فَعْلَلَةٌ · مُفَعْلِلٌ · مُفَعْلَلٌ", exemple: "[d:ال][r:تَّرْجَمَ][t:ةُ] صَعْبَةٌ." },
      { nom: "Dérivé en تَـ", modele: "تَفَعْلَلَ", exemple: "[p:تَ][r:دَحْرَجَ] [s:الْحَجَرُ] مِنَ الْجَبَلِ." },
      { nom: "Dérivé redoublé", modele: "اِفْعَلَلَّ", exemple: "[p:اِ][r:طْمَأَنَّ] [s:الْمَرِيضُ]." },
    ],
    usages: [
      { quand: "Traduire", en: "[r:تَرْجَمْتُ] هَذَا الْكِتَابَ إِلَى الْعَرَبِيَّةِ.", fr: "J'ai traduit ce livre en arabe." },
      { quand: "Le passif d'un quadrilitère", en: "[v:تُرْجِمَ] [s:الْكِتَابُ] إِلَى لُغَاتٍ كَثِيرَةٍ.", fr: "Le livre a été traduit en de nombreuses langues." },
      { quand: "Secouer", en: "[v:يُزَلْزِلُ] [s:الصَّوْتُ] الْجُدْرَانَ.", fr: "Le bruit secoue les murs." },
      { quand: "Rassurer", en: "[v:طَمْأَنَتِ] [s:الْأُمُّ] [c:وَلَدَهَا].", fr: "La mère a rassuré son enfant." },
    ],
    francais:
      "Le français n'a pas d'équivalent : un verbe a toujours « sa » longueur, sans catégorie à part. En arabe, savoir compter les consonnes de la racine permet de choisir la bonne conjugaison. Un quadrilitère se conjugue comme un verbe de forme IV pour son préfixe (يُـ avec damma), mais n'a pas de hamza initial à l'accompli, et il porte un soukoun là où le verbe de forme II porte une chadda.",
    pieges: [
      { faux: "[x:يَتَرْجِمُ] الْمُعَلِّمُ الْجُمْلَةَ.", juste: "[a:يُ][r:تَرْجِمُ] [s:الْمُعَلِّمُ] الْجُمْلَةَ.", pourquoi: "Le quadrilitère de base prend la damma sur le préfixe : يُتَرْجِمُ, pas يَتَرْجِمُ." },
      { faux: "[x:تَرْجَمْ] هَذِهِ الْجُمْلَةَ.", juste: "[r:تَرْجِمْ] هَذِهِ الْجُمْلَةَ.", pourquoi: "L'impératif garde la kasra avant la dernière lettre : فَعْلِلْ." },
      { faux: "[x:اِتْرَجَمَ] الطَّالِبُ الْجُمْلَةَ.", juste: "[r:تَرْجَمَ] [s:الطَّالِبُ] الْجُمْلَةَ.", pourquoi: "Le verbe de base n'a rien devant ses quatre lettres : pas d'alif de liaison." },
    ],
    retenir: "Quatre consonnes, moule فَعْلَلَ, inaccompli يُفَعْلِلُ, nom d'action فَعْلَلَةٌ ; avec تَـ : réfléchi (تَدَحْرَجَ) ; redoublé : اِطْمَأَنَّ.",
  },

  "ar-temps-composes": {
    regle:
      "L'arabe fabrique ses temps composés avec un auxiliaire qui porte le temps et la personne, suivi d'un verbe qui dit l'action. كَانَ + قَدْ + accompli est le plus-que-parfait (كَانَ قَدْ كَتَبَ). Avec le futur de كَانَ, on obtient le futur antérieur (سَيَكُونُ قَدْ كَتَبَ) ; sans سَـ, après إِذَا, يَكُونُ قَدْ كَتَبَ. كَانَ + سَـ + inaccompli est le futur dans le passé : « il allait écrire » (كَانَ سَيَكْتُبُ). Les verbes de durée, ظَلَّ et مَا زَالَ, se suivent d'un inaccompli : ظَلَّ يَكْتُبُ (il n'a pas cessé d'écrire), مَا زَالَ يَكْتُبُ (il écrit toujours). Pour le négatif, on nie l'auxiliaire : لَمْ يَكُنْ قَدْ كَتَبَ (il n'avait pas encore écrit), لَا يَزَالُ.",
    forme: [
      { nom: "Plus-que-parfait", modele: "كَانَ + قَدْ + accompli", exemple: "[a:كَانَ] [s:الْوَلَدُ] [k:قَدْ] [v:كَتَبَ] الدَّرْسَ." },
      { nom: "Futur antérieur", modele: "سَيَكُونُ + قَدْ + accompli", exemple: "[a:سَيَكُونُ] [s:الْأُسْتَاذُ] [k:قَدْ] [v:وَصَلَ]." },
      { nom: "Futur dans le passé", modele: "كَانَ + سَـ + inaccompli", exemple: "[a:كَانَ] [s:أَخِي] [k:سَ][v:يُسَافِرُ]." },
      { nom: "Durée", modele: "ظَلَّ + inaccompli", exemple: "[a:ظَلَّ] [s:الْجَدُّ] [v:يَحْكِي] الْقِصَصَ." },
      { nom: "Persistance", modele: "مَا زَالَ + inaccompli", exemple: "[a:مَا زِلْتُ] [v:أَقْرَأُ] الْكِتَابَ." },
      { nom: "Négation du plus-que-parfait", modele: "لَمْ يَكُنْ + قَدْ + accompli", exemple: "[a:لَمْ] [a:يَكُنِ] [s:الْمُعَلِّمُ] [k:قَدْ] [v:وَصَلَ]." },
    ],
    usages: [
      { quand: "Ce qui avait déjà eu lieu", en: "[a:كَانَ] [s:الْوَلَدُ] [k:قَدْ] [v:كَتَبَ] الدَّرْسَ قَبْلَ الْعَشَاءِ.", fr: "L'enfant avait déjà écrit la leçon avant le dîner." },
      { quand: "Ce qui sera fini à un moment futur", en: "[a:سَيَكُونُ] [s:أَبِي] [k:قَدْ] [v:رَجَعَ] قَبْلَ الْعَشَاءِ.", fr: "Mon père sera rentré avant le dîner." },
      { quand: "Une intention restée en suspens", en: "[a:كَانَ] [s:أَخِي] [k:سَ][v:يُسَافِرُ] لَكِنَّهُ مَرِضَ.", fr: "Mon frère allait voyager, mais il est tombé malade." },
      { quand: "Pas encore", en: "[a:لَمْ] [a:يَكُنِ] [s:الْمُعَلِّمُ] [k:قَدْ] [v:وَصَلَ].", fr: "Le professeur n'était pas encore arrivé." },
      { quand: "Une action qui dure encore", en: "[a:لَا يَزَالُ] [s:الطُّلَّابُ] [v:يَدْرُسُونَ].", fr: "Les étudiants étudient encore." },
    ],
    francais:
      "Le français a des temps composés (« j'avais écrit », « j'aurai écrit ») et des périphrases (« j'allais écrire », « je continue d'écrire »). L'arabe les rend avec un auxiliaire et un verbe simple, sans participe : كَانَ ne joue pas le rôle de « avoir » ou « être », il pose seulement le temps. Attention : مَا زَالَ est négatif dans la forme (ne… pas cesser) mais positif dans le sens (toujours, encore) ; et قَدْ devant un inaccompli veut dire « peut-être » : قَدْ يَكْتُبُ, « il écrira peut-être ».",
    pieges: [
      { faux: "كَانَ الْوَلَدُ [x:قَدْ يَكْتُبُ] الدَّرْسَ قَبْلَ الْعَشَاءِ.", juste: "[a:كَانَ] [s:الْوَلَدُ] [k:قَدْ] [v:كَتَبَ] الدَّرْسَ قَبْلَ الْعَشَاءِ.", pourquoi: "Pour « avait déjà écrit », il faut l'accompli après قَدْ ; قَدْ + inaccompli change le sens." },
      { faux: "[x:ظَلُّوا] الْأَطْفَالُ يَلْعَبُونَ.", juste: "[a:ظَلَّ] [s:الْأَطْفَالُ] [v:يَلْعَبُونَ].", pourquoi: "Un verbe placé devant son sujet reste au singulier ; ici, un pluriel de personnes ne le change pas." },
      { faux: "[x:مَا زِلْتَ] أَقْرَأُ الْكِتَابَ.", juste: "[a:مَا زِلْتُ] [v:أَقْرَأُ] الْكِتَابَ.", pourquoi: "L'auxiliaire et le verbe principal parlent de la même personne : ـتُ pour « je »." },
    ],
    retenir: "L'auxiliaire porte le temps : كَانَ قَدْ كَتَبَ (avait écrit), سَيَكُونُ قَدْ كَتَبَ (aura écrit), كَانَ سَيَكْتُبُ (allait écrire), ظَلَّ يَكْتُبُ (a continué d'écrire), مَا زَالَ يَكْتُبُ (écrit toujours).",
  },

  "ar-formes-rares": {
    regle:
      "La forme IX, اِفْعَلَّ, dit qu'on devient d'une couleur ou qu'on prend un défaut : اِحْمَرَّ (rougir), اِخْضَرَّ (verdir), اِصْفَرَّ (jaunir, pâlir), اِبْيَضَّ (blanchir), اِسْوَدَّ (noircir), اِعْوَجَّ (se tordre). Elle a trois consonnes, la dernière doublée ; son inaccompli est يَفْعَلُّ (يَحْمَرُّ), son maṣdar اِفْعِلَالٌ (اِحْمِرَارٌ). Devant ـتُ, la chadda se défait (اِحْمَرَرْتُ). Les formes XI à XV sont très rares ; on les reconnaît dans les textes classiques : XI اِفْعَالَّ (اِحْمَارَّ, intensité d'une couleur), XII اِفْعَوْعَلَ (اِعْشَوْشَبَ, اِحْلَوْلَى, اِخْشَوْشَنَ), XIII اِفْعَوَّلَ (très rare : اِجْلَوَّذَ, aller vite), XIV اِفْعَنْلَلَ (اِحْرَنْجَمَ, s'entasser), XV اِفْعَنْلَى (اِسْلَنْقَى, s'étendre sur le dos).",
    forme: [
      { nom: "Forme IX, accompli", modele: "اِفْعَلَّ", exemple: "[p:اِ][r:خْضَرَّ][t:تِ] الْأَشْجَارُ بَعْدَ الْمَطَرِ." },
      { nom: "Forme IX, inaccompli et maṣdar", modele: "يَفْعَلُّ · اِفْعِلَالٌ", exemple: "[s:الْوَجْهُ] [v:يَحْمَرُّ] خَجَلًا." },
      { nom: "Forme IX avec une terminaison", modele: "اِحْمَرَّ ← اِحْمَرَرْتُ", exemple: "[v:اِحْمَرَرْتُ] خَجَلًا." },
      { nom: "Forme XI", modele: "اِفْعَالَّ", exemple: "[v:اِحْمَارَّ] [s:الْجَمْرُ] فِي الْمَوْقِدِ." },
      { nom: "Forme XII", modele: "اِفْعَوْعَلَ", exemple: "[v:اِعْشَوْشَبَ] [s:الْمَرْجُ] بَعْدَ الْمَطَرِ." },
      { nom: "Forme XIV", modele: "اِفْعَنْلَلَ", exemple: "[v:اِحْرَنْجَمَ] [s:الْقَوْمُ] أَمَامَ الْبَابِ." },
      { nom: "Forme XV", modele: "اِفْعَنْلَى", exemple: "[v:اِسْلَنْقَى] [s:الطِّفْلُ] عَلَى ظَهْرِهِ." },
    ],
    usages: [
      { quand: "Une couleur qui change avec l'âge", en: "[v:اِبْيَضَّ] [s:شَعْرُ] الْجَدِّ مَعَ السِّنِّ.", fr: "Les cheveux du grand-père ont blanchi avec l'âge." },
      { quand: "Un défaut qui apparaît", en: "[v:اِعْوَجَّ] [s:الْعُودُ] مِنَ الرُّطُوبَةِ.", fr: "Le bâton s'est tordu à cause de l'humidité." },
      { quand: "Un verbe rare à reconnaître (forme XII)", en: "[v:اِخْشَوْشَنَ] [s:الْجُنْدِيُّ] فِي الْجَبَلِ.", fr: "Le soldat s'est endurci dans la montagne." },
      { quand: "Un verbe rare à reconnaître (forme XV)", en: "[v:اِسْلَنْقَى] [s:الطِّفْلُ] عَلَى ظَهْرِهِ.", fr: "L'enfant s'est allongé sur le dos." },
    ],
    francais:
      "Le français fabrique des verbes de couleur avec le suffixe « -ir » : « rouge » donne « rougir », « vert » « verdir », « jaune » « jaunir », « blanc » « blanchir ». La forme IX fait exactement cela. Les formes XI à XV n'ont pas d'équivalent : ce sont des fossiles de la langue, comme des mots latins rares ; tu ne les utilises pas, mais tu les reconnais en retirant اِ- et les lettres de trop.",
    pieges: [
      { faux: "[x:اِحْمَرَ] وَجْهُهُ خَجَلًا.", juste: "[v:اِحْمَرَّ] [s:وَجْهُهُ] خَجَلًا.", pourquoi: "La dernière lettre de la forme IX est doublée par une chadda ; sans elle, on lit un autre mot." },
      { faux: "[x:يُحْمَرُّ] الْوَجْهُ خَجَلًا.", juste: "[s:الْوَجْهُ] [v:يَحْمَرُّ] خَجَلًا.", pourquoi: "À l'inaccompli de la forme IX, le préfixe est يَـ avec fatha, comme à la forme I." },
      { faux: "[x:اِحْمَرَّتُ] خَجَلًا.", juste: "[v:اِحْمَرَرْتُ] خَجَلًا.", pourquoi: "Devant ـتُ, les deux r de la racine se séparent : اِحْمَرَرْتُ." },
    ],
    retenir: "Forme IX = couleur ou défaut, avec une chadda finale (اِحْمَرَّ) ; formes XI à XV = rares, à reconnaître : un alif de plus, un wāw doublé, un nûn caché.",
  },

  "ar-diminutif": {
    regle:
      "Le diminutif (التَّصْغِيرُ) rapetisse un nom, par la forme du mot et non par un suffixe. Trois moules principaux, selon la longueur : فُعَيْلٌ pour un nom de trois consonnes (جَبَلٌ, جُبَيْلٌ ; وَلَدٌ, وُلَيْدٌ ; كَلْبٌ, كُلَيْبٌ), فُعَيْعِلٌ pour un nom de quatre (دِرْهَمٌ, دُرَيْهِمٌ), فُعَيْعِيلٌ quand une lettre longue précède la dernière (عُصْفُورٌ, عُصَيْفِيرٌ ; مِفْتَاحٌ, مُفَيْتِيحٌ). Quand c'est un alif long qui précède la dernière lettre d'un mot de trois consonnes, il se change en yā' chaddé : كِتَابٌ donne كُتَيِّبٌ. L'alif creux revient à sa lettre d'origine (بَابٌ, بُوَيْبٌ), l'alif de فَاعِلٌ devient un wāw (شَاعِرٌ, شُوَيْعِرٌ), et les féminins reprennent leur tā' marbūṭa (شَمْسٌ, شُمَيْسَةٌ). Le sens va de la petitesse à la tendresse (بُنَيَّ, « mon petit ») et au mépris (رُجَيْلٌ).",
    forme: [
      { nom: "Trois lettres", modele: "فُعَيْلٌ", exemple: "[d:الْ][r:جُبَ][p:يْ][r:لُ] قَرِيبٌ مِنَ الْقَرْيَةِ." },
      { nom: "Quatre lettres", modele: "فُعَيْعِلٌ", exemple: "أَخَذْتُ [r:دُرَ][p:يْ][r:هِمًا] مِنْ أَبِي." },
      { nom: "Lettre longue avant la dernière", modele: "فُعَيْعِيلٌ", exemple: "[d:الْ][r:عُصَ][p:يْ][r:فِ][p:ي][r:رُ] عَلَى الشَّجَرَةِ." },
      { nom: "Alif long du milieu", modele: "فُعَيِّلٌ", exemple: "اِشْتَرَيْتُ [r:كُتَ][p:يِّ][r:بًا] عَنِ الْحَدِيقَةِ." },
      { nom: "Nom féminin", modele: "فُعَيْلَةٌ", exemple: "هَذِهِ [r:شُمَ][p:يْ][r:سَةٌ] جَمِيلَةٌ." },
    ],
    usages: [
      { quand: "La petitesse", en: "[d:الْ][n:وُلَيْدُ] يَلْعَبُ فِي الْحَدِيقَةِ.", fr: "Le petit garçon joue dans le jardin." },
      { quand: "La tendresse", en: "يَا [n:بُنَيَّتِي]، اِجْلِسِي مَعِي.", fr: "Ma petite fille, assieds-toi avec moi." },
      { quand: "Le mépris", en: "هَذَا [n:شُوَيْعِرٌ] لَا يَعْرِفُ الْوَزْنَ.", fr: "Ce rimailleur ne connaît pas la métrique." },
      { quand: "« Peu avant, peu après »", en: "[n:قُبَيْلَ] الْفَجْرِ يَهْدَأُ الْحَيُّ.", fr: "Peu avant l'aube, le quartier se calme." },
    ],
    francais:
      "Le français rapetisse avec des suffixes (« -ette », « -on », « -eau » : « maisonnette », « chaton », « louveteau ») et laisse au ton la tendresse ou le mépris. L'arabe rapetisse en changeant les voyelles du mot, et c'est le contexte qui dit le sentiment. Tu le rencontres surtout dans les noms propres (عُمَيْرٌ de عُمَرُ, حُسَيْنٌ de حَسَنٌ) et dans quelques mots figés (قُبَيْلَ, بُعَيْدَ).",
    pieges: [
      { faux: "[x:جَبِيلٌ]", juste: "[n:جُبَيْلٌ]", pourquoi: "Le diminutif commence par une damma, puis une fatha, puis un yā' avec soukoun." },
      { faux: "[x:شُمَيْسٌ]", juste: "[n:شُمَيْسَةٌ]", pourquoi: "Un nom féminin de trois lettres reprend son tā' marbūṭa." },
      { faux: "[x:كُتَيْبٌ]", juste: "[n:كُتَيِّبٌ]", pourquoi: "Un alif long du milieu devient un yā' avec chadda, pas un yā' simple." },
      { faux: "[x:دُرَيْهَمٌ]", juste: "[n:دُرَيْهِمٌ]", pourquoi: "Pour un mot de quatre lettres, la lettre après le yā' prend une kasra." },
    ],
    retenir: "Damma, fatha, yā' avec soukoun : فُعَيْلٌ ; kasra avant la dernière lettre (دُرَيْهِمٌ) ; lettre longue changée en yā' (عُصَيْفِيرٌ, كُتَيِّبٌ) ; tā' marbūṭa pour le féminin.",
  },
};
