/* Le Truchement : thème « La famille » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const FAMILLE = themeAr(
  "famille",
  "La famille",
  "Parents, fratrie, grands-parents, oncles et tantes paternels et maternels, mariage et enfants : le vocabulaire des liens de parenté.",
  "Users",
  `
أُسْرَةٌ | famille (foyer) | n | A1 | usra | أُسَرٌ | أُسْرَتِي صَغِيرَةٌ. | Ma famille est petite.
عَائِلَةٌ | famille (lignée) | n | A1 | ʿāʾila | عَائِلَاتٌ | عَائِلَةُ جَدِّي كَبِيرَةٌ. | La famille de mon grand-père est grande.
أَهْلٌ | proches, famille | n | A1 | ahl | - | أَهْلِي يَسْكُنُونَ فِي قَرْيَةٍ. | Mes proches habitent dans un village.
أَبٌ | père | n | A1 | ab | آبَاءٌ | أَبِي يَعْمَلُ فِي السُّوقِ. | Mon père travaille au marché.
أُمٌّ | mère | n | A1 | umm | أُمَّهَاتٌ | أُمِّي تَطْبُخُ الطَّعَامَ. | Ma mère prépare le repas.
وَالِدٌ | père, géniteur | n | A2 | wālid | - | وَالِدِي رَجُلٌ طَيِّبٌ. | Mon père est un homme bon.
وَالِدَةٌ | mère, génitrice | n | A2 | wālida | وَالِدَاتٌ | وَالِدَتِي تُحِبُّنَا كَثِيرًا. | Ma mère nous aime beaucoup.
وَالِدَانِ | parents (le père et la mère) | n | A2 | wālidān | - | يُحِبُّ الْوَالِدَانِ أَوْلَادَهُمَا. | Les parents aiment leurs enfants.
اِبْنٌ | fils | n | A1 | ibn | أَبْنَاءٌ | اِبْنُ جَارِنَا طَبِيبٌ. | Le fils de notre voisin est médecin.
بِنْتٌ | fille | n | A1 | bint | بَنَاتٌ | لِي بِنْتٌ صَغِيرَةٌ. | J'ai une petite fille.
وَلَدٌ | garçon, enfant | n | A1 | walad | أَوْلَادٌ | الْوَلَدُ يَلْعَبُ فِي الْحَدِيقَةِ. | Le garçon joue dans le jardin.
طِفْلٌ | enfant (en bas âge) | n | A1 | ṭifl | أَطْفَالٌ | الطِّفْلُ يَنَامُ فِي سَرِيرِهِ. | L'enfant dort dans son lit.
أَخٌ | frère | n | A1 | akh | إِخْوَةٌ · إِخْوَانٌ | أَخِي أَكْبَرُ مِنِّي. | Mon frère est plus âgé que moi.
أُخْتٌ | sœur | n | A1 | ukht | أَخَوَاتٌ | أُخْتِي تَدْرُسُ الطِّبَّ. | Ma sœur étudie la médecine.
جَدٌّ | grand-père | n | A1 | jadd | أَجْدَادٌ | جَدِّي يُصَلِّي فِي الْمَسْجِدِ. | Mon grand-père prie à la mosquée.
جَدَّةٌ | grand-mère | n | A1 | jadda | جَدَّاتٌ | جَدَّتِي تَحْكِي لَنَا قِصَّةً. | Ma grand-mère nous raconte une histoire.
حَفِيدٌ | petit-fils, petit-enfant | n | A2 | ḥafīd | أَحْفَادٌ | لِجَدِّي ثَلَاثَةُ أَحْفَادٍ. | Mon grand-père a trois petits-enfants.
عَمٌّ | oncle paternel | n | A1 | ʿamm | أَعْمَامٌ | عَمِّي يَسْكُنُ فِي بَارِيسَ. | Mon oncle paternel habite à Paris.
عَمَّةٌ | tante paternelle | n | A1 | ʿamma | عَمَّاتٌ | عَمَّتِي تَزُورُنَا كُلَّ جُمُعَةٍ. | Ma tante paternelle nous rend visite chaque vendredi.
خَالٌ | oncle maternel | n | A1 | khāl | أَخْوَالٌ | خَالِي مُعَلِّمٌ. | Mon oncle maternel est enseignant.
خَالَةٌ | tante maternelle | n | A1 | khāla | خَالَاتٌ | خَالَتِي تَسْكُنُ قَرِيبًا مِنَّا. | Ma tante maternelle habite près de chez nous.
زَوْجٌ | époux, mari | n | A1 | zawj | أَزْوَاجٌ | زَوْجُهَا طَبِيبٌ. | Son mari est médecin.
زَوْجَةٌ | épouse | n | A1 | zawja | زَوْجَاتٌ | زَوْجَتُهُ طَيِّبَةٌ. | Son épouse est gentille.
عُرْسٌ | mariage, noces | n | A2 | ʿurs | أَعْرَاسٌ | حَضَرْنَا عُرْسَ أَخِي. | Nous avons assisté au mariage de mon frère.
عَرُوسٌ | mariée, jeune marié | n | A2 | ʿarūs | عَرَائِسُ | الْعَرُوسُ جَمِيلَةٌ جِدًّا. | La mariée est très belle.
خِطْبَةٌ | fiançailles | n | B1 | khiṭba | خِطَبٌ | تَمَّتْ خِطْبَةُ أُخْتِي أَمْسِ. | Les fiançailles de ma sœur ont eu lieu hier.
قَرِيبٌ | parent, proche (membre de la famille) | n | A2 | qarīb | أَقْرِبَاءُ · أَقَارِبُ | زَارَنَا قَرِيبٌ لَنَا مِنَ الْمَغْرِبِ. | Un de nos parents venu du Maroc nous a rendu visite.
تَوْأَمٌ | jumeau | n | B1 | tawʾam | تَوَائِمُ | هُمَا تَوْأَمَانِ. | Ce sont des jumeaux.
يَتِيمٌ | orphelin | n | B1 | yatīm | أَيْتَامٌ | أَحْسِنْ إِلَى الْيَتِيمِ. | Sois bon envers l'orphelin.
مَوْلُودٌ | nouveau-né | n | B1 | mawlūd | مَوَالِيدُ | وُلِدَ لِي مَوْلُودٌ جَدِيدٌ. | Il m'est né un nouveau bébé.
رَضِيعٌ | nourrisson | n | B2 | raḍīʿ | رُضَّعٌ | الرَّضِيعُ يَنَامُ فِي حِضْنِ أُمِّهِ. | Le nourrisson dort dans les bras de sa mère.
طُفُولَةٌ | enfance | n | B1 | ṭufūla | - | قَضَيْتُ طُفُولَتِي فِي قَرْيَةٍ. | J'ai passé mon enfance dans un village.
جِيلٌ | génération | n | B1 | jīl | أَجْيَالٌ | نَحْنُ جِيلٌ جَدِيدٌ. | Nous sommes une nouvelle génération.
رَحِمٌ | liens de parenté, matrice | n | B2 | raḥim | أَرْحَامٌ | أَصِلُ رَحِمِي بِزِيَارَةِ أَهْلِي. | Je maintiens mes liens de parenté en rendant visite à ma famille.
ذُرِّيَّةٌ | descendance | n | B2 | dhurriyya | ذُرِّيَّاتٌ | أَسْأَلُ اللّٰهَ ذُرِّيَّةً صَالِحَةً. | Je demande à Dieu une descendance pieuse.
بِرُّ الْوَالِدَيْنِ | piété filiale, bonté envers ses parents | expr | B1 | birr al-wālidayn | - | بِرُّ الْوَالِدَيْنِ وَاجِبٌ عَلَى كُلِّ مُسْلِمٍ. | La bonté envers ses parents est un devoir pour tout musulman.
تَزَوَّجَ | se marier, épouser | v | A2 | tazawwaja | يَتَزَوَّجُ · زَوَاجٌ | تَزَوَّجَ أَخِي الْعَامَ الْمَاضِيَ. | Mon frère s'est marié l'année dernière.
أَنْجَبَ | mettre au monde, avoir un enfant | v | B1 | anjaba | يُنْجِبُ · إِنْجَابٌ | أَنْجَبَتِ الْمَرْأَةُ بِنْتًا. | La femme a mis au monde une fille.
رَبَّى | élever, éduquer | v | B1 | rabbā | يُرَبِّي · تَرْبِيَةٌ | رَبَّتْنِي جَدَّتِي. | Ma grand-mère m'a élevé.
كَبِرَ | vieillir, prendre de l'âge | v | A2 | kabira | يَكْبَرُ · كِبَرٌ | كَبِرَ جَدِّي وَأَصْبَحَ ضَعِيفًا. | Mon grand-père a vieilli et est devenu faible.
زَارَ | rendre visite | v | A1 | zāra | يَزُورُ · زِيَارَةٌ | زُرْتُ جَدَّتِي أَمْسِ. | J'ai rendu visite à ma grand-mère hier.
أَحَبَّ | aimer | v | A1 | aḥabba | يُحِبُّ · حُبٌّ | أُحِبُّ أُمِّي كَثِيرًا. | J'aime beaucoup ma mère.
سَاعَدَ | aider | v | A2 | sāʿada | يُسَاعِدُ · مُسَاعَدَةٌ | سَاعَدَ الْوَلَدُ أَبَاهُ. | Le garçon a aidé son père.
اِجْتَمَعَ | se réunir | v | B1 | ijtamaʿa | يَجْتَمِعُ · اِجْتِمَاعٌ | اِجْتَمَعَتِ الْأُسْرَةُ عَلَى الْعَشَاءِ. | La famille s'est réunie pour le dîner.
عَزِيزٌ | cher, précieux | adj | A2 | ʿazīz | عَزِيزَةٌ · أَعِزَّاءُ | جَدِّي عَزِيزٌ عَلَيَّ. | Mon grand-père m'est cher.
`,
);
