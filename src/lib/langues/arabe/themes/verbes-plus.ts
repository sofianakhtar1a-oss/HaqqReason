/* Le Truchement : thème « Les verbes, plus loin » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const VERBES_PLUS = themeAr(
  "verbes-plus",
  "Les verbes, plus loin",
  "Les verbes des formes dérivées II à X les plus courants, avec leur inaccompli et leur nom d'action.",
  "Activity",
  `
عَلَّمَ | enseigner | v | A2 | ʿallama | يُعَلِّمُ · تَعْلِيمٌ | عَلَّمَ الْمُعَلِّمُ الطُّلَّابَ الْقِرَاءَةَ. | Le professeur a enseigné la lecture aux élèves.
تَعَلَّمَ | apprendre | v | A2 | taʿallama | يَتَعَلَّمُ · تَعَلُّمٌ | تَعَلَّمَ الْوَلَدُ الْعَرَبِيَّةَ. | Le garçon a appris l'arabe.
سَافَرَ | voyager | v | A2 | sāfara | يُسَافِرُ · مُسَافَرَةٌ | سَافَرَ أَبِي إِلَى الْمَغْرِبِ. | Mon père a voyagé au Maroc.
أَرْسَلَ | envoyer | v | A2 | arsala | يُرْسِلُ · إِرْسَالٌ | أَرْسَلَ أَخِي رِسَالَةً إِلَى صَدِيقِهِ. | Mon frère a envoyé une lettre à son ami.
أَرَادَ | vouloir | v | A2 | arāda | يُرِيدُ · إِرَادَةٌ | أَرَادَ الْوَلَدُ أَنْ يَلْعَبَ. | Le garçon a voulu jouer.
تَكَلَّمَ | parler | v | A2 | takallama | يَتَكَلَّمُ · تَكَلُّمٌ | تَكَلَّمَ الرَّجُلُ بِصَوْتٍ هَادِئٍ. | L'homme a parlé d'une voix calme.
سَاعَدَ | aider | v | A2 | sāʿada | يُسَاعِدُ · مُسَاعَدَةٌ | سَاعَدْتُ جَارِي فِي الْعَمَلِ. | J'ai aidé mon voisin dans son travail.
اِنْتَظَرَ | attendre | v | A2 | intaẓara | يَنْتَظِرُ · اِنْتِظَارٌ | اِنْتَظَرْنَا الْحَافِلَةَ طَوِيلًا. | Nous avons longuement attendu le bus.
اِسْتَعْمَلَ | utiliser | v | A2 | istaʿmala | يَسْتَعْمِلُ · اِسْتِعْمَالٌ | اِسْتَعْمَلَ الرَّجُلُ الْمِفْتَاحَ. | L'homme a utilisé la clé.
اِجْتَمَعَ | se réunir | v | A2 | ijtamaʿa | يَجْتَمِعُ · اِجْتِمَاعٌ | اِجْتَمَعَ الْأَصْدِقَاءُ فِي الْبَيْتِ. | Les amis se sont réunis à la maison.
أَخْبَرَ | informer, annoncer | v | A2 | akhbara | يُخْبِرُ · إِخْبَارٌ | أَخْبَرَنِي الْمُعَلِّمُ بِالنَّتِيجَةِ. | Le professeur m'a informé du résultat.
أَعْطَى | donner | v | A2 | aʿṭā | يُعْطِي · إِعْطَاءٌ | أَعْطَى الرَّجُلُ الْفَقِيرَ مَالًا. | L'homme a donné de l'argent au pauvre.
أَدْخَلَ | faire entrer, introduire | v | B1 | adkhala | يُدْخِلُ · إِدْخَالٌ | أَدْخَلَ الْأَبُ الطِّفْلَ الْمَدْرَسَةَ. | Le père a fait entrer l'enfant à l'école.
أَجَابَ | répondre | v | A2 | ajāba | يُجِيبُ · إِجَابَةٌ | أَجَابَ الطَّالِبُ عَنِ السُّؤَالِ. | L'élève a répondu à la question.
أَقَامَ | résider, établir | v | B1 | aqāma | يُقِيمُ · إِقَامَةٌ | أَقَامَ جَدِّي فِي الْقَرْيَةِ سَنَوَاتٍ. | Mon grand-père a résidé des années au village.
أَحْضَرَ | apporter, faire venir | v | B1 | aḥḍara | يُحْضِرُ · إِحْضَارٌ | أَحْضَرَ الْوَلَدُ الْكِتَابَ إِلَى الْفَصْلِ. | Le garçon a apporté le livre en classe.
أَسْلَمَ | embrasser l'islam, se soumettre | v | B1 | aslama | يُسْلِمُ · إِسْلَامٌ | أَسْلَمَ الرَّجُلُ فِي شَهْرِ رَمَضَانَ. | L'homme a embrassé l'islam pendant le mois de Ramadan.
فَكَّرَ | réfléchir, penser | v | A2 | fakkara | يُفَكِّرُ · تَفْكِيرٌ | فَكَّرْتُ فِي الْمَوْضُوعِ طَوِيلًا. | J'ai longuement réfléchi au sujet.
قَدَّمَ | présenter, offrir | v | B1 | qaddama | يُقَدِّمُ · تَقْدِيمٌ | قَدَّمَ الْمُضِيفُ الشَّايَ إِلَى الضُّيُوفِ. | L'hôte a servi le thé aux invités.
غَيَّرَ | changer (qqch) | v | B1 | ghayyara | يُغَيِّرُ · تَغْيِيرٌ | غَيَّرَ الرَّجُلُ عُنْوَانَهُ. | L'homme a changé d'adresse.
نَظَّفَ | nettoyer | v | A2 | naẓẓafa | يُنَظِّفُ · تَنْظِيفٌ | نَظَّفَ الْوَلَدُ غُرْفَتَهُ. | Le garçon a nettoyé sa chambre.
سَجَّلَ | enregistrer, inscrire | v | B1 | sajjala | يُسَجِّلُ · تَسْجِيلٌ | سَجَّلَ الْمُوَظَّفُ الْأَسْمَاءَ. | L'employé a inscrit les noms.
دَرَّسَ | enseigner (une matière) | v | B1 | darrasa | يُدَرِّسُ · تَدْرِيسٌ | يُدَرِّسُ أَخِي الرِّيَاضِيَّاتِ فِي الْمَدْرَسَةِ. | Mon frère enseigne les mathématiques à l'école.
شَارَكَ | participer | v | B1 | shāraka | يُشَارِكُ · مُشَارَكَةٌ | شَارَكَ الطُّلَّابُ فِي الْمُسَابَقَةِ. | Les élèves ont participé au concours.
حَاوَلَ | essayer, tenter | v | B1 | ḥāwala | يُحَاوِلُ · مُحَاوَلَةٌ | حَاوَلَ الْوَلَدُ أَنْ يَفْتَحَ الْبَابَ. | Le garçon a essayé d'ouvrir la porte.
قَابَلَ | rencontrer | v | B1 | qābala | يُقَابِلُ · مُقَابَلَةٌ | قَابَلْتُ الْمُدِيرَ أَمْسِ. | J'ai rencontré le directeur hier.
نَاقَشَ | discuter (d'un sujet) | v | B2 | nāqasha | يُنَاقِشُ · مُنَاقَشَةٌ | نَاقَشَ الطُّلَّابُ الْمَوْضُوعَ. | Les élèves ont débattu du sujet.
شَاهَدَ | regarder, observer | v | B1 | shāhada | يُشَاهِدُ · مُشَاهَدَةٌ | شَاهَدَ الْأَطْفَالُ الْبَحْرَ. | Les enfants ont regardé la mer.
تَذَكَّرَ | se rappeler | v | B1 | tadhakkara | يَتَذَكَّرُ · تَذَكُّرٌ | تَذَكَّرْتُ وَجْهَ جَدَّتِي. | Je me suis rappelé le visage de ma grand-mère.
تَقَدَّمَ | avancer, progresser | v | B1 | taqaddama | يَتَقَدَّمُ · تَقَدُّمٌ | تَقَدَّمَ الطَّالِبُ إِلَى الْأَمَامِ. | L'élève s'est avancé.
تَغَيَّرَ | changer (de lui-même) | v | B1 | taghayyara | يَتَغَيَّرُ · تَغَيُّرٌ | تَغَيَّرَ الْجَوُّ فِي الشِّتَاءِ. | Le temps a changé en hiver.
تَأَخَّرَ | être en retard | v | B1 | taʾakhkhara | يَتَأَخَّرُ · تَأَخُّرٌ | تَأَخَّرَ الْقِطَارُ عَنْ مَوْعِدِهِ. | Le train a pris du retard sur son horaire.
تَعَاوَنَ | coopérer | v | B1 | taʿāwana | يَتَعَاوَنُ · تَعَاوُنٌ | تَعَاوَنَ الْجِيرَانُ عَلَى بِنَاءِ الْمَسْجِدِ. | Les voisins ont coopéré pour construire la mosquée.
تَعَارَفَ | faire connaissance | v | B2 | taʿārafa | يَتَعَارَفُ · تَعَارُفٌ | تَعَارَفَ الطُّلَّابُ فِي أَوَّلِ يَوْمٍ. | Les élèves ont fait connaissance le premier jour.
اِنْفَتَحَ | s'ouvrir | v | B1 | infataḥa | يَنْفَتِحُ · اِنْفِتَاحٌ | اِنْفَتَحَ الْبَابُ فَجْأَةً. | La porte s'est ouverte soudain.
اِنْكَسَرَ | se briser | v | B1 | inkasara | يَنْكَسِرُ · اِنْكِسَارٌ | اِنْكَسَرَ الْكُوبُ عَلَى الْأَرْضِ. | Le verre s'est brisé sur le sol.
اِنْقَطَعَ | se couper, s'interrompre | v | B2 | inqaṭaʿa | يَنْقَطِعُ · اِنْقِطَاعٌ | اِنْقَطَعَ الْحَبْلُ. | La corde s'est coupée.
اِخْتَارَ | choisir | v | B1 | ikhtāra | يَخْتَارُ · اِخْتِيَارٌ | اِخْتَارَ الطَّالِبُ كِتَابًا مُفِيدًا. | L'élève a choisi un livre utile.
اِحْتَاجَ | avoir besoin | v | B1 | iḥtāja | يَحْتَاجُ · اِحْتِيَاجٌ | أَحْتَاجُ إِلَى قَلَمٍ. | J'ai besoin d'un stylo.
اِبْتَسَمَ | sourire | v | B1 | ibtasama | يَبْتَسِمُ · اِبْتِسَامٌ | اِبْتَسَمَ الطِّفْلُ لِأُمِّهِ. | L'enfant a souri à sa mère.
اِلْتَقَى | se rencontrer, retrouver | v | B1 | iltaqā | يَلْتَقِي · اِلْتِقَاءٌ | اِلْتَقَيْتُ بِصَدِيقِي فِي السُّوقِ. | J'ai retrouvé mon ami au marché.
اِحْمَرَّ | devenir rouge, rougir | v | B2 | iḥmarra | يَحْمَرُّ · اِحْمِرَارٌ | اِحْمَرَّ وَجْهُ الْوَلَدِ مِنَ الْخَجَلِ. | Le visage du garçon est devenu rouge de timidité.
اِسْتَقْبَلَ | accueillir, recevoir | v | B1 | istaqbala | يَسْتَقْبِلُ · اِسْتِقْبَالٌ | اِسْتَقْبَلَ الْأَبُ الضُّيُوفَ. | Le père a accueilli les invités.
اِسْتَطَاعَ | pouvoir, être capable | v | B1 | istaṭāʿa | يَسْتَطِيعُ · اِسْتِطَاعَةٌ | لَا أَسْتَطِيعُ أَنْ أَحْمِلَ الْحَقِيبَةَ. | Je ne peux pas porter le sac.
اِسْتَمَعَ | écouter | v | B1 | istamaʿa | يَسْتَمِعُ · اِسْتِمَاعٌ | اِسْتَمَعْنَا إِلَى الْقُرْآنِ. | Nous avons écouté le Coran.
اِسْتَخْدَمَ | employer, utiliser | v | B1 | istakhdama | يَسْتَخْدِمُ · اِسْتِخْدَامٌ | اِسْتَخْدَمَ الطَّالِبُ الْقَامُوسَ. | L'élève a utilisé le dictionnaire.
اِسْتَيْقَظَ | se réveiller | v | B1 | istayqaẓa | يَسْتَيْقِظُ · اِسْتِيقَاظٌ | اِسْتَيْقَظْتُ مُبَكِّرًا. | Je me suis réveillé tôt.
اِسْتَفَادَ | profiter, tirer profit | v | B2 | istafāda | يَسْتَفِيدُ · اِسْتِفَادَةٌ | اِسْتَفَادَ الطُّلَّابُ مِنَ الدَّرْسِ. | Les élèves ont profité de la leçon.
`,
);
