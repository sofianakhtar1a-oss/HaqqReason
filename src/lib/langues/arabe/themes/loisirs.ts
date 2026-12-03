/* Le Truchement : thème « Loisirs et sport » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const LOISIRS = themeAr(
  "loisirs",
  "Loisirs et sport",
  "Les sports, les jeux, la lecture, la promenade et les mots de l'équipe, de la victoire et de la défaite.",
  "Trophy",
  `
رِيَاضَةٌ | sport | n | A1 | riyāḍa | رِيَاضَاتٌ | أُحِبُّ الرِّيَاضَةَ كُلَّ صَبَاحٍ. | J'aime faire du sport chaque matin.
لَعِبَ | jouer | v | A1 | laʿiba | يَلْعَبُ · لَعِبٌ | يَلْعَبُ الْأَوْلَادُ فِي الْحَدِيقَةِ. | Les garçons jouent dans le jardin.
لُعْبَةٌ | jeu, jouet | n | A1 | luʿba | أَلْعَابٌ | هٰذِهِ لُعْبَةٌ مُمْتِعَةٌ. | C'est un jeu amusant.
كُرَةٌ | balle, ballon | n | A1 | kura | كُرَاتٌ | رَمَى الْوَلَدُ الْكُرَةَ. | Le garçon a lancé le ballon.
كُرَةُ الْقَدَمِ | football | expr | A1 | kurat al-qadam | - | نَلْعَبُ كُرَةَ الْقَدَمِ يَوْمَ الْجُمُعَةِ. | Nous jouons au football le vendredi.
جَرَى | courir | v | A1 | jarā | يَجْرِي · جَرْيٌ | يَجْرِي الطِّفْلُ خَلْفَ الْكُرَةِ. | L'enfant court derrière le ballon.
مَشَى | marcher | v | A1 | mashā | يَمْشِي · مَشْيٌ | نَمْشِي فِي الْحَدِيقَةِ بَعْدَ الْعَصْرِ. | Nous marchons dans le jardin l'après-midi.
قِرَاءَةٌ | lecture | n | A1 | qirāʾa | - | الْقِرَاءَةُ هِوَايَتِي الْمُفَضَّلَةُ. | La lecture est mon passe-temps préféré.
قِصَّةٌ | histoire, récit | n | A1 | qiṣṣa | قِصَصٌ | أَقْرَأُ قِصَّةً قَبْلَ النَّوْمِ. | Je lis une histoire avant de dormir.
قَوِيٌّ | fort | adj | A1 | qawī | قَوِيَّةٌ · أَقْوِيَاءُ | هُوَ رَجُلٌ قَوِيٌّ. | C'est un homme fort.
سَرِيعٌ | rapide | adj | A1 | sarīʿ | سَرِيعَةٌ · سِرَاعٌ | الْحِصَانُ سَرِيعٌ. | Le cheval est rapide.
فَرِيقٌ | équipe | n | A2 | farīq | فِرَقٌ | فَرِيقُنَا قَوِيٌّ جِدًّا. | Notre équipe est très forte.
لَاعِبٌ | joueur | n | A2 | lāʿib | لَاعِبُونَ | اللَّاعِبُ قَوِيٌّ وَسَرِيعٌ. | Le joueur est fort et rapide.
فَازَ | gagner, l'emporter | v | A2 | fāza | يَفُوزُ · فَوْزٌ | فَازَ فَرِيقُنَا أَمْسِ. | Notre équipe a gagné hier.
خَسِرَ | perdre | v | A2 | khasira | يَخْسَرُ · خَسَارَةٌ | خَسِرَ الْفَرِيقُ الْآخَرُ. | L'autre équipe a perdu.
هَدَفٌ | but, objectif | n | A2 | hadaf | أَهْدَافٌ | كَانَ الْهَدَفُ الْأَوَّلُ جَمِيلًا. | Le premier but était beau.
سَبَحَ | nager | v | A2 | sabaḥa | يَسْبَحُ · سِبَاحَةٌ | سَبَحْنَا فِي الْبَحْرِ. | Nous avons nagé dans la mer.
سِبَاحَةٌ | natation | n | A2 | sibāḥa | - | أَتَعَلَّمُ السِّبَاحَةَ فِي الصَّيْفِ. | J'apprends la natation en été.
نُزْهَةٌ | promenade, sortie | n | A2 | nuzha | نُزَهٌ | ذَهَبْنَا فِي نُزْهَةٍ إِلَى الْجَبَلِ. | Nous sommes allés en promenade à la montagne.
هِوَايَةٌ | passe-temps, loisir | n | A2 | hiwāya | هِوَايَاتٌ | مَا هِوَايَتُكَ؟ | Quel est ton passe-temps ?
رَسَمَ | dessiner | v | A2 | rasama | يَرْسُمُ · رَسْمٌ | رَسَمَتِ الْبِنْتُ شَجَرَةً. | La fille a dessiné un arbre.
مَلْعَبٌ | terrain, stade | n | A2 | malʿab | مَلَاعِبُ | الْمَلْعَبُ مَلِيءٌ بِالنَّاسِ. | Le stade est plein de monde.
عُطْلَةٌ | vacances, jour de congé | n | A2 | ʿuṭla | عُطَلٌ | عُطْلَةُ الصَّيْفِ طَوِيلَةٌ. | Les vacances d'été sont longues.
فَرِحَ | se réjouir | v | A2 | fariḥa | يَفْرَحُ · فَرَحٌ | فَرِحَ الْأَوْلَادُ بِالْفَوْزِ. | Les garçons se sont réjouis de la victoire.
طَبَخَ | cuisiner | v | A2 | ṭabakha | يَطْبُخُ · طَبْخٌ | طَبَخَتْ أُمِّي الْغَدَاءَ. | Ma mère a cuisiné le déjeuner.
زَرَعَ | planter, cultiver | v | A2 | zaraʿa | يَزْرَعُ · زَرْعٌ | زَرَعْنَا وَرْدَةً فِي الْحَدِيقَةِ. | Nous avons planté une rose dans le jardin.
بَطِيءٌ | lent | adj | A2 | baṭīʾ | بَطِيئَةٌ · بِطَاءٌ | هٰذَا اللَّاعِبُ بَطِيءٌ. | Ce joueur est lent.
مُسَابَقَةٌ | compétition, concours | n | B1 | musābaqa | مُسَابَقَاتٌ | شَارَكْتُ فِي مُسَابَقَةٍ فِي الرَّسْمِ. | J'ai participé à un concours de dessin.
سِبَاقٌ | course | n | B1 | sibāq | سِبَاقَاتٌ | فَازَ أَخِي فِي سِبَاقِ الْجَرْيِ. | Mon frère a gagné la course à pied.
سَجَّلَ | marquer, enregistrer | v | B1 | sajjala | يُسَجِّلُ · تَسْجِيلٌ | سَجَّلَ اللَّاعِبُ هَدَفَيْنِ. | Le joueur a marqué deux buts.
تَسَلُّقٌ | escalade, ascension | n | B1 | tasalluq | - | أُحِبُّ تَسَلُّقَ الْجِبَالِ. | J'aime l'escalade des montagnes.
صَيْدٌ | pêche, chasse | n | B1 | ṣayd | - | يُحِبُّ جَدِّي صَيْدَ السَّمَكِ. | Mon grand-père aime la pêche.
شِطْرَنْجٌ | échecs | n | B1 | shiṭranj | - | أَلْعَبُ الشِّطْرَنْجَ مَعَ أَبِي. | Je joue aux échecs avec mon père.
مُشَجِّعٌ | supporter | n | B1 | mushajjiʿ | مُشَجِّعُونَ | جَاءَ الْمُشَجِّعُونَ إِلَى الْمَلْعَبِ. | Les supporters sont venus au stade.
شَجَّعَ | encourager, soutenir | v | B1 | shajjaʿa | يُشَجِّعُ · تَشْجِيعٌ | نُشَجِّعُ فَرِيقَنَا فِي الْمَلْعَبِ. | Nous encourageons notre équipe au stade.
مُدَرِّبٌ | entraîneur | n | B1 | mudarrib | مُدَرِّبُونَ | الْمُدَرِّبُ يُعَلِّمُ اللَّاعِبِينَ. | L'entraîneur enseigne aux joueurs.
تَدْرِيبٌ | entraînement | n | B1 | tadrīb | تَدْرِيبَاتٌ | نَبْدَأُ التَّدْرِيبَ بَعْدَ الْمَدْرَسَةِ. | Nous commençons l'entraînement après l'école.
تَمَرَّنَ | s'entraîner | v | B1 | tamarrana | يَتَمَرَّنُ · تَمَرُّنٌ | أَتَمَرَّنُ كُلَّ يَوْمٍ. | Je m'entraîne chaque jour.
حَكَمٌ | arbitre | n | B1 | ḥakam | حُكَّامٌ | الْحَكَمُ عَادِلٌ. | L'arbitre est juste.
فَوْزٌ | victoire | n | B1 | fawz | - | الْفَوْزُ يُفْرِحُ الْجَمِيعَ. | La victoire réjouit tout le monde.
خَسَارَةٌ | défaite, perte | n | B1 | khasāra | - | الْخَسَارَةُ دَرْسٌ لِلْجَمِيعِ. | La défaite est une leçon pour tous.
فَائِزٌ | gagnant, vainqueur | n | B1 | fāʾiz | فَائِزُونَ | الْفَائِزُ يَأْخُذُ الْجَائِزَةَ. | Le gagnant reçoit le prix.
جَائِزَةٌ | prix, récompense | n | B1 | jāʾiza | جَوَائِزُ | حَصَلَ أَخِي عَلَى جَائِزَةٍ كَبِيرَةٍ. | Mon frère a obtenu un grand prix.
فَرَاغٌ | temps libre, vide | n | B1 | farāgh | - | أَقْرَأُ فِي وَقْتِ الْفَرَاغِ. | Je lis pendant mon temps libre.
بُطُولَةٌ | championnat, exploit | n | B2 | buṭūla | بُطُولَاتٌ | تَبْدَأُ الْبُطُولَةُ فِي الصَّيْفِ. | Le championnat commence en été.
تَعَادُلٌ | égalité, match nul | n | B2 | taʿādul | - | اِنْتَهَتِ الْمُبَارَاةُ بِالتَّعَادُلِ. | Le match s'est terminé sur une égalité.
مُغَامَرَةٌ | aventure | n | B2 | mughāmara | مُغَامَرَاتٌ | كَانَتِ الرِّحْلَةُ مُغَامَرَةً جَمِيلَةً. | Le voyage a été une belle aventure.
`,
);
