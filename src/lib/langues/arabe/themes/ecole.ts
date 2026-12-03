/* Le Truchement : thème « L'école et les études » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ECOLE = themeAr(
  "ecole",
  "L'école et les études",
  "L'école, l'université, les matières, les fournitures et les verbes de l'étude, des devoirs à l'examen.",
  "GraduationCap",
  `
مَدْرَسَةٌ | école | n | A1 | madrasa | مَدَارِسُ | أَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ. | Je vais à l'école chaque jour.
جَامِعَةٌ | université | n | A1 | jāmiʿa | جَامِعَاتٌ | تَدْرُسُ أُخْتِي فِي الْجَامِعَةِ. | Ma sœur étudie à l'université.
طَالِبٌ | étudiant, élève | n | A1 | ṭālib | طُلَّابٌ | الطَّالِبُ يَكْتُبُ الدَّرْسَ. | L'étudiant écrit la leçon.
تِلْمِيذٌ | élève, écolier | n | A1 | tilmīdh | تَلَامِيذُ | التِّلْمِيذُ يَجْلِسُ فِي الصَّفِّ. | L'élève est assis en classe.
مُعَلِّمٌ | enseignant, maître | n | A1 | muʿallim | مُعَلِّمُونَ | الْمُعَلِّمُ يُحِبُّ طُلَّابَهُ. | L'enseignant aime ses étudiants.
صَفٌّ | classe, salle de classe | n | A1 | ṣaff | صُفُوفٌ | الصَّفُّ كَبِيرٌ وَنَظِيفٌ. | La classe est grande et propre.
كِتَابٌ | livre | n | A1 | kitāb | كُتُبٌ | هٰذَا كِتَابٌ مُفِيدٌ. | C'est un livre utile.
دَفْتَرٌ | cahier | n | A1 | daftar | دَفَاتِرُ | كَتَبْتُ الْوَاجِبَ فِي الدَّفْتَرِ. | J'ai écrit le devoir dans le cahier.
قَلَمٌ | stylo, crayon | n | A1 | qalam | أَقْلَامٌ | أَيْنَ قَلَمِي؟ | Où est mon stylo ?
دَرْسٌ | leçon, cours | n | A1 | dars | دُرُوسٌ | نَبْدَأُ الدَّرْسَ بَعْدَ قَلِيلٍ. | Nous commençons la leçon dans un instant.
سُؤَالٌ | question | n | A1 | suʾāl | أَسْئِلَةٌ | هَلْ عِنْدَكَ سُؤَالٌ؟ | As-tu une question ?
جَوَابٌ | réponse | n | A1 | jawāb | أَجْوِبَةٌ | الْجَوَابُ صَحِيحٌ. | La réponse est juste.
لُغَةٌ | langue | n | A1 | lugha | لُغَاتٌ | الْعَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ. | L'arabe est une belle langue.
دَرَسَ | étudier | v | A1 | darasa | يَدْرُسُ · دِرَاسَةٌ | أَدْرُسُ الْعَرَبِيَّةَ فِي الْمَسَاءِ. | J'étudie l'arabe le soir.
تَعَلَّمَ | apprendre | v | A1 | taʿallama | يَتَعَلَّمُ · تَعَلُّمٌ | أَتَعَلَّمُ الْقِرَاءَةَ وَالْكِتَابَةَ. | J'apprends à lire et à écrire.
قَرَأَ | lire | v | A1 | qaraʾa | يَقْرَأُ · قِرَاءَةٌ | قَرَأَ الْوَلَدُ الْقِصَّةَ. | Le garçon a lu l'histoire.
كَتَبَ | écrire | v | A1 | kataba | يَكْتُبُ · كِتَابَةٌ | كَتَبَتِ الْبِنْتُ اِسْمَهَا. | La fille a écrit son nom.
فَهِمَ | comprendre | v | A1 | fahima | يَفْهَمُ · فَهْمٌ | فَهِمْتُ الدَّرْسَ جَيِّدًا. | J'ai bien compris la leçon.
دَخَلَ | entrer | v | A1 | dakhala | يَدْخُلُ · دُخُولٌ | دَخَلَ الْمُعَلِّمُ الصَّفَّ. | L'enseignant est entré en classe.
صَعْبٌ | difficile | adj | A1 | ṣaʿb | صَعْبَةٌ · صِعَابٌ | السُّؤَالُ صَعْبٌ. | La question est difficile.
سَهْلٌ | facile | adj | A1 | sahl | سَهْلَةٌ | التَّمْرِينُ سَهْلٌ. | L'exercice est facile.
أُسْتَاذٌ | professeur | n | A2 | ustādh | أَسَاتِذَةٌ | الْأُسْتَاذُ فِي الْجَامِعَةِ رَجُلٌ عَالِمٌ. | Le professeur de l'université est un homme savant.
مِسْطَرَةٌ | règle | n | A2 | misṭara | مَسَاطِرُ | أَرْسُمُ خَطًّا بِالْمِسْطَرَةِ. | Je trace une ligne avec la règle.
سَبُّورَةٌ | tableau (noir) | n | A2 | sabbūra | سَبُّورَاتٌ | كَتَبَ الْمُعَلِّمُ عَلَى السَّبُّورَةِ. | L'enseignant a écrit au tableau.
وَاجِبٌ | devoir | n | A2 | wājib | وَاجِبَاتٌ | أَكْتُبُ الْوَاجِبَ بَعْدَ الْغَدَاءِ. | J'écris le devoir après le déjeuner.
اِمْتِحَانٌ | examen | n | A2 | imtiḥān | اِمْتِحَانَاتٌ | غَدًا عِنْدَنَا اِمْتِحَانٌ. | Demain nous avons un examen.
مَادَّةٌ | matière | n | A2 | mādda | مَوَادُّ | مَا مَادَّتُكَ الْمُفَضَّلَةُ؟ | Quelle est ta matière préférée ?
رِيَاضِيَّاتٌ | mathématiques | n | A2 | riyāḍiyyāt | - | الرِّيَاضِيَّاتُ مَادَّةٌ صَعْبَةٌ. | Les mathématiques sont une matière difficile.
عُلُومٌ | sciences | n | A2 | ʿulūm | - | أُحِبُّ دَرْسَ الْعُلُومِ. | J'aime le cours de sciences.
تَارِيخٌ | histoire | n | A2 | tārīkh | تَوَارِيخُ | التَّارِيخُ يُعَلِّمُنَا الْكَثِيرَ. | L'histoire nous apprend beaucoup.
مَقْعَدٌ | banc, siège | n | A2 | maqʿad | مَقَاعِدُ | جَلَسَ التِّلْمِيذُ عَلَى الْمَقْعَدِ. | L'élève s'est assis sur le banc.
نَجَحَ | réussir | v | A2 | najaḥa | يَنْجَحُ · نَجَاحٌ | نَجَحَ أَخِي فَفَرِحْنَا كَثِيرًا. | Mon frère a réussi, alors nous nous sommes beaucoup réjouis.
عَلَّمَ | enseigner | v | A2 | ʿallama | يُعَلِّمُ · تَعْلِيمٌ | عَلَّمَتْنِي جَدَّتِي الْقُرْآنَ. | Ma grand-mère m'a enseigné le Coran.
حَفِظَ | mémoriser, apprendre par cœur | v | A2 | ḥafiẓa | يَحْفَظُ · حِفْظٌ | حَفِظْتُ سُورَةً قَصِيرَةً. | J'ai mémorisé une courte sourate.
شَرَحَ | expliquer | v | A2 | sharaḥa | يَشْرَحُ · شَرْحٌ | شَرَحَ الْأُسْتَاذُ الدَّرْسَ مَرَّةً أُخْرَى. | Le professeur a expliqué la leçon de nouveau.
نَسِيَ | oublier | v | A2 | nasiya | يَنْسَى · نِسْيَانٌ | نَسِيتُ كِتَابِي فِي الْبَيْتِ. | J'ai oublié mon livre à la maison.
عِلْمٌ | science, savoir | n | B1 | ʿilm | عُلُومٌ | الْعِلْمُ نُورٌ. | Le savoir est une lumière.
تَمْرِينٌ | exercice | n | B1 | tamrīn | تَمَارِينُ | حَلَلْتُ التَّمْرِينَ بِسُهُولَةٍ. | J'ai résolu l'exercice facilement.
فَصْلٌ | chapitre, saison, semestre | n | B1 | faṣl | فُصُولٌ | أَنْهَيْنَا الْفَصْلَ الْأَوَّلَ مِنَ الْكِتَابِ. | Nous avons terminé le premier chapitre du livre.
شَهَادَةٌ | diplôme, certificat | n | B1 | shahāda | شَهَادَاتٌ | حَصَلَ عَمِّي عَلَى شَهَادَةٍ جَامِعِيَّةٍ. | Mon oncle a obtenu un diplôme universitaire.
سَاحَةٌ | cour, esplanade | n | B1 | sāḥa | سَاحَاتٌ | يَلْعَبُ التَّلَامِيذُ فِي سَاحَةِ الْمَدْرَسَةِ. | Les élèves jouent dans la cour de l'école.
جَرَسٌ | cloche, sonnerie | n | B1 | jaras | أَجْرَاسٌ | سَمِعْنَا الْجَرَسَ فِي الصَّبَاحِ. | Nous avons entendu la sonnerie le matin.
بَحْثٌ | recherche, exposé | n | B1 | baḥth | بُحُوثٌ | كَتَبَ الطَّالِبُ بَحْثًا عَنِ التَّارِيخِ. | L'étudiant a rédigé un exposé sur l'histoire.
مُحَاضَرَةٌ | cours magistral, conférence | n | B1 | muḥāḍara | مُحَاضَرَاتٌ | حَضَرْنَا مُحَاضَرَةً فِي الْجَامِعَةِ. | Nous avons assisté à un cours à l'université.
مُجْتَهِدٌ | studieux, appliqué | adj | B1 | mujtahid | مُجْتَهِدَةٌ · مُجْتَهِدُونَ | هُوَ طَالِبٌ مُجْتَهِدٌ. | C'est un étudiant appliqué.
رَسَبَ | échouer, être recalé | v | B1 | rasaba | يَرْسُبُ · رُسُوبٌ | رَسَبَ الطَّالِبُ لِأَنَّهُ لَمْ يَدْرُسْ. | L'étudiant a échoué parce qu'il n'a pas étudié.
حَضَرَ | assister, être présent | v | B1 | ḥaḍara | يَحْضُرُ · حُضُورٌ | حَضَرَ جَمِيعُ الطُّلَّابِ. | Tous les étudiants étaient présents.
غَابَ | être absent | v | B1 | ghāba | يَغِيبُ · غِيَابٌ | غَابَ أَخِي عَنِ الْمَدْرَسَةِ. | Mon frère a été absent de l'école.
`,
);
