/* Le Truchement : thème « Fêtes et vie sociale » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const FETES = themeAr(
  "fetes",
  "Fêtes et vie sociale",
  "Les deux fêtes, le mois de Ramadan, l'accueil des invités, le voisinage, le mariage, la naissance et les condoléances.",
  "Sun",
  `
عِيدٌ | fête | n | A1 | ʿīd | أَعْيَادٌ | الْعِيدُ يَوْمٌ سَعِيدٌ. | La fête est un jour heureux.
عِيدُ الْفِطْرِ | fête de la rupture du jeûne (Aïd el-Fitr) | n | A1 | ʿīd al-fiṭr | - | نَلْبَسُ ثِيَابًا جَدِيدَةً فِي عِيدِ الْفِطْرِ. | Nous mettons des vêtements neufs pour l'Aïd el-Fitr.
عِيدُ الْأَضْحَى | fête du sacrifice (Aïd el-Adha) | n | A1 | ʿīd al-aḍḥā | - | تَجْتَمِعُ الْعَائِلَةُ فِي عِيدِ الْأَضْحَى. | La famille se réunit pour l'Aïd el-Adha.
رَمَضَانُ | Ramadan | n | A1 | ramaḍān | - | رَمَضَانُ شَهْرُ الصِّيَامِ. | Ramadan est le mois du jeûne.
ضَيْفٌ | invité, hôte de passage | n | A1 | ḍayf | ضُيُوفٌ | الضَّيْفُ عَزِيزٌ عَلَيْنَا. | L'invité nous est cher.
جَارٌ | voisin | n | A1 | jār | جِيرَانٌ | جَارُنَا رَجُلٌ طَيِّبٌ. | Notre voisin est un homme bon.
هَدِيَّةٌ | cadeau | n | A1 | hadiyya | هَدَايَا | أَعْطَيْتُ أُخْتِي هَدِيَّةً. | J'ai donné un cadeau à ma sœur.
تَمْرٌ | dattes | n | A1 | tamr | تُمُورٌ | أُحِبُّ التَّمْرَ كَثِيرًا. | J'aime beaucoup les dattes.
طَعَامٌ | nourriture, repas | n | A1 | ṭaʿām | أَطْعِمَةٌ | الطَّعَامُ لَذِيذٌ. | La nourriture est délicieuse.
عَائِلَةٌ | famille | n | A1 | ʿāʾila | عَائِلَاتٌ | الْعَائِلَةُ تَأْكُلُ مَعًا. | La famille mange ensemble.
ثِيَابٌ | vêtements | n | A1 | thiyāb | - | لَبِسَ الطِّفْلُ ثِيَابًا جَدِيدَةً. | L'enfant a mis des vêtements neufs.
إِفْطَارٌ | rupture du jeûne | n | A2 | ifṭār | - | نَجْتَمِعُ عَلَى الْإِفْطَارِ بَعْدَ الْمَغْرِبِ. | Nous nous réunissons pour la rupture du jeûne après le coucher du soleil.
أَفْطَرَ | rompre le jeûne | v | A2 | afṭara | يُفْطِرُ · إِفْطَارٌ | أَفْطَرَ الصَّائِمُ عَلَى تَمْرٍ. | Le jeûneur a rompu son jeûne avec des dattes.
صَائِمٌ | jeûneur | n | A2 | ṣāʾim | صَائِمُونَ | الصَّائِمُ يَنْتَظِرُ الْأَذَانَ. | Le jeûneur attend l'appel à la prière.
حَلْوَى | douceur, pâtisserie | n | A2 | ḥalwā | حَلَوِيَّاتٌ | تَصْنَعُ أُمِّي حَلْوَى لَذِيذَةً لِلْعِيدِ. | Ma mère prépare une délicieuse pâtisserie pour la fête.
دَعْوَةٌ | invitation | n | A2 | daʿwa | دَعَوَاتٌ | وَصَلَتْنِي دَعْوَةٌ إِلَى الْعُرْسِ. | Une invitation à la noce m'est parvenue.
زَارَ | rendre visite | v | A2 | zāra | يَزُورُ · زِيَارَةٌ | زَارَ الْوَلَدُ جَدَّتَهُ. | Le garçon a rendu visite à sa grand-mère.
زِيَارَةٌ | visite | n | A2 | ziyāra | زِيَارَاتٌ | زِيَارَةُ الْأَقَارِبِ جَمِيلَةٌ فِي الْعِيدِ. | Rendre visite aux proches est beau pendant la fête.
قَرِيبٌ | parent, proche | n | A2 | qarīb | أَقَارِبُ | زَارَنَا أَحَدُ أَقَارِبِنَا فِي الْعِيدِ. | Un de nos proches nous a rendu visite pendant la fête.
عُرْسٌ | noce | n | A2 | ʿurs | أَعْرَاسٌ | حَضَرْنَا الْعُرْسَ مَسَاءً. | Nous avons assisté à la noce le soir.
زَوَاجٌ | mariage | n | A2 | zawāj | - | فَرِحَتِ الْعَائِلَةُ بِالزَّوَاجِ. | La famille s'est réjouie du mariage.
تَزَوَّجَ | se marier | v | A2 | tazawwaja | يَتَزَوَّجُ · زَوَاجٌ | تَزَوَّجَ أَخِي الْعَامَ الْمَاضِيَ. | Mon frère s'est marié l'année dernière.
عَرُوسٌ | mariée | n | A2 | ʿarūs | عَرَائِسُ | الْعَرُوسُ جَمِيلَةٌ. | La mariée est belle.
وِلَادَةٌ | naissance, accouchement | n | A2 | wilāda | وِلَادَاتٌ | كَانَتِ الْوِلَادَةُ فِي الصَّبَاحِ. | La naissance a eu lieu le matin.
وُلِدَ | naître | v | A2 | wulida | يُولَدُ · وِلَادَةٌ | وُلِدَ أَخِي فِي الشِّتَاءِ. | Mon frère est né en hiver.
كَرِيمٌ | généreux | adj | A2 | karīm | كَرِيمَةٌ · كِرَامٌ | جَدِّي رَجُلٌ كَرِيمٌ. | Mon grand-père est un homme généreux.
قَهْوَةٌ | café | n | A2 | qahwa | - | شَرِبَ الضَّيْفُ قَهْوَةً. | L'invité a bu du café.
اِجْتَمَعَ | se réunir | v | A2 | ijtamaʿa | يَجْتَمِعُ · اِجْتِمَاعٌ | اِجْتَمَعَتِ الْعَائِلَةُ فِي بَيْتِ الْجَدِّ. | La famille s'est réunie chez le grand-père.
فَرَحٌ | joie | n | A2 | faraḥ | أَفْرَاحٌ | الْفَرَحُ فِي وُجُوهِ الْأَطْفَالِ. | La joie est sur le visage des enfants.
فَرِحَ | se réjouir | v | A2 | fariḥa | يَفْرَحُ · فَرَحٌ | فَرِحَ الْأَطْفَالُ بِالْعِيدِ. | Les enfants se sont réjouis de la fête.
سَلَّمَ | saluer | v | A2 | sallama | يُسَلِّمُ · تَسْلِيمٌ | سَلَّمَ الْوَلَدُ عَلَى ضُيُوفِ أَبِيهِ. | Le garçon a salué les invités de son père.
أُضْحِيَّةٌ | bête sacrifiée pour l'Aïd | n | B1 | uḍḥiyya | أَضَاحِيُّ | ذَبَحَ جَدِّي أُضْحِيَّةً يَوْمَ الْعِيدِ. | Mon grand-père a sacrifié une bête le jour de l'Aïd.
سُحُورٌ | repas avant l'aube (en Ramadan) | n | B1 | suḥūr | - | نَأْكُلُ السُّحُورَ قَبْلَ الْفَجْرِ. | Nous prenons le suhoor avant l'aube.
اِسْتَقْبَلَ | accueillir | v | B1 | istaqbala | يَسْتَقْبِلُ · اِسْتِقْبَالٌ | اِسْتَقْبَلَ الْأَبُ الضُّيُوفَ عِنْدَ الْبَابِ. | Le père a accueilli les invités à la porte.
أَهْدَى | offrir (un cadeau) | v | B1 | ahdā | يُهْدِي · إِهْدَاءٌ | أَهْدَى الْجَارُ أَبِي كِتَابًا. | Le voisin a offert un livre à mon père.
عَرِيسٌ | marié | n | B1 | ʿarīs | عُرْسَانٌ | الْعَرِيسُ سَعِيدٌ. | Le marié est heureux.
وَلِيمَةٌ | banquet, repas de noces | n | B1 | walīma | وَلَائِمُ | أَقَامَ الْعَرِيسُ وَلِيمَةً كَبِيرَةً. | Le marié a organisé un grand banquet.
مَوْلُودٌ | nouveau-né | n | B1 | mawlūd | مَوَالِيدُ | فَرِحَ الْأَبُ بِالْمَوْلُودِ الْجَدِيدِ. | Le père s'est réjoui du nouveau-né.
تَهْنِئَةٌ | félicitations, vœux | n | B1 | tahniʾa | تَهَانِئُ | قَدَّمْتُ التَّهْنِئَةَ لِلْعَرِيسِ. | J'ai présenté mes félicitations au marié.
هَنَّأَ | féliciter | v | B1 | hannaʾa | يُهَنِّئُ · تَهْنِئَةٌ | هَنَّأَ الْجِيرَانُ الْأَبَ بِالْمَوْلُودِ. | Les voisins ont félicité le père pour le nouveau-né.
عَزَاءٌ | condoléances | n | B1 | ʿazāʾ | - | قَدَّمْنَا الْعَزَاءَ لِأَهْلِ الْمَيِّتِ. | Nous avons présenté nos condoléances à la famille du défunt.
وَفَاةٌ | décès | n | B1 | wafāh | - | سَمِعْنَا خَبَرَ وَفَاةِ جَارِنَا. | Nous avons appris le décès de notre voisin.
عَادَ | rendre visite à un malade | v | B1 | ʿāda | يَعُودُ · عِيَادَةٌ | عَادَ الْجَارُ الْمَرِيضَ. | Le voisin a rendu visite au malade.
ضِيَافَةٌ | hospitalité | n | B1 | ḍiyāfa | - | نُحِبُّ الضِّيَافَةَ فِي بَيْتِنَا. | Nous aimons recevoir des hôtes chez nous.
كَرَمٌ | générosité | n | B1 | karam | - | الْكَرَمُ صِفَةٌ حَسَنَةٌ. | La générosité est une belle qualité.
مَائِدَةٌ | table dressée | n | B1 | māʾida | مَوَائِدُ | وَضَعَتِ الْأُمُّ الطَّعَامَ عَلَى الْمَائِدَةِ. | La mère a posé la nourriture sur la table.
زِينَةٌ | décoration, parure | n | B1 | zīna | زِيَنٌ | عَلَّقْنَا الزِّينَةَ فِي الْبَيْتِ. | Nous avons accroché les décorations dans la maison.
رَحِمٌ | liens de parenté | n | B2 | raḥim | أَرْحَامٌ | يَصِلُ الْمُسْلِمُ رَحِمَهُ فِي الْعِيدِ. | Le musulman entretient ses liens de parenté pendant la fête.
عَقِيقَةٌ | sacrifice offert pour un nouveau-né | n | B2 | ʿaqīqa | - | تَذْبَحُ الْعَائِلَةُ عَقِيقَةً بَعْدَ وِلَادَةِ الطِّفْلِ. | La famille sacrifie une ʿaqîqa après la naissance de l'enfant.
`,
);
