import type { Cours } from "../types";

/* Le Polyglotte, arabe : l'explication des leçons de conjugaison ajoutées (palier « b »). */
export const COURS: Record<string, Cours> = {
  "ar-forme-8-assimilations": {
    regle:
      "À la forme VIII (اِفْتَعَلَ), le tâ du moule se place juste après la 1re radicale. Il change pour rester facile à prononcer. Après ص ض ط ظ (lettres lourdes), il devient ط : اِصْطَدَمَ (ص د م), اِضْطَرَّ (ض ر ر). Après ز د ذ (lettres sonores), il devient د : اِزْدَحَمَ (ز ح م), et pour ذ, les deux lettres voisines se fondent en un dāl doublé : اِدَّخَرَ (ذ خ ر). Si la 1re radicale est و ou ء, elle devient tâ et se fond dans le tâ du moule : اِتَّصَلَ (و ص ل), اِتَّخَذَ (أ خ ذ). Les autres lettres laissent le tâ intact : اِجْتَمَعَ. Cette règle ne change pas les voyelles : inaccompli en يَفْتَعِلُ, maṣdar en اِفْتِعَالٌ.",
    forme: [
      { nom: "Après une lettre lourde : ص ض ط ظ", modele: "ص ض ط ظ + ت → ط", exemple: "[s:السَّائِقُ] [v:اِصْطَدَمَ] بِالْجِدَارِ." },
      { nom: "Après une lettre sonore : ز د ذ", modele: "ز د ذ + ت → د", exemple: "[s:الشَّارِعُ] [v:اِزْدَحَمَ] بِالسَّيَّارَاتِ." },
      { nom: "Racine commençant par و ou ء", modele: "و ou ء + ت → تّ", exemple: "[s:الطَّالِبُ] [v:اِتَّخَذَ] قَرَارًا." },
      { nom: "Inaccompli", modele: "يَفْتَعِلُ", exemple: "[s:الْأَبُ] [v:يَدَّخِرُ] مَالًا." },
      { nom: "Maṣdar", modele: "اِفْتِعَالٌ", exemple: "[n:اِتِّخَاذُ] الْقَرَارِ [j:صَعْبٌ]." },
    ],
    usages: [
      { quand: "Heurter (ص د م)", en: "[v:اِصْطَدَمَتِ] [s:السَّيَّارَةُ] بِالْحَائِطِ.", fr: "La voiture a heurté le mur." },
      { quand: "Être contraint (ض ر ر, verbe sourd)", en: "[v:اِضْطَرَّ] [s:الْمُسَافِرُ] إِلَى الْمَبِيتِ.", fr: "Le voyageur a été contraint de passer la nuit." },
      { quand: "Économiser (ذ خ ر)", en: "[v:اِدَّخَرَ] [s:الْأَبُ] مَالًا.", fr: "Le père a mis de l'argent de côté." },
      { quand: "Prendre, adopter (أ خ ذ)", en: "[v:اِتَّخَذَ] [s:الْمُدِيرُ] قَرَارًا.", fr: "Le directeur a pris une décision." },
      { quand: "Contacter (و ص ل)", en: "[s:الْأَبُ] [v:يَتَّصِلُ] بِالْمُعَلِّمِ.", fr: "Le père contacte le professeur." },
    ],
    francais:
      "Le français fait la même chose sans le dire : « in-possible » devient « impossible » et « in-lisible » devient « illisible » pour que le mot se prononce bien. L'arabe écrit ces changements, et il faut les défaire en pensée pour trouver la racine dans le dictionnaire.",
    pieges: [
      { faux: "[x:اِصْتَدَمَ] السَّائِقُ بِالْجِدَارِ.", juste: "[v:اِصْطَدَمَ] [s:السَّائِقُ] بِالْجِدَارِ.", pourquoi: "Après le ṣād, le tâ du moule devient ṭā'." },
      { faux: "[x:اِذْتَخَرَ] الْأَبُ مَالًا.", juste: "[v:اِدَّخَرَ] [s:الْأَبُ] مَالًا.", pourquoi: "Après le dhāl, le tâ devient dāl, puis les deux lettres voisines se fondent." },
      { faux: "[x:اِئْتَخَذَ] الطَّالِبُ قَرَارًا.", juste: "[v:اِتَّخَذَ] [s:الطَّالِبُ] قَرَارًا.", pourquoi: "Le hamza initial de أَخَذَ devient tâ et se fond dans le tâ du moule." },
    ],
    retenir: "Forme VIII : le tâ devient ط après ص ض ط ظ, د après ز د ذ, et se fond avec و ou ء initial (اِتَّصَلَ, اِتَّخَذَ).",
  },

  "ar-trois-modes": {
    regle:
      "L'inaccompli a trois modes. L'indicatif (الْمَرْفُوعُ) est le mode ordinaire : il finit par une damma (يَكْتُبُ) ou par un nûn (يَكْتُبُونَ). Le subjonctif (الْمَنْصُوبُ) vient après أَنْ, لَنْ, كَيْ, لِكَيْ, حَتَّى : il finit par une fatha (يَكْتُبَ). L'apocopé (الْمَجْزُومُ) vient après لَمْ, لَا de défense, la lâm d'ordre et les mots de condition : il finit par un soukoun (يَكْتُبْ). Pour les cinq verbes (يَفْعَلَانِ, تَفْعَلَانِ, يَفْعَلُونَ, تَفْعَلُونَ, تَفْعَلِينَ), le nûn final est la marque de l'indicatif : il tombe au subjonctif et à l'apocopé, et on ajoute un alif muet après le wâw du pluriel (لَنْ يَكْتُبُوا). Le nûn du féminin pluriel (يَكْتُبْنَ) reste toujours : c'est le pronom « elles ».",
    forme: [
      { nom: "Indicatif", modele: "يَفْعَلُ", exemple: "[s:الْوَلَدُ] [v:يَكْتُ][t:بُ] الدَّرْسَ." },
      { nom: "Subjonctif", modele: "أَنْ / لَنْ / كَيْ + يَفْعَلَ", exemple: "أُرِيدُ [a:أَنْ] [v:أَكْتُ][t:بَ] الدَّرْسَ." },
      { nom: "Apocopé", modele: "لَمْ / لَا / لِ + يَفْعَلْ", exemple: "[a:لَمْ] [v:يَكْتُ][t:بْ] دَرْسَهُ." },
      { nom: "Cinq verbes : indicatif", modele: "يَفْعَلُونَ", exemple: "[o:هُمْ] [v:يَكْتُبُو][t:نَ]." },
      { nom: "Cinq verbes : subjonctif et apocopé", modele: "يَفْعَلُوا", exemple: "[a:لَمْ] [v:يَكْتُبُو][m:ا]." },
    ],
    usages: [
      { quand: "Indicatif : l'action en cours ou habituelle", en: "[s:الْمُسْلِمُ] [v:يَصُومُ] فِي رَمَضَانَ.", fr: "Le musulman jeûne pendant le Ramadan." },
      { quand: "Subjonctif après أَنْ (vouloir, pouvoir)", en: "[v:أُرِيدُ] [a:أَنْ] [v:أَتَعَلَّمَ] الْعَرَبِيَّةَ.", fr: "Je veux apprendre l'arabe." },
      { quand: "Subjonctif après لِكَيْ (le but)", en: "[v:يَدْرُسُ] لِ[a:كَيْ] [v:يَنْجَحَ].", fr: "Il étudie pour réussir." },
      { quand: "Subjonctif après حَتَّى (jusqu'à ce que)", en: "[v:اِنْتَظَرْتُ] [a:حَتَّى] [v:يَصِلَ] الْأَبُ.", fr: "J'ai attendu jusqu'à ce que le père arrive." },
      { quand: "Apocopé après لَا de défense", en: "[a:لَا] [v:تَكْذِبْ].", fr: "Ne mens pas." },
    ],
    francais:
      "Le français a lui aussi des modes qui changent la fin du verbe après certaines conjonctions : « il vient » devient « pour qu'il vienne ». L'arabe est plus régulier : il suffit de regarder la particule, puis la voyelle finale ou le nûn.",
    pieges: [
      { faux: "[x:لَنْ] يَكْتُبُونَ الدَّرْسَ.", juste: "[a:لَنْ] [v:يَكْتُبُوا] الدَّرْسَ.", pourquoi: "Après لَنْ, le nûn des cinq verbes tombe." },
      { faux: "[x:لَمْ] يَكْتُبَ الْوَلَدُ الدَّرْسَ.", juste: "[a:لَمْ] [v:يَكْتُبِ] الْوَلَدُ الدَّرْسَ.", pourquoi: "Après لَمْ, on a un soukoun (une kasra devant الْ), jamais une fatha." },
      { faux: "[x:لَمْ] يَكْتُبْنَ الْبَنَاتُ.", juste: "[a:لَمْ] [v:يَكْتُبْنَ] الْبَنَاتُ.", pourquoi: "Ce nûn est le pronom « elles » : il ne tombe jamais." },
    ],
    retenir: "Damma ou nûn : indicatif ; fatha : subjonctif ; soukoun : apocopé ; le nûn des cinq verbes tombe aux deux derniers modes.",
  },

  "ar-verbes-prepositions": {
    regle:
      "En arabe, beaucoup de verbes se construisent avec une préposition précise, qu'il faut apprendre avec le verbe. Elle ne correspond pas toujours à la préposition française, et elle peut changer le sens du verbe : رَغِبَ فِي (désirer) et رَغِبَ عَنْ (se détourner de), بَحَثَ عَنْ (chercher) et بَحَثَ فِي (examiner), قَامَ بِـ (accomplir) et قَامَ مِنْ (se lever de). D'autres verbes ont un seul emploi : اِعْتَمَدَ عَلَى (compter sur), اِنْتَهَى مِنْ (finir de), حَصَلَ عَلَى (obtenir). Le complément qui suit la préposition est au génitif.",
    forme: [
      { nom: "Désirer", modele: "رَغِبَ فِي", exemple: "[v:رَغِبَ] [s:الطَّالِبُ] [k:فِي] تَعَلُّمِ الْعَرَبِيَّةِ." },
      { nom: "Chercher", modele: "بَحَثَ عَنْ", exemple: "[v:بَحَثَ] [s:الْأَبُ] [k:عَنْ] عَمَلٍ." },
      { nom: "Compter sur", modele: "اِعْتَمَدَ عَلَى", exemple: "[v:اِعْتَمَدَ] [s:الْوَلَدُ] [k:عَلَى] نَفْسِهِ." },
      { nom: "Accomplir", modele: "قَامَ بِـ", exemple: "[v:قَامَ] [s:الْمُعَلِّمُ] [k:بِ]وَاجِبِهِ." },
      { nom: "Finir de", modele: "اِنْتَهَى مِنْ", exemple: "[v:اِنْتَهَى] [s:الطَّالِبُ] [k:مِنَ] الْوَاجِبِ." },
    ],
    usages: [
      { quand: "Se détourner de (رَغِبَ عَنْ)", en: "[v:رَغِبَ] [s:الشَّابُّ] [k:عَنِ] الْمَالِ الْحَرَامِ.", fr: "Le jeune homme s'est détourné de l'argent illicite." },
      { quand: "Examiner (بَحَثَ فِي)", en: "[v:بَحَثَ] [s:الْعَالِمُ] [k:فِي] الْمَسْأَلَةِ.", fr: "Le savant a examiné la question." },
      { quand: "Se lever de (قَامَ مِنْ)", en: "[v:قَامَ] [s:الْوَلَدُ] [k:مِنْ] مَكَانِهِ.", fr: "L'enfant s'est levé de sa place." },
      { quand: "Obtenir (حَصَلَ عَلَى)", en: "[v:حَصَلَ] [s:أَخِي] [k:عَلَى] شَهَادَةٍ.", fr: "Mon frère a obtenu un diplôme." },
      { quand: "Aboutir à (اِنْتَهَى إِلَى)", en: "[v:اِنْتَهَى] [s:الْبَحْثُ] [k:إِلَى] نَتِيجَةٍ.", fr: "La recherche a abouti à un résultat." },
    ],
    francais:
      "Le français a le même phénomène : « penser à », « penser de », « penser que » changent de sens. Mais l'arabe n'utilise pas les mêmes prépositions : on « cherche » avec « de » (عَنْ), alors que le français dit « chercher » sans préposition ; on « obtient » avec « sur » (عَلَى), alors que le français n'a aucune préposition pour « obtenir ».",
    pieges: [
      { faux: "[x:بَحَثَ] الْأَبُ عَمَلًا.", juste: "[v:بَحَثَ] [s:الْأَبُ] [k:عَنْ] عَمَلٍ.", pourquoi: "Pour « chercher », la préposition عَنْ est obligatoire." },
      { faux: "حَصَلَ أَخِي [x:مِنْ] شَهَادَةٍ.", juste: "[v:حَصَلَ] [s:أَخِي] [k:عَلَى] شَهَادَةٍ.", pourquoi: "On obtient avec عَلَى, pas avec مِنْ." },
      { faux: "اِعْتَمَدَ الْوَلَدُ [x:فِي] نَفْسِهِ.", juste: "[v:اِعْتَمَدَ] [s:الْوَلَدُ] [k:عَلَى] نَفْسِهِ.", pourquoi: "Compter sur se dit اِعْتَمَدَ عَلَى." },
    ],
    retenir: "Apprends le verbe avec sa préposition : رَغِبَ فِي ≠ رَغِبَ عَنْ, بَحَثَ عَنْ ≠ بَحَثَ فِي, قَامَ بِـ, اِنْتَهَى مِنْ, حَصَلَ عَلَى.",
  },

  "ar-faibles-formes-derivees": {
    regle:
      "Les règles des verbes faibles vues à la forme I valent aux formes dérivées. Un creux (أَقَامَ, اِخْتَارَ, اِسْتَقَامَ) garde un alif long et le raccourcit devant un soukoun : أَقَمْتُ, اِخْتَرْتُ, اِسْتَقَمْتُ, لَمْ يُقِمْ. Son maṣdar à la forme IV ou X perd l'alif et reçoit ة : إِقَامَةٌ, اِسْتِقَامَةٌ ; à la forme VIII, il garde l'alif : اِخْتِيَارٌ. Un défectueux (أَعْطَى, اِنْتَهَى, تَمَنَّى) finit par un alif maqṣūra ; le yâ reparaît devant ـتُ (أَعْطَيْتُ), s'efface devant ـُوا (أَعْطَوْا) et tombe à l'apocopé (لَمْ يُعْطِ). Un sourd (أَحَبَّ, اِحْتَلَّ) sépare ses deux lettres identiques devant ـتُ (أَحْبَبْتُ, اِحْتَلَلْتُ) et les garde fondues devant une voyelle (أَحَبَّ, لَمْ يُحِبَّ).",
    forme: [
      { nom: "IV creux", modele: "أَقَامَ يُقِيمُ إِقَامَةٌ", exemple: "[v:أَقَامَ] [s:الْأَبُ] فِي الْمَدِينَةِ سَنَةً." },
      { nom: "VIII creux", modele: "اِخْتَارَ يَخْتَارُ اِخْتِيَارٌ", exemple: "[o:أَنَا] [r:اِخْتَرْ][t:تُ] هَذَا الْكِتَابَ." },
      { nom: "X creux", modele: "اِسْتَقَامَ يَسْتَقِيمُ اِسْتِقَامَةٌ", exemple: "[v:اِسْتَقَامَ] [s:الرَّجُلُ] عَلَى الصِّدْقِ." },
      { nom: "IV défectueux", modele: "أَعْطَى يُعْطِي إِعْطَاءٌ", exemple: "[v:أَعْطَى] [s:الْأَبُ] اِبْنَهُ كِتَابًا." },
      { nom: "V défectueux", modele: "تَمَنَّى يَتَمَنَّى تَمَنٍّ", exemple: "[v:تَمَنَّى] [s:الطَّالِبُ] أَنْ [v:يَنْتَهِيَ] الدَّرْسُ." },
      { nom: "IV sourd", modele: "أَحَبَّ يُحِبُّ", exemple: "[o:أَنَا] [r:أَحْبَبْ][t:تُ] الْعِلْمَ." },
      { nom: "VIII sourd", modele: "اِحْتَلَّ يَحْتَلُّ اِحْتِلَالٌ", exemple: "[v:اِحْتَلَّ] [s:الْجَيْشُ] الْمَدِينَةَ." },
    ],
    usages: [
      { quand: "Creux à l'apocopé", en: "[a:لَمْ] [v:يُقِمِ] [s:الْأَبُ] فِي الْمَدِينَةِ.", fr: "Le père n'a pas résidé en ville." },
      { quand: "Défectueux avec « je »", en: "[o:أَنَا] [v:أَعْطَيْتُ] الْوَلَدَ كِتَابًا.", fr: "J'ai donné un livre à l'enfant." },
      { quand: "Défectueux avec « ils »", en: "[v:اِنْتَهَوْا] مِنَ الدَّرْسِ.", fr: "Ils ont fini le cours." },
      { quand: "Sourd à la 3e personne", en: "[s:الْوَلَدُ] [v:يُحِبُّ] الْعِلْمَ.", fr: "L'enfant aime le savoir." },
      { quand: "Sourd à l'apocopé", en: "[a:لَمْ] [v:يَحْتَلَّ] [s:الْجَيْشُ] الْمَدِينَةَ.", fr: "L'armée n'a pas occupé la ville." },
    ],
    francais:
      "Le français a des verbes irréguliers dont le radical change selon la personne (« aller : je vais, nous allons »). En arabe, les changements sont réguliers : il suffit de reconnaître le type de racine (creux, défectueux, sourd) puis d'appliquer la règle de la forme I au moule de la forme dérivée.",
    pieges: [
      { faux: "[x:أَقَامْتُ] فِي الْمَدِينَةِ سَنَةً.", juste: "[v:أَقَمْتُ] فِي الْمَدِينَةِ سَنَةً.", pourquoi: "Devant ـتُ, l'alif d'un creux tombe." },
      { faux: "لَمْ [x:يَنْتَهِي] الدَّرْسُ.", juste: "[a:لَمْ] [v:يَنْتَهِ] الدَّرْسُ.", pourquoi: "À l'apocopé, le yâ final d'un défectueux tombe." },
      { faux: "[x:أَحَبَّتُ] الْعِلْمَ.", juste: "[v:أَحْبَبْتُ] الْعِلْمَ.", pourquoi: "Devant ـتُ, les deux lettres identiques d'un sourd se séparent." },
    ],
    retenir: "Un verbe faible garde sa règle à toutes les formes : le creux raccourcit, le défectueux perd sa fin à l'apocopé, le sourd se sépare devant ـتُ.",
  },

  "ar-imperatif-faibles": {
    regle:
      "L'impératif se forme à partir de l'apocopé de « tu » : on retire le préfixe تَـ, et on ajoute un alif de liaison si le mot commence par un soukoun. Verbes creux : قُلْ, بِعْ, نَمْ (la voyelle longue se raccourcit). Verbes défectueux : اُدْعُ, اِرْمِ, اِنْسَ (la lettre faible finale tombe ; la voyelle de l'alif de liaison est une damma si la 2e radicale porte une damma à l'inaccompli, une kasra sinon). Trois verbes hamzés perdent leur hamza : كُلْ, خُذْ, مُرْ. Les verbes à la fois assimilés et défectueux وَقَى et وَعَى se réduisent à une lettre : قِ, عِ. Le verbe sourd a deux formes : رُدَّ ou اُرْدُدْ. Au féminin et au pluriel, la lettre faible ou le hamza reparaît : قُولِي, اُدْعِي, كُلِي, قِي ; قُولُوا, اُدْعُوا, كُلُوا, قُوا.",
    forme: [
      { nom: "Creux", modele: "قُلْ · بِعْ · نَمْ", exemple: "[v:نَمْ] مُبَكِّرًا." },
      { nom: "Défectueux", modele: "اُدْعُ · اِرْمِ · اِنْسَ", exemple: "[v:اُدْعُ] صَدِيقَكَ إِلَى الْبَيْتِ." },
      { nom: "Hamzé", modele: "كُلْ · خُذْ · مُرْ", exemple: "[v:خُذْ] كِتَابَكَ." },
      { nom: "Assimilé et défectueux", modele: "قِ · عِ", exemple: "[v:قِ] نَفْسَكَ مِنَ الْكَسَلِ." },
      { nom: "Sourd", modele: "رُدَّ · اُرْدُدْ", exemple: "[v:مُدَّ] يَدَكَ." },
    ],
    usages: [
      { quand: "Dire la vérité (creux)", en: "[v:قُلِ] الْحَقَّ.", fr: "Dis la vérité." },
      { quand: "Féminin d'un creux", en: "[v:نَامِي] [k:يَا] [s:فَاطِمَةُ].", fr: "Dors, Fatima." },
      { quand: "Pluriel d'un défectueux", en: "[v:اُدْعُوا] الضُّيُوفَ.", fr: "Invitez les hôtes." },
      { quand: "Pluriel d'un hamzé", en: "[v:كُلُوا] مِنَ الطَّعَامِ.", fr: "Mangez de la nourriture." },
      { quand: "Retenir (verbe وَعَى)", en: "[v:عِ] الدَّرْسَ.", fr: "Retiens la leçon." },
    ],
    francais:
      "Le français raccourcit aussi certains impératifs (« tu vas » devient « va », « tu prends » devient « prends »). L'arabe fait de même, mais avec une règle précise : on part de l'apocopé, et les lettres faibles ou le hamza tombent.",
    pieges: [
      { faux: "[x:قُولْ] الْحَقَّ.", juste: "[v:قُلِ] الْحَقَّ.", pourquoi: "La voyelle longue du creux se raccourcit à l'impératif (et la kasra évite deux soukouns devant الْ)." },
      { faux: "[x:اُرْمِ] الْكُرَةَ.", juste: "[v:اِرْمِ] الْكُرَةَ.", pourquoi: "La 2e radicale de يَرْمِي porte une kasra : l'alif de liaison prend une kasra." },
      { faux: "[x:اِأْكُلْ] مِنَ الطَّعَامِ.", juste: "[v:كُلْ] مِنَ الطَّعَامِ.", pourquoi: "Le hamza de أَكَلَ tombe à l'impératif : كُلْ." },
    ],
    retenir: "Impératif = apocopé de « tu » sans le préfixe : قُلْ, بِعْ, اُدْعُ, اِرْمِ, كُلْ, خُذْ, مُرْ, قِ, عِ, رُدَّ.",
  },

  "ar-apocope-autres": {
    regle:
      "L'apocopé n'est pas commandé que par لَمْ. لَمَّا + apocopé veut dire « pas encore » : لَمَّا يَصِلْ (il n'est pas encore arrivé). Attention : لَمَّا suivi de l'accompli veut dire « quand » (لَمَّا وَصَلَ). La lâm de l'ordre (لِ) + apocopé donne un ordre à la 3e personne ou à « nous » : لِيَكْتُبْ (qu'il écrive), لِنَبْدَأْ (que nous commencions). Après فَ ou وَ, cette lâm prend un soukoun : فَلْنَبْدَأْ. Enfin, après un ordre, le verbe qui donne la conséquence est à l'apocopé, sans particule : اُدْرُسْ تَنْجَحْ (étudie, tu réussiras).",
    forme: [
      { nom: "Pas encore", modele: "لَمَّا + يَفْعَلْ", exemple: "[a:لَمَّا] [v:يَصِلِ] [s:الضُّيُوفُ]." },
      { nom: "Ordre à la 3e personne", modele: "لِ + يَفْعَلْ", exemple: "[a:لِ][v:يَكْتُبْ] [s:كُلُّ طَالِبٍ] دَرْسَهُ." },
      { nom: "Ordre à « nous »", modele: "فَلْ + نَفْعَلْ", exemple: "[k:فَ][a:لْ][v:نَبْدَأْ] بِاسْمِ اللّٰهِ." },
      { nom: "Réponse à un ordre", modele: "افْعَلْ + تَفْعَلْ", exemple: "[v:اُدْرُسْ] [v:تَنْجَحْ]." },
    ],
    usages: [
      { quand: "Pas encore", en: "[a:لَمَّا] [v:يَذْهَبِ] [s:الْوَلَدُ] إِلَى الْمَدْرَسَةِ.", fr: "L'enfant n'est pas encore allé à l'école." },
      { quand: "Ordre à la 3e personne du féminin", en: "[a:لِ][v:تَكْتُبِ] [s:الْبِنْتُ] رِسَالَةً.", fr: "Que la fille écrive une lettre." },
      { quand: "Ordre à la 3e personne du pluriel", en: "[a:لِ][v:يَذْهَبُوا] إِلَى الْمَسْجِدِ.", fr: "Qu'ils aillent à la mosquée." },
      { quand: "Réponse à un ordre", en: "[v:اِجْتَهِدْ] [v:تَنَلْ] مَا تُرِيدُ.", fr: "Efforce-toi, tu obtiendras ce que tu veux." },
    ],
    francais:
      "Le français rend « pas encore » par un adverbe, alors que l'arabe le dit avec une particule et l'apocopé. La lâm d'ordre correspond au « que » du subjonctif d'ordre (« qu'il écrive »). La réponse à un ordre ressemble à « étudie et tu réussiras » : l'arabe supprime le « et ».",
    pieges: [
      { faux: "[x:لَمَّا] يَصِلُ الضُّيُوفُ.", juste: "[a:لَمَّا] [v:يَصِلِ] [s:الضُّيُوفُ].", pourquoi: "Après لَمَّا (pas encore), le verbe est à l'apocopé." },
      { faux: "اُدْرُسْ [x:تَنْجَحُ].", juste: "[v:اُدْرُسْ] [v:تَنْجَحْ].", pourquoi: "La réponse à un ordre est à l'apocopé, pas à l'indicatif." },
      { faux: "[x:لِيَذْهَبُونَ] إِلَى الْمَسْجِدِ.", juste: "[a:لِ][v:يَذْهَبُوا] إِلَى الْمَسْجِدِ.", pourquoi: "Après la lâm d'ordre, le nûn de يَذْهَبُونَ tombe." },
    ],
    retenir: "لَمَّا + apocopé : pas encore ; لِ + apocopé : ordre à la 3e personne ou à « nous » ; après un ordre, la conséquence est à l'apocopé.",
  },

  "ar-deux-complements": {
    regle:
      "Certains verbes ont deux compléments directs, tous deux à l'accusatif, sans préposition : أَعْطَى (donner), مَنَحَ (accorder), سَمَّى (nommer), أَلْبَسَ (habiller quelqu'un de), عَلَّمَ (enseigner). La personne qui reçoit vient en premier, la chose remise en second. Si la personne est un pronom, il s'attache au verbe : أَعْطَانِي, عَلَّمَنِي. Avec سَمَّى, le 2e complément est le nom donné. Le sujet reste au nominatif.",
    forme: [
      { nom: "Ordre des mots", modele: "فِعْلٌ + فَاعِلٌ + مَفْعُولٌ أَوَّلُ + مَفْعُولٌ ثَانٍ", exemple: "[v:أَعْطَى] [s:الْأَبُ] [c:الْوَلَدَ] [n:كِتَابًا]." },
      { nom: "Pronom attaché", modele: "فِعْلٌ + ضَمِيرٌ + فَاعِلٌ + مَفْعُولٌ", exemple: "[v:عَلَّمَ][c:نِي] [s:أَبِي] [n:الصَّبْرَ]." },
    ],
    usages: [
      { quand: "Donner", en: "[v:أَعْطَى] [s:الْمُعَلِّمُ] [c:الطَّالِبَ] [n:كِتَابًا].", fr: "Le professeur a donné un livre à l'étudiant." },
      { quand: "Accorder", en: "[v:مَنَحَ] [s:الْمُدِيرُ] [c:الطَّالِبَ] [n:جَائِزَةً].", fr: "Le directeur a accordé un prix à l'étudiant." },
      { quand: "Nommer", en: "[v:سَمَّى] [s:الْأَبُ] [c:اِبْنَهُ] [n:مُحَمَّدًا].", fr: "Le père a appelé son fils Muhammad." },
      { quand: "Habiller de", en: "[v:أَلْبَسَتِ] [s:الْأُمُّ] [c:الطِّفْلَ] [n:مِعْطَفًا].", fr: "La mère a fait porter un manteau à l'enfant." },
      { quand: "Enseigner", en: "[v:عَلَّمَ] [s:الْمُعَلِّمُ] [c:الطُّلَّابَ] [n:الْقِرَاءَةَ].", fr: "Le professeur a enseigné la lecture aux étudiants." },
    ],
    francais:
      "Le français dit « donner un livre à l'enfant », avec « à » devant la personne. L'arabe n'a pas de préposition : les deux compléments se suivent à l'accusatif. Quand la personne est un pronom, il est collé au verbe, comme « il m'a donné ».",
    pieges: [
      { faux: "مَنَحَ الْمُدِيرُ [x:الطَّالِبُ] جَائِزَةً.", juste: "[v:مَنَحَ] [s:الْمُدِيرُ] [c:الطَّالِبَ] [n:جَائِزَةً].", pourquoi: "Le 1er complément est à l'accusatif." },
      { faux: "سَمَّى الْأَبُ اِبْنَهُ [x:مُحَمَّدٌ].", juste: "[v:سَمَّى] [s:الْأَبُ] [c:اِبْنَهُ] [n:مُحَمَّدًا].", pourquoi: "Le nom donné est le 2e complément : accusatif." },
      { faux: "عَلَّمَ أَبِي [x:أَنَا] الصَّبْرَ.", juste: "[v:عَلَّمَ][c:نِي] [s:أَبِي] [n:الصَّبْرَ].", pourquoi: "Le pronom complément s'attache au verbe." },
    ],
    retenir: "Deux compléments directs, tous deux à l'accusatif : la personne d'abord, la chose ensuite (أَعْطَى الْوَلَدَ كِتَابًا).",
  },
};
