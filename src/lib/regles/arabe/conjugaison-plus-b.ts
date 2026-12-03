import type { Ajout } from "../types";

/*
 * Le Polyglotte, arabe : leçons de conjugaison ajoutées aux niveaux du palier « b ».
 * Chacune prend place juste après la leçon qu'elle prolonge (« apres »), sans rien retirer.
 */
export const AR_CONJUGAISON_PLUS_B: Ajout[] = [
  /* ===================== B1 ===================== */
  {
    apres: "ar-forme-7-8",
    lecon: {
      id: "ar-forme-8-assimilations",
      niveau: "B1",
      titre: "Le tâ caméléon",
      notion: "La forme VIII et ses assimilations : اِصْطَدَمَ، اِضْطَرَّ، اِزْدَحَمَ، اِدَّخَرَ، اِتَّصَلَ، اِتَّخَذَ",
      heros: "🦎",
      declic: {
        scene: "🦎 🎨 🧩",
        image: "Le tâ de la forme VIII est un caméléon : il prend la couleur de la lettre posée juste devant lui. Devant une lettre lourde, il devient lourd (ط) ; devant une lettre sonore, il devient sonore (د) ; devant une lettre faible, il se fond dans un autre tâ.",
        sens: "Dans اِفْتَعَلَ, le tâ du moule se glisse juste après la 1re radicale. Mais il ne s'entend pas bien après toutes les lettres : l'arabe le change pour que le mot reste facile à dire. Comprendre ce changement, c'est savoir retrouver la racine cachée : اِصْطَدَمَ vient de ص د م, اِدَّخَرَ de ذ خ ر, اِتَّخَذَ de أ خ ذ.",
      },
      demo: {
        legende: { s: "le sujet", v: "le verbe", x: "la lettre née de l'assimilation du tâ", a: "le préfixe de l'inaccompli", o: "le pronom « je »", n: "le nom (maṣdar)", j: "l'adjectif" },
        etapes: [
          { p: "[s:السَّائِقُ] [v:اِصْ][x:طَ][v:دَمَ] بِالْجِدَارِ.", n: "Le conducteur a heurté le mur. Racine ص د م : après le ṣād, le tâ devient ṭā' (اِصْتَدَمَ → اِصْطَدَمَ). Inaccompli : يَصْطَدِمُ ; maṣdar : اِصْطِدَامٌ." },
          { p: "[s:الْمُسَافِرُ] [v:اِضْ][x:طَ][v:رَّ] إِلَى الْمَبِيتِ.", n: "Le voyageur a été contraint de passer la nuit. Racine ض ر ر : même changement après le ḍād, et la racine est sourde (deux rā' identiques) : اِضْطَرَّ, يَضْطَرُّ ; maṣdar : اِضْطِرَارٌ." },
          { p: "[s:الْأَبُ] [v:اِ][x:دَّ][v:خَرَ] مَالًا.", n: "Le père a mis de l'argent de côté. Racine ذ خ ر : اِذْتَخَرَ → اِذْدَخَرَ (le tâ devient dāl après le dhāl), puis les deux lettres voisines se fondent : اِدَّخَرَ. Maṣdar : اِدِّخَارٌ." },
          { p: "[s:الطَّالِبُ] [v:اِ][x:تَّ][v:خَذَ] قَرَارًا.", n: "L'étudiant a pris une décision. Racine أ خ ذ : le hamza initial devient tâ et se fond dans le tâ du moule. Inaccompli : يَتَّخِذُ ; maṣdar : اِتِّخَاذٌ. Même mécanisme que اِتَّصَلَ (و ص ل)." },
          { p: "[o:أَنَا] [a:أَ][x:تَّ][v:صِلُ] بِأَبِي كُلَّ يَوْمٍ.", n: "Je contacte mon père chaque jour. Avec « je », le préfixe est أَـ : أَتَّصِلُ (l'inaccompli n'a pas d'alif de liaison). Le tâ doublé et la kasra avant la dernière radicale restent." },
          { p: "[n:الِازْدِحَامُ] [j:شَدِيدٌ] فِي الْمَدِينَةِ.", n: "L'encombrement est fort en ville. Racine ز ح م : le tâ devient dāl après le zāy (اِزْدَحَمَ). Tous les maṣdars suivent اِفْتِعَالٌ : اِصْطِدَامٌ, اِضْطِرَارٌ, اِدِّخَارٌ, اِتِّخَاذٌ, اِزْدِحَامٌ." },
        ],
      },
      defi: [
        { q: "« Le conducteur a heurté le mur » : quel verbe (forme VIII de ص د م) ?", o: ["اِصْطَدَمَ", "اِصْتَدَمَ", "اِصْدَدَمَ"], i: "Après le ṣād, le tâ du moule devient une lettre lourde.", e: "اِصْطَدَمَ : ص + ط (ex-tâ) + د م." },
        { q: "Quelle est la racine de اِضْطَرَّ ?", o: ["ض ر ر", "ض ط ر", "ط ر ر"], i: "Le ط est un tâ transformé, et la dernière lettre est doublée.", e: "اِضْطَرَّ : le ط vient du moule ; la racine est ض ر ر (verbe sourd)." },
        { q: "Dans اِدَّخَرَ (économiser), d'où vient la chadda ?", o: ["Le dhāl de la racine se fond dans le dāl né du tâ", "C'est le doublement de la 2e radicale", "C'est la marque de la forme II"], i: "La racine est ذ خ ر ; deux lettres voisines deviennent semblables.", e: "اِذْتَخَرَ → اِذْدَخَرَ → اِدَّخَرَ : les deux dāl se fondent." },
        { q: "Écris le verbe « il a pris (une décision) », forme VIII de أَخَذَ.", r: ["اِتَّخَذَ", "اتخذ"], i: "Le hamza devient tâ et se fond dans le tâ du moule.", e: "اِتَّخَذَ : أ + تَ du moule → تَّ." },
        { q: "Touche le verbe dont la racine commence par un hamza.", p: "اِصْطَدَمَتِ السَّيَّارَةُ وَ*اِتَّخَذَ السَّائِقُ قَرَارًا.", i: "Cherche le tâ doublé au début.", e: "اِتَّخَذَ vient de أَخَذَ. اِصْطَدَمَتْ vient de ص د م." },
        { q: "Écris le maṣdar de اِدَّخَرَ (l'épargne).", r: ["اِدِّخَارٌ", "ادخار"], i: "Moule اِفْتِعَالٌ, avec le dāl doublé.", e: "اِدَّخَرَ → اِدِّخَارٌ." },
        { q: "Quel verbe de forme VIII garde son tâ intact ?", o: ["اِجْتَمَعَ", "اِصْطَدَمَ", "اِزْدَحَمَ"], i: "Regarde la lettre qui précède le tâ : ni lourde, ni sonore.", e: "Après le jīm, le tâ ne change pas : اِجْتَمَعَ." },
      ],
      secret: {
        titre: "Regarde la lettre avant le tâ, et défais l'assimilation",
        texte: "Trois cas seulement. Après ص ض ط ظ, le tâ devient ط (اِصْطَدَمَ, اِضْطَرَّ). Après ز د ذ, il devient د (اِزْدَحَمَ, اِدَّخَرَ, où le ذ se fond ensuite dans le د). Si la racine commence par و ou ء, cette lettre devient tâ et se fond dans celui du moule (اِتَّصَلَ, اِتَّخَذَ). Pour retrouver la racine, remplace la lettre étrange par sa lettre d'origine.",
        formule: "اِصْطَدَمَ = ص د م · اِدَّخَرَ = ذ خ ر · اِتَّخَذَ = أ خ ذ · اِتَّصَلَ = و ص ل",
      },
    },
  },
  {
    apres: "ar-forme-10",
    lecon: {
      id: "ar-trois-modes",
      niveau: "B1",
      titre: "Le feu tricolore du verbe",
      notion: "Les trois modes de l'inaccompli : indicatif (ـُ), subjonctif (ـَ), apocopé (ـْ)",
      heros: "🚦",
      declic: {
        scene: "🚦 🟢 🟠 🔴",
        image: "Le verbe à l'inaccompli est une voiture devant un feu tricolore : vert, il roule librement (damma) ; orange, une particule le force à tendre vers un but (fatha) ; rouge, il s'arrête net (soukoun).",
        sens: "Un même verbe peut finir de trois façons selon ce qui le précède : يَكْتُبُ (rien ne le commande), لَنْ يَكْتُبَ (une particule du subjonctif), لَمْ يَكْتُبْ (une particule de l'apocopé). Pour les verbes qui finissent par ـُونَ, ـَانِ ou ـِينَ, le mode se lit sur le nûn : il reste à l'indicatif et tombe aux deux autres modes.",
      },
      demo: {
        legende: { a: "la particule qui commande le mode", v: "le verbe", t: "la voyelle finale : elle donne le mode", m: "l'alif muet du pluriel", s: "le sujet" },
        etapes: [
          { p: "[s:الْوَلَدُ] [v:يَكْتُ][t:بُ] الدَّرْسَ.", n: "Indicatif : aucune particule ne commande le verbe, il finit par une damma." },
          { p: "[a:لَنْ] [v:يَكْتُ][t:بَ] [s:الْوَلَدُ] الدَّرْسَ.", n: "Subjonctif : لَنْ (comme أَنْ, كَيْ, حَتَّى) donne une fatha finale." },
          { p: "[a:لَمْ] [v:يَكْتُ][t:بْ] دَرْسَهُ.", n: "Apocopé : لَمْ donne un soukoun final. Devant الْ, on ajoute une kasra pour éviter deux soukouns : لَمْ يَكْتُبِ الْوَلَدُ الدَّرْسَ." },
          { p: "[s:الْأَوْلَادُ] [v:يَكْتُبُو][t:نَ] الدَّرْسَ.", n: "Les cinq verbes à l'indicatif : le nûn final (ـُونَ) est la marque du mode." },
          { p: "[a:لَنْ] [v:يَكْتُبُو][m:ا] الدَّرْسَ.", n: "Au subjonctif, le nûn tombe et on ajoute un alif muet : لَنْ يَكْتُبُوا." },
          { p: "[a:لَمْ] [v:تَكْتُبِي] الرِّسَالَةَ.", n: "À l'apocopé, le nûn tombe aussi : تَكْتُبِينَ devient لَمْ تَكْتُبِي. Mais le nûn de يَكْتُبْنَ (elles) est un pronom : il reste toujours." },
        ],
      },
      defi: [
        { q: "Quelle particule commande le subjonctif ?", o: ["أَنْ", "لَمْ", "سَوْفَ"], i: "Une particule qui introduit un but ou une action voulue.", e: "أَنْ donne la fatha. لَمْ donne le soukoun ; سَوْفَ ne change pas le mode." },
        { q: "Après لَمْ, يَكْتُبُ devient…", o: ["يَكْتُبْ", "يَكْتُبَ", "يَكْتُبُ"], i: "L'apocopé finit par un soukoun.", e: "لَمْ يَكْتُبْ." },
        { q: "Écris « ils n'ont pas écrit » avec لَمْ et كَتَبَ.", r: ["لَمْ يَكْتُبُوا", "لم يكتبوا"], i: "Le nûn de يَكْتُبُونَ tombe ; un alif muet le remplace.", e: "لَمْ يَكْتُبُوا : plus de nûn à l'apocopé." },
        { q: "Touche le verbe au subjonctif.", p: "يَكْتُبُ الْوَلَدُ الدَّرْسَ لِكَيْ *يَنْجَحَ.", i: "Il suit لِكَيْ et finit par une fatha.", e: "يَنْجَحَ est au subjonctif après كَيْ. يَكْتُبُ est à l'indicatif." },
        { q: "« Je veux que tu écrives (f.) la leçon » : أُرِيدُ أَنْ ___ الدَّرْسَ.", o: ["تَكْتُبِي", "تَكْتُبِينَ", "تَكْتُبْنَ"], i: "Après أَنْ, le nûn de تَكْتُبِينَ tombe.", e: "تَكْتُبِي : subjonctif de la deuxième personne du féminin singulier, sans nûn." },
        { q: "Pourquoi le nûn de لَمْ يَكْتُبْنَ (elles) reste-t-il ?", o: ["C'est le pronom « elles », pas la marque du mode", "Parce que لَمْ garde toujours le nûn", "C'est une faute"], i: "Le féminin pluriel n'est pas l'un des cinq verbes.", e: "Dans يَكْتُبْنَ, le nûn est le sujet « elles » : il reste à tous les modes." },
        { q: "Écris « vous deux n'avez pas écrit » avec لَمْ.", r: ["لَمْ تَكْتُبَا", "لم تكتبا"], i: "Le nûn de تَكْتُبَانِ tombe, l'alif reste.", e: "لَمْ تَكْتُبَا : au duel, l'alif reste et le nûn tombe." },
      ],
      secret: {
        titre: "Lis d'abord ce qui précède, puis la fin du verbe",
        texte: "Un verbe sans particule est à l'indicatif (damma ou nûn). Après أَنْ, لَنْ, كَيْ, حَتَّى, il est au subjonctif (fatha, ou nûn tombé). Après لَمْ, لَا de défense, une lâm d'ordre, il est à l'apocopé (soukoun, ou nûn tombé). Si un verbe en ـُونَ, ـَانِ, ـِينَ n'a plus son nûn, il n'est jamais à l'indicatif.",
        formule: "يَكْتُبُونَ · لَنْ يَكْتُبُوا · لَمْ يَكْتُبُوا",
      },
    },
  },
  {
    apres: "ar-trois-modes",
    lecon: {
      id: "ar-verbes-prepositions",
      niveau: "B1",
      titre: "La petite boussole du verbe",
      notion: "Les verbes et leurs prépositions : رَغِبَ فِي / عَنْ، بَحَثَ عَنْ، اِعْتَمَدَ عَلَى، قَامَ بِـ، اِنْتَهَى مِنْ، حَصَلَ عَلَى",
      heros: "🧭",
      declic: {
        scene: "🧭 ➡️ ⬅️",
        image: "La préposition est l'aiguille d'une boussole posée sur le verbe : le même verbe, avec une autre aiguille, change de direction et de sens.",
        sens: "En arabe, beaucoup de verbes ne se suffisent pas : ils s'appuient sur une préposition qu'il faut apprendre avec eux, et elle ne correspond pas toujours à celle du français. رَغِبَ فِي veut dire désirer, mais رَغِبَ عَنْ veut dire se détourner de. On cherche « du travail » avec عَنْ (بَحَثَ عَنْ), on « obtient » avec عَلَى (حَصَلَ عَلَى).",
      },
      demo: {
        legende: { v: "le verbe", k: "la préposition qui change le sens", s: "le sujet" },
        etapes: [
          { p: "[v:رَغِبَ] [s:الطَّالِبُ] [k:فِي] تَعَلُّمِ الْعَرَبِيَّةِ.", n: "رَغِبَ فِي : désirer, avoir envie de. L'étudiant désire apprendre l'arabe." },
          { p: "[v:رَغِبَ] [s:الشَّابُّ] [k:عَنِ] الْمَالِ الْحَرَامِ.", n: "رَغِبَ عَنْ : se détourner de, dédaigner. Le jeune homme s'est détourné de l'argent illicite : le sens est presque l'inverse." },
          { p: "[v:بَحَثَ] [s:الْأَبُ] [k:عَنْ] عَمَلٍ جَدِيدٍ.", n: "بَحَثَ عَنْ : chercher. Avec فِي, بَحَثَ فِي veut dire examiner, étudier : بَحَثَ فِي الْمَسْأَلَةِ." },
          { p: "[v:اِعْتَمَدَ] [s:الْوَلَدُ] [k:عَلَى] نَفْسِهِ.", n: "اِعْتَمَدَ عَلَى : compter sur, s'appuyer sur. L'enfant a compté sur lui-même." },
          { p: "[v:قَامَ] [s:الْمُعَلِّمُ] [k:بِ]وَاجِبِهِ.", n: "قَامَ بِـ : accomplir. Le professeur a accompli son devoir. Avec مِنْ, قَامَ مِنَ veut dire se lever de." },
          { p: "[v:اِنْتَهَى] [s:الطَّالِبُ] [k:مِنَ] الْوَاجِبِ وَ[v:حَصَلَ] [k:عَلَى] جَائِزَةٍ.", n: "اِنْتَهَى مِنْ : finir de ; حَصَلَ عَلَى : obtenir. Sans préposition, حَصَلَ veut dire « se produire »." },
        ],
      },
      defi: [
        { q: "Quelle préposition faut-il pour dire « chercher du travail » ? بَحَثَ الْأَبُ ___ عَمَلٍ.", o: ["عَنْ", "عَلَى", "مِنْ"], i: "Pense à بَحَثَ عَنْ.", e: "بَحَثَ عَنْ : chercher quelque chose ou quelqu'un." },
        { q: "رَغِبَ عَنْ كَذَا veut dire…", o: ["s'en détourner, le dédaigner", "le désirer", "le chercher"], i: "Compare avec رَغِبَ فِي.", e: "رَغِبَ فِي : désirer ; رَغِبَ عَنْ : se détourner de." },
        { q: "« Mon frère a obtenu un diplôme » : حَصَلَ أَخِي ___ شَهَادَةٍ.", o: ["عَلَى", "مِنْ", "فِي"], i: "حَصَلَ + la préposition de l'obtention.", e: "حَصَلَ عَلَى : obtenir." },
        { q: "Écris la préposition : اِنْتَهَى الطَّالِبُ ___ الْوَاجِبِ (finir de).", r: ["مِنَ", "مِنْ", "من"], i: "Elle veut dire « de, depuis ».", e: "اِنْتَهَى مِنَ الْوَاجِبِ : il a fini le devoir." },
        { q: "Touche la préposition qui accompagne اِعْتَمَدَ.", p: "اِعْتَمَدَ الْوَلَدُ *عَلَى نَفْسِهِ فِي الدَّرْسِ.", i: "Elle signifie « sur ».", e: "اِعْتَمَدَ عَلَى : s'appuyer sur." },
        { q: "« Le professeur a accompli son devoir » : قَامَ الْمُعَلِّمُ ___ وَاجِبِهِ.", o: ["بِ", "فِي", "عَنْ"], i: "Pour accomplir, on utilise une préposition d'une seule lettre.", e: "قَامَ بِوَاجِبِهِ : accomplir son devoir." },
        { q: "Écris la préposition de رَغِبَ quand il veut dire « désirer ».", r: ["فِي", "في"], i: "Elle veut dire « dans, en ».", e: "رَغِبَ فِي : désirer." },
      ],
      secret: {
        titre: "Apprends le verbe avec sa préposition, comme un couple",
        texte: "Ne retiens jamais un verbe seul : retiens-le avec sa préposition, et note son sens. Pour les couples qui changent de sens, mémorise-les ensemble : رَغِبَ فِي (désirer) et رَغِبَ عَنْ (se détourner), بَحَثَ عَنْ (chercher) et بَحَثَ فِي (examiner), قَامَ بِـ (accomplir) et قَامَ مِنْ (se lever de).",
        formule: "رَغِبَ فِي ≠ رَغِبَ عَنْ · بَحَثَ عَنْ ≠ بَحَثَ فِي · حَصَلَ عَلَى",
      },
    },
  },

  /* ===================== B2 ===================== */
  {
    apres: "ar-verbe-sourd",
    lecon: {
      id: "ar-faibles-formes-derivees",
      niveau: "B2",
      titre: "Les lettres faibles dans les moules",
      notion: "Les verbes faibles aux formes dérivées : أَقَامَ، اِسْتَقَامَ، اِخْتَارَ، أَعْطَى، اِنْتَهَى، تَمَنَّى، أَحَبَّ، اِحْتَلَّ",
      heros: "🧱",
      declic: {
        scene: "🧱 💧 🔧",
        image: "Un moule de forme dérivée est un bâti solide ; la lettre faible est de l'eau qu'on y verse : elle prend la forme du moule, mais fuit dès qu'une terminaison appuie dessus.",
        sens: "Les verbes faibles se comportent aux formes IV, V, VIII ou X comme à la forme I. Le creux garde un alif long (أَقَامَ) et raccourcit devant un soukoun (أَقَمْتُ). Le défectueux finit par un alif ou un yâ qui tombe à l'apocopé (لَمْ يُعْطِ). Le sourd sépare ses deux lettres identiques devant ـتُ (أَحْبَبْتُ) et garde la chadda ailleurs (أَحَبَّ).",
      },
      demo: {
        legende: { v: "le verbe", s: "le sujet", r: "la base du verbe, avant la terminaison", t: "la terminaison", a: "la particule", o: "le pronom « je »" },
        etapes: [
          { p: "[v:أَقَامَ] [s:الْأَبُ] فِي الْمَدِينَةِ سَنَةً.", n: "Forme IV d'un creux (ق و م) : « il a résidé ». Inaccompli : يُقِيمُ ; maṣdar : إِقَامَةٌ (le second alif est remplacé par ة). La forme X اِسْتَقَامَ fait pareil : يَسْتَقِيمُ, اِسْتِقَامَةٌ." },
          { p: "[o:أَنَا] [r:اِخْتَرْ][t:تُ] هَذَا الْكِتَابَ.", n: "Forme VIII d'un creux (خ ي ر) : devant ـتُ, l'alif de اِخْتَارَ tombe. Inaccompli : يَخْتَارُ ; maṣdar : اِخْتِيَارٌ ; apocopé : لَمْ يَخْتَرْ." },
          { p: "[v:أَعْطَى] [s:الْأَبُ] اِبْنَهُ كِتَابًا.", n: "Forme IV d'un défectueux (ع ط و) : « il a donné ». Inaccompli : يُعْطِي ; maṣdar : إِعْطَاءٌ ; avec je : أَعْطَيْتُ ; avec ils : أَعْطَوْا ; apocopé : لَمْ يُعْطِ." },
          { p: "[v:تَمَنَّى] [s:الطَّالِبُ] [a:أَنْ] [v:يَنْتَهِيَ] الدَّرْسُ.", n: "L'étudiant a souhaité que le cours finisse. تَمَنَّى (forme V) fait يَتَمَنَّى (maṣdar تَمَنٍّ) ; اِنْتَهَى (VIII) fait يَنْتَهِي. Au subjonctif, le yâ prend une fatha : أَنْ يَنْتَهِيَ." },
          { p: "[o:أَنَا] [r:أَحْبَبْ][t:تُ] الْعِلْمَ.", n: "Forme IV d'un sourd (ح ب ب) : devant ـتُ, les deux bā' se séparent. À la 3e personne, ils restent fondus : أَحَبَّ, يُحِبُّ, لَمْ يُحِبَّ." },
          { p: "[v:اِحْتَلَّ] [s:الْجَيْشُ] الْمَدِينَةَ.", n: "Forme VIII d'un sourd (ح ل ل) : اِحْتَلَّ, يَحْتَلُّ ; maṣdar : اِحْتِلَالٌ. Avec je : اِحْتَلَلْتُ." },
        ],
      },
      defi: [
        { q: "« J'ai résidé » (أَقَامَ) se dit…", o: ["أَقَمْتُ", "أَقَامْتُ", "أَقِمْتُ"], i: "L'alif tombe devant ـتُ ; le moule garde la fatha.", e: "أَقَمْتُ : أَقَمْ + تُ." },
        { q: "L'inaccompli (il) de اِخْتَارَ est…", o: ["يَخْتَارُ", "يَخْتَرُ", "يَخْتِيرُ"], i: "L'alif long reste à l'inaccompli de la forme VIII.", e: "يَخْتَارُ : le creux garde son alif long à l'inaccompli." },
        { q: "Écris « j'ai choisi » (اِخْتَارَ).", r: ["اِخْتَرْتُ", "اخترت"], i: "L'alif de اِخْتَارَ tombe devant ـتُ.", e: "اِخْتَرْتُ." },
        { q: "Touche le verbe de forme IV défectueux.", p: "*أَعْطَى الْمُعَلِّمُ الطَّالِبَ كِتَابًا.", i: "Il finit par un alif maqṣūra.", e: "أَعْطَى : racine ع ط و." },
        { q: "Après أَنْ, يَنْتَهِي devient…", o: ["أَنْ يَنْتَهِيَ", "أَنْ يَنْتَهِ", "أَنْ يَنْتَهِي"], i: "Au subjonctif, le yâ final prend une fatha.", e: "يَنْتَهِيَ." },
        { q: "Touche le verbe dont les deux lettres identiques sont séparées.", p: "*أَحْبَبْتُ الْعِلْمَ وَلَمْ يُحِبَّ أَخِي الْكَسَلَ.", i: "Elles se séparent devant ـتُ.", e: "أَحْبَبْتُ : séparées. يُحِبَّ : fondues." },
        { q: "Écris le maṣdar de اِسْتَقَامَ.", r: ["اِسْتِقَامَةٌ", "استقامة"], i: "Moule اِسْتِفْعَالٌ avec ة.", e: "اِسْتِقَامَةٌ." },
        { q: "Après لَنْ, يُعْطِي devient…", o: ["لَنْ يُعْطِيَ", "لَنْ يُعْطِ", "لَنْ يُعْطِي"], i: "Subjonctif : fatha sur le yâ.", e: "لَنْ يُعْطِيَ." },
      ],
      secret: {
        titre: "Reconnais le type, puis applique la règle de la forme I",
        texte: "Devine d'abord le type de la racine : creux (lettre faible au milieu), défectueux (lettre faible à la fin) ou sourd (deux lettres identiques à la fin). Applique ensuite la règle déjà vue : le creux raccourcit devant un soukoun, le défectueux perd sa dernière lettre à l'apocopé, le sourd se sépare devant ـتُ. Le moule (IV, V, VIII, X) ne change rien à cette règle.",
        formule: "أَقَامَ ← أَقَمْتُ · أَعْطَى ← لَمْ يُعْطِ · أَحَبَّ ← أَحْبَبْتُ",
      },
    },
  },
  {
    apres: "ar-faibles-formes-derivees",
    lecon: {
      id: "ar-imperatif-faibles",
      niveau: "B2",
      titre: "L'ordre qui perd des lettres",
      notion: "L'impératif des verbes faibles et hamzés : قُلْ، بِعْ، نَمْ، اُدْعُ، اِرْمِ، اِنْسَ، كُلْ، خُذْ، مُرْ، قِ، عِ، رُدَّ",
      heros: "📣",
      declic: {
        scene: "📣 ✂️ 🧵",
        image: "L'impératif est un fil que l'on coupe deux fois : on enlève le préfixe de l'inaccompli, puis on laisse tomber les lettres faibles ou le hamza qui gênent.",
        sens: "L'impératif se fabrique à partir de l'apocopé de « tu » : لَمْ تَكْتُبْ donne اُكْتُبْ. Pour les verbes faibles, on coupe plus : لَمْ تَقُلْ donne قُلْ, لَمْ تَدْعُ donne اُدْعُ, لَمْ تَرْمِ donne اِرْمِ. Quelques verbes hamzés perdent leur hamza : كُلْ, خُذْ, مُرْ.",
      },
      demo: {
        legende: { v: "l'impératif", k: "le mot-lien", s: "le sujet" },
        etapes: [
          { p: "[v:نَمْ] مُبَكِّرًا [k:يَا] وَلَدُ.", n: "Verbe creux : تَنَامُ → لَمْ تَنَمْ → نَمْ. Comme قُلْ (de قَالَ) et بِعْ (de بَاعَ). Au féminin, la voyelle longue revient : نَامِي, قُولِي, بِيعِي." },
          { p: "[v:اُدْعُ] صَدِيقَكَ إِلَى الْبَيْتِ.", n: "Défectueux : تَدْعُو → لَمْ تَدْعُ → اُدْعُ. L'alif de liaison prend une damma quand la 2e radicale porte une damma à l'inaccompli (يَدْعُو). Féminin : اُدْعِي ; pluriel : اُدْعُوا." },
          { p: "[v:اِرْمِ] الْكُرَةَ ثُمَّ [v:اِنْسَ] مَا حَدَثَ.", n: "تَرْمِي → لَمْ تَرْمِ → اِرْمِ (kasra de liaison). نَسِيَ, تَنْسَى → لَمْ تَنْسَ → اِنْسَ : la fatha reste, et l'alif de liaison prend une kasra." },
          { p: "[v:كُلْ] قَلِيلًا، وَ[v:خُذْ] كِتَابَكَ، وَ[v:مُرْ] وَلَدَكَ بِالْقِرَاءَةِ.", n: "Les trois hamzés qui perdent leur hamza : أَكَلَ → كُلْ, أَخَذَ → خُذْ, أَمَرَ → مُرْ. Féminin : كُلِي, خُذِي, مُرِي ; pluriel : كُلُوا, خُذُوا, مُرُوا." },
          { p: "[v:قِ] نَفْسَكَ مِنَ الْكَسَلِ، وَ[v:عِ] الدَّرْسَ.", n: "Deux verbes à la fois assimilés et défectueux : وَقَى → قِ, وَعَى → عِ. Il ne reste qu'une lettre. Féminin : قِي, عِي ; pluriel : قُوا, عُوا." },
          { p: "[v:مُدَّ] يَدَكَ، أَوِ [v:اُرْدُدِ] السَّلَامَ.", n: "Sourd : مُدَّ ou اُمْدُدْ ; رُدَّ ou اُرْدُدْ. Devant الْ, اُرْدُدْ prend une kasra : اُرْدُدِ." },
        ],
      },
      defi: [
        { q: "L'impératif de نَامَ (tu, m.) est…", o: ["نَمْ", "نِمْ", "نَامْ"], i: "Calque l'apocopé لَمْ تَنَمْ.", e: "نَمْ : apocopé sans le préfixe." },
        { q: "Écris l'impératif (tu, m.) de قَالَ.", r: ["قُلْ", "قل"], i: "Calque l'apocopé لَمْ تَقُلْ.", e: "قُلْ." },
        { q: "كُلْ est l'impératif de…", o: ["أَكَلَ", "كَالَ", "كَلَّ"], i: "Un hamza initial est tombé.", e: "أَكَلَ → كُلْ." },
        { q: "Touche l'impératif de أَخَذَ.", p: "*خُذْ كِتَابَكَ إِلَى الْمَدْرَسَةِ.", i: "Il perd son hamza.", e: "خُذْ." },
        { q: "L'impératif (tu, m.) de نَسِيَ est…", o: ["اِنْسَ", "اِنْسِ", "اُنْسُ"], i: "Calque لَمْ تَنْسَ ; l'alif de liaison prend une kasra.", e: "اِنْسَ." },
        { q: "Écris l'impératif féminin de نَامَ.", r: ["نَامِي", "نامي"], i: "Au féminin, la voyelle longue revient.", e: "نَامِي." },
        { q: "L'impératif (tu, m.) de دَعَا est…", o: ["اُدْعُ", "اِدْعُ", "اُدْعُو"], i: "L'inaccompli est تَدْعُو : la 2e radicale porte une damma.", e: "اُدْعُ." },
      ],
      secret: {
        titre: "Prends l'apocopé de « tu » et coupe le préfixe",
        texte: "Pour retrouver l'impératif : 1) écris l'apocopé de « tu » (لَمْ تَقُلْ, لَمْ تَرْمِ) ; 2) retire le préfixe تَـ ; 3) si le mot commence par un soukoun, ajoute un alif de liaison, avec damma si la voyelle suivante est une damma, avec kasra sinon. Pour أَكَلَ, أَخَذَ, أَمَرَ, on retient : كُلْ, خُذْ, مُرْ.",
        formule: "تَقُولُ ← قُلْ · تَدْعُو ← اُدْعُ · تَرْمِي ← اِرْمِ · أَكَلَ ← كُلْ",
      },
    },
  },
  {
    apres: "ar-imperatif-faibles",
    lecon: {
      id: "ar-apocope-autres",
      niveau: "B2",
      titre: "Le soukoun qui répond",
      notion: "L'apocopé après لَمَّا, après la lâm de l'ordre et en réponse à un ordre",
      heros: "🔴",
      declic: {
        scene: "🔴 ⏳ 🙋",
        image: "Le soukoun est un feu rouge, et d'autres particules savent l'allumer : لَمَّا pour dire « pas encore », la lâm d'ordre pour commander à un absent, et l'ordre lui-même, qui appelle sa réponse.",
        sens: "لَمْ n'est pas le seul à commander l'apocopé. لَمَّا يَصِلْ veut dire « il n'est pas encore arrivé ». La lâm d'ordre fait commander à la 3e personne ou à « nous » : لِيَكْتُبْ (qu'il écrive), فَلْنَبْدَأْ (commençons donc). Enfin, après un ordre, le verbe qui donne la conséquence est à l'apocopé : اُدْرُسْ تَنْجَحْ.",
      },
      demo: {
        legende: { a: "la particule qui commande l'apocopé", v: "le verbe à l'apocopé", s: "le sujet", k: "le mot-lien" },
        etapes: [
          { p: "[a:لَمَّا] [v:يَصِلِ] [s:الضُّيُوفُ] إِلَى الْبَيْتِ.", n: "لَمَّا + apocopé : « pas encore ». Les invités ne sont pas encore arrivés. La kasra évite deux soukouns devant الْ." },
          { p: "[a:لَمَّا] [v:وَصَلَ] [s:الضُّيُوفُ] فَرِحَ الْأَوْلَادُ.", n: "Attention : لَمَّا + accompli veut dire « quand ». Quand les invités sont arrivés, les enfants se sont réjouis." },
          { p: "[a:لِ][v:يَكْتُبْ] [s:كُلُّ طَالِبٍ] دَرْسَهُ.", n: "La lâm d'ordre (avec kasra) + apocopé : que chaque étudiant écrive sa leçon." },
          { p: "[k:فَ][a:لْ][v:نَبْدَأْ] بِاسْمِ اللّٰهِ.", n: "Après فَ ou وَ, la lâm prend un soukoun : فَلْنَبْدَأْ, commençons donc. Le verbe est ici à la 1re personne du pluriel." },
          { p: "[v:اُدْرُسْ] [v:تَنْجَحْ].", n: "Après un ordre, la conséquence est à l'apocopé : étudie, tu réussiras." },
          { p: "[v:اِصْدُقْ] [v:يَثِقْ] بِكَ النَّاسُ.", n: "Sois sincère, les gens te feront confiance. Le premier verbe est l'ordre, le second est sa réponse, à l'apocopé." },
        ],
      },
      defi: [
        { q: "« Il n'est pas encore arrivé » se dit…", o: ["لَمَّا يَصِلْ", "لَمْ يَصِلْ", "لَنْ يَصِلَ"], i: "Cherche la particule du « pas encore ».", e: "لَمَّا + apocopé : pas encore. لَمْ يَصِلْ : il n'est pas arrivé." },
        { q: "Après la lâm d'ordre, le verbe est…", o: ["à l'apocopé", "au subjonctif", "à l'indicatif"], i: "Pense à لِيَكْتُبْ.", e: "La lâm d'ordre commande l'apocopé." },
        { q: "Écris « Qu'il écrive ! » (3e personne du masculin singulier).", r: ["لِيَكْتُبْ", "ليكتب", "فَلْيَكْتُبْ"], i: "Lâm + يَكْتُبْ.", e: "لِيَكْتُبْ." },
        { q: "Complète : اُدْرُسْ ___ (tu réussiras).", o: ["تَنْجَحْ", "تَنْجَحُ", "تَنْجَحَ"], i: "La réponse à l'ordre est à l'apocopé.", e: "تَنْجَحْ." },
        { q: "Touche la particule qui veut dire « pas encore ».", p: "لَمْ يَكْتُبِ الْوَلَدُ الدَّرْسَ وَ*لَمَّا يَقْرَأِ الْكِتَابَ.", i: "Elle a une chadda sur le mīm.", e: "لَمَّا + apocopé : pas encore." },
        { q: "« Commençons donc ! » se dit…", o: ["فَلْنَبْدَأْ", "فَنَبْدَأُ", "فَلْنَبْدَأُ"], i: "Lâm d'ordre à soukoun après فَ, puis apocopé.", e: "فَلْنَبْدَأْ." },
        { q: "Écris « Qu'ils écrivent ! » (3e personne du masculin pluriel).", r: ["لِيَكْتُبُوا", "ليكتبوا", "فَلْيَكْتُبُوا"], i: "À l'apocopé, le nûn de يَكْتُبُونَ tombe.", e: "لِيَكْتُبُوا." },
      ],
      secret: {
        titre: "Un ordre appelle un soukoun",
        texte: "Quand tu vois un ordre (اُدْرُسْ, اِصْدُقْ), un verbe qui suit sans particule est sa conséquence : mets-le à l'apocopé. Pour لَمَّا, regarde le verbe : s'il est à l'apocopé, c'est « pas encore » ; s'il est à l'accompli, c'est « quand ».",
        formule: "لَمَّا يَصِلْ · لِيَكْتُبْ · فَلْنَبْدَأْ · اُدْرُسْ تَنْجَحْ",
      },
    },
  },
  {
    apres: "ar-apocope-autres",
    lecon: {
      id: "ar-deux-complements",
      niveau: "B2",
      titre: "Le facteur et les deux colis",
      notion: "Les verbes à deux compléments : أَعْطَى، مَنَحَ، سَمَّى، أَلْبَسَ، عَلَّمَ",
      heros: "📦",
      declic: {
        scene: "📮 📦 🧒",
        image: "Le verbe est un facteur qui tient deux colis : l'un pour la personne qui reçoit, l'autre pour la chose remise. Les deux colis reçoivent l'accusatif.",
        sens: "Certains verbes donnent, appellent, habillent ou enseignent : ils ont deux compléments directs à l'accusatif, sans préposition. En français, on dit « donner quelque chose à quelqu'un », avec « à ». En arabe, أَعْطَى الْأَبُ الْوَلَدَ كِتَابًا : les deux mots sont à l'accusatif, la personne d'abord et la chose ensuite.",
      },
      demo: {
        legende: { v: "le verbe", s: "le sujet", c: "le 1er complément : celui qui reçoit", n: "le 2e complément : la chose remise" },
        etapes: [
          { p: "[v:أَعْطَى] [s:الْأَبُ] [c:الْوَلَدَ] [n:كِتَابًا].", n: "Le père a donné un livre à l'enfant. الْوَلَدَ et كِتَابًا sont tous deux à l'accusatif." },
          { p: "[v:مَنَحَ] [s:الْمُدِيرُ] [c:الطَّالِبَ] [n:جَائِزَةً].", n: "Le directeur a accordé un prix à l'étudiant. مَنَحَ : accorder, octroyer." },
          { p: "[v:سَمَّى] [s:الْأَبُ] [c:اِبْنَهُ] [n:مُحَمَّدًا].", n: "Le père a appelé son fils Muhammad : le 2e complément est le nom donné." },
          { p: "[v:أَلْبَسَتِ] [s:الْأُمُّ] [c:الطِّفْلَ] [n:مِعْطَفًا].", n: "La mère a fait porter un manteau à l'enfant : أَلْبَسَ, habiller quelqu'un de quelque chose." },
          { p: "[v:عَلَّمَ] [s:الْمُعَلِّمُ] [c:الطُّلَّابَ] [n:الْقِرَاءَةَ].", n: "Le professeur a enseigné la lecture aux étudiants." },
          { p: "[v:عَلَّمَ][c:نِي] [s:أَبِي] [n:الصَّبْرَ].", n: "Si le 1er complément est un pronom, il s'attache au verbe : عَلَّمَنِي, mon père m'a enseigné la patience." },
        ],
      },
      defi: [
        { q: "Dans أَعْطَى الْأَبُ الْوَلَدَ كِتَابًا, « الْوَلَدَ » est…", o: ["le 1er complément : celui qui reçoit", "le 2e complément : la chose donnée", "le sujet"], i: "Qui reçoit le livre ?", e: "الْوَلَدَ reçoit : 1er complément." },
        { q: "Complète : مَنَحَ الْمُدِيرُ ___ جَائِزَةً.", o: ["الطَّالِبَ", "الطَّالِبُ", "الطَّالِبِ"], i: "C'est un complément direct.", e: "Accusatif : الطَّالِبَ." },
        { q: "Complète : سَمَّى الْأَبُ اِبْنَهُ ___.", o: ["مُحَمَّدًا", "مُحَمَّدٌ", "مُحَمَّدٍ"], i: "Le 2e complément est à l'accusatif.", e: "مُحَمَّدًا." },
        { q: "Touche le 2e complément (la chose enseignée).", p: "عَلَّمَ الْمُعَلِّمُ الطُّلَّابَ *الْقِرَاءَةَ.", i: "Ce n'est pas la personne.", e: "الْقِرَاءَةَ." },
        { q: "Écris « Mon père m'a enseigné la patience » avec عَلَّمَ.", r: ["عَلَّمَنِي أَبِي الصَّبْرَ", "علمني أبي الصبر", "عَلَّمَنِي الصَّبْرَ أَبِي"], i: "Le pronom « moi » s'attache au verbe.", e: "عَلَّمَنِي أَبِي الصَّبْرَ." },
        { q: "Quelle phrase est correcte ?", o: ["أَلْبَسَتِ الْأُمُّ الطِّفْلَ مِعْطَفًا", "أَلْبَسَتِ الْأُمُّ الطِّفْلُ مِعْطَفًا", "أَلْبَسَتِ الْأُمَّ الطِّفْلَ مِعْطَفًا"], i: "Un seul sujet, au nominatif.", e: "الْأُمُّ est le sujet (nominatif) ; الطِّفْلَ et مِعْطَفًا sont des compléments." },
        { q: "Écris le verbe « il m'a donné » (أَعْطَى + moi).", r: ["أَعْطَانِي", "اعطاني"], i: "Le pronom s'attache au verbe avec nûn de protection.", e: "أَعْطَانِي." },
        { q: "Dans سَمَّى الْأَبُ اِبْنَهُ مُحَمَّدًا, que veut dire le 2e complément ?", o: ["Le nom donné", "La personne qui reçoit", "Le lieu"], i: "On donne un nom.", e: "مُحَمَّدًا est le nom donné." },
      ],
      secret: {
        titre: "Deux accusatifs de suite : la personne d'abord",
        texte: "Après ces verbes, il n'y a pas de préposition : deux accusatifs se suivent, la personne qui reçoit d'abord, la chose ensuite. Si la personne est un pronom, il s'attache au verbe (عَلَّمَنِي, أَعْطَانِي). Ne mets jamais l'un des deux compléments au nominatif : le sujet est déjà là.",
        formule: "أَعْطَى + الْوَلَدَ + كِتَابًا · عَلَّمَنِي أَبِي الصَّبْرَ",
      },
    },
  },
];
