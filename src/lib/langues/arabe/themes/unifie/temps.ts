/* Le Polyglotte, vocabulaire arabe : « Le temps et le calendrier » (170 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_TEMPS = themeArUnifie(
  "temps",
  "Le temps et le calendrier",
  "Jours, mois hégiriens et grégoriens, saisons, heures, durées et mots pour situer dans le temps.",
  "Clock",
  `
ar:temps:yawm | يَوْمٌ | jour | n | A1 | yawm | أَيَّامٌ | مَا أَجْمَلَ هٰذَا الْيَوْمَ! | Quelle belle journée !
ar:temps:sana | سَنَةٌ | année, an | n | A1 | sana | سَنَوَاتٌ | دَرَسْتُ الْعَرَبِيَّةَ سَنَةً كَامِلَةً. | J'ai étudié l'arabe toute une année.
ar:temps:al-an | الْآنَ | maintenant | adv | A1 | al-ān | - | أَنَا فِي الْبَيْتِ الْآنَ. | Je suis à la maison maintenant.
ar:temps:waqt | وَقْتٌ | temps, moment | n | A1 | waqt | أَوْقَاتٌ | لَيْسَ عِنْدِي وَقْتٌ. | Je n'ai pas le temps.
ar:temps:al-yawm | الْيَوْمَ | aujourd'hui | adv | A1 | al-yawm | - | أَنَا مَشْغُولٌ الْيَوْمَ. | Je suis occupé aujourd'hui.
ar:temps:am | عَامٌ | année (calendaire) | n | A1 | ʿām | أَعْوَامٌ | كُلَّ عَامٍ نَزُورُ جَدِّي. | Chaque année, nous rendons visite à mon grand-père.
ar:temps:layl | لَيْلٌ | nuit | n | A1 | layl | - | الْقَمَرُ يَظْهَرُ فِي اللَّيْلِ. | La lune apparaît la nuit.
ar:temps:sabah | صَبَاحٌ | matin | n | A1 | ṣabāḥ | - | أَشْرَبُ الشَّايَ فِي الصَّبَاحِ. | Je bois du thé le matin.
ar:temps:shahr | شَهْرٌ | mois | n | A1 | shahr | شُهُورٌ · أَشْهُرٌ | رَمَضَانُ شَهْرٌ مُبَارَكٌ. | Ramadan est un mois béni.
ar:temps:usbu | أُسْبُوعٌ | semaine | n | A1 | usbūʿ | أَسَابِيعُ | فِي الْأُسْبُوعِ سَبْعَةُ أَيَّامٍ. | La semaine a sept jours.
ar:temps:saa | سَاعَةٌ | heure, montre ; horloge, pendule | n | A1 | sāʿa | سَاعَاتٌ | كَمِ السَّاعَةُ الْآنَ؟ | Quelle heure est-il maintenant ?
ar:frequence:bidaya | بِدَايَةٌ | début | n | A1 | bidāya | بِدَايَاتٌ | فِي بِدَايَةِ الْعَامِ نَبْدَأُ دُرُوسًا جَدِيدَةً. | Au début de l'année, nous commençons de nouveaux cours.
ar:frequence:nihaya | نِهَايَةٌ | fin | n | A1 | nihāya | نِهَايَاتٌ | نَصِلُ إِلَى الْمَدِينَةِ فِي نِهَايَةِ الْأُسْبُوعِ. | Nous arrivons en ville à la fin de la semaine.
ar:temps:fasl | فَصْلٌ | saison ; chapitre, semestre | n | A1 | faṣl | فُصُولٌ | الشِّتَاءُ فَصْلٌ بَارِدٌ. | L'hiver est une saison froide.
ar:frequence:hin | حِينٌ | moment, temps | n | A1 | ḥīn | أَحْيَانٌ | يَزُورُنَا عَمِّي مِنْ حِينٍ إِلَى آخَرَ. | Mon oncle nous rend visite de temps à autre.
ar:temps:nahar | نَهَارٌ | jour (journée, par opposition à la nuit) | n | A1 | nahār | - | نَعْمَلُ فِي النَّهَارِ. | Nous travaillons pendant la journée.
ar:temps:ghadan | غَدًا | demain | adv | A1 | ghadan | - | سَأَزُورُكَ غَدًا. | Je te rendrai visite demain.
ar:temps:ams | أَمْسِ | hier | adv | A1 | ams | - | كُنْتُ مَرِيضًا أَمْسِ. | J'étais malade hier.
ar:temps:daqiqa | دَقِيقَةٌ | minute | n | A1 | daqīqa | دَقَائِقُ | اِنْتَظَرْتُكَ خَمْسَ دَقَائِقَ. | Je t'ai attendu cinq minutes.
ar:temps:sayf | صَيْفٌ | été | n | A1 | ṣayf | أَصْيَافٌ | نَذْهَبُ إِلَى الْبَحْرِ فِي الصَّيْفِ. | Nous allons à la mer en été.
ar:temps:shita | شِتَاءٌ | hiver | n | A1 | shitāʾ | أَشْتِيَةٌ | الْجَوُّ بَارِدٌ فِي الشِّتَاءِ. | Il fait froid en hiver.
ar:temps:rabi | رَبِيعٌ | printemps | n | A1 | rabīʿ | - | الرَّبِيعُ فَصْلٌ جَمِيلٌ. | Le printemps est une belle saison.
ar:temps:masa | مَسَاءٌ | soir | n | A1 | masāʾ | أَمْسِيَةٌ | أَقْرَأُ فِي الْمَسَاءِ. | Je lis le soir.
ar:temps:al-ahad | الْأَحَدُ | dimanche | n | A1 | al-aḥad | - | الْأَحَدُ أَوَّلُ يَوْمٍ فِي الْأُسْبُوعِ. | Le dimanche est le premier jour de la semaine.
ar:temps:al-ithnayn | الِاثْنَيْنِ | lundi | n | A1 | al-ithnayn | - | أَصُومُ يَوْمَ الِاثْنَيْنِ. | Je jeûne le lundi.
ar:temps:ath-thulatha | الثُّلَاثَاءُ | mardi | n | A1 | ath-thulāthāʾ | - | نَلْتَقِي يَوْمَ الثُّلَاثَاءِ. | Nous nous retrouvons le mardi.
ar:temps:al-arbia | الْأَرْبِعَاءُ | mercredi | n | A1 | al-arbiʿāʾ | - | الْأَرْبِعَاءُ يَوْمٌ طَوِيلٌ. | Le mercredi est une longue journée.
ar:temps:al-khamis | الْخَمِيسُ | jeudi | n | A1 | al-khamīs | - | سَأُسَافِرُ يَوْمَ الْخَمِيسِ. | Je voyagerai jeudi.
ar:temps:al-jumua | الْجُمُعَةُ | vendredi | n | A1 | al-jumuʿa | - | نُصَلِّي صَلَاةَ الْجُمُعَةِ فِي الْمَسْجِدِ. | Nous faisons la prière du vendredi à la mosquée.
ar:temps:as-sabt | السَّبْتُ | samedi | n | A1 | as-sabt | - | لَا أَعْمَلُ يَوْمَ السَّبْتِ. | Je ne travaille pas le samedi.
ar:temps:kharif | خَرِيفٌ | automne | n | A1 | kharīf | - | تَسْقُطُ الْأَوْرَاقُ فِي الْخَرِيفِ. | Les feuilles tombent en automne.
ar:temps:zuhr | ظُهْرٌ | midi | n | A1 | ẓuhr | - | نَأْكُلُ الْغَدَاءَ عِنْدَ الظُّهْرِ. | Nous déjeunons à midi.
ar:temps:ramadan | رَمَضَانُ | Ramadan (9e mois) | n | A1 | ramaḍān | - | نَصُومُ فِي شَهْرِ رَمَضَانَ. | Nous jeûnons pendant le mois de Ramadan.
ar:temps:fibrayir | فِبْرَايِرُ | février | n | A1 | fibrāyir | - | فِبْرَايِرُ هُوَ أَقْصَرُ شُهُورِ السَّنَةِ. | Février est le plus court des mois de l'année.
ar:temps:maris | مَارِسُ | mars | n | A1 | māris | - | يَبْدَأُ الرَّبِيعُ فِي شَهْرِ مَارِسَ. | Le printemps commence au mois de mars.
ar:temps:mayu | مَايُو | mai | n | A1 | māyū | - | نُسَافِرُ إِلَى الْجَبَلِ فِي شَهْرِ مَايُو. | Nous voyageons à la montagne au mois de mai.
ar:temps:yunyu | يُونْيُو | juin | n | A1 | yūnyū | - | تَبْدَأُ الْعُطْلَةُ الصَّيْفِيَّةُ فِي شَهْرِ يُونْيُو. | Les vacances d'été commencent au mois de juin.
ar:temps:yulyu | يُولْيُو | juillet | n | A1 | yūlyū | - | الْجَوُّ حَارٌّ جِدًّا فِي شَهْرِ يُولْيُو. | Il fait très chaud au mois de juillet.
ar:temps:ughustus | أُغُسْطُسُ | août | n | A1 | ughusṭus | - | نَزُورُ جَدَّتِي فِي شَهْرِ أُغُسْطُسَ. | Nous rendons visite à ma grand-mère au mois d'août.
ar:temps:sibtambar | سِبْتَمْبَرُ | septembre | n | A1 | sibtambar | - | تَبْدَأُ الدِّرَاسَةُ فِي شَهْرِ سِبْتَمْبَرَ. | Les cours commencent au mois de septembre.
ar:temps:uktubar | أُكْتُوبَرُ | octobre | n | A1 | uktūbar | - | يَكُونُ الْجَوُّ لَطِيفًا فِي شَهْرِ أُكْتُوبَرَ. | Le temps est agréable au mois d'octobre.
ar:temps:nufambar | نُوفَمْبَرُ | novembre | n | A1 | nūfambar | - | تَنْزِلُ الْأَمْطَارُ كَثِيرًا فِي شَهْرِ نُوفَمْبَرَ. | Il pleut beaucoup au mois de novembre.
ar:temps:nisf-saa | نِصْفُ سَاعَةٍ | une demi-heure | expr | A1 | niṣf sāʿa | - | اِنْتَظَرْنَا الْحَافِلَةَ نِصْفَ سَاعَةٍ. | Nous avons attendu le bus une demi-heure.
ar:temps:bada-ghad | بَعْدَ غَدٍ | après-demain | expr | A1 | baʿda ghad | - | سَنَزُورُ الطَّبِيبَ بَعْدَ غَدٍ. | Nous irons voir le médecin après-demain.
ar:temps:awwala-ams | أَوَّلَ أَمْسِ | avant-hier | expr | A1 | awwala ams | - | رَأَيْتُ صَدِيقِي أَوَّلَ أَمْسِ. | J'ai vu mon ami avant-hier.
ar:temps:marratan-fi-l-usbu | مَرَّةً فِي الْأُسْبُوعِ | une fois par semaine | adv | A1 | marratan fī l-usbūʿ | - | أَزُورُ جَدِّي مَرَّةً فِي الْأُسْبُوعِ. | Je rends visite à mon grand-père une fois par semaine.
ar:temps:kami-s-saa | كَمِ السَّاعَةُ | quelle heure est-il ? | expr | A1 | kami s-sāʿa | - | عَفْوًا، كَمِ السَّاعَةُ الْآنَ؟ | Excusez-moi, quelle heure est-il maintenant ?
ar:temps:nihaya-al-usbu | نِهَايَةُ الْأُسْبُوعِ | week-end, fin de semaine | n | A1 | nihāya al-usbūʿ | - | نَزُورُ جَدَّتِي فِي نِهَايَةِ الْأُسْبُوعِ. | Nous rendons visite à ma grand-mère le week-end.
ar:temps:al-layla | اللَّيْلَةَ | ce soir, cette nuit | adv | A1 | al-layla | - | سَنَزُورُ جَدَّتِي اللَّيْلَةَ. | Nous rendrons visite à ma grand-mère ce soir.
ar:temps:al-bariha | الْبَارِحَةَ | hier soir, la nuit dernière, hier | adv | A1 | al-bāriḥa | - | نِمْتُ مُبَكِّرًا الْبَارِحَةَ. | Je me suis couché tôt hier soir.
ar:temps:hadha-as-sabah | هٰذَا الصَّبَاحَ | ce matin | expr | A1 | hādhā aṣ-ṣabāḥ | - | شَرِبْتُ الْقَهْوَةَ هٰذَا الصَّبَاحَ. | J'ai bu du café ce matin.
ar:temps:al-usbu-al-qadim | الْأُسْبُوعَ الْقَادِمَ | la semaine prochaine | expr | A1 | al-usbūʿ al-qādim | - | سَيَصِلُ وَالِدِي الْأُسْبُوعَ الْقَادِمَ. | Mon père arrivera la semaine prochaine.
ar:temps:al-usbu-al-madi | الْأُسْبُوعَ الْمَاضِيَ | la semaine dernière | expr | A1 | al-usbūʿ al-māḍī | - | زُرْتُ الْمَدِينَةَ الْأُسْبُوعَ الْمَاضِيَ. | J'ai visité la ville la semaine dernière.
ar:temps:al-am-al-madi | الْعَامَ الْمَاضِيَ | l'année dernière | expr | A1 | al-ʿām al-māḍī | - | سَافَرْنَا إِلَى الْمَغْرِبِ الْعَامَ الْمَاضِيَ. | Nous avons voyagé au Maroc l'année dernière.
ar:temps:al-am-al-qadim | الْعَامَ الْقَادِمَ | l'année prochaine | expr | A1 | al-ʿām al-qādim | - | سَأَدْرُسُ فِي الْجَامِعَةِ الْعَامَ الْقَادِمَ. | J'étudierai à l'université l'année prochaine.
ar:temps:wa-an-nisf | وَالنِّصْفُ | et demie | expr | A1 | wa-n-niṣf | - | وَصَلَ الْقِطَارُ فِي السَّاعَةِ الثَّالِثَةِ وَالنِّصْفِ. | Le train est arrivé à trois heures et demie.
ar:temps:wa-ar-rub | وَالرُّبْعُ | et quart | expr | A1 | wa-r-rubʿ | - | بَدَأَ الدَّرْسُ فِي السَّاعَةِ التَّاسِعَةِ وَالرُّبْعِ. | Le cours a commencé à neuf heures et quart.
ar:temps:illa-ruban | إِلَّا رُبْعًا | moins le quart | expr | A1 | illā rubʿan | - | السَّاعَةُ الْآنَ الْخَامِسَةُ إِلَّا رُبْعًا. | Il est maintenant cinq heures moins le quart.
ar:temps:mutaakhkhir-an | مُتَأَخِّرٌ عَنْ | en retard pour, en retard à | adj | A1 | mutaʾakhkhir ʿan | - | كَانَ الطَّالِبُ مُتَأَخِّرًا عَنِ الدَّرْسِ. | L'élève était en retard au cours.
ar:temps:daiman | دَائِمًا | toujours | adv | A2 | dāʾiman | - | أَقُومُ دَائِمًا مُبَكِّرًا. | Je me lève toujours tôt.
ar:temps:ahyanan | أَحْيَانًا | parfois | adv | A2 | aḥyānan | - | أَزُورُ جَدَّتِي أَحْيَانًا. | Je rends parfois visite à ma grand-mère.
ar:frequence:fatra | فَتْرَةٌ | période | n | A2 | fatra | فَتَرَاتٌ | مَرَّتْ فَتْرَةٌ طَوِيلَةٌ بَعْدَ سَفَرِهِ. | Une longue période s'est écoulée depuis son départ.
ar:frequence:lahza | لَحْظَةٌ | instant | n | A2 | laḥẓa | لَحَظَاتٌ | اِنْتَظِرْ لَحْظَةً مِنْ فَضْلِكَ. | Attends un instant, s'il te plaît.
ar:temps:thaniya | ثَانِيَةٌ | seconde | n | A2 | thāniya | ثَوَانٍ | الدَّقِيقَةُ سِتُّونَ ثَانِيَةً. | La minute compte soixante secondes.
ar:frequence:layla | لَيْلَةٌ | nuit, soirée | n | A2 | layla | لَيَالٍ | قَضَيْنَا لَيْلَةً جَمِيلَةً فِي الْقَرْيَةِ. | Nous avons passé une belle soirée au village.
ar:temps:asr | عَصْرٌ | après-midi, fin d'après-midi | n | A2 | ʿaṣr | - | نَلْعَبُ الْكُرَةَ بَعْدَ الْعَصْرِ. | Nous jouons au ballon en fin d'après-midi.
ar:frequence:mudda | مُدَّةٌ | durée, période | n | A2 | mudda | مُدَدٌ | قَضَيْتُ فِي الْمَدِينَةِ مُدَّةً قَصِيرَةً. | J'ai passé une courte période en ville.
ar:temps:fajr | فَجْرٌ | aube ; prière de l'aube | n | A2 | fajr | - | أَسْتَيْقِظُ قَبْلَ الْفَجْرِ. | Je me réveille avant l'aube.
ar:frequence:masa | مَسَاءً | le soir | adv | A2 | masāʾan | - | يَعُودُ أَبِي مِنَ الْعَمَلِ مَسَاءً. | Mon père rentre du travail le soir.
ar:frequence:sabah | صَبَاحًا | le matin | adv | A2 | ṣabāḥan | - | أَشْرَبُ الْقَهْوَةَ صَبَاحًا. | Je bois du café le matin.
ar:frequence:layl | لَيْلًا | de nuit | adv | A2 | laylan | - | تَظْهَرُ النُّجُومُ لَيْلًا. | Les étoiles apparaissent la nuit.
ar:frequence:yawmiyy-quotidiennement | يَوْمِيًّا | quotidiennement | adv | A2 | yawmiyyan | - | أَقْرَأُ الْقُرْآنَ يَوْمِيًّا. | Je lis le Coran quotidiennement.
ar:frequence:sanawiyy | سَنَوِيًّا | annuellement | adv | A2 | sanawiyyan | - | تُقَامُ الْمُسَابَقَةُ سَنَوِيًّا فِي الْمَدِينَةِ. | Le concours a lieu chaque année dans la ville.
ar:frequence:shahriyy | شَهْرِيًّا | mensuellement | adv | A2 | shahriyyan | - | يَقْبِضُ الْعَامِلُ أَجْرَهُ شَهْرِيًّا. | L'ouvrier touche son salaire mensuellement.
ar:frequence:intizar | اِنْتِظَارٌ | attente | n | A2 | intiẓār | - | طَالَ انْتِظَارُنَا أَمَامَ الْبَابِ. | Notre attente devant la porte s'est prolongée.
ar:frequence:intiha | اِنْتِهَاءٌ | fin, achèvement | n | A2 | intihāʾ | - | بَعْدَ انْتِهَاءِ الدَّرْسِ خَرَجْنَا إِلَى السَّاحَةِ. | Après la fin du cours, nous sommes sortis dans la cour.
ar:frequence:istimrar | اِسْتِمْرَارٌ | continuité | n | A2 | istimrār | - | نَجَاحُ الْعَمَلِ يَحْتَاجُ إِلَى الِاسْتِمْرَارِ. | La réussite du travail demande de la continuité.
ar:frequence:takhir | تَأْخِيرٌ | retard | n | A2 | taʾkhīr | - | نَعْتَذِرُ عَنِ التَّأْخِيرِ فِي الرَّدِّ. | Nous nous excusons du retard dans la réponse.
ar:temps:muharram | مُحَرَّمٌ | Muharram (1er mois hégirien) | n | A2 | muḥarram | - | مُحَرَّمٌ أَوَّلُ شُهُورِ السَّنَةِ الْهِجْرِيَّةِ. | Muharram est le premier mois de l'année hégirienne.
ar:temps:safar | صَفَرٌ | Safar (2e mois) | n | A2 | ṣafar | - | صَفَرٌ هُوَ الشَّهْرُ الثَّانِي. | Safar est le deuxième mois.
ar:temps:rabi-al-awwal | رَبِيعٌ الْأَوَّلُ | Rabi' al-awwal (3e mois) | n | A2 | rabīʿ al-awwal | - | رَبِيعٌ الْأَوَّلُ هُوَ الشَّهْرُ الثَّالِثُ. | Rabi' al-awwal est le troisième mois.
ar:temps:rabi-al-akhir | رَبِيعٌ الْآخِرُ | Rabi' al-akhir (4e mois) | n | A2 | rabīʿ al-ākhir | - | رَبِيعٌ الْآخِرُ بَعْدَ رَبِيعٍ الْأَوَّلِ. | Rabi' al-akhir vient après Rabi' al-awwal.
ar:temps:jumada-al-ula | جُمَادَى الْأُولَى | Joumada al-oula (5e mois) | n | A2 | jumādā al-ūlā | - | الشَّهْرُ الْخَامِسُ هُوَ جُمَادَى الْأُولَى. | Le cinquième mois est Joumada al-oula.
ar:temps:jumada-al-akhira | جُمَادَى الْآخِرَةُ | Joumada al-akhira (6e mois) | n | A2 | jumādā al-ākhira | - | الشَّهْرُ السَّادِسُ هُوَ جُمَادَى الْآخِرَةُ. | Le sixième mois est Joumada al-akhira.
ar:temps:rajab | رَجَبٌ | Rajab (7e mois) | n | A2 | rajab | - | رَجَبٌ مِنَ الْأَشْهُرِ الْحُرُمِ. | Rajab est l'un des mois sacrés.
ar:temps:shaban | شَعْبَانُ | Cha'ban (8e mois) | n | A2 | shaʿbān | - | يَأْتِي شَعْبَانُ قَبْلَ رَمَضَانَ. | Cha'ban vient avant Ramadan.
ar:temps:shawwal | شَوَّالٌ | Chawwal (10e mois) | n | A2 | shawwāl | - | عِيدُ الْفِطْرِ فِي شَوَّالٍ. | L'Aïd al-fitr a lieu en Chawwal.
ar:temps:dhu-al-qada | ذُو الْقَعْدَةِ | Dhou al-qa'da (11e mois) | n | A2 | dhū al-qaʿda | - | ذُو الْقَعْدَةِ مِنَ الْأَشْهُرِ الْحُرُمِ. | Dhou al-qa'da est l'un des mois sacrés.
ar:temps:dhu-al-hijja | ذُو الْحِجَّةِ | Dhou al-hijja (12e mois) | n | A2 | dhū al-ḥijja | - | الْحَجُّ فِي ذِي الْحِجَّةِ. | Le pèlerinage a lieu en Dhou al-hijja.
ar:temps:muntasaf-al-layl | مُنْتَصَفُ اللَّيْلِ | minuit | n | A2 | muntaṣaf al-layl | - | يَنَامُ الْأَطْفَالُ قَبْلَ مُنْتَصَفِ اللَّيْلِ. | Les enfants dorment avant minuit.
ar:temps:mufakkira | مُفَكِّرَةٌ | agenda, carnet de notes | n | A2 | mufakkira | مُفَكِّرَاتٌ | كَتَبْتُ الْمَوْعِدَ فِي الْمُفَكِّرَةِ. | J'ai noté le rendez-vous dans l'agenda.
ar:temps:yawm-amal | يَوْمُ عَمَلٍ | jour ouvrable, jour de semaine | n | A2 | yawm ʿamal | أَيَّامُ عَمَلٍ | الْأَحَدُ يَوْمُ عَمَلٍ فِي بَعْضِ الْبِلَادِ. | Le dimanche est un jour ouvrable dans certains pays.
ar:temps:rub-saa | رُبْعُ سَاعَةٍ | un quart d'heure | expr | A2 | rubʿ sāʿa | - | يَصِلُ الْقِطَارُ بَعْدَ رُبْعِ سَاعَةٍ. | Le train arrive dans un quart d'heure.
ar:temps:fi-hadhihi-l-ayyam | فِي هٰذِهِ الْأَيَّامِ | ces jours-ci, de nos jours | expr | A2 | fī hādhihi l-ayyām | - | الْجَوُّ بَارِدٌ فِي هٰذِهِ الْأَيَّامِ. | Il fait froid ces jours-ci.
ar:temps:tiwala-l-yawm | طِوَالَ الْيَوْمِ | toute la journée (vocalisation courante) | expr | A2 | ṭiwāla l-yawm | - | بَقِيَ أَبِي فِي الْعَمَلِ طِوَالَ الْيَوْمِ. | Mon père est resté au travail toute la journée.
ar:temps:laylan-wa-nahara | لَيْلًا وَنَهَارًا | jour et nuit | adv | A2 | laylan wa-nahārā | - | يَعْمَلُ الْمُسْعِفُونَ لَيْلًا وَنَهَارًا. | Les secouristes travaillent jour et nuit.
ar:temps:miraran-wa-takrara | مِرَارًا وَتَكْرَارًا | maintes fois, encore et encore | adv | A2 | mirāran wa-takrārā | - | طَلَبْتُ مِنْهُ الْمُسَاعَدَةَ مِرَارًا وَتَكْرَارًا. | Je lui ai demandé de l'aide maintes fois.
ar:temps:lit-taww | لِلتَّوِّ | à l'instant, tout juste | adv | A2 | lit-taww | - | وَصَلَ الضَّيْفُ لِلتَّوِّ. | L'invité est arrivé à l'instant.
ar:temps:mundhu-fatra | مُنْذُ فَتْرَةٍ | depuis un moment, il y a un moment | expr | A2 | mundhu fatra | - | لَمْ أَرَ أَخِي مُنْذُ فَتْرَةٍ. | Je n'ai pas vu mon frère depuis un moment.
ar:temps:mundhu-zaman-tawil | مُنْذُ زَمَنٍ طَوِيلٍ | depuis longtemps, il y a longtemps | expr | A2 | mundhu zaman ṭawīl | - | يَسْكُنُ جَدِّي فِي هٰذِهِ الْقَرْيَةِ مُنْذُ زَمَنٍ طَوِيلٍ. | Mon grand-père habite ce village depuis longtemps.
ar:temps:fi-ayyi-waqt | فِي أَيِّ وَقْتٍ | à tout moment, n'importe quand | adv | A2 | fī ayyi waqt | - | يُمْكِنُكَ أَنْ تَزُورَنَا فِي أَيِّ وَقْتٍ. | Tu peux nous rendre visite n'importe quand.
ar:temps:bada-daqiqa | بَعْدَ دَقِيقَةٍ | dans une minute | expr | A2 | baʿda daqīqa | - | سَأَصِلُ بَعْدَ دَقِيقَةٍ. | J'arrive dans une minute.
ar:temps:bada-lahza | بَعْدَ لَحْظَةٍ | dans un instant | expr | A2 | baʿda laḥẓa | - | سَأَعُودُ إِلَيْكَ بَعْدَ لَحْظَةٍ. | Je reviens vers toi dans un instant.
ar:temps:qabla-ayyam | قَبْلَ أَيَّامٍ | l'autre jour, il y a quelques jours | expr | A2 | qabla ayyām | - | رَأَيْتُهُ قَبْلَ أَيَّامٍ فِي السُّوقِ. | Je l'ai vu l'autre jour au marché.
ar:temps:arafa-al-waqt | عَرَفَ الْوَقْتَ | lire l'heure, savoir l'heure | expr | A2 | ʿarafa al-waqt | - | يَعْرِفُ ابْنِي الْوَقْتَ مِنَ السَّاعَةِ. | Mon fils sait lire l'heure sur l'horloge.
ar:temps:fi-ayyam-al-usbu | فِي أَيَّامِ الْأُسْبُوعِ | en semaine | expr | A2 | fī ayyām al-usbūʿ | - | أَعْمَلُ فِي أَيَّامِ الْأُسْبُوعِ فَقَطْ. | Je travaille seulement en semaine.
ar:frequence:tala | طَالَ | durer, s'allonger | v | B1 | ṭāla | يَطُولُ · طُولٌ | طَالَ اللَّيْلُ فِي الشِّتَاءِ. | La nuit s'est allongée en hiver.
ar:frequence:mawsim | مَوْسِمٌ | saison, période | n | B1 | mawsim | مَوَاسِمُ | مَوْسِمُ الْحَصَادِ قَرِيبٌ. | La saison des moissons est proche.
ar:frequence:shahriyy-mensuel | شَهْرِيٌّ | mensuel | adj | B1 | shahrī | شَهْرِيَّةٌ | أَقْبِضُ رَاتِبِي الشَّهْرِيَّ فِي آخِرِ الشَّهْرِ. | Je touche mon salaire mensuel à la fin du mois.
ar:frequence:sanawiyy-annuel | سَنَوِيٌّ | annuel | adj | B1 | sanawī | سَنَوِيَّةٌ | لَنَا عُطْلَةٌ سَنَوِيَّةٌ فِي الصَّيْفِ. | Nous avons des congés annuels en été.
ar:frequence:usbuiyy | أُسْبُوعِيٌّ | hebdomadaire | adj | B1 | usbūʿī | أُسْبُوعِيَّةٌ | نَقْرَأُ مَجَلَّةً أُسْبُوعِيَّةً. | Nous lisons une revue hebdomadaire.
ar:frequence:mutaakhkhir-en | مُتَأَخِّرٌ | en retard, tardif ; retardataire | adj | B1 | mutaʾakhkhir | مُتَأَخِّرَةٌ | وَصَلْتُ إِلَى الْعَمَلِ مُتَأَخِّرًا. | Je suis arrivé au travail en retard.
ar:frequence:lahiq-suivant | لَاحِقٌ | suivant, ultérieur | adj | B1 | lāḥiq | لَاحِقَةٌ | سَنَتَحَدَّثُ فِي وَقْتٍ لَاحِقٍ. | Nous en parlerons plus tard.
ar:frequence:muaqqat | مُؤَقَّتٌ | provisoire ; temporaire | adj | B1 | muʾaqqat | مُؤَقَّتَةٌ | هٰذَا حَلٌّ مُؤَقَّتٌ. | C'est une solution provisoire.
ar:frequence:fawriyy | فَوْرِيٌّ | immédiat | adj | B1 | fawrī | فَوْرِيَّةٌ | نَحْتَاجُ إِلَى حَلٍّ فَوْرِيٍّ. | Nous avons besoin d'une solution immédiate.
ar:frequence:mubkir | مُبْكِرٌ | précoce, tôt | adj | B1 | mubkir | مُبْكِرَةٌ · مُبْكِرُونَ | وَصَلْنَا فِي سَاعَةٍ مُبْكِرَةٍ مِنَ الصَّبَاحِ. | Nous sommes arrivés très tôt le matin.
ar:frequence:takrar | تَكْرَارٌ | répétition ; duplication | n | B1 | takrār | - | تَكْرَارُ الْكَلِمَةِ يُسَاعِدُ عَلَى حِفْظِهَا. | La répétition du mot aide à le mémoriser.
ar:frequence:tawqit | تَوْقِيتٌ | heure, horaire ; moment choisi, minutage | n | B1 | tawqīt | تَوْقِيتَاتٌ | حَدَّدَ الْمُدِيرُ تَوْقِيتَ الرِّحْلَةِ. | Le directeur a fixé l'horaire du voyage.
ar:frequence:nahar | نَهَارًا | de jour | adv | B1 | nahāran | - | نَعْمَلُ نَهَارًا وَنَرْتَاحُ لَيْلًا. | Nous travaillons le jour et nous nous reposons la nuit.
ar:frequence:zuhr | ظُهْرًا | à midi | adv | B1 | ẓuhran | - | نَتَغَدَّى ظُهْرًا فِي الْبَيْتِ. | Nous déjeunons à midi à la maison.
ar:frequence:hal-tout | حَالًا | tout de suite | adv | B1 | ḥālan | - | اِتَّصِلْ بِي حَالًا. | Appelle-moi tout de suite.
ar:frequence:bakir | بَاكِرًا | tôt | adv | B1 | bākiran | - | يَسْتَيْقِظُ أَبِي بَاكِرًا كُلَّ يَوْمٍ. | Mon père se lève tôt chaque jour.
ar:frequence:miad | مِيعَادٌ | rendez-vous, délai | n | B1 | mīʿād | مَوَاعِيدُ | وَصَلْتُ قَبْلَ الْمِيعَادِ بِسَاعَةٍ. | Je suis arrivé une heure avant le rendez-vous.
ar:frequence:dawriyy | دَوْرِيٌّ | périodique ; cyclique | adj | B1 | dawrī | دَوْرِيَّةٌ · دَوْرِيُّونَ | يُصْدِرُ الْمَعْهَدُ مَجَلَّةً دَوْرِيَّةً. | L'institut publie une revue périodique.
ar:temps:yanayir | يَنَايِرُ | janvier | n | B1 | yanāyir | - | يَنَايِرُ هُوَ الشَّهْرُ الْأَوَّلُ فِي السَّنَةِ الْمِيلَادِيَّةِ. | Janvier est le premier mois de l'année grégorienne.
ar:temps:abril | أَبْرِيلُ | avril | n | B1 | abrīl | - | فِي أَبْرِيلَ يَكْثُرُ الْمَطَرُ. | En avril, il pleut beaucoup.
ar:temps:disambar | دِيسَمْبَرُ | décembre | n | B1 | dīsambar | - | دِيسَمْبَرُ هُوَ الشَّهْرُ الْأَخِيرُ فِي السَّنَةِ. | Décembre est le dernier mois de l'année.
ar:temps:fi-athnai-dhalik | فِي أَثْنَاءِ ذٰلِكَ | pendant ce temps | adv | B1 | fī athnāʾi dhālik | - | طَبَخَتْ أُمِّي وَفِي أَثْنَاءِ ذٰلِكَ لَعِبَ الْأَوْلَادُ. | Ma mère a cuisiné et, pendant ce temps, les enfants ont joué.
ar:temps:ila-l-abad | إِلَى الْأَبَدِ | pour toujours | adv | B1 | ilā l-abad | - | سَتَبْقَى ذِكْرَاهُ فِي قَلْبِي إِلَى الْأَبَدِ. | Son souvenir restera dans mon cœur pour toujours.
ar:temps:muaqqit | مُؤَقِّتٌ | minuteur | n | B1 | muʾaqqit | مُؤَقِّتَاتٌ | ضَبَطَتْ أُمِّي الْمُؤَقِّتَ عَلَى عَشْرِ دَقَائِقَ. | Ma mère a réglé le minuteur sur dix minutes.
ar:temps:saa-ramliyya | سَاعَةٌ رَمْلِيَّةٌ | sablier | n | B1 | sāʿa ramliyya | سَاعَاتٌ رَمْلِيَّةٌ | قَلَبَ الْجَدُّ السَّاعَةَ الرَّمْلِيَّةَ عَلَى الطَّاوِلَةِ. | Le grand-père a retourné le sablier sur la table.
ar:temps:bayna-hin-wa-akhar | بَيْنَ حِينٍ وَآخَرَ | de temps en temps | adv | B1 | bayna ḥīn wa-ākhar | - | يَزُورُنَا عَمِّي بَيْنَ حِينٍ وَآخَرَ. | Mon oncle nous rend visite de temps en temps.
ar:temps:kahadd-aqsa | كَحَدٍّ أَقْصَى | au maximum, tout au plus | expr | B1 | kaḥadd aqṣā | - | سَنَصِلُ بَعْدَ سَاعَةٍ كَحَدٍّ أَقْصَى. | Nous arriverons dans une heure au maximum.
ar:temps:yawman-bada-yawm | يَوْمًا بَعْدَ يَوْمٍ | jour après jour | adv | B1 | yawman baʿda yawm | - | يَتَحَسَّنُ حَالُ الْمَرِيضِ يَوْمًا بَعْدَ يَوْمٍ. | L'état du malade s'améliore de jour en jour.
ar:temps:mina-l-ana-fa-saida | مِنَ الْآنَ فَصَاعِدًا | désormais, dorénavant | adv | B1 | mina l-āna fa-ṣāʿidā | - | سَأَسْتَيْقِظُ بَاكِرًا مِنَ الْآنَ فَصَاعِدًا. | Je me lèverai tôt dorénavant.
ar:temps:musbaqa | مُسْبَقًا | à l'avance | adv | B1 | musbaqā | - | يَجِبُ أَنْ نَحْجِزَ الْمَقَاعِدَ مُسْبَقًا. | Nous devons réserver les places à l'avance.
ar:temps:fi-l-mustaqbal-al-qarib | فِي الْمُسْتَقْبَلِ الْقَرِيبِ | dans un avenir proche | expr | B1 | fī l-mustaqbal al-qarīb | - | سَنَفْتَحُ مَتْجَرًا جَدِيدًا فِي الْمُسْتَقْبَلِ الْقَرِيبِ. | Nous ouvrirons un nouveau magasin dans un avenir proche.
ar:temps:ala-abad-taqdir | عَلَى أَبْعَدِ تَقْدِيرٍ | au plus tard | expr | B1 | ʿalā abʿad taqdīr | - | سَأُسَلِّمُ التَّقْرِيرَ يَوْمَ الْخَمِيسِ عَلَى أَبْعَدِ تَقْدِيرٍ. | Je rendrai le rapport jeudi au plus tard.
ar:temps:fi-aqrab-waqt | فِي أَقْرَبِ وَقْتٍ | au plus tôt, dès que possible | expr | B1 | fī aqrab waqt | - | سَنُجِيبُكَ فِي أَقْرَبِ وَقْتٍ. | Nous te répondrons dès que possible.
ar:temps:watira | وَتِيرَةٌ | rythme, cadence | n | B1 | watīra | وَتَائِرُ | تَسِيرُ الْأُمُورُ بِوَتِيرَةٍ سَرِيعَةٍ. | Les choses avancent à un rythme rapide.
ar:temps:tawala-al-yawm | طَوَالَ الْيَوْمِ | toute la journée (vocalisation classique) | adv | B1 | ṭawāla al-yawm | - | عَمِلْنَا طَوَالَ الْيَوْمِ. | Nous avons travaillé toute la journée.
ar:temps:fi-ayyi-lahza | فِي أَيِّ لَحْظَةٍ | d'une minute à l'autre, à tout instant | expr | B1 | fī ayyi laḥẓa | - | سَيَصِلُ الضَّيْفُ فِي أَيِّ لَحْظَةٍ. | L'invité arrivera d'une minute à l'autre.
ar:temps:istaghraqa-waqtan-tawilan | اِسْتَغْرَقَ وَقْتًا طَوِيلًا | prendre un temps fou, durer longtemps | expr | B1 | istaghraqa waqtan ṭawīlan | - | اِسْتَغْرَقَ الْإِصْلَاحُ وَقْتًا طَوِيلًا. | La réparation a pris un temps fou.
ar:frequence:mustaqbaliyy | مُسْتَقْبَلِيٌّ | futur, futuriste | adj | B2 | mustaqbalī | مُسْتَقْبَلِيَّةٌ · مُسْتَقْبَلِيُّونَ | يَرْسُمُ الْمُهَنْدِسُ مُدُنًا مُسْتَقْبَلِيَّةً. | L'ingénieur dessine des villes futuristes.
ar:frequence:muajjal | مُؤَجَّلٌ | reporté | adj | B2 | muʾajjal | مُؤَجَّلَةٌ · مُؤَجَّلُونَ | الْمَوْعِدُ مُؤَجَّلٌ إِلَى الْأُسْبُوعِ الْقَادِمِ. | Le rendez-vous est reporté à la semaine prochaine.
ar:frequence:amad | أَمَدٌ | durée, limite | n | B2 | amad | آمَادٌ | طَالَ الْأَمَدُ بَيْنَ الزِّيَارَتَيْنِ. | L'intervalle s'est allongé entre les deux visites.
ar:frequence:tamdid | تَمْدِيدٌ | prolongation | n | B2 | tamdīd | - | طَلَبَ الطَّالِبُ تَمْدِيدَ مَوْعِدِ التَّسْلِيمِ. | L'étudiant a demandé la prolongation de la date de remise.
ar:frequence:zawal | زَوَالٌ | disparition, midi | n | B2 | zawāl | - | تُصَلَّى الظُّهْرُ بَعْدَ الزَّوَالِ. | La prière du dhuhr se fait après le zénith.
ar:temps:sana-kabisa | سَنَةٌ كَبِيسَةٌ | année bissextile | n | B2 | sana kabīsa | سَنَوَاتٌ كَبِيسَةٌ | فِبْرَايِرُ فِي السَّنَةِ الْكَبِيسَةِ تِسْعَةٌ وَعِشْرُونَ يَوْمًا. | En année bissextile, février compte vingt-neuf jours.
ar:temps:taqwim-qamariyy | تَقْوِيمٌ قَمَرِيٌّ | calendrier lunaire | n | B2 | taqwīm qamarī | تَقَاوِيمُ قَمَرِيَّةٌ | يَبْدَأُ التَّقْوِيمُ الْقَمَرِيُّ الْإِسْلَامِيُّ بِالْهِجْرَةِ. | Le calendrier lunaire islamique commence avec l'hégire.
ar:temps:shahr-qamariyy | شَهْرٌ قَمَرِيٌّ | mois lunaire | n | B2 | shahr qamarī | شُهُورٌ قَمَرِيَّةٌ | الشَّهْرُ الْقَمَرِيُّ تِسْعَةٌ وَعِشْرُونَ يَوْمًا أَوْ ثَلَاثُونَ يَوْمًا. | Le mois lunaire compte vingt-neuf ou trente jours.
ar:temps:kull-saa | كُلَّ سَاعَةٍ | toutes les heures | adv | B2 | kull sāʿa | - | يَمُرُّ الْقِطَارُ بِالْمَحَطَّةِ كُلَّ سَاعَةٍ. | Le train passe à la gare toutes les heures.
ar:temps:fi-lamh-al-basar | فِي لَمْحِ الْبَصَرِ | en un clin d'œil | expr | B2 | fī lamḥ al-baṣar | - | اِخْتَفَى اللِّصُّ فِي لَمْحِ الْبَصَرِ. | Le voleur a disparu en un clin d'œil.
ar:temps:ala-madar-as-saa | عَلَى مَدَارِ السَّاعَةِ | vingt-quatre heures sur vingt-quatre | expr | B2 | ʿalā madār as-sāʿa | - | تَعْمَلُ الصَّيْدَلِيَّةُ عَلَى مَدَارِ السَّاعَةِ. | La pharmacie est ouverte vingt-quatre heures sur vingt-quatre.
ar:temps:ala-l-mada-al-qasir | عَلَى الْمَدَى الْقَصِيرِ | à court terme | expr | B2 | ʿalā l-madā al-qaṣīr | - | نُرِيدُ نَتَائِجَ عَلَى الْمَدَى الْقَصِيرِ. | Nous voulons des résultats à court terme.
ar:temps:tawqit-sayfiyy | تَوْقِيتٌ صَيْفِيٌّ | heure d'été | n | B2 | tawqīt ṣayfī | - | تُغَيِّرُ بَعْضُ الدُّوَلِ التَّوْقِيتَ الصَّيْفِيَّ كُلَّ عَامٍ. | Certains pays passent à l'heure d'été chaque année.
ar:temps:muntasaf-al-usbu | مُنْتَصَفُ الْأُسْبُوعِ | milieu de semaine | n | B2 | muntaṣaf al-usbūʿ | - | يَكُونُ الِاجْتِمَاعُ فِي مُنْتَصَفِ الْأُسْبُوعِ. | La réunion a lieu en milieu de semaine.
ar:temps:tiwala-l-am | طِوَالَ الْعَامِ | toute l'année | expr | B2 | ṭiwāla l-ʿām | - | تُزْهِرُ هٰذِهِ الشَّجَرَةُ طِوَالَ الْعَامِ. | Cet arbre fleurit toute l'année.
ar:temps:usbuan | أُسْبُوعَانِ | quinze jours, deux semaines | n | B2 | usbūʿān | - | سَأُسَافِرُ لِمُدَّةِ أُسْبُوعَيْنِ. | Je voyagerai pendant quinze jours.
ar:temps:ashiyya | عَشِيَّةٌ | soirée, veille | n | B2 | ʿashiyya | عَشَايَا | وَصَلْنَا عَشِيَّةَ الْعِيدِ. | Nous sommes arrivés la veille de la fête.
ar:frequence:zahira-plein | ظَهِيرَةٌ | plein midi | n | C1 | ẓahīra | - | اِشْتَدَّ الْحَرُّ فِي الظَّهِيرَةِ. | La chaleur est devenue intense en plein midi.
ar:frequence:ajil-futur | آجِلٌ | futur, différé | adj | C1 | ājil | آجِلَةٌ | هٰذَا دَيْنٌ آجِلٌ يُدْفَعُ بَعْدَ شَهْرٍ. | C'est une dette à terme qui se paie dans un mois.
ar:temps:alfiyya | أَلْفِيَّةٌ | millénaire | n | C1 | alfiyya | أَلْفِيَّاتٌ | بَدَأَتِ الْأَلْفِيَّةُ الثَّالِثَةُ فِي سَنَةِ أَلْفَيْنِ. | Le troisième millénaire a commencé en l'an deux mille.
ar:temps:buzugh-al-fajr | بُزُوغُ الْفَجْرِ | point du jour | n | C1 | buzūgh al-fajr | - | نَهَضْنَا عِنْدَ بُزُوغِ الْفَجْرِ. | Nous nous sommes levés au point du jour.
ar:temps:muntasaf-as-sayf | مُنْتَصَفُ الصَّيْفِ | plein été | n | C1 | muntaṣaf aṣ-ṣayf | - | تَبْلُغُ الْحَرَارَةُ ذُرْوَتَهَا فِي مُنْتَصَفِ الصَّيْفِ. | La chaleur atteint son maximum en plein été.
ar:temps:lahza-hasima | لَحْظَةٌ حَاسِمَةٌ | moment critique, instant décisif | n | C1 | laḥẓa ḥāsima | لَحَظَاتٌ حَاسِمَةٌ | جَاءَتِ اللَّحْظَةُ الْحَاسِمَةُ فِي الْمُبَارَاةِ. | Le moment décisif est arrivé dans le match.
ar:temps:inqida | اِنْقِضَاءٌ | expiration, écoulement | n | C1 | inqiḍāʾ | - | اِنْتَظَرْنَا انْقِضَاءَ الْمُهْلَةِ. | Nous avons attendu l'expiration du délai.
ar:temps:mizwala | مِزْوَلَةٌ | cadran solaire | n | C1 | mizwala | مَزَاوِلُ | تُبَيِّنُ الْمِزْوَلَةُ الْوَقْتَ بِظِلِّ الشَّمْسِ. | Le cadran solaire indique l'heure par l'ombre du soleil.
ar:temps:hulul-al-layl | حُلُولُ اللَّيْلِ | tombée de la nuit | n | C1 | ḥulūl al-layl | - | عُدْنَا إِلَى الْبَيْتِ قَبْلَ حُلُولِ اللَّيْلِ. | Nous sommes rentrés avant la tombée de la nuit.
ar:temps:adh-dhikra-al-miawiyya-ath-thaniya | الذِّكْرَى الْمِئَوِيَّةُ الثَّانِيَةُ | bicentenaire | n | C2 | adh-dhikrā al-miʾawiyya ath-thāniya | - | اِحْتَفَلَتِ الْبِلَادُ بِالذِّكْرَى الْمِئَوِيَّةِ الثَّانِيَةِ لِلِاسْتِقْلَالِ. | Le pays a fêté le bicentenaire de l'indépendance.
`,
);
