/* Le Truchement : thème « Les essentiels » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const ESSENTIELS = themeAr(
  "essentiels",
  "Les essentiels",
  "Salutations, formules de politesse, oui et non, mots pour interroger et mots-outils pour bâtir ses premières phrases.",
  "Sparkles",
  `
السَّلَامُ عَلَيْكُمْ | que la paix soit sur vous (bonjour) | expr | A1 | as-salām ʿalaykum | - | السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ. | Que la paix et la miséricorde de Dieu soient sur vous.
وَعَلَيْكُمُ السَّلَامُ | et sur vous la paix (réponse) | expr | A1 | wa-ʿalaykum as-salām | - | قَالَ الْمُعَلِّمُ: وَعَلَيْكُمُ السَّلَامُ. | Le professeur a dit : et sur vous la paix.
مَرْحَبًا | bonjour, bienvenue | expr | A1 | marḥaban | - | مَرْحَبًا بِكَ فِي بَيْتِنَا! | Bienvenue chez nous !
أَهْلًا وَسَهْلًا | bienvenue | expr | A1 | ahlan wa sahlan | - | أَهْلًا وَسَهْلًا بِالضُّيُوفِ! | Bienvenue aux invités !
صَبَاحُ الْخَيْرِ | bonjour (le matin) | expr | A1 | ṣabāḥ al-khayr | - | صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ! | Bonjour, monsieur le professeur !
مَسَاءُ الْخَيْرِ | bonsoir | expr | A1 | masāʾ al-khayr | - | مَسَاءُ الْخَيْرِ يَا أُمِّي! | Bonsoir, maman !
مَعَ السَّلَامَةِ | au revoir | expr | A1 | maʿa as-salāma | - | مَعَ السَّلَامَةِ، أَرَاكَ غَدًا. | Au revoir, à demain.
شُكْرًا | merci | expr | A1 | shukran | - | شُكْرًا جَزِيلًا عَلَى هَدِيَّتِكَ. | Merci beaucoup pour ton cadeau.
عَفْوًا | pardon, de rien | expr | A1 | ʿafwan | - | عَفْوًا، لَمْ أَسْمَعْكَ. | Pardon, je ne t'ai pas entendu.
مِنْ فَضْلِكَ | s'il te plaît | expr | A1 | min faḍlika | - | مِنْ فَضْلِكَ، أَعْطِنِي الْمَاءَ. | S'il te plaît, donne-moi de l'eau.
لَوْ سَمَحْتَ | s'il vous plaît, excusez-moi | expr | A1 | law samaḥta | - | لَوْ سَمَحْتَ، أَيْنَ الْمَسْجِدُ؟ | Excusez-moi, où est la mosquée ?
آسِفٌ | désolé | adj | A1 | āsif | آسِفَةٌ · آسِفُونَ | أَنَا آسِفٌ يَا صَدِيقِي. | Je suis désolé, mon ami.
جَزَاكَ اللّٰهُ خَيْرًا | que Dieu te récompense en bien (merci) | expr | A2 | jazāka allāhu khayran | - | جَزَاكَ اللّٰهُ خَيْرًا عَلَى مُسَاعَدَتِكَ. | Que Dieu te récompense en bien pour ton aide.
إِنْ شَاءَ اللّٰهُ | si Dieu le veut | expr | A1 | in shāʾa allāh | - | سَنَلْتَقِي غَدًا إِنْ شَاءَ اللّٰهُ. | Nous nous verrons demain, si Dieu le veut.
الْحَمْدُ لِلّٰهِ | louange à Dieu | expr | A1 | al-ḥamd lillāh | - | أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلّٰهِ. | Je vais bien, louange à Dieu.
نَعَمْ | oui | det | A1 | naʿam | - | نَعَمْ، أَنَا جَائِعٌ. | Oui, j'ai faim.
لَا | non, ne pas | det | A1 | lā | - | لَا، لَا أُرِيدُ قَهْوَةً. | Non, je ne veux pas de café.
حَسَنًا | d'accord, bien | adv | A1 | ḥasanan | - | حَسَنًا، سَأَذْهَبُ مَعَكَ. | D'accord, j'irai avec toi.
لَيْسَ | ne pas être | v | A2 | laysa | - | لَيْسَ الْبَابُ مَفْتُوحًا. | La porte n'est pas ouverte.
مَنْ | qui | pron | A1 | man | - | مَنْ هٰذَا الرَّجُلُ؟ | Qui est cet homme ?
مَا | quoi, quel | pron | A1 | mā | - | مَا اسْمُكَ؟ | Quel est ton nom ?
مَاذَا | que, qu'est-ce que | pron | A1 | mādhā | - | مَاذَا تَأْكُلُ؟ | Que manges-tu ?
أَيْنَ | où | adv | A1 | ayna | - | أَيْنَ الْمَدْرَسَةُ؟ | Où est l'école ?
مَتَى | quand | adv | A1 | matā | - | مَتَى تُسَافِرُ؟ | Quand voyages-tu ?
كَيْفَ | comment | adv | A1 | kayfa | - | كَيْفَ حَالُكَ؟ | Comment vas-tu ?
كَمْ | combien | det | A1 | kam | - | كَمْ كِتَابًا عِنْدَكَ؟ | Combien de livres as-tu ?
لِمَاذَا | pourquoi | adv | A1 | limādhā | - | لِمَاذَا تَتَأَخَّرُ؟ | Pourquoi es-tu en retard ?
هَلْ | est-ce que (question oui/non) | det | A1 | hal | - | هَلْ أَنْتَ طَالِبٌ؟ | Es-tu étudiant ?
هٰذَا | ceci, ce (masculin) | pron | A1 | hādhā | - | هٰذَا كِتَابٌ جَدِيدٌ. | C'est un nouveau livre.
هٰذِهِ | cette, ceci (féminin) | pron | A1 | hādhihi | - | هٰذِهِ سَيَّارَةٌ كَبِيرَةٌ. | C'est une grande voiture.
ذٰلِكَ | cela, ce (masculin, éloigné) | pron | A1 | dhālika | - | ذٰلِكَ الْبَيْتُ قَرِيبٌ. | Cette maison-là est proche.
تِلْكَ | cela, cette (féminin, éloigné) | pron | A1 | tilka | - | تِلْكَ الْمَدِينَةُ جَمِيلَةٌ. | Cette ville-là est belle.
هُنَا | ici | adv | A1 | hunā | - | أَنَا هُنَا. | Je suis ici.
هُنَاكَ | là-bas | adv | A1 | hunāka | - | هُنَاكَ مَسْجِدٌ كَبِيرٌ. | Là-bas, il y a une grande mosquée.
وَ | et | conj | A1 | wa | - | الْوَلَدُ وَالْبِنْتُ فِي الْبَيْتِ. | Le garçon et la fille sont à la maison.
أَوْ | ou | conj | A1 | aw | - | أَتُرِيدُ شَايًا أَوْ قَهْوَةً؟ | Veux-tu du thé ou du café ?
لٰكِنْ | mais | conj | A1 | lākin | - | هُوَ صَغِيرٌ لٰكِنَّهُ قَوِيٌّ. | Il est petit mais il est fort.
لِأَنَّ | parce que | conj | A2 | liʾanna | - | أَنَامُ لِأَنَّنِي مُتْعَبٌ. | Je dors parce que je suis fatigué.
فِي | dans, à | prep | A1 | fī | - | الْكِتَابُ فِي الْحَقِيبَةِ. | Le livre est dans le cartable.
مِنْ | de, depuis | prep | A1 | min | - | أَنَا مِنَ الْمَغْرِبِ. | Je viens du Maroc.
إِلَى | vers, à | prep | A1 | ilā | - | ذَهَبْتُ إِلَى السُّوقِ. | Je suis allé au marché.
عَلَى | sur | prep | A1 | ʿalā | - | الْكِتَابُ عَلَى الْمَكْتَبِ. | Le livre est sur le bureau.
مَعَ | avec | prep | A1 | maʿa | - | أَذْهَبُ مَعَ أَخِي. | Je vais avec mon frère.
جِدًّا | très | adv | A1 | jiddan | - | الْجَوُّ جَمِيلٌ جِدًّا. | Il fait très beau.
أَيْضًا | aussi | adv | A1 | ayḍan | - | وَأَنَا أَيْضًا طَالِبٌ. | Moi aussi, je suis étudiant.
كَثِيرٌ | beaucoup, nombreux | adj | A1 | kathīr | كَثِيرَةٌ · كَثِيرُونَ | عِنْدِي كُتُبٌ كَثِيرَةٌ. | J'ai beaucoup de livres.
كُلٌّ | chaque, tout | det | A2 | kull | - | أَذْهَبُ إِلَى الْمَسْجِدِ كُلَّ يَوْمٍ. | Je vais à la mosquée chaque jour.
`,
);
