/* Le Truchement : thème « La foi et l'adoration » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const RELIGION = themeAr(
  "religion",
  "La foi et l'adoration",
  "Les piliers de l'islam et de la foi, la prière, le jeûne, l'aumône, le pèlerinage et la vie de la mosquée.",
  "Moon",
  `
إِسْلَامٌ | islam | n | A1 | islām | - | الْإِسْلَامُ دِينُ الرَّحْمَةِ. | L'islam est la religion de la miséricorde.
مُسْلِمٌ | musulman | n | A1 | muslim | مُسْلِمُونَ | الْمُسْلِمُ يُصَلِّي فِي الْمَسْجِدِ. | Le musulman prie à la mosquée.
اللّٰهُ | Dieu, Allah | n | A1 | allāh | - | اللّٰهُ وَاحِدٌ. | Dieu est unique.
صَلَاةٌ | prière | n | A1 | ṣalāh | صَلَوَاتٌ | نُصَلِّي خَمْسَ صَلَوَاتٍ فِي الْيَوْمِ. | Nous faisons cinq prières par jour.
مَسْجِدٌ | mosquée | n | A1 | masjid | مَسَاجِدُ | الْمَسْجِدُ قَرِيبٌ مِنْ بَيْتِنَا. | La mosquée est proche de notre maison.
صَلَّى | prier | v | A1 | ṣallā | يُصَلِّي · صَلَاةٌ | صَلَّى أَبِي الْفَجْرَ فِي الْمَسْجِدِ. | Mon père a accompli la prière de l'aube à la mosquée.
إِيمَانٌ | foi | n | A2 | īmān | - | الْإِيمَانُ فِي الْقَلْبِ. | La foi est dans le cœur.
وُضُوءٌ | ablution | n | A2 | wuḍūʾ | - | يَجِبُ الْوُضُوءُ قَبْلَ الصَّلَاةِ. | L'ablution est obligatoire avant la prière.
تَوَضَّأَ | faire ses ablutions | v | A2 | tawaḍḍaʾa | يَتَوَضَّأُ · تَوَضُّؤٌ | تَوَضَّأَ الرَّجُلُ ثُمَّ صَلَّى. | L'homme a fait ses ablutions puis a prié.
رَكْعَةٌ | rakʿa (unité de la prière) | n | A2 | rakʿa | رَكَعَاتٌ | صَلَاةُ الصُّبْحِ رَكْعَتَانِ. | La prière du matin comprend deux rakʿas.
رَكَعَ | s'incliner (dans la prière) | v | A2 | rakaʿa | يَرْكَعُ · رُكُوعٌ | رَكَعَ الْإِمَامُ ثُمَّ سَجَدَ. | L'imam s'est incliné puis s'est prosterné.
سَجَدَ | se prosterner | v | A2 | sajada | يَسْجُدُ · سُجُودٌ | سَجَدَ الْمُصَلِّي عَلَى الْأَرْضِ. | Le priant s'est prosterné sur le sol.
سُجُودٌ | prosternation | n | B1 | sujūd | - | فِي السُّجُودِ يَضَعُ الْمُصَلِّي جَبْهَتَهُ عَلَى الْأَرْضِ. | Dans la prosternation, le priant pose son front sur le sol.
قِبْلَةٌ | qibla (direction de la prière) | n | A2 | qibla | قِبَلٌ | نَسْتَقْبِلُ الْقِبْلَةَ فِي الصَّلَاةِ. | Nous nous tournons vers la qibla pendant la prière.
أَذَانٌ | appel à la prière | n | A2 | adhān | - | نَسْمَعُ الْأَذَانَ مِنَ الْمَسْجِدِ. | Nous entendons l'appel à la prière depuis la mosquée.
إِمَامٌ | imam | n | A2 | imām | أَئِمَّةٌ | يَؤُمُّ الْإِمَامُ النَّاسَ فِي الصَّلَاةِ. | L'imam dirige les gens dans la prière.
صَوْمٌ | jeûne | n | A2 | ṣawm | - | صَوْمُ رَمَضَانَ فَرِيضَةٌ. | Le jeûne de Ramadan est une obligation.
صَامَ | jeûner | v | A2 | ṣāma | يَصُومُ · صَوْمٌ | صَامَ جَدِّي شَهْرَ رَمَضَانَ كُلَّهُ. | Mon grand-père a jeûné tout le mois de Ramadan.
زَكَاةٌ | zakât (aumône obligatoire) | n | A2 | zakāh | - | يُخْرِجُ الْمُسْلِمُ زَكَاةَ مَالِهِ كُلَّ سَنَةٍ. | Le musulman verse la zakât sur ses biens chaque année.
صَدَقَةٌ | aumône (volontaire) | n | A2 | ṣadaqa | صَدَقَاتٌ | أَعْطَى الرَّجُلُ الْفَقِيرَ صَدَقَةً. | L'homme a donné une aumône au pauvre.
حَجٌّ | pèlerinage à La Mecque | n | A2 | ḥajj | - | الْحَجُّ رُكْنٌ مِنْ أَرْكَانِ الْإِسْلَامِ. | Le pèlerinage est l'un des piliers de l'islam.
كَعْبَةٌ | Kaaba | n | A2 | kaʿba | - | يَطُوفُ الْحُجَّاجُ حَوْلَ الْكَعْبَةِ. | Les pèlerins tournent autour de la Kaaba.
دُعَاءٌ | invocation, supplication | n | A2 | duʿāʾ | أَدْعِيَةٌ | يَرْفَعُ الْمُسْلِمُ يَدَيْهِ بِالدُّعَاءِ. | Le musulman lève les mains pour invoquer Dieu.
دَعَا | invoquer, appeler | v | A2 | daʿā | يَدْعُو · دُعَاءٌ | دَعَا الْأَبُ لِابْنِهِ. | Le père a invoqué Dieu en faveur de son fils.
نَبِيٌّ | prophète | n | A2 | nabī | أَنْبِيَاءُ | كُلُّ نَبِيٍّ دَعَا قَوْمَهُ إِلَى عِبَادَةِ اللّٰهِ. | Chaque prophète a appelé son peuple à adorer Dieu.
رَسُولٌ | messager | n | A2 | rasūl | رُسُلٌ | مُحَمَّدٌ رَسُولُ اللّٰهِ. | Muhammad est le messager de Dieu.
مَلَكٌ | ange | n | A2 | malak | مَلَائِكَةٌ | الْمَلَكُ مَخْلُوقٌ مِنْ نُورٍ. | L'ange est une créature de lumière.
الْقُرْآنُ | le Coran | n | A2 | al-qurʾān | - | الْقُرْآنُ كَلَامُ اللّٰهِ. | Le Coran est la parole de Dieu.
جَنَّةٌ | paradis, jardin | n | A2 | janna | جَنَّاتٌ | يَدْخُلُ الْمُؤْمِنُونَ الْجَنَّةَ بِرَحْمَةِ اللّٰهِ. | Les croyants entrent au paradis par la miséricorde de Dieu.
عِبَادَةٌ | adoration, acte d'adoration | n | A2 | ʿibāda | عِبَادَاتٌ | الصَّلَاةُ عِبَادَةٌ عَظِيمَةٌ. | La prière est un grand acte d'adoration.
عَبَدَ | adorer | v | A2 | ʿabada | يَعْبُدُ · عِبَادَةٌ | نَعْبُدُ اللّٰهَ وَحْدَهُ. | Nous adorons Dieu seul.
فَجْرٌ | aube, prière de l'aube | n | A2 | fajr | - | نَسْتَيْقِظُ لِصَلَاةِ الْفَجْرِ. | Nous nous réveillons pour la prière de l'aube.
جُمُعَةٌ | vendredi | n | A2 | jumuʿa | جُمُعَاتٌ | نَذْهَبُ إِلَى الْمَسْجِدِ يَوْمَ الْجُمُعَةِ. | Nous allons à la mosquée le vendredi.
رُكْنٌ | pilier | n | A2 | rukn | أَرْكَانٌ | لِلْإِسْلَامِ خَمْسَةُ أَرْكَانٍ. | L'islam a cinq piliers.
الدُّنْيَا | ici-bas, la vie présente | n | B1 | ad-dunyā | - | الدُّنْيَا دَارُ اِمْتِحَانٍ. | La vie d'ici-bas est une demeure d'épreuve.
الْآخِرَةُ | l'au-delà | n | B1 | al-ākhira | - | الدُّنْيَا فَانِيَةٌ وَالْآخِرَةُ بَاقِيَةٌ. | La vie d'ici-bas est éphémère et l'au-delà est durable.
قِيَامَةٌ | résurrection, Jour de la Résurrection | n | B1 | qiyāma | - | تُحَاسَبُ كُلُّ نَفْسٍ يَوْمَ الْقِيَامَةِ. | Chaque âme sera jugée le jour de la résurrection.
حِسَابٌ | compte, calcul ; jugement des actes | n | B1 | ḥisāb | - | يَخَافُ الْمُؤْمِنُ يَوْمَ الْحِسَابِ. | Le croyant craint le jour du jugement.
جَهَنَّمُ | Géhenne, Enfer | n | B1 | jahannam | - | نَخَافُ عَذَابَ جَهَنَّمَ. | Nous craignons le châtiment de la Géhenne.
شَهَادَةٌ | témoignage ; attestation de foi | n | B1 | shahāda | شَهَادَاتٌ | الشَّهَادَةُ هِيَ أَوَّلُ رُكْنٍ فِي الْإِسْلَامِ. | L'attestation de foi est le premier pilier de l'islam.
ذِكْرٌ | évocation de Dieu, rappel | n | B1 | dhikr | أَذْكَارٌ | يُحِبُّ الْمُسْلِمُ ذِكْرَ اللّٰهِ صَبَاحًا وَمَسَاءً. | Le musulman aime évoquer Dieu matin et soir.
تَوْبَةٌ | repentir | n | B1 | tawba | تَوْبَاتٌ | يَقْبَلُ اللّٰهُ التَّوْبَةَ مِنْ عِبَادِهِ. | Dieu accepte le repentir de ses serviteurs.
مَغْفِرَةٌ | pardon | n | B1 | maghfira | - | نَطْلُبُ مِنَ اللّٰهِ الْمَغْفِرَةَ. | Nous demandons à Dieu le pardon.
طَهَارَةٌ | pureté rituelle | n | B1 | ṭahāra | - | الطَّهَارَةُ شَرْطٌ لِصِحَّةِ الصَّلَاةِ. | La pureté rituelle est une condition de validité de la prière.
خُطْبَةٌ | prêche, sermon | n | B1 | khuṭba | خُطَبٌ | يَسْمَعُ النَّاسُ خُطْبَةَ الْإِمَامِ. | Les gens écoutent le prêche de l'imam.
قَدَرٌ | décret divin, destinée | n | B2 | qadar | أَقْدَارٌ | نُؤْمِنُ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ. | Nous croyons au décret divin, qu'il soit bon ou mauvais.
تَوْحِيدٌ | unicité de Dieu | n | B2 | tawḥīd | - | التَّوْحِيدُ أَصْلُ الْإِسْلَامِ. | L'unicité de Dieu est le fondement de l'islam.
مِحْرَابٌ | mihrab (niche de la mosquée) | n | B2 | miḥrāb | مَحَارِيبُ | يَقِفُ الْإِمَامُ أَمَامَ الْمِحْرَابِ. | L'imam se tient devant le mihrab.
مِنْبَرٌ | minbar (chaire de la mosquée) | n | B2 | minbar | مَنَابِرُ | يَصْعَدُ الْخَطِيبُ إِلَى الْمِنْبَرِ. | Le prédicateur monte sur le minbar.
`,
);
