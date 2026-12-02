/* Le Truchement : thème « Expressions et formules » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const EXPRESSIONS = themeAr(
  "expressions",
  "Expressions et formules",
  "Les formules de politesse, de salutation, de remerciement et de vœux que l'on emploie tous les jours en arabe.",
  "Quote",
  `
السَّلَامُ عَلَيْكُمْ | que la paix soit sur vous (salutation, à l'arrivée) | expr | A1 | as-salām ʿalaykum | - | السَّلَامُ عَلَيْكُمْ يَا أَصْدِقَائِي! | Que la paix soit sur vous, mes amis !
وَعَلَيْكُمُ السَّلَامُ | et sur vous la paix (réponse à la salutation) | expr | A1 | wa ʿalaykum as-salām | - | وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللّٰهِ! | Et sur vous la paix et la miséricorde de Dieu !
صَبَاحُ الْخَيْرِ | bonjour (le matin) | expr | A1 | ṣabāḥ al-khayr | - | صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ! | Bonjour, monsieur le professeur !
صَبَاحُ النُّورِ | bonjour (réponse au souhait du matin) | expr | A1 | ṣabāḥ an-nūr | - | صَبَاحُ النُّورِ يَا صَدِيقِي! | Bonjour à toi aussi, mon ami !
مَسَاءُ الْخَيْرِ | bonsoir | expr | A1 | masāʾ al-khayr | - | مَسَاءُ الْخَيْرِ يَا جَارَنَا! | Bonsoir, notre voisin !
مَرْحَبًا | bonjour, bienvenue | expr | A1 | marḥaban | - | مَرْحَبًا بِكَ فِي بَيْتِنَا. | Sois le bienvenu chez nous.
أَهْلًا وَسَهْلًا | bienvenue (à un invité) | expr | A1 | ahlan wa sahlan | - | أَهْلًا وَسَهْلًا بِضُيُوفِنَا الْكِرَامِ! | Bienvenue à nos honorables invités !
شُكْرًا | merci | expr | A1 | shukran | - | شُكْرًا جَزِيلًا يَا أُخْتِي. | Merci beaucoup, ma sœur.
عَفْوًا | je vous en prie (réponse à un merci) ; pardon | expr | A1 | ʿafwan | - | شُكْرًا لَكَ. عَفْوًا! | Merci à toi. Je t'en prie !
مِنْ فَضْلِكَ | s'il te plaît | expr | A1 | min faḍlik | - | أَعْطِنِي الْمَاءَ مِنْ فَضْلِكَ. | Donne-moi de l'eau, s'il te plaît.
لَوْ سَمَحْتَ | s'il vous plaît, excusez-moi (pour interpeller) | expr | A1 | law samaḥta | - | لَوْ سَمَحْتَ، أَيْنَ الْمَسْجِدُ؟ | Excusez-moi, où est la mosquée ?
مَعَ السَّلَامَةِ | au revoir (à celui qui part) | expr | A1 | maʿa as-salāma | - | مَعَ السَّلَامَةِ، إِلَى اللِّقَاءِ. | Au revoir, à bientôt.
إِلَى اللِّقَاءِ | à bientôt, au revoir | expr | A1 | ilā al-liqāʾ | - | إِلَى اللِّقَاءِ غَدًا يَا صَدِيقِي. | À demain, mon ami.
كَيْفَ حَالُكَ | comment vas-tu ? | expr | A1 | kayfa ḥāluk | - | كَيْفَ حَالُكَ يَا أَبِي؟ | Comment vas-tu, père ?
أَنَا بِخَيْرٍ | je vais bien | expr | A1 | anā bi-khayr | - | أَنَا بِخَيْرٍ، شُكْرًا لَكَ. | Je vais bien, merci.
الْحَمْدُ لِلّٰهِ | Dieu soit loué (après un bienfait, en réponse à « comment vas-tu ? ») | expr | A1 | al-ḥamdu lillāh | - | الْحَمْدُ لِلّٰهِ، أَنَا بِخَيْرٍ. | Dieu soit loué, je vais bien.
إِنْ شَاءَ اللّٰهُ | si Dieu le veut (à propos de l'avenir) | expr | A1 | in shāʾa allāh | - | سَأَزُورُكَ غَدًا إِنْ شَاءَ اللّٰهُ. | Je te rendrai visite demain, si Dieu le veut.
مَا شَاءَ اللّٰهُ | ce que Dieu a voulu (devant une belle chose, pour s'en émerveiller) | expr | A1 | mā shāʾa allāh | - | مَا شَاءَ اللّٰهُ، مَا أَجْمَلَ هٰذَا الْبَيْتَ! | Ce que Dieu a voulu ! Que cette maison est belle !
بِسْمِ اللّٰهِ | au nom de Dieu (avant de manger ou de commencer une action) | expr | A1 | bismi allāh | - | نَقُولُ بِسْمِ اللّٰهِ قَبْلَ الْأَكْلِ. | Nous disons « au nom de Dieu » avant de manger.
تَفَضَّلْ | je t'en prie, sers-toi, entre | expr | A1 | tafaḍḍal | - | تَفَضَّلْ بِالْجُلُوسِ يَا أَخِي. | Je t'en prie, assieds-toi, mon frère.
لَا مُشْكِلَةَ | pas de problème | expr | A2 | lā mushkila | - | لَا مُشْكِلَةَ، سَنَجِدُ حَلًّا. | Pas de problème, nous trouverons une solution.
لَا بَأْسَ | ce n'est pas grave | expr | A2 | lā baʾs | - | لَا بَأْسَ، سَنَبْدَأُ غَدًا. | Ce n'est pas grave, nous commencerons demain.
أَنَا آسِفٌ | je suis désolé (pour s'excuser) | expr | A2 | anā āsif | - | أَنَا آسِفٌ لِتَأَخُّرِي. | Je suis désolé de mon retard.
أَحْسَنْتَ | bravo (à un homme qui a bien fait) | expr | A2 | aḥsanta | - | أَحْسَنْتَ يَا بُنَيَّ، عَمَلُكَ جَمِيلٌ. | Bravo, mon fils, ton travail est beau.
تَشَرَّفْنَا | enchantés (à la rencontre de quelqu'un) | expr | A2 | tasharrafnā | - | تَشَرَّفْنَا بِمَعْرِفَتِكَ. | Nous sommes honorés de te connaître.
بِكُلِّ سُرُورٍ | avec grand plaisir (en acceptant de rendre service) | expr | A2 | bi-kulli surūr | - | سَأُسَاعِدُكَ بِكُلِّ سُرُورٍ. | Je t'aiderai avec grand plaisir.
كَمَا تَشَاءُ | comme tu veux | expr | A2 | kamā tashāʾ | - | كَمَا تَشَاءُ يَا صَدِيقِي. | Comme tu veux, mon ami.
لَا شُكْرَ عَلَى وَاجِبٍ | il n'y a pas à me remercier, c'est la moindre des choses | expr | A2 | lā shukra ʿalā wājib | - | شُكْرًا عَلَى مُسَاعَدَتِكَ. لَا شُكْرَ عَلَى وَاجِبٍ. | Merci pour ton aide. Il n'y a pas à me remercier, c'est la moindre des choses.
حَظًّا سَعِيدًا | bonne chance | expr | A2 | ḥaẓẓan saʿīdan | - | حَظًّا سَعِيدًا فِي عَمَلِكَ الْجَدِيدِ. | Bonne chance dans ton nouveau travail.
عِيدٌ مُبَارَكٌ | belle fête (aux deux Aïd) | expr | A2 | ʿīd mubārak | - | عِيدٌ مُبَارَكٌ يَا إِخْوَتِي! | Bonne fête, mes frères !
تُصْبِحُ عَلَى خَيْرٍ | bonne nuit (littéralement : puisses-tu te réveiller dans le bien) | expr | A2 | tuṣbiḥu ʿalā khayr | - | تُصْبِحُ عَلَى خَيْرٍ يَا بُنَيَّ. | Bonne nuit, mon fils.
سُبْحَانَ اللّٰهِ | gloire à Dieu (louange, étonnement devant sa création) | expr | B1 | subḥāna allāh | - | سُبْحَانَ اللّٰهِ، مَا أَجْمَلَ هٰذَا الْمَنْظَرَ! | Gloire à Dieu, que ce paysage est beau !
اللّٰهُ أَكْبَرُ | Dieu est le plus grand (louange, appel à la prière, joie) | expr | B1 | allāhu akbar | - | اللّٰهُ أَكْبَرُ، مَا أَعْظَمَ هٰذَا الْكَوْنَ! | Dieu est le plus grand, que cet univers est immense !
بَارَكَ اللّٰهُ فِيكَ | que Dieu te bénisse (pour remercier, pour féliciter) | expr | B1 | bāraka allāhu fīk | - | بَارَكَ اللّٰهُ فِيكَ عَلَى مُسَاعَدَتِكَ. | Que Dieu te bénisse pour ton aide.
جَزَاكَ اللّٰهُ خَيْرًا | que Dieu te récompense par le bien (pour remercier) | expr | B1 | jazāka allāhu khayran | - | جَزَاكَ اللّٰهُ خَيْرًا يَا أَخِي. | Que Dieu te récompense par le bien, mon frère.
بَارَكَ اللّٰهُ لَكُمَا | que Dieu vous bénisse (à un couple qui se marie) | expr | B1 | bāraka allāhu lakumā | - | بَارَكَ اللّٰهُ لَكُمَا فِي زَوَاجِكُمَا. | Que Dieu vous bénisse dans votre mariage.
حَيَّاكَ اللّٰهُ | que Dieu te salue (pour accueillir quelqu'un) | expr | B1 | ḥayyāka allāh | - | حَيَّاكَ اللّٰهُ يَا ضَيْفَنَا الْكَرِيمَ. | Que Dieu te salue, notre honorable invité.
كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ | que chaque année vous trouve en bonne santé (vœux de fête) | expr | B1 | kullu ʿām wa antum bi-khayr | - | كُلُّ عَامٍ وَأَنْتُمْ بِخَيْرٍ يَا أَهْلِي! | Bonne année et bonne santé à vous, ma famille !
رَمَضَانُ كَرِيمٌ | Ramadan est généreux (vœux au début du mois de Ramadan) | expr | B1 | ramaḍān karīm | - | رَمَضَانُ كَرِيمٌ يَا أَصْدِقَائِي! | Bon Ramadan, mes amis !
تَقَبَّلَ اللّٰهُ | que Dieu l'accepte (vœu après la prière, le jeûne ou à la fête) | expr | B1 | taqabbala allāh | - | تَقَبَّلَ اللّٰهُ مِنَّا وَمِنْكُمْ. | Que Dieu l'accepte de nous et de vous.
شَفَاكَ اللّٰهُ | que Dieu te guérisse (à un malade) | expr | B1 | shafāka allāh | - | شَفَاكَ اللّٰهُ يَا جَدِّي وَعَافَاكَ. | Que Dieu te guérisse et te protège, grand-père.
حَفِظَكَ اللّٰهُ | que Dieu te garde (à quelqu'un qui part) | expr | B1 | ḥafiẓaka allāh | - | حَفِظَكَ اللّٰهُ وَرَعَاكَ. | Que Dieu te garde et veille sur toi.
وَفَّقَكَ اللّٰهُ | que Dieu te donne la réussite | expr | B1 | waffaqaka allāh | - | سَتَدْرُسُ فِي الْجَامِعَةِ، وَفَّقَكَ اللّٰهُ. | Tu étudieras à l'université, que Dieu te donne la réussite.
هَنِيئًا | que cela te soit heureux (pour féliciter d'un succès) | expr | B1 | hanīʾan | - | هَنِيئًا لَكَ النَّجَاحُ! | Félicitations pour ta réussite !
أَسْتَغْفِرُ اللّٰهَ | je demande pardon à Dieu (après une erreur ou une faute) | expr | B1 | astaghfiru allāh | - | أَسْتَغْفِرُ اللّٰهَ، أَخْطَأْتُ فِي الْحِسَابِ. | Je demande pardon à Dieu, je me suis trompé dans le calcul.
كَثَّرَ اللّٰهُ خَيْرَكَ | que Dieu multiplie tes bienfaits (pour remercier d'un cadeau) | expr | B1 | kaththara allāhu khayrak | - | كَثَّرَ اللّٰهُ خَيْرَكَ عَلَى هَدِيَّتِكَ. | Que Dieu multiplie tes bienfaits pour ton cadeau.
رَحِمَهُ اللّٰهُ | que Dieu lui fasse miséricorde (après le nom d'un défunt) | expr | B2 | raḥimahu allāh | - | كَانَ جَدِّي رَجُلًا صَالِحًا رَحِمَهُ اللّٰهُ. | Mon grand-père était un homme pieux, que Dieu lui fasse miséricorde.
عَظَّمَ اللّٰهُ أَجْرَكَ | que Dieu agrandisse ta récompense (condoléances) | expr | B2 | ʿaẓẓama allāhu ajrak | - | عَظَّمَ اللّٰهُ أَجْرَكَ وَأَحْسَنَ عَزَاءَكَ. | Que Dieu agrandisse ta récompense et t'accorde une belle consolation.
لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ | il n'y a de force ni de puissance qu'en Dieu (dans l'épreuve) | expr | B2 | lā ḥawla wa lā quwwata illā billāh | - | عِنْدَمَا تَصْعُبُ الْأُمُورُ نَقُولُ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ. | Quand les choses deviennent difficiles, nous disons qu'il n'y a de force ni de puissance qu'en Dieu.
`,
);
