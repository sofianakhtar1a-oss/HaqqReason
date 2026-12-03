import type { Ajout } from "../types";

/*
 * Le Polyglotte, arabe : leçons de grammaire ajoutées aux niveaux du palier « c ».
 * Chacune prend place juste après la leçon qu'elle prolonge (« apres »), sans rien retirer.
 */
export const AR_GRAMMAIRE_PLUS_C: Ajout[] = [
  /* ===================== C1 ===================== */
  {
    apres: "ar-cinq-noms",
    lecon: {
      id: "ar-signes-secondaires",
      niveau: "C1",
      titre: "Le bal des déguisements",
      notion: "Les signes secondaires de l'iʿrāb (الْعَلَامَاتُ الْفَرْعِيَّةُ)",
      heros: "🎭",
      declic: {
        scene: "🎭 🔤 🔍",
        image: "La damma, la fatha et la kasra sont le costume de tous les jours ; six familles de mots se déguisent (une lettre, une kasra à la place d'une fatha, un nûn qui tombe), mais l'acteur dessous est toujours le même : le rôle dans la phrase.",
        sens: "Les signes principaux de l'iʿrāb sont la damma, la fatha, la kasra et le soukoun. Les signes secondaires les remplacent pour le duel (ـَانِ / ـَيْنِ), le pluriel masculin sain (ـُونَ / ـِينَ), le pluriel féminin sain (la kasra à l'accusatif), les diptotes (la fatha au génitif) et les cinq noms (ـُو ـَا ـِي). Côté verbes, les cinq verbes perdent leur nûn et les verbes à finale faible perdent leur lettre faible. Reconnaître la famille du mot, c'est ne plus se tromper.",
      },
      demo: {
        legende: {
          v: "le verbe",
          n: "le mot (son radical)",
          t: "le signe secondaire : la lettre ou la voyelle qui porte le cas",
          a: "la particule qui commande le verbe",
        },
        etapes: [
          { p: "[v:جَاءَ] [n:الْمُعَلِّمَ][t:انِ].", n: "Les deux enseignants sont venus. Le duel au nominatif se termine par ـَانِ ; le verbe placé avant reste au singulier." },
          { p: "[v:رَأَيْتُ] [n:الْمُعَلِّمَ][t:يْنِ].", n: "J'ai vu les deux enseignants. À l'accusatif, comme au génitif, le duel se termine par ـَيْنِ." },
          { p: "[v:جَاءَ] [n:الْمُعَلِّمُ][t:ونَ].", n: "Les enseignants sont venus : pluriel masculin sain au nominatif, ـُونَ. À l'accusatif et au génitif, ـِينَ (رَأَيْتُ الْمُعَلِّمِينَ)." },
          { p: "[v:رَأَيْتُ] [n:مُعَلِّمَ][t:اتٍ].", n: "J'ai vu des enseignantes. Le pluriel féminin sain fait ـَاتٌ au nominatif ; à l'accusatif, la kasra remplace la fatha : ـَاتٍ." },
          { p: "[v:مَرَرْتُ] بِ[n:مَسَاجِ][t:دَ] كَثِيرَةٍ.", n: "Je suis passé devant de nombreuses mosquées. مَسَاجِدُ est un diptote : pas de tanwîn, et au génitif la fatha remplace la kasra." },
          { p: "[a:لَنْ] [v:يَكْتُبُ][t:وا] الدَّرْسَ.", n: "Ils n'écriront pas la leçon. يَكْتُبُونَ fait partie des cinq verbes : après لَنْ (et après لَمْ), le nûn tombe et un alif muet s'ajoute." },
        ],
      },
      defi: [
        { q: "Quel est le duel de كِتَابٌ au nominatif ?", o: ["كِتَابَانِ", "كِتَابَيْنِ", "كُتُبٌ"], i: "Le duel au nominatif se termine par ـَانِ.", e: "كِتَابَانِ : ـَانِ au nominatif, ـَيْنِ à l'accusatif et au génitif." },
        { q: "« J'ai vu les deux élèves » : رَأَيْتُ ___", o: ["الطَّالِبَيْنِ", "الطَّالِبَانِ", "الطَّالِبِينَ"], i: "Complément d'objet : accusatif. Et ce sont deux élèves.", e: "Duel à l'accusatif : ـَيْنِ. الطَّالِبِينَ serait un pluriel (plus de deux)." },
        { q: "« J'ai vu des enseignantes » : رَأَيْتُ ___", o: ["مُعَلِّمَاتٍ", "مُعَلِّمَاتٌ", "مُعَلِّمَاتَ"], i: "Le pluriel féminin sain n'a pas de fatha à l'accusatif.", e: "À l'accusatif, la kasra (avec tanwîn) remplace la fatha : مُعَلِّمَاتٍ." },
        { q: "« Je suis allé vers des écoles » : ذَهَبْتُ إِلَى ___", o: ["مَدَارِسَ", "مَدَارِسٍ", "مَدَارِسُ"], i: "مَدَارِسُ est un diptote : pas de tanwîn.", e: "Diptote : pas de tanwîn, et la fatha remplace la kasra du génitif." },
        { q: "« Les élèves n'écriront pas » : لَنْ ___ الدَّرْسَ.", o: ["يَكْتُبُوا", "يَكْتُبُونَ", "يَكْتُبَا"], i: "Après لَنْ, le nûn des cinq verbes tombe.", e: "يَكْتُبُوا : le nûn tombe, l'alif muet s'ajoute. يَكْتُبَا serait un duel." },
        { q: "« Il n'a pas marché » : لَمْ ___ أَمْسِ.", o: ["يَمْشِ", "يَمْشِي", "يَمْشِيَ"], i: "À l'apocopé, la lettre faible finale tombe.", e: "لَمْ يَمْشِ : la lettre faible ي tombe à l'apocopé." },
        { q: "« Il n'appellera personne » : لَنْ ___ أَحَدًا. (verbe يَدْعُو)", o: ["يَدْعُوَ", "يَدْعُو", "يَدْعُ"], i: "Au subjonctif, le و garde sa place et prend la fatha.", e: "Subjonctif : la fatha apparaît sur le و (لَنْ يَدْعُوَ). L'apocopé, lui, le supprime." },
        { q: "Touche le verbe dont le nûn du duel est tombé.", p: "لَمْ *يَكْتُبَا الدَّرْسَ بَلْ يَلْعَبَانِ.", i: "Cherche le verbe qui suit لَمْ.", e: "لَمْ يَكْتُبَا : le nûn de يَكْتُبَانِ tombe à l'apocopé. يَلْعَبَانِ, sans particule, le garde." },
      ],
      secret: {
        titre: "D'abord la famille, ensuite le signe",
        texte: "Avant de choisir une désinence, demande-toi dans quelle famille est le mot. Duel : ـَانِ puis ـَيْنِ. Pluriel masculin sain : ـُونَ puis ـِينَ. Pluriel féminin sain : une seule forme, mais l'accusatif prend la kasra. Diptote : jamais de tanwîn, et le génitif prend la fatha. Cinq noms : ـُو ـَا ـِي. Verbes : le nûn des cinq verbes tombe après لَنْ et لَمْ ; la lettre faible finale tombe à l'apocopé ; au subjonctif, le و et le ي reçoivent la fatha.",
        formule: "كِتَابَانِ / كِتَابَيْنِ · مُعَلِّمُونَ / مُعَلِّمِينَ · مُعَلِّمَاتٍ · مَسَاجِدَ · لَمْ يَكْتُبُوا",
      },
    },
  },
  {
    apres: "ar-signes-secondaires",
    lecon: {
      id: "ar-idafa-avancee",
      niveau: "C1",
      titre: "Le train des annexions",
      notion: "L'annexion plus loin : verbale, en chaîne, كُلٌّ، بَعْضٌ، غَيْرٌ، مِثْلٌ، نَفْسٌ",
      heros: "🚂",
      declic: {
        scene: "🚂 🚃 🚃 🚃",
        image: "Une annexion en chaîne est un train : la locomotive (le premier mot) change de costume selon son travail dans la phrase, et tous les wagons derrière elle sont tirés au génitif.",
        sens: "Dans بَابُ بَيْتِ الْمُدِيرِ (la porte de la maison du directeur), seul le premier mot porte le cas de sa fonction ; les autres sont au génitif, et seul le dernier peut porter الْـ. L'arabe sait aussi annexer un adjectif à son complément (حَسَنُ الْوَجْهِ : beau de visage) et possède des mots qui s'annexent toujours : كُلٌّ, بَعْضٌ, غَيْرٌ, مِثْلٌ, نَفْسٌ.",
      },
      demo: {
        legende: {
          v: "le verbe",
          n: "le premier terme (la locomotive)",
          c: "les noms annexés, au génitif",
          j: "l'adjectif",
        },
        etapes: [
          { p: "هَذَا رَجُلٌ [j:حَسَنُ] [c:الْوَجْهِ].", n: "C'est un homme beau de visage. Annexion « verbale » : un adjectif annexé à son complément. Il perd son tanwîn, mais le groupe reste indéfini : il qualifie bien رَجُلٌ." },
          { p: "[v:رَأَيْتُ] رَجُلًا [j:كَثِيرَ] [c:الْكَلَامِ].", n: "J'ai vu un grand parleur. L'adjectif annexé suit le cas du nom qu'il qualifie : ici l'accusatif." },
          { p: "[v:فَتَحْتُ] [n:بَابَ] [c:بَيْتِ] [c:الْمُدِيرِ].", n: "J'ai ouvert la porte de la maison du directeur. بَابَ est complément d'objet (accusatif) ; بَيْتِ et الْمُدِيرِ sont au génitif ; seul le dernier a الْـ." },
          { p: "[n:كُلُّ] [c:طَالِبٍ] مُجْتَهِدٌ.", n: "Chaque élève est travailleur : كُلُّ + nom indéfini singulier = chaque. Avec un défini (كُلُّ الطُّلَّابِ), le sens est « tous »." },
          { p: "[n:بَعْضُ] [c:الطُّلَّابِ] دَرَسُوا فِي [n:نَفْسِ] [c:الْمَدْرَسَةِ].", n: "Certains élèves ont étudié dans la même école. بَعْضُ (une partie de) et نَفْسِ (le même) s'annexent à un nom défini." },
          { p: "[v:قَرَأْتُ] [n:كِتَابَ] [c:الْمُعَلِّمِ] [j:الْجَدِيدَ].", n: "J'ai lu le nouveau livre du maître. L'adjectif est à l'accusatif comme كِتَابَ : c'est le livre qui est nouveau. Avec الْجَدِيدِ (génitif), ce serait le maître." },
        ],
      },
      defi: [
        { q: "« J'ai vu un homme beau de visage » : رَأَيْتُ رَجُلًا ___ الْوَجْهِ.", o: ["حَسَنَ", "حَسَنٌ", "حَسَنِ"], i: "L'adjectif annexé suit le cas de رَجُلًا.", e: "رَجُلًا est à l'accusatif, donc حَسَنَ." },
        { q: "Quel groupe veut dire « la porte de la maison du directeur » ?", o: ["بَابُ بَيْتِ الْمُدِيرِ", "الْبَابُ الْبَيْتِ الْمُدِيرِ", "بَابُ الْبَيْتِ الْمُدِيرِ"], i: "Seul le dernier mot de la chaîne porte الْـ.", e: "Le premier terme est nu, le suivant est au génitif sans article, et seul الْمُدِيرِ en porte un." },
        { q: "Pourquoi ne dit-on pas الْبَابُ بَيْتِ الْمُدِيرِ ?", o: ["Le premier terme d'une annexion ne prend jamais الْـ", "Parce que بَيْتِ est au nominatif", "Parce que الْمُدِيرِ est indéfini"], i: "Regarde le premier mot.", e: "Le premier terme est défini par ce qui le suit : il n'a ni article ni tanwîn." },
        { q: "« Chaque élève est présent » : كُلُّ ___ حَاضِرٌ.", o: ["طَالِبٍ", "طَالِبٌ", "طَالِبًا"], i: "كُلُّ est annexé : le mot suivant est au génitif.", e: "كُلُّ طَالِبٍ : nom indéfini singulier au génitif." },
        { q: "« C'est une chose impossible » : هَذَا أَمْرٌ ___ مُمْكِنٍ.", o: ["غَيْرُ", "غَيْرِ", "غَيْرَ"], i: "غَيْرُ prend le cas du nom qu'il qualifie : أَمْرٌ est au nominatif.", e: "غَيْرُ مُمْكِنٍ : غَيْرُ suit أَمْرٌ (nominatif), et مُمْكِنٍ est au génitif." },
        { q: "« J'ai voyagé le même jour » : سَافَرْتُ فِي ___ الْيَوْمِ.", o: ["نَفْسِ", "نَفْسُ", "نَفْسَ"], i: "Après la préposition فِي, génitif.", e: "فِي نَفْسِ الْيَوْمِ : نَفْسِ est au génitif après فِي." },
        { q: "« Il est comme son frère » : هُوَ ___ أَخِيهِ.", o: ["مِثْلُ", "مِثْلَ", "مِثْلِ"], i: "هُوَ مِثْلُ... : c'est le prédicat, donc nominatif.", e: "Prédicat de هُوَ : nominatif ; أَخِيهِ est au génitif." },
        { q: "Touche l'adjectif qui qualifie « le directeur » (et non « la porte »).", p: "رَأَيْتُ بَابَ الْمُدِيرِ *الْجَدِيدِ.", i: "Regarde sa voyelle finale : à quel mot correspond-elle ?", e: "الْجَدِيدِ est au génitif comme الْمُدِيرِ : c'est le directeur qui est nouveau." },
      ],
      secret: {
        titre: "Le premier terme est nu",
        texte: "Dans toute chaîne d'annexion, le premier mot est « nu » : ni tanwîn, ni الْـ ; il prend le cas de sa fonction. Tous les suivants sont au génitif et seul le dernier peut porter الْـ. Pour l'adjectif d'une chaîne, regarde sa voyelle finale : elle te dit quel nom il qualifie.",
        formule: "بَابُ بَيْتِ الْمُدِيرِ · حَسَنُ الْوَجْهِ · كُلُّ طَالِبٍ · غَيْرُ مُمْكِنٍ",
      },
    },
  },
  {
    apres: "ar-exception",
    lecon: {
      id: "ar-hasr",
      niveau: "C1",
      titre: "Le tamis qui ne garde qu'un grain",
      notion: "La restriction (الْحَصْرُ) : إِنَّمَا، مَا… إِلَّا، لَيْسَ… إِلَّا، لَا… إِلَّا",
      heros: "🎯",
      declic: {
        scene: "🫗 🌾 🎯",
        image: "Restreindre, c'est passer la phrase au tamis : tout s'écoule, et un seul grain reste dans la main.",
        sens: "Pour dire « ne… que », l'arabe a plusieurs tamis. إِنَّمَا garde le dernier mot de la phrase (إِنَّمَا أَنَا طَالِبٌ : je ne suis qu'un étudiant). Avec مَا… إِلَّا, لَيْسَ… إِلَّا et لَا… إِلَّا, le grain retenu est le mot placé après إِلَّا. Et sans aucune particule, placer un mot en tête de phrase suffit à le mettre en relief.",
      },
      demo: {
        legende: {
          a: "la particule qui ouvre la restriction",
          k: "إِلَّا : le tamis",
          c: "le mot retenu",
          v: "le verbe",
        },
        etapes: [
          { p: "[a:إِنَّمَا] أَنَا [c:طَالِبٌ].", n: "Je ne suis qu'un étudiant. إِنَّمَا ne gouverne plus rien : le nom qui suit reste au nominatif." },
          { p: "[a:إِنَّمَا] [v:يَنْجَحُ] [c:الْمُجْتَهِدُ].", n: "Seul l'élève sérieux réussit. Le mot retenu est le dernier de la phrase." },
          { p: "[a:مَا] [v:نَجَحَ] [k:إِلَّا] [c:الْمُجْتَهِدُ].", n: "Seul l'élève sérieux a réussi. Phrase négative incomplète : le mot retenu a le cas de sa fonction (ici sujet, nominatif), comme dans l'exception." },
          { p: "[a:لَيْسَ] هَذَا [k:إِلَّا] [c:مِثَالًا].", n: "Ce n'est qu'un exemple. Après لَيْسَ, le prédicat reste à l'accusatif, même après إِلَّا." },
          { p: "[a:لَا] [v:تَقُلْ] [k:إِلَّا] [c:خَيْرًا].", n: "Ne dis que du bien. خَيْرًا est le complément d'objet : accusatif." },
          { p: "[c:بِالْقَلَمِ] [v:أَكْتُبُ].", n: "C'est avec le stylo que j'écris. Sans particule, le complément en tête est mis en relief." },
        ],
      },
      defi: [
        { q: "Quelle phrase veut dire « Seul l'élève sérieux réussit » ?", o: ["إِنَّمَا يَنْجَحُ الطَّالِبُ الْمُجْتَهِدُ", "إِنَّ يَنْجَحُ الطَّالِبُ الْمُجْتَهِدُ", "مَا يَنْجَحُ الطَّالِبُ الْمُجْتَهِدُ"], i: "Cherche le mot qui veut dire « ne… que » et qui s'écrit en un seul mot.", e: "إِنَّمَا = « ne… que ». مَا sans إِلَّا serait une simple négation." },
        { q: "« Seul Omar est venu » : مَا حَضَرَ إِلَّا ___", o: ["عُمَرُ", "عُمَرَ", "عُمَرٍ"], i: "Le mot retenu est le sujet de حَضَرَ.", e: "Négative incomplète : le mot retenu prend le cas de sa fonction, ici le nominatif." },
        { q: "« Je n'ai lu qu'un livre » : مَا قَرَأْتُ إِلَّا ___ وَاحِدًا.", o: ["كِتَابًا", "كِتَابٌ", "كِتَابٍ"], i: "Le mot retenu est le complément d'objet.", e: "Complément d'objet : accusatif." },
        { q: "« Ce n'est qu'un exemple » : لَيْسَ هَذَا إِلَّا ___", o: ["مِثَالًا", "مِثَالٍ", "مِثَالَ"], i: "Le prédicat de لَيْسَ est à l'accusatif.", e: "مِثَالًا : prédicat de لَيْسَ, accusatif avec tanwîn." },
        { q: "Quelle phrase ne restreint PAS (elle affirme seulement) ?", o: ["إِنَّ هَذَا مِثَالٌ", "إِنَّمَا هَذَا مِثَالٌ", "مَا هَذَا إِلَّا مِثَالٌ"], i: "Deux phrases contiennent un vrai tamis.", e: "إِنَّ renforce seulement ; إِنَّمَا et مَا… إِلَّا restreignent." },
        { q: "Touche le seul mot retenu.", p: "مَا نَجَحَ إِلَّا *الْمُجْتَهِدُ.", i: "Il suit إِلَّا.", e: "الْمُجْتَهِدُ : le grain qui reste dans le tamis." },
        { q: "« Ne dis que du bien » : لَا تَقُلْ إِلَّا ___", o: ["خَيْرًا", "خَيْرٌ", "خَيْرٍ"], i: "Le mot retenu est l'objet de تَقُلْ.", e: "Complément d'objet : accusatif." },
        { q: "Quelle phrase met « avec le stylo » en relief ?", o: ["بِالْقَلَمِ أَكْتُبُ", "أَكْتُبُ بِالْقَلَمِ", "أَنَا أَكْتُبُ بِالْقَلَمِ"], i: "Le mot à souligner passe en premier.", e: "Le complément en tête est mis en valeur." },
      ],
      secret: {
        titre: "Qui reste dans le tamis ?",
        texte: "Demande-toi toujours : quel est le grain retenu ? Avec مَا… إِلَّا et لَا… إِلَّا, c'est le mot juste après إِلَّا, et il prend le cas de sa fonction. Après لَيْسَ… إِلَّا, le prédicat reste à l'accusatif. Avec إِنَّمَا, c'est le dernier mot, et on n'ajoute jamais إِلَّا. Sans particule, un mot placé en tête est simplement mis en relief.",
        formule: "إِنَّمَا يَنْجَحُ الْمُجْتَهِدُ · مَا نَجَحَ إِلَّا الْمُجْتَهِدُ · لَيْسَ هَذَا إِلَّا مِثَالًا",
      },
    },
  },
  {
    apres: "ar-hasr",
    lecon: {
      id: "ar-sens-de-ma",
      niveau: "C1",
      titre: "Le mot aux six visages",
      notion: "Les sens de مَا : négation, relatif, question, exclamation, maṣdar, après une préposition",
      heros: "🪞",
      declic: {
        scene: "🪞 🎭 ❓",
        image: "مَا est un acteur à six masques : le même petit mot, et pourtant il nie, relie, interroge, s'étonne, résume. Il faut regarder ce qui l'entoure pour savoir quel masque il porte.",
        sens: "Devant un verbe, مَا peut nier (مَا ذَهَبْتُ : je ne suis pas allé), relier (فَهِمْتُ مَا قُلْتَهُ : j'ai compris ce que tu as dit) ou former un maṣdar (أَعْجَبَنِي مَا فَعَلْتَ : ce que tu as fait m'a plu). En tête de phrase devant un nom, il interroge (مَا هَذَا ؟). Devant أَفْعَلَ, il s'exclame (مَا أَجْمَلَ السَّمَاءَ !). Et après une préposition, il se soude : مِنْ + مَا = مِمَّا, عَنْ + مَا = عَمَّا, بِ + مَا = بِمَا.",
      },
      demo: {
        legende: {
          a: "مَا et son sens du moment",
          v: "le verbe",
          n: "le nom",
          k: "la préposition soudée à مَا",
        },
        etapes: [
          { p: "[a:مَا] [v:ذَهَبْتُ] إِلَى السُّوقِ.", n: "Négation : je ne suis pas allé au marché. مَا + accompli nie le passé." },
          { p: "[v:فَهِمْتُ] [a:مَا] [v:قُلْتَهُ].", n: "Relatif : j'ai compris ce que tu as dit. مَا veut dire « ce que » et il est repris par le pronom هُ." },
          { p: "[a:مَا] [n:هَذَا]؟", n: "Question : qu'est-ce que c'est ? مَا ouvre la phrase, devant un nom ou un démonstratif." },
          { p: "[a:مَا] [v:أَجْمَلَ] [n:السَّمَاءَ]!", n: "Exclamation : que le ciel est beau ! أَجْمَلَ est à la fatha et la chose admirée est à l'accusatif." },
          { p: "[v:أَعْجَبَنِي] [a:مَا] [v:فَعَلْتَ].", n: "Maṣdar : ce que tu as fait m'a plu. مَا + verbe équivaut à un nom d'action : « ton acte »." },
          { p: "[v:تَعَلَّمْتُ] [k:مِمَّا] [v:قَرَأْتُ].", n: "Après une préposition : j'ai appris de ce que j'ai lu. مِنْ + مَا s'écrit en un seul mot, avec une chadda." },
        ],
      },
      defi: [
        { q: "Dans مَا ذَهَبْتُ إِلَى السُّوقِ, que fait مَا ?", o: ["Il nie", "Il interroge", "Il relie (« ce que »)"], i: "Traduis la phrase : je suis allé au marché ?", e: "مَا + accompli = négation : je ne suis pas allé au marché." },
        { q: "Dans فَهِمْتُ مَا قُلْتَهُ, مَا veut dire…", o: ["ce que", "ne… pas", "quoi ?"], i: "Le pronom هُ reprend ce que مَا désigne.", e: "مَا relatif : « ce que » (ce que tu as dit)." },
        { q: "Que veut dire مَا هَذَا ؟", o: ["Qu'est-ce que c'est ?", "Ce n'est pas cela", "Ce que c'est"], i: "مَا ouvre la phrase, devant un démonstratif.", e: "Devant un nom ou un démonstratif en tête de phrase, مَا interroge." },
        { q: "Que veut dire مَا أَجْمَلَ الْبَحْرَ !", o: ["Que la mer est belle !", "La mer n'est pas belle", "Qu'est-ce qui est beau, la mer ?"], i: "أَجْمَلَ est suivi d'un accusatif et la phrase se termine par « ! ».", e: "مَا + أَفْعَلَ + accusatif = exclamation." },
        { q: "« Que la lune est belle ! » : مَا أَجْمَلَ ___ !", o: ["الْقَمَرَ", "الْقَمَرُ", "الْقَمَرِ"], i: "La chose admirée est à l'accusatif.", e: "Dans l'exclamation, ce qu'on admire est l'objet de أَجْمَلَ : accusatif." },
        { q: "Comment s'écrit « de ce que » (مِنْ + مَا relatif) ?", o: ["مِمَّا", "مِنْمَا", "مَمَّا"], i: "Le nûn s'assimile au mīm : il y a une chadda.", e: "مِنْ + مَا = مِمَّا." },
        { q: "« Je me suis réjoui de ce que tu as dit » : فَرِحْتُ ___ قُلْتَ.", o: ["بِمَا", "بِمَ", "بَمَا"], i: "Ici مَا relatif garde son alif.", e: "Le relatif garde l'alif : بِمَا. L'interrogatif le perd : بِمَ تُفَكِّرُ ؟ (à quoi penses-tu ?)." },
        { q: "Touche le mot interrogatif.", p: "هَذَا كِتَابٌ جَدِيدٌ، *مَا اسْمُهُ؟", i: "C'est le petit mot qui ouvre la question.", e: "مَا اسْمُهُ ؟ : quel est son nom ? مَا interroge." },
      ],
      secret: {
        titre: "Regarde ce qui suit مَا",
        texte: "Un verbe suit مَا : traduis par « ne… pas », « ce que » ou « le fait que » selon le sens. Un nom ou un démonstratif suit مَا en tête de phrase : question. Un أَفْعَلَ suivi d'un accusatif : exclamation. Après une préposition, le relatif garde son alif (بِمَا, مِمَّا, عَمَّا) alors que l'interrogatif le perd (بِمَ, لِمَ, عَمَّ).",
        formule: "مَا ذَهَبْتُ · مَا قُلْتَهُ · مَا هَذَا ؟ · مَا أَجْمَلَ · بِمَا / بِمَ",
      },
    },
  },
  /* ===================== C2 ===================== */
  {
    apres: "ar-la-absolue",
    lecon: {
      id: "ar-soeurs-de-laysa",
      niveau: "C2",
      titre: "Les cousines de لَيْسَ",
      notion: "Les particules qui font comme لَيْسَ (مَا، لَا، إِنْ، لَاتَ) et le بِـ ajouté au prédicat nié",
      heros: "👯",
      declic: {
        scene: "👯 🚫 👔",
        image: "لَيْسَ est une cheffe de famille : quand elle entre, le sujet reste au nominatif et le prédicat passe à l'accusatif. Ses cousines (مَا, لَا, إِنْ, لَاتَ) s'habillent comme elle, à condition que rien ne vienne les gêner.",
        sens: "لَيْسَ زَيْدٌ غَائِبًا : Zayd n'est pas absent. مَا peut faire pareil (مَا الطَّالِبُ غَائِبًا), à condition qu'aucun إِلَّا ne s'intercale et que le sujet vienne avant le prédicat. لَا agit ainsi avec deux noms indéfinis (لَا شَيْءٌ دَائِمًا), إِنْ est rare et presque toujours suivi de إِلَّا, et لَاتَ ne s'emploie qu'avec un mot de temps. Enfin, le prédicat nié reçoit souvent un بِـ d'insistance : لَيْسَ زَيْدٌ بِغَائِبٍ.",
      },
      demo: {
        legende: {
          a: "la particule qui nie",
          s: "le sujet (nominatif)",
          c: "le prédicat",
          k: "le بِـ ajouté",
        },
        etapes: [
          { p: "[a:لَيْسَ] [s:زَيْدٌ] [c:غَائِبًا].", n: "Le modèle : Zayd n'est pas absent. Sujet au nominatif, prédicat à l'accusatif." },
          { p: "[a:مَا] [s:الطَّالِبُ] [c:غَائِبًا].", n: "مَا fait comme لَيْسَ : même sens, mêmes cas. C'est la façon la plus répandue." },
          { p: "[a:لَا] [s:شَيْءٌ] [c:دَائِمًا].", n: "Rien n'est éternel. لَا agit comme لَيْسَ sur deux noms indéfinis (tournure littéraire)." },
          { p: "[a:مَا] [s:الطَّالِبُ] إِلَّا [c:غَائِبٌ].", n: "Il n'est qu'absent. Dès qu'إِلَّا s'intercale, مَا ne gouverne plus : le prédicat reste au nominatif." },
          { p: "[a:لَاتَ] [c:سَاعَةَ] نَدَمٍ.", n: "Il n'est plus temps de regretter. لَاتَ ne s'emploie qu'avec un mot de temps (سَاعَةَ, حِينَ, أَوَانَ), à l'accusatif ; l'autre terme est sous-entendu." },
          { p: "[a:لَيْسَ] [s:زَيْدٌ] [k:بِ][c:غَائِبٍ].", n: "Zayd n'est certainement pas absent. Le بِـ d'insistance met le prédicat au génitif en apparence ; le sens ne change pas." },
        ],
      },
      defi: [
        { q: "« Zayd n'est pas absent » : لَيْسَ زَيْدٌ ___", o: ["غَائِبًا", "غَائِبٌ", "غَائِبٍ"], i: "Après لَيْسَ, le prédicat est à l'accusatif.", e: "لَيْسَ : sujet nominatif, prédicat accusatif." },
        { q: "« L'enfant n'est pas endormi » : مَا الطِّفْلُ ___", o: ["نَائِمًا", "نَائِمٌ", "نَائِمٍ"], i: "مَا se comporte comme لَيْسَ.", e: "مَا الطِّفْلُ نَائِمًا : prédicat à l'accusatif, comme après لَيْسَ." },
        { q: "« Zayd n'est pas absent » avec بِـ : لَيْسَ زَيْدٌ ___", o: ["بِغَائِبٍ", "بِغَائِبًا", "بِغَائِبٌ"], i: "Après la préposition ajoutée, génitif.", e: "Le بِـ d'insistance gouverne le génitif : بِغَائِبٍ." },
        { q: "« Le garçon n'est qu'un étudiant » : مَا الْوَلَدُ إِلَّا ___", o: ["طَالِبٌ", "طَالِبٍ", "طَالِبَ"], i: "إِلَّا coupe l'action de مَا.", e: "Avec إِلَّا, مَا ne gouverne plus : le prédicat reste au nominatif." },
        { q: "Quelle particule ne nie PAS ?", o: ["إِنَّ", "مَا", "لَاتَ"], i: "L'une d'elles sert à renforcer.", e: "إِنَّ renforce ; مَا et لَاتَ nient." },
        { q: "Avec لَاتَ, on trouve seulement un mot…", o: ["de temps (حِينَ، سَاعَةَ)", "de lieu (بَيْتَ، سُوقَ)", "de personne (رَجُلَ، وَلَدَ)"], i: "Pense à « il n'est plus temps ».", e: "لَاتَ ne se dit qu'avec un mot de temps." },
        { q: "Quelle phrase est correcte avec لَا qui fait comme لَيْسَ ?", o: ["لَا رَجُلٌ حَاضِرًا", "لَا الرَّجُلُ حَاضِرًا", "لَا رَجُلًا حَاضِرًا"], i: "Les deux noms doivent être indéfinis ; le sujet reste au nominatif.", e: "لَا + sujet indéfini au nominatif + prédicat à l'accusatif." },
        { q: "Touche le prédicat qui garde son accusatif.", p: "مَا الطَّالِبُ *غَائِبًا، بَلْ هُوَ مَرِيضٌ.", i: "Il suit directement le sujet de مَا.", e: "غَائِبًا : prédicat de مَا, accusatif." },
      ],
      secret: {
        titre: "Rien entre la particule et le sujet",
        texte: "مَا ne fait comme لَيْسَ que si rien ne l'en empêche : le sujet vient avant le prédicat, aucun إِلَّا ne s'intercale, aucun إِنْ n'est ajouté. Sinon, le prédicat reste au nominatif. Quand tu vois un بِـ devant le prédicat, il le met en apparence au génitif, mais le sens est celui de لَيْسَ.",
        formule: "مَا زَيْدٌ غَائِبًا · مَا زَيْدٌ إِلَّا غَائِبٌ · لَيْسَ زَيْدٌ بِغَائِبٍ",
      },
    },
  },
  {
    apres: "ar-ordre-phrase",
    lecon: {
      id: "ar-ishtighal",
      niveau: "C2",
      titre: "L'invité resté à la porte",
      notion: "Le nom mis en tête et repris par un pronom (الِاشْتِغَالُ) : الْكِتَابَ قَرَأْتُهُ",
      heros: "🧲",
      declic: {
        scene: "🚪 📘 🤝",
        image: "Le nom placé en tête est un invité resté à la porte : le verbe est déjà occupé à tenir la main d'un pronom, alors c'est un verbe invisible qui accueille l'invité.",
        sens: "Dans الْكِتَابَ قَرَأْتُهُ (le livre, je l'ai lu), le nom est mis en tête et le verbe est « occupé » par le pronom هُ qui le reprend : c'est l'الِاشْتِغَالُ. Le nom peut rester au nominatif (الْكِتَابُ قَرَأْتُهُ : le livre est le thème de la phrase) ou passer à l'accusatif (comme si on disait : قَرَأْتُ الْكِتَابَ قَرَأْتُهُ). Après certaines particules, l'accusatif devient obligatoire.",
      },
      demo: {
        legende: {
          n: "le nom mis en tête",
          v: "le verbe",
          o: "le pronom de reprise",
          a: "la particule qui appelle un verbe",
          k: "la préposition",
        },
        etapes: [
          { p: "[n:الْكِتَابُ] [v:قَرَأْتُ][o:هُ].", n: "Le livre, je l'ai lu. Nominatif : الْكِتَابُ est le thème de la phrase, et قَرَأْتُهُ en est le commentaire." },
          { p: "[n:الْكِتَابَ] [v:قَرَأْتُ][o:هُ].", n: "Même sens, avec l'accusatif : un verbe sous-entendu gouverne le nom, et le verbe écrit reprend avec le pronom." },
          { p: "[a:إِنْ] [n:خَالِدًا] [v:رَأَيْتَ][o:هُ] فَسَلِّمْ عَلَيْهِ.", n: "Si tu vois Khalid, salue-le. Après une particule de condition, l'accusatif est obligatoire : elle attend un verbe." },
          { p: "[a:أَ][n:مُحَمَّدًا] [v:رَأَيْتَ][o:هُ]؟", n: "As-tu vu Muhammad ? Après la particule interrogative أَ, on préfère l'accusatif." },
          { p: "[n:زَيْدًا] [v:مَرَرْتُ] [k:بِ][o:هِ].", n: "Quant à Zayd, je l'ai croisé. Le pronom peut aussi être attaché à une préposition." },
          { p: "[n:الدَّرْسَ] [v:اقْرَأْ][o:هُ].", n: "Cette leçon, lis-la. Après un ordre, on préfère l'accusatif." },
        ],
      },
      defi: [
        { q: "Que veut dire الْكِتَابَ قَرَأْتُهُ ?", o: ["Le livre, je l'ai lu", "J'ai lu des livres", "Le livre m'a lu"], i: "Le pronom هُ reprend le livre.", e: "Nom en tête + verbe + pronom de reprise : « Le livre, je l'ai lu »." },
        { q: "Touche le mot qui contient le pronom de reprise.", p: "الرِّسَالَةَ *كَتَبْتُهَا.", i: "Le pronom est attaché au verbe.", e: "كَتَبْتُهَا : le verbe plus le pronom هَا qui reprend « la lettre »." },
        { q: "« Si tu vois Khalid, salue-le » : إِنْ ___ رَأَيْتَهُ فَسَلِّمْ عَلَيْهِ.", o: ["خَالِدًا", "خَالِدٌ", "خَالِدٍ"], i: "Après une particule de condition, l'accusatif s'impose.", e: "إِنْ appelle un verbe : le nom en tête est à l'accusatif." },
        { q: "Laquelle n'est PAS un اشتغال (reprise par un pronom) ?", o: ["الْكِتَابَ قَرَأْتُ", "الْكِتَابَ قَرَأْتُهُ", "الْكِتَابُ قَرَأْتُهُ"], i: "Cherche la phrase sans pronom de reprise.", e: "Dans الْكِتَابَ قَرَأْتُ, le verbe n'a pas de pronom qui reprend le nom : c'est un simple complément avancé." },
        { q: "« Quand tu trouves le livre, lis-le » : إِذَا ___ وَجَدْتَهُ فَاقْرَأْهُ.", o: ["الْكِتَابَ", "الْكِتَابُ", "الْكِتَابِ"], i: "إِذَا de condition appelle un verbe.", e: "Accusatif obligatoire après إِذَا de condition." },
        { q: "Dans الْكِتَابُ قَرَأْتُهُ, الْكِتَابُ est…", o: ["le thème de la phrase (مُبْتَدَأٌ), au nominatif", "un complément d'objet à l'accusatif", "un nom au génitif"], i: "Regarde sa voyelle finale.", e: "Au nominatif, le nom en tête est le مُبْتَدَأٌ ; la suite en est le prédicat." },
        { q: "Écris « je l'ai lu » (le livre est repris).", r: ["قَرَأْتُهُ", "قرأته"], i: "Le verbe à la première personne, puis le pronom « le ».", e: "قَرَأْتُهُ : قَرَأْتُ + هُ." },
        { q: "Forme préférée après un ordre : ___ اقْرَأْهُ (cette leçon)", o: ["الدَّرْسَ", "الدَّرْسُ", "الدَّرْسِ"], i: "Après un ordre, on préfère l'accusatif.", e: "الدَّرْسَ اقْرَأْهُ : accusatif préféré." },
      ],
      secret: {
        titre: "Le pronom qui occupe le verbe",
        texte: "Un nom en tête repris par un pronom dans la suite de la phrase : c'est l'اشتغال. Sans pronom de reprise, ce n'est qu'un complément avancé. Le nominatif est toujours possible ; l'accusatif est obligatoire après إِنْ et إِذَا de condition, et après هَلْ ; il est préféré après أَ, après مَا et لَا, et après un ordre ou une interdiction.",
        formule: "الْكِتَابُ قَرَأْتُهُ · الْكِتَابَ قَرَأْتُهُ · إِنْ خَالِدًا رَأَيْتَهُ",
      },
    },
  },
  {
    apres: "ar-ishtighal",
    lecon: {
      id: "ar-tahdhir-ighra",
      niveau: "C2",
      titre: "Au lion ! Au lion !",
      notion: "La mise en garde (التَّحْذِيرُ), l'encouragement (الْإِغْرَاءُ) et la spécification (الِاخْتِصَاصُ)",
      heros: "🦁",
      declic: {
        scene: "🦁 ⚠️ 🏃",
        image: "Quand on crie « Le lion ! Le lion ! », personne n'a le temps de dire « fais attention au » : le verbe disparaît et seul reste le nom, à l'accusatif, qui montre le danger.",
        sens: "Dans إِيَّاكَ وَالْكَذِبَ (garde-toi du mensonge) et الْأَسَدَ الْأَسَدَ (attention au lion !), un verbe est sous-entendu (اِحْذَرْ) et le nom visé est à l'accusatif. Dans الصِّدْقَ الصِّدْقَ (tiens-toi à la sincérité !), c'est l'encouragement : le verbe sous-entendu est اِلْزَمْ. Enfin, après un pronom, un nom à l'accusatif précise de qui on parle : نَحْنُ الْعَرَبَ نُكْرِمُ الضَّيْفَ (nous, les Arabes, honorons l'hôte).",
      },
      demo: {
        legende: {
          o: "le pronom d'alerte ou de spécification",
          n: "le nom visé, à l'accusatif",
          k: "وَ",
          a: "أَنْ",
          v: "le verbe",
        },
        etapes: [
          { p: "[o:إِيَّاكَ] [k:وَ][n:الْكَذِبَ]!", n: "Garde-toi du mensonge ! Le verbe اِحْذَرْ est sous-entendu ; الْكَذِبَ est à l'accusatif." },
          { p: "[n:الْأَسَدَ] [n:الْأَسَدَ]!", n: "Attention au lion ! Le nom répété à l'accusatif suffit à lancer l'alerte." },
          { p: "[o:إِيَّاكَ] [a:أَنْ] [v:تَتَأَخَّرَ]!", n: "Garde-toi d'être en retard ! إِيَّاكَ peut aussi être suivi de أَنْ et d'un verbe au subjonctif." },
          { p: "[n:الصِّدْقَ] [n:الصِّدْقَ]!", n: "Encouragement : tiens-toi à la sincérité ! Le verbe اِلْزَمْ est sous-entendu." },
          { p: "[n:الصَّبْرَ] [k:وَ][n:الْعَمَلَ]!", n: "De la patience et du travail ! Deux noms accusatifs liés par وَ." },
          { p: "[o:نَحْنُ] [n:الْعَرَبَ] [v:نُكْرِمُ] الضَّيْفَ.", n: "Nous, les Arabes, honorons l'hôte. Après le pronom, le nom à l'accusatif précise qui est « nous »." },
        ],
      },
      defi: [
        { q: "« Garde-toi du mensonge » : إِيَّاكَ وَ___", o: ["الْكَذِبَ", "الْكَذِبُ", "الْكَذِبِ"], i: "Le nom visé est à l'accusatif.", e: "اِحْذَرْ est sous-entendu : الْكَذِبَ est son objet." },
        { q: "Que veut dire الْأَسَدَ الْأَسَدَ ?", o: ["Attention, le lion !", "Le lion est grand", "Où est le lion ?"], i: "Le nom est répété, à l'accusatif, sans verbe.", e: "C'est un cri d'alerte : « Attention au lion ! »." },
        { q: "Que veut dire الصِّدْقَ الصِّدْقَ ?", o: ["Tiens-toi à la sincérité !", "Garde-toi de la sincérité !", "La sincérité est partie"], i: "C'est un encouragement, pas une mise en garde.", e: "الْإِغْرَاءُ : le verbe اِلْزَمْ est sous-entendu." },
        { q: "« Garde-toi d'être en retard » : إِيَّاكَ أَنْ ___", o: ["تَتَأَخَّرَ", "تَتَأَخَّرُ", "تَتَأَخَّرُونَ"], i: "Après أَنْ, le subjonctif.", e: "أَنْ + subjonctif : تَتَأَخَّرَ." },
        { q: "« Nous, les étudiants, aimons le savoir » : نَحْنُ ___ نُحِبُّ الْعِلْمَ.", o: ["الطُّلَّابَ", "الطُّلَّابُ", "الطُّلَّابِ"], i: "Dans la spécification, le nom suit le pronom à l'accusatif.", e: "الِاخْتِصَاصُ : un verbe sous-entendu (« je précise ») gouverne l'accusatif." },
        { q: "Quelle phrase est une mise en garde ?", o: ["إِيَّاكَ وَالْكَسَلَ", "الْكَسَلُ سَيِّئٌ", "نَحْنُ الطُّلَّابَ نَدْرُسُ"], i: "Cherche le mot d'alerte.", e: "إِيَّاكَ ouvre l'alerte." },
        { q: "Touche le nom visé par l'avertissement.", p: "إِيَّاكَ *وَالْغِشَّ فِي الْعَمَلِ.", i: "Il suit إِيَّاكَ.", e: "الْغِشَّ : la tricherie, à l'accusatif." },
        { q: "Écris le mot d'alerte pour « Gardez-vous (vous tous) du mensonge » : ___ وَالْكَذِبَ", r: ["إِيَّاكُمْ", "اياكم", "إياكم"], i: "Le pronom de « vous » est كُمْ.", e: "إِيَّاكُمْ : إِيَّا + كُمْ." },
      ],
      secret: {
        titre: "Un nom à l'accusatif, sans verbe, c'est un cri",
        texte: "Quand tu rencontres un nom à l'accusatif tout seul ou répété, sans verbe, pense au cri : mise en garde (إِيَّاكَ وَالْكَذِبَ, الْأَسَدَ الْأَسَدَ), encouragement (الصِّدْقَ الصِّدْقَ), ou précision après un pronom (نَحْنُ الْعَرَبَ). Le verbe est sous-entendu : اِحْذَرْ, اِلْزَمْ, أَخُصُّ.",
        formule: "إِيَّاكَ وَالْكَذِبَ · الصِّدْقَ الصِّدْقَ · نَحْنُ الْعَرَبَ نُكْرِمُ الضَّيْفَ",
      },
    },
  },
];
