/* Le Truchement : thème « La maison » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const MAISON = themeAr(
  "maison",
  "La maison",
  "Les pièces, les meubles, les objets, les appareils et les gestes de tous les jours à la maison.",
  "House",
  `
بَيْتٌ | maison | n | A1 | bayt | بُيُوتٌ | هٰذَا بَيْتٌ كَبِيرٌ. | C'est une grande maison.
مَنْزِلٌ | domicile, maison | n | A1 | manzil | مَنَازِلُ | مَنْزِلُنَا قَرِيبٌ مِنَ الْمَدْرَسَةِ. | Notre maison est près de l'école.
غُرْفَةٌ | pièce, chambre | n | A1 | ghurfa | غُرَفٌ | غُرْفَتِي صَغِيرَةٌ. | Ma chambre est petite.
بَابٌ | porte | n | A1 | bāb | أَبْوَابٌ | الْبَابُ مُغْلَقٌ. | La porte est fermée.
نَافِذَةٌ | fenêtre | n | A1 | nāfidha | نَوَافِذُ | النَّافِذَةُ مَفْتُوحَةٌ. | La fenêtre est ouverte.
مَطْبَخٌ | cuisine | n | A1 | maṭbakh | مَطَابِخُ | تَطْبُخُ أُمِّي فِي الْمَطْبَخِ. | Ma mère cuisine dans la cuisine.
حَمَّامٌ | salle de bain | n | A1 | ḥammām | حَمَّامَاتٌ | الْحَمَّامُ نَظِيفٌ. | La salle de bain est propre.
سَرِيرٌ | lit | n | A1 | sarīr | أَسِرَّةٌ | يَنَامُ الطِّفْلُ عَلَى السَّرِيرِ. | L'enfant dort sur le lit.
كُرْسِيٌّ | chaise | n | A1 | kursī | كَرَاسِيُّ | أَجْلِسُ عَلَى الْكُرْسِيِّ. | Je m'assois sur la chaise.
طَاوِلَةٌ | table | n | A1 | ṭāwila | طَاوِلَاتٌ | الطَّعَامُ عَلَى الطَّاوِلَةِ. | La nourriture est sur la table.
مَكْتَبٌ | bureau (meuble) | n | A1 | maktab | مَكَاتِبُ | الْكِتَابُ عَلَى الْمَكْتَبِ. | Le livre est sur le bureau.
جِدَارٌ | mur | n | A2 | jidār | جُدْرَانٌ | عَلَّقَ الرَّجُلُ صُورَةً عَلَى الْجِدَارِ. | L'homme a accroché une photo au mur.
سَقْفٌ | plafond, toit | n | A2 | saqf | سُقُوفٌ | سَقْفُ الْغُرْفَةِ مُرْتَفِعٌ. | Le plafond de la chambre est haut.
أَرْضِيَّةٌ | sol | n | A2 | arḍiyya | أَرْضِيَّاتٌ | الْأَرْضِيَّةُ نَظِيفَةٌ. | Le sol est propre.
دَرَجٌ | escalier, marches | n | A2 | daraj | أَدْرَاجٌ | نَصْعَدُ الدَّرَجَ بِسُرْعَةٍ. | Nous montons l'escalier vite.
طَابِقٌ | étage | n | A2 | ṭābiq | طَوَابِقُ | غُرْفَتِي فِي الطَّابِقِ الثَّانِي. | Ma chambre est au deuxième étage.
سَطْحٌ | toit, terrasse | n | A2 | saṭḥ | أَسْطُحٌ · سُطُوحٌ | نَنْشُرُ الْغَسِيلَ عَلَى السَّطْحِ. | Nous étendons le linge sur le toit.
حَدِيقَةٌ | jardin | n | A1 | ḥadīqa | حَدَائِقُ | فِي حَدِيقَةِ الْبَيْتِ شَجَرَةٌ. | Dans le jardin de la maison, il y a un arbre.
مِفْتَاحٌ | clé | n | A1 | miftāḥ | مَفَاتِيحُ | أَيْنَ مِفْتَاحُ الْبَابِ؟ | Où est la clé de la porte ?
مِصْبَاحٌ | lampe | n | A2 | miṣbāḥ | مَصَابِيحُ | أَشْعَلْتُ الْمِصْبَاحَ فِي الْغُرْفَةِ. | J'ai allumé la lampe dans la chambre.
سِتَارَةٌ | rideau | n | B1 | sitāra | سَتَائِرُ | أَغْلَقَتْ سَلْمَى السِّتَارَةَ. | Salma a fermé le rideau.
فِرَاشٌ | matelas, literie | n | B1 | firāsh | فُرُشٌ | الْفِرَاشُ نَاعِمٌ. | Le matelas est moelleux.
وِسَادَةٌ | oreiller, coussin | n | A2 | wisāda | وَسَائِدُ | أَضَعُ الْوِسَادَةَ تَحْتَ رَأْسِي. | Je mets l'oreiller sous ma tête.
بَطَّانِيَّةٌ | couverture | n | B1 | baṭṭāniyya | بَطَّانِيَّاتٌ | الْجَوُّ بَارِدٌ فَأَحْتَاجُ إِلَى بَطَّانِيَّةٍ. | Il fait froid, j'ai donc besoin d'une couverture.
خِزَانَةٌ | armoire, placard | n | A2 | khizāna | خَزَائِنُ | الْمَلَابِسُ فِي الْخِزَانَةِ. | Les vêtements sont dans l'armoire.
رَفٌّ | étagère | n | B1 | raff | رُفُوفٌ | وَضَعْتُ الْكُتُبَ عَلَى الرَّفِّ. | J'ai posé les livres sur l'étagère.
سَجَّادَةٌ | tapis | n | A2 | sajjāda | سَجَّادَاتٌ | السَّجَّادَةُ فِي غُرْفَةِ الْجُلُوسِ. | Le tapis est dans le salon.
أَرِيكَةٌ | canapé | n | B1 | arīka | أَرَائِكُ | يَجْلِسُ الضَّيْفُ عَلَى الْأَرِيكَةِ. | L'invité s'assoit sur le canapé.
ثَلَّاجَةٌ | réfrigérateur | n | A2 | thallāja | ثَلَّاجَاتٌ | الْحَلِيبُ فِي الثَّلَّاجَةِ. | Le lait est dans le réfrigérateur.
فُرْنٌ | four | n | B1 | furn | أَفْرَانٌ | الْخُبْزُ فِي الْفُرْنِ. | Le pain est dans le four.
مَوْقِدٌ | réchaud, cuisinière | n | B1 | mawqid | مَوَاقِدُ | وَضَعَتْ أُمِّي الْقِدْرَ عَلَى الْمَوْقِدِ. | Ma mère a posé la marmite sur le réchaud.
غَسَّالَةٌ | machine à laver | n | B1 | ghassāla | غَسَّالَاتٌ | تَغْسِلُ الْغَسَّالَةُ الثِّيَابَ. | La machine lave les vêtements.
مِكْنَسَةٌ | balai | n | B1 | miknasa | مَكَانِسُ | أَكْنُسُ الْأَرْضَ بِالْمِكْنَسَةِ. | Je balaie le sol avec le balai.
مِرْوَحَةٌ | ventilateur, éventail | n | B1 | mirwaḥa | مَرَاوِحُ | شَغَّلْنَا الْمِرْوَحَةَ فِي الصَّيْفِ. | Nous avons mis le ventilateur en marche en été.
تِلْفَازٌ | télévision | n | A2 | tilfāz | تِلْفَازَاتٌ | يُشَاهِدُ أَبِي التِّلْفَازَ. | Mon père regarde la télévision.
هَاتِفٌ | téléphone | n | A2 | hātif | هَوَاتِفُ | رَنَّ الْهَاتِفُ. | Le téléphone a sonné.
صَحْنٌ | assiette | n | A1 | ṣaḥn | صُحُونٌ | غَسَلَ الْوَلَدُ الصُّحُونَ. | Le garçon a lavé les assiettes.
مِنْشَفَةٌ | serviette de toilette | n | B1 | minshafa | مَنَاشِفُ | الْمِنْشَفَةُ نَظِيفَةٌ. | La serviette est propre.
صَابُونٌ | savon | n | A2 | ṣābūn | - | أَغْسِلُ يَدَيَّ بِالصَّابُونِ. | Je me lave les mains avec du savon.
سَكَنَ | habiter | v | A2 | sakana | يَسْكُنُ · سُكْنَى | نَسْكُنُ فِي بَيْتٍ قَرِيبٍ مِنَ الْبَحْرِ. | Nous habitons dans une maison proche de la mer.
كَنَسَ | balayer | v | B1 | kanasa | يَكْنُسُ · كَنْسٌ | كَنَسَتْ أُمِّي الْغُرْفَةَ. | Ma mère a balayé la pièce.
نَظَّفَ | nettoyer | v | A2 | naẓẓafa | يُنَظِّفُ · تَنْظِيفٌ | نَظَّفْتُ الْمَطْبَخَ الْيَوْمَ. | J'ai nettoyé la cuisine aujourd'hui.
غَسَلَ | laver | v | A1 | ghasala | يَغْسِلُ · غَسْلٌ | غَسَلَتْ أُخْتِي الْكُؤُوسَ. | Ma sœur a lavé les verres.
فَتَحَ | ouvrir | v | A1 | fataḥa | يَفْتَحُ · فَتْحٌ | فَتَحَ الْوَلَدُ الْبَابَ. | Le garçon a ouvert la porte.
أَغْلَقَ | fermer | v | A1 | aghlaqa | يُغْلِقُ · إِغْلَاقٌ | أَغْلَقْتُ النَّافِذَةَ لِأَنَّ الْجَوَّ بَارِدٌ. | J'ai fermé la fenêtre parce qu'il fait froid.
أَطْفَأَ | éteindre | v | B1 | aṭfaʾa | يُطْفِئُ · إِطْفَاءٌ | أَطْفَأَ أَبِي الْمِصْبَاحَ قَبْلَ النَّوْمِ. | Mon père a éteint la lampe avant de dormir.
`,
);
