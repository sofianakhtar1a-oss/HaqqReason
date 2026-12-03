import type { Cours } from "../types";

/** Arabe, grammaire, paliers C1 et C2 : l'explication en français de chaque leçon. */
export const COURS: Record<string, Cours> = {
  "ar-cinq-noms": {
    regle:
      "Cinq noms, appelés الْأَسْمَاءُ الْخَمْسَةُ (les cinq noms), ont une déclinaison à part quand ils sont annexés à un nom ou à un pronom (sauf « mon ») : أَبٌ (père), أَخٌ (frère), حَمٌ (beau-parent), فَمٌ (bouche, qui devient فُو) et ذُو (possesseur de). Au lieu de la damma, de la fatha et de la kasra, la dernière lettre devient une voyelle longue : ـُو au nominatif, ـَا à l'accusatif, ـِي au génitif. Il n'y a jamais de tanwîn devant un nom annexé. Cette déclinaison ne vaut qu'au singulier (le pluriel est ordinaire : آبَاءٌ, إِخْوَةٌ). Le cas se lit donc dans la lettre finale.",
    forme: [
      { nom: "Nominatif", modele: "nom + ـُو + complément au génitif", exemple: "[n:أَبُ][t:و] [c:مُحَمَّدٍ]" },
      { nom: "Accusatif", modele: "nom + ـَا + complément au génitif", exemple: "[n:أَبَ][t:ا] [c:مُحَمَّدٍ]" },
      { nom: "Génitif", modele: "nom + ـِي + complément au génitif", exemple: "[n:أَبِ][t:ي] [c:مُحَمَّدٍ]" },
      { nom: "Avec un pronom", modele: "nom + voyelle longue + pronom attaché", exemple: "[n:أَخُ][t:و][o:هُ]" },
    ],
    usages: [
      { quand: "Le père ou le frère de quelqu'un, sujet", en: "[v:جَاءَ] [n:أَخُ][t:و] [c:خَالِدٍ].", fr: "Le frère de Khalid est venu." },
      { quand: "Complément d'objet", en: "[v:رَأَيْتُ] [n:أَبَ][t:ا] [c:سَعِيدٍ].", fr: "J'ai vu le père de Saïd." },
      { quand: "Après une préposition", en: "[v:سَلَّمْتُ] عَلَى [n:أَخِ][t:ي] [c:عَلِيٍّ].", fr: "J'ai salué le frère d'Ali." },
      { quand: "Qui possède une qualité (ذُو)", en: "هُوَ رَجُلٌ [n:ذُ][t:و] [c:عِلْمٍ].", fr: "C'est un homme de science." },
      { quand: "La bouche avec un pronom", en: "[v:فَتَحَ] الطِّفْلُ [n:فَ][t:ا][o:هُ].", fr: "L'enfant a ouvert la bouche." },
    ],
    francais:
      "En français, « père » et « frère » ne changent jamais, quel que soit leur rôle. En arabe, ces cinq noms gardent une trace du rôle dans leur lettre finale, mais seulement quand ils sont annexés. ذُو n'existe que de cette façon : on l'emploie à la place de « de » dans « un homme de savoir ». Le piège est donc d'écrire أَبٌ avec tanwîn devant un nom annexé, ou d'appliquer la règle à « mon père » (أَبِي), qui ne change pas.",
    pieges: [
      { faux: "[x:رَأَيْتُ أَبُو خَالِدٍ]", juste: "[v:رَأَيْتُ] [n:أَبَ][t:ا] [c:خَالِدٍ]", pourquoi: "Complément d'objet : accusatif, donc ـَا." },
      { faux: "[x:هٰذَا أَبٌ خَالِدٍ]", juste: "هٰذَا [n:أَبُ][t:و] [c:خَالِدٍ]", pourquoi: "Un nom annexé n'a pas de tanwîn : on met la voyelle longue." },
      { faux: "[x:جَاءَ أَبُوي]", juste: "[v:جَاءَ] [n:أَبِ][o:ي]", pourquoi: "Avec « mon » (ـِي), le mot ne varie plus : on écrit toujours أَبِي." },
    ],
    retenir: "Annexés, أَبٌ, أَخٌ, حَمٌ, فُو et ذُو prennent ـُو au nominatif, ـَا à l'accusatif et ـِي au génitif.",
  },

  "ar-complements": {
    regle:
      "Quatre compléments se mettent à l'accusatif. Le complément absolu (الْمَفْعُولُ الْمُطْلَقُ) est le nom d'action du verbe lui-même : il renforce (فَرِحَ فَرَحًا), précise (فَرَحًا كَبِيرًا) ou compte (ضَرْبَتَيْنِ). Le complément de but (الْمَفْعُولُ لِأَجْلِهِ) donne le motif : un masdar indéfini qui répond à « pourquoi ? ». Le complément de concomitance (الْمَفْعُولُ مَعَهُ) vient après وَ au sens de « avec ». Le complément de temps et de lieu (الظَّرْفُ) dit quand et où : يَوْمَ, صَبَاحًا, أَمَامَ, تَحْتَ.",
    forme: [
      { nom: "Complément absolu", modele: "verbe + masdar de la même racine (accusatif) + adjectif éventuel", exemple: "[v:فَرِحَ] عَلِيٌّ [c:فَرَحًا] [j:كَبِيرًا]" },
      { nom: "Complément de but", modele: "verbe + masdar indéfini à l'accusatif (le motif)", exemple: "[v:وَقَفَ] الطُّلَّابُ [c:اِحْتِرَامًا] لِلْمُعَلِّمِ" },
      { nom: "Complément de concomitance", modele: "verbe + وَ + nom à l'accusatif", exemple: "[v:سِرْتُ] [k:وَ][c:النِّيلَ]" },
      { nom: "Temps et lieu", modele: "verbe + mot de temps ou de lieu (accusatif) + nom au génitif", exemple: "[v:جَلَسْتُ] [c:أَمَامَ] الْبَابِ" },
    ],
    usages: [
      { quand: "Renforcer le verbe", en: "[v:فَرِحَ] الطِّفْلُ [c:فَرَحًا] كَبِيرًا.", fr: "L'enfant s'est réjoui d'une grande joie." },
      { quand: "Donner le motif", en: "[v:سَافَرَ] أَحْمَدُ [c:طَلَبًا] لِلْعِلْمِ.", fr: "Ahmad a voyagé en quête de savoir." },
      { quand: "Dire « avec »", en: "[v:اِسْتَيْقَظْتُ] [k:وَ][c:طُلُوعَ] الشَّمْسِ.", fr: "Je me suis réveillé au lever du soleil." },
      { quand: "Un moment", en: "[v:سَافَرْتُ] [c:يَوْمَ] الْجُمُعَةِ.", fr: "J'ai voyagé le vendredi." },
      { quand: "Un lieu", en: "[v:جَلَسَ] الْوَلَدُ [c:أَمَامَ] الْبَابِ.", fr: "Le garçon s'est assis devant la porte." },
    ],
    francais:
      "Le français exprime ces nuances avec des prépositions (« avec », « par », « pour ») ou des adverbes. L'arabe, lui, utilise un simple accusatif. Le piège est de mettre le complément de but au génitif ou au nominatif, ou d'oublier que le masdar du complément absolu vient de la même racine que le verbe.",
    pieges: [
      { faux: "[x:وَقَفَ الطُّلَّابُ اِحْتِرَامٌ لِلْمُعَلِّمِ]", juste: "[v:وَقَفَ] الطُّلَّابُ [c:اِحْتِرَامًا] لِلْمُعَلِّمِ", pourquoi: "Le complément de but est à l'accusatif." },
      { faux: "[x:جَلَسْتُ أَمَامُ الْبَابِ]", juste: "[v:جَلَسْتُ] [c:أَمَامَ] الْبَابِ", pourquoi: "Un mot de lieu après le verbe est à l'accusatif." },
    ],
    retenir: "Comment ? Pourquoi ? Avec quoi ? Quand ou où ? : l'accusatif (ـًا, ـَ).",
  },

  "ar-exception": {
    regle:
      "L'exception se fait avec إِلَّا, غَيْرُ ou سِوَى. Avec إِلَّا, le cas du mot excepté dépend de la phrase : dans une phrase positive et complète, il est à l'accusatif (جَاءَ الطُّلَّابُ إِلَّا خَالِدًا). Dans une phrase négative et complète, il peut suivre le cas du mot dont on excepte, ou être à l'accusatif. Dans une phrase négative où l'on n'a pas dit « de qui » on excepte, le mot excepté prend le cas que sa fonction exige (مَا جَاءَ إِلَّا خَالِدٌ). غَيْرُ et سِوَى prennent le cas qu'aurait eu l'excepté, et le mot qui suit est au génitif.",
    forme: [
      { nom: "Positive complète", modele: "phrase + إِلَّا + excepté à l'accusatif", exemple: "[v:جَاءَ] الطُّلَّابُ [k:إِلَّا] [c:خَالِدًا]" },
      { nom: "Négative complète", modele: "négation + verbe + mot + إِلَّا + excepté (même cas ou accusatif)", exemple: "مَا [v:جَاءَ] أَحَدٌ [k:إِلَّا] [c:خَالِدٌ]" },
      { nom: "Négative incomplète", modele: "négation + verbe + إِلَّا + mot (cas de sa fonction)", exemple: "مَا [v:جَاءَ] [k:إِلَّا] [s:خَالِدٌ]" },
      { nom: "Avec غَيْرُ", modele: "غَيْرُ prend le cas de l'excepté ; ce qui suit est au génitif", exemple: "[v:جَاءَ] الطُّلَّابُ [k:غَيْرَ] [c:خَالِدٍ]" },
    ],
    usages: [
      { quand: "Excepter d'un groupe", en: "[v:حَضَرَ] الضُّيُوفُ [k:إِلَّا] [c:سَعِيدًا].", fr: "Les invités sont venus sauf Saïd." },
      { quand: "Un seul est venu", en: "مَا [v:جَاءَ] [k:إِلَّا] [s:خَالِدٌ].", fr: "Seul Khalid est venu." },
      { quand: "Un seul vu", en: "مَا [v:رَأَيْتُ] [k:إِلَّا] [c:خَالِدًا].", fr: "Je n'ai vu que Khalid." },
      { quand: "Après une préposition", en: "مَا [v:مَرَرْتُ] [k:إِلَّا] بِ[c:خَالِدٍ].", fr: "Je ne suis passé que chez Khalid." },
      { quand: "Avec « autre que »", en: "مَا [v:جَاءَ] [k:غَيْرُ] [c:خَالِدٍ].", fr: "Nul autre que Khalid n'est venu." },
    ],
    francais:
      "« Sauf » ne change pas la forme du mot en français, alors qu'en arabe, c'est la phrase qui commande le cas. Pose-toi deux questions : la phrase est-elle positive ou négative ? A-t-on dit de qui on excepte ? Le piège est de toujours mettre l'accusatif, y compris dans une phrase négative incomplète.",
    pieges: [
      { faux: "[x:مَا جَاءَ إِلَّا خَالِدًا]", juste: "مَا [v:جَاءَ] [k:إِلَّا] [s:خَالِدٌ]", pourquoi: "Dans une phrase négative incomplète, le mot excepté est le sujet : nominatif." },
      { faux: "[x:جَاءَ الطُّلَّابُ إِلَّا خَالِدٌ]", juste: "[v:جَاءَ] الطُّلَّابُ [k:إِلَّا] [c:خَالِدًا]", pourquoi: "Phrase positive et complète : accusatif." },
      { faux: "[x:جَاءَ الطُّلَّابُ غَيْرَ خَالِدًا]", juste: "[v:جَاءَ] الطُّلَّابُ [k:غَيْرَ] [c:خَالِدٍ]", pourquoi: "Après غَيْر, le génitif." },
    ],
    retenir: "Positive et complète : accusatif ; négative incomplète : le cas de la fonction ; après غَيْرُ et سِوَى : génitif.",
  },

  "ar-vocatif": {
    regle:
      "L'appel (النِّدَاءُ) se fait avec la particule يَا. L'appelé seul (un nom propre) prend la damma sans tanwîn : يَا خَالِدُ. Si l'appelé est annexé à un autre mot, il est à l'accusatif : يَا عَبْدَ اللّٰهِ. Un nom avec الْـ ne s'appelle pas directement : on utilise un mot-pont, أَيُّهَا au masculin et أَيَّتُهَا au féminin, et le nom suit au nominatif : يَا أَيُّهَا الطَّالِبُ.",
    forme: [
      { nom: "Appelé seul", modele: "يَا + nom sans tanwîn, damma", exemple: "[a:يَا] [n:خَالِدُ]" },
      { nom: "Appelé annexé", modele: "يَا + nom à l'accusatif + complément au génitif", exemple: "[a:يَا] [c:عَبْدَ] اللّٰهِ" },
      { nom: "Nom avec الْـ (masculin)", modele: "يَا + أَيُّهَا + nom au nominatif", exemple: "[a:يَا] [k:أَيُّهَا] [j:الطَّالِبُ]" },
      { nom: "Nom avec الْـ (féminin)", modele: "يَا + أَيَّتُهَا + nom au nominatif", exemple: "[a:يَا] [k:أَيَّتُهَا] [j:الطَّالِبَةُ]" },
    ],
    usages: [
      { quand: "Appeler par son nom", en: "[a:يَا] [n:مُحَمَّدُ]، تَعَالَ.", fr: "Muhammad, viens !" },
      { quand: "Appeler un nom annexé", en: "[a:يَا] [c:أَبَا] بَكْرٍ، تَعَالَ.", fr: "Abu Bakr, viens !" },
      { quand: "S'adresser à un groupe", en: "[a:يَا] [k:أَيُّهَا] [j:النَّاسُ]، اِسْمَعُوا.", fr: "Ô gens, écoutez !" },
      { quand: "S'adresser à une élève", en: "[a:يَا] [k:أَيَّتُهَا] [j:الطَّالِبَةُ]، اِجْتَهِدِي.", fr: "Élève, applique-toi !" },
      { quand: "Un annexé avec pronom", en: "[a:يَا] [c:مُعَلِّمَ][o:نَا]، اِشْرَحْ لَنَا.", fr: "Notre professeur, explique-nous !" },
    ],
    francais:
      "Le français appelle avec « ô » ou simplement le nom. L'arabe fait varier le nom appelé : la damma sans tanwîn, ou l'accusatif s'il est annexé. Le piège est de mettre le tanwîn sur l'appelé (يَا خَالِدٌ) ou de dire يَا الطَّالِبُ sans mot-pont.",
    pieges: [
      { faux: "[x:يَا خَالِدٌ]", juste: "[a:يَا] [n:خَالِدُ]", pourquoi: "L'appelé seul porte la damma sans tanwîn." },
      { faux: "[x:يَا عَبْدُ اللّٰهِ]", juste: "[a:يَا] [c:عَبْدَ] اللّٰهِ", pourquoi: "L'appelé annexé est à l'accusatif." },
      { faux: "[x:يَا الطَّالِبُ]", juste: "[a:يَا] [k:أَيُّهَا] [j:الطَّالِبُ]", pourquoi: "Un nom avec الْـ s'appelle avec أَيُّهَا." },
    ],
    retenir: "Seul : damma sans tanwîn ; annexé : accusatif ; avec الْـ : أَيُّهَا ou أَيَّتُهَا.",
  },

  "ar-tawabi": {
    regle:
      "Les suivants (التَّوَابِعُ) sont les mots qui copient le cas du mot qui précède. Il y en a quatre, avec l'épithète déjà vue ; ici, on retient trois. L'apposition (بَدَلٌ) précise ou remplace le mot précédent (أَخُوكَ خَالِدٌ). Le renforcement (تَوْكِيدٌ) insiste, avec نَفْسٌ, عَيْنٌ ou كُلٌّ suivis d'un pronom qui reprend le mot renforcé. La coordination (عَطْفٌ) ajoute un mot avec وَ, فَ, ثُمَّ, أَوْ, لٰكِنْ, بَلْ.",
    forme: [
      { nom: "Apposition", modele: "mot + précision au même cas", exemple: "[n:أَخَاكَ] [c:خَالِدًا]" },
      { nom: "Renforcement", modele: "mot + نَفْسٌ / عَيْنٌ + pronom, même cas", exemple: "[n:الْمُدِيرَ] [c:نَفْسَهُ]" },
      { nom: "Totalité", modele: "mot + كُلٌّ + pronom, même cas", exemple: "[n:الطُّلَّابُ] [c:كُلُّهُمْ]" },
      { nom: "Coordination", modele: "mot + conjonction + mot au même cas", exemple: "[n:خَالِدٍ] [k:وَ][c:سَعِيدٍ]" },
    ],
    usages: [
      { quand: "Préciser qui", en: "[v:جَاءَ] [n:أَخُوكَ] [c:خَالِدٌ].", fr: "Ton frère Khalid est venu." },
      { quand: "Insister", en: "[v:جَاءَ] [n:الْمُدِيرُ] [c:نَفْسُهُ].", fr: "Le directeur en personne est venu." },
      { quand: "Dire « tout »", en: "[v:قَرَأْتُ] [n:الْكِتَابَ] [c:كُلَّهُ].", fr: "J'ai lu tout le livre." },
      { quand: "Ajouter un nom", en: "[v:مَرَرْتُ] بِ[n:خَالِدٍ] [k:وَ][c:سَعِيدٍ].", fr: "Je suis passé chez Khalid et Saïd." },
      { quand: "Ajouter dans l'ordre", en: "[v:جَاءَ] [n:خَالِدٌ] [k:ثُمَّ] [c:سَعِيدٌ].", fr: "Khalid est venu, puis Saïd." },
    ],
    francais:
      "Le français ne marque pas le cas : « le directeur lui-même » n'a pas de forme à copier. En arabe, chaque suivant porte la désinence de son chef. Le piège est d'écrire le renforcement avec un pronom qui ne s'accorde pas (نَفْسِهَا pour un masculin) ou de mettre au suivant un autre cas que son chef.",
    pieges: [
      { faux: "[x:جَاءَ الطُّلَّابُ كُلُّهُ]", juste: "[v:جَاءَ] [n:الطُّلَّابُ] [c:كُلُّهُمْ]", pourquoi: "Le pronom doit s'accorder avec le chef, ici le pluriel masculin." },
      { faux: "[x:رَأَيْتُ أَخَاكَ خَالِدٌ]", juste: "[v:رَأَيْتُ] [n:أَخَاكَ] [c:خَالِدًا]", pourquoi: "L'apposition copie l'accusatif de son chef." },
    ],
    retenir: "Le suivant copie le cas du mot qui le précède ; le renforcement ajoute un pronom d'accord.",
  },

  "ar-la-absolue": {
    regle:
      "لَا de la négation absolue (لَا النَّافِيَةُ لِلْجِنْسِ) nie tout un genre : لَا رَجُلَ فِي الْبَيْتِ (aucun homme). Le nom qui le suit est indéfini ; il est construit sur la fatha et n'a pas de tanwîn. Si le nom est annexé, il prend l'accusatif (لَا صَاحِبَ مَتْجَرٍ) ; le duel et le pluriel masculin sain se construisent sur ـَيْنِ et ـِينَ, et le pluriel féminin sain sur la kasra (لَا مُعَلِّمَاتِ). Le prédicat est au nominatif, ou sous-entendu quand il est évident.",
    forme: [
      { nom: "Singulier", modele: "لَا + nom indéfini sur la fatha, sans tanwîn", exemple: "[a:لَا] [n:رَجُلَ] فِي الْبَيْتِ" },
      { nom: "Pluriel irrégulier", modele: "لَا + pluriel irrégulier sur la fatha", exemple: "[a:لَا] [n:طُلَّابَ] فِي الْفَصْلِ" },
      { nom: "Nom annexé", modele: "لَا + nom à l'accusatif + complément au génitif", exemple: "[a:لَا] [n:صَاحِبَ] مَتْجَرٍ هُنَا" },
      { nom: "Pluriel sain", modele: "لَا + pluriel masculin sain sur ـِينَ", exemple: "[a:لَا] [n:مُعَلِّمِينَ] فِي الْغُرْفَةِ" },
    ],
    usages: [
      { quand: "Aucun doute", en: "[a:لَا] [n:شَكَّ] فِي ذٰلِكَ.", fr: "Il n'y a aucun doute à ce sujet." },
      { quand: "Il faut absolument", en: "[a:لَا] [n:بُدَّ] مِنَ الصَّبْرِ.", fr: "Il faut de la patience." },
      { quand: "Pas de chambre", en: "[a:لَا] [n:غُرْفَةَ] فَارِغَةٌ فِي الْفُنْدُقِ.", fr: "Aucune chambre n'est libre dans l'hôtel." },
      { quand: "Aucun élève", en: "[a:لَا] [n:طَالِبَ] فِي الْفَصْلِ.", fr: "Il n'y a aucun élève dans la classe." },
    ],
    francais:
      "En français, la négation absolue se dit « aucun », « nul », « pas un seul » : la nuance est marquée par un mot. En arabe, c'est la voyelle du nom qui la marque : la fatha sans tanwîn. Le piège est de mettre un tanwîn (لَا رَجُلًا) ou de nier un nom défini (لَا الرَّجُلَ).",
    pieges: [
      { faux: "[x:لَا رَجُلًا فِي الْبَيْتِ]", juste: "[a:لَا] [n:رَجُلَ] فِي الْبَيْتِ", pourquoi: "Fatha, sans tanwîn." },
      { faux: "[x:لَا الرَّجُلَ فِي الْبَيْتِ]", juste: "[a:لَا] [n:رَجُلَ] فِي الْبَيْتِ", pourquoi: "Le nom doit être indéfini." },
    ],
    retenir: "لَا + nom indéfini sur la fatha, sans tanwîn : on nie tout le genre.",
  },

  "ar-verbes-coeur": {
    regle:
      "ظَنَّ et ses sœurs (verbes du cœur : حَسِبَ, عَلِمَ, رَأَى, وَجَدَ, جَعَلَ) prennent une phrase nominale entière : le sujet et le prédicat deviennent deux compléments à l'accusatif. Les verbes de certitude (عَلِمَ, رَأَى, وَجَدَ) disent « savoir, trouver que » ; ceux de supposition (ظَنَّ, حَسِبَ) disent « penser, croire » ; ceux de transformation (جَعَلَ) disent « rendre ».",
    forme: [
      { nom: "Phrase de départ", modele: "sujet nominatif + prédicat nominatif", exemple: "الْأَمْرُ سَهْلٌ" },
      { nom: "Avec le verbe du cœur", modele: "verbe + 1er complément + 2e complément (accusatifs)", exemple: "[v:ظَنَنْتُ] [s:الْأَمْرَ] [c:سَهْلًا]" },
      { nom: "Avec جَعَلَ", modele: "جَعَلَ + sujet + 1er complément + 2e complément", exemple: "[v:جَعَلَ] الْمُعَلِّمُ [s:الدَّرْسَ] [c:سَهْلًا]" },
    ],
    usages: [
      { quand: "Supposer", en: "[v:حَسِبْتُ] [s:الْمَسَافَةَ] [c:قَرِيبَةً].", fr: "J'ai cru la distance proche." },
      { quand: "Savoir", en: "[v:عَلِمْتُ] [s:الْعِلْمَ] [c:نُورًا].", fr: "J'ai su que le savoir est une lumière." },
      { quand: "Juger", en: "[v:وَجَدْتُ] [s:الْكِتَابَ] [c:مُفِيدًا].", fr: "J'ai trouvé le livre utile." },
      { quand: "Estimer", en: "[v:رَأَيْتُ] [s:الصَّبْرَ] [c:مِفْتَاحَ] الْفَرَجِ.", fr: "J'estime que la patience est la clé du soulagement." },
      { quand: "Rendre", en: "[v:جَعَلَ] الْمُعَلِّمُ [s:الدَّرْسَ] [c:سَهْلًا].", fr: "Le professeur a rendu la leçon facile." },
    ],
    francais:
      "Le français dit « je pense que l'affaire est facile » avec « que » et deux verbes. L'arabe garde les deux mots de la phrase nominale et les met à l'accusatif. Le piège est d'oublier que رَأَى veut parfois dire « voir » (un seul complément) et وَجَدَ « trouver » (un seul aussi), ou de laisser le second mot au nominatif.",
    pieges: [
      { faux: "[x:ظَنَنْتُ الْأَمْرَ سَهْلٌ]", juste: "[v:ظَنَنْتُ] [s:الْأَمْرَ] [c:سَهْلًا]", pourquoi: "Le second complément est aussi à l'accusatif." },
      { faux: "[x:وَجَدْتُ الدَّرْسُ صَعْبًا]", juste: "[v:وَجَدْتُ] [s:الدَّرْسَ] [c:صَعْبًا]", pourquoi: "Les deux compléments sont à l'accusatif." },
    ],
    retenir: "Un verbe du cœur + phrase nominale = deux accusatifs.",
  },

  "ar-ordre-phrase": {
    regle:
      "L'ordre normal est : sujet puis prédicat dans la phrase nominale, verbe puis sujet puis complément dans la phrase verbale. Mais le prédicat passe obligatoirement devant le sujet quand ce dernier est indéfini et que le prédicat est un groupe avec préposition ou un mot de lieu : فِي الْبَيْتِ رَجُلٌ. Un complément peut aussi passer en tête pour être souligné : بِالصَّبْرِ يَنْجَحُ الْإِنْسَانُ. Le cas ne change pas : il suit toujours la fonction.",
    forme: [
      { nom: "Prédicat d'abord", modele: "groupe avec préposition + sujet indéfini au nominatif", exemple: "[c:فِي الْبَيْتِ] [s:رَجُلٌ]" },
      { nom: "Avoir", modele: "عِنْدَ + pronom + sujet indéfini au nominatif", exemple: "[c:عِنْدِي] [s:سُؤَالٌ]" },
      { nom: "Complément en tête", modele: "complément + verbe + sujet", exemple: "[c:بِالصَّبْرِ] [v:يَنْجَحُ] [s:الْإِنْسَانُ]" },
    ],
    usages: [
      { quand: "Il y a…", en: "[c:فِي الْحَدِيقَةِ] [s:شَجَرَةٌ].", fr: "Il y a un arbre dans le jardin." },
      { quand: "Posséder", en: "[c:عِنْدِي] [s:كِتَابٌ].", fr: "J'ai un livre." },
      { quand: "Souligner le lieu", en: "[c:فِي الْمَسْجِدِ] [v:صَلَّيْتُ].", fr: "C'est dans la mosquée que j'ai prié." },
      { quand: "Souligner le moyen", en: "[c:بِالْعِلْمِ] [v:نَرْتَقِي].", fr: "C'est par le savoir que nous nous élevons." },
    ],
    francais:
      "Le français passe par « il y a », « c'est… que » pour souligner. L'arabe change simplement l'ordre. Le piège est de changer aussi le cas : le sujet reste au nominatif, même placé derrière.",
    pieges: [
      { faux: "[x:فِي الْبَيْتِ رَجُلًا]", juste: "[c:فِي الْبَيْتِ] [s:رَجُلٌ]", pourquoi: "Le sujet reste au nominatif." },
      { faux: "[x:عِنْدِي سُؤَالًا]", juste: "[c:عِنْدِي] [s:سُؤَالٌ]", pourquoi: "Le sujet reste au nominatif." },
    ],
    retenir: "Le mot en tête est mis en valeur ; le cas suit la fonction, jamais la place.",
  },

  "ar-propositions": {
    regle:
      "Une proposition peut occuper la place d'un mot dans l'analyse. Elle peut être le prédicat (الطَّالِبُ يَقْرَأُ : nominatif ; كَانَ الطَّالِبُ يَقْرَأُ : accusatif), un état (حَالٌ) après un nom défini (رَأَيْتُ الرَّجُلَ يَحْمِلُ حَقِيبَةً), une épithète après un nom indéfini (رَأَيْتُ رَجُلًا يَحْمِلُ حَقِيبَةً), un complément après قَالَ (قَالَ الْمُعَلِّمُ: الْعِلْمُ نُورٌ). Certaines propositions n'ont aucune place, comme celle qui suit الَّذِي.",
    forme: [
      { nom: "Prédicat", modele: "sujet + proposition", exemple: "[s:الْوَلَدُ] [c:يَلْعَبُ فِي الْحَدِيقَةِ]" },
      { nom: "Épithète", modele: "nom indéfini + proposition", exemple: "[n:رَجُلًا] [c:يَحْمِلُ حَقِيبَةً]" },
      { nom: "État", modele: "nom défini + proposition", exemple: "[n:الرَّجُلَ] [c:يَحْمِلُ حَقِيبَةً]" },
      { nom: "État avec وَ", modele: "وَ + pronom + proposition", exemple: "[k:وَ][c:هُوَ يَبْكِي]" },
    ],
    usages: [
      { quand: "Dire ce que fait quelqu'un", en: "[s:الطَّالِبُ] [c:يَقْرَأُ الْكِتَابَ].", fr: "L'élève lit le livre." },
      { quand: "Qualifier un nom indéfini", en: "[v:رَأَيْتُ] [n:رَجُلًا] [c:يَحْمِلُ حَقِيبَةً].", fr: "J'ai vu un homme qui portait une valise." },
      { quand: "Décrire une scène", en: "[v:رَأَيْتُ] [n:الرَّجُلَ] [c:يَحْمِلُ حَقِيبَةً].", fr: "J'ai vu l'homme portant une valise." },
      { quand: "Rapporter une parole", en: "[v:قَالَ] الْمُعَلِّمُ: [c:الْعِلْمُ نُورٌ].", fr: "Le professeur a dit : le savoir est une lumière." },
    ],
    francais:
      "En français, on reconnaît ces nuances grâce à « qui » ou à un participe. L'arabe n'a pas de pronom relatif après un nom indéfini : la proposition suit directement. Le piège est de croire qu'elle est toujours le prédicat.",
    pieges: [
      { faux: "[x:رَأَيْتُ رَجُلًا وَيَحْمِلُ حَقِيبَةً]", juste: "[v:رَأَيْتُ] [n:رَجُلًا] [c:يَحْمِلُ حَقِيبَةً]", pourquoi: "Une épithète ne prend pas وَ." },
    ],
    retenir: "Proposition après un nom indéfini : épithète ; après un nom défini : état.",
  },

  "ar-serment": {
    regle:
      "Le serment (الْقَسَمُ) s'exprime avec une particule suivie du nom juré, au génitif : وَ (وَاللّٰهِ), تَ (تَاللّٰهِ, seulement avec اللّٰهِ) ou بِ (بِاللّٰهِ). La phrase qui répond (جَوَابُ الْقَسَمِ) porte une marque : لَـ + nûn d'insistance avec shadda pour le futur positif (لَأَجْتَهِدَنَّ), لَقَدْ pour le passé positif, مَا pour la négation du passé, لَا pour celle du présent. On ne jure que par Allah.",
    forme: [
      { nom: "Futur positif", modele: "serment + لَـ + inaccompli + ـَنَّ", exemple: "[a:وَ][n:اللّٰهِ] [p:لَ][v:أَجْتَهِدَ][t:نَّ]" },
      { nom: "Passé positif", modele: "serment + لَقَدْ + accompli", exemple: "[a:وَ][n:اللّٰهِ] [p:لَقَدْ] [v:نَجَحْتُ]" },
      { nom: "Passé négatif", modele: "serment + مَا + accompli", exemple: "[a:وَ][n:اللّٰهِ] [k:مَا] [v:كَذَبْتُ]" },
      { nom: "Présent négatif", modele: "serment + لَا + inaccompli", exemple: "[a:وَ][n:اللّٰهِ] [k:لَا] [v:أَكْذِبُ]" },
    ],
    usages: [
      { quand: "S'engager à l'avenir", en: "[a:وَ][n:اللّٰهِ] [p:لَ][v:أَصْبِرَ][t:نَّ].", fr: "Par Allah, je serai patient." },
      { quand: "Affirmer le passé", en: "[a:وَ][n:اللّٰهِ] [p:لَقَدْ] [v:نَجَحْتُ].", fr: "Par Allah, j'ai bel et bien réussi." },
      { quand: "Nier le passé", en: "[a:وَ][n:اللّٰهِ] [k:مَا] [v:كَذَبْتُ].", fr: "Par Allah, je n'ai pas menti." },
      { quand: "Nier l'avenir", en: "[a:تَ][n:اللّٰهِ] [k:لَا] [v:أَكْذِبُ].", fr: "Par Allah, je ne mentirai pas." },
    ],
    francais:
      "En français, « par Dieu » ouvre la phrase et le reste ne change pas. En arabe, la réponse porte une marque précise. Le piège est de répondre sans marque (وَاللّٰهِ أَصْبِرُ) ou de nier le passé avec لَا au lieu de مَا.",
    pieges: [
      { faux: "[x:وَاللّٰهِ أَصْبِرُ]", juste: "[a:وَ][n:اللّٰهِ] [p:لَ][v:أَصْبِرَ][t:نَّ]", pourquoi: "Le futur positif demande لَـ et la nûn d'insistance." },
      { faux: "[x:وَاللّٰهِ لَا كَذَبْتُ]", juste: "[a:وَ][n:اللّٰهِ] [k:مَا] [v:كَذَبْتُ]", pourquoi: "Passé négatif : مَا." },
    ],
    retenir: "Une réponse de serment porte toujours sa marque : لَـ + nûn, لَقَدْ, مَا ou لَا.",
  },
};
