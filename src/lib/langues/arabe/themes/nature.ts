/* Le Truchement : thème « La nature et la météo » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const NATURE = themeAr(
  "nature",
  "La nature et la météo",
  "Les paysages, les plantes, le ciel, les saisons et les mots pour dire le temps qu'il fait.",
  "CloudSun",
  `
بَحْرٌ | mer | n | A1 | baḥr | بِحَارٌ | الْبَحْرُ أَزْرَقُ وَهَادِئٌ. | La mer est bleue et calme.
جَبَلٌ | montagne | n | A1 | jabal | جِبَالٌ | الْجَبَلُ بَعِيدٌ عَنِ الْقَرْيَةِ. | La montagne est loin du village.
شَجَرَةٌ | arbre | n | A1 | shajara | أَشْجَارٌ | الطَّائِرُ عَلَى الشَّجَرَةِ. | L'oiseau est sur l'arbre.
زَهْرَةٌ | fleur | n | A1 | zahra | زُهُورٌ | رَائِحَةُ الزَّهْرَةِ طَيِّبَةٌ. | L'odeur de la fleur est agréable.
سَمَاءٌ | ciel | n | A1 | samāʾ | سَمَاوَاتٌ | السَّمَاءُ صَافِيَةٌ الْيَوْمَ. | Le ciel est dégagé aujourd'hui.
شَمْسٌ | soleil | n | A1 | shams | شُمُوسٌ | تَطْلُعُ الشَّمْسُ مِنَ الشَّرْقِ. | Le soleil se lève à l'est.
قَمَرٌ | lune | n | A1 | qamar | أَقْمَارٌ | الْقَمَرُ جَمِيلٌ اللَّيْلَةَ. | La lune est belle cette nuit.
مَطَرٌ | pluie | n | A1 | maṭar | أَمْطَارٌ | يَنْزِلُ الْمَطَرُ فِي الشِّتَاءِ. | La pluie tombe en hiver.
رِيحٌ | vent | n | A1 | rīḥ | رِيَاحٌ | الرِّيحُ قَوِيَّةٌ الْيَوْمَ. | Le vent est fort aujourd'hui.
نَهْرٌ | rivière, fleuve | n | A1 | nahr | أَنْهُرٌ · أَنْهَارٌ | يَجْرِي النَّهْرُ بَيْنَ الْجَبَلَيْنِ. | La rivière coule entre les deux montagnes.
شِتَاءٌ | hiver | n | A1 | shitāʾ | - | نَلْبَسُ الْمِعْطَفَ فِي الشِّتَاءِ. | Nous portons le manteau en hiver.
صَيْفٌ | été | n | A1 | ṣayf | - | نَسْبَحُ فِي الْبَحْرِ فِي الصَّيْفِ. | Nous nageons dans la mer en été.
حَارٌّ | chaud | adj | A1 | ḥārr | حَارَّةٌ | الصَّيْفُ حَارٌّ جِدًّا. | L'été est très chaud.
بَارِدٌ | froid | adj | A1 | bārid | بَارِدَةٌ | الْمَاءُ بَارِدٌ. | L'eau est froide.
طَبِيعَةٌ | nature | n | A2 | ṭabīʿa | - | أُحِبُّ الْمَشْيَ فِي الطَّبِيعَةِ. | J'aime marcher dans la nature.
صَحْرَاءُ | désert | n | A2 | ṣaḥrāʾ | صَحَارَى | الصَّحْرَاءُ وَاسِعَةٌ وَحَارَّةٌ. | Le désert est vaste et chaud.
وَرْدَةٌ | rose, fleur (rose) | n | A2 | warda | وُرُودٌ | فِي الْحَدِيقَةِ وَرْدَةٌ حَمْرَاءُ. | Dans le jardin il y a une rose rouge.
نَجْمٌ | étoile | n | A2 | najm | نُجُومٌ | نَرَى النُّجُومَ فِي اللَّيْلِ. | Nous voyons les étoiles la nuit.
سَحَابَةٌ | nuage | n | A2 | saḥāba | سُحُبٌ | ظَهَرَتْ سَحَابَةٌ بَيْضَاءُ فِي السَّمَاءِ. | Un nuage blanc est apparu dans le ciel.
هَوَاءٌ | air | n | A2 | hawāʾ | - | الْهَوَاءُ نَقِيٌّ فِي الْجَبَلِ. | L'air est pur à la montagne.
ثَلْجٌ | neige | n | A2 | thalj | ثُلُوجٌ | يَسْقُطُ الثَّلْجُ عَلَى الْجِبَالِ. | La neige tombe sur les montagnes.
جَوٌّ | temps, atmosphère | n | A2 | jaww | أَجْوَاءٌ | الْجَوُّ جَمِيلٌ الْيَوْمَ. | Le temps est beau aujourd'hui.
طَقْسٌ | météo, temps | n | A2 | ṭaqs | - | كَيْفَ الطَّقْسُ غَدًا؟ | Quel temps fera-t-il demain ?
رَبِيعٌ | printemps | n | A2 | rabīʿ | - | تُزْهِرُ الْأَشْجَارُ فِي الرَّبِيعِ. | Les arbres fleurissent au printemps.
خَرِيفٌ | automne | n | A2 | kharīf | - | تَسْقُطُ الْأَوْرَاقُ فِي الْخَرِيفِ. | Les feuilles tombent en automne.
غَابَةٌ | forêt | n | A2 | ghāba | غَابَاتٌ | يَعِيشُ الْأَسَدُ فِي الْغَابَةِ. | Le lion vit dans la forêt.
رَمْلٌ | sable | n | A2 | raml | رِمَالٌ | الرَّمْلُ سَاخِنٌ فِي الصَّحْرَاءِ. | Le sable est chaud dans le désert.
تُرَابٌ | terre, poussière | n | A2 | turāb | أَتْرِبَةٌ | الْوَلَدُ يَلْعَبُ بِالتُّرَابِ. | Le garçon joue avec la terre.
عُشْبٌ | herbe | n | A2 | ʿushb | أَعْشَابٌ | الْغَنَمُ تَأْكُلُ الْعُشْبَ. | Les moutons mangent l'herbe.
وَرَقَةٌ | feuille | n | A2 | waraqa | أَوْرَاقٌ | سَقَطَتْ وَرَقَةٌ صَفْرَاءُ. | Une feuille jaune est tombée.
دَافِئٌ | tiède, doux | adj | A2 | dāfiʾ | دَافِئَةٌ | الطَّقْسُ دَافِئٌ فِي الرَّبِيعِ. | Le temps est doux au printemps.
أَمْطَرَ | pleuvoir | v | A2 | amṭara | يُمْطِرُ · إِمْطَارٌ | أَمْطَرَتِ السَّمَاءُ كَثِيرًا أَمْسِ. | Il a beaucoup plu hier.
حَرَارَةٌ | chaleur, température | n | B1 | ḥarāra | - | دَرَجَةُ الْحَرَارَةِ مُرْتَفِعَةٌ. | La température est élevée.
مَوْجَةٌ | vague | n | B1 | mawja | أَمْوَاجٌ | الْمَوْجَةُ عَالِيَةٌ. | La vague est haute.
جَزِيرَةٌ | île | n | B1 | jazīra | جُزُرٌ | نَسْكُنُ فِي جَزِيرَةٍ صَغِيرَةٍ. | Nous habitons sur une petite île.
صَخْرَةٌ | rocher | n | B1 | ṣakhra | صُخُورٌ | جَلَسْنَا عَلَى صَخْرَةٍ كَبِيرَةٍ. | Nous nous sommes assis sur un gros rocher.
قِمَّةٌ | sommet | n | B1 | qimma | قِمَمٌ | وَصَلْنَا إِلَى قِمَّةِ الْجَبَلِ. | Nous sommes arrivés au sommet de la montagne.
بَرْقٌ | éclair | n | B1 | barq | بُرُوقٌ | رَأَيْنَا الْبَرْقَ ثُمَّ سَمِعْنَا الرَّعْدَ. | Nous avons vu l'éclair puis entendu le tonnerre.
رَعْدٌ | tonnerre | n | B1 | raʿd | رُعُودٌ | سَمِعْتُ صَوْتَ الرَّعْدِ. | J'ai entendu le bruit du tonnerre.
عَاصِفَةٌ | tempête | n | B1 | ʿāṣifa | عَوَاصِفُ | هَبَّتْ عَاصِفَةٌ قَوِيَّةٌ لَيْلًا. | Une forte tempête s'est levée la nuit.
مُشْمِسٌ | ensoleillé | adj | B1 | mushmis | مُشْمِسَةٌ | الْيَوْمُ مُشْمِسٌ وَجَمِيلٌ. | La journée est ensoleillée et belle.
مُمْطِرٌ | pluvieux | adj | B1 | mumṭir | مُمْطِرَةٌ | الْجَوُّ مُمْطِرٌ هٰذَا الصَّبَاحَ. | Le temps est pluvieux ce matin.
غَائِمٌ | nuageux | adj | B1 | ghāʾim | غَائِمَةٌ | الْجَوُّ غَائِمٌ هٰذَا الْمَسَاءَ. | Le temps est nuageux ce soir.
أَشْرَقَ | se lever (soleil), rayonner | v | B1 | ashraqa | يُشْرِقُ · إِشْرَاقٌ | أَشْرَقَتِ الشَّمْسُ فِي السَّادِسَةِ. | Le soleil s'est levé à six heures.
غَرَبَ | se coucher (soleil) | v | B1 | gharaba | يَغْرُبُ · غُرُوبٌ | غَرَبَتِ الشَّمْسُ وَظَهَرَ الْقَمَرُ. | Le soleil s'est couché et la lune est apparue.
وَاحَةٌ | oasis | n | B2 | wāḥa | وَاحَاتٌ | فِي الصَّحْرَاءِ وَاحَةٌ خَضْرَاءُ. | Dans le désert il y a une oasis verte.
ضَبَابٌ | brouillard | n | B2 | ḍabāb | - | الضَّبَابُ كَثِيفٌ فِي الصَّبَاحِ. | Le brouillard est dense le matin.
`,
);
