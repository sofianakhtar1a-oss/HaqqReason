/* Le Polyglotte, vocabulaire arabe : « Pays et géographie » (266 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_GEOGRAPHIE = themeArUnifie(
  "geographie",
  "Pays et géographie",
  "Continents, pays, capitales, frontières, reliefs, mers et points cardinaux.",
  "Globe",
  `
ar:frequence:alam | عَالَمٌ | monde | n | A1 | ʿālam | عَوَالِمُ | يَعِيشُ فِي هٰذَا الْعَالَمِ مَلَايِينُ النَّاسِ. | Des millions de gens vivent dans ce monde.
ar:nature:bahr | بَحْرٌ | mer | n | A1 | baḥr | بِحَارٌ | الْبَحْرُ أَزْرَقُ وَهَادِئٌ. | La mer est bleue et calme.
ar:frequence:nahiya | نَاحِيَةٌ | côté, région, aspect | n | A1 | nāḥiya | نَوَاحٍ | زُرْنَا نَاحِيَةً جَمِيلَةً مِنَ الْبِلَادِ. | Nous avons visité une belle région du pays.
ar:nature:jabal | جَبَلٌ | montagne ; mont | n | A1 | jabal | جِبَالٌ | الْجَبَلُ بَعِيدٌ عَنِ الْقَرْيَةِ. | La montagne est loin du village.
ar:nature:nahr | نَهْرٌ | rivière, fleuve | n | A1 | nahr | أَنْهُرٌ · أَنْهَارٌ | يَجْرِي النَّهْرُ بَيْنَ الْجَبَلَيْنِ. | La rivière coule entre les deux montagnes.
ar:geographie:injiltara | إِنْجِلْتَرَا | Angleterre | n | A1 | injiltarā | - | لَنْدَنُ هِيَ عَاصِمَةُ إِنْجِلْتَرَا. | Londres est la capitale de l'Angleterre.
ar:geographie:al-wilayat-al-muttahida | الْوِلَايَاتُ الْمُتَّحِدَةُ | États-Unis | n | A1 | al-wilāyāt al-muttaḥida | - | سَافَرَ أَخِي إِلَى الْوِلَايَاتِ الْمُتَّحِدَةِ لِلدِّرَاسَةِ. | Mon frère est parti aux États-Unis pour étudier.
ar:geographie:isbaniya | إِسْبَانِيَا | Espagne | n | A1 | isbāniyā | - | تَقَعُ إِسْبَانِيَا فِي جَنُوبِ أُورُبَّا. | L'Espagne se trouve dans le sud de l'Europe.
ar:geographie:almaniya | أَلْمَانِيَا | Allemagne | n | A1 | almāniyā | - | اللُّغَةُ الرَّسْمِيَّةُ فِي أَلْمَانِيَا هِيَ الْأَلْمَانِيَّةُ. | La langue officielle en Allemagne est l'allemand.
ar:geographie:italiya | إِيطَالِيَا | Italie | n | A1 | īṭāliyā | - | زَارَتِ الْعَائِلَةُ رُومَا فِي إِيطَالِيَا. | La famille a visité Rome en Italie.
ar:geographie:al-madina-al-munawwara | الْمَدِينَةُ الْمُنَوَّرَةُ | Médine (la Lumineuse) | n | A1 | al-Madīna al-munawwara | - | الْمَسْجِدُ النَّبَوِيُّ فِي الْمَدِينَةِ الْمُنَوَّرَةِ. | La mosquée du Prophète est à Médine.
ar:geographie:sharq | شَرْقٌ | est, orient | n | A2 | sharq | - | تُشْرِقُ الشَّمْسُ مِنَ الشَّرْقِ. | Le soleil se lève à l'est.
ar:geographie:gharb | غَرْبٌ | ouest, occident | n | A2 | gharb | - | تَغْرُبُ الشَّمْسُ فِي الْغَرْبِ. | Le soleil se couche à l'ouest.
ar:geographie:shamal | شَمَالٌ | nord | n | A2 | shamāl | - | تَهُبُّ الرِّيَاحُ الْبَارِدَةُ مِنَ الشَّمَالِ. | Les vents froids soufflent du nord.
ar:geographie:janub | جَنُوبٌ | sud | n | A2 | janūb | - | نُسَافِرُ إِلَى الْجَنُوبِ فِي الشِّتَاءِ. | Nous voyageons vers le sud en hiver.
ar:frequence:sharqi | شَرْقِيٌّ | oriental | adj | A2 | sharqī | شَرْقِيَّةٌ · شَرْقِيُّونَ | تَقَعُ الْمَدِينَةُ فِي الْجُزْءِ الشَّرْقِيِّ مِنَ الْبِلَادِ. | La ville se trouve dans la partie orientale du pays.
ar:frequence:gharbi | غَرْبِيٌّ | occidental | adj | A2 | gharbī | غَرْبِيَّةٌ · غَرْبِيُّونَ | زَارَ سُيَّاحٌ غَرْبِيُّونَ الْمَتْحَفَ. | Des touristes occidentaux ont visité le musée.
ar:frequence:shamali | شَمَالِيٌّ | du nord | adj | A2 | shamālī | شَمَالِيَّةٌ · شَمَالِيُّونَ | هَبَّ هَوَاءٌ شَمَالِيٌّ بَارِدٌ. | Un air froid du nord a soufflé.
ar:frequence:janubi | جَنُوبِيٌّ | du sud | adj | A2 | janūbī | جَنُوبِيَّةٌ · جَنُوبِيُّونَ | يَقَعُ الْمِينَاءُ فِي الْجُزْءِ الْجَنُوبِيِّ مِنَ الْبِلَادِ. | Le port est situé dans la partie sud du pays.
ar:geographie:qarra | قَارَّةٌ | continent | n | A2 | qārra | قَارَّاتٌ | إِفْرِيقِيَا قَارَّةٌ كَبِيرَةٌ. | L'Afrique est un grand continent.
ar:geographie:ifriqiya | إِفْرِيقِيَا | Afrique | n | A2 | ifrīqiyā | - | الْمَغْرِبُ فِي شَمَالِ إِفْرِيقِيَا. | Le Maroc est dans le nord de l'Afrique.
ar:geographie:asiya | آسِيَا | Asie | n | A2 | āsiyā | - | تَقَعُ تُرْكِيَا بَيْنَ آسِيَا وَأُورُبَّا. | La Turquie est située entre l'Asie et l'Europe.
ar:geographie:urubba | أُورُبَّا | Europe | n | A2 | urubbā | - | تَضُمُّ أُورُبَّا بُلْدَانًا كَثِيرَةً. | L'Europe compte de nombreux pays.
ar:geographie:misr | مِصْرُ | Égypte | n | A2 | miṣr | - | يَجْرِي نَهْرُ النِّيلِ فِي مِصْرَ. | Le Nil coule en Égypte.
ar:geographie:faransa | فَرَنْسَا | France | n | A2 | faransā | - | تَقَعُ فَرَنْسَا فِي غَرْبِ أُورُبَّا. | La France est située dans l'ouest de l'Europe.
ar:geographie:adghal | أَدْغَالٌ | jungle | n | A2 | adghāl | - | يَعِيشُ النَّمِرُ فِي أَدْغَالِ آسِيَا. | Le tigre vit dans les jungles d'Asie.
ar:geographie:qutb-shamali | قُطْبٌ شَمَالِيٌّ | pôle Nord | n | A2 | quṭb shamālī | - | تَعِيشُ الدِّبَبَةُ الْبَيْضَاءُ قُرْبَ الْقُطْبِ الشَّمَالِيِّ. | Les ours blancs vivent près du pôle Nord.
ar:geographie:qutb-janubi | قُطْبٌ جَنُوبِيٌّ | pôle Sud | n | A2 | quṭb janūbī | - | الْجَوُّ شَدِيدُ الْبُرُودَةِ فِي الْقُطْبِ الْجَنُوبِيِّ. | Il fait très froid au pôle Sud.
ar:geographie:shamal-sharqi | شَمَالٌ شَرْقِيٌّ | nord-est | n | A2 | shamāl sharqī | - | تَقَعُ الْقَرْيَةُ فِي الشَّمَالِ الشَّرْقِيِّ مِنَ الْبِلَادِ. | Le village se trouve dans le nord-est du pays.
ar:geographie:janub-gharbi | جَنُوبٌ غَرْبِيٌّ | sud-ouest | n | A2 | janūb gharbī | - | تَهُبُّ الرِّيحُ مِنَ الْجَنُوبِ الْغَرْبِيِّ. | Le vent souffle du sud-ouest.
ar:geographie:biritaniya | بِرِيطَانِيَا | Grande-Bretagne | n | A2 | birīṭāniyā | - | تُعْرَفُ بِرِيطَانِيَا بِأَمْطَارِهَا الْكَثِيرَةِ. | La Grande-Bretagne est connue pour ses nombreuses pluies.
ar:geographie:al-mamlaka-al-muttahida | الْمَمْلَكَةُ الْمُتَّحِدَةُ | Royaume-Uni | n | A2 | al-mamlaka al-muttaḥida | - | تَضُمُّ الْمَمْلَكَةُ الْمُتَّحِدَةُ أَرْبَعَةَ أَقَالِيمَ. | Le Royaume-Uni comprend quatre régions.
ar:geographie:iskutlanda | إِسْكُتْلَنْدَا | Écosse | n | A2 | iskutlandā | - | فِي إِسْكُتْلَنْدَا جِبَالٌ جَمِيلَةٌ وَبُحَيْرَاتٌ كَثِيرَةٌ. | En Écosse, il y a de belles montagnes et beaucoup de lacs.
ar:geographie:ayrlanda | أَيْرْلَنْدَا | Irlande | n | A2 | ayrlandā | - | أَيْرْلَنْدَا جَزِيرَةٌ خَضْرَاءُ فِي الْمُحِيطِ. | L'Irlande est une île verte dans l'océan.
ar:geographie:biljika | بِلْجِيكَا | Belgique | n | A2 | biljīkā | - | تَشْتَهِرُ بِلْجِيكَا بِالشُّوكُولَاتَةِ. | La Belgique est célèbre pour son chocolat.
ar:geographie:suwisra | سُوِيسْرَا | Suisse | n | A2 | suwīsrā | - | تَقَعُ سُوِيسْرَا بَيْنَ جِبَالِ الْأَلْبِ. | La Suisse se trouve parmi les montagnes des Alpes.
ar:geographie:al-yaban | الْيَابَانُ | Japon | n | A2 | al-yābān | - | الْيَابَانُ بَلَدٌ فِي شَرْقِ آسِيَا. | Le Japon est un pays de l'Asie de l'Est.
ar:geographie:rusiya | رُوسِيَا | Russie | n | A2 | rūsiyā | - | رُوسِيَا أَكْبَرُ دَوْلَةٍ فِي الْعَالَمِ. | La Russie est le plus grand pays du monde.
ar:geographie:kanada | كَنَدَا | Canada | n | A2 | kanadā | - | الشِّتَاءُ طَوِيلٌ وَبَارِدٌ فِي كَنَدَا. | L'hiver est long et froid au Canada.
ar:geographie:al-barazil | الْبَرَازِيلُ | Brésil | n | A2 | al-barāzīl | - | تُنْتِجُ الْبَرَازِيلُ الْبُنَّ بِكَثْرَةٍ. | Le Brésil produit beaucoup de café.
ar:geographie:hulanda | هُولَنْدَا | Pays-Bas, Hollande | n | A2 | hūlandā | - | تُعْرَفُ هُولَنْدَا بِالزُّهُورِ وَالدَّرَّاجَاتِ. | Les Pays-Bas sont connus pour leurs fleurs et leurs vélos.
ar:geographie:al-burtughal | الْبُرْتُغَالُ | Portugal | n | A2 | al-burtughāl | - | تَقَعُ الْبُرْتُغَالُ عَلَى الْمُحِيطِ الْأَطْلَسِيِّ. | Le Portugal est situé sur l'océan Atlantique.
ar:geographie:al-yunan | الْيُونَانُ | Grèce | n | A2 | al-yūnān | - | لِلْيُونَانِ تَارِيخٌ قَدِيمٌ وَجُزُرٌ جَمِيلَةٌ. | La Grèce a une histoire ancienne et de belles îles.
ar:geographie:al-maksik | الْمَكْسِيكُ | Mexique | n | A2 | al-maksīk | - | اللُّغَةُ الْإِسْبَانِيَّةُ مُنْتَشِرَةٌ فِي الْمَكْسِيكِ. | La langue espagnole est répandue au Mexique.
ar:geographie:usturaliya | أُسْتُرَالِيَا | Australie | n | A2 | usturāliyā | - | يَعِيشُ الْكَنْغَرُ فِي أُسْتُرَالِيَا. | Le kangourou vit en Australie.
ar:geographie:nahr-as-sin | نَهْرُ السِّينِ | Seine | n | A2 | nahr as-sīn | - | يَمُرُّ نَهْرُ السِّينِ فِي وَسَطِ بَارِيسَ. | La Seine traverse le centre de Paris.
ar:geographie:shamal-ifriqiya | شَمَالُ إِفْرِيقِيَا | Afrique du Nord | n | A2 | shamāl ifrīqiyā | - | يَقَعُ الْمَغْرِبُ وَالْجَزَائِرُ فِي شَمَالِ إِفْرِيقِيَا. | Le Maroc et l'Algérie sont situés en Afrique du Nord.
ar:geographie:gharb-ifriqiya | غَرْبُ إِفْرِيقِيَا | Afrique de l'Ouest | n | A2 | gharb ifrīqiyā | - | السِّنِغَالُ بَلَدٌ فِي غَرْبِ إِفْرِيقِيَا. | Le Sénégal est un pays d'Afrique de l'Ouest.
ar:geographie:sharq-ifriqiya | شَرْقُ إِفْرِيقِيَا | Afrique de l'Est | n | A2 | sharq ifrīqiyā | - | كِينْيَا بَلَدٌ فِي شَرْقِ إِفْرِيقِيَا. | Le Kenya est un pays d'Afrique de l'Est.
ar:geographie:amrika-al-janubiyya | أَمْرِيكَا الْجَنُوبِيَّةُ | Amérique du Sud | n | A2 | amrīkā al-janūbiyya | - | الْأَمَازُونُ غَابَةٌ كَبِيرَةٌ فِي أَمْرِيكَا الْجَنُوبِيَّةِ. | L'Amazonie est une grande forêt en Amérique du Sud.
ar:geographie:amrika-ash-shamaliyya | أَمْرِيكَا الشَّمَالِيَّةُ | Amérique du Nord | n | A2 | amrīkā ash-shamāliyya | - | تَضُمُّ أَمْرِيكَا الشَّمَالِيَّةُ كَنَدَا وَالْمَكْسِيكَ. | L'Amérique du Nord comprend le Canada et le Mexique.
ar:geographie:ayrlanda-ash-shamaliyya | أَيْرْلَنْدَا الشَّمَالِيَّةُ | Irlande du Nord | n | A2 | ayrlandā ash-shamāliyya | - | بِلْفَاسْتُ هِيَ عَاصِمَةُ أَيْرْلَنْدَا الشَّمَالِيَّةِ. | Belfast est la capitale de l'Irlande du Nord.
ar:geographie:al-arjantin | الْأَرْجَنْتِينُ | Argentine | n | A2 | al-arjantīn | - | الْأَرْجَنْتِينُ بَلَدٌ كَبِيرٌ فِي أَمْرِيكَا الْجَنُوبِيَّةِ. | L'Argentine est un grand pays d'Amérique du Sud.
ar:geographie:al-busna | الْبُوسْنَةُ | Bosnie | n | A2 | al-būsna | - | فِي الْبُوسْنَةِ مَسَاجِدُ قَدِيمَةٌ كَثِيرَةٌ. | En Bosnie, il y a beaucoup de vieilles mosquées.
ar:geographie:as-suwayd | السُّوَيْدُ | Suède | n | A2 | as-suwayd | - | السُّوَيْدُ بَلَدٌ بَارِدٌ فِي شَمَالِ أُورُبَّا. | La Suède est un pays froid du nord de l'Europe.
ar:geographie:an-narwij | النَّرْوِيجُ | Norvège | n | A2 | an-narwīj | - | تَشْتَهِرُ النَّرْوِيجُ بِجِبَالِهَا وَخُلْجَانِهَا. | La Norvège est célèbre pour ses montagnes et ses fjords.
ar:geographie:ad-danmark | الدَّنْمَارْكُ | Danemark | n | A2 | ad-danmārk | - | الدَّنْمَارْكُ بَلَدٌ صَغِيرٌ فِي شَمَالِ أُورُبَّا. | Le Danemark est un petit pays du nord de l'Europe.
ar:geographie:bulanda | بُولَنْدَا | Pologne | n | A2 | būlandā | - | تَقَعُ بُولَنْدَا بَيْنَ أَلْمَانِيَا وَأُوكْرَانِيَا. | La Pologne se trouve entre l'Allemagne et l'Ukraine.
ar:geographie:an-namsa | النَّمْسَا | Autriche | n | A2 | an-namsā | - | يَتَكَلَّمُ أَهْلُ النَّمْسَا الْأَلْمَانِيَّةَ. | Les Autrichiens parlent allemand.
ar:geographie:al-hind | الْهِنْدُ | Inde | n | A2 | al-hind | - | الْهِنْدُ بَلَدٌ كَبِيرٌ فِي جَنُوبِ آسِيَا. | L'Inde est un grand pays d'Asie du Sud.
ar:geographie:iran | إِيرَانُ | Iran | n | A2 | īrān | - | عَاصِمَةُ إِيرَانَ هِيَ طَهْرَانُ. | La capitale de l'Iran est Téhéran.
ar:geographie:bakistan | بَاكِسْتَانُ | Pakistan | n | A2 | bākistān | - | اللُّغَةُ الْأُورْدِيَّةُ مُنْتَشِرَةٌ فِي بَاكِسْتَانَ. | La langue ourdoue est répandue au Pakistan.
ar:geographie:afghanistan | أَفْغَانِسْتَانُ | Afghanistan | n | A2 | afghānistān | - | أَفْغَانِسْتَانُ بَلَدٌ جَبَلِيٌّ فِي آسِيَا. | L'Afghanistan est un pays montagneux d'Asie.
ar:geographie:indunisiya | إِنْدُونِيسِيَا | Indonésie | n | A2 | indūnīsiyā | - | فِي إِنْدُونِيسِيَا مَسَاجِدُ كَثِيرَةٌ وَجُزُرٌ جَمِيلَةٌ. | En Indonésie, il y a beaucoup de mosquées et de belles îles.
ar:geographie:nijiriya | نِيجِيرِيَا | Nigeria | n | A2 | nījīriyā | - | نِيجِيرِيَا أَكْثَرُ بُلْدَانِ إِفْرِيقِيَا سُكَّانًا. | Le Nigeria est le pays le plus peuplé d'Afrique.
ar:geographie:ithyubiya | إِثْيُوبِيَا | Éthiopie | n | A2 | ithyūbiyā | - | تَشْتَهِرُ إِثْيُوبِيَا بِالْبُنِّ. | L'Éthiopie est connue pour son café.
ar:geographie:kulumbiya | كُولُومْبِيَا | Colombie | n | A2 | kūlūmbiyā | - | يُزْرَعُ الْبُنُّ فِي كُولُومْبِيَا. | Le café est cultivé en Colombie.
ar:geographie:kuba | كُوبَا | Cuba | n | A2 | kūbā | - | كُوبَا جَزِيرَةٌ فِي الْبَحْرِ الْكَارِيبِيِّ. | Cuba est une île de la mer des Caraïbes.
ar:geographie:tashili | تَشِيلِي | Chili | n | A2 | tashīlī | - | تَمْتَدُّ تَشِيلِي عَلَى سَاحِلِ الْمُحِيطِ الْهَادِئِ. | Le Chili s'étend le long de la côte de l'océan Pacifique.
ar:geographie:biru | بِيرُو | Pérou | n | A2 | bīrū | - | تَقَعُ بِيرُو فِي أَمْرِيكَا الْجَنُوبِيَّةِ. | Le Pérou se trouve en Amérique du Sud.
ar:geographie:ukraniya | أُوكْرَانِيَا | Ukraine | n | A2 | ūkrāniyā | - | تَشْتَهِرُ أُوكْرَانِيَا بِحُقُولِ الْقَمْحِ الْوَاسِعَةِ. | L'Ukraine est connue pour ses vastes champs de blé.
ar:geographie:rumaniya | رُومَانِيَا | Roumanie | n | A2 | rūmāniyā | - | تَقَعُ رُومَانِيَا عَلَى الْبَحْرِ الْأَسْوَدِ. | La Roumanie est située sur la mer Noire.
ar:geographie:finlanda | فِنْلَنْدَا | Finlande | n | A2 | finlandā | - | فِي فِنْلَنْدَا بُحَيْرَاتٌ كَثِيرَةٌ وَشِتَاءٌ طَوِيلٌ. | En Finlande, il y a beaucoup de lacs et un long hiver.
ar:geographie:al-majar | الْمَجَرُ | Hongrie | n | A2 | al-majar | - | عَاصِمَةُ الْمَجَرِ تَقَعُ عَلَى نَهْرِ الدَّانُوبِ. | La capitale de la Hongrie est située sur le Danube.
ar:geographie:kuriya | كُورِيَا | Corée | n | A2 | kūriyā | - | تَنْقَسِمُ كُورِيَا إِلَى دَوْلَتَيْنِ. | La Corée est divisée en deux États.
ar:geographie:fitnam | فِيتْنَامُ | Viêt Nam | n | A2 | fītnām | - | تَزْرَعُ فِيتْنَامُ الْأَرُزَّ بِكَثْرَةٍ. | Le Viêt Nam cultive beaucoup de riz.
ar:geographie:tayland | تَايْلَنْدُ | Thaïlande | n | A2 | tāyland | - | يَزُورُ السُّيَّاحُ تَايْلَنْدَ لِشَوَاطِئِهَا الْجَمِيلَةِ. | Les touristes visitent la Thaïlande pour ses belles plages.
ar:geographie:al-filibbin | الْفِلِبِّينُ | Philippines | n | A2 | al-filibbīn | - | الْفِلِبِّينُ أَرْخَبِيلٌ كَبِيرٌ مِنَ الْجُزُرِ. | Les Philippines sont un grand archipel d'îles.
ar:geographie:albaniya | أَلْبَانِيَا | Albanie | n | A2 | albāniyā | - | أَلْبَانِيَا بَلَدٌ صَغِيرٌ فِي أُورُبَّا. | L'Albanie est un petit pays d'Europe.
ar:geographie:kathib-ramli | كَثِيبٌ رَمْلِيٌّ | dune de sable | n | A2 | kathīb ramlī | كُثْبَانٌ رَمْلِيَّةٌ | صَعِدَ السُّيَّاحُ كَثِيبًا رَمْلِيًّا عَالِيًا. | Les touristes ont escaladé une haute dune de sable.
ar:geographie:al-quds | الْقُدْسُ | Jérusalem | n | A2 | al-quds | - | الْقُدْسُ مَدِينَةٌ مُقَدَّسَةٌ عِنْدَ الْمُسْلِمِينَ. | Jérusalem est une ville sainte pour les musulmans.
ar:geographie:ghana | غَانَا | Ghana | n | A2 | ghānā | - | هُوَ مِنْ غَانَا. | Il est du Ghana.
ar:geographie:mintaqa | مِنْطَقَةٌ | région, zone | n | B1 | minṭaqa | مَنَاطِقُ | هٰذِهِ الْمِنْطَقَةُ جَبَلِيَّةٌ. | Cette région est montagneuse.
ar:geographie:waqaa | وَقَعَ | se trouver, être situé ; tomber, avoir lieu | v | B1 | waqaʿa | يَقَعُ · وُقُوعٌ | تَقَعُ الْمَدِينَةُ عَلَى الْبَحْرِ. | La ville est située au bord de la mer.
ar:geographie:sukkan | سُكَّانٌ | habitants, population | n | B1 | sukkān | - | يَزِيدُ عَدَدُ السُّكَّانِ كُلَّ سَنَةٍ. | Le nombre d'habitants augmente chaque année.
ar:geographie:muhit | مُحِيطٌ | océan ; périmètre | n | B1 | muḥīṭ | مُحِيطَاتٌ | يَقَعُ الْمَغْرِبُ عَلَى الْمُحِيطِ الْأَطْلَسِيِّ. | Le Maroc donne sur l'océan Atlantique.
ar:nature:jazira | جَزِيرَةٌ | île | n | B1 | jazīra | جُزُرٌ | نَسْكُنُ فِي جَزِيرَةٍ صَغِيرَةٍ. | Nous habitons sur une petite île.
ar:geographie:sahil | سَاحِلٌ | côte, rivage | n | B1 | sāḥil | سَوَاحِلُ | نَمْشِي عَلَى السَّاحِلِ فِي الْمَسَاءِ. | Nous marchons sur la côte le soir.
ar:geographie:munakh | مُنَاخٌ | climat | n | B1 | munākh | - | الْمُنَاخُ فِي الْجَنُوبِ حَارٌّ. | Le climat est chaud dans le sud.
ar:geographie:jughrafiya | جُغْرَافِيَا | géographie | n | B1 | jughrāfiyā | - | أُحِبُّ دَرْسَ الْجُغْرَافِيَا. | J'aime le cours de géographie.
ar:geographie:buhayra | بُحَيْرَةٌ | lac | n | B1 | buḥayra | بُحَيْرَاتٌ | سَبَحَ الْوَلَدُ فِي الْبُحَيْرَةِ. | Le garçon a nagé dans le lac.
ar:geographie:amrika | أَمْرِيكَا | Amérique | n | B1 | amrīkā | - | كَنَدَا فِي شَمَالِ أَمْرِيكَا. | Le Canada est dans le nord de l'Amérique.
ar:geographie:suriya | سُورِيَا | Syrie | n | B1 | sūriyā | - | دِمَشْقُ عَاصِمَةُ سُورِيَا. | Damas est la capitale de la Syrie.
ar:geographie:al-maghrib | الْمَغْرِبُ | Maroc, Maghreb | n | B1 | al-maghrib | - | الرِّبَاطُ عَاصِمَةُ الْمَغْرِبِ. | Rabat est la capitale du Maroc.
ar:geographie:al-jazair | الْجَزَائِرُ | Algérie | n | B1 | al-jazāʾir | - | الْجَزَائِرُ أَكْبَرُ بَلَدٍ فِي إِفْرِيقِيَا. | L'Algérie est le plus grand pays d'Afrique.
ar:geographie:tunus | تُونُسُ | Tunisie, Tunis | n | B1 | tūnus | - | تُونُسُ بَلَدٌ عَلَى الْبَحْرِ الْمُتَوَسِّطِ. | La Tunisie est un pays sur la mer Méditerranée.
ar:geographie:al-iraq | الْعِرَاقُ | Irak | n | B1 | al-ʿirāq | - | بَغْدَادُ عَاصِمَةُ الْعِرَاقِ. | Bagdad est la capitale de l'Irak.
ar:geographie:lubnan | لُبْنَانُ | Liban | n | B1 | lubnān | - | بَيْرُوتُ عَاصِمَةُ لُبْنَانَ. | Beyrouth est la capitale du Liban.
ar:geographie:filastin | فِلَسْطِينُ | Palestine | n | B1 | filasṭīn | - | الْمَسْجِدُ الْأَقْصَى فِي فِلَسْطِينَ. | La mosquée al-Aqsa se trouve en Palestine.
ar:geographie:as-suudiyya | السُّعُودِيَّةُ | Arabie saoudite | n | B1 | as-suʿūdiyya | - | مَكَّةُ الْمُكَرَّمَةُ فِي السُّعُودِيَّةِ. | La Mecque se trouve en Arabie saoudite.
ar:geographie:turkiya | تُرْكِيَا | Turquie | n | B1 | turkiyā | - | إِسْطَنْبُولُ أَكْبَرُ مَدِينَةٍ فِي تُرْكِيَا. | Istanbul est la plus grande ville de Turquie.
ar:geographie:as-sin | الصِّينُ | Chine | n | B1 | aṣ-ṣīn | - | الصِّينُ مِنْ أَكْبَرِ بُلْدَانِ الْعَالَمِ. | La Chine est l'un des plus grands pays du monde.
ar:geographie:atlas | أَطْلَسٌ | atlas | n | B1 | aṭlas | أَطَالِسُ | فَتَحَ الْوَلَدُ الْأَطْلَسَ لِيَجِدَ الْبَلَدَ. | Le garçon a ouvert l'atlas pour trouver le pays.
ar:geographie:kura-ardiyya | كُرَةٌ أَرْضِيَّةٌ | globe terrestre | n | B1 | kura arḍiyya | كُرَاتٌ أَرْضِيَّةٌ | أَدَارَتِ الْمُعَلِّمَةُ الْكُرَةَ الْأَرْضِيَّةَ أَمَامَ التَّلَامِيذِ. | L'institutrice a fait tourner le globe devant les élèves.
ar:geographie:qutb | قُطْبٌ | pôle | n | B1 | quṭb | أَقْطَابٌ | لِكُلِّ مَغْنَاطِيسٍ قُطْبَانِ مُخْتَلِفَانِ. | Chaque aimant a deux pôles différents.
ar:geographie:silsila-jabaliyya | سِلْسِلَةٌ جَبَلِيَّةٌ | chaîne de montagnes | n | B1 | silsila jabaliyya | سَلَاسِلُ جَبَلِيَّةٌ | تَمْتَدُّ سِلْسِلَةٌ جَبَلِيَّةٌ طَوِيلَةٌ شَمَالَ الْبِلَادِ. | Une longue chaîne de montagnes s'étend au nord du pays.
ar:geographie:ghaba-matira | غَابَةٌ مَطِيرَةٌ | forêt pluviale, forêt tropicale humide ; forêt tropicale | n | B1 | ghāba maṭīra | غَابَاتٌ مَطِيرَةٌ | تَنْمُو أَشْجَارٌ ضَخْمَةٌ فِي الْغَابَةِ الْمَطِيرَةِ. | De grands arbres poussent dans la forêt tropicale.
ar:geographie:madari | مَدَارِيٌّ | tropical ; orbital | adj | B1 | madārī | مَدَارِيَّةٌ | أُحِبُّ الْفَوَاكِهَ الْمَدَارِيَّةَ. | J'aime les fruits tropicaux.
ar:geographie:mintaqa-zamaniyya | مِنْطَقَةٌ زَمَنِيَّةٌ | fuseau horaire | n | B1 | minṭaqa zamaniyya | مَنَاطِقُ زَمَنِيَّةٌ | تَخْتَلِفُ السَّاعَةُ مِنْ مِنْطَقَةٍ زَمَنِيَّةٍ إِلَى أُخْرَى. | L'heure change d'un fuseau horaire à l'autre.
ar:geographie:lugha-rasmiyya | لُغَةٌ رَسْمِيَّةٌ | langue officielle | n | B1 | lugha rasmiyya | لُغَاتٌ رَسْمِيَّةٌ | الْعَرَبِيَّةُ لُغَةٌ رَسْمِيَّةٌ فِي دُوَلٍ كَثِيرَةٍ. | L'arabe est une langue officielle dans de nombreux pays.
ar:geographie:shamal-gharbi | شَمَالٌ غَرْبِيٌّ | nord-ouest | n | B1 | shamāl gharbī | - | يَمْتَدُّ الْجَبَلُ فِي الشَّمَالِ الْغَرْبِيِّ. | La montagne s'étend dans le nord-ouest.
ar:geographie:janub-sharqi | جَنُوبٌ شَرْقِيٌّ | sud-est | n | B1 | janūb sharqī | - | تَقَعُ الْغَابَةُ فِي الْجَنُوبِ الشَّرْقِيِّ. | La forêt se trouve dans le sud-est.
ar:geographie:iqlimi | إِقْلِيمِيٌّ | régional ; territorial | adj | B1 | iqlīmī | إِقْلِيمِيَّةٌ | عُقِدَ مُؤْتَمَرٌ إِقْلِيمِيٌّ فِي الْعَاصِمَةِ. | Une conférence régionale s'est tenue dans la capitale.
ar:geographie:al-bahr-al-abyad-al-mutawassit | الْبَحْرُ الْأَبْيَضُ الْمُتَوَسِّطُ | Méditerranée | n | B1 | al-baḥr al-abyaḍ al-mutawassiṭ | - | تُطِلُّ الْجَزَائِرُ عَلَى الْبَحْرِ الْأَبْيَضِ الْمُتَوَسِّطِ. | L'Algérie donne sur la Méditerranée.
ar:geographie:al-muhit-al-atlasi | الْمُحِيطُ الْأَطْلَسِيُّ | océan Atlantique, Atlantique | n | B1 | al-muḥīṭ al-aṭlasī | - | يُطِلُّ الْمَغْرِبُ عَلَى الْمُحِيطِ الْأَطْلَسِيِّ. | Le Maroc donne sur l'océan Atlantique.
ar:geographie:ash-sharq-al-awsat | الشَّرْقُ الْأَوْسَطُ | Moyen-Orient | n | B1 | ash-sharq al-awsaṭ | - | يَضُمُّ الشَّرْقُ الْأَوْسَطُ دُوَلًا عَرَبِيَّةً كَثِيرَةً. | Le Moyen-Orient compte de nombreux pays arabes.
ar:geographie:uqyanusiya | أُوقْيَانُوسِيَا | Océanie | n | B1 | ūqyānūsiyā | - | أُوقْيَانُوسِيَا مِنْطَقَةٌ تَضُمُّ جَزَائِرَ كَثِيرَةً. | L'Océanie est une région qui compte de nombreuses îles.
ar:geographie:al-qarra-al-qutbiyya-al-janubiyya | الْقَارَّةُ الْقُطْبِيَّةُ الْجَنُوبِيَّةُ | Antarctique | n | B1 | al-qārra al-quṭbiyya al-janūbiyya | - | الْقَارَّةُ الْقُطْبِيَّةُ الْجَنُوبِيَّةُ مُغَطَّاةٌ بِالْجَلِيدِ. | L'Antarctique est recouvert de glace.
ar:geographie:waylz | وَيْلْزُ | pays de Galles | n | B1 | waylz | - | وَيْلْزُ جُزْءٌ مِنَ الْمَمْلَكَةِ الْمُتَّحِدَةِ. | Le pays de Galles fait partie du Royaume-Uni.
ar:geographie:as-sinighal | السِّنِغَالُ | Sénégal | n | B1 | as-sinighāl | - | دَاكَارُ عَاصِمَةُ السِّنِغَالِ. | Dakar est la capitale du Sénégal.
ar:geographie:al-urdunn | الْأُرْدُنُّ | Jordanie | n | B1 | al-urdunn | - | عَمَّانُ هِيَ عَاصِمَةُ الْأُرْدُنِّ. | Amman est la capitale de la Jordanie.
ar:geographie:maliziya | مَالِيزِيَا | Malaisie | n | B1 | māliziyā | - | مَالِيزِيَا بَلَدٌ مُسْلِمٌ فِي جَنُوبِ شَرْقِ آسِيَا. | La Malaisie est un pays musulman d'Asie du Sud-Est.
ar:geographie:mali | مَالِي | Mali | n | B1 | mālī | - | مَالِي بَلَدٌ غَيْرُ سَاحِلِيٍّ فِي غَرْبِ إِفْرِيقِيَا. | Le Mali est un pays sans accès à la mer, en Afrique de l'Ouest.
ar:geographie:janub-ifriqiya | جَنُوبُ إِفْرِيقِيَا | Afrique du Sud | n | B1 | janūb ifrīqiyā | - | تَقَعُ جَنُوبُ إِفْرِيقِيَا فِي أَقْصَى جَنُوبِ الْقَارَّةِ. | L'Afrique du Sud est située à l'extrême sud du continent.
ar:geographie:as-sahra-al-kubra | الصَّحْرَاءُ الْكُبْرَى | Sahara | n | B1 | aṣ-ṣaḥrāʾ al-kubrā | - | الصَّحْرَاءُ الْكُبْرَى أَكْبَرُ صَحْرَاءَ حَارَّةٍ فِي الْعَالَمِ. | Le Sahara est le plus grand désert chaud du monde.
ar:geographie:an-nil | النِّيلُ | Nil | n | B1 | an-nīl | - | يَجْرِي النِّيلُ مِنَ الْجَنُوبِ إِلَى الشَّمَالِ. | Le Nil coule du sud vers le nord.
ar:geographie:jibal-al-alb | جِبَالُ الْأَلْبِ | Alpes | n | B1 | jibāl al-alb | - | تُغَطِّي الثُّلُوجُ جِبَالَ الْأَلْبِ فِي الشِّتَاءِ. | La neige recouvre les Alpes en hiver.
ar:geographie:al-muhit-al-hindi | الْمُحِيطُ الْهِنْدِيُّ | océan Indien | n | B1 | al-muḥīṭ al-hindī | - | الْمُحِيطُ الْهِنْدِيُّ دَافِئٌ وَوَاسِعٌ. | L'océan Indien est chaud et vaste.
ar:geographie:al-bahr-al-ahmar | الْبَحْرُ الْأَحْمَرُ | mer Rouge | n | B1 | al-baḥr al-aḥmar | - | يَقَعُ الْبَحْرُ الْأَحْمَرُ بَيْنَ مِصْرَ وَالسُّعُودِيَّةِ. | La mer Rouge se trouve entre l'Égypte et l'Arabie saoudite.
ar:geographie:al-bahr-al-mayyit | الْبَحْرُ الْمَيِّتُ | mer Morte | n | B1 | al-baḥr al-mayyit | - | مَاءُ الْبَحْرِ الْمَيِّتِ شَدِيدُ الْمُلُوحَةِ. | L'eau de la mer Morte est extrêmement salée.
ar:geographie:al-bahr-al-aswad | الْبَحْرُ الْأَسْوَدُ | mer Noire | n | B1 | al-baḥr al-aswad | - | تُطِلُّ تُرْكِيَا عَلَى الْبَحْرِ الْأَسْوَدِ. | La Turquie donne sur la mer Noire.
ar:geographie:bahr-ash-shamal | بَحْرُ الشَّمَالِ | mer du Nord | n | B1 | baḥr ash-shamāl | - | بَحْرُ الشَّمَالِ بَارِدٌ وَعَاصِفٌ. | La mer du Nord est froide et agitée.
ar:geographie:jibal-al-biranis | جِبَالُ الْبِرَانِسِ | Pyrénées | n | B1 | jibāl al-birānis | - | تَفْصِلُ جِبَالُ الْبِرَانِسِ فَرَنْسَا عَنْ إِسْبَانِيَا. | Les Pyrénées séparent la France de l'Espagne.
ar:geographie:al-amazun | الْأَمَازُونُ | Amazone, Amazonie | n | B1 | al-amāzūn | - | الْأَمَازُونُ نَهْرٌ ضَخْمٌ فِي أَمْرِيكَا الْجَنُوبِيَّةِ. | L'Amazone est un immense fleuve d'Amérique du Sud.
ar:geographie:al-luwar | اللُّوَارُ | Loire | n | B1 | al-luwār | - | اللُّوَارُ أَطْوَلُ نَهْرٍ فِي فَرَنْسَا. | La Loire est le plus long fleuve de France.
ar:geographie:janub-sharq-asiya | جَنُوبُ شَرْقِ آسِيَا | Asie du Sud-Est | n | B1 | janūb sharq āsiyā | - | مَالِيزِيَا وَإِنْدُونِيسِيَا مِنْ بُلْدَانِ جَنُوبِ شَرْقِ آسِيَا. | La Malaisie et l'Indonésie sont des pays d'Asie du Sud-Est.
ar:geographie:amrika-al-latiniyya | أَمْرِيكَا اللَّاتِينِيَّةُ | Amérique latine | n | B1 | amrīkā al-lātīniyya | - | يَتَكَلَّمُ أَهْلُ أَمْرِيكَا اللَّاتِينِيَّةِ الْإِسْبَانِيَّةَ وَالْبُرْتُغَالِيَّةَ. | Les habitants d'Amérique latine parlent espagnol et portugais.
ar:geographie:amrika-al-wusta | أَمْرِيكَا الْوُسْطَى | Amérique centrale | n | B1 | amrīkā al-wusṭā | - | تَقَعُ أَمْرِيكَا الْوُسْطَى بَيْنَ الْمُكْسِيكِ وَأَمْرِيكَا الْجَنُوبِيَّةِ. | L'Amérique centrale est située entre le Mexique et l'Amérique du Sud.
ar:geographie:juzur-al-karib | جُزُرُ الْكَارِيبِ | Caraïbes, îles des Caraïbes | n | B1 | juzur al-kārīb | - | يَقْضِي السُّيَّاحُ عُطْلَتَهُمْ فِي جُزُرِ الْكَارِيبِ. | Les touristes passent leurs vacances dans les Caraïbes.
ar:geographie:iskandinafiya | إِسْكَنْدِنَافِيَا | Scandinavie | n | B1 | iskandināfiyā | - | السُّوَيْدُ وَالنَّرْوِيجُ مِنْ دُوَلِ إِسْكَنْدِنَافِيَا. | La Suède et la Norvège sont des pays de Scandinavie.
ar:geographie:khalij | خَلِيجٌ | golfe ; baie | n | B2 | khalīj | خُلْجَانٌ | يَسْكُنُ كَثِيرٌ مِنَ النَّاسِ حَوْلَ الْخَلِيجِ. | Beaucoup de gens vivent autour du golfe.
ar:geographie:imtadda | اِمْتَدَّ | s'étendre | v | B2 | imtadda | يَمْتَدُّ · اِمْتِدَادٌ | يَمْتَدُّ النَّهْرُ مِنَ الْجَبَلِ إِلَى الْبَحْرِ. | Le fleuve s'étend de la montagne à la mer.
ar:geographie:misaha | مِسَاحَةٌ | superficie | n | B2 | misāḥa | مِسَاحَاتٌ | مِسَاحَةُ الْجَزَائِرِ كَبِيرَةٌ جِدًّا. | La superficie de l'Algérie est très grande.
ar:geographie:iqlim | إِقْلِيمٌ | province, territoire | n | B2 | iqlīm | أَقَالِيمُ | تُقَسَّمُ الدَّوْلَةُ إِلَى أَقَالِيمَ. | L'État est divisé en provinces.
ar:geographie:mujawir | مُجَاوِرٌ | voisin, limitrophe | adj | B2 | mujāwir | مُجَاوِرَةٌ · مُجَاوِرُونَ | نَزُورُ الْبَلَدَ الْمُجَاوِرَ كُلَّ صَيْفٍ. | Nous rendons visite au pays voisin chaque été.
ar:frequence:dhirwa | ذِرْوَةٌ | sommet, apogée ; point culminant | n | B2 | dhirwa | ذُرًى | وَصَلَ الْمُتَسَلِّقُونَ إِلَى ذِرْوَةِ الْجَبَلِ. | Les alpinistes sont arrivés au sommet de la montagne.
ar:geographie:madiq | مَضِيقٌ | détroit | n | B2 | maḍīq | مَضَايِقُ | يَصِلُ مَضِيقٌ ضَيِّقٌ بَيْنَ بَحْرَيْنِ. | Un détroit étroit relie deux mers.
ar:geographie:hadba | هَضْبَةٌ | plateau | n | B2 | haḍba | هِضَابٌ | تُوجَدُ هَضْبَةٌ عَالِيَةٌ فِي وَسَطِ الْبَلَدِ. | Il y a un haut plateau au centre du pays.
ar:frequence:burkan | بُرْكَانٌ | volcan | n | B2 | burkān | بَرَاكِينُ | ثَارَ الْبُرْكَانُ فَهَرَبَ السُّكَّانُ. | Le volcan est entré en éruption et les habitants ont fui.
ar:frequence:uluww | عُلُوٌّ | hauteur, élévation | n | B2 | ʿuluww | - | أَعْجَبَنِي عُلُوُّ الْبُرْجِ فِي الْمَدِينَةِ. | J'ai admiré la hauteur de la tour de la ville.
ar:geographie:jawara | جَاوَرَ | être voisin de, border | v | B2 | jāwara | يُجَاوِرُ · مُجَاوَرَةٌ | تُجَاوِرُ تُونُسُ الْجَزَائِرَ. | La Tunisie est voisine de l'Algérie.
ar:geographie:mabar-hududi | مَعْبَرٌ حُدُودِيٌّ | poste-frontière | n | B2 | maʿbar ḥudūdī | مَعَابِرُ حُدُودِيَّةٌ | أُغْلِقَ الْمَعْبَرُ الْحُدُودِيُّ لَيْلًا. | Le poste-frontière a été fermé pour la nuit.
ar:geographie:qa-al-bahr | قَاعُ الْبَحْرِ | fond marin | n | B2 | qāʿ al-baḥr | - | غَاصَ الْغَوَّاصُ إِلَى قَاعِ الْبَحْرِ. | Le plongeur est descendu au fond de la mer.
ar:geographie:khatt-al-istiwa | خَطُّ الِاسْتِوَاءِ | équateur | n | B2 | khaṭṭ al-istiwāʾ | - | الْحَرَارَةُ مُرْتَفِعَةٌ قُرْبَ خَطِّ الِاسْتِوَاءِ. | Il fait très chaud près de l'équateur.
ar:geographie:sahili | سَاحِلِيٌّ | côtier, littoral | adj | B2 | sāḥilī | سَاحِلِيَّةٌ | يَعِيشُ الصَّيَّادُ فِي مَدِينَةٍ سَاحِلِيَّةٍ. | Le pêcheur vit dans une ville côtière.
ar:geographie:jabali | جَبَلِيٌّ | montagneux | adj | B2 | jabalī | جَبَلِيَّةٌ | تَقَعُ الْقَرْيَةُ فِي مِنْطَقَةٍ جَبَلِيَّةٍ. | Le village se trouve dans une région montagneuse.
ar:geographie:majmua-irqiyya | مَجْمُوعَةٌ عِرْقِيَّةٌ | groupe ethnique | n | B2 | majmūʿa ʿirqiyya | مَجْمُوعَاتٌ عِرْقِيَّةٌ | تَعِيشُ مَجْمُوعَاتٌ عِرْقِيَّةٌ كَثِيرَةٌ فِي هٰذَا الْبَلَدِ. | De nombreux groupes ethniques vivent dans ce pays.
ar:geographie:al-alam-al-islami | الْعَالَمُ الْإِسْلَامِيُّ | monde musulman | n | B2 | al-ʿālam al-islāmī | - | يَمْتَدُّ الْعَالَمُ الْإِسْلَامِيُّ مِنَ الْمَغْرِبِ إِلَى إِنْدُونِيسِيَا. | Le monde musulman s'étend du Maroc à l'Indonésie.
ar:geographie:dawla-namiya | دَوْلَةٌ نَامِيَةٌ | pays en développement | n | B2 | dawla nāmiya | دُوَلٌ نَامِيَةٌ | تَحْتَاجُ الدُّوَلُ النَّامِيَةُ إِلَى مَدَارِسَ وَمُسْتَشْفَيَاتٍ. | Les pays en développement ont besoin d'écoles et d'hôpitaux.
ar:geographie:mustawa-sath-al-bahr | مُسْتَوَى سَطْحِ الْبَحْرِ | niveau de la mer | n | B2 | mustawā saṭḥ al-baḥr | - | تَرْتَفِعُ الْقِمَّةُ أَلْفَ مِتْرٍ فَوْقَ مُسْتَوَى سَطْحِ الْبَحْرِ. | Le sommet s'élève à mille mètres au-dessus du niveau de la mer.
ar:geographie:jughrafi | جُغْرَافِيٌّ | géographique | adj | B2 | jughrāfī | جُغْرَافِيَّةٌ | مَوْقِعُ الْبَلَدِ الْجُغْرَافِيُّ مُمَيَّزٌ. | La situation géographique du pays est remarquable.
ar:geographie:jazira-mazula | جَزِيرَةٌ مَعْزُولَةٌ | île isolée | n | B2 | jazīra maʿzūla | جُزُرٌ مَعْزُولَةٌ | يَعِيشُ فِي هٰذِهِ الْجَزِيرَةِ الْمَعْزُولَةِ نَحْوُ مِئَةِ صَيَّادٍ. | Une centaine de pêcheurs vivent sur cette île isolée.
ar:geographie:mintaqa-munakhiyya | مِنْطَقَةٌ مُنَاخِيَّةٌ | zone climatique | n | B2 | minṭaqa munākhiyya | مَنَاطِقُ مُنَاخِيَّةٌ | تَنْقَسِمُ الْأَرْضُ إِلَى مَنَاطِقَ مُنَاخِيَّةٍ مُخْتَلِفَةٍ. | La Terre se divise en différentes zones climatiques.
ar:geographie:ihtiyatiyyat | اِحْتِيَاطِيَّاتٌ | réserves (de pétrole, etc.) | n | B2 | iḥtiyāṭiyyāt | - | تَمْلِكُ الْبِلَادُ اِحْتِيَاطِيَّاتٍ كَبِيرَةً مِنَ النَّفْطِ. | Le pays possède de grandes réserves de pétrole.
ar:geographie:tayyar-bahri | تَيَّارٌ بَحْرِيٌّ | courant océanique | n | B2 | tayyār baḥrī | تَيَّارَاتٌ بَحْرِيَّةٌ | يَحْمِلُ التَّيَّارُ الْبَحْرِيُّ مِيَاهًا دَافِئَةً. | Le courant océanique transporte des eaux chaudes.
ar:geographie:mina-bahri | مِينَاءٌ بَحْرِيٌّ | port maritime | n | B2 | mīnāʾ baḥrī | مَوَانِئُ بَحْرِيَّةٌ | هٰذَا أَكْبَرُ مِينَاءٍ بَحْرِيٍّ فِي الْبِلَادِ. | C'est le plus grand port maritime du pays.
ar:geographie:judran-sakhriyya | جُدْرَانٌ صَخْرِيَّةٌ | parois rocheuses | n | B2 | judrān ṣakhriyya | - | تَسَلَّقَ الرَّجُلُ الْجُدْرَانَ الصَّخْرِيَّةَ بِحَبْلٍ. | L'homme a escaladé les parois rocheuses avec une corde.
ar:geographie:majra-an-nahr | مَجْرَى النَّهْرِ | lit de la rivière, cours d'eau | n | B2 | majrā an-nahr | مَجَارِي الْأَنْهَارِ | جَفَّ مَجْرَى النَّهْرِ فِي الصَّيْفِ. | Le lit de la rivière s'est asséché en été.
ar:geographie:masabb | مَصَبٌّ | embouchure ; estuaire | n | B2 | maṣabb | مَصَابُّ | تَقَعُ الْمَدِينَةُ عِنْدَ مَصَبِّ النَّهْرِ. | La ville se trouve à l'embouchure du fleuve.
ar:geographie:dilta | دِلْتَا | delta | n | B2 | dilta | - | تُعْتَبَرُ دِلْتَا النِّيلِ مِنْ أَخْصَبِ الْأَرَاضِي. | Le delta du Nil est l'une des terres les plus fertiles.
ar:geographie:nisf-al-kura-ash-shamali | نِصْفُ الْكُرَةِ الشَّمَالِيُّ | hémisphère nord | n | B2 | niṣf al-kura ash-shamālī | - | يَقَعُ الْمَغْرِبُ فِي نِصْفِ الْكُرَةِ الشَّمَالِيِّ. | Le Maroc se trouve dans l'hémisphère nord.
ar:geographie:nisf-al-kura-al-janubi | نِصْفُ الْكُرَةِ الْجَنُوبِيُّ | hémisphère sud | n | B2 | niṣf al-kura al-janūbī | - | الْفُصُولُ فِي نِصْفِ الْكُرَةِ الْجَنُوبِيِّ عَكْسُ الشَّمَالِ. | Les saisons de l'hémisphère sud sont inverses à celles du nord.
ar:geographie:safana | سَافَانَا | savane | n | B2 | sāfāna | - | تَعِيشُ الزَّرَافَةُ فِي السَّافَانَا الْإِفْرِيقِيَّةِ. | La girafe vit dans la savane africaine.
ar:geographie:mintaqa-madariyya | مِنْطَقَةٌ مَدَارِيَّةٌ | zone tropicale, les tropiques | n | B2 | minṭaqa madāriyya | مَنَاطِقُ مَدَارِيَّةٌ | تَكْثُرُ الْأَمْطَارُ فِي الْمَنَاطِقِ الْمَدَارِيَّةِ. | Les pluies sont nombreuses dans les zones tropicales.
ar:geographie:rafid | رَافِدٌ | affluent (d'un fleuve) | n | B2 | rāfid | رَوَافِدُ | يَصُبُّ هٰذَا الرَّافِدُ فِي النَّهْرِ الْكَبِيرِ. | Cet affluent se jette dans le grand fleuve.
ar:geographie:murtafaat | مُرْتَفَعَاتٌ | hauteurs, terres élevées ; hautes terres | n | B2 | murtafaʿāt | - | تَنْخَفِضُ الْحَرَارَةُ فِي الْمُرْتَفَعَاتِ. | La température baisse en altitude.
ar:geographie:ma-wara-al-bihar | مَا وَرَاءَ الْبِحَارِ | outre-mer | expr | B2 | mā warāʾ al-biḥār | - | هَاجَرَ كَثِيرٌ مِنَ الْعَرَبِ إِلَى مَا وَرَاءَ الْبِحَارِ. | Beaucoup d'Arabes ont émigré outre-mer.
ar:geographie:inzilaq-tini | اِنْزِلَاقٌ طِينِيٌّ | coulée de boue, glissement de boue | n | B2 | inzilāq ṭīnī | اِنْزِلَاقَاتٌ طِينِيَّةٌ | دَفَنَ اِنْزِلَاقٌ طِينِيٌّ عَدَدًا مِنَ الْمَنَازِلِ. | Une coulée de boue a enseveli plusieurs maisons.
ar:geographie:nahwa-ad-dakhil | نَحْوَ الدَّاخِلِ | vers l'intérieur des terres | adv | B2 | naḥwa ad-dākhil | - | اِتَّجَهَتِ الْقَافِلَةُ نَحْوَ الدَّاخِلِ بَعِيدًا عَنِ الْبَحْرِ. | La caravane s'est dirigée vers l'intérieur des terres, loin de la mer.
ar:geographie:al-himalaya | الْهِمَالَايَا | Himalaya | n | B2 | al-himālāyā | - | أَعْلَى قِمَمِ الْعَالَمِ فِي جِبَالِ الْهِمَالَايَا. | Les plus hauts sommets du monde sont dans l'Himalaya.
ar:geographie:bahr-qazwin | بَحْرُ قَزْوِينَ | mer Caspienne | n | B2 | baḥr qazwīn | - | بَحْرُ قَزْوِينَ أَكْبَرُ بُحَيْرَةٍ فِي الْعَالَمِ. | La mer Caspienne est le plus grand lac du monde.
ar:geographie:al-khalij-al-arabi | الْخَلِيجُ الْعَرَبِيُّ | Golfe arabique, golfe Persique | n | B2 | al-khalīj al-ʿarabī | - | تُطِلُّ الْكُوَيْتُ عَلَى الْخَلِيجِ الْعَرَبِيِّ. | Le Koweït donne sur le Golfe arabique.
ar:geographie:shibh-al-jazira-al-arabiyya | شِبْهُ الْجَزِيرَةِ الْعَرَبِيَّةِ | péninsule Arabique | n | B2 | shibh al-jazīra al-ʿarabiyya | - | نَزَلَ الْقُرْآنُ فِي شِبْهِ الْجَزِيرَةِ الْعَرَبِيَّةِ. | Le Coran a été révélé dans la péninsule Arabique.
ar:geographie:jibal-al-andiz | جِبَالُ الْأَنْدِيزِ | Andes | n | B2 | jibāl al-andīz | - | تَمْتَدُّ جِبَالُ الْأَنْدِيزِ فِي أَمْرِيكَا الْجَنُوبِيَّةِ. | Les Andes s'étendent en Amérique du Sud.
ar:geographie:jibal-al-atlas | جِبَالُ الْأَطْلَسِ | massif de l'Atlas | n | B2 | jibāl al-aṭlas | - | تَقَعُ جِبَالُ الْأَطْلَسِ فِي الْمَغْرِبِ وَالْجَزَائِرِ وَتُونُسَ. | L'Atlas s'étend au Maroc, en Algérie et en Tunisie.
ar:geographie:al-jibal-as-sakhriyya | الْجِبَالُ الصَّخْرِيَّةُ | montagnes Rocheuses | n | B2 | al-jibāl aṣ-ṣakhriyya | - | تَمْتَدُّ الْجِبَالُ الصَّخْرِيَّةُ فِي أَمْرِيكَا الشَّمَالِيَّةِ. | Les Rocheuses s'étendent en Amérique du Nord.
ar:geographie:al-furat | الْفُرَاتُ | Euphrate | n | B2 | al-furāt | - | يَجْرِي الْفُرَاتُ فِي سُورِيَا وَالْعِرَاقِ. | L'Euphrate coule en Syrie et en Irak.
ar:geographie:ad-danub | الدَّانُوبُ | Danube | n | B2 | ad-dānūb | - | الدَّانُوبُ نَهْرٌ طَوِيلٌ فِي أُورُبَّا. | Le Danube est un long fleuve d'Europe.
ar:geographie:ar-rayn | الرَّايْنُ | Rhin | n | B2 | ar-rāyn | - | يَجْرِي الرَّايْنُ بَيْنَ أَلْمَانِيَا وَفَرَنْسَا. | Le Rhin coule entre l'Allemagne et la France.
ar:geographie:al-misisibi | الْمِسِيسِيبِي | Mississippi | n | B2 | al-misīsībī | - | الْمِسِيسِيبِي نَهْرٌ كَبِيرٌ فِي أَمْرِيكَا. | Le Mississippi est un grand fleuve d'Amérique.
ar:geographie:ash-sharq-al-aqsa | الشَّرْقُ الْأَقْصَى | Extrême-Orient | n | B2 | ash-sharq al-aqṣā | - | الْيَابَانُ وَالصِّينُ مِنْ بُلْدَانِ الشَّرْقِ الْأَقْصَى. | Le Japon et la Chine sont des pays d'Extrême-Orient.
ar:geographie:asiya-al-wusta | آسِيَا الْوُسْطَى | Asie centrale | n | B2 | āsiyā al-wusṭā | - | كَانَتْ بُخَارَى وَسَمَرْقَنْدُ مَدِينَتَيْنِ مُهِمَّتَيْنِ فِي آسِيَا الْوُسْطَى. | Boukhara et Samarcande étaient deux villes importantes d'Asie centrale.
ar:geographie:al-balqan | الْبَلْقَانُ | les Balkans | n | B2 | al-balqān | - | تَقَعُ أَلْبَانِيَا فِي مِنْطَقَةِ الْبَلْقَانِ. | L'Albanie se trouve dans la région des Balkans.
ar:geographie:bilad-ar-rafidayn | بِلَادُ الرَّافِدَيْنِ | Mésopotamie | n | B2 | bilād ar-rāfidayn | - | نَشَأَتْ حَضَارَاتٌ قَدِيمَةٌ فِي بِلَادِ الرَّافِدَيْنِ. | De anciennes civilisations sont nées en Mésopotamie.
ar:geographie:shibh-al-jazira-al-ibiriyya | شِبْهُ الْجَزِيرَةِ الْإِيبِيرِيَّةِ | péninsule Ibérique | n | B2 | shibh al-jazīra al-ībīriyya | - | تَقَعُ إِسْبَانِيَا وَالْبُرْتُغَالُ فِي شِبْهِ الْجَزِيرَةِ الْإِيبِيرِيَّةِ. | L'Espagne et le Portugal se trouvent dans la péninsule Ibérique.
ar:geographie:al-juzur-al-baritaniyya | الْجُزُرُ الْبَرِيطَانِيَّةُ | îles Britanniques | n | B2 | al-juzur al-barīṭāniyya | - | تَضُمُّ الْجُزُرُ الْبَرِيطَانِيَّةُ إِنْجِلْتِرَا وَإِيرْلَنْدَا. | Les îles Britanniques comprennent l'Angleterre et l'Irlande.
ar:geographie:tawqit-alami | تَوْقِيتٌ عَالَمِيٌّ | heure universelle (GMT) | n | B2 | tawqīt ʿālamī | - | ضَبَطَ الْعُلَمَاءُ السَّاعَاتِ عَلَى التَّوْقِيتِ الْعَالَمِيِّ. | Les scientifiques ont réglé les horloges sur l'heure universelle.
ar:geographie:shati-buhayra | شَاطِئُ بُحَيْرَةٍ | rive d'un lac, bord du lac | n | B2 | shāṭiʾ buḥayra | - | جَلَسْنَا عَلَى شَاطِئِ بُحَيْرَةٍ هَادِئَةٍ. | Nous nous sommes assis au bord d'un lac paisible.
ar:geographie:mawja-atiya | مَوْجَةٌ عَاتِيَةٌ | vague géante, vague déferlante | n | B2 | mawja ʿātiya | مَوْجَاتٌ عَاتِيَةٌ | ضَرَبَتْ مَوْجَةٌ عَاتِيَةٌ سَاحِلَ الْمَدِينَةِ. | Une vague géante a frappé la côte de la ville.
ar:frequence:dahl | ضَحْلٌ | peu profond | adj | C1 | ḍaḥl | ضَحْلَةٌ · ضِحَالٌ | النَّهْرُ ضَحْلٌ فِي الصَّيْفِ. | La rivière est peu profonde en été.
ar:frequence:haram-pyramide | هَرَمٌ | pyramide, vieillesse | n | C1 | haram | أَهْرَامٌ | زَارَ السُّيَّاحُ الْهَرَمَ الْكَبِيرَ. | Les touristes ont visité la grande pyramide.
ar:geographie:nisf-al-kura | نِصْفُ الْكُرَةِ | hémisphère | n | C1 | niṣf al-kura | - | يَقَعُ هٰذَا الْبَلَدُ فِي نِصْفِ الْكُرَةِ الشَّمَالِيِّ. | Ce pays se trouve dans l'hémisphère nord.
ar:geographie:kathif-as-sukkan | كَثِيفُ السُّكَّانِ | densément peuplé | adj | C1 | kathīf as-sukkān | كَثِيفَةُ السُّكَّانِ | هٰذِهِ الْمِنْطَقَةُ كَثِيفَةُ السُّكَّانِ. | Cette région est densément peuplée.
ar:geographie:dawla-uzma | دَوْلَةٌ عُظْمَى | superpuissance | n | C1 | dawla ʿuẓmā | دُوَلٌ عُظْمَى | تَمْلِكُ الدَّوْلَةُ الْعُظْمَى أَقْوَى جَيْشٍ. | La superpuissance possède l'armée la plus forte.
ar:geographie:madar-as-saratan | مَدَارُ السَّرَطَانِ | tropique du Cancer | n | C1 | madār as-saraṭān | - | يَمُرُّ مَدَارُ السَّرَطَانِ بِالصَّحْرَاءِ الْكُبْرَى. | Le tropique du Cancer traverse le Grand Sahara.
ar:geographie:riyah-tijariyya | رِيَاحٌ تِجَارِيَّةٌ | alizés | n | C1 | riyāḥ tijāriyya | - | تُسَاعِدُ الرِّيَاحُ التِّجَارِيَّةُ السُّفُنَ الشِّرَاعِيَّةَ. | Les alizés aident les voiliers.
ar:geographie:sad | صَدْعٌ | faille, fissure | n | C1 | ṣadʿ | صُدُوعٌ | يَمْتَدُّ صَدْعٌ عَمِيقٌ فِي الصَّخْرِ. | Une faille profonde s'étend dans la roche.
ar:geographie:jaranit | جَرَانِيتٌ | granit | n | C1 | jarānīt | - | بُنِيَ الْجِدَارُ مِنَ الْجَرَانِيتِ. | Le mur a été construit en granit.
ar:geographie:burkani | بُرْكَانِيٌّ | volcanique | adj | C1 | burkānī | بُرْكَانِيَّةٌ | التُّرْبَةُ الْبُرْكَانِيَّةُ خَصْبَةٌ. | Le sol volcanique est fertile.
ar:geographie:mahjar | مَحْجَرٌ | carrière (de pierre) | n | C1 | maḥjar | مَحَاجِرُ | يَعْمَلُ الرَّجُلُ فِي مَحْجَرٍ لِلْحِجَارَةِ. | L'homme travaille dans une carrière de pierre.
ar:geographie:sarab | سَرَابٌ | mirage | n | C1 | sarāb | - | رَأَى الْمُسَافِرُ سَرَابًا فِي الصَّحْرَاءِ. | Le voyageur a vu un mirage dans le désert.
ar:geographie:hazza-irtidadiyya | هَزَّةٌ اِرْتِدَادِيَّةٌ | réplique sismique | n | C1 | hazza irtidādiyya | هَزَّاتٌ اِرْتِدَادِيَّةٌ | تَبِعَتِ الْهَزَّةَ الْكُبْرَى هَزَّةٌ اِرْتِدَادِيَّةٌ. | Une réplique a suivi le grand séisme.
ar:geographie:sukkan-asliyyun | سُكَّانٌ أَصْلِيُّونَ | populations autochtones | n | C1 | sukkān aṣliyyūn | - | يُدَافِعُ السُّكَّانُ الْأَصْلِيُّونَ عَنْ أَرْضِهِمْ. | Les populations autochtones défendent leur terre.
ar:geographie:khatt-al-kafaf | خَطُّ الْكَفَافِ | courbe de niveau | n | C1 | khaṭṭ al-kafāf | خُطُوطُ الْكَفَافِ | تُبَيِّنُ خُطُوطُ الْكَفَافِ اِرْتِفَاعَ الْأَرْضِ عَلَى الْخَرِيطَةِ. | Les courbes de niveau indiquent l'altitude du terrain sur la carte.
ar:geographie:tundra | تُنْدْرَا | toundra | n | C1 | tundrā | - | تُغَطِّي التُّنْدْرَا شَمَالَ رُوسِيَا وَكَنَدَا. | La toundra recouvre le nord de la Russie et du Canada.
ar:geographie:ghayr-sahili | غَيْرُ سَاحِلِيٍّ | enclavé, sans accès à la mer | adj | C1 | ghayr sāḥilī | غَيْرُ سَاحِلِيَّةٍ | سُوِيسْرَا بَلَدٌ غَيْرُ سَاحِلِيٍّ فِي وَسَطِ أُورُبَّا. | La Suisse est un pays enclavé au centre de l'Europe.
ar:geographie:ras-bahri | رَأْسٌ بَحْرِيٌّ | cap (avancée de terre dans la mer) | n | C1 | raʾs baḥrī | رُؤُوسٌ بَحْرِيَّةٌ | مَرَّتِ السَّفِينَةُ بِرَأْسٍ بَحْرِيٍّ صَخْرِيٍّ. | Le navire est passé devant un cap rocheux.
ar:geographie:fiyurd | فِيُورْدٌ | fjord | n | C1 | fiyūrd | فِيُورْدَاتٌ | تُوجَدُ فِيُورْدَاتٌ جَمِيلَةٌ فِي النَّرْوِيجِ. | Il y a de beaux fjords en Norvège.
ar:geographie:kathafa-sukkaniyya | كَثَافَةٌ سُكَّانِيَّةٌ | densité de population | n | C1 | kathāfa sukkāniyya | - | الْكَثَافَةُ السُّكَّانِيَّةُ عَالِيَةٌ فِي الْمُدُنِ الْكُبْرَى. | La densité de population est élevée dans les grandes villes.
ar:geographie:qalil-as-sukkan | قَلِيلُ السُّكَّانِ | peu peuplé | adj | C1 | qalīl as-sukkān | قَلِيلَةُ السُّكَّانِ | الصَّحْرَاءُ مِنْطَقَةٌ قَلِيلَةُ السُّكَّانِ. | Le désert est une région peu peuplée.
ar:geographie:ash-sharq-al-adna | الشَّرْقُ الْأَدْنَى | Proche-Orient | n | C1 | ash-sharq al-adnā | - | يَضُمُّ الشَّرْقُ الْأَدْنَى مِصْرَ وَسُورِيَا وَلُبْنَانَ. | Le Proche-Orient comprend l'Égypte, la Syrie et le Liban.
ar:geographie:ifriqiya-januba-as-sahra | إِفْرِيقِيَا جَنُوبَ الصَّحْرَاءِ | Afrique subsaharienne | n | C1 | ifrīqiyā janūba aṣ-ṣaḥrāʾ | - | تَعِيشُ فِي إِفْرِيقِيَا جَنُوبَ الصَّحْرَاءِ شُعُوبٌ كَثِيرَةٌ. | De nombreux peuples vivent en Afrique subsaharienne.
ar:geographie:bilad-ash-sham | بِلَادُ الشَّامِ | le Levant | n | C1 | bilād ash-shām | - | تَضُمُّ بِلَادُ الشَّامِ سُورِيَا وَلُبْنَانَ وَالْأُرْدُنَّ وَفِلَسْطِينَ. | Le Levant comprend la Syrie, le Liban, la Jordanie et la Palestine.
ar:geographie:mawarid-madiniyya | مَوَارِدُ مَعْدِنِيَّةٌ | ressources minérales | n | C1 | mawārid maʿdiniyya | - | تَمْلِكُ الْبِلَادُ مَوَارِدَ مَعْدِنِيَّةً كَثِيرَةً. | Le pays possède de nombreuses ressources minérales.
ar:geographie:tayyar-al-khalij | تَيَّارُ الْخَلِيجِ | Gulf Stream (courant du Golfe) | n | C1 | tayyār al-khalīj | - | يَجْلِبُ تَيَّارُ الْخَلِيجِ مِيَاهًا دَافِئَةً إِلَى أُورُبَّا. | Le Gulf Stream apporte des eaux chaudes jusqu'en Europe.
ar:geographie:safiha-tiktuniyya | صَفِيحَةٌ تِكْتُونِيَّةٌ | plaque tectonique | n | C1 | ṣafīḥa tiktūniyya | صَفَائِحُ تِكْتُونِيَّةٌ | تَتَحَرَّكُ الصَّفَائِحُ التِّكْتُونِيَّةُ بِبُطْءٍ. | Les plaques tectoniques bougent lentement.
ar:geographie:khatt-sad | خَطُّ صَدْعٍ | ligne de faille | n | C1 | khaṭṭ ṣadʿ | خُطُوطُ صَدْعٍ | بُنِيَتِ الْمَدِينَةُ فَوْقَ خَطِّ صَدْعٍ خَطِيرٍ. | La ville a été bâtie sur une dangereuse ligne de faille.
ar:geographie:shakl-ardi | شَكْلٌ أَرْضِيٌّ | forme de relief | n | C1 | shakl arḍī | أَشْكَالٌ أَرْضِيَّةٌ | الْجَبَلُ وَالْوَادِي شَكْلَانِ أَرْضِيَّانِ. | La montagne et la vallée sont deux formes de relief.
ar:geographie:maqarr-al-hukuma | مَقَرُّ الْحُكُومَةِ | siège du gouvernement | n | C1 | maqarr al-ḥukūma | - | أَنْقَرَةُ هِيَ مَقَرُّ الْحُكُومَةِ فِي تُرْكِيَا. | Ankara est le siège du gouvernement en Turquie.
ar:geographie:rabitat-ash-shuub-al-baritaniyya | رَابِطَةُ الشُّعُوبِ الْبَرِيطَانِيَّةِ | Commonwealth | n | C1 | rābiṭat ash-shuʿūb al-barīṭāniyya | - | كَنَدَا عُضْوٌ فِي رَابِطَةِ الشُّعُوبِ الْبَرِيطَانِيَّةِ. | Le Canada est membre du Commonwealth.
ar:geographie:iqlim-ma-wara-al-bihar | إِقْلِيمُ مَا وَرَاءَ الْبِحَارِ | territoire d'outre-mer | n | C1 | iqlīm mā warāʾ al-biḥār | أَقَالِيمُ مَا وَرَاءَ الْبِحَارِ | هٰذِهِ الْجَزِيرَةُ إِقْلِيمُ مَا وَرَاءَ الْبِحَارِ لِفَرَنْسَا. | Cette île est un territoire d'outre-mer de la France.
ar:geographie:dawlat-madina | دَوْلَةُ مَدِينَةٍ | cité-État | n | C1 | dawlat madīna | دُوَلُ مُدُنٍ | كَانَتْ أَثِينَا وَإِسْبَرْطَةُ دَوْلَتَيْ مَدِينَةٍ. | Athènes et Sparte étaient deux cités-États.
ar:geographie:ard-munkhafida | أَرْضٌ مُنْخَفِضَةٌ | basses terres, plaine basse | n | C1 | arḍ munkhafiḍa | أَرَاضٍ مُنْخَفِضَةٌ | يُزْرَعُ الْأَرُزُّ فِي الْأَرَاضِي الْمُنْخَفِضَةِ. | Le riz est cultivé dans les basses terres.
ar:geographie:shibh-qarra | شِبْهُ قَارَّةٍ | sous-continent | n | C1 | shibh qārra | - | تُعَدُّ الْهِنْدُ شِبْهَ قَارَّةٍ لِاتِّسَاعِهَا. | L'Inde est considérée comme un sous-continent en raison de son étendue.
ar:geographie:sawwan | صَوَّانٌ | silex | n | C1 | ṣawwān | - | صَنَعَ الْإِنْسَانُ الْقَدِيمُ أَدَوَاتٍ مِنَ الصَّوَّانِ. | L'homme ancien a fabriqué des outils en silex.
ar:geographie:hajar-jiri | حَجَرٌ جِيرِيٌّ | calcaire, pierre calcaire | n | C1 | ḥajar jīrī | أَحْجَارٌ جِيرِيَّةٌ | بُنِيَتِ الْأَهْرَامُ مِنَ الْحَجَرِ الْجِيرِيِّ. | Les pyramides ont été bâties en pierre calcaire.
ar:geographie:marw | مَرْوٌ | quartz | n | C1 | marw | - | يَلْمَعُ الْمَرْوُ تَحْتَ أَشِعَّةِ الشَّمْسِ. | Le quartz brille sous les rayons du soleil.
ar:geographie:aqsa-al-janub | أَقْصَى الْجَنُوبِ | extrême sud, point le plus au sud | n | C1 | aqṣā al-janūb | - | يَقَعُ الْمَنْزِلُ فِي أَقْصَى الْجَنُوبِ. | La maison se trouve à l'extrême sud.
ar:geographie:khalij-saghir | خَلِيجٌ صَغِيرٌ | crique, petite baie | n | C1 | khalīj ṣaghīr | خُلْجَانٌ صَغِيرَةٌ | رَسَتِ الْقَوَارِبُ فِي خَلِيجٍ صَغِيرٍ. | Les barques ont accosté dans une petite crique.
ar:geographie:sahl-faydi | سَهْلٌ فَيْضِيٌّ | plaine inondable | n | C1 | sahl fayḍī | سُهُولٌ فَيْضِيَّةٌ | تُزْرَعُ الْحُبُوبُ فِي السَّهْلِ الْفَيْضِيِّ. | Les céréales sont cultivées dans la plaine inondable.
ar:geographie:kahf | كَهْفٌ | caverne, grotte | n | C1 | kahf | كُهُوفٌ | لَجَأَ الرَّاعِي إِلَى كَهْفٍ لِيَحْتَمِيَ مِنَ الْمَطَرِ. | Le berger s'est réfugié dans une caverne pour s'abriter de la pluie.
ar:geographie:buhayra-sahiliyya | بُحَيْرَةٌ سَاحِلِيَّةٌ | lagune | n | C1 | buḥayra sāḥiliyya | بُحَيْرَاتٌ سَاحِلِيَّةٌ | تَعِيشُ الطُّيُورُ فِي الْبُحَيْرَةِ السَّاحِلِيَّةِ. | Les oiseaux vivent dans la lagune.
ar:geographie:arkhabil | أَرْخَبِيلٌ | archipel | n | C2 | arkhabīl | أَرْخَبِيلَاتٌ | يَتَأَلَّفُ الْأَرْخَبِيلُ مِنْ مِئَاتِ الْجُزُرِ. | L'archipel se compose de centaines d'îles.
ar:geographie:tadaris | تَضَارِيسُ | relief, topographie | n | C2 | taḍārīs | - | تَتَمَيَّزُ الْبِلَادُ بِتَضَارِيسَ مُتَنَوِّعَةٍ. | Le pays se distingue par un relief varié.
ar:geographie:khatt-at-tul | خَطُّ الطُّولِ | méridien, ligne de longitude ; longitude | n | C2 | khaṭṭ aṭ-ṭūl | خُطُوطُ الطُّولِ | يُحَدِّدُ خَطُّ الطُّولِ مَوْقِعَ الْمَكَانِ شَرْقًا وَغَرْبًا. | Le méridien détermine la position d'un lieu vers l'est et vers l'ouest.
ar:geographie:istiwai | اِسْتِوَائِيٌّ | équatorial | adj | C2 | istiwāʾī | اِسْتِوَائِيَّةٌ | الْغَابَاتُ الِاسْتِوَائِيَّةُ مَلِيئَةٌ بِالْحَيَاةِ. | Les forêts équatoriales regorgent de vie.
ar:geographie:huwwa | هُوَّةٌ | gouffre, abîme | n | C2 | huwwa | - | سَقَطَ الْحَجَرُ فِي هُوَّةٍ عَمِيقَةٍ. | La pierre est tombée dans un gouffre profond.
ar:geographie:tamy | طَمْيٌ | limon, alluvions | n | C2 | ṭamy | - | يَتْرُكُ الْفَيَضَانُ طَمْيًا خَصْبًا عَلَى الْأَرْضِ. | La crue laisse un limon fertile sur la terre.
ar:geographie:rusubi | رُسُوبِيٌّ | sédimentaire | adj | C2 | rusūbī | رُسُوبِيَّةٌ | تَتَكَوَّنُ الصُّخُورُ الرُّسُوبِيَّةُ مِنْ طَبَقَاتٍ. | Les roches sédimentaires se forment en couches.
ar:geographie:khatt-al-ard | خَطُّ الْعَرْضِ | parallèle, ligne de latitude ; latitude | n | C2 | khaṭṭ al-ʿarḍ | خُطُوطُ الْعَرْضِ | تُقَاسُ الْمَسَافَةُ شَمَالًا وَجَنُوبًا بِخَطِّ الْعَرْضِ. | La distance vers le nord et le sud se mesure par la latitude.
ar:geographie:maghara | مَغَارَةٌ | grotte, caverne | n | C2 | maghāra | مَغَارَاتٌ | دَخَلَ الرَّاعِي مَغَارَةً بَارِدَةً. | Le berger est entré dans une grotte froide.
ar:geographie:kutla-qarriyya | كُتْلَةٌ قَارِّيَّةٌ | masse continentale | n | C2 | kutla qārriyya | كُتَلٌ قَارِّيَّةٌ | تَبْلُغُ الْكُتْلَةُ الْقَارِّيَّةُ فِي آسِيَا مِسَاحَةً هَائِلَةً. | La masse continentale de l'Asie atteint une superficie énorme.
ar:geographie:sahb | سَهْبٌ | steppe | n | C2 | sahb | سُهُوبٌ | تَمْتَدُّ السُّهُوبُ الْوَاسِعَةُ فِي آسِيَا الْوُسْطَى. | Les vastes steppes s'étendent en Asie centrale.
ar:geographie:dawla-musaghghara | دَوْلَةٌ مُصَغَّرَةٌ | micro-État | n | C2 | dawla muṣaghghara | دُوَلٌ مُصَغَّرَةٌ | الْفَاتِيكَانُ دَوْلَةٌ مُصَغَّرَةٌ فِي رُومَا. | Le Vatican est un micro-État situé à Rome.
ar:geographie:rawasib | رَوَاسِبُ | sédiments, dépôts | n | C2 | rawāsib | - | يَحْمِلُ النَّهْرُ رَوَاسِبَ كَثِيرَةً إِلَى الْبَحْرِ. | Le fleuve charrie de nombreux sédiments jusqu'à la mer.
ar:geographie:kutla-jalidiyya-aima | كُتْلَةٌ جَلِيدِيَّةٌ عَائِمَةٌ | plaque de glace flottante, floe | n | C2 | kutla jalīdiyya ʿāʾima | كُتَلٌ جَلِيدِيَّةٌ عَائِمَةٌ | عَاشَ الدُّبُّ الْقُطْبِيُّ عَلَى كُتْلَةٍ جَلِيدِيَّةٍ عَائِمَةٍ. | L'ours polaire a vécu sur un floe de glace flottant.
ar:geographie:maqil | مَعْقِلٌ | bastion, place forte | n | C2 | maʿqil | مَعَاقِلُ | كَانَتِ الْقَلْعَةُ مَعْقِلًا مَنِيعًا لِلْمُدَافِعِينَ. | La forteresse était un bastion imprenable pour les défenseurs.
ar:geographie:suhara | صُهَارَةٌ | magma | n | C2 | ṣuhāra | - | تَخْرُجُ الصُّهَارَةُ مِنْ فُوَّهَةِ الْبُرْكَانِ. | Le magma sort du cratère du volcan.
ar:geographie:tariq-murtafi | طَرِيقٌ مُرْتَفِعٌ | chaussée surélevée | n | C2 | ṭarīq murtafiʿ | طُرُقٌ مُرْتَفِعَةٌ | يَمُرُّ طَرِيقٌ مُرْتَفِعٌ فَوْقَ الْمُسْتَنْقَعِ. | Une chaussée surélevée traverse le marécage.
ar:geographie:rujma | رُجْمَةٌ | cairn, tas de pierres | n | C2 | rujma | رُجَمٌ | وَضَعَ الْمُتَسَلِّقُونَ رُجْمَةً عَلَى الْقِمَّةِ. | Les alpinistes ont placé un cairn au sommet.
ar:geographie:tarsim | تَرْسِيمٌ | démarcation, délimitation (des frontières) | n | C2 | tarsīm | - | اِتَّفَقَتِ الدَّوْلَتَانِ عَلَى تَرْسِيمِ الْحُدُودِ. | Les deux pays se sont accordés sur la démarcation de la frontière.
ar:geographie:nutu-sakhri | نُتُوءٌ صَخْرِيٌّ | affleurement rocheux | n | C2 | nutūʾ ṣakhrī | نُتُوءَاتٌ صَخْرِيَّةٌ | جَلَسَ الرَّاعِي عَلَى نُتُوءٍ صَخْرِيٍّ. | Le berger s'est assis sur un affleurement rocheux.
ar:geographie:mahwah | مَهْوَاةٌ | précipice, abîme | n | C2 | mahwāh | مَهَاوٍ | وَقَفَ الْمُتَسَلِّقُ عَلَى حَافَّةِ الْمَهْوَاةِ. | L'alpiniste se tenait au bord du précipice.
ar:geographie:jaz | جَزْعٌ | onyx | n | C2 | jazʿ | - | صُنِعَ هٰذَا الْخَاتَمُ مِنَ الْجَزْعِ الْأَسْوَدِ. | Cette bague est faite d'onyx noir.
ar:geographie:mika | مِيكَا | mica | n | C2 | mīkā | - | الْمِيكَا مَعْدِنٌ لَامِعٌ وَرَقِيقٌ. | Le mica est un minéral brillant et fin.
ar:geographie:sadd-turabi | سَدٌّ تُرَابِيٌّ | digue | n | C2 | sadd turābī | سُدُودٌ تُرَابِيَّةٌ | بَنَى الْفَلَّاحُونَ سَدًّا تُرَابِيًّا لِحِمَايَةِ الْحُقُولِ مِنَ الْفَيَضَانِ. | Les paysans ont bâti une digue de terre pour protéger les champs de la crue.
`,
);
