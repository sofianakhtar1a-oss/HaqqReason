/* Le Truchement : thème « Les animaux » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ANIMAUX = themeAr(
  "animaux",
  "Les animaux",
  "Animaux domestiques et sauvages, oiseaux, insectes, animaux de la mer et ceux que cite le Coran.",
  "PawPrint",
  `
كَلْبٌ | chien | n | A1 | kalb | كِلَابٌ | الْكَلْبُ يَحْرُسُ الْبَيْتَ. | Le chien garde la maison.
قِطَّةٌ | chatte, chat | n | A1 | qiṭṭa | قِطَطٌ | تَنَامُ الْقِطَّةُ عَلَى الْكُرْسِيِّ. | La chatte dort sur la chaise.
حِصَانٌ | cheval | n | A1 | ḥiṣān | أَحْصِنَةٌ | يَجْرِي الْحِصَانُ فِي الْحَقْلِ. | Le cheval court dans le champ.
بَقَرَةٌ | vache | n | A1 | baqara | أَبْقَارٌ | تُعْطِينَا الْبَقَرَةُ اللَّبَنَ. | La vache nous donne du lait.
خَرُوفٌ | mouton | n | A1 | kharūf | خِرَافٌ | ذَبَحَ الرَّجُلُ خَرُوفًا فِي الْعِيدِ. | L'homme a sacrifié un mouton pour l'Aïd.
حِمَارٌ | âne | n | A1 | ḥimār | حَمِيرٌ | يَحْمِلُ الْحِمَارُ الْحَطَبَ. | L'âne porte le bois.
جَمَلٌ | chameau | n | A1 | jamal | جِمَالٌ | يَسِيرُ الْجَمَلُ فِي الصَّحْرَاءِ. | Le chameau marche dans le désert.
نَاقَةٌ | chamelle | n | A2 | nāqa | نُوقٌ | كَانَتْ نَاقَةُ صَالِحٍ آيَةً لِقَوْمِهِ. | La chamelle de Ṣāliḥ fut un signe pour son peuple.
دَجَاجَةٌ | poule | n | A1 | dajāja | دَجَاجَاتٌ | تَبِيضُ الدَّجَاجَةُ بَيْضَةً كُلَّ يَوْمٍ. | La poule pond un œuf chaque jour.
أَرْنَبٌ | lapin | n | A1 | arnab | أَرَانِبُ | يَأْكُلُ الْأَرْنَبُ الْجَزَرَ. | Le lapin mange des carottes.
أَسَدٌ | lion | n | A1 | asad | أُسُودٌ | الْأَسَدُ مَلِكُ الْغَابَةِ. | Le lion est le roi de la forêt.
نَمِرٌ | tigre, léopard | n | A2 | namir | نُمُورٌ | النَّمِرُ سَرِيعٌ جِدًّا. | Le tigre est très rapide.
ذِئْبٌ | loup | n | A2 | dhiʾb | ذِئَابٌ | الذِّئْبُ يَعِيشُ فِي الْغَابَةِ. | Le loup vit dans la forêt.
ثَعْلَبٌ | renard | n | A2 | thaʿlab | ثَعَالِبُ | الثَّعْلَبُ حَيَوَانٌ ذَكِيٌّ. | Le renard est un animal intelligent.
دُبٌّ | ours | n | A2 | dubb | أَدْبَابٌ · دِبَبَةٌ | يَنَامُ الدُّبُّ فِي الشِّتَاءِ. | L'ours dort en hiver.
فِيلٌ | éléphant | n | A1 | fīl | أَفْيَالٌ · فِيَلَةٌ | الْفِيلُ حَيَوَانٌ كَبِيرٌ جِدًّا. | L'éléphant est un très grand animal.
قِرْدٌ | singe | n | A2 | qird | قُرُودٌ · قِرَدَةٌ | يَقْفِزُ الْقِرْدُ مِنْ شَجَرَةٍ إِلَى شَجَرَةٍ. | Le singe saute d'arbre en arbre.
زَرَافَةٌ | girafe | n | A2 | zarāfa | زَرَافَاتٌ | رَقَبَةُ الزَّرَافَةِ طَوِيلَةٌ. | Le cou de la girafe est long.
غَزَالٌ | gazelle | n | A2 | ghazāl | غِزْلَانٌ | يَجْرِي الْغَزَالُ بِسُرْعَةٍ. | La gazelle court vite.
فَأْرٌ | souris, rat | n | A2 | faʾr | فِئْرَانٌ | يَخَافُ الْفَأْرُ مِنَ الْقِطَّةِ. | La souris a peur du chat.
ثُعْبَانٌ | serpent | n | A2 | thuʿbān | ثَعَابِينُ | رَأَيْتُ ثُعْبَانًا فِي الْحَقْلِ. | J'ai vu un serpent dans le champ.
سُلَحْفَاةٌ | tortue | n | A2 | sulaḥfāh | سَلَاحِفُ | تَعِيشُ السُّلَحْفَاةُ سَنَوَاتٍ طَوِيلَةً. | La tortue vit de longues années.
عَقْرَبٌ | scorpion | n | B1 | ʿaqrab | عَقَارِبُ | لَدَغَ الْعَقْرَبُ الرَّجُلَ. | Le scorpion a piqué l'homme.
تِمْسَاحٌ | crocodile | n | B1 | timsāḥ | تَمَاسِيحُ | يَعِيشُ التِّمْسَاحُ فِي النِّيلِ. | Le crocodile vit dans le Nil.
ضِفْدَعٌ | grenouille | n | B1 | ḍifdaʿ | ضَفَادِعُ | يَقْفِزُ الضِّفْدَعُ فِي الْمَاءِ. | La grenouille saute dans l'eau.
طَائِرٌ | oiseau | n | A1 | ṭāʾir | طُيُورٌ | يَطِيرُ الطَّائِرُ فِي السَّمَاءِ. | L'oiseau vole dans le ciel.
عُصْفُورٌ | moineau, petit oiseau | n | A2 | ʿuṣfūr | عَصَافِيرُ | يُغَرِّدُ الْعُصْفُورُ فِي الصَّبَاحِ. | Le moineau chante le matin.
حَمَامَةٌ | colombe, pigeon | n | A2 | ḥamāma | حَمَامٌ | الْحَمَامَةُ رَمْزُ السَّلَامِ. | La colombe est le symbole de la paix.
نَسْرٌ | aigle, vautour | n | A2 | nasr | نُسُورٌ | يَعِيشُ النَّسْرُ فِي الْجِبَالِ. | L'aigle vit dans les montagnes.
صَقْرٌ | faucon | n | B1 | ṣaqr | صُقُورٌ | يَصِيدُ الصَّقْرُ الْفَأْرَ. | Le faucon chasse la souris.
بَطَّةٌ | canard | n | A2 | baṭṭa | بَطَّاتٌ | تَسْبَحُ الْبَطَّةُ فِي الْبُحَيْرَةِ. | Le canard nage dans le lac.
غُرَابٌ | corbeau | n | B1 | ghurāb | غِرْبَانٌ | بَعَثَ اللّٰهُ غُرَابًا يَبْحَثُ فِي الْأَرْضِ. | Dieu envoya un corbeau qui fouillait la terre.
هُدْهُدٌ | huppe | n | B1 | hudhud | هَدَاهِدُ | جَاءَ الْهُدْهُدُ إِلَى سُلَيْمَانَ بِخَبَرٍ. | La huppe vint auprès de Sulaymān avec une nouvelle.
نَحْلٌ | abeilles | n | A2 | naḥl | - | يَصْنَعُ النَّحْلُ الْعَسَلَ. | Les abeilles font du miel.
نَمْلٌ | fourmis | n | A2 | naml | - | يَعْمَلُ النَّمْلُ طُولَ النَّهَارِ. | Les fourmis travaillent toute la journée.
ذُبَابٌ | mouches | n | B1 | dhubāb | - | دَخَلَ الذُّبَابُ مِنَ النَّافِذَةِ. | Les mouches sont entrées par la fenêtre.
بَعُوضٌ | moustiques | n | B1 | baʿūḍ | - | لَدَغَنِي الْبَعُوضُ فِي اللَّيْلِ. | Les moustiques m'ont piqué dans la nuit.
فَرَاشَةٌ | papillon | n | A2 | farāsha | فَرَاشَاتٌ | تَطِيرُ الْفَرَاشَةُ بَيْنَ الْأَزْهَارِ. | Le papillon vole parmi les fleurs.
عَنْكَبُوتٌ | araignée | n | B1 | ʿankabūt | عَنَاكِبُ | بَنَى الْعَنْكَبُوتُ بَيْتًا صَغِيرًا. | L'araignée a construit une petite maison.
جَرَادٌ | criquets, sauterelles | n | B2 | jarād | - | أَكَلَ الْجَرَادُ الزَّرْعَ. | Les criquets ont dévoré les cultures.
دُودَةٌ | ver | n | B1 | dūda | دِيدَانٌ | رَأَى الطَّائِرُ دُودَةً فِي التُّرَابِ. | L'oiseau a vu un ver dans la terre.
سَمَكَةٌ | poisson | n | A1 | samaka | أَسْمَاكٌ | السَّمَكَةُ تَعِيشُ فِي الْمَاءِ. | Le poisson vit dans l'eau.
حُوتٌ | baleine, gros poisson | n | B1 | ḥūt | حِيتَانٌ | اِلْتَقَمَ الْحُوتُ يُونُسَ. | Le gros poisson avala Yūnus.
دُلْفِينٌ | dauphin | n | A2 | dulfīn | دَلَافِينُ | يَلْعَبُ الدُّلْفِينُ فِي الْبَحْرِ. | Le dauphin joue dans la mer.
قِرْشٌ | requin | n | B1 | qirsh | قُرُوشٌ | يَخَافُ النَّاسُ مِنَ الْقِرْشِ. | Les gens ont peur du requin.
`,
);
