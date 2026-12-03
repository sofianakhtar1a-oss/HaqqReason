/* Le Polyglotte, vocabulaire arabe : « Les mots du Coran » (99 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_CORAN = themeArUnifie(
  "coran",
  "Les mots du Coran",
  "Des mots parmi les plus fréquents du Coran, expliqués par de courtes phrases simples.",
  "BookOpen",
  `
ar:coran:nas | نَاسٌ | gens | n | A1 | nās | - | كَثِيرٌ مِنَ النَّاسِ يُحِبُّونَ الْقِرَاءَةَ. | Beaucoup de gens aiment la lecture.
ar:coran:ard | أَرْضٌ | terre, sol | n | A1 | arḍ | أَرَاضٍ | الْفَلَّاحُ يَزْرَعُ الْأَرْضَ. | Le paysan cultive la terre.
ar:coran:yawm | يَوْمٌ | jour | n | A1 | yawm | أَيَّامٌ | هٰذَا يَوْمٌ جَمِيلٌ. | C'est une belle journée.
ar:coran:sama | سَمَاءٌ | ciel | n | A1 | samāʾ | سَمَاوَاتٌ | السَّمَاءُ صَافِيَةٌ الْيَوْمَ. | Le ciel est dégagé aujourd'hui.
ar:coran:ma | مَاءٌ | eau | n | A1 | māʾ | مِيَاهٌ | شَرِبَ الطِّفْلُ مَاءً بَارِدًا. | L'enfant a bu de l'eau fraîche.
ar:coran:kitab | كِتَابٌ | livre | n | A1 | kitāb | كُتُبٌ | هٰذَا كِتَابٌ مُفِيدٌ. | C'est un livre utile.
ar:coran:qalb | قَلْبٌ | cœur | n | A1 | qalb | قُلُوبٌ | قَلْبُ الْأُمِّ كَبِيرٌ. | Le cœur de la mère est grand.
ar:coran:qala | قَالَ | dire | v | A1 | qāla | يَقُولُ · قَوْلٌ | قَالَ الْوَلَدُ كَلِمَةً جَمِيلَةً. | Le garçon a dit un joli mot.
ar:coran:jaa | جَاءَ | venir | v | A1 | jāʾa | يَجِيءُ · مَجِيءٌ | جَاءَ الضَّيْفُ مَسَاءً. | L'invité est venu le soir.
ar:coran:kana | كَانَ | être (au passé) | v | A1 | kāna | يَكُونُ · كَوْنٌ | كَانَ الْجَوُّ جَمِيلًا. | Le temps était beau.
ar:coran:raa | رَأَى | voir | v | A1 | raʾā | يَرَى · رُؤْيَةٌ | رَأَى الطِّفْلُ الْقَمَرَ. | L'enfant a vu la lune.
ar:coran:alima | عَلِمَ | savoir | v | A2 | ʿalima | يَعْلَمُ · عِلْمٌ | عَلِمَ الطَّالِبُ الْجَوَابَ. | L'élève a su la réponse.
ar:coran:hayah | حَيَاةٌ | vie | n | A2 | ḥayāh | - | الْحَيَاةُ قَصِيرَةٌ. | La vie est courte.
ar:coran:haqq | حَقٌّ | vérité, droit | n | A2 | ḥaqq | حُقُوقٌ | قُلِ الْحَقَّ دَائِمًا. | Dis toujours la vérité.
ar:coran:rabb | رَبٌّ | seigneur, maître ; le Seigneur (Dieu) | n | A2 | rabb | أَرْبَابٌ | كُلُّ إِنْسَانٍ يَحْتَاجُ إِلَى رَبِّهِ. | Tout homme a besoin de son Seigneur.
ar:coran:khayr | خَيْرٌ | bien, bonté | n | A2 | khayr | - | فَعَلَ الرَّجُلُ خَيْرًا كَثِيرًا. | L'homme a fait beaucoup de bien.
ar:coran:mawt | مَوْتٌ | mort | n | A2 | mawt | - | الْمَوْتُ حَقٌّ. | La mort est une réalité certaine.
ar:coran:nar | نَارٌ | feu | n | A2 | nār | نِيرَانٌ | أَشْعَلَ الْوَلَدُ نَارًا صَغِيرَةً. | Le garçon a allumé un petit feu.
ar:coran:khalaqa | خَلَقَ | créer | v | A2 | khalaqa | يَخْلُقُ · خَلْقٌ | خَلَقَ اللّٰهُ الْإِنْسَانَ. | Dieu a créé l'être humain.
ar:coran:sharr | شَرٌّ | mal | n | A2 | sharr | شُرُورٌ | اِبْتَعِدْ عَنِ الشَّرِّ. | Éloigne-toi du mal.
ar:coran:aya | آيَةٌ | verset, signe | n | A2 | āya | آيَاتٌ | قَرَأَ الطَّالِبُ آيَةً طَوِيلَةً. | L'élève a lu un long verset.
ar:frequence:sura | سُورَةٌ | sourate | n | A2 | sūra | سُوَرٌ | أَحْفَظُ سُورَةَ الْفَاتِحَةِ. | Je connais par cœur la sourate al-Fātiḥa.
ar:coran:nur | نُورٌ | lumière | n | A2 | nūr | أَنْوَارٌ | نُورُ الشَّمْسِ جَمِيلٌ. | La lumière du soleil est belle.
ar:coran:amana | آمَنَ | croire, avoir foi | v | A2 | āmana | يُؤْمِنُ · إِيمَانٌ | آمَنَ الرَّجُلُ بِاللّٰهِ. | L'homme a cru en Dieu.
ar:coran:wad | وَعْدٌ | promesse | n | A2 | waʿd | وُعُودٌ | وَفَّى الرَّجُلُ بِوَعْدِهِ. | L'homme a tenu sa promesse.
ar:coran:qawm | قَوْمٌ | peuple, gens d'un même groupe | n | A2 | qawm | أَقْوَامٌ | يُحِبُّ الرَّجُلُ قَوْمَهُ. | L'homme aime son peuple.
ar:coran:ilm | عِلْمٌ | savoir, science | n | A2 | ʿilm | عُلُومٌ | يَطْلُبُ الطَّالِبُ الْعِلْمَ فِي الْمَدْرَسَةِ. | L'élève cherche le savoir à l'école.
ar:coran:rasul | رَسُولٌ | messager | n | A2 | rasūl | رُسُلٌ | وَصَلَ رَسُولُ الْمَلِكِ إِلَى الْمَدِينَةِ. | Le messager du roi est arrivé à la ville.
ar:coran:janna | جَنَّةٌ | paradis, jardin | n | A2 | janna | جَنَّاتٌ | الْمُؤْمِنُ يَرْجُو الْجَنَّةَ. | Le croyant espère le paradis.
ar:coran:shakara | شَكَرَ | remercier | v | A2 | shakara | يَشْكُرُ · شُكْرٌ | شَكَرَ الْوَلَدُ أُمَّهُ. | Le garçon a remercié sa mère.
ar:coran:sabara | صَبَرَ | être patient, endurer | v | A2 | ṣabara | يَصْبِرُ · صَبْرٌ | صَبَرَ الْمَرِيضُ عَلَى الْأَلَمِ. | Le malade a enduré la douleur avec patience.
ar:coran:ar-rahman | الرَّحْمٰنُ | Le Tout Miséricordieux (l'un des noms d'Allah) | n | A2 | ar-raḥmān | - | الرَّحْمٰنُ عَلَى الْعَرْشِ اسْتَوَى. | Le Tout Miséricordieux s'est établi sur le Trône (Coran 20:5).
ar:coran:alam | أَعْلَمُ | plus savant, qui sait mieux | adj | A2 | aʿlam | - | اللّٰهُ أَعْلَمُ بِمَا تَعْمَلُونَ. | Allah sait mieux ce que vous faites (Coran 22:68).
ar:coran:aqrab | أَقْرَبُ | plus proche | adj | A2 | aqrab | - | وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْكُمْ. | Et Nous sommes plus proches de lui que vous (Coran 56:85).
ar:coran:dar | دَارٌ | demeure, maison ; séjour | n | A2 | dār | دُورٌ · دِيَارٌ | لَهُمْ دَارُ السَّلَامِ عِنْدَ رَبِّهِمْ. | Ils auront la demeure de la paix auprès de leur Seigneur (Coran 6:127).
ar:coran:nafs | نَفْسٌ | âme, soi-même | n | B1 | nafs | نُفُوسٌ · أَنْفُسٌ | عَرَفَ الرَّجُلُ نَفْسَهُ. | L'homme s'est connu lui-même.
ar:coran:dhakara | ذَكَرَ | mentionner, rappeler | v | B1 | dhakara | يَذْكُرُ · ذِكْرٌ | ذَكَرَ الْمُعَلِّمُ دَرْسَ الْأَمْسِ. | Le maître a rappelé la leçon d'hier.
ar:coran:adl | عَدْلٌ | justice, équité | n | B1 | ʿadl | - | الْعَدْلُ أَسَاسُ الْحُكْمِ. | La justice est le fondement du pouvoir.
ar:coran:abd | عَبْدٌ | serviteur, esclave | n | B1 | ʿabd | عَبِيدٌ · عِبَادٌ | الْمُؤْمِنُ عَبْدٌ لِلّٰهِ. | Le croyant est un serviteur de Dieu.
ar:coran:adhab | عَذَابٌ | châtiment, tourment | n | B1 | ʿadhāb | - | خَافَ الرَّجُلُ مِنَ الْعَذَابِ الشَّدِيدِ. | L'homme a craint le châtiment sévère.
ar:coran:huda | هُدًى | guidance, bonne direction | n | B1 | hudā | - | يَطْلُبُ الْمُؤْمِنُ الْهُدَى مِنْ رَبِّهِ. | Le croyant demande la guidance à son Seigneur.
ar:coran:sabil | سَبِيلٌ | voie, chemin | n | B1 | sabīl | سُبُلٌ | سَلَكَ الرَّجُلُ سَبِيلَ الْخَيْرِ. | L'homme a suivi la voie du bien.
ar:coran:zalama | ظَلَمَ | être injuste, opprimer | v | B1 | ẓalama | يَظْلِمُ · ظُلْمٌ | ظَلَمَ الْحَاكِمُ النَّاسَ. | Le gouverneur a été injuste envers les gens.
ar:coran:kafara | كَفَرَ | ne pas croire ; être ingrat | v | B1 | kafara | يَكْفُرُ · كُفْرٌ | كَفَرَ الْغَنِيُّ بِنِعْمَةِ رَبِّهِ. | Le riche a été ingrat envers le bienfait de son Seigneur.
ar:coran:hada | هَدَى | guider | v | B1 | hadā | يَهْدِي · هِدَايَةٌ | هَدَى الْمُعَلِّمُ الطَّالِبَ إِلَى الطَّرِيقِ. | Le maître a guidé l'élève vers le chemin.
ar:coran:batil | بَاطِلٌ | faux, vain ; fausseté, vanité ; non valide, invalide | n | B1 | bāṭil | أَبَاطِيلُ | الْبَاطِلُ لَا يَدُومُ. | Le faux ne dure pas.
ar:coran:ajr | أَجْرٌ | récompense, salaire | n | B1 | ajr | أُجُورٌ | يَأْخُذُ الْعَامِلُ أَجْرَهُ فِي نِهَايَةِ الشَّهْرِ. | L'ouvrier reçoit son salaire à la fin du mois.
ar:coran:rahma | رَحْمَةٌ | miséricorde | n | B1 | raḥma | - | فِي قَلْبِ الْأُمِّ رَحْمَةٌ. | Il y a de la miséricorde dans le cœur de la mère.
ar:coran:arsala | أَرْسَلَ | envoyer | v | B1 | arsala | يُرْسِلُ · إِرْسَالٌ | أَرْسَلَ الْأَبُ رِسَالَةً إِلَى ابْنِهِ. | Le père a envoyé une lettre à son fils.
ar:coran:sami | سَمِيعٌ | qui entend tout, audient | adj | B1 | samīʿ | - | فَإِنَّ اللّٰهَ سَمِيعٌ عَلِيمٌ. | Allah est Audient et Omniscient (Coran 2:227).
ar:coran:qadir | قَدِيرٌ | omnipotent, capable de tout | adj | B1 | qadīr | - | وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. | Et Il est capable de toute chose (Coran 67:1).
ar:coran:aliyy | عَلِيٌّ | élevé, très haut | adj | B1 | ʿalī | عَلِيَّةٌ | وَهُوَ الْعَلِيُّ الْعَظِيمُ. | Et Il est le Très Haut, l'Immense (Coran 2:255).
ar:coran:ashadd | أَشَدُّ | plus fort, plus dur, plus intense | adj | B1 | ashadd | - | فَأَهْلَكْنَا أَشَدَّ مِنْهُمْ بَطْشًا. | Nous avons anéanti des gens plus redoutables qu'eux par leur force (Coran 43:8).
ar:coran:sawa | سَوَاءٌ | pareil, égal, indifférent | adj | B1 | sawāʾ | - | الْأَمْرَانِ عِنْدِي سَوَاءٌ. | Les deux choses sont égales pour moi.
ar:coran:wayl | وَيْلٌ | malheur, perdition | n | B1 | wayl | - | وَيْلٌ لِلْمُطَفِّفِينَ. | Malheur à ceux qui trichent sur la mesure (Coran 83:1) !
ar:coran:yawmaidhin | يَوْمَئِذٍ | ce jour-là | adv | B1 | yawmaʾidhin | - | وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ. | Ce jour-là, des visages seront radieux (Coran 75:22).
ar:coran:mubin | مُبِينٌ | clair, évident | adj | B1 | mubīn | - | بِلِسَانٍ عَرَبِيٍّ مُبِينٍ. | en une langue arabe claire (Coran 26:195).
ar:coran:ithm | إِثْمٌ | péché, faute grave | n | B1 | ithm | آثَامٌ | أَخَذَتْهُ الْعِزَّةُ بِالْإِثْمِ. | l'orgueil le pousse au péché (Coran 2:206).
ar:coran:taqwa | تَقْوَى | piété, crainte révérencielle de Dieu | n | B2 | taqwā | - | يَجْمَعُ الرَّجُلُ الصَّالِحُ بَيْنَ التَّقْوَى وَالْعِلْمِ. | L'homme vertueux allie la piété et le savoir.
ar:coran:sirat | صِرَاطٌ | chemin, voie | n | B2 | ṣirāṭ | - | سَارَ الرَّجُلُ عَلَى صِرَاطٍ مُسْتَقِيمٍ. | L'homme a marché sur un chemin droit.
ar:coran:ittaqa | اِتَّقَى | craindre Dieu, se prémunir | v | B2 | ittaqā | يَتَّقِي · اِتِّقَاءٌ | اِتَّقَى التَّاجِرُ اللّٰهَ فِي بَيْعِهِ. | Le commerçant a craint Dieu dans ses ventes.
ar:frequence:bas | بَأْسٌ | force, rigueur, violence (au combat) ; mal (« lā baʾs » : ce n'est pas grave) | n | B2 | baʾs | - | لَا بَأْسَ، سَتَشْفَى قَرِيبًا. | Ce n'est pas grave, tu guériras bientôt.
ar:frequence:bushra | بُشْرَى | bonne nouvelle | n | B2 | bushrā | بَشَائِرُ | وَصَلَتْنَا بُشْرَى سَارَّةٌ مِنَ الْبَيْتِ. | Une heureuse nouvelle nous est parvenue de la maison.
ar:frequence:bala-epreuve | بَلَاءٌ | épreuve, calamité | n | B2 | balāʾ | - | يَصْبِرُ الْمُؤْمِنُ عِنْدَ الْبَلَاءِ. | Le croyant patiente dans l'épreuve.
ar:frequence:rushd | رُشْدٌ | droiture, discernement | n | B2 | rushd | - | بَلَغَ الشَّابُّ سِنَّ الرُّشْدِ. | Le jeune homme a atteint l'âge de raison.
ar:frequence:arsh | عَرْشٌ | trône | n | B2 | ʿarsh | عُرُوشٌ | جَلَسَ الْمَلِكُ عَلَى الْعَرْشِ. | Le roi s'est assis sur le trône.
ar:frequence:ghayb | غَيْبٌ | invisible, mystère | n | B2 | ghayb | غُيُوبٌ | لَا يَعْلَمُ الْغَيْبَ إِلَّا اللّٰهُ. | Seul Dieu connaît l'invisible.
ar:frequence:lawh | لَوْحٌ | tablette, planche | n | B2 | lawḥ | أَلْوَاحٌ | كَتَبَ التِّلْمِيذُ دَرْسَهُ عَلَى لَوْحٍ خَشَبِيٍّ. | L'élève a écrit sa leçon sur une tablette en bois.
ar:frequence:mata-biens | مَتَاعٌ | biens, jouissance, marchandise | n | B2 | matāʿ | أَمْتِعَةٌ | حَمَلَ الْمُسَافِرُ مَتَاعَهُ إِلَى الْقِطَارِ. | Le voyageur a porté ses bagages jusqu'au train.
ar:frequence:bashara-bonne | بَشَارَةٌ | bonne nouvelle | n | B2 | bashāra | بَشَائِرُ | سَمِعْنَا بَشَارَةَ النَّجَاحِ. | Nous avons entendu la bonne nouvelle de la réussite.
ar:frequence:uswa | أُسْوَةٌ | exemple, modèle | n | B2 | uswa | - | لَكُمْ فِي رَسُولِ اللّٰهِ أُسْوَةٌ حَسَنَةٌ. | Vous avez dans le Messager de Dieu un bel exemple.
ar:coran:shakur | شَكُورٌ | très reconnaissant (Allah : qui récompense généreusement) | adj | B2 | shakūr | - | وَاللّٰهُ شَكُورٌ حَلِيمٌ. | Allah est Très Reconnaissant et Longanime (Coran 64:17).
ar:coran:tawwab | تَوَّابٌ | qui accueille sans cesse le repentir (Allah) ; très repentant (homme) | adj | B2 | tawwāb | تَوَّابُونَ | وَأَنَّ اللّٰهَ تَوَّابٌ حَكِيمٌ. | et qu'Allah est très prompt à accueillir le repentir, et sage (Coran 24:10).
ar:coran:hafiz | حَفِيظٌ | gardien, qui veille et préserve | adj | B2 | ḥafīẓ | - | إِنِّي حَفِيظٌ عَلِيمٌ. | Je suis un gardien avisé (Coran 12:55).
ar:coran:ahaqq | أَحَقُّ | plus en droit, plus digne | adj | B2 | aḥaqq | - | وَاللّٰهُ وَرَسُولُهُ أَحَقُّ أَنْ يُرْضُوهُ. | Allah et Son messager sont plus dignes d'être satisfaits (Coran 9:62).
ar:coran:azlam | أَظْلَمُ | plus injuste | adj | B2 | aẓlam | - | إِنَّهُمْ كَانُوا هُمْ أَظْلَمَ وَأَطْغَى. | Eux étaient plus injustes et plus rebelles (Coran 53:52).
ar:coran:ahda | أَهْدَى | mieux guidé, plus droit | adj | B2 | ahdā | - | أَعْلَمُ بِمَنْ هُوَ أَهْدَى سَبِيلًا. | sait mieux qui est le mieux guidé dans sa voie (Coran 17:84).
ar:coran:awla | أَوْلَى | plus proche, plus digne (de), prioritaire | adj | B2 | awlā | - | النَّبِيُّ أَوْلَى بِالْمُؤْمِنِينَ مِنْ أَنْفُسِهِمْ. | Le Prophète a plus de droit sur les croyants qu'ils n'en ont sur eux-mêmes (Coran 33:6).
ar:coran:naam | نَعَمٌ | bétail (chameaux, bovins, ovins) | n | B2 | naʿam | أَنْعَامٌ | وَالْأَنْعَامَ خَلَقَهَا لَكُمْ. | Et le bétail, Il l'a créé pour vous (Coran 16:5).
ar:coran:siraj | سِرَاجٌ | lampe, flambeau | n | B2 | sirāj | سُرُجٌ | وَجَعَلَ الشَّمْسَ سِرَاجًا. | et Il a fait du soleil une lampe (Coran 71:16).
ar:coran:ajmaun | أَجْمَعُونَ | tous ensemble, tous sans exception | adj | B2 | ajmaʿūn | أَجْمَعِينَ | وَجُنُودُ إِبْلِيسَ أَجْمَعُونَ. | et toutes les armées d'Iblis (Coran 26:95).
ar:coran:musamma | مُسَمًّى | fixé, déterminé (un terme fixé) | adj | B2 | musammā | - | إِلَى أَجَلٍ مُسَمًّى. | jusqu'à un terme fixé (Coran 22:33).
ar:coran:jahim | جَحِيمٌ | enfer, brasier | n | B2 | jaḥīm | - | لَتَرَوُنَّ الْجَحِيمَ. | Vous verrez certes la Fournaise (Coran 102:6) !
ar:coran:junah | جُنَاحٌ | faute, blâme (« il n'y a pas de mal à… ») | n | B2 | junāḥ | - | لَيْسَ عَلَيْكُمْ جُنَاحٌ. | Il n'y a pas de blâme sur vous (Coran 24:29).
ar:coran:makara | مَكَرَ | comploter, user de ruse | v | B2 | makara | يَمْكُرُ · مَكْرٌ | وَقَدْ مَكَرَ الَّذِينَ مِنْ قَبْلِهِمْ. | Ceux d'avant eux ont déjà comploté (Coran 13:42).
ar:coran:gharra | غَرَّ | tromper, leurrer | v | B2 | gharra | يَغُرُّ · غُرُورٌ | فَلَا تَغُرَّنَّكُمُ الْحَيَاةُ الدُّنْيَا. | Que la vie d'ici-bas ne vous trompe donc pas (Coran 35:5) !
ar:coran:bagha | بَغَى | vouloir, rechercher ; se rebeller | v | B2 | baghā | يَبْغِي · بَغْيٌ | لَا يَبْغُونَ عَنْهَا حِوَلًا. | Ils ne souhaiteront pas en changer (Coran 18:108).
ar:frequence:furqan | فُرْقَانٌ | critère de discernement | n | C1 | furqān | - | الْفُرْقَانُ اِسْمٌ مِنْ أَسْمَاءِ الْقُرْآنِ. | Al-Furqān est l'un des noms du Coran.
ar:frequence:kayd | كَيْدٌ | ruse, machination | n | C1 | kayd | كُيُودٌ | كَيْدُ الشَّيْطَانِ ضَعِيفٌ. | La ruse de Satan est faible.
ar:frequence:malakut | مَلَكُوتٌ | royaume (céleste) | n | C1 | malakūt | - | تَأَمَّلَ فِي مَلَكُوتِ السَّمَاوَاتِ وَالْأَرْضِ. | Il a médité sur le royaume des cieux et de la terre.
ar:frequence:nadhir | نَذِيرٌ | avertisseur | n | C1 | nadhīr | نُذُرٌ | كَانَ النَّبِيُّ بَشِيرًا وَنَذِيرًا. | Le Prophète était un annonciateur de bonne nouvelle et un avertisseur.
ar:frequence:nasir | نَصِيرٌ | allié, défenseur | n | C1 | naṣīr | أَنْصَارٌ | اللّٰهُ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ. | Dieu est le meilleur protecteur et le meilleur défenseur.
ar:frequence:waid | وَعِيدٌ | menace | n | C1 | waʿīd | - | لَمْ يَخَفْ مِنْ وَعِيدِ الْعَدُوِّ. | Il n'a pas craint la menace de l'ennemi.
ar:coran:ala | آلَاءٌ | bienfaits, faveurs (pluriel) | n | C1 | ālāʾ | - | فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ؟ | Lequel donc des bienfaits de votre Seigneur niez-vous, vous deux (Coran 55:13) ?
ar:coran:mala | مَلَأٌ | notables, élite (d'un peuple) | n | C1 | malaʾ | - | قَالَ الْمَلَأُ مِنْ قَوْمِهِ. | Les notables de son peuple dirent (Coran 7:60).
ar:coran:fasaqa | فَسَقَ | transgresser, s'écarter de l'obéissance | v | C1 | fasaqa | يَفْسُقُ · فِسْقٌ | فَفَسَقَ عَنْ أَمْرِ رَبِّهِ. | Il s'écarta alors de l'ordre de son Seigneur (Coran 18:50).
ar:coran:basura | بَصُرَ | voir, discerner | v | C1 | baṣura | يَبْصُرُ · بَصَرٌ | قَالَ بَصُرْتُ بِمَا لَمْ يَبْصُرُوا بِهِ. | Il dit : « J'ai vu ce qu'ils n'ont pas vu » (Coran 20:96).
ar:coran:wazara | وَزَرَ | porter (un fardeau), être chargé | v | C1 | wazara | يَزِرُ · وِزْرٌ | أَلَّا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَى. | Nul ne portera le fardeau d'autrui (Coran 53:38).
ar:coran:hamim | حَمِيمٌ | eau bouillante (de l'Enfer) | n | C1 | ḥamīm | - | يُصَبُّ مِنْ فَوْقِ رُءُوسِهِمُ الْحَمِيمُ. | L'eau bouillante sera déversée sur leurs têtes (Coran 22:19).
`,
);
