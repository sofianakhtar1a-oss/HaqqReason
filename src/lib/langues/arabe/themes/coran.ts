/* Le Truchement : thème « Les mots du Coran » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const CORAN = themeAr(
  "coran",
  "Les mots du Coran",
  "Des mots parmi les plus fréquents du Coran, expliqués par de courtes phrases simples écrites pour l'occasion.",
  "BookOpen",
  `
يَوْمٌ | jour | n | A1 | yawm | أَيَّامٌ | هٰذَا يَوْمٌ جَمِيلٌ. | C'est une belle journée.
أَرْضٌ | terre, sol | n | A1 | arḍ | أَرَاضٍ | الْفَلَّاحُ يَزْرَعُ الْأَرْضَ. | Le paysan cultive la terre.
سَمَاءٌ | ciel | n | A1 | samāʾ | سَمَاوَاتٌ | السَّمَاءُ صَافِيَةٌ الْيَوْمَ. | Le ciel est dégagé aujourd'hui.
مَاءٌ | eau | n | A1 | māʾ | مِيَاهٌ | شَرِبَ الطِّفْلُ مَاءً بَارِدًا. | L'enfant a bu de l'eau fraîche.
كِتَابٌ | livre | n | A1 | kitāb | كُتُبٌ | هٰذَا كِتَابٌ مُفِيدٌ. | C'est un livre utile.
قَلْبٌ | cœur | n | A1 | qalb | قُلُوبٌ | قَلْبُ الْأُمِّ كَبِيرٌ. | Le cœur de la mère est grand.
نَاسٌ | gens | n | A1 | nās | - | كَثِيرٌ مِنَ النَّاسِ يُحِبُّونَ الْقِرَاءَةَ. | Beaucoup de gens aiment la lecture.
قَالَ | dire | v | A1 | qāla | يَقُولُ · قَوْلٌ | قَالَ الْوَلَدُ كَلِمَةً جَمِيلَةً. | Le garçon a dit un joli mot.
جَاءَ | venir | v | A1 | jāʾa | يَجِيءُ · مَجِيءٌ | جَاءَ الضَّيْفُ مَسَاءً. | L'invité est venu le soir.
كَانَ | être (au passé) | v | A1 | kāna | يَكُونُ · كَوْنٌ | كَانَ الْجَوُّ جَمِيلًا. | Le temps était beau.
رَأَى | voir | v | A1 | raʾā | يَرَى · رُؤْيَةٌ | رَأَى الطِّفْلُ الْقَمَرَ. | L'enfant a vu la lune.
رَبٌّ | seigneur, maître ; le Seigneur (Dieu) | n | A2 | rabb | أَرْبَابٌ | كُلُّ إِنْسَانٍ يَحْتَاجُ إِلَى رَبِّهِ. | Tout homme a besoin de son Seigneur.
قَوْمٌ | peuple, gens d'un même groupe | n | A2 | qawm | أَقْوَامٌ | يُحِبُّ الرَّجُلُ قَوْمَهُ. | L'homme aime son peuple.
آيَةٌ | verset, signe | n | A2 | āya | آيَاتٌ | قَرَأَ الطَّالِبُ آيَةً طَوِيلَةً. | L'élève a lu un long verset.
نَارٌ | feu | n | A2 | nār | نِيرَانٌ | أَشْعَلَ الْوَلَدُ نَارًا صَغِيرَةً. | Le garçon a allumé un petit feu.
عِلْمٌ | savoir, science | n | A2 | ʿilm | عُلُومٌ | يَطْلُبُ الطَّالِبُ الْعِلْمَ فِي الْمَدْرَسَةِ. | L'élève cherche le savoir à l'école.
حَقٌّ | vérité, droit | n | A2 | ḥaqq | حُقُوقٌ | قُلِ الْحَقَّ دَائِمًا. | Dis toujours la vérité.
خَيْرٌ | bien, bonté | n | A2 | khayr | - | فَعَلَ الرَّجُلُ خَيْرًا كَثِيرًا. | L'homme a fait beaucoup de bien.
شَرٌّ | mal | n | A2 | sharr | شُرُورٌ | اِبْتَعِدْ عَنِ الشَّرِّ. | Éloigne-toi du mal.
مَوْتٌ | mort | n | A2 | mawt | - | الْمَوْتُ حَقٌّ. | La mort est une réalité certaine.
حَيَاةٌ | vie | n | A2 | ḥayāh | - | الْحَيَاةُ قَصِيرَةٌ. | La vie est courte.
نُورٌ | lumière | n | A2 | nūr | أَنْوَارٌ | نُورُ الشَّمْسِ جَمِيلٌ. | La lumière du soleil est belle.
وَعْدٌ | promesse | n | A2 | waʿd | وُعُودٌ | وَفَّى الرَّجُلُ بِوَعْدِهِ. | L'homme a tenu sa promesse.
رَسُولٌ | messager | n | A2 | rasūl | رُسُلٌ | وَصَلَ رَسُولُ الْمَلِكِ إِلَى الْمَدِينَةِ. | Le messager du roi est arrivé à la ville.
جَنَّةٌ | paradis, jardin | n | A2 | janna | جَنَّاتٌ | الْمُؤْمِنُ يَرْجُو الْجَنَّةَ. | Le croyant espère le paradis.
آمَنَ | croire, avoir foi | v | A2 | āmana | يُؤْمِنُ · إِيمَانٌ | آمَنَ الرَّجُلُ بِاللّٰهِ. | L'homme a cru en Dieu.
عَلِمَ | savoir | v | A2 | ʿalima | يَعْلَمُ · عِلْمٌ | عَلِمَ الطَّالِبُ الْجَوَابَ. | L'élève a su la réponse.
شَكَرَ | remercier | v | A2 | shakara | يَشْكُرُ · شُكْرٌ | شَكَرَ الْوَلَدُ أُمَّهُ. | Le garçon a remercié sa mère.
صَبَرَ | être patient, endurer | v | A2 | ṣabara | يَصْبِرُ · صَبْرٌ | صَبَرَ الْمَرِيضُ عَلَى الْأَلَمِ. | Le malade a enduré la douleur avec patience.
خَلَقَ | créer | v | A2 | khalaqa | يَخْلُقُ · خَلْقٌ | خَلَقَ اللّٰهُ الْإِنْسَانَ. | Dieu a créé l'être humain.
رَحْمَةٌ | miséricorde | n | B1 | raḥma | - | فِي قَلْبِ الْأُمِّ رَحْمَةٌ. | Il y a de la miséricorde dans le cœur de la mère.
عَذَابٌ | châtiment, tourment | n | B1 | ʿadhāb | - | خَافَ الرَّجُلُ مِنَ الْعَذَابِ الشَّدِيدِ. | L'homme a craint le châtiment sévère.
نَفْسٌ | âme, soi-même | n | B1 | nafs | نُفُوسٌ · أَنْفُسٌ | عَرَفَ الرَّجُلُ نَفْسَهُ. | L'homme s'est connu lui-même.
بَاطِلٌ | faux, vain ; fausseté, vanité | n | B1 | bāṭil | أَبَاطِيلُ | الْبَاطِلُ لَا يَدُومُ. | Le faux ne dure pas.
عَدْلٌ | justice, équité | n | B1 | ʿadl | - | الْعَدْلُ أَسَاسُ الْحُكْمِ. | La justice est le fondement du pouvoir.
سَبِيلٌ | voie, chemin | n | B1 | sabīl | سُبُلٌ | سَلَكَ الرَّجُلُ سَبِيلَ الْخَيْرِ. | L'homme a suivi la voie du bien.
عَبْدٌ | serviteur, esclave | n | B1 | ʿabd | عَبِيدٌ · عِبَادٌ | الْمُؤْمِنُ عَبْدٌ لِلّٰهِ. | Le croyant est un serviteur de Dieu.
أَجْرٌ | récompense, salaire | n | B1 | ajr | أُجُورٌ | يَأْخُذُ الْعَامِلُ أَجْرَهُ فِي نِهَايَةِ الشَّهْرِ. | L'ouvrier reçoit son salaire à la fin du mois.
هُدًى | guidance, bonne direction | n | B1 | hudā | - | يَطْلُبُ الْمُؤْمِنُ الْهُدَى مِنْ رَبِّهِ. | Le croyant demande la guidance à son Seigneur.
هَدَى | guider | v | B1 | hadā | يَهْدِي · هِدَايَةٌ | هَدَى الْمُعَلِّمُ الطَّالِبَ إِلَى الطَّرِيقِ. | Le maître a guidé l'élève vers le chemin.
كَفَرَ | ne pas croire ; être ingrat | v | B1 | kafara | يَكْفُرُ · كُفْرٌ | كَفَرَ الْغَنِيُّ بِنِعْمَةِ رَبِّهِ. | Le riche a été ingrat envers le bienfait de son Seigneur.
ظَلَمَ | être injuste, opprimer | v | B1 | ẓalama | يَظْلِمُ · ظُلْمٌ | ظَلَمَ الْحَاكِمُ النَّاسَ. | Le gouverneur a été injuste envers les gens.
ذَكَرَ | mentionner, rappeler | v | B1 | dhakara | يَذْكُرُ · ذِكْرٌ | ذَكَرَ الْمُعَلِّمُ دَرْسَ الْأَمْسِ. | Le maître a rappelé la leçon d'hier.
أَرْسَلَ | envoyer | v | B1 | arsala | يُرْسِلُ · إِرْسَالٌ | أَرْسَلَ الْأَبُ رِسَالَةً إِلَى ابْنِهِ. | Le père a envoyé une lettre à son fils.
صِرَاطٌ | chemin droit, voie | n | B2 | ṣirāṭ | - | سَارَ الرَّجُلُ عَلَى صِرَاطٍ مُسْتَقِيمٍ. | L'homme a marché sur un chemin droit.
تَقْوَى | piété, crainte révérencielle de Dieu | n | B2 | taqwā | - | يَجْمَعُ الرَّجُلُ الصَّالِحُ بَيْنَ التَّقْوَى وَالْعِلْمِ. | L'homme vertueux allie la piété et le savoir.
اِتَّقَى | craindre Dieu, se prémunir | v | B2 | ittaqā | يَتَّقِي · اِتِّقَاءٌ | اِتَّقَى التَّاجِرُ اللّٰهَ فِي بَيْعِهِ. | Le commerçant a craint Dieu dans ses ventes.
`,
);
