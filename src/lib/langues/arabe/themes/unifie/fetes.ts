/* Le Polyglotte, vocabulaire arabe : « Fêtes et vie sociale » (70 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_FETES = themeArUnifie(
  "fetes",
  "Fêtes et vie sociale",
  "Les fêtes, le mois de Ramadan, les invités, le voisinage, le mariage, la naissance et les condoléances.",
  "Sun",
  `
ar:fetes:jar | جَارٌ | voisin | n | A1 | jār | جِيرَانٌ | جَارُنَا رَجُلٌ طَيِّبٌ. | Notre voisin est un homme bon.
ar:fetes:id | عِيدٌ | fête | n | A1 | ʿīd | أَعْيَادٌ | الْعِيدُ يَوْمٌ سَعِيدٌ. | La fête est un jour heureux.
ar:fetes:hadiyya | هَدِيَّةٌ | cadeau | n | A1 | hadiyya | هَدَايَا | أَعْطَيْتُ أُخْتِي هَدِيَّةً. | J'ai donné un cadeau à ma sœur.
ar:fetes:thiyab | ثِيَابٌ | vêtements | n | A1 | thiyāb | - | لَبِسَ الطِّفْلُ ثِيَابًا جَدِيدَةً. | L'enfant a mis des vêtements neufs.
ar:fetes:id-al-fitr | عِيدُ الْفِطْرِ | fête de la rupture du jeûne (Aïd el-Fitr) | n | A1 | ʿīd al-fiṭr | - | نَلْبَسُ ثِيَابًا جَدِيدَةً فِي عِيدِ الْفِطْرِ. | Nous mettons des vêtements neufs pour l'Aïd el-Fitr.
ar:fetes:id-al-adha | عِيدُ الْأَضْحَى | fête du sacrifice (Aïd el-Adha) | n | A1 | ʿīd al-aḍḥā | - | تَجْتَمِعُ الْعَائِلَةُ فِي عِيدِ الْأَضْحَى. | La famille se réunit pour l'Aïd el-Adha.
ar:fetes:dawa | دَعْوَةٌ | invitation | n | A2 | daʿwa | دَعَوَاتٌ | وَصَلَتْنِي دَعْوَةٌ إِلَى الْعُرْسِ. | Une invitation à la noce m'est parvenue.
ar:fetes:ziyara | زِيَارَةٌ | visite | n | A2 | ziyāra | زِيَارَاتٌ | زِيَارَةُ الْأَقَارِبِ جَمِيلَةٌ فِي الْعِيدِ. | Rendre visite aux proches est beau pendant la fête.
ar:fetes:farah | فَرَحٌ | joie | n | A2 | faraḥ | أَفْرَاحٌ | الْفَرَحُ فِي وُجُوهِ الْأَطْفَالِ. | La joie est sur le visage des enfants.
ar:fetes:sallama | سَلَّمَ | saluer | v | A2 | sallama | يُسَلِّمُ · تَسْلِيمٌ | سَلَّمَ الْوَلَدُ عَلَى ضُيُوفِ أَبِيهِ. | Le garçon a salué les invités de son père.
ar:frequence:ihtafala | اِحْتَفَلَ | célébrer, fêter | v | A2 | iḥtafala | يَحْتَفِلُ · اِحْتِفَالٌ | اِحْتَفَلَ الْمُسْلِمُونَ بِالْعِيدِ. | Les musulmans ont fêté l'Aïd.
ar:frequence:hafl | حَفْلٌ | cérémonie, fête | n | A2 | ḥafl | حَفَلَاتٌ | حَضَرْنَا حَفْلَ الزَّوَاجِ. | Nous avons assisté à la cérémonie de mariage.
ar:fetes:zawaj | زَوَاجٌ | mariage | n | A2 | zawāj | - | فَرِحَتِ الْعَائِلَةُ بِالزَّوَاجِ. | La famille s'est réjouie du mariage.
ar:fetes:wilada | وِلَادَةٌ | naissance, accouchement | n | A2 | wilāda | وِلَادَاتٌ | كَانَتِ الْوِلَادَةُ فِي الصَّبَاحِ. | La naissance a eu lieu le matin.
ar:frequence:hafla | حَفْلَةٌ | fête, soirée | n | A2 | ḥafla | حَفَلَاتٌ | حَضَرْنَا حَفْلَةَ الزَّوَاجِ مَسَاءً. | Nous avons assisté à la fête de mariage le soir.
ar:fetes:aftara | أَفْطَرَ | rompre le jeûne | v | A2 | afṭara | يُفْطِرُ · إِفْطَارٌ | أَفْطَرَ الصَّائِمُ عَلَى تَمْرٍ. | Le jeûneur a rompu son jeûne avec des dattes.
ar:frequence:ihtifal | اِحْتِفَالٌ | célébration | n | A2 | iḥtifāl | اِحْتِفَالَاتٌ | يَبْدَأُ الِاحْتِفَالُ بِالْعِيدِ بَعْدَ الصَّلَاةِ. | La célébration de l'Aïd commence après la prière.
ar:frequence:istiqbal | اِسْتِقْبَالٌ | accueil, réception | n | A2 | istiqbāl | - | كَانَ اِسْتِقْبَالُ الضُّيُوفِ حَارًّا. | L'accueil des invités était chaleureux.
ar:fetes:iftar | إِفْطَارٌ | rupture du jeûne | n | A2 | ifṭār | - | نَجْتَمِعُ عَلَى الْإِفْطَارِ بَعْدَ الْمَغْرِبِ. | Nous nous réunissons pour la rupture du jeûne après le coucher du soleil.
ar:fetes:saim | صَائِمٌ | jeûneur | n | A2 | ṣāʾim | صَائِمُونَ | الصَّائِمُ يَنْتَظِرُ الْأَذَانَ. | Le jeûneur attend l'appel à la prière.
ar:fetes:halwa | حَلْوَى | douceur, pâtisserie | n | A2 | ḥalwā | حَلَوِيَّاتٌ | تَصْنَعُ أُمِّي حَلْوَى لَذِيذَةً لِلْعِيدِ. | Ma mère prépare une délicieuse pâtisserie pour la fête.
ar:fetes:dhikra-az-zawaj | ذِكْرَى الزَّوَاجِ | anniversaire de mariage | n | A2 | dhikrā az-zawāj | - | اِحْتَفَلَا بِذِكْرَى زَوَاجِهِمَا فِي الْبَيْتِ. | Ils ont fêté l'anniversaire de leur mariage à la maison.
ar:fetes:fustan-az-zifaf | فُسْتَانُ الزِّفَافِ | robe de mariée | n | A2 | fustān az-zifāf | فَسَاتِينُ الزِّفَافِ | اِشْتَرَتِ الْعَرُوسُ فُسْتَانَ الزِّفَافِ. | La mariée a acheté sa robe de mariée.
ar:fetes:kakat-az-zifaf | كَعْكَةُ الزِّفَافِ | gâteau de mariage | n | A2 | kaʿkat az-zifāf | - | قَطَعَ الْعَرُوسَانِ كَعْكَةَ الزِّفَافِ. | Les mariés ont coupé le gâteau de mariage.
ar:fetes:bitaqat-dawa | بِطَاقَةُ دَعْوَةٍ | carton d'invitation, faire-part | n | A2 | biṭāqat daʿwa | بِطَاقَاتُ دَعْوَةٍ | أَرْسَلْنَا بِطَاقَاتِ الدَّعْوَةِ إِلَى الضُّيُوفِ. | Nous avons envoyé les cartons d'invitation aux invités.
ar:fetes:maduww | مَدْعُوٌّ | invité | n | A2 | madʿuww | مَدْعُوُّونَ | وَصَلَ الْمَدْعُوُّونَ إِلَى الْحَفْلِ. | Les invités sont arrivés à la fête.
ar:fetes:alab-nariyya | أَلْعَابٌ نَارِيَّةٌ | feu d'artifice | n | A2 | alʿāb nāriyya | - | شَاهَدْنَا الْأَلْعَابَ النَّارِيَّةَ لَيْلَةَ الْعِيدِ. | Nous avons vu le feu d'artifice la nuit de l'Aïd.
ar:fetes:wafah | وَفَاةٌ | décès | n | B1 | wafāh | - | سَمِعْنَا خَبَرَ وَفَاةِ جَارِنَا. | Nous avons appris le décès de notre voisin.
ar:fetes:karam | كَرَمٌ | générosité | n | B1 | karam | - | الْكَرَمُ صِفَةٌ حَسَنَةٌ. | La générosité est une belle qualité.
ar:frequence:janaza | جَنَازَةٌ | funérailles | n | B1 | janāza | جَنَائِزُ | حَضَرَ كَثِيرٌ مِنَ النَّاسِ الْجَنَازَةَ. | Beaucoup de gens ont assisté aux funérailles.
ar:frequence:tahiyya | تَحِيَّةٌ | salutation | n | B1 | taḥiyya | تَحِيَّاتٌ | أَلْقَى الطَّالِبُ تَحِيَّةَ الصَّبَاحِ عَلَى الْمُعَلِّمِ. | L'élève a adressé le salut du matin au professeur.
ar:frequence:istadafa | اِسْتَضَافَ | accueillir, héberger, recevoir chez soi | v | B1 | istaḍāfa | يَسْتَضِيفُ · اِسْتِضَافَةٌ | اِسْتَضَافَنَا جَارُنَا عَلَى الْعَشَاءِ. | Notre voisin nous a reçus à dîner.
ar:frequence:mihrajan | مِهْرَجَانٌ | festival | n | B1 | mihrajān | مِهْرَجَانَاتٌ | يُقِيمُ الْمَسْرَحُ مِهْرَجَانًا كُلَّ سَنَةٍ. | Le théâtre organise un festival chaque année.
ar:frequence:dafn | دَفْنٌ | enterrement | n | B1 | dafn | - | تَمَّ دَفْنُ الْمَيِّتِ بَعْدَ صَلَاةِ الظُّهْرِ. | L'enterrement du défunt a eu lieu après la prière de midi.
ar:frequence:tarhib | تَرْحِيبٌ | accueil | n | B1 | tarḥīb | - | لَقِيَنَا الْمُضِيفُ بِتَرْحِيبٍ حَارٍّ. | L'hôte nous a reçus avec un accueil chaleureux.
ar:fetes:hannaa | هَنَّأَ | féliciter | v | B1 | hannaʾa | يُهَنِّئُ · تَهْنِئَةٌ | هَنَّأَ الْجِيرَانُ الْأَبَ بِالْمَوْلُودِ. | Les voisins ont félicité le père pour le nouveau-né.
ar:fetes:ahda | أَهْدَى | offrir (un cadeau) | v | B1 | ahdā | يُهْدِي · إِهْدَاءٌ | أَهْدَى الْجَارُ أَبِي كِتَابًا. | Le voisin a offert un livre à mon père.
ar:fetes:walima | وَلِيمَةٌ | banquet, repas de noces | n | B1 | walīma | وَلَائِمُ | أَقَامَ الْعَرِيسُ وَلِيمَةً كَبِيرَةً. | Le marié a organisé un grand banquet.
ar:fetes:udhiya | أُضْحِيَةٌ | bête sacrifiée pour l'Aïd | n | B1 | uḍḥiya | أَضَاحِيُّ | ذَبَحَ جَدِّي أُضْحِيَةً يَوْمَ الْعِيدِ. | Mon grand-père a sacrifié une bête le jour de l'Aïd.
ar:fetes:tahnia | تَهْنِئَةٌ | félicitations, vœux | n | B1 | tahniʾa | تَهَانِئُ | قَدَّمْتُ التَّهْنِئَةَ لِلْعَرِيسِ. | J'ai présenté mes félicitations au marié.
ar:fetes:diyafa | ضِيَافَةٌ | hospitalité | n | B1 | ḍiyāfa | - | نُحِبُّ الضِّيَافَةَ فِي بَيْتِنَا. | Nous aimons recevoir des hôtes chez nous.
ar:fetes:maida | مَائِدَةٌ | table dressée | n | B1 | māʾida | مَوَائِدُ | وَضَعَتِ الْأُمُّ الطَّعَامَ عَلَى الْمَائِدَةِ. | La mère a posé la nourriture sur la table.
ar:fetes:zina | زِينَةٌ | décoration, parure | n | B1 | zīna | زِيَنٌ | عَلَّقْنَا الزِّينَةَ فِي الْبَيْتِ. | Nous avons accroché les décorations dans la maison.
ar:fetes:aris | عَرِيسٌ | marié | n | B1 | ʿarīs | عُرْسَانٌ | الْعَرِيسُ سَعِيدٌ. | Le marié est heureux.
ar:fetes:suhur | سُحُورٌ | repas avant l'aube (en Ramadan) | n | B1 | suḥūr | - | نَأْكُلُ السُّحُورَ قَبْلَ الْفَجْرِ. | Nous prenons le suhoor avant l'aube.
ar:fetes:aza | عَزَاءٌ | condoléances | n | B1 | ʿazāʾ | - | قَدَّمْنَا الْعَزَاءَ لِأَهْلِ الْمَيِّتِ. | Nous avons présenté nos condoléances à la famille du défunt.
ar:fetes:ada | عَادَ | rendre visite à un malade | v | B1 | ʿāda | يَعُودُ · عِيَادَةٌ | عَادَ الْجَارُ الْمَرِيضَ. | Le voisin a rendu visite au malade.
ar:fetes:shahr-al-asal | شَهْرُ الْعَسَلِ | lune de miel | n | B1 | shahr al-ʿasal | - | قَضَيَا شَهْرَ الْعَسَلِ فِي مَرَاكِشَ. | Ils ont passé leur lune de miel à Marrakech.
ar:fetes:khatam-al-khitba | خَاتَمُ الْخِطْبَةِ | bague de fiançailles | n | B1 | khātam al-khiṭba | خَوَاتِمُ الْخِطْبَةِ | أَهْدَاهَا خَاتَمَ الْخِطْبَةِ. | Il lui a offert la bague de fiançailles.
ar:fetes:qaimat-al-maduwwin | قَائِمَةُ الْمَدْعُوِّينَ | liste des invités | n | B1 | qāʾimat al-madʿuwwīn | - | كَتَبْنَا قَائِمَةَ الْمَدْعُوِّينَ لِلْحَفْلِ. | Nous avons rédigé la liste des invités pour la fête.
ar:fetes:baqa | بَاقَةٌ | bouquet | n | B1 | bāqa | بَاقَاتٌ | أَهْدَيْتُ أُمِّي بَاقَةَ وُرُودٍ. | J'ai offert un bouquet de fleurs à ma mère.
ar:fetes:qaat-afrah | قَاعَةُ أَفْرَاحٍ | salle des fêtes (de mariage) | n | B1 | qāʿat afrāḥ | قَاعَاتُ أَفْرَاحٍ | أَقَمْنَا الْحَفْلَ فِي قَاعَةِ أَفْرَاحٍ كَبِيرَةٍ. | Nous avons donné la fête dans une grande salle des fêtes.
ar:fetes:laylat-al-hinna | لَيْلَةُ الْحِنَّاءِ | soirée du henné | n | B1 | laylat al-ḥinnāʾ | - | غَنَّتِ الْفَتَيَاتُ فِي لَيْلَةِ الْحِنَّاءِ. | Les jeunes filles ont chanté lors de la soirée du henné.
ar:fetes:hafl-al-khitba | حَفْلُ الْخِطْبَةِ | fête de fiançailles | n | B1 | ḥafl al-khiṭba | - | دَعَوْنَا الْأَقَارِبَ إِلَى حَفْلِ الْخِطْبَةِ. | Nous avons invité les proches à la fête de fiançailles.
ar:fetes:hafl-az-zifaf | حَفْلُ الزِّفَافِ | réception de mariage | n | B1 | ḥafl az-zifāf | - | أُقِيمَ حَفْلُ الزِّفَافِ مَسَاءً. | La réception de mariage a eu lieu le soir.
ar:fetes:talab-az-zawaj | طَلَبُ الزَّوَاجِ | demande en mariage | n | B1 | ṭalab az-zawāj | - | قَدَّمَ طَلَبَ الزَّوَاجِ إِلَى أَهْلِهَا. | Il a présenté la demande en mariage à sa famille.
ar:fetes:utla-rasmiyya | عُطْلَةٌ رَسْمِيَّةٌ | jour férié | n | B1 | ʿuṭla rasmiyya | عُطَلٌ رَسْمِيَّةٌ | الْمَكَاتِبُ مُغْلَقَةٌ فِي الْعُطْلَةِ الرَّسْمِيَّةِ. | Les bureaux sont fermés les jours fériés.
ar:fetes:mawsim-al-ayad | مَوْسِمُ الْأَعْيَادِ | période des fêtes | n | B1 | mawsim al-aʿyād | - | تَزْدَحِمُ الْأَسْوَاقُ فِي مَوْسِمِ الْأَعْيَادِ. | Les marchés sont bondés pendant la période des fêtes.
ar:frequence:mahr | مَهْرٌ | dot | n | B2 | mahr | مُهُورٌ | دَفَعَ الْعَرِيسُ الْمَهْرَ لِزَوْجَتِهِ. | Le marié a versé la dot à son épouse.
ar:frequence:zifaf | زِفَافٌ | noces, mariage | n | B2 | zifāf | - | حَضَرْنَا زِفَافَ صَدِيقِنَا أَمْسِ. | Nous avons assisté au mariage de notre ami hier.
ar:fetes:aqiqa | عَقِيقَةٌ | sacrifice offert pour un nouveau-né | n | B2 | ʿaqīqa | - | تَذْبَحُ الْعَائِلَةُ عَقِيقَةً بَعْدَ وِلَادَةِ الطِّفْلِ. | La famille sacrifie une ʿaqîqa après la naissance de l'enfant.
ar:fetes:hafl-tabin | حَفْلُ تَأْبِينٍ | cérémonie d'hommage à un défunt | n | B2 | ḥafl taʾbīn | - | أُقِيمَ حَفْلُ تَأْبِينٍ لِلْفَقِيدِ. | Une cérémonie d'hommage a été organisée pour le défunt.
ar:fetes:aqd-az-zawaj | عَقْدُ الزَّوَاجِ | contrat de mariage, acte de mariage | n | B2 | ʿaqd az-zawāj | عُقُودُ الزَّوَاجِ | كَتَبَ الْمَأْذُونُ عَقْدَ الزَّوَاجِ. | L'officier du mariage a rédigé l'acte de mariage.
ar:fetes:zawaj-taqlidi | زَوَاجٌ تَقْلِيدِيٌّ | mariage traditionnel (arrangé par les familles) | n | B2 | zawāj taqlīdī | - | كَانَ الزَّوَاجُ التَّقْلِيدِيُّ شَائِعًا قَدِيمًا. | Le mariage traditionnel était courant autrefois.
ar:fetes:bitaqat-taziya | بِطَاقَةُ تَعْزِيَةٍ | carte de condoléances | n | B2 | biṭāqat taʿziya | بِطَاقَاتُ تَعْزِيَةٍ | أَرْسَلْنَا بِطَاقَةَ تَعْزِيَةٍ لِلْأُسْرَةِ. | Nous avons envoyé une carte de condoléances à la famille.
ar:fetes:zaghruda | زَغْرُودَةٌ | youyou (cri de joie des femmes) | n | B2 | zaghrūda | زَغَارِيدُ | أَطْلَقَتِ النِّسَاءُ الزَّغَارِيدَ فِي الْعُرْسِ. | Les femmes ont poussé des youyous pendant la noce.
ar:fetes:zaffa | زَفَّ | conduire la mariée en cortège | v | B2 | zaffa | يَزِفُّ · زِفَافٌ | زَفَّ أَهْلُ الْقَرْيَةِ الْعَرُوسَ بِالْأَنَاشِيدِ. | Les villageois ont conduit la mariée en cortège en chantant.
ar:fetes:takrim | تَكْرِيمٌ | hommage, honneur rendu | n | B2 | takrīm | - | أُقِيمَ حَفْلُ تَكْرِيمٍ لِلْمُعَلِّمِ. | Une cérémonie d'hommage a été organisée pour le maître.
ar:frequence:mawkib | مَوْكِبٌ | cortège | n | C1 | mawkib | مَوَاكِبُ | مَرَّ مَوْكِبُ الْعَرُوسِ فِي الشَّارِعِ. | Le cortège de la mariée est passé dans la rue.
ar:fetes:khatiba | خَاطِبَةٌ | marieuse (femme qui cherche une épouse pour un homme) | n | C1 | khāṭiba | خَوَاطِبُ | ذَهَبَتِ الْخَاطِبَةُ إِلَى بَيْتِ الْفَتَاةِ. | La marieuse est allée chez la jeune fille.
`,
);
