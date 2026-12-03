import type { Ajout } from "../types";

/*
 * Le Polyglotte, arabe : leçons de grammaire ajoutées aux niveaux du palier « a ».
 * Chacune prend place juste après la leçon qu'elle prolonge (« apres »), sans rien retirer.
 */
export const AR_GRAMMAIRE_PLUS_A: Ajout[] = [
  /* ===================== A1 ===================== */
  {
    apres: "ar-phrase-nominale",
    lecon: {
      id: "ar-question",
      niveau: "A1",
      titre: "La sonnette devant la porte",
      notion: "Poser une question (الِاسْتِفْهَامُ) : هَلْ, أَ, مَنْ, مَا, أَيْنَ…",
      heros: "🙋",
      declic: {
        scene: "🙋 🔔 💬",
        image: "Une question arabe, c'est une sonnette : on la pose devant la phrase, et la phrase elle-même ne bouge pas.",
        sens: "Pour une question dont la réponse est « oui » ou « non », on place هَلْ (ou أَ) devant une phrase ordinaire : هَلْ أَنْتَ طَالِبٌ؟ Pour demander une information, on met en tête un mot interrogatif : مَنْ (qui), مَا (quoi), أَيْنَ (où), مَتَى (quand), كَيْفَ (comment), كَمْ (combien), لِمَاذَا (pourquoi), أَيُّ (quel). On répond نَعَمْ (oui), لَا (non) ou بَلَى (si).",
      },
      demo: {
        legende: { a: "le mot qui pose la question, toujours en tête", s: "le sujet", c: "le reste de la phrase", k: "la réponse : نَعَمْ, لَا, بَلَى", d: "l'article الْـ" },
        etapes: [
          { p: "[a:هَلْ] [s:أَنْتَ] [c:طَالِبٌ]؟", n: "Est-ce que tu es étudiant ? On pose هَلْ devant une phrase nominale ordinaire : rien ne change à l'intérieur." },
          { p: "[a:هَلِ] [d:الْ][s:بَيْتُ] [c:كَبِيرٌ]؟ [k:نَعَمْ]، [s:هُوَ] [c:كَبِيرٌ]. · [k:لَا]، [s:هُوَ] [c:صَغِيرٌ].", n: "La maison est-elle grande ? Oui, elle est grande. Non, elle est petite. La réponse tient dans un mot, que l'on peut faire suivre de la phrase. Devant الْـ, هَلْ prend une kasra : هَلِ الْبَيْتُ… (deux soukouns ne se suivent pas)." },
          { p: "[a:مَنْ] [s:هٰذَا]؟ هٰذَا مُعَلِّمٌ. · [a:مَا] [s:هٰذَا]؟ هٰذَا قَلَمٌ.", n: "Qui est-ce ? C'est un professeur. Qu'est-ce que c'est ? C'est un stylo. مَنْ interroge sur une personne, مَا sur une chose." },
          { p: "[a:أَيْنَ] [d:الْ][s:مَدْرَسَةُ]؟ [d:الْ][s:مَدْرَسَةُ] [c:فِي الْمَدِينَةِ]. · [a:مَتَى] [d:ال][s:دَّرْسُ]؟ [d:ال][s:دَّرْسُ] [c:غَدًا].", n: "Où est l'école ? Quand est la leçon ? أَيْنَ et مَتَى ne changent jamais : le sujet qui suit reste au nominatif." },
          { p: "[a:كَيْفَ] [s:حَالُكَ]؟ [c:أَنَا بِخَيْرٍ]. · [a:لِمَاذَا] [d:الْ][s:بَابُ] [c:مَفْتُوحٌ]؟ [k:لِأَنَّ] [d:الْ][s:جَوَّ] [c:حَارٌّ].", n: "Comment vas-tu ? Je vais bien. Pourquoi la porte est-elle ouverte ? Parce qu'il fait chaud. « Parce que » se dit لِأَنَّ, suivi d'un nom à l'accusatif." },
          { p: "[a:أَلَسْتَ] [c:طَالِبًا]؟ [k:بَلَى]، [s:أَنَا] [c:طَالِبٌ].", n: "N'es-tu pas étudiant ? Si, je suis étudiant. À une question négative, « si » se dit بَلَى." },
        ],
      },
      defi: [
        { q: "Quel mot pose une question dont la réponse est « oui » ou « non » ?", o: ["هَلْ", "مَنْ", "أَيْنَ"], i: "Les deux autres demandent une information précise.", e: "هَلْ ouvre une question à réponse نَعَمْ ou لَا." },
        { q: "« Où est la maison ? » se dit…", o: ["أَيْنَ الْبَيْتُ؟", "مَتَى الْبَيْتُ؟", "مَنِ الْبَيْتُ؟"], i: "« Où » est un mot de lieu.", e: "أَيْنَ = où ; مَتَى = quand ; مَنْ = qui." },
        { q: "Écris « quand ? » (un seul mot).", r: ["مَتَى", "متى"], i: "Il finit par un alif maqsûra.", e: "مَتَى : quand ?" },
        { q: "Touche le mot interrogatif.", p: "*مَنْ هٰذَا الرَّجُلُ؟", i: "C'est le premier mot de la question.", e: "مَنْ : qui ? Il est en tête de la phrase." },
        { q: "On te demande : أَلَسْتَ طَالِبًا؟ (N'es-tu pas étudiant ?). Tu l'es. Tu réponds…", o: ["بَلَى", "نَعَمْ", "لَا"], i: "On contredit une question négative.", e: "بَلَى : « si ». نَعَمْ confirmerait la négation." },
        { q: "Que veut dire كَيْفَ حَالُكَ؟", o: ["Comment vas-tu ?", "Où habites-tu ?", "Quel âge as-tu ?"], i: "كَيْفَ demande la manière, l'état.", e: "كَيْفَ حَالُكَ؟ : comment vas-tu ?" },
        { q: "« Pourquoi ? » se dit…", o: ["لِمَاذَا", "مَاذَا", "لِأَنَّ"], i: "Il commence par لِـ.", e: "لِمَاذَا : pourquoi ? ; لِأَنَّ : parce que ; مَاذَا : quoi ?" },
      ],
      secret: {
        titre: "Un seul mot-sonnette, et la phrase ne bouge pas",
        texte: "N'invente pas d'inversion comme en français : en arabe on pose le mot interrogatif devant la phrase telle quelle. Et un seul par question : هَلْ ne s'ajoute jamais à مَنْ ou à أَيْنَ, puisque ceux-ci posent déjà la question à eux seuls.",
        formule: "هَلْ + phrase = oui / non · أَيْنَ + phrase = un lieu",
      },
    },
  },
  {
    apres: "ar-question",
    lecon: {
      id: "ar-avoir",
      niveau: "A1",
      titre: "Chez moi, un livre",
      notion: "Dire « avoir » : عِنْدَ, لِـ, مَعَ, لَدَى",
      heros: "🎒",
      declic: {
        scene: "🙋 🎒 📘",
        image: "L'arabe n'a pas de verbe « avoir » : il pose l'objet chez la personne, comme on pose un sac chez quelqu'un.",
        sens: "« J'ai un livre » se dit عِنْدِي كِتَابٌ, mot à mot « chez moi, un livre ». On dit d'abord chez qui (عِنْدَ, لِـ, مَعَ ou لَدَى + la personne), puis ce qu'on a : toujours indéfini et au nominatif. Pour dire « je n'ai pas », on met لَيْسَ devant : لَيْسَ عِنْدِي كِتَابٌ.",
      },
      demo: {
        legende: { k: "la préposition qui dit « avoir »", o: "chez qui : le pronom attaché", s: "chez qui : un nom", n: "ce qu'on a (indéfini)", d: "l'article الْـ", a: "لَيْسَ : la négation" },
        etapes: [
          { p: "[k:عِنْدِ][o:ي] [n:كِتَابٌ].", n: "J'ai un livre. عِنْدَ + ـي : la lettre d'avant prend une kasra (عِنْدِي), comme devant « mon »." },
          { p: "[k:عِنْدَ][o:كَ] [n:قَلَمٌ]؟ · [k:عِنْدَ][o:هَا] [n:سَيَّارَةٌ].", n: "As-tu un stylo ? Elle a une voiture. Avec les autres pronoms, عِنْدَ garde sa fatha." },
          { p: "[k:عِنْدَ] [d:الْ][s:مُعَلِّمِ] [n:قَلَمٌ].", n: "Le professeur a un stylo. Avec un nom, celui-ci se met au génitif après عِنْدَ." },
          { p: "[k:لِ][o:ي] [n:أَخٌ] · [k:لَ][o:هُ] [n:أُخْتٌ] · [k:لِ][d:لْ][s:مُعَلِّمِ] [n:بِنْتٌ].", n: "J'ai un frère ; il a une sœur ; le professeur a une fille. لِـ sert surtout pour la famille. Devant un pronom, لِـ devient لَـ, sauf devant ي (لِي)." },
          { p: "[k:مَعِ][o:ي] [n:قَلَمٌ] · [k:لَدَ][o:يَّ] [n:سُؤَالٌ].", n: "J'ai un stylo sur moi ; j'ai une question. مَعَ dit « sur soi, avec soi » ; لَدَى est plus soutenu (لَدَى devient لَدَيَّ devant ي)." },
          { p: "[a:لَيْسَ] [k:عِنْدِ][o:ي] [n:كِتَابٌ]. · [a:لَيْسَ] [k:لَ][o:هُ] [n:أَخٌ].", n: "Je n'ai pas de livre ; il n'a pas de frère. On met لَيْسَ devant : le nom possédé reste au nominatif." },
        ],
      },
      defi: [
        { q: "« J'ai un livre » se dit…", o: ["عِنْدِي كِتَابٌ", "أَنَا كِتَابٌ", "هٰذَا كِتَابِي"], i: "On dit « chez moi, un livre ».", e: "عِنْدِي كِتَابٌ : عِنْدَ + ي, puis la chose possédée." },
        { q: "« Il a un frère » se dit…", o: ["لَهُ أَخٌ", "لَهَا أَخٌ", "لَكَ أَخٌ"], i: "Le pronom de « lui » est ـهُ.", e: "لَهُ أَخٌ : à lui, un frère. لَهَا serait « elle » et لَكَ « toi »." },
        { q: "Écris « chez moi » (le mot qui sert à dire « j'ai »).", r: ["عِنْدِي", "عندي"], i: "عِنْدَ + le pronom de « moi ».", e: "عِنْدِي : عِنْدَ + ـي." },
        { q: "Touche le mot qui dit « j'ai ».", p: "*عِنْدِي قَلَمٌ جَدِيدٌ", i: "Il vient en tête de la phrase.", e: "عِنْدِي : chez moi = j'ai." },
        { q: "« Je n'ai pas de stylo » se dit…", o: ["لَيْسَ عِنْدِي قَلَمٌ", "لَيْسَ عِنْدِي قَلَمًا", "عِنْدِي لَيْسَ قَلَمٌ"], i: "لَيْسَ vient en tête, et ce qu'on possède reste au nominatif.", e: "لَيْسَ عِنْدِي قَلَمٌ : le nom possédé garde la damma." },
        { q: "Quelle phrase est juste ?", o: ["عِنْدَ الْمُعَلِّمِ قَلَمٌ", "عِنْدُ الْمُعَلِّمِ قَلَمٌ", "عِنْدَ الْمُعَلِّمُ قَلَمٌ"], i: "عِنْدَ garde toujours sa fatha ; le nom qui suit est au génitif.", e: "عِنْدَ + génitif (الْمُعَلِّمِ) + chose possédée au nominatif." },
        { q: "Écris « Elle a une sœur » (deux mots).", r: ["لَهَا أُخْتٌ", "لها اخت", "لها أخت"], i: "لِـ devient لَـ devant le pronom de « elle ».", e: "لَهَا أُخْتٌ : à elle, une sœur." },
        { q: "Que répond-on pour dire « oui » à هَلْ عِنْدَكَ قَلَمٌ؟", o: ["نَعَمْ، عِنْدِي قَلَمٌ", "نَعَمْ، عِنْدَكَ قَلَمٌ", "نَعَمْ، عِنْدُهُ قَلَمٌ"], i: "La personne qui répond parle d'elle-même.", e: "On répond avec ـي (moi) : عِنْدِي قَلَمٌ." },
      ],
      secret: {
        titre: "D'abord chez qui, ensuite quoi",
        texte: "Construis toujours dans le même ordre : « chez qui » (عِنْدِي, لَهُ, مَعَهُ…), puis la chose possédée, indéfinie et au nominatif. Pour nier, ajoute seulement لَيْسَ devant : rien d'autre ne bouge. Et pour le passé, ajoute كَانَ.",
        formule: "عِنْدِي كِتَابٌ ➜ لَيْسَ عِنْدِي كِتَابٌ ➜ كَانَ عِنْدِي كِتَابٌ",
      },
    },
  },
  {
    apres: "ar-avoir",
    lecon: {
      id: "ar-il-y-a",
      niveau: "A1",
      titre: "Le décor avant l'acteur",
      notion: "« Il y a » : هُنَاكَ et le lieu placé en tête",
      heros: "🎭",
      declic: {
        scene: "🏠 🚪 🧍",
        image: "Au théâtre, on plante le décor avant de faire entrer l'acteur : d'abord « dans la maison », puis « un homme ».",
        sens: "L'arabe n'a pas de verbe « il y a ». On dit فِي الْبَيْتِ رَجُلٌ : d'abord le lieu, puis ce qu'il y a, indéfini et au nominatif. On peut aussi employer هُنَاكَ (là) : هُنَاكَ رَجُلٌ. Si l'homme est précis (défini), l'ordre redevient normal : الرَّجُلُ فِي الْبَيْتِ, « l'homme est dans la maison ».",
      },
      demo: {
        legende: { k: "la préposition du lieu", c: "le lieu (génitif)", s: "ce qu'il y a : indéfini, nominatif", a: "هُنَاكَ ou لَيْسَ", d: "l'article الْـ", j: "l'adjectif" },
        etapes: [
          { p: "[k:فِي] [d:الْ][c:بَيْتِ] [s:رَجُلٌ].", n: "Il y a un homme dans la maison : le lieu d'abord, puis l'homme indéfini." },
          { p: "[k:عَلَى] [d:ال][c:طَّاوِلَةِ] [s:كِتَابٌ] وَ[s:قَلَمٌ].", n: "Il y a un livre et un stylo sur la table. Les deux choses sont au nominatif." },
          { p: "[a:هُنَاكَ] [s:مَسْجِدٌ] [j:كَبِيرٌ].", n: "Il y a une grande mosquée. هُنَاكَ ne change jamais ; l'adjectif s'accorde avec le nom." },
          { p: "[d:ال][s:رَّجُلُ] [c:فِي الْبَيْتِ].", n: "L'homme (précis) est dans la maison : sujet défini d'abord, comme dans la phrase nominale." },
          { p: "[a:هَلْ] [k:فِي] [d:الْ][c:حَقِيبَةِ] [s:كِتَابٌ]؟ نَعَمْ.", n: "Y a-t-il un livre dans le sac ? Oui. On pose هَلْ devant, rien d'autre ne change." },
          { p: "[a:لَيْسَ] [k:فِي] [d:الْ][c:بَيْتِ] [s:أَحَدٌ]. · [a:لَيْسَ] [a:هُنَاكَ] [s:مَاءٌ].", n: "Il n'y a personne dans la maison ; il n'y a pas d'eau. لَيْسَ se place devant, et ce qu'il n'y a pas reste au nominatif." },
        ],
      },
      defi: [
        { q: "« Il y a un homme dans la maison » se dit…", o: ["فِي الْبَيْتِ رَجُلٌ", "فِي الْبَيْتِ الرَّجُلُ", "فِي الْبَيْتِ رَجُلًا"], i: "Le lieu d'abord, puis un homme indéfini au nominatif.", e: "فِي الْبَيْتِ رَجُلٌ : lieu au génitif, puis رَجُلٌ à la damma." },
        { q: "Quelle phrase dit « L'homme (précis) est dans la maison » ?", o: ["الرَّجُلُ فِي الْبَيْتِ", "فِي الْبَيْتِ رَجُلٌ", "هُنَاكَ رَجُلٌ"], i: "Le sujet est défini : il ouvre la phrase.", e: "Un sujet défini garde sa place : الرَّجُلُ فِي الْبَيْتِ." },
        { q: "Écris « là, il y a » (un seul mot, avec كَ à la fin).", r: ["هُنَاكَ", "هناك"], i: "Il commence par هـ et finit par ـكَ.", e: "هُنَاكَ : là-bas, il y a." },
        { q: "Touche le sujet indéfini (ce qu'« il y a »).", p: "فِي الْحَقِيبَةِ *كِتَابٌ", i: "C'est le dernier mot de la phrase.", e: "كِتَابٌ : ce qu'il y a dans le sac." },
        { q: "« Il n'y a pas d'eau » se dit…", o: ["لَيْسَ هُنَاكَ مَاءٌ", "لَا هُنَاكَ مَاءٌ", "هُنَاكَ لَيْسَ مَاءٌ"], i: "La négation d'une phrase sans verbe, c'est لَيْسَ en tête.", e: "لَيْسَ هُنَاكَ مَاءٌ." },
        { q: "Que veut dire الْمَسْجِدُ هُنَاكَ ?", o: ["La mosquée est là-bas", "Il y a une mosquée", "La mosquée est ici"], i: "Le nom est défini (الْـ).", e: "Avec un nom défini, هُنَاكَ veut simplement dire « là-bas »." },
        { q: "Dans فِي الْبَيْتِ رَجُلٌ, quel mot est le sujet (الْمُبْتَدَأُ) ?", o: ["رَجُلٌ", "الْبَيْتِ", "فِي"], i: "C'est celui dont on dit « il y a ».", e: "رَجُلٌ est le sujet, placé après son khabar (فِي الْبَيْتِ)." },
      ],
      secret: {
        titre: "Indéfini ? Il passe après",
        texte: "Quand le sujet est indéfini (« un homme », « un livre »), il n'ouvre pas la phrase : on commence par le lieu. Quand il est défini (« l'homme », « le livre »), il reprend sa place de sujet. Teste-toi avec l'article : sans الْـ, le lieu passe devant.",
        formule: "فِي الْبَيْتِ رَجُلٌ (il y a un homme) · الرَّجُلُ فِي الْبَيْتِ (l'homme est dans la maison)",
      },
    },
  },
  {
    apres: "ar-genre",
    lecon: {
      id: "ar-ism-fil-harf",
      niveau: "A1",
      titre: "Trois tiroirs pour tous les mots",
      notion: "Nom, verbe, particule (اِسْمٌ, فِعْلٌ, حَرْفٌ) et les signes qui les font reconnaître",
      heros: "🗄️",
      declic: {
        scene: "🗄️ 🏷️ ⏳ 🔗",
        image: "Tout mot arabe se range dans l'un de trois tiroirs : le nom, qui désigne un être ou une chose ; le verbe, qui raconte une action dans le temps ; la particule, un petit lien qui ne dit rien toute seule.",
        sens: "اِسْمٌ (le nom) désigne quelqu'un ou quelque chose : كِتَابٌ, بَيْتٌ, مُحَمَّدٌ. فِعْلٌ (le verbe) dit une action située dans le temps : كَتَبَ, يَكْتُبُ. حَرْفٌ (la particule) est un petit mot-outil — فِي, مِنْ, هَلْ, وَ — qui n'a de sens qu'avec un autre mot. Pour classer un mot, on ne devine pas : on cherche son signe de reconnaissance, devant ou après lui.",
      },
      demo: {
        legende: { n: "le nom (اِسْمٌ)", v: "le verbe (فِعْلٌ)", k: "la particule (حَرْفٌ)", a: "le signe qui fait reconnaître le verbe", d: "l'article الْـ, signe du nom" },
        etapes: [
          { p: "[v:ذَهَبَ] [n:مُحَمَّدٌ] [k:إِلَى] [d:الْ][n:مَسْجِدِ].", n: "Muḥammad est allé à la mosquée. Les trois familles dans une seule phrase : ذَهَبَ est un verbe, مُحَمَّدٌ et الْمَسْجِدِ sont des noms, إِلَى est une particule." },
          { p: "[d:الْ][n:كِتَابُ] · [n:كِتَابٌ] · [k:فِي] [n:بَيْتٍ].", n: "Trois signes du nom : l'article الْـ au début (الْكِتَابُ), le tanwîn à la fin (كِتَابٌ), une préposition devant (فِي بَيْتٍ : le mot qui suit فِي est un nom). Un seul de ces signes suffit." },
          { p: "[a:قَدْ] [v:نَجَحَ] · [a:سَ][v:يَنْجَحُ] · [a:سَوْفَ] [v:يَنْجَحُ] · [a:لَمْ] [v:يَنْجَحْ].", n: "Quatre signes du verbe, placés devant lui : قَدْ (déjà, vraiment), سَـ et سَوْفَ (le futur), لَمْ (la négation du passé). Ce sont eux-mêmes de petites particules, qui n'entrent que devant un verbe." },
          { p: "[v:جَلَسَ][a:تْ] [n:فَاطِمَةُ] · [n:مَدْرَسَةٌ].", n: "Après le verbe, le signe est le tâ' muet du féminin (تَاءُ التَّأْنِيثِ السَّاكِنَةُ) : un ت avec un soukoun, qui dit qu'une femme agit. Ne le confonds pas avec la ة de مَدْرَسَةٌ : celle-ci termine un nom, et porte un tanwîn." },
          { p: "[k:هَلْ] [v:نَجَحَ] [n:أَخُوكَ]؟", n: "Ton frère a-t-il réussi ? هَلْ est une particule : seule, elle ne dit rien ; il lui faut la phrase qu'elle introduit. Elle n'a ni les signes du nom (pas d'article, pas de tanwîn), ni ceux du verbe." },
          { p: "[a:قَدْ] [v:أَفْلَحَ] [d:الْ][n:مُؤْمِنُونَ]. · [a:لَمْ] [v:يَلِدْ] وَ[a:لَمْ] [v:يُولَدْ].", n: "Coran 23:1 : les croyants ont assurément réussi. قَدْ est le signe qui annonce le verbe أَفْلَحَ ; الْمُؤْمِنُونَ, avec l'article, est un nom. Coran 112:3 : Il n'a pas engendré et n'a pas été engendré. Deux fois لَمْ, deux fois un verbe juste derrière : le signe et le verbe vont ensemble." },
        ],
      },
      defi: [
        { q: "Combien y a-t-il de sortes de mots en arabe ?", o: ["trois : nom, verbe, particule", "deux : nom et verbe", "quatre : nom, verbe, adjectif, particule"], i: "L'adjectif est un nom qui décrit.", e: "Trois sortes : اِسْمٌ (nom), فِعْلٌ (verbe), حَرْفٌ (particule). L'adjectif et le pronom comptent parmi les noms." },
        { q: "Quel mot est un nom ?", o: ["بَيْتٌ", "فِي", "لَمْ"], i: "Cherche le tanwîn à la fin.", e: "بَيْتٌ porte un tanwîn : c'est un nom. فِي et لَمْ sont des particules." },
        { q: "Dans « سَيَكْتُبُ أَخِي », quel signe montre que يَكْتُبُ est un verbe ?", o: ["le سَـ placé devant lui", "l'article الْـ", "le tanwîn à la fin"], i: "Pense au futur.", e: "سَـ annonce un verbe à l'inaccompli. Un nom, lui, aurait l'article ou le tanwîn." },
        { q: "Touche le verbe.", p: "*كَتَبَتْ فَاطِمَةُ رِسَالَةً", i: "Cherche le ت muet, avec un soukoun, à la fin d'un mot.", e: "كَتَبَتْ : verbe, reconnu au tâ' muet du féminin. فَاطِمَةُ et رِسَالَةً sont des noms." },
        { q: "Dans « فِي الْبَيْتِ », quelle sorte de mot est فِي ?", o: ["une particule", "un nom", "un verbe"], i: "Elle n'a de sens qu'avec le mot qui la suit.", e: "فِي est une particule (حَرْفٌ) : seule, elle ne désigne rien et n'exprime aucune action." },
        { q: "Écris le mot arabe qui veut dire « nom » (la première famille de mots).", r: ["اِسْمٌ", "اسم", "إِسْمٌ"], i: "Il commence par un alif de liaison, sans tête de hamza.", e: "اِسْمٌ : le nom ; فِعْلٌ : le verbe ; حَرْفٌ : la particule." },
        { q: "Dans « قَدْ أَفْلَحَ الْمُؤْمِنُونَ », quel mot est le verbe ?", o: ["أَفْلَحَ", "قَدْ", "الْمُؤْمِنُونَ"], i: "Le verbe est celui que قَدْ précède.", e: "قَدْ est le signe ; le verbe est أَفْلَحَ (il a réussi)." },
      ],
      secret: {
        titre: "Cherche le signe, pas le sens",
        texte: "Pour classer un mot, ne te fie pas à ce qu'il « veut dire » : cherche son signe. L'article, le tanwîn ou une préposition devant : c'est un nom. قَدْ, سَـ, سَوْفَ ou لَمْ devant, ou un tâ' muet à la fin (كَتَبَتْ) : c'est un verbe. Aucun de ces signes, et un sens qui n'existe qu'avec un autre mot : c'est une particule.",
        formule: "اِسْمٌ : الْـ · تَنْوِينٌ · حَرْفُ جَرٍّ قَبْلَهُ — فِعْلٌ : قَدْ · سَ · سَوْفَ · لَمْ قَبْلَهُ · تَاءٌ سَاكِنَةٌ بَعْدَهُ",
      },
    },
  },

  /* ===================== A2 ===================== */
  {
    apres: "ar-prepositions",
    lecon: {
      id: "ar-prepositions-pronoms",
      niveau: "A2",
      titre: "Les prépositions qui s'habillent",
      notion: "Les prépositions avec les pronoms attachés (لِي, مِنِّي, عَلَيْهِ, بِهِ…)",
      heros: "🧥",
      declic: {
        scene: "🧭 👤 🧥",
        image: "Une préposition seule est nue ; quand une personne s'y colle, elle s'habille, et parfois elle change de voyelle pour que l'habit tombe bien.",
        sens: "Après une préposition, le pronom ne s'écrit pas à part : il se colle à elle. فِي + هُ donne فِيهِ (en lui), عَلَى + هُ donne عَلَيْهِ (sur lui), مَعَ + هُمْ donne مَعَهُمْ (avec eux). Trois changements à connaître : la kasra fait passer ـهُ à ـهِ, le ى de عَلَى, إِلَى, لَدَى devient يْ, et مِنْ, عَنْ doublent leur nûn devant ي et نَا.",
      },
      demo: {
        legende: { k: "la préposition", o: "le pronom attaché", x: "la lettre qui change", n: "le nom", d: "l'article الْـ", s: "le sujet" },
        etapes: [
          { p: "[k:لِ][o:ي] · [k:لَ][o:كَ] · [k:لَ][o:هُ] · [k:لَ][o:نَا]", n: "À moi, à toi, à lui, à nous. لِـ devient لَـ devant tous les pronoms, sauf ي (لِي)." },
          { p: "[k:مِنِّ][o:ي] · [k:عَنِّ][o:ي] · [k:مِنَّا] · [k:عَنَّا]", n: "De moi, à mon sujet, de nous, à notre sujet : مِنْ et عَنْ doublent leur nûn devant ي et نَا." },
          { p: "[k:عَلَيْ][o:هِ] · [k:إِلَيْ][o:كَ] · [k:لَدَيْ][o:هِ] · [k:عَلَيَّ]", n: "Sur lui, vers toi, auprès de lui, sur moi : le ى devient يْ (et يَّ devant ي)." },
          { p: "[k:بِ][o:هِ] · [k:فِي][o:هِ] · [k:بِ][o:هَا] · [k:فِي][o:هَا]", n: "Par lui, en lui, par elle, en elle : après une kasra ou un yâ, ـهُ devient ـهِ ; ـهَا ne change pas." },
          { p: "[k:مَعَ][o:هُ] · [k:مَعَ][o:هُمْ] · [k:مِنْ][o:هُمْ] · [k:بِ][o:هِمْ]", n: "Avec lui, avec eux, d'eux, par eux : après fatha ou soukoun, ـهُمْ reste ـهُمْ ; après kasra, il devient ـهِمْ." },
          { p: "[k:عَلَيْ][o:هَا] [s:كِتَابٌ]. · [d:الْ][s:كِتَابُ] [k:مَعِ][o:ي].", n: "Sur elle (la table), il y a un livre. Le livre est avec moi : مَعَ devient مَعِي." },
        ],
      },
      defi: [
        { q: "« Sur lui » se dit…", o: ["عَلَيْهِ", "عَلَاهُ", "عَلَيْهُ"], i: "Le ى de عَلَى devient يْ, et ـهُ devient ـهِ.", e: "عَلَيْهِ : sur lui." },
        { q: "« De moi » se dit…", o: ["مِنِّي", "مِنَّا", "عَنِّي"], i: "مِنْ + ي : le nûn est doublé.", e: "مِنِّي : de moi ; مِنَّا : de nous ; عَنِّي : au sujet de moi." },
        { q: "Écris « avec eux ».", r: ["مَعَهُمْ", "معهم"], i: "مَعَ + le pronom de « eux ».", e: "مَعَهُمْ : après une fatha, ـهُمْ reste tel quel." },
        { q: "Écris « vers toi » (à un homme).", r: ["إِلَيْكَ", "اليك", "إليك"], i: "إِلَى + ـكَ : le ى devient يْ.", e: "إِلَيْكَ : vers toi." },
        { q: "Touche la forme qui veut dire « en lui ».", p: "*فِيهِ وَمَعَهُ وَمِنْهُ", i: "Cherche la préposition فِي.", e: "فِيهِ : en lui ; مَعَهُ : avec lui ; مِنْهُ : de lui." },
        { q: "« Par lui » (au moyen de lui) se dit…", o: ["بِهِ", "بِهُ", "بَهِ"], i: "Une kasra sur le bâ, donc ـهِ.", e: "بِهِ : ـهُ prend la kasra après la kasra du bâ." },
        { q: "« À nous » se dit…", o: ["لَنَا", "لِنَا", "لَنَّا"], i: "Devant un pronom (sauf ي), لِـ devient لَـ.", e: "لَنَا : à nous." },
        { q: "« Sur moi » se dit…", o: ["عَلَيَّ", "عَلَيْهِ", "عَلَيْكَ"], i: "عَلَى + ي : le ى devient يَّ.", e: "عَلَيَّ : sur moi ; عَلَيْهِ : sur lui ; عَلَيْكَ : sur toi." },
      ],
      secret: {
        titre: "Le ى se déguise en ي, le ـهُ imite la kasra",
        texte: "Deux gestes suffisent. 1. Un ى final (عَلَى, إِلَى, لَدَى) ne supporte pas un pronom : il se change en يْ (عَلَيْهِ, إِلَيْكَ). 2. ـهُ et ـهُمْ copient la voyelle qui précède : kasra ou yâ, ils deviennent ـهِ, ـهِمْ (بِهِ, فِيهِ, عَلَيْهِمْ) ; fatha ou soukoun, ils restent (مَعَهُ, لَهُ, مِنْهُ).",
        formule: "عَلَى ➜ عَلَيْهِ · بِ ➜ بِهِ · مَعَ ➜ مَعَهُ · مِنْ ➜ مِنْهُ",
      },
    },
  },
  {
    apres: "ar-prepositions-pronoms",
    lecon: {
      id: "ar-adverbes-lieu-temps",
      niveau: "A2",
      titre: "Les panneaux de la route",
      notion: "Les adverbes de lieu et de temps (الظَّرْفُ) : فَوْقَ, تَحْتَ, قَبْلَ, بَعْدَ…",
      heros: "🚏",
      declic: {
        scene: "⬆️ ⬇️ ➡️ ⬅️",
        image: "Ces mots sont des panneaux de route : chacun reste planté à la même place, avec sa fatha, et montre le nom qui le suit, qui baisse la tête.",
        sens: "Les mots de lieu (فَوْقَ au-dessus, تَحْتَ sous, أَمَامَ devant, خَلْفَ derrière, بَيْنَ entre, عِنْدَ chez) et de temps (قَبْلَ avant, بَعْدَ après, أَثْنَاءَ pendant) se placent devant un nom. Employés seuls dans la phrase, ils sont à la fatha, et le nom qui suit est au génitif : فَوْقَ الطَّاوِلَةِ. D'autres mots vivent seuls : الْآنَ (maintenant), هُنَا (ici), أَمْسِ (hier), غَدًا (demain).",
      },
      demo: {
        legende: { k: "le mot de lieu ou de temps (à la fatha)", c: "le nom qui suit (au génitif)", n: "le sujet", d: "l'article الْـ", o: "le pronom attaché" },
        etapes: [
          { p: "[d:الْ][n:كِتَابُ] [k:فَوْقَ] [d:ال][c:طَّاوِلَةِ]. · [d:الْ][n:قِطَّةُ] [k:تَحْتَ] [d:ال][c:طَّاوِلَةِ].", n: "Le livre est sur la table (au-dessus) ; le chat est sous la table. Le mot de lieu garde sa fatha, la table prend la kasra." },
          { p: "[d:الْ][n:وَلَدُ] [k:أَمَامَ] [d:الْ][c:بَابِ]. · [d:الْ][n:بِنْتُ] [k:خَلْفَ] [d:الْ][c:بَابِ].", n: "Le garçon est devant la porte ; la fille est derrière la porte." },
          { p: "[k:بَيْنَ] [d:الْ][c:بَيْتِ] وَ[d:الْ][c:مَسْجِدِ] [n:شَجَرَةٌ].", n: "Il y a un arbre entre la maison et la mosquée. بَيْنَ demande deux termes, reliés par وَ." },
          { p: "[k:قَبْلَ] [d:ال][c:دَّرْسِ] · [k:بَعْدَ] [d:ال][c:صَّلَاةِ] · [k:أَثْنَاءَ] [d:ال][c:دَّرْسِ]", n: "Avant la leçon, après la prière, pendant la leçon : les mots de temps se construisent comme ceux de lieu." },
          { p: "[k:فَوْقَ][o:هُ] · [k:تَحْتَ][o:هَا] · [k:أَمَامَ][o:نَا] · [k:بَعْدَ][o:هُ]", n: "Au-dessus de lui, sous elle, devant nous, après lui : le pronom se colle, et la fatha reste." },
          { p: "[d:ال][n:دَّرْسُ] [k:غَدًا]. · [d:الْ][n:كِتَابُ] [k:هُنَا]. · [k:الْآنَ] · [k:أَمْسِ]", n: "La leçon est demain ; le livre est ici ; maintenant ; hier. Ces mots-là n'ont aucun nom derrière eux." },
        ],
      },
      defi: [
        { q: "Que veut dire تَحْتَ ?", o: ["sous", "sur", "devant"], i: "C'est le contraire de فَوْقَ.", e: "تَحْتَ : sous ; فَوْقَ : au-dessus ; أَمَامَ : devant." },
        { q: "« Devant la maison » se dit…", o: ["أَمَامَ الْبَيْتِ", "أَمَامُ الْبَيْتِ", "أَمَامَ الْبَيْتُ"], i: "Le mot de lieu garde la fatha ; le nom qui suit est au génitif.", e: "أَمَامَ الْبَيْتِ : fatha, puis kasra." },
        { q: "Écris « derrière » (un seul mot).", r: ["خَلْفَ", "خلف"], i: "Trois lettres : خ ل ف.", e: "خَلْفَ : derrière." },
        { q: "Écris « demain » (avec le tanwîn).", r: ["غَدًا", "غدا", "غداً"], i: "Il commence par غ.", e: "غَدًا : demain." },
        { q: "Touche le mot qui veut dire « maintenant ».", p: "الدَّرْسُ هُنَا *الْآنَ", i: "Il commence par ال et un alif à madda.", e: "الْآنَ : maintenant." },
        { q: "« Hier » se dit…", o: ["أَمْسِ", "غَدًا", "الْآنَ"], i: "Le mot finit par une kasra.", e: "أَمْسِ : hier ; غَدًا : demain ; الْآنَ : maintenant." },
        { q: "« Entre la maison et la mosquée » se dit…", o: ["بَيْنَ الْبَيْتِ وَالْمَسْجِدِ", "بَيْنَ الْبَيْتِ أَوِ الْمَسْجِدِ", "بَيْنَ الْبَيْتُ وَالْمَسْجِدُ"], i: "بَيْنَ lie deux termes avec وَ ; les deux noms sont au génitif.", e: "بَيْنَ A وَ B : entre A et B." },
      ],
      secret: {
        titre: "Fatha devant, kasra derrière",
        texte: "Ces mots n'ont jamais d'article ni de tanwîn : فَوْقَ, pas الْفَوْقُ. Ils gardent la fatha et le nom qui les suit prend la kasra. Une seule exception, où ils prennent eux-mêmes la kasra : après une préposition, ils deviennent génitifs (مِنْ تَحْتِ الطَّاوِلَةِ, de sous la table).",
        formule: "فَوْقَ الطَّاوِلَةِ · قَبْلَ الدَّرْسِ · مِنْ تَحْتِ الطَّاوِلَةِ",
      },
    },
  },
  {
    apres: "ar-adjectif",
    lecon: {
      id: "ar-nisba",
      niveau: "A2",
      titre: "Le passeport de la ville",
      notion: "L'adjectif de relation (النِّسْبَةُ) : مِصْرُ ➜ مِصْرِيٌّ",
      heros: "🛂",
      declic: {
        scene: "🌍 🛂 🙋",
        image: "Le nisba est un tampon de passeport : on appose ـِيٌّ à la fin d'un nom de lieu ou de groupe, et il devient « de là-bas ».",
        sens: "Pour dire « d'Égypte », « arabe », « français », « de La Mecque », l'arabe ajoute ـِيٌّ au nom : مِصْرُ donne مِصْرِيٌّ, الْعَرَبُ donne عَرَبِيٌّ, فَرَنْسَا donne فَرَنْسِيٌّ, مَكَّةُ donne مَكِّيٌّ. On retire d'abord ce qui gêne (article, ة, voyelle finale), on pose une kasra, puis يٌّ. C'est un adjectif : il s'accorde.",
      },
      demo: {
        legende: { r: "le nom d'origine, nettoyé", t: "la terminaison du nisba (يٌّ, يَّةٌ, يُّونَ)", n: "le nom", j: "le nisba", d: "l'article الْـ" },
        etapes: [
          { p: "[r:مِصْرِ][t:يٌّ] · [r:فَرَنْسِ][t:يٌّ] · [r:عَرَبِ][t:يٌّ]", n: "Égyptien, français, arabe. De مِصْرُ, فَرَنْسَا, الْعَرَبُ : on retire l'article, la damma ou l'alif final, puis on ajoute une kasra et يٌّ." },
          { p: "[r:مَكِّ][t:يٌّ] · [r:مَغْرِبِ][t:يٌّ] · [r:إِسْلَامِ][t:يٌّ]", n: "Mecquois, marocain, islamique. De مَكَّةُ, الْمَغْرِبُ, الْإِسْلَامُ : la ة et l'article disparaissent." },
          { p: "[d:الْ][n:مُعَلِّمُ] [j:مِصْرِيٌّ] · [d:الْ][n:مُعَلِّمَةُ] [j:مِصْرِيَّةٌ]", n: "Le professeur est égyptien ; la professeure est égyptienne. Le féminin : ـِيَّةٌ." },
          { p: "[n:مِصْرِيَّانِ] · [n:مِصْرِيَّتَانِ] · [n:مِصْرِيُّونَ] · [n:مِصْرِيَّاتٌ]", n: "Deux Égyptiens, deux Égyptiennes, des Égyptiens, des Égyptiennes : duel en ـِيَّانِ et ـِيَّتَانِ, pluriel masculin en ـِيُّونَ, pluriel féminin en ـِيَّاتٌ." },
          { p: "[r:ذَهَبِ][t:يٌّ] · [r:وَرْدِ][t:يٌّ] · [r:فِضِّ][t:يٌّ] · [n:سَيَّارَةٌ] [j:ذَهَبِيَّةٌ]", n: "Doré, rose, argenté ; une voiture dorée. Beaucoup de couleurs sont des nisba tirés d'un nom : ذَهَبٌ (or), وَرْدٌ (rose, la fleur), فِضَّةٌ (argent, la ة tombe et le ضّ garde sa chadda). Elles s'accordent comme tout nisba : ـِيَّةٌ au féminin." },
          { p: "[d:ال][n:لُّغَةُ] [d:الْ][j:عَرَبِيَّةُ]", n: "La langue arabe : لُغَةٌ est féminin, le nisba prend ـِيَّةٌ ; avec الْـ, on a الْعَرَبِيَّةُ." },
        ],
      },
      defi: [
        { q: "« Égyptien » (masculin) se dit…", o: ["مِصْرِيٌّ", "مِصْرِيَّةٌ", "مِصْرِيُّونَ"], i: "Le masculin singulier finit par ـِيٌّ.", e: "مِصْرِيٌّ : masculin ; مِصْرِيَّةٌ : féminin ; مِصْرِيُّونَ : pluriel." },
        { q: "Le féminin de عَرَبِيٌّ est…", o: ["عَرَبِيَّةٌ", "عَرَبِيٌّ", "عَرَبِيَّانِ"], i: "On ajoute ة après يَّ.", e: "عَرَبِيَّةٌ : arabe (féminin)." },
        { q: "Écris « français » (masculin, d'après فَرَنْسَا).", r: ["فَرَنْسِيٌّ", "فرنسي"], i: "L'alif final tombe ; on ajoute يٌّ.", e: "فَرَنْسِيٌّ." },
        { q: "Touche le nisba.", p: "هٰذَا رَجُلٌ *مَكِّيٌّ مِنْ مَكَّةَ", i: "Il finit par ـِيٌّ.", e: "مَكِّيٌّ : de La Mecque." },
        { q: "« La langue arabe » se dit…", o: ["اللُّغَةُ الْعَرَبِيَّةُ", "اللُّغَةُ الْعَرَبِيُّ", "اللُّغَةُ الْعَرَبُ"], i: "لُغَةٌ est féminin : le nisba aussi.", e: "الْعَرَبِيَّةُ : nisba au féminin, avec l'article." },
        { q: "« Des Égyptiens » (hommes, pluriel) se dit…", o: ["مِصْرِيُّونَ", "مِصْرِيَّاتٌ", "مِصْرِيَّانِ"], i: "Pluriel masculin : ـُونَ.", e: "مِصْرِيُّونَ ; مِصْرِيَّاتٌ : des Égyptiennes ; مِصْرِيَّانِ : deux Égyptiens." },
        { q: "Que devient الْـ de الْعَرَبُ dans le nisba عَرَبِيٌّ ?", o: ["il disparaît", "il reste", "il se place à la fin"], i: "Compare الْعَرَبُ et عَرَبِيٌّ.", e: "On retire l'article avant d'ajouter ـِيٌّ ; on le remet si besoin devant le nisba." },
      ],
      secret: {
        titre: "On nettoie, on met la kasra, on ajoute يّ",
        texte: "Trois gestes, dans cet ordre : 1. retire l'article, la ة ou l'alif final ; 2. mets une kasra sur la dernière lettre qui reste ; 3. ajoute يٌّ. Pour le féminin, ajoute ة (مِصْرِيٌّ ➜ مِصْرِيَّةٌ) ; pour le pluriel, ـُونَ ou ـَاتٌ sur la base يّ.",
        formule: "مَكَّةُ ➜ مَكِّيٌّ · الْعَرَبُ ➜ عَرَبِيٌّ · فَرَنْسَا ➜ فَرَنْسِيٌّ",
      },
    },
  },
  {
    apres: "ar-pluriels-brises",
    lecon: {
      id: "ar-ordinaux-heure",
      niveau: "A2",
      titre: "La file d'attente et l'horloge",
      notion: "Les nombres ordinaux (الْأَوَّلُ, الثَّانِي…), l'heure, les jours et les mois",
      heros: "🕒",
      declic: {
        scene: "1️⃣ 2️⃣ 🕒",
        image: "Les ordinaux sont des gens dans une file d'attente : chacun porte un numéro de rang, et suit le nom qu'il décrit comme un adjectif.",
        sens: "« Premier, deuxième, troisième… » se disent الْأَوَّلُ, الثَّانِي, الثَّالِثُ… jusqu'à الْعَاشِرُ. Ce sont des adjectifs : ils suivent le nom et s'accordent (الْمَدْرَسَةُ الْأُولَى). Pour l'heure, on dit « l'heure, la troisième » : السَّاعَةُ الثَّالِثَةُ, avec l'ordinal au féminin, puis وَالنِّصْفُ pour « et demie ».",
      },
      demo: {
        legende: { n: "le nom", d: "l'article الْـ", j: "l'ordinal (adjectif)", k: "وَ ou إِلَّا", c: "la fraction : النِّصْفُ, رُبْعًا" },
        etapes: [
          { p: "[d:ال][n:دَّرْسُ] [d:الْ][j:أَوَّلُ] · [d:ال][n:دَّرْسُ] [j:الثَّانِي] · [d:ال][n:دَّرْسُ] [d:ال][j:ثَّالِثُ]", n: "Le premier, le deuxième, le troisième cours. L'ordinal suit le nom et prend l'article comme lui." },
          { p: "[j:الرَّابِعُ] · [j:الْخَامِسُ] · [j:السَّادِسُ] · [j:السَّابِعُ] · [j:الثَّامِنُ] · [j:التَّاسِعُ] · [j:الْعَاشِرُ]", n: "Du quatrième au dixième, au masculin : tous sur le moule فَاعِلٌ, avec l'article." },
          { p: "[d:الْ][n:بِنْتُ] [d:الْ][j:أُولَى] · [d:الْ][n:مَدْرَسَةُ] [d:ال][j:ثَّانِيَةُ] · [d:ال][n:سَّيَّارَةُ] [d:ال][j:ثَّالِثَةُ]", n: "La première fille, la deuxième école, la troisième voiture : au féminin, الْأُولَى, puis ـَةٌ (الثَّانِيَةُ, الثَّالِثَةُ…)." },
          { p: "[d:ال][n:سَّاعَةُ] [d:ال][j:ثَّالِثَةُ] [k:وَ][c:النِّصْفُ].", n: "Il est trois heures et demie. السَّاعَةُ est féminin : l'ordinal aussi." },
          { p: "[d:ال][n:سَّاعَةُ] [d:ال][j:رَّابِعَةُ] [k:إِلَّا] [c:رُبْعًا]. · [d:ال][n:سَّاعَةُ] [d:ال][j:رَّابِعَةُ] [k:وَ][c:الرُّبْعُ].", n: "Quatre heures moins le quart (3 h 45) ; quatre heures et quart (4 h 15)." },
          { p: "[n:يَوْمُ] [d:الْ][c:جُمُعَةِ] · [n:يَوْمُ] [d:ال][c:سَّبْتِ] · [n:شَهْرُ] [c:رَمَضَانَ]", n: "Le vendredi, le samedi, le mois de Ramadan : le jour et le mois se disent avec يَوْمُ et شَهْرُ, suivis du nom au génitif." },
        ],
      },
      defi: [
        { q: "« Le troisième » (masculin) se dit…", o: ["الثَّالِثُ", "الثَّالِثَةُ", "ثَلَاثَةٌ"], i: "Ordinal masculin : pas de ـَةٌ.", e: "الثَّالِثُ (masculin) ; الثَّالِثَةُ (féminin) ; ثَلَاثَةٌ (trois)." },
        { q: "« La première école » se dit…", o: ["الْمَدْرَسَةُ الْأُولَى", "الْمَدْرَسَةُ الْأَوَّلُ", "الْأُولَى الْمَدْرَسَةُ"], i: "Féminin, et l'ordinal suit le nom.", e: "مَدْرَسَةٌ est féminin : الْأُولَى." },
        { q: "Écris « le dixième » (masculin).", r: ["الْعَاشِرُ", "العاشر"], i: "Il commence par ال puis ع.", e: "الْعَاشِرُ." },
        { q: "Touche l'ordinal.", p: "الدَّرْسُ *الثَّالِثُ", i: "Il suit le nom.", e: "الثَّالِثُ : troisième." },
        { q: "« Trois heures et demie » se dit…", o: ["السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ", "السَّاعَةُ الثَّالِثَةُ إِلَّا رُبْعًا", "السَّاعَةُ الثَّالِثَةُ وَالرُّبْعُ"], i: "« Demie » = النِّصْفُ.", e: "وَالنِّصْفُ : et demie ; وَالرُّبْعُ : et quart ; إِلَّا رُبْعًا : moins le quart." },
        { q: "« Vendredi » se dit…", o: ["يَوْمُ الْجُمُعَةِ", "يَوْمُ السَّبْتِ", "يَوْمُ الْخَمِيسِ"], i: "Le jour de la prière communautaire.", e: "الْجُمُعَةُ : vendredi ; السَّبْتُ : samedi ; الْخَمِيسُ : jeudi." },
        { q: "Pourquoi dit-on السَّاعَةُ الثَّالِثَةُ (avec ـَةٌ) ?", o: ["Parce que السَّاعَةُ est féminin", "Parce que c'est un pluriel", "Parce que c'est un verbe"], i: "L'ordinal est un adjectif.", e: "Un adjectif s'accorde avec son nom : السَّاعَةُ (féminin) ➜ الثَّالِثَةُ." },
      ],
      secret: {
        titre: "L'ordinal est un adjectif, l'heure est féminine",
        texte: "Tu sais déjà accorder un adjectif : il suit le nom, prend le même genre et le même article. L'ordinal fait pareil. Pour l'heure, le nom est السَّاعَةُ (féminin), donc ordinal en ـَةٌ. Retiens l'ordre : l'heure, puis وَ ou إِلَّا, puis la fraction.",
        formule: "السَّاعَةُ الثَّالِثَةُ وَالنِّصْفُ · الدَّرْسُ الثَّالِثُ",
      },
    },
  },
  {
    apres: "ar-ordinaux-heure",
    lecon: {
      id: "ar-ta-marbuta-alif-maqsura",
      niveau: "A2",
      titre: "Les quatre lettres jumelles",
      notion: "Écrire sans faute : ة et ت, ى et ي",
      heros: "✍️",
      declic: {
        scene: "ة ت ى ي",
        image: "Ces quatre lettres sont deux paires de jumeaux : on les distingue à l'oreille et à l'arrivée d'un pronom.",
        sens: "La tâ marbûta ة n'existe qu'à la fin d'un nom ou d'un adjectif féminin, et se lit -a à la pause (مَدْرَسَةٌ). Dès qu'un pronom s'y colle, elle se « rouvre » en ت (مَدْرَسَتُهُ). De même, l'alif maqsûra ى se lit -â et n'a pas de points ; devant un pronom, il devient ا dans un nom (مُسْتَشْفَاهُ) et يْ dans une préposition (عَلَيْهِ). Le yâ ي, lui, ne change jamais.",
      },
      demo: {
        legende: { r: "la base du mot", x: "la lettre qui change", o: "le pronom attaché", t: "la terminaison", n: "le nom", k: "la préposition" },
        etapes: [
          { p: "[n:مَدْرَسَةٌ] ➜ [r:مَدْرَسَ][x:تُ][o:هُ]", n: "Son école : ة se rouvre en ت quand un pronom arrive." },
          { p: "[r:مُعَلِّمَ][x:تِ][o:ي] · [r:سَيَّارَ][x:تُ][o:نَا]", n: "Ma professeure, notre voiture : même règle devant ي et نَا." },
          { p: "[r:مُعَلِّمَ][t:اتٌ] · [r:سَيَّارَ][t:اتٌ]", n: "Les professeures, les voitures : au pluriel en ـَاتٌ, la ة disparaît et ت s'écrit tout seul." },
          { p: "[r:كَتَبَ][x:تْ] · [n:بِنْتٌ] · [n:أُخْتٌ]", n: "Elle a écrit, une fille, une sœur : ici le ت est un vrai tâ (on lit -t), il ne devient jamais ة." },
          { p: "[n:الْمُسْتَشْفَى] ➜ [r:مُسْتَشْفَ][x:ا][o:هُ]", n: "L'hôpital, son hôpital : le ى d'un nom devient ا devant le pronom." },
          { p: "[k:عَلَ][x:ى] ➜ [k:عَلَ][x:يْ][o:هِ] · [k:فِي] ➜ [k:فِي][o:هِ]", n: "Sur, sur lui ; dans, en lui : le ى d'une préposition devient يْ ; le ي de فِي ne bouge pas." },
        ],
      },
      defi: [
        { q: "« Son école (à lui) » se dit…", o: ["مَدْرَسَتُهُ", "مَدْرَسَةُهُ", "مَدْرَسُهُ"], i: "Devant un pronom, ة se rouvre.", e: "مَدْرَسَتُهُ : ة devient ت." },
        { q: "« Son hôpital (à lui) » se dit…", o: ["مُسْتَشْفَاهُ", "مُسْتَشْفَيْهُ", "مُسْتَشْفَهُ"], i: "Le ى d'un nom devient ا devant le pronom.", e: "مُسْتَشْفَاهُ : مُسْتَشْفَى + هُ." },
        { q: "Écris « sur lui ».", r: ["عَلَيْهِ", "عليه"], i: "Le ى d'une préposition devient يْ.", e: "عَلَيْهِ." },
        { q: "Touche le mot où ت est un vrai tâ (pas une tâ marbûta).", p: "*أُخْتٌ وَمَدْرَسَةٌ", i: "Lis-les à la pause : -t ou -a ?", e: "أُخْتٌ se lit « ukht » : vrai ت. مَدْرَسَةٌ se lit « madrasa » : ة." },
        { q: "Quel mot s'écrit avec un ى (sans points) ?", o: ["عَلَى", "فِي", "الَّذِي"], i: "Les deux autres finissent par un vrai yâ.", e: "عَلَى finit par alif maqsûra ; فِي et الَّذِي finissent par ي." },
        { q: "« Notre voiture » se dit…", o: ["سَيَّارَتُنَا", "سَيَّارَةُنَا", "سَيَّارَاتُنَا"], i: "ة se rouvre devant نَا.", e: "سَيَّارَتُنَا : une seule voiture." },
        { q: "Écris « ma professeure ».", r: ["مُعَلِّمَتِي", "معلمتي"], i: "مُعَلِّمَةٌ + ي : ة se rouvre.", e: "مُعَلِّمَتِي : ة devient ت, avec une kasra devant ي." },
      ],
      secret: {
        titre: "Le test de la pause et le test du pronom",
        texte: "Test de la pause : si tu entends -a à la fin (madrasa), c'est ة ; si tu entends -t (bint, ukht), c'est ت. Test du pronom : colle ـهُ au mot. Une ة devient ت (مَدْرَسَتُهُ). Un ى de nom devient ا (مُسْتَشْفَاهُ). Un ى de préposition devient يْ (عَلَيْهِ). Un ي ne bouge jamais (فِيهِ).",
        formule: "مَدْرَسَةٌ ➜ مَدْرَسَتُهُ · مُسْتَشْفَى ➜ مُسْتَشْفَاهُ · عَلَى ➜ عَلَيْهِ · فِي ➜ فِيهِ",
      },
    },
  },
];
