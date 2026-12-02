/* Le Truchement : thème « La ville et les transports » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const VILLE = themeAr(
  "ville",
  "La ville et les transports",
  "Les lieux de la ville, les rues, les moyens de transport et les mots pour demander ou donner son chemin.",
  "Building2",
  `
مَدِينَةٌ | ville | n | A1 | madīna | مُدُنٌ | أَسْكُنُ فِي مَدِينَةٍ كَبِيرَةٍ. | J'habite dans une grande ville.
شَارِعٌ | rue | n | A1 | shāriʿ | شَوَارِعُ | الشَّارِعُ طَوِيلٌ جِدًّا. | La rue est très longue.
طَرِيقٌ | route, chemin | n | A1 | ṭarīq | طُرُقٌ | هٰذَا الطَّرِيقُ إِلَى الْمَدْرَسَةِ. | C'est le chemin de l'école.
مَكْتَبَةٌ | bibliothèque, librairie | n | A1 | maktaba | مَكْتَبَاتٌ | أَقْرَأُ كِتَابًا فِي الْمَكْتَبَةِ. | Je lis un livre à la bibliothèque.
مَسْجِدٌ | mosquée | n | A1 | masjid | مَسَاجِدُ | نُصَلِّي فِي الْمَسْجِدِ يَوْمَ الْجُمُعَةِ. | Nous prions à la mosquée le vendredi.
سُوقٌ | marché | n | A1 | sūq | أَسْوَاقٌ | نَشْتَرِي الْفَاكِهَةَ مِنَ السُّوقِ. | Nous achetons les fruits au marché.
سَيَّارَةٌ | voiture | n | A1 | sayyāra | سَيَّارَاتٌ | اِشْتَرَى أَبِي سَيَّارَةً جَدِيدَةً. | Mon père a acheté une voiture neuve.
قِطَارٌ | train | n | A1 | qiṭār | قِطَارَاتٌ | الْقِطَارُ سَرِيعٌ وَمُرِيحٌ. | Le train est rapide et confortable.
حَدِيقَةٌ | jardin, parc | n | A1 | ḥadīqa | حَدَائِقُ | نَلْعَبُ فِي الْحَدِيقَةِ مَسَاءً. | Nous jouons au parc le soir.
مُسْتَشْفًى | hôpital | n | A1 | mustashfā | مُسْتَشْفَيَاتٌ | الْمُسْتَشْفَى بَعِيدٌ عَنْ هُنَا. | L'hôpital est loin d'ici.
قَرْيَةٌ | village | n | A1 | qarya | قُرًى | جَدِّي يَسْكُنُ فِي قَرْيَةٍ صَغِيرَةٍ. | Mon grand-père habite dans un petit village.
مَطْعَمٌ | restaurant | n | A1 | maṭʿam | مَطَاعِمُ | نَأْكُلُ الْيَوْمَ فِي الْمَطْعَمِ. | Nous mangeons aujourd'hui au restaurant.
مَحَطَّةٌ | station, arrêt | n | A2 | maḥaṭṭa | مَحَطَّاتٌ | أَنْتَظِرُ الْحَافِلَةَ فِي الْمَحَطَّةِ. | J'attends le bus à l'arrêt.
حَافِلَةٌ | bus, autocar | n | A2 | ḥāfila | حَافِلَاتٌ | تَصِلُ الْحَافِلَةُ إِلَى الْمَحَطَّةِ بَعْدَ قَلِيلٍ. | Le bus arrive à la station dans un instant.
دَرَّاجَةٌ | vélo, bicyclette | n | A2 | darrāja | دَرَّاجَاتٌ | يَرْكَبُ الطِّفْلُ دَرَّاجَةً صَغِيرَةً. | L'enfant monte sur un petit vélo.
جِسْرٌ | pont | n | A2 | jisr | جُسُورٌ | نَعْبُرُ الْجِسْرَ مَشْيًا. | Nous traversons le pont à pied.
مَتْجَرٌ | magasin, boutique | n | A2 | matjar | مَتَاجِرُ | الْمَتْجَرُ مَفْتُوحٌ الْآنَ. | Le magasin est ouvert maintenant.
مَخْبَزٌ | boulangerie | n | A2 | makhbaz | مَخَابِزُ | نَشْتَرِي الْخُبْزَ مِنَ الْمَخْبَزِ. | Nous achetons le pain à la boulangerie.
صَيْدَلِيَّةٌ | pharmacie | n | A2 | ṣaydaliyya | صَيْدَلِيَّاتٌ | اِشْتَرَيْتُ الدَّوَاءَ مِنَ الصَّيْدَلِيَّةِ. | J'ai acheté le médicament à la pharmacie.
حَيٌّ | quartier | n | A2 | ḥayy | أَحْيَاءٌ | نَسْكُنُ فِي حَيٍّ هَادِئٍ. | Nous habitons dans un quartier calme.
عُنْوَانٌ | adresse | n | A2 | ʿunwān | عَنَاوِينُ | مَا عُنْوَانُكَ؟ | Quelle est ton adresse ?
خَرِيطَةٌ | carte, plan | n | A2 | kharīṭa | خَرَائِطُ | أَنْظُرُ إِلَى الْخَرِيطَةِ. | Je regarde la carte.
تَذْكِرَةٌ | billet, ticket | n | A2 | tadhkira | تَذَاكِرُ | أُرِيدُ تَذْكِرَةً إِلَى الْمَدِينَةِ. | Je veux un billet pour la ville.
بِنَايَةٌ | immeuble, bâtiment | n | A2 | bināya | بِنَايَاتٌ | نَسْكُنُ فِي بِنَايَةٍ عَالِيَةٍ. | Nous habitons dans un immeuble élevé.
سَائِقٌ | chauffeur, conducteur | n | A2 | sāʾiq | سَائِقُونَ | السَّائِقُ رَجُلٌ لَطِيفٌ. | Le chauffeur est un homme aimable.
مَصْرِفٌ | banque | n | B1 | maṣrif | مَصَارِفُ | الْمَصْرِفُ مُغْلَقٌ يَوْمَ الْأَحَدِ. | La banque est fermée le dimanche.
مَيْدَانٌ | place (publique) | n | B1 | maydān | مَيَادِينُ | يَجْتَمِعُ النَّاسُ فِي الْمَيْدَانِ. | Les gens se rassemblent sur la place.
إِشَارَةٌ | signal, feu de signalisation | n | B1 | ishāra | إِشَارَاتٌ | تَوَقَّفَتِ السَّيَّارَةُ عِنْدَ الْإِشَارَةِ الْحَمْرَاءِ. | La voiture s'est arrêtée au feu rouge.
رَصِيفٌ | trottoir, quai | n | B1 | raṣīf | أَرْصِفَةٌ | يَمْشِي الرَّجُلُ عَلَى الرَّصِيفِ. | L'homme marche sur le trottoir.
مَوْقِفٌ | arrêt, parking | n | B1 | mawqif | مَوَاقِفُ | أَيْنَ مَوْقِفُ الْحَافِلَةِ؟ | Où est l'arrêt du bus ?
زِحَامٌ | embouteillage, foule | n | B1 | ziḥām | - | فِي الْمَدِينَةِ زِحَامٌ كَثِيرٌ صَبَاحًا. | Il y a beaucoup d'embouteillages en ville le matin.
يَمِينٌ | droite | n | A1 | yamīn | - | اِذْهَبْ إِلَى الْيَمِينِ. | Va à droite.
يَسَارٌ | gauche | n | A1 | yasār | - | اِنْعَطَفَتِ السَّيَّارَةُ إِلَى الْيَسَارِ. | La voiture a tourné à gauche.
أَمَامَ | devant | prep | A2 | amāma | - | تَقِفُ السَّيَّارَةُ أَمَامَ الْبَيْتِ. | La voiture est arrêtée devant la maison.
خَلْفَ | derrière | prep | A2 | khalfa | - | الْحَدِيقَةُ خَلْفَ الْمَسْجِدِ. | Le jardin est derrière la mosquée.
بِجَانِبِ | à côté de | prep | A2 | bijānib | - | الْمَتْجَرُ بِجَانِبِ الْمَخْبَزِ. | Le magasin est à côté de la boulangerie.
قَرِيبٌ | proche | adj | A1 | qarīb | قَرِيبَةٌ · قَرِيبُونَ | بَيْتُنَا قَرِيبٌ مِنَ الْمَسْجِدِ. | Notre maison est proche de la mosquée.
بَعِيدٌ | loin, lointain | adj | A1 | baʿīd | بَعِيدَةٌ · بُعَدَاءُ | السُّوقُ بَعِيدٌ عَنْ بَيْتِنَا. | Le marché est loin de chez nous.
مُسْتَقِيمٌ | droit, direct | adj | B1 | mustaqīm | مُسْتَقِيمَةٌ · مُسْتَقِيمُونَ | سِرْ فِي الشَّارِعِ مُسْتَقِيمًا. | Marche tout droit dans la rue.
سَارَ | marcher, avancer | v | A2 | sāra | يَسِيرُ · سَيْرٌ | سَارَ الرَّجُلُ فِي الشَّارِعِ. | L'homme a marché dans la rue.
رَكِبَ | monter, prendre (un véhicule) | v | A2 | rakiba | يَرْكَبُ · رُكُوبٌ | رَكِبَتْ أُمِّي الْقِطَارَ. | Ma mère a pris le train.
نَزَلَ | descendre | v | A2 | nazala | يَنْزِلُ · نُزُولٌ | نَزَلْنَا مِنَ الْحَافِلَةِ فِي الْمَحَطَّةِ. | Nous sommes descendus du bus à la station.
وَصَلَ | arriver | v | A2 | waṣala | يَصِلُ · وُصُولٌ | وَصَلَ أَخِي إِلَى الْمَدِينَةِ أَمْسِ. | Mon frère est arrivé en ville hier.
وَقَفَ | s'arrêter, se tenir debout | v | A2 | waqafa | يَقِفُ · وُقُوفٌ | وَقَفَتِ الْحَافِلَةُ أَمَامَ الْمَحَطَّةِ. | Le bus s'est arrêté devant la station.
قَادَ | conduire | v | A2 | qāda | يَقُودُ · قِيَادَةٌ | قَادَ أَبِي السَّيَّارَةَ بِبُطْءٍ. | Mon père a conduit la voiture lentement.
عَبَرَ | traverser | v | B1 | ʿabara | يَعْبُرُ · عُبُورٌ | عَبَرَ الطِّفْلُ الشَّارِعَ مَعَ أَبِيهِ. | L'enfant a traversé la rue avec son père.
اِنْعَطَفَ | tourner | v | B1 | inʿaṭafa | يَنْعَطِفُ · اِنْعِطَافٌ | اِنْعَطَفَ السَّائِقُ عِنْدَ الْجِسْرِ. | Le chauffeur a tourné au niveau du pont.
`,
);
