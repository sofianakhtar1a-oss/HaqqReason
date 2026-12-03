/* Le Polyglotte, vocabulaire arabe : « Santé et bien-être » (322 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_SANTE = themeArUnifie(
  "sante",
  "Santé et bien-être",
  "Maladies, douleurs, soins, médecin, hôpital, pharmacie et bien-être.",
  "HeartPulse",
  `
ar:sante:marid | مَرِيضٌ | malade | adj | A1 | marīḍ | مَرِيضَةٌ · مَرْضَى | أَخِي مَرِيضٌ الْيَوْمَ. | Mon frère est malade aujourd'hui.
ar:sante:sihha | صِحَّةٌ | santé | n | A1 | ṣiḥḥa | - | الصِّحَّةُ أَهَمُّ مِنَ الْمَالِ. | La santé est plus importante que l'argent.
ar:sante:mustashfa | مُسْتَشْفًى | hôpital | n | A1 | mustashfā | مُسْتَشْفَيَاتٌ | نُقِلَ الْمَرِيضُ إِلَى الْمُسْتَشْفَى. | Le malade a été transporté à l'hôpital.
ar:sante:dawa | دَوَاءٌ | médicament ; remède | n | A1 | dawāʾ | أَدْوِيَةٌ | يَأْخُذُ جَدِّي الدَّوَاءَ كُلَّ يَوْمٍ. | Mon grand-père prend le médicament chaque jour.
ar:sante:marad | مَرَضٌ | maladie | n | A1 | maraḍ | أَمْرَاضٌ | الْمَرَضُ لَيْسَ خَطِيرًا. | La maladie n'est pas grave.
ar:sante:saydaliyya | صَيْدَلِيَّةٌ | pharmacie | n | A1 | ṣaydaliyya | صَيْدَلِيَّاتٌ | اِشْتَرَيْتُ الدَّوَاءَ مِنَ الصَّيْدَلِيَّةِ. | J'ai acheté le médicament à la pharmacie.
ar:sante:marida | مَرِضَ | tomber malade | v | A1 | mariḍa | يَمْرَضُ · مَرَضٌ | مَرِضَ الْوَلَدُ فِي الشِّتَاءِ. | Le garçon est tombé malade en hiver.
ar:sante:alaja | عَالَجَ | soigner, traiter | v | A2 | ʿālaja | يُعَالِجُ · مُعَالَجَةٌ | يُعَالِجُ الطَّبِيبُ الْمَرْضَى. | Le médecin soigne les malades.
ar:sante:raha | رَاحَةٌ | repos ; apaisement | n | A2 | rāḥa | - | يَحْتَاجُ الْمَرِيضُ إِلَى رَاحَةٍ. | Le malade a besoin de repos.
ar:frequence:nawm | نَوْمٌ | sommeil | n | A2 | nawm | - | النَّوْمُ ضَرُورِيٌّ لِلصِّحَّةِ. | Le sommeil est nécessaire à la santé.
ar:sante:alam | أَلَمٌ | douleur | n | A2 | alam | آلَامٌ | أَشْعُرُ بِأَلَمٍ فِي ظَهْرِي. | Je ressens une douleur dans le dos.
ar:sante:ilaj | عِلَاجٌ | traitement | n | A2 | ʿilāj | عِلَاجَاتٌ | الْعِلَاجُ يَحْتَاجُ إِلَى صَبْرٍ. | Le traitement demande de la patience.
ar:frequence:tibbiyy | طِبِّيٌّ | médical | adj | A2 | ṭibbiyy | طِبِّيَّةٌ | يَحْتَاجُ الْمَرِيضُ إِلَى فَحْصٍ طِبِّيٍّ. | Le malade a besoin d'un examen médical.
ar:frequence:saratan | سَرَطَانٌ | cancer | n | A2 | saraṭān | سَرَطَانَاتٌ | يُعَالِجُ الْأَطِبَّاءُ السَّرَطَانَ بِالْأَدْوِيَةِ. | Les médecins soignent le cancer avec des médicaments.
ar:frequence:qalbiyy | قَلْبِيٌّ | cardiaque | adj | A2 | qalbiyy | قَلْبِيَّةٌ | عَانَى الْمَرِيضُ مِنْ أَزْمَةٍ قَلْبِيَّةٍ. | Le malade a souffert d'une crise cardiaque.
ar:frequence:mulim | مُؤْلِمٌ | douloureux | adj | A2 | muʾlim | مُؤْلِمَةٌ · مُؤْلِمُونَ | كَانَ الْخَبَرُ مُؤْلِمًا. | La nouvelle était douloureuse.
ar:frequence:jarih | جَرِيحٌ | blessé | adj | A2 | jarīḥ | جَرِيحَةٌ · جَرْحَى | نُقِلَ الْجَرِيحُ إِلَى الْمُسْتَشْفَى. | Le blessé a été transporté à l'hôpital.
ar:frequence:musab | مُصَابٌ | blessé, atteint | adj | A2 | muṣāb | مُصَابَةٌ · مُصَابُونَ | نُقِلَ الْمُصَابُ إِلَى الْمُسْتَشْفَى بِسُرْعَةٍ. | Le blessé a été transporté rapidement à l'hôpital.
ar:frequence:riaya | رِعَايَةٌ | soin, patronage | n | A2 | riʿāya | - | يَحْتَاجُ الطِّفْلُ الْمَرِيضُ إِلَى رِعَايَةٍ خَاصَّةٍ. | L'enfant malade a besoin de soins particuliers.
ar:frequence:isaba | إِصَابَةٌ | blessure, atteinte | n | A2 | iṣāba | إِصَابَاتٌ | كَانَتْ إِصَابَةُ اللَّاعِبِ خَفِيفَةً. | La blessure du joueur était légère.
ar:sante:shifa | شِفَاءٌ | guérison | n | A2 | shifāʾ | - | نَسْأَلُ اللّٰهَ الشِّفَاءَ لِلْمَرِيضِ. | Nous demandons à Dieu la guérison pour le malade.
ar:sante:jurh | جُرْحٌ | blessure, plaie | n | A2 | jurḥ | جُرُوحٌ | جُرْحُ يَدِهِ عَمِيقٌ. | La plaie de sa main est profonde.
ar:sante:humma | حُمَّى | fièvre | n | A2 | ḥummā | - | عِنْدَ الطِّفْلِ حُمًّى. | L'enfant a de la fièvre.
ar:sante:mumarrid | مُمَرِّضٌ | infirmier | n | A2 | mumarriḍ | مُمَرِّضُونَ | سَاعَدَنِي الْمُمَرِّضُ. | L'infirmier m'a aidé.
ar:sante:iyada | عِيَادَةٌ | cabinet médical | n | A2 | ʿiyāda | عِيَادَاتٌ | الْعِيَادَةُ مَفْتُوحَةٌ الْآنَ. | Le cabinet est ouvert maintenant.
ar:sante:mutab | مُتْعَبٌ | fatigué | adj | A2 | mutʿab | مُتْعَبَةٌ · مُتْعَبُونَ | أَنَا مُتْعَبٌ جِدًّا. | Je suis très fatigué.
ar:sante:irtaha | اِرْتَاحَ | se reposer | v | A2 | irtāḥa | يَرْتَاحُ · اِرْتِيَاحٌ | اِرْتَاحَ الْمَرِيضُ فِي الْفِرَاشِ. | Le malade s'est reposé dans le lit.
ar:sante:suda | صُدَاعٌ | mal de tête | n | A2 | ṣudāʿ | - | عِنْدِي صُدَاعٌ شَدِيدٌ. | J'ai un fort mal de tête.
ar:sante:sual | سُعَالٌ | toux | n | A2 | suʿāl | - | سُعَالُ الطِّفْلِ قَوِيٌّ. | La toux de l'enfant est forte.
ar:sante:zukam | زُكَامٌ | rhume | n | A2 | zukām | - | أُصِبْتُ بِزُكَامٍ فِي الشِّتَاءِ. | J'ai attrapé un rhume en hiver.
ar:sante:habb-ash-shabab | حَبُّ الشَّبَابِ | acné, boutons d'adolescence | n | A2 | ḥabb ash-shabāb | - | ظَهَرَ حَبُّ الشَّبَابِ عَلَى وَجْهِهِ. | De l'acné est apparue sur son visage.
ar:sante:maghas | مَغَصٌ | colique, mal de ventre | n | A2 | maghaṣ | - | أُصِيبَ الطِّفْلُ بِمَغَصٍ شَدِيدٍ فِي الْبَطْنِ. | L'enfant a eu de fortes coliques au ventre.
ar:sante:iltihab-al-halq | اِلْتِهَابُ الْحَلْقِ | mal de gorge, angine | n | A2 | iltihāb al-ḥalq | - | اِلْتِهَابُ الْحَلْقِ يَمْنَعُنِي مِنَ الْكَلَامِ. | Le mal de gorge m'empêche de parler.
ar:sante:tabib-asnan | طَبِيبُ أَسْنَانٍ | dentiste | n | A2 | ṭabīb asnān | أَطِبَّاءُ أَسْنَانٍ | ذَهَبْتُ إِلَى طَبِيبِ الْأَسْنَانِ لِيَفْحَصَ أَسْنَانِي. | Je suis allé chez le dentiste pour qu'il examine mes dents.
ar:sante:sayyara-isaf | سَيَّارَةُ إِسْعَافٍ | ambulance | n | A2 | sayyāra isʿāf | سَيَّارَاتُ إِسْعَافٍ | وَصَلَتْ سَيَّارَةُ الْإِسْعَافِ بَعْدَ دَقَائِقَ. | L'ambulance est arrivée au bout de quelques minutes.
ar:sante:qaa-al-intizar | قَاعَةُ الِانْتِظَارِ | salle d'attente | n | A2 | qāʿa al-intiẓār | قَاعَاتُ الِانْتِظَارِ | جَلَسَ الْمَرْضَى فِي قَاعَةِ الِانْتِظَارِ. | Les malades se sont assis dans la salle d'attente.
ar:sante:infilunza | إِنْفِلُونْزَا | grippe | n | A2 | infilūnzā | - | أُصِيبَ أَخِي بِالْإِنْفِلُونْزَا فِي الشِّتَاءِ. | Mon frère a attrapé la grippe en hiver.
ar:sante:asbirin | أَسْبِرِينٌ | aspirine | n | A2 | asbirīn | - | تَنَاوَلْتُ حَبَّةَ أَسْبِرِينٍ لِلصُّدَاعِ. | J'ai pris un cachet d'aspirine pour le mal de tête.
ar:sante:barasitamul | بَارَاسِيتَامُولٌ | paracétamol | n | A2 | bārāsītāmūl | - | يُعْطَى الْبَارَاسِيتَامُولُ لِلْأَطْفَالِ عِنْدَ الْحُمَّى. | On donne du paracétamol aux enfants en cas de fièvre.
ar:sante:sijara | سِيجَارَةٌ | cigarette | n | A2 | sījāra | سَجَائِرُ | تَضُرُّ السِّيجَارَةُ بِالصِّحَّةِ. | La cigarette nuit à la santé.
ar:sante:ladgha | لَدْغَةٌ | piqûre, morsure (d'insecte) | n | A2 | ladgha | لَدَغَاتٌ | آلَمَتْنِي لَدْغَةُ النَّحْلَةِ. | La piqûre de l'abeille m'a fait mal.
ar:sante:sharab-as-sual | شَرَابُ السُّعَالِ | sirop contre la toux | n | A2 | sharāb as-suʿāl | - | أَخَذَ الْوَلَدُ مِلْعَقَةً مِنْ شَرَابِ السُّعَالِ. | Le garçon a pris une cuillère de sirop contre la toux.
ar:sante:hajaza-mawida | حَجَزَ مَوْعِدًا | prendre rendez-vous | expr | A2 | ḥajaza mawʿidā | - | حَجَزْتُ مَوْعِدًا عِنْدَ الطَّبِيبِ يَوْمَ الثُّلَاثَاءِ. | J'ai pris rendez-vous chez le médecin mardi.
ar:sante:fahs-an-nazar | فَحْصُ النَّظَرِ | examen de la vue | n | A2 | faḥṣ an-naẓar | - | أَجْرَيْتُ فَحْصَ النَّظَرِ عِنْدَ طَبِيبِ الْعُيُونِ. | J'ai passé l'examen de la vue chez l'ophtalmologue.
ar:sante:tabib-al-aila | طَبِيبُ الْعَائِلَةِ | médecin de famille | n | A2 | ṭabīb al-ʿāʾila | أَطِبَّاءُ الْعَائِلَةِ | يَعْرِفُ طَبِيبُ الْعَائِلَةِ تَارِيخَنَا الصِّحِّيَّ. | Le médecin de famille connaît notre histoire médicale.
ar:sante:alam-az-zahr | أَلَمُ الظَّهْرِ | mal de dos | n | A2 | alam aẓ-ẓahr | - | يَشْكُو جَدِّي مِنْ أَلَمِ الظَّهْرِ. | Mon grand-père se plaint du mal de dos.
ar:sante:waja-al-asnan | وَجَعُ الْأَسْنَانِ | mal de dents | n | A2 | wajaʿ al-asnān | - | لَمْ أَنَمْ مِنْ وَجَعِ الْأَسْنَانِ. | Je n'ai pas dormi à cause du mal de dents.
ar:sante:waja-al-udhun | وَجَعُ الْأُذُنِ | mal d'oreille | n | A2 | wajaʿ al-udhun | - | بَكَى الطِّفْلُ مِنْ وَجَعِ الْأُذُنِ. | L'enfant a pleuré à cause du mal d'oreille.
ar:sante:sayalan-al-anf | سَيَلَانُ الْأَنْفِ | nez qui coule | n | A2 | sayalān al-anf | - | سَيَلَانُ الْأَنْفِ يُزْعِجُنِي فِي الشِّتَاءِ. | Le nez qui coule me gêne en hiver.
ar:sante:humma-shadida | حُمَّى شَدِيدَةٌ | forte fièvre | n | A2 | ḥummā shadīda | - | أَصَابَتِ الطِّفْلَ حُمَّى شَدِيدَةٌ لَيْلَةَ أَمْسِ. | L'enfant a eu une forte fièvre hier soir.
ar:sante:ghidha-sihhiyy | غِذَاءٌ صِحِّيٌّ | alimentation saine | n | A2 | ghidhāʾ ṣiḥḥiyy | - | الْغِذَاءُ الصِّحِّيُّ يُقَوِّي الْجِسْمَ. | Une alimentation saine fortifie le corps.
ar:sante:tanaffasa-bi-umq | تَنَفَّسَ بِعُمْقٍ | respirer profondément | expr | A2 | tanaffasa bi-ʿumq | - | طَلَبَ الطَّبِيبُ مِنِّي أَنْ أَتَنَفَّسَ بِعُمْقٍ. | Le médecin m'a demandé de respirer profondément.
ar:sante:tanawala-d-dawa | تَنَاوَلَ الدَّوَاءَ | prendre un médicament | expr | A2 | tanāwala d-dawāʾ | - | تَنَاوَلَ الْمَرِيضُ الدَّوَاءَ بَعْدَ الْأَكْلِ. | Le malade a pris son médicament après le repas.
ar:sante:usiba-bi-z-zukam | أُصِيبَ بِالزُّكَامِ | être enrhumé, attraper un rhume | expr | A2 | uṣība bi-z-zukām | - | أُصِيبَ أَخِي بِالزُّكَامِ بَعْدَ الْمَطَرِ. | Mon frère a attrapé un rhume après la pluie.
ar:sante:anqadha-l-arwah | أَنْقَذَ الْأَرْوَاحَ | sauver des vies | expr | A2 | anqadha l-arwāḥ | - | أَنْقَذَ الْمُسْعِفُونَ الْأَرْوَاحَ فِي الزِّلْزَالِ. | Les secouristes ont sauvé des vies pendant le séisme.
ar:sante:qasa-hararatahu | قَاسَ حَرَارَتَهُ | prendre sa température | expr | A2 | qāsa ḥarāratahu | - | قَاسَتِ الْأُمُّ حَرَارَةَ الطِّفْلِ بِالْمِحْرَارِ. | La mère a pris la température de l'enfant avec le thermomètre.
ar:sante:waqi-ash-shams | وَاقِي الشَّمْسِ | crème solaire | n | A2 | wāqī ash-shams | - | وَضَعْتُ وَاقِيَ الشَّمْسِ عَلَى وَجْهِي. | J'ai mis de la crème solaire sur mon visage.
ar:sante:tadlik | تَدْلِيكٌ | massage | n | A2 | tadlīk | - | يُرِيحُ التَّدْلِيكُ الْعَضَلَاتِ. | Le massage détend les muscles.
ar:sante:hammam-bukhari | حَمَّامٌ بُخَارِيٌّ | sauna, bain de vapeur | n | A2 | ḥammām bukhārī | حَمَّامَاتٌ بُخَارِيَّةٌ | يَسْتَرِيحُ أَبِي فِي الْحَمَّامِ الْبُخَارِيِّ. | Mon père se détend au sauna.
ar:sante:markaz-sihhi | مَرْكَزٌ صِحِّيٌّ | centre de santé | n | A2 | markaz ṣiḥḥī | مَرَاكِزُ صِحِّيَّةٌ | يَقَعُ الْمَرْكَزُ الصِّحِّيُّ قُرْبَ الْمَدْرَسَةِ. | Le centre de santé se trouve près de l'école.
ar:sante:sihhi | صِحِّيٌّ | sain, sanitaire | adj | B1 | ṣiḥḥī | صِحِّيَّةٌ · صِحِّيُّونَ | الْغِذَاءُ الصِّحِّيُّ مُفِيدٌ. | L'alimentation saine est bénéfique.
ar:sante:khatir | خَطِيرٌ | grave, dangereux | adj | B1 | khaṭīr | خَطِيرَةٌ · خَطِيرُونَ | الْمَرَضُ خَطِيرٌ. | La maladie est grave.
ar:sante:fahs | فَحْصٌ | examen | n | B1 | faḥṣ | فُحُوصٌ | أَجْرَى الطَّبِيبُ فَحْصًا كَامِلًا. | Le médecin a fait un examen complet.
ar:sante:salim | سَلِيمٌ | sain, en bonne santé | adj | B1 | salīm | سَلِيمَةٌ · سُلَمَاءُ | الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ. | Un esprit sain dans un corps sain.
ar:sante:nazafa | نَظَافَةٌ | propreté, hygiène | n | B1 | naẓāfa | - | النَّظَافَةُ مُهِمَّةٌ فِي حَيَاتِنَا. | La propreté est importante dans notre vie.
ar:frequence:taab | تَعَبٌ | fatigue | n | B1 | taʿab | - | أَشْعُرُ بِتَعَبٍ شَدِيدٍ بَعْدَ الْعَمَلِ. | Je ressens une grande fatigue après le travail.
ar:frequence:shafa | شَفَى | guérir | v | B1 | shafā | يَشْفِي · شِفَاءٌ | شَفَى اللّٰهُ الْمَرِيضَ. | Allah a guéri le malade.
ar:frequence:tahassana | تَحَسَّنَ | s'améliorer | v | B1 | taḥassana | يَتَحَسَّنُ · تَحَسُّنٌ | تَحَسَّنَتْ صِحَّةُ الْمَرِيضِ. | La santé du malade s'est améliorée.
ar:frequence:ju | جُوعٌ | faim | n | B1 | jūʿ | - | أَشْعُرُ بِجُوعٍ شَدِيدٍ. | J'ai très faim.
ar:frequence:mayyit | مَيِّتٌ | mort | adj | B1 | mayyit | مَيِّتَةٌ · أَمْوَاتٌ | وَجَدْنَا طَائِرًا مَيِّتًا. | Nous avons trouvé un oiseau mort.
ar:sante:fahasa | فَحَصَ | examiner ; ausculter | v | B1 | faḥaṣa | يَفْحَصُ · فَحْصٌ | فَحَصَ الطَّبِيبُ عَيْنَيَّ. | Le médecin a examiné mes yeux.
ar:frequence:fayrus | فَيْرُوسٌ | virus | n | B1 | fayrūs | فَيْرُوسَاتٌ | يَنْتَقِلُ الْفَيْرُوسُ بِالْهَوَاءِ. | Le virus se transmet par l'air.
ar:sante:adwa | عَدْوَى | contagion | n | B1 | ʿadwā | - | الْعَدْوَى تَنْتَقِلُ بِسُرْعَةٍ. | La contagion se transmet vite.
ar:frequence:waba | وَبَاءٌ | épidémie | n | B1 | wabāʾ | أَوْبِئَةٌ | اِنْتَشَرَ الْوَبَاءُ فِي الْمَدِينَةِ. | L'épidémie s'est répandue dans la ville.
ar:frequence:tashkhis | تَشْخِيصٌ | diagnostic | n | B1 | tashkhīṣ | تَشْخِيصَاتٌ | أَكَّدَ الطَّبِيبُ تَشْخِيصَ الْمَرَضِ. | Le médecin a confirmé le diagnostic de la maladie.
ar:sante:wasfa | وَصْفَةٌ | ordonnance | n | B1 | waṣfa | وَصَفَاتٌ | كَتَبَ الطَّبِيبُ وَصْفَةً. | Le médecin a écrit une ordonnance.
ar:frequence:tanaffus | تَنَفُّسٌ | respiration | n | B1 | tanaffus | - | يَشْكُو الْمَرِيضُ مِنْ صُعُوبَةٍ فِي التَّنَفُّسِ. | Le malade se plaint de difficultés à respirer.
ar:frequence:kabid | كَبِدٌ | foie | n | B1 | kabid | أَكْبَادٌ | الْكَبِدُ عُضْوٌ مُهِمٌّ فِي الْجِسْمِ. | Le foie est un organe important du corps.
ar:frequence:kulya | كُلْيَةٌ | rein | n | B1 | kulya | كُلًى | لِكُلِّ إِنْسَانٍ كُلْيَتَانِ. | Chaque être humain a deux reins.
ar:frequence:mukhkh | مُخٌّ | cerveau, moelle | n | B1 | mukhkh | أَمْخَاخٌ | الْمُخُّ يَتَحَكَّمُ فِي الْجِسْمِ كُلِّهِ. | Le cerveau contrôle tout le corps.
ar:frequence:asab | عَصَبٌ | nerf | n | B1 | ʿaṣab | أَعْصَابٌ | يَنْقُلُ الْعَصَبُ الْإِشَارَاتِ إِلَى الْمُخِّ. | Le nerf transmet les signaux au cerveau.
ar:frequence:adala | عَضَلَةٌ | muscle | n | B1 | ʿaḍala | عَضَلَاتٌ | شَعَرْتُ بِأَلَمٍ فِي عَضَلَةِ سَاقِي. | J'ai ressenti une douleur au muscle de ma jambe.
ar:frequence:sukkariyy | سُكَّرِيٌّ | diabétique | adj | B1 | sukkariyy | سُكَّرِيَّةٌ · سُكَّرِيُّونَ | جَدِّي سُكَّرِيٌّ وَلَا يَأْكُلُ الْحَلْوَى. | Mon grand-père est diabétique et ne mange pas de sucreries.
ar:sante:qurs | قُرْصٌ | comprimé | n | B1 | qurṣ | أَقْرَاصٌ | تَنَاوَلْتُ قُرْصًا بَعْدَ الْأَكْلِ. | J'ai pris un comprimé après le repas.
ar:sante:waja | وَجَعٌ | mal, souffrance | n | B1 | wajaʿ | أَوْجَاعٌ | عِنْدِي وَجَعٌ فِي بَطْنِي. | J'ai mal au ventre.
ar:sante:hasasiyya | حَسَاسِيَّةٌ | allergie | n | B1 | ḥasāsiyya | حَسَاسِيَّاتٌ | عِنْدِي حَسَاسِيَّةٌ مِنَ الْغُبَارِ. | J'ai une allergie à la poussière.
ar:sante:isaf | إِسْعَافٌ | secours, urgence | n | B1 | isʿāf | - | وَصَلَتْ سَيَّارَةُ الْإِسْعَافِ بِسُرْعَةٍ. | L'ambulance est arrivée vite.
ar:sante:taafa | تَعَافَى | se rétablir | v | B1 | taʿāfā | يَتَعَافَى · تَعَافٍ | تَعَافَى الْمَرِيضُ بَعْدَ أُسْبُوعٍ. | Le malade s'est rétabli au bout d'une semaine.
ar:sante:taallama | تَأَلَّمَ | souffrir, avoir mal | v | B1 | taʾallama | يَتَأَلَّمُ · تَأَلُّمٌ | تَأَلَّمَ الرَّجُلُ مِنْ أَسْنَانِهِ. | L'homme a souffert de ses dents.
ar:frequence:iltihab | اِلْتِهَابٌ | inflammation | n | B1 | iltihāb | اِلْتِهَابَاتٌ | أُصِيبَ الطِّفْلُ بِالْتِهَابٍ فِي الْحَلْقِ. | L'enfant a eu une inflammation de la gorge.
ar:frequence:haml | حَمْلٌ | grossesse, port | n | B1 | ḥaml | أَحْمَالٌ | تَشْعُرُ الْمَرْأَةُ بِالتَّعَبِ فِي أَشْهُرِ الْحَمْلِ الْأُولَى. | La femme se sent fatiguée pendant les premiers mois de la grossesse.
ar:frequence:wiqaya | وِقَايَةٌ | prévention | n | B1 | wiqāya | - | الْوِقَايَةُ خَيْرٌ مِنَ الْعِلَاجِ. | Mieux vaut prévenir que guérir.
ar:frequence:inaya | عِنَايَةٌ | soin, attention | n | B1 | ʿināya | - | تَحْتَاجُ الْحَدِيقَةُ إِلَى عِنَايَةٍ كَبِيرَةٍ. | Le jardin a besoin de beaucoup de soin.
ar:sante:huqna | حُقْنَةٌ | piqûre | n | B1 | ḥuqna | حُقَنٌ | أَخَذَ الطِّفْلُ حَقْنَةً. | L'enfant a reçu une piqûre.
ar:sante:saala | سَعَلَ | tousser | v | B1 | saʿala | يَسْعُلُ · سُعَالٌ | سَعَلَ الرَّجُلُ طَوِيلًا. | L'homme a toussé longtemps.
ar:sante:atasa | عَطَسَ | éternuer | v | B1 | ʿaṭasa | يَعْطِسُ · عُطَاسٌ | عَطَسَ الطِّفْلُ ثَلَاثَ مَرَّاتٍ. | L'enfant a éternué trois fois.
ar:sante:kasr | كَسْرٌ | fracture | n | B1 | kasr | كُسُورٌ | فِي رِجْلِهِ كَسْرٌ. | Il a une fracture à la jambe.
ar:sante:taqwim-al-asnan | تَقْوِيمُ الْأَسْنَانِ | appareil dentaire, orthodontie | n | B1 | taqwīm al-asnān | - | يَحْتَاجُ اِبْنِي إِلَى تَقْوِيمِ الْأَسْنَانِ. | Mon fils a besoin d'un appareil dentaire.
ar:sante:laiq-badaniyya | لَائِقٌ بَدَنِيًّا | en forme (physiquement) | adj | B1 | lāʾiq badaniyyā | لَائِقَةٌ بَدَنِيًّا | يَتَمَرَّنُ الْجُنْدِيُّ لِيَبْقَى لَائِقًا بَدَنِيًّا. | Le soldat s'entraîne pour rester en forme.
ar:sante:nahufa | نَحُفَ | maigrir | v | B1 | naḥufa | يَنْحُفُ · نَحَافَةٌ | نَحُفَ جَدِّي بَعْدَ الْمَرَضِ. | Mon grand-père a maigri après la maladie.
ar:sante:daght-nafsiyy | ضَغْطٌ نَفْسِيٌّ | stress | n | B1 | ḍaghṭ nafsiyy | ضُغُوطٌ نَفْسِيَّةٌ | يَشْعُرُ الطُّلَّابُ بِضَغْطٍ نَفْسِيٍّ قَبْلَ الِامْتِحَانِ. | Les élèves ressentent du stress avant l'examen.
ar:sante:kursiyy-mutaharrik | كُرْسِيٌّ مُتَحَرِّكٌ | fauteuil roulant | n | B1 | kursiyy mutaḥarrik | كَرَاسِيُّ مُتَحَرِّكَةٌ | يَسْتَعْمِلُ جَدِّي كُرْسِيًّا مُتَحَرِّكًا. | Mon grand-père utilise un fauteuil roulant.
ar:sante:fahs-tibbiyy | فَحْصٌ طِبِّيٌّ | bilan de santé, examen médical | n | B1 | faḥṣ ṭibbiyy | فُحُوصٌ طِبِّيَّةٌ | أَجْرَيْتُ فَحْصًا طِبِّيًّا شَامِلًا هٰذَا الْعَامَ. | J'ai passé un bilan de santé complet cette année.
ar:sante:ashia-siniyya | أَشِعَّةٌ سِينِيَّةٌ | radiographie, rayons X | n | B1 | ashiʿʿa sīniyya | - | طَلَبَ الطَّبِيبُ أَشِعَّةً سِينِيَّةً لِلصَّدْرِ. | Le médecin a demandé une radiographie du thorax.
ar:sante:tahlil-ad-dam | تَحْلِيلُ الدَّمِ | prise de sang, analyse de sang | n | B1 | taḥlīl ad-dam | تَحَالِيلُ الدَّمِ | أَجْرَيْتُ تَحْلِيلَ الدَّمِ صَبَاحَ الْيَوْمِ. | J'ai fait ma prise de sang ce matin.
ar:sante:mihrar | مِحْرَارٌ | thermomètre | n | B1 | miḥrār | مَحَارِيرُ | وَضَعَتِ الْأُمُّ الْمِحْرَارَ تَحْتَ لِسَانِ الطِّفْلِ. | La mère a mis le thermomètre sous la langue de l'enfant.
ar:sante:nawba-qalbiyya | نَوْبَةٌ قَلْبِيَّةٌ | crise cardiaque | n | B1 | nawba qalbiyya | نَوْبَاتٌ قَلْبِيَّةٌ | أُصِيبَ الرَّجُلُ بِنَوْبَةٍ قَلْبِيَّةٍ فَنُقِلَ إِلَى الْمُسْتَشْفَى. | L'homme a eu une crise cardiaque et a été transporté à l'hôpital.
ar:sante:harq | حَرْقٌ | brûlure | n | B1 | ḥarq | حُرُوقٌ | أُصِيبَتْ يَدُهَا بِحَرْقٍ مِنَ الْمَاءِ السَّاخِنِ. | Sa main a été brûlée par l'eau chaude.
ar:sante:sihha-nafsiyya | صِحَّةٌ نَفْسِيَّةٌ | santé mentale | n | B1 | ṣiḥḥa nafsiyya | - | الصِّحَّةُ النَّفْسِيَّةُ مُهِمَّةٌ كَالصِّحَّةِ الْجَسَدِيَّةِ. | La santé mentale est aussi importante que la santé physique.
ar:sante:nizam-ghidhaiyy | نِظَامٌ غِذَائِيٌّ | régime alimentaire | n | B1 | niẓām ghidhāʾiyy | أَنْظِمَةٌ غِذَائِيَّةٌ | يَتَّبِعُ جَدِّي نِظَامًا غِذَائِيًّا مُتَوَازِنًا. | Mon grand-père suit un régime alimentaire équilibré.
ar:sante:namat-haya | نَمَطُ حَيَاةٍ | mode de vie | n | B1 | namaṭ ḥayā | أَنْمَاطُ حَيَاةٍ | نَصَحَنِي الطَّبِيبُ بِتَغْيِيرِ نَمَطِ حَيَاتِي. | Le médecin m'a conseillé de changer de mode de vie.
ar:sante:adasat-lasiqa | عَدَسَاتٌ لَاصِقَةٌ | lentilles de contact | n | B1 | ʿadasāt lāṣiqa | - | تَضَعُ أُخْتِي عَدَسَاتٍ لَاصِقَةً بَدَلَ النَّظَّارَةِ. | Ma sœur met des lentilles de contact au lieu de lunettes.
ar:sante:ukkaz | عُكَّازٌ | béquille, canne | n | B1 | ʿukkāz | عَكَاكِيزُ | يَمْشِي جَدِّي مُعْتَمِدًا عَلَى عُكَّازٍ. | Mon grand-père marche en s'appuyant sur une canne.
ar:sante:muaq | مُعَاقٌ | handicapé | adj | B1 | muʿāq | مُعَاقَةٌ · مُعَاقُونَ | يَحْتَاجُ الْمُعَاقُ إِلَى مَمَرٍّ خَاصٍّ فِي الْمَبْنَى. | La personne handicapée a besoin d'un passage spécial dans le bâtiment.
ar:sante:hikka | حِكَّةٌ | démangeaison | n | B1 | ḥikka | - | أَشْعُرُ بِحِكَّةٍ فِي ذِرَاعِي. | J'ai des démangeaisons au bras.
ar:sante:ibra | إِبْرَةٌ | aiguille | n | B1 | ibra | إِبَرٌ | خَافَ الطِّفْلُ مِنْ إِبْرَةِ الطَّبِيبِ. | L'enfant a eu peur de l'aiguille du médecin.
ar:sante:daght-ad-dam | ضَغْطُ الدَّمِ | tension artérielle | n | B1 | ḍaghṭ ad-dam | - | قَاسَتِ الْمُمَرِّضَةُ ضَغْطَ الدَّمِ. | L'infirmière a mesuré la tension artérielle.
ar:sante:kabsula | كَبْسُولَةٌ | gélule, capsule | n | B1 | kabsūla | كَبْسُولَاتٌ | اِبْتَلَعَ الْمَرِيضُ كَبْسُولَةً بِالْمَاءِ. | Le malade a avalé une gélule avec de l'eau.
ar:sante:ijaza-maradiyya | إِجَازَةٌ مَرَضِيَّةٌ | congé maladie, arrêt de travail | n | B1 | ijāza maraḍiyya | إِجَازَاتٌ مَرَضِيَّةٌ | أَخَذَ الْمُوَظَّفُ إِجَازَةً مَرَضِيَّةً لِثَلَاثَةِ أَيَّامٍ. | L'employé a pris un arrêt maladie de trois jours.
ar:sante:samina | سَمِنَ | grossir | v | B1 | samina | يَسْمَنُ · سِمَنٌ | سَمِنَ أَخِي لِأَنَّهُ لَا يَتَحَرَّكُ. | Mon frère a grossi parce qu'il ne bouge pas.
ar:sante:tasammum-ghidhaiyy | تَسَمُّمٌ غِذَائِيٌّ | intoxication alimentaire | n | B1 | tasammum ghidhāʾiyy | - | أُصِيبَ الضُّيُوفُ بِتَسَمُّمٍ غِذَائِيٍّ بَعْدَ الْوَلِيمَةِ. | Les invités ont eu une intoxication alimentaire après le festin.
ar:sante:mutabarri-bi-d-dam | مُتَبَرِّعٌ بِالدَّمِ | donneur de sang | n | B1 | mutabarriʿ bi-d-dam | مُتَبَرِّعُونَ بِالدَّمِ | يَحْتَاجُ الْمُسْتَشْفَى إِلَى مُتَبَرِّعِينَ بِالدَّمِ. | L'hôpital a besoin de donneurs de sang.
ar:sante:hashwa | حَشْوَةٌ | plombage | n | B1 | ḥashwa | حَشَوَاتٌ | وَضَعَ الطَّبِيبُ حَشْوَةً فِي سِنِّي الْمُسَوَّسَةِ. | Le dentiste a mis un plombage dans ma dent cariée.
ar:sante:dirs-al-aql | ضِرْسُ الْعَقْلِ | dent de sagesse | n | B1 | ḍirs al-ʿaql | أَضْرَاسُ الْعَقْلِ | نَبَتَ ضِرْسُ الْعَقْلِ فِي فَمِي فَتَأَلَّمْتُ. | Ma dent de sagesse a poussé et j'ai souffert.
ar:sante:mudakhkhin | مُدَخِّنٌ | fumeur | n | B1 | mudakhkhin | مُدَخِّنُونَ | يَجِبُ عَلَى الْمُدَخِّنِ أَنْ يَتْرُكَ التَّدْخِينَ. | Le fumeur doit arrêter de fumer.
ar:sante:tabgh | تَبْغٌ | tabac | n | B1 | tabgh | - | يَضُرُّ التَّبْغُ بِالرِّئَتَيْنِ. | Le tabac nuit aux poumons.
ar:sante:waram | وَرَمٌ | enflure, tumeur | n | B1 | waram | أَوْرَامٌ | ظَهَرَ وَرَمٌ فِي قَدَمِ الطِّفْلِ. | Une enflure est apparue au pied de l'enfant.
ar:sante:judariyy-maiyy | جُدَرِيٌّ مَائِيٌّ | varicelle | n | B1 | judariyy māʾiyy | - | أُصِيبَ ابْنُ جَارِنَا بِالْجُدَرِيِّ الْمَائِيِّ. | Le fils de notre voisin a attrapé la varicelle.
ar:sante:usr-al-hadm | عُسْرُ الْهَضْمِ | indigestion | n | B1 | ʿusr al-haḍm | - | سَبَّبَ لِي الْأَكْلُ الْكَثِيرُ عُسْرَ الْهَضْمِ. | Manger trop m'a donné une indigestion.
ar:sante:qatra-al-ayn | قَطْرَةُ الْعَيْنِ | collyre, gouttes pour les yeux | n | B1 | qaṭra al-ʿayn | قَطَرَاتُ الْعَيْنِ | اِسْتَعْمَلْتُ قَطْرَةَ الْعَيْنِ مَرَّتَيْنِ فِي الْيَوْمِ. | J'ai mis le collyre deux fois par jour.
ar:sante:tasawwus-al-asnan | تَسَوُّسُ الْأَسْنَانِ | carie dentaire | n | B1 | tasawwus al-asnān | - | تُسَبِّبُ الْحَلْوَى تَسَوُّسَ الْأَسْنَانِ. | Les sucreries provoquent la carie des dents.
ar:sante:ikhtibar-al-haml | اِخْتِبَارُ الْحَمْلِ | test de grossesse | n | B1 | ikhtibār al-ḥaml | - | أَجْرَتِ الزَّوْجَةُ اخْتِبَارَ الْحَمْلِ فَكَانَتِ النَّتِيجَةُ إِيجَابِيَّةً. | L'épouse a fait le test de grossesse et le résultat était positif.
ar:sante:qaima-al-intizar | قَائِمَةُ الِانْتِظَارِ | liste d'attente | n | B1 | qāʾima al-intiẓār | قَوَائِمُ الِانْتِظَارِ | اِسْمِي فِي قَائِمَةِ الِانْتِظَارِ. | Mon nom est sur la liste d'attente.
ar:sante:munawwim | مُنَوِّمٌ | somnifère | n | B1 | munawwim | مُنَوِّمَاتٌ | لَا يَأْخُذُ الْمَرِيضُ الْمُنَوِّمَ إِلَّا بِوَصْفَةٍ. | Le malade ne prend le somnifère que sur ordonnance.
ar:sante:ruaf | رُعَافٌ | saignement de nez | n | B1 | ruʿāf | - | أَصَابَهُ رُعَافٌ مِنَ الْحَرِّ. | Il a saigné du nez à cause de la chaleur.
ar:sante:iltawa | اِلْتَوَى | se tordre | v | B1 | iltawā | يَلْتَوِي · اِلْتِوَاءٌ | اِلْتَوَى كَاحِلُهُ أَثْنَاءَ الْجَرْيِ. | Sa cheville s'est tordue pendant qu'il courait.
ar:sante:insidad-al-anf | اِنْسِدَادُ الْأَنْفِ | nez bouché | n | B1 | insidād al-anf | - | اِنْسِدَادُ الْأَنْفِ يَمْنَعُنِي مِنَ النَّوْمِ. | Le nez bouché m'empêche de dormir.
ar:sante:aqlaa-ani-t-tadkhin | أَقْلَعَ عَنِ التَّدْخِينِ | arrêter de fumer | expr | B1 | aqlaʿa ʿani t-tadkhīn | - | أَقْلَعَ أَبِي عَنِ التَّدْخِينِ مُنْذُ سَنَتَيْنِ. | Mon père a arrêté de fumer il y a deux ans.
ar:sante:humma-al-qashsh | حُمَّى الْقَشِّ | rhume des foins | n | B1 | ḥummā al-qashsh | - | تُصِيبُنِي حُمَّى الْقَشِّ فِي الرَّبِيعِ. | Le rhume des foins me prend au printemps.
ar:sante:nafta | نَفْطَةٌ | ampoule (de la peau) | n | B1 | nafṭa | نَفَطَاتٌ | ظَهَرَتْ نَفْطَةٌ فِي قَدَمِي مِنَ الْحِذَاءِ الْجَدِيدِ. | Une ampoule est apparue à mon pied à cause des chaussures neuves.
ar:sante:khayt-al-asnan | خَيْطُ الْأَسْنَانِ | fil dentaire | n | B1 | khayṭ al-asnān | - | أَسْتَعْمِلُ خَيْطَ الْأَسْنَانِ كُلَّ مَسَاءٍ. | J'utilise le fil dentaire chaque soir.
ar:sante:musab-bi-ama-al-alwan | مُصَابٌ بِعَمَى الْأَلْوَانِ | daltonien | adj | B1 | muṣāb bi-ʿamā al-alwān | مُصَابَةٌ بِعَمَى الْأَلْوَانِ | أَخِي مُصَابٌ بِعَمَى الْأَلْوَانِ فَلَا يُمَيِّزُ الْأَحْمَرَ مِنَ الْأَخْضَرِ. | Mon frère est daltonien et ne distingue pas le rouge du vert.
ar:sante:qina-al-uksijin | قِنَاعُ الْأُكْسِجِينِ | masque à oxygène | n | B1 | qināʿ al-uksijīn | - | وَضَعَتِ الْمُمَرِّضَةُ قِنَاعَ الْأُكْسِجِينِ عَلَى وَجْهِ الْمَرِيضِ. | L'infirmière a posé le masque à oxygène sur le visage du malade.
ar:sante:fahs-as-sam | فَحْصُ السَّمْعِ | test auditif | n | B1 | faḥṣ as-samʿ | - | أَجْرَى الطَّبِيبُ فَحْصَ السَّمْعِ لِلطِّفْلِ. | Le médecin a fait passer un test auditif à l'enfant.
ar:sante:algha-l-mawid | أَلْغَى الْمَوْعِدَ | annuler le rendez-vous | expr | B1 | alghā l-mawʿid | - | أَلْغَيْتُ الْمَوْعِدَ لِأَنِّي مَرِضْتُ. | J'ai annulé le rendez-vous parce que je suis tombé malade.
ar:sante:isaba-tafifa | إِصَابَةٌ طَفِيفَةٌ | blessure légère | n | B1 | iṣāba ṭafīfa | إِصَابَاتٌ طَفِيفَةٌ | لَمْ يُصَبْ فِي الْحَادِثِ إِلَّا بِإِصَابَةٍ طَفِيفَةٍ. | Il n'a eu qu'une blessure légère dans l'accident.
ar:sante:daikh | دَائِخٌ | pris de vertige, étourdi | adj | B1 | dāʾikh | دَائِخَةٌ · دَائِخُونَ | وَقَفْتُ بِسُرْعَةٍ فَشَعَرْتُ أَنِّي دَائِخٌ. | Je me suis levé vite et je me suis senti étourdi.
ar:sante:tabib-amm | طَبِيبٌ عَامٌّ | médecin généraliste | n | B1 | ṭabīb ʿāmm | أَطِبَّاءُ عَامُّونَ | يَرَى الْمَرِيضُ الطَّبِيبَ الْعَامَّ أَوَّلًا. | Le patient voit d'abord le médecin généraliste.
ar:sante:qutn-tibbi | قُطْنٌ طِبِّيٌّ | coton hydrophile | n | B1 | quṭn ṭibbī | - | مَسَحَتِ الْمُمَرِّضَةُ الْجُرْحَ بِقُطْنٍ طِبِّيٍّ. | L'infirmière a essuyé la plaie avec du coton hydrophile.
ar:sante:ud-qutn | عُودُ قُطْنٍ | coton-tige | n | B1 | ʿūd quṭn | أَعْوَادُ قُطْنٍ | تَضَعُ الْأُمُّ الدَّوَاءَ بِعُودِ قُطْنٍ. | La mère applique le médicament avec un coton-tige.
ar:sante:lafhat-shams | لَفْحَةُ شَمْسٍ | coup de soleil | n | B1 | lafḥat shams | - | أَصَابَتْنِي لَفْحَةُ شَمْسٍ عَلَى الشَّاطِئِ. | J'ai pris un coup de soleil sur la plage.
ar:sante:muntaja-sihhi | مُنْتَجَعٌ صِحِّيٌّ | spa, centre de bien-être | n | B1 | muntajaʿ ṣiḥḥī | - | قَضَتْ أُمِّي عُطْلَةً فِي مُنْتَجَعٍ صِحِّيٍّ. | Ma mère a passé des vacances dans un centre de bien-être.
ar:sante:istirkha | اِسْتِرْخَاءٌ | détente, relaxation | n | B1 | istirkhāʾ | - | أَحْتَاجُ إِلَى قَلِيلٍ مِنَ الِاسْتِرْخَاءِ بَعْدَ الْعَمَلِ. | J'ai besoin d'un peu de détente après le travail.
ar:sante:ghayr-sihhi | غَيْرُ صِحِّيٍّ | malsain, mauvais pour la santé | adj | B1 | ghayr ṣiḥḥī | - | الْأَكْلُ الْكَثِيرُ بَيْنَ الْوَجَبَاتِ غَيْرُ صِحِّيٍّ. | Manger beaucoup entre les repas est mauvais pour la santé.
ar:sante:isaf-awwali | إِسْعَافٌ أَوَّلِيٌّ | premiers secours | n | B1 | isʿāf awwalī | - | تَعَلَّمْنَا الْإِسْعَافَ الْأَوَّلِيَّ فِي الْمَدْرَسَةِ. | Nous avons appris les premiers secours à l'école.
ar:sante:haqiba-isaf | حَقِيبَةُ إِسْعَافٍ | trousse de premiers secours | n | B1 | ḥaqība isʿāf | حَقَائِبُ إِسْعَافٍ | فِي السَّيَّارَةِ حَقِيبَةُ إِسْعَافٍ. | Il y a une trousse de premiers secours dans la voiture.
ar:sante:saddada-udhun | سَدَّادَةُ أُذُنٍ | bouchon d'oreille | n | B1 | saddāda udhun | سَدَّادَاتُ أُذُنٍ | أَضَعُ سَدَّادَةَ أُذُنٍ لِأَنَامَ. | Je mets un bouchon d'oreille pour dormir.
ar:frequence:nazafa | نَزَفَ | saigner | v | B2 | nazafa | يَنْزِفُ · نَزْفٌ | نَزَفَ الْجُرْحُ كَثِيرًا. | La plaie a beaucoup saigné.
ar:frequence:jurthuma | جُرْثُومَةٌ | microbe | n | B2 | jurthūma | جَرَاثِيمُ | تَنْمُو الْجُرْثُومَةُ فِي الْمَاءِ الْقَذِرِ. | Le microbe se développe dans l'eau sale.
ar:frequence:nabd | نَبْضٌ | pouls | n | B2 | nabḍ | - | يَقِيسُ الطَّبِيبُ نَبْضَ الْمَرِيضِ. | Le médecin prend le pouls du malade.
ar:frequence:is-hal | إِسْهَالٌ | diarrhée | n | B2 | is-hāl | - | أُصِيبَ الطِّفْلُ بِإِسْهَالٍ شَدِيدٍ. | L'enfant a eu une forte diarrhée.
ar:frequence:himya | حِمْيَةٌ | régime (alimentaire) | n | B2 | ḥimya | - | يَتَّبِعُ الْمَرِيضُ حِمْيَةً قَاسِيَةً. | Le malade suit un régime strict.
ar:sante:damad | ضَمَادٌ | pansement | n | B2 | ḍamād | ضَمَادَاتٌ | وَضَعَ الطَّبِيبُ ضَمَادًا عَلَى الْجُرْحِ. | Le médecin a mis un pansement sur la plaie.
ar:frequence:hamil | حَامِلٌ | enceinte ; porteur | adj | B2 | ḥāmil | حَوَامِلُ | الْمَرْأَةُ الْحَامِلُ تَزُورُ الطَّبِيبَ كُلَّ شَهْرٍ. | La femme enceinte consulte le médecin chaque mois.
ar:frequence:intahara | اِنْتَحَرَ | se suicider | v | B2 | intaḥara | يَنْتَحِرُ · اِنْتِحَارٌ | حَرَّمَ الْإِسْلَامُ أَنْ يَنْتَحِرَ الْإِنْسَانُ. | L'islam a interdit à l'homme de se suicider.
ar:frequence:ama | أَعْمَى | aveugle | adj | B2 | aʿmā | عَمْيَاءُ · عُمْيٌ | سَاعَدَ الْوَلَدُ رَجُلًا أَعْمَى عَلَى عُبُورِ الطَّرِيقِ. | Le garçon a aidé un aveugle à traverser la route.
ar:frequence:manaa-immunite | مَنَاعَةٌ | immunité | n | B2 | manāʿa | - | تُقَوِّي الْفَوَاكِهُ مَنَاعَةَ الْجِسْمِ. | Les fruits renforcent l'immunité du corps.
ar:frequence:janin | جَنِينٌ | fœtus | n | B2 | janīn | أَجِنَّةٌ | يَنْمُو الْجَنِينُ فِي بَطْنِ أُمِّهِ. | Le fœtus se développe dans le ventre de sa mère.
ar:frequence:iaqa | إِعَاقَةٌ | handicap | n | B2 | iʿāqa | إِعَاقَاتٌ | يُسَاعِدُ الْمَرْكَزُ الْأَطْفَالَ ذَوِي الْإِعَاقَةِ. | Le centre aide les enfants en situation de handicap.
ar:frequence:junun | جُنُونٌ | folie | n | B2 | junūn | - | قِيَادَةُ السَّيَّارَةِ بِهٰذِهِ السُّرْعَةِ جُنُونٌ. | Conduire la voiture à cette vitesse est de la folie.
ar:frequence:iktiab | اِكْتِئَابٌ | dépression | n | B2 | iktiʾāb | - | يُعَالِجُ الطَّبِيبُ الْمَرِيضَ مِنَ الِاكْتِئَابِ. | Le médecin soigne le malade de sa dépression.
ar:frequence:nazif | نَزِيفٌ | hémorragie | n | B2 | nazīf | - | أَوْقَفَ الطَّبِيبُ النَّزِيفَ بِسُرْعَةٍ. | Le médecin a arrêté l'hémorragie rapidement.
ar:frequence:tatim | تَطْعِيمٌ | vaccination, greffe | n | B2 | taṭʿīm | - | تَطْعِيمُ الْأَطْفَالِ يَحْمِيهِمْ مِنَ الْأَمْرَاضِ. | La vaccination des enfants les protège des maladies.
ar:frequence:tadkhin | تَدْخِينٌ | tabagisme | n | B2 | tadkhīn | - | التَّدْخِينُ ضَارٌّ بِالصِّحَّةِ. | Le tabagisme est nocif pour la santé.
ar:frequence:da | دَاءٌ | maladie, mal | n | B2 | dāʾ | أَدْوَاءٌ | لِكُلِّ دَاءٍ دَوَاءٌ. | Chaque mal a son remède.
ar:sante:tafh-jildi | طَفْحٌ جِلْدِيٌّ | éruption cutanée, érythème | n | B2 | ṭafḥ jildī | - | ظَهَرَ طَفْحٌ جِلْدِيٌّ عَلَى جِسْمِ الطِّفْلِ. | Une éruption est apparue sur le corps de l'enfant.
ar:sante:naqqala | نَقَّالَةٌ | brancard | n | B2 | naqqāla | نَقَّالَاتٌ | حَمَلَ الْمُسْعِفُونَ الْجَرِيحَ عَلَى نَقَّالَةٍ. | Les secouristes ont transporté le blessé sur un brancard.
ar:sante:laqqaha | لَقَّحَ | vacciner | v | B2 | laqqaḥa | يُلَقِّحُ · تَلْقِيحٌ | لَقَّحَ الطَّبِيبُ الطِّفْلَ ضِدَّ الْحَصْبَةِ. | Le médecin a vacciné l'enfant contre la rougeole.
ar:sante:mudadd-hayawiyy | مُضَادٌّ حَيَوِيٌّ | antibiotique | n | B2 | muḍādd ḥayawiyy | مُضَادَّاتٌ حَيَوِيَّةٌ | وَصَفَ الطَّبِيبُ مُضَادًّا حَيَوِيًّا لِلْعَدْوَى. | Le médecin a prescrit un antibiotique contre l'infection.
ar:sante:athar-janibiyy | أَثَرٌ جَانِبِيٌّ | effet secondaire | n | B2 | athar jānibiyy | آثَارٌ جَانِبِيَّةٌ | ظَهَرَ أَثَرٌ جَانِبِيٌّ بَعْدَ تَنَاوُلِ الدَّوَاءِ. | Un effet secondaire est apparu après la prise du médicament.
ar:sante:rabw | رَبْوٌ | asthme | n | B2 | rabw | - | يَحْمِلُ مَرِيضُ الرَّبْوِ جِهَازًا لِلتَّنَفُّسِ. | Le patient asthmatique porte un appareil pour respirer.
ar:sante:da-as-sukkariyy | دَاءُ السُّكَّرِيِّ | diabète | n | B2 | dāʾ as-sukkariyy | - | يُعَانِي عَمِّي مِنْ دَاءِ السُّكَّرِيِّ. | Mon oncle souffre de diabète.
ar:sante:irtifa-daght-ad-dam | اِرْتِفَاعُ ضَغْطِ الدَّمِ | hypertension | n | B2 | irtifāʿ ḍaghṭ ad-dam | - | يُسَبِّبُ الْمِلْحُ الْكَثِيرُ ارْتِفَاعَ ضَغْطِ الدَّمِ. | Trop de sel provoque l'hypertension.
ar:sante:ghurza | غُرْزَةٌ | point de suture | n | B2 | ghurza | غُرَزٌ | وَضَعَ الطَّبِيبُ ثَلَاثَ غُرَزٍ فِي الْجُرْحِ. | Le médecin a mis trois points de suture à la plaie.
ar:sante:ghathayan | غَثَيَانٌ | nausée | n | B2 | ghathayān | - | أَشْعُرُ بِغَثَيَانٍ فِي السَّيَّارَةِ. | J'ai la nausée en voiture.
ar:sante:qaa | قَاءَ | vomir | v | B2 | qāʾa | يَقِيءُ · قَيْءٌ | قَاءَ الطِّفْلُ بَعْدَ الْأَكْلِ. | L'enfant a vomi après le repas.
ar:sante:naqaha | نَقَاهَةٌ | convalescence | n | B2 | naqāha | - | يَقْضِي الْمَرِيضُ فَتْرَةَ النَّقَاهَةِ فِي الْبَيْتِ. | Le malade passe sa convalescence à la maison.
ar:sante:isafat-awwaliyya | إِسْعَافَاتٌ أَوَّلِيَّةٌ | premiers secours | n | B2 | isʿāfāt awwaliyya | - | تَعَلَّمْنَا الْإِسْعَافَاتِ الْأَوَّلِيَّةَ فِي الْمَدْرَسَةِ. | Nous avons appris les premiers secours à l'école.
ar:sante:riaya-sihhiyya | رِعَايَةٌ صِحِّيَّةٌ | soins de santé | n | B2 | riʿāya ṣiḥḥiyya | - | تُقَدِّمُ الدَّوْلَةُ رِعَايَةً صِحِّيَّةً مَجَّانِيَّةً. | L'État fournit des soins de santé gratuits.
ar:sante:tamin-sihhiyy | تَأْمِينٌ صِحِّيٌّ | assurance maladie | n | B2 | taʾmīn ṣiḥḥiyy | - | يَدْفَعُ الْمُوَظَّفُ اشْتِرَاكًا فِي التَّأْمِينِ الصِّحِّيِّ. | L'employé verse une cotisation à l'assurance maladie.
ar:sante:milaff-tibbiyy | مِلَفٌّ طِبِّيٌّ | dossier médical | n | B2 | milaff ṭibbiyy | مِلَفَّاتٌ طِبِّيَّةٌ | فَتَحَتِ الْمُمَرِّضَةُ الْمِلَفَّ الطِّبِّيَّ لِلْمَرِيضِ. | L'infirmière a ouvert le dossier médical du patient.
ar:sante:mud | مُعْدٍ | contagieux | adj | B2 | muʿd | مُعْدِيَةٌ | الزُّكَامُ مَرَضٌ مُعْدٍ. | Le rhume est une maladie contagieuse.
ar:sante:jaiha | جَائِحَةٌ | pandémie | n | B2 | jāʾiḥa | جَوَائِحُ | غَيَّرَتِ الْجَائِحَةُ حَيَاةَ النَّاسِ. | La pandémie a changé la vie des gens.
ar:sante:hajr-sihhiyy | حَجْرٌ صِحِّيٌّ | quarantaine | n | B2 | ḥajr ṣiḥḥiyy | - | بَقِيَ الْمُسَافِرُ فِي الْحَجْرِ الصِّحِّيِّ أُسْبُوعَيْنِ. | Le voyageur est resté en quarantaine deux semaines.
ar:sante:ghurfa-al-amaliyyat | غُرْفَةُ الْعَمَلِيَّاتِ | bloc opératoire | n | B2 | ghurfa al-ʿamaliyyāt | - | دَخَلَ الْجَرَّاحُ غُرْفَةَ الْعَمَلِيَّاتِ. | Le chirurgien est entré dans le bloc opératoire.
ar:sante:sihha-amma | صِحَّةٌ عَامَّةٌ | santé publique | n | B2 | ṣiḥḥa ʿāmma | - | تَهْتَمُّ وِزَارَةُ الصِّحَّةِ بِالصِّحَّةِ الْعَامَّةِ. | Le ministère de la Santé s'occupe de la santé publique.
ar:sante:mualij | مُعَالِجٌ | thérapeute | n | B2 | muʿālij | مُعَالِجُونَ | يَزُورُ الْمَرِيضُ الْمُعَالِجَ كُلَّ أُسْبُوعٍ. | Le patient rend visite au thérapeute chaque semaine.
ar:sante:duwar | دُوَارٌ | vertige, étourdissement | n | B2 | duwār | - | أَصَابَنِي دُوَارٌ عِنْدَمَا وَقَفْتُ بِسُرْعَةٍ. | J'ai eu un vertige quand je me suis levé vite.
ar:sante:imsak | إِمْسَاكٌ | constipation | n | B2 | imsāk | - | يُسَاعِدُ شُرْبُ الْمَاءِ عَلَى عِلَاجِ الْإِمْسَاكِ. | Boire de l'eau aide à soigner la constipation.
ar:sante:darba-shams | ضَرْبَةُ شَمْسٍ | insolation, coup de chaleur | n | B2 | ḍarba shams | ضَرَبَاتُ شَمْسٍ | أُصِيبَ الْعَامِلُ بِضَرْبَةِ شَمْسٍ فِي الصَّيْفِ. | L'ouvrier a fait une insolation en été.
ar:sante:kulistirul | كُولِيسْتِرُولٌ | cholestérol | n | B2 | kūlīstirūl | - | يَرْفَعُ الدُّهْنُ الْكَثِيرُ الْكُولِيسْتِرُولَ فِي الدَّمِ. | Trop de graisse augmente le cholestérol dans le sang.
ar:sante:iltihab-al-mafasil | اِلْتِهَابُ الْمَفَاصِلِ | arthrite | n | B2 | iltihāb al-mafāṣil | - | يُؤْلِمُ اِلْتِهَابُ الْمَفَاصِلِ جَدَّتِي فِي الشِّتَاءِ. | L'arthrite fait souffrir ma grand-mère en hiver.
ar:sante:sammaa-tibbiyya | سَمَّاعَةٌ طِبِّيَّةٌ | stéthoscope | n | B2 | sammāʿa ṭibbiyya | سَمَّاعَاتٌ طِبِّيَّةٌ | وَضَعَ الطَّبِيبُ السَّمَّاعَةَ الطِّبِّيَّةَ عَلَى صَدْرِي. | Le médecin a posé le stéthoscope sur ma poitrine.
ar:sante:jura-zaida | جُرْعَةٌ زَائِدَةٌ | surdose | n | B2 | jurʿa zāʾida | جُرُعَاتٌ زَائِدَةٌ | الْجُرْعَةُ الزَّائِدَةُ مِنَ الدَّوَاءِ خَطِيرَةٌ. | Une surdose de médicament est dangereuse.
ar:sante:haqana | حَقَنَ | injecter | v | B2 | ḥaqana | يَحْقِنُ · حَقْنٌ | حَقَنَتِ الْمُمَرِّضَةُ الْمَرِيضَ بِالدَّوَاءِ. | L'infirmière a injecté le médicament au malade.
ar:sante:madda-ghidhaiyya | مَادَّةٌ غِذَائِيَّةٌ | nutriment, aliment nutritif | n | B2 | mādda ghidhāʾiyya | مَوَادُّ غِذَائِيَّةٌ | الْحَلِيبُ مَادَّةٌ غِذَائِيَّةٌ مُفِيدَةٌ. | Le lait est un aliment nutritif et bénéfique.
ar:sante:mutalazima | مُتَلَازِمَةٌ | syndrome | n | B2 | mutalāzima | مُتَلَازِمَاتٌ | تُسَمَّى هٰذِهِ الْحَالَةُ مُتَلَازِمَةَ التَّعَبِ الْمُزْمِنِ. | Cet état s'appelle le syndrome de fatigue chronique.
ar:sante:mudmin | مُدْمِنٌ | dépendant, toxicomane | n | B2 | mudmin | مُدْمِنُونَ | يَحْتَاجُ الْمُدْمِنُ إِلَى مُسَاعَدَةِ الْأَطِبَّاءِ. | Le toxicomane a besoin de l'aide des médecins.
ar:sante:ilaj-kimyaiyy | عِلَاجٌ كِيمْيَائِيٌّ | chimiothérapie | n | B2 | ʿilāj kīmyāʾiyy | - | يَتَلَقَّى الْمَرِيضُ الْعِلَاجَ الْكِيمْيَائِيَّ فِي الْمُسْتَشْفَى. | Le patient reçoit sa chimiothérapie à l'hôpital.
ar:sante:kammada | كَمَّادَةٌ | compresse | n | B2 | kammāda | كَمَّادَاتٌ | وَضَعَتِ الْأُمُّ كَمَّادَةً بَارِدَةً عَلَى جَبِينِ الطِّفْلِ. | La mère a posé une compresse froide sur le front de l'enfant.
ar:sante:irhaq | إِرْهَاقٌ | épuisement | n | B2 | irhāq | - | أَصَابَهُ إِرْهَاقٌ شَدِيدٌ مِنْ كَثْرَةِ الْعَمَلِ. | Il a été pris d'un grand épuisement à force de travailler.
ar:sante:da-udal | دَاءٌ عُضَالٌ | maladie incurable | n | B2 | dāʾ ʿuḍāl | - | يُعَانِي الرَّجُلُ مِنْ دَاءٍ عُضَالٍ. | L'homme souffre d'une maladie incurable.
ar:sante:malariya | مَلَارِيَا | paludisme | n | B2 | malāriyā | - | تَنْقُلُ الْبَعُوضَةُ مَرَضَ الْمَلَارِيَا. | Le moustique transmet le paludisme.
ar:sante:binisilin | بِنِسِلِينٌ | pénicilline | n | B2 | binisilīn | - | اِكْتَشَفَ الْعَالِمُ الْبِنِسِلِينَ بِالصُّدْفَةِ. | Le savant a découvert la pénicilline par hasard.
ar:sante:iltihab-riawiyy | اِلْتِهَابٌ رِئَوِيٌّ | pneumonie | n | B2 | iltihāb riʾawiyy | - | دَخَلَ الْمَرِيضُ الْمُسْتَشْفَى بِسَبَبِ اِلْتِهَابٍ رِئَوِيٍّ. | Le malade est entré à l'hôpital à cause d'une pneumonie.
ar:sante:shalal-al-atfal | شَلَلُ الْأَطْفَالِ | polio | n | B2 | shalal al-aṭfāl | - | يَحْمِي اللِّقَاحُ الْأَطْفَالَ مِنْ شَلَلِ الْأَطْفَالِ. | Le vaccin protège les enfants de la polio.
ar:sante:jirahiyy | جِرَاحِيٌّ | chirurgical | adj | B2 | jirāḥiyy | جِرَاحِيَّةٌ | أُجْرِيَتْ لَهُ عَمَلِيَّةٌ جِرَاحِيَّةٌ نَاجِحَةٌ. | Il a subi une opération chirurgicale réussie.
ar:sante:hasba | حَصْبَةٌ | rougeole | n | B2 | ḥaṣba | - | ظَهَرَتِ الْحَصْبَةُ عِنْدَ بَعْضِ التَّلَامِيذِ. | La rougeole est apparue chez quelques élèves.
ar:sante:shaqiqa | شَقِيقَةٌ | migraine | n | B2 | shaqīqa | - | تُعَانِي أُمِّي مِنْ شَقِيقَةٍ تَدُومُ يَوْمًا كَامِلًا. | Ma mère souffre d'une migraine qui dure toute une journée.
ar:sante:qaml | قَمْلٌ | poux | n | B2 | qaml | - | ظَهَرَ الْقَمْلُ فِي شَعْرِ بَعْضِ الْأَوْلَادِ. | Des poux sont apparus dans les cheveux de certains enfants.
ar:sante:ilaj-tabiiyy | عِلَاجٌ طَبِيعِيٌّ | kinésithérapie, physiothérapie | n | B2 | ʿilāj ṭabīʿiyy | - | يَحْتَاجُ الْمَرِيضُ إِلَى الْعِلَاجِ الطَّبِيعِيِّ لِيَمْشِيَ مِنْ جَدِيدٍ. | Le malade a besoin de kinésithérapie pour remarcher.
ar:sante:nukaf | نُكَافٌ | oreillons | n | B2 | nukāf | - | تَوَرَّمَ خَدُّ الطِّفْلِ بِسَبَبِ النُّكَافِ. | La joue de l'enfant a gonflé à cause des oreillons.
ar:sante:tawil-an-nazar | طَوِيلُ النَّظَرِ | hypermétrope | adj | B2 | ṭawīl an-naẓar | طَوِيلَةُ النَّظَرِ | جَدِّي طَوِيلُ النَّظَرِ فَيَقْرَأُ بِنَظَّارَةٍ. | Mon grand-père est hypermétrope, alors il lit avec des lunettes.
ar:sante:qurha | قُرْحَةٌ | ulcère | n | B2 | qurḥa | قُرَحٌ | عِنْدَ الرَّجُلِ قُرْحَةٌ فِي الْمَعِدَةِ. | L'homme a un ulcère à l'estomac.
ar:sante:musif | مُسْعِفٌ | secouriste | n | B2 | musʿif | مُسْعِفُونَ | وَصَلَ الْمُسْعِفُ إِلَى مَكَانِ الْحَادِثِ. | Le secouriste est arrivé sur les lieux de l'accident.
ar:sante:sukkar-ad-dam | سُكَّرُ الدَّمِ | glycémie, taux de sucre dans le sang | n | B2 | sukkar ad-dam | - | يَقِيسُ الْمَرِيضُ سُكَّرَ الدَّمِ كُلَّ صَبَاحٍ. | Le malade mesure sa glycémie chaque matin.
ar:sante:nawba-hala | نَوْبَةُ هَلَعٍ | crise d'angoisse | n | B2 | nawba halaʿ | نَوْبَاتُ هَلَعٍ | أُصِيبَتْ بِنَوْبَةِ هَلَعٍ فِي الزِّحَامِ. | Elle a eu une crise d'angoisse dans la foule.
ar:sante:faqd-adh-dhakira | فَقْدُ الذَّاكِرَةِ | perte de mémoire | n | B2 | faqd adh-dhākira | - | سَبَّبَ الْحَادِثُ فَقْدَ الذَّاكِرَةِ لِلسَّائِقِ. | L'accident a causé une perte de mémoire au conducteur.
ar:sante:faqd-as-sam | فَقْدُ السَّمْعِ | perte auditive | n | B2 | faqd as-samʿ | - | يُسَبِّبُ الضَّجِيجُ الْعَالِي فَقْدَ السَّمْعِ. | Le bruit fort provoque la perte de l'audition.
ar:sante:ada | أَعْدَى | contaminer, transmettre une maladie | v | B2 | aʿdā | يُعْدِي · إِعْدَاءٌ | أَعْدَى الْمَرِيضُ أَخَاهُ بِالزُّكَامِ. | Le malade a passé son rhume à son frère.
ar:sante:ihmirar | اِحْمِرَارٌ | rougeur | n | B2 | iḥmirār | - | ظَهَرَ اِحْمِرَارٌ حَوْلَ الْجُرْحِ. | Une rougeur est apparue autour de la plaie.
ar:sante:bakhkhakh | بَخَّاخٌ | inhalateur, spray | n | B2 | bakhkhākh | بَخَّاخَاتٌ | يَسْتَعْمِلُ مَرِيضُ الرَّبْوِ بَخَّاخًا. | Le patient asthmatique utilise un inhalateur.
ar:sante:iltihab-az-zaida-ad-dudiyya | اِلْتِهَابُ الزَّائِدَةِ الدُّودِيَّةِ | appendicite | n | B2 | iltihāb az-zāʾida ad-dūdiyya | - | أُجْرِيَتْ لِلطِّفْلِ عَمَلِيَّةٌ بِسَبَبِ اِلْتِهَابِ الزَّائِدَةِ الدُّودِيَّةِ. | L'enfant a été opéré à cause d'une appendicite.
ar:sante:tarikh-maradiyy | تَارِيخٌ مَرَضِيٌّ | antécédents médicaux | n | B2 | tārīkh maraḍiyy | - | سَأَلَ الطَّبِيبُ الْمَرِيضَ عَنْ تَارِيخِهِ الْمَرَضِيِّ. | Le médecin a interrogé le patient sur ses antécédents médicaux.
ar:sante:marad-nafsiyy | مَرَضٌ نَفْسِيٌّ | maladie mentale | n | B2 | maraḍ nafsiyy | أَمْرَاضٌ نَفْسِيَّةٌ | الْمَرَضُ النَّفْسِيُّ يَحْتَاجُ إِلَى عِلَاجٍ وَصَبْرٍ. | La maladie mentale demande des soins et de la patience.
ar:sante:liqah-al-infilunza | لِقَاحُ الْإِنْفِلُونْزَا | vaccin contre la grippe | n | B2 | liqāḥ al-infilūnzā | - | يَأْخُذُ كِبَارُ السِّنِّ لِقَاحَ الْإِنْفِلُونْزَا كُلَّ خَرِيفٍ. | Les personnes âgées font le vaccin contre la grippe chaque automne.
ar:sante:bi-dun-wasfa | بِدُونِ وَصْفَةٍ | sans ordonnance | adv | B2 | bi-dūn waṣfa | - | يُبَاعُ هٰذَا الدَّوَاءُ بِدُونِ وَصْفَةٍ. | Ce médicament se vend sans ordonnance.
ar:sante:bi-wasfa-tibbiyya | بِوَصْفَةٍ طِبِّيَّةٍ | sur ordonnance | adv | B2 | bi-waṣfa ṭibbiyya | - | لَا يُبَاعُ هٰذَا الدَّوَاءُ إِلَّا بِوَصْفَةٍ طِبِّيَّةٍ. | Ce médicament ne se vend que sur ordonnance.
ar:sante:alam-hadd | أَلَمٌ حَادٌّ | douleur vive | n | B2 | alam ḥādd | آلَامٌ حَادَّةٌ | شَعَرْتُ بِأَلَمٍ حَادٍّ فِي بَطْنِي. | J'ai senti une douleur vive au ventre.
ar:sante:aqqama | عَقَّمَ | stériliser, désinfecter | v | B2 | ʿaqqama | يُعَقِّمُ · تَعْقِيمٌ | عَقَّمَتِ الْمُمَرِّضَةُ الْأَدَوَاتِ قَبْلَ الْعَمَلِيَّةِ. | L'infirmière a stérilisé les instruments avant l'opération.
ar:sante:mutahhir | مُطَهِّرٌ | désinfectant, antiseptique | n | B2 | muṭahhir | مُطَهِّرَاتٌ | وَضَعَ الطَّبِيبُ مُطَهِّرًا عَلَى الْجُرْحِ. | Le médecin a mis un antiseptique sur la plaie.
ar:sante:usr-al-qiraa | عُسْرُ الْقِرَاءَةِ | dyslexie | n | B2 | ʿusr al-qirāʾa | - | يُعَانِي الطِّفْلُ مِنْ عُسْرِ الْقِرَاءَةِ. | L'enfant souffre de dyslexie.
ar:sante:ijhad | إِجْهَادٌ | surmenage, stress | n | B2 | ijhād | - | يُسَبِّبُ الْإِجْهَادُ آلَامًا فِي الرَّأْسِ. | Le surmenage provoque des douleurs à la tête.
ar:sante:suubat-at-taallum | صُعُوبَاتُ التَّعَلُّمِ | troubles de l'apprentissage | n | B2 | ṣuʿūbāt at-taʿallum | - | يُعَانِي الطِّفْلُ مِنْ صُعُوبَاتِ التَّعَلُّمِ. | L'enfant souffre de troubles de l'apprentissage.
ar:sante:tashannuj | تَشَنُّجٌ | crampe, spasme | n | B2 | tashannuj | تَشَنُّجَاتٌ | أُصِيبَ الرِّيَاضِيُّ بِتَشَنُّجٍ فِي سَاقِهِ. | Le sportif a eu une crampe à la jambe.
ar:sante:shadd-adali | شَدٌّ عَضَلِيٌّ | élongation | n | B2 | shadd ʿaḍalī | - | أُصِيبَ اللَّاعِبُ بِشَدٍّ عَضَلِيٍّ. | Le joueur a eu une élongation.
ar:sante:ghayr-mudakhkhin | غَيْرُ مُدَخِّنٍ | non-fumeur | adj | B2 | ghayr mudakhkhin | - | اِخْتَرْتُ غُرْفَةً لِغَيْرِ الْمُدَخِّنِينَ. | J'ai choisi une chambre pour non-fumeurs.
ar:sante:faqid-al-way | فَاقِدُ الْوَعْيِ | inconscient, évanoui | adj | B2 | fāqid al-waʿy | - | وَجَدُوا الْمُصَابَ فَاقِدَ الْوَعْيِ. | Ils ont trouvé le blessé inconscient.
ar:sante:muhtadir | مُحْتَضِرٌ | mourant, agonisant | adj | B2 | muḥtaḍir | مُحْتَضِرَةٌ · مُحْتَضِرُونَ | زَارَ الْأَبْنَاءُ أَبَاهُمُ الْمُحْتَضِرَ. | Les enfants ont rendu visite à leur père mourant.
ar:sante:iltiwa | اِلْتِوَاءٌ | entorse | n | B2 | iltiwāʾ | - | أُصِيبَ اللَّاعِبُ بِالْتِوَاءٍ فِي الْكَاحِلِ. | Le joueur s'est fait une entorse à la cheville.
ar:frequence:khaddara | خَدَّرَ | anesthésier | v | C1 | khaddara | يُخَدِّرُ · تَخْدِيرٌ | خَدَّرَ الطَّبِيبُ الْمَرِيضَ قَبْلَ الْعَمَلِيَّةِ. | Le médecin a anesthésié le patient avant l'opération.
ar:frequence:ikhtanaqa | اِخْتَنَقَ | s'étouffer, étouffer | v | C1 | ikhtanaqa | يَخْتَنِقُ · اِخْتِنَاقٌ | اِخْتَنَقَ الرَّجُلُ مِنَ الدُّخَانِ. | L'homme a suffoqué à cause de la fumée.
ar:frequence:asamm | أَصَمُّ | sourd | adj | C1 | aṣamm | صَمَّاءُ · صُمٌّ | تَعَلَّمَ الْأَصَمُّ لُغَةَ الْإِشَارَةِ. | Le sourd a appris la langue des signes.
ar:frequence:aqim | عَقِيمٌ | stérile | adj | C1 | ʿaqīm | عَقِيمَةٌ | الْأَرْضُ الْعَقِيمَةُ لَا تُنْبِتُ شَيْئًا. | La terre stérile ne fait rien pousser.
ar:frequence:shalal | شَلَلٌ | paralysie | n | C1 | shalal | - | أَصَابَ الشَّلَلُ رِجْلَهُ بَعْدَ الْحَادِثِ. | La paralysie a atteint sa jambe après l'accident.
ar:frequence:samam | صَمَمٌ | surdité | n | C1 | ṣamam | - | وُلِدَ الطِّفْلُ بِصَمَمٍ فِي أُذُنِهِ الْيُمْنَى. | L'enfant est né avec une surdité à l'oreille droite.
ar:frequence:araq | أَرَقٌ | insomnie | n | C1 | araq | - | يُعَانِي جَدِّي مِنَ الْأَرَقِ لَيْلًا. | Mon grand-père souffre d'insomnie la nuit.
ar:frequence:ghaybuba | غَيْبُوبَةٌ | coma | n | C1 | ghaybūba | - | دَخَلَ الْمَرِيضُ فِي غَيْبُوبَةٍ بَعْدَ الْعَمَلِيَّةِ. | Le malade est entré dans le coma après l'opération.
ar:frequence:ighma | إِغْمَاءٌ | évanouissement | n | C1 | ighmāʾ | - | أُصِيبَتِ الْفَتَاةُ بِإِغْمَاءٍ مِنْ شِدَّةِ الْحَرِّ. | La jeune fille s'est évanouie à cause de la forte chaleur.
ar:frequence:takhdir | تَخْدِيرٌ | anesthésie | n | C1 | takhdīr | - | تُجْرَى الْعَمَلِيَّةُ بَعْدَ التَّخْدِيرِ. | L'opération se fait après l'anesthésie.
ar:frequence:musakkin | مُسَكِّنٌ | calmant | n | C1 | musakkin | مُسَكِّنَاتٌ | أَخَذْتُ مُسَكِّنًا لِأَلَمِ الرَّأْسِ. | J'ai pris un calmant pour le mal de tête.
ar:frequence:marham | مَرْهَمٌ | pommade | n | C1 | marham | مَرَاهِمُ | وَضَعَتِ الْأُمُّ مَرْهَمًا عَلَى الْجُرْحِ. | La mère a mis de la pommade sur la plaie.
ar:frequence:jura-dose | جُرْعَةٌ | dose, gorgée | n | C1 | jurʿa | جُرَعٌ | شَرِبَ الْمَرِيضُ جُرْعَةً مِنَ الدَّوَاءِ. | Le malade a bu une dose de médicament.
ar:frequence:nawba | نَوْبَةٌ | tour, crise | n | C1 | nawba | نَوْبَاتٌ | أَصَابَتِ الرَّجُلَ نَوْبَةُ سُعَالٍ شَدِيدَةٌ. | Une forte quinte de toux a saisi l'homme.
ar:sante:shakhkhasa | شَخَّصَ | diagnostiquer | v | C1 | shakhkhaṣa | يُشَخِّصُ · تَشْخِيصٌ | شَخَّصَ الطَّبِيبُ الْمَرَضَ مِنْ أَعْرَاضِهِ. | Le médecin a diagnostiqué la maladie d'après ses symptômes.
ar:sante:hijama | حِجَامَةٌ | hijama, ventouses | n | C1 | ḥijāma | - | يَعْرِفُ كَثِيرٌ مِنَ النَّاسِ الْحِجَامَةَ طَرِيقَةً لِلْعِلَاجِ. | Beaucoup de gens connaissent la hijama comme méthode de soin.
ar:sante:kharaf | خَرَفٌ | démence, sénilité | n | C1 | kharaf | - | يُصِيبُ الْخَرَفُ بَعْضَ كِبَارِ السِّنِّ. | La démence touche certaines personnes âgées.
ar:sante:muzmin | مُزْمِنٌ | chronique | adj | C1 | muzmin | مُزْمِنَةٌ | السُّكَّرِيُّ مَرَضٌ مُزْمِنٌ. | Le diabète est une maladie chronique.
ar:sante:waridiyy | وَرِيدِيٌّ | intraveineux | adj | C1 | warīdiyy | وَرِيدِيَّةٌ | أَخَذَ الْمَرِيضُ حَقْنَةً وَرِيدِيَّةً. | Le malade a reçu une injection intraveineuse.
ar:sante:naql-ad-dam | نَقْلُ الدَّمِ | transfusion | n | C1 | naql ad-dam | - | اِحْتَاجَ الْجَرِيحُ إِلَى نَقْلِ الدَّمِ. | Le blessé a eu besoin d'une transfusion sanguine.
ar:sante:tahil | تَأْهِيلٌ | rééducation, réinsertion | n | C1 | taʾhīl | - | يَبْدَأُ تَأْهِيلُ الْمَرِيضِ بَعْدَ الْعَمَلِيَّةِ. | La rééducation du malade commence après l'opération.
ar:sante:ilajiyy | عِلَاجِيٌّ | thérapeutique | adj | C1 | ʿilājiyy | عِلَاجِيَّةٌ | لِهٰذَا الدَّوَاءِ أَثَرٌ عِلَاجِيٌّ وَاضِحٌ. | Ce médicament a un effet thérapeutique évident.
ar:sante:insulin | إِنْسُولِينٌ | insuline | n | C1 | insūlīn | - | يَحْقِنُ مَرِيضُ السُّكَّرِيِّ نَفْسَهُ بِالْإِنْسُولِينِ. | Le diabétique s'injecte de l'insuline.
ar:sante:julukuz | جُلُوكُوزٌ | glucose | n | C1 | julūkūz | - | يَحْتَاجُ الدِّمَاغُ إِلَى الْجُلُوكُوزِ. | Le cerveau a besoin de glucose.
ar:sante:ilm-wazaif-al-ada | عِلْمُ وَظَائِفِ الْأَعْضَاءِ | physiologie | n | C1 | ʿilm waẓāʾif al-aʿḍāʾ | - | يَدْرُسُ طُلَّابُ الطِّبِّ عِلْمَ وَظَائِفِ الْأَعْضَاءِ. | Les étudiants en médecine étudient la physiologie.
ar:sante:tibb-nafsiyy | طِبٌّ نَفْسِيٌّ | psychiatrie | n | C1 | ṭibb nafsiyy | - | تَخَصَّصَ الطَّبِيبُ فِي الطِّبِّ النَّفْسِيِّ. | Le médecin s'est spécialisé en psychiatrie.
ar:sante:iltihab-al-kabid | اِلْتِهَابُ الْكَبِدِ | hépatite | n | C1 | iltihāb al-kabid | - | اِلْتِهَابُ الْكَبِدِ مَرَضٌ خَطِيرٌ. | L'hépatite est une maladie grave.
ar:sante:jism-mudadd | جِسْمٌ مُضَادٌّ | anticorps | n | C1 | jism muḍādd | أَجْسَامٌ مُضَادَّةٌ | يُنْتِجُ الْجِسْمُ أَجْسَامًا مُضَادَّةً ضِدَّ الْفَيْرُوسِ. | Le corps produit des anticorps contre le virus.
ar:sante:afyun | أَفْيُونٌ | opium | n | C1 | afyūn | - | يُسْتَخْرَجُ الْمُورْفِينُ الطِّبِّيُّ مِنَ الْأَفْيُونِ. | La morphine médicale est extraite de l'opium.
ar:sante:saririyy | سَرِيرِيٌّ | clinique | adj | C1 | sarīriyy | سَرِيرِيَّةٌ | يَقُومُ الطَّبِيبُ بِدِرَاسَةٍ سَرِيرِيَّةٍ لِلدَّوَاءِ. | Le médecin mène une étude clinique du médicament.
ar:sante:adrinalin | أَدْرِينَالِينٌ | adrénaline | n | C1 | adrīnālīn | - | يَرْفَعُ الْخَوْفُ مُسْتَوَى الْأَدْرِينَالِينِ فِي الدَّمِ. | La peur augmente le taux d'adrénaline dans le sang.
ar:sante:khumul | خُمُولٌ | léthargie, torpeur | n | C1 | khumūl | - | أَشْعُرُ بِخُمُولٍ فِي الصَّبَاحِ. | Je ressens de la torpeur le matin.
ar:sante:intikas | اِنْتِكَاسٌ | rechute | n | C1 | intikās | اِنْتِكَاسَاتٌ | أُصِيبَ الْمَرِيضُ بِانْتِكَاسٍ بَعْدَ أَسَابِيعَ مِنَ الْعِلَاجِ. | Le malade a fait une rechute après des semaines de traitement.
ar:sante:mihqana | مِحْقَنَةٌ | seringue | n | C1 | miḥqana | مَحَاقِنُ | مَلَأَتِ الْمُمَرِّضَةُ الْمِحْقَنَةَ بِالدَّوَاءِ. | L'infirmière a rempli la seringue de médicament.
ar:sante:kalab | كَلَبٌ | rage (maladie) | n | C1 | kalab | - | يَنْقُلُ الْكَلْبُ الْمَسْعُورُ دَاءَ الْكَلَبِ. | Le chien enragé transmet la rage.
ar:sante:ilm-al-adwiya | عِلْمُ الْأَدْوِيَةِ | pharmacologie | n | C1 | ʿilm al-adwiya | - | يَدْرُسُ الصَّيْدَلِيُّ عِلْمَ الْأَدْوِيَةِ. | Le pharmacien étudie la pharmacologie.
ar:sante:wiqaiyy | وِقَائِيٌّ | préventif | adj | C1 | wiqāʾiyy | وِقَائِيَّةٌ | الْفَحْصُ الدَّوْرِيُّ إِجْرَاءٌ وِقَائِيٌّ مُهِمٌّ. | Le contrôle périodique est une mesure préventive importante.
ar:sante:istinshaq | اِسْتِنْشَاقٌ | inhalation | n | C1 | istinshāq | - | يُسَاعِدُ اسْتِنْشَاقُ الْبُخَارِ عَلَى فَتْحِ الْأَنْفِ. | Inhaler de la vapeur aide à dégager le nez.
ar:sante:mashraha | مَشْرَحَةٌ | morgue | n | C1 | mashraḥa | مَشَارِحُ | نُقِلَتِ الْجُثَّةُ إِلَى الْمَشْرَحَةِ. | Le corps a été transporté à la morgue.
ar:sante:ikzima | إِكْزِيمَا | eczéma | n | C1 | ikzīmā | - | تُعَانِي الطِّفْلَةُ مِنْ إِكْزِيمَا فِي يَدَيْهَا. | La fillette souffre d'eczéma aux mains.
ar:sante:halwasa | هَلْوَسَةٌ | hallucination | n | C1 | halwasa | هَلْوَسَاتٌ | عَانَى الْمَرِيضُ مِنْ هَلْوَسَةٍ بَعْدَ الْحُمَّى. | Le malade a eu des hallucinations après la fièvre.
ar:sante:mahmum | مَحْمُومٌ | fiévreux | adj | C1 | maḥmūm | مَحْمُومَةٌ · مَحْمُومُونَ | بَقِيَ الطِّفْلُ مَحْمُومًا طِوَالَ اللَّيْلِ. | L'enfant est resté fiévreux toute la nuit.
ar:sante:sarataniyy | سَرَطَانِيٌّ | cancéreux | adj | C1 | saraṭāniyy | سَرَطَانِيَّةٌ | فَحَصَ الطَّبِيبُ الْخَلَايَا السَّرَطَانِيَّةَ تَحْتَ الْمِجْهَرِ. | Le médecin a examiné les cellules cancéreuses au microscope.
ar:sante:luthgha | لُثْغَةٌ | défaut de prononciation (zézaiement) | n | C1 | luthgha | - | كَانَ فِي كَلَامِ الطِّفْلِ لُثْغَةٌ خَفِيفَةٌ. | Il y avait un léger zézaiement dans la parole de l'enfant.
ar:sante:iltihab-ash-shuab-al-hawaiyya | اِلْتِهَابُ الشُّعَبِ الْهَوَائِيَّةِ | bronchite | n | C1 | iltihāb ash-shuʿab al-hawāʾiyya | - | اِلْتِهَابُ الشُّعَبِ الْهَوَائِيَّةِ يُسَبِّبُ سُعَالًا شَدِيدًا. | La bronchite provoque une forte toux.
ar:frequence:araj | أَعْرَجُ | boiteux | adj | C2 | aʿraj | عَرْجَاءُ · عُرْجٌ | مَشَى الرَّجُلُ الْأَعْرَجُ بِبُطْءٍ. | L'homme boiteux a marché lentement.
ar:frequence:akhras | أَخْرَسُ | muet | adj | C2 | akhras | خَرْسَاءُ · خُرْسٌ | وَقَفَ الْوَلَدُ أَخْرَسَ مِنَ الْخَوْفِ. | Le garçon est resté muet de peur.
ar:frequence:saqim | سَقِيمٌ | malade, défectueux | adj | C2 | saqīm | سَقِيمَةٌ · سِقَامٌ | زَارَ الطَّبِيبُ الرَّجُلَ السَّقِيمَ فِي بَيْتِهِ. | Le médecin a rendu visite à l'homme malade chez lui.
ar:frequence:darir | ضَرِيرٌ | aveugle | adj | C2 | ḍarīr | ضَرِيرَةٌ | يَتَعَلَّمُ الضَّرِيرُ الْقِرَاءَةَ بِأَصَابِعِهِ. | L'aveugle apprend à lire avec ses doigts.
ar:frequence:jabira | جَبِيرَةٌ | attelle, plâtre | n | C2 | jabīra | جَبَائِرُ | وَضَعَ الطَّبِيبُ جَبِيرَةً عَلَى يَدِ الْوَلَدِ. | Le médecin a posé une attelle sur la main du garçon.
ar:frequence:ama-cecite | عَمًى | cécité | n | C2 | ʿamā | - | أُصِيبَ الرَّجُلُ بِالْعَمَى بَعْدَ الْحَادِثِ. | L'homme a été atteint de cécité après l'accident.
ar:sante:failiyya | فَاعِلِيَّةٌ | efficacité | n | C2 | fāʿiliyya | - | أَثْبَتَتِ التَّجَارِبُ فَاعِلِيَّةَ الدَّوَاءِ. | Les essais ont prouvé l'efficacité du médicament.
ar:sante:wiaiyy | وِعَائِيٌّ | vasculaire | adj | C2 | wiʿāʾiyy | وِعَائِيَّةٌ | يَدْرُسُ الْجَرَّاحُ الْأَمْرَاضَ الْوِعَائِيَّةَ. | Le chirurgien étudie les maladies vasculaires.
ar:sante:murfin | مُورْفِينٌ | morphine | n | C2 | mūrfīn | - | يُعْطِي الطَّبِيبُ الْمُورْفِينَ لِتَخْفِيفِ الْأَلَمِ الشَّدِيدِ. | Le médecin donne de la morphine pour calmer une forte douleur.
ar:sante:khaza | خَزْعَةٌ | biopsie | n | C2 | khazʿa | خَزَعَاتٌ | أَخَذَ الطَّبِيبُ خَزْعَةً مِنَ الْوَرَمِ. | Le médecin a prélevé une biopsie de la tumeur.
ar:sante:sirutunin | سِيرُوتُونِينٌ | sérotonine | n | C2 | sīrūtūnīn | - | يُؤَثِّرُ السِّيرُوتُونِينُ فِي الْمِزَاجِ. | La sérotonine influence l'humeur.
ar:sante:dhuhan | ذُهَانٌ | psychose | n | C2 | dhuhān | - | يُعَالِجُ الطَّبِيبُ النَّفْسِيُّ مَرِيضَ الذُّهَانِ. | Le psychiatre soigne le patient atteint de psychose.
ar:sante:iksir | إِكْسِيرٌ | élixir | n | C2 | iksīr | أَكَاسِيرُ | بَحَثَ الْقُدَمَاءُ عَنْ إِكْسِيرِ الْحَيَاةِ. | Les anciens ont cherché l'élixir de vie.
ar:sante:qibala | قِبَالَةٌ | métier de sage-femme, obstétrique | n | C2 | qibāla | - | دَرَسَتِ الْمَرْأَةُ الْقِبَالَةَ فِي كُلِّيَّةِ الطِّبِّ. | La femme a étudié l'obstétrique à la faculté de médecine.
ar:sante:tibb-al-uyun | طِبُّ الْعُيُونِ | ophtalmologie | n | C2 | ṭibb al-ʿuyūn | - | يَدْرُسُ أَخِي طِبَّ الْعُيُونِ فِي الْجَامِعَةِ. | Mon frère étudie l'ophtalmologie à l'université.
ar:sante:jiraha-al-asab | جِرَاحَةُ الْأَعْصَابِ | neurochirurgie | n | C2 | jirāḥa al-aʿṣāb | - | أُجْرِيَتْ لَهُ جِرَاحَةُ الْأَعْصَابِ بِنَجَاحٍ. | Il a subi une neurochirurgie avec succès.
ar:sante:tanin | طَنِينٌ | bourdonnement d'oreille, acouphène | n | C2 | ṭanīn | - | يَشْكُو الْمَرِيضُ مِنْ طَنِينٍ فِي أُذُنَيْهِ. | Le patient se plaint d'un bourdonnement dans les oreilles.
ar:sante:zuhar | زُحَارٌ | dysenterie | n | C2 | zuḥār | - | أَصَابَهُ الزُّحَارُ بَعْدَ شُرْبِ مَاءٍ مُلَوَّثٍ. | Il a contracté la dysenterie après avoir bu de l'eau polluée.
ar:sante:tasallub-ash-sharayin | تَصَلُّبُ الشَّرَايِينِ | artériosclérose, durcissement des artères | n | C2 | taṣallub ash-sharāyīn | - | يَزِيدُ التَّدْخِينُ مِنْ خَطَرِ تَصَلُّبِ الشَّرَايِينِ. | Le tabac augmente le risque d'artériosclérose.
ar:sante:fart-al-hasasiyya | فَرْطُ الْحَسَاسِيَّةِ | hypersensibilité | n | C2 | farṭ al-ḥasāsiyya | - | يُعَانِي الطِّفْلُ مِنْ فَرْطِ الْحَسَاسِيَّةِ تِجَاهَ الْغُبَارِ. | L'enfant souffre d'hypersensibilité à la poussière.
ar:sante:tifus | تِيفُوسٌ | typhus | n | C2 | tīfūs | - | اِنْتَشَرَ التِّيفُوسُ فِي السُّجُونِ الْقَدِيمَةِ. | Le typhus s'est répandu dans les anciennes prisons.
ar:sante:judari | جُدَرِيٌّ | variole | n | C2 | judarī | - | قَضَى التَّطْعِيمُ عَلَى مَرَضِ الْجُدَرِيِّ. | La vaccination a éliminé la variole.
ar:sante:ibtila | اِبْتِلَاعٌ | ingestion, fait d'avaler | n | C2 | ibtilāʿ | - | اِبْتِلَاعُ الدَّوَاءِ صَعْبٌ عَلَى الطِّفْلِ. | Avaler le médicament est difficile pour l'enfant.
ar:sante:mibda | مِبْضَعٌ | bistouri | n | C2 | mibḍaʿ | مَبَاضِعُ | شَقَّ الْجَرَّاحُ الْجِلْدَ بِالْمِبْضَعِ. | Le chirurgien a incisé la peau avec le bistouri.
ar:sante:taqayyaha | تَقَيَّحَ | suppurer, s'infecter | v | C2 | taqayyaḥa | يَتَقَيَّحُ · تَقَيُّحٌ | تَقَيَّحَ الْجُرْحُ بَعْدَ أَيَّامٍ. | La plaie s'est infectée au bout de quelques jours.
ar:sante:tajannub | تَجَنُّبٌ | évitement, fait d'éviter | n | C2 | tajannub | - | تَجَنُّبُ الْإِفْرَاطِ فِي الْأَكْلِ يَحْمِي الْجِسْمَ. | Éviter l'excès de nourriture protège le corps.
ar:sante:takhfif | تَخْفِيفٌ | atténuation, allègement | n | C2 | takhfīf | - | يُسَاعِدُ هٰذَا الدَّوَاءُ عَلَى تَخْفِيفِ الْأَلَمِ. | Ce médicament aide à atténuer la douleur.
`,
);
