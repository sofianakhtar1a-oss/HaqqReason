import type { Ajout } from "../types";

/*
 * Le Polyglotte, arabe : leçons de conjugaison ajoutées aux niveaux du palier « c ».
 * Chacune prend place juste après la leçon qu'elle prolonge (« apres »), sans rien retirer.
 */
export const AR_CONJUGAISON_PLUS_C: Ajout[] = [
  /* ===================== C1 ===================== */
  {
    apres: "ar-passif",
    lecon: {
      id: "ar-passif-faibles",
      niveau: "C1",
      titre: "L'acteur qui change de costume",
      notion: "Le passif des verbes faibles et sourds (قِيلَ، بِيعَ، دُعِيَ، رُمِيَ، رُدَّ، أُقِيمَ، اُخْتِيرَ)",
      heros: "🎭",
      declic: {
        scene: "🎭 🪞 🔤",
        image: "Le passif d'un verbe faible, c'est un acteur qui change de costume : sa lettre faible se déguise en yā' ou en alif, mais le maquillage du passif (la damma devant, la kasra ou la fatha à l'intérieur) ne change jamais.",
        sens: "Pour un verbe sain, le passif se lit sur les voyelles : كَتَبَ, كُتِبَ. Quand le verbe est creux, défectueux ou sourd, la règle est la même, mais la lettre faible ou la chadda change l'aspect du mot : قَالَ donne قِيلَ, دَعَا donne دُعِيَ, رَدَّ donne رُدَّ. Il suffit de savoir quelle lettre prend la place.",
      },
      demo: {
        legende: { v: "le verbe au passif", r: "les lettres de la racine", t: "la lettre faible qui a changé de costume", s: "ce qui subit : le sujet du passif", c: "le complément" },
        etapes: [
          { p: "[r:قِ][t:ي][r:لَ] إِنَّ الْمَكْتَبَةَ مُغْلَقَةٌ.", n: "Verbe creux : قَالَ devient قِيلَ. La kasra passe sur le qāf, et un yā' long prend la place de l'alif. On a dit que la bibliothèque est fermée." },
          { p: "[v:يُبَاعُ] [s:الْخُبْزُ] [c:فِي الْمَخْبَزِ].", n: "À l'inaccompli, le creux passif garde l'alif : يَبِيعُ devient يُبَاعُ, comme يَقُولُ devient يُقَالُ. Le pain se vend à la boulangerie." },
          { p: "[v:رُمِيَ] [s:الْحَجَرُ] [c:فِي الْبَحْرِ].", n: "Verbe défectueux : رَمَى (de la racine ر م ي) retrouve son yā' au passif : رُمِيَ. La pierre a été jetée dans la mer." },
          { p: "[v:يُدْعَى] [s:الطُّلَّابُ] [c:إِلَى الْقَاعَةِ].", n: "À l'inaccompli, le défectueux passif finit par un alif maqṣūra : يَدْعُو devient يُدْعَى. Le verbe placé devant son sujet reste au singulier : les étudiants sont convoqués dans la salle." },
          { p: "[v:رُدَّتِ] [s:الْأَمَانَةُ] [c:إِلَى أَهْلِهَا].", n: "Verbe sourd : رَدَّ devient رُدَّ. La chadda cache la voyelle de l'avant-dernière lettre ; au féminin : رُدَّتْ, et رُدَّتِ devant الْـ. Le dépôt a été rendu à ses ayants droit." },
          { p: "[v:أُقِيمَ] [s:الْمَعْرِضُ] وَ[v:اُخْتِيرَ] [s:الْفَائِزُ].", n: "Aux formes dérivées : أَقَامَ (forme IV) donne أُقِيمَ ; اِخْتَارَ (forme VIII) donne اُخْتِيرَ, car l'alif de liaison prend une damma. L'exposition a été organisée et le gagnant a été choisi." },
        ],
      },
      defi: [
        { q: "« La voiture a été vendue » se dit…", o: ["بِيعَتِ السَّيَّارَةُ", "بَاعَتِ السَّيَّارَةُ", "بُيِعَتِ السَّيَّارَةُ"], i: "Le verbe est creux, il s'accorde au féminin, et il est au passif.", e: "بِيعَتِ السَّيَّارَةُ : kasra sur le bā', yā' long à la place de l'alif, tā' du féminin." },
        { q: "Le passif de يَخَافُ (il craint) est…", o: ["يُخَافُ", "يُخِيفُ", "يُخْوَفُ"], i: "Verbe creux à l'inaccompli : un alif apparaît.", e: "يُخَافُ, comme يُقَالُ. يُخِيفُ est l'actif de la forme IV (il effraie)." },
        { q: "Écris le passif de دَعَا : « il a été invité ».", r: ["دُعِيَ", "دعي"], i: "Le yā' final de la racine revient au passif.", e: "دُعِيَ : damma devant, kasra, puis yā' avec fatha." },
        { q: "Le passif de يَرْمِي (il jette) est…", o: ["يُرْمَى", "يُرْمِي", "يُرْمُو"], i: "Au passif, la dernière lettre est un alif maqṣūra.", e: "يُرْمَى : damma sur le préfixe, fatha avant la fin, alif maqṣūra." },
        { q: "Touche le verbe sourd au passif.", p: "*رُدَّتِ الْبِضَاعَةُ وَفُتِحَ الْبَابُ.", i: "Cherche la damma et la chadda.", e: "رُدَّتِ est le passif du sourd رَدَّ ; فُتِحَ est le passif d'un verbe sain." },
        { q: "Le passif de أَقَامَ (organiser) est…", o: ["أُقِيمَ", "أُقَامَ", "قِيمَ"], i: "Forme IV creuse : damma sur le hamza, puis un yā' long.", e: "أُقِيمَ : le moule d'accompli passif, avec yā' à la place de l'alif." },
        { q: "Écris le passif de اِخْتَارَ : « il a été choisi ».", r: ["اُخْتِيرَ", "اختير", "أُخْتِيرَ", "أختير"], i: "L'alif de liaison prend une damma ; un yā' long remplace l'alif.", e: "اُخْتِيرَ : damma sur l'alif de liaison, kasra sur le tā' et yā' long." },
      ],
      secret: {
        titre: "Retrouve la lettre qui revient, la règle ne bouge pas",
        texte: "Ne cherche pas une règle nouvelle pour chaque verbe : applique le moule du passif (damma devant, kasra à l'accompli, fatha à l'inaccompli), puis demande-toi quelle lettre revient. Creux : un yā' à l'accompli (قِيلَ), un alif à l'inaccompli (يُقَالُ). Défectueux : un yā' à l'accompli (دُعِيَ), un alif maqṣūra à l'inaccompli (يُدْعَى). Sourd : la chadda reste (رُدَّ, يُرَدُّ). Forme VIII : l'alif de liaison prend une damma (اُخْتِيرَ).",
        formule: "قَالَ ← قِيلَ · يَقُولُ ← يُقَالُ · دَعَا ← دُعِيَ · يَدْعُو ← يُدْعَى · رَدَّ ← رُدَّ · أَقَامَ ← أُقِيمَ · اِخْتَارَ ← اُخْتِيرَ",
      },
    },
  },
  {
    apres: "ar-participes",
    lecon: {
      id: "ar-noms-lieu-instrument",
      niveau: "C1",
      titre: "La maison de l'action et l'outil du métier",
      notion: "Le nom de lieu et de temps (اِسْمُ الْمَكَانِ وَالزَّمَانِ) et le nom d'instrument (اِسْمُ الْآلَةِ)",
      heros: "🔧",
      declic: {
        scene: "🏫 ⏰ 🔧",
        image: "Un verbe peut se faire bâtir une maison (مَكْتَبٌ, le lieu où l'on écrit) ou forger un outil (مِفْتَاحٌ, ce avec quoi on ouvre) : le mīm est la pierre de départ, et une seule voyelle dit lequel des deux.",
        sens: "Du verbe كَتَبَ (écrire) vient مَكْتَبٌ, le bureau, le lieu où l'on écrit. Du verbe فَتَحَ (ouvrir) vient مِفْتَاحٌ, la clé, ce avec quoi on ouvre. Un mīm au début, avec une fatha pour le lieu et le moment (مَـ), avec une kasra pour l'outil (مِـ).",
      },
      demo: {
        legende: { p: "le moule : le mīm et les lettres ajoutées", r: "les lettres de la racine", d: "l'article الْـ" },
        etapes: [
          { p: "[p:مَ][r:كْتَبُ] الْمُدِيرِ كَبِيرٌ.", n: "Lieu : كَتَبَ يَكْتُبُ (inaccompli en damma) donne مَكْتَبٌ, moule مَفْعَلٌ. Le bureau du directeur est grand." },
          { p: "[d:الْ][p:مَ][r:جْلِسُ] وَاسِعٌ.", n: "جَلَسَ يَجْلِسُ (inaccompli en kasra) donne مَجْلِسٌ, moule مَفْعِلٌ. Le salon est spacieux." },
          { p: "[d:الْ][p:مَ][r:وْعِدُ] غَدًا فِي الْعَاشِرَةِ.", n: "Nom de temps : وَعَدَ يَعِدُ (promettre) garde son wāw dans مَوْعِدٌ, avec une kasra. Le rendez-vous est demain à dix heures." },
          { p: "[d:الْ][p:مِ][r:فْتَ][p:ا][r:حُ] عَلَى الطَّاوِلَةِ.", n: "Outil : فَتَحَ donne مِفْتَاحٌ, moule مِفْعَالٌ. La clé est sur la table." },
          { p: "[d:الْ][p:مِ][r:كْنَسَ][p:ةُ] فِي الزَّاوِيَةِ.", n: "Outil : كَنَسَ (balayer) donne مِكْنَسَةٌ, moule مِفْعَلَةٌ. Le balai est dans le coin." },
          { p: "[d:ال][r:ثَّلَّ][p:ا][r:جَ][p:ةُ] فِي الْمَطْبَخِ.", n: "Appareil : ثَلَجَ donne ثَلَّاجَةٌ, moule فَعَّالَةٌ (chadda sur la deuxième lettre). Le réfrigérateur est dans la cuisine ; et الْمَطْبَخُ est lui-même un nom de lieu." },
        ],
      },
      defi: [
        { q: "« Le lieu où l'on écrit » (le bureau) se dit…", o: ["مَكْتَبٌ", "مِكْتَبٌ", "كَاتِبٌ"], i: "Un lieu commence par un mīm avec fatha.", e: "مَكْتَبٌ : moule مَفْعَلٌ. كَاتِبٌ est celui qui écrit." },
        { q: "Le nom de lieu de جَلَسَ يَجْلِسُ est…", o: ["مَجْلِسٌ", "مَجْلَسٌ", "مِجْلَسٌ"], i: "Regarde la voyelle de l'inaccompli يَجْلِسُ.", e: "Inaccompli en kasra : le moule est مَفْعِلٌ, donc مَجْلِسٌ." },
        { q: "« Une clé » (ce avec quoi on ouvre) se dit…", o: ["مِفْتَاحٌ", "مَفْتَحٌ", "فَاتِحٌ"], i: "Un outil commence par un mīm avec kasra.", e: "مِفْتَاحٌ : moule مِفْعَالٌ. فَاتِحٌ est celui qui ouvre." },
        { q: "Écris le nom d'instrument de كَنَسَ : « un balai ».", r: ["مِكْنَسَةٌ", "مكنسة"], i: "Le moule est مِفْعَلَةٌ, avec un tā' marbūṭa.", e: "مِكْنَسَةٌ : mīm, racine ك ن س, tā' marbūṭa." },
        { q: "Touche le nom d'instrument.", p: "وَضَعَ الْأَبُ *الْمِفْتَاحَ فِي الْمَكْتَبِ.", i: "Cherche le mot qui commence par un mīm avec kasra.", e: "الْمِفْتَاحَ est l'outil ; الْمَكْتَبِ est le lieu." },
        { q: "Quel nom de lieu est une exception, avec une kasra malgré يَسْجُدُ ?", o: ["مَسْجِدٌ", "مَسْجَدٌ", "مِسْجَدٌ"], i: "Tu connais ce mot : c'est un lieu de prière.", e: "مَسْجِدٌ : une exception, comme مَشْرِقٌ et مَغْرِبٌ." },
        { q: "Écris « un réfrigérateur » (de ثَلَجَ), moule فَعَّالَةٌ.", r: ["ثَلَّاجَةٌ", "ثلاجة"], i: "Chadda sur la deuxième lettre, alif long, tā' marbūṭa.", e: "ثَلَّاجَةٌ : ث + لَّ + ا + جَةٌ." },
      ],
      secret: {
        titre: "Fatha pour le lieu, kasra pour l'outil",
        texte: "Le mīm ouvre deux familles. Avec une fatha (مَـ), il désigne un lieu ou un moment : مَكْتَبٌ, مَدْخَلٌ, مَوْعِدٌ. Avec une kasra (مِـ), il désigne un outil : مِبْرَدٌ, مِفْتَاحٌ, مِكْنَسَةٌ. Une seule voyelle sépare « où ? » de « avec quoi ? ». Pour un lieu de forme I, regarde l'inaccompli : kasra (يَجْلِسُ) donne مَجْلِسٌ ; damma ou fatha (يَكْتُبُ, يَلْعَبُ) donne مَكْتَبٌ, مَلْعَبٌ.",
        formule: "مَكْتَبٌ · مَجْلِسٌ · مَوْعِدٌ · مِبْرَدٌ · مِفْتَاحٌ · مِكْنَسَةٌ · ثَلَّاجَةٌ",
      },
    },
  },
  {
    apres: "ar-noms-lieu-instrument",
    lecon: {
      id: "ar-adjectif-assimile",
      niveau: "C1",
      titre: "Le portrait qui ne bouge pas",
      notion: "L'adjectif assimilé (الصِّفَةُ الْمُشَبَّهَةُ) et les formes intensives (صِيَغُ الْمُبَالَغَةِ)",
      heros: "🖼️",
      declic: {
        scene: "🖼️ 🎨 🔊",
        image: "Le participe actif est une photo prise au moment de l'action ; l'adjectif assimilé est un portrait peint : la qualité est installée et ne bouge plus. Les formes intensives, elles, poussent le volume à fond.",
        sens: "كَاتِبٌ dit « celui qui écrit en ce moment ». كَرِيمٌ dit « généreux », une qualité durable. Les couleurs et les défauts suivent le moule أَفْعَلُ (أَحْمَرُ), la soif et la faim le moule فَعْلَانُ (عَطْشَانُ). Pour insister (très, toujours, en grand), l'arabe a des moules d'intensité : فَعَّالٌ (كَذَّابٌ), فَعُولٌ (صَبُورٌ), مِفْعَالٌ (مِقْدَامٌ), فَعِيلٌ, فَعِلٌ (حَذِرٌ).",
      },
      demo: {
        legende: { s: "le sujet", j: "l'adjectif", r: "les lettres de la racine", p: "les lettres du moule" },
        etapes: [
          { p: "[s:الرَّجُلُ] [r:كَرِ][p:ي][r:مٌ].", n: "Moule فَعِيلٌ : une qualité installée, pas une action du moment. L'homme est généreux." },
          { p: "[s:الْوَلَدُ] [j:عَطْشَانُ] وَ[s:الْبِنْتُ] [j:عَطْشَى].", n: "La soif, la faim, la colère : moule فَعْلَانُ, féminin فَعْلَى. Le mot est diptote : jamais de tanwîn." },
          { p: "[s:الْعَلَمُ] [j:أَحْمَرُ] وَ[s:الْوَرْدَةُ] [j:حَمْرَاءُ].", n: "Les couleurs : أَفْعَلُ au masculin, فَعْلَاءُ au féminin. Diptotes aussi. Le drapeau est rouge, la rose est rouge." },
          { p: "[s:هُوَ] [r:كَ][r:ذَّ][p:ا][r:بٌ] لَا يَصْدُقُ أَبَدًا.", n: "Intensité : فَعَّالٌ, avec une chadda sur la deuxième lettre. كَاذِبٌ est celui qui ment ; كَذَّابٌ est un grand menteur : il ne dit jamais la vérité." },
          { p: "[s:جَارُنَا] [j:صَبُورٌ] وَ[j:شَكُورٌ].", n: "Intensité : فَعُولٌ, avec un wāw long. Notre voisin est très patient et très reconnaissant." },
          { p: "[s:الْقَائِدُ] [p:مِ][r:قْدَ][p:ا][r:مٌ] وَ[s:الْجُنْدِيُّ] [j:حَذِرٌ].", n: "مِفْعَالٌ : très audacieux, qui fonce. فَعِلٌ : prudent, sur ses gardes. Le chef est audacieux, le soldat est prudent." },
        ],
      },
      defi: [
        { q: "Lequel est un adjectif assimilé, une qualité durable ?", o: ["كَرِيمٌ", "كَاتِبٌ", "مَكْتُوبٌ"], i: "Cherche le portrait, pas l'action en cours.", e: "كَرِيمٌ (moule فَعِيلٌ) est une qualité durable ; كَاتِبٌ et مَكْتُوبٌ sont des participes." },
        { q: "« Le ciel est bleu » : السَّمَاءُ ___.", o: ["زَرْقَاءُ", "أَزْرَقُ", "زُرْقَةٌ"], i: "السَّمَاءُ est féminin : la couleur doit l'être aussi.", e: "Féminin des couleurs : فَعْلَاءُ, donc زَرْقَاءُ." },
        { q: "« La fille a soif » : الْبِنْتُ ___.", o: ["عَطْشَى", "عَطْشَانُ", "عَطْشَاءُ"], i: "C'est le féminin du moule فَعْلَانُ.", e: "Le féminin de فَعْلَانُ est فَعْلَى : عَطْشَى." },
        { q: "Écris « grand menteur », sur le moule فَعَّالٌ (de كَذَبَ).", r: ["كَذَّابٌ", "كذاب"], i: "Chadda sur la deuxième lettre, alif long.", e: "كَذَّابٌ : l'intensité de كَاذِبٌ." },
        { q: "Touche l'adjectif sur le moule فَعُولٌ (très patient).", p: "كَانَ جَدِّي *صَبُورًا وَكَانَتْ جَدَّتِي كَرِيمَةً.", i: "Cherche le wāw long avant la dernière lettre.", e: "صَبُورًا : فَعُولٌ, une patience à toute épreuve." },
        { q: "« Il fonce, il a beaucoup d'audace » se dit…", o: ["مِقْدَامٌ", "قَادِمٌ", "مَقْدُومٌ"], i: "L'intensité avec un mīm : moule مِفْعَالٌ.", e: "مِقْدَامٌ : très audacieux ; قَادِمٌ est « qui arrive »." },
        { q: "Pourquoi écrit-on الْعَلَمُ أَحْمَرُ sans tanwîn à la fin ?", o: ["Parce que أَحْمَرُ est diptote (مَمْنُوعٌ مِنَ الصَّرْفِ)", "Parce qu'il est au pluriel", "Parce qu'il est défini"], i: "Les moules أَفْعَلُ et فَعْلَانُ n'ont jamais de tanwîn.", e: "أَحْمَرُ est diptote : la damma seule, jamais ـٌ." },
      ],
      secret: {
        titre: "La couleur et la soif ont chacune leur moule",
        texte: "Grave trois moules. أَفْعَلُ au masculin et فَعْلَاءُ au féminin pour les couleurs et les défauts du corps (أَحْمَرُ, حَمْرَاءُ ; أَعْرَجُ, عَرْجَاءُ). فَعْلَانُ et فَعْلَى pour la soif, la faim, la colère (عَطْشَانُ, عَطْشَى). Et pour l'intensité, cherche une chadda (فَعَّالٌ), un wāw long (فَعُولٌ) ou un mīm (مِفْعَالٌ). Les deux premiers moules sont diptotes : pas de tanwîn.",
        formule: "حَسَنٌ · كَرِيمٌ · عَطْشَانُ · أَحْمَرُ · كَذَّابٌ · صَبُورٌ · مِقْدَامٌ · حَذِرٌ",
      },
    },
  },
  {
    apres: "ar-masdar",
    lecon: {
      id: "ar-masdar-mimi",
      niveau: "C1",
      titre: "Un même verbe, quatre noms",
      notion: "Le maṣdar mīmī (مَفْعَلٌ), le nom d'une fois (اِسْمُ الْمَرَّةِ), le nom de manière (اِسْمُ الْهَيْئَةِ) et le maṣdar industriel (الْمَصْدَرُ الصِّنَاعِيُّ)",
      heros: "🧬",
      declic: {
        scene: "🪑 1️⃣ 🧍 🏛️",
        image: "Un verbe peut avoir plusieurs enfants : l'action en général, l'action faite une seule fois, la façon de la faire, et l'idée abstraite qui en sort.",
        sens: "Du verbe جَلَسَ (s'asseoir) viennent جَلْسَةٌ (une fois : une séance) et جِلْسَةٌ (la manière de s'asseoir, la posture). Du verbe رَجَعَ vient مَرْجِعٌ (le retour, la référence), un maṣdar commençant par mīm. Et d'un nom comme إِنْسَانٌ vient l'idée abstraite إِنْسَانِيَّةٌ (humanité), grâce au suffixe ـِيَّةٌ. Une voyelle ou une lettre change, et le sens change.",
      },
      demo: {
        legende: { r: "les lettres de la racine", p: "les lettres ajoutées par le moule", d: "l'article الْـ" },
        etapes: [
          { p: "هَذَا الْكِتَابُ [p:مَ][r:رْجِعٌ] لِلطُّلَّابِ.", n: "Maṣdar mīmī : مَ + la racine. رَجَعَ يَرْجِعُ (inaccompli en kasra) donne مَرْجِعٌ : ce à quoi l'on revient, donc une référence." },
          { p: "جَلَسَ الْوَلَدُ [r:جَلْسَ][p:ةً] قَصِيرَةً.", n: "Nom d'une fois : فَعْلَةٌ. Une seule fois : l'enfant s'est assis un court instant." },
          { p: "ضَرَبَ الْحَدَّادُ الْحَدِيدَ [r:ضَرْبَ][p:ةً] قَوِيَّةً.", n: "Même moule : ضَرْبَةٌ, un coup. Le forgeron a frappé le fer d'un coup puissant." },
          { p: "جَلَسَ الْجَدُّ [r:جِلْسَ][p:ةَ] الْوَقُورِ.", n: "Nom de manière : فِعْلَةٌ, avec une kasra. Le grand-père s'est assis à la manière d'un homme digne." },
          { p: "[r:مِشْيَ][p:ةُ] الْأَسَدِ هَادِئَةٌ.", n: "Autre nom de manière : مِشْيَةٌ (le mīm fait partie de la racine م ش ي). La démarche du lion est calme." },
          { p: "[r:إِنْسَانِ][p:يَّةُ] الطَّبِيبِ ظَاهِرَةٌ.", n: "Maṣdar industriel : le nom (إِنْسَانٌ) + ـِيَّةٌ donne l'idée abstraite. L'humanité du médecin est évidente." },
        ],
      },
      defi: [
        { q: "Le nom d'une fois de ضَرَبَ (un coup) est…", o: ["ضَرْبَةٌ", "ضَرْبٌ", "مَضْرِبٌ"], i: "Une seule fois : فَعْلَةٌ, avec un tā' marbūṭa.", e: "ضَرْبَةٌ : un coup. ضَرْبٌ est l'action en général." },
        { q: "Le nom de manière de جَلَسَ (la façon de s'asseoir) est…", o: ["جِلْسَةٌ", "جَلْسَةٌ", "جُلُوسٌ"], i: "La manière prend une kasra : فِعْلَةٌ.", e: "جِلْسَةٌ : la posture. جَلْسَةٌ est une fois ; جُلُوسٌ est l'action." },
        { q: "« L'humanité » (l'idée abstraite) se dit…", o: ["إِنْسَانِيَّةٌ", "إِنْسَانٌ", "إِنْسَانِيٌّ"], i: "Le suffixe de l'idée abstraite est ـِيَّةٌ.", e: "إِنْسَانِيَّةٌ ; إِنْسَانِيٌّ est l'adjectif « humain »." },
        { q: "Écris le maṣdar mīmī de رَجَعَ (inaccompli يَرْجِعُ).", r: ["مَرْجِعٌ", "مرجع"], i: "Mīm + racine, avec la voyelle de l'inaccompli.", e: "مَرْجِعٌ : le retour, la référence." },
        { q: "Écris le nom d'une fois de اِبْتَسَمَ : « un sourire ».", r: ["اِبْتِسَامَةٌ", "ابتسامة"], i: "On ajoute un tā' marbūṭa au maṣdar اِبْتِسَامٌ.", e: "اِبْتِسَامَةٌ : un sourire, une seule fois." },
        { q: "Touche le nom d'une fois.", p: "قَفَزَ الْوَلَدُ *قَفْزَةً عَالِيَةً ثُمَّ جَلَسَ جِلْسَةَ الْمُتْعَبِ.", i: "Cherche la fatha après la première lettre, suivie d'un soukoun.", e: "قَفْزَةً : un saut. جِلْسَةَ est le nom de manière." },
        { q: "Quel mot est un maṣdar industriel ?", o: ["حُرِّيَّةٌ", "حَرِيرٌ", "تَحْرِيرٌ"], i: "Cherche le suffixe ـِيَّةٌ.", e: "حُرِّيَّةٌ : حُرٌّ + ـِيَّةٌ, la liberté." },
      ],
      secret: {
        titre: "Une voyelle, une lettre, un suffixe",
        texte: "Pour ne pas les confondre, regarde la première voyelle. Fatha + soukoun + tā' marbūṭa (فَعْلَةٌ), c'est une seule fois. Kasra (فِعْلَةٌ), c'est la manière. Un mīm devant la racine (مَفْعَلٌ), c'est le maṣdar mīmī. Un ـِيَّةٌ à la fin, c'est l'idée abstraite.",
        formule: "جَلْسَةٌ = une fois · جِلْسَةٌ = la manière · مَرْجِعٌ = le retour · إِنْسَانِيَّةٌ = l'humanité",
      },
    },
  },
  {
    apres: "ar-doublement-faibles",
    lecon: {
      id: "ar-quadriliteres",
      niveau: "C1",
      titre: "Le train à quatre wagons",
      notion: "Les verbes quadrilitères (الْفِعْلُ الرُّبَاعِيُّ) : تَرْجَمَ، زَلْزَلَ، طَمْأَنَ، دَحْرَجَ et leurs dérivés",
      heros: "🌀",
      declic: {
        scene: "🚂 4️⃣ 🌀",
        image: "Un verbe quadrilitère est un train à quatre wagons au lieu de trois : même gare de départ, mêmes aiguillages, mais un wagon de plus.",
        sens: "La plupart des verbes arabes ont trois consonnes radicales (ك ت ب). Quelques-uns en ont quatre : تَرْجَمَ (traduire : ت ر ج م), زَلْزَلَ (secouer), طَمْأَنَ (rassurer), دَحْرَجَ (faire rouler). Leur moule est فَعْلَلَ, leur inaccompli يُفَعْلِلُ (يُتَرْجِمُ), leur nom d'action فَعْلَلَةٌ (تَرْجَمَةٌ). On peut aussi leur ajouter تَـ (تَدَحْرَجَ, rouler) ou les redoubler (اِطْمَأَنَّ, se rassurer).",
      },
      demo: {
        legende: { s: "le sujet", r: "les quatre lettres de la racine", a: "le préfixe de l'inaccompli", p: "la lettre ajoutée pour le dérivé", t: "la terminaison" },
        etapes: [
          { p: "[r:تَرْجَمَ] [s:الْمُعَلِّمُ] الْجُمْلَةَ.", n: "Accompli : quatre consonnes ت ر ج م. Le professeur a traduit la phrase." },
          { p: "[s:الْمُعَلِّمُ] [a:يُ][r:تَرْجِمُ] الْجُمْلَةَ.", n: "Inaccompli : damma sur le yā' (comme à la forme IV), puis une kasra avant la dernière lettre : يُتَرْجِمُ." },
          { p: "[r:دَحْرَجَ] [s:الْوَلَدُ] الْكُرَةَ.", n: "Faire rouler : دَحْرَجَ, racine د ح ر ج. L'enfant a fait rouler le ballon." },
          { p: "[r:طَمْأَنَ] [s:الطَّبِيبُ] الْمَرِيضَ.", n: "Rassurer : طَمْأَنَ. Le hamza est une vraie consonne, la troisième de ط م ء ن. Le médecin a rassuré le malade." },
          { p: "[p:تَ][r:دَحْرَجَ] [s:الْحَجَرُ] مِنَ الْجَبَلِ.", n: "Dérivé : تَ + le quadrilitère, moule تَفَعْلَلَ. Effet réfléchi : la pierre a roulé (toute seule) du haut de la montagne." },
          { p: "[p:اِ][r:طْمَأَنَّ] [s:الْمَرِيضُ].", n: "Dérivé en اِفْعَلَلَّ : la dernière lettre est doublée. اِطْمَأَنَّ veut dire « s'être rassuré » ; son maṣdar est اِطْمِئْنَانٌ. Le malade s'est rassuré." },
        ],
      },
      defi: [
        { q: "Lequel de ces verbes est quadrilitère ?", o: ["تَرْجَمَ", "كَتَبَ", "دَرَّسَ"], i: "Compte les consonnes de la racine : il en faut quatre.", e: "تَرْجَمَ : ت ر ج م. دَرَّسَ n'a que trois consonnes (la chadda double la deuxième)." },
        { q: "L'inaccompli de تَرْجَمَ est…", o: ["يُتَرْجِمُ", "يَتَرْجَمُ", "يُتَرَجِّمُ"], i: "Damma sur le préfixe, kasra avant la dernière lettre.", e: "يُتَرْجِمُ : moule يُفَعْلِلُ. يَتَرْجَمُ ressemble à la forme V, يُتَرَجِّمُ à la forme II." },
        { q: "Écris le maṣdar de دَحْرَجَ : « le fait de faire rouler ».", r: ["دَحْرَجَةٌ", "دحرجة"], i: "Le moule est فَعْلَلَةٌ.", e: "دَحْرَجَةٌ, comme تَرْجَمَةٌ (la traduction)." },
        { q: "L'impératif (masculin singulier) de تَرْجَمَ est…", o: ["تَرْجِمْ", "تُرَجِّمْ", "تَتَرْجِمْ"], i: "On retire le yā' de l'inaccompli et on met un soukoun à la fin.", e: "تَرْجِمْ : يُتَرْجِمُ privé de son préfixe et de sa désinence." },
        { q: "Touche le verbe quadrilitère.", p: "ذَهَبَ الْوَلَدُ ثُمَّ *دَحْرَجَ الْكُرَةَ وَكَتَبَ الدَّرْسَ.", i: "Il a quatre consonnes radicales.", e: "دَحْرَجَ : د ح ر ج. ذَهَبَ et كَتَبَ n'ont que trois consonnes." },
        { q: "Le tā' initial de تَدَحْرَجَ montre que le verbe…", o: ["est un dérivé : « rouler tout seul »", "est à la première personne", "est au passif"], i: "Le préfixe تَـ donne souvent un sens réfléchi.", e: "تَدَحْرَجَ : moule تَفَعْلَلَ, sens réfléchi." },
        { q: "Écris le participe actif de تَرْجَمَ : « un traducteur ».", r: ["مُتَرْجِمٌ", "مترجم"], i: "مُ + le verbe, avec une kasra avant la dernière lettre.", e: "مُتَرْجِمٌ : celui qui traduit. مُتَرْجَمٌ serait « traduit »." },
      ],
      secret: {
        titre: "La chadda dit trois, le soukoun dit quatre",
        texte: "Pour ne pas confondre un quadrilitère et un verbe de forme II, regarde l'inaccompli. يُدَرِّسُ a une chadda sur la lettre du milieu : trois consonnes. يُتَرْجِمُ a un soukoun après la deuxième consonne et quatre consonnes en tout. Le préfixe est le même (yā' avec damma), mais le nom d'action diffère : تَدْرِيسٌ contre تَرْجَمَةٌ.",
        formule: "تَرْجَمَ ← يُتَرْجِمُ ← تَرْجَمَةٌ · تَدَحْرَجَ ← يَتَدَحْرَجُ ← تَدَحْرُجٌ",
      },
    },
  },
  /* ===================== C2 ===================== */
  {
    apres: "ar-verbes-approche",
    lecon: {
      id: "ar-temps-composes",
      niveau: "C2",
      titre: "Les poupées russes du temps",
      notion: "Les temps composés : كَانَ قَدْ كَتَبَ، سَيَكُونُ قَدْ كَتَبَ، كَانَ سَيَكْتُبُ، ظَلَّ يَكْتُبُ، مَا زَالَ يَكْتُبُ",
      heros: "🪆",
      declic: {
        scene: "🪆 ⏳ 🔁",
        image: "Un temps composé est une poupée russe : un verbe auxiliaire (كَانَ, ظَلَّ…) ouvre la poupée et pose le décor du temps ; le verbe qui est dedans dit ce qui se passe dans ce décor.",
        sens: "Tu connais déjà كَانَ يَكْتُبُ (il écrivait) et كَانَ قَدْ كَتَبَ (il avait écrit). Voici les autres poupées : سَيَكُونُ قَدْ كَتَبَ (il aura écrit), كَانَ سَيَكْتُبُ (il allait écrire), ظَلَّ يَكْتُبُ (il n'a pas cessé d'écrire), مَا زَالَ يَكْتُبُ (il écrit toujours). L'auxiliaire porte le temps et la personne ; le verbe principal dit l'action.",
      },
      demo: {
        legende: { a: "l'auxiliaire qui porte le temps", k: "قَدْ ou سَـ", v: "le verbe principal", s: "le sujet" },
        etapes: [
          { p: "[a:كَانَ] [s:الْوَلَدُ] [k:قَدْ] [v:كَتَبَ] الدَّرْسَ قَبْلَ الْعَشَاءِ.", n: "Rappel : كَانَ + قَدْ + l'accompli, c'est le plus-que-parfait. L'enfant avait déjà écrit la leçon avant le dîner." },
          { p: "[a:سَيَكُونُ] [s:الْأُسْتَاذُ] [k:قَدْ] [v:وَصَلَ] قَبْلَ الطُّلَّابِ.", n: "On met كَانَ au futur : le futur antérieur. Le professeur sera arrivé avant les étudiants." },
          { p: "[a:كَانَ] [s:أَخِي] [k:سَ][v:يُسَافِرُ] لَكِنَّهُ مَرِضَ.", n: "كَانَ + سَـ + l'inaccompli : le futur dans le passé, « il allait... ». Souvent, ça ne s'est pas fait. Mon frère allait voyager, mais il est tombé malade." },
          { p: "[a:ظَلَّ] [s:الْجَدُّ] [v:يَحْكِي] الْقِصَصَ حَتَّى الْمَسَاءِ.", n: "ظَلَّ + inaccompli : l'action dure sans s'arrêter. Le grand-père a continué à raconter des histoires jusqu'au soir." },
          { p: "[a:مَا زَالَ] [s:الْمَطَرُ] [v:يَنْزِلُ].", n: "مَا زَالَ nie l'arrêt : « ne cesse pas », donc « toujours ». Négatif dans la forme, positif dans le sens : il pleut toujours." },
          { p: "[a:مَا زِلْتُ] [v:أَقْرَأُ] الْكِتَابَ.", n: "Avec « je » : مَا زِلْتُ, comme جِئْتُ pour جَاءَ. Je suis toujours en train de lire le livre." },
        ],
      },
      defi: [
        { q: "« Il aura écrit » se dit…", o: ["سَيَكُونُ قَدْ كَتَبَ", "كَانَ قَدْ كَتَبَ", "كَانَ سَيَكْتُبُ"], i: "Il faut le futur de كَانَ, puis قَدْ et l'accompli.", e: "سَيَكُونُ قَدْ كَتَبَ : le futur antérieur." },
        { q: "« Elle allait écrire (mais elle ne l'a pas fait) » se dit…", o: ["كَانَتْ سَتَكْتُبُ", "كَانَتْ قَدْ كَتَبَتْ", "ظَلَّتْ تَكْتُبُ"], i: "Futur dans le passé : سَـ après كَانَ, avec l'inaccompli.", e: "كَانَتْ سَتَكْتُبُ : كَانَ au passé, سَـ + inaccompli pour l'intention." },
        { q: "« مَا زَالَ الْمَطَرُ يَنْزِلُ » veut dire…", o: ["Il pleut toujours.", "Il ne pleut plus.", "Il va pleuvoir."], i: "مَا زَالَ nie l'arrêt.", e: "Ne pas cesser de tomber : il pleut encore." },
        { q: "Complète : « J'ai continué à travailler » : ___ أَعْمَلُ.", r: ["ظَلَلْتُ", "ظللت"], i: "ظَلَّ avec la terminaison de « je » : les deux lām se séparent.", e: "ظَلَلْتُ أَعْمَلُ : ظَلَّ devient ظَلَلْتُ devant ـتُ." },
        { q: "Touche le verbe qui veut dire « continuer à ».", p: "*ظَلَّ الطُّلَّابُ يَدْرُسُونَ حَتَّى اللَّيْلِ.", i: "Il s'écrit avec une lettre doublée.", e: "ظَلَّ + inaccompli : l'action ne s'arrête pas." },
        { q: "Dans سَيَكُونُ قَدْ كَتَبَ, quel verbe porte le temps ?", o: ["سَيَكُونُ", "كَتَبَ", "قَدْ"], i: "C'est l'auxiliaire, pas le verbe d'action.", e: "L'auxiliaire porte le temps (futur) ; كَتَبَ dit l'action." },
        { q: "Après ظَلَّ, le verbe d'action est…", o: ["à l'inaccompli : ظَلَّ يَكْتُبُ", "à l'accompli : ظَلَّ كَتَبَ", "au subjonctif avec أَنْ"], i: "L'action dure : il faut un temps qui dure.", e: "ظَلَّ يَكْتُبُ : l'inaccompli exprime la durée." },
      ],
      secret: {
        titre: "L'auxiliaire porte le temps, le verbe dit l'action",
        texte: "Dans chaque poupée, regarde le premier verbe : c'est lui qui est conjugué (كَانَ, سَيَكُونُ, ظَلَلْتُ, مَا زِلْتُ). Le verbe de dedans dit l'action : l'accompli après قَدْ regarde en arrière (déjà fait), l'inaccompli exprime la durée ou l'intention. Cinq images à retenir.",
        formule: "كَانَ قَدْ كَتَبَ · سَيَكُونُ قَدْ كَتَبَ · كَانَ سَيَكْتُبُ · ظَلَّ يَكْتُبُ · مَا زَالَ يَكْتُبُ",
      },
    },
  },
  {
    apres: "ar-temps-composes",
    lecon: {
      id: "ar-formes-rares",
      niveau: "C2",
      titre: "Les formes du grenier",
      notion: "La forme IX (اِفْعَلَّ : اِحْمَرَّ، اِخْضَرَّ) et les formes rares XI à XV (اِحْمَارَّ، اِعْشَوْشَبَ، اِحْلَوْلَى…)",
      heros: "🕰️",
      declic: {
        scene: "🏚️ 🕰️ 🗝️",
        image: "Dans le grenier de la langue, on range des formes que presque personne n'utilise plus. La forme IX est la plus visible, sur le palier ; les formes XI à XV sont dans les malles du fond : on ne les fabrique pas, on les reconnaît quand on les croise.",
        sens: "La forme IX, اِفْعَلَّ, dit « devenir de telle couleur » ou « avoir tel défaut » : اِحْمَرَّ (rougir), اِخْضَرَّ (verdir), اِعْوَجَّ (se tordre). Les formes XI à XV, que l'on rencontre dans les textes classiques, ajoutent des lettres à la racine : اِحْمَارَّ (XI), اِعْشَوْشَبَ et اِحْلَوْلَى (XII), اِحْرَنْجَمَ (XIV), اِسْلَنْقَى (XV).",
      },
      demo: {
        legende: { p: "les lettres ajoutées par le moule", r: "les lettres de la racine", v: "le verbe", s: "le sujet", t: "la terminaison" },
        etapes: [
          { p: "[p:اِ][r:خْضَرَّ][t:تِ] الْأَشْجَارُ بَعْدَ الْمَطَرِ.", n: "Forme IX : اِفْعَلَّ, avec la dernière lettre doublée. Les arbres ont reverdi après la pluie. Un pluriel de choses s'accorde au féminin singulier." },
          { p: "[v:اِصْفَرَّ] [s:وَجْهُ] الْمَرِيضِ.", n: "Une couleur, ici le pâle ou le jaune : اِصْفَرَّ. Le visage du malade a pâli." },
          { p: "[v:اِعْوَجَّ] [s:الْغُصْنُ] مِنْ شِدَّةِ الرِّيحِ.", n: "Un défaut : اِعْوَجَّ, se tordre. La branche s'est tordue sous la force du vent." },
          { p: "[v:اِحْمَارَّ] [s:الْجَمْرُ] فِي الْمَوْقِدِ.", n: "Forme XI : اِفْعَالَّ, un alif de plus qu'à la forme IX. Elle exprime une intensité forte et reste rarissime : les braises sont devenues d'un rouge vif dans le foyer." },
          { p: "[v:اِعْشَوْشَبَ] [s:الْمَرْجُ] بَعْدَ الْمَطَرِ.", n: "Forme XII : اِفْعَوْعَلَ. Dans la racine ع ش ب (l'herbe), la 2e lettre est répétée avec un wāw entre les deux. La prairie s'est couverte d'herbe après la pluie." },
          { p: "[v:اِحْلَوْلَى] [s:الطَّعَامُ] بَعْدَ سَاعَةٍ.", n: "Forme XII aussi, mais sur une racine défectueuse (ح ل و) : la dernière lettre est un alif maqṣūra. La nourriture est devenue douce au bout d'une heure." },
        ],
      },
      defi: [
        { q: "« Les feuilles sont devenues vertes » se dit…", o: ["اِخْضَرَّتِ الْأَوْرَاقُ", "أَخْضَرَتِ الْأَوْرَاقُ", "اِسْتَخْضَرَتِ الْأَوْرَاقُ"], i: "Forme IX : اِفْعَلَّ, avec la dernière lettre doublée.", e: "اِخْضَرَّتِ : forme IX, accordée au féminin pour un pluriel de choses." },
        { q: "Le maṣdar de اِحْمَرَّ est…", o: ["اِحْمِرَارٌ", "تَحْمِيرٌ", "إِحْمَارٌ"], i: "Forme IX : اِفْعِلَالٌ.", e: "اِحْمِرَارٌ : le fait de rougir. تَحْمِيرٌ est le maṣdar de la forme II." },
        { q: "اِعْشَوْشَبَ est de la forme…", o: ["XII, اِفْعَوْعَلَ", "IX, اِفْعَلَّ", "X, اِسْتَفْعَلَ"], i: "Compte les lettres : le shīn est répété avec un wāw.", e: "اِعْشَوْشَبَ : اِفْعَوْعَلَ, la forme XII." },
        { q: "Écris « il est devenu noir » (forme IX de la racine س و د).", r: ["اِسْوَدَّ", "اسود", "اسودّ", "إسود"], i: "اِ + la racine, avec la dernière lettre doublée.", e: "اِسْوَدَّ : forme IX, comme اِحْمَرَّ." },
        { q: "Touche le verbe de forme IX.", p: "*اِحْمَرَّ وَجْهُ الطِّفْلِ لَمَّا دَخَلَ الْمُعَلِّمُ.", i: "Cherche la chadda sur la dernière lettre.", e: "اِحْمَرَّ : l'enfant a rougi. دَخَلَ est un verbe de forme I." },
        { q: "Dans اِحْرَنْجَمَ (forme XIV), quelle lettre est ajoutée à la racine ح ر ج م ?", o: ["Le nûn (avec l'alif de liaison)", "Le tā'", "Le sīn"], i: "Le moule est اِفْعَنْلَلَ.", e: "اِفْعَنْلَلَ : un nûn s'insère après la deuxième lettre de la racine (ح ر + ن + ج م)." },
        { q: "Lequel est de la forme XV (اِفْعَنْلَى) ?", o: ["اِسْلَنْقَى", "اِحْرَنْجَمَ", "اِحْمَارَّ"], i: "Cherche l'alif maqṣūra final et un nûn caché.", e: "اِسْلَنْقَى : s'étendre sur le dos. اِحْرَنْجَمَ est de la forme XIV." },
      ],
      secret: {
        titre: "La chadda finale dit « couleur ou défaut »",
        texte: "Tu rencontreras la forme IX tous les jours : une chadda à la fin, trois consonnes, un sens de couleur ou de défaut (اِحْمَرَّ, اِخْضَرَّ, اِعْوَجَّ). Les formes XI à XV, tu ne les fabriqueras jamais, mais tu les reconnais : un alif de plus (اِحْمَارَّ), une lettre répétée avec un wāw au milieu (اِعْشَوْشَبَ, اِحْلَوْلَى), un nûn caché (اِحْرَنْجَمَ, اِسْلَنْقَى). Retire اِ- et les lettres en trop : il reste la racine.",
        formule: "اِحْمَرَّ · اِحْمَارَّ · اِعْشَوْشَبَ · اِحْلَوْلَى · اِحْرَنْجَمَ · اِسْلَنْقَى",
      },
    },
  },
  {
    apres: "ar-formes-rares",
    lecon: {
      id: "ar-diminutif",
      niveau: "C2",
      titre: "La loupe à l'envers",
      notion: "Le diminutif (التَّصْغِيرُ) : فُعَيْلٌ، فُعَيْعِلٌ، فُعَيْعِيلٌ",
      heros: "🔎",
      declic: {
        scene: "🔎 📖 🐦",
        image: "Le diminutif, c'est une loupe à l'envers : on regarde un mot par le mauvais bout, et il rapetisse. Parfois avec tendresse, parfois avec mépris.",
        sens: "En arabe, on rapetisse un nom en changeant ses voyelles et en y glissant un yā' : كِتَابٌ (livre) devient كُتَيِّبٌ (brochure), جَبَلٌ (montagne) devient جُبَيْلٌ (colline), عُصْفُورٌ (moineau) devient عُصَيْفِيرٌ (petit moineau). Trois moules, selon la longueur du mot : فُعَيْلٌ, فُعَيْعِلٌ, فُعَيْعِيلٌ.",
      },
      demo: {
        legende: { r: "les lettres de la racine", p: "le yā' de diminution", d: "l'article الْـ", n: "le nom" },
        etapes: [
          { p: "اِشْتَرَيْتُ [r:كُتَ][p:يِّ][r:بًا] عَنِ الْحَدِيقَةِ.", n: "كِتَابٌ a un alif long avant la dernière lettre : il devient un yā' avec chadda. J'ai acheté une brochure sur le jardin." },
          { p: "[d:الْ][r:جُبَ][p:يْ][r:لُ] قَرِيبٌ مِنَ الْقَرْيَةِ.", n: "Moule فُعَيْلٌ pour un mot de trois lettres : damma, fatha, yā' avec soukoun. La petite colline est près du village." },
          { p: "[d:الْ][r:عُصَ][p:يْ][r:فِ][p:ي][r:رُ] عَلَى الشَّجَرَةِ.", n: "Moule فُعَيْعِيلٌ : عُصْفُورٌ a un wāw long avant la dernière lettre, qui devient un yā' long. Le petit moineau est sur l'arbre." },
          { p: "يَا [r:بُنَ][p:يَّ]، اِجْتَهِدْ فِي دُرُوسِكَ.", n: "Tendresse : ابْنٌ donne بُنَيَّ, « mon petit ». Mon petit, applique-toi dans tes leçons." },
          { p: "قَالَ ذَلِكَ [r:رُجَ][p:يْ][r:لٌ] لَا يَعْرِفُهُ أَحَدٌ.", n: "Mépris : رَجُلٌ donne رُجَيْلٌ, un petit bonhomme que personne ne connaît." },
          { p: "ظَهَرَ الْهِلَالُ [r:قُبَ][p:يْ][r:لَ] الْمَغْرِبِ.", n: "Un adverbe aussi : قَبْلَ donne قُبَيْلَ, « peu avant ». Le croissant est apparu juste avant le coucher du soleil." },
        ],
      },
      defi: [
        { q: "Le diminutif de جَبَلٌ (montagne) est…", o: ["جُبَيْلٌ", "جَبِيلٌ", "جُبُولٌ"], i: "Damma, fatha, yā' avec soukoun.", e: "جُبَيْلٌ : moule فُعَيْلٌ. جُبُولٌ ressemble à un pluriel." },
        { q: "Le diminutif de كِتَابٌ (livre) est…", o: ["كُتَيِّبٌ", "كُتَيْبٌ", "كَتِيبٌ"], i: "L'alif long devient un yā' avec chadda.", e: "كُتَيِّبٌ : une brochure." },
        { q: "Le diminutif de وَلَدٌ (garçon) est…", o: ["وُلَيْدٌ", "وَلِيدٌ", "وِلَادٌ"], i: "Le diminutif commence par une damma.", e: "وُلَيْدٌ : petit garçon. وَلِيدٌ est un nouveau-né." },
        { q: "Écris le diminutif de شَمْسٌ (féminin) : « un petit soleil ».", r: ["شُمَيْسَةٌ", "شميسة"], i: "Un nom féminin de trois lettres reprend son tā' marbūṭa.", e: "شُمَيْسَةٌ : فُعَيْلَةٌ." },
        { q: "Écris le diminutif de عُصْفُورٌ : « petit moineau ».", r: ["عُصَيْفِيرٌ", "عصيفير"], i: "Le wāw long devient un yā' long.", e: "عُصَيْفِيرٌ : moule فُعَيْعِيلٌ." },
        { q: "Touche le diminutif.", p: "قَرَأَ الْوَلَدُ *كُتَيِّبًا ثُمَّ دَخَلَ الْمَكْتَبَةَ.", i: "Cherche un mot dont la deuxième lettre a une fatha, suivie d'un yā'.", e: "كُتَيِّبًا : petit livre. الْمَكْتَبَةَ est un nom de lieu." },
        { q: "Dans « يَا بُنَيَّ », le diminutif exprime…", o: ["la tendresse", "la petitesse physique", "le mépris"], i: "Un père parle à son fils.", e: "بُنَيَّ : « mon petit », avec affection." },
        { q: "Que veut dire قُبَيْلَ الْفَجْرِ ?", o: ["Peu avant l'aube", "Peu après l'aube", "Longtemps avant l'aube"], i: "C'est le diminutif de قَبْلَ.", e: "قُبَيْلَ : « un peu avant »." },
      ],
      secret: {
        titre: "Damma, fatha, yā' : le trio du petit",
        texte: "Pour rapetisser un mot, garde trois gestes : une damma sur la première lettre, une fatha sur la deuxième, puis un yā' de diminution avec soukoun (فُعَيْلٌ). Si le mot a quatre lettres, la lettre qui suit le yā' prend une kasra (دُرَيْهِمٌ) ; si une lettre longue précède la dernière, elle devient un yā' (عُصَيْفِيرٌ, كُتَيِّبٌ). Et les féminins reprennent leur tā' marbūṭa : شُمَيْسَةٌ.",
        formule: "جَبَلٌ ← جُبَيْلٌ · دِرْهَمٌ ← دُرَيْهِمٌ · عُصْفُورٌ ← عُصَيْفِيرٌ · كِتَابٌ ← كُتَيِّبٌ",
      },
    },
  },
];
