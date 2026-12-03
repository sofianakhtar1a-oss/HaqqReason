/* Le Truchement : thème « Le temps et le calendrier » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const TEMPS = themeAr(
  "temps",
  "Le temps et le calendrier",
  "Jours de la semaine, moments de la journée, mois hégiriens et grégoriens, saisons, heure et expressions pour situer les événements dans le temps.",
  "Clock",
  `
يَوْمٌ | jour | n | A1 | yawm | أَيَّامٌ | مَا أَجْمَلَ هٰذَا الْيَوْمَ! | Quelle belle journée !
أُسْبُوعٌ | semaine | n | A1 | usbūʿ | أَسَابِيعُ | فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ. | La semaine a sept jours.
شَهْرٌ | mois | n | A1 | shahr | شُهُورٌ · أَشْهُرٌ | رَمَضَانُ شَهْرٌ مُبَارَكٌ. | Ramadan est un mois béni.
سَنَةٌ | année, an | n | A1 | sana | سَنَوَاتٌ | دَرَسْتُ الْعَرَبِيَّةَ سَنَةً كَامِلَةً. | J'ai étudié l'arabe toute une année.
عَامٌ | année (calendaire) | n | A1 | ʿām | أَعْوَامٌ | كُلَّ عَامٍ نَزُورُ جَدِّي. | Chaque année, nous rendons visite à mon grand-père.
الْأَحَدُ | dimanche | n | A1 | al-aḥad | - | الْأَحَدُ أَوَّلُ يَوْمٍ فِي الْأُسْبُوعِ. | Le dimanche est le premier jour de la semaine.
الِاثْنَيْنِ | lundi | n | A1 | al-ithnayn | - | أَصُومُ يَوْمَ الِاثْنَيْنِ. | Je jeûne le lundi.
الثُّلَاثَاءُ | mardi | n | A1 | ath-thulāthāʾ | - | نَلْتَقِي يَوْمَ الثُّلَاثَاءِ. | Nous nous retrouvons le mardi.
الْأَرْبِعَاءُ | mercredi | n | A1 | al-arbiʿāʾ | - | الْأَرْبِعَاءُ يَوْمٌ طَوِيلٌ. | Le mercredi est une longue journée.
الْخَمِيسُ | jeudi | n | A1 | al-khamīs | - | سَأُسَافِرُ يَوْمَ الْخَمِيسِ. | Je voyagerai jeudi.
الْجُمُعَةُ | vendredi | n | A1 | al-jumuʿa | - | نُصَلِّي صَلَاةَ الْجُمُعَةِ فِي الْمَسْجِدِ. | Nous faisons la prière du vendredi à la mosquée.
السَّبْتُ | samedi | n | A1 | as-sabt | - | لَا أَعْمَلُ يَوْمَ السَّبْتِ. | Je ne travaille pas le samedi.
صَبَاحٌ | matin | n | A1 | ṣabāḥ | - | أَشْرَبُ الشَّايَ فِي الصَّبَاحِ. | Je bois du thé le matin.
ظُهْرٌ | midi | n | A1 | ẓuhr | - | نَأْكُلُ الْغَدَاءَ عِنْدَ الظُّهْرِ. | Nous déjeunons à midi.
عَصْرٌ | après-midi, fin d'après-midi | n | A2 | ʿaṣr | - | نَلْعَبُ الْكُرَةَ بَعْدَ الْعَصْرِ. | Nous jouons au ballon en fin d'après-midi.
مَسَاءٌ | soir | n | A1 | masāʾ | أَمْسِيَةٌ | أَقْرَأُ فِي الْمَسَاءِ. | Je lis le soir.
لَيْلٌ | nuit | n | A1 | layl | - | الْقَمَرُ يَظْهَرُ فِي اللَّيْلِ. | La lune apparaît la nuit.
نَهَارٌ | jour (journée, par opposition à la nuit) | n | A1 | nahār | - | نَعْمَلُ فِي النَّهَارِ. | Nous travaillons pendant la journée.
فَجْرٌ | aube | n | A2 | fajr | - | أَسْتَيْقِظُ قَبْلَ الْفَجْرِ. | Je me réveille avant l'aube.
سَاعَةٌ | heure, montre | n | A1 | sāʿa | سَاعَاتٌ | كَمِ السَّاعَةُ الْآنَ؟ | Quelle heure est-il maintenant ?
دَقِيقَةٌ | minute | n | A1 | daqīqa | دَقَائِقُ | اِنْتَظَرْتُكَ خَمْسَ دَقَائِقَ. | Je t'ai attendu cinq minutes.
ثَانِيَةٌ | seconde | n | A2 | thāniya | ثَوَانٍ | الدَّقِيقَةُ سِتُّونَ ثَانِيَةً. | La minute compte soixante secondes.
وَقْتٌ | temps, moment | n | A1 | waqt | أَوْقَاتٌ | لَيْسَ عِنْدِي وَقْتٌ. | Je n'ai pas le temps.
الْيَوْمَ | aujourd'hui | adv | A1 | al-yawm | - | أَنَا مَشْغُولٌ الْيَوْمَ. | Je suis occupé aujourd'hui.
غَدًا | demain | adv | A1 | ghadan | - | سَأَزُورُكَ غَدًا. | Je te rendrai visite demain.
أَمْسِ | hier | adv | A1 | ams | - | كُنْتُ مَرِيضًا أَمْسِ. | J'étais malade hier.
الْآنَ | maintenant | adv | A1 | al-ān | - | أَنَا فِي الْبَيْتِ الْآنَ. | Je suis à la maison maintenant.
دَائِمًا | toujours | adv | A2 | dāʾiman | - | أَقُومُ دَائِمًا مُبَكِّرًا. | Je me lève toujours tôt.
أَحْيَانًا | parfois | adv | A2 | aḥyānan | - | أَزُورُ جَدَّتِي أَحْيَانًا. | Je rends parfois visite à ma grand-mère.
فَصْلٌ | saison | n | A1 | faṣl | فُصُولٌ | الشِّتَاءُ فَصْلٌ بَارِدٌ. | L'hiver est une saison froide.
رَبِيعٌ | printemps | n | A1 | rabīʿ | - | الرَّبِيعُ فَصْلٌ جَمِيلٌ. | Le printemps est une belle saison.
صَيْفٌ | été | n | A1 | ṣayf | أَصْيَافٌ | نَذْهَبُ إِلَى الْبَحْرِ فِي الصَّيْفِ. | Nous allons à la mer en été.
خَرِيفٌ | automne | n | A1 | kharīf | - | تَسْقُطُ الْأَوْرَاقُ فِي الْخَرِيفِ. | Les feuilles tombent en automne.
شِتَاءٌ | hiver | n | A1 | shitāʾ | أَشْتِيَةٌ | الْجَوُّ بَارِدٌ فِي الشِّتَاءِ. | Il fait froid en hiver.
مُحَرَّمٌ | Muharram (1er mois hégirien) | n | A2 | muḥarram | - | مُحَرَّمٌ أَوَّلُ شُهُورِ السَّنَةِ الْهِجْرِيَّةِ. | Muharram est le premier mois de l'année hégirienne.
صَفَرٌ | Safar (2e mois) | n | A2 | ṣafar | - | صَفَرٌ هُوَ الشَّهْرُ الثَّانِي. | Safar est le deuxième mois.
رَبِيعٌ الْأَوَّلُ | Rabi' al-awwal (3e mois) | n | A2 | rabīʿ al-awwal | - | رَبِيعٌ الْأَوَّلُ هُوَ الشَّهْرُ الثَّالِثُ. | Rabi' al-awwal est le troisième mois.
رَبِيعٌ الْآخِرُ | Rabi' al-akhir (4e mois) | n | A2 | rabīʿ al-ākhir | - | رَبِيعٌ الْآخِرُ بَعْدَ رَبِيعٍ الْأَوَّلِ. | Rabi' al-akhir vient après Rabi' al-awwal.
جُمَادَى الْأُولَى | Joumada al-oula (5e mois) | n | A2 | jumādā al-ūlā | - | الشَّهْرُ الْخَامِسُ هُوَ جُمَادَى الْأُولَى. | Le cinquième mois est Joumada al-oula.
جُمَادَى الْآخِرَةُ | Joumada al-akhira (6e mois) | n | A2 | jumādā al-ākhira | - | الشَّهْرُ السَّادِسُ هُوَ جُمَادَى الْآخِرَةُ. | Le sixième mois est Joumada al-akhira.
رَجَبٌ | Rajab (7e mois) | n | A2 | rajab | - | رَجَبٌ مِنَ الْأَشْهُرِ الْحُرُمِ. | Rajab est l'un des mois sacrés.
شَعْبَانُ | Cha'ban (8e mois) | n | A2 | shaʿbān | - | يَأْتِي شَعْبَانُ قَبْلَ رَمَضَانَ. | Cha'ban vient avant Ramadan.
رَمَضَانُ | Ramadan (9e mois) | n | A1 | ramaḍān | - | نَصُومُ فِي شَهْرِ رَمَضَانَ. | Nous jeûnons pendant le mois de Ramadan.
شَوَّالٌ | Chawwal (10e mois) | n | A2 | shawwāl | - | عِيدُ الْفِطْرِ فِي شَوَّالٍ. | L'Aïd al-fitr a lieu en Chawwal.
ذُو الْقَعْدَةِ | Dhou al-qa'da (11e mois) | n | A2 | dhū al-qaʿda | - | ذُو الْقَعْدَةِ مِنَ الْأَشْهُرِ الْحُرُمِ. | Dhou al-qa'da est l'un des mois sacrés.
ذُو الْحِجَّةِ | Dhou al-hijja (12e mois) | n | A2 | dhū al-ḥijja | - | الْحَجُّ فِي ذِي الْحِجَّةِ. | Le pèlerinage a lieu en Dhou al-hijja.
يَنَايِرُ | janvier | n | B1 | yanāyir | - | يَنَايِرُ هُوَ الشَّهْرُ الْأَوَّلُ فِي السَّنَةِ الْمِيلَادِيَّةِ. | Janvier est le premier mois de l'année grégorienne.
أَبْرِيلُ | avril | n | B1 | abrīl | - | فِي أَبْرِيلَ يَكْثُرُ الْمَطَرُ. | En avril, il pleut beaucoup.
دِيسَمْبَرُ | décembre | n | B1 | dīsambar | - | دِيسَمْبَرُ هُوَ الشَّهْرُ الْأَخِيرُ فِي السَّنَةِ. | Décembre est le dernier mois de l'année.
`,
);
