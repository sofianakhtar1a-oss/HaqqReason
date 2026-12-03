/* Le Truchement : thème « Les adjectifs » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ADJECTIFS = themeAr(
  "adjectifs",
  "Les adjectifs",
  "Les adjectifs les plus courants, rangés avec leurs contraires, avec leur féminin et leur pluriel.",
  "Star",
  `
كَبِيرٌ | grand | adj | A1 | kabīr | كَبِيرَةٌ · كِبَارٌ | هٰذَا بَيْتٌ كَبِيرٌ. | C'est une grande maison.
صَغِيرٌ | petit | adj | A1 | ṣaghīr | صَغِيرَةٌ · صِغَارٌ | عِنْدِي أَخٌ صَغِيرٌ. | J'ai un petit frère.
جَدِيدٌ | nouveau, neuf | adj | A1 | jadīd | جَدِيدَةٌ · جُدُدٌ | عِنْدِي كِتَابٌ جَدِيدٌ. | J'ai un livre neuf.
قَدِيمٌ | ancien, vieux | adj | A1 | qadīm | قَدِيمَةٌ · قُدَمَاءُ | هٰذَا الْمَسْجِدُ قَدِيمٌ جِدًّا. | Cette mosquée est très ancienne.
جَمِيلٌ | beau | adj | A1 | jamīl | جَمِيلَةٌ | الْحَدِيقَةُ جَمِيلَةٌ فِي الرَّبِيعِ. | Le jardin est beau au printemps.
قَبِيحٌ | laid | adj | A2 | qabīḥ | قَبِيحَةٌ · قِبَاحٌ | رَأَيْتُ مَنْظَرًا قَبِيحًا. | J'ai vu un spectacle laid.
طَوِيلٌ | long, grand (taille) | adj | A1 | ṭawīl | طَوِيلَةٌ · طِوَالٌ | الطَّرِيقُ طَوِيلٌ. | La route est longue.
قَصِيرٌ | court, petit (taille) | adj | A1 | qaṣīr | قَصِيرَةٌ · قِصَارٌ | الْقَلَمُ قَصِيرٌ. | Le crayon est court.
سَهْلٌ | facile | adj | A1 | sahl | سَهْلَةٌ | الدَّرْسُ سَهْلٌ. | La leçon est facile.
صَعْبٌ | difficile | adj | A1 | ṣaʿb | صَعْبَةٌ · صِعَابٌ | السُّؤَالُ صَعْبٌ. | La question est difficile.
ثَقِيلٌ | lourd | adj | A1 | thaqīl | ثَقِيلَةٌ · ثِقَالٌ | الْحَقِيبَةُ ثَقِيلَةٌ. | Le sac est lourd.
خَفِيفٌ | léger | adj | A2 | khafīf | خَفِيفَةٌ · خِفَافٌ | هٰذَا الْكِتَابُ خَفِيفٌ. | Ce livre est léger.
سَرِيعٌ | rapide | adj | A1 | sarīʿ | سَرِيعَةٌ · سِرَاعٌ | الْقِطَارُ سَرِيعٌ. | Le train est rapide.
بَطِيءٌ | lent | adj | A2 | baṭīʾ | بَطِيئَةٌ · بِطَاءٌ | السُّلَحْفَاةُ بَطِيئَةٌ. | La tortue est lente.
حَارٌّ | chaud | adj | A1 | ḥārr | حَارَّةٌ | الْجَوُّ حَارٌّ فِي الصَّيْفِ. | Il fait chaud en été.
بَارِدٌ | froid | adj | A1 | bārid | بَارِدَةٌ | الْمَاءُ بَارِدٌ. | L'eau est froide.
غَنِيٌّ | riche | adj | A2 | ghaniyy | غَنِيَّةٌ · أَغْنِيَاءُ | هُوَ رَجُلٌ غَنِيٌّ. | C'est un homme riche.
فَقِيرٌ | pauvre | adj | A2 | faqīr | فَقِيرَةٌ · فُقَرَاءُ | سَاعَدَ الرَّجُلُ جَارَهُ الْفَقِيرَ. | L'homme a aidé son voisin pauvre.
سَعِيدٌ | heureux | adj | A1 | saʿīd | سَعِيدَةٌ · سُعَدَاءُ | الْوَلَدُ سَعِيدٌ بِالْهَدِيَّةِ. | Le garçon est heureux du cadeau.
قَوِيٌّ | fort | adj | A1 | qawiyy | قَوِيَّةٌ · أَقْوِيَاءُ | الْأَسَدُ حَيَوَانٌ قَوِيٌّ. | Le lion est un animal fort.
ضَعِيفٌ | faible | adj | A2 | ḍaʿīf | ضَعِيفَةٌ · ضُعَفَاءُ | الطِّفْلُ ضَعِيفٌ بَعْدَ الْمَرَضِ. | L'enfant est faible après la maladie.
ذَكِيٌّ | intelligent | adj | A2 | dhakiyy | ذَكِيَّةٌ · أَذْكِيَاءُ | هٰذِهِ طَالِبَةٌ ذَكِيَّةٌ. | C'est une étudiante intelligente.
غَبِيٌّ | bête, peu intelligent | adj | B1 | ghabiyy | غَبِيَّةٌ · أَغْبِيَاءُ | لَيْسَ الْوَلَدُ غَبِيًّا. | Le garçon n'est pas bête.
نَظِيفٌ | propre | adj | A1 | naẓīf | نَظِيفَةٌ · نِظَافٌ | الْبَيْتُ نَظِيفٌ. | La maison est propre.
قَذِرٌ | sale | adj | A2 | qadhir | قَذِرَةٌ | ثَوْبُ الطِّفْلِ قَذِرٌ. | Le vêtement de l'enfant est sale.
مَفْتُوحٌ | ouvert | adj | A1 | maftūḥ | مَفْتُوحَةٌ | الْبَابُ مَفْتُوحٌ. | La porte est ouverte.
مُغْلَقٌ | fermé | adj | A1 | mughlaq | مُغْلَقَةٌ | الْمَحَلُّ مُغْلَقٌ الْيَوْمَ. | Le magasin est fermé aujourd'hui.
قَرِيبٌ | proche | adj | A1 | qarīb | قَرِيبَةٌ | بَيْتُنَا قَرِيبٌ مِنَ الْمَسْجِدِ. | Notre maison est proche de la mosquée.
بَعِيدٌ | loin, éloigné | adj | A1 | baʿīd | بَعِيدَةٌ | الْمَدْرَسَةُ بَعِيدَةٌ عَنْ بَيْتِنَا. | L'école est loin de chez nous.
عَالٍ | haut, élevé | adj | A2 | ʿālin | عَالِيَةٌ | الْجَبَلُ عَالٍ. | La montagne est haute.
وَاسِعٌ | large, vaste | adj | A2 | wāsiʿ | وَاسِعَةٌ · وِسَاعٌ | الْغُرْفَةُ وَاسِعَةٌ. | La chambre est spacieuse.
ضَيِّقٌ | étroit | adj | A2 | ḍayyiq | ضَيِّقَةٌ | الطَّرِيقُ ضَيِّقٌ. | La route est étroite.
عَمِيقٌ | profond | adj | A2 | ʿamīq | عَمِيقَةٌ · عِمَاقٌ | الْبِئْرُ عَمِيقَةٌ. | Le puits est profond.
رَخِيصٌ | bon marché | adj | A2 | rakhīṣ | رَخِيصَةٌ · رِخَاصٌ | هٰذَا الثَّوْبُ رَخِيصٌ. | Ce vêtement est bon marché.
غَالٍ | cher, précieux | adj | A2 | ghālin | غَالِيَةٌ | هٰذَا الْكِتَابُ غَالٍ. | Ce livre est cher.
حُلْوٌ | sucré, doux | adj | A1 | ḥulw | حُلْوَةٌ | الْعَسَلُ حُلْوٌ. | Le miel est sucré.
مُرٌّ | amer | adj | A2 | murr | مُرَّةٌ | الدَّوَاءُ مُرٌّ. | Le médicament est amer.
كَثِيرٌ | nombreux, beaucoup | adj | A1 | kathīr | كَثِيرَةٌ | فِي الْمَدِينَةِ مَسَاجِدُ كَثِيرَةٌ. | Il y a beaucoup de mosquées dans la ville.
قَلِيلٌ | peu nombreux, peu | adj | A1 | qalīl | قَلِيلَةٌ | عِنْدِي وَقْتٌ قَلِيلٌ. | J'ai peu de temps.
صَحِيحٌ | juste, correct, sain | adj | A1 | ṣaḥīḥ | صَحِيحَةٌ · صِحَاحٌ | جَوَابُكَ صَحِيحٌ. | Ta réponse est juste.
خَاطِئٌ | faux, erroné | adj | A2 | khāṭiʾ | خَاطِئَةٌ | هٰذَا الْجَوَابُ خَاطِئٌ. | Cette réponse est fausse.
أَبْيَضُ | blanc | adj | A1 | abyaḍ | بَيْضَاءُ · بِيضٌ | الثَّلْجُ أَبْيَضُ. | La neige est blanche.
أَسْوَدُ | noir | adj | A1 | aswad | سَوْدَاءُ · سُودٌ | الْغُرَابُ أَسْوَدُ. | Le corbeau est noir.
جَائِعٌ | affamé | adj | A2 | jāʾiʿ | جَائِعَةٌ · جِيَاعٌ | أَنَا جَائِعٌ. | J'ai faim.
مَرِيضٌ | malade | adj | A1 | marīḍ | مَرِيضَةٌ · مَرْضَى | أَخِي مَرِيضٌ. | Mon frère est malade.
فَارِغٌ | vide | adj | A2 | fārigh | فَارِغَةٌ | الْكُوبُ فَارِغٌ. | Le verre est vide.
مُمْتَلِئٌ | plein, rempli | adj | B1 | mumtaliʾ | مُمْتَلِئَةٌ | الْكُوبُ مُمْتَلِئٌ بِالْمَاءِ. | Le verre est plein d'eau.
جَيِّدٌ | bon, de bonne qualité | adj | A1 | jayyid | جَيِّدَةٌ | هٰذَا طَالِبٌ جَيِّدٌ. | C'est un bon étudiant.
سَيِّئٌ | mauvais | adj | A1 | sayyiʾ | سَيِّئَةٌ | كَانَ الطَّقْسُ سَيِّئًا. | Le temps était mauvais.
`,
);
