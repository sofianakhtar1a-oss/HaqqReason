/* Le Truchement : thème « Couleurs et formes » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const COULEURS = themeAr(
  "couleurs",
  "Couleurs et formes",
  "Les couleurs, les formes géométriques, les tailles et les matières simples pour décrire ce que l'on voit et ce que l'on touche.",
  "Palette",
  `
لَوْنٌ | couleur | n | A1 | lawn | أَلْوَانٌ | مَا لَوْنُ سَيَّارَتِكَ؟ | De quelle couleur est ta voiture ?
أَبْيَضُ | blanc | adj | A1 | abyaḍ | بَيْضَاءُ · بِيضٌ | الثَّلْجُ أَبْيَضُ. | La neige est blanche.
أَسْوَدُ | noir | adj | A1 | aswad | سَوْدَاءُ · سُودٌ | لِي كَلْبٌ أَسْوَدُ. | J'ai un chien noir.
أَحْمَرُ | rouge | adj | A1 | aḥmar | حَمْرَاءُ · حُمْرٌ | هٰذَا قَلَمٌ أَحْمَرُ. | C'est un stylo rouge.
أَزْرَقُ | bleu | adj | A1 | azraq | زَرْقَاءُ · زُرْقٌ | الْبَحْرُ أَزْرَقُ. | La mer est bleue.
أَخْضَرُ | vert | adj | A1 | akhḍar | خَضْرَاءُ · خُضْرٌ | الْعُشْبُ أَخْضَرُ. | L'herbe est verte.
أَصْفَرُ | jaune | adj | A1 | aṣfar | صَفْرَاءُ · صُفْرٌ | الْمَوْزُ أَصْفَرُ. | La banane est jaune.
بُرْتُقَالِيٌّ | orange | adj | A2 | burtuqālī | بُرْتُقَالِيَّةٌ | لَبِسَ الْوَلَدُ قَمِيصًا بُرْتُقَالِيًّا. | Le garçon a mis une chemise orange.
بُنِّيٌّ | marron | adj | A2 | bunnī | بُنِّيَّةٌ | عِنْدِي حِذَاءٌ بُنِّيٌّ. | J'ai une paire de chaussures marron.
رَمَادِيٌّ | gris | adj | A2 | ramādī | رَمَادِيَّةٌ | السَّحَابُ رَمَادِيٌّ. | Les nuages sont gris.
وَرْدِيٌّ | rose | adj | A2 | wardī | وَرْدِيَّةٌ | عِنْدَهَا فُسْتَانٌ وَرْدِيٌّ. | Elle a une robe rose.
ذَهَبِيٌّ | doré | adj | B1 | dhahabī | ذَهَبِيَّةٌ | رَأَيْتُ قُبَّةً ذَهَبِيَّةً. | J'ai vu une coupole dorée.
فِضِّيٌّ | argenté | adj | B1 | fiḍḍī | فِضِّيَّةٌ | شَعْرُهُ فِضِّيٌّ. | Ses cheveux sont argentés.
فَاتِحٌ | clair | adj | A2 | fātiḥ | فَاتِحَةٌ · فَاتِحُونَ | عِنْدِي قَمِيصٌ أَزْرَقُ فَاتِحٌ. | J'ai une chemise bleu clair.
غَامِقٌ | foncé | adj | A2 | ghāmiq | غَامِقَةٌ · غَامِقُونَ | أُحِبُّ اللَّوْنَ الْأَخْضَرَ الْغَامِقَ. | J'aime le vert foncé.
شَكْلٌ | forme, aspect | n | A1 | shakl | أَشْكَالٌ | مَا شَكْلُ هٰذَا الْبَابِ؟ | Quelle est la forme de cette porte ?
دَائِرَةٌ | cercle | n | A1 | dāʾira | دَوَائِرُ | الشَّمْسُ عَلَى شَكْلِ دَائِرَةٍ. | Le soleil a la forme d'un cercle.
مُرَبَّعٌ | carré | n | A2 | murabbaʿ | مُرَبَّعَاتٌ | رَسَمَ الْوَلَدُ مُرَبَّعًا. | Le garçon a dessiné un carré.
مُسْتَطِيلٌ | rectangle | n | A2 | mustaṭīl | مُسْتَطِيلَاتٌ | شَكْلُ السَّبُّورَةِ مُسْتَطِيلٌ. | Le tableau a la forme d'un rectangle.
مُثَلَّثٌ | triangle | n | A2 | muthallath | مُثَلَّثَاتٌ | رَسَمْتُ مُثَلَّثًا عَلَى الْوَرَقَةِ. | J'ai dessiné un triangle sur la feuille.
كُرَةٌ | boule, ballon | n | A1 | kura | كُرَاتٌ | يَلْعَبُ الْأَوْلَادُ بِالْكُرَةِ. | Les garçons jouent avec le ballon.
هِلَالٌ | croissant | n | A2 | hilāl | أَهِلَّةٌ | ظَهَرَ هِلَالُ رَمَضَانَ. | Le croissant de Ramadan est apparu.
نَجْمَةٌ | étoile (forme) | n | A2 | najma | نَجْمَاتٌ | فِي السَّمَاءِ نَجْمَةٌ لَامِعَةٌ. | Il y a une étoile brillante dans le ciel.
خَطٌّ | ligne, trait | n | A2 | khaṭṭ | خُطُوطٌ | رَسَمَ الْمُعَلِّمُ خَطًّا عَلَى السَّبُّورَةِ. | Le professeur a tracé une ligne au tableau.
نُقْطَةٌ | point | n | A2 | nuqṭa | نُقَطٌ | ضَعْ نُقْطَةً فَوْقَ الْحَرْفِ. | Mets un point au-dessus de la lettre.
مُسْتَقِيمٌ | droit | adj | A2 | mustaqīm | مُسْتَقِيمَةٌ · مُسْتَقِيمُونَ | الطَّرِيقُ مُسْتَقِيمٌ. | La route est droite.
كَبِيرٌ | grand, gros | adj | A1 | kabīr | كَبِيرَةٌ · كِبَارٌ | هٰذَا بَيْتٌ كَبِيرٌ. | C'est une grande maison.
صَغِيرٌ | petit | adj | A1 | ṣaghīr | صَغِيرَةٌ · صِغَارٌ | عِنْدِي قِطَّةٌ صَغِيرَةٌ. | J'ai une petite chatte.
طَوِيلٌ | long, grand (de taille) | adj | A1 | ṭawīl | طَوِيلَةٌ · طِوَالٌ | أَخِي طَوِيلٌ جِدًّا. | Mon frère est très grand.
قَصِيرٌ | court, petit (de taille) | adj | A1 | qaṣīr | قَصِيرَةٌ · قِصَارٌ | الْحَبْلُ قَصِيرٌ. | La corde est courte.
عَرِيضٌ | large | adj | A2 | ʿarīḍ | عَرِيضَةٌ · عِرَاضٌ | الشَّارِعُ عَرِيضٌ. | La rue est large.
ضَيِّقٌ | étroit | adj | A2 | ḍayyiq | ضَيِّقَةٌ | الْبَابُ ضَيِّقٌ. | La porte est étroite.
وَاسِعٌ | vaste, spacieux | adj | A2 | wāsiʿ | وَاسِعَةٌ · وَاسِعُونَ | غُرْفَتِي وَاسِعَةٌ. | Ma chambre est spacieuse.
ثَقِيلٌ | lourd | adj | A1 | thaqīl | ثَقِيلَةٌ · ثِقَالٌ | الْحَقِيبَةُ ثَقِيلَةٌ. | Le sac est lourd.
خَفِيفٌ | léger | adj | A1 | khafīf | خَفِيفَةٌ · خِفَافٌ | هٰذَا الْكِتَابُ خَفِيفٌ. | Ce livre est léger.
سَمِيكٌ | épais | adj | A2 | samīk | سَمِيكَةٌ | اِشْتَرَيْتُ مِعْطَفًا سَمِيكًا. | J'ai acheté un manteau épais.
رَقِيقٌ | fin, mince, délicat | adj | A2 | raqīq | رَقِيقَةٌ · رِقَاقٌ | هٰذِهِ الْوَرَقَةُ رَقِيقَةٌ. | Cette feuille est fine.
خَشَبٌ | bois | n | A1 | khashab | أَخْشَابٌ | الْبَابُ مِنْ خَشَبٍ. | La porte est en bois.
حَدِيدٌ | fer | n | A1 | ḥadīd | - | الْجِسْرُ مِنَ الْحَدِيدِ. | Le pont est en fer.
ذَهَبٌ | or | n | A1 | dhahab | - | الذَّهَبُ غَالٍ. | L'or est cher.
فِضَّةٌ | argent (métal) | n | A1 | fiḍḍa | - | الْخَاتَمُ مِنْ فِضَّةٍ. | La bague est en argent.
زُجَاجٌ | verre | n | A1 | zujāj | - | النَّافِذَةُ مِنْ زُجَاجٍ. | La fenêtre est en verre.
وَرَقٌ | papier, feuilles | n | A1 | waraq | أَوْرَاقٌ | أَكْتُبُ عَلَى الْوَرَقِ. | J'écris sur du papier.
حَجَرٌ | pierre | n | A1 | ḥajar | أَحْجَارٌ | الْبَيْتُ مَبْنِيٌّ مِنَ الْحَجَرِ. | La maison est construite en pierre.
قُمَاشٌ | tissu | n | A2 | qumāsh | أَقْمِشَةٌ | هٰذَا الْقُمَاشُ نَاعِمٌ. | Ce tissu est doux.
جِلْدٌ | cuir, peau | n | A2 | jild | جُلُودٌ | حِذَائِي مِنْ جِلْدٍ. | Mes chaussures sont en cuir.
صُوفٌ | laine | n | A2 | ṣūf | أَصْوَافٌ | الْجَوْرَبُ مِنَ الصُّوفِ. | La chaussette est en laine.
قُطْنٌ | coton | n | A2 | quṭn | - | الْقَمِيصُ مِنَ الْقُطْنِ. | La chemise est en coton.
حَرِيرٌ | soie | n | B1 | ḥarīr | - | الْحَرِيرُ نَاعِمٌ جِدًّا. | La soie est très douce.
`,
);
