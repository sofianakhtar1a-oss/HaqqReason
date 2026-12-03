/* Le Truchement : thème « Le voyage » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const VOYAGE = themeAr(
  "voyage",
  "Le voyage",
  "L'aéroport, les papiers, l'hôtel, les bagages et tout ce qu'il faut pour partir, réserver et visiter.",
  "Plane",
  `
سَفَرٌ | voyage (le fait de voyager) | n | A1 | safar | أَسْفَارٌ | أُحِبُّ السَّفَرَ مَعَ عَائِلَتِي. | J'aime voyager avec ma famille.
سَافَرَ | voyager, partir en voyage | v | A1 | sāfara | يُسَافِرُ · سَفَرٌ | سَافَرَ أَبِي إِلَى الْمَغْرِبِ. | Mon père a voyagé au Maroc.
مَطَارٌ | aéroport | n | A1 | maṭār | مَطَارَاتٌ | وَصَلْنَا إِلَى الْمَطَارِ مُبَكِّرًا. | Nous sommes arrivés tôt à l'aéroport.
طَائِرَةٌ | avion | n | A1 | ṭāʾira | طَائِرَاتٌ | الطَّائِرَةُ كَبِيرَةٌ وَسَرِيعَةٌ. | L'avion est grand et rapide.
حَقِيبَةٌ | valise, sac | n | A1 | ḥaqība | حَقَائِبُ | حَمَلَ أَخِي الْحَقِيبَةَ الثَّقِيلَةَ. | Mon frère a porté la lourde valise.
فُنْدُقٌ | hôtel | n | A1 | funduq | فَنَادِقُ | نَزَلْنَا فِي فُنْدُقٍ جَمِيلٍ. | Nous avons logé dans un bel hôtel.
غُرْفَةٌ | chambre, pièce | n | A1 | ghurfa | غُرَفٌ | الْغُرْفَةُ نَظِيفَةٌ وَوَاسِعَةٌ. | La chambre est propre et spacieuse.
بَلَدٌ | pays | n | A1 | balad | بُلْدَانٌ | زُرْتُ بَلَدًا جَمِيلًا. | J'ai visité un beau pays.
مَكَانٌ | lieu, endroit | n | A1 | makān | أَمَاكِنُ | هٰذَا مَكَانٌ جَمِيلٌ. | C'est un bel endroit.
جَوَازُ السَّفَرِ | passeport | expr | A2 | jawāz as-safar | جَوَازَاتُ السَّفَرِ | نَسِيتُ جَوَازَ السَّفَرِ فِي الْفُنْدُقِ. | J'ai oublié le passeport à l'hôtel.
أَمْتِعَةٌ | bagages | n | A2 | amtiʿa | - | أَيْنَ أَمْتِعَتُنَا؟ | Où sont nos bagages ?
مِفْتَاحٌ | clé | n | A2 | miftāḥ | مَفَاتِيحُ | أَيْنَ مِفْتَاحُ الْغُرْفَةِ؟ | Où est la clé de la chambre ?
حَجْزٌ | réservation | n | A2 | ḥajz | حُجُوزَاتٌ | أُرِيدُ تَأْكِيدَ الْحَجْزِ. | Je veux confirmer la réservation.
حَجَزَ | réserver | v | A2 | ḥajaza | يَحْجِزُ · حَجْزٌ | حَجَزْنَا غُرْفَتَيْنِ فِي الْفُنْدُقِ. | Nous avons réservé deux chambres à l'hôtel.
رِحْلَةٌ | voyage, excursion, vol | n | A2 | riḥla | رِحْلَاتٌ | مَتَى تَبْدَأُ الرِّحْلَةُ؟ | Quand commence le voyage ?
زَارَ | visiter, rendre visite à | v | A2 | zāra | يَزُورُ · زِيَارَةٌ | زُرْنَا الْمَتْحَفَ أَمْسِ. | Nous avons visité le musée hier.
مَتْحَفٌ | musée | n | A2 | matḥaf | مَتَاحِفُ | فِي الْمَتْحَفِ آثَارٌ قَدِيمَةٌ. | Il y a des vestiges anciens au musée.
مَوْعِدٌ | rendez-vous, horaire | n | A2 | mawʿid | مَوَاعِيدُ | مَوْعِدُ الرِّحْلَةِ فِي الصَّبَاحِ. | Le vol est prévu le matin.
شَاطِئٌ | plage, rivage | n | A2 | shāṭiʾ | شَوَاطِئُ | نَمْشِي عَلَى الشَّاطِئِ فِي الصَّبَاحِ. | Nous marchons sur la plage le matin.
عَادَ | revenir, rentrer | v | A2 | ʿāda | يَعُودُ · عَوْدَةٌ | عُدْنَا إِلَى الْبَيْتِ بَعْدَ شَهْرٍ. | Nous sommes rentrés à la maison au bout d'un mois.
خَيْمَةٌ | tente | n | A2 | khayma | خِيَامٌ | نَامَ الْأَوْلَادُ فِي الْخَيْمَةِ. | Les enfants ont dormi dans la tente.
صُورَةٌ | photo, image | n | A2 | ṣūra | صُوَرٌ | أَخَذْتُ صُورَةً أَمَامَ الْمَتْحَفِ. | J'ai pris une photo devant le musée.
ضَيْفٌ | invité, hôte (client) | n | A2 | ḍayf | ضُيُوفٌ | نَحْنُ ضُيُوفٌ فِي هٰذَا الْبَلَدِ. | Nous sommes des invités dans ce pays.
مُسَافِرٌ | voyageur | n | A2 | musāfir | مُسَافِرُونَ | يَنْتَظِرُ الْمُسَافِرُونَ فِي الْقَاعَةِ. | Les voyageurs attendent dans la salle.
رَاحَةٌ | repos | n | A2 | rāḥa | - | نَحْتَاجُ إِلَى رَاحَةٍ بَعْدَ الرِّحْلَةِ. | Nous avons besoin de repos après le voyage.
تَأَخَّرَ | être en retard, tarder | v | A2 | taʾakhkhara | يَتَأَخَّرُ · تَأَخُّرٌ | تَأَخَّرَتِ الطَّائِرَةُ سَاعَةً. | L'avion a eu une heure de retard.
تَأْشِيرَةٌ | visa | n | B1 | taʾshīra | تَأْشِيرَاتٌ | حَصَلْتُ عَلَى تَأْشِيرَةٍ مِنَ السَّفَارَةِ. | J'ai obtenu un visa auprès de l'ambassade.
سَائِحٌ | touriste | n | B1 | sāʾiḥ | سُيَّاحٌ | يَزُورُ السُّيَّاحُ الْمَدِينَةَ الْقَدِيمَةَ. | Les touristes visitent la vieille ville.
سِيَاحَةٌ | tourisme | n | B1 | siyāḥa | - | تَشْتَهِرُ الْبِلَادُ بِالسِّيَاحَةِ. | Le pays est connu pour son tourisme.
حُدُودٌ | frontière, limites | n | B1 | ḥudūd | - | عَبَرْنَا الْحُدُودَ فِي الْمَسَاءِ. | Nous avons franchi la frontière le soir.
بَوَّابَةٌ | porte (d'embarquement), portail | n | B1 | bawwāba | بَوَّابَاتٌ | اِنْتَظَرْنَا الطَّائِرَةَ عِنْدَ الْبَوَّابَةِ. | Nous avons attendu l'avion à la porte d'embarquement.
دَلِيلٌ | guide, preuve | n | B1 | dalīl | أَدِلَّاءُ · أَدِلَّةٌ | الدَّلِيلُ يَشْرَحُ تَارِيخَ الْمَكَانِ. | Le guide explique l'histoire du lieu.
إِقَامَةٌ | séjour | n | B1 | iqāma | - | كَانَتْ إِقَامَتُنَا هُنَاكَ مُمْتِعَةً. | Notre séjour là-bas a été agréable.
أُجْرَةٌ | tarif, prix du trajet | n | B1 | ujra | أُجُورٌ | أُجْرَةُ الْحَافِلَةِ رَخِيصَةٌ. | Le tarif du bus est bon marché.
مُغَادَرَةٌ | départ | n | B1 | mughādara | - | مُغَادَرَةُ الْفُنْدُقِ فِي الْعَاشِرَةِ. | Le départ de l'hôtel est à dix heures.
وُصُولٌ | arrivée | n | B1 | wuṣūl | - | كَانَ وُصُولُنَا مُتَأَخِّرًا. | Notre arrivée a été tardive.
مُمْتِعٌ | agréable, passionnant | adj | B1 | mumtiʿ | مُمْتِعَةٌ · مُمْتِعُونَ | كَانَتْ زِيَارَتُنَا لِلْمَتْحَفِ مُمْتِعَةً. | Notre visite du musée a été passionnante.
مُتْعِبٌ | fatigant | adj | B1 | mutʿib | مُتْعِبَةٌ · مُتْعِبُونَ | كَانَتِ الرِّحْلَةُ مُتْعِبَةً. | Le voyage était fatigant.
أَقْلَعَ | décoller | v | B1 | aqlaʿa | يُقْلِعُ · إِقْلَاعٌ | أَقْلَعَتِ الطَّائِرَةُ فِي الْمَوْعِدِ. | L'avion a décollé à l'heure.
هَبَطَ | atterrir, descendre | v | B1 | habaṭa | يَهْبِطُ · هُبُوطٌ | هَبَطَتِ الطَّائِرَةُ فِي الْمَطَارِ. | L'avion a atterri à l'aéroport.
وَدَّعَ | dire au revoir, faire ses adieux à | v | B1 | waddaʿa | يُوَدِّعُ · تَوْدِيعٌ | وَدَّعْنَا أَقَارِبَنَا فِي الْمَطَارِ. | Nous avons dit au revoir à nos proches à l'aéroport.
اِسْتَرَاحَ | se reposer | v | B1 | istarāḥa | يَسْتَرِيحُ · اِسْتِرَاحَةٌ | اِسْتَرَحْنَا فِي الْفُنْدُقِ سَاعَةً. | Nous nous sommes reposés une heure à l'hôtel.
اِخْتَارَ | choisir | v | B1 | ikhtāra | يَخْتَارُ · اِخْتِيَارٌ | اِخْتَرْنَا فُنْدُقًا قَرِيبًا مِنَ الْبَحْرِ. | Nous avons choisi un hôtel près de la mer.
رَحَّبَ | accueillir, souhaiter la bienvenue | v | B1 | raḥḥaba | يُرَحِّبُ · تَرْحِيبٌ | رَحَّبَ صَاحِبُ الْفُنْدُقِ بِنَا. | Le propriétaire de l'hôtel nous a accueillis.
تَفْتِيشٌ | contrôle, fouille | n | B2 | taftīsh | - | التَّفْتِيشُ فِي الْمَطَارِ ضَرُورِيٌّ. | Le contrôle à l'aéroport est nécessaire.
وِجْهَةٌ | destination | n | B2 | wijha | وِجْهَاتٌ | مَا وِجْهَتُكَ فِي هٰذِهِ الرِّحْلَةِ؟ | Quelle est ta destination pour ce voyage ?
اِسْتَأْجَرَ | louer | v | B2 | istaʾjara | يَسْتَأْجِرُ · اِسْتِئْجَارٌ | اِسْتَأْجَرْنَا سَيَّارَةً لِأُسْبُوعٍ. | Nous avons loué une voiture pour une semaine.
`,
);
