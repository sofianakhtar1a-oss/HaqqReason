/* Le Truchement : thème « La santé » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const SANTE = themeAr(
  "sante",
  "La santé",
  "Les maladies courantes, les douleurs, le médecin, l'hôpital, la pharmacie et les soins.",
  "HeartPulse",
  `
مَرِيضٌ | malade | adj | A1 | marīḍ | مَرِيضَةٌ · مَرْضَى | أَخِي مَرِيضٌ الْيَوْمَ. | Mon frère est malade aujourd'hui.
مَرَضٌ | maladie | n | A1 | maraḍ | أَمْرَاضٌ | الْمَرَضُ لَيْسَ خَطِيرًا. | La maladie n'est pas grave.
صِحَّةٌ | santé | n | A1 | ṣiḥḥa | - | الصِّحَّةُ أَهَمُّ مِنَ الْمَالِ. | La santé est plus importante que l'argent.
طَبِيبٌ | médecin | n | A1 | ṭabīb | أَطِبَّاءُ | ذَهَبْتُ إِلَى الطَّبِيبِ أَمْسِ. | Je suis allé chez le médecin hier.
مُمَرِّضٌ | infirmier | n | A2 | mumarriḍ | مُمَرِّضُونَ | سَاعَدَنِي الْمُمَرِّضُ. | L'infirmier m'a aidé.
مُسْتَشْفًى | hôpital | n | A1 | mustashfā | مُسْتَشْفَيَاتٌ | نُقِلَ الْمَرِيضُ إِلَى الْمُسْتَشْفَى. | Le malade a été transporté à l'hôpital.
صَيْدَلِيَّةٌ | pharmacie | n | A1 | ṣaydaliyya | صَيْدَلِيَّاتٌ | اِشْتَرَيْتُ الدَّوَاءَ مِنَ الصَّيْدَلِيَّةِ. | J'ai acheté le médicament à la pharmacie.
عِيَادَةٌ | cabinet médical | n | A2 | ʿiyāda | عِيَادَاتٌ | الْعِيَادَةُ مَفْتُوحَةٌ الْآنَ. | Le cabinet est ouvert maintenant.
دَوَاءٌ | médicament | n | A1 | dawāʾ | أَدْوِيَةٌ | يَأْخُذُ جَدِّي الدَّوَاءَ كُلَّ يَوْمٍ. | Mon grand-père prend le médicament chaque jour.
قُرْصٌ | comprimé | n | B1 | qurṣ | أَقْرَاصٌ | تَنَاوَلْتُ قُرْصًا بَعْدَ الْأَكْلِ. | J'ai pris un comprimé après le repas.
عِلَاجٌ | traitement | n | A2 | ʿilāj | عِلَاجَاتٌ | الْعِلَاجُ يَحْتَاجُ إِلَى صَبْرٍ. | Le traitement demande de la patience.
وَصْفَةٌ | ordonnance | n | B1 | waṣfa | وَصَفَاتٌ | كَتَبَ الطَّبِيبُ وَصْفَةً. | Le médecin a écrit une ordonnance.
أَلَمٌ | douleur | n | A2 | alam | آلَامٌ | أَشْعُرُ بِأَلَمٍ فِي ظَهْرِي. | Je ressens une douleur dans le dos.
وَجَعٌ | mal, souffrance | n | B1 | wajaʿ | أَوْجَاعٌ | عِنْدِي وَجَعٌ فِي بَطْنِي. | J'ai mal au ventre.
صُدَاعٌ | mal de tête | n | A2 | ṣudāʿ | - | عِنْدِي صُدَاعٌ شَدِيدٌ. | J'ai un fort mal de tête.
حُمَّى | fièvre | n | A2 | ḥummā | - | عِنْدَ الطِّفْلِ حُمًّى. | L'enfant a de la fièvre.
سُعَالٌ | toux | n | A2 | suʿāl | - | سُعَالُ الطِّفْلِ قَوِيٌّ. | La toux de l'enfant est forte.
زُكَامٌ | rhume | n | A2 | zukām | - | أُصِبْتُ بِزُكَامٍ فِي الشِّتَاءِ. | J'ai attrapé un rhume en hiver.
جُرْحٌ | blessure, plaie | n | A2 | jurḥ | جُرُوحٌ | جُرْحُ يَدِهِ عَمِيقٌ. | La plaie de sa main est profonde.
كَسْرٌ | fracture | n | B1 | kasr | كُسُورٌ | فِي رِجْلِهِ كَسْرٌ. | Il a une fracture à la jambe.
حَسَاسِيَّةٌ | allergie | n | B1 | ḥasāsiyya | حَسَاسِيَّاتٌ | عِنْدِي حَسَاسِيَّةٌ مِنَ الْغُبَارِ. | J'ai une allergie à la poussière.
عَدْوَى | contagion | n | B1 | ʿadwā | - | الْعَدْوَى تَنْتَقِلُ بِسُرْعَةٍ. | La contagion se transmet vite.
فَحْصٌ | examen | n | B1 | faḥṣ | فُحُوصٌ | أَجْرَى الطَّبِيبُ فَحْصًا كَامِلًا. | Le médecin a fait un examen complet.
حُقْنَةٌ | piqûre | n | B1 | ḥuqna | حُقَنٌ | أَخَذَ الطِّفْلُ حَقْنَةً. | L'enfant a reçu une piqûre.
ضَمَادٌ | pansement | n | B2 | ḍamād | ضَمَادَاتٌ | وَضَعَ الطَّبِيبُ ضَمَادًا عَلَى الْجُرْحِ. | Le médecin a mis un pansement sur la plaie.
إِسْعَافٌ | secours, urgence | n | B1 | isʿāf | - | وَصَلَتْ سَيَّارَةُ الْإِسْعَافِ بِسُرْعَةٍ. | L'ambulance est arrivée vite.
شِفَاءٌ | guérison | n | A2 | shifāʾ | - | نَسْأَلُ اللّٰهَ الشِّفَاءَ لِلْمَرِيضِ. | Nous demandons à Dieu la guérison pour le malade.
رَاحَةٌ | repos | n | A2 | rāḥa | - | يَحْتَاجُ الْمَرِيضُ إِلَى رَاحَةٍ. | Le malade a besoin de repos.
نَظَافَةٌ | propreté, hygiène | n | B1 | naẓāfa | - | النَّظَافَةُ مُهِمَّةٌ فِي حَيَاتِنَا. | La propreté est importante dans notre vie.
مَرِضَ | tomber malade | v | A1 | mariḍa | يَمْرَضُ · مَرَضٌ | مَرِضَ الْوَلَدُ فِي الشِّتَاءِ. | Le garçon est tombé malade en hiver.
سَعَلَ | tousser | v | B1 | saʿala | يَسْعُلُ · سُعَالٌ | سَعَلَ الرَّجُلُ طَوِيلًا. | L'homme a toussé longtemps.
عَطَسَ | éternuer | v | B1 | ʿaṭasa | يَعْطِسُ · عُطَاسٌ | عَطَسَ الطِّفْلُ ثَلَاثَ مَرَّاتٍ. | L'enfant a éternué trois fois.
عَالَجَ | soigner, traiter | v | A2 | ʿālaja | يُعَالِجُ · مُعَالَجَةٌ | يُعَالِجُ الطَّبِيبُ الْمَرْضَى. | Le médecin soigne les malades.
فَحَصَ | examiner | v | B1 | faḥaṣa | يَفْحَصُ · فَحْصٌ | فَحَصَ الطَّبِيبُ عَيْنَيَّ. | Le médecin a examiné mes yeux.
تَعَافَى | se rétablir | v | B1 | taʿāfā | يَتَعَافَى · تَعَافٍ | تَعَافَى الْمَرِيضُ بَعْدَ أُسْبُوعٍ. | Le malade s'est rétabli au bout d'une semaine.
اِرْتَاحَ | se reposer | v | A2 | irtāḥa | يَرْتَاحُ · اِرْتِيَاحٌ | اِرْتَاحَ الْمَرِيضُ فِي الْفِرَاشِ. | Le malade s'est reposé dans le lit.
تَأَلَّمَ | souffrir, avoir mal | v | B1 | taʾallama | يَتَأَلَّمُ · تَأَلُّمٌ | تَأَلَّمَ الرَّجُلُ مِنْ أَسْنَانِهِ. | L'homme a souffert de ses dents.
مُتْعَبٌ | fatigué | adj | A2 | mutʿab | مُتْعَبَةٌ · مُتْعَبُونَ | أَنَا مُتْعَبٌ جِدًّا. | Je suis très fatigué.
سَلِيمٌ | sain, en bonne santé | adj | B1 | salīm | سَلِيمَةٌ · سُلَمَاءُ | الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ. | Un esprit sain dans un corps sain.
صِحِّيٌّ | sain, sanitaire | adj | B1 | ṣiḥḥī | صِحِّيَّةٌ · صِحِّيُّونَ | الْغِذَاءُ الصِّحِّيُّ مُفِيدٌ. | L'alimentation saine est bénéfique.
خَطِيرٌ | grave, dangereux | adj | B1 | khaṭīr | خَطِيرَةٌ · خَطِيرُونَ | الْمَرَضُ خَطِيرٌ. | La maladie est grave.
`,
);
