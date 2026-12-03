import type { Cours } from "../types";

/* Le Polyglotte, arabe : l'explication des leçons de grammaire ajoutées (palier « a »). */
export const COURS: Record<string, Cours> = {
  "ar-question": {
    regle:
      "Une question arabe garde l'ordre d'une phrase ordinaire : on lui ajoute en tête un mot interrogatif. Pour une réponse « oui ou non », on emploie هَلْ (neutre, le plus courant) ou la hamza أَ, plus littéraire et collée au mot suivant (أَهُوَ مُعَلِّمٌ؟). Pour une information, on emploie : مَنْ (qui), مَا (quoi, que), مَاذَا (quoi, surtout devant un verbe), أَيْنَ (où), مَتَى (quand), كَيْفَ (comment), كَمْ (combien), لِمَاذَا (pourquoi) et أَيُّ (quel, quelle). Après كَمْ, le nom compté est au singulier, à l'accusatif, avec tanwîn. أَيُّ est le premier terme d'une annexion : il prend le cas que sa fonction demande et le nom qui le suit est au génitif indéfini. Les réponses sont نَعَمْ (oui), لَا (non) et بَلَى (si), employé pour contredire une question négative.",
    forme: [
      { nom: "Oui ou non", modele: "هَلْ + phrase", exemple: "[a:هَلْ] [s:أَنْتَ] [c:طَالِبٌ]؟" },
      { nom: "Une information", modele: "mot interrogatif + phrase", exemple: "[a:أَيْنَ] [d:الْ][s:بَيْتُ]؟" },
      { nom: "« Quel »", modele: "أَيُّ + nom indéfini au génitif", exemple: "[k:فِي] [a:أَيِّ] [n:مَدْرَسَةٍ] [s:أَنْتَ]؟" },
    ],
    usages: [
      { quand: "Une question oui / non", en: "[a:هَلْ] [s:أَنْتَ] [c:مِنْ مِصْرَ]؟ [k:نَعَمْ]، [s:أَنَا] [c:مِنْ مِصْرَ].", fr: "Es-tu d'Égypte ? Oui, je suis d'Égypte." },
      { quand: "La hamza interrogative", en: "[a:أَ][s:هُوَ] [c:مُعَلِّمٌ]؟", fr: "Est-il professeur ?" },
      { quand: "Qui et quoi", en: "[a:مَنْ] [s:أَنْتَ]؟ · [a:مَا] [s:اسْمُكَ]؟", fr: "Qui es-tu ? Comment t'appelles-tu ? (littéralement : quel est ton nom ?)" },
      { quand: "Qu'y a-t-il ?", en: "[a:مَاذَا] [c:فِي الْحَقِيبَةِ]؟", fr: "Qu'y a-t-il dans le sac ? (la structure « il y a » est vue dans une leçon voisine)" },
      { quand: "Combien", en: "[a:كَمْ] [n:كِتَابًا] [c:فِي الْحَقِيبَةِ]؟", fr: "Combien de livres y a-t-il dans le sac ?" },
      { quand: "Quel, quelle", en: "[a:أَيُّ] [n:بَيْتٍ] [s:بَيْتُكَ]؟", fr: "Quelle maison est la tienne ?" },
      { quand: "Pourquoi et parce que", en: "[a:لِمَاذَا] [d:الْ][s:بَابُ] [c:مَفْتُوحٌ]؟ [k:لِأَنَّ] [d:الْ][s:جَوَّ] [c:حَارٌّ].", fr: "Pourquoi la porte est-elle ouverte ? Parce qu'il fait chaud." },
      { quand: "Contredire une question négative", en: "[a:أَلَسْتَ] [c:طَالِبًا]؟ [k:بَلَى]، [s:أَنَا] [c:طَالِبٌ].", fr: "N'es-tu pas étudiant ? Si, je le suis." },
    ],
    francais:
      "Le français a « est-ce que » et l'inversion du sujet (« Es-tu étudiant ? »). L'arabe n'inverse rien : il met le mot interrogatif devant la phrase, et c'est tout. Le point d'interrogation s'écrit aussi à l'envers : ؟. Le français distingue « oui » et « si » ; l'arabe aussi : بَلَى répond « si » à une question négative, alors que نَعَمْ confirmerait la négation.",
    pieges: [
      { faux: "[x:هَلْ] أَيْنَ الْبَيْتُ؟", juste: "[a:أَيْنَ] [d:الْ][s:بَيْتُ]؟", pourquoi: "Un seul mot interrogatif par question : أَيْنَ suffit, on n'y ajoute pas هَلْ." },
      { faux: "[x:نَعَمْ]، أَنَا طَالِبٌ (réponse à « N'es-tu pas étudiant ? »)", juste: "[k:بَلَى]، [s:أَنَا] [c:طَالِبٌ].", pourquoi: "Pour contredire une question négative, on dit بَلَى." },
      { faux: "[x:كَمْ] كُتُبٌ فِي الْحَقِيبَةِ؟", juste: "[a:كَمْ] [n:كِتَابًا] [c:فِي الْحَقِيبَةِ]؟", pourquoi: "Après كَمْ, le nom compté est au singulier, accusatif, avec tanwîn." },
    ],
    retenir: "Le mot interrogatif se pose devant la phrase telle quelle : هَلْ pour oui ou non, un mot précis pour une information ; نَعَمْ, لَا, et بَلَى pour contredire un négatif.",
  },

  "ar-avoir": {
    regle:
      "L'arabe n'a pas de verbe « avoir ». On le rend par une préposition qui dit « chez qui » est la chose : عِنْدَ (chez, la possession en général), لِـ (à, la propriété durable et la famille), مَعَ (avec, ce qu'on a sur soi) et لَدَى (auprès de, plus soutenu). La préposition est suivie du possesseur, pronom attaché ou nom au génitif, puis de la chose possédée, indéfinie et au nominatif. عِنْدَ garde toujours sa fatha. لِـ devient لَـ devant un pronom attaché, sauf devant ي (لِي). Devant ي, عِنْدَ devient عِنْدِي, مَعَ devient مَعِي et لَدَى devient لَدَيَّ. On nie avec لَيْسَ placé en tête, et on met le passé avec كَانَ.",
    forme: [
      { nom: "Avec عِنْدَ", modele: "عِنْدَ + pronom ou nom au génitif + chose indéfinie", exemple: "[k:عِنْدَ] [d:الْ][s:مُعَلِّمِ] [n:قَلَمٌ]" },
      { nom: "Avec لِـ", modele: "لِي, لَكَ, لَكِ, لَهُ, لَهَا, لَنَا, لَهُمْ", exemple: "[k:لَ][o:هَا] [n:أَخٌ]" },
      { nom: "Avec مَعَ", modele: "مَعِي, مَعَكَ, مَعَهُ…", exemple: "[k:مَعَ][o:هُ] [n:كِتَابٌ]" },
      { nom: "Avec لَدَى", modele: "لَدَيَّ, لَدَيْكَ, لَدَيْهِ…", exemple: "[k:لَدَيْ][o:كَ] [n:سُؤَالٌ]؟" },
      { nom: "La négation", modele: "لَيْسَ + la même phrase", exemple: "[a:لَيْسَ] [k:عِنْدِ][o:ي] [n:سَيَّارَةٌ]" },
    ],
    usages: [
      { quand: "Posséder en général", en: "[k:عِنْدِ][o:ي] [n:سَيَّارَةٌ] [j:جَدِيدَةٌ].", fr: "J'ai une voiture neuve." },
      { quand: "La famille", en: "[k:لِ][o:ي] [n:أَخٌ] وَ[n:أُخْتٌ].", fr: "J'ai un frère et une sœur." },
      { quand: "Ce qu'on a sur soi", en: "[k:مَعِ][o:ي] [n:قَلَمٌ].", fr: "J'ai un stylo sur moi." },
      { quand: "Une question et sa réponse", en: "[a:هَلْ] [k:عِنْدَ][o:كَ] [n:قَلَمٌ]؟ [k:نَعَمْ]، [k:عِنْدِ][o:ي] [n:قَلَمٌ].", fr: "As-tu un stylo ? Oui, j'ai un stylo." },
      { quand: "Ne pas avoir", en: "[a:لَيْسَ] [k:لَ][o:هُ] [n:أَخٌ].", fr: "Il n'a pas de frère." },
      { quand: "Avoir au passé", en: "[a:كَانَ] [k:عِنْدِ][o:ي] [n:كِتَابٌ].", fr: "J'avais un livre." },
      { quand: "Le possédé est défini : on inverse", en: "[d:الْ][s:كِتَابُ] [k:عِنْدِ][o:ي].", fr: "Le livre est chez moi." },
    ],
    francais:
      "Le français a un verbe « avoir » qui se conjugue ; l'arabe n'en a pas : il dit « chez moi, un livre ». Le possesseur passe donc avant la chose, et c'est la chose qui est le sujet de la phrase (d'où le nominatif). Au négatif, le français met « ne… pas de » ; l'arabe ajoute simplement لَيْسَ devant.",
    pieges: [
      { faux: "[x:عِنْدُ] الْمُعَلِّمِ قَلَمٌ", juste: "[k:عِنْدَ] [d:الْ][s:مُعَلِّمِ] [n:قَلَمٌ]", pourquoi: "عِنْدَ garde toujours sa fatha : c'est lui qui met le nom suivant au génitif." },
      { faux: "[x:لِهُ] أَخٌ", juste: "[k:لَ][o:هُ] [n:أَخٌ]", pourquoi: "Devant un pronom attaché (sauf ي), لِـ devient لَـ." },
      { faux: "[x:لَا] عِنْدِي كِتَابٌ", juste: "[a:لَيْسَ] [k:عِنْدِ][o:ي] [n:كِتَابٌ]", pourquoi: "Pour nier « avoir », on emploie لَيْسَ ; لَا ne convient pas ici." },
    ],
    retenir: "« Avoir » = une préposition + celui qui a, puis la chose indéfinie au nominatif ; on nie avec لَيْسَ en tête.",
  },

  "ar-il-y-a": {
    regle:
      "L'arabe n'a pas de verbe pour « il y a ». On construit la phrase en deux temps : d'abord le lieu (préposition + nom au génitif), puis ce qu'il y a, indéfini et au nominatif : فِي الْبَيْتِ رَجُلٌ. Cette chose indéfinie est le sujet (الْمُبْتَدَأُ), le lieu fait fonction de khabar placé devant ; on le met en tête parce qu'un sujet indéfini n'ouvre pas la phrase. Autre manière de dire « il y a » : هُنَاكَ (littéralement « là-bas »), toujours à la fatha, suivi de la chose indéfinie : هُنَاكَ رَجُلٌ. Le mot soutenu ثَمَّةَ s'emploie aussi dans les textes. Quand la chose est définie, l'ordre redevient normal (الرَّجُلُ فِي الْبَيْتِ) et هُنَاكَ ne veut plus dire que « là-bas ». On nie avec لَيْسَ, on questionne avec هَلْ.",
    forme: [
      { nom: "Lieu d'abord", modele: "préposition + lieu (génitif) + chose indéfinie (nominatif)", exemple: "[k:فِي] [d:الْ][c:بَيْتِ] [s:رَجُلٌ]" },
      { nom: "Avec هُنَاكَ", modele: "هُنَاكَ + chose indéfinie", exemple: "[a:هُنَاكَ] [s:مَسْجِدٌ] [j:كَبِيرٌ]" },
      { nom: "La négation", modele: "لَيْسَ + la même phrase", exemple: "[a:لَيْسَ] [k:فِي] [d:الْ][c:بَيْتِ] [s:أَحَدٌ]" },
    ],
    usages: [
      { quand: "Dans un lieu", en: "[k:فِي] [d:الْ][c:فَصْلِ] [s:طُلَّابٌ].", fr: "Il y a des élèves dans la classe." },
      { quand: "Sur un support", en: "[k:عَلَى] [d:ال][c:طَّاوِلَةِ] [s:كِتَابٌ] وَ[s:قَلَمٌ].", fr: "Il y a un livre et un stylo sur la table." },
      { quand: "Avec هُنَاكَ", en: "[a:هُنَاكَ] [s:غُرْفَةٌ] [k:فِي] [d:الْ][c:بَيْتِ].", fr: "Il y a une chambre dans la maison." },
      { quand: "Une question", en: "[a:هَلْ] [k:فِي] [d:الْ][c:حَقِيبَةِ] [s:كِتَابٌ]؟ نَعَمْ، فِي الْحَقِيبَةِ كِتَابٌ.", fr: "Y a-t-il un livre dans le sac ? Oui, il y a un livre dans le sac." },
      { quand: "Il n'y a pas", en: "[a:لَيْسَ] [k:فِي] [d:الْ][c:بَيْتِ] [s:أَحَدٌ].", fr: "Il n'y a personne dans la maison." },
      { quand: "Chose précise : ordre normal", en: "[d:ال][s:رَّجُلُ] [k:فِي] [d:الْ][c:بَيْتِ].", fr: "L'homme (précis) est dans la maison." },
    ],
    francais:
      "« Il y a » est une tournure toute faite du français, qu'on ne traduit pas mot à mot. L'arabe dit simplement « dans la maison [est] un homme ». Le français place le lieu à la fin (« Il y a un homme dans la maison ») ; l'arabe le met en premier quand la chose est indéfinie. Et la même phrase avec « l'homme » (précis) devient « l'homme est dans la maison » : l'arabe suit exactement la même logique.",
    pieges: [
      { faux: "[x:رَجُلٌ فِي الْبَيْتِ] (pour « il y a un homme dans la maison »)", juste: "[k:فِي] [d:الْ][c:بَيْتِ] [s:رَجُلٌ]", pourquoi: "Un sujet indéfini n'ouvre pas la phrase : on commence par le lieu." },
      { faux: "[x:فِي] الْبَيْتِ رَجُلًا", juste: "[k:فِي] [d:الْ][c:بَيْتِ] [s:رَجُلٌ]", pourquoi: "Ce qu'il y a est le sujet : il est au nominatif, pas à l'accusatif." },
      { faux: "[x:هُنَاكَ] الْمَسْجِدُ (pour « il y a une mosquée »)", juste: "[a:هُنَاكَ] [s:مَسْجِدٌ]", pourquoi: "Pour « il y a », la chose est indéfinie ; avec الْمَسْجِدُ, هُنَاكَ ne veut dire que « là-bas »." },
    ],
    retenir: "« Il y a » = le lieu d'abord, puis la chose indéfinie au nominatif ; avec un nom précis, on retrouve l'ordre normal.",
  },

  "ar-prepositions-pronoms": {
    regle:
      "Quand le complément d'une préposition est un pronom, celui-ci se colle à elle. Les pronoms attachés sont : ـي (moi), ـكَ, ـكِ (toi), ـهُ (lui), ـهَا (elle), ـنَا (nous), ـكُمْ (vous), ـهُمْ (eux), ـهُنَّ (elles). Trois changements : 1. après une kasra ou un yâ, ـهُ, ـهُمْ, ـهُنَّ prennent la kasra (بِهِ, فِيهِمْ, عَلَيْهِنَّ) ; ـهَا reste inchangé (بِهَا). 2. Les prépositions en ى (عَلَى, إِلَى, لَدَى) changent ce ى en يْ (عَلَيْهِ, إِلَيْكَ, لَدَيْهِ) et en يَّ devant ي (عَلَيَّ, إِلَيَّ, لَدَيَّ). 3. مِنْ et عَنْ doublent leur nûn devant ي et نَا (مِنِّي, عَنِّي, مِنَّا, عَنَّا). Par ailleurs, لِـ devient لَـ devant tout pronom sauf ي, فِي devient فِيَّ devant ي, مَعَ devient مَعِي, et بِـ ne change pas (بِي, بِكَ, بِهِ).",
    forme: [
      { nom: "لِـ", modele: "لِي, لَكَ, لَكِ, لَهُ, لَهَا, لَنَا, لَهُمْ", exemple: "[k:لَ][o:هُ]" },
      { nom: "مِنْ et عَنْ", modele: "مِنِّي, مِنْكَ, مِنْهُ, مِنَّا, مِنْهُمْ", exemple: "[k:مِنِّ][o:ي] · [k:مِنْ][o:هُمْ]" },
      { nom: "عَلَى, إِلَى, لَدَى", modele: "ى ➜ يْ (يَّ devant ي)", exemple: "[k:عَلَيْ][o:هِ] · [k:إِلَيْ][o:كَ] · [k:عَلَيَّ]" },
      { nom: "بِـ et فِي", modele: "بِهِ, بِهَا, فِيهِ, فِيهِمْ", exemple: "[k:بِ][o:هِ] · [k:فِي][o:هِ]" },
      { nom: "مَعَ", modele: "مَعِي, مَعَكَ, مَعَهُ, مَعَهُمْ", exemple: "[k:مَعَ][o:هُمْ]" },
    ],
    usages: [
      { quand: "Posséder ou appartenir", en: "[k:لِ][o:ي] [n:أَخٌ] · [k:لَ][o:هُ] [n:سَيَّارَةٌ]", fr: "J'ai un frère ; il a une voiture." },
      { quand: "L'origine", en: "[d:الْ][n:هَدِيَّةُ] [k:مِنِّ][o:ي].", fr: "Le cadeau vient de moi." },
      { quand: "Le support", en: "[k:عَلَيْ][o:هَا] [n:كِتَابٌ].", fr: "Sur elle (la table), il y a un livre." },
      { quand: "Le but", en: "[v:كَتَبْتُ] [n:رِسَالَةً] [k:إِلَيْ][o:كَ].", fr: "J'ai écrit une lettre pour toi (vers toi)." },
      { quand: "Le contenu et le moyen", en: "[k:فِي][o:هِ] [n:مَاءٌ] · [v:كَتَبْتُ] [k:بِ][o:هِ].", fr: "Il y a de l'eau dedans ; j'ai écrit avec lui." },
      { quand: "La compagnie", en: "[d:الْ][n:مُعَلِّمُ] [k:مَعَ][o:هُمْ].", fr: "Le professeur est avec eux." },
    ],
    francais:
      "En français, le pronom après préposition est un mot séparé (« sur lui », « avec eux »). En arabe, c'est un suffixe : on ne dit pas « sur هُوَ ». De plus, le français garde « sur » inchangé, alors que l'arabe fait varier la voyelle de la préposition et parfois sa dernière lettre : عَلَى devient عَلَيْهِ. Ces changements ne sont pas des caprices : ils évitent des sons difficiles (un alif maqsûra suivi d'un pronom, un ـهُ après une kasra).",
    pieges: [
      { faux: "[x:عَلَاهُ]", juste: "[k:عَلَيْ][o:هِ]", pourquoi: "Le ى d'une préposition ne devient pas ا devant un pronom : il devient يْ." },
      { faux: "[x:بِهُ]", juste: "[k:بِ][o:هِ]", pourquoi: "ـهُ imite la voyelle précédente : après la kasra, ـهِ." },
      { faux: "[x:مِنْي]", juste: "[k:مِنِّ][o:ي]", pourquoi: "Devant ي, مِنْ double son nûn et prend une kasra : مِنِّي." },
      { faux: "[x:لِهُ] أَخٌ", juste: "[k:لَ][o:هُ] [n:أَخٌ]", pourquoi: "Devant un pronom attaché (sauf ي), لِـ devient لَـ." },
    ],
    retenir: "Le pronom se colle ; ى devient يْ, ـهُ imite la kasra, مِنْ et عَنْ doublent leur nûn devant ي et نَا.",
  },

  "ar-adverbes-lieu-temps": {
    regle:
      "Les mots de lieu et de temps (الظَّرْفُ) se placent devant un nom. Lieu : فَوْقَ (au-dessus), تَحْتَ (sous), أَمَامَ (devant), خَلْفَ (derrière), بَيْنَ (entre), عِنْدَ (chez, près de). Temps : قَبْلَ (avant), بَعْدَ (après), أَثْنَاءَ (pendant). Employés seuls dans la phrase, ils sont à l'accusatif (fatha), sans article ni tanwîn, et le nom qui les suit est au génitif, comme dans une annexion : فَوْقَ الطَّاوِلَةِ. Avec un pronom, il se colle : فَوْقَهُ, أَمَامَنَا, بَعْدَهُ. بَيْنَ demande deux termes reliés par وَ ; avec des pronoms, on répète بَيْنَ : بَيْنِي وَبَيْنَكَ. Après une préposition, ces mots passent au génitif : مِنْ تَحْتِ الطَّاوِلَةِ (de sous la table). Enfin, quatre mots vivent seuls : الْآنَ (maintenant), هُنَا (ici), أَمْسِ (hier), غَدًا (demain).",
    forme: [
      { nom: "Lieu", modele: "mot de lieu (fatha) + nom au génitif", exemple: "[k:فَوْقَ] [d:ال][c:طَّاوِلَةِ]" },
      { nom: "Temps", modele: "mot de temps (fatha) + nom au génitif", exemple: "[k:قَبْلَ] [d:ال][c:دَّرْسِ]" },
      { nom: "Avec un pronom", modele: "mot + pronom attaché", exemple: "[k:أَمَامَ][o:نَا] · [k:بَعْدَ][o:هُ]" },
      { nom: "Entre deux termes", modele: "بَيْنَ A وَ B", exemple: "[k:بَيْنَ] [d:الْ][c:بَيْتِ] وَ[d:الْ][c:مَسْجِدِ]" },
    ],
    usages: [
      { quand: "Au-dessus et dessous", en: "[d:الْ][n:كِتَابُ] [k:فَوْقَ] [d:ال][c:طَّاوِلَةِ].", fr: "Le livre est sur la table." },
      { quand: "Devant et derrière", en: "[d:الْ][n:وَلَدُ] [k:أَمَامَ] [d:الْ][c:بَابِ].", fr: "Le garçon est devant la porte." },
      { quand: "Entre deux choses", en: "[k:بَيْنَ] [d:الْ][c:بَيْتِ] وَ[d:الْ][c:مَدْرَسَةِ] [n:مَسْجِدٌ].", fr: "Entre la maison et l'école, il y a une mosquée." },
      { quand: "Avant, après, pendant", en: "[k:بَعْدَ] [d:ال][c:صَّلَاةِ] · [k:أَثْنَاءَ] [d:ال][c:دَّرْسِ].", fr: "Après la prière ; pendant la leçon." },
      { quand: "Après une préposition", en: "[k:مِنْ] [k:تَحْتِ] [d:ال][c:طَّاوِلَةِ]", fr: "De sous la table." },
      { quand: "Maintenant, ici, demain", en: "[d:ال][n:دَّرْسُ] [k:هُنَا] [k:الْآنَ]. · [d:ال][n:دَّرْسُ] [k:غَدًا].", fr: "La leçon est ici, maintenant. La leçon est demain." },
    ],
    francais:
      "« Sur la table », « sous la table », « avant la leçon » : le français emploie des prépositions ou des locutions. L'arabe emploie de petits noms figés à la fatha, suivis du génitif : c'est une annexion cachée (« le dessus de la table »). C'est pourquoi le nom qui suit prend la kasra et le premier mot reste sans article. Seul « hier » est un peu piégeant : أَمْسِ garde toujours sa kasra, comme un mot figé.",
    pieges: [
      { faux: "[x:فَوْقُ] الطَّاوِلَةِ", juste: "[k:فَوْقَ] [d:ال][c:طَّاوِلَةِ]", pourquoi: "Le mot de lieu reste à la fatha : il ne prend ni damma ni kasra devant un nom." },
      { faux: "فَوْقَ [x:الطَّاوِلَةُ]", juste: "[k:فَوْقَ] [d:ال][c:طَّاوِلَةِ]", pourquoi: "Le nom qui suit est au génitif : kasra." },
      { faux: "[x:بَيْنَ] الْبَيْتِ أَوِ الْمَسْجِدِ", juste: "[k:بَيْنَ] [d:الْ][c:بَيْتِ] وَ[d:الْ][c:مَسْجِدِ]", pourquoi: "بَيْنَ lie ses deux termes avec وَ, pas avec أَوْ." },
    ],
    retenir: "Fatha sur le mot de lieu ou de temps, kasra sur le nom qui suit ; هُنَا, الْآنَ, أَمْسِ et غَدًا vivent seuls.",
  },

  "ar-nisba": {
    regle:
      "L'adjectif de relation (النِّسْبَةُ) dit « de tel lieu, de tel groupe ». On le fabrique en quatre gestes : 1. on retire l'article, la ة ou l'alif final ; 2. on met une kasra sur la dernière lettre qui reste ; 3. on ajoute يٌّ (ي avec chadda et tanwîn) ; 4. le tout s'accorde comme un adjectif. Exemples : مِصْرُ ➜ مِصْرِيٌّ ; الْعَرَبُ ➜ عَرَبِيٌّ ; فَرَنْسَا ➜ فَرَنْسِيٌّ ; مَكَّةُ ➜ مَكِّيٌّ. Au féminin, ـِيَّةٌ (مِصْرِيَّةٌ) ; au duel, ـِيَّانِ et ـِيَّتَانِ ; au pluriel, ـِيُّونَ au nominatif et ـِيِّينَ à l'accusatif et au génitif pour les hommes, ـِيَّاتٌ pour les femmes. On forme aussi des nisba à partir de noms communs : دِينٌ ➜ دِينِيٌّ (religieux), عِلْمٌ ➜ عِلْمِيٌّ (scientifique), يَوْمٌ ➜ يَوْمِيٌّ (quotidien). Beaucoup de couleurs se forment ainsi, à partir d'un nom : ذَهَبٌ ➜ ذَهَبِيٌّ (doré), فِضَّةٌ ➜ فِضِّيٌّ (argenté), وَرْدٌ ➜ وَرْدِيٌّ (rose), بُرْتُقَالٌ ➜ بُرْتُقَالِيٌّ (orange), بَنَفْسَجٌ ➜ بَنَفْسَجِيٌّ (violet), رَمَادٌ ➜ رَمَادِيٌّ (gris), بُنٌّ ➜ بُنِّيٌّ (marron). Elles ne suivent pas le moule أَفْعَلُ / فَعْلَاءُ des couleurs de base (أَحْمَرُ / حَمْرَاءُ) : au féminin, elles font simplement ـِيَّةٌ.",
    forme: [
      { nom: "Masculin singulier", modele: "base + kasra + يٌّ", exemple: "[r:مِصْرِ][t:يٌّ]" },
      { nom: "Féminin singulier", modele: "base + kasra + يَّةٌ", exemple: "[r:مِصْرِ][t:يَّةٌ]" },
      { nom: "Pluriel masculin", modele: "base + kasra + يُّونَ", exemple: "[r:مِصْرِ][t:يُّونَ]" },
      { nom: "Pluriel féminin", modele: "base + kasra + يَّاتٌ", exemple: "[r:مِصْرِ][t:يَّاتٌ]" },
    ],
    usages: [
      { quand: "Nationalité, masculin", en: "[s:هُوَ] [j:فَرَنْسِيٌّ] · [d:الْ][n:وَلَدُ] [j:جَزَائِرِيٌّ].", fr: "Il est français ; le garçon est algérien." },
      { quand: "Nationalité, féminin", en: "[s:هِيَ] [j:مِصْرِيَّةٌ] · [d:الْ][n:مُعَلِّمَةُ] [j:مَغْرِبِيَّةٌ].", fr: "Elle est égyptienne ; la professeure est marocaine." },
      { quand: "Pluriel", en: "[n:طُلَّابٌ] [j:مِصْرِيُّونَ] · [n:طَالِبَاتٌ] [j:تُونُسِيَّاتٌ]", fr: "Des étudiants égyptiens ; des étudiantes tunisiennes." },
      { quand: "Une ville", en: "[n:رَجُلٌ] [j:مَكِّيٌّ].", fr: "Un homme de La Mecque." },
      { quand: "Une couleur tirée d'un nom", en: "[n:سَيَّارَةٌ] [j:ذَهَبِيَّةٌ] · [n:سَاعَةٌ] [j:فِضِّيَّةٌ] · [n:قَلَمٌ] [j:وَرْدِيٌّ]", fr: "Une voiture dorée ; une montre argentée ; un stylo rose." },
      { quand: "Une langue, un adjectif de nom commun", en: "[d:ال][n:لُّغَةُ] [d:الْ][j:عَرَبِيَّةُ] · [n:دَرْسٌ] [j:دِينِيٌّ]", fr: "La langue arabe ; un cours de religion." },
    ],
    francais:
      "Le français a « égyptien, arabe, français » avec des suffixes variés (-ien, -e, -ais). L'arabe n'en a qu'un : ـِيٌّ, qu'on ajoute après avoir nettoyé le nom de base. L'accord se fait comme pour tout adjectif. Attention : la nationalité se dit avec un adjectif, jamais « de + pays » : on dit هُوَ مِصْرِيٌّ, et on peut aussi dire هُوَ مِنْ مِصْرَ (il vient d'Égypte), qui n'a pas tout à fait le même sens.",
    pieges: [
      { faux: "الْمُعَلِّمَةُ [x:مِصْرِيٌّ]", juste: "[d:الْ][n:مُعَلِّمَةُ] [j:مِصْرِيَّةٌ]", pourquoi: "Le nisba est un adjectif : il s'accorde en genre avec le nom." },
      { faux: "[x:مِصْرُيٌّ]", juste: "[r:مِصْرِ][t:يٌّ]", pourquoi: "Avant يٌّ, la dernière lettre prend une kasra, pas une damma." },
      { faux: "[x:مَكَّةِيٌّ]", juste: "[r:مَكِّ][t:يٌّ]", pourquoi: "On retire la ة (et sa voyelle) avant d'ajouter ـِيٌّ : مَكَّةُ ➜ مَكِّيٌّ." },
      { faux: "[x:سَيَّارَةٌ بُرْتُقَالَاءُ]", juste: "[n:سَيَّارَةٌ] [j:بُرْتُقَالِيَّةٌ]", pourquoi: "Les couleurs tirées d'un nom (بُرْتُقَالٌ, ذَهَبٌ, وَرْدٌ) sont des nisba : pas de فَعْلَاءُ, mais ـِيَّةٌ au féminin." },
    ],
    retenir: "ـِيٌّ au masculin, ـِيَّةٌ au féminin ; les couleurs tirées d'un nom (ذَهَبِيٌّ, وَرْدِيٌّ) suivent la même règle ; on nettoie le nom de base (article, ة, alif final) avant d'ajouter la kasra et يّ.",
  },

  "ar-ordinaux-heure": {
    regle:
      "Les ordinaux de 1 à 10 sont des adjectifs : الْأَوَّلُ (1er), الثَّانِي (2e), الثَّالِثُ (3e), الرَّابِعُ (4e), الْخَامِسُ (5e), السَّادِسُ (6e), السَّابِعُ (7e), الثَّامِنُ (8e), التَّاسِعُ (9e), الْعَاشِرُ (10e). Ils suivent le nom, prennent l'article avec lui et s'accordent. Au féminin : الْأُولَى, الثَّانِيَةُ, الثَّالِثَةُ… jusqu'à الْعَاشِرَةُ. Attention : الثَّانِي finit par un yâ sans damma au nominatif (الدَّرْسُ الثَّانِي). Pour l'heure, on dit « l'heure, la troisième » : السَّاعَةُ الثَّالِثَةُ. On ajoute وَالنِّصْفُ (et demie), وَالرُّبْعُ (et quart) ou إِلَّا رُبْعًا (moins le quart) ; pour les minutes, السَّاعَةُ الثَّالِثَةُ وَخَمْسُ دَقَائِقَ. À une heure précise, on dit فِي السَّاعَةِ الثَّالِثَةِ. « Quelle heure est-il ? » se dit كَمِ السَّاعَةُ الْآنَ؟ Les jours se disent avec يَوْمُ : الْأَحَدُ (dimanche, le premier), الِاثْنَيْنِ (lundi), الثُّلَاثَاءُ (mardi), الْأَرْبِعَاءُ (mercredi), الْخَمِيسُ (jeudi), الْجُمُعَةُ (vendredi), السَّبْتُ (samedi). Les mois se disent avec شَهْرُ.",
    forme: [
      { nom: "Ordinal masculin", modele: "nom masculin + الْـ + ordinal", exemple: "[d:ال][n:دَّرْسُ] [d:ال][j:ثَّالِثُ]" },
      { nom: "Ordinal féminin", modele: "nom féminin + الْـ + ordinal en ـَةٌ", exemple: "[d:الْ][n:مَدْرَسَةُ] [d:ال][j:ثَّانِيَةُ]" },
      { nom: "L'heure", modele: "السَّاعَةُ + ordinal féminin + وَ + fraction", exemple: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ] [k:وَ][c:النِّصْفُ]" },
      { nom: "Moins le quart", modele: "السَّاعَةُ + ordinal + إِلَّا رُبْعًا", exemple: "[d:ال][n:سَّاعَةُ] [d:ال][j:رَّابِعَةُ] [k:إِلَّا] [c:رُبْعًا]" },
    ],
    usages: [
      { quand: "Un rang", en: "[d:ال][n:دَّرْسُ] [d:الْ][j:أَوَّلُ] · [d:الْ][n:بِنْتُ] [d:الْ][j:أُولَى]", fr: "Le premier cours ; la première fille." },
      { quand: "L'heure pile", en: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ].", fr: "Il est trois heures." },
      { quand: "L'heure et demie", en: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ] [k:وَ][c:النِّصْفُ].", fr: "Il est trois heures et demie." },
      { quand: "Un rendez-vous", en: "[d:ال][n:دَّرْسُ] [k:فِي] [d:ال][c:سَّاعَةِ] [d:ال][c:رَّابِعَةِ].", fr: "Le cours est à quatre heures." },
      { quand: "Un jour de la semaine", en: "[n:يَوْمُ] [d:الْ][c:جُمُعَةِ] · [n:يَوْمُ] [d:ال][c:سَّبْتِ] · [n:يَوْمُ] [d:الْ][c:خَمِيسِ]", fr: "Vendredi ; samedi ; jeudi." },
      { quand: "Un mois du calendrier de l'Hégire", en: "[n:شَهْرُ] [c:رَمَضَانَ] · [n:شَهْرُ] [c:شَعْبَانَ] · [n:شَهْرُ] [c:شَوَّالٍ]", fr: "Le mois de Ramadan (le 9e) ; de Chaʿbân (le 8e) ; de Chawwâl (le 10e)." },
    ],
    francais:
      "Comme en français, l'ordinal vient du nombre (premier, deuxième…), mais il se place après le nom et s'accorde comme un adjectif. Pour l'heure, le français dit « il est trois heures » ; l'arabe dit « l'heure, la troisième ». Les mois se disent en arabe aussi bien dans le calendrier grégorien (يَنَايِرُ, فِبْرَايِرُ, مَارِسُ, أَبْرِيلُ, مَايُو, يُونْيُو, يُولْيُو, أُغُسْطُسُ, سِبْتَمْبَرُ, أُكْتُوبَرُ, نُوفَمْبَرُ, دِيسَمْبَرُ) que dans celui de l'Hégire (مُحَرَّمٌ, صَفَرٌ, رَبِيعٌ الْأَوَّلُ, رَبِيعٌ الثَّانِي, جُمَادَى الْأُولَى, جُمَادَى الْآخِرَةُ, رَجَبٌ, شَعْبَانُ, رَمَضَانُ, شَوَّالٌ, ذُو الْقَعْدَةِ, ذُو الْحِجَّةِ). Au Levant, certains mois grégoriens ont d'autres noms (كَانُونُ الثَّانِي pour janvier).",
    pieges: [
      { faux: "السَّاعَةُ [x:الثَّالِثُ]", juste: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ]", pourquoi: "السَّاعَةُ est féminin : l'ordinal prend ـَةٌ." },
      { faux: "الْبِنْتُ [x:الْأَوَّلُ]", juste: "[d:الْ][n:بِنْتُ] [d:الْ][j:أُولَى]", pourquoi: "Le féminin de الْأَوَّلُ n'est pas régulier : c'est الْأُولَى." },
      { faux: "[x:الثَّالِثَةُ] السَّاعَةُ", juste: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ]", pourquoi: "L'ordinal suit le nom, il ne le précède pas." },
    ],
    retenir: "L'ordinal est un adjectif qui suit son nom ; pour l'heure, السَّاعَةُ + ordinal féminin, puis وَالنِّصْفُ, وَالرُّبْعُ ou إِلَّا رُبْعًا.",
  },

  "ar-ta-marbuta-alif-maqsura": {
    regle:
      "Quatre lettres se ressemblent et se confondent. 1. La tâ marbûta ة n'apparaît qu'à la fin d'un nom ou d'un adjectif, surtout au féminin singulier ; on la lit -a à la pause (مَدْرَسَةٌ, madrasa) et -t- quand on continue (مَدْرَسَةُ الْوَلَدِ). 2. La tâ ouverte ت s'écrit au milieu du mot, à la fin des verbes (كَتَبَتْ), dans les pluriels en ـَاتٌ (مُعَلِّمَاتٌ) et dans quelques noms qui se lisent -t à la pause (بِنْتٌ, أُخْتٌ, بَيْتٌ). Quand on ajoute un pronom attaché à un nom en ة, elle devient ت : مَدْرَسَةٌ ➜ مَدْرَسَتُهُ, سَيَّارَةٌ ➜ سَيَّارَتُنَا. 3. L'alif maqsûra ى se lit -â, n'a pas de points, et ne se trouve qu'en fin de mot (عَلَى, إِلَى, الْمُسْتَشْفَى). Devant un pronom, il devient ا dans un nom (مُسْتَشْفَاهُ, مَعْنَاهُ) et يْ dans une préposition (عَلَيْهِ, إِلَيْكَ). 4. Le yâ ي a deux points, se lit -î ou -y, et ne change pas devant un pronom (فِيهِ, كُرْسِيُّهُ). Les verbes en ى retrouvent leur ي devant le sujet : مَشَى ➜ مَشَيْتُ.",
    forme: [
      { nom: "ة devant un pronom", modele: "ة ➜ ت", exemple: "[r:مَدْرَسَ][x:تُ][o:هُ] · [r:سَيَّارَ][x:تُ][o:نَا]" },
      { nom: "Pluriel féminin sain", modele: "on retire ة, puis ـَاتٌ", exemple: "[r:مُعَلِّمَ][t:اتٌ]" },
      { nom: "ى d'un nom devant un pronom", modele: "ى ➜ ا", exemple: "[r:مُسْتَشْفَ][x:ا][o:هُ]" },
      { nom: "ى d'une préposition devant un pronom", modele: "ى ➜ يْ", exemple: "[k:عَلَ][x:يْ][o:هِ]" },
    ],
    usages: [
      { quand: "ة seul, à la pause", en: "[n:مَدْرَسَةٌ] · [n:مُعَلِّمَةٌ] · [n:سَيَّارَةٌ]", fr: "Une école, une professeure, une voiture." },
      { quand: "ة devant un pronom", en: "[r:مَدْرَسَ][x:تُ][o:هُ] [j:كَبِيرَةٌ].", fr: "Son école est grande." },
      { quand: "ت au pluriel et à la fin d'un nom", en: "[n:مُعَلِّمَاتٌ] · [n:بِنْتٌ] · [n:أُخْتٌ]", fr: "Des professeures ; une fille ; une sœur." },
      { quand: "ى qui devient ا", en: "[r:مُسْتَشْفَ][x:ا][o:هُ] [j:بَعِيدٌ].", fr: "Son hôpital est loin." },
      { quand: "ى de préposition", en: "[d:الْ][n:كِتَابُ] [k:عَلَيْ][o:هَا].", fr: "Le livre est sur elle (la table)." },
      { quand: "ي qui reste", en: "[k:فِي][o:هِ] [n:مَاءٌ] · [n:كُرْسِيٌّ]", fr: "Il y a de l'eau dedans ; une chaise." },
    ],
    francais:
      "Le français n'a pas ce problème : « école » ne change pas quand on dit « son école ». En arabe, l'écriture suit la prononciation : -a devient -t- quand le mot continue (madrasa ➜ madrasatuhu), donc ة ➜ ت. De même, le « â » final d'un nom devient un vrai alif quand quelque chose s'y ajoute. Quand tu hésites sur la lettre, ajoute mentalement un pronom (ـهُ) et regarde ce qui se passe.",
    pieges: [
      { faux: "[x:مَدْرَسَةُهُ]", juste: "[r:مَدْرَسَ][x:تُ][o:هُ]", pourquoi: "Un pronom attaché ne se pose jamais derrière ة : elle devient ت." },
      { faux: "[x:مُسْتَشْفَيْهُ]", juste: "[r:مُسْتَشْفَ][x:ا][o:هُ]", pourquoi: "Dans un nom, ى devient ا devant le pronom ; يْ est réservé aux prépositions (عَلَيْهِ)." },
      { faux: "[x:سَيَّارَاتُنَا] (pour « notre voiture »)", juste: "[r:سَيَّارَ][x:تُ][o:نَا]", pourquoi: "سَيَّارَاتُنَا est un pluriel : « nos voitures »." },
      { faux: "[x:عَلَاهُ]", juste: "[k:عَلَيْ][o:هِ]", pourquoi: "Le ى de عَلَى devient يْ devant un pronom, pas ا." },
    ],
    retenir: "ة devient ت devant un pronom ; ى devient ا dans un nom et يْ dans une préposition ; ي ne change pas.",
  },

  "ar-ism-fil-harf": {
    regle:
      "Tout mot arabe appartient à l'une de trois familles. Le nom (اِسْمٌ) désigne un être, une chose ou une idée : رَجُلٌ, بَيْتٌ, عِلْمٌ ; l'adjectif et le pronom comptent eux aussi parmi les noms. Le verbe (فِعْلٌ) dit une action ou un état situé dans le temps : كَتَبَ, يَكْتُبُ, اُكْتُبْ. La particule (حَرْفٌ) est un petit mot-outil qui n'a de sens qu'avec un autre mot : فِي, مِنْ, هَلْ, لَمْ, وَ. Plutôt que de deviner d'après le sens, on reconnaît chaque famille à des signes. Le nom accepte l'article الْـ, le tanwîn, ou une préposition devant lui (فِي, مِنْ, عَلَى, بِـ, لِـ…). Le verbe accepte قَدْ, سَـ, سَوْفَ ou لَمْ devant lui, ou le tâ' muet du féminin (تَاءُ التَّأْنِيثِ السَّاكِنَةُ) après lui : كَتَبَتْ ; le tâ' du sujet (كَتَبْتُ, « j'ai écrit ») est un autre signe du verbe. La particule n'a aucun de ces signes.",
    forme: [
      { nom: "Signes du nom", modele: "l'article الْـ au début · le tanwîn à la fin · une préposition devant", exemple: "[d:الْ][n:كِتَابُ] · [n:كِتَابٌ] · [k:فِي] [n:بَيْتٍ]" },
      { nom: "Signes du verbe, devant lui", modele: "قَدْ · سَـ · سَوْفَ · لَمْ, puis le verbe", exemple: "[a:قَدْ] [v:أَفْلَحَ] · [a:سَ][v:يَذْهَبُ] · [a:سَوْفَ] [v:يَذْهَبُ] · [a:لَمْ] [v:يَذْهَبْ]" },
      { nom: "Signe du verbe, après lui", modele: "le verbe + تْ (tâ' muet du féminin)", exemple: "[v:كَتَبَ][a:تْ] · [v:ذَهَبَ][a:تْ]" },
      { nom: "La particule", modele: "ni article, ni tanwîn, ni signe du verbe ; sens seulement avec un autre mot", exemple: "[k:هَلْ] · [k:مِنْ] · [k:وَ] · [k:لَا]" },
    ],
    usages: [
      { quand: "Un nom se reconnaît à l'article ou au tanwîn", en: "[d:الْ][n:بَابُ] [n:كَبِيرٌ].", fr: "La porte est grande. Les deux mots sont des noms : l'un a l'article, l'autre un tanwîn." },
      { quand: "Un nom se reconnaît aussi à la préposition qui le précède", en: "[k:مِنَ] [d:الْ][n:بَيْتِ] [k:إِلَى] [d:الْ][n:مَسْجِدِ].", fr: "De la maison à la mosquée : deux prépositions, chacune suivie d'un nom." },
      { quand: "Un verbe se reconnaît à سَـ, سَوْفَ, قَدْ ou لَمْ", en: "[a:سَ][v:أَكْتُبُ] [d:ال][n:دَّرْسَ].", fr: "J'écrirai la leçon. سَـ devant أَكْتُبُ montre que c'est un verbe." },
      { quand: "Un verbe se reconnaît au tâ' muet du féminin", en: "[v:جَلَسَ][a:تْ] [n:فَاطِمَةُ].", fr: "Fāṭima s'est assise. Le ت avec soukoun, à la fin de جَلَسَتْ, est le signe du verbe." },
      { quand: "Une particule ne dit rien sans un autre mot", en: "[k:هَلْ] [v:نَجَحَ] [n:أَخُوكَ]؟", fr: "Ton frère a-t-il réussi ? هَلْ ne signifie quelque chose que dans la phrase qu'elle ouvre." },
      { quand: "Dans le Coran (23:1)", en: "[a:قَدْ] [v:أَفْلَحَ] [d:الْ][n:مُؤْمِنُونَ].", fr: "Les croyants ont assurément réussi. Un signe du verbe, un verbe, un nom." },
      { quand: "Dans le Coran (112:3)", en: "[a:لَمْ] [v:يَلِدْ] وَ[a:لَمْ] [v:يُولَدْ].", fr: "Il n'a pas engendré et n'a pas été engendré. Deux fois لَمْ, qui annonce un verbe." },
    ],
    francais:
      "Le français range lui aussi les mots en familles (nom, adjectif, verbe, adverbe, préposition…), mais la grammaire arabe n'en garde que trois. L'adjectif, le pronom et la plupart des adverbes tombent dans la famille du nom ; les prépositions, les conjonctions et les négations sont des particules. Autre différence : en français, on reconnaît un verbe à sa conjugaison ; ici, on le reconnaît à des signes écrits sur le mot ou juste à côté. Cherche toujours le signe avant de te demander le sens.",
    pieges: [
      { faux: "[x:سَوْفَ] [x:ذَهَبَ] مُحَمَّدٌ", juste: "[a:سَوْفَ] [v:يَذْهَبُ] مُحَمَّدٌ", pourquoi: "سَوْفَ annonce le futur : elle se met devant un verbe à l'inaccompli, jamais devant un verbe du passé." },
      { faux: "[x:ذَهَبَ] فَاطِمَةُ إِلَى الْمَدْرَسَةِ", juste: "[v:ذَهَبَ][a:تْ] فَاطِمَةُ إِلَى الْمَدْرَسَةِ", pourquoi: "Quand c'est une femme qui agit, le verbe porte le tâ' muet du féminin : ذَهَبَتْ." },
      { faux: "فِي [x:بَيْتٌ]", juste: "فِي [n:بَيْتٍ]", pourquoi: "Un nom précédé d'une préposition est au génitif : on termine par la kasra ou le tanwîn de la kasra." },
    ],
    retenir: "Nom : l'article, le tanwîn ou une préposition devant ; verbe : قَدْ, سَـ, سَوْفَ, لَمْ devant, ou le tâ' muet après ; particule : aucun de ces signes, et pas de sens sans un autre mot.",
  },
};
