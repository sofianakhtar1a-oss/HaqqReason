import type { Cours } from "../types";

/* Le Polyglotte, arabe : l'explication des leçons de grammaire ajoutées (palier « b »). */
export const COURS: Record<string, Cours> = {
  "ar-hamza-wasl-qat": {
    regle:
      "Au début d'un mot, la hamza (ء) s'écrit de deux façons. La hamza de coupure (هَمْزَةُ الْقَطْعِ) s'écrit avec sa petite tête, أ ou أُ au-dessus d'un alif, إ au-dessous quand la voyelle est une kasra ; elle se prononce toujours, au début comme au milieu de la phrase. La hamza de liaison (هَمْزَةُ الْوَصْلِ) s'écrit par un alif nu, sans tête ; elle ne se prononce qu'au début de la phrase, et disparaît dès qu'un mot la précède. Les mots à hamza de liaison forment une liste fermée : l'article الْ, quelques noms (اِبْنٌ, اِبْنَةٌ, اِسْمٌ, اِمْرَأَةٌ, اِثْنَانِ), les verbes des formes VII à X avec leurs maṣdars, et l'impératif de la forme I (اُكْتُبْ, اِفْتَحْ). Tout le reste, la forme IV comprise, a une hamza de coupure.",
    forme: [
      { nom: "Hamza de coupure", modele: "أَ · أُ · إِ (avec la tête), toujours prononcée", exemple: "[x:أَ]كَلَ · [x:أُ]مٌّ · [x:إِ]نَّ" },
      { nom: "Hamza de liaison", modele: "ا (alif nu) : noms de la liste et article الْ", exemple: "[m:ا]بْنٌ · [m:ا]سْمٌ · [m:ا]لْقَمَرُ" },
      { nom: "Forme IV (coupure)", modele: "أَفْعَلَ · إِفْعَالٌ", exemple: "[x:أَ]خْرَجَ · [x:إِ]خْرَاجٌ" },
      { nom: "Formes VII à X (liaison)", modele: "اِنْفَعَلَ · اِفْتَعَلَ · اِسْتَفْعَلَ · اِفْعَلَّ", exemple: "[m:اِ]نْكَسَرَ · [m:اِ]جْتَمَعَ · [m:اِ]سْتَعْمَلَ · [m:اِ]حْمَرَّ" },
    ],
    usages: [
      { quand: "Au début de la phrase, la liaison se prononce", en: "[m:اِ]سْمِي سَامِي.", fr: "Je m'appelle Sami (on dit ismī Sāmī, avec une kasra)." },
      { quand: "Au milieu de la phrase, elle s'efface", en: "هَذَا [m:ا]بْنُ جَارِي.", fr: "C'est le fils de mon voisin (on lit hādhā bnu jārī)." },
      { quand: "La coupure ne s'efface jamais", en: "[x:أَ]كَلَ [x:أَ]خِي تُفَّاحَةً.", fr: "Mon frère a mangé une pomme (akala akhī : les deux hamzas se disent)." },
      { quand: "Le test avec وَ", en: "[k:وَ][x:أَ]كَلَ · [k:وَ][m:ا]بْنُ", fr: "wa-akala (la hamza s'entend) · wabnu (l'alif est muet)." },
      { quand: "Forme VIII et forme IV dans la même phrase", en: "[m:اِ]جْتَمَعَ الطُّلَّابُ ثُمَّ [x:أَ]خْرَجُوا كُتُبَهُمْ.", fr: "Les élèves se sont réunis, puis ont sorti leurs livres." },
    ],
    francais:
      "Le français a un phénomène voisin sans l'écrire : le « h aspiré » (le héros) coupe les deux mots, alors que le « h muet » (l'homme) laisse les mots se lier. La hamza de coupure joue le rôle du h aspiré : elle sépare. La hamza de liaison ressemble au h muet : elle s'efface pour que les mots glissent l'un sur l'autre. La différence : en arabe, l'écriture te dit laquelle des deux tu as devant toi, grâce à la tête de la hamza.",
    pieges: [
      { faux: "[x:إِ]بْنٌ", juste: "[m:ا]بْنٌ", pourquoi: "ابْنٌ est un mot de liaison : un alif nu suffit, sans tête de hamza." },
      { faux: "[x:ا]كَلَ الْوَلَدُ", juste: "[x:أَ]كَلَ الْوَلَدُ", pourquoi: "Le verbe أَكَلَ commence par une hamza de coupure, qui doit s'écrire avec sa tête et se prononcer." },
      { faux: "[x:أَ]لْكِتَابُ", juste: "[m:ا]لْكِتَابُ", pourquoi: "L'article est toujours une hamza de liaison : alif nu." },
      { faux: "[x:أَ]جْتَمَعَ الطُّلَّابُ", juste: "[m:اِ]جْتَمَعَ الطُّلَّابُ", pourquoi: "La forme VIII (اِفْتَعَلَ) commence par une liaison. Seule la forme IV prend une coupure." },
    ],
    retenir: "Une tête de hamza (أ إ) : coupure, toujours dite ; un alif nu (ا) : liaison, muette au milieu de la phrase ; en cas de doute, mets وَ devant le mot.",
  },

  "ar-hamza-ecriture": {
    regle:
      "La hamza qui n'est pas au début du mot a besoin d'un support (une « chaise ») : alif (أ), wâw (ؤ) ou yâ' sans points (ئ) ; ou elle se pose seule sur la ligne (ء). On choisit la chaise selon la voyelle la plus forte. L'ordre de force est : kasra, damma, fatha, soukoun. Au milieu du mot, on compare la voyelle de la hamza et celle de la lettre qui précède : kasra, chaise yā' (ئ) ; damma, chaise wâw (ؤ) ; fatha, chaise alif (أ). Quand la hamza a un soukoun, c'est la voyelle d'avant qui décide. À la fin du mot, seule compte la lettre d'avant : kasra, ئ ; damma, ؤ ; fatha, أ ; soukoun ou voyelle longue, la hamza est seule sur la ligne. Après un alif long, au milieu, la hamza à fatha reste aussi seule (قِرَاءَةٌ), alors que la kasra donne un yā' (مَسَائِلُ) et la damma un wâw (تَفَاؤُلٌ).",
    forme: [
      { nom: "Au milieu : on compare deux voyelles", modele: "voyelle de la hamza et voyelle d'avant : la plus forte décide", exemple: "[r:سَ][x:أَ]لَ · [r:سُ][x:ؤَ]الٌ · [r:رَ][x:ئِ]يسٌ" },
      { nom: "Au milieu, hamza sans voyelle", modele: "la voyelle de la lettre d'avant décide", exemple: "[r:رَ][x:أْ]سٌ · [r:بِ][x:ئْ]رٌ · [r:مُ][x:ؤْ]مِنٌ" },
      { nom: "À la fin : seule la lettre d'avant compte", modele: "kasra : ئ · damma : ؤ · fatha : أ · soukoun ou voyelle longue : ء", exemple: "[r:شَاطِ][x:ئٌ] · [r:لُؤْلُ][x:ؤٌ] · [r:قَرَ][x:أَ] · [r:جَا][x:ءَ]" },
    ],
    usages: [
      { quand: "Fatha et fatha : alif", en: "[v:سَ][x:أَ]لَ الطَّالِبُ مُعَلِّمَهُ.", fr: "L'étudiant a posé une question à son professeur." },
      { quand: "Damma d'avant, fatha de la hamza : wâw", en: "هَذَا [n:سُ][x:ؤَ]الٌ صَعْبٌ.", fr: "C'est une question difficile." },
      { quand: "Kasra : yâ' sans points", en: "[n:رَ][x:ئِ]يسُ الْمَدْرَسَةِ جَالِسٌ.", fr: "Le directeur de l'école est assis." },
      { quand: "À la fin, derrière une voyelle longue : hamza seule", en: "[v:جَا][x:ءَ] الْمُعَلِّمُ مَسَاءً.", fr: "Le professeur est venu le soir." },
      { quand: "À la fin, derrière une kasra : yâ'", en: "ذَهَبْنَا إِلَى [n:شَاطِ][x:ئِ] الْبَحْرِ.", fr: "Nous sommes allés au rivage de la mer." },
    ],
    francais:
      "En français, l'orthographe d'un son se retient mot par mot (« s » ou « c » ? « f » ou « ph » ?). Pour la hamza, au contraire, l'arabe offre une vraie règle, sans exceptions courantes : un petit concours de voyelles. Une fois la règle connue, tu peux écrire un mot jamais vu. Il suffit de bien lire les voyelles du mot, qui sont d'ailleurs celles qu'on te donne dans tous les textes vocalisés.",
    pieges: [
      { faux: "سُ[x:أَ]الٌ", juste: "سُ[x:ؤَ]الٌ", pourquoi: "La damma de la lettre d'avant est plus forte que la fatha de la hamza : chaise wâw." },
      { faux: "مَسَا[x:أِ]لُ", juste: "مَسَا[x:ئِ]لُ", pourquoi: "La hamza porte une kasra : sa chaise est toujours le yā' sans points." },
      { faux: "شَيْ[x:ئٌ]", juste: "شَيْ[x:ءٌ]", pourquoi: "Derrière un soukoun, la hamza finale se pose seule sur la ligne." },
      { faux: "جَا[x:أَ]", juste: "جَا[x:ءَ]", pourquoi: "Derrière un alif long, la hamza finale n'a pas de chaise." },
    ],
    retenir: "Kasra, damma, fatha, soukoun : la plus forte voyelle choisit la chaise (ئ, ؤ, أ) ; à la fin, seule la lettre d'avant compte, et derrière un soukoun ou une voyelle longue la hamza est seule (ء).",
  },

  "ar-conjonctions": {
    regle:
      "Une conjonction de coordination (حَرْفُ الْعَطْفِ) relie deux mots ou deux phrases. Le mot qui la suit (الْمَعْطُوفُ) prend le même cas que le mot auquel il est relié (الْمَعْطُوفُ عَلَيْهِ) : nominatif avec nominatif, accusatif avec accusatif, génitif avec génitif. Les verbes relient deux verbes de même mode. Huit conjonctions sont à connaître. وَ : et, simple addition. فَـ : et aussitôt, avec une idée de suite ou de conséquence. ثُمَّ : puis, après un délai. أَوْ : ou, un choix. أَمْ : ou, quand la phrase commence par le أَ interrogatif et qu'on demande de choisir. بَلْ : non, plutôt, on corrige. لَكِنْ : mais, après une négation. حَتَّى : même, jusqu'à, le cas extrême. وَ et فَـ se collent au mot suivant ; les autres sont des mots à part.",
    forme: [
      { nom: "Conjonctions collées", modele: "وَ ou فَـ + mot (même cas que le précédent)", exemple: "[s:خَالِدٌ] [k:وَ][c:سَعِيدٌ]" },
      { nom: "Conjonctions séparées", modele: "premier terme + conjonction + terme coordonné", exemple: "[s:شَايًا] [k:أَوْ] [c:قَهْوَةً]" },
      { nom: "Choix après une question", modele: "أَ + premier terme + أَمْ + second terme", exemple: "أَتَشْرَبُ [s:شَايًا] [k:أَمْ] [c:قَهْوَةً]؟" },
    ],
    usages: [
      { quand: "وَ : simple addition", en: "جَاءَ [s:خَالِدٌ] [k:وَ][c:سَعِيدٌ].", fr: "Khalid et Saïd sont venus." },
      { quand: "فَـ : tout de suite", en: "[v:دَخَلْتُ] الْبَيْتَ [k:فَ][v:جَلَسْتُ].", fr: "Je suis entré dans la maison et je me suis aussitôt assis." },
      { quand: "ثُمَّ : plus tard", en: "قَرَأْتُ الْكِتَابَ [k:ثُمَّ] كَتَبْتُ الْمُلَخَّصَ.", fr: "J'ai lu le livre, puis j'ai écrit le résumé." },
      { quand: "أَوْ : un choix", en: "هَلْ تَشْرَبُ شَايًا [k:أَوْ] قَهْوَةً؟", fr: "Bois-tu du thé ou du café ?" },
      { quand: "أَمْ : lequel des deux ?", en: "أَتَشْرَبُ شَايًا [k:أَمْ] قَهْوَةً؟", fr: "Prends-tu du thé ou du café ? (l'un des deux)" },
      { quand: "بَلْ : on corrige", en: "اِشْتَرَيْتُ كِتَابًا [k:بَلْ] كِتَابَيْنِ.", fr: "J'ai acheté un livre, non, plutôt deux." },
      { quand: "لَكِنْ : opposition après une négation", en: "مَا جَاءَ خَالِدٌ [k:لَكِنْ] سَعِيدٌ.", fr: "Khalid n'est pas venu, mais Saïd est venu." },
      { quand: "حَتَّى : le cas extrême", en: "جَاءَ النَّاسُ [k:حَتَّى] الْأَطْفَالُ.", fr: "Tout le monde est venu, même les enfants." },
    ],
    francais:
      "Le français dit « ou » pour deux idées que l'arabe sépare : أَوْ, un choix ordinaire, et أَمْ, un choix à faire entre deux possibilités après une question. De même « mais » se dit بَلْ quand on corrige et لَكِنْ quand on s'oppose après une négation. Enfin, « et » se décline en trois nuances : وَ (et), فَـ (et aussitôt), ثُمَّ (et ensuite, plus tard). Retiens aussi que وَ et فَـ s'écrivent collés au mot suivant, comme « l' » ou « d' » en français. Notons aussi que حَتَّى sert de préposition (« jusqu'à ») : elle met alors le mot suivant au génitif (سَهِرْنَا حَتَّى الصَّبَاحِ).",
    pieges: [
      { faux: "أَتَشْرَبُ شَايًا [x:أَوْ] قَهْوَةً؟", juste: "أَتَشْرَبُ شَايًا [k:أَمْ] قَهْوَةً؟", pourquoi: "Après le أَ interrogatif, on choisit entre deux avec أَمْ. Avec أَوْ, la question deviendrait « bois-tu l'un ou l'autre : oui ou non ? »." },
      { faux: "جَاءَ خَالِدٌ وَ[x:سَعِيدًا].", juste: "جَاءَ خَالِدٌ وَ[c:سَعِيدٌ].", pourquoi: "Le mot coordonné copie le cas du premier : خَالِدٌ est au nominatif, سَعِيدٌ aussi." },
      { faux: "اِشْتَرَيْتُ كِتَابًا [x:لَكِنْ] كِتَابَيْنِ.", juste: "اِشْتَرَيْتُ كِتَابًا [k:بَلْ] كِتَابَيْنِ.", pourquoi: "لَكِنْ suit une négation ; pour corriger une phrase affirmative, on emploie بَلْ." },
      { faux: "سَهِرْنَا حَتَّى [x:الصَّبَاحُ].", juste: "سَهِرْنَا حَتَّى [n:الصَّبَاحِ].", pourquoi: "Ici حَتَّى est une préposition (« jusqu'à ») : elle met au génitif." },
    ],
    retenir: "Le mot coordonné copie le cas du premier ; وَ ajoute, فَـ enchaîne vite, ثُمَّ enchaîne plus tard, أَوْ et أَمْ choisissent, بَلْ corrige, لَكِنْ s'oppose, حَتَّى va jusqu'au bout.",
  },

  "ar-an-anna-in-inna": {
    regle:
      "Quatre petits mots se ressemblent. أَنْ (soukoun) : particule du subjonctif, elle se place devant un inaccompli qu'elle met au subjonctif ; la proposition équivaut à un nom d'action (أُرِيدُ أَنْ أَكْتُبَ : j'ai envie d'écrire). أَنَّ (chadda) : « que », elle complète un verbe de savoir, de pensée ou d'information ; comme إِنَّ, elle met son sujet à l'accusatif et laisse l'attribut au nominatif. إِنْ (soukoun) : « si », elle met les deux verbes de la condition à l'apocopé. إِنَّ (chadda) : « en vérité », elle ouvre une phrase indépendante, y compris une citation après قَالَ. On choisit entre أَنَّ et إِنَّ ainsi : si la phrase peut commencer seule ou suit قَالَ, c'est إِنَّ ; si elle est le complément d'un verbe (عَلِمَ, سَمِعَ, ظَنَّ), c'est أَنَّ.",
    forme: [
      { nom: "أَنْ + subjonctif", modele: "أَنْ + inaccompli avec fatha finale", exemple: "[a:أَنْ] [v:أَكْتُبَ]" },
      { nom: "أَنَّ + nom accusatif", modele: "أَنَّ + sujet à l'accusatif + attribut au nominatif", exemple: "[a:أَنَّ] [s:الْوَلَدَ] [j:نَاجِحٌ]" },
      { nom: "إِنْ + apocopé", modele: "إِنْ + verbe apocopé + verbe apocopé", exemple: "[a:إِنْ] [v:تَدْرُسْ] [v:تَنْجَحْ]" },
      { nom: "إِنَّ + nom accusatif", modele: "إِنَّ + sujet à l'accusatif + attribut au nominatif", exemple: "[a:إِنَّ] [s:الْعِلْمَ] [j:نُورٌ]" },
    ],
    usages: [
      { quand: "أَنْ devant un verbe", en: "أُرِيدُ [a:أَنْ] [v:أَقْرَأَ] كُلَّ يَوْمٍ.", fr: "Je veux lire tous les jours." },
      { quand: "أَنَّ après un verbe de savoir", en: "عَلِمْتُ [a:أَنَّ] [s:الْمُدِيرَ] [j:غَائِبٌ].", fr: "J'ai su que le directeur est absent." },
      { quand: "أَنَّ avec un pronom collé", en: "أَعْرِفُ [a:أَنَّ][s:هُ] كَرِيمٌ.", fr: "Je sais qu'il est généreux." },
      { quand: "إِنْ de la condition", en: "[a:إِنْ] [v:تَجْتَهِدْ] [v:تَنْجَحْ].", fr: "Si tu travailles dur, tu réussiras." },
      { quand: "إِنَّ qui ouvre la phrase", en: "[a:إِنَّ] [s:الصَّبْرَ] [j:جَمِيلٌ].", fr: "En vérité, la patience est belle." },
      { quand: "إِنَّ après قَالَ", en: "قَالَ الْمُعَلِّمُ : [a:إِنَّ] [s:الدَّرْسَ] [j:سَهْلٌ].", fr: "Le professeur a dit : « La leçon est facile »." },
    ],
    francais:
      "Le français dit « que » dans toutes les phrases où l'arabe hésite entre أَنْ (« de, que » devant un verbe) et أَنَّ (« que » devant un sujet et son attribut). Le « si » français se dit إِنْ ; il existe aussi إِذَا, qu'on étudie plus loin. Quant à إِنَّ, il n'a pas d'équivalent exact : c'est un « oui, vraiment » qui appuie la phrase, que le français rend par « en vérité », « certes », ou par rien du tout. Un bon réflexe : la chadda a le poids d'un nom (sujet et attribut), le soukoun a la légèreté d'un verbe.",
    pieges: [
      { faux: "أُرِيدُ [x:أَنَّ] أَكْتُبَ", juste: "أُرِيدُ [a:أَنْ] [v:أَكْتُبَ]", pourquoi: "Devant un verbe, on met أَنْ (soukoun), pas أَنَّ." },
      { faux: "عَلِمْتُ أَنَّ [x:الْوَلَدُ] نَاجِحٌ", juste: "عَلِمْتُ أَنَّ [s:الْوَلَدَ] نَاجِحٌ", pourquoi: "Le sujet de أَنَّ est à l'accusatif ; seul l'attribut reste au nominatif." },
      { faux: "[x:إِنَّ] تَدْرُسْ تَنْجَحْ", juste: "[a:إِنْ] تَدْرُسْ تَنْجَحْ", pourquoi: "Pour dire « si » devant un verbe, c'est إِنْ, avec un soukoun." },
      { faux: "أُرِيدُ أَنْ [x:أَكْتُبُ]", juste: "أُرِيدُ أَنْ [v:أَكْتُبَ]", pourquoi: "Après أَنْ, le verbe est au subjonctif : fatha finale." },
    ],
    retenir: "Chadda : un nom (sujet à l'accusatif, attribut au nominatif) ; soukoun : un verbe (subjonctif après أَنْ, apocopé après إِنْ) ; après قَالَ, on ouvre avec إِنَّ.",
  },

  "ar-pluriels-choses": {
    regle:
      "Quand le nom est un pluriel de choses ou d'animaux (brisé ou sain), tout ce qui s'accorde avec lui se met au féminin singulier : l'adjectif (الْكُتُبُ الْجَدِيدَةُ), l'attribut (مُفِيدَةٌ), le verbe (سَقَطَتْ), le pronom (هِيَ, ـهَا) et le démonstratif (هَذِهِ). Pour des personnes, l'accord est un vrai pluriel : الطُّلَّابُ مُجْتَهِدُونَ. À côté, le nom collectif (اِسْمُ الْجِنْسِ الْجَمْعِيِّ) désigne un ensemble avec une forme masculine singulière : تَمْرٌ (des dattes), شَجَرٌ (des arbres), سَمَكٌ (du poisson), وَرَقٌ (des feuilles, du papier), تُفَّاحٌ (des pommes). Il s'accorde au masculin singulier. Pour parler d'un seul élément, on forme le nom d'unité en ajoutant ـَةٌ : تَمْرَةٌ, شَجَرَةٌ, سَمَكَةٌ, وَرَقَةٌ, تُفَّاحَةٌ. Ce nom d'unité est féminin et a un petit pluriel en ـَاتٌ pour compter : ثَلَاثُ تَمَرَاتٍ.",
    forme: [
      { nom: "Pluriel de choses", modele: "nom au pluriel + adjectif / attribut / verbe / pronom au féminin singulier", exemple: "[n:الْكُتُبُ] [j:الْجَدِيدَةُ] [j:مُفِيدَةٌ]" },
      { nom: "Pluriel de personnes", modele: "nom au pluriel + accord au pluriel", exemple: "[s:الطُّلَّابُ] [j:مُجْتَهِدُونَ]" },
      { nom: "Nom collectif ➜ nom d'unité", modele: "collectif + ـَةٌ = un exemplaire", exemple: "[n:تَمْرٌ] ➜ [n:تَمْرَةٌ]" },
      { nom: "Petit pluriel de l'unité", modele: "nom d'unité sans ـَةٌ + ـَاتٌ : pour compter jusqu'à dix", exemple: "[n:تَمْرَةٌ] ➜ [n:تَمَرَاتٌ]" },
    ],
    usages: [
      { quand: "Adjectif d'un pluriel de choses", en: "[n:الْمَدَارِسُ] [j:الْكَبِيرَةُ] [j:جَمِيلَةٌ].", fr: "Les grandes écoles sont belles." },
      { quand: "Verbe après un pluriel de choses", en: "[n:الْكُتُبُ] [v:سَقَطَتْ] مِنَ الطَّاوِلَةِ.", fr: "Les livres sont tombés de la table." },
      { quand: "Pronom qui reprend des choses", en: "الْأَقْلَامُ عَلَى الطَّاوِلَةِ وَ[o:هِيَ] زَرْقَاءُ.", fr: "Les stylos sont sur la table et ils sont bleus." },
      { quand: "Accord avec des personnes", en: "[s:الطُّلَّابُ] [j:الْجُدُدُ] [j:مُجْتَهِدُونَ].", fr: "Les nouveaux élèves sont assidus." },
      { quand: "Nom collectif et nom d'unité", en: "[n:التَّمْرُ] [j:لَذِيذٌ]، وَأَكَلْتُ [n:تَمْرَةً] وَاحِدَةً.", fr: "Les dattes sont délicieuses, et j'ai mangé une datte." },
      { quand: "Compter avec le nom d'unité", en: "أَكَلْتُ [n:ثَلَاثَ تَمَرَاتٍ] صَبَاحًا.", fr: "J'ai mangé trois dattes le matin." },
    ],
    francais:
      "En français, « les livres sont nouveaux » : l'accord est au pluriel. L'arabe range tout ce qui n'est pas une personne derrière un « elle » : الْكُتُبُ جَدِيدَةٌ, comme si l'on disait « les livres, elle est nouvelle ». Pour le collectif, le français a quelques équivalents (le feuillage, la volaille, le linge, la foule) ; l'arabe en a beaucoup plus, surtout pour les fruits, les arbres et les poissons, et il fabrique l'unité à la demande : une datte, un arbre, un poisson.",
    pieges: [
      { faux: "الْكُتُبُ [x:ضَاعُوا]", juste: "الْكُتُبُ [v:ضَاعَتْ]", pourquoi: "Un pluriel de choses est un féminin singulier : le verbe prend ـَتْ, jamais ـُوا." },
      { faux: "الْأَقْلَامُ [x:هُمْ] جَدِيدَةٌ", juste: "الْأَقْلَامُ [o:هِيَ] جَدِيدَةٌ", pourquoi: "Le pronom qui reprend des choses est هِيَ, « elle »." },
      { faux: "الطُّلَّابُ [x:مُجْتَهِدَةٌ]", juste: "الطُّلَّابُ [j:مُجْتَهِدُونَ]", pourquoi: "Pour des personnes, l'accord est un vrai pluriel." },
      { faux: "أَكَلْتُ [x:تَمْرًا] وَاحِدًا", juste: "أَكَلْتُ [n:تَمْرَةً] وَاحِدَةً", pourquoi: "Un seul exemplaire demande le nom d'unité, féminin." },
    ],
    retenir: "Des choses : « elle » (féminin singulier) ; des personnes : un vrai pluriel ; le collectif est masculin singulier, et ـَةٌ en fait un exemplaire.",
  },

  "ar-kam": {
    regle:
      "كَمْ est un mot invariable qui exprime la quantité. Dans la question (كَمِ الِاسْتِفْهَامِيَّةُ), il signifie « combien ? » : on attend un nombre en réponse, et le compté (تَمْيِيزٌ) qui suit est un nom singulier à l'accusatif : كَمْ كِتَابًا قَرَأْتَ ؟ Quand une préposition précède كَمْ, le compté peut aussi se mettre au génitif (بِكَمْ دِينَارٍ ؟). Dans l'exclamation (كَمِ الْخَبَرِيَّةُ), il signifie « que de… ! » et exprime la grande quantité : on n'attend pas de réponse, et le compté est un nom au génitif, singulier d'ordinaire, introduit souvent par مِنْ : كَمْ مِنْ كِتَابٍ قَرَأْتُ ! Devant l'alif de liaison, le mîm prend une kasra : كَمِ السَّاعَةُ ؟",
    forme: [
      { nom: "كَمْ de la question", modele: "كَمْ + singulier indéfini à l'accusatif + verbe ou phrase", exemple: "[a:كَمْ] [n:كِتَابًا] قَرَأْتَ؟" },
      { nom: "كَمْ de l'exclamation", modele: "كَمْ + مِنْ + singulier indéfini au génitif", exemple: "[a:كَمْ] [k:مِنْ] [n:كِتَابٍ] قَرَأْتُ!" },
      { nom: "كَمْ sans compté", modele: "كَمِ + nom défini (quelle heure, quel âge)", exemple: "[a:كَمِ] [n:السَّاعَةُ] الْآنَ؟" },
    ],
    usages: [
      { quand: "Demander une quantité", en: "[a:كَمْ] [n:طَالِبًا] فِي الْفَصْلِ؟", fr: "Combien d'élèves y a-t-il dans la classe ?" },
      { quand: "Demander une durée", en: "[a:كَمْ] [n:يَوْمًا] سَافَرْتَ؟", fr: "Combien de jours as-tu voyagé ?" },
      { quand: "Demander le nombre de fois", en: "[a:كَمْ] [n:مَرَّةً] زُرْتَ الْمَدِينَةَ؟", fr: "Combien de fois as-tu visité la ville ?" },
      { quand: "Demander l'heure", en: "[a:كَمِ] [n:السَّاعَةُ] الْآنَ؟", fr: "Quelle heure est-il maintenant ?" },
      { quand: "S'exclamer sur une grande quantité", en: "[a:كَمْ] [k:مِنْ] [n:لَيْلَةٍ] سَهِرْتُ فِي الْمَكْتَبَةِ!", fr: "Que de nuits j'ai veillées dans la bibliothèque !" },
      { quand: "S'exclamer sans مِنْ", en: "[a:كَمْ] [n:طَالِبٍ] نَجَحَ بِفَضْلِ الْجِدِّ!", fr: "Que d'élèves ont réussi grâce à l'effort !" },
    ],
    francais:
      "Le français dit « combien de livres ? » pour la question et « que de livres ! » (ou « combien de livres… ! ») pour l'exclamation : mêmes mots que l'arabe, sauf que l'arabe distingue les deux par la désinence du compté. Autre différence : après un vrai nombre, le français laisse le nom au pluriel (« trois livres »), alors que l'arabe, après كَمْ, met le compté au singulier (« combien livre ? »), comme il le fait après les nombres de 11 à 99. Enfin كَمْ ne s'accorde jamais : il n'y a ni genre ni pluriel.",
    pieges: [
      { faux: "كَمْ [x:كُتُبًا] قَرَأْتَ؟", juste: "كَمْ [n:كِتَابًا] قَرَأْتَ؟", pourquoi: "Le compté de كَمْ est au singulier, comme après les nombres de 11 à 99." },
      { faux: "كَمْ مِنْ [x:طَالِبًا] نَجَحَ!", juste: "كَمْ مِنْ [n:طَالِبٍ] نَجَحَ!", pourquoi: "Après مِنْ, tout nom est au génitif : la kasra marque l'exclamation." },
      { faux: "كَمْ [x:مَرَّاتٍ] زُرْتَ الْمَدِينَةَ؟", juste: "كَمْ [n:مَرَّةً] زُرْتَ الْمَدِينَةَ؟", pourquoi: "Le compté reste un singulier : مَرَّةً, jamais le pluriel." },
    ],
    retenir: "كَمْ + singulier accusatif = question ; كَمْ (مِنْ) + singulier génitif = exclamation ; le compté est toujours au singulier.",
  },

  "ar-moules-pluriels": {
    regle:
      "Le pluriel brisé (جَمْعُ التَّكْسِيرِ) refait la charpente du mot : les lettres de la racine restent, les voyelles changent, des lettres s'ajoutent. On a vu cinq moules : أَفْعَالٌ (أَقْلَامٌ), فُعُولٌ (بُيُوتٌ), فِعَالٌ (جِبَالٌ), فُعُلٌ (كُتُبٌ), فُعَلَاءُ (عُلَمَاءُ). Voici quatre moules de plus, assez réguliers : أَفْعِلَاءُ, مَفَاعِلُ, فَوَاعِلُ, فَعَائِلُ. Pour deviner le pluriel d'un mot, regarde la forme du singulier. Un nom de lieu ou d'instrument en مَفْعَلٌ, مَفْعِلٌ, مَفْعَلَةٌ donne مَفَاعِلُ (مَدْرَسَةٌ, مَسْجِدٌ, مَكْتَبٌ, مَطْعَمٌ). Un فَاعِلَةٌ ou فَاعِلٌ de chose donne فَوَاعِلُ (نَافِذَةٌ, فَائِدَةٌ, شَارِعٌ). Un féminin en فَعِيلَةٌ ou فِعَالَةٌ donne فَعَائِلُ (رِسَالَةٌ, جَرِيدَةٌ, حَقِيبَةٌ). Un nom de personne en فَعِيلٌ donne فُعَلَاءُ (وَزِيرٌ, فَقِيرٌ, عَظِيمٌ) ou أَفْعِلَاءُ (صَدِيقٌ, قَرِيبٌ, غَنِيٌّ). Les noms courts de trois lettres (فَعْلٌ, فَعَلٌ, فِعْلٌ) restent imprévisibles : on les apprend par paires. Les moules en اءُ, مَفَاعِلُ, فَوَاعِلُ et فَعَائِلُ sont des diptotes (sans tanwîn).",
    forme: [
      { nom: "مَفَاعِلُ (lieux)", modele: "مَفْعَلَةٌ ➜ مَفَاعِلُ", exemple: "[n:مَدْرَسَةٌ] ➜ [p:مَ][r:دَ][p:ا][r:رِسُ]" },
      { nom: "فَوَاعِلُ (choses en فَاعِلَةٌ)", modele: "فَاعِلَةٌ ➜ فَوَاعِلُ", exemple: "[n:نَافِذَةٌ] ➜ [r:نَ][p:وَ][p:ا][r:فِذُ]" },
      { nom: "فَعَائِلُ (féminins en فَعِيلَةٌ)", modele: "فَعِيلَةٌ ➜ فَعَائِلُ", exemple: "[n:رِسَالَةٌ] ➜ [r:رَسَ][p:ا][p:ئِ][r:لُ]" },
      { nom: "فُعَلَاءُ (personnes)", modele: "فَعِيلٌ ➜ فُعَلَاءُ", exemple: "[n:وَزِيرٌ] ➜ [r:وُزَرَ][p:اءُ]" },
      { nom: "أَفْعِلَاءُ (personnes)", modele: "فَعِيلٌ ➜ أَفْعِلَاءُ", exemple: "[n:صَدِيقٌ] ➜ [p:أَ][r:صْدِ][r:قَ][p:اءُ]" },
    ],
    usages: [
      { quand: "Les lieux", en: "فِي الْمَدِينَةِ [n:مَدَارِسُ] كَبِيرَةٌ وَ[n:مَسَاجِدُ] قَدِيمَةٌ.", fr: "Dans la ville, il y a de grandes écoles et de vieilles mosquées." },
      { quand: "Les choses en فَاعِلَةٌ", en: "فَتَحْتُ [n:النَّوَافِذَ] فَدَخَلَ الْهَوَاءُ.", fr: "J'ai ouvert les fenêtres, et l'air est entré." },
      { quand: "Les féminins en فَعِيلَةٌ ou فِعَالَةٌ", en: "كَتَبْتُ ثَلَاثَ [n:رَسَائِلَ] إِلَى [n:أَصْدِقَائِي].", fr: "J'ai écrit trois lettres à mes amis." },
      { quand: "Les personnes", en: "اِجْتَمَعَ [n:الْوُزَرَاءُ] وَ[n:الْعُلَمَاءُ].", fr: "Les ministres et les savants se sont réunis." },
      { quand: "Un diptote accompagné d'un adjectif", en: "اِشْتَرَيْتُ [n:حَقَائِبَ] جَدِيدَةً.", fr: "J'ai acheté de nouveaux sacs." },
    ],
    francais:
      "Le français forme presque tous ses pluriels en ajoutant un « s » : un livre, des livres. L'arabe a une autre logique : le pluriel brisé est un autre mot, comme « un œil, des yeux » ou « un cheval, des chevaux », mais avec des familles. Dans une même famille de moules, les mots se comportent de la même manière, ce qui rend la mémoire plus facile : une fois que tu connais مَدَارِسُ, tu devines مَسَاجِدُ, مَكَاتِبُ et مَطَاعِمُ.",
    pieges: [
      { faux: "جَاءَ [x:الْوَزِيرُونَ]", juste: "جَاءَ [n:الْوُزَرَاءُ]", pourquoi: "Un nom en فَعِيلٌ prend un pluriel brisé, non le pluriel masculin sain." },
      { faux: "عِنْدِي [x:أَصْدِقَاءٌ]", juste: "عِنْدِي [n:أَصْدِقَاءُ]", pourquoi: "Ce moule est un diptote : la damma finale, sans tanwîn." },
      { faux: "[x:مَدْرَسَاتٌ] كَبِيرَةٌ", juste: "[n:مَدَارِسُ] كَبِيرَةٌ", pourquoi: "Un nom de lieu en مَـ forme son pluriel sur le moule مَفَاعِلُ." },
      { faux: "فِي [x:مَسَاجِدٍ] قَدِيمَةٍ", juste: "فِي [n:مَسَاجِدَ] قَدِيمَةٍ", pourquoi: "Un diptote au génitif prend la fatha, alors que l'adjectif, lui, garde la kasra et le tanwîn." },
    ],
    retenir: "Regarde le singulier : مَفْعَلَةٌ ➜ مَفَاعِلُ, فَاعِلَةٌ ➜ فَوَاعِلُ, فَعِيلَةٌ ➜ فَعَائِلُ, فَعِيلٌ de personne ➜ فُعَلَاءُ ou أَفْعِلَاءُ ; les mots courts s'apprennent par paires.",
  },

  "ar-manqous-maqsour": {
    regle:
      "Certains noms se terminent par une voyelle longue, qui cache la désinence du cas. Le مَنْقُوصٌ (nom défectueux) se termine par un yā' précédé d'une kasra : قَاضٍ, دَاعٍ, مُحَامٍ. Défini, il garde son yā' sans signe au nominatif et au génitif (الْقَاضِي) et le porte avec une fatha à l'accusatif (الْقَاضِيَ). Indéfini, il perd son yā' au nominatif et au génitif, remplacé par le tanwîn kasra sous la lettre d'avant (قَاضٍ), et le retrouve à l'accusatif (قَاضِيًا). Le مَقْصُورٌ (nom raccourci) se termine par un alif long, écrit ا (عَصًا, الْعَصَا) ou ى (فَتًى, الْفَتَى, مُسْتَشْفًى) : il ne change à aucun cas, et le cas se lit à l'adjectif ou au verbe voisin. Indéfini, il porte un tanwîn fatha sur la lettre d'avant à tous les cas. Le مَمْدُودٌ (nom allongé) se termine par un alif long suivi d'une hamza : سَمَاءٌ, صَحْرَاءُ. Il se décline normalement, sauf quand la hamza est la marque du féminin (صَحْرَاءُ, حَمْرَاءُ) ou du pluriel (أَصْدِقَاءُ) : il est alors un diptote.",
    forme: [
      { nom: "Le مَنْقُوصٌ défini", modele: "الْقَاضِي (nominatif, génitif) · الْقَاضِيَ (accusatif)", exemple: "[n:الْقَاضِ][t:ي] · [n:الْقَاضِ][t:يَ]" },
      { nom: "Le مَنْقُوصٌ indéfini", modele: "قَاضٍ (nominatif, génitif) · قَاضِيًا (accusatif)", exemple: "[n:قَاضٍ] · [n:قَاضِ][t:يًا]" },
      { nom: "Le مَقْصُورٌ", modele: "même fin à tous les cas : فَتًى, الْفَتَى, عَصًا, الْعَصَا", exemple: "[x:فَتًى] · [x:الْفَتَى] · [x:عَصًا] · [x:الْعَصَا]" },
      { nom: "Le مَمْدُودٌ ordinaire", modele: "سَمَاءٌ · سَمَاءً · سَمَاءٍ (avec tanwîn)", exemple: "[n:سَمَاءٌ] · [n:سَمَاءً] · [n:سَمَاءٍ]" },
      { nom: "Le مَمْدُودٌ diptote", modele: "صَحْرَاءُ · صَحْرَاءَ (sans tanwîn, fatha au génitif)", exemple: "[x:صَحْرَاءُ] · [x:صَحْرَاءَ]" },
    ],
    usages: [
      { quand: "Défini au nominatif", en: "جَاءَ [n:الْقَاضِ][t:ي].", fr: "Le juge est venu." },
      { quand: "Défini à l'accusatif", en: "رَأَيْتُ [n:الْقَاضِ][t:يَ] فِي الْمَحْكَمَةِ.", fr: "J'ai vu le juge au tribunal." },
      { quand: "Indéfini au génitif", en: "مَرَرْتُ بِ[n:قَاضٍ] عَادِلٍ.", fr: "Je suis passé près d'un juge équitable." },
      { quand: "Le مَقْصُورٌ, cas lu à l'adjectif", en: "ذَهَبْتُ إِلَى [x:مُسْتَشْفًى] كَبِيرٍ.", fr: "Je suis allé dans un grand hôpital." },
      { quand: "Le مَقْصُورٌ à l'accusatif", en: "رَأَيْتُ [x:عَصًا] طَوِيلَةً.", fr: "J'ai vu un long bâton." },
      { quand: "Le مَمْدُودٌ diptote", en: "سَافَرْنَا إِلَى [x:صَحْرَاءَ] وَاسِعَةٍ.", fr: "Nous avons voyagé vers un vaste désert." },
    ],
    francais:
      "En français, un nom ne change jamais de fin selon sa fonction : « le juge » reste « le juge » partout. L'arabe a des cas, mais certains noms ont une fin qui ne peut pas les montrer, comme un mot français terminé par un « e » muet ne montre pas son genre à l'oreille. Dans ces cas, on lit la fonction dans les mots voisins : l'adjectif qui suit, ou le verbe. Les textes vocalisés notent justement ce cas sur l'adjectif, pas sur le nom.",
    pieges: [
      { faux: "جَاءَ [x:قَاضِيٌ]", juste: "جَاءَ [n:قَاضٍ]", pourquoi: "Indéfini, au nominatif, le yā' tombe : tanwîn kasra sous le ض." },
      { faux: "رَأَيْتُ [x:قَاضٍ]", juste: "رَأَيْتُ [n:قَاضِ][t:يًا]", pourquoi: "À l'accusatif, le yā' revient et prend le tanwîn fatha." },
      { faux: "مَرَرْتُ بِ[x:الْقَاضِيِ]", juste: "مَرَرْتُ بِ[n:الْقَاضِ][t:ي]", pourquoi: "Le yā' d'un défini ne porte jamais de damma ni de kasra." },
      { faux: "فِي [x:صَحْرَاءٍ] وَاسِعَةٍ", juste: "فِي [x:صَحْرَاءَ] وَاسِعَةٍ", pourquoi: "صَحْرَاءُ est un diptote : fatha au génitif, sans tanwîn." },
    ],
    retenir: "Quand la fin est une voyelle longue : le yā' de قَاضٍ tombe à l'indéfini, عَصًا ne change jamais (on lit le cas à l'adjectif), et صَحْرَاءُ, diptote, n'a pas de tanwîn.",
  },

  "ar-mabni-murab": {
    regle:
      "Un mot est variable (مُعْرَبٌ) quand sa dernière voyelle change avec son rôle dans la phrase : les noms, les adjectifs, et l'inaccompli (يَكْتُبُ, لَنْ يَكْتُبَ, لَمْ يَكْتُبْ). Un mot est figé (مَبْنِيٌّ) quand sa fin reste la même dans tous les cas : les pronoms (أَنَا, هُوَ, نَحْنُ), les démonstratifs (هَذَا, هَذِهِ, ذَلِكَ), les relatifs (الَّذِي, الَّتِي), les interrogatifs (مَنْ, مَا, كَيْفَ, أَيْنَ), certains adverbes (هُنَا, هُنَاكَ, حَيْثُ, أَمْسِ, الْآنَ, إِذْ), les particules (فِي, مِنْ, وَ, لَمْ), l'accompli (كَتَبَ, كَتَبْتُ, كَتَبُوا) et l'impératif (اُكْتُبْ) ; l'inaccompli n'est figé que dans de rares cas, comme avec le nûn du féminin pluriel (يَكْتُبْنَ). Un mot figé est dit « figé sur » sa voyelle : حَيْثُ sur la damma, أَمْسِ sur la kasra, هُنَا sur le soukoun, كَتَبَ sur la fatha. Les duels (هَذَانِ, اللَّذَانِ) font exception : ils se déclinent. Le test : mets le mot comme sujet, comme objet, puis après une préposition ; si la fin ne change pas, il est figé.",
    forme: [
      { nom: "Un mot variable (مُعْرَبٌ)", modele: "la fin suit le rôle : ـُ, ـَ, ـِ", exemple: "[n:الْوَلَدُ] · [n:الْوَلَدَ] · [n:الْوَلَدِ]" },
      { nom: "Un mot figé (مَبْنِيٌّ)", modele: "la même fin à tous les cas", exemple: "[x:هَذَا] · [x:الَّذِي] · [x:أَنَا]" },
      { nom: "Des adverbes figés", modele: "هُنَا, حَيْثُ, أَمْسِ, الْآنَ", exemple: "[x:هُنَا] · [x:حَيْثُ] · [x:أَمْسِ]" },
      { nom: "Le verbe", modele: "accompli et impératif figés ; inaccompli variable", exemple: "[x:كَتَبَ] · [x:اُكْتُبْ] · [n:يَكْتُبُ]" },
    ],
    usages: [
      { quand: "Un nom change avec son rôle", en: "جَاءَ [n:الرَّجُلُ]، وَرَأَيْتُ [n:الرَّجُلَ].", fr: "L'homme est venu, et j'ai vu l'homme." },
      { quand: "Un démonstratif ne change pas", en: "جَاءَ [x:هَذَا] الرَّجُلُ، وَرَأَيْتُ [x:هَذَا] الرَّجُلَ.", fr: "Cet homme est venu, et j'ai vu cet homme." },
      { quand: "Un relatif ne change pas", en: "جَاءَ [x:الَّذِي] نَجَحَ، وَرَأَيْتُ [x:الَّذِي] نَجَحَ.", fr: "Celui qui a réussi est venu, et j'ai vu celui qui a réussi." },
      { quand: "Des adverbes figés", en: "جَلَسْتُ [x:هُنَا]، وَذَهَبْتُ [x:حَيْثُ] ذَهَبَ أَبِي.", fr: "Je me suis assis ici, et je suis allé là où mon père est allé." },
      { quand: "L'accompli est figé, l'inaccompli varie", en: "[x:كَتَبَ] الْوَلَدُ أَمْسِ، وَ[n:يَكْتُبُ] الْيَوْمَ، وَلَنْ [n:يَكْتُبَ] غَدًا.", fr: "Le garçon a écrit hier, il écrit aujourd'hui et n'écrira pas demain." },
    ],
    francais:
      "En français, les noms n'ont pas de cas, mais les pronoms en ont : « il », « le », « lui » changent selon la fonction. En arabe, c'est presque l'inverse : les noms ont des cas, alors que les pronoms isolés ne changent pas. Quand on dit d'un mot arabe qu'il est « figé », il faut donc le comparer à un mot français invariable, comme « hier » ou « ici », qui ne change jamais de forme.",
    pieges: [
      { faux: "جَاءَ هَذَا [x:الرَّجُلَ]", juste: "جَاءَ هَذَا [n:الرَّجُلُ]", pourquoi: "Le démonstratif est figé, mais le nom qui le suit prend le cas de son rôle : ici, sujet, donc damma." },
      { faux: "ذَهَبْتُ [x:حَيْثَ] ذَهَبَ أَبِي", juste: "ذَهَبْتُ [x:حَيْثُ] ذَهَبَ أَبِي", pourquoi: "حَيْثُ est figée sur la damma, quelle que soit sa fonction." },
      { faux: "لَنْ [x:يَكْتُبُ]", juste: "لَنْ [n:يَكْتُبَ]", pourquoi: "L'inaccompli est variable : après لَنْ, il se met au subjonctif." },
      { faux: "رَأَيْتُهُ [x:أَمْسُ]", juste: "رَأَيْتُهُ [x:أَمْسِ]", pourquoi: "أَمْسِ est figé sur la kasra." },
    ],
    retenir: "Test des trois phrases : si la fin change, le mot est variable (noms, inaccompli) ; si elle reste, il est figé (pronoms, démonstratifs, relatifs, هُنَا, حَيْثُ, أَمْسِ, accompli, impératif).",
  },

  "ar-amma-lamma-idh": {
    regle:
      "Cinq petits mots structurent un récit. أَمَّا (« quant à ») ouvre un contraste ; le mot qui suit est le sujet au nominatif, et la suite commence obligatoirement par فَـ : أَمَّا الْعِلْمُ فَنَافِعٌ. لَمَّا suivie d'un accompli veut dire « quand, lorsque » ; avec un inaccompli à l'apocopé elle veut dire « pas encore ». إِذْ signifie « au moment où, alors que » et introduit une phrase (verbale ou nominale) pour un fait passé. إِذَا de la surprise (إِذَا الْفُجَائِيَّةُ) suit فَـ et annonce un fait inattendu : le nom qui la suit est au nominatif, car la phrase est nominale ; elle n'a rien à voir avec إِذَا de la condition, suivie d'un verbe. بَيْنَمَا (« pendant que ») introduit une action en cours, souvent complétée par إِذْ ou فَإِذَا pour l'événement soudain.",
    forme: [
      { nom: "أَمَّا … فَـ", modele: "أَمَّا + nom au nominatif + فَـ + suite", exemple: "[a:أَمَّا] [s:الْوَلَدُ] [k:فَ][v:ذَهَبَ]" },
      { nom: "لَمَّا + accompli", modele: "لَمَّا + accompli + accompli", exemple: "[a:لَمَّا] [v:دَخَلْتُ] [v:وَقَفُوا]" },
      { nom: "إِذْ + phrase", modele: "fait passé + إِذْ + verbe ou nom", exemple: "[k:إِذْ] [v:كُنَّا] نَأْكُلُ" },
      { nom: "فَإِذَا de la surprise", modele: "verbe + فَإِذَا + nom au nominatif + attribut", exemple: "[k:فَإِذَا] [s:الْمَطَرُ] يَنْزِلُ" },
      { nom: "بَيْنَمَا … إِذْ", modele: "بَيْنَمَا + phrase + إِذْ + événement soudain", exemple: "[a:بَيْنَمَا] [s:أَنَا] أَمْشِي [k:إِذْ] [v:رَأَيْتُ] صَدِيقِي" },
    ],
    usages: [
      { quand: "Un contraste avec أَمَّا", en: "[a:أَمَّا] [s:الْعِلْمُ] [k:فَ]نَافِعٌ.", fr: "Quant à la science, elle est utile." },
      { quand: "« Quand » avec لَمَّا", en: "[a:لَمَّا] [v:وَصَلْتُ] إِلَى الْمَدْرَسَةِ [v:بَدَأَتِ] الْحِصَّةُ.", fr: "Quand je suis arrivé à l'école, le cours a commencé." },
      { quand: "« Pas encore » avec لَمَّا", en: "[a:لَمَّا] [v:يَصِلِ] الْقِطَارُ بَعْدُ.", fr: "Le train n'est pas encore arrivé." },
      { quand: "« Alors que » avec إِذْ", en: "جَاءَ الضَّيْفُ [k:إِذْ] [v:كُنَّا] نَأْكُلُ.", fr: "L'invité est venu alors que nous mangions." },
      { quand: "La surprise", en: "دَخَلْتُ الْغُرْفَةَ [k:فَإِذَا] [s:الْأَنْوَارُ] مُطْفَأَةٌ.", fr: "Je suis entré dans la pièce : voilà que les lumières étaient éteintes." },
      { quand: "« Pendant que » avec بَيْنَمَا", en: "[a:بَيْنَمَا] [s:أَنَا] أَمْشِي فِي الشَّارِعِ [k:إِذْ] [v:رَأَيْتُ] صَدِيقِي.", fr: "Alors que je marchais dans la rue, j'ai vu mon ami." },
    ],
    francais:
      "Le français a des équivalents : « quant à » (أَمَّا), « quand, lorsque » (لَمَّا), « alors que, au moment où » (إِذْ, بَيْنَمَا), « et voilà que, soudain » (فَإِذَا). Mais l'arabe est plus strict : après « quant à », il exige la particule فَـ, que le français ne rend pas ; et il distingue deux petits mots proches, لَمَّا (quand) et لَمْ (ne… pas), qu'il ne faut pas confondre. Dans un récit français, le temps de la narration (« et soudain… ») change ; en arabe, c'est le petit mot qui prévient.",
    pieges: [
      { faux: "أَمَّا الْوَلَدُ [x:ذَهَبَ] إِلَى الْمَدْرَسَةِ", juste: "أَمَّا الْوَلَدُ [k:فَ][v:ذَهَبَ] إِلَى الْمَدْرَسَةِ", pourquoi: "Après أَمَّا, la suite commence obligatoirement par فَـ." },
      { faux: "خَرَجْتُ فَإِذَا [x:الْمَطَرَ] يَنْزِلُ", juste: "خَرَجْتُ فَإِذَا [s:الْمَطَرُ] يَنْزِلُ", pourquoi: "Après إِذَا de la surprise, la phrase est nominale : le nom est au nominatif." },
      { faux: "جَاءَ الضَّيْفُ [x:إِذَا] كُنَّا نَأْكُلُ", juste: "جَاءَ الضَّيْفُ [k:إِذْ] كُنَّا نَأْكُلُ", pourquoi: "Pour un fait passé, c'est إِذْ ; إِذَا regarde l'avenir ou exprime la surprise." },
      { faux: "[x:لَمْ] دَخَلْتُ الْفَصْلَ وَقَفَ الطُّلَّابُ", juste: "[a:لَمَّا] دَخَلْتُ الْفَصْلَ وَقَفَ الطُّلَّابُ", pourquoi: "لَمْ nie ; pour dire « quand », il faut لَمَّا + accompli." },
    ],
    retenir: "أَمَّا… فَـ (quant à), لَمَّا + accompli (quand), إِذْ (alors que), فَإِذَا + nominatif (et voilà), بَيْنَمَا (pendant que).",
  },

  "ar-quatre-etats": {
    regle:
      "Un mot variable de l'arabe se présente toujours dans l'un de quatre états, selon la fonction qu'il remplit. Le rafʿ (رَفْعٌ, nominatif) est l'état du sujet et de l'attribut ; le naṣb (نَصْبٌ, accusatif) celui du complément ; le jarr (جَرٌّ, génitif) celui du nom après une préposition ou en annexion (d'autres livres disent خَفْضٌ : c'est le même état) ; le jazm (جَزْمٌ, apocopé) celui du verbe à l'inaccompli après لَمْ, لَمَّا, لَا de l'interdiction, la lâm de l'ordre ou une particule de condition comme إِنْ. Le nom connaît le rafʿ, le naṣb et le jarr ; le verbe, le rafʿ, le naṣb et le jazm. Chaque état se reconnaît à des marques : 4 pour le rafʿ (la damma, le wâw, l'alif, le nûn), 5 pour le naṣb (la fatha, l'alif, la kasra, le yâ', la chute du nûn), 3 pour le jarr (la kasra, le yâ', la fatha) et 2 ou 3 pour le jazm (le soukoun, la chute du nûn, et, selon les livres, la chute de la lettre faible). Cette fiche réunit ce que trois leçons ont vu chacune de leur côté : « L'étiquette au bout du mot » (les trois cas du nom), « Le passé qu'on efface » (le jazm après لَمْ) et « Le feu tricolore du verbe » (les trois modes).",
    forme: [
      { nom: "Rafʿ : 4 marques", modele: "la damma (ـُ), le wâw (ـُونَ), l'alif (ـَانِ), le nûn des cinq verbes", exemple: "[s:الْوَلَدُ] · [s:الْمُسْلِمُونَ] · [s:الْمُسْلِمَانِ] · [s:يَكْتُبُونَ]" },
      { nom: "Naṣb : 5 marques", modele: "la fatha, l'alif (cinq noms), la kasra (pluriel féminin sain), le yâ' (duel, pluriel masculin sain), la chute du nûn (cinq verbes)", exemple: "[c:الْوَلَدَ] · [c:أَبَاكَ] · [c:الْمُسْلِمَاتِ] · [c:الْمُسْلِمِينَ] · لَنْ [c:تَكْتُبُوا]" },
      { nom: "Jarr : 3 marques", modele: "la kasra, le yâ' (duel, pluriel masculin sain, cinq noms), la fatha (diptotes)", exemple: "[n:الْوَلَدِ] · [n:الْمُسْلِمِينَ] · [n:إِبْرَاهِيمَ]" },
      { nom: "Jazm : 2 ou 3 marques", modele: "le soukoun, la chute du nûn (cinq verbes), la chute de la lettre faible", exemple: "[v:يَكْتُبْ] · [v:تَكْتُبُوا] · [v:يَخْشَ]" },
    ],
    usages: [
      { quand: "Rafʿ : un sujet à la damma (Coran 1:2)", en: "[s:الْحَمْدُ] لِلّٰهِ رَبِّ الْعَالَمِينَ.", fr: "Louange à Dieu, Seigneur des mondes. الْحَمْدُ est au rafʿ, avec la damma." },
      { quand: "Rafʿ : un sujet au wâw (Coran 23:1)", en: "قَدْ أَفْلَحَ [s:الْمُؤْمِنُونَ].", fr: "Les croyants ont assurément réussi. Pluriel masculin sain : le wâw marque le rafʿ." },
      { quand: "Naṣb : fatha et yâ' (Coran 2:195)", en: "إِنَّ [c:اللّٰهَ] يُحِبُّ [c:الْمُحْسِنِينَ].", fr: "Dieu aime ceux qui font le bien. Deux marques du naṣb dans une seule phrase." },
      { quand: "Naṣb du verbe : la chute du nûn (Coran 3:92)", en: "لَنْ [c:تَنَالُوا] الْبِرَّ.", fr: "Vous n'atteindrez pas la vertu, la piété véritable. لَنْ met le verbe au naṣb : le nûn de تَنَالُونَ tombe." },
      { quand: "Jarr : kasra et yâ' (Coran 2:34)", en: "وَكَانَ مِنَ [n:الْكَافِرِينَ].", fr: "Et il fut parmi les mécréants. Après مِنَ, le pluriel masculin sain prend le yâ'." },
      { quand: "Jarr d'un diptote : la fatha (Coran 37:109)", en: "سَلَامٌ عَلَى [n:إِبْرَاهِيمَ].", fr: "Paix sur Ibrahim. Un diptote n'a pas de kasra : la fatha marque son jarr." },
      { quand: "Jazm : le soukoun (Coran 112:3)", en: "[k:لَمْ] [v:يَلِدْ] وَلَمْ يُولَدْ.", fr: "Il n'a pas engendré, et n'a pas été engendré. Le verbe porte le soukoun." },
      { quand: "Jazm et naṣb ensemble (Coran 2:24)", en: "فَإِنْ [k:لَمْ] [v:تَفْعَلُوا] وَ[k:لَنْ] [c:تَفْعَلُوا].", fr: "Si vous ne le faites pas — et vous ne le ferez jamais. Même forme, deux états : jazm après لَمْ, naṣb après لَنْ." },
    ],
    francais:
      "Le français ne marque presque plus la fonction sur le mot : on la lit à la place dans la phrase, sauf pour les pronoms (il, le, lui). L'arabe écrit la fonction à la fin du mot, un peu comme le latin ou l'allemand. Autre différence : la même terminaison n'a pas le même rôle selon le type de mot. Un nûn final peut marquer le rafʿ (تَعْلَمُونَ) ou rien du tout ; sa chute peut marquer le naṣb ou le jazm. Il faut donc regarder à la fois le type du mot et le mot qui le précède.",
    pieges: [
      { faux: "سَلَامٌ عَلَى [x:إِبْرَاهِيمِ]", juste: "سَلَامٌ عَلَى [n:إِبْرَاهِيمَ]", pourquoi: "إِبْرَاهِيمَ est un diptote : au jarr, il prend la fatha, pas la kasra." },
      { faux: "لَنْ [x:تَنَالُونَ] الْبِرَّ", juste: "لَنْ [c:تَنَالُوا] الْبِرَّ", pourquoi: "Après لَنْ, les cinq verbes sont au naṣb : le nûn tombe." },
      { faux: "رَأَيْتُ [x:الْمُسْلِمُونَ]", juste: "رَأَيْتُ [c:الْمُسْلِمِينَ]", pourquoi: "الْمُسْلِمِينَ est le complément du verbe : il est au naṣb, donc le pluriel masculin sain prend le yâ', pas le wâw du rafʿ." },
      { faux: "[x:لَمْ] يَكْتُبُ", juste: "[k:لَمْ] [v:يَكْتُبْ]", pourquoi: "لَمْ met le verbe au jazm : le soukoun remplace la damma." },
    ],
    retenir: "Rafʿ : la damma, le wâw, l'alif, le nûn (4). Naṣb : la fatha, l'alif, la kasra, le yâ', la chute du nûn (5). Jarr (ou khafḍ) : la kasra, le yâ', la fatha (3). Jazm : le soukoun, la chute du nûn, la chute de la lettre faible (2 ou 3).",
  },

  "ar-prepositions-ma": {
    regle:
      "Les prépositions sont souvent suivies de مَا (« ce que, ce qui », ou « le fait que ») ou de مَنْ (« celui qui, ceux qui »). L'écriture les soude alors à ce petit mot. Deux prépositions finissent par un nûn : مِنْ et عَنْ. Ce nûn n'a pas de voyelle, et il rencontre un mīm : on les prononce comme un seul mīm tenu, et l'écriture suit la prononciation. Le nûn s'assimile donc au mīm, qui prend une chadda : مِنْ + مَا = مِمَّا, عَنْ + مَا = عَمَّا, مِنْ + مَنْ = مِمَّنْ, عَنْ + مَنْ = عَمَّنْ. Avec فِي, بِـ et لِـ, il n'y a rien à fondre : فِيمَا, بِمَا, لِمَا (« dans ce que », « par ce que, à cause de ce que », « à ce que, pour ce que »). Enfin, quand مَا est interrogatif, il perd son alif après la préposition : عَمَّ (« sur quoi ? »), مِمَّ (« de quoi ? »), بِمَ (« avec quoi ? »), فِيمَ (« en quoi ? »), لِمَ (« pourquoi ? »).",
    forme: [
      { nom: "Fusion avec chadda : مِنْ", modele: "مِنْ + مَا = مِمَّا · مِنْ + مَنْ = مِمَّنْ", exemple: "[k:مِمَّا] · [k:مِمَّنْ]" },
      { nom: "Fusion avec chadda : عَنْ", modele: "عَنْ + مَا = عَمَّا · عَنْ + مَنْ = عَمَّنْ", exemple: "[k:عَمَّا] · [k:عَمَّنْ]" },
      { nom: "Simple soudure", modele: "فِي / بِـ / لِـ + مَا = فِيمَا / بِمَا / لِمَا", exemple: "[k:فِيمَا] · [k:بِمَا] · [k:لِمَا]" },
      { nom: "مَا interrogatif : l'alif tombe", modele: "préposition + مَ : عَمَّ, مِمَّ, بِمَ, فِيمَ, لِمَ", exemple: "[k:عَمَّ] · [k:مِمَّ] · [k:بِمَ] · [k:فِيمَ] · [k:لِمَ]" },
    ],
    usages: [
      { quand: "« De ce que » : مِمَّا (Coran 2:3)", en: "وَ[k:مِمَّا] رَزَقْنَاهُمْ يُنْفِقُونَ.", fr: "Et de ce que Nous leur avons accordé, ils dépensent." },
      { quand: "« De celui qui » : مِمَّنْ (Coran 2:140)", en: "وَمَنْ أَظْلَمُ [k:مِمَّنْ] كَتَمَ شَهَادَةً.", fr: "Et qui est plus injuste que celui qui a caché un témoignage ?" },
      { quand: "« Au-dessus de ce que » : عَمَّا (Coran 23:91)", en: "سُبْحَانَ اللّٰهِ [k:عَمَّا] يَصِفُونَ.", fr: "Gloire à Dieu, au-dessus de ce qu'ils décrivent." },
      { quand: "« Dans ce que » : فِيمَا (Coran 2:213)", en: "لِيَحْكُمَ بَيْنَ النَّاسِ [k:فِيمَا] اخْتَلَفُوا فِيهِ.", fr: "Pour juger entre les gens dans ce sur quoi ils divergeaient." },
      { quand: "« À cause de ce que » : بِمَا (Coran 2:10)", en: "وَلَهُمْ عَذَابٌ أَلِيمٌ [k:بِمَا] كَانُوا يَكْذِبُونَ.", fr: "Et ils auront un châtiment douloureux pour avoir menti." },
      { quand: "« Ce qui est devant » : لِمَا (Coran 3:3)", en: "مُصَدِّقًا [k:لِمَا] بَيْنَ يَدَيْهِ.", fr: "Confirmant ce qui l'a précédé." },
      { quand: "Dans une question : عَمَّ (Coran 78:1)", en: "[k:عَمَّ] يَتَسَاءَلُونَ.", fr: "Sur quoi s'interrogent-ils ?" },
      { quand: "Dans une question : لِمَ (Coran 61:2)", en: "[k:لِمَ] تَقُولُونَ مَا لَا تَفْعَلُونَ.", fr: "Pourquoi dites-vous ce que vous ne faites pas ?" },
    ],
    francais:
      "Le français a lui aussi des mots soudés, mais seulement pour les articles : « de + le » donne « du », « à + les » donne « aux ». L'arabe fait la même chose, par souci de prononciation, avec مَا et مَنْ. Autre point commun : « de quoi ? » et « de ce que » se disent différemment en français (« de quoi » / « ce dont »), comme l'arabe distingue مِمَّ et مِمَّا. Le piège, pour toi : voir deux mots là où l'arabe n'en écrit qu'un. Dans quelques mots du muṣḥaf, la graphie reste séparée (مِن مَّا en 4:25 et 30:28) : c'est une particularité de l'écriture du Coran, pas la règle de l'orthographe courante.",
    pieges: [
      { faux: "سُبْحَانَ اللّٰهِ [x:عَنَّا] يَصِفُونَ", juste: "سُبْحَانَ اللّٰهِ [k:عَمَّا] يَصِفُونَ", pourquoi: "عَنَّا est عَنْ + نَا (« de nous »). Pour « de ce que », il faut عَنْ + مَا = عَمَّا." },
      { faux: "[x:لِمَا] تَقُولُونَ مَا لَا تَفْعَلُونَ؟", juste: "[k:لِمَ] تَقُولُونَ مَا لَا تَفْعَلُونَ؟", pourquoi: "Pour demander « pourquoi ? », مَا interrogatif perd son alif : لِمَ. لِمَا, avec alif, veut dire « à ce que, pour ce que »." },
      { faux: "[x:عَمَّا] يَتَسَاءَلُونَ؟", juste: "[k:عَمَّ] يَتَسَاءَلُونَ؟", pourquoi: "« Sur quoi s'interrogent-ils ? » est une question : l'alif du مَا interrogatif tombe, d'où عَمَّ." },
      { faux: "وَمَنْ أَظْلَمُ [x:مِمَّا] كَتَمَ شَهَادَةً؟", juste: "وَمَنْ أَظْلَمُ [k:مِمَّنْ] كَتَمَ شَهَادَةً؟", pourquoi: "Il s'agit d'une personne (« celui qui ») : مَنْ, donc مِمَّنْ. مِمَّا parlerait d'une chose." },
    ],
    retenir: "مِنْ et عَنْ + مَا ou مَنْ : le nûn se fond dans le mīm (مِمَّا, عَمَّا, مِمَّنْ). فِي, بِـ, لِـ + مَا : simple soudure. Dans une question, مَا perd son alif : عَمَّ, مِمَّ, لِمَ.",
  },

  "ar-dhu-ulu-ahl": {
    regle:
      "Six mots disent « celui qui possède » ou « les gens de » et ne s'emploient jamais sans leur complément : c'est une annexion (إِضَافَةٌ), et le nom qui suit est au génitif. ذُو (masculin) et ذَاتُ (féminin) veulent dire « possesseur de, doté de » : رَجُلٌ ذُو مَالٍ, امْرَأَةٌ ذَاتُ عِلْمٍ. ذُو se décline comme les cinq noms (ذُو au rafʿ, ذَا au naṣb, ذِي au jarr), alors que ذَاتُ prend les voyelles d'un nom ordinaire. Au duel : ذَوَا au rafʿ, ذَوَيْ au naṣb et au jarr. Pour le pluriel, l'arabe emploie des mots sans singulier propre : أُولُو (rafʿ) et أُولِي (naṣb, jarr) pour le masculin, أُولَاتُ (rafʿ) et أُولَاتِ (naṣb, jarr) pour le féminin ; leur singulier de sens est ذُو et ذَاتُ. Enfin أَهْلٌ (« gens de, famille de ») et آلٌ (« maison, famille de ») sont de vrais noms qui prennent tous les états, mais qui appellent toujours leur complément au génitif : أَهْلُ الْكِتَابِ, آلُ فِرْعَوْنَ. Dernier point : ذُو et أُولُو ne s'annexent jamais à un pronom suffixe : il leur faut un nom.",
    forme: [
      { nom: "ذُو : trois fins, comme les cinq noms", modele: "ذُو (rafʿ) · ذَا (naṣb) · ذِي (jarr) + nom au génitif", exemple: "[k:ذُو] [c:مَالٍ] · [k:ذَا] [c:مَالٍ] · [k:ذِي] [c:مَالٍ]" },
      { nom: "Le féminin ذَاتُ", modele: "ذَاتُ · ذَاتَ · ذَاتِ + nom au génitif", exemple: "[k:ذَاتُ] [c:عِلْمٍ] · [k:ذَاتِ] [c:الصُّدُورِ]" },
      { nom: "Le duel ذَوَا", modele: "ذَوَا (rafʿ) · ذَوَيْ (naṣb, jarr) + génitif, sans le nûn", exemple: "[k:ذَوَا] [c:عَدْلٍ] · [k:ذَوَيْ] [c:عَدْلٍ]" },
      { nom: "Le pluriel masculin", modele: "أُولُو (rafʿ) · أُولِي (naṣb, jarr) + génitif", exemple: "[k:أُولُو] [c:الْأَلْبَابِ] · [k:أُولِي] [c:الْأَلْبَابِ]" },
      { nom: "Le pluriel féminin", modele: "أُولَاتُ (rafʿ) · أُولَاتِ (naṣb, jarr) + génitif", exemple: "[k:أُولَاتُ] [c:الْأَحْمَالِ] · [k:أُولَاتِ] [c:حَمْلٍ]" },
      { nom: "Deux vrais noms", modele: "أَهْلٌ · آلٌ + nom au génitif", exemple: "[k:أَهْلُ] [c:الْكِتَابِ] · [k:آلُ] [c:فِرْعَوْنَ]" },
    ],
    usages: [
      { quand: "ذُو : « plein de » (Coran 55:27)", en: "وَيَبْقَى وَجْهُ رَبِّكَ [k:ذُو] [c:الْجَلَالِ] وَالْإِكْرَامِ.", fr: "Et la Face de ton Seigneur, pleine de majesté et de générosité, demeurera." },
      { quand: "ذُو avec un nom commun", en: "[k:ذُو] [c:الْفَضْلِ] الْعَظِيمِ.", fr: "Le possesseur de la grâce immense (Coran 2:105)." },
      { quand: "ذَا au naṣb (Coran 17:26)", en: "وَآتِ [k:ذَا] [c:الْقُرْبَى] حَقَّهُ.", fr: "Et donne au proche parent son droit." },
      { quand: "ذَاتُ au féminin (Coran 3:119)", en: "إِنَّ اللّٰهَ عَلِيمٌ بِ[k:ذَاتِ] [c:الصُّدُورِ].", fr: "Dieu sait ce que recèlent les poitrines." },
      { quand: "Le duel (Coran 5:106)", en: "اثْنَانِ [k:ذَوَا] [c:عَدْلٍ] مِنْكُمْ.", fr: "Deux hommes intègres parmi vous." },
      { quand: "Le pluriel masculin au rafʿ (Coran 13:19)", en: "إِنَّمَا يَتَذَكَّرُ [k:أُولُو] [c:الْأَلْبَابِ].", fr: "Seuls réfléchissent les gens doués d'intelligence." },
      { quand: "Le pluriel masculin au jarr (Coran 3:190)", en: "لَآيَاتٍ لِ[k:أُولِي] [c:الْأَلْبَابِ].", fr: "Des signes pour les gens doués d'intelligence." },
      { quand: "Le pluriel féminin (Coran 65:4)", en: "وَ[k:أُولَاتُ] [c:الْأَحْمَالِ] أَجَلُهُنَّ أَنْ يَضَعْنَ حَمْلَهُنَّ.", fr: "Et celles qui sont enceintes ont pour terme de mettre au monde leur charge." },
      { quand: "أَهْلٌ et آلٌ (Coran 3:64 et 2:49)", en: "يَا [k:أَهْلَ] [c:الْكِتَابِ] · مِنْ [k:آلِ] [c:فِرْعَوْنَ].", fr: "Ô gens du Livre · de la famille de Pharaon." },
    ],
    francais:
      "Le français rend ces mots par « possesseur de », « doté de », « plein de », « les gens de », « la famille de », ou par un adjectif (« riche », « savant »). L'arabe garde la construction : un mot de possession, suivi de ce qu'on possède. Autre différence : ذُو n'est pas un adjectif ordinaire mais un nom toujours annexé ; il prend pourtant le cas du mot qu'il complète et change de fin avec lui (ذُو, ذَا, ذِي), alors qu'en français « plein de » reste invariable.",
    pieges: [
      { faux: "وَآتِ [x:ذُو] الْقُرْبَى حَقَّهُ", juste: "وَآتِ [k:ذَا] الْقُرْبَى حَقَّهُ", pourquoi: "ذُو est complément d'un verbe : il est au naṣb, donc ذَا, avec l'alif." },
      { faux: "لَآيَاتٍ لِ[x:أُولُو] الْأَلْبَابِ", juste: "لَآيَاتٍ لِ[k:أُولِي] الْأَلْبَابِ", pourquoi: "Après la préposition لِـ, le mot est au jarr : أُولُو devient أُولِي." },
      { faux: "رَجُلٌ ذُو [x:مَالٌ]", juste: "رَجُلٌ ذُو [c:مَالٍ]", pourquoi: "Le complément d'une annexion est toujours au génitif : مَالٍ." },
      { faux: "امْرَأَةٌ [x:ذُو] عِلْمٍ", juste: "امْرَأَةٌ [k:ذَاتُ] عِلْمٍ", pourquoi: "Pour une femme, on emploie le féminin ذَاتُ, pas ذُو." },
    ],
    retenir: "ذُو / ذَا / ذِي (masculin), ذَاتُ (féminin), ذَوَا (duel), أُولُو / أُولِي (pluriel masculin), أُولَاتُ (pluriel féminin) ; avec أَهْلٌ et آلٌ, toujours un complément au génitif.",
  },

  "ar-lam-insistance": {
    regle:
      "Le lām d'insistance (لَامُ التَّوْكِيدِ) est un لَـ à fatha, collé à un mot, qui renforce l'énoncé : « certes, vraiment, assurément ». Il a quatre emplois. D'abord, devant le sujet d'une phrase nominale (لَامُ الِابْتِدَاءِ) : لَأَنْتُمْ أَشَدُّ رَهْبَةً. Ensuite, sur l'attribut de إِنَّ : إِنَّ رَبِّي لَسَمِيعُ الدُّعَاءِ. Comme deux mots d'insistance ne se touchent pas, le lām ne se met pas sur إِنَّ mais « glisse » sur l'attribut ; si l'attribut est un complément placé en tête, il passe sur le nom qui suit : إِنَّ فِي ذٰلِكَ لَآيَةً. Puis, dans لَقَدْ, devant un verbe à l'accompli : « assurément déjà ». Enfin, dans la réponse à un serment, devant un verbe à l'inaccompli qui se termine par le nûn d'insistance : وَتَاللّٰهِ لَأَكِيدَنَّ أَصْنَامَكُمْ. Les deux premiers emplois relèvent du lām de début de phrase (لَامُ الِابْتِدَاءِ), les deux derniers du lām du serment (لَامُ الْقَسَمِ) ; leur effet, l'insistance, est le même. Cette fiche complète « Le marteau et la plume » (le nûn d'insistance) et « La main levée » (le serment).",
    forme: [
      { nom: "Devant le sujet", modele: "لَـ + sujet + attribut", exemple: "[k:لَ][s:أَنْتُمْ] [j:أَشَدُّ] رَهْبَةً" },
      { nom: "Sur l'attribut de إِنَّ", modele: "إِنَّ + sujet + لَـ + attribut", exemple: "[a:إِنَّ] رَبِّي [k:لَ][j:سَمِيعُ] الدُّعَاءِ" },
      { nom: "Sur le sujet retardé de إِنَّ", modele: "إِنَّ + complément en tête + لَـ + nom", exemple: "[a:إِنَّ] فِي ذٰلِكَ [k:لَ][s:آيَةً]" },
      { nom: "لَقَدْ + accompli", modele: "لَـ + قَدْ + accompli", exemple: "[k:لَ][a:قَدْ] [v:خَلَقْنَا]" },
      { nom: "Lām et nûn qui enserrent le verbe", modele: "لَـ + inaccompli + نَّ", exemple: "[k:لَ][v:أَكِيدَ][t:نَّ] · [k:لَ][v:أَقْعُدَ][t:نَّ]" },
    ],
    usages: [
      { quand: "Devant le sujet (Coran 59:13)", en: "[k:لَ][s:أَنْتُمْ] [j:أَشَدُّ] رَهْبَةً فِي صُدُورِهِمْ.", fr: "Ils vous craignent, dans leurs cœurs, plus qu'ils ne craignent Dieu." },
      { quand: "Devant le sujet, avec un nom propre (Coran 12:8)", en: "[k:لَ][s:يُوسُفُ] وَأَخُوهُ [j:أَحَبُّ] إِلَى أَبِينَا مِنَّا.", fr: "Yūsuf et son frère sont bien plus aimés de notre père que nous." },
      { quand: "Sur l'attribut de إِنَّ (Coran 14:39)", en: "[a:إِنَّ] رَبِّي [k:لَ][j:سَمِيعُ] الدُّعَاءِ.", fr: "Mon Seigneur entend vraiment les invocations." },
      { quand: "Sur l'attribut de إِنَّ (Coran 16:18)", en: "[a:إِنَّ] اللّٰهَ [k:لَ][j:غَفُورٌ] رَحِيمٌ.", fr: "Dieu est certes Pardonneur, Miséricordieux." },
      { quand: "Sur le sujet retardé (Coran 16:11)", en: "[a:إِنَّ] فِي ذٰلِكَ [k:لَ][s:آيَةً] لِقَوْمٍ يَتَفَكَّرُونَ.", fr: "Il y a en cela un signe pour des gens qui réfléchissent." },
      { quand: "Dans لَقَدْ (Coran 95:4)", en: "[k:لَ][a:قَدْ] [v:خَلَقْنَا] الْإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ.", fr: "Nous avons assurément créé l'homme dans la plus belle forme." },
      { quand: "Avec le nûn d'insistance, dans un serment (Coran 21:57)", en: "وَتَاللّٰهِ [k:لَ][v:أَكِيدَ][t:نَّ] أَصْنَامَكُمْ.", fr: "Par Dieu, je ruserai assurément contre vos idoles." },
      { quand: "Avec le nûn d'insistance (Coran 7:18)", en: "[k:لَ][v:أَمْلَأَ][t:نَّ] جَهَنَّمَ مِنْكُمْ أَجْمَعِينَ.", fr: "Je remplirai assurément la Géhenne de vous tous." },
    ],
    francais:
      "Le français insiste avec des adverbes : « certes », « vraiment », « bel et bien », « assurément », ou avec la mise en relief (« c'est bien vous qui… »). L'arabe n'a pas besoin d'un mot de plus : il colle une seule lettre. Le lām d'insistance ne se traduit donc pas toujours par un mot ; c'est souvent le ton de la phrase qui change. Attention à l'écrit : il ressemble à d'autres لـ, qu'il ne faut pas confondre avec lui.",
    pieges: [
      { faux: "[x:لَإِنَّ] رَبِّي سَمِيعُ الدُّعَاءِ", juste: "إِنَّ رَبِّي [k:لَ]سَمِيعُ الدُّعَاءِ", pourquoi: "Le lām ne se met pas sur إِنَّ : il passe sur l'attribut, سَمِيعُ." },
      { faux: "إِنَّ [x:لَفِي] ذٰلِكَ آيَةً", juste: "إِنَّ فِي ذٰلِكَ [k:لَ]آيَةً", pourquoi: "فِي ذٰلِكَ est un attribut placé en tête : le lām se pose sur le nom qui le suit, آيَةً." },
      { faux: "وَتَاللّٰهِ [x:لَأَكِيدَ] أَصْنَامَكُمْ", juste: "وَتَاللّٰهِ [k:لَ]أَكِيدَ[t:نَّ] أَصْنَامَكُمْ", pourquoi: "Dans la réponse à un serment, un verbe à l'inaccompli à sens futur prend le lām et le nûn d'insistance ensemble." },
      { faux: "[x:لِقَدْ] خَلَقْنَا الْإِنْسَانَ", juste: "[k:لَقَدْ] خَلَقْنَا الْإِنْسَانَ", pourquoi: "Le lām d'insistance a toujours la fatha ; avec la kasra, ce serait un autre لِـ." },
    ],
    retenir: "Un لَـ à fatha qui ne veut dire ni « à » ni « pour que » = « certes » : devant le sujet, sur l'attribut de إِنَّ, dans لَقَدْ, ou au début d'un verbe qui finit par نَّ.",
  },

  "ar-kalla-ayyana-anna": {
    regle:
      "Trois mots invariables, familiers du Coran. كَلَّا est une particule de réfutation (حَرْفُ رَدْعٍ) : elle rejette avec force ce qui vient d'être dit ou pensé, « non, jamais, pas du tout ». Elle n'a aucun effet sur la phrase qui la suit, qui commence souvent par إِنَّ ou par سَوْفَ. أَيَّانَ est un adverbe interrogatif de temps : « quand ? ». Il porte sur l'avenir et convient aux échéances lointaines et solennelles ; dans le Coran, on ne le trouve que pour l'Heure, la Résurrection et le Jugement. Il peut être suivi d'un nom au rafʿ (أَيَّانَ مُرْسَاهَا) ou d'un verbe (أَيَّانَ يُبْعَثُونَ). Pour une date ordinaire, on dit مَتَى. أَنَّى est un mot interrogatif qui veut dire selon le contexte « comment ? » (comme كَيْفَ : أَنَّى يَكُونُ لِي وَلَدٌ) ou « d'où ? » (comme مِنْ أَيْنَ : أَنَّى لَكِ هٰذَا). Il s'écrit avec un alif maqsûra, ce qui le distingue de أَنَّ (« que »).",
    forme: [
      { nom: "كَلَّا : la réfutation", modele: "كَلَّا + phrase (souvent إِنَّ… ou سَوْفَ…)", exemple: "[k:كَلَّا] [a:سَوْفَ] تَعْلَمُونَ" },
      { nom: "أَيَّانَ + nom au rafʿ", modele: "أَيَّانَ + sujet", exemple: "[a:أَيَّانَ] [s:يَوْمُ] الدِّينِ" },
      { nom: "أَيَّانَ + verbe", modele: "أَيَّانَ + inaccompli", exemple: "[a:أَيَّانَ] [v:يُبْعَثُونَ]" },
      { nom: "أَنَّى : comment ?", modele: "أَنَّى + inaccompli", exemple: "[a:أَنَّى] [v:يَكُونُ] لِي وَلَدٌ" },
      { nom: "أَنَّى : d'où ?", modele: "أَنَّى + لِـ + pronom + ceci", exemple: "[a:أَنَّى] لَكِ هٰذَا" },
    ],
    usages: [
      { quand: "Rejeter une crainte (Coran 26:62)", en: "قَالَ [k:كَلَّا] إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ.", fr: "Il dit : Non ! Mon Seigneur est avec moi, Il me guidera." },
      { quand: "Avertir avec force (Coran 102:3-4)", en: "[k:كَلَّا] سَوْفَ تَعْلَمُونَ ثُمَّ [k:كَلَّا] سَوْفَ تَعْلَمُونَ.", fr: "Non ! Vous saurez bientôt. Puis non ! Vous saurez bientôt." },
      { quand: "Demander la date de l'Heure (Coran 79:42)", en: "يَسْأَلُونَكَ عَنِ السَّاعَةِ [a:أَيَّانَ] [s:مُرْسَاهَا].", fr: "Ils t'interrogent sur l'Heure : à quand son avènement ?" },
      { quand: "Demander la date du Jugement (Coran 51:12)", en: "يَسْأَلُونَ [a:أَيَّانَ] [s:يَوْمُ] الدِّينِ.", fr: "Ils demandent : quand sera le jour du jugement ?" },
      { quand: "أَيَّانَ devant un verbe (Coran 16:21)", en: "وَمَا يَشْعُرُونَ [a:أَيَّانَ] [v:يُبْعَثُونَ].", fr: "Et ils ne savent pas quand ils seront ressuscités." },
      { quand: "« Comment ? » (Coran 3:47)", en: "قَالَتْ رَبِّ [a:أَنَّى] [v:يَكُونُ] لِي وَلَدٌ.", fr: "Elle dit : Mon Seigneur, comment aurais-je un enfant ?" },
      { quand: "« D'où ? » (Coran 3:37)", en: "يَا مَرْيَمُ [a:أَنَّى] لَكِ هٰذَا.", fr: "Ô Marie, d'où te vient ceci ?" },
      { quand: "« Comment ? » devant un verbe (Coran 2:259)", en: "قَالَ [a:أَنَّى] [v:يُحْيِي] هٰذِهِ اللّٰهُ بَعْدَ مَوْتِهَا.", fr: "Il dit : comment Dieu redonnera-t-Il vie à celle-ci après sa mort ?" },
    ],
    francais:
      "Le français a des équivalents pour chacun : « non, jamais de la vie ! » (كَلَّا), « à quand… ? » (أَيَّانَ), « comment… ? » et « d'où… ? » (أَنَّى). La différence est que l'arabe en fait des mots figés : ni conjugaison, ni accord, ni voyelle finale qui change. Et un même mot, أَنَّى, couvre deux de nos questions : c'est le sens qui choisit. Garde aussi à l'esprit que كَلَّا a une couleur forte : ce n'est pas un « non » poli, c'est un rejet net.",
    pieges: [
      { faux: "[x:كُلًّا] إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ", juste: "[k:كَلَّا] إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ", pourquoi: "كُلًّا (« tout, chacun ») et كَلَّا (« non ! ») s'écrivent pareil sans voyelles, mais n'ont rien en commun. Ici on réfute." },
      { faux: "يَسْأَلُونَ [x:أَيْنَ] يَوْمُ الدِّينِ", juste: "يَسْأَلُونَ [a:أَيَّانَ] يَوْمُ الدِّينِ", pourquoi: "أَيْنَ demande un lieu. Pour la date de l'Heure ou du Jugement, on emploie أَيَّانَ." },
      { faux: "قَالَتْ رَبِّ [x:أَنَّ] يَكُونُ لِي وَلَدٌ", juste: "قَالَتْ رَبِّ [a:أَنَّى] يَكُونُ لِي وَلَدٌ", pourquoi: "أَنَّ (« que ») n'est pas un mot interrogatif ; pour « comment ? », il faut أَنَّى, avec l'alif maqsûra." },
      { faux: "يَا مَرْيَمُ [x:أَيَّانَ] لَكِ هٰذَا", juste: "يَا مَرْيَمُ [a:أَنَّى] لَكِ هٰذَا", pourquoi: "أَيَّانَ ne parle que du temps. Pour « d'où te vient ceci ? », on dit أَنَّى." },
    ],
    retenir: "كَلَّا : « non, jamais ! » ; أَيَّانَ : « quand ? » d'une grande échéance (l'Heure) ; أَنَّى : « comment ? » ou « d'où ? », avec un alif maqsûra.",
  },

  "ar-intensite-noms-divins": {
    regle:
      "À partir de la racine d'un verbe, l'arabe fabrique des noms qui disent plus que le participe actif. Le participe actif (غَافِرٌ) dit « celui qui pardonne » ; les moules d'intensité (صِيَغُ الْمُبَالَغَةِ) disent « celui qui pardonne abondamment, sans cesse ». Trois moules reviennent sans cesse dans les noms de Dieu : فَعُولٌ (un wāw long avant la dernière lettre : غَفُورٌ, شَكُورٌ), فَعِيلٌ (un yâ' long : رَحِيمٌ, عَلِيمٌ, سَمِيعٌ) et فَعَّالٌ (une chadda sur la lettre du milieu : تَوَّابٌ, غَفَّارٌ, رَزَّاقٌ). En gros, et c'est une tendance plutôt qu'une règle stricte : فَعَّالٌ insiste sur la répétition, فَعُولٌ sur l'ampleur et la constance du trait, فَعِيلٌ sur une qualité installée (les grammairiens rangent d'ailleurs فَعِيلٌ tantôt parmi les intensifs, tantôt parmi les adjectifs de qualité durable). Pour Dieu, ces noms disent une perfection sans limite. Pour les hommes, les mêmes moules existent : ظَلُومٌ, كَفَّارٌ. Prudence avec فَعِيلٌ, qui a aussi un sens passif (قَتِيلٌ, « tué ») : c'est la racine et le sens qui décident. Pour l'adjectif de la qualité installée, voir aussi « Le portrait qui ne bouge pas ».",
    forme: [
      { nom: "Moule فَعُولٌ", modele: "ف ع و ل : wāw long avant la dernière lettre", exemple: "[r:غَ][r:فُ][p:و][r:رٌ] · [r:شَ][r:كُ][p:و][r:رٌ]" },
      { nom: "Moule فَعِيلٌ", modele: "ف ع ي ل : yâ' long avant la dernière lettre", exemple: "[r:رَ][r:حِ][p:ي][r:مٌ] · [r:عَ][r:لِ][p:ي][r:مٌ]" },
      { nom: "Moule فَعَّالٌ", modele: "ف ع ّ ا ل : chadda sur la lettre du milieu, alif long", exemple: "[r:تَ][r:وَّ][p:ا][r:بٌ] · [r:غَ][r:فَّ][p:ا][r:رٌ]" },
    ],
    usages: [
      { quand: "Deux noms sur فَعُولٌ (Coran 35:34)", en: "إِنَّ رَبَّنَا لَ[n:غَفُورٌ] [n:شَكُورٌ].", fr: "Notre Seigneur est vraiment Très-Pardonneur, Très-Reconnaissant." },
      { quand: "Deux noms sur فَعِيلٌ (Coran 2:137)", en: "وَهُوَ [n:السَّمِيعُ] [n:الْعَلِيمُ].", fr: "Et Il est Celui qui entend tout, Celui qui sait tout." },
      { quand: "Un nom sur فَعِيلٌ, un sur فَعُولٌ (Coran 34:2)", en: "وَهُوَ [n:الرَّحِيمُ] [n:الْغَفُورُ].", fr: "Et Il est le Miséricordieux, le Pardonneur." },
      { quand: "Un nom sur فَعَّالٌ (Coran 4:16)", en: "إِنَّ اللّٰهَ كَانَ [n:تَوَّابًا] رَحِيمًا.", fr: "Dieu est Celui qui accueille sans cesse le repentir, Miséricordieux." },
      { quand: "Un autre nom sur فَعَّالٌ (Coran 71:10)", en: "إِنَّهُ كَانَ [n:غَفَّارًا].", fr: "Il est Grand-Pardonneur." },
      { quand: "Le grand Pourvoyeur (Coran 51:58)", en: "إِنَّ اللّٰهَ هُوَ [n:الرَّزَّاقُ] ذُو الْقُوَّةِ الْمَتِينُ.", fr: "Dieu est le grand Pourvoyeur, le Détenteur de la force, l'Inébranlable." },
      { quand: "Le même moule pour les hommes (Coran 14:34)", en: "إِنَّ الْإِنْسَانَ لَ[n:ظَلُومٌ] [n:كَفَّارٌ].", fr: "L'homme est vraiment très injuste et très ingrat." },
      { quand: "Une négation avec un intensif (Coran 41:46)", en: "وَمَا رَبُّكَ بِ[n:ظَلَّامٍ] لِلْعَبِيدِ.", fr: "Ton Seigneur n'est nullement injuste envers les serviteurs." },
    ],
    francais:
      "Le français monte le volume avec des adverbes (« très », « infiniment », « sans cesse ») ou des préfixes (« archi- », « tout- » : « le Tout-Puissant », « le Très-Miséricordieux »). L'arabe change la forme du mot lui-même, à partir de la racine. D'où la difficulté de traduire : « Pardonneur », « Très-Pardonneur » et « Grand-Pardonneur » rendent à peine غَافِرٌ, غَفُورٌ et غَفَّارٌ. L'avantage, pour toi : retrouver la racine suffit à comprendre le nom.",
    pieges: [
      { faux: "إِنَّ اللّٰهَ كَانَ [x:تَائِبًا] رَحِيمًا", juste: "إِنَّ اللّٰهَ كَانَ [n:تَوَّابًا] رَحِيمًا", pourquoi: "تَائِبٌ (participe actif) dit « celui qui se repent », l'homme qui revient vers Dieu. Le nom de Dieu qui accueille le repentir sans cesse est تَوَّابٌ (فَعَّالٌ)." },
      { faux: "إِنَّ رَبَّنَا لَ[x:غَفُورًا] شَكُورٌ", juste: "إِنَّ رَبَّنَا لَ[n:غَفُورٌ] شَكُورٌ", pourquoi: "L'attribut de إِنَّ, même précédé du lām, reste au rafʿ : غَفُورٌ avec le tanwîn de la damma." },
      { faux: "إِنَّ رَبِّي [x:غَفُّورٌ]", juste: "إِنَّ رَبِّي [n:غَفُورٌ]", pourquoi: "غَفُورٌ (فَعُولٌ) a un wāw long et pas de chadda. La chadda est la marque du moule فَعَّالٌ : غَفَّارٌ." },
    ],
    retenir: "Un wāw long (فَعُولٌ : غَفُورٌ, شَكُورٌ), un yâ' long (فَعِيلٌ : رَحِيمٌ, عَلِيمٌ) ou une chadda (فَعَّالٌ : تَوَّابٌ, غَفَّارٌ) : le nom dit l'action en plus fort, à partir de la racine du verbe.",
  },
};
