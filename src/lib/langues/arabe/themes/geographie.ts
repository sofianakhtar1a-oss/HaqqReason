/* Le Truchement : thème « Pays et géographie » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const GEOGRAPHIE = themeAr(
  "geographie",
  "Pays et géographie",
  "Continents, pays du monde arabe et grands pays, capitales, frontières, reliefs, mers et points cardinaux.",
  "Globe",
  `
بَلَدٌ | pays, contrée | n | A2 | balad | بُلْدَانٌ | زُرْتُ بَلَدًا جَمِيلًا. | J'ai visité un beau pays.
مَدِينَةٌ | ville | n | A1 | madīna | مُدُنٌ | الْقَاهِرَةُ مَدِينَةٌ كَبِيرَةٌ. | Le Caire est une grande ville.
عَاصِمَةٌ | capitale | n | A2 | ʿāṣima | عَوَاصِمُ | مَا اسْمُ عَاصِمَةِ بَلَدِكَ؟ | Quel est le nom de la capitale de ton pays ?
قَارَّةٌ | continent | n | A2 | qārra | قَارَّاتٌ | إِفْرِيقِيَا قَارَّةٌ كَبِيرَةٌ. | L'Afrique est un grand continent.
نَهْرٌ | fleuve, rivière | n | A2 | nahr | أَنْهُرٌ · أَنْهَارٌ | يَمُرُّ النَّهْرُ بِالْمَدِينَةِ. | Le fleuve traverse la ville.
بَحْرٌ | mer | n | A2 | baḥr | بِحَارٌ · بُحُورٌ | نَسْبَحُ فِي الْبَحْرِ صَيْفًا. | Nous nageons dans la mer en été.
جَبَلٌ | montagne, mont | n | A2 | jabal | جِبَالٌ | صَعِدْنَا الْجَبَلَ صَبَاحًا. | Nous avons gravi la montagne le matin.
شَمَالٌ | nord | n | A2 | shamāl | - | تَهُبُّ الرِّيَاحُ الْبَارِدَةُ مِنَ الشَّمَالِ. | Les vents froids soufflent du nord.
جَنُوبٌ | sud | n | A2 | janūb | - | نُسَافِرُ إِلَى الْجَنُوبِ فِي الشِّتَاءِ. | Nous voyageons vers le sud en hiver.
شَرْقٌ | est, orient | n | A2 | sharq | - | تُشْرِقُ الشَّمْسُ مِنَ الشَّرْقِ. | Le soleil se lève à l'est.
غَرْبٌ | ouest, occident | n | A2 | gharb | - | تَغْرُبُ الشَّمْسُ فِي الْغَرْبِ. | Le soleil se couche à l'ouest.
حُدُودٌ | frontières, limites | n | B1 | ḥudūd | - | تَفْصِلُ الْحُدُودُ بَيْنَ الْبَلَدَيْنِ. | La frontière sépare les deux pays.
خَرِيطَةٌ | carte (géographique) | n | B1 | kharīṭa | خَرَائِطُ | عَلَّقَ الْمُعَلِّمُ خَرِيطَةً عَلَى الْحَائِطِ. | Le professeur a accroché une carte au mur.
جَزِيرَةٌ | île | n | B1 | jazīra | جُزُرٌ | تُوجَدُ جَزِيرَةٌ صَغِيرَةٌ فِي الْبَحْرِ. | Il y a une petite île dans la mer.
مُحِيطٌ | océan | n | B1 | muḥīṭ | مُحِيطَاتٌ | يَقَعُ الْمَغْرِبُ عَلَى الْمُحِيطِ الْأَطْلَسِيِّ. | Le Maroc donne sur l'océan Atlantique.
صَحْرَاءُ | désert | n | B1 | ṣaḥrāʾ | صَحَارَى | دَرَجَةُ الْحَرَارَةِ فِي الصَّحْرَاءِ عَالِيَةٌ. | La température est élevée dans le désert.
سَاحِلٌ | côte, rivage | n | B1 | sāḥil | سَوَاحِلُ | نَمْشِي عَلَى السَّاحِلِ فِي الْمَسَاءِ. | Nous marchons sur la côte le soir.
مِنْطَقَةٌ | région, zone | n | B1 | minṭaqa | مَنَاطِقُ | هٰذِهِ الْمِنْطَقَةُ جَبَلِيَّةٌ. | Cette région est montagneuse.
سُكَّانٌ | habitants, population | n | B1 | sukkān | - | يَزِيدُ عَدَدُ السُّكَّانِ كُلَّ سَنَةٍ. | Le nombre d'habitants augmente chaque année.
مُنَاخٌ | climat | n | B1 | munākh | - | الْمُنَاخُ فِي الْجَنُوبِ حَارٌّ. | Le climat est chaud dans le sud.
وَقَعَ | se trouver, être situé ; tomber, avoir lieu | v | B1 | waqaʿa | يَقَعُ · وُقُوعٌ | تَقَعُ الْمَدِينَةُ عَلَى الْبَحْرِ. | La ville est située au bord de la mer.
جُغْرَافِيَا | géographie | n | B1 | jughrāfiyā | - | أُحِبُّ دَرْسَ الْجُغْرَافِيَا. | J'aime le cours de géographie.
بُحَيْرَةٌ | lac | n | B1 | buḥayra | بُحَيْرَاتٌ | سَبَحَ الْوَلَدُ فِي الْبُحَيْرَةِ. | Le garçon a nagé dans le lac.
وَاحَةٌ | oasis | n | B2 | wāḥa | وَاحَاتٌ | تَنْمُو النَّخِيلُ فِي الْوَاحَةِ. | Les palmiers poussent dans l'oasis.
خَلِيجٌ | golfe | n | B2 | khalīj | خُلْجَانٌ | يَسْكُنُ كَثِيرٌ مِنَ النَّاسِ حَوْلَ الْخَلِيجِ. | Beaucoup de gens vivent autour du golfe.
مَضِيقٌ | détroit | n | B2 | maḍīq | مَضَايِقُ | يَصِلُ مَضِيقٌ ضَيِّقٌ بَيْنَ بَحْرَيْنِ. | Un détroit étroit relie deux mers.
هَضْبَةٌ | plateau | n | B2 | haḍba | هِضَابٌ | تُوجَدُ هَضْبَةٌ عَالِيَةٌ فِي وَسَطِ الْبَلَدِ. | Il y a un haut plateau au centre du pays.
إِقْلِيمٌ | province, territoire | n | B2 | iqlīm | أَقَالِيمُ | تُقَسَّمُ الدَّوْلَةُ إِلَى أَقَالِيمَ. | L'État est divisé en provinces.
مِسَاحَةٌ | superficie | n | B2 | misāḥa | مِسَاحَاتٌ | مِسَاحَةُ الْجَزَائِرِ كَبِيرَةٌ جِدًّا. | La superficie de l'Algérie est très grande.
جَاوَرَ | être voisin de, border | v | B2 | jāwara | يُجَاوِرُ · مُجَاوَرَةٌ | تُجَاوِرُ تُونُسُ الْجَزَائِرَ. | La Tunisie est voisine de l'Algérie.
مُجَاوِرٌ | voisin, limitrophe | adj | B2 | mujāwir | مُجَاوِرَةٌ · مُجَاوِرُونَ | نَزُورُ الْبَلَدَ الْمُجَاوِرَ كُلَّ صَيْفٍ. | Nous rendons visite au pays voisin chaque été.
اِمْتَدَّ | s'étendre | v | B2 | imtadda | يَمْتَدُّ · اِمْتِدَادٌ | يَمْتَدُّ النَّهْرُ مِنَ الْجَبَلِ إِلَى الْبَحْرِ. | Le fleuve s'étend de la montagne à la mer.
إِفْرِيقِيَا | Afrique | n | A2 | ifrīqiyā | - | الْمَغْرِبُ فِي شَمَالِ إِفْرِيقِيَا. | Le Maroc est dans le nord de l'Afrique.
آسِيَا | Asie | n | A2 | āsiyā | - | تَقَعُ تُرْكِيَا بَيْنَ آسِيَا وَأُورُبَّا. | La Turquie est située entre l'Asie et l'Europe.
أُورُبَّا | Europe | n | A2 | urubbā | - | تَضُمُّ أُورُبَّا بُلْدَانًا كَثِيرَةً. | L'Europe compte de nombreux pays.
أَمْرِيكَا | Amérique | n | B1 | amrīkā | - | كَنَدَا فِي شَمَالِ أَمْرِيكَا. | Le Canada est dans le nord de l'Amérique.
مِصْرُ | Égypte | n | A2 | miṣr | - | يَجْرِي نَهْرُ النِّيلِ فِي مِصْرَ. | Le Nil coule en Égypte.
سُورِيَا | Syrie | n | B1 | sūriyā | - | دِمَشْقُ عَاصِمَةُ سُورِيَا. | Damas est la capitale de la Syrie.
الْمَغْرِبُ | Maroc, Maghreb | n | B1 | al-maghrib | - | الرِّبَاطُ عَاصِمَةُ الْمَغْرِبِ. | Rabat est la capitale du Maroc.
الْجَزَائِرُ | Algérie | n | B1 | al-jazāʾir | - | الْجَزَائِرُ أَكْبَرُ بَلَدٍ فِي إِفْرِيقِيَا. | L'Algérie est le plus grand pays d'Afrique.
تُونُسُ | Tunisie, Tunis | n | B1 | tūnus | - | تُونُسُ بَلَدٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ. | La Tunisie est un pays sur la mer Méditerranée.
الْعِرَاقُ | Irak | n | B1 | al-ʿirāq | - | بَغْدَادُ عَاصِمَةُ الْعِرَاقِ. | Bagdad est la capitale de l'Irak.
لُبْنَانُ | Liban | n | B1 | lubnān | - | بَيْرُوتُ عَاصِمَةُ لُبْنَانَ. | Beyrouth est la capitale du Liban.
فِلَسْطِينُ | Palestine | n | B1 | filasṭīn | - | الْمَسْجِدُ الْأَقْصَى فِي فِلَسْطِينَ. | La mosquée al-Aqsa se trouve en Palestine.
السُّعُودِيَّةُ | Arabie saoudite | n | B1 | as-suʿūdiyya | - | مَكَّةُ الْمُكَرَّمَةُ فِي السُّعُودِيَّةِ. | La Mecque se trouve en Arabie saoudite.
تُرْكِيَا | Turquie | n | B1 | turkiyā | - | إِسْطَنْبُولُ أَكْبَرُ مَدِينَةٍ فِي تُرْكِيَا. | Istanbul est la plus grande ville de Turquie.
الصِّينُ | Chine | n | B1 | aṣ-ṣīn | - | الصِّينُ مِنْ أَكْبَرِ بُلْدَانِ الْعَالَمِ. | La Chine est l'un des plus grands pays du monde.
فَرَنْسَا | France | n | A2 | faransā | - | تَقَعُ فَرَنْسَا فِي غَرْبِ أُورُبَّا. | La France est située dans l'ouest de l'Europe.
`,
);
