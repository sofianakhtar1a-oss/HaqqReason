/* Le Truchement : thème « Les verbes de tous les jours » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const VERBES = themeAr(
  "verbes",
  "Les verbes de tous les jours",
  "Les verbes de forme I les plus fréquents (sains, creux, défectueux, assimilés, sourds et hamzés), avec leur inaccompli et leur nom d'action.",
  "Zap",
  `
كَانَ | être | v | A1 | kāna | يَكُونُ · كَوْنٌ | كَانَ الْجَوُّ جَمِيلًا. | Le temps était beau.
قَالَ | dire | v | A1 | qāla | يَقُولُ · قَوْلٌ | قَالَ الْمُعَلِّمُ كَلِمَةً جَدِيدَةً. | Le professeur a dit un mot nouveau.
ذَهَبَ | aller, partir | v | A1 | dhahaba | يَذْهَبُ · ذَهَابٌ | ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ. | Le garçon est allé à l'école.
كَتَبَ | écrire | v | A1 | kataba | يَكْتُبُ · كِتَابَةٌ | كَتَبَ الطَّالِبُ رِسَالَةً. | L'étudiant a écrit une lettre.
جَاءَ | venir | v | A1 | jāʾa | يَجِيءُ · مَجِيءٌ | جَاءَ أَخِي مُبَكِّرًا. | Mon frère est venu tôt.
رَأَى | voir | v | A1 | raʾā | يَرَى · رُؤْيَةٌ | رَأَيْتُ الْقَمَرَ فِي السَّمَاءِ. | J'ai vu la lune dans le ciel.
أَخَذَ | prendre | v | A1 | akhadha | يَأْخُذُ · أَخْذٌ | أَخَذَتْ أُمِّي الْحَقِيبَةَ. | Ma mère a pris le sac.
عَرَفَ | connaître, savoir | v | A1 | ʿarafa | يَعْرِفُ · مَعْرِفَةٌ | أَعْرِفُ هٰذَا الرَّجُلَ. | Je connais cet homme.
أَكَلَ | manger | v | A1 | akala | يَأْكُلُ · أَكْلٌ | أَكَلَ الْوَلَدُ تُفَّاحَةً. | Le garçon a mangé une pomme.
شَرِبَ | boire | v | A1 | shariba | يَشْرَبُ · شُرْبٌ | شَرِبَ الْوَلَدُ الْمَاءَ. | Le garçon a bu l'eau.
نَامَ | dormir | v | A1 | nāma | يَنَامُ · نَوْمٌ | نَامَ الطِّفْلُ فِي سَرِيرِهِ. | L'enfant a dormi dans son lit.
فَتَحَ | ouvrir | v | A1 | fataḥa | يَفْتَحُ · فَتْحٌ | فَتَحَ الرَّجُلُ الْبَابَ. | L'homme a ouvert la porte.
دَخَلَ | entrer | v | A1 | dakhala | يَدْخُلُ · دُخُولٌ | دَخَلَ الطَّالِبُ الْفَصْلَ. | L'élève est entré dans la classe.
خَرَجَ | sortir | v | A1 | kharaja | يَخْرُجُ · خُرُوجٌ | خَرَجَ أَبِي مِنَ الْبَيْتِ. | Mon père est sorti de la maison.
جَلَسَ | s'asseoir | v | A1 | jalasa | يَجْلِسُ · جُلُوسٌ | جَلَسَ الضَّيْفُ عَلَى الْكُرْسِيِّ. | L'invité s'est assis sur la chaise.
وَقَفَ | se tenir debout, s'arrêter | v | A2 | waqafa | يَقِفُ · وُقُوفٌ | وَقَفَ النَّاسُ فِي الصَّفِّ. | Les gens se sont tenus en rang.
وَجَدَ | trouver | v | A1 | wajada | يَجِدُ · وُجُودٌ | وَجَدَ الْوَلَدُ مِفْتَاحًا. | Le garçon a trouvé une clé.
وَصَلَ | arriver | v | A1 | waṣala | يَصِلُ · وُصُولٌ | وَصَلَ الْقِطَارُ مُتَأَخِّرًا. | Le train est arrivé en retard.
وَعَدَ | promettre | v | A2 | waʿada | يَعِدُ · وَعْدٌ | وَعَدَنِي أَبِي بِهَدِيَّةٍ. | Mon père m'a promis un cadeau.
قَرَأَ | lire | v | A1 | qaraʾa | يَقْرَأُ · قِرَاءَةٌ | قَرَأَ الطَّالِبُ الْكِتَابَ. | L'étudiant a lu le livre.
سَأَلَ | demander, interroger | v | A1 | saʾala | يَسْأَلُ · سُؤَالٌ | سَأَلَ الْوَلَدُ مُعَلِّمَهُ سُؤَالًا. | Le garçon a posé une question à son professeur.
أَمَرَ | ordonner | v | A2 | amara | يَأْمُرُ · أَمْرٌ | أَمَرَ الْأُسْتَاذُ الطُّلَّابَ بِالْهُدُوءِ. | Le professeur a ordonné le silence aux élèves.
بَدَأَ | commencer | v | A2 | badaʾa | يَبْدَأُ · بَدْءٌ | بَدَأَ الدَّرْسُ فِي الصَّبَاحِ. | Le cours a commencé le matin.
قَامَ | se lever | v | A1 | qāma | يَقُومُ · قِيَامٌ | قَامَ الطَّالِبُ مِنْ مَكَانِهِ. | L'élève s'est levé de sa place.
بَاعَ | vendre | v | A2 | bāʿa | يَبِيعُ · بَيْعٌ | بَاعَ التَّاجِرُ الْفَاكِهَةَ. | Le commerçant a vendu les fruits.
سَارَ | marcher, avancer | v | A2 | sāra | يَسِيرُ · سَيْرٌ | سَارَ الرَّجُلُ فِي الطَّرِيقِ. | L'homme a marché sur la route.
نَظَرَ | regarder | v | A1 | naẓara | يَنْظُرُ · نَظَرٌ | نَظَرَ الطِّفْلُ إِلَى الطَّائِرِ. | L'enfant a regardé l'oiseau.
سَمِعَ | entendre | v | A1 | samiʿa | يَسْمَعُ · سَمْعٌ | سَمِعْنَا صَوْتًا عَالِيًا. | Nous avons entendu un son fort.
فَهِمَ | comprendre | v | A1 | fahima | يَفْهَمُ · فَهْمٌ | فَهِمَ الطَّالِبُ الدَّرْسَ. | L'élève a compris la leçon.
دَرَسَ | étudier | v | A2 | darasa | يَدْرُسُ · دِرَاسَةٌ | دَرَسَ أَخِي الطِّبَّ. | Mon frère a étudié la médecine.
حَمَلَ | porter | v | A2 | ḥamala | يَحْمِلُ · حَمْلٌ | حَمَلَ الرَّجُلُ حَقِيبَةً ثَقِيلَةً. | L'homme a porté un sac lourd.
عَمِلَ | travailler, faire | v | A1 | ʿamila | يَعْمَلُ · عَمَلٌ | عَمِلَ أَبِي فِي مَصْنَعٍ. | Mon père a travaillé dans une usine.
دَفَعَ | payer, pousser | v | A2 | dafaʿa | يَدْفَعُ · دَفْعٌ | دَفَعَ الزَّبُونُ الثَّمَنَ. | Le client a payé le prix.
طَلَبَ | demander, solliciter | v | A2 | ṭalaba | يَطْلُبُ · طَلَبٌ | طَلَبَ الطَّالِبُ كِتَابًا. | L'étudiant a demandé un livre.
فَعَلَ | faire | v | A1 | faʿala | يَفْعَلُ · فِعْلٌ | مَاذَا فَعَلْتَ الْيَوْمَ؟ | Qu'as-tu fait aujourd'hui ?
رَجَعَ | revenir, rentrer | v | A1 | rajaʿa | يَرْجِعُ · رُجُوعٌ | رَجَعَ الْأَبُ مِنَ الْعَمَلِ. | Le père est rentré du travail.
نَزَلَ | descendre, tomber (pluie) | v | A2 | nazala | يَنْزِلُ · نُزُولٌ | نَزَلَ الْمَطَرُ فِي اللَّيْلِ. | La pluie est tombée dans la nuit.
صَعِدَ | monter | v | A2 | ṣaʿida | يَصْعَدُ · صُعُودٌ | صَعِدَ الْوَلَدُ إِلَى السَّطْحِ. | Le garçon est monté sur le toit.
مَشَى | marcher | v | A1 | mashā | يَمْشِي · مَشْيٌ | مَشَى الْوَلَدُ إِلَى الْمَسْجِدِ. | Le garçon est allé à pied à la mosquée.
بَكَى | pleurer | v | A2 | bakā | يَبْكِي · بُكَاءٌ | بَكَى الطِّفْلُ لِأَنَّهُ جَائِعٌ. | L'enfant a pleuré parce qu'il a faim.
دَعَا | inviter, invoquer | v | B1 | daʿā | يَدْعُو · دُعَاءٌ | دَعَوْتُ صَدِيقِي إِلَى الْعَشَاءِ. | J'ai invité mon ami au dîner.
نَسِيَ | oublier | v | A2 | nasiya | يَنْسَى · نِسْيَانٌ | نَسِيَ الْوَلَدُ الْكِتَابَ فِي الْبَيْتِ. | Le garçon a oublié le livre à la maison.
بَقِيَ | rester | v | A2 | baqiya | يَبْقَى · بَقَاءٌ | بَقِيَ الضَّيْفُ عِنْدَنَا يَوْمًا. | L'invité est resté chez nous un jour.
رَمَى | jeter, lancer | v | B1 | ramā | يَرْمِي · رَمْيٌ | رَمَى الْوَلَدُ الْكُرَةَ. | Le garçon a lancé le ballon.
مَدَّ | tendre, étendre | v | B1 | madda | يَمُدُّ · مَدٌّ | مَدَّ الطِّفْلُ يَدَهُ. | L'enfant a tendu la main.
ظَنَّ | penser, supposer | v | B1 | ẓanna | يَظُنُّ · ظَنٌّ | ظَنَنْتُ أَنَّ الْبَابَ مَفْتُوحٌ. | J'ai cru que la porte était ouverte.
رَدَّ | répondre, rendre | v | B1 | radda | يَرُدُّ · رَدٌّ | رَدَّ الطَّالِبُ عَلَى السُّؤَالِ. | L'élève a répondu à la question.
مَلَأَ | remplir | v | B1 | malaʾa | يَمْلَأُ · مَلْءٌ | مَلَأَ الرَّجُلُ الْكُوبَ مَاءً. | L'homme a rempli le verre d'eau.
`,
);
