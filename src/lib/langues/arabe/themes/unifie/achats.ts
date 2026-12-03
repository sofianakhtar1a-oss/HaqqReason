/* Le Polyglotte, vocabulaire arabe : « Achats, argent et consommation » (228 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_ACHATS = themeArUnifie(
  "achats",
  "Achats, argent et consommation",
  "Le magasin, le marché, les prix, le paiement, la monnaie et la consommation.",
  "ShoppingBag",
  `
ar:achats:mal | مَالٌ | argent, biens | n | A1 | māl | أَمْوَالٌ | لَيْسَ عِنْدِي مَالٌ كَثِيرٌ. | Je n'ai pas beaucoup d'argent.
ar:achats:qalil | قَلِيلٌ | peu, petit ; peu nombreux | adj | A1 | qalīl | قَلِيلَةٌ · قَلِيلُونَ | مَعِي مَالٌ قَلِيلٌ. | J'ai peu d'argent sur moi.
ar:achats:ishtara | اِشْتَرَى | acheter | v | A1 | ishtarā | يَشْتَرِي · شِرَاءٌ | اِشْتَرَتْ أُمِّي خُبْزًا. | Ma mère a acheté du pain.
ar:achats:dafaa | دَفَعَ | payer, verser ; pousser | v | A1 | dafaʿa | يَدْفَعُ · دَفْعٌ | دَفَعَ أَبِي ثَمَنَ الْبَيْتِ. | Mon père a payé le prix de la maison.
ar:achats:suq | سُوقٌ | marché | n | A1 | sūq | أَسْوَاقٌ | نَذْهَبُ إِلَى السُّوقِ يَوْمَ الْجُمُعَةِ. | Nous allons au marché le vendredi.
ar:achats:sir | سِعْرٌ | prix ; cours, tarif | n | A1 | siʿr | أَسْعَارٌ | مَا سِعْرُ هٰذَا الْقَمِيصِ؟ | Quel est le prix de cette chemise ?
ar:achats:thaman | ثَمَنٌ | prix, valeur | n | A1 | thaman | أَثْمَانٌ | دَفَعْتُ ثَمَنَ الْكِتَابِ. | J'ai payé le prix du livre.
ar:achats:baa | بَاعَ | vendre | v | A1 | bāʿa | يَبِيعُ · بَيْعٌ | يَبِيعُ الرَّجُلُ الْخُضْرَوَاتِ. | L'homme vend les légumes.
ar:achats:bai | بَائِعٌ | vendeur | n | A1 | bāʾiʿ | بَائِعُونَ · بَاعَةٌ | الْبَائِعُ طَيِّبٌ. | Le vendeur est gentil.
ar:achats:ghali | غَالٍ | cher ; précieux | adj | A1 | ghālī | غَالِيَةٌ · غَوَالٍ | هٰذَا الْقَمِيصُ غَالٍ جِدًّا. | Cette chemise est très chère.
ar:achats:rakhis | رَخِيصٌ | bon marché | adj | A1 | rakhīṣ | رَخِيصَةٌ · رِخَاصٌ | الْخُضْرَوَاتُ رَخِيصَةٌ فِي السُّوقِ. | Les légumes sont bon marché au marché.
ar:achats:nuqud | نُقُودٌ | argent liquide, pièces | n | A1 | nuqūd | - | أَخْرَجْتُ النُّقُودَ مِنْ مَحْفَظَتِي. | J'ai sorti l'argent de mon portefeuille.
ar:achats:matjar | مَتْجَرٌ | magasin ; boutique | n | A1 | matjar | مَتَاجِرُ | الْمَتْجَرُ قَرِيبٌ مِنْ بَيْتِنَا. | Le magasin est près de chez nous.
ar:achats:subarmarkit | سُوبَرْمَارْكِتٌ | supermarché | n | A1 | sūbarmārkit | - | نَشْتَرِي الْخُبْزَ وَالْحَلِيبَ مِنَ السُّوبَرْمَارْكِتِ. | Nous achetons le pain et le lait au supermarché.
ar:achats:tasawwuq | تَسَوُّقٌ | courses, shopping | n | A1 | tasawwuq | - | أُحِبُّ التَّسَوُّقَ مَعَ أُمِّي. | J'aime faire les courses avec ma mère.
ar:achats:umla-madiniyya | عُمْلَةٌ مَعْدِنِيَّةٌ | pièce de monnaie | n | A1 | ʿumla maʿdiniyya | عُمْلَاتٌ مَعْدِنِيَّةٌ | أَعْطَيْتُ الطِّفْلَ عُمْلَةً مَعْدِنِيَّةً. | J'ai donné une pièce de monnaie à l'enfant.
ar:achats:bi-kam-hadha | بِكَمْ هٰذَا | c'est combien ? | expr | A1 | bi-kam hādhā | - | بِكَمْ هٰذَا الْقَمِيصُ؟ | Combien coûte cette chemise ?
ar:achats:yuru | يُورُو | euro | n | A1 | yūrū | - | كَلَّفَنِي الْخُبْزُ يُورُو وَاحِدًا. | Le pain m'a coûté un euro.
ar:achats:dular | دُولَارٌ | dollar | n | A1 | dūlār | دُولَارَاتٌ | يُسَاوِي هٰذَا الْقَلَمُ دُولَارًا وَاحِدًا. | Ce stylo vaut un dollar.
ar:achats:qaima | قَائِمَةٌ | liste | n | A2 | qāʾima | قَوَائِمُ | كَتَبْتُ قَائِمَةَ الْمُشْتَرَيَاتِ. | J'ai écrit la liste des achats.
ar:achats:tajir | تَاجِرٌ | commerçant ; négociant | n | A2 | tājir | تُجَّارٌ | أَبُو أَحْمَدَ تَاجِرٌ مَعْرُوفٌ. | Abou Ahmad est un commerçant connu.
ar:achats:baqi | بَاقٍ | reste, monnaie rendue | n | A2 | bāqī | - | أَعْطَانِي الْبَائِعُ الْبَاقِيَ. | Le vendeur m'a rendu la monnaie.
ar:achats:tijara | تِجَارَةٌ | commerce | n | A2 | tijāra | - | التِّجَارَةُ حَلَالٌ إِذَا كَانَتْ صَادِقَةً. | Le commerce est licite quand il est honnête.
ar:frequence:istihlak | اِسْتِهْلَاكٌ | consommation | n | A2 | istihlāk | - | يَرْتَفِعُ اِسْتِهْلَاكُ الْكَهْرَبَاءِ فِي الصَّيْفِ. | La consommation d'électricité augmente en été.
ar:achats:bitaqa | بِطَاقَةٌ | carte | n | A2 | biṭāqa | بِطَاقَاتٌ | أَدْفَعُ بِالْبِطَاقَةِ فِي الْمَتْجَرِ. | Je paie par carte au magasin.
ar:frequence:mushtari | مُشْتَرٍ | acheteur | n | A2 | mushtarī | مُشْتَرُونَ | وَجَدَ الْبَائِعُ مُشْتَرِيًا لِسَيَّارَتِهِ. | Le vendeur a trouvé un acheteur pour sa voiture.
ar:achats:wazn | وَزْنٌ | poids | n | A2 | wazn | أَوْزَانٌ | وَزْنُ الْكِيسِ ثَقِيلٌ. | Le sac pèse lourd.
ar:frequence:majjani | مَجَّانِيٌّ | gratuit | adj | A2 | majjānī | مَجَّانِيَّةٌ · مَجَّانِيُّونَ | التَّعْلِيمُ فِي هٰذِهِ الْمَدْرَسَةِ مَجَّانِيٌّ. | L'enseignement dans cette école est gratuit.
ar:achats:dirham | دِرْهَمٌ | dirham | n | A2 | dirham | دَرَاهِمُ | الْكِتَابُ بِخَمْسَةِ دَرَاهِمَ. | Le livre coûte cinq dirhams.
ar:achats:dinar | دِينَارٌ | dinar | n | A2 | dīnār | دَنَانِيرُ | أَعْطَيْتُ الْبَائِعَ دِينَارًا. | J'ai donné un dinar au vendeur.
ar:frequence:mablagh | مَبْلَغٌ | somme | n | A2 | mablagh | مَبَالِغُ | دَفَعَ الزَّبُونُ الْمَبْلَغَ كَامِلًا. | Le client a payé la somme en entier.
ar:frequence:mahall | مَحَلٌّ | lieu, boutique | n | A2 | maḥall | مَحَلَّاتٌ | يَبِيعُ أَبِي الْخُضَرَ فِي مَحَلٍّ صَغِيرٍ. | Mon père vend des légumes dans une petite boutique.
ar:frequence:daf | دَفْعٌ | paiement, poussée | n | A2 | dafʿ | - | يَجِبُ دَفْعُ الْإِيجَارِ فِي أَوَّلِ الشَّهْرِ. | Il faut payer le loyer au début du mois.
ar:achats:mahfaza | مَحْفَظَةٌ | portefeuille | n | A2 | maḥfaẓa | مَحَافِظُ | الْمَحْفَظَةُ فِي حَقِيبَتِي. | Le portefeuille est dans mon sac.
ar:achats:zabun | زَبُونٌ | client | n | A2 | zabūn | زَبَائِنُ | جَاءَ الزَّبُونُ إِلَى الدُّكَّانِ. | Le client est venu à la boutique.
ar:achats:ulba | عُلْبَةٌ | boîte | n | A2 | ʿulba | عُلَبٌ | اِشْتَرَيْتُ عُلْبَةَ حَلِيبٍ. | J'ai acheté une boîte de lait.
ar:achats:kis | كِيسٌ | sac (en plastique ou en papier) | n | A2 | kīs | أَكْيَاسٌ | أَعْطَانِي الْبَائِعُ كِيسًا. | Le vendeur m'a donné un sac.
ar:achats:dukkan | دُكَّانٌ | boutique | n | A2 | dukkān | دَكَاكِينُ | فَتَحَ الرَّجُلُ دُكَّانَهُ فِي الصَّبَاحِ. | L'homme a ouvert sa boutique le matin.
ar:achats:tasawwaqa | تَسَوَّقَ | faire des courses | v | A2 | tasawwaqa | يَتَسَوَّقُ · تَسَوُّقٌ | تَسَوَّقْنَا يَوْمَ السَّبْتِ. | Nous avons fait des courses samedi.
ar:achats:salla | سَلَّةٌ | panier | n | A2 | salla | سِلَالٌ | وَضَعْتُ الْفَاكِهَةَ فِي السَّلَّةِ. | J'ai mis les fruits dans le panier.
ar:achats:baqqala | بَقَّالَةٌ | épicerie | n | A2 | baqqāla | بَقَّالَاتٌ | اِشْتَرَيْتُ الْخُبْزَ مِنَ الْبَقَّالَةِ الْقَرِيبَةِ. | J'ai acheté le pain à l'épicerie du coin.
ar:achats:lil-bay | لِلْبَيْعِ | à vendre | expr | A2 | lil-bayʿ | - | هٰذَا الْبَيْتُ لِلْبَيْعِ. | Cette maison est à vendre.
ar:achats:sadad-al-fawatir | سَدَادُ الْفَوَاتِيرِ | payer les factures | expr | A2 | sadād al-fawātīr | - | أَتَوَلَّى سَدَادَ الْفَوَاتِيرِ فِي نِهَايَةِ كُلِّ شَهْرٍ. | Je me charge de payer les factures à la fin de chaque mois.
ar:achats:mushtarayat | مُشْتَرَيَاتٌ | achats, courses | n | A2 | mushtarayāt | - | حَمَلَتِ الْأُمُّ الْمُشْتَرَيَاتِ إِلَى الْبَيْتِ. | La mère a porté les courses à la maison.
ar:achats:hal-astatiu-musaadataka | هَلْ أَسْتَطِيعُ مُسَاعَدَتَكَ | puis-je vous aider ? | expr | A2 | hal astaṭīʿu musāʿadataka | - | قَالَ الْبَائِعُ: هَلْ أَسْتَطِيعُ مُسَاعَدَتَكَ؟ | Le vendeur a dit : puis-je vous aider ?
ar:achats:safqa-rabiha | صَفْقَةٌ رَابِحَةٌ | bonne affaire | n | A2 | ṣafqa rābiḥa | صَفَقَاتٌ رَابِحَةٌ | اِشْتَرَيْتُ الْحِذَاءَ بِنِصْفِ ثَمَنِهِ، وَكَانَتْ صَفْقَةً رَابِحَةً. | J'ai acheté les chaussures à moitié prix : c'était une bonne affaire.
ar:achats:tabur | طَابُورٌ | file d'attente, queue | n | A2 | ṭābūr | طَوَابِيرُ | وَقَفَ النَّاسُ فِي طَابُورٍ طَوِيلٍ. | Les gens ont fait la queue dans une longue file.
ar:achats:arabat-tasawwuq | عَرَبَةُ تَسَوُّقٍ | caddie, chariot | n | A2 | ʿarabat tasawwuq | عَرَبَاتُ تَسَوُّقٍ | أَدْفَعُ عَرَبَةَ التَّسَوُّقِ بَيْنَ الرُّفُوفِ. | Je pousse le caddie entre les rayons.
ar:achats:alama-tijariyya | عَلَامَةٌ تِجَارِيَّةٌ | marque (commerciale) | n | A2 | ʿalāma tijāriyya | عَلَامَاتٌ تِجَارِيَّةٌ | هٰذِهِ عَلَامَةٌ تِجَارِيَّةٌ مَشْهُورَةٌ. | C'est une marque célèbre.
ar:achats:abra-al-intirnit | عَبْرَ الْإِنْتَرْنِتِ | en ligne, par internet | expr | A2 | ʿabra al-intirnit | - | أَشْتَرِي الْكُتُبَ عَبْرَ الْإِنْتَرْنِتِ. | J'achète les livres en ligne.
ar:achats:mustamal | مُسْتَعْمَلٌ | d'occasion, usagé | adj | A2 | mustaʿmal | مُسْتَعْمَلَةٌ · مُسْتَعْمَلُونَ | اِشْتَرَيْتُ دَرَّاجَةً مُسْتَعْمَلَةً. | J'ai acheté un vélo d'occasion.
ar:achats:taqsit | تَقْسِيطٌ | paiement échelonné | n | A2 | taqsīṭ | - | اِشْتَرَى أَبِي السَّيَّارَةَ بِالتَّقْسِيطِ. | Mon père a acheté la voiture en plusieurs fois.
ar:achats:ad-daf-bil-bitaqa | الدَّفْعُ بِالْبِطَاقَةِ | paiement par carte | expr | A2 | ad-dafʿ bil-biṭāqa | - | يُمْكِنُكَ الدَّفْعُ بِالْبِطَاقَةِ هُنَا. | Vous pouvez payer par carte ici.
ar:achats:ad-daf-naqdan | الدَّفْعُ نَقْدًا | paiement en espèces | expr | A2 | ad-dafʿ naqdan | - | أُفَضِّلُ الدَّفْعَ نَقْدًا. | Je préfère payer en espèces.
ar:achats:qaimat-al-mushtarayat | قَائِمَةُ الْمُشْتَرَيَاتِ | liste de courses | n | A2 | qāʾimat al-mushtarayāt | - | كَتَبَتْ أُمِّي قَائِمَةَ الْمُشْتَرَيَاتِ. | Ma mère a écrit la liste de courses.
ar:achats:haqiba-qumashiyya | حَقِيبَةٌ قُمَاشِيَّةٌ | sac en tissu, cabas | n | A2 | ḥaqība qumāshiyya | حَقَائِبُ قُمَاشِيَّةٌ | أَحْمِلُ الْخُضْرَوَاتِ فِي حَقِيبَةٍ قُمَاشِيَّةٍ. | Je porte les légumes dans un sac en tissu.
ar:achats:matjar-kabir | مَتْجَرٌ كَبِيرٌ | grand magasin | n | A2 | matjar kabīr | مَتَاجِرُ كَبِيرَةٌ | أَشْتَرِي الْمَلَابِسَ مِنْ مَتْجَرٍ كَبِيرٍ. | J'achète les vêtements dans un grand magasin.
ar:achats:markaz-tijari | مَرْكَزٌ تِجَارِيٌّ | centre commercial | n | A2 | markaz tijārī | مَرَاكِزُ تِجَارِيَّةٌ | يَذْهَبُ النَّاسُ إِلَى الْمَرْكَزِ التِّجَارِيِّ فِي الْعُطْلَةِ. | Les gens vont au centre commercial pendant les vacances.
ar:achats:mawaid-al-amal | مَوَاعِيدُ الْعَمَلِ | heures d'ouverture | n | A2 | mawāʿīd al-ʿamal | - | مَا هِيَ مَوَاعِيدُ الْعَمَلِ فِي الْمَتْجَرِ؟ | Quelles sont les heures d'ouverture du magasin ?
ar:achats:mawid-al-ighlaq | مَوْعِدُ الْإِغْلَاقِ | heure de fermeture | n | A2 | mawʿid al-ighlāq | مَوَاعِيدُ الْإِغْلَاقِ | مَوْعِدُ الْإِغْلَاقِ فِي الْعَاشِرَةِ لَيْلًا. | La fermeture est à dix heures du soir.
ar:achats:ard-khass | عَرْضٌ خَاصٌّ | offre spéciale | n | A2 | ʿarḍ khāṣṣ | عُرُوضٌ خَاصَّةٌ | يَنْتَهِي الْعَرْضُ الْخَاصُّ غَدًا. | L'offre spéciale se termine demain.
ar:achats:wajiha | وَاجِهَةٌ | vitrine, devanture, façade | n | A2 | wājiha | وَاجِهَاتٌ | نَظَرْتُ إِلَى وَاجِهَةِ الْمَتْجَرِ الْجَمِيلَةِ. | J'ai regardé la belle vitrine du magasin.
ar:achats:mahall-hadaya | مَحَلُّ هَدَايَا | boutique de cadeaux | n | A2 | maḥall hadāyā | - | اِشْتَرَيْتُ هَدِيَّةً لِأُخْتِي مِنْ مَحَلِّ هَدَايَا. | J'ai acheté un cadeau pour ma sœur dans une boutique de cadeaux.
ar:achats:matjar-alab | مَتْجَرُ أَلْعَابٍ | magasin de jouets | n | A2 | matjar alʿāb | - | يُحِبُّ الطِّفْلُ الذَّهَابَ إِلَى مَتْجَرِ أَلْعَابٍ. | L'enfant aime aller dans un magasin de jouets.
ar:achats:matjar-ahdhiya | مَتْجَرُ أَحْذِيَةٍ | magasin de chaussures | n | A2 | matjar aḥdhiya | - | يُوجَدُ مَتْجَرُ أَحْذِيَةٍ بِجَانِبِ الْمَدْرَسَةِ. | Il y a un magasin de chaussures à côté de l'école.
ar:achats:mahall-jazzar | مَحَلُّ جَزَّارٍ | boucherie | n | A2 | maḥall jazzār | - | نَشْتَرِي اللَّحْمَ مِنْ مَحَلِّ الْجَزَّارِ. | Nous achetons la viande à la boucherie.
ar:achats:kis-at-tasawwuq | كِيسُ التَّسَوُّقِ | sac de courses | n | A2 | kīs at-tasawwuq | أَكْيَاسُ التَّسَوُّقِ | حَمَلْتُ كِيسَ التَّسَوُّقِ الثَّقِيلَ. | J'ai porté le lourd sac de courses.
ar:achats:tawsil-majjani | تَوْصِيلٌ مَجَّانِيٌّ | livraison gratuite | n | A2 | tawṣīl majjānī | - | يُقَدِّمُ الْمَتْجَرُ تَوْصِيلًا مَجَّانِيًّا. | Le magasin propose la livraison gratuite.
ar:achats:tawsil-ila-al-manzil | تَوْصِيلٌ إِلَى الْمَنْزِلِ | livraison à domicile | n | A2 | tawṣīl ilā al-manzil | - | يُقَدِّمُ الْمَطْعَمُ تَوْصِيلًا إِلَى الْمَنْزِلِ. | Le restaurant propose la livraison à domicile.
ar:achats:isal | إِيصَالٌ | reçu, ticket de caisse | n | A2 | īṣāl | إِيصَالَاتٌ | خُذِ الْإِيصَالَ مِنَ الْبَائِعِ. | Prends le reçu auprès du vendeur.
ar:achats:kis-waraqi | كِيسٌ وَرَقِيٌّ | sac en papier | n | A2 | kīs waraqī | أَكْيَاسٌ وَرَقِيَّةٌ | ضَعِ الْخُبْزَ فِي كِيسٍ وَرَقِيٍّ. | Mets le pain dans un sac en papier.
ar:achats:jihaz-ad-daf | جِهَازُ الدَّفْعِ | terminal de paiement | n | A2 | jihāz ad-dafʿ | أَجْهِزَةُ الدَّفْعِ | ضَعْ بِطَاقَتَكَ فِي جِهَازِ الدَّفْعِ. | Mets ta carte dans le terminal de paiement.
ar:achats:ana-anzuru-faqat | أَنَا أَنْظُرُ فَقَطْ | je regarde seulement | expr | A2 | anā anẓuru faqaṭ | - | قُلْتُ لِلْبَائِعِ: أَنَا أَنْظُرُ فَقَطْ. | J'ai dit au vendeur : je regarde seulement.
ar:achats:ihtafiz-bil-baqi | اِحْتَفِظْ بِالْبَاقِي | gardez la monnaie | expr | A2 | iḥtafiẓ bil-bāqī | - | قَالَ الزَّبُونُ لِلسَّائِقِ: اِحْتَفِظْ بِالْبَاقِي. | Le client a dit au chauffeur : gardez la monnaie.
ar:achats:mukhaffad | مُخَفَّضٌ | réduit, soldé | adj | A2 | mukhaffaḍ | مُخَفَّضَةٌ · مُخَفَّضُونَ | الْأَحْذِيَةُ مُخَفَّضَةٌ هٰذَا الْأُسْبُوعَ. | Les chaussures sont soldées cette semaine.
ar:achats:bitaqat-al-itiman | بِطَاقَةُ الِائْتِمَانِ | carte de crédit | n | A2 | biṭāqat al-iʾtimān | - | دَفَعْتُ بِبِطَاقَةِ الِائْتِمَانِ فِي الْمَتْجَرِ. | J'ai payé avec ma carte de crédit dans le magasin.
ar:achats:santim | سَنْتِيمٌ | centime | n | A2 | santīm | سَنْتِيمَاتٌ | يُكَلِّفُ الْقَلَمُ خَمْسِينَ سَنْتِيمًا. | Le stylo coûte cinquante centimes.
ar:achats:araba | عَرَبَةٌ | chariot, charrette | n | A2 | ʿaraba | عَرَبَاتٌ | يَدْفَعُ الْبَائِعُ عَرَبَةً مَلِيئَةً بِالْفَاكِهَةِ. | Le vendeur pousse une charrette pleine de fruits.
ar:achats:bi-nisf-as-sir | بِنِصْفِ السِّعْرِ | à moitié prix | expr | A2 | bi-niṣf as-siʿr | - | اِشْتَرَيْتُ الْحِذَاءَ بِنِصْفِ السِّعْرِ. | J'ai acheté les chaussures à moitié prix.
ar:achats:hassala | حَصَّالَةٌ | tirelire | n | A2 | ḥaṣṣāla | حَصَّالَاتٌ | وَضَعَ الطِّفْلُ نُقُودًا فِي الْحَصَّالَةِ. | L'enfant a mis de l'argent dans la tirelire.
ar:achats:waffara | وَفَّرَ | économiser | v | B1 | waffara | يُوَفِّرُ · تَوْفِيرٌ | أُوَفِّرُ جُزْءًا مِنَ الْمَالِ كُلَّ شَهْرٍ. | J'économise une partie de l'argent chaque mois.
ar:achats:ard | عَرْضٌ | offre | n | B1 | ʿarḍ | عُرُوضٌ | هٰذَا الْعَرْضُ جَيِّدٌ. | Cette offre est bonne.
ar:achats:ribh | رِبْحٌ | gain, bénéfice | n | B1 | ribḥ | أَرْبَاحٌ | رَبِحَ التَّاجِرُ رِبْحًا حَلَالًا. | Le commerçant a réalisé un bénéfice licite.
ar:achats:dayn | دَيْنٌ | dette | n | B1 | dayn | دُيُونٌ | عَلَى الرَّجُلِ دَيْنٌ. | L'homme a une dette.
ar:achats:sunduq | صُنْدُوقٌ | caisse | n | B1 | ṣundūq | صَنَادِيقُ | أَدْفَعُ عِنْدَ الصُّنْدُوقِ. | Je paie à la caisse.
ar:frequence:sarafa | صَرَفَ | dépenser | v | B1 | ṣarafa | يَصْرِفُ · صَرْفٌ | صَرَفَ الرَّجُلُ مَالَهُ عَلَى أُسْرَتِهِ. | L'homme a dépensé son argent pour sa famille.
ar:achats:kallafa | كَلَّفَ | coûter | v | B1 | kallafa | يُكَلِّفُ · تَكْلِيفٌ | يُكَلِّفُنِي الْكِتَابُ كَثِيرًا. | Le livre me coûte cher.
ar:achats:umla | عُمْلَةٌ | monnaie, devise | n | B1 | ʿumla | عُمْلَاتٌ | مَا اسْمُ الْعُمْلَةِ فِي هٰذَا الْبَلَدِ؟ | Comment s'appelle la monnaie dans ce pays ?
ar:frequence:anfaqa | أَنْفَقَ | dépenser | v | B1 | anfaqa | يُنْفِقُ · إِنْفَاقٌ | أَنْفَقَ الرَّجُلُ مَالَهُ فِي سَبِيلِ اللّٰهِ. | L'homme a dépensé son argent pour la cause de Dieu.
ar:achats:takhfid | تَخْفِيضٌ | réduction, rabais | n | B1 | takhfīḍ | تَخْفِيضَاتٌ | فِي الْمَتْجَرِ تَخْفِيضٌ كَبِيرٌ. | Il y a une grosse réduction au magasin.
ar:frequence:bay | بَيْعٌ | vente | n | B1 | bayʿ | بُيُوعٌ | أَتَمَّ الرَّجُلَانِ الْبَيْعَ بِالتَّرَاضِي. | Les deux hommes ont conclu la vente d'un commun accord.
ar:frequence:shira | شِرَاءٌ | achat | n | B1 | shirāʾ | - | الشِّرَاءُ مِنَ السُّوقِ أَرْخَصُ. | L'achat au marché est moins cher.
ar:frequence:infaq | إِنْفَاقٌ | dépense | n | B1 | infāq | - | يَجِبُ تَقْلِيلُ الْإِنْفَاقِ فِي هٰذَا الشَّهْرِ. | Il faut réduire les dépenses ce mois-ci.
ar:frequence:jawda | جَوْدَةٌ | qualité | n | B1 | jawda | - | يَهْتَمُّ الْمَصْنَعُ بِجَوْدَةِ الْمُنْتَجَاتِ. | L'usine se soucie de la qualité des produits.
ar:achats:fatura | فَاتُورَةٌ | facture, note | n | B1 | fātūra | فَوَاتِيرُ | اِحْتَفَظْتُ بِالْفَاتُورَةِ. | J'ai gardé la facture.
ar:achats:sawama | سَاوَمَ | marchander | v | B1 | sāwama | يُسَاوِمُ · مُسَاوَمَةٌ | سَاوَمْتُ الْبَائِعَ عَلَى السِّعْرِ. | J'ai marchandé le prix avec le vendeur.
ar:achats:lil-ijar | لِلْإِيجَارِ | à louer | expr | B1 | lil-ījār | - | شَقَّةٌ لِلْإِيجَارِ فِي وَسَطِ الْمَدِينَةِ. | Appartement à louer au centre-ville.
ar:achats:shahn-ar-rasid | شَحْنُ الرَّصِيدِ | recharger (un compte, un forfait) | expr | B1 | shaḥn ar-raṣīd | - | نَسِيتُ شَحْنَ الرَّصِيدِ فِي هَاتِفِي. | J'ai oublié de recharger mon forfait de téléphone.
ar:achats:ghurfat-al-qiyas | غُرْفَةُ الْقِيَاسِ | cabine d'essayage | n | B1 | ghurfat al-qiyās | غُرَفُ الْقِيَاسِ | أُجَرِّبُ الْقَمِيصَ فِي غُرْفَةِ الْقِيَاسِ. | J'essaie la chemise dans la cabine d'essayage.
ar:achats:bitaqat-as-sir | بِطَاقَةُ السِّعْرِ | étiquette de prix | n | B1 | biṭāqat as-siʿr | - | لَمْ أَجِدْ بِطَاقَةَ السِّعْرِ عَلَى الْقَمِيصِ. | Je n'ai pas trouvé l'étiquette de prix sur la chemise.
ar:achats:bitaqat-hadiyya | بِطَاقَةُ هَدِيَّةٍ | carte cadeau | n | B1 | biṭāqat hadiyya | - | أَهْدَتْنِي أُخْتِي بِطَاقَةَ هَدِيَّةٍ لِلْمَكْتَبَةِ. | Ma sœur m'a offert une carte cadeau pour la librairie.
ar:achats:qasima | قَسِيمَةٌ | bon d'achat | n | B1 | qasīma | قَسَائِمُ | مَعِي قَسِيمَةٌ لِلشِّرَاءِ مِنَ الْمَتْجَرِ. | J'ai un bon d'achat pour ce magasin.
ar:achats:taghlif | تَغْلِيفٌ | emballage, emballage cadeau | n | B1 | taghlīf | - | تَغْلِيفُ الْهَدِيَّةِ جَمِيلٌ جِدًّا. | L'emballage du cadeau est très joli.
ar:achats:bitaqat-al-wala | بِطَاقَةُ الْوَلَاءِ | carte de fidélité | n | B1 | biṭāqat al-walāʾ | - | أَسْتَعْمِلُ بِطَاقَةَ الْوَلَاءِ فِي هٰذَا الْمَتْجَرِ. | J'utilise la carte de fidélité dans ce magasin.
ar:achats:qasimat-takhfid | قَسِيمَةُ تَخْفِيضٍ | bon de réduction, coupon | n | B1 | qasīmat takhfīḍ | قَسَائِمُ تَخْفِيضٍ | وَجَدْتُ قَسِيمَةَ تَخْفِيضٍ فِي الْجَرِيدَةِ. | J'ai trouvé un bon de réduction dans le journal.
ar:achats:ghayr-mutawaffir | غَيْرُ مُتَوَفِّرٍ | indisponible, en rupture de stock | expr | B1 | ghayr mutawaffir | - | هٰذَا الْحِذَاءُ غَيْرُ مُتَوَفِّرٍ فِي الْمَتْجَرِ. | Cette paire de chaussures n'est pas disponible dans le magasin.
ar:achats:khidmat-al-umala | خِدْمَةُ الْعُمَلَاءِ | service client | n | B1 | khidmat al-ʿumalāʾ | - | اِتَّصَلْتُ بِخِدْمَةِ الْعُمَلَاءِ لِأَشْكُوَ مِنَ الطَّلَبِ. | J'ai appelé le service client pour me plaindre de la commande.
ar:achats:khatt-sakhin | خَطٌّ سَاخِنٌ | ligne d'assistance, hotline | n | B1 | khaṭṭ sākhin | خُطُوطٌ سَاخِنَةٌ | اِتَّصَلْتُ بِالْخَطِّ السَّاخِنِ لِلشَّرِكَةِ. | J'ai appelé la ligne d'assistance de l'entreprise.
ar:achats:tashkila | تَشْكِيلَةٌ | gamme, assortiment | n | B1 | tashkīla | تَشْكِيلَاتٌ | فِي الْمَتْجَرِ تَشْكِيلَةٌ وَاسِعَةٌ مِنَ الْأَحْذِيَةِ. | Le magasin propose une large gamme de chaussures.
ar:achats:waraq-at-taghlif | وَرَقُ التَّغْلِيفِ | papier cadeau | n | B1 | waraq at-taghlīf | - | اِشْتَرَيْتُ وَرَقَ التَّغْلِيفِ لِلْهَدِيَّةِ. | J'ai acheté du papier cadeau pour le cadeau.
ar:achats:tasawwuq-abra-al-intirnit | تَسَوُّقٌ عَبْرَ الْإِنْتَرْنِتِ | achats en ligne | n | B1 | tasawwuq ʿabra al-intirnit | - | التَّسَوُّقُ عَبْرَ الْإِنْتَرْنِتِ مُرِيحٌ. | Les achats en ligne sont pratiques.
ar:achats:qaimat-al-asar | قَائِمَةُ الْأَسْعَارِ | liste des prix | n | B1 | qāʾimat al-asʿār | - | اِطَّلَعْتُ عَلَى قَائِمَةِ الْأَسْعَارِ. | J'ai consulté la liste des prix.
ar:achats:nafida | نَفِدَ | s'épuiser, être épuisé | v | B1 | nafida | يَنْفَدُ · نَفَادٌ | نَفِدَتِ الْكُتُبُ مِنَ الْمَتْجَرِ. | Les livres sont épuisés dans le magasin.
ar:achats:raqm-at-tatabbu | رَقْمُ التَّتَبُّعِ | numéro de suivi | n | B1 | raqm at-tatabbuʿ | - | أَرْسَلَ الْمَتْجَرُ رَقْمَ التَّتَبُّعِ. | Le magasin a envoyé le numéro de suivi.
ar:achats:qaimat-ar-raghabat | قَائِمَةُ الرَّغَبَاتِ | liste d'envies | n | B1 | qāʾimat ar-raghabāt | - | أَضَفْتُ الْكِتَابَ إِلَى قَائِمَةِ الرَّغَبَاتِ. | J'ai ajouté le livre à ma liste d'envies.
ar:achats:qayyama | قَيَّمَ | évaluer, noter | v | B1 | qayyama | يُقَيِّمُ · تَقْيِيمٌ | قَيَّمَ الزَّبُونُ الْخِدْمَةَ بِخَمْسَةِ نُجُومٍ. | Le client a noté le service cinq étoiles.
ar:achats:salahiyya | صَلَاحِيَّةٌ | validité, péremption (d'un produit) | n | B1 | ṣalāḥiyya | - | اِنْتَهَتْ صَلَاحِيَّةُ الْحَلِيبِ أَمْسِ. | Le lait a dépassé sa date limite hier.
ar:achats:tarikh-intiha-as-salahiyya | تَارِيخُ اِنْتِهَاءِ الصَّلَاحِيَّةِ | date d'expiration | n | B1 | tārīkh intihāʾ aṣ-ṣalāḥiyya | - | اُنْظُرْ إِلَى تَارِيخِ اِنْتِهَاءِ الصَّلَاحِيَّةِ قَبْلَ الشِّرَاءِ. | Regarde la date d'expiration avant d'acheter.
ar:achats:rusum-at-tawsil | رُسُومُ التَّوْصِيلِ | frais de livraison | n | B1 | rusūm at-tawṣīl | - | رُسُومُ التَّوْصِيلِ غَالِيَةٌ هٰذِهِ الْمَرَّةَ. | Les frais de livraison sont élevés cette fois.
ar:achats:ramz-al-khasm | رَمْزُ الْخَصْمِ | code promo | n | B1 | ramz al-khaṣm | - | أَدْخَلْتُ رَمْزَ الْخَصْمِ فِي الْمَوْقِعِ. | J'ai saisi le code promo sur le site.
ar:achats:taqyim-al-umala | تَقْيِيمُ الْعُمَلَاءِ | avis client | n | B1 | taqyīm al-ʿumalāʾ | - | أَقْرَأُ تَقْيِيمَ الْعُمَلَاءِ قَبْلَ الشِّرَاءِ. | Je lis les avis clients avant d'acheter.
ar:achats:suq-mughatta | سُوقٌ مُغَطًّى | marché couvert | n | B1 | sūq mughaṭṭā | أَسْوَاقٌ مُغَطَّاةٌ | نَشْتَرِي الْخُضْرَوَاتِ مِنَ السُّوقِ الْمُغَطَّى. | Nous achetons les légumes au marché couvert.
ar:achats:kushk | كُشْكٌ | kiosque | n | B1 | kushk | أَكْشَاكٌ | اِشْتَرَيْتُ جَرِيدَةً مِنَ الْكُشْكِ. | J'ai acheté un journal au kiosque.
ar:achats:mahall-malabis-mustamala | مَحَلُّ مَلَابِسَ مُسْتَعْمَلَةٍ | friperie | n | B1 | maḥall malābis mustaʿmala | - | وَجَدْتُ الْمِعْطَفَ فِي مَحَلِّ مَلَابِسَ مُسْتَعْمَلَةٍ. | J'ai trouvé le manteau dans une friperie.
ar:achats:niqat-al-wala | نِقَاطُ الْوَلَاءِ | points de fidélité | n | B1 | niqāṭ al-walāʾ | - | جَمَعْتُ نِقَاطَ الْوَلَاءِ هٰذِهِ السَّنَةَ. | J'ai accumulé des points de fidélité cette année.
ar:achats:dalil-al-mustakhdim | دَلِيلُ الْمُسْتَخْدِمِ | guide d'utilisation | n | B1 | dalīl al-mustakhdim | - | اِقْرَأْ دَلِيلَ الْمُسْتَخْدِمِ قَبْلَ التَّشْغِيلِ. | Lis le guide d'utilisation avant la mise en marche.
ar:achats:talimat-at-tarkib | تَعْلِيمَاتُ التَّرْكِيبِ | notice de montage | n | B1 | taʿlīmāt at-tarkīb | - | تَعْلِيمَاتُ التَّرْكِيبِ مَوْجُودَةٌ فِي الْعُلْبَةِ. | La notice de montage est dans la boîte.
ar:achats:qitat-ghiyar | قِطْعَةُ غِيَارٍ | pièce de rechange | n | B1 | qiṭʿat ghiyār | قِطَعُ غِيَارٍ | يَحْتَاجُ الْمُحَرِّكُ إِلَى قِطْعَةِ غِيَارٍ جَدِيدَةٍ. | Le moteur a besoin d'une pièce de rechange neuve.
ar:achats:munkhafid-at-taklifa | مُنْخَفِضُ التَّكْلِفَةِ | à bas coût | adj | B1 | munkhafiḍ at-taklifa | - | هٰذِهِ شَرِكَةُ طَيَرَانٍ مُنْخَفِضَةُ التَّكْلِفَةِ. | C'est une compagnie aérienne à bas coût.
ar:achats:kis-qabil-li-iadat-al-istimal | كِيسٌ قَابِلٌ لِإِعَادَةِ الِاسْتِعْمَالِ | sac réutilisable | n | B1 | kīs qābil li-iʿādat al-istiʿmāl | - | أَحْمِلُ كِيسًا قَابِلًا لِإِعَادَةِ الِاسْتِعْمَالِ إِلَى السُّوقِ. | J'emporte un sac réutilisable au marché.
ar:achats:waraqa-naqdiyya | وَرَقَةٌ نَقْدِيَّةٌ | billet de banque | n | B1 | waraqa naqdiyya | أَوْرَاقٌ نَقْدِيَّةٌ | أَعْطَيْتُ الْبَائِعَ وَرَقَةً نَقْدِيَّةً. | J'ai donné un billet au vendeur.
ar:achats:istirdad | اِسْتِرْدَادٌ | remboursement, récupération | n | B1 | istirdād | - | طَلَبْتُ اِسْتِرْدَادَ ثَمَنِ الْقَمِيصِ. | J'ai demandé le remboursement du prix de la chemise.
ar:achats:maqul | مَعْقُولٌ | raisonnable, abordable | adj | B1 | maʿqūl | مَعْقُولَةٌ · مَعْقُولُونَ | سِعْرُ الْكِتَابِ مَعْقُولٌ. | Le prix du livre est raisonnable.
ar:achats:ishtirak | اِشْتِرَاكٌ | abonnement | n | B1 | ishtirāk | اِشْتِرَاكَاتٌ | عِنْدِي اِشْتِرَاكٌ شَهْرِيٌّ فِي النَّادِي. | J'ai un abonnement mensuel au club.
ar:achats:udwi | عُضْوِيٌّ | biologique | adj | B1 | ʿuḍwī | عُضْوِيَّةٌ · عُضْوِيُّونَ | نَشْتَرِي فَوَاكِهَ عُضْوِيَّةً مِنَ الْمَزْرَعَةِ. | Nous achetons des fruits bio à la ferme.
ar:achats:murtaja | مُرْتَجَعٌ | article retourné, marchandise retournée | n | B1 | murtajaʿ | مُرْتَجَعَاتٌ | تُعِيدُ الشَّرِكَةُ ثَمَنَ كُلِّ مُرْتَجَعٍ. | L'entreprise rembourse le prix de chaque article retourné.
ar:achats:matjar-takhfidat | مَتْجَرُ تَخْفِيضَاتٍ | magasin discount | n | B1 | matjar takhfīḍāt | - | أَشْتَرِي الْمَلَابِسَ مِنْ مَتْجَرِ تَخْفِيضَاتٍ. | J'achète les vêtements dans un magasin discount.
ar:achats:matjar-khayri | مَتْجَرٌ خَيْرِيٌّ | boutique solidaire | n | B1 | matjar khayrī | مَتَاجِرُ خَيْرِيَّةٌ | تَبَرَّعْتُ بِالْكُتُبِ لِمَتْجَرٍ خَيْرِيٍّ. | J'ai donné les livres à une boutique solidaire.
ar:achats:nuqtat-al-istilam | نُقْطَةُ الِاسْتِلَامِ | point relais | n | B1 | nuqṭat al-istilām | نِقَاطُ الِاسْتِلَامِ | سَأَسْتَلِمُ الطَّرْدَ مِنْ نُقْطَةِ الِاسْتِلَامِ. | Je retirerai le colis au point relais.
ar:achats:ramz-shariti | رَمْزٌ شَرِيطِيٌّ | code-barres | n | B1 | ramz sharīṭī | رُمُوزٌ شَرِيطِيَّةٌ | يَمْسَحُ الْعَامِلُ الرَّمْزَ الشَّرِيطِيَّ عِنْدَ الصُّنْدُوقِ. | L'employé scanne le code-barres à la caisse.
ar:achats:al-khidma-adh-dhatiyya | الْخِدْمَةُ الذَّاتِيَّةُ | libre-service | n | B1 | al-khidma adh-dhātiyya | - | تَعْمَلُ الْمَحَطَّةُ بِنِظَامِ الْخِدْمَةِ الذَّاتِيَّةِ. | La station fonctionne en libre-service.
ar:achats:ad-daf-bila-talamus | الدَّفْعُ بِلَا تَلَامُسٍ | paiement sans contact | n | B1 | ad-dafʿ bilā talāmus | - | أُفَضِّلُ الدَّفْعَ بِلَا تَلَامُسٍ. | Je préfère le paiement sans contact.
ar:achats:mudmin-at-tasawwuq | مُدْمِنُ التَّسَوُّقِ | dépendant du shopping, accro au shopping | n | B1 | mudmin at-tasawwuq | - | أُخْتِي مُدْمِنَةُ التَّسَوُّقِ. | Ma sœur est accro au shopping.
ar:achats:irtifa-al-asar | اِرْتِفَاعُ الْأَسْعَارِ | hausse des prix | n | B1 | irtifāʿ al-asʿār | - | يَشْكُو النَّاسُ مِنِ اِرْتِفَاعِ الْأَسْعَارِ. | Les gens se plaignent de la hausse des prix.
ar:achats:muntahi-as-salahiyya | مُنْتَهِي الصَّلَاحِيَّةِ | périmé | adj | B1 | muntahī aṣ-ṣalāḥiyya | - | لَا تَأْكُلْ هٰذَا الْجُبْنَ لِأَنَّهُ مُنْتَهِي الصَّلَاحِيَّةِ. | Ne mange pas ce fromage car il est périmé.
ar:achats:irja-majjani | إِرْجَاعٌ مَجَّانِيٌّ | retours gratuits | n | B1 | irjāʿ majjānī | - | يُقَدِّمُ الْمَوْقِعُ إِرْجَاعًا مَجَّانِيًّا. | Le site propose des retours gratuits.
ar:achats:ubwa | عُبْوَةٌ | récipient, contenant (bouteille, boîte) | n | B1 | ʿubwa | عُبُوَاتٌ | اِشْتَرَيْتُ عُبْوَةَ عَصِيرٍ كَبِيرَةً. | J'ai acheté une grande bouteille de jus.
ar:achats:sarraf | صَرَّافٌ | changeur de monnaie | n | B1 | ṣarrāf | صَرَّافُونَ | أَبْدَلْتُ النُّقُودَ عِنْدَ الصَّرَّافِ. | J'ai changé l'argent chez le changeur.
ar:achats:qism-al-ajban | قِسْمُ الْأَجْبَانِ | rayon fromage | n | B1 | qism al-ajbān | - | تَجِدُ هٰذَا الْجُبْنَ فِي قِسْمِ الْأَجْبَانِ. | Tu trouveras ce fromage au rayon fromage.
ar:achats:qism-al-asmak | قِسْمُ الْأَسْمَاكِ | rayon poissonnerie | n | B1 | qism al-asmāk | - | يَبِيعُ قِسْمُ الْأَسْمَاكِ سَمَكًا طَازَجًا. | Le rayon poissonnerie vend du poisson frais.
ar:achats:matjar-al-ashya-al-mustamala | مَتْجَرُ الْأَشْيَاءِ الْمُسْتَعْمَلَةِ | boutique d'occasion | n | B1 | matjar al-ashyāʾ al-mustaʿmala | - | وَجَدْتُ طَاوِلَةً جَيِّدَةً فِي مَتْجَرِ الْأَشْيَاءِ الْمُسْتَعْمَلَةِ. | J'ai trouvé une bonne table dans une boutique d'occasion.
ar:achats:jihaz-bay-ali | جِهَازُ بَيْعٍ آلِيٌّ | distributeur automatique | n | B1 | jihāz bayʿ ālī | أَجْهِزَةُ بَيْعٍ آلِيَّةٌ | اِشْتَرَيْتُ زُجَاجَةَ مَاءٍ مِنْ جِهَازِ الْبَيْعِ الْآلِيِّ. | J'ai acheté une bouteille d'eau au distributeur automatique.
ar:achats:rusum-al-ilgha | رُسُومُ الْإِلْغَاءِ | frais d'annulation | n | B1 | rusūm al-ilghāʾ | - | دَفَعْنَا رُسُومَ الْإِلْغَاءِ لِأَنَّنَا أَلْغَيْنَا الْحَجْزَ مُتَأَخِّرِينَ. | Nous avons payé les frais d'annulation parce que nous avons annulé la réservation trop tard.
ar:achats:matjar-tadhkarat | مَتْجَرُ تَذْكَارَاتٍ | boutique de souvenirs | n | B1 | matjar tadhkārāt | مَتَاجِرُ تَذْكَارَاتٍ | اِشْتَرَيْتُ هَدِيَّةً صَغِيرَةً مِنْ مَتْجَرِ تَذْكَارَاتٍ. | J'ai acheté un petit cadeau dans une boutique de souvenirs.
ar:achats:junayh | جُنَيْهٌ | livre (monnaie de l'Égypte et du Soudan) | n | B1 | junayh | جُنَيْهَاتٌ | يَدْفَعُ الزَّبُونُ عَشَرَةَ جُنَيْهَاتٍ. | Le client paie dix livres.
ar:achats:lira | لِيرَةٌ | livre, lire (monnaie de la Syrie, du Liban et de la Turquie) | n | B1 | līra | لِيرَاتٌ | اِشْتَرَيْتُ الْخُبْزَ بِلِيرَتَيْنِ. | J'ai acheté le pain pour deux livres.
ar:achats:riyal | رِيَالٌ | riyal (monnaie de plusieurs pays arabes) | n | B1 | riyāl | رِيَالَاتٌ | يَدْفَعُ السَّائِحُ رِيَالًا وَاحِدًا لِلْمُرْشِدِ. | Le touriste paie un riyal au guide.
ar:achats:khasara | خَسَارَةٌ | perte ; défaite | n | B2 | khasāra | خَسَائِرُ | تَحَمَّلَ التَّاجِرُ خَسَارَةً كَبِيرَةً. | Le commerçant a subi une grosse perte.
ar:achats:iqtarada | اِقْتَرَضَ | emprunter | v | B2 | iqtaraḍa | يَقْتَرِضُ · اِقْتِرَاضٌ | اِقْتَرَضَ الرَّجُلُ مَالًا مِنْ صَدِيقِهِ. | L'homme a emprunté de l'argent à son ami.
ar:frequence:istahlaka | اِسْتَهْلَكَ | consommer | v | B2 | istahlaka | يَسْتَهْلِكُ · اِسْتِهْلَاكٌ | تَسْتَهْلِكُ السَّيَّارَةُ الْكَثِيرَ مِنَ الْوَقُودِ. | La voiture consomme beaucoup de carburant.
ar:frequence:ghala | غَلَا | être cher, augmenter | v | B2 | ghalā | يَغْلُو · غَلَاءٌ | غَلَتِ الْأَسْعَارُ هٰذَا الْعَامَ. | Les prix ont augmenté cette année.
ar:frequence:thamin | ثَمِينٌ | précieux | adj | B2 | thamīn | ثَمِينَةٌ | وَجَدَ الْوَلَدُ خَاتَمًا ثَمِينًا فِي الْحَدِيقَةِ. | Le garçon a trouvé une bague précieuse dans le jardin.
ar:frequence:dufa | دُفْعَةٌ | versement, lot | n | B2 | dufʿa | دُفَعٌ | دَفَعَ الزَّبُونُ الْمَبْلَغَ عَلَى دُفْعَتَيْنِ. | Le client a payé la somme en deux versements.
ar:frequence:ata-don | عَطَاءٌ | don, offrande | n | B2 | ʿaṭāʾ | أَعْطِيَةٌ | عَطَاءُ اللّٰهِ لَا يَنْفَدُ. | Le don de Dieu ne s'épuise pas.
ar:achats:masruf-al-jayb | مَصْرُوفُ الْجَيْبِ | argent de poche | n | B2 | maṣrūf al-jayb | - | يُعْطِينِي أَبِي مَصْرُوفَ الْجَيْبِ كُلَّ أُسْبُوعٍ. | Mon père me donne de l'argent de poche chaque semaine.
ar:achats:siyasat-al-irja | سِيَاسَةُ الْإِرْجَاعِ | politique de retour | n | B2 | siyāsat al-irjāʿ | - | تَسْمَحُ سِيَاسَةُ الْإِرْجَاعِ بِإِعَادَةِ السِّلْعَةِ خِلَالَ أُسْبُوعٍ. | La politique de retour permet de rendre l'article dans la semaine.
ar:achats:ghayr-naqdi | غَيْرُ نَقْدِيٍّ | sans espèces | adj | B2 | ghayr naqdī | - | أَصْبَحَ الدَّفْعُ غَيْرَ نَقْدِيٍّ فِي مُعْظَمِ الْمَتَاجِرِ. | Le paiement est devenu sans espèces dans la plupart des magasins.
ar:achats:kutayyib | كُتَيِّبٌ | brochure, livret | n | B2 | kutayyib | كُتَيِّبَاتٌ | أَخَذْتُ كُتَيِّبًا عَنِ الْمَعْرِضِ. | J'ai pris une brochure sur l'exposition.
ar:achats:rusum-ash-shahn | رُسُومُ الشَّحْنِ | frais de port | n | B2 | rusūm ash-shaḥn | - | رُسُومُ الشَّحْنِ مَدْفُوعَةٌ مُسْبَقًا. | Les frais de port sont payés d'avance.
ar:achats:istirdad-naqdi | اِسْتِرْدَادٌ نَقْدِيٌّ | remise en argent, cashback | n | B2 | istirdād naqdī | - | يَمْنَحُنِي الْبَنْكُ اِسْتِرْدَادًا نَقْدِيًّا عَلَى مُشْتَرَيَاتِي. | La banque me rend de l'argent sur mes achats.
ar:achats:baqqal | بَقَّالٌ | épicier | n | B2 | baqqāl | بَقَّالُونَ | اِشْتَرَيْتُ الْأُرْزَ مِنَ الْبَقَّالِ. | J'ai acheté le riz chez l'épicier.
ar:achats:qist | قِسْطٌ | mensualité, échéance | n | B2 | qisṭ | أَقْسَاطٌ | أَدْفَعُ قِسْطَ السَّيَّارَةِ كُلَّ شَهْرٍ. | Je paie l'échéance de la voiture chaque mois.
ar:achats:mughallaf | مُغَلَّفٌ | emballé, enveloppé | adj | B2 | mughallaf | مُغَلَّفَةٌ · مُغَلَّفُونَ | الْهَدِيَّةُ مُغَلَّفَةٌ بِوَرَقٍ أَحْمَرَ. | Le cadeau est emballé dans du papier rouge.
ar:achats:muqaranat-al-asar | مُقَارَنَةُ الْأَسْعَارِ | comparaison des prix | n | B2 | muqāranat al-asʿār | - | مُقَارَنَةُ الْأَسْعَارِ تُوَفِّرُ الْمَالَ. | Comparer les prix fait économiser de l'argent.
ar:achats:nitaq-al-asar | نِطَاقُ الْأَسْعَارِ | gamme de prix | n | B2 | niṭāq al-asʿār | - | نِطَاقُ الْأَسْعَارِ هُنَا وَاسِعٌ. | La gamme de prix ici est étendue.
ar:achats:zayada | زَايَدَ | enchérir | v | B2 | zāyada | يُزَايِدُ · مُزَايَدَةٌ | زَايَدَ الرَّجُلُ عَلَى اللَّوْحَةِ. | L'homme a enchéri sur le tableau.
ar:achats:mazad | مَزَادٌ | vente aux enchères | n | B2 | mazād | مَزَادَاتٌ | بِيعَتِ اللَّوْحَةُ فِي مَزَادٍ عَلَنِيٍّ. | Le tableau a été vendu aux enchères publiques.
ar:achats:kartun | كَرْتُونٌ | carton | n | B2 | kartūn | - | وَضَعْتُ الْكُتُبَ فِي صُنْدُوقٍ مِنَ الْكَرْتُونِ. | J'ai mis les livres dans une boîte en carton.
ar:achats:salat-al-ard | صَالَةُ الْعَرْضِ | salle d'exposition | n | B2 | ṣālat al-ʿarḍ | صَالَاتُ الْعَرْضِ | شَاهَدْنَا السَّيَّارَاتِ فِي صَالَةِ الْعَرْضِ. | Nous avons vu les voitures dans la salle d'exposition.
ar:achats:mawid-at-taslim | مَوْعِدُ التَّسْلِيمِ | date de livraison | n | B2 | mawʿid at-taslīm | مَوَاعِيدُ التَّسْلِيمِ | حَدَّدْنَا مَوْعِدَ التَّسْلِيمِ يَوْمَ الْخَمِيسِ. | Nous avons fixé la livraison au jeudi.
ar:achats:suq-khayri | سُوقٌ خَيْرِيٌّ | vente de charité | n | B2 | sūq khayrī | أَسْوَاقٌ خَيْرِيَّةٌ | أَقَامَتِ الْمَدْرَسَةُ سُوقًا خَيْرِيًّا. | L'école a organisé une vente de charité.
ar:achats:daman-istirdad-al-mal | ضَمَانُ اِسْتِرْدَادِ الْمَالِ | garantie de remboursement (satisfait ou remboursé) | n | B2 | ḍamān istirdād al-māl | - | يُقَدِّمُ الْمَتْجَرُ ضَمَانَ اِسْتِرْدَادِ الْمَالِ. | Le magasin offre la garantie satisfait ou remboursé.
ar:achats:min-bab-ila-bab | مِنْ بَابٍ إِلَى بَابٍ | de porte à porte | expr | B2 | min bāb ilā bāb | - | يَبِيعُ الرَّجُلُ الْكُتُبَ مِنْ بَابٍ إِلَى بَابٍ. | L'homme vend des livres de porte à porte.
ar:achats:mizaniyyat-al-usra | مِيزَانِيَّةُ الْأُسْرَةِ | budget du ménage | n | B2 | mīzāniyyat al-usra | - | نُرَاجِعُ مِيزَانِيَّةَ الْأُسْرَةِ كُلَّ شَهْرٍ. | Nous révisons le budget du ménage chaque mois.
ar:achats:rasm-al-udwiyya | رَسْمُ الْعُضْوِيَّةِ | cotisation | n | B2 | rasm al-ʿuḍwiyya | رُسُومُ الْعُضْوِيَّةِ | دَفَعْتُ رَسْمَ الْعُضْوِيَّةِ لِلنَّادِي. | J'ai payé la cotisation du club.
ar:achats:adat-ash-shira | عَادَاتُ الشِّرَاءِ | habitudes d'achat | n | B2 | ʿādāt ash-shirāʾ | - | عَادَاتُ الشِّرَاءِ تَتَغَيَّرُ مَعَ الزَّمَنِ. | Les habitudes d'achat changent avec le temps.
ar:achats:mujtama-istihlaki | مُجْتَمَعٌ اِسْتِهْلَاكِيٌّ | société de consommation | n | B2 | mujtamaʿ istihlākī | - | نَعِيشُ فِي مُجْتَمَعٍ اِسْتِهْلَاكِيٍّ. | Nous vivons dans une société de consommation.
ar:achats:muntajat-mahalliyya | مُنْتَجَاتٌ مَحَلِّيَّةٌ | produits locaux | n | B2 | muntajāt maḥalliyya | - | أُفَضِّلُ الْمُنْتَجَاتِ الْمَحَلِّيَّةَ. | Je préfère les produits locaux.
ar:achats:bidaa-maiba | بِضَاعَةٌ مَعِيبَةٌ | marchandise défectueuse | n | B2 | biḍāʿa maʿība | بَضَائِعُ مَعِيبَةٌ | أَعَدْتُ الْبِضَاعَةَ الْمَعِيبَةَ إِلَى الْمَتْجَرِ. | J'ai rapporté la marchandise défectueuse au magasin.
ar:achats:khidmat-ma-bad-al-bay | خِدْمَةُ مَا بَعْدَ الْبَيْعِ | service après-vente | n | B2 | khidmat mā baʿd al-bayʿ | - | يَضْمَنُ الْمَتْجَرُ خِدْمَةَ مَا بَعْدَ الْبَيْعِ. | Le magasin garantit le service après-vente.
ar:achats:rida-al-umala | رِضَا الْعُمَلَاءِ | satisfaction client | n | B2 | riḍā al-ʿumalāʾ | - | رِضَا الْعُمَلَاءِ هَدَفُ الشَّرِكَةِ. | La satisfaction des clients est le but de l'entreprise.
ar:achats:rusum-khafiyya | رُسُومٌ خَفِيَّةٌ | frais cachés | n | B2 | rusūm khafiyya | - | لَا أُحِبُّ الرُّسُومَ الْخَفِيَّةَ فِي الْفَاتُورَةِ. | Je n'aime pas les frais cachés sur la facture.
ar:achats:barnamaj-al-wala | بَرْنَامَجُ الْوَلَاءِ | programme de fidélité | n | B2 | barnāmaj al-walāʾ | بَرَامِجُ الْوَلَاءِ | اِنْضَمَمْتُ إِلَى بَرْنَامَجِ الْوَلَاءِ فِي الْمَتْجَرِ. | J'ai rejoint le programme de fidélité du magasin.
ar:achats:al-mawda-as-saria | الْمَوْضَةُ السَّرِيعَةُ | mode jetable (fast fashion) | n | B2 | al-mawḍa as-sarīʿa | - | الْمَوْضَةُ السَّرِيعَةُ تُلَوِّثُ الْبِيئَةَ. | La mode jetable pollue l'environnement.
ar:achats:sila-asasiyya | سِلَعٌ أَسَاسِيَّةٌ | produits de première nécessité | n | B2 | silaʿ asāsiyya | - | تَشْمَلُ السِّلَعُ الْأَسَاسِيَّةُ الْخُبْزَ وَالْمَاءَ. | Les produits de première nécessité comprennent le pain et l'eau.
ar:achats:ghayr-daruri | غَيْرُ ضَرُورِيٍّ | non essentiel | adj | B2 | ghayr ḍarūrī | - | هٰذَا الشِّرَاءُ غَيْرُ ضَرُورِيٍّ. | Cet achat n'est pas nécessaire.
ar:achats:al-hajat-al-asasiyya | الْحَاجَاتُ الْأَسَاسِيَّةُ | besoins fondamentaux | n | B2 | al-ḥājāt al-asāsiyya | - | يَحْتَاجُ كُلُّ إِنْسَانٍ إِلَى تَلْبِيَةِ الْحَاجَاتِ الْأَسَاسِيَّةِ. | Tout être humain a besoin de satisfaire ses besoins fondamentaux.
ar:achats:fakhir | فَاخِرٌ | luxueux, haut de gamme | adj | B2 | fākhir | فَاخِرَةٌ · فَاخِرُونَ | اِشْتَرَتْ أُمِّي حَقِيبَةً فَاخِرَةً. | Ma mère a acheté un sac haut de gamme.
ar:achats:jawlat-tasawwuq | جَوْلَةُ تَسَوُّقٍ | tournée des magasins, sortie shopping | n | B2 | jawlat tasawwuq | جَوْلَاتُ تَسَوُّقٍ | قُمْنَا بِجَوْلَةِ تَسَوُّقٍ طَوِيلَةٍ. | Nous avons fait une longue tournée des magasins.
ar:achats:bitaqat-al-matjar | بِطَاقَةُ الْمَتْجَرِ | carte de magasin | n | B2 | biṭāqat al-matjar | - | أَصْدَرَ الْمَتْجَرُ بِطَاقَةً لِزَبَائِنِهِ. | Le magasin a émis une carte pour ses clients.
ar:achats:ishar-al-istilam | إِشْعَارُ الِاسْتِلَامِ | accusé de réception | n | B2 | ishʿār al-istilām | إِشْعَارَاتُ الِاسْتِلَامِ | وَصَلَنِي إِشْعَارُ الِاسْتِلَامِ بِالْبَرِيدِ. | L'accusé de réception m'est parvenu par la poste.
ar:achats:qarana-bayna-al-urud | قَارَنَ بَيْنَ الْعُرُوضِ | comparer les offres | expr | B2 | qārana bayna al-ʿurūḍ | - | قَارَنَ الزَّبُونُ بَيْنَ الْعُرُوضِ قَبْلَ الشِّرَاءِ. | Le client a comparé les offres avant d'acheter.
ar:achats:tamawwana | تَمَوَّنَ | faire des provisions, s'approvisionner | v | B2 | tamawwana | يَتَمَوَّنُ · تَمَوُّنٌ | تَمَوَّنَتِ الْأُسْرَةُ بِالطَّعَامِ قَبْلَ رَمَضَانَ. | La famille a fait des provisions de nourriture avant le Ramadan.
ar:achats:kallafa-tharwa | كَلَّفَ ثَرْوَةً | coûter une fortune | expr | B2 | kallafa tharwa | - | كَلَّفَ الْبَيْتُ صَاحِبَهُ ثَرْوَةً. | La maison a coûté une fortune à son propriétaire.
ar:achats:istilam-mina-al-matjar | اِسْتِلَامٌ مِنَ الْمَتْجَرِ | retrait en magasin | n | B2 | istilām mina al-matjar | - | اِخْتَرْتُ الِاسْتِلَامَ مِنَ الْمَتْجَرِ. | J'ai choisi le retrait en magasin.
ar:achats:kushk-kutub | كُشْكُ كُتُبٍ | kiosque à livres | n | B2 | kushk kutub | أَكْشَاكُ كُتُبٍ | وَجَدْتُ الرِّوَايَةَ فِي كُشْكِ كُتُبٍ قَدِيمٍ. | J'ai trouvé le roman dans un vieux kiosque à livres.
ar:achats:bahiz | بَاهِظٌ | exorbitant, très cher | adj | B2 | bāhiẓ | بَاهِظَةٌ · بَاهِظُونَ | ثَمَنُ الْغُرْفَةِ بَاهِظٌ فِي هٰذَا الْفُنْدُقِ. | Le prix de la chambre est exorbitant dans cet hôtel.
ar:achats:mujamma-tijari | مُجَمَّعٌ تِجَارِيٌّ | galerie marchande, zone commerciale | n | B2 | mujammaʿ tijārī | مُجَمَّعَاتٌ تِجَارِيَّةٌ | يَضُمُّ الْمُجَمَّعُ التِّجَارِيُّ مَتَاجِرَ كَثِيرَةً. | La galerie marchande compte de nombreux magasins.
ar:achats:talaba-takhfid-as-sir | طَلَبَ تَخْفِيضَ السِّعْرِ | demander une baisse du prix | expr | B2 | ṭalaba takhfīḍ as-siʿr | - | طَلَبَ الزَّبُونُ تَخْفِيضَ السِّعْرِ. | Le client a demandé une baisse du prix.
ar:achats:ighlaq | إِغْلَاقٌ | fermeture | n | B2 | ighlāq | إِغْلَاقَاتٌ | مَوْعِدُ إِغْلَاقِ الْمَتْجَرِ هُوَ الثَّامِنَةُ مَسَاءً. | L'heure de fermeture du magasin est huit heures du soir.
ar:achats:rubiyya | رُوبِيَّةٌ | roupie | n | B2 | rūbiyya | رُوبِيَّاتٌ | تُسْتَعْمَلُ الرُّوبِيَّةُ فِي الْهِنْدِ وَبَاكِسْتَانَ. | La roupie est utilisée en Inde et au Pakistan.
ar:frequence:rawaj | رَوَاجٌ | succès, circulation | n | C1 | rawāj | - | تَعْرِفُ السِّلْعَةُ رَوَاجًا كَبِيرًا فِي السُّوقِ. | La marchandise connaît un grand succès sur le marché.
ar:frequence:iqtana | اِقْتَنَى | acquérir | v | C1 | iqtanā | يَقْتَنِي · اِقْتِنَاءٌ | اِقْتَنَى الْمُحِبُّ كُتُبًا نَادِرَةً. | Le passionné a acquis des livres rares.
ar:frequence:atiyya | عَطِيَّةٌ | don | n | C1 | ʿaṭiyya | عَطَايَا | قَبِلَ الْفَقِيرُ الْعَطِيَّةَ شَاكِرًا. | Le pauvre a accepté le don avec reconnaissance.
ar:achats:badhdhara | بَذَّرَ | dilapider, gaspiller | v | C1 | badhdhara | يُبَذِّرُ · تَبْذِيرٌ | بَذَّرَ الشَّابُّ مَالَ أَبِيهِ. | Le jeune homme a dilapidé l'argent de son père.
ar:achats:talab-musbaq | طَلَبٌ مُسْبَقٌ | précommande | n | C1 | ṭalab musbaq | - | قُمْتُ بِطَلَبٍ مُسْبَقٍ لِلْكِتَابِ الْجَدِيدِ. | J'ai précommandé le nouveau livre.
ar:achats:takhfid-al-asar | تَخْفِيضُ الْأَسْعَارِ | baisse de prix | n | C1 | takhfīḍ al-asʿār | - | أَعْلَنَ الْمَتْجَرُ تَخْفِيضَ الْأَسْعَارِ. | Le magasin a annoncé une baisse des prix.
ar:achats:shira-bil-jumla | شِرَاءٌ بِالْجُمْلَةِ | achat en gros | n | C1 | shirāʾ bil-jumla | - | الشِّرَاءُ بِالْجُمْلَةِ أَرْخَصُ. | L'achat en gros est moins cher.
ar:achats:tarwiji | تَرْوِيجِيٌّ | promotionnel | adj | C1 | tarwījī | تَرْوِيجِيَّةٌ · تَرْوِيجِيُّونَ | أَطْلَقَتِ الشَّرِكَةُ حَمْلَةً تَرْوِيجِيَّةً. | L'entreprise a lancé une campagne promotionnelle.
ar:achats:qirat | قِيرَاطٌ | carat | n | C1 | qīrāṭ | قَرَارِيطُ | الذَّهَبُ الْخَالِصُ أَرْبَعَةٌ وَعِشْرُونَ قِيرَاطًا. | L'or pur fait vingt-quatre carats.
ar:achats:an-naza-al-istihlakiyya | النَّزْعَةُ الِاسْتِهْلَاكِيَّةُ | consumérisme | n | C1 | an-nazʿa al-istihlākiyya | - | تَنْتَقِدُ الْمَقَالَةُ النَّزْعَةَ الِاسْتِهْلَاكِيَّةَ. | L'article critique le consumérisme.
ar:achats:wala-al-umala | وَلَاءُ الْعُمَلَاءِ | fidélité des clients | n | C1 | walāʾ al-ʿumalāʾ | - | تَسْعَى الشَّرِكَةُ إِلَى كَسْبِ وَلَاءِ الْعُمَلَاءِ. | L'entreprise cherche à gagner la fidélité de ses clients.
ar:achats:ramz-al-makana-al-ijtimaiyya | رَمْزُ الْمَكَانَةِ الِاجْتِمَاعِيَّةِ | symbole de statut social | n | C1 | ramz al-makāna al-ijtimāʿiyya | - | السَّيَّارَةُ الْفَاخِرَةُ رَمْزُ الْمَكَانَةِ الِاجْتِمَاعِيَّةِ عِنْدَ بَعْضِهِمْ. | La voiture de luxe est un symbole de statut pour certains.
ar:achats:ash-shira-al-qahri | الشِّرَاءُ الْقَهْرِيُّ | achats compulsifs | n | C1 | ash-shirāʾ al-qahrī | - | الشِّرَاءُ الْقَهْرِيُّ عَادَةٌ سَيِّئَةٌ. | L'achat compulsif est une mauvaise habitude.
ar:achats:daman-mumaddad | ضَمَانٌ مُمَدَّدٌ | extension de garantie | n | C1 | ḍamān mumaddad | - | اِشْتَرَيْتُ ضَمَانًا مُمَدَّدًا لِلثَّلَّاجَةِ. | J'ai acheté une extension de garantie pour le réfrigérateur.
ar:achats:madfu-musbaqan | مَدْفُوعٌ مُسْبَقًا | prépayé | adj | C1 | madfūʿ musbaqan | - | هٰذِهِ بِطَاقَةٌ مَدْفُوعَةٌ مُسْبَقًا. | C'est une carte prépayée.
ar:frequence:ibtaa | اِبْتَاعَ | acheter | v | C2 | ibtāʿa | يَبْتَاعُ · اِبْتِيَاعٌ | اِبْتَاعَ التَّاجِرُ بِضَاعَةً جَدِيدَةً. | Le commerçant a acheté de la marchandise neuve.
ar:achats:iadat-al-bay | إِعَادَةُ الْبَيْعِ | revente | n | C2 | iʿādat al-bayʿ | - | يَرْبَحُ التَّاجِرُ مِنْ إِعَادَةِ الْبَيْعِ. | Le commerçant gagne de l'argent grâce à la revente.
`,
);
