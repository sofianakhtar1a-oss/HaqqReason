/* Le Polyglotte, vocabulaire arabe : « Achats, argent et consommation » (357 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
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
ar:achats:suq | سُوقٌ | marché ; souk | n | A1 | sūq | أَسْوَاقٌ | نَذْهَبُ إِلَى السُّوقِ يَوْمَ الْجُمُعَةِ. | Nous allons au marché le vendredi.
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
ar:frequence:istihlak | اِسْتِهْلَاكٌ | consommation | n | A2 | istihlāk | - | يَرْتَفِعُ اسْتِهْلَاكُ الْكَهْرَبَاءِ فِي الصَّيْفِ. | La consommation d'électricité augmente en été.
ar:achats:bitaqa | بِطَاقَةٌ | carte | n | A2 | biṭāqa | بِطَاقَاتٌ | أَدْفَعُ بِالْبِطَاقَةِ فِي الْمَتْجَرِ. | Je paie par carte au magasin.
ar:frequence:mushtari | مُشْتَرٍ | acheteur | n | A2 | mushtarī | مُشْتَرُونَ | وَجَدَ الْبَائِعُ مُشْتَرِيًا لِسَيَّارَتِهِ. | Le vendeur a trouvé un acheteur pour sa voiture.
ar:achats:wazn | وَزْنٌ | poids | n | A2 | wazn | أَوْزَانٌ | وَزْنُ الْكِيسِ ثَقِيلٌ. | Le sac pèse lourd.
ar:frequence:majjani | مَجَّانِيٌّ | gratuit | adj | A2 | majjānī | مَجَّانِيَّةٌ · مَجَّانِيُّونَ | التَّعْلِيمُ فِي هٰذِهِ الْمَدْرَسَةِ مَجَّانِيٌّ. | L'enseignement dans cette école est gratuit.
ar:achats:dirham | دِرْهَمٌ | dirham | n | A2 | dirham | دَرَاهِمُ | الْكِتَابُ بِخَمْسَةِ دَرَاهِمَ. | Le livre coûte cinq dirhams.
ar:achats:dinar | دِينَارٌ | dinar | n | A2 | dīnār | دَنَانِيرُ | أَعْطَيْتُ الْبَائِعَ دِينَارًا. | J'ai donné un dinar au vendeur.
ar:frequence:mablagh | مَبْلَغٌ | somme | n | A2 | mablagh | مَبَالِغُ | دَفَعَ الزَّبُونُ الْمَبْلَغَ كَامِلًا. | Le client a payé la somme en entier.
ar:frequence:mahall | مَحَلٌّ | lieu, boutique | n | A2 | maḥall | مَحَلَّاتٌ | يَبِيعُ أَبِي الْخُضَارَ فِي مَحَلٍّ صَغِيرٍ. | Mon père vend des légumes dans une petite boutique.
ar:frequence:daf | دَفْعٌ | paiement, poussée ; propulsion | n | A2 | dafʿ | - | يَجِبُ دَفْعُ الْإِيجَارِ فِي أَوَّلِ الشَّهْرِ. | Il faut payer le loyer au début du mois.
ar:achats:mahfaza | مَحْفَظَةٌ | portefeuille | n | A2 | maḥfaẓa | مَحَافِظُ | الْمَحْفَظَةُ فِي حَقِيبَتِي. | Le portefeuille est dans mon sac.
ar:achats:zabun | زَبُونٌ | client | n | A2 | zabūn | زَبَائِنُ | جَاءَ الزَّبُونُ إِلَى الدُّكَّانِ. | Le client est venu à la boutique.
ar:achats:ulba | عُلْبَةٌ | boîte | n | A2 | ʿulba | عُلَبٌ | اِشْتَرَيْتُ عُلْبَةَ حَلِيبٍ. | J'ai acheté une boîte de lait.
ar:achats:kis | كِيسٌ | sac (en plastique ou en papier) | n | A2 | kīs | أَكْيَاسٌ | أَعْطَانِي الْبَائِعُ كِيسًا. | Le vendeur m'a donné un sac.
ar:achats:dukkan | دُكَّانٌ | boutique | n | A2 | dukkān | دَكَاكِينُ | فَتَحَ الرَّجُلُ دُكَّانَهُ فِي الصَّبَاحِ. | L'homme a ouvert sa boutique le matin.
ar:achats:tasawwaqa | تَسَوَّقَ | faire des courses | v | A2 | tasawwaqa | يَتَسَوَّقُ · تَسَوُّقٌ | تَسَوَّقْنَا يَوْمَ السَّبْتِ. | Nous avons fait des courses samedi.
ar:achats:salla | سَلَّةٌ | panier | n | A2 | salla | سِلَالٌ | وَضَعْتُ الْفَاكِهَةَ فِي السَّلَّةِ. | J'ai mis les fruits dans le panier.
ar:achats:baqqala | بَقَّالَةٌ | épicerie ; épicerie du coin | n | A2 | baqqāla | بَقَّالَاتٌ | اِشْتَرَيْتُ الْخُبْزَ مِنَ الْبَقَّالَةِ الْقَرِيبَةِ. | J'ai acheté le pain à l'épicerie du coin.
ar:achats:lil-bay | لِلْبَيْعِ | à vendre | expr | A2 | lil-bayʿ | - | هٰذَا الْبَيْتُ لِلْبَيْعِ. | Cette maison est à vendre.
ar:achats:sadad-al-fawatir | سَدَادُ الْفَوَاتِيرِ | paiement des factures, règlement des factures | expr | A2 | sadād al-fawātīr | - | أَتَوَلَّى سَدَادَ الْفَوَاتِيرِ فِي نِهَايَةِ كُلِّ شَهْرٍ. | Je me charge de payer les factures à la fin de chaque mois.
ar:achats:mushtarayat | مُشْتَرَيَاتٌ | achats, courses | n | A2 | mushtarayāt | - | حَمَلَتِ الْأُمُّ الْمُشْتَرَيَاتِ إِلَى الْبَيْتِ. | La mère a porté les courses à la maison.
ar:achats:hal-astatiu-musaadataka | هَلْ أَسْتَطِيعُ مُسَاعَدَتَكَ | puis-je vous aider ? | expr | A2 | hal astaṭīʿu musāʿadataka | - | قَالَ الْبَائِعُ: هَلْ أَسْتَطِيعُ مُسَاعَدَتَكَ؟ | Le vendeur a dit : puis-je vous aider ?
ar:achats:safqa-rabiha | صَفْقَةٌ رَابِحَةٌ | bonne affaire | n | A2 | ṣafqa rābiḥa | صَفَقَاتٌ رَابِحَةٌ | اِشْتَرَيْتُ الْحِذَاءَ بِنِصْفِ ثَمَنِهِ، وَكَانَتْ صَفْقَةً رَابِحَةً. | J'ai acheté les chaussures à moitié prix : c'était une bonne affaire.
ar:achats:tabur | طَابُورٌ | file d'attente, queue | n | A2 | ṭābūr | طَوَابِيرُ | وَقَفَ النَّاسُ فِي طَابُورٍ طَوِيلٍ. | Les gens ont fait la queue dans une longue file.
ar:achats:arabat-tasawwuq | عَرَبَةُ تَسَوُّقٍ | caddie, chariot | n | A2 | ʿarabat tasawwuq | عَرَبَاتُ تَسَوُّقٍ | أَدْفَعُ عَرَبَةَ التَّسَوُّقِ بَيْنَ الرُّفُوفِ. | Je pousse le caddie entre les rayons.
ar:achats:alama-tijariyya | عَلَامَةٌ تِجَارِيَّةٌ | marque (commerciale) | n | A2 | ʿalāma tijāriyya | عَلَامَاتٌ تِجَارِيَّةٌ | هٰذِهِ عَلَامَةٌ تِجَارِيَّةٌ مَشْهُورَةٌ. | C'est une marque célèbre.
ar:achats:abra-al-intirnit | عَبْرَ الْإِنْتَرْنِتِ | en ligne, par internet | expr | A2 | ʿabra al-intarnit | - | أَشْتَرِي الْكُتُبَ عَبْرَ الْإِنْتَرْنِتِ. | J'achète les livres en ligne.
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
ar:achats:wajiha | وَاجِهَةٌ | vitrine, devanture ; façade | n | A2 | wājiha | وَاجِهَاتٌ | نَظَرْتُ إِلَى وَاجِهَةِ الْمَتْجَرِ الْجَمِيلَةِ. | J'ai regardé la belle vitrine du magasin.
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
ar:achats:dafaa-bi-t-taqsit | دَفَعَ بِالتَّقْسِيطِ | payer en plusieurs fois, payer à crédit | expr | A2 | dafaʿa bi-t-taqsīṭ | - | أَدْفَعُ ثَمَنَ الثَّلَّاجَةِ بِالتَّقْسِيطِ. | Je paie le réfrigérateur en plusieurs fois.
ar:achats:dafaa-bi-l-bitaqa | دَفَعَ بِالْبِطَاقَةِ | payer par carte | expr | A2 | dafaʿa bi-l-biṭāqa | - | دَفَعَ الزَّبُونُ بِالْبِطَاقَةِ. | Le client a payé par carte.
ar:achats:talaba-abra-l-intirnit | طَلَبَ عَبْرَ الْإِنْتَرْنِتِ | commander en ligne | expr | A2 | ṭalaba ʿabra l-intarnit | - | طَلَبْتُ الْكِتَابَ عَبْرَ الْإِنْتَرْنِتِ. | J'ai commandé le livre en ligne.
ar:achats:ishtara-abra-l-intirnit | اِشْتَرَى عَبْرَ الْإِنْتَرْنِتِ | acheter en ligne | expr | A2 | ishtarā ʿabra l-intarnit | - | اِشْتَرَتْ أُمِّي حِذَاءً عَبْرَ الْإِنْتَرْنِتِ. | Ma mère a acheté des chaussures en ligne.
ar:achats:dafaa-naqdan | دَفَعَ نَقْدًا | payer en espèces | expr | A2 | dafaʿa naqdan | - | دَفَعَ الرَّجُلُ نَقْدًا. | L'homme a payé en espèces.
ar:achats:mihfazat-nuqud | مِحْفَظَةُ نُقُودٍ | porte-monnaie | n | A2 | miḥfaẓat nuqūd | مَحَافِظُ نُقُودٍ | نَسِيتُ مِحْفَظَةَ نُقُودِي فِي السَّيَّارَةِ. | J'ai oublié mon porte-monnaie dans la voiture.
ar:achats:awqat-ad-dawam | أَوْقَاتُ الدَّوَامِ | horaires d'ouverture, heures de travail | n | A2 | awqāt ad-dawām | - | مَا هِيَ أَوْقَاتُ الدَّوَامِ فِي الْمَتْجَرِ؟ | Quels sont les horaires d'ouverture du magasin ?
ar:achats:kis-qumashi | كِيسٌ قُمَاشِيٌّ | sac en tissu, cabas | n | A2 | kīs qumāshī | أَكْيَاسٌ قُمَاشِيَّةٌ | أَحْمِلُ الْخُضَارَ فِي كِيسٍ قُمَاشِيٍّ. | Je porte les légumes dans un sac en tissu.
ar:achats:ramz-tijari | رَمْزٌ تِجَارِيٌّ | logo, emblème commercial | n | A2 | ramz tijārī | رُمُوزٌ تِجَارِيَّةٌ | رَسَمَ الْمُصَمِّمُ رَمْزًا تِجَارِيًّا لِلْمَتْجَرِ. | Le graphiste a dessiné un logo pour le magasin.
ar:achats:talimat-al-istikhdam | تَعْلِيمَاتُ الِاسْتِخْدَامِ | mode d'emploi, instructions d'utilisation | n | A2 | taʿlīmāt al-istikhdām | - | اِقْرَأْ تَعْلِيمَاتِ الِاسْتِخْدَامِ عَلَى الْعُلْبَةِ. | Lis le mode d'emploi sur la boîte.
ar:achats:marud-lil-bay | مَعْرُوضٌ لِلْبَيْعِ | en vente | adj | A2 | maʿrūḍ lil-bayʿ | مَعْرُوضَةٌ لِلْبَيْعِ | هٰذَا الْبَيْتُ مَعْرُوضٌ لِلْبَيْعِ. | Cette maison est en vente.
ar:achats:ulba-hadaya | عُلْبَةُ هَدَايَا | coffret cadeau | n | A2 | ʿulba hadāyā | - | اِشْتَرَيْتُ عُلْبَةَ هَدَايَا لِصَدِيقِي. | J'ai acheté un coffret cadeau pour mon ami.
ar:achats:waffara | وَفَّرَ | économiser | v | B1 | waffara | يُوَفِّرُ · تَوْفِيرٌ | أُوَفِّرُ جُزْءًا مِنَ الْمَالِ كُلَّ شَهْرٍ. | J'économise une partie de l'argent chaque mois.
ar:achats:ard | عَرْضٌ | offre ; largeur | n | B1 | ʿarḍ | عُرُوضٌ | هٰذَا الْعَرْضُ جَيِّدٌ. | Cette offre est bonne.
ar:achats:ribh | رِبْحٌ | gain, bénéfice | n | B1 | ribḥ | أَرْبَاحٌ | رَبِحَ التَّاجِرُ رِبْحًا حَلَالًا. | Le commerçant a réalisé un bénéfice licite.
ar:achats:dayn | دَيْنٌ | dette | n | B1 | dayn | دُيُونٌ | عَلَى الرَّجُلِ دَيْنٌ. | L'homme a une dette.
ar:achats:sunduq | صُنْدُوقٌ | caisse | n | B1 | ṣundūq | صَنَادِيقُ | أَدْفَعُ عِنْدَ الصُّنْدُوقِ. | Je paie à la caisse.
ar:frequence:sarafa | صَرَفَ | dépenser | v | B1 | ṣarafa | يَصْرِفُ · صَرْفٌ | صَرَفَ الرَّجُلُ مَالَهُ عَلَى أُسْرَتِهِ. | L'homme a dépensé son argent pour sa famille.
ar:achats:kallafa | كَلَّفَ | coûter ; charger (quelqu'un d'une tâche) | v | B1 | kallafa | يُكَلِّفُ · تَكْلِيفٌ | يُكَلِّفُنِي الْكِتَابُ كَثِيرًا. | Le livre me coûte cher.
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
ar:achats:tasawwuq-abra-al-intirnit | تَسَوُّقٌ عَبْرَ الْإِنْتَرْنِتِ | achats en ligne | n | B1 | tasawwuq ʿabra al-intarnit | - | التَّسَوُّقُ عَبْرَ الْإِنْتَرْنِتِ مُرِيحٌ. | Les achats en ligne sont pratiques.
ar:achats:qaimat-al-asar | قَائِمَةُ الْأَسْعَارِ | liste des prix | n | B1 | qāʾimat al-asʿār | - | اِطَّلَعْتُ عَلَى قَائِمَةِ الْأَسْعَارِ. | J'ai consulté la liste des prix.
ar:achats:nafida | نَفِدَ | s'épuiser, être épuisé ; être en rupture de stock | v | B1 | nafida | يَنْفَدُ · نَفَادٌ | نَفِدَتِ الْكُتُبُ مِنَ الْمَتْجَرِ. | Les livres sont épuisés dans le magasin.
ar:achats:raqm-at-tatabbu | رَقْمُ التَّتَبُّعِ | numéro de suivi | n | B1 | raqm at-tatabbuʿ | - | أَرْسَلَ الْمَتْجَرُ رَقْمَ التَّتَبُّعِ. | Le magasin a envoyé le numéro de suivi.
ar:achats:qaimat-ar-raghabat | قَائِمَةُ الرَّغَبَاتِ | liste d'envies | n | B1 | qāʾimat ar-raghabāt | - | أَضَفْتُ الْكِتَابَ إِلَى قَائِمَةِ الرَّغَبَاتِ. | J'ai ajouté le livre à ma liste d'envies.
ar:achats:qayyama | قَيَّمَ | évaluer, noter | v | B1 | qayyama | يُقَيِّمُ · تَقْيِيمٌ | قَيَّمَ الزَّبُونُ الْخِدْمَةَ بِخَمْسَةِ نُجُومٍ. | Le client a noté le service cinq étoiles.
ar:achats:salahiyya | صَلَاحِيَّةٌ | validité, péremption (d'un produit) | n | B1 | ṣalāḥiyya | - | اِنْتَهَتْ صَلَاحِيَّةُ الْحَلِيبِ أَمْسِ. | Le lait a dépassé sa date limite hier.
ar:achats:tarikh-intiha-as-salahiyya | تَارِيخُ انْتِهَاءِ الصَّلَاحِيَّةِ | date d'expiration | n | B1 | tārīkh intihāʾ aṣ-ṣalāḥiyya | - | اُنْظُرْ إِلَى تَارِيخِ انْتِهَاءِ الصَّلَاحِيَّةِ قَبْلَ الشِّرَاءِ. | Regarde la date d'expiration avant d'acheter.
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
ar:achats:istirdad | اِسْتِرْدَادٌ | remboursement, récupération | n | B1 | istirdād | - | طَلَبْتُ اسْتِرْدَادَ ثَمَنِ الْقَمِيصِ. | J'ai demandé le remboursement du prix de la chemise.
ar:achats:maqul | مَعْقُولٌ | raisonnable, abordable ; plausible | adj | B1 | maʿqūl | مَعْقُولَةٌ · مَعْقُولُونَ | سِعْرُ الْكِتَابِ مَعْقُولٌ. | Le prix du livre est raisonnable.
ar:achats:ishtirak | اِشْتِرَاكٌ | abonnement | n | B1 | ishtirāk | اِشْتِرَاكَاتٌ | عِنْدِي اشْتِرَاكٌ شَهْرِيٌّ فِي النَّادِي. | J'ai un abonnement mensuel au club.
ar:achats:udwi | عُضْوِيٌّ | biologique, bio ; organique | adj | B1 | ʿuḍwī | عُضْوِيَّةٌ | نَشْتَرِي فَوَاكِهَ عُضْوِيَّةً مِنَ الْمَزْرَعَةِ. | Nous achetons des fruits bio à la ferme.
ar:achats:murtaja | مُرْتَجَعٌ | article retourné, marchandise retournée | n | B1 | murtajaʿ | مُرْتَجَعَاتٌ | تُعِيدُ الشَّرِكَةُ ثَمَنَ كُلِّ مُرْتَجَعٍ. | L'entreprise rembourse le prix de chaque article retourné.
ar:achats:matjar-takhfidat | مَتْجَرُ تَخْفِيضَاتٍ | magasin discount | n | B1 | matjar takhfīḍāt | - | أَشْتَرِي الْمَلَابِسَ مِنْ مَتْجَرِ تَخْفِيضَاتٍ. | J'achète les vêtements dans un magasin discount.
ar:achats:matjar-khayri | مَتْجَرٌ خَيْرِيٌّ | boutique solidaire | n | B1 | matjar khayrī | مَتَاجِرُ خَيْرِيَّةٌ | تَبَرَّعْتُ بِالْكُتُبِ لِمَتْجَرٍ خَيْرِيٍّ. | J'ai donné les livres à une boutique solidaire.
ar:achats:nuqtat-al-istilam | نُقْطَةُ الِاسْتِلَامِ | point relais | n | B1 | nuqṭat al-istilām | نِقَاطُ الِاسْتِلَامِ | سَأَسْتَلِمُ الطَّرْدَ مِنْ نُقْطَةِ الِاسْتِلَامِ. | Je retirerai le colis au point relais.
ar:achats:ramz-shariti | رَمْزٌ شَرِيطِيٌّ | code-barres | n | B1 | ramz sharīṭī | رُمُوزٌ شَرِيطِيَّةٌ | يَمْسَحُ الْعَامِلُ الرَّمْزَ الشَّرِيطِيَّ عِنْدَ الصُّنْدُوقِ. | L'employé scanne le code-barres à la caisse.
ar:achats:al-khidma-adh-dhatiyya | الْخِدْمَةُ الذَّاتِيَّةُ | libre-service | n | B1 | al-khidma adh-dhātiyya | - | تَعْمَلُ الْمَحَطَّةُ بِنِظَامِ الْخِدْمَةِ الذَّاتِيَّةِ. | La station fonctionne en libre-service.
ar:achats:ad-daf-bila-talamus | الدَّفْعُ بِلَا تَلَامُسٍ | paiement sans contact | n | B1 | ad-dafʿ bilā talāmus | - | أُفَضِّلُ الدَّفْعَ بِلَا تَلَامُسٍ. | Je préfère le paiement sans contact.
ar:achats:mudmin-at-tasawwuq | مُدْمِنُ التَّسَوُّقِ | dépendant du shopping, accro au shopping | n | B1 | mudmin at-tasawwuq | - | أُخْتِي مُدْمِنَةُ التَّسَوُّقِ. | Ma sœur est accro au shopping.
ar:achats:irtifa-al-asar | اِرْتِفَاعُ الْأَسْعَارِ | hausse des prix | n | B1 | irtifāʿ al-asʿār | - | يَشْكُو النَّاسُ مِنِ ارْتِفَاعِ الْأَسْعَارِ. | Les gens se plaignent de la hausse des prix.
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
ar:achats:bi-la-talamus | بِلَا تَلَامُسٍ | sans contact | adj | B1 | bi-lā talāmus | - | الدَّفْعُ بِلَا تَلَامُسٍ سَرِيعٌ. | Le paiement sans contact est rapide.
ar:achats:mutawaffir-fi-l-makhzun | مُتَوَفِّرٌ فِي الْمَخْزُونِ | en stock | expr | B1 | mutawaffir fī l-makhzūn | - | هٰذَا الْحِذَاءُ مُتَوَفِّرٌ فِي الْمَخْزُونِ. | Cette paire de chaussures est en stock.
ar:achats:qarana-l-asar | قَارَنَ الْأَسْعَارَ | comparer les prix | expr | B1 | qārana l-asʿār | - | قَارَنْتُ الْأَسْعَارَ قَبْلَ الشِّرَاءِ. | J'ai comparé les prix avant l'achat.
ar:achats:suq-al-khurda | سُوقُ الْخُرْدَةِ | marché aux puces | n | B1 | sūq al-khurda | أَسْوَاقُ الْخُرْدَةِ | وَجَدْتُ سَاعَةً قَدِيمَةً فِي سُوقِ الْخُرْدَةِ. | J'ai trouvé une vieille montre au marché aux puces.
ar:achats:kataluj | كَتَالُوجٌ | catalogue | n | B1 | katālūj | كَتَالُوجَاتٌ | تَصَفَّحْتُ الْكَتَالُوجَ لِأَخْتَارَ سَجَّادَةً. | J'ai feuilleté le catalogue pour choisir un tapis.
ar:achats:basta | بَسْطَةٌ | étal de marché | n | B1 | basṭa | بَسَطَاتٌ | يَبِيعُ الرَّجُلُ الْفَاكِهَةَ عَلَى بَسْطَةٍ. | L'homme vend des fruits sur un étal.
ar:achats:tafarruj-ala-l-wajihat | تَفَرُّجٌ عَلَى الْوَاجِهَاتِ | lèche-vitrines | n | B1 | tafarruj ʿalā l-wājihāt | - | أُحِبُّ التَّفَرُّجَ عَلَى الْوَاجِهَاتِ فِي الْمَسَاءِ. | J'aime faire du lèche-vitrines le soir.
ar:achats:ishtari-qitatan-wa-khudh-ukhra-majjanan | اِشْتَرِ قِطْعَةً وَخُذْ أُخْرَى مَجَّانًا | un acheté, un offert | expr | B1 | ishtari qiṭʿatan wa-khudh ukhrā majjānan | - | عَرْضُ الْيَوْمِ: اِشْتَرِ قِطْعَةً وَخُذْ أُخْرَى مَجَّانًا. | Offre du jour : une pièce achetée, une offerte.
ar:achats:matjar-al-adawat | مَتْجَرُ الْأَدَوَاتِ | quincaillerie, magasin d'outils | n | B1 | matjar al-adawāt | مَتَاجِرُ الْأَدَوَاتِ | اِشْتَرَى أَبِي مِطْرَقَةً مِنْ مَتْجَرِ الْأَدَوَاتِ. | Mon père a acheté un marteau à la quincaillerie.
ar:achats:jawda-bi-sir-munasib | جَوْدَةٌ بِسِعْرٍ مُنَاسِبٍ | bon rapport qualité-prix | n | B1 | jawda bi-siʿr munāsib | - | يُقَدِّمُ هٰذَا الْمَتْجَرُ جَوْدَةً بِسِعْرٍ مُنَاسِبٍ. | Ce magasin offre un bon rapport qualité-prix.
ar:achats:tawsil-fi-l-yawm-at-tali | تَوْصِيلٌ فِي الْيَوْمِ التَّالِي | livraison le lendemain (en 24 heures) | n | B1 | tawṣīl fī l-yawm at-tālī | - | يَعِدُ الْمَوْقِعُ بِتَوْصِيلٍ فِي الْيَوْمِ التَّالِي. | Le site promet une livraison le lendemain.
ar:achats:fakka-l-ghilaf | فَكَّ الْغِلَافَ | déballer | expr | B1 | fakka l-ghilāf | - | فَكَّ الْوَلَدُ الْغِلَافَ عَنِ اللُّعْبَةِ. | Le garçon a déballé le jouet.
ar:achats:dallala-nafsah | دَلَّلَ نَفْسَهُ | se faire plaisir, se gâter | expr | B1 | dallala nafsah | - | دَلَّلْتُ نَفْسِي بِحِذَاءٍ جَدِيدٍ. | Je me suis fait plaisir avec une nouvelle paire de chaussures.
ar:achats:al-juma-as-sawda | الْجُمُعَةُ السَّوْدَاءُ | Black Friday | n | B1 | al-jumʿa as-sawdāʾ | - | تُقَدِّمُ الْمَتَاجِرُ تَخْفِيضَاتٍ فِي الْجُمُعَةِ السَّوْدَاءِ. | Les magasins proposent des réductions pendant le Black Friday.
ar:achats:markaz-ad-dam | مَرْكَزُ الدَّعْمِ | service d'assistance | n | B1 | markaz ad-daʿm | مَرَاكِزُ الدَّعْمِ | اِتَّصَلْتُ بِمَرْكَزِ الدَّعْمِ لِحَلِّ الْمُشْكِلَةِ. | J'ai appelé le service d'assistance pour régler le problème.
ar:achats:taqyim-abra-l-intirnit | تَقْيِيمٌ عَبْرَ الْإِنْتَرْنِتِ | avis en ligne | n | B1 | taqyīm ʿabra l-intarnit | تَقْيِيمَاتٌ عَبْرَ الْإِنْتَرْنِتِ | قَرَأْتُ تَقْيِيمًا عَبْرَ الْإِنْتَرْنِتِ عَنِ الْفُنْدُقِ. | J'ai lu un avis en ligne sur l'hôtel.
ar:achats:tarikh-as-salahiyya | تَارِيخُ الصَّلَاحِيَّةِ | date limite de consommation, date de péremption | n | B1 | tārīkh aṣ-ṣalāḥiyya | تَوَارِيخُ الصَّلَاحِيَّةِ | اِنْتَهَى تَارِيخُ الصَّلَاحِيَّةِ أَمْسِ. | La date limite de consommation est passée hier.
ar:achats:tafarraja-ala-l-mahallat | تَفَرَّجَ عَلَى الْمَحَلَّاتِ | faire du lèche-vitrines | expr | B1 | tafarraja ʿalā l-maḥallāt | - | تَفَرَّجْنَا عَلَى الْمَحَلَّاتِ طَوَالَ الْعَصْرِ. | Nous avons fait du lèche-vitrines tout l'après-midi.
ar:achats:masrif-ilikturuni | مَصْرِفٌ إِلِكْتُرُونِيٌّ | banque en ligne | n | B1 | maṣrif ilikturūnī | - | أَفْتَحُ حِسَابِي فِي مَصْرِفٍ إِلِكْتُرُونِيٍّ. | J'ouvre mon compte dans une banque en ligne.
ar:achats:bitaqat-al-irja | بِطَاقَةُ الْإِرْجَاعِ | étiquette de retour | n | B1 | biṭāqat al-irjāʿ | - | أَلْصَقْتُ بِطَاقَةَ الْإِرْجَاعِ عَلَى الطَّرْدِ. | J'ai collé l'étiquette de retour sur le colis.
ar:achats:bay-al-mustamalat | بَيْعُ الْمُسْتَعْمَلَاتِ | vide-grenier | n | B1 | bayʿ al-mustaʿmalāt | - | يُقِيمُ جَارِي بَيْعَ الْمُسْتَعْمَلَاتِ أَمَامَ بَيْتِهِ. | Mon voisin organise un vide-grenier devant chez lui.
ar:achats:ada-mutawaffiran | عَادَ مُتَوَفِّرًا | de nouveau disponible | expr | B1 | ʿāda mutawaffiran | - | عَادَ الْكِتَابُ مُتَوَفِّرًا فِي الْمَكْتَبَةِ. | Le livre est de nouveau disponible à la librairie.
ar:achats:kushk-al-jaraid | كُشْكُ الْجَرَائِدِ | kiosque à journaux | n | B1 | kushk al-jarāʾid | أَكْشَاكُ الْجَرَائِدِ | اِشْتَرَيْتُ الْجَرِيدَةَ مِنْ كُشْكِ الْجَرَائِدِ. | J'ai acheté le journal au kiosque à journaux.
ar:achats:matjar-adawat-as-siyana | مَتْجَرُ أَدَوَاتِ الصِّيَانَةِ | magasin de bricolage | n | B1 | matjar adawāt aṣ-ṣiyāna | مَتَاجِرُ أَدَوَاتِ الصِّيَانَةِ | اِشْتَرَيْنَا الدِّهَانَ مِنْ مَتْجَرِ أَدَوَاتِ الصِّيَانَةِ. | Nous avons acheté la peinture au magasin de bricolage.
ar:achats:marud-bi-takhfid | مَعْرُوضٌ بِتَخْفِيضٍ | en promotion | adj | B1 | maʿrūḍ bi-takhfīḍ | مَعْرُوضَةٌ بِتَخْفِيضٍ | الْأَحْذِيَةُ مَعْرُوضَةٌ بِتَخْفِيضٍ هٰذَا الْأُسْبُوعَ. | Les chaussures sont en promotion cette semaine.
ar:achats:tarikh-nihayat-al-bay | تَارِيخُ نِهَايَةِ الْبَيْعِ | date limite de vente | n | B1 | tārīkh nihāyat al-bayʿ | - | يُحَدِّدُ الْمَتْجَرُ تَارِيخَ نِهَايَةِ الْبَيْعِ لِكُلِّ سِلْعَةٍ. | Le magasin fixe la date limite de vente de chaque article.
ar:achats:tawilat-ard | طَاوِلَةُ عَرْضٍ | étal, stand | n | B1 | ṭāwilat ʿarḍ | طَاوِلَاتُ عَرْضٍ | وَضَعَ الْبَائِعُ الْفَاكِهَةَ عَلَى طَاوِلَةِ الْعَرْضِ. | Le vendeur a posé les fruits sur l'étal.
ar:achats:ism-al-alama | اِسْمُ الْعَلَامَةِ | nom de marque | n | B1 | ism al-ʿalāma | أَسْمَاءُ الْعَلَامَاتِ | يَعْرِفُ الطِّفْلُ أَسْمَاءَ الْعَلَامَاتِ كُلَّهَا. | L'enfant connaît tous les noms de marque.
ar:achats:mahwus-bi-t-tasawwuq | مَهْوُوسٌ بِالتَّسَوُّقِ | accro du shopping, obsédé de shopping | adj | B1 | mahwūs bi-t-tasawwuq | مَهْوُوسَةٌ بِالتَّسَوُّقِ | أُخْتِي مَهْوُوسَةٌ بِالتَّسَوُّقِ. | Ma sœur est accro du shopping.
ar:achats:badhdhara-al-mal | بَذَّرَ الْمَالَ | gaspiller de l'argent | expr | B1 | badhdhara al-māl | - | بَذَّرَ الشَّابُّ الْمَالَ عَلَى أَشْيَاءَ لَا فَائِدَةَ مِنْهَا. | Le jeune homme a gaspillé son argent en choses inutiles.
ar:achats:tahammala-kulfa | تَحَمَّلَ كُلْفَةَ | se permettre (supporter le coût de) | expr | B1 | taḥammala kulfa | - | لَا أَسْتَطِيعُ أَنْ أَتَحَمَّلَ كُلْفَةَ سَيَّارَةٍ جَدِيدَةٍ. | Je ne peux pas me permettre une voiture neuve.
ar:achats:bitaqat-khasm | بِطَاقَةُ خَصْمٍ | carte de débit | n | B1 | biṭāqat khaṣm | بِطَاقَاتُ خَصْمٍ | دَفَعْتُ ثَمَنَ الْكِتَابِ بِبِطَاقَةِ خَصْمٍ. | J'ai payé le livre avec une carte de débit.
ar:achats:ar-raghabat-wa-l-hajat | الرَّغَبَاتُ وَالْحَاجَاتُ | envies et besoins | expr | B1 | ar-raghabāt wa-l-ḥājāt | - | يَجِبُ أَنْ نُفَرِّقَ بَيْنَ الرَّغَبَاتِ وَالْحَاجَاتِ. | Il faut distinguer entre les envies et les besoins.
ar:achats:al-qalil-maa-al-qalil-kathir | الْقَلِيلُ مَعَ الْقَلِيلِ كَثِيرٌ | chaque petit geste compte (petit à petit, les économies s'accumulent) | expr | B1 | al-qalīl maʿa al-qalīl kathīr | - | اِدَّخِرْ كُلَّ يَوْمٍ شَيْئًا، فَالْقَلِيلُ مَعَ الْقَلِيلِ كَثِيرٌ. | Mets de côté un peu chaque jour : petit à petit, cela fait beaucoup.
ar:achats:bi-shik | بِشِيكٍ | par chèque | expr | B1 | bi-shīk | - | دَفَعْتُ ثَمَنَ السَّيَّارَةِ بِشِيكٍ. | J'ai payé la voiture par chèque.
ar:achats:qita-naqdiyya | قِطْعَةٌ نَقْدِيَّةٌ | pièce de monnaie, petite monnaie | n | B1 | qiṭʿa naqdiyya | قِطَعٌ نَقْدِيَّةٌ | لَيْسَ مَعِي قِطَعٌ نَقْدِيَّةٌ لِدَفْعِ أُجْرَةِ الْحَافِلَةِ. | Je n'ai pas de petite monnaie pour payer le bus.
ar:achats:mahall-bay-al-asmak | مَحَلُّ بَيْعِ الْأَسْمَاكِ | poissonnerie | n | B1 | maḥall bayʿ al-asmāk | - | اِشْتَرَيْتُ سَمَكًا طَازَجًا مِنْ مَحَلِّ بَيْعِ الْأَسْمَاكِ. | J'ai acheté du poisson frais à la poissonnerie.
ar:achats:matjar-saghir | مَتْجَرٌ صَغِيرٌ | supérette, petit magasin de proximité | n | B1 | matjar ṣaghīr | مَتَاجِرُ صَغِيرَةٌ | نَشْتَرِي الْحَلِيبَ مِنَ الْمَتْجَرِ الصَّغِيرِ الْقَرِيبِ. | Nous achetons le lait à la supérette voisine.
ar:achats:haybarmarkit | هَايْبَرْمَارْكِتٌ | hypermarché | n | B1 | hāybarmārkit | - | تَسَوَّقْنَا فِي الْهَايْبَرْمَارْكِتِ الْجَدِيدِ. | Nous avons fait des courses dans le nouvel hypermarché.
ar:achats:mahall-antikat | مَحَلُّ أَنْتِيكَاتٍ | magasin d'antiquités | n | B1 | maḥall antīkāt | - | وَجَدَ جَدِّي سَاعَةً قَدِيمَةً فِي مَحَلِّ أَنْتِيكَاتٍ. | Mon grand-père a trouvé une vieille montre dans un magasin d'antiquités.
ar:achats:mahall-mujawharat | مَحَلُّ مُجَوْهَرَاتٍ | bijouterie | n | B1 | maḥall mujawharāt | - | اِشْتَرَى الزَّوْجُ خَاتَمًا مِنْ مَحَلِّ مُجَوْهَرَاتٍ. | Le mari a acheté une bague dans une bijouterie.
ar:achats:sahat-al-mataim | سَاحَةُ الْمَطَاعِمِ | aire de restauration | n | B1 | sāḥat al-maṭāʿim | - | تَنَاوَلْنَا الْغَدَاءَ فِي سَاحَةِ الْمَطَاعِمِ دَاخِلَ الْمَجْمَعِ التِّجَارِيِّ. | Nous avons déjeuné dans l'aire de restauration du centre commercial.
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
ar:achats:istirdad-naqdi | اِسْتِرْدَادٌ نَقْدِيٌّ | remise en argent, cashback | n | B2 | istirdād naqdī | - | يَمْنَحُنِي الْبَنْكُ اسْتِرْدَادًا نَقْدِيًّا عَلَى مُشْتَرَيَاتِي. | La banque me rend de l'argent sur mes achats.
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
ar:achats:daman-istirdad-al-mal | ضَمَانُ اسْتِرْدَادِ الْمَالِ | garantie de remboursement (satisfait ou remboursé) | n | B2 | ḍamān istirdād al-māl | - | يُقَدِّمُ الْمَتْجَرُ ضَمَانَ اسْتِرْدَادِ الْمَالِ. | Le magasin offre la garantie satisfait ou remboursé.
ar:achats:min-bab-ila-bab | مِنْ بَابٍ إِلَى بَابٍ | de porte à porte | expr | B2 | min bāb ilā bāb | - | يَبِيعُ الرَّجُلُ الْكُتُبَ مِنْ بَابٍ إِلَى بَابٍ. | L'homme vend des livres de porte à porte.
ar:achats:mizaniyyat-al-usra | مِيزَانِيَّةُ الْأُسْرَةِ | budget du ménage | n | B2 | mīzāniyyat al-usra | - | نُرَاجِعُ مِيزَانِيَّةَ الْأُسْرَةِ كُلَّ شَهْرٍ. | Nous révisons le budget du ménage chaque mois.
ar:achats:rasm-al-udwiyya | رَسْمُ الْعُضْوِيَّةِ | cotisation | n | B2 | rasm al-ʿuḍwiyya | رُسُومُ الْعُضْوِيَّةِ | دَفَعْتُ رَسْمَ الْعُضْوِيَّةِ لِلنَّادِي. | J'ai payé la cotisation du club.
ar:achats:adat-ash-shira | عَادَاتُ الشِّرَاءِ | habitudes d'achat | n | B2 | ʿādāt ash-shirāʾ | - | عَادَاتُ الشِّرَاءِ تَتَغَيَّرُ مَعَ الزَّمَنِ. | Les habitudes d'achat changent avec le temps.
ar:achats:mujtama-istihlaki | مُجْتَمَعٌ اسْتِهْلَاكِيٌّ | société de consommation | n | B2 | mujtamaʿ istihlākī | - | نَعِيشُ فِي مُجْتَمَعٍ اسْتِهْلَاكِيٍّ. | Nous vivons dans une société de consommation.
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
ar:achats:fakhir | فَاخِرٌ | luxueux, haut de gamme | adj | B2 | fākhir | فَاخِرَةٌ | اِشْتَرَتْ أُمِّي حَقِيبَةً فَاخِرَةً. | Ma mère a acheté un sac haut de gamme.
ar:achats:jawlat-tasawwuq | جَوْلَةُ تَسَوُّقٍ | tournée des magasins, sortie shopping | n | B2 | jawlat tasawwuq | جَوْلَاتُ تَسَوُّقٍ | قُمْنَا بِجَوْلَةِ تَسَوُّقٍ طَوِيلَةٍ. | Nous avons fait une longue tournée des magasins.
ar:achats:bitaqat-al-matjar | بِطَاقَةُ الْمَتْجَرِ | carte de magasin | n | B2 | biṭāqat al-matjar | - | أَصْدَرَ الْمَتْجَرُ بِطَاقَةً لِزَبَائِنِهِ. | Le magasin a émis une carte pour ses clients.
ar:achats:ishar-al-istilam | إِشْعَارُ الِاسْتِلَامِ | accusé de réception | n | B2 | ishʿār al-istilām | إِشْعَارَاتُ الِاسْتِلَامِ | وَصَلَنِي إِشْعَارُ الِاسْتِلَامِ بِالْبَرِيدِ. | L'accusé de réception m'est parvenu par la poste.
ar:achats:qarana-bayna-al-urud | قَارَنَ بَيْنَ الْعُرُوضِ | comparer les offres | expr | B2 | qārana bayna al-ʿurūḍ | - | قَارَنَ الزَّبُونُ بَيْنَ الْعُرُوضِ قَبْلَ الشِّرَاءِ. | Le client a comparé les offres avant d'acheter.
ar:achats:tamawwana | تَمَوَّنَ | faire des provisions, s'approvisionner | v | B2 | tamawwana | يَتَمَوَّنُ · تَمَوُّنٌ | تَمَوَّنَتِ الْأُسْرَةُ بِالطَّعَامِ قَبْلَ رَمَضَانَ. | La famille a fait des provisions de nourriture avant le Ramadan.
ar:achats:kallafa-tharwa | كَلَّفَ ثَرْوَةً | coûter une fortune | expr | B2 | kallafa tharwa | - | كَلَّفَ الْبَيْتُ صَاحِبَهُ ثَرْوَةً. | La maison a coûté une fortune à son propriétaire.
ar:achats:istilam-mina-al-matjar | اِسْتِلَامٌ مِنَ الْمَتْجَرِ | retrait en magasin | n | B2 | istilām mina al-matjar | - | اِخْتَرْتُ الِاسْتِلَامَ مِنَ الْمَتْجَرِ. | J'ai choisi le retrait en magasin.
ar:achats:kushk-kutub | كُشْكُ كُتُبٍ | kiosque à livres | n | B2 | kushk kutub | أَكْشَاكُ كُتُبٍ | وَجَدْتُ الرِّوَايَةَ فِي كُشْكِ كُتُبٍ قَدِيمٍ. | J'ai trouvé le roman dans un vieux kiosque à livres.
ar:achats:bahiz | بَاهِظٌ | exorbitant, très cher | adj | B2 | bāhiẓ | بَاهِظَةٌ | ثَمَنُ الْغُرْفَةِ بَاهِظٌ فِي هٰذَا الْفُنْدُقِ. | Le prix de la chambre est exorbitant dans cet hôtel.
ar:achats:mujamma-tijari | مُجَمَّعٌ تِجَارِيٌّ | galerie marchande, zone commerciale | n | B2 | mujammaʿ tijārī | مُجَمَّعَاتٌ تِجَارِيَّةٌ | يَضُمُّ الْمُجَمَّعُ التِّجَارِيُّ مَتَاجِرَ كَثِيرَةً. | La galerie marchande compte de nombreux magasins.
ar:achats:talaba-takhfid-as-sir | طَلَبَ تَخْفِيضَ السِّعْرِ | demander une baisse du prix | expr | B2 | ṭalaba takhfīḍ as-siʿr | - | طَلَبَ الزَّبُونُ تَخْفِيضَ السِّعْرِ. | Le client a demandé une baisse du prix.
ar:achats:ighlaq | إِغْلَاقٌ | fermeture | n | B2 | ighlāq | إِغْلَاقَاتٌ | مَوْعِدُ إِغْلَاقِ الْمَتْجَرِ هُوَ الثَّامِنَةُ مَسَاءً. | L'heure de fermeture du magasin est huit heures du soir.
ar:achats:rubiyya | رُوبِيَّةٌ | roupie | n | B2 | rūbiyya | رُوبِيَّاتٌ | تُسْتَعْمَلُ الرُّوبِيَّةُ فِي الْهِنْدِ وَبَاكِسْتَانَ. | La roupie est utilisée en Inde et au Pakistan.
ar:achats:bastat-kutub | بَسْطَةُ كُتُبٍ | étal de livres | n | B2 | basṭat kutub | بَسَطَاتُ كُتُبٍ | وَقَفْتُ أَمَامَ بَسْطَةِ كُتُبٍ قَدِيمَةٍ. | Je me suis arrêté devant un étal de vieux livres.
ar:achats:matjar-al-masna | مَتْجَرُ الْمَصْنَعِ | magasin d'usine | n | B2 | matjar al-maṣnaʿ | مَتَاجِرُ الْمَصْنَعِ | اِشْتَرَيْنَا الْمَلَابِسَ بِسِعْرٍ رَخِيصٍ مِنْ مَتْجَرِ الْمَصْنَعِ. | Nous avons acheté les vêtements à bas prix au magasin d'usine.
ar:achats:aqsat | أَقْسَاطٌ | versements échelonnés, mensualités | n | B2 | aqsāṭ | - | أَدْفَعُ أَقْسَاطَ السَّيَّارَةِ كُلَّ شَهْرٍ. | Je paie les mensualités de la voiture chaque mois.
ar:achats:tajir-as-suq | تَاجِرُ السُّوقِ | marchand forain, commerçant sur les marchés | n | B2 | tājir as-sūq | تُجَّارُ السُّوقِ | قَابَلْتُ تَاجِرَ السُّوقِ فِي الصَّبَاحِ. | J'ai rencontré le marchand du marché le matin.
ar:achats:tasfiya-nihaiyya | تَصْفِيَةٌ نِهَائِيَّةٌ | liquidation avant fermeture | n | B2 | taṣfiya nihāʾiyya | - | أَعْلَنَ الْمَتْجَرُ تَصْفِيَةً نِهَائِيَّةً قَبْلَ الْإِغْلَاقِ. | Le magasin a annoncé une liquidation avant fermeture.
ar:achats:dumyat-ard | دُمْيَةُ عَرْضٍ | mannequin (de vitrine) | n | B2 | dumyat ʿarḍ | دُمَى عَرْضٍ | أَلْبَسُوا دُمْيَةَ الْعَرْضِ فُسْتَانًا جَدِيدًا. | Ils ont habillé le mannequin de vitrine d'une robe neuve.
ar:achats:mawid-at-tawsil | مَوْعِدُ التَّوْصِيلِ | créneau de livraison | n | B2 | mawʿid at-tawṣīl | مَوَاعِيدُ التَّوْصِيلِ | اِخْتَرْتُ مَوْعِدَ التَّوْصِيلِ مِنَ الْقَائِمَةِ. | J'ai choisi le créneau de livraison dans la liste.
ar:achats:khizanat-at-turud | خِزَانَةُ الطُّرُودِ | consigne à colis | n | B2 | khizānat aṭ-ṭurūd | خَزَائِنُ الطُّرُودِ | وَضَعَ عَامِلُ التَّوْصِيلِ الطَّرْدَ فِي خِزَانَةِ الطُّرُودِ. | Le livreur a mis le colis dans la consigne à colis.
ar:achats:fi-atraf-al-madina | فِي أَطْرَافِ الْمَدِينَةِ | à la périphérie de la ville | expr | B2 | fī aṭrāf al-madīna | - | يَقَعُ الْمَصْنَعُ فِي أَطْرَافِ الْمَدِينَةِ. | L'usine se trouve à la périphérie de la ville.
ar:achats:laqa-rawajan | لَاقَى رَوَاجًا | connaître un grand succès, très bien se vendre | expr | B2 | lāqā rawājan | - | لَاقَتِ السِّلْعَةُ الْجَدِيدَةُ رَوَاجًا كَبِيرًا. | Le nouvel article a connu un grand succès.
ar:achats:matjar-al-khumur | مَتْجَرُ الْخُمُورِ | magasin de vins et spiritueux | n | B2 | matjar al-khumūr | مَتَاجِرُ الْخُمُورِ | لَا يَدْخُلُ الْمُسْلِمُ مَتْجَرَ الْخُمُورِ. | Le musulman n'entre pas dans un magasin de vins et spiritueux.
ar:achats:tashkila-wasia | تَشْكِيلَةٌ وَاسِعَةٌ | large éventail, grand choix | n | B2 | tashkīla wāsiʿa | تَشْكِيلَاتٌ وَاسِعَةٌ | يَعْرِضُ الْمَتْجَرُ تَشْكِيلَةً وَاسِعَةً مِنَ الْأَحْذِيَةِ. | Le magasin propose un large choix de chaussures.
ar:achats:khayar-idafi | خِيَارٌ إِضَافِيٌّ | option payante, option supplémentaire | n | B2 | khiyār iḍāfī | خِيَارَاتٌ إِضَافِيَّةٌ | سِعْرُ الْخِيَارِ الْإِضَافِيِّ مُرْتَفِعٌ. | Le prix de l'option supplémentaire est élevé.
ar:achats:yustamal-marratan-wahida | يُسْتَعْمَلُ مَرَّةً وَاحِدَةً | jetable | adj | B2 | yustaʿmal marratan wāḥida | - | هٰذَا الْكُوبُ يُسْتَعْمَلُ مَرَّةً وَاحِدَةً. | Ce gobelet est jetable.
ar:achats:jawlat-shira | جَوْلَةُ شِرَاءٍ | virée shopping | n | B2 | jawlat shirāʾ | جَوْلَاتُ شِرَاءٍ | ذَهَبْنَا فِي جَوْلَةِ شِرَاءٍ إِلَى السُّوقِ. | Nous sommes allés faire une virée shopping au marché.
ar:achats:qard-aqari | قَرْضٌ عَقَارِيٌّ | prêt immobilier | n | B2 | qarḍ ʿaqārī | قُرُوضٌ عَقَارِيَّةٌ | أَخَذَ أَبِي قَرْضًا عَقَارِيًّا لِشِرَاءِ شَقَّةٍ. | Mon père a pris un prêt immobilier pour acheter un appartement.
ar:achats:afrata-fi-al-infaq | أَفْرَطَ فِي الْإِنْفَاقِ | dépenser trop | expr | B2 | afraṭa fī al-infāq | - | أَفْرَطَ فِي الْإِنْفَاقِ فَلَمْ يَبْقَ لَهُ شَيْءٌ. | Il a dépensé trop et il ne lui est rien resté.
ar:achats:la-yuqaddar-bi-thaman | لَا يُقَدَّرُ بِثَمَنٍ | inestimable | expr | B2 | lā yuqaddar bi-thaman | - | صِحَّتُكَ كَنْزٌ لَا يُقَدَّرُ بِثَمَنٍ. | Ta santé est un trésor inestimable.
ar:achats:sunduq-al-ishtirak | صُنْدُوقُ الِاشْتِرَاكِ | box d'abonnement | n | B2 | ṣundūq al-ishtirāk | صَنَادِيقُ الِاشْتِرَاكِ | يَصِلُنِي صُنْدُوقُ الِاشْتِرَاكِ فِي أَوَّلِ كُلِّ شَهْرٍ. | Ma box d'abonnement m'arrive au début de chaque mois.
ar:achats:ishtari-al-an-wa-dfa-lahiqan | اِشْتَرِ الْآنَ وَادْفَعْ لَاحِقًا | achetez maintenant, payez plus tard | expr | B2 | ishtari al-ān wa-dfaʿ lāḥiqan | - | يُعْلِنُ الْمَتْجَرُ: اِشْتَرِ الْآنَ وَادْفَعْ لَاحِقًا. | Le magasin annonce : achetez maintenant, payez plus tard.
ar:achats:siyasat-al-istirdad | سِيَاسَةُ الِاسْتِرْدَادِ | politique de remboursement | n | B2 | siyāsat al-istirdād | - | قَرَأْتُ سِيَاسَةَ الِاسْتِرْدَادِ قَبْلَ الشِّرَاءِ. | J'ai lu la politique de remboursement avant d'acheter.
ar:achats:al-khatt-as-saghir | الْخَطُّ الصَّغِيرُ | petits caractères | n | B2 | al-khaṭṭ aṣ-ṣaghīr | - | اِقْرَأِ الْخَطَّ الصَّغِيرَ فِي الْعَقْدِ. | Lis les petits caractères du contrat.
ar:achats:jam-al-qasaim | جَمْعُ الْقَسَائِمِ | chasse aux coupons | n | B2 | jamʿ al-qasāʾim | - | تُحِبُّ أُمِّي جَمْعَ الْقَسَائِمِ لِتُوَفِّرَ الْمَالَ. | Ma mère aime collecter les bons de réduction pour économiser.
ar:achats:bazar | بَازَارٌ | bazar, marché oriental | n | B2 | bāzār | بَازَارَاتٌ | اِشْتَرَيْتُ بَعْضَ الْهَدَايَا مِنَ الْبَازَارِ الشَّرْقِيِّ. | J'ai acheté quelques cadeaux au bazar oriental.
ar:achats:tibr | تِبْرٌ | pépite d'or, or brut | n | B2 | tibr | - | عَثَرَ الرَّجُلُ عَلَى قِطْعَةٍ مِنَ التِّبْرِ. | L'homme a trouvé un morceau d'or brut.
ar:achats:khaffada-as-sir | خَفَّضَ السِّعْرَ | faire baisser le prix, réduire le prix | expr | B2 | khaffaḍa as-siʿr | - | خَفَّضَ التَّاجِرُ السِّعْرَ بَعْدَ الْمُسَاوَمَةِ. | Le commerçant a fait baisser le prix après le marchandage.
ar:frequence:rawaj | رَوَاجٌ | succès commercial, forte demande ; cours, circulation (des marchandises) | n | C1 | rawāj | - | تَعْرِفُ السِّلْعَةُ رَوَاجًا كَبِيرًا فِي السُّوقِ. | La marchandise connaît un grand succès sur le marché.
ar:frequence:iqtana | اِقْتَنَى | acquérir ; collectionner | v | C1 | iqtanā | يَقْتَنِي · اِقْتِنَاءٌ | اِقْتَنَى الْمُحِبُّ كُتُبًا نَادِرَةً. | Le passionné a acquis des livres rares.
ar:frequence:atiyya | عَطِيَّةٌ | don | n | C1 | ʿaṭiyya | عَطَايَا | قَبِلَ الْفَقِيرُ الْعَطِيَّةَ شَاكِرًا. | Le pauvre a accepté le don avec reconnaissance.
ar:achats:badhdhara | بَذَّرَ | dilapider, gaspiller | v | C1 | badhdhara | يُبَذِّرُ · تَبْذِيرٌ | بَذَّرَ الشَّابُّ مَالَ أَبِيهِ. | Le jeune homme a dilapidé l'argent de son père.
ar:achats:talab-musbaq | طَلَبٌ مُسْبَقٌ | précommande | n | C1 | ṭalab musbaq | - | قُمْتُ بِطَلَبٍ مُسْبَقٍ لِلْكِتَابِ الْجَدِيدِ. | J'ai précommandé le nouveau livre.
ar:achats:takhfid-al-asar | تَخْفِيضُ الْأَسْعَارِ | baisse de prix | n | C1 | takhfīḍ al-asʿār | - | أَعْلَنَ الْمَتْجَرُ تَخْفِيضَ الْأَسْعَارِ. | Le magasin a annoncé une baisse des prix.
ar:achats:shira-bil-jumla | شِرَاءٌ بِالْجُمْلَةِ | achat en gros | n | C1 | shirāʾ bil-jumla | - | الشِّرَاءُ بِالْجُمْلَةِ أَرْخَصُ. | L'achat en gros est moins cher.
ar:achats:tarwiji | تَرْوِيجِيٌّ | promotionnel | adj | C1 | tarwījī | تَرْوِيجِيَّةٌ | أَطْلَقَتِ الشَّرِكَةُ حَمْلَةً تَرْوِيجِيَّةً. | L'entreprise a lancé une campagne promotionnelle.
ar:achats:qirat | قِيرَاطٌ | carat | n | C1 | qīrāṭ | قَرَارِيطُ | الذَّهَبُ الْخَالِصُ أَرْبَعَةٌ وَعِشْرُونَ قِيرَاطًا. | L'or pur fait vingt-quatre carats.
ar:achats:an-naza-al-istihlakiyya | النَّزْعَةُ الِاسْتِهْلَاكِيَّةُ | consumérisme | n | C1 | an-nazʿa al-istihlākiyya | - | تَنْتَقِدُ الْمَقَالَةُ النَّزْعَةَ الِاسْتِهْلَاكِيَّةَ. | L'article critique le consumérisme.
ar:achats:wala-al-umala | وَلَاءُ الْعُمَلَاءِ | fidélité des clients | n | C1 | walāʾ al-ʿumalāʾ | - | تَسْعَى الشَّرِكَةُ إِلَى كَسْبِ وَلَاءِ الْعُمَلَاءِ. | L'entreprise cherche à gagner la fidélité de ses clients.
ar:achats:ramz-al-makana-al-ijtimaiyya | رَمْزُ الْمَكَانَةِ الِاجْتِمَاعِيَّةِ | symbole de statut social | n | C1 | ramz al-makāna al-ijtimāʿiyya | - | السَّيَّارَةُ الْفَاخِرَةُ رَمْزُ الْمَكَانَةِ الِاجْتِمَاعِيَّةِ عِنْدَ بَعْضِهِمْ. | La voiture de luxe est un symbole de statut pour certains.
ar:achats:ash-shira-al-qahri | الشِّرَاءُ الْقَهْرِيُّ | achat compulsif | n | C1 | ash-shirāʾ al-qahrī | - | الشِّرَاءُ الْقَهْرِيُّ عَادَةٌ سَيِّئَةٌ. | L'achat compulsif est une mauvaise habitude.
ar:achats:daman-mumaddad | ضَمَانٌ مُمَدَّدٌ | extension de garantie | n | C1 | ḍamān mumaddad | - | اِشْتَرَيْتُ ضَمَانًا مُمَدَّدًا لِلثَّلَّاجَةِ. | J'ai acheté une extension de garantie pour le réfrigérateur.
ar:achats:madfu-musbaqan | مَدْفُوعٌ مُسْبَقًا | prépayé | adj | C1 | madfūʿ musbaqan | - | هٰذِهِ بِطَاقَةٌ مَدْفُوعَةٌ مُسْبَقًا. | C'est une carte prépayée.
ar:achats:said-as-safaqat | صَائِدُ الصَّفَقَاتِ | chasseur de bonnes affaires | n | C1 | ṣāʾid aṣ-ṣafaqāt | صَائِدُو الصَّفَقَاتِ | أَنَا صَائِدُ الصَّفَقَاتِ فِي الْأَسْوَاقِ. | Je suis un chasseur de bonnes affaires dans les marchés.
ar:achats:shira-indifai | شِرَاءٌ انْدِفَاعِيٌّ | achat impulsif | n | C1 | shirāʾ indifāʿī | - | كَانَ شِرَاؤُهُ لِلسَّاعَةِ شِرَاءً انْدِفَاعِيًّا. | Son achat de la montre était un achat impulsif.
ar:achats:jaddada-l-makhzun | جَدَّدَ الْمَخْزُونَ | réapprovisionner | expr | C1 | jaddada l-makhzūn | - | جَدَّدَ التَّاجِرُ الْمَخْزُونَ قَبْلَ رَمَضَانَ. | Le commerçant a réapprovisionné son stock avant le Ramadan.
ar:achats:alat-tasjil-an-naqd | آلَةُ تَسْجِيلِ النَّقْدِ | caisse enregistreuse | n | C1 | ālat tasjīl an-naqd | آلَاتُ تَسْجِيلِ النَّقْدِ | ضَغَطَ الْبَائِعُ عَلَى زِرِّ آلَةِ تَسْجِيلِ النَّقْدِ. | Le vendeur a appuyé sur le bouton de la caisse enregistreuse.
ar:achats:sunduq-ad-daf-adh-dhati | صُنْدُوقُ الدَّفْعِ الذَّاتِيِّ | caisse automatique | n | C1 | ṣundūq ad-dafʿ adh-dhātī | صَنَادِيقُ الدَّفْعِ الذَّاتِيِّ | دَفَعْتُ ثَمَنَ الْخُبْزِ عِنْدَ صُنْدُوقِ الدَّفْعِ الذَّاتِيِّ. | J'ai payé le pain à la caisse automatique.
ar:achats:muddat-as-salahiyya | مُدَّةُ الصَّلَاحِيَّةِ | durée de validité, durée de conservation | n | C1 | muddat aṣ-ṣalāḥiyya | - | مُدَّةُ الصَّلَاحِيَّةِ سَنَةٌ وَاحِدَةٌ. | La durée de validité est d'un an.
ar:achats:ghayr-mabi | غَيْرُ مَبِيعٍ | invendu | adj | C1 | ghayr mabīʿ | غَيْرُ مَبِيعَةٍ | بَقِيَتِ الْبَضَائِعُ غَيْرَ مَبِيعَةٍ حَتَّى آخِرِ الشَّهْرِ. | Les marchandises sont restées invendues jusqu'à la fin du mois.
ar:achats:sir-at-tasfiya | سِعْرُ التَّصْفِيَةِ | prix sacrifié | n | C1 | siʿr at-taṣfiya | أَسْعَارُ التَّصْفِيَةِ | بِعْتُ السَّيَّارَةَ بِسِعْرِ التَّصْفِيَةِ. | J'ai vendu la voiture à prix sacrifié.
ar:achats:muntajat-mushtaqqa | مُنْتَجَاتٌ مُشْتَقَّةٌ | produits dérivés, merchandising | n | C1 | muntajāt mushtaqqa | - | بَاعَ النَّادِي مُنْتَجَاتٍ مُشْتَقَّةً بِشِعَارِهِ. | Le club a vendu des produits dérivés à son effigie.
ar:achats:matjar-raisi | مَتْجَرٌ رَئِيسِيٌّ | magasin phare, magasin principal | n | C1 | matjar raʾīsī | مَتَاجِرُ رَئِيسِيَّةٌ | اِفْتَتَحَتِ الشَّرِكَةُ مَتْجَرَهَا الرَّئِيسِيَّ فِي الْعَاصِمَةِ. | L'entreprise a ouvert son magasin phare dans la capitale.
ar:achats:mukhaffad-as-sir | مُخَفَّضُ السِّعْرِ | à prix réduit, au rabais | adj | C1 | mukhaffaḍ as-siʿr | مُخَفَّضَةُ السِّعْرِ | اِشْتَرَيْتُ سِلْعَةً مُخَفَّضَةَ السِّعْرِ. | J'ai acheté un article à prix réduit.
ar:achats:farada-faida | فَرَضَ فَائِدَةً | facturer des intérêts | expr | C1 | faraḍa fāʾida | - | يَفْرِضُ الْمَصْرِفُ فَائِدَةً عَلَى الْقَرْضِ. | La banque facture des intérêts sur le prêt.
ar:achats:dain | دَائِنٌ | créancier | n | C1 | dāʾin | دَائِنُونَ | طَلَبَ الدَّائِنُ حَقَّهُ مِنَ الْمَدِينِ. | Le créancier a réclamé son dû au débiteur.
ar:achats:istirdad-juzi | اِسْتِرْدَادٌ جُزْئِيٌّ | remboursement partiel | n | C1 | istirdād juzʾī | - | حَصَلْتُ عَلَى اسْتِرْدَادٍ جُزْئِيٍّ مِنْ ثَمَنِ التَّذْكِرَةِ. | J'ai obtenu un remboursement partiel du prix du billet.
ar:achats:qabil-li-iadat-at-tabia | قَابِلٌ لِإِعَادَةِ التَّعْبِئَةِ | rechargeable, qu'on peut remplir de nouveau | adj | C1 | qābil li-iʿādat at-taʿbiʾa | قَابِلَةٌ لِإِعَادَةِ التَّعْبِئَةِ | أَشْتَرِي زُجَاجَةً قَابِلَةً لِإِعَادَةِ التَّعْبِئَةِ. | J'achète une bouteille rechargeable.
ar:achats:iktanaza | اِكْتَنَزَ | accumuler, thésauriser | v | C1 | iktanaza | يَكْتَنِزُ · اِكْتِنَازٌ | اِكْتَنَزَ الْبَخِيلُ الْأَمْوَالَ وَلَمْ يُنْفِقْهَا. | L'avare a accumulé les richesses sans les dépenser.
ar:achats:istihlak-jamahiri | اِسْتِهْلَاكٌ جَمَاهِيرِيٌّ | consommation de masse | n | C1 | istihlāk jamāhīrī | - | يُشَجِّعُ الْإِعْلَانُ عَلَى الِاسْتِهْلَاكِ الْجَمَاهِيرِيِّ. | La publicité encourage la consommation de masse.
ar:achats:mahalli-al-masdar | مَحَلِّيُّ الْمَصْدَرِ | d'origine locale | adj | C1 | maḥallī al-maṣdar | - | أَشْتَرِي خُضَارًا مَحَلِّيَّ الْمَصْدَرِ. | J'achète des légumes d'origine locale.
ar:achats:sir-at-taklifa | سِعْرُ التَّكْلِفَةِ | prix coûtant | n | C1 | siʿr at-taklifa | - | بَاعَ التَّاجِرُ السِّلْعَةَ بِسِعْرِ التَّكْلِفَةِ. | Le commerçant a vendu la marchandise au prix coûtant.
ar:achats:muqallad | مُقَلَّدٌ | contrefait, imité | adj | C1 | muqallad | مُقَلَّدَةٌ | اِشْتَرَى حَقِيبَةً مُقَلَّدَةً دُونَ أَنْ يَعْلَمَ. | Il a acheté un sac contrefait sans le savoir.
ar:achats:maqha-al-islah | مَقْهَى الْإِصْلَاحِ | café réparation | n | C1 | maqhā al-iṣlāḥ | - | أَصْلَحْنَا الْمِصْبَاحَ فِي مَقْهَى الْإِصْلَاحِ. | Nous avons réparé la lampe au café réparation.
ar:achats:wala-li-l-alama-at-tijariyya | وَلَاءٌ لِلْعَلَامَةِ التِّجَارِيَّةِ | fidélité à la marque | n | C1 | walāʾ li-l-ʿalāma at-tijāriyya | - | يَزِيدُ الْوَلَاءُ لِلْعَلَامَةِ التِّجَارِيَّةِ مَبِيعَاتِ الشَّرِكَةِ. | La fidélité à la marque augmente les ventes de l'entreprise.
ar:achats:majmua-buriyya | مَجْمُوعَةٌ بُؤْرِيَّةٌ | groupe de discussion | n | C1 | majmūʿa buʾriyya | مَجْمُوعَاتٌ بُؤْرِيَّةٌ | سَأَلَتِ الشَّرِكَةُ مَجْمُوعَةً بُؤْرِيَّةً عَنْ رَأْيِهَا. | L'entreprise a interrogé un groupe de discussion sur son avis.
ar:achats:mawda-abira | مَوْضَةٌ عَابِرَةٌ | mode passagère, engouement | n | C1 | mawḍa ʿābira | مَوْضَاتٌ عَابِرَةٌ | هٰذِهِ مَوْضَةٌ عَابِرَةٌ وَسَتَنْتَهِي قَرِيبًا. | C'est une mode passagère qui va bientôt finir.
ar:achats:ramz-al-makana | رَمْزُ الْمَكَانَةِ | symbole de statut social, signe extérieur de richesse | n | C1 | ramz al-makāna | - | تُعَدُّ السَّاعَةُ الْغَالِيَةُ رَمْزَ الْمَكَانَةِ عِنْدَ بَعْضِ النَّاسِ. | La montre chère est un signe de statut pour certaines personnes.
ar:achats:itiman-istihlaki | اِئْتِمَانٌ اسْتِهْلَاكِيٌّ | crédit à la consommation | n | C1 | iʾtimān istihlākī | - | يُسَاعِدُ الِائْتِمَانُ الِاسْتِهْلَاكِيُّ الْأُسَرَ عَلَى شِرَاءِ الْأَثَاثِ. | Le crédit à la consommation aide les familles à acheter des meubles.
ar:achats:daraja-itimaniyya | دَرَجَةٌ ائْتِمَانِيَّةٌ | cote de crédit | n | C1 | daraja iʾtimāniyya | - | تَزِيدُ الدَّرَجَةُ الِائْتِمَانِيَّةُ الْجَيِّدَةُ فُرْصَةَ الْحُصُولِ عَلَى قَرْضٍ. | Une bonne cote de crédit augmente les chances d'obtenir un prêt.
ar:achats:ilaj-bi-t-tasawwuq | عِلَاجٌ بِالتَّسَوُّقِ | thérapie par le shopping | n | C1 | ʿilāj bi-t-tasawwuq | - | يَلْجَأُ بَعْضُ النَّاسِ إِلَى الْعِلَاجِ بِالتَّسَوُّقِ عِنْدَ الْحُزْنِ. | Certains recourent à la thérapie par le shopping quand ils sont tristes.
ar:achats:istihlak-akhlaqi | اِسْتِهْلَاكٌ أَخْلَاقِيٌّ | consommation éthique | n | C1 | istihlāk akhlāqī | - | يَدْعُو النَّاشِطُونَ إِلَى الِاسْتِهْلَاكِ الْأَخْلَاقِيِّ. | Les militants appellent à une consommation éthique.
ar:achats:silsilat-imdad-qasira | سِلْسِلَةُ إِمْدَادٍ قَصِيرَةٌ | circuit court | n | C1 | silsilat imdād qaṣīra | - | يَبِيعُ الْمُزَارِعُ مُنْتَجَاتِهِ فِي سِلْسِلَةِ إِمْدَادٍ قَصِيرَةٍ. | L'agriculteur vend ses produits en circuit court.
ar:achats:bitaqa-karbuniyya | بِطَاقَةٌ كَرْبُونِيَّةٌ | étiquette carbone | n | C1 | biṭāqa karbūniyya | بِطَاقَاتٌ كَرْبُونِيَّةٌ | تُبَيِّنُ الْبِطَاقَةُ الْكَرْبُونِيَّةُ أَثَرَ الْمُنْتَجِ فِي الْبِيئَةِ. | L'étiquette carbone indique l'effet du produit sur l'environnement.
ar:achats:ifrat-fi-at-taghlif | إِفْرَاطٌ فِي التَّغْلِيفِ | suremballage | n | C1 | ifrāṭ fī at-taghlīf | - | يَشْتَكِي الْمُسْتَهْلِكُونَ مِنَ الْإِفْرَاطِ فِي التَّغْلِيفِ. | Les consommateurs se plaignent du suremballage.
ar:achats:sahb-al-muntaj | سَحْبُ الْمُنْتَجِ | rappel de produit | n | C1 | saḥb al-muntaj | - | أَعْلَنَتِ الشَّرِكَةُ سَحْبَ الْمُنْتَجِ مِنَ الْأَسْوَاقِ. | L'entreprise a annoncé le rappel du produit.
ar:achats:tatabbu-abra-ash-shabaka | تَتَبُّعٌ عَبْرَ الشَّبَكَةِ | pistage en ligne | n | C1 | tatabbuʿ ʿabra ash-shabaka | - | يَرْفُضُ كَثِيرُونَ التَّتَبُّعَ عَبْرَ الشَّبَكَةِ. | Beaucoup refusent le pistage en ligne.
ar:achats:shahn-mubashir | شَحْنٌ مُبَاشِرٌ | livraison directe (dropshipping) | n | C1 | shaḥn mubāshir | - | يَعْتَمِدُ الْمَتْجَرُ عَلَى الشَّحْنِ الْمُبَاشِرِ مِنَ الْمُورِّدِ. | La boutique repose sur la livraison directe depuis le fournisseur.
ar:achats:tawsil-al-marhala-al-akhira | تَوْصِيلُ الْمَرْحَلَةِ الْأَخِيرَةِ | livraison du dernier kilomètre | n | C1 | tawṣīl al-marḥala al-akhīra | - | يُكَلِّفُ تَوْصِيلُ الْمَرْحَلَةِ الْأَخِيرَةِ مَالًا كَثِيرًا. | La livraison du dernier kilomètre coûte beaucoup d'argent.
ar:achats:mawda-mustadama | مَوْضَةٌ مُسْتَدَامَةٌ | mode durable | n | C1 | mawḍa mustadāma | - | تُشَجِّعُ الْمَوْضَةُ الْمُسْتَدَامَةُ عَلَى شِرَاءِ مَلَابِسَ أَقَلَّ. | La mode durable encourage à acheter moins de vêtements.
ar:achats:warshat-istighlal | وَرْشَةُ اسْتِغْلَالٍ | atelier de misère | n | C1 | warshat istighlāl | - | يَعْمَلُ الْعُمَّالُ فِي وَرْشَةِ اسْتِغْلَالٍ بِأُجُورٍ زَهِيدَةٍ. | Les ouvriers travaillent dans un atelier de misère pour des salaires dérisoires.
ar:achats:kathir-al-infaq | كَثِيرُ الْإِنْفَاقِ | gros dépensier | adj | C1 | kathīr al-infāq | - | هُوَ كَثِيرُ الْإِنْفَاقِ عَلَى الْمَلَابِسِ. | Il dépense beaucoup en vêtements.
ar:achats:marid-sayyarat | مَعْرِضُ سَيَّارَاتٍ | concession automobile, salle d'exposition de voitures | n | C1 | maʿriḍ sayyārāt | مَعَارِضُ سَيَّارَاتٍ | ذَهَبْنَا إِلَى مَعْرِضِ سَيَّارَاتٍ لِنَشْتَرِيَ سَيَّارَةً. | Nous sommes allés chez un concessionnaire pour acheter une voiture.
ar:achats:mahall-rahn | مَحَلُّ رَهْنٍ | mont-de-piété, prêteur sur gages | n | C1 | maḥall rahn | - | رَهَنَ التَّاجِرُ سَاعَتَهُ فِي مَحَلِّ رَهْنٍ. | Le commerçant a mis sa montre en gage dans un mont-de-piété.
ar:achats:dar-mazad | دَارُ مَزَادٍ | maison de vente aux enchères | n | C1 | dār mazād | دُورُ مَزَادٍ | بِيعَتِ اللَّوْحَةُ فِي دَارِ مَزَادٍ كَبِيرَةٍ. | Le tableau a été vendu dans une grande maison de ventes aux enchères.
ar:achats:dafaa-min-jaybih | دَفَعَ مِنْ جَيْبِهِ | débourser, payer de sa poche | expr | C1 | dafaʿa min jaybih | - | دَفَعَ الْمُدِيرُ مِنْ جَيْبِهِ ثَمَنَ الْحَفْلِ. | Le directeur a payé la fête de sa poche.
ar:achats:baa-bi-al-mazad | بَاعَ بِالْمَزَادِ | vendre aux enchères | expr | C1 | bāʿa bil-mazād | - | بَاعَ التَّاجِرُ اللَّوْحَةَ بِالْمَزَادِ. | Le marchand a vendu le tableau aux enchères.
ar:frequence:ibtaa | اِبْتَاعَ | acheter | v | C2 | ibtāʿa | يَبْتَاعُ · اِبْتِيَاعٌ | اِبْتَاعَ التَّاجِرُ بِضَاعَةً جَدِيدَةً. | Le commerçant a acheté de la marchandise neuve.
ar:achats:iadat-al-bay | إِعَادَةُ الْبَيْعِ | revente | n | C2 | iʿādat al-bayʿ | - | يَرْبَحُ التَّاجِرُ مِنْ إِعَادَةِ الْبَيْعِ. | Le commerçant gagne de l'argent grâce à la revente.
ar:achats:sila-jadhiba | سِلْعَةٌ جَاذِبَةٌ | produit d'appel | n | C2 | silʿa jādhiba | سِلَعٌ جَاذِبَةٌ | تَبِيعُ الْمَتَاجِرُ سِلْعَةً جَاذِبَةً بِسِعْرٍ مُنْخَفِضٍ. | Les magasins vendent un produit d'appel à bas prix.
ar:achats:mujarat-al-jiran | مُجَارَاةُ الْجِيرَانِ | vouloir faire comme les voisins | n | C2 | mujārāt al-jīrān | - | يُنْفِقُ كَثِيرُونَ أَكْثَرَ مِنْ طَاقَتِهِمْ لِمُجَارَاةِ الْجِيرَانِ. | Beaucoup dépensent au-delà de leurs moyens pour faire comme les voisins.
ar:achats:istihlak-tafakhuri | اِسْتِهْلَاكٌ تَفَاخُرِيٌّ | consommation ostentatoire | n | C2 | istihlāk tafākhurī | - | يَنْتَقِدُ الْكَاتِبُ الِاسْتِهْلَاكَ التَّفَاخُرِيَّ. | L'auteur critique la consommation ostentatoire.
ar:achats:mudim | مُعْدِمٌ | impécunieux, désargenté | adj | C2 | muʿdim | مُعْدِمَةٌ · مُعْدِمُونَ | كَانَ الشَّاعِرُ مُعْدِمًا لَا يَمْلِكُ شَيْئًا. | Le poète était désargenté et ne possédait rien.
ar:achats:hilya-rakhisa | حِلْيَةٌ رَخِيصَةٌ | babiole, bijou de pacotille | n | C2 | ḥilya rakhīṣa | حُلًى رَخِيصَةٌ | اِشْتَرَتِ الْبِنْتُ حِلْيَةً رَخِيصَةً مِنَ السُّوقِ. | La fille a acheté une babiole au marché.
`,
);
