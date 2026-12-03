import type { Cours } from "../types";

/* Le Polyglotte, arabe : l'explication des leçons de grammaire ajoutées (palier « c »). */
export const COURS: Record<string, Cours> = {
  "ar-signes-secondaires": {
    regle:
      "On lit le rôle d'un mot à sa voyelle finale : ـُ (nominatif), ـَ (accusatif), ـِ (génitif), et le soukoun à l'apocopé. Ce sont les signes principaux (الْعَلَامَاتُ الْأَصْلِيَّةُ). Certaines familles de mots les remplacent par des signes secondaires (الْعَلَامَاتُ الْفَرْعِيَّةُ) : le duel, le pluriel masculin sain, le pluriel féminin sain, les diptotes et les cinq noms ; côté verbes, les cinq verbes (qui perdent leur nûn) et les verbes à finale faible (qui perdent leur lettre faible). Seule la marque change : le rôle dans la phrase se lit toujours de la même façon. Le tableau ci-dessous sert de référence unique.",
    forme: [
      { nom: "Duel", modele: "radical + ـَانِ (nominatif) · ـَيْنِ (accusatif et génitif)", exemple: "[n:كِتَابَ][t:انِ] · [n:كِتَابَ][t:يْنِ]" },
      { nom: "Pluriel masculin sain", modele: "radical + ـُونَ (nominatif) · ـِينَ (accusatif et génitif)", exemple: "[n:مُعَلِّمُ][t:ونَ] · [n:مُعَلِّمِ][t:ينَ]" },
      { nom: "Pluriel féminin sain", modele: "radical + ـَاتٌ (nominatif) · ـَاتٍ (accusatif et génitif : la kasra remplace la fatha)", exemple: "[n:مُعَلِّمَ][t:اتٌ] · [n:مُعَلِّمَ][t:اتٍ]" },
      { nom: "Diptote", modele: "pas de tanwîn ; fatha au génitif (sauf avec الْـ ou en annexion)", exemple: "[n:مَسَاجِ][t:دُ] · [n:مَسَاجِ][t:دَ]" },
      { nom: "Cinq noms (annexés)", modele: "ـُو (nominatif) · ـَا (accusatif) · ـِي (génitif)", exemple: "[n:أَبُ][t:و] [c:زَيْدٍ] · [n:أَبَ][t:ا] [c:زَيْدٍ] · [n:أَبِ][t:ي] [c:زَيْدٍ]" },
      { nom: "Cinq verbes", modele: "indicatif en ـُونَ ـَانِ ـِينَ ; le nûn tombe au subjonctif et à l'apocopé", exemple: "[v:يَكْتُبُ][t:ونَ] · [a:لَنْ] [v:يَكْتُبُ][t:وا] · [a:لَمْ] [v:يَكْتُبُ][t:وا]" },
      { nom: "Verbe à finale و", modele: "indicatif : و ; subjonctif : وَ ; apocopé : le و tombe", exemple: "[v:يَدْعُ][t:و] · [a:لَنْ] [v:يَدْعُ][t:وَ] · [a:لَمْ] [v:يَدْعُ]" },
      { nom: "Verbe à finale ي", modele: "indicatif : ي ; subjonctif : يَ ; apocopé : le ي tombe", exemple: "[v:يَمْشِ][t:ي] · [a:لَنْ] [v:يَمْشِ][t:يَ] · [a:لَمْ] [v:يَمْشِ]" },
      { nom: "Verbe à finale ى", modele: "indicatif et subjonctif : ى (la fatha est invisible) ; apocopé : ى tombe", exemple: "[v:يَخْشَ][t:ى] · [a:لَنْ] [v:يَخْشَ][t:ى] · [a:لَمْ] [v:يَخْشَ]" },
    ],
    usages: [
      { quand: "Deux personnes ou deux choses : le duel", en: "[v:جَاءَ] [n:الطَّالِبَ][t:انِ] · [v:رَأَيْتُ] [n:الطَّالِبَ][t:يْنِ]", fr: "Les deux élèves sont venus · J'ai vu les deux élèves." },
      { quand: "Des hommes : pluriel masculin sain", en: "[v:سَلَّمْتُ] عَلَى [n:الْمُعَلِّمِ][t:ينَ].", fr: "J'ai salué les enseignants." },
      { quand: "Des femmes : pluriel féminin sain, à l'accusatif", en: "[v:سَمِعْتُ] [n:الْمُعَلِّمَ][t:اتِ].", fr: "J'ai écouté les enseignantes." },
      { quand: "Un diptote à l'accusatif", en: "[v:زُرْتُ] [n:مَسَاجِ][t:دَ] كَثِيرَةً.", fr: "J'ai visité de nombreuses mosquées." },
      { quand: "Un des cinq verbes après لَمْ", en: "[a:لَمْ] [v:تَكْتُبِ][t:ي] الرِّسَالَةَ.", fr: "Tu n'as pas écrit la lettre (à une femme)." },
      { quand: "Un verbe à finale faible à l'apocopé", en: "[a:لَمْ] [v:يَمْشِ] الْوَلَدُ.", fr: "L'enfant n'a pas marché." },
    ],
    francais:
      "Le français marque le duel et le pluriel par des mots (« les deux », le -s) ou ne les marque pas à l'oral ; l'arabe les marque par la fin du mot, et cette fin porte aussi le cas. Le piège est de croire qu'il n'y a que trois voyelles à connaître : pour six familles de mots, la voyelle attendue est remplacée par une lettre ou par une autre voyelle. Méthode sûre : identifie d'abord la famille du mot, puis cherche son signe.",
    pieges: [
      { faux: "[x:رَأَيْتُ الْمُعَلِّمُونَ]", juste: "[v:رَأَيْتُ] [n:الْمُعَلِّمِ][t:ينَ]", pourquoi: "À l'accusatif, le pluriel masculin sain prend ـِينَ." },
      { faux: "[x:مَرَرْتُ بِمَسَاجِدٍ]", juste: "[v:مَرَرْتُ] بِ[n:مَسَاجِ][t:دَ]", pourquoi: "Diptote : pas de tanwîn, et la fatha remplace la kasra. Avec الْـ ou en annexion, il se décline normalement (بِالْمَسَاجِدِ)." },
      { faux: "[x:رَأَيْتُ مُعَلِّمَاتَ]", juste: "[v:رَأَيْتُ] [n:مُعَلِّمَ][t:اتٍ]", pourquoi: "Au pluriel féminin sain, l'accusatif prend la kasra à la place de la fatha." },
      { faux: "[x:لَنْ يَكْتُبُونَ]", juste: "[a:لَنْ] [v:يَكْتُبُ][t:وا]", pourquoi: "Après لَنْ, le nûn des cinq verbes tombe." },
      { faux: "[x:لَمْ يَمْشِي]", juste: "[a:لَمْ] [v:يَمْشِ]", pourquoi: "À l'apocopé, la lettre faible finale tombe." },
    ],
    retenir: "Duel ـَانِ / ـَيْنِ, pluriel masculin ـُونَ / ـِينَ, pluriel féminin avec kasra à l'accusatif, diptote avec fatha au génitif, cinq noms ـُو ـَا ـِي, cinq verbes sans nûn après لَنْ et لَمْ, lettre faible qui tombe à l'apocopé.",
  },

  "ar-idafa-avancee": {
    regle:
      "L'annexion (الْإِضَافَةُ) lie deux noms : le premier perd son tanwîn et son article, le second est au génitif. Trois prolongements. L'annexion « verbale » (الْإِضَافَةُ اللَّفْظِيَّةُ) annexe un adjectif à son complément : حَسَنُ الْوَجْهِ ; elle ne rend pas le groupe défini, il peut donc qualifier un nom indéfini. La chaîne enchaîne plusieurs annexions : le premier terme porte le cas de sa fonction, tous les suivants sont au génitif, et seul le dernier peut porter الْـ. Enfin, كُلٌّ, بَعْضٌ, غَيْرٌ, مِثْلٌ et نَفْسٌ s'annexent toujours. L'adjectif d'un nom annexé se rattache au premier ou au second terme, et son cas dit lequel.",
    forme: [
      { nom: "Annexion verbale", modele: "adjectif sans tanwîn + nom au génitif", exemple: "رَجُلٌ [j:حَسَنُ] [c:الْوَجْهِ]" },
      { nom: "Chaîne d'annexions", modele: "premier terme (cas de sa fonction) + noms au génitif, الْـ au dernier", exemple: "[n:بَابُ] [c:بَيْتِ] [c:الْمُدِيرِ]" },
      { nom: "كُلٌّ", modele: "كُلُّ + indéfini singulier = chaque · كُلُّ + défini = tout", exemple: "[n:كُلُّ] [c:طَالِبٍ] · [n:كُلُّ] [c:الطُّلَّابِ]" },
      { nom: "بَعْضٌ", modele: "بَعْضُ + nom défini = une partie de", exemple: "[n:بَعْضُ] [c:الطُّلَّابِ]" },
      { nom: "غَيْرٌ", modele: "غَيْرُ + adjectif ou nom au génitif = non, autre que", exemple: "[n:غَيْرُ] [c:مُمْكِنٍ]" },
      { nom: "مِثْلٌ", modele: "مِثْلُ + nom au génitif = comme", exemple: "[n:مِثْلُ] [c:أَخِيهِ]" },
      { nom: "نَفْسٌ", modele: "نَفْسُ + nom = le même ; nom + نَفْسُ + pronom = lui-même", exemple: "[n:نَفْسِ] [c:الْيَوْمِ] · [n:نَفْسُ][o:هُ]" },
      { nom: "Adjectif d'une annexion", modele: "il suit le cas du premier terme ou du second", exemple: "[n:كِتَابُ] [c:الْمُعَلِّمِ] [j:الْجَدِيدُ] · [n:كِتَابُ] [c:الْمُعَلِّمِ] [j:الْجَدِيدِ]" },
    ],
    usages: [
      { quand: "Décrire en une expression", en: "هُوَ [j:كَثِيرُ] [c:الْعِلْمِ].", fr: "Il est riche en savoir." },
      { quand: "Une chaîne de trois noms", en: "[v:دَخَلْتُ] [n:مَكْتَبَ] [c:مُدِيرِ] [c:الْمَدْرَسَةِ].", fr: "Je suis entré dans le bureau du directeur de l'école." },
      { quand: "« Toute la journée »", en: "[v:دَرَسْتُ] [n:كُلَّ] [c:الْيَوْمِ].", fr: "J'ai étudié toute la journée." },
      { quand: "« Une partie de »", en: "[v:قَرَأْتُ] [n:بَعْضَ] [c:الْكِتَابِ].", fr: "J'ai lu une partie du livre." },
      { quand: "Nier une qualité", en: "هَذَا رَجُلٌ [n:غَيْرُ] [c:صَادِقٍ].", fr: "C'est un homme qui n'est pas sincère." },
      { quand: "Comparer", en: "مَا [v:رَأَيْتُ] رَجُلًا [n:مِثْلَ] [c:أَخِيكَ].", fr: "Je n'ai pas vu d'homme comme ton frère." },
      { quand: "« Lui-même »", en: "[v:جَاءَ] الْمُدِيرُ [n:نَفْسُ][o:هُ].", fr: "Le directeur lui-même est venu." },
      { quand: "Un adjectif après une annexion", en: "[v:قَرَأْتُ] [n:كِتَابَ] [c:الْمُعَلِّمِ] [j:الْجَدِيدَ].", fr: "J'ai lu le nouveau livre du maître." },
    ],
    francais:
      "Le français enchaîne avec « de » et répète l'article : la porte de la maison du directeur. L'arabe supprime les « de » : les mots se suivent, seul le dernier garde son article, et tous sont au génitif sauf le premier. Le français dit « un homme au beau visage » ; l'arabe n'a besoin que de deux mots : رَجُلٌ حَسَنُ الْوَجْهِ. Quant à l'adjectif, le français l'accorde en genre et en nombre ; l'arabe y ajoute le cas, qui lève toute ambiguïté.",
    pieges: [
      { faux: "[x:الْبَابُ الْبَيْتِ]", juste: "[n:بَابُ] [c:الْبَيْتِ]", pourquoi: "Le premier terme d'une annexion n'a jamais الْـ." },
      { faux: "[x:بَابُ بَيْتُ الْمُدِيرِ]", juste: "[n:بَابُ] [c:بَيْتِ] [c:الْمُدِيرِ]", pourquoi: "Tous les termes après le premier sont au génitif." },
      { faux: "[x:كُلُّ الطَّالِبِ حَاضِرٌ]", juste: "[n:كُلُّ] [c:طَالِبٍ] حَاضِرٌ", pourquoi: "Pour dire « chaque élève », كُلُّ s'annexe à un nom indéfini singulier." },
      { faux: "[x:هَذَا أَمْرٌ غَيْرُ مُمْكِنًا]", juste: "هَذَا أَمْرٌ [n:غَيْرُ] [c:مُمْكِنٍ]", pourquoi: "Le mot qui suit غَيْرُ est toujours au génitif." },
      { faux: "[x:قَرَأْتُ كِتَابَ الْمُعَلِّمِ الْجَدِيدُ]", juste: "[v:قَرَأْتُ] [n:كِتَابَ] [c:الْمُعَلِّمِ] [j:الْجَدِيدَ]", pourquoi: "Pour qualifier le livre, l'adjectif prend l'accusatif de كِتَابَ ; avec الْجَدِيدِ, il qualifierait le maître." },
    ],
    retenir: "Le premier terme d'une chaîne est nu, les suivants sont au génitif ; كُلٌّ, بَعْضٌ, غَيْرٌ, مِثْلٌ et نَفْسٌ s'annexent toujours ; le cas de l'adjectif dit quel nom il qualifie.",
  },

  "ar-hasr": {
    regle:
      "Restreindre (الْحَصْرُ), c'est dire « ne… que ». Quatre outils. إِنَّمَا garde le dernier mot de la phrase ; le nom qui la suit reste au nominatif, car إِنَّمَا ne gouverne plus rien. مَا… إِلَّا et لَا… إِلَّا retiennent le mot placé après إِلَّا, qui prend le cas de sa fonction, comme dans l'exception à phrase négative incomplète. لَيْسَ… إِلَّا retient le prédicat, qui reste à l'accusatif. Enfin, sans aucune particule, on peut mettre un mot en relief en le plaçant en tête de la phrase.",
    forme: [
      { nom: "إِنَّمَا", modele: "إِنَّمَا + phrase ; le mot retenu est le dernier", exemple: "[a:إِنَّمَا] [v:يَنْجَحُ] [c:الْمُجْتَهِدُ]" },
      { nom: "مَا… إِلَّا", modele: "مَا + phrase + إِلَّا + mot retenu (cas de sa fonction)", exemple: "[a:مَا] [v:نَجَحَ] [k:إِلَّا] [c:الْمُجْتَهِدُ]" },
      { nom: "لَيْسَ… إِلَّا", modele: "لَيْسَ + sujet + إِلَّا + prédicat à l'accusatif", exemple: "[a:لَيْسَ] هَذَا [k:إِلَّا] [c:مِثَالًا]" },
      { nom: "لَا… إِلَّا", modele: "لَا + verbe + إِلَّا + mot retenu", exemple: "[a:لَا] [v:تَقُلْ] [k:إِلَّا] [c:خَيْرًا]" },
      { nom: "Mot en tête", modele: "le mot à souligner passe devant le verbe", exemple: "[c:بِالْقَلَمِ] [v:أَكْتُبُ]" },
    ],
    usages: [
      { quand: "Dire ce qu'on est, rien de plus", en: "[a:إِنَّمَا] أَنَا [c:طَالِبٌ].", fr: "Je ne suis qu'un étudiant." },
      { quand: "Un seul sujet a agi", en: "[a:مَا] [v:حَضَرَ] [k:إِلَّا] [c:عُمَرُ].", fr: "Seul Omar est venu." },
      { quand: "Un seul objet", en: "[a:مَا] [v:قَرَأْتُ] [k:إِلَّا] [c:كِتَابًا] وَاحِدًا.", fr: "Je n'ai lu qu'un seul livre." },
      { quand: "Phrase sans verbe après مَا", en: "[a:مَا] هَذَا [k:إِلَّا] [c:مِثَالٌ].", fr: "Ce n'est qu'un exemple. (Ici إِلَّا coupe l'action de مَا : nominatif.)" },
      { quand: "Après لَيْسَ", en: "[a:لَيْسَ] هَذَا [k:إِلَّا] [c:مِثَالًا].", fr: "Ce n'est qu'un exemple." },
      { quand: "Interdire tout sauf une chose", en: "[a:لَا] [v:تَقُلْ] [k:إِلَّا] [c:خَيْرًا].", fr: "Ne dis que du bien." },
      { quand: "Souligner par l'ordre", en: "[c:بِالْقَلَمِ] [v:أَكْتُبُ].", fr: "C'est avec le stylo que j'écris." },
    ],
    francais:
      "Le français dit « ne… que » avec deux petits mots. L'arabe dit « ne… pas… sauf » (مَا… إِلَّا) ou condense en un seul mot (إِنَّمَا). C'est la même mécanique que l'exception : pour le cas du mot retenu, relis la leçon sur l'exception. Le piège est de mélanger deux outils dans une seule phrase.",
    pieges: [
      { faux: "[x:إِنَّمَا أَنَا إِلَّا طَالِبٌ]", juste: "[a:إِنَّمَا] أَنَا [c:طَالِبٌ]", pourquoi: "On n'ajoute pas إِلَّا à إِنَّمَا : l'un des deux suffit (إِنَّمَا أَنَا طَالِبٌ ou مَا أَنَا إِلَّا طَالِبٌ)." },
      { faux: "[x:مَا نَجَحَ الْمُجْتَهِدُ]", juste: "[a:مَا] [v:نَجَحَ] [k:إِلَّا] [c:الْمُجْتَهِدُ]", pourquoi: "Sans إِلَّا, c'est une simple négation : « l'élève sérieux n'a pas réussi »." },
      { faux: "[x:مَا نَجَحَ إِلَّا الْمُجْتَهِدَ]", juste: "[a:مَا] [v:نَجَحَ] [k:إِلَّا] [c:الْمُجْتَهِدُ]", pourquoi: "Le mot retenu est le sujet de نَجَحَ : nominatif." },
      { faux: "[x:لَيْسَ هَذَا إِلَّا مِثَالٌ]", juste: "[a:لَيْسَ] هَذَا [k:إِلَّا] [c:مِثَالًا]", pourquoi: "Après لَيْسَ, le prédicat reste à l'accusatif même après إِلَّا." },
    ],
    retenir: "Cherche le grain retenu : le mot après إِلَّا (cas de sa fonction), le prédicat accusatif après لَيْسَ, le dernier mot avec إِنَّمَا.",
  },

  "ar-sens-de-ma": {
    regle:
      "Le petit mot مَا a plusieurs visages. Devant un verbe, il peut être une négation (مَا ذَهَبْتُ), un relatif « ce que » (فَهِمْتُ مَا قُلْتَهُ) ou un maṣdar, c'est-à-dire qu'il fait du verbe un nom d'action (أَعْجَبَنِي مَا فَعَلْتَ : ton acte m'a plu). En tête de phrase devant un nom ou un démonstratif, il interroge (مَا هَذَا ؟). Devant un verbe de forme أَفْعَلَ suivi d'un accusatif, il exprime l'étonnement (مَا أَجْمَلَ السَّمَاءَ !). Après une préposition, il se soude : مِنْ + مَا = مِمَّا, عَنْ + مَا = عَمَّا, بِ + مَا = بِمَا. Le sens se lit à partir de ce qui entoure مَا.",
    forme: [
      { nom: "Négation", modele: "مَا + verbe", exemple: "[a:مَا] [v:ذَهَبْتُ] إِلَى السُّوقِ" },
      { nom: "Relatif", modele: "verbe + مَا + proposition (souvent avec un pronom de reprise)", exemple: "[v:فَهِمْتُ] [a:مَا] [v:قُلْتَهُ]" },
      { nom: "Question", modele: "مَا + nom ou démonstratif", exemple: "[a:مَا] [n:هَذَا]؟" },
      { nom: "Exclamation", modele: "مَا + أَفْعَلَ + accusatif", exemple: "[a:مَا] [v:أَجْمَلَ] [n:السَّمَاءَ]!" },
      { nom: "Maṣdar", modele: "مَا + verbe = nom d'action", exemple: "[v:أَعْجَبَنِي] [a:مَا] [v:فَعَلْتَ]" },
      { nom: "Après une préposition", modele: "préposition + مَا soudés (relatif) · l'interrogatif perd l'alif", exemple: "[v:تَعَلَّمْتُ] [k:مِمَّا] [v:قَرَأْتُ]" },
    ],
    usages: [
      { quand: "Nier un fait passé", en: "[a:مَا] [v:كَتَبْتُ] الرِّسَالَةَ.", fr: "Je n'ai pas écrit la lettre." },
      { quand: "Reprendre « ce que »", en: "[v:سَمِعْتُ] [a:مَا] [v:قُلْتَهُ].", fr: "J'ai entendu ce que tu as dit." },
      { quand: "Poser une question", en: "[a:مَا] [n:اسْمُكَ]؟", fr: "Quel est ton nom ?" },
      { quand: "S'émerveiller", en: "[a:مَا] [v:أَحْسَنَ] [n:الْخَطَّ]!", fr: "Que l'écriture est belle !" },
      { quand: "Résumer un acte", en: "[v:أَعْجَبَنِي] [a:مَا] [v:فَعَلْتَ].", fr: "Ce que tu as fait m'a plu." },
      { quand: "Après « de » ou « sur »", en: "[v:ابْتَعَدْتُ] [k:عَمَّا] [v:يَضُرُّ].", fr: "Je me suis éloigné de ce qui nuit." },
    ],
    francais:
      "Le français a un mot pour chaque emploi : « ne… pas », « ce que », « qu'est-ce que », « que… ! ». L'arabe n'en a qu'un, مَا, et c'est le contexte qui tranche. Le piège le plus fréquent est l'orthographe après une préposition : le relatif garde son alif et se soude (بِمَا, مِمَّا, عَمَّا), alors que l'interrogatif perd son alif (بِمَ تُفَكِّرُ ؟ : à quoi penses-tu ?).",
    pieges: [
      { faux: "[x:فَرِحْتُ بِمَ قُلْتَ]", juste: "[v:فَرِحْتُ] [k:بِمَا] [v:قُلْتَ]", pourquoi: "Le relatif garde son alif ; seul l'interrogatif le perd." },
      { faux: "[x:مَا أَجْمَلُ الْبَحْرُ]", juste: "[a:مَا] [v:أَجْمَلَ] [n:الْبَحْرَ]", pourquoi: "Dans l'exclamation, أَجْمَلَ est à la fatha et la chose admirée à l'accusatif." },
      { faux: "[x:تَعَلَّمْتُ مِنْ مَا قَرَأْتُ]", juste: "[v:تَعَلَّمْتُ] [k:مِمَّا] [v:قَرَأْتُ]", pourquoi: "مِنْ + مَا relatif s'écrit en un seul mot, avec une chadda." },
    ],
    retenir: "Un verbe après مَا : négation, relatif ou maṣdar selon le sens ; un nom : question ; أَفْعَلَ + accusatif : exclamation ; après une préposition, le relatif garde l'alif et se soude.",
  },

  "ar-soeurs-de-laysa": {
    regle:
      "لَيْسَ met le sujet au nominatif et le prédicat à l'accusatif. Plusieurs particules négatives en font autant. مَا (celui du parler du Hedjaz, repris par la langue littéraire) : مَا الطَّالِبُ غَائِبًا ; elle n'agit que si le sujet précède le prédicat, si aucun إِلَّا ne s'intercale et si aucun إِنْ n'est ajouté ; sinon le prédicat reste au nominatif. لَا agit ainsi avec deux noms indéfinis (لَا شَيْءٌ دَائِمًا), dans la langue soignée. إِنْ est rare et presque toujours suivie de إِلَّا : le prédicat est alors au nominatif. لَاتَ ne s'emploie qu'avec un mot de temps, à l'accusatif. Enfin, le prédicat nié reçoit volontiers un بِـ d'insistance : لَيْسَ زَيْدٌ بِغَائِبٍ ; il est alors au génitif en apparence, mais le sens ne change pas.",
    forme: [
      { nom: "لَيْسَ (le modèle)", modele: "لَيْسَ + sujet (nominatif) + prédicat (accusatif)", exemple: "[a:لَيْسَ] [s:زَيْدٌ] [c:غَائِبًا]" },
      { nom: "مَا", modele: "مَا + sujet (nominatif) + prédicat (accusatif), sans إِلَّا ni إِنْ", exemple: "[a:مَا] [s:الطَّالِبُ] [c:غَائِبًا]" },
      { nom: "لَا", modele: "لَا + sujet indéfini (nominatif) + prédicat indéfini (accusatif)", exemple: "[a:لَا] [s:شَيْءٌ] [c:دَائِمًا]" },
      { nom: "إِنْ", modele: "إِنْ + sujet + إِلَّا + prédicat (nominatif)", exemple: "[a:إِنْ] [s:أَنَا] إِلَّا [c:طَالِبٌ]" },
      { nom: "لَاتَ", modele: "لَاتَ + mot de temps à l'accusatif (l'autre terme est sous-entendu)", exemple: "[a:لَاتَ] [c:سَاعَةَ] نَدَمٍ" },
      { nom: "بِـ ajouté", modele: "لَيْسَ ou مَا + sujet + بِ + prédicat au génitif", exemple: "[a:لَيْسَ] [s:زَيْدٌ] [k:بِ][c:غَائِبٍ]" },
    ],
    usages: [
      { quand: "Nier avec مَا", en: "[a:مَا] [s:الطِّفْلُ] [c:نَائِمًا].", fr: "L'enfant n'est pas endormi." },
      { quand: "Nier avec لَا", en: "[a:لَا] [s:رَجُلٌ] [c:حَاضِرًا].", fr: "Aucun homme n'est présent." },
      { quand: "إِلَّا coupe l'action de مَا", en: "[a:مَا] [s:الْوَلَدُ] إِلَّا [c:طَالِبٌ].", fr: "Le garçon n'est qu'un étudiant." },
      { quand: "إِنْ avec إِلَّا", en: "[a:إِنْ] [s:هُوَ] إِلَّا [c:طَالِبٌ].", fr: "Il n'est qu'un étudiant." },
      { quand: "Insister avec بِـ", en: "[a:مَا] [s:الْجَوُّ] [k:بِ][c:جَمِيلٍ].", fr: "Le temps n'est vraiment pas beau." },
      { quand: "Un mot de temps avec لَاتَ", en: "[a:لَاتَ] [c:سَاعَةَ] نَدَمٍ.", fr: "Il n'est plus temps de regretter." },
    ],
    francais:
      "Le français nie avec « ne… pas » sans que cela change la forme du reste de la phrase. L'arabe, lui, change le cas du prédicat : accusatif après لَيْسَ et ses cousines. Les trois pièges des francophones : appliquer l'accusatif même quand إِلَّا s'est glissé dans la phrase, oublier que لَا et لَاتَ sont rares et littéraires, et croire que le بِـ ajouté change le sens ou veut dire « avec ».",
    pieges: [
      { faux: "[x:مَا الْوَلَدُ إِلَّا طَالِبًا]", juste: "[a:مَا] [s:الْوَلَدُ] إِلَّا [c:طَالِبٌ]", pourquoi: "إِلَّا coupe l'action de مَا : le prédicat reste au nominatif." },
      { faux: "[x:مَا غَائِبًا الطَّالِبُ]", juste: "[a:مَا] [s:الطَّالِبُ] [c:غَائِبًا]", pourquoi: "Pour que مَا agisse comme لَيْسَ, le sujet doit précéder le prédicat." },
      { faux: "[x:لَيْسَ الْوَلَدُ غَائِبٍ]", juste: "[a:لَيْسَ] [s:الْوَلَدُ] [k:بِ][c:غَائِبٍ]", pourquoi: "Un prédicat au génitif exige son بِـ." },
    ],
    retenir: "مَا, لَا, إِنْ et لَاتَ peuvent agir comme لَيْسَ (sujet nominatif, prédicat accusatif) si rien ne s'interpose ; avec إِلَّا, le prédicat reste au nominatif ; بِـ ajouté insiste sans rien changer au sens.",
  },

  "ar-ishtighal": {
    regle:
      "Quand un nom est placé en tête et que le verbe qui suit est « occupé » par un pronom qui le reprend, on parle d'الِاشْتِغَالُ : الْكِتَابَ قَرَأْتُهُ (le livre, je l'ai lu). Le nom peut rester au nominatif (الْكِتَابُ قَرَأْتُهُ : il est alors le thème de la phrase) ou passer à l'accusatif, comme si un verbe sous-entendu le gouvernait (قَرَأْتُ الْكِتَابَ قَرَأْتُهُ). Le pronom peut aussi être attaché à une préposition (زَيْدًا مَرَرْتُ بِهِ). Le nominatif est toujours possible ; l'accusatif est obligatoire après les particules qui appellent un verbe : إِنْ et إِذَا de condition, هَلْ ; il est préféré après أَ, مَا, لَا, un ordre et une interdiction. Sans pronom de reprise, il n'y a pas d'اشتغال : ce n'est qu'un complément avancé.",
    forme: [
      { nom: "Nominatif", modele: "nom (nominatif) + verbe + pronom de reprise", exemple: "[n:الْكِتَابُ] [v:قَرَأْتُ][o:هُ]" },
      { nom: "Accusatif", modele: "nom (accusatif) + verbe + pronom de reprise", exemple: "[n:الْكِتَابَ] [v:قَرَأْتُ][o:هُ]" },
      { nom: "Accusatif obligatoire", modele: "particule de condition ou هَلْ + nom (accusatif) + verbe + pronom", exemple: "[a:إِنْ] [n:خَالِدًا] [v:رَأَيْتَ][o:هُ] فَسَلِّمْ عَلَيْهِ" },
      { nom: "Accusatif préféré", modele: "أَ, مَا, لَا, ordre ou interdiction + nom (accusatif)", exemple: "[n:الدَّرْسَ] [v:اقْرَأْ][o:هُ]" },
      { nom: "Pronom après préposition", modele: "nom + verbe + préposition + pronom", exemple: "[n:زَيْدًا] [v:مَرَرْتُ] [k:بِ][o:هِ]" },
    ],
    usages: [
      { quand: "Mettre en tête ce dont on parle", en: "[n:الرِّسَالَةَ] [v:كَتَبْتُ][o:هَا].", fr: "La lettre, je l'ai écrite." },
      { quand: "Condition", en: "[a:إِذَا] [n:الْكِتَابَ] [v:وَجَدْتَ][o:هُ] فَاقْرَأْهُ.", fr: "Quand tu trouves le livre, lis-le." },
      { quand: "Question", en: "[a:أَ][n:مُحَمَّدًا] [v:رَأَيْتَ][o:هُ]؟", fr: "As-tu vu Muhammad ?" },
      { quand: "Ordre", en: "[n:الدَّرْسَ] [v:اقْرَأْ][o:هُ].", fr: "Cette leçon, lis-la." },
      { quand: "Pronom après une préposition", en: "[n:زَيْدًا] [v:مَرَرْتُ] [k:بِ][o:هِ].", fr: "Quant à Zayd, je l'ai croisé." },
    ],
    francais:
      "Le français fait exactement la même chose à l'oral : « Ce livre, je l'ai lu ». L'arabe, lui, en tire une conséquence grammaticale : le nom peut être au nominatif (c'est le thème) ou à l'accusatif (c'est un objet que le verbe sous-entendu gouverne). Le piège est d'oublier que sans le pronom de reprise, la phrase n'est plus un اشتغال, et que l'accusatif devient obligatoire après la condition.",
    pieges: [
      { faux: "[x:إِنْ خَالِدٌ رَأَيْتَهُ فَسَلِّمْ عَلَيْهِ]", juste: "[a:إِنْ] [n:خَالِدًا] [v:رَأَيْتَ][o:هُ] فَسَلِّمْ عَلَيْهِ", pourquoi: "Après إِنْ de condition, le nom en tête est obligatoirement à l'accusatif." },
      { faux: "[x:الْكِتَابَ قَرَأْتُهَا]", juste: "[n:الْكِتَابَ] [v:قَرَأْتُ][o:هُ]", pourquoi: "Le pronom de reprise s'accorde avec le nom repris : « livre » est masculin." },
    ],
    retenir: "Un nom en tête repris par un pronom : nominatif toujours possible, accusatif obligatoire après إِنْ, إِذَا et هَلْ, préféré après أَ, مَا, لَا, un ordre ou une interdiction.",
  },

  "ar-tahdhir-ighra": {
    regle:
      "Trois tournures à l'accusatif sont portées par un verbe sous-entendu. La mise en garde (التَّحْذِيرُ) attire l'attention sur un danger : إِيَّاكَ وَالْكَذِبَ (garde-toi du mensonge), ou الْأَسَدَ الْأَسَدَ (le nom répété). Le verbe sous-entendu est اِحْذَرْ. On peut aussi dire إِيَّاكَ أَنْ تَتَأَخَّرَ ou إِيَّاكَ مِنَ الْكَسَلِ. L'encouragement (الْإِغْرَاءُ) pousse à s'attacher à quelque chose de bon : الصِّدْقَ الصِّدْقَ (attache-toi à la sincérité), le verbe sous-entendu étant اِلْزَمْ ; on dit aussi عَلَيْكَ بِالصِّدْقِ. La spécification (الِاخْتِصَاصُ) précise de qui on parle : après un pronom (نَحْنُ, أَنَا, أَنْتُمْ), un nom à l'accusatif, avec un verbe sous-entendu comme أَخُصُّ (je précise).",
    forme: [
      { nom: "Mise en garde avec إِيَّا", modele: "إِيَّا + pronom + وَ + nom (accusatif)", exemple: "[o:إِيَّاكَ] [k:وَ][n:الْكَذِبَ]" },
      { nom: "Mise en garde par répétition", modele: "nom (accusatif) répété", exemple: "[n:الْأَسَدَ] [n:الْأَسَدَ]" },
      { nom: "Mise en garde avec أَنْ", modele: "إِيَّا + pronom + أَنْ + subjonctif", exemple: "[o:إِيَّاكَ] [a:أَنْ] [v:تَتَأَخَّرَ]" },
      { nom: "Encouragement", modele: "nom (accusatif) répété ou coordonné", exemple: "[n:الصِّدْقَ] [n:الصِّدْقَ]" },
      { nom: "Spécification", modele: "pronom + nom (accusatif) + suite de la phrase", exemple: "[o:نَحْنُ] [n:الْعَرَبَ] [v:نُكْرِمُ] الضَّيْفَ" },
    ],
    usages: [
      { quand: "Mettre en garde contre un défaut", en: "[o:إِيَّاكَ] [k:وَ][n:الْكَسَلَ].", fr: "Garde-toi de la paresse !" },
      { quand: "Alerter d'un danger", en: "[n:النَّارَ] [n:النَّارَ]!", fr: "Attention au feu !" },
      { quand: "S'adresser à plusieurs", en: "[o:إِيَّاكُمْ] [k:وَ][n:الْغِشَّ].", fr: "Gardez-vous de la tricherie !" },
      { quand: "Encourager", en: "[n:الصَّبْرَ] [k:وَ][n:الْعَمَلَ]!", fr: "De la patience et du travail !" },
      { quand: "Préciser de qui on parle", en: "[o:نَحْنُ] [n:الطُّلَّابَ] [v:نُحِبُّ] الْعِلْمَ.", fr: "Nous, les étudiants, aimons le savoir." },
    ],
    francais:
      "Le français emploie l'impératif (« Attention au lion ! », « Courage ! ») ou une interjection. L'arabe garde seulement le nom, à l'accusatif : le verbe est devenu inutile. La spécification, elle, ressemble à « nous autres étudiants » : le nom explicatif est à l'accusatif et ne joue aucun rôle de sujet. Le piège est de mettre ce nom au nominatif, comme s'il était sujet.",
    pieges: [
      { faux: "[x:إِيَّاكَ الْكَذِبَ]", juste: "[o:إِيَّاكَ] [k:وَ][n:الْكَذِبَ]", pourquoi: "Après إِيَّاكَ, le nom s'ajoute avec وَ (ou avec مِنْ : إِيَّاكَ مِنَ الْكَذِبِ)." },
      { faux: "[x:نَحْنُ الْعَرَبُ نُكْرِمُ الضَّيْفَ]", juste: "[o:نَحْنُ] [n:الْعَرَبَ] [v:نُكْرِمُ] الضَّيْفَ", pourquoi: "Dans la spécification, le nom explicatif est à l'accusatif. Au nominatif, ce serait un autre tour : le nom deviendrait l'attribut de نَحْنُ ou une apposition, et non plus une précision introduite par un verbe sous-entendu." },
      { faux: "[x:الْأَسَدُ الْأَسَدُ]", juste: "[n:الْأَسَدَ] [n:الْأَسَدَ]", pourquoi: "Le nom d'alerte est à l'accusatif, car un verbe est sous-entendu." },
    ],
    retenir: "Un nom à l'accusatif sans verbe, seul, répété ou après إِيَّاكَ ou après un pronom, signale une mise en garde, un encouragement ou une spécification.",
  },
};
