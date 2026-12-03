/* Le Polyglotte, vocabulaire arabe : « La ville » (240 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_VILLE = themeArUnifie(
  "ville",
  "La ville",
  "Les lieux de la ville, les rues, les bâtiments, les services, les gens qu'on y croise et le chemin.",
  "Building2",
  `
ar:ville:tariq | طَرِيقٌ | route, chemin | n | A1 | ṭarīq | طُرُقٌ | هٰذَا الطَّرِيقُ إِلَى الْمَدْرَسَةِ. | C'est le chemin de l'école.
ar:ville:baid | بَعِيدٌ | loin, lointain ; éloigné | adj | A1 | baʿīd | بَعِيدَةٌ · بُعَدَاءُ | السُّوقُ بَعِيدٌ عَنْ بَيْتِنَا. | Le marché est loin de chez nous.
ar:ville:shari | شَارِعٌ | rue | n | A1 | shāriʿ | شَوَارِعُ | الشَّارِعُ طَوِيلٌ جِدًّا. | La rue est très longue.
ar:ville:sayyara | سَيَّارَةٌ | voiture | n | A1 | sayyāra | سَيَّارَاتٌ | اِشْتَرَى أَبِي سَيَّارَةً جَدِيدَةً. | Mon père a acheté une voiture neuve.
ar:frequence:markaz | مَرْكَزٌ | centre | n | A1 | markaz | مَرَاكِزُ | ذَهَبْتُ إِلَى مَرْكَزِ الْمَدِينَةِ. | Je suis allé au centre de la ville.
ar:ville:matam | مَطْعَمٌ | restaurant | n | A1 | maṭʿam | مَطَاعِمُ | نَأْكُلُ الْيَوْمَ فِي الْمَطْعَمِ. | Nous mangeons aujourd'hui au restaurant.
ar:ville:maktaba | مَكْتَبَةٌ | bibliothèque, librairie | n | A1 | maktaba | مَكْتَبَاتٌ | أَقْرَأُ كِتَابًا فِي الْمَكْتَبَةِ. | Je lis un livre à la bibliothèque.
ar:ville:qitar | قِطَارٌ | train | n | A1 | qiṭār | قِطَارَاتٌ | الْقِطَارُ سَرِيعٌ وَمُرِيحٌ. | Le train est rapide et confortable.
ar:ville:qarya | قَرْيَةٌ | village | n | A1 | qarya | قُرًى | جَدِّي يَسْكُنُ فِي قَرْيَةٍ صَغِيرَةٍ. | Mon grand-père habite dans un petit village.
ar:ville:yamin | يَمِينٌ | droite | n | A1 | yamīn | - | اِذْهَبْ إِلَى الْيَمِينِ. | Va à droite.
ar:ville:yasar | يَسَارٌ | gauche | n | A1 | yasār | - | اِنْعَطَفَتِ السَّيَّارَةُ إِلَى الْيَسَارِ. | La voiture a tourné à gauche.
ar:ville:masjid | مَسْجِدٌ | mosquée | n | A1 | masjid | مَسَاجِدُ | نُصَلِّي فِي الْمَسْجِدِ يَوْمَ الْجُمُعَةِ. | Nous prions à la mosquée le vendredi.
ar:ville:mawqif-al-hafila | مَوْقِفُ الْحَافِلَةِ | arrêt de bus | n | A1 | mawqif al-ḥāfila | مَوَاقِفُ الْحَافِلَاتِ | مَوْقِفُ الْحَافِلَةِ قَرِيبٌ مِنْ بَيْتِي. | L'arrêt de bus est près de chez moi.
ar:ville:maqha | مَقْهًى | café (lieu) | n | A1 | maqhā | مَقَاهٍ | نَجْلِسُ فِي الْمَقْهَى بَعْدَ الدَّرْسِ. | Nous nous asseyons au café après le cours.
ar:ville:inatafa-yaminan | اِنْعَطَفَ يَمِينًا | tourner à droite | expr | A1 | inʿaṭafa yamīnan | - | اِنْعَطَفَ السَّائِقُ يَمِينًا عِنْدَ الْإِشَارَةِ. | Le conducteur a tourné à droite au feu.
ar:ville:amama | أَمَامَ | devant | prep | A2 | amāma | - | تَقِفُ السَّيَّارَةُ أَمَامَ الْبَيْتِ. | La voiture est arrêtée devant la maison.
ar:ville:wasala | وَصَلَ | arriver | v | A2 | waṣala | يَصِلُ · وُصُولٌ | وَصَلَ أَخِي إِلَى الْمَدِينَةِ أَمْسِ. | Mon frère est arrivé en ville hier.
ar:ville:khalfa | خَلْفَ | derrière | prep | A2 | khalfa | - | الْحَدِيقَةُ خَلْفَ الْمَسْجِدِ. | Le jardin est derrière la mosquée.
ar:ville:waqafa | وَقَفَ | s'arrêter, se tenir debout | v | A2 | waqafa | يَقِفُ · وُقُوفٌ | وَقَفَتِ الْحَافِلَةُ أَمَامَ الْمَحَطَّةِ. | Le bus s'est arrêté devant la station.
ar:ville:nazala | نَزَلَ | descendre ; tomber (pluie) | v | A2 | nazala | يَنْزِلُ · نُزُولٌ | نَزَلْنَا مِنَ الْحَافِلَةِ فِي الْمَحَطَّةِ. | Nous sommes descendus du bus à la station.
ar:ville:sara | سَارَ | marcher, avancer | v | A2 | sāra | يَسِيرُ · سَيْرٌ | سَارَ الرَّجُلُ فِي الشَّارِعِ. | L'homme a marché dans la rue.
ar:ville:bijanib | بِجَانِبِ | à côté de | prep | A2 | bijānib | - | الْمَتْجَرُ بِجَانِبِ الْمَخْبَزِ. | Le magasin est à côté de la boulangerie.
ar:ville:rakiba | رَكِبَ | monter, prendre (un véhicule) | v | A2 | rakiba | يَرْكَبُ · رُكُوبٌ | رَكِبَتْ أُمِّي الْقِطَارَ. | Ma mère a pris le train.
ar:ville:mahatta | مَحَطَّةٌ | station, arrêt | n | A2 | maḥaṭṭa | مَحَطَّاتٌ | أَنْتَظِرُ الْحَافِلَةَ فِي الْمَحَطَّةِ. | J'attends le bus à l'arrêt.
ar:ville:hayy | حَيٌّ | quartier | n | A2 | ḥayy | أَحْيَاءٌ | نَسْكُنُ فِي حَيٍّ هَادِئٍ. | Nous habitons dans un quartier calme.
ar:frequence:mabna | مَبْنًى | bâtiment | n | A2 | mabnā | مَبَانٍ | هٰذَا مَبْنًى قَدِيمٌ. | C'est un vieux bâtiment.
ar:ville:qada | قَادَ | conduire | v | A2 | qāda | يَقُودُ · قِيَادَةٌ | قَادَ أَبِي السَّيَّارَةَ بِبُطْءٍ. | Mon père a conduit la voiture lentement.
ar:frequence:madkhal | مَدْخَلٌ | entrée | n | A2 | madkhal | مَدَاخِلُ | اِنْتَظَرْتُكَ عِنْدَ مَدْخَلِ الْمَدْرَسَةِ. | Je t'ai attendu à l'entrée de l'école.
ar:frequence:makhraj | مَخْرَجٌ | sortie | n | A2 | makhraj | مَخَارِجُ | أَيْنَ مَخْرَجُ الطَّوَارِئِ؟ | Où est la sortie de secours ?
ar:ville:tadhkira | تَذْكِرَةٌ | billet, ticket | n | A2 | tadhkira | تَذَاكِرُ | أُرِيدُ تَذْكِرَةً إِلَى الْمَدِينَةِ. | Je veux un billet pour la ville.
ar:ville:saiq | سَائِقٌ | chauffeur, conducteur | n | A2 | sāʾiq | سَائِقُونَ | السَّائِقُ رَجُلٌ لَطِيفٌ. | Le chauffeur est un homme aimable.
ar:ville:jisr | جِسْرٌ | pont | n | A2 | jisr | جُسُورٌ | نَعْبُرُ الْجِسْرَ مَشْيًا. | Nous traversons le pont à pied.
ar:ville:kharita | خَرِيطَةٌ | carte, plan | n | A2 | kharīṭa | خَرَائِطُ | أَنْظُرُ إِلَى الْخَرِيطَةِ. | Je regarde la carte.
ar:ville:hafila | حَافِلَةٌ | bus, autocar | n | A2 | ḥāfila | حَافِلَاتٌ | تَصِلُ الْحَافِلَةُ إِلَى الْمَحَطَّةِ بَعْدَ قَلِيلٍ. | Le bus arrive à la station dans un instant.
ar:ville:darraja | دَرَّاجَةٌ | vélo, bicyclette | n | A2 | darrāja | دَرَّاجَاتٌ | يَرْكَبُ الطِّفْلُ دَرَّاجَةً صَغِيرَةً. | L'enfant monte sur un petit vélo.
ar:ville:makhbaz | مَخْبَزٌ | boulangerie | n | A2 | makhbaz | مَخَابِزُ | نَشْتَرِي الْخُبْزَ مِنَ الْمَخْبَزِ. | Nous achetons le pain à la boulangerie.
ar:ville:binaya | بِنَايَةٌ | immeuble, bâtiment | n | A2 | bināya | بِنَايَاتٌ | نَسْكُنُ فِي بِنَايَةٍ عَالِيَةٍ. | Nous habitons dans un immeuble haut.
ar:ville:bitaqa-al-huwiyya | بِطَاقَةُ الْهُوِيَّةِ | pièce d'identité | n | A2 | biṭāqa al-huwiyya | - | أَحْضَرَ الرَّجُلُ بِطَاقَةَ الْهُوِيَّةِ إِلَى الْمَكْتَبِ. | L'homme a apporté sa pièce d'identité au bureau.
ar:ville:ramz-baridi | رَمْزٌ بَرِيدِيٌّ | code postal | n | A2 | ramz barīdī | - | اُكْتُبْ رَمْزَكَ الْبَرِيدِيَّ فِي آخِرِ الْعُنْوَانِ. | Écris ton code postal à la fin de l'adresse.
ar:ville:maktab-al-barid | مَكْتَبُ الْبَرِيدِ | bureau de poste | n | A2 | maktab al-barīd | مَكَاتِبُ الْبَرِيدِ | أَذْهَبُ إِلَى مَكْتَبِ الْبَرِيدِ لِإِرْسَالِ الرِّسَالَةِ. | Je vais au bureau de poste pour envoyer la lettre.
ar:ville:markaz-ash-shurta | مَرْكَزُ الشُّرْطَةِ | commissariat | n | A2 | markaz ash-shurṭa | مَرَاكِزُ الشُّرْطَةِ | ذَهَبَ الرَّجُلُ إِلَى مَرْكَزِ الشُّرْطَةِ. | L'homme est allé au commissariat.
ar:ville:isharat-al-murur | إِشَارَةُ الْمُرُورِ | feu de circulation | n | A2 | ishārat al-murūr | إِشَارَاتُ الْمُرُورِ | تَوَقَّفَتِ السَّيَّارَةُ عِنْدَ إِشَارَةِ الْمُرُورِ. | La voiture s'est arrêtée au feu de circulation.
ar:ville:sakhib | صَاخِبٌ | bruyant | adj | A2 | ṣākhib | صَاخِبَةٌ · صَاخِبُونَ | الشَّارِعُ صَاخِبٌ فِي اللَّيْلِ. | La rue est bruyante la nuit.
ar:ville:wasat-al-madina | وَسَطُ الْمَدِينَةِ | centre-ville | n | A2 | wasaṭ al-madīna | - | الْمَتَاجِرُ الْكَبِيرَةُ فِي وَسَطِ الْمَدِينَةِ. | Les grands magasins sont au centre-ville.
ar:ville:markaz-al-itfa | مَرْكَزُ الْإِطْفَاءِ | caserne de pompiers | n | A2 | markaz al-iṭfāʾ | مَرَاكِزُ الْإِطْفَاءِ | يَقَعُ مَرْكَزُ الْإِطْفَاءِ بِجَانِبِ الْمُسْتَشْفَى. | La caserne de pompiers est à côté de l'hôpital.
ar:ville:mahattat-al-hafilat | مَحَطَّةُ الْحَافِلَاتِ | gare routière | n | A2 | maḥaṭṭat al-ḥāfilāt | - | تَصِلُ الْحَافِلَةُ إِلَى مَحَطَّةِ الْحَافِلَاتِ فِي الصَّبَاحِ. | Le car arrive à la gare routière le matin.
ar:ville:sahat-as-suq | سَاحَةُ السُّوقِ | place du marché | n | A2 | sāḥat as-sūq | - | يَجْتَمِعُ النَّاسُ فِي سَاحَةِ السُّوقِ. | Les gens se réunissent sur la place du marché.
ar:ville:al-madina-al-qadima | الْمَدِينَةُ الْقَدِيمَةُ | vieille ville | n | A2 | al-madīna al-qadīma | - | نَمْشِي فِي أَزِقَّةِ الْمَدِينَةِ الْقَدِيمَةِ. | Nous marchons dans les ruelles de la vieille ville.
ar:ville:shari-muzdahim | شَارِعٌ مُزْدَحِمٌ | rue animée, rue encombrée | n | A2 | shāriʿ muzdaḥim | شَوَارِعُ مُزْدَحِمَةٌ | الشَّارِعُ الْمُزْدَحِمُ قَرِيبٌ مِنَ السُّوقِ. | La rue animée est près du marché.
ar:ville:fi-akhir-ash-shari | فِي آخِرِ الشَّارِعِ | au bout de la rue | expr | A2 | fī ākhir ash-shāriʿ | - | الْمَدْرَسَةُ فِي آخِرِ الشَّارِعِ. | L'école est au bout de la rue.
ar:ville:inda-az-zawiya | عِنْدَ الزَّاوِيَةِ | au coin | expr | A2 | ʿinda az-zāwiya | - | تَجِدُ الصَّيْدَلِيَّةَ عِنْدَ الزَّاوِيَةِ. | Tu trouveras la pharmacie au coin.
ar:ville:mahattat-at-taram | مَحَطَّةُ التَّرَامِ | arrêt de tram | n | A2 | maḥaṭṭat at-tarām | - | أَنْتَظِرُ صَدِيقِي عِنْدَ مَحَطَّةِ التَّرَامِ. | J'attends mon ami à l'arrêt de tram.
ar:ville:imara-sakaniyya | عِمَارَةٌ سَكَنِيَّةٌ | immeuble d'habitation | n | A2 | ʿimāra sakaniyya | عِمَارَاتٌ سَكَنِيَّةٌ | نَسْكُنُ فِي عِمَارَةٍ سَكَنِيَّةٍ كَبِيرَةٍ. | Nous habitons dans un grand immeuble d'habitation.
ar:ville:nafaq | نَفَقٌ | tunnel | n | A2 | nafaq | أَنْفَاقٌ | دَخَلَتِ السَّيَّارَةُ النَّفَقَ الطَّوِيلَ. | La voiture est entrée dans le long tunnel.
ar:ville:mirhad-amm | مِرْحَاضٌ عَامٌّ | toilettes publiques | n | A2 | mirḥāḍ ʿāmm | مَرَاحِيضُ عَامَّةٌ | أَيْنَ الْمِرْحَاضُ الْعَامُّ؟ | Où sont les toilettes publiques ?
ar:ville:lafita | لَافِتَةٌ | panneau, enseigne | n | A2 | lāfita | لَافِتَاتٌ | قَرَأْتُ اللَّافِتَةَ عَلَى الطَّرِيقِ. | J'ai lu le panneau sur la route.
ar:ville:zawiyat-ash-shari | زَاوِيَةُ الشَّارِعِ | coin de rue | n | A2 | zāwiyat ash-shāriʿ | - | وَقَفَ الْبَائِعُ عِنْدَ زَاوِيَةِ الشَّارِعِ. | Le vendeur s'est tenu au coin de la rue.
ar:ville:sullam-kahrabai | سُلَّمٌ كَهْرَبَائِيٌّ | escalator | n | A2 | sullam kahrabāʾī | سَلَالِمُ كَهْرَبَائِيَّةٌ | صَعِدْنَا إِلَى الطَّابِقِ الثَّانِي بِالسُّلَّمِ الْكَهْرَبَائِيِّ. | Nous sommes montés au deuxième étage par l'escalator.
ar:ville:hatif-umumi | هَاتِفٌ عُمُومِيٌّ | téléphone public | n | A2 | hātif ʿumūmī | هَوَاتِفُ عُمُومِيَّةٌ | نَادِرًا مَا نَرَى هَاتِفًا عُمُومِيًّا الْيَوْمَ. | On voit rarement un téléphone public aujourd'hui.
ar:ville:bab-ali | بَابٌ آلِيٌّ | porte automatique | n | A2 | bāb ālī | أَبْوَابٌ آلِيَّةٌ | يَنْفَتِحُ الْبَابُ الْآلِيُّ وَحْدَهُ. | La porte automatique s'ouvre toute seule.
ar:ville:kayfa-asilu-ila | كَيْفَ أَصِلُ إِلَى | comment aller à | expr | A2 | kayfa aṣilu ilā | - | كَيْفَ أَصِلُ إِلَى مَحَطَّةِ الْقِطَارِ؟ | Comment aller à la gare ?
ar:ville:nafura | نَافُورَةٌ | fontaine | n | A2 | nāfūra | نَوَافِيرُ | تَقَعُ نَافُورَةٌ كَبِيرَةٌ فِي وَسَطِ السَّاحَةِ. | Une grande fontaine se trouve au milieu de la place.
ar:ville:muntazah | مُنْتَزَهٌ | parc public, lieu de promenade | n | A2 | muntazah | مُنْتَزَهَاتٌ | يَلْعَبُ الْأَطْفَالُ فِي الْمُنْتَزَهِ. | Les enfants jouent dans le parc.
ar:ville:mazallat-al-hafila | مَظَلَّةُ الْحَافِلَةِ | abribus | n | A2 | maẓallat al-ḥāfila | - | اِنْتَظَرْنَا تَحْتَ مَظَلَّةِ الْحَافِلَةِ. | Nous avons attendu sous l'abribus.
ar:ville:ittijah-wahid | اِتِّجَاهٌ وَاحِدٌ | sens unique | n | A2 | ittijāh wāḥid | - | هٰذَا الشَّارِعُ فِي اِتِّجَاهٍ وَاحِدٍ. | Cette rue est à sens unique.
ar:ville:maktaba-amma | مَكْتَبَةٌ عَامَّةٌ | bibliothèque publique | n | A2 | maktaba ʿāmma | مَكْتَبَاتٌ عَامَّةٌ | نَقْرَأُ الْكُتُبَ فِي الْمَكْتَبَةِ الْعَامَّةِ. | Nous lisons des livres à la bibliothèque publique.
ar:ville:hadiqat-al-hayawanat | حَدِيقَةُ الْحَيَوَانَاتِ | zoo | n | A2 | ḥadīqat al-ḥayawānāt | - | زُرْنَا حَدِيقَةَ الْحَيَوَانَاتِ يَوْمَ الْأَحَدِ. | Nous avons visité le zoo dimanche.
ar:ville:alamat-al-murur | عَلَامَةُ الْمُرُورِ | panneau de signalisation | n | A2 | ʿalāmat al-murūr | عَلَامَاتُ الْمُرُورِ | تَعَلَّمَ الْأَطْفَالُ عَلَامَاتِ الْمُرُورِ فِي الْمَدْرَسَةِ. | Les enfants ont appris les panneaux de signalisation à l'école.
ar:ville:makan-wuquf | مَكَانُ وُقُوفٍ | place de parking | n | A2 | makān wuqūf | أَمَاكِنُ وُقُوفٍ | وَجَدْتُ مَكَانَ وُقُوفٍ قُرْبَ الْمَسْجِدِ. | J'ai trouvé une place de parking près de la mosquée.
ar:ville:matjar-al-hayawanat-al-alifa | مَتْجَرُ الْحَيَوَانَاتِ الْأَلِيفَةِ | animalerie | n | A2 | matjar al-ḥayawānāt al-alīfa | - | اِشْتَرَى الْوَلَدُ سَمَكَةً مِنْ مَتْجَرِ الْحَيَوَانَاتِ الْأَلِيفَةِ. | Le garçon a acheté un poisson à l'animalerie.
ar:ville:marra-amama | مَرَّ أَمَامَ | passer devant | expr | A2 | marra amāma | - | مَرَّتِ الْحَافِلَةُ أَمَامَ الْمَدْرَسَةِ. | Le bus est passé devant l'école.
ar:ville:kabina-al-hatif | كَابِينَةُ الْهَاتِفِ | cabine téléphonique | n | A2 | kābīna al-hātif | كَابِينَاتُ الْهَاتِفِ | دَخَلَ الرَّجُلُ كَابِينَةَ الْهَاتِفِ لِيَتَّصِلَ بِأَهْلِهِ. | L'homme est entré dans la cabine téléphonique pour appeler sa famille.
ar:ville:inda-zawiya-ash-shari | عِنْدَ زَاوِيَةِ الشَّارِعِ | au coin de la rue | expr | A2 | ʿinda zāwiya ash-shāriʿ | - | الْمَخْبَزُ عِنْدَ زَاوِيَةِ الشَّارِعِ. | La boulangerie est au coin de la rue.
ar:ville:mawqif | مَوْقِفٌ | arrêt, parking | n | B1 | mawqif | مَوَاقِفُ | أَيْنَ مَوْقِفُ الْحَافِلَةِ؟ | Où est l'arrêt du bus ?
ar:ville:ishara | إِشَارَةٌ | signal, feu de signalisation | n | B1 | ishāra | إِشَارَاتٌ | تَوَقَّفَتِ السَّيَّارَةُ عِنْدَ الْإِشَارَةِ الْحَمْرَاءِ. | La voiture s'est arrêtée au feu rouge.
ar:ville:abara | عَبَرَ | traverser | v | B1 | ʿabara | يَعْبُرُ · عُبُورٌ | عَبَرَ الطِّفْلُ الشَّارِعَ مَعَ أَبِيهِ. | L'enfant a traversé la rue avec son père.
ar:frequence:burj | بُرْجٌ | tour | n | B1 | burj | أَبْرَاجٌ | صَعِدْنَا إِلَى أَعْلَى الْبُرْجِ. | Nous sommes montés en haut de la tour.
ar:ville:masrif | مَصْرِفٌ | banque | n | B1 | maṣrif | مَصَارِفُ | الْمَصْرِفُ مُغْلَقٌ يَوْمَ الْأَحَدِ. | La banque est fermée le dimanche.
ar:ville:maydan | مَيْدَانٌ | place (publique) ; grande place | n | B1 | maydān | مَيَادِينُ | يَجْتَمِعُ النَّاسُ فِي الْمَيْدَانِ. | Les gens se rassemblent sur la place.
ar:frequence:muqim | مُقِيمٌ | résident | n | B1 | muqīm | مُقِيمُونَ | الْمُقِيمُ فِي هٰذِهِ الْمَدِينَةِ يَدْفَعُ ضَرِيبَةً. | Le résident de cette ville paie un impôt.
ar:ville:rasif | رَصِيفٌ | trottoir, quai | n | B1 | raṣīf | أَرْصِفَةٌ | يَمْشِي الرَّجُلُ عَلَى الرَّصِيفِ. | L'homme marche sur le trottoir.
ar:ville:ziham | زِحَامٌ | embouteillage, foule | n | B1 | ziḥām | - | فِي الْمَدِينَةِ زِحَامٌ كَثِيرٌ صَبَاحًا. | Il y a beaucoup d'embouteillages en ville le matin.
ar:frequence:marafiq | مَرَافِقُ | équipements, infrastructures | n | B1 | marāfiq | - | تَفْتَقِرُ الْقَرْيَةُ إِلَى الْمَرَافِقِ الْعَامَّةِ. | Le village manque d'équipements publics.
ar:ville:inatafa | اِنْعَطَفَ | tourner | v | B1 | inʿaṭafa | يَنْعَطِفُ · اِنْعِطَافٌ | اِنْعَطَفَ السَّائِقُ عِنْدَ الْجِسْرِ. | Le chauffeur a tourné au niveau du pont.
ar:ville:muftaraq-turuq | مُفْتَرَقُ طُرُقٍ | carrefour | n | B1 | muftaraq ṭuruq | مُفْتَرَقَاتُ طُرُقٍ | عِنْدَ مُفْتَرَقِ الطُّرُقِ اِنْعَطِفْ يَمِينًا. | Au carrefour, tourne à droite.
ar:ville:dahiya | ضَاحِيَةٌ | banlieue | n | B1 | ḍāḥiya | ضَوَاحٍ | نَسْكُنُ فِي ضَاحِيَةٍ هَادِئَةٍ. | Nous habitons dans une banlieue tranquille.
ar:ville:marr | مَارٌّ | passant, piéton | n | B1 | mārr | مَارَّةٌ | عَبَرَ الْمَارُّ الشَّارِعَ بِحَذَرٍ. | Le passant a traversé la rue avec prudence.
ar:ville:dawwar | دَوَّارٌ | rond-point | n | B1 | dawwār | دَوَّارَاتٌ | بَعْدَ الدَّوَّارِ اِنْعَطِفْ يَسَارًا. | Après le rond-point, tourne à gauche.
ar:ville:saat-adh-dhurwa | سَاعَةُ الذُّرْوَةِ | heure de pointe | n | B1 | sāʿat adh-dhurwa | - | نَتَجَنَّبُ الْمُرُورَ فِي سَاعَةِ الذُّرْوَةِ. | Nous évitons de circuler aux heures de pointe.
ar:ville:bitaqat-al-maktaba | بِطَاقَةُ الْمَكْتَبَةِ | carte de bibliothèque | n | B1 | biṭāqat al-maktaba | - | أُحْضِرُ بِطَاقَةَ الْمَكْتَبَةِ كُلَّ أُسْبُوعٍ. | J'apporte ma carte de bibliothèque chaque semaine.
ar:ville:natihat-sahab | نَاطِحَةُ سَحَابٍ | gratte-ciel | n | B1 | nāṭiḥat saḥāb | نَاطِحَاتُ سَحَابٍ | نَرَى نَاطِحَاتِ السَّحَابِ مِنْ بَعِيدٍ. | Nous voyons les gratte-ciel de loin.
ar:ville:amud-inara | عَمُودُ إِنَارَةٍ | réverbère, lampadaire | n | B1 | ʿamūd ināra | أَعْمِدَةُ إِنَارَةٍ | يُضِيءُ عَمُودُ الْإِنَارَةِ الشَّارِعَ لَيْلًا. | Le réverbère éclaire la rue la nuit.
ar:ville:mamarr-al-mushat | مَمَرُّ الْمُشَاةِ | passage piéton | n | B1 | mamarr al-mushāt | - | عَبَرْنَا الشَّارِعَ مِنْ مَمَرِّ الْمُشَاةِ. | Nous avons traversé la rue par le passage piéton.
ar:ville:shari-bi-ittijah-wahid | شَارِعٌ بِاتِّجَاهٍ وَاحِدٍ | rue à sens unique | n | B1 | shāriʿ bi-ittijāh wāḥid | - | هٰذَا الشَّارِعُ بِاتِّجَاهٍ وَاحِدٍ. | Cette rue est à sens unique.
ar:ville:ash-shari-ar-raisi | الشَّارِعُ الرَّئِيسِيُّ | rue principale | n | B1 | ash-shāriʿ ar-raʾīsī | - | الْمَتَاجِرُ كُلُّهَا فِي الشَّارِعِ الرَّئِيسِيِّ. | Tous les magasins sont dans la rue principale.
ar:ville:al-madina-al-atiqa | الْمَدِينَةُ الْعَتِيقَةُ | médina | n | B1 | al-madīna al-ʿatīqa | - | تَشْتَهِرُ الْمَدِينَةُ الْعَتِيقَةُ بِأَسْوَاقِهَا. | La médina est connue pour ses marchés.
ar:ville:mawqif-sayyarat-al-ujra | مَوْقِفُ سَيَّارَاتِ الْأُجْرَةِ | station de taxis | n | B1 | mawqif sayyārāt al-ujra | - | وَجَدْتُ تَاكْسِيًا فِي مَوْقِفِ سَيَّارَاتِ الْأُجْرَةِ. | J'ai trouvé un taxi à la station de taxis.
ar:ville:lawhat-irshad | لَوْحَةُ إِرْشَادٍ | panneau indicateur | n | B1 | lawḥat irshād | لَوْحَاتُ إِرْشَادٍ | تُرْشِدُنَا لَوْحَةُ إِرْشَادٍ إِلَى الْمَطَارِ. | Un panneau indicateur nous guide vers l'aéroport.
ar:ville:kitabat-ala-al-judran | كِتَابَاتٌ عَلَى الْجُدْرَانِ | graffitis | n | B1 | kitābāt ʿalā al-judrān | - | رَسَمَ الشَّبَابُ كِتَابَاتٍ عَلَى الْجُدْرَانِ فِي حَيِّنَا. | Les jeunes ont dessiné des graffitis sur les murs de notre quartier.
ar:ville:madina-athariyya | مَدِينَةٌ أَثَرِيَّةٌ | cité antique | n | B1 | madīna athariyya | مُدُنٌ أَثَرِيَّةٌ | زُرْنَا مَدِينَةً أَثَرِيَّةً قُرْبَ الْبَحْرِ. | Nous avons visité une cité antique près de la mer.
ar:ville:al-markaz-at-tarikhi | الْمَرْكَزُ التَّارِيخِيُّ | centre historique | n | B1 | al-markaz at-tārīkhī | - | تَقَعُ الْمَتَاحِفُ فِي الْمَرْكَزِ التَّارِيخِيِّ. | Les musées sont dans le centre historique.
ar:ville:masar-al-hafilat | مَسَارُ الْحَافِلَاتِ | voie de bus | n | B1 | masār al-ḥāfilāt | - | لَا تَقِفْ فِي مَسَارِ الْحَافِلَاتِ. | Ne t'arrête pas sur la voie de bus.
ar:ville:addad-al-mawqif | عَدَّادُ الْمَوْقِفِ | parcmètre | n | B1 | ʿaddād al-mawqif | عَدَّادَاتُ الْمَوَاقِفِ | أَدْخَلْتُ النُّقُودَ فِي عَدَّادِ الْمَوْقِفِ. | J'ai mis des pièces dans le parcmètre.
ar:ville:mukhalafat-al-wuquf | مُخَالَفَةُ الْوُقُوفِ | contravention (stationnement) | n | B1 | mukhālafat al-wuqūf | - | أَخَذْتُ مُخَالَفَةَ وُقُوفٍ أَمَامَ الْبَنْكِ. | J'ai eu une contravention devant la banque.
ar:ville:dar-al-baladiyya | دَارُ الْبَلَدِيَّةِ | hôtel de ville | n | B1 | dār al-baladiyya | - | تَقَعُ دَارُ الْبَلَدِيَّةِ فِي سَاحَةِ الْمَدِينَةِ. | L'hôtel de ville est sur la place de la ville.
ar:ville:katidraiyya | كَاتِدْرَائِيَّةٌ | cathédrale | n | B1 | kātidrāʾiyya | كَاتِدْرَائِيَّاتٌ | بُنِيَتِ الْكَاتِدْرَائِيَّةُ قَبْلَ قُرُونٍ. | La cathédrale a été construite il y a des siècles.
ar:ville:warshat-bina | وَرْشَةُ بِنَاءٍ | chantier | n | B1 | warshat bināʾ | وَرَشُ بِنَاءٍ | يَعْمَلُ أَخِي فِي وَرْشَةِ بِنَاءٍ. | Mon frère travaille sur un chantier.
ar:ville:rafia | رَافِعَةٌ | grue | n | B1 | rāfiʿa | رَافِعَاتٌ | تَرْفَعُ الرَّافِعَةُ الْحَدِيدَ الثَّقِيلَ. | La grue soulève le fer lourd.
ar:ville:diffat-an-nahr | ضِفَّةُ النَّهْرِ | berge, bord de rivière | n | B1 | ḍiffat an-nahr | ضِفَافُ الْأَنْهَارِ | نَجْلِسُ عَلَى ضِفَّةِ النَّهْرِ. | Nous nous asseyons au bord de la rivière.
ar:ville:kannas | كَنَّاسٌ | balayeur, agent de propreté | n | B1 | kannās | كَنَّاسُونَ | يُنَظِّفُ الْكَنَّاسُ الشَّارِعَ فِي الصَّبَاحِ. | Le balayeur nettoie la rue le matin.
ar:ville:misaha-khadra | مِسَاحَةٌ خَضْرَاءُ | espace vert | n | B1 | misāḥa khaḍrāʾ | مِسَاحَاتٌ خَضْرَاءُ | تَحْتَاجُ الْمَدِينَةُ إِلَى مِسَاحَاتٍ خَضْرَاءَ أَكْثَرَ. | La ville a besoin de plus d'espaces verts.
ar:ville:shari-fari | شَارِعٌ فَرْعِيٌّ | rue transversale, rue secondaire | n | B1 | shāriʿ farʿī | شَوَارِعُ فَرْعِيَّةٌ | مَرَرْنَا بِشَارِعٍ فَرْعِيٍّ هَادِئٍ. | Nous sommes passés par une rue secondaire tranquille.
ar:ville:madina-shaqiqa | مَدِينَةٌ شَقِيقَةٌ | ville jumelée | n | B1 | madīna shaqīqa | مُدُنٌ شَقِيقَةٌ | مَدِينَتُنَا مَدِينَةٌ شَقِيقَةٌ لِمَدِينَةٍ فِي الْمَغْرِبِ. | Notre ville est jumelée avec une ville du Maroc.
ar:ville:mantiqa-lil-mushat | مَنْطِقَةٌ لِلْمُشَاةِ | zone piétonne | n | B1 | manṭiqa lil-mushāt | مَنَاطِقُ لِلْمُشَاةِ | هٰذِهِ مَنْطِقَةٌ لِلْمُشَاةِ فَقَطْ. | C'est une zone réservée aux piétons.
ar:ville:kutla-sakaniyya | كُتْلَةٌ سَكَنِيَّةٌ | pâté de maisons | n | B1 | kutla sakaniyya | كُتَلٌ سَكَنِيَّةٌ | نَمْشِي حَوْلَ الْكُتْلَةِ السَّكَنِيَّةِ كُلَّ مَسَاءٍ. | Nous faisons le tour du pâté de maisons chaque soir.
ar:ville:kurnish | كُورْنِيشٌ | corniche, promenade en bord de mer | n | B1 | kūrnīsh | - | نَمْشِي عَلَى الْكُورْنِيشِ عِنْدَ الْغُرُوبِ. | Nous marchons sur la corniche au coucher du soleil.
ar:ville:munataf | مُنْعَطَفٌ | virage, tournant | n | B1 | munʿaṭaf | مُنْعَطَفَاتٌ | خَفِّفِ السُّرْعَةَ عِنْدَ الْمُنْعَطَفِ. | Ralentis au virage.
ar:ville:sur | سُورٌ | rempart, mur d'enceinte | n | B1 | sūr | أَسْوَارٌ | يُحِيطُ السُّورُ الْقَدِيمُ بِالْمَدِينَةِ. | L'ancien rempart entoure la ville.
ar:ville:qubba | قُبَّةٌ | dôme, coupole | n | B1 | qubba | قِبَابٌ | تَعْلُو الْمَسْجِدَ قُبَّةٌ كَبِيرَةٌ. | Une grande coupole surmonte la mosquée.
ar:ville:sakani | سَكَنِيٌّ | résidentiel, d'habitation | adj | B1 | sakanī | سَكَنِيَّةٌ · سَكَنِيُّونَ | نَسْكُنُ فِي حَيٍّ سَكَنِيٍّ هَادِئٍ. | Nous habitons dans un quartier résidentiel calme.
ar:ville:shahinat-al-qumama | شَاحِنَةُ الْقُمَامَةِ | camion-poubelle | n | B1 | shāḥinat al-qumāma | - | تَأْتِي شَاحِنَةُ الْقُمَامَةِ كُلَّ صَبَاحٍ. | Le camion-poubelle passe chaque matin.
ar:ville:qayd-al-insha | قَيْدُ الْإِنْشَاءِ | en construction | expr | B1 | qayd al-inshāʾ | - | الْمَدْرَسَةُ الْجَدِيدَةُ قَيْدُ الْإِنْشَاءِ. | La nouvelle école est en construction.
ar:ville:salun-tajmil | صَالُونُ تَجْمِيلٍ | salon de beauté | n | B1 | ṣālūn tajmīl | صَالُونَاتُ تَجْمِيلٍ | تَعْمَلُ أُخْتِي فِي صَالُونِ تَجْمِيلٍ. | Ma sœur travaille dans un salon de beauté.
ar:ville:abir-sabil | عَابِرُ سَبِيلٍ | passant | n | B1 | ʿābir sabīl | عَابِرُو سَبِيلٍ | سَأَلْتُ عَابِرَ سَبِيلٍ عَنِ الطَّرِيقِ. | J'ai demandé mon chemin à un passant.
ar:ville:jadda | جَادَّةٌ | avenue, grande artère | n | B1 | jādda | جَادَّاتٌ | تَمْتَدُّ الْجَادَّةُ بَيْنَ صَفَّيْنِ مِنَ الْأَشْجَارِ. | L'avenue s'étend entre deux rangées d'arbres.
ar:ville:nusub-tidhkari | نُصُبٌ تِذْكَارِيٌّ | monument commémoratif | n | B1 | nuṣub tidhkārī | أَنْصَابٌ تِذْكَارِيَّةٌ | زُرْنَا النُّصُبَ التِّذْكَارِيَّ فِي السَّاحَةِ. | Nous avons visité le monument commémoratif sur la place.
ar:ville:qarawi | قَرَوِيٌّ | villageois, campagnard | n | B1 | qarawī | قَرَوِيُّونَ | يَبِيعُ الْقَرَوِيُّونَ خُضَرَهُمْ فِي السُّوقِ. | Les villageois vendent leurs légumes au marché.
ar:ville:makan-amm | مَكَانٌ عَامٌّ | lieu public | n | B1 | makān ʿāmm | أَمَاكِنُ عَامَّةٌ | السُّوقُ مَكَانٌ عَامٌّ يَدْخُلُهُ كُلُّ النَّاسِ. | Le marché est un lieu public où tout le monde entre.
ar:ville:maghsalat-sayyarat | مَغْسَلَةُ سَيَّارَاتٍ | station de lavage | n | B1 | maghsalat sayyārāt | - | غَسَلْنَا السَّيَّارَةَ فِي مَغْسَلَةِ سَيَّارَاتٍ. | Nous avons lavé la voiture dans une station de lavage.
ar:ville:mawa | مَأْوًى | abri, refuge | n | B1 | maʾwā | - | وَجَدَ الْمُسَافِرُ مَأْوًى لِلَّيْلَةِ. | Le voyageur a trouvé un abri pour la nuit.
ar:ville:mamsha | مَمْشًى | allée piétonne, promenade aménagée | n | B1 | mamshā | مَمَاشٍ | يَمْتَدُّ مَمْشًى جَمِيلٌ عَلَى طُولِ الْبَحْرِ. | Une belle promenade longe la mer.
ar:ville:bawwaba-dawwara | بَوَّابَةٌ دَوَّارَةٌ | tourniquet | n | B1 | bawwāba dawwāra | بَوَّابَاتٌ دَوَّارَةٌ | مَرَرْنَا مِنَ الْبَوَّابَةِ الدَّوَّارَةِ إِلَى الْمَلْعَبِ. | Nous sommes passés par le tourniquet pour entrer au stade.
ar:ville:mabna-makatib | مَبْنَى مَكَاتِبَ | immeuble de bureaux | n | B1 | mabnā makātib | مَبَانِي مَكَاتِبَ | يَعْمَلُ أَبِي فِي مَبْنَى مَكَاتِبَ كَبِيرٍ. | Mon père travaille dans un grand immeuble de bureaux.
ar:ville:inarat-ash-shawari | إِنَارَةُ الشَّوَارِعِ | éclairage public | n | B1 | inārat ash-shawāriʿ | - | تَعَطَّلَتْ إِنَارَةُ الشَّوَارِعِ فِي الْحَيِّ. | L'éclairage public est tombé en panne dans le quartier.
ar:ville:burj-as-saa | بُرْجُ السَّاعَةِ | tour de l'horloge | n | B1 | burj as-sāʿa | - | نَلْتَقِي تَحْتَ بُرْجِ السَّاعَةِ. | Nous nous retrouvons sous la tour de l'horloge.
ar:ville:wafid-jadid | وَافِدٌ جَدِيدٌ | nouveau venu | n | B1 | wāfid jadīd | - | رَحَّبَ الْجِيرَانُ بِالْوَافِدِ الْجَدِيدِ. | Les voisins ont souhaité la bienvenue au nouveau venu.
ar:ville:ibn-al-hayy | اِبْنُ الْحَيِّ | habitant du coin, enfant du quartier | n | B1 | ibn al-ḥayy | أَبْنَاءُ الْحَيِّ | هُوَ اِبْنُ الْحَيِّ وَيَعْرِفُ كُلَّ الْأَزِقَّةِ. | C'est un enfant du quartier et il connaît toutes les ruelles.
ar:ville:maghsala-dhatiyyat-al-khidma | مَغْسَلَةٌ ذَاتِيَّةُ الْخِدْمَةِ | laverie automatique | n | B1 | maghsala dhātiyyat al-khidma | - | غَسَلْتُ مَلَابِسِي فِي مَغْسَلَةٍ ذَاتِيَّةِ الْخِدْمَةِ. | J'ai lavé mes vêtements dans une laverie automatique.
ar:ville:markaz-tajmil | مَرْكَزُ تَجْمِيلٍ | institut de beauté | n | B1 | markaz tajmīl | - | ذَهَبَتِ الْعَرُوسُ إِلَى مَرْكَزِ تَجْمِيلٍ قَبْلَ الْحَفْلِ. | La mariée est allée dans un institut de beauté avant la fête.
ar:ville:salun-azafir | صَالُونُ أَظَافِرَ | bar à ongles | n | B1 | ṣālūn aẓāfir | - | اِفْتَتَحَتْ سَيِّدَةٌ صَالُونَ أَظَافِرَ جَدِيدًا. | Une dame a ouvert un nouveau bar à ongles.
ar:ville:fi-al-bayt-al-mujawir | فِي الْبَيْتِ الْمُجَاوِرِ | à côté, chez le voisin | expr | B1 | fī al-bayt al-mujāwir | - | يَسْكُنُ صَدِيقِي فِي الْبَيْتِ الْمُجَاوِرِ. | Mon ami habite à côté, chez le voisin.
ar:ville:qarib-jiddan | قَرِيبٌ جِدًّا | tout près | expr | B1 | qarīb jiddan | - | بَيْتُنَا قَرِيبٌ جِدًّا مِنَ الْمَسْجِدِ. | Notre maison est tout près de la mosquée.
ar:ville:wuquf | وُقُوفٌ | stationnement | n | B1 | wuqūf | - | يُمْنَعُ وُقُوفُ السَّيَّارَاتِ أَمَامَ الْمَدْرَسَةِ. | Le stationnement des voitures est interdit devant l'école.
ar:ville:mirhad-an-nisa | مِرْحَاضُ النِّسَاءِ | toilettes pour dames | n | B1 | mirḥāḍ an-nisāʾ | مَرَاحِيضُ النِّسَاءِ | اِتَّجَهَتِ الْمَرْأَةُ إِلَى مِرْحَاضِ النِّسَاءِ. | La femme s'est dirigée vers les toilettes pour dames.
ar:ville:mirhad-ar-rijal | مِرْحَاضُ الرِّجَالِ | toilettes pour hommes | n | B1 | mirḥāḍ ar-rijāl | مَرَاحِيضُ الرِّجَالِ | مِرْحَاضُ الرِّجَالِ فِي نِهَايَةِ الْمَمَرِّ. | Les toilettes pour hommes sont au bout du couloir.
ar:ville:mirhad-li-dhawi-al-iaqa | مِرْحَاضٌ لِذَوِي الْإِعَاقَةِ | toilettes pour personnes handicapées | n | B1 | mirḥāḍ li dhawī al-iʿāqa | مَرَاحِيضُ لِذَوِي الْإِعَاقَةِ | فِي الْمَحَطَّةِ مِرْحَاضٌ لِذَوِي الْإِعَاقَةِ. | Il y a dans la gare des toilettes pour personnes handicapées.
ar:ville:mawqif-mukhassas-li-dhawi-al-iaqa | مَوْقِفٌ مُخَصَّصٌ لِذَوِي الْإِعَاقَةِ | stationnement réservé aux personnes handicapées | n | B1 | mawqif mukhaṣṣaṣ li dhawī al-iʿāqa | - | أَوْقَفَ السَّائِقُ سَيَّارَتَهُ فِي مَوْقِفٍ مُخَصَّصٍ لِذَوِي الْإِعَاقَةِ. | Le conducteur a garé sa voiture sur une place réservée aux personnes handicapées.
ar:ville:mawqif-mughatta | مَوْقِفٌ مُغَطًّى | parking couvert | n | B1 | mawqif mughaṭṭā | مَوَاقِفُ مُغَطَّاةٌ | تَرَكْتُ السَّيَّارَةَ فِي مَوْقِفٍ مُغَطًّى. | J'ai laissé la voiture dans un parking couvert.
ar:ville:majzar | مَجْزَرٌ | abattoir (lieu d'abattage ; dans certains pays, boucherie) | n | B1 | majzar | مَجَازِرُ | يَشْتَرِي الْجَزَّارُ اللَّحْمَ مِنَ الْمَجْزَرِ. | Le boucher achète la viande à l'abattoir.
ar:frequence:maqbara | مَقْبَرَةٌ | cimetière | n | B2 | maqbara | مَقَابِرُ | تَقَعُ الْمَقْبَرَةُ خَارِجَ الْقَرْيَةِ. | Le cimetière se trouve hors du village.
ar:frequence:muzdahim | مُزْدَحِمٌ | bondé, encombré | adj | B2 | muzdaḥim | مُزْدَحِمَةٌ · مُزْدَحِمُونَ | الشَّارِعُ مُزْدَحِمٌ الْيَوْمَ. | La rue est bondée aujourd'hui.
ar:frequence:marab | مَرْآبٌ | garage | n | B2 | marʾab | مَرَائِبُ | أَوْقَفَ الْأَبُ السَّيَّارَةَ فِي الْمَرْآبِ. | Le père a garé la voiture dans le garage.
ar:frequence:kharab | خَرَابٌ | ruine, destruction | n | B2 | kharāb | - | تَرَكَتِ الْحَرْبُ الْمَدِينَةَ فِي خَرَابٍ. | La guerre a laissé la ville en ruine.
ar:frequence:darb | دَرْبٌ | chemin, voie | n | B2 | darb | دُرُوبٌ | سَارَ الْحُجَّاجُ فِي دَرْبٍ طَوِيلٍ. | Les pèlerins ont marché sur un long chemin.
ar:frequence:hadm | هَدْمٌ | démolition | n | B2 | hadm | - | بَدَأَ هَدْمُ الْمَبْنَى الْقَدِيمِ أَمْسِ. | La démolition du vieux bâtiment a commencé hier.
ar:frequence:buqa | بُقْعَةٌ | tache, endroit | n | B2 | buqʿa | بُقَعٌ | ظَهَرَتْ بُقْعَةٌ سَوْدَاءُ عَلَى الْقَمِيصِ. | Une tache noire est apparue sur la chemise.
ar:frequence:hufra | حُفْرَةٌ | fosse, trou | n | B2 | ḥufra | حُفَرٌ | سَقَطَ الْوَلَدُ فِي حُفْرَةٍ عَمِيقَةٍ. | L'enfant est tombé dans un trou profond.
ar:frequence:amud | عَمُودٌ | pilier, colonne | n | B2 | ʿamūd | أَعْمِدَةٌ | يَرْتَكِزُ السَّقْفُ عَلَى عَمُودٍ كَبِيرٍ. | Le toit repose sur un grand pilier.
ar:ville:malam | مَعْلَمٌ | monument, point de repère ; jalon | n | B2 | maʿlam | مَعَالِمُ | الْمَسْجِدُ الْكَبِيرُ مَعْلَمٌ مَشْهُورٌ فِي الْمَدِينَةِ. | La grande mosquée est un monument célèbre de la ville.
ar:ville:mintaqa-sinaiyya | مِنْطَقَةٌ صِنَاعِيَّةٌ | zone industrielle | n | B2 | minṭaqa ṣināʿiyya | مَنَاطِقُ صِنَاعِيَّةٌ | تَقَعُ الْمَصَانِعُ فِي الْمِنْطَقَةِ الصِّنَاعِيَّةِ. | Les usines se trouvent dans la zone industrielle.
ar:ville:mujamma-sakani | مُجَمَّعٌ سَكَنِيٌّ | lotissement, ensemble résidentiel | n | B2 | mujammaʿ sakanī | مُجَمَّعَاتٌ سَكَنِيَّةٌ | يَضُمُّ الْمُجَمَّعُ السَّكَنِيُّ مَدْرَسَةً وَحَدِيقَةً. | L'ensemble résidentiel comprend une école et un jardin.
ar:ville:jisr-al-mushah | جِسْرُ الْمُشَاةِ | passerelle pour piétons | n | B2 | jisr al-mushāh | - | يَعْبُرُ التَّلَامِيذُ الطَّرِيقَ عَلَى جِسْرِ الْمُشَاةِ. | Les élèves traversent la route sur la passerelle piétonne.
ar:ville:hayah-layliyya | حَيَاةٌ لَيْلِيَّةٌ | vie nocturne | n | B2 | ḥayāh layliyya | - | تَنْشَطُ الْحَيَاةُ اللَّيْلِيَّةُ فِي رَمَضَانَ. | La vie nocturne s'anime pendant le ramadan.
ar:ville:haffat-ar-rasif | حَافَّةُ الرَّصِيفِ | bord du trottoir | n | B2 | ḥāffat ar-raṣīf | - | وَقَفَ الْوَلَدُ عَلَى حَافَّةِ الرَّصِيفِ. | Le garçon s'est arrêté au bord du trottoir.
ar:ville:mizab | مِيزَابٌ | gouttière, déversoir | n | B2 | mīzāb | مَيَازِيبُ | يَجْرِي الْمَاءُ فِي الْمِيزَابِ بَعْدَ الْمَطَرِ. | L'eau coule dans la gouttière après la pluie.
ar:ville:balua | بَالُوعَةٌ | bouche d'égout, puisard | n | B2 | bāluʿa | بَوَالِيعُ | سَقَطَتِ الْكُرَةُ فِي الْبَالُوعَةِ. | Le ballon est tombé dans la bouche d'égout.
ar:ville:sakan-ijtimai | سَكَنٌ اِجْتِمَاعِيٌّ | logement social | n | B2 | sakan ijtimāʿī | - | تَبْنِي الدَّوْلَةُ سَكَنًا اِجْتِمَاعِيًّا لِلْأُسَرِ الْفَقِيرَةِ. | L'État construit des logements sociaux pour les familles pauvres.
ar:ville:tariq-dairi | طَرِيقٌ دَائِرِيٌّ | périphérique, rocade | n | B2 | ṭarīq dāʾirī | طُرُقٌ دَائِرِيَّةٌ | الطَّرِيقُ الدَّائِرِيُّ يُحِيطُ بِالْمَدِينَةِ. | Le périphérique entoure la ville.
ar:ville:salun-hilaqa | صَالُونُ حِلَاقَةٍ | salon de coiffure pour hommes | n | B2 | ṣālūn ḥilāqa | صَالُونَاتُ حِلَاقَةٍ | يَقْصِدُ أَبِي صَالُونَ الْحِلَاقَةِ كُلَّ أُسْبُوعٍ. | Mon père va au salon de coiffure chaque semaine.
ar:ville:muftaraq | مُفْتَرَقٌ | carrefour, intersection | n | B2 | muftaraq | مُفْتَرَقَاتٌ | اِنْعَطِفْ يَمِينًا عِنْدَ الْمُفْتَرَقِ. | Tourne à droite au carrefour.
ar:ville:rasafa | رَصَفَ | paver, daller | v | B2 | raṣafa | يَرْصُفُ · رَصْفٌ | رَصَفَ الْعُمَّالُ الشَّارِعَ بِالْحِجَارَةِ. | Les ouvriers ont pavé la rue avec des pierres.
ar:ville:munhadar | مُنْحَدَرٌ | rampe, pente | n | B2 | munḥadar | مُنْحَدَرَاتٌ | بُنِيَ مُنْحَدَرٌ لِلْكَرَاسِي الْمُتَحَرِّكَةِ. | On a construit une rampe pour les fauteuils roulants.
ar:ville:bab-dawwar | بَابٌ دَوَّارٌ | porte à tambour | n | B2 | bāb dawwār | أَبْوَابٌ دَوَّارَةٌ | يَدْخُلُ الزَّبَائِنُ مِنَ الْبَابِ الدَّوَّارِ. | Les clients entrent par la porte à tambour.
ar:ville:hadari | حَضَرِيٌّ | urbain ; citadin | adj | B2 | ḥaḍarī | حَضَرِيَّةٌ · حَضَرِيُّونَ | يَزْدَادُ سُكَّانُ الْمَنَاطِقِ الْحَضَرِيَّةِ كُلَّ سَنَةٍ. | La population des zones urbaines augmente chaque année.
ar:ville:siqala | سِقَالَةٌ | échafaudage | n | B2 | siqāla | سِقَالَاتٌ | وَقَفَ الْعُمَّالُ عَلَى السِّقَالَةِ لِيَدْهَنُوا الْجِدَارَ. | Les ouvriers se sont tenus sur l'échafaudage pour peindre le mur.
ar:ville:hayy-ashwai | حَيٌّ عَشْوَائِيٌّ | quartier insalubre, bidonville | n | B2 | ḥayy ʿashwāʾī | أَحْيَاءٌ عَشْوَائِيَّةٌ | يَفْتَقِرُ الْحَيُّ الْعَشْوَائِيُّ إِلَى الْمَاءِ وَالْكَهْرَبَاءِ. | Le bidonville manque d'eau et d'électricité.
ar:ville:janib-at-tariq | جَانِبُ الطَّرِيقِ | bord de la route | n | B2 | jānib aṭ-ṭarīq | - | وَقَفَ السَّائِقُ عَلَى جَانِبِ الطَّرِيقِ. | Le conducteur s'est arrêté au bord de la route.
ar:ville:mawqif-mutaaddid-at-tawabiq | مَوْقِفٌ مُتَعَدِّدُ الطَّوَابِقِ | parking à étages | n | B2 | mawqif mutaʿaddid aṭ-ṭawābiq | - | رَكَنَّا سَيَّارَتَنَا فِي مَوْقِفٍ مُتَعَدِّدِ الطَّوَابِقِ. | Nous avons garé notre voiture dans un parking à étages.
ar:ville:ufuq-al-madina | أُفُقُ الْمَدِينَةِ | silhouette de la ville | n | B2 | ufuq al-madīna | - | تُزَيِّنُ الْأَبْرَاجُ أُفُقَ الْمَدِينَةِ. | Les tours ornent la silhouette de la ville.
ar:ville:muraqib-al-mawaqif | مُرَاقِبُ الْمَوَاقِفِ | contractuel | n | B2 | murāqib al-mawāqif | مُرَاقِبُو الْمَوَاقِفِ | كَتَبَ مُرَاقِبُ الْمَوَاقِفِ مُخَالَفَةً. | Le contractuel a dressé une contravention.
ar:ville:darrajat-mushtaraka | دَرَّاجَاتٌ مُشْتَرَكَةٌ | vélos en libre-service | n | B2 | darrājāt mushtaraka | - | تُوَفِّرُ الْمَدِينَةُ دَرَّاجَاتٍ مُشْتَرَكَةً لِلسُّكَّانِ. | La ville met des vélos en libre-service à disposition des habitants.
ar:ville:sadda-at-tariq | سَدَّ الطَّرِيقَ | bloquer, barrer la route | expr | B2 | sadda aṭ-ṭarīq | - | سَدَّتِ الشَّاحِنَةُ الطَّرِيقَ. | Le camion a barré la route.
ar:ville:malja | مَلْجَأٌ | abri, asile | n | B2 | malja | مَلَاجِئُ | اِخْتَبَأَ النَّاسُ فِي الْمَلْجَأِ أَثْنَاءَ الْغَارَةِ. | Les gens se sont cachés dans l'abri pendant le raid.
ar:ville:balda | بَلْدَةٌ | bourg, petite ville | n | B2 | balda | بَلْدَاتٌ | تَقَعُ الْبَلْدَةُ بَيْنَ الْجِبَالِ وَالنَّهْرِ. | Le bourg se trouve entre les montagnes et la rivière.
ar:ville:haffa-at-tariq | حَافَّةُ الطَّرِيقِ | bas-côté, bord de la route | n | B2 | ḥāffa aṭ-ṭarīq | - | أَوْقَفَ السَّائِقُ السَّيَّارَةَ عَلَى حَافَّةِ الطَّرِيقِ. | Le conducteur a arrêté la voiture sur le bas-côté.
ar:ville:saha-amma | سَاحَةٌ عَامَّةٌ | place publique | n | B2 | sāḥa ʿāmma | سَاحَاتٌ عَامَّةٌ | اِجْتَمَعَ النَّاسُ فِي سَاحَةٍ عَامَّةٍ وَسَطَ الْمَدِينَةِ. | Les gens se sont réunis sur une place publique au centre-ville.
ar:ville:wajiha-bahriyya | وَاجِهَةٌ بَحْرِيَّةٌ | bord de l'eau, front de mer | n | B2 | wājiha baḥriyya | وَاجِهَاتٌ بَحْرِيَّةٌ | نَتَمَشَّى كُلَّ مَسَاءٍ عَلَى الْوَاجِهَةِ الْبَحْرِيَّةِ. | Nous nous promenons chaque soir sur le front de mer.
ar:ville:hufra-fi-at-tariq | حُفْرَةٌ فِي الطَّرِيقِ | nid-de-poule | n | B2 | ḥufra fī aṭ-ṭarīq | حُفَرٌ فِي الطَّرِيقِ | وَقَعَتِ السَّيَّارَةُ فِي حُفْرَةٍ فِي الطَّرِيقِ. | La voiture est tombée dans un nid-de-poule.
ar:ville:sakin-jazira | سَاكِنُ جَزِيرَةٍ | insulaire, îlien | n | B2 | sākin jazīra | سُكَّانُ جَزِيرَةٍ | سَاكِنُ الْجَزِيرَةِ يَصْطَادُ السَّمَكَ كُلَّ يَوْمٍ. | L'îlien pêche du poisson chaque jour.
ar:ville:saiq-sayyara | سَائِقُ سَيَّارَةٍ | automobiliste | n | B2 | sāʾiq sayyāra | سَائِقُو سَيَّارَاتٍ | أَوْقَفَ الشُّرْطِيُّ سَائِقَ سَيَّارَةٍ مُسْرِعًا. | L'agent a arrêté un automobiliste qui roulait vite.
ar:ville:tawsil-al-atfal-ila-al-madrasa | تَوْصِيلُ الْأَطْفَالِ إِلَى الْمَدْرَسَةِ | trajet pour emmener les enfants à l'école | n | B2 | tawṣīl al-aṭfāl ilā al-madrasa | - | تَوْصِيلُ الْأَطْفَالِ إِلَى الْمَدْرَسَةِ يَأْخُذُ نِصْفَ سَاعَةٍ. | Emmener les enfants à l'école prend une demi-heure.
ar:ville:sahl-al-wusul-mashyan | سَهْلُ الْوُصُولِ مَشْيًا | accessible à pied | expr | B2 | sahl al-wuṣūl mashyan | - | الْمَتْحَفُ سَهْلُ الْوُصُولِ مَشْيًا مِنَ الْمَحَطَّةِ. | Le musée est accessible à pied depuis la gare.
ar:ville:manzil-mutalasiq | مَنْزِلٌ مُتَلَاصِقٌ | maison de ville, maison mitoyenne | n | B2 | manzil mutalāṣiq | مَنَازِلُ مُتَلَاصِقَةٌ | يَسْكُنُ أَخِي فِي مَنْزِلٍ مُتَلَاصِقٍ وَسَطَ الْمَدِينَةِ. | Mon frère habite une maison mitoyenne au centre-ville.
ar:ville:nafaq-al-mushat | نَفَقُ الْمُشَاةِ | passage souterrain | n | B2 | nafaq al-mushāt | أَنْفَاقُ الْمُشَاةِ | اِجْتَازَ الطُّلَّابُ الشَّارِعَ مِنْ خِلَالِ نَفَقِ الْمُشَاةِ. | Les élèves ont traversé la rue par le passage souterrain.
ar:ville:binaya-shahiqa | بِنَايَةٌ شَاهِقَةٌ | immeuble de grande hauteur | n | B2 | bināya shāhiqa | بِنَايَاتٌ شَاهِقَةٌ | تَرْتَفِعُ بِنَايَةٌ شَاهِقَةٌ فِي وَسَطِ الْمَدِينَةِ. | Un immeuble très haut s'élève au centre de la ville.
ar:ville:majma-sakaniyy-shabiyy | مَجْمَعٌ سَكَنِيٌّ شَعْبِيٌّ | cité HLM, ensemble de logements sociaux | n | B2 | majmaʿ sakanī shaʿbī | مَجَامِعُ سَكَنِيَّةٌ شَعْبِيَّةٌ | يَعِيشُ فِي هٰذَا الْمَجْمَعِ السَّكَنِيِّ الشَّعْبِيِّ آلَافُ الْأُسَرِ. | Des milliers de familles vivent dans cette cité HLM.
ar:ville:madina-jadida | مَدِينَةٌ جَدِيدَةٌ | ville nouvelle | n | B2 | madīna jadīda | مُدُنٌ جَدِيدَةٌ | بَنَتِ الدَّوْلَةُ مَدِينَةً جَدِيدَةً قُرْبَ الْعَاصِمَةِ. | L'État a construit une ville nouvelle près de la capitale.
ar:ville:mahall-washm | مَحَلُّ وَشْمٍ | salon de tatouage | n | B2 | maḥall washm | مَحَلَّاتُ وَشْمٍ | مَرَّ الرَّجُلُ بِمَحَلِّ وَشْمٍ فِي الشَّارِعِ. | L'homme est passé devant un salon de tatouage dans la rue.
ar:ville:kathif-al-umran | كَثِيفُ الْعُمْرَانِ | urbanisé, densément construit | adj | B2 | kathīf al-ʿumrān | - | هٰذَا الْحَيُّ كَثِيفُ الْعُمْرَانِ. | Ce quartier est densément construit.
ar:ville:ghita-balua | غِطَاءُ بَالُوعَةٍ | plaque d'égout | n | B2 | ghiṭāʾ bālūʿa | أَغْطِيَةُ بَالُوعَاتٍ | سَقَطَ الْوَلَدُ لِأَنَّ غِطَاءَ بَالُوعَةٍ كَانَ مَكْسُورًا. | Le garçon est tombé car une plaque d'égout était cassée.
ar:frequence:hutam | حُطَامٌ | débris | n | C1 | ḥuṭām | - | تَنَاثَرَ حُطَامُ السَّفِينَةِ عَلَى الشَّاطِئِ. | Les débris du bateau se sont éparpillés sur la plage.
ar:frequence:dajja | ضَجَّةٌ | tapage | n | C1 | ḍajja | ضَجَّاتٌ | سَمِعْنَا ضَجَّةً فِي الشَّارِعِ. | Nous avons entendu du tapage dans la rue.
ar:frequence:dajij | ضَجِيجٌ | bruit, vacarme | n | C1 | ḍajīj | - | لَا أَسْتَطِيعُ النَّوْمَ بِسَبَبِ ضَجِيجِ السَّيَّارَاتِ. | Je ne peux pas dormir à cause du vacarme des voitures.
ar:ville:darih | ضَرِيحٌ | mausolée | n | C1 | ḍarīḥ | أَضْرِحَةٌ | يَقَعُ الضَّرِيحُ الْقَدِيمُ خَارِجَ الْمَدِينَةِ. | L'ancien mausolée se trouve en dehors de la ville.
ar:ville:baladi | بَلَدِيٌّ | municipal, communal | adj | C1 | baladī | بَلَدِيَّةٌ · بَلَدِيُّونَ | يَجْتَمِعُ الْمَجْلِسُ الْبَلَدِيُّ كُلَّ شَهْرٍ. | Le conseil municipal se réunit chaque mois.
ar:ville:mahjur | مَهْجُورٌ | abandonné, délaissé | adj | C1 | mahjūr | مَهْجُورَةٌ · مَهْجُورُونَ | يَقَعُ الْبَيْتُ الْمَهْجُورُ عِنْدَ آخِرِ الطَّرِيقِ. | La maison abandonnée est au bout de la route.
ar:ville:madina-imlaqa | مَدِينَةٌ عِمْلَاقَةٌ | mégapole | n | C1 | madīna ʿimlāqa | مُدُنٌ عِمْلَاقَةٌ | تُعَدُّ الْقَاهِرَةُ مَدِينَةً عِمْلَاقَةً. | Le Caire est considérée comme une mégapole.
ar:ville:hammam-umumi | حَمَّامٌ عُمُومِيٌّ | bains publics, hammam | n | C1 | ḥammām ʿumūmī | حَمَّامَاتٌ عُمُومِيَّةٌ | زُرْنَا الْحَمَّامَ الْعُمُومِيَّ الْقَدِيمَ فِي دِمَشْقَ. | Nous avons visité l'ancien hammam de Damas.
ar:ville:tariq-thunai-al-ittijah | طَرِيقٌ ثُنَائِيُّ الِاتِّجَاهِ | route à double sens | n | C1 | ṭarīq thunāʾī al-ittijāh | - | وَسَّعَتِ الْبَلَدِيَّةُ طَرِيقًا ثُنَائِيَّ الِاتِّجَاهِ. | La mairie a élargi une route à double sens.
ar:ville:hajar-ar-rasif | حَجَرُ الرَّصِيفِ | bordure de trottoir | n | C1 | ḥajar ar-raṣīf | - | تَعَثَّرَ الرَّجُلُ بِحَجَرِ الرَّصِيفِ. | L'homme a trébuché sur la bordure du trottoir.
ar:ville:diama | دِعَامَةٌ | étai, support, pilier | n | C1 | diʿāma | دَعَائِمُ | تَحْمِلُ الدَّعَائِمُ سَقْفَ الْمَسْجِدِ. | Les piliers soutiennent le toit de la mosquée.
ar:ville:bahw | بَهْوٌ | grand hall, vaste salle d'entrée | n | C1 | bahw | أَبْهَاءٌ | اِنْتَظَرْنَا الْقِطَارَ فِي الْبَهْوِ الْكَبِيرِ. | Nous avons attendu le train dans le grand hall.
ar:ville:makan-wujud | مَكَانُ وُجُودٍ | lieu où se trouve quelqu'un | n | C1 | makān wujūd | أَمَاكِنُ وُجُودٍ | سَأَلَتِ الشُّرْطَةُ عَنْ مَكَانِ وُجُودِ الرَّجُلِ. | La police s'est renseignée sur l'endroit où se trouvait l'homme.
ar:ville:qurb | قُرْبٌ | proximité | n | C1 | qurb | - | أُحِبُّ السَّكَنَ بِالْقُرْبِ مِنَ الْمَسْجِدِ. | J'aime habiter à proximité de la mosquée.
ar:ville:ahya-muhammasha | أَحْيَاءٌ مُهَمَّشَةٌ | quartiers défavorisés | n | C1 | aḥyāʾ muhammasha | - | تَحْتَاجُ الْأَحْيَاءُ الْمُهَمَّشَةُ إِلَى خِدْمَاتٍ أَفْضَلَ. | Les quartiers défavorisés ont besoin de meilleurs services.
ar:ville:zahf-umraniyy | زَحْفٌ عُمْرَانِيٌّ | étalement urbain | n | C1 | zaḥf ʿumrānī | - | الزَّحْفُ الْعُمْرَانِيُّ يَلْتَهِمُ الْأَرَاضِيَ الزِّرَاعِيَّةَ. | L'étalement urbain dévore les terres agricoles.
ar:ville:iktizaz | اِكْتِظَاظٌ | surpeuplement, surcharge | n | C1 | iktiẓāẓ | - | يُعَانِي الْحَيُّ مِنَ الِاكْتِظَاظِ. | Le quartier souffre du surpeuplement.
ar:ville:hafil-bi-al-haraka | حَافِلٌ بِالْحَرَكَةِ | animé, grouillant | adj | C1 | ḥāfil bi al-ḥaraka | - | السُّوقُ حَافِلٌ بِالْحَرَكَةِ فِي الصَّبَاحِ. | Le marché est animé le matin.
ar:ville:ghitu | غِيتُو | ghetto | n | C1 | ghītū | غِيتُوَاتٌ | عَاشَ السُّكَّانُ فِي غِيتُو مُغْلَقٍ. | Les habitants vivaient dans un ghetto fermé.
ar:ville:jisr-ulwiyy | جِسْرٌ عُلْوِيٌّ | pont routier, passage surélevé | n | C1 | jisr ʿulwī | جُسُورٌ عُلْوِيَّةٌ | بَنَتِ الْبَلَدِيَّةُ جِسْرًا عُلْوِيًّا لِتَخْفِيفِ الزِّحَامِ. | La mairie a construit un pont routier pour réduire les embouteillages.
ar:ville:mabar-ulwiyy | مَعْبَرٌ عُلْوِيٌّ | passerelle, passage supérieur (pour piétons) | n | C1 | maʿbar ʿulwī | مَعَابِرُ عُلْوِيَّةٌ | عَبَرَ الْمُشَاةُ الطَّرِيقَ عَلَى مَعْبَرٍ عُلْوِيٍّ. | Les piétons ont traversé la route par un passage supérieur.
ar:ville:mamsha-khashabiyy | مَمْشًى خَشَبِيٌّ | promenade en planches | n | C1 | mamshā khashabī | مَمَاشٍ خَشَبِيَّةٌ | تَمَشَّى الزُّوَّارُ عَلَى الْمَمْشَى الْخَشَبِيِّ قُرْبَ الْبَحْرِ. | Les visiteurs se sont promenés sur la promenade en planches près de la mer.
ar:ville:madina-kubra | مَدِينَةٌ كُبْرَى | métropole, grande ville | n | C1 | madīna kubrā | مُدُنٌ كُبْرَى | اِنْتَقَلَتِ الْأُسْرَةُ إِلَى مَدِينَةٍ كُبْرَى. | La famille a déménagé dans une grande ville.
ar:ville:dahiya-baida | ضَاحِيَةٌ بَعِيدَةٌ | grande banlieue | n | C1 | ḍāḥiya baʿīda | ضَوَاحٍ بَعِيدَةٌ | يَسْكُنُ الْمُوَظَّفُ فِي ضَاحِيَةٍ بَعِيدَةٍ عَنِ الْمَدِينَةِ. | L'employé habite en grande banlieue, loin de la ville.
ar:ville:dahiya-sakaniyya | ضَاحِيَةٌ سَكَنِيَّةٌ | ville-dortoir, cité-dortoir | n | C1 | ḍāḥiya sakaniyya | ضَوَاحٍ سَكَنِيَّةٌ | هٰذِهِ ضَاحِيَةٌ سَكَنِيَّةٌ لَا يَعْمَلُ فِيهَا أَحَدٌ. | C'est une ville-dortoir où personne ne travaille.
ar:ville:sarf-al-miyah | صَرْفُ الْمِيَاهِ | drainage, évacuation des eaux | n | C1 | ṣarf al-miyāh | - | تَحْتَاجُ الْمَدِينَةُ إِلَى نِظَامٍ جَدِيدٍ لِصَرْفِ الْمِيَاهِ. | La ville a besoin d'un nouveau système d'évacuation des eaux.
ar:ville:qadim-min-al-ittijah-al-muakis | قَادِمٌ مِنَ الِاتِّجَاهِ الْمُعَاكِسِ | qui arrive en sens inverse | adj | C1 | qādim min al-ittijāh al-muʿākis | - | تَوَقَّفَتِ السَّيَّارَةُ الْقَادِمَةُ مِنَ الِاتِّجَاهِ الْمُعَاكِسِ. | La voiture arrivant en sens inverse s'est arrêtée.
ar:ville:tariq-rubaiyy-al-masarat | طَرِيقٌ رُبَاعِيُّ الْمَسَارَاتِ | route à quatre voies | n | C1 | ṭarīq rubāʿī al-masārāt | طُرُقٌ رُبَاعِيَّةُ الْمَسَارَاتِ | شَقَّتِ الدَّوْلَةُ طَرِيقًا رُبَاعِيَّ الْمَسَارَاتِ بَيْنَ الْمَدِينَتَيْنِ. | L'État a tracé une route à quatre voies entre les deux villes.
ar:ville:tafashshat-fihi-al-jarima | تَفَشَّتْ فِيهِ الْجَرِيمَةُ | gangrené par la criminalité | expr | C1 | tafashshat fīhi al-jarīma | - | حَيٌّ تَفَشَّتْ فِيهِ الْجَرِيمَةُ يَحْتَاجُ إِلَى حَلٍّ. | Un quartier gangrené par la criminalité a besoin d'une solution.
ar:ville:mujamma-sakaniyy-mughlaq | مُجَمَّعٌ سَكَنِيٌّ مُغْلَقٌ | résidence fermée, sécurisée | n | C1 | mujammaʿ sakanī mughlaq | مُجَمَّعَاتٌ سَكَنِيَّةٌ مُغْلَقَةٌ | اِشْتَرَتِ الْأُسْرَةُ شَقَّةً فِي مُجَمَّعٍ سَكَنِيٍّ مُغْلَقٍ. | La famille a acheté un appartement dans une résidence fermée.
ar:frequence:zuqaq | زُقَاقٌ | ruelle | n | C2 | zuqāq | أَزِقَّةٌ | لَعِبَ الْأَوْلَادُ فِي الزُّقَاقِ الضَّيِّقِ. | Les enfants ont joué dans la ruelle étroite.
ar:ville:mahalla | مَحَلَّةٌ | localité, quartier | n | C2 | maḥalla | مَحَلَّاتٌ | تَسْكُنُ الْعَائِلَةُ فِي مَحَلَّةٍ هَادِئَةٍ. | La famille habite dans une localité tranquille.
ar:ville:taqsim-al-manatiq | تَقْسِيمُ الْمَنَاطِقِ | zonage | n | C2 | taqsīm al-manāṭiq | - | يُنَظِّمُ تَقْسِيمُ الْمَنَاطِقِ اسْتِعْمَالَ الْأَرَاضِي فِي الْمَدِينَةِ. | Le zonage règle l'usage des terrains dans la ville.
ar:ville:tajammu-sukkaniyy | تَجَمُّعٌ سُكَّانِيٌّ | agglomération | n | C2 | tajammuʿ sukkānī | تَجَمُّعَاتٌ سُكَّانِيَّةٌ | يَنْمُو التَّجَمُّعُ السُّكَّانِيُّ حَوْلَ الْمِينَاءِ. | L'agglomération grandit autour du port.
ar:ville:qaria-at-tariq | قَارِعَةُ الطَّرِيقِ | chaussée, bord de la route | n | C2 | qāriʿa aṭ-ṭarīq | - | جَلَسَ الشَّيْخُ عَلَى قَارِعَةِ الطَّرِيقِ يَنْتَظِرُ الْحَافِلَةَ. | Le vieil homme s'est assis au bord de la route pour attendre le bus.
ar:ville:sarh | صَرْحٌ | édifice imposant | n | C2 | ṣarḥ | صُرُوحٌ | شَيَّدَ الْمَلِكُ صَرْحًا عَظِيمًا فِي الْعَاصِمَةِ. | Le roi a bâti un édifice grandiose dans la capitale.
ar:ville:isharat-mururiyya | إِشَارَاتٌ مُرُورِيَّةٌ | signalisation | n | C2 | ishārāt murūriyya | - | تَحْتَاجُ الطَّرِيقُ إِلَى إِشَارَاتٍ مُرُورِيَّةٍ وَاضِحَةٍ. | La route a besoin d'une signalisation claire.
ar:ville:nihaya-al-khatt | نِهَايَةُ الْخَطِّ | terminus | n | C2 | nihāya al-khaṭṭ | - | نَزَلَ الرُّكَّابُ عِنْدَ نِهَايَةِ الْخَطِّ. | Les voyageurs sont descendus au terminus.
ar:ville:shabaka-as-sarf-as-sihhiyy | شَبَكَةُ الصَّرْفِ الصِّحِّيِّ | réseau d'égouts | n | C2 | shabaka aṣ-ṣarf aṣ-ṣiḥḥī | شَبَكَاتُ الصَّرْفِ الصِّحِّيِّ | تَمْتَدُّ شَبَكَةُ الصَّرْفِ الصِّحِّيِّ تَحْتَ الْمَدِينَةِ. | Le réseau d'égouts s'étend sous la ville.
ar:ville:qantara | قَنْطَرَةٌ | viaduc, pont à arches | n | C2 | qanṭara | قَنَاطِرُ | عَبَرَ الْقِطَارُ الْقَنْطَرَةَ فَوْقَ الْوَادِي. | Le train a franchi le viaduc au-dessus de la vallée.
`,
);
