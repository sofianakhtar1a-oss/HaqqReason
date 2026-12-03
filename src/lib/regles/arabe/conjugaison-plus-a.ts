import type { Ajout } from "../types";

/*
 * Le Polyglotte, arabe : leçons de conjugaison ajoutées aux niveaux du palier « a ».
 * Chacune prend place juste après la leçon qu'elle prolonge (« apres »), sans rien retirer.
 */
export const AR_CONJUGAISON_PLUS_A: Ajout[] = [
  {
    apres: "ar-inaccompli",
    lecon: {
      id: "ar-voyelle-inaccompli",
      niveau: "A1",
      titre: "Les trois poignées du tiroir",
      notion: "La voyelle du milieu de l'inaccompli : ـُ, ـِ ou ـَ",
      heros: "🗝️",
      declic: {
        scene: "🗄️ 🗝️ ✋",
        image: "Chaque verbe est un tiroir : les préfixes sont les mêmes pour tous, mais la poignée du milieu (damma, kasra ou fatha) change d'un tiroir à l'autre.",
        sens: "Au présent, يَكْتُبُ, يَجْلِسُ et يَفْتَحُ portent le même préfixe et la même terminaison. Une seule chose les distingue : la voyelle de la deuxième lettre de la racine, ـُ, ـِ ou ـَ. Elle ne se devine pas à coup sûr : on l'apprend avec le verbe, et le dictionnaire la donne.",
      },
      demo: {
        legende: {
          a: "le préfixe : il",
          r: "les lettres de la racine",
          x: "la voyelle du milieu : la poignée à retenir",
        },
        etapes: [
          {
            p: "[a:يَ][r:كْ][x:تُ][r:بُ] الْوَلَدُ الدَّرْسَ.",
            n: "Il écrit : la poignée est une damma (كَتَبَ → يَكْتُبُ). C'est la plus fréquente avec خَرَجَ → يَخْرُجُ et دَرَسَ → يَدْرُسُ.",
          },
          {
            p: "[a:يَ][r:جْ][x:لِ][r:سُ] الْوَلَدُ هُنَا.",
            n: "Il s'assoit : la poignée est une kasra (جَلَسَ → يَجْلِسُ), comme pour ضَرَبَ → يَضْرِبُ et نَزَلَ → يَنْزِلُ.",
          },
          {
            p: "[a:يَ][r:فْ][x:تَ][r:حُ] الْمُعَلِّمُ الْبَابَ.",
            n: "Il ouvre : la poignée est une fatha (فَتَحَ → يَفْتَحُ), comme ذَهَبَ → يَذْهَبُ.",
          },
          {
            p: "[a:يَ][r:دْ][x:خُ][r:لُ] الرَّجُلُ الْبَيْتَ.",
            n: "Il entre : خ est une lettre de gorge, qui fait penser à la fatha, mais دَخَلَ garde la damma. Ce n'est qu'une tendance, jamais une loi.",
          },
          {
            p: "[a:يَ][r:شْ][x:رَ][r:بُ] الطِّفْلُ الْمَاءَ.",
            n: "Il boit : شَرِبَ a une kasra au passé, et presque tous les verbes de ce genre prennent la fatha au présent.",
          },
          {
            p: "[a:تَ][r:رْ][x:جِ][r:عُ] فَاطِمَةُ إِلَى الْبَيْتِ.",
            n: "Elle rentre : رَجَعَ → يَرْجِعُ, kasra, bien que ع soit une lettre de gorge. Seul le dictionnaire tranche.",
          },
        ],
      },
      defi: [
        {
          q: "« Il sort » (خَرَجَ) se dit…",
          o: ["يَخْرُجُ", "يَخْرِجُ", "يَخْرَجُ"],
          i: "Ce verbe va avec la même voyelle que يَكْتُبُ.",
          e: "خَرَجَ → يَخْرُجُ : damma.",
        },
        {
          q: "« Il descend » (نَزَلَ) se dit…",
          o: ["يَنْزِلُ", "يَنْزُلُ", "يَنْزَلُ"],
          i: "Ce verbe va avec la même voyelle que يَجْلِسُ.",
          e: "نَزَلَ → يَنْزِلُ : kasra.",
        },
        {
          q: "Écris « il étudie » (دَرَسَ) (les harakat sont facultatives).",
          r: ["يَدْرُسُ", "يدرس"],
          i: "Préfixe يَـ, puis la racine د ر س.",
          e: "دَرَسَ → يَدْرُسُ.",
        },
        {
          q: "Touche le verbe dont la voyelle du milieu est une kasra.",
          p: "يَكْتُبُ الْوَلَدُ ثُمَّ *يَنْزِلُ.",
          i: "Cherche la voyelle sous la deuxième lettre de la racine.",
          e: "يَنْزِلُ : kasra ; يَكْتُبُ : damma.",
        },
        {
          q: "« Il comprend » (فَهِمَ) se dit…",
          o: ["يَفْهَمُ", "يَفْهُمُ", "يَفْهِمُ"],
          i: "Au passé, la voyelle du milieu est déjà une kasra.",
          e: "فَهِمَ → يَفْهَمُ : fatha, comme شَرِبَ → يَشْرَبُ.",
        },
        {
          q: "Où trouve-t-on la voyelle du présent d'un verbe nouveau ?",
          o: [
            "Dans le dictionnaire, qui donne le présent à côté du passé",
            "Dans le préfixe du verbe",
            "Dans la terminaison du sujet",
          ],
          i: "Ni le préfixe ni la terminaison ne la contiennent.",
          e: "Le dictionnaire l'indique ; il n'y a pas de règle sûre à cent pour cent.",
        },
        {
          q: "Que veut dire يَذْهَبُ ?",
          o: ["il va", "il est allé", "je vais"],
          i: "Le préfixe est un yâ ; c'est le présent.",
          e: "ذَهَبَ → يَذْهَبُ : fatha sur le hâ.",
        },
      ],
      secret: {
        titre: "Apprends toujours la paire",
        texte: "Ne retiens jamais un verbe seul : retiens la paire passé-présent, كَتَبَ يَكْتُبُ, جَلَسَ يَجْلِسُ, فَتَحَ يَفْتَحُ. Si le passé est فَعِلَ (kasra au milieu), le présent prend presque toujours la fatha (شَرِبَ يَشْرَبُ). Dans le doute, ouvre le dictionnaire : il note la voyelle du présent après le verbe.",
        formule: "كَتَبَ يَكْتُبُ · جَلَسَ يَجْلِسُ · فَتَحَ يَفْتَحُ · شَرِبَ يَشْرَبُ",
      },
    },
  },
  {
    apres: "ar-voyelle-inaccompli",
    lecon: {
      id: "ar-verbes-creux-courants",
      niveau: "A1",
      titre: "L'alif qui s'efface devant « je » et « nous »",
      notion: "Les verbes courants قَالَ، كَانَ، نَامَ، زَارَ، بَاعَ à l'accompli",
      heros: "🪄",
      declic: {
        scene: "🗣️ 🪄 ✨",
        image: "Dans ces verbes, un alif long au milieu fait de la place : quand une terminaison lourde arrive (je, tu, nous), il s'efface et laisse une voyelle courte.",
        sens: "Cinq verbes se rencontrent partout : قَالَ (dire), كَانَ (être), نَامَ (dormir), زَارَ (rendre visite), بَاعَ (vendre). Pour « il », l'alif long se voit : قَالَ. Pour « je », « tu », « nous », il disparaît : قُلْتُ, كُنْتُ, نِمْنَا. On retient ces formes telles quelles, sans théorie.",
      },
      demo: {
        legende: {
          r: "le verbe et sa racine",
          x: "la voyelle courte qui remplace l'alif",
          t: "la terminaison : qui a agi",
        },
        etapes: [
          {
            p: "[r:قَالَ] الْمُعَلِّمُ كَلِمَةً.",
            n: "Le maître a dit un mot : pour « il », l'alif long est bien là.",
          },
          {
            p: "[x:قُ][r:لْ][t:تُ] لَهُ شُكْرًا.",
            n: "Je lui ai dit merci : devant ـتُ, l'alif tombe et la damma prend sa place (قُلْتُ). Le lâm porte un soukoun.",
          },
          {
            p: "[x:كُ][r:نْ][t:تُ] فِي الْبَيْتِ.",
            n: "J'étais à la maison : كَانَ → كُنْتُ, même mécanisme.",
          },
          {
            p: "[x:نِ][r:مْ][t:نَا] مُبَكِّرًا.",
            n: "Nous avons dormi tôt : نَامَ → نِمْنَا, avec une kasra cette fois.",
          },
          {
            p: "[r:زَارَ][t:تْ] فَاطِمَةُ جَدَّتَهَا.",
            n: "Fatima a rendu visite à sa grand-mère : devant ـَتْ (elle), l'alif reste.",
          },
          {
            p: "[r:بَاعُ][t:وا] الْكُتُبَ الْقَدِيمَةَ.",
            n: "Ils ont vendu les vieux livres : devant ـُوا (ils), l'alif reste aussi. À « je », on dirait بِعْتُ.",
          },
        ],
      },
      defi: [
        {
          q: "« J'ai dit » se dit…",
          o: ["قُلْتُ", "قَالْتُ", "قَالَتْ"],
          i: "Devant ـتُ, l'alif long ne reste pas.",
          e: "قَالَ → قُلْتُ : voyelle courte, puis ـتُ.",
        },
        {
          q: "« J'étais » se dit…",
          o: ["كُنْتُ", "كَانْتُ", "كَانَتْ"],
          i: "Le verbe كَانَ perd son alif devant ـتُ.",
          e: "كَانَ → كُنْتُ.",
        },
        {
          q: "Écris « nous avons dormi » (نَامَ) (les harakat sont facultatives).",
          r: ["نِمْنَا", "نمنا"],
          i: "L'alif tombe devant ـنَا ; la voyelle est une kasra.",
          e: "نِمْنَا : نِمْ + نَا.",
        },
        {
          q: "Touche le verbe qui dit « j'ai rendu visite ».",
          p: "ذَهَبْتُ إِلَى السُّوقِ ثُمَّ *زُرْتُ جَدِّي.",
          i: "Cherche la forme sans alif long.",
          e: "زُرْتُ : زَارَ devant ـتُ.",
        },
        {
          q: "Pourquoi قَالَ devient-il قُلْتُ ?",
          o: [
            "Devant ـتُ, l'alif long tombe et laisse une voyelle courte",
            "Parce que la racine change",
            "Parce que le verbe est au futur",
          ],
          i: "Pense à ce qui se passe devant la terminaison de « je ».",
          e: "Les terminaisons ـتُ ـتَ ـتِ ـنَا ـتُمْ ـنَ font tomber l'alif.",
        },
        {
          q: "« Elle a vendu » (بَاعَ) se dit…",
          o: ["بَاعَتْ", "بِعْتُ", "بَاعْتُ"],
          i: "Devant ـَتْ, l'alif reste.",
          e: "بَاعَ + ـَتْ = بَاعَتْ ; بِعْتُ veut dire « j'ai vendu ».",
        },
        {
          q: "Que veut dire بِعْنَا ?",
          o: ["nous avons vendu", "ils ont vendu", "j'ai vendu"],
          i: "La terminaison est ـنَا.",
          e: "بَاعَ → بِعْنَا : ـنَا = nous.",
        },
      ],
      secret: {
        titre: "Alif devant « il, elle, ils », voyelle courte devant « je, tu, nous »",
        texte: "Retiens deux familles. Devant ـَتْ (elle), ـَا (eux deux), ـُوا (ils), l'alif reste : قَالَتْ, قَالُوا. Devant ـتُ, ـتَ, ـتِ, ـنَا, ـتُمْ, ـنَ, il tombe : قُلْتُ, قُلْنَا. La voyelle courte se retient avec le verbe : damma pour قُلْتُ, كُنْتُ, زُرْتُ ; kasra pour نِمْتُ, بِعْتُ.",
        formule: "قَالَ · قَالَتْ · قَالُوا ‖ قُلْتُ · قُلْتَ · قُلْنَا",
      },
    },
  },
  {
    apres: "ar-lan-subjonctif",
    lecon: {
      id: "ar-subjonctif-an",
      niveau: "A2",
      titre: "Les quatre panneaux « vers le but »",
      notion: "Le subjonctif après أَنْ، كَيْ، لِـ، حَتَّى",
      heros: "🪧",
      declic: {
        scene: "🪧 🧭 🎯",
        image: "أَنْ, كَيْ, لِـ et حَتَّى sont des panneaux qui indiquent un but : après chacun, le verbe ouvre la bouche et finit par une fatha, comme après لَنْ.",
        sens: "L'arabe n'a pas d'infinitif. Pour dire « je veux écrire », il dit « je veux que j'écrive » : أُرِيدُ أَنْ أَكْتُبَ. Après أَنْ (que, de), كَيْ (pour que), لِـ (pour) et حَتَّى (jusqu'à ce que), le verbe est au subjonctif : damma finale devenue fatha, et le nûn de ـُونَ, ـَانِ, ـِينَ qui tombe.",
      },
      demo: {
        legende: {
          a: "la particule qui commande le subjonctif",
          v: "le verbe au subjonctif",
          t: "la terminaison dont le nûn est tombé",
        },
        etapes: [
          {
            p: "أُرِيدُ [a:أَنْ] [v:أَكْتُبَ] رِسَالَةً.",
            n: "Je veux écrire une lettre : أَنْ + inaccompli à la fatha. Le verbe de « vouloir » reste au présent normal.",
          },
          {
            p: "يُرِيدُ الْوَلَدُ [a:أَنْ] [v:يَلْعَبَ] فِي الْحَدِيقَةِ.",
            n: "Le garçon veut jouer dans le jardin : le sujet de « vouloir » et celui du second verbe sont les mêmes.",
          },
          {
            p: "جِئْتُ [a:لِ][v:أَتَعَلَّمَ] الْعَرَبِيَّةَ.",
            n: "Je suis venu pour apprendre l'arabe : لِـ s'attache au verbe, avec une kasra, et le verbe prend la fatha.",
          },
          {
            p: "ذَهَبْنَا إِلَى الْمَسْجِدِ [a:كَيْ] [v:نُصَلِّيَ].",
            n: "Nous sommes allés à la mosquée pour prier : كَيْ dit le but, comme لِـ.",
          },
          {
            p: "اِنْتَظَرْنَا [a:حَتَّى] [v:يَصِلَ] الْأُسْتَاذُ.",
            n: "Nous avons attendu jusqu'à ce que le professeur arrive : حَتَّى + subjonctif.",
          },
          {
            p: "يُرِيدُ الْأَوْلَادُ [a:أَنْ] [v:يَكْتُبُ][t:وا] الدَّرْسَ.",
            n: "Les garçons veulent écrire la leçon : يَكْتُبُونَ perd son nûn après أَنْ, et garde le wâw suivi de l'alif muet.",
          },
        ],
      },
      defi: [
        {
          q: "« Je veux écrire » se dit…",
          o: ["أُرِيدُ أَنْ أَكْتُبَ", "أُرِيدُ أَنْ أَكْتُبُ", "أُرِيدُ أَنْ أَكْتُبْ"],
          i: "Après أَنْ, la voyelle finale est une fatha.",
          e: "أَنْ + subjonctif : أَكْتُبَ.",
        },
        {
          q: "« Il est venu pour apprendre » se dit…",
          o: ["جَاءَ لِيَتَعَلَّمَ", "جَاءَ لِيَتَعَلَّمُ", "جَاءَ لِيَتَعَلَّمْ"],
          i: "Après لِـ, le verbe s'ouvre sur une fatha.",
          e: "لِـ + subjonctif : لِيَتَعَلَّمَ.",
        },
        {
          q: "Écris « ils veulent écrire » (plusieurs garçons) (les harakat sont facultatives).",
          r: ["يُرِيدُونَ أَنْ يَكْتُبُوا", "يريدون أن يكتبوا"],
          i: "Après أَنْ, le nûn de ـُونَ tombe.",
          e: "يَكْتُبُونَ → أَنْ يَكْتُبُوا.",
        },
        {
          q: "Touche le verbe au subjonctif.",
          p: "أُرِيدُ أَنْ *أَقْرَأَ الْكِتَابَ.",
          i: "Il se termine par une fatha.",
          e: "أَقْرَأَ : subjonctif après أَنْ.",
        },
        {
          q: "Que devient يَكْتُبُونَ après أَنْ ?",
          o: ["يَكْتُبُوا", "يَكْتُبُونَ", "يَكْتُبْنَ"],
          i: "Le nûn de ـُونَ tombe, comme après لَمْ et لَنْ.",
          e: "أَنْ يَكْتُبُوا : wâw + alif muet.",
        },
        {
          q: "Que veut dire اِنْتَظَرْنَا حَتَّى يَصِلَ الْأُسْتَاذُ ?",
          o: [
            "Nous avons attendu jusqu'à ce que le professeur arrive.",
            "Nous avons attendu parce que le professeur est arrivé.",
            "Nous attendons le professeur qui est arrivé.",
          ],
          i: "حَتَّى peut vouloir dire « jusqu'à ce que ».",
          e: "حَتَّى + subjonctif = jusqu'à ce que (idée de but ou de limite).",
        },
        {
          q: "« Tu (fille) veux écrire » se dit…",
          o: ["تُرِيدِينَ أَنْ تَكْتُبِي", "تُرِيدِينَ أَنْ تَكْتُبِينَ", "تُرِيدِينَ أَنْ تَكْتُبْنَ"],
          i: "Le nûn de ـِينَ tombe après أَنْ.",
          e: "تَكْتُبِينَ → أَنْ تَكْتُبِي.",
        },
      ],
      secret: {
        titre: "Un seul réflexe : fatha et nûn qui tombe",
        texte: "Même mécanisme que pour لَنْ, déjà vu : à chaque panneau de but (أَنْ, كَيْ, لِـ, حَتَّى), le verbe qui suit change de fin. La damma devient fatha ; les nûn de ـَانِ, ـُونَ, ـِينَ tombent ; le nûn de ـْنَ (elles) reste. Ne confonds pas أَنْ (« que, de ») avec أَنَّ à chadda, qui se place devant un nom.",
        formule: "أُرِيدُ أَنْ أَكْتُبَ · جِئْتُ لِأَتَعَلَّمَ · يَكْتُبُونَ → أَنْ يَكْتُبُوا",
      },
    },
  },
  {
    apres: "ar-kana-passe",
    lecon: {
      id: "ar-qad",
      niveau: "A2",
      titre: "Le petit mot qui change de sens",
      notion: "قَدْ et لَقَدْ + accompli (déjà, vraiment) ; قَدْ + inaccompli (peut-être)",
      heros: "⚖️",
      declic: {
        scene: "⚖️ ✅ ❓",
        image: "قَدْ est une balance : posée devant un verbe fini, elle confirme (« déjà ») ; posée devant un verbe en cours, elle laisse planer le doute (« peut-être »).",
        sens: "Le même petit mot قَدْ a deux visages selon le verbe qui le suit. Avec l'accompli, il insiste : قَدْ كَتَبَ, il a déjà écrit ; avec لَقَدْ, il jure presque : لَقَدْ كَتَبَ, il a bel et bien écrit. Avec l'inaccompli, il atténue : قَدْ يَكْتُبُ, il se peut qu'il écrive, il écrit parfois.",
      },
      demo: {
        legende: {
          a: "قَدْ ou لَقَدْ : la balance",
          v: "le verbe de l'action",
        },
        etapes: [
          {
            p: "[a:قَدْ] [v:كَتَبَ] الْوَلَدُ الدَّرْسَ.",
            n: "Le garçon a déjà écrit la leçon : قَدْ + accompli.",
          },
          {
            p: "[a:قَدْ] [v:أَكَلْتُ].",
            n: "J'ai déjà mangé : une réponse courante quand on vous propose à manger.",
          },
          {
            p: "[a:لَقَدْ] [v:كَبِرَ] الْوَلَدُ كَثِيرًا.",
            n: "Le garçon a vraiment beaucoup grandi : لَقَدْ ajoute l'idée de « vraiment, bel et bien ».",
          },
          {
            p: "[a:قَدْ] [v:يَنْزِلُ] الْمَطَرُ مَسَاءً.",
            n: "Il se peut qu'il pleuve ce soir : قَدْ + inaccompli. La damma finale ne change pas.",
          },
          {
            p: "[a:قَدْ] [v:أَذْهَبُ] إِلَى السُّوقِ غَدًا.",
            n: "J'irai peut-être au marché demain : pas de fatha ici, car قَدْ ne commande pas le subjonctif.",
          },
          {
            p: "[a:قَدْ] [v:تَغِيبُ] فَاطِمَةُ غَدًا.",
            n: "Fatima sera peut-être absente demain : l'inaccompli s'accorde comme d'habitude.",
          },
        ],
      },
      defi: [
        {
          q: "« J'ai déjà mangé » se dit…",
          o: ["قَدْ أَكَلْتُ", "قَدْ آكُلُ", "قَدْ يَأْكُلُ"],
          i: "Il faut l'accompli de « je ».",
          e: "قَدْ + accompli = déjà.",
        },
        {
          q: "« Il se peut qu'il réussisse » se dit…",
          o: ["قَدْ يَنْجَحُ", "قَدْ نَجَحَ", "قَدْ يَنْجَحَ"],
          i: "Il faut l'inaccompli, sans fatha finale.",
          e: "قَدْ + inaccompli à la damma = peut-être.",
        },
        {
          q: "Écris « il se peut qu'elle écrive » (les harakat sont facultatives).",
          r: ["قَدْ تَكْتُبُ", "قد تكتب"],
          i: "قَدْ, puis l'inaccompli de « elle ».",
          e: "قَدْ تَكْتُبُ : تَـ = elle.",
        },
        {
          q: "Touche la particule qui dit « vraiment ».",
          p: "*لَقَدْ نَجَحَ أَحْمَدُ.",
          i: "Elle commence par un lâm.",
          e: "لَقَدْ نَجَحَ : il a vraiment réussi.",
        },
        {
          q: "Que veut dire لَقَدْ كَبِرَ الْوَلَدُ كَثِيرًا ?",
          o: ["Le garçon a vraiment beaucoup grandi.", "Le garçon grandira peut-être.", "Le garçon n'a pas grandi."],
          i: "Le verbe est à l'accompli et la particule commence par لَـ.",
          e: "لَقَدْ + accompli = bel et bien.",
        },
        {
          q: "« Il se peut que le garçon dorme ici » se dit…",
          o: ["قَدْ يَنَامُ الْوَلَدُ هُنَا", "قَدْ نَامَ الْوَلَدُ هُنَا", "قَدْ يَنَامَ الْوَلَدُ هُنَا"],
          i: "Ici, قَدْ exprime la possibilité, donc l'inaccompli.",
          e: "Avec l'accompli, ce serait « il a déjà dormi ».",
        },
        {
          q: "Après قَدْ, la fin d'un verbe à l'inaccompli est…",
          o: ["la damma, inchangée", "une fatha", "un soukoun"],
          i: "قَدْ ne commande aucun cas particulier.",
          e: "Contrairement à أَنْ ou لَنْ, قَدْ laisse la damma.",
        },
      ],
      secret: {
        titre: "Regarde le verbe qui suit",
        texte: "Devant قَدْ, un seul coup d'œil suffit. Verbe à l'accompli : c'est « déjà » (قَدْ) ou « vraiment » (لَقَدْ). Verbe à l'inaccompli : c'est « peut-être, parfois » (قَدْ), et لَقَدْ ne s'emploie en principe pas. La leçon précédente (كَانَ قَدْ) est la même idée, reculée dans le passé.",
        formule: "قَدْ كَتَبَ (déjà) · لَقَدْ كَتَبَ (vraiment) · قَدْ يَكْتُبُ (peut-être)",
      },
    },
  },
  {
    apres: "ar-duel-pluriel-verbe",
    lecon: {
      id: "ar-six-portes",
      niveau: "A2",
      titre: "Les six portes du château des verbes",
      notion: "Les six portes du verbe (أَبْوَابُ الْفِعْلِ) : le couple accompli – inaccompli",
      heros: "🏰",
      declic: {
        scene: "🏰 🚪 🔑",
        image: "Le château des verbes a six portes : on entre par l'accompli et l'on sort par l'inaccompli, et chaque porte a sa paire de voyelles.",
        sens: "Pour un verbe de trois lettres, la voyelle du milieu au passé (fatha, kasra ou damma) et celle du présent se combinent de six façons seulement : فَعَلَ يَفْعُلُ, فَعَلَ يَفْعِلُ, فَعَلَ يَفْعَلُ, فَعِلَ يَفْعَلُ, فَعُلَ يَفْعُلُ, فَعِلَ يَفْعِلُ. Ce sont les « portes » (أَبْوَابُ الْفِعْلِ). Savoir à quelle porte frappe un verbe, c'est connaître son présent.",
      },
      demo: {
        legende: {
          r: "les lettres de la racine",
          a: "le préfixe",
          x: "la voyelle du milieu (passé, puis présent)",
        },
        etapes: [
          {
            p: "[r:كَ][x:تَ][r:بَ] الْوَلَدُ أَمْسِ، وَ[a:يَ][r:كْ][x:تُ][r:بُ] الْيَوْمَ.",
            n: "Porte 1 : فَعَلَ يَفْعُلُ (fatha au passé, damma au présent). Aussi دَخَلَ يَدْخُلُ.",
          },
          {
            p: "[r:جَ][x:لَ][r:سَ] الْوَلَدُ أَمْسِ، وَ[a:يَ][r:جْ][x:لِ][r:سُ] الْيَوْمَ.",
            n: "Porte 2 : فَعَلَ يَفْعِلُ (fatha puis kasra). Aussi ضَرَبَ يَضْرِبُ.",
          },
          {
            p: "[r:فَ][x:تَ][r:حَ] الْوَلَدُ الْبَابَ أَمْسِ، وَ[a:يَ][r:فْ][x:تَ][r:حُ] الْيَوْمَ.",
            n: "Porte 3 : فَعَلَ يَفْعَلُ (fatha puis fatha). Aussi ذَهَبَ يَذْهَبُ.",
          },
          {
            p: "[r:شَ][x:رِ][r:بَ] الْوَلَدُ أَمْسِ، وَ[a:يَ][r:شْ][x:رَ][r:بُ] الْيَوْمَ.",
            n: "Porte 4 : فَعِلَ يَفْعَلُ (kasra puis fatha), la plus fréquente pour les verbes en فَعِلَ, comme فَهِمَ يَفْهَمُ.",
          },
          {
            p: "[r:كَ][x:بُ][r:رَ] الْوَلَدُ، وَ[a:يَ][r:كْ][x:بُ][r:رُ] كُلَّ يَوْمٍ.",
            n: "Porte 5 : فَعُلَ يَفْعُلُ (damma puis damma). C'est la porte des qualités : كَبُرَ (être grand), حَسُنَ (être beau).",
          },
          {
            p: "[r:حَ][x:سِ][r:بَ] الْوَلَدُ ذَلِكَ أَمْسِ، وَ[a:يَ][r:حْ][x:سِ][r:بُ] ذَلِكَ الْيَوْمَ.",
            n: "Porte 6 : فَعِلَ يَفْعِلُ (kasra puis kasra) : la plus rare. حَسِبَ يَحْسِبُ (penser, croire) en fait partie ; on entend aussi يَحْسَبُ.",
          },
        ],
      },
      defi: [
        {
          q: "« Il joue » (لَعِبَ) se dit…",
          o: ["يَلْعَبُ", "يَلْعُبُ", "يَلْعِبُ"],
          i: "Le passé est فَعِلَ : kasra au milieu.",
          e: "لَعِبَ → يَلْعَبُ : porte 4.",
        },
        {
          q: "« Il est grand » (كَبُرَ) se dit…",
          o: ["يَكْبُرُ", "يَكْبَرُ", "يَكْبِرُ"],
          i: "Le passé est فَعُلَ.",
          e: "كَبُرَ → يَكْبُرُ : porte 5, toujours la damma.",
        },
        {
          q: "Écris « il frappe » (ضَرَبَ) (les harakat sont facultatives).",
          r: ["يَضْرِبُ", "يضرب"],
          i: "Préfixe يَـ, puis la racine ض ر ب.",
          e: "ضَرَبَ → يَضْرِبُ : porte 2.",
        },
        {
          q: "Touche le verbe de la porte فَعِلَ يَفْعَلُ.",
          p: "*شَرِبَ الْوَلَدُ الْمَاءَ ثُمَّ كَتَبَ.",
          i: "Regarde la voyelle du milieu au passé.",
          e: "شَرِبَ : kasra au passé, fatha au présent. كَتَبَ est de la porte 1.",
        },
        {
          q: "Quelle paire appartient à la porte فَعَلَ يَفْعِلُ ?",
          o: ["جَلَسَ ← يَجْلِسُ", "شَرِبَ ← يَشْرَبُ", "كَبُرَ ← يَكْبُرُ"],
          i: "Cherche fatha au passé et kasra au présent.",
          e: "جَلَسَ → يَجْلِسُ : porte 2.",
        },
        {
          q: "« Il est beau » (حَسُنَ) se dit…",
          o: ["يَحْسُنُ", "يَحْسَنُ", "يَحْسِنُ"],
          i: "Le passé est فَعُلَ.",
          e: "فَعُلَ n'a qu'un présent : يَفْعُلُ.",
        },
        {
          q: "Dans quelle porte se range كَبُرَ → يَكْبُرُ ?",
          o: ["la cinquième", "la quatrième", "la première"],
          i: "Le passé a une damma au milieu.",
          e: "Porte 5 : فَعُلَ يَفْعُلُ.",
        },
      ],
      secret: {
        titre: "Trois, deux, un : six portes",
        texte: "Retiens le calcul : un verbe فَعَلَ (fatha) accepte les trois voyelles au présent (3 portes) ; un verbe فَعِلَ (kasra) en accepte deux, la fatha le plus souvent (2 portes) ; un verbe فَعُلَ (damma) n'en accepte qu'une, la damma (1 porte). 3 + 2 + 1 = 6. Les verbes en فَعُلَ sont des qualités ; les verbes en فَعِلَ prennent presque toujours la fatha ; pour les verbes en فَعَلَ, c'est le dictionnaire qui décide.",
        formule: "فَعَلَ : يَفْعُلُ · يَفْعِلُ · يَفْعَلُ ‖ فَعِلَ : يَفْعَلُ · يَفْعِلُ ‖ فَعُلَ : يَفْعُلُ",
      },
    },
  },
  {
    apres: "ar-six-portes",
    lecon: {
      id: "ar-pronoms-complements",
      niveau: "A2",
      titre: "Le wagon accroché au verbe",
      notion: "Le verbe et ses pronoms compléments attachés (ـهُ، ـهَا، ـكَ، ـنِي…)",
      heros: "🚃",
      declic: {
        scene: "🚂 🔗 🚃",
        image: "Le verbe est une locomotive : le pronom complément (« le », « la », « vous », « me ») est un wagon qu'on accroche derrière lui, sans espace.",
        sens: "En français, « je le vois » met le pronom devant le verbe. En arabe, on l'accroche derrière, dans un seul mot : رَأَيْتُهُ. Pour « moi », un nûn de protection s'intercale : يُحِبُّنِي. Et si le verbe finit par ـُوا, l'alif muet tombe : كَتَبُوهُ.",
      },
      demo: {
        legende: {
          v: "le verbe",
          t: "la terminaison de personne",
          o: "le pronom complément attaché",
          x: "le nûn de protection",
        },
        etapes: [
          {
            p: "[v:كَتَبْ][t:تُ][o:هُ] أَمْسِ.",
            n: "Je l'ai écrit hier : ـهُ (lui, le) se colle après la terminaison ـتُ.",
          },
          {
            p: "[v:يُحِبُّ][o:هَا] أَحْمَدُ.",
            n: "Ahmed l'aime (elle) : ـهَا (elle, la) vient directement après le verbe.",
          },
          {
            p: "[v:رَأَيْ][t:تُ][o:كُمْ] فِي الْمَسْجِدِ.",
            n: "Je vous ai vus à la mosquée : ـكُمْ (vous, plusieurs personnes).",
          },
          {
            p: "[v:يُحِبُّ][x:نِ][o:ي] أَبِي.",
            n: "Mon père m'aime : devant « moi », on glisse un nûn à kasra, le nûn de protection (نُونُ الْوِقَايَةِ), puis le yâ.",
          },
          {
            p: "[v:سَاعِدْ][x:نِ][o:ي] يَا أَخِي.",
            n: "Aide-moi, mon frère : même nûn avec l'impératif.",
          },
          {
            p: "الْأَوْلَادُ [v:كَتَبُ][t:و][o:هُ] أَمْسِ.",
            n: "Les garçons l'ont écrit : كَتَبُوا + هُ → كَتَبُوهُ. L'alif muet de ـُوا tombe devant le pronom.",
          },
        ],
      },
      defi: [
        {
          q: "« Je l'ai écrit » se dit…",
          o: ["كَتَبْتُهُ", "كَتَبَتْهُ", "كَتَبْنَاهُ"],
          i: "Le verbe de « je » prend ـتُ.",
          e: "كَتَبْتُ + هُ = كَتَبْتُهُ. كَتَبَتْهُ = elle l'a écrit.",
        },
        {
          q: "« Il m'aime » se dit…",
          o: ["يُحِبُّنِي", "يُحِبُّي", "يُحِبُّنِ"],
          i: "Il faut une lettre de protection entre le verbe et le yâ.",
          e: "يُحِبُّ + نِي = يُحِبُّنِي.",
        },
        {
          q: "Écris « je vous ai vus » (plusieurs personnes) (les harakat sont facultatives).",
          r: ["رَأَيْتُكُمْ", "رأيتكم"],
          i: "Le verbe رَأَى à « je », puis le pronom de « vous ».",
          e: "رَأَيْتُ + كُمْ = رَأَيْتُكُمْ.",
        },
        {
          q: "Touche le verbe qui porte le pronom complément « elle ».",
          p: "الْبِنْتُ تَقْرَأُ وَالْوَلَدُ *يَسْمَعُهَا.",
          i: "Cherche la terminaison ـهَا.",
          e: "يَسْمَعُهَا : « il l'entend (elle) ».",
        },
        {
          q: "Pourquoi écrit-on يُحِبُّنِي et non يُحِبُّي ?",
          o: ["Un nûn protège la voyelle du verbe devant « moi »", "Le yâ est muet", "« Moi » est au pluriel"],
          i: "Pense à la lettre qui s'intercale.",
          e: "Le nûn de protection se met entre un verbe et le pronom ـي.",
        },
        {
          q: "« Ils l'ont écrit » se dit…",
          o: ["كَتَبُوهُ", "كَتَبُواهُ", "كَتَبُونَهُ"],
          i: "L'alif muet de ـُوا ne s'écrit plus devant le pronom.",
          e: "كَتَبُوا + هُ = كَتَبُوهُ.",
        },
        {
          q: "« Aide-moi » se dit…",
          o: ["سَاعِدْنِي", "سَاعِدِي", "سَاعِدْنَا"],
          i: "Il faut le nûn de protection et le yâ de « moi ».",
          e: "سَاعِدْ + نِي = سَاعِدْنِي. سَاعِدْنَا = aide-nous.",
        },
      ],
      secret: {
        titre: "Trois gestes pour accrocher le wagon",
        texte: "Premier geste : le pronom se colle en dernier, dans le même mot que le verbe. Deuxième : devant « moi », on met toujours le nûn de protection (ـنِي) ; pour tous les autres pronoms (ـهُ, ـهَا, ـكَ, ـنَا, ـكُمْ), rien ne s'intercale. Troisième : si le verbe finit par ـُوا, l'alif muet tombe devant le pronom.",
        formule: "كَتَبْتُ + هُ = كَتَبْتُهُ · يُحِبُّ + نِي = يُحِبُّنِي · كَتَبُوا + هُ = كَتَبُوهُ",
      },
    },
  },
];
