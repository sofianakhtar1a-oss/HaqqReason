/* Le Truchement : thème « Le corps » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const CORPS = themeAr(
  "corps",
  "Le corps",
  "Les parties du corps, les cinq sens et les gestes du quotidien.",
  "PersonStanding",
  `
جِسْمٌ | corps | n | A1 | jism | أَجْسَامٌ | الْمَاءُ مُفِيدٌ لِلْجِسْمِ. | L'eau est bonne pour le corps.
رَأْسٌ | tête | n | A1 | raʾs | رُؤُوسٌ | رَأْسُ الطِّفْلِ صَغِيرٌ. | La tête de l'enfant est petite.
وَجْهٌ | visage | n | A1 | wajh | وُجُوهٌ | غَسَلْتُ وَجْهِي بِالْمَاءِ. | J'ai lavé mon visage avec de l'eau.
شَعْرٌ | cheveux | n | A1 | shaʿr | شُعُورٌ | شَعْرُهَا طَوِيلٌ وَأَسْوَدُ. | Ses cheveux sont longs et noirs.
عَيْنٌ | œil | n | A1 | ʿayn | عُيُونٌ · أَعْيُنٌ | عَيْنُ الْقِطَّةِ خَضْرَاءُ. | L'œil de la chatte est vert.
أُذُنٌ | oreille | n | A1 | udhun | آذَانٌ | أَسْمَعُ بِأُذُنِي. | J'entends avec mon oreille.
أَنْفٌ | nez | n | A1 | anf | أُنُوفٌ | أَنْفُهُ طَوِيلٌ. | Son nez est long.
فَمٌ | bouche | n | A1 | fam | أَفْوَاهٌ | فَتَحَ الطِّفْلُ فَمَهُ. | L'enfant a ouvert la bouche.
سِنٌّ | dent | n | A1 | sinn | أَسْنَانٌ | أَغْسِلُ أَسْنَانِي كُلَّ صَبَاحٍ. | Je me lave les dents chaque matin.
لِسَانٌ | langue (organe) | n | A1 | lisān | أَلْسِنَةٌ | لِسَانُ الطِّفْلِ صَغِيرٌ. | La langue de l'enfant est petite.
شَفَةٌ | lèvre | n | B1 | shafa | شِفَاهٌ | شَفَةُ الطِّفْلِ حَمْرَاءُ. | La lèvre de l'enfant est rouge.
جَبْهَةٌ | front | n | A2 | jabha | جِبَاهٌ | يَضَعُ الْمُصَلِّي جَبْهَتَهُ عَلَى الْأَرْضِ. | Le fidèle pose son front sur le sol.
خَدٌّ | joue | n | B1 | khadd | خُدُودٌ | خَدُّ الْبِنْتِ نَاعِمٌ. | La joue de la fille est douce.
لِحْيَةٌ | barbe | n | A2 | liḥya | لِحًى | عِنْدَ الرَّجُلِ لِحْيَةٌ بَيْضَاءُ. | L'homme a une barbe blanche.
رَقَبَةٌ | cou | n | A2 | raqaba | رِقَابٌ | رَقَبَةُ الزَّرَافَةِ طَوِيلَةٌ. | Le cou de la girafe est long.
كَتِفٌ | épaule | n | A2 | katif | أَكْتَافٌ | حَمَلَ الْأَبُ ابْنَهُ عَلَى كَتِفِهِ. | Le père a porté son fils sur son épaule.
صَدْرٌ | poitrine | n | A2 | ṣadr | صُدُورٌ | وَضَعَ يَدَهُ عَلَى صَدْرِهِ. | Il a posé sa main sur sa poitrine.
ظَهْرٌ | dos | n | A1 | ẓahr | ظُهُورٌ | ظَهْرُ الْجَمَلِ عَالٍ. | Le dos du chameau est haut.
بَطْنٌ | ventre | n | A1 | baṭn | بُطُونٌ | بَطْنِي مُمْتَلِئٌ. | Mon ventre est plein.
يَدٌ | main | n | A1 | yad | أَيْدٍ | أَغْسِلُ يَدَيَّ قَبْلَ الْأَكْلِ. | Je me lave les mains avant de manger.
ذِرَاعٌ | avant-bras, bras | n | A2 | dhirāʿ | أَذْرُعٌ | رَفَعَ الْوَلَدُ ذِرَاعَهُ. | Le garçon a levé le bras.
إِصْبَعٌ | doigt | n | A1 | iṣbaʿ | أَصَابِعُ | جَرَحْتُ إِصْبَعِي بِالسِّكِّينِ. | Je me suis coupé le doigt avec le couteau.
رِجْلٌ | jambe, pied | n | A1 | rijl | أَرْجُلٌ | رِجْلِي تُؤْلِمُنِي. | Ma jambe me fait mal.
رُكْبَةٌ | genou | n | A2 | rukba | رُكَبٌ | سَقَطَ الطِّفْلُ عَلَى رُكْبَتِهِ. | L'enfant est tombé sur son genou.
قَدَمٌ | pied | n | A1 | qadam | أَقْدَامٌ | قَدَمُ الرَّجُلِ كَبِيرَةٌ. | Le pied de l'homme est grand.
قَلْبٌ | cœur | n | A1 | qalb | قُلُوبٌ | قَلْبُ الْأُمِّ رَحِيمٌ. | Le cœur de la mère est compatissant.
دَمٌ | sang | n | A2 | dam | دِمَاءٌ | رَأَيْتُ دَمًا عَلَى يَدِهِ. | J'ai vu du sang sur sa main.
عَظْمٌ | os | n | A2 | ʿaẓm | عِظَامٌ | عَظْمُ الْقَدَمِ قَوِيٌّ. | L'os du pied est solide.
جِلْدٌ | peau, cuir | n | A2 | jild | جُلُودٌ | جِلْدُ الطِّفْلِ نَاعِمٌ. | La peau de l'enfant est douce.
مَعِدَةٌ | estomac | n | B1 | maʿida | مَعِدَاتٌ | الْأَكْلُ الْكَثِيرُ يُتْعِبُ الْمَعِدَةَ. | Manger trop fatigue l'estomac.
رِئَةٌ | poumon | n | B2 | riʾa | رِئَاتٌ | نَتَنَفَّسُ بِالرِّئَتَيْنِ. | Nous respirons avec les poumons.
دِمَاغٌ | cerveau | n | B1 | dimāgh | أَدْمِغَةٌ | الدِّمَاغُ مَرْكَزُ الْفِكْرِ. | Le cerveau est le centre de la pensée.
حَاجِبٌ | sourcil | n | B1 | ḥājib | حَوَاجِبُ | حَاجِبُهُ أَسْوَدُ. | Son sourcil est noir.
بَصَرٌ | vue | n | B1 | baṣar | أَبْصَارٌ | بَصَرُ جَدِّي ضَعِيفٌ. | La vue de mon grand-père est faible.
سَمْعٌ | ouïe | n | B1 | samʿ | أَسْمَاعٌ | سَمْعُ الْقِطَّةِ قَوِيٌّ. | L'ouïe de la chatte est fine.
رَأَى | voir | v | A1 | raʾā | يَرَى · رُؤْيَةٌ | رَأَيْتُ الْقَمَرَ بِعَيْنِي. | J'ai vu la lune de mes yeux.
سَمِعَ | entendre | v | A1 | samiʿa | يَسْمَعُ · سَمْعٌ | سَمِعَ الْوَلَدُ صَوْتَ أُمِّهِ. | Le garçon a entendu la voix de sa mère.
لَمَسَ | toucher | v | A2 | lamasa | يَلْمِسُ · لَمْسٌ | لَمَسَ الطِّفْلُ الْمَاءَ بِيَدِهِ. | L'enfant a touché l'eau de sa main.
شَمَّ | sentir (une odeur) | v | B1 | shamma | يَشُمُّ · شَمٌّ | شَمَمْتُ رَائِحَةَ الْخُبْزِ. | J'ai senti l'odeur du pain.
ذَاقَ | goûter | v | A2 | dhāqa | يَذُوقُ · ذَوْقٌ | ذُقْتُ الْحَسَاءَ. | J'ai goûté la soupe.
مَشَى | marcher | v | A1 | mashā | يَمْشِي · مَشْيٌ | مَشَيْنَا إِلَى الْمَدْرَسَةِ. | Nous avons marché jusqu'à l'école.
أَشَارَ | indiquer, faire signe | v | B1 | ashāra | يُشِيرُ · إِشَارَةٌ | أَشَارَ الْوَلَدُ بِيَدِهِ. | Le garçon a fait signe de la main.
صَفَّقَ | applaudir | v | B1 | ṣaffaqa | يُصَفِّقُ · تَصْفِيقٌ | صَفَّقَ الْجُمْهُورُ لِلْمُعَلِّمِ. | Le public a applaudi le professeur.
اِبْتَسَمَ | sourire | v | A2 | ibtasama | يَبْتَسِمُ · اِبْتِسَامٌ | اِبْتَسَمَتِ الْبِنْتُ لِأُمِّهَا. | La fille a souri à sa mère.
بَكَى | pleurer | v | A2 | bakā | يَبْكِي · بُكَاءٌ | بَكَى الطِّفْلُ لِأَنَّهُ جَائِعٌ. | L'enfant a pleuré parce qu'il a faim.
ضَحِكَ | rire | v | A1 | ḍaḥika | يَضْحَكُ · ضَحِكٌ | ضَحِكَ الْأَوْلَادُ كَثِيرًا. | Les enfants ont beaucoup ri.
`,
);
