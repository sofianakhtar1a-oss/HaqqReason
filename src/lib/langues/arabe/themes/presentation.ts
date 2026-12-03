/* Le Truchement : thème « Se présenter » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const PRESENTATION = themeAr(
  "presentation",
  "Se présenter",
  "Les pronoms personnels, le nom, l'âge, l'origine, les nationalités, les langues et la situation familiale pour parler de soi.",
  "UserRound",
  `
أَنَا | je, moi | pron | A1 | anā | - | أَنَا طَالِبٌ فِي الْجَامِعَةِ. | Je suis étudiant à l'université.
أَنْتَ | tu (masculin) | pron | A1 | anta | - | أَنْتَ مِنْ أَيْنَ؟ | D'où viens-tu ?
أَنْتِ | tu (féminin) | pron | A1 | anti | - | هَلْ أَنْتِ مُعَلِّمَةٌ؟ | Es-tu enseignante ?
هُوَ | il, lui | pron | A1 | huwa | - | هُوَ طَبِيبٌ مَعْرُوفٌ. | C'est un médecin connu.
هِيَ | elle | pron | A1 | hiya | - | هِيَ مِنَ الْجَزَائِرِ. | Elle vient d'Algérie.
نَحْنُ | nous | pron | A1 | naḥnu | - | نَحْنُ إِخْوَةٌ. | Nous sommes frères.
أَنْتُمْ | vous (pluriel masculin) | pron | A1 | antum | - | أَنْتُمْ ضُيُوفُنَا. | Vous êtes nos invités.
هُمْ | ils, eux | pron | A1 | hum | - | هُمْ طُلَّابٌ مِنْ فَرَنْسَا. | Ce sont des étudiants venus de France.
اِسْمٌ | nom, prénom | n | A1 | ism | أَسْمَاءٌ | اِسْمِي مُحَمَّدٌ. | Je m'appelle Muhammad.
لَقَبٌ | nom de famille | n | A2 | laqab | أَلْقَابٌ | مَا لَقَبُكَ؟ | Quel est ton nom de famille ?
عُمْرٌ | âge, vie | n | A1 | ʿumr | أَعْمَارٌ | كَمْ عُمْرُكَ؟ | Quel âge as-tu ?
مَوْلِدٌ | lieu ou date de naissance | n | A2 | mawlid | مَوَالِدُ | مَوْلِدِي فِي وَهْرَانَ. | Mon lieu de naissance est Oran.
عُنْوَانٌ | adresse | n | A1 | ʿunwān | عَنَاوِينُ | مَا عُنْوَانُكَ؟ | Quelle est ton adresse ?
هَاتِفٌ | téléphone | n | A1 | hātif | هَوَاتِفُ | أَيْنَ هَاتِفُكَ؟ | Où est ton téléphone ?
مِهْنَةٌ | profession, métier | n | A2 | mihna | مِهَنٌ | مَا مِهْنَتُكَ؟ | Quelle est ta profession ?
طَالِبٌ | étudiant, élève | n | A1 | ṭālib | طُلَّابٌ | أَخِي طَالِبٌ فِي الْجَامِعَةِ. | Mon frère est étudiant à l'université.
مُعَلِّمٌ | enseignant, instituteur | n | A1 | muʿallim | مُعَلِّمُونَ | هُوَ مُعَلِّمٌ فِي مَدْرَسَةٍ قَرِيبَةٍ. | Il est enseignant dans une école proche.
طَبِيبٌ | médecin | n | A1 | ṭabīb | أَطِبَّاءُ | أَبِي طَبِيبٌ فِي الْمُسْتَشْفَى. | Mon père est médecin à l'hôpital.
لُغَةٌ | langue | n | A1 | lugha | لُغَاتٌ | أَتَكَلَّمُ ثَلَاثَ لُغَاتٍ. | Je parle trois langues.
عَرَبِيَّةٌ | l'arabe (langue) | n | A1 | ʿarabiyya | - | أَدْرُسُ الْعَرَبِيَّةَ فِي الْمَسَاءِ. | J'étudie l'arabe le soir.
بَلَدٌ | pays | n | A1 | balad | بُلْدَانٌ | بَلَدِي جَمِيلٌ. | Mon pays est beau.
وَطَنٌ | patrie | n | A2 | waṭan | أَوْطَانٌ | أُحِبُّ وَطَنِي. | J'aime ma patrie.
مَدِينَةٌ | ville | n | A1 | madīna | مُدُنٌ | أَسْكُنُ فِي مَدِينَةٍ صَغِيرَةٍ. | J'habite dans une petite ville.
جِنْسِيَّةٌ | nationalité | n | A2 | jinsiyya | جِنْسِيَّاتٌ | مَا جِنْسِيَّتُكَ؟ | Quelle est ta nationalité ?
أَصْلٌ | origine | n | A2 | aṣl | أُصُولٌ | أَصْلُهُ مِنْ تُونُسَ. | Il est originaire de Tunisie.
سَكَنَ | habiter | v | A1 | sakana | يَسْكُنُ · سُكْنَى | سَكَنَ جَدِّي فِي قَرْيَةٍ. | Mon grand-père a habité dans un village.
عَاشَ | vivre | v | A2 | ʿāsha | يَعِيشُ · عَيْشٌ | عَاشَ أَبِي فِي بَارِيسَ سَنَوَاتٍ طَوِيلَةً. | Mon père a vécu à Paris de longues années.
تَكَلَّمَ | parler | v | A1 | takallama | يَتَكَلَّمُ · تَكَلُّمٌ | هُوَ يَتَكَلَّمُ الْفَرَنْسِيَّةَ وَالْعَرَبِيَّةَ. | Il parle le français et l'arabe.
عَمِلَ | travailler | v | A1 | ʿamila | يَعْمَلُ · عَمَلٌ | يَعْمَلُ أَخِي فِي شَرِكَةٍ. | Mon frère travaille dans une entreprise.
دَرَسَ | étudier | v | A1 | darasa | يَدْرُسُ · دِرَاسَةٌ | دَرَسْتُ الطِّبَّ فِي الْجَامِعَةِ. | J'ai étudié la médecine à l'université.
وُلِدَ | naître | v | A2 | wulida | يُولَدُ · وِلَادَةٌ | وُلِدْتُ فِي الْمَغْرِبِ. | Je suis né au Maroc.
تَعَرَّفَ | faire la connaissance (de) | v | B1 | taʿarrafa | يَتَعَرَّفُ · تَعَرُّفٌ | تَعَرَّفْتُ عَلَى أَخِيكَ أَمْسِ. | J'ai fait la connaissance de ton frère hier.
مَغْرِبِيٌّ | marocain | adj | A1 | maghribī | مَغْرِبِيَّةٌ · مَغْرِبِيُّونَ | أَنَا مَغْرِبِيٌّ. | Je suis marocain.
جَزَائِرِيٌّ | algérien | adj | A1 | jazāʾirī | جَزَائِرِيَّةٌ · جَزَائِرِيُّونَ | صَدِيقِي جَزَائِرِيٌّ. | Mon ami est algérien.
مِصْرِيٌّ | égyptien | adj | A1 | miṣrī | مِصْرِيَّةٌ · مِصْرِيُّونَ | الطَّبِيبُ مِصْرِيٌّ. | Le médecin est égyptien.
سُورِيٌّ | syrien | adj | A1 | sūrī | سُورِيَّةٌ · سُورِيُّونَ | جَارُنَا سُورِيٌّ. | Notre voisin est syrien.
فَرَنْسِيٌّ | français | adj | A1 | faransī | فَرَنْسِيَّةٌ · فَرَنْسِيُّونَ | هٰذِهِ أُسْتَاذَةٌ فَرَنْسِيَّةٌ. | C'est une professeure française.
تُرْكِيٌّ | turc | adj | A1 | turkī | تُرْكِيَّةٌ · أَتْرَاكٌ | عِنْدِي صَدِيقٌ تُرْكِيٌّ. | J'ai un ami turc.
عَرَبِيٌّ | arabe | adj | A1 | ʿarabī | عَرَبِيَّةٌ · عَرَبٌ | هٰذَا كِتَابٌ عَرَبِيٌّ. | C'est un livre arabe.
مُسْلِمٌ | musulman | adj | A1 | muslim | مُسْلِمَةٌ · مُسْلِمُونَ | نَحْنُ مُسْلِمُونَ. | Nous sommes musulmans.
مُتَزَوِّجٌ | marié | adj | A2 | mutazawwij | مُتَزَوِّجَةٌ · مُتَزَوِّجُونَ | أَخِي مُتَزَوِّجٌ. | Mon frère est marié.
أَعْزَبُ | célibataire | adj | A2 | aʿzab | عَزْبَاءُ · عُزَّابٌ | هُوَ شَابٌّ أَعْزَبُ. | C'est un jeune homme célibataire.
مُطَلَّقٌ | divorcé | adj | B1 | muṭallaq | مُطَلَّقَةٌ · مُطَلَّقُونَ | هُوَ رَجُلٌ مُطَلَّقٌ. | C'est un homme divorcé.
فُرْصَةٌ سَعِيدَةٌ | enchanté | expr | A2 | furṣa saʿīda | - | فُرْصَةٌ سَعِيدَةٌ يَا أَخِي! | Enchanté, mon frère !
`,
);
