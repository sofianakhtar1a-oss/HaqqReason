/* Le Truchement : thème « Les nombres » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const NOMBRES = themeAr(
  "nombres",
  "Les nombres",
  "De zéro à l'infini : nombres cardinaux, ordinaux, fractions et premiers mots pour compter et calculer, écrits en lettres au masculin.",
  "Hash",
  `
صِفْرٌ | zéro | n | A1 | ṣifr | أَصْفَارٌ | الصِّفْرُ قَبْلَ الْوَاحِدِ. | Le zéro vient avant le un.
وَاحِدٌ | un | det | A1 | wāḥid | - | اللّٰهُ وَاحِدٌ. | Dieu est unique.
اِثْنَانِ | deux | det | A1 | ithnān | - | عِنْدِي أَخَوَانِ اِثْنَانِ. | J'ai deux frères.
ثَلَاثَةٌ | trois | det | A1 | thalātha | - | فِي الْبَيْتِ ثَلَاثَةُ رِجَالٍ. | Il y a trois hommes dans la maison.
أَرْبَعَةٌ | quatre | det | A1 | arbaʿa | - | فِي السَّنَةِ أَرْبَعَةُ فُصُولٍ. | Il y a quatre saisons dans l'année.
خَمْسَةٌ | cinq | det | A1 | khamsa | - | نُصَلِّي خَمْسَ صَلَوَاتٍ فِي الْيَوْمِ. | Nous faisons cinq prières par jour.
سِتَّةٌ | six | det | A1 | sitta | - | فِي الصَّفِّ سِتَّةُ طُلَّابٍ. | Il y a six élèves dans la classe.
سَبْعَةٌ | sept | det | A1 | sabʿa | - | لِلْأُسْبُوعِ سَبْعَةُ أَيَّامٍ. | La semaine a sept jours.
ثَمَانِيَةٌ | huit | det | A1 | thamāniya | - | عِنْدِي ثَمَانِيَةُ كُتُبٍ. | J'ai huit livres.
تِسْعَةٌ | neuf | det | A1 | tisʿa | - | رَأَيْتُ تِسْعَةَ رِجَالٍ. | J'ai vu neuf hommes.
عَشَرَةٌ | dix | det | A1 | ʿashara | - | عِنْدِي عَشَرَةُ أَصْدِقَاءَ. | J'ai dix amis.
أَحَدَ عَشَرَ | onze | det | A2 | aḥada ʿashar | - | فِي الصَّفِّ أَحَدَ عَشَرَ طَالِبًا. | Il y a onze élèves dans la classe.
اِثْنَا عَشَرَ | douze | det | A2 | ithnā ʿashar | - | فِي السَّنَةِ اِثْنَا عَشَرَ شَهْرًا. | Il y a douze mois dans l'année.
ثَلَاثَةَ عَشَرَ | treize | det | A2 | thalātha ʿashar | - | أَخِي عُمْرُهُ ثَلَاثَةَ عَشَرَ عَامًا. | Mon frère a treize ans.
خَمْسَةَ عَشَرَ | quinze | det | A2 | khamsa ʿashar | - | سَأَصِلُ بَعْدَ خَمْسَةَ عَشَرَ يَوْمًا. | J'arriverai dans quinze jours.
عِشْرُونَ | vingt | det | A1 | ʿishrūn | - | عِنْدِي عِشْرُونَ كِتَابًا. | J'ai vingt livres.
ثَلَاثُونَ | trente | det | A1 | thalāthūn | - | الشَّهْرُ ثَلَاثُونَ يَوْمًا. | Le mois compte trente jours.
أَرْبَعُونَ | quarante | det | A1 | arbaʿūn | - | عُمْرُ أَبِي أَرْبَعُونَ سَنَةً. | Mon père a quarante ans.
خَمْسُونَ | cinquante | det | A1 | khamsūn | - | فِي الْقَاعَةِ خَمْسُونَ رَجُلًا. | Il y a cinquante hommes dans la salle.
سِتُّونَ | soixante | det | A2 | sittūn | - | مَشَيْنَا سِتِّينَ دَقِيقَةً. | Nous avons marché soixante minutes.
سَبْعُونَ | soixante-dix | det | A2 | sabʿūn | - | عَاشَ جَدِّي سَبْعِينَ سَنَةً. | Mon grand-père a vécu soixante-dix ans.
ثَمَانُونَ | quatre-vingts | det | A2 | thamānūn | - | فِي الْمَكْتَبَةِ ثَمَانُونَ كِتَابًا. | Il y a quatre-vingts livres dans la bibliothèque.
تِسْعُونَ | quatre-vingt-dix | det | A2 | tisʿūn | - | بَلَغَ جَدِّي تِسْعِينَ عَامًا. | Mon grand-père a atteint quatre-vingt-dix ans.
مِائَةٌ | cent | det | A1 | miʾa | مِئَاتٌ | كَتَبْتُ مِائَةَ كَلِمَةٍ. | J'ai écrit cent mots.
أَلْفٌ | mille | det | A1 | alf | آلَافٌ | فِي الْمَدِينَةِ أَلْفُ مَسْجِدٍ. | Il y a mille mosquées dans la ville.
مِلْيُونٌ | million | n | A2 | milyūn | مَلَايِينُ | يَسْكُنُ فِي الْمَدِينَةِ مِلْيُونُ شَخْصٍ. | Un million de personnes vivent dans la ville.
مِلْيَارٌ | milliard | n | B1 | milyār | مِلْيَارَاتٌ | عَدَدُ الْمُسْلِمِينَ أَكْثَرُ مِنْ مِلْيَارٍ. | Le nombre des musulmans dépasse le milliard.
أَوَّلُ | premier | adj | A1 | awwal | أُولَى · أَوَائِلُ | هٰذَا أَوَّلُ يَوْمٍ فِي رَمَضَانَ. | C'est le premier jour du Ramadan.
ثَانٍ | deuxième, second | adj | A1 | thānin | ثَانِيَةٌ | هُوَ الْوَلَدُ الثَّانِي فِي الْأُسْرَةِ. | C'est le deuxième enfant de la famille.
ثَالِثٌ | troisième | adj | A1 | thālith | ثَالِثَةٌ | أَسْكُنُ فِي الطَّابِقِ الثَّالِثِ. | J'habite au troisième étage.
رَابِعٌ | quatrième | adj | A1 | rābiʿ | رَابِعَةٌ | هٰذَا هُوَ الدَّرْسُ الرَّابِعُ. | C'est la quatrième leçon.
خَامِسٌ | cinquième | adj | A2 | khāmis | خَامِسَةٌ | الْمَسْجِدُ فِي الشَّارِعِ الْخَامِسِ. | La mosquée est dans la cinquième rue.
سَادِسٌ | sixième | adj | A2 | sādis | سَادِسَةٌ | جَلَسْتُ فِي الصَّفِّ السَّادِسِ. | Je me suis assis au sixième rang.
سَابِعٌ | septième | adj | A2 | sābiʿ | سَابِعَةٌ | نَصِلُ فِي الْيَوْمِ السَّابِعِ. | Nous arrivons le septième jour.
ثَامِنٌ | huitième | adj | A2 | thāmin | ثَامِنَةٌ | الدَّرْسُ الثَّامِنُ سَهْلٌ. | La huitième leçon est facile.
تَاسِعٌ | neuvième | adj | A2 | tāsiʿ | تَاسِعَةٌ | أَنَا فِي الصَّفِّ التَّاسِعِ. | Je suis en neuvième année.
عَاشِرٌ | dixième | adj | A2 | ʿāshir | عَاشِرَةٌ | هٰذَا هُوَ الدَّرْسُ الْعَاشِرُ. | C'est la dixième leçon.
أَخِيرٌ | dernier | adj | A2 | akhīr | أَخِيرَةٌ · أَخِيرُونَ | هٰذَا هُوَ الدَّرْسُ الْأَخِيرُ. | C'est la dernière leçon.
نِصْفٌ | moitié, demi | n | A1 | niṣf | أَنْصَافٌ | أَكَلْتُ نِصْفَ التُّفَّاحَةِ. | J'ai mangé la moitié de la pomme.
ثُلُثٌ | tiers | n | A2 | thulth | أَثْلَاثٌ | ثُلُثُ الْكِتَابِ سَهْلٌ. | Le tiers du livre est facile.
رُبْعٌ | quart | n | A2 | rubʿ | أَرْبَاعٌ | مَضَى رُبْعُ السَّاعَةِ. | Un quart d'heure s'est écoulé.
ضِعْفٌ | double | n | B2 | ḍiʿf | أَضْعَافٌ | هٰذَا الْعَدَدُ ضِعْفُ ذٰلِكَ. | Ce nombre est le double de celui-là.
كَسْرٌ | fraction | n | B1 | kasr | كُسُورٌ | النِّصْفُ كَسْرٌ بَسِيطٌ. | La moitié est une fraction simple.
عَدَدٌ | nombre, quantité | n | A1 | ʿadad | أَعْدَادٌ | مَا عَدَدُ الطُّلَّابِ؟ | Quel est le nombre d'élèves ?
رَقْمٌ | chiffre, numéro | n | A1 | raqm | أَرْقَامٌ | رَقْمُ هَاتِفِي سَهْلٌ. | Mon numéro de téléphone est simple.
مَرَّةٌ | fois | n | A1 | marra | مَرَّاتٌ | زُرْتُ الْمَسْجِدَ مَرَّتَيْنِ. | J'ai visité la mosquée deux fois.
عَدَّ | compter | v | A2 | ʿadda | يَعُدُّ · عَدٌّ | عَدَّ الْوَلَدُ الْكُتُبَ. | Le garçon a compté les livres.
جَمَعَ | additionner, rassembler | v | A2 | jamaʿa | يَجْمَعُ · جَمْعٌ | جَمَعَ الْوَلَدُ الْعَدَدَيْنِ. | Le garçon a additionné les deux nombres.
`,
);
