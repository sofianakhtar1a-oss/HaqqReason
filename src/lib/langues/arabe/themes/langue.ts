/* Le Truchement : thème « Les mots de la grammaire » (vocabulaire arabe → français). */
import { themeAr } from "./outil";

export const LANGUE = themeAr(
  "langue",
  "Les mots de la grammaire",
  "La terminologie grammaticale arabe utile à l'élève : classes de mots, fonctions, cas, voyelles et signes d'écriture.",
  "Feather",
  `
كَلِمَةٌ | mot | n | A1 | kalima | كَلِمَاتٌ | هٰذِهِ كَلِمَةٌ جَدِيدَةٌ. | C'est un mot nouveau.
جُمْلَةٌ | phrase | n | A2 | jumla | جُمَلٌ | كَتَبَ الطَّالِبُ جُمْلَةً قَصِيرَةً. | L'élève a écrit une courte phrase.
قَاعِدَةٌ | règle | n | A2 | qāʿida | قَوَاعِدُ | هٰذِهِ قَاعِدَةٌ سَهْلَةٌ. | C'est une règle facile.
اِسْمٌ | nom (classe de mots qui désigne un être, une chose ou une idée) | n | A2 | ism | أَسْمَاءٌ | الْوَلَدُ وَالْبَيْتُ اِسْمَانِ. | Le garçon et la maison sont des noms.
فِعْلٌ | verbe (classe de mots qui exprime une action ou un état dans le temps) | n | A2 | fiʿl | أَفْعَالٌ | الْفِعْلُ يَدُلُّ عَلَى حَدَثٍ فِي زَمَنٍ. | Le verbe indique un événement situé dans le temps.
حَرْفٌ | lettre ; particule (mot-outil sans sens propre) | n | A2 | ḥarf | حُرُوفٌ | الْأَلِفُ حَرْفٌ مِنْ حُرُوفِ الْهِجَاءِ. | Le alif est une lettre de l'alphabet.
حَرَكَةٌ | voyelle brève (fatha, damma ou kasra) | n | A2 | haraka | حَرَكَاتٌ | الْفَتْحَةُ وَالضَّمَّةُ وَالْكَسْرَةُ حَرَكَاتٌ. | La fatha, la damma et la kasra sont des voyelles brèves.
فَتْحَةٌ | fatha (voyelle brève « a », tracée au-dessus de la lettre) | n | A2 | fatḥa | فَتَحَاتٌ | الْفَتْحَةُ حَرَكَةٌ قَصِيرَةٌ تُكْتَبُ فَوْقَ الْحَرْفِ. | La fatha est une voyelle brève qui s'écrit au-dessus de la lettre.
ضَمَّةٌ | damma (voyelle brève « ou », petit waw au-dessus de la lettre) | n | A2 | ḍamma | ضَمَّاتٌ | الضَّمَّةُ تُشْبِهُ وَاوًا صَغِيرَةً فَوْقَ الْحَرْفِ. | La damma ressemble à un petit waw au-dessus de la lettre.
كَسْرَةٌ | kasra (voyelle brève « i », tracée sous la lettre) | n | A2 | kasra | كَسَرَاتٌ | الْكَسْرَةُ تُكْتَبُ تَحْتَ الْحَرْفِ. | La kasra s'écrit sous la lettre.
سُكُونٌ | soukoun (signe qui indique l'absence de voyelle) | n | A2 | sukūn | - | السُّكُونُ يَعْنِي أَنَّ الْحَرْفَ بِلَا حَرَكَةٍ. | Le soukoun signifie que la lettre n'a pas de voyelle.
شَدَّةٌ | chadda (signe qui indique une lettre doublée) | n | A2 | shadda | شَدَّاتٌ | الشَّدَّةُ تَدُلُّ عَلَى حَرْفٍ مُكَرَّرٍ. | La chadda indique une lettre doublée.
جَمْعٌ | pluriel | n | A2 | jamʿ | جُمُوعٌ | جَمْعُ كِتَابٍ كُتُبٌ. | Le pluriel de « livre » est « livres ».
مُفْرَدٌ | singulier | n | A2 | mufrad | - | الْمُفْرَدُ يَدُلُّ عَلَى وَاحِدٍ. | Le singulier désigne un seul être ou une seule chose.
مُذَكَّرٌ | masculin | n | A2 | mudhakkar | - | الْقَلَمُ اِسْمٌ مُذَكَّرٌ. | « Stylo » est un nom masculin.
مُؤَنَّثٌ | féminin | n | A2 | muʾannath | - | السَّيَّارَةُ اِسْمٌ مُؤَنَّثٌ. | « Voiture » est un nom féminin.
مَاضٍ | accompli (temps du passé) | n | A2 | māḍī | - | الْفِعْلُ الْمَاضِي يَدُلُّ عَلَى حَدَثٍ اِنْتَهَى. | Le verbe à l'accompli indique un événement terminé.
مُضَارِعٌ | inaccompli (présent et futur) | n | B1 | muḍāriʿ | - | الْفِعْلُ الْمُضَارِعُ يَدُلُّ عَلَى الْحَاضِرِ أَوِ الْمُسْتَقْبَلِ. | Le verbe à l'inaccompli indique le présent ou le futur.
أَمْرٌ | impératif ; ordre | n | A2 | amr | أَوَامِرُ | فِعْلُ الْأَمْرِ يَطْلُبُ حُدُوثَ شَيْءٍ. | Le verbe à l'impératif demande qu'une chose se fasse.
مُثَنًّى | duel (deux êtres ou deux choses) | n | B1 | muthannā | - | الْمُثَنَّى يَدُلُّ عَلَى اِثْنَيْنِ. | Le duel désigne deux êtres ou deux choses.
نَحْوٌ | grammaire (syntaxe) | n | B1 | naḥw | - | نَدْرُسُ النَّحْوَ كُلَّ يَوْمٍ. | Nous étudions la grammaire chaque jour.
صَرْفٌ | morphologie (formation des mots) | n | B1 | ṣarf | - | عِلْمُ الصَّرْفِ يَدْرُسُ بِنَاءَ الْكَلِمَاتِ. | La morphologie étudie la construction des mots.
جُمْلَةٌ اِسْمِيَّةٌ | phrase nominale (qui commence par un nom) | n | B1 | jumla ismiyya | - | الْجُمْلَةُ الَّتِي تَبْدَأُ بِاسْمٍ هِيَ جُمْلَةٌ اِسْمِيَّةٌ. | La phrase qui commence par un nom est une phrase nominale.
جُمْلَةٌ فِعْلِيَّةٌ | phrase verbale (qui commence par un verbe) | n | B1 | jumla fiʿliyya | - | الْجُمْلَةُ الَّتِي تَبْدَأُ بِفِعْلٍ هِيَ جُمْلَةٌ فِعْلِيَّةٌ. | La phrase qui commence par un verbe est une phrase verbale.
فَاعِلٌ | sujet du verbe (celui qui fait l'action) | n | B1 | fāʿil | - | مَنْ فَعَلَ الْفِعْلَ فَهُوَ الْفَاعِلُ. | Celui qui accomplit l'action est le sujet du verbe.
مَفْعُولٌ بِهِ | complément d'objet direct (ce sur quoi porte l'action) | n | B1 | mafʿūl bih | - | مَنْ وَقَعَ عَلَيْهِ الْفِعْلُ فَهُوَ الْمَفْعُولُ بِهِ. | Ce sur quoi porte l'action est le complément d'objet direct.
مُبْتَدَأٌ | sujet de la phrase nominale | n | B1 | mubtadaʾ | - | الْمُبْتَدَأُ اِسْمٌ مَرْفُوعٌ فِي أَوَّلِ الْجُمْلَةِ. | Le sujet de la phrase nominale est un nom au nominatif placé au début.
خَبَرٌ | prédicat de la phrase nominale ; nouvelle | n | B1 | khabar | أَخْبَارٌ | الْخَبَرُ يُتِمُّ مَعْنَى الْمُبْتَدَأِ. | Le prédicat complète le sens du sujet.
مُضَافٌ | premier terme d'une annexion | n | B1 | muḍāf | - | أَوَّلُ كَلِمَةٍ فِي الْإِضَافَةِ هِيَ الْمُضَافُ. | Le premier mot d'une annexion est le premier terme.
مُضَافٌ إِلَيْهِ | complément du nom (second terme d'une annexion) | n | B1 | muḍāf ilayh | - | الْمُضَافُ إِلَيْهِ اِسْمٌ مَجْرُورٌ دَائِمًا. | Le complément du nom est toujours un nom au génitif.
إِضَافَةٌ | annexion (lien entre deux noms, comme « livre de l'élève ») | n | B1 | iḍāfa | - | الْإِضَافَةُ تَرْبِطُ بَيْنَ اِسْمَيْنِ. | L'annexion relie deux noms.
حَرْفُ جَرٍّ | préposition (particule qui met un nom au génitif) | n | B1 | ḥarf jarr | حُرُوفُ جَرٍّ | حَرْفُ الْجَرِّ يَأْتِي قَبْلَ اِسْمٍ مَجْرُورٍ. | La préposition vient devant un nom au génitif.
ضَمِيرٌ | pronom | n | B1 | ḍamīr | ضَمَائِرُ | الضَّمِيرُ يُغْنِي عَنْ تَكْرَارِ الْكَلِمَةِ. | Le pronom évite de répéter le mot.
صِفَةٌ | adjectif qualificatif ; qualité | n | B1 | ṣifa | صِفَاتٌ | الصِّفَةُ تُوَافِقُ مَا قَبْلَهَا فِي الْجِنْسِ وَالْعَدَدِ. | L'adjectif s'accorde avec ce qui le précède en genre et en nombre.
مَعْرِفَةٌ | défini | n | B1 | maʿrifa | - | الْكِتَابُ مَعْرِفَةٌ وَكِتَابٌ نَكِرَةٌ. | « Le livre » est défini et « un livre » est indéfini.
نَكِرَةٌ | indéfini | n | B1 | nakira | - | الْقَلَمُ مَعْرِفَةٌ وَقَلَمٌ نَكِرَةٌ. | « Le stylo » est défini et « un stylo » est indéfini.
هَمْزَةٌ | hamza (coup de glotte) | n | B1 | hamza | هَمَزَاتٌ | تُكْتَبُ الْهَمْزَةُ عَلَى الْأَلِفِ أَوْ تَحْتَهُ. | La hamza s'écrit sur le alif ou sous lui.
تَنْوِينٌ | tanwîn (son « n » ajouté à la fin d'un nom indéfini) | n | B1 | tanwīn | - | التَّنْوِينُ نُونٌ سَاكِنَةٌ فِي آخِرِ الْكَلِمَةِ. | Le tanwîn est un « n » sans voyelle à la fin du mot.
مَصْدَرٌ | nom verbal (nom d'action, maṣdar) | n | B1 | maṣdar | مَصَادِرُ | مَصْدَرُ كَتَبَ هُوَ كِتَابَةٌ. | Le nom d'action du verbe « écrire » est « écriture ».
جِذْرٌ | racine (lettres de base d'un mot) | n | B1 | jidhr | جُذُورٌ | لِكُلِّ كَلِمَةٍ عَرَبِيَّةٍ جِذْرٌ مِنْ ثَلَاثَةِ حُرُوفٍ غَالِبًا. | Chaque mot arabe a le plus souvent une racine de trois lettres.
وَزْنٌ | schème (moule qui donne la forme du mot) | n | B1 | wazn | أَوْزَانٌ | كَاتِبٌ وَقَارِئٌ عَلَى وَزْنِ فَاعِلٍ. | « Écrivain » et « lecteur » suivent le même schème.
مَرْفُوعٌ | au nominatif (cas du sujet, marqué par la damma) | n | B1 | marfūʿ | - | الْفَاعِلُ دَائِمًا مَرْفُوعٌ وَعَلَامَتُهُ الضَّمَّةُ. | Le sujet du verbe est toujours au nominatif, marqué par la damma.
مَنْصُوبٌ | à l'accusatif (cas du complément d'objet, marqué par la fatha) | n | B1 | manṣūb | - | الْمَفْعُولُ بِهِ مَنْصُوبٌ وَعَلَامَتُهُ الْفَتْحَةُ. | Le complément d'objet direct est à l'accusatif, marqué par la fatha.
مَجْرُورٌ | au génitif (cas après une préposition, marqué par la kasra) | n | B1 | majrūr | - | كُلُّ اِسْمٍ بَعْدَ حَرْفِ الْجَرِّ مَجْرُورٌ. | Tout nom après une préposition est au génitif.
مَجْزُومٌ | à l'apocopé (mode du verbe après « lam » ou dans l'interdiction) | n | B2 | majzūm | - | الْفِعْلُ بَعْدَ لَمْ مَجْزُومٌ وَعَلَامَتُهُ السُّكُونُ. | Le verbe après lam est à l'apocopé, marqué par le soukoun.
إِعْرَابٌ | analyse grammaticale, marque du cas en fin de mot | n | B2 | iʿrāb | - | تَعَلَّمَ الطَّالِبُ الْإِعْرَابَ. | L'élève a appris l'analyse des fins de mots.
حَرْفُ عِلَّةٍ | lettre faible (alif, waw ou ya) | n | B2 | ḥarf ʿilla | حُرُوفُ عِلَّةٍ | الْأَلِفُ وَالْوَاوُ وَالْيَاءُ حُرُوفُ عِلَّةٍ. | Le alif, le waw et le ya sont des lettres faibles.
`,
);
