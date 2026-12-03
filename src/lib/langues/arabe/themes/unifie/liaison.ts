/* Le Polyglotte, vocabulaire arabe : « Les petits mots qui relient » (499 mots). Généré par scripts/langues/arabe/unifie/construire.mts : ne pas modifier à la main. */
import { themeArUnifie } from "../outil";

export const THEME_LIAISON = themeArUnifie(
  "liaison",
  "Les petits mots qui relient",
  "Prépositions, conjonctions, adverbes et négations : les mots qui construisent les phrases.",
  "Link2",
  `
ar:frequence:anna | أَنَّ | que | conj | A1 | anna | - | عَلِمْتُ أَنَّ الْمَدْرَسَةَ مُغْلَقَةٌ. | J'ai appris que l'école est fermée.
ar:frequence:an | أَنْ | que, de (devant un verbe au subjonctif) | conj | A1 | an | - | أُرِيدُ أَنْ أَقْرَأَ كِتَابًا. | Je veux lire un livre.
ar:liaison:an | عَنْ | de, au sujet de | prep | A1 | ʿan | - | تَحَدَّثَ الْمُعَلِّمُ عَنِ السَّفَرِ. | Le professeur a parlé du voyage.
ar:frequence:alladhi | الَّذِي | qui, que (relatif masculin) | pron | A1 | alladhī | - | هٰذَا هُوَ الرَّجُلُ الَّذِي سَاعَدَنِي. | Voici l'homme qui m'a aidé.
ar:liaison:bada | بَعْدَ | après | prep | A1 | baʿda | - | نَأْكُلُ بَعْدَ الصَّلَاةِ. | Nous mangeons après la prière.
ar:liaison:bayna | بَيْنَ | entre, parmi | prep | A1 | bayna | - | الْمَسْجِدُ بَيْنَ الْبَيْتِ وَالْمَدْرَسَةِ. | La mosquée est entre la maison et l'école.
ar:liaison:thumma | ثُمَّ | puis, ensuite | conj | A1 | thumma | - | أَكَلْتُ ثُمَّ نِمْتُ. | J'ai mangé, puis j'ai dormi.
ar:frequence:qad | قَدْ | déjà, peut-être | det | A1 | qad | - | قَدْ وَصَلَ الْوَلَدُ إِلَى الْبَيْتِ. | Le garçon est déjà arrivé à la maison.
ar:liaison:inda | عِنْدَ | chez, auprès de, près de | prep | A1 | ʿinda | - | عِنْدَ الْبَابِ شَجَرَةٌ. | Près de la porte, il y a un arbre.
ar:liaison:qabla | قَبْلَ | avant | prep | A1 | qabla | - | نَقْرَأُ الْقُرْآنَ قَبْلَ النَّوْمِ. | Nous lisons le Coran avant de dormir.
ar:frequence:kama | كَمَا | comme, de même que | conj | A1 | kamā | - | كَمَا قُلْتُ لَكَ، الْوَقْتُ مُهِمٌّ. | Comme je te l'ai dit, le temps est important.
ar:liaison:bi | بِ | avec, par, à l'aide de | prep | A1 | bi | - | كَتَبْتُ بِالْقَلَمِ. | J'ai écrit avec le stylo.
ar:liaison:li | لِ | pour, à (appartenance) | prep | A1 | li | - | هٰذَا الْكِتَابُ لِأَخِي. | Ce livre est à mon frère.
ar:frequence:ka | كَ | comme | prep | A1 | ka | - | هُوَ طَوِيلٌ كَأَبِيهِ. | Il est grand comme son père.
ar:frequence:inna | إِنَّ | certes, en vérité | det | A1 | inna | - | إِنَّ اللّٰهَ غَفُورٌ رَحِيمٌ. | Certes, Allah est Pardonneur et Miséricordieux.
ar:frequence:in | إِنْ | si (condition) | conj | A1 | in | - | إِنْ تَدْرُسْ تَنْجَحْ. | Si tu étudies, tu réussiras.
ar:frequence:ghayr | غَيْرٌ | autre que, non-, sans | n | A1 | ghayr | - | هٰذَا الْحَلُّ غَيْرُ مُمْكِنٍ. | Cette solution n'est pas possible.
ar:frequence:bad | بَعْضٌ | quelques-uns, une partie de | n | A1 | baʿḍ | - | بَعْضُ النَّاسِ يَسْكُنُونَ فِي الْقُرَى. | Certaines personnes habitent dans les villages.
ar:frequence:akthar | أَكْثَرُ | plus, la plupart | adj | A1 | akthar | - | أَكْثَرُ النَّاسِ يُحِبُّونَ الْقَهْوَةَ. | La plupart des gens aiment le café.
ar:frequence:laqad | لَقَدْ | certes, déjà | det | A1 | laqad | - | لَقَدْ كَتَبَ الْوَلَدُ رِسَالَةً طَوِيلَةً. | Le garçon a bel et bien écrit une longue lettre.
ar:frequence:haythu | حَيْثُ | où, là où | adv | A1 | ḥaythu | - | ذَهَبْتُ حَيْثُ يَعْمَلُ أَبِي. | Je suis allé là où travaille mon père.
ar:frequence:khilal | خِلَالَ | pendant, au cours de | prep | A1 | khilāl | - | سَافَرْنَا خِلَالَ الصَّيْفِ. | Nous avons voyagé pendant l'été.
ar:liaison:faqat | فَقَطْ | seulement | adv | A1 | faqaṭ | - | عِنْدِي أَخٌ وَاحِدٌ فَقَطْ. | J'ai un seul frère.
ar:frequence:haula | هٰؤُلَاءِ | ces, ceux-ci | pron | A1 | hāʾulāʾ | - | هٰؤُلَاءِ الطُّلَّابُ مُجْتَهِدُونَ. | Ces étudiants sont studieux.
ar:frequence:allati | الَّتِي | qui, que (relatif féminin) | pron | A1 | allatī | - | هٰذِهِ هِيَ السَّيَّارَةُ الَّتِي اِشْتَرَيْتُهَا. | Voici la voiture que j'ai achetée.
ar:frequence:alladhin | الَّذِينَ | qui, ceux qui (pluriel masculin) | pron | A1 | alladhīn | - | الَّذِينَ يَدْرُسُونَ بِجِدٍّ يَنْجَحُونَ. | Ceux qui étudient avec sérieux réussissent.
ar:frequence:ayy | أَيُّ | quel, lequel | pron | A1 | ayy | - | أَيَّ كِتَابٍ تُرِيدُ؟ | Quel livre veux-tu ?
ar:frequence:lidhalik | لِذٰلِكَ | c'est pourquoi, donc | conj | A1 | lidhālik | - | كُنْتُ مَرِيضًا، لِذٰلِكَ بَقِيتُ فِي الْبَيْتِ. | J'étais malade, c'est pourquoi je suis resté à la maison.
ar:liaison:tahta | تَحْتَ | sous | prep | A1 | taḥta | - | الْقِطَّةُ تَحْتَ الطَّاوِلَةِ. | Le chat est sous la table.
ar:liaison:fawqa | فَوْقَ | au-dessus de, sur | prep | A1 | fawqa | - | الطَّائِرُ فَوْقَ الشَّجَرَةِ. | L'oiseau est au-dessus de l'arbre.
ar:frequence:dakhil | دَاخِلَ | à l'intérieur de | prep | A1 | dākhil | - | الْأَطْفَالُ يَلْعَبُونَ دَاخِلَ الْبَيْتِ. | Les enfants jouent à l'intérieur de la maison.
ar:frequence:kharij | خَارِجَ | à l'extérieur de | prep | A1 | khārij | - | يَنْتَظِرُنِي أَخِي خَارِجَ الْمَدْرَسَةِ. | Mon frère m'attend à l'extérieur de l'école.
ar:frequence:hawl | حَوْلَ | autour de, au sujet de | prep | A1 | ḥawl | - | يَجْلِسُ الْأَوْلَادُ حَوْلَ الطَّاوِلَةِ. | Les garçons sont assis autour de la table.
ar:frequence:didd | ضِدَّ | contre | prep | A1 | ḍidd | - | يَلْعَبُ فَرِيقُنَا ضِدَّ فَرِيقٍ قَوِيٍّ. | Notre équipe joue contre une équipe forte.
ar:frequence:nahw | نَحْوَ | vers, environ | prep | A1 | naḥw | - | ذَهَبْنَا نَحْوَ الْبَحْرِ. | Nous sommes allés vers la mer.
ar:frequence:lada | لَدَى | auprès de, chez | prep | A1 | ladā | - | لَدَى أَخِي كُتُبٌ كَثِيرَةٌ. | Mon frère a beaucoup de livres.
ar:frequence:siwa | سِوَى | sauf, hormis, autre que | prep | A1 | siwā | - | لَمْ يَحْضُرْ سِوَى طَالِبٍ وَاحِدٍ. | Seul un étudiant est venu.
ar:frequence:abr | عَبْرَ | à travers, par | prep | A1 | ʿabr | - | نَتَحَدَّثُ عَبْرَ الْهَاتِفِ. | Nous parlons par téléphone.
ar:frequence:mithl | مِثْلٌ | semblable, pareil, comme | n | A1 | mithl | - | عِنْدِي سَيَّارَةٌ مِثْلُ سَيَّارَتِكَ. | J'ai une voiture comme la tienne.
ar:frequence:ahad | أَحَدٌ | quelqu'un, un, aucun | n | A1 | aḥad | - | هَلْ جَاءَ أَحَدٌ؟ | Quelqu'un est-il venu ?
ar:frequence:shay | شَيْءٌ | chose, quelque chose | n | A1 | shayʾ | أَشْيَاءُ | أُرِيدُ أَنْ أَقُولَ لَكَ شَيْئًا. | Je veux te dire quelque chose.
ar:frequence:amr | أَمْرٌ | affaire, ordre, chose | n | A1 | amr | أُمُورٌ | هٰذَا أَمْرٌ مُهِمٌّ جِدًّا لِلْجَمِيعِ. | C'est une affaire très importante pour tous.
ar:frequence:hal | حَالٌ | état, situation | n | A1 | ḥāl | أَحْوَالٌ | كَيْفَ حَالُكَ يَا أَخِي؟ | Comment vas-tu, mon frère ?
ar:frequence:idh | إِذْ | quand, alors que, puisque | conj | A1 | idh | - | جَلَسْتُ فِي الْحَدِيقَةِ إِذْ جَاءَ صَدِيقِي. | J'étais assis au jardin quand mon ami est venu.
ar:frequence:amma | أَمَّا | quant à | conj | A1 | ammā | - | أَمَّا أَنَا فَأُحِبُّ الْقَهْوَةَ. | Quant à moi, j'aime le café.
ar:frequence:kadhalik | كَذٰلِكَ | de même, ainsi | adv | A1 | kadhālik | - | أَنَا مُتْعَبٌ وَكَذٰلِكَ أَخِي. | Je suis fatigué, et mon frère aussi.
ar:frequence:lamma | لَمَّا | quand, lorsque | conj | A1 | lammā | - | لَمَّا وَصَلْتُ، كَانَ الْجَمِيعُ نَائِمِينَ. | Quand je suis arrivé, tout le monde dormait.
ar:frequence:athna | أَثْنَاءَ | pendant, au cours de | prep | A1 | athnāʾ | - | أَثْنَاءَ الرِّحْلَةِ نَظَرْنَا إِلَى الْجِبَالِ. | Pendant le voyage, nous avons regardé les montagnes.
ar:frequence:bisabab | بِسَبَبِ | à cause de | prep | A1 | bisabab | - | تَأَخَّرْنَا بِسَبَبِ الزِّحَامِ. | Nous avons été en retard à cause de la foule.
ar:frequence:min-ajl | مِنْ أَجْلِ | pour, à cause de | expr | A1 | min ajl | - | أَعْمَلُ مِنْ أَجْلِ أُسْرَتِي. | Je travaille pour ma famille.
ar:frequence:bin-nisba-ila | بِالنِّسْبَةِ إِلَى | par rapport à, quant à | expr | A1 | bin-nisba ilā | - | بِالنِّسْبَةِ إِلَيَّ، الْعِلْمُ أَهَمُّ مِنَ الْمَالِ. | Pour moi, le savoir est plus important que l'argent.
ar:frequence:bil-idafa-ila | بِالْإِضَافَةِ إِلَى | en plus de, outre | expr | A1 | bil-iḍāfa ilā | - | بِالْإِضَافَةِ إِلَى الْعَرَبِيَّةِ، أَتَعَلَّمُ الْإِنْجِلِيزِيَّةَ. | En plus de l'arabe, j'apprends l'anglais.
ar:frequence:jami | جَمِيعٌ | tous, l'ensemble | n | A1 | jamīʿ | - | جَمِيعُ الطُّلَّابِ حَاضِرُونَ. | Tous les étudiants sont présents.
ar:frequence:hasaba | حَسَبَ | selon, d'après | prep | A1 | ḥasaba | - | حَسَبَ النَّشْرَةِ الْجَوِّيَّةِ، سَيَنْزِلُ الْمَطَرُ غَدًا. | Selon le bulletin météo, il pleuvra demain.
ar:frequence:min-khilal | مِنْ خِلَالِ | par le biais de, à travers | expr | A1 | min khilāl | - | تَعَلَّمْتُ الْعَرَبِيَّةَ مِنْ خِلَالِ الْقِرَاءَةِ. | J'ai appris l'arabe par la lecture.
ar:frequence:ay | أَيْ | c'est-à-dire | det | A1 | ay | - | زُرْتُ جَدِّي، أَيْ وَالِدَ أُمِّي. | J'ai rendu visite à mon grand-père, c'est-à-dire le père de ma mère.
ar:frequence:innama | إِنَّمَا | seulement, c'est que | conj | A1 | innamā | - | إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ. | Les actes ne valent que par les intentions.
ar:frequence:ya | يَا | ô (vocatif) | det | A1 | yā | - | يَا صَدِيقِي، تَعَالَ إِلَى هُنَا! | Mon ami, viens ici !
ar:frequence:baynama | بَيْنَمَا | tandis que, pendant que | conj | A1 | baynamā | - | بَيْنَمَا كُنْتُ أَقْرَأُ، دَخَلَ أَخِي. | Pendant que je lisais, mon frère est entré.
ar:frequence:ulaik | أُولٰئِكَ | ceux-là | pron | A1 | ulāʾik | - | أُولٰئِكَ الْعُمَّالُ يَعْمَلُونَ بِجِدٍّ. | Ces ouvriers-là travaillent avec zèle.
ar:frequence:janib | جَانِبٌ | côté | n | A1 | jānib | جَوَانِبُ | جَلَسَ أَخِي إِلَى جَانِبِي. | Mon frère s'est assis à côté de moi.
ar:frequence:naw | نَوْعٌ | sorte, genre | n | A1 | nawʿ | أَنْوَاعٌ | أَيَّ نَوْعٍ مِنَ الْفَاكِهَةِ تُحِبُّ؟ | Quelle sorte de fruit aimes-tu ?
ar:frequence:kathiran | كَثِيرًا | beaucoup, souvent | adv | A1 | kathīran | - | يُسَافِرُ أَبِي كَثِيرًا. | Mon père voyage souvent.
ar:frequence:bada-dhalik | بَعْدَ ذٰلِكَ | ensuite, après cela | adv | A1 | baʿda dhālik | - | صَلَّيْنَا، وَبَعْدَ ذٰلِكَ أَكَلْنَا. | Nous avons prié, et après cela nous avons mangé.
ar:frequence:taqriban | تَقْرِيبًا | environ, presque | adv | A1 | taqrīban | - | وَصَلْنَا بَعْدَ سَاعَتَيْنِ تَقْرِيبًا. | Nous sommes arrivés après environ deux heures.
ar:frequence:wasat | وَسَطٌ | milieu, centre | n | A1 | wasaṭ | أَوْسَاطٌ | الْمَسْجِدُ فِي وَسَطِ الْقَرْيَةِ. | La mosquée est au centre du village.
ar:frequence:kay | كَيْ | afin de, pour que | conj | A1 | kay | - | دَرَسْتُ كَيْ أَنْجَحَ. | J'ai étudié pour réussir.
ar:frequence:laalla | لَعَلَّ | peut-être, il se peut que | det | A1 | laʿalla | - | لَعَلَّ الطَّقْسَ جَمِيلٌ غَدًا. | Peut-être que le temps sera beau demain.
ar:frequence:rubbama | رُبَّمَا | peut-être | adv | A1 | rubbamā | - | رُبَّمَا أَزُورُكَ غَدًا. | Peut-être te rendrai-je visite demain.
ar:frequence:kaanna | كَأَنَّ | comme si | conj | A1 | kaʾanna | - | يَتَكَلَّمُ كَأَنَّهُ يَعْرِفُ كُلَّ شَيْءٍ. | Il parle comme s'il savait tout.
ar:frequence:idhan | إِذًا | donc, alors | adv | A1 | idhan | - | أَنْتَ مَرِيضٌ، إِذًا اِبْقَ فِي الْبَيْتِ. | Tu es malade, donc reste à la maison.
ar:frequence:hakadha | هٰكَذَا | ainsi, de cette manière | adv | A1 | hākadhā | - | هٰكَذَا نَكْتُبُ الْكَلِمَةَ. | C'est ainsi que nous écrivons le mot.
ar:frequence:kullama | كُلَّمَا | chaque fois que, plus... plus | conj | A1 | kullamā | - | كُلَّمَا قَرَأْتُ تَعَلَّمْتُ أَكْثَرَ. | Chaque fois que je lis, j'apprends davantage.
ar:frequence:badama | بَعْدَمَا | après que | conj | A1 | baʿdamā | - | أَكَلْنَا بَعْدَمَا صَلَّيْنَا. | Nous avons mangé après avoir prié.
ar:frequence:raghm | رَغْمَ | malgré | prep | A1 | raghm | - | سَافَرْنَا رَغْمَ الْمَطَرِ الشَّدِيدِ. | Nous avons voyagé malgré la forte pluie.
ar:frequence:wara | وَرَاءَ | derrière, au-delà de | prep | A1 | warāʾ | - | يَقِفُ الْوَلَدُ وَرَاءَ الْبَابِ. | Le garçon se tient derrière la porte.
ar:frequence:tiwal | طِوَالَ | tout au long de, durant | prep | A1 | ṭiwāl | - | عَمِلَ أَبِي طِوَالَ النَّهَارِ. | Mon père a travaillé toute la journée.
ar:frequence:biwasita | بِوَاسِطَةِ | au moyen de, par l'intermédiaire de | prep | A1 | biwāsiṭa | - | نُرْسِلُ الرِّسَالَةَ بِوَاسِطَةِ الْبَرِيدِ. | Nous envoyons la lettre par la poste.
ar:frequence:ala-ar-raghm-min | عَلَى الرَّغْمِ مِنْ | malgré | expr | A1 | ʿalā ar-raghm min | - | خَرَجْنَا عَلَى الرَّغْمِ مِنَ الْبَرْدِ. | Nous sommes sortis malgré le froid.
ar:frequence:muzam | مُعْظَمٌ | la plupart, la majeure partie | n | A1 | muʿẓam | - | مُعْظَمُ النَّاسِ يَنَامُونَ لَيْلًا. | La plupart des gens dorment la nuit.
ar:frequence:khassatan | خَاصَّةً | surtout, particulièrement | adv | A1 | khāṣṣatan | - | أُحِبُّ الْقِرَاءَةَ خَاصَّةً فِي اللَّيْلِ. | J'aime lire, surtout la nuit.
ar:frequence:haliyyan | حَالِيًّا | actuellement | adv | A1 | ḥāliyyan | - | أَعْمَلُ حَالِيًّا فِي مَصْنَعٍ. | Je travaille actuellement dans une usine.
ar:frequence:sabiqan | سَابِقًا | auparavant, précédemment | adv | A1 | sābiqan | - | سَكَنَ هُنَا سَابِقًا. | Il a habité ici auparavant.
ar:frequence:ghaliban | غَالِبًا | souvent, la plupart du temps | adv | A1 | ghāliban | - | أَذْهَبُ غَالِبًا إِلَى الْمَسْجِدِ. | Je vais souvent à la mosquée.
ar:frequence:adatan | عَادَةً | habituellement | adv | A1 | ʿādatan | - | أَسْتَيْقِظُ عَادَةً بَاكِرًا. | Je me réveille habituellement tôt.
ar:frequence:tamaman | تَمَامًا | tout à fait, complètement | adv | A1 | tamāman | - | أَنَا مُتَأَكِّدٌ تَمَامًا. | J'en suis tout à fait sûr.
ar:frequence:mubasharatan | مُبَاشَرَةً | directement | adv | A1 | mubāsharatan | - | ذَهَبَ الْوَلَدُ مُبَاشَرَةً إِلَى الْبَيْتِ. | Le garçon est allé directement à la maison.
ar:frequence:muakhkharan | مُؤَخَّرًا | récemment | adv | A1 | muʾakhkharan | - | اِشْتَرَيْتُ سَيَّارَةً جَدِيدَةً مُؤَخَّرًا. | J'ai acheté récemment une voiture neuve.
ar:frequence:akhiran | أَخِيرًا | enfin, finalement | adv | A1 | akhīran | - | وَصَلَ الْقِطَارُ أَخِيرًا. | Le train est enfin arrivé.
ar:frequence:awwalan | أَوَّلًا | d'abord, premièrement | adv | A1 | awwalan | - | أَوَّلًا، اِغْسِلْ يَدَيْكَ. | D'abord, lave-toi les mains.
ar:frequence:fi-l-haqiqa | فِي الْحَقِيقَةِ | en réalité | expr | A1 | fī l-ḥaqīqa | - | فِي الْحَقِيقَةِ، لَمْ أَفْهَمِ الدَّرْسَ. | En réalité, je n'ai pas compris la leçon.
ar:frequence:ala-l-aqall | عَلَى الْأَقَلِّ | au moins | expr | A1 | ʿalā l-aqall | - | اِقْرَأْ عَلَى الْأَقَلِّ صَفْحَةً وَاحِدَةً. | Lis au moins une page.
ar:frequence:bi-dun | بِدُونِ | sans | prep | A1 | bi-dūn | - | شَرِبْتُ الشَّايَ بِدُونِ سُكَّرٍ. | J'ai bu le thé sans sucre.
ar:frequence:fi-itar | فِي إِطَارِ | dans le cadre de | expr | A1 | fī iṭār | - | تَتِمُّ هٰذِهِ الزِّيَارَةُ فِي إِطَارِ الْمَشْرُوعِ. | Cette visite a lieu dans le cadre du projet.
ar:frequence:fi-hin | فِي حِينِ | tandis que | conj | A1 | fī ḥīn | - | يَدْرُسُ أَخِي فِي حِينِ يَلْعَبُ أَصْدِقَاؤُهُ. | Mon frère étudie tandis que ses amis jouent.
ar:frequence:li-kay | لِكَيْ | afin que | conj | A1 | li-kay | - | دَرَسْتُ لِكَيْ أَنْجَحَ. | J'ai étudié afin de réussir.
ar:frequence:bi-ma-anna | بِمَا أَنَّ | puisque | conj | A1 | bi-mā anna | - | بِمَا أَنَّ الْجَوَّ جَمِيلٌ، فَلْنَخْرُجْ. | Puisque le temps est beau, sortons.
ar:frequence:fi-n-nihaya | فِي النِّهَايَةِ | à la fin, finalement | expr | A1 | fī n-nihāya | - | فِي النِّهَايَةِ، نَجَحَ الطَّالِبُ. | À la fin, l'étudiant a réussi.
ar:frequence:anadhak | آنَذَاكَ | à cette époque | adv | A1 | ānadhāk | - | كَانَتِ الْحَيَاةُ آنَذَاكَ بَسِيطَةً. | La vie était simple à cette époque.
ar:frequence:hinaidh | حِينَئِذٍ | alors, à ce moment-là | adv | A1 | ḥīnaʾidh | - | سَمِعْنَا الْجَرَسَ، فَخَرَجْنَا حِينَئِذٍ. | Nous avons entendu la sonnerie, alors nous sommes sortis à ce moment-là.
ar:frequence:lahiq | لَاحِقًا | plus tard, ultérieurement | adv | A1 | lāḥiq | - | سَأُرْسِلُ لَكَ الْمِلَفَّ لَاحِقًا. | Je t'enverrai le dossier plus tard.
ar:frequence:sari | سَرِيعًا | rapidement | adv | A1 | sarīʿ | - | يَمْشِي الْوَلَدُ سَرِيعًا إِلَى الْمَدْرَسَةِ. | Le garçon marche rapidement vers l'école.
ar:frequence:kaannama | كَأَنَّمَا | comme si | conj | A1 | kaʾannamā | - | يَتَكَلَّمُ كَأَنَّمَا يَعْرِفُ كُلَّ شَيْءٍ. | Il parle comme s'il savait tout.
ar:frequence:layta | لَيْتَ | si seulement | det | A1 | layta | - | لَيْتَ الشَّبَابَ يَعُودُ يَوْمًا. | Si seulement la jeunesse revenait un jour !
ar:frequence:ala-nest-ce | أَلَا | attention ! (particule d'éveil) ; n'est-ce pas ? | expr | A1 | alā | - | أَلَا تَشْرَبُ الشَّايَ مَعَنَا؟ | Ne veux-tu pas boire le thé avec nous ?
ar:frequence:bala | بَلَى | si (réponse affirmative à une négation) | det | A1 | balā | - | أَلَمْ تَنْتَهِ مِنَ الْوَاجِبِ؟ بَلَى، اِنْتَهَيْتُ مِنْهُ. | N'as-tu pas fini le devoir ? Si, je l'ai fini.
ar:frequence:ghayra-anna | غَيْرَ أَنَّ | cependant | conj | A1 | ghayra anna | - | الْفِكْرَةُ جَمِيلَةٌ، غَيْرَ أَنَّ تَنْفِيذَهَا صَعْبٌ. | L'idée est belle, cependant sa réalisation est difficile.
ar:frequence:maa-anna | مَعَ أَنَّ | bien que | conj | A1 | maʿa anna | - | ذَهَبْنَا إِلَى الْبَحْرِ مَعَ أَنَّ الْجَوَّ بَارِدٌ. | Nous sommes allés à la mer bien qu'il fasse froid.
ar:frequence:dhu | ذُو | possesseur de, doté de | n | A1 | dhū | ذَاتُ · أُولُو | هُوَ رَجُلٌ ذُو عِلْمٍ وَأَدَبٍ. | C'est un homme de science et de savoir-vivre.
ar:frequence:umum | عُمُومًا | en général | adv | A1 | ʿumūm | - | الطَّقْسُ جَمِيلٌ عُمُومًا فِي الرَّبِيعِ. | Le temps est beau en général au printemps.
ar:frequence:rasmiyy | رَسْمِيًّا | officiellement | adv | A1 | rasmiyy | - | أَعْلَنَتِ الْحُكُومَةُ الْخَبَرَ رَسْمِيًّا. | Le gouvernement a annoncé la nouvelle officiellement.
ar:frequence:maa-dhalik | مَعَ ذٰلِكَ | malgré cela, pourtant | expr | A1 | maʿa dhālik | - | تَعِبْتُ كَثِيرًا، وَمَعَ ذٰلِكَ أَكْمَلْتُ الْعَمَلَ. | J'étais très fatigué, et pourtant j'ai terminé le travail.
ar:frequence:fi-al-waqi | فِي الْوَاقِعِ | en fait | expr | A1 | fī al-wāqiʿ | - | فِي الْوَاقِعِ، لَمْ أَكُنْ أَعْرِفُ الْحَقِيقَةَ. | En fait, je ne connaissais pas la vérité.
ar:frequence:ala-sabil-al-mithal | عَلَى سَبِيلِ الْمِثَالِ | par exemple | expr | A1 | ʿalā sabīl al-mithāl | - | هُنَاكَ فَوَاكِهُ كَثِيرَةٌ، عَلَى سَبِيلِ الْمِثَالِ التُّفَّاحُ وَالْعِنَبُ. | Il y a beaucoup de fruits, par exemple la pomme et le raisin.
ar:frequence:bi-shakl-amm | بِشَكْلٍ عَامٍّ | en général | expr | A1 | bi-shakl ʿāmm | - | بِشَكْلٍ عَامٍّ، الْوَضْعُ مُسْتَقِرٌّ هٰذَا الْأُسْبُوعَ. | En général, la situation est stable cette semaine.
ar:frequence:fi-al-waqt-nafsihi | فِي الْوَقْتِ نَفْسِهِ | en même temps | expr | A1 | fī al-waqt nafsihi | - | وَصَلَ الْأَخَوَانِ فِي الْوَقْتِ نَفْسِهِ. | Les deux frères sont arrivés en même temps.
ar:frequence:bi-fadl | بِفَضْلِ | grâce à | prep | A1 | bi-faḍl | - | نَجَحْتُ بِفَضْلِ اللّٰهِ ثُمَّ بِفَضْلِ أُسْتَاذِي. | J'ai réussi grâce à Dieu, puis grâce à mon professeur.
ar:frequence:bi-ma-fi-dhalik | بِمَا فِي ذٰلِكَ | y compris | expr | A1 | bi-mā fī dhālik | - | شَارَكَ الْجَمِيعُ، بِمَا فِي ذٰلِكَ الْأَطْفَالُ. | Tout le monde a participé, y compris les enfants.
ar:frequence:bi-stithna | بِاسْتِثْنَاءِ | à l'exception de | prep | A1 | bi-stithnāʾ | - | حَضَرَ الطُّلَّابُ بِاسْتِثْنَاءِ وَاحِدٍ. | Les élèves sont venus, à l'exception d'un seul.
ar:frequence:badal-min | بَدَلًا مِنْ | au lieu de | expr | A1 | badal min | - | اِشْتَرَى كِتَابًا بَدَلًا مِنْ لُعْبَةٍ. | Il a acheté un livre au lieu d'un jouet.
ar:frequence:kharij-exterieur | خَارِجٌ | extérieur, dehors | n | A1 | khārij | - | الْوَلَدُ يَلْعَبُ فِي الْخَارِجِ. | Le garçon joue dehors.
ar:frequence:wifqa | وِفْقَ | conformément à | prep | A1 | wifqa | - | عَمِلْنَا وِفْقَ الْخُطَّةِ. | Nous avons travaillé conformément au plan.
ar:frequence:bi-shani | بِشَأْنِ | au sujet de, concernant | prep | A1 | bi-shaʾni | - | تَحَدَّثْنَا بِشَأْنِ الرِّحْلَةِ. | Nous avons parlé au sujet du voyage.
ar:frequence:tujaha | تُجَاهَ | envers, en direction de | prep | A1 | tujāha | - | عَلَيْنَا وَاجِبٌ تُجَاهَ وَالِدَيْنَا. | Nous avons un devoir envers nos parents.
ar:frequence:muqabila | مُقَابِلَ | en échange de, face à | prep | A1 | muqābila | - | دَفَعْتُ مَبْلَغًا صَغِيرًا مُقَابِلَ الْكِتَابِ. | J'ai payé une petite somme en échange du livre.
ar:frequence:ma-zala | مَا زَالَ | ne pas cesser d'être, être encore | expr | A1 | mā zāla | - | مَا زَالَ الْجَوُّ بَارِدًا. | Il fait encore froid.
ar:liaison:laysa | لَيْسَ | n'être pas | det | A1 | laysa | - | لَيْسَ الْبَابُ مَفْتُوحًا. | La porte n'est pas ouverte.
ar:liaison:la-shay | لَا شَيْءَ | rien | pron | A1 | lā shayʾ | - | لَا شَيْءَ فِي الصُّنْدُوقِ. | Il n'y a rien dans la boîte.
ar:liaison:lam | لَمْ | ne... pas (passé) | det | A2 | lam | - | لَمْ يَحْضُرْ أَخِي أَمْسِ. | Mon frère n'est pas venu hier.
ar:liaison:idha | إِذَا | si, quand (futur) | conj | A2 | idhā | - | إِذَا دَخَلْتَ الْبَيْتَ فَسَلِّمْ. | Si tu entres dans la maison, salue.
ar:liaison:hatta | حَتَّى | jusqu'à, même | prep | A2 | ḥattā | - | سَهِرْتُ حَتَّى الصَّبَاحِ. | J'ai veillé jusqu'au matin.
ar:liaison:fa | فَ | alors, et aussitôt | conj | A2 | fa | - | دَخَلَ الْمُعَلِّمُ فَجَلَسَ الطُّلَّابُ. | Le professeur est entré, et les élèves se sont assis aussitôt.
ar:liaison:lan | لَنْ | ne... pas (futur) | det | A2 | lan | - | لَنْ أَذْهَبَ غَدًا. | Je n'irai pas demain.
ar:liaison:indama | عِنْدَمَا | quand, lorsque | conj | A2 | ʿindamā | - | عِنْدَمَا نَامَ الطِّفْلُ خَرَجَتْ أُمُّهُ. | Quand l'enfant s'est endormi, sa mère est sortie.
ar:liaison:mundhu | مُنْذُ | depuis | prep | A2 | mundhu | - | أَنْتَظِرُكَ مُنْذُ سَاعَةٍ. | Je t'attends depuis une heure.
ar:liaison:duna | دُونَ | sans, en dessous de | prep | A2 | dūna | - | خَرَجَ الْوَلَدُ دُونَ حِذَاءٍ. | Le garçon est sorti sans chaussures.
ar:liaison:ma | مَا | ne... pas (passé), ce que | det | A2 | mā | - | مَا ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ. | Le garçon n'est pas allé à l'école.
ar:liaison:maan | مَعًا | ensemble | adv | A2 | maʿan | - | ذَهَبْنَا مَعًا إِلَى الْمَدْرَسَةِ. | Nous sommes allés ensemble à l'école.
ar:frequence:qalilan | قَلِيلًا | un peu, peu | adv | A2 | qalīlan | - | أَنَامُ قَلِيلًا فِي النَّهَارِ. | Je dors un peu pendant la journée.
ar:frequence:thamma | ثَمَّةَ | il y a, il existe | adv | A2 | thamma | - | ثَمَّةَ مُشْكِلَةٌ فِي الْجِهَازِ. | Il y a un problème dans l'appareil.
ar:frequence:mahma | مَهْمَا | quoi que, quel que soit | det | A2 | mahmā | - | مَهْمَا قَالَ النَّاسُ، سَأَصْبِرُ. | Quoi que disent les gens, je patienterai.
ar:frequence:filan | فِعْلًا | vraiment, effectivement | adv | A2 | fiʿlan | - | هٰذَا الطَّعَامُ لَذِيذٌ فِعْلًا. | Cette nourriture est vraiment délicieuse.
ar:frequence:taban | طَبْعًا | bien sûr, naturellement | adv | A2 | ṭabʿan | - | هَلْ تَأْتِي مَعَنَا؟ طَبْعًا. | Tu viens avec nous ? Bien sûr.
ar:frequence:jamian | جَمِيعًا | tous ensemble, tous | adv | A2 | jamīʿan | - | ذَهَبْنَا جَمِيعًا إِلَى الْمَدْرَسَةِ. | Nous sommes tous allés ensemble à l'école.
ar:frequence:qariban | قَرِيبًا | bientôt, près | adv | A2 | qarīban | - | سَنَلْتَقِي قَرِيبًا إِنْ شَاءَ اللّٰهُ. | Nous nous reverrons bientôt, si Dieu le veut.
ar:frequence:haqqan | حَقًّا | vraiment | adv | A2 | ḥaqqan | - | هَلْ هٰذَا صَحِيحٌ حَقًّا؟ | Est-ce vraiment exact ?
ar:frequence:thaniyan | ثَانِيًا | deuxièmement | adv | A2 | thāniyan | - | ثَانِيًا، رَتِّبْ غُرْفَتَكَ. | Deuxièmement, range ta chambre.
ar:frequence:khususan | خُصُوصًا | surtout, notamment | adv | A2 | khuṣūṣan | - | أُحِبُّ الشَّايَ خُصُوصًا فِي الشِّتَاءِ. | J'aime le thé, surtout en hiver.
ar:frequence:aslan | أَصْلًا | à l'origine, du tout | adv | A2 | aṣlan | - | لَمْ أَسْمَعْ بِهٰذَا الْخَبَرِ أَصْلًا. | Je n'ai pas du tout entendu parler de cette nouvelle.
ar:frequence:nadiran | نَادِرًا | rarement | adv | A2 | nādiran | - | نَادِرًا مَا أَشْرَبُ الْقَهْوَةَ. | Je bois rarement du café.
ar:frequence:bi-t-takid | بِالتَّأْكِيدِ | certainement, assurément | adv | A2 | bi-t-taʾkīd | - | سَيَحْضُرُ الْمُدِيرُ بِالتَّأْكِيدِ. | Le directeur viendra certainement.
ar:frequence:ala-l-fawr | عَلَى الْفَوْرِ | tout de suite | expr | A2 | ʿalā l-fawr | - | اِتَّصَلْتُ بِالطَّبِيبِ عَلَى الْفَوْرِ. | J'ai appelé le médecin tout de suite.
ar:frequence:min-jadid | مِنْ جَدِيدٍ | de nouveau | expr | A2 | min jadīd | - | بَدَأَ الْمُعَلِّمُ الدَّرْسَ مِنْ جَدِيدٍ. | L'enseignant a repris la leçon de nouveau.
ar:frequence:bi-l-qurb-min | بِالْقُرْبِ مِنْ | près de | expr | A2 | bi-l-qurb min | - | يَسْكُنُ بِالْقُرْبِ مِنَ الْمَسْجِدِ. | Il habite près de la mosquée.
ar:frequence:ma-dama | مَا دَامَ | tant que, puisque | conj | A2 | mā dāma | - | مَا دَامَ الْجَوُّ جَمِيلًا، نَبْقَى فِي الْحَدِيقَةِ. | Tant que le temps est beau, nous restons au jardin.
ar:frequence:lil-asaf | لِلْأَسَفِ | malheureusement | expr | A2 | lil-asaf | - | لِلْأَسَفِ، فَاتَنَا الْقِطَارُ. | Malheureusement, nous avons raté le train.
ar:frequence:fi-l-bidaya | فِي الْبِدَايَةِ | au début | expr | A2 | fī l-bidāya | - | فِي الْبِدَايَةِ كَانَتِ اللُّغَةُ صَعْبَةً. | Au début, la langue était difficile.
ar:frequence:fi-l-mustaqbal | فِي الْمُسْتَقْبَلِ | à l'avenir | expr | A2 | fī l-mustaqbal | - | أُرِيدُ أَنْ أَكُونَ طَبِيبًا فِي الْمُسْتَقْبَلِ. | Je veux devenir médecin à l'avenir.
ar:frequence:fi-l-madi | فِي الْمَاضِي | autrefois | expr | A2 | fī l-māḍī | - | فِي الْمَاضِي كَانَ جَدِّي يَعِيشُ فِي قَرْيَةٍ صَغِيرَةٍ. | Autrefois, mon grand-père vivait dans un petit village.
ar:frequence:min-thamma | مِنْ ثَمَّ | par conséquent | expr | A2 | min thamma | - | دَرَسَ كَثِيرًا، وَمِنْ ثَمَّ نَجَحَ. | Il a beaucoup étudié, et par conséquent il a réussi.
ar:frequence:majjanan | مَجَّانًا | gratuitement | adv | A2 | majjānan | - | أَعْطَانِي الْبَائِعُ الْكِتَابَ مَجَّانًا. | Le vendeur m'a donné le livre gratuitement.
ar:frequence:indaidh | عِنْدَئِذٍ | alors, à ce moment-là | adv | A2 | ʿindaʾidh | - | دَخَلَ الْمُدِيرُ، وَعِنْدَئِذٍ سَكَتَ الْجَمِيعُ. | Le directeur est entré, et alors tout le monde s'est tu.
ar:frequence:anif | آنِفًا | tout à l'heure, précédemment | adv | A2 | ānif | - | ذَكَرْتُ آنِفًا أَنَّ الْوَقْتَ ضَيِّقٌ. | J'ai mentionné tout à l'heure que le temps est court.
ar:frequence:bi-but | بِبُطْءٍ | lentement | adv | A2 | bi-buṭʾ | - | يَتَكَلَّمُ الشَّيْخُ بِبُطْءٍ لِيَفْهَمَهُ الصِّغَارُ. | Le cheikh parle lentement pour que les petits le comprennent.
ar:frequence:mutaakhkhir | مُتَأَخِّرًا | tard, en retard | adv | A2 | mutaʾakhkhir | - | وَصَلَ الْقِطَارُ مُتَأَخِّرًا. | Le train est arrivé en retard.
ar:frequence:ajal | أَجَلْ | oui, en effet | det | A2 | ajal | - | هَلْ أَنْتَ جَاهِزٌ؟ أَجَلْ، أَنَا جَاهِزٌ. | Es-tu prêt ? Oui, je suis prêt.
ar:frequence:kalla | كَلَّا | non, certes pas | det | A2 | kallā | - | هَلْ سَتَتْرُكُ دِرَاسَتَكَ؟ كَلَّا، لَنْ أَفْعَلَ ذٰلِكَ. | Vas-tu abandonner tes études ? Certainement pas, je ne ferai pas cela.
ar:frequence:la-siyyama | لَا سِيَّمَا | surtout, notamment | conj | A2 | lā siyyamā | - | أُحِبُّ الْفَوَاكِهَ، لَا سِيَّمَا التُّفَّاحَ. | J'aime les fruits, surtout les pommes.
ar:frequence:ada | عَدَا | excepté | prep | A2 | ʿadā | - | حَضَرَ الطُّلَّابُ جَمِيعًا عَدَا وَاحِدًا. | Tous les élèves sont venus, sauf un.
ar:frequence:mudh | مُذْ | depuis | prep | A2 | mudh | - | نَعْرِفُهُ مُذْ كَانَ طِفْلًا. | Nous le connaissons depuis qu'il était enfant.
ar:frequence:aynama | أَيْنَمَا | où que | conj | A2 | aynamā | - | أَيْنَمَا ذَهَبْتَ تَجِدْ أَصْدِقَاءَ. | Où que tu ailles, tu trouveras des amis.
ar:frequence:kila | كِلَا | les deux (masculin) | det | A2 | kilā | - | كِلَا الْأَخَوَيْنِ يَدْرُسُ فِي الْجَامِعَةِ. | Les deux frères étudient à l'université.
ar:frequence:kilta | كِلْتَا | les deux (féminin) | det | A2 | kiltā | - | كِلْتَا الْأُخْتَيْنِ تَعْمَلُ فِي الْمُسْتَشْفَى. | Les deux sœurs travaillent à l'hôpital.
ar:frequence:kaffa | كَافَّةً | tous, dans leur ensemble | adv | A2 | kāffa | - | دَعَا الْمُدِيرُ الْمُوَظَّفِينَ كَافَّةً إِلَى الِاجْتِمَاعِ. | Le directeur a convié tous les employés à la réunion.
ar:frequence:tahdid-precisement | تَحْدِيدًا | précisément | adv | A2 | taḥdīd | - | أَيْنَ تَسْكُنُ تَحْدِيدًا؟ | Où habites-tu précisément ?
ar:frequence:asas-essentiellement | أَسَاسًا | essentiellement | adv | A2 | asās | - | هٰذَا الْكِتَابُ مُوَجَّهٌ أَسَاسًا لِلطُّلَّابِ. | Ce livre s'adresse essentiellement aux étudiants.
ar:frequence:nisbiyy | نِسْبِيًّا | relativement | adv | A2 | nisbiyy | - | الْأَسْعَارُ مُرْتَفِعَةٌ نِسْبِيًّا هٰذَا الْعَامَ. | Les prix sont relativement élevés cette année.
ar:frequence:kulliyy | كُلِّيًّا | totalement | adv | A2 | kulliyy | - | اِحْتَرَقَ الْبَيْتُ كُلِّيًّا. | La maison a entièrement brûlé.
ar:frequence:juziyy | جُزْئِيًّا | partiellement | adv | A2 | juzʾiyy | - | تَحَسَّنَتِ الْحَالَةُ جُزْئِيًّا. | La situation s'est partiellement améliorée.
ar:frequence:amaliyy | عَمَلِيًّا | en pratique | adv | A2 | ʿamaliyy | - | يَجِبُ أَنْ نُطَبِّقَ الْفِكْرَةَ عَمَلِيًّا. | Il faut appliquer l'idée en pratique.
ar:frequence:nazariyy | نَظَرِيًّا | théoriquement | adv | A2 | naẓariyy | - | الْحَلُّ سَهْلٌ نَظَرِيًّا، لٰكِنَّهُ صَعْبٌ عَمَلِيًّا. | La solution est facile en théorie, mais difficile en pratique.
ar:frequence:tadrijiyy | تَدْرِيجِيًّا | progressivement | adv | A2 | tadrījiyy | - | يَتَحَسَّنُ مُسْتَوَاهُ تَدْرِيجِيًّا. | Son niveau s'améliore progressivement.
ar:frequence:fawr | فَوْرًا | immédiatement | adv | A2 | fawr | - | خَرَجَ الطَّبِيبُ فَوْرًا إِلَى الْمَرِيضِ. | Le médecin est parti immédiatement voir le malade.
ar:frequence:khata | خَطَأً | par erreur | adv | A2 | khaṭaʾ | - | أَخَذْتُ حَقِيبَتَكَ خَطَأً. | J'ai pris ton sac par erreur.
ar:frequence:sirr-en | سِرًّا | en secret | adv | A2 | sirr | - | تَكَلَّمَ مَعِي سِرًّا. | Il m'a parlé en secret.
ar:frequence:ala-kulli-hal | عَلَى كُلِّ حَالٍ | en tout cas | expr | A2 | ʿalā kulli ḥāl | - | عَلَى كُلِّ حَالٍ، شُكْرًا لَكَ عَلَى مُسَاعَدَتِكَ. | En tout cas, merci pour ton aide.
ar:frequence:bi-ibara-ukhra | بِعِبَارَةٍ أُخْرَى | autrement dit | expr | A2 | bi-ʿibāra ukhrā | - | بِعِبَارَةٍ أُخْرَى، لَا نَسْتَطِيعُ الِانْتِظَارَ. | Autrement dit, nous ne pouvons pas attendre.
ar:frequence:ala-al-aks | عَلَى الْعَكْسِ | au contraire | expr | A2 | ʿalā al-ʿaks | - | لَمْ أَغْضَبْ، عَلَى الْعَكْسِ فَرِحْتُ كَثِيرًا. | Je ne me suis pas fâché, au contraire j'étais très content.
ar:frequence:min-jiha | مِنْ جِهَةٍ | d'une part | expr | A2 | min jiha | - | مِنْ جِهَةٍ أُحِبُّ عَمَلِي، وَلٰكِنَّهُ يُتْعِبُنِي. | D'une part j'aime mon travail, mais il me fatigue.
ar:frequence:min-nahiya-ukhra | مِنْ نَاحِيَةٍ أُخْرَى | d'autre part | expr | A2 | min nāḥiya ukhrā | - | مِنْ نَاحِيَةٍ أُخْرَى، الْإِيجَارُ غَالٍ هُنَا. | D'autre part, le loyer est cher ici.
ar:frequence:bi-mujib | بِمُوجِبِ | en vertu de | prep | A2 | bi-mūjib | - | يُعَاقَبُ الْمُخَالِفُ بِمُوجِبِ الْقَانُونِ. | Le contrevenant est puni en vertu de la loi.
ar:frequence:hiyala | حِيَالَ | à l'égard de, face à | prep | A2 | ḥiyāla | - | مَوْقِفُنَا حِيَالَ الظُّلْمِ وَاضِحٌ. | Notre position face à l'injustice est claire.
ar:frequence:izaa | إِزَاءَ | face à, devant | prep | A2 | izāʾa | - | شَعَرَ بِالْحُزْنِ إِزَاءَ مَا حَدَثَ. | Il a ressenti de la tristesse face à ce qui s'est passé.
ar:frequence:ithra | إِثْرَ | à la suite de | prep | A2 | ithra | - | سَقَطَ الرَّجُلُ إِثْرَ ضَرْبَةٍ قَوِيَّةٍ. | L'homme est tombé à la suite d'un coup violent.
ar:liaison:imma | إِمَّا | soit… soit | conj | A2 | immā | - | سَأَشْتَرِي إِمَّا كِتَابًا وَإِمَّا دَفْتَرًا. | J'achèterai soit un livre, soit un cahier.
ar:liaison:ala-tul | عَلَى طُولِ | le long de | prep | A2 | ʿalā ṭūl | - | مَشَيْنَا عَلَى طُولِ النَّهْرِ. | Nous avons marché le long de la rivière.
ar:liaison:bi-nafsi | بِنَفْسِي | moi-même, par moi-même | expr | A2 | bi-nafsī | - | كَتَبْتُ الرِّسَالَةَ بِنَفْسِي. | J'ai écrit la lettre moi-même.
ar:liaison:kam-marra | كَمْ مَرَّةً | combien de fois, à quelle fréquence | expr | A2 | kam marra | - | كَمْ مَرَّةً تَزُورُ جَدَّكَ فِي الشَّهْرِ؟ | Combien de fois par mois rends-tu visite à ton grand-père ?
ar:liaison:fi-al-mawid | فِي الْمَوْعِدِ | à l'heure | expr | A2 | fī al-mawʿid | - | وَصَلَ الْقِطَارُ فِي الْمَوْعِدِ. | Le train est arrivé à l'heure.
ar:liaison:bi-hadhar | بِحَذَرٍ | prudemment, avec prudence | adv | A2 | bi-ḥadhar | - | عَبَرَ الْعَجُوزُ الشَّارِعَ بِحَذَرٍ. | Le vieil homme a traversé la rue avec prudence.
ar:liaison:bi-suhula | بِسُهُولَةٍ | facilement | adv | A2 | bi-suhūla | - | فَتَحَ الْوَلَدُ الْبَابَ بِسُهُولَةٍ. | Le garçon a ouvert la porte facilement.
ar:liaison:bi-saada | بِسَعَادَةٍ | joyeusement, avec bonheur | adv | A2 | bi-saʿāda | - | قَبِلَتِ الْبِنْتُ الْهَدِيَّةَ بِسَعَادَةٍ. | La fille a accepté le cadeau avec joie.
ar:liaison:bi-adab | بِأَدَبٍ | poliment | adv | A2 | bi-adab | - | تَكَلَّمَ التِّلْمِيذُ مَعَ مُعَلِّمِهِ بِأَدَبٍ. | L'élève a parlé poliment à son maître.
ar:liaison:bi-d-dabt | بِالضَّبْطِ | exactement | adv | A2 | bi-ḍ-ḍabṭ | - | وَصَلْتُ فِي السَّاعَةِ الثَّامِنَةِ بِالضَّبْطِ. | Je suis arrivé à huit heures précises.
ar:liaison:bi-shakl-tabii | بِشَكْلٍ طَبِيعِيٍّ | normalement | adv | A2 | bi-shakl ṭabīʿī | - | يَعْمَلُ الْجِهَازُ بِشَكْلٍ طَبِيعِيٍّ. | L'appareil fonctionne normalement.
ar:liaison:bi-shakl-sahih | بِشَكْلٍ صَحِيحٍ | correctement | adv | A2 | bi-shakl ṣaḥīḥ | - | أَجَابَ الطَّالِبُ بِشَكْلٍ صَحِيحٍ. | L'étudiant a répondu correctement.
ar:liaison:bi-shakl-mukhtalif | بِشَكْلٍ مُخْتَلِفٍ | différemment | adv | A2 | bi-shakl mukhtalif | - | يُفَكِّرُ كُلُّ إِنْسَانٍ بِشَكْلٍ مُخْتَلِفٍ. | Chaque personne pense différemment.
ar:liaison:bi-ghazara | بِغَزَارَةٍ | abondamment, à verse | adv | A2 | bi-ghazāra | - | نَزَلَ الْمَطَرُ بِغَزَارَةٍ. | La pluie est tombée abondamment.
ar:liaison:bi-samt | بِصَمْتٍ | silencieusement, en silence | adv | A2 | bi-ṣamt | - | جَلَسَ الطُّلَّابُ بِصَمْتٍ. | Les étudiants se sont assis en silence.
ar:liaison:bi-quwwa | بِقُوَّةٍ | fortement, avec force | adv | A2 | bi-quwwa | - | دَفَعَ الرَّجُلُ الْبَابَ بِقُوَّةٍ. | L'homme a poussé la porte avec force.
ar:liaison:bi-najah | بِنَجَاحٍ | avec succès | adv | A2 | bi-najāḥ | - | أَنْهَى الطَّالِبُ دِرَاسَتَهُ بِنَجَاحٍ. | L'étudiant a terminé ses études avec succès.
ar:liaison:ila-an | إِلَى أَنْ | jusqu'à ce que | conj | A2 | ilā an | - | سَأَبْقَى هُنَا إِلَى أَنْ تَعُودَ. | Je resterai ici jusqu'à ce que tu reviennes.
ar:liaison:awwala-wa-qabla-kulli-shay | أَوَّلًا وَقَبْلَ كُلِّ شَيْءٍ | tout d'abord, avant toute chose | expr | A2 | awwalā wa-qabla kulli shayʾ | - | أَوَّلًا وَقَبْلَ كُلِّ شَيْءٍ، اِغْسِلْ يَدَيْكَ. | Avant toute chose, lave-toi les mains.
ar:liaison:ala-l-arjah | عَلَى الْأَرْجَحِ | probablement | adv | A2 | ʿalā l-arjaḥ | - | سَيَنْجَحُ أَخِي عَلَى الْأَرْجَحِ. | Mon frère réussira probablement.
ar:liaison:nawa-ma | نَوْعًا مَا | assez, plutôt, quelque peu | adv | A2 | nawʿā mā | - | هٰذَا الْكِتَابُ صَعْبٌ نَوْعًا مَا. | Ce livre est plutôt difficile.
ar:liaison:fi-t-tabiq-al-ulwi | فِي الطَّابِقِ الْعُلْوِيِّ | en haut, à l'étage | adv | A2 | fī ṭ-ṭābiq al-ʿulwī | - | غُرْفَةُ النَّوْمِ فِي الطَّابِقِ الْعُلْوِيِّ. | La chambre est à l'étage.
ar:liaison:fi-t-tabiq-as-sufli | فِي الطَّابِقِ السُّفْلِيِّ | en bas, à l'étage inférieur | adv | A2 | fī ṭ-ṭābiq as-suflī | - | الْمَطْبَخُ فِي الطَّابِقِ السُّفْلِيِّ. | La cuisine est en bas.
ar:liaison:fi-kulli-makan | فِي كُلِّ مَكَانٍ | partout | adv | A2 | fī kulli makān | - | بَحَثْتُ عَنِ الْمِفْتَاحِ فِي كُلِّ مَكَانٍ. | J'ai cherché la clé partout.
ar:liaison:fi-makan-ma | فِي مَكَانٍ مَا | quelque part | adv | A2 | fī makān mā | - | تَرَكْتُ نَظَّارَتِي فِي مَكَانٍ مَا. | J'ai laissé mes lunettes quelque part.
ar:liaison:fi-ayyi-makan | فِي أَيِّ مَكَانٍ | n'importe où | adv | A2 | fī ayyi makān | - | يُمْكِنُكَ أَنْ تَجْلِسَ فِي أَيِّ مَكَانٍ. | Tu peux t'asseoir n'importe où.
ar:liaison:fi-rayi | فِي رَأْيِي | à mon avis | expr | A2 | fī raʾyī | - | فِي رَأْيِي، هٰذَا الْحَلُّ أَفْضَلُ. | À mon avis, cette solution est meilleure.
ar:liaison:kama-qult | كَمَا قُلْتُ | comme je l'ai dit | expr | A2 | kamā qult | - | كَمَا قُلْتُ لَكَ، الْوَقْتُ ضَيِّقٌ. | Comme je te l'ai dit, le temps presse.
ar:liaison:bal | بَلْ | mais plutôt, au contraire | conj | B1 | bal | - | لَمْ يَذْهَبْ أَخِي بَلْ بَقِيَ فِي الْبَيْتِ. | Mon frère n'est pas parti, il est plutôt resté à la maison.
ar:liaison:illa | إِلَّا | sauf, excepté | conj | B1 | illā | - | حَضَرَ الطُّلَّابُ إِلَّا وَاحِدًا. | Les élèves sont venus, sauf un.
ar:liaison:hina | حِينَ | quand, lorsque | conj | B1 | ḥīna | - | حِينَ وَصَلْتُ كَانَ الدَّرْسُ قَدْ بَدَأَ. | Quand je suis arrivé, le cours avait déjà commencé.
ar:liaison:law | لَوْ | si (irréel) | conj | B1 | law | - | لَوْ دَرَسْتَ لَنَجَحْتَ. | Si tu avais étudié, tu aurais réussi.
ar:liaison:abadan | أَبَدًا | jamais, absolument pas | adv | B1 | abadan | - | لَنْ أَنْسَى هٰذَا الْيَوْمَ أَبَدًا. | Je n'oublierai jamais ce jour.
ar:liaison:fajatan | فَجْأَةً | soudain | adv | B1 | fajʾatan | - | نَزَلَ الْمَطَرُ فَجْأَةً. | La pluie est tombée soudain.
ar:frequence:bi-t-tab | بِالطَّبْعِ | naturellement, bien sûr | adv | B1 | bi-ṭ-ṭabʿ | - | بِالطَّبْعِ، أَنَا أُسَاعِدُكَ. | Bien sûr, je t'aide.
ar:frequence:li-husn-al-hazz | لِحُسْنِ الْحَظِّ | heureusement | expr | B1 | li-ḥusn al-ḥaẓẓ | - | لِحُسْنِ الْحَظِّ، لَمْ يُصَبْ أَحَدٌ. | Heureusement, personne n'a été blessé.
ar:frequence:bisa | بِئْسَ | quel mauvais | det | B1 | biʾsa | - | بِئْسَ الْخُلُقُ الْكَذِبُ. | Quel vilain trait de caractère que le mensonge !
ar:frequence:nima-quel | نِعْمَ | quel excellent | det | B1 | niʿma | - | نِعْمَ الصَّاحِبُ الْكِتَابُ. | Quel excellent compagnon que le livre !
ar:frequence:haythuma | حَيْثُمَا | où que | conj | B1 | ḥaythumā | - | اِتَّقِ اللّٰهَ حَيْثُمَا كُنْتَ. | Crains Allah où que tu sois.
ar:frequence:kayfama | كَيْفَمَا | comme on veut | conj | B1 | kayfamā | - | اُكْتُبْ كَيْفَمَا شِئْتَ. | Écris comme tu veux.
ar:frequence:tilqaiyy | تِلْقَائِيًّا | spontanément, automatiquement | adv | B1 | tilqāʾiyy | - | يُغْلَقُ الْبَابُ تِلْقَائِيًّا. | La porte se ferme automatiquement.
ar:frequence:amd | عَمْدًا | volontairement | adv | B1 | ʿamd | - | لَمْ يَكْسِرِ الْوَلَدُ الْكُوبَ عَمْدًا. | Le garçon n'a pas cassé le verre volontairement.
ar:frequence:alan | عَلَنًا | publiquement | adv | B1 | ʿalan | - | تَكَلَّمَ الْوَزِيرُ عَلَنًا عَنِ الْمُشْكِلَةِ. | Le ministre a parlé publiquement du problème.
ar:frequence:jahr | جَهْرًا | à haute voix, ouvertement | adv | B1 | jahr | - | قَرَأَ الطَّالِبُ الدَّرْسَ جَهْرًا. | L'élève a lu la leçon à haute voix.
ar:frequence:bi-jiwari | بِجِوَارِ | à côté de | prep | B1 | bi-jiwāri | - | يَسْكُنُ جَدِّي بِجِوَارِ الْمَسْجِدِ. | Mon grand-père habite à côté de la mosquée.
ar:frequence:allati-qui | اللَّاتِي | qui (pluriel féminin) | pron | B1 | allātī | - | الْفَتَيَاتُ اللَّاتِي يَدْرُسْنَ هُنَا مُجْتَهِدَاتٌ. | Les jeunes filles qui étudient ici sont studieuses.
ar:liaison:bi-shart-an | بِشَرْطِ أَنْ | à condition que | conj | B1 | bi-sharṭ an | - | سَأَذْهَبُ مَعَكَ بِشَرْطِ أَنْ نَعُودَ مُبَكِّرًا. | J'irai avec toi à condition que nous rentrions tôt.
ar:liaison:wa-la | وَلَا | ni, et non plus | conj | B1 | wa-lā | - | لَا أُحِبُّ الْكَسَلَ وَلَا الْغِشَّ. | Je n'aime ni la paresse ni la tricherie.
ar:liaison:baduhum-badan | بَعْضُهُمْ بَعْضًا | les uns les autres (eux) | expr | B1 | baʿḍuhum baʿḍan | - | يُسَاعِدُ النَّاسُ بَعْضُهُمْ بَعْضًا. | Les gens s'entraident les uns les autres.
ar:liaison:al-afdal-an | الْأَفْضَلُ أَنْ | il vaut mieux que, mieux vaut | expr | B1 | al-afḍal an | - | الْأَفْضَلُ أَنْ تَنَامَ مُبَكِّرًا. | Il vaut mieux que tu te couches tôt.
ar:liaison:ila-hadha-al-hadd | إِلَى هٰذَا الْحَدِّ | à ce point, tellement | expr | B1 | ilā hādhā al-ḥadd | - | لَمْ أَتَوَقَّعْ أَنْ يَغْضَبَ إِلَى هٰذَا الْحَدِّ. | Je ne m'attendais pas à ce qu'il se fâche à ce point.
ar:liaison:mundhu-dhalika-l-hin | مُنْذُ ذٰلِكَ الْحِينِ | depuis lors, depuis ce moment | expr | B1 | mundhu dhālika l-ḥīn | - | لَمْ أَرَهُ مُنْذُ ذٰلِكَ الْحِينِ. | Je ne l'ai pas revu depuis lors.
ar:liaison:nafsuh | نَفْسُهُ | lui-même (renforcement) | pron | B1 | nafsuh | - | جَاءَ الْمُدِيرُ نَفْسُهُ لِيَسْتَقْبِلَنَا. | Le directeur lui-même est venu nous accueillir.
ar:liaison:fi-l-mutawassit | فِي الْمُتَوَسِّطِ | en moyenne | adv | B1 | fī l-mutawassiṭ | - | أَقْرَأُ سَاعَةً فِي الْمُتَوَسِّطِ كُلَّ يَوْمٍ. | Je lis une heure en moyenne chaque jour.
ar:liaison:khilala-al-layl | خِلَالَ اللَّيْلِ | pendant la nuit | adv | B1 | khilāla al-layl | - | سَقَطَ الثَّلْجُ خِلَالَ اللَّيْلِ. | La neige est tombée pendant la nuit.
ar:liaison:an-bud | عَنْ بُعْدٍ | au loin, de loin | expr | B1 | ʿan buʿd | - | رَأَيْنَا الْجَبَلَ عَنْ بُعْدٍ. | Nous avons vu la montagne de loin.
ar:liaison:bi-hudu | بِهُدُوءٍ | doucement, calmement | adv | B1 | bi-hudūʾ | - | تَكَلَّمَتِ الْمُعَلِّمَةُ بِهُدُوءٍ. | L'enseignante a parlé calmement.
ar:liaison:bi-lutf | بِلُطْفٍ | avec douceur, gentiment | adv | B1 | bi-luṭf | - | عَامَلَتِ الْمُمَرِّضَةُ الْمَرِيضَ بِلُطْفٍ. | L'infirmière a traité le malade avec douceur.
ar:liaison:bi-ghadab | بِغَضَبٍ | avec colère | adv | B1 | bi-ghaḍab | - | أَغْلَقَ الرَّجُلُ الْبَابَ بِغَضَبٍ. | L'homme a fermé la porte avec colère.
ar:liaison:bi-fazaza | بِفَظَاظَةٍ | avec rudesse, grossièrement | adv | B1 | bi-faẓāẓa | - | كَلَّمَ الْبَائِعُ الزَّبُونَ بِفَظَاظَةٍ. | Le vendeur a parlé au client avec rudesse.
ar:liaison:bi-fakhr | بِفَخْرٍ | avec fierté, fièrement | adv | B1 | bi-fakhr | - | تَحَدَّثَ الْأَبُ بِفَخْرٍ عَنِ اِبْنِهِ. | Le père a parlé fièrement de son fils.
ar:liaison:bi-asabiyya | بِعَصَبِيَّةٍ | nerveusement | adv | B1 | bi-ʿaṣabiyya | - | اِنْتَظَرَ الطَّالِبُ النَّتِيجَةَ بِعَصَبِيَّةٍ. | L'étudiant a attendu le résultat nerveusement.
ar:liaison:bi-sabr | بِصَبْرٍ | patiemment, avec patience | adv | B1 | bi-ṣabr | - | اِنْتَظَرَ الْمَرِيضُ دَوْرَهُ بِصَبْرٍ. | Le malade a attendu son tour avec patience.
ar:liaison:bi-jiddiyya | بِجِدِّيَّةٍ | sérieusement, avec sérieux | adv | B1 | bi-jiddiyya | - | يَدْرُسُ الطَّالِبُ بِجِدِّيَّةٍ قَبْلَ الِامْتِحَانِ. | L'étudiant travaille sérieusement avant l'examen.
ar:liaison:bi-basata | بِبَسَاطَةٍ | simplement, avec simplicité | adv | B1 | bi-basāṭa | - | شَرَحَ الْأُسْتَاذُ الدَّرْسَ بِبَسَاطَةٍ. | Le professeur a expliqué la leçon simplement.
ar:liaison:bi-ntizam | بِانْتِظَامٍ | régulièrement | adv | B1 | bi-ntiẓām | - | أُمَارِسُ الرِّيَاضَةَ بِانْتِظَامٍ. | Je fais du sport régulièrement.
ar:liaison:ala-akmal-wajh | عَلَى أَكْمَلِ وَجْهٍ | parfaitement, au mieux | adv | B1 | ʿalā akmal wajh | - | أَدَّى الْعَامِلُ عَمَلَهُ عَلَى أَكْمَلِ وَجْهٍ. | L'ouvrier a accompli son travail parfaitement.
ar:liaison:bi-s-sudfa | بِالصُّدْفَةِ | par hasard, accidentellement | adv | B1 | bi-ṣ-ṣudfa | - | الْتَقَيْتُ بِصَدِيقِي الْقَدِيمِ بِالصُّدْفَةِ. | J'ai rencontré mon vieil ami par hasard.
ar:liaison:ila-l-wara | إِلَى الْوَرَاءِ | en arrière, vers l'arrière | adv | B1 | ilā l-warāʾ | - | اِبْتَعَدَ الْوَلَدُ خُطْوَةً إِلَى الْوَرَاءِ. | L'enfant a reculé d'un pas.
ar:liaison:ila-l-amam | إِلَى الْأَمَامِ | en avant, vers l'avant | adv | B1 | ilā l-amām | - | تَقَدَّمَ الْجُنْدِيُّ خُطْوَةً إِلَى الْأَمَامِ. | Le soldat a avancé d'un pas.
ar:liaison:mada-al-haya | مَدَى الْحَيَاةِ | à vie, toute la vie | adv | B1 | madā al-ḥayā | - | سَأَذْكُرُ هٰذَا الْيَوْمَ مَدَى الْحَيَاةِ. | Je me souviendrai de ce jour toute ma vie.
ar:liaison:bi-salasa | بِسَلَاسَةٍ | sans à-coups, en douceur | adv | B1 | bi-salāsa | - | سَارَتِ الْأُمُورُ بِسَلَاسَةٍ. | Les choses se sont déroulées sans accroc.
ar:liaison:bi-qalaq | بِقَلَقٍ | avec inquiétude, anxieusement | adv | B1 | bi-qalaq | - | اِنْتَظَرَتِ الْأُمُّ اِبْنَهَا بِقَلَقٍ. | La mère a attendu son fils avec inquiétude.
ar:liaison:bi-shakl-rai | بِشَكْلٍ رَائِعٍ | magnifiquement, admirablement | adv | B1 | bi-shakl rāʾiʿ | - | غَنَّى الطِّفْلُ بِشَكْلٍ رَائِعٍ. | L'enfant a chanté de façon admirable.
ar:liaison:bi-jura | بِجُرْأَةٍ | hardiment, avec audace | adv | B1 | bi-juʾra | - | عَبَّرَ الصَّحَفِيُّ عَنْ رَأْيِهِ بِجُرْأَةٍ. | Le journaliste a exprimé son avis avec audace.
ar:liaison:bi-shajaa | بِشَجَاعَةٍ | courageusement | adv | B1 | bi-shajāʿa | - | دَافَعَ الْجُنْدِيُّ عَنِ الْمَدِينَةِ بِشَجَاعَةٍ. | Le soldat a défendu la ville courageusement.
ar:liaison:bi-ijaz | بِإِيجَازٍ | brièvement | adv | B1 | bi-ījāz | - | لَخَّصَ الْمُعَلِّمُ الدَّرْسَ بِإِيجَازٍ. | L'enseignant a résumé la leçon brièvement.
ar:liaison:bi-la-inqita | بِلَا اِنْقِطَاعٍ | sans interruption, continuellement | adv | B1 | bi-lā inqiṭāʿ | - | عَمِلَ الْعُمَّالُ بِلَا اِنْقِطَاعٍ طَوَالَ اللَّيْلِ. | Les ouvriers ont travaillé sans interruption toute la nuit.
ar:liaison:bi-fudul | بِفُضُولٍ | avec curiosité, curieusement | adv | B1 | bi-fuḍūl | - | نَظَرَ الطِّفْلُ إِلَى الْحَيَوَانِ بِفُضُولٍ. | L'enfant a regardé l'animal avec curiosité.
ar:liaison:bi-shakl-khatir | بِشَكْلٍ خَطِيرٍ | dangereusement | adv | B1 | bi-shakl khaṭīr | - | قَادَ السَّائِقُ السَّيَّارَةَ بِشَكْلٍ خَطِيرٍ. | Le chauffeur a conduit la voiture de façon dangereuse.
ar:liaison:bi-hamas | بِحَمَاسٍ | avec enthousiasme | adv | B1 | bi-ḥamās | - | صَفَّقَ الْجُمْهُورُ بِحَمَاسٍ. | Le public a applaudi avec enthousiasme.
ar:liaison:bi-ihkam | بِإِحْكَامٍ | fermement, solidement | adv | B1 | bi-iḥkām | - | أَغْلَقَ الْعَامِلُ الصُّنْدُوقَ بِإِحْكَامٍ. | L'ouvrier a fermé la caisse fermement.
ar:liaison:bi-hurriyya | بِحُرِّيَّةٍ | librement | adv | B1 | bi-ḥurriyya | - | يَتَكَلَّمُ الطُّلَّابُ بِحُرِّيَّةٍ فِي الْقَاعَةِ. | Les étudiants parlent librement dans la salle.
ar:liaison:bi-shakl-ghayr-qanuni | بِشَكْلٍ غَيْرِ قَانُونِيٍّ | illégalement | adv | B1 | bi-shakl ghayr qānūnī | - | دَخَلَ الرَّجُلُ الْبَلَدَ بِشَكْلٍ غَيْرِ قَانُونِيٍّ. | L'homme est entré dans le pays illégalement.
ar:liaison:bi-khiffa | بِخِفَّةٍ | légèrement, avec légèreté | adv | B1 | bi-khiffa | - | لَمَسَتِ الْأُمُّ جَبِينَ الطِّفْلِ بِخِفَّةٍ. | La mère a touché légèrement le front de l'enfant.
ar:liaison:bi-hubb | بِحُبٍّ | tendrement, avec amour | adv | B1 | bi-ḥubb | - | نَظَرَتِ الْجَدَّةُ إِلَى أَحْفَادِهَا بِحُبٍّ. | La grand-mère a regardé ses petits-enfants avec amour.
ar:liaison:bi-sakhab | بِصَخَبٍ | bruyamment | adv | B1 | bi-ṣakhab | - | لَعِبَ الْأَطْفَالُ بِصَخَبٍ فِي الْحَدِيقَةِ. | Les enfants ont joué bruyamment dans le jardin.
ar:liaison:bi-shakl-daim | بِشَكْلٍ دَائِمٍ | définitivement, en permanence | adv | B1 | bi-shakl dāʾim | - | سَيَسْكُنُ فِي الْمَدِينَةِ بِشَكْلٍ دَائِمٍ. | Il habitera en ville de façon permanente.
ar:liaison:kama-yajib | كَمَا يَجِبُ | comme il faut, correctement | adv | B1 | kamā yajib | - | لَمْ يَعْمَلِ الْجِهَازُ كَمَا يَجِبُ. | L'appareil n'a pas fonctionné comme il faut.
ar:liaison:idda-marrat | عِدَّةَ مَرَّاتٍ | à plusieurs reprises | adv | B1 | ʿidda marrāt | - | زُرْتُ الْمَتْحَفَ عِدَّةَ مَرَّاتٍ. | J'ai visité le musée à plusieurs reprises.
ar:liaison:bi-shidda | بِشِدَّةٍ | fortement, sévèrement | adv | B1 | bi-shidda | - | تَأَذَّى الرَّجُلُ بِشِدَّةٍ فِي الْحَادِثِ. | L'homme a été gravement touché dans l'accident.
ar:liaison:khissisa | خِصِّيصًا | spécialement, exprès | adv | B1 | khiṣṣīṣā | - | صَنَعَتْ أُمِّي هٰذِهِ الْكَعْكَةَ خِصِّيصًا لَكَ. | Ma mère a fait ce gâteau spécialement pour toi.
ar:liaison:bi-gharaba | بِغَرَابَةٍ | étrangement, bizarrement | adv | B1 | bi-gharāba | - | نَظَرَ إِلَيَّ الرَّجُلُ بِغَرَابَةٍ. | L'homme m'a regardé étrangement.
ar:liaison:taqlidiyya | تَقْلِيدِيًّا | traditionnellement | adv | B1 | taqlīdiyyā | - | يُحْتَفَلُ بِالْعِيدِ تَقْلِيدِيًّا بِزِيَارَةِ الْأَقَارِبِ. | On fête traditionnellement l'Aïd en rendant visite aux proches.
ar:liaison:ala-ghayr-al-ada | عَلَى غَيْرِ الْعَادَةِ | contre l'habitude, exceptionnellement | adv | B1 | ʿalā ghayr al-ʿāda | - | اِسْتَيْقَظَ أَبِي مُبَكِّرًا عَلَى غَيْرِ الْعَادَةِ. | Mon père s'est réveillé tôt, chose inhabituelle.
ar:liaison:bi-unf | بِعُنْفٍ | violemment | adv | B1 | bi-ʿunf | - | ضَرَبَتِ الرِّيحُ النَّوَافِذَ بِعُنْفٍ. | Le vent a frappé les fenêtres violemment.
ar:liaison:bi-harara | بِحَرَارَةٍ | chaleureusement, avec chaleur | adv | B1 | bi-ḥarāra | - | اِسْتَقْبَلَنَا الْجِيرَانُ بِحَرَارَةٍ. | Les voisins nous ont reçus chaleureusement.
ar:liaison:bi-sutu | بِسُطُوعٍ | avec éclat, brillamment | adv | B1 | bi-suṭūʿ | - | تَلْمَعُ النُّجُومُ بِسُطُوعٍ فِي سَمَاءِ الصَّحْرَاءِ. | Les étoiles brillent avec éclat dans le ciel du désert.
ar:liaison:ala-hin-ghirra | عَلَى حِينِ غِرَّةٍ | à l'improviste, de façon inattendue | adv | B1 | ʿalā ḥīn ghirra | - | هَاجَمَ الْعَدُوُّ الْمَدِينَةَ عَلَى حِينِ غِرَّةٍ. | L'ennemi a attaqué la ville à l'improviste.
ar:liaison:bi-shakl-shai | بِشَكْلٍ شَائِعٍ | couramment, communément | adv | B1 | bi-shakl shāʾiʿ | - | يُسْتَعْمَلُ هٰذَا الْمُصْطَلَحُ بِشَكْلٍ شَائِعٍ. | Ce terme est couramment employé.
ar:liaison:hatta-law | حَتَّى لَوْ | même si | conj | B1 | ḥattā law | - | سَأَذْهَبُ حَتَّى لَوْ كَانَ الْجَوُّ بَارِدًا. | J'irai même s'il fait froid.
ar:liaison:ma-lam | مَا لَمْ | à moins que, sauf si | conj | B1 | mā lam | - | لَنْ تَنْجَحَ مَا لَمْ تَجْتَهِدْ. | Tu ne réussiras pas à moins de t'appliquer.
ar:liaison:fi-l-khitam | فِي الْخِتَامِ | en conclusion, pour finir | expr | B1 | fī l-khitām | - | فِي الْخِتَامِ، أَشْكُرُكُمْ عَلَى حُسْنِ الْإِصْغَاءِ. | Pour finir, je vous remercie de votre bonne écoute.
ar:liaison:mina-l-wadih | مِنَ الْوَاضِحِ | il est clair que, de toute évidence | expr | B1 | mina l-wāḍiḥ | - | مِنَ الْوَاضِحِ أَنَّ الطَّقْسَ تَغَيَّرَ. | Il est clair que le temps a changé.
ar:liaison:bi-wuduh | بِوُضُوحٍ | clairement, nettement | adv | B1 | bi-wuḍūḥ | - | تَكَلَّمَ الْمُعَلِّمُ بِوُضُوحٍ. | Le maître a parlé clairement.
ar:liaison:ala-ma-yabdu | عَلَى مَا يَبْدُو | apparemment, à ce qu'il semble | adv | B1 | ʿalā mā yabdū | - | عَلَى مَا يَبْدُو، تَأَخَّرَ الْقِطَارُ. | Apparemment, le train a du retard.
ar:liaison:qata | قَطْعًا | absolument, en aucun cas | adv | B1 | qaṭʿā | - | لَنْ أَقْبَلَ ذٰلِكَ قَطْعًا. | Je n'accepterai cela en aucun cas.
ar:liaison:lil-ghaya | لِلْغَايَةِ | extrêmement | adv | B1 | lil-ghāya | - | كَانَتِ الرِّحْلَةُ مُمْتِعَةً لِلْغَايَةِ. | Le voyage a été extrêmement agréable.
ar:liaison:ala-ayyi-hal | عَلَى أَيِّ حَالٍ | de toute façon, en tout cas | adv | B1 | ʿalā ayyi ḥāl | - | عَلَى أَيِّ حَالٍ، سَأَتَّصِلُ بِكَ غَدًا. | De toute façon, je t'appellerai demain.
ar:liaison:shakhsiyya | شَخْصِيًّا | personnellement | adv | B1 | shakhṣiyyā | - | شَخْصِيًّا، لَا أُحِبُّ الْقَهْوَةَ. | Personnellement, je n'aime pas le café.
ar:liaison:thalitha | ثَالِثًا | troisièmement | adv | B1 | thālithā | - | أَوَّلًا نَقْرَأُ، وَثَانِيًا نَكْتُبُ، وَثَالِثًا نُرَاجِعُ. | Premièrement nous lisons, deuxièmement nous écrivons, troisièmement nous révisons.
ar:liaison:min-wijhat-nazari | مِنْ وِجْهَةِ نَظَرِي | de mon point de vue | expr | B1 | min wijhat naẓarī | - | مِنْ وِجْهَةِ نَظَرِي، الْحَلُّ بَسِيطٌ. | De mon point de vue, la solution est simple.
ar:liaison:bi-l-muqarana-maa | بِالْمُقَارَنَةِ مَعَ | par rapport à, comparé à | prep | B1 | bi-l-muqārana maʿa | - | الْبَيْتُ صَغِيرٌ بِالْمُقَارَنَةِ مَعَ بَيْتِنَا. | La maison est petite par rapport à la nôtre.
ar:liaison:saddiq-aw-la-tusaddiq | صَدِّقْ أَوْ لَا تُصَدِّقْ | crois-le ou non | expr | B1 | ṣaddiq aw lā tuṣaddiq | - | صَدِّقْ أَوْ لَا تُصَدِّقْ، فَازَ فَرِيقُنَا. | Crois-le ou non, notre équipe a gagné.
ar:liaison:fi-hadhihi-l-hala | فِي هٰذِهِ الْحَالَةِ | dans ce cas | expr | B1 | fī hādhihi l-ḥāla | - | هُوَ مَرِيضٌ؛ فِي هٰذِهِ الْحَالَةِ سَنَزُورُهُ. | Il est malade ; dans ce cas, nous lui rendrons visite.
ar:liaison:bi-tariqa-ma | بِطَرِيقَةٍ مَا | d'une manière ou d'une autre | adv | B1 | bi-ṭarīqa mā | - | سَنَجِدُ حَلًّا بِطَرِيقَةٍ مَا. | Nous trouverons une solution d'une manière ou d'une autre.
ar:liaison:la-shakk-anna | لَا شَكَّ أَنَّ | il n'y a aucun doute que | expr | B1 | lā shakk anna | - | لَا شَكَّ أَنَّ الْعِلْمَ نُورٌ. | Il n'y a aucun doute que la science est une lumière.
ar:liaison:fima-ada | فِيمَا عَدَا | à part, hormis | prep | B1 | fīmā ʿadā | - | أَحْضَرَ كُلَّ شَيْءٍ فِيمَا عَدَا الْخُبْزِ. | Il a tout apporté, sauf le pain.
ar:liaison:laysa-faqat-bal-ayda | لَيْسَ فَقَطْ بَلْ أَيْضًا | non seulement... mais aussi | expr | B1 | laysa faqaṭ bal ayḍā | - | هُوَ لَيْسَ فَقَطْ ذَكِيًّا بَلْ أَيْضًا مُتَوَاضِعًا. | Il n'est pas seulement intelligent, il est aussi modeste.
ar:liaison:ayya-kana | أَيًّا كَانَ | quel qu'il soit, quoi que ce soit | expr | B1 | ayyā kāna | - | أَيًّا كَانَ الْجَوَابُ، قُلْ لِي الْحَقِيقَةَ. | Quelle que soit la réponse, dis-moi la vérité.
ar:frequence:hasha | حَاشَا | excepté ; à Dieu ne plaise (حَاشَا لِلّٰهِ) | prep | B2 | ḥāshā | - | كُلُّ النَّاسِ يُخْطِئُونَ حَاشَا الْأَنْبِيَاءَ. | Tous les hommes se trompent, à l'exception des prophètes.
ar:frequence:anna-comment | أَنَّى | comment, d'où | adv | B2 | annā | - | أَنَّى لِلْفَقِيرِ أَنْ يَشْتَرِيَ هٰذَا الْبَيْتَ؟ | Comment le pauvre pourrait-il acheter cette maison ?
ar:liaison:yadan-bi-yad | يَدًا بِيَدٍ | main dans la main | adv | B2 | yadan bi-yad | - | مَشَى الصَّدِيقَانِ يَدًا بِيَدٍ. | Les deux amis ont marché main dans la main.
ar:liaison:lawla | لَوْلَا | sans, s'il n'y avait pas | conj | B2 | lawlā | - | لَوْلَا الْمَطَرُ لَذَهَبْنَا إِلَى الْحَدِيقَةِ. | S'il n'y avait pas la pluie, nous serions allés au jardin.
ar:liaison:hasaba-at-talab | حَسَبَ الطَّلَبِ | à la demande, sur commande | adv | B2 | ḥasaba aṭ-ṭalab | - | يُحَضِّرُ الطَّبَّاخُ الطَّعَامَ حَسَبَ الطَّلَبِ. | Le cuisinier prépare les plats à la demande.
ar:liaison:bi-n-niyaba-an | بِالنِّيَابَةِ عَنْ | au nom de, de la part de | prep | B2 | bi-n-niyāba ʿan | - | تَكَلَّمَ الرَّئِيسُ بِالنِّيَابَةِ عَنِ الْجَمِيعِ. | Le président a parlé au nom de tous.
ar:liaison:ashwaiyya | عَشْوَائِيًّا | au hasard | adv | B2 | ʿashwāʾiyyā | - | اِخْتَارَ الْمُعَلِّمُ تِلْمِيذًا عَشْوَائِيًّا. | L'enseignant a choisi un élève au hasard.
ar:liaison:wirathiyya | وِرَاثِيًّا | génétiquement, par hérédité | adv | B2 | wirāthiyyā | - | تَنْتَقِلُ هٰذِهِ الصِّفَةُ وِرَاثِيًّا. | Ce trait se transmet par hérédité.
ar:liaison:duwaliyya | دُوَلِيًّا | internationalement | adv | B2 | duwaliyyā | - | الشَّرِكَةُ مَعْرُوفَةٌ دُوَلِيًّا. | L'entreprise est connue à l'échelle internationale.
ar:liaison:basariyya | بَصَرِيًّا | visuellement | adv | B2 | baṣariyyā | - | يَتَعَلَّمُ بَعْضُ الطُّلَّابِ بَصَرِيًّا. | Certains étudiants apprennent visuellement.
ar:liaison:gharba | غَرْبًا | vers l'ouest | adv | B2 | gharbā | - | سَارَتِ الْقَافِلَةُ غَرْبًا. | La caravane a marché vers l'ouest.
ar:liaison:bi-shakl-ghayr-tabii | بِشَكْلٍ غَيْرِ طَبِيعِيٍّ | anormalement | adv | B2 | bi-shakl ghayr ṭabīʿī | - | كَانَتِ الْحَرَارَةُ مُرْتَفِعَةً بِشَكْلٍ غَيْرِ طَبِيعِيٍّ. | La chaleur était anormalement élevée.
ar:liaison:bi-nashat | بِنَشَاطٍ | activement, avec entrain | adv | B2 | bi-nashāṭ | - | يُشَارِكُ أَخِي بِنَشَاطٍ فِي أَعْمَالِ الْحَيِّ. | Mon frère participe activement aux activités du quartier.
ar:liaison:bi-shakl-kaf | بِشَكْلٍ كَافٍ | suffisamment | adv | B2 | bi-shakl kāf | - | لَمْ يَنَمِ الطِّفْلُ بِشَكْلٍ كَافٍ. | L'enfant n'a pas dormi suffisamment.
ar:liaison:bi-ijab | بِإِعْجَابٍ | avec admiration | adv | B2 | bi-iʿjāb | - | نَظَرَ الطِّفْلُ إِلَى أَبِيهِ بِإِعْجَابٍ. | L'enfant a regardé son père avec admiration.
ar:liaison:bi-hanan | بِحَنَانٍ | affectueusement, avec tendresse | adv | B2 | bi-ḥanān | - | اِحْتَضَنَتِ الْأُمُّ طِفْلَهَا بِحَنَانٍ. | La mère a serré son enfant avec tendresse.
ar:liaison:bi-udwaniyya | بِعُدْوَانِيَّةٍ | agressivement | adv | B2 | bi-ʿudwāniyya | - | تَصَرَّفَ الْجَارُ بِعُدْوَانِيَّةٍ مَعَنَا. | Le voisin s'est comporté agressivement avec nous.
ar:liaison:bi-stimrar | بِاسْتِمْرَارٍ | constamment, sans cesse | adv | B2 | bi-stimrār | - | يُرَاجِعُ الطَّالِبُ دُرُوسَهُ بِاسْتِمْرَارٍ. | L'étudiant révise ses leçons constamment.
ar:liaison:an-kathab | عَنْ كَثَبٍ | de près | adv | B2 | ʿan kathab | - | شَاهَدْنَا الْمُبَارَاةَ عَنْ كَثَبٍ. | Nous avons suivi le match de près.
ar:liaison:harfiyya | حَرْفِيًّا | littéralement, mot à mot | adv | B2 | ḥarfiyyā | - | تَرْجَمَ الطَّالِبُ الْجُمْلَةَ حَرْفِيًّا. | L'étudiant a traduit la phrase littéralement.
ar:liaison:fi-makan-akhar | فِي مَكَانٍ آخَرَ | ailleurs | adv | B2 | fī makān ākhar | - | سَأَبْحَثُ عَنْهُ فِي مَكَانٍ آخَرَ. | Je le chercherai ailleurs.
ar:liaison:ala-hida | عَلَى حِدَةٍ | à part, séparément | adv | B2 | ʿalā ḥida | - | وَضَعْتُ كُلَّ نَوْعٍ عَلَى حِدَةٍ. | J'ai mis chaque sorte à part.
ar:liaison:furada | فُرَادَى | un à un, individuellement | adv | B2 | furādā | - | دَخَلَ الطُّلَّابُ إِلَى الْقَاعَةِ فُرَادَى. | Les étudiants sont entrés dans la salle un par un.
ar:liaison:bi-ihmal | بِإِهْمَالٍ | négligemment, avec négligence | adv | B2 | bi-ihmāl | - | كَتَبَ الْوَلَدُ وَاجِبَهُ بِإِهْمَالٍ. | Le garçon a écrit ses devoirs avec négligence.
ar:liaison:jasadiyya | جَسَدِيًّا | physiquement | adv | B2 | jasadiyyā | - | الْعَمَلُ فِي الْمَنْجَمِ مُتْعِبٌ جَسَدِيًّا. | Le travail à la mine est fatigant physiquement.
ar:liaison:dhihniyya | ذِهْنِيًّا | mentalement, intellectuellement | adv | B2 | dhihniyyā | - | كَانَ الطُّلَّابُ مُتْعَبِينَ ذِهْنِيًّا بَعْدَ الِامْتِحَانِ. | Les étudiants étaient fatigués mentalement après l'examen.
ar:liaison:atifiyya | عَاطِفِيًّا | affectivement, émotionnellement | adv | B2 | ʿāṭifiyyā | - | الطِّفْلُ مُتَعَلِّقٌ بِأُمِّهِ عَاطِفِيًّا. | L'enfant est attaché à sa mère affectivement.
ar:liaison:maliyya | مَالِيًّا | financièrement | adv | B2 | māliyyā | - | سَاعَدَنِي أَخِي مَالِيًّا. | Mon frère m'a aidé financièrement.
ar:liaison:qanuniyya | قَانُونِيًّا | légalement, juridiquement | adv | B2 | qānūniyyā | - | هٰذَا الْعَقْدُ صَحِيحٌ قَانُونِيًّا. | Ce contrat est valable légalement.
ar:liaison:taqniyya | تَقْنِيًّا | techniquement | adv | B2 | taqniyyā | - | الْمُشْكِلَةُ بَسِيطَةٌ تَقْنِيًّا. | Le problème est simple techniquement.
ar:liaison:bi-ishab | بِإِسْهَابٍ | longuement, en détail | adv | B2 | bi-ishāb | - | تَحَدَّثَ الْوَزِيرُ بِإِسْهَابٍ عَنِ الْمَشْرُوعِ. | Le ministre a parlé longuement du projet.
ar:liaison:bi-lahfa | بِلَهْفَةٍ | fébrilement, avec impatience | adv | B2 | bi-lahfa | - | اِنْتَظَرَ الْأَطْفَالُ الْعِيدَ بِلَهْفَةٍ. | Les enfants ont attendu l'Aïd avec impatience.
ar:liaison:bi-shakl-mudhish | بِشَكْلٍ مُدْهِشٍ | de façon étonnante, étonnamment | adv | B2 | bi-shakl mudhish | - | تَحَسَّنَتْ حَالَةُ الْمَرِيضِ بِشَكْلٍ مُدْهِشٍ. | L'état du malade s'est amélioré de façon étonnante.
ar:liaison:bi-shakl-munasib | بِشَكْلٍ مُنَاسِبٍ | de façon appropriée, convenablement | adv | B2 | bi-shakl munāsib | - | تَصَرَّفَ الضَّيْفُ بِشَكْلٍ مُنَاسِبٍ. | L'invité s'est comporté de façon appropriée.
ar:liaison:istinaiyya | اِصْطِنَاعِيًّا | artificiellement | adv | B2 | iṣṭināʿiyyā | - | يُنْتَجُ هٰذَا الْعِطْرُ اصْطِنَاعِيًّا فِي الْمَصْنَعِ. | Ce parfum est fabriqué artificiellement à l'usine.
ar:liaison:bi-intibah | بِانْتِبَاهٍ | attentivement, avec attention | adv | B2 | bi-intibāh | - | اِسْتَمَعَ الطُّلَّابُ إِلَى الْمُعَلِّمِ بِانْتِبَاهٍ. | Les élèves ont écouté le maître attentivement.
ar:liaison:bi-marara | بِمَرَارَةٍ | amèrement, avec amertume | adv | B2 | bi-marāra | - | بَكَى الطِّفْلُ بِمَرَارَةٍ عَلَى لُعْبَتِهِ الضَّائِعَةِ. | L'enfant a pleuré amèrement sur son jouet perdu.
ar:liaison:bi-tafawwuq | بِتَفَوُّقٍ | brillamment, avec distinction | adv | B2 | bi-tafawwuq | - | نَجَحَ الطَّالِبُ فِي الِامْتِحَانِ بِتَفَوُّقٍ. | L'étudiant a réussi l'examen brillamment.
ar:liaison:ijmala | إِجْمَالًا | globalement, en gros | adv | B2 | ijmālā | - | كَانَ الْعَرْضُ جَيِّدًا إِجْمَالًا. | Le spectacle était bon dans l'ensemble.
ar:liaison:bi-bahja | بِبَهْجَةٍ | joyeusement, gaiement | adv | B2 | bi-bahja | - | لَعِبَ الْأَطْفَالُ فِي الْحَدِيقَةِ بِبَهْجَةٍ. | Les enfants ont joué joyeusement dans le jardin.
ar:liaison:bi-raha | بِرَاحَةٍ | confortablement, à l'aise | adv | B2 | bi-rāḥa | - | جَلَسَ الضَّيْفُ بِرَاحَةٍ عَلَى الْأَرِيكَةِ. | L'invité s'est assis confortablement sur le canapé.
ar:liaison:bi-thiqa | بِثِقَةٍ | avec assurance, avec confiance | adv | B2 | bi-thiqa | - | تَكَلَّمَ الطَّالِبُ أَمَامَ الْجُمْهُورِ بِثِقَةٍ. | L'étudiant a parlé devant le public avec assurance.
ar:liaison:bi-shakl-kabir | بِشَكْلٍ كَبِيرٍ | considérablement, largement | adv | B2 | bi-shakl kabīr | - | اِرْتَفَعَتِ الْأَسْعَارُ بِشَكْلٍ كَبِيرٍ هٰذَا الْعَامَ. | Les prix ont considérablement augmenté cette année.
ar:liaison:bi-shakl-malhuz | بِشَكْلٍ مَلْحُوظٍ | nettement, de façon notable | adv | B2 | bi-shakl malḥūẓ | - | اِنْخَفَضَتْ دَرَجَاتُ الْحَرَارَةِ بِشَكْلٍ مَلْحُوظٍ. | Les températures ont nettement baissé.
ar:liaison:bi-tariqa-ibdaiyya | بِطَرِيقَةٍ إِبْدَاعِيَّةٍ | de façon créative | adv | B2 | bi-ṭarīqa ibdāʿiyya | - | حَلَّ الْمُهَنْدِسُ الْمُشْكِلَةَ بِطَرِيقَةٍ إِبْدَاعِيَّةٍ. | L'ingénieur a résolu le problème de façon créative.
ar:liaison:bi-qaswa | بِقَسْوَةٍ | cruellement, durement | adv | B2 | bi-qaswa | - | عَامَلَ الْقَائِدُ الْجُنُودَ بِقَسْوَةٍ. | Le chef a traité les soldats durement.
ar:liaison:thaqafiyya | ثَقَافِيًّا | culturellement | adv | B2 | thaqāfiyyā | - | تَتَنَوَّعُ الْبِلَادُ الْعَرَبِيَّةُ ثَقَافِيًّا. | Les pays arabes sont variés sur le plan culturel.
ar:liaison:bi-rifq | بِرِفْقٍ | avec douceur, délicatement | adv | B2 | bi-rifq | - | حَمَلَتِ الْأُمُّ الطِّفْلَ بِرِفْقٍ. | La mère a porté l'enfant avec douceur.
ar:liaison:bi-mawadda | بِمَوَدَّةٍ | affectueusement, avec affection | adv | B2 | bi-mawadda | - | اِسْتَقْبَلَنَا الْجَارُ بِمَوَدَّةٍ. | Le voisin nous a accueillis avec affection.
ar:liaison:bi-kathafa | بِكَثَافَةٍ | densément, de façon dense | adv | B2 | bi-kathāfa | - | تَنْمُو الْأَشْجَارُ بِكَثَافَةٍ فِي هٰذِهِ الْغَابَةِ. | Les arbres poussent densément dans cette forêt.
ar:liaison:bi-yas | بِيَأْسٍ | désespérément, avec désespoir | adv | B2 | bi-yaʾs | - | حَاوَلَ الْغَرِيقُ بِيَأْسٍ أَنْ يَصِلَ إِلَى الشَّاطِئِ. | L'homme en train de se noyer a essayé désespérément d'atteindre le rivage.
ar:liaison:bi-shaghaf | بِشَغَفٍ | avec passion, avidement | adv | B2 | bi-shaghaf | - | قَرَأَ الطِّفْلُ الْقِصَّةَ بِشَغَفٍ. | L'enfant a lu l'histoire avec passion.
ar:liaison:sharqa | شَرْقًا | vers l'est | adv | B2 | sharqā | - | سَارَتِ الْقَافِلَةُ شَرْقًا نَحْوَ الْوَاحَةِ. | La caravane a marché vers l'est en direction de l'oasis.
ar:liaison:shamala | شَمَالًا | vers le nord | adv | B2 | shamālā | - | طَارَتِ الطُّيُورُ شَمَالًا فِي الرَّبِيعِ. | Les oiseaux ont volé vers le nord au printemps.
ar:liaison:januba | جَنُوبًا | vers le sud | adv | B2 | janūbā | - | تَتَّجِهُ السَّيَّارَةُ جَنُوبًا نَحْوَ الصَّحْرَاءِ. | La voiture se dirige vers le sud, vers le désert.
ar:liaison:biiyya | بِيئِيًّا | sur le plan écologique, écologiquement | adv | B2 | bīʾiyyā | - | هٰذَا الْمَصْنَعُ آمِنٌ بِيئِيًّا. | Cette usine est sûre sur le plan écologique.
ar:liaison:ilikturuniyya | إِلِكْتُرُونِيًّا | électroniquement | adv | B2 | ilikturūniyyā | - | يُمْكِنُكَ دَفْعُ الْفَاتُورَةِ إِلِكْتُرُونِيًّا. | Tu peux payer la facture électroniquement.
ar:liaison:bi-anaqa | بِأَنَاقَةٍ | élégamment, avec élégance | adv | B2 | bi-anāqa | - | يَلْبَسُ جَدِّي بِأَنَاقَةٍ دَائِمًا. | Mon grand-père s'habille toujours avec élégance.
ar:liaison:istithnaiyya | اِسْتِثْنَائِيًّا | exceptionnellement | adv | B2 | istithnāʾiyyā | - | كَانَ هٰذَا الشِّتَاءُ بَارِدًا اسْتِثْنَائِيًّا. | Cet hiver a été exceptionnellement froid.
ar:liaison:hasriyya | حَصْرِيًّا | exclusivement, en exclusivité | adv | B2 | ḥaṣriyyā | - | تُبَثُّ هٰذِهِ الْمُقَابَلَةُ حَصْرِيًّا عَلَى قَنَاتِنَا. | Cet entretien est diffusé en exclusivité sur notre chaîne.
ar:liaison:bi-diqqa | بِدِقَّةٍ | avec précision, minutieusement | adv | B2 | bi-diqqa | - | قَاسَ النَّجَّارُ الْخَشَبَ بِدِقَّةٍ. | Le menuisier a mesuré le bois avec précision.
ar:liaison:bi-muruna | بِمُرُونَةٍ | avec souplesse, de façon flexible | adv | B2 | bi-murūna | - | تَتَعَامَلُ الشَّرِكَةُ مَعَ الْعُمَلَاءِ بِمُرُونَةٍ. | L'entreprise traite ses clients avec souplesse.
ar:liaison:bi-ghaba | بِغَبَاءٍ | bêtement, stupidement | adv | B2 | bi-ghabāʾ | - | تَصَرَّفْتُ بِغَبَاءٍ حِينَ صَدَّقْتُهُ. | J'ai agi bêtement quand je l'ai cru.
ar:liaison:bi-sakha | بِسَخَاءٍ | généreusement | adv | B2 | bi-sakhāʾ | - | تَبَرَّعَ التَّاجِرُ بِسَخَاءٍ لِلْمَسْجِدِ. | Le commerçant a donné généreusement à la mosquée.
ar:liaison:bi-sidq | بِصِدْقٍ | sincèrement, honnêtement | adv | B2 | bi-ṣidq | - | أَجَابَ الشَّاهِدُ بِصِدْقٍ. | Le témoin a répondu honnêtement.
ar:liaison:bi-ikhlas | بِإِخْلَاصٍ | avec dévouement, avec loyauté | adv | B2 | bi-ikhlāṣ | - | يَعْمَلُ الْمُعَلِّمُ بِإِخْلَاصٍ. | Le maître travaille avec dévouement.
ar:liaison:alamiyya | عَالَمِيًّا | mondialement, à l'échelle mondiale | adv | B2 | ʿālamiyyā | - | يُعْرَفُ هٰذَا الْمُنْتَجُ عَالَمِيًّا. | Ce produit est connu dans le monde entier.
ar:liaison:bi-ajala | بِعَجَلَةٍ | à la hâte, en hâte | adv | B2 | bi-ʿajala | - | كَتَبَ الطَّالِبُ الْجَوَابَ بِعَجَلَةٍ. | L'élève a écrit la réponse à la hâte.
ar:liaison:bi-farigh-as-sabr | بِفَارِغِ الصَّبْرِ | avec impatience | adv | B2 | bi-fārigh aṣ-ṣabr | - | نَنْتَظِرُ وُصُولَ جَدِّي بِفَارِغِ الصَّبْرِ. | Nous attendons l'arrivée de mon grand-père avec impatience.
ar:liaison:bi-waqaha | بِوَقَاحَةٍ | avec impolitesse, insolemment | adv | B2 | bi-waqāḥa | - | رَدَّ الْوَلَدُ عَلَى مُعَلِّمِهِ بِوَقَاحَةٍ. | Le garçon a répondu à son maître avec insolence.
ar:liaison:bi-shakl-mustaqill | بِشَكْلٍ مُسْتَقِلٍّ | de façon indépendante | adv | B2 | bi-shakl mustaqill | - | تَعْمَلُ كُلُّ لَجْنَةٍ بِشَكْلٍ مُسْتَقِلٍّ. | Chaque commission travaille de façon indépendante.
ar:liaison:bi-baraa | بِبَرَاءَةٍ | innocemment, avec innocence | adv | B2 | bi-barāʾa | - | اِبْتَسَمَ الطِّفْلُ بِبَرَاءَةٍ. | L'enfant a souri innocemment.
ar:liaison:bi-tahakkum | بِتَهَكُّمٍ | d'un ton sarcastique, ironiquement | adv | B2 | bi-tahakkum | - | قَالَ الْأُسْتَاذُ ذٰلِكَ بِتَهَكُّمٍ. | Le professeur a dit cela d'un ton sarcastique.
ar:liaison:bi-fariq-dail | بِفَارِقٍ ضَئِيلٍ | de justesse, de peu | adv | B2 | bi-fāriq ḍaʾīl | - | فَازَ فَرِيقُنَا بِفَارِقٍ ضَئِيلٍ. | Notre équipe a gagné de justesse.
ar:liaison:bi-d-darura | بِالضَّرُورَةِ | nécessairement, forcément | adv | B2 | bi-ḍ-ḍarūra | - | لَيْسَ كُلُّ غَنِيٍّ سَعِيدًا بِالضَّرُورَةِ. | Tout riche n'est pas forcément heureux.
ar:liaison:salba | سَلْبًا | négativement | adv | B2 | salbā | - | يُؤَثِّرُ السَّهَرُ سَلْبًا عَلَى الصِّحَّةِ. | Veiller tard agit négativement sur la santé.
ar:liaison:ilawa-ala-dhalik | عِلَاوَةً عَلَى ذٰلِكَ | de plus, en outre | adv | B2 | ʿilāwa ʿalā dhālik | - | الْمَطْعَمُ رَخِيصٌ، عِلَاوَةً عَلَى ذٰلِكَ هُوَ قَرِيبٌ. | Le restaurant est bon marché ; de plus, il est proche.
ar:liaison:nazara-li | نَظَرًا لِ | en raison de, vu | prep | B2 | naẓarā li | - | أُلْغِيَتِ الرِّحْلَةُ نَظَرًا لِسُوءِ الطَّقْسِ. | Le voyage a été annulé en raison du mauvais temps.
ar:liaison:bi-n-nazar-ila | بِالنَّظَرِ إِلَى | étant donné, eu égard à | prep | B2 | bi-n-naẓar ilā | - | بِالنَّظَرِ إِلَى عُمْرِهِ، هُوَ نَشِيطٌ جِدًّا. | Vu son âge, il est très actif.
ar:liaison:fi-l-muqabil | فِي الْمُقَابِلِ | en revanche, en contrepartie | adv | B2 | fī l-muqābil | - | الْبَيْتُ صَغِيرٌ، وَفِي الْمُقَابِلِ سِعْرُهُ مُنَاسِبٌ. | La maison est petite ; en revanche, son prix est raisonnable.
ar:liaison:ala-aks | عَلَى عَكْسِ | contrairement à, à l'inverse de | prep | B2 | ʿalā ʿaks | - | عَلَى عَكْسِ أَخِيهِ، هُوَ يُحِبُّ الْقِرَاءَةَ. | Contrairement à son frère, il aime la lecture.
ar:liaison:fi-l-khulasa | فِي الْخُلَاصَةِ | en résumé, en somme | expr | B2 | fī l-khulāṣa | - | فِي الْخُلَاصَةِ، الْمَشْرُوعُ نَاجِحٌ. | En résumé, le projet est réussi.
ar:liaison:ka-qaida-amma | كَقَاعِدَةٍ عَامَّةٍ | en règle générale | expr | B2 | ka-qāʿida ʿāmma | - | كَقَاعِدَةٍ عَامَّةٍ، نَنَامُ مُبَكِّرًا. | En règle générale, nous nous couchons tôt.
ar:liaison:min-hayth | مِنْ حَيْثُ | du point de vue de, sur le plan de | prep | B2 | min ḥayth | - | هٰذَا الْمَنْزِلُ جَيِّدٌ مِنْ حَيْثُ الْمَوْقِعِ. | Cette maison est bonne du point de vue de l'emplacement.
ar:liaison:ila-hadd-ma | إِلَى حَدٍّ مَا | dans une certaine mesure | expr | B2 | ilā ḥadd mā | - | هُوَ صَادِقٌ إِلَى حَدٍّ مَا. | Il est sincère dans une certaine mesure.
ar:liaison:in-sahha-t-tabir | إِنْ صَحَّ التَّعْبِيرُ | pour ainsi dire | expr | B2 | in ṣaḥḥa t-taʿbīr | - | هُوَ، إِنْ صَحَّ التَّعْبِيرُ، أَبُو الْفَرِيقِ. | Il est, pour ainsi dire, le père de l'équipe.
ar:liaison:fi-ahsan-al-ahwal | فِي أَحْسَنِ الْأَحْوَالِ | au mieux | adv | B2 | fī aḥsan al-aḥwāl | - | سَنَصِلُ فِي أَحْسَنِ الْأَحْوَالِ عِنْدَ الظُّهْرِ. | Nous arriverons au mieux à midi.
ar:liaison:fi-aswa-al-ahwal | فِي أَسْوَأِ الْأَحْوَالِ | au pire | adv | B2 | fī aswaʾ al-aḥwāl | - | فِي أَسْوَأِ الْأَحْوَالِ، سَنَعُودُ غَدًا. | Au pire, nous reviendrons demain.
ar:liaison:bi-dawrih | بِدَوْرِهِ | à son tour | adv | B2 | bi-dawrih | - | سَاعَدَ أَحْمَدُ خَالِدًا، فَسَاعَدَ خَالِدٌ أَخَاهُ بِدَوْرِهِ. | Ahmad a aidé Khalid, et Khalid a aidé son frère à son tour.
ar:liaison:radda-ala | رَدًّا عَلَى | en réponse à | prep | B2 | raddā ʿalā | - | كَتَبَ الْوَزِيرُ بَيَانًا رَدًّا عَلَى الْأَسْئِلَةِ. | Le ministre a écrit un communiqué en réponse aux questions.
ar:liaison:fi-halat | فِي حَالَةِ | en cas de, dans le cas de | prep | B2 | fī ḥālat | - | اِتَّصِلْ بِي فِي حَالَةِ الطَّوَارِئِ. | Appelle-moi en cas d'urgence.
ar:liaison:bi-sarama | بِصَرَامَةٍ | strictement, avec rigueur | adv | B2 | bi-ṣarāma | - | يُطَبِّقُ الْمُدِيرُ الْقَوَانِينَ بِصَرَامَةٍ. | Le directeur applique les règlements avec rigueur.
ar:liaison:bi-inad | بِعِنَادٍ | obstinément, avec entêtement | adv | B2 | bi-ʿinād | - | رَفَضَ الطِّفْلُ أَنْ يَأْكُلَ بِعِنَادٍ. | L'enfant a refusé obstinément de manger.
ar:liaison:bi-riba | بِرِيبَةٍ | avec méfiance, avec suspicion | adv | B2 | bi-rība | - | نَظَرَ الْحَارِسُ إِلَى الْغَرِيبِ بِرِيبَةٍ. | Le gardien a regardé l'inconnu avec méfiance.
ar:liaison:muaqqata | مُؤَقَّتًا | temporairement | adv | B2 | muʾaqqatā | - | أُغْلِقَ الطَّرِيقُ مُؤَقَّتًا. | La route a été fermée temporairement.
ar:liaison:bi-shakl-ajil | بِشَكْلٍ عَاجِلٍ | d'urgence, de toute urgence | adv | B2 | bi-shakl ʿājil | - | يَحْتَاجُ الْمَرِيضُ إِلَى دَوَاءٍ بِشَكْلٍ عَاجِلٍ. | Le malade a besoin d'un médicament d'urgence.
ar:liaison:shafawiyya | شَفَوِيًّا | oralement, de vive voix | adv | B2 | shafawiyyā | - | أَبْلَغَنِي الْمُدِيرُ بِالْقَرَارِ شَفَوِيًّا. | Le directeur m'a informé de la décision oralement.
ar:liaison:bi-daf | بِضَعْفٍ | faiblement, d'une voix faible | adv | B2 | bi-ḍaʿf | - | تَكَلَّمَ الْمَرِيضُ بِضَعْفٍ. | Le malade a parlé faiblement.
ar:liaison:an-tib-khatir | عَنْ طِيبِ خَاطِرٍ | de bon cœur, de bon gré | adv | B2 | ʿan ṭīb khāṭir | - | سَاعَدَنَا الْجِيرَانُ عَنْ طِيبِ خَاطِرٍ. | Les voisins nous ont aidés de bon cœur.
ar:liaison:zulma | ظُلْمًا | à tort, injustement | adv | B2 | ẓulmā | - | اُتُّهِمَ الرَّجُلُ ظُلْمًا بِالسَّرِقَةِ. | L'homme a été accusé de vol à tort.
ar:liaison:fi-muntasaf-at-tariq | فِي مُنْتَصَفِ الطَّرِيقِ | à mi-chemin | adv | B2 | fī muntaṣaf aṭ-ṭarīq | - | تَوَقَّفْنَا لِلرَّاحَةِ فِي مُنْتَصَفِ الطَّرِيقِ. | Nous nous sommes arrêtés pour nous reposer à mi-chemin.
ar:liaison:hatma | حَتْمًا | forcément, inévitablement | adv | B2 | ḥatmā | - | سَيَنْجَحُ حَتْمًا مَنْ يَجْتَهِدُ. | Celui qui s'applique réussira forcément.
ar:liaison:bi-ttijah-aqarib-as-saa | بِاتِّجَاهِ عَقَارِبِ السَّاعَةِ | dans le sens des aiguilles d'une montre | adv | B2 | bi-ttijāh ʿaqārib as-sāʿa | - | أَدِرِ الْمِفْتَاحَ بِاتِّجَاهِ عَقَارِبِ السَّاعَةِ. | Tourne la clé dans le sens des aiguilles d'une montre.
ar:liaison:aksa-ttijah-aqarib-as-saa | عَكْسَ اتِّجَاهِ عَقَارِبِ السَّاعَةِ | dans le sens inverse des aiguilles d'une montre | adv | B2 | ʿaksa ttijāh ʿaqārib as-sāʿa | - | أَدِرِ الْغِطَاءَ عَكْسَ اتِّجَاهِ عَقَارِبِ السَّاعَةِ. | Tourne le couvercle dans le sens inverse des aiguilles d'une montre.
ar:liaison:bi-kafaa | بِكَفَاءَةٍ | avec compétence, efficacement | adv | B2 | bi-kafāʾa | - | تُدِيرُ الْمُهَنْدِسَةُ الْفَرِيقَ بِكَفَاءَةٍ. | L'ingénieure dirige l'équipe avec compétence.
ar:liaison:jadhriyya | جَذْرِيًّا | radicalement | adv | B2 | jadhriyyā | - | تَغَيَّرَتِ الْحَيَاةُ فِي الْمَدِينَةِ جَذْرِيًّا. | La vie en ville a radicalement changé.
ar:liaison:nafsiyya | نَفْسِيًّا | psychologiquement, moralement | adv | B2 | nafsiyyā | - | كَانَ الْفَرِيقُ مُسْتَعِدًّا نَفْسِيًّا لِلْمُبَارَاةِ. | L'équipe était prête psychologiquement pour le match.
ar:liaison:akthara-mina-l-lazim | أَكْثَرَ مِنَ اللَّازِمِ | trop, plus que nécessaire | adv | B2 | akthara mina l-lāzim | - | تَكَلَّمَ أَكْثَرَ مِنَ اللَّازِمِ. | Il a parlé plus que nécessaire.
ar:liaison:bi-shakl-lafit | بِشَكْلٍ لَافِتٍ | de façon remarquable, de façon frappante | adv | B2 | bi-shakl lāfit | - | تَحَسَّنَ مُسْتَوَاهُ بِشَكْلٍ لَافِتٍ. | Son niveau s'est amélioré de façon frappante.
ar:liaison:bi-haqq | بِحَقٍّ | à juste titre | adv | B2 | bi-ḥaqq | - | اِفْتَخَرَ بِهِ أَهْلُهُ بِحَقٍّ. | Sa famille était fière de lui à juste titre.
ar:liaison:bi-baraa-2 | بِبَرَاعَةٍ | habilement, avec brio | adv | B2 | bi-barāʿa | - | عَزَفَ الْمُوسِيقِيُّ عَلَى الْعُودِ بِبَرَاعَةٍ. | Le musicien a joué du luth avec brio.
ar:liaison:bi-shakl-naqdi | بِشَكْلٍ نَقْدِيٍّ | de façon critique | adv | B2 | bi-shakl naqdī | - | قَرَأَ الطَّالِبُ النَّصَّ بِشَكْلٍ نَقْدِيٍّ. | L'étudiant a lu le texte de façon critique.
ar:liaison:abadiyya | أَبَدِيًّا | éternellement | adv | B2 | abadiyyā | - | سَيَبْقَى اسْمُهُ مَحْفُورًا فِي الذَّاكِرَةِ أَبَدِيًّا. | Son nom restera gravé éternellement dans la mémoire.
ar:liaison:bi-shakl-ghayr-adi | بِشَكْلٍ غَيْرِ عَادِيٍّ | de façon extraordinaire, de façon inhabituelle | adv | B2 | bi-shakl ghayr ʿādī | - | كَانَ الطَّقْسُ دَافِئًا بِشَكْلٍ غَيْرِ عَادِيٍّ. | Le temps était d'une douceur inhabituelle.
ar:liaison:bi-junun | بِجُنُونٍ | frénétiquement, comme un fou | adv | B2 | bi-junūn | - | رَكَضَ الْأَوْلَادُ بِجُنُونٍ نَحْوَ الْبَابِ. | Les enfants ont couru frénétiquement vers la porte.
ar:liaison:bi-shakl-hail | بِشَكْلٍ هَائِلٍ | énormément, de façon colossale | adv | B2 | bi-shakl hāʾil | - | نَمَتِ الْمَدِينَةُ بِشَكْلٍ هَائِلٍ. | La ville a énormément grandi.
ar:liaison:bi-shakl-ghayr-laiq | بِشَكْلٍ غَيْرِ لَائِقٍ | de façon inconvenante | adv | B2 | bi-shakl ghayr lāʾiq | - | تَصَرَّفَ الضَّيْفُ بِشَكْلٍ غَيْرِ لَائِقٍ. | L'invité s'est comporté de façon inconvenante.
ar:liaison:ila-hadd-maqul | إِلَى حَدٍّ مَعْقُولٍ | raisonnablement, dans une mesure raisonnable | adv | B2 | ilā ḥadd maʿqūl | - | الْأَسْعَارُ مُنَاسِبَةٌ إِلَى حَدٍّ مَعْقُولٍ. | Les prix sont acceptables, dans une mesure raisonnable.
ar:liaison:bi-hidda | بِحِدَّةٍ | brusquement, sèchement | adv | B2 | bi-ḥidda | - | رَدَّ الْمُدِيرُ بِحِدَّةٍ عَلَى السُّؤَالِ. | Le directeur a répondu sèchement à la question.
ar:liaison:bi-shakl-ghayr-murih | بِشَكْلٍ غَيْرِ مُرِيحٍ | de façon inconfortable | adv | B2 | bi-shakl ghayr murīḥ | - | جَلَسَ الْمُسَافِرُ بِشَكْلٍ غَيْرِ مُرِيحٍ. | Le voyageur s'est assis de façon inconfortable.
ar:liaison:bi-shakl-zahir | بِشَكْلٍ ظَاهِرٍ | visiblement, de façon visible | adv | B2 | bi-shakl ẓāhir | - | كَانَ الطِّفْلُ حَزِينًا بِشَكْلٍ ظَاهِرٍ. | L'enfant était visiblement triste.
ar:liaison:bi-shakl-fazi | بِشَكْلٍ فَظِيعٍ | horriblement, de façon affreuse | adv | B2 | bi-shakl faẓīʿ | - | تَأَذَّى الْعَامِلُ بِشَكْلٍ فَظِيعٍ فِي الْحَادِثِ. | L'ouvrier a été horriblement blessé dans l'accident.
ar:liaison:nuzula | نُزُولًا | en descendant | adv | B2 | nuzūlā | - | مَشَيْنَا نُزُولًا نَحْوَ الْوَادِي. | Nous avons marché en descendant vers la vallée.
ar:liaison:suuda | صُعُودًا | en montant | adv | B2 | ṣuʿūdā | - | رَكَضَ الْعَدَّاءُ صُعُودًا نَحْوَ الْقِمَّةِ. | Le coureur a couru en montée vers le sommet.
ar:liaison:haythu-inna | حَيْثُ إِنَّ | étant donné que, attendu que | conj | B2 | ḥaythu inna | - | حَيْثُ إِنَّ الْوَقْتَ ضَيِّقٌ، سَنَبْدَأُ الْآنَ. | Étant donné que le temps presse, nous commençons maintenant.
ar:liaison:li-hadha-l-gharad | لِهٰذَا الْغَرَضِ | dans ce but, à cet effet | expr | B2 | li-hādhā l-gharaḍ | - | بُنِيَتْ هٰذِهِ الْقَاعَةُ لِهٰذَا الْغَرَضِ. | Cette salle a été construite à cet effet.
ar:liaison:wa-akhira-wa-laysa-akhira | وَأَخِيرًا وَلَيْسَ آخِرًا | enfin, et non des moindres | expr | B2 | wa-akhīrā wa-laysa ākhirā | - | وَأَخِيرًا وَلَيْسَ آخِرًا، أَشْكُرُ أُسْرَتِي. | Enfin, et non des moindres, je remercie ma famille.
ar:liaison:zid-ala-dhalik | زِدْ عَلَى ذٰلِكَ | qui plus est, ajoute à cela | expr | B2 | zid ʿalā dhālik | - | زِدْ عَلَى ذٰلِكَ أَنَّهُ كَرِيمٌ. | Qui plus est, il est généreux.
ar:liaison:bi-shakl-mudaaf | بِشَكْلٍ مُضَاعَفٍ | doublement, au double | adv | B2 | bi-shakl muḍāʿaf | - | زَادَ الطَّلَبُ بِشَكْلٍ مُضَاعَفٍ. | La demande a augmenté au double.
ar:liaison:bi-la-tafkir | بِلَا تَفْكِيرٍ | sans réfléchir, sans y penser | adv | B2 | bi-lā tafkīr | - | لَا تَثِقْ بِالنَّاسِ بِلَا تَفْكِيرٍ. | Ne fais pas confiance aux gens sans réfléchir.
ar:liaison:fi-l-waqt-al-munasib | فِي الْوَقْتِ الْمُنَاسِبِ | au bon moment, opportunément | adv | B2 | fī l-waqt al-munāsib | - | وَصَلَتْ سَيَّارَةُ الْإِسْعَافِ فِي الْوَقْتِ الْمُنَاسِبِ. | L'ambulance est arrivée au bon moment.
ar:liaison:mina-sh-shai-anna | مِنَ الشَّائِعِ أَنَّ | il est courant de penser que | expr | B2 | mina sh-shāʾiʿ anna | - | مِنَ الشَّائِعِ أَنَّ الْقَهْوَةَ تُنَشِّطُ الْجِسْمَ. | On pense couramment que le café stimule le corps.
ar:liaison:hasra | حَصْرًا | exclusivement, uniquement | adv | C1 | ḥaṣrā | - | هٰذَا الْمَوْقِفُ مُخَصَّصٌ لِلزَّبَائِنِ حَصْرًا. | Ce parking est réservé exclusivement aux clients.
ar:liaison:ila-hadd-kabir | إِلَى حَدٍّ كَبِيرٍ | dans une large mesure, en grande partie | adv | C1 | ilā ḥadd kabīr | - | نَجَحَ الْمَشْرُوعُ إِلَى حَدٍّ كَبِيرٍ. | Le projet a réussi en grande partie.
ar:liaison:wa-illa | وَإِلَّا | sinon, autrement | conj | C1 | wa-illā | - | اِدْرُسْ وَإِلَّا رَسَبْتَ. | Étudie, sinon tu échoueras.
ar:liaison:jamaiyya | جَمَاعِيًّا | collectivement | adv | C1 | jamāʿiyyā | - | اِتَّخَذَ الْأَعْضَاءُ الْقَرَارَ جَمَاعِيًّا. | Les membres ont pris la décision collectivement.
ar:liaison:ijtimaiyya | اِجْتِمَاعِيًّا | socialement | adv | C1 | ijtimāʿiyyā | - | هُوَ شَخْصٌ نَشِيطٌ اِجْتِمَاعِيًّا. | C'est quelqu'un d'actif socialement.
ar:liaison:ruhiyya | رُوحِيًّا | spirituellement | adv | C1 | rūḥiyyā | - | يَنْمُو الْإِنْسَانُ رُوحِيًّا بِالْعِبَادَةِ. | L'être humain grandit spirituellement par l'adoration.
ar:liaison:qabl-al-awan | قَبْلَ الْأَوَانِ | avant l'heure, prématurément | adv | C1 | qabl al-awān | - | وُلِدَ الطِّفْلُ قَبْلَ الْأَوَانِ. | L'enfant est né prématurément.
ar:liaison:bi-la-musaada | بِلَا مُسَاعَدَةٍ | sans aide | adv | C1 | bi-lā musāʿada | - | أَنْجَزَ الطِّفْلُ الْوَاجِبَ بِلَا مُسَاعَدَةٍ. | L'enfant a fait ses devoirs sans aide.
ar:liaison:bi-la-tawaqquf | بِلَا تَوَقُّفٍ | sans arrêt, sans cesse | adv | C1 | bi-lā tawaqquf | - | نَزَلَ الْمَطَرُ بِلَا تَوَقُّفٍ. | Il a plu sans arrêt.
ar:liaison:ala-ghirar | عَلَى غِرَارِ | à l'instar de, à la manière de | prep | C1 | ʿalā ghirār | - | بَنَى مَسْجِدًا عَلَى غِرَارِ الْمَسَاجِدِ الْقَدِيمَةِ. | Il a construit une mosquée sur le modèle des anciennes mosquées.
ar:liaison:bi-l-munasaba | بِالْمُنَاسَبَةِ | au fait, à propos | adv | C1 | bi-l-munāsaba | - | بِالْمُنَاسَبَةِ، هَلْ رَأَيْتَ أَخِي الْيَوْمَ؟ | Au fait, as-tu vu mon frère aujourd'hui ?
ar:liaison:bi-daraja-aqall | بِدَرَجَةٍ أَقَلَّ | dans une moindre mesure | expr | C1 | bi-daraja aqall | - | يُحِبُّ الشَّايَ، وَالْقَهْوَةَ بِدَرَجَةٍ أَقَلَّ. | Il aime le thé, et le café dans une moindre mesure.
ar:liaison:fima-bad | فِيمَا بَعْدُ | par la suite, plus tard | adv | C1 | fīmā baʿd | - | سَنَتَحَدَّثُ عَنِ الْأَمْرِ فِيمَا بَعْدُ. | Nous parlerons de cette affaire plus tard.
ar:liaison:mina-l-muhtamal | مِنَ الْمُحْتَمَلِ | il est probable que | expr | C1 | mina l-muḥtamal | - | مِنَ الْمُحْتَمَلِ أَنْ يَتَأَخَّرَ الْقِطَارُ. | Il est probable que le train aura du retard.
ar:liaison:jarra | جَرَّاءَ | à cause de, par suite de | prep | C1 | jarrāʾ | - | تَضَرَّرَتِ الْمَحَاصِيلُ جَرَّاءَ الْجَفَافِ. | Les récoltes ont souffert à cause de la sécheresse.
ar:liaison:fi-daw | فِي ضَوْءِ | à la lumière de, compte tenu de | prep | C1 | fī ḍawʾ | - | غَيَّرَ الْمُدِيرُ خُطَّتَهُ فِي ضَوْءِ النَّتَائِجِ. | Le directeur a changé son plan à la lumière des résultats.
ar:liaison:fadla-an-dhalik | فَضْلًا عَنْ ذٰلِكَ | de surcroît, par ailleurs | adv | C1 | faḍlā ʿan dhālik | - | تَكَلَّمَ بِطَلَاقَةٍ، فَضْلًا عَنْ ذٰلِكَ كَانَ مُقْنِعًا. | Il a parlé avec aisance ; en outre, il était convaincant.
ar:liaison:wa-bi-dhalik | وَبِذٰلِكَ | et ainsi, de ce fait | adv | C1 | wa-bi-dhālik | - | أَنْهَى دِرَاسَتَهُ وَبِذٰلِكَ تَخَرَّجَ مِنَ الْجَامِعَةِ. | Il a fini ses études et ainsi il a obtenu son diplôme.
ar:liaison:bi-la-shakk | بِلَا شَكٍّ | sans aucun doute | adv | C1 | bi-lā shakk | - | هُوَ بِلَا شَكٍّ أَذْكَى طَالِبٍ فِي الصَّفِّ. | Il est sans aucun doute l'élève le plus intelligent de la classe.
ar:liaison:la-iradiyya | لَا إِرَادِيًّا | involontairement | adv | C1 | lā irādiyyā | - | ضَحِكَ الْوَلَدُ لَا إِرَادِيًّا. | Le garçon a ri involontairement.
ar:liaison:bi-shakl-mawthuq | بِشَكْلٍ مَوْثُوقٍ | de façon fiable | adv | C1 | bi-shakl mawthūq | - | يَعْمَلُ هٰذَا الْجِهَازُ بِشَكْلٍ مَوْثُوقٍ. | Cet appareil fonctionne de façon fiable.
ar:liaison:ala-madad | عَلَى مَضَضٍ | à contrecœur | adv | C1 | ʿalā maḍaḍ | - | وَافَقَ الْأَبُ عَلَى مَضَضٍ. | Le père a accepté à contrecœur.
ar:liaison:ijaba | إِيجَابًا | positivement, favorablement | adv | C1 | ījābā | - | تُؤَثِّرُ الرِّيَاضَةُ إِيجَابًا عَلَى الْمِزَاجِ. | Le sport agit positivement sur l'humeur.
ar:liaison:bi-saraha | بِصَرَاحَةٍ | franchement, en toute franchise | adv | C1 | bi-ṣarāḥa | - | بِصَرَاحَةٍ، لَمْ يُعْجِبْنِي الْمَطْعَمُ. | Franchement, le restaurant ne m'a pas plu.
ar:liaison:bi-shakl-mustadam | بِشَكْلٍ مُسْتَدَامٍ | de façon durable | adv | C1 | bi-shakl mustadām | - | يَجِبُ أَنْ نَسْتَخْدِمَ الْمَوَارِدَ بِشَكْلٍ مُسْتَدَامٍ. | Nous devons utiliser les ressources de façon durable.
ar:liaison:bi-l-hads | بِالْحَدْسِ | par intuition, intuitivement | adv | C1 | bi-l-ḥads | - | عَرَفَ الطَّبِيبُ الْجَوَابَ بِالْحَدْسِ. | Le médecin a trouvé la réponse par intuition.
ar:liaison:bi-sadhaja | بِسَذَاجَةٍ | naïvement | adv | C1 | bi-sadhāja | - | صَدَّقَ الصَّبِيُّ الْقِصَّةَ بِسَذَاجَةٍ. | Le garçon a cru l'histoire naïvement.
ar:liaison:tijariyya | تِجَارِيًّا | commercialement, sur le plan commercial | adv | C1 | tijāriyyā | - | نَجَحَ هٰذَا الْمُنْتَجُ تِجَارِيًّا. | Ce produit a réussi commercialement.
ar:liaison:bi-rataba | بِرَتَابَةٍ | de façon monotone | adv | C1 | bi-ratāba | - | تَمُرُّ الْأَيَّامُ بِرَتَابَةٍ فِي الْقَرْيَةِ. | Les jours passent de façon monotone au village.
ar:liaison:bi-masuliyya | بِمَسْؤُولِيَّةٍ | avec responsabilité, de façon responsable | adv | C1 | bi-masʾūliyya | - | تَصَرَّفَ الْمُوَظَّفُ بِمَسْؤُولِيَّةٍ. | L'employé s'est comporté de façon responsable.
ar:liaison:bi-hikma | بِحِكْمَةٍ | sagement, avec sagesse | adv | C1 | bi-ḥikma | - | حَلَّ الشَّيْخُ الْخِلَافَ بِحِكْمَةٍ. | Le cheikh a réglé le différend avec sagesse.
ar:liaison:irqiyya | عِرْقِيًّا | ethniquement, sur le plan ethnique | adv | C1 | ʿirqiyyā | - | الْبَلَدُ مُتَنَوِّعٌ عِرْقِيًّا. | Le pays est diversifié sur le plan ethnique.
ar:liaison:askariyya | عَسْكَرِيًّا | militairement | adv | C1 | ʿaskariyyā | - | تَدَخَّلَتِ الدَّوْلَةُ عَسْكَرِيًّا فِي الْأَزْمَةِ. | L'État est intervenu militairement dans la crise.
ar:liaison:zahiriyya | ظَاهِرِيًّا | en apparence, extérieurement | adv | C1 | ẓāhiriyyā | - | بَدَا الرَّجُلُ هَادِئًا ظَاهِرِيًّا. | L'homme semblait calme en apparence.
ar:liaison:bi-adl | بِعَدْلٍ | avec justice, équitablement | adv | C1 | bi-ʿadl | - | حَكَمَ الْقَاضِي بِعَدْلٍ. | Le juge a rendu son jugement avec équité.
ar:liaison:bi-inaya | بِعِنَايَةٍ | avec soin, soigneusement | adv | C1 | bi-ʿināya | - | غَسَلَتِ الْأُمُّ الصُّحُونَ بِعِنَايَةٍ. | La mère a lavé les assiettes avec soin.
ar:liaison:bi-la-tafsir | بِلَا تَفْسِيرٍ | sans explication, de façon inexplicable | adv | C1 | bi-lā tafsīr | - | اِخْتَفَى الْمِفْتَاحُ بِلَا تَفْسِيرٍ. | La clé a disparu sans explication.
ar:liaison:bi-matana | بِمَتَانَةٍ | solidement, avec robustesse | adv | C1 | bi-matāna | - | بُنِيَ الْجِسْرُ بِمَتَانَةٍ. | Le pont a été construit solidement.
ar:liaison:bi-khubth | بِخُبْثٍ | avec malice, sournoisement | adv | C1 | bi-khubth | - | اِبْتَسَمَ الرَّجُلُ بِخُبْثٍ. | L'homme a souri avec malice.
ar:liaison:bi-shakl-la-labsa-fih | بِشَكْلٍ لَا لَبْسَ فِيهِ | sans équivoque, de façon non ambiguë | adv | C1 | bi-shakl lā labsa fīh | - | أَكَّدَ الْوَزِيرُ مَوْقِفَهُ بِشَكْلٍ لَا لَبْسَ فِيهِ. | Le ministre a confirmé sa position sans équivoque.
ar:liaison:bi-shakl-mukhif | بِشَكْلٍ مُخِيفٍ | de façon effrayante, de façon inquiétante | adv | C1 | bi-shakl mukhīf | - | كَانَ الْمَكَانُ هَادِئًا بِشَكْلٍ مُخِيفٍ. | L'endroit était d'un calme effrayant.
ar:liaison:fi-ala-n-nahr | فِي أَعْلَى النَّهْرِ | en amont | adv | C1 | fī aʿlā n-nahr | - | تَقَعُ الْقَرْيَةُ فِي أَعْلَى النَّهْرِ. | Le village se situe en amont du fleuve.
ar:liaison:bi-rahat-bal | بِرَاحَةِ بَالٍ | l'esprit tranquille, l'esprit en paix | adv | C1 | bi-rāḥat bāl | - | نَامَ الشَّيْخُ بِرَاحَةِ بَالٍ. | Le vieil homme s'est endormi l'esprit tranquille.
ar:liaison:an-ilm | عَنْ عِلْمٍ | sciemment, en connaissance de cause | adv | C1 | ʿan ʿilm | - | فَعَلَ ذٰلِكَ عَنْ عِلْمٍ وَلَيْسَ عَنْ جَهْلٍ. | Il l'a fait sciemment et non par ignorance.
ar:liaison:khashya-an | خَشْيَةَ أَنْ | de peur que | conj | C2 | khashya an | - | سَكَتَ خَشْيَةَ أَنْ يَغْضَبَ أَبُوهُ. | Il s'est tu de peur que son père ne se fâche.
ar:liaison:kull-man | كُلُّ مَنْ | quiconque, tous ceux qui | pron | C2 | kull man | - | كُلُّ مَنْ يَجْتَهِدُ يَنْجَحُ. | Quiconque s'applique réussit.
ar:liaison:hasaba-l-usul | حَسَبَ الْأُصُولِ | dans les règles, dûment | adv | C2 | ḥasaba l-uṣūl | - | سُجِّلَ الْعَقْدُ حَسَبَ الْأُصُولِ. | Le contrat a été enregistré dans les règles.
ar:liaison:bi-israr | بِإِصْرَارٍ | avec détermination, obstinément | adv | C2 | bi-iṣrār | - | طَالَبَ الْعُمَّالُ بِحُقُوقِهِمْ بِإِصْرَارٍ. | Les ouvriers ont réclamé leurs droits avec détermination.
ar:liaison:bi-shakl-karithi | بِشَكْلٍ كَارِثِيٍّ | de façon catastrophique | adv | C2 | bi-shakl kārithī | - | اِنْخَفَضَ الْإِنْتَاجُ بِشَكْلٍ كَارِثِيٍّ. | La production a chuté de façon catastrophique.
ar:liaison:bi-jidd | بِجِدٍّ | avec application, assidûment | adv | C2 | bi-jidd | - | يَدْرُسُ الطَّالِبُ بِجِدٍّ لِلِامْتِحَانِ. | L'étudiant travaille avec application pour l'examen.
ar:liaison:bi-hanin | بِحَنِينٍ | avec nostalgie | adv | C2 | bi-ḥanīn | - | تَذَكَّرَ الْجَدُّ شَبَابَهُ بِحَنِينٍ. | Le grand-père s'est rappelé sa jeunesse avec nostalgie.
ar:liaison:ala-ghayr-huda | عَلَى غَيْرِ هُدًى | au hasard, à l'aveuglette | adv | C2 | ʿalā ghayr hudā | - | سَارَ التَّائِهُ فِي الصَّحْرَاءِ عَلَى غَيْرِ هُدًى. | L'égaré a marché dans le désert à l'aveuglette.
ar:liaison:aliya | عَالِيًا | haut, en l'air | adv | C2 | ʿāliyā | - | رَفَعَ الْقَائِدُ الْعَلَمَ عَالِيًا. | Le chef a levé le drapeau bien haut.
`,
);
