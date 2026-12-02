/* Le Truchement : thème « Les achats et l'argent » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ACHATS = themeAr(
  "achats",
  "Les achats et l'argent",
  "Le magasin, le marché, les prix, le paiement, la monnaie et les quantités.",
  "ShoppingBag",
  `
سُوقٌ | marché | n | A1 | sūq | أَسْوَاقٌ | نَذْهَبُ إِلَى السُّوقِ يَوْمَ الْجُمُعَةِ. | Nous allons au marché le vendredi.
مَتْجَرٌ | magasin | n | A1 | matjar | مَتَاجِرُ | الْمَتْجَرُ قَرِيبٌ مِنْ بَيْتِنَا. | Le magasin est près de chez nous.
دُكَّانٌ | boutique | n | A2 | dukkān | دَكَاكِينُ | فَتَحَ الرَّجُلُ دُكَّانَهُ فِي الصَّبَاحِ. | L'homme a ouvert sa boutique le matin.
بَائِعٌ | vendeur | n | A1 | bāʾiʿ | بَائِعُونَ · بَاعَةٌ | الْبَائِعُ طَيِّبٌ. | Le vendeur est gentil.
زَبُونٌ | client | n | A2 | zabūn | زَبَائِنُ | جَاءَ الزَّبُونُ إِلَى الدُّكَّانِ. | Le client est venu à la boutique.
تَاجِرٌ | commerçant | n | A2 | tājir | تُجَّارٌ | أَبُو أَحْمَدَ تَاجِرٌ مَعْرُوفٌ. | Abou Ahmad est un commerçant connu.
تِجَارَةٌ | commerce | n | A2 | tijāra | - | التِّجَارَةُ حَلَالٌ إِذَا كَانَتْ صَادِقَةً. | Le commerce est licite quand il est honnête.
سِعْرٌ | prix | n | A1 | siʿr | أَسْعَارٌ | مَا سِعْرُ هٰذَا الْقَمِيصِ؟ | Quel est le prix de cette chemise ?
ثَمَنٌ | prix, valeur | n | A1 | thaman | أَثْمَانٌ | دَفَعْتُ ثَمَنَ الْكِتَابِ. | J'ai payé le prix du livre.
غَالٍ | cher | adj | A1 | ghālī | غَالِيَةٌ · غَوَالٍ | هٰذَا الْقَمِيصُ غَالٍ جِدًّا. | Cette chemise est très chère.
رَخِيصٌ | bon marché | adj | A1 | rakhīṣ | رَخِيصَةٌ · رِخَاصٌ | الْخُضْرَوَاتُ رَخِيصَةٌ فِي السُّوقِ. | Les légumes sont bon marché au marché.
مَالٌ | argent, biens | n | A1 | māl | أَمْوَالٌ | لَيْسَ عِنْدِي مَالٌ كَثِيرٌ. | Je n'ai pas beaucoup d'argent.
نُقُودٌ | argent liquide, pièces | n | A1 | nuqūd | - | أَخْرَجْتُ النُّقُودَ مِنْ مَحْفَظَتِي. | J'ai sorti l'argent de mon portefeuille.
مَحْفَظَةٌ | portefeuille | n | A2 | maḥfaẓa | مَحَافِظُ | الْمَحْفَظَةُ فِي حَقِيبَتِي. | Le portefeuille est dans mon sac.
عُمْلَةٌ | monnaie, devise | n | B1 | ʿumla | عُمْلَاتٌ | مَا اسْمُ الْعُمْلَةِ فِي هٰذَا الْبَلَدِ؟ | Comment s'appelle la monnaie dans ce pays ?
دِرْهَمٌ | dirham | n | A2 | dirham | دَرَاهِمُ | الْكِتَابُ بِخَمْسَةِ دَرَاهِمَ. | Le livre coûte cinq dirhams.
دِينَارٌ | dinar | n | A2 | dīnār | دَنَانِيرُ | أَعْطَيْتُ الْبَائِعَ دِينَارًا. | J'ai donné un dinar au vendeur.
بَاقٍ | reste, monnaie rendue | n | A2 | bāqī | - | أَعْطَانِي الْبَائِعُ الْبَاقِيَ. | Le vendeur m'a rendu la monnaie.
بِطَاقَةٌ | carte | n | A2 | biṭāqa | بِطَاقَاتٌ | أَدْفَعُ بِالْبِطَاقَةِ فِي الْمَتْجَرِ. | Je paie par carte au magasin.
فَاتُورَةٌ | facture, note | n | B1 | fātūra | فَوَاتِيرُ | اِحْتَفَظْتُ بِالْفَاتُورَةِ. | J'ai gardé la facture.
صُنْدُوقٌ | caisse | n | B1 | ṣundūq | صَنَادِيقُ | أَدْفَعُ عِنْدَ الصُّنْدُوقِ. | Je paie à la caisse.
تَخْفِيضٌ | réduction, rabais | n | B1 | takhfīḍ | تَخْفِيضَاتٌ | فِي الْمَتْجَرِ تَخْفِيضٌ كَبِيرٌ. | Il y a une grosse réduction au magasin.
عَرْضٌ | offre | n | B1 | ʿarḍ | عُرُوضٌ | هٰذَا الْعَرْضُ جَيِّدٌ. | Cette offre est bonne.
سَلَّةٌ | panier | n | A2 | salla | سِلَالٌ | وَضَعْتُ الْفَاكِهَةَ فِي السَّلَّةِ. | J'ai mis les fruits dans le panier.
كِيسٌ | sac (en plastique ou en papier) | n | A2 | kīs | أَكْيَاسٌ | أَعْطَانِي الْبَائِعُ كِيسًا. | Le vendeur m'a donné un sac.
عُلْبَةٌ | boîte | n | A2 | ʿulba | عُلَبٌ | اِشْتَرَيْتُ عُلْبَةَ حَلِيبٍ. | J'ai acheté une boîte de lait.
قَائِمَةٌ | liste | n | A2 | qāʾima | قَوَائِمُ | كَتَبْتُ قَائِمَةَ الْمُشْتَرَيَاتِ. | J'ai écrit la liste des achats.
وَزْنٌ | poids | n | A2 | wazn | أَوْزَانٌ | وَزْنُ الْكِيسِ ثَقِيلٌ. | Le poids du sac est lourd.
نِصْفٌ | moitié | n | A1 | niṣf | أَنْصَافٌ | أَكَلْتُ نِصْفَ الْكَعْكَةِ. | J'ai mangé la moitié du gâteau.
رُبْعٌ | quart | n | A2 | rubʿ | أَرْبَاعٌ | اِشْتَرَيْتُ رُبْعَ الْكَعْكَةِ. | J'ai acheté le quart du gâteau.
دَيْنٌ | dette | n | B1 | dayn | دُيُونٌ | عَلَى الرَّجُلِ دَيْنٌ. | L'homme a une dette.
رِبْحٌ | gain, bénéfice | n | B1 | ribḥ | أَرْبَاحٌ | رَبِحَ التَّاجِرُ رِبْحًا حَلَالًا. | Le commerçant a fait un gain licite.
خَسَارَةٌ | perte | n | B2 | khasāra | خَسَائِرُ | تَحَمَّلَ التَّاجِرُ خَسَارَةً كَبِيرَةً. | Le commerçant a subi une grosse perte.
بَاعَ | vendre | v | A1 | bāʿa | يَبِيعُ · بَيْعٌ | يَبِيعُ الرَّجُلُ الْخُضْرَوَاتِ. | L'homme vend les légumes.
اِشْتَرَى | acheter | v | A1 | ishtarā | يَشْتَرِي · شِرَاءٌ | اِشْتَرَتْ أُمِّي خُبْزًا. | Ma mère a acheté du pain.
دَفَعَ | payer, verser | v | A1 | dafaʿa | يَدْفَعُ · دَفْعٌ | دَفَعَ أَبِي ثَمَنَ الْبَيْتِ. | Mon père a payé le prix de la maison.
كَلَّفَ | coûter | v | B1 | kallafa | يُكَلِّفُ · تَكْلِيفٌ | يُكَلِّفُنِي الْكِتَابُ كَثِيرًا. | Le livre me coûte cher.
تَسَوَّقَ | faire des courses | v | A2 | tasawwaqa | يَتَسَوَّقُ · تَسَوُّقٌ | تَسَوَّقْنَا يَوْمَ السَّبْتِ. | Nous avons fait des courses samedi.
سَاوَمَ | marchander | v | B1 | sāwama | يُسَاوِمُ · مُسَاوَمَةٌ | سَاوَمْتُ الْبَائِعَ عَلَى السِّعْرِ. | J'ai marchandé le prix avec le vendeur.
وَفَّرَ | économiser | v | B1 | waffara | يُوَفِّرُ · تَوْفِيرٌ | أُوَفِّرُ جُزْءًا مِنَ الْمَالِ كُلَّ شَهْرٍ. | J'économise une partie de l'argent chaque mois.
اِقْتَرَضَ | emprunter | v | B2 | iqtaraḍa | يَقْتَرِضُ · اِقْتِرَاضٌ | اِقْتَرَضَ الرَّجُلُ مَالًا مِنْ صَدِيقِهِ. | L'homme a emprunté de l'argent à son ami.
كَمْ | combien | det | A1 | kam | - | كَمْ ثَمَنُ هٰذَا الْكِتَابِ؟ | Combien coûte ce livre ?
كَثِيرٌ | beaucoup, nombreux | adj | A1 | kathīr | كَثِيرَةٌ · كَثِيرُونَ | فِي السُّوقِ نَاسٌ كَثِيرُونَ. | Il y a beaucoup de gens au marché.
قَلِيلٌ | peu, petit | adj | A1 | qalīl | قَلِيلَةٌ · قَلِيلُونَ | مَعِي مَالٌ قَلِيلٌ. | J'ai peu d'argent sur moi.
`,
);
