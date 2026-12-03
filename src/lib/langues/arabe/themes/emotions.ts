/* Le Truchement : thème « Émotions et caractère » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const EMOTIONS = themeAr(
  "emotions",
  "Émotions et caractère",
  "Sentiments, qualités et défauts, et les verbes qui disent ce que le cœur éprouve.",
  "Smile",
  `
قَلْبٌ | cœur | n | A1 | qalb | قُلُوبٌ | قَلْبُ الْأُمِّ مَلِيءٌ بِالْحَنَانِ. | Le cœur de la mère est plein de tendresse.
أَحَبَّ | aimer | v | A1 | aḥabba | يُحِبُّ · مَحَبَّةٌ | أَحَبَّ الْوَلَدُ جَدَّهُ. | Le garçon a aimé son grand-père.
كَرِهَ | détester | v | A2 | kariha | يَكْرَهُ · كُرْهٌ | كَرِهَ الطِّفْلُ الدَّوَاءَ. | L'enfant a détesté le médicament.
شَعَرَ | ressentir, sentir | v | A2 | shaʿara | يَشْعُرُ · شُعُورٌ | شَعَرْتُ بِالْفَرَحِ. | J'ai ressenti de la joie.
فَرِحٌ | content, joyeux | adj | A1 | fariḥ | فَرِحَةٌ · فَرِحُونَ | كَانَ الطِّفْلُ فَرِحًا بِالْعِيدِ. | L'enfant était content de la fête.
حَزِينٌ | triste | adj | A1 | ḥazīn | حَزِينَةٌ | أُمِّي حَزِينَةٌ لِأَنَّ جَدَّتِي مَرِيضَةٌ. | Ma mère est triste parce que ma grand-mère est malade.
غَاضِبٌ | en colère | adj | A2 | ghāḍib | غَاضِبَةٌ · غَاضِبُونَ | الْأَبُ غَاضِبٌ مِنَ الْوَلَدِ. | Le père est en colère contre le garçon.
خَائِفٌ | effrayé, qui a peur | adj | A2 | khāʾif | خَائِفَةٌ · خَائِفُونَ | أَنَا خَائِفٌ مِنَ الظَّلَامِ. | J'ai peur du noir.
قَلِقٌ | inquiet | adj | B1 | qaliq | قَلِقَةٌ · قَلِقُونَ | الْأُمُّ قَلِقَةٌ عَلَى وَلَدِهَا. | La mère est inquiète pour son fils.
هَادِئٌ | calme | adj | A2 | hādiʾ | هَادِئَةٌ · هَادِئُونَ | الْبَحْرُ هَادِئٌ الْيَوْمَ. | La mer est calme aujourd'hui.
حُزْنٌ | tristesse, chagrin | n | A2 | ḥuzn | أَحْزَانٌ | ظَهَرَ الْحُزْنُ عَلَى وَجْهِهِ. | La tristesse est apparue sur son visage.
خَوْفٌ | peur, crainte | n | A2 | khawf | مَخَاوِفُ | رَأَيْتُ الْخَوْفَ فِي عَيْنَيْهِ. | J'ai vu la peur dans ses yeux.
غَضَبٌ | colère | n | A2 | ghaḍab | - | اِحْمَرَّ وَجْهُهُ مِنَ الْغَضَبِ. | Son visage est devenu rouge de colère.
سَعَادَةٌ | bonheur | n | A2 | saʿāda | - | رَأَيْتُ السَّعَادَةَ عَلَى وُجُوهِ النَّاسِ. | J'ai vu le bonheur sur les visages des gens.
أَمَلٌ | espoir | n | B1 | amal | آمَالٌ | عِنْدِي أَمَلٌ كَبِيرٌ فِي النَّجَاحِ. | J'ai un grand espoir de réussir.
اِشْتَاقَ | avoir la nostalgie de, languir après | v | B1 | ishtāqa | يَشْتَاقُ · اِشْتِيَاقٌ | اِشْتَقْتُ إِلَى بَيْتِنَا. | J'ai la nostalgie de notre maison.
نَدِمَ | regretter | v | B1 | nadima | يَنْدَمُ · نَدَمٌ | نَدِمَ الرَّجُلُ عَلَى كَلَامِهِ. | L'homme a regretté ses paroles.
خَجِلَ | avoir honte, être timide | v | B1 | khajila | يَخْجَلُ · خَجَلٌ | خَجِلَ الْوَلَدُ مِنْ أَخْطَائِهِ. | Le garçon a eu honte de ses erreurs.
شَكَرَ | remercier | v | A2 | shakara | يَشْكُرُ · شُكْرٌ | شَكَرْتُ الْمُعَلِّمَ. | J'ai remercié le professeur.
صَبَرَ | patienter, être patient | v | B1 | ṣabara | يَصْبِرُ · صَبْرٌ | صَبَرَ الْفَلَّاحُ حَتَّى جَاءَ الْمَطَرُ. | Le paysan a patienté jusqu'à l'arrivée de la pluie.
عَفَا | pardonner | v | B1 | ʿafā | يَعْفُو · عَفْوٌ | عَفَا الرَّجُلُ عَنْ أَخِيهِ. | L'homme a pardonné à son frère.
وَثِقَ | faire confiance | v | B1 | wathiqa | يَثِقُ · ثِقَةٌ | وَثِقْتُ بِصَدِيقِي. | J'ai fait confiance à mon ami.
حَسَدَ | envier, jalouser | v | B2 | ḥasada | يَحْسُدُ · حَسَدٌ | لَا تَحْسُدْ أَخَاكَ. | Ne jalouse pas ton frère.
كَرِيمٌ | généreux | adj | A2 | karīm | كَرِيمَةٌ · كُرَمَاءُ | جَدِّي رَجُلٌ كَرِيمٌ. | Mon grand-père est un homme généreux.
بَخِيلٌ | avare | adj | A2 | bakhīl | بَخِيلَةٌ · بُخَلَاءُ | لَا تَكُنْ بَخِيلًا. | Ne sois pas avare.
شُجَاعٌ | courageux | adj | A2 | shujāʿ | شُجَاعَةٌ · شُجْعَانٌ | الْجُنْدِيُّ شُجَاعٌ. | Le soldat est courageux.
جَبَانٌ | lâche | adj | B1 | jabān | جَبَانَةٌ · جُبَنَاءُ | لَيْسَ الْمُؤْمِنُ جَبَانًا. | Le croyant n'est pas lâche.
صَادِقٌ | sincère, véridique | adj | A2 | ṣādiq | صَادِقَةٌ · صَادِقُونَ | الطِّفْلُ صَادِقٌ فِي كَلَامِهِ. | L'enfant est sincère dans ses paroles.
كَاذِبٌ | menteur | adj | A2 | kādhib | كَاذِبَةٌ · كَاذِبُونَ | لَا أُحِبُّ الرَّجُلَ الْكَاذِبَ. | Je n'aime pas l'homme menteur.
لَطِيفٌ | gentil, aimable | adj | A2 | laṭīf | لَطِيفَةٌ · لُطَفَاءُ | جَارُنَا رَجُلٌ لَطِيفٌ. | Notre voisin est un homme aimable.
قَاسٍ | dur, cruel | adj | B1 | qāsin | قَاسِيَةٌ · قُسَاةٌ | كَانَ الْمُدِيرُ قَاسِيًا. | Le directeur était dur.
رَحِيمٌ | miséricordieux | adj | B1 | raḥīm | رَحِيمَةٌ · رُحَمَاءُ | اللّٰهُ رَحِيمٌ بِعِبَادِهِ. | Dieu est miséricordieux envers ses serviteurs.
مُتَوَاضِعٌ | humble | adj | B1 | mutawāḍiʿ | مُتَوَاضِعَةٌ · مُتَوَاضِعُونَ | الْعَالِمُ مُتَوَاضِعٌ. | Le savant est humble.
مُتَكَبِّرٌ | orgueilleux, arrogant | adj | B1 | mutakabbir | مُتَكَبِّرَةٌ · مُتَكَبِّرُونَ | الْمُتَكَبِّرُ لَا يُحِبُّهُ النَّاسُ. | Les gens n'aiment pas l'orgueilleux.
وَفِيٌّ | fidèle, loyal | adj | B1 | wafiyy | وَفِيَّةٌ · أَوْفِيَاءُ | الْكَلْبُ حَيَوَانٌ وَفِيٌّ. | Le chien est un animal fidèle.
رَحْمَةٌ | miséricorde, compassion | n | B1 | raḥma | - | فِي قَلْبِهِ رَحْمَةٌ بِالنَّاسِ. | Il y a dans son cœur de la compassion pour les gens.
حَنَانٌ | tendresse | n | B1 | ḥanān | - | تُعْطِينَا أُمُّنَا حَنَانًا كَبِيرًا. | Notre mère nous donne beaucoup de tendresse.
رَاحَةٌ | repos, apaisement | n | A2 | rāḥa | - | أَشْعُرُ بِرَاحَةٍ بَعْدَ الصَّلَاةِ. | Je ressens de l'apaisement après la prière.
أَمَانَةٌ | honnêteté, loyauté, dépôt confié | n | B1 | amāna | أَمَانَاتٌ | الْأَمَانَةُ مِنْ صِفَاتِ الْمُؤْمِنِ. | L'honnêteté fait partie des qualités du croyant.
حَيَاءٌ | pudeur, réserve | n | B1 | ḥayāʾ | - | الْحَيَاءُ جُزْءٌ مِنَ الْإِيمَانِ. | La pudeur est une part de la foi.
خُلُقٌ | caractère, moralité | n | B1 | khuluq | أَخْلَاقٌ | خُلُقُ الْمُؤْمِنِ حَسَنٌ. | Le caractère du croyant est beau.
ضَمِيرٌ | conscience | n | B2 | ḍamīr | ضَمَائِرُ | عِنْدَ الصَّادِقِ ضَمِيرٌ حَيٌّ. | L'homme sincère a une conscience vivante.
طَبْعٌ | tempérament, nature | n | B2 | ṭabʿ | طِبَاعٌ | طَبْعُهُ هَادِئٌ. | Son tempérament est calme.
عَاطِفَةٌ | sentiment, élan du cœur | n | B2 | ʿāṭifa | عَوَاطِفُ | لِلْأُمِّ عَاطِفَةٌ قَوِيَّةٌ نَحْوَ أَوْلَادِهَا. | Une mère a un sentiment fort envers ses enfants.
حِقْدٌ | rancune | n | B2 | ḥiqd | أَحْقَادٌ | الْحِقْدُ يُفْسِدُ الْقَلْبَ. | La rancune corrompt le cœur.
`,
);
