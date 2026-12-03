import type { Cours } from "../types";

/**
 * Le Truchement, arabe : conjugaison, paliers C1 et C2. L'explication en français de chaque leçon.
 * Exemples arabes : couleurs de la démonstration, [v:كُتِبَ].
 */
export const COURS: Record<string, Cours> = {
  "ar-passif": {
    regle:
      "Le passif (الْمَبْنِيُّ لِلْمَجْهُولِ) se fabrique en changeant les voyelles du verbe, jamais avec un auxiliaire. À l'accompli, le moule est فُعِلَ : damma sur la première lettre, kasra sur l'avant-dernière (كَتَبَ devient كُتِبَ). À l'inaccompli, le moule est يُفْعَلُ : damma sur le préfixe, fatha sur l'avant-dernière lettre (يَكْتُبُ devient يُكْتَبُ). Celui qui agissait n'est plus nommé, et ce qui subissait devient le sujet (نَائِبُ الْفَاعِلِ), au nominatif.",
    forme: [
      { nom: "Accompli passif (verbe sain)", modele: "فَعَلَ ← فُعِلَ", exemple: "[v:كُتِبَ] [s:الدَّرْسُ]." },
      { nom: "Inaccompli passif (verbe sain)", modele: "يَفْعَلُ ← يُفْعَلُ", exemple: "[v:يُفْتَحُ] [s:الْمَتْجَرُ] [c:صَبَاحًا]." },
      { nom: "Verbe creux", modele: "قَالَ ← قِيلَ · يَقُولُ ← يُقَالُ · بَاعَ ← بِيعَ · يَبِيعُ ← يُبَاعُ", exemple: "[v:يُقَالُ] إِنَّ الصَّبْرَ جَمِيلٌ." },
      { nom: "Verbe défectueux", modele: "دَعَا ← دُعِيَ · يَدْعُو ← يُدْعَى", exemple: "[v:دُعِيَ] [s:الضَّيْفُ] إِلَى الْعَشَاءِ." },
      { nom: "Formes dérivées", modele: "أَفْعَلَ ← أُفْعِلَ · يُفْعِلُ ← يُفْعَلُ", exemple: "[v:أُرْسِلَ] [s:الْكِتَابُ] [c:أَمْسِ]." },
    ],
    usages: [
      { quand: "L'auteur est inconnu", en: "[v:سُرِقَتِ] [s:السَّيَّارَةُ] [c:لَيْلًا].", fr: "La voiture a été volée de nuit." },
      { quand: "L'auteur n'a pas d'importance, ou c'est une généralité", en: "[v:يُفْتَحُ] [s:الْمَتْجَرُ] [c:صَبَاحًا].", fr: "Le magasin s'ouvre le matin." },
      { quand: "Une rumeur, un « on dit que »", en: "[v:يُقَالُ] إِنَّ الصَّبْرَ جَمِيلٌ.", fr: "On dit que la patience est belle." },
      { quand: "Un verbe à deux objets : l'un devient sujet, l'autre reste à l'accusatif", en: "[v:أُعْطِيَ] [s:الطَّالِبُ] [c:جَائِزَةً].", fr: "On a donné un prix à l'étudiant." },
    ],
    francais:
      "Le français passe par « être » + participe (« le livre a été écrit ») ou par « on » (« on a volé ma voiture »). L'arabe n'a ni l'un ni l'autre : il change les voyelles. Il n'introduit pas non plus l'auteur par « par » : si l'on veut nommer celui qui agit, on revient à l'actif. Et attention : le mot qui subit est le sujet, donc au nominatif, et non plus à l'accusatif.",
    pieges: [
      { faux: "[x:كُتِبَ الدَّرْسَ]", juste: "[v:كُتِبَ] [s:الدَّرْسُ]", pourquoi: "Au passif, ce qui subit devient le sujet : nominatif, plus d'accusatif." },
      { faux: "[x:يُرْسِلُ] الْكِتَابُ غَدًا.", juste: "[v:يُرْسَلُ] الْكِتَابُ غَدًا.", pourquoi: "À l'inaccompli, une seule voyelle sépare l'actif du passif : la kasra devient une fatha." },
      { faux: "كُتِبَ الدَّرْسُ [x:بِالْوَلَدِ].", juste: "[v:كَتَبَ] [s:الْوَلَدُ] [c:الدَّرْسَ].", pourquoi: "Quand l'auteur compte, on utilise l'actif : le passif arabe ne le nomme pas." },
    ],
    retenir: "Passif : damma devant, puis kasra (accompli) ou fatha (inaccompli) avant la dernière lettre ; ce qui subit devient sujet, au nominatif.",
  },

  "ar-participes": {
    regle:
      "Chaque verbe donne deux participes : l'actif (اِسْمُ الْفَاعِلِ), qui désigne celui qui agit, et le passif (اِسْمُ الْمَفْعُولِ), qui désigne celui qui subit. À la forme I, les moules sont فَاعِلٌ (كَاتِبٌ) et مَفْعُولٌ (مَكْتُوبٌ). Aux formes dérivées, le moule est le même pour les deux : مُ + les lettres du verbe, avec une kasra avant la dernière lettre à l'actif (مُعَلِّمٌ) et une fatha au passif (مُعَلَّمٌ). Ce sont des noms ou des adjectifs : ils s'accordent en genre et en nombre.",
    forme: [
      { nom: "Forme I, actif", modele: "فَاعِلٌ", exemple: "هَذَا [r:كَ][p:ا][r:تِبٌ] مَشْهُورٌ." },
      { nom: "Forme I, passif", modele: "مَفْعُولٌ", exemple: "الدَّرْسُ [p:مَ][r:كْتُ][p:و][r:بٌ]." },
      { nom: "Verbe creux (forme I)", modele: "قَالَ ← قَائِلٌ · مَقُولٌ ; بَاعَ ← بَائِعٌ · مَبِيعٌ", exemple: "[d:الْ][n:بَائِعُ] [j:كَرِيمٌ]." },
      { nom: "Forme II, actif et passif", modele: "مُفَعِّلٌ · مُفَعَّلٌ", exemple: "[d:الْ][p:مُ][r:عَلِّمُ] يَشْرَحُ." },
      { nom: "Forme IV, actif et passif", modele: "مُفْعِلٌ · مُفْعَلٌ", exemple: "هَذَا الْكِتَابُ [p:مُ][r:رْسَلٌ]." },
      { nom: "Forme X, actif et passif", modele: "مُسْتَفْعِلٌ · مُسْتَفْعَلٌ", exemple: "[d:الْ][p:مُسْتَ][r:خْدِمُ] يَضْغَطُ الزِّرَّ." },
    ],
    usages: [
      { quand: "Désigner celui qui agit (un métier, un rôle)", en: "[d:الْ][p:مُ][r:عَلِّمُ] يَشْرَحُ الدَّرْسَ.", fr: "L'enseignant explique la leçon." },
      { quand: "Décrire un résultat, un état de ce qui a subi l'action", en: "[d:الْ][n:بَابُ] [j:مَفْتُوحٌ].", fr: "La porte est ouverte." },
      { quand: "Accord au féminin", en: "[d:الْ][n:رِسَالَةُ] [j:مَكْتُوبَةٌ] بِالْعَرَبِيَّةِ.", fr: "La lettre est écrite en arabe." },
      { quand: "Forme dérivée au passif", en: "هَذَا الْجِهَازُ [p:مُسْتَ][r:خْدَمٌ] كَثِيرًا.", fr: "Cet appareil est très utilisé." },
    ],
    francais:
      "Le participe actif ressemble aux noms d'agent français en « -eur » (écrivain, enseignant, utilisateur), et le participe passif au participe passé (écrit, ouvert, utilisé). La différence : en arabe, ces mots sont des noms et des adjectifs complets, qui se déclinent (cas, tanwîn, féminin, pluriel) et qui peuvent servir d'attribut sans verbe « être ».",
    pieges: [
      { faux: "هَذَا الْكِتَابُ [x:مُرْسِلٌ] إِلَى الْمَكْتَبَةِ.", juste: "هَذَا الْكِتَابُ [p:مُ][r:رْسَلٌ] إِلَى الْمَكْتَبَةِ.", pourquoi: "Un livre ne peut pas envoyer : il est envoyé. Fatha pour celui qui subit." },
      { faux: "الْكِتَابُ [x:كَاتِبٌ].", juste: "الْكِتَابُ [p:مَ][r:كْتُ][p:و][r:بٌ].", pourquoi: "كَاتِبٌ désigne celui qui écrit ; la chose écrite est مَكْتُوبٌ." },
    ],
    retenir: "Forme I : فَاعِلٌ et مَفْعُولٌ. Formes dérivées : مُ + verbe ; kasra avant la fin pour l'acteur, fatha pour celui qui subit.",
  },

  "ar-masdar": {
    regle:
      "Le maṣdar (الْمَصْدَرُ) est le nom d'action : « l'écriture », « la lecture », « l'envoi ». Il n'a ni temps ni personne. Pour la forme I, les moules sont nombreux et il faut apprendre le maṣdar de chaque verbe (فَعْلٌ, فُعُولٌ, فِعَالَةٌ, فَعَالٌ…). Pour les formes dérivées, le moule est fixe et régulier. Le maṣdar mīmī (الْمَصْدَرُ الْمِيمِيُّ) commence par مَ et sert aussi pour le lieu ou le moment de l'action.",
    forme: [
      { nom: "Forme I (à apprendre)", modele: "كَتَبَ ← كِتَابَةٌ · قَرَأَ ← قِرَاءَةٌ · دَخَلَ ← دُخُولٌ · ذَهَبَ ← ذَهَابٌ · فَتَحَ ← فَتْحٌ · عَلِمَ ← عِلْمٌ", exemple: "[d:الْ][n:قِرَاءَةُ] مُفِيدَةٌ." },
      { nom: "Forme II", modele: "تَفْعِيلٌ", exemple: "[p:تَ][r:عْلِ][p:ي][r:مُ] الْأَطْفَالِ وَاجِبٌ." },
      { nom: "Forme III", modele: "مُفَاعَلَةٌ (ou فِعَالٌ)", exemple: "[p:مُ][r:سَ][p:ا][r:عَدَةُ] الْمُحْتَاجِ وَاجِبَةٌ." },
      { nom: "Forme IV", modele: "إِفْعَالٌ", exemple: "[p:إِ][r:رْسَ][p:ا][r:لُ] الرِّسَالَةِ سَهْلٌ." },
      { nom: "Formes V, VI", modele: "تَفَعُّلٌ · تَفَاعُلٌ", exemple: "[p:تَ][r:عَ][r:لُّمُ] الْعَرَبِيَّةِ مُمْتِعٌ." },
      { nom: "Formes VII, VIII, X", modele: "اِنْفِعَالٌ · اِفْتِعَالٌ · اِسْتِفْعَالٌ", exemple: "[p:اِسْتِ][r:خْدَ][p:ا][r:مُ] الْهَاتِفِ مُفِيدٌ." },
      { nom: "Maṣdar mīmī", modele: "مَفْعَلٌ (مَفْعِلٌ si le verbe est de type يَفْعِلُ ou commence par و)", exemple: "[p:مَ][r:دْخَ][r:لُ] الْمَدْرَسَةِ قَرِيبٌ." },
    ],
    usages: [
      { quand: "Comme sujet : l'action vue comme une chose", en: "[d:الْ][n:كِتَابَةُ] تُحَسِّنُ الْخَطَّ.", fr: "L'écriture améliore la calligraphie." },
      { quand: "Comme objet, après un verbe comme « aimer »", en: "أُحِبُّ [d:الْ][n:قِرَاءَةَ].", fr: "J'aime lire." },
      { quand: "En annexion avec son complément", en: "[n:اِسْتِخْدَامُ] الْهَاتِفِ فِي الْمَسْجِدِ مَمْنُوعٌ.", fr: "L'usage du téléphone dans la mosquée est interdit." },
      { quand: "Pour insister sur le verbe, à l'accusatif (complément absolu)", en: "أَشْكُرُكَ [n:شُكْرًا] جَزِيلًا.", fr: "Je te remercie vivement." },
    ],
    francais:
      "Le maṣdar joue le rôle de l'infinitif nominalisé du français (« lire », « la lecture », « le fait de lire »). Le français a une seule forme pour « lire » ; l'arabe a un infinitif distinct (un nom d'action) qu'il décline, qu'il met au pluriel parfois, et qu'il met en annexion (إِضَافَة) avec son complément.",
    pieges: [
      { faux: "[x:تَذْهِيبٌ] إِلَى الْمَدْرَسَةِ مُفِيدٌ.", juste: "[n:الذَّهَابُ] إِلَى الْمَدْرَسَةِ مُفِيدٌ.", pourquoi: "Pour la forme I, ne calque pas un moule : ذَهَبَ donne ذَهَابٌ. تَذْهِيبٌ est le maṣdar d'un autre verbe (dorer)." },
      { faux: "[x:اِسْتَخْدَامُ] الْهَاتِفِ مُفِيدٌ.", juste: "[p:اِسْتِ][r:خْدَ][p:ا][r:مُ] الْهَاتِفِ مُفِيدٌ.", pourquoi: "Le maṣdar de la forme X porte une kasra après اِسْـ, à la différence du verbe." },
    ],
    retenir: "Forme I : apprends chaque maṣdar avec son verbe. Formes dérivées : un moule fixe. Maṣdar mīmī : مَفْعَلٌ.",
  },

  "ar-cinq-verbes": {
    regle:
      "Cinq formes de l'inaccompli se terminent par un nûn : يَفْعَلَانِ (eux deux), تَفْعَلَانِ (vous deux, elles deux), يَفْعَلُونَ (ils), تَفْعَلُونَ (vous, masculin pluriel), تَفْعَلِينَ (tu, féminin). Ce nûn est la marque de l'indicatif, comme la damma pour les autres. Au subjonctif et à l'apocopé, il tombe : لَنْ يَكْتُبَا, لَنْ يَكْتُبُوا, لَنْ تَكْتُبِي. Après le wāw du pluriel, on écrit un alif qui ne se prononce pas.",
    forme: [
      { nom: "Indicatif (avec nûn)", modele: "يَفْعَلَانِ · يَفْعَلُونَ · تَفْعَلِينَ", exemple: "[s:الطُّلَّابُ] [a:يَ][r:كْتُبُ][t:و][x:نَ]." },
      { nom: "Subjonctif (après لَنْ, أَنْ…)", modele: "يَفْعَلَا · يَفْعَلُوا · تَفْعَلِي", exemple: "[a:لَنْ] [a:يَ][r:كْتُبُ][t:و][m:ا] الدَّرْسَ." },
      { nom: "Apocopé (après لَمْ, لَا de l'interdiction)", modele: "يَفْعَلَا · يَفْعَلُوا · تَفْعَلِي", exemple: "[a:لَمْ] [a:تَ][r:كْتُبِ][t:ي] الرِّسَالَةَ." },
      { nom: "Le féminin pluriel ne change pas", modele: "يَفْعَلْنَ", exemple: "[a:لَنْ] [a:يَ][r:كْتُبْ][t:نَ] الدَّرْسَ." },
    ],
    usages: [
      { quand: "Indicatif : une action actuelle ou habituelle", en: "[s:الطُّلَّابُ] [a:يَ][r:دْرُسُ][t:و][x:نَ] كُلَّ يَوْمٍ.", fr: "Les étudiants étudient chaque jour." },
      { quand: "Après أَنْ : un souhait, un but", en: "أُرِيدُ [a:أَنْ] [a:تَ][r:كْتُبُ][t:و][m:ا] الرِّسَالَةَ.", fr: "Je veux que vous écriviez la lettre." },
      { quand: "Négation du futur", en: "[s:الْوَلَدَانِ] [a:لَنْ] [a:يَ][r:ذْهَبَ][t:ا] الْيَوْمَ.", fr: "Les deux garçons n'iront pas aujourd'hui." },
      { quand: "Interdiction au féminin", en: "[a:لَا] [a:تَ][r:كْتُبِ][t:ي] الرِّسَالَةَ.", fr: "N'écris pas la lettre (à une femme)." },
    ],
    francais:
      "Le français marque la personne par une terminaison (« ils écrivent », « vous écrivez »), mais n'a pas de nûn qui disparaît avec une conjonction. En arabe, le nûn est un véritable interrupteur d'humeur : présent à l'indicatif, absent au subjonctif et à l'apocopé. La chute du nûn est donc, aussi, un indice de grammaire à guetter dans le texte.",
    pieges: [
      { faux: "لَنْ [x:يَكْتُبُونَ] الدَّرْسَ.", juste: "لَنْ [a:يَ][r:كْتُبُ][t:و][m:ا] الدَّرْسَ.", pourquoi: "Après لَنْ, le nûn des cinq verbes tombe, et on ajoute l'alif muet." },
      { faux: "لَنْ [x:يَكْتُبُوْا] الدَّرْسَ.", juste: "لَنْ [a:يَ][r:كْتُبُ][t:و][m:ا] الدَّرْسَ.", pourquoi: "Le wāw du pluriel ne porte pas de soukoun, et l'alif muet qui le suit ne porte aucune haraka : يَكْتُبُوا." },
      { faux: "الْبَنَاتُ لَنْ [x:يَكْتُبُوا] الدَّرْسَ.", juste: "الْبَنَاتُ لَنْ [a:يَ][r:كْتُبْ][t:نَ] الدَّرْسَ.", pourquoi: "Pour les filles, le verbe est يَكْتُبْنَ : son nûn est le pronom lui-même, il ne tombe jamais ; le wāw est réservé aux garçons." },
    ],
    retenir: "Les cinq verbes gardent leur nûn à l'indicatif ; il tombe au subjonctif et à l'apocopé.",
  },

  "ar-doublement-faibles": {
    regle:
      "Un verbe est doublement faible quand deux de ses trois lettres sont faibles ou hamzées. Quatre modèles : رَأَى (hamza au milieu, lettre faible finale), أَتَى (hamza initial, lettre faible finale), وَقَى (wāw initial, lettre faible finale) et جَاءَ (lettre creuse au milieu, hamza final). Quatre formes sont à connaître par cœur : يَرَى (inaccompli de رَأَى, sans hamza) et لَمْ يَرَ ; اِئْتِ (impératif de أَتَى) ; جِئْتُ (accompli de جَاءَ, 1re personne) ; قِ (impératif de وَقَى).",
    forme: [
      { nom: "رَأَى : voir", modele: "رَأَى · يَرَى · لَمْ يَرَ · رَأَيْتُ · رَأَيْنَا", exemple: "[a:لَمْ] [a:يَ][r:رَ] الْوَلَدُ الْقَمَرَ." },
      { nom: "أَتَى : venir", modele: "أَتَى · يَأْتِي · لَمْ يَأْتِ · اِئْتِ", exemple: "[r:اِئْتِ] بِالْكِتَابِ." },
      { nom: "جَاءَ : venir", modele: "جَاءَ · يَجِيءُ · لَمْ يَجِئْ · جِئْتُ", exemple: "[r:جِئْ][t:تُ] مِنَ السُّوقِ." },
      { nom: "وَقَى : protéger", modele: "وَقَى · يَقِي · لَمْ يَقِ · قِ", exemple: "[r:قِ] نَفْسَكَ مِنَ الْبَرْدِ." },
    ],
    usages: [
      { quand: "Dire ce qu'on a vu", en: "[r:رَأَيْ][t:تُ] الْهِلَالَ.", fr: "J'ai vu le croissant de lune." },
      { quand: "Nier avec لَمْ", en: "[a:لَمْ] [a:يَ][r:جِئِ] الضَّيْفُ.", fr: "L'invité n'est pas venu." },
      { quand: "Donner un ordre", en: "[r:اِئْتِ] بِالْمِفْتَاحِ.", fr: "Apporte la clé." },
      { quand: "Mettre en garde", en: "[r:قِ] نَفْسَكَ مِنَ الْغَضَبِ.", fr: "Garde-toi de la colère." },
    ],
    francais:
      "Le français a aussi des verbes très irréguliers (aller, venir, voir), qu'on apprend par cœur avec leurs formes à problème (« vais », « viens », « vu »). L'arabe fait de même pour quelques verbes seulement : apprends les quatre formes clés plutôt qu'une règle générale, le reste suit le modèle du verbe défectueux ordinaire.",
    pieges: [
      { faux: "لَمْ [x:يَرَى] الْوَلَدُ الْقَمَرَ.", juste: "لَمْ [a:يَ][r:رَ] الْوَلَدُ الْقَمَرَ.", pourquoi: "À l'apocopé, la lettre faible finale tombe : لَمْ يَرَ." },
      { faux: "[x:جَاءْتُ] مِنَ السُّوقِ.", juste: "[r:جِئْ][t:تُ] مِنَ السُّوقِ.", pourquoi: "Devant la terminaison ـتُ, l'alif tombe et la jīm prend une kasra : جِئْتُ." },
      { faux: "[x:اِوْقِ] نَفْسَكَ.", juste: "[r:قِ] نَفْسَكَ.", pourquoi: "L'impératif de وَقَى n'a plus que le qāf : le wāw initial tombe." },
    ],
    retenir: "رَأَى → لَمْ يَرَ ; أَتَى → اِئْتِ ; جَاءَ → جِئْتُ ; وَقَى → قِ.",
  },

  "ar-conditionnel": {
    regle:
      "La phrase de condition (الشَّرْطُ) a deux parties : la condition (فِعْلُ الشَّرْطِ) et la réponse (جَوَابُ الشَّرْطِ). Après إِنْ, les deux verbes sont à l'apocopé, ou tous deux à l'accompli avec un sens d'apocopé. Après إِذَا (un fait certain ou habituel), on met des accomplis. Après لَوْ (l'irréel), on met deux accomplis, et la réponse affirmative prend لَـ. Si la réponse n'est ni un accompli ni un apocopé (impératif, nominale, لَنْ, سَوْفَ, قَدْ), elle prend فَـ.",
    forme: [
      { nom: "إِنْ + deux apocopés", modele: "إِنْ + يَفْعَلْ + يَفْعَلْ", exemple: "[a:إِنْ] [v:تَدْرُسْ] [v:تَنْجَحْ]." },
      { nom: "إِنْ + deux accomplis", modele: "إِنْ + فَعَلَ + فَعَلَ", exemple: "[a:إِنْ] [v:دَرَسْتَ] [v:نَجَحْتَ]." },
      { nom: "إِذَا + accomplis", modele: "إِذَا + فَعَلَ + فَعَلَ", exemple: "[a:إِذَا] [v:جَاءَ] [s:الشِّتَاءُ] [v:لَبِسْنَا] الْمَعَاطِفَ." },
      { nom: "لَوْ + لَـ", modele: "لَوْ + فَعَلَ + لَـ + فَعَلَ", exemple: "[a:لَوْ] [v:دَرَسْتَ] [k:لَ][v:نَجَحْتَ]." },
      { nom: "La réponse avec فَـ", modele: "إِنْ + apocopé + فَـ + réponse spéciale", exemple: "[a:إِنْ] [v:تَجْتَهِدْ] [k:فَ][v:سَوْفَ تَنْجَحُ]." },
    ],
    usages: [
      { quand: "Une condition possible, au futur", en: "[a:إِنْ] [v:تَزُرْنِي] [v:أُكْرِمْكَ].", fr: "Si tu me rends visite, je t'honorerai." },
      { quand: "Un fait certain, une habitude", en: "[a:إِذَا] [v:جَاءَ] [s:الشِّتَاءُ] [v:لَبِسْنَا] الْمَعَاطِفَ.", fr: "Quand l'hiver vient, nous mettons les manteaux." },
      { quand: "Un regret, une condition irréelle", en: "[a:لَوْ] [v:كَانَ] عِنْدِي وَقْتٌ [k:لَ][v:زُرْتُكَ].", fr: "Si j'avais le temps, je te rendrais visite." },
      { quand: "Une réponse à l'impératif", en: "[a:إِنْ] [v:كُنْتَ] جَائِعًا [k:فَ][v:كُلْ].", fr: "Si tu as faim, mange." },
    ],
    francais:
      "Le français distingue « si + présent → futur » (réel) de « si + imparfait → conditionnel » et « si + plus-que-parfait → conditionnel passé » (irréel). L'arabe distingue de même le possible (إِنْ) du certain (إِذَا) et de l'irréel (لَوْ), mais il utilise toujours les mêmes formes verbales dans les deux plateaux. La charnière فَـ n'a pas d'équivalent en français.",
    pieges: [
      { faux: "إِنْ [x:تَدْرُسُ] [x:تَنْجَحُ].", juste: "[a:إِنْ] [v:تَدْرُسْ] [v:تَنْجَحْ].", pourquoi: "Après إِنْ, il faut l'apocopé : un soukoun, et non une damma." },
      { faux: "إِنْ لَمْ تَدْرُسْ [x:لَنْ تَنْجَحَ].", juste: "إِنْ لَمْ تَدْرُسْ [k:فَ][a:لَنْ] تَنْجَحَ.", pourquoi: "Une réponse en لَنْ n'est pas un simple verbe : il faut فَـ." },
      { faux: "لَوْ دَرَسْتَ [x:فَنَجَحْتَ].", juste: "[a:لَوْ] [v:دَرَسْتَ] [k:لَ][v:نَجَحْتَ].", pourquoi: "Après لَوْ, la réponse prend لَـ, pas فَـ." },
    ],
    retenir: "إِنْ : deux apocopés ; إِذَا : accomplis ; لَوْ : لَـ dans la réponse ; فَـ devant une réponse qui n'est pas un simple verbe.",
  },

  "ar-nun-insistance": {
    regle:
      "Le nûn d'insistance (نُونُ التَّوْكِيدِ) renforce un verbe : il y en a un lourd (نَّ, avec chadda) et un léger (نْ, avec soukoun). Il se place à la fin d'un inaccompli à valeur de futur ou d'un impératif, jamais d'un accompli. Il est fréquent après un serment (وَاللّٰهِ لَأَفْعَلَنَّ), dans l'interdiction (لَا تَفْعَلَنَّ), l'ordre, la question ou le souhait. Le verbe prend alors une fatha au singulier masculin ; au pluriel masculin le wāw tombe et la damma reste ; au féminin singulier le yā' tombe et la kasra reste.",
    forme: [
      { nom: "Singulier (je, tu, il)", modele: "يَفْعَلُ ← يَفْعَلَنَّ", exemple: "[k:لَ][a:أَ][r:كْتُبَ][t:نَّ] الرِّسَالَةَ." },
      { nom: "Pluriel masculin", modele: "تَفْعَلُونَ ← تَفْعَلُنَّ", exemple: "[a:لَا] [a:تَ][r:كْذِبُ][t:نَّ]." },
      { nom: "Féminin singulier", modele: "تَفْعَلِينَ ← تَفْعَلِنَّ", exemple: "[a:لَا] [a:تَ][r:كْذِبِ][t:نَّ]." },
      { nom: "Duel (nûn lourd seulement)", modele: "تَفْعَلَانِ ← تَفْعَلَانِّ", exemple: "[a:لَا] [a:تَ][r:كْذِبَ][t:انِّ]." },
      { nom: "Le nûn léger", modele: "يَفْعَلَنْ (pas au duel ni au féminin pluriel)", exemple: "[a:لَا] [a:تَ][r:كْذِبَ][t:نْ]." },
    ],
    usages: [
      { quand: "Après un serment", en: "وَاللّٰهِ [k:لَ][a:أَ][r:زُورَ][t:نَّ][o:كَ] غَدًا.", fr: "Par Dieu, je te rendrai visite demain, sans faute." },
      { quand: "Interdiction appuyée", en: "[a:لَا] [a:تَ][r:تْرُكَ][t:نَّ] الصَّلَاةَ.", fr: "Ne délaisse jamais la prière." },
      { quand: "S'adresser à plusieurs personnes", en: "[a:لَا] [a:تَ][r:كْذِبُ][t:نَّ] يَا أَصْدِقَائِي.", fr: "Ne mentez jamais, mes amis." },
      { quand: "S'adresser à une femme", en: "[a:لَا] [a:تَ][r:كْذِبِ][t:نَّ] يَا سَارَةُ.", fr: "Ne mens jamais, Sarah." },
    ],
    francais:
      "Le français insiste avec des adverbes (« absolument », « sans faute », « jamais »). L'arabe insiste dans la forme même du verbe, par une lettre ajoutée. Le nûn lourd pèse plus que le léger, mais le sens reste le même : c'est une question de style.",
    pieges: [
      { faux: "وَاللّٰهِ لَأَكْتُبُ[x:نَّ] الرِّسَالَةَ.", juste: "وَاللّٰهِ [k:لَ][a:أَ][r:كْتُبَ][t:نَّ] الرِّسَالَةَ.", pourquoi: "Au singulier, la dernière lettre du verbe prend une fatha avant le nûn." },
      { faux: "لَا [x:تَكْذِبُونَنَّ].", juste: "لَا [a:تَ][r:كْذِبُ][t:نَّ].", pourquoi: "Au pluriel masculin, le wāw tombe devant le nûn d'insistance." },
      { faux: "[x:كَتَبَنَّ] الرِّسَالَةَ.", juste: "[a:لَ][a:أَ][r:كْتُبَ][t:نَّ] الرِّسَالَةَ.", pourquoi: "On n'ajoute pas ce nûn à un accompli." },
    ],
    retenir: "Le nûn d'insistance se colle à un inaccompli (futur) ou à un impératif, avec fatha, wāw ou yā' supprimé selon la personne.",
  },

  "ar-verbes-figes": {
    regle:
      "Quatre verbes ont un comportement figé. نِعْمَ et بِئْسَ servent à louer et à blâmer : ils restent à l'accompli, et ont pour sujet un nom défini (par الْـ), suivi du nom qu'on loue ou qu'on blâme (الْمَخْصُوصُ). عَسَى exprime l'espoir ou la possibilité : elle est suivie de أَنْ + le subjonctif. لَيْسَ nie une phrase nominale : il se conjugue comme un accompli (لَسْتُ, لَسْتَ, لَسْنَا…), son sujet est au nominatif et son attribut à l'accusatif.",
    forme: [
      { nom: "Louer", modele: "نِعْمَ + nom défini + nom loué", exemple: "[a:نِعْمَ] [d:ال][s:صَّدِيقُ] [n:الْكِتَابُ]." },
      { nom: "Blâmer", modele: "بِئْسَ + nom défini + nom blâmé", exemple: "[a:بِئْسَ] [d:الْ][s:خُلُقُ] [n:الْكَذِبُ]." },
      { nom: "Espérer", modele: "عَسَى + أَنْ + subjonctif", exemple: "[a:عَسَى] [k:أَنْ] [v:تَنْجَحَ]." },
      { nom: "Nier", modele: "لَيْسَ + sujet + attribut à l'accusatif", exemple: "[a:لَيْسَتِ] [s:الْمَدْرَسَةُ] [j:بَعِيدَةً]." },
      { nom: "Conjugaison de لَيْسَ", modele: "لَسْتُ · لَسْتَ · لَسْتِ · لَيْسَ · لَيْسَتْ · لَسْنَا · لَسْتُمْ · لَيْسُوا", exemple: "[a:لَسْنَا] [j:مُتَأَخِّرِينَ]." },
    ],
    usages: [
      { quand: "Louer une personne", en: "[a:نِعْمَ] [d:ال][s:رَّجُلُ] [n:يُوسُفُ].", fr: "Quel excellent homme, Youssef !" },
      { quand: "Blâmer un défaut", en: "[a:بِئْسَ] [d:الْ][s:خُلُقُ] [n:الْكَذِبُ].", fr: "Quel vilain trait de caractère, le mensonge !" },
      { quand: "Un souhait, un espoir", en: "[a:عَسَى] [s:اللّٰهُ] [k:أَنْ] [v:يَشْفِيَهُ].", fr: "Peut-être que Dieu le guérira." },
      { quand: "Dire « je n'ai pas »", en: "[a:لَيْسَ] عِنْدِي [n:وَقْتٌ].", fr: "Je n'ai pas le temps." },
    ],
    francais:
      "Le français loue et blâme par une exclamation (« quel excellent… ! », « quel mauvais… ! »), espère avec « peut-être que… » ou « pourvu que… », et nie avec « ne… pas ». L'arabe a pour chacun un verbe figé, placé en tête, ce qui donne à ces phrases un rythme très court.",
    pieges: [
      { faux: "[x:نِعْمَ صَدِيقٌ] الْكِتَابُ.", juste: "[a:نِعْمَ] [d:ال][s:صَّدِيقُ] [n:الْكِتَابُ].", pourquoi: "Le sujet de نِعْمَ est défini par l'article." },
      { faux: "[x:عَسَى] يَنْجَحُ.", juste: "[a:عَسَى] [k:أَنْ] [v:يَنْجَحَ].", pourquoi: "عَسَى appelle أَنْ + le subjonctif." },
      { faux: "[x:لَسْتُ] جَائِعٌ.", juste: "[a:لَسْتُ] [j:جَائِعًا].", pourquoi: "Après لَيْسَ, l'attribut est à l'accusatif." },
    ],
    retenir: "نِعْمَ et بِئْسَ : un nom défini, puis le nom précisé. عَسَى : أَنْ + subjonctif. لَيْسَ : se conjugue comme un accompli, attribut à l'accusatif.",
  },

  "ar-etonnement": {
    regle:
      "L'étonnement (التَّعَجُّبُ) se dit de deux manières. 1. مَا أَفْعَلَهُ ! : مَا + un verbe au moule أَفْعَلَ (toujours à la fatha) + la chose admirée à l'accusatif : مَا أَجْمَلَ السَّمَاءَ ! 2. أَفْعِلْ بِهِ ! : un verbe à l'impératif au moule أَفْعِلْ, suivi de بِـ + la chose admirée au génitif : أَجْمِلْ بِالسَّمَاءِ ! Le verbe ne varie ni en genre ni en nombre. Pour une couleur ou un défaut, on emprunte أَشَدَّ + le maṣdar : مَا أَشَدَّ بَيَاضَ الثَّلْجِ !",
    forme: [
      { nom: "Moule 1", modele: "مَا أَفْعَلَ + accusatif", exemple: "[a:مَا] [v:أَجْمَلَ] [c:السَّمَاءَ]!" },
      { nom: "Moule 1 avec pronom", modele: "مَا أَفْعَلَهُ", exemple: "[a:مَا] [v:أَجْمَلَ][o:هَا]!" },
      { nom: "Moule 2", modele: "أَفْعِلْ بِـ + génitif", exemple: "[v:أَجْمِلْ] [k:بِ][d:ال][c:سَّمَاءِ]!" },
      { nom: "Avec أَشَدَّ", modele: "مَا أَشَدَّ + maṣdar", exemple: "[a:مَا] [v:أَشَدَّ] [c:بَيَاضَ] [c:الثَّلْجِ]!" },
    ],
    usages: [
      { quand: "Admirer", en: "[a:مَا] [v:أَجْمَلَ] [c:خَلْقَ] [c:اللّٰهِ]!", fr: "Que la création de Dieu est belle !" },
      { quand: "S'étonner du temps qui passe", en: "[a:مَا] [v:أَسْرَعَ] [c:الْوَقْتَ]!", fr: "Que le temps passe vite !" },
      { quand: "Admirer en parlant d'une personne", en: "[v:أَكْرِمْ] [k:بِ][o:هِ]!", fr: "Qu'il est généreux !" },
      { quand: "Un cri sur une couleur", en: "[a:مَا] [v:أَشَدَّ] [c:سَوَادَ] [c:اللَّيْلِ]!", fr: "Que la nuit est noire !" },
    ],
    francais:
      "Le français emploie « que » ou « comme » + un adjectif (« que le ciel est beau ! »). L'arabe n'emploie pas d'adjectif : il invente un verbe d'étonnement à partir de l'adjectif, au moule أَفْعَلَ. Le mot admiré est toujours à l'accusatif (moule 1) ou au génitif (moule 2).",
    pieges: [
      { faux: "[x:مَا أَجْمَلُ السَّمَاءُ]!", juste: "[a:مَا] [v:أَجْمَلَ] [c:السَّمَاءَ]!", pourquoi: "Le verbe est à la fatha et ce qu'on admire est à l'accusatif." },
      { faux: "[x:مَا جَمِيلَةٌ السَّمَاءُ]!", juste: "[a:مَا] [v:أَجْمَلَ] [c:السَّمَاءَ]!", pourquoi: "On ne garde pas l'adjectif : on forme un verbe sur son modèle." },
      { faux: "[x:أَجْمَلْنَ] بِالسَّمَاوَاتِ!", juste: "[v:أَجْمِلْ] [k:بِ][c:السَّمَاوَاتِ]!", pourquoi: "Dans ce moule, le verbe reste au singulier masculin." },
    ],
    retenir: "مَا أَفْعَلَهُ ! (accusatif) = أَفْعِلْ بِهِ ! (génitif) ; pour les couleurs, أَشَدَّ + maṣdar.",
  },

  "ar-verbes-approche": {
    regle:
      "Les verbes d'approche (أَفْعَالُ الْمُقَارَبَةِ) disent qu'une action était sur le point d'avoir lieu : كَادَ (faillir) et أَوْشَكَ (être sur le point). Les verbes de commencement (أَفْعَالُ الشُّرُوعِ) disent qu'elle commence : بَدَأَ, أَخَذَ, جَعَلَ, شَرَعَ. Ils se placent devant un sujet au nominatif, suivi d'un inaccompli à l'indicatif, sans أَنْ. Seul أَوْشَكَ prend d'ordinaire أَنْ + subjonctif. Le verbe d'approche porte le temps et l'accord ; le verbe suivant, qui dit l'action, reste à l'inaccompli.",
    forme: [
      { nom: "Approche", modele: "كَادَ + sujet + يَفْعَلُ", exemple: "[a:كَادَ] [s:الْمَطَرُ] [v:يَنْزِلُ]." },
      { nom: "Approche avec أَنْ", modele: "أَوْشَكَ + sujet + أَنْ + يَفْعَلَ", exemple: "[a:أَوْشَكَ] [s:الْوَقْتُ] [k:أَنْ] [v:يَنْتَهِيَ]." },
      { nom: "Commencement", modele: "بَدَأَ / أَخَذَ / جَعَلَ + sujet + يَفْعَلُ", exemple: "[a:بَدَأَ] [s:الطِّفْلُ] [v:يَبْكِي]." },
      { nom: "Avec un pronom sujet", modele: "كِدْتُ · كِدْنَا · كَادُوا", exemple: "[a:كِدْتُ] [v:أَسْقُطُ]." },
    ],
    usages: [
      { quand: "Une action évitée de peu", en: "[a:كِدْتُ] [v:أَسْقُطُ] مِنَ الْكُرْسِيِّ.", fr: "J'ai failli tomber de la chaise." },
      { quand: "Un instant imminent", en: "[a:كَادَتِ] [s:الشَّمْسُ] [v:تَغْرُبُ].", fr: "Le soleil était sur le point de se coucher." },
      { quand: "Le début d'une action", en: "[a:أَخَذَ] [s:الْجَدُّ] [v:يَحْكِي] لَنَا قِصَّةً.", fr: "Le grand-père s'est mis à nous raconter une histoire." },
      { quand: "À peine, avec la négation", en: "[a:لَا] [a:يَكَادُ] [v:يَسْمَعُ].", fr: "Il entend à peine." },
    ],
    francais:
      "Le français a les mêmes nuances : « faillir » et « être sur le point de » (approche), « se mettre à » et « commencer à » (commencement). La différence est de construction : « se mettre à » est suivi d'un infinitif, alors que l'arabe place ici un inaccompli conjugué, souvent sans particule. Et la négation de كَادَ change son sens : « presque » devient « à peine ».",
    pieges: [
      { faux: "[x:بَدَأَ] الطِّفْلُ أَنْ يَبْكِيَ.", juste: "[a:بَدَأَ] [s:الطِّفْلُ] [v:يَبْكِي].", pourquoi: "Les verbes de commencement n'ont pas de أَنْ." },
      { faux: "[x:كِدْتُ] سَقَطْتُ.", juste: "[a:كِدْتُ] [v:أَسْقُطُ].", pourquoi: "Le verbe qui suit est à l'inaccompli, pas à l'accompli." },
    ],
    retenir: "كَادَ et les verbes de commencement + inaccompli sans أَنْ ; أَوْشَكَ + أَنْ + subjonctif.",
  },
};
